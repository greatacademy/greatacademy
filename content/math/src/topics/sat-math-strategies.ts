import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";

import { choiceProblem, numberProblem, why } from "../problems.ts";
import { reasoned } from "../wrong-reasons.ts";

/** distinct keeps the first mistake for each value, so no wrong answer is listed twice. */
const distinct = <M extends { readonly value: unknown }>(mistakes: readonly M[]): M[] =>
  mistakes.filter((m, i) => mistakes.findIndex((n) => n.value === m.value) === i);

/** paren writes a negative number in parentheses. */
const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

/** satLinearSystemsUnknownConstants finds unknown coefficients in linear systems with special solution sets. */
export const satLinearSystemsUnknownConstants: TopicDef = {
  id: "sat-linear-systems-unknown-constants",
  title: t("Determining Unknown Parameters in Systems of Linear Equations", "确定线性方程组中的未知参数"),
  summary: t(
    "Determine unknown constants that result in a linear system having no solution or infinitely many solutions.",
    "求解使线性方程组无解或有无穷多解的未知常数。",
  ),
  prerequisites: ["systems-with-no-solution-or-infinitely-many-solutions"],
  encompasses: [],
  xp: 8,
  standards: ["CCSS.HSA.REI.C.6"],
  intro: t(
    "The equations $2x + 3y = 6$ and $4x + 6y = 15$ have left sides that differ by a factor of $2$, but $2 \\times 6 = 12$, not $15$. So their lines are parallel and distinct, and the system has no solution.\n\nCheck: both lines have slope $-\\frac{2}{3}$, and their $y$-intercepts are $2$ and $\\frac{5}{2}$.\n\nIn this lesson we find the constants that give a system no solution, infinitely many solutions, or a given solution.",
    "方程 $2x + 3y = 6$ 与 $4x + 6y = 15$ 的左边相差 $2$ 倍，但 $2 \\times 6 = 12$，不是 $15$。所以两条直线平行且不重合，方程组无解。\n\n检验：两条直线的斜率都是 $-\\frac{2}{3}$，纵截距分别是 $2$ 和 $\\frac{5}{2}$。\n\n本课我们求使方程组无解、有无穷多解或有给定解的常数。",
  ),
  knowledgePoints: [
    {
      id: "sat-no-solution-constants",
      title: t("Finding Constants for No Solution", "求解使方程组无解的常数"),
      explanation: t(
        "A system of two linear equations has **no solution** when the two lines are parallel and distinct: they have the same slope but different $y$-intercepts.\n\nIn standard form, if $\\frac{A_1}{A_2} = \\frac{B_1}{B_2} \\neq \\frac{C_1}{C_2}$, the lines are parallel and never intersect.\n\n> **Watch out.** Find the scale factor from the pair of coefficients you know, then multiply the other coefficient by it. The unknown $k$ is the scaled $x$-coefficient, not the scale factor itself and not the other equation's $y$-coefficient. Finally confirm that the constants do **not** scale the same way; if they did, the lines would be the same line.",
        "当两条直线平行且不重合时，二元一次方程组**无解**：两直线斜率相同但截距不同。\n\n在一般式中，若 $\\frac{A_1}{A_2} = \\frac{B_1}{B_2} \\neq \\frac{C_1}{C_2}$，则两直线平行且永不相交。\n\n> **注意。** 先由已知的一对系数求出倍数，再把另一个系数乘以这个倍数。未知数 $k$ 是乘过倍数的 $x$ 的系数，既不是倍数本身，也不是另一个方程中 $y$ 的系数。最后要确认常数项**不**按同样的倍数变化；如果也按同样的倍数变化，两条直线就重合了。",
      ),
      generate(rng) {
        const a = rng.int(2, 7);
        const b = rng.int(2, 8);
        const c = rng.int(3, 15);
        const multiplier = rng.int(2, 5);

        const scaledB = b * multiplier;
        const targetA = a * multiplier;
        const differentC = c * multiplier + rng.pick([-3, -2, 2, 3]);

        const prompt = t(
          `In the system of equations below, $k$ is a constant:\n$$\\begin{cases} ${a}x + ${b}y = ${c} \\\\ kx + ${scaledB}y = ${differentC} \\end{cases}$$\nIf the system has no solution, what is the value of $k$?`,
          `在以下方程组中，$k$ 为常数：\n$$\\begin{cases} ${a}x + ${b}y = ${c} \\\\ kx + ${scaledB}y = ${differentC} \\end{cases}$$\n如果该方程组无解，$k$ 的值是多少？`,
        );
        const solution = t(
          `**Step 1: Find the scale factor.** The $y$-coefficients are $${b}$ and $${scaledB}$, so the second equation's $y$-coefficient is\n$$\\frac{${scaledB}}{${b}} = ${multiplier}$$\ntimes the first.\n\n**Step 2: Scale the $x$-coefficient.** Parallel lines need the same ratio for $x$, so\n$$k = ${multiplier} \\times ${a} = ${targetA}$$\n\n**Step 3: Make sure the lines are distinct.** Scaling the first constant gives $${multiplier} \\times ${c} = ${c * multiplier}$, but the second constant is $${differentC}$. The lines are parallel and not the same, so there is no solution.\n\n**Check.** With $k = ${targetA}$, the second left side is $${multiplier}(${a}x + ${b}y)$. Wherever the first equation holds, it equals $${multiplier} \\times ${c} = ${c * multiplier} \\neq ${differentC}$, so no point satisfies both equations.`,
          `**第一步：求倍数。**两个方程中 $y$ 的系数是 $${b}$ 和 $${scaledB}$，所以第二个方程的系数是第一个的\n$$\\frac{${scaledB}}{${b}} = ${multiplier}$$\n倍。\n\n**第二步：把另一个系数乘以倍数。**两直线平行，$x$ 的系数也要成同样的比，所以\n$$k = ${multiplier} \\times ${a} = ${targetA}$$\n\n**第三步：确认两直线不重合。**第一个常数乘以倍数得 $${multiplier} \\times ${c} = ${c * multiplier}$，而第二个常数是 $${differentC}$。两直线平行但不重合，所以无解。\n\n**检验。**当 $k = ${targetA}$ 时，第二个方程的左边是 $${multiplier}(${a}x + ${b}y)$。凡是满足第一个方程的点，它都等于 $${multiplier} \\times ${c} = ${c * multiplier} \\neq ${differentC}$，所以没有点同时满足两个方程。`,
        );

        return numberProblem({
          prompt,
          answer: targetA,
          form: "integer",
          mistakes: distinct([
            why(
              a,
              "This is the first equation's $x$-coefficient. It still has to be multiplied by the scale factor.",
              "这是第一个方程中 $x$ 的系数，还要乘以倍数。",
            ),
            why(
              multiplier,
              "This is the scale factor between the equations. The constant $k$ is the $x$-coefficient times that factor.",
              "这是两个方程之间的倍数。$k$ 等于 $x$ 的系数乘以这个倍数。",
            ),
            why(
              scaledB,
              "This is the second equation's $y$-coefficient. The $x$-coefficient must scale from the first equation's $x$-coefficient.",
              "这是第二个方程中 $y$ 的系数。$x$ 的系数要由第一个方程中 $x$ 的系数乘以倍数得到。",
            ),
          ]),
          solution,
        });
      },
    },
    {
      id: "sat-infinitely-many-solutions-constants",
      title: t("Finding Constants for Infinitely Many Solutions", "求解使方程组有无穷多解的常数"),
      explanation: t(
        "A system of two linear equations has **infinitely many solutions** when both equations represent the same line: $\\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2}$.\n\n> **Watch out.** Every term of the first equation, the constant included, is multiplied by the same factor. Multiply the constant by the scale factor, not by one of the second equation's coefficients, and do not leave it unscaled.",
        "当两个方程表示同一条重合直线时，二元一次方程组有**无穷多解**：$\\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2}$。\n\n> **注意。** 第一个方程的每一项，包括常数项，都乘以同一个倍数。常数项要乘以倍数，而不是乘以第二个方程的某个系数，也不能不乘。",
      ),
      generate(rng) {
        const a = rng.int(2, 6);
        const b = rng.int(3, 7);
        const c = rng.int(4, 12);
        const m = rng.int(2, 4);

        const scaledA = a * m;
        const scaledB = b * m;
        const targetC = c * m;

        const prompt = t(
          `In the system of equations below, $c$ is a constant:\n$$\\begin{cases} ${a}x + ${b}y = ${c} \\\\ ${scaledA}x + ${scaledB}y = c \\end{cases}$$\nIf the system has infinitely many solutions, what is the value of $c$?`,
          `在以下方程组中，$c$ 为常数：\n$$\\begin{cases} ${a}x + ${b}y = ${c} \\\\ ${scaledA}x + ${scaledB}y = c \\end{cases}$$\n如果该方程组有无穷多解，$c$ 的值是多少？`,
        );
        const solution = t(
          `**Step 1: Find the scale factor.** For infinitely many solutions the second equation must be a multiple of the first. Compare both pairs of coefficients:\n$$\\frac{${scaledA}}{${a}} = ${m}, \\qquad \\frac{${scaledB}}{${b}} = ${m}$$\n\n**Step 2: Scale the constant.** The constant is multiplied by the same factor:\n$$c = ${m} \\times ${c} = ${targetC}$$\n\n**Check.** Multiplying $${a}x + ${b}y = ${c}$ by $${m}$ gives $${scaledA}x + ${scaledB}y = ${targetC}$, exactly the second equation, so both describe one line.`,
          `**第一步：求倍数。**要有无穷多解，第二个方程必须是第一个方程的倍数。比较两对系数：\n$$\\frac{${scaledA}}{${a}} = ${m}, \\qquad \\frac{${scaledB}}{${b}} = ${m}$$\n\n**第二步：常数项乘以倍数。**常数项也乘以同一个倍数：\n$$c = ${m} \\times ${c} = ${targetC}$$\n\n**检验。**把 $${a}x + ${b}y = ${c}$ 乘以 $${m}$，得 $${scaledA}x + ${scaledB}y = ${targetC}$，正是第二个方程，所以两个方程表示同一条直线。`,
        );

        return numberProblem({
          prompt,
          answer: targetC,
          form: "integer",
          mistakes: distinct([
            why(
              c,
              "This is the first equation's constant left unscaled. It must be multiplied by the same factor as the coefficients.",
              "这是没有乘以倍数的第一个常数，它要和系数乘以同一个倍数。",
            ),
            why(
              m,
              "This is the scale factor itself. The constant is the first constant times that factor.",
              "这是倍数本身。所求常数是第一个常数乘以这个倍数。",
            ),
            why(
              scaledA * c,
              "This multiplies the constant by the second $x$-coefficient. It should be multiplied by the scale factor.",
              "这是把常数乘以第二个方程中 $x$ 的系数，应该乘以倍数。",
            ),
          ]),
          solution,
        });
      },
    },
  ],
};

