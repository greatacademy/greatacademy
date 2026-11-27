import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { paren, poly, Q } from "@ga/subject-math";

import { numberProblem, steps, why } from "../problems.ts";
import { reasoned } from "../wrong-reasons.ts";
import { mathText, pickChoice } from "./grade-4-fractions.ts";

// ACT Math Fundamentals, algebra: nested substitution, locating a radical among known values, reasoning under
// absolute-value constraints, variable ratios from homogeneous equations, quadratics with a parameter, and completing
// the square when the linear coefficient is odd.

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

/** nonzero picks a nonzero integer in [-m, m]. */
const nonzero = (rng: Rng, m: number) => rng.pick([...Array(2 * m + 1).keys()].map((i) => i - m).filter((v) => v !== 0));

// ---------------------------------------------------------------------------
// Nested expressions

/** Slip is a typical slip in evaluating an expression: the value it gives, and what went wrong, in English and Chinese. */
type Slip = readonly [(x: number, y: number) => number, string, string];

/** chained are the expressions in x and y of the chained-substitution problems, each with a typical slip. */
const chained: readonly [string, (x: number, y: number) => number, (x: string, y: string) => string, Slip][] = [
  [
    "x^{2} - y",
    (x, y) => x * x - y,
    (x, y) => `(${x})^{2} - (${y})`,
    [
      (x, y) => 2 * x - y,
      "This doubles $x$ instead of squaring it: $x^{2}$ means $x \\cdot x$.",
      "这里把 $x$ 乘了 $2$ 而不是平方：$x^{2}$ 表示 $x \\cdot x$。",
    ],
  ],
  [
    "xy + y",
    (x, y) => x * y + y,
    (x, y) => `(${x})(${y}) + (${y})`,
    [
      (x, y) => x + 2 * y,
      "This adds $x$ and $y$ instead of multiplying them: $xy$ means $x \\cdot y$.",
      "这里把 $x$ 与 $y$ 相加了，而 $xy$ 表示 $x \\cdot y$。",
    ],
  ],
  [
    "2y - x^{2}",
    (x, y) => 2 * y - x * x,
    (x, y) => `2(${y}) - (${x})^{2}`,
    [
      (x, y) => 2 * y - 2 * x,
      "This doubles $x$ instead of squaring it: $x^{2}$ means $x \\cdot x$.",
      "这里把 $x$ 乘了 $2$ 而不是平方：$x^{2}$ 表示 $x \\cdot x$。",
    ],
  ],
  [
    "(y - x)^{2}",
    (x, y) => (y - x) ** 2,
    (x, y) => `\\left((${y}) - (${x})\\right)^{2}`,
    [
      (x, y) => y * y - x * x,
      "This squares each term separately: $(y - x)^{2}$ is not $y^{2} - x^{2}$; find $y - x$ first, then square it.",
      "这里把每一项分别平方了：$(y - x)^{2}$ 不等于 $y^{2} - x^{2}$；要先求 $y - x$，再平方。",
    ],
  ],
  [
    "y^{2} - 3x",
    (x, y) => y * y - 3 * x,
    (x, y) => `(${y})^{2} - 3(${x})`,
    [
      (x, y) => 2 * y - 3 * x,
      "This doubles $y$ instead of squaring it: $y^{2}$ means $y \\cdot y$.",
      "这里把 $y$ 乘了 $2$ 而不是平方：$y^{2}$ 表示 $y \\cdot y$。",
    ],
  ],
];

/** unique keeps the first of several mistakes with the same value. */
const unique = <M extends { readonly value: number | Q }>(ms: readonly M[]): M[] =>
  ms.filter((m, i) => ms.findIndex((n) => `${n.value}` === `${m.value}`) === i);

/** times writes m times the value v for a substitution step: "3(-2)", "-(4)", "5". */
const times = (m: number, v: number) => (m === 1 ? paren(v) : m === -1 ? `-(${v})` : `${m}(${v})`);

/** Nested is a template of the nested-grouping problems: its LaTeX, its value, and two values from typical slips. */
interface Nested {
  readonly latex: string;
  readonly f: (x: number) => number;
  readonly slips: readonly ((x: number) => number)[];
  /** slipWhy says what went wrong in each slip, in English and Chinese. */
  readonly slipWhy: readonly (readonly [string, string])[];
  readonly show: (x: number) => string[];
  /** check evaluates the expression a second way, by distributing. */
  readonly check: (x: number) => string;
}

/** nestedTemplates builds the nested-grouping templates for constants p, q and r. */
function nestedTemplates(p: number, q: number, r: number): Nested[] {
  return [
    {
      latex: `${p} - ${q}\\left[x - (${r} - x)^{2}\\right]`,
      f: (x) => p - q * (x - (r - x) ** 2),
      slips: [(x) => p - q * x - (r - x) ** 2, (x) => (p - q) * (x - (r - x) ** 2)],
      slipWhy: [
        [
          `This multiplies only the first term of the bracket by $${q}$; $${q}$ multiplies the whole bracket.`,
          `这里只把中括号里的第一项乘了 $${q}$；$${q}$ 乘的是整个中括号。`,
        ],
        [
          `This subtracts $${p} - ${q}$ first; multiplying by $${q}$ comes before subtracting from $${p}$.`,
          `这里先算了 $${p} - ${q}$；应先乘 $${q}$，再从 $${p}$ 中减去。`,
        ],
      ],
      check: (x) =>
        `${p} - ${q}(${x}) + ${q}(${(r - x) ** 2}) = ${p} ${q * x < 0 ? "+" : "-"} ${Math.abs(q * x)} + ${q * (r - x) ** 2} = ${p - q * (x - (r - x) ** 2)}`,
      show: (x) => [
        `${p} - ${q}\\left[${paren(x)} - (${r} - ${paren(x)})^{2}\\right]`,
        `= ${p} - ${q}\\left[${paren(x)} - (${r - x})^{2}\\right]`,
        `= ${p} - ${q}\\left[${paren(x)} - ${(r - x) ** 2}\\right]`,
        `= ${p} - ${q}(${x - (r - x) ** 2}) = ${p - q * (x - (r - x) ** 2)}`,
      ],
    },
    {
      latex: `${p}\\left[x^{2} - ${q}(x - ${r})\\right]`,
      f: (x) => p * (x * x - q * (x - r)),
      slips: [(x) => p * (x * x - q * x - r), (x) => p * x * x - q * (x - r)],
      slipWhy: [
        [
          `This multiplies only $x$ by $${q}$ inside the parentheses; $${q}(x - ${r})$ is $${q}x - ${q * r}$.`,
          `这里在括号里只把 $x$ 乘了 $${q}$；$${q}(x - ${r})$ 等于 $${q}x - ${q * r}$。`,
        ],
        [
          `This multiplies only $x^{2}$ by $${p}$; $${p}$ multiplies the whole bracket.`,
          `这里只把 $x^{2}$ 乘了 $${p}$；$${p}$ 乘的是整个中括号。`,
        ],
      ],
      check: (x) =>
        `${p}(${x})^{2} - ${p * q}(${x}) +${p * q * r} = ${p * x * x} ${p * q * x < 0 ? "+" : "-"} ${Math.abs(p * q * x)} + ${p * q * r} = ${p * (x * x - q * (x - r))}`,
      show: (x) => [
        `${p}\\left[${paren(x)}^{2} - ${q}(${paren(x)} - ${r})\\right]`,
        `= ${p}\\left[${x * x} - ${q}(${x - r})\\right]`,
        `= ${p}(${x * x - q * (x - r)}) = ${p * (x * x - q * (x - r))}`,
      ],
    },
    {
      latex: `\\left(${p} - (x - ${q})^{2}\\right)(x + ${r})`,
      f: (x) => (p - (x - q) ** 2) * (x + r),
      slips: [(x) => (p - (x * x - q * q)) * (x + r), (x) => (p - (x - q) ** 2) * x + r],
      slipWhy: [
        [
          `This squares each term: $(x - ${q})^{2}$ is not $x^{2} - ${q * q}$; find $x - ${q}$ first, then square it.`,
          `这里把每一项分别平方了：$(x - ${q})^{2}$ 不等于 $x^{2} - ${q * q}$；要先求 $x - ${q}$，再平方。`,
        ],
        [
          `This multiplies by $x$ alone and then adds $${r}$; the whole factor $(x + ${r})$ multiplies.`,
          `这里只乘了 $x$ 再加 $${r}$；乘的应是整个因式 $(x + ${r})$。`,
        ],
      ],
      check: (x) => {
        const a = p - (x - q) ** 2;
        return `(${a})(${x}) + (${a})(${r}) = ${a * x} ${a * r < 0 ? "-" : "+"} ${Math.abs(a * r)} = ${a * (x + r)}`;
      },
      show: (x) => [
        `\\left(${p} - (${paren(x)} - ${q})^{2}\\right)(${paren(x)} + ${r})`,
        `= \\left(${p} - (${x - q})^{2}\\right)(${x + r})`,
        `= (${p - (x - q) ** 2})(${x + r}) = ${(p - (x - q) ** 2) * (x + r)}`,
      ],
    },
  ];
}

