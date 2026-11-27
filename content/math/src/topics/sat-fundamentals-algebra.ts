import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { linear, num, paren, poly, Q } from "@ga/subject-math";

import { choiceProblem, numberProblem } from "../problems.ts";
import { reasoned } from "../wrong-reasons.ts";
import { type Pair, type Walk, walkThrough } from "./early-grades-more-kit.ts";
import { mathText, pickChoice } from "./grade-4-fractions.ts";
import { chosenMath, expressed, introduced, lesson, type Said, valued, withIntro } from "./grade-6-kit.ts";
import { rooted, surdExpressed } from "./grade-8-kit.ts";
import { signed } from "./third-kit.ts";
import { areaGridFigure, tapeFigure } from "./upper-grades-kit.ts";

// SAT Math Fundamentals, algebra: radical expressions, linear equations solved by structure, systems, optimizing over
// ranges, linear functions given by tables, and translations of functions.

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
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem): KnowledgePointDef {
  return { id, title, explanation, generate };
}

/** squareFree are radicands with no square factor. */
const squareFree = [2, 3, 5, 6, 7, 10, 11] as const;

/** surd writes a + b√m. */
const surd = (a: number, b: number, m: number) => poly([a, ""], [b, `\\sqrt{${m}}`]);

/** units is "unit" or "units" to follow the number n. */
const units = (n: number) => (Math.abs(n) === 1 ? "unit" : "units");

/** coef writes a coefficient before a symbol: "", "-", "3", "-3". */
const coef = (c: number) => (c === 1 ? "" : c === -1 ? "-" : String(c));

/** pz wraps a term that starts with a minus sign in parentheses. */
const pz = (s: string) => (s.startsWith("-") ? `(${s})` : s);

/** Why is a wrong number with the reason a learner reaches it, in English and Chinese. */
type Why = readonly [value: number | Q, en: string, zh: string];

/** asQ turns a number into a rational number. */
const asQ = (v: number | Q): Q => (v instanceof Q ? v : Q.of(v));

/**
 * worked builds a number problem worked in labelled steps with a check, answering each distinct wrong value with its reason;
 * unlike valued it sets no form unless one is given.
 */