/** satEquatingPolynomialCoefficients solves polynomial identities by equating coefficients. */
export const satEquatingPolynomialCoefficients: TopicDef = {
  id: "sat-equating-polynomial-coefficients",
  title: t("Equating Polynomial Coefficients in SAT Problems", "SAT 题中的多项式待定系数法"),
  summary: t(
    "Find unknown coefficients and constants in polynomial identities by expanding and equating corresponding terms.",
    "通过展开并比较同类项系数，求解多项式恒等式中的未知系数与常数。",
  ),
  prerequisites: ["equating-polynomial-coefficients"],
  encompasses: [{ topic: "equating-polynomial-coefficients", weight: 1 }],
  xp: 8,
  standards: ["CCSS.HSA.SSE.A.2"],
  intro: t(
    "The product $(x + 3)(2x - 1)$ equals $2x^2 + 5x - 3$ for every $x$. Two polynomials that are always equal have the same coefficients, term by term, so an unknown coefficient can be read off after expanding.\n\nCheck: at $x = 1$, the left side is $4 \\times 1 = 4$ and the right side is $2 + 5 - 3 = 4$.\n\nIn this lesson we expand products and match coefficients to find unknown constants.",
    "乘积 $(x + 3)(2x - 1)$ 对每个 $x$ 都等于 $2x^2 + 5x - 3$。总是相等的两个多项式，对应项的系数相同，所以展开后就能读出未知的系数。\n\n检验：当 $x = 1$ 时，左边是 $4 \\times 1 = 4$，右边是 $2 + 5 - 3 = 4$。\n\n本课我们展开乘积并比较系数，求出未知常数。",
  ),
  knowledgePoints: [
    {
      id: "sat-binomial-expansion-coefficients",
      title: t("Coefficients in Binomial Products", "二项式乘积中的未知系数"),
      explanation: t(
        "If two polynomials are equal for all values of $x$, the coefficients of like terms must be equal:\n$$(ax + b)(cx + d) = acx^2 + (ad + bc)x + bd$$\nEquating coefficients on both sides determines the unknown constants.\n\n> **Watch out.** The $x$-term gets two contributions, the outer product $ad$ and the inner product $bc$; use both, and add them. The products $ac$ and $bd$ belong to the $x^2$-term and the constant, not to the $x$-term.",
        "如果两个多项式对所有 $x$ 恒等，则同类项系数必须对应相等：\n$$(ax + b)(cx + d) = acx^2 + (ad + bc)x + bd$$\n通过令两边对应次数的系数相等，即可求出未知常数。\n\n> **注意。** 一次项来自两部分：外项之积 $ad$ 和内项之积 $bc$，两个都要用，并且相加。$ac$ 和 $bd$ 分别属于二次项和常数项，不属于一次项。",
      ),
      generate(rng) {
        const a = rng.int(2, 5);
        const b = rng.int(1, 6);
        const c = rng.int(2, 4);
        const d = rng.int(1, 5);

        const leadingCoeff = a * c;
        const middleCoeff = a * d + b * c;
        const constantTerm = b * d;

        const prompt = t(
          `The equation $(${a}x + ${b})(${c}x + ${d}) = ${leadingCoeff}x^2 + Bx + ${constantTerm}$ is true for all values of $x$. What is the value of $B$?`,
          `等式 $(${a}x + ${b})(${c}x + ${d}) = ${leadingCoeff}x^2 + Bx + ${constantTerm}$ 对所有 $x$ 的值均成立。$B$ 的值是多少？`,
        );
        const solution = t(
          `**Step 1: Find the products that give $x$.** The outer product is $${a}x \\times ${d} = ${a * d}x$ and the inner product is $${b} \\times ${c}x = ${b * c}x$.\n\n**Step 2: Add them.** The full expansion is\n$$(${a}x + ${b})(${c}x + ${d}) = ${leadingCoeff}x^2 + (${a * d} + ${b * c})x + ${constantTerm} = ${leadingCoeff}x^2 + ${middleCoeff}x + ${constantTerm}$$\nso equating the coefficients of $x$ gives $B = ${middleCoeff}$.\n\n**Check.** At $x = 1$ the left side is $${a + b} \\times ${c + d} = ${(a + b) * (c + d)}$, and the right side is $${leadingCoeff} + ${middleCoeff} + ${constantTerm} = ${leadingCoeff + middleCoeff + constantTerm}$.`,
          `**第一步：找出得到一次项的乘积。**外项之积是 $${a}x \\times ${d} = ${a * d}x$，内项之积是 $${b} \\times ${c}x = ${b * c}x$。\n\n**第二步：相加。**完整展开为\n$$(${a}x + ${b})(${c}x + ${d}) = ${leadingCoeff}x^2 + (${a * d} + ${b * c})x + ${constantTerm} = ${leadingCoeff}x^2 + ${middleCoeff}x + ${constantTerm}$$\n比较一次项系数，得 $B = ${middleCoeff}$。\n\n**检验。**当 $x = 1$ 时，左边是 $${a + b} \\times ${c + d} = ${(a + b) * (c + d)}$，右边是 $${leadingCoeff} + ${middleCoeff} + ${constantTerm} = ${leadingCoeff + middleCoeff + constantTerm}$。`,
        );

        return numberProblem({
          prompt,
          answer: middleCoeff,
          form: "integer",
          mistakes: distinct([
            why(
              a * c + b * d,
              "This adds the product of the first terms and the product of the last terms. Those give the $x^2$-term and the constant; the $x$-term comes from the outer and inner products.",
              "这是首项之积加末项之积，它们分别给出二次项和常数项；一次项来自外项之积与内项之积。",
            ),
            why(
              a * d,
              "This is only the outer product. The inner product also gives an $x$-term and must be added.",
              "这只是外项之积。内项之积也给出一次项，要加上。",
            ),
            why(
              b * c,
              "This is only the inner product. The outer product also gives an $x$-term and must be added.",
              "这只是内项之积。外项之积也给出一次项，要加上。",
            ),
          ]),
          solution,
        });
      },
    },
    {
      id: "sat-unknown-inside-a-factor",
      title: t("Finding an Unknown Inside a Factor", "求因式中的未知常数"),
      explanation: t(
        "When the unknown sits inside one of the factors, expand anyway, keeping the unknown as a letter, and then match the coefficient you are given. For\n$$(3x + 2)(4x + k) = 12x^2 + 23x + 2k$$\nthe $x$-coefficient on the left is $3k + 2 \\times 4 = 3k + 8$. Setting $3k + 8 = 23$ gives $k = 5$. Check with the constant term: $2k = 10$ on both sides.\n\n> **Watch out.** The unknown enters the $x$-coefficient multiplied by the other factor's leading coefficient. After subtracting the known product, divide by that coefficient; stopping before the division gives a multiple of $k$, not $k$.",
        "当未知数在某个因式里时，照样展开，把未知数保留为字母，再与已知系数比较。对于\n$$(3x + 2)(4x + k) = 12x^2 + 23x + 2k$$\n左边的一次项系数为 $3k + 2 \\times 4 = 3k + 8$。令 $3k + 8 = 23$，得 $k = 5$。用常数项检验：两边都是 $2k = 10$。\n\n> **注意。** 未知数进入一次项系数时，要乘以另一个因式的首项系数。减去已知的乘积后，还要除以这个系数；不除就得到 $k$ 的倍数，而不是 $k$。",
      ),
      generate(rng) {
        const a = rng.int(2, 6);
        const b = rng.int(1, 7);
        const c = rng.int(2, 5);
        const k = rng.int(2, 9);
        const middle = a * k + b * c;
        const bk = b === 1 ? "k" : `${b}k`;
        return numberProblem({
          prompt: t(
            `The equation $(${a}x + ${b})(${c}x + k) = ${a * c}x^2 + ${middle}x + ${bk}$, where $k$ is a constant, is true for all values of $x$. What is the value of $k$?`,
            `等式 $(${a}x + ${b})(${c}x + k) = ${a * c}x^2 + ${middle}x + ${bk}$（$k$ 为常数）对所有 $x$ 的值均成立。$k$ 的值是多少？`,
          ),
          answer: k,
          form: "integer",
          mistakes: distinct([
            why(
              a * k,
              `This is $${a}k$, the value after subtracting $${b * c}$. It still has to be divided by $${a}$.`,
              `这是减去 $${b * c}$ 后得到的 $${a}k$，还要除以 $${a}$。`,
            ),
            why(
              middle - a * c,
              `This subtracts $${a} \\times ${c}$, the product that gives $x^2$. The known part of the $x$-coefficient is $${b} \\times ${c} = ${b * c}$, and the rest must still be divided by $${a}$.`,
              `这是减去了给出二次项的乘积 $${a} \\times ${c}$。一次项系数中已知的部分是 $${b} \\times ${c} = ${b * c}$，剩下的还要除以 $${a}$。`,
            ),
          ]),
          solution: t(
            `**Step 1: Expand the $x$-coefficient.** The outer product is $${a}x \\times k = ${a}kx$ and the inner product is $${b} \\times ${c}x = ${b * c}x$, so the $x$-coefficient on the left is $${a}k + ${b * c}$.\n\n**Step 2: Match and solve.** Setting it equal to $${middle}$:\n$$${a}k + ${b * c} = ${middle}$$\n$$${a}k = ${a * k}$$\n$$k = ${k}$$\n\n**Check.** The constant terms agree: $${b} \\times ${k} = ${b * k}$ on both sides, and the $x$-coefficient is $${a} \\times ${k} + ${b * c} = ${middle}$.`,
            `**第一步：展开一次项系数。**外项之积是 $${a}x \\times k = ${a}kx$，内项之积是 $${b} \\times ${c}x = ${b * c}x$，所以左边的一次项系数是 $${a}k + ${b * c}$。\n\n**第二步：比较并求解。**令它等于 $${middle}$：\n$$${a}k + ${b * c} = ${middle}$$\n$$${a}k = ${a * k}$$\n$$k = ${k}$$\n\n**检验。**两边常数项一致：都是 $${b} \\times ${k} = ${b * k}$；一次项系数为 $${a} \\times ${k} + ${b * c} = ${middle}$。`,
          ),
        });
      },
    },
  ],
};

