import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { linear, type PlaneMark, plane, poly, Q } from "@ga/subject-math";
import { algebraDrawings } from "../explanation-drawings-algebra.ts";

import { expressionProblem, numberProblem, pointProblem, say, steps, why } from "../problems.ts";
import { type Reason, reasoned } from "../wrong-reasons.ts";
import { mathText, pickChoice } from "./grade-4-fractions.ts";

// ACT Math, number and algebra: ones digits of powers, digits of expansions in powers of a base, counting integers
// between bounds, defined operations, properties of operations, comparing quantities under constraints, slant
// asymptotes, joint variation, real-number restrictions, expressions evaluated from given relations, matrix equations
// and models, sums and differences of cubes in rational expressions, and systems solved from graphs.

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
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem, figure?: Figure): KnowledgePointDef {
  return figure ? { id, title, explanation, generate, figure } : { id, title, explanation, generate };
}

/** paren wraps a negative number in parentheses. */
const paren = (v: number) => (v < 0 ? `(${v})` : String(v));

/** Mistake is a wrong value with what to say about it. */
type Mistake = ReturnType<typeof why>;

/** key is the LaTeX of a mistake's value, for spotting repeats. */
const key = (m: Mistake) => (typeof m.value === "number" ? Q.of(m.value, 1) : m.value).toLatex();

/** firsts keeps the first mistake with each value. */
const firsts = (m: Mistake, i: number, all: readonly Mistake[]): boolean => all.findIndex((n) => key(n) === key(m)) === i;

/** because says why a wrong option is wrong. */
const because = (option: Text, en: string, zh: string): Reason => [option.en, en, zh];

// ---------------------------------------------------------------------------
// Number theory

/** cycleOf lists the ones digits of d¹, d², d³, … until they repeat. */
function cycleOf(d: number): number[] {
  const out: number[] = [];
  let v = d % 10;
  while (!out.includes(v)) {
    out.push(v);
    v = (v * d) % 10;
  }
  return out;
}

/** onesDigit is the ones digit of b^n for n ≥ 1. */
function onesDigit(b: number, n: number): number {
  const c = cycleOf(b % 10);
  return c[(n - 1) % c.length]!;
}