/** evaluatingNestedExpressionsAfterSubstitution evaluates chained definitions and nested grouping symbols. */
export const evaluatingNestedExpressionsAfterSubstitution: TopicDef = {
  ...topic(
    "evaluating-nested-expressions-after-substitution",
    t("Evaluating Nested Expressions After Substitution", "代入后求嵌套表达式的值"),
    t(
      "Substitute a value through a chain of definitions, or into an expression with nested grouping symbols, and evaluate from the inside out.",
      "把一个值沿着一串定义依次代入，或代入含多层括号的表达式，并由内向外求值。",
    ),
    ["evaluating-algebraic-expressions"],
    ["6.EE.A.2c"],
    [
      kp(
        "a-chain-of-substitutions",
        t("A chain of substitutions", "依次代入"),
        t(
          "When one variable is defined in terms of another, substitute in order. If $x = -2$ and $y = 3x + 1$, first find $y = 3(-2) + 1 = -5$; then $x^{2} - y = (-2)^{2} - (-5) = 9$.\n\n> **Watch out.** Put each negative value in parentheses when you substitute: $(-2)^{2} = 4$, while $-2^{2} = -4$, and $-y$ with $y = -5$ is $-(-5) = 5$.",
          "当一个变量用另一个变量定义时，按顺序代入。若 $x = -2$，$y = 3x + 1$，先求 $y = 3(-2) + 1 = -5$；再求 $x^{2} - y = (-2)^{2} - (-5) = 9$。\n\n> **注意。** 代入负数时要加括号：$(-2)^{2} = 4$，而 $-2^{2} = -4$；$y = -5$ 时 $-y$ 是 $-(-5) = 5$。",
        ),
        (rng) => {
          const x = nonzero(rng, 5);
          const m = nonzero(rng, 4);
          const b = rng.int(-6, 6);
          const y = m * x + b;
          const [e, f, show, [slip, slipEn, slipZh]] = rng.pick(chained);
          const answer = f(x, y);
          const yLatex = poly([m, "x"], [b, ""]);
          const yWork = b === 0 ? times(m, x) : `${times(m, x)} ${b < 0 ? "-" : "+"} ${Math.abs(b)}`;
          return numberProblem({
            prompt: t(
              `If $x = ${x}$ and $y = ${yLatex}$, what is the value of $${e}$?`,
              `若 $x = ${x}$，$y = ${yLatex}$，则 $${e}$ 的值是多少？`,
            ),
            answer,
            mistakes: unique([
              why(
                f(x, m * x - b),
                `This uses $y = ${m * x - b}$: the constant term of $y$ has the wrong sign. In fact $y = ${y}$.`,
                `这里用了 $y = ${m * x - b}$：$y$ 的常数项符号错了。实际上 $y = ${y}$。`,
              ),
              why(
                f(-x, y),
                `This substitutes $${-x}$ for $x$; the sign of $x$ was lost. Put $(${x})$ in parentheses.`,
                `这里把 $x$ 代成了 $${-x}$，丢了符号。代入时写成 $(${x})$。`,
              ),
              why(
                f(x, -y),
                `This uses $${-y}$ for $y$; the sign of $y$ was lost. In fact $y = ${y}$.`,
                `这里把 $y$ 当成了 $${-y}$，丢了符号。实际上 $y = ${y}$。`,
              ),
              why(slip(x, y), slipEn, slipZh),
            ]),
            solution: t(
              `**Step 1: find $y$.** Substitute $x = ${x}$ into its definition: $y = ${yWork} = ${y}$.\n\n**Step 2: substitute both values.** Put each value in parentheses:${steps(`${show(`${x}`, `${y}`)} = ${answer}`)}**Check.** The value of $y$ fits its definition: $${y} - ${paren(m * x)} = ${b}$, the constant term of $y$.`,
              `**第一步：求 $y$。** 把 $x = ${x}$ 代入 $y$ 的定义：$y = ${yWork} = ${y}$。\n\n**第二步：代入两个值。** 每个值都加括号：${steps(`${show(`${x}`, `${y}`)} = ${answer}`)}**检验。** $y$ 的值符合它的定义：$${y} - ${paren(m * x)} = ${b}$，正是 $y$ 的常数项。`,
            ),
          });
        },
      ),
      kp(
        "nested-grouping-symbols",
        t("Nested grouping symbols", "多层括号"),
        t(
          "With brackets inside brackets, work from the innermost pair outward. For $10 - 2\\left[x - (4 - x)^{2}\\right]$ at $x = 1$: the innermost part is $4 - 1 = 3$, its square is $9$, the bracket is $1 - 9 = -8$, and the value is $10 - 2(-8) = 26$.\n\n> **Watch out.** A number in front of a bracket multiplies the whole bracket, not only its first term, and it multiplies before anything is subtracted: $10 - 2[-8]$ is $10 + 16$, not $8 \\cdot (-8)$.",
          "括号里还有括号时，从最里层向外算。求 $10 - 2\\left[x - (4 - x)^{2}\\right]$ 在 $x = 1$ 时的值：最里层 $4 - 1 = 3$，平方为 $9$，中括号为 $1 - 9 = -8$，结果为 $10 - 2(-8) = 26$。\n\n> **注意。** 括号前的数乘的是整个括号，而不只是括号中的第一项，而且要先乘再减：$10 - 2[-8]$ 是 $10 + 16$，不是 $8 \\cdot (-8)$。",
        ),
        (rng) => {
          const [p, q, r] = [rng.int(2, 9), rng.int(2, 5), rng.int(1, 6)];
          const x = nonzero(rng, 4);
          const tpl = rng.pick(nestedTemplates(p, q, r));
          const answer = tpl.f(x);
          return numberProblem({
            prompt: t(`What is the value of $${tpl.latex}$ when $x = ${x}$?`, `当 $x = ${x}$ 时，$${tpl.latex}$ 的值是多少？`),
            answer,
            mistakes: unique([
              ...tpl.slips.map((s, i) => why(s(x), tpl.slipWhy[i]?.[0] ?? "", tpl.slipWhy[i]?.[1] ?? "")),
              why(
                tpl.f(-x),
                `This is the value at $x = ${-x}$: the sign of $x$ was lost. Substitute $(${x})$ in parentheses.`,
                `这是 $x = ${-x}$ 时的值：丢了 $x$ 的符号。代入时写成 $(${x})$。`,
              ),
            ]),
            solution: t(
              `**Step 1: substitute.** Put $(${x})$ in for every $x$.\n\n**Step 2: work from the innermost grouping outward.**${steps(...tpl.show(x))}**Check.** Distribute the outer factor first and evaluate again:${steps(tpl.check(x))}`,
              `**第一步：代入。** 把每个 $x$ 都换成 $(${x})$。\n\n**第二步：由最里层的括号向外计算。**${steps(...tpl.show(x))}**检验。** 先把外面的因数分配进去，再算一遍：${steps(tpl.check(x))}`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "If $a = 3$ and $b = 2a - 1$, find $a^{2} + b$ in order: first $b = 2(3) - 1 = 5$, then $a^{2} + b = 3^{2} + 5 = 14$.\n\nCheck: $b - 2a = 5 - 6 = -1$, as the definition of $b$ says.\n\nIn this lesson we substitute through a chain of definitions and into expressions with brackets inside brackets, working from the inside out.",
    "若 $a = 3$，$b = 2a - 1$，按顺序求 $a^{2} + b$：先求 $b = 2(3) - 1 = 5$，再求 $a^{2} + b = 3^{2} + 5 = 14$。\n\n检验：$b - 2a = 5 - 6 = -1$，与 $b$ 的定义相符。\n\n本课我们沿着一串定义依次代入，并代入括号里套括号的表达式，由内向外求值。",
  ),
};

// ---------------------------------------------------------------------------
// Locating a radical

/** pairText names two numbers as an answer option: "7 and 8". */
const pairText = (a: string, b: string): Text => t(`$${a}$ and $${b}$`, `$${a}$ 和 $${b}$`);

/** tenth writes k + d/10 as a decimal. */
const tenth = (v: number) => (v / 10).toFixed(1);

/** locatingARadicalAmongKnownValues places a square root between consecutive integers or tenths. */
export const locatingARadicalAmongKnownValues: TopicDef = {
  ...topic(
    "locating-a-radical-among-known-values",
    t("Locating a Radical Among Known Values", "确定根式在已知数值之间的位置"),
    t(
      "Place a square root between consecutive integers or consecutive tenths by comparing the number under the root with the squares of the candidates.",
      "把被开方数与候选数的平方比较，确定平方根位于哪两个相邻整数或相邻十分位数之间。",
    ),
    ["approximating-square-roots"],
    ["8.NS.A.2"],
    [
      kp(
        "between-consecutive-integers",
        t("Between consecutive integers", "在相邻整数之间"),
        t(
          "To place $\\sqrt{n}$, find the perfect squares on either side of $n$. Since $49 < 58 < 64$, taking square roots gives $7 < \\sqrt{58} < 8$.\n\n> **Watch out.** Compare squares, not the number itself: $\\sqrt{58}$ is not near $58 \\div 2 = 29$, since $29^{2} = 841$.",
          "要确定 $\\sqrt{n}$ 的位置，找出 $n$ 两边的完全平方数。因为 $49 < 58 < 64$，取平方根得 $7 < \\sqrt{58} < 8$。\n\n> **注意。** 要比较的是平方，而不是数本身：$\\sqrt{58}$ 并不接近 $58 \\div 2 = 29$，因为 $29^{2} = 841$。",
        ),
        (rng) => {
          const k = rng.int(2, 14);
          const n = rng.int(k * k + 1, (k + 1) * (k + 1) - 1);
          const half = Math.floor(n / 2);
          const mid = k * k + k; // (k + 0.5)² = k² + k + 0.25
          return reasoned(
            pickChoice(
              rng,
              t(`Between which two consecutive integers does $\\sqrt{${n}}$ lie?`, `$\\sqrt{${n}}$ 位于哪两个相邻整数之间？`),
              pairText(`${k}`, `${k + 1}`),
              [
                pairText(`${k - 1}`, `${k}`),
                pairText(`${k + 1}`, `${k + 2}`),
                pairText(`${half}`, `${half + 1}`),
                pairText(`${k + 2}`, `${k + 3}`),
              ],
              t(
                `**Step 1: find the squares on either side.** $${k}^{2} = ${k * k}$ and $${k + 1}^{2} = ${(k + 1) ** 2}$.\n\n**Step 2: take square roots.** Since $${k * k} < ${n} < ${(k + 1) ** 2}$, we get $${k} < \\sqrt{${n}} < ${k + 1}$.\n\n**Check.** $${k}.5^{2} = ${mid}.25$, so $\\sqrt{${n}}$ is ${n < mid ? `below $${k}.5$` : `above $${k}.5$`}, still between $${k}$ and $${k + 1}$.`,
                `**第一步：找出两边的平方数。** $${k}^{2} = ${k * k}$，$${k + 1}^{2} = ${(k + 1) ** 2}$。\n\n**第二步：取平方根。** 由于 $${k * k} < ${n} < ${(k + 1) ** 2}$，得 $${k} < \\sqrt{${n}} < ${k + 1}$。\n\n**检验。** $${k}.5^{2} = ${mid}.25$，所以 $\\sqrt{${n}}$ ${n < mid ? `小于 $${k}.5$` : `大于 $${k}.5$`}，仍在 $${k}$ 和 $${k + 1}$ 之间。`,
              ),
            ),
            [
              [
                pairText(`${half}`, `${half + 1}`).en,
                `This halves $${n}$; a square root is found by comparing squares: $${half}^{2} = ${half * half}$.`,
                `这里把 $${n}$ 除以了 $2$；求平方根要比较平方：$${half}^{2} = ${half * half}$。`,
              ],
              [
                pairText(`${k - 1}`, `${k}`).en,
                `Too small: $${n} > ${k * k} = ${k}^{2}$, so $\\sqrt{${n}} > ${k}$.`,
                `太小了：$${n} > ${k * k} = ${k}^{2}$，所以 $\\sqrt{${n}} > ${k}$。`,
              ],
              [
                pairText(`${k + 1}`, `${k + 2}`).en,
                `Too large: $${k + 1}^{2} = ${(k + 1) ** 2}$ is already more than $${n}$, so $\\sqrt{${n}} < ${k + 1}$.`,
                `太大了：$${k + 1}^{2} = ${(k + 1) ** 2}$ 已经大于 $${n}$，所以 $\\sqrt{${n}} < ${k + 1}$。`,
              ],
              [
                pairText(`${k + 2}`, `${k + 3}`).en,
                `Too large: $${k + 2}^{2} = ${(k + 2) ** 2}$ is far more than $${n}$.`,
                `太大了：$${k + 2}^{2} = ${(k + 2) ** 2}$ 远大于 $${n}$。`,
              ],
            ],
          );
        },
      ),
      kp(
        "between-consecutive-tenths",
        t("Between consecutive tenths", "在相邻十分位数之间"),
        t(
          "To place $\\sqrt{n}$ between tenths, square the candidates. Since $7.1^{2} = 50.41$ and $7.2^{2} = 51.84$, and $50.41 < 51 < 51.84$, the root $\\sqrt{51}$ lies between $7.1$ and $7.2$. First find the consecutive integers, then try the tenths between them.\n\n> **Watch out.** Square the tenth exactly: $7.1^{2} = 50.41$, not $49.1$. Squaring only the whole part and keeping the decimal gives the wrong comparison.",
          "要确定 $\\sqrt{n}$ 位于哪两个十分位数之间，就把候选数平方。因为 $7.1^{2} = 50.41$，$7.2^{2} = 51.84$，且 $50.41 < 51 < 51.84$，所以 $\\sqrt{51}$ 位于 $7.1$ 和 $7.2$ 之间。先确定相邻整数，再在它们之间试十分位数。\n\n> **注意。** 十分位数要完整地平方：$7.1^{2} = 50.41$，不是 $49.1$。只平方整数部分、保留小数部分，比较就会出错。",
        ),
        (rng) => {
          // Pick tenths a/10 < √n < (a + 1)/10 with an integer n strictly between their squares.
          let a = 0;
          let n = 0;
          for (;;) {
            a = rng.int(2, 9) * 10 + rng.int(1, 7);
            n = Math.floor((a * a) / 100) + 1;
            if (n * 100 < (a + 1) * (a + 1) && n * 100 > a * a) break;
          }
          const sq = (v: number) => ((v * v) / 100).toFixed(2);
          const w = Math.floor(a / 10);
          return reasoned(
            pickChoice(
              rng,
              t(`Between which two consecutive tenths does $\\sqrt{${n}}$ lie?`, `$\\sqrt{${n}}$ 位于哪两个相邻的十分位数之间？`),
              pairText(tenth(a), tenth(a + 1)),
              [pairText(tenth(a - 1), tenth(a)), pairText(tenth(a + 1), tenth(a + 2)), pairText(tenth(a + 2), tenth(a + 3))],
              t(
                `**Step 1: the integers.** $${w}^{2} = ${w * w}$ and $${w + 1}^{2} = ${(w + 1) ** 2}$, so $\\sqrt{${n}}$ is between $${w}$ and $${w + 1}$.\n\n**Step 2: the tenths.** $${tenth(a)}^{2} = ${sq(a)}$ and $${tenth(a + 1)}^{2} = ${sq(a + 1)}$. Since $${sq(a)} < ${n} < ${sq(a + 1)}$, the root $\\sqrt{${n}}$ lies between $${tenth(a)}$ and $${tenth(a + 1)}$.\n\n**Check.** Both tenths lie between $${w}$ and $${w + 1}$, as Step 1 requires.`,
                `**第一步：确定整数。** $${w}^{2} = ${w * w}$，$${w + 1}^{2} = ${(w + 1) ** 2}$，所以 $\\sqrt{${n}}$ 在 $${w}$ 和 $${w + 1}$ 之间。\n\n**第二步：确定十分位数。** $${tenth(a)}^{2} = ${sq(a)}$，$${tenth(a + 1)}^{2} = ${sq(a + 1)}$。由于 $${sq(a)} < ${n} < ${sq(a + 1)}$，$\\sqrt{${n}}$ 位于 $${tenth(a)}$ 和 $${tenth(a + 1)}$ 之间。\n\n**检验。** 这两个十分位数都在 $${w}$ 和 $${w + 1}$ 之间，与第一步一致。`,
              ),
            ),
            [
              [
                pairText(tenth(a - 1), tenth(a)).en,
                `Too small: $${tenth(a)}^{2} = ${sq(a)}$ is already less than $${n}$, so $\\sqrt{${n}} > ${tenth(a)}$.`,
                `太小了：$${tenth(a)}^{2} = ${sq(a)}$ 已经小于 $${n}$，所以 $\\sqrt{${n}} > ${tenth(a)}$。`,
              ],
              [
                pairText(tenth(a + 1), tenth(a + 2)).en,
                `Too large: $${tenth(a + 1)}^{2} = ${sq(a + 1)}$ is already more than $${n}$, so $\\sqrt{${n}} < ${tenth(a + 1)}$.`,
                `太大了：$${tenth(a + 1)}^{2} = ${sq(a + 1)}$ 已经大于 $${n}$，所以 $\\sqrt{${n}} < ${tenth(a + 1)}$。`,
              ],
              [
                pairText(tenth(a + 2), tenth(a + 3)).en,
                `Too large: $${tenth(a + 2)}^{2} = ${sq(a + 2)}$ is more than $${n}$.`,
                `太大了：$${tenth(a + 2)}^{2} = ${sq(a + 2)}$ 大于 $${n}$。`,
              ],
            ],
          );
        },
      ),
    ],
  ),
  intro: t(
    "Where is $\\sqrt{30}$? The perfect squares on either side are $25 = 5^{2}$ and $36 = 6^{2}$, and $25 < 30 < 36$, so $5 < \\sqrt{30} < 6$.\n\nCheck: $5.5^{2} = 30.25$ is just above $30$, so $\\sqrt{30}$ is a little below $5.5$, between $5$ and $6$.\n\nIn this lesson we place a square root between consecutive integers and then between consecutive tenths by squaring the candidates.",
    "$\\sqrt{30}$ 在哪里？它两边的完全平方数是 $25 = 5^{2}$ 和 $36 = 6^{2}$，且 $25 < 30 < 36$，所以 $5 < \\sqrt{30} < 6$。\n\n检验：$5.5^{2} = 30.25$ 略大于 $30$，所以 $\\sqrt{30}$ 略小于 $5.5$，在 $5$ 和 $6$ 之间。\n\n本课我们通过把候选数平方，确定平方根位于哪两个相邻整数之间，再确定位于哪两个相邻十分位数之间。",
  ),
};

// ---------------------------------------------------------------------------
// Absolute-value constraints

/** reasoningUnderAbsoluteValueConstraints finds the values that absolute-value constraints allow. */
export const reasoningUnderAbsoluteValueConstraints: TopicDef = {
  ...topic(
    "reasoning-under-absolute-value-constraints",
    t("Reasoning Under Absolute-Value Constraints", "在绝对值约束下推理"),
    t(
      "Turn an absolute-value inequality into the interval of values it allows, and combine two such intervals to find the possible values of a sum or difference.",
      "把绝对值不等式化为它所允许的取值区间，并结合两个这样的区间求和或差的可能取值。",
    ),
    ["absolute-value-inequalities"],
    ["HSA.REI.B.3"],
    [
      kp(
        "values-a-constraint-allows",
        t("Values a constraint allows", "约束允许的值"),
        t(
          "$|cx - d| < e$ says that $cx - d$ is within $e$ of $0$, so $-e < cx - d < e$. Add $d$ and divide by $c$ to get the interval for $x$. For $|2x - 3| < 7$: $-7 < 2x - 3 < 7$, so $-4 < 2x < 10$ and $-2 < x < 5$. With $<$ the endpoints are excluded; with $\\le$ they are included.\n\n> **Watch out.** Do all three parts of $-e < cx - d < e$: adding $d$ only on the right of $|2x - 3| < 7$ would give $2x < 10$ but leave $-7 < 2x$, which is wrong. An endpoint such as $x = 5$ is not allowed under $<$: $|2(5) - 3| = 7$ is not less than $7$.",
          "$|cx - d| < e$ 表示 $cx - d$ 与 $0$ 的距离小于 $e$，即 $-e < cx - d < e$。各部分加 $d$ 再除以 $c$，就得到 $x$ 的区间。例如 $|2x - 3| < 7$：$-7 < 2x - 3 < 7$，所以 $-4 < 2x < 10$，$-2 < x < 5$。用 $<$ 时不含端点；用 $\\le$ 时含端点。\n\n> **注意。** $-e < cx - d < e$ 的三部分都要运算：对 $|2x - 3| < 7$ 只在右边加 $d$ 会得到 $2x < 10$，却留下错误的 $-7 < 2x$。在 $<$ 下端点不被允许，例如 $x = 5$：$|2(5) - 3| = 7$ 并不小于 $7$。",
        ),
        (rng) => {
          const c = rng.pick([1, 2, 3]);
          const lo = rng.int(-8, 2);
          const hi = lo + rng.int(2, 6);
          // cx - d lies within e of 0 exactly when lo < x < hi: d = c(lo + hi)/2, e = c(hi - lo)/2, doubled if odd.
          const s = (lo + hi) % 2 === 0 ? 1 : 2;
          const [d, e] = [(c * s * (lo + hi)) / 2, (c * s * (hi - lo)) / 2];
          const closed = rng.bool();
          const inside = (v: number) => (closed ? v >= lo && v <= hi : v > lo && v < hi);
          const right = rng.pick([...Array(hi - lo + 1).keys()].map((i) => lo + i).filter(inside));
          const outside = [lo - 1, lo - 2, hi + 1, hi + 2, lo, hi, -hi, -lo].filter((v) => !inside(v));
          const expr = poly([c * s, "x"], [-d, ""]);
          const rel = closed ? "\\le" : "<";
          const shown = rng.sample([...new Set(outside)], 3);
          const at = (v: number) => Math.abs(c * s * v - d);
          const cx = c * s === 1 ? "x" : `${c * s}x`;
          const sub = `${c * s === 1 ? paren(right) : `${c * s}(${right})`}${d === 0 ? "" : ` ${d < 0 ? "+" : "-"} ${Math.abs(d)}`}`;
          return reasoned(
            pickChoice(
              rng,
              t(
                `If $|${expr}| ${rel} ${e}$, which of the following could be the value of $x$?`,
                `若 $|${expr}| ${rel} ${e}$，则 $x$ 可能是下列哪一个值？`,
              ),
              mathText(`${right}`),
              shown.map((v) => mathText(`${v}`)),
              t(
                `**Step 1: remove the absolute value.** $${expr}$ is within $${e}$ of $0$:${steps(`${-e} ${rel} ${expr} ${rel} ${e}`)}**Step 2: isolate $x$.** Add $${d}$ to all three parts${c * s === 1 ? "" : ` and divide by $${c * s}$`}:${steps(`${-e + d} ${rel} ${cx} ${rel} ${e + d}`, `${lo} ${rel} x ${rel} ${hi}`)}Of the options only $${right}$ lies in this interval.\n\n**Check.** $|${sub}| =${at(right)}$, and $${at(right)} ${rel} ${e}$.`,
                `**第一步：去掉绝对值。** $${expr}$ 与 $0$ 的距离不超过 $${e}$：${steps(`${-e} ${rel} ${expr} ${rel} ${e}`)}**第二步：求出 $x$ 的范围。** 三部分都加 $${d}$${c * s === 1 ? "" : `，再除以 $${c * s}$`}：${steps(`${-e + d} ${rel} ${cx} ${rel} ${e + d}`, `${lo} ${rel} x ${rel} ${hi}`)}选项中只有 $${right}$ 在这个区间内。\n\n**检验。** $|${sub}| =${at(right)}$，且 $${at(right)} ${rel} ${e}$。`,
              ),
            ),
            shown.map((v) => [
              mathText(`${v}`).en,
              v === lo || v === hi
                ? `This is an endpoint: $|${expr}|$ equals $${e}$ there, and $<$ does not allow equality.`
                : `This lies ${v < lo ? "below" : "above"} the interval $${lo} ${rel} x ${rel} ${hi}$: there $|${expr}| = ${at(v)}$, more than $${e}$.`,
              v === lo || v === hi
                ? `这是端点：此处 $|${expr}|$ 等于 $${e}$，而 $<$ 不允许相等。`
                : `它在区间 $${lo} ${rel} x ${rel} ${hi}$ 的${v < lo ? "左边" : "右边"}：此处 $|${expr}| = ${at(v)}$，大于 $${e}$。`,
            ]),
          );
        },
      ),
      kp(
        "combining-two-constraints",
        t("Combining two constraints", "结合两个约束"),
        t(
          "If $|x - 3| < 2$ and $|y + 1| < 1$, then $1 < x < 5$ and $-2 < y < 0$. A sum takes its extremes from the extremes of both: $-1 < x + y < 5$. For a difference, pair the largest $x$ with the smallest $y$: $x - y$ is below $5 - (-2) = 7$ and above $1 - 0 = 1$, so $1 < x - y < 7$.\n\n> **Watch out.** Subtracting the bounds in order is wrong: $1 - (-2) = 3$ and $5 - 0 = 5$ would give $3 < x - y < 5$, but $x = 1.1$, $y = -0.1$ gives $x - y = 1.2$, outside that range.",
          "若 $|x - 3| < 2$，$|y + 1| < 1$，则 $1 < x < 5$，$-2 < y < 0$。和的极端值来自两者的极端值：$-1 < x + y < 5$。对于差，要用最大的 $x$ 配最小的 $y$：$x - y$ 小于 $5 - (-2) = 7$，大于 $1 - 0 = 1$，所以 $1 < x - y < 7$。\n\n> **注意。** 把上下界按顺序相减是错的：$1 - (-2) = 3$，$5 - 0 = 5$，会得到 $3 < x - y < 5$，但 $x = 1.1$，$y = -0.1$ 时 $x - y = 1.2$，不在这个范围内。",
        ),
        (rng) => {
          const [a, b, c, d] = [rng.int(-5, 6), rng.int(1, 4), rng.int(-5, 6), rng.int(1, 3)];
          const sum = rng.bool();
          const [lo, hi] = sum ? [a + c - b - d, a + c + b + d] : [a - c - b - d, a - c + b + d];
          const right = rng.int(lo + 1, hi - 1);
          // Wrong values: the endpoints, values past them, and values from the other operation's interval.
          const other = sum ? [a - c - b - d, a - c + b + d] : [a + c - b - d, a + c + b + d];
          const outside = [lo, hi, lo - 1, hi + 1, ...other].filter((v) => v <= lo || v >= hi);
          const target = sum ? "x + y" : "x - y";
          const [xLo, xHi, yLo, yHi] = [a - b, a + b, c - d, c + d];
          const shown = rng.sample([...new Set(outside)], 3);
          const otherTarget = sum ? "x - y" : "x + y";
          const centre = sum ? a + c : a - c;
          return reasoned(
            pickChoice(
              rng,
              t(
                `If $|${poly([1, "x"], [-a, ""])}| < ${b}$ and $|${poly([1, "y"], [-c, ""])}| < ${d}$, which of the following could be the value of $${target}$?`,
                `若 $|${poly([1, "x"], [-a, ""])}| < ${b}$，$|${poly([1, "y"], [-c, ""])}| < ${d}$，则 $${target}$ 可能是下列哪一个值？`,
              ),
              mathText(`${right}`),
              shown.map((v) => mathText(`${v}`)),
              t(
                `**Step 1: turn each constraint into an interval.** $${xLo} < x < ${xHi}$ and $${yLo} < y < ${yHi}$.\n\n**Step 2: combine the intervals.** ${sum ? `Adding the bounds gives $${lo} < x + y < ${hi}$.` : `The largest $x - y$ comes from the largest $x$ and the smallest $y$, and the smallest from the reverse: $${xLo} - ${paren(yHi)} < x - y < ${xHi} - ${paren(yLo)}$, that is $${lo} < x - y < ${hi}$.`} Of the options only $${right}$ lies strictly between these bounds.\n\n**Check.** The centres $x = ${a}$ and $y = ${c}$ satisfy both constraints and give $${target} = ${centre}$, which is in the middle of $${lo} < ${target} < ${hi}$, as it should be.`,
                `**第一步：把每个约束化为区间。** $${xLo} < x < ${xHi}$，$${yLo} < y < ${yHi}$。\n\n**第二步：结合两个区间。** ${sum ? `把上下界相加得 $${lo} < x + y < ${hi}$。` : `$x - y$ 的最大值来自最大的 $x$ 和最小的 $y$，最小值则相反：$${xLo} - ${paren(yHi)} < x - y < ${xHi} - ${paren(yLo)}$，即 $${lo} < x - y < ${hi}$。`}选项中只有 $${right}$ 严格位于这两个界之间。\n\n**检验。** 中心 $x = ${a}$、$y = ${c}$ 满足两个约束，得 $${target} = ${centre}$，恰在 $${lo} < ${target} < ${hi}$ 的正中，符合预期。`,
              ),
            ),
            shown.map((v) => [
              mathText(`${v}`).en,
              v === lo || v === hi
                ? `This is an endpoint: reaching it would need $x$ and $y$ at endpoints of their intervals, which $<$ excludes.`
                : other.includes(v)
                  ? `This is a bound for $${otherTarget}$, not $${target}$, and it lies outside $${lo} < ${target} < ${hi}$.`
                  : `This lies ${v < lo ? "below" : "above"} the range $${lo} < ${target} < ${hi}$.`,
              v === lo || v === hi
                ? `这是端点：要取到它，$x$ 和 $y$ 都得在各自区间的端点上，而 $<$ 不允许。`
                : other.includes(v)
                  ? `这是 $${otherTarget}$ 的界，不是 $${target}$ 的，而且它在 $${lo} < ${target} < ${hi}$ 之外。`
                  : `它在范围 $${lo} < ${target} < ${hi}$ 的${v < lo ? "下方" : "上方"}。`,
            ]),
          );
        },
      ),
    ],
  ),
  intro: t(
    "If $|x - 4| < 3$, then $x$ is within $3$ of $4$: $-3 < x - 4 < 3$, so $1 < x < 7$.\n\nCheck: $x = 6$ is in the interval, and $|6 - 4| = 2 < 3$; $x = 7$ is not, and $|7 - 4| = 3$ is not less than $3$.\n\nIn this lesson we turn absolute-value inequalities into intervals and combine two intervals to find the possible values of a sum or a difference.",
    "若 $|x - 4| < 3$，则 $x$ 与 $4$ 的距离小于 $3$：$-3 < x - 4 < 3$，所以 $1 < x < 7$。\n\n检验：$x = 6$ 在区间内，$|6 - 4| = 2 < 3$；$x = 7$ 不在，$|7 - 4| = 3$ 并不小于 $3$。\n\n本课我们把绝对值不等式化为区间，并结合两个区间求和或差的可能取值。",
  ),
};

// ---------------------------------------------------------------------------
// Homogeneous equations

/** findingVariableRatiosFromHomogeneousEquations finds x/y from equations whose terms all have the same degree. */
export const findingVariableRatiosFromHomogeneousEquations: TopicDef = {
  ...topic(
    "finding-variable-ratios-from-homogeneous-equations",
    t("Finding Variable Ratios From Homogeneous Equations", "由齐次方程求变量之比"),
    t(
      "Find the ratio of two variables from an equation whose terms all have the same degree, and use a known ratio to evaluate a quotient of such expressions.",
      "由各项次数都相同的方程求两个变量之比，并利用已知的比求这类式子之商的值。",
    ),
    ["solving-quadratic-equations-by-factoring"],
    ["HSA.SSE.A.2"],
    [
      kp(
        "a-linear-relation",
        t("A linear relation", "一次关系"),
        t(
          "When every term contains $x$ or $y$ to the first power, collect the $x$ terms on one side and the $y$ terms on the other, then divide. From $7x + 2y = 3x + 8y$: $4x = 6y$, so $\\frac{x}{y} = \\frac{6}{4} = \\frac{3}{2}$. Neither value is fixed; only their ratio is.\n\n> **Watch out.** From $4x = 6y$ the ratio $\\frac{x}{y}$ is $\\frac{6}{4}$, the coefficient of $y$ over the coefficient of $x$, not $\\frac{4}{6}$: divide both sides by $4y$.",
          "当每一项都含 $x$ 或 $y$ 的一次方时，把 $x$ 项移到一边、$y$ 项移到另一边，再相除。由 $7x + 2y = 3x + 8y$ 得 $4x = 6y$，所以 $\\frac{x}{y} = \\frac{6}{4} = \\frac{3}{2}$。两个值都不确定，确定的只是它们的比。\n\n> **注意。** 由 $4x = 6y$ 得 $\\frac{x}{y} = \\frac{6}{4}$，是 $y$ 的系数比 $x$ 的系数，而不是 $\\frac{4}{6}$：两边同除以 $4y$ 即可看出。",
        ),
        (rng) => {
          let [a, b, c, d] = [0, 0, 0, 0];
          do {
            [a, b, c, d] = [rng.int(1, 9), rng.int(1, 9), rng.int(1, 9), rng.int(1, 9)];
          } while (a === c || b === d);
          const ratio = Q.of(d - b, a - c);
          const [x0, y0] = [d - b, a - c];
          return numberProblem({
            prompt: t(
              `If $${poly([a, "x"], [b, "y"])} = ${poly([c, "x"], [d, "y"])}$ and $y \\ne 0$, what is the value of $\\frac{x}{y}$?`,
              `若 $${poly([a, "x"], [b, "y"])} = ${poly([c, "x"], [d, "y"])}$，且 $y \\ne 0$，则 $\\frac{x}{y}$ 的值是多少？`,
            ),
            answer: ratio,
            form: "fraction",
            mistakes: unique([
              why(
                Q.of(a - c, d - b),
                "This is $\\frac{y}{x}$, upside down: divide both sides by $y$ and by the coefficient of $x$.",
                "这是 $\\frac{y}{x}$，颠倒了：两边同除以 $y$ 和 $x$ 的系数。",
              ),
              why(
                ratio.neg(),
                "The sign is wrong: moving a term to the other side changes its sign once, not twice.",
                "符号错了：把一项移到另一边只变一次号。",
              ),
              why(
                Q.of(d + b, a - c),
                `This adds $${b}y$ to the right side; moving it across means subtracting it: $${d}y - ${b}y$.`,
                `这里把 $${b}y$ 加到了右边；移项应当减去它：$${d}y - ${b}y$。`,
              ),
              why(
                Q.of(d, a),
                "This ignores the terms on the other sides; collect all the $x$ terms and all the $y$ terms first.",
                "这里忽略了另一边的项；要先把所有 $x$ 项和所有 $y$ 项分别合并。",
              ),
            ]),
            solution: t(
              `**Step 1: collect like terms.** Move the $x$ terms to the left and the $y$ terms to the right:${steps(`${poly([a - c, "x"])} = ${poly([d - b, "y"])}`)}**Step 2: divide.** Divide both sides by $${poly([a - c, "y"])}$:${steps(`\\frac{x}{y} = ${ratio.toLatex()}`)}**Check.** Take $x = ${x0}$ and $y = ${y0}$: the left side is $${a}(${x0}) + ${b}(${y0}) = ${a * x0 + b * y0}$ and the right side is $${c}(${x0}) + ${d}(${y0}) =${c * x0 + d * y0}$.`,
              `**第一步：合并同类项。** 把 $x$ 项移到左边，$y$ 项移到右边：${steps(`${poly([a - c, "x"])} = ${poly([d - b, "y"])}`)}**第二步：相除。** 两边同除以 $${poly([a - c, "y"])}$：${steps(`\\frac{x}{y} = ${ratio.toLatex()}`)}**检验。** 取 $x = ${x0}$，$y = ${y0}$：左边 $${a}(${x0}) + ${b}(${y0}) = ${a * x0 + b * y0}$，右边 $${c}(${x0}) + ${d}(${y0}) =${c * x0 + d * y0}$。`,
            ),
          });
        },
      ),
      kp(
        "a-quotient-from-a-known-ratio",
        t("A quotient from a known ratio", "由已知比求商"),
        t(
          "If $\\frac{x}{y} = 3$, divide the top and bottom of $\\frac{2x + y}{x - y}$ by $y$: it becomes $\\frac{2\\frac{x}{y} + 1}{\\frac{x}{y} - 1} = \\frac{2(3) + 1}{3 - 1} = \\frac{7}{2}$. Equivalently, take $x = 3y$ and cancel $y$. This works because every term has the same degree.\n\n> **Watch out.** Divide every term by $y$, including the $y$ terms themselves, which become $1$: $\\frac{2x + y}{x - y}$ is not $\\frac{2(3)}{3}$, and it is not $\\frac{2 + 1}{1 - 1}$, which treats $x$ and $y$ as equal.",
          "若 $\\frac{x}{y} = 3$，把 $\\frac{2x + y}{x - y}$ 的分子分母同除以 $y$：得 $\\frac{2\\frac{x}{y} + 1}{\\frac{x}{y} - 1} = \\frac{2(3) + 1}{3 - 1} = \\frac{7}{2}$。也可以令 $x = 3y$ 再约去 $y$。之所以可行，是因为每一项的次数都相同。\n\n> **注意。** 每一项都要除以 $y$，$y$ 项本身也要除，得到 $1$：$\\frac{2x + y}{x - y}$ 不是 $\\frac{2(3)}{3}$，也不是把 $x$ 和 $y$ 看作相等的 $\\frac{2 + 1}{1 - 1}$。",
        ),
        (rng) => {
          const r = rng.pick([-3, -2, 2, 3, 4, 5]);
          let [p, q, s, u] = [0, 0, 0, 0];
          do {
            [p, q, s, u] = [rng.int(1, 5), nonzero(rng, 5), rng.int(1, 5), nonzero(rng, 5)];
          } while (s * r + u === 0 || p * r + q === 0);
          const answer = Q.of(p * r + q, s * r + u);
          const top = poly([p, "x"], [q, "y"]);
          const bottom = poly([s, "x"], [u, "y"]);
          return numberProblem({
            prompt: t(
              `If $\\frac{x}{y} = ${r}$, what is the value of $\\frac{${top}}{${bottom}}$?`,
              `若 $\\frac{x}{y} = ${r}$，则 $\\frac{${top}}{${bottom}}$ 的值是多少？`,
            ),
            answer,
            form: "fraction",
            mistakes: unique(
              (
                [
                  [
                    p + q,
                    s + u,
                    `This treats $x$ and $y$ as equal; $x$ is $${r}$ times $y$.`,
                    `这里把 $x$ 和 $y$ 看作相等了；$x$ 是 $y$ 的 $${r}$ 倍。`,
                  ],
                  [
                    p * r - q,
                    s * r - u,
                    "The $y$ terms have the wrong sign; keep the signs of the expression.",
                    "$y$ 项的符号错了；要保留原式中的符号。",
                  ],
                  [
                    q * r + p,
                    u * r + s,
                    `This replaces $y$ with $${r}x$; it is $x$ that equals $${r}y$.`,
                    `这里把 $y$ 换成了 $${r}x$；等于 $${r}y$ 的是 $x$。`,
                  ],
                  [
                    p * r,
                    s * r,
                    "This drops the $y$ terms; each $y$ term divided by $y$ is its coefficient, not $0$.",
                    "这里丢掉了 $y$ 项；每个 $y$ 项除以 $y$ 后是它的系数，不是 $0$。",
                  ],
                ] as const
              )
                .filter(([, den]) => den !== 0)
                .map(([num, den, en, zh]) => why(Q.of(num, den), en, zh)),
            ),
            solution: t(
              `**Step 1: write $x$ in terms of $y$.** $\\frac{x}{y} = ${r}$ means $x = ${r}y$.\n\n**Step 2: substitute and cancel $y$.**${steps(`\\frac{${poly([p, `(${r}y)`], [q, "y"])}}{${poly([s, `(${r}y)`], [u, "y"])}} = \\frac{${p * r + q}y}{${s * r + u}y} = ${answer.toLatex()}`)}**Check.** Take $y = 1$ and $x = ${r}$: the quotient is $${s * r + u === 1 ? p * r + q : `\\frac{${p * r + q}}{${s * r + u}} = ${answer.toLatex()}`}$; with $y = 2$, $x = ${2 * r}$ it is $\\frac{${2 * (p * r + q)}}{${2 * (s * r + u)}}$, the same value.`,
              `**第一步：用 $y$ 表示 $x$。** $\\frac{x}{y} = ${r}$ 即 $x = ${r}y$。\n\n**第二步：代入并约去 $y$。**${steps(`\\frac{${poly([p, `(${r}y)`], [q, "y"])}}{${poly([s, `(${r}y)`], [u, "y"])}} = \\frac{${p * r + q}y}{${s * r + u}y} = ${answer.toLatex()}`)}**检验。** 取 $y = 1$，$x = ${r}$：商为 $${s * r + u === 1 ? p * r + q : `\\frac{${p * r + q}}{${s * r + u}} = ${answer.toLatex()}`}$；取 $y = 2$，$x = ${2 * r}$，商为 $\\frac{${2 * (p * r + q)}}{${2 * (s * r + u)}}$，值相同。`,
            ),
          });
        },
      ),
      kp(
        "a-quadratic-relation",
        t("A quadratic relation", "二次关系"),
        t(
          "An equation such as $x^{2} - 5xy + 6y^{2} = 0$ factors like a quadratic in $x$: $(x - 2y)(x - 3y) = 0$. So $x = 2y$ or $x = 3y$, and with $y \\ne 0$ the ratio $\\frac{x}{y}$ is $2$ or $3$. Dividing the equation by $y^{2}$ gives the same thing: $\\left(\\frac{x}{y}\\right)^{2} - 5\\frac{x}{y} + 6 = 0$.\n\n> **Watch out.** The factor $x - 2y$ gives $\\frac{x}{y} = 2$, not $-2$. And the coefficients $5$ and $6$ are the sum and product of the ratios, not ratios themselves.",
          "像 $x^{2} - 5xy + 6y^{2} = 0$ 这样的方程可以像关于 $x$ 的二次式一样分解：$(x - 2y)(x - 3y) = 0$。所以 $x = 2y$ 或 $x = 3y$，在 $y \\ne 0$ 时 $\\frac{x}{y}$ 为 $2$ 或 $3$。把方程除以 $y^{2}$ 也得到同样结果：$\\left(\\frac{x}{y}\\right)^{2} - 5\\frac{x}{y} + 6 = 0$。\n\n> **注意。** 因式 $x - 2y$ 给出 $\\frac{x}{y} = 2$，不是 $-2$。系数 $5$ 和 $6$ 是两个比值的和与积，本身不是比值。",
        ),
        (rng) => {
          const [p, q] = rng.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], 2) as [number, number];
          const eq = poly([1, "x^{2}"], [-(p + q), "xy"], [p * q, "y^{2}"]);
          const right = rng.pick([p, q]);
          const wrong = [-p, -q, p * q, p + q, -(p + q)].filter((v) => v !== p && v !== q);
          const signed = (v: number, s: string) => (v === 0 ? "" : ` ${v < 0 ? "-" : "+"} ${Math.abs(v)}${s}`);
          const at = `${paren(right)}^{2}${signed(-(p + q), ` \\cdot ${paren(right)}`)}${signed(p * q, "")}`;
          const reasons = new Map<number, readonly [string, string]>();
          const add = (v: number, en: string, zh: string) => {
            if (!reasons.has(v)) reasons.set(v, [en, zh]);
          };
          add(
            -p,
            `The sign is flipped: the factor $${poly([1, "x"], [-p, "y"])}$ is zero when $x = ${poly([p, "y"])}$.`,
            `符号反了：因式 $${poly([1, "x"], [-p, "y"])}$ 在 $x = ${poly([p, "y"])}$ 时为零。`,
          );
          add(
            -q,
            `The sign is flipped: the factor $${poly([1, "x"], [-q, "y"])}$ is zero when $x = ${poly([q, "y"])}$.`,
            `符号反了：因式 $${poly([1, "x"], [-q, "y"])}$ 在 $x = ${poly([q, "y"])}$ 时为零。`,
          );
          add(
            p * q,
            `This is the coefficient of $y^{2}$, the product of the two ratios, not a ratio.`,
            `这是 $y^{2}$ 的系数，即两个比值之积，本身不是比值。`,
          );
          add(p + q, `This is the sum of the two ratios, not a ratio.`, `这是两个比值之和，本身不是比值。`);
          add(-(p + q), `This is the coefficient of $xy$, not a ratio.`, `这是 $xy$ 的系数，本身不是比值。`);
          return reasoned(
            pickChoice(
              rng,
              t(
                `If $${eq} = 0$ and $y \\ne 0$, which of the following is a possible value of $\\frac{x}{y}$?`,
                `若 $${eq} = 0$，且 $y \\ne 0$，则 $\\frac{x}{y}$ 可能是下列哪一个值？`,
              ),
              mathText(`${right}`),
              wrong.map((v) => mathText(`${v}`)),
              t(
                `**Step 1: factor as a quadratic in $x$.** $(${poly([1, "x"], [-p, "y"])})(${poly([1, "x"], [-q, "y"])}) = 0$, so $x = ${poly([p, "y"])}$ or $x = ${poly([q, "y"])}$.\n\n**Step 2: divide by $y$.** The possible values of $\\frac{x}{y}$ are $${p}$ and $${q}$, and $${right}$ is among the options.\n\n**Check.** Divide the equation by $y^{2}$ and put $\\frac{x}{y} = ${right}$: $${at} = 0$.`,
                `**第一步：看作关于 $x$ 的二次式分解。** $(${poly([1, "x"], [-p, "y"])})(${poly([1, "x"], [-q, "y"])}) = 0$，所以 $x = ${poly([p, "y"])}$ 或 $x = ${poly([q, "y"])}$。\n\n**第二步：除以 $y$。** $\\frac{x}{y}$ 的可能值为 $${p}$ 和 $${q}$，选项中的是 $${right}$。\n\n**检验。** 方程除以 $y^{2}$，代入 $\\frac{x}{y} = ${right}$：$${at} = 0$。`,
              ),
            ),
            [...reasons].map(([v, [en, zh]]) => [mathText(`${v}`).en, en, zh] as const),
          );
        },
      ),
    ],
  ),
  intro: t(
    "If $5x - 2y = 2x + 4y$, collect the $x$ terms and the $y$ terms: $3x = 6y$, so $x = 2y$ and $\\frac{x}{y} = 2$.\n\nCheck: $x = 2$, $y = 1$ gives $5(2) - 2(1) = 8$ on the left and $2(2) + 4(1) = 8$ on the right.\n\nIn this lesson we find the ratio of two variables from an equation whose terms all have the same degree, and use a known ratio to evaluate a quotient.",
    "若 $5x - 2y = 2x + 4y$，把 $x$ 项和 $y$ 项分别合并：$3x = 6y$，所以 $x = 2y$，$\\frac{x}{y} = 2$。\n\n检验：取 $x = 2$，$y = 1$，左边 $5(2) - 2(1) = 8$，右边 $2(2) + 4(1) = 8$。\n\n本课我们由各项次数都相同的方程求两个变量之比，并利用已知的比求商的值。",
  ),
};

// ---------------------------------------------------------------------------
// Quadratics with a parameter

/** rootsText names two solutions as an answer option. */
const rootsText = (a: string, b: string): Text => t(`$x = ${a}$ or $x = ${b}$`, `$x = ${a}$ 或 $x = ${b}$`);

/** solvingQuadraticEquationsContainingUnknownParameters solves quadratics whose coefficients contain a parameter. */
export const solvingQuadraticEquationsContainingUnknownParameters: TopicDef = {
  ...topic(
    "solving-quadratic-equations-containing-unknown-parameters",
    t("Solving Quadratic Equations Containing Unknown Parameters", "解含未知参数的二次方程"),
    t(
      "Solve a quadratic whose coefficients contain a parameter by factoring in terms of the parameter, and use one known solution to find the parameter and the other solution.",
      "通过用参数表示的因式分解来解系数含参数的二次方程，并利用一个已知解求出参数和另一个解。",
    ),
    ["solving-quadratic-equations-by-factoring"],
    ["HSA.REI.B.4b"],
    [
      kp(
        "solving-in-terms-of-a-parameter",
        t("Solving in terms of a parameter", "用参数表示解"),
        t(
          "Treat the parameter as a fixed number and factor as usual. For $x^{2} - kx - 6k^{2} = 0$, look for two terms with product $-6k^{2}$ and sum $-k$: they are $-3k$ and $2k$, so $(x - 3k)(x + 2k) = 0$ and $x = 3k$ or $x = -2k$. Check by substituting a value such as $k = 1$: $x^{2} - x - 6 = 0$ has the solutions $3$ and $-2$.\n\n> **Watch out.** A factor gives a solution of the opposite sign: $x - 3k = 0$ means $x = 3k$, not $-3k$. The solutions are the two terms whose product and sum fit, not the product and sum themselves.",
          "把参数看作一个固定的数，照常分解。对于 $x^{2} - kx - 6k^{2} = 0$，找积为 $-6k^{2}$、和为 $-k$ 的两项：它们是 $-3k$ 和 $2k$，所以 $(x - 3k)(x + 2k) = 0$，$x = 3k$ 或 $x = -2k$。可以代入 $k = 1$ 之类的值来检验：$x^{2} - x - 6 = 0$ 的解是 $3$ 和 $-2$。\n\n> **注意。** 因式给出的解与因式中的项符号相反：$x - 3k = 0$ 意味着 $x = 3k$，不是 $-3k$。解是积与和都符合的那两项，而不是积与和本身。",
        ),
        (rng) => {
          const [p, q] = rng.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], 2) as [number, number];
          const v = rng.pick(["k", "a", "c", "m"]);
          const eq = poly([1, "x^{2}"], [-(p + q), `${v}x`], [p * q, `${v}^{2}`]);
          const r = (c: number) => poly([c, v]);
          const factor = (c: number) => `(${poly([1, "x"], [-c, v])})`;
          const both = (a: number, b: number) => (a === p && b === q) || (a === q && b === p);
          // A pair that names the same two solutions in the other order would be a second correct option.
          const pairs = (
            [
              [-p, -q],
              [p, -q],
              [-p, q],
              [p + q, p * q],
            ] as const
          ).filter(([a, b]) => !both(a, b));
          const at1 = poly([1, "x^{2}"], [-(p + q), "x"], [p * q, ""]);
          return reasoned(
            pickChoice(
              rng,
              t(`In terms of $${v}$, what are the solutions of $${eq} = 0$?`, `用 $${v}$ 表示，方程 $${eq} = 0$ 的解是什么？`),
              rootsText(r(p), r(q)),
              pairs.map(([a, b]) => rootsText(r(a), r(b))),
              t(
                `**Step 1: factor.** Treat $${v}$ as a fixed number. The terms $${r(-p)}$ and $${r(-q)}$ have product $${poly([p * q, `${v}^{2}`])}$ and sum $${r(-(p + q))}$, so${steps(`${eq} = ${factor(p)}${factor(q)}`)}**Step 2: set each factor to zero.** $${poly([1, "x"], [-p, v])} = 0$ gives $x = ${r(p)}$, and $${poly([1, "x"], [-q, v])} = 0$ gives $x = ${r(q)}$.\n\n**Check.** Take $${v} = 1$: the equation becomes $${at1} = 0$, and $x = ${p}$ gives $${p * p} ${p + q === 0 ? "" : `${-(p + q) * p < 0 ? "-" : "+"} ${Math.abs((p + q) * p)} `}${p * q < 0 ? "-" : "+"} ${Math.abs(p * q)} = 0$.`,
                `**第一步：因式分解。** 把 $${v}$ 看作固定的数。$${r(-p)}$ 与 $${r(-q)}$ 的积为 $${poly([p * q, `${v}^{2}`])}$，和为 $${r(-(p + q))}$，所以${steps(`${eq} = ${factor(p)}${factor(q)}`)}**第二步：令每个因式为零。** $${poly([1, "x"], [-p, v])} = 0$ 得 $x = ${r(p)}$，$${poly([1, "x"], [-q, v])} = 0$ 得 $x = ${r(q)}$。\n\n**检验。** 取 $${v} = 1$，方程变为 $${at1} = 0$，$x = ${p}$ 时 $${p * p} ${p + q === 0 ? "" : `${-(p + q) * p < 0 ? "-" : "+"} ${Math.abs((p + q) * p)} `}${p * q < 0 ? "-" : "+"} ${Math.abs(p * q)} = 0$。`,
              ),
            ),
            [
              [
                rootsText(r(-p), r(-q)).en,
                `Both signs are flipped: a factor $${poly([1, "x"], [-p, v])}$ is zero when $x$ is the opposite of its second term.`,
                `两个符号都反了：因式 $${poly([1, "x"], [-p, v])}$ 在 $x$ 等于它第二项的相反数时为零。`,
              ],
              [
                rootsText(r(p), r(-q)).en,
                `The second solution has the wrong sign: the factor $${poly([1, "x"], [-q, v])}$ is zero at the opposite of its second term.`,
                `第二个解的符号错了：因式 $${poly([1, "x"], [-q, v])}$ 在它第二项的相反数处为零。`,
              ],
              [
                rootsText(r(-p), r(q)).en,
                `The first solution has the wrong sign: the factor $${poly([1, "x"], [-p, v])}$ is zero at the opposite of its second term.`,
                `第一个解的符号错了：因式 $${poly([1, "x"], [-p, v])}$ 在它第二项的相反数处为零。`,
              ],
              [
                rootsText(r(p + q), r(p * q)).en,
                `These come from the sum and the product in the coefficients; the solutions are the two terms that have that sum and product.`,
                `这是由系数中的和与积直接得到的；解应是具有这个和与积的两项。`,
              ],
            ],
          );
        },
      ),
      kp(
        "the-other-solution-from-a-known-one",
        t("The other solution from a known one", "由已知解求另一个解"),
        t(
          "If $x = 2$ is a solution of $x^{2} + kx - 10 = 0$, substitute it to find the parameter: $4 + 2k - 10 = 0$, so $k = 3$. The equation is $x^{2} + 3x - 10 = (x - 2)(x + 5) = 0$, and the other solution is $x = -5$. As a check, the two solutions multiply to the constant term: $2(-5) = -10$.\n\n> **Watch out.** The value of $k$ is a step, not the answer: use it to write the equation and factor it. The factor $x + 5$ gives the solution $-5$, with the opposite sign.",
          "若 $x = 2$ 是 $x^{2} + kx - 10 = 0$ 的一个解，代入它求参数：$4 + 2k - 10 = 0$，所以 $k = 3$。方程为 $x^{2} + 3x - 10 = (x - 2)(x + 5) = 0$，另一个解是 $x = -5$。检验：两个解之积等于常数项：$2(-5) = -10$。\n\n> **注意。** $k$ 的值只是中间一步，不是答案：要用它写出方程再分解。因式 $x + 5$ 给出的解是 $-5$，符号相反。",
        ),
        (rng) => {
          const r = rng.int(2, 6) * (rng.bool() ? 1 : -1);
          let s = 0;
          do s = nonzero(rng, 7);
          while (s === r);
          const c = r * s;
          const k = -(r + s);
          const eq = `x^{2} + kx ${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0`;
          const full = poly([1, "x^{2}"], [k, "x"], [c, ""]);
          const factored = `(${poly([1, "x"], [-r, ""])})(${poly([1, "x"], [-s, ""])})`;
          const mistakes = [
            why(
              -s,
              "This has the wrong sign: setting the second factor equal to $0$ moves its constant across and changes its sign.",
              "符号错了：令第二个因式为 $0$ 时，常数移到另一边要变号。",
            ),
            why(
              k,
              "This is the value of $k$, not the other solution: use $k$ to write the equation and factor it.",
              "这是 $k$ 的值，不是另一个解：要用 $k$ 写出方程再分解。",
            ),
            why(
              -r,
              "This is the opposite of the given solution; the other solution comes from the second factor.",
              "这是已知解的相反数；另一个解来自第二个因式。",
            ),
            why(
              c - r,
              "This subtracts the given solution from the constant term; the two solutions multiply to the constant term, they do not add to it.",
              "这里用常数项减去了已知解；两个解之积等于常数项，而不是两解之和。",
            ),
          ].filter((m, i, all) => m.value !== s && all.findIndex((n) => n.value === m.value) === i);
          return numberProblem({
            prompt: t(
              `$x = ${r}$ is a solution of $${eq}$, where $k$ is a constant. What is the other solution?`,
              `$x = ${r}$ 是方程 $${eq}$ 的一个解，其中 $k$ 是常数。另一个解是多少？`,
            ),
            answer: s,
            solveFor: "x",
            mistakes,
            solution: t(
              `**Step 1: find $k$.** A solution makes the equation true, so substitute $x = ${r}$:${steps(`${paren(r)}^{2} + ${paren(r)}k ${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0`, `${poly([r, "k"])} = ${-(r * r + c)}`, `k = ${k}`)}**Step 2: factor.** The equation is $${full} = 0$. One factor is $${poly([1, "x"], [-r, ""])}$, from the known solution, and the other must make the product of the constants $${c}$:${steps(`${full} = ${factored}`)}So the other solution is $x = ${s}$.\n\n**Check.** The two solutions multiply to the constant term, $${paren(r)} \\cdot ${paren(s)} = ${c}$, and add to $-k$: $${r} + ${paren(s)} = ${r + s}$.`,
              `**第一步：求 $k$。** 解使方程成立，所以代入 $x = ${r}$：${steps(`${paren(r)}^{2} + ${paren(r)}k ${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0`, `${poly([r, "k"])} = ${-(r * r + c)}`, `k = ${k}`)}**第二步：因式分解。** 方程是 $${full} = 0$。由已知解得一个因式 $${poly([1, "x"], [-r, ""])}$，另一个因式要使常数之积为 $${c}$：${steps(`${full} = ${factored}`)}所以另一个解是 $x = ${s}$。\n\n**检验。** 两个解之积等于常数项，$${paren(r)} \\cdot ${paren(s)} = ${c}$；两解之和等于 $-k$：$${r} + ${paren(s)} = ${r + s}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Factor $x^{2} + 2kx - 15k^{2} = 0$ as if $k$ were a number: the terms $5k$ and $-3k$ have product $-15k^{2}$ and sum $2k$, so $(x + 5k)(x - 3k) = 0$ and $x = -5k$ or $x = 3k$.\n\nCheck: with $k = 1$ the equation is $x^{2} + 2x - 15 = 0$, and $x = 3$ gives $9 + 6 - 15 = 0$.\n\nIn this lesson we solve quadratics whose coefficients contain a parameter, find the parameter from one known solution, and use it to find the other solution.",
    "把 $k$ 当作一个数来分解 $x^{2} + 2kx - 15k^{2} = 0$：$5k$ 与 $-3k$ 的积为 $-15k^{2}$，和为 $2k$，所以 $(x + 5k)(x - 3k) = 0$，$x = -5k$ 或 $x = 3k$。\n\n检验：$k = 1$ 时方程为 $x^{2} + 2x - 15 = 0$，$x = 3$ 时 $9 + 6 - 15 = 0$。\n\n本课我们解系数含参数的二次方程，由一个已知解求出参数，再用它求另一个解。",
  ),
};

// ---------------------------------------------------------------------------
// Completing the square with an odd linear coefficient

/** oddCoefficients are the odd linear coefficients of the completing-the-square problems. */
const oddCoefficients = [-13, -11, -9, -7, -5, -3, -1, 1, 3, 5, 7, 9, 11, 13];

/** completingTheSquareWithOddLinearTerms completes the square when half the linear coefficient is a fraction. */
export const completingTheSquareWithOddLinearTerms: TopicDef = {
  ...topic(
    "completing-the-square-with-odd-linear-terms",
    t("Completing the Square With Odd Linear Terms", "一次项系数为奇数时的配方"),
    t(
      "Complete the square when the coefficient of the linear term is odd, so that half of it and its square are fractions.",
      "在一次项系数为奇数时配方，此时一次项系数的一半及其平方都是分数。",
    ),
    ["completing-the-square"],
    ["HSA.SSE.B.3b"],
    [
      kp(
        "the-constant-that-completes-the-square",
        t("The constant that completes the square", "配成完全平方的常数"),
        t(
          "Expanding $(x + h)^{2}$ gives $x^{2} + 2hx + h^{2}$: the linear coefficient is twice $h$, and the constant is $h$ squared. So $x^{2} + bx + c$ is a perfect square exactly when $h$ is half of $b$ and $c$ is the square of that half. For $x^{2} + 5x + c$, half of $5$ is $\\frac{5}{2}$, so $c = \\left(\\frac{5}{2}\\right)^{2} = \\frac{25}{4}$ and $x^{2} + 5x + \\frac{25}{4} = \\left(x + \\frac{5}{2}\\right)^{2}$. When $b$ is odd the half is a fraction; keep it as a fraction rather than rounding.\n\n> **Watch out.** Square the whole fraction, top and bottom: $\\left(\\frac{5}{2}\\right)^{2}$ is $\\frac{25}{4}$, not $\\frac{25}{2}$. Stopping at the half, or squaring $b$ without halving it, misses the constant. The square is never negative, even when $b$ is.",
          "展开 $(x + h)^{2}$ 得 $x^{2} + 2hx + h^{2}$：一次项系数是 $h$ 的两倍，常数项是 $h$ 的平方。所以当 $h$ 是 $b$ 的一半、$c$ 是这一半的平方时，$x^{2} + bx + c$ 才是完全平方式。对于 $x^{2} + 5x + c$，$5$ 的一半是 $\\frac{5}{2}$，所以 $c = \\left(\\frac{5}{2}\\right)^{2} = \\frac{25}{4}$，且 $x^{2} + 5x + \\frac{25}{4} = \\left(x + \\frac{5}{2}\\right)^{2}$。$b$ 是奇数时，它的一半是分数，要保留分数，不要取近似值。\n\n> **注意。** 要把整个分数平方，分子分母都平方：$\\left(\\frac{5}{2}\\right)^{2}$ 是 $\\frac{25}{4}$，而不是 $\\frac{25}{2}$。只求出一半就停下，或者没有减半就把 $b$ 平方，都得不到这个常数。即使 $b$ 是负数，它一半的平方也不会是负数。",
        ),
        (rng) => {
          const b = rng.pick(oddCoefficients);
          const v = rng.pick(["x", "t", "y", "n"]);
          const half = Q.of(b, 2);
          const answer = half.mul(half);
          const expr = `${poly([1, `${v}^{2}`], [b, v])} + c`;
          return numberProblem({
            prompt: t(`What value of $c$ makes $${expr}$ a perfect square trinomial?`, `$c$ 取什么值时，$${expr}$ 是完全平方三项式？`),
            answer,
            form: "fraction",
            solveFor: "c",
            wrong: [half, Q.of(b * b, 2), Q.of(b * b), half.abs()],
            solution: t(
              `**Step 1: halve the linear coefficient.** A perfect square $\\left(${v} + h\\right)^{2}$ has linear coefficient $2h$, so $h$ is half of $${b}$:${steps(`h = \\frac{${b}}{2} = ${half.toLatex()}`)}**Step 2: square the half.** The constant of the square is $h^{2}$, and squaring a fraction squares its top and its bottom:${steps(`c = \\left(${half.toLatex()}\\right)^{2} = \\frac{${b * b}}{4}`)}So $c = ${answer.toLatex()}$.\n\n**Check.** Expand: $\\left(${poly([1, v], [half, ""])}\\right)^{2} = ${v}^{2} + 2 \\cdot ${paren(half)}${v} + ${answer.toLatex()} = ${poly([1, `${v}^{2}`], [b, v])} + ${answer.toLatex()}$, the trinomial we wanted.`,
              `**第一步：一次项系数减半。** 完全平方式 $\\left(${v} + h\\right)^{2}$ 的一次项系数是 $2h$，所以 $h$ 是 $${b}$ 的一半：${steps(`h = \\frac{${b}}{2} = ${half.toLatex()}`)}**第二步：把这一半平方。** 完全平方式的常数项是 $h^{2}$，分数平方时分子分母都要平方：${steps(`c = \\left(${half.toLatex()}\\right)^{2} = \\frac{${b * b}}{4}`)}所以 $c = ${answer.toLatex()}$。\n\n**检验。** 展开：$\\left(${poly([1, v], [half, ""])}\\right)^{2} = ${v}^{2} + 2 \\cdot ${paren(half)}${v} + ${answer.toLatex()} = ${poly([1, `${v}^{2}`], [b, v])} + ${answer.toLatex()}$，正是要求的三项式。`,
            ),
          });
        },
      ),
      kp(
        "the-constant-in-vertex-form",
        t("The constant in vertex form", "顶点式中的常数"),
        t(
          "The square $(x + h)^{2}$ with $h$ half the linear coefficient matches the $x^{2}$ and $x$ terms, but it brings its own constant $h^{2}$. To keep the expression equal to the original, take that constant back out: $k$ is the original constant minus $h^{2}$. To write $x^{2} + 3x + 1$ as $(x + h)^{2} + k$, take $h = \\frac{3}{2}$. Since $\\left(x + \\frac{3}{2}\\right)^{2} = x^{2} + 3x + \\frac{9}{4}$, subtract what was added: $k = 1 - \\frac{9}{4} = \\frac{4}{4} - \\frac{9}{4} = -\\frac{5}{4}$.\n\n> **Watch out.** Subtract $h^{2}$, do not add it, and subtract the square, not $h$ itself. Write the constant over the denominator $4$ before subtracting, so that $1 - \\frac{9}{4}$ does not become a fraction over $2$. The order matters too: $k$ is $1 - \\frac{9}{4}$, not $\\frac{9}{4} - 1$.",
          "取 $h$ 为一次项系数的一半，$(x + h)^{2}$ 就与 $x^{2}$ 项和 $x$ 项相同，但它多带了一个常数 $h^{2}$。为了让式子与原式相等，要把这个常数再减掉：$k$ 等于原来的常数减去 $h^{2}$。要把 $x^{2} + 3x + 1$ 写成 $(x + h)^{2} + k$，取 $h = \\frac{3}{2}$。因为 $\\left(x + \\frac{3}{2}\\right)^{2} = x^{2} + 3x + \\frac{9}{4}$，所以要减去多加的部分：$k = 1 - \\frac{9}{4} = \\frac{4}{4} - \\frac{9}{4} = -\\frac{5}{4}$。\n\n> **注意。** 是减去 $h^{2}$，不是加上它；减的是平方，不是 $h$ 本身。相减前先把常数化成分母为 $4$ 的分数，免得 $1 - \\frac{9}{4}$ 算成分母为 $2$ 的分数。顺序也要对：$k$ 是 $1 - \\frac{9}{4}$，不是 $\\frac{9}{4} - 1$。",
        ),
        (rng) => {
          const b = rng.pick(oddCoefficients);
          const d = rng.int(-8, 8);
          const half = Q.of(b, 2);
          const square = half.mul(half);
          const k = Q.of(d).sub(square);
          const expr = poly([1, "x^{2}"], [b, "x"], [d, ""]);
          return numberProblem({
            prompt: t(
              `The expression $${expr}$ is written as $(x + h)^{2} + k$, where $h$ and $k$ are constants. What is the value of $k$?`,
              `把 $${expr}$ 写成 $(x + h)^{2} + k$ 的形式，其中 $h$、$k$ 是常数。$k$ 的值是多少？`,
            ),
            answer: k,
            form: "fraction",
            solveFor: "k",
            wrong: [Q.of(d).add(square), Q.of(d).sub(half), Q.of(d * 4 - b * b, 2), square.sub(Q.of(d))],
            solution: t(
              `**Step 1: the square.** Half of $${b}$ is $h = ${half.toLatex()}$, and${steps(`\\left(${poly([1, "x"], [half, ""])}\\right)^{2} = ${poly([1, "x^{2}"], [b, "x"], [square, ""])}`)}This square has the right $x^{2}$ and $x$ terms but adds the constant $${square.toLatex()}$.\n\n**Step 2: take back what was added.** Keep the original constant $${d}$ and subtract $${square.toLatex()}$, over the denominator $4$:${steps(`${expr} = \\left(${poly([1, "x"], [half, ""])}\\right)^{2} + ${paren(d)} - ${square.toLatex()}`, `k = \\frac{${4 * d}}{4} - \\frac{${b * b}}{4} = ${k.toLatex()}`)}**Check.** Expanding $\\left(${poly([1, "x"], [half, ""])}\\right)^{2} + ${paren(k)}$ gives the constant $${square.toLatex()} + ${paren(k)} = ${d}$, and the $x^{2}$ and $x$ terms are $${poly([1, "x^{2}"], [b, "x"])}$, so it equals $${expr}$.`,
              `**第一步：完全平方式。** $${b}$ 的一半是 $h = ${half.toLatex()}$，而${steps(`\\left(${poly([1, "x"], [half, ""])}\\right)^{2} = ${poly([1, "x^{2}"], [b, "x"], [square, ""])}`)}这个平方的 $x^{2}$ 项和 $x$ 项都对，但多加了常数 $${square.toLatex()}$。\n\n**第二步：减去多加的部分。** 保留原来的常数 $${d}$，再减去 $${square.toLatex()}$，先通分到分母 $4$：${steps(`${expr} = \\left(${poly([1, "x"], [half, ""])}\\right)^{2} + ${paren(d)} - ${square.toLatex()}`, `k = \\frac{${4 * d}}{4} - \\frac{${b * b}}{4} = ${k.toLatex()}`)}**检验。** 展开 $\\left(${poly([1, "x"], [half, ""])}\\right)^{2} + ${paren(k)}$，常数项是 $${square.toLatex()} + ${paren(k)} = ${d}$，$x^{2}$ 项和 $x$ 项是 $${poly([1, "x^{2}"], [b, "x"])}$，所以它等于 $${expr}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Completing the square rewrites $x^{2} + bx + c$ as a square plus a number, which shows the vertex of a parabola and lets you solve a quadratic by taking a square root. The rule comes from expanding $(x + h)^{2} = x^{2} + 2hx + h^{2}$: to match $bx$, $h$ must be half of $b$, and the square then contributes $h^{2}$. When $b$ is even the half is a whole number, but when $b$ is odd, as in $x^{2} + 7x$, the half is $\\frac{7}{2}$ and its square is $\\frac{49}{4}$. Nothing new happens; you only need care with fractions, especially when you subtract the square from the original constant.",
    "配方把 $x^{2} + bx + c$ 改写成一个平方加一个数，这样能看出抛物线的顶点，也能通过开平方解二次方程。规则来自展开 $(x + h)^{2} = x^{2} + 2hx + h^{2}$：要与 $bx$ 一致，$h$ 必须是 $b$ 的一半，这个平方还会带来常数 $h^{2}$。$b$ 是偶数时，一半是整数；$b$ 是奇数时，比如 $x^{2} + 7x$，一半是 $\\frac{7}{2}$，它的平方是 $\\frac{49}{4}$。方法没有变，只是要细心处理分数，尤其是从原来的常数中减去这个平方的时候。",
  ),
};

/** actFundamentalsAlgebraTopics are the ACT Math Fundamentals algebra topics. */
export const actFundamentalsAlgebraTopics: TopicDef[] = [
  evaluatingNestedExpressionsAfterSubstitution,
  locatingARadicalAmongKnownValues,
  reasoningUnderAbsoluteValueConstraints,
  findingVariableRatiosFromHomogeneousEquations,
  solvingQuadraticEquationsContainingUnknownParameters,
  completingTheSquareWithOddLinearTerms,
];