/** satMarginOfErrorInterpretation interprets margins of error in survey estimates. */
export const satMarginOfErrorInterpretation: TopicDef = {
  id: "sat-margin-of-error-interpretation",
  title: t("Interpreting Margin of Error", "识读与解释抽样误差范围"),
  summary: t(
    "Interpret margin of error from sample surveys to determine plausible population ranges and evaluate sample size effects.",
    "解读抽样调查中的误差范围，确定总体参数的合理区间，并评估样本容量对误差的影响。",
  ),
  prerequisites: ["sampling"],
  encompasses: [],
  xp: 8,
  standards: ["CCSS.HSS.IC.B.4"],
  intro: t(
    "A poll of a random sample finds that $48\\%$ of residents support a new park, with a margin of error of $3$ percentage points. So the share of all residents who support it is plausibly between $45\\%$ and $51\\%$.\n\nCheck: $48 - 3 = 45$ and $48 + 3 = 51$, and the estimate $48$ sits in the middle.\n\nIn this lesson we turn a margin of error into a range of plausible values and see how the sample size affects it.",
    "对随机样本的调查发现，$48\\%$ 的居民支持新建公园，误差范围是 $3$ 个百分点。所以全体居民中支持者的比例合理地介于 $45\\%$ 与 $51\\%$ 之间。\n\n检验：$48 - 3 = 45$，$48 + 3 = 51$，估计值 $48$ 正在中间。\n\n本课我们把误差范围化为合理值的区间，并看样本容量如何影响它。",
  ),
  knowledgePoints: [
    {
      id: "sat-plausible-interval-bounds",
      title: t("Plausible Value Intervals", "总体参数的置信合理区间"),
      explanation: t(
        "When a survey reports an estimate of $p\\%$ with a **margin of error** of $e\\%$, the plausible range for the true population percentage is $[p - e, p + e]$.\n\n> **Watch out.** The margin of error is added on one side and subtracted on the other, once each; the whole interval is $2e$ wide. The estimate itself is the middle of the interval, not its largest or smallest plausible value.",
        "当一项调查报告估计值为 $p\\%$ 且**误差范围**为 $e\\%$ 时，真实总体百分比的合理区间为 $[p - e, p + e]$。\n\n> **注意。** 误差范围在一侧加一次、另一侧减一次，整个区间宽 $2e$。估计值本身是区间的中点，不是最大或最小的合理值。",
      ),
      generate(rng) {
        const p = rng.int(35, 75);
        const e = rng.int(2, 5);
        const askUpper = rng.bool();
        const bound = askUpper ? p + e : p - e;

        const prompt = t(
          `A random survey of voters finds that $${p}\\%$ favor a proposed measure, with an associated margin of error of $${e}\\%$. What is the ${askUpper ? "maximum" : "minimum"} plausible percentage of all voters in the population who favor the measure?`,
          `一项对选民的随机调查发现，有 $${p}\\%$ 的人支持某项提案，该调查的误差范围为 $${e}\\%$。总体中支持该提案的选民比例的${askUpper ? "最大" : "最小"}合理百分比是多少？`,
        );
        const solution = t(
          `**Step 1: Write the interval.** The plausible values are the estimate plus or minus the margin:\n$$${p} - ${e} = ${p - e}, \\qquad ${p} + ${e} = ${p + e}$$\nso the interval runs from $${p - e}\\%$ to $${p + e}\\%$.\n\n**Step 2: Take the ${askUpper ? "upper" : "lower"} end.** The ${askUpper ? "maximum" : "minimum"} plausible percentage is $${bound}\\%$.\n\n**Check.** $${bound}$ is $${e}$ ${askUpper ? "above" : "below"} the estimate $${p}$, exactly one margin of error away.`,
          `**第一步：写出区间。**合理值是估计值加减误差范围：\n$$${p} - ${e} = ${p - e}, \\qquad ${p} + ${e} = ${p + e}$$\n所以区间从 $${p - e}\\%$ 到 $${p + e}\\%$。\n\n**第二步：取${askUpper ? "上" : "下"}端。**${askUpper ? "最大" : "最小"}合理百分比是 $${bound}\\%$。\n\n**检验。**$${bound}$ 比估计值 $${p}$ ${askUpper ? "大" : "小"} $${e}$，恰好相差一个误差范围。`,
        );

        return numberProblem({
          prompt,
          answer: bound,
          form: "integer",
          unit: "%",
          mistakes: distinct([
            why(
              askUpper ? p - e : p + e,
              `This is the other end of the interval, the ${askUpper ? "minimum" : "maximum"} plausible percentage.`,
              `这是区间的另一端，即${askUpper ? "最小" : "最大"}合理百分比。`,
            ),
            why(
              p,
              "This is the estimate itself, the middle of the interval. The margin of error moves it to the end.",
              "这是估计值本身，是区间的中点。要加减误差范围才到端点。",
            ),
            why(
              askUpper ? p + 2 * e : p - 2 * e,
              "This moves two margins of error away from the estimate. The interval reaches only one margin on each side.",
              "这离估计值有两个误差范围。区间每侧只延伸一个误差范围。",
            ),
          ]),
          solution,
        });
      },
    },
    {
      id: "sat-sample-size-and-margin-of-error",
      title: t("Sample Size Effect on Margin of Error", "样本容量对误差范围的影响"),
      explanation: t(
        "Increasing the sample size of a random survey reduces the margin of error, making the estimate more precise. Decreasing sample size increases the margin of error.\n\n> **Watch out.** The direction is opposite: a larger sample gives a **smaller** margin. The change is also not proportional; the margin shrinks roughly like $\\frac{1}{\\sqrt{n}}$, so four times the sample only halves it.",
        "增大随机调查的样本容量会减小误差范围，使估计更加精确；减小样本容量则会增大误差范围。\n\n> **注意。** 方向相反：样本越大，误差范围越**小**。变化也不成正比；误差范围大约按 $\\frac{1}{\\sqrt{n}}$ 变化，所以样本扩大到四倍，误差范围只减半。",
      ),
      generate(rng) {
        const small = rng.int(3, 8) * 100;
        const ratio = rng.pick([2, 4]);
        const large = small * ratio;
        const grows = rng.bool();
        const [n1, n2] = grows ? [small, large] : [large, small];
        const e1 = rng.int(4, 7);

        const decrease = t("The margin of error will decrease.", "误差范围会减小。");
        const increase = t("The margin of error will increase.", "误差范围会增大。");
        const same = t("The margin of error will remain exactly the same.", "误差范围保持完全不变。");
        const unknown = t("The margin of error cannot be predicted from the sample size.", "无法根据样本量判断误差范围的变化。");
        const correct = grows ? decrease : increase;
        const options = rng.shuffle([decrease, increase, same, unknown]);

        const prompt = t(
          `A researcher conducts a poll with $${n1}$ randomly selected adults and reports a margin of error of $${e1}\\%$. If a second identical poll is conducted with a ${grows ? "larger" : "smaller"} sample of $${n2}$ adults from the same population, how is the margin of error expected to change?`,
          `研究人员对随机抽选的 $${n1}$ 名成年人进行民意调查，报告的误差范围为 $${e1}\\%$。如果从同一总体中抽取${grows ? "更大" : "更小"}的样本（$${n2}$ 人）进行第二次相同调查，预期的误差范围将如何变化？`,
        );
        const root = ratio === 4 ? "2" : "\\sqrt{2}";
        const solution = grows
          ? t(
              `**Step 1: Compare the samples.** The sample grows from $${n1}$ to $${n2}$, which is $${ratio}$ times as many adults.\n\n**Step 2: Apply the rule.** A larger random sample gives more information and less sampling variability, so the margin of error decreases.\n\n**Check.** The margin is roughly proportional to $\\frac{1}{\\sqrt{n}}$, so multiplying the sample by $${ratio}$ divides the margin by about $${root}$, which makes it smaller than $${e1}\\%$.`,
              `**第一步：比较样本。**样本从 $${n1}$ 增大到 $${n2}$，是原来的 $${ratio}$ 倍。\n\n**第二步：运用规律。**随机样本越大，信息越多，抽样波动越小，所以误差范围减小。\n\n**检验。**误差范围大约与 $\\frac{1}{\\sqrt{n}}$ 成正比，样本乘以 $${ratio}$，误差范围约除以 $${root}$，小于 $${e1}\\%$。`,
            )
          : t(
              `**Step 1: Compare the samples.** The sample shrinks from $${n1}$ to $${n2}$, which is $\\frac{1}{${ratio}}$ as many adults.\n\n**Step 2: Apply the rule.** A smaller random sample gives less information and more sampling variability, so the margin of error increases.\n\n**Check.** The margin is roughly proportional to $\\frac{1}{\\sqrt{n}}$, so dividing the sample by $${ratio}$ multiplies the margin by about $${root}$, which makes it larger than $${e1}\\%$.`,
              `**第一步：比较样本。**样本从 $${n1}$ 减小到 $${n2}$，是原来的 $\\frac{1}{${ratio}}$。\n\n**第二步：运用规律。**随机样本越小，信息越少，抽样波动越大，所以误差范围增大。\n\n**检验。**误差范围大约与 $\\frac{1}{\\sqrt{n}}$ 成正比，样本除以 $${ratio}$，误差范围约乘以 $${root}$，大于 $${e1}\\%$。`,
            );

        return reasoned(choiceProblem({ prompt, options, correct: options.indexOf(correct), solution }), [
          [
            decrease.en,
            "A smaller sample carries less information, so the margin of error grows rather than shrinks.",
            "样本越小，信息越少，所以误差范围变大而不是变小。",
          ],
          [
            increase.en,
            "A larger sample carries more information, so the estimate is more precise and the margin of error shrinks.",
            "样本越大，信息越多，估计越精确，所以误差范围变小。",
          ],
          [
            same.en,
            "The margin of error depends on the sample size, so changing the size changes it.",
            "误差范围取决于样本容量，容量变了，误差范围也会变。",
          ],
          [
            unknown.en,
            "The direction is predictable: for random samples from the same population, more people give a smaller margin.",
            "变化方向是可以判断的：从同一总体随机抽样，人数越多，误差范围越小。",
          ],
        ]);
      },
    },
  ],
};