/** findingOnesDigitsOfPowers finds ones digits of large powers from the repeating cycle of ones digits. */
export const findingOnesDigitsOfPowers: TopicDef = {
  ...topic(
    "finding-ones-digits-of-powers",
    t("Finding Ones Digits of Powers From Repeating Blocks", "利用循环节求幂的个位数字"),
    t(
      "Find the ones digit of a large power from the repeating block of ones digits of its powers, and combine ones digits in sums and products.",
      "利用幂的个位数字的循环规律求大指数幂的个位数字，并求和与积的个位数字。",
    ),
    ["powers-of-integers", "finding-remainders"],
    ["8.EE.A.1"],
    [
      kp(
        "the-cycle-of-ones-digits",
        t("The cycle of ones digits", "个位数字的循环"),
        t(
          "The ones digit of a product depends only on the ones digits of the factors, so the ones digits of $b, b^{2}, b^{3}, \\dots$ repeat in a short block. For $7$ the block is $7, 9, 3, 1$, of length $4$. To find the ones digit of $7^{50}$, divide $50$ by $4$: the remainder is $2$, so the ones digit is the second in the block, $9$. A remainder of $0$ means the last digit of the block.\n\n> **Watch out.** A remainder of $0$ means the last digit of the block, not the first: $48 = 4 \\cdot 12$, so $7^{48}$ ends in $1$, not $7$.",
          "积的个位数字只取决于各因数的个位数字，所以 $b, b^{2}, b^{3}, \\dots$ 的个位数字会按一个较短的块循环。$7$ 的循环块是 $7, 9, 3, 1$，长度为 $4$。要求 $7^{50}$ 的个位数字，用 $50$ 除以 $4$，余数为 $2$，所以个位数字是块中第二个数 $9$。余数为 $0$ 时取块中的最后一个数。\n\n> **注意。** 余数为 $0$ 时取块中的最后一个数，而不是第一个：$48 = 4 \\cdot 12$，所以 $7^{48}$ 的个位数字是 $1$，不是 $7$。",
        ),
        (rng) => {
          const b = rng.pick([2, 3, 4, 7, 8, 9, 12, 13, 17, 18, 23, 27, 33, 38]);
          const n = rng.int(10, 120);
          const c = cycleOf(b % 10);
          const r = n % c.length;
          const answer = onesDigit(b, n);
          return numberProblem({
            prompt: t(`What is the ones digit of $${b}^{${n}}$?`, `$${b}^{${n}}$ 的个位数字是多少？`),
            answer,
            form: "integer",
            mistakes: c
              .map((d, i) =>
                why(
                  d,
                  `This is digit number $${i + 1}$ of the block; the remainder $${r}$ picks ${r === 0 ? "the last digit" : `digit number $${r}$`}.`,
                  `这是块中第 $${i + 1}$ 个数；余数 $${r}$ 对应的是${r === 0 ? "最后一个数" : `第 $${r}$ 个数`}。`,
                ),
              )
              .filter(firsts),
            solution: t(
              `**Step 1: the block.** The ones digits of the powers of $${b}$ repeat in the block $${c.join(", ")}$ of length $${c.length}$.\n\n**Step 2: the remainder.** $${n} = ${c.length} \\cdot ${Math.floor(n / c.length)} + ${r}$, so the ones digit is ${r === 0 ? "the last" : `number $${r}$`} in the block: $${answer}$.\n\n**Check.** $${b}^{${c.length * Math.floor(n / c.length)}}$ ends in $${c[c.length - 1]}$, the end of a block${r === 0 ? `, and that power is $${b}^{${n}}$ itself` : `, and $${r}$ more ${r === 1 ? "factor" : "factors"} of $${b}$ move $${r}$ ${r === 1 ? "place" : "places"} into the next block, to $${answer}$`}.`,
              `**第一步：循环块。** $${b}$ 的幂的个位数字按块 $${c.join(", ")}$ 循环，长度为 $${c.length}$。\n\n**第二步：余数。** $${n} = ${c.length} \\cdot ${Math.floor(n / c.length)} + ${r}$，所以个位数字是块中${r === 0 ? "最后一个" : `第 $${r}$ 个`}数：$${answer}$。\n\n**检验。** $${b}^{${c.length * Math.floor(n / c.length)}}$ 的个位数字是 $${c[c.length - 1]}$，正是一个块的末尾${r === 0 ? `，而这个幂就是 $${b}^{${n}}$` : `；再乘 $${r}$ 个 $${b}$，就在下一个块中前进 $${r}$ 位，得到 $${answer}$`}。`,
            ),
          });
        },
      ),
      kp(
        "ones-digits-of-sums-and-products",
        t("Ones digits of sums and products of powers", "幂的和与积的个位数字"),
        t(
          "To find the ones digit of a sum or product of powers, find the ones digit of each power from its cycle, then add or multiply those digits and keep only the ones digit of the result. For $3^{21} + 4^{10}$: the ones digit of $3^{21}$ is $3$ and that of $4^{10}$ is $6$, so the sum ends in the ones digit of $3 + 6 = 9$.\n\n> **Watch out.** Find each power's ones digit first; the bases alone are not enough: $3^{2} \\cdot 7^{3}$ ends in the ones digit of $9 \\cdot 3 = 27$, which is $7$, not in that of $3 \\cdot 7 = 21$.",
          "要求幂的和或积的个位数字，先由循环规律求出每个幂的个位数字，再把这些数字相加或相乘，只保留结果的个位数字。对于 $3^{21} + 4^{10}$：$3^{21}$ 的个位数字是 $3$，$4^{10}$ 的个位数字是 $6$，所以和的个位数字是 $3 + 6 = 9$ 的个位数字。\n\n> **注意。** 要先求出每个幂的个位数字，只看底数是不够的：$3^{2} \\cdot 7^{3}$ 的个位数字是 $9 \\cdot 3 = 27$ 的个位数字 $7$，而不是 $3 \\cdot 7 = 21$ 的个位数字。",
        ),
        (rng) => {
          const a = rng.pick([2, 3, 4, 7, 8, 9]);
          let b = rng.pick([2, 3, 4, 7, 8, 9]);
          while (b === a) b = rng.pick([2, 3, 4, 7, 8, 9]);
          const m = rng.int(10, 60);
          const n = rng.int(10, 60);
          const da = onesDigit(a, m);
          const db = onesDigit(b, n);
          const product = rng.bool();
          const answer = product ? (da * db) % 10 : (da + db) % 10;
          return numberProblem({
            prompt: t(
              `What is the ones digit of $${a}^{${m}} ${product ? "\\cdot" : "+"} ${b}^{${n}}$?`,
              `$${a}^{${m}} ${product ? "\\cdot" : "+"} ${b}^{${n}}$ 的个位数字是多少？`,
            ),
            answer,
            form: "integer",
            mistakes: [
              why(
                product ? (da + db) % 10 : (da * db) % 10,
                `This ${product ? "adds" : "multiplies"} the ones digits; the expression is a ${product ? "product" : "sum"}.`,
                `这里把个位数字${product ? "相加" : "相乘"}了；式子是${product ? "积" : "和"}。`,
              ),
              why(da, `This is the ones digit of $${a}^{${m}}$ alone.`, `这只是 $${a}^{${m}}$ 的个位数字。`),
              why(db, `This is the ones digit of $${b}^{${n}}$ alone.`, `这只是 $${b}^{${n}}$ 的个位数字。`),
              why(
                (a * b) % 10,
                `This combines the bases and ignores the exponents; find each power's ones digit first.`,
                `这里只用了底数，忽略了指数；应先求出每个幂的个位数字。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: each ones digit.** The ones digit of $${a}^{${m}}$ is $${da}$, from the block $${cycleOf(a).join(", ")}$, and the ones digit of $${b}^{${n}}$ is $${db}$, from the block $${cycleOf(b).join(", ")}$.\n\n**Step 2: combine.** The ${product ? `product $${da} \\cdot ${db} = ${da * db}$` : `sum $${da} + ${db} = ${da + db}$`} has ones digit $${answer}$.\n\n**Check.** Any numbers ending in $${da}$ and $${db}$ give the same ones digit: $${10 + da} ${product ? "\\cdot" : "+"} ${10 + db} = ${product ? (10 + da) * (10 + db) : 20 + da + db}$, which ends in $${answer}$.`,
              `**第一步：各自的个位数字。** 由循环块 $${cycleOf(a).join(", ")}$，$${a}^{${m}}$ 的个位数字是 $${da}$；由循环块 $${cycleOf(b).join(", ")}$，$${b}^{${n}}$ 的个位数字是 $${db}$。\n\n**第二步：合并。** ${product ? `积 $${da} \\cdot ${db} = ${da * db}$` : `和 $${da} + ${db} = ${da + db}$`} 的个位数字是 $${answer}$。\n\n**检验。** 个位数字分别为 $${da}$ 和 $${db}$ 的任意两个数结果相同：$${10 + da} ${product ? "\\cdot" : "+"} ${10 + db} = ${product ? (10 + da) * (10 + db) : 20 + da + db}$，个位数字是 $${answer}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "The ones digits of $3, 3^{2}, 3^{3}, 3^{4}, 3^{5}, \\dots$ are $3, 9, 7, 1, 3, \\dots$, a block of $4$ that repeats. For $3^{30}$, $30 = 4 \\cdot 7 + 2$, so its ones digit is the second in the block, $9$.\n\nCheck: $3^{28} = \\left(3^{4}\\right)^{7}$ ends in $1$, and two more factors of $3$ give $1 \\cdot 9 = 9$.\n\nIn this lesson we find the ones digit of a large power from its repeating block, and the ones digits of sums and products of powers.",
    "$3, 3^{2}, 3^{3}, 3^{4}, 3^{5}, \\dots$ 的个位数字是 $3, 9, 7, 1, 3, \\dots$，以 $4$ 个为一块循环。对于 $3^{30}$，$30 = 4 \\cdot 7 + 2$，所以它的个位数字是块中第二个数 $9$。\n\n检验：$3^{28} = \\left(3^{4}\\right)^{7}$ 的个位数字是 $1$，再乘两个 $3$ 得 $1 \\cdot 9 = 9$。\n\n本课我们利用循环块求大指数幂的个位数字，并求幂的和与积的个位数字。",
  ),
};

/** recoveringDigitsFromBaseExpansions finds the digits of a number written in powers of a base by repeated division. */
export const recoveringDigitsFromBaseExpansions: TopicDef = {
  ...topic(
    "recovering-digits-from-base-expansions",
    t("Recovering Restricted Digits in a Powers-of-a-Base Expansion", "由按幂展开的式子求受限的数字"),
    t(
      "Write a number as a sum of multiples of powers of a base with restricted digits, and recover those digits by division.",
      "把一个数写成某个底数的各次幂的倍数之和（系数受限制），并用除法求出这些系数。",
    ),
    ["finding-remainders", "powers-of-integers"],
    ["N-RN.A.2"],
    [
      kp(
        "finding-one-digit",
        t("Finding one digit", "求某一位数字"),
        t(
          "If $N = a \\cdot b^{2} + c \\cdot b + d$ with whole numbers $a$, $c$, $d$ each less than $b$, then these digits are unique and can be found by division. Divide $N$ by $b$: the remainder is $d$. Divide the quotient by $b$ again: the remainder is $c$ and the quotient is $a$. For $N = 47$ and $b = 5$: $47 = 5 \\cdot 9 + 2$ and $9 = 5 \\cdot 1 + 4$, so $47 = 1 \\cdot 5^{2} + 4 \\cdot 5 + 2$.\n\n> **Watch out.** The first remainder is the last digit $d$, not the first: for $47$ in powers of $5$, the remainder $2$ of $47 \\div 5$ is $d$, and the leading digit $a = 1$ comes out last.",
          "若 $N = a \\cdot b^{2} + c \\cdot b + d$，其中整数 $a$、$c$、$d$ 都小于 $b$ 且不为负，则这些系数是唯一的，可以用除法求出。用 $b$ 除 $N$，余数是 $d$；再用 $b$ 除所得的商，余数是 $c$，商是 $a$。对于 $N = 47$，$b = 5$：$47 = 5 \\cdot 9 + 2$，$9 = 5 \\cdot 1 + 4$，所以 $47 = 1 \\cdot 5^{2} + 4 \\cdot 5 + 2$。\n\n> **注意。** 第一个余数是最后一位 $d$，而不是第一位：把 $47$ 按 $5$ 的幂展开时，$47 \\div 5$ 的余数 $2$ 是 $d$，最高位 $a = 1$ 最后才得到。",
        ),
        (rng) => {
          const b = rng.int(3, 9);
          const a = rng.int(1, b - 1);
          const c = rng.int(0, b - 1);
          const d = rng.int(0, b - 1);
          const n = a * b * b + c * b + d;
          const ask = rng.pick(["a", "c", "d"] as const);
          const answer = { a, c, d }[ask];
          const q1 = Math.floor(n / b);
          return numberProblem({
            prompt: t(
              `The number $${n}$ can be written as $a \\cdot ${b}^{2} + c \\cdot ${b} + d$, where $a$, $c$ and $d$ are whole numbers less than $${b}$. What is the value of $${ask}$?`,
              `数 $${n}$ 可以写成 $a \\cdot ${b}^{2} + c \\cdot ${b} + d$，其中 $a$、$c$、$d$ 都是小于 $${b}$ 的非负整数。求 $${ask}$ 的值。`,
            ),
            answer,
            form: "integer",
            mistakes: [
              ...(["a", "c", "d"] as const)
                .filter((x) => x !== ask)
                .map((x) =>
                  why(
                    { a, c, d }[x],
                    `This is the value of $${x}$; the question asks for $${ask}$.`,
                    `这是 $${x}$ 的值；题目问的是 $${ask}$。`,
                  ),
                ),
              why(
                q1 % 10,
                `This is the ones digit of the quotient $${q1}$, not a remainder of a division by $${b}$.`,
                `这是商 $${q1}$ 的个位数字，不是除以 $${b}$ 的余数。`,
              ),
              why(
                n % 10,
                `This is the ones digit of $${n}$ in base ten; divide by $${b}$ instead.`,
                `这是 $${n}$ 在十进制下的个位数字；应除以 $${b}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: divide by $${b}$.** $${n} = ${b} \\cdot ${q1} + ${d}$, so $d = ${d}$.\n\n**Step 2: divide the quotient by $${b}$.** $${q1} = ${b} \\cdot ${a} + ${c}$, so $c = ${c}$ and $a = ${a}$. The value asked for is $${ask} = ${answer}$.\n\n**Check.** $${a} \\cdot ${b * b} + ${c} \\cdot ${b} + ${d} = ${a * b * b} + ${c * b} + ${d} = ${n}$.`,
              `**第一步：除以 $${b}$。** $${n} = ${b} \\cdot ${q1} + ${d}$，所以 $d = ${d}$。\n\n**第二步：商再除以 $${b}$。** $${q1} = ${b} \\cdot ${a} + ${c}$，所以 $c = ${c}$，$a = ${a}$。所求的值为 $${ask} = ${answer}$。\n\n**检验。** $${a} \\cdot ${b * b} + ${c} \\cdot ${b} + ${d} = ${a * b * b} + ${c * b} + ${d} = ${n}$。`,
            ),
          });
        },
      ),
      kp(
        "four-digit-expansions",
        t("Expansions with four digits", "四位的展开式"),
        t(
          "With powers up to $b^{3}$, divide by $b$ three times. Each remainder is the next digit from the right, and the last quotient is the leading digit; it must also be less than $b$. For $N = 194$ and $b = 5$: $194 = 5 \\cdot 38 + 4$, $38 = 5 \\cdot 7 + 3$ and $7 = 5 \\cdot 1 + 2$, so $194 = 1 \\cdot 5^{3} + 2 \\cdot 5^{2} + 3 \\cdot 5 + 4$. Check by expanding: $125 + 50 + 15 + 4 = 194$.\n\n> **Watch out.** These digits are not the base-ten digits of $N$: $194 = 1 \\cdot 5^{3} + 2 \\cdot 5^{2} + 3 \\cdot 5 + 4$ has digit sum $1 + 2 + 3 + 4 = 10$, while $1 + 9 + 4 = 14$.",
          "当用到 $b^{3}$ 时，用 $b$ 连除三次。每个余数依次是从右往左的下一位数字，最后的商是最高位数字，它也必须小于 $b$。对于 $N = 194$，$b = 5$：$194 = 5 \\cdot 38 + 4$，$38 = 5 \\cdot 7 + 3$，$7 = 5 \\cdot 1 + 2$，所以 $194 = 1 \\cdot 5^{3} + 2 \\cdot 5^{2} + 3 \\cdot 5 + 4$。展开检验：$125 + 50 + 15 + 4 = 194$。\n\n> **注意。** 这些数字不是 $N$ 在十进制下的数字：$194 = 1 \\cdot 5^{3} + 2 \\cdot 5^{2} + 3 \\cdot 5 + 4$ 的数字和为 $1 + 2 + 3 + 4 = 10$，而 $1 + 9 + 4 = 14$。",
        ),
        (rng) => {
          const b = rng.int(2, 6);
          const ds = [rng.int(1, b - 1), rng.int(0, b - 1), rng.int(0, b - 1), rng.int(0, b - 1)];
          const n = ds.reduce((s, x) => s * b + x, 0);
          const sum = ds.reduce((s, x) => s + x, 0);
          const q1 = Math.floor(n / b);
          const q2 = Math.floor(q1 / b);
          return numberProblem({
            prompt: t(
              `The number $${n}$ is written as $p \\cdot ${b}^{3} + q \\cdot ${b}^{2} + r \\cdot ${b} + s$, where $p$, $q$, $r$ and $s$ are whole numbers less than $${b}$. What is $p + q + r + s$?`,
              `数 $${n}$ 写成 $p \\cdot ${b}^{3} + q \\cdot ${b}^{2} + r \\cdot ${b} + s$，其中 $p$、$q$、$r$、$s$ 都是小于 $${b}$ 的非负整数。求 $p + q + r + s$。`,
            ),
            answer: sum,
            form: "integer",
            mistakes: [
              why(
                String(n)
                  .split("")
                  .reduce((s, x) => s + Number(x), 0),
                `This adds the base-ten digits of $${n}$; the digits $p$, $q$, $r$, $s$ come from dividing by $${b}$.`,
                `这是 $${n}$ 的十进制各位数字之和；$p$、$q$、$r$、$s$ 要用 $${b}$ 去除得到。`,
              ),
              why(ds[0]! + ds[3]!, `This adds only $p$ and $s$; add all four digits.`, `这里只加了 $p$ 和 $s$；应把四个数都加起来。`),
              why(
                q2 + (q1 % b) + (n % b),
                `This stops after two divisions and adds the quotient $${q2}$ as one digit; it is at least $${b}$, so divide it by $${b}$ once more.`,
                `这里只除了两次，把商 $${q2}$ 当作一位数字相加；它不小于 $${b}$，还要再除以 $${b}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: divide by $${b}$ three times.**${steps(`${n} = ${b} \\cdot ${q1} + ${ds[3]}`, `${q1} = ${b} \\cdot ${q2} + ${ds[2]}`, `${q2} = ${b} \\cdot ${ds[0]} + ${ds[1]}`)}\n\n**Step 2: read the digits.** $p = ${ds[0]}$, $q = ${ds[1]}$, $r = ${ds[2]}$, $s = ${ds[3]}$, so the sum is $${ds.join(" + ")} = ${sum}$.\n\n**Check.** $${ds[0]} \\cdot ${b ** 3} + ${ds[1]} \\cdot ${b * b} + ${ds[2]} \\cdot ${b} + ${ds[3]} = ${n}$.`,
              `**第一步：用 $${b}$ 连除三次。**${steps(`${n} = ${b} \\cdot ${q1} + ${ds[3]}`, `${q1} = ${b} \\cdot ${q2} + ${ds[2]}`, `${q2} = ${b} \\cdot ${ds[0]} + ${ds[1]}`)}\n\n**第二步：读出各数。** $p = ${ds[0]}$，$q = ${ds[1]}$，$r = ${ds[2]}$，$s = ${ds[3]}$，和为 $${ds.join(" + ")} = ${sum}$。\n\n**检验。** $${ds[0]} \\cdot ${b ** 3} + ${ds[1]} \\cdot ${b * b} + ${ds[2]} \\cdot ${b} + ${ds[3]} = ${n}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "To write $38$ as $a \\cdot 4^{2} + c \\cdot 4 + d$ with whole numbers less than $4$, divide by $4$: $38 = 4 \\cdot 9 + 2$, so $d = 2$. Divide the quotient by $4$: $9 = 4 \\cdot 2 + 1$, so $c = 1$ and $a = 2$.\n\nCheck: $2 \\cdot 16 + 1 \\cdot 4 + 2 = 32 + 4 + 2 = 38$.\n\nIn this lesson we recover the digits of a number written in powers of a base by dividing by the base again and again.",
    "要把 $38$ 写成 $a \\cdot 4^{2} + c \\cdot 4 + d$，其中各数都是小于 $4$ 的非负整数，先除以 $4$：$38 = 4 \\cdot 9 + 2$，所以 $d = 2$。再用 $4$ 除商：$9 = 4 \\cdot 2 + 1$，所以 $c = 1$，$a = 2$。\n\n检验：$2 \\cdot 16 + 1 \\cdot 4 + 2 = 32 + 4 + 2 = 38$。\n\n本课我们用底数反复去除，求出按某个底数的幂展开时的各位数字。",
  ),
};

/** countingIntegersWithinBounds counts the integers that satisfy compound inequalities and bounds on square roots. */
export const countingIntegersWithinBounds: TopicDef = {
  ...topic(
    "counting-integers-within-bounds",
    t("Finding Integers a Bound Allows", "求范围所允许的整数"),
    t(
      "Count the integers that satisfy a compound inequality or lie between bounds on a square root, paying attention to which endpoints are included.",
      "计算满足复合不等式或平方根范围的整数个数，注意端点是否包括在内。",
    ),
    ["solving-compound-inequalities", "approximating-square-roots"],
    ["A-REI.B.3", "8.NS.A.2"],
    [
      kp(
        "integers-satisfying-a-compound-inequality",
        t("Integers satisfying a compound inequality", "满足复合不等式的整数"),
        t(
          "Solve the compound inequality for the variable, then count the integers in the interval. From $m$ to $n$ inclusive there are $n - m + 1$ integers; leave out an endpoint when its inequality is strict. For $-4 < 2n + 2 \\le 12$, subtract $2$ and divide by $2$ to get $-3 < n \\le 5$, so $n$ is one of $-2, -1, \\dots, 5$: that is $8$ integers.\n\n> **Watch out.** Count from the solved bounds on $n$, not from the original numbers: $-4 < 2n + 2 \\le 12$ allows $8$ integers $n$, not the $16$ integers from $-3$ to $12$.",
          "先解出复合不等式中的变量，再数区间内的整数。从 $m$ 到 $n$（包括两端）共有 $n - m + 1$ 个整数；某端不等号为严格不等号时不包括该端点。对于 $-4 < 2n + 2 \\le 12$，减去 $2$ 再除以 $2$，得 $-3 < n \\le 5$，所以 $n$ 是 $-2, -1, \\dots, 5$ 中的一个：共 $8$ 个整数。\n\n> **注意。** 要按解出的 $n$ 的范围计数，而不是按原来的数：$-4 < 2n + 2 \\le 12$ 允许的整数 $n$ 有 $8$ 个，而不是从 $-3$ 到 $12$ 的 $16$ 个整数。",
        ),
        (rng) => {
          const k = rng.int(2, 5);
          const c = rng.int(-9, 9);
          const lo = rng.int(-12, 3);
          const hi = lo + rng.int(3, 15);
          const strictLo = rng.bool();
          const strictHi = rng.bool();
          const first = strictLo ? lo + 1 : lo;
          const last = strictHi ? hi - 1 : hi;
          const count = last - first + 1;
          const L = k * lo + c;
          const H = k * hi + c;
          const expr = `${k}n ${c < 0 ? "-" : "+"} ${Math.abs(c)}`;
          return numberProblem({
            prompt: t(
              `How many integers $n$ satisfy $${L} ${strictLo ? "<" : "\\le"} ${expr} ${strictHi ? "<" : "\\le"} ${H}$?`,
              `有多少个整数 $n$ 满足 $${L} ${strictLo ? "<" : "\\le"} ${expr} ${strictHi ? "<" : "\\le"} ${H}$？`,
            ),
            answer: count,
            form: "integer",
            mistakes: [
              why(
                hi - lo + 1,
                `This counts $${lo}$ through $${hi}$ with both ends; a strict inequality leaves its endpoint out.`,
                `这是把 $${lo}$ 到 $${hi}$ 两端都算进去了；严格不等号的端点不包括在内。`,
              ),
              why(
                hi - lo,
                `This is $${hi} - ${paren(lo)}$; count the integers $${first}$ through $${last}$, which is $${last} - ${paren(first)} + 1$.`,
                `这是 $${hi} - ${paren(lo)}$；应数 $${first}$ 到 $${last}$ 的整数，共 $${last} - ${paren(first)} + 1$ 个。`,
              ),
              why(
                hi - lo - 1,
                `This leaves out both $${lo}$ and $${hi}$; only a strict inequality leaves out its endpoint.`,
                `这里把 $${lo}$ 和 $${hi}$ 都去掉了；只有严格不等号的端点才不包括。`,
              ),
              why(
                H - L + 1,
                `This counts the integers from $${L}$ to $${H}$, values of $${expr}$, not of $n$.`,
                `这是 $${L}$ 到 $${H}$ 的整数个数，它们是 $${expr}$ 的值，不是 $n$ 的值。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: solve for $n$.** Subtract $${c}$ and divide by $${k}$: $${lo} ${strictLo ? "<" : "\\le"} n ${strictHi ? "<" : "\\le"} ${hi}$.\n\n**Step 2: count.** The integers are $${first}$ through $${last}$, which is $${last} - ${paren(first)} + 1 = ${count}$ integers.\n\n**Check.** $n = ${first}$ gives $${k * first + c}$ and $n = ${last}$ gives $${k * last + c}$, both allowed, while $n = ${first - 1}$ gives $${k * (first - 1) + c}$ and $n = ${last + 1}$ gives $${k * (last + 1) + c}$, both outside the bounds.`,
              `**第一步：解出 $n$。** 减去 $${c}$ 再除以 $${k}$：$${lo} ${strictLo ? "<" : "\\le"} n ${strictHi ? "<" : "\\le"} ${hi}$。\n\n**第二步：计数。** 整数为 $${first}$ 到 $${last}$，共 $${last} - ${paren(first)} + 1 = ${count}$ 个。\n\n**检验。** $n = ${first}$ 时得 $${k * first + c}$，$n = ${last}$ 时得 $${k * last + c}$，都满足；而 $n = ${first - 1}$ 时得 $${k * (first - 1) + c}$，$n = ${last + 1}$ 时得 $${k * (last + 1) + c}$，都超出范围。`,
            ),
          });
        },
      ),
      kp(
        "integers-between-square-root-bounds",
        t("Integers between bounds on a square root", "平方根范围内的整数"),
        t(
          "For a positive integer $n$, the inequality $a < \\sqrt{n} < b$ with positive $a$ and $b$ is the same as $a^{2} < n < b^{2}$, since squaring keeps the order of positive numbers. For $3 < \\sqrt{n} < 5$, $9 < n < 25$, so $n$ is one of $10, 11, \\dots, 24$: $15$ integers. With $\\le$ instead of $<$, include $a^{2}$ or $b^{2}$.\n\n> **Watch out.** Count the integers $n$, not their square roots: $3 < \\sqrt{n} < 5$ allows the $15$ integers $10$ to $24$, not just $n = 16$, whose root $4$ is the one whole number between $3$ and $5$.",
          "对于正整数 $n$，当 $a$、$b$ 为正数时，不等式 $a < \\sqrt{n} < b$ 等价于 $a^{2} < n < b^{2}$，因为平方不改变正数的大小顺序。对于 $3 < \\sqrt{n} < 5$，有 $9 < n < 25$，所以 $n$ 是 $10, 11, \\dots, 24$ 中的一个：共 $15$ 个整数。若是 $\\le$ 而不是 $<$，则要包括 $a^{2}$ 或 $b^{2}$。\n\n> **注意。** 要数的是整数 $n$，不是它们的平方根：$3 < \\sqrt{n} < 5$ 允许 $10$ 到 $24$ 这 $15$ 个整数，而不只是平方根为 $3$ 与 $5$ 之间唯一整数 $4$ 的 $n = 16$。",
        ),
        (rng) => {
          const a = rng.int(1, 9);
          const b = a + rng.int(1, 4);
          const strictLo = rng.bool();
          const strictHi = rng.bool();
          const first = strictLo ? a * a + 1 : a * a;
          const last = strictHi ? b * b - 1 : b * b;
          const count = last - first + 1;
          return numberProblem({
            prompt: t(
              `How many integers $n$ satisfy $${a} ${strictLo ? "<" : "\\le"} \\sqrt{n} ${strictHi ? "<" : "\\le"} ${b}$?`,
              `有多少个整数 $n$ 满足 $${a} ${strictLo ? "<" : "\\le"} \\sqrt{n} ${strictHi ? "<" : "\\le"} ${b}$？`,
            ),
            answer: count,
            form: "integer",
            mistakes: [
              why(
                b - a + 1,
                `This counts the whole numbers $${a}$ through $${b}$, the square roots; count the integers $n$ themselves.`,
                `这是数 $${a}$ 到 $${b}$ 的整数，即平方根；应数整数 $n$ 本身。`,
              ),
              why(
                b - a - 1,
                `This counts the whole numbers strictly between $${a}$ and $${b}$; count the integers $n$, from $${first}$ to $${last}$.`,
                `这是数 $${a}$ 与 $${b}$ 之间的整数；应数整数 $n$，从 $${first}$ 到 $${last}$。`,
              ),
              why(
                b * b - a * a,
                `This is $${b * b} - ${a * a}$; count $${first}$ through $${last}$, which is $${last} - ${first} + 1$.`,
                `这是 $${b * b} - ${a * a}$；应数 $${first}$ 到 $${last}$，共 $${last} - ${first} + 1$ 个。`,
              ),
              why(
                b * b - a * a + 1,
                `This counts $${a * a}$ through $${b * b}$ with both ends; a strict inequality leaves its endpoint out.`,
                `这是把 $${a * a}$ 到 $${b * b}$ 两端都算进去了；严格不等号的端点不包括在内。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: square every part.** $${a * a} ${strictLo ? "<" : "\\le"} n ${strictHi ? "<" : "\\le"} ${b * b}$.\n\n**Step 2: count.** The integers are $${first}$ through $${last}$, which is $${last} - ${first} + 1 = ${count}$ integers.\n\n**Check.** The next integers out fail: $\\sqrt{${first - 1}} ${strictLo ? "=" : "<"} ${a}$ and $\\sqrt{${last + 1}} ${strictHi ? "=" : ">"} ${b}$.`,
              `**第一步：各部分平方。** $${a * a} ${strictLo ? "<" : "\\le"} n ${strictHi ? "<" : "\\le"} ${b * b}$。\n\n**第二步：计数。** 整数为 $${first}$ 到 $${last}$，共 $${last} - ${first} + 1 = ${count}$ 个。\n\n**检验。** 范围外紧挨着的整数都不满足：$\\sqrt{${first - 1}} ${strictLo ? "=" : "<"} ${a}$，$\\sqrt{${last + 1}} ${strictHi ? "=" : ">"} ${b}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Which integers $n$ satisfy $-1 < 3n + 5 \\le 20$? Subtract $5$ and divide by $3$: $-2 < n \\le 5$, so $n$ is one of $-1, 0, 1, 2, 3, 4, 5$, which is $5 - (-1) + 1 = 7$ integers.\n\nCheck: $n = -1$ gives $2$ and $n = 5$ gives $20$, both allowed, while $n = -2$ gives $-1$, which the strict inequality leaves out.\n\nIn this lesson we count the integers that satisfy a compound inequality or lie between bounds on a square root, deciding at each end whether the endpoint counts.",
    "哪些整数 $n$ 满足 $-1 < 3n + 5 \\le 20$？减去 $5$ 再除以 $3$：$-2 < n \\le 5$，所以 $n$ 是 $-1, 0, 1, 2, 3, 4, 5$ 中的一个，共 $5 - (-1) + 1 = 7$ 个整数。\n\n检验：$n = -1$ 时得 $2$，$n = 5$ 时得 $20$，都满足；而 $n = -2$ 时得 $-1$，被严格不等号排除。\n\n本课我们计算满足复合不等式或平方根范围的整数个数，并在每一端判断端点是否算在内。",
  ),
};

// ---------------------------------------------------------------------------
// Expressions and operations

/** DefinedOp is an operation a ◇ b given by a formula. */
interface DefinedOp {
  readonly latex: string;
  readonly f: (a: number, b: number) => number;
  readonly show: (a: number, b: number) => string;
}

/** definedOps are the operations of the defined-operation problems; each is linear in a for a fixed b. */
const definedOps: readonly DefinedOp[] = [
  { latex: "a \\diamond b = 2a - b^{2}", f: (a, b) => 2 * a - b * b, show: (a, b) => `2${paren(a)} - ${paren(b)}^{2}` },
  {
    latex: "a \\diamond b = ab + a - b",
    f: (a, b) => a * b + a - b,
    show: (a, b) => `${paren(a)} \\cdot ${paren(b)} + ${paren(a)} - ${paren(b)}`,
  },
  { latex: "a \\diamond b = 3a + 2b", f: (a, b) => 3 * a + 2 * b, show: (a, b) => `3${paren(a)} + 2${paren(b)}` },
  { latex: "a \\diamond b = a(b + 1)", f: (a, b) => a * (b + 1), show: (a, b) => `${paren(a)}(${paren(b)} + 1)` },
  { latex: "a \\diamond b = 4a - 3b", f: (a, b) => 4 * a - 3 * b, show: (a, b) => `4${paren(a)} - 3${paren(b)}` },
  { latex: "a \\diamond b = a + b^{2}", f: (a, b) => a + b * b, show: (a, b) => `${paren(a)} + ${paren(b)}^{2}` },
];

/** applyingDefinedOperations evaluates and solves with operations defined by formulas. */
export const applyingDefinedOperations: TopicDef = {
  ...topic(
    "applying-defined-operations",
    t("Applying Defined Operations", "运用自定义运算"),
    t(
      "Evaluate an operation defined by a formula, including nested uses, and solve equations that contain it.",
      "按公式定义的运算求值（包括嵌套使用），并解含有这种运算的方程。",
    ),
    ["evaluating-algebraic-expressions", "two-step-equations"],
    ["A-SSE.A.1"],
    [
      kp(
        "evaluating-a-defined-operation",
        t("Evaluating a defined operation", "按定义求值"),
        t(
          "A defined operation such as $a \\diamond b = 2a - b^{2}$ is a rule: replace $a$ with the first number and $b$ with the second, then evaluate. So $5 \\diamond 3 = 2(5) - 3^{2} = 1$. Order matters, since $3 \\diamond 5 = 2(3) - 5^{2} = -19$. For a nested expression such as $(1 \\diamond 2) \\diamond 3$, evaluate the inside first.\n\n> **Watch out.** Keep a negative number in parentheses when you substitute it: with $a \\diamond b = 2a - b^{2}$, $1 \\diamond (-3) = 2 - (-3)^{2} = -7$, not $2 - (-9) = 11$.",
          "像 $a \\diamond b = 2a - b^{2}$ 这样的自定义运算是一条规则：用第一个数替换 $a$，用第二个数替换 $b$，再计算。所以 $5 \\diamond 3 = 2(5) - 3^{2} = 1$。顺序很重要，因为 $3 \\diamond 5 = 2(3) - 5^{2} = -19$。对于像 $(1 \\diamond 2) \\diamond 3$ 这样的嵌套式子，先算括号里面的。\n\n> **注意。** 代入负数时要保留括号：若 $a \\diamond b = 2a - b^{2}$，则 $1 \\diamond (-3) = 2 - (-3)^{2} = -7$，不是 $2 - (-9) = 11$。",
        ),
        (rng) => {
          const op = rng.pick(definedOps);
          const x = rng.int(-6, 9);
          const y = rng.int(-5, 6);
          const nested = rng.bool(0.4);
          const z = rng.int(-3, 4);
          const inner = op.f(x, y);
          const answer = nested ? op.f(inner, z) : inner;
          const swapped = nested ? op.f(z, inner) : op.f(y, x);
          return numberProblem({
            prompt: nested
              ? t(
                  `For all numbers $a$ and $b$, let $${op.latex}$. What is the value of $(${x} \\diamond ${paren(y)}) \\diamond ${paren(z)}$?`,
                  `对所有数 $a$、$b$，令 $${op.latex}$。求 $(${x} \\diamond ${paren(y)}) \\diamond ${paren(z)}$ 的值。`,
                )
              : t(
                  `For all numbers $a$ and $b$, let $${op.latex}$. What is the value of $${x} \\diamond ${paren(y)}$?`,
                  `对所有数 $a$、$b$，令 $${op.latex}$。求 $${x} \\diamond ${paren(y)}$ 的值。`,
                ),
            answer,
            form: "integer",
            mistakes: [
              nested
                ? why(
                    swapped,
                    `This is $${paren(z)} \\diamond ${paren(inner)}$; the result of the parentheses replaces $a$, and $${paren(z)}$ replaces $b$.`,
                    `这是 $${paren(z)} \\diamond ${paren(inner)}$；括号内的结果替换 $a$，$${paren(z)}$ 替换 $b$。`,
                  )
                : why(
                    swapped,
                    `This is $${paren(y)} \\diamond ${paren(x)}$; the first number replaces $a$ and the second replaces $b$.`,
                    `这是 $${paren(y)} \\diamond ${paren(x)}$；第一个数替换 $a$，第二个数替换 $b$。`,
                  ),
              why(
                inner,
                `This stops after the parentheses; apply $\\diamond$ once more, with $${paren(z)}$.`,
                `这里只算了括号内；还要再用 $${paren(z)}$ 做一次 $\\diamond$ 运算。`,
              ),
              why(
                x + y,
                `This adds the two numbers; follow the rule $${op.latex}$ instead.`,
                `这是把两个数相加；应按规则 $${op.latex}$ 计算。`,
              ),
              why(
                -answer,
                `This has the opposite sign; keep negative numbers in parentheses when you substitute.`,
                `符号反了；代入负数时要保留括号。`,
              ),
            ].filter(firsts),
            solution: nested
              ? t(
                  `**Step 1: inside first.** $${x} \\diamond ${paren(y)} = ${op.show(x, y)} = ${inner}$.\n\n**Step 2: the outer operation.** $${paren(inner)} \\diamond ${paren(z)} = ${op.show(inner, z)} = ${answer}$.\n\n**Check.** The inside result $${inner}$ replaced $a$ and $${paren(z)}$ replaced $b$${swapped === answer ? "" : `; the other way round gives $${swapped}$, a different value`}.`,
                  `**第一步：先算括号内。** $${x} \\diamond ${paren(y)} = ${op.show(x, y)} = ${inner}$。\n\n**第二步：外层运算。** $${paren(inner)} \\diamond ${paren(z)} = ${op.show(inner, z)} = ${answer}$。\n\n**检验。** 括号内的结果 $${inner}$ 替换 $a$，$${paren(z)}$ 替换 $b$${swapped === answer ? "" : `；反过来会得到 $${swapped}$，是另一个值`}。`,
                )
              : t(
                  `**Step 1: substitute.** Replace $a$ with $${x}$ and $b$ with $${paren(y)}$: $${op.show(x, y)}$.\n\n**Step 2: evaluate.** $${op.show(x, y)} = ${answer}$.\n\n**Check.** The first number, $${x}$, replaced $a$${swapped === answer ? "" : `; the other way round, $${paren(y)} \\diamond ${paren(x)} = ${swapped}$, a different value`}.`,
                  `**第一步：代入。** 用 $${x}$ 替换 $a$，用 $${paren(y)}$ 替换 $b$：$${op.show(x, y)}$。\n\n**第二步：计算。** $${op.show(x, y)} = ${answer}$。\n\n**检验。** 第一个数 $${x}$ 替换的是 $a$${swapped === answer ? "" : `；反过来 $${paren(y)} \\diamond ${paren(x)} = ${swapped}$，是另一个值`}。`,
                ),
          });
        },
      ),
      kp(
        "solving-with-a-defined-operation",
        t("Solving equations with a defined operation", "解含自定义运算的方程"),
        t(
          "If an equation contains a defined operation with an unknown, first rewrite the operation using its rule, then solve the resulting equation. With $a \\diamond b = 3a + 2b$ and $x \\diamond 4 = 23$, the rule gives $3x + 2(4) = 23$, so $3x = 15$ and $x = 5$.\n\n> **Watch out.** Rewrite with the rule before solving, and do not put the given value in for $a$: with $a \\diamond b = 3a + 2b$ and $x \\diamond 4 = 23$, $x = 5$, while $23 \\diamond 4 = 77$ answers a different question.",
          "如果方程中含有带未知数的自定义运算，先按规则把运算改写出来，再解所得的方程。若 $a \\diamond b = 3a + 2b$，且 $x \\diamond 4 = 23$，则由规则得 $3x + 2(4) = 23$，所以 $3x = 15$，$x = 5$。\n\n> **注意。** 要先按规则改写再解方程，不要把已知的值代入 $a$：若 $a \\diamond b = 3a + 2b$，$x \\diamond 4 = 23$，则 $x = 5$；而 $23 \\diamond 4 = 77$ 回答的是另一个问题。",
        ),
        (rng) => {
          const op = rng.pick(definedOps.filter((o) => o.f(1, 2) - o.f(0, 2) !== 0 && o.f(1, 0) - o.f(0, 0) !== 0));
          const x = rng.nonZero(-8, 9);
          const b = rng.int(1, 6);
          const value = op.f(x, b);
          const slope = op.f(1, b) - op.f(0, b);
          const rest = op.f(0, b);
          const tail = rest === 0 ? "" : `${rest < 0 ? "-" : "+"} ${Math.abs(rest)}`;
          if (slope === 0) return applyingDefinedOperations.knowledgePoints[1]!.generate(rng);
          return numberProblem({
            prompt: t(
              `For all numbers $a$ and $b$, let $${op.latex}$. If $x \\diamond ${b} = ${value}$, what is the value of $x$?`,
              `对所有数 $a$、$b$，令 $${op.latex}$。若 $x \\diamond ${b} = ${value}$，求 $x$ 的值。`,
            ),
            answer: x,
            mistakes: [
              why(
                value - rest,
                `This is $${slope}x$; divide by $${slope}$ to get $x$.`,
                `这是 $${slope}x$；还要除以 $${slope}$ 才得 $x$。`,
              ),
              why(
                Q.of(value, slope),
                `This divides $${value}$ by $${slope}$ without first ${rest < 0 ? "adding" : "subtracting"} $${Math.abs(rest)}$.`,
                `这里没有先${rest < 0 ? "加上" : "减去"} $${Math.abs(rest)}$ 就用 $${value}$ 除以 $${slope}$。`,
              ),
              why(
                Q.of(value + rest, slope),
                `This moves $${rest}$ to the other side with the wrong sign; ${rest < 0 ? "add" : "subtract"} $${Math.abs(rest)}$.`,
                `这里把 $${rest}$ 移到另一边时符号错了；应${rest < 0 ? "加上" : "减去"} $${Math.abs(rest)}$。`,
              ),
              why(
                op.f(value, b),
                `This is $${value} \\diamond ${b}$, with the given value put in for $a$; solve $x \\diamond ${b} = ${value}$ for $x$ instead.`,
                `这是 $${value} \\diamond ${b}$，把已知的值代入了 $a$；应解方程 $x \\diamond ${b} = ${value}$ 求 $x$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: rewrite with the rule.** $x \\diamond ${b} = ${slope === 1 ? "x" : `${slope}x`} ${tail}$, so $${slope === 1 ? "x" : `${slope}x`} ${tail} = ${value}$.\n\n**Step 2: solve.** $x = ${slope === 1 ? "" : `\\frac{${value - rest}}{${slope}} = `}${x}$.\n\n**Check.** $${paren(x)} \\diamond ${b} = ${op.show(x, b)} = ${value}$.`,
              `**第一步：按规则改写。** $x \\diamond ${b} = ${slope === 1 ? "x" : `${slope}x`} ${tail}$，所以 $${slope === 1 ? "x" : `${slope}x`} ${tail} = ${value}$。\n\n**第二步：解方程。** $x = ${slope === 1 ? "" : `\\frac{${value - rest}}{${slope}} = `}${x}$。\n\n**检验。** $${paren(x)} \\diamond ${b} = ${op.show(x, b)} = ${value}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Let $a \\diamond b = 3a - b$. Then $4 \\diamond 2 = 3(4) - 2 = 10$. If $x \\diamond 2 = 19$, the rule gives $3x - 2 = 19$, so $3x = 21$ and $x = 7$.\n\nCheck: $7 \\diamond 2 = 3(7) - 2 = 19$.\n\nIn this lesson we evaluate operations defined by a rule, including nested uses, and solve equations that contain them.",
    "令 $a \\diamond b = 3a - b$。则 $4 \\diamond 2 = 3(4) - 2 = 10$。若 $x \\diamond 2 = 19$，由规则得 $3x - 2 = 19$，所以 $3x = 21$，$x = 7$。\n\n检验：$7 \\diamond 2 = 3(7) - 2 = 19$。\n\n本课我们按规则计算自定义运算（包括嵌套使用），并解含有这种运算的方程。",
  ),
};

/** Property is a property of addition or multiplication with a statement that illustrates it. */
interface Property {
  readonly name: Text;
  readonly example: (a: string, b: string, c: string) => string;
}

const properties: readonly Property[] = [
  { name: t("Commutative property of addition", "加法交换律"), example: (a, b) => `${a} + ${b} = ${b} + ${a}` },
  { name: t("Commutative property of multiplication", "乘法交换律"), example: (a, b) => `${a} \\cdot ${b} = ${b} \\cdot ${a}` },
  { name: t("Associative property of addition", "加法结合律"), example: (a, b, c) => `(${a} + ${b}) + ${c} = ${a} + (${b} + ${c})` },
  {
    name: t("Associative property of multiplication", "乘法结合律"),
    example: (a, b, c) => `(${a} \\cdot ${b}) \\cdot ${c} = ${a} \\cdot (${b} \\cdot ${c})`,
  },
  { name: t("Distributive property", "分配律"), example: (a, b, c) => `${a}(${b} + ${c}) = ${a} \\cdot ${b} + ${a} \\cdot ${c}` },
  { name: t("Additive identity property", "加法单位元性质"), example: (a) => `${a} + 0 = ${a}` },
  { name: t("Additive inverse property", "加法逆元性质"), example: (a) => `${a} + (-${a}) = 0` },
  { name: t("Multiplicative identity property", "乘法单位元性质"), example: (a) => `${a} \\cdot 1 = ${a}` },
];

/** propertyMoves says, for each property, what changes from one side of its statement to the other. */
const propertyMoves: readonly Text[] = [
  t("changes the order of the terms of a sum", "改变和中各项的顺序"),
  t("changes the order of the factors of a product", "改变积中各因数的顺序"),
  t("moves the parentheses in a sum and keeps the order", "在和中移动括号而顺序不变"),
  t("moves the parentheses in a product and keeps the order", "在积中移动括号而顺序不变"),
  t("multiplies a factor into each term of a sum", "把一个因数乘进和的每一项"),
  t("adds $0$ and leaves the number unchanged", "加上 $0$，数不变"),
  t("adds a number and its opposite to get $0$", "把一个数与它的相反数相加得 $0$"),
  t("multiplies by $1$ and leaves the number unchanged", "乘以 $1$，数不变"),
];

/** propertyValues are the values of both sides of each property's statement with 2, 3 and 4. */
const propertyValues = [5, 6, 9, 24, 14, 2, 0, 2];

/** propertyTerms are the numbers and variables used in property statements. */
const propertyTerms = ["3", "5", "7", "x", "y", "2a", "4b", "9", "m", "n"];

/** propertiesOfRealNumberOperations names the properties of addition and multiplication that statements illustrate. */
export const propertiesOfRealNumberOperations: TopicDef = {
  ...topic(
    "properties-of-real-number-operations",
    t("Naming the Addition Property Illustrated by a Statement", "说出等式所体现的运算性质"),
    t(
      "Name the commutative, associative, distributive, identity and inverse properties illustrated by statements, and pick statements that illustrate a named property.",
      "说出等式所体现的交换律、结合律、分配律、单位元与逆元性质，并选出体现指定性质的等式。",
    ),
    ["distributive-property"],
    ["A-SSE.A.1"],
    [
      kp(
        "naming-the-property",
        t("Naming the property a statement illustrates", "说出等式体现的性质"),
        t(
          "The **commutative** properties change the order: $a + b = b + a$ and $ab = ba$. The **associative** properties change the grouping, with the order unchanged: $(a + b) + c = a + (b + c)$. The **distributive** property multiplies a sum term by term: $a(b + c) = ab + ac$. Adding $0$ or multiplying by $1$ uses an **identity** property, and $a + (-a) = 0$ is the **additive inverse** property.\n\n> **Watch out.** Changing the order is commutative and changing the grouping is associative: $3 \\cdot (5 \\cdot 7) = (3 \\cdot 5) \\cdot 7$ is associative, while $3 \\cdot (5 \\cdot 7) = (5 \\cdot 7) \\cdot 3$ is commutative.",
          "**交换律**改变顺序：$a + b = b + a$，$ab = ba$。**结合律**改变分组方式而顺序不变：$(a + b) + c = a + (b + c)$。**分配律**把一个数逐项乘以和：$a(b + c) = ab + ac$。加 $0$ 或乘 $1$ 用的是**单位元**性质，$a + (-a) = 0$ 是**加法逆元**性质。\n\n> **注意。** 改变顺序是交换律，改变分组是结合律：$3 \\cdot (5 \\cdot 7) = (3 \\cdot 5) \\cdot 7$ 体现结合律，而 $3 \\cdot (5 \\cdot 7) = (5 \\cdot 7) \\cdot 3$ 体现交换律。",
        ),
        (rng) => {
          const i = rng.int(0, properties.length - 1);
          const [a, b, c] = rng.sample(propertyTerms, 3) as [string, string, string];
          const others = rng.sample(
            properties.filter((_, j) => j !== i).map((p) => p.name),
            3,
          );
          const move = propertyMoves[i]!;
          return reasoned(
            pickChoice(
              rng,
              t(
                `Which property is illustrated by the statement $${properties[i]!.example(a, b, c)}$?`,
                `等式 $${properties[i]!.example(a, b, c)}$ 体现了哪个性质？`,
              ),
              properties[i]!.name,
              others,
              t(
                `**Step 1: compare the sides.** From the left side to the right, the statement ${move.en}.\n\n**Step 2: name the property.** That is the ${properties[i]!.name.en.toLowerCase()}.\n\n**Check.** The same pattern with numbers holds: $${properties[i]!.example("2", "3", "4")}$, and both sides equal $${propertyValues[i]}$.`,
                `**第一步：比较两边。** 从左边到右边，这个等式${move["zh-CN"]}。\n\n**第二步：说出性质。** 这是${properties[i]!.name["zh-CN"]}。\n\n**检验。** 换成数同样成立：$${properties[i]!.example("2", "3", "4")}$，两边都等于 $${propertyValues[i]}$。`,
              ),
            ),
            others.map((name) => {
              const j = properties.findIndex((p) => p.name === name);
              return because(
                name,
                `The ${name.en.toLowerCase()} ${propertyMoves[j]!.en}; this statement ${move.en}.`,
                `${name["zh-CN"]}${propertyMoves[j]!["zh-CN"]}；这个等式${move["zh-CN"]}。`,
              );
            }),
          );
        },
      ),
      kp(
        "choosing-a-statement-for-a-property",
        t("Choosing a statement for a property", "选出体现某性质的等式"),
        t(
          "To pick the statement that illustrates a property, check what changes between the two sides. If only the order of the terms changes, it is commutative; if only the parentheses move, it is associative; if a factor is multiplied into a sum, it is distributive. A statement like $(a + b) + c = c + (a + b)$ only changes the order of two groups, so it is commutative even though it has parentheses.\n\n> **Watch out.** Look at what changes, not at which symbols appear: $x(y + 2) = x(2 + y)$ has a factor in front of a sum, but nothing is multiplied out; only the order inside changes, so it is commutative, not distributive.",
          "要选出体现某性质的等式，就看两边之间改变了什么。如果只改变了项的顺序，是交换律；如果只移动了括号，是结合律；如果把一个因数乘进和里，是分配律。像 $(a + b) + c = c + (a + b)$ 这样的等式只交换了两组的顺序，所以尽管有括号，它体现的是交换律。\n\n> **注意。** 要看改变了什么，而不是看出现了哪些符号：$x(y + 2) = x(2 + y)$ 虽有一个因数乘在和的前面，但没有乘开，只改变了括号内的顺序，所以是交换律，不是分配律。",
        ),
        (rng) => {
          const i = rng.int(0, 4);
          const [a, b, c] = rng.sample(propertyTerms, 3) as [string, string, string];
          const wrongIdx = rng.sample(
            [0, 1, 2, 3, 4, 5, 7].filter((j) => j !== i),
            3,
          );
          return reasoned(
            pickChoice(
              rng,
              t(
                `Each statement below uses $${a}$, $${b}$ and $${c}$. Which one illustrates the ${properties[i]!.name.en.toLowerCase()}?`,
                `下面每个等式都用到 $${a}$、$${b}$ 和 $${c}$。哪个等式体现了${properties[i]!.name["zh-CN"]}？`,
              ),
              mathText(properties[i]!.example(a, b, c)),
              wrongIdx.map((j) => mathText(properties[j]!.example(a, b, c))),
              t(
                `**Step 1: what the property does.** The ${properties[i]!.name.en.toLowerCase()} ${propertyMoves[i]!.en}.\n\n**Step 2: find the statement.** $${properties[i]!.example(a, b, c)}$ does exactly that, so it illustrates the ${properties[i]!.name.en.toLowerCase()}.\n\n**Check.** The same pattern with numbers holds: $${properties[i]!.example("2", "3", "4")}$, and both sides equal $${propertyValues[i]}$.`,
                `**第一步：性质的作用。** ${properties[i]!.name["zh-CN"]}${propertyMoves[i]!["zh-CN"]}。\n\n**第二步：找出等式。** $${properties[i]!.example(a, b, c)}$ 正是这样，所以它体现了${properties[i]!.name["zh-CN"]}。\n\n**检验。** 换成数同样成立：$${properties[i]!.example("2", "3", "4")}$，两边都等于 $${propertyValues[i]}$。`,
              ),
            ),
            wrongIdx.map((j) =>
              because(
                mathText(properties[j]!.example(a, b, c)),
                `This statement ${propertyMoves[j]!.en}, so it illustrates the ${properties[j]!.name.en.toLowerCase()}.`,
                `这个等式${propertyMoves[j]!["zh-CN"]}，所以它体现的是${properties[j]!.name["zh-CN"]}。`,
              ),
            ),
          );
        },
      ),
    ],
  ),
  intro: t(
    "In $4 + (6 + 9) = (4 + 6) + 9$ the numbers stay in the same order and only the parentheses move, so the statement illustrates the associative property of addition. In $4 + (6 + 9) = (6 + 9) + 4$ the order changes, so it illustrates the commutative property of addition.\n\nCheck: every side of both statements equals $19$.\n\nIn this lesson we name the property of addition or multiplication a statement illustrates, and choose the statement that illustrates a named property.",
    "在 $4 + (6 + 9) = (4 + 6) + 9$ 中，各数的顺序不变，只移动了括号，所以这个等式体现加法结合律。在 $4 + (6 + 9) = (6 + 9) + 4$ 中顺序改变了，所以它体现加法交换律。\n\n检验：两个等式的每一边都等于 $19$。\n\n本课我们说出等式所体现的加法或乘法性质，并选出体现指定性质的等式。",
  ),
};

/** Interval is a range of x in which the powers and reciprocals of x keep a fixed order. */
interface Interval {
  readonly latex: string;
  readonly sample: number;
  readonly pool: readonly { readonly latex: string; readonly f: (x: number) => number }[];
}

const powerPool = [
  { latex: "x", f: (x: number) => x },
  { latex: "x^{2}", f: (x: number) => x * x },
  { latex: "x^{3}", f: (x: number) => x * x * x },
  { latex: "\\frac{1}{x}", f: (x: number) => 1 / x },
  { latex: "-x", f: (x: number) => -x },
];
const positivePool = [
  ...powerPool,
  { latex: "\\sqrt{x}", f: (x: number) => Math.sqrt(x) },
  { latex: "\\frac{1}{x^{2}}", f: (x: number) => 1 / (x * x) },
];

const intervals: readonly Interval[] = [
  { latex: "0 < x < 1", sample: 0.5, pool: positivePool },
  { latex: "x > 1", sample: 2, pool: positivePool },
  { latex: "-1 < x < 0", sample: -0.5, pool: powerPool },
  { latex: "x < -1", sample: -2, pool: powerPool },
];

/** Constraint is an order of two variables with statements that must be true or must be false under it. */
interface Constraint {
  readonly latex: (a: string, b: string) => string;
  readonly yes: readonly ((a: string, b: string) => string)[];
  readonly no: readonly ((a: string, b: string) => string)[];
}

const constraints: readonly Constraint[] = [
  {
    latex: (a, b) => `0 < ${a} < ${b}`,
    yes: [
      (a, b) => `${a}^{2} < ${b}^{2}`,
      (a, b) => `${a}${b} > 0`,
      (a, b) => `\\frac{${a}}{${b}} < 1`,
      (a, b) => `\\frac{1}{${a}} > \\frac{1}{${b}}`,
    ],
    no: [
      (a, b) => `${a}^{2} > ${b}^{2}`,
      (a, b) => `${a}${b} < 0`,
      (a, b) => `\\frac{${a}}{${b}} > 1`,
      (a, b) => `\\frac{1}{${a}} < \\frac{1}{${b}}`,
      (a, b) => `${a} - ${b} > 0`,
    ],
  },
  {
    latex: (a, b) => `${a} < ${b} < 0`,
    yes: [(a, b) => `${a}^{2} > ${b}^{2}`, (a, b) => `${a}${b} > 0`, (a, b) => `\\frac{${a}}{${b}} > 1`, (a, b) => `${a} + ${b} < 0`],
    no: [
      (a, b) => `${a}^{2} < ${b}^{2}`,
      (a, b) => `${a}${b} < 0`,
      (a, b) => `\\frac{${a}}{${b}} < 1`,
      (a, b) => `${a} + ${b} > 0`,
      (a, b) => `${a} - ${b} > 0`,
    ],
  },
  {
    latex: (a, b) => `${a} < 0 < ${b}`,
    yes: [
      (a, b) => `${a}${b} < 0`,
      (a, b) => `\\frac{${a}}{${b}} < 0`,
      (a, b) => `\\frac{1}{${a}} < \\frac{1}{${b}}`,
      (a, b) => `${a}^{3} < ${b}^{3}`,
    ],
    no: [
      (a, b) => `${a}${b} > 0`,
      (a, b) => `\\frac{${a}}{${b}} > 0`,
      (a, b) => `\\frac{1}{${a}} > \\frac{1}{${b}}`,
      (a, b) => `${a} - ${b} > 0`,
    ],
  },
];

/** comparingQuantitiesUnderConstraints orders expressions and decides which statements must hold under a constraint. */
export const comparingQuantitiesUnderConstraints: TopicDef = {
  ...topic(
    "comparing-quantities-under-constraints",
    t("Comparing Quantities Under Given Constraints", "在给定约束条件下比较大小"),
    t(
      "Order powers, roots and reciprocals of a number known only to lie in an interval, and decide which statements must be true for variables in a given order.",
      "对只知道所在区间的数，比较它的幂、根和倒数的大小；对给定大小顺序的变量，判断哪些结论一定成立。",
    ),
    ["comparing-and-ordering-real-numbers", "negative-exponents"],
    ["6.NS.C.7", "A-REI.B.3"],
    [
      kp(
        "ordering-expressions-in-an-interval",
        t("Ordering expressions of a number in an interval", "比较区间内一个数的式子"),
        t(
          "When only an interval for $x$ is known, test any convenient value inside it, because the order of $x$, $x^{2}$, $x^{3}$, $\\sqrt{x}$ and $\\frac{1}{x}$ stays the same throughout each of the intervals $0 < x < 1$, $x > 1$, $-1 < x < 0$ and $x < -1$. For $0 < x < 1$, try $x = \\frac{1}{2}$: $x^{3} = \\frac{1}{8} < x^{2} = \\frac{1}{4} < x < \\sqrt{x} < \\frac{1}{x} = 2$. Squaring a number between $0$ and $1$ makes it smaller.\n\n> **Watch out.** Between $0$ and $1$, a higher power is smaller, not larger: for $x = \\frac{1}{2}$, $x^{3} = \\frac{1}{8}$ is the least of $x$, $x^{2}$ and $x^{3}$, though its exponent is the largest.",
          "当只知道 $x$ 所在的区间时，在区间内任取一个方便的值来检验即可，因为在 $0 < x < 1$、$x > 1$、$-1 < x < 0$、$x < -1$ 每个区间内，$x$、$x^{2}$、$x^{3}$、$\\sqrt{x}$、$\\frac{1}{x}$ 的大小顺序都不变。对于 $0 < x < 1$，取 $x = \\frac{1}{2}$：$x^{3} = \\frac{1}{8} < x^{2} = \\frac{1}{4} < x < \\sqrt{x} < \\frac{1}{x} = 2$。介于 $0$ 和 $1$ 之间的数平方后变小。\n\n> **注意。** 在 $0$ 和 $1$ 之间，次数越高值越小，而不是越大：$x = \\frac{1}{2}$ 时，$x^{3} = \\frac{1}{8}$ 是 $x$、$x^{2}$、$x^{3}$ 中最小的，尽管它的指数最大。",
        ),
        (rng) => {
          const iv = rng.pick(intervals);
          const opts = rng.sample(iv.pool, 4);
          const greatest = rng.bool();
          const vals = opts.map((o) => o.f(iv.sample));
          const best = greatest ? Math.max(...vals) : Math.min(...vals);
          const k = vals.indexOf(best);
          const again = { "0 < x < 1": 0.25, "x > 1": 3, "-1 < x < 0": -0.25, "x < -1": -3 }[iv.latex] ?? iv.sample;
          const round = (v: number) => Math.round(v * 1000) / 1000;
          const word = greatest ? t("greatest", "最大") : t("least", "最小");
          return reasoned(
            pickChoice(
              rng,
              t(
                `If $${iv.latex}$, which of ${opts.map((o) => `$${o.latex}$`).join(", ")} has the ${greatest ? "greatest" : "least"} value?`,
                `若 $${iv.latex}$，${opts.map((o) => `$${o.latex}$`).join("、")} 中哪个的值最${greatest ? "大" : "小"}？`,
              ),
              mathText(opts[k]!.latex),
              opts.filter((_, i) => i !== k).map((o) => mathText(o.latex)),
              t(
                `**Step 1: test a value.** The order is the same for every $x$ with $${iv.latex}$, so test $x = ${iv.sample}$: ${opts.map((o, i) => `$${o.latex} = ${round(vals[i]!)}$`).join(", ")}.\n\n**Step 2: compare.** The ${greatest ? "greatest" : "least"} is $${opts[k]!.latex}$.\n\n**Check.** Another value, $x = ${again}$, gives the same answer: $${opts[k]!.latex} = ${round(opts[k]!.f(again))}$, while the others are ${opts
                  .filter((_, i) => i !== k)
                  .map((o) => `$${round(o.f(again))}$`)
                  .join(", ")}.`,
                `**第一步：取值检验。** 对满足 $${iv.latex}$ 的每个 $x$，大小顺序都相同，所以取 $x = ${iv.sample}$ 检验：${opts.map((o, i) => `$${o.latex} = ${round(vals[i]!)}$`).join("，")}。\n\n**第二步：比较。** 最${greatest ? "大" : "小"}的是 $${opts[k]!.latex}$。\n\n**检验。** 换一个值 $x = ${again}$，结果相同：$${opts[k]!.latex} = ${round(opts[k]!.f(again))}$，其余分别为 ${opts
                  .filter((_, i) => i !== k)
                  .map((o) => `$${round(o.f(again))}$`)
                  .join("、")}。`,
              ),
            ),
            opts
              .filter((_, i) => i !== k)
              .map((o) =>
                because(
                  mathText(o.latex),
                  `At $x = ${iv.sample}$, $${o.latex} = ${round(o.f(iv.sample))}$, which is ${greatest ? "less" : "greater"} than $${opts[k]!.latex} = ${round(best)}$, so it is not the ${word.en}.`,
                  `$x = ${iv.sample}$ 时 $${o.latex} = ${round(o.f(iv.sample))}$，比 $${opts[k]!.latex} = ${round(best)}$ ${greatest ? "小" : "大"}，所以不是${word["zh-CN"]}的。`,
                ),
              ),
          );
        },
      ),
      kp(
        "statements-that-must-be-true",
        t("Statements that must be true", "一定成立的结论"),
        t(
          "A statement must be true only if it holds for every allowed value. Use sign rules: the product and quotient of two negatives are positive, and of numbers with opposite signs are negative. Squaring reverses the order of negative numbers: if $a < b < 0$ then $a^{2} > b^{2}$, because $a$ is farther from $0$. One counterexample is enough to show that a statement need not be true.\n\n> **Watch out.** Try negative values before trusting a rule for positive ones: $a < b$ does not give $a^{2} < b^{2}$ when both are negative, since $a = -2$ and $b = -1$ give $a^{2} = 4 > 1 = b^{2}$.",
          "只有对所有允许的值都成立的结论才一定成立。利用符号法则：两个负数的积与商为正，异号两数的积与商为负。负数平方后大小顺序反过来：若 $a < b < 0$，则 $a^{2} > b^{2}$，因为 $a$ 离 $0$ 更远。只要一个反例就能说明某个结论不一定成立。\n\n> **注意。** 对正数成立的规律，要先用负数试一试：两数都为负时，$a < b$ 推不出 $a^{2} < b^{2}$，因为 $a = -2$、$b = -1$ 时 $a^{2} = 4 > 1 = b^{2}$。",
        ),
        (rng) => {
          const c = rng.pick(constraints);
          const [a, b] = rng.sample(["a", "b", "c", "m", "n", "p", "q", "r", "s", "x", "y", "z"], 2) as [string, string];
          const yesF = rng.pick(c.yes);
          const yes = yesF(a, b);
          const noF = rng.sample(c.no, 3);
          const no = noF.map((f) => f(a, b));
          const ci = constraints.indexOf(c);
          const [va, vb] = (
            [
              [1, 2],
              [-2, -1],
              [-1, 2],
            ] as const
          )[ci]!;
          const num = (f: (a: string, b: string) => string) => f(`(${va})`, `(${vb})`);
          const signs = [
            t(`both are positive and $${a}$ is the smaller`, `两数都为正，且 $${a}$ 较小`),
            t(`both are negative and $${a}$ is farther from $0$`, `两数都为负，且 $${a}$ 离 $0$ 更远`),
            t(`$${a}$ is negative and $${b}$ is positive`, `$${a}$ 为负，$${b}$ 为正`),
          ][ci]!;
          return reasoned(
            pickChoice(
              rng,
              t(`If $${c.latex(a, b)}$, which of the following must be true?`, `若 $${c.latex(a, b)}$，下列哪个结论一定成立？`),
              mathText(yes),
              no.map((s) => mathText(s)),
              t(
                `**Step 1: read the constraint.** Under $${c.latex(a, b)}$, ${signs.en}.\n\n**Step 2: apply the sign rules.** So $${yes}$ holds for all allowed values. Each of the other statements fails for every allowed pair.\n\n**Check.** With $${a} = ${va}$ and $${b} = ${vb}$, the statement reads $${num(yesF)}$, which is true.`,
                `**第一步：读懂条件。** 在 $${c.latex(a, b)}$ 的条件下，${signs["zh-CN"]}。\n\n**第二步：运用符号法则。** 所以 $${yes}$ 对所有允许的值都成立。其他结论对任何允许的取值都不成立。\n\n**检验。** 取 $${a} = ${va}$，$${b} = ${vb}$，这个结论成为 $${num(yesF)}$，成立。`,
              ),
            ),
            noF.map((f) =>
              because(
                mathText(f(a, b)),
                `With $${a} = ${va}$ and $${b} = ${vb}$, which satisfy $${c.latex(a, b)}$, it reads $${num(f)}$, which is false.`,
                `取满足 $${c.latex(a, b)}$ 的 $${a} = ${va}$，$${b} = ${vb}$，它成为 $${num(f)}$，不成立。`,
              ),
            ),
          );
        },
      ),
    ],
  ),
  intro: t(
    "If $0 < x < 1$, which is greatest: $x$, $x^{2}$ or $\\sqrt{x}$? Test $x = \\frac{1}{4}$: $x = \\frac{1}{4}$, $x^{2} = \\frac{1}{16}$ and $\\sqrt{x} = \\frac{1}{2}$, so $\\sqrt{x}$ is the greatest.\n\nCheck: $x = \\frac{1}{9}$ gives $\\frac{1}{9}$, $\\frac{1}{81}$ and $\\frac{1}{3}$, the same order.\n\nIn this lesson we order expressions of a number known only to lie in an interval, and decide which statements must be true for variables in a given order.",
    "若 $0 < x < 1$，$x$、$x^{2}$、$\\sqrt{x}$ 中哪个最大？取 $x = \\frac{1}{4}$ 检验：$x = \\frac{1}{4}$，$x^{2} = \\frac{1}{16}$，$\\sqrt{x} = \\frac{1}{2}$，所以 $\\sqrt{x}$ 最大。\n\n检验：$x = \\frac{1}{9}$ 时得 $\\frac{1}{9}$、$\\frac{1}{81}$、$\\frac{1}{3}$，顺序相同。\n\n本课我们比较只知道所在区间的数的各个式子的大小，并判断给定大小顺序的变量满足哪些一定成立的结论。",
  ),
};

// ---------------------------------------------------------------------------
// Functions

/** slantAsymptotesOfRationalFunctions finds slant asymptotes by division and tells which kind of asymptote a function has. */
export const slantAsymptotesOfRationalFunctions: TopicDef = {
  ...topic(
    "slant-asymptotes-of-rational-functions",
    t("Finding Slant Asymptotes of Rational Functions", "求有理函数的斜渐近线"),
    t(
      "Find the slant asymptote of a rational function whose numerator has degree one more than its denominator, and tell horizontal, slant and no asymptotes apart by degree.",
      "求分子次数比分母高一次的有理函数的斜渐近线，并根据次数区分水平渐近线、斜渐近线和没有这类渐近线的情况。",
    ),
    ["horizontal-asymptotes-of-rational-functions"],
    ["F-IF.C.7.d"],
    [
      kp(
        "slant-asymptote-by-division",
        t("The slant asymptote by division", "用除法求斜渐近线"),
        t(
          "If the degree of the numerator is exactly one more than the degree of the denominator, divide: $\\frac{p(x)}{q(x)} = mx + k + \\frac{r}{q(x)}$. As $x$ grows large in either direction, the remainder term approaches $0$, so the graph approaches the line $y = mx + k$, the **slant asymptote**. For $\\frac{x^{2} + 3x + 5}{x - 1}$, division gives $x + 4 + \\frac{9}{x - 1}$, so the slant asymptote is $y = x + 4$.\n\n> **Watch out.** The remainder is not part of the asymptote: $\\frac{x^{2} + 3x + 5}{x - 1} = x + 4 + \\frac{9}{x - 1}$ has slant asymptote $y = x + 4$, not $y = x + 9$.",
          "如果分子的次数恰好比分母高一次，就做除法：$\\frac{p(x)}{q(x)} = mx + k + \\frac{r}{q(x)}$。当 $x$ 向任一方向无限增大时，余项趋于 $0$，所以图象趋近直线 $y = mx + k$，即**斜渐近线**。对于 $\\frac{x^{2} + 3x + 5}{x - 1}$，除法得 $x + 4 + \\frac{9}{x - 1}$，所以斜渐近线为 $y = x + 4$。\n\n> **注意。** 余数不属于渐近线：$\\frac{x^{2} + 3x + 5}{x - 1} = x + 4 + \\frac{9}{x - 1}$ 的斜渐近线是 $y = x + 4$，不是 $y = x + 9$。",
        ),
        (rng) => {
          const a = rng.pick([1, 2, 3, -1, -2]);
          const r = rng.nonZero(-6, 6);
          const b = rng.int(-9, 9);
          const c = rng.int(-12, 12);
          const k = b + a * r;
          const rem = c + k * r;
          if (rem === 0) return slantAsymptotesOfRationalFunctions.knowledgePoints[0]!.generate(rng);
          const askSlope = rng.bool(0.25) && a !== 1;
          const num = `${a === 1 ? "" : a === -1 ? "-" : a}x^{2}${b === 0 ? "" : ` ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}x`}${c === 0 ? "" : ` ${c < 0 ? "-" : "+"} ${Math.abs(c)}`}`;
          const den = `x ${r < 0 ? "+" : "-"} ${Math.abs(r)}`;
          const answer = askSlope ? a : k;
          return numberProblem({
            prompt: t(
              `The graph of $f(x) = \\frac{${num}}{${den}}$ has a slant asymptote $y = mx + k$. What is the value of $${askSlope ? "m" : "k"}$?`,
              `$f(x) = \\frac{${num}}{${den}}$ 的图象有斜渐近线 $y = mx + k$。求 $${askSlope ? "m" : "k"}$ 的值。`,
            ),
            answer,
            mistakes: askSlope
              ? [
                  why(
                    b,
                    `This is the coefficient of $x$ in the numerator; the slope comes from dividing the leading term $${lin(a, 0)}^{2}$ by $x$.`,
                    `这是分子中 $x$ 的系数；斜率来自用 $x$ 除分子的首项 $${lin(a, 0)}^{2}$。`,
                  ),
                  why(
                    1,
                    `This takes the slope to be $1$; the leading term of the numerator is $${lin(a, 0)}^{2}$.`,
                    `这里把斜率当成了 $1$；分子的首项是 $${lin(a, 0)}^{2}$。`,
                  ),
                  why(
                    -a,
                    `This has the wrong sign; dividing $${lin(a, 0)}^{2}$ by $x$ gives $${lin(a, 0)}$.`,
                    `符号反了；$${lin(a, 0)}^{2}$ 除以 $x$ 得 $${lin(a, 0)}$。`,
                  ),
                ].filter(firsts)
              : [
                  why(
                    b,
                    `This is the coefficient of $x$ in the numerator; the division also adds $${a} \\cdot ${paren(r)} = ${a * r}$.`,
                    `这是分子中 $x$ 的系数；除法还要加上 $${a} \\cdot ${paren(r)} = ${a * r}$。`,
                  ),
                  why(
                    b - a * r,
                    `This subtracts $${a} \\cdot ${paren(r)}$; dividing by $${den}$ adds it: $${b} + ${paren(a * r)} = ${k}$.`,
                    `这里减去了 $${a} \\cdot ${paren(r)}$；除以 $${den}$ 时应加上它：$${b} + ${paren(a * r)} = ${k}$。`,
                  ),
                  why(
                    rem,
                    `This is the remainder, which stays over $${den}$ and approaches $0$; it is not part of the asymptote.`,
                    `这是余数，它留在 $${den}$ 之上并趋于 $0$，不属于渐近线。`,
                  ),
                  why(
                    c,
                    `This is the constant term of the numerator; the asymptote comes from the quotient.`,
                    `这是分子的常数项；渐近线来自商。`,
                  ),
                ].filter(firsts),
            solution: t(
              `**Step 1: divide.** Dividing by $${den}$ gives $${lin(a, k)} + \\frac{${rem}}{${den}}$.\n\n**Step 2: the asymptote.** The fraction approaches $0$, so the slant asymptote is $y = ${lin(a, k)}$ and $${askSlope ? "m" : "k"} = ${answer}$.\n\n**Check.** Multiplying back gives the numerator: $\\left(${den}\\right)\\left(${lin(a, k)}\\right) + ${paren(rem)} = ${num}$.`,
              `**第一步：做除法。** 除以 $${den}$ 得 $${lin(a, k)} + \\frac{${rem}}{${den}}$。\n\n**第二步：渐近线。** 分式趋于 $0$，所以斜渐近线为 $y = ${lin(a, k)}$，$${askSlope ? "m" : "k"} = ${answer}$。\n\n**检验。** 乘回去得到分子：$\\left(${den}\\right)\\left(${lin(a, k)}\\right) + ${paren(rem)} = ${num}$。`,
            ),
          });
        },
      ),
      kp(
        "which-asymptote-by-degree",
        t("Which asymptote, by degree", "根据次数判断渐近线类型"),
        t(
          "Compare the degree $n$ of the numerator with the degree $d$ of the denominator. If $n < d$, the horizontal asymptote is $y = 0$. If $n = d$, the horizontal asymptote is the ratio of the leading coefficients. If $n = d + 1$, there is a slant asymptote. If $n > d + 1$, there is neither a horizontal nor a slant asymptote.\n\n> **Watch out.** A numerator two or more degrees higher gives no slant asymptote: $\\frac{x^{3} + 1}{x}$ has degrees $3$ and $1$, so it has neither kind; it follows $x^{2}$, not a line.",
          "比较分子的次数 $n$ 与分母的次数 $d$。若 $n < d$，水平渐近线为 $y = 0$；若 $n = d$，水平渐近线为首项系数之比；若 $n = d + 1$，有斜渐近线；若 $n > d + 1$，既没有水平渐近线也没有斜渐近线。\n\n> **注意。** 分子次数高出两次或更多时没有斜渐近线：$\\frac{x^{3} + 1}{x}$ 的次数为 $3$ 和 $1$，两种渐近线都没有；它趋近 $x^{2}$，而不是一条直线。",
        ),
        (rng) => {
          const d = rng.int(1, 3);
          const kind = rng.int(0, 3);
          const n = [rng.int(0, d - 1), d, d + 1, d + rng.int(2, 3)][kind]!;
          const term = (deg: number) => {
            const c = rng.nonZero(-5, 5);
            const rest = rng.int(1, 9);
            const head = deg === 0 ? `${c}` : `${c === 1 ? "" : c === -1 ? "-" : c}x${deg === 1 ? "" : `^{${deg}}`}`;
            return deg === 0 ? head : `${head} + ${rest}`;
          };
          const options = [
            t("A horizontal asymptote at $y = 0$", "水平渐近线 $y = 0$"),
            t("A horizontal asymptote at a nonzero value", "非零的水平渐近线"),
            t("A slant asymptote", "斜渐近线"),
            t("Neither a horizontal nor a slant asymptote", "既无水平渐近线也无斜渐近线"),
          ];
          const correct = kind;
          const [top, bottom] = [term(n), term(d)];
          const needs = [
            t("$y = 0$ needs a numerator of smaller degree", "$y = 0$ 要求分子的次数较小"),
            t("a nonzero horizontal asymptote needs equal degrees", "非零的水平渐近线要求次数相等"),
            t("a slant asymptote needs a numerator of degree exactly one more", "斜渐近线要求分子的次数恰好高一次"),
            t("having neither needs a numerator of degree at least two more", "两种都没有要求分子的次数至少高两次"),
          ];
          const behaves = [
            t("approaches $0$", "趋于 $0$"),
            t("approaches a nonzero constant", "趋于一个非零常数"),
            t("follows a line", "趋近一条直线"),
            t("grows faster than any line", "增长得比任何直线都快"),
          ][kind]!;
          return reasoned(
            pickChoice(
              rng,
              t(
                `Which describes the end behavior asymptote of the graph of $f(x) = \\frac{${top}}{${bottom}}$?`,
                `下列哪项描述了 $f(x) = \\frac{${top}}{${bottom}}$ 的图象在两端的渐近线？`,
              ),
              options[correct]!,
              options.filter((_, i) => i !== correct),
              t(
                `**Step 1: the degrees.** The numerator has degree $${n}$ and the denominator has degree $${d}$.\n\n**Step 2: the rule.** ${["Since the numerator has smaller degree, the graph approaches $y = 0$.", "Since the degrees are equal, the graph approaches the ratio of the leading coefficients.", "Since the numerator has degree one more, the graph approaches a slant line.", "Since the numerator has degree at least two more, the graph has neither kind."][kind]}\n\n**Check.** For large $x$, $f(x)$ behaves like a constant times $${n - d === 1 ? "x" : `x^{${n - d}}`}$, which ${behaves.en}.`,
                `**第一步：次数。** 分子次数为 $${n}$，分母次数为 $${d}$。\n\n**第二步：规则。** ${["分子次数较小，所以图象趋近 $y = 0$。", "两者次数相等，所以图象趋近首项系数之比。", "分子次数恰好高一次，所以图象趋近一条斜线。", "分子次数至少高两次，所以两种渐近线都没有。"][kind]}\n\n**检验。** 当 $x$ 很大时，$f(x)$ 近似于一个常数乘 $${n - d === 1 ? "x" : `x^{${n - d}}`}$，它${behaves["zh-CN"]}。`,
              ),
            ),
            options
              .filter((_, i) => i !== correct)
              .map((o) => {
                const j = options.indexOf(o);
                return because(
                  o,
                  `${needs[j]!.en[0]!.toUpperCase()}${needs[j]!.en.slice(1)}, but here the degrees are $${n}$ and $${d}$.`,
                  `${needs[j]!["zh-CN"]}，但这里的次数是 $${n}$ 和 $${d}$。`,
                );
              }),
          );
        },
      ),
    ],
  ),
  intro: t(
    "Dividing $x^{2} + 5x + 2$ by $x + 1$ gives $x + 4$ with remainder $-2$, so $\\frac{x^{2} + 5x + 2}{x + 1} = x + 4 - \\frac{2}{x + 1}$. The fraction approaches $0$ for large $x$, so the slant asymptote is $y = x + 4$.\n\nCheck: $(x + 1)(x + 4) - 2 = x^{2} + 5x + 4 - 2 = x^{2} + 5x + 2$.\n\nIn this lesson we find slant asymptotes by division, and tell from the degrees whether a rational function has a horizontal asymptote, a slant asymptote or neither.",
    "用 $x + 1$ 除 $x^{2} + 5x + 2$，商为 $x + 4$，余数为 $-2$，所以 $\\frac{x^{2} + 5x + 2}{x + 1} = x + 4 - \\frac{2}{x + 1}$。当 $x$ 很大时分式趋于 $0$，所以斜渐近线为 $y = x + 4$。\n\n检验：$(x + 1)(x + 4) - 2 = x^{2} + 5x + 4 - 2 = x^{2} + 5x + 2$。\n\n本课我们用除法求斜渐近线，并根据次数判断有理函数有水平渐近线、斜渐近线，还是两者都没有。",
  ),
};

/** jointVariation solves joint and combined variation problems and finds how a quantity scales. */
export const jointVariation: TopicDef = {
  ...topic(
    "joint-variation",
    t("Scaling a Joint Variation", "联合变化中的按比例变化"),
    t(
      "Write and use equations for quantities that vary jointly with, or inversely with, several others, and find how a quantity changes when the others are scaled.",
      "为随其他几个量联合变化或反比变化的量写出并运用方程，并求出其他量按比例变化时这个量如何变化。",
    ),
    ["inverse-variation"],
    ["A-CED.A.2"],
    [
      kp(
        "finding-a-value-with-joint-variation",
        t("Finding a value with joint variation", "用联合变化求值"),
        t(
          "$z$ **varies jointly** as $x$ and $y$ when $z = kxy$ for a constant $k$. Find $k$ from one set of values, then use it for another. If $z = 60$ when $x = 3$ and $y = 4$, then $k = \\frac{60}{12} = 5$, so when $x = 2$ and $y = 7$, $z = 5 \\cdot 2 \\cdot 7 = 70$. In combined variation such as $z = \\frac{kx}{y}$, $z$ varies directly as $x$ and inversely as $y$.\n\n> **Watch out.** Find $k$ first; the changes in $x$ and $y$ do not add to $z$: from $z = 60$ at $x = 3$, $y = 4$, the value at $x = 2$, $y = 7$ is $70$, not $60 + (2 - 3) + (7 - 4) = 62$.",
          "当 $z = kxy$（$k$ 为常数）时，称 $z$ 与 $x$、$y$ **联合变化**。先由一组值求出 $k$，再用于另一组值。若 $x = 3$、$y = 4$ 时 $z = 60$，则 $k = \\frac{60}{12} = 5$，所以 $x = 2$、$y = 7$ 时 $z = 5 \\cdot 2 \\cdot 7 = 70$。在像 $z = \\frac{kx}{y}$ 这样的组合变化中，$z$ 与 $x$ 成正比，与 $y$ 成反比。\n\n> **注意。** 要先求出 $k$；$x$、$y$ 的变化量不能直接加到 $z$ 上：由 $x = 3$、$y = 4$ 时 $z = 60$，得 $x = 2$、$y = 7$ 时 $z = 70$，不是 $60 + (2 - 3) + (7 - 4) = 62$。",
        ),
        (rng) => {
          const k = rng.int(2, 9);
          const inverse = rng.bool(0.4);
          const [x1, y1, x2, y2] = [rng.int(2, 9), rng.int(2, 6), rng.int(2, 9), rng.int(2, 6)];
          const z = (x: number, y: number) => (inverse ? Q.of(k * x, y) : Q.of(k * x * y));
          const z1 = z(x1, y1);
          const answer = z(x2, y2);
          if (!z1.isInteger()) return jointVariation.knowledgePoints[0]!.generate(rng);
          const kQ = inverse ? z1.mul(Q.of(y1)).div(Q.of(x1)) : z1.div(Q.of(x1 * y1));
          return numberProblem({
            prompt: inverse
              ? t(
                  `The quantity $z$ varies directly as $x$ and inversely as $y$. When $x = ${x1}$ and $y = ${y1}$, $z = ${z1.toLatex()}$. What is $z$ when $x = ${x2}$ and $y = ${y2}$?`,
                  `量 $z$ 与 $x$ 成正比，与 $y$ 成反比。当 $x = ${x1}$、$y = ${y1}$ 时，$z = ${z1.toLatex()}$。当 $x = ${x2}$、$y = ${y2}$ 时，$z$ 是多少？`,
                )
              : t(
                  `The quantity $z$ varies jointly as $x$ and $y$. When $x = ${x1}$ and $y = ${y1}$, $z = ${z1.toLatex()}$. What is $z$ when $x = ${x2}$ and $y = ${y2}$?`,
                  `量 $z$ 与 $x$、$y$ 联合变化。当 $x = ${x1}$、$y = ${y1}$ 时，$z = ${z1.toLatex()}$。当 $x = ${x2}$、$y = ${y2}$ 时，$z$ 是多少？`,
                ),
            answer,
            form: "fraction",
            mistakes: (inverse
              ? [
                  why(
                    k * x2 * y2,
                    `This multiplies by $y$; $z$ varies inversely as $y$, so divide by it.`,
                    `这里乘了 $y$；$z$ 与 $y$ 成反比，应除以 $y$。`,
                  ),
                  why(
                    Q.of(k * y2, x2),
                    `This swaps the roles of $x$ and $y$; $x$ goes on top and $y$ below.`,
                    `这里把 $x$ 和 $y$ 的位置弄反了；$x$ 在分子，$y$ 在分母。`,
                  ),
                  why(kQ, `This is the constant $k$; use it to find $z$ for the new values.`, `这是常数 $k$；还要用它求新值下的 $z$。`),
                ]
              : [
                  why(
                    Q.of(k * x2, y2),
                    `This divides by $y$; $z$ varies jointly as $x$ and $y$, so multiply by both.`,
                    `这里除以了 $y$；$z$ 与 $x$、$y$ 联合变化，应乘以两者。`,
                  ),
                  why(
                    z1.add(Q.of(x2 + y2 - x1 - y1)),
                    `This adds the changes in $x$ and $y$ to $z$; find $k$ and multiply instead.`,
                    `这是把 $x$、$y$ 的变化量加到 $z$ 上；应先求 $k$ 再相乘。`,
                  ),
                  why(kQ, `This is the constant $k$; use it to find $z$ for the new values.`, `这是常数 $k$；还要用它求新值下的 $z$。`),
                ]
            ).filter(firsts),
            solution: inverse
              ? t(
                  `**Step 1: find $k$.** Write $z = \\frac{kx}{y}$. Then $${z1.toLatex()} = \\frac{k \\cdot ${x1}}{${y1}}$, so $k = ${kQ.toLatex()}$.\n\n**Step 2: the new value.** $z = \\frac{${kQ.toLatex()} \\cdot ${x2}}{${y2}} = ${answer.toLatex()}$.\n\n**Check.** $\\frac{${answer.toLatex()}}{${z1.toLatex()}} = ${answer.div(z1).toLatex()}$, and $\\frac{${x2}}{${x1}} \\cdot \\frac{${y1}}{${y2}} = ${Q.of(x2 * y1, x1 * y2).toLatex()}$ too.`,
                  `**第一步：求 $k$。** 写出 $z = \\frac{kx}{y}$。则 $${z1.toLatex()} = \\frac{k \\cdot ${x1}}{${y1}}$，所以 $k = ${kQ.toLatex()}$。\n\n**第二步：新的值。** $z = \\frac{${kQ.toLatex()} \\cdot ${x2}}{${y2}} = ${answer.toLatex()}$。\n\n**检验。** $\\frac{${answer.toLatex()}}{${z1.toLatex()}} = ${answer.div(z1).toLatex()}$，而 $\\frac{${x2}}{${x1}} \\cdot \\frac{${y1}}{${y2}} = ${Q.of(x2 * y1, x1 * y2).toLatex()}$，两者相同。`,
                )
              : t(
                  `**Step 1: find $k$.** Write $z = kxy$. Then $${z1.toLatex()} = k \\cdot ${x1} \\cdot ${y1}$, so $k = ${kQ.toLatex()}$.\n\n**Step 2: the new value.** $z = ${kQ.toLatex()} \\cdot ${x2} \\cdot ${y2} = ${answer.toLatex()}$.\n\n**Check.** $\\frac{${answer.toLatex()}}{${z1.toLatex()}} = ${answer.div(z1).toLatex()}$, and $\\frac{${x2}}{${x1}} \\cdot \\frac{${y2}}{${y1}} = ${Q.of(x2 * y2, x1 * y1).toLatex()}$ too.`,
                  `**第一步：求 $k$。** 写出 $z = kxy$。则 $${z1.toLatex()} = k \\cdot ${x1} \\cdot ${y1}$，所以 $k = ${kQ.toLatex()}$。\n\n**第二步：新的值。** $z = ${kQ.toLatex()} \\cdot ${x2} \\cdot ${y2} = ${answer.toLatex()}$。\n\n**检验。** $\\frac{${answer.toLatex()}}{${z1.toLatex()}} = ${answer.div(z1).toLatex()}$，而 $\\frac{${x2}}{${x1}} \\cdot \\frac{${y2}}{${y1}} = ${Q.of(x2 * y2, x1 * y1).toLatex()}$，两者相同。`,
                ),
          });
        },
      ),
      kp(
        "scaling-in-joint-variation",
        t("Scaling in joint variation", "联合变化中的倍数关系"),
        t(
          "To see how $z$ changes when the other quantities are multiplied by factors, substitute the factors into the formula; the constant $k$ cancels. If $z = \\frac{kxy^{2}}{w}$ and $x$ is doubled, $y$ is tripled and $w$ is halved, then $z$ is multiplied by $\\frac{2 \\cdot 3^{2}}{\\frac{1}{2}} = 36$. Squared quantities contribute the square of their factor.\n\n> **Watch out.** A squared quantity contributes the square of its factor: in $z = kxy^{2}$, tripling $y$ multiplies $z$ by $3^{2} = 9$, not by $3$.",
          "要看其他量乘以某些倍数时 $z$ 如何变化，把这些倍数代入公式即可，常数 $k$ 会约去。若 $z = \\frac{kxy^{2}}{w}$，$x$ 变为 $2$ 倍，$y$ 变为 $3$ 倍，$w$ 变为一半，则 $z$ 变为原来的 $\\frac{2 \\cdot 3^{2}}{\\frac{1}{2}} = 36$ 倍。平方的量贡献其倍数的平方。\n\n> **注意。** 平方的量贡献其倍数的平方：在 $z = kxy^{2}$ 中，$y$ 变为 $3$ 倍时 $z$ 变为 $3^{2} = 9$ 倍，不是 $3$ 倍。",
        ),
        (rng) => {
          const form = rng.pick([
            {
              latex: "z = kxy",
              f: (a: Q, b: Q, _c: Q) => a.mul(b),
              show: (a: number, b: number, _c: number) => `${a} \\cdot ${b}`,
              uses: 2,
              en: "varies jointly as $x$ and $y$",
              zh: "与 $x$、$y$ 联合变化",
            },
            {
              latex: "z = kxy^{2}",
              f: (a: Q, b: Q, _c: Q) => a.mul(b.pow(2)),
              show: (a: number, b: number, _c: number) => `${a} \\cdot ${b}^{2}`,
              uses: 2,
              en: "varies jointly as $x$ and the square of $y$",
              zh: "与 $x$ 和 $y$ 的平方联合变化",
            },
            {
              latex: "z = \\frac{kx}{y}",
              f: (a: Q, b: Q, _c: Q) => a.div(b),
              show: (a: number, b: number, _c: number) => `\\frac{${a}}{${b}}`,
              uses: 2,
              en: "varies directly as $x$ and inversely as $y$",
              zh: "与 $x$ 成正比，与 $y$ 成反比",
            },
            {
              latex: "z = \\frac{kxy}{w}",
              f: (a: Q, b: Q, c: Q) => a.mul(b).div(c),
              show: (a: number, b: number, c: number) => `\\frac{${a} \\cdot ${b}}{${c}}`,
              uses: 3,
              en: "varies jointly as $x$ and $y$ and inversely as $w$",
              zh: "与 $x$、$y$ 联合变化，与 $w$ 成反比",
            },
            {
              latex: "z = \\frac{kx}{y^{2}}",
              f: (a: Q, b: Q, _c: Q) => a.div(b.pow(2)),
              show: (a: number, b: number, _c: number) => `\\frac{${a}}{${b}^{2}}`,
              uses: 2,
              en: "varies directly as $x$ and inversely as the square of $y$",
              zh: "与 $x$ 成正比，与 $y$ 的平方成反比",
            },
          ]);
          const factor = () => rng.pick([2, 3, 4, 5]);
          const fx = factor();
          const fy = rng.pick([2, 3, 4, 5].filter((v) => v !== fx));
          const fw = factor();
          const answer = form.f(Q.of(fx), Q.of(fy), Q.of(fw));
          const words = (f: number, en: boolean) =>
            en
              ? f === 2
                ? "doubled"
                : f === 3
                  ? "tripled"
                  : `multiplied by $${f}$`
              : f === 2
                ? "变为 $2$ 倍"
                : f === 3
                  ? "变为 $3$ 倍"
                  : `变为 $${f}$ 倍`;
          return numberProblem({
            prompt: t(
              `The quantity $z$ ${form.en}. If $x$ is ${words(fx, true)} and $y$ is ${words(fy, true)}${form.uses === 3 ? `, and $w$ is ${words(fw, true)}` : ""}, by what factor is $z$ multiplied?`,
              `量 $z$ ${form.zh}。若 $x$ ${words(fx, false)}，$y$ ${words(fy, false)}${form.uses === 3 ? `，$w$ ${words(fw, false)}` : ""}，则 $z$ 变为原来的多少倍？`,
            ),
            answer,
            form: "fraction",
            mistakes: [
              why(
                fx * fy,
                `This is $${fx} \\cdot ${fy}$, as if $z = kxy$; follow $${form.latex}$.`,
                `这是 $${fx} \\cdot ${fy}$，相当于 $z = kxy$；应按 $${form.latex}$ 计算。`,
              ),
              why(fx + fy, `This adds the factors; the factors multiply.`, `这里把倍数相加了；倍数应相乘。`),
              why(
                Q.of(fx, fy),
                `This is $\\frac{${fx}}{${fy}}$, as if $z = \\frac{kx}{y}$; follow $${form.latex}$.`,
                `这是 $\\frac{${fx}}{${fy}}$，相当于 $z = \\frac{kx}{y}$；应按 $${form.latex}$ 计算。`,
              ),
              why(
                fx * fy * fy,
                `This is $${fx} \\cdot ${fy}^{2}$, as if $z = kxy^{2}$; follow $${form.latex}$.`,
                `这是 $${fx} \\cdot ${fy}^{2}$，相当于 $z = kxy^{2}$；应按 $${form.latex}$ 计算。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: put in the factors.** In $${form.latex}$, replace each quantity by its factor times the old value. The constant $k$ and the old values cancel.\n\n**Step 2: the factor.** $${form.show(fx, fy, fw)} = ${answer.toLatex()}$.\n\n**Check.** With $k = 1$, $x = 1$, $y = 2$${form.uses === 3 ? " and $w = 1$" : ""}, $z = ${form.f(Q.of(1), Q.of(2), Q.of(1)).toLatex()}$; after the change, $z = ${form.f(Q.of(fx), Q.of(2 * fy), Q.of(fw)).toLatex()}$, which is $${answer.toLatex()}$ times as much.`,
              `**第一步：代入倍数。** 由 $${form.latex}$，把每个量换成它的倍数乘以原来的值。常数 $k$ 和原来的值都约去。\n\n**第二步：倍数。** $${form.show(fx, fy, fw)} = ${answer.toLatex()}$，即 $z$ 变为原来的 $${answer.toLatex()}$ 倍。\n\n**检验。** 取 $k = 1$，$x = 1$，$y = 2$${form.uses === 3 ? "，$w = 1$" : ""}，则 $z = ${form.f(Q.of(1), Q.of(2), Q.of(1)).toLatex()}$；变化后 $z = ${form.f(Q.of(fx), Q.of(2 * fy), Q.of(fw)).toLatex()}$，是原来的 $${answer.toLatex()}$ 倍。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "The quantity $z$ varies jointly as $x$ and $y$, and $z = 24$ when $x = 2$ and $y = 3$. Then $k = \\frac{24}{2 \\cdot 3} = 4$, so when $x = 5$ and $y = 2$, $z = 4 \\cdot 5 \\cdot 2 = 40$.\n\nCheck: $\\frac{40}{24} = \\frac{5}{3}$, and the changes give $\\frac{5}{2} \\cdot \\frac{2}{3} = \\frac{5}{3}$ too.\n\nIn this lesson we use joint and combined variation to find values, and find the factor by which a quantity changes when the others are scaled.",
    "量 $z$ 与 $x$、$y$ 联合变化，当 $x = 2$、$y = 3$ 时 $z = 24$。则 $k = \\frac{24}{2 \\cdot 3} = 4$，所以 $x = 5$、$y = 2$ 时 $z = 4 \\cdot 5 \\cdot 2 = 40$。\n\n检验：$\\frac{40}{24} = \\frac{5}{3}$，而由变化得 $\\frac{5}{2} \\cdot \\frac{2}{3} = \\frac{5}{3}$，两者相同。\n\n本课我们用联合变化与组合变化求值，并求其他量按比例变化时某个量变为原来的多少倍。",
  ),
};

// ---------------------------------------------------------------------------
// Real-number restrictions, given relations, matrix equations and models, cubes in rational expressions, and systems
// read from graphs

/** lin writes a·v + c in LaTeX: "3x - 6", "-x + 2", "x". */
function lin(a: number, c: number, v = "x"): string {
  const head = a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`;
  return c === 0 ? head : `${head} ${c < 0 ? "-" : "+"} ${Math.abs(c)}`;
}

/** mat writes a matrix of numbers or LaTeX entries in LaTeX. */
const mat = (m: readonly (readonly (number | string)[])[]): string =>
  `\\begin{bmatrix} ${m.map((row) => row.join(" & ")).join(" \\\\ ")} \\end{bmatrix}`;

/** realNumberRestrictions finds the values for which a quotient or an even root is not a real number. */
export const realNumberRestrictions: TopicDef = {
  ...topic(
    "real-number-restrictions",
    t("Reasoning About Real-Number Restrictions", "关于实数范围限制的推理"),
    t(
      "Find the values of a variable for which an expression is not a real number: those that make a denominator zero, and those that put a negative number under a square root.",
      "求使一个式子不是实数的变量取值：使分母为零的值，以及使平方根下出现负数的值。",
    ),
    ["evaluating-algebraic-expressions", "solving-one-step-inequalities", "the-square-root-of-a-perfect-square"],
    ["6.EE.A.2", "A-REI.B.3"],
    [
      kp(
        "values-where-a-quotient-is-not-defined",
        t("Values where a quotient is not defined", "使商无意义的值"),
        t(
          "Division by zero is not defined, so a fraction has no value when its denominator equals zero, whatever its numerator is. To find the value that is not allowed, set the denominator equal to $0$ and solve. For $\\frac{x + 4}{3x - 12}$, $3x - 12 = 0$ gives $x = 4$, so the expression is not defined at $x = 4$ and defined for every other real number. A zero numerator causes no trouble: it only makes the value $0$.\n\n> **Watch out.** Only the denominator matters: in $\\frac{x + 4}{3x - 12}$, $x = -4$ makes the value $0$, which is allowed; the expression fails only at $x = 4$.",
          "除以零没有意义，所以无论分子是什么，分母等于零时分数都没有值。要找出不允许的值，令分母等于 $0$ 并求解。对于 $\\frac{x + 4}{3x - 12}$，由 $3x - 12 = 0$ 得 $x = 4$，所以该式在 $x = 4$ 处无意义，对其他每个实数都有意义。分子为零并不会出问题，只是使值为 $0$。\n\n> **注意。** 只有分母要紧：在 $\\frac{x + 4}{3x - 12}$ 中，$x = -4$ 使值为 $0$，这是允许的；式子只在 $x = 4$ 处无意义。",
        ),
        (rng) => {
          const r = rng.nonZero(-9, 9);
          const a = rng.int(2, 5);
          let q = rng.nonZero(-9, 9);
          while (q === -r) q = rng.nonZero(-9, 9);
          const den = lin(a, -a * r);
          const num = lin(1, q);
          return numberProblem({
            prompt: t(
              `For what value of $x$ is the expression $\\dfrac{${num}}{${den}}$ not defined?`,
              `当 $x$ 取何值时，式子 $\\dfrac{${num}}{${den}}$ 无意义？`,
            ),
            answer: r,
            solveFor: "x",
            form: "integer",
            mistakes: [
              why(
                -r,
                `This has the wrong sign; $${den} = 0$ gives $${a}x = ${a * r}$.`,
                `符号反了；由 $${den} = 0$ 得 $${a}x = ${a * r}$。`,
              ),
              why(a * r, `This stops at $${a}x = ${a * r}$; divide by $${a}$.`, `这里停在了 $${a}x = ${a * r}$；还要除以 $${a}$。`),
              why(
                -q,
                `This makes the numerator zero, which only makes the value $0$; the denominator decides.`,
                `这是使分子为零的值，只会使值为 $0$；要看分母。`,
              ),
              why(
                Q.of(r, a),
                `This divides by $${a}$ twice; $${a}x = ${a * r}$ gives $x = ${r}$.`,
                `这里除了两次 $${a}$；由 $${a}x = ${a * r}$ 得 $x = ${r}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: set the denominator to zero.** The expression is not defined where $${den} = 0$.\n\n**Step 2: solve.** $${a}x = ${a * r}$, so $x = ${r}$. The numerator $${num}$ does not matter.\n\n**Check.** At $x = ${r}$ the denominator is $${a} \\cdot ${paren(r)} ${a * r < 0 ? "+" : "-"} ${Math.abs(a * r)} = 0$, while the numerator is $${r + q}$; no number divided by $0$ has a value.`,
              `**第一步：令分母为零。** 当 $${den} = 0$ 时式子无意义。\n\n**第二步：求解。** $${a}x = ${a * r}$，所以 $x = ${r}$。分子 $${num}$ 不影响结果。\n\n**检验。** $x = ${r}$ 时分母为 $${a} \\cdot ${paren(r)} ${a * r < 0 ? "+" : "-"} ${Math.abs(a * r)} = 0$，分子为 $${r + q}$；任何数除以 $0$ 都没有值。`,
            ),
          });
        },
      ),
      kp(
        "square-roots-of-negative-numbers",
        t("Square roots of negative numbers", "负数的平方根"),
        t(
          "No real number squares to a negative number, so $\\sqrt{u}$ is a real number only when $u \\ge 0$. To find where $\\sqrt{2x - 7}$ is real, solve $2x - 7 \\ge 0$ to get $x \\ge 3.5$; the least integer allowed is $4$. When the variable has a negative coefficient, as in $\\sqrt{10 - 3x}$, solving $10 - 3x \\ge 0$ gives $x \\le \\frac{10}{3}$, an upper bound, so the greatest integer allowed is $3$.\n\n> **Watch out.** Dividing by a negative number reverses the inequality: $10 - 3x \\ge 0$ gives $-3x \\ge -10$, so $x \\le \\frac{10}{3}$, not $x \\ge \\frac{10}{3}$.",
          "没有哪个实数的平方是负数，所以只有当 $u \\ge 0$ 时 $\\sqrt{u}$ 才是实数。要找出 $\\sqrt{2x - 7}$ 为实数的范围，解 $2x - 7 \\ge 0$ 得 $x \\ge 3.5$，允许的最小整数是 $4$。当变量的系数为负时，比如 $\\sqrt{10 - 3x}$，解 $10 - 3x \\ge 0$ 得 $x \\le \\frac{10}{3}$，这是一个上界，所以允许的最大整数是 $3$。\n\n> **注意。** 除以负数时不等号要反向：由 $10 - 3x \\ge 0$ 得 $-3x \\ge -10$，所以 $x \\le \\frac{10}{3}$，不是 $x \\ge \\frac{10}{3}$。",
        ),
        (rng) => {
          const a = rng.int(2, 6);
          const b = rng.int(1, 40);
          const up = rng.bool();
          const bound = Q.of(b, a);
          const answer = up ? Math.floor(b / a) : Math.ceil(b / a);
          const expr = up ? `${b} - ${a}x` : `${a}x - ${b}`;
          const under = (x: number) => (up ? b - a * x : a * x - b);
          return numberProblem({
            prompt: t(
              `What is the ${up ? "greatest" : "least"} integer $x$ for which $\\sqrt{${expr}}$ is a real number?`,
              `使 $\\sqrt{${expr}}$ 为实数的${up ? "最大" : "最小"}整数 $x$ 是多少？`,
            ),
            answer,
            form: "integer",
            mistakes: [
              up ? answer + 1 : answer - 1,
              -answer,
              b,
              up ? Math.ceil(b / a) + (b % a === 0 ? 1 : 0) : Math.floor(b / a) - (b % a === 0 ? 1 : 0),
            ]
              .map((w) =>
                under(w) < 0
                  ? why(
                      w,
                      `At $x = ${w}$, $${expr} = ${under(w)}$, which is negative, so the square root is not real.`,
                      `$x = ${w}$ 时 $${expr} = ${under(w)}$，是负数，平方根不是实数。`,
                    )
                  : why(
                      w,
                      `At $x = ${w}$ the square root is real, but $${answer}$ is ${up ? "greater" : "less"} and also allowed.`,
                      `$x = ${w}$ 时平方根是实数，但 $${answer}$ 更${up ? "大" : "小"}，也满足条件。`,
                    ),
              )
              .filter(firsts),
            solution: t(
              `**Step 1: the inequality.** The square root is real only when $${expr} \\ge 0$, that is, $x ${up ? "\\le" : "\\ge"} ${bound.toLatex()}$.\n\n**Step 2: the integer.** The ${up ? "greatest" : "least"} integer with this property is $${answer}$.\n\n**Check.** At $x = ${answer}$, $${expr} = ${under(answer)} \\ge 0$, while at $x = ${up ? answer + 1 : answer - 1}$ it is $${under(up ? answer + 1 : answer - 1)} < 0$.`,
              `**第一步：不等式。** 只有当 $${expr} \\ge 0$，即 $x ${up ? "\\le" : "\\ge"} ${bound.toLatex()}$ 时，平方根才是实数。\n\n**第二步：整数。** 满足条件的${up ? "最大" : "最小"}整数是 $${answer}$。\n\n**检验。** $x = ${answer}$ 时 $${expr} = ${under(answer)} \\ge 0$，而 $x = ${up ? answer + 1 : answer - 1}$ 时它等于 $${under(up ? answer + 1 : answer - 1)} < 0$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "The expression $\\frac{\\sqrt{x - 2}}{x - 5}$ needs $x - 2 \\ge 0$, so $x \\ge 2$, for the square root, and $x - 5 \\ne 0$, so $x \\ne 5$, for the quotient. So $x = 1$ and $x = 5$ are not allowed, while $x = 3$ is.\n\nCheck: at $x = 3$ the expression is $\\frac{\\sqrt{1}}{-2} = -\\frac{1}{2}$, a real number.\n\nIn this lesson we find the values for which a quotient is not defined and the values that keep a square root real.",
    "式子 $\\frac{\\sqrt{x - 2}}{x - 5}$ 要求平方根下 $x - 2 \\ge 0$，即 $x \\ge 2$，并要求分母 $x - 5 \\ne 0$，即 $x \\ne 5$。所以 $x = 1$ 和 $x = 5$ 都不允许，而 $x = 3$ 可以。\n\n检验：$x = 3$ 时式子为 $\\frac{\\sqrt{1}}{-2} = -\\frac{1}{2}$，是实数。\n\n本课我们求使商无意义的值，以及使平方根保持为实数的值。",
  ),
};

/** evaluatingExpressionsUsingGivenRelations finds the value of an expression from a relation without solving for each variable. */
export const evaluatingExpressionsUsingGivenRelations: TopicDef = {
  ...topic(
    "evaluating-expressions-using-given-relations",
    t("Evaluating Expressions Using Given Relations", "利用已知关系求式子的值"),
    t(
      "Find the value of an expression from a given relation between its variables, by rewriting the expression in terms of the part whose value is known.",
      "根据变量之间的已知关系，把式子改写成用已知部分表示的形式，从而求出式子的值。",
    ),
    ["evaluating-algebraic-expressions", "distributive-property"],
    ["A-SSE.A.2"],
    [
      kp(
        "multiples-of-a-known-expression",
        t("Multiples of a known expression", "已知式子的倍数"),
        t(
          "When an equation gives the value of an expression such as $2x + 3y$, look for that expression inside the one you must evaluate instead of trying to find $x$ and $y$, which one equation cannot determine. If $2x + 3y = 7$, then $6x + 9y - 4 = 3(2x + 3y) - 4 = 3 \\cdot 7 - 4 = 17$. Factor out the multiple first, then substitute the known value.\n\n> **Watch out.** Multiply only the part whose value is known: with $2x + 3y = 7$, $6x + 9y - 4 = 3 \\cdot 7 - 4 = 17$, not $3(7 - 4) = 9$.",
          "当方程给出了像 $2x + 3y$ 这样的式子的值时，应在要求值的式子中寻找这个式子，而不是去求 $x$ 和 $y$，因为一个方程无法确定它们。若 $2x + 3y = 7$，则 $6x + 9y - 4 = 3(2x + 3y) - 4 = 3 \\cdot 7 - 4 = 17$。先提出倍数，再代入已知的值。\n\n> **注意。** 只把值已知的那部分乘以倍数：若 $2x + 3y = 7$，则 $6x + 9y - 4 = 3 \\cdot 7 - 4 = 17$，不是 $3(7 - 4) = 9$。",
        ),
        (rng) => {
          const a = rng.int(1, 5);
          let b = rng.int(1, 5);
          while (b === a) b = rng.int(1, 5);
          const k = rng.int(2, 5);
          const s = rng.nonZero(-9, 12);
          const c = rng.nonZero(-10, 10);
          const [u, v] = rng.pick([
            ["x", "y"],
            ["a", "b"],
            ["m", "n"],
            ["p", "q"],
          ] as const);
          const known = `${a === 1 ? "" : a}${u} + ${b === 1 ? "" : b}${v}`;
          const target = `${k * a}${u} + ${k * b}${v} ${c < 0 ? "-" : "+"} ${Math.abs(c)}`;
          const answer = k * s + c;
          return numberProblem({
            prompt: t(`If $${known} = ${s}$, what is the value of $${target}$?`, `若 $${known} = ${s}$，则 $${target}$ 的值是多少？`),
            answer,
            form: "integer",
            mistakes: [
              why(
                s + c,
                `This leaves out the factor $${k}$; $${target} = ${k}(${known}) ${c < 0 ? "-" : "+"} ${Math.abs(c)}$.`,
                `这里漏了倍数 $${k}$；$${target} = ${k}(${known}) ${c < 0 ? "-" : "+"} ${Math.abs(c)}$。`,
              ),
              why(k * s, `This leaves out the constant $${c}$.`, `这里漏了常数 $${c}$。`),
              why(k * s - c, `This uses the constant with the wrong sign; it is $${c}$.`, `常数的符号用反了；它是 $${c}$。`),
              why(
                k * (s + c),
                `This multiplies the constant by $${k}$ too; only the variable terms carry the factor.`,
                `这里把常数也乘了 $${k}$；只有含变量的项才有这个倍数。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: factor.** Take $${k}$ out of the variable terms: $${target} = ${k}(${known}) ${c < 0 ? "-" : "+"} ${Math.abs(c)}$.\n\n**Step 2: substitute.** With $${known} = ${s}$: $${k} \\cdot ${paren(s)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${answer}$.\n\n**Check.** The values $${v} = 0$ and $${u} = ${Q.of(s, a).toLatex()}$ satisfy $${known} = ${s}$, and they give $${k * a} \\cdot \\left(${Q.of(s, a).toLatex()}\\right) ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${answer}$.`,
              `**第一步：提出倍数。** 从含变量的项中提出 $${k}$：$${target} = ${k}(${known}) ${c < 0 ? "-" : "+"} ${Math.abs(c)}$。\n\n**第二步：代入。** 由 $${known} = ${s}$：$${k} \\cdot ${paren(s)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${answer}$。\n\n**检验。** $${v} = 0$，$${u} = ${Q.of(s, a).toLatex()}$ 满足 $${known} = ${s}$，代入得 $${k * a} \\cdot \\left(${Q.of(s, a).toLatex()}\\right) ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${answer}$。`,
            ),
          });
        },
      ),
      kp(
        "substituting-a-proportional-relation",
        t("Substituting a proportional relation", "代入比例关系"),
        t(
          "When one variable is a multiple of another, as in $a = 4b$, substitute to write the whole expression in terms of one variable; in a quotient that variable then cancels. With $a = 4b$ and $b \\ne 0$, $\\frac{a + b}{a - b} = \\frac{4b + b}{4b - b} = \\frac{5b}{3b} = \\frac{5}{3}$. The value is the same for every allowed $b$, which is why the question can ask for a single number.\n\n> **Watch out.** Replace $a$ everywhere, squares included: with $a = 3b$, $a^{2} = (3b)^{2} = 9b^{2}$, not $3b^{2}$.",
          "当一个变量是另一个变量的倍数时，比如 $a = 4b$，代入后就能把整个式子用一个变量表示；在商中这个变量随后会约去。由 $a = 4b$ 且 $b \\ne 0$，$\\frac{a + b}{a - b} = \\frac{4b + b}{4b - b} = \\frac{5b}{3b} = \\frac{5}{3}$。对每个允许的 $b$，值都相同，所以题目可以要求一个确定的数。\n\n> **注意。** 每处的 $a$ 都要替换，平方也不例外：若 $a = 3b$，则 $a^{2} = (3b)^{2} = 9b^{2}$，不是 $3b^{2}$。",
        ),
        (rng) => {
          const m = rng.pick([2, 3, 4, 5, 6, -2, -3, -4]);
          const p = rng.int(1, 3);
          const forms = [
            {
              latex: "\\dfrac{a + b}{a - b}",
              num: m + 1,
              den: m - 1,
              put: `\\frac{${m}b + b}{${m}b - b}`,
              check: `\\frac{${2 * m} + 2}{${2 * m} - 2} = \\frac{${2 * m + 2}}{${2 * m - 2}}`,
            },
            {
              latex: `\\dfrac{a + ${p}b}{b}`,
              num: m + p,
              den: 1,
              put: `\\frac{${m}b + ${p}b}{b}`,
              check: `\\frac{${2 * m} + ${2 * p}}{2} = \\frac{${2 * m + 2 * p}}{2}`,
            },
            {
              latex: "\\dfrac{a^{2} + b^{2}}{ab}",
              num: m * m + 1,
              den: m,
              put: `\\frac{(${m}b)^{2} + b^{2}}{${m}b \\cdot b}`,
              check: `\\frac{${paren(2 * m)}^{2} + 2^{2}}{${paren(2 * m)} \\cdot 2} = \\frac{${4 * m * m + 4}}{${4 * m}}`,
            },
          ];
          const f = rng.pick(forms);
          const answer = Q.of(f.num, f.den);
          return numberProblem({
            prompt: t(
              `If $a = ${m}b$ and $b \\ne 0$, what is the value of $${f.latex}$?`,
              `若 $a = ${m}b$ 且 $b \\ne 0$，则 $${f.latex}$ 的值是多少？`,
            ),
            answer,
            form: "fraction",
            mistakes: [
              why(
                Q.of(f.den, f.num === 0 ? 1 : f.num),
                `This is the reciprocal; the numerator becomes $${f.num}$ times a power of $b$, and it stays on top.`,
                `这是倒数；分子变为 $${f.num}$ 乘 $b$ 的幂，它应留在上面。`,
              ),
              why(m, `This is $\\frac{a}{b} = ${m}$, not the value of the expression.`, `这是 $\\frac{a}{b} = ${m}$，不是式子的值。`),
              why(
                f.num,
                `This is the numerator's coefficient alone; divide by the denominator's, $${f.den}$.`,
                `这只是分子的系数；还要除以分母的系数 $${f.den}$。`,
              ),
              why(Q.of(m + 1, m), `This is $\\frac{a + b}{a}$, not the given expression.`, `这是 $\\frac{a + b}{a}$，不是题中的式子。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: substitute.** With $a = ${m}b$, the expression becomes $${f.put}$.\n\n**Step 2: cancel $b$.** It equals $${answer.toLatex()}$ for every $b \\ne 0$.\n\n**Check.** With $b = 2$ and $a = ${2 * m}$: $${f.check} = ${answer.toLatex()}$.`,
              `**第一步：代入。** 由 $a = ${m}b$，式子成为 $${f.put}$。\n\n**第二步：约去 $b$。** 对每个 $b \\ne 0$，它都等于 $${answer.toLatex()}$。\n\n**检验。** 取 $b = 2$，$a = ${2 * m}$：$${f.check} = ${answer.toLatex()}$。`,
            ),
          });
        },
      ),
      kp(
        "products-from-a-sum-and-a-difference",
        t("Products from a sum and a difference", "由和与差求积"),
        t(
          "Some expressions factor into pieces whose values are given. Because $x^{2} - y^{2} = (x + y)(x - y)$, knowing $x + y$ and $x - y$ is enough to find $x^{2} - y^{2}$ without finding $x$ or $y$: if $x + y = 9$ and $x - y = 4$, then $x^{2} - y^{2} = 9 \\cdot 4 = 36$. Recognizing the factored form saves solving a system.\n\n> **Watch out.** Multiply the sum by the difference; do not square them: with $x + y = 9$ and $x - y = 4$, $x^{2} - y^{2} = 36$, not $9^{2} - 4^{2} = 65$.",
          "有些式子可以分解成值已知的几部分。因为 $x^{2} - y^{2} = (x + y)(x - y)$，只要知道 $x + y$ 和 $x - y$，不必求出 $x$ 或 $y$ 就能得到 $x^{2} - y^{2}$：若 $x + y = 9$，$x - y = 4$，则 $x^{2} - y^{2} = 9 \\cdot 4 = 36$。认出分解后的形式就省去了解方程组。\n\n> **注意。** 要把和与差相乘，而不是把它们平方：若 $x + y = 9$，$x - y = 4$，则 $x^{2} - y^{2} = 36$，不是 $9^{2} - 4^{2} = 65$。",
        ),
        (rng) => {
          const s = rng.nonZero(-12, 15);
          const d = rng.nonZero(-9, 9);
          const answer = s * d;
          return numberProblem({
            prompt: t(
              `If $x + y = ${s}$ and $x - y = ${d}$, what is the value of $x^{2} - y^{2}$?`,
              `若 $x + y = ${s}$，$x - y = ${d}$，则 $x^{2} - y^{2}$ 的值是多少？`,
            ),
            answer,
            form: "integer",
            mistakes: [
              why(
                s * s - d * d,
                `This squares the given values; $x^{2} - y^{2}$ is their product, $(x + y)(x - y)$.`,
                `这是把已知的值平方后相减；$x^{2} - y^{2}$ 是它们的积 $(x + y)(x - y)$。`,
              ),
              why(s + d, `This adds the sum and the difference; multiply them.`, `这是把和与差相加；应相乘。`),
              why(
                s * s + d * d,
                `This adds the squares of the given values; multiply the values instead.`,
                `这是把已知值的平方相加；应把两个值相乘。`,
              ),
              why(
                -answer,
                `This has the wrong sign; $${paren(s)} \\cdot ${paren(d)} = ${answer}$.`,
                `符号反了；$${paren(s)} \\cdot ${paren(d)} = ${answer}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: factor.** $x^{2} - y^{2} = (x + y)(x - y)$.\n\n**Step 2: substitute.** $${paren(s)} \\cdot ${paren(d)} = ${answer}$.\n\n**Check.** Solving gives $x = ${Q.of(s + d, 2).toLatex()}$ and $y = ${Q.of(s - d, 2).toLatex()}$, and $x^{2} - y^{2} = ${Q.of(
                s + d,
                2,
              )
                .mul(Q.of(s + d, 2))
                .toLatex()} - ${Q.of(s - d, 2)
                .mul(Q.of(s - d, 2))
                .toLatex()} = ${answer}$.`,
              `**第一步：分解因式。** $x^{2} - y^{2} = (x + y)(x - y)$。\n\n**第二步：代入。** $${paren(s)} \\cdot ${paren(d)} = ${answer}$。\n\n**检验。** 解得 $x = ${Q.of(s + d, 2).toLatex()}$，$y = ${Q.of(s - d, 2).toLatex()}$，$x^{2} - y^{2} = ${Q.of(
                s + d,
                2,
              )
                .mul(Q.of(s + d, 2))
                .toLatex()} - ${Q.of(s - d, 2)
                .mul(Q.of(s - d, 2))
                .toLatex()} = ${answer}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "If $x + 2y = 5$, then $3x + 6y + 1 = 3(x + 2y) + 1 = 3 \\cdot 5 + 1 = 16$, with no need to find $x$ or $y$.\n\nCheck: $x = 1$ and $y = 2$ satisfy $x + 2y = 5$, and they give $3 + 12 + 1 = 16$.\n\nIn this lesson we evaluate an expression from a given relation by rewriting it in terms of the part whose value is known.",
    "若 $x + 2y = 5$，则 $3x + 6y + 1 = 3(x + 2y) + 1 = 3 \\cdot 5 + 1 = 16$，不必求出 $x$ 或 $y$。\n\n检验：$x = 1$，$y = 2$ 满足 $x + 2y = 5$，代入得 $3 + 12 + 1 = 16$。\n\n本课我们把式子改写成用值已知的部分表示的形式，由已知关系求出式子的值。",
  ),
};

/** matrixEquations finds unknown entries from equal matrices and from scalar matrix equations. */
export const matrixEquations: TopicDef = {
  ...topic(
    "matrix-equations",
    t("Finding Unknown Entries From a Scalar Matrix Equation", "由含数乘的矩阵方程求未知元素"),
    t(
      "Use the fact that equal matrices have equal entries to find unknowns, and solve equations such as $kX + B = C$ for an unknown matrix one entry at a time.",
      "利用相等矩阵的对应元素相等求未知数，并逐个元素地求解像 $kX + B = C$ 这样的未知矩阵方程。",
    ),
    ["scalar-multiplication-of-matrices", "two-step-equations"],
    ["N-VM.C.8"],
    [
      kp(
        "equal-matrices",
        t("Equal matrices", "相等的矩阵"),
        t(
          "Two matrices are equal exactly when they have the same dimensions and every entry of one equals the entry in the same position of the other. An equation between two $2 \\times 2$ matrices is therefore four ordinary equations, one for each position. Set the entries containing unknowns equal to the matching entries and solve each equation separately.\n\n> **Watch out.** Solve each matching equation; an entry is not the unknown itself: if the top-left entries are $x + 2$ and $7$, then $x = 5$, not $7$, and bottom-right entries $3y$ and $12$ give $y = 4$.",
          "两个矩阵相等，当且仅当它们的阶数相同，并且一个矩阵的每个元素都等于另一个矩阵相同位置上的元素。因此两个 $2 \\times 2$ 矩阵之间的等式就是四个普通方程，每个位置一个。把含未知数的元素与对应位置的元素相等，再分别解每个方程。\n\n> **注意。** 要解出每个对应的方程，元素本身并不是未知数：若左上角的元素是 $x + 2$ 和 $7$，则 $x = 5$，不是 $7$；右下角的元素 $3y$ 和 $12$ 给出 $y = 4$。",
        ),
        (rng) => {
          const x = rng.int(-6, 9);
          const y = rng.nonZero(-5, 6);
          const k = rng.int(2, 4);
          const p = rng.nonZero(-5, 5);
          const q = rng.int(-9, 9);
          const r = rng.int(-9, 9);
          const left = mat([
            [lin(1, p), q],
            [r, `${k}y`],
          ]);
          const right = mat([
            [x + p, q],
            [r, k * y],
          ]);
          return numberProblem({
            prompt: t(`If $${left} = ${right}$, what is $x + y$?`, `若 $${left} = ${right}$，则 $x + y$ 是多少？`),
            answer: x + y,
            form: "integer",
            mistakes: [
              why(
                x + p + k * y,
                `This adds the entries $${x + p}$ and $${k * y}$; solve for $x$ and $y$ first.`,
                `这是把元素 $${x + p}$ 和 $${k * y}$ 相加；应先解出 $x$ 和 $y$。`,
              ),
              why(
                x + k * y,
                `This uses $${k * y}$ for $y$; $${k}y = ${k * y}$ gives $y = ${y}$.`,
                `这里把 $${k * y}$ 当成了 $y$；由 $${k}y = ${k * y}$ 得 $y = ${y}$。`,
              ),
              why(x - y, `This is $x - y$; the question asks for $x + y$.`, `这是 $x - y$；题目问的是 $x + y$。`),
              why(
                x + p + y,
                `This uses $${x + p}$ for $x$; $${lin(1, p)} = ${x + p}$ gives $x = ${x}$.`,
                `这里把 $${x + p}$ 当成了 $x$；由 $${lin(1, p)} = ${x + p}$ 得 $x = ${x}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the top-left entries.** $${lin(1, p)} = ${x + p}$, so $x = ${x}$.\n\n**Step 2: the bottom-right entries.** $${k}y = ${k * y}$, so $y = ${y}$, and $x + y = ${x + y}$.\n\n**Check.** $${paren(x)} ${p < 0 ? "-" : "+"} ${Math.abs(p)} = ${x + p}$ and $${k} \\cdot ${paren(y)} = ${k * y}$, matching the right-hand matrix.`,
              `**第一步：左上角的元素。** $${lin(1, p)} = ${x + p}$，所以 $x = ${x}$。\n\n**第二步：右下角的元素。** $${k}y = ${k * y}$，所以 $y = ${y}$，$x + y = ${x + y}$。\n\n**检验。** $${paren(x)} ${p < 0 ? "-" : "+"} ${Math.abs(p)} = ${x + p}$，$${k} \\cdot ${paren(y)} = ${k * y}$，与右边的矩阵一致。`,
            ),
          });
        },
      ),
      kp(
        "solving-a-scalar-matrix-equation",
        t("Solving a scalar matrix equation", "解含数乘的矩阵方程"),
        t(
          "Solve $kX + B = C$ for the matrix $X$ just as you would solve $kx + b = c$ for a number: subtract $B$ from both sides, then divide every entry by $k$, so $X = \\frac{1}{k}(C - B)$. Matrix subtraction and scalar multiplication both work entry by entry, so any single entry of $X$ comes from the matching entries of $B$ and $C$ alone.\n\n> **Watch out.** Subtract $B$ before dividing by $k$: in $2X + B = C$ with matching entries $4$ in $B$ and $10$ in $C$, the entry of $X$ is $\\frac{10 - 4}{2} = 3$, not $\\frac{10}{2} - 4 = 1$.",
          "求解矩阵 $X$ 满足的 $kX + B = C$，与求解数的方程 $kx + b = c$ 一样：两边同时减去 $B$，再把每个元素除以 $k$，所以 $X = \\frac{1}{k}(C - B)$。矩阵减法和数乘都是逐个元素进行的，所以 $X$ 的任一元素只由 $B$ 和 $C$ 中对应位置的元素决定。\n\n> **注意。** 要先减去 $B$，再除以 $k$：在 $2X + B = C$ 中，若 $B$、$C$ 的对应元素为 $4$ 和 $10$，则 $X$ 的该元素为 $\\frac{10 - 4}{2} = 3$，不是 $\\frac{10}{2} - 4 = 1$。",
        ),
        (rng) => {
          const k = rng.int(2, 4);
          const X = [0, 1].map(() => [0, 1].map(() => rng.int(-6, 6)));
          const B = [0, 1].map(() => [0, 1].map(() => rng.int(-9, 9)));
          const C = X.map((row, i) => row.map((v, j) => k * v + B[i]![j]!));
          const i = rng.int(0, 1);
          const j = rng.int(0, 1);
          const x = X[i]![j]!;
          const b = B[i]![j]!;
          const c = C[i]![j]!;
          const rowName = i === 0 ? t("first", "第一") : t("second", "第二");
          const colName = j === 0 ? t("first", "第一") : t("second", "第二");
          return numberProblem({
            prompt: t(
              `The matrix $X$ satisfies $${k}X + ${mat(B)} = ${mat(C)}$. What is the entry of $X$ in the ${rowName.en} row and ${colName.en} column?`,
              `矩阵 $X$ 满足 $${k}X + ${mat(B)} = ${mat(C)}$。$X$ 中位于${rowName["zh-CN"]}行${colName["zh-CN"]}列的元素是多少？`,
            ),
            answer: x,
            form: "fraction",
            mistakes: [
              why(c - b, `This is the entry of $${k}X$; divide by $${k}$.`, `这是 $${k}X$ 的元素；还要除以 $${k}$。`),
              why(Q.of(c + b, k), `This adds the entry of the matrix $B$; subtract it.`, `这里加上了矩阵 $B$ 的元素；应减去它。`),
              why(
                Q.of(c, k).sub(Q.of(b)),
                `This divides by $${k}$ before subtracting; subtract $${paren(b)}$ first.`,
                `这里先除以 $${k}$ 再相减；应先减去 $${paren(b)}$。`,
              ),
              why(k * c - b, `This multiplies by $${k}$; undo the scalar by dividing.`, `这里乘了 $${k}$；应除以 $${k}$ 来消去数乘。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: subtract $B$.** $${k}X = ${mat(C)} - ${mat(B)}$, and the entry asked for is $${c} - ${paren(b)} = ${c - b}$.\n\n**Step 2: divide by $${k}$.** $\\frac{${c - b}}{${k}} = ${x}$.\n\n**Check.** $${k} \\cdot ${paren(x)} + ${paren(b)} = ${c}$, the matching entry of the right side.`,
              `**第一步：减去 $B$。** $${k}X = ${mat(C)} - ${mat(B)}$，所求位置的元素为 $${c} - ${paren(b)} = ${c - b}$。\n\n**第二步：除以 $${k}$。** $\\frac{${c - b}}{${k}} = ${x}$。\n\n**检验。** $${k} \\cdot ${paren(x)} + ${paren(b)} = ${c}$，正是右边对应位置的元素。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "If $2X + \\begin{bmatrix} 1 & 4 \\\\ 0 & -2 \\end{bmatrix} = \\begin{bmatrix} 7 & 10 \\\\ 6 & 0 \\end{bmatrix}$, subtract and divide entry by entry: $X = \\frac{1}{2}\\begin{bmatrix} 6 & 6 \\\\ 6 & 2 \\end{bmatrix} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 1 \\end{bmatrix}$.\n\nCheck: $2 \\cdot 3 + 1 = 7$, $2 \\cdot 3 + 4 = 10$, $2 \\cdot 3 + 0 = 6$ and $2 \\cdot 1 - 2 = 0$.\n\nIn this lesson we find unknown entries from equal matrices and solve scalar matrix equations such as $kX + B = C$ one entry at a time.",
    "若 $2X + \\begin{bmatrix} 1 & 4 \\\\ 0 & -2 \\end{bmatrix} = \\begin{bmatrix} 7 & 10 \\\\ 6 & 0 \\end{bmatrix}$，逐个元素相减再相除：$X = \\frac{1}{2}\\begin{bmatrix} 6 & 6 \\\\ 6 & 2 \\end{bmatrix} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 1 \\end{bmatrix}$。\n\n检验：$2 \\cdot 3 + 1 = 7$，$2 \\cdot 3 + 4 = 10$，$2 \\cdot 3 + 0 = 6$，$2 \\cdot 1 - 2 = 0$。\n\n本课我们由相等的矩阵求未知元素，并逐个元素地解像 $kX + B = C$ 这样的数乘矩阵方程。",
  ),
};

/** modelingWithMatrixProducts uses products of quantity and price matrices to find totals. */
export const modelingWithMatrixProducts: TopicDef = {
  ...topic(
    "modeling-with-matrix-products",
    t("Modeling With Matrix Products", "用矩阵乘积建模"),
    t(
      "Organize quantities and unit values in matrices and multiply them so that each entry of the product is a total, choosing the order of the factors that makes the dimensions match.",
      "把数量和单价排成矩阵并相乘，使乘积的每个元素都是一个总量，并选择使阶数相容的因子顺序。",
    ),
    ["multiplying-matrices"],
    ["N-VM.C.6", "N-VM.C.8"],
    [
      kp(
        "totals-from-a-matrix-product",
        t("Totals from a matrix product", "由矩阵乘积求总量"),
        t(
          "If each row of a matrix $N$ lists how many of each item one store sold, and a column matrix $P$ lists the price of each item in the same order, then each entry of $NP$ is a row of $N$ times the column $P$: the number of each item times its price, added up. So the entry in row $i$ of $NP$ is the total revenue of store $i$.\n\n> **Watch out.** Multiply matching entries and then add; do not add up each matrix first: the row $\\begin{bmatrix} 2 & 3 \\end{bmatrix}$ times the prices $4$ and $5$ gives $2 \\cdot 4 + 3 \\cdot 5 = 23$, not $(2 + 3)(4 + 5) = 45$.",
          "若矩阵 $N$ 的每一行列出某家商店各种商品的销量，列矩阵 $P$ 按同样的顺序列出各商品的单价，那么 $NP$ 的每个元素都是 $N$ 的一行乘以列 $P$：各商品的数量乘以单价再相加。所以 $NP$ 第 $i$ 行的元素就是第 $i$ 家商店的总收入。\n\n> **注意。** 要把对应的元素相乘再相加，而不是先把每个矩阵的元素加起来：行 $\\begin{bmatrix} 2 & 3 \\end{bmatrix}$ 乘以单价 $4$ 和 $5$ 得 $2 \\cdot 4 + 3 \\cdot 5 = 23$，不是 $(2 + 3)(4 + 5) = 45$。",
        ),
        (rng) => {
          const N = [0, 1].map(() => [0, 1, 2].map(() => rng.int(1, 12)));
          const P = [0, 1, 2].map(() => rng.int(2, 9));
          const i = rng.int(0, 1);
          const row = N[i]!;
          const total = row.reduce((s, v, j) => s + v * P[j]!, 0);
          const other = N[1 - i]!.reduce((s, v, j) => s + v * P[j]!, 0);
          const sumN = row.reduce((s, v) => s + v, 0);
          const sumP = P.reduce((s, v) => s + v, 0);
          const store = i === 0 ? t("A", "A") : t("B", "B");
          return numberProblem({
            prompt: t(
              `The rows of $N = ${mat(N)}$ give the numbers of pens, notebooks and folders sold by stores A and B, and $P = ${mat(P.map((v) => [v]))}$ gives the prices, in dollars, of a pen, a notebook and a folder. What is the entry of $NP$ that gives store ${store.en}'s total revenue, in dollars?`,
              `矩阵 $N = ${mat(N)}$ 的两行分别是商店 A 和 B 卖出的钢笔、笔记本和文件夹的数量，$P = ${mat(P.map((v) => [v]))}$ 给出钢笔、笔记本和文件夹的单价（美元）。$NP$ 中表示商店 ${store["zh-CN"]} 总收入（美元）的元素是多少？`,
            ),
            answer: total,
            form: "integer",
            mistakes: [
              why(
                other,
                `This is the other store's total, from row ${2 - i} of $N$.`,
                `这是另一家商店的总收入，来自 $N$ 的第 ${2 - i} 行。`,
              ),
              why(
                sumN * sumP,
                `This adds the quantities and the prices first and then multiplies; multiply each quantity by its own price, then add.`,
                `这是先把数量与单价分别相加再相乘；应把每个数量乘以它自己的单价再相加。`,
              ),
              why(
                sumN + sumP,
                `This adds all the quantities and prices; multiply each quantity by its price.`,
                `这是把所有数量和单价都加起来；应把每个数量乘以它的单价。`,
              ),
              why(
                row[0]! * P[0]!,
                `This is the pens alone; add the notebooks and folders too.`,
                `这只是钢笔的收入；还要加上笔记本和文件夹。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the row.** Store ${store.en} is row ${i + 1} of $N$, $\\begin{bmatrix} ${row.join(" & ")} \\end{bmatrix}$.\n\n**Step 2: row times column.** $${row.map((v, j) => `${v} \\cdot ${P[j]}`).join(" + ")} = ${total}$.\n\n**Check.** The items bring $${row.map((v, j) => v * P[j]!).join("$, $")}$ dollars, and $${row.map((v, j) => v * P[j]!).join(" + ")} = ${total}$.`,
              `**第一步：行。** 商店 ${store["zh-CN"]} 是 $N$ 的第 ${i + 1} 行 $\\begin{bmatrix} ${row.join(" & ")} \\end{bmatrix}$。\n\n**第二步：行乘列。** $${row.map((v, j) => `${v} \\cdot ${P[j]}`).join(" + ")} = ${total}$。\n\n**检验。** 三种商品分别收入 $${row.map((v, j) => v * P[j]!).join("$、$")}$ 美元，$${row.map((v, j) => v * P[j]!).join(" + ")} = ${total}$。`,
            ),
          });
        },
      ),
      kp(
        "choosing-the-order-of-the-factors",
        t("Choosing the order of the factors", "选择因子的顺序"),
        t(
          "A product $AB$ is defined only when the number of columns of $A$ equals the number of rows of $B$, and in a model the matching dimension must be the one that lists the items. If quantities of $3$ items fill the columns of a $2 \\times 3$ matrix $N$, prices must form a $3 \\times 1$ column $P$ and the totals are $NP$. If instead the items fill the rows of $N$, prices form a $1 \\times 3$ row and the totals are $PN$.\n\n> **Watch out.** The order of the factors matters: a $2 \\times 3$ matrix $N$ and a $3 \\times 1$ matrix $P$ give the $2 \\times 1$ product $NP$, while $PN$ is not defined, since $P$ has $1$ column and $N$ has $2$ rows.",
          "乘积 $AB$ 只有在 $A$ 的列数等于 $B$ 的行数时才有定义，而在模型中，相匹配的那一维必须是列出各商品的那一维。若 $3$ 种商品的数量排在 $2 \\times 3$ 矩阵 $N$ 的各列，价格就要排成 $3 \\times 1$ 的列 $P$，总量为 $NP$。若商品排在 $N$ 的各行，价格就排成 $1 \\times 3$ 的行，总量为 $PN$。\n\n> **注意。** 因子的顺序很重要：$2 \\times 3$ 矩阵 $N$ 与 $3 \\times 1$ 矩阵 $P$ 的乘积 $NP$ 是 $2 \\times 1$ 矩阵，而 $PN$ 没有定义，因为 $P$ 有 $1$ 列，$N$ 有 $2$ 行。",
        ),
        (rng) => {
          const items = rng.int(2, 4);
          const groups = rng.pick([2, 3, 4].filter((g) => g !== items));
          const byColumns = rng.bool();
          const who = rng.pick([
            { en: "customers bought", zh: "位顾客购买", each: "customer", eachZh: "每位顾客", total: "total cost", totalZh: "总花费" },
            { en: "stores sold", zh: "家商店卖出", each: "store", eachZh: "每家商店", total: "total revenue", totalZh: "总收入" },
            { en: "families ordered", zh: "个家庭订购", each: "family", eachZh: "每个家庭", total: "total cost", totalZh: "总花费" },
          ]);
          const nDims = byColumns ? `${groups} \\times ${items}` : `${items} \\times ${groups}`;
          const pDims = byColumns ? `${items} \\times 1` : `1 \\times ${items}`;
          const correct = byColumns ? "NP" : "PN";
          const undefinedBecause = (a: string, b: string): [string, string] => [
            `the first has $${a.split(" \\times ")[1]}$ ${a.split(" \\times ")[1] === "1" ? "column" : "columns"} and the second has $${b.split(" \\times ")[0]}$ ${b.split(" \\times ")[0] === "1" ? "row" : "rows"}`,
            `前者有 $${a.split(" \\times ")[1]}$ 列，后者有 $${b.split(" \\times ")[0]}$ 行`,
          ];
          const tDims = byColumns ? `1 \\times ${items}` : `${items} \\times 1`;
          const swap = byColumns ? undefinedBecause(pDims, nDims) : undefinedBecause(nDims, pDims);
          const trans = byColumns ? undefinedBecause(tDims, nDims) : undefinedBecause(nDims, tDims);
          return reasoned(
            pickChoice(
              rng,
              t(
                `A $${nDims}$ matrix $N$ lists how many of each of $${items}$ items $${groups}$ ${who.en}, with one ${byColumns ? "column" : "row"} for each item. A $${pDims}$ matrix $P$ lists the price of each item. Which product gives each ${who.each}'s ${who.total}?`,
                `一个 $${nDims}$ 矩阵 $N$ 列出了 $${groups}$ ${who.zh} $${items}$ 种商品各自的数量，每种商品占一${byColumns ? "列" : "行"}。一个 $${pDims}$ 矩阵 $P$ 列出了每种商品的单价。哪个乘积给出${who.eachZh}的${who.totalZh}？`,
              ),
              mathText(correct),
              [mathText(byColumns ? "PN" : "NP"), mathText("N + P"), mathText(byColumns ? "P^{T}N" : "NP^{T}")],
              t(
                `**Step 1: the matching dimension.** The items must be the dimension the two factors share: they run along the ${byColumns ? "columns" : "rows"} of $N$.\n\n**Step 2: the product.** ${byColumns ? `$N$ is $${nDims}$ and $P$ is $${pDims}$, so $NP$ is defined and is $${groups} \\times 1$` : `$P$ is $${pDims}$ and $N$ is $${nDims}$, so $PN$ is defined and is $1 \\times ${groups}$`}: one total for each ${who.each}.\n\n**Check.** Each entry of $${correct}$ pairs one ${who.each}'s $${items}$ quantities with the $${items}$ prices, multiplies each pair and adds, which is that ${who.each}'s ${who.total}.`,
                `**第一步：相匹配的一维。** 商品必须是两个因子共有的那一维：它们排在 $N$ 的各${byColumns ? "列" : "行"}。\n\n**第二步：乘积。** ${byColumns ? `$N$ 是 $${nDims}$，$P$ 是 $${pDims}$，所以 $NP$ 有定义，是 $${groups} \\times 1$ 矩阵` : `$P$ 是 $${pDims}$，$N$ 是 $${nDims}$，所以 $PN$ 有定义，是 $1 \\times ${groups}$ 矩阵`}：${who.eachZh}一个总量。\n\n**检验。** $${correct}$ 的每个元素把${who.eachZh}的 $${items}$ 个数量与 $${items}$ 个单价一一配对，相乘再相加，正是${who.eachZh}的${who.totalZh}。`,
              ),
            ),
            [
              because(
                mathText(byColumns ? "PN" : "NP"),
                `$${byColumns ? "PN" : "NP"}$ is not defined: ${swap[0]}.`,
                `$${byColumns ? "PN" : "NP"}$ 没有定义：${swap[1]}。`,
              ),
              because(
                mathText("N + P"),
                `$N + P$ is not defined, since $N$ is $${nDims}$ and $P$ is $${pDims}$; and a sum would not multiply quantities by prices.`,
                `$N + P$ 没有定义，因为 $N$ 是 $${nDims}$，$P$ 是 $${pDims}$；而且相加也不会把数量乘以单价。`,
              ),
              because(
                mathText(byColumns ? "P^{T}N" : "NP^{T}"),
                `$${byColumns ? "P^{T}N" : "NP^{T}"}$ is not defined: $P^{T}$ is $${tDims}$, and ${trans[0]}.`,
                `$${byColumns ? "P^{T}N" : "NP^{T}"}$ 没有定义：$P^{T}$ 是 $${tDims}$，${trans[1]}。`,
              ),
            ],
          );
        },
      ),
    ],
  ),
  intro: t(
    "A store sold $4$ pens and $3$ notebooks, at $\\$2$ and $\\$5$ each. The row $\\begin{bmatrix} 4 & 3 \\end{bmatrix}$ times the column $\\begin{bmatrix} 2 \\\\ 5 \\end{bmatrix}$ is $4 \\cdot 2 + 3 \\cdot 5 = 23$, the store's revenue in dollars.\n\nCheck: the pens bring $\\$8$ and the notebooks $\\$15$, and $8 + 15 = 23$.\n\nIn this lesson we multiply matrices of quantities and prices to find totals, and choose the order of the factors that makes the dimensions match.",
    "一家商店卖出 $4$ 支钢笔和 $3$ 本笔记本，单价分别为 $\\$2$ 和 $\\$5$。行 $\\begin{bmatrix} 4 & 3 \\end{bmatrix}$ 乘以列 $\\begin{bmatrix} 2 \\\\ 5 \\end{bmatrix}$ 得 $4 \\cdot 2 + 3 \\cdot 5 = 23$，即这家商店的收入（美元）。\n\n检验：钢笔收入 $\\$8$，笔记本收入 $\\$15$，$8 + 15 = 23$。\n\n本课我们把数量矩阵与单价矩阵相乘求总量，并选择使阶数相容的因子顺序。",
  ),
};

/** over writes a ÷ b, a whole number, as a fraction equal to its value, or as the value alone when b is 1. */
const over = (a: number, b: number): string => (b === 1 ? `${a}` : `\\frac{${a}}{${b}} = ${a / b}`);

/** cubeParts writes (p·x)³ ± q³ pieces for the sum- and difference-of-cubes topic. */
function cubeParts(p: number, q: number, plus: boolean) {
  const s = plus ? "+" : "-";
  const o = plus ? "-" : "+";
  const px = p === 1 ? "x" : `${p}x`;
  const pp = p * p === 1 ? "" : String(p * p);
  return {
    cubic: `${p ** 3 === 1 ? "" : p ** 3}x^{3} ${s} ${q ** 3}`,
    linear: `${px} ${s} ${q}`,
    quadratic: `${pp}x^{2} ${o} ${p * q === 1 ? "" : p * q}x + ${q * q}`,
    wrongQuadratic: `${pp}x^{2} ${s} ${p * q === 1 ? "" : p * q}x + ${q * q}`,
  };
}

/** simplifyingRationalExpressionsWithSumsAndDifferencesOfCubes cancels factors of sums and differences of cubes. */
export const simplifyingRationalExpressionsWithSumsAndDifferencesOfCubes: TopicDef = {
  ...topic(
    "simplifying-rational-expressions-with-sums-and-differences-of-cubes",
    t("Simplifying Cubic Rational Expressions by Factoring", "通过因式分解化简三次有理式"),
    t(
      "Factor $a^{3} - b^{3} = (a - b)(a^{2} + ab + b^{2})$ and $a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2})$ in a rational expression, then cancel the common factors.",
      "在有理式中用 $a^{3} - b^{3} = (a - b)(a^{2} + ab + b^{2})$ 和 $a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2})$ 分解因式，再约去公因式。",
    ),
    ["factoring-sums-and-differences-of-cubes", "simplifying-rational-expressions-by-factoring"],
    ["A-SSE.A.2", "A-APR.D.6"],
    [
      kp(
        "cubes-over-a-linear-factor",
        t("A sum or difference of cubes over a linear factor", "立方和或立方差除以一次因式"),
        t(
          "A difference of cubes always contains the factor $a - b$, and a sum of cubes always contains $a + b$, so a quotient such as $\\frac{x^{3} - 8}{x - 2}$ simplifies by factoring the numerator: $\\frac{(x - 2)(x^{2} + 2x + 4)}{x - 2} = x^{2} + 2x + 4$ for $x \\ne 2$. Remember the signs: the middle term of the quadratic factor has the opposite sign to the one between the cubes, and the last term is always positive.\n\n> **Watch out.** A difference of cubes is not the cube of a difference: $(x - 2)^{3} = x^{3} - 6x^{2} + 12x - 8$, not $x^{3} - 8$. So $\\frac{x^{3} - 8}{x - 2}$ is $x^{2} + 2x + 4$, not $(x - 2)^{2} = x^{2} - 4x + 4$: at $x = 1$ the quotient is $\\frac{-7}{-1} = 7$, while $(x - 2)^{2}$ is $1$.",
          "立方差总含有因式 $a - b$，立方和总含有因式 $a + b$，所以像 $\\frac{x^{3} - 8}{x - 2}$ 这样的商可以通过分解分子来化简：当 $x \\ne 2$ 时，$\\frac{(x - 2)(x^{2} + 2x + 4)}{x - 2} = x^{2} + 2x + 4$。注意符号：二次因式的中间项与两个立方之间的符号相反，最后一项总是正的。\n\n> **注意。** 立方差不是差的立方：$(x - 2)^{3} = x^{3} - 6x^{2} + 12x - 8$，而不是 $x^{3} - 8$。所以 $\\frac{x^{3} - 8}{x - 2}$ 是 $x^{2} + 2x + 4$，而不是 $(x - 2)^{2} = x^{2} - 4x + 4$：在 $x = 1$ 处，商是 $\\frac{-7}{-1} = 7$，而 $(x - 2)^{2}$ 是 $1$。",
        ),
        (rng) => {
          const p = rng.pick([1, 1, 2, 3]);
          const q = rng.int(1, 5);
          const plus = rng.bool();
          const c = cubeParts(p, q, plus);
          const px = p === 1 ? "x" : `(${p}x)`;
          return expressionProblem({
            prompt: t(
              `Simplify $\\dfrac{${c.cubic}}{${c.linear}}$ for $x \\ne ${Q.of(plus ? -q : q, p).toLatex()}$.`,
              `当 $x \\ne ${Q.of(plus ? -q : q, p).toLatex()}$ 时，化简 $\\dfrac{${c.cubic}}{${c.linear}}$。`,
            ),
            answer: c.quadratic,
            simplified: true,
            wrong: [c.wrongQuadratic, `${p * p === 1 ? "" : p * p}x^{2} + ${q * q}`, `(${c.linear})^{2}`],
            mistakes: [
              say(
                c.wrongQuadratic,
                `The middle term has the wrong sign. In the quadratic factor of a ${plus ? "sum" : "difference"} of cubes the middle term takes the opposite sign to the one between the cubes, so it is $${plus ? "-" : "+"}${p * q === 1 ? "" : p * q}x$.`,
                `中间项的符号错了。立方${plus ? "和" : "差"}的二次因式中，中间项的符号与两个立方之间的符号相反，所以应为 $${plus ? "-" : "+"}${p * q === 1 ? "" : p * q}x$。`,
              ),
              say(
                `${p * p === 1 ? "" : p * p}x^{2} + ${q * q}`,
                `The middle term $${plus ? "-" : "+"}${p * q === 1 ? "" : p * q}x$ is missing. Multiplying $(${c.linear})(${p * p === 1 ? "" : p * p}x^{2} + ${q * q})$ leaves $x^{2}$ and $x$ terms that do not cancel, so it does not give back $${c.cubic}$.`,
                `漏掉了中间项 $${plus ? "-" : "+"}${p * q === 1 ? "" : p * q}x$。把 $(${c.linear})(${p * p === 1 ? "" : p * p}x^{2} + ${q * q})$ 展开，$x^{2}$ 项和 $x$ 项不能抵消，得不回 $${c.cubic}$。`,
              ),
              say(
                `(${c.linear})^{2}`,
                `This treats $${c.cubic}$ as $(${c.linear})^{3}$. A ${plus ? "sum" : "difference"} of cubes is not the cube of a ${plus ? "sum" : "difference"}: $(${c.linear})^{3}$ also has $x^{2}$ and $x$ terms.`,
                `这是把 $${c.cubic}$ 当成了 $(${c.linear})^{3}$。立方${plus ? "和" : "差"}不是${plus ? "和" : "差"}的立方：$(${c.linear})^{3}$ 还含有 $x^{2}$ 项和 $x$ 项。`,
              ),
            ],
            solution: t(
              `**Step 1: factor the numerator.** It is a ${plus ? "sum" : "difference"} of cubes, $${px}^{3} ${plus ? "+" : "-"} ${q}^{3}$, so $${c.cubic} = (${c.linear})(${c.quadratic})$. The middle term of the quadratic factor has the opposite sign to the one between the cubes, and the last term $${q * q}$ is positive.\n\n**Step 2: cancel.** The factor $${c.linear}$ appears in the numerator and the denominator, and it is not zero because $x \\ne ${Q.of(plus ? -q : q, p).toLatex()}$. Cancelling it leaves $${c.quadratic}$.\n\n**Check.** At $x = 0$ the original expression is $${over(plus ? q ** 3 : -(q ** 3), plus ? q : -q)}$, and $${c.quadratic}$ is also $${q * q}$ there.`,
              `**第一步：分解分子。** 分子是立方${plus ? "和" : "差"} $${px}^{3} ${plus ? "+" : "-"} ${q}^{3}$，所以 $${c.cubic} = (${c.linear})(${c.quadratic})$。二次因式的中间项与两个立方之间的符号相反，最后一项 $${q * q}$ 是正的。\n\n**第二步：约分。** 因式 $${c.linear}$ 同时出现在分子和分母中，并且因为 $x \\ne ${Q.of(plus ? -q : q, p).toLatex()}$，它不为零。约去它后剩下 $${c.quadratic}$。\n\n**检验。** 在 $x = 0$ 处，原式等于 $${over(plus ? q ** 3 : -(q ** 3), plus ? q : -q)}$，而 $${c.quadratic}$ 在那里也等于 $${q * q}$。`,
            ),
          });
        },
      ),
      kp(
        "cubes-over-a-difference-of-squares",
        t("A difference of cubes over a difference of squares", "立方差除以平方差"),
        t(
          "When both the numerator and the denominator factor, factor both completely before cancelling. In $\\frac{x^{3} - 27}{x^{2} - 9}$, the numerator is $(x - 3)(x^{2} + 3x + 9)$ and the denominator is $(x - 3)(x + 3)$. Only the common factor $x - 3$ cancels, leaving $\\frac{x^{2} + 3x + 9}{x + 3}$; the quadratic $x^{2} + 3x + 9$ has no real roots, so nothing else cancels.\n\n> **Watch out.** Cancel only whole factors, never terms. In $\\frac{x^{2} + 3x + 9}{x + 3}$ the $3$s are parts of sums, so striking them out to get $\\frac{x^{2} + x + 9}{x}$ or anything like it is wrong: at $x = 1$ the true value is $\\frac{13}{4}$, and $11$ is not.",
          "当分子和分母都能分解时，先把它们完全分解再约分。在 $\\frac{x^{3} - 27}{x^{2} - 9}$ 中，分子是 $(x - 3)(x^{2} + 3x + 9)$，分母是 $(x - 3)(x + 3)$。只有公因式 $x - 3$ 能约去，剩下 $\\frac{x^{2} + 3x + 9}{x + 3}$；二次式 $x^{2} + 3x + 9$ 没有实根，所以不能再约分。\n\n> **注意。** 只能约去整个因式，不能约去项。在 $\\frac{x^{2} + 3x + 9}{x + 3}$ 中，各个 $3$ 都是和的一部分，把它们划掉得到 $\\frac{x^{2} + x + 9}{x}$ 之类的结果是错的：在 $x = 1$ 处真实值是 $\\frac{13}{4}$，而 $11$ 不是。",
        ),
        (rng) => {
          const [p, q] = rng.pick([
            [1, 1],
            [1, 2],
            [1, 3],
            [1, 4],
            [1, 5],
            [1, 6],
            [2, 1],
            [2, 3],
            [2, 5],
            [3, 1],
            [3, 2],
            [3, 4],
            [3, 5],
            [4, 1],
            [4, 3],
            [4, 5],
          ] as const);
          const plus = rng.bool();
          const c = cubeParts(p, q, plus);
          const px = p === 1 ? "x" : `${p}x`;
          const other = `${px} ${plus ? "-" : "+"} ${q}`;
          const square = `${p === 1 ? "" : p * p}x^{2} - ${q * q}`;
          const excluded = Q.of(q, p).toLatex();
          const answer = `\\frac{${c.quadratic}}{${other}}`;
          return expressionProblem({
            prompt: t(
              `Simplify $\\dfrac{${c.cubic}}{${square}}$ for $x \\ne \\pm ${excluded}$.`,
              `当 $x \\ne \\pm ${excluded}$ 时，化简 $\\dfrac{${c.cubic}}{${square}}$。`,
            ),
            answer,
            lowest: true,
            wrong: [`\\frac{${c.wrongQuadratic}}{${other}}`, `\\frac{${c.quadratic}}{${c.linear}}`, c.linear],
            mistakes: [
              say(
                `\\frac{${c.wrongQuadratic}}{${other}}`,
                `The middle term of the quadratic factor has the wrong sign. For a ${plus ? "sum" : "difference"} of cubes it takes the opposite sign to the one between the cubes: $${c.quadratic}$.`,
                `二次因式中间项的符号错了。立方${plus ? "和" : "差"}的中间项与两个立方之间的符号相反：$${c.quadratic}$。`,
              ),
              say(
                `\\frac{${c.quadratic}}{${c.linear}}`,
                `The wrong factor was cancelled from the denominator. The common factor is $${c.linear}$, so it is $${c.linear}$ that disappears and $${other}$ that stays below.`,
                `从分母中约去的因式错了。公因式是 $${c.linear}$，所以消去的是 $${c.linear}$，留在分母的是 $${other}$。`,
              ),
              say(
                c.linear,
                `$${c.quadratic}$ and $${other}$ share no factor, so they do not cancel. The quadratic has no real roots, and only whole common factors cancel.`,
                `$${c.quadratic}$ 与 $${other}$ 没有公因式，所以不能约去。这个二次式没有实根，而只有整个公因式才能约去。`,
              ),
            ],
            solution: t(
              `**Step 1: factor both parts.** The numerator is a ${plus ? "sum" : "difference"} of cubes and the denominator a difference of squares: $$\\dfrac{${c.cubic}}{${square}} = \\dfrac{(${c.linear})(${c.quadratic})}{(${c.linear})(${other})}$$\n\n**Step 2: cancel the common factor.** Only $${c.linear}$ is common, and it is not zero because $x \\ne \\pm ${excluded}$. Cancelling it gives $${answer}$. The quadratic $${c.quadratic}$ has no real roots, so it shares no factor with $${other}$ and the fraction is in lowest terms.\n\n**Check.** At $x = 0$ the original is $${over(plus ? q ** 3 : -(q ** 3), -(q * q))}$, and the result is $${over(q * q, plus ? -q : q)}$ too.`,
              `**第一步：把分子分母都分解。** 分子是立方${plus ? "和" : "差"}，分母是平方差：$$\\dfrac{${c.cubic}}{${square}} = \\dfrac{(${c.linear})(${c.quadratic})}{(${c.linear})(${other})}$$\n\n**第二步：约去公因式。** 只有 $${c.linear}$ 是公因式，并且因为 $x \\ne \\pm ${excluded}$，它不为零。约去它得 $${answer}$。二次式 $${c.quadratic}$ 没有实根，所以它与 $${other}$ 没有公因式，这个分式已是最简。\n\n**检验。** 在 $x = 0$ 处，原式等于 $${over(plus ? q ** 3 : -(q ** 3), -(q * q))}$，结果也等于 $${over(q * q, plus ? -q : q)}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "To simplify $\\frac{x^{3} + 27}{x + 3}$, factor the sum of cubes $x^{3} + 3^{3} = (x + 3)(x^{2} - 3x + 9)$ and cancel $x + 3$, which is allowed for $x \\ne -3$. The result is $x^{2} - 3x + 9$.\n\nCheck: at $x = 1$ the original is $\\frac{28}{4} = 7$, and $1 - 3 + 9 = 7$.\n\nIn this lesson we factor sums and differences of cubes in rational expressions, factor denominators that are differences of squares, and cancel only the factors they share.",
    "要化简 $\\frac{x^{3} + 27}{x + 3}$，把立方和分解为 $x^{3} + 3^{3} = (x + 3)(x^{2} - 3x + 9)$，再约去 $x + 3$（当 $x \\ne -3$ 时可以约去）。结果是 $x^{2} - 3x + 9$。\n\n检验：在 $x = 1$ 处，原式等于 $\\frac{28}{4} = 7$，而 $1 - 3 + 9 = 7$。\n\n本课我们在有理式中分解立方和与立方差，分解作为平方差的分母，并只约去它们共有的因式。",
  ),
};

export /** circleMarks draws the circle x² + y² = r² as its upper and lower halves. */
function circleMarks(r: number): PlaneMark[] {
  const half = (x: number) => Math.sqrt(Math.max(0, r * r - x * x));
  return [
    { kind: "curve", f: half, from: -r, to: r },
    { kind: "curve", f: (x) => -half(x), from: -r, to: r },
  ];
}

const systemsView = { xMin: -8, xMax: 8, yMin: -8, yMax: 8, labelEvery: 2 };

/** circleAndLinesFigure shows x² + y² = 25 with lines that cross it twice, touch it once and miss it. */
const circleAndLinesFigure: Figure = {
  svg: plane(systemsView, [
    ...circleMarks(5),
    { kind: "line", a: [0, 3], b: [1, 3], accent: true },
    { kind: "line", a: [0, 5], b: [1, 5], dashed: true },
    { kind: "line", a: [0, 7], b: [1, 7], dashed: true },
    { kind: "point", at: [-4, 3], accent: true },
    { kind: "point", at: [4, 3], accent: true },
    { kind: "point", at: [0, 5], accent: true },
    { kind: "label", at: [8, 3], text: "y = 3", dir: "sw" },
    { kind: "label", at: [8, 5], text: "y = 5", dir: "nw" },
    { kind: "label", at: [8, 7], text: "y = 7", dir: "nw" },
  ]),
  alt: t(
    "The circle x² + y² = 25 with three horizontal lines: y = 3 crosses it at (−4, 3) and (4, 3), y = 5 touches it at (0, 5), and y = 7 passes above it.",
    "圆 x² + y² = 25 与三条水平线：y = 3 与它交于 (−4, 3) 和 (4, 3)，y = 5 在 (0, 5) 处与它相切，y = 7 从它上方经过。",
  ),
};

/** parabolaAndLinesFigure shows y = (x − 1)² − 3 with lines that cross it twice, touch it once and miss it. */
const parabolaAndLinesFigure: Figure = {
  svg: plane(systemsView, [
    { kind: "curve", f: (x) => (x - 1) ** 2 - 3 },
    { kind: "line", a: [0, 1], b: [1, 1], accent: true },
    { kind: "line", a: [0, -3], b: [1, -3], dashed: true },
    { kind: "line", a: [0, -5], b: [1, -5], dashed: true },
    { kind: "point", at: [-1, 1], accent: true },
    { kind: "point", at: [3, 1], accent: true },
    { kind: "point", at: [1, -3], accent: true },
    { kind: "label", at: [8, 1], text: "y = 1", dir: "nw" },
    { kind: "label", at: [8, -3], text: "y = −3", dir: "nw" },
    { kind: "label", at: [8, -5], text: "y = −5", dir: "sw" },
  ]),
  alt: t(
    "The upward parabola y = (x − 1)² − 3 with vertex (1, −3) and three horizontal lines: y = 1 crosses it at (−1, 1) and (3, 1), y = −3 touches it at the vertex, and y = −5 passes below it.",
    "开口向上的抛物线 y = (x − 1)² − 3，顶点为 (1, −3)，以及三条水平线：y = 1 与它交于 (−1, 1) 和 (3, 1)，y = −3 在顶点处与它相切，y = −5 从它下方经过。",
  ),
};

/** checkingPointFigure shows x² + y² = 25 and y = x + 1 meeting at (3, 4) and (−4, −3), with (4, 3) on the circle only. */
const checkingPointFigure: Figure = {
  svg: plane(systemsView, [
    ...circleMarks(5),
    { kind: "line", a: [0, 1], b: [1, 2], accent: true },
    { kind: "point", at: [3, 4], accent: true, label: "(3, 4)", dir: "w" },
    { kind: "point", at: [-4, -3], accent: true, label: "(−4, −3)", dir: "w" },
    { kind: "point", at: [4, 3], open: true, label: "(4, 3)", dir: "e" },
  ]),
  alt: t(
    "The circle x² + y² = 25 and the line y = x + 1, which meet at (3, 4) and (−4, −3); the point (4, 3) lies on the circle but not on the line.",
    "圆 x² + y² = 25 与直线 y = x + 1 交于 (3, 4) 和 (−4, −3)；点 (4, 3) 在圆上，但不在直线上。",
  ),
};

/** vertexForm writes a(x − h)² + v in LaTeX, leaving out a unit coefficient and zero terms. */
function vertexForm(a: number, h: number, v: number): string {
  const sq = h === 0 ? "x^{2}" : `(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})^{2}`;
  const coef = a === 1 ? "" : a === -1 ? "-" : String(a);
  return `${coef}${sq}${v === 0 ? "" : ` ${v < 0 ? "-" : "+"} ${Math.abs(v)}`}`;
}

/** lineAt writes m · x + b with the number x substituted, for checking a point on y = mx + b. */
const lineAt = (m: number, b: number, x: number) =>
  `${m === 1 ? paren(x) : m === -1 ? `-${paren(x)}` : `${m} \\cdot ${paren(x)}`}${b === 0 ? "" : ` ${b < 0 ? "-" : "+"} ${Math.abs(b)}`}`;

/** plain writes a LaTeX expression for alt text: superscript squares, true minus signs and no braces. */
const plain = (latex: string) =>
  latex
    .replace(/\^\{2\}/g, "²")
    .replace(/-/g, "−")
    .replace(/[{}]/g, "");

/** parabolaCheckFigure shows y = x² − 3 and y = x − 1 meeting at (2, 1) and (−1, −2), with (−2, 1) on the parabola only. */
const parabolaCheckFigure: Figure = {
  svg: plane(systemsView, [
    { kind: "curve", f: (x) => x * x - 3 },
    { kind: "line", a: [0, -1], b: [1, 0], accent: true },
    { kind: "point", at: [2, 1], accent: true, label: "(2, 1)", dir: "e" },
    { kind: "point", at: [-1, -2], accent: true, label: "(−1, −2)", dir: "w" },
    { kind: "point", at: [-2, 1], open: true, label: "(−2, 1)", dir: "w" },
  ]),
  alt: t(
    "The parabola y = x² − 3 and the line y = x − 1, which meet at (2, 1) and (−1, −2); the point (−2, 1) lies on the parabola but not on the line.",
    "抛物线 y = x² − 3 与直线 y = x − 1 交于 (2, 1) 和 (−1, −2)；点 (−2, 1) 在抛物线上，但不在直线上。",
  ),
};

/** factorAt writes the factor x − r of a polynomial with root r, as x alone when r is 0. */
const factorAt = (r: number) => (r === 0 ? "x" : `(${linear(1, -r)})`);

/** solvingSystemsOfNonlinearEquationsUsingGraphs reads, counts and checks the solutions of a system as the points where its graphs meet. */
const solvingSystemsOfNonlinearEquationsUsingGraphs: TopicDef = {
  ...topic(
    "solving-systems-of-nonlinear-equations-using-graphs",
    t("Solving Systems of Nonlinear Equations Using Graphs", "用图象解非线性方程组"),
    t(
      "Treat the solutions of a system as the points where the graphs of its equations meet: read them from a graph, count them by picturing a parabola together with a horizontal line, and check a point by testing it in both equations.",
      "把方程组的解看作各方程图象的交点：从图象上读出解，通过想象抛物线与水平线的位置来数出解的个数，并把一个点代入两个方程来检验它是否为解。",
    ),
    ["solving-systems-of-nonlinear-equations"],
    ["A-REI.C.7", "A-REI.D.11"],
    [
      {
        ...kp(
          "reading-solutions-from-a-graph",
          t("Reading the solutions from a graph", "从图象读出解"),
          t(
            "A point lies on a graph exactly when its coordinates make that equation true. A solution of a system makes every equation true at once, so it lies on every graph: once the graphs are drawn, the solutions are the points where they cross. Read the coordinates of each crossing point from the grid, then substitute them into both equations to confirm that the reading is exact. For example, $y = x^{2}$ and $y = x + 2$ cross at $(2, 4)$, and indeed $2^{2} = 4$ and $2 + 2 = 4$.\n\n> **Watch out.** Write a point as ($x$, $y$), across first and then up, not the other way round. The vertex of the parabola is not a solution unless the line passes through it, and when the question asks for one crossing, make sure you pick the one it describes.",
            "一个点在图象上，当且仅当它的坐标使这个方程成立。方程组的解要同时使每个方程成立，所以它在每个图象上：画出图象后，解就是图象的交点。从网格上读出每个交点的坐标，再代入两个方程，确认读数准确。例如 $y = x^{2}$ 与 $y = x + 2$ 交于 $(2, 4)$，确实 $2^{2} = 4$，$2 + 2 = 4$。\n\n> **注意。** 点要写成 ($x$, $y$)，先横后纵，不要颠倒。抛物线的顶点不是解，除非直线恰好经过它；题目只问其中一个交点时，要选出它所描述的那一个。",
          ),
          (rng) => {
            const a = rng.pick([1, -1]);
            const h = rng.int(-2, 2);
            const v = a > 0 ? rng.int(-6, -1) : rng.int(1, 6);
            const f = (x: number) => a * (x - h) ** 2 + v;
            const [x1, x2] = rng
              .sample([-3, -2, -1, 1, 2, 3], 2)
              .map((d) => h + d)
              .sort((p, q) => p - q) as [number, number];
            const m = a * (x1 + x2 - 2 * h);
            const b = f(x1) - m * x1;
            const parabola = vertexForm(a, h, v);
            const line = linear(m, b);
            return {
              ...pointProblem({
                prompt: t(
                  `The graphs of the equations of the system $y = ${parabola}$, $y = ${line}$ are shown. Which solution has the greater $x$-coordinate?`,
                  `图中是方程组 $y = ${parabola}$，$y = ${line}$ 中两个方程的图象。哪个解的 $x$ 坐标较大？`,
                ),
                answer: [x2, f(x2)],
                wrong: [
                  [x1, f(x1)],
                  [f(x2), x2],
                  [h, v],
                ],
                solution: t(
                  `**Step 1: read the crossings.** The solutions are the points on both graphs, where the parabola and the line cross. Reading across and then up, they cross at $(${x1}, ${f(x1)})$ and $(${x2}, ${f(x2)})$.\n\n**Step 2: compare the $x$-coordinates.** $${x2} > ${x1}$, so the solution with the greater $x$-coordinate is $(${x2}, ${f(x2)})$.\n\n**Check.** Substitute $x = ${x2}$ into both equations: the parabola gives $${vertexForm(a, h, v).replace(/x/g, paren(x2))} = ${f(x2)}$ and the line gives $${lineAt(m, b, x2)} = ${f(x2)}$. Both give $y = ${f(x2)}$, so the reading is exact.`,
                  `**第一步：读出交点。** 方程组的解是同时在两个图象上的点，也就是抛物线与直线的交点。先横后纵读出坐标，它们交于 $(${x1}, ${f(x1)})$ 和 $(${x2}, ${f(x2)})$。\n\n**第二步：比较 $x$ 坐标。** $${x2} > ${x1}$，所以 $x$ 坐标较大的解是 $(${x2}, ${f(x2)})$。\n\n**检验。** 把 $x = ${x2}$ 代入两个方程：抛物线给出 $${vertexForm(a, h, v).replace(/x/g, paren(x2))} = ${f(x2)}$，直线给出 $${lineAt(m, b, x2)} = ${f(x2)}$。两者都得 $y = ${f(x2)}$，所以读数准确。`,
                ),
              }),
              figure: {
                svg: plane(systemsView, [
                  { kind: "curve", f },
                  { kind: "line", a: [0, b], b: [1, m + b], accent: true },
                ]),
                alt: t(
                  `The parabola y = ${plain(parabola)} and the line y = ${plain(line)} drawn on the same grid.`,
                  `在同一网格中画出的抛物线 y = ${plain(parabola)} 与直线 y = ${plain(line)}。`,
                ),
              },
            };
          },
        ),
        figure: algebraDrawings["solving-systems-of-nonlinear-equations-using-graphs#reading-solutions-from-a-graph"],
      },
      kp(
        "a-parabola-and-a-horizontal-line",
        t("A parabola and a horizontal line", "抛物线与水平线"),
        t(
          "The graph of $y = a(x - h)^{2} + v$ is a parabola with vertex $(h, v)$. A square is never negative, so when $a > 0$ the term $a(x - h)^{2}$ only adds: the parabola opens upward and $v$ is its lowest $y$-value. When $a < 0$ it opens downward and $v$ is its highest. A horizontal line $y = k$ on the open side of the vertex crosses the parabola twice, the line $y = v$ touches it once at the vertex, and a line beyond the vertex misses it. For example, $y = (x - 1)^{2} + 2$ has lowest value $2$, so $y = 5$ meets it twice and $y = 0$ never.\n\n> **Watch out.** Decide the side from the sign of $a$ before comparing $k$ with $v$: for a downward parabola, a line above the vertex misses it. A parabola and a line meet at most twice, so $3$ is never the answer, and a line through the vertex gives one solution, not none.",
          "$y = a(x - h)^{2} + v$ 的图象是顶点为 $(h, v)$ 的抛物线。平方永远不是负数，所以 $a > 0$ 时，$a(x - h)^{2}$ 这一项只会往上加：抛物线开口向上，$v$ 是最小的 $y$ 值。$a < 0$ 时开口向下，$v$ 是最大的 $y$ 值。位于抛物线开口一侧的水平线 $y = k$ 与它交于两点，直线 $y = v$ 在顶点处与它切于一点，越过顶点另一侧的直线与它不相交。例如 $y = (x - 1)^{2} + 2$ 的最小值是 $2$，所以 $y = 5$ 与它交于两点，$y = 0$ 与它不相交。\n\n> **注意。** 先由 $a$ 的符号判断开口方向，再比较 $k$ 和 $v$：开口向下的抛物线，顶点上方的直线与它不相交。抛物线与直线至多交于两点，所以答案不可能是 $3$；经过顶点的直线给出一个解，不是无解。",
        ),
        (rng) => {
          const a = rng.pick([1, 2, 3, -1, -2, -3]);
          const h = rng.int(-5, 5);
          const v = rng.int(-6, 6);
          const kind = rng.int(0, 2);
          const up = a > 0;
          const k = kind === 1 ? v : (kind === 0) === up ? v + rng.int(1, 6) : v - rng.int(1, 6);
          const answer = kind === 0 ? 2 : kind === 1 ? 1 : 0;
          const sq = h === 0 ? "x^{2}" : `(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})^{2}`;
          const coef = a === 1 ? "" : a === -1 ? "-" : String(a);
          const rhs = `${coef}${sq}${v === 0 ? "" : ` ${v < 0 ? "-" : "+"} ${Math.abs(v)}`}`;
          return numberProblem({
            prompt: t(
              `How many real solutions does the system $y = ${rhs}$, $y = ${k}$ have?`,
              `方程组 $y = ${rhs}$，$y = ${k}$ 有多少个实数解？`,
            ),
            answer,
            form: "integer",
            wrong: [0, 1, 2, 3].filter((w) => w !== answer),
            solution: t(
              `**Step 1: the vertex and the direction.** The vertex is $(${h}, ${v})$, and $a = ${a}$ is ${up ? "positive" : "negative"}, so the parabola opens ${up ? "upward" : "downward"} and its ${up ? "least" : "greatest"} $y$-value is $${v}$.\n\n**Step 2: place the line.** The line $y = ${k}$ ${kind === 0 ? `is ${up ? "above" : "below"} the vertex, on the open side, so it crosses the parabola twice` : kind === 1 ? "passes through the vertex, so it touches the parabola once" : `is ${up ? "below" : "above"} the vertex, where the parabola never reaches, so it misses it`}: ${answer === 1 ? "$1$ solution" : `$${answer}$ solutions`}.\n\n**Check.** Setting the two expressions for $y$ equal gives $${coef}${sq} = ${k} - ${paren(v)}$, so $${sq} = ${Q.of(k - v, a).toLatex()}$, which has ${kind === 0 ? "two solutions because the right side is positive" : kind === 1 ? `one solution, $x = ${h}$, because the right side is $0$` : "no solutions because a square cannot be negative"}.`,
              `**第一步：顶点和开口方向。** 顶点是 $(${h}, ${v})$，$a = ${a}$ 是${up ? "正数" : "负数"}，所以抛物线开口向${up ? "上" : "下"}，最${up ? "小" : "大"}的 $y$ 值是 $${v}$。\n\n**第二步：确定直线的位置。** 直线 $y = ${k}$ ${kind === 0 ? `在顶点${up ? "上方" : "下方"}，位于开口一侧，所以与抛物线交于两点` : kind === 1 ? "经过顶点，所以与抛物线切于一点" : `在顶点${up ? "下方" : "上方"}，抛物线到不了那里，所以与它不相交`}：共 $${answer}$ 个解。\n\n**检验。** 令两个 $y$ 的表达式相等，得 $${coef}${sq} = ${k} - ${paren(v)}$，所以 $${sq} = ${Q.of(k - v, a).toLatex()}$；${kind === 0 ? "右边是正数，所以有两个解" : kind === 1 ? `右边是 $0$，所以只有一个解 $x = ${h}$` : "平方不可能是负数，所以无解"}。`,
            ),
          });
        },
        parabolaAndLinesFigure,
      ),
      kp(
        "checking-an-intersection-point",
        t("Checking an intersection point", "检验交点"),
        t(
          "A solution of a system must make both equations true at once, so a point that looks like an intersection on a graph is a solution only if its coordinates satisfy both equations exactly. To decide which listed point solves the system $y = x^{2} - 3$, $y = x - 1$, substitute each into both: $(2, 1)$ gives $2^{2} - 3 = 1$ and $2 - 1 = 1$, so it is a solution, while $(-2, 1)$ lies on the parabola but the line gives $-2 - 1 = -3$ there.\n\n> **Watch out.** A point that fits one equation is on one graph only; test it in the other equation too. Substitute the first coordinate for $x$ and the second for $y$, since a point with its coordinates swapped is usually a different point.",
          "方程组的解必须同时使两个方程成立，所以图象上看起来像交点的点，只有当它的坐标恰好满足两个方程时才是解。要判断所列哪个点是方程组 $y = x^{2} - 3$，$y = x - 1$ 的解，把每个点代入两个方程：$(2, 1)$ 给出 $2^{2} - 3 = 1$ 和 $2 - 1 = 1$，所以它是解；而 $(-2, 1)$ 在抛物线上，但直线在该处给出 $-2 - 1 = -3$。\n\n> **注意。** 只满足一个方程的点只在一个图象上，还要代入另一个方程检验。第一个坐标代替 $x$，第二个坐标代替 $y$；把坐标对调，通常就是另一个点了。",
        ),
        (rng) => {
          const c = rng.int(-4, 3);
          const [r1, r2] = rng.sample([-3, -2, -1, 0, 1, 2, 3], 2) as [number, number];
          const m = r1 + r2;
          const b = c - r1 * r2;
          const onParabola = (x: number) => x * x + c;
          const onLine = (x: number) => m * x + b;
          const x0 = rng.pick([r1, r2]);
          const y0 = onParabola(x0);
          const others = [-3, -2, -1, 0, 1, 2, 3].filter((x) => x !== r1 && x !== r2);
          const [x3, x4] = rng.sample(others, 2) as [number, number];
          const pt = (x: number, y: number) => mathText(`(${x}, ${y})`);
          const swapped = onParabola(y0) === x0 && onLine(y0) === x0 ? [] : [pt(y0, x0)];
          const parabola = poly([1, "x^{2}"], [c, ""]);
          const line = linear(m, b);
          return pickChoice(
            rng,
            t(
              `Which point is a solution of the system $y = ${parabola}$, $y = ${line}$?`,
              `哪个点是方程组 $y = ${parabola}$，$y = ${line}$ 的解？`,
            ),
            pt(x0, y0),
            [pt(x3, onParabola(x3)), pt(x4, onLine(x4)), ...swapped],
            t(
              `**Step 1: test the point in both equations.** Substitute $(${x0}, ${y0})$: the parabola gives $${paren(x0)}^{2}${c === 0 ? "" : ` ${c < 0 ? "-" : "+"} ${Math.abs(c)}`} = ${y0}$ and the line gives $${lineAt(m, b, x0)} = ${y0}$. Both equal the $y$-coordinate, so it lies on both graphs and solves the system.\n\n**Step 2: rule out the others.** The point $(${x3}, ${onParabola(x3)})$ lies on the parabola, but the line gives $${onLine(x3)}$ at $x = ${x3}$; the point $(${x4}, ${onLine(x4)})$ lies on the line, but the parabola gives $${onParabola(x4)}$ at $x = ${x4}$.\n\n**Check.** The graphs meet where $${parabola} = ${line}$, that is $${poly([1, "x^{2}"], [-m, "x"], [r1 * r2, ""])} = 0$, or $${factorAt(r1)}${factorAt(r2)} = 0$. So the solutions have $x = ${r1}$ or $x = ${r2}$, and $x = ${x0}$ is one of them.`,
              `**第一步：把点代入两个方程。** 代入 $(${x0}, ${y0})$：抛物线给出 $${paren(x0)}^{2}${c === 0 ? "" : ` ${c < 0 ? "-" : "+"} ${Math.abs(c)}`} = ${y0}$，直线给出 $${lineAt(m, b, x0)} = ${y0}$。两者都等于纵坐标，所以它在两个图象上，是方程组的解。\n\n**第二步：排除其他点。** 点 $(${x3}, ${onParabola(x3)})$ 在抛物线上，但直线在 $x = ${x3}$ 处给出 $${onLine(x3)}$；点 $(${x4}, ${onLine(x4)})$ 在直线上，但抛物线在 $x = ${x4}$ 处给出 $${onParabola(x4)}$。\n\n**检验。** 两个图象在 $${parabola} = ${line}$ 处相交，即 $${poly([1, "x^{2}"], [-m, "x"], [r1 * r2, ""])} = 0$，也就是 $${factorAt(r1)}${factorAt(r2)} = 0$。所以解的 $x$ 是 $${r1}$ 或 $${r2}$，而 $x = ${x0}$ 正是其中之一。`,
            ),
          );
        },
        parabolaCheckFigure,
      ),
    ],
  ),
  intro: t(
    "Each equation of a system has a graph, the set of all points whose coordinates make that equation true. A solution of the system must make every equation true at once, so it is a point on every graph: the solutions are exactly the points where the graphs meet. This turns a system you might not know how to solve by algebra into a picture. You can read the solutions off a graph, count them by seeing how a line sits against a parabola, and confirm a point by substituting it into both equations, since a graph read by eye can be off by a little.",
    "方程组的每个方程都有一个图象，即坐标使这个方程成立的所有点。方程组的解必须同时使每个方程成立，所以它是每个图象上的点：解恰好就是图象的交点。这样，一个也许不会用代数方法解的方程组就变成了一幅图。我们可以从图象上读出解，看直线相对抛物线的位置来数出解的个数，再把点代入两个方程来确认，因为用眼睛读图可能会有一点偏差。",
  ),
};

/** systemsWithACircleAndALine counts and checks the solutions of a system of a circle and a line. */
const systemsWithACircleAndALine: TopicDef = {
  ...topic(
    "systems-with-a-circle-and-a-line",
    t("Systems With a Circle and a Line", "圆与直线组成的方程组"),
    t(
      "Count the solutions of a system of a circle centered at the origin and a line by picturing where the line meets the circle, and check a point by testing it in both equations.",
      "通过想象直线与以原点为圆心的圆的位置关系来数出方程组的解的个数，并把一个点代入两个方程来检验它是否为解。",
    ),
    ["solving-systems-of-nonlinear-equations-using-graphs", "equations-of-circles"],
    ["A-REI.C.7"],
    [
      kp(
        "a-circle-and-a-line",
        t("A circle and a horizontal or vertical line", "圆与水平线或竖直线"),
        t(
          "Each solution of a system is a point on both graphs, so the number of solutions is the number of points where the graphs cross or touch. The circle $x^{2} + y^{2} = r^{2}$ reaches from $-r$ to $r$ in each direction. A horizontal line $y = k$ cuts it twice when $|k| < r$, touches it once when $|k| = r$, and misses it when $|k| > r$; a vertical line $x = k$ behaves the same way.\n\n> **Watch out.** Compare $|k|$ with the radius $r$, not with $r^{2}$. For $x^{2} + y^{2} = 16$ and $y = 5$, the radius is $4$, so the line misses the circle even though $5 < 16$: substituting gives $x^{2} = 16 - 25 = -9$, which has no real solution.",
          "方程组的每个解都是两个图象上共同的点，所以解的个数就是图象相交或相切的点的个数。圆 $x^{2} + y^{2} = r^{2}$ 在每个方向上都从 $-r$ 延伸到 $r$。水平线 $y = k$ 在 $|k| < r$ 时与它交于两点，$|k| = r$ 时与它切于一点，$|k| > r$ 时与它不相交；竖直线 $x = k$ 的情况相同。\n\n> **注意。** 要把 $|k|$ 与半径 $r$ 比较，而不是与 $r^{2}$ 比较。对于 $x^{2} + y^{2} = 16$ 和 $y = 5$，半径是 $4$，所以尽管 $5 < 16$，直线仍与圆不相交：代入得 $x^{2} = 16 - 25 = -9$，没有实数解。",
        ),
        (rng) => {
          const r = rng.int(2, 9);
          const kind = rng.int(0, 2);
          const k = rng.sign() * (kind === 0 ? rng.int(0, r - 1) : kind === 1 ? r : rng.int(r + 1, r + 6));
          const answer = kind === 0 ? 2 : kind === 1 ? 1 : 0;
          const v = rng.pick(["x", "y"]);
          const u = v === "x" ? "y" : "x";
          const d = r * r - k * k;
          const rel = kind === 0 ? "<" : kind === 1 ? "=" : ">";
          const root = Number.isInteger(Math.sqrt(d)) ? String(Math.sqrt(d)) : `\\sqrt{${d}}`;
          const at = (w: string) => (v === "x" ? `(${k}, ${w})` : `(${w}, ${k})`);
          const reach = kind === 0 ? "crosses the circle twice" : kind === 1 ? "touches the circle once" : "misses the circle";
          const reachZh = kind === 0 ? "与圆交于两点" : kind === 1 ? "与圆切于一点" : "与圆不相交";
          return numberProblem({
            prompt: t(
              `How many real solutions does the system $x^{2} + y^{2} = ${r * r}$, $${v} = ${k}$ have?`,
              `方程组 $x^{2} + y^{2} = ${r * r}$，$${v} = ${k}$ 有多少个实数解？`,
            ),
            answer,
            form: "integer",
            wrong: [0, 1, 2, 4],
            mistakes: [
              why(
                0,
                `No solutions would need the line to pass outside the circle, with $|${k}| > ${r}$. Here $|${k}| ${rel} ${r}$, so the line ${reach}.`,
                `无解要求直线在圆外，即 $|${k}| > ${r}$。这里 $|${k}| ${rel} ${r}$，所以这条直线${reachZh}。`,
              ),
              why(
                1,
                `Exactly one solution means the line just touches the circle, which needs $|${k}| = ${r}$. Here $|${k}| ${rel} ${r}$${kind === 0 ? `: substituting gives $${u}^{2} = ${d}$, which has two roots, $${u} = \\pm ${root}$` : ""}.`,
                `恰好一个解意味着直线与圆相切，这要求 $|${k}| = ${r}$。这里 $|${k}| ${rel} ${r}$${kind === 0 ? `：代入得 $${u}^{2} = ${d}$，它有两个根 $${u} = \\pm ${root}$` : ""}。`,
              ),
              why(
                2,
                `Two solutions need $|${k}| < ${r}$, so that the line cuts through the circle. Here substituting gives $${u}^{2} = ${d}$, which ${kind === 1 ? `has the single root $${u} = 0$: the line only touches the circle` : "has no real roots because a square cannot be negative"}.`,
                `两个解要求 $|${k}| < ${r}$，使直线穿过圆。这里代入得 $${u}^{2} = ${d}$，${kind === 1 ? `它只有一个根 $${u} = 0$：直线只与圆相切` : "平方不可能是负数，所以它没有实根"}。`,
              ),
              why(
                4,
                "A line meets a circle in at most $2$ points: substituting the line into the circle leaves a quadratic equation in one variable, which has at most $2$ roots.",
                "直线与圆最多有 $2$ 个公共点：把直线代入圆的方程，得到一个一元二次方程，它最多有 $2$ 个根。",
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: compare the line with the radius.** The circle $x^{2} + y^{2} = ${r * r}$ has radius $${r}$. The line $${v} = ${k}$ lies $|${k}| = ${Math.abs(k)}$ from the center, and $${Math.abs(k)} ${rel} ${r}$, so the line ${reach}.\n\n**Step 2: count.** Each crossing or touching point is one solution, so there ${answer === 1 ? "is $1$ solution" : `are $${answer}$ solutions`}.\n\n**Check.** Substitute $${v} = ${k}$ into the circle: $${u}^{2} = ${r * r} - ${k * k} = ${d}$. ${kind === 0 ? `This gives $${u} = \\pm ${root}$, the two points $${at(root)}$ and $${at(`-${root}`)}$.` : kind === 1 ? `This gives only $${u} = 0$, the single point $${at("0")}$.` : "A square cannot be negative, so there is no real solution."}`,
              `**第一步：把直线与半径比较。** 圆 $x^{2} + y^{2} = ${r * r}$ 的半径为 $${r}$。直线 $${v} = ${k}$ 到圆心的距离是 $|${k}| = ${Math.abs(k)}$，而 $${Math.abs(k)} ${rel} ${r}$，所以这条直线${reachZh}。\n\n**第二步：计数。** 每个交点或切点都是一个解，所以有 $${answer}$ 个解。\n\n**检验。** 把 $${v} = ${k}$ 代入圆的方程：$${u}^{2} = ${r * r} - ${k * k} = ${d}$。${kind === 0 ? `由此 $${u} = \\pm ${root}$，即两个点 $${at(root)}$ 和 $${at(`-${root}`)}$。` : kind === 1 ? `由此只有 $${u} = 0$，即一个点 $${at("0")}$。` : "平方不可能是负数，所以没有实数解。"}`,
            ),
          });
        },
        circleAndLinesFigure,
      ),
      kp(
        "checking-a-point-on-a-circle-and-a-line",
        t("Checking a point on a circle and a line", "检验圆与直线的交点"),
        t(
          "A point that looks like an intersection on a graph is a solution only if its coordinates satisfy both equations exactly. To decide which listed point solves the system $x^{2} + y^{2} = 25$, $y = x + 1$, substitute each into both: $(3, 4)$ gives $9 + 16 = 25$ and $4 = 3 + 1$, so it is a solution, while $(4, 3)$ lies on the circle but not on the line.\n\n> **Watch out.** Passing one test is not enough. The point $(0, 1)$ satisfies $y = x + 1$, but $0^{2} + 1^{2} = 1 \\ne 25$, so it is off the circle and not a solution; test every point in both equations.",
          "图象上看起来像交点的点，只有当它的坐标恰好满足两个方程时才是解。要判断所列哪个点是方程组 $x^{2} + y^{2} = 25$，$y = x + 1$ 的解，把每个点代入两个方程：$(3, 4)$ 给出 $9 + 16 = 25$ 和 $4 = 3 + 1$，所以它是解；而 $(4, 3)$ 在圆上却不在直线上。\n\n> **注意。** 只满足一个方程是不够的。点 $(0, 1)$ 满足 $y = x + 1$，但 $0^{2} + 1^{2} = 1 \\ne 25$，所以它不在圆上，不是解；每个点都要代入两个方程检验。",
        ),
        (rng) => {
          const [p, q, c] = rng.pick([
            [3, 4, 5],
            [5, 12, 13],
            [6, 8, 10],
          ] as const);
          const pts: [number, number][] = [];
          for (const [x, y] of [
            [p, q],
            [q, p],
          ] as const)
            for (const sx of [1, -1]) for (const sy of [1, -1]) pts.push([sx * x, sy * y]);
          // Pairs of lattice points joined by a line with an integer slope and intercept, not through the center.
          const pairs = pts.flatMap((A) =>
            pts
              .filter(([x, y]) => x !== A[0] && !(x === -A[0] && y === -A[1]))
              .filter(([x, y]) => (y - A[1]) % (x - A[0]) === 0 && (A[1] * x - y * A[0]) % (x - A[0]) === 0)
              .map((B) => [A, B] as const),
          );
          const [P1, P2] = rng.pick(pairs);
          const m = Q.of(P2[1] - P1[1], P2[0] - P1[0]);
          const b = Q.of(P1[1]).sub(m.mul(Q.of(P1[0])));
          const onLine = ([x, y]: [number, number]) => Q.of(y).eq(m.mul(Q.of(x)).add(b));
          const mx = m.eq(Q.of(1)) ? "x" : m.eq(Q.of(-1)) ? "-x" : `${m.toLatex()}x`;
          const line =
            m.sign() === 0
              ? `y = ${b.toLatex()}`
              : b.sign() === 0
                ? `y = ${mx}`
                : `y = ${mx} ${b.sign() < 0 ? "-" : "+"} ${b.abs().toLatex()}`;
          const [x0, y0] = rng.bool() ? P1 : P2;
          const offCircle: [number, number] = [2 * P2[0] - P1[0], 2 * P2[1] - P1[1]];
          const wrongPts = [
            ...rng.sample(
              pts.filter((pt) => !onLine(pt)),
              2,
            ),
            offCircle,
          ];
          const pt = ([x, y]: readonly [number, number]) => mathText(`(${x}, ${y})`);
          const lineAt = (x: number) => m.mul(Q.of(x)).add(b).toLatex();
          const reasons = wrongPts.map(([x, y]) =>
            onLine([x, y])
              ? because(
                  pt([x, y]),
                  `This point is on the line, but $${paren(x)}^{2} + ${paren(y)}^{2} = ${x * x + y * y} \\ne ${c * c}$, so it is off the circle.`,
                  `这个点在直线上，但 $${paren(x)}^{2} + ${paren(y)}^{2} = ${x * x + y * y} \\ne ${c * c}$，所以它不在圆上。`,
                )
              : because(
                  pt([x, y]),
                  `This point is on the circle, but at $x = ${x}$ the line $${line}$ gives $y = ${lineAt(x)}$, not $${y}$, so it is off the line.`,
                  `这个点在圆上，但在 $x = ${x}$ 处直线 $${line}$ 给出 $y = ${lineAt(x)}$，而不是 $${y}$，所以它不在直线上。`,
                ),
          );
          return reasoned(
            pickChoice(
              rng,
              t(
                `Which point is a solution of the system $x^{2} + y^{2} = ${c * c}$, $${line}$?`,
                `哪个点是方程组 $x^{2} + y^{2} = ${c * c}$，$${line}$ 的解？`,
              ),
              pt([x0, y0]),
              wrongPts.map(pt),
              t(
                `**Step 1: test the circle.** Substitute $(${x0}, ${y0})$ into $x^{2} + y^{2} = ${c * c}$: $${paren(x0)}^{2} + ${paren(y0)}^{2} = ${x0 * x0} + ${y0 * y0} = ${c * c}$, so the point is on the circle.\n\n**Step 2: test the line.** At $x = ${x0}$ the line $${line}$ gives $y = ${lineAt(x0)}$, which is the point's $y$-coordinate, so it is on the line too. On both graphs, it solves the system.\n\n**Check.** Each other point fails one equation: ${wrongPts.map(([x, y]) => (onLine([x, y]) ? `$(${x}, ${y})$ is on the line but gives $${x * x + y * y}$ in the circle` : `$(${x}, ${y})$ is on the circle but the line gives $y = ${lineAt(x)}$ at $x = ${x}$`)).join("; ")}.`,
                `**第一步：检验圆。** 把 $(${x0}, ${y0})$ 代入 $x^{2} + y^{2} = ${c * c}$：$${paren(x0)}^{2} + ${paren(y0)}^{2} = ${x0 * x0} + ${y0 * y0} = ${c * c}$，所以这个点在圆上。\n\n**第二步：检验直线。** 在 $x = ${x0}$ 处，直线 $${line}$ 给出 $y = ${lineAt(x0)}$，正是这个点的纵坐标，所以它也在直线上。它在两个图象上，是方程组的解。\n\n**检验。** 其他每个点都不满足其中一个方程：${wrongPts.map(([x, y]) => (onLine([x, y]) ? `$(${x}, ${y})$ 在直线上，但代入圆的方程得 $${x * x + y * y}$` : `$(${x}, ${y})$ 在圆上，但直线在 $x = ${x}$ 处给出 $y = ${lineAt(x)}$`)).join("；")}。`,
              ),
            ),
            reasons,
          );
        },
        checkingPointFigure,
      ),
    ],
  ),
  intro: t(
    "To solve $x^{2} + y^{2} = 25$, $y = 3$, substitute the line into the circle: $x^{2} + 9 = 25$, so $x^{2} = 16$ and $x = \\pm 4$. The line $y = 3$ is $3$ from the center, less than the radius $5$, so it crosses the circle at the two points $(-4, 3)$ and $(4, 3)$.\n\nCheck: $(4, 3)$ gives $16 + 9 = 25$ and $y = 3$, so it lies on both graphs.\n\nIn this lesson we count the solutions of a system of a circle and a line by comparing the line's distance from the center with the radius, and we check a point by testing it in both equations.",
    "要解 $x^{2} + y^{2} = 25$，$y = 3$，把直线代入圆的方程：$x^{2} + 9 = 25$，所以 $x^{2} = 16$，$x = \\pm 4$。直线 $y = 3$ 到圆心的距离是 $3$，小于半径 $5$，所以它与圆交于两点 $(-4, 3)$ 和 $(4, 3)$。\n\n检验：$(4, 3)$ 给出 $16 + 9 = 25$ 且 $y = 3$，所以它在两个图象上。\n\n本课我们通过比较直线到圆心的距离与半径来数出圆与直线组成的方程组的解，并把一个点代入两个方程来检验它。",
  ),
};

/** actNumberAlgebraTopics lists the ACT Math number and algebra topics in prerequisite order. */
export const actNumberAlgebraTopics: readonly TopicDef[] = [
  findingOnesDigitsOfPowers,
  recoveringDigitsFromBaseExpansions,
  countingIntegersWithinBounds,
  applyingDefinedOperations,
  propertiesOfRealNumberOperations,
  comparingQuantitiesUnderConstraints,
  slantAsymptotesOfRationalFunctions,
  jointVariation,
  realNumberRestrictions,
  evaluatingExpressionsUsingGivenRelations,
  matrixEquations,
  modelingWithMatrixProducts,
  simplifyingRationalExpressionsWithSumsAndDifferencesOfCubes,
  solvingSystemsOfNonlinearEquationsUsingGraphs,
  systemsWithACircleAndALine,
];
