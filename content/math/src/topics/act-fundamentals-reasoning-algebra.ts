import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { same, t } from "@ga/content";
import { paren, poly, Q } from "@ga/subject-math";

import { table } from "../exam.ts";
import { numberProblem, steps, why } from "../problems.ts";
import { stepLabel } from "../solution-kit.ts";
import { type Reason, reasoned } from "../wrong-reasons.ts";
import { numberLineFigure } from "./compound-inequalities.ts";
import { pickChoice } from "./grade-4-fractions.ts";

// ACT Math Fundamentals, reasoning in algebra: related conditional statements, common multiples that clear fractions,
// formulas adjusted to a change, quadratic inequalities on number lines, powers written as radicals or in scientific
// notation, quotients that cannot take a value, identities, functions given by tables, logarithm statements and
// geometric sequences. Also two topics several courses share: end behavior of polynomials and the common difference.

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

/** fr writes a reduced fraction in LaTeX. */
const fr = (n: number, d: number) => Q.of(n, d).toLatex();

/** gcd is the greatest common divisor of two positive integers. */
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** lcm is the least common multiple of two positive integers. */
const lcm = (a: number, b: number) => (a * b) / gcd(a, b);

/** math is a choice option made of one LaTeX expression. */
const math = (s: string): Text => same(`$${s}$`);

/** Mistake is a wrong value with what to say about it. */
type Mistake = ReturnType<typeof why>;

/** key writes a mistake's value so that equal values, whole or fractional, compare equal. */
const key = (m: Mistake) => (typeof m.value === "number" ? Q.of(m.value, 1) : m.value).toLatex();

/** firsts keeps the first mistake of each value. */
const firsts = (m: Mistake, i: number, all: readonly Mistake[]): boolean => all.findIndex((n) => key(n) === key(m)) === i;

/** because pairs a wrong option with what to say about it. */
const because = (option: Text, en: string, zh: string): Reason => [option.en, en, zh];

// ---------------------------------------------------------------------------
// Conditional statements

/** Claim is a conditional statement "if a thing has p, then it has q" whose converse is false. */
interface Claim {
  readonly thing: Text;
  readonly it: Text;
  readonly p: Text;
  readonly notP: Text;
  readonly q: Text;
  readonly notQ: Text;
}

/** claim builds a Claim from English and Chinese wording, in the order thing, it, p, not p, q, not q. */
const claim = (en: readonly string[], zh: readonly string[]): Claim => {
  const at = (i: number) => t(en[i] as string, zh[i] as string);
  return { thing: at(0), it: at(1), p: at(2), notP: at(3), q: at(4), notQ: at(5) };
};

const claims: readonly Claim[] = [
  claim(
    ["a figure", "it", "is a square", "is not a square", "is a rectangle", "is not a rectangle"],
    ["一个图形", "它", "是正方形", "不是正方形", "是长方形", "不是长方形"],
  ),
  claim(
    ["a whole number", "it", "is a multiple of 6", "is not a multiple of 6", "is even", "is not even"],
    ["一个整数", "它", "是 6 的倍数", "不是 6 的倍数", "是偶数", "不是偶数"],
  ),
  claim(
    ["a whole number", "it", "ends in 0", "does not end in 0", "is a multiple of 5", "is not a multiple of 5"],
    ["一个整数", "它", "个位是 0", "个位不是 0", "是 5 的倍数", "不是 5 的倍数"],
  ),
  claim(
    ["a whole number", "it", "is a multiple of 9", "is not a multiple of 9", "is a multiple of 3", "is not a multiple of 3"],
    ["一个整数", "它", "是 9 的倍数", "不是 9 的倍数", "是 3 的倍数", "不是 3 的倍数"],
  ),
  claim(
    ["a number", "it", "is greater than 10", "is not greater than 10", "is greater than 5", "is not greater than 5"],
    ["一个数", "它", "大于 10", "不大于 10", "大于 5", "不大于 5"],
  ),
  claim(
    ["a triangle", "it", "is equilateral", "is not equilateral", "is isosceles", "is not isosceles"],
    ["一个三角形", "它", "是等边三角形", "不是等边三角形", "是等腰三角形", "不是等腰三角形"],
  ),
  claim(
    ["an animal", "it", "is a robin", "is not a robin", "is a bird", "is not a bird"],
    ["一种动物", "它", "是知更鸟", "不是知更鸟", "是鸟", "不是鸟"],
  ),
  claim(
    ["a city", "it", "is in Texas", "is not in Texas", "is in the United States", "is not in the United States"],
    ["一座城市", "它", "在得克萨斯州", "不在得克萨斯州", "在美国", "不在美国"],
  ),
  claim(
    ["a student", "the student", "is in the band", "is not in the band", "plays an instrument", "does not play an instrument"],
    ["一名学生", "这名学生", "在乐队里", "不在乐队里", "会演奏乐器", "不会演奏乐器"],
  ),
  claim(
    ["a quadrilateral", "it", "is a rhombus", "is not a rhombus", "is a parallelogram", "is not a parallelogram"],
    ["一个四边形", "它", "是菱形", "不是菱形", "是平行四边形", "不是平行四边形"],
  ),
  claim(
    ["a whole number", "it", "is a prime greater than 2", "is not a prime greater than 2", "is odd", "is not odd"],
    ["一个整数", "它", "是大于 2 的质数", "不是大于 2 的质数", "是奇数", "不是奇数"],
  ),
  claim(
    ["a day", "it", "is a Saturday", "is not a Saturday", "falls on a weekend", "does not fall on a weekend"],
    ["某一天", "它", "是星期六", "不是星期六", "在周末", "不在周末"],
  ),
];

/** ifThen writes a conditional statement about the claim's thing. */
const ifThen = (c: Claim, hyp: Text, con: Text): Text =>
  t(
    `If ${c.thing.en} ${hyp.en}, then ${c.it.en} ${con.en}.`,
    `如果${c.thing["zh-CN"]}${hyp["zh-CN"]}，那么${c.it["zh-CN"]}${con["zh-CN"]}。`,
  );

/** formingRelatedConditionalStatements forms the converse, inverse and contrapositive and reasons from them. */
export const formingRelatedConditionalStatements: TopicDef = {
  ...topic(
    "forming-related-conditional-statements",
    t("Forming Related Conditional Statements", "构造相关的条件命题"),
    t(
      "Form the converse, inverse and contrapositive of a conditional statement, and decide what follows from a true statement and one given fact.",
      "写出条件命题的逆命题、否命题和逆否命题，并判断由一个真命题和一个已知事实能推出什么。",
    ),
    ["conditional-statements"],
    ["HSG.CO.C.9"],
    [
      kp(
        "naming-the-converse-inverse-and-contrapositive",
        t("Naming the related statements", "辨认相关命题"),
        t(
          'From "if $P$, then $Q$", swapping the two parts gives the **converse**, "if $Q$, then $P$". Negating both parts gives the **inverse**, "if not $P$, then not $Q$". Doing both gives the **contrapositive**, "if not $Q$, then not $P$". Work out each one by asking what was swapped and what was negated.\n\n> **Watch out.** From "if it is a square, then it is a rectangle", the statement "if it is a rectangle, then it is a square" only swaps the parts, so it is the converse, not the contrapositive; the contrapositive is "if it is not a rectangle, then it is not a square".',
          "由“如果 $P$，那么 $Q$”，交换两部分得到**逆命题**“如果 $Q$，那么 $P$”。两部分都否定得到**否命题**“如果非 $P$，那么非 $Q$”。既交换又否定得到**逆否命题**“如果非 $Q$，那么非 $P$”。判断时要看交换了什么、否定了什么。\n\n> **注意。** 对“如果它是正方形，那么它是长方形”，命题“如果它是长方形，那么它是正方形”只交换了两部分，是逆命题，不是逆否命题；逆否命题是“如果它不是长方形，那么它不是正方形”。",
        ),
        (rng) => {
          const c = rng.pick(claims);
          const converse = ifThen(c, c.q, c.p);
          const inverse = ifThen(c, c.notP, c.notQ);
          const contrapositive = ifThen(c, c.notQ, c.notP);
          const decoy = ifThen(c, c.p, c.notQ);
          const named: readonly Reason[] = [
            because(
              converse,
              "This swaps the two parts without negating them, so it is the converse.",
              "它只交换了两部分而没有否定，所以是逆命题。",
            ),
            because(
              inverse,
              "This negates both parts without swapping them, so it is the inverse.",
              "它否定了两部分而没有交换，所以是否命题。",
            ),
            because(
              contrapositive,
              "This swaps the two parts and negates both, so it is the contrapositive.",
              "它交换了两部分并都否定，所以是逆否命题。",
            ),
            because(
              decoy,
              "This keeps the hypothesis and negates only the conclusion, so it is none of the three; it even contradicts the statement.",
              "它保留假设、只否定结论，三种都不是；它甚至与原命题矛盾。",
            ),
          ];
          const kind = rng.pick([
            {
              name: t("converse", "逆命题"),
              it: converse,
              how: t("swaps the two parts", "交换两部分"),
              rest: [inverse, contrapositive, decoy],
            },
            {
              name: t("inverse", "否命题"),
              it: inverse,
              how: t("negates both parts", "否定两部分"),
              rest: [converse, contrapositive, decoy],
            },
            {
              name: t("contrapositive", "逆否命题"),
              it: contrapositive,
              how: t("swaps the two parts and negates both", "交换两部分并都否定"),
              rest: [converse, inverse, decoy],
            },
          ]);
          const given = ifThen(c, c.p, c.q);
          return reasoned(
            pickChoice(
              rng,
              t(
                `Statement: "${given.en}" Which statement is its ${kind.name.en}?`,
                `命题：“${given["zh-CN"]}”下面哪一个是它的${kind.name["zh-CN"]}？`,
              ),
              kind.it,
              kind.rest,
              t(
                `**Step 1: name the parts.** The hypothesis is that ${c.thing.en} ${c.p.en}; the conclusion is that ${c.it.en} ${c.q.en}.\n\n**Step 2: apply the change.** The ${kind.name.en} ${kind.how.en}, so it reads: ${kind.it.en}\n\n**Check.** Doing the same to the answer, which ${kind.how.en}, gives back the original statement: ${given.en}`,
                `**第一步：找出两部分。** 假设是${c.thing["zh-CN"]}${c.p["zh-CN"]}；结论是${c.it["zh-CN"]}${c.q["zh-CN"]}。\n\n**第二步：作出变换。** ${kind.name["zh-CN"]}要${kind.how["zh-CN"]}，所以它是：${kind.it["zh-CN"]}\n\n**检验。** 对答案再作同样的变换（${kind.how["zh-CN"]}），又得到原命题：${given["zh-CN"]}`,
              ),
            ),
            named,
          );
        },
      ),
      kp(
        "what-follows-from-a-true-conditional",
        t("What follows from a true conditional", "由真命题能推出什么"),
        t(
          'A true conditional always agrees with its contrapositive, but not with its converse or inverse. So knowing $P$ gives $Q$, and knowing not $Q$ gives not $P$. Knowing $Q$ or knowing not $P$ settles nothing, because the statement says nothing about those cases.\n\n> **Watch out.** From "if an animal is a robin, then it is a bird" and "T is a bird", you cannot conclude that T is a robin: T may be a sparrow.',
          "真命题总与它的逆否命题同真，但不一定与逆命题、否命题同真。所以已知 $P$ 可得 $Q$，已知非 $Q$ 可得非 $P$。已知 $Q$ 或已知非 $P$ 则什么也推不出，因为原命题没有谈到这些情况。\n\n> **注意。** 由“如果一种动物是知更鸟，那么它是鸟”和“T 是鸟”，不能得出 T 是知更鸟：T 可能是麻雀。",
        ),
        (rng) => {
          const c = rng.pick(claims);
          const n = rng.pick(["T", "K", "M", "R", "W"]);
          const says = (x: Text): Text => t(`${n} ${x.en}.`, `${n} ${x["zh-CN"]}。`);
          const unknown = (x: Text): Text => t(`It cannot be determined whether ${n} ${x.en}.`, `无法确定 ${n} 是否满足“${x["zh-CN"]}”。`);
          const opposite = (x: Text): Text => (x === c.notP ? c.p : x === c.p ? c.notP : x === c.q ? c.notQ : c.q);
          const against = (x: Text): Reason =>
            because(says(x), `This contradicts the given fact that ${n} ${opposite(x).en}.`, `这与已知 ${n} ${opposite(x)["zh-CN"]}矛盾。`);
          const either = t(
            `The statement rules out only one combination: ${c.p.en} but ${c.notQ.en}. Since ${n}`,
            `原命题只排除了一种组合：${c.p["zh-CN"]}但${c.notQ["zh-CN"]}。因为 ${n} `,
          );
          const cases = [
            {
              fact: c.p,
              correct: says(c.q),
              wrong: [says(c.notQ), unknown(c.q), says(c.notP)],
              why: t("the hypothesis holds, so the conclusion must hold", "假设成立，所以结论一定成立"),
              reasons: [
                because(
                  says(c.notQ),
                  `${n} meets the hypothesis, so by the true statement ${n} ${c.q.en}; this says the opposite.`,
                  `${n} 满足假设，由真命题可知 ${n} ${c.q["zh-CN"]}；这个选项说的正相反。`,
                ),
                because(
                  unknown(c.q),
                  `It can be determined: ${n} meets the hypothesis, so the conclusion follows.`,
                  `可以确定：${n} 满足假设，所以结论成立。`,
                ),
                against(c.notP),
              ],
              check: t(
                `If ${n} ${c.notQ.en}, the contrapositive would give that ${n} ${c.notP.en}, against the given fact.`,
                `如果 ${n} ${c.notQ["zh-CN"]}，由逆否命题可知 ${n} ${c.notP["zh-CN"]}，与已知矛盾。`,
              ),
            },
            {
              fact: c.notQ,
              correct: says(c.notP),
              wrong: [says(c.p), unknown(c.p), says(c.q)],
              why: t("this is the contrapositive of the statement, which is equally true", "这是原命题的逆否命题，同样为真"),
              reasons: [
                because(
                  says(c.p),
                  `If ${n} ${c.p.en}, the statement would make ${n} ${c.q.en}, but ${n} ${c.notQ.en}.`,
                  `如果 ${n} ${c.p["zh-CN"]}，由原命题 ${n} 会${c.q["zh-CN"]}，但 ${n} ${c.notQ["zh-CN"]}。`,
                ),
                because(
                  unknown(c.p),
                  `It can be determined: the contrapositive, which is as true as the statement, gives that ${n} ${c.notP.en}.`,
                  `可以确定：逆否命题与原命题同真，由它可知 ${n} ${c.notP["zh-CN"]}。`,
                ),
                against(c.q),
              ],
              check: t(
                `If ${n} ${c.p.en}, the statement would give that ${n} ${c.q.en}, against the given fact.`,
                `如果 ${n} ${c.p["zh-CN"]}，由原命题可知 ${n} ${c.q["zh-CN"]}，与已知矛盾。`,
              ),
            },
            {
              fact: c.q,
              correct: unknown(c.p),
              wrong: [says(c.p), says(c.notP), says(c.notQ)],
              why: t(
                "the statement does not say that only such things have this property, so its converse may be false",
                "原命题并没有说只有这类对象才有这一性质，所以它的逆命题可能是假的",
              ),
              reasons: [
                because(
                  says(c.p),
                  `This uses the converse, which may be false: ${c.thing.en} that ${c.q.en} need not be one that ${c.p.en}.`,
                  `这是用了逆命题，而逆命题可能是假的：${c.q["zh-CN"]}的对象不一定${c.p["zh-CN"]}。`,
                ),
                because(
                  says(c.notP),
                  `This cannot be concluded either: everything that ${c.p.en} also ${c.q.en}, so ${n} may well be one of them.`,
                  `这也推不出：凡是${c.p["zh-CN"]}的对象都${c.q["zh-CN"]}，所以 ${n} 也可能是其中之一。`,
                ),
                against(c.notQ),
              ],
              check: t(
                `${either.en} ${c.q.en}, both "${c.p.en}" and "${c.notP.en}" remain possible.`,
                `${either["zh-CN"]}${c.q["zh-CN"]}，“${c.p["zh-CN"]}”与“${c.notP["zh-CN"]}”都仍有可能。`,
              ),
            },
            {
              fact: c.notP,
              correct: unknown(c.q),
              wrong: [says(c.q), says(c.notQ), says(c.p)],
              why: t(
                "the statement says nothing about things that fail its hypothesis, so its inverse may be false",
                "原命题没有谈到不满足假设的对象，所以它的否命题可能是假的",
              ),
              reasons: [
                because(
                  says(c.q),
                  `This cannot be concluded: the statement says nothing about ${c.thing.en} that ${c.notP.en}, so ${n} may or may not have this property.`,
                  `这推不出：原命题没有谈到${c.notP["zh-CN"]}的对象，所以 ${n} 可能有、也可能没有这一性质。`,
                ),
                because(
                  says(c.notQ),
                  "This uses the inverse, which may be false: failing the hypothesis does not make the conclusion fail.",
                  "这是用了否命题，而否命题可能是假的：不满足假设并不意味着结论不成立。",
                ),
                against(c.p),
              ],
              check: t(
                `${either.en} ${c.notP.en}, both "${c.q.en}" and "${c.notQ.en}" remain possible.`,
                `${either["zh-CN"]}${c.notP["zh-CN"]}，“${c.q["zh-CN"]}”与“${c.notQ["zh-CN"]}”都仍有可能。`,
              ),
            },
          ];
          const k = rng.pick(cases);
          const given = ifThen(c, c.p, c.q);
          return reasoned(
            pickChoice(
              rng,
              t(
                `Suppose this statement is true: "${given.en}" ${c.thing.en[0]?.toUpperCase()}${c.thing.en.slice(1)} named ${n} ${k.fact.en}. What can be concluded?`,
                `假设这个命题为真：“${given["zh-CN"]}”${c.thing["zh-CN"]}记作 ${n}，${n} ${k.fact["zh-CN"]}。可以得出什么结论？`,
              ),
              k.correct,
              k.wrong,
              t(
                `**Step 1: match the fact to a part of the statement.** The statement is "${given.en}", and the fact is that ${n} ${k.fact.en}.\n\n**Step 2: decide what follows.** ${k.why.en[0]?.toUpperCase()}${k.why.en.slice(1)}: ${k.correct.en}\n\n**Check.** ${k.check.en}`,
                `**第一步：把已知事实与命题的某一部分对应。** 命题是“${given["zh-CN"]}”，已知 ${n} ${k.fact["zh-CN"]}。\n\n**第二步：判断能推出什么。** ${k.why["zh-CN"]}：${k.correct["zh-CN"]}\n\n**检验。** ${k.check["zh-CN"]}`,
              ),
            ),
            k.reasons,
          );
        },
      ),
    ],
  ),
  intro: t(
    'Take the true statement "if a whole number is a multiple of 6, then it is even." Its converse, "if a whole number is even, then it is a multiple of 6", is false: 4 is even but not a multiple of 6. Its contrapositive, "if a whole number is not even, then it is not a multiple of 6", is true, like the statement itself.\n\nCheck: 9 is not even, and indeed $9 = 6 \\cdot 1 + 3$ is not a multiple of 6.\n\nIn this lesson we form the converse, inverse and contrapositive of a conditional statement, and decide what follows from a true statement and one given fact.',
    "看真命题“如果一个整数是 6 的倍数，那么它是偶数”。它的逆命题“如果一个整数是偶数，那么它是 6 的倍数”是假的：4 是偶数，却不是 6 的倍数。它的逆否命题“如果一个整数不是偶数，那么它不是 6 的倍数”与原命题一样是真的。\n\n检验：9 不是偶数，而 $9 = 6 \\cdot 1 + 3$ 确实不是 6 的倍数。\n\n本课我们写出条件命题的逆命题、否命题和逆否命题，并判断由一个真命题和一个已知事实能推出什么。",
  ),
};

// ---------------------------------------------------------------------------
// Common multiples

/** denominators are pairs of denominators of the fractions to clear. */
const denominators: readonly (readonly [number, number])[] = [
  [2, 3],
  [3, 4],
  [4, 6],
  [2, 5],
  [3, 5],
  [4, 5],
  [6, 8],
  [6, 9],
  [4, 10],
  [8, 12],
  [9, 12],
  [10, 15],
];