/** satExponentialModelRewriting interprets growth factors and rewritten exponential equations. */
export const satExponentialModelRewriting: TopicDef = {
  id: "sat-exponential-model-rewriting",
  title: t("Working With Equivalent Forms of Exponential Functions", "指数函数的等价形式"),
  summary: t(
    "Rewrite exponential equations and interpret percent growth or decay rates over different time periods.",
    "改写指数方程并解释不同时间周期下的百分比增长率或衰减率。",
  ),
  prerequisites: ["exponential-functions"],
  encompasses: [],
  xp: 8,
  standards: ["CCSS.HSF.IF.C.8b"],
  intro: t(
    "A town of $2000$ people grows by $3\\%$ a year, so its population is $P(t) = 2000(1.03)^t$ after $t$ years, and after one year it has $2060$ people.\n\nCheck: $2000 \\times 0.03 = 60$, and $2000 + 60 = 2060$.\n\nIn this lesson we read the percent change from an exponential model and rewrite the model for a shorter period.",
    "一个有 $2000$ 人的小镇每年增长 $3\\%$，所以 $t$ 年后人口为 $P(t) = 2000(1.03)^t$，一年后有 $2060$ 人。\n\n检验：$2000 \\times 0.03 = 60$，$2000 + 60 = 2060$。\n\n本课我们从指数模型中读出百分比变化，并把模型改写成较短周期的形式。",
  ),
  knowledgePoints: [
    {
      id: "sat-exponential-growth-percent",
      title: t("Interpreting Annual Growth Percent", "解读年增长百分比"),
      explanation: t(
        "In an exponential model $P(t) = a(1 + r)^t$, the growth factor is $b = 1 + r$. The annual percentage increase is $r \\times 100\\% = (b - 1) \\times 100\\%$.\n\nFor example, if $P(t) = 500(1.08)^t$, the annual rate of increase is $(1.08 - 1) \\times 100\\% = 8\\%$.\n\n> **Watch out.** The factor $1.08$ means the new amount is $108\\%$ of the old one; the increase is only the part above $100\\%$. The rate is a percent of the amount, not the number added in the first year.",
        "在指数模型 $P(t) = a(1 + r)^t$ 中，增长因子为 $b = 1 + r$。年百分比增长率为 $r \\times 100\\% = (b - 1) \\times 100\\%$。\n\n例如，若 $P(t) = 500(1.08)^t$，则年增长率为 $(1.08 - 1) \\times 100\\% = 8\\%$。\n\n> **注意。** 因子 $1.08$ 表示新的量是原来的 $108\\%$，增长的只是超过 $100\\%$ 的部分。增长率是相对于原量的百分比，不是第一年增加的数量。",
      ),
      generate(rng) {
        const initial = rng.int(2, 20) * 50;
        const percent = rng.int(3, 18);
        const pctStr = String(percent).padStart(2, "0");
        const growthFactor = `1.${pctStr}`;
        const added = (initial * percent) / 100;

        const prompt = t(
          `The population of an endangered animal species is modeled by $P(t) = ${initial}(${growthFactor})^t$, where $t$ is the number of years since the start of a conservation program. By what percentage does the population increase each year?`,
          `某濒危动物种群数量模型为 $P(t) = ${initial}(${growthFactor})^t$，其中 $t$ 为保护计划启动以来的年数。该种群数量每年增加百分之几？`,
        );
        const solution = t(
          `**Step 1: Read the growth factor.** Each year the population is multiplied by the base, $${growthFactor} = 1 + 0.${pctStr}$.\n\n**Step 2: Convert the rate to a percent.** The part above $1$ is the rate:\n$$0.${pctStr} \\times 100\\% = ${percent}\\%$$\n\n**Check.** After one year $P(1) = ${initial} \\times ${growthFactor} = ${initial + added}$, an increase of $${added}$, and $\\frac{${added}}{${initial}} = 0.${pctStr}$.`,
          `**第一步：读出增长因子。**每年种群数量乘以底数 $${growthFactor} = 1 + 0.${pctStr}$。\n\n**第二步：把增长率化成百分数。**超过 $1$ 的部分是增长率：\n$$0.${pctStr} \\times 100\\% = ${percent}\\%$$\n\n**检验。**一年后 $P(1) = ${initial} \\times ${growthFactor} = ${initial + added}$，增加了 $${added}$，而 $\\frac{${added}}{${initial}} = 0.${pctStr}$。`,
        );

        return numberProblem({
          prompt,
          answer: percent,
          form: "integer",
          unit: "%",
          mistakes: distinct([
            why(
              100 + percent,
              `This is the new population as a percent of the old one. The increase is only the part above $100\\%$.`,
              `这是新数量相对于原数量的百分比。增长的只是超过 $100\\%$ 的部分。`,
            ),
            ...(Number.isInteger(added)
              ? [
                  why(
                    added,
                    "This is the number of animals added in the first year. The question asks for the percent of the population.",
                    "这是第一年增加的动物数量，而题目问的是占种群数量的百分比。",
                  ),
                ]
              : []),
          ]),
          solution,
        });
      },
    },
    {
      id: "sat-growth-over-a-shorter-period",
      title: t("Percent Change over a Shorter Period", "较短周期内的百分比变化"),
      explanation: t(
        "A yearly factor can be rewritten for a shorter period with the exponent rules. Every half year is $\\frac{1}{2}$ of a year, so the half-year factor $q$ must satisfy $q^2 = b$, and\n$$a\\,b^t = a\\,(q^2)^t = a\\,q^{2t},$$\nwhere $2t$ counts half years. For $P(t) = 800(1.21)^t$, $q = \\sqrt{1.21} = 1.1$, so the quantity grows by $10\\%$ every half year, not by half of $21\\%$.\n\n> **Watch out.** Factors multiply, so two half years compound: the half-year factor is the square root of the yearly factor, not the yearly change cut in half. Answer for the period asked; the yearly percent is not the half-year percent.",
        "年增长因子可以用指数法则改写成较短周期的因子。每半年是 $\\frac{1}{2}$ 年，所以半年因子 $q$ 满足 $q^2 = b$，并且\n$$a\\,b^t = a\\,(q^2)^t = a\\,q^{2t},$$\n其中 $2t$ 是半年的个数。对于 $P(t) = 800(1.21)^t$，$q = \\sqrt{1.21} = 1.1$，所以该量每半年增长 $10\\%$，而不是 $21\\%$ 的一半。\n\n> **注意。** 因子是相乘的，两个半年会复合：半年因子是年因子的平方根，而不是年变化量的一半。要按题目问的周期作答，年百分比不是半年百分比。",
      ),
      generate(rng) {
        const q = rng.pick([110, 120, 130, 140, 150, 90, 80, 70, 60, 105, 95, 102, 98]);
        const square = q * q;
        const dec = (n: number) => (n / 10000).toString();
        const base = dec(square);
        const initial = rng.int(2, 30) * 100;
        const change = Math.abs(q - 100);
        const grows = q > 100;
        const yearly = Math.abs(square - 10000) / 100;
        const [what, whatZh] = rng.pick([
          ["the number of users of an app", "某应用的用户数"],
          ["the value of a machine", "一台机器的价值"],
          ["the mass of a sample", "一个样本的质量"],
          ["the population of a town", "某镇的人口"],
        ] as const);
        const half = dec(q * 100);
        return numberProblem({
          prompt: t(
            `The function $f(t) = ${initial}(${base})^t$ models ${what}, where $t$ is the time in years. By what percent does it ${grows ? "increase" : "decrease"} every half year?`,
            `函数 $f(t) = ${initial}(${base})^t$ 描述${whatZh}，其中 $t$ 为时间（年）。它每半年${grows ? "增加" : "减少"}百分之几？`,
          ),
          answer: change,
          form: "integer",
          unit: "%",
          mistakes: distinct(
            [
              why(
                yearly,
                `This is the change over a whole year, from the factor $${base}$. The question asks for one half year.`,
                `这是由因子 $${base}$ 得到的一整年的变化，而题目问的是半年。`,
              ),
              why(
                yearly / 2,
                `This halves the yearly change. Factors multiply, so the half-year factor is $\\sqrt{${base}}$, not half the change.`,
                `这是把年变化量减半。因子相乘，所以半年因子是 $\\sqrt{${base}}$，而不是变化量的一半。`,
              ),
              why(
                change * 2,
                "This doubles the half-year change, as if the changes added over a year. The question asks for one half year.",
                "这是把半年的变化量加倍，好像一年内的变化是相加的。题目问的是半年。",
              ),
            ].filter((m) => Number.isInteger(m.value)),
          ),
          solution: t(
            `**Step 1: Write the base as a square.** Since $${half} \\times ${half} = ${base}$,\n$$f(t) = ${initial}(${base})^t = ${initial}\\left((${half})^2\\right)^t = ${initial}(${half})^{2t}$$\nwhere $2t$ counts half years.\n\n**Step 2: Read the half-year factor.** Each half year multiplies by $${half}$, which is $1 ${grows ? "+" : "-"} ${change / 100}$, a ${change}% ${grows ? "increase" : "decrease"}.\n\n**Check.** Two half years give $${half} \\times ${half} = ${base}$, the yearly factor in the model.`,
            `**第一步：把底数写成平方。**因为 $${half} \\times ${half} = ${base}$，\n$$f(t) = ${initial}(${base})^t = ${initial}\\left((${half})^2\\right)^t = ${initial}(${half})^{2t}$$\n其中 $2t$ 是半年的个数。\n\n**第二步：读出半年因子。**每半年乘以 $${half}$，即 $1 ${grows ? "+" : "-"} ${change / 100}$，表示每半年${grows ? "增加" : "减少"} ${change}%。\n\n**检验。**两个半年得 $${half} \\times ${half} = ${base}$，正是模型中的年因子。`,
          ),
        });
      },
    },
  ],
};

