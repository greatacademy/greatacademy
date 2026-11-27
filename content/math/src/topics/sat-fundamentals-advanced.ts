import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { linear, num, paren, poly, Q, radical } from "@ga/subject-math";

import { expressionProblem, numberProblem, solutionsProblem, steps } from "../problems.ts";
import { type Reason, reasoned } from "../wrong-reasons.ts";
import { type Pair, type Walk, walkThrough } from "./early-grades-more-kit.ts";
import { pickChoice } from "./grade-4-fractions.ts";
import { bounded, expressed, factored, introduced } from "./grade-6-kit.ts";
import { pow, signed, term } from "./third-kit.ts";

// SAT Math Fundamentals, advanced math: factoring with surds and hidden factors, quadratic equations and functions
// reasoned about through their forms, nonlinear systems, polynomial outputs, exponential expressions and models,
// rational expressions and equations in several variables.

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
  extra: { readonly form?: "integer" | "decimal" } = {},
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

/** WrongSet is a wrong solution set with the reason a learner reaches it, in English and Chinese. */
type WrongSet = readonly [values: readonly string[], en: string, zh: string];

/**
 * solvedSet builds a solution-set problem worked in labelled steps with a check, answering each wrong set with its reason; a
 * wrong set that repeats a value is dropped.
 */
function solvedSet(prompt: Pair, values: readonly string[], walk: readonly Walk[], check: Pair, sets: readonly WrongSet[]): Problem {
  return solutionsProblem({
    prompt: t(prompt[0], prompt[1]),
    values,
    mistakes: sets.filter(([vs]) => new Set(vs).size === vs.length).map(([vs, en, zh]) => ({ values: vs, why: t(en, zh) })),
    solution: walkThrough(walk, check),
  });
}

/** Said is a wrong expression with what to say about it, in English and Chinese. */
type Said = readonly [response: string, en: string, zh: string];

/** ExpressionExtra is what an expression answer may add: lowest terms, positive variables and a prefix before the field. */
interface ExpressionExtra {
  readonly lowest?: boolean;
  readonly positive?: boolean;
  readonly prefix?: string;
}

/** phrased asks for an expression, worked in labelled steps with a check, answering each wrong response with its reason. */
function phrased(
  prompt: Pair,
  answer: string,
  walk: readonly Walk[],
  check: Pair,
  saids: readonly Said[],
  extra: ExpressionExtra,
): Problem {
  return expressionProblem({
    prompt: t(prompt[0], prompt[1]),
    answer,
    ...extra,
    mistakes: saids.map(([response, en, zh]) => ({ response, why: t(en, zh) })),
    solution: walkThrough(walk, check),
  });
}

/** kp builds a KnowledgePointDef. */
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem): KnowledgePointDef {
  return { id, title, explanation, generate };
}

/** lf writes a linear factor in parentheses: lf(1, -3) is "(x - 3)". */
function lf(a: number, b: number, v = "x"): string {
  return `(${linear(a, b, v)})`;
}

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

/** gcd is the greatest common divisor of two integers. */
function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

/** frac writes p/q in lowest terms, with a variable part in the numerator: frac(4, 6, "x") is "\frac{2x}{3}". */
function frac(p: number, q: number, v = ""): string {
  const g = gcd(p, q) * Math.sign(q);
  const [a, b] = [p / g, q / g];
  const top = v === "" ? String(Math.abs(a)) : `${Math.abs(a) === 1 ? "" : Math.abs(a)}${v}`;
  const body = b === 1 ? top : `\\frac{${top}}{${b}}`;
  return a < 0 ? `-${body}` : body;
}

// ---------------------------------------------------------------------------
// Factoring polynomials