/** applyingACommonMultiple clears fractions by multiplying by a common multiple of the denominators. */
export const applyingACommonMultiple: TopicDef = {
  ...topic(
    "applying-a-common-multiple",
    t("Applying a Common Multiple", "运用公倍数"),
    t(
      "Choose the smallest number that clears all the fractions of an expression, and use it to solve an equation with fractions.",
      "选出能消去表达式中所有分母的最小的数，并用它解含分数的方程。",
    ),
    ["simplifying-linear-expressions-containing-fractions"],
    ["6.NS.B.4", "HSA.REI.B.3"],
    [
      kp(
        "the-smallest-multiplier-that-clears-fractions",
        t("The smallest multiplier that clears fractions", "消去分母的最小乘数"),
        t(
          "Multiplying by a number clears a denominator only when that denominator divides the number. To clear all of them with the smallest number, use the least common multiple of the denominators. Multiplying $\\frac{x}{4} + \\frac{5}{6}$ by $12$ gives $3x + 10$, with whole coefficients; the product $24$ works too but is larger than needed.\n\n> **Watch out.** The larger denominator alone is not enough: multiplying $\\frac{x}{4} + \\frac{5}{6}$ by $6$ gives $\\frac{3x}{2} + 5$, which still has a fraction.",
          "乘一个数要消去分母，分母必须整除这个数。要用最小的数消去所有分母，就取分母的最小公倍数。把 $\\frac{x}{4} + \\frac{5}{6}$ 乘 $12$ 得 $3x + 10$，系数都是整数；分母之积 $24$ 也可以，但比需要的大。\n\n> **注意。** 只用较大的分母不够：$\\frac{x}{4} + \\frac{5}{6}$ 乘 $6$ 得 $\\frac{3x}{2} + 5$，仍含分数。",
        ),
        (rng) => {
          const [a, c] = rng.pick(denominators) as readonly [number, number];
          const L = lcm(a, c);
          const b = rng.pick([1, 3, 5, 7].filter((v) => gcd(v, c) === 1));
          const [v, w] = rng.bool() ? [`\\frac{x}{${a}}`, `\\frac{${b}}{${c}}`] : [`\\frac{${b}}{${c}}`, `\\frac{x}{${a}}`];
          const op = rng.pick(["+", "-"]);
          const hi = Math.max(a, c);
          const lo = Math.min(a, c);
          const multiples: number[] = [];
          for (let m = hi; multiples.at(-1) !== L; m += hi) multiples.push(m);
          return numberProblem({
            prompt: t(
              `What is the smallest positive whole number that, multiplied by $${v} ${op} ${w}$, leaves no fractions?`,
              `$${v} ${op} ${w}$ 乘哪个最小的正整数后不再含分数？`,
            ),
            answer: L,
            mistakes: [
              why(
                a * c,
                `$${a} \\cdot ${c} = ${a * c}$ clears both denominators, but it is not the smallest such number: $${L}$ already does.`,
                `$${a} \\cdot ${c} = ${a * c}$ 能消去两个分母，但不是最小的：$${L}$ 就已经可以。`,
              ),
              why(
                hi,
                `$${hi}$ is not divisible by $${lo}$, so the fraction with denominator $${lo}$ remains.`,
                `$${hi}$ 不能被 $${lo}$ 整除，所以分母为 $${lo}$ 的分数仍然存在。`,
              ),
              why(
                a + c,
                `Adding the denominators does not give a common multiple: $${a + c}$ is not divisible by both $${a}$ and $${c}$.`,
                `把分母相加得不到公倍数：$${a + c}$ 不能同时被 $${a}$ 和 $${c}$ 整除。`,
              ),
              why(
                lo,
                `$${lo}$ clears only the denominator $${lo}$; the fraction with denominator $${hi}$ remains.`,
                `$${lo}$ 只能消去分母 $${lo}$；分母为 $${hi}$ 的分数仍然存在。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: list multiples of the larger denominator.** The multiples of $${hi}$ are $${multiples.join(", ")}$, and the first one divisible by $${lo}$ is $${L}$.\n\n**Step 2: the smallest multiplier.** The multiplier must be divisible by both denominators, $${a}$ and $${c}$, so the smallest one is their least common multiple, $${L}$.\n\n**Check.** $${L} \\cdot \\frac{x}{${a}} = ${L / a}x$ and $${L} \\cdot \\frac{${b}}{${c}} = ${(L * b) / c}$, both without fractions.`,
              `**第一步：列出较大分母的倍数。** $${hi}$ 的倍数有 $${multiples.join(", ")}$，其中第一个能被 $${lo}$ 整除的是 $${L}$。\n\n**第二步：最小的乘数。** 乘数必须能被两个分母 $${a}$ 和 $${c}$ 整除，所以最小的乘数是它们的最小公倍数 $${L}$。\n\n**检验。** $${L} \\cdot \\frac{x}{${a}} = ${L / a}x$，$${L} \\cdot \\frac{${b}}{${c}} = ${(L * b) / c}$，都不含分数。`,
            ),
          });
        },
      ),
      kp(
        "solving-with-a-common-multiple",
        t("Solving with a common multiple", "用公倍数解方程"),
        t(
          "To solve an equation such as $\\frac{x}{4} + \\frac{x}{6} = 5$, multiply both sides by the least common multiple of the denominators, here $12$. This is allowed because both sides stay equal, and it gives $3x + 2x = 60$, an equation with whole coefficients, so $x = 12$.\n\n> **Watch out.** Multiply the right side too: $3x + 2x = 5$ multiplies only the left side by $12$ and gives $x = 1$, but $\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}$, not $5$.",
          "解 $\\frac{x}{4} + \\frac{x}{6} = 5$ 这样的方程时，两边同乘分母的最小公倍数，这里是 $12$。两边仍然相等，并得到系数都是整数的方程 $3x + 2x = 60$，所以 $x = 12$。\n\n> **注意。** 右边也要乘：$3x + 2x = 5$ 只把左边乘了 $12$，得 $x = 1$，但 $\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}$，不是 $5$。",
        ),
        (rng) => {
          const [a, c] = rng.pick(denominators) as readonly [number, number];
          const L = lcm(a, c);
          const k = rng.int(1, 4);
          const u = L / a;
          const v = L / c;
          const minus = u > v && rng.bool();
          const n = k * (minus ? u - v : u + v);
          const x = k * L;
          const op = minus ? "-" : "+";
          const coef = minus ? u - v : u + v;
          return numberProblem({
            prompt: t(`Solve $\\frac{x}{${a}} ${op} \\frac{x}{${c}} = ${n}$.`, `解方程 $\\frac{x}{${a}} ${op} \\frac{x}{${c}} = ${n}$。`),
            answer: x,
            solveFor: "x",
            mistakes: [
              why(
                n * L,
                `This is the right side after multiplying by $${L}$; divide it by $${coef}$, the coefficient of $x$.`,
                `这是两边乘 $${L}$ 后的右边；还要除以 $x$ 的系数 $${coef}$。`,
              ),
              why(
                n * (a + c),
                `This multiplies $${n}$ by $${a} + ${c}$, as if the fractions combined over the sum of the denominators; they combine over a common multiple.`,
                `这是把 $${n}$ 乘 $${a} + ${c}$，好像分数可以以分母之和为公分母；公分母应是公倍数。`,
              ),
              why(
                k * (a + c),
                `This uses the sum of the denominators, $${a + c}$, in place of their least common multiple, $${L}$.`,
                `这里用分母之和 $${a + c}$ 代替了最小公倍数 $${L}$。`,
              ),
              why(
                x + L,
                `At $x = ${x + L}$ the left side is $${n + coef}$, not $${n}$.`,
                `当 $x = ${x + L}$ 时左边等于 $${n + coef}$，不是 $${n}$。`,
              ),
              why(n, `This is the right side of the equation, not the value of $x$.`, `这是方程的右边，不是 $x$ 的值。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: clear the fractions.** Multiply both sides by $${L}$, the least common multiple of the denominators:${steps(`${u}x ${op} ${v}x = ${n * L}`)}**Step 2: solve.**${steps(`${coef}x = ${n * L}`, `x = ${x}`)}**Check.** $\\frac{${x}}{${a}} ${op} \\frac{${x}}{${c}} = ${x / a} ${op} ${x / c} = ${n}$.`,
              `**第一步：消去分数。** 两边同乘分母的最小公倍数 $${L}$：${steps(`${u}x ${op} ${v}x = ${n * L}`)}**第二步：求解。**${steps(`${coef}x = ${n * L}`, `x = ${x}`)}**检验。** $\\frac{${x}}{${a}} ${op} \\frac{${x}}{${c}} = ${x / a} ${op} ${x / c} = ${n}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Solve $\\frac{x}{3} + \\frac{x}{2} = 10$. The least common multiple of $3$ and $2$ is $6$, so multiply both sides by $6$: $2x + 3x = 60$, so $5x = 60$ and $x = 12$.\n\nCheck: $\\frac{12}{3} + \\frac{12}{2} = 4 + 6 = 10$.\n\nIn this lesson we choose the smallest number that clears all the fractions of an expression, and use it to solve equations with fractions.",
    "解方程 $\\frac{x}{3} + \\frac{x}{2} = 10$。$3$ 和 $2$ 的最小公倍数是 $6$，两边同乘 $6$：$2x + 3x = 60$，所以 $5x = 60$，$x = 12$。\n\n检验：$\\frac{12}{3} + \\frac{12}{2} = 4 + 6 = 10$。\n\n本课我们选出能消去表达式中所有分母的最小的数，并用它解含分数的方程。",
  ),
};

// ---------------------------------------------------------------------------
// Formulas

/** solvingAndAdjustingAGivenFormula solves a formula for one quantity and follows a change through it. */
export const solvingAndAdjustingAGivenFormula: TopicDef = {
  ...topic(
    "solving-and-adjusting-a-given-formula",
    t("Solving and Adjusting a Given Formula", "求解并调整给定的公式"),
    t(
      "Use a given formula to find any of its quantities, and find how one quantity must change when another changes.",
      "用给定的公式求其中任一个量，并求出一个量变化时另一个量必须如何变化。",
    ),
    ["rearranging-formulas"],
    ["HSA.CED.A.4"],
    [
      kp(
        "finding-any-quantity-in-a-formula",
        t("Finding any quantity in a formula", "求公式中的任一个量"),
        t(
          "A formula is an equation, so it can be solved for any of its letters. Undo the operations on the wanted letter one at a time, last applied first. For $P = 2l + 2w$, subtract $2l$ and then divide by $2$ to get $w = \\frac{P - 2l}{2}$, and only then put in the numbers.\n\n> **Watch out.** Undo in reverse order: in $F = \\frac{9}{5}C + 32$ with $F = 212$, subtract $32$ first, $\\frac{5}{9}(212 - 32) = 100$; multiplying first gives $\\frac{5}{9}(212) - 32$, which is not even a whole number.",
          "公式就是方程，可以对其中任一个字母求解。按运算顺序的逆序，逐步消去作用在所求字母上的运算。对 $P = 2l + 2w$，先减去 $2l$，再除以 $2$，得 $w = \\frac{P - 2l}{2}$，然后代入数值。\n\n> **注意。** 要按逆序消去：在 $F = \\frac{9}{5}C + 32$ 中取 $F = 212$，先减 $32$，$\\frac{5}{9}(212 - 32) = 100$；若先乘，得 $\\frac{5}{9}(212) - 32$，连整数都不是。",
        ),
        (rng) => {
          const f = rng.int(0, 3);
          if (f === 0) {
            const l = rng.int(6, 30);
            const w = rng.int(2, 20);
            const P = 2 * l + 2 * w;
            return numberProblem({
              prompt: t(
                `The perimeter of a rectangle is given by $P = 2l + 2w$. Find $w$ when $P = ${P}$ and $l = ${l}$.`,
                `长方形的周长公式是 $P = 2l + 2w$。当 $P = ${P}$，$l = ${l}$ 时，求 $w$。`,
              ),
              answer: w,
              solveFor: "w",
              mistakes: [
                why(P - 2 * l, `This is $2w$; divide by $2$ to get $w$.`, `这是 $2w$；还要除以 $2$ 才得 $w$。`),
                why(
                  P - l,
                  `This subtracts $l$ only once; the perimeter counts the length twice, so subtract $2l = ${2 * l}$.`,
                  `这里只减了一次 $l$；周长中长算了两次，所以要减去 $2l = ${2 * l}$。`,
                ),
                why((P + 2 * l) / 2, `This adds $2l$ instead of subtracting it.`, `这里加上了 $2l$，而应减去它。`),
                why(P / 2, `This is $l + w$; subtract $l = ${l}$ as well.`, `这是 $l + w$；还要减去 $l = ${l}$。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: solve the formula for $w$.** Subtract $2l$, then divide by $2$:${steps(`w = \\frac{P - 2l}{2}`)}**Step 2: put in the numbers.**${steps(`w = \\frac{${P} - ${2 * l}}{2} = ${w}`)}**Check.** $2(${l}) + 2(${w}) = ${2 * l} + ${2 * w} = ${P}$.`,
                `**第一步：对 $w$ 解公式。** 先减去 $2l$，再除以 $2$：${steps(`w = \\frac{P - 2l}{2}`)}**第二步：代入数值。**${steps(`w = \\frac{${P} - ${2 * l}}{2} = ${w}`)}**检验。** $2(${l}) + 2(${w}) = ${2 * l} + ${2 * w} = ${P}$。`,
              ),
            });
          }
          if (f === 1) {
            const C = 5 * rng.int(-4, 20);
            const F = (9 * C) / 5 + 32;
            return numberProblem({
              prompt: t(
                `Temperatures convert by $F = \\frac{9}{5}C + 32$. Find $C$ when $F = ${F}$.`,
                `温度换算公式是 $F = \\frac{9}{5}C + 32$。当 $F = ${F}$ 时，求 $C$。`,
              ),
              answer: C,
              solveFor: "C",
              mistakes: [
                why(
                  F - 32,
                  `This is $\\frac{9}{5}C$; multiply by $\\frac{5}{9}$ to find $C$.`,
                  `这是 $\\frac{9}{5}C$；还要乘 $\\frac{5}{9}$ 才得 $C$。`,
                ),
                why(
                  Q.of(9 * F + 160, 5),
                  `This applies the formula forward, $\\frac{9}{5}F + 32$, instead of undoing it.`,
                  `这是把公式正着用，算了 $\\frac{9}{5}F + 32$，而不是逆着解。`,
                ),
                why(
                  Q.of(5 * F - 288, 9),
                  `This undoes the steps in the wrong order: it multiplies by $\\frac{5}{9}$ first and subtracts $32$ afterward.`,
                  `这里消去的顺序错了：先乘了 $\\frac{5}{9}$，后减 $32$。`,
                ),
                why(
                  C + 32,
                  `This adds $32$ back at the end; $32$ is subtracted once, before multiplying.`,
                  `这里最后又加上了 $32$；$32$ 只在相乘之前减一次。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: solve the formula for $C$.** Subtract $32$, which was added last, then multiply by $\\frac{5}{9}$ to undo the coefficient:${steps(`C = \\frac{5}{9}(F - 32)`)}**Step 2: put in the number.**${steps(`C = \\frac{5}{9}(${F - 32}) = ${C}`)}**Check.** $\\frac{9}{5}(${C}) + 32 = ${(9 * C) / 5} + 32 = ${F}$.`,
                `**第一步：对 $C$ 解公式。** 先减去最后加上的 $32$，再乘 $\\frac{5}{9}$ 消去系数：${steps(`C = \\frac{5}{9}(F - 32)`)}**第二步：代入数值。**${steps(`C = \\frac{5}{9}(${F - 32}) = ${C}`)}**检验。** $\\frac{9}{5}(${C}) + 32 = ${(9 * C) / 5} + 32 = ${F}$。`,
              ),
            });
          }
          if (f === 2) {
            const b = rng.int(3, 20);
            const h = 2 * rng.int(2, 12);
            const A = (b * h) / 2;
            return numberProblem({
              prompt: t(
                `The area of a triangle is given by $A = \\frac{1}{2}bh$. Find $b$ when $A = ${A}$ and $h = ${h}$.`,
                `三角形的面积公式是 $A = \\frac{1}{2}bh$。当 $A = ${A}$，$h = ${h}$ 时，求 $b$。`,
              ),
              answer: b,
              solveFor: "b",
              mistakes: [
                why(
                  Q.of(A, h),
                  `This forgets the $\\frac{1}{2}$: multiply by $2$ before dividing by $h$.`,
                  `这里忘了 $\\frac{1}{2}$：除以 $h$ 之前要先乘 $2$。`,
                ),
                why(A * h, `This multiplies by $h$ instead of dividing by it.`, `这里乘了 $h$，而应除以 $h$。`),
                why(A - h, `Subtracting $h$ does not undo a product; divide by $h$.`, `减去 $h$ 不能消去乘积；要除以 $h$。`),
                why(2 * A, `This is $bh$; divide by $h = ${h}$ as well.`, `这是 $bh$；还要除以 $h = ${h}$。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: solve the formula for $b$.** Multiply by $2$ to clear the fraction, then divide by $h$:${steps(`b = \\frac{2A}{h}`)}**Step 2: put in the numbers.**${steps(`b = \\frac{${2 * A}}{${h}} = ${b}`)}**Check.** $\\frac{1}{2}(${b})(${h}) = ${A}$.`,
                `**第一步：对 $b$ 解公式。** 先乘 $2$ 消去分数，再除以 $h$：${steps(`b = \\frac{2A}{h}`)}**第二步：代入数值。**${steps(`b = \\frac{${2 * A}}{${h}} = ${b}`)}**检验。** $\\frac{1}{2}(${b})(${h}) = ${A}$。`,
              ),
            });
          }
          const a = rng.int(5, 40);
          const v = rng.int(2, 9);
          const n = rng.int(2, 15);
          const T = a + v * n;
          return numberProblem({
            prompt: t(
              `A shop's total charge is $T = a + vn$, where $a$ is a fixed fee, $v$ the price per item and $n$ the number of items. Find $n$ when $T = ${T}$, $a = ${a}$ and $v = ${v}$.`,
              `商店的总收费是 $T = a + vn$，其中 $a$ 是固定费用，$v$ 是单价，$n$ 是件数。当 $T = ${T}$，$a = ${a}$，$v = ${v}$ 时，求 $n$。`,
            ),
            answer: n,
            solveFor: "n",
            mistakes: [
              why(
                T - a,
                `This is $vn$, the cost of the items; divide by $v = ${v}$ as well.`,
                `这是 $vn$，即商品的费用；还要除以 $v = ${v}$。`,
              ),
              why(Q.of(T, v), `This divides before taking off the fixed fee $a = ${a}$.`, `这里在减去固定费用 $a = ${a}$ 之前就除了。`),
              why(Q.of(T + a, v), `This adds the fixed fee instead of subtracting it.`, `这里加上了固定费用，而应减去它。`),
              why(
                T - v,
                `This subtracts the price per item; subtract the fixed fee, then divide by the price.`,
                `这里减去的是单价；应先减去固定费用，再除以单价。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: solve the formula for $n$.** Subtract the fixed fee, then divide by the price per item:${steps(`n = \\frac{T - a}{v}`)}**Step 2: put in the numbers.**${steps(`n = \\frac{${T - a}}{${v}} = ${n}`)}**Check.** $${a} + ${v}(${n}) = ${a} + ${v * n} = ${T}$.`,
              `**第一步：对 $n$ 解公式。** 先减去固定费用，再除以单价：${steps(`n = \\frac{T - a}{v}`)}**第二步：代入数值。**${steps(`n = \\frac{${T - a}}{${v}} = ${n}`)}**检验。** $${a} + ${v}(${n}) = ${a} + ${v * n} = ${T}$。`,
            ),
          });
        },
      ),
      kp(
        "keeping-a-formula-balanced-after-a-change",
        t("Keeping a formula balanced after a change", "变化后保持公式成立"),
        t(
          "When one quantity in a formula changes and the result must stay the same, first compute the result from the original values. Then put the changed value into the formula, keep the result fixed, and solve for the quantity that must adjust. At $d = rt$, a trip of $120$ miles at $40$ mph takes $3$ hours; at $60$ mph the same trip takes $2$ hours.\n\n> **Watch out.** When the speed is multiplied by $\\frac{3}{2}$, the time is divided by $\\frac{3}{2}$, not multiplied: $3$ hours at $40$ mph becomes $2$ hours at $60$ mph, not $4.5$ hours.",
          "公式中一个量变化而结果必须不变时，先用原来的值算出结果。再把变化后的值代入公式，保持结果不变，解出必须调整的量。由 $d = rt$，以 $40$ 英里/时走 $120$ 英里用 $3$ 小时；以 $60$ 英里/时走同样路程用 $2$ 小时。\n\n> **注意。** 速度乘 $\\frac{3}{2}$ 时，时间要除以 $\\frac{3}{2}$，而不是乘：以 $40$ 英里/时用 $3$ 小时的路程，以 $60$ 英里/时用 $2$ 小时，不是 $4.5$ 小时。",
        ),
        (rng) => {
          const f = rng.int(0, 2);
          if (f === 0) {
            const [r, r2] = rng.pick([
              [40, 60],
              [30, 45],
              [30, 60],
              [50, 75],
              [20, 30],
              [36, 54],
            ] as const);
            const t2 = rng.pick([2, 4, 6, 8, 10]);
            const d = r2 * t2;
            const t1 = d / r;
            return numberProblem({
              prompt: t(
                `Using $d = rt$, a trip takes $${t1}$ hours at $${r}$ miles per hour. How many hours does the same trip take at $${r2}$ miles per hour?`,
                `由 $d = rt$，一段路程以 $${r}$ 英里/时行驶需 $${t1}$ 小时。如果速度是 $${r2}$ 英里/时，走同样的路程需多少小时？`,
              ),
              answer: t2,
              mistakes: [
                why(
                  t1 - (r2 - r),
                  `This subtracts the change in speed from the time; the units do not match, and the time is multiplied by $\\frac{${r}}{${r2}}$.`,
                  `这里从时间中减去了速度的变化量；单位不一致，时间应乘 $\\frac{${r}}{${r2}}$。`,
                ),
                why(
                  t1 + 1,
                  `A faster speed takes less time over the same distance, not more.`,
                  `同样的路程，速度更快用时更少，而不是更多。`,
                ),
                why(
                  Q.of(r2 * t1, r),
                  `This multiplies the time by $\\frac{${r2}}{${r}}$; a faster speed multiplies it by $\\frac{${r}}{${r2}}$.`,
                  `这里把时间乘了 $\\frac{${r2}}{${r}}$；速度变快时时间应乘 $\\frac{${r}}{${r2}}$。`,
                ),
                why(
                  t1,
                  `The time cannot stay the same when the speed changes and the distance does not.`,
                  `路程不变而速度改变时，时间不可能不变。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the quantity that stays fixed.** The distance stays the same, so find it from the original values:${steps(`d = ${r} \\cdot ${t1} = ${d}`)}**Step 2: solve with the new speed.**${steps(`t = \\frac{${d}}{${r2}} = ${t2}`)}**Check.** $${r2} \\cdot ${t2} = ${d}$ miles, the same distance.`,
                `**第一步：不变的量。** 路程不变，先用原来的值求路程：${steps(`d = ${r} \\cdot ${t1} = ${d}`)}**第二步：用新的速度求解。**${steps(`t = \\frac{${d}}{${r2}} = ${t2}`)}**检验。** $${r2} \\cdot ${t2} = ${d}$ 英里，路程相同。`,
              ),
            });
          }
          if (f === 1) {
            const b = rng.int(3, 12);
            const m = rng.pick([2, 3, 4]);
            const h2 = rng.int(2, 9);
            const h = h2 * m;
            return numberProblem({
              prompt: t(
                `In $A = \\frac{1}{2}bh$, a triangle has $b = ${b}$ and $h = ${h}$. The base is multiplied by $${m}$. What must the new height be for the area to stay the same?`,
                `在 $A = \\frac{1}{2}bh$ 中，一个三角形的 $b = ${b}$，$h = ${h}$。底变为原来的 $${m}$ 倍。要使面积不变，新的高应是多少？`,
              ),
              answer: h2,
              mistakes: [
                why(
                  h * m,
                  `Multiplying the height too would multiply the area by $${m * m}$; the height must be divided by $${m}$.`,
                  `高也乘 $${m}$ 会使面积变为 $${m * m}$ 倍；高应除以 $${m}$。`,
                ),
                why(
                  h - m,
                  `Subtracting $${m}$ does not offset multiplying by $${m}$; divide the height by $${m}$.`,
                  `减去 $${m}$ 抵消不了乘 $${m}$；高应除以 $${m}$。`,
                ),
                why(h, `With the same height the area would be $${m}$ times as large.`, `高不变时面积会变为原来的 $${m}$ 倍。`),
                why(b, `This is the base, not the new height.`, `这是底，不是新的高。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: the area that stays fixed.** The area is ${"$"}\\frac{1}{2}(${b})(${h}) = ${fr(b * h, 2)}${"$"}.\n\n**Step 2: solve with the new base.** The new base is $${b * m}$:${steps(`\\frac{1}{2}(${b * m})h = ${fr(b * h, 2)}`, `h = ${h2}`)}**Check.** $\\frac{1}{2}(${b * m})(${h2}) = ${fr(b * h, 2)}$, the same area.`,
                `**第一步：不变的面积。** 面积是 $\\frac{1}{2}(${b})(${h}) = ${fr(b * h, 2)}$。\n\n**第二步：用新的底求解。** 新的底是 $${b * m}$：${steps(`\\frac{1}{2}(${b * m})h = ${fr(b * h, 2)}`, `h = ${h2}`)}**检验。** $\\frac{1}{2}(${b * m})(${h2}) = ${fr(b * h, 2)}$，面积相同。`,
              ),
            });
          }
          const v = rng.int(3, 9);
          const n = rng.int(5, 12);
          const a = rng.int(10, 30);
          const m = rng.int(1, n - 2);
          const raise = v * m;
          return numberProblem({
            prompt: t(
              `A plumber charges $T = ${a} + ${v}n$ dollars for $n$ hours. The fixed fee rises by $${raise}$ dollars while the hourly price stays the same. A customer who paid for $${n}$ hours before wants to pay the same total. How many hours can the customer now buy?`,
              `水管工收费 $T = ${a} + ${v}n$ 美元（$n$ 为小时数）。固定费用上涨 $${raise}$ 美元，每小时价格不变。一位以前买 $${n}$ 小时的顾客想保持总费用不变。现在能买多少小时？`,
            ),
            answer: n - m,
            mistakes: [
              why(
                n - raise,
                `This takes $${raise}$ hours off, but the raise is $${raise}$ dollars, which pays for $\\frac{${raise}}{${v}} = ${m}$ hours.`,
                `这里减去了 $${raise}$ 小时，但上涨的是 $${raise}$ 美元，相当于 $\\frac{${raise}}{${v}} = ${m}$ 小时的费用。`,
              ),
              why(
                n + m,
                `A higher fee leaves less of the same total for hours, so the hours go down, not up.`,
                `固定费用上涨后，同样的总费用中留给小时的钱更少，所以小时数减少而不是增加。`,
              ),
              why(n, `With the same hours the total would rise by $${raise}$ dollars.`, `小时数不变时总费用会上涨 $${raise}$ 美元。`),
              why(
                m,
                `This is the number of hours given up, $\\frac{${raise}}{${v}} = ${m}$; the customer keeps $${n} - ${m}$ hours.`,
                `这是要少买的小时数 $\\frac{${raise}}{${v}} = ${m}$；顾客还能买 $${n} - ${m}$ 小时。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the total that stays fixed.**${steps(`T = ${a} + ${v}(${n}) = ${a + v * n}`)}**Step 2: solve with the new fee.** The old hours pay for the raise as well:${steps(`${a + raise} + ${v}n = ${a + v * n}`, `n = ${n - m}`)}**Check.** $${a + raise} + ${v}(${n - m}) = ${a + raise} + ${v * (n - m)} = ${a + v * n}$, the old total.`,
              `**第一步：不变的总费用。**${steps(`T = ${a} + ${v}(${n}) = ${a + v * n}`)}**第二步：用新的固定费用求解。** 总费用不变，所以要从原来的小时费用中拿出上涨的部分：${steps(`${a + raise} + ${v}n = ${a + v * n}`, `n = ${n - m}`)}**检验。** $${a + raise} + ${v}(${n - m}) = ${a + raise} + ${v * (n - m)} = ${a + v * n}$，与原来的总费用相同。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A rectangle has perimeter $P = 2l + 2w = 30$ and length $l = 9$. Solve the formula for $w$ first, then put in the numbers: $w = \\frac{P - 2l}{2} = \\frac{30 - 18}{2} = 6$.\n\nCheck: $2(9) + 2(6) = 18 + 12 = 30$.\n\nIn this lesson we use a given formula to find any of its quantities, and find how one quantity must change when another changes and the result stays the same.",
    "长方形的周长 $P = 2l + 2w = 30$，长 $l = 9$。先对 $w$ 解公式，再代入数值：$w = \\frac{P - 2l}{2} = \\frac{30 - 18}{2} = 6$。\n\n检验：$2(9) + 2(6) = 18 + 12 = 30$。\n\n本课我们用给定的公式求其中任一个量，并求出一个量变化而结果不变时另一个量必须如何变化。",
  ),
};

// ---------------------------------------------------------------------------
// Quadratic inequalities on number lines

/** QuadraticCase is the inequality (x - r)(x - s) op 0 with r < s. */
interface QuadraticCase {
  readonly r: number;
  readonly s: number;
  readonly inside: boolean;
  readonly closed: boolean;
}

/** quadraticCase picks a quadratic inequality with two integer roots. */
function quadraticCase(rng: Rng): QuadraticCase {
  const inside = rng.bool();
  const closed = rng.bool();
  if (rng.bool()) {
    const k = rng.int(2, 6);
    return { r: -k, s: k, inside, closed };
  }
  const r = rng.int(-5, 3);
  return { r, s: r + rng.int(2, 6), inside, closed };
}

/** inequalityOf writes the inequality of a case, as x² against a square when its roots are opposite. */
function inequalityOf({ r, s, inside, closed }: QuadraticCase): string {
  const op = inside ? (closed ? "\\le" : "<") : closed ? "\\ge" : ">";
  if (r === -s) return `x^{2} ${op} ${s * s}`;
  return `(${poly([1, "x"], [-r, ""])})(${poly([1, "x"], [-s, ""])}) ${op} 0`;
}

/** setOf is the solution set of a case. */
function setOf({ r, s, inside, closed }: QuadraticCase) {
  const lo = Q.of(r);
  const hi = Q.of(s);
  return inside
    ? [{ lo, hi, loClosed: closed, hiClosed: closed }]
    : [
        { lo: undefined, hi: lo, loClosed: false, hiClosed: closed },
        { lo: hi, hi: undefined, loClosed: closed, hiClosed: false },
      ];
}

/** lineWords describes the graph of a case in words. */
function lineWords({ r, s, inside, closed }: QuadraticCase): Text {
  const dot = closed ? t("Closed dots", "实心点在") : t("Open circles", "空心圈在");
  return inside
    ? t(`${dot.en} at $${r}$ and $${s}$, shaded between them`, `${dot["zh-CN"]} $${r}$ 和 $${s}$，两点之间涂色`)
    : t(`${dot.en} at $${r}$ and $${s}$, shaded outward from them`, `${dot["zh-CN"]} $${r}$ 和 $${s}$，向两点之外涂色`);
}

/** rootsWork shows how a quadratic inequality reaches its graph. */
function rootsWork(c: QuadraticCase): Text {
  const where = c.inside ? t("between the roots", "两根之间") : t("outside the roots", "两根之外");
  const sign = c.inside ? t("negative", "负") : t("positive", "正");
  const ends = c.closed
    ? t("included, so the dots are closed", "包含在内，所以用实心点")
    : t("excluded, so the circles are open", "不包含在内，所以用空心圈");
  return t(
    `The boundary values are $x = ${c.r}$ and $x = ${c.s}$. The upward parabola $${c.r === -c.s ? `x^{2} - ${c.s * c.s}` : `(${poly([1, "x"], [-c.r, ""])})(${poly([1, "x"], [-c.s, ""])})`}$ is ${sign.en} ${where.en}, and the boundary values are ${ends.en}.`,
    `边界值是 $x = ${c.r}$ 和 $x = ${c.s}$。开口向上的抛物线 $${c.r === -c.s ? `x^{2} - ${c.s * c.s}` : `(${poly([1, "x"], [-c.r, ""])})(${poly([1, "x"], [-c.s, ""])})`}$ 在${where["zh-CN"]}为${sign["zh-CN"]}，边界值${ends["zh-CN"]}。`,
  );
}

/** lineSolution works a case through to its graph in steps, and checks it at a point between the roots. */
function lineSolution(c: QuadraticCase): Text {
  const work = rootsWork(c);
  const graph = lineWords(c);
  const x = c.r + 1;
  const quad = c.r === -c.s ? `x^{2} - ${c.s * c.s}` : `(${poly([1, "x"], [-c.r, ""])})(${poly([1, "x"], [-c.s, ""])})`;
  return t(
    `**Step 1: the boundary values and the sign.** ${work.en}\n\n**Step 2: the graph.** ${graph.en}.\n\n**Check.** At $x = ${x}$, between the boundary values, $${quad}$ equals $${c.r + 1 - c.s}$, which is negative, so $x = ${x}$ ${c.inside ? "is" : "is not"} a solution, as the graph shows.`,
    `**第一步：边界值与符号。** ${work["zh-CN"]}\n\n**第二步：图形。** ${graph["zh-CN"]}。\n\n**检验。** 在两个边界值之间取 $x = ${x}$，$${quad}$ 等于 $${c.r + 1 - c.s}$，为负，所以 $x = ${x}$ ${c.inside ? "是" : "不是"}解，与图形相符。`,
  );
}

/** matchingSimpleQuadraticInequalitiesToNumberLines matches quadratic inequalities and the graphs of their solutions. */
export const matchingSimpleQuadraticInequalitiesToNumberLines: TopicDef = {
  ...topic(
    "matching-simple-quadratic-inequalities-to-number-lines",
    t("Matching Simple Quadratic Inequalities to Number Lines", "把简单二次不等式与数轴配对"),
    t(
      "Match a quadratic inequality with two real roots to the number line showing its solutions, in both directions.",
      "把有两个实根的二次不等式与表示其解的数轴相互配对。",
    ),
    ["solving-elementary-quadratic-inequalities", "representing-solutions-to-inequalities-on-number-lines"],
    ["HSA.REI.B.4"],
    [
      kp(
        "from-an-inequality-to-its-number-line",
        t("From an inequality to its number line", "由不等式到数轴"),
        t(
          "Find the two boundary values, where the quadratic equals zero. Since $x^{2} - 9$ opens upward, it is negative between its roots $-3$ and $3$ and positive outside them. So $x^{2} < 9$ is shaded between the two values, and $x^{2} > 9$ outward from them. Strict signs give open circles; $\\le$ and $\\ge$ give closed dots.\n\n> **Watch out.** $x^{2} > 9$ is not shaded between $-3$ and $3$: at $x = 0$, $0 > 9$ is false. Its solutions are $x < -3$ or $x > 3$.",
          "先求二次式等于零时的两个边界值。$x^{2} - 9$ 开口向上，在两根 $-3$ 和 $3$ 之间为负，在两根之外为正。所以 $x^{2} < 9$ 涂两点之间，$x^{2} > 9$ 向两点之外涂。严格不等号用空心圈，$\\le$ 和 $\\ge$ 用实心点。\n\n> **注意。** $x^{2} > 9$ 不是涂在 $-3$ 与 $3$ 之间：$x = 0$ 时 $0 > 9$ 不成立。它的解是 $x < -3$ 或 $x > 3$。",
        ),
        (rng) => {
          const c = quadraticCase(rng);
          const region = t(
            `The shading is wrong: $${inequalityOf(c)}$ holds ${c.inside ? "between" : "outside"} the boundary values, where the quadratic is ${c.inside ? "negative" : "positive"}.`,
            `涂色区域错了：$${inequalityOf(c)}$ 在两个边界值${c.inside ? "之间" : "之外"}成立，那里二次式为${c.inside ? "负" : "正"}。`,
          );
          const ends = t(
            c.closed
              ? "The ends are wrong: the inequality includes the boundary values, so the dots are closed."
              : "The ends are wrong: the inequality is strict, so the boundary values are left out with open circles.",
            c.closed ? "端点错了：不等式包含边界值，所以用实心点。" : "端点错了：不等式是严格的，边界值不包含在内，用空心圈。",
          );
          return reasoned(
            pickChoice(
              rng,
              t(
                `Which number line description matches the solutions of $${inequalityOf(c)}$?`,
                `哪一种数轴描述与 $${inequalityOf(c)}$ 的解相符？`,
              ),
              lineWords(c),
              [
                lineWords({ ...c, inside: !c.inside }),
                lineWords({ ...c, closed: !c.closed }),
                lineWords({ ...c, inside: !c.inside, closed: !c.closed }),
              ],
              lineSolution(c),
            ),
            [
              because(lineWords({ ...c, inside: !c.inside }), region.en, region["zh-CN"]),
              because(lineWords({ ...c, closed: !c.closed }), ends.en, ends["zh-CN"]),
              because(
                lineWords({ ...c, inside: !c.inside, closed: !c.closed }),
                `Both are wrong. ${region.en} ${ends.en}`,
                `两处都错了。${region["zh-CN"]}${ends["zh-CN"]}`,
              ),
            ],
          );
        },
      ),
      kp(
        "from-a-number-line-to-its-inequality",
        t("From a number line to its inequality", "由数轴到不等式"),
        t(
          "Read a number line in three steps. The two marked values are the roots, so they fix the quadratic. Shading between them means the quadratic is below zero, and shading outward means above zero. A closed dot adds the equal sign. Remember that $x^{2}$ is compared with the square of the marked value, not the value.\n\n> **Watch out.** Marked values $-4$ and $4$, shaded between with open circles, give $x^{2} < 16$, not $x^{2} < 4$: at $x = 3$, $9 < 4$ is false, yet $3$ is shaded.",
          "按三步读数轴。标出的两个值是根，由此确定二次式。涂在两点之间表示二次式小于零，向外涂表示大于零。实心点要加上等号。注意 $x^{2}$ 比较的是标记值的平方，而不是标记值本身。\n\n> **注意。** 标出 $-4$ 和 $4$、两点之间涂色且为空心圈时，不等式是 $x^{2} < 16$，不是 $x^{2} < 4$：$x = 3$ 已涂色，但 $9 < 4$ 不成立。",
        ),
        (rng) => {
          const c = quadraticCase(rng);
          const wrongRoots: string[] = [];
          if (c.r === -c.s) {
            const op = c.inside ? (c.closed ? "\\le" : "<") : c.closed ? "\\ge" : ">";
            wrongRoots.push(`x^{2} ${op} ${c.s}`);
          } else {
            const op = c.inside ? (c.closed ? "\\le" : "<") : c.closed ? "\\ge" : ">";
            wrongRoots.push(`(${poly([1, "x"], [c.r, ""])})(${poly([1, "x"], [c.s, ""])}) ${op} 0`);
          }
          const flipped = inequalityOf({ ...c, inside: !c.inside });
          const loose = inequalityOf({ ...c, closed: !c.closed });
          return {
            ...reasoned(
              pickChoice(
                rng,
                t("Which inequality has exactly the solutions graphed on the number line?", "哪个不等式的解恰好是数轴上所画的部分？"),
                math(inequalityOf(c)),
                [math(flipped), math(loose), math(wrongRoots[0] as string)],
                lineSolution(c),
              ),
              [
                [
                  math(flipped).en,
                  `Its solutions lie ${c.inside ? "outside" : "between"} the boundary values, but the graph is shaded ${c.inside ? "between them" : "outward from them"}.`,
                  `它的解在边界值${c.inside ? "之外" : "之间"}，但图中涂的是${c.inside ? "两点之间" : "两点之外"}。`,
                ],
                [
                  math(loose).en,
                  c.closed
                    ? "This inequality is strict, so its graph would have open circles; the graph has closed dots."
                    : "This inequality includes the boundary values, so its graph would have closed dots; the graph has open circles.",
                  c.closed
                    ? "这个不等式是严格的，图形应为空心圈；而图中是实心点。"
                    : "这个不等式包含边界值，图形应为实心点；而图中是空心圈。",
                ],
                [
                  math(wrongRoots[0] as string).en,
                  c.r === -c.s
                    ? `This compares $x^{2}$ with $${c.s}$ instead of $${c.s}^{2} = ${c.s * c.s}$, so its boundary values are $\\pm\\sqrt{${c.s}}$.`
                    : `The signs are wrong: this quadratic is zero at $${-c.r}$ and $${-c.s}$, not at $${c.r}$ and $${c.s}$.`,
                  c.r === -c.s
                    ? `这是把 $x^{2}$ 与 $${c.s}$ 比较，而应与 $${c.s}^{2} = ${c.s * c.s}$ 比较，所以它的边界值是 $\\pm\\sqrt{${c.s}}$。`
                    : `符号错了：这个二次式在 $${-c.r}$ 和 $${-c.s}$ 处为零，而不是在 $${c.r}$ 和 $${c.s}$ 处。`,
                ],
              ],
            ),
            figure: numberLineFigure(setOf(c), Math.min(c.r - 2, -1), Math.max(c.s + 2, 1)),
          };
        },
      ),
    ],
  ),
  intro: t(
    "Graph the solutions of $(x - 1)(x - 5) \\le 0$. The boundary values are $1$ and $5$. The parabola opens upward, so it is below zero between them, and $\\le$ includes them: closed dots at $1$ and $5$, shaded between.\n\nCheck: at $x = 3$, $(2)(-2) = -4 \\le 0$, so $3$ is a solution; at $x = 6$, $(5)(1) = 5$, so $6$ is not.\n\nIn this lesson we match a quadratic inequality with two real roots to the number line that shows its solutions, in both directions.",
    "在数轴上表示 $(x - 1)(x - 5) \\le 0$ 的解。边界值是 $1$ 和 $5$。抛物线开口向上，在两者之间小于零，且 $\\le$ 包含边界值：在 $1$ 和 $5$ 处画实心点，涂两点之间。\n\n检验：$x = 3$ 时 $(2)(-2) = -4 \\le 0$，所以 $3$ 是解；$x = 6$ 时 $(5)(1) = 5$，所以 $6$ 不是解。\n\n本课我们把有两个实根的二次不等式与表示其解的数轴相互配对。",
  ),
};

// ---------------------------------------------------------------------------
// Powers as radicals and in scientific notation

/** root writes the n-th root of x^m. */
const root = (n: number, m: number) => (n === 2 ? `\\sqrt{x^{${m}}}` : `\\sqrt[${n}]{x^{${m}}}`);

/** xPow writes x to a power, leaving out an exponent of 1. */
const xPow = (e: string) => (e === "1" ? "x" : `x^{${e}}`);

/** ten writes a power of ten, leaving out an exponent of 1. */
const ten = (e: number) => (e === 1 ? "10" : `10^{${e}}`);

/** simplifyingExponentialRadicalExpressions writes radicals of powers as single powers. */
export const simplifyingExponentialRadicalExpressions: TopicDef = {
  ...topic(
    "simplifying-exponential-radical-expressions",
    t("Simplifying Exponential Radical Expressions", "化简指数根式"),
    t(
      "Write a radical of a power, alone or combined with another power, as one power of the variable.",
      "把幂的根式，单独或与其他幂相乘除时，写成变量的一个幂。",
    ),
    ["act-exam-simplifying-rational-exponents", "rewriting-radical-expressions-using-the-laws-of-exponents"],
    ["HSN.RN.A.2"],
    [
      kp(
        "a-root-of-a-power-as-one-power",
        t("A root of a power as one power", "幂的根式写成一个幂"),
        t(
          "The $n$-th root is the power $\\frac{1}{n}$, and a power of a power multiplies exponents, so $\\sqrt[n]{x^{m}} = x^{m/n}$. The exponent inside goes on top and the index of the root goes on the bottom. For instance $\\sqrt[3]{x^{6}} = x^{2}$ and $\\sqrt{x^{3}} = x^{3/2}$, for positive $x$.\n\n> **Watch out.** $\\sqrt[3]{x^{6}}$ is $x^{2}$, not $x^{3}$ or $x^{1/2}$: the exponent $6$ is divided by the index $3$, not reduced by it or put under it.",
          "$n$ 次根就是 $\\frac{1}{n}$ 次幂，幂的乘方要把指数相乘，所以 $\\sqrt[n]{x^{m}} = x^{m/n}$。根号内的指数作分子，根指数作分母。例如对正数 $x$，$\\sqrt[3]{x^{6}} = x^{2}$，$\\sqrt{x^{3}} = x^{3/2}$。\n\n> **注意。** $\\sqrt[3]{x^{6}}$ 是 $x^{2}$，不是 $x^{3}$，也不是 $x^{1/2}$：指数 $6$ 要除以根指数 $3$，既不是减去它，也不是放到它下面。",
        ),
        (rng) => {
          const n = rng.pick([2, 3, 4, 5]);
          const m = rng.int(2, 12);
          return numberProblem({
            prompt: t(
              `For $x > 0$, the expression $${root(n, m)}$ equals $x^{k}$. What is $k$?`,
              `对 $x > 0$，表达式 $${root(n, m)}$ 等于 $x^{k}$。求 $k$。`,
            ),
            answer: Q.of(m, n),
            solveFor: "k",
            mistakes: [
              why(
                Q.of(n, m),
                `This turns the fraction upside down: the exponent inside, $${m}$, goes on top and the index $${n}$ on the bottom.`,
                `这里把分数颠倒了：根号内的指数 $${m}$ 作分子，根指数 $${n}$ 作分母。`,
              ),
              why(
                m - n,
                `This subtracts the index; a root divides the exponent by the index $${n}$.`,
                `这里减去了根指数；开方是把指数除以根指数 $${n}$。`,
              ),
              why(
                m * n,
                `This multiplies by the index; a root divides the exponent by the index $${n}$.`,
                `这里乘了根指数；开方是把指数除以根指数 $${n}$。`,
              ),
              why(
                m + n,
                `This adds the index; a root divides the exponent by the index $${n}$.`,
                `这里加上了根指数；开方是把指数除以根指数 $${n}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: write the root as a power.** A root of index $${n}$ is the power $\\frac{1}{${n}}$, so $${root(n, m)} = (x^{${m}})^{1/${n}}$.\n\n**Step 2: multiply the exponents.** A power of a power multiplies the exponents, so $k = ${m} \\cdot \\frac{1}{${n}} = ${fr(m, n)}$.\n\n**Check.** $(${xPow(fr(m, n))})^{${n}} = x^{${m}}$, the power under the root.`,
              `**第一步：把根式写成幂。** 根指数为 $${n}$ 的根就是 $\\frac{1}{${n}}$ 次幂，所以 $${root(n, m)} = (x^{${m}})^{1/${n}}$。\n\n**第二步：指数相乘。** 幂的乘方要把指数相乘，所以 $k = ${m} \\cdot \\frac{1}{${n}} = ${fr(m, n)}$。\n\n**检验。** $(${xPow(fr(m, n))})^{${n}} = x^{${m}}$，正是根号内的幂。`,
            ),
          });
        },
      ),
      kp(
        "a-root-combined-with-another-power",
        t("A root combined with another power", "根式与另一个幂相乘除"),
        t(
          "Once a radical is written as a power, the laws of exponents combine it with other powers of the same base: multiplying adds exponents and dividing subtracts them. So $\\sqrt{x^{3}} \\cdot x^{2} = x^{3/2} \\cdot x^{2} = x^{7/2}$ and $\\frac{x^{3}}{\\sqrt{x}} = x^{3 - 1/2} = x^{5/2}$.\n\n> **Watch out.** Multiplying powers adds the exponents, it does not multiply them: $x^{3/2} \\cdot x^{2} = x^{7/2}$, not $x^{3}$.",
          "根式写成幂之后，就可以用指数运算法则与同底数的幂合并：相乘时指数相加，相除时指数相减。所以 $\\sqrt{x^{3}} \\cdot x^{2} = x^{3/2} \\cdot x^{2} = x^{7/2}$，$\\frac{x^{3}}{\\sqrt{x}} = x^{3 - 1/2} = x^{5/2}$。\n\n> **注意。** 幂相乘时指数相加，而不是相乘：$x^{3/2} \\cdot x^{2} = x^{7/2}$，不是 $x^{3}$。",
        ),
        (rng) => {
          const n = rng.pick([2, 3, 4]);
          const m = rng.int(1, 9);
          const p = rng.int(2, 8);
          const times = rng.bool();
          const shown = times
            ? `${root(n, m).replace("x^{1}", "x")} \\cdot x^{${p}}`
            : `\\frac{x^{${p}}}{${root(n, m).replace("x^{1}", "x")}}`;
          const num = times ? p * n + m : p * n - m;
          return numberProblem({
            prompt: t(
              `For $x > 0$, the expression $${shown}$ equals $x^{k}$. What is $k$?`,
              `对 $x > 0$，表达式 $${shown}$ 等于 $x^{k}$。求 $k$。`,
            ),
            answer: Q.of(num, n),
            solveFor: "k",
            mistakes: [
              times
                ? why(
                    Q.of(p * m, n),
                    `This multiplies the exponents $${p}$ and $${fr(m, n)}$; multiplying powers adds them.`,
                    `这里把指数 $${p}$ 与 $${fr(m, n)}$ 相乘了；幂相乘时指数相加。`,
                  )
                : why(
                    Q.of(p * n + m, n),
                    `This adds the exponents; dividing powers subtracts them.`,
                    `这里把指数相加了；幂相除时指数相减。`,
                  ),
              why(
                Q.of(m, n),
                `This is only the exponent of the root; it must still be combined with $x^{${p}}$.`,
                `这只是根式的指数；还要与 $x^{${p}}$ 合并。`,
              ),
              times
                ? why(
                    Q.of(p + m, n),
                    `This divides $${p}$ by $${n}$ as well; only the root's exponent is divided: $${p} + \\frac{${m}}{${n}}$.`,
                    `这里把 $${p}$ 也除以了 $${n}$；只有根式的指数要除：$${p} + \\frac{${m}}{${n}}$。`,
                  )
                : why(
                    Q.of(p - m, n),
                    `This divides $${p}$ by $${n}$ as well; only the root's exponent is divided: $${p} - \\frac{${m}}{${n}}$.`,
                    `这里把 $${p}$ 也除以了 $${n}$；只有根式的指数要除：$${p} - \\frac{${m}}{${n}}$。`,
                  ),
              why(
                p + m,
                `This ignores the index of the root; the root's exponent is $${fr(m, n)}$, not $${m}$.`,
                `这里忽略了根指数；根式的指数是 $${fr(m, n)}$，不是 $${m}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: write the root as a power.** $${root(n, m).replace("x^{1}", "x")} = ${xPow(fr(m, n))}$.\n\n**Step 2: combine the exponents.** The powers are ${times ? "multiplied, so add" : "divided, so subtract"} the exponents:${steps(`k = ${p} ${times ? "+" : "-"} ${fr(m, n)} = ${fr(num, n)}`)}**Check.** Undo the step: $${fr(num, n)} ${times ? "-" : "+"} ${fr(m, n)} = ${p}$, the exponent of $x^{${p}}$.`,
              `**第一步：把根式写成幂。** $${root(n, m).replace("x^{1}", "x")} = ${xPow(fr(m, n))}$。\n\n**第二步：合并指数。** 两个幂相${times ? "乘，所以指数相加" : "除，所以指数相减"}：${steps(`k = ${p} ${times ? "+" : "-"} ${fr(m, n)} = ${fr(num, n)}`)}**检验。** 反过来算：$${fr(num, n)} ${times ? "-" : "+"} ${fr(m, n)} = ${p}$，正是 $x^{${p}}$ 的指数。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Write $\\sqrt{x^{5}} \\cdot x$ as one power of $x$, for $x > 0$. The square root is the power $\\frac{1}{2}$, so $\\sqrt{x^{5}} = x^{5/2}$. Multiplying adds exponents: $x^{5/2} \\cdot x = x^{5/2 + 1} = x^{7/2}$.\n\nCheck: $(x^{7/2})^{2} = x^{7}$, and $(\\sqrt{x^{5}} \\cdot x)^{2} = x^{5} \\cdot x^{2} = x^{7}$ too.\n\nIn this lesson we write a radical of a power, alone or combined with another power, as one power of the variable.",
    "对 $x > 0$，把 $\\sqrt{x^{5}} \\cdot x$ 写成 $x$ 的一个幂。平方根就是 $\\frac{1}{2}$ 次幂，所以 $\\sqrt{x^{5}} = x^{5/2}$。相乘时指数相加：$x^{5/2} \\cdot x = x^{5/2 + 1} = x^{7/2}$。\n\n检验：$(x^{7/2})^{2} = x^{7}$，而 $(\\sqrt{x^{5}} \\cdot x)^{2} = x^{5} \\cdot x^{2} = x^{7}$，两者相同。\n\n本课我们把幂的根式，单独或与其他幂相乘除时，写成变量的一个幂。",
  ),
};

/** decimal writes a whole number v with its decimal point moved lift places left, as the first factor of scientific notation. */
const decimal = (v: number, lift: number): string => {
  const s = String(v);
  return lift === 0 ? s : `${s.slice(0, s.length - lift)}.${s.slice(s.length - lift)}`.replace(/\.?0+$/, "");
};

/** usingScientificNotationWithExponentialValues writes powers and products of powers in scientific notation. */
export const usingScientificNotationWithExponentialValues: TopicDef = {
  ...topic(
    "using-scientific-notation-with-exponential-values",
    t("Using Scientific Notation With Exponential Values", "用科学记数法表示指数值"),
    t(
      "Write powers of numbers in scientific notation and products such as $2^{7} \\cdot 5^{5}$ by collecting factors of ten.",
      "用科学记数法表示数的幂，以及通过凑出 10 的因数表示 $2^{7} \\cdot 5^{5}$ 这样的积。",
    ),
    ["multiplying-numbers-in-scientific-notation", "the-power-of-product-rule-for-exponents"],
    ["8.EE.A.3"],
    [
      kp(
        "a-power-in-scientific-notation",
        t("A power in scientific notation", "幂的科学记数法"),
        t(
          "A power of a product is the product of the powers, so $(4 \\times 10^{3})^{2} = 16 \\times 10^{6}$. Scientific notation needs a first factor from $1$ up to $10$, so rewrite $16$ as $1.6 \\times 10$ and add one to the exponent: $1.6 \\times 10^{7}$. Forgetting this last step is the usual error.\n\n> **Watch out.** The exponents multiply, they do not add: $(3 \\times 10^{4})^{2}$ is $9 \\times 10^{8}$, not $9 \\times 10^{6}$.",
          "积的乘方等于乘方的积，所以 $(4 \\times 10^{3})^{2} = 16 \\times 10^{6}$。科学记数法要求前一个因数不小于 $1$ 且小于 $10$，所以把 $16$ 写成 $1.6 \\times 10$，指数再加一：$1.6 \\times 10^{7}$。常见错误就是漏了这最后一步。\n\n> **注意。** 指数要相乘，而不是相加：$(3 \\times 10^{4})^{2}$ 是 $9 \\times 10^{8}$，不是 $9 \\times 10^{6}$。",
        ),
        (rng) => {
          const a = rng.int(2, 9);
          const n = rng.int(2, 9);
          const p = rng.pick([2, 2, 3]);
          const v = a ** p;
          const lift = String(v).length - 1;
          return numberProblem({
            prompt: t(
              `The value of $(${a} \\times 10^{${n}})^{${p}}$ is written in scientific notation as $c \\times 10^{e}$. What is $e$?`,
              `把 $(${a} \\times 10^{${n}})^{${p}}$ 的值用科学记数法写成 $c \\times 10^{e}$。求 $e$。`,
            ),
            answer: p * n + lift,
            solveFor: "e",
            mistakes: [
              why(
                p * n + lift + 1,
                lift === 0
                  ? `$${v}$ is already below $10$, so nothing is added to the exponent $${p * n}$.`
                  : `$${v} = ${decimal(v, lift)} \\times ${ten(lift)}$ adds $${lift}$ to the exponent, not $${lift + 1}$.`,
                lift === 0
                  ? `$${v}$ 已小于 $10$，指数 $${p * n}$ 不用再加。`
                  : `$${v} = ${decimal(v, lift)} \\times ${ten(lift)}$ 使指数增加 $${lift}$，不是 $${lift + 1}$。`,
              ),
              why(
                n + p,
                `This adds the exponents $${n}$ and $${p}$; a power of a power multiplies them, $${p} \\cdot ${n} = ${p * n}$.`,
                `这里把指数 $${n}$ 与 $${p}$ 相加了；幂的乘方要把指数相乘，$${p} \\cdot ${n} = ${p * n}$。`,
              ),
              why(
                n ** p,
                `This raises $${n}$ to the power $${p}$; the exponent of $10^{${n}}$ is multiplied by $${p}$.`,
                `这里把 $${n}$ 乘方了 $${p}$ 次；$10^{${n}}$ 的指数应乘 $${p}$。`,
              ),
              lift === 0
                ? why(
                    p * n - 1,
                    `$${v}$ is already from $1$ up to $10$, so the exponent stays $${p * n}$; nothing is taken away.`,
                    `$${v}$ 已在 $1$ 到 $10$ 之间，指数仍是 $${p * n}$，不用减。`,
                  )
                : why(
                    p * n,
                    `This forgets that $${v}$ is $10$ or more; writing $${v} = ${decimal(v, lift)} \\times ${ten(lift)}$ adds $${lift}$ to the exponent.`,
                    `这里忘了 $${v}$ 不小于 $10$；写成 $${v} = ${decimal(v, lift)} \\times ${ten(lift)}$ 后指数要加 $${lift}$。`,
                  ),
            ].filter(firsts),
            solution: t(
              `**Step 1: raise each factor to the power $${p}$.**${steps(`(${a} \\times 10^{${n}})^{${p}} = ${v} \\times 10^{${p * n}}`)}**Step 2: adjust the first factor.** ${lift === 0 ? "The first factor is already below $10$" : `Write $${v} = ${decimal(v, lift)} \\times ${ten(lift)}$, which adds to the exponent of ten`}:${steps(`e = ${p * n}${lift ? ` + ${lift}` : ""} = ${p * n + lift}`)}**Check.** $${decimal(v, lift)}$ is from $1$ up to $10$, and $${decimal(v, lift)} \\times 10^{${p * n + lift}} = ${v} \\times 10^{${p * n}}$.`,
              `**第一步：每个因数都乘方 $${p}$ 次。**${steps(`(${a} \\times 10^{${n}})^{${p}} = ${v} \\times 10^{${p * n}}`)}**第二步：调整前一个因数。** ${lift === 0 ? "前一个因数已小于 $10$" : `写成 $${v} = ${decimal(v, lift)} \\times ${ten(lift)}$，10 的指数随之增加`}：${steps(`e = ${p * n}${lift ? ` + ${lift}` : ""} = ${p * n + lift}`)}**检验。** $${decimal(v, lift)}$ 在 $1$ 到 $10$ 之间，且 $${decimal(v, lift)} \\times 10^{${p * n + lift}} = ${v} \\times 10^{${p * n}}$。`,
            ),
          });
        },
      ),
      kp(
        "powers-of-two-and-five-make-tens",
        t("Powers of two and five make tens", "2 和 5 的幂凑成 10"),
        t(
          "Each pair of a factor $2$ and a factor $5$ makes a factor $10$. So in $2^{7} \\cdot 5^{5}$ pair off five of each to get $2^{2} \\cdot 10^{5} = 4 \\times 10^{5}$. The smaller exponent counts the tens, and the unpaired factors become the first factor of the scientific notation, adjusted if they reach $10$.\n\n> **Watch out.** $2^{6} \\cdot 5^{4}$ is not $10^{10}$: only four pairs make tens, so it is $2^{2} \\cdot 10^{4} = 4 \\times 10^{4}$.",
          "一个因数 $2$ 和一个因数 $5$ 配成一个因数 $10$。所以在 $2^{7} \\cdot 5^{5}$ 中，各取五个配对，得 $2^{2} \\cdot 10^{5} = 4 \\times 10^{5}$。较小的指数给出 10 的个数，没配对的因数成为科学记数法的前一个因数；如果它达到 $10$，还要再调整。\n\n> **注意。** $2^{6} \\cdot 5^{4}$ 不是 $10^{10}$：只有四对能凑成 10，所以它是 $2^{2} \\cdot 10^{4} = 4 \\times 10^{4}$。",
        ),
        (rng) => {
          const b = rng.int(3, 12);
          const c = rng.int(1, 4);
          const two = rng.bool();
          const rest = (two ? 2 : 5) ** c;
          const lift = String(rest).length - 1;
          const shown = two ? `2^{${b + c}} \\cdot 5^{${b}}` : `2^{${b}} \\cdot 5^{${b + c}}`;
          const answer = b + lift;
          return numberProblem({
            prompt: t(
              `The value of $${shown}$ is written in scientific notation as $d \\times 10^{e}$. What is $e$?`,
              `把 $${shown}$ 的值用科学记数法写成 $d \\times 10^{e}$。求 $e$。`,
            ),
            answer,
            solveFor: "e",
            mistakes: [
              why(
                b + c,
                `This counts every factor of the larger power as a ten; only the $${b}$ pairs make tens, and the leftover $${rest}$ is not a power of ten.`,
                `这里把较大幂的每个因数都当成了 10；只有 $${b}$ 对能凑成 10，剩下的 $${rest}$ 不是 10 的幂。`,
              ),
              why(
                2 * b + c,
                `This adds all the exponents, but $2^{x} \\cdot 5^{y}$ is not $10^{x + y}$; each ten needs one $2$ and one $5$.`,
                `这里把所有指数相加了，但 $2^{x} \\cdot 5^{y}$ 不是 $10^{x + y}$；每个 10 需要一个 $2$ 和一个 $5$。`,
              ),
              why(
                answer + 1,
                lift === 0
                  ? `$${rest}$ is already below $10$, so the exponent stays $${b}$.`
                  : `$${rest} = ${decimal(rest, lift)} \\times ${ten(lift)}$ adds $${lift}$ to the exponent, not $${lift + 1}$.`,
                lift === 0
                  ? `$${rest}$ 已小于 $10$，指数仍是 $${b}$。`
                  : `$${rest} = ${decimal(rest, lift)} \\times ${ten(lift)}$ 使指数增加 $${lift}$，不是 $${lift + 1}$。`,
              ),
              why(
                c,
                `This is the number of unpaired factors; the tens come from the $${b}$ pairs.`,
                `这是没配对的因数个数；10 的个数来自那 $${b}$ 对。`,
              ),
              lift === 0
                ? why(
                    b - 1,
                    `The $${b}$ pairs give $10^{${b}}$, and $${rest}$ is already below $10$, so nothing is taken away.`,
                    `$${b}$ 对给出 $10^{${b}}$，而 $${rest}$ 已小于 $10$，不用减。`,
                  )
                : why(
                    b,
                    `This forgets that the leftover $${rest}$ is $10$ or more; writing it as $${decimal(rest, lift)} \\times ${ten(lift)}$ adds $${lift}$.`,
                    `这里忘了剩下的 $${rest}$ 不小于 $10$；写成 $${decimal(rest, lift)} \\times ${ten(lift)}$ 后指数要加 $${lift}$。`,
                  ),
            ].filter(firsts),
            solution: t(
              `**Step 1: pair twos with fives.** Pair $${b}$ twos with $${b}$ fives to make $10^{${b}}$; the factors left over multiply to $${rest}$.\n\n**Step 2: write it in scientific notation.**${steps(`${shown} = ${rest} \\times 10^{${b}}${lift ? ` = ${rest / 10 ** lift} \\times 10^{${answer}}` : ""}`)}**Check.** $${decimal(rest, lift)}$ is from $1$ up to $10$, and $${decimal(rest, lift)} \\times 10^{${answer}} = ${rest} \\times 10^{${b}}$.`,
              `**第一步：把 2 与 5 配对。** 把 $${b}$ 个 $2$ 与 $${b}$ 个 $5$ 配对，得 $10^{${b}}$；剩下的因数之积是 $${rest}$。\n\n**第二步：写成科学记数法。**${steps(`${shown} = ${rest} \\times 10^{${b}}${lift ? ` = ${rest / 10 ** lift} \\times 10^{${answer}}` : ""}`)}**检验。** $${decimal(rest, lift)}$ 在 $1$ 到 $10$ 之间，且 $${decimal(rest, lift)} \\times 10^{${answer}} = ${rest} \\times 10^{${b}}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Write $(5 \\times 10^{3})^{2}$ in scientific notation. Square each factor: $25 \\times 10^{6}$. The first factor must be from $1$ up to $10$, so write $25 = 2.5 \\times 10$, and the value is $2.5 \\times 10^{7}$.\n\nCheck: $5000^{2} = 25\\,000\\,000$, which is $2.5 \\times 10^{7}$.\n\nIn this lesson we write powers of numbers, and products of powers of $2$ and $5$, in scientific notation.",
    "把 $(5 \\times 10^{3})^{2}$ 写成科学记数法。每个因数都平方：$25 \\times 10^{6}$。前一个因数要在 $1$ 到 $10$ 之间，所以把 $25$ 写成 $2.5 \\times 10$，结果是 $2.5 \\times 10^{7}$。\n\n检验：$5000^{2} = 25\\,000\\,000$，正是 $2.5 \\times 10^{7}$。\n\n本课我们用科学记数法表示数的幂，以及 $2$ 与 $5$ 的幂之积。",
  ),
};

// ---------------------------------------------------------------------------
// Impossible quotients

/** identifyingImpossibleCasesOfSymbolicQuotients decides what a quotient cannot equal and when an equation has no solution. */
export const identifyingImpossibleCasesOfSymbolicQuotients: TopicDef = {
  ...topic(
    "identifying-impossible-cases-of-symbolic-quotients",
    t("Identifying Impossible Cases of Symbolic Quotients", "判断符号商不可能的情形"),
    t(
      "Decide which values a quotient cannot take from the signs and sizes of its parts, and recognize a rational equation whose only candidate makes a denominator zero.",
      "由分子分母的符号和大小判断商不可能取哪些值，并识别唯一候选解使分母为零的分式方程。",
    ),
    ["rational-equations-with-one-fractional-term", "real-number-restrictions"],
    ["HSA.REI.A.2"],
    [
      kp(
        "values-a-quotient-cannot-take",
        t("Values a quotient cannot take", "商不可能取的值"),
        t(
          "A quotient of two numbers with the same sign is positive and one with opposite signs is negative. Sizes matter too: if $a > b > 0$, then $\\frac{a}{b} > 1$, and if $0 < a < b$, then $0 < \\frac{a}{b} < 1$. Any value breaking such a rule is impossible, however the numbers are chosen.\n\n> **Watch out.** When both numbers are negative, compare their sizes: if $a < b < 0$, say $a = -6$ and $b = -2$, then $\\frac{a}{b} = 3$, which is more than $1$, not less.",
          "同号两数的商为正，异号两数的商为负。大小也有影响：若 $a > b > 0$，则 $\\frac{a}{b} > 1$；若 $0 < a < b$，则 $0 < \\frac{a}{b} < 1$。违反这些规律的值，无论怎样取数都不可能出现。\n\n> **注意。** 两个数都为负时要比较绝对值：若 $a < b < 0$，比如 $a = -6$，$b = -2$，则 $\\frac{a}{b} = 3$，大于 $1$ 而不是小于 $1$。",
        ),
        (rng) => {
          const u = rng.int(2, 6);
          const v = rng.int(7, 12);
          const small = fr(u, v);
          const big = fr(v, u);
          const [a, b] = rng.pick([
            ["a", "b"],
            ["p", "q"],
            ["m", "n"],
            ["r", "s"],
            ["u", "v"],
            ["c", "d"],
          ] as const);
          const moreThanOne = t(
            "a number of larger size over one of smaller size with the same sign gives more than $1$",
            "同号时绝对值较大的数除以绝对值较小的数，商大于 $1$",
          );
          const belowOne = t(
            "a number of smaller size over one of larger size with the same sign gives a number between $0$ and $1$",
            "同号时绝对值较小的数除以绝对值较大的数，商在 $0$ 和 $1$ 之间",
          );
          const cases = [
            {
              when: `$${a} > 0$`,
              and: `$${b} < 0$`,
              bad: big,
              good: [`-${big}`, `-${small}`, "-1"],
              eg: [
                [v, -u],
                [u, -v],
                [1, -1],
              ],
              why: t("opposite signs give a negative quotient", "异号两数的商为负"),
            },
            {
              when: `$${a} < 0$`,
              and: `$${b} < 0$`,
              bad: `-${small}`,
              good: [small, big, "1"],
              eg: [
                [-u, -v],
                [-v, -u],
                [-1, -1],
              ],
              why: t("two negatives give a positive quotient", "两个负数的商为正"),
            },
            {
              when: `$${a} > ${b} > 0$`,
              and: "",
              bad: small,
              good: [big, `${u + 1}`, `${v}`],
              eg: [
                [v, u],
                [u + 1, 1],
                [v, 1],
              ],
              why: moreThanOne,
            },
            {
              when: `$${a} < ${b} < 0$`,
              and: "",
              bad: small,
              good: [big, `${u + 1}`, `${v}`],
              eg: [
                [-v, -u],
                [-(u + 1), -1],
                [-v, -1],
              ],
              why: moreThanOne,
            },
            {
              when: `$0 < ${a} < ${b}$`,
              and: "",
              bad: big,
              good: [small, fr(1, u + 7), fr(1, 2)],
              eg: [
                [u, v],
                [1, u + 7],
                [1, 2],
              ],
              why: belowOne,
            },
            {
              when: `$${b} < ${a} < 0$`,
              and: "",
              bad: big,
              good: [small, fr(1, u + 7), fr(1, 2)],
              eg: [
                [-u, -v],
                [-1, -(u + 7)],
                [-1, -2],
              ],
              why: belowOne,
            },
          ];
          const k = rng.pick(cases);
          const example = (i: number) => {
            const [x, y] = k.eg[i] as readonly number[];
            return `$${a} = ${x}$ and $${b} = ${y}$ give $\\frac{${a}}{${b}} = ${k.good[i]}$`;
          };
          const exampleZh = (i: number) => {
            const [x, y] = k.eg[i] as readonly number[];
            return `$${a} = ${x}$，$${b} = ${y}$ 时 $\\frac{${a}}{${b}} = ${k.good[i]}$`;
          };
          return reasoned(
            pickChoice(
              rng,
              t(
                `If ${k.when}${k.and && ` and ${k.and}`}, which of these cannot be the value of $\\frac{${a}}{${b}}$?`,
                `若 ${k.when}${k.and && ` 且 ${k.and}`}，下列哪个不可能是 $\\frac{${a}}{${b}}$ 的值？`,
              ),
              math(k.bad),
              k.good.map(math),
              t(
                `**Step 1: the rule the condition forces.** Under this condition, ${k.why.en}.\n\n**Step 2: the value that breaks it.** The value $${k.bad}$ breaks this rule, so it is impossible.\n\n**Check.** The other values can occur: for instance, ${example(0)}, which obeys the rule.`,
                `**第一步：条件所决定的规律。** 在这个条件下，${k.why["zh-CN"]}。\n\n**第二步：违反规律的值。** $${k.bad}$ 违反这一规律，所以不可能。\n\n**检验。** 其他值都能取到：例如 ${exampleZh(0)}，符合这一规律。`,
              ),
            ),
            k.good.map((g, i) => because(math(g), `This is possible: ${example(i)}.`, `这是可能的：${exampleZh(i)}。`)),
          );
        },
      ),
      kp(
        "an-equation-whose-candidate-is-not-allowed",
        t("An equation whose candidate is not allowed", "候选解不被允许的方程"),
        t(
          "In $\\frac{x + a}{x - b} = \\frac{c}{x - b}$ the denominators match, so the numerators must be equal: $x + a = c$. But $x = b$ makes both denominators zero, and division by zero is undefined. So if the candidate is $b$, the equation has no solution at all. Always check a candidate against the denominators.\n\n> **Watch out.** In $\\frac{x + 1}{x - 3} = \\frac{4}{x - 3}$, the candidate $x = 3$ is not a solution: it makes both denominators zero, so the equation has no solution at all.",
          "在 $\\frac{x + a}{x - b} = \\frac{c}{x - b}$ 中分母相同，所以分子必须相等：$x + a = c$。但 $x = b$ 会使两个分母为零，而除以零没有意义。所以如果候选解恰好是 $b$，方程就没有解。候选解一定要代回分母检验。\n\n> **注意。** 在 $\\frac{x + 1}{x - 3} = \\frac{4}{x - 3}$ 中，候选解 $x = 3$ 不是解：它使两个分母都为零，所以方程根本无解。",
        ),
        (rng) => {
          const a = rng.pick([1, 2, 3, 4, 5, 6, -1, -2, -3, -4]);
          const b = rng.pick([1, 2, 3, 4, 5, 6, 7]);
          const blocked = rng.bool();
          const x = blocked ? b : b + rng.pick([1, 2, 3, 4, -1, -2, -9]);
          const c = x + a;
          const eq = `\\frac{${poly([1, "x"], [a, ""])}}{${poly([1, "x"], [-b, ""])}} = \\frac{${c}}{${poly([1, "x"], [-b, ""])}}`;
          const none = t(`No solution, since the only candidate makes a denominator zero`, `无解，因为唯一的候选解使分母为零`);
          const all = t(`Every real number except $${b}$`, `除 $${b}$ 以外的所有实数`);
          const at = (v: number) => t(`$x = ${v}$ only`, `只有 $x = ${v}$`);
          const den = poly([1, "x"], [-b, ""]);
          return reasoned(
            pickChoice(
              rng,
              t(`Which describes the solutions of $${eq}$?`, `下面哪一项描述了 $${eq}$ 的解？`),
              blocked ? none : at(x),
              blocked ? [at(b), all, at(c + a)] : [none, at(b), all, at(c + a)],
              t(
                `**Step 1: set the numerators equal.** The denominators match, so the numerators must be equal, which gives $x = ${c} ${a < 0 ? "+" : "-"} ${Math.abs(a)} = ${x}$.\n\n**Step 2: test the candidate against the denominator.** ${blocked ? `That value makes the denominator $${den}$ zero, so it must be rejected and no solution remains.` : `That value keeps the denominator nonzero, so it is the solution.`}\n\n**Check.** ${blocked ? `At $x = ${b}$ the left side would be $\\frac{${b + a}}{0}$, which is not defined.` : `At $x = ${x}$ both sides equal $\\frac{${c}}{${x - b}}$.`}`,
                `**第一步：令分子相等。** 分母相同，所以分子必须相等，得 $x = ${c} ${a < 0 ? "+" : "-"} ${Math.abs(a)} = ${x}$。\n\n**第二步：用分母检验候选解。** ${blocked ? `这个值使分母 $${den}$ 为零，必须舍去，因此方程无解。` : "这个值不使分母为零，所以它就是解。"}\n\n**检验。** ${blocked ? `$x = ${b}$ 时左边会是 $\\frac{${b + a}}{0}$，没有意义。` : `$x = ${x}$ 时两边都等于 $\\frac{${c}}{${x - b}}$。`}`,
              ),
            ),
            [
              because(
                none,
                `The candidate $x = ${x}$ keeps the denominator $${den}$ nonzero, so it is a solution.`,
                `候选解 $x = ${x}$ 不使分母 $${den}$ 为零，所以它是解。`,
              ),
              because(
                at(b),
                blocked
                  ? `$x = ${b}$ is the candidate, but it makes $${den}$ zero, so it must be rejected.`
                  : `$x = ${b}$ makes the denominator $${den}$ zero, so it can never be a solution.`,
                blocked ? `$x = ${b}$ 是候选解，但它使 $${den}$ 为零，必须舍去。` : `$x = ${b}$ 使分母 $${den}$ 为零，不可能是解。`,
              ),
              because(
                all,
                `Only $x = ${x}$ makes the numerators equal; every other value gives two different fractions.`,
                `只有 $x = ${x}$ 使分子相等；其他任何值都使两边是不同的分数。`,
              ),
              because(
                at(c + a),
                `This moves $${a}$ to the other side with the wrong sign: $${poly([1, "x"], [a, ""])} = ${c}$ gives $x = ${x}$.`,
                `这里移项时 $${a}$ 的符号错了：由 $${poly([1, "x"], [a, ""])} = ${c}$ 得 $x = ${x}$。`,
              ),
            ],
          );
        },
      ),
    ],
  ),
  intro: t(
    "Solve $\\frac{x + 2}{x - 5} = \\frac{7}{x - 5}$. The denominators match, so the numerators must be equal: $x + 2 = 7$, so $x = 5$. But $x = 5$ makes both denominators zero, so it is rejected, and the equation has no solution.\n\nCheck: at $x = 5$ the left side is $\\frac{7}{0}$, which is not defined; at any other $x$, $x + 2 \\ne 7$, so the two sides differ.\n\nIn this lesson we decide which values a quotient cannot take from the signs and sizes of its parts, and recognize a rational equation whose only candidate makes a denominator zero.",
    "解方程 $\\frac{x + 2}{x - 5} = \\frac{7}{x - 5}$。分母相同，所以分子必须相等：$x + 2 = 7$，$x = 5$。但 $x = 5$ 使两个分母都为零，必须舍去，所以方程无解。\n\n检验：$x = 5$ 时左边是 $\\frac{7}{0}$，没有意义；$x$ 取其他值时 $x + 2 \\ne 7$，两边不相等。\n\n本课我们由分子分母的符号和大小判断商不可能取哪些值，并识别唯一候选解使分母为零的分式方程。",
  ),
};

// ---------------------------------------------------------------------------
// Trigonometric identities

const triples: readonly (readonly [number, number, number])[] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
];

/** reasoningWithTrigonometricIdentities combines the Pythagorean identity, quadrants and the sum formula. */
export const reasoningWithTrigonometricIdentities: TopicDef = {
  ...topic(
    "reasoning-with-trigonometric-identities",
    t("Reasoning With Trigonometric Identities", "运用三角恒等式推理"),
    t(
      "Use the Pythagorean identity with a quadrant to find a missing ratio, and the sum formula for cosine to combine two angles given only by ratios.",
      "结合象限用毕达哥拉斯恒等式求未知比值，并用余弦和角公式合并只由比值给出的两个角。",
    ),
    ["the-sum-and-difference-formulas-for-cosine"],
    ["HSF.TF.C.8", "HSF.TF.C.9"],
    [
      kp(
        "a-missing-ratio-from-the-identity-and-a-quadrant",
        t("A missing ratio from the identity and a quadrant", "由恒等式和象限求未知比值"),
        t(
          "The identity $\\sin^{2}\\theta + \\cos^{2}\\theta = 1$ gives the size of the missing ratio but not its sign, because taking a square root leaves $\\pm$. The quadrant settles the sign: sine is positive in quadrants I and II, cosine in quadrants I and IV, and tangent in quadrants I and III.\n\n> **Watch out.** In quadrant II with $\\sin\\theta = \\frac{3}{5}$, $\\cos\\theta$ is $-\\frac{4}{5}$, not $\\frac{4}{5}$: the identity gives only the size, and cosine is negative in quadrant II.",
          "恒等式 $\\sin^{2}\\theta + \\cos^{2}\\theta = 1$ 给出未知比值的大小，但不给出符号，因为开平方后有 $\\pm$。符号由象限决定：正弦在第一、二象限为正，余弦在第一、四象限为正，正切在第一、三象限为正。\n\n> **注意。** 在第二象限且 $\\sin\\theta = \\frac{3}{5}$ 时，$\\cos\\theta$ 是 $-\\frac{4}{5}$，不是 $\\frac{4}{5}$：恒等式只给出大小，而余弦在第二象限为负。",
        ),
        (rng) => {
          const [a, b, c] = rng.pick(triples) as readonly [number, number, number];
          const q = rng.pick([1, 2, 3, 4]);
          const sinS = q <= 2 ? 1 : -1;
          const cosS = q === 1 || q === 4 ? 1 : -1;
          const givenSin = rng.bool();
          const quad = ["I", "II", "III", "IV"][q - 1] as string;
          const quadZh = ["一", "二", "三", "四"][q - 1] as string;
          const given = givenSin ? `\\sin\\theta = ${fr(sinS * a, c)}` : `\\cos\\theta = ${fr(cosS * b, c)}`;
          const want = rng.bool() ? (givenSin ? "cos" : "sin") : "tan";
          const answer = want === "cos" ? Q.of(cosS * b, c) : want === "sin" ? Q.of(sinS * a, c) : Q.of(sinS * cosS * a, b);
          const other = want === "tan" ? (givenSin ? `\\cos\\theta = ${fr(cosS * b, c)}` : `\\sin\\theta = ${fr(sinS * a, c)}`) : "";
          const size = givenSin ? b : a;
          return numberProblem({
            prompt: t(
              `An angle $\\theta$ lies in quadrant ${quad} and $${given}$. What is the value of $\\${want}\\theta$?`,
              `角 $\\theta$ 在第${quadZh}象限，且 $${given}$。求 $\\${want}\\theta$ 的值。`,
            ),
            answer,
            mistakes: [
              why(
                answer.neg(),
                `The sign is wrong: in quadrant ${quad}, $\\${want}\\theta$ is ${answer.sign() > 0 ? "positive" : "negative"}.`,
                `符号错了：在第${quadZh}象限，$\\${want}\\theta$ 为${answer.sign() > 0 ? "正" : "负"}。`,
              ),
              why(
                Q.of(a, b),
                `$\\frac{${a}}{${b}}$ is the size of $\\tan\\theta$${want === "tan" ? ", with the wrong sign" : `, not of $\\${want}\\theta$`}.`,
                `$\\frac{${a}}{${b}}$ 是 $\\tan\\theta$ 的大小${want === "tan" ? "，但符号错了" : `，不是 $\\${want}\\theta$ 的`}。`,
              ),
              why(
                Q.of(b, a),
                `This divides the other way: $\\frac{${b}}{${a}}$ is the size of $\\frac{\\cos\\theta}{\\sin\\theta}$, not of $\\${want}\\theta$.`,
                `这里除反了：$\\frac{${b}}{${a}}$ 是 $\\frac{\\cos\\theta}{\\sin\\theta}$ 的大小，不是 $\\${want}\\theta$ 的。`,
              ),
              why(
                Q.of(c, size),
                `This turns the ratio upside down: the hypotenuse $${c}$ belongs in the denominator.`,
                `这里把比值颠倒了：斜边 $${c}$ 应在分母。`,
              ),
              why(
                Q.of(-b, a),
                `$\\frac{${b}}{${a}}$ in size is $\\frac{\\cos\\theta}{\\sin\\theta}$, the reciprocal of the tangent, not $\\${want}\\theta$.`,
                `$\\frac{${b}}{${a}}$ 的大小是 $\\frac{\\cos\\theta}{\\sin\\theta}$，即正切的倒数，不是 $\\${want}\\theta$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the size from the identity.** The other ratio has size $\\frac{${size}}{${c}}$, because $${c}^2 - ${givenSin ? a : b}^2 = ${size}^2$.\n\n**Step 2: the sign from the quadrant.** In quadrant ${quad}, sine is ${sinS > 0 ? "positive" : "negative"} and cosine is ${cosS > 0 ? "positive" : "negative"}.${steps(want === "tan" ? `${other}, \\quad \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = ${answer.toLatex()}` : `\\${want}\\theta = ${answer.toLatex()}`)}**Check.** $\\left(${fr(sinS * a, c)}\\right)^{2} + \\left(${fr(cosS * b, c)}\\right)^{2} = \\frac{${a * a} + ${b * b}}{${c * c}} = 1$.`,
              `**第一步：由恒等式求大小。** 另一个比值的大小是 $\\frac{${size}}{${c}}$，因为 $${c}^2 - ${givenSin ? a : b}^2 = ${size}^2$。\n\n**第二步：由象限定符号。** 在第${quadZh}象限，正弦为${sinS > 0 ? "正" : "负"}，余弦为${cosS > 0 ? "正" : "负"}。${steps(want === "tan" ? `${other}, \\quad \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = ${answer.toLatex()}` : `\\${want}\\theta = ${answer.toLatex()}`)}**检验。** $\\left(${fr(sinS * a, c)}\\right)^{2} + \\left(${fr(cosS * b, c)}\\right)^{2} = \\frac{${a * a} + ${b * b}}{${c * c}} = 1$。`,
            ),
          });
        },
      ),
      kp(
        "cosine-of-a-sum-from-given-ratios",
        t("Cosine of a sum from given ratios", "由已知比值求和角的余弦"),
        t(
          "To find $\\cos(A + B)$ without the angles, use $\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B$. The formula needs all four ratios, so first find the missing ones from the Pythagorean identity. For acute angles every ratio is positive. Note the minus sign for a sum and the plus sign for a difference.\n\n> **Watch out.** $\\cos(A + B)$ is not $\\cos A + \\cos B$: for $A = B = 60^{\\circ}$, $\\cos 120^{\\circ} = -\\frac{1}{2}$, but $\\cos 60^{\\circ} + \\cos 60^{\\circ} = 1$.",
          "不知道角时求 $\\cos(A + B)$，要用 $\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B$。公式需要四个比值，所以先用毕达哥拉斯恒等式求出缺少的比值。锐角的所有比值都是正的。注意和角公式中是减号，差角公式中是加号。\n\n> **注意。** $\\cos(A + B)$ 不等于 $\\cos A + \\cos B$：当 $A = B = 60^{\\circ}$ 时，$\\cos 120^{\\circ} = -\\frac{1}{2}$，而 $\\cos 60^{\\circ} + \\cos 60^{\\circ} = 1$。",
        ),
        (rng) => {
          const [a, b, c] = rng.pick(triples) as readonly [number, number, number];
          const [d, e, f] = rng.pick(triples.filter((x) => x[2] !== c)) as readonly [number, number, number];
          const sum = rng.bool();
          const op = sum ? "+" : "-";
          const num = sum ? b * e - a * d : b * e + a * d;
          const den = c * f;
          return numberProblem({
            prompt: t(
              `Angles $A$ and $B$ are acute, with $\\sin A = ${fr(a, c)}$ and $\\cos B = ${fr(e, f)}$. What is the value of $\\cos(A ${op} B)$?`,
              `$A$ 和 $B$ 都是锐角，$\\sin A = ${fr(a, c)}$，$\\cos B = ${fr(e, f)}$。求 $\\cos(A ${op} B)$ 的值。`,
            ),
            answer: Q.of(num, den),
            mistakes: [
              why(
                Q.of(sum ? b * e + a * d : b * e - a * d, den),
                `The sign between the products is wrong: $\\cos(A ${op} B)$ has a ${sum ? "minus" : "plus"} sign there.`,
                `两个乘积之间的符号错了：$\\cos(A ${op} B)$ 中应是${sum ? "减号" : "加号"}。`,
              ),
              why(
                Q.of(a * e + b * d, den),
                `This pairs the ratios as $\\sin A\\cos B + \\cos A\\sin B$, which is $\\sin(A + B)$, not a cosine.`,
                `这是把比值配成了 $\\sin A\\cos B + \\cos A\\sin B$，那是 $\\sin(A + B)$，不是余弦。`,
              ),
              why(
                Q.of(a * e, den),
                `This multiplies only the two given ratios; the formula also needs the missing ones, $\\cos A$ and $\\sin B$.`,
                `这里只把两个已知比值相乘；公式还需要缺少的 $\\cos A$ 和 $\\sin B$。`,
              ),
              why(
                Q.of(b + e, c + f),
                `This adds tops and bottoms of fractions; the cosine of ${sum ? "a sum" : "a difference"} comes from the formula, not from adding ratios.`,
                `这里把分子分母分别相加；${sum ? "和" : "差"}角的余弦要用公式求，不能把比值相加。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the missing ratios.** The identity gives $\\cos A = ${fr(b, c)}$ and $\\sin B = ${fr(d, f)}$, both positive because the angles are acute.\n\n**Step 2: the formula.** Put all four ratios in:${steps(`\\cos(A ${op} B) = ${fr(b, c)} \\cdot ${fr(e, f)} ${sum ? "-" : "+"} ${fr(a, c)} \\cdot ${fr(d, f)} = ${fr(num, den)}`)}**Check.** $${a}^{2} + ${b}^{2} = ${c}^{2}$ and $${d}^{2} + ${e}^{2} = ${f}^{2}$, so the missing ratios are right, and the result lies between $-1$ and $1$.`,
              `**第一步：缺少的比值。** 由恒等式得 $\\cos A = ${fr(b, c)}$，$\\sin B = ${fr(d, f)}$，因为都是锐角，所以都为正。\n\n**第二步：代入公式。** 把四个比值代入：${steps(`\\cos(A ${op} B) = ${fr(b, c)} \\cdot ${fr(e, f)} ${sum ? "-" : "+"} ${fr(a, c)} \\cdot ${fr(d, f)} = ${fr(num, den)}`)}**检验。** $${a}^{2} + ${b}^{2} = ${c}^{2}$，$${d}^{2} + ${e}^{2} = ${f}^{2}$，所以缺少的比值正确，且结果在 $-1$ 与 $1$ 之间。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Angle $\\theta$ is in quadrant II and $\\sin\\theta = \\frac{5}{13}$. The identity gives $\\cos^{2}\\theta = 1 - \\frac{25}{169} = \\frac{144}{169}$, so $\\cos\\theta = \\pm\\frac{12}{13}$. Cosine is negative in quadrant II, so $\\cos\\theta = -\\frac{12}{13}$.\n\nCheck: $\\left(\\frac{5}{13}\\right)^{2} + \\left(-\\frac{12}{13}\\right)^{2} = \\frac{25 + 144}{169} = 1$.\n\nIn this lesson we use the Pythagorean identity with a quadrant to find a missing ratio, and the sum and difference formulas for cosine to combine two angles given only by ratios.",
    "角 $\\theta$ 在第二象限，且 $\\sin\\theta = \\frac{5}{13}$。由恒等式，$\\cos^{2}\\theta = 1 - \\frac{25}{169} = \\frac{144}{169}$，所以 $\\cos\\theta = \\pm\\frac{12}{13}$。余弦在第二象限为负，所以 $\\cos\\theta = -\\frac{12}{13}$。\n\n检验：$\\left(\\frac{5}{13}\\right)^{2} + \\left(-\\frac{12}{13}\\right)^{2} = \\frac{25 + 144}{169} = 1$。\n\n本课我们结合象限用毕达哥拉斯恒等式求未知比值，并用余弦的和角、差角公式合并只由比值给出的两个角。",
  ),
};

// ---------------------------------------------------------------------------
// Function representations

/** reasoningFromFunctionRepresentations reads functions given by tables, alone and with a rule. */
export const reasoningFromFunctionRepresentations: TopicDef = {
  ...topic(
    "reasoning-from-function-representations",
    t("Reasoning From Function Representations", "由函数的表示形式推理"),
    t(
      "Read values, inputs and compositions from a function given by a table, and combine a table with a rule.",
      "从用表格给出的函数中读取函数值、自变量和复合值，并把表格与解析式结合使用。",
    ),
    ["function-composition"],
    ["HSF.IF.A.2", "HSF.BF.A.1c"],
    [
      kp(
        "reading-values-and-inputs-from-a-table",
        t("Reading values and inputs from a table", "从表格读取函数值和自变量"),
        t(
          "In a function table, $f(a)$ is found by locating $a$ in the input row and reading the entry below it. To solve $f(x) = v$, go the other way: find $v$ in the output row and read the input above. For $f(f(a))$, read $f(a)$ first, then use that result as a new input.\n\n> **Watch out.** $f(f(2))$ is not $f(2)^{2}$: if $f(2) = 5$, then $f(f(2)) = f(5)$, which is read from the table again.",
          "在函数表中求 $f(a)$，要在自变量一行找到 $a$，读出它下方的值。解 $f(x) = v$ 则反过来：在函数值一行找到 $v$，读出上方的自变量。求 $f(f(a))$ 时，先读出 $f(a)$，再把结果作为新的自变量。\n\n> **注意。** $f(f(2))$ 不是 $f(2)^{2}$：若 $f(2) = 5$，则 $f(f(2)) = f(5)$，要再从表格中读出。",
        ),
        (rng) => {
          const xs = [1, 2, 3, 4, 5, 6];
          const ys = rng.shuffle(xs).map((v) => v);
          const at = (x: number) => ys[x - 1] as number;
          const shown = table("x", "f(x)", xs, ys);
          const a = rng.pick(xs);
          const b = rng.pick(xs.filter((v) => v !== a));
          const form = rng.int(0, 2);
          if (form === 0) {
            const answer = at(at(a));
            return numberProblem({
              prompt: t(
                `The table defines the function $f$.${shown}What is $f(f(${a}))$?`,
                `表格定义了函数 $f$。${shown}求 $f(f(${a}))$。`,
              ),
              answer,
              mistakes: [
                why(
                  at(a),
                  `This is $f(${a})$, only the inner step; apply $f$ again, to $${at(a)}$.`,
                  `这是 $f(${a})$，只算了内层；还要对 $${at(a)}$ 再用一次 $f$。`,
                ),
                why(
                  xs.find((x) => at(x) === a) as number,
                  `This reads the table backward: it is the input whose output is $${a}$.`,
                  `这是把表格倒着读了：它是函数值为 $${a}$ 的自变量。`,
                ),
                why(a, `This is the starting input, not $f(f(${a}))$.`, `这是起始的自变量，不是 $f(f(${a}))$。`),
                why(
                  at(a) * at(a),
                  `$f(f(${a}))$ means applying $f$ twice, not squaring $f(${a})$.`,
                  `$f(f(${a}))$ 是连用两次 $f$，不是把 $f(${a})$ 平方。`,
                ),
                why(
                  answer + 1,
                  `The entry under $${at(a)}$ is $${answer}$; this misreads it.`,
                  `$${at(a)}$ 下方的值是 $${answer}$；这里读错了。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the inner value.** $f(${a}) = ${at(a)}$.\n\n**Step 2: use it as the new input.** $f(${at(a)}) = ${answer}$.\n\n**Check.** Under $${a}$ the table shows $${at(a)}$, and under $${at(a)}$ it shows $${answer}$.`,
                `**第一步：内层的值。** $f(${a}) = ${at(a)}$。\n\n**第二步：把它作为新的自变量。** $f(${at(a)}) = ${answer}$。\n\n**检验。** 表中 $${a}$ 下方是 $${at(a)}$，$${at(a)}$ 下方是 $${answer}$。`,
              ),
            });
          }
          if (form === 1) {
            const v = at(a);
            return numberProblem({
              prompt: t(
                `The table defines the function $f$.${shown}For which value of $x$ is $f(x) = ${at(a)}$?`,
                `表格定义了函数 $f$。${shown}当 $x$ 取何值时 $f(x) = ${at(a)}$？`,
              ),
              answer: a,
              solveFor: "x",
              mistakes: [
                why(
                  at(v),
                  `This is $f(${v})$, which treats $${v}$ as an input; here $${v}$ is the output.`,
                  `这是 $f(${v})$，把 $${v}$ 当成了自变量；这里 $${v}$ 是函数值。`,
                ),
                ...[v === a ? at(a) + 1 : v, (a % 6) + 1].map((w) =>
                  why(
                    w,
                    `The output $${v}$ sits under the input $${a}$, not $${w}$.`,
                    `函数值 $${v}$ 在自变量 $${a}$ 的下方，不在 $${w}$ 的下方。`,
                  ),
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: find the output.** The output is given, so find $${v}$ in the bottom row.\n\n**Step 2: read the input above it.** $x = ${a}$.\n\n**Check.** $f(${a}) = ${v}$, as required.`,
                `**第一步：找到函数值。** 已知函数值，所以在下面一行找到 $${v}$。\n\n**第二步：读出上方的自变量。** $x = ${a}$。\n\n**检验。** $f(${a}) = ${v}$，符合要求。`,
              ),
            });
          }
          const answer = at(a) - 2 * at(b);
          return numberProblem({
            prompt: t(
              `The table defines the function $f$.${shown}What is $f(${a}) - 2f(${b})$?`,
              `表格定义了函数 $f$。${shown}求 $f(${a}) - 2f(${b})$。`,
            ),
            answer,
            mistakes: [
              why(
                a - 2 * b,
                `This uses the inputs $${a}$ and $${b}$ instead of the outputs read from the table.`,
                `这里用的是自变量 $${a}$ 和 $${b}$，而不是从表格读出的函数值。`,
              ),
              2 * b > 6
                ? why(
                    at(a) - at(b),
                    `This subtracts $f(${b})$ only once; $2f(${b})$ is twice it.`,
                    `这里只减了一次 $f(${b})$；$2f(${b})$ 是它的两倍。`,
                  )
                : why(
                    at(a) - at(2 * b),
                    `$2f(${b})$ is twice the output $f(${b})$, not $f(${2 * b})$.`,
                    `$2f(${b})$ 是函数值 $f(${b})$ 的两倍，不是 $f(${2 * b})$。`,
                  ),
              why(
                at(a) - 2 * b,
                `This doubles the input $${b}$ instead of its output $f(${b}) = ${at(b)}$.`,
                `这里把自变量 $${b}$ 乘了 $2$，而应把函数值 $f(${b}) = ${at(b)}$ 乘 $2$。`,
              ),
              why(2 * at(b) - at(a), `This subtracts in the wrong order.`, `这里减的顺序反了。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: read each value from the table.** $f(${a}) = ${at(a)}$ and $f(${b}) = ${at(b)}$.\n\n**Step 2: compute.** $${at(a)} - 2(${at(b)}) = ${answer}$.\n\n**Check.** Adding back: $${answer} + 2(${at(b)}) = ${at(a)}$, which is $f(${a})$.`,
              `**第一步：从表格读出各值。** $f(${a}) = ${at(a)}$，$f(${b}) = ${at(b)}$。\n\n**第二步：计算。** $${at(a)} - 2(${at(b)}) = ${answer}$。\n\n**检验。** 加回去：$${answer} + 2(${at(b)}) = ${at(a)}$，正是 $f(${a})$。`,
            ),
          });
        },
      ),
      kp(
        "combining-a-table-with-a-rule",
        t("Combining a table with a rule", "把表格与解析式结合"),
        t(
          "Two functions may be given in different ways, one by a table and one by a rule. To find $g(f(a))$, read $f(a)$ from the table and put the result into the rule. To find $f(g(a))$, evaluate the rule first and look its output up in the table. The order of the letters decides which comes first.\n\n> **Watch out.** $g(f(1))$ and $f(g(1))$ are usually different: with $f(1) = 4$ and $g(x) = 2x$, $g(f(1)) = 8$, while $f(g(1)) = f(2)$ must be read from the table.",
          "两个函数可能用不同方式给出：一个用表格，一个用解析式。求 $g(f(a))$ 时，先从表格读出 $f(a)$，再把结果代入解析式。求 $f(g(a))$ 时，先计算解析式，再到表格中查它的结果。字母的先后决定运算的先后。\n\n> **注意。** $g(f(1))$ 与 $f(g(1))$ 通常不同：若 $f(1) = 4$，$g(x) = 2x$，则 $g(f(1)) = 8$，而 $f(g(1)) = f(2)$ 要从表格中读出。",
        ),
        (rng) => {
          const xs = [-2, -1, 0, 1, 2, 3];
          const ys = xs.map(() => rng.int(-6, 9));
          const at = (x: number) => ys[xs.indexOf(x)] as number;
          const shown = table("x", "f(x)", xs, ys);
          const m = rng.pick([2, 3, -2, 4, -3]);
          const c = rng.int(-5, 5);
          const rule = poly([m, "x"], [c, ""]);
          const g = (x: number) => m * x + c;
          if (rng.bool()) {
            const a = rng.pick(xs);
            const answer = g(at(a));
            return numberProblem({
              prompt: t(
                `The table defines $f$, and $g(x) = ${rule}$.${shown}What is $g(f(${a}))$?`,
                `表格定义了 $f$，且 $g(x) = ${rule}$。${shown}求 $g(f(${a}))$。`,
              ),
              answer,
              mistakes: [
                why(
                  g(a),
                  `This applies $g$ to $${a}$ directly and skips $f$; $f$ is the inner function.`,
                  `这里直接对 $${a}$ 用了 $g$，跳过了 $f$；$f$ 是内层函数。`,
                ),
                why(at(a), `This is $f(${a})$, only the inner step; put it into $g$.`, `这是 $f(${a})$，只算了内层；还要代入 $g$。`),
                why(
                  g(a) + at(a),
                  `This adds $g(${a})$ and $f(${a})$; a composition puts one output into the other function.`,
                  `这里把 $g(${a})$ 与 $f(${a})$ 相加了；复合是把一个函数的结果代入另一个函数。`,
                ),
                why(at(a) * m, `This leaves out the constant term of $g$.`, `这里漏了 $g$ 的常数项。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: the inner function.** $f$ is inside, so read it first: $f(${a}) = ${at(a)}$.\n\n**Step 2: the outer function.** $g(${at(a)}) = ${m}(${at(a)}) ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${answer}$.\n\n**Check.** $${m} \\cdot ${paren(at(a))} = ${m * at(a)}$, and $${m * at(a)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${answer}$.`,
                `**第一步：内层函数。** $f$ 在内层，先读出：$f(${a}) = ${at(a)}$。\n\n**第二步：外层函数。** $g(${at(a)}) = ${m}(${at(a)}) ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${answer}$。\n\n**检验。** $${m} \\cdot ${paren(at(a))} = ${m * at(a)}$，且 $${m * at(a)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${answer}$。`,
              ),
            });
          }
          const target = rng.pick(xs);
          const a = rng.int(-3, 3);
          const d = target - m * a;
          const rule2 = poly([m, "x"], [d, ""]);
          const answer = at(target);
          return numberProblem({
            prompt: t(
              `The table defines $f$, and $g(x) = ${rule2}$.${shown}What is $f(g(${a}))$?`,
              `表格定义了 $f$，且 $g(x) = ${rule2}$。${shown}求 $f(g(${a}))$。`,
            ),
            answer,
            mistakes: [
              why(
                target,
                `This is $g(${a})$, only the inner step; look it up in the table.`,
                `这是 $g(${a})$，只算了内层；还要到表格中查。`,
              ),
              why(
                m * answer + d,
                `This applies $g$ to a table value, the wrong order; $f(g(${a}))$ applies $g$ first.`,
                `这里把 $g$ 用在了表格值上，顺序反了；$f(g(${a}))$ 要先用 $g$。`,
              ),
              xs.includes(a)
                ? why(at(a), `This looks up $${a}$ in the table and skips $g$.`, `这里直接在表格中查 $${a}$，跳过了 $g$。`)
                : why(
                    target + 1,
                    `The entry under $${target}$ is $${answer}$, not this.`,
                    `$${target}$ 下方的值是 $${answer}$，不是这个数。`,
                  ),
              why(
                answer + 1,
                `The entry under $${target}$ is $${answer}$; this misreads it.`,
                `$${target}$ 下方的值是 $${answer}$；这里读错了。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the inner function.** $g$ is inside, so evaluate it first: $g(${a}) = ${target}$.\n\n**Step 2: the outer function.** Look up that input in the table: $f(${target}) = ${answer}$.\n\n**Check.** $g(${a}) = ${m * a} ${d < 0 ? "-" : "+"} ${Math.abs(d)} = ${target}$, and the table gives $f(${target}) = ${answer}$.`,
              `**第一步：内层函数。** $g$ 在内层，先计算：$g(${a}) = ${target}$。\n\n**第二步：外层函数。** 在表格中查这个自变量：$f(${target}) = ${answer}$。\n\n**检验。** $g(${a}) = ${m * a} ${d < 0 ? "-" : "+"} ${Math.abs(d)} = ${target}$，表格给出 $f(${target}) = ${answer}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A table gives $f(1) = 4$, $f(2) = 6$ and $f(4) = 3$. Then $f(f(1)) = f(4) = 3$: read $f(1)$ first, then use $4$ as a new input. With $g(x) = 2x + 1$, $g(f(2)) = g(6) = 13$.\n\nCheck: working from the inside each time, $f(1) = 4$ and $f(4) = 3$; and $2(6) + 1 = 13$.\n\nIn this lesson we read values, inputs and compositions from a function given by a table, and combine a table with a rule.",
    "表格给出 $f(1) = 4$，$f(2) = 6$，$f(4) = 3$。于是 $f(f(1)) = f(4) = 3$：先读出 $f(1)$，再把 $4$ 作为新的自变量。若 $g(x) = 2x + 1$，则 $g(f(2)) = g(6) = 13$。\n\n检验：每次都从内向外，$f(1) = 4$，$f(4) = 3$；且 $2(6) + 1 = 13$。\n\n本课我们从用表格给出的函数中读取函数值、自变量和复合值，并把表格与解析式结合使用。",
  ),
};

// ---------------------------------------------------------------------------
// Logarithm statements

/** solvingForAnUnknownInALogarithmStatement finds an argument, a base or a value of a logarithm from its statement. */
export const solvingForAnUnknownInALogarithmStatement: TopicDef = {
  ...topic(
    "solving-for-an-unknown-in-a-logarithm-statement",
    t("Solving for an Unknown in a Logarithm Statement", "求对数式中的未知量"),
    t(
      "Rewrite $\\log_{b} N = k$ as $b^{k} = N$ to find an unknown argument, base or value of a logarithm.",
      "把 $\\log_{b} N = k$ 改写成 $b^{k} = N$，求对数的未知真数、底数或对数值。",
    ),
    ["evaluating-logarithms"],
    ["HSF.BF.B.5"],
    [
      kp(
        "an-unknown-argument",
        t("An unknown argument", "未知的真数"),
        t(
          "The statement $\\log_{b} N = k$ says exactly that $b^{k} = N$: a logarithm is the exponent. So when the argument is unknown, the exponential form computes it directly. For $\\log_{3}(x + 2) = 4$, the argument is $3^{4} = 81$, so $x + 2 = 81$ and $x = 79$.\n\n> **Watch out.** $\\log_{2} x = 5$ gives $x = 2^{5} = 32$, not $2 \\cdot 5 = 10$ or $5^{2} = 25$.",
          "$\\log_{b} N = k$ 正是说 $b^{k} = N$：对数就是指数。所以真数未知时，用指数形式可以直接算出。对 $\\log_{3}(x + 2) = 4$，真数是 $3^{4} = 81$，所以 $x + 2 = 81$，$x = 79$。\n\n> **注意。** 由 $\\log_{2} x = 5$ 得 $x = 2^{5} = 32$，不是 $2 \\cdot 5 = 10$，也不是 $5^{2} = 25$。",
        ),
        (rng) => {
          const b = rng.pick([2, 3, 4, 5, 6, 10]);
          const k = b === 10 ? rng.int(1, 3) : rng.int(2, b === 2 ? 6 : 3);
          const c = rng.pick([0, 0, rng.int(1, 9), -rng.int(1, 9)]);
          const inner = c === 0 ? "x" : `(${poly([1, "x"], [c, ""])})`;
          const answer = b ** k - c;
          return numberProblem({
            prompt: t(`Solve $\\log_{${b}} ${inner} = ${k}$.`, `解方程 $\\log_{${b}} ${inner} = ${k}$。`),
            answer,
            solveFor: "x",
            mistakes: [
              why(
                b * k - c,
                `This multiplies $${b}$ by $${k}$; the argument is $${b}^{${k}} = ${b ** k}$.`,
                `这里把 $${b}$ 乘了 $${k}$；真数是 $${b}^{${k}} = ${b ** k}$。`,
              ),
              why(
                k ** b - c,
                `This swaps the base and the exponent: the argument is $${b}^{${k}}$, not $${k}^{${b}}$.`,
                `这里把底数和指数对调了：真数是 $${b}^{${k}}$，不是 $${k}^{${b}}$。`,
              ),
              why(b ** k + c, `This moves $${c}$ to the other side with the wrong sign.`, `这里移项时 $${c}$ 的符号错了。`),
              c === 0
                ? why(b ** k + 1, `$${b}^{${k}} = ${b ** k}$; this is one more.`, `$${b}^{${k}} = ${b ** k}$；这个数多了 $1$。`)
                : why(
                    b ** k,
                    `This is the argument $${poly([1, "x"], [c, ""])}$, not $x$; ${c > 0 ? "subtract" : "add"} $${Math.abs(c)}$ as well.`,
                    `这是真数 $${poly([1, "x"], [c, ""])}$，不是 $x$；还要${c > 0 ? "减去" : "加上"} $${Math.abs(c)}$。`,
                  ),
            ].filter(firsts),
            solution: t(
              `**Step 1: write the statement as a power.** A logarithm is an exponent, so the statement says that $${b}$ to the power $${k}$ equals the argument.\n\n**Step 2: solve.**${steps(`${c === 0 ? "x" : poly([1, "x"], [c, ""])} = ${b}^{${k}} = ${b ** k}`, ...(c === 0 ? [] : [`x = ${answer}`]))}**Check.** The argument at $x = ${answer}$ is $${b ** k}$, and $\\log_{${b}} ${b ** k} = ${k}$ because $${b}^{${k}} = ${b ** k}$.`,
              `**第一步：把式子写成幂的形式。** 对数就是指数，所以这个式子说明 $${b}$ 的 $${k}$ 次幂等于真数。\n\n**第二步：求解。**${steps(`${c === 0 ? "x" : poly([1, "x"], [c, ""])} = ${b}^{${k}} = ${b ** k}`, ...(c === 0 ? [] : [`x = ${answer}`]))}**检验。** $x = ${answer}$ 时真数是 $${b ** k}$，因为 $${b}^{${k}} = ${b ** k}$，所以 $\\log_{${b}} ${b ** k} = ${k}$。`,
            ),
          });
        },
      ),
      kp(
        "an-unknown-base-or-value",
        t("An unknown base or value", "未知的底数或对数值"),
        t(
          "When the base is unknown in $\\log_{x} N = k$, solve $x^{k} = N$ by taking the $k$-th root, keeping the positive base. When the value is unknown in $\\log_{b} N = x$, solve $b^{x} = N$ by writing both numbers as powers of one base. For $\\log_{4} 8 = x$, $2^{2x} = 2^{3}$ gives $x = \\frac{3}{2}$.\n\n> **Watch out.** $\\log_{x} 49 = 2$ gives $x = 7$, not $-7$: a base must be positive, even though $(-7)^{2} = 49$ too.",
          "$\\log_{x} N = k$ 中底数未知时，解 $x^{k} = N$，开 $k$ 次方并取正的底数。$\\log_{b} N = x$ 中对数值未知时，解 $b^{x} = N$，把两个数写成同一底数的幂。对 $\\log_{4} 8 = x$，由 $2^{2x} = 2^{3}$ 得 $x = \\frac{3}{2}$。\n\n> **注意。** 由 $\\log_{x} 49 = 2$ 得 $x = 7$，不是 $-7$：底数必须为正，尽管 $(-7)^{2}$ 也等于 $49$。",
        ),
        (rng) => {
          if (rng.bool()) {
            const b = rng.int(2, 9);
            const k = rng.pick([2, 3, b <= 3 ? 4 : 2]);
            const N = b ** k;
            return numberProblem({
              prompt: t(`Solve $\\log_{x} ${N} = ${k}$.`, `解方程 $\\log_{x} ${N} = ${k}$。`),
              answer: b,
              solveFor: "x",
              mistakes: [
                why(
                  Q.of(N, k),
                  `This divides $${N}$ by $${k}$; a power is undone by a root, not by division.`,
                  `这里把 $${N}$ 除以了 $${k}$；乘方要用开方来消去，不能用除法。`,
                ),
                why(
                  N * k,
                  `This multiplies $${N}$ by $${k}$; a power is undone by a root.`,
                  `这里把 $${N}$ 乘了 $${k}$；乘方要用开方来消去。`,
                ),
                why(N ** 2, `This squares $${N}$; a power is undone by a root.`, `这里把 $${N}$ 平方了；乘方要用开方来消去。`),
                why(k, `This is the value of the logarithm, not its base.`, `这是对数的值，不是底数。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: write the statement as a power.**${steps(`x^{${k}} = ${N}`)}**Step 2: take the root.** A base must be positive:${steps(`x = ${b}`)}**Check.** $${b}^{${k}} = ${N}$, so $\\log_{${b}} ${N} = ${k}$.`,
                `**第一步：把式子写成幂的形式。**${steps(`x^{${k}} = ${N}`)}**第二步：开方。** 底数必须为正：${steps(`x = ${b}`)}**检验。** $${b}^{${k}} = ${N}$，所以 $\\log_{${b}} ${N} = ${k}$。`,
              ),
            });
          }
          const r = rng.pick([2, 3, 5]);
          const p = rng.int(1, 4);
          const q = rng.pick([-3, -2, -1, 1, 2, 3, 4, 5].filter((v) => v !== p && (r !== 2 || Math.abs(v) <= 5)));
          const b = r ** p;
          const shownN = q > 0 ? `${r ** q}` : `\\frac{1}{${r ** -q}}`;
          return numberProblem({
            prompt: t(`Solve $\\log_{${b}} ${shownN} = x$.`, `解方程 $\\log_{${b}} ${shownN} = x$。`),
            answer: Q.of(q, p),
            solveFor: "x",
            mistakes: [
              why(
                Q.of(p, q),
                `This turns the fraction upside down: $${p}x = ${q}$ gives $x = ${fr(q, p)}$.`,
                `这里把分数颠倒了：由 $${p}x = ${q}$ 得 $x = ${fr(q, p)}$。`,
              ),
              why(
                Q.of(-q, p),
                `The sign is wrong: $${shownN} = ${r}^{${q}}$, with exponent $${q}$.`,
                `符号错了：$${shownN} = ${r}^{${q}}$，指数是 $${q}$。`,
              ),
              why(
                q,
                `This is the exponent on the base $${r}$; the base here is $${b} = ${r}^{${p}}$, so divide by $${p}$.`,
                `这是以 $${r}$ 为底的指数；这里的底数是 $${b} = ${r}^{${p}}$，还要除以 $${p}$。`,
              ),
              why(
                Q.of(r ** Math.abs(q), b),
                `This divides the two numbers; a logarithm is an exponent, not a quotient.`,
                `这里把两个数相除了；对数是指数，不是商。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: write both numbers as powers of $${r}$.** $${b} = ${r}^{${p}}$ and $${shownN} = ${r}^{${q}}$, so the statement says:${steps(`${r}^{${p}x} = ${r}^{${q}}`)}**Step 2: equate the exponents.** Powers of one base are equal only when their exponents are:${steps(`x = ${fr(q, p)}`)}**Check.** $${b}^{${fr(q, p)}} = \\left(${r}^{${p}}\\right)^{${fr(q, p)}} = ${r}^{${q}} = ${shownN}$.`,
              `**第一步：把两个数都写成 $${r}$ 的幂。** $${b} = ${r}^{${p}}$，$${shownN} = ${r}^{${q}}$，所以式子是：${steps(`${r}^{${p}x} = ${r}^{${q}}`)}**第二步：令指数相等。** 同底数的幂相等时指数相等：${steps(`x = ${fr(q, p)}`)}**检验。** $${b}^{${fr(q, p)}} = \\left(${r}^{${p}}\\right)^{${fr(q, p)}} = ${r}^{${q}} = ${shownN}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Solve $\\log_{2}(x - 3) = 5$. A logarithm is an exponent, so the statement says $2^{5} = x - 3$. Then $x - 3 = 32$ and $x = 35$.\n\nCheck: $\\log_{2}(35 - 3) = \\log_{2} 32 = 5$, because $2^{5} = 32$.\n\nIn this lesson we rewrite $\\log_{b} N = k$ as $b^{k} = N$ to find an unknown argument, base or value of a logarithm.",
    "解方程 $\\log_{2}(x - 3) = 5$。对数就是指数，所以这个式子说明 $2^{5} = x - 3$。于是 $x - 3 = 32$，$x = 35$。\n\n检验：$\\log_{2}(35 - 3) = \\log_{2} 32 = 5$，因为 $2^{5} = 32$。\n\n本课我们把 $\\log_{b} N = k$ 改写成 $b^{k} = N$，求对数的未知真数、底数或对数值。",
  ),
};

// ---------------------------------------------------------------------------
// Geometric sequences

/** findingTermsAndInfiniteSumsOfGeometricSequences finds terms and infinite sums when the ratio is a fraction. */
export const findingTermsAndInfiniteSumsOfGeometricSequences: TopicDef = {
  ...topic(
    "finding-terms-and-infinite-sums-of-geometric-sequences",
    t("Finding Terms and Infinite Sums of Geometric Sequences", "求等比数列的项与无穷和"),
    t(
      "Find a later term of a geometric sequence with a fractional ratio, and find or use the sum of all its terms.",
      "求公比为分数的等比数列的后面某一项，并求出或运用它所有项的和。",
    ),
    ["the-sum-of-a-finite-geometric-series"],
    ["HSF.BF.A.2", "HSA.SSE.B.4"],
    [
      kp(
        "a-later-term-with-a-fractional-ratio",
        t("A later term with a fractional ratio", "公比为分数时后面的项"),
        t(
          "The ratio $r$ is any term divided by the term before it, and the $n$-th term is $a_{n} = a_{1}r^{n - 1}$, because reaching term $n$ takes $n - 1$ multiplications. For $48, 24, 12, \\dots$ the ratio is $\\frac{1}{2}$, so $a_{5} = 48\\left(\\frac{1}{2}\\right)^{4} = 3$. A negative ratio makes the signs alternate.\n\n> **Watch out.** Term $5$ of $48, 24, 12, \\dots$ uses $\\left(\\frac{1}{2}\\right)^{4}$, not $\\left(\\frac{1}{2}\\right)^{5}$: $48\\left(\\frac{1}{2}\\right)^{5} = \\frac{3}{2}$ is term $6$.",
          "公比 $r$ 是任一项除以它的前一项，第 $n$ 项是 $a_{n} = a_{1}r^{n - 1}$，因为到第 $n$ 项要乘 $n - 1$ 次。对 $48, 24, 12, \\dots$，公比是 $\\frac{1}{2}$，所以 $a_{5} = 48\\left(\\frac{1}{2}\\right)^{4} = 3$。公比为负时符号交替。\n\n> **注意。** $48, 24, 12, \\dots$ 的第 $5$ 项用 $\\left(\\frac{1}{2}\\right)^{4}$，不是 $\\left(\\frac{1}{2}\\right)^{5}$：$48\\left(\\frac{1}{2}\\right)^{5} = \\frac{3}{2}$ 是第 $6$ 项。",
        ),
        (rng) => {
          const d = rng.pick([2, 3]);
          const s = rng.pick([1, -1]);
          const m = rng.int(1, 7);
          const n = rng.int(4, d === 2 ? 7 : 5);
          const a1 = m * d ** (n - 1);
          const term = (i: number) => (a1 * s ** (i - 1)) / d ** (i - 1);
          const answer = term(n);
          return numberProblem({
            prompt: t(
              `A geometric sequence begins $${term(1)}, ${term(2)}, ${term(3)}, \\dots$. What is its term number $${n}$?`,
              `一个等比数列开头是 $${term(1)}, ${term(2)}, ${term(3)}, \\dots$。求它的第 $${n}$ 项。`,
            ),
            answer,
            mistakes: [
              why(
                term(n - 1),
                `This is term $${n - 1}$, with $${n - 2}$ multiplications; term $${n}$ needs $${n - 1}$.`,
                `这是第 $${n - 1}$ 项，只乘了 $${n - 2}$ 次；第 $${n}$ 项要乘 $${n - 1}$ 次。`,
              ),
              why(
                -answer,
                s < 0
                  ? `The sign is wrong: with a negative ratio the signs alternate, and term $${n}$ has the sign of term $1$ times $(-1)^{${n - 1}}$.`
                  : "The sign is wrong: with a positive ratio and a positive first term, every term is positive.",
                s < 0
                  ? `符号错了：公比为负时符号交替，第 $${n}$ 项的符号是第 $1$ 项的符号乘 $(-1)^{${n - 1}}$。`
                  : "符号错了：公比和首项都为正时，每一项都为正。",
              ),
              why(
                Q.of(a1 * s ** n, d ** n),
                `This raises the ratio to the power $${n}$, which gives term $${n + 1}$; term $${n}$ uses $r^{${n - 1}}$.`,
                `这里把公比乘方了 $${n}$ 次，得到的是第 $${n + 1}$ 项；第 $${n}$ 项用 $r^{${n - 1}}$。`,
              ),
              why(
                Q.of(a1, d * n),
                `This divides by $${d} \\cdot ${n}$; the ratio is applied as a power, $${d}^{${n - 1}}$.`,
                `这里除以了 $${d} \\cdot ${n}$；公比要按乘方来用，即 $${d}^{${n - 1}}$。`,
              ),
              why(
                term(2) - (n - 2) * (term(1) - term(2)),
                `This subtracts the same amount each time, as if the sequence were arithmetic; a geometric sequence multiplies by the ratio.`,
                `这是每次减去相同的数，好像数列是等差的；等比数列每次乘公比。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the ratio.** The ratio is $${term(2)} \\div ${paren(term(1))} = ${fr(s, d)}$, since each term is that multiple of the one before it.\n\n**Step 2: the term.** Term $${n}$ takes $${n - 1}$ multiplications:${steps(`a_{${n}} = ${a1}\\left(${fr(s, d)}\\right)^{${n - 1}} = ${answer}`)}**Check.** Multiplying by $${fr(s, d)}$ again and again gives $${Array.from({ length: n }, (_, i) => term(i + 1)).join(", ")}$.`,
              `**第一步：公比。** 公比是 $${term(2)} \\div ${paren(term(1))} = ${fr(s, d)}$，因为每一项都是前一项的这么多倍。\n\n**第二步：求项。** 第 $${n}$ 项要乘 $${n - 1}$ 次：${steps(`a_{${n}} = ${a1}\\left(${fr(s, d)}\\right)^{${n - 1}} = ${answer}`)}**检验。** 一次次乘 $${fr(s, d)}$，依次得到 $${Array.from({ length: n }, (_, i) => term(i + 1)).join(", ")}$。`,
            ),
          });
        },
      ),
      kp(
        "the-sum-of-all-the-terms",
        t("The sum of all the terms", "所有项的和"),
        t(
          "When $|r| < 1$, the partial sums of a geometric series approach $S = \\frac{a_{1}}{1 - r}$, because the leftover $r^{n}$ shrinks to zero. So $12 + 6 + 3 + \\dots = \\frac{12}{1 - 1/2} = 24$. The same equation can be solved for $a_{1}$ or for $r$ when the sum is what is known.\n\n> **Watch out.** The sum of $12 + 6 + 3 + \\dots$ is $\\frac{12}{1 - \\frac{1}{2}} = 24$, not $\\frac{12}{1 + \\frac{1}{2}} = 8$: the denominator is one minus the ratio.",
          "当 $|r| < 1$ 时，等比级数的部分和趋近于 $S = \\frac{a_{1}}{1 - r}$，因为余下的 $r^{n}$ 趋于零。所以 $12 + 6 + 3 + \\dots = \\frac{12}{1 - 1/2} = 24$。已知和时，同一个等式也可以用来求 $a_{1}$ 或 $r$。\n\n> **注意。** $12 + 6 + 3 + \\dots$ 的和是 $\\frac{12}{1 - \\frac{1}{2}} = 24$，不是 $\\frac{12}{1 + \\frac{1}{2}} = 8$：分母是一减公比。",
        ),
        (rng) => {
          const [p, q] = rng.pick([
            [1, 2],
            [1, 3],
            [2, 3],
            [1, 4],
            [3, 4],
            [1, 5],
            [2, 5],
            [-1, 2],
            [-1, 3],
          ] as const);
          const a = rng.int(2, 30);
          const S = Q.of(a * q, q - p);
          if (rng.bool()) {
            return numberProblem({
              prompt: t(
                `An infinite geometric series has first term $${a}$ and common ratio $${fr(p, q)}$. What is its sum?`,
                `一个无穷等比级数的首项是 $${a}$，公比是 $${fr(p, q)}$。求它的和。`,
              ),
              answer: S,
              mistakes: [
                why(
                  Q.of(a * q, q + p),
                  `This divides by one plus the ratio; the sum is $\\frac{a_{1}}{1 - r}$.`,
                  `这里除以的是一加公比；和是 $\\frac{a_{1}}{1 - r}$。`,
                ),
                why(
                  Q.of(a * p, q - p),
                  `This is $\\frac{a_{1}r}{1 - r}$, the sum without the first term.`,
                  `这是 $\\frac{a_{1}r}{1 - r}$，即去掉首项后的和。`,
                ),
                why(
                  Q.of(a * (q - p), q),
                  `This multiplies by one minus the ratio instead of dividing by it.`,
                  `这里乘了一减公比，而应除以它。`,
                ),
                why(Q.of(a * q, p), `This divides by the ratio instead of by one minus the ratio.`, `这里除以的是公比，而应除以一减公比。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: the sum exists.** The ratio $${fr(p, q)}$ has size below $1$, so the partial sums approach a limit.\n\n**Step 2: the formula.** The sum is the first term over one minus the ratio:${steps(`S = \\frac{${a}}{1 - \\left(${fr(p, q)}\\right)} = ${S.toLatex()}`)}**Check.** $${S.toLatex()} \\cdot ${fr(q - p, q)} = ${a}$, the first term.`,
                `**第一步：和存在。** 公比 $${fr(p, q)}$ 的绝对值小于 $1$，所以部分和趋于一个极限。\n\n**第二步：用公式。** 和等于首项除以一减公比：${steps(`S = \\frac{${a}}{1 - \\left(${fr(p, q)}\\right)} = ${S.toLatex()}`)}**检验。** $${S.toLatex()} \\cdot ${fr(q - p, q)} = ${a}$，正是首项。`,
              ),
            });
          }
          return numberProblem({
            prompt: t(
              `An infinite geometric series has common ratio $${fr(p, q)}$ and sum $${S.toLatex()}$. What is its first term?`,
              `一个无穷等比级数的公比是 $${fr(p, q)}$，和是 $${S.toLatex()}$。求它的首项。`,
            ),
            answer: a,
            mistakes: [
              why(S, `This is the sum, not the first term; multiply it by one minus the ratio.`, `这是和，不是首项；还要乘一减公比。`),
              why(
                Q.of(a * q * q, (q - p) * (q - p)),
                `This divides the sum by one minus the ratio again instead of multiplying.`,
                `这里又把和除以了一减公比，而应乘它。`,
              ),
              why(Q.of(a * p, q - p), `This is $S \\cdot r$; the first term is $S(1 - r)$.`, `这是 $S \\cdot r$；首项是 $S(1 - r)$。`),
              why(
                a + 1,
                `$${S.toLatex()} \\cdot ${fr(q - p, q)} = ${a}$; this is one more.`,
                `$${S.toLatex()} \\cdot ${fr(q - p, q)} = ${a}$；这个数多了 $1$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: solve the formula for the first term.** Multiply both sides of $S = \\frac{a_{1}}{1 - r}$ by $1 - r$: $a_{1} = S(1 - r)$.\n\n**Step 2: put in the numbers.**${steps(`a_{1} = ${S.toLatex()} \\cdot ${fr(q - p, q)} = ${a}`)}**Check.** $\\frac{${a}}{1 - \\left(${fr(p, q)}\\right)} = ${S.toLatex()}$, the given sum.`,
              `**第一步：从公式解出首项。** 把 $S = \\frac{a_{1}}{1 - r}$ 两边同乘 $1 - r$：$a_{1} = S(1 - r)$。\n\n**第二步：代入数值。**${steps(`a_{1} = ${S.toLatex()} \\cdot ${fr(q - p, q)} = ${a}`)}**检验。** $\\frac{${a}}{1 - \\left(${fr(p, q)}\\right)} = ${S.toLatex()}$，正是已知的和。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Find the sum of $18 + 6 + 2 + \\dots$. The ratio is $\\frac{6}{18} = \\frac{1}{3}$, whose size is below $1$, so the sum exists: $S = \\frac{18}{1 - \\frac{1}{3}} = 18 \\cdot \\frac{3}{2} = 27$.\n\nCheck: the partial sums $18, 24, 26, 26\\frac{2}{3}, \\dots$ get closer and closer to $27$.\n\nIn this lesson we find a later term of a geometric sequence with a fractional ratio, and find or use the sum of all its terms.",
    "求 $18 + 6 + 2 + \\dots$ 的和。公比是 $\\frac{6}{18} = \\frac{1}{3}$，绝对值小于 $1$，所以和存在：$S = \\frac{18}{1 - \\frac{1}{3}} = 18 \\cdot \\frac{3}{2} = 27$。\n\n检验：部分和 $18, 24, 26, 26\\frac{2}{3}, \\dots$ 越来越接近 $27$。\n\n本课我们求公比为分数的等比数列的后面某一项，并求出或运用它所有项的和。",
  ),
};

// ---------------------------------------------------------------------------
// Topics several courses share: end behavior of polynomials and the common difference

/** endsText describes where a function's outputs go at both ends. */
const endsText = (right: 1 | -1, left: 1 | -1): Text => {
  const sign = (s: number) => (s > 0 ? "" : "-");
  const body = `$f(x) \\to ${sign(right)}\\infty$`;
  const body2 = `$f(x) \\to ${sign(left)}\\infty$`;
  return t(
    `As $x \\to \\infty$, ${body}; as $x \\to -\\infty$, ${body2}`,
    `当 $x \\to \\infty$ 时，${body}；当 $x \\to -\\infty$ 时，${body2}`,
  );
};

/** allEnds lists the four end behaviors. */
const allEnds = (right: 1 | -1, left: 1 | -1): readonly Text[] =>
  (
    [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ] as const
  )
    .filter(([r, l]) => r !== right || l !== left)
    .map(([r, l]) => endsText(r, l));

/** big writes a whole number with its digits grouped in threes. */
const big = (v: number) => {
  const s = String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "{,}");
  return v < 0 ? `-${s}` : s;
};

/** inParens writes a number in parentheses when it is negative, for use in a product. */
const inParens = (v: number) => (v < 0 ? `(${v})` : `${v}`);

/** signWord says whether a nonzero number is positive or negative, in both locales. */
const signWord = (v: number): Text => (v > 0 ? t("positive", "正") : t("negative", "负"));

/** endsReasons explains each wrong end behavior: a wrong right end by the leading coefficient, a wrong left end by the degree. */
const endsReasons = (right: 1 | -1, left: 1 | -1, n: number): Reason[] =>
  (
    [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ] as const
  )
    .filter(([r, l]) => r !== right || l !== left)
    .map(([r, l]) => {
      const option = endsText(r, l).en;
      if (r !== right) {
        return [
          option,
          `The right end follows the sign of the leading coefficient, which is ${right > 0 ? "positive, so it goes up" : "negative, so it goes down"}.`,
          `右端由首项系数的符号决定，这里系数为${right > 0 ? "正，所以向上" : "负，所以向下"}。`,
        ] as const;
      }
      return [
        option,
        `The degree $${n}$ is ${n % 2 === 0 ? "even, so the left end goes the same way as the right end" : "odd, so the left end goes the opposite way to the right end"}.`,
        `次数 $${n}$ 是${n % 2 === 0 ? "偶数，所以左端与右端方向相同" : "奇数，所以左端与右端方向相反"}。`,
      ] as const;
    });

/** endsStep says how the degree and the sign of the leading coefficient give the two ends. */
const endsStep = (n: number, lead: number, right: 1 | -1, left: 1 | -1): Text => {
  const ends = endsText(right, left);
  return t(
    `${stepLabel(2, "Read the ends", "读出两端").en} The degree $${n}$ is ${n % 2 === 0 ? "even, so both ends go the same way" : "odd, so the ends go opposite ways"}. The coefficient is ${signWord(lead).en}, so the right end goes ${lead > 0 ? "up" : "down"}, and the left end goes ${left > 0 ? "up" : "down"}. ${ends.en}.`,
    `${stepLabel(2, "Read the ends", "读出两端")["zh-CN"]}次数 $${n}$ 是${n % 2 === 0 ? "偶数，所以两端方向相同" : "奇数，所以两端方向相反"}。系数为${signWord(lead)["zh-CN"]}，所以右端向${lead > 0 ? "上" : "下"}，左端向${left > 0 ? "上" : "下"}。${ends["zh-CN"]}。`,
  );
};

/** largeCheck checks the ends by the signs of f at a large positive and a large negative number, given the work for each. */
const largeCheck = (x: number, atRight: string, atLeft: string, vRight: number, vLeft: number): Text =>
  t(
    `**Check.** Substitute numbers far from $0$. $f(${x}) = ${atRight}$. This is ${signWord(vRight).en}. $f(${-x}) = ${atLeft}$. This is ${signWord(vLeft).en}. So the graph is ${vRight > 0 ? "high" : "low"} on the right and ${vLeft > 0 ? "high" : "low"} on the left, as found.`,
    `**检验。**代入离 $0$ 很远的数。$f(${x}) = ${atRight}$，为${signWord(vRight)["zh-CN"]}。$f(${-x}) = ${atLeft}$，为${signWord(vLeft)["zh-CN"]}。所以图象右边${vRight > 0 ? "高" : "低"}、左边${vLeft > 0 ? "高" : "低"}，与上面的结论一致。`,
  );

/** endBehaviorOfPolynomials reads the end behavior of a polynomial from its leading term. */
export const endBehaviorOfPolynomials: TopicDef = {
  ...topic(
    "end-behavior-of-polynomials",
    t("End Behavior of Polynomials", "多项式的端点行为"),
    t(
      "Decide what a polynomial does at both ends from the degree and sign of its leading term, in expanded or factored form, and recognize a polynomial from its end behavior.",
      "由首项的次数和符号判断多项式（展开式或因式分解式）在两端的走向，并由端点行为辨认多项式。",
    ),
    ["end-behavior"],
    ["HSF.IF.C.7c"],
    [
      kp(
        "end-behavior-from-the-leading-term",
        t("End behavior from the leading term", "由首项判断端点行为"),
        t(
          "For large $|x|$ the term of highest degree outweighs the others, so it alone decides the ends. An even degree makes both ends agree: up when the coefficient is positive, down when negative. An odd degree makes them opposite: a positive coefficient falls on the left and rises on the right, and a negative one does the reverse.\n\n> **Watch out.** The leading term is the term of highest degree, wherever it is written. In $5x^{2} - 2x^{3} + 1$ it is $-2x^{3}$, not the first term $5x^{2}$.",
          "当 $|x|$ 很大时，次数最高的项比其他各项大得多，所以两端的走向只由它决定。次数为偶数时两端方向相同：系数为正时都向上，系数为负时都向下。次数为奇数时两端方向相反：系数为正时左低右高，系数为负时相反。\n\n> **注意。** 首项是次数最高的项，不管它写在哪里。在 $5x^{2} - 2x^{3} + 1$ 中，首项是 $-2x^{3}$，而不是写在最前面的 $5x^{2}$。",
        ),
        (rng) => {
          const n = rng.int(2, 7);
          const a = rng.pick([1, 2, 3, 4, 5, -1, -2, -3, -4, -5]);
          const lower = rng.int(1, n - 1);
          const b = rng.pick([2, 3, 5, 7, 9, -2, -3, -6, -8]);
          const c = rng.int(1, 12);
          // Written with a lower term first in half of the problems, so that the leading term must be picked out.
          const terms = poly([b, lower === 1 ? "x" : `x^{${lower}}`], [a, `x^{${n}}`], [c, ""]);
          const ordered = poly([a, `x^{${n}}`], [b, lower === 1 ? "x" : `x^{${lower}}`], [c, ""]);
          const shown = rng.bool() ? terms : ordered;
          const right: 1 | -1 = a > 0 ? 1 : -1;
          const left: 1 | -1 = n % 2 === 0 ? right : right === 1 ? -1 : 1;
          const f = (x: number) => a * x ** n + b * x ** lower + c;
          // 10 is far enough out for the leading term to win in almost every draw, and 20 in every one.
          const x = Math.sign(f(10)) === right && Math.sign(f(-10)) === left ? 10 : 20;
          const work = (v: number) =>
            `${a} \\cdot ${inParens(v)}^{${n}} ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\cdot ${inParens(v)}${lower === 1 ? "" : `^{${lower}}`} + ${c} = ${big(f(v))}`;
          const lead = poly([a, `x^{${n}}`]);
          return reasoned(
            pickChoice(
              rng,
              t(`Which describes the end behavior of $f(x) = ${shown}$?`, `哪一项描述了 $f(x) = ${shown}$ 的端点行为？`),
              endsText(right, left),
              allEnds(right, left),
              t(
                `${stepLabel(1, "Find the leading term", "找出首项").en} The term of highest degree is $${lead}$. For large $|x|$ it outweighs the other terms, so it decides the ends.\n\n${endsStep(n, a, right, left).en}\n\n${largeCheck(x, work(x), work(-x), f(x), f(-x)).en}`,
                `${stepLabel(1, "Find the leading term", "找出首项")["zh-CN"]}次数最高的项是 $${lead}$。当 $|x|$ 很大时，它比其他各项大得多，所以由它决定两端的走向。\n\n${endsStep(n, a, right, left)["zh-CN"]}\n\n${largeCheck(x, work(x), work(-x), f(x), f(-x))["zh-CN"]}`,
              ),
            ),
            endsReasons(right, left, n),
          );
        },
      ),
      kp(
        "end-behavior-of-a-factored-polynomial",
        t("End behavior of a factored polynomial", "因式分解式的端点行为"),
        t(
          "A factored polynomial does not need expanding. Multiply only the leading terms of the factors, each raised to its power, and the constant in front. For $-2(x - 1)^{2}(3 - x)$ that gives $-2 \\cdot x^{2} \\cdot (-x) = 2x^{3}$, so the leading term has odd degree and a positive coefficient.\n\n> **Watch out.** In a factor such as $3 - x$ the leading term is $-x$, so it brings a minus sign. Raised to an even power that sign disappears, and raised to an odd power it stays.",
          "因式分解式不必展开。只需把前面的常数和各因式的最高次项（连同它的乘方）相乘。对 $-2(x - 1)^{2}(3 - x)$，得 $-2 \\cdot x^{2} \\cdot (-x) = 2x^{3}$，所以首项次数为奇数，系数为正。\n\n> **注意。** 像 $3 - x$ 这样的因式，最高次项是 $-x$，会带来一个负号。它的偶次幂把负号消去，奇次幂则保留负号。",
        ),
        (rng) => {
          const a = rng.pick([1, 2, 3, -1, -2, -3]);
          const r = rng.int(1, 6);
          const s = rng.int(1, 6);
          const p = rng.int(1, 3);
          const flip = rng.bool();
          const q = rng.int(1, 2);
          const n = p + q;
          const lead = a * (flip ? (-1) ** q : 1);
          const front = a === 1 ? "" : a === -1 ? "-" : `${a}`;
          const pow = (v: number) => (v === 1 ? "" : `^{${v}}`);
          const second = flip ? `(${s} - x)` : `(x + ${s})`;
          const shown = `${front}(x - ${r})${pow(p)}${second}${pow(q)}`;
          const right: 1 | -1 = lead > 0 ? 1 : -1;
          const left: 1 | -1 = n % 2 === 0 ? right : right === 1 ? -1 : 1;
          const secondAt = (x: number) => (flip ? s - x : x + s);
          const f = (x: number) => a * (x - r) ** p * secondAt(x) ** q;
          const work = (x: number) => `${a} \\cdot ${inParens(x - r)}${pow(p)} \\cdot ${inParens(secondAt(x))}${pow(q)} = ${big(f(x))}`;
          const leads = `${a} \\cdot x${pow(p)} \\cdot ${flip ? "(-x)" : "x"}${pow(q)} = ${poly([lead, `x^{${n}}`])}`;
          return reasoned(
            pickChoice(
              rng,
              t(`Which describes the end behavior of $f(x) = ${shown}$?`, `哪一项描述了 $f(x) = ${shown}$ 的端点行为？`),
              endsText(right, left),
              allEnds(right, left),
              t(
                `${stepLabel(1, "Multiply the leading terms", "把最高次项相乘").en} Only the constant in front and the leading terms of the factors matter at the ends. The leading term of $${second}$ is $${flip ? "-x" : "x"}$.${steps(leads)}\n\n${endsStep(n, lead, right, left).en}\n\n${largeCheck(10, work(10), work(-10), f(10), f(-10)).en}`,
                `${stepLabel(1, "Multiply the leading terms", "把最高次项相乘")["zh-CN"]}在两端只有前面的常数和各因式的最高次项起作用。$${second}$ 的最高次项是 $${flip ? "-x" : "x"}$。${steps(leads)}\n\n${endsStep(n, lead, right, left)["zh-CN"]}\n\n${largeCheck(10, work(10), work(-10), f(10), f(-10))["zh-CN"]}`,
              ),
            ),
            endsReasons(right, left, n),
          );
        },
      ),
      kp(
        "a-polynomial-from-its-end-behavior",
        t("A polynomial from its end behavior", "由端点行为辨认多项式"),
        t(
          "To go from the behavior back to a formula, read the two facts separately. If the ends agree the degree is even, and if they differ it is odd. The right end then gives the sign of the leading coefficient: up means positive and down means negative. Ignore all the lower terms, since they cannot change the ends.\n\n> **Watch out.** Read the sign of the leading coefficient from the right end, not the left. With an odd degree the left end goes the other way, so a left end going down means a positive coefficient.",
          "由走向反推解析式时，把两个事实分开来读。两端方向相同则次数为偶数，不同则为奇数。再由右端确定首项系数的符号：向上为正，向下为负。较低次的项可以不管，因为它们改变不了两端的走向。\n\n> **注意。** 首项系数的符号要看右端，而不是左端。次数为奇数时左端方向相反，所以左端向下意味着系数为正。",
        ),
        (rng) => {
          const right: 1 | -1 = rng.pick([1, -1]);
          const left: 1 | -1 = rng.pick([1, -1]);
          const even = rng.pick([2, 4, 6]);
          const odd = rng.pick([3, 5, 7]);
          const a = rng.int(1, 5);
          const b = rng.pick([2, 3, -4, -5, 6, -7]);
          const c = rng.int(1, 9);
          const expr = (sign: number, n: number) => poly([sign * a, `x^{${n}}`], [b, "x"], [c, ""]);
          const make = (sign: number, n: number) => math(expr(sign, n));
          const n = right === left ? even : odd;
          const other = right === left ? odd : even;
          const f = (x: number) => right * a * x ** n + b * x + c;
          const work = (x: number) =>
            `${right * a} \\cdot ${inParens(x)}^{${n}} ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\cdot ${inParens(x)} + ${c} = ${big(f(x))}`;
          const parity = (m: number) => (m % 2 === 0 ? t("even", "偶数") : t("odd", "奇数"));
          return reasoned(
            pickChoice(
              rng,
              t(
                `A polynomial function has $f(0) = ${c}$ and this end behavior: ${endsText(right, left).en}. Which could be the function?`,
                `一个多项式函数满足 $f(0) = ${c}$，端点行为是：${endsText(right, left)["zh-CN"]}。它可能是下面哪个函数？`,
              ),
              make(right, n),
              [make(-right, n), make(right, other), make(-right, other)],
              t(
                `${stepLabel(1, "Get the degree from the ends", "由两端定次数").en} The ends ${right === left ? "agree, so the degree is even" : "differ, so the degree is odd"}.\n\n${stepLabel(2, "Get the sign from the right end", "由右端定符号").en} The right end goes ${right > 0 ? "up" : "down"}, so the leading coefficient is ${right > 0 ? "positive" : "negative"}. The only option with an ${parity(n).en} degree and a ${right > 0 ? "positive" : "negative"} leading coefficient is $f(x) = ${expr(right, n)}$.\n\n${largeCheck(10, work(10), work(-10), f(10), f(-10)).en}`,
                `${stepLabel(1, "Get the degree from the ends", "由两端定次数")["zh-CN"]}两端方向${right === left ? "相同，所以次数为偶数" : "不同，所以次数为奇数"}。\n\n${stepLabel(2, "Get the sign from the right end", "由右端定符号")["zh-CN"]}右端向${right > 0 ? "上" : "下"}，所以首项系数为${right > 0 ? "正" : "负"}。次数为${parity(n)["zh-CN"]}且首项系数为${right > 0 ? "正" : "负"}的选项只有 $f(x) = ${expr(right, n)}$。\n\n${largeCheck(10, work(10), work(-10), f(10), f(-10))["zh-CN"]}`,
              ),
            ),
            [
              [
                `$${expr(-right, n)}$`,
                `Its leading coefficient is ${right > 0 ? "negative, so its right end goes down" : "positive, so its right end goes up"}.`,
                `它的首项系数为${right > 0 ? "负，所以右端向下" : "正，所以右端向上"}。`,
              ],
              [
                `$${expr(right, other)}$`,
                `Its degree $${other}$ is ${other % 2 === 0 ? "even, so its two ends would agree" : "odd, so its two ends would differ"}.`,
                `它的次数 $${other}$ 是${other % 2 === 0 ? "偶数，两端方向会相同" : "奇数，两端方向会不同"}。`,
              ],
              [
                `$${expr(-right, other)}$`,
                `Both facts are wrong: its degree $${other}$ is ${parity(other).en} and its leading coefficient is ${right > 0 ? "negative" : "positive"}.`,
                `两条都不对：它的次数 $${other}$ 是${parity(other)["zh-CN"]}，首项系数为${right > 0 ? "负" : "正"}。`,
              ],
            ],
          );
        },
      ),
    ],
  ),
  intro: t(
    `You can read end behavior from a graph: whether the curve rises or falls as $x$ moves far to the right and far to the left. A polynomial's formula tells you the same thing without a graph, because for large $|x|$ its term of highest degree is far bigger than all the others together. The degree says whether the two ends agree, and the sign of the leading coefficient says where the right end goes.

Take

$$f(x) = 3x^{2} - x^{5} + 4$$

The term of highest degree is $-x^{5}$. Its degree $5$ is odd, so the ends go opposite ways, and its coefficient is negative, so the right end goes down and the left end goes up. As $x \\to \\infty$, $f(x) \\to -\\infty$; as $x \\to -\\infty$, $f(x) \\to \\infty$. At $x = 10$, $f(10) = 300 - 100{,}000 + 4 = -99{,}696$. That is far below the axis, as the right end says.`,
    `你会从图象读端点行为：$x$ 向右、向左走得很远时，曲线是上升还是下降。多项式的解析式不用画图也能说明这一点，因为当 $|x|$ 很大时，次数最高的项比其余各项加起来还大得多。次数决定两端方向是否相同，首项系数的符号决定右端的走向。

看

$$f(x) = 3x^{2} - x^{5} + 4$$

次数最高的项是 $-x^{5}$。它的次数 $5$ 是奇数，所以两端方向相反；系数为负，所以右端向下、左端向上。当 $x \\to \\infty$ 时，$f(x) \\to -\\infty$；当 $x \\to -\\infty$ 时，$f(x) \\to \\infty$。在 $x = 10$ 处，$f(10) = 300 - 100{,}000 + 4 = -99{,}696$，远在 $x$ 轴下方，与右端向下一致。`,
  ),
};

/** findingTheCommonDifferenceOfAnArithmeticSequence finds the common difference from terms, formulas and two far-apart terms. */
export const findingTheCommonDifferenceOfAnArithmeticSequence: TopicDef = {
  ...topic(
    "finding-the-common-difference-of-an-arithmetic-sequence",
    t("Finding the Common Difference of an Arithmetic Sequence", "求等差数列的公差"),
    t(
      "Find the common difference of an arithmetic sequence from its listed terms, from a formula, and from two terms that are not next to each other.",
      "由列出的项、由公式、由两个不相邻的项求等差数列的公差。",
    ),
    ["explicit-and-recursive-arithmetic-formulas"],
    ["HSF.BF.A.2", "HSF.LE.A.2"],
    [
      kp(
        "the-difference-from-listed-terms",
        t("The difference from listed terms", "由列出的项求公差"),
        t(
          "The common difference $d$ is what each term adds to the one before it: $a_{n + 1} = a_{n} + d$. Solving for $d$ shows the order of subtraction, later term minus earlier term: $d = a_{n + 1} - a_{n}$. For $20, 17, 14, \\dots$ the difference is $17 - 20 = -3$, negative because the terms decrease. Any two neighbors give the same answer, so you can check with another pair: $14 - 17 = -3$.\n\n> **Watch out.** Subtracting in the other order gives the wrong sign; a falling sequence must have a negative difference. Use neighboring terms, not terms two apart, which give twice the difference, and subtract them rather than adding them.",
          "公差 $d$ 是每一项比前一项多出的量：$a_{n + 1} = a_{n} + d$。把它解出 $d$，就看出相减的顺序是后项减前项：$d = a_{n + 1} - a_{n}$。对 $20, 17, 14, \\dots$，公差是 $17 - 20 = -3$，因为各项递减所以为负。任意两个相邻项都给出同样的结果，所以可以用另一对来检验：$14 - 17 = -3$。\n\n> **注意。** 反过来相减会得到相反的符号；递减的数列公差一定是负数。要用相邻的两项，隔一项相减会得到公差的两倍；两项要相减，不能相加。",
        ),
        (rng) => {
          const a = rng.int(-20, 40);
          const d = rng.pick([-12, -9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9, 11, 15]);
          const s = rng.int(0, 2);
          const seq = [a, a + d, a + 2 * d, a + 3 * d];
          return numberProblem({
            prompt: t(
              `What is the common difference of the arithmetic sequence $${seq.join(", ")}, \\dots$?`,
              `等差数列 $${seq.join(", ")}, \\dots$ 的公差是多少？`,
            ),
            answer: d,
            solveFor: "d",
            wrong: [-d, 2 * d, a + d + a, Math.abs(d) === 1 ? 3 : d + 1],
            solution: t(
              `The difference is what each term adds to the previous one, so subtract a term from the one after it. Take the neighbors $${seq[s]}$ and $${seq[s + 1]}$:${steps(`d = ${seq[s + 1]} - ${(seq[s] as number) < 0 ? `(${seq[s]})` : seq[s]} = ${d}`)}The terms ${d < 0 ? "decrease, so the difference is negative" : "increase, so the difference is positive"}.\n\n**Check.** Adding $${d}$ again and again from $${a}$ gives ${seq.map((x) => `$${x}$`).join(", ")}, the listed terms.`,
              `公差是每一项比前一项多出的量，所以用后一项减去前一项。取相邻的 $${seq[s]}$ 和 $${seq[s + 1]}$：${steps(`d = ${seq[s + 1]} - ${(seq[s] as number) < 0 ? `(${seq[s]})` : seq[s]} = ${d}`)}各项${d < 0 ? "递减，所以公差是负数" : "递增，所以公差是正数"}。\n\n**检验。** 从 $${a}$ 开始不断加 $${d}$，得到 ${seq.map((x) => `$${x}$`).join("、")}，正是列出的各项。`,
            ),
          });
        },
      ),
      kp(
        "the-difference-from-a-formula",
        t("The difference from a formula", "由公式求公差"),
        t(
          "The common difference is how much a term changes when $n$ goes up by one. In $a_{n} = a_{1} + d(n - 1)$ that is the number multiplying $n - 1$. Written as $a_{n} = dn + c$, it is the coefficient of $n$, not the constant, because raising $n$ by one adds exactly that coefficient. In a recursive formula $a_{n} = a_{n - 1} + d$, it is the number added to the previous term. For example, $a_{n} = 7 - 2n$ gives $a_{1} = 5$ and $a_{2} = 3$, so $d = -2$.\n\n> **Watch out.** The constant is not the difference: it is the first term, or the term before the first. Keep the sign that belongs to the coefficient, and do not mistake a term of the sequence for the difference.",
          "公差是 $n$ 增加一时项的变化量。在 $a_{n} = a_{1} + d(n - 1)$ 中，它是乘 $n - 1$ 的数。写成 $a_{n} = dn + c$ 时，公差是 $n$ 的系数，而不是常数，因为 $n$ 增加一时恰好增加这个系数。在递推公式 $a_{n} = a_{n - 1} + d$ 中，公差是加到前一项上的数。例如 $a_{n} = 7 - 2n$ 给出 $a_{1} = 5$，$a_{2} = 3$，所以 $d = -2$。\n\n> **注意。** 常数不是公差：它是首项，或者首项之前的那一项。系数的符号要一起带上，也不要把数列中的某一项当成公差。",
        ),
        (rng) => {
          const d = rng.pick([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
          const a = rng.pick([-8, -5, -3, -1, 1, 4, 6, 10, 12, 15, 20, 25]);
          const form = rng.int(0, 2);
          const shown =
            form === 0
              ? `a_{n} = ${a} ${d < 0 ? "-" : "+"} ${Math.abs(d)}(n - 1)`
              : form === 1
                ? `a_{n} = ${poly([d, "n"], [a, ""])}`
                : `a_{1} = ${a}, \\quad a_{n} = ${poly([1, "a_{n - 1}"], [d, ""])}`;
          const c = form === 0 ? a + d : form === 1 ? a + 2 * d : a + d;
          return numberProblem({
            prompt: t(
              `An arithmetic sequence is given by $${shown}$. What is its common difference?`,
              `一个等差数列由 $${shown}$ 给出。它的公差是多少？`,
            ),
            answer: d,
            solveFor: "d",
            wrong: [a, -d, c, d + a],
            solution: t(
              `${
                form === 2
                  ? `The formula makes each term by adding the same number to the previous term, and that number is the common difference: $d = ${d}$.`
                  : `Raising $n$ by one changes the term by the number multiplying ${form === 0 ? "$n - 1$" : "$n$"}, so the common difference is $${d}$. The constant $${a}$ is ${form === 0 ? "the first term" : "the value at $n = 0$"}, not the difference.`
              }\n\n**Check.** The first two terms are $a_{1} = ${form === 1 ? a + d : a}$ and $a_{2} = ${form === 1 ? a + 2 * d : a + d}$, and $${form === 1 ? a + 2 * d : a + d} - ${paren(form === 1 ? a + d : a)} = ${d}$.`,
              `${
                form === 2
                  ? `这个公式每次都给前一项加上同一个数得到下一项，这个数就是公差：$d = ${d}$。`
                  : `$n$ 增加一时，项的变化量就是乘${form === 0 ? " $n - 1$ " : " $n$ "}的数，所以公差是 $${d}$。常数 $${a}$ 是${form === 0 ? "首项" : " $n = 0$ 时的值"}，不是公差。`
              }\n\n**检验。** 前两项是 $a_{1} = ${form === 1 ? a + d : a}$ 和 $a_{2} = ${form === 1 ? a + 2 * d : a + d}$，而 $${form === 1 ? a + 2 * d : a + d} - ${paren(form === 1 ? a + d : a)} = ${d}$。`,
            ),
          });
        },
      ),
      kp(
        "the-difference-from-two-separated-terms",
        t("The difference from two separated terms", "由两个不相邻的项求公差"),
        t(
          "Going from term $m$ to term $n$ takes $n - m$ steps, each adding $d$, so $a_{n} = a_{m} + (n - m)d$. Solving for $d$ gives $d = \\frac{a_{n} - a_{m}}{n - m}$: the change in value over the number of steps. If $a_{3} = 11$ and $a_{8} = 31$, there are $8 - 3 = 5$ steps sharing a change of $31 - 11 = 20$, so $d = 4$. Check: $11 + 5 \\cdot 4 = 31$.\n\n> **Watch out.** The change itself is not the difference; divide it by the number of steps, $n - m$, not by $n$ or $m$. Subtract the terms in the same order as their positions, later minus earlier, so the sign comes out right, and never add the two terms.",
          "从第 $m$ 项到第 $n$ 项要走 $n - m$ 步，每步加 $d$，所以 $a_{n} = a_{m} + (n - m)d$。解出 $d$ 得 $d = \\frac{a_{n} - a_{m}}{n - m}$，即值的变化量除以步数。若 $a_{3} = 11$，$a_{8} = 31$，则 $8 - 3 = 5$ 步共变化 $31 - 11 = 20$，所以 $d = 4$。检验：$11 + 5 \\cdot 4 = 31$。\n\n> **注意。** 变化量本身不是公差，要除以步数 $n - m$，而不是除以 $n$ 或 $m$。两项相减的顺序要与位置的顺序一致，后项减前项，符号才对；也不要把两项相加。",
        ),
        (rng) => {
          const d = rng.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
          const m = rng.int(1, 8);
          const gap = rng.int(2, 9);
          const n = m + gap;
          const am = rng.int(-15, 30);
          const an = am + d * gap;
          return numberProblem({
            prompt: t(
              `In an arithmetic sequence, $a_{${m}} = ${am}$ and $a_{${n}} = ${an}$. What is the common difference?`,
              `在一个等差数列中，$a_{${m}} = ${am}$，$a_{${n}} = ${an}$。公差是多少？`,
            ),
            answer: d,
            solveFor: "d",
            wrong: [an - am, -d, Q.of(an - am, n), Q.of(an, n), Q.of(an + am, gap)],
            solution: t(
              `**Step 1: count the steps.** From term $${m}$ to term $${n}$ there are $${n} - ${m} = ${gap}$ steps, and each adds the same $d$.\n\n**Step 2: share the change.** The value changes by $${an} - ${paren(am)} = ${an - am}$ over those steps:${steps(`d = \\frac{${an} - ${paren(am)}}{${gap}} = \\frac{${an - am}}{${gap}} = ${d}`)}**Check.** Start at $a_{${m}} = ${am}$ and add $${gap}$ steps of $${d}$: $${am} + ${gap} \\cdot ${paren(d)} = ${an}$, which is $a_{${n}}$.`,
              `**第一步：数步数。** 从第 $${m}$ 项到第 $${n}$ 项有 $${n} - ${m} = ${gap}$ 步，每步加同样的 $d$。\n\n**第二步：平均分配变化量。** 这些步一共变化 $${an} - ${paren(am)} = ${an - am}$：${steps(`d = \\frac{${an} - ${paren(am)}}{${gap}} = \\frac{${an - am}}{${gap}} = ${d}`)}**检验。** 从 $a_{${m}} = ${am}$ 开始，加 $${gap}$ 步、每步 $${d}$：$${am} + ${gap} \\cdot ${paren(d)} = ${an}$，正是 $a_{${n}}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "An arithmetic sequence grows by the same amount at every step, like $5, 9, 13, 17$, where each term is $4$ more than the one before. That amount, the common difference $d$, is the whole engine of the sequence: with the first term it decides every other term. You can find it in three ways, and they all measure the same thing, the change from one term to the next. From listed terms, subtract neighbors, later minus earlier. From a formula, read off the number that multiplies $n$, or the number added each time. From two terms far apart, divide the change in value by the number of steps between them.",
    "等差数列每一步都增加同样的量，比如 $5, 9, 13, 17$，每一项都比前一项多 $4$。这个量就是公差 $d$，它推动着整个数列：知道首项和公差，就能确定其他每一项。求公差有三种办法，量的都是同一样东西，即从一项到下一项的变化。给出各项时，用相邻两项相减，后项减前项；给出公式时，读出乘 $n$ 的数，或每次加上的数；给出相隔较远的两项时，用值的变化量除以它们之间的步数。",
  ),
};

/** actFundamentalsReasoningAlgebraTopics lists the algebra and function reasoning topics of ACT Math Fundamentals, and two topics other courses share. */
export const actFundamentalsReasoningAlgebraTopics: readonly TopicDef[] = [
  formingRelatedConditionalStatements,
  applyingACommonMultiple,
  solvingAndAdjustingAGivenFormula,
  matchingSimpleQuadraticInequalitiesToNumberLines,
  simplifyingExponentialRadicalExpressions,
  usingScientificNotationWithExponentialValues,
  identifyingImpossibleCasesOfSymbolicQuotients,
  reasoningWithTrigonometricIdentities,
  reasoningFromFunctionRepresentations,
  solvingForAnUnknownInALogarithmStatement,
  findingTermsAndInfiniteSumsOfGeometricSequences,
  endBehaviorOfPolynomials,
  findingTheCommonDifferenceOfAnArithmeticSequence,
];