/** satQuadraticVertexAndConstants finds vertex coordinates and extremum values. */
export const satQuadraticVertexAndConstants: TopicDef = {
  id: "sat-quadratic-vertex-and-constants",
  title: t("Quadratic Vertex and Minimum-Maximum Values", "二次函数的顶点与极值分析"),
  summary: t(
    "Determine unknown constants and optimal values of quadratic models using the vertex and symmetry.",
    "利用顶点与对称性确定二次模型的未知常数与最值。",
  ),
  prerequisites: ["the-vertex-form-of-a-parabola"],
  encompasses: [],
  xp: 8,
  standards: ["CCSS.HSA.CED.A.1", "CCSS.HSF.IF.C.8a"],
  intro: t(
    "A ball's height is $h(t) = -5(t - 2)^2 + 20$ meters after $t$ seconds. The square is never negative and is subtracted, so the ball is highest, at $20$ meters, when $t = 2$.\n\nCheck: $h(1) = h(3) = -5 + 20 = 15$, lower than $20$.\n\nIn this lesson we find the largest or smallest value of a quadratic and the constants that place its vertex.",
    "球在 $t$ 秒后的高度为 $h(t) = -5(t - 2)^2 + 20$ 米。平方项不会是负数，而且是被减去的，所以当 $t = 2$ 时球最高，为 $20$ 米。\n\n检验：$h(1) = h(3) = -5 + 20 = 15$，比 $20$ 低。\n\n本课我们求二次函数的最大值或最小值，以及决定顶点位置的常数。",
  ),
  knowledgePoints: [
    {
      id: "sat-vertex-extremum-value",
      title: t("Minimum or Maximum Value of a Quadratic", "二次函数的最值"),
      explanation: t(
        "For a parabola in vertex form $f(x) = a(x - h)^2 + k$, if $a > 0$, the parabola opens upward and has a minimum value of $k$ at $x = h$.\n\nIf $a < 0$, it opens downward and has a maximum value of $k$ at $x = h$.\n\n> **Watch out.** The value is $k$, the output at the vertex; $h$ is only where it happens. Do not substitute $x = 0$: $f(0)$ is the $y$-intercept, which is not the extreme value unless the vertex sits on the $y$-axis.",
        "对于顶点式抛物线 $f(x) = a(x - h)^2 + k$，若 $a > 0$，抛物线开口向上，在 $x = h$ 处取得最小值 $k$；若 $a < 0$，抛物线开口向下，在 $x = h$ 处取得最大值 $k$。\n\n> **注意。** 最值是 $k$，即顶点处的函数值；$h$ 只是取得最值的位置。不要代入 $x = 0$：$f(0)$ 是纵截距，除非顶点在纵轴上，否则它不是最值。",
      ),
      generate(rng) {
        const a = rng.int(1, 4);
        const h = rng.int(2, 9);
        const k = rng.int(5, 30);
        const isOpenUp = rng.bool();
        const coeff = isOpenUp ? a : -a;

        const expr = coeff === 1 ? `(x - ${h})^2 + ${k}` : coeff === -1 ? `-(x - ${h})^2 + ${k}` : `${coeff}(x - ${h})^2 + ${k}`;

        const prompt = t(
          `The function $f$ is defined by $f(x) = ${expr}$. What is the ${isOpenUp ? "minimum" : "maximum"} value of $f(x)$?`,
          `函数 $f$ 定义为 $f(x) = ${expr}$。$f(x)$ 的${isOpenUp ? "最小" : "最大"}值是多少？`,
        );
        const solution = t(
          `**Step 1: Read the vertex.** The function is in vertex form $a(x - h)^2 + k$ with $a = ${coeff}$, $h = ${h}$ and $k = ${k}$, so the vertex is $(${h}, ${k})$.\n\n**Step 2: Use the sign of $a$.** Since $a = ${coeff}$ is ${isOpenUp ? "positive" : "negative"}, the parabola opens ${isOpenUp ? "upward" : "downward"}, and its ${isOpenUp ? "minimum" : "maximum"} is the output at the vertex, $${k}$.\n\n**Check.** $f(${h}) = ${k}$, while $f(${h + 1}) = ${coeff} \\times 1 + ${k} = ${coeff + k}$ is ${isOpenUp ? "larger" : "smaller"}; any $x \\neq ${h}$ makes the square positive and moves $f(x)$ ${isOpenUp ? "up" : "down"}.`,
          `**第一步：读出顶点。**函数是顶点式 $a(x - h)^2 + k$，其中 $a = ${coeff}$，$h = ${h}$，$k = ${k}$，所以顶点是 $(${h}, ${k})$。\n\n**第二步：看二次项系数的符号。**因为 $a = ${coeff}$ 是${isOpenUp ? "正" : "负"}数，抛物线开口向${isOpenUp ? "上" : "下"}，它的${isOpenUp ? "最小" : "最大"}值就是顶点处的函数值 $${k}$。\n\n**检验。**$f(${h}) = ${k}$，而 $f(${h + 1}) = ${coeff} \\times 1 + ${k} = ${coeff + k}$ ${isOpenUp ? "更大" : "更小"}；任何 $x \\neq ${h}$ 都使平方项为正，$f(x)$ 随之${isOpenUp ? "变大" : "变小"}。`,
        );

        return numberProblem({
          prompt,
          answer: k,
          form: "integer",
          mistakes: distinct([
            why(
              h,
              `This is the $x$-coordinate of the vertex, where the ${isOpenUp ? "minimum" : "maximum"} occurs. The value is the output there, $k$.`,
              `这是顶点的横坐标，即取得${isOpenUp ? "最小" : "最大"}值的位置。最值是该处的函数值 $k$。`,
            ),
            why(
              coeff * h * h + k,
              "This is $f(0)$, the $y$-intercept. The extreme value is at the vertex, not at $x = 0$.",
              "这是 $f(0)$，即纵截距。最值在顶点处取得，不在 $x = 0$ 处。",
            ),
          ]),
          solution,
        });
      },
    },
    {
      id: "sat-constant-from-the-vertex",
      title: t("Finding a Coefficient from the Vertex", "由顶点求系数"),
      explanation: t(
        "In standard form $f(x) = ax^2 + bx + c$, the vertex has $x$-coordinate $-\\frac{b}{2a}$. If the minimum or maximum is known to occur at $x = h$, then $-\\frac{b}{2a} = h$, so $b = -2ah$.\n\nFor $f(x) = 3x^2 + bx + 5$ with its minimum at $x = 2$: $b = -2 \\times 3 \\times 2 = -12$. Check: $-\\frac{-12}{2 \\times 3} = 2$.\n\n> **Watch out.** Keep all three parts of $-\\frac{b}{2a}$: the minus sign, the $2$ and the $a$. Dropping the sign flips $b$; dropping the $2$ or the $a$ gives the wrong size.",
        "在一般式 $f(x) = ax^2 + bx + c$ 中，顶点的横坐标为 $-\\frac{b}{2a}$。若已知最小值或最大值在 $x = h$ 处取得，则 $-\\frac{b}{2a} = h$，所以 $b = -2ah$。\n\n对于在 $x = 2$ 处取得最小值的 $f(x) = 3x^2 + bx + 5$：$b = -2 \\times 3 \\times 2 = -12$。检验：$-\\frac{-12}{2 \\times 3} = 2$。\n\n> **注意。** $-\\frac{b}{2a}$ 的三部分都要保留：负号、$2$ 和 $a$。丢掉负号，$b$ 的符号就反了；丢掉 $2$ 或 $a$，大小就错了。",
      ),
      generate(rng) {
        const up = rng.bool();
        const a = (up ? 1 : -1) * rng.int(1, 5);
        const h = rng.pick([-1, 1]) * rng.int(1, 8);
        const c = rng.int(-9, 20);
        const b = -2 * a * h;
        const lead = a === 1 ? "" : a === -1 ? "-" : `${a}`;
        const cTex = c < 0 ? ` - ${-c}` : c === 0 ? "" : ` + ${c}`;
        return numberProblem({
          prompt: t(
            `The function $f(x) = ${lead}x^2 + bx${cTex}$, where $b$ is a constant, reaches its ${up ? "minimum" : "maximum"} value at $x = ${h}$. What is the value of $b$?`,
            `函数 $f(x) = ${lead}x^2 + bx${cTex}$（$b$ 为常数）在 $x = ${h}$ 处取得${up ? "最小" : "最大"}值。$b$ 的值是多少？`,
          ),
          answer: b,
          form: "integer",
          mistakes: distinct([
            why(
              -b,
              "This has the wrong sign: it solves $\\frac{b}{2a} = h$, dropping the minus sign of the vertex formula.",
              "符号错了：这是解 $\\frac{b}{2a} = h$，丢掉了顶点公式中的负号。",
            ),
            why(
              -a * h,
              "This solves $-\\frac{b}{a} = h$, leaving out the $2$ in the vertex formula.",
              "这是解 $-\\frac{b}{a} = h$，漏掉了顶点公式中的 $2$。",
            ),
            why(
              -2 * h,
              `This solves $-\\frac{b}{2} = h$, as if $a$ were $1$. Here $a = ${a}$.`,
              `这是解 $-\\frac{b}{2} = h$，好像 $a$ 等于 $1$。这里 $a = ${a}$。`,
            ),
          ]),
          solution: t(
            `**Step 1: Use the vertex formula.** The vertex is at $x = -\\frac{b}{2a}$, and here $a = ${a}$, so\n$$-\\frac{b}{2 \\times ${paren(a)}} = ${h}$$\n\n**Step 2: Solve for $b$.** Multiply both sides by $-2 \\times ${paren(a)}$:\n$$b = -2 \\times ${paren(a)} \\times ${paren(h)} = ${b}$$\n\n**Check.** $-\\frac{${b}}{2 \\times ${paren(a)}} = -\\frac{${b}}{${2 * a}} = ${h}$, so the vertex is at $x = ${h}$, and since $a ${up ? ">" : "<"} 0$ it is a ${up ? "minimum" : "maximum"}.`,
            `**第一步：用顶点公式。**顶点横坐标为 $x = -\\frac{b}{2a}$，这里 $a = ${a}$，所以\n$$-\\frac{b}{2 \\times ${paren(a)}} = ${h}$$\n\n**第二步：求一次项系数。**两边同乘以 $-2 \\times ${paren(a)}$：\n$$b = -2 \\times ${paren(a)} \\times ${paren(h)} = ${b}$$\n\n**检验。**$-\\frac{${b}}{2 \\times ${paren(a)}} = -\\frac{${b}}{${2 * a}} = ${h}$，所以顶点在 $x = ${h}$ 处；又因为 $a ${up ? ">" : "<"} 0$，这是${up ? "最小" : "最大"}值。`,
          ),
        });
      },
    },
  ],
};

/** satMathStrategyTopics contains high-leverage SAT problem-solving topics. */
export const satMathStrategyTopics: readonly TopicDef[] = [
  satLinearSystemsUnknownConstants,
  satEquatingPolynomialCoefficients,
  satMarginOfErrorInterpretation,
  satExponentialModelRewriting,
  satQuadraticVertexAndConstants,
];