/** factoringDifferencesOfSquaresUsingSurds factors x² − n over the reals when n is not a perfect square. */
export const factoringDifferencesOfSquaresUsingSurds = topic(
  "factoring-differences-of-squares-using-surds",
  t("Factoring Differences of Squares Using Surds", "用根式分解平方差"),
  t(
    "Factor $a^2x^2 - n$ as a difference of squares even when $n$ is not a perfect square, by writing $n$ as $(\\sqrt{n})^2$.",
    "把 $n$ 写成 $(\\sqrt{n})^2$，即使 $n$ 不是完全平方数，也能把 $a^2x^2 - n$ 当作平方差分解。",
  ),
  ["factoring-differences-of-squares", "surds"],
  ["HSA.SSE.A.2", "HSN.RN.A.2"],
  [
    kp(
      "factoring-with-a-surd",
      t("Factoring with a surd", "用根式分解"),
      t(
        "Every positive number is a square: $7 = (\\sqrt{7})^2$. So $x^2 - 7$ is a difference of squares and factors as $(x - \\sqrt{7})(x + \\sqrt{7})$. Write the surd in simplest form, so $x^2 - 12 = (x - 2\\sqrt{3})(x + 2\\sqrt{3})$.\n\n> **Watch out.** The two factors have opposite signs: $(x - \\sqrt{7})^2$ is not $x^2 - 7$. And the number in each factor is $\\sqrt{n}$, not $\\frac{n}{2}$.",
        "每个正数都是某个数的平方：$7 = (\\sqrt{7})^2$。所以 $x^2 - 7$ 是平方差，可以分解为 $(x - \\sqrt{7})(x + \\sqrt{7})$。根式要写成最简形式，所以 $x^2 - 12 = (x - 2\\sqrt{3})(x + 2\\sqrt{3})$。\n\n> **注意。** 两个因式的符号相反：$(x - \\sqrt{7})^2$ 不等于 $x^2 - 7$。每个因式里的数是 $\\sqrt{n}$，不是 $\\frac{n}{2}$。",
      ),
      (rng) => {
        let n = 0;
        let k = 1;
        let m = 1;
        do {
          n = rng.int(2, 99);
          [k, m] = squareFreePart(n);
        } while (m === 1);
        const a = rng.pick([1, 1, 2, 3, 5]);
        const ax = a === 1 ? "x" : `${a}x`;
        const s = radical(k, m);
        const opt = (e: string) => t(`$${e}$`, `$${e}$`);
        const lead = a * a === 1 ? "" : a * a;
        const other = radical(k, m === 2 ? 3 : 2);
        const squared = opt(`(${ax} - ${s})^2`);
        const halved = opt(`(${ax} - ${Q.of(n, 2).toLatex()})(${ax} + ${Q.of(n, 2).toLatex()})`);
        const wrongSurd = opt(`(${ax} - ${other})(${ax} + ${other})`);
        const root: Walk =
          k === 1
            ? [
                ["Write the number as a square", "把常数写成平方"],
                [`$${n}$ is the square of $${s}$:`, `$${n}$ 是 $${s}$ 的平方：`],
                [`${n} = (${s})^2`],
              ]
            : [
                ["Write the number as a square", "把常数写成平方"],
                [`Take the square factor $${k * k}$ out of $\\sqrt{${n}}$:`, `从 $\\sqrt{${n}}$ 中提出平方因数 $${k * k}$：`],
                [`\\sqrt{${n}} = \\sqrt{${k * k} \\times ${m}} = ${s}`, `${n} = (${s})^2`],
              ];
        return reasoned(
          pickChoice(
            rng,
            t(`Which expression is equal to $${lead}x^2 - ${n}$?`, `下列哪个式子等于 $${lead}x^2 - ${n}$？`),
            opt(`(${ax} - ${s})(${ax} + ${s})`),
            [squared, halved, wrongSurd],
            walkThrough(
              [
                root,
                [
                  ["Use the difference of squares", "用平方差公式"],
                  ["Now both terms are squares:", "现在两项都是平方："],
                  [`${lead}x^2 - ${n} = (${ax})^2 - (${s})^2 = (${ax} - ${s})(${ax} + ${s})`],
                ],
              ],
              [
                `Expanding $(${ax} - ${s})(${ax} + ${s})$, the two middle terms cancel, and $(${ax})^2 - (${s})^2 = ${lead}x^2 - ${n}$.`,
                `展开 $(${ax} - ${s})(${ax} + ${s})$，中间两项抵消，$(${ax})^2 - (${s})^2 = ${lead}x^2 - ${n}$。`,
              ],
            ),
          ),
          [
            [
              squared.en,
              "This squares one factor. Its expansion has a middle term; a difference of squares needs one minus factor and one plus factor.",
              "这是一个因式的平方，展开后有中间项；平方差要一个减号因式和一个加号因式。",
            ],
            [
              halved.en,
              `This halves $${n}$ instead of taking its square root: $(${Q.of(n, 2).toLatex()})^2 \\neq ${n}$.`,
              `这里把 $${n}$ 减半了，而不是开平方：$(${Q.of(n, 2).toLatex()})^2 \\neq ${n}$。`,
            ],
            [
              wrongSurd.en,
              `This uses the wrong surd: $(${other})^2 = ${k * k * (m === 2 ? 3 : 2)}$, not $${n}$.`,
              `这里用错了根式：$(${other})^2 = ${k * k * (m === 2 ? 3 : 2)}$，不是 $${n}$。`,
            ],
          ],
        );
      },
    ),
    kp(
      "solving-with-surd-factors",
      t("Solving with surd factors", "用根式因式解方程"),
      t(
        "Once $a^2x^2 - n$ is factored as $(ax - \\sqrt{n})(ax + \\sqrt{n})$, the zero product rule gives $ax = \\pm\\sqrt{n}$, so $x = \\pm\\frac{\\sqrt{n}}{a}$. Simplify the surd and write each solution in simplest form.\n\n> **Watch out.** There are two solutions, one with each sign. And divide $\\sqrt{n}$ by $a$, not by $a^2$.",
        "把 $a^2x^2 - n$ 分解为 $(ax - \\sqrt{n})(ax + \\sqrt{n})$ 后，由零乘积法则得 $ax = \\pm\\sqrt{n}$，所以 $x = \\pm\\frac{\\sqrt{n}}{a}$。化简根式，把每个解写成最简形式。\n\n> **注意。** 解有两个，正负各一个。要用 $\\sqrt{n}$ 除以 $a$，不是除以 $a^2$。",
      ),
      (rng) => {
        let n = 0;
        let k = 1;
        let m = 1;
        do {
          n = rng.int(2, 75);
          [k, m] = squareFreePart(n);
        } while (m === 1);
        const a = rng.int(1, 6);
        const r = radical(Q.of(k, a), m);
        const ax = `${a === 1 ? "" : a}x`;
        const lead = a * a === 1 ? "" : a * a;
        const sn = radical(k, m);
        const walk: Walk[] = [
          [
            ["Factor", "分解因式"],
            [`Write $${n} = (${sn})^2$ and use the difference of squares:`, `把 $${n}$ 写成 $(${sn})^2$，用平方差公式：`],
            [`${lead}x^2 - ${n} = (${ax} - ${sn})(${ax} + ${sn}) = 0`],
          ],
          [
            ["Set each factor to zero", "令每个因式为零"],
            ["One of the factors must be zero:", "其中一个因式必须为零："],
            [`${ax} = \\pm ${sn}`],
          ],
        ];
        if (a !== 1)
          walk.push([["Divide by the coefficient", "除以系数"], [`Divide both sides by $${a}$:`, `两边除以 $${a}$：`], [`x = \\pm ${r}`]]);
        return solvedSet(
          [`Solve $${lead}x^2 - ${n} = 0$ by factoring.`, `用因式分解法解方程 $${lead}x^2 - ${n} = 0$。`],
          [r, `-${r}`],
          walk,
          [
            `Both solutions square to the same number, and $${lead === "" ? "" : `${lead} \\times `}(${r})^2 = ${n}$, so $${lead}x^2 - ${n} = 0$.`,
            `两个解的平方相同，而 $${lead === "" ? "" : `${lead} \\times `}(${r})^2 = ${n}$，所以 $${lead}x^2 - ${n} = 0$。`,
          ],
          [
            [
              [r],
              `This keeps only the positive solution. $-${r}$ also works, since its square is the same.`,
              `这里只保留了正解。$-${r}$ 也满足，因为它的平方相同。`,
            ],
            [
              [radical(Q.of(k, a * a), m), `-${radical(Q.of(k, a * a), m)}`],
              `This divides $${sn}$ by $${a * a}$ instead of by $${a}$.`,
              `这里用 $${sn}$ 除以了 $${a * a}$，应该除以 $${a}$。`,
            ],
            [
              [num(Q.of(n, a * a)), num(Q.of(-n, a * a))],
              `This forgets the square root: $x^2 = ${Q.of(n, a * a).toLatex()}$ gives $x = \\pm\\sqrt{${Q.of(n, a * a).toLatex()}}$.`,
              `这里忘了开平方：$x^2 = ${Q.of(n, a * a).toLatex()}$ 得 $x = \\pm\\sqrt{${Q.of(n, a * a).toLatex()}}$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A square tile has area $x^2$, and a square hole of area $7$ is cut from it. The area left is $x^2 - 7$. Since $7$ is not a perfect square, can $x^2 - 7$ still be factored as a difference of squares?",
      "一块正方形瓷砖的面积是 $x^2$，从中挖去一个面积为 $7$ 的正方形孔，剩下的面积是 $x^2 - 7$。$7$ 不是完全平方数，$x^2 - 7$ 还能当作平方差分解吗？",
    ],
    [
      "Yes: $7 = (\\sqrt{7})^2$, so $x^2 - 7 = (x - \\sqrt{7})(x + \\sqrt{7})$; expanding brings back $x^2 - 7$.",
      "能：$7 = (\\sqrt{7})^2$，所以 $x^2 - 7 = (x - \\sqrt{7})(x + \\sqrt{7})$；展开又回到 $x^2 - 7$。",
    ],
    [
      "factor a difference of squares with a surd, solve an equation with surd factors, and factor when both terms need a surd.",
      "用根式分解平方差，解含根式因式的方程，并分解两项都需要根式的式子。",
    ],
  ],
);

/** factoringExpressionsContainingBinomials factors expressions in which a binomial plays the role of the variable. */
export const factoringExpressionsContainingBinomials = topic(
  "factoring-expressions-containing-binomials",
  t("Factoring Expressions Containing Binomials", "分解含二项式的式子"),
  t(
    "Factor expressions such as $(x + 2)^2 - 9$ or $(x + 2)^2 - 3(x + 2) - 10$ by treating the binomial as a single quantity.",
    "把二项式看成一个整体，分解 $(x + 2)^2 - 9$ 或 $(x + 2)^2 - 3(x + 2) - 10$ 这样的式子。",
  ),
  ["factoring-trinomials", "factoring-differences-of-squares"],
  ["HSA.SSE.A.2"],
  [
    kp(
      "a-difference-of-squares-of-a-binomial",
      t("A difference of squares with a binomial", "含二项式的平方差"),
      t(
        "In $(x + p)^2 - b^2$ the first square is the square of the whole binomial. Let $u = x + p$: then $u^2 - b^2 = (u - b)(u + b)$, and substituting back gives $(x + p - b)(x + p + b)$. Combine the constants inside each factor.\n\n> **Watch out.** Put the whole binomial back into each factor: $u - b$ becomes $(x + p) - b$, not $x - b$.",
        "在 $(x + p)^2 - b^2$ 中，第一个平方是整个二项式的平方。令 $u = x + p$，则 $u^2 - b^2 = (u - b)(u + b)$，代回得 $(x + p - b)(x + p + b)$。再合并每个因式中的常数。\n\n> **注意。** 代回时每个因式里都要放进整个二项式：$u - b$ 变成 $(x + p) - b$，不是 $x - b$。",
      ),
      (rng) => {
        let p = 0;
        let b = 0;
        do {
          p = rng.nonZero(-9, 9);
          b = rng.int(1, 9);
        } while (p === b || p === -b);
        const answer = `${lf(1, p - b)}${lf(1, p + b)}`;
        const u = linear(1, p);
        return factored(
          [`Factor $${lf(1, p)}^2 - ${b * b}$ completely.`, `把 $${lf(1, p)}^2 - ${b * b}$ 分解彻底。`],
          answer,
          [
            [
              ["Name the binomial", "把二项式看成整体"],
              [`Let $u = ${u}$; the expression is a difference of squares in $u$:`, `令 $u = ${u}$，式子就是关于 $u$ 的平方差：`],
              [`u^2 - ${b}^2 = (u - ${b})(u + ${b})`],
            ],
            [
              ["Substitute back", "代回"],
              [`Put $${u}$ back for $u$ and combine the constants:`, `把 $u$ 换回 $${u}$，合并常数：`],
              [`(${u} - ${b})(${u} + ${b}) = ${answer}`],
            ],
          ],
          [
            `At $x = 0$: $${paren(p)}^2 - ${b * b} = ${p * p - b * b}$, and $${paren(p - b)} \\times ${paren(p + b)} = ${(p - b) * (p + b)}$.`,
            `当 $x = 0$ 时：$${paren(p)}^2 - ${b * b} = ${p * p - b * b}$，而 $${paren(p - b)} \\times ${paren(p + b)} = ${(p - b) * (p + b)}$。`,
          ],
          [
            [
              `${lf(1, p - b)}^2`,
              "This squares one factor. A difference of squares splits into a minus factor and a plus factor.",
              "这是一个因式的平方。平方差要分成一个减号因式和一个加号因式。",
            ],
            [
              `${lf(1, p)}${lf(1, -b)}${lf(1, b)}`,
              `This factors $x^2 - ${b * b}$ instead. The square belongs to the whole binomial: put $${u}$ in place of $u$ in $(u - ${b})(u + ${b})$.`,
              `这里分解的是 $x^2 - ${b * b}$。平方是整个二项式的平方：要在 $(u - ${b})(u + ${b})$ 中用 $${u}$ 代替 $u$。`,
            ],
            [
              `${lf(1, -p - b)}${lf(1, -p + b)}`,
              `This changes the sign of $${p}$. Since $u = ${u}$, each factor keeps $${signed(p).trim()}$.`,
              `这里把 $${p}$ 的符号弄反了。因为 $u = ${u}$，每个因式里都保留 $${signed(p).trim()}$。`,
            ],
          ],
        );
      },
    ),
    kp(
      "a-trinomial-in-a-binomial",
      t("A trinomial in a binomial", "以二项式为元的三项式"),
      t(
        "An expression such as $(x + 2)^2 - 3(x + 2) - 10$ is a trinomial in $u = x + 2$: $u^2 - 3u - 10 = (u - 5)(u + 2)$. Substituting back gives $(x - 3)(x + 4)$. Expanding everything first also works, but treating the binomial as one quantity is quicker.\n\n> **Watch out.** After factoring in $u$, put the binomial back: $(u - 5)$ becomes $(x + 2 - 5)$. Stopping at $(x - 5)$ forgets the $+ 2$.",
        "像 $(x + 2)^2 - 3(x + 2) - 10$ 这样的式子是关于 $u = x + 2$ 的三项式：$u^2 - 3u - 10 = (u - 5)(u + 2)$。代回得 $(x - 3)(x + 4)$。先全部展开也可以，但把二项式看作整体更快。\n\n> **注意。** 按 $u$ 分解以后，要把二项式代回：$(u - 5)$ 变成 $(x + 2 - 5)$。停在 $(x - 5)$ 就漏掉了 $+ 2$。",
      ),
      (rng) => {
        let p = 0;
        let m = 0;
        let n = 0;
        do {
          p = rng.nonZero(-6, 6);
          m = rng.nonZero(-7, 7);
          n = rng.nonZero(-7, 7);
        } while (p + m === 0 || p + n === 0 || m === n || m + n === 0);
        const u = lf(1, p);
        const prompt = `${u}^2 ${m + n < 0 ? "-" : "+"} ${Math.abs(m + n) === 1 ? "" : Math.abs(m + n)}${u} ${m * n < 0 ? "-" : "+"} ${Math.abs(m * n)}`;
        const answer = `${lf(1, p + m)}${lf(1, p + n)}`;
        const inU = `u^2 ${m + n < 0 ? "-" : "+"} ${Math.abs(m + n) === 1 ? "" : Math.abs(m + n)}u ${m * n < 0 ? "-" : "+"} ${Math.abs(m * n)}`;
        const b = linear(1, p);
        const v = (p + m) * (p + n);
        return factored(
          [`Factor $${prompt}$ completely.`, `把 $${prompt}$ 分解彻底。`],
          answer,
          [
            [
              ["Name the binomial", "把二项式看成整体"],
              [`Let $u = ${b}$; the expression is a trinomial in $u$:`, `令 $u = ${b}$，式子就是关于 $u$ 的三项式：`],
              [inU],
            ],
            [
              ["Factor in u", "按新元分解"],
              [
                `The numbers $${m}$ and $${n}$ multiply to $${m * n}$ and add to $${m + n}$:`,
                `$${m}$ 和 $${n}$ 的积是 $${m * n}$，和是 $${m + n}$：`,
              ],
              [`${inU} = ${lf(1, m, "u")}${lf(1, n, "u")}`],
            ],
            [
              ["Substitute back", "代回"],
              [`Put $${b}$ back for $u$ and combine the constants:`, `把 $u$ 换回 $${b}$，合并常数：`],
              [`(${b}${signed(m)})(${b}${signed(n)}) = ${answer}`],
            ],
          ],
          [
            `At $x = 0$, $u = ${p}$: $${paren(p)}^2${signed(m + n)} \\times ${paren(p)}${signed(m * n)} = ${v}$, and $${paren(p + m)} \\times ${paren(p + n)} = ${v}$.`,
            `当 $x = 0$ 时 $u = ${p}$：$${paren(p)}^2${signed(m + n)} \\times ${paren(p)}${signed(m * n)} = ${v}$，而 $${paren(p + m)} \\times ${paren(p + n)} = ${v}$。`,
          ],
          [
            [
              `${lf(1, m)}${lf(1, n)}`,
              `This factors in $u$ but does not put $u = ${b}$ back.`,
              `这里按 $u$ 分解了，却没有把 $u = ${b}$ 代回。`,
            ],
            [
              (p === n ? `${lf(1, p - n)}${lf(1, p - m)}` : `${lf(1, p - m)}${lf(1, p - n)}`).replace("(x)", "x"),
              `This uses $u - ${paren(m)}$ and $u - ${paren(n)}$, whose product has middle coefficient $${-(m + n)}$, not $${m + n}$.`,
              `这里用了 $u - ${paren(m)}$ 和 $u - ${paren(n)}$，它们的积的一次项系数是 $${-(m + n)}$，不是 $${m + n}$。`,
            ],
            [`${lf(1, p + m)}${lf(1, n)}`, `This puts $u = ${b}$ back into only one factor.`, `这里只在一个因式里把 $u = ${b}$ 代回。`],
          ],
        );
      },
    ),
  ],
  [
    [
      "The expression $(x + 2)^2 - 9$ looks awkward to factor. What happens if you call the binomial $x + 2$ by a single letter, $u$?",
      "$(x + 2)^2 - 9$ 看起来不好分解。如果把二项式 $x + 2$ 记作一个字母 $u$，会怎样？",
    ],
    [
      "It becomes $u^2 - 9 = (u - 3)(u + 3)$, and putting $x + 2$ back gives $(x - 1)(x + 5)$; at $x = 0$ both sides are $-5$.",
      "它变成 $u^2 - 9 = (u - 3)(u + 3)$，把 $x + 2$ 代回得 $(x - 1)(x + 5)$；当 $x = 0$ 时两边都是 $-5$。",
    ],
    [
      "factor a difference of squares of a binomial, a trinomial in a binomial, and an expression with a common binomial factor.",
      "分解二项式的平方差、以二项式为元的三项式，以及含公共二项式因式的式子。",
    ],
  ],
);

/** factoringExpressionsContainingHiddenFactors takes out a common factor and then factors what remains. */
export const factoringExpressionsContainingHiddenFactors = topic(
  "factoring-expressions-containing-hidden-factors",
  t("Factoring Expressions Containing Hidden Factors", "分解含隐藏因式的式子"),
  t(
    "Take out a common factor first and recognize the difference of squares or trinomial left inside.",
    "先提取公因式，再识别剩下的平方差或三项式。",
  ),
  ["factoring-trinomials-using-common-factors", "factoring-differences-of-squares"],
  ["HSA.SSE.A.2"],
  [
    kp(
      "common-factor-then-difference-of-squares",
      t("A common factor, then a difference of squares", "先提公因式，再用平方差"),
      t(
        "An expression like $3x^3 - 75x$ hides a difference of squares behind a common factor. Take out $3x$ to get $3x(x^2 - 25)$, then factor the difference of squares: $3x(x - 5)(x + 5)$. The factorization is complete only when no factor can be split further.\n\n> **Watch out.** Do not stop at $3x(x^2 - 25)$: the factor $x^2 - 25$ still splits. And $x^2 - 25$ is $(x - 5)(x + 5)$, not $(x - 5)^2$.",
        "像 $3x^3 - 75x$ 这样的式子，公因式后面藏着平方差。提取 $3x$ 得 $3x(x^2 - 25)$，再分解平方差：$3x(x - 5)(x + 5)$。只有当每个因式都不能再分解时，才算分解彻底。\n\n> **注意。** 不要停在 $3x(x^2 - 25)$：因式 $x^2 - 25$ 还能分解。而 $x^2 - 25$ 是 $(x - 5)(x + 5)$，不是 $(x - 5)^2$。",
      ),
      (rng) => {
        const a = rng.int(2, 7);
        const b = rng.int(1, 9);
        const withX = rng.bool();
        const expr = withX ? `${a}x^3 - ${a * b * b}x` : `${a}x^2 - ${a * b * b}`;
        const front = withX ? `${a}x` : `${a}`;
        const answer = `${front}${lf(1, -b)}${lf(1, b)}`;
        return factored(
          [`Factor $${expr}$ completely.`, `把 $${expr}$ 分解彻底。`],
          answer,
          [
            [
              ["Take out the common factor", "提取公因式"],
              [`Every term has the factor $${front}$:`, `每一项都有因式 $${front}$：`],
              [`${expr} = ${front}(x^2 - ${b * b})`],
            ],
            [
              ["Factor the difference of squares", "分解平方差"],
              [`Since $${b * b} = ${b}^2$, the factor inside splits:`, `因为 $${b * b} = ${b}^2$，括号里的因式还能分解：`],
              [`${front}(x^2 - ${b * b}) = ${answer}`],
            ],
          ],
          [
            `Multiply back: $${lf(1, -b)}${lf(1, b)} = x^2 - ${b * b}$, and $${front}(x^2 - ${b * b}) = ${expr}$.`,
            `乘回去：$${lf(1, -b)}${lf(1, b)} = x^2 - ${b * b}$，而 $${front}(x^2 - ${b * b}) = ${expr}$。`,
          ],
          [
            [
              `${front}(x^2 - ${b * b})`,
              `This stops too early: $x^2 - ${b * b}$ is a difference of squares and splits further.`,
              `这里停得太早：$x^2 - ${b * b}$ 是平方差，还能分解。`,
            ],
            [
              `${front}${lf(1, -b)}^2`,
              `This writes $x^2 - ${b * b}$ as $${lf(1, -b)}^2$, whose expansion has the middle term $-${2 * b}x$.`,
              `这里把 $x^2 - ${b * b}$ 写成了 $${lf(1, -b)}^2$，它展开后有一次项 $-${2 * b}x$。`,
            ],
            [
              `${lf(a, -a * b)}${lf(1, b)}${withX ? "x" : ""}`.replace(/^(.*)x$/, "x$1"),
              `This leaves the common factor $${a}$ inside $${lf(a, -a * b)}$, which can still be taken out.`,
              `这里把公因数 $${a}$ 留在了 $${lf(a, -a * b)}$ 里，它还能提出来。`,
            ],
          ],
        );
      },
    ),
    kp(
      "common-factor-then-trinomial",
      t("A common factor, then a trinomial", "先提公因式，再分解三项式"),
      t(
        "When every coefficient of a trinomial shares a factor, take it out before looking for the two numbers. In $2x^2 - 6x - 20 = 2(x^2 - 3x - 10)$ the trinomial inside has small coefficients and factors as $(x - 5)(x + 2)$, so the answer is $2(x - 5)(x + 2)$.\n\n> **Watch out.** Keep the common factor in the answer, and keep it outside: $2(x - 5)(x + 2)$, not $(2x - 10)(2x + 4)$, which is four times too big.",
        "当三项式的每个系数都有公因数时，先提取它，再找两个数。$2x^2 - 6x - 20 = 2(x^2 - 3x - 10)$，括号里的三项式系数较小，可分解为 $(x - 5)(x + 2)$，所以结果是 $2(x - 5)(x + 2)$。\n\n> **注意。** 答案里要保留公因数，并把它放在外面：是 $2(x - 5)(x + 2)$，不是 $(2x - 10)(2x + 4)$，后者大了四倍。",
      ),
      (rng) => {
        const a = rng.pick([2, 3, 4, 5, -2, -3]);
        let m = 0;
        let n = 0;
        do {
          m = rng.nonZero(-8, 8);
          n = rng.nonZero(-8, 8);
        } while (m === n || m + n === 0);
        const expr = poly([a, "x^2"], [a * (m + n), "x"], [a * m * n, ""]);
        const answer = `${a === -1 ? "-" : a}${lf(1, m)}${lf(1, n)}`;
        const inner = poly([1, "x^2"], [m + n, "x"], [m * n, ""]);
        const v = a * (1 + m) * (1 + n);
        return factored(
          [`Factor $${expr}$ completely.`, `把 $${expr}$ 分解彻底。`],
          answer,
          [
            [
              ["Take out the common factor", "提取公因式"],
              [`Every coefficient is a multiple of $${a}$:`, `每个系数都是 $${a}$ 的倍数：`],
              [`${expr} = ${a}(${inner})`],
            ],
            [
              ["Factor the trinomial", "分解三项式"],
              [
                `The numbers $${m}$ and $${n}$ multiply to $${m * n}$ and add to $${m + n}$:`,
                `$${m}$ 和 $${n}$ 的积是 $${m * n}$，和是 $${m + n}$：`,
              ],
              [`${inner} = ${lf(1, m)}${lf(1, n)}`],
            ],
            [["Put it together", "合起来"], ["Keep the common factor in front:", "把公因数留在前面："], [`${expr} = ${answer}`]],
          ],
          [
            `At $x = 1$: $${a}${signed(a * (m + n))}${signed(a * m * n)} = ${v}$, and $${paren(a)} \\times ${paren(1 + m)} \\times ${paren(1 + n)} = ${v}$.`,
            `当 $x = 1$ 时：$${a}${signed(a * (m + n))}${signed(a * m * n)} = ${v}$，而 $${paren(a)} \\times ${paren(1 + m)} \\times ${paren(1 + n)} = ${v}$。`,
          ],
          [
            [
              `${a}(${inner})`,
              `This stops after the common factor. The trinomial $${inner}$ factors further.`,
              `这里提取公因式后就停了。三项式 $${inner}$ 还能分解。`,
            ],
            [
              `${a}${lf(1, -m)}${lf(1, -n)}`,
              `This flips both signs: $${lf(1, -m)}${lf(1, -n)}$ has middle coefficient $${-(m + n)}$, not $${m + n}$.`,
              `这里两个符号都反了：$${lf(1, -m)}${lf(1, -n)}$ 的一次项系数是 $${-(m + n)}$，不是 $${m + n}$。`,
            ],
            [
              `${lf(a, a * m)}${lf(a, n)}`,
              `This multiplies $${a}$ into both factors, which gives $${a * a}x^2$ in front instead of $${a}x^2$.`,
              `这里把 $${a}$ 乘进了两个因式，首项变成 $${a * a}x^2$，而不是 $${a}x^2$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A box with a square base has volume $3x^3 - 75x$. Nothing about it looks like a difference of squares. Is one hiding inside?",
      "一个底面为正方形的盒子体积是 $3x^3 - 75x$。它看起来不像平方差。里面藏着一个吗？",
    ],
    [
      "Yes: taking out $3x$ leaves $3x(x^2 - 25)$, and $x^2 - 25 = (x - 5)(x + 5)$; at $x = 1$ both $3 - 75$ and $3 \\times (-4) \\times 6$ are $-72$.",
      "是的：提取 $3x$ 后得 $3x(x^2 - 25)$，而 $x^2 - 25 = (x - 5)(x + 5)$；当 $x = 1$ 时，$3 - 75$ 与 $3 \\times (-4) \\times 6$ 都是 $-72$。",
    ],
    [
      "take out a common factor before a difference of squares, before a trinomial, and take out a negative common factor.",
      "先提公因式再分解平方差，先提公因式再分解三项式，并提取负的公因式。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Quadratic equations

/** perfectSquareQuadraticEquationsWithOneOrNoSolutions counts the solutions of (ax + b)² = c. */
export const perfectSquareQuadraticEquationsWithOneOrNoSolutions: TopicDef = {
  ...topic(
    "perfect-square-quadratic-equations-with-one-or-no-solutions",
    t("Perfect Square Quadratic Equations with One or No Solutions", "只有一个解或无解的完全平方二次方程"),
    t(
      "Decide how many real solutions an equation $(ax + b)^2 = c$ has from the sign of $c$, and choose constants that give exactly one solution.",
      "根据 $c$ 的符号判断方程 $(ax + b)^2 = c$ 有几个实数解，并选取常数使方程恰有一个解。",
    ),
    ["solving-perfect-square-quadratic-equations", "factoring-perfect-square-trinomials"],
    ["HSA.REI.B.4"],
    [
      kp(
        "counting-solutions-of-a-square",
        t("Counting solutions of a square equation", "平方方程解的个数"),
        t(
          "A square is never negative, and every positive number has two square roots, one positive and one negative. So $(ax + b)^2 = c$ has two real solutions when $c > 0$, exactly one when $c = 0$ (then $ax + b = 0$), and none when $c < 0$. To use this, first get the square alone on one side; rewrite a perfect square trinomial as a square if needed. For example, $(x - 3)^2 + 5 = 5$ becomes $(x - 3)^2 = 0$, so only $x = 3$ works.\n\n> **Watch out.** Judge the number on the right only after moving every constant away from the square: $(x - 3)^2 + 5 = 2$ has a positive number on the right, yet $(x - 3)^2 = -3$ has no solutions. A square equal to $0$ still has one solution, not none.",
          "平方永远不会是负数，而每个正数都有两个平方根，一正一负。所以 $(ax + b)^2 = c$ 在 $c > 0$ 时有两个实数解，在 $c = 0$ 时恰有一个解（此时 $ax + b = 0$），在 $c < 0$ 时无解。要用这个结论，先让平方单独留在一边；如果是完全平方三项式，先把它写成平方的形式。例如 $(x - 3)^2 + 5 = 5$ 变成 $(x - 3)^2 = 0$，所以只有 $x = 3$ 成立。\n\n> **注意。** 要先把所有常数从平方那边移走，再看右边的数：$(x - 3)^2 + 5 = 2$ 右边是正数，但 $(x - 3)^2 = -3$ 没有解。平方等于 $0$ 时仍有一个解，不是无解。",
        ),
        (rng) => {
          const h = rng.nonZero(-9, 9);
          const c = rng.pick([-1, 0, 1]) * rng.int(1, 30);
          const k = rng.nonZero(-20, 20);
          const trinomial = rng.bool();
          // (x + h)^2 + k = k + c
          const lhs = trinomial ? poly([1, "x^2"], [2 * h, "x"], [h * h + k, ""]) : `${lf(1, h)}^2 ${k < 0 ? "-" : "+"} ${Math.abs(k)}`;
          const rhs = k + c;
          const count = c > 0 ? 2 : c === 0 ? 1 : 0;
          const label = (n: number) =>
            t(
              n === 0 ? "No real solutions" : n === 1 ? "Exactly one real solution" : "Two real solutions",
              n === 0 ? "没有实数解" : n === 1 ? "恰有一个实数解" : "两个实数解",
            );
          return pickChoice(
            rng,
            t(`How many real solutions does $${lhs} = ${rhs}$ have?`, `方程 $${lhs} = ${rhs}$ 有几个实数解？`),
            label(count),
            [0, 1, 2].filter((n) => n !== count).map(label),
            t(
              `**Step 1: get the square alone.** ${trinomial ? `The first two terms come from $${lf(1, h)}^2 = ${poly([1, "x^2"], [2 * h, "x"], [h * h, ""])}$, so the left side is $${lf(1, h)}^2 ${k < 0 ? "-" : "+"} ${Math.abs(k)}$. ` : ""}${k < 0 ? "Add" : "Subtract"} $${Math.abs(k)}$ on both sides:${steps(`${lf(1, h)}^2 = ${rhs} ${k < 0 ? "+" : "-"} ${Math.abs(k)} = ${c}`)}**Step 2: count the square roots.** ${count === 2 ? `$${c}$ is positive, and a positive number has two square roots, so $${linear(1, h)} = \\sqrt{${c}}$ or $${linear(1, h)} = -\\sqrt{${c}}$: two real solutions.` : count === 1 ? `Only the number $0$ squares to $0$, so $${linear(1, h)} = 0$ and $x = ${-h}$: exactly one real solution.` : `$${c}$ is negative, and no real number squared is negative, so there are no real solutions.`}\n\n**Check.** The left side is smallest at $x = ${-h}$, where the square is $0$ and the left side equals $${k}$. ${count === 2 ? `The right side, $${rhs}$, is above that, and the left side grows on both sides of $x = ${-h}$, so it reaches $${rhs}$ twice.` : count === 1 ? `That is exactly the right side, $${rhs}$, and every other $x$ gives more, so it is reached once.` : `The right side, $${rhs}$, is below that, so the left side never gets down to it.`}`,
              `**第一步：让平方单独留在一边。** ${trinomial ? `前两项来自 $${lf(1, h)}^2 = ${poly([1, "x^2"], [2 * h, "x"], [h * h, ""])}$，所以左边是 $${lf(1, h)}^2 ${k < 0 ? "-" : "+"} ${Math.abs(k)}$。` : ""}两边同时${k < 0 ? "加上" : "减去"} $${Math.abs(k)}$：${steps(`${lf(1, h)}^2 = ${rhs} ${k < 0 ? "+" : "-"} ${Math.abs(k)} = ${c}`)}**第二步：数平方根的个数。** ${count === 2 ? `$${c}$ 是正数，正数有两个平方根，所以 $${linear(1, h)} = \\sqrt{${c}}$ 或 $${linear(1, h)} = -\\sqrt{${c}}$：有两个实数解。` : count === 1 ? `只有 $0$ 的平方是 $0$，所以 $${linear(1, h)} = 0$，$x = ${-h}$：恰有一个实数解。` : `$${c}$ 是负数，任何实数的平方都不是负数，所以没有实数解。`}\n\n**检验。** 左边在 $x = ${-h}$ 时最小，这时平方为 $0$，左边等于 $${k}$。${count === 2 ? `右边 $${rhs}$ 比它大，而左边在 $x = ${-h}$ 两侧都会变大，所以会两次等于 $${rhs}$。` : count === 1 ? `这正好是右边的 $${rhs}$，其他 $x$ 都使左边更大，所以只取到一次。` : `右边 $${rhs}$ 比它小，所以左边永远降不到这个值。`}`,
            ),
          );
        },
      ),
      kp(
        "making-exactly-one-solution",
        t("Choosing a constant for exactly one solution", "选取常数使方程恰有一个解"),
        t(
          "$x^2 + bx + c = 0$ has exactly one solution when the left side is a perfect square, $\\left(x + \\frac{b}{2}\\right)^2$, because a square equal to $0$ has only the root $0$. That happens when $c = \\left(\\frac{b}{2}\\right)^2$. For $x^2 - 10x + c = 0$, half of $-10$ is $-5$, so $c = 25$, and $x^2 - 10x + 25 = (x - 5)^2 = 0$ gives only $x = 5$. If the right side is not $0$, move it to the left first, so that the whole constant on the left must equal the square.\n\n> **Watch out.** Square half of $b$. Using $b$ itself, or squaring $b$ without halving it, gives the wrong constant: $\\left(\\frac{-10}{2}\\right)^2 = 25$, while $(-10)^2 = 100$. When the right side is a number $d$, the constant $c - d$ must be the square, so $c$ is the square plus $d$, not minus $d$ and not the square alone.",
          "当左边是完全平方 $\\left(x + \\frac{b}{2}\\right)^2$ 时，$x^2 + bx + c = 0$ 恰有一个解，因为平方等于 $0$ 时只有一个根 $0$。这要求 $c = \\left(\\frac{b}{2}\\right)^2$。对于 $x^2 - 10x + c = 0$，$-10$ 的一半是 $-5$，所以 $c = 25$，而 $x^2 - 10x + 25 = (x - 5)^2 = 0$ 只给出 $x = 5$。如果右边不是 $0$，先把它移到左边，这样左边的全部常数必须等于这个平方。\n\n> **注意。** 要把 $b$ 的一半平方。直接用 $b$，或者不减半就把 $b$ 平方，得到的常数都不对：$\\left(\\frac{-10}{2}\\right)^2 = 25$，而 $(-10)^2 = 100$。右边是数 $d$ 时，必须是 $c - d$ 等于这个平方，所以 $c$ 是平方加上 $d$，不是减去 $d$，也不只是这个平方。",
        ),
        (rng) => {
          const h = rng.nonZero(-15, 15);
          const d = rng.int(-9, 9);
          const lhs = `${poly([1, "x^2"], [2 * h, "x"])} + c`;
          const value = h * h + d;
          return numberProblem({
            prompt: t(
              `For what value of $c$ does $${lhs} = ${d}$ have exactly one real solution?`,
              `当 $c$ 取何值时，方程 $${lhs} = ${d}$ 恰有一个实数解？`,
            ),
            answer: value,
            wrong: [h * h, 2 * h + d, 4 * h * h + d, h * h - d],
            solution: t(
              `**Step 1: make the right side $0$.** ${d === 0 ? `The right side is already $0$, so the constant on the left is $c$ itself.` : `Move $${d}$ to the left:${steps(`${poly([1, "x^2"], [2 * h, "x"])} + (c ${d < 0 ? "+" : "-"} ${Math.abs(d)}) = 0`)}`}${d === 0 ? "\n\n" : ""}**Step 2: match a perfect square.** One solution means the left side is a perfect square. Half of $${2 * h}$ is $${h}$, and $${lf(1, h)}^2 = ${poly([1, "x^2"], [2 * h, "x"], [h * h, ""])}$, so the constant must be $${paren(h)}^2 = ${h * h}$:${steps(d === 0 ? `c = ${h * h}` : `c ${d < 0 ? "+" : "-"} ${Math.abs(d)} = ${h * h}`, `c = ${value}`)}**Check.** With $c = ${value}$ the equation is $${poly([1, "x^2"], [2 * h, "x"], [value, ""])} = ${d}$, that is $${poly([1, "x^2"], [2 * h, "x"], [h * h, ""])} = 0$, or $${lf(1, h)}^2 = 0$. Only $x = ${-h}$ makes the square $0$, so there is exactly one solution.`,
              `**第一步：让右边为 $0$。** ${d === 0 ? `右边已经是 $0$，所以左边的常数就是 $c$。` : `把 $${d}$ 移到左边：${steps(`${poly([1, "x^2"], [2 * h, "x"])} + (c ${d < 0 ? "+" : "-"} ${Math.abs(d)}) = 0`)}`}${d === 0 ? "\n\n" : ""}**第二步：配成完全平方。** 恰有一个解，说明左边是完全平方式。$${2 * h}$ 的一半是 $${h}$，而 $${lf(1, h)}^2 = ${poly([1, "x^2"], [2 * h, "x"], [h * h, ""])}$，所以常数必须是 $${paren(h)}^2 = ${h * h}$：${steps(d === 0 ? `c = ${h * h}` : `c ${d < 0 ? "+" : "-"} ${Math.abs(d)} = ${h * h}`, `c = ${value}`)}**检验。** 当 $c = ${value}$ 时，方程是 $${poly([1, "x^2"], [2 * h, "x"], [value, ""])} = ${d}$，即 $${poly([1, "x^2"], [2 * h, "x"], [h * h, ""])} = 0$，也就是 $${lf(1, h)}^2 = 0$。只有 $x = ${-h}$ 使平方为 $0$，所以恰有一个解。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Most quadratic equations have two solutions, but some have one and some have none, and a perfect square shows which at a glance. The reason is that a square is never negative. If $(x - 4)^2 = 9$, then $x - 4$ is $3$ or $-3$: two solutions. If $(x - 4)^2 = 0$, then $x - 4$ must be $0$: one solution. And $(x - 4)^2 = -9$ has no real solution at all, since no real number squared is negative. So the plan is always the same: get the square alone on one side, then look at the sign of the other side. Turned around, the same idea tells you which constant makes an equation have exactly one solution.",
    "大多数二次方程有两个解，但有的只有一个，有的没有，而完全平方能让人一眼看出是哪种情况。原因是平方永远不会是负数。若 $(x - 4)^2 = 9$，则 $x - 4$ 是 $3$ 或 $-3$：两个解。若 $(x - 4)^2 = 0$，则 $x - 4$ 必须是 $0$：一个解。而 $(x - 4)^2 = -9$ 根本没有实数解，因为任何实数的平方都不是负数。所以做法总是一样的：先让平方单独留在一边，再看另一边的符号。反过来用，同样的想法还能告诉我们，常数取什么值时方程恰有一个解。",
  ),
};

/** theZeroProductRuleForSolvingPolynomialEquations solves polynomial equations given or put in factored form. */
export const theZeroProductRuleForSolvingPolynomialEquations = topic(
  "the-zero-product-rule-for-solving-polynomial-equations",
  t("The Zero Product Rule for Solving Polynomial Equations", "用零乘积法则解多项式方程"),
  t(
    "Solve polynomial equations of degree three or more by setting each factor equal to zero.",
    "令每个因式等于零，解三次及以上的多项式方程。",
  ),
  ["solving-polynomial-equations-using-the-gcf"],
  ["HSA.APR.B.3", "HSA.REI.B.4"],
  [
    kp(
      "solving-a-factored-polynomial-equation",
      t("Solving a factored polynomial equation", "解已分解的多项式方程"),
      t(
        "A product is zero exactly when one of its factors is zero. So $(x - 2)(3x + 1)(x + 5) = 0$ has one solution from each factor: $x = 2$, $x = -\\frac{1}{3}$ and $x = -5$. A constant factor such as $4$ is never zero and gives no solution.\n\n> **Watch out.** Each factor gives the value that makes it zero: $x - 2$ gives $x = 2$, not $-2$, and $3x + 1$ gives $x = -\\frac{1}{3}$, not $-1$.",
        "乘积为零当且仅当其中某个因式为零。所以 $(x - 2)(3x + 1)(x + 5) = 0$ 的每个因式各给出一个解：$x = 2$，$x = -\\frac{1}{3}$，$x = -5$。像 $4$ 这样的常数因式永远不为零，不给出解。\n\n> **注意。** 每个因式给出的是使它为零的值：$x - 2$ 给出 $x = 2$，不是 $-2$；$3x + 1$ 给出 $x = -\\frac{1}{3}$，不是 $-1$。",
      ),
      (rng) => {
        let r = 0;
        let s = 0;
        let a = 1;
        let b = 0;
        do {
          r = rng.nonZero(-9, 9);
          s = rng.nonZero(-9, 9);
          a = rng.int(2, 5);
          b = rng.nonZero(-9, 9);
        } while (r === s || gcd(a, b) !== 1);
        const c = rng.int(2, 6);
        const eq = `${c}${lf(1, -r)}${lf(a, b)}${lf(1, -s)} = 0`;
        const mid = Q.of(-b, a);
        return solvedSet(
          [`Solve $${eq}$.`, `解方程 $${eq}$。`],
          [String(r), num(mid), String(s)],
          [
            [
              ["Drop the constant factor", "去掉常数因式"],
              [`$${c}$ is never zero, so one of the other factors must be zero.`, `$${c}$ 永远不为零，所以其他因式中必有一个为零。`],
            ],
            [
              ["Solve each factor", "逐个因式求解"],
              ["Set each factor equal to zero:", "令每个因式等于零："],
              [
                `${linear(1, -r)} = 0 \\Rightarrow x = ${r}`,
                `${linear(a, b)} = 0 \\Rightarrow x = ${num(mid)}`,
                `${linear(1, -s)} = 0 \\Rightarrow x = ${s}`,
              ],
            ],
          ],
          [
            `At $x = ${num(mid)}$ the factor $${linear(a, b)}$ is $${a} \\times ${paren(mid)}${signed(b)} = 0$, so the whole product is $0$.`,
            `当 $x = ${num(mid)}$ 时，因式 $${linear(a, b)}$ 等于 $${a} \\times ${paren(mid)}${signed(b)} = 0$，所以整个乘积为 $0$。`,
          ],
          [
            [
              [String(-r), num(Q.of(b, a)), String(-s)],
              `This changes every sign. $${linear(1, -r)} = 0$ gives $x = ${r}$.`,
              `这里把每个符号都弄反了。$${linear(1, -r)} = 0$ 得 $x = ${r}$。`,
            ],
            [[String(r), String(s)], `This misses the solution from $${linear(a, b)} = 0$.`, `这里漏掉了 $${linear(a, b)} = 0$ 给出的解。`],
            [
              [String(r), num(mid), String(s), String(c)],
              `This counts $${c}$ as a solution. A constant factor is never zero and gives no solution.`,
              `这里把 $${c}$ 当成了解。常数因式永远不为零，不给出解。`,
            ],
            [
              [String(r), String(-b), String(s)],
              `This forgets to divide by $${a}$: $${linear(a, b)} = 0$ gives $x = ${num(mid)}$.`,
              `这里忘了除以 $${a}$：$${linear(a, b)} = 0$ 得 $x = ${num(mid)}$。`,
            ],
          ],
        );
      },
    ),
    kp(
      "factoring-before-solving",
      t("Factoring before solving", "先分解再求解"),
      t(
        "To use the zero product rule, the equation must be a product equal to zero. For $x^3 = 16x$, move everything to one side, $x^3 - 16x = 0$, and factor: $x(x - 4)(x + 4) = 0$, so $x = 0, 4, -4$. Dividing both sides by $x$ instead would lose the solution $x = 0$.\n\n> **Watch out.** Never divide both sides by $x$: it throws away $x = 0$. Move every term to one side and take out $x$ as a factor instead.",
        "要用零乘积法则，方程必须是乘积等于零的形式。对于 $x^3 = 16x$，先把所有项移到一边得 $x^3 - 16x = 0$，再分解：$x(x - 4)(x + 4) = 0$，所以 $x = 0, 4, -4$。如果两边直接除以 $x$，就会丢掉解 $x = 0$。\n\n> **注意。** 不要两边同除以 $x$：那样会丢掉 $x = 0$。应把所有项移到一边，再提出因式 $x$。",
      ),
      (rng) => {
        const kind = rng.pick(["square", "trinomial"] as const);
        let m = 0;
        let n = 0;
        do {
          m = rng.nonZero(-8, 8);
          n = rng.nonZero(-8, 8);
        } while (m === n);
        const [r, s] = kind === "square" ? [m, -m] : [m, n];
        // x(x - r)(x - s) = x^3 - (r + s)x^2 + rs x
        const lhs = kind === "square" ? "x^3" : poly([1, "x^3"], [-(r + s), "x^2"]);
        const rhs = poly([-r * s, "x"]);
        if (kind === "square" && r < 0) return theZeroProductRuleForSolvingPolynomialEquations.knowledgePoints[1]!.generate(rng);
        const values = ["0", String(r), String(s)];
        const inner = poly([1, "x^2"], [-(r + s), "x"], [r * s, ""]);
        const v = -r * s * r;
        return solvedSet(
          [`Solve $${lhs} = ${rhs}$.`, `解方程 $${lhs} = ${rhs}$。`],
          values,
          [
            [
              ["Move every term to one side", "把所有项移到一边"],
              ["Make the right side $0$:", "让右边为 $0$："],
              [`${poly([1, "x^3"], [-(r + s), "x^2"], [r * s, "x"])} = 0`],
            ],
            [
              ["Factor", "分解因式"],
              ["Take out $x$, then factor what is left:", "提出 $x$，再分解剩下的部分："],
              [`x(${inner}) = 0`, `x${lf(1, -r)}${lf(1, -s)} = 0`],
            ],
            [
              ["Use the zero product rule", "用零乘积法则"],
              ["Each factor gives one solution:", "每个因式给出一个解："],
              [`x = 0, \\quad x = ${r}, \\quad x = ${s}`],
            ],
          ],
          [
            `At $x = ${r}$ both sides equal $${v}$: the left side is $${lhs.replace(/x/g, `(${r})`)}$ and the right side is $${-r * s} \\times ${paren(r)}$. At $x = 0$ both sides are $0$.`,
            `当 $x = ${r}$ 时两边都等于 $${v}$：左边是 $${lhs.replace(/x/g, `(${r})`)}$，右边是 $${-r * s} \\times ${paren(r)}$。当 $x = 0$ 时两边都是 $0$。`,
          ],
          [
            [
              [String(r), String(s)],
              "This loses $x = 0$, which is what dividing both sides by $x$ does.",
              "这里丢掉了 $x = 0$，两边同除以 $x$ 就会这样。",
            ],
            [
              ["0", String(-r), String(-s)],
              `This changes the signs: $${linear(1, -r)} = 0$ gives $x = ${r}$.`,
              `这里符号弄反了：$${linear(1, -r)} = 0$ 得 $x = ${r}$。`,
            ],
            kind === "square"
              ? [
                  [String(r)],
                  `This keeps only $x = ${r}$. Dividing by $x$ loses $0$, and $x^2 = ${r * r}$ also has $x = ${-r}$.`,
                  `这里只保留了 $x = ${r}$。除以 $x$ 丢掉了 $0$，而 $x^2 = ${r * r}$ 还有 $x = ${-r}$。`,
                ]
              : [
                  ["0", String(r)],
                  `This misses $x = ${s}$, from the factor $${lf(1, -s)}$.`,
                  `这里漏掉了因式 $${lf(1, -s)}$ 给出的 $x = ${s}$。`,
                ],
          ],
        );
      },
    ),
  ],
  [
    [
      "The product of three numbers is $0$. Without knowing the numbers, what can you say about them?",
      "三个数的积是 $0$。不知道这三个数，你能说出它们的什么特点？",
    ],
    [
      "At least one of them is $0$: $2 \\times 0 \\times 7 = 0$, while a product of numbers that are all nonzero, such as $2 \\times 5 \\times 7 = 70$, is never $0$.",
      "其中至少有一个是 $0$：$2 \\times 0 \\times 7 = 0$，而都不为零的数相乘，如 $2 \\times 5 \\times 7 = 70$，永远不是 $0$。",
    ],
    [
      "solve a factored polynomial equation, factor before solving, and count the distinct solutions.",
      "解已分解的多项式方程，先分解再求解，并数出不同的解的个数。",
    ],
  ],
);

/** reasoningAboutCoefficientsOfQuadraticsUsingStandardAndFactoredForms connects the coefficients of the two forms. */
export const reasoningAboutCoefficientsOfQuadraticsUsingStandardAndFactoredForms = topic(
  "reasoning-about-coefficients-of-quadratics-using-standard-and-factored-forms",
  t("Reasoning About Coefficients of Quadratics Using Standard and Factored Forms", "利用一般式与交点式推理二次函数的系数"),
  t(
    "Relate the coefficients of $ax^2 + bx + c$ to the factored form $a(x - r)(x - s)$: $b = -a(r + s)$ and $c = ars$.",
    "建立 $ax^2 + bx + c$ 的系数与交点式 $a(x - r)(x - s)$ 的联系：$b = -a(r + s)$，$c = ars$。",
  ),
  ["roots-of-quadratic-functions", "multiplying-polynomials"],
  ["HSA.SSE.A.1", "HSA.APR.B.3"],
  [
    kp(
      "coefficients-from-factored-form",
      t("Coefficients from the factored form", "由交点式求系数"),
      t(
        "Expanding $a(x - r)(x - s)$ gives $ax^2 - a(r + s)x + ars$. So the coefficient of $x$ is $b = -a(r + s)$ and the constant is $c = ars$. Use these to read a coefficient without writing out the whole expansion.\n\n> **Watch out.** The zeros are the numbers that make the factors zero, so $(x - 3)$ gives $r = 3$. Keep the minus sign in $b = -a(r + s)$, and keep $a$ in $c = ars$.",
        "展开 $a(x - r)(x - s)$ 得 $ax^2 - a(r + s)x + ars$。所以 $x$ 的系数为 $b = -a(r + s)$，常数项为 $c = ars$。用这两个式子可以不必完整展开就读出系数。\n\n> **注意。** 零点是使因式为零的数，所以 $(x - 3)$ 给出 $r = 3$。$b = -a(r + s)$ 中的负号不能丢，$c = ars$ 中的 $a$ 也不能丢。",
      ),
      (rng) => {
        const a = rng.nonZero(-4, 5);
        const r = rng.nonZero(-9, 9);
        const s = rng.nonZero(-9, 9);
        const ask = rng.pick(["b", "c"] as const);
        const value = ask === "b" ? -a * (r + s) : a * r * s;
        const f = `${a === 1 ? "" : a === -1 ? "-" : a}${lf(1, -r)}${lf(1, -s)}`;
        const expanded = poly([a, "x^2"], [-a * (r + s), "x"], [a * r * s, ""]);
        return worked(
          [
            `The function $f(x) = ${f}$ is written in the form $f(x) = ax^2 + bx + c$. What is the value of $${ask}$?`,
            `把函数 $f(x) = ${f}$ 写成 $f(x) = ax^2 + bx + c$ 的形式。$${ask}$ 的值是多少？`,
          ],
          value,
          [
            [
              ["Read the leading coefficient and the zeros", "读出二次项系数和零点"],
              ["Compare with $a(x - r)(x - s)$:", "与 $a(x - r)(x - s)$ 比较："],
              [`a = ${a}, \\quad r = ${r}, \\quad s = ${s}`],
            ],
            ask === "b"
              ? [
                  ["Use the formula for b", "用一次项系数公式"],
                  ["The coefficient of $x$ is $-a(r + s)$:", "$x$ 的系数是 $-a(r + s)$："],
                  [`b = -${paren(a)}(${r} + ${paren(s)}) = ${value}`],
                ]
              : [
                  ["Use the formula for c", "用常数项公式"],
                  ["The constant is $ars$:", "常数项是 $ars$："],
                  [`c = ${a} \\times ${paren(r)} \\times ${paren(s)} = ${value}`],
                ],
          ],
          [`Expanding fully, $${f} = ${expanded}$.`, `完整展开得 $${f} = ${expanded}$。`],
          ask === "b"
            ? [
                [a * (r + s), "This drops the minus sign in $b = -a(r + s)$.", "这里丢掉了 $b = -a(r + s)$ 中的负号。"],
                [-(r + s), `This leaves out the leading coefficient $a = ${a}$.`, `这里漏掉了二次项系数 $a = ${a}$。`],
                [
                  -a * (r - s),
                  "This subtracts the zeros. The coefficient $b$ uses their sum.",
                  "这里把两个零点相减了。$b$ 用的是它们的和。",
                ],
              ]
            : [
                [
                  r * s,
                  `This leaves out the leading coefficient: $c = ars$, with $a = ${a}$.`,
                  `这里漏掉了二次项系数：$c = ars$，其中 $a = ${a}$。`,
                ],
                [-a * r * s, "This has the wrong sign. $c = ars$ has no minus sign.", "这里符号错了。$c = ars$ 没有负号。"],
                [
                  a * (r + s),
                  "This uses the sum of the zeros. The constant uses their product.",
                  "这里用了零点的和。常数项用的是它们的积。",
                ],
              ],
        );
      },
    ),
    kp(
      "leading-coefficient-from-intercepts",
      t("The leading coefficient from the intercepts", "由截距求二次项系数"),
      t(
        "If the graph of a quadratic crosses the $x$-axis at $r$ and $s$, it is $f(x) = a(x - r)(x - s)$ for some $a$. The $y$-intercept fixes $a$: $f(0) = a \\cdot rs$, so $a = \\frac{f(0)}{rs}$.\n\n> **Watch out.** The $y$-intercept is $f(0) = a \\times rs$, not $a$ itself: divide it by the product $rs$, not by the sum.",
        "如果二次函数的图像与 $x$ 轴交于 $r$ 和 $s$，那么它可以写成 $f(x) = a(x - r)(x - s)$。$y$ 轴截距确定 $a$：$f(0) = a \\cdot rs$，所以 $a = \\frac{f(0)}{rs}$。\n\n> **注意。** $y$ 轴截距是 $f(0) = a \\times rs$，不是 $a$ 本身：要除以积 $rs$，不是除以和。",
      ),
      (rng) => {
        const a = rng.nonZero(-5, 5);
        const r = rng.nonZero(-8, 8);
        let s = rng.nonZero(-8, 8);
        if (s === r) s = -r === r ? r + 1 : -r;
        const y0 = a * r * s;
        const ask = rng.pick(["a", "b"] as const);
        const value = ask === "a" ? a : -a * (r + s);
        const walk: Walk[] = [
          [
            ["Write the factored form", "写出交点式"],
            ["The zeros give the factors:", "由零点得到因式："],
            [`f(x) = a${lf(1, -r)}${lf(1, -s)}`],
          ],
          [
            ["Use the intercept on the vertical axis", "利用纵轴上的截距"],
            [`Substitute $x = 0$ and set it equal to $${y0}$:`, `代入 $x = 0$，令它等于 $${y0}$：`],
            [`f(0) = a \\times ${paren(r)} \\times ${paren(s)} = ${term(r * s, "a")} = ${y0}`, `a = ${a}`],
          ],
        ];
        if (ask === "b")
          walk.push([
            ["Find b", "求一次项系数"],
            ["The coefficient of $x$ is $-a(r + s)$:", "$x$ 的系数是 $-a(r + s)$："],
            [`b = -${paren(a)} \\times ${paren(r + s)} = ${value}`],
          ]);
        const expanded = poly([a, "x^2"], [-a * (r + s), "x"], [y0, ""]);
        return worked(
          [
            `The graph of $f(x) = ax^2 + bx + c$ crosses the $x$-axis at $x = ${r}$ and $x = ${s}$ and crosses the $y$-axis at $y = ${y0}$. What is the value of $${ask}$?`,
            `$f(x) = ax^2 + bx + c$ 的图像与 $x$ 轴交于 $x = ${r}$ 和 $x = ${s}$，与 $y$ 轴交于 $y = ${y0}$。$${ask}$ 的值是多少？`,
          ],
          value,
          walk,
          [
            `$f(x) = ${expanded}$ has constant term $${y0}$, and $f(${r}) = ${a} \\times 0 \\times ${paren(r - s)} = 0$.`,
            `$f(x) = ${expanded}$ 的常数项是 $${y0}$，而 $f(${r}) = ${a} \\times 0 \\times ${paren(r - s)} = 0$。`,
          ],
          ask === "a"
            ? [
                [
                  -a,
                  `This has the wrong sign: $${term(r * s, "a")} = ${y0}$ gives $a = ${a}$.`,
                  `这里符号错了：$${term(r * s, "a")} = ${y0}$ 得 $a = ${a}$。`,
                ],
                [
                  y0,
                  `This is $f(0)$, the intercept itself. Divide it by $rs = ${r * s}$.`,
                  `这是 $f(0)$，即截距本身。还要除以 $rs = ${r * s}$。`,
                ],
                [
                  Q.of(y0, r + s || 1),
                  "This divides by the sum of the zeros. $f(0) = a \\times rs$ uses their product.",
                  "这里除以了零点的和。$f(0) = a \\times rs$ 用的是它们的积。",
                ],
              ]
            : [
                [a * (r + s), "This drops the minus sign in $b = -a(r + s)$.", "这里丢掉了 $b = -a(r + s)$ 中的负号。"],
                [-(r + s), `This leaves out $a = ${a}$.`, `这里漏掉了 $a = ${a}$。`],
                [y0, "This is the constant $c$, the intercept on the $y$-axis, not $b$.", "这是常数项 $c$，即 $y$ 轴上的截距，不是 $b$。"],
              ],
        );
      },
    ),
  ],
  [
    [
      "Someone asks for the constant term of $2(x - 1)(x - 3)$. Can you give it without multiplying everything out?",
      "有人问 $2(x - 1)(x - 3)$ 的常数项是多少。不把它全部乘开，你能说出来吗？",
    ],
    [
      "It is $2 \\times (-1) \\times (-3) = 6$, and expanding fully gives $2x^2 - 8x + 6$.",
      "常数项是 $2 \\times (-1) \\times (-3) = 6$，完整展开得 $2x^2 - 8x + 6$。",
    ],
    [
      "read the coefficients from the factored form, find the leading coefficient from the intercepts, and find the sum of the zeros.",
      "由交点式读出系数，由截距求二次项系数，并求零点之和。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Quadratic functions

/** fittingQuadraticFunctionsToDataUsingVertexForm finds a quadratic through a vertex and another data point. */
export const fittingQuadraticFunctionsToDataUsingVertexForm = topic(
  "fitting-quadratic-functions-to-data-using-vertex-form",
  t("Fitting Quadratic Functions to Data Using Vertex Form", "用顶点式拟合二次函数"),
  t(
    "Find the quadratic $a(x - h)^2 + k$ with a given vertex that passes through another data point, and use it to predict values.",
    "求以给定点为顶点、并经过另一个数据点的二次函数 $a(x - h)^2 + k$，再用它进行预测。",
  ),
  ["writing-the-equation-of-a-parabola-in-vertex-form"],
  ["HSF.BF.A.1", "HSS.ID.B.6"],
  [
    kp(
      "the-leading-coefficient-from-a-point",
      t("The leading coefficient from a point", "由一个点求二次项系数"),
      t(
        "If the vertex is $(h, k)$, the function is $f(x) = a(x - h)^2 + k$ and only $a$ is unknown. Substitute the other point $(x_1, y_1)$: $y_1 = a(x_1 - h)^2 + k$, so $a = \\frac{y_1 - k}{(x_1 - h)^2}$.\n\n> **Watch out.** Subtract $k$ before dividing, and divide by the square $(x_1 - h)^2$, not by the distance $x_1 - h$ itself.",
        "如果顶点是 $(h, k)$，函数就是 $f(x) = a(x - h)^2 + k$，只有 $a$ 未知。代入另一个点 $(x_1, y_1)$：$y_1 = a(x_1 - h)^2 + k$，所以 $a = \\frac{y_1 - k}{(x_1 - h)^2}$。\n\n> **注意。** 先减去 $k$ 再除，而且要除以平方 $(x_1 - h)^2$，不是除以距离 $x_1 - h$ 本身。",
      ),
      (rng) => {
        const h = rng.int(1, 10);
        const k = rng.nonZero(-20, 60);
        const a = rng.pick([Q.of(-2), Q.of(-1), Q.of(-1, 2), Q.of(1, 2), Q.of(1), Q.of(2), Q.of(3), Q.of(-3)]);
        let d = rng.pick([-4, -3, -2, 2, 3, 4]);
        if (a.d === 2n && d % 2 !== 0) d *= 2;
        const x1 = h + d;
        const y1 = a.mul(Q.of(d * d)).add(Q.of(k));
        const rise = y1.sub(Q.of(k));
        return worked(
          [
            `A quadratic model $f(x) = a(x - h)^2 + k$ has its vertex at $(${h}, ${k})$ and passes through the data point $(${x1}, ${y1.toLatex()})$. What is $a$?`,
            `二次模型 $f(x) = a(x - h)^2 + k$ 的顶点为 $(${h}, ${k})$，并经过数据点 $(${x1}, ${y1.toLatex()})$。$a$ 是多少？`,
          ],
          a,
          [
            [
              ["Substitute the point", "代入数据点"],
              [
                `Put $(${x1}, ${y1.toLatex()})$ into $f(x) = a(x - ${h})^2 + ${paren(k)}$:`,
                `把 $(${x1}, ${y1.toLatex()})$ 代入 $f(x) = a(x - ${h})^2 + ${paren(k)}$：`,
              ],
              [`${y1.toLatex()} = a(${x1} - ${h})^2 + ${paren(k)} = ${d * d}a + ${paren(k)}`],
            ],
            [
              ["Solve for a", "解出二次项系数"],
              [`Subtract $${paren(k)}$, then divide by $${d * d}$:`, `减去 $${paren(k)}$，再除以 $${d * d}$：`],
              [`${term(d * d, "a")} = ${rise.toLatex()}`, `a = \\frac{${rise.toLatex()}}{${d * d}} = ${a.toLatex()}`],
            ],
          ],
          [
            `$${paren(a)} \\times (${x1} - ${h})^2 + ${paren(k)} = ${paren(a)} \\times ${d * d} + ${paren(k)} = ${y1.toLatex()}$, the data point.`,
            `$${paren(a)} \\times (${x1} - ${h})^2 + ${paren(k)} = ${paren(a)} \\times ${d * d} + ${paren(k)} = ${y1.toLatex()}$，正是那个数据点。`,
          ],
          [
            [
              rise.div(Q.of(d)),
              `This divides by $x_1 - h = ${d}$ instead of its square, $${d * d}$.`,
              `这里除以了 $x_1 - h = ${d}$，应该除以它的平方 $${d * d}$。`,
            ],
            [rise, `This forgets to divide by $(x_1 - h)^2 = ${d * d}$.`, `这里忘了除以 $(x_1 - h)^2 = ${d * d}$。`],
            [y1.div(Q.of(d * d)), `This forgets to subtract $k = ${k}$ before dividing.`, `这里在除之前忘了减去 $k = ${k}$。`],
          ],
        );
      },
    ),
    kp(
      "predicting-with-a-vertex-form-model",
      t("Predicting with the model", "用模型进行预测"),
      t(
        "Once $a$ is known, the model predicts the output at any input. The vertex is the highest or lowest point, and points at equal distances on either side of it have equal outputs, which is a quick check on a prediction.\n\n> **Watch out.** The model squares the distance from the vertex: use $(t - h)^2$, not $t - h$. And a model is a parabola, so do not move along a straight line from a known point.",
        "求出 $a$ 后，模型就能预测任何输入对应的输出。顶点是最高点或最低点，与顶点等距的两侧的点输出相等，这可以用来快速检验预测。\n\n> **注意。** 模型要把到顶点的距离平方：用 $(t - h)^2$，不是 $t - h$。模型是抛物线，不能从已知点沿直线推算。",
      ),
      (rng) => {
        const h = rng.int(1, 8);
        const k = rng.int(20, 90);
        const a = -rng.int(1, 4);
        const d = rng.nonZero(-3, 3);
        const y1 = a * d * d + k;
        const e = rng.nonZero(-5, 5);
        const value = a * e * e + k;
        return worked(
          [
            `The height of a ball, in feet, is modeled by a quadratic function of time $t$ in seconds. The greatest height, $${k}$ feet, is reached at $t = ${h}$, and at $t = ${h + d}$ the height is $${y1}$ feet. According to the model, what is the height at $t = ${h + e}$?`,
            `一个球的高度（英尺）用时间 $t$（秒）的二次函数来建模。在 $t = ${h}$ 时达到最大高度 $${k}$ 英尺，在 $t = ${h + d}$ 时高度为 $${y1}$ 英尺。根据该模型，$t = ${h + e}$ 时的高度是多少？`,
          ],
          value,
          [
            [
              ["Find a", "求二次项系数"],
              [
                `The vertex is $(${h}, ${k})$, so the model is $h(t) = a(t - ${h})^2 + ${k}$. Use the second point:`,
                `顶点是 $(${h}, ${k})$，所以模型是 $h(t) = a(t - ${h})^2 + ${k}$。利用第二个点：`,
              ],
              [`${y1} = a(${h + d} - ${h})^2 + ${k} = ${d * d}a + ${k}`, `a = ${a}`],
            ],
            [
              ["Predict", "预测"],
              [`Substitute $t = ${h + e}$:`, `代入 $t = ${h + e}$：`],
              [`h(${h + e}) = ${a}(${h + e} - ${h})^2 + ${k} = ${a} \\times ${e * e} + ${k} = ${value}`],
            ],
          ],
          [
            `$t = ${h - e}$ is just as far from the vertex, and $${a} \\times (${h - e} - ${h})^2 + ${k} = ${value}$ too, below the greatest height $${k}$.`,
            `$t = ${h - e}$ 到顶点的距离相同，$${a} \\times (${h - e} - ${h})^2 + ${k}$ 也等于 $${value}$，低于最大高度 $${k}$。`,
          ],
          [
            [
              a * e + k,
              `This leaves out the square: the model uses $(t - ${h})^2 = ${e * e}$.`,
              `这里漏了平方：模型用的是 $(t - ${h})^2 = ${e * e}$。`,
            ],
            [
              -a * e * e + k,
              `This adds instead of subtracting. The ball falls away from its greatest height, so $a = ${a}$ is negative.`,
              `这里加了，应该减。球离开最高点后下降，所以 $a = ${a}$ 是负数。`,
            ],
            [
              y1 + (e - d) * a,
              "This moves along a straight line from the known point, but the model is a parabola.",
              "这里从已知点沿直线推算，但模型是抛物线。",
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A ball reaches its greatest height, $50$ feet, at $t = 2$ seconds, and at $t = 1$ it is $46$ feet up. How high is it at $t = 3$?",
      "一个球在 $t = 2$ 秒时达到最大高度 $50$ 英尺，在 $t = 1$ 时高 $46$ 英尺。$t = 3$ 时它有多高？",
    ],
    [
      "Also $46$ feet: $t = 3$ is as far from the vertex as $t = 1$, and the model $-4(t - 2)^2 + 50$ gives $46$ at both.",
      "也是 $46$ 英尺：$t = 3$ 与 $t = 1$ 到顶点的距离相同，模型 $-4(t - 2)^2 + 50$ 在两处都给出 $46$。",
    ],
    [
      "find the leading coefficient from a point, predict with the model, and find the matching point by symmetry.",
      "由一个点求二次项系数，用模型预测，并由对称性找对应点。",
    ],
  ],
);

/** reasoningAboutCoefficientsOfQuadraticsUsingSymmetry uses equal outputs to locate the axis of symmetry. */
export const reasoningAboutCoefficientsOfQuadraticsUsingSymmetry = topic(
  "reasoning-about-coefficients-of-quadratics-using-symmetry",
  t("Reasoning About Coefficients of Quadratics Using Symmetry", "利用对称性推理二次函数的系数"),
  t(
    "Use two inputs with equal outputs to find the axis of symmetry of a parabola, and from it the coefficient $b$.",
    "利用输出相等的两个输入求抛物线的对称轴，再由对称轴求系数 $b$。",
  ),
  ["the-axis-of-symmetry-of-a-parabola"],
  ["HSF.IF.C.7", "HSF.IF.B.4"],
  [
    kp(
      "the-axis-from-equal-outputs",
      t("The axis from equal outputs", "由相等的输出求对称轴"),
      t(
        "A parabola is symmetric about its axis, so two inputs with the same output lie at equal distances on either side of it. If $f(p) = f(q)$ with $p \\ne q$, the axis is the vertical line halfway between them, $x = \\frac{p + q}{2}$, and the vertex has that $x$-coordinate.\n\n> **Watch out.** The axis is the midpoint $\\frac{p + q}{2}$: not the sum $p + q$, and not the distance $q - p$ between the inputs.",
        "抛物线关于对称轴对称，所以输出相同的两个输入位于对称轴两侧、到它的距离相等。若 $f(p) = f(q)$ 且 $p \\ne q$，对称轴就是它们正中间的竖直线 $x = \\frac{p + q}{2}$，顶点的 $x$ 坐标也是它。\n\n> **注意。** 对称轴是中点 $\\frac{p + q}{2}$：不是和 $p + q$，也不是两个输入之间的距离 $q - p$。",
      ),
      (rng) => {
        const h = Q.of(rng.int(-16, 16), 2);
        const d = Q.of(rng.int(1, 9), 2);
        const p = h.sub(d);
        const q = h.add(d);
        if (!p.isInteger() || !q.isInteger()) return reasoningAboutCoefficientsOfQuadraticsUsingSymmetry.knowledgePoints[0]!.generate(rng);
        const y = rng.int(-20, 20);
        return worked(
          [
            `For a quadratic function $f$, $f(${p.toLatex()}) = ${y}$ and $f(${q.toLatex()}) = ${y}$. What is the $x$-coordinate of the vertex of the graph of $f$?`,
            `对于二次函数 $f$，$f(${p.toLatex()}) = ${y}$，$f(${q.toLatex()}) = ${y}$。$f$ 的图像的顶点的 $x$ 坐标是多少？`,
          ],
          h,
          [
            [
              ["Notice the equal outputs", "注意相等的输出"],
              [
                `Both inputs give $${y}$, so they are mirror images across the axis of symmetry.`,
                `两个输入都给出 $${y}$，所以它们关于对称轴互为镜像。`,
              ],
            ],
            [
              ["Find the midpoint", "求中点"],
              ["The axis, and the vertex, are halfway between them:", "对称轴和顶点都在它们正中间："],
              [`x = \\frac{${p.toLatex()} + ${paren(q)}}{2} = ${h.toLatex()}`],
            ],
          ],
          [
            `Both inputs are $${d.toLatex()}$ from $${h.toLatex()}$: $${h.toLatex()} - ${d.toLatex()} = ${p.toLatex()}$ and $${h.toLatex()} + ${d.toLatex()} = ${q.toLatex()}$.`,
            `两个输入到 $${h.toLatex()}$ 的距离都是 $${d.toLatex()}$：$${h.toLatex()} - ${d.toLatex()} = ${p.toLatex()}$，$${h.toLatex()} + ${d.toLatex()} = ${q.toLatex()}$。`,
          ],
          [
            [
              q.sub(p),
              "This is the distance between the inputs, not the point halfway between them.",
              "这是两个输入之间的距离，不是它们的中点。",
            ],
            [p.add(q), "This adds the inputs but does not divide by $2$.", "这里把两个输入相加了，却没有除以 $2$。"],
            [Q.of(y), "This is the output at the two inputs, not an $x$-coordinate.", "这是两个输入处的输出，不是 $x$ 坐标。"],
            [d, "This is half the distance between the inputs, not the midpoint.", "这是两个输入之间距离的一半，不是中点。"],
          ],
        );
      },
    ),
    kp(
      "b-from-the-axis",
      t("The coefficient $b$ from the axis", "由对称轴求系数 $b$"),
      t(
        "For $f(x) = ax^2 + bx + c$ the axis of symmetry is $x = -\\frac{b}{2a}$. So if symmetry places the axis at $x = h$, then $b = -2ah$. The constant $c$ does not affect the axis, because it only moves the graph up or down.\n\n> **Watch out.** From $x = -\\frac{b}{2a}$, $b = -2ah$: keep the minus sign, the factor $2$ and the factor $a$.",
        "对于 $f(x) = ax^2 + bx + c$，对称轴为 $x = -\\frac{b}{2a}$。所以如果由对称性得到对称轴在 $x = h$，那么 $b = -2ah$。常数 $c$ 不影响对称轴，因为它只让图像上下移动。\n\n> **注意。** 由 $x = -\\frac{b}{2a}$ 得 $b = -2ah$：负号、因数 $2$ 和因数 $a$ 都不能丢。",
      ),
      (rng) => {
        const a = rng.nonZero(-4, 4);
        const h = rng.nonZero(-8, 8);
        const d = rng.int(1, 6);
        const c = rng.int(-15, 15);
        const value = -2 * a * h;
        return worked(
          [
            `The function $f(x) = ${a === 1 ? "" : a === -1 ? "-" : a}x^2 + bx ${c < 0 ? "-" : "+"} ${Math.abs(c)}$ satisfies $f(${h - d}) = f(${h + d})$. What is the value of $b$?`,
            `函数 $f(x) = ${a === 1 ? "" : a === -1 ? "-" : a}x^2 + bx ${c < 0 ? "-" : "+"} ${Math.abs(c)}$ 满足 $f(${h - d}) = f(${h + d})$。$b$ 的值是多少？`,
          ],
          value,
          [
            [
              ["Find the axis", "求对称轴"],
              [
                "Equal outputs sit at equal distances from the axis, so it is halfway between the inputs:",
                "输出相等的点到对称轴的距离相等，所以对称轴在两个输入的正中间：",
              ],
              [`x = \\frac{${h - d} + ${paren(h + d)}}{2} = ${h}`],
            ],
            [
              ["Solve for b", "解出一次项系数"],
              [`The axis is $x = -\\frac{b}{2a}$ with $a = ${a}$:`, `对称轴是 $x = -\\frac{b}{2a}$，其中 $a = ${a}$：`],
              [`-\\frac{b}{2 \\times ${paren(a)}} = ${h}`, `b = -2 \\times ${paren(a)} \\times ${paren(h)} = ${value}`],
            ],
          ],
          [
            `With $b = ${value}$: $-\\frac{b}{2a} = -\\frac{${value}}{${2 * a}} = ${h}$, halfway between $${h - d}$ and $${h + d}$.`,
            `当 $b = ${value}$ 时：$-\\frac{b}{2a} = -\\frac{${value}}{${2 * a}} = ${h}$，正好在 $${h - d}$ 与 $${h + d}$ 的正中间。`,
          ],
          [
            [2 * a * h, "This drops the minus sign in $b = -2ah$.", "这里丢掉了 $b = -2ah$ 中的负号。"],
            [-a * h, "This forgets the factor $2$ in $-\\frac{b}{2a}$.", "这里忘了 $-\\frac{b}{2a}$ 中的因数 $2$。"],
            [h, `This is the axis, $x = ${h}$, not the coefficient $b$.`, `这是对称轴 $x = ${h}$，不是系数 $b$。`],
            [-2 * h, `This leaves out $a = ${a}$.`, `这里漏掉了 $a = ${a}$。`],
          ],
        );
      },
    ),
  ],
  [
    [
      "A fountain's jet is at the same height $1$ metre and $5$ metres from the nozzle. How far from the nozzle is the top of the jet?",
      "喷泉的水柱在离喷嘴 $1$ 米和 $5$ 米处高度相同。水柱的最高点离喷嘴多远？",
    ],
    [
      "$3$ metres, halfway: $\\frac{1 + 5}{2} = 3$, and both points are $2$ metres from it.",
      "$3$ 米，在正中间：$\\frac{1 + 5}{2} = 3$，两个点到它的距离都是 $2$ 米。",
    ],
    [
      "find the axis from equal outputs, find the coefficient $b$ from the axis, and find the other zero from the axis.",
      "由相等的输出求对称轴，由对称轴求系数 $b$，并由对称轴求另一个零点。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Nonlinear systems

/** solvingSystemsOfNonlinearEquationsByIdentifyingStructure combines nonlinear equations without solving for each variable. */
export const solvingSystemsOfNonlinearEquationsByIdentifyingStructure = topic(
  "solving-systems-of-nonlinear-equations-by-identifying-structure",
  t("Solving Systems of Nonlinear Equations by Identifying Structure", "通过识别结构解非线性方程组"),
  t(
    "Add or subtract whole equations, or use identities such as $(x + y)^2 = x^2 + 2xy + y^2$, to find a requested quantity directly.",
    "通过整体相加减方程，或利用 $(x + y)^2 = x^2 + 2xy + y^2$ 这样的恒等式，直接求出所要的量。",
  ),
  ["solving-systems-of-nonlinear-equations", "solving-systems-of-linear-equations-by-identifying-structure"],
  ["HSA.REI.C.7", "HSA.SSE.A.2"],
  [
    kp(
      "eliminating-squares",
      t("Eliminating squares", "消去平方项"),
      t(
        "In a system such as $x^2 + y^2 = 41$ and $x^2 - y^2 = 9$, treat $x^2$ and $y^2$ as the unknowns. Adding the equations eliminates $y^2$: $2x^2 = 50$, so $x^2 = 25$. Often the question asks only for $x^2$ or $y^2$, and no square root is needed.\n\n> **Watch out.** When the question asks for $x^2$, stop before taking a square root. And after adding, divide by the whole coefficient of $x^2$.",
        "在 $x^2 + y^2 = 41$、$x^2 - y^2 = 9$ 这样的方程组中，把 $x^2$ 和 $y^2$ 看作未知量。两式相加消去 $y^2$：$2x^2 = 50$，所以 $x^2 = 25$。问题常常只问 $x^2$ 或 $y^2$，不需要开平方。\n\n> **注意。** 题目问 $x^2$ 时，不要再开平方。两式相加以后，要除以 $x^2$ 的整个系数。",
      ),
      (rng) => {
        const X = rng.int(1, 12);
        const Y = rng.int(1, 12);
        const p = rng.int(1, 3);
        const ask = rng.pick(["x^2", "y^2"] as const);
        const eq1 = `${p === 1 ? "" : p}x^2 + y^2 = ${p * X * X + Y * Y}`;
        const eq2 = `${p === 1 ? "" : p}x^2 - y^2 = ${p * X * X - Y * Y}`;
        const value = ask === "x^2" ? X * X : Y * Y;
        const walk: Walk[] =
          ask === "x^2"
            ? [
                [["Add the equations", "两式相加"], ["Adding eliminates $y^2$:", "相加消去 $y^2$："], [`${2 * p}x^2 = ${2 * p * X * X}`]],
                [["Divide", "两边相除"], [`Divide both sides by $${2 * p}$:`, `两边除以 $${2 * p}$：`], [`x^2 = ${X * X}`]],
              ]
            : [
                [
                  ["Subtract the equations", "两式相减"],
                  ["Subtracting the second from the first eliminates $x^2$:", "第一个方程减去第二个，消去 $x^2$："],
                  [`2y^2 = ${2 * Y * Y}`],
                ],
                [["Divide", "两边相除"], ["Divide both sides by $2$:", "两边除以 $2$："], [`y^2 = ${Y * Y}`]],
              ];
        return worked(
          [`If $${eq1}$ and $${eq2}$, what is the value of $${ask}$?`, `若 $${eq1}$，$${eq2}$，则 $${ask}$ 的值是多少？`],
          value,
          walk,
          [
            `With $x^2 = ${X * X}$ and $y^2 = ${Y * Y}$: $${p * X * X} + ${Y * Y} = ${p * X * X + Y * Y}$ and $${p * X * X} - ${Y * Y} = ${p * X * X - Y * Y}$.`,
            `当 $x^2 = ${X * X}$，$y^2 = ${Y * Y}$ 时：$${p * X * X} + ${Y * Y} = ${p * X * X + Y * Y}$，$${p * X * X} - ${Y * Y} = ${p * X * X - Y * Y}$。`,
          ],
          ask === "x^2"
            ? [
                [X, "This is $x$, but the question asks for $x^2$.", "这是 $x$，但题目问的是 $x^2$。"],
                [p * X * X, `This is $${p}x^2$. Divide by $${p}$ as well.`, `这是 $${p}x^2$。还要除以 $${p}$。`],
                [
                  2 * p * X * X,
                  `This is $${2 * p}x^2$, the sum of the equations. Divide by $${2 * p}$.`,
                  `这是两式之和 $${2 * p}x^2$。还要除以 $${2 * p}$。`,
                ],
              ]
            : [
                [Y, "This is $y$, but the question asks for $y^2$.", "这是 $y$，但题目问的是 $y^2$。"],
                [2 * Y * Y, "This is $2y^2$. Divide by $2$.", "这是 $2y^2$。还要除以 $2$。"],
                [
                  p * X * X,
                  `This is $${p === 1 ? "" : p}x^2$, the other unknown, not $y^2$.`,
                  `这是另一个未知量 $${p === 1 ? "" : p}x^2$，不是 $y^2$。`,
                ],
              ],
        );
      },
    ),
    kp(
      "using-the-square-of-a-sum",
      t("Using the square of a sum", "利用和的平方"),
      t(
        "When a system gives $x + y$ and $xy$, the identity $(x + y)^2 = x^2 + 2xy + y^2$ gives $x^2 + y^2 = (x + y)^2 - 2xy$ without finding $x$ and $y$. Likewise $(x - y)^2 = (x + y)^2 - 4xy$. Look for these identities whenever the question asks for a symmetric combination of the variables rather than the variables themselves.\n\n> **Watch out.** $(x + y)^2$ is not $x^2 + y^2$: it also contains $2xy$, which must be subtracted. For $(x - y)^2$, subtract $4xy$.",
        "当方程组给出 $x + y$ 与 $xy$ 时，利用恒等式 $(x + y)^2 = x^2 + 2xy + y^2$ 可得 $x^2 + y^2 = (x + y)^2 - 2xy$，而不必求出 $x$ 和 $y$。同理 $(x - y)^2 = (x + y)^2 - 4xy$。当题目问的是变量的对称组合而不是变量本身时，就要想到这些恒等式。\n\n> **注意。** $(x + y)^2$ 不等于 $x^2 + y^2$：它还含有 $2xy$，要减去。求 $(x - y)^2$ 时要减去 $4xy$。",
      ),
      (rng) => {
        const S = rng.nonZero(-12, 12);
        // Real x and y exist only when the product is at most the square of half the sum.
        const drawn = rng.int(-30, Math.min(30, Math.floor((S * S) / 4)));
        const P = drawn === 0 ? -6 : drawn;
        const ask = rng.pick(["x^2 + y^2", "(x - y)^2"] as const);
        const value = ask === "x^2 + y^2" ? S * S - 2 * P : S * S - 4 * P;
        if (value < 0) return solvingSystemsOfNonlinearEquationsByIdentifyingStructure.knowledgePoints[1]!.generate(rng);
        const sum = ask === "x^2 + y^2";
        const n = sum ? 2 : 4;
        return worked(
          [`If $x + y = ${S}$ and $xy = ${P}$, what is the value of $${ask}$?`, `若 $x + y = ${S}$，$xy = ${P}$，则 $${ask}$ 的值是多少？`],
          value,
          [
            [
              ["Pick the identity", "选择恒等式"],
              [`Expanding $(x + y)^2 = x^2 + 2xy + y^2$ gives:`, `由 $(x + y)^2 = x^2 + 2xy + y^2$ 得：`],
              [sum ? "x^2 + y^2 = (x + y)^2 - 2xy" : "(x - y)^2 = x^2 + y^2 - 2xy = (x + y)^2 - 4xy"],
            ],
            [
              ["Substitute", "代入"],
              [`Use $x + y = ${S}$ and $xy = ${P}$:`, `代入 $x + y = ${S}$，$xy = ${P}$：`],
              [`${ask} = ${paren(S)}^2 - ${n} \\times ${paren(P)} = ${S * S} - ${paren(n * P)} = ${value}`],
            ],
          ],
          [
            `Adding back: $${value} + ${paren(n * P)} = ${S * S} = ${paren(S)}^2$, which is $(x + y)^2$ as it should be.`,
            `加回去：$${value} + ${paren(n * P)} = ${S * S} = ${paren(S)}^2$，正是 $(x + y)^2$。`,
          ],
          sum
            ? [
                [S * S, "This is $(x + y)^2$, which still contains $2xy$.", "这是 $(x + y)^2$，其中还含有 $2xy$。"],
                [S * S + 2 * P, "This adds $2xy$ instead of subtracting it.", "这里加上了 $2xy$，应该减去。"],
                [
                  S * S - P,
                  "This subtracts $xy$ only once. $(x + y)^2$ contains $2xy$.",
                  "这里只减了一个 $xy$。$(x + y)^2$ 中含有 $2xy$。",
                ],
              ]
            : [
                [
                  S * S - 2 * P,
                  "This is $x^2 + y^2$. $(x - y)^2$ subtracts another $2xy$.",
                  "这是 $x^2 + y^2$。$(x - y)^2$ 还要再减去 $2xy$。",
                ],
                [S * S, "This is $(x + y)^2$, not $(x - y)^2$.", "这是 $(x + y)^2$，不是 $(x - y)^2$。"],
                [S * S + 4 * P, "This adds $4xy$ instead of subtracting it.", "这里加上了 $4xy$，应该减去。"],
              ],
        );
      },
    ),
  ],
  [
    [
      "Two numbers add to $7$ and multiply to $12$. Can you find the sum of their squares without finding the numbers?",
      "两个数的和是 $7$，积是 $12$。不求出这两个数，你能求出它们的平方和吗？",
    ],
    [
      "$7^2 - 2 \\times 12 = 25$; the numbers are in fact $3$ and $4$, and $9 + 16 = 25$.",
      "$7^2 - 2 \\times 12 = 25$；这两个数其实是 $3$ 和 $4$，而 $9 + 16 = 25$。",
    ],
    [
      "eliminate squares by adding or subtracting equations, use the square of a sum, and find a sum from a difference of squares.",
      "通过方程相加减消去平方项，利用和的平方，并由平方差求和。",
    ],
  ],
);

/** determiningUnknownParametersInQuadraticSystemsWithOneIntersectionPoint makes a line tangent to a parabola. */
export const determiningUnknownParametersInQuadraticSystemsWithOneIntersectionPoint = topic(
  "determining-unknown-parameters-in-quadratic-systems-with-one-intersection-point",
  t("Determining Unknown Parameters in Quadratic Systems With One Intersection Point", "确定恰有一个交点的二次方程组中的未知参数"),
  t(
    "Find the parameter for which a line meets a parabola at exactly one point, by setting the discriminant of the combined equation to zero.",
    "令合并后方程的判别式为零，求使直线与抛物线恰有一个交点的参数。",
  ),
  ["finding-intersections-of-lines-and-quadratic-functions"],
  ["HSA.REI.C.7", "HSA.REI.B.4"],
  [
    kp(
      "a-horizontal-line-through-the-vertex",
      t("A horizontal line meeting a parabola once", "与抛物线只交于一点的水平直线"),
      t(
        "A horizontal line $y = k$ meets a parabola exactly once only at the vertex. So for $y = x^2 + bx + c$, complete the square, $y = \\left(x + \\frac{b}{2}\\right)^2 + c - \\frac{b^2}{4}$, and the line must be $y = c - \\frac{b^2}{4}$.\n\n> **Watch out.** $k$ is the height of the vertex, its $y$-coordinate: not its $x$-coordinate, and not the constant term of the expanded form.",
        "水平直线 $y = k$ 只有经过顶点时才与抛物线恰交于一点。所以对于 $y = x^2 + bx + c$，配方得 $y = \\left(x + \\frac{b}{2}\\right)^2 + c - \\frac{b^2}{4}$，直线必须是 $y = c - \\frac{b^2}{4}$。\n\n> **注意。** $k$ 是顶点的高度，即它的 $y$ 坐标：不是它的 $x$ 坐标，也不是展开式的常数项。",
      ),
      (rng) => {
        const a = rng.pick([1, 1, -1, 2, -2]);
        const h = rng.nonZero(-8, 8);
        const k = rng.int(-30, 30);
        // y = a(x - h)^2 + k
        const f = poly([a, "x^2"], [-2 * a * h, "x"], [a * h * h + k, ""]);
        const vertex = `${a === 1 ? "" : a === -1 ? "-" : a}${lf(1, -h)}^2${signed(k)}`;
        return worked(
          [
            `In the system $y = ${f}$ and $y = k$, $k$ is a constant. For what value of $k$ does the system have exactly one solution?`,
            `在方程组 $y = ${f}$ 与 $y = k$ 中，$k$ 是常数。当 $k$ 取何值时方程组恰有一个解？`,
          ],
          k,
          [
            [["Complete the square", "配方"], ["Write the parabola in vertex form:", "把抛物线写成顶点式："], [`y = ${f} = ${vertex}`]],
            [
              ["Use the vertex", "利用顶点"],
              [
                `The vertex is $(${h}, ${k})$, and a horizontal line meets the parabola once only there:`,
                `顶点是 $(${h}, ${k})$，水平直线只有经过顶点时才与抛物线交于一点：`,
              ],
              [`k = ${k}`],
            ],
          ],
          [
            `Setting $${vertex} = ${k}$ gives $${lf(1, -h)}^2 = 0$, so only $x = ${h}$ works.`,
            `令 $${vertex} = ${k}$，得 $${lf(1, -h)}^2 = 0$，所以只有 $x = ${h}$ 成立。`,
          ],
          [
            [
              a * h * h + k,
              "This is the constant term of the expanded form, where the parabola crosses the $y$-axis, not the vertex.",
              "这是展开式的常数项，即抛物线与 $y$ 轴的交点，不是顶点。",
            ],
            [
              k + h * h * (a > 0 ? -1 : 1),
              `This shifts the vertex height by $${h * h}$. Completing the square already gives the height: $${k}$.`,
              `这里把顶点高度又移动了 $${h * h}$。配方后得到的就是高度：$${k}$。`,
            ],
            [
              h,
              "This is the $x$-coordinate of the vertex. The line $y = k$ needs its $y$-coordinate.",
              "这是顶点的 $x$ 坐标。直线 $y = k$ 需要的是 $y$ 坐标。",
            ],
            [-k, "This has the wrong sign for the height of the vertex.", "这里顶点高度的符号错了。"],
          ],
        );
      },
    ),
    kp(
      "a-tangent-line",
      t("A line tangent to a parabola", "与抛物线相切的直线"),
      t(
        "Substituting a line $y = mx + k$ into a parabola gives one quadratic equation in $x$; each solution is an intersection. Exactly one intersection means the discriminant $b^2 - 4ac$ of that equation is zero, which is an equation for the unknown parameter.\n\n> **Watch out.** Move every term to one side before reading the coefficients: the constant becomes $c - k$, so the condition is $b^2 - 4(c - k) = 0$.",
        "把直线 $y = mx + k$ 代入抛物线方程，得到一个关于 $x$ 的二次方程，它的每个解对应一个交点。恰有一个交点意味着这个方程的判别式 $b^2 - 4ac$ 为零，由此得到关于未知参数的方程。\n\n> **注意。** 读系数之前先把所有项移到一边：常数项变成 $c - k$，所以条件是 $b^2 - 4(c - k) = 0$。",
      ),
      (rng) => {
        const m = 2 * rng.nonZero(-6, 6);
        const c = rng.int(-10, 10);
        // x^2 + c = m x + k -> x^2 - m x + (c - k) = 0, disc m^2 - 4(c - k) = 0 -> k = c - m^2/4
        const k = c - (m * m) / 4;
        return worked(
          [
            `The line $y = ${linear(m, 0)} + k$ intersects the parabola $y = x^2 ${c < 0 ? "-" : "+"} ${Math.abs(c)}$ at exactly one point. What is the value of $k$?`,
            `直线 $y = ${linear(m, 0)} + k$ 与抛物线 $y = x^2 ${c < 0 ? "-" : "+"} ${Math.abs(c)}$ 恰交于一点。$k$ 的值是多少？`,
          ],
          k,
          [
            [
              ["Set the expressions equal", "令两式相等"],
              ["Every intersection solves this equation; move every term to the left:", "每个交点都满足这个方程；把所有项移到左边："],
              [
                `x^2 ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${linear(m, 0)} + k`,
                `x^2 ${m > 0 ? "-" : "+"} ${Math.abs(m)}x + (${c} - k) = 0`,
              ],
            ],
            [
              ["Set the discriminant to zero", "令判别式为零"],
              ["One intersection means one solution:", "恰有一个交点即恰有一个解："],
              [`${paren(m)}^2 - 4(${c} - k) = 0`, `${m * m} - ${4 * c < 0 ? `(${4 * c})` : 4 * c} + 4k = 0`, `k = ${k}`],
            ],
          ],
          [
            `With $k = ${k}$ the equation is $${poly([1, "x^2"], [-m, "x"], [c - k, ""])} = ${lf(1, -m / 2)}^2 = 0$, which has only $x = ${m / 2}$.`,
            `当 $k = ${k}$ 时，方程是 $${poly([1, "x^2"], [-m, "x"], [c - k, ""])} = ${lf(1, -m / 2)}^2 = 0$，只有 $x = ${m / 2}$ 一个解。`,
          ],
          [
            [
              c + (m * m) / 4,
              `This adds $${(m * m) / 4}$ to $${c}$ instead of subtracting it.`,
              `这里把 $${(m * m) / 4}$ 加到了 $${c}$ 上，应该减去。`,
            ],
            [c - m * m, `This forgets to divide $${m * m}$ by $4$.`, `这里忘了把 $${m * m}$ 除以 $4$。`],
            [-(m * m) / 4, `This leaves out the constant $${c}$ of the parabola.`, `这里漏掉了抛物线的常数 $${c}$。`],
          ],
        );
      },
    ),
  ],
  [
    [
      "A straight road touches a curved track at one point without crossing it. In algebra, what does touching once mean?",
      "一条直路与一条弯道只在一点相碰而不穿过它。用代数的话说，只碰一次意味着什么？",
    ],
    [
      "The equation for the meeting points has exactly one solution: $x^2 = 2x + k$ gives $x^2 - 2x - k = 0$, whose discriminant $4 + 4k$ is zero for $k = -1$, leaving $(x - 1)^2 = 0$.",
      "求交点的方程恰有一个解：$x^2 = 2x + k$ 化为 $x^2 - 2x - k = 0$，其判别式 $4 + 4k$ 在 $k = -1$ 时为零，剩下 $(x - 1)^2 = 0$。",
    ],
    [
      "find a horizontal line that meets a parabola once, find a tangent line, and find a line with an unknown slope.",
      "求与抛物线只交于一点的水平直线，求切线，并求斜率未知的直线。",
    ],
  ],
);

/** determiningUnknownParametersInQuadraticSystemsWithZeroOrTwoIntersectionPoints finds parameters giving none or two intersections. */
export const determiningUnknownParametersInQuadraticSystemsWithZeroOrTwoIntersectionPoints = topic(
  "determining-unknown-parameters-in-quadratic-systems-with-zero-or-two-intersection-points",
  t(
    "Determining Unknown Parameters in Quadratic Systems With Zero or Two Intersection Points",
    "确定无交点或有两个交点的二次方程组中的未知参数",
  ),
  t(
    "Use the sign of the discriminant, or the vertex, to find the parameter values for which a line and a parabola meet twice or not at all.",
    "利用判别式的符号或顶点，求使直线与抛物线有两个交点或没有交点的参数取值。",
  ),
  ["determining-unknown-parameters-in-quadratic-systems-with-one-intersection-point"],
  ["HSA.REI.C.7", "HSA.REI.B.4"],
  [
    kp(
      "counting-intersections",
      t("Counting intersections", "交点的个数"),
      t(
        "Setting a parabola and a line equal gives a quadratic equation. Its discriminant counts the intersections: positive means two, zero means one and negative means none. Simplify the equation to $ax^2 + bx + c = 0$ before computing $b^2 - 4ac$.\n\n> **Watch out.** Use the coefficients of the simplified equation, after the line is moved across, not those of the parabola alone.",
        "令抛物线与直线的表达式相等，得到一个二次方程。它的判别式决定交点个数：正数表示两个，零表示一个，负数表示没有。计算 $b^2 - 4ac$ 之前先把方程化成 $ax^2 + bx + c = 0$。\n\n> **注意。** 要用把直线移过去以后化简所得方程的系数，不能只用抛物线的系数。",
      ),
      (rng) => {
        const p = rng.nonZero(-6, 6);
        const q = rng.int(-10, 10);
        const m = rng.nonZero(-6, 6);
        const k = rng.int(-10, 10);
        // x^2 + p x + q = m x + k -> x^2 + (p - m)x + (q - k) = 0
        const B = p - m;
        const C = q - k;
        const D = B * B - 4 * C;
        const count = D > 0 ? 2 : D === 0 ? 1 : 0;
        const label = (n: number) =>
          t(n === 0 ? "None" : n === 1 ? "Exactly one" : "Two", n === 0 ? "没有" : n === 1 ? "恰有一个" : "两个");
        const gap = poly([1, "x^2"], [B, "x"], [C, ""]);
        const least = Q.of(-D, 4).toLatex();
        return reasoned(
          pickChoice(
            rng,
            t(
              `How many points of intersection do the graphs of $y = ${poly([1, "x^2"], [p, "x"], [q, ""])}$ and $y = ${linear(m, k)}$ have?`,
              `$y = ${poly([1, "x^2"], [p, "x"], [q, ""])}$ 与 $y = ${linear(m, k)}$ 的图像有几个交点？`,
            ),
            label(count),
            [0, 1, 2].filter((n) => n !== count).map(label),
            walkThrough(
              [
                [
                  ["Set them equal", "令两式相等"],
                  ["Move the line's terms to the left:", "把直线的各项移到左边："],
                  [`${poly([1, "x^2"], [p, "x"], [q, ""])} = ${linear(m, k)}`, `${gap} = 0`],
                ],
                [
                  ["Compute the discriminant", "计算判别式"],
                  ["Use the coefficients of the simplified equation:", "用化简后方程的系数："],
                  [`${paren(B)}^2 - 4 \\times ${paren(C)} = ${D}`],
                ],
                [
                  ["Read the sign", "看符号"],
                  [
                    D > 0
                      ? "It is positive, so there are two intersections."
                      : D === 0
                        ? "It is zero, so there is exactly one intersection."
                        : "It is negative, so there are no intersections.",
                    D > 0 ? "它是正数，所以有两个交点。" : D === 0 ? "它是零，所以恰有一个交点。" : "它是负数，所以没有交点。",
                  ],
                ],
              ],
              [
                `The difference $${gap}$ is least at $x = ${Q.of(-B, 2).toLatex()}$, where it equals $${least}$; ${D > 0 ? "that is below $0$, so it crosses $0$ twice" : D === 0 ? "it touches $0$ there and nowhere else" : "that is above $0$, so it is never $0$"}.`,
                `差 $${gap}$ 在 $x = ${Q.of(-B, 2).toLatex()}$ 处最小，等于 $${least}$；${D > 0 ? "它小于 $0$，所以两次经过 $0$" : D === 0 ? "它只在那里等于 $0$" : "它大于 $0$，所以永远不等于 $0$"}。`,
              ],
            ),
          ),
          [
            [label(0).en, `None would need a negative discriminant, but it is $${D}$.`, `没有交点要求判别式为负，但它是 $${D}$。`],
            [
              label(1).en,
              `Exactly one would need a discriminant of $0$, but it is $${D}$.`,
              `恰有一个交点要求判别式为 $0$，但它是 $${D}$。`,
            ],
            [label(2).en, `Two would need a positive discriminant, but it is $${D}$.`, `两个交点要求判别式为正，但它是 $${D}$。`],
          ],
        );
      },
    ),
    kp(
      "parameter-range-for-two-intersections",
      t("The parameter range for two intersections", "有两个交点时参数的范围"),
      t(
        "A horizontal line $y = k$ meets an upward parabola twice when it lies above the vertex and not at all when it lies below. So for $y = (x - h)^2 + v$ there are two intersections when $k > v$ and none when $k < v$; for a downward parabola the inequalities reverse.\n\n> **Watch out.** Compare $k$ with the height of the vertex, not with the constant term. At $k = v$ the line touches once, so the boundary is not included.",
        "水平直线 $y = k$ 在开口向上的抛物线顶点上方时与之交于两点，在顶点下方时没有交点。所以对 $y = (x - h)^2 + v$，$k > v$ 时有两个交点，$k < v$ 时没有交点；开口向下时不等号方向相反。\n\n> **注意。** 要把 $k$ 与顶点的高度比较，而不是与常数项比较。$k = v$ 时直线只碰到一次，所以边界不包括在内。",
      ),
      (rng) => {
        const a = rng.pick([1, -1, 2, -2]);
        const h = rng.nonZero(-7, 7);
        const v = rng.int(-25, 25);
        const two = rng.bool();
        const f = poly([a, "x^2"], [-2 * a * h, "x"], [a * h * h + v, ""]);
        const op = a > 0 === two ? ">" : "<";
        const kt = v + (op === ">" ? 1 : -1);
        return bounded(
          [
            `For which values of $k$ does the system $y = ${f}$ and $y = k$ have ${two ? "two solutions" : "no solutions"}? Write your answer as an inequality in $k$.`,
            `当 $k$ 取哪些值时，方程组 $y = ${f}$ 与 $y = k$ ${two ? "有两个解" : "无解"}？用关于 $k$ 的不等式作答。`,
          ],
          "k",
          op,
          v,
          [
            [
              ["Complete the square", "配方"],
              [
                `The parabola opens ${a > 0 ? "up" : "down"}, with vertex $(${h}, ${v})$:`,
                `抛物线开口向${a > 0 ? "上" : "下"}，顶点为 $(${h}, ${v})$：`,
              ],
              [`y = ${a === 1 ? "" : a === -1 ? "-" : a}${lf(1, -h)}^2${signed(v)}`],
            ],
            [
              ["Compare with the vertex", "与顶点比较"],
              [
                `A horizontal line ${two ? "meets it twice" : "misses it"} exactly when it is ${op === ">" ? "above" : "below"} the vertex:`,
                `水平直线${two ? "与它交于两点" : "与它不相交"}当且仅当直线在顶点${op === ">" ? "上方" : "下方"}：`,
              ],
              [`k ${op} ${v}`],
            ],
          ],
          [
            `Try $k = ${kt}$: then $${lf(1, -h)}^2 = ${Q.of(kt - v, a).toLatex()}$, which is ${two ? "positive, so there are two solutions" : "negative, so there are none"}.`,
            `试 $k = ${kt}$：则 $${lf(1, -h)}^2 = ${Q.of(kt - v, a).toLatex()}$，它是${two ? "正数，所以有两个解" : "负数，所以无解"}。`,
          ],
          [
            [
              op === ">" ? "<" : ">",
              v,
              `This reverses the inequality: the line must be ${op === ">" ? "above" : "below"} the vertex.`,
              `这里不等号方向反了：直线必须在顶点${op === ">" ? "上方" : "下方"}。`,
            ],
            [
              op,
              a * h * h + v,
              "This compares $k$ with the constant term of the expanded form, not the height of the vertex.",
              "这里把 $k$ 与展开式的常数项比较，而不是与顶点高度比较。",
            ],
            [
              op === ">" ? ">=" : "<=",
              v,
              `This includes $k = ${v}$, where the line touches the vertex once.`,
              `这里包括了 $k = ${v}$，那时直线只在顶点碰一次。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A horizontal laser beam at height $k$ crosses a U-shaped bowl whose lowest point is at height $3$. When does the beam hit the bowl twice, and when not at all?",
      "一束高度为 $k$ 的水平激光穿过一个 U 形碗，碗的最低点高 $3$。什么时候光束碰到碗两次，什么时候一次也碰不到？",
    ],
    [
      "Twice when $k > 3$ and never when $k < 3$; at $k = 3$ it touches the bottom once.",
      "$k > 3$ 时碰到两次，$k < 3$ 时碰不到；$k = 3$ 时只碰到底部一次。",
    ],
    [
      "count the intersections of a line and a parabola, find the parameter range for two intersections, and find the least integer for two intersections.",
      "数直线与抛物线的交点，求有两个交点时参数的范围，并求有两个交点时的最小整数。",
    ],
  ],
);

/** modelingUsingSystemsOfNonLinearEquations sets up and solves nonlinear systems from word problems. */
export const modelingUsingSystemsOfNonLinearEquations = topic(
  "modeling-using-systems-of-non-linear-equations",
  t("Modeling Using Systems of Non-Linear Equations", "用非线性方程组建模"),
  t(
    "Write a system with a nonlinear equation for a word problem, such as a rectangle's area and perimeter, and solve it by substitution.",
    "为应用题列出含非线性方程的方程组，比如长方形的面积和周长，再用代入法求解。",
  ),
  ["solving-systems-of-nonlinear-equations", "modeling-with-quadratic-equations"],
  ["HSA.CED.A.3", "HSA.REI.C.7"],
  [
    kp(
      "area-and-perimeter",
      t("Area and perimeter", "面积与周长"),
      t(
        "For a rectangle with area $A$ and perimeter $P$, the sides satisfy $lw = A$ and $2l + 2w = P$. Solve the linear equation for one side, $l = \\frac{P}{2} - w$, and substitute into the area equation to get a quadratic in $w$. Its two solutions are the two sides.\n\n> **Watch out.** Halve the perimeter first: the two sides add to $\\frac{P}{2}$, not to $P$.",
        "对于面积为 $A$、周长为 $P$ 的长方形，两边满足 $lw = A$ 和 $2l + 2w = P$。由线性方程解出一条边 $l = \\frac{P}{2} - w$，代入面积方程，得到关于 $w$ 的二次方程。它的两个解就是两条边。\n\n> **注意。** 先把周长除以 $2$：两边之和是 $\\frac{P}{2}$，不是 $P$。",
      ),
      (rng) => {
        const w = rng.int(2, 15);
        const l = w + rng.int(1, 12);
        const longer = rng.bool();
        return worked(
          [
            `A rectangular garden has an area of $${l * w}$ square meters and a perimeter of $${2 * (l + w)}$ meters. What is the length of its ${longer ? "longer" : "shorter"} side, in meters?`,
            `一个长方形花园的面积为 $${l * w}$ 平方米，周长为 $${2 * (l + w)}$ 米。它的${longer ? "长边" : "短边"}长多少米？`,
          ],
          longer ? l : w,
          [
            [
              ["Write two equations", "列出两个方程"],
              [
                "Let the sides be $l$ and $w$; half the perimeter is the sum of the sides:",
                "设两边为 $l$ 和 $w$；周长的一半就是两边之和：",
              ],
              [`lw = ${l * w}`, `l + w = ${l + w}`],
            ],
            [
              ["Substitute", "代入"],
              [`Put $l = ${l + w} - w$ into the area equation and factor:`, `把 $l = ${l + w} - w$ 代入面积方程并分解：`],
              [`w(${l + w} - w) = ${l * w}`, `w^2 - ${l + w}w + ${l * w} = 0`, `(w - ${w})(w - ${l}) = 0`],
            ],
            [
              ["Choose the side", "选出所求的边"],
              [
                `The sides are $${w}$ m and $${l}$ m, so the ${longer ? "longer" : "shorter"} side is $${longer ? l : w}$ m.`,
                `两边分别为 $${w}$ m 和 $${l}$ m，所以${longer ? "长边" : "短边"}为 $${longer ? l : w}$ m。`,
              ],
            ],
          ],
          [
            `$${l} \\times ${w} = ${l * w}$ and $2(${l} + ${w}) = ${2 * (l + w)}$, as given.`,
            `$${l} \\times ${w} = ${l * w}$，$2(${l} + ${w}) = ${2 * (l + w)}$，与题设相符。`,
          ],
          [
            [
              longer ? w : l,
              `This is the ${longer ? "shorter" : "longer"} side; the question asks for the other one.`,
              `这是${longer ? "短边" : "长边"}，题目问的是另一条。`,
            ],
            [l + w, "This is half the perimeter, the sum of both sides.", "这是周长的一半，即两边之和。"],
            [
              Q.of(l * w, l + w),
              "This divides the area by half the perimeter, which does not give a side.",
              "这里用面积除以周长的一半，得到的不是边长。",
            ],
          ],
        );
      },
    ),
    kp(
      "a-curve-meeting-a-line-in-context",
      t("A curved path meeting a straight one", "曲线路径与直线路径相遇"),
      t(
        "When one quantity follows a quadratic and another a linear model, they are equal where the two equations have a common solution. Set the expressions equal, collect terms on one side and solve; keep only solutions that make sense in the context, such as positive times.\n\n> **Watch out.** A negative time is before the start, so drop that solution rather than its sign.",
        "当一个量服从二次模型、另一个量服从线性模型时，两者相等的时刻就是两个方程的公共解。令两个表达式相等，把各项移到一边求解；只保留在实际情境中有意义的解，比如正的时间。\n\n> **注意。** 负的时间在开始之前，所以要舍去这个解，而不是去掉它的负号。",
      ),
      (rng) => {
        const T = rng.int(2, 8);
        const u = rng.int(1, 6);
        const m = rng.int(2, 9);
        const n = rng.int(0, 20);
        // -5t^2 + b t + c = m t + n  <=>  -5(t - T)(t + u) = 0
        const b = m + 5 * (T - u);
        const c = n + 5 * T * u;
        return worked(
          [
            `A ball is thrown from a balcony, and its height after $t$ seconds is $h = ${poly([-5, "t^2"], [b, "t"], [c, ""])}$ meters. At the same moment a drone starts rising, and its height is $d = ${linear(m, n, "t")}$ meters. After how many seconds are the ball and the drone at the same height?`,
            `从阳台抛出一个球，$t$ 秒后它的高度为 $h = ${poly([-5, "t^2"], [b, "t"], [c, ""])}$ 米。同一时刻一架无人机开始上升，它的高度为 $d = ${linear(m, n, "t")}$ 米。多少秒后球和无人机的高度相同？`,
          ],
          T,
          [
            [
              ["Set the heights equal", "令两个高度相等"],
              ["Collect every term on the left:", "把所有项移到左边："],
              [`${poly([-5, "t^2"], [b, "t"], [c, ""])} = ${linear(m, n, "t")}`, `${poly([-5, "t^2"], [b - m, "t"], [c - n, ""])} = 0`],
            ],
            [
              ["Factor", "分解因式"],
              ["Take out $-5$ and factor the rest:", "提出 $-5$ 再分解剩下的部分："],
              [`-5(t - ${T})(t + ${u}) = 0`],
            ],
            [
              ["Keep the sensible solution", "保留有意义的解"],
              [
                `The solution $t = -${u}$ is before the throw, so they meet after $${T}$ seconds.`,
                `解 $t = -${u}$ 在抛出之前，所以它们在 $${T}$ 秒后高度相同。`,
              ],
            ],
          ],
          [
            `At $t = ${T}$ the ball is at $${-5 * T * T + b * T + c}$ m and the drone at $${m * T + n}$ m.`,
            `在 $t = ${T}$ 时，球的高度是 $${-5 * T * T + b * T + c}$ m，无人机的高度是 $${m * T + n}$ m。`,
          ],
          [
            [-u, "This is the negative solution, a time before the throw.", "这是负的解，是抛出之前的时间。"],
            [
              u,
              `This drops the sign of the negative solution; $t = ${u}$ does not solve the equation.`,
              `这里去掉了负解的负号；$t = ${u}$ 并不满足方程。`,
            ],
            [
              T + u,
              "This adds the sizes of the two solutions; each factor gives its own solution.",
              "这里把两个解的大小相加了；每个因式各给出一个解。",
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A farmer fences a rectangular pen with $14$ m of fence and wants it to cover $12$ m². How long are its sides?",
      "一位农民用 $14$ m 长的篱笆围一个长方形圈，想让它的面积是 $12$ m²。它的两边各长多少？",
    ],
    [
      "The sides $l$ and $w$ satisfy $l + w = 7$ and $lw = 12$, so $w^2 - 7w + 12 = 0$ and the sides are $3$ m and $4$ m.",
      "两边 $l$ 和 $w$ 满足 $l + w = 7$ 与 $lw = 12$，所以 $w^2 - 7w + 12 = 0$，两边是 $3$ m 和 $4$ m。",
    ],
    [
      "find the sides of a rectangle from its area and perimeter, find when a curved path meets a straight one, and find a right triangle from its area and hypotenuse.",
      "由面积和周长求长方形的边，求曲线路径与直线路径何时相遇，并由面积和斜边求直角三角形。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Polynomials

/** reasoningAboutCoefficientsInQuadraticEquationsUsingTheFactorTheorem finds coefficients from a known factor. */
export const reasoningAboutCoefficientsInQuadraticEquationsUsingTheFactorTheorem = topic(
  "reasoning-about-coefficients-in-quadratic-equations-using-the-factor-theorem",
  t("Reasoning About Coefficients in Quadratic Equations Using the Factor Theorem", "用因式定理推理二次方程的系数"),
  t(
    "Use the factor theorem, $x - r$ is a factor exactly when $p(r) = 0$, to find unknown coefficients and the other zero of a quadratic.",
    "利用因式定理（$x - r$ 是因式当且仅当 $p(r) = 0$）求二次式的未知系数和另一个零点。",
  ),
  ["the-factor-theorem", "reasoning-about-coefficients-of-quadratics-using-standard-and-factored-forms"],
  ["HSA.APR.B.2"],
  [
    kp(
      "an-unknown-coefficient-from-a-factor",
      t("An unknown coefficient from a factor", "由因式求未知系数"),
      t(
        "If $x - r$ is a factor of $p(x)$, then $p(r) = 0$. Substitute $r$ into the polynomial, keeping the unknown coefficient as a letter, and solve the resulting linear equation for it. For a factor $x + 3$, substitute $r = -3$.\n\n> **Watch out.** Substitute the zero of the factor, the number that makes it $0$: for $x + 3$ that is $-3$, not $3$.",
        "若 $x - r$ 是 $p(x)$ 的因式，则 $p(r) = 0$。把 $r$ 代入多项式，未知系数保留为字母，再解得到的一次方程。对于因式 $x + 3$，代入 $r = -3$。\n\n> **注意。** 要代入使因式为 $0$ 的数，即它的零点：对 $x + 3$ 是 $-3$，不是 $3$。",
      ),
      (rng) => {
        const a = rng.int(1, 4);
        const r = rng.nonZero(-6, 6);
        const s = rng.nonZero(-9, 9);
        // a(x - r)(x - s) = a x^2 - a(r+s) x + a r s
        const b = -a * (r + s);
        const c = a * r * s;
        const askB = rng.bool();
        const p = askB ? `${poly([a, "x^2"])} + bx ${c < 0 ? "-" : "+"} ${Math.abs(c)}` : `${poly([a, "x^2"], [b, "x"])} + c`;
        const lead = a === 1 ? "" : `${a} \\times `;
        const unknown = askB ? "b" : "c";
        return worked(
          [
            `If $${linear(1, -r)}$ is a factor of $${p}$, what is the value of $${unknown}$?`,
            `若 $${linear(1, -r)}$ 是 $${p}$ 的因式，则 $${unknown}$ 的值是多少？`,
          ],
          askB ? b : c,
          [
            [
              ["Use the factor theorem", "利用因式定理"],
              [
                `The polynomial is zero at $x = ${r}$, the zero of $${linear(1, -r)}$:`,
                `多项式在 $${linear(1, -r)}$ 的零点 $x = ${r}$ 处为零：`,
              ],
              [
                askB
                  ? `${lead}${paren(r)}^2 + b \\times ${paren(r)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0`
                  : `${lead}${paren(r)}^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\times ${paren(r)} + c = 0`,
              ],
            ],
            [
              ["Solve for the coefficient", "解出系数"],
              ["Simplify the numbers and solve the linear equation:", "化简数字，再解一次方程："],
              [
                askB ? `${a * r * r + c} ${r < 0 ? "-" : "+"} ${term(Math.abs(r), "b")} = 0` : `${a * r * r + b * r} + c = 0`,
                `${unknown} = ${askB ? b : c}`,
              ],
            ],
          ],
          [
            `Then the polynomial is $${poly([a, "x^2"], [b, "x"], [c, ""])} = ${a === 1 ? "" : a}${lf(1, -r)}${lf(1, -s)}$, which has the factor $${linear(1, -r)}$.`,
            `这时多项式是 $${poly([a, "x^2"], [b, "x"], [c, ""])} = ${a === 1 ? "" : a}${lf(1, -r)}${lf(1, -s)}$，确实含有因式 $${linear(1, -r)}$。`,
          ],
          askB
            ? [
                [
                  -b,
                  `This has the wrong sign: solving $${a * r * r + c} ${r < 0 ? "-" : "+"} ${term(Math.abs(r), "b")} = 0$ gives $b = ${b}$.`,
                  `这里符号错了：解 $${a * r * r + c} ${r < 0 ? "-" : "+"} ${term(Math.abs(r), "b")} = 0$ 得 $b = ${b}$。`,
                ],
                [
                  Q.of(-(a * r * r + c), -r),
                  `This substitutes $x = ${-r}$, but the zero of $${linear(1, -r)}$ is $${r}$.`,
                  `这里代入了 $x = ${-r}$，但 $${linear(1, -r)}$ 的零点是 $${r}$。`,
                ],
                [r + s, "This is the sum of the zeros; $b$ is $-a$ times that sum.", "这是两个零点之和；$b$ 等于这个和乘以 $-a$。"],
              ]
            : [
                [
                  -c,
                  `This has the wrong sign: $c$ must cancel $${a * r * r + b * r}$, so $c = ${c}$.`,
                  `这里符号错了：$c$ 要抵消 $${a * r * r + b * r}$，所以 $c = ${c}$。`,
                ],
                [r * s, "This is the product of the zeros; $c$ is $a$ times that product.", "这是两个零点之积；$c$ 等于这个积乘以 $a$。"],
                [
                  a * r * r + b * r,
                  "This is the value of the other terms at the zero; $c$ is its opposite.",
                  "这是其他各项在零点处的值；$c$ 是它的相反数。",
                ],
              ],
        );
      },
    ),
    kp(
      "the-other-zero",
      t("The other zero", "另一个零点"),
      t(
        "If $x - r$ is a factor of $ax^2 + bx + c$, the other factor is $a(x - s)$, and comparing constants gives $ars = c$. So the other zero is $s = \\frac{c}{ar}$, found without dividing the polynomials.\n\n> **Watch out.** Divide $c$ by the product $ar$, both the leading coefficient and the known zero, not by only one of them.",
        "若 $x - r$ 是 $ax^2 + bx + c$ 的因式，另一个因式是 $a(x - s)$，比较常数项得 $ars = c$。所以另一个零点是 $s = \\frac{c}{ar}$，不必做多项式除法。\n\n> **注意。** 要用 $c$ 除以积 $ar$，即首项系数与已知零点的积，不能只除以其中一个。",
      ),
      (rng) => {
        const a = rng.int(1, 5);
        const r = rng.nonZero(-7, 7);
        let s = Q.of(rng.nonZero(-9, 9), rng.pick([1, 1, a]));
        if (s.eq(Q.of(r))) s = s.add(Q.one);
        const b = Q.of(-a).mul(Q.of(r).add(s));
        const c = Q.of(a * r).mul(s);
        if (!b.isInteger() || !c.isInteger() || c.isZero())
          return reasoningAboutCoefficientsInQuadraticEquationsUsingTheFactorTheorem.knowledgePoints[1]!.generate(rng);
        const p = poly([a, "x^2"], [b, "x"], [c, ""]);
        const sum = Q.of(r).add(s).toLatex();
        return worked(
          [
            `$${linear(1, -r)}$ is a factor of $p(x) = ${p}$. What is the other zero of $p$?`,
            `$${linear(1, -r)}$ 是 $p(x) = ${p}$ 的因式。$p$ 的另一个零点是多少？`,
          ],
          s,
          [
            [
              ["Write the factored form", "写出分解式"],
              ["Call the other zero $s$:", "设另一个零点为 $s$："],
              [`p(x) = ${a === 1 ? "" : a}${lf(1, -r)}(x - s)`],
            ],
            [
              ["Compare the constant terms", "比较常数项"],
              ["The constant term of the product must equal that of $p$:", "乘积的常数项必须等于 $p$ 的常数项："],
              [`${a} \\times ${paren(-r)} \\times (-s) = ${a * r}s`, `${a * r}s = ${c.toLatex()}`, `s = ${s.toLatex()}`],
            ],
          ],
          [
            `The zeros should add to $-\\frac{b}{a}$: $${r} + ${paren(s)} = ${sum}$, and $-\\frac{b}{a} = ${b.neg().div(Q.of(a)).toLatex()}$.`,
            `两个零点之和应为 $-\\frac{b}{a}$：$${r} + ${paren(s)} = ${sum}$，而 $-\\frac{b}{a} = ${b.neg().div(Q.of(a)).toLatex()}$。`,
          ],
          [
            [
              c.div(Q.of(r)),
              `This divides $c$ by $${r}$ but forgets the leading coefficient $${a}$.`,
              `这里用 $c$ 除以 $${r}$，却忘了首项系数 $${a}$。`,
            ],
            [s.neg(), "This has the wrong sign: the zero of $x - s$ is $s$ itself.", "这里符号错了：$x - s$ 的零点就是 $s$ 本身。"],
            [
              c.div(Q.of(a)),
              "This divides $c$ by $a$ only, which gives the product of both zeros.",
              "这里只用 $c$ 除以 $a$，得到的是两个零点之积。",
            ],
            [
              Q.of(-r),
              `This is the opposite of the given zero $${r}$, not the other zero.`,
              `这是已知零点 $${r}$ 的相反数，不是另一个零点。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "We know that $x - 2$ is a factor of $x^2 + bx + 6$. Can we find $b$ without dividing?",
      "已知 $x - 2$ 是 $x^2 + bx + 6$ 的因式。不做除法能求出 $b$ 吗？",
    ],
    [
      "Yes: $x = 2$ must be a zero, so $4 + 2b + 6 = 0$ and $b = -5$, giving $(x - 2)(x - 3)$.",
      "能：$x = 2$ 必须是零点，所以 $4 + 2b + 6 = 0$，$b = -5$，于是得到 $(x - 2)(x - 3)$。",
    ],
    [
      "find an unknown coefficient from a factor, find the other zero, and find the linear coefficient from a factor.",
      "由因式求未知系数，求另一个零点，并由因式求一次项系数。",
    ],
  ],
);

/** identifyingValidOutputsOfFactoredPolynomials finds the sign of a factored polynomial between and beyond its zeros. */
export const identifyingValidOutputsOfFactoredPolynomials = topic(
  "identifying-valid-outputs-of-factored-polynomials",
  t("Identifying Valid Outputs of Factored Polynomials", "判断已分解多项式的可能输出"),
  t(
    "Determine whether a factored polynomial is positive, negative or zero at an input, and on which intervals it is negative.",
    "判断已分解的多项式在某个输入处是正、负还是零，以及在哪些区间上为负。",
  ),
  ["multiplicities-of-the-roots-of-polynomials"],
  ["HSA.APR.B.3", "HSF.IF.B.4"],
  [
    kp(
      "the-sign-at-an-input",
      t("The sign at an input", "某个输入处的符号"),
      t(
        "To find the sign of a factored polynomial at an input, find the sign of each factor there and multiply the signs. A squared factor is never negative, and any factor equal to zero makes the whole output zero.\n\n> **Watch out.** A squared factor stays positive even when the number inside is negative, so count only the negative signs of the other factors and the constant in front.",
        "要判断已分解多项式在某个输入处的符号，先求每个因式在该处的符号，再把这些符号相乘。平方因式永远不为负，任何一个因式为零都会使整个输出为零。\n\n> **注意。** 即使括号里的数是负数，平方因式仍为正，所以只数其他因式和前面常数的负号。",
      ),
      (rng) => {
        const roots = rng.sample([-7, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], 3).sort((x, y) => x - y);
        const sq = rng.int(0, 2);
        const lead = rng.pick([1, -1, 2, -3]);
        const x0 = rng.int(0, 5) === 0 ? roots[rng.int(0, 2)]! : rng.int(-8, 8);
        const f = `${lead === 1 ? "" : lead === -1 ? "-" : lead}${roots.map((r, i) => `${lf(1, -r)}${i === sq ? "^2" : ""}`).join("")}`;
        const value = lead * roots.reduce((p, r, i) => p * (x0 - r) ** (i === sq ? 2 : 1), 1);
        const sign = Math.sign(value);
        const label = (n: number) => t(n > 0 ? "Positive" : n < 0 ? "Negative" : "Zero", n > 0 ? "正数" : n < 0 ? "负数" : "零");
        const negs = (lead < 0 ? 1 : 0) + roots.filter((r, i) => i !== sq && x0 < r).length;
        return reasoned(
          pickChoice(
            rng,
            t(`Is $f(${x0})$ positive, negative or zero for $f(x) = ${f}$?`, `对于 $f(x) = ${f}$，$f(${x0})$ 是正数、负数还是零？`),
            label(sign),
            [1, -1, 0].filter((n) => n !== sign).map(label),
            walkThrough(
              [
                [
                  ["Evaluate each factor", "求每个因式的值"],
                  [
                    `At $x = ${x0}$ the factors are ${roots.map((r, i) => `$${paren(x0 - r)}${i === sq ? "^2" : ""}$`).join(", ")}, with the constant $${lead}$ in front.`,
                    `在 $x = ${x0}$ 处各因式为 ${roots.map((r, i) => `$${paren(x0 - r)}${i === sq ? "^2" : ""}$`).join("、")}，前面的常数为 $${lead}$。`,
                  ],
                ],
                [
                  ["Multiply", "相乘"],
                  sign === 0
                    ? ["One factor is zero, so the product is zero.", "有一个因式为零，所以积为零。"]
                    : [`Their product is ${sign > 0 ? "positive" : "negative"}:`, `它们的积是${sign > 0 ? "正数" : "负数"}：`],
                  [`f(${x0}) = ${value}`],
                ],
              ],
              sign === 0
                ? [
                    `$x = ${x0}$ is a zero of $f$, since it makes the factor $${lf(1, -x0)}$ zero.`,
                    `$x = ${x0}$ 使因式 $${lf(1, -x0)}$ 为零，所以它是 $f$ 的零点。`,
                  ]
                : [
                    `Count the negative signs outside the square: there ${negs === 1 ? "is $1$" : `are $${negs}$`}, an ${negs % 2 === 0 ? "even" : "odd"} number, so the product is ${sign > 0 ? "positive" : "negative"}.`,
                    `数平方以外的负号：共 $${negs}$ 个，是${negs % 2 === 0 ? "偶数" : "奇数"}，所以积是${sign > 0 ? "正数" : "负数"}。`,
                  ],
            ),
          ),
          [
            [label(1).en, `The product is $${value}$, which is not positive.`, `积是 $${value}$，不是正数。`],
            [label(-1).en, `The product is $${value}$, which is not negative.`, `积是 $${value}$，不是负数。`],
            [label(0).en, `No factor is zero at $x = ${x0}$, so the product is not zero.`, `在 $x = ${x0}$ 处没有因式为零，所以积不为零。`],
          ],
        );
      },
    ),
    kp(
      "where-the-polynomial-is-negative",
      t("Where the polynomial is negative", "多项式为负的区间"),
      t(
        "The zeros of a factored polynomial split the number line into intervals, and on each interval the sign stays the same. Test one input in each interval. For distinct linear factors and a positive leading coefficient, the sign is positive to the right of every zero and changes at each one.\n\n> **Watch out.** An interval that runs past a zero mixes signs: the answer must lie between neighbouring zeros, or beyond the outermost one.",
        "已分解多项式的零点把数轴分成若干区间，在每个区间上符号保持不变。在每个区间取一个输入检验即可。对于互不相同的一次因式且首项系数为正的情形，在所有零点右侧符号为正，每经过一个零点符号就改变一次。\n\n> **注意。** 跨过零点的区间里符号不一：答案必须在相邻两个零点之间，或在最外侧零点之外。",
      ),
      (rng) => {
        const [r1, r2, r3] = rng.sample([-8, -6, -5, -3, -2, -1, 0, 1, 2, 4, 5, 7], 3).sort((x, y) => x - y) as [number, number, number];
        const lead = rng.pick([1, -1]);
        const f = `${lead === -1 ? "-" : ""}${[r1, r2, r3].map((r) => (r === 0 ? "x" : lf(1, -r))).join("")}`;
        const intervals = [`x < ${r1}`, `${r1} < x < ${r2}`, `${r2} < x < ${r3}`, `x > ${r3}`];
        // sign on interval i (0..3) for lead 1: -, +, -, +
        const negative = lead === 1 ? [0, 2] : [1, 3];
        const pick = rng.pick(negative);
        const others = [0, 1, 2, 3].filter((i) => !negative.includes(i));
        const opt = (i: number) => t(`$${intervals[i]}$`, `$${intervals[i]}$`);
        return reasoned(
          pickChoice(
            rng,
            t(`On which interval is $f(x) = ${f}$ negative?`, `$f(x) = ${f}$ 在哪个区间上为负？`),
            opt(pick),
            [...others.map(opt), t(`$x > ${r1}$`, `$x > ${r1}$`)],
            walkThrough(
              [
                [
                  ["Find the zeros", "找出零点"],
                  [
                    `The zeros $${r1}$, $${r2}$ and $${r3}$ split the line into four intervals.`,
                    `零点 $${r1}$、$${r2}$、$${r3}$ 把数轴分成四个区间。`,
                  ],
                ],
                [
                  ["Start on the right", "从右边开始"],
                  [
                    `For large $x$ every factor is positive, so $f$ is ${lead === 1 ? "positive" : "negative"} for $x > ${r3}$.`,
                    `当 $x$ 很大时每个因式都为正，所以 $x > ${r3}$ 时 $f$ 为${lead === 1 ? "正" : "负"}。`,
                  ],
                ],
                [
                  ["Change sign at each zero", "每过一个零点变号"],
                  [
                    `So $f$ is negative on $${intervals[negative[0]!]}$ and $${intervals[negative[1]!]}$.`,
                    `所以 $f$ 在 $${intervals[negative[0]!]}$ 和 $${intervals[negative[1]!]}$ 上为负。`,
                  ],
                ],
              ],
              [
                `On $${intervals[pick]}$, $${3 - pick}$ of the three factors ${3 - pick === 1 ? "is" : "are"} negative${lead === -1 ? ", and so is the sign in front" : ""}: an odd number of negative signs, so $f$ is negative there.`,
                `在 $${intervals[pick]}$ 上，三个因式中有 $${3 - pick}$ 个为负${lead === -1 ? "，前面的符号也为负" : ""}：负号个数为奇数，所以 $f$ 在那里为负。`,
              ],
            ),
          ),
          [
            ...others.map(
              (i): Reason => [`$${intervals[i]}$`, `$f$ is positive on $${intervals[i]}$.`, `$f$ 在 $${intervals[i]}$ 上为正。`],
            ),
            [
              `$x > ${r1}$`,
              `This interval contains the zeros $${r2}$ and $${r3}$, where the sign changes.`,
              `这个区间包含零点 $${r2}$ 和 $${r3}$，符号在那里会改变。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A profit model $P(x) = (x - 2)(x - 8)$ is zero when $x$ is $2$ or $8$. Is the business losing money at $x = 5$?",
      "利润模型 $P(x) = (x - 2)(x - 8)$ 在 $x$ 为 $2$ 或 $8$ 时为零。$x = 5$ 时是否亏损？",
    ],
    [
      "Yes: at $x = 5$ the factors are $3$ and $-3$, so $P(5) = -9$, which is negative.",
      "是：$x = 5$ 时两个因式是 $3$ 和 $-3$，所以 $P(5) = -9$，是负数。",
    ],
    [
      "find the sign at an input, find where a polynomial is negative, and count the integers where it is negative.",
      "求某个输入处的符号，求多项式为负的区间，并数出使它为负的整数。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Exponential expressions and functions

/** rewritingRadicalExpressionsUsingTheLawsOfExponents turns roots into rational exponents and combines them. */
export const rewritingRadicalExpressionsUsingTheLawsOfExponents = topic(
  "rewriting-radical-expressions-using-the-laws-of-exponents",
  t("Rewriting Radical Expressions Using the Laws of Exponents", "用指数运算法则改写根式"),
  t(
    "Rewrite products and quotients of roots of $x$ as a single power of $x$ with a rational exponent.",
    "把 $x$ 的根式的积与商改写成 $x$ 的一个有理数指数幂。",
  ),
  ["writing-radicals-using-fractional-exponents", "combining-the-rules-of-exponents"],
  ["HSN.RN.A.2"],
  [
    kp(
      "a-root-times-a-power",
      t("A root times a power", "根式乘以幂"),
      t(
        "A root is a power with a fractional exponent: $\\sqrt[n]{x^m} = x^{\\frac{m}{n}}$. After rewriting each root this way, multiply powers of $x$ by adding exponents, so $x^2\\sqrt[3]{x} = x^{2 + \\frac{1}{3}} = x^{\\frac{7}{3}}$.\n\n> **Watch out.** In $\\sqrt[n]{x^m}$ the power $m$ goes on top and the root index $n$ underneath: $x^{\\frac{m}{n}}$, not $x^{\\frac{n}{m}}$.",
        "根式就是分数指数幂：$\\sqrt[n]{x^m} = x^{\\frac{m}{n}}$。把每个根式这样改写后，同底数幂相乘指数相加，所以 $x^2\\sqrt[3]{x} = x^{2 + \\frac{1}{3}} = x^{\\frac{7}{3}}$。\n\n> **注意。** 在 $\\sqrt[n]{x^m}$ 中，幂次 $m$ 作分子，根指数 $n$ 作分母：是 $x^{\\frac{m}{n}}$，不是 $x^{\\frac{n}{m}}$。",
      ),
      (rng) => {
        const n = rng.int(2, 5);
        let m = rng.int(1, 7);
        if (m % n === 0) m += 1;
        const p = rng.int(-3, 4);
        const k = Q.of(m, n).add(Q.of(p));
        const root = `${n === 2 ? "\\sqrt" : `\\sqrt[${n}]`}{x${m === 1 ? "" : `^{${m}}`}}`;
        const front = p === 0 ? "" : p === 1 ? "x" : `x^{${p}}`;
        const mn = Q.of(m, n).toLatex();
        return worked(
          [
            `For $x > 0$, the expression $${front}${front ? " \\cdot " : ""}${root}$ is equal to $x^k$. What is $k$?`,
            `当 $x > 0$ 时，式子 $${front}${front ? " \\cdot " : ""}${root}$ 等于 $x^k$。$k$ 是多少？`,
          ],
          k,
          [
            [
              ["Rewrite the root", "改写根式"],
              ["The power goes on top and the root index underneath:", "幂次作分子，根指数作分母："],
              [`${root} = x^{${mn}}`],
            ],
            p === 0
              ? [["Read the exponent", "读出指数"], ["There is no other power of $x$:", "没有别的 $x$ 的幂："], [`k = ${mn}`]]
              : [
                  ["Add the exponents", "指数相加"],
                  ["Multiplying powers of $x$ adds their exponents:", "同底数幂相乘，指数相加："],
                  [`${pow("x", p)} \\times x^{${mn}} = x^{${p} + ${mn}} = x^{${k.toLatex()}}`],
                ],
          ],
          [
            `Raise both to the power $${n}$: $(x^{${k.toLatex()}})^{${n}} = ${pow("x", n * p + m)}$, and the expression gives $${p === 0 ? "" : `x^{${n * p}} \\times `}${pow("x", m)} = ${pow("x", n * p + m)}$.`,
            `两边同时取 $${n}$ 次幂：$(x^{${k.toLatex()}})^{${n}} = ${pow("x", n * p + m)}$，而原式得到 $${p === 0 ? "" : `x^{${n * p}} \\times `}${pow("x", m)} = ${pow("x", n * p + m)}$。`,
          ],
          [
            [
              Q.of(n, m).add(Q.of(p)),
              "This flips the fraction: the root index belongs in the denominator.",
              "这里把分数颠倒了：根指数应该作分母。",
            ],
            [Q.of(m * p, n), "This multiplies the exponents; multiplying powers adds them.", "这里把指数相乘了；幂相乘应该把指数相加。"],
            [
              Q.of(m + p, n),
              `This adds $${p}$ to the numerator only; write it as $\\frac{${p * n}}{${n}}$ first.`,
              `这里只把 $${p}$ 加到了分子上；应先把它写成 $\\frac{${p * n}}{${n}}$。`,
            ],
            [Q.of(m * n + p), "This multiplies by the root index instead of dividing by it.", "这里乘了根指数，应该除以它。"],
          ],
        );
      },
    ),
    kp(
      "a-quotient-of-roots",
      t("A quotient of roots", "根式的商"),
      t(
        "To divide one root of $x$ by another, write both as powers with fractional exponents and subtract the exponents. For example $\\frac{\\sqrt{x^3}}{\\sqrt[3]{x}} = x^{\\frac{3}{2} - \\frac{1}{3}} = x^{\\frac{7}{6}}$; use a common denominator for the subtraction.\n\n> **Watch out.** Subtract the exponents rather than dividing them, and do not subtract tops and bottoms separately: $\\frac{3}{2} - \\frac{1}{3} = \\frac{9}{6} - \\frac{2}{6}$.",
        "一个 $x$ 的根式除以另一个时，把两者都写成分数指数幂，再把指数相减。例如 $\\frac{\\sqrt{x^3}}{\\sqrt[3]{x}} = x^{\\frac{3}{2} - \\frac{1}{3}} = x^{\\frac{7}{6}}$；相减时要通分。\n\n> **注意。** 指数要相减而不是相除，也不能把分子、分母分别相减：$\\frac{3}{2} - \\frac{1}{3} = \\frac{9}{6} - \\frac{2}{6}$。",
      ),
      (rng) => {
        const n1 = rng.int(2, 4);
        const n2 = rng.int(2, 5);
        const m1 = rng.int(1, 7);
        const m2 = rng.int(1, 5);
        const k = Q.of(m1, n1).sub(Q.of(m2, n2));
        const r = (n: number, m: number) => `${n === 2 ? "\\sqrt" : `\\sqrt[${n}]`}{x${m === 1 ? "" : `^{${m}}`}}`;
        const top = Q.of(m1, n1).toLatex();
        const bottom = Q.of(m2, n2).toLatex();
        return worked(
          [
            `For $x > 0$, $\\frac{${r(n1, m1)}}{${r(n2, m2)}} = x^k$. What is $k$?`,
            `当 $x > 0$ 时，$\\frac{${r(n1, m1)}}{${r(n2, m2)}} = x^k$。$k$ 是多少？`,
          ],
          k,
          [
            [
              ["Rewrite each root", "改写每个根式"],
              ["Write the top and the bottom as powers of $x$:", "把分子和分母都写成 $x$ 的幂："],
              [`${r(n1, m1)} = ${pow("x", top === "1" ? 1 : top)}`, `${r(n2, m2)} = ${pow("x", bottom === "1" ? 1 : bottom)}`],
            ],
            [
              ["Subtract the exponents", "指数相减"],
              ["Dividing powers of $x$ subtracts their exponents:", "同底数幂相除，指数相减："],
              [`x^{${top} - ${bottom}} = ${pow("x", k.eq(Q.of(1)) ? 1 : k.toLatex())}`],
            ],
          ],
          [
            `Multiply back: $${k.toLatex()} + ${bottom} = ${top}$, so the answer times the bottom gives the top.`,
            `乘回去验证：$${k.toLatex()} + ${bottom} = ${top}$，所以答案乘以分母得到分子。`,
          ],
          [
            [
              Q.of(m1, n1).div(Q.of(m2, n2)),
              "This divides the exponents; dividing powers subtracts them.",
              "这里把指数相除了；幂相除应该把指数相减。",
            ],
            [
              Q.of(m1 - m2, n1 - n2 || 1),
              "This subtracts the tops and the bottoms separately; use a common denominator.",
              "这里把分子、分母分别相减了；应该先通分。",
            ],
            [
              Q.of(m1, n1).add(Q.of(m2, n2)),
              "This adds the exponents; dividing powers subtracts them.",
              "这里把指数相加了；幂相除应该把指数相减。",
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A calculator has no root key, only a power key. How can it find $\\sqrt[3]{x^2}$?",
      "一台计算器没有开方键，只有乘方键。它怎样求 $\\sqrt[3]{x^2}$？",
    ],
    [
      "Write the root as a power: $\\sqrt[3]{x^2} = x^{\\frac{2}{3}}$, so raise $x$ to the power $\\frac{2}{3}$.",
      "把根式写成幂：$\\sqrt[3]{x^2} = x^{\\frac{2}{3}}$，所以求 $x$ 的 $\\frac{2}{3}$ 次幂。",
    ],
    [
      "multiply a root by a power, divide one root by another, and raise a cube root to a power.",
      "求根式与幂的积，求两个根式的商，并求立方根的幂。",
    ],
  ],
);

/** applyingTheDistributiveLawToExponentialExpressions distributes and factors powers. */
export const applyingTheDistributiveLawToExponentialExpressions = topic(
  "applying-the-distributive-law-to-exponential-expressions",
  t("Applying the Distributive Law to Exponential Expressions", "对指数式应用分配律"),
  t(
    "Distribute a power over a sum of powers, and factor a common power out of a sum such as $2^{n+3} + 2^n$.",
    "把一个幂分配到幂的和上，并从 $2^{n+3} + 2^n$ 这样的和中提取公共的幂。",
  ),
  ["combining-rules-of-exponents-with-algebraic-expressions", "distributive-law-for-polynomials"],
  ["HSA.SSE.A.2", "HSN.RN.A.2"],
  [
    kp(
      "distributing-a-power",
      t("Distributing a power", "分配一个幂"),
      t(
        "Multiplying a sum by a power multiplies each term, and multiplying powers of the same base adds exponents. So $x^3(x^4 - 2x^{-1}) = x^7 - 2x^2$. Negative exponents follow the same rule.\n\n> **Watch out.** Add the exponents rather than multiplying them, $x^3 \\times x^4 = x^7$, not $x^{12}$, and multiply every term of the sum, not only the first.",
        "用一个幂乘一个和，就是乘以和的每一项，而同底数幂相乘指数相加。所以 $x^3(x^4 - 2x^{-1}) = x^7 - 2x^2$。负指数遵循同样的规则。\n\n> **注意。** 指数要相加而不是相乘，$x^3 \\times x^4 = x^7$，不是 $x^{12}$；而且要乘和的每一项，不能只乘第一项。",
      ),
      (rng) => {
        const a = rng.int(1, 6);
        const b = rng.int(-3, 6);
        const c = rng.int(-4, 5);
        const k = rng.nonZero(-7, 7);
        if (b === c || a + b < 1 || a + c < 1) return applyingTheDistributiveLawToExponentialExpressions.knowledgePoints[0]!.generate(rng);
        const pw = (e: number) => (e === 0 ? "" : e === 1 ? "x" : `x^{${e}}`);
        const inner = poly([1, pw(b) || "1"], [k, pw(c)]).replace(/^1$/, "1");
        const answer = poly([1, pw(a + b) || ""], [k, pw(a + c)]);
        const two = (e: number) => Q.of(2).pow(e);
        const inside = two(b).add(Q.of(k).mul(two(c)));
        const total = two(a + b)
          .add(Q.of(k).mul(two(a + c)))
          .toLatex();
        return expressed(
          [
            `For $x \\ne 0$, expand $${pw(a)}(${inner})$ and write each term as a single power of $x$.`,
            `当 $x \\ne 0$ 时，展开 $${pw(a)}(${inner})$，并把每一项写成 $x$ 的一个幂。`,
          ],
          answer === "" ? "1" : answer,
          [
            [
              ["Multiply each term", "乘以每一项"],
              [`Multiply both terms by $${pw(a)}$:`, `用 $${pw(a)}$ 乘以两项：`],
              [
                `${pw(a)} \\times ${pw(b) || "1"} ${k < 0 ? "-" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}${pw(a)} \\times ${pw(c) || "1"}`,
              ],
            ],
            [
              ["Add the exponents", "指数相加"],
              ["Multiplying powers of $x$ adds their exponents:", "同底数幂相乘，指数相加："],
              [
                `${pw(a)} \\times ${pw(b) || "1"} = ${pw(a + b)}`,
                `${pw(a)} \\times ${pw(c) || "1"} = ${pw(a + c)}`,
                `${pw(a)}(${inner}) = ${answer}`,
              ],
            ],
          ],
          [
            `At $x = 2$ the original is $${two(a).toLatex()} \\times ${paren(inside)} = ${total}$, and the expansion gives $${total}$ as well.`,
            `当 $x = 2$ 时，原式是 $${two(a).toLatex()} \\times ${paren(inside)} = ${total}$，展开式也得 $${total}$。`,
          ],
          (
            [
              [
                poly([1, pw(a * b) || ""], [k, pw(a * c)]),
                "This multiplies the exponents; multiplying powers adds them.",
                "这里把指数相乘了；幂相乘应该把指数相加。",
              ],
              [
                poly([1, pw(a + b) || ""], [k, pw(c)]),
                `This multiplies only the first term by $${pw(a)}$; the second term needs it too.`,
                `这里只用 $${pw(a)}$ 乘了第一项；第二项也要乘。`,
              ],
              [
                poly([1, pw(b) || ""], [k, pw(a + c)]),
                `This multiplies only the second term by $${pw(a)}$; the first term needs it too.`,
                `这里只用 $${pw(a)}$ 乘了第二项；第一项也要乘。`,
              ],
            ] as Said[]
          ).filter(([r], i, all) => all.findIndex(([s]) => s === r) === i),
          { simplified: true },
        );
      },
    ),
    kp(
      "factoring-out-a-power",
      t("Factoring out a power", "提取公共的幂"),
      t(
        "Since $2^{n+3} = 2^3 \\cdot 2^n$, a sum such as $2^{n+3} + 2^n$ has the common factor $2^n$: it equals $2^n(2^3 + 1) = 9 \\cdot 2^n$. Factor out the smallest power and evaluate what is left in the parentheses.\n\n> **Watch out.** $2^{n+3}$ splits into the product $2^3 \\times 2^n$, so what is left is $2^3 = 8$, not the exponent $3$.",
        "由于 $2^{n+3} = 2^3 \\cdot 2^n$，像 $2^{n+3} + 2^n$ 这样的和有公因式 $2^n$：它等于 $2^n(2^3 + 1) = 9 \\cdot 2^n$。提取最小的幂，再计算括号里剩下的部分。\n\n> **注意。** $2^{n+3}$ 拆成积 $2^3 \\times 2^n$，所以剩下的是 $2^3 = 8$，不是指数 $3$。",
      ),
      (rng) => {
        const base = rng.pick([2, 3, 5]);
        const e = rng.int(1, base === 2 ? 5 : 3);
        const sign = rng.pick([1, -1]);
        const c = rng.int(1, 4);
        const value = base ** e + sign * c;
        const term = c === 1 ? `${base}^n` : `${c} \\cdot ${base}^n`;
        const pm = sign > 0 ? "+" : "-";
        return worked(
          [
            `The expression $${base}^{n + ${e}} ${pm} ${term}$ is equal to $k \\cdot ${base}^n$ for every $n$. What is $k$?`,
            `对任意 $n$，式子 $${base}^{n + ${e}} ${pm} ${term}$ 都等于 $k \\cdot ${base}^n$。$k$ 是多少？`,
          ],
          value,
          [
            [
              ["Split the power", "拆开幂"],
              ["Adding exponents means multiplying powers:", "指数相加就是幂相乘："],
              [`${base}^{n + ${e}} = ${pow(base, e)} \\times ${base}^n`],
            ],
            [
              ["Factor out the common power", "提取公共的幂"],
              [`Take $${base}^n$ out of both terms:`, `从两项中提出 $${base}^n$：`],
              [`${base}^n(${base ** e} ${pm} ${c}) = ${value} \\times ${base}^n`, `k = ${value}`],
            ],
          ],
          [
            `At $n = 0$ the expression is $${pow(base, e)} ${pm} ${c} = ${value}$, and $${value} \\times ${base}^0 = ${value}$.`,
            `当 $n = 0$ 时，式子是 $${pow(base, e)} ${pm} ${c} = ${value}$，而 $${value} \\times ${base}^0 = ${value}$。`,
          ],
          [
            [
              e + sign * c,
              `This uses the exponent $${e}$ in place of the power $${pow(base, e)} = ${base ** e}$.`,
              `这里用指数 $${e}$ 代替了幂 $${pow(base, e)} = ${base ** e}$。`,
            ],
            [
              base * e + sign * c,
              `This multiplies $${base}$ by $${e}$ instead of raising it to that power.`,
              `这里用 $${base}$ 乘以 $${e}$，而不是求它的 $${e}$ 次幂。`,
            ],
            [
              base ** e,
              `This drops the second term, which adds $${sign * c}$ to the factor.`,
              `这里漏掉了第二项，它给系数带来 $${sign * c}$。`,
            ],
            [
              base ** (e + 1) + sign * c,
              `This raises $${base}$ to the power $${e + 1}$; taking out $${base}^n$ leaves $${pow(base, e)}$.`,
              `这里求了 $${base}$ 的 $${e + 1}$ 次幂；提出 $${base}^n$ 后剩下的是 $${pow(base, e)}$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A balance doubles every year. Next year it will be $2^{n+1}$ dollars and this year it is $2^n$. How many times this year's balance is their sum?",
      "一笔余额每年翻一倍。明年是 $2^{n+1}$ 美元，今年是 $2^n$ 美元。两者之和是今年余额的几倍？",
    ],
    [
      "Factor out $2^n$: $2^{n+1} + 2^n = 2^n(2 + 1) = 3 \\times 2^n$, three times.",
      "提出 $2^n$：$2^{n+1} + 2^n = 2^n(2 + 1) = 3 \\times 2^n$，是三倍。",
    ],
    [
      "distribute a power over a sum, factor out a common power, and solve an equation after factoring a power.",
      "把一个幂分配到和上，提取公共的幂，并在提取幂之后解方程。",
    ],
  ],
);

/** combiningExponentialExpressions rewrites powers of different bases as powers of one base. */
export const combiningExponentialExpressions = topic(
  "combining-exponential-expressions",
  t("Combining Exponential Expressions", "合并指数式"),
  t(
    "Rewrite products and quotients of powers such as $4^x \\cdot 8^y$ as one power of a common base, and evaluate them from a given relation between the exponents.",
    "把 $4^x \\cdot 8^y$ 这样的幂的积与商改写成同一个底数的幂，并由指数之间的已知关系求值。",
  ),
  ["combining-the-rules-of-exponents"],
  ["HSA.SSE.A.2", "HSF.IF.C.8"],
  [
    kp(
      "a-common-base",
      t("Rewriting with a common base", "化为同底数"),
      t(
        "Powers of $4$ and $8$ are powers of $2$: $4^x = (2^2)^x = 2^{2x}$ and $8^y = 2^{3y}$. Rewrite every factor with the common base, then add exponents for a product and subtract for a quotient, so $\\frac{4^x}{8^y} = 2^{2x - 3y}$.\n\n> **Watch out.** The coefficients in the new exponent are the powers of the common base, $8 = 2^3$ gives $3y$, not the old bases themselves.",
        "$4$ 和 $8$ 的幂都是 $2$ 的幂：$4^x = (2^2)^x = 2^{2x}$，$8^y = 2^{3y}$。把每个因式都化为同一底数，积就把指数相加，商就把指数相减，所以 $\\frac{4^x}{8^y} = 2^{2x - 3y}$。\n\n> **注意。** 新指数中的系数是公共底数的幂次，$8 = 2^3$ 给出 $3y$，不是原来的底数本身。",
      ),
      (rng) => {
        const [b, powers] = rng.pick([
          [2, [2, 4, 8, 16, 32]],
          [3, [3, 9, 27, 81]],
          [5, [5, 25, 125]],
        ] as const);
        const [p, q] = rng.sample([...powers], 2);
        const e1 = Math.round(Math.log(p!) / Math.log(b));
        const e2 = Math.round(Math.log(q!) / Math.log(b));
        const quotient = rng.bool();
        const answer = poly([e1, "x"], [quotient ? -e2 : e2, "y"]);
        const px = `${b}^{${e1 === 1 ? "" : e1}x}`;
        const qy = `${b}^{${e2 === 1 ? "" : e2}y}`;
        const op = quotient ? " \\div " : " \\times ";
        const ex = e1 + (quotient ? -e2 : e2);
        const atOne = Q.of(p!)[quotient ? "div" : "mul"](Q.of(q!)).toLatex();
        return expressed(
          [
            quotient
              ? `The expression $\\frac{${p}^x}{${q}^y}$ can be written as $${b}^{E}$. Write $E$ in terms of $x$ and $y$.`
              : `The expression $${p}^x \\cdot ${q}^y$ can be written as $${b}^{E}$. Write $E$ in terms of $x$ and $y$.`,
            quotient
              ? `式子 $\\frac{${p}^x}{${q}^y}$ 可以写成 $${b}^{E}$。用 $x$ 和 $y$ 表示 $E$。`
              : `式子 $${p}^x \\cdot ${q}^y$ 可以写成 $${b}^{E}$。用 $x$ 和 $y$ 表示 $E$。`,
          ],
          answer,
          [
            [
              ["Rewrite the bases", "改写底数"],
              [`Write each base as a power of $${b}$:`, `把每个底数写成 $${b}$ 的幂：`],
              [`${p}^x = ${px}`, `${q}^y = ${qy}`],
            ],
            [
              ["Combine the exponents", "合并指数"],
              quotient
                ? ["Dividing powers subtracts their exponents:", "同底数幂相除，指数相减："]
                : ["Multiplying powers adds their exponents:", "同底数幂相乘，指数相加："],
              [`${px}${quotient ? " \\div " : " \\times "}${qy} = ${b}^{${answer}}`, `E = ${answer}`],
            ],
          ],
          [
            `At $x = y = 1$: $${p}${op}${q} = ${atOne}$, and $${pow(b, ex)} = ${Q.of(b).pow(ex).toLatex()}$.`,
            `当 $x = y = 1$ 时：$${p}${op}${q} = ${atOne}$，而 $${pow(b, ex)} = ${Q.of(b).pow(ex).toLatex()}$。`,
          ],
          [
            [
              poly([p!, "x"], [quotient ? -q! : q!, "y"]),
              `This uses the old bases as coefficients; the coefficients are the exponents $${e1}$ and $${e2}$.`,
              `这里把原来的底数当作系数；系数应是指数 $${e1}$ 和 $${e2}$。`,
            ],
            [
              poly([e1, "x"], [quotient ? e2 : -e2, "y"]),
              quotient ? "This adds the exponents; a quotient subtracts them." : "This subtracts the exponents; a product adds them.",
              quotient ? "这里把指数相加了；商应该把指数相减。" : "这里把指数相减了；积应该把指数相加。",
            ],
            [
              `${e1 * e2}xy`,
              "This multiplies the two exponents together instead of combining them.",
              "这里把两个指数相乘了，而不是把它们合并。",
            ],
          ],
          { prefix: "E =" },
        );
      },
    ),
    kp(
      "evaluating-from-a-relation",
      t("Evaluating from a relation between exponents", "由指数关系求值"),
      t(
        "If the exponents are tied by an equation such as $2x + 3y = 7$, rewrite the expression as a single power whose exponent is that combination: $4^x \\cdot 8^y = 2^{2x + 3y} = 2^7 = 128$. The values of $x$ and $y$ themselves are never needed.\n\n> **Watch out.** The answer is the power $2^7 = 128$, not the exponent $7$ that the relation gives.",
        "如果指数之间满足 $2x + 3y = 7$ 这样的方程，就把式子改写成一个幂，使它的指数正好是这个组合：$4^x \\cdot 8^y = 2^{2x + 3y} = 2^7 = 128$。根本不需要求出 $x$ 和 $y$ 本身。\n\n> **注意。** 答案是幂 $2^7 = 128$，不是关系式给出的指数 $7$。",
      ),
      (rng) => {
        const [b, p, q] = rng.pick([
          [2, 4, 8],
          [2, 2, 4],
          [2, 4, 2],
          [3, 9, 3],
          [3, 3, 27],
          [2, 8, 4],
          [3, 9, 27],
          [5, 25, 5],
        ] as const);
        const e1 = Math.round(Math.log(p) / Math.log(b));
        const e2 = Math.round(Math.log(q) / Math.log(b));
        const quotient = rng.bool();
        const n = rng.int(-2, b === 2 ? 8 : 4);
        const rel = poly([e1, "x"], [quotient ? -e2 : e2, "y"]);
        const value = Q.of(b).pow(n);
        const x0 = Q.of(n, e1).toLatex();
        return worked(
          [
            `If $${rel} = ${n}$, what is the value of $${quotient ? `\\frac{${p}^x}{${q}^y}` : `${p}^x \\cdot ${q}^y`}$?`,
            `若 $${rel} = ${n}$，则 $${quotient ? `\\frac{${p}^x}{${q}^y}` : `${p}^x \\cdot ${q}^y`}$ 的值是多少？`,
          ],
          value,
          [
            [
              ["Rewrite with one base", "化为同一底数"],
              [
                `Both bases are powers of $${b}$, so the exponent becomes the combination in the relation:`,
                `两个底数都是 $${b}$ 的幂，所以指数正好是关系式中的组合：`,
              ],
              [`${quotient ? `\\frac{${p}^x}{${q}^y}` : `${p}^x \\times ${q}^y`} = ${b}^{${rel}}`],
            ],
            [
              ["Use the relation", "利用关系式"],
              [`Replace the exponent by $${n}$:`, `把指数换成 $${n}$：`],
              [`${b}^{${rel}} = ${pow(b, n)} = ${value.toLatex()}`],
            ],
          ],
          [
            `Try $y = 0$ and $x = ${x0}$, which satisfy the relation: $${pow(p, x0 === "1" ? 1 : x0)} = ${pow(b, n)} = ${value.toLatex()}$.`,
            `取满足关系式的 $y = 0$、$x = ${x0}$：$${pow(p, x0 === "1" ? 1 : x0)} =${pow(b, n)} = ${value.toLatex()}$。`,
          ],
          [
            [Q.of(n), `This is the exponent; the value is $${b}$ raised to it.`, `这是指数；所求的值是 $${b}$ 的这个次幂。`],
            [
              Q.of(b * n),
              `This multiplies $${b}$ by $${n}$ instead of raising it to that power.`,
              `这里用 $${b}$ 乘以 $${n}$，而不是求它的这个次幂。`,
            ],
            [
              Q.of(p * q).pow(Math.max(n, 0)),
              `This multiplies the bases first; they must be written as powers of $${b}$ instead.`,
              `这里先把底数相乘了；应该把它们写成 $${b}$ 的幂。`,
            ],
            [Q.of(b).pow(-n), "This reverses the sign of the exponent.", "这里把指数的符号弄反了。"],
          ],
        );
      },
    ),
  ],
  [
    [
      "The expression $4^x \\times 8^y$ mixes two bases. If $2x + 3y = 5$, what is it worth?",
      "式子 $4^x \\times 8^y$ 含有两个不同的底数。若 $2x + 3y = 5$，它的值是多少？",
    ],
    [
      "Both bases are powers of $2$: $4^x \\times 8^y = 2^{2x + 3y} = 2^5 = 32$.",
      "两个底数都是 $2$ 的幂：$4^x \\times 8^y = 2^{2x + 3y} = 2^5 = 32$。",
    ],
    [
      "rewrite powers with a common base, evaluate from a relation between exponents, and simplify a quotient with a common base.",
      "把幂化为同一底数，由指数之间的关系求值，并化简同底数幂的商。",
    ],
  ],
);

/** timeShiftingExponentialModels rewrites exponential models for a new starting time or time unit. */
export const timeShiftingExponentialModels = topic(
  "time-shifting-exponential-models",
  t("Time-Shifting Exponential Models", "指数模型的时间平移"),
  t(
    "Rewrite an exponential model for a later starting time, and change the time unit by raising the growth factor to a power.",
    "把指数模型改写为从较晚的时刻开始计时，并通过把增长因子乘方来改变时间单位。",
  ),
  ["modeling-exponential-growth-with-functions", "horizontal-translations-of-functions"],
  ["HSF.IF.C.8", "HSF.LE.B.5"],
  [
    kp(
      "a-later-starting-time",
      t("A later starting time", "较晚的起始时刻"),
      t(
        "If $P(t) = A \\cdot b^t$ counts $t$ from one year and we want to count $s$ from $k$ years later, substitute $t = s + k$: $P = A \\cdot b^{s + k} = (A b^k) \\cdot b^s$. The growth factor stays the same and the new initial value is $A b^k$.\n\n> **Watch out.** Starting later multiplies the initial value by $b^k$, it does not divide by it, and the growth factor stays $b$.",
        "如果 $P(t) = A \\cdot b^t$ 中 $t$ 从某一年开始计算，而我们想让 $s$ 从 $k$ 年后开始计算，就代入 $t = s + k$：$P = A \\cdot b^{s + k} = (A b^k) \\cdot b^s$。增长因子不变，新的初始值为 $A b^k$。\n\n> **注意。** 起始时刻推后时，初始值要乘以 $b^k$，而不是除以它；增长因子仍是 $b$。",
      ),
      (rng) => {
        const b = rng.pick([Q.of(2), Q.of(3), Q.of(1, 2), Q.of(3, 2), Q.of(1, 3)]);
        const k = rng.int(1, 4);
        const A = b.d === 1n ? rng.int(1, 30) * 10 : Number(b.d) ** k * rng.int(1, 12);
        const y0 = rng.pick([2000, 2005, 2010, 2015, 2020]);
        const value = Q.of(A).mul(b.pow(k));
        const bl = b.toLatex();
        const bk = pow(`(${bl})`, k);
        return worked(
          [
            `A population is modeled by $P(t) = ${A}(${bl})^t$, where $t$ is the number of years since ${y0}. The same model is written as $P = C(${bl})^s$, where $s$ is the number of years since ${y0 + k}. What is $C$?`,
            `一个种群用 $P(t) = ${A}(${bl})^t$ 建模，其中 $t$ 是自 ${y0} 年起的年数。把同一模型写成 $P = C(${bl})^s$，其中 $s$ 是自 ${y0 + k} 年起的年数。$C$ 是多少？`,
          ],
          value,
          [
            [
              ["Relate the two times", "联系两个时间"],
              [`${y0 + k} is $${k}$ years after ${y0}:`, `${y0 + k} 年是 ${y0} 年之后 $${k}$ 年：`],
              [`t = s + ${k}`],
            ],
            [
              ["Substitute and split the power", "代入并拆开幂"],
              ["Adding exponents means multiplying powers:", "指数相加就是幂相乘："],
              [`P = ${A}(${bl})^{s + ${k}} = ${A}${bk} (${bl})^s`],
            ],
            [
              ["Read the new initial value", "读出新的初始值"],
              [`Everything in front of $(${bl})^s$ is $C$:`, `$(${bl})^s$ 前面的部分就是 $C$：`],
              [`C = ${A} \\times ${bk} = ${value.toLatex()}`],
            ],
          ],
          [
            `In ${y0 + k}, $s = 0$ gives $P = C$, and the old model gives $P(${k}) = ${A}${bk} = ${value.toLatex()}$.`,
            `在 ${y0 + k} 年，$s = 0$ 给出 $P = C$，而原模型给出 $P(${k}) = ${A}${bk} = ${value.toLatex()}$。`,
          ],
          [
            [
              Q.of(A).div(b.pow(k)),
              `This divides by $${bk}$; starting later multiplies by it.`,
              `这里除以了 $${bk}$；起始时刻推后应该乘以它。`,
            ],
            [
              Q.of(A).mul(b).mul(Q.of(k)),
              `This multiplies by $${bl}$ and by $${k}$; the factor is $${bl}$ raised to the power $${k}$.`,
              `这里乘了 $${bl}$ 又乘了 $${k}$；因子应是 $${bl}$ 的 $${k}$ 次幂。`,
            ],
            [
              Q.of(A),
              `This keeps the old initial value, but the quantity has changed over the $${k}$ years.`,
              `这里保留了原来的初始值，但这 $${k}$ 年里这个量已经变了。`,
            ],
          ],
        );
      },
    ),
    kp(
      "a-new-time-unit",
      t("A new time unit", "新的时间单位"),
      t(
        "If a quantity is multiplied by $b$ every year, then every $n$ years it is multiplied by $b^n$, because $b^{t} = (b^n)^{t/n}$. So a model in years can be rewritten in decades, or in two-year periods, by raising the growth factor to the matching power.\n\n> **Watch out.** The new factor is the power $b^n$, not the product $n \\times b$.",
        "如果一个量每年乘以 $b$，那么每 $n$ 年就乘以 $b^n$，因为 $b^{t} = (b^n)^{t/n}$。所以以年为单位的模型可以改写为以十年或两年为单位，只要把增长因子乘上相应的次方。\n\n> **注意。** 新的因子是幂 $b^n$，不是积 $n \\times b$。",
      ),
      (rng) => {
        const b = rng.pick([Q.of(2), Q.of(3), Q.of(1, 2), Q.of(3, 2), Q.of(2, 3), Q.of(5, 4), Q.of(4)]);
        const n = rng.int(2, 3);
        const A = rng.int(2, 60) * 10;
        const unit = rng.pick([
          ["hours", "小时"],
          ["years", "年"],
          ["days", "天"],
        ] as const);
        const value = b.pow(n);
        const bl = b.toLatex();
        return worked(
          [
            `A quantity is modeled by $Q = ${A}(${bl})^t$, where $t$ is measured in ${unit[0]}. Written in terms of $p$, the number of ${n}-${unit[0].slice(0, -1)} periods, the model is $Q = ${A} \\cdot c^p$. What is $c$?`,
            `一个量用 $Q = ${A}(${bl})^t$ 建模，其中 $t$ 以${unit[1]}为单位。如果改用 $p$ 表示经过了多少个 ${n} ${unit[1]}的时段，模型就是 $Q = ${A} \\cdot c^p$。$c$ 是多少？`,
          ],
          value,
          [
            [["Relate the units", "联系两种单位"], [`Each period is $${n}$ ${unit[0]}:`, `每个时段是 $${n}$ ${unit[1]}：`], [`t = ${n}p`]],
            [
              ["Use a power of a power", "利用幂的乘方"],
              [`Substitute and group the exponent $${n}$ with the base:`, `代入，并把指数 $${n}$ 与底数放在一起：`],
              [`Q = ${A}(${bl})^{${n}p} = ${A}\\left((${bl})^{${n}}\\right)^p`, `c = (${bl})^{${n}} = ${value.toLatex()}`],
            ],
          ],
          [
            `After one period, $p = 1$ and $t = ${n}$, and both models give $${Q.of(A).mul(value).toLatex()}$.`,
            `经过一个时段时 $p = 1$、$t = ${n}$，两个模型都得到 $${Q.of(A).mul(value).toLatex()}$。`,
          ],
          [
            [
              b.mul(Q.of(n)),
              `This multiplies the factor by $${n}$ instead of raising it to the power $${n}$.`,
              `这里把因子乘以 $${n}$，而不是求它的 $${n}$ 次幂。`,
            ],
            [
              b.div(Q.of(n)),
              `This divides the factor by $${n}$; a longer period raises it to a power.`,
              `这里把因子除以 $${n}$；时段变长应该求它的幂。`,
            ],
            [
              b.pow(n + 1),
              `This raises the factor to the power $${n + 1}$, but each period is $${n}$ ${unit[0]}.`,
              `这里求了因子的 $${n + 1}$ 次幂，但每个时段是 $${n}$ ${unit[1]}。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A town's population is $1000 \\times 2^t$, with $t$ in years since 2020. A report wants to count the years from 2022 instead. What changes?",
      "一个镇的人口是 $1000 \\times 2^t$，其中 $t$ 是自 2020 年起的年数。一份报告想改为从 2022 年开始计年。什么会变？",
    ],
    [
      "Only the starting value: $1000 \\times 2^{s + 2} = 4000 \\times 2^s$, and the factor $2$ stays.",
      "只有初始值变：$1000 \\times 2^{s + 2} = 4000 \\times 2^s$，因子 $2$ 不变。",
    ],
    [
      "rewrite a model for a later starting time, rewrite it for a new time unit, and rewrite it for an earlier starting time.",
      "把模型改写为较晚的起始时刻，改写为新的时间单位，并改写为较早的起始时刻。",
    ],
  ],
);

/** extremaOfExponentialFunctions finds the greatest and least values of exponential functions on closed intervals. */
export const extremaOfExponentialFunctions = topic(
  "extrema-of-exponential-functions",
  t("Extrema of Exponential Functions", "指数函数的最值"),
  t(
    "Find the greatest and least values of $f(x) = a \\cdot b^x + c$ on a closed interval from whether it is increasing or decreasing.",
    "根据 $f(x) = a \\cdot b^x + c$ 是增函数还是减函数，求它在闭区间上的最大值和最小值。",
  ),
  ["graphing-exponential-decay-functions", "vertical-translations-of-exponential-growth-functions"],
  ["HSF.IF.B.4", "HSF.IF.C.7"],
  [
    kp(
      "greatest-value-on-an-interval",
      t("The greatest value on an interval", "区间上的最大值"),
      t(
        "$f(x) = a \\cdot b^x + c$ is monotonic: it only increases or only decreases. It increases when $a > 0$ and $b > 1$, or $a < 0$ and $0 < b < 1$, and decreases otherwise. So on a closed interval the extreme values occur at the endpoints, and the direction says which endpoint gives which.\n\n> **Watch out.** A negative $a$ flips the direction: $-2 \\times 3^x$ decreases although $3 > 1$, so look at both $a$ and $b$.",
        "$f(x) = a \\cdot b^x + c$ 是单调的：要么一直增大，要么一直减小。当 $a > 0$ 且 $b > 1$，或 $a < 0$ 且 $0 < b < 1$ 时它递增，否则递减。所以在闭区间上最值出现在端点，单调方向决定哪个端点给出哪个最值。\n\n> **注意。** 负的 $a$ 会使方向反转：虽然 $3 > 1$，$-2 \\times 3^x$ 却递减，所以 $a$ 和 $b$ 都要看。",
      ),
      (rng) => {
        const a = rng.pick([1, 2, 3, 5, -1, -2, -4]);
        const b = rng.pick([Q.of(2), Q.of(3), Q.of(1, 2), Q.of(1, 3)]);
        const c = rng.int(-20, 20);
        const p = rng.int(-3, 1);
        const q = p + rng.int(1, 4);
        const f = (x: number) => Q.of(a).mul(b.pow(x)).add(Q.of(c));
        const max = rng.bool();
        const [fp, fq] = [f(p), f(q)];
        const value = max ? (fp.sub(fq).sign() > 0 ? fp : fq) : fp.sub(fq).sign() < 0 ? fp : fq;
        const other = value.eq(fp) ? fq : fp;
        const fl = `${a === 1 ? "" : a === -1 ? "-" : a}${b.d === 1n ? b.toLatex() : `\\left(${b.toLatex()}\\right)`}^x ${c < 0 ? "-" : "+"} ${Math.abs(c)}`;
        const increasing = a > 0 === b.sub(Q.one).sign() > 0;
        const at = value.eq(fq) ? q : p;
        return worked(
          [
            `What is the ${max ? "greatest" : "least"} value of $f(x) = ${fl}$ for $${p} \\le x \\le ${q}$?`,
            `当 $${p} \\le x \\le ${q}$ 时，$f(x) = ${fl}$ 的${max ? "最大" : "最小"}值是多少？`,
          ],
          value,
          [
            [
              ["Find the direction", "判断单调方向"],
              [
                `With $a = ${a}$ and base $${b.toLatex()}$, $f$ is ${increasing ? "increasing" : "decreasing"}.`,
                `$a = ${a}$，底数为 $${b.toLatex()}$，所以 $f$ ${increasing ? "递增" : "递减"}。`,
              ],
            ],
            [
              ["Evaluate at the endpoint", "在端点处求值"],
              [`So its ${max ? "greatest" : "least"} value is at $x = ${at}$:`, `所以${max ? "最大" : "最小"}值在 $x = ${at}$ 处取得：`],
              [`f(${at}) = ${value.toLatex()}`],
            ],
          ],
          [
            `At the other endpoint, $f(${at === q ? p : q}) = ${other.toLatex()}$, which is ${max ? "less" : "greater"}.`,
            `在另一个端点，$f(${at === q ? p : q}) = ${other.toLatex()}$，比它${max ? "小" : "大"}。`,
          ],
          [
            [
              other,
              `This is the value at the other endpoint, the ${max ? "least" : "greatest"} value.`,
              `这是另一个端点处的值，即${max ? "最小" : "最大"}值。`,
            ],
            [Q.of(c), `This is the asymptote $y = ${c}$, which $f$ never reaches.`, `这是渐近线 $y = ${c}$，$f$ 永远达不到它。`],
            [f(0), "This is $f(0)$, but $0$ is not an endpoint of the interval.", "这是 $f(0)$，但 $0$ 不是区间的端点。"],
          ],
        );
      },
    ),
    kp(
      "bounds-from-the-asymptote",
      t("Bounds from the asymptote", "由渐近线得到的界"),
      t(
        "Since $b^x$ is always positive, $a \\cdot b^x + c$ is always greater than $c$ when $a > 0$ and always less than $c$ when $a < 0$. The horizontal asymptote $y = c$ is a bound the function approaches but never reaches, so the function has no greatest or least value on that side.\n\n> **Watch out.** The bound is the asymptote $c$, not the intercept $f(0) = a + c$, and it is never reached, so the inequality is strict.",
        "由于 $b^x$ 总是正数，当 $a > 0$ 时 $a \\cdot b^x + c$ 总大于 $c$，当 $a < 0$ 时总小于 $c$。水平渐近线 $y = c$ 是函数无限接近却永远达不到的界，所以函数在那一侧没有最大值或最小值。\n\n> **注意。** 界是渐近线 $c$，不是截距 $f(0) = a + c$；而且永远达不到，所以不等式是严格的。",
      ),
      (rng) => {
        const a = rng.pick([1, 2, 3, 6, -1, -2, -5]);
        const b = rng.pick([2, 3, 4, 5, 10]);
        const c = rng.int(-25, 25);
        const fl = `${a === 1 ? "" : a === -1 ? "-" : a} \\cdot ${b}^x ${c < 0 ? "-" : "+"} ${Math.abs(c)}`
          .replace(/^ \\cdot /, "")
          .replace(/^- \\cdot /, "-");
        const op = a > 0 ? ">" : "<";
        return bounded(
          [
            `Every output of $f(x) = ${fl}$ satisfies an inequality $y > m$ or $y < m$, with $m$ as close as possible to the outputs. Write that inequality.`,
            `$f(x) = ${fl}$ 的每个输出都满足形如 $y > m$ 或 $y < m$ 的不等式，其中 $m$ 尽可能接近这些输出。写出这个不等式。`,
          ],
          "y",
          op,
          c,
          [
            [
              ["Find the sign of the power term", "判断幂项的符号"],
              [
                `$${b}^x$ is always positive, so $${a} \\times ${b}^x$ is always ${a > 0 ? "positive" : "negative"}:`,
                `$${b}^x$ 总是正数，所以 $${a} \\times ${b}^x$ 总是${a > 0 ? "正数" : "负数"}：`,
              ],
              [`${a} \\times ${b}^x ${op} 0`],
            ],
            [
              ["Add the constant", "加上常数"],
              [
                `Adding $${c}$, the outputs come as close to $${c}$ as we like but never equal it:`,
                `加上 $${c}$ 后，输出可以任意接近 $${c}$，但永远不等于它：`,
              ],
              [`y ${op} ${c}`],
            ],
          ],
          [
            `Try $x = 0$: $f(0) = ${a + c}$, and indeed $${a + c} ${op} ${c}$.`,
            `试 $x = 0$：$f(0) = ${a + c}$，确实 $${a + c} ${op} ${c}$。`,
          ],
          [
            [
              op === ">" ? "<" : ">",
              c,
              `This reverses the inequality: $${a} \\times ${b}^x$ is ${a > 0 ? "positive" : "negative"}.`,
              `这里不等号方向反了：$${a} \\times ${b}^x$ 是${a > 0 ? "正数" : "负数"}。`,
            ],
            [
              op,
              a + c,
              `This uses $f(0) = ${a + c}$, which is an output, not the bound.`,
              `这里用了 $f(0) = ${a + c}$，它是一个输出，不是界。`,
            ],
            [op === ">" ? ">=" : "<=", c, `This includes $${c}$, which $f$ never reaches.`, `这里包括了 $${c}$，而 $f$ 永远达不到它。`],
          ],
        );
      },
    ),
  ],
  [
    [
      "A cup of tea cools so that its temperature is $20 + 60 \\times \\left(\\frac{1}{2}\\right)^t$ degrees after $t$ hours. During the first $2$ hours, when is it hottest?",
      "一杯茶逐渐变凉，$t$ 小时后温度为 $20 + 60 \\times \\left(\\frac{1}{2}\\right)^t$ 度。在最初 $2$ 小时内，什么时候最烫？",
    ],
    [
      "The function decreases, so it is hottest at the start: at $t = 0$ it is $20 + 60 = 80$ degrees.",
      "这个函数递减，所以开始时最烫：$t = 0$ 时是 $20 + 60 = 80$ 度。",
    ],
    [
      "find the greatest value on an interval, find bounds from the asymptote, and find the greatest value of a decaying function.",
      "求区间上的最大值，由渐近线求界，并求衰减函数的最大值。",
    ],
  ],
);

/** determiningUnknownParametersInExponentialFunctions finds a and b in a·bˣ + c from points and the asymptote. */
export const determiningUnknownParametersInExponentialFunctions = topic(
  "determining-unknown-parameters-in-exponential-functions",
  t("Determining Unknown Parameters in Exponential Functions", "确定指数函数中的未知参数"),
  t(
    "Find the constants of $f(x) = a \\cdot b^x$ or $a \\cdot b^x + c$ from points on its graph and its asymptote.",
    "由图像上的点和渐近线求 $f(x) = a \\cdot b^x$ 或 $a \\cdot b^x + c$ 中的常数。",
  ),
  ["vertical-translations-of-exponential-growth-functions"],
  ["HSF.LE.A.2"],
  [
    kp(
      "base-from-two-points",
      t("The base from two points", "由两点求底数"),
      t(
        "For $f(x) = a \\cdot b^x$, dividing two outputs cancels $a$: $\\frac{f(x_2)}{f(x_1)} = b^{x_2 - x_1}$. With $f(0) = 5$ and $f(2) = 45$, $b^2 = 9$ and, since $b > 0$, $b = 3$. Then $a = f(0)$. The ratio of outputs depends only on how far apart the inputs are, not on where they start.\n\n> **Watch out.** Divide the outputs, do not subtract them, and when the inputs are more than $1$ apart the ratio is a power of $b$, so take its root.",
        "对于 $f(x) = a \\cdot b^x$，两个输出相除可以消去 $a$：$\\frac{f(x_2)}{f(x_1)} = b^{x_2 - x_1}$。若 $f(0) = 5$，$f(2) = 45$，则 $b^2 = 9$，又因 $b > 0$，所以 $b = 3$。再由 $a = f(0)$ 求出 $a$。输出之比只取决于两个输入相差多少，而与从哪里开始无关。\n\n> **注意。** 输出要相除而不是相减；两个输入相差超过 $1$ 时，比值是 $b$ 的幂，要开方。",
      ),
      (rng) => {
        const b = rng.pick([Q.of(2), Q.of(3), Q.of(4), Q.of(5), Q.of(1, 2), Q.of(1, 3), Q.of(3, 2)]);
        const gap = rng.int(1, 3);
        const x1 = rng.int(0, 2);
        const base = b.d === 1n ? 1 : Number(b.d) ** (x1 + gap);
        const a = rng.int(1, 9) * base;
        const y1 = Q.of(a).mul(b.pow(x1));
        const y2 = Q.of(a).mul(b.pow(x1 + gap));
        return worked(
          [
            `The graph of $f(x) = a \\cdot b^x$, with $b > 0$, passes through $(${x1}, ${y1.toLatex()})$ and $(${x1 + gap}, ${y2.toLatex()})$. What is $b$?`,
            `$f(x) = a \\cdot b^x$（$b > 0$）的图像经过 $(${x1}, ${y1.toLatex()})$ 和 $(${x1 + gap}, ${y2.toLatex()})$。$b$ 是多少？`,
          ],
          b,
          [
            [
              ["Divide the outputs", "输出相除"],
              [`Dividing cancels $a$, and the inputs are $${gap}$ apart:`, `相除消去 $a$，两个输入相差 $${gap}$：`],
              [`${pow("b", gap)} = \\frac{${y2.toLatex()}}{${y1.toLatex()}} = ${y2.div(y1).toLatex()}`],
            ],
            gap === 1
              ? [["Read the base", "读出底数"], ["The ratio is the base itself:", "这个比值就是底数本身："], [`b = ${b.toLatex()}`]]
              : [["Take the root", "开方"], ["Since $b > 0$, take the positive root:", "因为 $b > 0$，取正的根："], [`b = ${b.toLatex()}`]],
          ],
          [
            `$${y1.toLatex()} \\times ${pow(`\\left(${b.toLatex()}\\right)`, gap)} = ${y2.toLatex()}$, the second output.`,
            `$${y1.toLatex()} \\times ${pow(`\\left(${b.toLatex()}\\right)`, gap)} = ${y2.toLatex()}$，正是第二个输出。`,
          ],
          [
            [y2.div(y1), `This is $${pow("b", gap)}$; take its root to get $b$.`, `这是 $${pow("b", gap)}$；要开方才得到 $b$。`],
            [
              y2.sub(y1).div(Q.of(gap)),
              "This subtracts the outputs, as for a line; an exponential function multiplies, so divide them.",
              "这里像直线那样把输出相减；指数函数是相乘关系，应该相除。",
            ],
            [Q.of(a), "This is the coefficient $a$, the value at $x = 0$, not the base.", "这是系数 $a$，即 $x = 0$ 处的值，不是底数。"],
          ],
        );
      },
    ),
    kp(
      "parameters-with-an-asymptote",
      t("Parameters with an asymptote", "有渐近线时的参数"),
      t(
        "For $f(x) = a \\cdot b^x + c$, the horizontal asymptote is $y = c$, and $f(0) = a + c$ because $b^0 = 1$. So the asymptote gives $c$, the $y$-intercept gives $a = f(0) - c$, and one more point gives $b$.\n\n> **Watch out.** Subtract $c$ before using the points: $a$ is $f(0) - c$, not $f(0)$, and only $a \\cdot b^x$ grows by the factor $b$.",
        "对于 $f(x) = a \\cdot b^x + c$，水平渐近线为 $y = c$，并且由于 $b^0 = 1$，$f(0) = a + c$。所以渐近线给出 $c$，$y$ 轴截距给出 $a = f(0) - c$，再用一个点求出 $b$。\n\n> **注意。** 使用这些点之前先减去 $c$：$a$ 是 $f(0) - c$，不是 $f(0)$；只有 $a \\cdot b^x$ 按因子 $b$ 增长。",
      ),
      (rng) => {
        const a = rng.pick([-8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
        const b = rng.int(2, 5);
        const c = rng.nonZero(-15, 15);
        const ask = rng.pick(["b", "f(2)"] as const);
        const f1 = a * b + c;
        const f2 = a * b * b + c;
        const walk: Walk[] = [
          [["Use the asymptote", "利用渐近线"], ["The horizontal asymptote is $y = c$:", "水平渐近线是 $y = c$："], [`c = ${c}`]],
          [
            ["Use the intercept", "利用截距"],
            ["Since $b^0 = 1$, the $y$-intercept is $a + c$:", "因为 $b^0 = 1$，$y$ 轴截距是 $a + c$："],
            [`a + c = ${a + c}`, `a = ${a}`],
          ],
          [
            ["Use the point", "利用这个点"],
            ["Substitute $x = 1$:", "代入 $x = 1$："],
            [`${a}b${signed(c)} = ${f1}`, `b = ${b}`],
          ],
        ];
        if (ask !== "b")
          walk.push([
            ["Evaluate", "求值"],
            ["Substitute $x = 2$:", "代入 $x = 2$："],
            [`f(2) = ${a} \\times ${b}^{2}${signed(c)} = ${f2}`],
          ]);
        return worked(
          [
            `The graph of $f(x) = a \\cdot b^x + c$ has the horizontal asymptote $y = ${c}$, crosses the $y$-axis at $y = ${a + c}$ and passes through $(1, ${f1})$. What is $${ask}$?`,
            `$f(x) = a \\cdot b^x + c$ 的图像有水平渐近线 $y = ${c}$，与 $y$ 轴交于 $y = ${a + c}$，并经过 $(1, ${f1})$。$${ask}$ 是多少？`,
          ],
          ask === "b" ? b : f2,
          walk,
          ask === "b"
            ? [
                `$f(1) = ${a} \\times ${b}${signed(c)} = ${f1}$, the given point.`,
                `$f(1) = ${a} \\times ${b}${signed(c)} = ${f1}$，正是给定的点。`,
              ]
            : [
                `Above the asymptote the outputs are $${a}$, $${a * b}$ and $${a * b * b}$, each $${b}$ times the one before.`,
                `减去渐近线后，输出依次是 $${a}$、$${a * b}$、$${a * b * b}$，每个都是前一个的 $${b}$ 倍。`,
              ],
          ask === "b"
            ? [
                [Q.of(f1, a + c || 1), "This divides the outputs without subtracting $c$ first.", "这里没有先减去 $c$ 就把输出相除了。"],
                [Q.of(f1 - c), `This is $${a}b$, the height above the asymptote, not $b$.`, `这是 $${a}b$，即高出渐近线的部分，不是 $b$。`],
                [
                  Q.of(b + 1),
                  `This does not solve $${a}b${signed(c)} = ${f1}$, which gives $b = ${b}$.`,
                  `这不满足 $${a}b${signed(c)} = ${f1}$，解得应是 $b = ${b}$。`,
                ],
              ]
            : [
                [2 * a * b + c, "This doubles $ab$ instead of multiplying by $b$ again.", "这里把 $ab$ 乘以 $2$，应该再乘以 $b$。"],
                [a * b * b, `This leaves out the constant $c = ${c}$.`, `这里漏掉了常数 $c = ${c}$。`],
                [
                  f1 * b,
                  "This multiplies the whole output by $b$, but only $a \\times b^x$ grows; $c$ stays.",
                  "这里把整个输出乘以 $b$，但只有 $a \\times b^x$ 增长，$c$ 不变。",
                ],
              ],
        );
      },
    ),
  ],
  [
    [
      "A lab counts $5$ cells at hour $0$ and $45$ cells at hour $2$, and the count grows by the same factor every hour. What is that factor?",
      "实验室在第 $0$ 小时数到 $5$ 个细胞，在第 $2$ 小时数到 $45$ 个，细胞数每小时乘以同一个因子。这个因子是多少？",
    ],
    [
      "Divide the counts: $b^2 = \\frac{45}{5} = 9$, so $b = 3$, and the starting value is $a = 5$.",
      "两个数相除：$b^2 = \\frac{45}{5} = 9$，所以 $b = 3$，初始值 $a = 5$。",
    ],
    [
      "find the base from two points, find the parameters when there is an asymptote, and find the initial value from two points.",
      "由两点求底数，求有渐近线时的参数，并由两点求初始值。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Rational expressions and many-variable equations

/** addingRationalExpressionsUsingPolynomialFactorization adds rational expressions after factoring their denominators. */
export const addingRationalExpressionsUsingPolynomialFactorization = topic(
  "adding-rational-expressions-using-polynomial-factorization",
  t("Adding Rational Expressions Using Polynomial Factorization", "通过多项式因式分解加减分式"),
  t(
    "Factor the denominators of rational expressions to find their least common denominator, then add and simplify.",
    "把分式的分母分解因式以求最简公分母，再相加并化简。",
  ),
  ["adding-rational-expressions-with-unlike-denominators", "simplifying-rational-expressions-using-polynomial-factorization"],
  ["HSA.APR.D.6"],
  [
    kp(
      "a-factored-common-denominator",
      t("A denominator that contains the other", "包含另一个分母的分母"),
      t(
        "Factor each denominator before adding. In $\\frac{1}{x - 3} + \\frac{5}{x^2 - 9}$ the second denominator is $(x - 3)(x + 3)$, which already contains $x - 3$, so it is the least common denominator. Multiply the first fraction by $\\frac{x + 3}{x + 3}$ and add the numerators.\n\n> **Watch out.** Multiply the numerator as well as the denominator: the $1$ becomes $x + 3$, not $1$.",
        "相加之前先把每个分母分解因式。在 $\\frac{1}{x - 3} + \\frac{5}{x^2 - 9}$ 中，第二个分母是 $(x - 3)(x + 3)$，它已经包含 $x - 3$，所以就是最简公分母。把第一个分式乘以 $\\frac{x + 3}{x + 3}$，再把分子相加。\n\n> **注意。** 分子和分母都要乘：分子 $1$ 变成 $x + 3$，而不是仍为 $1$。",
      ),
      (rng) => {
        const a = rng.int(1, 9);
        const sign = rng.pick([1, -1]);
        let c = rng.nonZero(-12, 12);
        if (sign * a + c === a || sign * a + c === -a) c += 1;
        if (c === 0) c = 1;
        // 1/(x - sa) + c/(x^2 - a^2) = (x + sa + c)/(x^2 - a^2)
        const s = sign * a;
        const numer = linear(1, s + c);
        const answer = `\\frac{${numer}}{x^2 - ${a * a}}`;
        const at0 = Q.of(s + c, -a * a).toLatex();
        return phrased(
          [
            `Write $\\frac{1}{${linear(1, -s)}} ${c < 0 ? "-" : "+"} \\frac{${Math.abs(c)}}{x^2 - ${a * a}}$ as a single fraction in lowest terms.`,
            `把 $\\frac{1}{${linear(1, -s)}} ${c < 0 ? "-" : "+"} \\frac{${Math.abs(c)}}{x^2 - ${a * a}}$ 写成一个最简分式。`,
          ],
          answer,
          [
            [
              ["Factor the denominator", "分解分母"],
              ["The second denominator is a difference of squares:", "第二个分母是平方差："],
              [`x^2 - ${a * a} = ${lf(1, -s)}${lf(1, s)}`],
            ],
            [
              ["Rewrite the first fraction", "改写第一个分式"],
              [`Multiply its top and bottom by $${linear(1, s)}$:`, `把它的分子分母同乘 $${linear(1, s)}$：`],
              [`\\frac{1}{${linear(1, -s)}} = \\frac{${linear(1, s)}}{x^2 - ${a * a}}`],
            ],
            [
              ["Add the numerators", "分子相加"],
              ["Over the common denominator, add the tops:", "在公分母上把分子相加："],
              [`\\frac{${linear(1, s)}}{x^2 - ${a * a}} ${c < 0 ? "-" : "+"} \\frac{${Math.abs(c)}}{x^2 - ${a * a}} = ${answer}`],
            ],
          ],
          [
            `At $x = 0$ the sum is $${Q.of(1, -s).toLatex()} + ${paren(Q.of(c, -a * a))} = ${at0}$, and the answer gives $\\frac{${s + c}}{${-a * a}} = ${at0}$.`,
            `当 $x = 0$ 时，和为 $${Q.of(1, -s).toLatex()} + ${paren(Q.of(c, -a * a))} = ${at0}$，答案也得 $\\frac{${s + c}}{${-a * a}} = ${at0}$。`,
          ],
          [
            [
              `\\frac{${1 + c}}{x^2 - ${a * a}}`,
              `This adds the numerators without multiplying the $1$ by $${linear(1, s)}$.`,
              `这里没有把 $1$ 乘以 $${linear(1, s)}$ 就把分子相加了。`,
            ],
            [
              `\\frac{${linear(1, c - s)}}{x^2 - ${a * a}}`,
              `This multiplies by $${linear(1, -s)}$, the factor already there, instead of $${linear(1, s)}$.`,
              `这里乘的是已有的因式 $${linear(1, -s)}$，应该乘 $${linear(1, s)}$。`,
            ],
            [
              `\\frac{${1 + c}}{${linear(1, -s)}}`,
              "This adds the numerators and keeps the first denominator, but the denominators differ.",
              "这里把分子相加并保留第一个分母，但两个分母并不相同。",
            ],
          ],
          { lowest: true },
        );
      },
    ),
    kp(
      "two-trinomial-denominators",
      t("Two trinomial denominators", "两个三项式分母"),
      t(
        "When both denominators are trinomials, factor them and look for a shared factor. For $\\frac{1}{(x + m)(x + n)}$ and $\\frac{1}{(x + m)(x + k)}$ the least common denominator is $(x + m)(x + n)(x + k)$: the shared factor appears once, not twice.\n\n> **Watch out.** Each numerator is multiplied by the factor its denominator lacks: $x + k$ for the first fraction and $x + n$ for the second.",
        "当两个分母都是三项式时，先分解因式，再找公共因式。对于 $\\frac{1}{(x + m)(x + n)}$ 和 $\\frac{1}{(x + m)(x + k)}$，最简公分母是 $(x + m)(x + n)(x + k)$：公共因式只出现一次，而不是两次。\n\n> **注意。** 每个分子要乘以它的分母缺少的因式：第一个分式乘 $x + k$，第二个乘 $x + n$。",
      ),
      (rng) => {
        let m = 0;
        let n = 0;
        let k = 0;
        do {
          [m, n, k] = rng.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], 3) as [number, number, number];
        } while (n + k === 2 * m);
        const d1 = poly([1, "x^2"], [m + n, "x"], [m * n, ""]);
        const d2 = poly([1, "x^2"], [m + k, "x"], [m * k, ""]);
        const answer = `\\frac{${linear(2, n + k)}}{${lf(1, m)}${lf(1, n)}${lf(1, k)}}`;
        const lcd = `${lf(1, m)}${lf(1, n)}${lf(1, k)}`;
        const at0 = Q.of(n + k, m * n * k).toLatex();
        return phrased(
          [
            `Write $\\frac{1}{${d1}} + \\frac{1}{${d2}}$ as a single fraction in lowest terms.`,
            `把 $\\frac{1}{${d1}} + \\frac{1}{${d2}}$ 写成一个最简分式。`,
          ],
          answer,
          [
            [
              ["Factor both denominators", "分解两个分母"],
              [`They share the factor $${lf(1, m)}$:`, `它们有公共因式 $${lf(1, m)}$：`],
              [`${d1} = ${lf(1, m)}${lf(1, n)}`, `${d2} = ${lf(1, m)}${lf(1, k)}`],
            ],
            [
              ["Rewrite over the common denominator", "通分"],
              [
                `Take the shared factor once; the numerators become $${linear(1, k)}$ and $${linear(1, n)}$:`,
                `公共因式只取一次；分子变为 $${linear(1, k)}$ 和 $${linear(1, n)}$：`,
              ],
              [`\\frac{${linear(1, k)}}{${lcd}} + \\frac{${linear(1, n)}}{${lcd}}`],
            ],
            [
              ["Add the numerators", "分子相加"],
              [
                `$${linear(1, k)}$ and $${linear(1, n)}$ add to $${linear(2, n + k)}$:`,
                `$${linear(1, k)}$ 与 $${linear(1, n)}$ 相加得 $${linear(2, n + k)}$：`,
              ],
              [answer],
            ],
          ],
          [
            `At $x = 0$ the sum is $${Q.of(1, m * n).toLatex()} + ${paren(Q.of(1, m * k))} = ${at0}$, and the answer gives $${at0}$ too.`,
            `当 $x = 0$ 时，和为 $${Q.of(1, m * n).toLatex()} + ${paren(Q.of(1, m * k))} = ${at0}$，答案也得 $${at0}$。`,
          ],
          [
            [
              `\\frac{2}{${lcd}}`,
              "This adds the numerators $1 + 1$ without multiplying each by its missing factor.",
              "这里直接把分子 $1 + 1$ 相加，没有乘以各自缺少的因式。",
            ],
            [
              `\\frac{${linear(2, n + k)}}{${lf(1, m)}^2${lf(1, n)}${lf(1, k)}}`,
              `This uses the shared factor $${lf(1, m)}$ twice in the denominator.`,
              `这里在分母中把公共因式 $${lf(1, m)}$ 用了两次。`,
            ],
            [
              `\\frac{2}{${d1} + ${d2}}`,
              "This adds the denominators; fractions are added over a common denominator.",
              "这里把分母相加了；分式相加要先通分。",
            ],
          ],
          { lowest: true },
        );
      },
    ),
  ],
  [
    [
      "To add $\\frac{1}{x - 3}$ and $\\frac{5}{x^2 - 9}$, do we need the denominator $(x - 3)(x^2 - 9)$?",
      "要把 $\\frac{1}{x - 3}$ 与 $\\frac{5}{x^2 - 9}$ 相加，需要用分母 $(x - 3)(x^2 - 9)$ 吗？",
    ],
    [
      "No: $x^2 - 9 = (x - 3)(x + 3)$ already contains $x - 3$, so it is the common denominator, and the sum is $\\frac{x + 8}{x^2 - 9}$.",
      "不需要：$x^2 - 9 = (x - 3)(x + 3)$ 已经含有 $x - 3$，所以它就是公分母，和为 $\\frac{x + 8}{x^2 - 9}$。",
    ],
    [
      "add over a denominator that contains the other, add two fractions with trinomial denominators, and subtract with a factored denominator.",
      "在包含另一个分母的分母上相加，把两个三项式分母的分式相加，并在已分解的分母上相减。",
    ],
  ],
);

/** fractionsOfFractionsWithAlgebraicExpressions simplifies complex fractions with variables. */
export const fractionsOfFractionsWithAlgebraicExpressions = topic(
  "fractions-of-fractions-with-algebraic-expressions",
  t("Fractions of Fractions With Algebraic Expressions", "含代数式的繁分式"),
  t(
    "Simplify fractions whose numerator and denominator contain fractions, by multiplying both by a common denominator.",
    "通过把分子分母同乘一个公分母，化简分子分母中含有分式的繁分式。",
  ),
  ["dividing-rational-expressions", "simplifying-rational-expressions-using-polynomial-factorization"],
  ["HSA.APR.D.6"],
  [
    kp(
      "dividing-monomial-fractions",
      t("A fraction over a fraction", "分式除以分式"),
      t(
        "A fraction of fractions is a division: $\\frac{\\frac{p}{x}}{\\frac{q}{x^2}} = \\frac{p}{x} \\cdot \\frac{x^2}{q} = \\frac{px}{q}$. Multiply by the reciprocal of the denominator, then cancel common factors of the numbers and of $x$.\n\n> **Watch out.** Flip only the bottom fraction, and when cancelling powers of $x$ subtract their exponents rather than adding them.",
        "繁分式就是除法：$\\frac{\\frac{p}{x}}{\\frac{q}{x^2}} = \\frac{p}{x} \\cdot \\frac{x^2}{q} = \\frac{px}{q}$。乘以分母的倒数，再约去数字和 $x$ 的公因式。\n\n> **注意。** 只把下面的分式颠倒；约去 $x$ 的幂时指数要相减，而不是相加。",
      ),
      (rng) => {
        const p = rng.int(1, 12);
        const q = rng.int(2, 12);
        const e1 = rng.int(1, 3);
        const e2 = rng.int(e1 + 1, e1 + 3);
        const d = e2 - e1;
        const xv = d === 1 ? "x" : `x^${d}`;
        const answer = frac(p, q, xv);
        const pw = (e: number) => (e === 1 ? "x" : `x^${e}`);
        const at2 = Q.of(p * 2 ** d, q).toLatex();
        return phrased(
          [
            `For $x \\ne 0$, simplify $\\frac{\\frac{${p}}{${pw(e1)}}}{\\frac{${q}}{${pw(e2)}}}$.`,
            `当 $x \\ne 0$ 时，化简 $\\frac{\\frac{${p}}{${pw(e1)}}}{\\frac{${q}}{${pw(e2)}}}$。`,
          ],
          answer,
          [
            [
              ["Multiply by the reciprocal", "乘以倒数"],
              ["Dividing by the bottom fraction means multiplying by it flipped:", "除以下面的分式，就是乘以它的倒数："],
              [`\\frac{${p}}{${pw(e1)}} \\times \\frac{${pw(e2)}}{${q}} = \\frac{${p}${pw(e2)}}{${q}${pw(e1)}}`],
            ],
            [
              ["Cancel common factors", "约去公因式"],
              [`Cancel the numbers and $${pw(e1)}$, which leaves $${xv}$ on top:`, `约去数字的公因数和 $${pw(e1)}$，分子剩下 $${xv}$：`],
              [`\\frac{${p}${pw(e2)}}{${q}${pw(e1)}} = ${answer}`],
            ],
          ],
          [
            `At $x = 2$ the original is $\\frac{${p}}{${2 ** e1}} \\div \\frac{${q}}{${2 ** e2}} = ${at2}$, and the answer gives $${at2}$ too.`,
            `当 $x = 2$ 时，原式是 $\\frac{${p}}{${2 ** e1}} \\div \\frac{${q}}{${2 ** e2}} = ${at2}$，答案也得 $${at2}$。`,
          ],
          [
            [
              frac(q, p, xv),
              "This flips the numbers as well; only the bottom fraction is flipped.",
              "这里把数字也颠倒了；只有下面的分式要颠倒。",
            ],
            [
              `\\frac{${p}}{${q}${xv}}`,
              `This puts $${xv}$ in the denominator, but $${pw(e2)}$ over $${pw(e1)}$ leaves it on top.`,
              `这里把 $${xv}$ 放进了分母，但 $${pw(e2)}$ 除以 $${pw(e1)}$ 后它在分子上。`,
            ],
            [
              frac(p, q, pw(e1 + e2)),
              "This adds the exponents of $x$; cancelling subtracts them.",
              "这里把 $x$ 的指数相加了；约分应该相减。",
            ],
          ],
          { lowest: true },
        );
      },
    ),
    kp(
      "clearing-inner-denominators",
      t("Clearing the inner denominators", "消去内层分母"),
      t(
        "When the numerator and denominator are sums containing fractions, multiply both by the least common denominator of all the small fractions. For $\\frac{1 + \\frac{a}{x}}{1 - \\frac{a^2}{x^2}}$ multiply by $x^2$ to get $\\frac{x^2 + ax}{x^2 - a^2} = \\frac{x(x + a)}{(x - a)(x + a)} = \\frac{x}{x - a}$.\n\n> **Watch out.** Multiply every term of the top and the bottom, the $1$s included, and cancel only common factors, never single terms.",
        "当分子和分母是含分式的和时，把两者都乘以所有小分式的最简公分母。对于 $\\frac{1 + \\frac{a}{x}}{1 - \\frac{a^2}{x^2}}$，乘以 $x^2$ 得 $\\frac{x^2 + ax}{x^2 - a^2} = \\frac{x(x + a)}{(x - a)(x + a)} = \\frac{x}{x - a}$。\n\n> **注意。** 分子分母的每一项都要乘，包括 $1$；只能约去公因式，不能约去单独的项。",
      ),
      (rng) => {
        const a = rng.nonZero(-12, 12);
        const kind = rng.bool();
        const ab = Math.abs(a);
        const plus = a > 0 ? "+" : "-";
        if (kind) {
          const answer = `\\frac{x}{${linear(1, -a)}}`;
          return phrased(
            [
              `Simplify $\\frac{1 ${plus} \\frac{${ab}}{x}}{1 - \\frac{${a * a}}{x^2}}$.`,
              `化简 $\\frac{1 ${plus} \\frac{${ab}}{x}}{1 - \\frac{${a * a}}{x^2}}$。`,
            ],
            answer,
            [
              [
                ["Clear the inner denominators", "消去内层分母"],
                ["Multiply every term of the top and the bottom by $x^2$:", "把分子分母的每一项都乘以 $x^2$："],
                [`\\frac{x^2 ${plus} ${term(ab)}}{x^2 - ${a * a}}`],
              ],
              [
                ["Factor and cancel", "分解并约分"],
                [`The common factor is $${lf(1, a)}$:`, `公因式是 $${lf(1, a)}$：`],
                [`\\frac{x${lf(1, a)}}{${lf(1, -a)}${lf(1, a)}} = ${answer}`],
              ],
            ],
            [
              `At $x = ${2 * a}$ the original is $\\frac{3}{2} \\div \\frac{3}{4} = 2$, and the answer is $\\frac{${2 * a}}{${a}} = 2$.`,
              `当 $x = ${2 * a}$ 时，原式是 $\\frac{3}{2} \\div \\frac{3}{4} = 2$，答案是 $\\frac{${2 * a}}{${a}} = 2$。`,
            ],
            [
              [
                `\\frac{x}{${linear(1, a)}}`,
                `This cancels the wrong factor: $${lf(1, a)}$ is the common one, which leaves $${linear(1, -a)}$ below.`,
                `这里约错了因式：公因式是 $${lf(1, a)}$，分母剩下 $${linear(1, -a)}$。`,
              ],
              [
                `\\frac{1}{${linear(1, -a)}}`,
                "This cancels the $x$ on top as well, but it is not a factor of the bottom.",
                "这里把分子的 $x$ 也约掉了，但它不是分母的因式。",
              ],
              [
                `\\frac{${linear(1, a)}}{${linear(1, -a)}}`,
                `This drops the factor $x$ from the top instead of the common factor $${lf(1, a)}$.`,
                `这里从分子去掉的是因式 $x$，而不是公因式 $${lf(1, a)}$。`,
              ],
            ],
            { lowest: true },
          );
        }
        // (1/x + 1/a) / (1/x^2 - 1/a^2) = ax/(a - x)
        const answer = `\\frac{${term(a)}}{${poly([a, ""], [-1, "x"])}}`;
        const sum = poly([a, ""], [1, "x"]);
        const gap = poly([a, ""], [-1, "x"]);
        return phrased(
          [
            `Simplify $\\frac{\\frac{1}{x} ${plus} \\frac{1}{${ab}}}{\\frac{1}{x^2} - \\frac{1}{${a * a}}}$.`,
            `化简 $\\frac{\\frac{1}{x} ${plus} \\frac{1}{${ab}}}{\\frac{1}{x^2} - \\frac{1}{${a * a}}}$。`,
          ],
          answer,
          [
            [
              ["Clear the inner denominators", "消去内层分母"],
              [
                `Multiply every term of the top and the bottom by $${term(a * a, "x^2")}$:`,
                `把分子分母的每一项都乘以 $${term(a * a, "x^2")}$：`,
              ],
              [`\\frac{${term(a * a)} ${plus} ${term(ab, "x^2")}}{${a * a} - x^2}`],
            ],
            [
              ["Factor and cancel", "分解并约分"],
              [`The common factor is $${sum}$:`, `公因式是 $${sum}$：`],
              [`\\frac{${term(a)}(${sum})}{(${gap})(${sum})} = ${answer}`],
            ],
          ],
          [
            `At $x = ${2 * a}$ the original is $${Q.of(3, 2 * a).toLatex()} \\div ${paren(Q.of(-3, 4 * a * a))} = ${-2 * a}$, and the answer is $\\frac{${2 * a * a}}{${-a}} = ${-2 * a}$.`,
            `当 $x = ${2 * a}$ 时，原式是 $${Q.of(3, 2 * a).toLatex()} \\div ${paren(Q.of(-3, 4 * a * a))} = ${-2 * a}$，答案是 $\\frac{${2 * a * a}}{${-a}} = ${-2 * a}$。`,
          ],
          [
            [
              `\\frac{${term(a)}}{${sum}}`,
              `This cancels the wrong factor: $${sum}$ is the common one, which leaves $${gap}$ below.`,
              `这里约错了因式：公因式是 $${sum}$，分母剩下 $${gap}$。`,
            ],
            [
              `\\frac{${term(a * a, "x^2")}}{${gap}}`,
              `This multiplies the top by $${term(a * a, "x^2")}$ without multiplying out its fractions.`,
              `这里把分子乘以 $${term(a * a, "x^2")}$，却没有把其中的分式乘开。`,
            ],
            [
              `\\frac{1}{${gap}}`,
              `This cancels the factor $${term(a)}$ on top as well, but it is not a factor of the bottom.`,
              `这里把分子的因式 $${term(a)}$ 也约掉了，但它不是分母的因式。`,
            ],
          ],
          { lowest: true },
        );
      },
    ),
  ],
  [
    [
      "Half a litre of juice fills glasses that hold a third of a litre each. The number of glasses is $\\frac{\\frac{1}{2}}{\\frac{1}{3}}$. How do we simplify a fraction of fractions?",
      "半升果汁倒进每杯装三分之一升的杯子。能装的杯数是 $\\frac{\\frac{1}{2}}{\\frac{1}{3}}$。怎样化简繁分式？",
    ],
    [
      "Multiply by the reciprocal of the bottom: $\\frac{1}{2} \\times 3 = \\frac{3}{2}$. With letters it works the same way: $\\frac{\\frac{3}{x}}{\\frac{6}{x^2}} = \\frac{3}{x} \\times \\frac{x^2}{6} = \\frac{x}{2}$.",
      "乘以下面分式的倒数：$\\frac{1}{2} \\times 3 = \\frac{3}{2}$。含字母时也一样：$\\frac{\\frac{3}{x}}{\\frac{6}{x^2}} = \\frac{3}{x} \\times \\frac{x^2}{6} = \\frac{x}{2}$。",
    ],
    [
      "divide a fraction by a fraction, clear the inner denominators, and simplify a sum on top of a fraction.",
      "求分式除以分式，消去内层分母，并化简分子是和的繁分式。",
    ],
  ],
);

/** solvingManyVariableRationalEquations solves rational equations in several variables for one of them. */
export const solvingManyVariableRationalEquations = topic(
  "solving-many-variable-rational-equations",
  t("Solving Many-Variable Rational Equations", "解多元分式方程"),
  t(
    "Solve an equation with fractions in several variables for one variable, by clearing denominators and isolating it.",
    "通过去分母并分离变量，解出多元分式方程中的某一个变量。",
  ),
  ["rearranging-formulas", "solving-linear-equations-by-clearing-a-rational-expression"],
  ["HSA.CED.A.4"],
  [
    kp(
      "isolating-a-reciprocal",
      t("Isolating a reciprocal", "分离倒数项"),
      t(
        "To solve $\\frac{p}{x} + \\frac{q}{y} = r$ for $x$, first isolate the term containing $x$: $\\frac{p}{x} = r - \\frac{q}{y} = \\frac{ry - q}{y}$. Then take reciprocals of both sides and multiply by $p$: $x = \\frac{py}{ry - q}$.\n\n> **Watch out.** Take the reciprocal of a single fraction only: combine $r - \\frac{q}{y}$ into one fraction first, since $\\frac{1}{u - v}$ is not $\\frac{1}{u} - \\frac{1}{v}$.",
        "要从 $\\frac{p}{x} + \\frac{q}{y} = r$ 中解出 $x$，先分离含 $x$ 的项：$\\frac{p}{x} = r - \\frac{q}{y} = \\frac{ry - q}{y}$。再两边取倒数并乘以 $p$：$x = \\frac{py}{ry - q}$。\n\n> **注意。** 只能对单个分式取倒数：先把 $r - \\frac{q}{y}$ 合成一个分式，因为 $\\frac{1}{u - v}$ 不等于 $\\frac{1}{u} - \\frac{1}{v}$。",
      ),
      (rng) => {
        const p = rng.int(1, 9);
        const q = rng.int(1, 9);
        const r = rng.int(1, 6);
        const answer = `\\frac{${p === 1 ? "" : p}y}{${linear(r, -q, "y")}}`;
        return phrased(
          [`Solve $\\frac{${p}}{x} + \\frac{${q}}{y} = ${r}$ for $x$.`, `从 $\\frac{${p}}{x} + \\frac{${q}}{y} = ${r}$ 中解出 $x$。`],
          answer,
          [
            [
              ["Isolate the term with the unknown", "分离含未知数的项"],
              [`Subtract $\\frac{${q}}{y}$ and combine into one fraction:`, `减去 $\\frac{${q}}{y}$，再合成一个分式：`],
              [`\\frac{${p}}{x} = ${r} - \\frac{${q}}{y} = \\frac{${linear(r, -q, "y")}}{y}`],
            ],
            [
              ["Take reciprocals", "取倒数"],
              [`Flip both sides and multiply by $${p}$:`, `两边取倒数，再乘以 $${p}$：`],
              [`\\frac{x}{${p}} = \\frac{y}{${linear(r, -q, "y")}}`, `x = ${answer}`],
            ],
          ],
          [
            `With $y = ${2 * q}$ the formula gives $x = ${Q.of(2 * p, 2 * r - 1).toLatex()}$, and $\\frac{${p}}{x} + \\frac{${q}}{${2 * q}} = ${Q.of(2 * r - 1, 2).toLatex()} + \\frac{1}{2} = ${r}$.`,
            `取 $y = ${2 * q}$，公式给出 $x = ${Q.of(2 * p, 2 * r - 1).toLatex()}$，而 $\\frac{${p}}{x} + \\frac{${q}}{${2 * q}} = ${Q.of(2 * r - 1, 2).toLatex()} + \\frac{1}{2} = ${r}$。`,
          ],
          [
            [
              `\\frac{${linear(r, -q, "y")}}{${p === 1 ? "" : p}y}`,
              "This is $\\frac{1}{x}$; take its reciprocal to get $x$.",
              "这是 $\\frac{1}{x}$；还要取倒数才得到 $x$。",
            ],
            [
              `\\frac{${p}}{${r} - ${term(q, "y")}}`,
              `This multiplies $${q}$ by $y$; $\\frac{${q}}{y}$ divides by it, so combine over the denominator $y$.`,
              `这里把 $${q}$ 乘以 $y$ 了；$\\frac{${q}}{y}$ 是除以 $y$，应以 $y$ 为分母合并。`,
            ],
            [
              `\\frac{${p === 1 ? "" : p}y}{${linear(r, q, "y")}}`,
              `This has the wrong sign: moving $\\frac{${q}}{y}$ across subtracts it.`,
              `这里符号错了：把 $\\frac{${q}}{y}$ 移过去要减去它。`,
            ],
          ],
          { prefix: "x =" },
        );
      },
    ),
    kp(
      "clearing-all-denominators",
      t("Clearing all the denominators", "去掉所有分母"),
      t(
        "Another way is to multiply both sides by the product of all the variable denominators. For $\\frac{a}{x} - \\frac{b}{z} = \\frac{c}{y}$, multiplying by $xyz$ gives $ayz - bxy = cxz$; factor out $y$ on the left and divide to get $y = \\frac{cxz}{az - bx}$.\n\n> **Watch out.** Each term loses its own denominator: $\\frac{a}{x}$ times $xyz$ is $ayz$, so $a$ ends up with $z$, not with $x$.",
        "另一种方法是两边同乘所有含变量分母的乘积。对于 $\\frac{a}{x} - \\frac{b}{z} = \\frac{c}{y}$，乘以 $xyz$ 得 $ayz - bxy = cxz$；左边提取 $y$，再相除得 $y = \\frac{cxz}{az - bx}$。\n\n> **注意。** 每一项消去的是它自己的分母：$\\frac{a}{x}$ 乘以 $xyz$ 得 $ayz$，所以 $a$ 和 $z$ 在一起，而不是和 $x$。",
      ),
      (rng) => {
        const a = rng.int(1, 9);
        const b = rng.int(1, 9);
        const c = rng.int(2, 9);
        const answer = `\\frac{${c}xz}{${a === 1 ? "" : a}z - ${b === 1 ? "" : b}x}`;
        const A = a === 1 ? "" : a;
        const B = b === 1 ? "" : b;
        const z0 = a === b ? 2 : 1;
        return phrased(
          [
            `Solve $\\frac{${a}}{x} - \\frac{${b}}{z} = \\frac{${c}}{y}$ for $y$.`,
            `从 $\\frac{${a}}{x} - \\frac{${b}}{z} = \\frac{${c}}{y}$ 中解出 $y$。`,
          ],
          answer,
          [
            [["Clear the denominators", "去分母"], ["Multiply every term by $xyz$:", "每一项都乘以 $xyz$："], [`${A}yz - ${B}xy = ${c}xz`]],
            [
              ["Factor out the unknown", "提取未知数"],
              ["Both terms on the left contain $y$:", "左边两项都含 $y$："],
              [`y(${A}z - ${B}x) = ${c}xz`],
            ],
            [["Divide", "相除"], [`Divide by $${A}z - ${B}x$:`, `两边除以 $${A}z - ${B}x$：`], [`y = ${answer}`]],
          ],
          [
            `With $x = 1$ and $z = ${z0}$ the formula gives $y = ${Q.of(c * z0, a * z0 - b).toLatex()}$, and both sides of the equation equal $${Q.of(a * z0 - b, z0).toLatex()}$.`,
            `取 $x = 1$、$z = ${z0}$，公式给出 $y = ${Q.of(c * z0, a * z0 - b).toLatex()}$，方程两边都等于 $${Q.of(a * z0 - b, z0).toLatex()}$。`,
          ],
          [
            [
              `\\frac{${A}z - ${B}x}{${c}xz}`,
              "This is $\\frac{1}{y}$; take its reciprocal to get $y$.",
              "这是 $\\frac{1}{y}$；还要取倒数才得到 $y$。",
            ],
            [
              `\\frac{${c}xz}{${A}x - ${B}z}`,
              `This swaps $x$ and $z$: $\\frac{${a}}{x}$ times $xyz$ is $${A}yz$.`,
              `这里把 $x$ 和 $z$ 弄反了：$\\frac{${a}}{x}$ 乘以 $xyz$ 得 $${A}yz$。`,
            ],
            [
              `\\frac{${c}xz}{${A}z + ${B}x}`,
              `This has the wrong sign: the term $-\\frac{${b}}{z}$ stays negative.`,
              `这里符号错了：$-\\frac{${b}}{z}$ 这一项仍是负的。`,
            ],
          ],
          { prefix: "y =" },
        );
      },
    ),
  ],
  [
    [
      "For two resistors side by side, $\\frac{1}{R} = \\frac{1}{a} + \\frac{1}{b}$. An engineer knows $R$ and $b$. How does she find $a$?",
      "两个并联电阻满足 $\\frac{1}{R} = \\frac{1}{a} + \\frac{1}{b}$。一位工程师知道 $R$ 和 $b$。她怎样求 $a$？",
    ],
    [
      "Isolate the term with $a$ and combine: $\\frac{1}{a} = \\frac{1}{R} - \\frac{1}{b} = \\frac{b - R}{Rb}$, then take reciprocals: $a = \\frac{Rb}{b - R}$.",
      "分离含 $a$ 的项并合并：$\\frac{1}{a} = \\frac{1}{R} - \\frac{1}{b} = \\frac{b - R}{Rb}$，再取倒数：$a = \\frac{Rb}{b - R}$。",
    ],
    [
      "isolate a reciprocal, clear all the denominators, and use the reciprocal sum formula.",
      "分离倒数项，去掉所有分母，并使用倒数和公式。",
    ],
  ],
);

/** solvingManyVariableNonlinearEquations solves formulas with squares and square roots for one variable. */
export const solvingManyVariableNonlinearEquations = topic(
  "solving-many-variable-nonlinear-equations",
  t("Solving Many-Variable Nonlinear Equations", "解多元非线性方程"),
  t(
    "Solve formulas containing squares or square roots for one variable, undoing the operations in reverse order.",
    "按相反顺序撤销运算，从含平方或平方根的公式中解出某一个变量。",
  ),
  ["rearranging-formulas", "solving-radical-equations"],
  ["HSA.CED.A.4"],
  [
    kp(
      "solving-for-a-squared-variable",
      t("Solving for a squared variable", "解出被平方的变量"),
      t(
        "To solve $y = \\frac{kx^2}{z}$ for a positive $x$, undo the operations on $x$ in reverse order: multiply by $z$, divide by $k$, then take the square root: $x = \\sqrt{\\frac{yz}{k}}$. Only the positive root is kept when the variable is known to be positive.\n\n> **Watch out.** Undo the square last, with one square root over the whole quotient, not over part of it.",
        "要从 $y = \\frac{kx^2}{z}$ 中解出正数 $x$，按相反顺序撤销对 $x$ 的运算：乘以 $z$，除以 $k$，再开平方：$x = \\sqrt{\\frac{yz}{k}}$。当已知变量为正时，只保留正的平方根。\n\n> **注意。** 最后才撤销平方，而且根号要盖住整个商，不能只盖住一部分。",
      ),
      (rng) => {
        const k = rng.int(2, 16);
        const form = rng.pick(["over-z", "times-z"] as const);
        const eq = form === "over-z" ? `y = \\frac{${k}x^2}{z}` : `y = ${k}x^2z`;
        const answer = form === "over-z" ? `\\sqrt{\\frac{yz}{${k}}}` : `\\sqrt{\\frac{y}{${k}z}}`;
        const over = form === "over-z";
        const saids: Said[] = over
          ? [
              [`\\frac{yz}{${k}}`, "This is $x^2$; take its square root to get $x$.", "这是 $x^2$；还要开平方才得到 $x$。"],
              [
                `\\sqrt{\\frac{y}{${k}z}}`,
                "This divides by $z$, but $z$ divides in the formula, so undo it by multiplying.",
                "这里除以了 $z$，但公式中 $z$ 是除数，应乘以它来撤销。",
              ],
              [
                `\\frac{\\sqrt{yz}}{${k}}`,
                `This leaves $${k}$ outside the root; the root covers the whole quotient.`,
                `这里把 $${k}$ 留在了根号外；根号要盖住整个商。`,
              ],
            ]
          : [
              [`\\frac{y}{${k}z}`, "This is $x^2$; take its square root to get $x$.", "这是 $x^2$；还要开平方才得到 $x$。"],
              [
                `\\sqrt{\\frac{yz}{${k}}}`,
                "This multiplies by $z$, but $z$ multiplies in the formula, so undo it by dividing.",
                "这里乘了 $z$，但公式中 $z$ 是乘数，应除以它来撤销。",
              ],
              [
                `\\frac{\\sqrt{y}}{${k}z}`,
                `This leaves $${k}z$ outside the root; the root covers the whole quotient.`,
                `这里把 $${k}z$ 留在了根号外；根号要盖住整个商。`,
              ],
            ];
        return phrased(
          [`The positive variables $x$, $y$ and $z$ satisfy $${eq}$. Solve for $x$.`, `正数变量 $x$、$y$、$z$ 满足 $${eq}$。解出 $x$。`],
          answer,
          [
            [
              ["Isolate the square", "分离平方项"],
              over ? [`Multiply by $z$ and divide by $${k}$:`, `乘以 $z$，再除以 $${k}$：`] : [`Divide by $${k}z$:`, `除以 $${k}z$：`],
              [over ? `x^2 = \\frac{yz}{${k}}` : `x^2 = \\frac{y}{${k}z}`],
            ],
            [
              ["Take the positive square root", "取正的平方根"],
              ["$x$ is positive, so keep only the positive root:", "$x$ 是正数，所以只取正的平方根："],
              [`x = ${answer}`],
            ],
          ],
          over
            ? [
                `Then $\\frac{${k}x^2}{z} = \\frac{${k}}{z} \\times \\frac{yz}{${k}} = y$.`,
                `于是 $\\frac{${k}x^2}{z} = \\frac{${k}}{z} \\times \\frac{yz}{${k}} = y$。`,
              ]
            : [`Then $${k}x^2z = ${k}z \\times \\frac{y}{${k}z} = y$.`, `于是 $${k}x^2z = ${k}z \\times \\frac{y}{${k}z} = y$。`],
          saids,
          { positive: true, prefix: "x =" },
        );
      },
    ),
    kp(
      "solving-for-a-variable-under-a-root",
      t("Solving for a variable under a root", "解出根号下的变量"),
      t(
        "When the variable is under a square root, isolate the root and square both sides. From $T = k\\sqrt{\\frac{L}{g}}$, divide by $k$ to get $\\frac{T}{k} = \\sqrt{\\frac{L}{g}}$, square to get $\\frac{T^2}{k^2} = \\frac{L}{g}$, and multiply by $g$: $L = \\frac{gT^2}{k^2}$.\n\n> **Watch out.** Squaring squares the constant too: after dividing by $k$, the square has $k^2$ underneath, not $k$.",
        "当变量在平方根下时，先分离根式，再两边平方。由 $T = k\\sqrt{\\frac{L}{g}}$，除以 $k$ 得 $\\frac{T}{k} = \\sqrt{\\frac{L}{g}}$，平方得 $\\frac{T^2}{k^2} = \\frac{L}{g}$，再乘以 $g$：$L = \\frac{gT^2}{k^2}$。\n\n> **注意。** 平方时常数也要平方：除以 $k$ 后再平方，分母是 $k^2$，不是 $k$。",
      ),
      (rng) => {
        const k = rng.int(2, 16);
        const under = rng.pick(["top", "bottom"] as const);
        const eq = under === "top" ? `y = ${k}\\sqrt{\\frac{x}{z}}` : `y = ${k}\\sqrt{\\frac{z}{x}}`;
        const answer = under === "top" ? `\\frac{y^2z}{${k * k}}` : `\\frac{${k * k}z}{y^2}`;
        const top = under === "top";
        const inside = top ? "\\frac{x}{z}" : "\\frac{z}{x}";
        const saids: Said[] = top
          ? [
              [`\\frac{y^2z}{${k}}`, `This squares $y$ but not $${k}$.`, `这里把 $y$ 平方了，却没有把 $${k}$ 平方。`],
              [
                `\\frac{y^2}{${k * k}z}`,
                "This divides by $z$; multiply by it to undo $\\frac{x}{z}$.",
                "这里除以了 $z$；要乘以 $z$ 才能撤销 $\\frac{x}{z}$。",
              ],
              [`\\frac{yz}{${k}}`, "This forgets to square both sides.", "这里忘了两边平方。"],
            ]
          : [
              [`\\frac{${k}z}{y^2}`, `This squares $y$ but not $${k}$.`, `这里把 $y$ 平方了，却没有把 $${k}$ 平方。`],
              [
                `\\frac{y^2z}{${k * k}}`,
                "This forgets to take reciprocals, but $x$ is in the denominator.",
                "这里忘了取倒数，而 $x$ 在分母中。",
              ],
              [
                `\\frac{${k * k}}{y^2z}`,
                "This divides by $z$, but $z$ is on top, so multiply by it.",
                "这里除以了 $z$，但 $z$ 在分子上，应乘以它。",
              ],
            ];
        return phrased(
          [`The positive variables $x$, $y$ and $z$ satisfy $${eq}$. Solve for $x$.`, `正数变量 $x$、$y$、$z$ 满足 $${eq}$。解出 $x$。`],
          answer,
          [
            [
              ["Isolate the root", "分离根式"],
              [`Divide both sides by $${k}$:`, `两边除以 $${k}$：`],
              [`\\frac{y}{${k}} = \\sqrt{${inside}}`],
            ],
            [
              ["Square both sides", "两边平方"],
              [`The constant is squared too, giving $${k * k}$:`, `常数也要平方，得到 $${k * k}$：`],
              [`\\frac{y^2}{${k * k}} = ${inside}`],
            ],
            [
              ["Solve for the variable", "解出变量"],
              top
                ? ["Multiply both sides by $z$:", "两边乘以 $z$："]
                : ["Take reciprocals and multiply by $z$:", "两边取倒数，再乘以 $z$："],
              [`x = ${answer}`],
            ],
          ],
          [
            `Then $${inside} = \\frac{y^2}{${k * k}}$, whose positive square root is $\\frac{y}{${k}}$, so $${k}\\sqrt{${inside}} = y$.`,
            `于是 $${inside} = \\frac{y^2}{${k * k}}$，它的正平方根是 $\\frac{y}{${k}}$，所以 $${k}\\sqrt{${inside}} = y$。`,
          ],
          saids,
          { positive: true, prefix: "x =" },
        );
      },
    ),
  ],
  [
    [
      "A pendulum's period is $T = 2\\pi\\sqrt{\\frac{L}{g}}$. A clockmaker wants a given period. How does she find the length $L$?",
      "单摆的周期是 $T = 2\\pi\\sqrt{\\frac{L}{g}}$。钟表匠想要某个周期。她怎样求摆长 $L$？",
    ],
    [
      "Undo the operations in reverse order: divide by $2\\pi$, square both sides and multiply by $g$, so $L = \\frac{gT^2}{4\\pi^2}$.",
      "按相反顺序撤销运算：除以 $2\\pi$，两边平方，再乘以 $g$，所以 $L = \\frac{gT^2}{4\\pi^2}$。",
    ],
    [
      "solve for a squared variable, solve for a variable under a root, and solve for a cubed variable.",
      "解出被平方的变量，解出根号下的变量，并解出被立方的变量。",
    ],
  ],
);

/** satFundamentalsAdvancedTopics are the advanced math topics written for SAT Math Fundamentals. */
export const satFundamentalsAdvancedTopics: readonly TopicDef[] = [
  factoringDifferencesOfSquaresUsingSurds,
  factoringExpressionsContainingBinomials,
  factoringExpressionsContainingHiddenFactors,
  perfectSquareQuadraticEquationsWithOneOrNoSolutions,
  theZeroProductRuleForSolvingPolynomialEquations,
  reasoningAboutCoefficientsOfQuadraticsUsingStandardAndFactoredForms,
  fittingQuadraticFunctionsToDataUsingVertexForm,
  reasoningAboutCoefficientsOfQuadraticsUsingSymmetry,
  solvingSystemsOfNonlinearEquationsByIdentifyingStructure,
  determiningUnknownParametersInQuadraticSystemsWithOneIntersectionPoint,
  determiningUnknownParametersInQuadraticSystemsWithZeroOrTwoIntersectionPoints,
  modelingUsingSystemsOfNonLinearEquations,
  reasoningAboutCoefficientsInQuadraticEquationsUsingTheFactorTheorem,
  identifyingValidOutputsOfFactoredPolynomials,
  rewritingRadicalExpressionsUsingTheLawsOfExponents,
  applyingTheDistributiveLawToExponentialExpressions,
  combiningExponentialExpressions,
  timeShiftingExponentialModels,
  extremaOfExponentialFunctions,
  determiningUnknownParametersInExponentialFunctions,
  addingRationalExpressionsUsingPolynomialFactorization,
  fractionsOfFractionsWithAlgebraicExpressions,
  solvingManyVariableRationalEquations,
  solvingManyVariableNonlinearEquations,
];