function worked(
  prompt: Pair,
  answer: number | Q,
  walk: readonly Walk[],
  check: Pair,
  whys: readonly Why[],
  extra: { readonly solveFor?: string } = {},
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

// ---------------------------------------------------------------------------
// Radicals

/** simplifyingExpressionsWithSurds simplifies sums and products of surds. */
export const simplifyingExpressionsWithSurds = withIntro(
  topic(
    "simplifying-expressions-with-surds",
    t("Simplifying Expressions With Surds", "化简含根式的表达式"),
    t(
      "Simplify sums and products of square roots by taking out square factors and combining like surds.",
      "提取平方因数、合并同类根式，从而化简平方根的和与积。",
    ),
    ["adding-and-subtracting-radicals", "the-product-rule-for-radicals"],
    ["8.EE.A.2", "HSN.RN.A.2"],
    [
      lesson(
        "sums-of-surds-with-square-factors",
        ["Sums of surds with square factors", "含平方因数的根式之和"],
        [
          [
            "Surds add only when the numbers under their roots match. So first take every square factor out of each root. Then the terms are like terms, and their coefficients add: $3\\sqrt{12} + \\sqrt{27} = 6\\sqrt{3} + 3\\sqrt{3} = 9\\sqrt{3}$.",
            "只有被开方数相同的根式才能相加。所以先把每个根式里的平方因数都提出来。这样各项就成了同类项，系数相加即可：$3\\sqrt{12} + \\sqrt{27} = 6\\sqrt{3} + 3\\sqrt{3} = 9\\sqrt{3}$。",
          ],
          [
            "Estimate: $3\\sqrt{12} \\approx 10.4$ and $\\sqrt{27} \\approx 5.2$, which make $15.6$. And $9\\sqrt{3} \\approx 15.6$ too.",
            "估算一下：$3\\sqrt{12} \\approx 10.4$，$\\sqrt{27} \\approx 5.2$，合起来约 $15.6$。而 $9\\sqrt{3}$ 也约为 $15.6$。",
          ],
          [
            "Roots do not add under one bar. $\\sqrt{12} + \\sqrt{27}$ is not $\\sqrt{39}$.",
            "根号里的数不能直接相加。$\\sqrt{12} + \\sqrt{27}$ 不等于 $\\sqrt{39}$。",
          ],
        ],
        (rng) => {
          const m = rng.pick(squareFree);
          let k1: number;
          let k2: number;
          let p: number;
          let q: number;
          do {
            [k1, k2] = rng.sample([2, 3, 4, 5], 2) as [number, number];
            p = rng.int(1, 4);
            q = rng.nonZero(-4, 4);
          } while (p * k1 + q * k2 === 0);
          const c = p * k1 + q * k2;
          const sign = q < 0 ? "-" : "+";
          const expr = `${coef(p)}\\sqrt{${k1 * k1 * m}} ${sign} ${coef(Math.abs(q))}\\sqrt{${k2 * k2 * m}}`;
          const middle = `${p * k1}\\sqrt{${m}} ${sign} ${Math.abs(q * k2)}\\sqrt{${m}}`;
          const answer = surd(0, c, m);
          return surdExpressed(
            [`Simplify $${expr}$.`, `化简 $${expr}$。`],
            answer,
            [
              [
                ["Take out the square factors", "提出平方因数"],
                [
                  `$${k1 * k1 * m} = ${k1}^{2} \\cdot ${m}$ and $${k2 * k2 * m} = ${k2}^{2} \\cdot ${m}$, so both roots become multiples of $\\sqrt{${m}}$:`,
                  `$${k1 * k1 * m} = ${k1}^{2} \\cdot ${m}$，$${k2 * k2 * m} = ${k2}^{2} \\cdot ${m}$，所以两个根式都化成 $\\sqrt{${m}}$ 的倍数：`,
                ],
                [`${expr} = ${middle}`],
              ],
              [
                ["Combine like surds", "合并同类根式"],
                [
                  `Combine the numbers in front of $\\sqrt{${m}}$: $${p * k1} ${sign} ${Math.abs(q * k2)} = ${c}$.`,
                  `把 $\\sqrt{${m}}$ 前面的数合并：$${p * k1} ${sign} ${Math.abs(q * k2)} = ${c}$。`,
                ],
                [`${middle} = ${answer}`],
              ],
            ],
            [
              `Square back each root: $${k1}^{2} \\cdot ${m} = ${k1 * k1 * m}$ and $${k2}^{2} \\cdot ${m} = ${k2 * k2 * m}$.`,
              `把每个根式平方回去：$${k1}^{2} \\cdot ${m} = ${k1 * k1 * m}$，$${k2}^{2} \\cdot ${m} = ${k2 * k2 * m}$。`,
            ],
            [
              [
                surd(0, p + q, m),
                "That adds the numbers in front without taking out the square factors first.",
                "这是没提出平方因数就把根号前的数相加了。",
              ],
              [surd(0, p * k1 - q * k2, m), "That changes the sign of the second term.", "这是把第二项的符号弄反了。"],
              [
                surd(0, p * k1 * k1 + q * k2 * k2, m),
                "That takes out each square itself instead of its square root.",
                "这是把平方数本身移了出来，而不是它的平方根。",
              ],
              [
                surd(0, p + q, k1 * k1 * m + k2 * k2 * m),
                "That adds the numbers under the roots; only like surds combine.",
                "这是把根号里的数相加了；只有同类根式才能合并。",
              ],
            ],
          );
        },
        tapeFigure(
          [
            {
              total: "9√3",
              pieces: [
                { size: 6, text: "6√3" },
                { size: 3, text: "3√3", lit: true },
              ],
            },
          ],
          ["3√12 is 6√3 and √27 is 3√3; together they make 9√3.", "3√12 是 6√3，√27 是 3√3，合起来是 9√3。"],
        ),
      ),
      lesson(
        "products-of-surds",
        ["Products of surds", "根式的乘积"],
        [
          [
            "To multiply terms with roots, multiply the numbers in front, and multiply the numbers under the roots. Then simplify the new root by taking out its square factors: $(2\\sqrt{6})(3\\sqrt{10}) = 6\\sqrt{60} = 12\\sqrt{15}$.",
            "相乘含根式的项时，根号外的数相乘，根号里的数相乘。再把所得根式里的平方因数提出来：$(2\\sqrt{6})(3\\sqrt{10}) = 6\\sqrt{60} = 12\\sqrt{15}$。",
          ],
          [
            "$\\sqrt{4} \\cdot \\sqrt{9} = 2 \\cdot 3 = 6$, and $\\sqrt{36} = 6$ as well.",
            "$\\sqrt{4} \\cdot \\sqrt{9} = 2 \\cdot 3 = 6$，而 $\\sqrt{36}$ 也等于 $6$。",
          ],
          [
            "Simplify at the end. $6\\sqrt{60}$ is not finished, since $60$ still holds the square $4$.",
            "最后要化简。$6\\sqrt{60}$ 还没算完，因为 $60$ 里还有平方数 $4$。",
          ],
        ],
        (rng) => {
          const [x, y, r] = rng.pick([
            [6, 10, [2, 15]],
            [6, 15, [3, 10]],
            [10, 15, [5, 6]],
            [2, 6, [2, 3]],
            [3, 6, [3, 2]],
            [5, 10, [5, 2]],
            [2, 14, [2, 7]],
            [3, 15, [3, 5]],
            [7, 14, [7, 2]],
            [6, 21, [3, 14]],
          ] as const);
          const [k, m] = r;
          const a = rng.int(2, 5);
          const b = rng.int(2, 5);
          const answer = surd(0, a * b * k, m);
          const product = `${a * b}\\sqrt{${x * y}}`;
          return rooted(
            [`Simplify $(${a}\\sqrt{${x}})(${b}\\sqrt{${y}})$.`, `化简 $(${a}\\sqrt{${x}})(${b}\\sqrt{${y}})$。`],
            [a * b * k, m],
            [
              [
                ["Multiply", "相乘"],
                ["Multiply the numbers in front and the numbers under the roots:", "根号外的数相乘，根号里的数相乘："],
                [`(${a}\\sqrt{${x}})(${b}\\sqrt{${y}}) = ${product}`],
              ],
              [
                ["Simplify", "化简"],
                [
                  `$${x * y} = ${k * k} \\cdot ${m}$, so $${k}$ comes out of the root:`,
                  `$${x * y} = ${k * k} \\cdot ${m}$，所以 $${k}$ 移到根号外：`,
                ],
                [`${product} = ${a * b} \\cdot ${k}\\sqrt{${m}} = ${answer}`],
              ],
            ],
            [
              `Square both forms: $${(a * b) ** 2} \\cdot ${x * y}$ and $${(a * b * k) ** 2} \\cdot ${m}$ are both $${(a * b) ** 2 * x * y}$.`,
              `把两种写法都平方：$${(a * b) ** 2} \\cdot ${x * y}$ 和 $${(a * b * k) ** 2} \\cdot ${m}$ 都等于 $${(a * b) ** 2 * x * y}$。`,
            ],
            [
              [product, "That multiplies correctly but stops before simplifying the root.", "乘法没错，但根式还没有化简。"],
              [
                surd(0, a * b * k * k, m),
                `That takes out $${k * k}$ itself instead of its square root $${k}$.`,
                `这是把 $${k * k}$ 本身移了出来，而不是它的平方根 $${k}$。`,
              ],
              [surd(0, a + b, x * y), "That adds the numbers in front; they multiply.", "这是把根号外的数相加了；它们要相乘。"],
              [surd(0, a * b * k, x + y), "That adds the numbers under the roots; they multiply.", "这是把根号里的数相加了；它们要相乘。"],
            ],
          );
        },
        areaGridFigure(["2√6"], ["3√10"], [["12√15"]]),
      ),
      lesson(
        "the-product-of-conjugate-surds",
        ["The product of conjugate surds", "共轭根式的积"],
        [
          [
            "A sum times a difference of the same two terms is a difference of squares: $(a + b)(a - b) = a^{2} - b^{2}$. With a surd as one term, squaring it removes the root. So $(5 + \\sqrt{3})(5 - \\sqrt{3}) = 25 - 3 = 22$, a whole number.",
            "同样两项的和乘以差，等于平方差：$(a + b)(a - b) = a^{2} - b^{2}$。若其中一项是根式，把它平方就去掉了根号。所以 $(5 + \\sqrt{3})(5 - \\sqrt{3}) = 25 - 3 = 22$，是一个整数。",
          ],
          [
            "$(3 + \\sqrt{2})(3 - \\sqrt{2}) = 9 - 2 = 7$, and $4.41 \\times 1.59 \\approx 7.0$.",
            "$(3 + \\sqrt{2})(3 - \\sqrt{2}) = 9 - 2 = 7$，而 $4.41 \\times 1.59 \\approx 7.0$。",
          ],
          [
            "Square the whole surd. $(2\\sqrt{3})^{2}$ is $4 \\cdot 3 = 12$, not $4$.",
            "要把整个根式平方。$(2\\sqrt{3})^{2}$ 是 $4 \\cdot 3 = 12$，不是 $4$。",
          ],
        ],
        (rng) => {
          const a = rng.int(2, 12);
          const r = rng.pick(squareFree);
          const k = rng.int(1, 4);
          const answer = a * a - k * k * r;
          const shown = `${coef(k)}\\sqrt{${r}}`;
          const cross = `${a * k}\\sqrt{${r}}`;
          return chosenMath(
            rng,
            [`Simplify $(${a} + ${shown})(${a} - ${shown})$.`, `化简 $(${a} + ${shown})(${a} - ${shown})$。`],
            `${answer}`,
            [
              [
                `${a * a + k * k * r}`,
                "That adds the squares; a sum times a difference gives a difference.",
                "这是把两个平方相加了；和乘以差得到的是差。",
              ],
              [
                `${(a - k) * (a + k)}`,
                `That treats $(${shown})^{2}$ as $${k * k}$, dropping the root; it is $${k * k * r}$.`,
                `这是把 $(${shown})^{2}$ 当成了 $${k * k}$，丢掉了根号；它其实是 $${k * k * r}$。`,
              ],
              [
                `${a * a} - 2 \\cdot ${a} \\cdot ${shown}`,
                "That is the pattern for a squared difference, not a sum times a difference.",
                "这是差的平方的公式，不是和乘以差。",
              ],
            ],
            [
              [
                ["Spot the pattern", "找出规律"],
                ["A sum times a difference of the same two terms is a difference of squares:", "同样两项的和乘以差，等于平方差："],
                [`(${a} + ${shown})(${a} - ${shown}) = ${a}^{2} - (${shown})^{2}`],
              ],
              [
                ["Square each term", "把每项平方"],
                [
                  `$(${shown})^{2} = ${k * k} \\cdot ${r} = ${k * k * r}$, so no root is left:`,
                  `$(${shown})^{2} = ${k * k} \\cdot ${r} = ${k * k * r}$，根号消失了：`,
                ],
                [`${a * a} - ${k * k * r} = ${answer}`],
              ],
            ],
            [
              `Expand all four products: $${a * a} - ${cross} + ${cross} - ${k * k * r}$. The middle terms cancel.`,
              `把四个乘积都展开：$${a * a} - ${cross} + ${cross} - ${k * k * r}$。中间两项相互抵消。`,
            ],
          );
        },
        areaGridFigure(
          ["5", "√3"],
          ["5", "−√3"],
          [
            ["25", "−5√3"],
            ["5√3", "−3"],
          ],
        ),
      ),
    ],
  ),
  [
    "One tile is $3\\sqrt{12}$ cm wide and the next is $\\sqrt{27}$ cm wide. Laid side by side, how wide are they together?",
    "一块瓷砖宽 $3\\sqrt{12}$ 厘米，旁边一块宽 $\\sqrt{27}$ 厘米。并排放好，一共有多宽？",
  ],
  [
    "$3\\sqrt{12} = 6\\sqrt{3}$ and $\\sqrt{27} = 3\\sqrt{3}$, so the width is $9\\sqrt{3}$ cm.",
    "$3\\sqrt{12} = 6\\sqrt{3}$，$\\sqrt{27} = 3\\sqrt{3}$，所以总宽是 $9\\sqrt{3}$ 厘米。",
  ],
  [
    "add surds after taking out square factors, multiply surds, and multiply conjugate pairs.",
    "先提出平方因数再把根式相加，做根式乘法，并计算共轭根式的积。",
  ],
);

/** evaluatingNumericalExpressionsContainingRadicals evaluates expressions with perfect roots and squared roots. */
export const evaluatingNumericalExpressionsContainingRadicals = withIntro(
  topic(
    "evaluating-numerical-expressions-containing-radicals",
    t("Evaluating Numerical Expressions Containing Radicals", "计算含根式的数值表达式"),
    t(
      "Evaluate expressions that contain square and cube roots of perfect powers and squares of surds, following the order of operations.",
      "按运算顺序计算含完全平方数、完全立方数的根式以及根式平方的表达式。",
    ),
    ["the-cube-root-of-a-perfect-cube", "squaring-a-square-root"],
    ["8.EE.A.2"],
    [
      lesson(
        "expressions-with-perfect-roots",
        ["Expressions with perfect roots", "含完全方根的表达式"],
        [
          [
            "A root of a perfect square or a perfect cube is a whole number, so replace each root by its value first. A root acts like a pair of parentheses: work out what is under it before taking the root. Then finish with the order of operations: $2\\sqrt{25} - \\sqrt[3]{8} = 2 \\cdot 5 - 2 = 8$.",
            "完全平方数或完全立方数的方根是整数，所以先把每个根式换成它的值。根号的作用像括号：先算根号里面的部分，再开方。最后按运算顺序算完：$2\\sqrt{25} - \\sqrt[3]{8} = 2 \\cdot 5 - 2 = 8$。",
          ],
          ["Raise back: $5^{2} = 25$ and $2^{3} = 8$, so both roots are right.", "乘方回去：$5^{2} = 25$，$2^{3} = 8$，两个方根都对。"],
          ["A cube root undoes a cube. $\\sqrt[3]{8}$ is $2$, not $4$.", "立方根抵消立方。$\\sqrt[3]{8}$ 是 $2$，不是 $4$。"],
        ],
        (rng) => {
          const a = rng.int(2, 12);
          const b = rng.int(2, 5);
          const p = rng.int(2, 6);
          const q = rng.int(2, 4);
          const inner = rng.int(1, 4);
          const [s0, s1, s2] = rng.pick([
            [9, 16, 5],
            [36, 64, 10],
            [16, 9, 5],
            [25, 144, 13],
            [64, 36, 10],
          ] as const);
          const value = p * a - q * b + inner * s2;
          const expr = `${p}\\sqrt{${a * a}} - ${q}\\sqrt[3]{${b ** 3}} + ${coef(inner)}\\sqrt{${s0} + ${s1}}`;
          return valued(
            [`Evaluate $${expr}$.`, `计算 $${expr}$。`],
            value,
            [
              [
                ["Work out each root", "求出每个根式"],
                ["Add under the last root before taking it:", "最后一个根号下先求和，再开方："],
                [`\\sqrt{${a * a}} = ${a}`, `\\sqrt[3]{${b ** 3}} = ${b}`, `\\sqrt{${s0} + ${s1}} = \\sqrt{${s0 + s1}} = ${s2}`],
              ],
              [
                ["Use the order of operations", "按运算顺序计算"],
                ["Multiply first, then add and subtract from left to right:", "先乘，再从左到右加减："],
                [`${p} \\cdot ${a} - ${q} \\cdot ${b} + ${inner === 1 ? s2 : `${inner} \\cdot ${s2}`} = ${value}`],
              ],
            ],
            [
              `Raise back: $${a}^{2} = ${a * a}$, $${b}^{3} = ${b ** 3}$ and $${s2}^{2} = ${s0 + s1}$.`,
              `乘方回去：$${a}^{2} = ${a * a}$，$${b}^{3} = ${b ** 3}$，$${s2}^{2} = ${s0 + s1}$。`,
            ],
            [
              [
                p * a - q * b + inner * (Math.sqrt(s0) + Math.sqrt(s1)),
                "That takes the root of each number in the sum; add under the root first.",
                "这是对和里的每个数分别开方了；要先把根号下的数相加。",
              ],
              [
                p * a * a - q * b + inner * s2,
                `That leaves $\\sqrt{${a * a}}$ as $${a * a}$; take its root.`,
                `这是把 $\\sqrt{${a * a}}$ 当成了 $${a * a}$；要开方。`,
              ],
              [
                p * a - q * b * b + inner * s2,
                `That uses $${b * b}$ for $\\sqrt[3]{${b ** 3}}$; the cube root is $${b}$.`,
                `这是把 $\\sqrt[3]{${b ** 3}}$ 当成了 $${b * b}$；立方根是 $${b}$。`,
              ],
            ],
          );
        },
        tapeFigure(
          [
            {
              total: "10",
              pieces: [
                { size: 8, text: "8" },
                { size: 2, text: "2", dashed: true },
              ],
            },
          ],
          ["2√25 is 10; taking away ∛8, which is 2, leaves 8.", "2√25 是 10，减去 ∛8 也就是 2，剩下 8。"],
        ),
      ),
      lesson(
        "expressions-with-squared-surds",
        ["Expressions with squared surds", "含根式平方的表达式"],
        [
          [
            "Squaring a term with a root squares both factors: $(a\\sqrt{m})^{2} = a^{2} m$, so the root disappears. A product of two equal roots works the same way, since $\\sqrt{m} \\cdot \\sqrt{m} = m$. Replace these by whole numbers, then evaluate as usual.",
            "把含根式的项平方，就是把两个因数分别平方：$(a\\sqrt{m})^{2} = a^{2} m$，根号随之消失。两个相同根式相乘也一样，因为 $\\sqrt{m} \\cdot \\sqrt{m} = m$。把这些换成整数，再照常计算。",
          ],
          [
            "$(3\\sqrt{2})^{2} = 3\\sqrt{2} \\cdot 3\\sqrt{2} = 9 \\cdot 2 = 18$, written out as a product.",
            "写成乘积：$(3\\sqrt{2})^{2} = 3\\sqrt{2} \\cdot 3\\sqrt{2} = 9 \\cdot 2 = 18$。",
          ],
          [
            "Square the number in front as well. $(3\\sqrt{2})^{2}$ is $18$, not $6$.",
            "根号前面的数也要平方。$(3\\sqrt{2})^{2}$ 是 $18$，不是 $6$。",
          ],
        ],
        (rng) => {
          const a = rng.int(2, 5);
          const m = rng.pick(squareFree);
          const n = rng.pick(squareFree.filter((x) => x !== m));
          const b = rng.int(2, 4);
          const value = a * a * m - b * n;
          const expr = `(${a}\\sqrt{${m}})^2 - ${b}\\sqrt{${n}} \\cdot \\sqrt{${n}}`;
          return valued(
            [`Evaluate $${expr}$.`, `计算 $${expr}$。`],
            value,
            [
              [
                ["Square the term", "把这一项平方"],
                [`Square both factors of $${a}\\sqrt{${m}}$:`, `把 $${a}\\sqrt{${m}}$ 的两个因数分别平方：`],
                [`(${a}\\sqrt{${m}})^2 = ${a * a} \\cdot ${m} = ${a * a * m}`],
              ],
              [
                ["Multiply the equal roots", "相同根式相乘"],
                [`$\\sqrt{${n}} \\cdot \\sqrt{${n}} = ${n}$, so`, `$\\sqrt{${n}} \\cdot \\sqrt{${n}} = ${n}$，所以`],
                [`${b}\\sqrt{${n}} \\cdot \\sqrt{${n}} = ${b * n}`, `${a * a * m} - ${b * n} = ${value}`],
              ],
            ],
            [
              `Undo the square: $${a * a * m} = ${a}^{2} \\cdot ${m}$, so $\\sqrt{${a * a * m}} = ${a}\\sqrt{${m}}$.`,
              `把平方还原：$${a * a * m} = ${a}^{2} \\cdot ${m}$，所以 $\\sqrt{${a * a * m}} = ${a}\\sqrt{${m}}$。`,
            ],
            [
              [a * m - b * n, `That leaves $${a}$ unsquared; square both factors.`, `这是没有把 $${a}$ 平方；两个因数都要平方。`],
              [
                a * a * m - b * b * n,
                `That squares $${b}$ too; only $\\sqrt{${n}}$ appears twice.`,
                `这是把 $${b}$ 也平方了；出现两次的只有 $\\sqrt{${n}}$。`,
              ],
              [2 * a * m - b * n, "That doubles the term instead of squaring it.", "这是把这一项乘以 2，而不是平方。"],
              [
                a * a * m * m - b * n,
                `That squares $${m}$; $(\\sqrt{${m}})^{2}$ is just $${m}$.`,
                `这是把 $${m}$ 平方了；$(\\sqrt{${m}})^{2}$ 就是 $${m}$。`,
              ],
            ],
          );
        },
        areaGridFigure(["3√2"], ["3√2"], [["18"]]),
      ),
      lesson(
        "a-root-over-a-whole-expression",
        ["A root over a whole expression", "覆盖整个式子的根号"],
        [
          [
            "The bar of a root groups everything beneath it. So work out the whole expression under the bar first, and only then take the root: $\\sqrt{9 + 16} = \\sqrt{25} = 5$.",
            "根号的横线把下面的内容都括在一起。所以先算出横线下的整个式子，再开方：$\\sqrt{9 + 16} = \\sqrt{25} = 5$。",
          ],
          ["$5^{2} = 25 = 9 + 16$, so the root is right.", "$5^{2} = 25 = 9 + 16$，所以开方正确。"],
          [
            "The root of a sum is not the sum of the roots. $\\sqrt{9 + 16}$ is $5$, not $3 + 4 = 7$.",
            "和的平方根不等于平方根的和。$\\sqrt{9 + 16}$ 是 $5$，不是 $3 + 4 = 7$。",
          ],
        ],
        (rng) => {
          const [a, b, c] = rng.pick<[number, number, number]>([
            [3, 4, 5],
            [6, 8, 10],
            [5, 12, 13],
            [8, 15, 17],
            [9, 12, 15],
            [7, 24, 25],
            [20, 21, 29],
            [12, 16, 20],
            [15, 20, 25],
            [10, 24, 26],
          ]);
          const k = rng.int(2, 7);
          const add = rng.int(1, 30);
          const value = k * c + add;
          return valued(
            [`Evaluate $${k}\\sqrt{${a * a} + ${b * b}} + ${add}$.`, `计算 $${k}\\sqrt{${a * a} + ${b * b}} + ${add}$。`],
            value,
            [
              [
                ["Work under the bar", "先算横线下"],
                ["The bar groups the sum, so add first and then take the root:", "横线把和括在一起，所以先相加，再开方："],
                [`\\sqrt{${a * a} + ${b * b}} = \\sqrt{${c * c}} = ${c}`],
              ],
              [["Finish", "算完"], ["Multiply, then add:", "先乘，再加："], [`${k} \\cdot ${c} + ${add} = ${value}`]],
            ],
            [
              `$${c}^{2} = ${c * c} = ${a * a} + ${b * b}$, so the root is right.`,
              `$${c}^{2} = ${c * c} = ${a * a} + ${b * b}$，所以开方正确。`,
            ],
            [
              [
                k * (a + b) + add,
                "That takes the root of each square separately; add under the bar first.",
                "这是对两个平方数分别开方了；要先把横线下的数相加。",
              ],
              [k * c, `That forgets to add $${add}$ at the end.`, `这是最后忘了加 $${add}$。`],
              [c + add, `That leaves out the factor $${k}$ in front of the root.`, `这是漏掉了根号前的因数 $${k}$。`],
            ],
          );
        },
        tapeFigure(
          [
            {
              total: "25",
              pieces: [
                { size: 9, text: "9" },
                { size: 16, text: "16", lit: true },
              ],
            },
          ],
          ["9 and 16 sit under one root; their sum 25 has the root 5.", "9 和 16 在同一个根号下；它们的和 25 开方得 5。"],
        ),
      ),
    ],
  ),
  [
    "A puzzle on the class board says: work out $2\\sqrt{25} - \\sqrt[3]{8}$. Two friends get different answers, and both are sure.",
    "班级黑板上有一道题：计算 $2\\sqrt{25} - \\sqrt[3]{8}$。两个朋友算出的答案不一样，都觉得自己对。",
  ],
  [
    "$\\sqrt{25} = 5$ and $\\sqrt[3]{8} = 2$, so the value is $10 - 2 = 8$.",
    "$\\sqrt{25} = 5$，$\\sqrt[3]{8} = 2$，所以结果是 $10 - 2 = 8$。",
  ],
  ["evaluate perfect roots, squared surds, and roots over a whole expression.", "计算完全方根、根式的平方，以及覆盖整个式子的根号。"],
);

/** applyingTheDistributiveLawToRadicalExpressions expands products of sums containing surds. */
export const applyingTheDistributiveLawToRadicalExpressions = withIntro(
  topic(
    "applying-the-distributive-law-to-radical-expressions",
    t("Applying the Distributive Law to Radical Expressions", "对根式表达式运用分配律"),
    t(
      "Expand products such as $\\sqrt{m}(a + b\\sqrt{m})$ and $(a + \\sqrt{m})(b + \\sqrt{m})$ and collect the rational and surd parts.",
      "展开 $\\sqrt{m}(a + b\\sqrt{m})$、$(a + \\sqrt{m})(b + \\sqrt{m})$ 这类乘积，并分别合并有理部分与根式部分。",
    ),
    ["simplifying-expressions-with-surds", "multiplying-binomials"],
    ["HSN.RN.B.3"],
    [
      kp(
        "distributing-a-surd",
        t("Distributing a surd over a sum", "根式乘以和"),
        t(
          "Multiply the surd outside the parentheses by every term inside, exactly as with a variable. Wherever a root meets the same root, the product is the number under it, which becomes a rational term.\n\n$$\\sqrt{3}(4 + 2\\sqrt{3}) = 4\\sqrt{3} + 2 \\times 3 = 6 + 4\\sqrt{3}$$\n\n> **Watch out.** $\\sqrt{3} \\times 2\\sqrt{3}$ is $2 \\times 3 = 6$, a whole number. Leaving it as $2\\sqrt{9}$, or as $2\\sqrt{3}$, is not finished.",
          "像处理变量一样，用括号外的根式乘括号里的每一项。相同根式相乘得到被开方数，成为有理项。\n\n$$\\sqrt{3}(4 + 2\\sqrt{3}) = 4\\sqrt{3} + 2 \\times 3 = 6 + 4\\sqrt{3}$$\n\n> **注意。** $\\sqrt{3} \\times 2\\sqrt{3}$ 等于 $2 \\times 3 = 6$，是一个整数。写成 $2\\sqrt{9}$ 或 $2\\sqrt{3}$ 都没有算完。",
        ),
        (rng) => {
          const m = rng.pick(squareFree);
          const k = rng.int(1, 4);
          const a = rng.nonZero(-6, 6);
          const b = rng.nonZero(-4, 4);
          const out = `${coef(k)}\\sqrt{${m}}`;
          const expr = `${out}(${surd(a, b, m)})`;
          const answer = surd(k * b * m, k * a, m);
          const first = surd(0, k * a, m);
          return surdExpressed(
            [`Expand and simplify $${expr}$.`, `展开并化简 $${expr}$。`],
            answer,
            [
              [
                ["Multiply the whole number", "乘整数项"],
                [`Multiply $${out}$ by $${a}$:`, `用 $${out}$ 乘 $${a}$：`],
                [`${out} \\times ${paren(a)} = ${first}`],
              ],
              [
                ["Multiply the surd term", "乘根式项"],
                [
                  `A root times the same root is the number under it, $\\sqrt{${m}} \\times \\sqrt{${m}} = ${m}$:`,
                  `相同根式相乘等于被开方数，$\\sqrt{${m}} \\times \\sqrt{${m}} = ${m}$：`,
                ],
                [`${out} \\times ${pz(surd(0, b, m))} = ${num(k * b)} \\times ${m} = ${k * b * m}`],
              ],
              [
                ["Collect the terms", "整理各项"],
                ["Write the rational term first, then the surd term:", "先写有理项，再写根式项："],
                [`${expr} = ${answer}`],
              ],
            ],
            [
              `Divide each term of $${answer}$ by $${out}$: $${k * b * m} \\div ${out} = ${surd(0, b, m)}$ and $${first} \\div ${out} = ${a}$, the terms in the parentheses.`,
              `用 $${out}$ 去除 $${answer}$ 的每一项：$${k * b * m} \\div ${out} = ${surd(0, b, m)}$，$${first} \\div ${out} = ${a}$，正是括号里的两项。`,
            ],
            [
              [
                surd(k * b, k * a, m),
                `This leaves out the $${m}$ that $\\sqrt{${m}} \\times \\sqrt{${m}}$ makes.`,
                `这里漏掉了 $\\sqrt{${m}} \\times \\sqrt{${m}}$ 得到的 $${m}$。`,
              ],
              [
                surd(k * a, k * b * m, m),
                `This swaps the parts: $${k * b * m}$ has no root left, and $${first}$ keeps its root.`,
                `这里把两部分弄反了：$${k * b * m}$ 已经没有根号，而 $${first}$ 仍带根号。`,
              ],
              [
                surd(k * b * m, a, m),
                `This forgets to multiply $${a}$ by the $${k}$ in front of the root.`,
                `这里忘了用根号前的 $${k}$ 去乘 $${a}$。`,
              ],
              [
                surd(0, k * a + k * b * m, m),
                "This adds a whole number to a surd. They are not like terms, so they stay apart.",
                "这里把整数和根式加在了一起。它们不是同类项，要分开写。",
              ],
            ],
          );
        },
      ),
      kp(
        "multiplying-binomials-with-surds",
        t("Multiplying binomials with surds", "含根式的二项式相乘"),
        t(
          "Multiply two binomials with surds term by term, as in $(x + p)(x + q)$: each term of the first multiplies each term of the second. The product of the two surds is a whole number, so collect the rational terms and the surd terms separately.\n\n$$(2 + \\sqrt{5})(3 - \\sqrt{5}) = 6 - 2\\sqrt{5} + 3\\sqrt{5} - 5 = 1 + \\sqrt{5}$$\n\n> **Watch out.** Keep the sign with the surd. $\\sqrt{5} \\times (-\\sqrt{5})$ is $-5$, so it is subtracted from the rational part.",
          "像 $(x + p)(x + q)$ 那样逐项相乘含根式的两个二项式：第一个括号的每一项乘第二个括号的每一项。两个根式的积是整数，再分别合并有理项和根式项。\n\n$$(2 + \\sqrt{5})(3 - \\sqrt{5}) = 6 - 2\\sqrt{5} + 3\\sqrt{5} - 5 = 1 + \\sqrt{5}$$\n\n> **注意。** 符号要跟着根式走。$\\sqrt{5} \\times (-\\sqrt{5})$ 等于 $-5$，所以要从有理部分里减去。",
        ),
        (rng) => {
          const m = rng.pick(squareFree);
          const a = rng.int(1, 6);
          const b = rng.int(1, 6);
          const s = rng.sign();
          // (a + √m)(b + s√m) = ab + s m + (as + b)√m
          const rational = a * b + s * m;
          const irr = a * s + b;
          const answer = surd(rational, irr, m);
          const expr = `(${surd(a, 1, m)})(${surd(b, s, m)})`;
          const sg = s < 0 ? "-" : "+";
          return surdExpressed(
            [`Expand and simplify $${expr}$.`, `展开并化简 $${expr}$。`],
            answer,
            [
              [
                ["Multiply term by term", "逐项相乘"],
                ["Multiply each term of the first binomial by each term of the second:", "用第一个二项式的每一项乘第二个二项式的每一项："],
                [`${expr} = ${a * b} ${sg} ${coef(a)}\\sqrt{${m}} + ${coef(b)}\\sqrt{${m}} ${sg} ${m}`],
              ],
              [
                ["Collect the rational terms", "合并有理项"],
                [
                  `The whole numbers are $${a * b}$ and $${s * m}$, which come to $${rational}$.`,
                  `整数项是 $${a * b}$ 和 $${s * m}$，合起来是 $${rational}$。`,
                ],
              ],
              [
                ["Collect the surd terms", "合并根式项"],
                [
                  `The numbers in front of $\\sqrt{${m}}$ are $${s * a}$ and $${b}$, which come to $${irr}$:`,
                  `$\\sqrt{${m}}$ 前面的数是 $${s * a}$ 和 $${b}$，合起来是 $${irr}$：`,
                ],
                [`${expr} = ${answer}`],
              ],
            ],
            [
              `Write $u$ for $\\sqrt{${m}}$: $(${a} + u)(${b} ${sg} u) = ${poly([a * b, ""], [irr, "u"])} ${sg} u^{2}$, and $u^{2} = ${m}$ gives $${answer}$ again.`,
              `把 $\\sqrt{${m}}$ 记作 $u$：$(${a} + u)(${b} ${sg} u) = ${poly([a * b, ""], [irr, "u"])} ${sg} u^{2}$，再由 $u^{2} = ${m}$ 同样得到 $${answer}$。`,
            ],
            [
              [surd(a * b, irr, m), `This drops the product of the two surds, $${s * m}$.`, `这里漏掉了两个根式的积 $${s * m}$。`],
              [
                surd(rational, 0, m),
                "This drops the two surd terms from the middle of the expansion.",
                "这里漏掉了展开式中间的两个根式项。",
              ],
              [
                surd(a * b - s * m, irr, m),
                `This gets the sign of the surd product wrong: it is $${s * m}$, not $${-s * m}$.`,
                `这里把根式之积的符号弄错了：它是 $${s * m}$，不是 $${-s * m}$。`,
              ],
              [
                surd(rational, a + b, m),
                `This drops the minus sign when multiplying $${a}$ by $-\\sqrt{${m}}$.`,
                `这里用 $${a}$ 乘 $-\\sqrt{${m}}$ 时丢掉了负号。`,
              ],
            ],
          );
        },
      ),
    ],
  ),
  [
    "A rectangular tile is $\\sqrt{3}$ m wide and $4 + 2\\sqrt{3}$ m long. Its area is width times length, and the width multiplies both parts of the length.",
    "一块长方形瓷砖宽 $\\sqrt{3}$ 米，长 $4 + 2\\sqrt{3}$ 米。面积等于宽乘长，宽要乘长的每一部分。",
  ],
  [
    "$\\sqrt{3}(4 + 2\\sqrt{3}) = 6 + 4\\sqrt{3} \\approx 12.9$, and $1.73 \\times 7.46 \\approx 12.9$ square metres as well.",
    "$\\sqrt{3}(4 + 2\\sqrt{3}) = 6 + 4\\sqrt{3} \\approx 12.9$，而 $1.73 \\times 7.46$ 也约为 $12.9$ 平方米。",
  ],
  [
    "multiply a surd across a sum, multiply two binomials that contain surds, and multiply conjugate pairs.",
    "用根式乘一个和，把两个含根式的二项式相乘，并计算共轭式的积。",
  ],
);

/** comparingRadicals compares numbers written with square roots by moving coefficients under the root. */
export const comparingRadicals = withIntro(
  topic(
    "comparing-radicals",
    t("Comparing Radicals", "比较根式的大小"),
    t(
      "Compare numbers such as $3\\sqrt{5}$ and $2\\sqrt{11}$ by writing each as a single square root and comparing the radicands.",
      "把 $3\\sqrt{5}$、$2\\sqrt{11}$ 这样的数各写成一个平方根，再比较被开方数，从而比较大小。",
    ),
    ["surds"],
    ["8.NS.A.2"],
    [
      kp(
        "comparing-two-radicals",
        t("Comparing two radicals", "比较两个根式"),
        t(
          "For positive numbers, the larger square root belongs to the larger number under the root. To compare $a\\sqrt{m}$ with $b\\sqrt{n}$, move each coefficient inside the root by squaring it, $a\\sqrt{m} = \\sqrt{a^2 m}$, and compare the radicands.\n\n$$3\\sqrt{5} = \\sqrt{45} \\quad 2\\sqrt{11} = \\sqrt{44} \\quad \\text{so } 3\\sqrt{5} > 2\\sqrt{11}$$\n\n> **Watch out.** Square the coefficient when it goes under the root. $3\\sqrt{5}$ is $\\sqrt{45}$, not $\\sqrt{15}$.",
          "对正数而言，被开方数越大，平方根越大。要比较 $a\\sqrt{m}$ 与 $b\\sqrt{n}$，把系数平方后移进根号，$a\\sqrt{m} = \\sqrt{a^2 m}$，再比较被开方数。\n\n$$3\\sqrt{5} = \\sqrt{45} \\quad 2\\sqrt{11} = \\sqrt{44} \\quad \\text{所以 } 3\\sqrt{5} > 2\\sqrt{11}$$\n\n> **注意。** 系数移进根号时要平方。$3\\sqrt{5}$ 是 $\\sqrt{45}$，不是 $\\sqrt{15}$。",
        ),
        (rng) => {
          let a = 0;
          let m = 0;
          let b = 0;
          let n = 0;
          do {
            a = rng.int(2, 6);
            b = rng.int(2, 6);
            m = rng.pick([2, 3, 5, 6, 7, 10, 11, 13]);
            n = rng.pick([2, 3, 5, 6, 7, 10, 11, 13]);
          } while (a === b || m === n || Math.abs(a * a * m - b * b * n) > 12);
          const left = a * a * m;
          const right = b * b * n;
          const rel = Math.sign(left - right) + 1;
          const symbols = ["<", "=", ">"];
          const options = symbols.map((s) => mathText(s));
          const op = symbols[rel]!;
          const other = symbols[2 - rel]!;
          const byCoefficient = a > b !== left > right;
          return reasoned(
            choiceProblem({
              prompt: t(
                `Which symbol makes this true? $$${a}\\sqrt{${m}} \\ \\square \\ ${b}\\sqrt{${n}}$$`,
                `方框中应填哪个符号？$$${a}\\sqrt{${m}} \\ \\square \\ ${b}\\sqrt{${n}}$$`,
              ),
              options,
              correct: rel,
              solution: walkThrough(
                [
                  [
                    ["Move each coefficient under its root", "把系数移进根号"],
                    ["Square each coefficient and multiply it into the radicand:", "把系数平方，再乘进被开方数："],
                    [
                      `${a}\\sqrt{${m}} = \\sqrt{${a * a} \\times ${m}} = \\sqrt{${left}}`,
                      `${b}\\sqrt{${n}} = \\sqrt{${b * b} \\times ${n}} = \\sqrt{${right}}`,
                    ],
                  ],
                  [
                    ["Compare the radicands", "比较被开方数"],
                    [
                      `Since $${left} ${op} ${right}$, the roots are in the same order:`,
                      `因为 $${left} ${op} ${right}$，两个平方根的大小顺序相同：`,
                    ],
                    [`${a}\\sqrt{${m}} ${op} ${b}\\sqrt{${n}}`],
                  ],
                ],
                [
                  `Estimate: $${a}\\sqrt{${m}} \\approx ${(a * Math.sqrt(m)).toFixed(2)}$ and $${b}\\sqrt{${n}} \\approx ${(b * Math.sqrt(n)).toFixed(2)}$.`,
                  `估算：$${a}\\sqrt{${m}} \\approx ${(a * Math.sqrt(m)).toFixed(2)}$，$${b}\\sqrt{${n}} \\approx ${(b * Math.sqrt(n)).toFixed(2)}$。`,
                ],
              ),
            }),
            [
              [
                "$=$",
                `The two numbers are not equal: one is $\\sqrt{${left}}$ and the other is $\\sqrt{${right}}$.`,
                `这两个数不相等：一个是 $\\sqrt{${left}}$，另一个是 $\\sqrt{${right}}$。`,
              ],
              [
                `$${other}$`,
                byCoefficient
                  ? `This goes by the coefficients $${a}$ and $${b}$ alone. Move them under the roots first: $\\sqrt{${left}}$ and $\\sqrt{${right}}$.`
                  : `This reverses the order. $\\sqrt{${left}}$ and $\\sqrt{${right}}$ are in the order $${left} ${op} ${right}$.`,
                byCoefficient
                  ? `这里只看了系数 $${a}$ 和 $${b}$。应先把系数移进根号：$\\sqrt{${left}}$ 与 $\\sqrt{${right}}$。`
                  : `这里把大小顺序弄反了。$\\sqrt{${left}}$ 与 $\\sqrt{${right}}$ 的顺序是 $${left} ${op} ${right}$。`,
              ],
            ],
          );
        },
      ),
      kp(
        "finding-the-greatest-radical",
        t("Finding the greatest of several radicals", "找出几个根式中最大的"),
        t(
          "To find the greatest of several numbers written with roots, write each as a single root $\\sqrt{a^2 m}$, or compare their squares $a^2 m$, which order the same way because all the numbers are positive. A bigger coefficient does not on its own make a bigger number.\n\n$$(2\\sqrt{7})^2 = 28 \\quad (3\\sqrt{3})^2 = 27 \\quad (4\\sqrt{2})^2 = 32$$\n\n> **Watch out.** Do not stop at the largest coefficient or the largest radicand. $5\\sqrt{2} = \\sqrt{50}$ is less than $3\\sqrt{6} = \\sqrt{54}$.",
          "要找出几个根式中最大的，把每个都写成一个根式 $\\sqrt{a^2 m}$，或者比较它们的平方 $a^2 m$；这些数都是正数，平方的大小顺序与原数相同。系数大并不一定数就大。\n\n$$(2\\sqrt{7})^2 = 28 \\quad (3\\sqrt{3})^2 = 27 \\quad (4\\sqrt{2})^2 = 32$$\n\n> **注意。** 不能只看系数最大或被开方数最大。$5\\sqrt{2} = \\sqrt{50}$ 比 $3\\sqrt{6} = \\sqrt{54}$ 小。",
        ),
        (rng) => {
          const pool: [number, number][] = [];
          for (const a of [2, 3, 4, 5, 6]) for (const m of [2, 3, 5, 6, 7, 10]) pool.push([a, m]);
          let items: [number, number][] = [];
          do items = rng.sample(pool, 4);
          while (new Set(items.map(([a, m]) => a * a * m)).size < 4);
          const squares = items.map(([a, m]) => a * a * m);
          const best = squares.indexOf(Math.max(...squares));
          const text = (i: number) => `${items[i]![0]}\\sqrt{${items[i]![1]}}`;
          const opts = items.map((_, i) => mathText(text(i)));
          const correct = opts[best]!;
          const topA = Math.max(...items.map(([a]) => a));
          const topM = Math.max(...items.map(([, m]) => m));
          const estimate = (k: 0 | 1) =>
            items.map(([a, m], i) => `$${text(i)} \\approx ${(a * Math.sqrt(m)).toFixed(2)}$`).join(k === 0 ? ", " : "，");
          return reasoned(
            pickChoice(
              rng,
              t(
                `Which of the numbers $${items.map((_, i) => text(i)).join("$, $")}$ is the greatest?`,
                `数 $${items.map((_, i) => text(i)).join("$，$")}$ 中哪个最大？`,
              ),
              correct,
              opts.filter((_, i) => i !== best),
              walkThrough(
                [
                  [
                    ["Square each number", "把每个数平方"],
                    ["Square the coefficient and multiply by the radicand:", "系数平方后乘以被开方数："],
                    [items.map(([a, m], i) => `(${text(i)})^{2} = ${a * a * m}`).join(" \\quad ")],
                  ],
                  [
                    ["Pick the greatest square", "找出最大的平方"],
                    [
                      `The greatest square is $${squares[best]}$, so $${text(best)}$ is the greatest number.`,
                      `最大的平方是 $${squares[best]}$，所以 $${text(best)}$ 最大。`,
                    ],
                  ],
                ],
                [`Estimate each one: ${estimate(0)}.`, `逐个估算：${estimate(1)}。`],
              ),
            ),
            items.map(([a, m], i): readonly [string, string, string] => {
              const lead =
                a === topA
                  ? [" It has the largest coefficient, but that alone does not decide.", "它的系数最大，但只看系数不能决定大小。"]
                  : m === topM
                    ? [" It has the largest radicand, but that alone does not decide.", "它的被开方数最大，但只看被开方数不能决定大小。"]
                    : ["", ""];
              return [
                `$${text(i)}$`,
                `$${text(i)} = \\sqrt{${a * a * m}}$, which is less than $\\sqrt{${squares[best]}}$.${lead[0]}`,
                `$${text(i)} = \\sqrt{${a * a * m}}$，比 $\\sqrt{${squares[best]}}$ 小。${lead[1]}`,
              ];
            }),
          );
        },
      ),
    ],
  ),
  [
    "Two ramps rise $3\\sqrt{5}$ m and $2\\sqrt{11}$ m. The second has the bigger number under its root, the first the bigger number in front. Which rises higher?",
    "两条坡道分别升高 $3\\sqrt{5}$ 米和 $2\\sqrt{11}$ 米。第二个根号里的数更大，第一个根号前的数更大。哪条升得更高？",
  ],
  [
    "$3\\sqrt{5} = \\sqrt{45}$ and $2\\sqrt{11} = \\sqrt{44}$, so the first ramp rises higher: about $6.71$ m against $6.63$ m.",
    "$3\\sqrt{5} = \\sqrt{45}$，$2\\sqrt{11} = \\sqrt{44}$，所以第一条更高：约 $6.71$ 米对 $6.63$ 米。",
  ],
  [
    "compare two radicals, find the greatest of several, and find the integer just below a radical.",
    "比较两个根式，找出几个根式中最大的，并求根式下方最近的整数。",
  ],
);

// ---------------------------------------------------------------------------
// Linear equations by structure

/** solvingLinearEquationsContainingBinomialsByFactoring solves equations by treating a repeated binomial as one quantity. */
export const solvingLinearEquationsContainingBinomialsByFactoring = topic(
  "solving-linear-equations-containing-binomials-by-factoring",
  t("Solving Linear Equations Containing Binomials by Factoring", "用提公因式法解含二项式的一次方程"),
  t(
    "Solve equations in which the same binomial appears several times by collecting it as a single quantity.",
    "当同一个二项式多次出现时，把它看作一个整体合并，从而解方程。",
  ),
  ["equations-with-parentheses", "factoring-linear-expressions"],
  ["HSA.SSE.A.2", "HSA.REI.B.3"],
  [
    kp(
      "collecting-a-repeated-binomial",
      t("Collecting a repeated binomial", "合并重复出现的二项式"),
      t(
        "When the same binomial appears in several terms, treat it as one quantity and collect the terms like ordinary like terms. This is factoring out the binomial, and it saves expanding.\n\n$$3(x + 2) + 5(x + 2) = 24 \\implies 8(x + 2) = 24 \\implies x + 2 = 3 \\implies x = 1$$\n\n> **Watch out.** The coefficients add with their signs: $5(x + 2) - 3(x + 2)$ is $2(x + 2)$, not $8(x + 2)$. And the value of $x + 2$ is not yet $x$.",
        "当同一个二项式出现在几项中时，把它看作一个整体，像普通同类项那样合并。这相当于提出这个二项式作为公因式，可以省去展开。\n\n$$3(x + 2) + 5(x + 2) = 24 \\implies 8(x + 2) = 24 \\implies x + 2 = 3 \\implies x = 1$$\n\n> **注意。** 系数连同符号一起相加：$5(x + 2) - 3(x + 2)$ 是 $2(x + 2)$，不是 $8(x + 2)$。而且求出 $x + 2$ 的值还不是 $x$。",
      ),
      (rng) => {
        const b = rng.nonZero(-9, 9);
        const p = rng.int(2, 9);
        const q = rng.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
        if (p + q === 0 || p + q === 1) return solvingLinearEquationsContainingBinomialsByFactoring.knowledgePoints[0]!.generate(rng);
        const v = rng.nonZero(-6, 6);
        const x = v - b;
        const total = (p + q) * v;
        const bin = linear(1, b);
        const expr = `${p}(${bin})${q < 0 ? " - " : " + "}${Math.abs(q)}(${bin}) = ${total}`;
        const back = `x = ${v}${signed(-b)} = ${x}`;
        return worked(
          [`Solve for $x$: $$${expr}$$`, `解关于 $x$ 的方程：$$${expr}$$`],
          x,
          [
            [
              ["Collect the binomial", "合并二项式"],
              [
                `Treat $${bin}$ as one quantity and add its coefficients, $${p}${signed(q)} = ${p + q}$:`,
                `把 $${bin}$ 看作一个量，系数相加，$${p}${signed(q)} = ${p + q}$：`,
              ],
              [`${p + q}(${bin}) = ${total}`],
            ],
            [["Divide", "相除"], [`Divide both sides by $${p + q}$:`, `两边同除以 $${p + q}$：`], [`${bin} = ${v}`]],
            [["Undo the constant", "去掉常数"], [`Subtract $${b}$ from both sides:`, `两边同减去 $${b}$：`], [back]],
          ],
          [
            `With $x = ${x}$, $${bin} = ${v}$, and $${p} \\times ${paren(v)}${signed(q)} \\times ${paren(v)} = ${p * v}${signed(q * v)} = ${total}$.`,
            `当 $x = ${x}$ 时，$${bin} = ${v}$，而 $${p} \\times ${paren(v)}${signed(q)} \\times ${paren(v)} = ${p * v}${signed(q * v)} = ${total}$。`,
          ],
          [
            [
              v,
              `This is the value of $${bin}$, not of $x$. Subtract $${b}$ as well.`,
              `这是 $${bin}$ 的值，不是 $x$ 的值。还要减去 $${b}$。`,
            ],
            [v + b, `This adds $${b}$ instead of subtracting it.`, `这里加上了 $${b}$，应该减去。`],
            [
              Q.of(total, p).sub(Q.of(b)),
              `This divides by $${p}$ alone and leaves out the other $${q}(${bin})$. Collect both: $${p + q}(${bin})$.`,
              `这里只除以了 $${p}$，漏掉了另一个 $${q}(${bin})$。应该合并成 $${p + q}(${bin})$。`,
            ],
          ],
          { solveFor: "x" },
        );
      },
    ),
    kp(
      "finding-the-value-of-a-binomial",
      t("Finding the value of a binomial", "求二项式的值"),
      t(
        "Some questions ask for the value of an expression rather than of $x$. If that expression appears in the equation, keep it whole: move its terms to one side, collect them, and divide. There is no need to find $x$ at all.\n\n$$7(2x - 1) = 3(2x - 1) + 20 \\implies 4(2x - 1) = 20 \\implies 2x - 1 = 5$$\n\n> **Watch out.** The question asks for $2x - 1$, so do not stop at $x$. And moving $3(2x - 1)$ to the left subtracts its coefficient: $7 - 3$, not $7 + 3$.",
        "有些题目问的是某个表达式的值，而不是 $x$ 的值。如果这个表达式出现在方程中，就把它当作整体：把含它的项移到一边、合并、再相除，根本不需要求 $x$。\n\n$$7(2x - 1) = 3(2x - 1) + 20 \\implies 4(2x - 1) = 20 \\implies 2x - 1 = 5$$\n\n> **注意。** 题目问的是 $2x - 1$，不要停在 $x$ 上。把 $3(2x - 1)$ 移到左边时要减去它的系数：是 $7 - 3$，不是 $7 + 3$。",
      ),
      (rng) => {
        const a = rng.int(2, 5);
        const b = rng.nonZero(-9, 9);
        const q = rng.int(2, 6);
        const p = q + rng.int(1, 5);
        const v = rng.nonZero(-8, 8);
        const d = (p - q) * v;
        const bin = linear(a, b);
        const prompt = `${p}(${bin}) = ${q}(${bin}) ${d < 0 ? "-" : "+"} ${Math.abs(d)}`;
        return worked(
          [`If $${prompt}$, what is the value of $${bin}$?`, `若 $${prompt}$，则 $${bin}$ 的值是多少？`],
          v,
          [
            [
              ["Collect the binomial on one side", "把二项式移到一边"],
              [`Subtract $${q}(${bin})$ from both sides, keeping $${bin}$ whole:`, `两边同减去 $${q}(${bin})$，把 $${bin}$ 看作整体：`],
              [`${p - q}(${bin}) = ${d}`],
            ],
            [["Divide", "相除"], [`Divide both sides by $${p - q}$:`, `两边同除以 $${p - q}$：`], [`${bin} = ${d} \\div ${p - q} = ${v}`]],
          ],
          [
            `With $${bin} = ${v}$, the left side is $${p} \\times ${paren(v)} = ${p * v}$ and the right side is $${q} \\times ${paren(v)}${signed(d)} = ${q * v}${signed(d)} = ${p * v}$.`,
            `当 $${bin} = ${v}$ 时，左边是 $${p} \\times ${paren(v)} = ${p * v}$，右边是 $${q} \\times ${paren(v)}${signed(d)} = ${q * v}${signed(d)} = ${p * v}$。`,
          ],
          [
            [Q.of(v - b, a), `This is the value of $x$. The question asks for $${bin}$.`, `这是 $x$ 的值。题目问的是 $${bin}$。`],
            [
              Q.of(d, p + q),
              `This adds the coefficients. Moving $${q}(${bin})$ to the left subtracts: $${p} - ${q} = ${p - q}$.`,
              `这里把系数相加了。把 $${q}(${bin})$ 移到左边要相减：$${p} - ${q} = ${p - q}$。`,
            ],
            [d, `This forgets to divide by $${p - q}$.`, `这里忘了除以 $${p - q}$。`],
            [
              -v,
              `This moves $${Math.abs(d)}$ with the wrong sign. It stays on the right as $${d}$.`,
              `这里把 $${Math.abs(d)}$ 的符号弄错了。它留在右边，仍是 $${d}$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A shop sells $3$ bags of $x + 2$ apples in the morning and $5$ more such bags later. That is $24$ apples in all. Is there a way to find $x$ without expanding?",
      "一家店上午卖出 $3$ 袋苹果，每袋 $x + 2$ 个，后来又卖出 $5$ 袋同样的。一共卖了 $24$ 个。不展开括号能求出 $x$ 吗？",
    ],
    [
      "Yes: $8$ bags of $x + 2$ make $24$, so each bag holds $3$ apples and $x = 1$. Expanding gives $8x + 16 = 24$ and the same $x = 1$.",
      "能：$8$ 袋共 $24$ 个，所以每袋 $3$ 个，$x = 1$。展开得 $8x + 16 = 24$，也是 $x = 1$。",
    ],
    [
      "collect a repeated binomial as one quantity, find the value of a binomial directly, and solve with a binomial over several denominators.",
      "把重复出现的二项式当作一个量来合并，直接求二项式的值，并解二项式出现在几个分母上的方程。",
    ],
  ],
);

/** manipulatingExpressionsAndEquations finds the value of an expression from an equation without solving it. */
export const manipulatingExpressionsAndEquations = topic(
  "manipulating-expressions-and-equations",
  t("Manipulating Expressions and Equations", "表达式与方程的变形"),
  t(
    "Find the value of an expression by multiplying or adding to a given equation, without solving for the variables.",
    "通过把已知方程乘以某数或加上某数来求表达式的值，而不必解出变量。",
  ),
  ["two-step-equations", "two-variable-linear-equations-and-their-solutions"],
  ["HSA.SSE.A.2"],
  [
    kp(
      "scaling-an-equation",
      t("Scaling an equation to reach an expression", "把方程乘以一个数得到所求表达式"),
      t(
        "If the expression you need is a multiple of one side of the equation, multiply both sides by that number instead of solving. Then add or subtract whatever constant the expression needs.\n\n$$3x + 5 = 11 \\implies 6x + 10 = 22 \\implies 6x + 7 = 19$$\n\n> **Watch out.** Multiplying both sides multiplies the constant too: $2(3x + 5)$ is $6x + 10$, not $6x + 5$.",
        "如果所求表达式是方程一边的倍数，就把方程两边同乘这个数，而不必解方程。然后再加上或减去表达式需要的常数。\n\n$$3x + 5 = 11 \\implies 6x + 10 = 22 \\implies 6x + 7 = 19$$\n\n> **注意。** 两边同乘一个数时常数也要乘：$2(3x + 5)$ 是 $6x + 10$，不是 $6x + 5$。",
      ),
      (rng) => {
        const a = rng.int(2, 7);
        const b = rng.nonZero(-9, 9);
        const c = rng.nonZero(-20, 20);
        const k = rng.pick([2, 3, 4, 5, -2, -3]);
        const d = rng.nonZero(-9, 9);
        const answer = k * c - k * b + d;
        const target = poly([k * a, "x"], [d, ""]);
        const gap = d - k * b;
        return worked(
          [`If $${linear(a, b)} = ${c}$, what is the value of $${target}$?`, `若 $${linear(a, b)} = ${c}$，则 $${target}$ 的值是多少？`],
          answer,
          [
            [
              ["Scale the equation", "方程两边同乘"],
              [
                `$${k * a}x$ is $${k}$ times $${a}x$, so multiply both sides by $${k}$, the constant included:`,
                `$${k * a}x$ 是 $${a}x$ 的 $${k}$ 倍，所以两边同乘 $${k}$，常数也要乘：`,
              ],
              [`${poly([k * a, "x"], [k * b, ""])} = ${k * c}`],
            ],
            [
              ["Isolate the x term", "单独留下含未知数的项"],
              [`Subtract $${k * b}$ from both sides:`, `两边同减去 $${k * b}$：`],
              [`${k * a}x = ${k * c - k * b}`],
            ],
            [
              ["Add the new constant", "加上新的常数"],
              [`Add $${d}$:`, `加上 $${d}$：`],
              [`${target} = ${k * c - k * b}${signed(d)} = ${answer}`],
            ],
          ],
          [
            `$${target}$ is $${k}(${linear(a, b)})${signed(gap)}$, and $${k} \\times ${paren(c)}${signed(gap)} = ${answer}$.`,
            `$${target}$ 等于 $${k}(${linear(a, b)})${signed(gap)}$，而 $${k} \\times ${paren(c)}${signed(gap)} = ${answer}$。`,
          ],
          [
            [
              k * c + d,
              `This multiplies $${b}$ by $${k}$ but never takes the result away. Subtract $${k * b}$ before adding $${d}$.`,
              `这里没有减去 $${b}$ 乘以 $${k}$ 得到的 $${k * b}$。加 $${d}$ 之前要先减去它。`,
            ],
            [
              k * c,
              `This is $${k}(${linear(a, b)})$. The expression has the constant $${d}$, not $${k * b}$.`,
              `这是 $${k}(${linear(a, b)})$ 的值。所求表达式的常数是 $${d}$，不是 $${k * b}$。`,
            ],
            [k * (c - b), `This is $${k * a}x$ alone. Add $${d}$ to it.`, `这只是 $${k * a}x$ 的值。还要加上 $${d}$。`],
            [
              c - b + d,
              `This forgets to multiply by $${k}$: $${a}x = ${c - b}$ is not $${k * a}x$.`,
              `这里忘了乘以 $${k}$：$${a}x = ${c - b}$ 不是 $${k * a}x$。`,
            ],
          ],
        );
      },
    ),
    kp(
      "rearranging-a-two-variable-equation",
      t("Rearranging a two-variable equation", "变形二元方程"),
      t(
        "An equation in two variables does not fix $x$ and $y$, but it can fix a combination of them. If the expression asked for is the equation's left side times a number, possibly with its terms reversed, multiplying both sides by that number gives its value directly.\n\n$$2x - 3y = 7 \\implies 6y - 4x = -2(2x - 3y) = -14$$\n\n> **Watch out.** Swapping the order of the terms does not change the sign. $6y - 4x$ is negative here because of the factor $-2$, which the coefficients show.",
        "一个二元方程不能确定 $x$ 和 $y$，但能确定它们的某种组合。如果所求表达式是方程左边乘以某个数（项的顺序可能颠倒），两边同乘这个数就能直接得到它的值。\n\n$$2x - 3y = 7 \\implies 6y - 4x = -2(2x - 3y) = -14$$\n\n> **注意。** 交换项的顺序不会改变符号。这里 $6y - 4x$ 是负的，是因为有因数 $-2$，系数能看出这一点。",
      ),
      (rng) => {
        const a = rng.int(1, 6);
        const b = rng.nonZero(-6, 6);
        const c = rng.nonZero(-15, 15);
        const k = rng.pick([2, 3, 4, -1, -2, -3]);
        // k(ax + by) written with y first
        const target = poly([k * b, "y"], [k * a, "x"]);
        const answer = k * c;
        const left = poly([a, "x"], [b, "y"]);
        const x0 = Q.of(c, a);
        return worked(
          [`If $${left} = ${c}$, what is the value of $${target}$?`, `若 $${left} = ${c}$，则 $${target}$ 的值是多少？`],
          answer,
          [
            [
              ["Compare the coefficients", "比较系数"],
              [
                `The coefficient of $x$ goes from $${a}$ to $${k * a}$ and that of $y$ from $${b}$ to $${k * b}$, both times $${k}$:`,
                `$x$ 的系数从 $${a}$ 变成 $${k * a}$，$y$ 的系数从 $${b}$ 变成 $${k * b}$，都乘了 $${k}$：`,
              ],
              [`${target} = ${k}(${left})`],
            ],
            [
              ["Multiply the value", "把值相乘"],
              [`Multiply the given value by $${k}$:`, `把已知的值乘以 $${k}$：`],
              [`${k} \\times ${paren(c)} = ${answer}`],
            ],
          ],
          [
            `One solution is $y = 0$, $x = ${x0.toLatex()}$. Then $${target} = ${k * a} \\times ${paren(x0)} = ${answer}$.`,
            `一个解是 $y = 0$，$x = ${x0.toLatex()}$。这时 $${target} = ${k * a} \\times ${paren(x0)} = ${answer}$。`,
          ],
          [
            [-answer, `This has the wrong sign. The factor is $${k}$, as the coefficients show.`, `这里符号错了。系数表明因数是 $${k}$。`],
            [c, `This is the value of $${left}$. The expression is $${k}$ times it.`, `这是 $${left}$ 的值。所求表达式是它的 $${k}$ 倍。`],
            [k + c, `This adds $${k}$ instead of multiplying by it.`, `这里加了 $${k}$，应该乘以 $${k}$。`],
            ...(k > 0
              ? ([
                  [-c, `This only changes the sign of $${c}$. Multiply by $${k}$.`, `这里只是改变了 $${c}$ 的符号。应该乘以 $${k}$。`],
                ] as const)
              : []),
          ],
        );
      },
    ),
  ],
  [
    [
      "A recipe says $3x + 5 = 11$ cups. A double batch needs $6x + 10$ cups. Must you find $x$ first?",
      "一份食谱写着 $3x + 5 = 11$ 杯。做双份需要 $6x + 10$ 杯。一定要先求出 $x$ 吗？",
    ],
    [
      "No: $6x + 10$ is $2(3x + 5)$, so it is $2 \\times 11 = 22$. Solving gives $x = 2$ and $6 \\times 2 + 10 = 22$ as well.",
      "不必：$6x + 10$ 是 $2(3x + 5)$，所以等于 $2 \\times 11 = 22$。解方程得 $x = 2$，$6 \\times 2 + 10 = 22$，也一样。",
    ],
    [
      "scale an equation to reach an expression, find the value of a combination of two variables from one equation, and find a ratio from an equation.",
      "把方程乘以一个数得到所求表达式，由一个方程求两个变量某种组合的值，并由方程求比值。",
    ],
  ],
);

/** interpretingCoefficientsOfTwoVariableEquations interprets the coefficients of linear models in context. */
export const interpretingCoefficientsOfTwoVariableEquations = topic(
  "interpreting-coefficients-of-two-variable-equations",
  t("Interpreting Coefficients of Two-Variable Equations", "解释二元方程中系数的含义"),
  t(
    "Interpret the coefficients and constant of an equation such as $ax + by = c$ that models a total, and find how one quantity changes when the other does.",
    "解释表示总量的方程 $ax + by = c$ 中系数与常数的含义，并求一个量变化时另一个量如何变化。",
  ),
  ["modeling-totals-with-two-variable-equations"],
  ["HSA.SSE.A.1"],
  [
    kp(
      "meaning-of-a-coefficient",
      t("The meaning of a coefficient", "系数的含义"),
      t(
        "In an equation like $ax + by = c$ that adds up a total, each coefficient is the amount that one unit of its variable contributes, and the constant on the other side is the total. Read the units: if $x$ counts items and the total is in dollars, $a$ is dollars per item.\n\n> **Watch out.** The constant $c$ is the total, not the price of anything, and the counts are $x$ and $y$ themselves, which the equation leaves free.",
        "在 $ax + by = c$ 这样表示总量的方程中，每个系数是对应变量每增加一个单位所贡献的量，等号另一边的常数是总量。注意单位：如果 $x$ 是物品的件数、总量以美元计，那么 $a$ 就是每件物品的美元数。\n\n> **注意。** 常数 $c$ 是总量，不是任何东西的价格；数量是 $x$ 和 $y$ 本身，方程并没有确定它们。",
      ),
      (rng) => {
        const [item1, item2, z1, z2] = rng.pick([
          ["small boxes", "large boxes", "小箱子", "大箱子"],
          ["adult tickets", "child tickets", "成人票", "儿童票"],
          ["notebooks", "pens", "笔记本", "钢笔"],
          ["salads", "sandwiches", "沙拉", "三明治"],
        ] as const);
        const a = rng.int(2, 9);
        const b = rng.int(10, 25);
        const c = rng.int(10, 40) * 10;
        const ask = rng.pick(["a", "b", "c"] as const);
        const options = [
          t(`The price, in dollars, of one of the ${item1}`, `一件${z1}的价格（美元）`),
          t(`The price, in dollars, of one of the ${item2}`, `一件${z2}的价格（美元）`),
          t("The total amount spent, in dollars", "花费的总金额（美元）"),
          t(`The number of ${item1} bought`, `购买${z1}的数量`),
        ];
        const correct = { a: 0, b: 1, c: 2 }[ask];
        const value = { a, b, c }[ask];
        const said: readonly Pair[] = [
          [`The price of one of the ${item1} is $${a}$, the number multiplying $x$.`, `一件${z1}的价格是 $${a}$，即乘 $x$ 的数。`],
          [`The price of one of the ${item2} is $${b}$, the number multiplying $y$.`, `一件${z2}的价格是 $${b}$，即乘 $y$ 的数。`],
          [`The total is $${c}$, the number on the other side of the equals sign.`, `总金额是 $${c}$，即等号另一边的数。`],
          [`The number of ${item1} is $x$ itself, which the equation does not fix.`, `${z1}的数量是 $x$ 本身，方程并没有确定它。`],
        ];
        return reasoned(
          pickChoice(
            rng,
            t(
              `A customer buys $x$ ${item1} and $y$ ${item2}. The equation $${a}x + ${b}y = ${c}$ describes the purchase. What does $${value}$ represent?`,
              `一位顾客购买了 $x$ 件${z1}和 $y$ 件${z2}。方程 $${a}x + ${b}y = ${c}$ 描述了这次购买。$${value}$ 表示什么？`,
            ),
            options[correct]!,
            options.filter((_, i) => i !== correct),
            walkThrough(
              [
                [
                  ["Read each term", "读出每一项"],
                  [
                    `$${a}x$ is the cost of $x$ ${item1}, so $${a}$ is the price of one. Likewise $${b}$ is the price of one of the ${item2}.`,
                    `$${a}x$ 是 $x$ 件${z1}的费用，所以 $${a}$ 是一件的价格。同样 $${b}$ 是一件${z2}的价格。`,
                  ],
                ],
                [
                  ["Read the other side", "读出另一边"],
                  [
                    `The two costs add up to $${c}$, so $${c}$ is the total spent. Here $${value}$ is asked about.`,
                    `两部分费用加起来是 $${c}$，所以 $${c}$ 是花费的总金额。题目问的是 $${value}$。`,
                  ],
                ],
              ],
              [
                "The units agree: dollars per item times a number of items gives dollars, the unit of the total.",
                "单位一致：每件的美元数乘以件数得到美元，正是总量的单位。",
              ],
            ),
          ),
          options.map((o, i) => [o.en, ...said[i]!] as const),
        );
      },
    ),
    kp(
      "trading-one-quantity-for-another",
      t("Trading one quantity for another", "两个量之间的替换"),
      t(
        "If the total in $ax + by = c$ stays fixed, raising $x$ by one adds $a$ to the total, so $by$ must drop by $a$, and $y$ changes by $-\\frac{a}{b}$. This rate is the slope of the line, solved for $y$, and it tells how many of one item trade for one of the other.\n\n> **Watch out.** Divide by the coefficient of $y$, not of $x$: the change in $y$ is $-\\frac{a}{b}$ per unit of $x$, and it is negative.",
        "若 $ax + by = c$ 中的总量保持不变，$x$ 增加 1 会让总量增加 $a$，所以 $by$ 必须减少 $a$，$y$ 的变化量是 $-\\frac{a}{b}$。这个变化率就是把方程解成 $y$ 后直线的斜率，它说明一种物品可以换多少另一种物品。\n\n> **注意。** 要除以 $y$ 的系数，而不是 $x$ 的系数：$x$ 每增加一个单位，$y$ 变化 $-\\frac{a}{b}$，是负数。",
      ),
      (rng) => {
        const a = rng.int(2, 12);
        const b = rng.int(2, 12);
        if (a === b) return interpretingCoefficientsOfTwoVariableEquations.knowledgePoints[1]!.generate(rng);
        const k = rng.int(1, 4);
        const c = rng.int(20, 60) * a * b;
        const change = Q.of(-a * k, b);
        const raw = `-\\frac{${a * k}}{${b}}`;
        return worked(
          [
            `A team's points satisfy $${a}x + ${b}y = ${c}$, where $x$ and $y$ are the numbers of two kinds of goals. If the total stays the same and $x$ increases by $${k}$, by how much does $y$ change? (Give a negative number for a decrease.)`,
            `某队得分满足 $${a}x + ${b}y = ${c}$，其中 $x$、$y$ 是两类进球的个数。若总分不变而 $x$ 增加 $${k}$，$y$ 变化多少？（减少时填负数。）`,
          ],
          change,
          [
            [
              ["Find what x adds", "求增加的分数"],
              [`Raising $x$ by $${k}$ adds to the total:`, `$x$ 增加 $${k}$，总分增加：`],
              [`${a} \\times ${k} = ${a * k}`],
            ],
            [
              ["Make up the difference with y", "用另一个量抵消"],
              [`The total stays the same, so $${b}y$ must fall by $${a * k}$:`, `总分不变，所以 $${b}y$ 必须减少 $${a * k}$：`],
              [`${b}\\Delta y = -${a * k}`, `\\Delta y = ${raw === change.toLatex() ? raw : `${raw} = ${change.toLatex()}`}`],
            ],
          ],
          [
            `$${a} \\times ${k} + ${b} \\times \\left(${change.toLatex()}\\right) = ${a * k} - ${a * k} = 0$, so the total does not change.`,
            `$${a} \\times ${k} + ${b} \\times \\left(${change.toLatex()}\\right) = ${a * k} - ${a * k} = 0$，所以总分不变。`,
          ],
          [
            [
              change.neg(),
              "This drops the minus sign. With the total fixed, more of $x$ means less of $y$.",
              "这里丢掉了负号。总分不变时，$x$ 多了，$y$ 就要少。",
            ],
            [
              Q.of(-b * k, a),
              `This divides by $${a}$, the coefficient of $x$. Divide by $${b}$, the coefficient of $y$.`,
              `这里除以了 $x$ 的系数 $${a}$。应该除以 $y$ 的系数 $${b}$。`,
            ],
            [
              Q.of(-a, b),
              `This is the change for $x$ increasing by $1$. Here $x$ increases by $${k}$.`,
              `这是 $x$ 增加 $1$ 时的变化量。这里 $x$ 增加了 $${k}$。`,
            ],
            [
              Q.of(-k * a),
              `This forgets to divide by $${b}$: it is the change in $${b}y$, not in $y$.`,
              `这里忘了除以 $${b}$：这是 $${b}y$ 的变化量，不是 $y$ 的。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "Pens cost $\\$3$ and notebooks $\\$5$, and Ana spends $\\$40$, so $3x + 5y = 40$. If she buys $5$ more pens and keeps the total, how many fewer notebooks does she buy?",
      "钢笔每支 $3$ 美元，笔记本每本 $5$ 美元，安娜花了 $40$ 美元，所以 $3x + 5y = 40$。如果她多买 $5$ 支钢笔而总额不变，要少买几本笔记本？",
    ],
    [
      "$5$ more pens cost $5 \\times 3 = 15$ dollars more, and $15 \\div 5 = 3$, so $3$ fewer notebooks. For example $(5, 5)$ becomes $(10, 2)$, and both cost $40$.",
      "多买 $5$ 支钢笔多花 $5 \\times 3 = 15$ 美元，$15 \\div 5 = 3$，所以少买 $3$ 本。例如 $(5, 5)$ 变成 $(10, 2)$，都花 $40$ 美元。",
    ],
    [
      "say what each coefficient and the constant mean, find how one quantity changes when the other does and the total stays fixed, and find the most of one quantity the total allows.",
      "说明每个系数和常数的含义，求总量不变时一个量随另一个量怎样变化，并求总量允许的某个量的最大值。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Systems of equations

/** parametrizingSystemsWithInfinitelyManySolutions writes the solutions of a dependent system with a parameter. */
export const parametrizingSystemsWithInfinitelyManySolutions = topic(
  "parametrizing-systems-with-infinitely-many-solutions",
  t("Parametrizing Systems With Infinitely Many Solutions", "用参数表示有无穷多解的方程组"),
  t(
    "Describe every solution of a system whose equations are multiples of each other by letting one variable be a parameter.",
    "当方程组的两个方程互为倍数时，令一个变量为参数，表示出全部解。",
  ),
  ["systems-with-no-solution-or-infinitely-many-solutions"],
  ["HSA.REI.C.6"],
  [
    kp(
      "solutions-in-terms-of-a-parameter",
      t("Solutions in terms of a parameter", "用参数表示解"),
      t(
        "When one equation of a system is a multiple of the other, both describe the same line and every point on it is a solution. To list them, let $x = t$ for any number $t$ and solve the equation for $y$ in terms of $t$. Each value of $t$ gives one solution $(t, y)$.\n\n$$2x + 3y = 6 \\implies y = 2 - \\frac{2}{3}t$$\n\n> **Watch out.** Moving the $x$ term across the equals sign changes its sign, and then every term is divided by the coefficient of $y$, the constant too.",
        "当方程组中一个方程是另一个的倍数时，两者表示同一条直线，直线上每个点都是解。要表示全部解，令 $x = t$（$t$ 为任意数），再把 $y$ 用 $t$ 表示出来。每个 $t$ 值对应一个解 $(t, y)$。\n\n$$2x + 3y = 6 \\implies y = 2 - \\frac{2}{3}t$$\n\n> **注意。** 把含 $x$ 的项移到等号另一边时要变号，然后每一项都要除以 $y$ 的系数，常数项也一样。",
      ),
      (rng) => {
        const a = rng.nonZero(-5, 5);
        const b = rng.pick([1, 2, 3, 4, 5]);
        const c = b * rng.nonZero(-6, 6);
        const k = rng.int(2, 4);
        const intercept = Q.of(c, b);
        const slope = Q.of(-a, b);
        const answer = poly([intercept, ""], [slope, "t"]);
        const ci = c / b;
        const moved = poly([c, ""], [-a, "t"]);
        return expressed(
          [
            `The system below has infinitely many solutions. If $x = t$, express $y$ in terms of $t$. $$\\begin{cases} ${poly([a, "x"], [b, "y"])} = ${c} \\\\ ${poly([k * a, "x"], [k * b, "y"])} = ${k * c} \\end{cases}$$`,
            `下面的方程组有无穷多解。若 $x = t$，用 $t$ 表示 $y$。$$\\begin{cases} ${poly([a, "x"], [b, "y"])} = ${c} \\\\ ${poly([k * a, "x"], [k * b, "y"])} = ${k * c} \\end{cases}$$`,
          ],
          answer,
          [
            [
              ["Use one equation", "只用一个方程"],
              [
                `The second equation is $${k}$ times the first, so the first is enough. Substitute $x = t$:`,
                `第二个方程是第一个的 $${k}$ 倍，所以只用第一个就够了。代入 $x = t$：`,
              ],
              [`${poly([a, "t"], [b, "y"])} = ${c}`],
            ],
            [
              ["Solve for y", "解出另一个变量"],
              [
                b === 1
                  ? "Move the $t$ term to the right, changing its sign:"
                  : `Move the $t$ term to the right, changing its sign, and divide by $${b}$:`,
                b === 1 ? "把含 $t$ 的项移到右边并变号：" : `把含 $t$ 的项移到右边并变号，再除以 $${b}$：`,
              ],
              b === 1 ? [`y = ${answer}`] : [`${b}y = ${moved}`, `y = ${answer}`],
            ],
          ],
          [
            `At $t = ${b}$, $y = ${ci - a}$, and $${a} \\times ${b} + ${b} \\times ${paren(ci - a)} = ${a * b}${signed(b * (ci - a))} = ${c}$.`,
            `当 $t = ${b}$ 时，$y = ${ci - a}$，而 $${a} \\times ${b} + ${b} \\times ${paren(ci - a)} = ${a * b}${signed(b * (ci - a))} = ${c}$。`,
          ],
          [
            [
              poly([intercept, ""], [slope.neg(), "t"]),
              "This keeps the sign of the $t$ term when moving it across the equals sign.",
              "这里移项时没有给 $t$ 项变号。",
            ],
            [moved, `This forgets to divide by $${b}$, the coefficient of $y$.`, `这里忘了除以 $y$ 的系数 $${b}$。`],
            [
              poly([Q.of(c * k, b), ""], [slope, "t"]),
              `This takes the constant $${k * c}$ from the second equation without dividing it by $${k}$.`,
              `这里用了第二个方程的常数 $${k * c}$，却没有除以 $${k}$。`,
            ],
          ],
          { prefix: "y =" },
        );
      },
    ),
    kp(
      "checking-a-parametrized-solution",
      t("Finding a particular solution", "求一个具体的解"),
      t(
        "A parametrized solution such as $(t, 2 - \\frac{2}{3}t)$ gives one solution for each value of the parameter. To find the solution with a given $x$-value, substitute that value for $t$; the result is a point that satisfies both equations of the system.\n\n> **Watch out.** Substitute into one equation and keep its own constant. Mixing the constant of the second equation with the coefficients of the first gives a point on neither line.",
        "像 $(t, 2 - \\frac{2}{3}t)$ 这样的参数解，每个参数值对应一个解。要找出 $x$ 取某个值时的解，把这个值代入 $t$；得到的点同时满足方程组中的两个方程。\n\n> **注意。** 代入一个方程时要用它自己的常数。把第二个方程的常数和第一个方程的系数混在一起，得到的点不在任何一条直线上。",
      ),
      (rng) => {
        const a = rng.nonZero(-6, 6);
        const b = rng.pick([1, 2, 3, 4]);
        const c = rng.nonZero(-12, 12);
        const k = rng.int(2, 5);
        const x0 = b * rng.nonZero(-4, 4);
        const y0 = Q.of(c - a * x0, b);
        const by = b === 1 ? "y" : `${b}y`;
        const rest = c - a * x0;
        return worked(
          [
            `The system $$\\begin{cases} ${poly([a, "x"], [b, "y"])} = ${c} \\\\ ${poly([k * a, "x"], [k * b, "y"])} = ${k * c} \\end{cases}$$ has infinitely many solutions $(x, y)$. What is $y$ in the solution with $x = ${x0}$?`,
            `方程组 $$\\begin{cases} ${poly([a, "x"], [b, "y"])} = ${c} \\\\ ${poly([k * a, "x"], [k * b, "y"])} = ${k * c} \\end{cases}$$ 有无穷多组解 $(x, y)$。在 $x = ${x0}$ 的那组解中，$y$ 是多少？`,
          ],
          y0,
          [
            [
              ["Use one equation", "只用一个方程"],
              [
                `The second equation is $${k}$ times the first, so both describe the same line. Substitute $x = ${x0}$ into the first:`,
                `第二个方程是第一个的 $${k}$ 倍，两者表示同一条直线。把 $x = ${x0}$ 代入第一个方程：`,
              ],
              [`${a * x0} + ${by} = ${c}`],
            ],
            [
              ["Solve for y", "解出另一个变量"],
              [`Subtract $${a * x0}$${b === 1 ? "" : `, then divide by $${b}$`}:`, `减去 $${a * x0}$${b === 1 ? "" : `，再除以 $${b}$`}：`],
              b === 1 ? [`y = ${c} - ${paren(a * x0)} = ${rest}`] : [`${by} = ${c} - ${paren(a * x0)} = ${rest}`, `y = ${y0.toLatex()}`],
            ],
          ],
          [
            `In the second equation: $${k * a} \\times ${paren(x0)} + ${k * b} \\times ${paren(y0)} = ${k * a * x0}${signed(k * rest)} = ${k * c}$.`,
            `代入第二个方程：$${k * a} \\times ${paren(x0)} + ${k * b} \\times ${paren(y0)} = ${k * a * x0}${signed(k * rest)} = ${k * c}$。`,
          ],
          [
            [Q.of(c + a * x0, b), `This adds $${a * x0}$ instead of subtracting it.`, `这里加上了 $${a * x0}$，应该减去。`],
            [Q.of(rest), `This is $${by}$. Divide by $${b}$ to get $y$.`, `这是 $${by}$ 的值。还要除以 $${b}$ 才得到 $y$。`],
            [
              Q.of(k * c - a * x0, b),
              `This takes the constant $${k * c}$ from the second equation but the coefficients from the first.`,
              `这里用了第二个方程的常数 $${k * c}$，却用了第一个方程的系数。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "The equations $x + 2y = 4$ and $3x + 6y = 12$ draw the same line. How can every one of their common solutions be written at once?",
      "方程 $x + 2y = 4$ 和 $3x + 6y = 12$ 画出的是同一条直线。怎样一次写出它们所有的公共解？",
    ],
    [
      "Let $x = t$; then $y = 2 - \\frac{1}{2}t$. At $t = 2$ this gives $(2, 1)$, and $2 + 2 = 4$ and $6 + 6 = 12$.",
      "令 $x = t$，则 $y = 2 - \\frac{1}{2}t$。$t = 2$ 时得到 $(2, 1)$，而 $2 + 2 = 4$，$6 + 6 = 12$。",
    ],
    [
      "write the solutions with $x$ as a parameter, find the solution with a given $x$, and use $y$ as the parameter instead.",
      "以 $x$ 为参数写出全部解，求 $x$ 取定值时的解，并改用 $y$ 作参数。",
    ],
  ],
);

/** solvingSystemsOfLinearEquationsByIdentifyingStructure finds sums and differences of the unknowns by adding equations. */
export const solvingSystemsOfLinearEquationsByIdentifyingStructure = topic(
  "solving-systems-of-linear-equations-by-identifying-structure",
  t("Solving Systems of Linear Equations by Identifying Structure", "利用结构解线性方程组"),
  t(
    "Find $x + y$ or $x - y$ directly by adding or subtracting the equations of a system with symmetric coefficients.",
    "对系数对称的方程组，直接把方程相加或相减，求出 $x + y$ 或 $x - y$。",
  ),
  ["introduction-to-elimination"],
  ["HSA.REI.C.5"],
  [
    kp(
      "sum-of-the-unknowns",
      t("Finding the sum of the unknowns", "求未知数之和"),
      t(
        "When the coefficients of the two equations are swapped, as in $ax + by$ and $bx + ay$, adding the equations gives $(a + b)x + (a + b)y$. Dividing by $a + b$ then gives $x + y$ without solving for either variable.\n\n$$3x + 2y = 11, \\ 2x + 3y = 9 \\implies 5x + 5y = 20 \\implies x + y = 4$$\n\n> **Watch out.** After adding, divide by $a + b$. The sum of the right sides is $(a + b)$ times $x + y$, not $x + y$ itself.",
        "当两个方程的系数互换位置，如 $ax + by$ 与 $bx + ay$，把两个方程相加得到 $(a + b)x + (a + b)y$。再除以 $a + b$ 就得到 $x + y$，无需解出任何一个变量。\n\n$$3x + 2y = 11, \\ 2x + 3y = 9 \\implies 5x + 5y = 20 \\implies x + y = 4$$\n\n> **注意。** 相加之后要除以 $a + b$。右边之和是 $x + y$ 的 $(a + b)$ 倍，不是 $x + y$ 本身。",
      ),
      (rng) => {
        const a = rng.int(2, 9);
        const b = rng.int(1, 9);
        if (a === b) return solvingSystemsOfLinearEquationsByIdentifyingStructure.knowledgePoints[0]!.generate(rng);
        const x = rng.int(-6, 9);
        const y = rng.int(-6, 9);
        const c1 = a * x + b * y;
        const c2 = b * x + a * y;
        return worked(
          [
            `If $${poly([a, "x"], [b, "y"])} = ${c1}$ and $${poly([b, "x"], [a, "y"])} = ${c2}$, what is the value of $x + y$?`,
            `若 $${poly([a, "x"], [b, "y"])} = ${c1}$ 且 $${poly([b, "x"], [a, "y"])} = ${c2}$，则 $x + y$ 的值是多少？`,
          ],
          x + y,
          [
            [
              ["Add the equations", "两个方程相加"],
              [`The coefficients are swapped, so both unknowns get $${a + b}$:`, `系数互换，所以两个未知数的系数都是 $${a + b}$：`],
              [`${a + b}x + ${a + b}y = ${c1 + c2}`],
            ],
            [
              ["Divide", "相除"],
              [`Divide both sides by $${a + b}$:`, `两边同除以 $${a + b}$：`],
              [`x + y = \\frac{${c1 + c2}}{${a + b}} = ${x + y}`],
            ],
          ],
          [
            `Solving the system gives $x = ${x}$ and $y = ${y}$, and $${x} + ${paren(y)} = ${x + y}$.`,
            `解方程组得 $x = ${x}$，$y = ${y}$，而 $${x} + ${paren(y)} = ${x + y}$。`,
          ],
          [
            [c1 + c2, `This is $${a + b}(x + y)$. Divide by $${a + b}$.`, `这是 $${a + b}(x + y)$ 的值。还要除以 $${a + b}$。`],
            [
              x - y,
              "This is $x - y$, which subtracting the equations gives. Adding them gives the sum.",
              "这是两个方程相减得到的 $x - y$。相加才得到和。",
            ],
            [
              Q.of(c1 + c2, a),
              `This divides by $${a}$ alone. Both unknowns have the coefficient $${a + b}$.`,
              `这里只除以了 $${a}$。两个未知数的系数都是 $${a + b}$。`,
            ],
          ],
        );
      },
    ),
    kp(
      "difference-of-the-unknowns",
      t("Finding the difference of the unknowns", "求未知数之差"),
      t(
        "Subtracting the equations $ax + by = c_1$ and $bx + ay = c_2$ gives $(a - b)x - (a - b)y = c_1 - c_2$, so dividing by $a - b$ gives $x - y$. Look at what the question asks before solving: often adding or subtracting the equations gets there in one step.\n\n> **Watch out.** Subtract the whole second equation from the whole first, right sides too, and then divide by $a - b$, not by $a + b$.",
        "把 $ax + by = c_1$ 与 $bx + ay = c_2$ 相减，得到 $(a - b)x - (a - b)y = c_1 - c_2$，再除以 $a - b$ 就得到 $x - y$。解题前先看清问的是什么：往往把方程相加或相减一步就能得到答案。\n\n> **注意。** 要用整个第一个方程减去整个第二个方程，右边也要相减，然后除以 $a - b$，不是 $a + b$。",
      ),
      (rng) => {
        const a = rng.int(2, 9);
        const b = rng.int(1, 9);
        if (a === b) return solvingSystemsOfLinearEquationsByIdentifyingStructure.knowledgePoints[1]!.generate(rng);
        const x = rng.int(-6, 9);
        const y = rng.int(-6, 9);
        const c1 = a * x + b * y;
        const c2 = b * x + a * y;
        return worked(
          [
            `If $${poly([a, "x"], [b, "y"])} = ${c1}$ and $${poly([b, "x"], [a, "y"])} = ${c2}$, what is the value of $x - y$?`,
            `若 $${poly([a, "x"], [b, "y"])} = ${c1}$ 且 $${poly([b, "x"], [a, "y"])} = ${c2}$，则 $x - y$ 的值是多少？`,
          ],
          x - y,
          [
            [
              ["Subtract the equations", "两个方程相减"],
              ["Take the second equation from the first, right sides too:", "用第一个方程减去第二个方程，右边也相减："],
              [`${poly([a - b, "x"], [b - a, "y"])} = ${c1 - c2}`],
            ],
            [
              ["Divide", "相除"],
              [`Divide both sides by $${a - b}$:`, `两边同除以 $${a - b}$：`],
              [`x - y = \\frac{${c1 - c2}}{${a - b}} = ${x - y}`],
            ],
          ],
          [
            `Solving the system gives $x = ${x}$ and $y = ${y}$, and $${x} - ${paren(y)} = ${x - y}$.`,
            `解方程组得 $x = ${x}$，$y = ${y}$，而 $${x} - ${paren(y)} = ${x - y}$。`,
          ],
          [
            [c1 - c2, `This is $${a - b}(x - y)$. Divide by $${a - b}$.`, `这是 $${a - b}(x - y)$ 的值。还要除以 $${a - b}$。`],
            [x + y, "This is $x + y$, which adding the equations gives.", "这是两个方程相加得到的 $x + y$。"],
            [y - x, "This is $y - x$, the opposite of what is asked.", "这是 $y - x$，与所求的正好相反。"],
            [
              Q.of(c1 - c2, a + b),
              `This divides by $${a + b}$. After subtracting, the coefficient is $${a - b}$.`,
              `这里除以了 $${a + b}$。相减之后系数是 $${a - b}$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "Three apples and two pears cost $\\$11$; two apples and three pears cost $\\$9$. What do one apple and one pear cost together?",
      "三个苹果和两个梨共 $11$ 美元；两个苹果和三个梨共 $9$ 美元。一个苹果加一个梨多少钱？",
    ],
    [
      "Both orders together are $5$ apples and $5$ pears for $\\$20$, so one of each costs $\\$4$. Indeed an apple costs $\\$3$ and a pear $\\$1$.",
      "两次加起来是 $5$ 个苹果和 $5$ 个梨，共 $20$ 美元，所以各一个是 $4$ 美元。事实上苹果 $3$ 美元，梨 $1$ 美元。",
    ],
    [
      "add swapped equations to find a sum, subtract them to find a difference, and use both to find a difference of squares.",
      "把系数互换的方程相加求和、相减求差，并用两者求平方差。",
    ],
  ],
);

/** largerSystemsOfEquations solves systems of three linear equations in three unknowns. */
export const largerSystemsOfEquations = topic(
  "larger-systems-of-equations",
  t("Larger Systems of Equations", "更大的方程组"),
  t(
    "Solve systems of three linear equations in three unknowns by adding equations and by elimination.",
    "通过方程相加与消元，解三元一次方程组。",
  ),
  ["elimination-with-two-transformations"],
  ["HSA.REI.C.6"],
  [
    kp(
      "adding-all-three-equations",
      t("Adding all three equations", "把三个方程相加"),
      t(
        "If each equation gives the sum of two of the three unknowns, adding all three equations counts every unknown twice. Halving gives $x + y + z$, and subtracting any one equation from that total gives the missing unknown.\n\n$$x + y = 7, \\ y + z = 9, \\ x + z = 8 \\implies x + y + z = 12 \\implies z = 5$$\n\n> **Watch out.** The sum of the three equations counts each unknown twice, so halve it. And to find $z$, subtract the equation that does not contain $z$.",
        "如果每个方程都给出三个未知数中两个的和，把三个方程相加时每个未知数都被算了两次。除以 2 得到 $x + y + z$，再减去其中一个方程，就得到剩下的那个未知数。\n\n$$x + y = 7, \\ y + z = 9, \\ x + z = 8 \\implies x + y + z = 12 \\implies z = 5$$\n\n> **注意。** 三个方程之和把每个未知数算了两次，所以要除以 $2$。要求 $z$，就减去不含 $z$ 的那个方程。",
      ),
      (rng) => {
        const x = rng.int(-5, 12);
        const y = rng.int(-5, 12);
        const z = rng.int(-5, 12);
        const ask = rng.pick(["x", "y", "z", "s"] as const);
        const value = { x, y, z, s: x + y + z }[ask];
        const name = ask === "s" ? "x + y + z" : ask;
        const s = x + y + z;
        const walk: Walk[] = [
          [
            ["Add all three equations", "三个方程相加"],
            ["Each unknown appears in two of the equations:", "每个未知数都出现在两个方程中："],
            [`2x + 2y + 2z = ${2 * s}`],
          ],
          [["Halve", "除以二"], ["Divide both sides by $2$:", "两边同除以 $2$："], [`x + y + z = ${s}`]],
        ];
        if (ask !== "s") {
          const without = { x: ["y + z", y + z], y: ["x + z", x + z], z: ["x + y", x + y] }[ask];
          walk.push([
            ["Subtract one equation", "减去一个方程"],
            [
              `Subtract the equation without $${ask}$, $${without[0]} = ${without[1]}$:`,
              `减去不含 $${ask}$ 的方程 $${without[0]} = ${without[1]}$：`,
            ],
            [`${ask} = ${s} - ${paren(without[1] as number)} = ${value}`],
          ]);
        }
        return worked(
          [
            `If $x + y = ${x + y}$, $y + z = ${y + z}$ and $x + z = ${x + z}$, what is the value of $${name}$?`,
            `若 $x + y = ${x + y}$，$y + z = ${y + z}$，$x + z = ${x + z}$，则 $${name}$ 的值是多少？`,
          ],
          value,
          walk,
          [
            `The unknowns are $x = ${x}$, $y = ${y}$ and $z = ${z}$, which give $x + y = ${x + y}$, $y + z = ${y + z}$ and $x + z = ${x + z}$.`,
            `三个未知数是 $x = ${x}$，$y = ${y}$，$z = ${z}$，它们给出 $x + y = ${x + y}$，$y + z = ${y + z}$，$x + z = ${x + z}$。`,
          ],
          [
            [
              2 * s,
              "This forgets to halve. Adding the equations counts each unknown twice.",
              "这里忘了除以 $2$。三个方程相加时每个未知数都算了两次。",
            ],
            [
              ask === "s" ? 2 * value : s,
              `This is $x + y + z$. Subtract the equation without $${ask}$ to find $${ask}$.`,
              `这是 $x + y + z$ 的值。还要减去不含 $${ask}$ 的方程才得到 $${ask}$。`,
            ],
            [
              value + 1,
              `$${value + 1}$ is one too many: the values $x = ${x}$, $y = ${y}$, $z = ${z}$ fit all three equations.`,
              `$${value + 1}$ 多了 $1$：$x = ${x}$，$y = ${y}$，$z = ${z}$ 才满足三个方程。`,
            ],
          ],
        );
      },
    ),
    kp(
      "eliminating-down-to-one-unknown",
      t("Eliminating down to one unknown", "逐步消元到一个未知数"),
      t(
        "A system of three equations in three unknowns is solved by elimination in stages. Use one equation to remove a variable from the other two, which leaves two equations in two unknowns; solve that smaller system, then substitute back to find the third variable.\n\n> **Watch out.** Remove the same variable from both pairs of equations. Removing $z$ from one pair and $y$ from the other still leaves three unknowns.",
        "三元一次方程组用分步消元来解。先用一个方程从另外两个方程中消去一个变量，得到二元一次方程组；解出这个较小的方程组，再回代求出第三个变量。\n\n> **注意。** 两组方程要消去同一个变量。一组消去 $z$、另一组消去 $y$，仍然剩下三个未知数。",
      ),
      (rng) => {
        const x = rng.int(-4, 6);
        const y = rng.int(-4, 6);
        const z = rng.int(-4, 6);
        const a = rng.int(1, 3);
        const b = rng.nonZero(-3, 3);
        const c = rng.int(1, 3);
        const d = rng.nonZero(-2, 2);
        // x + y + z = s; a x + b y - z = e1; x - y + c z ... ensure solvable by construction
        const e1 = a * x + b * y - z;
        const e2 = x + d * y + c * z;
        const s = x + y + z;
        const det = 1 * (b * c - -1 * d) - 1 * (a * c - -1 * 1) + 1 * (a * d - b * 1);
        if (det === 0) return largerSystemsOfEquations.knowledgePoints[1]!.generate(rng);
        const ask = rng.pick(["x", "y", "z"] as const);
        const value = { x, y, z }[ask];
        return worked(
          [
            `Solve the system and give the value of $${ask}$: $$\\begin{cases} x + y + z = ${s} \\\\ ${poly([a, "x"], [b, "y"], [-1, "z"])} = ${e1} \\\\ ${poly([1, "x"], [d, "y"], [c, "z"])} = ${e2} \\end{cases}$$`,
            `解方程组，求 $${ask}$ 的值：$$\\begin{cases} x + y + z = ${s} \\\\ ${poly([a, "x"], [b, "y"], [-1, "z"])} = ${e1} \\\\ ${poly([1, "x"], [d, "y"], [c, "z"])} = ${e2} \\end{cases}$$`,
          ],
          value,
          [
            [
              ["Remove z from the first pair", "第一组消元"],
              ["Add the first two equations; the $z$ terms cancel:", "前两个方程相加，含 $z$ 的项抵消："],
              [`${poly([a + 1, "x"], [b + 1, "y"])} = ${s + e1}`],
            ],
            [
              ["Remove z from the second pair", "第二组消元"],
              [`Subtract $${c}$ times the first equation from the third:`, `用第三个方程减去第一个方程的 $${c}$ 倍：`],
              [`${poly([1 - c, "x"], [d - c, "y"])} = ${e2 - c * s}`],
            ],
            [
              ["Solve the two equations", "解二元方程组"],
              ["These two equations in two unknowns give:", "这两个二元方程给出："],
              [`x = ${x}, \\quad y = ${y}`],
            ],
            [
              ["Substitute back", "回代"],
              ["Put both into the first equation:", "把两者代入第一个方程："],
              [`z = ${s} - ${paren(x)} - ${paren(y)} = ${z}`],
            ],
          ],
          [
            `In the second equation $${paren(a * x)} + ${paren(b * y)} - ${paren(z)} = ${e1}$, and in the third $${paren(x)} + ${paren(d * y)} + ${paren(c * z)} = ${e2}$.`,
            `代入第二个方程：$${paren(a * x)} + ${paren(b * y)} - ${paren(z)} = ${e1}$；代入第三个方程：$${paren(x)} + ${paren(d * y)} + ${paren(c * z)} = ${e2}$。`,
          ],
          [
            [-value, "This has the wrong sign. Recheck the signs when substituting back.", "这里符号错了。回代时请检查符号。"],
            [
              value + 1,
              `$${value + 1}$ does not fit: with $x = ${x}$, $y = ${y}$, $z = ${z}$ all three equations hold.`,
              `$${value + 1}$ 不符合：$x = ${x}$，$y = ${y}$，$z = ${z}$ 才使三个方程都成立。`,
            ],
            [
              s - value,
              `This is the sum of the other two unknowns, $${s} - ${paren(value)}$, not $${ask}$.`,
              `这是另外两个未知数之和 $${s} - ${paren(value)}$，不是 $${ask}$。`,
            ],
          ],
          { solveFor: ask },
        );
      },
    ),
  ],
  [
    [
      "Ann and Ben weigh $70$ kg together, Ben and Cal $75$ kg, and Ann and Cal $65$ kg. How much do all three weigh?",
      "安和本共重 $70$ 千克，本和卡尔共重 $75$ 千克，安和卡尔共重 $65$ 千克。三人共重多少？",
    ],
    [
      "The three totals add to $210$ kg and count each person twice, so all three weigh $105$ kg. Then Cal is $105 - 70 = 35$ kg.",
      "三个总数之和是 $210$ 千克，每人都算了两次，所以三人共重 $105$ 千克。于是卡尔重 $105 - 70 = 35$ 千克。",
    ],
    [
      "add three equations to find a total, eliminate down to one unknown, and find one unknown from pairwise sums.",
      "把三个方程相加求总和，逐步消元到一个未知数，并由两两之和求一个未知数。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Optimizing over ranges

/** optimizingSumsDifferencesProductsAndQuotients finds extreme values of combinations of two bounded quantities. */
export const optimizingSumsDifferencesProductsAndQuotients = topic(
  "optimizing-sums-differences-products-and-quotients",
  t("Optimizing Sums, Differences, Products, and Quotients", "和、差、积、商的最值"),
  t(
    "Find the greatest or least possible value of $x + y$, $x - y$, $xy$ or $\\frac{x}{y}$ when $x$ and $y$ lie in given ranges.",
    "当 $x$、$y$ 在给定范围内时，求 $x + y$、$x - y$、$xy$ 或 $\\frac{x}{y}$ 的最大值或最小值。",
  ),
  ["compound-inequalities"],
  ["HSA.CED.A.3"],
  [
    kp(
      "extremes-of-sums-and-differences",
      t("Extremes of sums and differences", "和与差的最值"),
      t(
        "A sum $x + y$ is greatest when both parts are greatest. A difference $x - y$ is greatest when $x$ is as large as possible and $y$ as small as possible, because subtracting less leaves more. Reverse each choice for the least value.\n\n$$2 \\le x \\le 5, \\ 1 \\le y \\le 3 \\implies \\max(x - y) = 5 - 1 = 4$$\n\n> **Watch out.** For a difference, the two ends go opposite ways: the greatest $x - y$ uses the greatest $x$ but the least $y$, not the greatest of both.",
        "和 $x + y$ 在两部分都最大时最大。差 $x - y$ 在 $x$ 尽量大、$y$ 尽量小时最大，因为减去的越少剩下的越多。求最小值时把每个选择反过来。\n\n$$2 \\le x \\le 5, \\ 1 \\le y \\le 3 \\implies \\max(x - y) = 5 - 1 = 4$$\n\n> **注意。** 求差时两个端点要反着取：$x - y$ 最大时用最大的 $x$ 和最小的 $y$，而不是两者都取最大。",
      ),
      (rng) => {
        const a = rng.int(-8, 4);
        const b = a + rng.int(2, 8);
        const c = rng.int(-8, 4);
        const d = c + rng.int(2, 8);
        const op = rng.pick(["+", "-"] as const);
        const big = rng.bool();
        const value = op === "+" ? (big ? b + d : a + c) : big ? b - c : a - d;
        const plus = op === "+";
        const xv = big ? b : a;
        const yv = plus === big ? d : c;
        const most = big ? ["greatest", "最大"] : ["least", "最小"];
        const yEnd = plus === big ? ["greatest", "最大"] : ["least", "最小"];
        const ends: readonly (readonly [number, number])[] = plus
          ? [[b, c], [a, d], big ? [a, c] : [b, d]]
          : [[b, d], [a, c], big ? [a, d] : [b, c]];
        const combine = (p: number, q: number) => (plus ? p + q : p - q);
        return worked(
          [
            `If $${a} \\le x \\le ${b}$ and $${c} \\le y \\le ${d}$, what is the ${big ? "greatest" : "least"} possible value of $x ${op} y$?`,
            `若 $${a} \\le x \\le ${b}$，$${c} \\le y \\le ${d}$，则 $x ${op} y$ 的${big ? "最大" : "最小"}可能值是多少？`,
          ],
          value,
          [
            [
              ["Choose x", "选取第一个变量"],
              [
                `To make $x ${op} y$ ${most[0]}, take the ${most[0]} $x$, $x = ${xv}$.`,
                `要使 $x ${op} y$ ${most[1]}，取${most[1]}的 $x$，即 $x = ${xv}$。`,
              ],
            ],
            [
              ["Choose y", "选取第二个变量"],
              [
                plus
                  ? `$y$ is added, so it goes the same way: take $y = ${yv}$, the ${yEnd[0]}.`
                  : `$y$ is subtracted, so it goes the opposite way: take $y = ${yv}$, the ${yEnd[0]}.`,
                plus ? `$y$ 是加上的，所以同向取：取${yEnd[1]}的 $y = ${yv}$。` : `$y$ 是减去的，所以反向取：取${yEnd[1]}的 $y = ${yv}$。`,
              ],
            ],
            [["Combine", "合并"], [`The ${most[0]} value is:`, `${most[1]}值是：`], [`${xv} ${op} ${paren(yv)} = ${value}`]],
          ],
          [
            plus
              ? `Every allowed pair gives $${a + c} \\le x + y \\le ${b + d}$, and $${value}$ is reached at $x = ${xv}$, $y = ${yv}$.`
              : `Every allowed pair gives $${a - d} \\le x - y \\le ${b - c}$, and $${value}$ is reached at $x = ${xv}$, $y = ${yv}$.`,
            plus
              ? `所有允许的取值都满足 $${a + c} \\le x + y \\le ${b + d}$，而 $x = ${xv}$，$y = ${yv}$ 时取到 $${value}$。`
              : `所有允许的取值都满足 $${a - d} \\le x - y \\le ${b - c}$，而 $x = ${xv}$，$y = ${yv}$ 时取到 $${value}$。`,
          ],
          ends.map(
            ([p, q]): Why => [
              combine(p, q),
              `This uses $x = ${p}$ and $y = ${q}$. The ${most[0]} value of $x ${op} y$ uses $x = ${xv}$ and $y = ${yv}$.`,
              `这里用了 $x = ${p}$ 和 $y = ${q}$。$x ${op} y$ 的${most[1]}值要用 $x = ${xv}$ 和 $y = ${yv}$。`,
            ],
          ),
        );
      },
    ),
    kp(
      "extremes-of-products-and-quotients",
      t("Extremes of products and quotients", "积与商的最值"),
      t(
        "For a product $xy$ the signs matter: when a range includes negative numbers, two large negatives can give a large positive product. The extreme value always occurs at endpoints of the ranges, so compute the product at all four pairs of endpoints and pick the greatest or least. For a positive quotient $\\frac{x}{y}$, make $x$ large and $y$ small to make it large.\n\n> **Watch out.** The product of the two greatest ends is not always the greatest. With $-6 \\le x \\le 2$ and $-5 \\le y \\le 1$, $(-6)(-5) = 30$ beats $2 \\times 1 = 2$.",
        "求积 $xy$ 时要注意符号：如果范围中有负数，两个绝对值大的负数相乘可能得到很大的正数。最值总在范围的端点处取得，所以计算四组端点的积，再从中选最大或最小的。对于正的商 $\\frac{x}{y}$，要使它最大，就让 $x$ 尽量大、$y$ 尽量小。\n\n> **注意。** 两个最大端点的积不一定最大。若 $-6 \\le x \\le 2$，$-5 \\le y \\le 1$，则 $(-6)(-5) = 30$ 比 $2 \\times 1 = 2$ 大。",
      ),
      (rng) => {
        const a = rng.int(-6, 2);
        const b = a + rng.int(2, 7);
        const c = rng.int(-6, 2);
        const d = c + rng.int(2, 7);
        const big = rng.bool();
        const corners = [a * c, a * d, b * c, b * d];
        const value = big ? Math.max(...corners) : Math.min(...corners);
        const other = big ? Math.min(...corners) : Math.max(...corners);
        const pairs: readonly (readonly [number, number])[] = [
          [a, c],
          [a, d],
          [b, c],
          [b, d],
        ];
        const [px, py] = pairs.find(([p, q]) => p * q === value)!;
        const why = (v: number): Why => {
          if (v === other)
            return [
              v,
              `This is the ${big ? "least" : "greatest"} of the four products, not the ${big ? "greatest" : "least"}.`,
              `这是四个积中${big ? "最小" : "最大"}的，不是${big ? "最大" : "最小"}的。`,
            ];
          const [p, q] = pairs.find(([p, q]) => p * q === v) ?? [b, d];
          return [
            v,
            `This is the product at $x = ${p}$, $y = ${q}$, but $x = ${px}$, $y = ${py}$ gives a ${big ? "greater" : "smaller"} one.`,
            `这是 $x = ${p}$，$y = ${q}$ 时的积，但 $x = ${px}$，$y = ${py}$ 时的积更${big ? "大" : "小"}。`,
          ];
        };
        return worked(
          [
            `If $${a} \\le x \\le ${b}$ and $${c} \\le y \\le ${d}$, what is the ${big ? "greatest" : "least"} possible value of $xy$?`,
            `若 $${a} \\le x \\le ${b}$，$${c} \\le y \\le ${d}$，则 $xy$ 的${big ? "最大" : "最小"}可能值是多少？`,
          ],
          value,
          [
            [
              ["Multiply the endpoints", "端点相乘"],
              ["The extreme value occurs at a pair of endpoints. The four products are:", "最值在一对端点处取得。四个积是："],
              pairs.map(([p, q]) => `${paren(p)} \\times ${paren(q)} = ${p * q}`),
            ],
            [
              ["Pick the extreme", "选出最值"],
              [
                `The ${big ? "greatest" : "least"} of them is $${value}$, at $x = ${px}$, $y = ${py}$.`,
                `其中${big ? "最大" : "最小"}的是 $${value}$，在 $x = ${px}$，$y = ${py}$ 处。`,
              ],
            ],
          ],
          [
            `For a fixed $y$, $xy$ changes steadily as $x$ moves, so it is most extreme at an end of the range, and the same holds for $y$. So every allowed product lies between $${Math.min(...corners)}$ and $${Math.max(...corners)}$.`,
            `$y$ 固定时，$xy$ 随 $x$ 均匀变化，所以在范围的端点处最极端；$y$ 也一样。所以所有允许的积都在 $${Math.min(...corners)}$ 和 $${Math.max(...corners)}$ 之间。`,
          ],
          [b * d, a * c, other, a * d].map(why),
        );
      },
    ),
  ],
  [
    [
      "A shop buys boxes for between $\\$2$ and $\\$5$ each and sells them for between $\\$6$ and $\\$9$. What is the most it can make on one box?",
      "一家店每个盒子的进价在 $2$ 到 $5$ 美元之间，售价在 $6$ 到 $9$ 美元之间。一个盒子最多能赚多少？",
    ],
    [
      "The profit is the price minus the cost, so sell high and buy low: $9 - 2 = 7$ dollars. Buying at $\\$5$ would leave only $9 - 5 = 4$.",
      "利润是售价减进价，所以高价卖、低价买：$9 - 2 = 7$ 美元。若进价是 $5$ 美元，只剩 $9 - 5 = 4$ 美元。",
    ],
    [
      "find the extremes of sums and differences, of products and quotients, and of expressions with a square.",
      "求和与差、积与商以及含平方的表达式的最值。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Linear functions in tables

/** Table is a table of values of a linear function f(x) = mx + c. */
interface Table {
  readonly xs: number[];
  readonly m: Q;
  readonly c: Q;
}

/** linearTable draws a linear function with integer values at evenly spaced x-values. */
function linearTable(rng: Rng, rows = 4): Table {
  const step = rng.pick([1, 1, 2, 3, 5]);
  const x0 = rng.int(-3, 4);
  const xs = Array.from({ length: rows }, (_, i) => x0 + i * step);
  const m = Q.of(rng.nonZero(-6, 6) * rng.pick([1, 1, step]), step);
  const fx0 = rng.int(-12, 15);
  const c = Q.of(fx0).sub(m.mul(Q.of(x0)));
  return { xs, m, c };
}

const at = (tb: Table, x: number) => tb.m.mul(Q.of(x)).add(tb.c);

/** tableLatex writes a two-row table of x and f(x); cells may be replaced. */
function tableLatex(tb: Table, name = "f", cells?: (string | undefined)[]): string {
  const ys = tb.xs.map((x, i) => cells?.[i] ?? at(tb, x).toLatex());
  return `\\begin{array}{c|${"c".repeat(tb.xs.length)}} x & ${tb.xs.join(" & ")} \\\\ \\hline ${name}(x) & ${ys.join(" & ")} \\end{array}`;
}

/** linearFunctionsInTabularForm reads values and rates of change of a linear function from a table. */
export const linearFunctionsInTabularForm = topic(
  "linear-functions-in-tabular-form",
  t("Linear Functions in Tabular Form", "表格形式的一次函数"),
  t(
    "Find the rate of change of a linear function given by a table, and use it to find values outside the table.",
    "由表格给出的一次函数，求它的变化率，并用它求表格之外的函数值。",
  ),
  ["constructing-linear-functions"],
  ["8.F.B.4", "HSF.LE.A.2"],
  [
    kp(
      "rate-of-change-from-a-table",
      t("The rate of change from a table", "由表格求变化率"),
      t(
        "In a table of a linear function, equal steps in $x$ always give equal steps in $f(x)$. The rate of change, or slope, is the change in $f(x)$ divided by the change in $x$ between any two columns; be careful to divide by the step in $x$ when it is not $1$.\n\n> **Watch out.** When $x$ goes up by $2$ from column to column, the change between columns is twice the slope. Divide by the step in $x$.",
        "在一次函数的表格中，$x$ 每变化相同的量，$f(x)$ 也变化相同的量。变化率（斜率）就是任意两列之间 $f(x)$ 的变化量除以 $x$ 的变化量；当 $x$ 的步长不是 $1$ 时，一定要除以这个步长。\n\n> **注意。** 当 $x$ 每列增加 $2$ 时，相邻两列的变化量是斜率的两倍。要除以 $x$ 的步长。",
      ),
      (rng) => {
        const tb = linearTable(rng);
        const step = tb.xs[1]! - tb.xs[0]!;
        const dy = tb.m.mul(Q.of(step));
        const [x0, x1, , x3] = tb.xs as [number, number, number, number];
        const total = at(tb, x3).sub(at(tb, x0));
        return worked(
          [
            `The table shows some values of the linear function $f$. What is the slope of the graph of $f$? $$${tableLatex(tb)}$$`,
            `下表给出一次函数 $f$ 的一些值。$f$ 的图像的斜率是多少？$$${tableLatex(tb)}$$`,
          ],
          tb.m,
          [
            [
              ["Read two columns", "读出两列"],
              [
                `From $x = ${x0}$ to $x = ${x1}$, $x$ increases by $${step}$ and $f(x)$ changes by $${dy.toLatex()}$.`,
                `从 $x = ${x0}$ 到 $x = ${x1}$，$x$ 增加 $${step}$，$f(x)$ 变化 $${dy.toLatex()}$。`,
              ],
            ],
            [
              ["Divide", "相除"],
              ["The slope is the change in $f(x)$ over the change in $x$:", "斜率是 $f(x)$ 的变化量除以 $x$ 的变化量："],
              [`\\frac{${dy.toLatex()}}{${step}} = ${tb.m.toLatex()}`],
            ],
          ],
          [
            `From the first column to the last, $f(x)$ changes by $${total.toLatex()}$ while $x$ increases by $${x3 - x0}$, and $${total.toLatex()} \\div ${x3 - x0} = ${tb.m.toLatex()}$.`,
            `从第一列到最后一列，$x$ 增加 $${x3 - x0}$，$f(x)$ 变化 $${total.toLatex()}$，而 $${total.toLatex()} \\div ${x3 - x0} = ${tb.m.toLatex()}$。`,
          ],
          [
            [
              dy,
              `This is the change between columns. Divide it by the step in $x$, $${step}$.`,
              `这是相邻两列的变化量。还要除以 $x$ 的步长 $${step}$。`,
            ],
            [
              tb.m.neg(),
              "This has the wrong sign. Subtract the outputs in the same order as the inputs.",
              "这里符号错了。输出相减的顺序要和输入一致。",
            ],
            [
              Q.of(step).div(dy.isZero() ? Q.one : dy),
              "This divides the change in $x$ by the change in $f(x)$, upside down.",
              "这里用 $x$ 的变化量除以 $f(x)$ 的变化量，颠倒了。",
            ],
            [at(tb, x0), "This is a value of $f$ from the table, not a rate of change.", "这是表中 $f$ 的一个值，不是变化率。"],
          ],
        );
      },
    ),
    kp(
      "values-beyond-the-table",
      t("Values beyond the table", "求表格之外的值"),
      t(
        "To find $f$ at an $x$-value that is not in the table, start from a known column and move along at the constant rate: $f(x_1) = f(x_0) + m(x_1 - x_0)$, where $m$ is the slope found from the table.\n\n> **Watch out.** Multiply the slope by how far $x$ moves. Adding the distance itself, or adding the slope just once, is not enough.",
        "要求表格中没有的 $x$ 值处的函数值，从已知的一列出发，按不变的变化率移动：$f(x_1) = f(x_0) + m(x_1 - x_0)$，其中 $m$ 是由表格求出的斜率。\n\n> **注意。** 要用斜率乘以 $x$ 移动的距离。只加上距离本身，或只加一次斜率，都不对。",
      ),
      (rng) => {
        const tb = linearTable(rng, 3);
        const last = tb.xs.at(-1)!;
        const target = last + rng.int(2, 9);
        const value = at(tb, target);
        const step = tb.xs[1]! - tb.xs[0]!;
        const dy = tb.m.mul(Q.of(step));
        const fl = at(tb, last);
        return worked(
          [
            `The table shows some values of the linear function $f$. What is $f(${target})$? $$${tableLatex(tb)}$$`,
            `下表给出一次函数 $f$ 的一些值。$f(${target})$ 是多少？$$${tableLatex(tb)}$$`,
          ],
          value,
          [
            [
              ["Find the slope", "求斜率"],
              [
                `Between neighbouring columns $x$ goes up by $${step}$ and $f(x)$ by $${dy.toLatex()}$:`,
                `相邻两列之间 $x$ 增加 $${step}$，$f(x)$ 变化 $${dy.toLatex()}$：`,
              ],
              [`m = \\frac{${dy.toLatex()}}{${step}} = ${tb.m.toLatex()}`],
            ],
            [
              ["Move along from the last column", "从最后一列向后推"],
              [
                `From $x = ${last}$ to $x = ${target}$ is $${target - last}$ units, so:`,
                `从 $x = ${last}$ 到 $x = ${target}$ 是 $${target - last}$ 个单位，所以：`,
              ],
              [`f(${target}) = ${fl.toLatex()} + ${paren(tb.m)} \\times ${target - last} = ${value.toLatex()}`],
            ],
          ],
          [
            `The table fits $f(x) = ${poly([tb.m, "x"], [tb.c, ""])}$, and $${paren(tb.m)} \\times ${target}${tb.c.isZero() ? "" : ` + ${paren(tb.c)}`} = ${value.toLatex()}$.`,
            `表格符合 $f(x) = ${poly([tb.m, "x"], [tb.c, ""])}$，而 $${paren(tb.m)} \\times ${target}${tb.c.isZero() ? "" : ` + ${paren(tb.c)}`} = ${value.toLatex()}$。`,
          ],
          [
            [
              fl.add(Q.of(target - last)),
              `This adds the distance $${target - last}$ itself. Multiply it by the slope $${tb.m.toLatex()}$.`,
              `这里加上的是距离 $${target - last}$ 本身。要乘以斜率 $${tb.m.toLatex()}$。`,
            ],
            [fl.add(tb.m), `This moves only one unit past $x = ${last}$.`, `这里只从 $x = ${last}$ 向后移动了一个单位。`],
            [value.add(tb.m), `This moves one unit too far, to $x = ${target + 1}$.`, `这里多移动了一个单位，到了 $x = ${target + 1}$。`],
            [
              tb.m.mul(Q.of(target)),
              `This is $${tb.m.toLatex()} \\times ${target}$ alone. It leaves out the intercept $${tb.c.toLatex()}$.`,
              `这只是 $${tb.m.toLatex()} \\times ${target}$，漏掉了截距 $${tb.c.toLatex()}$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A taxi meter reads $\\$7$ after $2$ km, $\\$11$ after $4$ km and $\\$15$ after $6$ km. How much does each kilometre cost, and what will $10$ km cost?",
      "出租车计价器在 $2$ 千米时显示 $7$ 美元，$4$ 千米时 $11$ 美元，$6$ 千米时 $15$ 美元。每千米多少钱？$10$ 千米要多少钱？",
    ],
    [
      "Every $2$ km adds $\\$4$, so each kilometre costs $\\$2$. From $6$ km, $4$ more km add $\\$8$, so $10$ km cost $\\$23$; and $3 + 2 \\times 10 = 23$ too.",
      "每 $2$ 千米增加 $4$ 美元，所以每千米 $2$ 美元。从 $6$ 千米再走 $4$ 千米多 $8$ 美元，所以 $10$ 千米要 $23$ 美元；而 $3 + 2 \\times 10 = 23$，也一样。",
    ],
    [
      "find the rate of change from a table, find values beyond the table, and find the intercept from a table.",
      "由表格求变化率，求表格之外的值，并由表格求截距。",
    ],
  ],
);

/** analyzingLinearFunctionsInTabularForm finds the intercept, missing entries and equation of a linear function from a table. */
export const analyzingLinearFunctionsInTabularForm = topic(
  "analyzing-linear-functions-in-tabular-form",
  t("Analyzing Linear Functions in Tabular Form", "分析表格形式的一次函数"),
  t(
    "Find the equation, the $y$-intercept and missing entries of a linear function given by a table.",
    "由表格给出的一次函数，求它的解析式、$y$ 轴截距以及表中缺失的值。",
  ),
  ["linear-functions-in-tabular-form"],
  ["8.F.B.4"],
  [
    kp(
      "equation-from-a-table",
      t("The equation from a table", "由表格求解析式"),
      t(
        "To write $f(x) = mx + b$ from a table, find the slope $m$ from two columns, then find $b$ by substituting one column: $b = f(x_0) - m x_0$. The value $b$ is $f(0)$, the $y$-intercept, even when $x = 0$ is not in the table.\n\n> **Watch out.** The first entry of the table is $f$ at the first $x$, not at $0$. It is the intercept only when that column has $x = 0$.",
        "要由表格写出 $f(x) = mx + b$，先由两列求斜率 $m$，再代入一列求 $b$：$b = f(x_0) - m x_0$。即使表中没有 $x = 0$，$b$ 也是 $f(0)$，即 $y$ 轴截距。\n\n> **注意。** 表中第一个值是 $f$ 在第一个 $x$ 处的值，不是在 $0$ 处的值。只有那一列 $x = 0$ 时它才是截距。",
      ),
      (rng) => {
        const tb = linearTable(rng);
        if (tb.xs.includes(0)) return analyzingLinearFunctionsInTabularForm.knowledgePoints[0]!.generate(rng);
        const answer = poly([tb.m, "x"], [tb.c, ""]);
        const y0 = at(tb, tb.xs[0]!);
        const [x0, x1] = tb.xs as [number, number];
        const dy = at(tb, x1).sub(y0);
        return expressed(
          [
            `The table shows some values of the linear function $f$. Write $f(x)$. $$${tableLatex(tb)}$$`,
            `下表给出一次函数 $f$ 的一些值。写出 $f(x)$。$$${tableLatex(tb)}$$`,
          ],
          answer,
          [
            [
              ["Find the slope", "求斜率"],
              [`From $x = ${x0}$ to $x = ${x1}$:`, `从 $x = ${x0}$ 到 $x = ${x1}$：`],
              [`m = \\frac{${dy.toLatex()}}{${x1 - x0}} = ${tb.m.toLatex()}`],
            ],
            [
              ["Find the intercept", "求截距"],
              [`Substitute the column $x = ${x0}$ into $f(x) = mx + b$:`, `把 $x = ${x0}$ 这一列代入 $f(x) = mx + b$：`],
              [`b = ${y0.toLatex()} - ${paren(tb.m)} \\times ${paren(x0)} = ${tb.c.toLatex()}`],
            ],
            [["Write the function", "写出函数"], ["Put the slope and intercept together:", "把斜率和截距合起来："], [`f(x) = ${answer}`]],
          ],
          [
            `At $x = ${x1}$: $${paren(tb.m)} \\times ${paren(x1)} + ${paren(tb.c)} = ${at(tb, x1).toLatex()}$, as in the table.`,
            `当 $x = ${x1}$ 时：$${paren(tb.m)} \\times ${paren(x1)} + ${paren(tb.c)} = ${at(tb, x1).toLatex()}$，与表中一致。`,
          ],
          [
            [
              poly([tb.m, "x"], [y0, ""]),
              `This uses $f(${x0}) = ${y0.toLatex()}$ as the intercept. The intercept is $f(0)$.`,
              `这里把 $f(${x0}) = ${y0.toLatex()}$ 当成了截距。截距是 $f(0)$。`,
            ],
            [poly([tb.m.neg(), "x"], [tb.c, ""]), "This has the wrong sign for the slope.", "这里斜率的符号错了。"],
            [poly([tb.m, "x"], [tb.c.neg(), ""]), "This has the wrong sign for the intercept.", "这里截距的符号错了。"],
          ],
          { prefix: "f(x) =" },
        );
      },
    ),
    kp(
      "missing-entries",
      t("Missing entries", "表中缺失的值"),
      t(
        "A gap in a table of a linear function can be filled from the constant rate of change. Find the slope from two complete columns, then step from a known column to the missing one: the change in $f(x)$ is the slope times the change in $x$.\n\n> **Watch out.** Step by the change between columns, which is the slope times the step in $x$. It is the slope itself only when $x$ goes up by $1$.",
        "一次函数表格中的空缺可以由不变的变化率补上。先用两列完整的数据求斜率，再从已知的一列走到缺失的一列：$f(x)$ 的变化量等于斜率乘以 $x$ 的变化量。\n\n> **注意。** 要按相邻两列的变化量推算，它等于斜率乘以 $x$ 的步长。只有 $x$ 每列增加 $1$ 时它才等于斜率本身。",
      ),
      (rng) => {
        const tb = linearTable(rng, 4);
        const hole = rng.int(1, 3);
        const cells: (string | undefined)[] = tb.xs.map(() => undefined);
        cells[hole] = "k";
        const value = at(tb, tb.xs[hole]!);
        const step = tb.xs[1]! - tb.xs[0]!;
        const per = tb.m.mul(Q.of(step));
        const far = hole === 3 ? 2 : 3;
        const f0 = at(tb, tb.xs[0]!);
        const ff = at(tb, tb.xs[far]!);
        const next = hole === 3 ? 2 : hole + 1;
        return worked(
          [
            `The table shows some values of the linear function $f$. What is the value of $k$? $$${tableLatex(tb, "f", cells)}$$`,
            `下表给出一次函数 $f$ 的一些值。$k$ 的值是多少？$$${tableLatex(tb, "f", cells)}$$`,
          ],
          value,
          [
            [
              ["Find the change per column", "求每列的变化量"],
              [
                `From $x = ${tb.xs[0]}$ to $x = ${tb.xs[far]}$ is $${far}$ columns, so each column adds:`,
                `从 $x = ${tb.xs[0]}$ 到 $x = ${tb.xs[far]}$ 隔了 $${far}$ 列，所以每列增加：`,
              ],
              [`\\frac{${ff.toLatex()} - ${paren(f0)}}{${far}} = ${per.toLatex()}`],
            ],
            [
              ["Step to the gap", "推到空缺处"],
              [
                `The gap is $${hole}$ ${hole === 1 ? "column" : "columns"} after $x = ${tb.xs[0]}$:`,
                `空缺在 $x = ${tb.xs[0]}$ 之后第 $${hole}$ 列：`,
              ],
              [`k = ${f0.toLatex()} + ${hole} \\times ${paren(per)} = ${value.toLatex()}`],
            ],
          ],
          [
            hole === 3
              ? `Going back one column from $k$: $${value.toLatex()} - ${paren(per)} = ${at(tb, tb.xs[2]!).toLatex()}$, the entry at $x = ${tb.xs[2]}$.`
              : `One more column after $k$: $${value.toLatex()} + ${paren(per)} = ${at(tb, tb.xs[next]!).toLatex()}$, the entry at $x = ${tb.xs[next]}$.`,
            hole === 3
              ? `从 $k$ 往回一列：$${value.toLatex()} - ${paren(per)} = ${at(tb, tb.xs[2]!).toLatex()}$，正是 $x = ${tb.xs[2]}$ 处的值。`
              : `从 $k$ 再往后一列：$${value.toLatex()} + ${paren(per)} = ${at(tb, tb.xs[next]!).toLatex()}$，正是 $x = ${tb.xs[next]}$ 处的值。`,
          ],
          [
            [
              value.add(tb.m),
              `This is $f(${tb.xs[hole]! + 1})$, one unit of $x$ past the gap.`,
              `这是 $f(${tb.xs[hole]! + 1})$，比空缺处多了一个单位。`,
            ],
            [
              value.sub(per).add(tb.m),
              `This steps one unit of $x$ from the column before the gap, but the columns are $${step}$ apart.`,
              `这里从空缺前一列只移动了一个单位，但相邻两列相隔 $${step}$。`,
            ],
            [
              f0.add(tb.m.mul(Q.of(hole))),
              `This adds the slope once per column, but each column moves $x$ by $${step}$, so it adds $${per.toLatex()}$.`,
              `这里每列只加了一次斜率，但每列 $x$ 增加 $${step}$，所以应加 $${per.toLatex()}$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A candle is $18$ cm tall after $1$ hour, $15$ cm after $2$ hours and $12$ cm after $3$ hours. How tall was it when it was lit?",
      "一支蜡烛点燃 $1$ 小时后高 $18$ 厘米，$2$ 小时后 $15$ 厘米，$3$ 小时后 $12$ 厘米。点燃时它有多高？",
    ],
    [
      "It loses $3$ cm an hour, so one hour before the first reading it was $18 + 3 = 21$ cm. The rule $h = 21 - 3t$ gives $21 - 9 = 12$ at $t = 3$.",
      "它每小时缩短 $3$ 厘米，所以第一次读数前一小时它高 $18 + 3 = 21$ 厘米。规则 $h = 21 - 3t$ 在 $t = 3$ 时给出 $21 - 9 = 12$。",
    ],
    [
      "write the equation from a table, fill in missing entries, and find the input for a given output.",
      "由表格写出解析式，补上表中缺失的值，并求给定输出对应的输入。",
    ],
  ],
);

/** transformationsOfLinearFunctionsInTabularForm evaluates transformations of a function given by a table. */
export const transformationsOfLinearFunctionsInTabularForm = topic(
  "transformations-of-linear-functions-in-tabular-form",
  t("Transformations of Linear Functions in Tabular Form", "表格形式一次函数的变换"),
  t(
    "Evaluate functions such as $f(x) + k$, $kf(x)$ and $f(x - h)$ when $f$ is given by a table.",
    "当 $f$ 由表格给出时，求 $f(x) + k$、$kf(x)$、$f(x - h)$ 等函数的值。",
  ),
  ["linear-functions-in-tabular-form", "horizontal-translations-of-functions"],
  ["HSF.BF.B.3"],
  [
    kp(
      "vertical-changes-from-a-table",
      t("Vertical shifts and stretches from a table", "由表格求竖直平移与伸缩"),
      t(
        "For $g(x) = f(x) + k$ or $g(x) = a f(x)$, look up $f$ at the same $x$ first, then add $k$ or multiply by $a$. These change the outputs only, so the $x$-row of the table stays the same.\n\n> **Watch out.** $f(x) + 3$ is not $f(x + 3)$. Look up $f$ at the same $x$ first, then change the output.",
        "对于 $g(x) = f(x) + k$ 或 $g(x) = a f(x)$，先在表中查出同一个 $x$ 处的 $f$ 值，再加上 $k$ 或乘以 $a$。这些变换只改变输出，表中 $x$ 那一行不变。\n\n> **注意。** $f(x) + 3$ 不是 $f(x + 3)$。先查出同一个 $x$ 处的 $f$ 值，再改变输出。",
      ),
      (rng) => {
        const tb = linearTable(rng);
        const i = rng.int(0, 3);
        const x = tb.xs[i]!;
        const fx = at(tb, x);
        const kind = rng.pick(["shift", "stretch"] as const);
        const k = rng.nonZero(-8, 8);
        const g = kind === "shift" ? `${poly([1, "f(x)"], [k, ""])}` : `${k}f(x)`;
        const value = kind === "shift" ? fx.add(Q.of(k)) : fx.mul(Q.of(k));
        const shift = kind === "shift";
        const rule = poly([tb.m, "x"], [tb.c, ""]);
        return worked(
          [
            `The table shows some values of the linear function $f$, and $g(x) = ${g}$. What is $g(${x})$? $$${tableLatex(tb)}$$`,
            `下表给出一次函数 $f$ 的一些值，且 $g(x) = ${g}$。$g(${x})$ 是多少？$$${tableLatex(tb)}$$`,
          ],
          value,
          [
            [
              ["Read the table", "查表"],
              [`At the same input, the table gives $f(${x}) = ${fx.toLatex()}$.`, `在同一个输入处，表中 $f(${x}) = ${fx.toLatex()}$。`],
            ],
            [
              [shift ? "Add to the output" : "Multiply the output", shift ? "输出加上常数" : "输出乘以常数"],
              [shift ? `Add $${k}$:` : `Multiply by $${k}$:`, shift ? `加上 $${k}$：` : `乘以 $${k}$：`],
              [`g(${x}) = ${shift ? `${fx.toLatex()} + ${paren(k)}` : `${k} \\times ${paren(fx)}`} = ${value.toLatex()}`],
            ],
          ],
          [
            `The table fits $f(x) = ${rule}$, so $g(x) = ${shift ? `${rule}${signed(k)}` : `${k}(${rule})`}$, which is $${value.toLatex()}$ at $x = ${x}$.`,
            `表格符合 $f(x) = ${rule}$，所以 $g(x) = ${shift ? `${rule}${signed(k)}` : `${k}(${rule})`}$，在 $x = ${x}$ 处等于 $${value.toLatex()}$。`,
          ],
          shift
            ? [
                [
                  at(tb, x + k),
                  `This is $f(${x + k})$: it adds $${k}$ to the input instead of the output.`,
                  `这是 $f(${x + k})$：$${k}$ 加到了输入上，而不是输出上。`,
                ],
                [fx, `This is $f(${x})$ alone. Add $${k}$ to it.`, `这只是 $f(${x})$ 的值。还要加上 $${k}$。`],
                [fx.sub(Q.of(k)), `This subtracts $${k}$ instead of adding it.`, `这里减去了 $${k}$，应该加上。`],
              ]
            : [
                [
                  at(tb, k * x),
                  `This is $f(${k * x})$: it multiplies the input instead of the output.`,
                  `这是 $f(${k * x})$：乘的是输入，而不是输出。`,
                ],
                [fx, `This is $f(${x})$ alone. Multiply it by $${k}$.`, `这只是 $f(${x})$ 的值。还要乘以 $${k}$。`],
                [fx.add(Q.of(k)), `This adds $${k}$ instead of multiplying by it.`, `这里加上了 $${k}$，应该乘以 $${k}$。`],
              ],
        );
      },
    ),
    kp(
      "horizontal-shifts-from-a-table",
      t("Horizontal shifts from a table", "由表格求水平平移"),
      t(
        "For $g(x) = f(x - h)$, the input is changed before $f$ is applied. To find $g(a)$, compute $a - h$ first and look up $f$ there. The graph of $g$ is the graph of $f$ moved $h$ units to the right, so the table of $g$ is the table of $f$ with every $x$ increased by $h$.\n\n> **Watch out.** Subtract $h$ from the input before using the table: $f(x - 2)$ at $x = 5$ is read at $3$, not at $7$.",
        "对于 $g(x) = f(x - h)$，先改变输入，再代入 $f$。要求 $g(a)$，先算出 $a - h$，再在表中查 $f$ 在那里的值。$g$ 的图像是 $f$ 的图像向右平移 $h$ 个单位，所以 $g$ 的表格就是把 $f$ 的表格中每个 $x$ 都加上 $h$。\n\n> **注意。** 查表之前先把输入减去 $h$：$f(x - 2)$ 在 $x = 5$ 处要在 $3$ 处查，不是在 $7$ 处。",
      ),
      (rng) => {
        const tb = linearTable(rng);
        const i = rng.int(0, 3);
        const h = rng.nonZero(-6, 6);
        const x = tb.xs[i]! + h;
        const value = at(tb, tb.xs[i]!);
        const u = tb.xs[i]!;
        return worked(
          [
            `The table shows some values of the linear function $f$, and $g(x) = f(${linear(1, -h)})$. What is $g(${x})$? $$${tableLatex(tb)}$$`,
            `下表给出一次函数 $f$ 的一些值，且 $g(x) = f(${linear(1, -h)})$。$g(${x})$ 是多少？$$${tableLatex(tb)}$$`,
          ],
          value,
          [
            [
              ["Change the input", "先改变输入"],
              ["Work out the input of $f$ first:", "先算出 $f$ 的输入："],
              [`g(${x}) = f(${x}${signed(-h)}) = f(${u})`],
            ],
            [
              ["Read the table", "查表"],
              [`The table gives $f(${u}) = ${value.toLatex()}$.`, `表中 $f(${u}) = ${value.toLatex()}$。`],
            ],
          ],
          [
            `The graph of $g$ is the graph of $f$ moved $${Math.abs(h)}$ ${units(h)} ${h > 0 ? "right" : "left"}, so the point $(${u}, ${value.toLatex()})$ moves to $(${x}, ${value.toLatex()})$.`,
            `$g$ 的图象是 $f$ 的图象向${h > 0 ? "右" : "左"}平移 $${Math.abs(h)}$ 个单位，所以点 $(${u}, ${value.toLatex()})$ 移到 $(${x}, ${value.toLatex()})$。`,
          ],
          [
            [
              at(tb, x + h),
              `This is $f(${x + h})$: it adds $${h}$ to the input instead of subtracting it.`,
              `这是 $f(${x + h})$：输入加上了 $${h}$，应该减去。`,
            ],
            [at(tb, x), `This is $f(${x})$. The input must be shifted first, to $${u}$.`, `这是 $f(${x})$。输入要先平移到 $${u}$。`],
            [
              value.sub(Q.of(h)),
              `This subtracts $${h}$ from the output. The shift is in the input.`,
              `这里从输出减去了 $${h}$。平移作用在输入上。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A table lists a thermostat's set temperature $f(x)$ for each hour $x$. On holidays the setting is $g(x) = f(x) + 2$. Is $g(5)$ read at hour $7$ or at hour $5$?",
      "一张表列出恒温器在第 $x$ 小时的设定温度 $f(x)$。假日的设定是 $g(x) = f(x) + 2$。$g(5)$ 要在第 $7$ 小时还是第 $5$ 小时查？",
    ],
    [
      "At hour $5$: $g(5) = f(5) + 2$, so the $+ 2$ raises the output. Only a change inside, as in $f(x + 2)$, moves the hour that is read.",
      "在第 $5$ 小时：$g(5) = f(5) + 2$，$+ 2$ 提高的是输出。只有括号里的变化，如 $f(x + 2)$，才改变所查的小时。",
    ],
    [
      "find vertical shifts and stretches from a table, horizontal shifts from a table, and reflections from a table.",
      "由表格求竖直平移与伸缩、水平平移以及反射。",
    ],
  ],
);

/** linearFunctionsInTabularFormContainingUnknownParameters finds unknown entries and coefficients of linear functions from tables. */
export const linearFunctionsInTabularFormContainingUnknownParameters = topic(
  "linear-functions-in-tabular-form-containing-unknown-parameters",
  t("Linear Functions in Tabular Form Containing Unknown Parameters", "含未知参数的表格形式一次函数"),
  t(
    "Use the constant rate of change of a linear function to find unknown parameters in its table or its equation.",
    "利用一次函数变化率不变的性质，求表格或解析式中的未知参数。",
  ),
  ["analyzing-linear-functions-in-tabular-form"],
  ["8.F.B.4"],
  [
    kp(
      "unknown-x-value",
      t("An unknown input in a table", "表中未知的自变量"),
      t(
        "If a table of a linear function has an unknown $x$-value, find the equation from the complete columns, then set it equal to the given output and solve. Equivalently, the change in output divided by the slope tells how far $x$ must move.\n\n> **Watch out.** The output in the column is not $k$; $k$ is the input. Divide the change in output by the slope to see how far $x$ moves.",
        "如果一次函数表格中某个 $x$ 值未知，先由完整的列求出解析式，再令它等于给定的输出并解方程。也可以用输出的变化量除以斜率，得到 $x$ 需要移动多远。\n\n> **注意。** 那一列的输出不是 $k$，$k$ 是输入。用输出的变化量除以斜率，才知道 $x$ 移动了多远。",
      ),
      (rng) => {
        const tb = linearTable(rng, 3);
        if (tb.m.isZero()) return linearFunctionsInTabularFormContainingUnknownParameters.knowledgePoints[0]!.generate(rng);
        const xk = tb.xs.at(-1)! + rng.int(1, 6);
        const yk = at(tb, xk);
        const latex = `\\begin{array}{c|cccc} x & ${tb.xs.join(" & ")} & k \\\\ \\hline f(x) & ${tb.xs.map((x) => at(tb, x).toLatex()).join(" & ")} & ${yk.toLatex()} \\end{array}`;
        const last = tb.xs.at(-1)!;
        const fl = at(tb, last);
        const step = tb.xs[1]! - tb.xs[0]!;
        const dy = tb.m.mul(Q.of(step));
        const rise = yk.sub(fl);
        return worked(
          [
            `The table shows some values of the linear function $f$. What is the value of $k$? $$${latex}$$`,
            `下表给出一次函数 $f$ 的一些值。$k$ 的值是多少？$$${latex}$$`,
          ],
          xk,
          [
            [
              ["Find the slope", "求斜率"],
              [
                `Between the first two columns $x$ goes up by $${step}$ and $f(x)$ changes by $${dy.toLatex()}$:`,
                `前两列之间 $x$ 增加 $${step}$，$f(x)$ 变化 $${dy.toLatex()}$：`,
              ],
              [`m = \\frac{${dy.toLatex()}}{${step}} = ${tb.m.toLatex()}`],
            ],
            [
              ["Compare the outputs", "比较输出"],
              [`From $x = ${last}$ to $x = k$, the output changes by:`, `从 $x = ${last}$ 到 $x = k$，输出变化：`],
              [`${yk.toLatex()} - ${paren(fl)} = ${rise.toLatex()}`],
            ],
            [
              ["Divide by the slope", "除以斜率"],
              ["That change is the slope times the move in $x$:", "这个变化量等于斜率乘以 $x$ 的移动量："],
              [`k - ${paren(last)} = ${paren(rise)} \\div ${paren(tb.m)} = ${xk - last}`, `k = ${last} + ${xk - last} = ${xk}`],
            ],
          ],
          [
            `The table fits $f(x) = ${poly([tb.m, "x"], [tb.c, ""])}$, and $f(${xk}) = ${yk.toLatex()}$.`,
            `表格符合 $f(x) = ${poly([tb.m, "x"], [tb.c, ""])}$，而 $f(${xk}) = ${yk.toLatex()}$。`,
          ],
          [
            [yk, "This is the output in that column. $k$ is the input.", "这是那一列的输出。$k$ 是输入。"],
            [
              last + 1,
              `This takes $k$ as the next whole number after $${last}$. The output shows how far $x$ moves.`,
              `这里把 $k$ 当成 $${last}$ 后面的下一个整数。输出说明了 $x$ 移动了多远。`,
            ],
            [
              Q.of(xk).add(tb.m),
              "This adds the slope to the input. The answer is the input itself.",
              "这里把斜率加到了输入上。答案就是输入本身。",
            ],
          ],
        );
      },
    ),
    kp(
      "unknown-coefficient",
      t("An unknown coefficient", "未知的系数"),
      t(
        "If $f(x) = ax + b$ has an unknown coefficient and the table gives two of its values, the difference of the outputs divided by the difference of the inputs is the slope $a$. Substituting one point then gives $b$.\n\n> **Watch out.** $b$ is the value at $x = 0$, which the table may not show; an entry of the table is $b$ only in the column $x = 0$.",
        "如果 $f(x) = ax + b$ 含未知系数，而表格给出了它的两个函数值，那么输出之差除以输入之差就是斜率 $a$。再代入一个点就可以求出 $b$。\n\n> **注意。** $b$ 是 $x = 0$ 处的值，表中可能没有；只有 $x = 0$ 那一列的值才是 $b$。",
      ),
      (rng) => {
        const a = rng.nonZero(-7, 7);
        const b = rng.nonZero(-10, 10);
        const x1 = rng.int(-4, 3);
        const x2 = x1 + rng.int(2, 6);
        const ask = rng.pick(["a", "b"] as const);
        const latex = `\\begin{array}{c|cc} x & ${x1} & ${x2} \\\\ \\hline f(x) & ${a * x1 + b} & ${a * x2 + b} \\end{array}`;
        const value = ask === "a" ? a : b;
        const walk: Walk[] = [
          [
            ["Find the slope", "求斜率"],
            ["Divide the change in output by the change in input:", "用输出的变化量除以输入的变化量："],
            [`a = \\frac{${a * x2 + b} - ${paren(a * x1 + b)}}{${x2} - ${paren(x1)}} = \\frac{${a * (x2 - x1)}}{${x2 - x1}} = ${a}`],
          ],
          [
            ["Substitute one column", "代入一列"],
            [`Use $x = ${x1}$ in $f(x) = ${coef(a)}x + b$:`, `把 $x = ${x1}$ 代入 $f(x) = ${coef(a)}x + b$：`],
            [`b = ${a * x1 + b} - ${paren(a)} \\times ${paren(x1)} = ${b}`],
          ],
        ];
        return worked(
          [
            `The function $f(x) = ax + b$ takes the values in the table, where $a$ and $b$ are constants. What is the value of $${ask}$? $$${latex}$$`,
            `函数 $f(x) = ax + b$（$a$、$b$ 为常数）取表中的值。$${ask}$ 的值是多少？$$${latex}$$`,
          ],
          value,
          walk,
          [
            `With $a = ${a}$ and $b = ${b}$: $f(${x1}) = ${a * x1 + b}$ and $f(${x2}) = ${paren(a)} \\times ${paren(x2)}${signed(b)} = ${a * x2 + b}$, as in the table.`,
            `当 $a = ${a}$，$b = ${b}$ 时：$f(${x1}) = ${a * x1 + b}$，$f(${x2}) = ${paren(a)} \\times ${paren(x2)}${signed(b)} = ${a * x2 + b}$，与表中一致。`,
          ],
          ask === "a"
            ? [
                [
                  a * (x2 - x1),
                  `This is the change in output. Divide it by the change in input, $${x2 - x1}$.`,
                  `这是输出的变化量。还要除以输入的变化量 $${x2 - x1}$。`,
                ],
                [
                  -a,
                  "This has the wrong sign. Subtract the outputs in the same order as the inputs.",
                  "这里符号错了。输出相减的顺序要和输入一致。",
                ],
                [
                  Q.of(x2 - x1, a),
                  "This divides the change in input by the change in output, upside down.",
                  "这里用输入的变化量除以输出的变化量，颠倒了。",
                ],
              ]
            : [
                [a * x1 + b, `This is $f(${x1})$. $b$ is the value at $x = 0$.`, `这是 $f(${x1})$。$b$ 是 $x = 0$ 处的值。`],
                [
                  -b,
                  `This has the wrong sign: $b = f(${x1}) - a \\times ${paren(x1)}$.`,
                  `这里符号错了：$b = f(${x1}) - a \\times ${paren(x1)}$。`,
                ],
                [b + a, `This is $f(1) = a + b$, not $b$.`, `这是 $f(1) = a + b$，不是 $b$。`],
              ],
        );
      },
    ),
  ],
  [
    [
      "A taxi charges a fixed fee plus the same amount per mile. A ride of $2$ miles costs $\\$9$ and a ride of $5$ miles costs $\\$18$. How long is a ride that costs $\\$27$?",
      "出租车收一笔固定费用，每英里再收同样的钱。$2$ 英里的车费是 $9$ 美元，$5$ 英里是 $18$ 美元。车费 $27$ 美元的行程有多远？",
    ],
    [
      "Each mile adds $\\frac{18 - 9}{5 - 2} = 3$ dollars, so $\\$27$ is $9$ dollars more than $\\$18$, or $3$ more miles: $8$ miles.",
      "每英里加 $\\frac{18 - 9}{5 - 2} = 3$ 美元，$27$ 美元比 $18$ 美元多 $9$ 美元，即多 $3$ 英里：$8$ 英里。",
    ],
    [
      "find an unknown input in a table, find an unknown coefficient of $f(x) = ax + b$, and find a later value with an unknown constant.",
      "求表中未知的输入，求 $f(x) = ax + b$ 中未知的系数，并求含未知常数的函数在后面的值。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Translations of functions

/** findingEquationsOfTranslatedFunctions writes the equation of a function after a translation. */
export const findingEquationsOfTranslatedFunctions = topic(
  "finding-equations-of-translated-functions",
  t("Finding Equations of Translated Functions", "求平移后函数的解析式"),
  t(
    "Write the equation of the graph of $y = f(x)$ after it is moved horizontally and vertically.",
    "写出 $y = f(x)$ 的图像经水平和竖直平移后的解析式。",
  ),
  ["horizontal-translations-of-functions"],
  ["HSF.BF.B.3"],
  [
    kp(
      "translating-a-quadratic",
      t("Translating a quadratic", "平移二次函数"),
      t(
        "Moving a graph $h$ units right and $k$ units up turns $y = f(x)$ into $y = f(x - h) + k$: replace every $x$ by $x - h$ and add $k$ to the result. Moving left or down uses negative $h$ or $k$, so a shift left by $3$ gives $f(x + 3)$.\n\n> **Watch out.** A shift right subtracts inside the parentheses: right by $2$ gives $f(x - 2)$, not $f(x + 2)$. A shift up is added outside.",
        "把图像向右平移 $h$ 个单位、向上平移 $k$ 个单位，$y = f(x)$ 就变成 $y = f(x - h) + k$：把每个 $x$ 换成 $x - h$，再在结果上加 $k$。向左或向下平移时 $h$ 或 $k$ 取负数，所以向左平移 $3$ 个单位得到 $f(x + 3)$。\n\n> **注意。** 向右平移是在括号里减：向右平移 $2$ 个单位得到 $f(x - 2)$，不是 $f(x + 2)$。向上平移是在括号外加。",
      ),
      (rng) => {
        const a = rng.pick([1, 2, 3, -1, -2]);
        const c = rng.nonZero(-6, 6);
        const h = rng.nonZero(-5, 5);
        const k = rng.nonZero(-6, 6);
        const f = poly([a, "x^2"], [c, ""]);
        const vx = (shift: number, constant: number) => poly([a, `(${linear(1, -shift)})^2`], [constant, ""]);
        const answer = vx(h, c + k);
        const dir = (n: number, en: [string, string], zh: [string, string]) => [n > 0 ? en[0] : en[1], n > 0 ? zh[0] : zh[1]] as const;
        const [hx, hz] = dir(h, ["right", "left"], ["右", "左"]);
        const [kx, kz] = dir(k, ["up", "down"], ["上", "下"]);
        const inner = `${coef(a)}(${linear(1, -h)})^2${signed(c)}`;
        return expressed(
          [
            `The graph of $f(x) = ${f}$ is moved $${Math.abs(h)}$ ${units(h)} ${hx} and $${Math.abs(k)}$ ${units(k)} ${kx} to give the graph of $g$. Write $g(x)$.`,
            `把 $f(x) = ${f}$ 的图像向${hz}平移 $${Math.abs(h)}$ 个单位、向${kz}平移 $${Math.abs(k)}$ 个单位，得到 $g$ 的图像。写出 $g(x)$。`,
          ],
          answer,
          [
            [
              ["Shift the input", "平移输入"],
              [
                `Moving $${Math.abs(h)}$ ${units(h)} ${hx} replaces $x$ by $${linear(1, -h)}$:`,
                `向${hz}平移 $${Math.abs(h)}$ 个单位，把 $x$ 换成 $${linear(1, -h)}$：`,
              ],
              [`f(${linear(1, -h)}) = ${inner}`],
            ],
            [
              ["Shift the output", "平移输出"],
              [
                `Moving $${Math.abs(k)}$ ${units(k)} ${kx} adds $${k}$ to the output:`,
                `向${kz}平移 $${Math.abs(k)}$ 个单位，在输出上加 $${k}$：`,
              ],
              [`g(x) = ${inner}${signed(k)} = ${answer}`],
            ],
          ],
          [
            `The vertex of $f$ is $(0, ${c})$ and the vertex of $g$ is $(${h}, ${c + k})$: it moved $${Math.abs(h)}$ ${hx} and $${Math.abs(k)}$ ${kx}.`,
            `$f$ 的顶点是 $(0, ${c})$，$g$ 的顶点是 $(${h}, ${c + k})$：向${hz}移动了 $${Math.abs(h)}$，向${kz}移动了 $${Math.abs(k)}$。`,
          ],
          [
            [
              vx(-h, c + k),
              `This shifts the graph ${h > 0 ? "left" : "right"}. A shift ${hx} puts $${linear(1, -h)}$ in place of $x$.`,
              `这是向${h > 0 ? "左" : "右"}平移。向${hz}平移要把 $x$ 换成 $${linear(1, -h)}$。`,
            ],
            [
              vx(k, c + h),
              "This swaps the two shifts. The horizontal shift goes inside, the vertical shift outside.",
              "这里把两个平移弄反了。水平平移在括号里，竖直平移在括号外。",
            ],
            [
              vx(h, c - k),
              `This moves the graph ${k > 0 ? "down" : "up"}. A shift ${kx} adds $${k}$ to the output.`,
              `这是向${k > 0 ? "下" : "上"}平移。向${kz}平移要在输出上加 $${k}$。`,
            ],
          ],
          { prefix: "g(x) =" },
        );
      },
    ),
    kp(
      "translating-a-line",
      t("Translating a line", "平移直线"),
      t(
        "A line $y = mx + b$ moved $h$ units right and $k$ units up becomes $y = m(x - h) + b + k$. Expanding shows the slope stays $m$ and only the intercept changes, to $b - mh + k$: a translated line is parallel to the original.\n\n> **Watch out.** A horizontal shift changes the intercept by $-mh$, not by $-h$: multiply the shift by the slope.",
        "直线 $y = mx + b$ 向右平移 $h$ 个单位、向上平移 $k$ 个单位后变成 $y = m(x - h) + b + k$。展开后可以看到斜率仍是 $m$，只有截距变为 $b - mh + k$：平移后的直线与原直线平行。\n\n> **注意。** 水平平移使截距改变 $-mh$，而不是 $-h$：要把平移量乘以斜率。",
      ),
      (rng) => {
        const m = rng.nonZero(-5, 5);
        const b = rng.nonZero(-8, 8);
        const h = rng.nonZero(-5, 5);
        const k = rng.nonZero(-6, 6);
        const answer = linear(m, b - m * h + k);
        const [hx, hz] = h > 0 ? ["right", "右"] : ["left", "左"];
        const [kx, kz] = k > 0 ? ["up", "上"] : ["down", "下"];
        const shifted = `${coef(m)}(${linear(1, -h)})${signed(b)}`;
        return expressed(
          [
            `The line $y = ${linear(m, b)}$ is moved $${Math.abs(h)}$ ${units(h)} ${hx} and $${Math.abs(k)}$ ${units(k)} ${kx}. Write the equation of the new line in slope-intercept form.`,
            `把直线 $y = ${linear(m, b)}$ 向${hz}平移 $${Math.abs(h)}$ 个单位、向${kz}平移 $${Math.abs(k)}$ 个单位。用斜截式写出新直线的方程。`,
          ],
          answer,
          [
            [
              ["Shift the input", "平移输入"],
              [
                `Moving ${hx} replaces $x$ by $${linear(1, -h)}$, and moving ${kx} adds $${k}$:`,
                `向${hz}平移把 $x$ 换成 $${linear(1, -h)}$，向${kz}平移再加 $${k}$：`,
              ],
              [`y = ${shifted}${signed(k)}`],
            ],
            [
              ["Expand", "展开"],
              ["Multiply out and collect the constants:", "展开并合并常数："],
              [`y = ${linear(m, -m * h)}${signed(b)}${signed(k)} = ${answer}`],
            ],
          ],
          [
            `The point $(0, ${b})$ on the old line moves to $(${h}, ${b + k})$, and $${paren(m)} \\times ${paren(h)}${signed(b - m * h + k)} = ${b + k}$.`,
            `原直线上的点 $(0, ${b})$ 移到 $(${h}, ${b + k})$，而 $${paren(m)} \\times ${paren(h)}${signed(b - m * h + k)} = ${b + k}$。`,
          ],
          (
            [
              [
                linear(m, b + m * h + k),
                "This moves the line the wrong way horizontally: $x$ is replaced by $x - h$, not $x + h$.",
                "这里水平方向移反了：要把 $x$ 换成 $x - h$，不是 $x + h$。",
              ],
              [
                linear(m, b - h + k),
                "This subtracts the shift from the intercept without multiplying it by the slope.",
                "这里从截距中减去了平移量，却没有乘以斜率。",
              ],
              [linear(m, b + k), "This leaves out the horizontal shift.", "这里漏掉了水平平移。"],
              [
                linear(m, b - m * h - k),
                `This moves the line ${k > 0 ? "down" : "up"} instead of ${kx}.`,
                `这里向${k > 0 ? "下" : "上"}平移了，应向${kz}。`,
              ],
            ] as Said[]
          ).filter(([r], i, all) => all.findIndex(([s]) => s === r) === i),
          { prefix: "y =" },
        );
      },
    ),
  ],
  [
    [
      "An arch has the shape $y = -x^2 + 9$, with its top on the $y$-axis. A designer slides the whole arch $4$ units right. What goes in place of $x$ in the new equation?",
      "一座拱门的形状是 $y = -x^2 + 9$，顶点在 $y$ 轴上。设计师把整座拱门向右平移 $4$ 个单位。新方程中用什么代替 $x$？",
    ],
    [
      "$x - 4$: the new arch $y = -(x - 4)^2 + 9$ has its top at $x = 4$, where the old top at $x = 0$ moved to.",
      "$x - 4$：新拱门 $y = -(x - 4)^2 + 9$ 的顶点在 $x = 4$，正是原来 $x = 0$ 处的顶点移到的位置。",
    ],
    ["translate a quadratic, translate a line, and find where a point moves.", "平移二次函数，平移直线，并求一个点移到哪里。"],
  ],
);

/** transformingPolynomialFunctions finds zeros and values of transformed polynomial functions. */
export const transformingPolynomialFunctions = topic(
  "transforming-polynomial-functions",
  t("Transforming Polynomial Functions", "多项式函数的变换"),
  t(
    "Find the zeros and values of $f(x - h)$, $f(x) + k$, $-f(x)$ and $f(-x)$ when $f$ is a polynomial in factored form.",
    "当 $f$ 是因式分解形式的多项式时，求 $f(x - h)$、$f(x) + k$、$-f(x)$、$f(-x)$ 的零点和函数值。",
  ),
  ["finding-equations-of-translated-functions", "vertical-reflections-of-functions"],
  ["HSF.BF.B.3", "HSA.APR.B.3"],
  [
    kp(
      "zeros-after-a-transformation",
      t("Zeros after a transformation", "变换后的零点"),
      t(
        "A horizontal shift moves every zero: if $f(r) = 0$, then $g(x) = f(x - h)$ is zero at $x = r + h$. A reflection in the $y$-axis, $f(-x)$, turns each zero $r$ into $-r$, while a reflection in the $x$-axis, $-f(x)$, keeps the zeros where they are.\n\n> **Watch out.** $f(x - h)$ adds $h$ to each zero: the zeros of $f(x - 3)$ lie $3$ to the right of those of $f$, not $3$ to the left.",
        "水平平移会移动每个零点：若 $f(r) = 0$，则 $g(x) = f(x - h)$ 在 $x = r + h$ 处为零。关于 $y$ 轴的反射 $f(-x)$ 把每个零点 $r$ 变成 $-r$；关于 $x$ 轴的反射 $-f(x)$ 则不改变零点。\n\n> **注意。** $f(x - h)$ 把每个零点加 $h$：$f(x - 3)$ 的零点在 $f$ 的零点右边 $3$ 处，而不是左边。",
      ),
      (rng) => {
        const roots = rng.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], 3).sort((p, q) => p - q);
        const f = roots.map((r) => `(${linear(1, -r)})`).join("");
        const kind = rng.pick(["shift", "shift", "flipx", "flipy"] as const);
        const h = rng.nonZero(-5, 5);
        const g = kind === "shift" ? `f(${linear(1, -h)})` : kind === "flipx" ? "f(-x)" : "-f(x)";
        const zeros = kind === "shift" ? roots.map((r) => r + h) : kind === "flipx" ? roots.map((r) => -r) : roots;
        const value = Math.max(...zeros);
        const sorted = [...zeros].sort((p, q) => p - q).join(", ");
        const move: Pair =
          kind === "shift"
            ? [
                `$g(x) = 0$ when $${linear(1, -h)}$ is a zero of $f$, so add $${h}$ to each zero:`,
                `当 $${linear(1, -h)}$ 是 $f$ 的零点时 $g(x) = 0$，所以每个零点加 $${h}$：`,
              ]
            : kind === "flipx"
              ? [
                  "$g(x) = 0$ when $-x$ is a zero of $f$, so each zero changes sign:",
                  "当 $-x$ 是 $f$ 的零点时 $g(x) = 0$，所以每个零点变号：",
                ]
              : ["Multiplying by $-1$ does not change where the function is zero:", "乘以 $-1$ 不改变函数为零的位置："];
        const back = kind === "shift" ? value - h : kind === "flipx" ? -value : value;
        const gAt = kind === "shift" ? `f(${back})` : kind === "flipx" ? `f(${back})` : `-f(${back})`;
        return worked(
          [
            `Let $f(x) = ${f}$ and $g(x) = ${g}$. What is the greatest zero of $g$?`,
            `设 $f(x) = ${f}$，$g(x) = ${g}$。$g$ 的最大零点是多少？`,
          ],
          value,
          [
            [
              ["List the zeros of f", "列出原函数的零点"],
              ["$f$ is zero where one of its factors is zero:", "$f$ 在某个因式为零处为零："],
              [`x = ${roots.join(", ")}`],
            ],
            [["Move the zeros", "移动零点"], move, [`x = ${sorted}`]],
            [["Take the greatest", "取最大的"], ["The greatest of these is the answer:", "其中最大的就是答案："], [`x = ${value}`]],
          ],
          [`$g(${value}) = ${gAt} = 0$, since $${back}$ is a zero of $f$.`, `$g(${value}) = ${gAt} = 0$，因为 $${back}$ 是 $f$ 的零点。`],
          [
            [
              Math.max(...roots),
              "This is the greatest zero of $f$ itself. The transformation moves the zeros.",
              "这是 $f$ 本身的最大零点。变换会移动零点。",
            ],
            [
              Math.max(...roots.map((r) => r - h)),
              kind === "shift"
                ? `This moves each zero by $${-h}$, the wrong way: $g$ is zero where $${linear(1, -h)}$ is a zero of $f$.`
                : `This moves each zero by $${-h}$, but $g$ does not shift the zeros.`,
              kind === "shift"
                ? `这把每个零点移动了 $${-h}$，方向反了：$${linear(1, -h)}$ 是 $f$ 的零点时 $g$ 才为零。`
                : `这把每个零点移动了 $${-h}$，但 $g$ 并不平移零点。`,
            ],
            [
              Math.max(...roots.map((r) => -r)),
              "This changes the sign of every zero, as $f(-x)$ would.",
              "这把每个零点都变了号，那是 $f(-x)$ 的做法。",
            ],
            [
              Math.min(...zeros),
              "This is the least zero of $g$. The question asks for the greatest.",
              "这是 $g$ 的最小零点。题目问的是最大零点。",
            ],
          ],
        );
      },
    ),
    kp(
      "values-after-a-transformation",
      t("Values after a transformation", "变换后的函数值"),
      t(
        "To evaluate a transformed function, follow the transformation literally. For $g(x) = f(x - h) + k$, first subtract $h$ from the input, then evaluate $f$ there, then add $k$. Working through the steps in this order avoids mixing up shifts of the input with shifts of the output.\n\n> **Watch out.** Evaluate $f$ at $x - h$, not at $x$ or $x + h$; the $k$ is added only after $f$ is evaluated.",
        "求变换后函数的值时，严格按变换的定义计算。对于 $g(x) = f(x - h) + k$，先把输入减去 $h$，再求 $f$ 在该处的值，最后加上 $k$。按这个顺序计算，就不会把输入的平移与输出的平移弄混。\n\n> **注意。** 要求 $f$ 在 $x - h$ 处的值，不是在 $x$ 或 $x + h$ 处；求出 $f$ 的值以后才加 $k$。",
      ),
      (rng) => {
        const p = rng.nonZero(-4, 4);
        const q = rng.nonZero(-5, 5);
        const f = poly([1, "x^3"], [p, "x"], [q, ""]);
        const h = rng.nonZero(-3, 3);
        const k = rng.nonZero(-6, 6);
        const x = rng.int(-2, 3) + h;
        const u = x - h;
        const value = u ** 3 + p * u + q + k;
        const wrongAt = (v: number) => v ** 3 + p * v + q + k;
        const fu = u ** 3 + p * u + q;
        return worked(
          [
            `Let $f(x) = ${f}$ and $g(x) = f(${linear(1, -h)}) ${k < 0 ? "-" : "+"} ${Math.abs(k)}$. What is $g(${x})$?`,
            `设 $f(x) = ${f}$，$g(x) = f(${linear(1, -h)}) ${k < 0 ? "-" : "+"} ${Math.abs(k)}$。$g(${x})$ 是多少？`,
          ],
          value,
          [
            [["Shift the input", "平移输入"], [`Work out the input of $f$:`, `先求 $f$ 的输入：`], [`${x}${signed(-h)} = ${u}`]],
            [
              ["Evaluate f", "求原函数的值"],
              [`Substitute $x = ${u}$ into $f$:`, `把 $x = ${u}$ 代入 $f$：`],
              [`f(${u}) = ${paren(u)}^3 + ${paren(p)} \\times ${paren(u)} + ${paren(q)} = ${fu}`],
            ],
            [["Shift the output", "平移输出"], [`Add $${k}$:`, `加上 $${k}$：`], [`g(${x}) = ${fu}${signed(k)} = ${value}`]],
          ],
          [
            `Going back: $${value}${signed(-k)} = ${fu} = f(${u})$, and $${u}${signed(h)} = ${x}$.`,
            `倒推：$${value}${signed(-k)} = ${fu} = f(${u})$，而 $${u}${signed(h)} = ${x}$。`,
          ],
          [
            [
              wrongAt(x + h),
              `This evaluates $f$ at $${x + h}$: it adds $${h}$ to the input instead of subtracting it.`,
              `这是求 $f$ 在 $${x + h}$ 处的值：输入加上了 $${h}$，应该减去。`,
            ],
            [
              wrongAt(x),
              `This evaluates $f$ at $${x}$. The input must be shifted first, to $${u}$.`,
              `这是求 $f$ 在 $${x}$ 处的值。输入要先平移到 $${u}$。`,
            ],
            [value - 2 * k, `This subtracts $${k}$ from $f(${u})$ instead of adding it.`, `这里从 $f(${u})$ 中减去了 $${k}$，应该加上。`],
          ],
        );
      },
    ),
  ],
  [
    [
      "A ball's height is $f(t)$ metres $t$ seconds after it is thrown. A second ball, thrown $2$ seconds later in the same way, has height $f(t - 2)$. The first ball lands at $t = 3$. When does the second ball land?",
      "一个球被抛出 $t$ 秒后的高度是 $f(t)$ 米。第二个球晚 $2$ 秒以同样的方式抛出，高度是 $f(t - 2)$。第一个球在 $t = 3$ 时落地。第二个球什么时候落地？",
    ],
    [
      "At $t = 5$: $f(5 - 2) = f(3) = 0$, so the zero moved $2$ later, the same way as the throw.",
      "在 $t = 5$ 时：$f(5 - 2) = f(3) = 0$，零点推后了 $2$，与抛出时间推后的方向相同。",
    ],
    [
      "find the zeros after a transformation, find values after a transformation, and find the $y$-intercept after a transformation.",
      "求变换后的零点，求变换后的函数值，并求变换后的 $y$ 轴截距。",
    ],
  ],
);

/** satFundamentalsAlgebraTopics are the algebra topics written for SAT Math Fundamentals. */
export const satFundamentalsAlgebraTopics: readonly TopicDef[] = [
  simplifyingExpressionsWithSurds,
  evaluatingNumericalExpressionsContainingRadicals,
  applyingTheDistributiveLawToRadicalExpressions,
  comparingRadicals,
  solvingLinearEquationsContainingBinomialsByFactoring,
  manipulatingExpressionsAndEquations,
  interpretingCoefficientsOfTwoVariableEquations,
  parametrizingSystemsWithInfinitelyManySolutions,
  solvingSystemsOfLinearEquationsByIdentifyingStructure,
  largerSystemsOfEquations,
  optimizingSumsDifferencesProductsAndQuotients,
  linearFunctionsInTabularForm,
  analyzingLinearFunctionsInTabularForm,
  transformationsOfLinearFunctionsInTabularForm,
  linearFunctionsInTabularFormContainingUnknownParameters,
  findingEquationsOfTranslatedFunctions,
  transformingPolynomialFunctions,
];
