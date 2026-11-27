import { t } from "@ga/content";

import type { ExamLesson } from "../exam.ts";

/** satExamLessons are the lessons of the SAT exam topics, by topic id. */
export const satExamLessons: Readonly<Record<string, ExamLesson>> = {
  "sat-exam-adding-polynomials": {
    intro: t(
      "A store tracks two product lines with $(2x^2 + 3x - 1)$ and $(x^2 - 5x + 4)$ items. The SAT asks for the total as one of four look-alike expressions, and adding like terms gives $3x^2 - 2x + 3$.\n\nCheck: at $x = 1$ the parts are $4$ and $0$, and $3 - 2 + 3 = 4$.\n\nIn this lesson we add and subtract polynomials by combining like terms, and check the result at $x = 1$.",
      "商店用 $(2x^2 + 3x - 1)$ 和 $(x^2 - 5x + 4)$ 记录两类商品的件数。SAT 要在四个相似的式子中选出总数，合并同类项得 $3x^2 - 2x + 3$。\n\n检验：$x = 1$ 时两部分分别是 $4$ 和 $0$，而 $3 - 2 + 3 = 4$。\n\n本课我们通过合并同类项做多项式的加减，并用 $x = 1$ 检验结果。",
    ),
    watch: t(
      "When the $x$ coefficients cancel, the $x$ term disappears: $(x^2 + 4x) + (2x^2 - 4x + 1) = 3x^2 + 1$.",
      "一次项系数相互抵消时，一次项就消失了：$(x^2 + 4x) + (2x^2 - 4x + 1) = 3x^2 + 1$。",
    ),
    hardWatch: t(
      "A minus sign in front of the parentheses flips the constant too: $(x^2 + 2) - (x^2 - 6) = 8$.",
      "括号前的减号也会改变常数的符号：$(x^2 + 2) - (x^2 - 6) = 8$。",
    ),
    tip: t(
      "To add polynomials, drop the parentheses and combine like terms: add the coefficients of each power of $x$ and keep the power unchanged. For example, $(2x^2 + x) + (x^2 + 5x) = 3x^2 + 6x$. A term whose coefficients cancel disappears, so do not leave a zero term behind.",
      "多项式相加时，去掉括号后合并同类项：把 $x$ 的同次幂系数相加，幂次不变。例如 $(2x^2 + x) + (x^2 + 5x) = 3x^2 + 6x$。如果某一项的系数相互抵消，这一项就消失了，不必保留零项。",
    ),
    hardTip: t(
      "Subtracting a polynomial changes the sign of every term in the second parentheses, not just the first: $(x^2 + 3x) - (x^2 - 2x) = 5x$. Then read off the coefficient the unknown stands for by matching powers of $x$ on both sides. The usual wrong answer forgets to flip a negative term.",
      "减去一个多项式时，第二个括号里的每一项都要变号，而不只是第一项：$(x^2 + 3x) - (x^2 - 2x) = 5x$。然后比较等式两边 $x$ 的同次幂，读出未知数对应的系数。常见的错误答案就是忘了给负项变号。",
    ),
  },
  "sat-exam-adding-polynomials-using-the-distributive-law": {
    intro: t(
      "A teacher hands out $3$ kits of $2x + 1$ pieces and $2$ kits of $x + 4$ pieces. The total is $3(2x + 1) + 2(x + 4) = 6x + 3 + 2x + 8 = 8x + 11$.\n\nCheck: at $x = 1$ the kits hold $3$ and $5$ pieces, $3 \\times 3 + 2 \\times 5 = 19$, and $8 + 11 = 19$.\n\nIn this lesson we distribute each factor through its parentheses and then combine like terms.",
      "老师发了 $3$ 套每套 $2x + 1$ 件的材料和 $2$ 套每套 $x + 4$ 件的材料。总数为 $3(2x + 1) + 2(x + 4) = 6x + 3 + 2x + 8 = 8x + 11$。\n\n检验：$x = 1$ 时每套分别有 $3$ 件和 $5$ 件，$3 \\times 3 + 2 \\times 5 = 19$，而 $8 + 11 = 19$。\n\n本课我们把每个因数乘进它的括号，再合并同类项。",
    ),
    watch: t(
      "A factor multiplies every term inside, including a negative one: $5(2 - x) = 10 - 5x$.",
      "因数要乘括号内的每一项，包括负的那一项：$5(2 - x) = 10 - 5x$。",
    ),
    hardWatch: t(
      "A minus sign alone in front of parentheses still flips every sign: $-(4 - x) = -4 + x$.",
      "括号前只有一个负号时，括号内每一项照样要变号：$-(4 - x) = -4 + x$。",
    ),
    tip: t(
      "First multiply each outside number through its parentheses, then add the two results by combining like terms. For example, $2(x + 5) + 4(x - 1) = 2x + 10 + 4x - 4 = 6x + 6$. The trap is multiplying only the first term inside a parenthesis.",
      "先把括号外的数分别乘进各自的括号，再把两个结果合并同类项。例如 $2(x + 5) + 4(x - 1) = 2x + 10 + 4x - 4 = 6x + 6$。容易犯的错误是只乘了括号里的第一项。",
    ),
    hardTip: t(
      "When the second product is subtracted, distribute the negative along with the factor, so a minus inside turns into a plus: $2(x + 5) - 4(x - 1) = 2x + 10 - 4x + 4 = -2x + 14$. Then match the $x$ coefficient and constant with $px + q$, and report only the one asked for.",
      "如果第二个乘积是被减去的，要把负号连同系数一起分配，括号内的减号因此变成加号：$2(x + 5) - 4(x - 1) = 2x + 10 - 4x + 4 = -2x + 14$。再与 $px + q$ 对照 $x$ 的系数和常数项，只回答题目问的那一个。",
    ),
  },
  "sat-exam-multiplying-binomials": {
    intro: t(
      "A rectangle has sides $x + 3$ and $2x - 1$, so its area is $(x + 3)(2x - 1) = 2x^2 - x + 6x - 3 = 2x^2 + 5x - 3$.\n\nCheck: at $x = 2$ the sides are $5$ and $3$, the area is $15$, and $8 + 10 - 3 = 15$.\n\nIn this lesson we multiply binomials term by term, and use $x = 1$ to add the coefficients quickly.",
      "一个长方形的边长是 $x + 3$ 和 $2x - 1$，面积为 $(x + 3)(2x - 1) = 2x^2 - x + 6x - 3 = 2x^2 + 5x - 3$。\n\n检验：$x = 2$ 时边长是 $5$ 和 $3$，面积为 $15$，而 $8 + 10 - 3 = 15$。\n\n本课我们逐项相乘展开二项式之积，并用 $x = 1$ 快速求系数之和。",
    ),
    watch: t(
      "Squaring a binomial gives a middle term: $(x + 4)^2 = x^2 + 8x + 16$, not $x^2 + 16$.",
      "二项式的平方有中间项：$(x + 4)^2 = x^2 + 8x + 16$，不是 $x^2 + 16$。",
    ),
    hardWatch: t(
      "The sum of the coefficients is the value at $x = 1$, not at $x = 0$: $(x + 2)(x + 5)$ has coefficient sum $3 \\times 6 = 18$, while $x = 0$ gives only the constant $10$.",
      "系数之和是 $x = 1$ 时的值，不是 $x = 0$ 时的值：$(x + 2)(x + 5)$ 的系数之和是 $3 \\times 6 = 18$，而 $x = 0$ 只给出常数项 $10$。",
    ),
    tip: t(
      "Multiply each term of the first binomial by each term of the second, which makes four products, then combine the two middle ones. For example, $(x - 3)(4x - 1) = 4x^2 - x - 12x + 3 = 4x^2 - 13x + 3$. Watch the signs: two negatives multiply to a positive constant.",
      "把第一个二项式的每一项分别乘第二个二项式的每一项，共得四个乘积，再合并中间两项。例如 $(x - 3)(4x - 1) = 4x^2 - x - 12x + 3 = 4x^2 - 13x + 3$。注意符号：两个负数相乘，常数项为正。",
    ),
    hardTip: t(
      "You could expand and add the three coefficients, but there is a shortcut. An identity holds for every $x$, and substituting $x = 1$ turns $rx^2 + sx + u$ into $r + s + u$. So just evaluate the factored side at $x = 1$: for $(x + 2)(3x - 1)$ the sum of coefficients is $3 \\cdot 2 = 6$.",
      "可以展开后把三个系数相加，但有捷径。恒等式对所有 $x$ 都成立，代入 $x = 1$ 后 $rx^2 + sx + u$ 就变成 $r + s + u$。所以只要算出因式形式在 $x = 1$ 时的值：$(x + 2)(3x - 1)$ 的系数和是 $3 \\cdot 2 = 6$。",
    ),
  },
  "sat-exam-factoring-polynomials-using-the-gcf": {
    intro: t(
      "A garden has area $6x^2 + 9x$ square meters and width $3x$ meters. Its length is what remains after taking out $3x$: $6x^2 + 9x = 3x(2x + 3)$, so the length is $2x + 3$ meters.\n\nCheck: $3x \\times 2x + 3x \\times 3 = 6x^2 + 9x$.\n\nIn this lesson we factor out the greatest common factor, numbers and powers of $x$ together.",
      "一块花园的面积是 $6x^2 + 9x$ 平方米，宽是 $3x$ 米。提出 $3x$ 后剩下的就是长：$6x^2 + 9x = 3x(2x + 3)$，所以长是 $2x + 3$ 米。\n\n检验：$3x \\times 2x + 3x \\times 3 = 6x^2 + 9x$。\n\n本课我们提取最大公因式，把数字和 $x$ 的幂一起提出。",
    ),
    watch: t(
      "If a term equals the common factor itself, a $1$ stays inside: $4x^2 + 4x = 4x(x + 1)$.",
      "如果某一项恰好等于公因式，括号里要留下 $1$：$4x^2 + 4x = 4x(x + 1)$。",
    ),
    hardWatch: t(
      "The terms inside are the original terms divided by the factor: $10x^3 + 5x = 5x(2x^2 + 1)$, so the inside coefficients add to $3$.",
      "括号内各项是原来各项除以公因式的结果：$10x^3 + 5x = 5x(2x^2 + 1)$，所以括号内系数之和是 $3$。",
    ),
    tip: t(
      "Find the greatest common factor of the terms: the largest number dividing all coefficients, times the lowest power of $x$ present in every term. Divide each term by it and write the quotient in parentheses. For example, $10x^2 + 15x = 5x(2x + 3)$. Check by distributing back.",
      "先找各项的最大公因式：能整除所有系数的最大数，乘上每一项都含有的 $x$ 的最低次幂。用它去除每一项，把商写进括号。例如 $10x^2 + 15x = 5x(2x + 3)$。可以再分配回去检验。",
    ),
    hardTip: t(
      "With three terms and a given outside factor, divide every term by that factor to reveal each coefficient inside. For example, $8x^3 + 12x^2 + 4x = 4x(2x^2 + 3x + 1)$. Remember that dividing a term by $x$ lowers its exponent by one, and the last term still contributes a constant.",
      "有三项且已给定括号外的因式时，用这个因式去除每一项，就能得到括号内的各个系数。例如 $8x^3 + 12x^2 + 4x = 4x(2x^2 + 3x + 1)$。记住除以 $x$ 会使指数减一，最后一项仍然留下一个常数。",
    ),
  },
  "sat-exam-factoring-binomials-using-differences-of-squares": {
    intro: t(
      "A square tile of side $3x$ has a square hole of side $2$ cut out, leaving area $9x^2 - 4$. That difference of squares factors as $(3x - 2)(3x + 2)$.\n\nCheck: $(3x - 2)(3x + 2) = 9x^2 + 6x - 6x - 4 = 9x^2 - 4$.\n\nIn this lesson we spot differences of squares and factor them, and use the factored form to evaluate $x^2 - y^2$.",
      "边长为 $3x$ 的正方形瓷砖挖去一个边长为 $2$ 的正方形孔，剩下的面积是 $9x^2 - 4$。这个平方差可以分解为 $(3x - 2)(3x + 2)$。\n\n检验：$(3x - 2)(3x + 2) = 9x^2 + 6x - 6x - 4 = 9x^2 - 4$。\n\n本课我们识别并分解平方差，并用分解后的形式求 $x^2 - y^2$ 的值。",
    ),
    watch: t(
      "A sum of squares does not factor this way: $x^2 + 9$ is not $(x - 3)(x + 3)$, which equals $x^2 - 9$.",
      "平方和不能这样分解：$x^2 + 9$ 不等于 $(x - 3)(x + 3)$，后者等于 $x^2 - 9$。",
    ),
    hardWatch: t(
      "Only the product $(x + y)(x - y)$ gives $x^2 - y^2$; knowing $x + y = 6$ alone is not enough.",
      "只有乘积 $(x + y)(x - y)$ 才等于 $x^2 - y^2$；只知道 $x + y = 6$ 是不够的。",
    ),
    tip: t(
      "A difference of two perfect squares factors as $a^2 - b^2 = (a - b)(a + b)$. Write each term as a square, including the coefficient: $9x^2 - 4 = (3x)^2 - 2^2 = (3x - 2)(3x + 2)$. A sum of squares does not factor this way, and the coefficient must be square-rooted too.",
      "两个完全平方数之差可以分解为 $a^2 - b^2 = (a - b)(a + b)$。把每一项写成平方，系数也要写进去：$9x^2 - 4 = (3x)^2 - 2^2 = (3x - 2)(3x + 2)$。平方和不能这样分解，而且系数也要开方。",
    ),
    hardTip: t(
      "When a problem gives the sum and difference of two quantities and asks for the difference of their squares, do not solve for each one. Use $x^2 - y^2 = (x + y)(x - y)$ directly and multiply the given values. For example, a sum of $3$ and a difference of $7$ give $21$.",
      "题目给出两个量的和与差，问它们的平方差时，不必分别求出这两个量。直接用 $x^2 - y^2 = (x + y)(x - y)$，把给定的值相乘即可。例如和为 $3$、差为 $7$ 时，平方差就是 $21$。",
    ),
  },
  "sat-exam-factoring-trinomials": {
    intro: t(
      "A rectangle has area $x^2 + 7x + 12$, and its sides are binomials. They come from two numbers that multiply to $12$ and add to $7$, namely $3$ and $4$: $x^2 + 7x + 12 = (x + 3)(x + 4)$.\n\nCheck: $(x + 3)(x + 4) = x^2 + 4x + 3x + 12 = x^2 + 7x + 12$.\n\nIn this lesson we factor trinomials with leading coefficient $1$, and use a known factor to find a missing coefficient.",
      "一个长方形的面积是 $x^2 + 7x + 12$，边长都是二项式。它们来自积为 $12$、和为 $7$ 的两个数，即 $3$ 和 $4$：$x^2 + 7x + 12 = (x + 3)(x + 4)$。\n\n检验：$(x + 3)(x + 4) = x^2 + 4x + 3x + 12 = x^2 + 7x + 12$。\n\n本课我们分解首项系数为 $1$ 的三项式，并用已知的因式求出缺少的系数。",
    ),
    watch: t(
      "With a negative constant the two numbers have opposite signs: $x^2 - x - 6 = (x - 3)(x + 2)$.",
      "常数项为负时，两个数异号：$x^2 - x - 6 = (x - 3)(x + 2)$。",
    ),
    hardWatch: t(
      "The two numbers can be equal: $x^2 + 10x + 25 = (x + 5)^2$, so the middle coefficient is $5 + 5 = 10$.",
      "两个数也可以相等：$x^2 + 10x + 25 = (x + 5)^2$，所以一次项系数是 $5 + 5 = 10$。",
    ),
    tip: t(
      "To factor $x^2 + bx + c$, look for two numbers whose product is $c$ and whose sum is $b$. They become the constants in the factors. For $x^2 + 8x + 15$, the numbers $3$ and $5$ work, so it equals $(x + 3)(x + 5)$. Pairs with the right product but wrong sum are the usual distractors.",
      "分解 $x^2 + bx + c$ 时，找两个数，使它们的积为 $c$、和为 $b$，它们就是因式里的常数。对 $x^2 + 8x + 15$，$3$ 和 $5$ 符合，所以它等于 $(x + 3)(x + 5)$。积对而和不对的数对是常见的干扰项。",
    ),
    hardTip: t(
      "Here one factor is known and the middle coefficient is missing. The constants of the two factors must multiply to the constant term, so divide to find the other factor's constant; then their sum is the middle coefficient. If $x + 2$ is a factor of $x^2 + kx + 18$, the other is $x + 9$ and $k = 11$.",
      "这里已知一个因式，缺的是中间项系数。两个因式的常数之积等于常数项，所以用除法求出另一个因式的常数，两常数之和就是中间项系数。若 $x + 2$ 是 $x^2 + kx + 18$ 的因式，另一个因式是 $x + 9$，于是 $k = 11$。",
    ),
  },
  "sat-exam-factoring-higher-order-polynomials": {
    intro: t(
      "The expression $x^6 - 49$ looks hard, but $x^6 = (x^3)^2$ and $49 = 7^2$, so it is a difference of squares: $x^6 - 49 = (x^3 - 7)(x^3 + 7)$.\n\nCheck: $(x^3 - 7)(x^3 + 7) = x^6 + 7x^3 - 7x^3 - 49 = x^6 - 49$.\n\nIn this lesson we factor higher powers as differences of squares, taking out a common factor first when there is one.",
      "式子 $x^6 - 49$ 看起来很难，但 $x^6 = (x^3)^2$，$49 = 7^2$，所以它是平方差：$x^6 - 49 = (x^3 - 7)(x^3 + 7)$。\n\n检验：$(x^3 - 7)(x^3 + 7) = x^6 + 7x^3 - 7x^3 - 49 = x^6 - 49$。\n\n本课我们把高次式当作平方差来分解，有公因式时先提出公因式。",
    ),
    watch: t(
      "Only even powers are squares of whole powers: $x^5 - 4$ is not a difference of squares of polynomials.",
      "只有偶次幂才是整数次幂的平方：$x^5 - 4$ 不是两个多项式的平方差。",
    ),
    hardWatch: t(
      "Take out the common factor before the squares: $4x^3 - 9x = x(4x^2 - 9) = x(2x - 3)(2x + 3)$.",
      "先提公因式，再用平方差：$4x^3 - 9x = x(4x^2 - 9) = x(2x - 3)(2x + 3)$。",
    ),
    tip: t(
      "An even power is itself a square, because $x^{2n} = (x^n)^2$. So a high power minus a perfect square is still a difference of squares: $x^{6} - 49 = (x^{3} - 7)(x^{3} + 7)$. Halve the exponent, do not take its square root; that is the trap in the wrong options.",
      "偶次幂本身就是平方，因为 $x^{2n} = (x^n)^2$。所以高次幂减去一个完全平方数仍是平方差：$x^{6} - 49 = (x^{3} - 7)(x^{3} + 7)$。指数要减半，而不是开方，这正是错误选项设下的陷阱。",
    ),
    hardTip: t(
      "When both terms share a power of $x$, take out that common factor first, then look at what remains. For example, $9x^4 - 16x^2 = x^2(9x^2 - 16) = x^2(3x - 4)(3x + 4)$. Options that stop after one step, or that drop the outside $x^2$, are not fully equivalent or fully factored.",
      "两项有公共的 $x$ 幂时，先提出公因式，再看剩下的部分。例如 $9x^4 - 16x^2 = x^2(9x^2 - 16) = x^2(3x - 4)(3x + 4)$。只分解到一半的选项没有分解彻底，漏掉外面 $x^2$ 的选项则与原式不等价。",
    ),
  },
  "sat-exam-simplifying-rational-expressions-by-factoring": {
    intro: t(
      "A crew shares $3x^2 - 12$ tasks among $x - 2$ equal teams. Factoring the numerator as $3(x - 2)(x + 2)$ shows that each team gets $3x + 6$ tasks, for $x > 2$.\n\nCheck: at $x = 3$, $\\frac{27 - 12}{1} = 15$ and $9 + 6 = 15$.\n\nIn this lesson we factor numerators and cancel common factors, keeping track of the excluded values.",
      "一个小组把 $3x^2 - 12$ 项任务平均分给 $x - 2$ 个队。把分子分解为 $3(x - 2)(x + 2)$，可见当 $x > 2$ 时每队分到 $3x + 6$ 项。\n\n检验：$x = 3$ 时 $\\frac{27 - 12}{1} = 15$，而 $9 + 6 = 15$。\n\n本课我们分解分子、约去公因式，并留意被排除的取值。",
    ),
    watch: t(
      "Only factors cancel, never single terms: $\\frac{x + 6}{x}$ is not $6$; it is $1 + \\frac{6}{x}$.",
      "只能约去因式，不能约去单独的项：$\\frac{x + 6}{x}$ 不等于 $6$，而是 $1 + \\frac{6}{x}$。",
    ),
    hardWatch: t(
      "Dividing a sum by a monomial divides every term: $\\frac{4x^2 + 2x}{2x} = 2x + 1$.",
      "和除以单项式，每一项都要除：$\\frac{4x^2 + 2x}{2x} = 2x + 1$。",
    ),
    tip: t(
      "Factor the numerator completely, first any common number and then any difference of squares, and cancel the factor that also appears in the denominator. For example, $\\frac{3x^2 - 27}{x - 3} = \\frac{3(x - 3)(x + 3)}{x - 3} = 3x + 9$. Only whole factors cancel, never single terms.",
      "把分子彻底分解：先提公因数，再用平方差公式，然后约去分母中也有的因式。例如 $\\frac{3x^2 - 27}{x - 3} = \\frac{3(x - 3)(x + 3)}{x - 3} = 3x + 9$。只能约去整个因式，不能约去单独的项。",
    ),
    hardTip: t(
      "If the denominator is a monomial such as $3x$, factor it out of the numerator's terms and cancel, which amounts to dividing every term by it: $\\frac{3x^2 + 12x}{3x} = \\frac{3x(x + 4)}{3x} = x + 4$. The tempting mistake is to divide only one term of the numerator.",
      "分母是 $3x$ 这样的单项式时，把它从分子各项中提出来再约分，相当于用它除分子的每一项：$\\frac{3x^2 + 12x}{3x} = \\frac{3x(x + 4)}{3x} = x + 4$。容易出的错是只除了分子的一项。",
    ),
  },
  "sat-exam-simplifying-rational-expressions-using-polynomial-factorization": {
    intro: t(
      "A tray of $x^2 + 5x + 6$ cookies is split into rows of $x + 3$. Since $x^2 + 5x + 6 = (x + 2)(x + 3)$, there are $x + 2$ rows.\n\nCheck: at $x = 1$, $\\frac{12}{4} = 3 = 1 + 2$.\n\nIn this lesson we factor numerator and denominator and cancel the common factor.",
      "一盘 $x^2 + 5x + 6$ 块饼干，每行摆 $x + 3$ 块。因为 $x^2 + 5x + 6 = (x + 2)(x + 3)$，所以共有 $x + 2$ 行。\n\n检验：$x = 1$ 时 $\\frac{12}{4} = 3 = 1 + 2$。\n\n本课我们分别分解分子和分母，再约去公因式。",
    ),
    watch: t(
      "Signs carry into the factors: $\\frac{x^2 - 9}{x - 3} = x + 3$, not $x - 3$.",
      "符号会带进因式里：$\\frac{x^2 - 9}{x - 3} = x + 3$，不是 $x - 3$。",
    ),
    hardWatch: t(
      "If no factor is shared, nothing cancels: $\\frac{x^2 + 3x + 2}{x^2 + 7x + 12} = \\frac{(x + 1)(x + 2)}{(x + 3)(x + 4)}$ stays as it is.",
      "没有公因式就不能约分：$\\frac{x^2 + 3x + 2}{x^2 + 7x + 12} = \\frac{(x + 1)(x + 2)}{(x + 3)(x + 4)}$ 只能保持原样。",
    ),
    tip: t(
      "Factor the trinomial on top into two binomials, using numbers with the right sum and product, then cancel the binomial equal to the denominator. For example, $\\frac{x^2 + 6x + 5}{x + 1} = \\frac{(x + 1)(x + 5)}{x + 1} = x + 5$. Do not cancel the $x$ terms individually.",
      "用和与积都符合的两个数，把分子的三项式分解成两个二项式，再约去与分母相同的那个。例如 $\\frac{x^2 + 6x + 5}{x + 1} = \\frac{(x + 1)(x + 5)}{x + 1} = x + 5$。不要把 $x$ 项单独约掉。",
    ),
    hardTip: t(
      "Now both numerator and denominator are trinomials, so factor each one separately and cancel the binomial they share; what is left stays as a fraction. For example, $\\frac{x^2 + 3x + 2}{x^2 + 5x + 6} = \\frac{(x + 1)(x + 2)}{(x + 2)(x + 3)} = \\frac{x + 1}{x + 3}$.",
      "现在分子和分母都是三项式，要分别分解，再约去公共的二项式，剩下的部分仍写成分式。例如 $\\frac{x^2 + 3x + 2}{x^2 + 5x + 6} = \\frac{(x + 1)(x + 2)}{(x + 2)(x + 3)} = \\frac{x + 1}{x + 3}$。",
    ),
  },
  "sat-exam-adding-rational-expressions": {
    intro: t(
      "Two pipes fill $\\frac{3}{x}$ and $\\frac{2}{x}$ of a tank per hour. Together they fill $\\frac{5}{x}$, because fractions with the same denominator add their numerators.\n\nCheck: at $x = 10$, $0.3 + 0.2 = 0.5 = \\frac{5}{10}$.\n\nIn this lesson we add rational expressions, first over a shared denominator and then over a product of different ones.",
      "两根水管每小时分别注满水池的 $\\frac{3}{x}$ 和 $\\frac{2}{x}$。合起来每小时注满 $\\frac{5}{x}$，因为同分母的分式相加时分子相加。\n\n检验：$x = 10$ 时 $0.3 + 0.2 = 0.5 = \\frac{5}{10}$。\n\n本课我们做分式的加法，先是同分母，再是分母不同、以乘积作公分母的情形。",
    ),
    watch: t(
      "With different denominators, rewrite before adding: $\\frac{1}{x} + \\frac{1}{2x} = \\frac{2}{2x} + \\frac{1}{2x} = \\frac{3}{2x}$.",
      "分母不同时，先通分再相加：$\\frac{1}{x} + \\frac{1}{2x} = \\frac{2}{2x} + \\frac{1}{2x} = \\frac{3}{2x}$。",
    ),
    hardWatch: t(
      "Each numerator multiplies the other fraction's denominator: $\\frac{1}{x} + \\frac{1}{x + 1} = \\frac{(x + 1) + x}{x(x + 1)} = \\frac{2x + 1}{x(x + 1)}$.",
      "每个分子都要乘另一个分式的分母：$\\frac{1}{x} + \\frac{1}{x + 1} = \\frac{(x + 1) + x}{x(x + 1)} = \\frac{2x + 1}{x(x + 1)}$。",
    ),
    tip: t(
      "Fractions with the same denominator add by adding the numerators and keeping that denominator: $\\frac{2}{y} + \\frac{7}{y} = \\frac{9}{y}$. The denominator does not double. Options showing a doubled or squared denominator come from treating the bottoms like the tops.",
      "分母相同的分式相加，只把分子相加，分母不变：$\\frac{2}{y} + \\frac{7}{y} = \\frac{9}{y}$。分母不会变成两倍。选项中分母翻倍或变成平方的，都是把分母当成分子一样处理造成的。",
    ),
    hardTip: t(
      "With different denominators, use their product as the common denominator. Multiply each numerator by the other denominator, then add: $\\frac{3}{x + 1} + \\frac{2}{x + 5} = \\frac{3(x + 5) + 2(x + 1)}{(x + 1)(x + 5)} = \\frac{5x + 17}{(x + 1)(x + 5)}$. Simply adding tops and bottoms is wrong.",
      "分母不同时，用它们的乘积作公分母。每个分子乘上另一个分式的分母，再相加：$\\frac{3}{x + 1} + \\frac{2}{x + 5} = \\frac{3(x + 5) + 2(x + 1)}{(x + 1)(x + 5)} = \\frac{5x + 17}{(x + 1)(x + 5)}$。把分子、分母各自直接相加是错的。",
    ),
  },
  "sat-exam-further-adding-rational-expressions": {
    intro: t(
      "To add $\\frac{1}{x - 3} + \\frac{2}{x^2 - 9}$, notice that $x^2 - 9 = (x - 3)(x + 3)$ already contains $x - 3$. Rewriting the first fraction as $\\frac{x + 3}{x^2 - 9}$ gives the sum $\\frac{x + 5}{x^2 - 9}$.\n\nCheck: at $x = 4$, $1 + \\frac{2}{7} = \\frac{9}{7}$, and $\\frac{4 + 5}{7} = \\frac{9}{7}$.\n\nIn this lesson we factor a denominator to find the least common denominator before adding.",
      "计算 $\\frac{1}{x - 3} + \\frac{2}{x^2 - 9}$ 时，注意 $x^2 - 9 = (x - 3)(x + 3)$ 已经含有 $x - 3$。把第一个分式改写为 $\\frac{x + 3}{x^2 - 9}$，和就是 $\\frac{x + 5}{x^2 - 9}$。\n\n检验：$x = 4$ 时 $1 + \\frac{2}{7} = \\frac{9}{7}$，而 $\\frac{4 + 5}{7} = \\frac{9}{7}$。\n\n本课我们先分解分母找出最简公分母，再相加。",
    ),
    watch: t(
      "The least common denominator of $\\frac{1}{x + 2}$ and $\\frac{1}{x^2 - 4}$ is $x^2 - 4$, not $(x + 2)(x^2 - 4)$.",
      "$\\frac{1}{x + 2}$ 与 $\\frac{1}{x^2 - 4}$ 的最简公分母是 $x^2 - 4$，不是 $(x + 2)(x^2 - 4)$。",
    ),
    hardWatch: t(
      "Scale the numerator by the same factor as the denominator: $\\frac{3}{x} = \\frac{12}{4x}$, so $\\frac{3}{x} + \\frac{1}{4x} = \\frac{13}{4x}$.",
      "分子要和分母乘同一个数：$\\frac{3}{x} = \\frac{12}{4x}$，所以 $\\frac{3}{x} + \\frac{1}{4x} = \\frac{13}{4x}$。",
    ),
    tip: t(
      "Factor the more complicated denominator first; it often already contains the simpler one, so it serves as the common denominator. For $\\frac{1}{x - 3} + \\frac{5}{x^2 - 9}$, multiply the first fraction's top and bottom by $x + 3$, giving $\\frac{x + 3 + 5}{x^2 - 9} = \\frac{x + 8}{x^2 - 9}$.",
      "先分解较复杂的分母，它往往已经含有较简单的分母，可以直接作公分母。对 $\\frac{1}{x - 3} + \\frac{5}{x^2 - 9}$，把第一个分式的分子分母同乘 $x + 3$，得到 $\\frac{x + 3 + 5}{x^2 - 9} = \\frac{x + 8}{x^2 - 9}$。",
    ),
    hardTip: t(
      "When the target denominator is given, rewrite each fraction over it. If a denominator lacks a factor, multiply its top by that factor; then the unknown is the sum of the new numerators. For $\\frac{3}{x} + \\frac{1}{5x} = \\frac{k}{5x}$, the first becomes $\\frac{15}{5x}$, so $k = 16$. Do not add the original numerators.",
      "题目给定目标分母时，把每个分式都化成这个分母。若分母缺某个因数，就把分子乘上它，未知数就是新分子之和。对 $\\frac{3}{x} + \\frac{1}{5x} = \\frac{k}{5x}$，第一个分式变成 $\\frac{15}{5x}$，所以 $k = 16$。不要直接把原来的分子相加。",
    ),
  },
  "sat-exam-fractions-of-fractions": {
    intro: t(
      "How many shifts of $\\frac{2}{x}$ hours fit into $5$ hours? The answer is $\\frac{5}{\\frac{2}{x}} = 5 \\times \\frac{x}{2} = \\frac{5x}{2}$.\n\nCheck: at $x = 2$ each shift lasts $1$ hour, and $\\frac{5 \\times 2}{2} = 5$ shifts.\n\nIn this lesson we simplify fractions of fractions by multiplying by the reciprocal.",
      "$5$ 小时里能排多少个 $\\frac{2}{x}$ 小时的班次？答案是 $\\frac{5}{\\frac{2}{x}} = 5 \\times \\frac{x}{2} = \\frac{5x}{2}$。\n\n检验：$x = 2$ 时每班 $1$ 小时，而 $\\frac{5 \\times 2}{2} = 5$ 个班次。\n\n本课我们用乘以倒数的方法化简繁分式。",
    ),
    watch: t(
      "Dividing by a fraction multiplies by its reciprocal, not by the fraction: $\\frac{1}{\\frac{1}{3}} = 3$, not $\\frac{1}{3}$.",
      "除以一个分数等于乘以它的倒数，而不是乘以它本身：$\\frac{1}{\\frac{1}{3}} = 3$，不是 $\\frac{1}{3}$。",
    ),
    hardWatch: t(
      "Add the inner fractions before taking the reciprocal: $\\frac{1}{\\frac{1}{2} + \\frac{1}{3}} = \\frac{1}{\\frac{5}{6}} = \\frac{6}{5}$, not $2 + 3$.",
      "先把内层分式相加，再取倒数：$\\frac{1}{\\frac{1}{2} + \\frac{1}{3}} = \\frac{1}{\\frac{5}{6}} = \\frac{6}{5}$，不是 $2 + 3$。",
    ),
    tip: t(
      "Dividing by a fraction is multiplying by its reciprocal, so a fraction inside a denominator flips: $\\frac{a}{\\frac{b}{x}} = a \\cdot \\frac{x}{b} = \\frac{ax}{b}$. For instance, $\\frac{3}{\\frac{5}{x}} = \\frac{3x}{5}$. The variable moves up into the numerator; options that keep it below have not flipped.",
      "除以一个分数就是乘它的倒数，所以分母里的分数要倒过来：$\\frac{a}{\\frac{b}{x}} = a \\cdot \\frac{x}{b} = \\frac{ax}{b}$。例如 $\\frac{3}{\\frac{5}{x}} = \\frac{3x}{5}$。变量移到了分子上，仍把它留在下面的选项就是没有取倒数。",
    ),
    hardTip: t(
      "If the denominator is a sum of fractions, combine it into one fraction first, then flip, then substitute. For example, $\\frac{1}{\\frac{1}{x} + \\frac{2}{x}} = \\frac{1}{\\frac{3}{x}} = \\frac{x}{3}$, which equals $5$ when $x = 15$. Flipping each piece separately, to get $x + x$, is the error to avoid.",
      "如果分母是几个分数之和，先合并成一个分数，再取倒数，最后代入数值。例如 $\\frac{1}{\\frac{1}{x} + \\frac{2}{x}} = \\frac{1}{\\frac{3}{x}} = \\frac{x}{3}$，当 $x = 15$ 时等于 $5$。把每一部分分别取倒数、得到 $x + x$ 是要避免的错误。",
    ),
  },
  "sat-exam-exponential-expressions": {
    intro: t(
      "A colony of cells grows by a factor of $x^3$ and then by a factor of $x^4$. Overall it grows by $x^3 \\times x^4 = x^7$, because the exponents count the factors of $x$.\n\nCheck: at $x = 2$, $8 \\times 16 = 128 = 2^7$.\n\nIn this lesson we multiply and divide powers of one base by adding and subtracting exponents.",
      "一群细胞先增长为原来的 $x^3$ 倍，再增长为 $x^4$ 倍。总共增长为 $x^3 \\times x^4 = x^7$ 倍，因为指数数的是 $x$ 的因数个数。\n\n检验：$x = 2$ 时 $8 \\times 16 = 128 = 2^7$。\n\n本课我们用指数相加、相减来做同底数幂的乘除。",
    ),
    watch: t(
      "The rule needs one base: $2^3 \\times 3^2 = 72$, which is not $6^5$.",
      "这条法则要求底数相同：$2^3 \\times 3^2 = 72$，不等于 $6^5$。",
    ),
    hardWatch: t(
      "A power with no exponent written has exponent one: $\\frac{x^5 \\times x}{x^2} = x^4$.",
      "没有写指数的幂，指数是一：$\\frac{x^5 \\times x}{x^2} = x^4$。",
    ),
    tip: t(
      "When powers of the same base are multiplied, keep the base and add the exponents: $y^{3} \\cdot y^{5} = y^{8}$. Three factors of $y$ and five more make eight in all. Multiplying the exponents, which would give $y^{15}$, is the standard wrong choice.",
      "同底数幂相乘，底数不变，指数相加：$y^{3} \\cdot y^{5} = y^{8}$。三个 $y$ 再加五个 $y$，一共八个。把指数相乘得到 $y^{15}$ 是典型的错误选项。",
    ),
    hardTip: t(
      "With a product over a quotient, apply both rules: add exponents for multiplication in the numerator, then subtract the denominator's exponent. For example, $\\frac{x^{3} \\cdot x^{5}}{x^{4}} = x^{3 + 5 - 4} = x^{4}$. Dividing exponents instead of subtracting is the mistake that leads to wrong values of $k$.",
      "既有乘积又有商时，两条法则都要用：分子相乘时指数相加，再减去分母的指数。例如 $\\frac{x^{3} \\cdot x^{5}}{x^{4}} = x^{3 + 5 - 4} = x^{4}$。把指数相除而不是相减，就会得到错误的 $k$。",
    ),
  },
  "sat-exam-simplifying-exponential-expressions": {
    intro: t(
      "A square of side $3x^2$ has area $(3x^2)^2 = 9x^4$: the coefficient is squared and the exponent is doubled.\n\nCheck: at $x = 2$ the side is $12$, the area is $144$, and $9 \\times 16 = 144$.\n\nIn this lesson we raise products to powers and rewrite roots as fractional exponents.",
      "边长为 $3x^2$ 的正方形面积是 $(3x^2)^2 = 9x^4$：系数要平方，指数要加倍。\n\n检验：$x = 2$ 时边长为 $12$，面积为 $144$，而 $9 \\times 16 = 144$。\n\n本课我们求积的乘方，并把根式写成分数指数。",
    ),
    watch: t(
      "A negative coefficient keeps its sign under an odd power: $(-2x)^3 = -8x^3$.",
      "负系数取奇次方后仍是负的：$(-2x)^3 = -8x^3$。",
    ),
    hardWatch: t(
      "When the power under the root is larger than the index, the exponent is more than one: $\\sqrt{x^3} = x^{\\frac{3}{2}}$, so $\\sqrt{x^3} \\times \\sqrt{x} = x^2$.",
      "根号下的指数大于根指数时，结果的指数大于一：$\\sqrt{x^3} = x^{\\frac{3}{2}}$，所以 $\\sqrt{x^3} \\times \\sqrt{x} = x^2$。",
    ),
    tip: t(
      "A power of a product applies to every factor: raise the coefficient to the power and multiply the exponents of the variable. So $(2y^{3})^{5} = 2^{5}y^{15} = 32y^{15}$. Common wrong answers multiply the coefficient by the outside exponent, or add the exponents instead of multiplying them.",
      "积的乘方要作用到每个因数上：系数乘方，变量的指数相乘。所以 $(2y^{3})^{5} = 2^{5}y^{15} = 32y^{15}$。常见的错误是把系数与外面的指数相乘，或者把指数相加而不是相乘。",
    ),
    hardTip: t(
      "To combine a root with a power, rewrite the root as a fractional exponent, $\\sqrt[n]{x} = x^{\\frac{1}{n}}$, then add exponents over a common denominator. For example, $\\sqrt{x} \\cdot x^{2} = x^{\\frac{1}{2} + 2} = x^{\\frac{5}{2}}$. Do not confuse the index of the root with a whole-number exponent.",
      "要把根式与幂合并，先把根式写成分数指数 $\\sqrt[n]{x} = x^{\\frac{1}{n}}$，再通分把指数相加。例如 $\\sqrt{x} \\cdot x^{2} = x^{\\frac{1}{2} + 2} = x^{\\frac{5}{2}}$。不要把根指数当成整数指数。",
    ),
  },
  "sat-exam-simplifying-exponential-expressions-using-the-distributive-law": {
    intro: t(
      "A company has $x^2$ teams, and each team gets $x^3 + 4$ tasks, so the total is $x^2(x^3 + 4) = x^5 + 4x^2$.\n\nCheck: at $x = 2$, $4 \\times 12 = 48$ and $32 + 16 = 48$.\n\nIn this lesson we distribute a power across a sum, and factor a common power out of a sum.",
      "一家公司有 $x^2$ 个小组，每组分到 $x^3 + 4$ 项任务，总数为 $x^2(x^3 + 4) = x^5 + 4x^2$。\n\n检验：$x = 2$ 时 $4 \\times 12 = 48$，而 $32 + 16 = 48$。\n\n本课我们把幂分配到和的每一项，并从和中提出公共的幂。",
    ),
    watch: t(
      "Unlike powers do not add: $x^3 + x^2$ is not $x^5$; it factors as $x^2(x + 1)$.",
      "不同次的幂不能相加：$x^3 + x^2$ 不等于 $x^5$，它可以分解为 $x^2(x + 1)$。",
    ),
    hardWatch: t(
      "Two equal powers add to twice one of them: $3^5 + 3^5 = 2 \\times 3^5$, not $3^{10}$.",
      "两个相同的幂相加，等于其中一个的两倍：$3^5 + 3^5 = 2 \\times 3^5$，不是 $3^{10}$。",
    ),
    tip: t(
      "Distribute the outside power to each term in the parentheses. On a term with the same base, add exponents; on a plain number, simply write the product. For example, $x^{3}(x^{5} + 2) = x^{8} + 2x^{3}$. Forgetting to multiply the constant term is the frequent slip here.",
      "把括号外的幂分配给括号里的每一项。遇到同底数的项，指数相加；遇到常数，直接写成乘积。例如 $x^{3}(x^{5} + 2) = x^{8} + 2x^{3}$。常见的疏漏是忘了乘常数项。",
    ),
    hardTip: t(
      "Adding powers does not add their exponents. Instead, factor out the smaller power and write the larger as a multiple of it, since $a^{n + 1} = a \\cdot a^{n}$. For example, $3^{6} + 3^{5} = 3^{5}(3 + 1) = 4 \\cdot 3^{5}$. The multiple is the number left in the parentheses.",
      "幂相加时指数不能相加。应当提出较小的幂，并把较大的幂写成它的倍数，因为 $a^{n + 1} = a \\cdot a^{n}$。例如 $3^{6} + 3^{5} = 3^{5}(3 + 1) = 4 \\cdot 3^{5}$。倍数就是括号里剩下的数。",
    ),
  },
  "sat-exam-perfect-square-quadratic-equations": {
    intro: t(
      "A square plot whose side is $x - 2$ meters has area $16$ square meters, so $(x - 2)^2 = 16$. Taking square roots gives $x - 2 = 4$ or $x - 2 = -4$, so $x = 6$ or $x = -2$, and only $x = 6$ gives a real side.\n\nCheck: $(6 - 2)^2 = 4^2 = 16$.\n\nIn this lesson we solve perfect square equations by taking both square roots.",
      "一块正方形地的边长是 $x - 2$ 米，面积是 $16$ 平方米，所以 $(x - 2)^2 = 16$。开平方得 $x - 2 = 4$ 或 $x - 2 = -4$，即 $x = 6$ 或 $x = -2$，只有 $x = 6$ 能给出真实的边长。\n\n检验：$(6 - 2)^2 = 4^2 = 16$。\n\n本课我们取正负两个平方根来解完全平方方程。",
    ),
    watch: t(
      "Both square roots count, and both solutions can be positive: $(x - 10)^2 = 1$ gives $x = 11$ and $x = 9$.",
      "两个平方根都要考虑，而且两个解可能都是正数：$(x - 10)^2 = 1$ 得 $x = 11$ 和 $x = 9$。",
    ),
    hardWatch: t(
      "The solutions add to twice the center, whatever the square equals: $(x - 3)^2 = 50$ has solutions $3 \\pm \\sqrt{50}$, which add to $6$.",
      "无论平方等于多少，两个解之和都是中心的两倍：$(x - 3)^2 = 50$ 的解是 $3 \\pm \\sqrt{50}$，和为 $6$。",
    ),
    tip: t(
      "If a squared expression equals a number, take square roots and keep both signs: $(x - 2)^2 = 9$ means $x - 2 = \\pm 3$, so $x = 5$ or $x = -1$. Then pick the one the question requests. Using only the positive root would miss a solution and could give the wrong one.",
      "平方式等于一个数时，两边开方并保留正负两个符号：$(x - 2)^2 = 9$ 即 $x - 2 = \\pm 3$，所以 $x = 5$ 或 $x = -1$。再按题目要求选取。只取正根会漏解，还可能选错。",
    ),
    hardTip: t(
      "For the sum of the solutions, write them as $-h + r$ and $-h - r$ when the equation is $(x + h)^2 = r^2$. The roots cancel in the sum, leaving $-2h$. For instance, $(x + 5)^2 = 49$ has solutions adding to $-10$. Do not forget the sign of the shift.",
      "求两解之和时，若方程为 $(x + h)^2 = r^2$，就把解写成 $-h + r$ 和 $-h - r$。相加时根抵消，只剩 $-2h$。例如 $(x + 5)^2 = 49$ 的两解之和为 $-10$。别忘了平移量的符号。",
    ),
  },
  "sat-exam-solving-quadratic-equations-using-the-zero-product-rule": {
    intro: t(
      "A machine stops when $(x - 4)(x + 7) = 0$. A product is zero only when one of its factors is zero, so this happens at $x = 4$ and at $x = -7$.\n\nCheck: $(4 - 4)(4 + 7) = 0$ and $(-7 - 4)(-7 + 7) = 0$.\n\nIn this lesson we solve factored equations by setting each factor equal to zero.",
      "一台机器在 $(x - 4)(x + 7) = 0$ 时停止。乘积为零当且仅当某个因式为零，所以这发生在 $x = 4$ 和 $x = -7$ 时。\n\n检验：$(4 - 4)(4 + 7) = 0$，$(-7 - 4)(-7 + 7) = 0$。\n\n本课我们令每个因式为零来解已分解的方程。",
    ),
    watch: t(
      "The rule needs a product equal to zero: $(x - 2)(x + 1) = 4$ does not give $x = 2$ or $x = -1$.",
      "这条法则要求乘积等于零：$(x - 2)(x + 1) = 4$ 不能得出 $x = 2$ 或 $x = -1$。",
    ),
    hardWatch: t(
      "Divide by the coefficient inside a factor: $7x - 21 = 0$ gives $x = 3$, not $21$.",
      "因式里有系数时要除以它：$7x - 21 = 0$ 得 $x = 3$，不是 $21$。",
    ),
    tip: t(
      "A product equals zero only if one of its factors is zero. So set each factor to zero and solve: $(x + 2)(x - 9) = 0$ gives $x = -2$ or $x = 9$. Notice the sign flips; offering the constants as they appear in the factors is the classic wrong answer.",
      "乘积为零，当且仅当至少一个因式为零。所以令每个因式为零再求解：$(x + 2)(x - 9) = 0$ 得 $x = -2$ 或 $x = 9$。注意符号相反；把因式里的常数原样当作解是典型的错误答案。",
    ),
    hardTip: t(
      "When a factor has a coefficient on $x$, solve its linear equation fully rather than reading the constant. For $(2x - 6)(x + 1) = 0$, the first factor gives $x = 3$ and the second $x = -1$, whose sum is $2$. Skipping that division by the coefficient produces wrong totals.",
      "因式中 $x$ 有系数时，要把这个一次方程完整解出来，不能直接读常数。对 $(2x - 6)(x + 1) = 0$，第一个因式得 $x = 3$，第二个得 $x = -1$，两解之和为 $2$。漏掉除以系数这一步，就会得到错误的和。",
    ),
  },
  "sat-exam-solving-quadratic-equations-by-factoring": {
    intro: t(
      "A rectangle of area $24$ has sides $x$ and $x - 2$, so $x^2 - 2x = 24$. Moving $24$ across gives $x^2 - 2x - 24 = (x - 6)(x + 4) = 0$, and only $x = 6$ is a length.\n\nCheck: the sides are $6$ and $4$, and $6 \\times 4 = 24$.\n\nIn this lesson we move every term to one side, factor and solve.",
      "面积为 $24$ 的长方形边长是 $x$ 和 $x - 2$，所以 $x^2 - 2x = 24$。移项得 $x^2 - 2x - 24 = (x - 6)(x + 4) = 0$，只有 $x = 6$ 能作长度。\n\n检验：边长是 $6$ 和 $4$，而 $6 \\times 4 = 24$。\n\n本课我们把各项移到一边，分解因式后求解。",
    ),
    watch: t(
      "Move every term to one side first: $x^2 = 5x$ becomes $x(x - 5) = 0$, so $x = 0$ or $x = 5$; dividing by $x$ would lose $x = 0$.",
      "先把各项移到一边：$x^2 = 5x$ 变成 $x(x - 5) = 0$，所以 $x = 0$ 或 $x = 5$；两边除以 $x$ 会丢掉 $x = 0$。",
    ),
    hardWatch: t(
      "Answer the expression asked, not $x$: if $x = 6$ and the question asks for $x - 2$, the answer is $4$.",
      "回答题目问的式子，而不是 $x$：若 $x = 6$，题目问 $x - 2$，答案是 $4$。",
    ),
    tip: t(
      "Factor the trinomial into two binomials, set each to zero, and compare the solutions. For $x^2 - 9x + 20 = 0$, the numbers multiplying to $20$ and adding to $-9$ are $-4$ and $-5$, so $x = 4$ or $x = 5$. Answer only with the solution the question names, such as the greater one.",
      "把三项式分解成两个二项式，令每个为零，再比较两个解。对 $x^2 - 9x + 20 = 0$，积为 $20$、和为 $-9$ 的两个数是 $-4$ 和 $-5$，所以 $x = 4$ 或 $x = 5$。只回答题目指定的那个解，比如较大的解。",
    ),
    hardTip: t(
      "A negative constant means the factors have opposite signs, so one solution is positive and one negative. Use the condition given to choose, and then evaluate the expression asked for. For $x^2 + x - 6 = 0$ and $x > 0$, we get $x = 2$, so $x + 5 = 7$. Stopping at $x$ itself is the trap.",
      "常数项为负说明两个因式的常数异号，一个解为正、一个解为负。用题目条件选出正确的解，再算所问的表达式。对 $x^2 + x - 6 = 0$ 且 $x > 0$，得 $x = 2$，于是 $x + 5 = 7$。只求到 $x$ 就停下是个陷阱。",
    ),
  },
  "sat-exam-solving-quadratic-equations-with-leading-coefficients-by-factoring": {
    intro: t(
      "A designer needs $2x^2 + x - 6 = 0$ to size a frame. It factors as $(2x - 3)(x + 2) = 0$, so $x = \\frac{3}{2}$ or $x = -2$.\n\nCheck: $2 \\times (-2)^2 + (-2) - 6 = 8 - 2 - 6 = 0$.\n\nIn this lesson we factor quadratics whose leading coefficient is not $1$ and solve each factor.",
      "设计师要用 $2x^2 + x - 6 = 0$ 来确定画框的尺寸。它分解为 $(2x - 3)(x + 2) = 0$，所以 $x = \\frac{3}{2}$ 或 $x = -2$。\n\n检验：$2 \\times (-2)^2 + (-2) - 6 = 8 - 2 - 6 = 0$。\n\n本课我们分解首项系数不为 $1$ 的二次式，再分别解每个因式。",
    ),
    watch: t(
      "A factor with a coefficient gives a fraction: $4x + 3 = 0$ gives $x = -\\frac{3}{4}$, not $-3$.",
      "带系数的因式会给出分数解：$4x + 3 = 0$ 得 $x = -\\frac{3}{4}$，不是 $-3$。",
    ),
    hardWatch: t(
      "Check the signs by expanding: $(2x - 1)(x + 3) = 2x^2 + 5x - 3$, so its negative solution is $-3$.",
      "展开检查符号：$(2x - 1)(x + 3) = 2x^2 + 5x - 3$，所以它的负解是 $-3$。",
    ),
    tip: t(
      "With a leading coefficient, try factors like $(ax + m)(x + n)$ whose outer and inner products add to the middle term, then set each to zero. For example, $3x^2 + x - 2 = (3x - 2)(x + 1)$, so $x = \\frac{2}{3}$ or $x = -1$. Check the middle term by expanding.",
      "有首项系数时，试写成 $(ax + m)(x + n)$ 的形式，使外项积与内项积之和等于中间项，再令每个因式为零。例如 $3x^2 + x - 2 = (3x - 2)(x + 1)$，所以 $x = \\frac{2}{3}$ 或 $x = -1$。展开检验中间项。",
    ),
    hardTip: t(
      "To find a specific root such as the negative one, factor as usual and decide which factor produces it; a factor with a coefficient on $x$ gives a fraction. For $2x^2 + 3x - 5 = (2x + 5)(x - 1)$, the negative solution is $-\\frac{5}{2}$. Remember to divide by the coefficient, not just flip the sign.",
      "要求特定的根（如负根）时，照常分解，再判断它来自哪个因式；$x$ 带系数的因式通常给出分数。对 $2x^2 + 3x - 5 = (2x + 5)(x - 1)$，负根是 $-\\frac{5}{2}$。记得除以系数，而不只是改变符号。",
    ),
  },
  "sat-exam-solving-quadratic-equations-using-the-quadratic-formula": {
    intro: t(
      "An engineer needs the solutions of $x^2 - 4x + 1 = 0$, which does not factor over the integers. The formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ gives $x = \\frac{4 \\pm \\sqrt{12}}{2} = 2 \\pm \\sqrt{3}$.\n\nCheck: the solutions add to $4$ and multiply to $4 - 3 = 1$, as $-\\frac{b}{a}$ and $\\frac{c}{a}$ require.\n\nIn this lesson we apply the quadratic formula and simplify the square root.",
      "工程师要求 $x^2 - 4x + 1 = 0$ 的解，它在整数范围内不能分解。公式 $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ 给出 $x = \\frac{4 \\pm \\sqrt{12}}{2} = 2 \\pm \\sqrt{3}$。\n\n检验：两个解之和为 $4$，之积为 $4 - 3 = 1$，与 $-\\frac{b}{a}$ 和 $\\frac{c}{a}$ 相符。\n\n本课我们使用求根公式，并化简其中的平方根。",
    ),
    watch: t(
      "When $b$ is negative, $-b$ is positive, and the denominator is $2a$: for $2x^2 - 6x + 1 = 0$, $x = \\frac{6 \\pm \\sqrt{28}}{4}$.",
      "$b$ 为负时 $-b$ 为正，分母是 $2a$：对 $2x^2 - 6x + 1 = 0$，$x = \\frac{6 \\pm \\sqrt{28}}{4}$。",
    ),
    hardWatch: t(
      "$(r - s)^2$ is the discriminant divided by $a^2$: for $x^2 + 2x - 4 = 0$ it is $4 + 16 = 20$.",
      "$(r - s)^2$ 等于判别式除以 $a^2$：对 $x^2 + 2x - 4 = 0$，它是 $4 + 16 = 20$。",
    ),
    tip: t(
      "When factoring fails, use $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. Identify $a$, $b$ and $c$ with signs, compute the discriminant, simplify the radical, and divide every term by $2a$. For $x^2 - 6x + 7 = 0$: $x = \\frac{6 \\pm \\sqrt{8}}{2} = 3 \\pm \\sqrt{2}$. Do not divide only the first term.",
      "无法分解时，用求根公式 $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$。带符号确定 $a$、$b$、$c$，算出判别式，化简根式，再把每一项都除以 $2a$。对 $x^2 - 6x + 7 = 0$：$x = \\frac{6 \\pm \\sqrt{8}}{2} = 3 \\pm \\sqrt{2}$。不要只除第一项。",
    ),
    hardTip: t(
      "Beyond finding the roots, you combine them. In $r - s$ the rational parts cancel, leaving twice the radical part, so the difference is $\\frac{\\sqrt{b^2 - 4ac}}{a}$ for $a > 0$. Squaring removes the radical: for $x^2 - 2x - 1 = 0$, roots $1 \\pm \\sqrt{2}$ differ by $2\\sqrt{2}$, and $(r - s)^2 = 8$.",
      "除了求根，还要把两根组合起来。在 $r - s$ 中有理部分抵消，只剩根式部分的两倍，因此当 $a > 0$ 时差为 $\\frac{\\sqrt{b^2 - 4ac}}{a}$。平方后根号消失：对 $x^2 - 2x - 1 = 0$，两根 $1 \\pm \\sqrt{2}$ 相差 $2\\sqrt{2}$，所以 $(r - s)^2 = 8$。",
    ),
  },
  "sat-exam-quadratic-equations-with-one-real-solution": {
    intro: t(
      "A ball's path touches the ground at exactly one point when its equation has one real solution. For $x^2 - 6x + c = 0$ that needs the discriminant $36 - 4c$ to be $0$, so $c = 9$.\n\nCheck: $x^2 - 6x + 9 = (x - 3)^2$, which is zero only at $x = 3$.\n\nIn this lesson we set the discriminant to zero to find a missing coefficient.",
      "小球的轨迹恰好在一点接触地面时，方程恰有一个实数解。对 $x^2 - 6x + c = 0$，这要求判别式 $36 - 4c$ 为 $0$，所以 $c = 9$。\n\n检验：$x^2 - 6x + 9 = (x - 3)^2$，只在 $x = 3$ 时为零。\n\n本课我们令判别式为零来求缺少的系数。",
    ),
    watch: t(
      "Include the leading coefficient in $4ac$: $7x^2 - 14x + c = 0$ needs $196 - 28c = 0$, so $c = 7$.",
      "$4ac$ 中要算上首项系数：$7x^2 - 14x + c = 0$ 要求 $196 - 28c = 0$，所以 $c = 7$。",
    ),
    hardWatch: t(
      "Both signs of $b$ make the discriminant zero: $b^2 = 36$ gives $b = 6$ or $b = -6$, and the condition on $b$ picks one.",
      "$b$ 取正负两个值都能使判别式为零：$b^2 = 36$ 得 $b = 6$ 或 $b = -6$，由题目对 $b$ 的条件选出一个。",
    ),
    tip: t(
      "Exactly one real solution means the discriminant is zero: $b^2 - 4ac = 0$. Substitute the known coefficients and solve for $c$. For $3x^2 - 12x + c = 0$: $144 - 12c = 0$, so $c = 12$. Keep the leading coefficient in $4ac$; leaving it out gives the distractor.",
      "恰有一个实数解意味着判别式为零：$b^2 - 4ac = 0$。代入已知系数，解出 $c$。对 $3x^2 - 12x + c = 0$：$144 - 12c = 0$，所以 $c = 12$。别把首项系数从 $4ac$ 中漏掉，否则会落入干扰项。",
    ),
    hardTip: t(
      "This time the unknown is the middle coefficient, so setting the discriminant to zero gives $b^2 = 4ac$, an equation with two roots of opposite sign. Use the stated sign to choose. For $3x^2 + bx + 12 = 0$ with $b > 0$: $b^2 = 144$, so $b = 12$. Remember to take the square root at the end.",
      "这次未知的是中间项系数，令判别式为零得 $b^2 = 4ac$，它有一正一负两个根，要按题目给定的符号选择。对 $3x^2 + bx + 12 = 0$ 且 $b > 0$：$b^2 = 144$，所以 $b = 12$。最后别忘了开平方。",
    ),
  },
  "sat-exam-quadratic-equations-with-two-real-solutions": {
    intro: t(
      "A designer wants a curve to cross a line twice. For $x^2 + 6x + c = 0$ that needs two real solutions, that is, $36 - 4c > 0$, or $c < 9$.\n\nCheck: $c = 8$ gives $x^2 + 6x + 8 = (x + 2)(x + 4)$, with solutions $-2$ and $-4$.\n\nIn this lesson we solve an inequality in the discriminant to find which parameter values give two solutions.",
      "设计师希望曲线与直线相交两次。对 $x^2 + 6x + c = 0$，这需要两个实数解，即 $36 - 4c > 0$，也就是 $c < 9$。\n\n检验：$c = 8$ 时 $x^2 + 6x + 8 = (x + 2)(x + 4)$，解为 $-2$ 和 $-4$。\n\n本课我们解关于判别式的不等式，求出使方程有两个解的参数值。",
    ),
    watch: t(
      "A negative leading coefficient changes the sign of $-4ac$: for $-2x^2 + 4x + c = 0$, $b^2 - 4ac = 16 + 8c$.",
      "首项系数为负时 $-4ac$ 的符号会改变：对 $-2x^2 + 4x + c = 0$，$b^2 - 4ac = 16 + 8c$。",
    ),
    hardWatch: t(
      "When the bound is not a whole number, round down: $c < \\frac{25}{4}$ allows at most $c = 6$.",
      "界限不是整数时要向下取：$c < \\frac{25}{4}$ 时 $c$ 最大为 $6$。",
    ),
    tip: t(
      "Two distinct real solutions require a positive discriminant, $b^2 - 4ac > 0$. Turn it into an inequality for the unknown, then test the options. For $x^2 + 6x + c = 0$: $36 - 4c > 0$, so $c < 9$. The boundary value itself gives just one solution, so it does not qualify.",
      "有两个不同实数解要求判别式为正，即 $b^2 - 4ac > 0$。把它化成关于未知数的不等式，再检验选项。对 $x^2 + 6x + c = 0$：$36 - 4c > 0$，所以 $c < 9$。边界值只给出一个解，不符合要求。",
    ),
    hardTip: t(
      "To find the greatest integer value, solve the same strict inequality and step just inside the boundary. For $x^2 + 10x + c = 0$: $100 - 4c > 0$ gives $c < 25$, so the greatest integer is $24$. Reporting the boundary itself is the trap, because it produces a repeated root.",
      "要求最大的整数值，先解同样的严格不等式，再取边界内最靠近边界的整数。对 $x^2 + 10x + c = 0$：$100 - 4c > 0$ 得 $c < 25$，最大整数是 $24$。直接回答边界值是陷阱，因为它会产生重根。",
    ),
  },
  "sat-exam-quadratic-equations-with-no-real-solutions": {
    intro: t(
      "A curve misses a line entirely when their equation has no real solutions. For $x^2 + 4x + c = 0$ that needs $16 - 4c < 0$, that is, $c > 4$.\n\nCheck: $c = 5$ gives $x^2 + 4x + 5 = (x + 2)^2 + 1$, which is never $0$.\n\nIn this lesson we make the discriminant negative to find the parameter values with no real solutions.",
      "曲线与直线完全不相交时，方程没有实数解。对 $x^2 + 4x + c = 0$，这要求 $16 - 4c < 0$，即 $c > 4$。\n\n检验：$c = 5$ 时 $x^2 + 4x + 5 = (x + 2)^2 + 1$，永远不为 $0$。\n\n本课我们令判别式为负，求出使方程没有实数解的参数值。",
    ),
    watch: t(
      "A negative leading coefficient reverses the bound: $-x^2 + 2x + c = 0$ has no real solutions when $4 + 4c < 0$, that is, $c < -1$.",
      "首项系数为负时界限的方向相反：$-x^2 + 2x + c = 0$ 在 $4 + 4c < 0$，即 $c < -1$ 时没有实数解。",
    ),
    hardWatch: t(
      "When the bound is not a whole number, round up: $c > \\frac{9}{4}$ makes the least integer $c = 3$.",
      "界限不是整数时要向上取：$c > \\frac{9}{4}$ 时最小的整数是 $c = 3$。",
    ),
    tip: t(
      "No real solutions means the discriminant is negative, $b^2 - 4ac < 0$, so the graph never meets the $x$-axis. Solve for the unknown and pick the option satisfying it. For $x^2 + 4x + c = 0$: $16 - 4c < 0$, so $c > 4$. Check the direction of the inequality before choosing.",
      "没有实数解表示判别式为负，即 $b^2 - 4ac < 0$，图像与 $x$ 轴没有交点。解出未知数的范围，选出满足条件的选项。对 $x^2 + 4x + c = 0$：$16 - 4c < 0$，所以 $c > 4$。选择前先确认不等号的方向。",
    ),
    hardTip: t(
      "For the least integer value, the inequality from the negative discriminant gives a lower bound that is not itself allowed. For $x^2 + 2x + c = 0$: $4 - 4c < 0$ gives $c > 1$, so the least integer is $2$. The bound is excluded because it makes the discriminant exactly zero.",
      "求最小的整数值时，由判别式为负得到的不等式给出一个下界，而下界本身不能取。对 $x^2 + 2x + c = 0$：$4 - 4c < 0$ 得 $c > 1$，所以最小整数是 $2$。下界被排除，是因为它恰好使判别式等于零。",
    ),
  },
  "sat-exam-counting-solutions-to-quadratic-equations": {
    intro: t(
      "Before solving $x^2 + 4x + 5 = 0$, a student checks whether there is anything to find. The discriminant is $16 - 20 = -4$, which is negative, so there are no real solutions.\n\nCheck: $x^2 + 4x + 5 = (x + 2)^2 + 1$ is never less than $1$.\n\nIn this lesson we read the number of real solutions from the sign of the discriminant.",
      "在解 $x^2 + 4x + 5 = 0$ 之前，学生先看看有没有解。判别式为 $16 - 20 = -4$，是负的，所以没有实数解。\n\n检验：$x^2 + 4x + 5 = (x + 2)^2 + 1$ 永远不小于 $1$。\n\n本课我们根据判别式的符号判断实数解的个数。",
    ),
    watch: t(
      "A missing $x$ term means $b = 0$: $x^2 + 9 = 0$ has discriminant $-36$, so it has no real solutions.",
      "没有一次项意味着 $b = 0$：$x^2 + 9 = 0$ 的判别式为 $-36$，没有实数解。",
    ),
    hardWatch: t(
      "Keep $a$ in $4ac$: $3x^2 + 10x + 9 = 0$ has discriminant $100 - 108 = -8$, not $100 - 36 = 64$.",
      "$4ac$ 中要保留 $a$：$3x^2 + 10x + 9 = 0$ 的判别式是 $100 - 108 = -8$，不是 $100 - 36 = 64$。",
    ),
    tip: t(
      "Compute the discriminant $b^2 - 4ac$ and look at its sign: positive means exactly two real solutions, zero means one, negative means none. For $x^2 + 6x + 2 = 0$, it is $36 - 8 = 28$, so there are two. You never have to find the solutions themselves.",
      "计算判别式 $b^2 - 4ac$ 并看它的符号：为正有两个实数解，为零有一个，为负没有。对 $x^2 + 6x + 2 = 0$，判别式是 $36 - 8 = 28$，所以有两个解。完全不必真的把解求出来。",
    ),
    hardTip: t(
      "A positive leading coefficient and positive constant make $4ac$ large, and the discriminant can turn negative, so there may be zero real solutions. For $2x^2 + 3x + 4 = 0$, it is $9 - 32 = -23$, so none exist. Multiply $4ac$ carefully, including the leading coefficient, before judging the sign.",
      "首项系数和常数项都为正时，$4ac$ 可能较大，判别式可能变成负数，这时没有实数解。对 $2x^2 + 3x + 4 = 0$，判别式是 $9 - 32 = -23$，没有实数解。判断符号之前，要连同首项系数把 $4ac$ 算准。",
    ),
  },
  "sat-exam-applying-vieta-s-formulas": {
    intro: t(
      "For $2x^2 - 7x + 3 = 0$, the solutions add to $-\\frac{b}{a} = \\frac{7}{2}$ and multiply to $\\frac{c}{a} = \\frac{3}{2}$, and the SAT often asks for one of these without the solutions themselves.\n\nCheck: the solutions are $3$ and $\\frac{1}{2}$, with sum $\\frac{7}{2}$ and product $\\frac{3}{2}$.\n\nIn this lesson we read the sum and the product of the solutions from the coefficients.",
      "对 $2x^2 - 7x + 3 = 0$，两个解之和为 $-\\frac{b}{a} = \\frac{7}{2}$，之积为 $\\frac{c}{a} = \\frac{3}{2}$；SAT 常常只问其中之一，而不问解本身。\n\n检验：两个解是 $3$ 和 $\\frac{1}{2}$，和为 $\\frac{7}{2}$，积为 $\\frac{3}{2}$。\n\n本课我们从系数读出两个解的和与积。",
    ),
    watch: t(
      "Rearrange into the form $ax^2 + bx + c = 0$ first: $x^2 = 5x - 6$ becomes $x^2 - 5x + 6 = 0$, so the sum is $5$.",
      "先整理成 $ax^2 + bx + c = 0$ 的形式：$x^2 = 5x - 6$ 变成 $x^2 - 5x + 6 = 0$，所以和为 $5$。",
    ),
    hardWatch: t(
      "The product is $\\frac{c}{a}$ with no minus sign: $x^2 + 3x - 10 = 0$ has product $-10$, the sign of $c$ itself.",
      "积是 $\\frac{c}{a}$，不带负号：$x^2 + 3x - 10 = 0$ 的解之积是 $-10$，符号就是 $c$ 本身的符号。",
    ),
    tip: t(
      "For $ax^2 + bx + c = 0$, the solutions add up to $-\\frac{b}{a}$, so you do not need to solve. First move everything to one side, then read the coefficients with signs. For $2x^2 - 5x + 1 = 0$, the sum is $\\frac{5}{2}$. Forgetting the negative sign or the division by $a$ produces the wrong options.",
      "对 $ax^2 + bx + c = 0$，两解之和是 $-\\frac{b}{a}$，所以不必解方程。先把所有项移到一边，再带符号读出系数。对 $2x^2 - 5x + 1 = 0$，两解之和为 $\\frac{5}{2}$。漏掉负号或忘了除以 $a$ 就会选到错误选项。",
    ),
    hardTip: t(
      "The product of the solutions of $ax^2 + bx + c = 0$ is $\\frac{c}{a}$, with no extra sign change, unlike the sum. For $5x^2 + 2x - 3 = 0$, $rs = -\\frac{3}{5}$. Mixing up the formulas, or dividing $b$ rather than $c$ by $a$, is the mistake that the options anticipate.",
      "$ax^2 + bx + c = 0$ 两解之积是 $\\frac{c}{a}$，与两解之和不同，不用再变号。对 $5x^2 + 2x - 3 = 0$，$rs = -\\frac{3}{5}$。把两个公式弄混，或者用 $b$ 而不是 $c$ 去除以 $a$，正是选项预设的错误。",
    ),
  },
  "sat-exam-solving-quadratic-equations-with-unknown-parameters": {
    intro: t(
      "A puzzle says that $3$ is a solution of $x^2 - kx + 12 = 0$. The solutions multiply to $12$, so the other one is $12 \\div 3 = 4$, and then $k = 3 + 4 = 7$.\n\nCheck: $9 - 21 + 12 = 0$ and $16 - 28 + 12 = 0$.\n\nIn this lesson we use one known solution to find the other one and the missing coefficient.",
      "一道谜题说 $3$ 是 $x^2 - kx + 12 = 0$ 的解。两个解之积为 $12$，所以另一个解是 $12 \\div 3 = 4$，于是 $k = 3 + 4 = 7$。\n\n检验：$9 - 21 + 12 = 0$，$16 - 28 + 12 = 0$。\n\n本课我们用一个已知的解求出另一个解和缺少的系数。",
    ),
    watch: t(
      "A negative product means opposite signs: if $2$ solves $x^2 - kx - 8 = 0$, the other solution is $-4$.",
      "积为负说明两个解异号：若 $2$ 是 $x^2 - kx - 8 = 0$ 的解，另一个解是 $-4$。",
    ),
    hardWatch: t(
      "Substituting also works: if $5$ solves $x^2 + kx + 10 = 0$, then $25 + 5k + 10 = 0$, so $k = -7$.",
      "代入也可以：若 $5$ 是 $x^2 + kx + 10 = 0$ 的解，则 $25 + 5k + 10 = 0$，所以 $k = -7$。",
    ),
    tip: t(
      "If one solution is known and the constant term is given, use the product of the solutions. In $x^2 - kx + 15 = 0$, the solutions multiply to $15$, so if one is $5$, the other is $3$. You do not need $k$ for this, and the sum formula would not help since it contains $k$.",
      "已知一个解和常数项时，用两解之积。在 $x^2 - kx + 15 = 0$ 中，两解之积为 $15$，若一个解是 $5$，另一个就是 $3$。这里不需要知道 $k$，而两解之和的公式含有 $k$，帮不上忙。",
    ),
    hardTip: t(
      "A solution makes the equation true, so substitute it to find the parameter. In $x^2 - kx + 10 = 0$ with solution $2$: $4 - 2k + 10 = 0$, so $k = 7$. As a check, the other solution is $5$, and the sum $2 + 5$ matches. The sign in front of $k$ matters here.",
      "解能使方程成立，所以把它代入就能求出参数。在 $x^2 - kx + 10 = 0$ 中，若 $2$ 是解：$4 - 2k + 10 = 0$，所以 $k = 7$。检验：另一个解是 $5$，和 $2 + 5$ 正好吻合。这里 $k$ 前面的符号很重要。",
    ),
  },
  "sat-exam-quadratic-functions": {
    intro: t(
      "A company's cost for $x$ units is $f(x) = 2x^2 - 3x + 5$ dollars. Finding $f(4)$ means squaring first: $2 \\times 16 - 12 + 5 = 25$.\n\nCheck: $f(4) = 4 \\times (2 \\times 4 - 3) + 5 = 20 + 5 = 25$.\n\nIn this lesson we evaluate quadratic functions at positive and negative inputs.",
      "某公司生产 $x$ 件产品的成本是 $f(x) = 2x^2 - 3x + 5$ 美元。求 $f(4)$ 要先算平方：$2 \\times 16 - 12 + 5 = 25$。\n\n检验：$f(4) = 4 \\times (2 \\times 4 - 3) + 5 = 20 + 5 = 25$。\n\n本课我们求二次函数在正数和负数输入处的值。",
    ),
    watch: t(
      "The order of operations still applies when the leading coefficient is negative: for $f(x) = -x^2 + 1$, $f(3) = -9 + 1 = -8$, not $9 + 1$.",
      "首项系数为负时，运算顺序照样适用：对 $f(x) = -x^2 + 1$，$f(3) = -9 + 1 = -8$，不是 $9 + 1$。",
    ),
    hardWatch: t(
      "$-x^2$ and $(-x)^2$ differ: at $x = 3$ the first is $-9$ and the second is $9$.",
      "$-x^2$ 与 $(-x)^2$ 不同：$x = 3$ 时前者是 $-9$，后者是 $9$。",
    ),
    tip: t(
      "To evaluate a quadratic, replace $x$ with the input and follow the order of operations: square first, then multiply by the coefficient, then add. For $g(x) = 2x^2 - 3x + 1$ at $x = 3$: $2(9) - 9 + 1 = 10$. Multiplying before squaring, which would treat $2x^2$ as $(2x)^2$, gives the wrong value.",
      "求二次函数的值时，把 $x$ 换成输入值，按运算顺序来：先平方，再乘系数，最后相加减。对 $g(x) = 2x^2 - 3x + 1$，在 $x = 3$ 处：$2(9) - 9 + 1 = 10$。如果先乘后平方，把 $2x^2$ 当成 $(2x)^2$，结果就错了。",
    ),
    hardTip: t(
      "A negative input needs parentheses. Its square is positive, while a linear term with a negative coefficient turns positive too. For $g(x) = 2x^2 - 3x + 1$ at $x = -3$: $2(9) + 9 + 1 = 28$. The common errors are squaring to a negative number and missing the sign change in the linear term.",
      "负数输入要加括号。它的平方是正数，而一次项系数为负时，这一项也变成正的。对 $g(x) = 2x^2 - 3x + 1$，在 $x = -3$ 处：$2(9) + 9 + 1 = 28$。常见错误是把平方算成负数，或者漏掉一次项的变号。",
    ),
  },
  "sat-exam-graphs-of-quadratic-functions": {
    intro: t(
      "A designer reads a parabola off a screen: its lowest point is at $(2, -3)$, so its vertex is $(2, -3)$ and an equation is $y = (x - 2)^2 - 3$.\n\nCheck: at $x = 3$ the equation gives $1 - 3 = -2$, one unit above the vertex, as a parabola with leading coefficient $1$ should be.\n\nIn this lesson we read the vertex of a parabola from its graph and match the graph to an equation in vertex form.",
      "设计师从屏幕上读一条抛物线：它的最低点在 $(2, -3)$，所以顶点是 $(2, -3)$，一个方程是 $y = (x - 2)^2 - 3$。\n\n检验：$x = 3$ 时方程给出 $1 - 3 = -2$，比顶点高一个单位，符合首项系数为 $1$ 的抛物线。\n\n本课我们从图象读出抛物线的顶点，并把图象与顶点式方程对应起来。",
    ),
    watch: t(
      "A vertex on an axis has a zero coordinate: a parabola whose lowest point is $(0, 5)$ has vertex $(0, 5)$.",
      "顶点在坐标轴上时有一个坐标为零：最低点是 $(0, 5)$ 的抛物线，顶点就是 $(0, 5)$。",
    ),
    hardWatch: t(
      "A wider parabola has a leading coefficient between $-1$ and $1$: $y = \\frac{1}{2}(x - 1)^2$ rises only $\\frac{1}{2}$ one unit from its vertex.",
      "更宽的抛物线首项系数在 $-1$ 与 $1$ 之间：$y = \\frac{1}{2}(x - 1)^2$ 离顶点一个单位时只上升 $\\frac{1}{2}$。",
    ),
    tip: t(
      "The vertex is the turning point of a parabola: the lowest point when it opens up, the highest when it opens down. Find that point on the grid and read its coordinates, $x$ first and then $y$. Writing them in the opposite order, or using an intercept instead, is the typical mistake.",
      "顶点是抛物线的转折点：开口向上时是最低点，开口向下时是最高点。在网格上找到这个点，先读 $x$ 再读 $y$。把坐标顺序写反，或者误用截距，是典型的错误。",
    ),
    hardTip: t(
      "To match a graph to an equation, read the vertex $(h, k)$ and use $f(x) = a(x - h)^2 + k$. The horizontal shift appears with the opposite sign, so a vertex at $x = -2$ gives $(x + 2)^2$. Then check direction: opening up means $a > 0$, opening down means $a < 0$.",
      "把图像与方程对应时，读出顶点 $(h, k)$，用 $f(x) = a(x - h)^2 + k$。水平平移在式中符号相反，所以顶点在 $x = -2$ 时对应 $(x + 2)^2$。再看开口方向：向上则 $a > 0$，向下则 $a < 0$。",
    ),
  },
  "sat-exam-finding-extreme-values-of-quadratic-functions-in-vertex-form": {
    intro: t(
      "A factory's cost per item is $f(x) = 3(x - 4)^2 + 7$ dollars when it runs $x$ machines. The square is never negative, so the least cost is $7$ dollars, with $4$ machines.\n\nCheck: $f(4) = 0 + 7 = 7$, while $f(5) = 3 + 7 = 10$.\n\nIn this lesson we read the maximum or minimum value, and where it occurs, from vertex form.",
      "工厂开 $x$ 台机器时每件产品的成本是 $f(x) = 3(x - 4)^2 + 7$ 美元。平方永远不为负，所以最低成本是 $7$ 美元，此时开 $4$ 台机器。\n\n检验：$f(4) = 0 + 7 = 7$，而 $f(5) = 3 + 7 = 10$。\n\n本课我们从顶点式读出最大值或最小值，以及取得它的位置。",
    ),
    watch: t(
      "A parabola that opens up has no maximum: $f(x) = 7(x - 1)^2 + 3$ has minimum $3$ and grows without bound.",
      "开口向上的抛物线没有最大值：$f(x) = 7(x - 1)^2 + 3$ 的最小值是 $3$，而函数值可以无限增大。",
    ),
    hardWatch: t(
      "Vertex form can hide a sign: $g(x) = -(x + 3)^2 + 2$ peaks at $x = -3$, because $x + 3 = x - (-3)$.",
      "顶点式里可能藏着符号：$g(x) = -(x + 3)^2 + 2$ 在 $x = -3$ 处最大，因为 $x + 3 = x - (-3)$。",
    ),
    tip: t(
      "In $f(x) = a(x - h)^2 + k$ with $a > 0$, the square is never negative, so the output is smallest when the square is zero. That least output is $k$. For example, $4(x - 1)^2 + 9$ has minimum value $9$. Do not answer with $h$, which is the input that produces it.",
      "在 $f(x) = a(x - h)^2 + k$ 中，若 $a > 0$，平方项不会为负，所以平方项为零时输出最小，最小值就是 $k$。例如 $4(x - 1)^2 + 9$ 的最小值是 $9$。不要回答 $h$，它只是取得最小值时的输入。",
    ),
    hardTip: t(
      "With a negative coefficient the parabola opens down, so the extreme is a maximum, reached where the squared term is zero. Solve $x - h = 0$ to find the location: $-2(x - 6)^2 + 1$ peaks at $x = 6$. Here the question wants the input, not the value $k$, and the sign inside the parentheses flips.",
      "系数为负时抛物线开口向下，极值是最大值，在平方项为零处取得。解 $x - h = 0$ 求位置：$-2(x - 6)^2 + 1$ 在 $x = 6$ 处达到最高。这里问的是输入，不是值 $k$，而且括号内的符号要反过来。",
    ),
  },
  "sat-exam-using-standard-and-factored-forms-to-reason-about-quadratic-functions": {
    intro: t(
      "A designer models a curve with $f(x) = 2(x - 1)(x - 5)$. The factored form shows the zeros $1$ and $5$, and $x = 0$ gives the $y$-intercept: $2 \\times (-1) \\times (-5) = 10$.\n\nCheck: the standard form is $2x^2 - 12x + 10$, whose constant term is $10$.\n\nIn this lesson we move between factored and standard forms to read intercepts and coefficients.",
      "设计师用 $f(x) = 2(x - 1)(x - 5)$ 表示一条曲线。因式式显示零点是 $1$ 和 $5$，令 $x = 0$ 得 $y$ 轴截距：$2 \\times (-1) \\times (-5) = 10$。\n\n检验：一般式是 $2x^2 - 12x + 10$，常数项为 $10$。\n\n本课我们在因式式与一般式之间转换，读出截距和系数。",
    ),
    watch: t(
      "Without a leading factor there is nothing extra to multiply: $(x - 2)(x - 3)$ has $y$-intercept $6$.",
      "没有首项因数时就不用再乘：$(x - 2)(x - 3)$ 的 $y$ 轴截距是 $6$。",
    ),
    hardWatch: t(
      "In $(x + 2)(x - 5)$ the zeros are $-2$ and $5$, so $b = -(-2 + 5) = -3$.",
      "在 $(x + 2)(x - 5)$ 中零点是 $-2$ 和 $5$，所以 $b = -(-2 + 5) = -3$。",
    ),
    tip: t(
      "The $y$-intercept is the output at $x = 0$. In factored form, substitute zero and multiply everything, including the leading number. For $f(x) = 2(x + 3)(x - 4)$: $f(0) = 2(3)(-4) = -24$, so the intercept is $(0, -24)$. Do not confuse this with the $x$-intercepts, which come from the factors.",
      "$y$ 轴截距就是 $x = 0$ 时的输出。在因式形式中，代入零后把所有数相乘，包括最前面的系数。对 $f(x) = 2(x + 3)(x - 4)$：$f(0) = 2(3)(-4) = -24$，截距是 $(0, -24)$。别把它和 $x$ 轴截距混淆，后者来自各个因式。",
    ),
    hardTip: t(
      "To get $b$ in standard form without expanding it all, use that $(x + m)(x + n)$ has $x$ coefficient $m + n$, then multiply by the leading number. For $2(x + 3)(x - 4)$: $m + n = -1$, so $b = -2$. Omitting the leading factor is the slip to watch for.",
      "不必全部展开也能求标准形式中的 $b$：$(x + m)(x + n)$ 的 $x$ 系数是 $m + n$，再乘上最前面的系数。对 $2(x + 3)(x - 4)$：$m + n = -1$，所以 $b = -2$。要留意别漏乘前面的系数。",
    ),
  },
  "sat-exam-using-symmetry-to-reason-about-quadratic-functions": {
    intro: t(
      "A fountain's arc of water has the same height, $3$ meters, at $x = 1$ and at $x = 7$. By symmetry the top of the arc is halfway between, at $x = 4$.\n\nCheck: $4 - 1 = 3$ and $7 - 4 = 3$.\n\nIn this lesson we use the symmetry of a parabola to find its axis and matching points.",
      "喷泉的水柱在 $x = 1$ 和 $x = 7$ 处高度相同，都是 $3$ 米。由对称性，水柱的最高点在两者正中间，即 $x = 4$。\n\n检验：$4 - 1 = 3$，$7 - 4 = 3$。\n\n本课我们利用抛物线的对称性求对称轴和对称点。",
    ),
    watch: t(
      "The axis can fall between whole numbers: $f(2) = f(5)$ puts it at $x = 3.5$.",
      "对称轴可能不在整数处：$f(2) = f(5)$ 说明对称轴是 $x = 3.5$。",
    ),
    hardWatch: t(
      "A point to the right reflects to the left: if the axis is $x = 2$ and $(6, 9)$ is on the graph, so is $(-2, 9)$.",
      "右边的点会对称到左边：若对称轴是 $x = 2$，且 $(6, 9)$ 在图象上，则 $(-2, 9)$ 也在图象上。",
    ),
    tip: t(
      "A parabola is symmetric about the vertical line through its vertex, so two inputs with equal outputs sit equally far from that line. Therefore the vertex's $x$-coordinate is their average: if $f(1) = f(7)$, it is $\\frac{1 + 7}{2} = 4$. You do not need the equation of $f$.",
      "抛物线关于过顶点的竖直线对称，所以输出相等的两个输入到这条线的距离相等。因此顶点的 $x$ 坐标就是它们的平均数：若 $f(1) = f(7)$，则为 $\\frac{1 + 7}{2} = 4$。不需要知道 $f$ 的解析式。",
    ),
    hardTip: t(
      "Given the axis and one point, reflect that point across the axis. Find the horizontal distance from the point to the axis, then move the same distance to the other side. With axis $x = 3$ and a point at $x = 1$, the distance is $2$, so the mirror input is $5$; the output stays the same.",
      "已知对称轴和一个点时，把这个点关于对称轴作对称。先算出点到轴的水平距离，再向另一侧移动同样距离。对称轴为 $x = 3$、点在 $x = 1$ 时，距离是 $2$，对称的输入就是 $5$，输出不变。",
    ),
  },
  "sat-exam-identifying-quadratic-functions-from-tabular-data": {
    intro: t(
      "A student records a quadratic's outputs $5, 2, 1, 2, 5$ for $x = -2$ to $2$. The outputs are symmetric about $x = 0$, where the least output $1$ occurs, and one step away they are $1$ more, so $f(x) = x^2 + 1$.\n\nCheck: $f(2) = 4 + 1 = 5$, as in the table.\n\nIn this lesson we find the vertex and the leading coefficient of a quadratic from a table of values.",
      "学生记录了一个二次函数在 $x = -2$ 到 $2$ 处的输出 $5, 2, 1, 2, 5$。输出关于 $x = 0$ 对称，最小输出 $1$ 出现在那里，离开一步就多 $1$，所以 $f(x) = x^2 + 1$。\n\n检验：$f(2) = 4 + 1 = 5$，与表中一致。\n\n本课我们从数值表求二次函数的顶点和首项系数。",
    ),
    watch: t(
      "A downward parabola has its greatest output at the vertex: outputs $3, 6, 7, 6, 3$ for $x = -2$ to $2$ give vertex $(0, 7)$ and leading coefficient $-1$.",
      "开口向下的抛物线在顶点处输出最大：$x = -2$ 到 $2$ 处的输出 $3, 6, 7, 6, 3$ 给出顶点 $(0, 7)$，首项系数为 $-1$。",
    ),
    hardWatch: t(
      "Values away from the vertex grow as squares, not in equal steps: with leading coefficient $5$ they are $5$, $20$ and $45$ above the vertex value.",
      "离开顶点后的值按平方增长，而不是等量增长：首项系数为 $5$ 时，它们比顶点值分别大 $5$、$20$、$45$。",
    ),
    tip: t(
      "In a table, the vertex is the input around which outputs mirror each other, with its output in the centre. Use $f(x) = a(x - h)^2 + k$: the output's change one step from the vertex equals $a$. If $f$ goes $7, 4, 3, 4, 7$ centred at $x = 1$, then $f(x) = (x - 1)^2 + 3$.",
      "在表格中，顶点是输出左右对称的中心输入，它的输出位于正中。用 $f(x) = a(x - h)^2 + k$：离顶点一步时输出的变化量就是 $a$。若输出依次为 $7, 4, 3, 4, 7$，中心在 $x = 1$，则 $f(x) = (x - 1)^2 + 3$。",
    ),
    hardTip: t(
      "A value beyond the table comes from the formula: find the vertex and $a$, count the steps from the vertex to the new input, then compute $a \\cdot \\text{steps}^2 + k$. With vertex $(1, 3)$ and $a = 1$, the input $5$ is four steps away, so the output is $19$. The outputs do not grow linearly, so do not extend by a constant.",
      "表外的值要靠公式求：先找顶点和 $a$，数一数新输入离顶点几步，再算 $a \\cdot \\text{steps}^2 + k$（steps 为步数）。顶点为 $(1, 3)$、$a = 1$ 时，输入 $5$ 离顶点四步，输出为 $19$。输出不是线性增长的，不能按固定差值外推。",
    ),
  },
  "sat-exam-modeling-number-problems-with-quadratic-equations": {
    intro: t(
      "A rectangle's length is $3$ meters more than its width, and its area is $40$ square meters, so $x(x + 3) = 40$. Then $x^2 + 3x - 40 = (x - 5)(x + 8) = 0$, and the width is $5$ meters.\n\nCheck: $5 \\times 8 = 40$ and $8 - 5 = 3$.\n\nIn this lesson we turn number facts into quadratic equations and keep the solution that fits the context.",
      "一个长方形的长比宽多 $3$ 米，面积是 $40$ 平方米，所以 $x(x + 3) = 40$。于是 $x^2 + 3x - 40 = (x - 5)(x + 8) = 0$，宽是 $5$ 米。\n\n检验：$5 \\times 8 = 40$，$8 - 5 = 3$。\n\n本课我们把数量关系写成二次方程，并保留符合情境的解。",
    ),
    watch: t(
      "Both solutions can be integers: $x(x + 1) = 6$ gives $x = 2$ or $x = -3$, and only $2$ is positive.",
      "两个解可能都是整数：$x(x + 1) = 6$ 得 $x = 2$ 或 $x = -3$，只有 $2$ 是正数。",
    ),
    hardWatch: t(
      "The question may ask for either number: if the integers are $x$ and $x + 7$ and $x = 4$, the greater one is $11$.",
      "题目可能问其中任一个数：若两个整数是 $x$ 和 $x + 7$，且 $x = 4$，则较大的是 $11$。",
    ),
    tip: t(
      'Translate word by word. Name one number $x$, write the other in terms of it ("$3$ greater" becomes $x + 3$), and let "product" mean multiply. So a number and one $3$ greater with product $40$ give $x(x + 3) = 40$. Options that add the numbers misread "product".',
      "逐词翻译。设一个数为 $x$，用它表示另一个数（“大 $3$”写成 $x + 3$），“积”表示相乘。所以一个数与比它大 $3$ 的数之积为 $40$，就写成 $x(x + 3) = 40$。把两数相加的选项误读了“积”。",
    ),
    hardTip: t(
      "After writing the equation, move everything to one side and factor. Then discard any negative solution, since the integers are positive, and answer what was asked. For a difference of $2$ and product $48$: $x^2 + 2x - 48 = (x + 8)(x - 6) = 0$, so the smaller is $6$ and the greater is $8$. Do not report the smaller.",
      "列出方程后，把所有项移到一边并分解。由于是正整数，要舍去负解，再回答题目问的那个数。若差为 $2$、积为 $48$：$x^2 + 2x - 48 = (x + 8)(x - 6) = 0$，较小的数是 $6$，较大的数是 $8$。别把较小的数当答案。",
    ),
  },
  "sat-exam-solving-border-problems-with-quadratic-equations": {
    intro: t(
      "A $10$ by $6$ inch picture gets a frame of width $x$ inches, and the framed picture covers $96$ square inches, so $(10 + 2x)(6 + 2x) = 96$. The width $x = 1$ works, since $12 \\times 8 = 96$.\n\nCheck: $(10 + 2)(6 + 2) = 12 \\times 8 = 96$.\n\nIn this lesson we set up and solve border problems, adding $2x$ to each dimension.",
      "一幅 $10$ 英寸乘 $6$ 英寸的画加上宽 $x$ 英寸的画框后，共占 $96$ 平方英寸，所以 $(10 + 2x)(6 + 2x) = 96$。宽度 $x = 1$ 符合，因为 $12 \\times 8 = 96$。\n\n检验：$(10 + 2)(6 + 2) = 12 \\times 8 = 96$。\n\n本课我们列出并解边框问题，长和宽各加 $2x$。",
    ),
    watch: t(
      "A border on only two sides adds $x$, not $2x$: a strip along one length and one width of a $5$ by $3$ rug gives $(5 + x)(3 + x)$.",
      "只有两边有边框时只加 $x$，不是 $2x$：沿 $5$ 乘 $3$ 的地毯的一条长边和一条宽边加一圈，得 $(5 + x)(3 + x)$。",
    ),
    hardWatch: t(
      "Reject the negative solution: a width of $-9$ feet has no meaning, even when it satisfies the equation.",
      "要舍去负解：宽度为 $-9$ 英尺没有意义，即使它满足方程。",
    ),
    tip: t(
      "A border of width $x$ lies on both sides of the rectangle, so each dimension grows by $2x$, not $x$. The total area equals new length times new width: a $5$ by $3$ picture with a border and total area $35$ gives $(5 + 2x)(3 + 2x) = 35$. Options with a single $x$ forget the far side.",
      "宽度为 $x$ 的边框位于矩形的两侧，所以每条边增加 $2x$，而不是 $x$。总面积等于新长乘新宽：$5$ 乘 $3$ 的图片加边框后总面积为 $35$，则 $(5 + 2x)(3 + 2x) = 35$。只加一个 $x$ 的选项忘了另一侧。",
    ),
    hardTip: t(
      "To get the width, set up the area equation, expand, move the total across and factor; reject the negative root, since a width must be positive. For a $5$ by $3$ plot and total area $35$: $4x^2 + 16x - 20 = 0$, so $(x + 5)(x - 1) = 0$ and $x = 1$. Trying each option in the product also works.",
      "要求宽度，就列面积方程、展开、把总面积移过来并分解；宽度必须为正，舍去负根。对 $5$ 乘 $3$ 的地块和总面积 $35$：$4x^2 + 16x - 20 = 0$，所以 $(x + 5)(x - 1) = 0$，$x = 1$。把各选项代入乘积检验也可以。",
    ),
  },
  "sat-exam-interpreting-quadratic-functions-in-modeling-contexts": {
    intro: t(
      "A theater's profit is $P(t) = -3(t - 4)^2 + 200$ dollars after it raises the price by $t$ dollars. The vertex $(4, 200)$ says that a raise of $4$ dollars gives the greatest profit, $200$ dollars.\n\nCheck: $P(3) = P(5) = -3 + 200 = 197$, less than $200$.\n\nIn this lesson we interpret the numbers in a quadratic model written in vertex form.",
      "剧院把票价提高 $t$ 美元后的利润是 $P(t) = -3(t - 4)^2 + 200$ 美元。顶点 $(4, 200)$ 说明提价 $4$ 美元时利润最大，为 $200$ 美元。\n\n检验：$P(3) = P(5) = -3 + 200 = 197$，小于 $200$。\n\n本课我们解释顶点式二次模型中各个数的含义。",
    ),
    watch: t(
      "In vertex form the constant outside is an output and the number inside is an input: in $-(t - 6)^2 + 50$, $50$ is a value of the model and $6$ is a value of $t$.",
      "在顶点式中，外面的常数是输出，括号里的数是输入：在 $-(t - 6)^2 + 50$ 中，$50$ 是模型的值，$6$ 是 $t$ 的值。",
    ),
    hardWatch: t(
      "The value at $t = 0$ is not the vertex value: $P(t) = -2(t - 3)^2 + 90$ gives $P(0) = 72$.",
      "$t = 0$ 时的值不是顶点值：$P(t) = -2(t - 3)^2 + 90$ 给出 $P(0) = 72$。",
    ),
    tip: t(
      "In $P(t) = a(t - h)^2 + k$ with $a < 0$, the squared term can only lower the output, so $k$ is the greatest value reached, in the units of the output. For $-3(t - 4)^2 + 90$ measuring earnings, $90$ is the highest earnings. It is not the starting value, which would be $P(0)$.",
      "在 $P(t) = a(t - h)^2 + k$ 中，若 $a < 0$，平方项只会使输出减小，所以 $k$ 是能达到的最大值，单位与输出相同。对表示收益的 $-3(t - 4)^2 + 90$，$90$ 就是最高收益。它不是起始值，起始值应为 $P(0)$。",
    ),
    hardTip: t(
      "The number $h$ inside $(t - h)^2$ is measured in the units of the input: it is the input at which the extreme happens. For $-3(t - 4)^2 + 90$, the value $4$ is the input producing the greatest output. Do not read it as an amount of the output itself or as a rate of change.",
      "$(t - h)^2$ 中的 $h$ 用的是输入的单位：它是取得极值时的输入。对 $-3(t - 4)^2 + 90$，$4$ 就是使输出达到最大的输入。不要把它理解为输出的大小或变化率。",
    ),
  },
  "sat-exam-interpreting-graphs-of-quadratic-functions-in-modeling-contexts": {
    intro: t(
      "A graph shows a ball's height over time: it leaves the ground at $0$ seconds, peaks at $(3, 36)$ and lands at $6$ seconds. The peak gives the greatest height, $36$ feet, and the second zero gives the landing time.\n\nCheck: the peak at $3$ seconds is halfway between $0$ and $6$.\n\nIn this lesson we read heights, times and other features of a model from its graph.",
      "一幅图显示球的高度随时间的变化：它在 $0$ 秒离开地面，在 $(3, 36)$ 处最高，在 $6$ 秒落地。最高点给出最大高度 $36$ 英尺，第二个零点给出落地时间。\n\n检验：最高点在 $3$ 秒，正在 $0$ 与 $6$ 中间。\n\n本课我们从图象读出模型的高度、时间等特征。",
    ),
    watch: t(
      "A ball thrown from a height does not start at $0$: if the graph starts at $(0, 5)$, the starting height is $5$ feet.",
      "从高处抛出的球不是从 $0$ 开始的：若图象从 $(0, 5)$ 开始，起始高度就是 $5$ 英尺。",
    ),
    hardWatch: t(
      "Not every zero of a model is meaningful: if the model only applies for $x \\geq 0$, a negative zero of its equation is not a landing time.",
      "模型的零点不一定都有意义：若模型只适用于 $x \\geq 0$，方程的负零点就不是落地时间。",
    ),
    tip: t(
      "Connect the graph to the story: the horizontal axis gives time and the vertical axis gives height. The greatest height is the $y$-coordinate of the top point of the curve. If the peak is at $(2, 5)$, the object reaches height $5$ after $2$ seconds. Reading the wrong coordinate is the usual error.",
      "把图像与情境联系起来：横轴是时间，纵轴是高度。最大高度就是曲线最高点的 $y$ 坐标。若最高点是 $(2, 5)$，物体在 $2$ 秒后到达高度 $5$。读错坐标是常见的错误。",
    ),
    hardTip: t(
      "Landing means the height is back to zero, so find where the curve meets the horizontal axis again and read that $x$-value. By symmetry, starting from the ground, the landing time is twice the time of the peak: a peak after $2$ seconds means landing after $4$. Do not stop at the peak time.",
      "落地表示高度回到零，所以要找曲线再次与横轴相交的位置，读出 $x$ 值。根据对称性，从地面出发时，落地时间是到达最高点时间的两倍：$2$ 秒到达最高点，则 $4$ 秒落地。不要停在到达最高点的时间。",
    ),
  },
  "sat-exam-modeling-planar-motion-using-quadratic-functions": {
    intro: t(
      "A ball thrown upward has height $h(t) = -16t^2 + 64t$ feet after $t$ seconds. Its peak is at $t = -\\frac{64}{2 \\times (-16)} = 2$ seconds, where $h(2) = -64 + 128 = 64$ feet.\n\nCheck: $h(1) = h(3) = 48$, symmetric about $t = 2$.\n\nIn this lesson we find the time and the height of the peak of a vertical motion model.",
      "向上抛出的球 $t$ 秒后的高度为 $h(t) = -16t^2 + 64t$ 英尺。最高点在 $t = -\\frac{64}{2 \\times (-16)} = 2$ 秒，此时 $h(2) = -64 + 128 = 64$ 英尺。\n\n检验：$h(1) = h(3) = 48$，关于 $t = 2$ 对称。\n\n本课我们求竖直运动模型最高点的时间和高度。",
    ),
    watch: t(
      "In meters the coefficient is about $-4.9$, not $-16$: $h(t) = -4.9t^2 + 9.8t$ peaks at $t = 1$.",
      "用米作单位时系数约为 $-4.9$，不是 $-16$：$h(t) = -4.9t^2 + 9.8t$ 在 $t = 1$ 时最高。",
    ),
    hardWatch: t(
      "The greatest height is the value at the peak time, not the time itself: for $h(t) = -16t^2 + 40t$ the peak is at $t = \\frac{5}{4}$, where the height is $25$.",
      "最大高度是最高点时刻的函数值，不是时刻本身：对 $h(t) = -16t^2 + 40t$，最高点在 $t = \\frac{5}{4}$，此时高度为 $25$。",
    ),
    tip: t(
      "The height function $h(t) = at^2 + bt + c$ with $a < 0$ peaks at its vertex, $t = -\\frac{b}{2a}$. Use it directly: for $h(t) = -16t^2 + 32t$, the peak is at $t = \\frac{32}{32} = 1$ second. Forgetting the factor $2$ in the denominator gives the landing time instead.",
      "高度函数 $h(t) = at^2 + bt + c$ 中 $a < 0$，在顶点 $t = -\\frac{b}{2a}$ 处达到最高。直接用公式：对 $h(t) = -16t^2 + 32t$，最高点在 $t = \\frac{32}{32} = 1$ 秒。忘了分母中的 $2$，算出的就成了落地时间。",
    ),
    hardTip: t(
      "The greatest height takes one more step: find the peak time with $t = -\\frac{b}{2a}$, then substitute it back into $h(t)$. For $h(t) = -16t^2 + 32t$, the peak time is $1$, so the height is $-16 + 32 = 16$ feet. Time is not the answer; the output is.",
      "求最大高度还要多一步：先用 $t = -\\frac{b}{2a}$ 求出到达最高点的时间，再把它代回 $h(t)$。对 $h(t) = -16t^2 + 32t$，时间是 $1$，高度为 $-16 + 32 = 16$ 英尺。答案是输出的高度，而不是时间。",
    ),
  },
  "sat-exam-elementary-cubic-functions": {
    intro: t(
      "A cube-shaped box with edge $x$ inches holds $x^3$ cubic inches, so a box of $64$ cubic inches has edge $x = 4$, because $4^3 = 64$.\n\nCheck: $4 \\times 4 \\times 4 = 64$.\n\nIn this lesson we evaluate and solve simple cubic functions, with positive and negative inputs.",
      "棱长为 $x$ 英寸的正方体盒子容积是 $x^3$ 立方英寸，所以容积为 $64$ 立方英寸的盒子棱长 $x = 4$，因为 $4^3 = 64$。\n\n检验：$4 \\times 4 \\times 4 = 64$。\n\n本课我们求简单三次函数在正负输入处的值，并解简单的三次方程。",
    ),
    watch: t("Cube roots of negative numbers are real: $x^3 = -27$ gives $x = -3$.", "负数的立方根是实数：$x^3 = -27$ 得 $x = -3$。"),
    hardWatch: t(
      "Divide out the coefficient before the cube root: $13x^3 = 104$ gives $x^3 = 8$, so $x = 2$.",
      "先除掉系数再开立方：$13x^3 = 104$ 得 $x^3 = 8$，所以 $x = 2$。",
    ),
    tip: t(
      "To evaluate a cubic, cube the input first, keeping its sign, since an odd power of a negative is negative. Then apply the coefficient and add the constant. For $g(x) = 2x^3 + 1$ at $x = -3$: $2(-27) + 1 = -53$. Mistaking the cube for a positive number gives a wrong option.",
      "求三次函数的值时，先把输入立方并保留符号，因为负数的奇次幂仍为负。再乘系数，加常数。对 $g(x) = 2x^3 + 1$，在 $x = -3$ 处：$2(-27) + 1 = -53$。把立方算成正数，就会选到错误选项。",
    ),
    hardTip: t(
      "Going backwards, undo the operations in reverse: divide by the coefficient, then take the cube root. For $3x^3 = 81$: $x^3 = 27$, so $x = 3$. A cube root has just one real value, with no $\\pm$ as there is for a square root, and it is not one third of the number.",
      "反过来求解时，按相反顺序撤销运算：先除以系数，再开立方。对 $3x^3 = 81$：$x^3 = 27$，所以 $x = 3$。立方根只有一个实数值，不像平方根那样有 $\\pm$，它也不是原数的三分之一。",
    ),
  },
  "sat-exam-higher-degree-polynomials": {
    intro: t(
      "An engineer studies $f(x) = x(x - 2)(x + 3)^2$. Setting each factor to zero gives the zeros $0$, $2$ and $-3$, and the square repeats $-3$ without adding a new zero.\n\nCheck: $f$ has degree $4$, and $1 + 1 + 2 = 4$ counts each zero with its multiplicity.\n\nIn this lesson we find and count the zeros of polynomials in factored form.",
      "工程师研究 $f(x) = x(x - 2)(x + 3)^2$。令每个因式为零得零点 $0$、$2$ 和 $-3$，平方只是重复 $-3$，没有新的零点。\n\n检验：$f$ 是 $4$ 次的，按重数计 $1 + 1 + 2 = 4$。\n\n本课我们求出并数清因式形式多项式的零点。",
    ),
    watch: t(
      "A factor such as $x^2 + 4$ has no real zeros: $x(x^2 + 4)$ has only the real zero $0$.",
      "像 $x^2 + 4$ 这样的因式没有实数零点：$x(x^2 + 4)$ 只有实数零点 $0$。",
    ),
    hardWatch: t(
      "A factor with a coefficient still gives one zero: $2x - 3$ gives $x = \\frac{3}{2}$.",
      "带系数的因式同样给出一个零点：$2x - 3$ 给出 $x = \\frac{3}{2}$。",
    ),
    tip: t(
      "Set each factor to zero to list the zeros of a factored polynomial, and include any bare $x$, which gives zero. A repeated factor gives one distinct zero however high its power is. For $x^2(x - 4)(x + 3)^3$, the distinct zeros are $0$, $4$ and $-3$, so there are three.",
      "令每个因式为零，列出因式形式多项式的零点，单独的 $x$ 也要算，它给出零点 $0$。重复因式无论幂次多高，都只算一个不同的零点。对 $x^2(x - 4)(x + 3)^3$，不同的零点是 $0$、$4$ 和 $-3$，共三个。",
    ),
    hardTip: t(
      "To add the distinct zeros, list each once, with the sign opposite to the constant in its factor, then add. For $(x + 3)^2(x - 5)(x - 1)$, the zeros are $-3$, $5$ and $1$, with sum $3$. Counting a squared factor twice, as if adding with multiplicity, leads to a wrong total.",
      "求不同零点之和时，每个零点只列一次，符号与因式中的常数相反，再相加。对 $(x + 3)^2(x - 5)(x - 1)$，零点是 $-3$、$5$ 和 $1$，和为 $3$。把平方因式算两次，按重数相加，就会得到错误的和。",
    ),
  },
  "sat-exam-graphs-of-higher-degree-polynomials": {
    intro: t(
      "The graph of a cubic crosses the $x$-axis at $-2$, $0$ and $3$, so its factors include $x + 2$, $x$ and $x - 3$.\n\nCheck: each factor is $0$ at the matching crossing point.\n\nIn this lesson we read the zeros of a polynomial from its graph and turn them into factors.",
      "一个三次函数的图象在 $-2$、$0$ 和 $3$ 处穿过 $x$ 轴，所以它的因式有 $x + 2$、$x$ 和 $x - 3$。\n\n检验：每个因式在对应的交点处都为 $0$。\n\n本课我们从图象读出多项式的零点，并把零点写成因式。",
    ),
    watch: t(
      "A zero at a negative number gives a plus sign: crossing at $-4$ means the factor $x + 4$.",
      "负数零点对应加号：在 $-4$ 处穿过意味着因式是 $x + 4$。",
    ),
    hardWatch: t(
      "A graph that touches the axis without crossing it has a repeated zero: touching at $1$ points to the factor $(x - 1)^2$.",
      "图象与 $x$ 轴相切而不穿过时，那是重根：在 $1$ 处相切说明有因式 $(x - 1)^2$。",
    ),
    tip: t(
      "A graph's $x$-intercepts are the zeros, and each zero $a$ corresponds to a factor $x - a$. So an intercept at $x = 2$ means $x - 2$ is a factor, and one at $x = -3$ means $x + 3$. The sign flips between the graph's reading and the factor; that is what wrong options exploit.",
      "图像的 $x$ 轴截距就是零点，每个零点 $a$ 对应因式 $x - a$。所以截距在 $x = 2$ 表示 $x - 2$ 是因式，在 $x = -3$ 则表示 $x + 3$ 是因式。从图上读的数和因式里的符号相反，错误选项正是利用这一点。",
    ),
    hardTip: t(
      "Find every point where the curve meets the $x$-axis, including the origin and any place it only touches and turns back. Read each $x$-value with its sign, then add. If a graph meets the axis at $-3$, $1$ and $4$, the sum of its zeros is $2$. Do not add $y$-values of turning points.",
      "找出曲线与 $x$ 轴的所有公共点，包括原点以及只相切后折回的地方。带符号读出每个 $x$ 值，再相加。若图像与轴交于 $-3$、$1$ 和 $4$，零点之和为 $2$。不要把转折点的 $y$ 值加进去。",
    ),
  },
  "sat-exam-polynomial-transformations": {
    intro: t(
      "A designer moves the curve $y = x^3$ right $2$ units and up $5$ units, which gives $y = (x - 2)^3 + 5$. The point $(0, 0)$ moves to $(2, 5)$.\n\nCheck: at $x = 2$, $(2 - 2)^3 + 5 = 5$.\n\nIn this lesson we translate the graphs of polynomial functions and evaluate the translated functions.",
      "设计师把曲线 $y = x^3$ 向右平移 $2$ 个单位、向上平移 $5$ 个单位，得 $y = (x - 2)^3 + 5$。点 $(0, 0)$ 移到 $(2, 5)$。\n\n检验：$x = 2$ 时 $(2 - 2)^3 + 5 = 5$。\n\n本课我们平移多项式函数的图象，并求平移后函数的值。",
    ),
    watch: t(
      "Shifting left uses a plus sign: $y = x^3$ moved left $3$ units is $y = (x + 3)^3$.",
      "左移用加号：$y = x^3$ 向左平移 $3$ 个单位得 $y = (x + 3)^3$。",
    ),
    hardWatch: t(
      "A stretch multiplies the outputs: $g(x) = 2f(x)$ doubles each value, so $f(1) = 4$ gives $g(1) = 8$.",
      "伸缩是把输出相乘：$g(x) = 2f(x)$ 使每个值加倍，所以 $f(1) = 4$ 时 $g(1) = 8$。",
    ),
    tip: t(
      "A shift right by $h$ replaces $x$ with $x - h$, inside the power; a shift up by $k$ adds $k$ outside. So moving $y = x^3$ right $2$ and up $6$ gives $y = (x - 2)^3 + 6$. Right means minus, not plus, and the options swap exactly that sign or put the numbers in the wrong places.",
      "向右平移 $h$ 就是把 $x$ 换成 $x - h$，写在幂的里面；向上平移 $k$ 就是在外面加 $k$。所以把 $y = x^3$ 向右移 $2$、向上移 $6$，得 $y = (x - 2)^3 + 6$。向右是减号而不是加号，选项正是在这个符号或数字位置上做文章。",
    ),
    hardTip: t(
      "With a function defined by shifts, evaluate from the inside out: compute the new input, look up $f$ there, then apply the outside change. If $f(5) = 2$ and $g(x) = f(x + 1) - 4$, then $g(4) = f(5) - 4 = -2$. Do not add the shift to the output or use the original input.",
      "函数由平移定义时，从里到外求值：先算新的输入，查出 $f$ 在那里的值，再做外面的变化。若 $f(5) = 2$ 且 $g(x) = f(x + 1) - 4$，则 $g(4) = f(5) - 4 = -2$。不要把内部的平移量加到输出上，也不要直接用原来的输入。",
    ),
  },
  "sat-exam-further-polynomial-transformations": {
    intro: t(
      "A sound wave $f$ is zero at $x = 3$. The delayed and amplified wave $g(x) = 4f(x - 2)$ is zero where $x - 2 = 3$, at $x = 5$.\n\nCheck: $g(5) = 4f(3) = 4 \\times 0 = 0$.\n\nIn this lesson we track how zeros and extreme values move under shifts and stretches.",
      "声波 $f$ 在 $x = 3$ 处为零。延迟并放大后的声波 $g(x) = 4f(x - 2)$ 在 $x - 2 = 3$，即 $x = 5$ 处为零。\n\n检验：$g(5) = 4f(3) = 4 \\times 0 = 0$。\n\n本课我们追踪零点和最值在平移和伸缩下如何变化。",
    ),
    watch: t(
      "A shift up does not keep the zeros: $f(x) + 1$ is $1$, not $0$, where $f$ is zero.",
      "上移不会保留零点：在 $f$ 为零的地方，$f(x) + 1$ 等于 $1$，不是 $0$。",
    ),
    hardWatch: t(
      "A negative stretch turns a maximum into a minimum: if $f$ has maximum $5$, then $-2f(x)$ has minimum $-10$.",
      "负的伸缩会把最大值变成最小值：若 $f$ 的最大值是 $5$，则 $-2f(x)$ 的最小值是 $-10$。",
    ),
    tip: t(
      "To locate a zero of a transformed function, set the inside expression equal to the known zero of $f$ and solve. If $f(2) = 0$ and $g(x) = 5f(x + 3)$, then $x + 3 = 2$, so $x = -1$. A multiplier outside stretches the outputs, and a zero stays zero, so it does not matter.",
      "求变换后函数的零点，令括号内的表达式等于 $f$ 的已知零点，再解方程。若 $f(2) = 0$ 且 $g(x) = 5f(x + 3)$，则 $x + 3 = 2$，所以 $x = -1$。外面的倍数只拉伸输出，零乘任何数仍为零，所以不影响零点。",
    ),
    hardTip: t(
      "A maximum is an output, so only changes outside the function affect it. Horizontal shifts move where it happens, not its size. Multiply the maximum by a positive factor, then add the vertical shift: if $f$ peaks at $6$, then $2f(x - 9) + 3$ peaks at $15$. A negative factor would turn it into a minimum.",
      "最大值是输出，所以只有函数外面的变化才影响它。水平平移只改变它出现的位置，不改变大小。把最大值乘以正的倍数，再加上竖直平移：若 $f$ 最大为 $6$，则 $2f(x - 9) + 3$ 最大为 $15$。倍数为负时，它会变成最小值。",
    ),
  },
  "sat-exam-using-the-factor-theorem-to-reason-about-polynomials": {
    intro: t(
      "A programmer checks that $p(3) = 0$ for $p(x) = x^2 - 5x + 6$. By the factor theorem $x - 3$ is a factor, and indeed $p(x) = (x - 3)(x - 2)$.\n\nCheck: $p(3) = 9 - 15 + 6 = 0$.\n\nIn this lesson we connect zeros to factors and use a known factor to find a missing coefficient.",
      "程序员验证了 $p(x) = x^2 - 5x + 6$ 满足 $p(3) = 0$。由因式定理，$x - 3$ 是因式，确实 $p(x) = (x - 3)(x - 2)$。\n\n检验：$p(3) = 9 - 15 + 6 = 0$。\n\n本课我们把零点和因式联系起来，并用已知因式求缺少的系数。",
    ),
    watch: t(
      "The factor theorem also works for fractional zeros: $p(\\frac{1}{2}) = 0$ means $2x - 1$ is a factor.",
      "因式定理对分数零点同样适用：$p(\\frac{1}{2}) = 0$ 说明 $2x - 1$ 是因式。",
    ),
    hardWatch: t(
      "A known factor fixes a coefficient in any position: if $x - 2$ is a factor of $x^2 + kx + 6$, then $4 + 2k + 6 = 0$, so $k = -5$.",
      "已知因式可以确定任何位置的系数：若 $x - 2$ 是 $x^2 + kx + 6$ 的因式，则 $4 + 2k + 6 = 0$，所以 $k = -5$。",
    ),
    tip: t(
      "The factor theorem says $p(a) = 0$ exactly when $x - a$ is a factor of $p(x)$. So a zero at $x = 6$ gives the factor $x - 6$, and a zero at $x = -1$ gives $x + 1$. The option with the opposite sign is the trap, so subtract the zero from $x$.",
      "因式定理指出：$p(a) = 0$ 当且仅当 $x - a$ 是 $p(x)$ 的因式。所以零点 $x = 6$ 对应因式 $x - 6$，零点 $x = -1$ 对应 $x + 1$。符号相反的选项是陷阱，要用 $x$ 减去零点。",
    ),
    hardTip: t(
      "If $x - a$ is a factor, the polynomial is zero at $x = a$. Substitute $a$ for every $x$, add the numbers, and set the result equal to zero to find the unknown constant. For $x - 1$ and $x^3 + 2x + k$: $1 + 2 + k = 0$, so $k = -3$. Do not substitute the opposite number.",
      "若 $x - a$ 是因式，则多项式在 $x = a$ 处为零。把所有 $x$ 换成 $a$，算出数值，令结果为零，就能求出未知常数。对 $x - 1$ 和 $x^3 + 2x + k$：$1 + 2 + k = 0$，所以 $k = -3$。不要代入相反数。",
    ),
  },
  "sat-exam-exponential-functions": {
    intro: t(
      "A video's views triple every day from $5$: after $3$ days the count is $f(3) = 5(3)^3 = 5 \\times 27 = 135$.\n\nCheck: day by day the views are $5, 15, 45, 135$.\n\nIn this lesson we evaluate exponential functions and find the exponent that gives a value.",
      "某视频的播放量从 $5$ 开始每天变成三倍：$3$ 天后为 $f(3) = 5(3)^3 = 5 \\times 27 = 135$。\n\n检验：逐日的播放量为 $5, 15, 45, 135$。\n\n本课我们求指数函数的值，并找出给出某个值的指数。",
    ),
    watch: t(
      "A negative exponent gives a fraction, not a negative number: for $f(x) = 8(2)^x$, $f(-1) = 8 \\times \\frac{1}{2} = 4$.",
      "负指数给出的是分数，不是负数：对 $f(x) = 8(2)^x$，$f(-1) = 8 \\times \\frac{1}{2} = 4$。",
    ),
    hardWatch: t(
      "Divide by the coefficient before matching powers: $10(2)^k = 320$ gives $2^k = 32$, so $k = 5$, not $\\log_2 320$.",
      "先除以系数再比较幂：由 $10(2)^k = 320$ 得 $2^k = 32$，所以 $k = 5$，而不是 $\\log_2 320$。",
    ),
    tip: t(
      "In $f(x) = a(b)^x$, compute the power first, then multiply by $a$. For $f(x) = 5(3)^x$: $f(2) = 5 \\cdot 9 = 45$. Multiplying $a$ and $b$ first, which would give $15^2$, is the mistake to avoid; the exponent applies only to the base, not to the coefficient.",
      "在 $f(x) = a(b)^x$ 中，先算幂，再乘 $a$。对 $f(x) = 5(3)^x$：$f(2) = 5 \\cdot 9 = 45$。先把 $a$ 和 $b$ 相乘、算成 $15^2$ 是要避免的错误；指数只作用于底数，不作用于系数。",
    ),
    hardTip: t(
      "To find the input from an output, undo the coefficient by dividing, then ask which power of the base gives the result. For $f(x) = 5(3)^x$ and $f(k) = 135$: $3^k = 27$, so $k = 3$. Dividing the output by the base repeatedly and counting the steps gives the same answer.",
      "由输出求输入时，先除以系数，再问底数的几次幂等于结果。对 $f(x) = 5(3)^x$ 且 $f(k) = 135$：$3^k = 27$，所以 $k = 3$。也可以不断除以底数并数一数步数，结果相同。",
    ),
  },
  "sat-exam-maxima-and-minima-of-exponential-functions": {
    intro: t(
      "A savings balance $f(x) = 100(2)^x$ grows over $0 \\le x \\le 3$, so its greatest value is at the end: $f(3) = 800$.\n\nCheck: $f(0) = 100$, $f(1) = 200$, $f(2) = 400$, $f(3) = 800$, rising each time.\n\nIn this lesson we find the greatest and least values of exponential functions on an interval.",
      "存款余额 $f(x) = 100(2)^x$ 在 $0 \\le x \\le 3$ 上递增，所以最大值在终点：$f(3) = 800$。\n\n检验：$f(0) = 100$，$f(1) = 200$，$f(2) = 400$，$f(3) = 800$，逐次上升。\n\n本课我们求指数函数在区间上的最大值和最小值。",
    ),
    watch: t(
      "On an interval that starts below zero, the left end is a negative input: for $f(x) = 4(2)^x$ on $-2 \\le x \\le 1$, the least value is $f(-2) = 1$.",
      "区间从负数开始时，左端点是负的输入：对 $f(x) = 4(2)^x$，$-2 \\le x \\le 1$ 上的最小值是 $f(-2) = 1$。",
    ),
    hardWatch: t(
      "A base between $0$ and $1$ written as a decimal still decreases: $f(x) = 50(0.2)^x$ is largest at the left end of any interval.",
      "写成小数的、介于 $0$ 和 $1$ 之间的底数照样递减：$f(x) = 50(0.2)^x$ 在任何区间的左端点处最大。",
    ),
    tip: t(
      "An exponential with base above $1$ and a positive coefficient always increases, so on an interval its greatest value is at the right endpoint. For $f(x) = 2(3)^x$ on $0 \\le x \\le 3$, that is $f(3) = 54$. There is no turning point inside, so evaluate only the endpoint.",
      "底数大于 $1$、系数为正的指数函数始终递增，所以在区间上，最大值出现在右端点。对 $f(x) = 2(3)^x$，$0 \\le x \\le 3$，最大值是 $f(3) = 54$。区间内部没有转折点，只需计算端点。",
    ),
    hardTip: t(
      "A base between $0$ and $1$ makes a positive exponential decrease, so the roles switch: the least value is at the right endpoint and the greatest at the left. For $81\\left(\\frac{1}{3}\\right)^x$ on $0 \\le x \\le 2$, the least value is $9$. Check the base before choosing the endpoint.",
      "底数在 $0$ 和 $1$ 之间时，系数为正的指数函数递减，情况就反过来了：最小值在右端点，最大值在左端点。对 $81\\left(\\frac{1}{3}\\right)^x$，$0 \\le x \\le 2$，最小值是 $9$。选端点之前先看底数。",
    ),
  },
  "sat-exam-exponential-functions-containing-unknown-parameters": {
    intro: t(
      "A lab knows a sample follows $f(x) = a(3)^x$ and measures $f(1) = 21$, so $3a = 21$ and $a = 7$.\n\nCheck: $f(1) = 7 \\times 3 = 21$.\n\nIn this lesson we find the coefficient or the base of an exponential function from its values.",
      "实验室知道样品满足 $f(x) = a(3)^x$，并测得 $f(1) = 21$，所以 $3a = 21$，$a = 7$。\n\n检验：$f(1) = 7 \\times 3 = 21$。\n\n本课我们由函数值求指数函数的系数或底数。",
    ),
    watch: t(
      "A value at a negative input also fixes the coefficient: if $f(x) = a(2)^x$ and $f(-1) = 6$, then $\\frac{a}{2} = 6$ and $a = 12$.",
      "负输入处的值同样能确定系数：若 $f(x) = a(2)^x$ 且 $f(-1) = 6$，则 $\\frac{a}{2} = 6$，$a = 12$。",
    ),
    hardWatch: t(
      "When the values are three steps apart, take a cube root: $f(0) = 2$ and $f(3) = 54$ give $b^3 = 27$, so $b = 3$.",
      "两个值相隔三步时要开立方：$f(0) = 2$，$f(3) = 54$ 得 $b^3 = 27$，所以 $b = 3$。",
    ),
    tip: t(
      "A known input and output give an equation for the coefficient. Substitute them into $f(x) = a(b)^x$, compute the power, and divide. If $f(x) = a(3)^x$ and $f(2) = 18$, then $9a = 18$, so $a = 2$. Do not assume the output at $x = 0$ when another input is given.",
      "已知一组输入和输出，就得到关于系数的方程。把它们代入 $f(x) = a(b)^x$，算出幂再相除。若 $f(x) = a(3)^x$ 且 $f(2) = 18$，则 $9a = 18$，所以 $a = 2$。给的不是 $x = 0$ 时，不要把它当作初始值。",
    ),
    hardTip: t(
      "With both parameters unknown, use $f(0)$ first: since $b^0 = 1$, it equals $a$. Then substitute the second point, divide by $a$, and take the root, keeping the positive value. If $f(0) = 3$ and $f(2) = 75$, then $3b^2 = 75$, so $b = 5$. Forgetting the final root leaves $b^2$.",
      "两个参数都未知时，先用 $f(0)$：因为 $b^0 = 1$，它就等于 $a$。再代入第二个点，除以 $a$，开方并取正值。若 $f(0) = 3$ 且 $f(2) = 75$，则 $3b^2 = 75$，所以 $b = 5$。忘了最后开方就只求到了 $b^2$。",
    ),
  },
  "sat-exam-constructing-exponential-functions-from-descriptions": {
    intro: t(
      "A rumor reaches $4$ people and each round of retelling doubles that number, so after $x$ rounds $f(x) = 4(2)^x$ people have heard it.\n\nCheck: $f(1) = 8$ and $f(2) = 16$, doubling each round.\n\nIn this lesson we write exponential functions from descriptions, including factors applied once every few units of time.",
      "一个传言传到 $4$ 人，每轮转述人数翻倍，所以 $x$ 轮后听到的人数为 $f(x) = 4(2)^x$。\n\n检验：$f(1) = 8$，$f(2) = 16$，每轮翻倍。\n\n本课我们根据描述写出指数函数，包括每隔几个时间单位才乘一次的情况。",
    ),
    watch: t(
      "A quantity that is halved each step has base $\\frac{1}{2}$: starting at $80$, it is $f(x) = 80\\left(\\frac{1}{2}\\right)^x$.",
      "每一步减半的量底数为 $\\frac{1}{2}$：从 $80$ 开始，它是 $f(x) = 80\\left(\\frac{1}{2}\\right)^x$。",
    ),
    hardWatch: t(
      "A factor applied several times per unit goes in the exponent as a product: tripling every half hour gives $f(t) = a(3)^{2t}$ for $t$ in hours.",
      "每个单位内乘多次时，指数是乘积：每半小时变为三倍，以小时计 $t$ 时得 $f(t) = a(3)^{2t}$。",
    ),
    tip: t(
      "A starting amount that is multiplied by a fixed number each step has the form $f(x) = (\\text{start})(\\text{factor})^x$. Starting at $5$ and tripling each step gives $f(x) = 5(3)^x$. The start goes in front and the factor is the base; options that swap them or use addition describe something else.",
      "初始量每步乘一个固定的数，形式就是 $f(x) = (\\text{start})(\\text{factor})^x$，其中 start 是初始量，factor 是倍数。从 $5$ 开始、每步变成三倍，就是 $f(x) = 5(3)^x$。初始量在前，倍数作底数；调换两者或写成加法的选项描述的是别的情形。",
    ),
    hardTip: t(
      "When the multiplying happens once every several time units, the exponent counts multiplications, not time units. For tripling every $4$ days, the exponent after $t$ days is $\\frac{t}{4}$: $f(t) = 5(3)^{t/4}$. Check it: at $t = 4$ exactly one tripling occurred. Writing $4t$ is the opposite mistake.",
      "如果每隔几个时间单位才乘一次，指数要数相乘的次数，而不是时间单位数。每 $4$ 天变成三倍时，$t$ 天后的指数是 $\\frac{t}{4}$：$f(t) = 5(3)^{t/4}$。检验：$t = 4$ 时恰好变了一次。写成 $4t$ 就正好弄反了。",
    ),
  },
  "sat-exam-exponential-functions-expressed-in-equivalent-forms": {
    intro: t(
      "A bank writes growth as $f(x) = 3(2)^{2x}$ and a report as $f(x) = 3(4)^x$; they agree because $2^{2x} = (2^2)^x = 4^x$.\n\nCheck: at $x = 1$ both give $12$.\n\nIn this lesson we rewrite exponential functions with the power laws.",
      "银行把增长写成 $f(x) = 3(2)^{2x}$，报告写成 $f(x) = 3(4)^x$；二者一致，因为 $2^{2x} = (2^2)^x = 4^x$。\n\n检验：$x = 1$ 时两者都等于 $12$。\n\n本课我们用幂的法则改写指数函数。",
    ),
    watch: t(
      "A fraction in the exponent gives a root: $9^{x/2} = (9^{1/2})^x = 3^x$.",
      "指数中的分数给出方根：$9^{x/2} = (9^{1/2})^x = 3^x$。",
    ),
    hardWatch: t(
      "A subtracted constant in the exponent divides the coefficient: $6(2)^{x - 1} = 3(2)^x$.",
      "指数中减去的常数会除到系数上：$6(2)^{x - 1} = 3(2)^x$。",
    ),
    tip: t(
      "A number times $x$ in the exponent can be moved into the base with the power law, $b^{nx} = (b^{n})^x$. So $5(3)^{2x} = 5(9)^x$. The coefficient stays out of it. Options that multiply the base by the exponent's number, or that change the coefficient, are not equivalent.",
      "指数上 $x$ 的系数可以用幂的乘方法则移到底数上：$b^{nx} = (b^{n})^x$。所以 $5(3)^{2x} = 5(9)^x$，系数不受影响。把底数与指数的系数相乘，或者改变系数的选项，都不等价。",
    ),
    hardTip: t(
      "A number added in the exponent splits off as a factor, since $b^{x + n} = b^x \\cdot b^n$. Compute $b^n$ and multiply it by the coefficient. So $5(3)^{x + 2} = 5 \\cdot 9 \\cdot 3^x = 45(3)^x$. Compare the two rules: added numbers become a factor in front, multiplied numbers change the base.",
      "指数上加的数可以拆成一个因数，因为 $b^{x + n} = b^x \\cdot b^n$。算出 $b^n$，再乘系数。所以 $5(3)^{x + 2} = 5 \\cdot 9 \\cdot 3^x = 45(3)^x$。对比两条法则：指数上加的数变成前面的因数，乘的数则改变底数。",
    ),
  },
  "sat-exam-constructing-exponential-growth-models": {
    intro: t(
      "A city of $10{,}000$ grows $3\\%$ a year, so it keeps $100\\%$ and adds $3\\%$: $P(t) = 10000(1.03)^t$.\n\nCheck: after one year $3\\%$ of $10{,}000$ is $300$, and $10000 \\times 1.03 = 10300$.\n\nIn this lesson we build growth models from a percent rate and use them for compound interest.",
      "一座 $10{,}000$ 人的城市每年增长 $3\\%$，即保留 $100\\%$ 再加 $3\\%$：$P(t) = 10000(1.03)^t$。\n\n检验：一年后 $10{,}000$ 的 $3\\%$ 是 $300$，而 $10000 \\times 1.03 = 10300$。\n\n本课我们由百分增长率建立增长模型，并用于复利。",
    ),
    watch: t(
      "A rate above $100\\%$ still adds to the whole: growing $150\\%$ a year multiplies by $2.5$, not $1.5$.",
      "增长率超过 $100\\%$ 时同样要加上原有的全部：每年增长 $150\\%$ 是乘以 $2.5$，不是 $1.5$。",
    ),
    hardWatch: t(
      "Interest compounded more often than yearly uses the rate per period: $4\\%$ a year compounded twice a year is $(1.02)^{2t}$.",
      "一年复利多次时，用每期的利率：年利率 $4\\%$、每年复利两次，是 $(1.02)^{2t}$。",
    ),
    tip: t(
      "Growing by $r$ percent keeps the whole amount and adds that share, so the yearly factor is $1 + \\frac{r}{100}$. A value of $300$ growing $7\\%$ yearly is $300(1.07)^t$. Using $0.07$ alone as the base would shrink the amount, and multiplying by $t$ describes linear growth instead.",
      "增长 $r$ 个百分点，就是保留全部原有量再加上这一部分，所以每年的倍数是 $1 + \\frac{r}{100}$。$300$ 每年增长 $7\\%$，就是 $300(1.07)^t$。单用 $0.07$ 作底数会让数量变小，乘以 $t$ 描述的则是线性增长。",
    ),
    hardTip: t(
      "To compute a compounded balance, write the model and apply the factor once per period, so the interest also earns interest. For $200$ dollars at $3\\%$ for $2$ years: $200(1.03)^2 = 212.18$, about $212$ dollars. Simple interest would give $212$ only by rounding; with longer periods the gap widens, so compound step by step.",
      "计算复利余额时，写出模型，每期乘一次倍数，这样利息也会生息。$200$ 美元、年利率 $3\\%$、存 $2$ 年：$200(1.03)^2 = 212.18$，约 $212$ 美元。期限越长，与单利的差距越大，所以要逐期按复利计算，最后再四舍五入。",
    ),
  },
  "sat-exam-constructing-exponential-decay-models": {
    intro: t(
      "A phone worth $\\$900$ loses $20\\%$ of its value each year, so $80\\%$ remains: $V(t) = 900(0.8)^t$.\n\nCheck: after one year it loses $180$ and is worth $720$, which is $900 \\times 0.8$.\n\nIn this lesson we build decay models from a percent loss and from a half-life.",
      "一部价值 $\\$900$ 的手机每年贬值 $20\\%$，剩下 $80\\%$：$V(t) = 900(0.8)^t$。\n\n检验：一年后贬值 $180$，剩 $720$，正是 $900 \\times 0.8$。\n\n本课我们由百分比减少量和半衰期建立衰减模型。",
    ),
    watch: t(
      "A loss of a few percent leaves a factor just below $1$: losing $3\\%$ a year is $(0.97)^t$, not $(0.3)^t$ or $(0.03)^t$.",
      "减少几个百分点时，倍数略小于 $1$：每年减少 $3\\%$ 是 $(0.97)^t$，不是 $(0.3)^t$ 或 $(0.03)^t$。",
    ),
    hardWatch: t(
      "A time that is not a whole number of half-lives still counts in the exponent: after $15$ days with a $10$-day half-life, $\\left(\\frac{1}{2}\\right)^{1.5}$ of the sample remains.",
      "时间不是半衰期的整数倍时同样放进指数：半衰期 $10$ 天，$15$ 天后剩下样品的 $\\left(\\frac{1}{2}\\right)^{1.5}$。",
    ),
    tip: t(
      "Losing $r$ percent leaves $100 - r$ percent, and that remaining share is the base: a loss of $20\\%$ means the factor $0.8$. An item worth $900$ then follows $900(0.8)^t$. The usual wrong base is the lost share itself, $0.2$, or $1.2$, which would describe growth.",
      "减少 $r$ 个百分点，就剩下 $100 - r$ 个百分点，这个剩余比例就是底数：减少 $20\\%$ 意味着倍数是 $0.8$。价值 $900$ 的物品就遵循 $900(0.8)^t$。常见的错误底数是减少的比例 $0.2$，或者表示增长的 $1.2$。",
    ),
    hardTip: t(
      "A half-life is the time for an amount to halve. Divide the elapsed time by the half-life to count halvings, then multiply by $\\frac{1}{2}$ that many times. For $640$ grams with half-life $3$ hours, after $12$ hours there are $4$ halvings, leaving $40$ grams. Dividing the amount by the count is wrong.",
      "半衰期是数量减半所用的时间。用经过的时间除以半衰期，得到减半的次数，再乘上相应次数的 $\\frac{1}{2}$。$640$ 克、半衰期 $3$ 小时，$12$ 小时后减半 $4$ 次，剩下 $40$ 克。把数量直接除以次数是错的。",
    ),
  },
  "sat-exam-determining-unknown-parameters-in-exponential-models": {
    intro: t(
      "A biologist knows a colony follows $N(t) = a(2)^t$ and counts $600$ cells after $1$ hour, so $2a = 600$ and the colony started with $a = 300$.\n\nCheck: $N(1) = 300 \\times 2 = 600$.\n\nIn this lesson we find the starting amount or the growth factor of a model from its values.",
      "生物学家知道某菌落满足 $N(t) = a(2)^t$，$1$ 小时后数得 $600$ 个细胞，所以 $2a = 600$，开始时有 $a = 300$ 个。\n\n检验：$N(1) = 300 \\times 2 = 600$。\n\n本课我们由模型的值求起始量或增长倍数。",
    ),
    watch: t(
      "A decay model works the same way with a factor below $1$: $N(t) = a(0.5)^t$ with $N(2) = 25$ gives $0.25a = 25$, so $a = 100$.",
      "倍数小于 $1$ 的衰减模型做法相同：$N(t) = a(0.5)^t$ 且 $N(2) = 25$，得 $0.25a = 25$，所以 $a = 100$。",
    ),
    hardWatch: t(
      "When the two known values are both after the start, divide them: $N(1) = 30$ and $N(3) = 270$ give $b^2 = 9$, so $b = 3$.",
      "两个已知值都在开始之后时，把它们相除：$N(1) = 30$，$N(3) = 270$ 得 $b^2 = 9$，所以 $b = 3$。",
    ),
    tip: t(
      "The coefficient $a$ in $N(t) = a(b)^t$ is the starting amount. Given a later count, substitute the time and the count, then divide by the power. If $N(t) = a(3)^t$ and there are $270$ after $2$ hours, then $9a = 270$, so it began with $30$. Do not divide by the time itself.",
      "$N(t) = a(b)^t$ 中的系数 $a$ 就是初始量。已知后来的数量时，代入时间和数量，再除以幂。若 $N(t) = a(3)^t$ 且 $2$ 小时后有 $270$，则 $9a = 270$，初始量是 $30$。不要直接除以时间。",
    ),
    hardTip: t(
      "To find the growth factor from two amounts, divide the final amount by the start, which gives $b$ raised to the elapsed time, then take that root. A rise from $50$ to $450$ in $2$ hours gives $b^2 = 9$, so $b = 3$. Reporting the ratio without taking the root is the trap.",
      "由两个数量求增长倍数时，用末量除以初量，得到 $b$ 的“经过时间”次幂，再开相应次方。$2$ 小时内从 $50$ 增到 $450$，得 $b^2 = 9$，所以 $b = 3$。只算出比值而不开方是个陷阱。",
    ),
  },
  "sat-exam-interpreting-exponential-models": {
    intro: t(
      "An app's users follow $U(t) = 500(1.1)^t$ months after launch: $500$ is the number at launch, and $1.1$ means $10\\%$ growth each month.\n\nCheck: $U(0) = 500 \\times 1 = 500$ and $U(1) = 550$, which is $10\\%$ more.\n\nIn this lesson we interpret the coefficient and the factor of an exponential model.",
      "某应用上线 $t$ 个月后的用户数为 $U(t) = 500(1.1)^t$：$500$ 是上线时的人数，$1.1$ 表示每月增长 $10\\%$。\n\n检验：$U(0) = 500 \\times 1 = 500$，$U(1) = 550$，多了 $10\\%$。\n\n本课我们解释指数模型的系数和倍数。",
    ),
    watch: t(
      "A factor below $1$ means a decrease: $V(t) = 200(0.85)^t$ loses $15\\%$ each year.",
      "倍数小于 $1$ 表示减少：$V(t) = 200(0.85)^t$ 每年减少 $15\\%$。",
    ),
    hardWatch: t(
      "A fraction in the exponent changes the period: in $M(t) = 40(2)^{t/3}$ the amount doubles every $3$ years, not every year.",
      "指数中的分数会改变周期：在 $M(t) = 40(2)^{t/3}$ 中，数量每 $3$ 年翻倍，而不是每年。",
    ),
    tip: t(
      "In $M(t) = a(b)^t$, the coefficient $a$ is the value at $t = 0$, because any base to the power zero is $1$. So in a model of visitors $150(1.1)^t$, the $150$ is the visitor count at the start. It is not the amount of yearly growth and not a later value.",
      "在 $M(t) = a(b)^t$ 中，系数 $a$ 是 $t = 0$ 时的值，因为任何底数的零次幂都是 $1$。所以在访客模型 $150(1.1)^t$ 中，$150$ 是起始时的访客数。它既不是每年的增长量，也不是后来的某个值。",
    ),
    hardTip: t(
      "The base tells the rate of change: $1 + r$ means growth of $r$ as a percent per period, and $1 - r$ means decline. A base of $1.1$ means a $10\\%$ increase each year, relative to the current amount. It is not a fixed count added each year, nor a $110\\%$ increase, which would be a base of $2.1$.",
      "底数说明变化率：$1 + r$ 表示每期增长百分比 $r$，$1 - r$ 表示下降。底数 $1.1$ 表示相对当前数量每年增加 $10\\%$。它不是每年增加固定的数量，也不是增加 $110\\%$，后者的底数应为 $2.1$。",
    ),
  },
  "sat-exam-absolute-value-equations": {
    intro: t(
      "A thermostat allows $3$ degrees either way from $20$, so the limits solve $|x - 20| = 3$: $x = 17$ or $x = 23$.\n\nCheck: $|17 - 20| = 3$ and $|23 - 20| = 3$.\n\nIn this lesson we solve absolute value equations by splitting them into two cases.",
      "恒温器允许偏离 $20$ 度上下 $3$ 度，所以界限满足 $|x - 20| = 3$：$x = 17$ 或 $x = 23$。\n\n检验：$|17 - 20| = 3$，$|23 - 20| = 3$。\n\n本课我们把绝对值方程分成两种情况来解。",
    ),
    watch: t(
      "An absolute value can never be negative: $|x - 4| = -2$ has no solution at all.",
      "绝对值不可能为负：$|x - 4| = -2$ 根本没有解。",
    ),
    hardWatch: t(
      "A coefficient inside the bars divides both cases: $|2x - 6| = 4$ gives $2x = 10$ or $2x = 2$, so $x = 5$ or $x = 1$.",
      "绝对值内的系数要除到两种情况中：$|2x - 6| = 4$ 得 $2x = 10$ 或 $2x = 2$，所以 $x = 5$ 或 $x = 1$。",
    ),
    tip: t(
      "The equation $|A| = c$ with $c > 0$ splits in two: $A = c$ or $A = -c$, since both are at distance $c$ from zero. For $|x + 1| = 6$: $x = 5$ or $x = -7$. Geometrically, these are the points $6$ away from $-1$. Keep both solutions; the wrong options lose one or flip signs.",
      "当 $c > 0$ 时，方程 $|A| = c$ 分成两种情形：$A = c$ 或 $A = -c$，因为两者到零的距离都是 $c$。对 $|x + 1| = 6$：$x = 5$ 或 $x = -7$。从几何上看，它们是到 $-1$ 距离为 $6$ 的点。两个解都要保留，错误选项要么漏解，要么符号有误。",
    ),
    hardTip: t(
      "First isolate the absolute value by undoing what surrounds it: subtract the constant, then divide by the coefficient. Then split. The solutions of $|x - m| = d$ are $m \\pm d$, so they add to $2m$. For $2|x - 4| + 3 = 9$: $|x - 4| = 3$, giving a sum of $8$.",
      "先把绝对值孤立出来，撤销外面的运算：减去常数，再除以系数。然后再分情况。$|x - m| = d$ 的解是 $m \\pm d$，所以两解之和是 $2m$。对 $2|x - 4| + 3 = 9$：$|x - 4| = 3$，两解之和为 $8$。",
    ),
  },
  "sat-exam-rational-equations": {
    intro: t(
      "A recipe makes $12$ cookies per batch, and $\\frac{48}{m} = 12$ asks how many batches give $48$: $m = 4$.\n\nCheck: $\\frac{48}{4} = 12$.\n\nIn this lesson we solve rational equations by clearing denominators and cross-multiplying.",
      "一份配方每批做 $12$ 块饼干，$\\frac{48}{m} = 12$ 问几批能做 $48$ 块：$m = 4$。\n\n检验：$\\frac{48}{4} = 12$。\n\n本课我们通过去分母和交叉相乘解分式方程。",
    ),
    watch: t(
      "A solution that makes a denominator zero must be thrown out: $\\frac{x}{x - 2} = \\frac{2}{x - 2}$ leads to $x = 2$, which is not allowed, so there is no solution.",
      "使分母为零的解必须舍去：$\\frac{x}{x - 2} = \\frac{2}{x - 2}$ 得到 $x = 2$，这是不允许的，所以无解。",
    ),
    hardWatch: t(
      "Cross-multiplying multiplies whole numerators and denominators: $\\frac{3}{x + 1} = \\frac{2}{x}$ gives $3x = 2(x + 1)$, so $x = 2$.",
      "交叉相乘要用整个分子和分母：$\\frac{3}{x + 1} = \\frac{2}{x}$ 得 $3x = 2(x + 1)$，所以 $x = 2$。",
    ),
    tip: t(
      "When the variable is in a denominator, multiply both sides by it to bring it up, then divide. For $\\frac{12}{y} = 3$: $12 = 3y$, so $y = 4$. Multiplying the number by the value on the right instead, which would give $36$, is the common mistake. Check by substituting.",
      "变量在分母时，两边同乘这个变量把它移上来，再做除法。对 $\\frac{12}{y} = 3$：$12 = 3y$，所以 $y = 4$。把两个数相乘得到 $36$ 是常见错误。可以代回去检验。",
    ),
    hardTip: t(
      "For one fraction equal to another, cross-multiply: $\\frac{a}{b} = \\frac{c}{d}$ means $ad = bc$. Treat the binomial in the denominator as one quantity, in parentheses. For $\\frac{3}{x + 2} = \\frac{9}{15}$: $45 = 9(x + 2)$, so $x + 2 = 5$ and $x = 3$. Remember the last step of subtracting.",
      "两个分数相等时，交叉相乘：$\\frac{a}{b} = \\frac{c}{d}$ 意味着 $ad = bc$。把分母中的二项式作为一个整体，加上括号。对 $\\frac{3}{x + 2} = \\frac{9}{15}$：$45 = 9(x + 2)$，所以 $x + 2 = 5$，$x = 3$。别忘了最后那一步减法。",
    ),
  },
  "sat-exam-radical-equations": {
    intro: t(
      "A pendulum formula leads to $\\sqrt{x - 3} = 5$; squaring gives $x - 3 = 25$, so $x = 28$.\n\nCheck: $\\sqrt{28 - 3} = \\sqrt{25} = 5$.\n\nIn this lesson we solve equations with one square root by isolating it and squaring.",
      "一个单摆公式化为 $\\sqrt{x - 3} = 5$；平方得 $x - 3 = 25$，所以 $x = 28$。\n\n检验：$\\sqrt{28 - 3} = \\sqrt{25} = 5$。\n\n本课我们通过单独放好根式再平方来解只含一个平方根的方程。",
    ),
    watch: t(
      "Squaring can create a false solution: $\\sqrt{x} = -3$ squares to $x = 9$, but $\\sqrt{9} = 3$, so there is no solution.",
      "平方可能产生增根：$\\sqrt{x} = -3$ 平方得 $x = 9$，但 $\\sqrt{9} = 3$，所以无解。",
    ),
    hardWatch: t(
      "When $x$ also appears outside the root, squaring gives a quadratic: $\\sqrt{x + 6} = x$ gives $x^2 - x - 6 = 0$, and only $x = 3$ checks.",
      "$x$ 也出现在根号外时，平方得到二次方程：$\\sqrt{x + 6} = x$ 得 $x^2 - x - 6 = 0$，只有 $x = 3$ 经检验成立。",
    ),
    tip: t(
      "Squaring undoes a square root. Square both sides, including the number on the right, then solve the linear equation. For $\\sqrt{x + 3} = 5$: $x + 3 = 25$, so $x = 22$. Forgetting to square the right side is the main trap; substitute back to confirm the root checks.",
      "平方可以消去平方根。两边同时平方，包括右边的数，再解一次方程。对 $\\sqrt{x + 3} = 5$：$x + 3 = 25$，所以 $x = 22$。主要的陷阱是忘了给右边平方；可以代回去确认根号成立。",
    ),
    hardTip: t(
      "Isolate the radical before squaring: undo the added constant, then the coefficient. For $3\\sqrt{x - 2} + 4 = 19$: $3\\sqrt{x - 2} = 15$, so $\\sqrt{x - 2} = 5$ and $x = 27$. Squaring too early creates a messy cross term and is the source of the wrong answers.",
      "平方之前先把根式孤立出来：先撤销加上的常数，再撤销系数。对 $3\\sqrt{x - 2} + 4 = 19$：$3\\sqrt{x - 2} = 15$，所以 $\\sqrt{x - 2} = 5$，$x = 27$。过早平方会产生复杂的交叉项，错误答案也由此而来。",
    ),
  },
  "sat-exam-equations-containing-multiple-radicals": {
    intro: t(
      "Two plans cost $\\sqrt{3x - 2}$ and $\\sqrt{2x + 3}$; they match when $3x - 2 = 2x + 3$, at $x = 5$.\n\nCheck: both roots are $\\sqrt{13}$ at $x = 5$.\n\nIn this lesson we solve equations with two square roots, squaring once or twice.",
      "两种方案的费用是 $\\sqrt{3x - 2}$ 和 $\\sqrt{2x + 3}$；当 $3x - 2 = 2x + 3$，即 $x = 5$ 时相等。\n\n检验：$x = 5$ 时两个根都是 $\\sqrt{13}$。\n\n本课我们解含两个平方根的方程，平方一次或两次。",
    ),
    watch: t(
      "Equal radicands are not enough if they are negative: $\\sqrt{x - 5} = \\sqrt{2x - 3}$ gives $x = -2$, where both radicands are negative, so there is no solution.",
      "被开方数相等还不够，它们还不能为负：$\\sqrt{x - 5} = \\sqrt{2x - 3}$ 得 $x = -2$，此时两个被开方数都为负，所以无解。",
    ),
    hardWatch: t(
      "Squaring a sum makes a middle term: $(\\sqrt{x} + 2)^2 = x + 4\\sqrt{x} + 4$, not $x + 4$.",
      "和的平方有中间项：$(\\sqrt{x} + 2)^2 = x + 4\\sqrt{x} + 4$，不是 $x + 4$。",
    ),
    tip: t(
      "With a single radical on each side, squaring removes both, and the radicands are equal. Solve the resulting linear equation, then check that both radicands are non-negative. For $\\sqrt{3x + 2} = \\sqrt{2x + 7}$: $3x + 2 = 2x + 7$, so $x = 5$. No extra terms appear in this case.",
      "两边各只有一个根式时，平方后根号都消失，被开方数相等。解所得的一次方程，再确认两个被开方数都不为负。对 $\\sqrt{3x + 2} = \\sqrt{2x + 7}$：$3x + 2 = 2x + 7$，所以 $x = 5$。这种情况下不会出现多余的项。",
    ),
    hardTip: t(
      "If a side has two terms, squaring it gives a middle term: $(\\sqrt{x} + c)^2 = x + 2c\\sqrt{x} + c^2$. Isolate the remaining radical and square again or read its value. For $\\sqrt{x + 5} = \\sqrt{x} + 1$: $x + 5 = x + 2\\sqrt{x} + 1$, so $\\sqrt{x} = 2$ and $x = 4$. Omitting the middle term is the classic error.",
      "如果一边有两项，平方时会产生中间项：$(\\sqrt{x} + c)^2 = x + 2c\\sqrt{x} + c^2$。孤立剩下的根式，再平方或直接读出它的值。对 $\\sqrt{x + 5} = \\sqrt{x} + 1$：$x + 5 = x + 2\\sqrt{x} + 1$，所以 $\\sqrt{x} = 2$，$x = 4$。漏掉中间项是典型错误。",
    ),
  },
  "sat-exam-absolute-value-functions": {
    intro: t(
      "A delivery drone's height follows a V-shaped graph with lowest point $(2, 1)$, so $f(x) = |x - 2| + 1$.\n\nCheck: at $x = 3$ the equation gives $|1| + 1 = 2$, one unit above the vertex.\n\nIn this lesson we match absolute value graphs to equations and find their minimum values.",
      "一架送货无人机的高度图象呈 V 形，最低点为 $(2, 1)$，所以 $f(x) = |x - 2| + 1$。\n\n检验：$x = 3$ 时方程给出 $|1| + 1 = 2$，比顶点高一个单位。\n\n本课我们把绝对值图象与方程对应，并求其最小值。",
    ),
    watch: t(
      "A coefficient in front changes the steepness, not the vertex: $f(x) = 2|x - 1| + 3$ still has its vertex at $(1, 3)$.",
      "前面的系数改变陡峭程度，不改变顶点：$f(x) = 2|x - 1| + 3$ 的顶点仍在 $(1, 3)$。",
    ),
    hardWatch: t(
      "A minus sign in front turns the minimum into a maximum: $f(x) = -|x| + 4$ has greatest value $4$ and no least value.",
      "前面的负号把最小值变成最大值：$f(x) = -|x| + 4$ 的最大值是 $4$，没有最小值。",
    ),
    tip: t(
      "The graph of $f(x) = |x - h| + k$ is a V with its corner at $(h, k)$. Read the corner from the grid, then build the equation, remembering the sign inside flips: a corner at $(-3, 1)$ gives $|x + 3| + 1$. A V opening down would need a negative in front.",
      "$f(x) = |x - h| + k$ 的图像是 V 形，拐角在 $(h, k)$。从网格读出拐角，再写方程，注意括号内符号相反：拐角 $(-3, 1)$ 对应 $|x + 3| + 1$。若 V 形开口向下，前面要有负号。",
    ),
    hardTip: t(
      "Because an absolute value is at least $0$, the least value of $|x - h| + k$ is $k$. Adding a number outside shifts the graph up, and every output rises by that amount, including the minimum. For $f(x) = |x - 1| + 2$, the function $f(x) + 3$ has minimum $5$. The input of the corner is unchanged.",
      "绝对值至少为 $0$，所以 $|x - h| + k$ 的最小值是 $k$。在外面加一个数会使图像上移，所有输出都增加这个数，最小值也不例外。对 $f(x) = |x - 1| + 2$，函数 $f(x) + 3$ 的最小值是 $5$，拐角的输入不变。",
    ),
  },
  "sat-exam-rational-functions": {
    intro: t(
      "An average cost $f(x) = \\frac{x - 6}{x + 2}$ is zero where the numerator is zero, at $x = 6$.\n\nCheck: $f(6) = \\frac{0}{8} = 0$.\n\nIn this lesson we find where a rational function is zero and where it is not defined.",
      "平均费用 $f(x) = \\frac{x - 6}{x + 2}$ 在分子为零处等于零，即 $x = 6$。\n\n检验：$f(6) = \\frac{0}{8} = 0$。\n\n本课我们找出有理函数为零的点和没有定义的点。",
    ),
    watch: t(
      "A factor shared by the numerator and denominator gives no zero: $\\frac{x - 3}{(x - 3)(x + 1)}$ is not defined at $x = 3$, so it is not zero there.",
      "分子分母共有的因式不给出零点：$\\frac{x - 3}{(x - 3)(x + 1)}$ 在 $x = 3$ 处没有定义，所以那里不是零点。",
    ),
    hardWatch: t(
      "A quadratic denominator can give two excluded values: $\\frac{5}{x^2 - 9}$ is not defined at $x = 3$ and at $x = -3$.",
      "二次的分母可能排除两个值：$\\frac{5}{x^2 - 9}$ 在 $x = 3$ 和 $x = -3$ 处都没有定义。",
    ),
    tip: t(
      "A fraction is zero exactly when its numerator is zero and its denominator is not. So set the numerator to zero and solve. For $\\frac{x + 4}{x - 2}$, the zero is at $x = -4$. The value from the denominator, $x = 2$, is where the function is not defined, a tempting wrong option.",
      "分式等于零，当且仅当分子为零且分母不为零。所以令分子为零并求解。对 $\\frac{x + 4}{x - 2}$，零点在 $x = -4$。由分母得到的 $x = 2$ 是函数没有定义的地方，是个诱人的错误选项。",
    ),
    hardTip: t(
      "Division by zero has no meaning, so a rational function is not defined where its denominator is zero. Set the denominator to zero and solve for $x$. For $\\frac{7}{x + 5}$, it is not defined at $x = -5$. The sign flips from what appears in the denominator, and the numerator plays no part.",
      "除以零没有意义，所以有理函数在分母为零处没有定义。令分母为零，解出 $x$。对 $\\frac{7}{x + 5}$，在 $x = -5$ 处没有定义。结果的符号与分母中出现的相反，分子在这里不起作用。",
    ),
  },
  "sat-exam-solving-multivariable-equations": {
    intro: t(
      "A gym charges $y = 5x + 3w$ for $x$ classes and $w$ towels; to find the classes, subtract $3w$ and divide by $5$: $x = \\frac{y - 3w}{5}$.\n\nCheck: $5 \\times \\frac{y - 3w}{5} + 3w = y$.\n\nIn this lesson we solve formulas with several variables for one of them.",
      "健身房对 $x$ 节课和 $w$ 条毛巾收费 $y = 5x + 3w$；要求课数，先减去 $3w$ 再除以 $5$：$x = \\frac{y - 3w}{5}$。\n\n检验：$5 \\times \\frac{y - 3w}{5} + 3w = y$。\n\n本课我们把含多个变量的公式解出其中一个变量。",
    ),
    watch: t(
      "A negative coefficient flips the sign of the result: $y = 4 - 2x$ gives $x = \\frac{4 - y}{2}$.",
      "负系数会改变结果的符号：$y = 4 - 2x$ 得 $x = \\frac{4 - y}{2}$。",
    ),
    hardWatch: t(
      "When the variable appears twice, factor it out first: $A = p + prt$ gives $A = p(1 + rt)$, so $p = \\frac{A}{1 + rt}$.",
      "变量出现两次时先提取它：$A = p + prt$ 得 $A = p(1 + rt)$，所以 $p = \\frac{A}{1 + rt}$。",
    ),
    tip: t(
      "To isolate one variable, treat the others like numbers and undo operations in reverse order: first remove added terms, then divide by the coefficient. From $m = 3k + 5n$: $k = \\frac{m - 5n}{3}$. The whole difference goes over the coefficient; dividing only one term is the usual error.",
      "要孤立一个变量，把其他变量当作数，按相反顺序撤销运算：先去掉相加的项，再除以系数。由 $m = 3k + 5n$ 得 $k = \\frac{m - 5n}{3}$。整个差都要除以系数，只除一项是常见错误。",
    ),
    hardTip: t(
      "If the target variable is inside parentheses multiplied by others, divide by the entire outer product first, and only then remove the term next to the target. From $6S = 3w(p + q)$: $p + q = \\frac{6S}{3w}$, so $p = \\frac{6S}{3w} - q$. Subtracting before dividing is the mistake.",
      "目标变量在括号内且括号外乘有其他量时，先除以括号外的整个乘积，然后才去掉目标旁边的项。由 $6S = 3w(p + q)$ 得 $p + q = \\frac{6S}{3w}$，所以 $p = \\frac{6S}{3w} - q$。先减后除就错了。",
    ),
  },
  "sat-exam-further-multivariable-equations": {
    intro: t(
      "A shop's total is $3x + 2y = z$; solving for $y$ means subtracting $3x$ and dividing by $2$: $y = \\frac{z - 3x}{2}$.\n\nCheck: $3x + 2 \\times \\frac{z - 3x}{2} = z$.\n\nIn this lesson we rearrange formulas, including ones where the variable appears on both sides.",
      "商店的总价为 $3x + 2y = z$；解出 $y$ 要减去 $3x$ 再除以 $2$：$y = \\frac{z - 3x}{2}$。\n\n检验：$3x + 2 \\times \\frac{z - 3x}{2} = z$。\n\n本课我们整理公式，包括变量出现在两边的情况。",
    ),
    watch: t(
      "A variable in a denominator is cleared first: $\\frac{2}{y} = z$ gives $y = \\frac{2}{z}$, not $y = 2z$.",
      "分母中的变量要先去掉：$\\frac{2}{y} = z$ 得 $y = \\frac{2}{z}$，不是 $y = 2z$。",
    ),
    hardWatch: t(
      "With letters as coefficients, keep the factored form: $ax - 5 = bx$ gives $x(a - b) = 5$, so $x = \\frac{5}{a - b}$.",
      "系数是字母时保留提取后的形式：$ax - 5 = bx$ 得 $x(a - b) = 5$，所以 $x = \\frac{5}{a - b}$。",
    ),
    tip: t(
      "Solve for the requested letter as in any linear equation. Move the other variable's term across, changing its sign, then divide everything by the coefficient. From $5a + 3b = c$: $3b = c - 5a$, so $b = \\frac{c - 5a}{3}$. Be careful which letter is asked for and which term changes sign.",
      "像解一次方程一样解出所求字母。把另一个变量的项移过去并变号，再把所有项除以系数。由 $5a + 3b = c$ 得 $3b = c - 5a$，所以 $b = \\frac{c - 5a}{3}$。注意问的是哪个字母，以及哪一项要变号。",
    ),
    hardTip: t(
      "When the target appears on both sides with letter coefficients, collect its terms on one side, factor it out, and divide by the bracket. From $px + 4 = qx + 10$: $px - qx = 6$, so $x(p - q) = 6$ and $x = \\frac{6}{p - q}$. Keep the order consistent, because $q - p$ would change the sign.",
      "目标变量出现在两边且系数是字母时，把含它的项集中到一边，提出公因式，再除以括号。由 $px + 4 = qx + 10$ 得 $px - qx = 6$，所以 $x(p - q) = 6$，$x = \\frac{6}{p - q}$。注意顺序一致，写成 $q - p$ 符号就变了。",
    ),
  },
  "sat-exam-solving-multivariable-rational-equations": {
    intro: t(
      "Speed is $s = \\frac{d}{t}$; multiplying by $t$ and dividing by $s$ gives the time, $t = \\frac{d}{s}$.\n\nCheck: $\\frac{d}{d / s} = s$.\n\nIn this lesson we solve formulas with fractions for a variable, including sums of fractions.",
      "速度为 $s = \\frac{d}{t}$；乘以 $t$ 再除以 $s$ 得时间 $t = \\frac{d}{s}$。\n\n检验：$\\frac{d}{d / s} = s$。\n\n本课我们把含分式的公式解出某个变量，包括分式之和。",
    ),
    watch: t(
      "A sum in the denominator stays together: $p = \\frac{3}{q + r}$ gives $q + r = \\frac{3}{p}$, so $r = \\frac{3}{p} - q$.",
      "分母中的和要作为整体：$p = \\frac{3}{q + r}$ 得 $q + r = \\frac{3}{p}$，所以 $r = \\frac{3}{p} - q$。",
    ),
    hardWatch: t(
      "The reciprocal of a sum is not a sum of reciprocals: $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{z}$ gives $z = \\frac{xy}{x + y}$, not $x + y$.",
      "和的倒数不是倒数的和：$\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{z}$ 得 $z = \\frac{xy}{x + y}$，不是 $x + y$。",
    ),
    tip: t(
      "If the target is in a denominator, multiply both sides by that denominator to bring it up, then divide by whatever accompanies it. From $m = \\frac{6n}{5w}$: $5wm = 6n$, so $w = \\frac{6n}{5m}$. The other letter ends up below the target's coefficient; options leaving it above skipped a step.",
      "目标在分母时，两边同乘这个分母把它移上来，再除以与它相乘的量。由 $m = \\frac{6n}{5w}$ 得 $5wm = 6n$，所以 $w = \\frac{6n}{5m}$。另一个字母最后落到分母上，仍留在分子上的选项漏了一步。",
    ),
    hardTip: t(
      "With a sum of fractions, combine it over a common denominator into one fraction, then take the reciprocal of both sides to reach the target. From $\\frac{1}{a} + \\frac{3}{b} = \\frac{1}{c}$: $\\frac{b + 3a}{ab} = \\frac{1}{c}$, so $c = \\frac{ab}{b + 3a}$. Taking reciprocals term by term is invalid.",
      "分式相加时，先通分合并成一个分式，再对两边取倒数得到目标。由 $\\frac{1}{a} + \\frac{3}{b} = \\frac{1}{c}$ 得 $\\frac{b + 3a}{ab} = \\frac{1}{c}$，所以 $c = \\frac{ab}{b + 3a}$。逐项取倒数是不成立的。",
    ),
  },
  "sat-exam-solving-multivariable-nonlinear-equations": {
    intro: t(
      "A cylinder holds $V = \\pi r^2h$; solving for the radius means dividing by $\\pi h$ and taking the positive root: $r = \\sqrt{\\frac{V}{\\pi h}}$.\n\nCheck: $\\pi \\times \\frac{V}{\\pi h} \\times h = V$.\n\nIn this lesson we solve formulas with squares and square roots for a variable.",
      "圆柱体积为 $V = \\pi r^2h$；求半径要除以 $\\pi h$ 再取正根：$r = \\sqrt{\\frac{V}{\\pi h}}$。\n\n检验：$\\pi \\times \\frac{V}{\\pi h} \\times h = V$。\n\n本课我们把含平方和平方根的公式解出某个变量。",
    ),
    watch: t(
      "A cube is undone by a cube root: $V = 2s^3$ gives $s = \\sqrt[3]{\\frac{V}{2}}$.",
      "立方要用立方根还原：$V = 2s^3$ 得 $s = \\sqrt[3]{\\frac{V}{2}}$。",
    ),
    hardWatch: t(
      "A root over a sum squares to the whole sum: $c = \\sqrt{a^2 + b^2}$ gives $b^2 = c^2 - a^2$, not $b = c - a$.",
      "和的平方根平方后得到整个和：$c = \\sqrt{a^2 + b^2}$ 得 $b^2 = c^2 - a^2$，不是 $b = c - a$。",
    ),
    tip: t(
      "If the target is squared, peel away everything else first in reverse order of operations, and take the square root last, over the whole expression. From $E = 3m^2 c + 1$: $m^2 = \\frac{E - 1}{3c}$, so $m = \\sqrt{\\frac{E - 1}{3c}}$ for $m > 0$. The added constant must be subtracted before any division.",
      "目标变量带平方时，先按运算的相反顺序去掉其他部分，最后再对整个表达式开方。由 $E = 3m^2 c + 1$ 得 $m^2 = \\frac{E - 1}{3c}$，所以当 $m > 0$ 时 $m = \\sqrt{\\frac{E - 1}{3c}}$。要先减去加上的常数，再做除法。",
    ),
    hardTip: t(
      "If the target is under a root, first divide away any outside coefficient, then square both sides, squaring that coefficient's divisor too, and finally clear the denominator. From $P = 2\\sqrt{\\frac{w}{3k}}$: $\\frac{P^2}{4} = \\frac{w}{3k}$, so $w = \\frac{3kP^2}{4}$. Forgetting to square the coefficient is the trap.",
      "目标在根号下时，先除掉根号外的系数，再两边平方，这个系数也要平方，最后去分母。由 $P = 2\\sqrt{\\frac{w}{3k}}$ 得 $\\frac{P^2}{4} = \\frac{w}{3k}$，所以 $w = \\frac{3kP^2}{4}$。忘了把系数平方是常见陷阱。",
    ),
  },
  "sat-exam-identifying-intercepts-of-functions-from-graphs": {
    intro: t(
      "A ball's height graph crosses the $y$-axis at $(0, 6)$, so it started $6$ feet up, and meets the $x$-axis at $(3, 0)$, when it lands.\n\nCheck: the $y$-intercept has $x = 0$ and the $x$-intercept has $y = 0$.\n\nIn this lesson we read the intercepts of a graph and tell the two kinds apart.",
      "一个球的高度图象与 $y$ 轴交于 $(0, 6)$，所以它从 $6$ 英尺高处出发，与 $x$ 轴交于 $(3, 0)$，即落地时刻。\n\n检验：$y$ 轴截距的 $x = 0$，$x$ 轴截距的 $y = 0$。\n\n本课我们从图象读出截距，并区分两种截距。",
    ),
    watch: t(
      "A graph can touch the $x$-axis without crossing it: $y = (x - 2)^2$ has a single $x$-intercept at $(2, 0)$.",
      "图象可以碰到 $x$ 轴而不穿过：$y = (x - 2)^2$ 只有一个 $x$ 轴截距 $(2, 0)$。",
    ),
    hardWatch: t(
      "A parabola opening up with its vertex above the $x$-axis, such as $y = x^2 + 1$, has no $x$-intercept at all.",
      "开口向上且顶点在 $x$ 轴上方的抛物线，如 $y = x^2 + 1$，根本没有 $x$ 轴截距。",
    ),
    tip: t(
      "The $y$-intercept is where the graph crosses the vertical axis, so its $x$-coordinate is $0$. Find that crossing on the grid and read its height, then write the point as $(0, b)$. If the curve crosses at height $-3$, the point is $(0, -3)$. Do not reverse the coordinates.",
      "$y$ 轴截距是图像与竖直轴的交点，所以它的 $x$ 坐标是 $0$。在网格上找到这个交点并读出高度，写成 $(0, b)$。若曲线在高度 $-3$ 处相交，这个点就是 $(0, -3)$。不要把坐标写反。",
    ),
    hardTip: t(
      "An $x$-intercept is where the graph meets the horizontal axis, so its height is $0$. A graph can have several, so look only to the right of the origin for the positive one and read the value there. Points where the curve merely turns, above or below the axis, do not count.",
      "$x$ 轴截距是图像与水平轴的交点，此处高度为 $0$。图像可能有多个截距，要找正的那个，只看原点右侧并读出那里的值。曲线在轴上方或下方转折的点都不算。",
    ),
  },
  "sat-exam-interpreting-graph-properties-in-modeling-contexts": {
    intro: t(
      "A phone's battery graph starts at $(0, 100)$ and reaches $(20, 0)$: it is fully charged at the start and empty after $20$ hours.\n\nCheck: falling $100$ percent in $20$ hours is $5$ percent per hour, the slope's size.\n\nIn this lesson we say what the intercepts and slope of a graph mean in a situation.",
      "手机电量图象从 $(0, 100)$ 开始，到达 $(20, 0)$：开始时充满，$20$ 小时后耗尽。\n\n检验：$20$ 小时下降 $100$ 个百分点，每小时 $5$ 个百分点，正是斜率的大小。\n\n本课我们说明图象的截距和斜率在情境中的含义。",
    ),
    watch: t(
      "In a graph of distance from home, the $y$-intercept is the starting distance, which need not be $0$: a walk graph starting at $(0, 2)$ begins $2$ miles away.",
      "在离家距离的图象中，$y$ 轴截距是起始距离，不一定为 $0$：从 $(0, 2)$ 开始的步行图象表示起点离家 $2$ 英里。",
    ),
    hardWatch: t(
      "A rising graph's $x$-intercept can lie at a negative time, before the situation starts, so it may have no meaning there.",
      "上升图象的 $x$ 轴截距可能在负的时间上，即情境开始之前，那样它就可能没有实际意义。",
    ),
    tip: t(
      "In a context graph, the $y$-intercept is the output when the input is zero, so it describes the starting situation. If a graph shows fuel left in a truck against hours driven, it is the fuel at the moment driving begins. It is not a rate, and it is not the end of the process.",
      "在情境图中，$y$ 轴截距是输入为零时的输出，所以它描述的是初始状态。若图像表示卡车剩余燃油随行驶时间的变化，它就是开始行驶那一刻的燃油量。它不是变化率，也不是过程的终点。",
    ),
    hardTip: t(
      "An $x$-intercept is the input at which the output reaches zero. For a quantity that is running out, that is the moment nothing is left. On a graph of fuel left against hours driven, it is the driving time at which the tank is empty. Its units are those of the horizontal axis.",
      "$x$ 轴截距是输出变为零时的输入。对于逐渐耗尽的量，它就是一点不剩的时刻。在剩余燃油随行驶时间变化的图上，它是油箱耗尽时已行驶的时间。它的单位是横轴的单位。",
    ),
  },
  "sat-exam-solving-linear-quadratic-systems-of-equations": {
    intro: t(
      "A path $y = x^2$ and a fence $y = 3x - 2$ meet where $x^2 = 3x - 2$, so $x^2 - 3x + 2 = 0$ and $x = 1$ or $x = 2$.\n\nCheck: at $x = 2$ both give $y = 4$.\n\nIn this lesson we solve systems of a line and a parabola by setting them equal.",
      "一条路 $y = x^2$ 与一道篱笆 $y = 3x - 2$ 相交于 $x^2 = 3x - 2$ 处，即 $x^2 - 3x + 2 = 0$，$x = 1$ 或 $x = 2$。\n\n检验：$x = 2$ 时两者都给出 $y = 4$。\n\n本课我们通过令两式相等来解直线与抛物线的方程组。",
    ),
    watch: t(
      "A line can meet a parabola only once, where it is tangent: $y = x^2$ and $y = 2x - 1$ give $(x - 1)^2 = 0$, so $x = 1$ only.",
      "直线可能只与抛物线相交一次，即相切：$y = x^2$ 和 $y = 2x - 1$ 得 $(x - 1)^2 = 0$，只有 $x = 1$。",
    ),
    hardWatch: t(
      "When the solutions are not whole numbers, the sum still comes from the coefficient: $x^2 - 5x + 1 = 0$ has solutions adding to $5$.",
      "解不是整数时，和仍由系数得出：$x^2 - 5x + 1 = 0$ 的两解之和为 $5$。",
    ),
    tip: t(
      "When both equations give $y$, set the right sides equal, move everything to one side, and factor. The zeros are the $x$-values of the solutions. For $y = x^2 + 3$ and $y = 4x$: $x^2 - 4x + 3 = 0$, so $x = 1$ or $x = 3$. Do not forget to combine the constants before factoring.",
      "两个方程都给出 $y$ 时，令右边相等，把所有项移到一边，再分解。其零点就是解的 $x$ 值。对 $y = x^2 + 3$ 和 $y = 4x$：$x^2 - 4x + 3 = 0$，所以 $x = 1$ 或 $x = 3$。分解前别忘了合并常数。",
    ),
    hardTip: t(
      "The sum of the $x$-values can be read straight from the combined quadratic: $x_1 + x_2 = -\\frac{b}{a}$. For $y = x^2 + 3$ and $y = 4x$, the combined equation has $a = 1$, $b = -4$, so the sum is $4$. Be sure to use the combined equation, not either original one.",
      "$x$ 值之和可以直接从合并后的二次方程读出：$x_1 + x_2 = -\\frac{b}{a}$。对 $y = x^2 + 3$ 和 $y = 4x$，合并后的方程中 $a = 1$、$b = -4$，所以和为 $4$。一定要用合并后的方程，而不是原来的任一方程。",
    ),
  },
  "sat-exam-solving-challenging-linear-quadratic-systems-of-equations": {
    intro: t(
      "A light beam $y = 8x$ meets a mirror curve $y = 2x^2 + 6$ where $2x^2 - 8x + 6 = 0$, or $x^2 - 4x + 3 = 0$, so $x = 1$ or $x = 3$.\n\nCheck: at $x = 3$ the curve gives $18 + 6 = 24$ and the line gives $24$.\n\nIn this lesson we solve line and parabola systems whose quadratic needs dividing before it factors.",
      "光线 $y = 8x$ 与镜面曲线 $y = 2x^2 + 6$ 相交于 $2x^2 - 8x + 6 = 0$ 处，即 $x^2 - 4x + 3 = 0$，$x = 1$ 或 $x = 3$。\n\n检验：$x = 3$ 时曲线给出 $18 + 6 = 24$，直线也给出 $24$。\n\n本课我们解需要先相除才能因式分解的直线与抛物线方程组。",
    ),
    watch: t(
      "A line with a negative slope can meet a parabola at negative $x$: $y = x^2$ and $y = -x + 2$ meet at $x = -2$ and $x = 1$.",
      "斜率为负的直线可能在 $x$ 为负处与抛物线相交：$y = x^2$ 与 $y = -x + 2$ 交于 $x = -2$ 和 $x = 1$。",
    ),
    hardWatch: t(
      "Find $y$ from the line, which is simpler, and confirm on the curve: for $y = 3x$ and $y = x^2 + 2$, $x = 2$ gives $y = 6$ on both.",
      "用较简单的直线求 $y$，再在曲线上确认：对 $y = 3x$ 和 $y = x^2 + 2$，$x = 2$ 时两者都是 $y = 6$。",
    ),
    tip: t(
      "Equate the two expressions for $y$, collect terms, and divide by any common factor before factoring. A solution of a system is a pair, so substitute each $x$ into the linear equation to find its $y$. For $y = 3x^2 + 6$ and $y = 9x$: $x^2 - 3x + 2 = 0$, giving $(1, 9)$ and $(2, 18)$.",
      "令两个 $y$ 的表达式相等，合并同类项，分解前先除以公因数。方程组的解是有序数对，所以要把每个 $x$ 代入一次方程求出 $y$。对 $y = 3x^2 + 6$ 和 $y = 9x$：$x^2 - 3x + 2 = 0$，解为 $(1, 9)$ 和 $(2, 18)$。",
    ),
    hardTip: t(
      "After finding both $x$-values, compute each $y$ using the simpler equation, then compare. For $y = 3x^2 + 6$ and $y = 9x$, the outputs at $x = 1$ and $x = 2$ are $9$ and $18$, so the greater is $18$. A negative slope would reverse which $x$ gives the greater $y$, so calculate rather than assume. The answer is a $y$-value, not $x$.",
      "求出两个 $x$ 后，用较简单的方程算出各自的 $y$，再比较。对 $y = 3x^2 + 6$ 和 $y = 9x$，$x = 1$ 和 $x = 2$ 时的输出是 $9$ 和 $18$，较大的是 $18$。斜率为负时，较大的 $y$ 对应的 $x$ 会反过来，所以要算而不是猜。答案是 $y$ 值，不是 $x$。",
    ),
  },
  "sat-exam-exploiting-structure-to-solve-nonlinear-systems-of-equations": {
    intro: t(
      "Two plots have side lengths $x$ and $y$ with $x + y = 10$ and areas differing by $x^2 - y^2 = 40$; since $x^2 - y^2 = (x + y)(x - y)$, $x - y = 4$.\n\nCheck: $10 \\times 4 = 40$.\n\nIn this lesson we use factoring patterns to find expressions without solving for each variable.",
      "两块地的边长为 $x$ 和 $y$，$x + y = 10$，面积之差 $x^2 - y^2 = 40$；因为 $x^2 - y^2 = (x + y)(x - y)$，所以 $x - y = 4$。\n\n检验：$10 \\times 4 = 40$。\n\n本课我们利用因式分解的模式求式子的值，而不必解出每个变量。",
    ),
    watch: t(
      "The square of a difference also gives $x^2 + y^2$: $(x - y)^2 = x^2 - 2xy + y^2$, so $x^2 + y^2 = (x - y)^2 + 2xy$.",
      "差的平方也能给出 $x^2 + y^2$：$(x - y)^2 = x^2 - 2xy + y^2$，所以 $x^2 + y^2 = (x - y)^2 + 2xy$。",
    ),
    hardWatch: t(
      "A sum of squares does not factor like a difference: $x^2 + y^2$ is not $(x + y)(x - y)$.",
      "平方和不能像平方差那样分解：$x^2 + y^2$ 不等于 $(x + y)(x - y)$。",
    ),
    tip: t(
      "When you see a difference of squares with the sum or difference given, factor rather than solve: $a^2 - b^2 = (a + b)(a - b)$. Divide the known product by the known factor. If $a + b = 4$ and $a^2 - b^2 = 28$, then $a - b = 7$. Finding each variable separately is unnecessary work.",
      "看到平方差且已知和或差时，要分解而不是求解：$a^2 - b^2 = (a + b)(a - b)$。用已知的积除以已知的因式。若 $a + b = 4$ 且 $a^2 - b^2 = 28$，则 $a - b = 7$。分别求出每个变量是多余的。",
    ),
    hardTip: t(
      "A sum of squares comes from squaring the sum: $(a + b)^2 = a^2 + 2ab + b^2$. So $a^2 + b^2 = (a + b)^2 - 2ab$. With $a + b = 7$ and $ab = 10$, it is $49 - 20 = 29$. Squaring the sum without subtracting $2ab$, which forgets the middle term, gives the distractor.",
      "平方和来自和的平方：$(a + b)^2 = a^2 + 2ab + b^2$，所以 $a^2 + b^2 = (a + b)^2 - 2ab$。当 $a + b = 7$、$ab = 10$ 时，结果是 $49 - 20 = 29$。只把和平方而不减 $2ab$，就漏了中间项，落入干扰项。",
    ),
  },
  "sat-exam-linear-quadratic-systems-with-one-solution": {
    intro: t(
      "A ramp $y = 2x + c$ just touches a curve $y = x^2 + 3$ when $x^2 - 2x + 3 - c = 0$ has discriminant $0$: $4 - 4(3 - c) = 0$, so $c = 2$.\n\nCheck: then $x^2 - 2x + 1 = (x - 1)^2$, one solution.\n\nIn this lesson we find the parameter that makes a line and a parabola meet exactly once.",
      "斜坡 $y = 2x + c$ 恰好碰到曲线 $y = x^2 + 3$，要求 $x^2 - 2x + 3 - c = 0$ 的判别式为 $0$：$4 - 4(3 - c) = 0$，所以 $c = 2$。\n\n检验：此时 $x^2 - 2x + 1 = (x - 1)^2$，只有一个解。\n\n本课我们求使直线与抛物线恰好相交一次的参数。",
    ),
    watch: t(
      "A parabola opening down works the same way: $y = -x^2$ and $y = 2x + c$ give $x^2 + 2x + c = 0$, so $c = 1$.",
      "开口向下的抛物线做法相同：$y = -x^2$ 和 $y = 2x + c$ 得 $x^2 + 2x + c = 0$，所以 $c = 1$。",
    ),
    hardWatch: t(
      "An unknown slope can have two answers of opposite sign: $y = x^2 + 4$ and $y = kx$ give $k^2 = 16$, so $k = 4$ or $k = -4$.",
      "未知斜率可能有两个符号相反的答案：$y = x^2 + 4$ 和 $y = kx$ 得 $k^2 = 16$，所以 $k = 4$ 或 $k = -4$。",
    ),
    tip: t(
      "The line and parabola touch once exactly when the combined quadratic has one solution. Equate them, collect everything on one side, and set the discriminant to zero. For $y = x^2 + 2$ and $y = 2x + c$: $x^2 - 2x + 2 - c = 0$, so $4 - 4(2 - c) = 0$ and $c = 1$. The whole constant term is $2 - c$.",
      "直线与抛物线恰好相切一次，就是合并后的二次方程只有一个解。令两式相等，全部移到一边，再令判别式为零。对 $y = x^2 + 2$ 和 $y = 2x + c$：$x^2 - 2x + 2 - c = 0$，所以 $4 - 4(2 - c) = 0$，$c = 1$。整个常数项是 $2 - c$。",
    ),
    hardTip: t(
      "When the unknown is the slope, it becomes the middle coefficient of the combined quadratic, so the discriminant gives its square. Apply the sign condition afterward. For $y = 2x^2 + 8$ and $y = kx$ with $k > 0$: $k^2 = 4(2)(8) = 64$, so $k = 8$. Remember to take the root, and keep the leading coefficient.",
      "未知的是斜率时，它成为合并后二次方程的中间项系数，判别式给出它的平方，然后再用符号条件。对 $y = 2x^2 + 8$ 和 $y = kx$ 且 $k > 0$：$k^2 = 4(2)(8) = 64$，所以 $k = 8$。记得开方，也别漏掉首项系数。",
    ),
  },
  "sat-exam-linear-quadratic-systems-with-zero-or-two-solutions": {
    intro: t(
      "A drone's path $y = 4x + 1$ misses a hill $y = x^2 + c$ when $x^2 - 4x + c - 1 = 0$ has a negative discriminant: $16 - 4(c - 1) < 0$, so $c > 5$.\n\nCheck: at $c = 6$ the discriminant is $16 - 20 = -4$.\n\nIn this lesson we find the parameters that give a line and a parabola no meeting point or two.",
      "无人机的航线 $y = 4x + 1$ 与山丘 $y = x^2 + c$ 不相交，要求 $x^2 - 4x + c - 1 = 0$ 的判别式为负：$16 - 4(c - 1) < 0$，所以 $c > 5$。\n\n检验：$c = 6$ 时判别式为 $16 - 20 = -4$。\n\n本课我们求使直线与抛物线没有交点或有两个交点的参数。",
    ),
    watch: t(
      "The boundary value itself gives one solution, not zero or two: in that example, $c = 5$ makes the discriminant exactly $0$.",
      "界限值本身给出一个解，不是零个也不是两个：在这个例子中，$c = 5$ 使判别式恰好为 $0$。",
    ),
    hardWatch: t(
      "For a parabola opening down, the inequality flips: $y = -x^2 + c$ and $y = 1$ meet twice when $c > 1$ and never when $c < 1$.",
      "抛物线开口向下时不等号反向：$y = -x^2 + c$ 与 $y = 1$ 在 $c > 1$ 时交两次，在 $c < 1$ 时不相交。",
    ),
    tip: t(
      "No solution means the line misses the parabola, so the combined quadratic's discriminant is negative. Equate, collect, and solve the inequality, then test the options. For $y = x^2 + c$ and $y = 2x + 3$: $x^2 - 2x + c - 3 = 0$, and $4 - 4(c - 3) < 0$ gives $c > 4$. Treat $c - 3$ as one constant.",
      "无解表示直线与抛物线不相交，即合并后二次方程的判别式为负。令两式相等、合并，解不等式，再检验选项。对 $y = x^2 + c$ 和 $y = 2x + 3$：$x^2 - 2x + c - 3 = 0$，由 $4 - 4(c - 3) < 0$ 得 $c > 4$。把 $c - 3$ 当作一个常数。",
    ),
    hardTip: t(
      "Two solutions need a positive discriminant, which gives a strict bound; the greatest integer lies just below it. For $y = x^2 + c$ and $y = 6x$: $x^2 - 6x + c = 0$, so $36 - 4c > 0$ gives $c < 9$, and the greatest integer is $8$. At the bound itself the line is tangent, with one solution.",
      "两个解要求判别式为正，这给出一个严格的界，最大整数就在它下方。对 $y = x^2 + c$ 和 $y = 6x$：$x^2 - 6x + c = 0$，由 $36 - 4c > 0$ 得 $c < 9$，最大整数是 $8$。恰好取边界时，直线与抛物线相切，只有一个解。",
    ),
  },
  "sat-exam-other-systems-of-nonlinear-equations": {
    intro: t(
      "A garden has $x^2 + y = 30$ and $y = 5$, so $x^2 = 25$ and the positive side is $x = 5$.\n\nCheck: $25 + 5 = 30$.\n\nIn this lesson we solve nonlinear systems by substituting one equation into the other.",
      "一个花园满足 $x^2 + y = 30$ 和 $y = 5$，所以 $x^2 = 25$，正的边长为 $x = 5$。\n\n检验：$25 + 5 = 30$。\n\n本课我们通过把一个方程代入另一个来解非线性方程组。",
    ),
    watch: t(
      "Without the condition $x > 0$, both roots count: $x^2 = 25$ gives $x = 5$ and $x = -5$.",
      "没有 $x > 0$ 的条件时两个根都算：$x^2 = 25$ 得 $x = 5$ 和 $x = -5$。",
    ),
    hardWatch: t(
      "A system with a product can be solved by substitution too: $xy = 12$ and $y = x + 1$ give $x^2 + x - 12 = 0$, so $x = 3$ or $x = -4$.",
      "含乘积的方程组也能用代入法解：$xy = 12$ 和 $y = x + 1$ 得 $x^2 + x - 12 = 0$，所以 $x = 3$ 或 $x = -4$。",
    ),
    tip: t(
      "Substitute the known variable into the nonlinear equation, simplify, and solve. If $y$ is given, $x^2 + y = c$ becomes $x^2 = c - y$. For $x^2 + y = 12$ and $y = 3$: $x^2 = 9$, so $x = \\pm 3$. Use the stated condition to select the sign that the problem allows.",
      "把已知的变量代入非线性方程，化简后求解。已知 $y$ 时，$x^2 + y = c$ 就变成 $x^2 = c - y$。对 $x^2 + y = 12$ 和 $y = 3$：$x^2 = 9$，所以 $x = \\pm 3$。用题目给出的条件选定符号。",
    ),
    hardTip: t(
      "When one equation has $x$ in a denominator, equate the two expressions for $y$ and multiply by $x$ to clear the fraction. That gives a quadratic to factor. For $y = \\frac{6}{x}$ and $y = x + 5$ with $x > 0$: $x(x + 5) = 6$, so $x = 1$ and $y = 6$. Report the variable the question names.",
      "一个方程的分母含 $x$ 时，令两个 $y$ 的表达式相等，同乘 $x$ 去分母，就得到可分解的二次方程。对 $y = \\frac{6}{x}$ 和 $y = x + 5$ 且 $x > 0$：$x(x + 5) = 6$，所以 $x = 1$，$y = 6$。回答题目所问的那个变量。",
    ),
  },
  "sat-exam-evaluating-expressions": {
    intro: t(
      "A phone plan charges $3$ dollars a gigabyte plus a $10$-dollar fee, and the SAT asks what a $4$-gigabyte month costs: $3(4) + 10 = 22$ dollars. Exam questions also ask for an expression that is a multiple of one already known, where finding $x$ is not needed.\n\nCheck: $22 - 10 = 12$ dollars of data, and $12 \\div 3 = 4$ gigabytes.\n\nIn this lesson we evaluate expressions in the order of operations and scale a known expression to get a related one.",
      "某手机套餐每 GB 收 $3$ 美元，另加 $10$ 美元月费，SAT 问用 $4$ GB 的一个月要多少钱：$3(4) + 10 = 22$ 美元。考题还会问某个已知式子的倍数式的值，这时不必求出 $x$。\n\n检验：$22 - 10 = 12$ 美元是流量费，$12 \\div 3 = 4$ GB。\n\n本课我们按运算顺序求代数式的值，并把已知式子按倍数放大，得到相关式子的值。",
    ),
    watch: t(
      "A negative input needs its parentheses before squaring: at $x = -3$, $x^2 - 1 = (-3)^2 - 1 = 8$, not $-9 - 1 = -10$.",
      "代入负数时要先加括号再平方：$x = -3$ 时，$x^2 - 1 = (-3)^2 - 1 = 8$，而不是 $-9 - 1 = -10$。",
    ),
    hardWatch: t(
      "Scale every term of the known expression, not only the $x$ term: if $3x - 2 = 10$, then $6x - 4 = 20$, while $6x - 2$ is $22$.",
      "要把已知式子的每一项都放大，而不只是 $x$ 项：若 $3x - 2 = 10$，则 $6x - 4 = 20$，而 $6x - 2$ 是 $22$。",
    ),
    tip: t(
      "Substitute the value in parentheses and follow the order of operations: powers first, then multiplication, then addition or subtraction. For $2x^2 + 5$ at $x = 4$: $2(16) + 5 = 37$. The usual wrong answer multiplies the coefficient and input before squaring, which gives $(2 \\cdot 4)^2 + 5$.",
      "把数值放进括号代入，按运算顺序计算：先乘方，再乘法，最后加减。对 $2x^2 + 5$，在 $x = 4$ 时：$2(16) + 5 = 37$。常见的错误答案是先把系数和输入相乘再平方，也就是 $(2 \\cdot 4)^2 + 5$。",
    ),
    hardTip: t(
      "When an expression is a multiple of the given one, there is no need to find $x$. Spot the multiple, scale the known value, then apply any extra term. If $2x + 1 = 7$, then $8x + 4$ is $4$ times that, so $8x + 4 + 3 = 28 + 3 = 31$. Compare the coefficients to see the factor.",
      "一个表达式是已知表达式的倍数时，不必求 $x$。找出倍数，把已知值放大，再处理多出来的项。若 $2x + 1 = 7$，则 $8x + 4$ 是它的 $4$ 倍，所以 $8x + 4 + 3 = 28 + 3 = 31$。比较系数就能看出倍数。",
    ),
  },
  "sat-exam-solving-one-step-addition-equations": {
    intro: t(
      "A runner's watch says she has gone $x$ kilometers, and $x + 3 = 10$ after a $3$-kilometer cool-down. SAT questions then ask about a related amount, such as $x + 5$, or follow a story where amounts are added and taken away.\n\nCheck: $x = 7$, and $7 + 3 = 10$.\n\nIn this lesson we solve one-step addition equations and answer the comparison a question actually asks.",
      "一位跑步者的手表显示她跑了 $x$ 千米，再放松跑 $3$ 千米后 $x + 3 = 10$。SAT 题会接着问相关的量，比如 $x + 5$，或者讲一个先加后减的故事。\n\n检验：$x = 7$，而 $7 + 3 = 10$。\n\n本课我们解一步加减方程，并回答题目真正要比较的量。",
    ),
    watch: t(
      "A related expression can also be smaller: if $x + 12 = 40$, then $x + 5$ is $7$ less, so it is $33$, not $47$.",
      "相关式子也可能更小：若 $x + 12 = 40$，则 $x + 5$ 小 $7$，等于 $33$，而不是 $47$。",
    ),
    hardWatch: t(
      "When more is taken out than was put in, the comparison is a decrease: start $14$, add $3$, remove $5$ leaves $12$, which is $2$ less than the start.",
      "如果放出的比加入的多，比较的结果就是减少：最初 $14$，加 $3$，放出 $5$，剩 $12$，比最初少 $2$。",
    ),
    tip: t(
      "You can jump straight from one expression to a related one. Compare them: if the new one has a constant that is greater by some amount, its value is greater by that amount as well. If $x + 9 = 30$, then $x + 14$ is $5$ more, so it is $35$. Solving for $x$ first also works, but do not stop there.",
      "可以直接从一个表达式推到相关的另一个。比较两者：新表达式的常数大多少，它的值也就大多少。若 $x + 9 = 30$，则 $x + 14$ 比它大 $5$，等于 $35$。先解出 $x$ 也可以，但不要停在那一步。",
    ),
    hardTip: t(
      "Follow the story in order. Add or subtract to find the unknown start, compute the current amount, and finally compare the two. A bin gets $6$ kilograms, reaching $20$, so it started at $14$; removing $2$ leaves $18$, which is $4$ more than at the start. The question asks for this comparison, not for the current amount.",
      "按情节顺序来。用加减法求出未知的初始量，算出当前的量，最后比较两者。一个箱子加入 $6$ 千克后达到 $20$，所以原来是 $14$；再取走 $2$ 后剩 $18$，比原来多 $4$。题目要的是这个差，而不是当前的量。",
    ),
  },
  "sat-exam-solving-one-step-multiplication-equations": {
    intro: t(
      "Four tickets cost $48$ dollars, so $4x = 48$. The SAT may ask what $12$ tickets cost, which is $12x$, or give a fractional coefficient, as in two-thirds of a tank holding $18$ liters.\n\nCheck: $12x = 3 \\times 48 = 144$, and $x = 12$ gives $12 \\times 12 = 144$.\n\nIn this lesson we scale a known product and undo fractional coefficients with reciprocals.",
      "$4$张票共 $48$ 美元，所以 $4x = 48$。SAT 可能问 $12$ 张票的价钱，即 $12x$，或者给出分数系数，比如油箱的三分之二是 $18$ 升。\n\n检验：$12x = 3 \\times 48 = 144$，而 $x = 12$ 时 $12 \\times 12 = 144$。\n\n本课我们把已知乘积按倍数放大，并用倒数消去分数系数。",
    ),
    watch: t(
      "The factor between the expressions must be found by dividing coefficients: from $6x = 30$ to $9x$ the factor is $\\frac{3}{2}$, so $9x = 45$.",
      "两个式子之间的倍数要用系数相除得到：从 $6x = 30$ 到 $9x$，倍数是 $\\frac{3}{2}$，所以 $9x = 45$。",
    ),
    hardWatch: t(
      "A negative fraction has a negative reciprocal: $-\\frac{3}{4}x = 6$ gives $x = 6 \\times (-\\frac{4}{3}) = -8$.",
      "负分数的倒数也是负的：$-\\frac{3}{4}x = 6$ 得 $x = 6 \\times (-\\frac{4}{3}) = -8$。",
    ),
    tip: t(
      "If the target is a multiple of the given expression, multiply the known value by the same factor, with no need to solve first. Given $3x = 12$, the expression $15x$ is $5$ times $3x$, so it is $60$. Solving gives $x = 4$, which is a stop on the way and not the requested value.",
      "如果目标是已知表达式的倍数，把已知值乘以同样的倍数即可，不必先求解。已知 $3x = 12$，$15x$ 是 $3x$ 的 $5$ 倍，所以等于 $60$。解出 $x = 4$ 只是中途的一步，不是所求的值。",
    ),
    hardTip: t(
      "To undo a fractional coefficient, multiply both sides by its reciprocal, since a fraction times its reciprocal is $1$. For $\\frac{2}{5}x = 4$: $x = 4 \\cdot \\frac{5}{2} = 10$. Multiplying by the fraction itself, instead of flipping it, is the slip that the wrong options reflect.",
      "要消去分数系数，两边同乘它的倒数，因为分数乘倒数等于 $1$。对 $\\frac{2}{5}x = 4$：$x = 4 \\cdot \\frac{5}{2} = 10$。错误选项反映的疏漏，就是乘了分数本身而没有取倒数。",
    ),
  },
  "sat-exam-solving-multistep-linear-equations": {
    intro: t(
      "Two gyms charge $5x + 20$ and $3x + 36$ dollars for $x$ visits. The SAT asks when the costs are equal, which means solving $5x + 20 = 3x + 36$, and sometimes asks for an expression in the answer instead of $x$.\n\nCheck: $x = 8$ makes both costs $60$ dollars.\n\nIn this lesson we solve equations with the variable on both sides and evaluate the expression the question asks for.",
      "两家健身房去 $x$ 次的费用分别是 $5x + 20$ 美元和 $3x + 36$ 美元。SAT 问何时费用相同，就要解 $5x + 20 = 3x + 36$，有时还会问含解的式子，而不是 $x$ 本身。\n\n检验：$x = 8$ 时两边都是 $60$ 美元。\n\n本课我们解两边都有未知数的方程，并求题目要的式子的值。",
    ),
    watch: t(
      "If the larger coefficient is on the right, the collected coefficient can be negative: $2x + 9 = 5x$ gives $-3x = -9$, so $x = 3$.",
      "如果右边系数较大，合并后系数可能是负的：$2x + 9 = 5x$ 得 $-3x = -9$，所以 $x = 3$。",
    ),
    hardWatch: t(
      "Substitute into the expression asked, not the equation: if $x = 5$ and the question asks for $2x - 3$, the answer is $7$.",
      "要代入题目问的式子，而不是原方程：若 $x = 5$，题目问 $2x - 3$，答案是 $7$。",
    ),
    tip: t(
      "Collect the variable terms on one side and the numbers on the other, using inverse operations on both sides, then divide by the coefficient. For $7x + 2 = 4x + 14$: $3x = 12$, so $x = 4$. Each move must change sign; adding instead of subtracting is the frequent error.",
      "用逆运算把含变量的项移到一边，常数移到另一边，再除以系数。对 $7x + 2 = 4x + 14$：$3x = 12$，所以 $x = 4$。每次移项都要变号，该减却加是常见错误。",
    ),
    hardTip: t(
      "Solve the equation as usual, then substitute into the expression requested, because the question does not ask for $x$. For $7x + 2 = 4x + 14$, we get $x = 4$, so $3x + 5 = 17$. Often the collected equation contains a shortcut: here $3x = 12$ already supplies part of the expression.",
      "照常解方程，再代入所问的表达式，因为题目问的不是 $x$。对 $7x + 2 = 4x + 14$，得 $x = 4$，所以 $3x + 5 = 17$。合并后的方程常常藏着捷径：这里 $3x = 12$ 已经提供了表达式的一部分。",
    ),
  },
  "sat-exam-solving-equations-with-fractional-coefficients": {
    intro: t(
      "A pizza has $x$ slices, and a quarter of them plus $2$ more fill a plate with $5$ slices: $\\frac{x}{4} + 2 = 5$. SAT questions write such facts with fractions and reward clearing them cleanly.\n\nCheck: $x = 12$, and $\\frac{12}{4} + 2 = 5$.\n\nIn this lesson we solve equations with fractional coefficients by undoing operations and by multiplying through by a common denominator.",
      "一个比萨有 $x$ 片，取其中四分之一再加 $2$ 片，一盘共 $5$ 片：$\\frac{x}{4} + 2 = 5$。SAT 题常用分数写出这样的关系，要求把分母干净地消去。\n\n检验：$x = 12$，而 $\\frac{12}{4} + 2 = 5$。\n\n本课我们通过逆运算以及乘以公分母，解分数系数的方程。",
    ),
    watch: t(
      "If you multiply first, multiply the constant too: $\\frac{x}{3} + 2 = 6$ times $3$ is $x + 6 = 18$, so $x = 12$, not $x + 2 = 18$.",
      "如果先乘，常数也要乘：$\\frac{x}{3} + 2 = 6$ 乘以 $3$ 得 $x + 6 = 18$，所以 $x = 12$，而不是 $x + 2 = 18$。",
    ),
    hardWatch: t(
      "Use the least common denominator, not just any product: for $\\frac{x}{4} = \\frac{x}{6} + 1$, multiply by $12$ to get $3x = 2x + 12$, so $x = 12$.",
      "要用最小公分母：解 $\\frac{x}{4} = \\frac{x}{6} + 1$ 时乘以 $12$，得 $3x = 2x + 12$，所以 $x = 12$。",
    ),
    tip: t(
      "Work in reverse: remove the added number first, then multiply by the denominator to undo the division. For $\\frac{x}{4} - 3 = 2$: $\\frac{x}{4} = 5$, so $x = 20$. Multiplying before removing the constant is allowed only if every term is multiplied, which is where errors arise.",
      "反向操作：先去掉加减的数，再乘分母以撤销除法。对 $\\frac{x}{4} - 3 = 2$：$\\frac{x}{4} = 5$，所以 $x = 20$。如果先乘，就必须每一项都乘，错误往往出在这里。",
    ),
    hardTip: t(
      "With fractions on both sides, multiply every term by the least common denominator so the fractions vanish, including the term without a denominator. For $\\frac{x}{3} = \\frac{x}{5} + 2$, multiply by $15$: $5x = 3x + 30$, so $x = 15$. Forgetting to scale the whole number is the trap.",
      "两边都有分数时，每一项都乘最小公分母以消去分数，没有分母的项也要乘。对 $\\frac{x}{3} = \\frac{x}{5} + 2$，同乘 $15$：$5x = 3x + 30$，所以 $x = 15$。陷阱就在于忘了把整数项也乘上去。",
    ),
  },
  "sat-exam-solving-linear-equations-containing-binomials": {
    intro: t(
      "Three friends each pay for a ticket and a $2$-dollar snack, $3(x + 2) = 39$ dollars in all. The SAT may ask for the price of one ticket with its snack, $x + 2$, or give several parentheses to distribute.\n\nCheck: $x + 2 = 13$, and $3 \\times 13 = 39$.\n\nIn this lesson we keep a binomial whole when it is what is asked, and distribute signs carefully when it is not.",
      "三个朋友每人买一张票和一份 $2$ 美元的零食，共付 $3(x + 2) = 39$ 美元。SAT 可能问一张票加零食的钱 $x + 2$，也可能给出好几个要展开的括号。\n\n检验：$x + 2 = 13$，而 $3 \\times 13 = 39$。\n\n本课我们在题目问二项式时把它看作整体，在需要展开时仔细处理符号。",
    ),
    watch: t(
      "Divide the whole right side by the outside number: $4(x - 3) = 28$ gives $x - 3 = 7$; subtracting first, as in $4x = 31$, misses the $4 \\times 3$.",
      "要用整个右边除以括号外的数：$4(x - 3) = 28$ 得 $x - 3 = 7$；若先移项写成 $4x = 31$，就漏了 $4 \\times 3$。",
    ),
    hardWatch: t(
      "A subtracted product changes both signs inside: $10 - 2(x + 4) = 10 - 2x - 8$, not $10 - 2x + 8$.",
      "减去一个乘积时，括号内两项都要变号：$10 - 2(x + 4) = 10 - 2x - 8$，而不是 $10 - 2x + 8$。",
    ),
    tip: t(
      "If the question asks for the binomial itself, keep it as one block and divide both sides by the outside number. For $5(x - 2) = 40$: $x - 2 = 8$, and you can stop there. Going on to $x$, which is $10$ here, answers a different question and is a listed wrong choice.",
      "如果题目问的就是这个二项式，把它当作一个整体，两边除以括号外的数。对 $5(x - 2) = 40$：$x - 2 = 8$，到这里就可以停了。继续求出 $x$（这里是 $10$）回答的是另一个问题，也是预设的错误选项。",
    ),
    hardTip: t(
      "With several parentheses, distribute each with its sign, especially a subtracted one, then collect terms and solve. For $2(x + 1) + 3x - 4(x - 2) = 13$: $2x + 2 + 3x - 4x + 8 = 13$, so $x + 10 = 13$ and $x = 3$. A negative multiplier flips the sign of the constant.",
      "有多个括号时，带着符号逐个分配，尤其是被减去的括号，然后合并同类项并求解。对 $2(x + 1) + 3x - 4(x - 2) = 13$：$2x + 2 + 3x - 4x + 8 = 13$，所以 $x + 10 = 13$，$x = 3$。负的乘数会使常数变号。",
    ),
  },
  "sat-exam-solving-linear-equations-containing-binomials-by-factoring": {
    intro: t(
      "A baker sells boxes of $(2x + 1)$ muffins: $7$ boxes in the morning, $5$ returned in the afternoon, and $18$ muffins sold on net. The same block $(2x + 1)$ appears twice, so it can be combined like a single variable.\n\nCheck: $2(2x + 1) = 18$ gives $2x + 1 = 9$, and $7 \\times 9 - 5 \\times 9 = 18$.\n\nIn this lesson we combine like binomials and solve for the block or for $x$.",
      "一位面包师按每盒 $(2x + 1)$ 个卖松饼：上午卖出 $7$ 盒，下午退回 $5$ 盒，净卖出 $18$ 个。同一个整体 $(2x + 1)$ 出现两次，可以像一个变量那样合并。\n\n检验：$2(2x + 1) = 18$ 得 $2x + 1 = 9$，而 $7 \\times 9 - 5 \\times 9 = 18$。\n\n本课我们合并相同的二项式，并求出这个整体或 $x$。",
    ),
    watch: t(
      "Combine only identical blocks: $4(x + 3) - 2(x - 3)$ cannot become $2(x + 3)$; it has to be expanded to $2x + 18$.",
      "只有完全相同的整体才能合并：$4(x + 3) - 2(x - 3)$ 不能写成 $2(x + 3)$，必须展开成 $2x + 18$。",
    ),
    hardWatch: t(
      "After finding the block, undo its constant before its coefficient: $3x - 2 = 10$ gives $3x = 12$ and $x = 4$, not $x = \\frac{10}{3} + 2$.",
      "求出整体后，先消去常数，再除以系数：$3x - 2 = 10$ 得 $3x = 12$，$x = 4$，而不是 $x = \\frac{10}{3} + 2$。",
    ),
    tip: t(
      "When the same binomial appears in several terms, treat it like a single variable and combine its coefficients. For $7(2x + 1) - 5(2x + 1) = 18$: $2(2x + 1) = 18$, so $2x + 1 = 9$. There is no need to expand, and the requested value is that of the block.",
      "同一个二项式出现在几项中时，把它当作一个变量，合并它的系数。对 $7(2x + 1) - 5(2x + 1) = 18$：$2(2x + 1) = 18$，所以 $2x + 1 = 9$。不必展开，题目要的就是这个整体的值。",
    ),
    hardTip: t(
      "To reach $x$, take one further step after the block: factor out the binomial, combine its coefficients, divide, then solve the small linear equation. For $7(2x + 1) - 5(2x + 1) = 18$: $2x + 1 = 9$, so $x = 4$. Stopping at the block's value is the wrong answer here.",
      "要求 $x$，在求出整体后还要多走一步：提出二项式，合并系数，相除，再解这个简单的一次方程。对 $7(2x + 1) - 5(2x + 1) = 18$：$2x + 1 = 9$，所以 $x = 4$。这里停在整体的值上就错了。",
    ),
  },
  "sat-exam-solving-linear-equations-with-binomials-on-both-sides": {
    intro: t(
      "Six friends each pay $x + 1$ dollars, and five others each pay $x + 2$ dollars plus a $3$-dollar tip; the two groups spend the same, $6(x + 1) = 5(x + 2) + 3$. The SAT writes such balances with a binomial on each side.\n\nCheck: $x = 7$ gives $6 \\times 8 = 48$ and $5 \\times 9 + 3 = 48$.\n\nIn this lesson we distribute on both sides, collect the terms and solve.",
      "六个朋友每人付 $x + 1$ 美元，另外五人每人付 $x + 2$ 美元，再加 $3$ 美元小费；两组花费相同，$6(x + 1) = 5(x + 2) + 3$。SAT 常把这种平衡写成两边各有一个二项式。\n\n检验：$x = 7$ 时 $6 \\times 8 = 48$，$5 \\times 9 + 3 = 48$。\n\n本课我们两边展开，移项合并后求解。",
    ),
    watch: t(
      "The solution can be negative: $3(x + 4) = 2(x + 5)$ gives $3x + 12 = 2x + 10$, so $x = -2$.",
      "解可能是负数：$3(x + 4) = 2(x + 5)$ 得 $3x + 12 = 2x + 10$，所以 $x = -2$。",
    ),
    hardWatch: t(
      "When the $x$ terms on the two sides have the same coefficient, there is no single solution: $2(x + 3) = 2x + 5$ has none.",
      "如果两边 $x$ 的系数相同，就没有唯一解：$2(x + 3) = 2x + 5$ 无解。",
    ),
    tip: t(
      "Distribute on each side, combine the numbers on each side, then collect the $x$ terms and solve. For $6(x + 1) = 5(x + 2) + 3$: $6x + 6 = 5x + 13$, so $x = 7$. Multiply the outside number by both terms inside. A solution of $x = 0$ is perfectly possible, so trust the algebra.",
      "两边分别去括号，合并各边的数，再把 $x$ 项集中并求解。对 $6(x + 1) = 5(x + 2) + 3$：$6x + 6 = 5x + 13$，所以 $x = 7$。括号外的数要乘括号内的两项。解为 $x = 0$ 完全可能，要相信计算结果。",
    ),
    hardTip: t(
      "These questions either give two binomial products with $x$ left over on both sides, or ask for a further expression. Distribute, collect and divide by the $x$ coefficient that remains: $4(x + 1) = 2(x + 5)$ gives $2x = 6$, so $x = 3$. If an expression like $2x - 1$ is requested, substitute afterward to get $5$.",
      "这类题要么是两边都是二项式的乘积、$x$ 项还有剩余，要么问另一个表达式的值。去括号、合并，再除以剩下的 $x$ 系数：$4(x + 1) = 2(x + 5)$ 得 $2x = 6$，所以 $x = 3$。如果问的是 $2x - 1$ 这样的表达式，再代入得 $5$。",
    ),
  },
  "sat-exam-constructing-models-with-one-variable-linear-equations": {
    intro: t(
      "A climbing gym charges a $20$-dollar sign-up fee and $4$ dollars a visit, and a member has paid $60$ dollars. The SAT asks which equation describes this, and the choices differ only in where the numbers sit.\n\nCheck: $20 + 4n = 60$ gives $n = 10$ visits, and $20 + 40 = 60$.\n\nIn this lesson we write a one-variable equation for a fee plus a rate.",
      "攀岩馆收 $20$ 美元注册费，每次 $4$ 美元，一位会员已付 $60$ 美元。SAT 问哪个方程描述这一情况，各选项的区别只在数字放在哪里。\n\n检验：$20 + 4n = 60$ 得 $n = 10$ 次，而 $20 + 40 = 60$。\n\n本课我们为“固定费用加单价”写出一元方程。",
    ),
    watch: t(
      "A rate that is taken away each time gives a minus sign: a $50$-dollar card losing $3$ dollars a ride has $50 - 3n$ left, not $50 + 3n$.",
      "每次减少的量要写成减号：$50$ 美元的卡每次乘车扣 $3$ 美元，剩下 $50 - 3n$ 美元，而不是 $50 + 3n$。",
    ),
    hardWatch: t(
      "A percent discount scales the rate, not subtracts from it: $10$ dollars per lesson at $20\\%$ off is $8$ dollars, so the term is $8n$.",
      "百分比折扣是把单价按比例缩小，而不是直接减：每节课 $10$ 美元打八折是 $8$ 美元，所以这一项是 $8n$。",
    ),
    tip: t(
      "A total with a one-time charge and a per-unit charge has the form $\\text{fixed} + \\text{rate} \\cdot n = \\text{total}$. A $20$ dollar sign-up plus $4$ dollars per lesson, totaling $60$, gives $20 + 4n = 60$. Only the rate multiplies $n$; options attaching the variable to the fee, or adding the total, misread the situation.",
      "总费用由一次性费用和按单位收费组成，形式是 $\\text{fixed} + \\text{rate} \\cdot n = \\text{total}$（固定费加上单价乘以数量，等于总额）。$20$ 美元报名费加每节课 $4$ 美元，总共 $60$，就是 $20 + 4n = 60$。只有单价乘 $n$；把变量放在一次性费用上的选项都误读了情境。",
    ),
    hardTip: t(
      "A discount per unit changes the rate before it multiplies $n$; the one-time fee is unaffected. So find the adjusted rate first. A $20$ dollar sign-up with lessons at $9$ dollars, less $5$ dollars off each, totaling $60$, gives $20 + 4n = 60$. Subtracting the discount just once from the total is the error to avoid.",
      "按单位的折扣要先改变单价，再乘 $n$；一次性费用不受影响。所以先算调整后的单价。$20$ 美元报名费，每节课 $9$ 美元，每节优惠 $5$ 美元，总共 $60$，就是 $20 + 4n = 60$。把折扣只从总额中减一次是要避免的错误。",
    ),
  },
  "sat-exam-modeling-and-solving-problems-using-linear-equations": {
    intro: t(
      "A moving company charges a $25$-dollar fee and $6$ dollars per box, and a bill comes to $85$ dollars. How many boxes were moved? SAT questions also compare two such plans and ask when they cost the same.\n\nCheck: $25 + 6 \\times 10 = 85$, so $10$ boxes.\n\nIn this lesson we model fee-plus-rate totals and solve for the count, alone or by comparing two plans.",
      "一家搬家公司收 $25$ 美元基本费，每箱 $6$ 美元，账单共 $85$ 美元。搬了多少箱？SAT 题还会比较两种收费方案，问何时费用相同。\n\n检验：$25 + 6 \\times 10 = 85$，所以是 $10$ 箱。\n\n本课我们为“费用加单价”的总额建模，单独求数量或比较两种方案求数量。",
    ),
    watch: t(
      "A count must be a whole number of items; if $6n = 63$, no number of boxes gives that total, so recheck the fee you removed.",
      "数量必须是整数；如果 $6n = 63$，没有哪个箱数能得到这个总额，要检查减去的费用是否正确。",
    ),
    hardWatch: t(
      "The plan with the lower fee is cheaper only below the break-even count: $20 + 8n$ beats $35 + 5n$ for $n < 5$ and loses for $n > 5$.",
      "基本费低的方案只在平衡点以下更便宜：$n < 5$ 时 $20 + 8n$ 比 $35 + 5n$ 便宜，$n > 5$ 时更贵。",
    ),
    tip: t(
      "Write the total as fixed fee plus rate times the count, then solve: subtract the fee and divide by the rate. A $25$ dollar fee plus $6$ dollars per ticket, charged $85$ dollars in all, gives $6n = 60$, so $n = 10$. Dividing the total by the rate without removing the fee is the trap.",
      "把总额写成固定费用加单价乘数量，然后求解：减去固定费用，再除以单价。$25$ 美元手续费加每张票 $6$ 美元，共收 $85$ 美元，得 $6n = 60$，所以 $n = 10$。不减固定费用就直接除以单价是个陷阱。",
    ),
    hardTip: t(
      "Comparing two plans, write each total as fee plus rate times $n$, and set them equal. Then collect the $n$ terms on one side and solve. For $20 + 8n$ and $35 + 5n$: $3n = 15$, so $n = 5$. Dividing by a rate instead of the difference between the rates gives a wrong count.",
      "比较两种方案时，把各自的总额写成固定费用加单价乘 $n$，令它们相等，再把 $n$ 项集中到一边并求解。对 $20 + 8n$ 和 $35 + 5n$：$3n = 15$，所以 $n = 5$。除以某个单价而不是单价之差，数量就算错了。",
    ),
  },
  "sat-exam-solving-two-variable-linear-models": {
    intro: t(
      "A school fair sells pies at $5$ dollars and cookies at $3$ dollars and takes in $50$ dollars: $5x + 3y = 50$. Knowing one count tells the other, and the equation also says how one count must change when the other does.\n\nCheck: $x = 4$ and $y = 10$ give $20 + 30 = 50$.\n\nIn this lesson we solve a two-variable model for one count and trace how the counts trade off.",
      "学校义卖会上馅饼每个 $5$ 美元，饼干每块 $3$ 美元，共收入 $50$ 美元：$5x + 3y = 50$。知道一个数量就能求出另一个，方程还说明一个数量变化时另一个要怎样变。\n\n检验：$x = 4$、$y = 10$ 时 $20 + 30 = 50$。\n\n本课我们由二元模型求出一个数量，并分析两个数量之间的此消彼长。",
    ),
    watch: t(
      "Put the known count with its own price: in $5x + 3y = 50$ with $y = 5$, it is $5x + 15 = 50$, so $x = 7$, not $3x + 25 = 50$.",
      "已知数量要配上它自己的单价：$5x + 3y = 50$ 中若 $y = 5$，则 $5x + 15 = 50$，$x = 7$，而不是 $3x + 25 = 50$。",
    ),
    hardWatch: t(
      "The trade need not be whole: in $4x + 6y = 60$, raising $x$ by $3$ lowers $y$ by $2$, but raising $x$ by $1$ lowers it by $\\frac{2}{3}$.",
      "此消彼长不一定是整数：$4x + 6y = 60$ 中，$x$ 增加 $3$ 时 $y$ 减少 $2$，但 $x$ 增加 $1$ 时 $y$ 减少 $\\frac{2}{3}$。",
    ),
    tip: t(
      "An equation like $ax + by = T$ links two counts to a total. Substitute the known count, subtract the money it brought, then divide by the other price. For $5x + 3y = 50$ with $x = 4$: $20 + 3y = 50$, so $y = 10$. Be sure to put the known count with its own coefficient.",
      "像 $ax + by = T$ 这样的方程把两个数量和总额联系起来。代入已知的数量，减去它带来的金额，再除以另一个单价。对 $5x + 3y = 50$，$x = 4$ 时：$20 + 3y = 50$，所以 $y = 10$。要把已知数量与它自己的系数相乘。",
    ),
    hardTip: t(
      "If the total stays fixed, a rise in one count must be offset by a fall in the other. The extra money is $a$ times the rise; dividing it by $b$ gives the fall in $y$. In $5x + 3y = 50$, raising $x$ by $6$ brings $30$ more, so $y$ decreases by $10$. No starting values are needed.",
      "总额不变时，一个数量增加，另一个就必须减少。多出来的金额是 $a$ 乘增加量，再除以 $b$，就是 $y$ 的减少量。在 $5x + 3y = 50$ 中，$x$ 增加 $6$ 就多出 $30$，所以 $y$ 减少 $10$。不需要知道原来的数量。",
    ),
  },
  "sat-exam-constructing-models-with-two-variable-linear-equations": {
    intro: t(
      "A café sells mugs at $6$ dollars and cups at $2$ dollars, and the day's sales are $100$ dollars. Which equation relates the numbers sold? The SAT also mixes units, such as minutes per item and a total in hours.\n\nCheck: $10$ mugs and $20$ cups fit $6x + 2y = 100$: $60 + 40 = 100$.\n\nIn this lesson we build two-variable equations from prices or times, with matching units.",
      "一家咖啡馆马克杯每个 $6$ 美元，纸杯每个 $2$ 美元，当天销售额 $100$ 美元。哪个方程表示卖出数量之间的关系？SAT 还会混用单位，比如每件用时以分钟计而总时间以小时计。\n\n检验：$10$ 个马克杯和 $20$ 个纸杯符合 $6x + 2y = 100$：$60 + 40 = 100$。\n\n本课我们由单价或用时列出二元方程，并统一单位。",
    ),
    watch: t(
      "A total in cents needs prices in cents: pens at $\\$1.50$ and pencils at $\\$0.25$, with $\\$20$ in all, give $150x + 25y = 2000$.",
      "总额以分计时单价也要以分计：钢笔 $1.50$ 美元、铅笔 $0.25$ 美元，共 $20$ 美元，得 $150x + 25y = 2000$。",
    ),
    hardWatch: t(
      "Convert in the right direction: hours to minutes multiplies by $60$; $3$ hours is $180$ minutes, not $\\frac{3}{60}$.",
      "换算方向要对：小时化分钟要乘以 $60$；$3$ 小时是 $180$ 分钟，而不是 $\\frac{3}{60}$。",
    ),
    tip: t(
      "Each kind of item contributes its price times its count, and the two parts add up to the total: $(\\text{price}_1)x + (\\text{price}_2)y = \\text{total}$. Mugs at $6$ dollars and cups at $2$ dollars with sales of $100$ dollars give $6x + 2y = 100$. Pair each price with its own variable, and do not multiply the prices together.",
      "每种物品的贡献是单价乘数量，两部分加起来等于总额：$(\\text{price}_1)x + (\\text{price}_2)y = \\text{total}$。杯子每个 $6$ 美元，水杯每个 $2$ 美元，销售额 $100$ 美元，就写成 $6x + 2y = 100$。每个单价要配它自己的变量，不要把两个单价相乘。",
    ),
    hardTip: t(
      "Now the units disagree: the time per item is in minutes while the total is in hours. Convert before writing the equation, by multiplying the hours by $60$. Items taking $5$ and $4$ minutes, with $10$ hours in all, give $5x + 4y = 600$. Leaving the total in hours is the trap in the options.",
      "这里单位不一致：每件的用时以分钟计，总时间却以小时计。写方程之前要先换算，把小时数乘 $60$。每件分别用 $5$ 分钟和 $4$ 分钟、一共 $10$ 小时，就写成 $5x + 4y = 600$。选项中的陷阱就是总时间仍用小时。",
    ),
  },
  "sat-exam-interpreting-two-variable-linear-equations": {
    intro: t(
      "A shop's sales satisfy $6x + 2y = 100$, with $x$ mugs and $y$ cups sold. The SAT asks what a term or a special solution means in the story, and the units decide.\n\nCheck: $6x$ is dollars per mug times mugs, which is dollars.\n\nIn this lesson we interpret the terms and the intercepts of a two-variable equation.",
      "某商店的销售满足 $6x + 2y = 100$，其中卖出 $x$ 个马克杯和 $y$ 个纸杯。SAT 问某一项或某个特殊解在情境中的意义，单位能帮我们判断。\n\n检验：$6x$ 是每个马克杯的美元数乘以个数，单位是美元。\n\n本课我们解释二元方程中各项和截距的意义。",
    ),
    watch: t(
      "A coefficient alone is a rate, not an amount: in $6x + 2y = 100$, the $2$ is dollars per cup, while $2y$ is the money from cups.",
      "单独的系数是单价，不是总量：在 $6x + 2y = 100$ 中，$2$ 是每个纸杯的美元数，而 $2y$ 才是纸杯的收入。",
    ),
    hardWatch: t(
      "Read which variable is zero: $x = 0$ gives $y = 50$ cups with no mugs, while $y = 0$ gives the mug count.",
      "看清是哪个变量为零：$x = 0$ 时 $y = 50$，表示不卖马克杯时要卖 $50$ 个纸杯；$y = 0$ 时得到的是马克杯的数量。",
    ),
    tip: t(
      "A term such as $6x$ is a price times a count, so it stands for the money from that kind of item, in dollars. It is neither the price of one item nor the number sold. In $6x + 2y = 100$ with $x$ mugs, the term $6x$ means the sales from mugs. Use the units to confirm.",
      "像 $6x$ 这样的项是单价乘数量，所以它表示这种物品带来的金额，单位是美元。它既不是单件的价格，也不是售出的数量。在 $6x + 2y = 100$ 中，若 $x$ 表示杯子数量，$6x$ 就是杯子的销售额。可用单位来确认。",
    ),
    hardTip: t(
      "Setting one variable to zero means none of that item was sold, so the matching value of the other variable is how many of the remaining item alone would reach the total. In $6x + 2y = 100$ with $y = 0$, the value $x = \\frac{100}{6}$ is the count of mugs required with no cups. It is an intercept of the line, not a price.",
      "令一个变量为零，表示这种物品一件也没卖，此时另一个变量的值，就是只靠另一种物品达到总额所需的数量。在 $6x + 2y = 100$ 中令 $y = 0$，$x = \\frac{100}{6}$ 是不卖水杯时所需的杯子数。它是直线的截距，不是价格。",
    ),
  },
  "sat-exam-interpreting-coefficients-of-two-variable-linear-equations": {
    intro: t(
      "A phone's battery charge is $y = 90 - 5x$ percent after $x$ hours of video. The SAT asks what the $5$ and the $90$ mean, or how much charge any stretch of hours uses.\n\nCheck: from $x = 2$ to $x = 3$, $y$ goes from $80$ to $75$, a drop of $5$.\n\nIn this lesson we interpret the rate and the starting value of a linear model.",
      "手机看视频 $x$ 小时后电量是 $y = 90 - 5x$（百分比）。SAT 问 $5$ 和 $90$ 的意义，或任意一段时间耗电多少。\n\n检验：从 $x = 2$ 到 $x = 3$，$y$ 从 $80$ 降到 $75$，减少 $5$。\n\n本课我们解释一次模型中的变化率和初始值。",
    ),
    watch: t(
      "A positive coefficient is a rate of increase: in $y = 40 + 3x$ for a savings account, $3$ is the dollars added each week.",
      "正系数表示增加的速率：储蓄模型 $y = 40 + 3x$ 中，$3$ 是每周存入的美元数。",
    ),
    hardWatch: t(
      "The use over a stretch does not depend on where it starts: hours $5$ to $9$ use as much as hours $0$ to $4$, which is $4 \\times 5 = 20$.",
      "一段时间的消耗与起点无关：第 $5$ 到第 $9$ 小时与第 $0$ 到第 $4$ 小时消耗一样多，都是 $4 \\times 5 = 20$。",
    ),
    tip: t(
      "In $y = b - mx$, the coefficient $m$ multiplies the input, so it says how much $y$ falls for each added unit of $x$. In a model of a phone's charge, $y = 90 - 5x$ with $x$ in hours, the $5$ is the charge used per hour. The number $b$, not $m$, is the starting amount.",
      "在 $y = b - mx$ 中，系数 $m$ 乘输入，所以它表示 $x$ 每增加一个单位，$y$ 减少多少。在手机电量模型 $y = 90 - 5x$ 中，$x$ 以小时计，$5$ 就是每小时消耗的电量。起始量是 $b$，不是 $m$。",
    ),
    hardTip: t(
      "The drop over any stretch of input depends only on its length, so multiply the rate by the length, and ignore the starting amount and where the stretch begins. With $y = 90 - 5x$, any $4$ hours use $20$ units. Answering with a remaining amount such as $90 - 20$ is the mistake here.",
      "任意一段输入上的减少量只取决于这段的长度，所以用变化率乘长度，不必管起始量和这段从何时开始。对 $y = 90 - 5x$，任意 $4$ 小时都消耗 $20$ 个单位。回答剩余量，如 $90 - 20$，就错了。",
    ),
  },
  "sat-exam-modeling-totals-using-two-variable-linear-equations": {
    intro: t(
      "A club sells hats at $9$ dollars and socks at $4$ dollars and takes in $130$ dollars from $20$ items. One equation tracks money and another tracks items; together they pin down each count.\n\nCheck: $10$ hats and $10$ socks give $90 + 40 = 130$ dollars and $20$ items.\n\nIn this lesson we write a money total as a two-variable equation and solve it with a count of items.",
      "一个社团卖帽子每顶 $9$ 美元，袜子每双 $4$ 美元，共卖 $20$ 件，收入 $130$ 美元。一个方程管钱，一个方程管件数，合起来就能确定各自的数量。\n\n检验：$10$ 顶帽子和 $10$ 双袜子，收入 $90 + 40 = 130$ 美元，共 $20$ 件。\n\n本课我们把收入总额写成二元方程，并结合件数求解。",
    ),
    watch: t(
      "Each price goes with its own item even if the question lists the items in another order: socks at $4$ and hats at $9$ still give $9x + 4y$ when $x$ counts hats.",
      "即使题目列出顺序不同，每个单价也要对应自己的商品：先说袜子 $4$ 美元再说帽子 $9$ 美元，若 $x$ 是帽子数，仍是 $9x + 4y$。",
    ),
    hardWatch: t(
      "After solving for $x$, the other count is $n - x$: with $20$ items and $x = 12$ hats, there are $8$ socks, not $12$.",
      "求出 $x$ 后，另一个数量是 $n - x$：共 $20$ 件，帽子 $x = 12$ 顶，袜子就是 $8$ 双，而不是 $12$ 双。",
    ),
    tip: t(
      "The total of a sale is the sum of two pieces, each a price times a number sold. Hats at $9$ dollars and socks at $4$ dollars, for $130$ dollars in all, give $9x + 4y = 130$. Options that write $x + y$ on the left count items rather than dollars, so they cannot equal a money total.",
      "销售总额是两部分之和，每部分都是单价乘售出数量。帽子每顶 $9$ 美元，袜子每双 $4$ 美元，一共 $130$ 美元，就写成 $9x + 4y = 130$。左边写成 $x + y$ 的选项数的是件数而不是金额，不可能等于总金额。",
    ),
    hardTip: t(
      "A second fact, the number of items, lets you replace $y$ with $n - x$. Substitute into the money equation and solve: at $9$ and $4$ dollars, with $20$ items and $130$ dollars, $9x + 4(20 - x) = 130$ gives $5x = 50$, so $x = 10$. Report the count of the kind asked for.",
      "第二个条件是总件数，它让你可以把 $y$ 换成 $n - x$。代入金额方程求解：单价为 $9$ 和 $4$ 美元，共 $20$ 件、$130$ 美元时，$9x + 4(20 - x) = 130$ 得 $5x = 50$，所以 $x = 10$。回答题目所问的那种物品的数量。",
    ),
  },
  "sat-exam-modeling-geometry-problems-using-linear-equations": {
    intro: t(
      "A garden is $3$ meters longer than twice its width, and $36$ meters of fence go around it. The sentence gives the length in terms of the width, and the perimeter gives the equation.\n\nCheck: width $5$ and length $13$ give $2(5 + 13) = 36$.\n\nIn this lesson we model rectangles with linear equations and find their sides and area.",
      "一块菜园的长比宽的两倍多 $3$ 米，围一圈用了 $36$ 米篱笆。句子用宽表示长，周长给出方程。\n\n检验：宽 $5$、长 $13$ 时 $2(5 + 13) = 36$。\n\n本课我们用一次方程为长方形建模，求出边长和面积。",
    ),
    watch: t(
      '"Less than" reverses the order: a length $2$ less than three times the width is $3w - 2$, not $2 - 3w$.',
      "“比……少”要注意顺序：长比宽的三倍少 $2$，是 $3w - 2$，而不是 $2 - 3w$。",
    ),
    hardWatch: t(
      "Area and perimeter can match in number but not in meaning: a $4$ by $4$ square has perimeter $16$ and area $16$, measured in different units.",
      "面积和周长可能数值相同但意义不同：边长 $4$ 的正方形周长是 $16$，面积也是 $16$，但单位不同。",
    ),
    tip: t(
      "Write the length in terms of the width from the sentence, then use perimeter $= 2(\\text{length} + \\text{width})$. If the length is $3$ more than twice the width and the perimeter is $36$: $2(w + 2w + 3) = 36$, so $3w + 3 = 18$ and $w = 5$. Remember that a perimeter counts each side pair, so the $2$ must be there.",
      "根据题意用宽表示长，再用周长 $= 2(\\text{length} + \\text{width})$（长加宽的两倍）。若长比宽的两倍多 $3$、周长为 $36$：$2(w + 2w + 3) = 36$，所以 $3w + 3 = 18$，$w = 5$。周长包括两组对边，这个 $2$ 不能漏。",
    ),
    hardTip: t(
      "Area needs both dimensions, so solve for the width first, then calculate the length, and finally multiply. In the example with length $2w + 3$ and perimeter $36$, the width is $5$ and the length $13$, so the area is $65$. Stopping after the width, or mixing up perimeter and area, gives the wrong options.",
      "面积需要两个边长，所以先解出宽，再算长，最后相乘。例如长为 $2w + 3$、周长为 $36$ 时，宽是 $5$，长是 $13$，面积就是 $65$。求出宽就停下，或者把周长和面积弄混，都会得到错误选项。",
    ),
  },
  "sat-exam-evaluating-linear-functions": {
    intro: t(
      "A taxi fare is $f(x) = 2x + 3$ dollars for $x$ miles. The SAT asks for $f$ at some input, or for the difference of two outputs, where the constant falls away.\n\nCheck: $f(5) = 13$ and $f(2) = 7$, and $13 - 7 = 6 = 2 \\times 3$.\n\nIn this lesson we evaluate linear functions and find differences of outputs from the slope.",
      "出租车费 $f(x) = 2x + 3$ 美元，$x$ 是英里数。SAT 问某个输入处 $f$ 的值，或两个输出之差，此时常数会消掉。\n\n检验：$f(5) = 13$，$f(2) = 7$，而 $13 - 7 = 6 = 2 \\times 3$。\n\n本课我们求一次函数的值，并用斜率求输出之差。",
    ),
    watch: t(
      "A negative input needs parentheses: for $f(x) = 5 - 2x$, $f(-3) = 5 - 2(-3) = 11$, not $5 - 6 = -1$.",
      "负数输入要加括号：$f(x) = 5 - 2x$ 时，$f(-3) = 5 - 2(-3) = 11$，而不是 $5 - 6 = -1$。",
    ),
    hardWatch: t(
      "Order matters in a difference: $f(2) - f(6)$ is the negative of $f(6) - f(2)$; for slope $3$ it is $-12$.",
      "相减的顺序很重要：$f(2) - f(6)$ 与 $f(6) - f(2)$ 互为相反数；斜率为 $3$ 时它等于 $-12$。",
    ),
    tip: t(
      "To evaluate a linear function, replace $x$ with the input, multiply by the slope, then apply the constant. For $g(x) = -4x + 3$: $g(5) = -20 + 3 = -17$. Keep the signs: a negative times a positive is negative, and subtracting a number makes the result more negative.",
      "求一次函数的值时，把 $x$ 换成输入，乘斜率，再加上常数。对 $g(x) = -4x + 3$：$g(5) = -20 + 3 = -17$。注意符号：负数乘正数得负数，减去一个数会使结果更小。",
    ),
    hardTip: t(
      "A difference of outputs does not need both values. The constant cancels, so $f(a) - f(b) = m(a - b)$ for slope $m$. For $g(x) = -4x + 3$: $g(9) - g(6) = -4(3) = -12$. You can also compute both outputs and subtract, watching the order and the two negatives.",
      "求输出之差不必算出两个值。常数相互抵消，所以对斜率 $m$，有 $f(a) - f(b) = m(a - b)$。对 $g(x) = -4x + 3$：$g(9) - g(6) = -4(3) = -12$。也可以算出两个输出再相减，要注意顺序和两个负号。",
    ),
  },
  "sat-exam-working-with-function-composition": {
    intro: t(
      "A store takes $4$ dollars off a price and then adds tax by a rule; applying one rule to the result of another is composition. The SAT asks for $f(g(a))$ at a number or for the whole rule $f(g(x))$.\n\nCheck: with $f(x) = 2x + 1$ and $g(x) = x - 4$, $f(g(7)) = f(3) = 7$, and the rule $2x - 7$ also gives $7$ at $x = 7$.\n\nIn this lesson we compose linear functions at a number and as expressions.",
      "商店先把价格减 $4$ 美元，再按某个规则加税；把一个规则作用在另一个规则的结果上，就是复合。SAT 问某个数处的 $f(g(a))$，或整个规则 $f(g(x))$。\n\n检验：$f(x) = 2x + 1$，$g(x) = x - 4$ 时，$f(g(7)) = f(3) = 7$，而规则 $2x - 7$ 在 $x = 7$ 时也得 $7$。\n\n本课我们在具体数值和代数式两种情形下求一次函数的复合。",
    ),
    watch: t(
      "A negative inner value goes into $f$ in parentheses: with $g(1) = -3$ and $f(x) = 2x + 1$, $f(-3) = 2(-3) + 1 = -5$.",
      "内层结果为负时，代入 $f$ 要加括号：$g(1) = -3$，$f(x) = 2x + 1$，则 $f(-3) = 2(-3) + 1 = -5$。",
    ),
    hardWatch: t(
      "Composition is usually not symmetric: with $f(x) = 2x + 1$ and $g(x) = x + 3$, $f(g(x)) = 2x + 7$ but $g(f(x)) = 2x + 4$.",
      "复合一般不可交换：$f(x) = 2x + 1$，$g(x) = x + 3$ 时，$f(g(x)) = 2x + 7$，而 $g(f(x)) = 2x + 4$。",
    ),
    tip: t(
      "In $f(g(a))$, work from the inside out: compute $g(a)$ first, then use that result as the input to $f$. With $f(x) = 2x + 1$ and $g(x) = x - 4$: $g(7) = 3$ and $f(3) = 7$. Doing the outer function first, $g(f(7))$, is a different calculation and gives a distractor.",
      "在 $f(g(a))$ 中，从里到外计算：先算 $g(a)$，再把结果作为 $f$ 的输入。设 $f(x) = 2x + 1$、$g(x) = x - 4$：$g(7) = 3$，$f(3) = 7$。先算外层，即 $g(f(7))$，是另一种运算，会得到干扰项。",
    ),
    hardTip: t(
      "For an algebraic composition, replace every $x$ in the outer function with the inner expression in parentheses, then distribute and combine. With $f(x) = 2x + 1$ and $g(x) = 3x - 4$: $f(g(x)) = 2(3x - 4) + 1 = 6x - 7$. Multiplying the two rules together is not composition.",
      "代数形式的复合，要把外层函数中的每个 $x$ 换成带括号的内层表达式，再分配并合并。设 $f(x) = 2x + 1$、$g(x) = 3x - 4$：$f(g(x)) = 2(3x - 4) + 1 = 6x - 7$。把两个函数式相乘并不是复合。",
    ),
  },
  "sat-exam-identifying-tables-corresponding-to-linear-functions": {
    intro: t(
      "A gym tracks its members with $y = 2x - 5$, and four printed tables claim to show the rule. Only one has every row right, and checking a couple of rows exposes the others.\n\nCheck: at $x = 3$ the rule gives $2 \\times 3 - 5 = 1$, so a table with $(3, 1)$ passes that row.\n\nIn this lesson we match tables to linear equations by testing their rows.",
      "健身房用 $y = 2x - 5$ 记录会员数，印出来的四张表都说自己符合这个规则。只有一张每行都对，检查几行就能排除其他的。\n\n检验：$x = 3$ 时规则给出 $2 \\times 3 - 5 = 1$，所以含 $(3, 1)$ 的表格这一行通过。\n\n本课我们通过逐行检验，把表格与一次方程对应起来。",
    ),
    watch: t(
      "A table with the right step can still start wrong: $y = 2x - 5$ and $y = 2x + 1$ both rise by $2$, but at $x = 0$ they give $-5$ and $1$.",
      "步长正确的表格也可能起点错：$y = 2x - 5$ 和 $y = 2x + 1$ 都每步增加 $2$，但 $x = 0$ 时分别是 $-5$ 和 $1$。",
    ),
    hardWatch: t(
      "Test a late row too: tables can agree at $x = 1$ and $x = 2$ and still differ at $x = 7$ if one bends away from the line.",
      "也要检验靠后的一行：两张表在 $x = 1$、$x = 2$ 处一致，若其中一张偏离直线，在 $x = 7$ 处仍可能不同。",
    ),
    tip: t(
      "To match a table to an equation, substitute two or three inputs and compare the outputs, row by row. For $y = 2x - 5$: at $x = 1$, $y = -3$; at $x = 2$, $y = -1$. A wrong table may have the correct pattern of change but a shifted start, so one row alone may not be enough.",
      "把表格与方程对应时，代入两三个输入，逐行比较输出。对 $y = 2x - 5$：$x = 1$ 时 $y = -3$；$x = 2$ 时 $y = -1$。错误的表格可能变化规律正确但起点错位，所以只看一行可能不够。",
    ),
    hardTip: t(
      "When the inputs are unevenly spaced, the outputs do not change by equal steps, so do not judge by consecutive differences. Instead test each row in the equation, especially the later ones. For $y = 2x - 5$: inputs $1, 3, 7$ must give $-3, 1, 9$. A table that matches at the beginning can go wrong at the end.",
      "输入间隔不均匀时，输出的变化也不相等，所以不能凭相邻差判断。应当把每一行都代入方程检验，特别是后面几行。对 $y = 2x - 5$：输入 $1, 3, 7$ 应得到 $-3, 1, 9$。开头相符的表格，到后面也可能出错。",
    ),
  },
  "sat-exam-identifying-linear-functions-corresponding-to-tables": {
    intro: t(
      "A plant's height is recorded each week, and the table rises by the same amount every week. The SAT asks which equation produced the table: the slope comes from the change, and the intercept from any row.\n\nCheck: rows $(2, 1)$ and $(3, 3)$ give slope $2$, and $f(x) = 2x - 3$ gives $f(2) = 1$.\n\nIn this lesson we read the slope and intercept of a linear function from a table.",
      "每周记录一株植物的高度，表格每周增加相同的量。SAT 问哪个方程产生了这张表：斜率来自变化量，截距可由任意一行求出。\n\n检验：$(2, 1)$ 和 $(3, 3)$ 给出斜率 $2$，而 $f(x) = 2x - 3$ 时 $f(2) = 1$。\n\n本课我们从表格读出一次函数的斜率和截距。",
    ),
    watch: t(
      "Decreasing outputs mean a negative slope: $(1, 9), (2, 6), (3, 3)$ give slope $-3$ and $f(x) = -3x + 12$.",
      "输出递减说明斜率为负：$(1, 9), (2, 6), (3, 3)$ 给出斜率 $-3$，$f(x) = -3x + 12$。",
    ),
    hardWatch: t(
      "Divide in the same order on top and bottom: from $(4, 14)$ to $(1, 5)$ the slope is $\\frac{5 - 14}{1 - 4} = 3$, the same as the other way.",
      "分子分母要按同一顺序相减：从 $(4, 14)$ 到 $(1, 5)$，斜率是 $\\frac{5 - 14}{1 - 4} = 3$，与反过来算相同。",
    ),
    tip: t(
      "Find the slope from the change in output per unit of input, then get the intercept from any row: $b = y - mx$. If the table runs $(2, 1), (3, 3), (4, 5)$, the slope is $2$ and $b = 1 - 4 = -3$, so $f(x) = 2x - 3$. Beware of subtracting a negative in the last step.",
      "用每单位输入的输出变化求斜率，再用任一行求截距：$b = y - mx$。若表中为 $(2, 1), (3, 3), (4, 5)$，斜率是 $2$，$b = 1 - 4 = -3$，所以 $f(x) = 2x - 3$。最后一步减去负数时要当心。",
    ),
    hardTip: t(
      "If the inputs jump by different amounts, divide the output change by the input change rather than reading the difference between adjacent outputs. For rows $(1, 5)$ and $(4, 14)$: the slope is $\\frac{9}{3} = 3$, then $b = 5 - 3 = 2$, so $f(x) = 3x + 2$. Treating the output difference as the slope is the trap.",
      "输入的跳跃不一致时，要用输出变化除以输入变化，而不是直接读相邻输出之差。对 $(1, 5)$ 和 $(4, 14)$ 两行：斜率是 $\\frac{9}{3} = 3$，再得 $b = 5 - 3 = 2$，所以 $f(x) = 3x + 2$。把输出之差当成斜率就落入了陷阱。",
    ),
  },
  "sat-exam-analyzing-functions-in-tabular-form": {
    intro: t(
      "A parking meter shows $4, 7, 10, 13$ dollars after $1, 2, 3, 4$ hours. The SAT asks what it shows after $6$ hours, or after how many hours it shows $31$ dollars.\n\nCheck: the step is $3$, so after $6$ hours it shows $13 + 2 \\times 3 = 19$.\n\nIn this lesson we extend linear tables and work backward from an output to its input.",
      "停车计费表在 $1, 2, 3, 4$ 小时后分别显示 $4, 7, 10, 13$ 美元。SAT 问 $6$ 小时后显示多少，或几小时后显示 $31$ 美元。\n\n检验：每步增加 $3$，所以 $6$ 小时后显示 $13 + 2 \\times 3 = 19$。\n\n本课我们延伸一次函数的表格，并由输出倒推输入。",
    ),
    watch: t(
      "Count the steps from the last row: going from $x = 4$ to $x = 9$ is $5$ steps, not $9$.",
      "要从最后一行开始数步数：从 $x = 4$ 到 $x = 9$ 是 $5$ 步，而不是 $9$ 步。",
    ),
    hardWatch: t(
      "The input can lie before the table: with $f(x) = 3x + 1$, the output $-5$ comes at $x = -2$.",
      "所求输入可能在表格之前：$f(x) = 3x + 1$ 时，输出 $-5$ 对应 $x = -2$。",
    ),
    tip: t(
      "To extend a linear table, note the output change per step of input and keep applying it from the last row. If $f$ goes $4, 7, 10, 13$ for inputs $1, 2, 3, 4$, then $f(6) = 13 + 2(3) = 19$. The trap is counting the wrong number of steps past the table's end.",
      "要延伸一次函数的表格，找出输入每走一步时输出的变化，再从最后一行继续。若输入 $1, 2, 3, 4$ 对应 $f$ 值 $4, 7, 10, 13$，则 $f(6) = 13 + 2(3) = 19$。陷阱是把表格之后的步数数错。",
    ),
    hardTip: t(
      "To find which input gives an output, build the equation: compute the slope using two rows, find the intercept, set $mx + b$ equal to the target, and solve. If rows $(1, 4)$ and $(3, 10)$ apply, $f(x) = 3x + 1$, and $f(x) = 31$ at $x = 10$. Uneven inputs make shortcuts by steps unreliable.",
      "要找出哪个输入给出某个输出，就建立方程：用两行求斜率，求截距，令 $mx + b$ 等于目标值再求解。若有 $(1, 4)$ 和 $(3, 10)$ 两行，则 $f(x) = 3x + 1$，$f(x) = 31$ 时 $x = 10$。输入不均匀时，按步数估算并不可靠。",
    ),
  },
  "sat-exam-function-tables-containing-unknown-parameters": {
    intro: t(
      "A car's odometer is read at a few times, and one reading has smudged into a $k$. Because the car moves at a steady speed, the other readings fix the missing one.\n\nCheck: readings $6, 11, k, 21$ at equal intervals rise by $5$, so $k = 16$ and $16 + 5 = 21$.\n\nIn this lesson we find an unknown entry of a linear table from its slope.",
      "某辆车的里程表在几个时刻被读数，其中一个读数模糊成了 $k$。由于车速恒定，其他读数就能确定缺失的那个。\n\n检验：等间隔的读数 $6, 11, k, 21$ 每次增加 $5$，所以 $k = 16$，而 $16 + 5 = 21$。\n\n本课我们由斜率求出一次函数表格中的未知项。",
    ),
    watch: t(
      "The blank can be between two known values that are not neighbours of each other: with $6, k, k', 21$ at equal steps, the step is $\\frac{21 - 6}{3} = 5$.",
      "空格两侧的已知值可能相隔几步：$6, k, k', 21$ 等间隔时，每步是 $\\frac{21 - 6}{3} = 5$。",
    ),
    hardWatch: t(
      "The midpoint shortcut needs the blank halfway: with $(2, 7)$, $(9, k)$ and $(10, 31)$, $k$ is not the average of $7$ and $31$; it is $28$.",
      "取中点的捷径只在空格正好居中时成立：$(2, 7)$、$(9, k)$、$(10, 31)$ 中，$k$ 不是 $7$ 和 $31$ 的平均数，而是 $28$。",
    ),
    tip: t(
      "A linear function changes by equal amounts over equal steps. With evenly spaced inputs, find the constant step from two known neighbours and apply it to reach the blank. If the outputs are $6, 11, k, 21$ for consecutive inputs, the step is $5$, so $k = 16$. Check that the next known value also fits.",
      "一次函数在相等的步长上变化量相等。输入间隔均匀时，用相邻的两个已知值求出固定步长，再推到空白处。若连续输入对应的输出为 $6, 11, k, 21$，步长是 $5$，所以 $k = 16$。再检验下一个已知值是否也吻合。",
    ),
    hardTip: t(
      "If the inputs are unevenly spaced, a fixed output step does not exist, so compute the slope as output change over input change. Then multiply by the input gap to the blank. With $(2, 7)$, $(4, 13)$ and $(9, k)$: the slope is $3$, and five more inputs add $15$, so $k = 28$.",
      "输入间隔不均匀时，不存在固定的输出步长，所以要用输出变化除以输入变化求斜率，再乘到空白处的输入差。对 $(2, 7)$、$(4, 13)$ 和 $(9, k)$：斜率是 $3$，输入再加 $5$ 时输出增加 $15$，所以 $k = 28$。",
    ),
  },
  "sat-exam-interpreting-coefficients-of-lines-in-slope-intercept-form": {
    intro: t(
      "A librarian logs the books on a cart each day with $y = 5x + 40$, where $x$ counts days. The two numbers in the equation answer two different questions: how many books there were at the outset, and how many arrive each day.\n\nCheck: at $x = 0$ the model gives $5 \\times 0 + 40 = 40$ books, and one day later $45$, five more.\n\nIn this lesson we read the slope and the intercept of a line in context, with their units.",
      "图书管理员用 $y = 5x + 40$ 记录推车上每天的书数，$x$ 表示天数。方程里的两个数回答两个不同的问题：一开始有多少本书，以及每天增加多少本。\n\n检验：$x = 0$ 时模型给出 $5 \\times 0 + 40 = 40$ 本，一天后是 $45$ 本，多了五本。\n\n本课我们结合情境和单位，读懂直线的斜率和截距。",
    ),
    watch: t(
      "The constant is the start only when $x$ counts from the start. If $x$ is the year, as in $y = 5x - 9{,}960$, the constant is the value in year $0$, which has no meaning in the story.",
      "只有当 $x$ 从开始时刻算起时，常数才是起始量。若 $x$ 表示年份，如 $y = 5x - 9{,}960$，常数是第 $0$ 年的值，在情境中没有意义。",
    ),
    hardWatch: t(
      "A falling line gives a negative change: for $y = 120 - 8x$, over $5$ days $y$ changes by $-40$, so the amount drops by $40$, and the change is not $+40$.",
      "下降的直线变化量为负：对 $y = 120 - 8x$，$5$ 天内 $y$ 变化 $-40$，即减少 $40$，变化量不是 $+40$。",
    ),
    tip: t(
      "In $y = mx + b$, the constant $b$ is the output when $x = 0$, so in a story it is the amount at the start, in the output's units. In $y = 5x + 40$ for a stack of books over days, $40$ is the number of books at the outset. It is not a per-day change; that is $m$.",
      "在 $y = mx + b$ 中，常数 $b$ 是 $x = 0$ 时的输出，所以在情境中它是起始量，单位与输出相同。在书堆随天数变化的 $y = 5x + 40$ 中，$40$ 是一开始的书数。它不是每天的变化量，后者是 $m$。",
    ),
    hardTip: t(
      "The slope is the change in $y$ per unit of $x$, so the change over several units is the slope times their number. For $y = 5x + 40$, over $6$ days $y$ changes by $30$. A rising line gives a positive change. Adding the constant $b$ gives a final amount, which is not what is asked.",
      "斜率是 $x$ 每变化一个单位时 $y$ 的变化量，所以几个单位上的总变化就是斜率乘单位数。对 $y = 5x + 40$，$6$ 天内 $y$ 变化 $30$。上升的直线变化量为正。再加上常数 $b$ 得到的是最终的量，不是题目所问。",
    ),
  },
  "sat-exam-finding-equations-of-lines-using-slopes-and-points": {
    intro: t(
      "A ramp rises $3$ centimeters for every centimeter across, and a surveyor marks one point on it, $(2, 1)$. The slope and that single point pin the whole line down.\n\nCheck: $y = 3x - 5$ has slope $3$, and at $x = 2$ it gives $3 \\times 2 - 5 = 1$.\n\nIn this lesson we write the equation of a line from its slope and a point, or from two points.",
      "一条坡道横向每走 $1$ 厘米升高 $3$ 厘米，测量员在上面标出一点 $(2, 1)$。斜率和这一个点就确定了整条直线。\n\n检验：$y = 3x - 5$ 的斜率是 $3$，$x = 2$ 时得 $3 \\times 2 - 5 = 1$。\n\n本课我们由斜率和一点，或由两点，写出直线的方程。",
    ),
    watch: t(
      "A point with a negative coordinate needs parentheses: slope $-2$ through $(-3, 4)$ gives $4 = -2(-3) + b$, so $b = -2$, not $10$.",
      "坐标为负时要加括号：斜率 $-2$、过 $(-3, 4)$ 时，$4 = -2(-3) + b$，所以 $b = -2$，而不是 $10$。",
    ),
    hardWatch: t(
      "If the two points share an $x$-coordinate, as $(4, 1)$ and $(4, 9)$ do, the run is $0$ and there is no slope: the line is $x = 4$, which has no $y = mx + b$ form.",
      "如果两点横坐标相同，如 $(4, 1)$ 和 $(4, 9)$，横向变化为 $0$，没有斜率：直线是 $x = 4$，不能写成 $y = mx + b$。",
    ),
    tip: t(
      "Start from $y = mx + b$ with the given slope, substitute the point's coordinates, and solve for $b$. For slope $3$ through $(2, 1)$: $1 = 3(2) + b$, so $b = -5$ and $y = 3x - 5$. Substituting the coordinates in swapped positions is a typical cause of error.",
      "从带已知斜率的 $y = mx + b$ 出发，代入点的坐标，解出 $b$。斜率为 $3$、过 $(2, 1)$ 时：$1 = 3(2) + b$，所以 $b = -5$，$y = 3x - 5$。把坐标代反是常见的错因。",
    ),
    hardTip: t(
      "With two points, first find the slope, $m = \\frac{y_2 - y_1}{x_2 - x_1}$, keeping the order the same on top and bottom. Then use either point to find $b$. Through $(1, 2)$ and $(3, 8)$: $m = 3$, and $2 = 3 + b$ gives $b = -1$, so $y = 3x - 1$.",
      "已知两点时，先求斜率 $m = \\frac{y_2 - y_1}{x_2 - x_1}$，分子分母的顺序要一致。再用任一点求 $b$。过 $(1, 2)$ 和 $(3, 8)$：$m = 3$，由 $2 = 3 + b$ 得 $b = -1$，所以 $y = 3x - 1$。",
    ),
  },
  "sat-exam-graphs-of-linear-equations-in-slope-intercept-form": {
    intro: t(
      "A designer sketches the line $y = 3x - 2$ before plotting it. Without computing a single point beyond the axis, the equation already says which way the line tilts and where it meets the $y$-axis.\n\nCheck: at $x = 0$, $y = -2$, below the origin; at $x = 1$, $y = 1$, higher, so the line rises.\n\nIn this lesson we read the shape of a line's graph from its slope and intercept, and shift lines up and down.",
      "设计师在画图之前先勾画直线 $y = 3x - 2$。不必多算一个点，方程就已经说明了直线向哪边倾斜、在哪里与 $y$ 轴相交。\n\n检验：$x = 0$ 时 $y = -2$，在原点下方；$x = 1$ 时 $y = 1$，更高，所以直线上升。\n\n本课我们由斜率和截距读出直线图象的样子，并把直线上下平移。",
    ),
    watch: t(
      "A slope of $0$ neither rises nor falls: $y = 0x + 4$, that is $y = 4$, is a horizontal line through $(0, 4)$.",
      "斜率为 $0$ 的直线既不上升也不下降：$y = 0x + 4$ 即 $y = 4$，是过 $(0, 4)$ 的水平直线。",
    ),
    hardWatch: t(
      "A shift to the right is not a shift up: moving $y = 3x - 2$ right by $1$ gives $y = 3(x - 1) - 2 = 3x - 5$, which is the same as moving it down by $3$.",
      "向右平移不是向上平移：把 $y = 3x - 2$ 向右移 $1$，得 $y = 3(x - 1) - 2 = 3x - 5$，相当于向下移 $3$。",
    ),
    tip: t(
      "Read two facts from $y = mx + b$. A negative $m$ means the line falls from left to right, and a positive one means it rises. The value $b$ tells where it crosses the $y$-axis: above the origin when positive, below when negative. So $y = 3x - 2$ rises and crosses below the origin.",
      "从 $y = mx + b$ 读出两件事。$m$ 为负表示直线从左到右下降，为正表示上升。$b$ 说明它与 $y$ 轴的交点：为正在原点上方，为负在原点下方。所以 $y = 3x - 2$ 上升，并在原点下方与 $y$ 轴相交。",
    ),
    hardTip: t(
      "Shifting a line vertically changes only $b$: up by $d$ adds $d$ to the constant, and the slope stays. Write the new equation, then substitute the point's $x$-coordinate. Shifting $y = 3x - 2$ up $5$ gives $y = 3x + 3$, whose value at $x = 2$ is $9$. Do not change the input by the shift.",
      "直线竖直平移只改变 $b$：向上移 $d$，常数就加 $d$，斜率不变。写出新方程，再代入点的 $x$ 坐标。把 $y = 3x - 2$ 上移 $5$，得 $y = 3x + 3$，它在 $x = 2$ 处的值是 $9$。不要用平移量去改变输入。",
    ),
  },
  "sat-exam-constructing-and-analyzing-slope-intercept-equations": {
    intro: t(
      "A budget says that $4$ notebooks and $5$ pens cost $20$ dollars, written $4x + 5y = 20$. To see how pens trade against notebooks, rewrite the equation so that $y$ stands alone.\n\nCheck: $y = -\\frac{4}{5}x + 4$; at $x = 5$ it gives $y = 0$, and $4 \\times 5 + 5 \\times 0 = 20$.\n\nIn this lesson we rewrite $ax + by = c$ in slope-intercept form and read its slope and intercept.",
      "一份预算写着 $4$ 本笔记本和 $5$ 支笔共 $20$ 美元，即 $4x + 5y = 20$。要看出笔和笔记本如何此消彼长，就把方程改写成 $y$ 单独在一边。\n\n检验：$y = -\\frac{4}{5}x + 4$；$x = 5$ 时 $y = 0$，而 $4 \\times 5 + 5 \\times 0 = 20$。\n\n本课我们把 $ax + by = c$ 改写成斜截式，读出它的斜率和截距。",
    ),
    watch: t(
      "Divide every term, not only the right side: $3x + 2y = 7$ becomes $y = -\\frac{3}{2}x + \\frac{7}{2}$, and writing $y = -3x + \\frac{7}{2}$ leaves the slope undivided.",
      "每一项都要除，不只是右边：$3x + 2y = 7$ 变为 $y = -\\frac{3}{2}x + \\frac{7}{2}$，写成 $y = -3x + \\frac{7}{2}$ 就是斜率没有除。",
    ),
    hardWatch: t(
      "With no $y$ term at all, as in $3x = 12$, there is no $y$-intercept: the line is the vertical line $x = 4$.",
      "如果根本没有 $y$ 项，如 $3x = 12$，就没有 $y$ 截距：这条直线是竖直线 $x = 4$。",
    ),
    tip: t(
      "To read a slope from $ax + by = c$, solve for $y$: move the $x$ term across, then divide every term by $y$'s coefficient. The number multiplying $x$ is the slope. For $4x + 5y = 20$: $y = -\\frac{4}{5}x + 4$. The sign flips on moving across; forgetting that is the common wrong answer.",
      "要从 $ax + by = c$ 读出斜率，就解出 $y$：把 $x$ 项移过去，再把每一项除以 $y$ 的系数，$x$ 前的数就是斜率。对 $4x + 5y = 20$：$y = -\\frac{4}{5}x + 4$。移项时符号改变，忘了这一点就会得到常见的错误答案。",
    ),
    hardTip: t(
      "The $y$-intercept occurs where $x = 0$, so delete the $x$ term and solve what remains. For $4x + 5y = 20$: $5y = 20$, so $y = 4$. The right-hand number alone is not the intercept unless $y$'s coefficient is $1$; dividing by that coefficient is the required step.",
      "$y$ 轴截距出现在 $x = 0$ 处，所以去掉 $x$ 项，解剩下的部分。对 $4x + 5y = 20$：$5y = 20$，所以 $y = 4$。除非 $y$ 的系数为 $1$，否则右边的数本身并不是截距；必须除以这个系数。",
    ),
  },
  "sat-exam-properties-of-lines-given-in-standard-or-general-form": {
    intro: t(
      "A garden bed is fenced off by two walls meeting at a right angle and a straight path, the line $5x + 2y = 30$. Where the path meets each wall decides the size of the bed.\n\nCheck: the path meets the $x$-axis at $(6, 0)$, since $5 \\times 6 = 30$, and the $y$-axis at $(0, 15)$, since $2 \\times 15 = 30$.\n\nIn this lesson we find the intercepts of a line in standard form and use them, for example for the triangle it cuts off.",
      "一块花圃由两面成直角的墙和一条笔直的小路围成，小路是直线 $5x + 2y = 30$。小路与两面墙的交点决定了花圃的大小。\n\n检验：小路与 $x$ 轴交于 $(6, 0)$，因为 $5 \\times 6 = 30$；与 $y$ 轴交于 $(0, 15)$，因为 $2 \\times 15 = 30$。\n\n本课我们求一般式直线的截距，并加以运用，例如求它截出的三角形。",
    ),
    watch: t(
      "The intercept need not be a whole number: for $4x + 3y = 10$, setting $y = 0$ gives $x = \\frac{5}{2}$, so the point is $\\left(\\frac{5}{2}, 0\\right)$.",
      "截距不一定是整数：对 $4x + 3y = 10$，令 $y = 0$ 得 $x = \\frac{5}{2}$，所以这个点是 $\\left(\\frac{5}{2}, 0\\right)$。",
    ),
    hardWatch: t(
      "A negative intercept is still a leg of positive length: $3x - 2y = 12$ meets the axes at $(4, 0)$ and $(0, -6)$, and the triangle's area is $\\frac{1}{2} \\times 4 \\times 6 = 12$.",
      "截距为负时，直角边的长度仍为正：$3x - 2y = 12$ 与坐标轴交于 $(4, 0)$ 和 $(0, -6)$，三角形面积为 $\\frac{1}{2} \\times 4 \\times 6 = 12$。",
    ),
    tip: t(
      "The $x$-intercept is where a line meets the horizontal axis, so set $y = 0$ and solve; write the result as a point with zero second coordinate. For $5x + 2y = 30$: $5x = 30$, so the point is $(6, 0)$. Swapping the coordinates, or setting $x = 0$, gives the wrong point.",
      "$x$ 轴截距是直线与水平轴的交点，所以令 $y = 0$ 并求解，结果写成第二个坐标为零的点。对 $5x + 2y = 30$：$5x = 30$，所以这个点是 $(6, 0)$。把坐标写反，或者令 $x = 0$，都会得到错误的点。",
    ),
    hardTip: t(
      "A line crossing both axes forms a right triangle with them. The two intercepts are its legs, so find each one, by setting $y = 0$ and then $x = 0$, and compute $\\frac{1}{2} \\cdot \\text{base} \\cdot \\text{height}$. For $5x + 2y = 30$: legs $6$ and $15$, area $45$. Forgetting the $\\frac{1}{2}$ is the trap.",
      "与两坐标轴都相交的直线和它们围成一个直角三角形。两个截距就是直角边，所以分别令 $y = 0$ 和 $x = 0$ 求出它们，再算 $\\frac{1}{2} \\cdot \\text{base} \\cdot \\text{height}$（底乘高的一半）。对 $5x + 2y = 30$：直角边为 $6$ 和 $15$，面积为 $45$。忘了 $\\frac{1}{2}$ 就落入陷阱。",
    ),
  },
  "sat-exam-analyzing-linear-equations-in-general-form": {
    intro: t(
      "Two rails are laid out as $2x + 5y = 7$ and $4x + 10y = 9$. An engineer wants to know, without drawing them, whether they run side by side and never meet.\n\nCheck: halving the second gives $2x + 5y = 4.5$, the same left side as the first with a different constant, so the rails are parallel.\n\nIn this lesson we compare lines in general form by their coefficients and use the slope to relate points on a line.",
      "两条铁轨铺设为 $2x + 5y = 7$ 和 $4x + 10y = 9$。工程师想不画图就知道它们是否平行、永不相交。\n\n检验：把第二个方程除以 $2$，得 $2x + 5y = 4.5$，左边与第一个相同而常数不同，所以两条铁轨平行。\n\n本课我们用系数比较一般式直线，并用斜率联系直线上的点。",
    ),
    watch: t(
      "Scaling by a negative number also keeps the slope: $-2x - 5y = 3$ is parallel to $2x + 5y = 7$, even though every sign changed.",
      "乘以负数也不改变斜率：$-2x - 5y = 3$ 与 $2x + 5y = 7$ 平行，尽管每个符号都变了。",
    ),
    hardWatch: t(
      "The run need not equal $b$: for $2x + 5y = 7$ through $(1, t)$ and $(3, s)$, the run is $2$, so $s = t - \\frac{4}{5}$ and $t - s = \\frac{4}{5}$.",
      "横向变化不一定等于 $b$：对 $2x + 5y = 7$ 上的 $(1, t)$ 和 $(3, s)$，横向变化为 $2$，所以 $s = t - \\frac{4}{5}$，$t - s = \\frac{4}{5}$。",
    ),
    tip: t(
      "The slope of $ax + by = c$ depends only on the ratio of $a$ to $b$. A parallel line has both coefficients scaled by the same number, while its constant must not scale by that number, or it would be the same line. For $2x + 5y = 7$, the line $4x + 10y = 9$ qualifies, but $4x + 10y = 14$ does not.",
      "$ax + by = c$ 的斜率只取决于 $a$ 与 $b$ 之比。平行线的两个系数按同一倍数放大，而常数不能按这个倍数放大，否则就是同一条直线。对 $2x + 5y = 7$，直线 $4x + 10y = 9$ 符合，$4x + 10y = 14$ 则不符合。",
    ),
    hardTip: t(
      "You need not find each $y$-coordinate. Since a line's slope equals rise over run, the change in $y$ between two points is the slope times the change in $x$. For $2x + 5y = 7$, the slope is $-\\frac{2}{5}$, and moving right by $5$ lowers $y$ by $2$, so the earlier $y$ minus the later one is $2$. Watch the order of subtraction.",
      "不必求出每个 $y$ 坐标。斜率等于纵向变化除以横向变化，所以两点间 $y$ 的变化等于斜率乘 $x$ 的变化。对 $2x + 5y = 7$，斜率是 $-\\frac{2}{5}$，向右移 $5$ 时 $y$ 减少 $2$，所以前一个 $y$ 减后一个 $y$ 等于 $2$。注意相减的顺序。",
    ),
  },
  "sat-exam-constructing-linear-functions-using-slope-intercept-form": {
    intro: t(
      "A taxi meter shows $4$ dollars before the ride starts and $13$ dollars after $3$ miles. Those two readings are enough to write the whole fare rule.\n\nCheck: $f(x) = 3x + 4$ gives $f(0) = 4$ and $f(3) = 9 + 4 = 13$.\n\nIn this lesson we build a linear function from two of its values, with or without the value at zero.",
      "出租车计价器在起步前显示 $4$ 美元，行驶 $3$ 英里后显示 $13$ 美元。这两个读数足以写出整个计费规则。\n\n检验：$f(x) = 3x + 4$ 给出 $f(0) = 4$，$f(3) = 9 + 4 = 13$。\n\n本课我们由一次函数的两个值构造它，无论是否给出零处的值。",
    ),
    watch: t(
      "The slope can be a fraction: $f(0) = 2$ and $f(4) = 5$ give $m = \\frac{3}{4}$, so $f(x) = \\frac{3}{4}x + 2$.",
      "斜率可能是分数：$f(0) = 2$、$f(4) = 5$ 得 $m = \\frac{3}{4}$，所以 $f(x) = \\frac{3}{4}x + 2$。",
    ),
    hardWatch: t(
      "The known inputs can lie on opposite sides of zero: $f(-2) = 1$ and $f(4) = 13$ give $m = 2$, and stepping forward $2$ from $x = -2$ gives $f(0) = 1 + 4 = 5$.",
      "已知输入可能在零的两侧：$f(-2) = 1$、$f(4) = 13$ 得 $m = 2$，从 $x = -2$ 向前走 $2$，得 $f(0) = 1 + 4 = 5$。",
    ),
    tip: t(
      "The value at zero is the intercept, because $f(0) = b$. Use the other pair to find the slope: output change over input change. If $f(0) = 4$ and $f(3) = 13$, then $b = 4$, $m = \\frac{9}{3} = 3$, and $f(x) = 3x + 4$. Dividing by the wrong gap is the usual slip.",
      "零处的值就是截距，因为 $f(0) = b$。再用另一组数求斜率：输出变化除以输入变化。若 $f(0) = 4$、$f(3) = 13$，则 $b = 4$，$m = \\frac{9}{3} = 3$，$f(x) = 3x + 4$。除错了间隔是常见的疏漏。",
    ),
    hardTip: t(
      "Without the value at zero, get the slope from the two points, then walk back along the line to $x = 0$: $f(0) = f(a) - ma$. If $f(2) = 7$ and $f(6) = 19$: $m = 3$, so $f(0) = 7 - 6 = 1$. Be careful with signs when the slope is negative, since subtracting a negative adds.",
      "没有零处的值时，先由两点求斜率，再沿直线退回到 $x = 0$：$f(0) = f(a) - ma$。若 $f(2) = 7$、$f(6) = 19$：$m = 3$，所以 $f(0) = 7 - 6 = 1$。斜率为负时要注意符号，减去负数等于加。",
    ),
  },
  "sat-exam-parallel-lines": {
    intro: t(
      "The lanes of a running track are drawn parallel to a first line, $x + 2y = 5$. Every new lane line must climb at exactly the same rate as the first, or the lanes would narrow.\n\nCheck: $y = -\\frac{1}{2}x + 3$ has the same slope $-\\frac{1}{2}$ as $x + 2y = 5$, and its intercept differs, so it is a separate parallel line.\n\nIn this lesson we find the slope of a parallel line and the parallel line through a given point.",
      "跑道的各条分道线都与第一条直线 $x + 2y = 5$ 平行。每条新的分道线必须和第一条倾斜得完全一样，否则跑道会变窄。\n\n检验：$y = -\\frac{1}{2}x + 3$ 与 $x + 2y = 5$ 的斜率都是 $-\\frac{1}{2}$，截距不同，所以它是另一条平行线。\n\n本课我们求平行线的斜率，以及过已知点的平行线。",
    ),
    watch: t(
      "A line in the form $ax - by = c$ has a positive slope: $3x - 4y = 8$ gives $y = \\frac{3}{4}x - 2$, so its parallels have slope $\\frac{3}{4}$.",
      "形如 $ax - by = c$ 的直线斜率为正：$3x - 4y = 8$ 得 $y = \\frac{3}{4}x - 2$，所以它的平行线斜率为 $\\frac{3}{4}$。",
    ),
    hardWatch: t(
      "A vertical line has no slope to copy: the line parallel to $x = 3$ through $(5, 1)$ is $x = 5$, and it has no $y$-intercept at all.",
      "竖直线没有斜率可以照搬：与 $x = 3$ 平行且过 $(5, 1)$ 的直线是 $x = 5$，它根本没有 $y$ 截距。",
    ),
    tip: t(
      "Parallel lines have equal slopes. If the given line is in the form $ax + by = c$, rewrite it as $y = -\\frac{a}{b}x + \\frac{c}{b}$ and read the slope. For $4x + 7y = 21$, the slope is $-\\frac{4}{7}$, which any parallel line shares. A perpendicular's reciprocal, or a dropped minus sign, gives the wrong options.",
      "平行线的斜率相等。若给定直线形如 $ax + by = c$，把它改写成 $y = -\\frac{a}{b}x + \\frac{c}{b}$ 并读出斜率。对 $4x + 7y = 21$，斜率是 $-\\frac{4}{7}$，所有平行线都是这个斜率。错误选项来自取了垂线的倒数，或者丢了负号。",
    ),
    hardTip: t(
      "A parallel line has the known slope but a new intercept, so substitute its given point into $y = mx + b$ and solve for $b$. Parallel to $x + 2y = 5$ through $(4, 1)$: slope $-\\frac{1}{2}$, and $1 = -2 + b$ gives $b = 3$. The original line's intercept does not carry over.",
      "平行线斜率已知但截距不同，所以把给定的点代入 $y = mx + b$，解出 $b$。与 $x + 2y = 5$ 平行且过 $(4, 1)$ 时：斜率为 $-\\frac{1}{2}$，由 $1 = -2 + b$ 得 $b = 3$。原直线的截距不能照搬。",
    ),
  },
  "sat-exam-slopes-of-perpendicular-lines": {
    intro: t(
      "A carpenter checks that a shelf bracket meets the wall at a right angle. On a coordinate drawing, the wall edge has slope $\\frac{5}{4}$, and the bracket must have the one slope that makes a square corner with it.\n\nCheck: $\\frac{5}{4} \\times \\left(-\\frac{4}{5}\\right) = -1$, so the bracket's slope is $-\\frac{4}{5}$.\n\nIn this lesson we find the slope of a line perpendicular to a given slope or to a line in standard form.",
      "木匠检查搁板支架是否与墙成直角。在坐标图上，墙边的斜率是 $\\frac{5}{4}$，支架必须取唯一能与它构成直角的斜率。\n\n检验：$\\frac{5}{4} \\times \\left(-\\frac{4}{5}\\right) = -1$，所以支架的斜率是 $-\\frac{4}{5}$。\n\n本课我们求与已知斜率或一般式直线垂直的直线的斜率。",
    ),
    watch: t(
      "A slope of $0$ has no negative reciprocal: a line perpendicular to the horizontal line $y = 2$ is vertical, such as $x = 7$, and has no slope.",
      "斜率 $0$ 没有负倒数：与水平线 $y = 2$ 垂直的直线是竖直线，如 $x = 7$，没有斜率。",
    ),
    hardWatch: t(
      "With a decimal coefficient, write the slope as a fraction first: $0.5x + 2y = 3$ has slope $-\\frac{1}{4}$, so the perpendicular slope is $4$.",
      "系数是小数时先把斜率写成分数：$0.5x + 2y = 3$ 的斜率是 $-\\frac{1}{4}$，所以垂线斜率是 $4$。",
    ),
    tip: t(
      "Slopes of perpendicular lines multiply to $-1$, so flip the fraction and change the sign. The perpendicular slope to $\\frac{5}{4}$ is $-\\frac{4}{5}$, and to $-3$ it is $\\frac{1}{3}$. Doing only one of the two steps, the reciprocal or the sign, produces the tempting wrong choices.",
      "互相垂直的直线斜率之积为 $-1$，所以把分数倒过来并改变符号。与 $\\frac{5}{4}$ 垂直的斜率是 $-\\frac{4}{5}$，与 $-3$ 垂直的斜率是 $\\frac{1}{3}$。只做倒数或只改符号，就会得到诱人的错误选项。",
    ),
    hardTip: t(
      "If the line is in the form $ax - by = c$, first solve for $y$ to get its slope, then take the negative reciprocal. For $5x - 3y = 4$: $y = \\frac{5}{3}x - \\frac{4}{3}$, so the perpendicular slope is $-\\frac{3}{5}$. Mind the minus in front of $y$, which changes the sign of the slope.",
      "直线形如 $ax - by = c$ 时，先解出 $y$ 得到斜率，再取负倒数。对 $5x - 3y = 4$：$y = \\frac{5}{3}x - \\frac{4}{3}$，所以垂线斜率是 $-\\frac{3}{5}$。注意 $y$ 前面的负号，它会改变斜率的符号。",
    ),
  },
  "sat-exam-perpendicular-lines": {
    intro: t(
      "A new street must cross the avenue $y = 2x + 7$ at a right angle and pass a fountain at $(6, 1)$. The angle fixes the street's slope, and the fountain fixes where it runs.\n\nCheck: $y = -\\frac{1}{2}x + 4$ gives $-3 + 4 = 1$ at $x = 6$, and $2 \\times \\left(-\\frac{1}{2}\\right) = -1$.\n\nIn this lesson we write the equation of the line perpendicular to a given line through a given point.",
      "一条新街必须与大道 $y = 2x + 7$ 成直角相交，并经过位于 $(6, 1)$ 的喷泉。直角确定了街道的斜率，喷泉确定了它的位置。\n\n检验：$y = -\\frac{1}{2}x + 4$ 在 $x = 6$ 时得 $-3 + 4 = 1$，且 $2 \\times \\left(-\\frac{1}{2}\\right) = -1$。\n\n本课我们写出过已知点、与已知直线垂直的直线方程。",
    ),
    watch: t(
      "The point can lie on the given line itself: perpendicular to $y = 2x + 7$ through $(1, 9)$ gives $y = -\\frac{1}{2}x + \\frac{19}{2}$, crossing the avenue right at that point.",
      "这个点也可能就在已知直线上：与 $y = 2x + 7$ 垂直且过 $(1, 9)$，得 $y = -\\frac{1}{2}x + \\frac{19}{2}$，正好在这一点与大道相交。",
    ),
    hardWatch: t(
      "The run need not be a multiple of the slope's denominator: from $(3, 1)$ with slope $-\\frac{1}{2}$, a run of $-3$ adds $\\frac{3}{2}$, so $c = \\frac{5}{2}$.",
      "横向变化不一定是斜率分母的倍数：从 $(3, 1)$ 出发，斜率 $-\\frac{1}{2}$，横向移动 $-3$ 时增加 $\\frac{3}{2}$，所以 $c = \\frac{5}{2}$。",
    ),
    tip: t(
      "To write a perpendicular line, take the negative reciprocal of the given slope, substitute the point in $y = mx + b$ and solve for $b$. Perpendicular to $y = 2x + 7$ through $(6, 1)$: the slope is $-\\frac{1}{2}$ and $1 = -3 + b$, so $y = -\\frac{1}{2}x + 4$. The old intercept is irrelevant.",
      "写垂线方程时，取已知斜率的负倒数，把点代入 $y = mx + b$，解出 $b$。与 $y = 2x + 7$ 垂直且过 $(6, 1)$ 时：斜率为 $-\\frac{1}{2}$，$1 = -3 + b$，所以 $y = -\\frac{1}{2}x + 4$。原来的截距没有关系。",
    ),
    hardTip: t(
      "A point $(0, c)$ is the $y$-intercept, so $c$ is the same as $b$. Move along the perpendicular line from its known point to $x = 0$: the change in $y$ is the slope times the change in $x$. From $(6, 1)$ with slope $-\\frac{1}{2}$, a run of $-6$ adds $3$, so $c = 4$.",
      "点 $(0, c)$ 是 $y$ 轴上的点，所以 $c$ 就是 $b$。沿垂线从已知点移到 $x = 0$：$y$ 的变化等于斜率乘 $x$ 的变化。从 $(6, 1)$ 出发，斜率为 $-\\frac{1}{2}$，横向移动 $-6$ 时增加 $3$，所以 $c = 4$。",
    ),
  },
  "sat-exam-modeling-with-linear-functions": {
    intro: t(
      "A savings account opens with $150$ dollars and gains $6$ dollars every week, modeled by $f(x) = 150 + 6x$. The model answers both kinds of question: how much after a given time, and when a given amount is reached.\n\nCheck: after $9$ weeks, $150 + 6 \\times 9 = 204$; and $204$ is reached when $6x = 54$, at $x = 9$.\n\nIn this lesson we evaluate a linear model at a time and solve it for the time of a value.",
      "一个储蓄账户开户时有 $150$ 美元，每周增加 $6$ 美元，模型为 $f(x) = 150 + 6x$。这个模型能回答两类问题：一段时间后有多少，以及何时达到某个金额。\n\n检验：$9$ 周后为 $150 + 6 \\times 9 = 204$；而达到 $204$ 时 $6x = 54$，即 $x = 9$。\n\n本课我们在某个时刻计算一次模型的值，并由某个值解出时刻。",
    ),
    watch: t(
      "The input must be in the model's units: if $x$ counts weeks, the value after $21$ days uses $x = 3$, giving $150 + 18 = 168$, not $150 + 126$.",
      "输入必须用模型的单位：若 $x$ 以周计，$21$ 天后应代入 $x = 3$，得 $150 + 18 = 168$，而不是 $150 + 126$。",
    ),
    hardWatch: t(
      "The solved time may not be a whole number: $150 + 6x = 200$ gives $x = \\frac{25}{3}$, so a whole-week question needs $9$ weeks, the first week at or above $200$.",
      "解出的时间不一定是整数：$150 + 6x = 200$ 得 $x = \\frac{25}{3}$，若问整周数，需要 $9$ 周，即首次达到或超过 $200$ 的那一周。",
    ),
    tip: t(
      "Substitute the number of time units into the function, multiply by the rate, and add the start. For a bank balance $f(x) = 150 + 6x$ after $x$ weeks, the balance after $9$ weeks is $150 + 54 = 204$. Using only the rate times time, without the start, gives the amount gained.",
      "把时间单位数代入函数，乘变化率，再加初始值。对 $x$ 周后的存款 $f(x) = 150 + 6x$，$9$ 周后的余额是 $150 + 54 = 204$。只算变化率乘时间而不加初始值，得到的只是增加量。",
    ),
    hardTip: t(
      "Here the output is known and the time is not. Set the function equal to the value, subtract the start, then divide by the rate. For $f(x) = 150 + 6x$ and value $210$: $6x = 60$, so $x = 10$. Dividing the whole value by the rate ignores the start, and that is a tempting mistake.",
      "这里输出已知，时间未知。令函数等于这个值，减去初始值，再除以变化率。对 $f(x) = 150 + 6x$，值为 $210$ 时：$6x = 60$，所以 $x = 10$。把整个值除以变化率就忽略了初始值，这是个诱人的错误。",
    ),
  },
  "sat-exam-constructing-models-using-linear-functions": {
    intro: t(
      "A sapling is $80$ centimeters tall when planted and grows $6$ centimeters a month. A forester wants one formula that gives its height at any month.\n\nCheck: $f(x) = 80 + 6x$ gives $f(0) = 80$ at planting and $f(1) = 86$ a month later.\n\nIn this lesson we build a linear model from a start and a rate, or from two measurements.",
      "一棵树苗种下时高 $80$ 厘米，每月长 $6$ 厘米。林务员想要一个公式，给出任何一个月的高度。\n\n检验：$f(x) = 80 + 6x$ 在种下时给出 $f(0) = 80$，一个月后 $f(1) = 86$。\n\n本课我们由初始值和变化率，或由两次测量，构造一次模型。",
    ),
    watch: t(
      "A rate given per several units must be scaled down: growing $18$ centimeters every $3$ months is $6$ per month, so $f(x) = 80 + 6x$, not $80 + 18x$.",
      "按几个单位给出的变化率要先化成每单位：每 $3$ 个月长 $18$ 厘米，就是每月 $6$ 厘米，所以 $f(x) = 80 + 6x$，而不是 $80 + 18x$。",
    ),
    hardWatch: t(
      "The two measurements may come in the other order: $116$ at $x = 6$ and $104$ at $x = 4$ still give the rate $\\frac{116 - 104}{6 - 4} = 6$, as long as both differences keep the same order.",
      "两次测量也可能倒序给出：$x = 6$ 时 $116$，$x = 4$ 时 $104$，只要两个差的顺序一致，变化率仍是 $\\frac{116 - 104}{6 - 4} = 6$。",
    ),
    tip: t(
      "A start plus a constant change per unit has the form $f(x) = \\text{start} + \\text{rate} \\cdot x$. A tree $80$ centimeters tall that grows $6$ per month gives $f(x) = 80 + 6x$. Options that multiply start and rate together, or attach $x$ to the start, misread the description.",
      "初始值加每单位固定变化量，形式就是 $f(x) = \\text{start} + \\text{rate} \\cdot x$（初始值加上变化率乘以 $x$）。一棵 $80$ 厘米高、每月长 $6$ 厘米的树，就是 $f(x) = 80 + 6x$。把初始值和变化率相乘，或把 $x$ 放在初始值上的选项，都误读了描述。",
    ),
    hardTip: t(
      "With two later measurements, the start is not given. Divide the change in value by the elapsed time to get the rate, and then go back to time zero by subtracting the rate times the first time. For $104$ at $x = 4$ and $116$ at $x = 6$: rate $6$, start $80$. Using the first measured value as the start is wrong.",
      "只有后来的两次测量时，初始值并未给出。用数值变化除以经过的时间求变化率，再回推到时间零：减去变化率乘第一次的时间。$x = 4$ 时为 $104$，$x = 6$ 时为 $116$：变化率是 $6$，初始值是 $80$。把第一次测量值当成初始值是错的。",
    ),
  },
  "sat-exam-further-constructing-models-using-linear-functions": {
    intro: t(
      "A pump has already moved $50$ liters and moves $3$ liters every minute, but the schedule is written in hours. Before writing the model, the rate has to be put in the same unit as the time.\n\nCheck: $3 \\times 60 = 180$ liters per hour, so $P(h) = 50 + 180h$, and $P(1) = 230$ is $50$ plus $60$ minutes at $3$ liters.\n\nIn this lesson we build and use linear models whose rate and time come in different units.",
      "一台水泵已经抽了 $50$ 升水，每分钟抽 $3$ 升，但日程表是按小时写的。写模型之前，要先把变化率换成与时间相同的单位。\n\n检验：$3 \\times 60 = 180$ 升每小时，所以 $P(h) = 50 + 180h$，$P(1) = 230$ 正是 $50$ 加上 $60$ 分钟、每分钟 $3$ 升。\n\n本课我们构造并使用变化率与时间单位不同的一次模型。",
    ),
    watch: t(
      "Conversions can go the other way: a rate of $90$ liters per hour with time $t$ in minutes is $\\frac{90}{60} = 1.5$ liters per minute, so the model is $50 + 1.5t$.",
      "换算也可能反过来：每小时 $90$ 升、时间 $t$ 以分钟计时，每分钟是 $\\frac{90}{60} = 1.5$ 升，模型为 $50 + 1.5t$。",
    ),
    hardWatch: t(
      "Mixed times can also be written as a fraction of an hour: $20$ minutes and $1$ hour is $\\frac{4}{3}$ hours, and $180 \\times \\frac{4}{3} = 240$ liters, the same as $3 \\times 80$.",
      "混合的时间也可以写成小时的分数：$20$ 分钟加 $1$ 小时是 $\\frac{4}{3}$ 小时，$180 \\times \\frac{4}{3} = 240$ 升，与 $3 \\times 80$ 相同。",
    ),
    tip: t(
      "When the rate's unit differs from the variable's, convert first. A pump moving $3$ liters per minute, with time $h$ in hours, moves $180$ liters per hour. With $50$ liters already moved, $P(h) = 50 + 180h$. Options keeping $3h$ mix units, so they are too small by a factor of $60$.",
      "变化率的单位与变量的单位不同时，要先换算。水泵每分钟抽 $3$ 升，时间 $h$ 以小时计，则每小时抽 $180$ 升。已抽 $50$ 升时，$P(h) = 50 + 180h$。保留 $3h$ 的选项混用了单位，小了 $60$ 倍。",
    ),
    hardTip: t(
      "With a mix of minutes and hours, turn everything into the rate's unit, add the times, and then multiply by the rate; finally add the amount already done. A pump at $3$ liters per minute for $20$ minutes and a further $1$ hour runs $80$ minutes, moving $240$ liters; with $50$ earlier, $290$ in all.",
      "分钟和小时混在一起时，全部换算成变化率的单位，把时间相加，再乘变化率，最后加上已完成的量。水泵每分钟 $3$ 升，先运行 $20$ 分钟再运行 $1$ 小时，共 $80$ 分钟，抽 $240$ 升；加上之前的 $50$ 升，一共 $290$ 升。",
    ),
  },
  "sat-exam-interpreting-coefficients-of-linear-functions-in-context": {
    intro: t(
      "A jar of coins is modeled by $f(x) = 8x + 25$ after $x$ days. Each number in the formula has a job in the story, and a question about the jar is often a question about one of them.\n\nCheck: $f(0) = 25$ coins at the start, and $f(1) - f(0) = 33 - 25 = 8$ coins added in a day.\n\nIn this lesson we interpret the coefficients of a linear function and differences of its values in context.",
      "一罐硬币在 $x$ 天后的数量用 $f(x) = 8x + 25$ 表示。公式里的每个数在情境中都有自己的作用，关于罐子的问题往往就是关于其中某个数的问题。\n\n检验：开始时 $f(0) = 25$ 枚，一天内增加 $f(1) - f(0) = 33 - 25 = 8$ 枚。\n\n本课我们在情境中解释一次函数的系数及其函数值之差。",
    ),
    watch: t(
      "If the input is measured in larger units, the coefficient is per that unit: in $f(w) = 56w + 25$ with $w$ in weeks, $56$ is the coins added per week, which is $8$ per day.",
      "输入用较大的单位时，系数也是按那个单位：在 $f(w) = 56w + 25$ 中，$w$ 以周计，$56$ 是每周增加的硬币数，即每天 $8$ 枚。",
    ),
    hardWatch: t(
      "A gap of more than one unit scales the difference: $f(9) - f(6)$ is the change during $3$ days, which is $3 \\times 8 = 24$, not the slope $8$.",
      "输入相差不止一个单位时，差也随之放大：$f(9) - f(6)$ 是 $3$ 天内的变化量，即 $3 \\times 8 = 24$，而不是斜率 $8$。",
    ),
    tip: t(
      "The coefficient of $x$ is the change in output for each extra unit of input, carrying the units of output per input. In $f(x) = 8x + 25$ for a pile of coins after $x$ days, the $8$ is how many coins are added each day. It is not the initial pile, which is the constant.",
      "$x$ 的系数是输入每增加一个单位时输出的变化，单位是“输出每输入”。在 $x$ 天后硬币堆的模型 $f(x) = 8x + 25$ 中，$8$ 是每天增加的硬币数。它不是最初的数量，那是常数项。",
    ),
    hardTip: t(
      "A difference such as $f(a + 1) - f(a)$ compares consecutive inputs, so it is the change during one unit of time. For a linear function, that equals the slope, wherever you begin. With $f(x) = 8x + 25$, the difference $f(7) - f(6)$ is the gain during one day, namely $8$, and not a total.",
      "像 $f(a + 1) - f(a)$ 这样的差比较的是相邻的输入，所以它是一个时间单位内的变化。对一次函数，无论从哪里开始，它都等于斜率。对 $f(x) = 8x + 25$，$f(7) - f(6)$ 是一天内的增加量，即 $8$，而不是总量。",
    ),
  },
  "sat-exam-interpreting-graphs-of-linear-functions": {
    intro: t(
      "A graph shows a tank's fuel against days, and the line crosses the vertical axis at $(0, 60)$. That single point already tells part of the tank's story before any change is measured.\n\nCheck: the point has $x = 0$, day zero, so the tank starts with $60$ units; a point such as $(2, 52)$ then shows a loss of $4$ a day.\n\nIn this lesson we interpret the intercept of a linear graph in context and find it from two points.",
      "一张图表示油箱燃料随天数的变化，直线与竖轴交于 $(0, 60)$。还没测量任何变化，这一个点就已经讲出了油箱的一部分情况。\n\n检验：这个点的 $x = 0$，即第零天，所以油箱一开始有 $60$ 个单位；再看 $(2, 52)$ 这样的点，就知道每天减少 $4$。\n\n本课我们在情境中解释一次函数图象的截距，并由两点求出它。",
    ),
    watch: t(
      "The horizontal intercept has a meaning too: a line through $(0, 60)$ and $(15, 0)$ says the tank runs empty after $15$ days.",
      "横轴截距也有含义：过 $(0, 60)$ 和 $(15, 0)$ 的直线表示油箱在 $15$ 天后用完。",
    ),
    hardWatch: t(
      "If the horizontal axis starts at a year such as $2010$ rather than at zero, the point where the line meets the drawn vertical axis is not the value at $x = 0$, so check the labels first.",
      "如果坐标轴从某个年份而不是零开始，直线与画出的纵轴的交点就不是 $x = 0$ 时的值：取交点之前先看坐标轴的标注。",
    ),
    tip: t(
      "The point where a line crosses the vertical axis has $x = 0$, so in context it is the value at the very start of the process. For a line of a tank's fuel against days, with crossing $(0, 60)$, there are $60$ units of fuel at day zero. It is not a rate of change.",
      "直线与竖轴的交点满足 $x = 0$，所以在情境中它表示过程刚开始时的值。对油箱燃料随天数变化的直线，若交点是 $(0, 60)$，则第零天有 $60$ 个单位的燃料。它不是变化率。",
    ),
    hardTip: t(
      "If the crossing is not shown, compute it from two points. Find the slope, then step back from the first point to $x = 0$ by subtracting slope times its $x$-coordinate. Through $(2, 68)$ and $(6, 84)$: the slope is $4$, and the value at $x = 0$ is $68 - 8 = 60$.",
      "如果图上没有直接给出交点，就用两点来算。先求斜率，再从第一个点退回到 $x = 0$：减去斜率乘它的 $x$ 坐标。过 $(2, 68)$ 和 $(6, 84)$ 时：斜率是 $4$，$x = 0$ 时的值为 $68 - 8 = 60$。",
    ),
  },
  "sat-exam-modeling-using-slope-intercept-form": {
    intro: t(
      "A pencil is $190$ millimeters long and is sharpened down by $5$ millimeters each week. Its length shrinks steadily, so a line with a negative slope describes it.\n\nCheck: $y = 190 - 5x$ gives $190$ at $x = 0$ and $185$ a week later, $5$ shorter.\n\nIn this lesson we write a slope-intercept model for a quantity that shrinks, and solve it for the time to reach a length.",
      "一支铅笔长 $190$ 毫米，每周削短 $5$ 毫米。它的长度稳定地减少，所以用斜率为负的直线来描述。\n\n检验：$y = 190 - 5x$ 在 $x = 0$ 时为 $190$，一周后为 $185$，短了 $5$。\n\n本课我们为减少的量写出斜截式模型，并解出达到某个长度所需的时间。",
    ),
    watch: t(
      "A model holds only while it makes sense: $y = 190 - 5x$ gives $-10$ at $x = 40$, but a pencil cannot have negative length, so the model stops at $x = 38$.",
      "模型只在有意义时成立：$y = 190 - 5x$ 在 $x = 40$ 时得 $-10$，但铅笔长度不可能为负，所以模型到 $x = 38$ 为止。",
    ),
    hardWatch: t(
      "The time to reach a length need not be whole: $190 - 5x = 42$ gives $x = 29.6$ weeks, which is not one of the whole weeks.",
      "达到某个长度的时间不一定是整数：$190 - 5x = 42$ 得 $x = 29.6$ 周，不是整周数。",
    ),
    tip: t(
      "Identify the start and the change per unit, then decide the sign: a quantity that shrinks has a negative slope. A pencil $190$ millimeters long losing $5$ per week gives $y = 190 - 5x$. The start is the constant, and $x$ goes with the rate. A plus sign would have the pencil grow.",
      "找出起始量和每单位的变化，再确定符号：减少的量斜率为负。一支 $190$ 毫米长的铅笔每周减少 $5$ 毫米，就是 $y = 190 - 5x$。起始量是常数，$x$ 配变化率。若写成加号，铅笔反而变长了。",
    ),
    hardTip: t(
      "Set the model equal to the target amount and solve for time: subtract the target from the start, then divide by the rate. For $y = 190 - 5x$ and a length of $40$: $5x = 150$, so $x = 30$. Dividing the target by the rate, or the start by the rate, ignores what was already used.",
      "令模型等于目标量，求时间：用起始量减去目标量，再除以变化率。对 $y = 190 - 5x$，长度为 $40$ 时：$5x = 150$，所以 $x = 30$。用目标量或起始量直接除以变化率，都忽略了实际减少的部分。",
    ),
  },
  "sat-exam-solving-simple-systems-of-linear-equations": {
    intro: t(
      "A snack stand sells cups of juice and bags of popcorn, and each bag of popcorn costs $4$ dollars more than a cup of juice, $y = x + 4$. A second fact about one purchase, $2x + y = 10$, then fixes both prices.\n\nCheck: $x = 2$ and $y = 6$ satisfy $6 = 2 + 4$ and $2 \\times 2 + 6 = 10$.\n\nIn this lesson we solve a system by substitution when one equation already gives a variable.",
      "小吃摊卖果汁和爆米花，每袋爆米花比一杯果汁贵 $4$ 元，即 $y = x + 4$。再加上一次购买的信息 $2x + y = 10$，两种价格就都确定了。\n\n检验：$x = 2$、$y = 6$ 满足 $6 = 2 + 4$ 和 $2 \\times 2 + 6 = 10$。\n\n本课我们在一个方程已给出某个变量时，用代入法解方程组。",
    ),
    watch: t(
      "Keep the parentheses when the expression has a minus sign: putting $y = 3 - x$ into $5x - y = 9$ gives $5x - (3 - x) = 9$, so $6x = 12$; dropping them gives $4x = 12$.",
      "代入含减号的式子时要保留括号：把 $y = 3 - x$ 代入 $5x - y = 9$ 得 $5x - (3 - x) = 9$，所以 $6x = 12$；去掉括号会得到 $4x = 12$。",
    ),
    hardWatch: t(
      "The combination may need no solving: for $y = x + 4$ and $2x + y = 10$, the difference $y - x = 4$ comes straight from the first equation.",
      "所求的组合可能根本不用解：对 $y = x + 4$ 和 $2x + y = 10$，差 $y - x = 4$ 直接由第一个方程得出。",
    ),
    tip: t(
      "If one equation already gives $y$, substitute that expression for $y$ in the other, in parentheses, and solve for $x$. Then return for $y$. For $y = x + 4$ and $2x + y = 10$: $3x + 4 = 10$, so $x = 2$ and $y = 6$. A solution is the ordered pair, so check the order.",
      "一个方程已经给出 $y$ 时，把这个表达式加括号代入另一个方程，解出 $x$，再回头求 $y$。对 $y = x + 4$ 和 $2x + y = 10$：$3x + 4 = 10$，所以 $x = 2$，$y = 6$。解是有序数对，注意顺序。",
    ),
    hardTip: t(
      "To get a combination such as $x + y$, solve for both variables by substitution and then combine them. For $y = x + 4$ and $2x + y = 10$, you find $x = 2$ and $y = 6$, so $x + y = 8$. Answering with one variable only is the classic error.",
      "要求 $x + y$ 这样的组合，先用代入法求出两个变量，再组合。对 $y = x + 4$ 和 $2x + y = 10$，得 $x = 2$、$y = 6$，所以 $x + y = 8$。只回答一个变量是典型错误。",
    ),
  },
  "sat-exam-identifying-structure-in-systems-of-linear-equations": {
    intro: t(
      "At a bakery, $2$ muffins and $3$ rolls cost $7$ dollars, and $3$ muffins and $2$ rolls cost $8$. Someone wants only the price of one muffin and one roll together, and the pattern of the numbers gives it without either price.\n\nCheck: adding the two orders gives $5$ muffins and $5$ rolls for $15$ dollars, so one of each costs $3$.\n\nIn this lesson we use the structure of a system to find a combination such as $x + y$ or $x - y$ directly.",
      "面包店里 $2$ 个松饼和 $3$ 个面包卷共 $7$ 元，$3$ 个松饼和 $2$ 个面包卷共 $8$ 元。有人只想知道一个松饼加一个面包卷的价钱，数的规律不用求出单价就能给出答案。\n\n检验：两笔订单相加得 $5$ 个松饼和 $5$ 个面包卷共 $15$ 元，所以各一个共 $3$ 元。\n\n本课我们利用方程组的结构，直接求出 $x + y$ 或 $x - y$ 这样的组合。",
    ),
    watch: t(
      "Adding helps only when the sums of the coefficients match: $2x + 3y = 7$ and $4x + 2y = 10$ add to $6x + 5y = 17$, which is not a multiple of $x + y$, so solve fully instead.",
      "只有系数之和相同时相加才有用：$2x + 3y = 7$ 与 $4x + 2y = 10$ 相加得 $6x + 5y = 17$，不是 $x + y$ 的倍数，只能完整求解。",
    ),
    hardWatch: t(
      "If the question asks for $2x - 2y$ rather than $x - y$, double the result: from $x - y = 1$ the answer is $2$, not $1$.",
      "若问的是 $2x - 2y$ 而不是 $x - y$，结果要加倍：由 $x - y = 1$ 得答案 $2$，而不是 $1$。",
    ),
    tip: t(
      "If the coefficients swap between equations, adding them makes $x$ and $y$ share a coefficient. Then divide to reach $x + y$. For $2x + 3y = 7$ and $3x + 2y = 8$: $5x + 5y = 15$, so $x + y = 3$. You never need the individual values.",
      "如果两个方程的系数对调，相加后 $x$ 和 $y$ 的系数就相同，再相除就得到 $x + y$。对 $2x + 3y = 7$ 和 $3x + 2y = 8$：$5x + 5y = 15$，所以 $x + y = 3$。完全不必求出每个变量的值。",
    ),
    hardTip: t(
      "Subtracting the equations, rather than adding, leaves a multiple of $x - y$. Subtract so that $x$ stays positive and then divide. For $2x + 3y = 7$ and $3x + 2y = 8$: second minus first gives $x - y = 1$. Reversing the order would give the opposite sign, so note which equation comes first.",
      "把两个方程相减而不是相加，就剩下 $x - y$ 的倍数。相减时让 $x$ 的系数为正，再相除。对 $2x + 3y = 7$ 和 $3x + 2y = 8$：用第二个减第一个得 $x - y = 1$。顺序反了符号就相反，要留意谁减谁。",
    ),
  },
  "sat-exam-solving-systems-of-equations-using-addition-or-subtraction": {
    intro: t(
      "A puzzle card gives two clues about two numbers: twice the first plus five times the second is $18$, and three times the first minus five times the second is $2$. Because $5y$ appears with opposite signs, adding the clues removes it.\n\nCheck: $x = 4$ and $y = 2$ give $2 \\times 4 + 5 \\times 2 = 18$ and $3 \\times 4 - 5 \\times 2 = 2$.\n\nIn this lesson we add or subtract two equations to cancel a variable.",
      "一张谜题卡给出关于两个数的两条线索：第一个数的两倍加第二个数的五倍是 $18$，第一个数的三倍减第二个数的五倍是 $2$。因为 $5y$ 的符号相反，两条线索相加就能把它消去。\n\n检验：$x = 4$、$y = 2$ 使 $2 \\times 4 + 5 \\times 2 = 18$，$3 \\times 4 - 5 \\times 2 = 2$。\n\n本课我们通过两个方程相加或相减来消去一个变量。",
    ),
    watch: t(
      "Subtracting changes the sign of every term of the second equation, its right side included: $(4x + 2y) - (3x + 2y) = 10 - (-5)$ gives $x = 15$, not $5$.",
      "相减会改变第二个方程每一项的符号，右边也不例外：$(4x + 2y) - (3x + 2y) = 10 - (-5)$ 得 $x = 15$，而不是 $5$。",
    ),
    hardWatch: t(
      "If the matching coefficients sit on $x$, subtracting removes $x$ instead: $3x + 4y = 10$ minus $3x + y = 4$ gives $3y = 6$, so $y = 2$ directly.",
      "如果相同的系数在 $x$ 上，相减消去的就是 $x$：$3x + 4y = 10$ 减去 $3x + y = 4$ 得 $3y = 6$，直接得 $y = 2$。",
    ),
    tip: t(
      "If one variable has opposite coefficients in the two equations, adding them cancels it. Then solve the single equation that remains. For $2x + 5y = 1$ and $3x - 5y = 19$: $5x = 20$, so $x = 4$. Check the signs first, since opposites are added, not subtracted.",
      "如果某个变量在两个方程中系数相反，相加就能消去它，再解剩下的方程。对 $2x + 5y = 1$ 和 $3x - 5y = 19$：$5x = 20$，所以 $x = 4$。先看符号，相反的系数要相加，而不是相减。",
    ),
    hardTip: t(
      "If a variable has identical coefficients, subtract one equation from the other to cancel it, subtracting every term. Then substitute the result to find the other variable. For $4x + 2y = 10$ and $3x + 2y = 7$: $x = 3$, then $9 + 2y = 7$, so $y = -1$. Remember that $y$ is what is requested.",
      "如果某个变量系数相同，就用一个方程减去另一个来消去它，每一项都要减。再把结果代入，求另一个变量。对 $4x + 2y = 10$ 和 $3x + 2y = 7$：$x = 3$，然后 $9 + 2y = 7$，所以 $y = -1$。记住题目要的是 $y$。",
    ),
  },
  "sat-exam-solving-systems-of-equations-using-elimination": {
    intro: t(
      "A shop sells $3$ notebooks and $4$ pens for $11$ dollars, and $1$ notebook and $1$ pen for $3$ dollars. No coefficients match yet, but four copies of the second purchase line up the pens.\n\nCheck: $x = 1$ and $y = 2$ give $3 + 8 = 11$ and $1 + 2 = 3$.\n\nIn this lesson we multiply one or both equations so that a variable cancels.",
      "商店里 $3$ 本笔记本和 $4$ 支笔共 $11$ 元，$1$ 本笔记本和 $1$ 支笔共 $3$ 元。现在系数还不相同，但把第二笔购买乘 $4$ 就能让笔的系数对齐。\n\n检验：$x = 1$、$y = 2$ 使 $3 + 8 = 11$，$1 + 2 = 3$。\n\n本课我们把一个或两个方程乘上适当的数，使一个变量消去。",
    ),
    watch: t(
      "When the matched coefficients have opposite signs, add instead of subtracting: $2x + 3y = 12$ and $5x - 3y = 9$ add to $7x = 21$, so $x = 3$.",
      "对齐后的系数符号相反时，要相加而不是相减：$2x + 3y = 12$ 与 $5x - 3y = 9$ 相加得 $7x = 21$，所以 $x = 3$。",
    ),
    hardWatch: t(
      "Choose the variable with the smaller common multiple: for $6x + 5y = 17$ and $4x + 3y = 11$, matching $x$ needs $12$ and matching $y$ needs $15$; both work, but $12$ keeps the numbers smaller.",
      "选公倍数较小的变量来消：对 $6x + 5y = 17$ 和 $4x + 3y = 11$，对齐 $x$ 需要 $12$，对齐 $y$ 需要 $15$；两种都可以，但 $12$ 让数更小。",
    ),
    tip: t(
      "When coefficients do not line up, multiply one equation so a variable's coefficients match, then subtract. For $3x + 4y = 11$ and $x + y = 3$, multiply the second by $4$: $4x + 4y = 12$. Subtracting gives $x = 1$. Multiply every term, including the right side, or the answer will be off.",
      "系数对不上时，把一个方程乘一个数，使某个变量的系数相同，再相减。对 $3x + 4y = 11$ 和 $x + y = 3$，把第二个方程乘 $4$：$4x + 4y = 12$。相减得 $x = 1$。每一项都要乘，包括右边，否则答案就错了。",
    ),
    hardTip: t(
      "Sometimes both equations must be multiplied. Scale each so that one variable's coefficient becomes the least common multiple, then subtract. For $3x + 2y = 8$ and $2x + 3y = 7$, use $3$ and $2$: $9x + 6y = 24$ and $4x + 6y = 14$, so $5x = 10$ and $x = 2$. A result of zero can be correct.",
      "有时两个方程都要乘。分别放大，使某个变量的系数成为最小公倍数，再相减。对 $3x + 2y = 8$ 和 $2x + 3y = 7$，分别乘 $3$ 和 $2$：$9x + 6y = 24$，$4x + 6y = 14$，所以 $5x = 10$，$x = 2$。结果为零也可能是对的。",
    ),
  },
  "sat-exam-modeling-word-problems-with-systems-of-linear-equations": {
    intro: t(
      "A theater club sells $30$ seats, some at $8$ dollars and the rest at $3$, and takes in $160$ dollars. Two facts, the count and the money, become two equations.\n\nCheck: $14$ seats at $8$ and $16$ at $3$ make $30$ seats and $112 + 48 = 160$ dollars.\n\nIn this lesson we turn a story into a system of two linear equations and solve it.",
      "戏剧社卖出 $30$ 个座位，一部分每个 $8$ 元，其余每个 $3$ 元，共收入 $160$ 元。数量和钱数这两条信息就成了两个方程。\n\n检验：$14$ 个 $8$ 元座位和 $16$ 个 $3$ 元座位共 $30$ 个，钱数是 $112 + 48 = 160$ 元。\n\n本课我们把情境写成二元一次方程组并求解。",
    ),
    watch: t(
      "The second total may count something other than money: if a table seats $4$ and a bench seats $2$, and $10$ pieces seat $32$ people, then $t + b = 10$ counts pieces and $4t + 2b = 32$ counts people.",
      "第二个总量不一定是钱：若一张桌子坐 $4$ 人、一条长凳坐 $2$ 人，$10$ 件家具共坐 $32$ 人，则 $t + b = 10$ 数的是家具，$4t + 2b = 32$ 数的是人。",
    ),
    hardWatch: t(
      "Answer for the item the question names: above, $x = 14$ counts the $8$-dollar seats, so a question about the $3$-dollar seats needs $30 - 14 = 16$.",
      "要回答题目所问的那种物品：上例中 $x = 14$ 是 $8$ 元座位的个数，若问 $3$ 元座位，答案是 $30 - 14 = 16$。",
    ),
    tip: t(
      "A story with counts and money gives two equations: one that adds the counts, $x + y = n$, and one that adds price times count. For $30$ seats, at $8$ and $3$ dollars, raising $160$ dollars: $x + y = 30$ and $8x + 3y = 160$. Mixing prices into the count equation is the usual error.",
      "有数量也有金额的情境给出两个方程：一个把数量相加，$x + y = n$；一个把单价乘数量相加。$30$ 个座位，票价 $8$ 和 $3$ 美元，收入 $160$ 美元：$x + y = 30$，$8x + 3y = 160$。把单价写进数量方程是常见错误。",
    ),
    hardTip: t(
      "To solve the system, write $y = n - x$ from the count equation and substitute into the money equation. For $x + y = 30$ and $8x + 3y = 160$: $8x + 90 - 3x = 160$, so $5x = 70$ and $x = 14$. Make sure the answer describes the kind of item that the question names.",
      "解这个方程组时，由数量方程写出 $y = n - x$，代入金额方程。对 $x + y = 30$ 和 $8x + 3y = 160$：$8x + 90 - 3x = 160$，所以 $5x = 70$，$x = 14$。确认答案对应的是题目所问的那种物品。",
    ),
  },
  "sat-exam-solving-problems-with-systems-of-linear-equations": {
    intro: t(
      "At a fair, $4$ adult passes and $3$ child passes cost $25$ dollars, and $3$ adult passes and $2$ child passes cost $18$. Comparing the two purchases reveals each price.\n\nCheck: $a = 4$ and $b = 3$ give $16 + 9 = 25$ and $12 + 6 = 18$.\n\nIn this lesson we find prices and totals from two purchases.",
      "游园会上 $4$ 张成人票和 $3$ 张儿童票共 $25$ 元，$3$ 张成人票和 $2$ 张儿童票共 $18$ 元。比较这两笔购买就能得出每种票价。\n\n检验：$a = 4$、$b = 3$ 使 $16 + 9 = 25$，$12 + 6 = 18$。\n\n本课我们由两笔购买求出单价和总价。",
    ),
    watch: t(
      "Subtracting gives one price only when the purchases differ by a single item: $4a + 3b = 25$ minus $3a + 2b = 18$ gives $a + b = 7$, the cost of one of each, not $a$.",
      "只有两笔购买只差一件物品时，相减才得到单价：$4a + 3b = 25$ 减去 $3a + 2b = 18$ 得 $a + b = 7$，这是各买一件的价钱，不是 $a$。",
    ),
    hardWatch: t(
      "Read the combination asked for: two of the first and one of the second is $2a + b$, which is $11$ when $a = 4$ and $b = 3$.",
      "看清所问的组合：两件第一种加一件第二种是 $2a + b$，当 $a = 4$、$b = 3$ 时为 $11$。",
    ),
    tip: t(
      "Compare the two purchases. If one has exactly one more of an item and otherwise matches, the price of that item is the difference in totals. If not, multiply the equations to match one item, then subtract. For $4a + 3b = 25$ and $3a + 2b = 18$, doubling and tripling gives $a = 4$.",
      "比较两次购买。如果其中一次恰好多买了一件某物品，其余相同，那么差价就是这件物品的价格。否则就把方程放大，使某种物品的数量相同，再相减。对 $4a + 3b = 25$ 和 $3a + 2b = 18$，分别乘 $2$ 和 $3$ 后得 $a = 4$。",
    ),
    hardTip: t(
      "The total for one of each needs both prices. Find the first by comparing or eliminating, then substitute it into either purchase to find the second, and add. With $4a + 3b = 25$ and $3a + 2b = 18$: $a = 4$, then $b = 3$, so one of each costs $7$. Reporting a single price is the trap.",
      "各买一件的总价需要两个价格。先通过比较或消元求出一个，再代入任一次购买求出另一个，然后相加。对 $4a + 3b = 25$ 和 $3a + 2b = 18$：$a = 4$，$b = 3$，各买一件共 $7$ 美元。只回答一个价格就落入了陷阱。",
    ),
  },
  "sat-exam-solving-problems-with-systems-of-linear-equations-in-standard-form": {
    intro: t(
      "A coach buys $3$ balls and $2$ cones for $12$ dollars, and $7$ balls and $4$ cones for $26$. The cone counts, $2$ and $4$, are a simple multiple of each other.\n\nCheck: $x = 2$ and $y = 3$ give $6 + 6 = 12$ and $14 + 12 = 26$.\n\nIn this lesson we solve systems in standard form by scaling one equation, and evaluate new expressions from the solution.",
      "教练买 $3$ 个球和 $2$ 个锥桶花 $12$ 元，买 $7$ 个球和 $4$ 个锥桶花 $26$ 元。锥桶的个数 $2$ 和 $4$ 恰好成倍数关系。\n\n检验：$x = 2$、$y = 3$ 使 $6 + 6 = 12$，$14 + 12 = 26$。\n\n本课我们把一个方程乘上适当的数来解一般式方程组，并用解求新的式子的值。",
    ),
    watch: t(
      "Scale the right side too: doubling $3x + 2y = 12$ gives $6x + 4y = 24$; writing $6x + 4y = 12$ and subtracting it from $7x + 4y = 26$ would give $x = 14$.",
      "右边也要乘：把 $3x + 2y = 12$ 乘 $2$ 得 $6x + 4y = 24$；若写成 $6x + 4y = 12$ 再从 $7x + 4y = 26$ 中减去，会得到 $x = 14$。",
    ),
    hardWatch: t(
      "Sometimes the new expression is a sum of the equations: $10x + 6y$ is $(3x + 2y) + (7x + 4y) = 12 + 26 = 38$, which agrees with $x = 2$ and $y = 3$.",
      "有时新的式子恰是两个方程之和：$10x + 6y = (3x + 2y) + (7x + 4y) = 12 + 26 = 38$，与 $x = 2$、$y = 3$ 一致。",
    ),
    tip: t(
      "Look for a coefficient that is a simple multiple of its partner: multiply that equation so they match, then subtract. For $3x + 2y = 12$ and $7x + 4y = 26$, double the first and subtract: $x = 2$. Only one equation needs to be multiplied here, and all of its terms must be scaled.",
      "找一个恰好是另一方程对应系数简单倍数的系数：把方程相应放大，使它们相同，再相减。对 $3x + 2y = 12$ 和 $7x + 4y = 26$，把第一个乘 $2$ 再相减：$x = 2$。这里只需放大一个方程，但它的每一项都要乘。",
    ),
    hardTip: t(
      "A new expression such as $ax + by$ does not match either equation, so find both variables and substitute. For $3x + 2y = 12$ and $7x + 4y = 26$: $x = 2$ and $y = 3$, so $3x + 4y = 18$. Adjusting a given right-hand side by guesswork rarely gives the correct total.",
      "$ax + by$ 这样的新表达式与两个方程都不一致，所以要求出两个变量再代入。对 $3x + 2y = 12$ 和 $7x + 4y = 26$：$x = 2$，$y = 3$，所以 $3x + 4y = 18$。凭猜测调整右边的数很难得到正确结果。",
    ),
  },
  "sat-exam-the-intersection-of-two-lines": {
    intro: t(
      "Two hiking paths are drawn on a map grid as $y = 2x + 1$ and $y = -x + 7$. Where they cross is the one point that lies on both lines.\n\nCheck: $(2, 5)$ gives $2 \\times 2 + 1 = 5$ and $-2 + 7 = 5$.\n\nIn this lesson we find the point where two lines meet.",
      "地图网格上两条步道画成 $y = 2x + 1$ 和 $y = -x + 7$。它们的交点就是同时在两条直线上的那一点。\n\n检验：$(2, 5)$ 使 $2 \\times 2 + 1 = 5$，$-2 + 7 = 5$。\n\n本课我们求两条直线的交点。",
    ),
    watch: t(
      "A vertical line has no $y = mx + b$ form: $x = 3$ meets $y = 2x - 1$ at $(3, 5)$, found by putting $x = 3$ into the other line.",
      "竖直的直线不能写成 $y = mx + b$：$x = 3$ 与 $y = 2x - 1$ 交于 $(3, 5)$，只需把 $x = 3$ 代入另一条直线。",
    ),
    hardWatch: t(
      "Evaluate exactly the combination asked: for the point $(2, 5)$, the product $ab$ is $10$, while the sum $a + b$ is $7$.",
      "所问的组合要算对：对点 $(2, 5)$，积 $ab$ 是 $10$，而和 $a + b$ 是 $7$。",
    ),
    tip: t(
      "Two lines meet where they share both coordinates. Set the right sides equal, solve for $x$, then substitute into either line for $y$. For $y = 2x + 1$ and $y = -x + 7$: $3x = 6$, so the point is $(2, 5)$. Check the other line, since a pair fitting only one line is a typical wrong option.",
      "两条直线的交点同时满足两个方程。令右边相等，解出 $x$，再代入任一直线求 $y$。对 $y = 2x + 1$ 和 $y = -x + 7$：$3x = 6$，交点是 $(2, 5)$。再用另一条直线检验，只满足一条直线的点是典型的错误选项。",
    ),
    hardTip: t(
      "Naming the intersection $(a, b)$ changes only the final step: find the point as usual and then evaluate the combination. For $y = 2x + 1$ and $y = -x + 7$, we have $a = 2$ and $b = 5$, so $a + b = 7$. Do not stop after finding $a$; this is what the distractors expect.",
      "把交点记作 $(a, b)$ 只改变最后一步：照常求出交点，再算所要的组合。对 $y = 2x + 1$ 和 $y = -x + 7$，$a = 2$、$b = 5$，所以 $a + b = 7$。不要求出 $a$ 就停下，干扰项等的就是这一步。",
    ),
  },
  "sat-exam-the-relationship-between-systems-of-linear-equations-and-graphs": {
    intro: t(
      "Two runners' distances are graphed as $y = 3x + 1$ and $y = 3x + 4$: the same speed with different head starts, so the graphs never meet.\n\nCheck: at every $x$ the second is $3$ more than the first, since $(3x + 4) - (3x + 1) = 3$.\n\nIn this lesson we tell from slopes and intercepts how two lines relate, and read the solution of a graphed system.",
      "两名跑步者的路程画成 $y = 3x + 1$ 和 $y = 3x + 4$：速度相同而起点不同，所以图像永不相交。\n\n检验：对每个 $x$，第二个都比第一个多 $3$，因为 $(3x + 4) - (3x + 1) = 3$。\n\n本课我们由斜率和截距判断两条直线的关系，并读出图像所示方程组的解。",
    ),
    watch: t(
      "Write both lines as $y = mx + b$ before comparing slopes: $2x + y = 5$ has slope $-2$, not $2$, so it crosses $y = 2x + 1$ exactly once.",
      "比较斜率前先把两条直线都写成 $y = mx + b$：$2x + y = 5$ 的斜率是 $-2$，不是 $2$，所以它与 $y = 2x + 1$ 恰好相交一次。",
    ),
    hardWatch: t(
      "A vertical line fixes $x$ the way a horizontal one fixes $y$: $x = 4$ and $y = 3x - 7$ cross where $y = 5$, at $(4, 5)$.",
      "竖直直线固定 $x$，就像水平直线固定 $y$：$x = 4$ 与 $y = 3x - 7$ 在 $y = 5$ 处相交，交点是 $(4, 5)$。",
    ),
    tip: t(
      "Compare slopes and intercepts to know how two lines relate. Different slopes mean they cross once; the same slope with different intercepts means parallel with no meeting point; both the same means one line. So $y = 3x - 1$ and $y = 3x + 4$ are parallel. The sign and size of intercepts matter only here.",
      "比较斜率和截距，就能判断两条直线的关系。斜率不同，交于一点；斜率相同而截距不同，平行且不相交；两者都相同，则是同一条直线。所以 $y = 3x - 1$ 和 $y = 3x + 4$ 平行。截距只在斜率相同时才起作用。",
    ),
    hardTip: t(
      "The solution of a graphed system is the crossing point of the lines. A horizontal line $y = c$ fixes the height, so substitute $c$ into the other equation and solve for $x$. For $y = 2$ and $y = 3x - 7$: $3x = 9$, so $x = 3$. Report the $x$-coordinate when that is what is asked.",
      "图像表示的方程组，其解就是两条直线的交点。水平线 $y = c$ 确定了高度，所以把 $c$ 代入另一个方程，解出 $x$。对 $y = 2$ 和 $y = 3x - 7$：$3x = 9$，所以 $x = 3$。题目问 $x$ 坐标时就回答它。",
    ),
  },
  "sat-exam-determining-the-number-of-solutions-to-a-linear-equation": {
    intro: t(
      "Two phone plans cost $2(x + 3)$ and $5x + 1$ dollars for $x$ gigabytes. Before solving, the coefficients already tell whether the plans ever cost the same.\n\nCheck: $2x + 6 = 5x + 1$ gives $3x = 5$, so $x = \\frac{5}{3}$, a single value.\n\nIn this lesson we decide whether a linear equation has one solution, none or infinitely many.",
      "两种手机套餐使用 $x$ GB 时分别花费 $2(x + 3)$ 元和 $5x + 1$ 元。不用解，系数就能说明两种套餐是否会花费相同。\n\n检验：$2x + 6 = 5x + 1$ 得 $3x = 5$，所以 $x = \\frac{5}{3}$，只有一个值。\n\n本课我们判断一元一次方程有一个解、无解还是有无穷多个解。",
    ),
    watch: t(
      "Distribute before judging: $\\frac{1}{2}(4x + 6) = 2x + 3$ looks unequal, but the left side is $2x + 3$, so every $x$ is a solution.",
      "先展开再判断：$\\frac{1}{2}(4x + 6) = 2x + 3$ 看起来两边不同，但左边就是 $2x + 3$，所以每个 $x$ 都是解。",
    ),
    hardWatch: t(
      "A negative factor flips every sign inside: $-2(x - 3) + 5x = 3x + 6$ becomes $3x + 6 = 3x + 6$, so every $x$ works.",
      "负的因数会改变括号内每一项的符号：$-2(x - 3) + 5x = 3x + 6$ 化为 $3x + 6 = 3x + 6$，所以每个 $x$ 都成立。",
    ),
    tip: t(
      "Simplify each side to the form $ax + b$ and compare. Different $x$ coefficients: exactly one solution. Same coefficients and different constants: none. Everything the same: infinitely many. For $2(x + 3) = 5x + 1$, the coefficients $2$ and $5$ differ, so one solution exists. No solving is needed.",
      "把两边都化简成 $ax + b$ 的形式再比较。$x$ 的系数不同：恰有一个解。系数相同而常数不同：无解。全都相同：无穷多解。对 $2(x + 3) = 5x + 1$，系数 $2$ 和 $5$ 不同，所以有一个解。不必真的求解。",
    ),
    hardTip: t(
      "With extra terms on one side, combine them after distributing, before comparing coefficients. For $4(x + 2) - 2x = 2x + 8$, the left side is $2x + 8$, so the two sides match and every $x$ works. Comparing before combining, or stopping at the first coefficient seen, leads to the wrong count.",
      "一边有多余的项时，要先去括号再合并，然后才比较系数。对 $4(x + 2) - 2x = 2x + 8$，左边是 $2x + 8$，两边完全相同，任何 $x$ 都成立。合并之前就比较，或者只看第一个系数，都会数错解的个数。",
    ),
  },
  "sat-exam-linear-equations-with-infinitely-many-solutions": {
    intro: t(
      "Two expressions for the same perimeter, $4(x + 2)$ and $4x + c$, must agree for every side length $x$. That requirement forces the value of $c$.\n\nCheck: with $c = 8$, $4(x + 2) = 4x + 8$ for every $x$; at $x = 1$ both sides give $12$.\n\nIn this lesson we find the unknowns that make a linear equation true for every $x$.",
      "同一个周长的两个表达式 $4(x + 2)$ 和 $4x + c$ 必须对每个边长 $x$ 都相等，这就决定了 $c$ 的值。\n\n检验：当 $c = 8$ 时，对每个 $x$ 都有 $4(x + 2) = 4x + 8$；$x = 1$ 时两边都是 $12$。\n\n本课我们求出使一元一次方程对每个 $x$ 都成立的未知数。",
    ),
    watch: t(
      "A negative factor changes the sign of the constant: $-3(x - 2) = -3x + c$ needs $c = 6$, not $-6$.",
      "负的因数会改变常数的符号：$-3(x - 2) = -3x + c$ 需要 $c = 6$，而不是 $-6$。",
    ),
    hardWatch: t(
      "When the unknown sits inside the parentheses, divide at the end: $3(x + k) = 3x + 12$ needs $3k = 12$, so $k = 4$.",
      "未知数在括号里时，最后要除：$3(x + k) = 3x + 12$ 需要 $3k = 12$，所以 $k = 4$。",
    ),
    tip: t(
      "Infinitely many solutions means the two sides are the same expression. Distribute the left side and match its constant to the unknown. For $4(x + 2) = 4x + c$, the left side is $4x + 8$, so $c = 8$. Using the number inside the parentheses, without multiplying, is the distractor.",
      "无穷多解表示两边是同一个表达式。把左边展开，让它的常数与未知数对应。对 $4(x + 2) = 4x + c$，左边是 $4x + 8$，所以 $c = 8$。直接用括号里的数而不乘系数，就是干扰项。",
    ),
    hardTip: t(
      "With two unknowns, match both: the $x$ coefficient and the constant. Expand first, then compare, and combine as asked. For $2(5x + 3) = px + q$: $10x + 6$, so $p = 10$, $q = 6$ and $p + q = 16$. Multiplying only the first term inside the parentheses would give a wrong $q$.",
      "有两个未知数时，要同时对应 $x$ 的系数和常数。先展开再比较，然后按要求组合。对 $2(5x + 3) = px + q$：$10x + 6$，所以 $p = 10$，$q = 6$，$p + q = 16$。只乘括号内的第一项，$q$ 就错了。",
    ),
  },
  "sat-exam-linear-equations-with-no-solutions": {
    intro: t(
      "Two water tanks hold $2(x + 3)$ and $cx + 9$ liters after $x$ minutes. For them never to hold the same amount, they must fill at the same rate from different starts.\n\nCheck: with $c = 2$, $2x + 6 = 2x + 9$ reduces to $6 = 9$, which is false for every $x$.\n\nIn this lesson we find the value that makes a linear equation have no solution.",
      "两个水箱在 $x$ 分钟后分别有 $2(x + 3)$ 升和 $cx + 9$ 升水。要让它们的水量永远不相等，就必须注水速度相同而起始量不同。\n\n检验：当 $c = 2$ 时，$2x + 6 = 2x + 9$ 化为 $6 = 9$，对每个 $x$ 都不成立。\n\n本课我们求出使一元一次方程无解的值。",
    ),
    watch: t(
      "Matching coefficients are not enough if the constants match too: $3(x + 2) = 3x + 6$ is true for every $x$, so it has infinitely many solutions, not none.",
      "只让系数相同还不够，常数也相同就不行：$3(x + 2) = 3x + 6$ 对每个 $x$ 都成立，有无穷多个解，而不是无解。",
    ),
    hardWatch: t(
      "The unknown may appear twice: $ax + 4 = 6x + a$ has no solution for $a = 6$, since it becomes $6x + 4 = 6x + 6$.",
      "未知数可能出现两次：$ax + 4 = 6x + a$ 在 $a = 6$ 时无解，因为它化为 $6x + 4 = 6x + 6$。",
    ),
    tip: t(
      "A linear equation has no solution when the $x$ coefficients on both sides match but the constants differ, since then the $x$ terms cancel and leave a false statement. For $2(x + 3) = cx + 9$: the left side is $2x + 6$, so $c = 2$. With a different $c$ there would be one solution.",
      "当两边 $x$ 的系数相同而常数不同时，一次方程无解，因为 $x$ 项抵消后剩下一个错误的等式。对 $2(x + 3) = cx + 9$：左边是 $2x + 6$，所以 $c = 2$。$c$ 取别的值时就会有一个解。",
    ),
    hardTip: t(
      "When the unknown multiplies a binomial, distribute it, set the $x$ coefficients equal, and then confirm the constants differ. For $12x + 5 = r(4x + 3)$: $12 = 4r$, so $r = 3$, and the constants $5$ and $9$ differ. If they had matched, the equation would have infinitely many solutions instead.",
      "未知数乘一个二项式时，先展开，令 $x$ 的系数相等，再确认常数不同。对 $12x + 5 = r(4x + 3)$：$12 = 4r$，所以 $r = 3$，常数 $5$ 和 $9$ 不同。如果常数相同，方程就会有无穷多解。",
    ),
  },
  "sat-exam-determining-the-number-of-solutions-to-a-linear-system": {
    intro: t(
      "Two friends describe the same delivery route as $x + 2y = 3$ and $4x + 8y = 12$. Before solving anything, comparing the equations shows they describe one line.\n\nCheck: the second is $4$ times the first, since $4 \\times 1 = 4$, $4 \\times 2 = 8$ and $4 \\times 3 = 12$.\n\nIn this lesson we tell whether a system of two linear equations has one solution, none or infinitely many.",
      "两个朋友把同一条送货路线分别写成 $x + 2y = 3$ 和 $4x + 8y = 12$。不用求解，比较两个方程就知道它们是同一条直线。\n\n检验：第二个方程是第一个的 $4$ 倍，因为 $4 \\times 1 = 4$，$4 \\times 2 = 8$，$4 \\times 3 = 12$。\n\n本课我们判断二元一次方程组有一个解、无解还是有无穷多个解。",
    ),
    watch: t(
      "The multiple may be negative: $x - 2y = 3$ and $-2x + 4y = -6$ are the same line, with multiplier $-2$.",
      "倍数可以是负数：$x - 2y = 3$ 与 $-2x + 4y = -6$ 是同一条直线，倍数是 $-2$。",
    ),
    hardWatch: t(
      "Fractions can hide parallel lines too: $y = \\frac{1}{3}x + 2$ and $x - 3y = 1$ both have slope $\\frac{1}{3}$, but their intercepts are $2$ and $-\\frac{1}{3}$, so there is no solution.",
      "分数也会掩盖平行关系：$y = \\frac{1}{3}x + 2$ 与 $x - 3y = 1$ 的斜率都是 $\\frac{1}{3}$，截距却是 $2$ 和 $-\\frac{1}{3}$，所以无解。",
    ),
    tip: t(
      "Compare the two equations by their ratios. If one is an exact multiple of the other, right side included, they describe the same line, giving infinitely many solutions. If only the left sides are proportional, there is none; otherwise there is exactly one. So $x + 2y = 3$ and $4x + 8y = 12$ are the same line.",
      "用比例比较两个方程。如果一个方程恰是另一个的倍数（包括右边），它们就是同一条直线，有无穷多解。如果只有左边成比例，就无解；其他情况恰有一个解。所以 $x + 2y = 3$ 和 $4x + 8y = 12$ 是同一条直线。",
    ),
    hardTip: t(
      "If the equations are in different forms, rewrite one to match the other before comparing. Clear the fractions in $y = -\\frac{1}{2}x + \\frac{3}{2}$ to get $x + 2y = 3$; then $4x + 8y = 12$ is its multiple, so the lines coincide. Do not decide from appearances, since fractions can hide this relationship.",
      "两个方程形式不同时，要先把一个改写成与另一个相同的形式再比较。去掉 $y = -\\frac{1}{2}x + \\frac{3}{2}$ 的分母，得到 $x + 2y = 3$；而 $4x + 8y = 12$ 是它的倍数，所以两线重合。不要凭外观判断，分数会把这种关系藏起来。",
    ),
  },
  "sat-exam-linear-systems-with-infinitely-many-solutions": {
    intro: t(
      "Two recipes, $2x + 5y = 7$ and $6x + 15y = q$, must describe the same mixture, one scaled up from the other. The scale factor read from the coefficients fixes $q$.\n\nCheck: $6 = 3 \\times 2$ and $15 = 3 \\times 5$, so $q = 3 \\times 7 = 21$.\n\nIn this lesson we find unknown coefficients that give a system infinitely many solutions.",
      "两份配方 $2x + 5y = 7$ 和 $6x + 15y = q$ 必须描述同一种混合物，一个是另一个的放大。由系数读出的放大倍数决定了 $q$。\n\n检验：$6 = 3 \\times 2$，$15 = 3 \\times 5$，所以 $q = 3 \\times 7 = 21$。\n\n本课我们求出使方程组有无穷多个解的未知系数。",
    ),
    watch: t(
      "The multiplier may be a fraction: $6x + 9y = 12$ and $2x + 3y = q$ need $q = 4$, with multiplier $\\frac{1}{3}$.",
      "倍数可以是分数：$6x + 9y = 12$ 与 $2x + 3y = q$ 需要 $q = 4$，倍数是 $\\frac{1}{3}$。",
    ),
    hardWatch: t(
      "Take the multiplier from the complete pair, wherever it is: for $3x + py = 6$ and $9x + 12y = q$, the $x$ terms give $3$, so $p = 4$ and $q = 18$.",
      "无论完整的一对系数在哪里，都用它来定倍数：对 $3x + py = 6$ 和 $9x + 12y = q$，$x$ 项给出倍数 $3$，所以 $p = 4$，$q = 18$。",
    ),
    tip: t(
      "Infinitely many solutions means the second equation is an exact multiple of the first. Find the multiplier from a matching pair of coefficients, then apply it to the right side. For $2x + 5y = 7$ and $6x + 15y = q$, the multiplier is $3$, so $q = 21$. Any other value would make the lines parallel.",
      "无穷多解表示第二个方程恰是第一个的倍数。由一对对应系数求出倍数，再用到右边。对 $2x + 5y = 7$ 和 $6x + 15y = q$，倍数是 $3$，所以 $q = 21$。取其他值时，两条直线就平行了。",
    ),
    hardTip: t(
      "With two unknowns, use the one complete pair of coefficients to fix the multiplier, then apply it to everything else. For $2x + 5y = 7$ and $px + 20y = q$, the $y$ terms show the multiplier $4$, so $p = 8$ and $q = 28$, adding to $36$. Do not estimate $p$ and $q$ separately.",
      "有两个未知数时，用唯一完整的一对系数确定倍数，再用到其他各项。对 $2x + 5y = 7$ 和 $px + 20y = q$，$y$ 项表明倍数是 $4$，所以 $p = 8$，$q = 28$，和为 $36$。不要分别去估计 $p$ 和 $q$。",
    ),
  },
  "sat-exam-parametrizing-systems-of-linear-equations": {
    intro: t(
      "A rail track is described twice, as $y - 2x = 5$ and $3y - 6x = 15$. They are the same line, so its points can be listed one by one with a single parameter $t$.\n\nCheck: at $t = 1$ the point $(1, 7)$ fits both, since $7 - 2 = 5$ and $21 - 6 = 15$.\n\nIn this lesson we write the solutions of a system with infinitely many solutions in terms of a parameter.",
      "一条铁轨被描述了两次：$y - 2x = 5$ 和 $3y - 6x = 15$。它们是同一条直线，所以可以用一个参数 $t$ 把直线上的点逐一列出。\n\n检验：$t = 1$ 时点 $(1, 7)$ 同时满足两个方程，因为 $7 - 2 = 5$，$21 - 6 = 15$。\n\n本课我们用参数表示有无穷多个解的方程组的解。",
    ),
    watch: t(
      "If the parameter stands for $y$, solve for $x$ instead: for $x - 3y = 2$, letting $y = t$ gives the solutions $(3t + 2, t)$.",
      "如果参数代表 $y$，就改为解出 $x$：对 $x - 3y = 2$，令 $y = t$，解为 $(3t + 2, t)$。",
    ),
    hardWatch: t(
      "Given the second coordinate, solve back for the first: for $y - 2x = 5$, the point $(s, 1)$ has $1 = 2s + 5$, so $s = -2$.",
      "已知第二个坐标时，要反过来解第一个：对 $y - 2x = 5$，点 $(s, 1)$ 满足 $1 = 2s + 5$，所以 $s = -2$。",
    ),
    tip: t(
      "A system with infinitely many solutions is really one line, so keep one equation and solve for $y$. Then let $x = t$ and write $y$ in terms of $t$. For $y - 2x = 5$ and $3y - 6x = 15$: $y = 2x + 5$, so the solutions are $(t, 2t + 5)$. Keep the coordinates in order.",
      "有无穷多解的方程组实际上是一条直线，所以留下一个方程，解出 $y$。再令 $x = t$，用 $t$ 表示 $y$。对 $y - 2x = 5$ 和 $3y - 6x = 15$：$y = 2x + 5$，解是 $(t, 2t + 5)$。注意坐标的顺序。",
    ),
    hardTip: t(
      "The parametrized form $(t, mt + c)$ comes from the line $y = mx + c$. Read $c$ from the equation by solving for $y$, then put in the given first coordinate as $t$ to find the second. For $y - 2x = 5$, the point $(4, r)$ has $r = 2(4) + 5 = 13$. The unknown $c$ must not be skipped.",
      "参数形式 $(t, mt + c)$ 来自直线 $y = mx + c$。解出 $y$ 读出 $c$，再把给定的第一个坐标当作 $t$，求出第二个坐标。对 $y - 2x = 5$，点 $(4, r)$ 的 $r = 2(4) + 5 = 13$。未知的 $c$ 不能跳过。",
    ),
  },
  "sat-exam-linear-systems-with-no-solution": {
    intro: t(
      "Two trains run on tracks drawn as $2x + 3y = 7$ and $px + 12y = 30$. For the tracks never to meet they must be parallel, and that fixes $p$.\n\nCheck: with $p = 8$ the left side is $4$ times the first, while $4 \\times 7 = 28 \\neq 30$.\n\nIn this lesson we find the values that give a system no solution.",
      "两列火车的轨道画成 $2x + 3y = 7$ 和 $px + 12y = 30$。要让轨道永不相交，它们必须平行，这就决定了 $p$。\n\n检验：当 $p = 8$ 时左边是第一个方程的 $4$ 倍，而 $4 \\times 7 = 28 \\neq 30$。\n\n本课我们求出使方程组无解的值。",
    ),
    watch: t(
      "The right sides must break the pattern: $2x + 3y = 7$ and $8x + 12y = 28$ are the same line, so $p = 8$ gives infinitely many solutions when the right side is $28$.",
      "右边必须不符合同一倍数：$2x + 3y = 7$ 与 $8x + 12y = 28$ 是同一条直线，所以右边为 $28$ 时，$p = 8$ 给出无穷多个解。",
    ),
    hardWatch: t(
      "With the unknown on $y$, take the multiplier from the $x$ pair: $3x + 2y = 5$ and $6x + ky = 4$ give $k = 4$, and $2 \\times 5 = 10 \\neq 4$.",
      "未知数在 $y$ 上时，用 $x$ 的系数定倍数：$3x + 2y = 5$ 与 $6x + ky = 4$ 得 $k = 4$，而 $2 \\times 5 = 10 \\neq 4$。",
    ),
    tip: t(
      "No solution means parallel lines: the $x$ and $y$ coefficients are proportional, but the right sides are not. Use the known coefficient pair to find the multiplier, then apply it to the unknown coefficient. For $2x + 3y = 7$ and $px + 12y = 30$, the multiplier is $4$, so $p = 8$, and $30 \\neq 28$ confirms it.",
      "无解表示两线平行：$x$、$y$ 的系数成比例，但右边不成比例。用已知的一对系数求倍数，再用到未知系数上。对 $2x + 3y = 7$ 和 $px + 12y = 30$，倍数是 $4$，所以 $p = 8$，而 $30 \\neq 28$ 也印证了这一点。",
    ),
    hardTip: t(
      "If the unknown is the right-hand side and the left sides are already proportional, every value gives parallel lines, except the one value that would make the equations multiples. For $2x + 3y = 7$ and $6x + 9y = n$, any $n$ except $21$ works. Picking $n = 21$ gives the same line, the trap here.",
      "如果未知数在右边且左边已经成比例，那么除了使两方程成倍数的那个值，其他值都使两线平行。对 $2x + 3y = 7$ 和 $6x + 9y = n$，除 $21$ 外的任何 $n$ 都符合。这里的陷阱是选 $n = 21$，那样会得到同一条直线。",
    ),
  },
  "sat-exam-constructing-models-with-one-variable-linear-inequalities": {
    intro: t(
      "A school team has $40$ dollars and earns $5$ dollars per ticket sold, hoping to reach at least $200$. One inequality holds the whole goal.\n\nCheck: $40 + 5n \\ge 200$ at $n = 32$ gives exactly $200$, which counts, since at least includes the goal itself.\n\nIn this lesson we write a one-variable linear inequality from a story.",
      "校队已有 $40$ 元，每卖一张票赚 $5$ 元，希望至少达到 $200$ 元。一个不等式就能表达整个目标。\n\n检验：$40 + 5n \\ge 200$ 在 $n = 32$ 时恰好是 $200$，这也算达到，因为至少包括目标本身。\n\n本课我们根据情境写出一元一次不等式。",
    ),
    watch: t(
      '"No more than" and "does not exceed" both mean $\\le$, while "more than" alone is strict: spending more than $50$ dollars is $s > 50$.',
      "“不多于”和“不超过”都表示 $\\le$，而单说“多于”是严格的：花费多于 $50$ 元是 $s > 50$。",
    ),
    hardWatch: t(
      "A decreasing amount subtracts: a tank of $300$ liters draining $12$ liters per minute that must keep at least $60$ gives $300 - 12m \\ge 60$.",
      "减少的量要减去：一个 $300$ 升的水箱每分钟放水 $12$ 升，至少要保留 $60$ 升，得 $300 - 12m \\ge 60$。",
    ),
    tip: t(
      'Add what is already there to the rate times the count, then choose the sign from the words: "at least" means $\\ge$ and "at most" means $\\le$. A team with $40$ dollars earning $5$ per ticket and hoping for at least $200$ gives $40 + 5n \\ge 200$. Choosing the sign from the verb alone misleads.',
      "把已有的量加上单价乘数量，再根据措辞选符号：“至少”是 $\\ge$，“至多”是 $\\le$。一支队伍已有 $40$ 美元，每张票赚 $5$ 美元，希望至少 $200$ 美元，就写成 $40 + 5n \\ge 200$。只看动词来选符号容易出错。",
    ),
    hardTip: t(
      "A capacity limit works the same way: the total load includes every part of the load, including any fixed weight, so add it to the variable part and compare to the maximum. A lift holding at most $900$ kilograms with a $70$ kilogram rider and $c$ crates of $20$ kilograms gives $70 + 20c \\le 900$.",
      "载重上限也是同样的道理：总载重包括所有部分，固定重量也要算，所以把它加到变化的部分上，再与上限比较。一台升降机最多载 $900$ 千克，有一名 $70$ 千克的操作员和 $c$ 个 $20$ 千克的箱子，就写成 $70 + 20c \\le 900$。",
    ),
  },
  "sat-exam-modeling-and-solving-with-one-variable-linear-inequalities": {
    intro: t(
      "A bike rental costs $10$ dollars plus $4$ per day, and the budget is $51$ dollars. The inequality allows $10.25$ days, but only whole days are rented.\n\nCheck: $10$ days cost $50$ dollars, within the budget, while $11$ days cost $54$.\n\nIn this lesson we solve one-variable inequalities in context and round the result the right way.",
      "租自行车要 $10$ 元再加每天 $4$ 元，预算是 $51$ 元。不等式允许 $10.25$ 天，但只能按整天租。\n\n检验：$10$ 天花 $50$ 元，在预算内；$11$ 天要花 $54$ 元。\n\n本课我们在情境中解一元一次不等式，并正确地取整。",
    ),
    watch: t(
      "Dividing by a negative number reverses the sign: $-3x \\ge 12$ gives $x \\le -4$, not $x \\ge -4$.",
      "除以负数时不等号要反向：$-3x \\ge 12$ 得 $x \\le -4$，而不是 $x \\ge -4$。",
    ),
    hardWatch: t(
      "If the division comes out whole, no rounding is needed: needing at least $50$ with $10$ dollars and $4$ per item gives $n \\ge 10$, so $10$ items suffice.",
      "如果除得整数，就不用取整：已有 $10$ 元、每件 $4$ 元、至少要 $50$ 元，得 $n \\ge 10$，所以 $10$ 件就够了。",
    ),
    tip: t(
      "Set up the budget inequality, solve as with an equation, and interpret the result in whole units. For a fee of $10$ dollars plus $4$ per day and a budget of $51$: $4d \\le 41$, so $d \\le 10.25$. Under a ceiling, round down, so the greatest whole number of days is $10$; rounding up exceeds the budget.",
      "列出预算不等式，像解方程一样求解，再按整数单位解释结果。费用为 $10$ 美元加每天 $4$ 美元、预算为 $51$ 时：$4d \\le 41$，所以 $d \\le 10.25$。有上限时要向下取整，最多 $10$ 天；向上取整就超出预算了。",
    ),
    hardTip: t(
      "With a goal to reach, the solved inequality is a minimum, and a fractional answer must be rounded up, even if the decimal is small, or the goal is missed. With $10$ dollars and $4$ per item, needing at least $51$: $n \\ge 10.25$, so at least $11$ items. Normal rounding to the nearest would fail.",
      "要达到某个目标时，解出的不等式给的是下限，分数答案必须向上取整，哪怕小数部分很小，否则就达不到目标。已有 $10$ 美元，每件赚 $4$ 美元，至少需要 $51$ 美元：$n \\ge 10.25$，所以至少 $11$ 件。按四舍五入是不行的。",
    ),
  },
  "sat-exam-modeling-and-solving-with-one-variable-linear-inequalities-advanced-cases": {
    intro: t(
      "Plan A costs $20$ dollars plus $2$ per use, and plan B costs $4$ per use. For a few uses B is cheaper, and past some point A wins.\n\nCheck: at $11$ uses, A costs $42$ and B costs $44$; at $10$ uses both cost $40$.\n\nIn this lesson we compare plans, and fit loads under a limit, with one-variable inequalities.",
      "方案 A 收 $20$ 元再加每次 $2$ 元，方案 B 每次 $4$ 元。次数少时 B 更便宜，过了某个次数 A 更划算。\n\n检验：$11$ 次时 A 花 $42$ 元，B 花 $44$ 元；$10$ 次时两者都是 $40$ 元。\n\n本课我们用一元一次不等式比较方案，并在限额下计算能装多少。",
    ),
    watch: t(
      "If the question allows a tie, keep the equal sign: plan A costing at most as much as B gives $20 + 2n \\le 4n$, so $n \\ge 10$ and the least is $10$.",
      "如果题目允许相等，就保留等号：方案 A 花费不超过 B，得 $20 + 2n \\le 4n$，所以 $n \\ge 10$，最少是 $10$ 次。",
    ),
    hardWatch: t(
      "Check whether the existing load is already over: with a limit of $100$ and a load of $105$, no item fits, since $105 + 9c \\le 100$ needs a negative $c$.",
      "要检查已有的负载是否已经超限：限额 $100$、已有 $105$ 时一件也装不下，因为 $105 + 9c \\le 100$ 要求 $c$ 为负数。",
    ),
    tip: t(
      "To compare two plans, write the costs and set the one claimed cheaper below the other. Then solve and move to the next whole number. Plan A at $20$ plus $2$ per use and plan B at $4$ per use: $20 + 2n < 4n$, so $n > 10$ and the least is $11$. Equal cost does not count as less.",
      "比较两种方案时，写出费用，让被认为更便宜的那个小于另一个，解出后取下一个整数。方案 A 为 $20$ 加每次 $2$，方案 B 为每次 $4$：$20 + 2n < 4n$，所以 $n > 10$，最小是 $11$。费用相等不算更便宜。",
    ),
    hardTip: t(
      "What is already loaded shares the limit, so it must be included in the total before you divide. Then round down, because only whole objects can be added. With a limit of $100$, a load of $20$ and items of $9$: $20 + 9c \\le 100$, so $c \\le 8.88\\ldots$ and at most $8$ fit. Ignoring the existing load overcounts.",
      "已经装上的部分也占用上限，所以相除之前要把它算进总量。再向下取整，因为只能增加整件物品。上限 $100$、已装 $20$、每件 $9$ 时：$20 + 9c \\le 100$，所以 $c \\le 8.88\\ldots$，最多 $8$ 件。忽略已有的载重会多算。",
    ),
  },
  "sat-exam-compound-inequalities": {
    intro: t(
      "A thermostat must keep the reading $2x + 1$ between $5$ and $13$ for a setting $x$. Undoing the expression in all three parts reveals the allowed settings.\n\nCheck: $x = 4$ gives $9$, between $5$ and $13$, while $x = 6$ gives exactly $13$, which a strict sign excludes.\n\nIn this lesson we solve compound inequalities and count the integers they allow.",
      "恒温器要使读数 $2x + 1$ 保持在 $5$ 和 $13$ 之间，$x$ 是设定值。对三个部分同时还原这个式子，就得出允许的设定值。\n\n检验：$x = 4$ 得 $9$，在 $5$ 和 $13$ 之间；$x = 6$ 恰好得 $13$，严格不等号把它排除在外。\n\n本课我们解连不等式，并数出它允许的整数个数。",
    ),
    watch: t(
      "Dividing all three parts by a negative number reverses both signs: $-4 < -2x < 6$ becomes $2 > x > -3$, that is $-3 < x < 2$.",
      "三个部分同除以负数时，两个不等号都要反向：$-4 < -2x < 6$ 化为 $2 > x > -3$，即 $-3 < x < 2$。",
    ),
    hardWatch: t(
      "With strict signs at both ends, the count is $\\text{high} - \\text{low} - 1$: $2 < x < 7$ holds $3, 4, 5, 6$, which is $4$ integers.",
      "两端都是严格不等号时，个数是 $\\text{上界} - \\text{下界} - 1$：$2 < x < 7$ 含 $3, 4, 5, 6$，共 $4$ 个整数。",
    ),
    tip: t(
      "Apply each step to all three parts: subtract the constant from every part, then divide every part. For $5 < 2x + 1 < 13$: $2 < x < 6$. Then choose an option strictly inside. With strict signs, the endpoints themselves do not satisfy it, and they are often offered as distractors.",
      "每一步都作用到三个部分：每部分都减去常数，再每部分都相除。对 $5 < 2x + 1 < 13$：$2 < x < 6$。然后选严格落在其中的选项。不等号是严格的，端点本身不满足，而它们常常被设为干扰项。",
    ),
    hardTip: t(
      "To count integers, simplify to a range and count using $\\text{high} - \\text{low} + 1$ when both ends are included. For $5 \\le 2x + 1 \\le 15$: $2 \\le x \\le 7$, which holds $7 - 2 + 1 = 6$ integers. Simply subtracting forgets an endpoint, which is the classic off-by-one error.",
      "要数整数个数，先化简成一个范围，两端都包含时用 $\\text{high} - \\text{low} + 1$（上端减下端加一）。对 $5 \\le 2x + 1 \\le 15$：$2 \\le x \\le 7$，共 $7 - 2 + 1 = 6$ 个整数。只做减法就漏了一个端点，这是典型的差一错误。",
    ),
  },
  "sat-exam-constructing-models-with-compound-inequalities": {
    intro: t(
      "A greenhouse must stay from $18$ to $25$ degrees inclusive. The two limits and the quantity between them form one compound inequality.\n\nCheck: $T = 18$ and $T = 25$ both satisfy $18 \\le T \\le 25$, as inclusive requires.\n\nIn this lesson we write compound inequalities from stories.",
      "温室温度必须保持在 $18$ 到 $25$ 度之间，含两端。两个界限和夹在中间的量组成一个连不等式。\n\n检验：$T = 18$ 和 $T = 25$ 都满足 $18 \\le T \\le 25$，符合含两端的要求。\n\n本课我们根据情境写出连不等式。",
    ),
    watch: t(
      "Mixed words give mixed signs: more than $10$ but at most $20$ is $10 < x \\le 20$.",
      "措辞不同，不等号也不同：多于 $10$ 但不超过 $20$ 是 $10 < x \\le 20$。",
    ),
    hardWatch: t(
      "A tolerance around a target gives both limits: a part of $50$ millimeters, accurate to within $0.2$, has $49.8 \\le L \\le 50.2$.",
      "目标值加减误差就得到两个界限：一个 $50$ 毫米的零件，误差不超过 $0.2$，则 $49.8 \\le L \\le 50.2$。",
    ),
    tip: t(
      "A quantity between two limits becomes $\\text{low} \\le s \\le \\text{high}$. The word inclusive means both endpoints are allowed, so both signs are $\\le$, with the variable in the middle. A temperature from $18$ to $25$ degrees inclusive gives $18 \\le T \\le 25$. Strict signs would exclude the limits.",
      "介于两个界限之间的量写成 $\\text{low} \\le s \\le \\text{high}$（$s$ 不小于下限，也不大于上限）。“包含端点”表示两端都可以取，所以两个符号都是 $\\le$，变量在中间。温度为 $18$ 到 $25$ 度（含端点）就是 $18 \\le T \\le 25$。严格不等号会把界限排除在外。",
    ),
    hardTip: t(
      "Here the bounded quantity is not the variable itself but the total spent, so build that expression first and place it in the middle. With at least $50$ and at most $70$ dollars, a fee of $20$ and items at $5$: $50 \\le 20 + 5n \\le 70$. Bounding $n$ directly with the money limits is the error.",
      "这里受限的不是变量本身，而是总花费，所以要先写出这个表达式，再放到中间。至少 $50$、至多 $70$ 美元，手续费 $20$，每件 $5$ 美元：$50 \\le 20 + 5n \\le 70$。直接用金额界限去限制 $n$ 是错的。",
    ),
  },
  "sat-exam-solutions-of-two-variable-linear-inequalities": {
    intro: t(
      "A bake sale must spend less than $20$ dollars on supplies, at $2$ dollars per bag of flour and $5$ per tub of butter. Each possible purchase is a point $(x, y)$, and only some of them satisfy the inequality.\n\nCheck: $(1, 2)$ costs $2 + 10 = 12 < 20$, while $(5, 3)$ costs $25$.\n\nIn this lesson we test which points solve a two-variable linear inequality.",
      "义卖会买材料的花费必须少于 $20$ 元，面粉每袋 $2$ 元，黄油每盒 $5$ 元。每种可能的购买都是一个点 $(x, y)$，只有其中一部分满足不等式。\n\n检验：$(1, 2)$ 花费 $2 + 10 = 12 < 20$，而 $(5, 3)$ 花费 $25$。\n\n本课我们检验哪些点是二元一次不等式的解。",
    ),
    watch: t(
      "Put a negative coordinate in parentheses: $(-2, 4)$ in $3x + y < 0$ gives $3(-2) + 4 = -2$, so the point is a solution.",
      "负的坐标要加括号代入：把 $(-2, 4)$ 代入 $3x + y < 0$ 得 $3(-2) + 4 = -2$，所以这个点是解。",
    ),
    hardWatch: t(
      "Fixing $x$ instead gives a bound on $y$: for $4x + 3y \\le 20$ with $x = 2$, $3y \\le 12$, so $y \\le 4$.",
      "若固定的是 $x$，得到的是 $y$ 的界限：对 $4x + 3y \\le 20$ 取 $x = 2$，得 $3y \\le 12$，所以 $y \\le 4$。",
    ),
    tip: t(
      "A point is a solution if substituting its coordinates makes the inequality true. Test each option, keeping $x$ and $y$ in their places. For $2x + 5y < 20$: $(1, 2)$ gives $12$, which works, while $(5, 3)$ gives $25$, which does not. Watch whether the sign is strict.",
      "把点的坐标代入后不等式成立，这个点就是解。逐个检验选项，注意 $x$ 和 $y$ 的位置。对 $2x + 5y < 20$：$(1, 2)$ 得 $12$，成立；$(5, 3)$ 得 $25$，不成立。注意不等号是否严格。",
    ),
    hardTip: t(
      "A point with one coordinate fixed reduces the inequality to one variable. Substitute $y = 0$, solve, and take the largest value allowed. For $4x + 3y \\le 20$: $4x \\le 20$, so $x \\le 5$. Because the sign includes equality, the boundary value is itself allowed here.",
      "固定一个坐标后，不等式就只剩一个变量。代入 $y = 0$，解出后取允许的最大值。对 $4x + 3y \\le 20$：$4x \\le 20$，所以 $x \\le 5$。由于不等号包含等号，这里边界值本身是可以取到的。",
    ),
  },
  "sat-exam-modeling-with-two-variable-linear-inequalities": {
    intro: t(
      "A student has $90$ dollars for books at $7$ dollars and pens at $3$. Every affordable mix of $b$ books and $p$ pens satisfies one inequality.\n\nCheck: $10$ books and $6$ pens cost $70 + 18 = 88$, within $7b + 3p \\le 90$.\n\nIn this lesson we write two-variable linear inequalities from stories.",
      "一名学生有 $90$ 元，书每本 $7$ 元，笔每支 $3$ 元。凡是买得起的 $b$ 本书和 $p$ 支笔的组合，都满足同一个不等式。\n\n检验：$10$ 本书和 $6$ 支笔花 $70 + 18 = 88$ 元，满足 $7b + 3p \\le 90$。\n\n本课我们根据情境写出二元一次不等式。",
    ),
    watch: t(
      "A coupon subtracts from the total: books at $7$ dollars and pens at $3$, less a $5$-dollar coupon, with at most $90$ to spend, give $7b + 3p - 5 \\le 90$.",
      "优惠券要从总价里减去：书每本 $7$ 元、笔每支 $3$ 元，减去 $5$ 元优惠券，最多花 $90$ 元，得 $7b + 3p - 5 \\le 90$。",
    ),
    hardWatch: t(
      "Earnings that must cover a cost still use $\\ge$: if pay of $9$ and $4$ dollars per hour must cover a bill of $60$, then $9t + 4h \\ge 60$, not $\\le$.",
      "收入要够支付一笔费用时仍用 $\\ge$：若每小时 $9$ 元和 $4$ 元的收入要付清 $60$ 元的账单，则 $9t + 4h \\ge 60$，而不是 $\\le$。",
    ),
    tip: t(
      'The total cost of two items is each price times its count, added together, and a budget gives "at most", so $\\le$. Books at $7$ dollars and pens at $3$ with a budget of $90$ give $7b + 3p \\le 90$. Check the letters: the price must attach to the correct item.',
      "两种物品的总费用是各自单价乘数量再相加，预算表示“至多”，所以用 $\\le$。书每本 $7$ 美元，笔每支 $3$ 美元，预算 $90$ 美元，就写成 $7b + 3p \\le 90$。检查字母：单价要配对应的物品。",
    ),
    hardTip: t(
      'Earnings with a goal use $\\ge$ for "at least". Extra facts, such as a minimum of hours in one job, are separate conditions, and they do not change the total\'s expression. Earning $9$ and $4$ dollars per hour with a goal of $100$ gives $9t + 4h \\ge 100$, however many hours are required at either job.',
      "有目标的收入用 $\\ge$ 表示“至少”。额外条件，比如某份工作的最低时长，是单独的条件，不会改变总收入的表达式。每小时分别赚 $9$ 和 $4$ 美元，目标 $100$ 美元，就写成 $9t + 4h \\ge 100$，无论哪份工作要求多少小时。",
    ),
  },
  "sat-exam-modeling-and-solving-two-variable-linear-inequalities": {
    intro: t(
      "A student has $40$ dollars, buys $4$ books at $7$ dollars each, and spends the rest on pens at $3$. How many pens fit follows from one inequality.\n\nCheck: $4$ pens bring the total to $28 + 12 = 40$, exactly the budget, which is allowed.\n\nIn this lesson we solve a two-variable inequality after fixing one count, and round the result in context.",
      "一名学生有 $40$ 元，买了 $4$ 本每本 $7$ 元的书，剩下的钱买每支 $3$ 元的笔。能买几支笔由一个不等式决定。\n\n检验：买 $4$ 支笔时总价是 $28 + 12 = 40$ 元，恰好等于预算，这是允许的。\n\n本课我们在固定一个数量后解二元一次不等式，并结合情境取整。",
    ),
    watch: t(
      "If the known count already overspends, nothing more can be bought: with $25$ dollars, $4$ books at $7$ cost $28 > 25$, so no pens fit at all.",
      "如果已知的数量已经超支，就什么也买不了：只有 $25$ 元时，$4$ 本每本 $7$ 元的书要 $28 > 25$ 元，一支笔也买不了。",
    ),
    hardWatch: t(
      "Reaching the goal exactly counts under $\\ge$: needing at least $37$ with $28$ already earned and $3$ per item gives $s \\ge 3$, so $3$ items suffice.",
      "在 $\\ge$ 下恰好达到目标也算：已赚 $28$ 元、每件 $3$ 元、至少要 $37$ 元，得 $s \\ge 3$，所以 $3$ 件就够了。",
    ),
    tip: t(
      "Substitute the known count, subtract its cost from the budget, then divide by the other price, and round down for whole items. Books at $7$ dollars and pens at $3$, with $40$ dollars and $4$ books: $28 + 3p \\le 40$, so $p \\le 4$. Spending must not go over, so rounding up is not allowed.",
      "代入已知的数量，从预算中减去它的费用，再除以另一个单价，并向下取整。书每本 $7$ 美元，笔每支 $3$ 美元，有 $40$ 美元且买 $4$ 本书：$28 + 3p \\le 40$，所以 $p \\le 4$。花费不能超支，所以不能向上取整。",
    ),
    hardTip: t(
      "With an earnings goal, the same steps give a minimum, so any fraction rounds up instead. Items at $7$ and $3$ dollars, with $4$ large ones sold and a goal of at least $36$: $28 + 3s \\ge 36$, so $s \\ge \\frac{8}{3}$ and at least $3$ are needed. Rounding down leaves you short.",
      "有收入目标时，同样的步骤给出的是下限，所以小数要向上取整。两种物品分别 $7$ 和 $3$ 美元，已售出 $4$ 件大的，目标至少 $36$ 美元：$28 + 3s \\ge 36$，所以 $s \\ge \\frac{8}{3}$，至少需要 $3$ 件。向下取整就不够了。",
    ),
  },
  "sat-exam-systems-of-two-variable-inequalities": {
    intro: t(
      "A park allows a picnic spot $(x, y)$ only above the path $y = x + 2$ and inside the fence $x + y < 10$. A spot must pass both rules.\n\nCheck: $(2, 5)$ passes, since $5 > 4$ and $2 + 5 = 7 < 10$.\n\nIn this lesson we test points against a system of inequalities and find bounds from it.",
      "公园只允许野餐点 $(x, y)$ 位于小路 $y = x + 2$ 的上方并在围栏 $x + y < 10$ 之内。一个地点必须同时满足这两条规则。\n\n检验：$(2, 5)$ 满足，因为 $5 > 4$，且 $2 + 5 = 7 < 10$。\n\n本课我们检验点是否满足不等式组，并由不等式组求出界限。",
    ),
    watch: t(
      "A point on a boundary line fails a strict sign: $(3, 5)$ gives $5 > 5$ for $y > x + 2$, which is false.",
      "边界线上的点不满足严格不等号：把 $(3, 5)$ 代入 $y > x + 2$ 得 $5 > 5$，不成立。",
    ),
    hardWatch: t(
      "The bounds can leave no room: for $x = 5$ in $y > x + 2$ and $x + y < 10$, the conditions $y > 7$ and $y < 5$ cannot both hold.",
      "界限之间可能没有空间：在 $y > x + 2$ 和 $x + y < 10$ 中取 $x = 5$，条件 $y > 7$ 与 $y < 5$ 不能同时成立。",
    ),
    tip: t(
      "A solution of a system must make every inequality true. Test each point in both, and reject it as soon as one fails. For $y > x + 2$ and $x + y < 10$: $(2, 5)$ works, since $5 > 4$ and $7 < 10$, while $(3, 2)$ fails the first. Passing just one is the trap.",
      "方程组的解必须使每个不等式都成立。把每个点代入两个不等式，一旦有一个不成立就排除。对 $y > x + 2$ 和 $x + y < 10$：$(2, 5)$ 成立，因为 $5 > 4$ 且 $7 < 10$；而 $(3, 2)$ 不满足第一个。只满足一个就是陷阱。",
    ),
    hardTip: t(
      "Fixing $x$ turns each inequality into a bound on $y$, so together they give an interval. With strict signs, the bounds are out, so pick the greatest integer below the upper bound. For $x = 2$ in $y > x + 2$ and $x + y < 10$: $4 < y < 8$, and the greatest integer is $7$.",
      "固定 $x$ 后，每个不等式都成为 $y$ 的一个界限，合起来给出一个区间。不等号严格时，界限本身不能取，所以选小于上界的最大整数。在 $y > x + 2$ 和 $x + y < 10$ 中令 $x = 2$：$4 < y < 8$，最大整数是 $7$。",
    ),
  },
  "sat-exam-modeling-with-systems-of-inequalities": {
    intro: t(
      "A team orders shirts at $9$ dollars and socks at $3$, spending at most $150$ dollars on at least $25$ pieces. Two sentences become two inequalities.\n\nCheck: $10$ shirts and $15$ pairs of socks cost $90 + 45 = 135 \\le 150$ and make $25$ pieces.\n\nIn this lesson we write a system of inequalities from a story.",
      "球队订购每件 $9$ 元的衬衫和每双 $3$ 元的袜子，最多花 $150$ 元，至少要 $25$ 件。两句话就是两个不等式。\n\n检验：$10$ 件衬衫和 $15$ 双袜子花 $90 + 45 = 135 \\le 150$ 元，共 $25$ 件。\n\n本课我们根据情境写出不等式组。",
    ),
    watch: t(
      "A comparison between the two kinds relates the variables: at least twice as many socks as shirts is $y \\ge 2x$, not $2y \\ge x$.",
      "两种物品之间的比较把两个变量联系起来：袜子至少是衬衫的两倍，是 $y \\ge 2x$，而不是 $2y \\ge x$。",
    ),
    hardWatch: t(
      '"More shirts than socks" is the strict inequality $x > y$, a separate line alongside the money and count conditions.',
      "“衬衫比袜子多”是严格不等式 $x > y$，它与钱数和件数的条件并列，是单独的一条。",
    ),
    tip: t(
      "Translate each sentence into its own inequality, one for the money and one for the number of items. Prices weight the money line but not the count line. Shirts at $9$ dollars and socks at $3$, spending at most $150$ on at least $25$ pieces: $9x + 3y \\le 150$ and $x + y \\ge 25$.",
      "把每句话分别翻译成一个不等式：一个管金额，一个管数量。单价只出现在金额不等式中，不出现在数量不等式中。衬衫每件 $9$ 美元，袜子每双 $3$ 美元，最多花 $150$ 美元，至少买 $25$ 件：$9x + 3y \\le 150$，$x + y \\ge 25$。",
    ),
    hardTip: t(
      "An added requirement on one kind becomes a third inequality, on that variable alone; do not merge it with the total. Requiring at least $5$ shirts besides the conditions above adds $x \\ge 5$ to $9x + 3y \\le 150$ and $x + y \\ge 25$. Check that each sign matches its phrase.",
      "对某一种物品的额外要求是第三个不等式，只涉及这个变量，不要把它并入总量。除上述条件外还要求至少 $5$ 件衬衫，就在 $9x + 3y \\le 150$ 和 $x + y \\ge 25$ 之外再加上 $x \\ge 5$。检查每个符号是否与措辞相符。",
    ),
  },
  "sat-exam-modeling-and-solving-systems-of-linear-inequalities": {
    intro: t(
      "With at most $60$ dollars, a club buys at least $10$ items, at $8$ dollars or $3$ dollars each. To get as many of the expensive items as possible, every other dollar must stretch furthest.\n\nCheck: $6$ expensive and $4$ cheap items cost $48 + 12 = 60$ dollars and make $10$ items.\n\nIn this lesson we find the largest value one count can take under a system of inequalities.",
      "一个社团最多花 $60$ 元，至少买 $10$ 件物品，每件 $8$ 元或 $3$ 元。要买尽可能多的贵物品，其余的钱就要用得最省。\n\n检验：$6$ 件贵的和 $4$ 件便宜的共花 $48 + 12 = 60$ 元，共 $10$ 件。\n\n本课我们求出在不等式组限制下某个数量的最大值。",
    ),
    watch: t(
      "A fractional bound still rounds down: with at most $62$ dollars, $5x + 30 \\le 62$ gives $x \\le 6.4$, so the most is still $6$.",
      "界限是小数时仍要向下取整：最多花 $62$ 元时，$5x + 30 \\le 62$ 得 $x \\le 6.4$，所以最多还是 $6$ 件。",
    ),
    hardWatch: t(
      "Money that cannot buy a whole item stays unspent: with $50$ dollars and at least $5$ items at $8$, $10$ dollars remain, which buy $3$ items at $3$, for $8$ in all.",
      "买不了一整件的钱只能剩下：有 $50$ 元、至少买 $5$ 件 $8$ 元的物品时，剩 $10$ 元，可买 $3$ 件 $3$ 元的，共 $8$ 件。",
    ),
    tip: t(
      "To maximize the expensive item, use the fewest items allowed, so as to free money. Replace the cheap count by $n - x$ and solve. Prices of $8$ and $3$, at least $10$ items and at most $60$ dollars: $8x + 3(10 - x) \\le 60$, so $5x \\le 30$ and $x \\le 6$. Using a larger total lowers $x$.",
      "要使贵的物品尽量多，就用允许的最少总件数，以省出钱来。把便宜物品的数量写成 $n - x$ 再求解。单价 $8$ 和 $3$，至少 $10$ 件，至多 $60$ 美元：$8x + 3(10 - x) \\le 60$，所以 $5x \\le 30$，$x \\le 6$。总件数更多时，$x$ 反而变小。",
    ),
    hardTip: t(
      "To maximize the total count, buy as little of the expensive item as the rules allow, then spend what remains on the cheap one. Prices of $8$ and $3$, with at most $60$ dollars and at least $6$ expensive: $48$ dollars is used, the other $12$ buy $4$ cheap items, for $10$ in all. Round the cheap count down if needed.",
      "要使总件数最多，贵的物品按规定买得尽量少，剩下的钱都买便宜的。单价 $8$ 和 $3$，至多 $60$ 美元，贵的至少 $6$ 件：用掉 $48$ 美元，其余 $12$ 美元可买 $4$ 件便宜的，一共 $10$ 件。需要时把便宜物品的数量向下取整。",
    ),
  },
  "sat-exam-sampling-bias-and-validity": {
    intro: t(
      "A librarian wants to know how many of a town's residents read e-books. Asking only the people inside the library would over-count readers; choosing $200$ residents at random from the town's address list gives every resident the same chance.\n\nCheck: the random list also reaches residents who never visit the library.\n\nIn this lesson we judge whether a sampling method gives a valid estimate for a population.",
      "图书管理员想知道镇上有多少居民读电子书。只问图书馆里的人会高估读者人数；从全镇地址名单中随机抽取 $200$ 名居民，则每位居民被选中的机会相同。\n\n检验：随机名单也会抽到从不去图书馆的居民。\n\n本课我们判断一种抽样方法能否对总体给出有效的估计。",
    ),
    watch: t(
      "A large sample does not repair a biased one: $5000$ online volunteers can still misrepresent a town, while $100$ residents chosen at random represent it.",
      "样本大并不能弥补偏差：$5000$ 名网上自愿者仍可能不能代表全镇，而随机选出的 $100$ 名居民却能代表它。",
    ),
    hardWatch: t(
      "A random sample from one group supports claims about that group only: a random sample of a school's athletes says nothing reliable about all of its students.",
      "从某一群体中随机抽样，只能支持关于这个群体的结论：随机抽取学校的运动员，并不能可靠地说明全校学生的情况。",
    ),
    tip: t(
      "A valid estimate needs a sample chosen at random from the entire population in question. Asking only a convenient or self-selected group, such as visitors to a single place, leaves others out. To learn about a town's drivers, pick drivers at random from every driver in town, not just those near one garage.",
      "有效的估计需要从所研究的整个总体中随机抽样。只问方便接触或自愿响应的群体，比如某一地点的来访者，就把其他人排除在外了。要了解全镇司机，应从全镇所有司机中随机抽取，而不是只问某个车库附近的司机。",
    ),
    hardTip: t(
      "Judge a survey by how it was chosen, not by how many people it reached. A non-random group, such as volunteers or a club, may differ systematically from the population, and more of them will not fix that. The correct statement says the result may be biased because the sample was not random from everyone.",
      "评判调查要看样本怎样选取，而不是人数多少。非随机的群体，比如志愿者或某个社团，可能与总体有系统性差异，人数再多也无法弥补。正确的说法是：结果可能有偏差，因为样本不是从所有人中随机抽取的。",
    ),
  },
  "sat-exam-estimation-from-proportions-and-samples": {
    intro: t(
      "A random sample of $25$ trees in a forest of $3000$ trees finds $4$ with a disease, so about $\\frac{4}{25} \\times 3000 = 480$ trees in the forest are diseased.\n\nCheck: $\\frac{480}{3000} = \\frac{4}{25}$, the proportion in the sample.\n\nIn this lesson we estimate counts in a population from a random sample.",
      "在有 $3000$ 棵树的森林里随机抽取 $25$ 棵，发现 $4$ 棵患病，所以森林中约有 $\\frac{4}{25} \\times 3000 = 480$ 棵树患病。\n\n检验：$\\frac{480}{3000} = \\frac{4}{25}$，正是样本中的比例。\n\n本课我们由随机样本估计总体中的数量。",
    ),
    watch: t(
      "The fraction comes from the sample and the multiplier from the population: $\\frac{6}{30}$ of $750$ is $150$; do not divide by the population.",
      "比例来自样本，乘数来自总体：$750$ 的 $\\frac{6}{30}$ 是 $150$；不要除以总体数量。",
    ),
    hardWatch: t(
      "For the items without the trait, use the complement: if $\\frac{3}{20}$ of sampled bulbs fail, about $\\frac{17}{20} \\times 1200 = 1020$ of $1200$ bulbs work.",
      "问不具备该特征的部分时，用互补的比例：若抽样灯泡中有 $\\frac{3}{20}$ 不亮，则 $1200$ 个灯泡中约有 $\\frac{17}{20} \\times 1200 = 1020$ 个能亮。",
    ),
    tip: t(
      "A random sample's proportion estimates the population's. Multiply the population by the fraction found in the sample. If $8$ of $40$ sampled students walk to school and there are $900$ students, about $\\frac{8}{40} \\times 900 = 180$ walk. Do not simply scale by a difference between the two sizes.",
      "随机样本的比例可以用来估计总体的比例。用总体数量乘样本中的比例。若抽样的 $40$ 名学生中有 $8$ 名走路上学，全校 $900$ 人，则约有 $\\frac{8}{40} \\times 900 = 180$ 人走路上学。不要按两个规模之差来估算。",
    ),
    hardTip: t(
      "If the question asks about those without the trait, estimate those with it, then subtract, or multiply by the complement. If $3$ of $60$ sampled parts fail and a plant makes $2000$ parts, then about $100$ fail, and about $1900$ pass. Reading carefully which group is asked for avoids the distractor.",
      "如果问的是不具备该特征的那部分，就先估算具备的，再相减，或者乘互补的比例。若抽样 $60$ 个零件中有 $3$ 个不合格，工厂生产 $2000$ 个，则约 $100$ 个不合格，约 $1900$ 个合格。看清问的是哪一组，就能避开干扰项。",
    ),
  },
  "sat-exam-interpreting-survey-data": {
    intro: t(
      "In a random sample of $250$ members of a library, $64\\%$ want longer opening hours. That supports the claim that about $64\\%$ of all the library's members want them: not exactly $64\\%$, and nothing about other libraries.\n\nCheck: $0.64 \\times 250 = 160$ members of the sample said so.\n\nIn this lesson we decide which conclusions a survey supports and count responses within a sample.",
      "随机抽取某图书馆的 $250$ 名会员，$64\\%$ 希望延长开放时间。这支持“该图书馆全体会员中约有 $64\\%$ 希望延长”的结论：不是恰好 $64\\%$，也说明不了其他图书馆。\n\n检验：样本中有 $0.64 \\times 250 = 160$ 名会员这样说。\n\n本课我们判断调查支持哪些结论，并计算样本中的回答人数。",
    ),
    watch: t(
      'A sample result is an estimate: a random sample in which $64\\%$ agree supports "about $64\\%$" of the population, never "exactly $64\\%$".',
      "样本结果是估计值：随机样本中 $64\\%$ 赞成，支持的是总体中“约 $64\\%$”，而不是“恰好 $64\\%$”。",
    ),
    hardWatch: t(
      "A count within the sample uses the sample size: $35\\%$ of a sample of $260$ is $0.35 \\times 260 = 91$ people, whatever the size of the population.",
      "样本内的人数用样本容量计算：$260$ 人样本的 $35\\%$ 是 $0.35 \\times 260 = 91$ 人，与总体大小无关。",
    ),
    tip: t(
      "A random sample supports an approximate claim about only the group it was drawn from. So if $60\\%$ of randomly chosen members of a gym prefer mornings, about $60\\%$ of all members of that gym do. Claims about everyone in the country, or claims that it is exactly so, go too far.",
      "随机样本只能支持关于其来源总体的近似结论。所以如果随机选取的健身房会员中有 $60\\%$ 喜欢早晨，那么该健身房全体会员中约有 $60\\%$ 喜欢早晨。声称全国的人都如此，或者说恰好如此，都超出了结论的范围。",
    ),
    hardTip: t(
      "A count within the sample uses the sample size, not the population, multiplied by the percent as a decimal. For $60\\%$ of a sample of $150$: $0.6 \\times 150 = 90$. Read what the question counts: people in the sample, not an estimate for the whole group.",
      "样本内部的人数，要用样本容量（而不是总体）乘小数形式的百分比。样本 $150$ 人的 $60\\%$：$0.6 \\times 150 = 90$。看清题目数的是什么：是样本里的人，而不是对整个群体的估计。",
    ),
  },
  "sat-exam-margin-of-error": {
    intro: t(
      "A poll reports that $42\\%$ of a city's residents bike to work, with a margin of error of $1.5\\%$, so the plausible values run from $40.5\\%$ to $43.5\\%$.\n\nCheck: $43.5 - 42 = 1.5$ and $42 - 40.5 = 1.5$, the same on each side.\n\nIn this lesson we turn an estimate and its margin of error into an interval of plausible values and a plausible count.",
      "一项民调显示某市 $42\\%$ 的居民骑车上班，误差范围为 $1.5\\%$，所以合理的取值从 $40.5\\%$ 到 $43.5\\%$。\n\n检验：$43.5 - 42 = 1.5$，$42 - 40.5 = 1.5$，两侧相同。\n\n本课我们把估计值和误差范围化为合理取值的区间以及合理的人数。",
    ),
    watch: t(
      "The margin goes on both sides: $55\\%$ with a margin of $8\\%$ gives $47\\%$ to $63\\%$, an interval $16$ points wide.",
      "误差范围加在两侧：$55\\%$、误差范围 $8\\%$，得 $47\\%$ 到 $63\\%$，区间宽 $16$ 个百分点。",
    ),
    hardWatch: t(
      "For a count, take the end of the interval first: $30\\%$ with a margin of $4\\%$ in a town of $2500$ gives at most $0.34 \\times 2500 = 850$ people.",
      "求人数时先取区间端点：$2500$ 人的镇上，$30\\%$、误差范围 $4\\%$，最多为 $0.34 \\times 2500 = 850$ 人。",
    ),
    tip: t(
      "A margin of error creates a range around an estimate: subtract it for the low end and add it for the high end. If $56\\%$ is reported with a margin of $3\\%$, the plausible values run from $53\\%$ to $59\\%$. Doubling the margin or using only one side of it is the wrong approach.",
      "误差范围在估计值周围形成一个区间：减去它得到下端，加上它得到上端。若报告 $56\\%$、误差范围 $3\\%$，合理的取值从 $53\\%$ 到 $59\\%$。把误差范围加倍，或者只用一侧，都不对。",
    ),
    hardTip: t(
      "To find the greatest plausible count, add the margin to the estimate and apply that percent to the whole population. For $56\\%$ with a margin of $3\\%$ in a town of $10{,}000$: the top is $59\\%$, or $5900$ people. Using the estimate without the margin gives the central value, not the greatest.",
      "要求最大的合理人数，把误差范围加到估计值上，再用这个百分比乘总体。对 $56\\%$、误差范围 $3\\%$、$10{,}000$ 人的镇：上端是 $59\\%$，即 $5900$ 人。不加误差范围得到的只是中心值，不是最大值。",
    ),
  },
  "sat-exam-the-mean-of-a-dataset": {
    intro: t(
      "Three seedlings grow $4$, $7$ and $10$ centimeters in a week, so their mean growth is $\\frac{4 + 7 + 10}{3} = \\frac{21}{3} = 7$ centimeters.\n\nCheck: $4$ is $3$ below $7$ and $10$ is $3$ above it, so they balance.\n\nIn this lesson we find the mean of a data set and follow it when every value changes.",
      "三株幼苗一周分别长了 $4$、$7$、$10$ 厘米，所以平均长了 $\\frac{4 + 7 + 10}{3} = \\frac{21}{3} = 7$ 厘米。\n\n检验：$4$ 比 $7$ 小 $3$，$10$ 比 $7$ 大 $3$，两者平衡。\n\n本课我们求数据集的平均数，并看每个值都变化时平均数怎样变。",
    ),
    watch: t(
      "Divide by every value in the count, zeros included: $0, 6, 9$ has mean $\\frac{15}{3} = 5$, not $\\frac{15}{2}$.",
      "要除以全部值的个数，包括 $0$：$0, 6, 9$ 的平均数是 $\\frac{15}{3} = 5$，不是 $\\frac{15}{2}$。",
    ),
    hardWatch: t(
      "Multiplying every value multiplies the mean: if $6$ numbers have mean $8$ and each is doubled, the new mean is $2 \\times 8 = 16$.",
      "每个值都乘以一个数，平均数也乘以它：$6$ 个数平均数为 $8$，每个都翻倍，新平均数为 $2 \\times 8 = 16$。",
    ),
    tip: t(
      "The mean is the sum of all values divided by how many there are. Include negative values with their signs. For $9, -3, 6, 12, 1$: the sum is $25$ and the count is $5$, so the mean is $5$. Dropping a negative sign or dividing by the wrong count gives wrong options.",
      "平均数等于所有值之和除以个数。负值要带符号计入。对 $9, -3, 6, 12, 1$：和为 $25$，个数为 $5$，平均数是 $5$。漏掉负号或除错个数，就会得到错误选项。",
    ),
    hardTip: t(
      "Adding the same number to every value raises the sum by that number for each value, so the mean rises by exactly that number. If $4$ values have mean $10$ and each increases by $3$, the new mean is $13$. You do not need the data, and you must not add the increase times the count.",
      "每个值都加上同一个数，总和就按个数增加，所以平均数恰好增加这个数。若 $4$ 个值的平均数是 $10$，每个都加 $3$，新的平均数是 $13$。不需要知道具体数据，也不要把增加量乘个数加到平均数上。",
    ),
  },
  "sat-exam-the-median-of-a-dataset": {
    intro: t(
      "Five commute times are $18$, $7$, $25$, $12$ and $30$ minutes. In order they are $7, 12, 18, 25, 30$, so the median is $18$ minutes.\n\nCheck: two times lie below $18$ and two lie above it.\n\nIn this lesson we find the median of data sets with an odd or an even number of values.",
      "五次通勤时间为 $18$、$7$、$25$、$12$、$30$ 分钟。按顺序是 $7, 12, 18, 25, 30$，所以中位数是 $18$ 分钟。\n\n检验：有两个时间小于 $18$，两个大于 $18$。\n\n本课我们求值的个数为奇数或偶数的数据集的中位数。",
    ),
    watch: t(
      "Sort before choosing the middle: for $9, 2, 5$ the median is $5$, not the middle-listed $2$.",
      "先排序再取中间：$9, 2, 5$ 的中位数是 $5$，不是排在中间的 $2$。",
    ),
    hardWatch: t(
      "With an even count, average the two middle values: $3, 8, 10, 15$ has median $\\frac{8 + 10}{2} = 9$, a number not in the data.",
      "个数为偶数时，取中间两个值的平均：$3, 8, 10, 15$ 的中位数是 $\\frac{8 + 10}{2} = 9$，并不在数据中。",
    ),
    tip: t(
      "Sort the data first; the median of an odd number of values is the middle one. For $8, 1, 9, 3, 6$: the sorted list is $1, 3, 6, 8, 9$, so the median is $6$. Taking the middle entry of the unsorted list is the mistake the options reward.",
      "先排序；奇数个数据的中位数就是正中间的那个。对 $8, 1, 9, 3, 6$：排序后为 $1, 3, 6, 8, 9$，中位数是 $6$。直接取未排序列表的中间项，正是选项所预设的错误。",
    ),
    hardTip: t(
      "With an even number of values, no single value is in the middle, so average the two central ones after sorting. Keep repeated values in the list. For $2, 10, 4, 4, 12, 8$: sorted, it is $2, 4, 4, 8, 10, 12$, and the median is $\\frac{4 + 8}{2} = 6$. The result need not be in the data.",
      "数据个数为偶数时，没有单独的中间值，所以排序后取中间两个数的平均。重复的值要保留。对 $2, 10, 4, 4, 12, 8$：排序后为 $2, 4, 4, 8, 10, 12$，中位数是 $\\frac{4 + 8}{2} = 6$。结果不一定出现在数据中。",
    ),
  },
  "sat-exam-comparing-measures-of-center": {
    intro: t(
      "Five homes on a street sell for $200$, $210$, $220$, $230$ and $900$ thousand dollars. The median is $220$, but the mean is $\\frac{1760}{5} = 352$: the one expensive home pulls the mean up.\n\nCheck: $200 + 210 + 220 + 230 + 900 = 1760$.\n\nIn this lesson we compare the mean and the median and see how an outlier moves each.",
      "一条街上五套房的售价为 $200$、$210$、$220$、$230$、$900$ 千美元。中位数是 $220$，平均数却是 $\\frac{1760}{5} = 352$：那一套昂贵的房子把平均数拉高了。\n\n检验：$200 + 210 + 220 + 230 + 900 = 1760$。\n\n本课我们比较平均数与中位数，看离群值对它们各有什么影响。",
    ),
    watch: t(
      "A small outlier pulls the mean down: $2, 40, 41, 42$ has mean $\\frac{125}{4}$, below its median $\\frac{81}{2}$.",
      "小的离群值会把平均数拉低：$2, 40, 41, 42$ 的平均数为 $\\frac{125}{4}$，低于中位数 $\\frac{81}{2}$。",
    ),
    hardWatch: t(
      "Removing an outlier moves the mean far more than the median: dropping $100$ from $1, 2, 3, 4, 100$ moves the mean from $22$ to $\\frac{5}{2}$ but the median only from $3$ to $\\frac{5}{2}$.",
      "去掉离群值对平均数的影响远大于对中位数：从 $1, 2, 3, 4, 100$ 中去掉 $100$，平均数从 $22$ 变为 $\\frac{5}{2}$，中位数只从 $3$ 变为 $\\frac{5}{2}$。",
    ),
    tip: t(
      "The mean uses every value's size, while the median uses only the middle position. So a single extreme high value pulls the mean above the median. In $3, 4, 5, 6, 42$, the median is $5$ and the mean is $12$. You can often decide without calculating, by spotting the outlier's side.",
      "平均数用到每个值的大小，中位数只用中间的位置。所以一个极大值会把平均数拉到中位数之上。在 $3, 4, 5, 6, 42$ 中，中位数是 $5$，平均数是 $12$。常常不用计算，只看离群值在哪一侧就能判断。",
    ),
    hardTip: t(
      "Removing an outlier affects the mean much more than the median, which only shifts to a neighbouring position. In $3, 4, 5, 6, 42$, removing the outlier drops the mean from $12$ to $4.5$, and the median just from $5$ to $4.5$. Find both before-and-after values if unsure, and compare the sizes of the changes.",
      "去掉离群值对平均数的影响远大于中位数，中位数只是移到相邻的位置。在 $3, 4, 5, 6, 42$ 中，去掉离群值后平均数从 $12$ 降到 $4.5$，中位数只从 $5$ 变到 $4.5$。不确定时，算出前后的值，比较变化的大小。",
    ),
  },
  "sat-exam-the-relationship-between-means-and-sums": {
    intro: t(
      "Four boxes have a mean mass of $12$ kilograms, so together they weigh $4 \\times 12 = 48$ kilograms.\n\nCheck: $\\frac{48}{4} = 12$.\n\nIn this lesson we move between means and sums and combine the means of two groups.",
      "四个箱子的平均质量为 $12$ 千克，所以总共重 $4 \\times 12 = 48$ 千克。\n\n检验：$\\frac{48}{4} = 12$。\n\n本课我们在平均数与总和之间转换，并合并两组的平均数。",
    ),
    watch: t(
      "The sum is the count times the mean, even with decimals: $3$ bags averaging $2.5$ kilograms hold $3 \\times 2.5 = 7.5$ kilograms.",
      "总和等于个数乘平均数，有小数也一样：$3$ 袋平均 $2.5$ 千克，共 $3 \\times 2.5 = 7.5$ 千克。",
    ),
    hardWatch: t(
      "Combined means are weighted by group size: $2$ items averaging $10$ and $8$ items averaging $20$ average $\\frac{20 + 160}{10} = 18$, not $15$.",
      "合并平均数要按组的大小加权：$2$ 件平均 $10$，$8$ 件平均 $20$，合起来平均为 $\\frac{20 + 160}{10} = 18$，不是 $15$。",
    ),
    tip: t(
      "Rearranging the definition of the mean gives sum $=$ mean $\\times$ count. For $12$ runners with a mean time of $30$ minutes, the total time is $360$ minutes. No individual values are needed, and dividing rather than multiplying is the most common slip here.",
      "把平均数的定义变形，就得到总和 $=$ 平均数 $\\times$ 个数。$12$ 名跑者的平均用时为 $30$ 分钟，总用时就是 $360$ 分钟。不需要知道每个人的值，这里最常见的疏漏是把乘法做成了除法。",
    ),
    hardTip: t(
      "To combine groups of different sizes, do not average the two means. Find each group's sum, add them, and divide by the total count. For $10$ values with mean $20$ and $30$ values with mean $40$: $\\frac{200 + 1200}{40} = 35$. The larger group pulls the result toward its mean.",
      "合并规模不同的两组时，不能把两个平均数直接平均。要求出每组的总和，相加，再除以总个数。$10$ 个值平均为 $20$，$30$ 个值平均为 $40$：$\\frac{200 + 1200}{40} = 35$。规模大的一组会把结果拉向它的平均数。",
    ),
  },
  "sat-exam-finding-unknown-observations-from-centrality-measures": {
    intro: t(
      "A bowler scores $120$, $135$ and $150$ in three games. For a mean of $140$ over four games the total must be $4 \\times 140 = 560$, so the fourth game needs $560 - 405 = 155$.\n\nCheck: $\\frac{120 + 135 + 150 + 155}{4} = \\frac{560}{4} = 140$.\n\nIn this lesson we find a missing value from a mean or a median.",
      "一位保龄球手三局得分为 $120$、$135$、$150$。要使四局平均分为 $140$，总分须为 $4 \\times 140 = 560$，所以第四局要得 $560 - 405 = 155$。\n\n检验：$\\frac{120 + 135 + 150 + 155}{4} = \\frac{560}{4} = 140$。\n\n本课我们由平均数或中位数求缺失的值。",
    ),
    watch: t(
      "Work from the total the mean requires: if $3, 7, x$ has mean $6$, the total is $18$, so $x = 18 - 10 = 8$.",
      "从平均数要求的总和出发：若 $3, 7, x$ 的平均数为 $6$，总和为 $18$，所以 $x = 18 - 10 = 8$。",
    ),
    hardWatch: t(
      "With an odd count, the median is the middle value itself: if $2, 5, x, 11, 13$ is in increasing order with median $9$, then $x = 9$.",
      "个数为奇数时，中位数就是中间那个值：若 $2, 5, x, 11, 13$ 按递增排列且中位数为 $9$，则 $x = 9$。",
    ),
    tip: t(
      "Multiply the target mean by the total count to get the sum required, then subtract the known values. To average $80$ over $4$ tests with scores of $70$, $85$ and $90$: the sum must be $320$, so the last score is $75$. Averaging the known scores with the target does not work.",
      "用目标平均数乘总个数，得到所需的总和，再减去已知的值。要让 $4$ 次测验平均 $80$，前三次为 $70$、$85$、$90$：总和应为 $320$，所以最后一次是 $75$。把已知分数与目标值一起平均是不行的。",
    ),
    hardTip: t(
      "A median with even count is the average of the two middle values, so if one middle value is unknown: double the median and subtract the known one. In the ordered list $1, 3, x, 9, 11, 12$ with median $7$: $\\frac{x + 9}{2} = 7$, so $x = 5$. Make sure that the result keeps the list in order.",
      "偶数个数据的中位数是中间两个值的平均，所以若其中一个未知：把中位数乘 $2$，再减去已知的那个。在有序列表 $1, 3, x, 9, 11, 12$ 中，中位数为 $7$：$\\frac{x + 9}{2} = 7$，所以 $x = 5$。确认结果仍使列表保持有序。",
    ),
  },
  "sat-exam-tabular-datasets": {
    intro: t(
      "A table lists a town's rainfall as $3$, $5$ and $8$ centimeters in three months, so the total is $3 + 5 + 8 = 16$ centimeters.\n\nCheck: $16 - 8 = 8 = 3 + 5$.\n\nIn this lesson we read totals and changes from a table.",
      "表格列出某镇三个月的降雨量为 $3$、$5$、$8$ 厘米，所以总量为 $3 + 5 + 8 = 16$ 厘米。\n\n检验：$16 - 8 = 8 = 3 + 5$。\n\n本课我们从表格中读出总量和变化量。",
    ),
    watch: t(
      "A change is the later value minus the earlier one, and it can be negative: from $50$ to $42$ the change is $42 - 50 = -8$.",
      "变化量是后一个值减前一个值，可以是负数：从 $50$ 到 $42$，变化量为 $42 - 50 = -8$。",
    ),
    hardWatch: t(
      "Keep the table's units: in a table given in thousands, a value of $12$ means $12000$, and the answer is asked in the same units.",
      "注意表格的单位：表格以千为单位时，值 $12$ 表示 $12000$，答案也按同样的单位给出。",
    ),
    tip: t(
      "Read the row with the values and check the units in its label. A total means adding every column in that row. If a table shows rainfall of $4, 7, 2, 5$ over four months, the total is $18$, in whatever units the label names. Do not include the year or month headers in the sum.",
      "读出存放数值的那一行，并看清标签上的单位。总量就是把这一行的每一列相加。若表中四个月的降雨量为 $4, 7, 2, 5$，总量就是 $18$，单位按标签所写。不要把年份或月份的表头算进去。",
    ),
    hardTip: t(
      "A change compares only the two columns named, later minus earlier; a negative result means a decrease. The values between them do not matter. If rainfall goes $4, 7, 2, 5$, the change from the second month to the third is $2 - 7 = -5$. Keep the sign; a positive answer reverses the order.",
      "变化量只比较指定的两列，用后者减前者；结果为负表示减少。它们之间的值无关紧要。若降雨量依次为 $4, 7, 2, 5$，从第二个月到第三个月的变化是 $2 - 7 = -5$。保留符号，答案为正就是顺序反了。",
    ),
  },
  "sat-exam-frequency-tables": {
    intro: t(
      "A coach records shoe sizes: size $7$ appears $3$ times, size $8$ appears $5$ times and size $9$ appears $2$ times, so there are $3 + 5 + 2 = 10$ players.\n\nCheck: listed out, the sizes are $7, 7, 7, 8, 8, 8, 8, 8, 9, 9$, ten in all.\n\nIn this lesson we count the values summarized by a frequency table.",
      "教练记录鞋码：$7$ 码出现 $3$ 次，$8$ 码出现 $5$ 次，$9$ 码出现 $2$ 次，所以共有 $3 + 5 + 2 = 10$ 名队员。\n\n检验：逐个列出为 $7, 7, 7, 8, 8, 8, 8, 8, 9, 9$，共十个。\n\n本课我们数出频数表所概括的值的个数。",
    ),
    watch: t(
      "Add the frequencies, not the values: values $10$ and $20$ with frequencies $4$ and $6$ make $10$ data values, not $30$.",
      "要加频数，不是加值：值 $10$ 和 $20$ 的频数为 $4$ 和 $6$，共 $10$ 个数据，不是 $30$。",
    ),
    hardWatch: t(
      'Read the inequality: "at least $7$" includes the $7$s, while "greater than $7$" does not.',
      "看清不等关系：“至少 $7$”包含 $7$，而“大于 $7$”不包含。",
    ),
    tip: t(
      "In a frequency table, each frequency tells how many times its value occurs. So the number of data values equals the sum of the frequencies, not the number of columns and not a sum of the values themselves. With frequencies $3, 6, 2$, the data set contains $11$ values.",
      "在频数表中，每个频数表示对应的值出现了几次。所以数据的总个数等于频数之和，既不是列数，也不是这些值本身的和。频数为 $3, 6, 2$ 时，数据共有 $11$ 个值。",
    ),
    hardTip: t(
      'To count values satisfying a condition, select the columns that meet it and add just their frequencies. "Greater than" excludes the stated value, while "at least" includes it. If value $6$ occurs $2$ times and value $7$ occurs $5$ times, then $7$ values are greater than $5$. Do not add the values themselves.',
      "要数满足条件的值有多少个，选出符合条件的列，只把它们的频数相加。“大于”不包括给定的值，“至少”则包括。若值 $6$ 出现 $2$ 次、值 $7$ 出现 $5$ 次，则大于 $5$ 的值有 $7$ 个。不要把值本身相加。",
    ),
  },
  "sat-exam-box-plots": {
    intro: t(
      "A box plot of quiz scores has minimum $2$, first quartile $4$, median $5$, third quartile $7$ and maximum $9$. The middle half of the scores lies in the box, from $4$ to $7$.\n\nCheck: the interquartile range $7 - 4 = 3$ is less than the range $9 - 2 = 7$.\n\nIn this lesson we read the five numbers of a box plot and the spreads they give.",
      "一组测验成绩的箱线图：最小值 $2$，下四分位数 $4$，中位数 $5$，上四分位数 $7$，最大值 $9$。中间一半的成绩在箱子里，从 $4$ 到 $7$。\n\n检验：四分位距 $7 - 4 = 3$ 小于极差 $9 - 2 = 7$。\n\n本课我们读出箱线图的五个数及其给出的离散程度。",
    ),
    watch: t(
      "The median need not sit in the middle of the box: with quartiles $10$ and $30$, the median can be $12$.",
      "中位数不一定在箱子正中：四分位数为 $10$ 和 $30$ 时，中位数可以是 $12$。",
    ),
    hardWatch: t(
      "The interquartile range ignores the whiskers: a box from $3$ to $8$ has an interquartile range of $5$, whatever the minimum and maximum.",
      "四分位距与须线无关：箱子从 $3$ 到 $8$，四分位距就是 $5$，不论最小值和最大值是多少。",
    ),
    tip: t(
      "A box plot shows five numbers: minimum, first quartile, median, third quartile and maximum. The line inside the box marks the median; read its position on the scale. The middle of the box's width and the centre of the whiskers are not necessarily the median, so trust the inner line.",
      "箱线图显示五个数：最小值、第一四分位数、中位数、第三四分位数和最大值。箱内的线标出中位数，在刻度上读出它的位置。箱宽的中点或须线的中心不一定是中位数，要以箱内这条线为准。",
    ),
    hardTip: t(
      "The interquartile range is the width of the box: the third quartile minus the first, read from the box's two ends. If a box runs from $12$ to $28$, the range is $16$. The whiskers do not count; using the two extremes gives the overall range, which is a different measure.",
      "四分位距就是箱子的宽度：第三四分位数减第一四分位数，从箱子的两端读出。箱子从 $12$ 到 $28$ 时，四分位距是 $16$。须线不算在内；用两个极值算出的是全距，那是另一个量。",
    ),
  },
  "sat-exam-measuring-centrality-from-frequency-tables": {
    intro: t(
      "A survey asks $10$ families how many pets they have: $2$ families have $1$ pet, $3$ have $2$ and $5$ have $3$. The mean is $\\frac{2 \\times 1 + 3 \\times 2 + 5 \\times 3}{10} = \\frac{23}{10}$ pets.\n\nCheck: $10 \\times \\frac{23}{10} = 23$ pets in all.\n\nIn this lesson we find the mean and the median of data given in a frequency table.",
      "调查 $10$ 个家庭的宠物数：$2$ 家有 $1$ 只，$3$ 家有 $2$ 只，$5$ 家有 $3$ 只。平均数为 $\\frac{2 \\times 1 + 3 \\times 2 + 5 \\times 3}{10} = \\frac{23}{10}$ 只。\n\n检验：$10 \\times \\frac{23}{10} = 23$，正是宠物总数。\n\n本课我们求频数表所给数据的平均数和中位数。",
    ),
    watch: t(
      "Weight each value by its frequency: values $0$ and $5$ with frequencies $3$ and $1$ have mean $\\frac{5}{4}$, not $\\frac{0 + 5}{2}$.",
      "每个值都要按频数加权：值 $0$ 和 $5$ 的频数为 $3$ 和 $1$，平均数是 $\\frac{5}{4}$，不是 $\\frac{0 + 5}{2}$。",
    ),
    hardWatch: t(
      "The median can fall between two values: for the pets table, the 5th value is $2$ and the 6th is $3$, so the median is $\\frac{5}{2}$.",
      "中位数可能落在两个值之间：在宠物表中，第 $5$ 个值是 $2$，第 $6$ 个值是 $3$，所以中位数是 $\\frac{5}{2}$。",
    ),
    tip: t(
      "For the mean, multiply each value by its frequency and add, then divide by the sum of the frequencies. With value $1$ twice, value $3$ five times and value $5$ three times: $\\frac{2 + 15 + 15}{10} = 3.2$. Dividing by the number of columns, or just averaging the listed values, ignores repetition.",
      "求平均数时，把每个值乘它的频数再相加，然后除以频数之和。值 $1$ 出现 $2$ 次，值 $3$ 出现 $5$ 次，值 $5$ 出现 $3$ 次：$\\frac{2 + 15 + 15}{10} = 3.2$。除以列数，或者只平均表中列出的值，都忽略了重复。",
    ),
    hardTip: t(
      "For the median, find the total count, locate the middle position, and walk through the columns adding frequencies until you reach it. With frequencies $2, 5, 3$ for values $1, 3, 5$, the $5$th and $6$th of $10$ values both fall on $3$, so the median is $3$. It is not the middle column automatically.",
      "求中位数时，先求总个数，确定中间位置，再按列累加频数，直到到达这个位置。值 $1, 3, 5$ 的频数为 $2, 5, 3$ 时，$10$ 个值中的第 $5$ 和第 $6$ 个都落在 $3$ 上，所以中位数是 $3$。它不一定就是中间那一列。",
    ),
  },
  "sat-exam-bounding-statistical-metrics": {
    intro: t(
      "Of a group of campers, $3$ are $10$ to $12$ years old and $5$ are $13$ to $15$, in whole years. The greatest possible total age is $3 \\times 12 + 5 \\times 15 = 111$.\n\nCheck: the least total is $3 \\times 10 + 5 \\times 13 = 95$, and raising all $8$ ages by $2$ adds $16$: $95 + 16 = 111$.\n\nIn this lesson we bound sums, means and ranges of data given in groups.",
      "一群露营者中，$3$ 人 $10$ 到 $12$ 岁，$5$ 人 $13$ 到 $15$ 岁（按整岁计）。年龄总和最大可能为 $3 \\times 12 + 5 \\times 15 = 111$。\n\n检验：最小总和为 $3 \\times 10 + 5 \\times 13 = 95$，$8$ 人各加 $2$ 岁共增加 $16$：$95 + 16 = 111$。\n\n本课我们估计分组数据的总和、平均数和极差的范围。",
    ),
    watch: t(
      "A group of integers ends at its last listed value: the group $20$ to $29$ holds values at most $29$, not $30$.",
      "整数分组以列出的最后一个值为止：$20$ 到 $29$ 这一组的值最大为 $29$，不是 $30$。",
    ),
    hardWatch: t(
      "The least possible range differs from the greatest: with values in both $0$ to $4$ and $5$ to $9$, the range is at least $5 - 4 = 1$ and at most $9 - 0 = 9$.",
      "极差的最小可能值与最大可能值不同：若 $0$ 到 $4$ 和 $5$ 到 $9$ 两组都有值，极差至少为 $5 - 4 = 1$，至多为 $9 - 0 = 9$。",
    ),
    tip: t(
      "With grouped integers, the exact values are unknown, but the largest sum comes from putting every value at the top of its group. Multiply each frequency by the upper limit and add. For $3$ values in $0\\text{-}9$ and $2$ in $10\\text{-}19$: $3(9) + 2(19) = 65$. For the least sum, use lower limits.",
      "分组的整数数据虽然具体值未知，但总和最大时，每个值都取所在组的上限。把每个频数乘上限再相加。$0\\text{-}9$ 组有 $3$ 个，$10\\text{-}19$ 组有 $2$ 个：$3(9) + 2(19) = 65$。求最小总和时用下限。",
    ),
    hardTip: t(
      "The range is maximum minus minimum, so to make it greatest, take the lowest possible value of the lowest non-empty group and the highest possible value of the top group. For groups $0\\text{-}9$ and $30\\text{-}39$, it is $39 - 0 = 39$. Subtracting the lower limits of the groups understates the range.",
      "全距是最大值减最小值，所以要使它最大，就取最低的非空组的最小可能值，以及最高组的最大可能值。对 $0\\text{-}9$ 和 $30\\text{-}39$ 两组，全距是 $39 - 0 = 39$。只用两组的下限相减会低估全距。",
    ),
  },
  "sat-exam-comparing-data-sets": {
    intro: t(
      "Two classes both average $70$ on a test: one scored $68, 70, 72$ and the other $50, 70, 90$. The second class has the greater spread.\n\nCheck: the ranges are $72 - 68 = 4$ and $90 - 50 = 40$.\n\nIn this lesson we compare the centers and spreads of two data sets.",
      "两个班的测验平均分都是 $70$：一个班是 $68, 70, 72$，另一个班是 $50, 70, 90$。第二个班的离散程度更大。\n\n检验：极差分别为 $72 - 68 = 4$ 和 $90 - 50 = 40$。\n\n本课我们比较两个数据集的中心和离散程度。",
    ),
    watch: t(
      "Equal means do not mean equal spreads: $5, 5, 5$ and $0, 5, 10$ both have mean $5$, but only the second varies.",
      "平均数相等不代表离散程度相等：$5, 5, 5$ 与 $0, 5, 10$ 的平均数都是 $5$，但只有后者有波动。",
    ),
    hardWatch: t(
      "A range with negative values still subtracts the minimum: for $-4, 0, 4$ the range is $4 - (-4) = 8$.",
      "有负数时极差仍是最大值减最小值：$-4, 0, 4$ 的极差是 $4 - (-4) = 8$。",
    ),
    tip: t(
      "Compare a centre and a spread. Sets symmetric about the same value share a mean. Then look at how far the values lie from it: the farther, the greater the standard deviation. So $4, 5, 6$ and $0, 5, 10$ have equal means, but the second has more spread. A larger range usually signals this.",
      "比较中心和离散程度。关于同一个值对称的数据集，平均数相同。再看各值离它多远：离得越远，标准差越大。所以 $4, 5, 6$ 和 $0, 5, 10$ 平均数相同，但后者更分散。全距更大通常也说明了这一点。",
    ),
    hardTip: t(
      "The range of a set is its largest value minus its smallest. Compute each set's range separately, then subtract in the order the question states. For $4, 5, 6$ and $0, 5, 10$, the ranges are $2$ and $10$, so the second minus the first is $8$. Comparing means here would give zero, a useless result.",
      "数据集的全距是最大值减最小值。分别算出两个数据集的全距，再按题目规定的顺序相减。对 $4, 5, 6$ 和 $0, 5, 10$，全距为 $2$ 和 $10$，后者减前者得 $8$。这里比较平均数只会得到零，毫无用处。",
    ),
  },
  "sat-exam-comparing-data-sets-presented-visually": {
    intro: t(
      "Every price in a shop rises by $3$ dollars, so a box plot of the prices slides $3$ to the right. Quartiles of $10$ and $18$ become $13$ and $21$.\n\nCheck: the box is $18 - 10 = 8$ wide before and $21 - 13 = 8$ wide after.\n\nIn this lesson we compare data sets shown in plots and follow a shift of every value.",
      "商店里每件商品都涨价 $3$ 美元，价格的箱线图就向右平移 $3$。四分位数 $10$ 和 $18$ 变为 $13$ 和 $21$。\n\n检验：平移前箱宽 $18 - 10 = 8$，平移后箱宽 $21 - 13 = 8$。\n\n本课我们比较以图形呈现的数据集，并分析每个值都平移时的变化。",
    ),
    watch: t(
      "Scaling changes spread, unlike shifting: doubling every value doubles an interquartile range of $6$ to $12$.",
      "缩放会改变离散程度，平移不会：每个值都翻倍，四分位距从 $6$ 变为 $12$。",
    ),
    hardWatch: t(
      "Compare plots by center and spread, not by the number of points: dot plots with $8$ and $12$ dots can have the same median.",
      "比较图形要看中心和离散程度，而不是点的多少：有 $8$ 个点和 $12$ 个点的点图可以有相同的中位数。",
    ),
    tip: t(
      "Read the median from the line inside the box. If every value of a set is raised by the same amount, the whole plot slides along the scale, so the median rises by that amount. A plot with median $40$ shifted up by $6$ has median $46$. Do not read the shifted value from the unchanged plot.",
      "从箱内的线读出中位数。如果数据集的每个值都增加同一个数，整个图沿刻度平移，中位数也增加这个数。中位数为 $40$ 的图上移 $6$ 后，中位数是 $46$。不要直接拿未平移的图来回答。",
    ),
    hardTip: t(
      "The interquartile range is the box's width, the third quartile minus the first. A shift moves both ends equally, so their difference does not change, and the width stays the same. A box from $30$ to $48$ has an interquartile range of $18$ before and after any shift. Adding the shift is the trap.",
      "四分位距是箱子的宽度，即第三四分位数减第一四分位数。平移使两端移动相同的量，差不变，宽度也不变。从 $30$ 到 $48$ 的箱子，平移前后四分位距都是 $18$。把平移量加上去就落入了陷阱。",
    ),
  },
  "sat-exam-comparing-centrality-measures-from-frequency-tables": {
    intro: t(
      "In a table of household sizes, the values $1$, $2$ and $3$ each appear $5$ times and $12$ appears once. The median is $2$, while the mean is $\\frac{5 + 10 + 15 + 12}{16} = \\frac{21}{8}$.\n\nCheck: $\\frac{21}{8} - 2 = \\frac{5}{8}$, which is positive: the one large household pulls the mean up.\n\nIn this lesson we compare the mean and the median of data in a frequency table.",
      "一张家庭人数表中，值 $1$、$2$、$3$ 各出现 $5$ 次，$12$ 出现一次。中位数是 $2$，平均数是 $\\frac{5 + 10 + 15 + 12}{16} = \\frac{21}{8}$。\n\n检验：$\\frac{21}{8} - 2 = \\frac{5}{8}$，是正数：那一个大家庭把平均数拉高了。\n\n本课我们比较频数表数据的平均数与中位数。",
    ),
    watch: t(
      "A small outlier pulls the mean below the median: values $0, 10, 11, 12$ with frequencies $1, 3, 3, 3$ have mean $\\frac{99}{10}$ and median $11$.",
      "小的离群值把平均数拉到中位数之下：值 $0, 10, 11, 12$ 的频数为 $1, 3, 3, 3$，平均数为 $\\frac{99}{10}$，中位数为 $11$。",
    ),
    hardWatch: t(
      "Find the median from running totals, not from the middle row: with frequencies $9, 1, 1$ for the values $1, 2, 3$, the median is $1$.",
      "中位数要由累计个数确定，而不是取中间一行：值 $1, 2, 3$ 的频数为 $9, 1, 1$ 时，中位数是 $1$。",
    ),
    tip: t(
      "Find the median by locating the middle position through the frequencies, and the mean by weighting each value with its frequency. A rare large value barely moves the median but raises the mean. For values $1, 2, 3, 30$ with frequencies $4, 4, 4, 1$: median $2$, mean $\\frac{54}{13}$, so the mean is greater.",
      "通过频数定位中间位置得到中位数，用频数加权得到平均数。很少出现的大值几乎不影响中位数，却能抬高平均数。值 $1, 2, 3, 30$ 的频数为 $4, 4, 4, 1$ 时：中位数是 $2$，平均数是 $\\frac{54}{13}$，所以平均数更大。",
    ),
    hardTip: t(
      "For the exact difference, compute both measures as fractions. The mean is the weighted sum over the total count, and the median comes from the middle position. Then subtract with a common denominator: for the table above, $\\frac{54}{13} - 2 = \\frac{28}{13}$. Rounding too soon would lose the exact answer.",
      "要求确切的差，就把两个量都算成分数。平均数是加权和除以总个数，中位数来自中间位置。再通分相减：对上面的表，$\\frac{54}{13} - 2 = \\frac{28}{13}$。过早取近似就得不到精确答案。",
    ),
  },
  "sat-exam-comparing-centrality-measures-with-symmetric-datasets": {
    intro: t(
      "Five temperatures $-2, 1, 4, 7, 10$ degrees step evenly, so they balance around $4$: the median and the mean are both $4$.\n\nCheck: $-2 + 1 + 4 + 7 + 10 = 20$, and $\\frac{20}{5} = 4$.\n\nIn this lesson we use symmetry to compare the mean and the median and to find missing values.",
      "五个温度 $-2, 1, 4, 7, 10$ 度等距排列，围绕 $4$ 平衡：中位数和平均数都是 $4$。\n\n检验：$-2 + 1 + 4 + 7 + 10 = 20$，$\\frac{20}{5} = 4$。\n\n本课我们利用对称性比较平均数与中位数，并求缺失的值。",
    ),
    watch: t(
      "Symmetry works with an even count too: $3, 5, 9, 11$ has mean $7$ and median $\\frac{5 + 9}{2} = 7$.",
      "个数为偶数时对称性同样适用：$3, 5, 9, 11$ 的平均数为 $7$，中位数为 $\\frac{5 + 9}{2} = 7$。",
    ),
    hardWatch: t(
      "In a symmetric set centered at $0$, each value pairs with its opposite: $-5$ pairs with $5$, and the mean is $0$.",
      "中心为 $0$ 的对称数据集中，每个值与它的相反数配对：$-5$ 与 $5$ 配对，平均数为 $0$。",
    ),
    tip: t(
      "A symmetric data set has values mirrored about a centre, so the mean and the median both equal that centre. In $3, 8, 10, 12, 17$, each value pairs with one equally far from $10$. Hence the two measures agree without any calculation. Check the pairs before reaching for the arithmetic.",
      "对称数据集的值关于中心成镜像，所以平均数和中位数都等于这个中心。在 $3, 8, 10, 12, 17$ 中，每个值都能配到一个与 $10$ 距离相等的值。所以不必计算，两个量就相等。动手算之前先看能否配对。",
    ),
    hardTip: t(
      "To find a missing value of a symmetric set, first identify the centre from a pair that already mirrors. Then match the unpaired value: its partner is equally far on the other side. If the centre is $10$ and $3$ is unpaired, the missing value is $17$, since $3$ is $7$ below the centre.",
      "要找对称数据集中缺失的值，先由已成镜像的一对确定中心，再给未配对的值找伙伴：它在另一侧距离相等的位置。若中心是 $10$，未配对的值是 $3$，缺失的值就是 $17$，因为 $3$ 在中心下方 $7$ 处。",
    ),
  },
  "sat-exam-comparing-statistical-effects-of-data-change": {
    intro: t(
      "A teacher adds $5$ bonus points to the scores $60, 70, 80$, making them $65, 75, 85$. The mean rises from $70$ to $75$, and the spread does not change.\n\nCheck: the range is $80 - 60 = 20$ before and $85 - 65 = 20$ after.\n\nIn this lesson we follow the mean and the spread when every value is shifted or scaled.",
      "老师给 $60, 70, 80$ 三个成绩各加 $5$ 分，变为 $65, 75, 85$。平均数从 $70$ 升到 $75$，离散程度不变。\n\n检验：加分前极差 $80 - 60 = 20$，加分后极差 $85 - 65 = 20$。\n\n本课我们分析每个值都平移或缩放时平均数和离散程度的变化。",
    ),
    watch: t(
      "Multiplying changes the spread: multiplying $1, 3, 6$ by $10$ makes the range $50$ instead of $5$.",
      "乘法会改变离散程度：$1, 3, 6$ 都乘以 $10$，极差从 $5$ 变为 $50$。",
    ),
    hardWatch: t(
      "Subtracting a constant lowers the mean but keeps the standard deviation: subtracting $4$ from $4, 8, 12$ gives $0, 4, 8$, with the same gaps of $4$.",
      "减去常数使平均数降低，但标准差不变：$4, 8, 12$ 各减 $4$ 得 $0, 4, 8$，间隔仍都是 $4$。",
    ),
    tip: t(
      "Adding a constant to every value moves the centre by that constant but leaves the gaps between values alone. So the mean and median grow, and the range and standard deviation stay the same. For $2, 5, 9$ plus $4$: $6, 9, 13$ has a mean greater by $4$ and the same spread.",
      "每个值都加一个常数，中心就移动这个常数，而值与值之间的间距不变。所以平均数和中位数增大，全距和标准差不变。$2, 5, 9$ 都加 $4$ 得 $6, 9, 13$，平均数大 $4$，分散程度相同。",
    ),
    hardTip: t(
      "Multiplying every value by a constant stretches the data, so the gaps are scaled too, and with them the range. Scale the old range by the constant rather than recomputing, or multiply the two extremes. For $2, 5, 9$ times $5$: the range goes from $7$ to $35$. Unlike a shift, this changes the spread.",
      "每个值都乘一个常数会拉伸数据，间距和全距也随之放大。把原全距乘这个常数，不必重算，或者把两个极值分别相乘。$2, 5, 9$ 都乘 $5$：全距从 $7$ 变成 $35$。与平移不同，这会改变分散程度。",
    ),
  },
  "sat-exam-effects-of-additional-data-on-centrality-measures": {
    intro: t(
      "A team of $3$ players averages $150$ centimeters in height. A player of $170$ centimeters joins, and the new mean is $\\frac{450 + 170}{4} = 155$ centimeters.\n\nCheck: the new player is $20$ above the old mean, and $20$ shared among $4$ players raises the mean by $5$.\n\nIn this lesson we find how a new value changes a mean.",
      "一支 $3$ 人队伍的平均身高为 $150$ 厘米。一名 $170$ 厘米的队员加入后，新平均数为 $\\frac{450 + 170}{4} = 155$ 厘米。\n\n检验：新队员比原平均数高 $20$，$20$ 分摊到 $4$ 人使平均数增加 $5$。\n\n本课我们求新增一个值后平均数如何变化。",
    ),
    watch: t(
      "A new value equal to the mean leaves it unchanged: adding $8$ to $6, 8, 10$ keeps the mean at $8$.",
      "新增的值等于平均数时，平均数不变：向 $6, 8, 10$ 中加入 $8$，平均数仍是 $8$。",
    ),
    hardWatch: t(
      "A value below the mean lowers it, less so in a larger set: adding $0$ to $2$ values averaging $9$ gives a mean of $6$, but to $8$ such values gives $8$.",
      "低于平均数的值会把它拉低，数据越多影响越小：向平均数为 $9$ 的 $2$ 个值中加入 $0$，平均数变为 $6$；向 $8$ 个这样的值中加入，平均数变为 $8$。",
    ),
    tip: t(
      "Compare the new value to the current mean. A value above the mean pulls it up, one below pulls it down, and one exactly at the mean leaves it unchanged. If $6$ scores average $70$ and a $75$ arrives, the mean increases. The size of the set affects only how much.",
      "把新值与当前平均数比较。高于平均数会拉高它，低于会拉低它，恰好相等则不变。若 $6$ 个分数平均 $70$，新来一个 $75$，平均数就增大。数据多少只影响变化的大小。",
    ),
    hardTip: t(
      "For the exact new mean, restore the old sum by multiplying mean by count, add the new value, and divide by the count plus one. For $6$ scores averaging $70$ and a new score of $91$: $\\frac{420 + 91}{7} = 73$. Averaging the old mean and new value overweights the single newcomer.",
      "要求确切的新平均数，先用平均数乘个数还原原总和，加上新值，再除以个数加一。$6$ 个分数平均 $70$，新分数为 $91$：$\\frac{420 + 91}{7} = 73$。把旧平均数和新值直接平均，就过分看重了这一个新值。",
    ),
  },
  "sat-exam-simple-probabilities-in-real-world-contexts": {
    intro: t(
      "A spinner has $8$ equal sections, $3$ of them blue, so the probability of landing on blue is $\\frac{3}{8}$.\n\nCheck: the probability of not blue is $\\frac{5}{8}$, and $\\frac{3}{8} + \\frac{5}{8} = 1$.\n\nIn this lesson we find simple probabilities and the change that makes a probability reach a target.",
      "转盘有 $8$ 个相等的区域，其中 $3$ 个是蓝色，所以转到蓝色的概率是 $\\frac{3}{8}$。\n\n检验：不是蓝色的概率为 $\\frac{5}{8}$，$\\frac{3}{8} + \\frac{5}{8} = 1$。\n\n本课我们求简单概率，并求使概率达到目标所需的改变。",
    ),
    watch: t(
      "The denominator counts every outcome: $2$ winning tickets and $6$ losing ones give $\\frac{2}{8} = \\frac{1}{4}$, not $\\frac{2}{6}$.",
      "分母要数所有结果：$2$ 张中奖票和 $6$ 张未中奖票，概率是 $\\frac{2}{8} = \\frac{1}{4}$，不是 $\\frac{2}{6}$。",
    ),
    hardWatch: t(
      "Removing items changes the total too: from $4$ red and $6$ blue, removing $2$ blue makes the probability of red $\\frac{4}{8} = \\frac{1}{2}$.",
      "取走物品也会改变总数：$4$ 个红、$6$ 个蓝中取走 $2$ 个蓝，取到红色的概率变为 $\\frac{4}{8} = \\frac{1}{2}$。",
    ),
    tip: t(
      "Probability is the number of favorable outcomes over the total number of outcomes. Add all the groups first to get the total. A box with $3$ pink, $6$ gray and $11$ black pens gives pink a chance of $\\frac{3}{20}$. Comparing pink with the non-pink only, which gives $\\frac{3}{17}$, is a ratio and not a probability.",
      "概率等于有利结果数除以总结果数。先把所有组加起来得到总数。盒中有 $3$ 支粉色、$6$ 支灰色、$11$ 支黑色笔时，抽到粉色的概率是 $\\frac{3}{20}$。只与非粉色相比得到 $\\frac{3}{17}$，这是比值，不是概率。",
    ),
    hardTip: t(
      "When a favorable item is added, the total grows too, so set up an equation that reflects both. A probability of $\\frac{1}{2}$ means favorable equals the rest. With $3$ pink and $17$ others, $3 + x = 17$, so $14$ pink pens must be added. Keeping the old total in the denominator gives a wrong result.",
      "加入有利物品时，总数也会增加，所以方程要同时反映两者。概率为 $\\frac{1}{2}$ 意味着有利数量等于其余数量。$3$ 支粉色、$17$ 支其他颜色时，$3 + x = 17$，所以要加 $14$ 支粉色笔。分母仍用原总数就错了。",
    ),
  },
  "sat-exam-calculating-probabilities-from-datasets": {
    intro: t(
      "A shop logs $8$ wait times: $3, 12, 7, 15, 9, 4, 11, 6$ minutes. Three of them, $12$, $15$ and $11$, exceed $10$ minutes, so the probability that a wait chosen at random exceeds $10$ minutes is $\\frac{3}{8}$.\n\nCheck: the other $5$ waits are at most $10$, and $3 + 5 = 8$.\n\nIn this lesson we find probabilities by counting in a list of data.",
      "商店记录了 $8$ 次等候时间：$3, 12, 7, 15, 9, 4, 11, 6$ 分钟。其中 $12$、$15$、$11$ 三次超过 $10$ 分钟，所以随机选一次等候超过 $10$ 分钟的概率是 $\\frac{3}{8}$。\n\n检验：其余 $5$ 次不超过 $10$，$3 + 5 = 8$。\n\n本课我们通过在数据列表中计数来求概率。",
    ),
    watch: t(
      '"Greater than" leaves out the cutoff: in $5, 8, 8, 12$, the probability of a value greater than $8$ is $\\frac{1}{4}$.',
      "“大于”不包括分界值：在 $5, 8, 8, 12$ 中，取到大于 $8$ 的值的概率是 $\\frac{1}{4}$。",
    ),
    hardWatch: t(
      "Zero is even: in $0, 3, 5, 6$, the probability of an even value is $\\frac{2}{4} = \\frac{1}{2}$.",
      "$0$ 是偶数：在 $0, 3, 5, 6$ 中，取到偶数的概率是 $\\frac{2}{4} = \\frac{1}{2}$。",
    ),
    tip: t(
      'Count the list\'s entries that satisfy the condition, counting repeats each time, and divide by the full number of entries. In $3, 8, 12, 12, 5$, those greater than $10$ number two, so the probability is $\\frac{2}{5}$. Note that "greater than" excludes the boundary value itself.',
      "数出列表中满足条件的项，重复的值每次都要算，再除以总项数。在 $3, 8, 12, 12, 5$ 中，大于 $10$ 的有两项，概率是 $\\frac{2}{5}$。注意“大于”不包括边界值本身。",
    ),
    hardTip: t(
      "A property such as even or odd also requires checking each entry in turn. Even numbers end in $0, 2, 4, 6$ or $8$; zero counts as even. In $3, 8, 12, 12, 5$, three entries are even, so the probability is $\\frac{3}{5}$. Scan the entire list, since unsorted data makes it easy to miss one.",
      "奇偶这样的性质也要逐项检查。偶数的末位是 $0, 2, 4, 6$ 或 $8$，零也是偶数。在 $3, 8, 12, 12, 5$ 中有三项是偶数，概率是 $\\frac{3}{5}$。要把整个列表扫一遍，数据未排序时很容易漏掉。",
    ),
  },
  "sat-exam-simple-probabilities-from-two-way-frequency-tables": {
    intro: t(
      "A shelter has $50$ pets: $12$ indoor dogs, $18$ outdoor dogs, $15$ indoor cats and $5$ outdoor cats. The probability that a pet chosen at random is an indoor cat is $\\frac{15}{50} = \\frac{3}{10}$.\n\nCheck: $12 + 18 + 15 + 5 = 50$, the grand total.\n\nIn this lesson we find probabilities from a two-way table when the choice is made from everyone.",
      "收容所有 $50$ 只宠物：室内狗 $12$ 只，室外狗 $18$ 只，室内猫 $15$ 只，室外猫 $5$ 只。随机选一只，是室内猫的概率为 $\\frac{15}{50} = \\frac{3}{10}$。\n\n检验：$12 + 18 + 15 + 5 = 50$，正是总计。\n\n本课我们在从所有人中选取时，由双向表求概率。",
    ),
    watch: t(
      '"A cat" uses the whole row: the probability of a cat is $\\frac{15 + 5}{50} = \\frac{20}{50}$, not $\\frac{15}{50}$.',
      "“是猫”要用整行：选到猫的概率为 $\\frac{15 + 5}{50} = \\frac{20}{50}$，不是 $\\frac{15}{50}$。",
    ),
    hardWatch: t(
      '"Or" counts each pet once: the probability of a cat or an indoor pet is $\\frac{20 + 27 - 15}{50} = \\frac{32}{50}$, since the $15$ indoor cats are in both groups.',
      "“或”要让每只宠物只算一次：选到猫或室内宠物的概率为 $\\frac{20 + 27 - 15}{50} = \\frac{32}{50}$，因为 $15$ 只室内猫同时属于两组。",
    ),
    tip: t(
      'For "one person chosen from everyone", the denominator is the grand total. An "and" condition selects a single inner cell. If $12$ people are both adults and said no, among $60$ surveyed, the probability is $\\frac{12}{60} = \\frac{1}{5}$. Dividing by a row total instead answers a conditional question.',
      "“从所有人中选一人”时，分母是总计。“且”条件对应一个内部单元格。如果 $60$ 名受访者中有 $12$ 人既是成年人又回答否，概率就是 $\\frac{12}{60} = \\frac{1}{5}$。除以行合计回答的是条件概率问题。",
    ),
    hardTip: t(
      "If the question names only one attribute, use that row's or column's total as the numerator, over the grand total. If $25$ of $60$ respondents are adults in the total column, the probability of choosing an adult is $\\frac{25}{60} = \\frac{5}{12}$. Do not pick an inner cell, which adds a second condition.",
      "题目只提到一个属性时，用那一行或那一列的合计作分子，总计作分母。若 $60$ 名受访者中合计有 $25$ 名成年人，选到成年人的概率是 $\\frac{25}{60} = \\frac{5}{12}$。不要选内部单元格，那样多加了一个条件。",
    ),
  },
  "sat-exam-conditional-probabilities-from-two-way-frequency-tables": {
    intro: t(
      "In the shelter with $15$ indoor and $5$ outdoor cats, a pet is chosen at random from the cats. The probability that it lives indoors is $\\frac{15}{20} = \\frac{3}{4}$.\n\nCheck: $\\frac{15}{20} + \\frac{5}{20} = 1$, using only the cats' row.\n\nIn this lesson we find conditional probabilities from a two-way table.",
      "收容所有 $15$ 只室内猫和 $5$ 只室外猫，从猫中随机选一只，它住在室内的概率为 $\\frac{15}{20} = \\frac{3}{4}$。\n\n检验：只用猫这一行，$\\frac{15}{20} + \\frac{5}{20} = 1$。\n\n本课我们由双向表求条件概率。",
    ),
    watch: t(
      "The condition sets the denominator: given an indoor pet, with $27$ indoor pets in all, the probability of a cat is $\\frac{15}{27}$, not $\\frac{15}{20}$.",
      "条件决定分母：已知是室内宠物（共 $27$ 只），是猫的概率为 $\\frac{15}{27}$，不是 $\\frac{15}{20}$。",
    ),
    hardWatch: t(
      "A conditional probability is not a joint one: an indoor cat from all $50$ pets has probability $\\frac{15}{50}$, but an indoor pet from the cats has probability $\\frac{15}{20}$.",
      "条件概率不同于联合概率：从全部 $50$ 只中选到室内猫的概率为 $\\frac{15}{50}$，而从猫中选到室内的概率为 $\\frac{15}{20}$。",
    ),
    tip: t(
      '"Given that" shrinks the group you choose from, so the denominator is the total for the given category. Find the matching cell within that row. If $9$ of the $15$ adults said yes, the probability of yes given adult is $\\frac{9}{15}$. The grand total plays no part in this.',
      "“已知”缩小了选取的范围，所以分母是已知类别的合计。再在那一行中找到符合的单元格。若 $15$ 名成年人中有 $9$ 人回答是，已知成年人时回答是的概率就是 $\\frac{9}{15}$。总计在这里不起作用。",
    ),
    hardTip: t(
      "The given condition may be a column instead of a row, so read it carefully: the denominator is that column's total. If $10$ people said no and $4$ of them are adults, the probability of adult given no is $\\frac{4}{10}$. Swapping the condition and the target, $\\frac{4}{15}$, is the main trap.",
      "已知条件也可能对应一列而不是一行，所以要看清：分母是那一列的合计。若 $10$ 人回答否，其中 $4$ 人是成年人，已知回答否时是成年人的概率是 $\\frac{4}{10}$。把条件和目标对调得到 $\\frac{4}{15}$，是主要的陷阱。",
    ),
  },
  "sat-exam-calculating-conditional-probabilities": {
    intro: t(
      "In a school of $500$ students, $40\\%$ play an instrument, and $25\\%$ of the players also sing: $0.4 \\times 500 = 200$ play, and $0.25 \\times 200 = 50$ also sing.\n\nCheck: $500 \\times 0.4 \\times 0.25 = 50$.\n\nIn this lesson we use conditional percents to find probabilities and counts.",
      "一所 $500$ 人的学校中，$40\\%$ 的学生演奏乐器，演奏者中有 $25\\%$ 也唱歌：$0.4 \\times 500 = 200$ 人演奏，$0.25 \\times 200 = 50$ 人也唱歌。\n\n检验：$500 \\times 0.4 \\times 0.25 = 50$。\n\n本课我们用条件百分比求概率和人数。",
    ),
    watch: t(
      "When the choice is made from the group, the answer is the second percent alone: among the players, the probability of singing is $\\frac{50}{200} = \\frac{1}{4}$.",
      "在该组内选取时，答案就是第二个百分比：在演奏者中，唱歌的概率为 $\\frac{50}{200} = \\frac{1}{4}$。",
    ),
    hardWatch: t(
      "A percent of a part multiplies: $15\\%$ of $60\\%$ is $0.15 \\times 0.6 = 0.09$, or $9\\%$ of the whole, not $75\\%$.",
      "部分的百分比要相乘：$60\\%$ 的 $15\\%$ 是 $0.15 \\times 0.6 = 0.09$，即整体的 $9\\%$，不是 $75\\%$。",
    ),
    tip: t(
      "If the chosen person comes from a named subgroup, the percent stated for that subgroup is already the probability. Other percents, and the overall size, do not matter. If $75\\%$ of a club's drivers carpool, a driver chosen at random carpools with probability $\\frac{3}{4}$. Multiplying the percents answers a different question.",
      "如果选取的人来自指定的子群，为这个子群给出的百分比就是概率。其他百分比和总人数都无关紧要。若俱乐部的司机中有 $75\\%$ 拼车，随机选一名司机，拼车的概率就是 $\\frac{3}{4}$。把百分比相乘回答的是另一个问题。",
    ),
    hardTip: t(
      "To count those in both categories, apply the percents in sequence: take the first percent of the whole, then the second of that result. Of $500$ people, if $40\\%$ drive and $25\\%$ of drivers carpool, then $200$ drive and $50$ carpool. Adding the percents, or applying the second to the whole, gives a wrong count.",
      "要数同时属于两类的人，依次应用百分比：先取总数的第一个百分比，再取结果的第二个百分比。$500$ 人中，若 $40\\%$ 开车，开车者中 $25\\%$ 拼车，则 $200$ 人开车，$50$ 人拼车。把百分比相加，或把第二个百分比用于总数，都数错了。",
    ),
  },
  "sat-exam-making-predictions-using-best-fit-lines": {
    intro: t(
      "A best-fit line for taxi fares is $y = 2.5x + 3$, in dollars for a ride of $x$ miles. It predicts that a $10$-mile ride costs $2.5 \\times 10 + 3 = 28$ dollars.\n\nCheck: $\\frac{28 - 3}{2.5} = 10$.\n\nIn this lesson we make predictions from a line of best fit and work back from a prediction.",
      "出租车车费的最佳拟合线为 $y = 2.5x + 3$（行驶 $x$ 英里的费用，美元）。它预测 $10$ 英里的车费为 $2.5 \\times 10 + 3 = 28$ 美元。\n\n检验：$\\frac{28 - 3}{2.5} = 10$。\n\n本课我们用最佳拟合线作预测，并由预测值倒推。",
    ),
    watch: t(
      "A negative slope predicts a decrease: $y = -3x + 40$ predicts $-3 \\times 5 + 40 = 25$ at $x = 5$.",
      "负斜率预测的是减少：$y = -3x + 40$ 在 $x = 5$ 处预测 $-3 \\times 5 + 40 = 25$。",
    ),
    hardWatch: t(
      "To work back from a prediction, undo the steps in reverse: for $y = 0.5x + 4$ and $y = 9$, subtract $4$ and divide by $0.5$ to get $x = 10$.",
      "由预测值倒推时，按相反顺序还原：对 $y = 0.5x + 4$ 且 $y = 9$，先减 $4$ 再除以 $0.5$，得 $x = 10$。",
    ),
    tip: t(
      "A prediction is the line's output at the given input. Substitute $x$ into the equation and calculate, multiplying before adding. For the line $y = 3x + 8$ at $x = 20$, the predicted value is $68$. A prediction is not a guarantee, and actual data points may lie off the line.",
      "预测值就是直线在给定输入处的输出。把 $x$ 代入方程计算，先乘后加。对直线 $y = 3x + 8$，在 $x = 20$ 处的预测值是 $68$。预测并不保证准确，实际数据点可能不在直线上。",
    ),
    hardTip: t(
      "To go from a predicted output back to the input, set the equation equal to that output and solve: subtract the intercept, then divide by the slope. For $y = 3x + 8$ with $y = 68$: $3x = 60$, so $x = 20$. Substituting the output as if it were $x$ is the frequent error.",
      "要从预测的输出反推输入，令方程等于这个输出再求解：减去截距，再除以斜率。对 $y = 3x + 8$，$y = 68$ 时：$3x = 60$，所以 $x = 20$。把输出当作 $x$ 代入是常见的错误。",
    ),
  },
  "sat-exam-the-slope-of-a-best-fit-line": {
    intro: t(
      "The line $y = -0.5x + 20$ models a candle's height in centimeters after $x$ hours. The slope $-0.5$ means the candle loses half a centimeter each hour.\n\nCheck: the height is $20$ at $x = 0$ and $19$ at $x = 2$, a drop of $1$ in $2$ hours.\n\nIn this lesson we interpret the slope of a best-fit line and find it from two points.",
      "直线 $y = -0.5x + 20$ 描述蜡烛燃烧 $x$ 小时后的高度（厘米）。斜率 $-0.5$ 表示蜡烛每小时变短半厘米。\n\n检验：$x = 0$ 时高度为 $20$，$x = 2$ 时为 $19$，$2$ 小时降低 $1$。\n\n本课我们解释最佳拟合线的斜率，并由两点求斜率。",
    ),
    watch: t(
      "The intercept is the value at $x = 0$, not a rate: in $y = -0.5x + 20$, $20$ is the starting height.",
      "截距是 $x = 0$ 时的值，不是变化率：在 $y = -0.5x + 20$ 中，$20$ 是起始高度。",
    ),
    hardWatch: t(
      "A slope from two points can be a fraction: $(2, 7)$ and $(6, 9)$ give $\\frac{9 - 7}{6 - 2} = \\frac{1}{2}$.",
      "由两点求出的斜率可以是分数：$(2, 7)$ 和 $(6, 9)$ 得 $\\frac{9 - 7}{6 - 2} = \\frac{1}{2}$。",
    ),
    tip: t(
      "The slope of a best-fit line is the predicted change in the output per one unit of the input. Say both units in your interpretation. For $y = 2x + 15$ modeling weight in grams after $x$ days, $2$ means a predicted gain of $2$ grams per day. The number $15$ is the predicted starting weight.",
      "最佳拟合线的斜率是输入每增加一个单位时输出的预测变化量。解释时要说出两个单位。对表示 $x$ 天后重量（克）的 $y = 2x + 15$，$2$ 表示预计每天增加 $2$ 克。$15$ 是预测的初始重量。",
    ),
    hardTip: t(
      "Given two points on the line, compute the slope as the change in $y$ over the change in $x$, subtracting in the same order. Through $(2, 9)$ and $(7, 19)$: $\\frac{19 - 9}{7 - 2} = 2$. Upside-down division, or using data points that do not lie on the line, leads to wrong values.",
      "已知直线上的两点时，用 $y$ 的变化除以 $x$ 的变化求斜率，相减的顺序要一致。过 $(2, 9)$ 和 $(7, 19)$：$\\frac{19 - 9}{7 - 2} = 2$。把分子分母颠倒，或者用了不在直线上的数据点，结果就错了。",
    ),
  },
  "sat-exam-identifying-best-fit-lines": {
    intro: t(
      "The points $(0, 20)$, $(2, 16)$, $(4, 11)$ and $(6, 8)$ fall about $2$ per unit from near $20$, so $y = -2x + 20$ fits them.\n\nCheck: at $x = 4$ the line gives $12$, within $1$ of the point $(4, 11)$.\n\nIn this lesson we choose the line that best fits a scatterplot and describe the association.",
      "点 $(0, 20)$、$(2, 16)$、$(4, 11)$、$(6, 8)$ 从约 $20$ 开始每个单位下降约 $2$，所以 $y = -2x + 20$ 符合它们。\n\n检验：在 $x = 4$ 处直线给出 $12$，与点 $(4, 11)$ 相差 $1$。\n\n本课我们选出最符合散点图的直线，并描述变量间的关系。",
    ),
    watch: t(
      "The intercept must match too: points that start near $50$ cannot fit $y = 2x + 5$, even if they rise $2$ per unit.",
      "截距也要相符：从约 $50$ 开始的点不可能符合 $y = 2x + 5$，即使它们每个单位上升 $2$。",
    ),
    hardWatch: t(
      "A negative association falls from left to right: as daily screen time rises, hours of sleep fall.",
      "负相关是从左到右下降：每天看屏幕的时间增加，睡眠时间减少。",
    ),
    tip: t(
      "Estimate two things from the scatterplot. The slope is how much the cloud rises per unit across, with the sign showing up or down. The intercept is where the cloud would hit the vertical axis. If the points rise about $2$ per unit from near $3$, choose $y = 2x + 3$. Reject options with the wrong sign first.",
      "从散点图估计两件事。斜率是点云每向右一个单位上升多少，符号表示上升或下降。截距是点云延伸到竖轴的位置。若点约每单位上升 $2$，从 $3$ 附近开始，就选 $y = 2x + 3$。先排除符号错误的选项。",
    ),
    hardTip: t(
      "To describe an association, say its direction and its form. Rising points show a positive association, falling points a negative one. If they follow a straight band, it is linear; if they curve, it is nonlinear; if they form a shapeless cloud, there is none. Check the direction from left to right.",
      "描述相关关系时，要说明方向和形式。点上升是正相关，点下降是负相关。若沿一条直带分布，是线性的；若呈曲线，是非线性的；若毫无形状，就是没有相关。方向要从左往右看。",
    ),
  },
  "sat-exam-analyzing-residuals-of-best-fit-lines": {
    intro: t(
      "A line of best fit is $y = 3x + 2$. At $x = 4$ it predicts $14$, but the data point is $(4, 12)$, so the residual is $12 - 14 = -2$: the point lies $2$ below the line.\n\nCheck: the prediction plus the residual gives the actual value, $14 - 2 = 12$.\n\nIn this lesson we find residuals and read where a point lies relative to the line.",
      "最佳拟合线为 $y = 3x + 2$。在 $x = 4$ 处预测 $14$，而数据点是 $(4, 12)$，所以残差为 $12 - 14 = -2$：点在直线下方 $2$。\n\n检验：预测值加残差得实际值，$14 - 2 = 12$。\n\n本课我们求残差，并判断点相对于直线的位置。",
    ),
    watch: t(
      "A residual of $0$ means the point is on the line: for $y = 3x + 2$, the point $(1, 5)$ has residual $5 - 5 = 0$.",
      "残差为 $0$ 表示点在直线上：对 $y = 3x + 2$，点 $(1, 5)$ 的残差为 $5 - 5 = 0$。",
    ),
    hardWatch: t(
      "A fractional slope works the same way: for $y = 0.5x + 1$, the point $(6, 5)$ has residual $5 - 4 = 1$, so it lies $1$ above the line.",
      "分数斜率也一样：对 $y = 0.5x + 1$，点 $(6, 5)$ 的残差为 $5 - 4 = 1$，所以在直线上方 $1$。",
    ),
    tip: t(
      "A residual is the actual value minus the predicted value. Compute the line's output at the point's $x$, then subtract it from the point's $y$. For the line $y = 2x + 5$ and the point $(10, 28)$, the prediction is $25$, so the residual is $3$. Reversing the subtraction flips the sign.",
      "残差等于实际值减预测值。先算直线在该点 $x$ 处的输出，再用该点的 $y$ 减去它。对直线 $y = 2x + 5$ 和点 $(10, 28)$，预测值是 $25$，残差就是 $3$。减反了，符号就相反。",
    ),
    hardTip: t(
      "The residual's sign gives the point's location: positive means above the line, negative means below, and its size is the vertical distance. For $y = 2x + 5$ and the point $(10, 21)$, the prediction is $25$, so the point is $4$ units below the line. Do not measure horizontally.",
      "残差的符号说明点的位置：正表示在直线上方，负表示在下方，其大小就是竖直距离。对 $y = 2x + 5$ 和点 $(10, 21)$，预测值是 $25$，所以这个点在直线下方 $4$ 个单位。不要按水平方向测量。",
    ),
  },
  "sat-exam-interpreting-data-plots": {
    intro: t(
      "A plot of daily visitors shows the points $(1, 30)$, $(2, 45)$, $(3, 40)$ and $(4, 55)$. The greatest number of visitors is $55$, on day $4$.\n\nCheck: $30$, $45$ and $40$ are all less than $55$.\n\nIn this lesson we read values from a plot and count the points that meet a condition.",
      "每日访客图显示点 $(1, 30)$、$(2, 45)$、$(3, 40)$、$(4, 55)$。访客最多为 $55$ 人，在第 $4$ 天。\n\n检验：$30$、$45$、$40$ 都小于 $55$。\n\n本课我们从图中读值，并数出满足条件的点。",
    ),
    watch: t(
      "Read the axis scale: if each grid line stands for $5$, a point three lines up is at $15$, not $3$.",
      "看清坐标轴的刻度：每条网格线代表 $5$ 时，高出三条线的点在 $15$，不是 $3$。",
    ),
    hardWatch: t(
      'A point exactly on the cutoff does not count for "greater than": a point at $y = 30$ is not among those with $y > 30$.',
      "恰好在分界线上的点不算“大于”：$y = 30$ 的点不在 $y > 30$ 的点之中。",
    ),
    tip: t(
      "To find the greatest $y$-value, look for the highest point on the plot and read straight across to the vertical axis. It need not be the point farthest to the right. Check the axis scale, because each gridline may stand for more than one unit, and do not report the point's $x$-value.",
      "要找最大的 $y$ 值，就找图上最高的点，水平读到竖轴上。它不一定是最右边的点。要看清坐标轴的刻度，因为每条网格线可能不止代表一个单位，也不要回答这个点的 $x$ 值。",
    ),
    hardTip: t(
      'To count points above a value, imagine a horizontal line at that height and count the points strictly above it. Points on the line do not qualify under "greater than". If points have heights $3, 6, 8, 11$ and the line is at $6$, the count is two. Do not count the gridlines.',
      "要数高于某个值的点，想象在这个高度画一条水平线，数严格在线上方的点。在“大于”的条件下，线上的点不算。若各点高度为 $3, 6, 8, 11$，线在 $6$ 处，就有两个点。不要去数网格线。",
    ),
  },
  "sat-exam-interpreting-time-series-graphs": {
    intro: t(
      "A graph of a lake's depth over $12$ months falls to a low of $3$ meters at month $8$ and then rises. The least depth is $3$ meters, reached $8$ months in.\n\nCheck: at months $7$ and $9$ the graph is above $3$.\n\nIn this lesson we read the greatest or least value of a time-series graph and when it happens.",
      "湖水深度在 $12$ 个月中的变化图：先降到第 $8$ 个月的最低点 $3$ 米，然后回升。最小深度为 $3$ 米，出现在第 $8$ 个月。\n\n检验：第 $7$ 和第 $9$ 个月时图像都高于 $3$。\n\n本课我们读出时间序列图的最大值或最小值以及出现的时间。",
    ),
    watch: t(
      "The time and the value are different coordinates: a peak at $(14, 31)$ means a value of $31$ at time $14$.",
      "时间和数值是不同的坐标：峰值在 $(14, 31)$ 表示在时间 $14$ 时数值为 $31$。",
    ),
    hardWatch: t(
      "A minimum is read the same way as a maximum: the lowest point of a graph gives both the least value and the time it occurs.",
      "最小值的读法与最大值相同：图像的最低点同时给出最小值和它出现的时间。",
    ),
    tip: t(
      "On a time graph, the horizontal axis gives when and the vertical axis gives how much. To find when something peaks, locate the highest point of the curve, then read straight down to the time axis. A peak over $x = 6$ happens $6$ hours in. The peak's height is not what is asked.",
      "在时间图上，横轴表示何时，纵轴表示多少。要找何时达到峰值，就找曲线的最高点，再竖直向下读到时间轴。峰值在 $x = 6$ 上方，表示第 $6$ 小时达到。这里问的不是峰值的高度。",
    ),
    hardTip: t(
      "The greatest amount shown is the height of the curve's highest point. Read straight across from it to the vertical axis and use the axis's units. If the curve tops out at a level of $25$, that is the answer, whichever hour it occurs. Reporting the time is the mistake to avoid here.",
      "图上的最大值就是曲线最高点的高度。从这个点水平读到竖轴，并使用竖轴的单位。若曲线的最高水平是 $25$，答案就是它，不论发生在第几小时。这里要避免回答成时间。",
    ),
  },
  "sat-exam-average-rate-of-change-from-data-plots": {
    intro: t(
      "A tank holds $50$ liters at $t = 0$ and $20$ liters at $t = 6$ minutes, so its average rate of change is $\\frac{20 - 50}{6 - 0} = -5$ liters per minute.\n\nCheck: $50 - 5 \\times 6 = 20$.\n\nIn this lesson we find average rates of change from plotted points and use a rate to find a value.",
      "水箱在 $t = 0$ 时有 $50$ 升，在 $t = 6$ 分钟时有 $20$ 升，所以平均变化率为 $\\frac{20 - 50}{6 - 0} = -5$ 升每分钟。\n\n检验：$50 - 5 \\times 6 = 20$。\n\n本课我们由图中的点求平均变化率，并用变化率求函数值。",
    ),
    watch: t(
      "An average rate uses only the endpoints: for the points $(0, 2)$, $(1, 9)$ and $(2, 4)$, the rate from $x = 0$ to $x = 2$ is $\\frac{4 - 2}{2} = 1$.",
      "平均变化率只用两个端点：对点 $(0, 2)$、$(1, 9)$、$(2, 4)$，从 $x = 0$ 到 $x = 2$ 的变化率为 $\\frac{4 - 2}{2} = 1$。",
    ),
    hardWatch: t(
      "A negative rate lowers the value: $f(1) = 10$ with a rate of $-3$ from $x = 1$ to $x = 5$ gives $f(5) = 10 - 3 \\times 4 = -2$.",
      "负的变化率使函数值减小：$f(1) = 10$，从 $x = 1$ 到 $x = 5$ 的变化率为 $-3$，得 $f(5) = 10 - 3 \\times 4 = -2$。",
    ),
    tip: t(
      "The average rate of change between two points is the change in output divided by the change in input, the slope of the segment joining them. Between $(2, 5)$ and $(6, 17)$: $\\frac{12}{4} = 3$. Dividing by the input alone, or inverting the fraction, are the typical mistakes.",
      "两点之间的平均变化率等于输出变化除以输入变化，也就是连接它们的线段的斜率。在 $(2, 5)$ 和 $(6, 17)$ 之间：$\\frac{12}{4} = 3$。只除以输入值，或者把分数颠倒，都是典型错误。",
    ),
    hardTip: t(
      "Working backward, the total change equals the rate times the input gap, and this is added to the starting output. If $f(2) = 5$ and the rate is $3$ from $x = 2$ to $x = 6$: the change is $12$, so $f(6) = 17$. Multiply by the gap, not by the final input.",
      "反过来，总变化等于变化率乘输入差，再加到起始输出上。若 $f(2) = 5$，从 $x = 2$ 到 $x = 6$ 的变化率是 $3$：变化量为 $12$，所以 $f(6) = 17$。要乘输入差，而不是最后的输入。",
    ),
  },
  "sat-exam-linear-vs-exponential-models": {
    intro: t(
      "A savings jar gains $5$ dollars a week: $10, 15, 20, 25$, a linear pattern. A bacteria count doubles each hour: $10, 20, 40, 80$, an exponential pattern.\n\nCheck: the jar's differences are all $5$; the count's ratios are all $2$.\n\nIn this lesson we tell linear models from exponential ones and evaluate exponential growth.",
      "存钱罐每周多 $5$ 美元：$10, 15, 20, 25$，是线性规律。细菌数量每小时翻倍：$10, 20, 40, 80$，是指数规律。\n\n检验：存钱罐的差都是 $5$；细菌数量的比都是 $2$。\n\n本课我们区分线性模型与指数模型，并计算指数增长的值。",
    ),
    watch: t(
      "Decay is exponential too: $80, 40, 20, 10$ has a constant factor of $\\frac{1}{2}$.",
      "衰减同样可以是指数的：$80, 40, 20, 10$ 的恒定倍数是 $\\frac{1}{2}$。",
    ),
    hardWatch: t(
      "A percent growth rate is a factor: growing $10\\%$ a year from $200$ gives $200 \\times 1.1^2 = 242$ after $2$ years, not $240$.",
      "百分比增长率就是倍数：从 $200$ 起每年增长 $10\\%$，$2$ 年后为 $200 \\times 1.1^2 = 242$，不是 $240$。",
    ),
    tip: t(
      "Check equally spaced outputs. A constant difference means a linear model, and a constant ratio means an exponential one. The values $5, 9, 13, 17$ add $4$ each time, so they are linear; $5, 10, 20, 40$ double each time, so they are exponential. Compute both when unsure.",
      "检查等间隔的输出。差固定是线性模型，比固定是指数模型。$5, 9, 13, 17$ 每次加 $4$，是线性的；$5, 10, 20, 40$ 每次翻倍，是指数的。不确定时两者都算一下。",
    ),
    hardTip: t(
      "For exponential growth, the ratio of consecutive outputs is the factor. Then the value at $x$ is the start times the factor to the power $x$. Starting at $5$ and reaching $15$ at $x = 1$ gives a factor of $3$, so at $x = 4$ the value is $5(3)^4 = 405$. Adding a constant difference is the linear error.",
      "指数增长中，相邻输出之比就是倍数。于是 $x$ 处的值等于初始值乘倍数的 $x$ 次幂。从 $5$ 开始，$x = 1$ 时为 $15$，倍数是 $3$，所以 $x = 4$ 时的值是 $5(3)^4 = 405$。加固定差值是线性思路的错误。",
    ),
  },
  "sat-exam-finding-parts-of-numbers-from-percentages": {
    intro: t(
      "A stadium with $1250$ seats is $36\\%$ full, so $0.36 \\times 1250 = 450$ seats are taken.\n\nCheck: $\\frac{450}{1250} = 0.36$, which is $36\\%$.\n\nIn this lesson we find a percent of a number and the part that is left.",
      "一座有 $1250$ 个座位的体育场坐满了 $36\\%$，所以有 $0.36 \\times 1250 = 450$ 个座位有人。\n\n检验：$\\frac{450}{1250} = 0.36$，即 $36\\%$。\n\n本课我们求一个数的百分之几，以及剩下的部分。",
    ),
    watch: t(
      "A percent above $100$ gives more than the whole: $150\\%$ of $60$ is $1.5 \\times 60 = 90$.",
      "超过 $100$ 的百分比得到的比整体还多：$60$ 的 $150\\%$ 是 $1.5 \\times 60 = 90$。",
    ),
    hardWatch: t(
      "A small percent keeps its leading zero: $4\\%$ is $0.04$, so $4\\%$ of $350$ is $14$, not $140$.",
      "小的百分比要保留前面的零：$4\\%$ 是 $0.04$，所以 $350$ 的 $4\\%$ 是 $14$，不是 $140$。",
    ),
    tip: t(
      'To find a percent of a number, write the percent as a fraction of $100$ or as a decimal and multiply. So $15\\%$ of $80$ is $0.15 \\times 80 = 12$. The word "of" means multiply. Dividing the number by the percent, or moving the decimal the wrong way, gives wrong options.',
      "求一个数的百分之几，把百分比写成以 $100$ 为分母的分数或小数，再相乘。所以 $80$ 的 $15\\%$ 是 $0.15 \\times 80 = 12$。“的”表示相乘。把这个数除以百分比，或者小数点移错方向，都会得到错误选项。",
    ),
    hardTip: t(
      "If the question asks about the rest, find the part and subtract from the whole, or use the complementary percent directly. With $80$ people and $15\\%$ cycling, $12$ cycle and $68$ do not, which also equals $85\\%$ of $80$. Stopping at the stated percent's part answers the opposite question.",
      "如果问的是其余部分，就先求这部分再从总数中减去，或者直接用互补的百分比。$80$ 人中有 $15\\%$ 骑车，则 $12$ 人骑车，$68$ 人不骑车，也等于 $80$ 的 $85\\%$。只求到给定百分比的那部分，回答的就是相反的问题。",
    ),
  },
  "sat-exam-expressing-ratios-of-numbers-as-percentages": {
    intro: t(
      "A recipe uses $3$ cups of flour among $12$ cups of ingredients: $\\frac{3}{12} = 0.25$, so flour is $25\\%$ of the mix.\n\nCheck: $0.25 \\times 12 = 3$.\n\nIn this lesson we write one number as a percent of another.",
      "一份食谱的 $12$ 杯原料中有 $3$ 杯面粉：$\\frac{3}{12} = 0.25$，所以面粉占 $25\\%$。\n\n检验：$0.25 \\times 12 = 3$。\n\n本课我们把一个数表示为另一个数的百分之几。",
    ),
    watch: t(
      "A part can be more than $100\\%$ of the base: $45$ is $\\frac{45}{30} \\times 100 = 150$ percent of $30$.",
      "部分可以超过基数的 $100\\%$：$45$ 是 $30$ 的 $\\frac{45}{30} \\times 100 = 150$ 个百分点。",
    ),
    hardWatch: t(
      "Read which part is asked: if $7$ of $8$ students pass, the percent who fail is $\\frac{1}{8} \\times 100 = 12.5$.",
      "看清问的是哪一部分：$8$ 名学生中 $7$ 名通过，不及格的百分比是 $\\frac{1}{8} \\times 100 = 12.5$。",
    ),
    tip: t(
      'To express a part as a percent of a whole, divide the part by the whole and multiply by $100$. The number after "of" is the whole. So $9$ is $\\frac{9}{45} \\times 100 = 20$ percent of $45$. Dividing the whole by the part gives a number greater than $100$ for a part below the whole.',
      "要把部分表示成整体的百分比，用部分除以整体再乘 $100$。“的”字前面的数（英文中 of 后面的数）是整体。所以 $9$ 是 $45$ 的 $\\frac{9}{45} \\times 100 = 20$ 个百分点。用整体除以部分，会得到大于 $100$ 的结果。",
    ),
    hardTip: t(
      "If the question concerns the other group, find its count by subtraction first, then divide by the whole. A team that won $9$ of $45$ games lost $36$, which is $\\frac{36}{45}$, or $80\\%$. Subtracting the winning percent from $100$ gives the same result, a useful check.",
      "如果问的是另一组，先用减法求出它的数量，再除以总数。一支球队 $45$ 场赢了 $9$ 场，就输了 $36$ 场，即 $\\frac{36}{45}$，也就是 $80\\%$。用 $100$ 减去胜率也得到同样的结果，可以用来检验。",
    ),
  },
  "sat-exam-finding-totals-from-percentages": {
    intro: t(
      "A town's $42$ firefighters make up $12\\%$ of its workers, so $0.12x = 42$ and there are $x = \\frac{42}{0.12} = 350$ workers.\n\nCheck: $0.12 \\times 350 = 42$.\n\nIn this lesson we find a whole from a part and its percent.",
      "某镇的 $42$ 名消防员占全镇职工的 $12\\%$，所以 $0.12x = 42$，职工共 $x = \\frac{42}{0.12} = 350$ 人。\n\n检验：$0.12 \\times 350 = 42$。\n\n本课我们由部分及其百分比求整体。",
    ),
    watch: t(
      "Divide by the percent, do not multiply: $18$ is $40\\%$ of $\\frac{18}{0.4} = 45$, not of $0.4 \\times 18$.",
      "要除以百分比，而不是乘：$18$ 是 $\\frac{18}{0.4} = 45$ 的 $40\\%$，不是 $0.4 \\times 18$ 的。",
    ),
    hardWatch: t(
      "The rest is the whole minus the part: if $42$ workers are $12\\%$, the other $88\\%$ are $350 - 42 = 308$ workers.",
      "其余部分是整体减去这一部分：$42$ 人占 $12\\%$ 时，其余 $88\\%$ 是 $350 - 42 = 308$ 人。",
    ),
    tip: t(
      "If a part and its percent are known, divide the part by the percent written as a decimal; the result is the whole. So if $18$ is $45\\%$ of a number, that number is $\\frac{18}{0.45} = 40$. Multiplying instead gives a value smaller than the part, which cannot be a whole.",
      "已知部分和它的百分比时，用部分除以写成小数的百分比，结果就是整体。所以若 $18$ 是某数的 $45\\%$，这个数就是 $\\frac{18}{0.45} = 40$。如果做乘法，结果比部分还小，不可能是整体。",
    ),
    hardTip: t(
      "To count the remainder, recover the total by dividing the part by its percent, then subtract the part. If $18$ people, or $45\\%$ of a group, agreed, the total is $40$, so $22$ did not. A wrong route is subtracting the percent from the part directly, which mixes units.",
      "要数其余的部分，先用部分除以它的百分比还原总数，再减去这部分。若 $18$ 人（占群体 $45\\%$）同意，总数是 $40$，所以 $22$ 人不同意。直接用部分减百分比是错的，那样混用了单位。",
    ),
  },
  "sat-exam-applying-percentages-in-succession": {
    intro: t(
      "Of $240$ seeds, $75\\%$ sprout, and $40\\%$ of the sprouts flower: $0.75 \\times 240 = 180$ sprout, and $0.4 \\times 180 = 72$ flower.\n\nCheck: $0.75 \\times 0.4 = 0.3$, and $0.3 \\times 240 = 72$.\n\nIn this lesson we take a percent of a percent of a number.",
      "$240$ 粒种子中 $75\\%$ 发芽，发芽的种子中 $40\\%$ 开花：$0.75 \\times 240 = 180$ 粒发芽，$0.4 \\times 180 = 72$ 粒开花。\n\n检验：$0.75 \\times 0.4 = 0.3$，$0.3 \\times 240 = 72$。\n\n本课我们求一个数的百分之几的百分之几。",
    ),
    watch: t(
      "The order does not matter in a product of percents: $25\\%$ of $60\\%$ of $200$ and $60\\%$ of $25\\%$ of $200$ are both $30$.",
      "百分比连乘与顺序无关：$200$ 的 $60\\%$ 的 $25\\%$ 与 $200$ 的 $25\\%$ 的 $60\\%$ 都是 $30$。",
    ),
    hardWatch: t(
      "Percents in succession do not add: $50\\%$ of $50\\%$ of a number is $25\\%$ of it, not $100\\%$.",
      "连续的百分比不能相加：一个数的 $50\\%$ 的 $50\\%$ 是它的 $25\\%$，不是 $100\\%$。",
    ),
    tip: t(
      "A percent of a percent means multiply in turn: work from the right. To find $20\\%$ of $50\\%$ of $900$, take $50\\%$ of $900$ for $450$, and then $20\\%$ of that for $90$. Adding the percents to get $70\\%$ is the classic wrong approach.",
      "百分比的百分比就是依次相乘，从右往左算。求 $900$ 的 $50\\%$ 的 $20\\%$，先算 $900$ 的 $50\\%$ 得 $450$，再算它的 $20\\%$ 得 $90$。把百分比相加得 $70\\%$ 是典型的错误做法。",
    ),
    hardTip: t(
      '"Pass the first but not the second" means the remainder of the first group. Find the first group, then take the complement of the second percent of it. Of $900$ people, $50\\%$ pass round one and $20\\%$ of those pass round two, so $450$ pass one and $80\\%$ of them, $360$, stop there.',
      "“通过第一关但没通过第二关”指的是第一组中剩下的人。先求第一组，再取第二个百分比的互补比例。$900$ 人中 $50\\%$ 通过第一轮，其中 $20\\%$ 通过第二轮，则 $450$ 人通过第一轮，其中 $80\\%$（即 $360$ 人）止步于此。",
    ),
  },
  "sat-exam-expressing-percentage-change-using-decimals": {
    intro: t(
      "A salary $s$ rises by $5\\%$, so the new salary is $s + 0.05s = 1.05s$.\n\nCheck: a salary of $100$ becomes $1.05 \\times 100 = 105$, which is $5$ more.\n\nIn this lesson we write a percent increase or decrease as multiplication by a decimal.",
      "工资 $s$ 增加 $5\\%$，所以新工资为 $s + 0.05s = 1.05s$。\n\n检验：工资 $100$ 变为 $1.05 \\times 100 = 105$，多了 $5$。\n\n本课我们把百分比的增加或减少写成乘以一个小数。",
    ),
    watch: t(
      "An increase of more than $100\\%$ gives a factor above $2$: a $150\\%$ increase multiplies by $1 + 1.5 = 2.5$.",
      "增加超过 $100\\%$ 时，倍数大于 $2$：增加 $150\\%$ 就是乘以 $1 + 1.5 = 2.5$。",
    ),
    hardWatch: t(
      "An odd percent decrease works the same way: a decrease of $7\\%$ multiplies by $1 - 0.07 = 0.93$, not by $0.07$.",
      "奇数百分比的减少也一样：减少 $7\\%$ 就是乘以 $1 - 0.07 = 0.93$，而不是乘以 $0.07$。",
    ),
    tip: t(
      "An increase of $r$ percent keeps the original and adds a share, so the multiplier is $1 + \\frac{r}{100}$. A $25\\%$ rise of $x$ is $1.25x$. The tempting expression $0.25x$ gives only the increase, and $x + 0.25$ adds a fixed number rather than a percent of $x$.",
      "增加 $r$ 个百分点，就是保留原值再加上一部分，所以乘数是 $1 + \\frac{r}{100}$。$x$ 增加 $25\\%$ 就是 $1.25x$。诱人的 $0.25x$ 只是增加量，而 $x + 0.25$ 加的是固定的数，不是 $x$ 的百分比。",
    ),
    hardTip: t(
      "A decrease of $r$ percent leaves $100 - r$ percent, so the multiplier is $1 - \\frac{r}{100}$. A $25\\%$ drop of $x$ is $0.75x$. The expression $0.25x$ is the amount lost, not what remains. Think of what share is left, then write it as a decimal.",
      "减少 $r$ 个百分点后剩下 $100 - r$ 个百分点，所以乘数是 $1 - \\frac{r}{100}$。$x$ 减少 $25\\%$ 就是 $0.75x$。$0.25x$ 是减少的量，不是剩下的量。想一想还剩多少比例，再写成小数。",
    ),
  },
  "sat-exam-calculating-percentage-change": {
    intro: t(
      "A bus fare rises from $2.5$ to $3$ dollars. The change is $0.5$, and $\\frac{0.5}{2.5} \\times 100 = 20$, so the fare rose $20\\%$.\n\nCheck: $2.5 \\times 1.2 = 3$.\n\nIn this lesson we compute percent increases and decreases from the original value.",
      "公交票价从 $2.5$ 美元涨到 $3$ 美元。变化量为 $0.5$，$\\frac{0.5}{2.5} \\times 100 = 20$，所以涨了 $20\\%$。\n\n检验：$2.5 \\times 1.2 = 3$。\n\n本课我们以原值为基准计算百分比的增加和减少。",
    ),
    watch: t(
      "The base is the original value: from $80$ to $60$ is a $25\\%$ decrease, but from $60$ to $80$ is an increase of $\\frac{100}{3}$ percent.",
      "基准是原值：从 $80$ 到 $60$ 是减少 $25\\%$，而从 $60$ 到 $80$ 是增加 $\\frac{100}{3}$ 个百分点。",
    ),
    hardWatch: t(
      "A percent increase can exceed $100$: from $40$ to $100$ the change is $60$, and $\\frac{60}{40} \\times 100 = 150$ percent.",
      "百分比增加可以超过 $100$：从 $40$ 到 $100$ 变化了 $60$，$\\frac{60}{40} \\times 100 = 150$ 个百分点。",
    ),
    tip: t(
      "Percent increase is the change divided by the original value, times $100$. The original is the earlier number. A price going from $40$ to $50$ changes by $10$, so the increase is $\\frac{10}{40} \\times 100 = 25$ percent. Dividing by the new value is the frequent trap.",
      "百分比增长等于变化量除以原值再乘 $100$。原值是较早的那个数。价格从 $40$ 涨到 $50$，变化 $10$，增长就是 $\\frac{10}{40} \\times 100 = 25$ 个百分点。除以新值是常见的陷阱。",
    ),
    hardTip: t(
      "For a decrease, the original is now the larger number, so the same change gives a smaller percent. From $50$ to $40$: $\\frac{10}{50} \\times 100 = 20$ percent. An increase and a decrease between the same two numbers are therefore not equal. Exact answers may come out as fractions.",
      "下降时，原值是较大的数，所以同样的变化量对应的百分比更小。从 $50$ 降到 $40$：$\\frac{10}{50} \\times 100 = 20$ 个百分点。因此同样两个数之间的增长率和下降率并不相等。精确答案可能是分数。",
    ),
  },
  "sat-exam-applying-percentage-change": {
    intro: t(
      "A shirt that costs $45$ dollars is $20\\%$ off: the discount is $0.2 \\times 45 = 9$, so the sale price is $45 - 9 = 36$ dollars.\n\nCheck: the sale keeps $80\\%$, and $0.8 \\times 45 = 36$.\n\nIn this lesson we apply discounts, markups and taxes to a price.",
      "一件 $45$ 美元的衬衫打八折（减 $20\\%$）：折扣额 $0.2 \\times 45 = 9$，所以折后价为 $45 - 9 = 36$ 美元。\n\n检验：折后保留 $80\\%$，$0.8 \\times 45 = 36$。\n\n本课我们对价格应用折扣、加价和税。",
    ),
    watch: t(
      "Changes applied in order multiply: a $10\\%$ markup and then a $5\\%$ tax on $200$ give $200 \\times 1.1 \\times 1.05 = 231$.",
      "依次应用的变化要相乘：$200$ 先加价 $10\\%$ 再加 $5\\%$ 的税，得 $200 \\times 1.1 \\times 1.05 = 231$。",
    ),
    hardWatch: t(
      "Tax is charged on the discounted price: $20\\%$ off $50$ and then an $8\\%$ tax gives $40 \\times 1.08 = 43.2$.",
      "税按折后价计算：$50$ 先减 $20\\%$ 再加 $8\\%$ 的税，得 $40 \\times 1.08 = 43.2$。",
    ),
    tip: t(
      "A discount leaves a share of the price, so multiply by that share instead of finding the discount and stopping. At $25\\%$ off a price of $120$, the buyer pays $75\\%$, so the sale price is $0.75 \\times 120 = 90$. The discount amount itself, $30$, is the wrong option to avoid.",
      "折扣后剩下价格的一部分，所以要乘这个比例，而不是只算出折扣额就停下。价格 $120$ 打折 $25\\%$，买家支付 $75\\%$，售价是 $0.75 \\times 120 = 90$。折扣额 $30$ 本身是要避开的错误选项。",
    ),
    hardTip: t(
      "Two increases in a row multiply; each applies to the new amount. A price of $200$ marked up $20\\%$, then taxed $5\\%$, is $200(1.2)(1.05) = 252$. Adding the percents to $25\\%$ gives $250$, which ignores tax on the markup. An exact answer may involve cents, so do not round early.",
      "连续两次增长要相乘，每次都作用于新的数额。价格 $200$ 加价 $20\\%$，再加 $5\\%$ 的税，是 $200(1.2)(1.05) = 252$。把百分比相加成 $25\\%$ 得 $250$，忽略了加价部分的税。精确答案可能带小数，不要过早取整。",
    ),
  },
  "sat-exam-finding-original-values-from-percentage-change": {
    intro: t(
      "After a $15\\%$ raise, a wage is $23$ dollars an hour, so $1.15x = 23$ and the old wage was $\\frac{23}{1.15} = 20$ dollars.\n\nCheck: $20 \\times 1.15 = 23$.\n\nIn this lesson we find an original value from the value after a percent change.",
      "加薪 $15\\%$ 后时薪为 $23$ 美元，所以 $1.15x = 23$，原时薪为 $\\frac{23}{1.15} = 20$ 美元。\n\n检验：$20 \\times 1.15 = 23$。\n\n本课我们由百分比变化后的值求原值。",
    ),
    watch: t(
      "Undo a change by dividing, not by applying the opposite change: after a $30\\%$ discount a price is $70$, so the original was $\\frac{70}{0.7} = 100$, not $70 \\times 1.3 = 91$.",
      "要用除法还原，而不是做相反的变化：打折 $30\\%$ 后价格为 $70$，原价是 $\\frac{70}{0.7} = 100$，而不是 $70 \\times 1.3 = 91$。",
    ),
    hardWatch: t(
      "A large increase is undone the same way: after a $60\\%$ increase a value is $48$, so it was $\\frac{48}{1.6} = 30$.",
      "大幅增加也这样还原：增加 $60\\%$ 后为 $48$，原值是 $\\frac{48}{1.6} = 30$。",
    ),
    tip: t(
      "A new value after an increase is the original times $1 + r$, so divide to recover the original. If a value is $130$ after a $30\\%$ rise, the original is $\\frac{130}{1.3} = 100$. Taking $30\\%$ off the new value, which gives $91$, is the classic mistake, since the percent applied to the original.",
      "增长后的新值等于原值乘 $1 + r$，所以用除法还原原值。若增长 $30\\%$ 后为 $130$，原值就是 $\\frac{130}{1.3} = 100$。从新值中减去 $30\\%$ 得 $91$ 是典型错误，因为百分比是相对原值的。",
    ),
    hardTip: t(
      "A sale price is the remaining share of the original, so divide the price by that share. After $40\\%$ off, the price paid is $60\\%$ of the original: a sale price of $90$ means an original of $\\frac{90}{0.6} = 150$. Adding $40\\%$ back onto the sale price, $126$, is the error to avoid.",
      "售价是原价的剩余比例，所以用售价除以这个比例。打折 $40\\%$ 后，支付的是原价的 $60\\%$：售价 $90$ 意味着原价为 $\\frac{90}{0.6} = 150$。在售价上加回 $40\\%$ 得 $126$，是要避免的错误。",
    ),
  },
  "sat-exam-applying-successive-percentage-changes": {
    intro: t(
      "A bike priced at $500$ dollars is marked up $15\\%$ and then discounted $15\\%$: $500 \\times 1.15 = 575$, and $575 \\times 0.85 = 488.75$ dollars.\n\nCheck: $1.15 \\times 0.85 = 0.9775$, and $500 \\times 0.9775 = 488.75$.\n\nIn this lesson we apply one percent change after another.",
      "一辆 $500$ 美元的自行车先加价 $15\\%$，再降价 $15\\%$：$500 \\times 1.15 = 575$，$575 \\times 0.85 = 488.75$ 美元。\n\n检验：$1.15 \\times 0.85 = 0.9775$，$500 \\times 0.9775 = 488.75$。\n\n本课我们依次应用多个百分比变化。",
    ),
    watch: t(
      "A decrease followed by an equal increase also loses: $1000$ down $5\\%$ and then up $5\\%$ is $1000 \\times 0.95 \\times 1.05 = 997.5$.",
      "先减少再增加相同的百分比同样会变少：$1000$ 先降 $5\\%$ 再升 $5\\%$，得 $1000 \\times 0.95 \\times 1.05 = 997.5$。",
    ),
    hardWatch: t(
      "Two increases compound: $10\\%$ and then $10\\%$ more is a $21\\%$ increase, since $1.1 \\times 1.1 = 1.21$.",
      "两次增加会复合：先增加 $10\\%$ 再增加 $10\\%$，共增加 $21\\%$，因为 $1.1 \\times 1.1 = 1.21$。",
    ),
    tip: t(
      "Each percentage change applies to the most recent value, so multiply the corresponding factors in order. A value of $500$ raised $20\\%$ and then cut $25\\%$ becomes $500(1.2)(0.75) = 450$. Adding the changes to a net $-5\\%$ gives $475$, which is wrong because the bases differ.",
      "每次百分比变化都作用于最新的值，所以按顺序乘对应的因数。$500$ 先升 $20\\%$ 再降 $25\\%$，变成 $500(1.2)(0.75) = 450$。把变化相加成净变化 $-5\\%$ 得 $475$ 是错的，因为基数不同。",
    ),
    hardTip: t(
      "An equal rise and fall do not cancel, since the fall applies to the larger amount. The product of factors is $(1 + r)(1 - r) = 1 - r^2$, always below $1$. A price of $500$ raised $20\\%$ and then cut $20\\%$ ends at $480$, not at the original.",
      "等幅的上升和下降不会抵消，因为下降作用于更大的数。因数之积是 $(1 + r)(1 - r) = 1 - r^2$，总小于 $1$。价格 $500$ 先升 $20\\%$ 再降 $20\\%$，最后是 $480$，回不到原价。",
    ),
  },
  "sat-exam-multistep-percentage-problems": {
    intro: t(
      "A baker makes $250$ rolls, sells $60\\%$ by noon and $50\\%$ of the rest later: $250 - 150 = 100$ remain at noon, and $100 - 50 = 50$ at the end.\n\nCheck: $250 \\times 0.4 \\times 0.5 = 50$.\n\nIn this lesson we follow a quantity through several percent changes, each on what remains.",
      "面包师做了 $250$ 个面包，中午前卖出 $60\\%$，之后又卖出剩下的 $50\\%$：中午剩 $250 - 150 = 100$ 个，最后剩 $100 - 50 = 50$ 个。\n\n检验：$250 \\times 0.4 \\times 0.5 = 50$。\n\n本课我们跟踪一个量经过几次百分比变化，每次都以剩余量为基准。",
    ),
    watch: t(
      "Percents of a remainder do not subtract from the original: selling $30\\%$ and then $30\\%$ of the rest leaves $0.7 \\times 0.7 = 0.49$, or $49\\%$, not $40\\%$.",
      "对剩余量取的百分比不能直接从原量中减：先卖 $30\\%$，再卖剩下的 $30\\%$，剩 $0.7 \\times 0.7 = 0.49$，即 $49\\%$，不是 $40\\%$。",
    ),
    hardWatch: t(
      "Keep the base straight: $25\\%$ of what is left after costs of $60\\%$ is $0.25 \\times 0.4 = 0.1$, or $10\\%$ of the revenue.",
      "看清基准：扣除 $60\\%$ 成本后余额的 $25\\%$，是收入的 $0.25 \\times 0.4 = 0.1$，即 $10\\%$。",
    ),
    tip: t(
      "Track what is left at each stage: the second percent refers to the remaining items, not the original. If a shop has $400$ books and sells $25\\%$ in June and $50\\%$ of the remainder in July, then $300$ remain after June and $150$ after July. Adding the percents is wrong.",
      "跟踪每个阶段剩下多少：第二个百分比针对的是剩余量，而不是原来的量。书店有 $400$ 本书，六月卖出 $25\\%$，七月卖出剩余的 $50\\%$，那么六月后剩 $300$ 本，七月后剩 $150$ 本。把百分比相加是错的。",
    ),
    hardTip: t(
      "A money story works the same way: remove the first share from the total, then work with what remains. Answer in the requested units, here thousands. With $900$ thousand dollars, costs of $20\\%$ leave $720$; paying $25\\%$ of that leaves $540$ thousand. Report the leftover, not the sum paid out.",
      "金额情境也是同样的道理：先从总额中去掉第一部分，再处理剩下的。按题目要求的单位作答，这里是千美元。$900$ 千美元，成本占 $20\\%$ 后剩 $720$；再付其中的 $25\\%$ 后剩 $540$ 千美元。回答剩余的数额，而不是付出的金额。",
    ),
  },
  "sat-exam-unit-conversions-to-smaller-units-of-length": {
    intro: t(
      "A ribbon $3$ yards long is $3 \\times 3 = 9$ feet, which is $9 \\times 12 = 108$ inches.\n\nCheck: a yard is $36$ inches, and $3 \\times 36 = 108$.\n\nIn this lesson we convert lengths to smaller units by multiplying.",
      "一条 $3$ 码长的丝带是 $3 \\times 3 = 9$ 英尺，即 $9 \\times 12 = 108$ 英寸。\n\n检验：一码是 $36$ 英寸，$3 \\times 36 = 108$。\n\n本课我们用乘法把长度换算成更小的单位。",
    ),
    watch: t(
      "A smaller unit always gives a larger number, decimals included: $1.5$ feet is $1.5 \\times 12 = 18$ inches.",
      "换成更小的单位，数总会变大，小数也一样：$1.5$ 英尺是 $1.5 \\times 12 = 18$ 英寸。",
    ),
    hardWatch: t(
      "Mixed lengths add after converting: $2$ kilometers $350$ meters is $2 \\times 1000 + 350 = 2350$ meters.",
      "混合单位的长度要先换算再相加：$2$ 千米 $350$ 米是 $2 \\times 1000 + 350 = 2350$ 米。",
    ),
    tip: t(
      "Going to a smaller unit needs more of them, so multiply by the conversion number. Since $1$ foot is $12$ inches, $9$ feet is $108$ inches. If your answer is smaller than the original number, you divided by mistake, which is exactly what the wrong option does.",
      "换算成更小的单位，数量会变多，所以要乘换算数。因为 $1$ 英尺是 $12$ 英寸，$9$ 英尺就是 $108$ 英寸。如果结果比原来的数还小，那就是误做了除法，错误选项正是这样来的。",
    ),
    hardTip: t(
      "A length in two units needs one extra step: convert the larger part by multiplying, then add the smaller part, which is already in the target unit. So $5$ meters and $35$ centimeters is $5(100) + 35 = 535$ centimeters. Reading it as $5.35$ or writing $5035$ both misplace the digits.",
      "用两种单位表示的长度要多一步：把较大单位的部分相乘换算，再加上已是目标单位的较小部分。所以 $5$ 米 $35$ 厘米就是 $5(100) + 35 = 535$ 厘米。写成 $5.35$ 或 $5035$ 都把数位弄错了。",
    ),
  },
  "sat-exam-unit-conversions-to-larger-units-of-length": {
    intro: t(
      "A runner covers $12750$ meters, which is $\\frac{12750}{1000} = 12.75$ kilometers.\n\nCheck: $12.75 \\times 1000 = 12750$.\n\nIn this lesson we convert lengths to larger units by dividing.",
      "一名跑步者跑了 $12750$ 米，即 $\\frac{12750}{1000} = 12.75$ 千米。\n\n检验：$12.75 \\times 1000 = 12750$。\n\n本课我们用除法把长度换算成更大的单位。",
    ),
    watch: t(
      "A larger unit gives a smaller number: $45$ millimeters is $\\frac{45}{10} = 4.5$ centimeters.",
      "换成更大的单位，数会变小：$45$ 毫米是 $\\frac{45}{10} = 4.5$ 厘米。",
    ),
    hardWatch: t(
      "Check the factor for the units given: $250$ centimeters is $2.5$ meters, but $250$ millimeters is $0.25$ meters.",
      "根据所给单位确定换算因数：$250$ 厘米是 $2.5$ 米，而 $250$ 毫米是 $0.25$ 米。",
    ),
    tip: t(
      "Larger units are fewer, so divide by the conversion number. Since $100$ centimeters make $1$ meter, $700$ centimeters is $7$ meters. Multiply only when going down to a smaller unit; a result larger than where you began means the operation was reversed.",
      "换算成更大的单位，数量会变少，所以要除以换算数。因为 $100$ 厘米是 $1$ 米，$700$ 厘米就是 $7$ 米。只有换算成更小的单位时才相乘；结果比原来更大，说明运算做反了。",
    ),
    hardTip: t(
      "The same division can leave a non-integer, which the answer may show as a decimal or a fraction. For $5500$ meters, divide by $1{,}000$ to get $5.5$ kilometers, the same as $\\frac{11}{2}$. Move the decimal three places left, and check that you moved it the proper way.",
      "同样的除法可能得到非整数，答案可能写成小数或分数。$5500$ 米除以 $1{,}000$ 得 $5.5$ 千米，也就是 $\\frac{11}{2}$。小数点向左移三位，并确认方向正确。",
    ),
  },
  "sat-exam-unit-conversions-between-units-of-mass-and-volume": {
    intro: t(
      "A bottle holds $1.5$ liters, which is $1.5 \\times 1000 = 1500$ milliliters, enough for $\\frac{1500}{250} = 6$ glasses of $250$ milliliters.\n\nCheck: $6 \\times 250 = 1500$.\n\nIn this lesson we convert units of mass and volume and count servings.",
      "一个瓶子装 $1.5$ 升，即 $1.5 \\times 1000 = 1500$ 毫升，可以倒 $\\frac{1500}{250} = 6$ 杯 $250$ 毫升的饮料。\n\n检验：$6 \\times 250 = 1500$。\n\n本课我们换算质量和体积单位，并计算份数。",
    ),
    watch: t(
      "Grams to kilograms divides: $750$ grams is $\\frac{750}{1000} = 0.75$ kilograms.",
      "克换成千克要除：$750$ 克是 $\\frac{750}{1000} = 0.75$ 千克。",
    ),
    hardWatch: t(
      "Convert before dividing into servings: $3$ liters makes $\\frac{3000}{150} = 20$ cups of $150$ milliliters, not $\\frac{3}{150}$ of a cup.",
      "先换算再分份：$3$ 升可倒 $\\frac{3000}{150} = 20$ 杯 $150$ 毫升，而不是 $\\frac{3}{150}$ 杯。",
    ),
    tip: t(
      "Going from kilograms to grams means a smaller unit, so multiply by $1{,}000$; to go back, divide. Thus $6$ kilograms is $6{,}000$ grams. Use the same reasoning for liters and milliliters. Check the size of the result: grams must come out as a much bigger number.",
      "从千克换算成克是换成更小的单位，所以乘 $1{,}000$；反过来就除。因此 $6$ 千克是 $6{,}000$ 克。升和毫升也是同样的道理。检查结果的大小：克数必须大得多。",
    ),
    hardTip: t(
      "To count portions, first express the whole and the portion in the same unit, then divide. A tank of $3$ liters holds $3{,}000$ milliliters, so servings of $250$ milliliters number $12$. Dividing without converting, $\\frac{3}{250}$, gives an absurdly small count, which is the sign of a unit mismatch.",
      "要数份数，先把总量和每份用同一单位表示，再相除。$3$ 升的容器装 $3{,}000$ 毫升，每份 $250$ 毫升就有 $12$ 份。不换算就除，得 $\\frac{3}{250}$，结果小得离谱，这正是单位不一致的信号。",
    ),
  },
  "sat-exam-two-step-unit-conversions": {
    intro: t(
      "A $2.5$-hour flight lasts $2.5 \\times 60 = 150$ minutes, which is $150 \\times 60 = 9000$ seconds.\n\nCheck: an hour is $3600$ seconds, and $2.5 \\times 3600 = 9000$.\n\nIn this lesson we convert in two steps through a middle unit.",
      "一次 $2.5$ 小时的飞行历时 $2.5 \\times 60 = 150$ 分钟，即 $150 \\times 60 = 9000$ 秒。\n\n检验：一小时是 $3600$ 秒，$2.5 \\times 3600 = 9000$。\n\n本课我们经过一个中间单位分两步换算。",
    ),
    watch: t(
      "Chain the factors one unit at a time: $3$ gallons is $3 \\times 4 = 12$ quarts, which is $12 \\times 2 = 24$ pints.",
      "逐个单位连乘换算因数：$3$ 加仑是 $3 \\times 4 = 12$ 夸脱，即 $12 \\times 2 = 24$ 品脱。",
    ),
    hardWatch: t(
      "Going to larger units divides at each step: $7200$ seconds is $\\frac{7200}{60} = 120$ minutes, which is $\\frac{120}{60} = 2$ hours.",
      "换成更大的单位，每一步都要除：$7200$ 秒是 $\\frac{7200}{60} = 120$ 分钟，即 $\\frac{120}{60} = 2$ 小时。",
    ),
    tip: t(
      "A conversion through a middle unit chains two factors. Hours to seconds goes hours to minutes and minutes to seconds, so multiply by $60$ twice. Thus $3$ hours is $3(60)(60) = 10{,}800$ seconds. Stopping after one factor gives the minutes, which is a listed wrong choice.",
      "经过中间单位的换算要连乘两个因数。小时到秒要经过小时到分钟、分钟到秒，所以乘两次 $60$。因此 $3$ 小时是 $3(60)(60) = 10{,}800$ 秒。只乘一个因数得到的是分钟数，这是预设的错误选项。",
    ),
    hardTip: t(
      "A rate question also involves two steps: multiply the rate by the time to get the amount, then change its unit. A pump giving $3$ gallons per minute for $5$ minutes gives $15$ gallons, or $60$ quarts at $4$ quarts per gallon. The minutes cancel, leaving the required unit.",
      "变化率问题也有两步：用变化率乘时间得到数量，再换算单位。水泵每分钟 $3$ 加仑，运行 $5$ 分钟得 $15$ 加仑，按每加仑 $4$ 夸脱就是 $60$ 夸脱。分钟相互抵消，只留下需要的单位。",
    ),
  },
  "sat-exam-unit-conversions-between-mixed-units": {
    intro: t(
      "A baby weighs $7$ pounds $5$ ounces. A pound is $16$ ounces, so the weight is $7 \\times 16 + 5 = 117$ ounces.\n\nCheck: $117 - 112 = 5$, fewer than $16$, so the pounds and ounces match.\n\nIn this lesson we convert a measurement in mixed units to a single unit.",
      "一个婴儿重 $7$ 磅 $5$ 盎司。一磅是 $16$ 盎司，所以体重为 $7 \\times 16 + 5 = 117$ 盎司。\n\n检验：$117 - 112 = 5$，少于 $16$，所以磅与盎司都对得上。\n\n本课我们把混合单位的量换算成单一单位。",
    ),
    watch: t(
      "Converting back gives a remainder, not a decimal: $100$ minutes is $1$ hour $40$ minutes, not $1.4$ hours.",
      "换算回去得到的是余数，不是小数：$100$ 分钟是 $1$ 小时 $40$ 分钟，不是 $1.4$ 小时。",
    ),
    hardWatch: t(
      "Each pair of units has its own factor: $1$ yard $2$ feet is $1 \\times 3 + 2 = 5$ feet, using $3$ feet per yard.",
      "每对单位都有自己的换算因数：$1$ 码 $2$ 英尺是 $1 \\times 3 + 2 = 5$ 英尺，用的是每码 $3$ 英尺。",
    ),
    tip: t(
      "A measurement in two units converts to the smaller one in two steps: multiply the larger part by the conversion number and add the smaller part. So $6$ feet $5$ inches is $6(12) + 5 = 77$ inches. Writing $65$ by placing digits together ignores that a foot is $12$ inches.",
      "用两种单位表示的量换算成较小单位要两步：较大单位的部分乘换算数，再加上较小单位的部分。所以 $6$ 英尺 $5$ 英寸是 $6(12) + 5 = 77$ 英寸。把数字拼成 $65$ 忽略了 $1$ 英尺是 $12$ 英寸。",
    ),
    hardTip: t(
      "Durations work the same way, with $60$ as the conversion number. So $4$ hours $15$ minutes is $4(60) + 15 = 255$ minutes. Treating it as a decimal, $4.15$ hours, is wrong: $15$ minutes is a quarter of an hour, not $0.15$ of one.",
      "时长也是同样的道理，换算数是 $60$。所以 $4$ 小时 $15$ 分钟是 $4(60) + 15 = 255$ 分钟。把它当成小数 $4.15$ 小时是错的：$15$ 分钟是四分之一小时，而不是 $0.15$ 小时。",
    ),
  },
  "sat-exam-converting-between-mixed-units-containing-squares": {
    intro: t(
      "A rug is $2$ yards by $3$ yards, an area of $6$ square yards. Each square yard is $3 \\times 3 = 9$ square feet, so the rug covers $6 \\times 9 = 54$ square feet.\n\nCheck: in feet the rug is $6$ by $9$, and $6 \\times 9 = 54$.\n\nIn this lesson we convert areas by squaring the length factor.",
      "一块地毯长 $2$ 码、宽 $3$ 码，面积 $6$ 平方码。每平方码是 $3 \\times 3 = 9$ 平方英尺，所以地毯面积为 $6 \\times 9 = 54$ 平方英尺。\n\n检验：用英尺表示，地毯是 $6$ 乘 $9$，$6 \\times 9 = 54$。\n\n本课我们通过把长度换算因数平方来换算面积。",
    ),
    watch: t(
      "Volumes cube the factor: $1$ cubic foot is $12 \\times 12 \\times 12 = 1728$ cubic inches.",
      "体积要把换算因数立方：$1$ 立方英尺是 $12 \\times 12 \\times 12 = 1728$ 立方英寸。",
    ),
    hardWatch: t(
      "Metric areas square the factor too: $3$ square meters is $3 \\times 100 \\times 100 = 30000$ square centimeters.",
      "公制面积同样要平方：$3$ 平方米是 $3 \\times 100 \\times 100 = 30000$ 平方厘米。",
    ),
    tip: t(
      "A square foot is a square of side $12$ inches, so it holds $12^2 = 144$ square inches, not $12$. Multiply the area by the square of the length conversion number. So $3$ square feet is $432$ square inches. Using the plain length factor gives the wrong option.",
      "一平方英尺是边长 $12$ 英寸的正方形，所以含 $12^2 = 144$ 平方英寸，而不是 $12$。用面积乘长度换算数的平方。所以 $3$ 平方英尺是 $432$ 平方英寸。只用长度换算数就会得到错误选项。",
    ),
    hardTip: t(
      "Apply the same rule to any pair of units: square the length conversion number. With $1$ yard equal to $3$ feet, one square yard is $9$ square feet, so a rug of $7$ square yards covers $63$ square feet. For volume the number would be cubed instead.",
      "任何一对单位都适用同样的规则：把长度换算数平方。$1$ 码等于 $3$ 英尺，一平方码就是 $9$ 平方英尺，所以 $7$ 平方码的地毯覆盖 $63$ 平方英尺。如果是体积，则要取立方。",
    ),
  },
  "sat-exam-ratios": {
    intro: t(
      "A bag has $6$ red beads and $10$ blue beads. Red to blue is $6:10 = 3:5$, and red to all the beads is $\\frac{6}{16} = \\frac{3}{8}$.\n\nCheck: blue is $\\frac{10}{16} = \\frac{5}{8}$ of the beads, and $\\frac{3}{8} + \\frac{5}{8} = 1$.\n\nIn this lesson we write ratios of parts and wholes and scale them.",
      "袋中有 $6$ 颗红珠和 $10$ 颗蓝珠。红与蓝的比是 $6:10 = 3:5$，红与全部珠子的比是 $\\frac{6}{16} = \\frac{3}{8}$。\n\n检验：蓝珠占 $\\frac{10}{16} = \\frac{5}{8}$，$\\frac{3}{8} + \\frac{5}{8} = 1$。\n\n本课我们写出部分与部分、部分与整体的比，并按比例放大。",
    ),
    watch: t(
      "A part-to-part ratio is not a fraction of the whole: $3:5$ means the first part is $\\frac{3}{8}$ of the total, not $\\frac{3}{5}$.",
      "部分与部分的比不是占整体的分数：$3:5$ 表示前一部分占总量的 $\\frac{3}{8}$，不是 $\\frac{3}{5}$。",
    ),
    hardWatch: t(
      "The scale can be a fraction: if $2:7$ has first term $5$, the scale is $\\frac{5}{2}$ and the second term is $\\frac{35}{2}$.",
      "倍数可以是分数：若 $2:7$ 的前项为 $5$，倍数是 $\\frac{5}{2}$，后项是 $\\frac{35}{2}$。",
    ),
    tip: t(
      "A ratio of a part to the whole needs the whole, which is the sum of the parts. With $18$ cats and $6$ dogs, the ratio of cats to all pets is $\\frac{18}{24} = \\frac{3}{4}$. Comparing cats with dogs instead gives a part-to-part ratio, a distinct question that the options exploit.",
      "部分与整体之比需要整体，也就是各部分之和。有 $18$ 只猫和 $6$ 只狗时，猫与所有宠物之比是 $\\frac{18}{24} = \\frac{3}{4}$。拿猫与狗比，得到的是部分与部分之比，这是另一个问题，选项正利用了这一点。",
    ),
    hardTip: t(
      "From a ratio and one actual value, find the scale factor by dividing the value by its part in the ratio, then multiply the other part by it. With a ratio $3:5$ and the first value $21$, the scale is $7$, so the second value is $35$. Adding a fixed difference does not preserve a ratio.",
      "已知比例和一个实际值时，用这个值除以它在比例中的份数，求出比例系数，再乘另一份。比例为 $3:5$、第一个值为 $21$ 时，系数是 $7$，第二个值就是 $35$。加固定的差值不能保持比例。",
    ),
  },
  "sat-exam-applying-ratios": {
    intro: t(
      "Concrete mixes cement, sand and gravel in the ratio $1:2:3$. A $30$-kilogram batch has $6$ parts of $5$ kilograms: $5$ of cement, $10$ of sand and $15$ of gravel.\n\nCheck: $5 + 10 + 15 = 30$.\n\nIn this lesson we split a total in a given ratio and find a total from one part.",
      "混凝土按水泥、沙、石子 $1:2:3$ 配制。$30$ 千克的一批共 $6$ 份，每份 $5$ 千克：水泥 $5$，沙 $10$，石子 $15$。\n\n检验：$5 + 10 + 15 = 30$。\n\n本课我们按比分配总量，并由一部分求总量。",
    ),
    watch: t(
      "A ratio with three terms has as many parts as its terms add to: $2:3:5$ splits a total into $10$ parts.",
      "三项的比的总份数是各项之和：$2:3:5$ 把总量分成 $10$ 份。",
    ),
    hardWatch: t(
      "From one ingredient to the total: with $1:2:3$ and $12$ kilograms of sand, one part is $6$ kilograms and the total is $6 \\times 6 = 36$ kilograms.",
      "由一种原料求总量：按 $1:2:3$ 且沙为 $12$ 千克，一份是 $6$ 千克，总量为 $6 \\times 6 = 36$ 千克。",
    ),
    tip: t(
      "A ratio $a:b$ splits a total into $a + b$ equal parts. Divide the total by the number of parts, then multiply by the share you want. Flour and sugar in the ratio $5:3$, with $40$ cups in all: one part is $5$ cups, so flour is $25$ cups. Dividing the total by one ratio number alone is wrong.",
      "比例 $a:b$ 把总量分成 $a + b$ 等份。用总量除以份数，再乘所要的份数。面粉与糖之比为 $5:3$，共 $40$ 杯：一份是 $5$ 杯，面粉就是 $25$ 杯。只用其中一个比例数去除总量是错的。",
    ),
    hardTip: t(
      "Starting from one ingredient, reverse the steps: divide its amount by its ratio number to get one part, then multiply by the total parts. With flour to sugar $5:3$ and $25$ cups of flour, one part is $5$, so the mixture totals $8(5) = 40$ cups. Report the total, not just the other ingredient.",
      "从一种成分出发时，把步骤反过来：用它的量除以它的比例数，得到一份，再乘总份数。面粉与糖之比为 $5:3$，面粉 $25$ 杯，一份是 $5$，总量就是 $8(5) = 40$ 杯。要回答总量，而不只是另一种成分。",
    ),
  },
  "sat-exam-working-with-ratios-in-various-settings": {
    intro: t(
      "A model car is built at a scale of $1:24$, so a model $10$ centimeters long stands for a car $10 \\times 24 = 240$ centimeters long.\n\nCheck: $\\frac{240}{10} = 24$.\n\nIn this lesson we use scales and chains of ratios.",
      "一辆模型车按 $1:24$ 的比例制作，所以 $10$ 厘米长的模型代表 $10 \\times 24 = 240$ 厘米长的汽车。\n\n检验：$\\frac{240}{10} = 24$。\n\n本课我们运用比例尺和连比。",
    ),
    watch: t(
      "A scale need not be a whole number per unit: if $3$ centimeters stands for $10$ kilometers, then $12$ centimeters stands for $40$ kilometers.",
      "比例尺不一定每单位是整数：若 $3$ 厘米代表 $10$ 千米，则 $12$ 厘米代表 $40$ 千米。",
    ),
    hardWatch: t(
      "Link two ratios through their shared term: $a:b = 2:3$ and $b:c = 4:5$ give $a:b:c = 8:12:15$, with $b$ written as $12$ in both.",
      "通过公共项连接两个比：$a:b = 2:3$，$b:c = 4:5$，把 $b$ 都写成 $12$，得 $a:b:c = 8:12:15$。",
    ),
    tip: t(
      "A map scale is a constant rate. Find the value of one unit by dividing, then multiply by the number of units required. If $4$ centimeters represent $100$ kilometers, one centimeter is $25$ kilometers, and $3$ centimeters represent $75$ kilometers. Setting up the proportion also works if the units line up.",
      "地图比例尺是固定的比率。用除法求出一个单位代表多少，再乘所需的单位数。若 $4$ 厘米代表 $100$ 千米，一厘米就是 $25$ 千米，$3$ 厘米代表 $75$ 千米。单位对齐时，列比例式也可以。",
    ),
    hardTip: t(
      "With two linked ratios, work through the shared variable step by step. If $a:b = 5:3$ and $b:c = 2:7$ and $c = 21$: since $21$ is $3$ times $7$, $b = 6$, and then $a = \\frac{5}{3}(6) = 10$. The two ratio numbers for $b$ differ, so do not simply line them up side by side.",
      "两个比例相连时，通过共同的变量一步步推。若 $a:b = 5:3$、$b:c = 2:7$ 且 $c = 21$：因为 $21$ 是 $7$ 的 $3$ 倍，所以 $b = 6$，于是 $a = \\frac{5}{3}(6) = 10$。两个比例中 $b$ 对应的数不同，不能直接并排对应。",
    ),
  },
  "sat-exam-rate-problems": {
    intro: t(
      "A faucet drips $3$ milliliters a minute, so in $2$ hours, which is $120$ minutes, it drips $3 \\times 120 = 360$ milliliters.\n\nCheck: $\\frac{360}{120} = 3$ milliliters per minute.\n\nIn this lesson we use rates to find amounts and find unit rates.",
      "水龙头每分钟滴 $3$ 毫升，所以 $2$ 小时即 $120$ 分钟内滴 $3 \\times 120 = 360$ 毫升。\n\n检验：$\\frac{360}{120} = 3$ 毫升每分钟。\n\n本课我们用速率求数量，并求单位速率。",
    ),
    watch: t(
      "Match the time units before multiplying: $40$ words per minute for $90$ seconds is $40 \\times 1.5 = 60$ words.",
      "相乘前要统一时间单位：每分钟 $40$ 个词，打 $90$ 秒是 $40 \\times 1.5 = 60$ 个词。",
    ),
    hardWatch: t(
      "The unit rate can be a decimal: $51$ dollars for $6$ hours is $\\frac{51}{6} = 8.5$ dollars an hour, so $4$ hours pay $8.5 \\times 4 = 34$ dollars.",
      "单位速率可以是小数：$6$ 小时挣 $51$ 美元，即每小时 $\\frac{51}{6} = 8.5$ 美元，所以 $4$ 小时挣 $8.5 \\times 4 = 34$ 美元。",
    ),
    tip: t(
      "A total is the rate multiplied by the time, and the units confirm it: pages per minute times minutes leaves pages. A machine making $7$ parts per minute makes $35$ parts in $5$ minutes. Dividing instead gives a meaningless number of minutes per part, which the options may include.",
      "总量等于变化率乘时间，单位也能印证：每分钟的页数乘分钟，剩下的就是页数。每分钟生产 $7$ 个零件的机器，$5$ 分钟生产 $35$ 个。做除法得到的是每个零件用时之类的无关数字，选项中可能有它。",
    ),
    hardTip: t(
      "If the rate is hidden, first find the unit rate by dividing the given amount by the given time, then multiply by the new time. Someone paid $60$ dollars for $5$ hours earns $12$ per hour, so $3$ hours pay $36$. Scaling by adding hours rather than by multiplying breaks the proportion.",
      "如果变化率没有直接给出，先用已知的量除以已知的时间，求出单位变化率，再乘新的时间。$5$ 小时挣 $60$ 美元，每小时就是 $12$ 美元，$3$ 小时挣 $36$ 美元。按加减小时数来估算会破坏比例关系。",
    ),
  },
  "sat-exam-multistep-rate-problems": {
    intro: t(
      "A copier makes $40$ copies a minute, and paper comes in packs of $500$ sheets for $6$ dollars. In $25$ minutes it uses $40 \\times 25 = 1000$ sheets, which is $2$ packs, or $12$ dollars.\n\nCheck: $\\frac{6}{500} = 0.012$ dollars a sheet, and $1000 \\times 0.012 = 12$.\n\nIn this lesson we chain rates and combine rates that work together.",
      "复印机每分钟复印 $40$ 张，纸每包 $500$ 张、售价 $6$ 美元。$25$ 分钟用纸 $40 \\times 25 = 1000$ 张，即 $2$ 包，共 $12$ 美元。\n\n检验：每张 $\\frac{6}{500} = 0.012$ 美元，$1000 \\times 0.012 = 12$。\n\n本课我们把速率串联起来，并合并同时工作的速率。",
    ),
    watch: t(
      "A price per pack becomes a price per item by dividing: a $12$-pack for $9$ dollars is $\\frac{9}{12} = 0.75$ dollars each.",
      "每包的价格除以个数得每个的价格：$12$ 个一包售 $9$ 美元，每个 $\\frac{9}{12} = 0.75$ 美元。",
    ),
    hardWatch: t(
      "Rates of a job add like other rates: painters doing $\\frac{1}{4}$ and $\\frac{1}{6}$ of a room an hour do $\\frac{5}{12}$ together, so the room takes $\\frac{12}{5}$ hours.",
      "完成工作的速率也可以相加：两位油漆工每小时分别刷 $\\frac{1}{4}$ 和 $\\frac{1}{6}$ 个房间，合起来每小时刷 $\\frac{5}{12}$，所以刷完一间需 $\\frac{12}{5}$ 小时。",
    ),
    tip: t(
      "Chain the rates so that units cancel. First find the count produced, then the value per item, and finally multiply. A press makes $30$ labels per hour, and packs of $5$ labels sell for $10$ dollars, so each label is worth $2$ dollars; in $3$ hours it makes $90$ labels, worth $180$ dollars.",
      "把几个变化率连起来，让单位相互抵消。先求产量，再求每件的价值，最后相乘。印刷机每小时印 $30$ 张标签，每包 $5$ 张卖 $10$ 美元，所以每张值 $2$ 美元；$3$ 小时印 $90$ 张，价值 $180$ 美元。",
    ),
    hardTip: t(
      "When two machines work together, their rates add. Then time is the amount divided by the combined rate. Pumps of $15$ and $25$ liters per minute together deliver $40$ per minute, so $120$ liters take $3$ minutes. Averaging the separate times, or adding them, does not model joint work.",
      "两台机器一起工作时，变化率相加。时间等于总量除以合计变化率。每分钟 $15$ 升和 $25$ 升的水泵合起来每分钟 $40$ 升，所以 $120$ 升要 $3$ 分钟。把各自的时间平均或相加，都不能表示合作。",
    ),
  },
  "sat-exam-speed-problems": {
    intro: t(
      "A cyclist rides $18$ kilometers in $45$ minutes, which is $0.75$ hours, so her speed is $\\frac{18}{0.75} = 24$ kilometers per hour.\n\nCheck: $24 \\times 0.75 = 18$.\n\nIn this lesson we use distance, speed and time, and find average speeds.",
      "一名骑车人 $45$ 分钟（即 $0.75$ 小时）骑了 $18$ 千米，所以速度为 $\\frac{18}{0.75} = 24$ 千米每小时。\n\n检验：$24 \\times 0.75 = 18$。\n\n本课我们运用路程、速度与时间的关系，并求平均速度。",
    ),
    watch: t(
      "Convert minutes to hours with a speed per hour: $30$ minutes at $60$ miles per hour is $60 \\times 0.5 = 30$ miles, not $1800$.",
      "速度按小时计时，要把分钟化成小时：以每小时 $60$ 英里行驶 $30$ 分钟是 $60 \\times 0.5 = 30$ 英里，不是 $1800$。",
    ),
    hardWatch: t(
      "Equal distances do not give the plain average of the speeds: $60$ kilometers at $30$ and $60$ kilometers at $60$ take $3$ hours, so the average is $\\frac{120}{3} = 40$, not $45$.",
      "路程相等时，平均速度不是两个速度的简单平均：以 $30$ 行驶 $60$ 千米、以 $60$ 行驶 $60$ 千米共用 $3$ 小时，平均速度是 $\\frac{120}{3} = 40$，不是 $45$。",
    ),
    tip: t(
      "Distance equals speed times time, as long as the time is in the unit used by the speed. At $55$ miles per hour for $4$ hours, the distance is $220$ miles. If a duration comes in minutes, convert it to hours first. Dividing here would give hours per mile.",
      "距离等于速度乘时间，前提是时间的单位与速度一致。以每小时 $55$ 英里行驶 $4$ 小时，距离是 $220$ 英里。如果时长以分钟给出，要先换算成小时。这里做除法得到的是每英里的用时。",
    ),
    hardTip: t(
      "Average speed is total distance over total time, not the average of the speeds. Find each leg's distance, add them, and divide by the total hours. Driving $30$ miles per hour for $1$ hour and $60$ for $2$ hours covers $150$ miles in $3$ hours, an average of $50$, not $45$.",
      "平均速度等于总路程除以总时间，而不是速度的平均。求出每段路程，相加，再除以总小时数。以每小时 $30$ 英里行驶 $1$ 小时，再以 $60$ 英里行驶 $2$ 小时，$3$ 小时共 $150$ 英里，平均速度是 $50$，不是 $45$。",
    ),
  },
  "sat-exam-solving-equations-describing-proportional-relationships": {
    intro: t(
      "$5$ notebooks cost $8$ dollars, so the cost is proportional with constant $\\frac{8}{5}$, and $15$ notebooks cost $\\frac{8}{5} \\times 15 = 24$ dollars.\n\nCheck: $\\frac{24}{15} = \\frac{8}{5}$.\n\nIn this lesson we use the constant of a proportional relationship and solve proportions.",
      "$5$ 本笔记本 $8$ 美元，所以价格成正比，比例常数为 $\\frac{8}{5}$，$15$ 本要 $\\frac{8}{5} \\times 15 = 24$ 美元。\n\n检验：$\\frac{24}{15} = \\frac{8}{5}$。\n\n本课我们运用正比例关系的常数并解比例式。",
    ),
    watch: t(
      "A proportional relationship has no added constant: $y = 3x$ is proportional, but $y = 3x + 2$ is not.",
      "正比例关系没有附加常数：$y = 3x$ 是正比例，而 $y = 3x + 2$ 不是。",
    ),
    hardWatch: t(
      "Cross-multiply a proportion whose ratio is a fraction: $\\frac{x}{6} = \\frac{10}{4}$ gives $4x = 60$, so $x = 15$.",
      "比值为分数的比例式可以交叉相乘：$\\frac{x}{6} = \\frac{10}{4}$ 得 $4x = 60$，所以 $x = 15$。",
    ),
    tip: t(
      "Direct proportion means $y = kx$, so the ratio $\\frac{y}{x}$ stays fixed. Use the known pair to find $k$, then multiply by the new input. If $y = 12$ when $x = 3$, then $k = 4$, and for $x = 10$ we get $y = 40$. Adding the difference in inputs is not proportional reasoning.",
      "正比例意味着 $y = kx$，所以比值 $\\frac{y}{x}$ 不变。用已知的一组数求 $k$，再乘新的输入。若 $x = 3$ 时 $y = 12$，则 $k = 4$，$x = 10$ 时 $y = 40$。把输入的差直接加上去并不是比例思维。",
    ),
    hardTip: t(
      "To solve a proportion with the variable on top, simplify the known fraction, then multiply both sides by the unknown's denominator. For $\\frac{x}{3} = \\frac{40}{10}$: the right side is $4$, so $x = 12$. Cross-multiplying gives $10x = 120$, the same result, and a useful check.",
      "解变量在分子上的比例式时，先化简已知的分数，再两边同乘未知数的分母。对 $\\frac{x}{3} = \\frac{40}{10}$：右边是 $4$，所以 $x = 12$。交叉相乘得 $10x = 120$，结果相同，可以用来检验。",
    ),
  },
  "sat-exam-calculating-density": {
    intro: t(
      "An aluminum block has a mass of $54$ grams and a volume of $20$ cubic centimeters, so its density is $\\frac{54}{20} = 2.7$ grams per cubic centimeter.\n\nCheck: $2.7 \\times 20 = 54$.\n\nIn this lesson we find density from mass and volume and find mass from density.",
      "一块铝的质量为 $54$ 克，体积为 $20$ 立方厘米，所以密度为 $\\frac{54}{20} = 2.7$ 克每立方厘米。\n\n检验：$2.7 \\times 20 = 54$。\n\n本课我们由质量和体积求密度，并由密度求质量。",
    ),
    watch: t(
      "Density also measures people per area: $1200$ people on $4$ square kilometers is $\\frac{1200}{4} = 300$ people per square kilometer.",
      "密度也可以表示每单位面积的人数：$4$ 平方千米上住 $1200$ 人，即每平方千米 $\\frac{1200}{4} = 300$ 人。",
    ),
    hardWatch: t(
      "A box that is not a cube multiplies its three edges: a $2$ by $3$ by $5$ centimeter block of density $4$ has mass $4 \\times 30 = 120$ grams.",
      "不是立方体的长方体要把三条棱相乘：$2 \\times 3 \\times 5$ 厘米、密度为 $4$ 的块体，质量为 $4 \\times 30 = 120$ 克。",
    ),
    tip: t(
      "Density is mass per unit of volume, so divide mass by volume: $\\rho = \\frac{m}{V}$. A block of $48$ grams and $6$ cubic centimeters has density $8$ grams per cubic centimeter. The units in the question tell you the order: grams on top, volume below.",
      "密度是单位体积的质量，所以用质量除以体积：$\\rho = \\frac{m}{V}$。$48$ 克、$6$ 立方厘米的物块，密度是每立方厘米 $8$ 克。题目中的单位告诉你顺序：克在上，体积在下。",
    ),
    hardTip: t(
      "To find mass, compute the volume first from the shape, then multiply by density: $m = \\rho V$. A cube of side $3$ centimeters has volume $27$, so at density $5$ its mass is $135$ grams. Forgetting to cube the side, or squaring it, is the error to watch for.",
      "要求质量，先根据形状算出体积，再乘密度：$m = \\rho V$。边长 $3$ 厘米的正方体体积是 $27$，密度为 $5$ 时质量是 $135$ 克。忘了把边长立方，或者只平方，都是要留意的错误。",
    ),
  },
  "sat-exam-descriptions-of-physical-phenomena": {
    intro: t(
      "A dropped ball falls $d = 5t^2$ meters in $t$ seconds. Doubling the time from $1$ to $2$ seconds multiplies the distance by $2^2 = 4$, from $5$ to $20$ meters.\n\nCheck: $5 \\times 2^2 = 20$ and $\\frac{20}{5} = 4$.\n\nIn this lesson we read how a formula responds when one quantity is scaled.",
      "下落的球 $t$ 秒内落下 $d = 5t^2$ 米。时间从 $1$ 秒加倍到 $2$ 秒，距离乘以 $2^2 = 4$，从 $5$ 米变为 $20$ 米。\n\n检验：$5 \\times 2^2 = 20$，$\\frac{20}{5} = 4$。\n\n本课我们分析公式中一个量按比例变化时结果如何变化。",
    ),
    watch: t(
      "An inverse square divides by the square: if $I = \\frac{k}{r^2}$, tripling $r$ divides $I$ by $3^2 = 9$.",
      "平方反比要除以平方：若 $I = \\frac{k}{r^2}$，$r$ 变为三倍时 $I$ 除以 $3^2 = 9$。",
    ),
    hardWatch: t(
      "Shrinking a denominator raises the result: $P = \\frac{60}{V}$ goes from $10$ to $20$ when $V$ goes from $6$ to $3$.",
      "分母变小，结果变大：$V$ 从 $6$ 变为 $3$ 时，$P = \\frac{60}{V}$ 从 $10$ 变为 $20$。",
    ),
    tip: t(
      "To see how a formula responds to a change, follow the variable's power. If a quantity is squared, multiplying it by $n$ multiplies the output by $n^2$; the constant in front does not matter. For $F = 3s^2$, multiplying $s$ by $4$ multiplies $F$ by $16$. A factor of just $4$ forgets the square.",
      "要看公式如何随变化而变，就盯住变量的幂次。若某个量被平方，把它乘 $n$，输出就乘 $n^2$；前面的常数无关紧要。对 $F = 3s^2$，把 $s$ 乘 $4$，$F$ 就乘 $16$。只乘 $4$ 就忘了平方。",
    ),
    hardTip: t(
      "When a formula has the variable in a denominator, the output falls as the variable grows. Substitute the new value directly and compute. For $I = \\frac{60}{R}$, changing $R$ from $5$ to $20$ gives $I = 3$. The earlier value of the variable is extra information, and need not enter the calculation.",
      "公式中变量在分母时，变量增大，输出就减小。直接代入新的值计算。对 $I = \\frac{60}{R}$，$R$ 从 $5$ 变到 $20$ 时，$I = 3$。变量原来的值是多余信息，不必参与计算。",
    ),
  },
  "sat-exam-corresponding-angles": {
    intro: t(
      "Two parallel rail tracks are crossed by a straight road. Where the road meets the first track it makes a $28^\\circ$ angle, so at the second track the angle in the same position is also $28^\\circ$.\n\nCheck: the angle beside it on the second track is $180 - 28 = 152$ degrees, the same as beside the first.\n\nIn this lesson we use corresponding angles, which are equal when lines are parallel.",
      "两条平行的铁轨被一条笔直的公路穿过。公路与第一条铁轨相交成 $28^\\circ$ 角，所以在第二条铁轨处同一位置的角也是 $28^\\circ$。\n\n检验：第二条铁轨上与它相邻的角是 $180 - 28 = 152$ 度，与第一条铁轨上相同。\n\n本课我们利用同位角：两直线平行时同位角相等。",
    ),
    watch: t(
      "Equal only when parallel: if the lines are not marked parallel, a $28^\\circ$ angle and the angle in the same position at the other line need not match.",
      "只有平行时才相等：如果没有标明两直线平行，$28^\\circ$ 的角与另一条直线上同位置的角不一定相等。",
    ),
    hardWatch: t(
      "Set the expressions equal, not adding to $180$: $(6x - 4)^\\circ$ and $(4x + 30)^\\circ$ in corresponding positions give $6x - 4 = 4x + 30$, so $x = 17$.",
      "令两个式子相等，而不是和为 $180$：同位角 $(6x - 4)^\\circ$ 和 $(4x + 30)^\\circ$ 给出 $6x - 4 = 4x + 30$，所以 $x = 17$。",
    ),
    tip: t(
      "When a transversal crosses parallel lines, corresponding angles sit in matching positions at each crossing, and they are equal. So if one marked angle is given, the matching one has the same measure, and no arithmetic is needed. Do not subtract from $180$; that is for angles on the same side between the lines.",
      "截线穿过平行线时，同位角位于每个交点的对应位置，而且相等。所以已知一个标出的角，对应的角度数相同，不需要计算。不要用 $180$ 去减，那是用于两线之间同旁的角。",
    ),
    hardTip: t(
      "If the corresponding angles are given as expressions, set them equal and solve. For $3x + 5$ and $5x - 15$: $3x + 5 = 5x - 15$, so $x = 10$. The answer here is the variable, not the angle measure. Adding the expressions to $180$ applies the wrong rule.",
      "同位角用表达式给出时，令它们相等再求解。对 $3x + 5$ 和 $5x - 15$：$3x + 5 = 5x - 15$，所以 $x = 10$。这里的答案是变量，不是角的度数。让它们加起来等于 $180$ 就用错了规则。",
    ),
  },
  "sat-exam-consecutive-angles": {
    intro: t(
      "A ladder's two parallel rails are joined by a slanted rung. On one side of the rung, between the rails, the angle at the top rail is $112^\\circ$, so the angle at the bottom rail on that side is $180 - 112 = 68^\\circ$.\n\nCheck: $112 + 68 = 180$.\n\nIn this lesson we use consecutive interior angles, which add to $180^\\circ$ between parallel lines.",
      "梯子的两条平行扶手被一根斜横档连接。在横档同一侧、两扶手之间，上扶手处的角是 $112^\\circ$，所以下扶手处同侧的角是 $180 - 112 = 68^\\circ$。\n\n检验：$112 + 68 = 180$。\n\n本课我们利用同旁内角：两平行线之间的同旁内角和为 $180^\\circ$。",
    ),
    watch: t(
      "Same side and between the lines: angles of $20^\\circ$ and $160^\\circ$ add to $180$, but if one sits outside the parallel lines they are not consecutive interior angles.",
      "在同侧并且在两线之间：$20^\\circ$ 和 $160^\\circ$ 的和是 $180$，但若其中一个在两平行线外侧，它们就不是同旁内角。",
    ),
    hardWatch: t(
      "Add, then solve: $(5x + 12)^\\circ$ and $(2x + 7)^\\circ$ as consecutive angles give $7x + 19 = 180$, so $x = 23$, and the angles are $127^\\circ$ and $53^\\circ$.",
      "先相加再求解：同旁内角 $(5x + 12)^\\circ$ 和 $(2x + 7)^\\circ$ 给出 $7x + 19 = 180$，所以 $x = 23$，两个角为 $127^\\circ$ 和 $53^\\circ$。",
    ),
    tip: t(
      "Consecutive interior angles lie between the parallel lines on the same side of the transversal, and they add to $180^\\circ$. So subtract the known angle from $180$: if one is $115^\\circ$, the other is $65^\\circ$. Setting them equal is the error, which treats them as corresponding angles.",
      "同旁内角位于平行线之间、截线同一侧，它们的和是 $180^\\circ$。所以用 $180$ 减去已知角：若一个是 $115^\\circ$，另一个就是 $65^\\circ$。令它们相等就错了，那是把它们当成了同位角。",
    ),
    hardTip: t(
      "With expressions for the angles, add them, set the sum to $180$, and solve. For $5x + 20$ and $3x + 40$: $8x + 60 = 180$, so $x = 15$. Combine like terms before subtracting. The value of $x$ is not itself an angle; substitute if a measure is wanted.",
      "角用表达式表示时，把它们相加，令和为 $180$，再求解。对 $5x + 20$ 和 $3x + 40$：$8x + 60 = 180$，所以 $x = 15$。减之前先合并同类项。$x$ 的值本身不是角度，要求度数时还得代入。",
    ),
  },
  "sat-exam-vertical-angles": {
    intro: t(
      "Two straight paths cross in a park. One angle between them is $14^\\circ$, so the angle directly across the crossing is also $14^\\circ$.\n\nCheck: the two angles beside it are each $180 - 14 = 166$ degrees, and $14 + 166 + 14 + 166 = 360$.\n\nIn this lesson we use vertical angles, which are always equal.",
      "公园里两条笔直的小路相交。它们之间的一个角是 $14^\\circ$，所以交点对面的角也是 $14^\\circ$。\n\n检验：与它相邻的两个角都是 $180 - 14 = 166$ 度，而 $14 + 166 + 14 + 166 = 360$。\n\n本课我们利用对顶角：对顶角总是相等。",
    ),
    watch: t(
      "Across, not beside: the angle next to $14^\\circ$ on the same line is $166^\\circ$; only the angle opposite it is $14^\\circ$.",
      "是相对的角，不是相邻的角：同一直线上与 $14^\\circ$ 相邻的角是 $166^\\circ$；只有对面的角才是 $14^\\circ$。",
    ),
    hardWatch: t(
      "Solve for $x$, then answer the question asked: vertical angles $(7x - 10)^\\circ$ and $(4x + 26)^\\circ$ give $x = 12$, and each angle is $74^\\circ$.",
      "先解出 $x$，再回答所问：对顶角 $(7x - 10)^\\circ$ 和 $(4x + 26)^\\circ$ 给出 $x = 12$，每个角是 $74^\\circ$。",
    ),
    tip: t(
      "Where two lines cross, the opposite angles are vertical angles and are equal. So the angle across from a marked $40^\\circ$ angle is also $40^\\circ$. An angle next to it, in contrast, is supplementary, making $140^\\circ$. Check which pair the figure marks, opposite or adjacent.",
      "两条直线相交时，相对的角是对顶角，它们相等。所以 $40^\\circ$ 角对面的角也是 $40^\\circ$。相邻的角则互补，是 $140^\\circ$。看清图中标的是哪一对：相对的还是相邻的。",
    ),
    hardTip: t(
      "If the two vertical angles are expressions, make an equation by setting them equal. Then collect $x$ on one side and numbers on the other. For $4x + 3$ and $5x - 9$: $x = 12$. You can check by substituting: both become $51$. Using $180$ here would apply the rule for adjacent angles.",
      "两个对顶角是表达式时，令它们相等列方程，再把 $x$ 集中到一边、常数移到另一边。对 $4x + 3$ 和 $5x - 9$：$x = 12$。代入检验，两者都是 $51$。这里用 $180$ 就错用了邻角的规则。",
    ),
  },
  "sat-exam-problem-solving-with-corresponding-angles": {
    intro: t(
      "A roof truss has a horizontal beam parallel to the ground. A rafter meets the ground at $32^\\circ$, so it meets the beam at $32^\\circ$ too, and the triangle it forms with the beam and a $90^\\circ$ post has third angle $180 - 32 - 90 = 58^\\circ$.\n\nCheck: $32 + 90 + 58 = 180$.\n\nIn this lesson we carry angles between parallel lines and then use them in triangles.",
      "屋架的一根横梁与地面平行。一根椽子与地面成 $32^\\circ$，所以与横梁也成 $32^\\circ$；它与横梁和一根 $90^\\circ$ 立柱组成的三角形，第三个角是 $180 - 32 - 90 = 58^\\circ$。\n\n检验：$32 + 90 + 58 = 180$。\n\n本课我们在平行线之间移动角，再用到三角形中。",
    ),
    watch: t(
      "Move the angle first: a triangle's angle sum needs all three of its own angles, so carry the angle from the other parallel line into the triangle before subtracting from $180$.",
      "先移动角：三角形内角和要用它自己的三个角，所以要先把另一条平行线上的角移进三角形，再用 $180$ 去减。",
    ),
    hardWatch: t(
      "A supplement first, then corresponding: if the corresponding angle's neighbor is $106^\\circ$, the corresponding angle is $74^\\circ$, and $2x = 74$ gives $x = 37$.",
      "先求补角，再用同位角：若同位角的邻角是 $106^\\circ$，同位角就是 $74^\\circ$，由 $2x = 74$ 得 $x = 37$。",
    ),
    tip: t(
      "Move a known angle to where it is useful: the corresponding angle on the other parallel line has the same measure, and it may be inside a triangle. Then apply the angle sum. If the moved angle is $70^\\circ$ and another triangle angle is $45^\\circ$, the third is $65^\\circ$. Use both facts, in order.",
      "把已知角移到有用的地方：另一条平行线上的同位角度数相同，而它可能就在三角形内。再用内角和。若移过来的角是 $70^\\circ$，三角形另一个角是 $45^\\circ$，第三个角就是 $65^\\circ$。两个事实要依次用上。",
    ),
    hardTip: t(
      "Sometimes the link needs a supplementary step. Subtract the given angle from $180$ to find the corresponding angle, then set the expression equal to it. If $5x$ corresponds to an angle supplementary to $130^\\circ$, then $5x = 50$ and $x = 10$. Setting the expression equal to the given angle skips that step.",
      "有时这个联系需要多一步互补。用 $180$ 减去已知角，求出同位角，再令表达式等于它。若 $5x$ 的同位角与 $130^\\circ$ 互补，则 $5x = 50$，$x = 10$。直接令表达式等于已知角就跳过了这一步。",
    ),
  },
  "sat-exam-interior-angles-of-triangles": {
    intro: t(
      "A triangular sail has angles of $90^\\circ$ at the mast and $22^\\circ$ at the top, so the third angle is $180 - 90 - 22 = 68^\\circ$.\n\nCheck: $90 + 22 + 68 = 180$.\n\nIn this lesson we use the fact that the angles of a triangle add to $180^\\circ$.",
      "一面三角帆在桅杆处的角是 $90^\\circ$，顶端的角是 $22^\\circ$，所以第三个角是 $180 - 90 - 22 = 68^\\circ$。\n\n检验：$90 + 22 + 68 = 180$。\n\n本课我们利用三角形内角和为 $180^\\circ$。",
    ),
    watch: t(
      "Subtract both known angles: with $90^\\circ$ and $22^\\circ$ given, $180 - 90 = 90$ is not the third angle until the $22$ comes off too.",
      "两个已知角都要减：已知 $90^\\circ$ 和 $22^\\circ$ 时，$180 - 90 = 90$ 还不是第三个角，还要再减去 $22$。",
    ),
    hardWatch: t(
      "Combine all the $x$ terms: angles $2x^\\circ$, $5x^\\circ$ and $40^\\circ$ give $7x + 40 = 180$, so $x = 20$, and the angles are $40$, $100$ and $40$.",
      "合并所有含 $x$ 的项：角 $2x^\\circ$、$5x^\\circ$ 和 $40^\\circ$ 给出 $7x + 40 = 180$，所以 $x = 20$，三个角为 $40$、$100$ 和 $40$。",
    ),
    tip: t(
      "The three angles of any triangle add to $180^\\circ$. To find the unknown, subtract the two known angles from $180$. With $62^\\circ$ and $75^\\circ$, the third is $43^\\circ$. Read the figure carefully, as a marked angle outside the triangle would not belong in this sum.",
      "任何三角形的三个内角之和都是 $180^\\circ$。要求未知角，用 $180$ 减去两个已知角。已知 $62^\\circ$ 和 $75^\\circ$，第三个角是 $43^\\circ$。看图要仔细，标在三角形外面的角不能算进这个和。",
    ),
    hardTip: t(
      "With expressions for some angles, add all three, set the sum equal to $180$, and solve. For $x^\\circ$, $3x^\\circ$ and $80^\\circ$: $4x + 80 = 180$, so $x = 25$. Remember the plain $x$ counts as one $x$ when combining, so $x + 3x$ is $4x$. Then check that the angles add up.",
      "部分角用表达式表示时，把三个角相加，令和等于 $180$，再求解。对 $x^\\circ$、$3x^\\circ$ 和 $80^\\circ$：$4x + 80 = 180$，所以 $x = 25$。合并时单独的 $x$ 要算作一个 $x$，所以 $x + 3x$ 是 $4x$。最后检验三个角的和。",
    ),
  },
  "sat-exam-interior-angles-of-special-triangles": {
    intro: t(
      "A gable roof is an isosceles triangle with a $30^\\circ$ angle at the peak. The two equal sloping sides make the base angles equal: $\\frac{180 - 30}{2} = 75^\\circ$ each.\n\nCheck: $30 + 75 + 75 = 180$.\n\nIn this lesson we use the equal base angles of isosceles triangles.",
      "人字形屋顶是一个等腰三角形，顶角为 $30^\\circ$。两条相等的斜边使两个底角相等：每个是 $\\frac{180 - 30}{2} = 75^\\circ$。\n\n检验：$30 + 75 + 75 = 180$。\n\n本课我们利用等腰三角形两底角相等。",
    ),
    watch: t(
      "Know which angle is given: a $100^\\circ$ angle in an isosceles triangle must be the vertex angle, since two such angles would already pass $180$.",
      "看清已知的是哪个角：等腰三角形中 $100^\\circ$ 的角只能是顶角，因为两个这样的角就超过 $180$ 了。",
    ),
    hardWatch: t(
      "An equilateral triangle is isosceles every way: all three angles are equal, so each is $\\frac{180}{3} = 60^\\circ$.",
      "等边三角形从哪边看都是等腰的：三个角都相等，每个是 $\\frac{180}{3} = 60^\\circ$。",
    ),
    tip: t(
      "In an isosceles triangle, the angles opposite the equal sides are equal. Given the vertex angle, subtract it from $180$ and split the rest evenly. With a vertex angle of $40^\\circ$, each base angle is $\\frac{140}{2} = 70^\\circ$. Forgetting to halve is the trap.",
      "等腰三角形中，等边所对的角相等。已知顶角时，用 $180$ 减去它，再把余下的平分。顶角为 $40^\\circ$ 时，每个底角是 $\\frac{140}{2} = 70^\\circ$。这里的陷阱是忘了除以 $2$。",
    ),
    hardTip: t(
      "Given one base angle, the other base angle matches it, so subtract twice the base angle from $180$ to find the vertex. With a base angle of $35^\\circ$, the vertex is $180 - 70 = 110^\\circ$. Subtracting the base angle once gives the wrong value, since two angles are at the base.",
      "已知一个底角时，另一个底角与它相等，所以用 $180$ 减去底角的两倍，就得到顶角。底角为 $35^\\circ$ 时，顶角是 $180 - 70 = 110^\\circ$。只减一次底角是错的，因为底边上有两个角。",
    ),
  },
  "sat-exam-exterior-angles-of-triangles": {
    intro: t(
      "A triangular garden has angles of $35^\\circ$ and $80^\\circ$. Extending one side past the third corner makes an exterior angle of $35 + 80 = 115^\\circ$.\n\nCheck: the third interior angle is $180 - 35 - 80 = 65$, and $65 + 115 = 180$ on the straight line.\n\nIn this lesson we use the exterior angle theorem: an exterior angle equals the two remote interior angles together.",
      "一块三角形花园的两个角是 $35^\\circ$ 和 $80^\\circ$。把一边延长越过第三个角，形成的外角是 $35 + 80 = 115^\\circ$。\n\n检验：第三个内角是 $180 - 35 - 80 = 65$，在直线上 $65 + 115 = 180$。\n\n本课我们利用外角定理：外角等于两个不相邻内角之和。",
    ),
    watch: t(
      "Use the remote angles, not the neighbor: the exterior angle at a corner is $180$ minus the interior angle there, which equals the other two angles added.",
      "用不相邻的内角，而不是相邻的那个：某顶点处的外角等于 $180$ 减去该处内角，也就等于另外两个角之和。",
    ),
    hardWatch: t(
      "Set the sum equal to the exterior angle: remote angles $3x^\\circ$ and $(x + 18)^\\circ$ with exterior angle $130^\\circ$ give $4x + 18 = 130$, so $x = 28$.",
      "令两角之和等于外角：不相邻内角 $3x^\\circ$ 和 $(x + 18)^\\circ$、外角 $130^\\circ$ 给出 $4x + 18 = 130$，所以 $x = 28$。",
    ),
    tip: t(
      "An exterior angle of a triangle equals the sum of the two interior angles not next to it. So with remote angles of $50^\\circ$ and $65^\\circ$, the exterior angle at the third vertex is $115^\\circ$. You need not find the third interior angle, which is the supplement and a tempting wrong answer.",
      "三角形的外角等于与它不相邻的两个内角之和。所以两个不相邻的内角为 $50^\\circ$ 和 $65^\\circ$ 时，第三个顶点处的外角是 $115^\\circ$。不必求第三个内角，它与外角互补，是个诱人的错误答案。",
    ),
    hardTip: t(
      "With expressions for the remote angles, set their sum equal to the exterior angle and solve. For $x^\\circ$ and $(3x + 20)^\\circ$ with an exterior angle of $120^\\circ$: $4x + 20 = 120$, so $x = 25$. The equation is against the exterior angle, not $180$, which is the rule for interior angles.",
      "不相邻的内角用表达式表示时，令它们的和等于外角再求解。对 $x^\\circ$、$(3x + 20)^\\circ$ 和外角 $120^\\circ$：$4x + 20 = 120$，所以 $x = 25$。方程右边是外角而不是 $180$，后者是内角和的规则。",
    ),
  },
  "sat-exam-solving-problems-with-multiple-triangles": {
    intro: t(
      "Two straight braces cross to make a bow-tie shape. In the top triangle the angles at the ends are $65^\\circ$ and $75^\\circ$, so the angle at the crossing is $40^\\circ$. The bottom triangle shares it as a vertical angle, so with $50^\\circ$ at one end its last angle is $180 - 40 - 50 = 90^\\circ$.\n\nCheck: $40 + 50 + 90 = 180$.\n\nIn this lesson we pass angles from one triangle to another.",
      "两根笔直的支撑杆交叉成蝴蝶结形。上面的三角形两端的角是 $65^\\circ$ 和 $75^\\circ$，所以交点处的角是 $40^\\circ$。下面的三角形以对顶角共享它，一端为 $50^\\circ$，所以最后一个角是 $180 - 40 - 50 = 90^\\circ$。\n\n检验：$40 + 50 + 90 = 180$。\n\n本课我们把角从一个三角形传到另一个三角形。",
    ),
    watch: t(
      "Find the link angle: the angle the triangles share, by vertical angles or a common side, has to be found before the second triangle can be solved.",
      "先求连接的角：两个三角形共有的角，无论来自对顶角还是公共边，都要先求出来，才能解第二个三角形。",
    ),
    hardWatch: t(
      "Two triangles hold $360^\\circ$: a quadrilateral split by a diagonal into two triangles has angles adding to $2 \\times 180 = 360$, so known angles of $70$, $95$ and $110$ leave $85$ for the fourth.",
      "两个三角形共有 $360^\\circ$：被一条对角线分成两个三角形的四边形，内角和为 $2 \\times 180 = 360$，已知 $70$、$95$ 和 $110$，第四个角是 $85$。",
    ),
    tip: t(
      "When two triangles meet at a point, the vertical angles at that crossing are equal and connect them. Find the shared angle from the first triangle by the angle sum, then use it in the second. If one triangle has angles $50^\\circ$ and $60^\\circ$, the crossing angle is $70^\\circ$, and with $45^\\circ$ the last angle is $65^\\circ$.",
      "两个三角形交于一点时，交点处的对顶角相等，把它们联系起来。先用内角和从第一个三角形求出这个角，再用到第二个三角形。若一个三角形有 $50^\\circ$ 和 $60^\\circ$，交点处的角是 $70^\\circ$，再加上 $45^\\circ$，最后一个角就是 $65^\\circ$。",
    ),
    hardTip: t(
      "Two triangles have $360^\\circ$ in total, so you may treat all their angles together. Subtract the four known angles from $360$ to get the sum of the remaining two, with no need to find each. With known angles $30^\\circ$, $50^\\circ$, $40^\\circ$ and $60^\\circ$, the remaining sum is $180^\\circ$.",
      "两个三角形的内角合计 $360^\\circ$，所以可以把所有角放在一起考虑。用 $360$ 减去四个已知角，就得到其余两个角的和，不必分别求。已知角为 $30^\\circ$、$50^\\circ$、$40^\\circ$ 和 $60^\\circ$ 时，其余两角之和是 $180^\\circ$。",
    ),
  },
  "sat-exam-interior-and-exterior-angles-in-connected-triangles": {
    intro: t(
      "A support wire runs from the top of a pole to a point on the ground between the pole and a stake. In the small triangle by the pole the angles are $90^\\circ$ and $54^\\circ$, so the wire meets the ground at $36^\\circ$ there and at $180 - 36 = 144^\\circ$ on the other side.\n\nCheck: $144 = 90 + 54$, the exterior angle theorem.\n\nIn this lesson we use angles inside and outside triangles that share a side.",
      "一根支撑线从电线杆顶端拉到杆与木桩之间的地面上。靠杆的小三角形中两个角是 $90^\\circ$ 和 $54^\\circ$，所以线在这一侧与地面成 $36^\\circ$，在另一侧成 $180 - 36 = 144^\\circ$。\n\n检验：$144 = 90 + 54$，符合外角定理。\n\n本课我们利用共边三角形内外的角。",
    ),
    watch: t(
      "One angle, two triangles: the angle where the segment meets the base is interior to one triangle and, as its supplement, interior to the other.",
      "一个点处的角属于两个三角形：线段与底边相交处的角是一个三角形的内角，它的补角是另一个三角形的内角。",
    ),
    hardWatch: t(
      "Add the split angle: if a segment splits a $70^\\circ$ angle into $45^\\circ$ and $25^\\circ$, the large triangle uses the whole $70^\\circ$.",
      "被分开的角要合起来：若一条线段把 $70^\\circ$ 的角分成 $45^\\circ$ 和 $25^\\circ$，大三角形要用整个 $70^\\circ$。",
    ),
    tip: t(
      "If a point lies on a side of a triangle, a segment from it creates a smaller triangle. The angle on the far side of that segment is an exterior angle of the smaller triangle, and equals the sum of its two remote angles. With remote angles of $35^\\circ$ and $25^\\circ$, it is $60^\\circ$.",
      "若一点在三角形的一条边上，从它引出的线段形成一个较小的三角形。线段另一侧的角是这个小三角形的外角，等于它的两个不相邻内角之和。不相邻的内角为 $35^\\circ$ 和 $25^\\circ$ 时，这个角就是 $60^\\circ$。",
    ),
    hardTip: t(
      "Step back to the large triangle: its angle at the split vertex is the sum of the two pieces. Then use the angle sum for the whole. If the pieces are $20^\\circ$ and $30^\\circ$, and another angle is $40^\\circ$, the last is $180 - 50 - 40 = 90^\\circ$. Forgetting a piece gives a wrong result.",
      "退一步看大三角形：被分开的顶点处的角等于两部分之和。再对整个三角形用内角和。若两部分是 $20^\\circ$ 和 $30^\\circ$，另一个角是 $40^\\circ$，最后一个角就是 $180 - 50 - 40 = 90^\\circ$。漏掉一部分就会算错。",
    ),
  },
  "sat-exam-areas-of-rectangles-and-squares": {
    intro: t(
      "A rug is $3$ meters long and $1.5$ meters wide, so it covers $3 \\times 1.5 = 4.5$ square meters.\n\nCheck: $\\frac{4.5}{3} = 1.5$, the width.\n\nIn this lesson we find areas of rectangles and squares.",
      "一块地毯长 $3$ 米、宽 $1.5$ 米，所以覆盖 $3 \\times 1.5 = 4.5$ 平方米。\n\n检验：$\\frac{4.5}{3} = 1.5$，正是宽。\n\n本课我们求矩形和正方形的面积。",
    ),
    watch: t(
      "Area is square units: a square of area $49$ has side $\\sqrt{49} = 7$, not $\\frac{49}{4}$, which is a quarter of the area.",
      "面积用平方单位：面积为 $49$ 的正方形边长是 $\\sqrt{49} = 7$，不是面积的四分之一 $\\frac{49}{4}$。",
    ),
    hardWatch: t(
      "Same perimeter, different area: a $5$ by $5$ square and a $7$ by $3$ rectangle both have perimeter $20$, but their areas are $25$ and $21$.",
      "周长相同，面积不同：$5$ 乘 $5$ 的正方形和 $7$ 乘 $3$ 的矩形周长都是 $20$，面积却分别是 $25$ 和 $21$。",
    ),
    tip: t(
      "The area of a rectangle is its length times its width, in square units. A $9$ by $5$ rectangle has area $45$. Adding the sides instead gives half of the perimeter, a typical wrong option, so check whether the question wants the space inside or the distance around.",
      "矩形的面积等于长乘宽，单位是平方单位。$9$ 乘 $5$ 的矩形面积是 $45$。把边相加得到的是周长的一半，这是典型的错误选项，所以要看清问的是内部的面积还是周围的长度。",
    ),
    hardTip: t(
      "Link two shapes through the shared measure. From a square's area, take the square root for its side, then its perimeter is four sides. A rectangle with that perimeter has length plus width equal to half of it. Square area $100$ gives perimeter $40$; width $8$ gives length $12$ and area $96$.",
      "通过共同的量把两个图形联系起来。由正方形的面积开方得到边长，周长是四条边。周长相同的矩形，长加宽等于周长的一半。正方形面积 $100$，周长为 $40$；宽为 $8$ 时长为 $12$，面积为 $96$。",
    ),
  },
  "sat-exam-perimeters-of-squares-rectangles-and-triangles": {
    intro: t(
      "A fence goes around a triangular plot with sides $9$, $12$ and $15$ meters, so it needs $9 + 12 + 15 = 36$ meters.\n\nCheck: walking each side once returns to the start after $36$ meters.\n\nIn this lesson we find perimeters of squares, rectangles and triangles.",
      "在一块三边为 $9$、$12$ 和 $15$ 米的三角形地周围建围栏，需要 $9 + 12 + 15 = 36$ 米。\n\n检验：每条边走一遍，走完 $36$ 米回到起点。\n\n本课我们求正方形、矩形和三角形的周长。",
    ),
    watch: t(
      "Every side counts: a rectangle has two lengths and two widths, so $2(l + w)$, not $l + w$.",
      "每条边都要算：矩形有两条长和两条宽，所以是 $2(l + w)$，而不是 $l + w$。",
    ),
    hardWatch: t(
      "Name the unknown, then use it: a square of perimeter $52$ has side $\\frac{52}{4} = 13$, so its area is $169$.",
      "先设未知数再用它：周长为 $52$ 的正方形边长为 $\\frac{52}{4} = 13$，所以面积是 $169$。",
    ),
    tip: t(
      "A perimeter is the distance around, so add all the sides. A rectangle has two pairs of equal sides, giving $2(\\ell + w)$. A $9$ by $5$ rectangle has perimeter $28$. Adding only two sides gives half the answer, and multiplying gives the area; both appear as distractors.",
      "周长是周围一圈的长度，所以把所有边相加。矩形有两组相等的边，周长是 $2(\\ell + w)$。$9$ 乘 $5$ 的矩形周长是 $28$。只加两条边得到一半，相乘得到面积，两者都是干扰项。",
    ),
    hardTip: t(
      "If one side is a multiple of the other, call the width $x$, express the length in terms of $x$, and write the perimeter. Then solve and report the side asked for. With a length $4$ times the width and perimeter $30$: $10x = 30$, so the width is $3$ and the length is $12$.",
      "如果一边是另一边的倍数，设宽为 $x$，用 $x$ 表示长，再写出周长。解出后回答所问的边。长是宽的 $4$ 倍、周长为 $30$ 时：$10x = 30$，所以宽为 $3$，长为 $12$。",
    ),
  },
  "sat-exam-calculating-areas-in-the-coordinate-plane": {
    intro: t(
      "On a city map a park has corners at $(1, 2)$, $(7, 2)$, $(7, 6)$ and $(1, 6)$, so it is $7 - 1 = 6$ blocks wide and $6 - 2 = 4$ blocks tall, an area of $24$ square blocks.\n\nCheck: the opposite sides, from $(1, 6)$ to $(7, 6)$ and from $(1, 2)$ to $(1, 6)$, also measure $6$ and $4$.\n\nIn this lesson we find lengths and areas from coordinates.",
      "城市地图上一个公园的四角为 $(1, 2)$、$(7, 2)$、$(7, 6)$ 和 $(1, 6)$，所以宽 $7 - 1 = 6$ 个街区，高 $6 - 2 = 4$ 个街区，面积是 $24$ 平方街区。\n\n检验：对边从 $(1, 6)$ 到 $(7, 6)$、从 $(1, 2)$ 到 $(1, 6)$，同样长 $6$ 和 $4$。\n\n本课我们由坐标求长度和面积。",
    ),
    watch: t(
      "Subtract a negative carefully: from $x = -3$ to $x = 4$ is $4 - (-3) = 7$ units, not $1$.",
      "减去负数要小心：从 $x = -3$ 到 $x = 4$ 是 $4 - (-3) = 7$ 个单位，不是 $1$。",
    ),
    hardWatch: t(
      "The height is straight up from the base: a triangle with base from $(0, 0)$ to $(8, 0)$ and top at $(11, 5)$ still has height $5$ and area $20$.",
      "高是从底边竖直向上的距离：底边从 $(0, 0)$ 到 $(8, 0)$、顶点在 $(11, 5)$ 的三角形，高仍是 $5$，面积是 $20$。",
    ),
    tip: t(
      "For a rectangle with sides parallel to the axes, each side length is the difference of the coordinates that change: subtract the $x$-values for one side and the $y$-values for the other. Vertices at $(-2, 1)$, $(4, 1)$ and $(4, 6)$ give sides $6$ and $5$, so the area is $30$. Subtract negatives carefully.",
      "边与坐标轴平行的矩形，每条边的长度等于变化的那个坐标之差：用 $x$ 值相减得一条边，用 $y$ 值相减得另一条。顶点 $(-2, 1)$、$(4, 1)$ 和 $(4, 6)$ 给出边长 $6$ 和 $5$，面积是 $30$。减负数时要小心。",
    ),
    hardTip: t(
      "For a triangle, choose a horizontal side as the base. Its length comes from the $x$-values, and the height is the vertical distance from the third vertex to the base's line. The third vertex's $x$ does not matter. For $(0, 2)$, $(10, 2)$ and $(3, 8)$: base $10$, height $6$, area $30$.",
      "对三角形，选一条水平边作底。底长由 $x$ 值得出，高是第三个顶点到底边所在直线的竖直距离。第三个顶点的 $x$ 值无关紧要。对 $(0, 2)$、$(10, 2)$ 和 $(3, 8)$：底为 $10$，高为 $6$，面积为 $30$。",
    ),
  },
  "sat-exam-constructing-functions-representing-area-and-perimeter": {
    intro: t(
      "A poster is $x$ inches wide and twice as long, so its area is $A(x) = x \\times 2x = 2x^2$ square inches.\n\nCheck: a $10$-inch-wide poster is $20$ inches long, area $200$, and $2 \\times 10^2 = 200$.\n\nIn this lesson we write area and perimeter as functions of one side.",
      "一张海报宽 $x$ 英寸，长是宽的两倍，所以面积为 $A(x) = x \\times 2x = 2x^2$ 平方英寸。\n\n检验：宽 $10$ 英寸的海报长 $20$ 英寸，面积 $200$，而 $2 \\times 10^2 = 200$。\n\n本课我们把面积和周长写成一条边的函数。",
    ),
    watch: t(
      "Area multiplies; perimeter adds: a rectangle $x$ wide and $x - 3$ long has area $x(x - 3)$ and perimeter $2x + 2(x - 3) = 4x - 6$.",
      "面积相乘，周长相加：宽 $x$、长 $x - 3$ 的矩形面积为 $x(x - 3)$，周长为 $2x + 2(x - 3) = 4x - 6$。",
    ),
    hardWatch: t(
      "Half the perimeter: a rectangle with perimeter $50$ and width $x$ has length $25 - x$, because width plus length is half of $50$.",
      "周长的一半：周长为 $50$、宽为 $x$ 的矩形长为 $25 - x$，因为宽加长是 $50$ 的一半。",
    ),
    tip: t(
      "Write each side in terms of the variable, then multiply for area. If the width is $x$ and the length is $9$ more, then $A(x) = x(x + 9)$. A function for area must have two factors with $x$, so forms such as $2x + 9$, which is linear, cannot describe the space inside.",
      "用变量表示每条边，再相乘得到面积。若宽为 $x$，长比宽多 $9$，则 $A(x) = x(x + 9)$。面积函数必须有两个含 $x$ 的因式，所以 $2x + 9$ 这种线性形式不可能表示内部的面积。",
    ),
    hardTip: t(
      "Given the perimeter, length plus width is half of it, so the length is that half minus $x$. Then multiply by the width. For perimeter $30$ and width $x$: length $15 - x$, so $A(x) = x(15 - x)$. Using the full perimeter in the subtraction, $30 - x$, is the trap.",
      "已知周长时，长加宽等于周长的一半，所以长等于这一半减 $x$。再乘宽。周长 $30$、宽 $x$ 时：长为 $15 - x$，所以 $A(x) = x(15 - x)$。用整个周长去减，写成 $30 - x$，就落入陷阱了。",
    ),
  },
  "sat-exam-areas-of-right-triangles": {
    intro: t(
      "A corner shelf is a right triangle with legs of $40$ and $25$ centimeters along the two walls, so its area is $\\frac{1}{2} \\times 40 \\times 25 = 500$ square centimeters.\n\nCheck: two shelves would fill a $40$ by $25$ rectangle of area $1000$.\n\nIn this lesson we use the legs of a right triangle as its base and height.",
      "一块墙角搁板是直角三角形，沿两面墙的直角边分别为 $40$ 和 $25$ 厘米，所以面积为 $\\frac{1}{2} \\times 40 \\times 25 = 500$ 平方厘米。\n\n检验：两块搁板拼成 $40$ 乘 $25$ 的矩形，面积 $1000$。\n\n本课我们把直角三角形的两条直角边当作底和高。",
    ),
    watch: t(
      "The hypotenuse is not a height: in a $9$-$12$-$15$ triangle the area is $\\frac{1}{2} \\times 9 \\times 12 = 54$, not $\\frac{1}{2} \\times 9 \\times 15$.",
      "斜边不是高：$9$-$12$-$15$ 三角形的面积是 $\\frac{1}{2} \\times 9 \\times 12 = 54$，不是 $\\frac{1}{2} \\times 9 \\times 15$。",
    ),
    hardWatch: t(
      "Find the missing leg first: with a leg of $20$ and hypotenuse $29$, the other leg is $\\sqrt{841 - 400} = 21$ and the area is $210$.",
      "先求缺少的直角边：一条直角边为 $20$、斜边为 $29$ 时，另一条直角边是 $\\sqrt{841 - 400} = 21$，面积为 $210$。",
    ),
    tip: t(
      "The legs of a right triangle are perpendicular, so one is the base and the other the height: the area is half of their product. Legs of $10$ and $7$ give an area of $35$. Omitting the half gives the area of a whole rectangle, which is the usual wrong choice.",
      "直角三角形的两条直角边互相垂直，一条作底、一条作高，面积是它们乘积的一半。直角边为 $10$ 和 $7$ 时，面积是 $35$。漏掉一半得到的是整个矩形的面积，这是常见的错误选择。",
    ),
    hardTip: t(
      "The area requires both legs, not the hypotenuse. If one leg is missing, recover it with the Pythagorean theorem: $b = \\sqrt{c^2 - a^2}$. For leg $9$ and hypotenuse $41$: $b = \\sqrt{1681 - 81} = 40$, so the area is $180$. Multiplying the leg by the hypotenuse is wrong, as they are not perpendicular.",
      "面积需要两条直角边，而不是斜边。缺一条直角边时，用勾股定理求出：$b = \\sqrt{c^2 - a^2}$。直角边 $9$、斜边 $41$：$b = \\sqrt{1681 - 81} = 40$，面积是 $180$。把直角边与斜边相乘是错的，因为它们不垂直。",
    ),
  },
  "sat-exam-the-pythagorean-theorem": {
    intro: t(
      "A TV screen is $48$ inches wide and $20$ inches tall. Its diagonal is $\\sqrt{48^2 + 20^2} = \\sqrt{2304 + 400} = \\sqrt{2704} = 52$ inches.\n\nCheck: $52^2 = 2704$.\n\nIn this lesson we use $a^2 + b^2 = c^2$ to find a missing side of a right triangle.",
      "一块电视屏幕宽 $48$ 英寸、高 $20$ 英寸。它的对角线长 $\\sqrt{48^2 + 20^2} = \\sqrt{2304 + 400} = \\sqrt{2704} = 52$ 英寸。\n\n检验：$52^2 = 2704$。\n\n本课我们用 $a^2 + b^2 = c^2$ 求直角三角形的缺失边。",
    ),
    watch: t(
      "The longest side is $c$: in $a^2 + b^2 = c^2$, $c$ is the hypotenuse, across from the right angle, so legs $6$ and $10$ cannot have hypotenuse $8$.",
      "最长边才是 $c$：在 $a^2 + b^2 = c^2$ 中，$c$ 是直角所对的斜边，所以直角边 $6$ 和 $10$ 不可能配斜边 $8$。",
    ),
    hardWatch: t(
      "Not every answer is whole: legs $2$ and $3$ give a hypotenuse of $\\sqrt{13}$, which stays as a root.",
      "答案不一定是整数：直角边 $2$ 和 $3$ 的斜边是 $\\sqrt{13}$，保留根号即可。",
    ),
    tip: t(
      "In a right triangle, the squares of the legs add up to the square of the hypotenuse: $a^2 + b^2 = c^2$. For legs $8$ and $15$: $64 + 225 = 289$, so $c = 17$. Adding the legs directly gives $23$, which exceeds any possible hypotenuse here; remember to take the root.",
      "在直角三角形中，两条直角边的平方和等于斜边的平方：$a^2 + b^2 = c^2$。直角边为 $8$ 和 $15$ 时：$64 + 225 = 289$，所以 $c = 17$。直接把直角边相加得 $23$，这不可能是斜边；记得开方。",
    ),
    hardTip: t(
      "When the hypotenuse is known and a leg is missing, subtract instead: $b^2 = c^2 - a^2$. The hypotenuse is always the longest side. For hypotenuse $17$ and leg $15$: $289 - 225 = 64$, so the leg is $8$. Adding the squares here would give a leg longer than the hypotenuse, which is impossible.",
      "已知斜边、缺一条直角边时，要做减法：$b^2 = c^2 - a^2$。斜边总是最长的边。斜边 $17$、直角边 $15$：$289 - 225 = 64$，所以直角边是 $8$。在这里把平方相加，直角边就比斜边还长，这不可能。",
    ),
  },
  "sat-exam-modeling-situations-using-the-pythagorean-theorem": {
    intro: t(
      "A kite string is $65$ meters long, and the kite is directly above a point $33$ meters away. The height is $\\sqrt{65^2 - 33^2} = \\sqrt{4225 - 1089} = \\sqrt{3136} = 56$ meters.\n\nCheck: $33^2 + 56^2 = 1089 + 3136 = 4225 = 65^2$.\n\nIn this lesson we find the right triangle hiding in a real situation.",
      "风筝线长 $65$ 米，风筝正好在 $33$ 米外一点的正上方。高度为 $\\sqrt{65^2 - 33^2} = \\sqrt{4225 - 1089} = \\sqrt{3136} = 56$ 米。\n\n检验：$33^2 + 56^2 = 1089 + 3136 = 4225 = 65^2$。\n\n本课我们找出实际情境中隐藏的直角三角形。",
    ),
    watch: t(
      "Find the right angle: a wall and the floor, or north and east, meet at a right angle; the slanted path, ladder or string is the hypotenuse.",
      "先找直角：墙和地面、正北和正东都成直角；斜的路径、梯子或线是斜边。",
    ),
    hardWatch: t(
      "Straight-line distance is shorter: walking $9$ blocks south and $40$ blocks west covers $49$ blocks, but the distance back is only $41$.",
      "直线距离更短：向南走 $9$ 个街区、向西走 $40$ 个街区共走了 $49$ 个街区，但离起点只有 $41$。",
    ),
    tip: t(
      "Movements at right angles, such as north then east, form the legs of a right triangle, and the straight-line distance back is the hypotenuse. A walk of $6$ blocks north and $8$ east ends $10$ blocks away. Adding the two lengths gives the distance walked, not the distance from the start.",
      "互相垂直的移动，比如先向北再向东，构成直角三角形的两条直角边，回到起点的直线距离就是斜边。向北走 $6$ 个街区、向东走 $8$ 个街区，离起点 $10$ 个街区。两段相加得到的是走过的路程，不是离起点的距离。",
    ),
    hardTip: t(
      "With a ladder against a wall, the ladder is the hypotenuse, and the wall and the ground are the legs. Subtract squares to find the height: for a $10$-foot ladder with its base $6$ feet out, $\\sqrt{100 - 36} = 8$ feet. Treating the ladder as a leg is the trap.",
      "梯子靠在墙上时，梯子是斜边，墙和地面是直角边。用平方相减求高度：$10$ 英尺的梯子，底部离墙 $6$ 英尺，则 $\\sqrt{100 - 36} = 8$ 英尺。把梯子当作直角边就落入了陷阱。",
    ),
  },
  "sat-exam-problem-solving-with-isosceles-right-triangles": {
    intro: t(
      "A square tile has sides of $12$ centimeters. Its diagonal cuts it into two isosceles right triangles, and the diagonal is $12\\sqrt{2}$ centimeters.\n\nCheck: $(12\\sqrt{2})^2 = 288 = 12^2 + 12^2$.\n\nIn this lesson we use the $1 : 1 : \\sqrt{2}$ sides of a $45$-$45$-$90$ triangle.",
      "一块正方形瓷砖边长 $12$ 厘米。对角线把它分成两个等腰直角三角形，对角线长 $12\\sqrt{2}$ 厘米。\n\n检验：$(12\\sqrt{2})^2 = 288 = 12^2 + 12^2$。\n\n本课我们利用 $45$-$45$-$90$ 三角形三边之比 $1 : 1 : \\sqrt{2}$。",
    ),
    watch: t(
      "Multiply or divide by $\\sqrt{2}$: from leg to hypotenuse multiply, so leg $1$ gives $\\sqrt{2}$; from hypotenuse to leg divide, so hypotenuse $1$ gives $\\frac{\\sqrt{2}}{2}$.",
      "乘还是除以 $\\sqrt{2}$：由直角边求斜边要乘，直角边 $1$ 得 $\\sqrt{2}$；由斜边求直角边要除，斜边 $1$ 得 $\\frac{\\sqrt{2}}{2}$。",
    ),
    hardWatch: t(
      "The area comes from the legs: a hypotenuse of $10$ gives legs $5\\sqrt{2}$ and area $\\frac{1}{2}(5\\sqrt{2})^2 = 25$, a quarter of the hypotenuse squared.",
      "面积要用直角边：斜边为 $10$ 时直角边是 $5\\sqrt{2}$，面积为 $\\frac{1}{2}(5\\sqrt{2})^2 = 25$，是斜边平方的四分之一。",
    ),
    tip: t(
      "In a $45$-$45$-$90$ triangle, the two legs are equal and the hypotenuse is a leg times $\\sqrt{2}$. With legs of $7$, the hypotenuse is $7\\sqrt{2}$. This follows from $7^2 + 7^2 = 2 \\cdot 7^2$. Doubling the leg, which gives $14$, is the common wrong option.",
      "在 $45$-$45$-$90$ 三角形中，两条直角边相等，斜边等于直角边乘 $\\sqrt{2}$。直角边为 $7$ 时，斜边是 $7\\sqrt{2}$。这来自 $7^2 + 7^2 = 2 \\cdot 7^2$。把直角边加倍得 $14$ 是常见的错误选项。",
    ),
    hardTip: t(
      "From the hypotenuse, divide by $\\sqrt{2}$ to get the leg, then use the area formula. Notice that $\\text{leg}^2 = \\frac{c^2}{2}$, so the area is $\\frac{c^2}{4}$. For a hypotenuse of $10$, the area is $25$. Using the hypotenuse as a base without a matching height is the trap.",
      "由斜边除以 $\\sqrt{2}$ 得直角边，再用面积公式。注意 $\\text{leg}^2 = \\frac{c^2}{2}$（leg 为直角边），所以面积是 $\\frac{c^2}{4}$。斜边为 $10$ 时，面积是 $25$。把斜边当底却没有对应的高，就落入了陷阱。",
    ),
  },
  "sat-exam-problem-solving-with-special-triangles": {
    intro: t(
      "A ramp rises at $30^\\circ$ and is $1.6$ meters long along its slope. The rise, opposite $30^\\circ$, is half of that: $0.8$ meters, and the run is $0.8\\sqrt{3}$ meters.\n\nCheck: $0.8^2 + (0.8\\sqrt{3})^2 = 0.64 + 1.92 = 2.56 = 1.6^2$.\n\nIn this lesson we use the $1 : \\sqrt{3} : 2$ sides of a $30$-$60$-$90$ triangle.",
      "一条坡道倾角为 $30^\\circ$，沿坡长 $1.6$ 米。升高的部分对着 $30^\\circ$，是坡长的一半：$0.8$ 米，水平距离为 $0.8\\sqrt{3}$ 米。\n\n检验：$0.8^2 + (0.8\\sqrt{3})^2 = 0.64 + 1.92 = 2.56 = 1.6^2$。\n\n本课我们利用 $30$-$60$-$90$ 三角形三边之比 $1 : \\sqrt{3} : 2$。",
    ),
    watch: t(
      "Match each side to its angle: the shortest side is opposite $30^\\circ$, the $\\sqrt{3}$ side is opposite $60^\\circ$, and the hypotenuse is opposite $90^\\circ$.",
      "每条边对应它所对的角：最短边对着 $30^\\circ$，$\\sqrt{3}$ 倍的边对着 $60^\\circ$，斜边对着 $90^\\circ$。",
    ),
    hardWatch: t(
      "Start from the long leg by dividing: a side of $9$ opposite $60^\\circ$ gives a short side of $\\frac{9}{\\sqrt{3}} = 3\\sqrt{3}$ and a hypotenuse of $6\\sqrt{3}$.",
      "由长直角边出发要除：$60^\\circ$ 所对的边为 $9$ 时，短边是 $\\frac{9}{\\sqrt{3}} = 3\\sqrt{3}$，斜边是 $6\\sqrt{3}$。",
    ),
    tip: t(
      "A $30$-$60$-$90$ triangle has sides in the ratio $1 : \\sqrt{3} : 2$. The shortest side, opposite $30^\\circ$, is half the hypotenuse. So a short side of $6$ gives a hypotenuse of $12$. Do not mix in $\\sqrt{3}$ here; it belongs to the middle side only.",
      "$30$-$60$-$90$ 三角形的三边之比是 $1 : \\sqrt{3} : 2$。$30^\\circ$ 所对的最短边是斜边的一半。所以短边为 $6$ 时，斜边是 $12$。这里不要掺入 $\\sqrt{3}$，它只属于中间那条边。",
    ),
    hardTip: t(
      "To go from the hypotenuse to the side opposite $60^\\circ$, halve first to get the short side, then multiply by $\\sqrt{3}$. For a hypotenuse of $18$: short side $9$, middle side $9\\sqrt{3}$. Multiplying the hypotenuse directly by $\\sqrt{3}$ skips the halving and is wrong.",
      "从斜边求 $60^\\circ$ 所对的边，要先减半得到短边，再乘 $\\sqrt{3}$。斜边为 $18$ 时：短边为 $9$，中间的边为 $9\\sqrt{3}$。直接把斜边乘 $\\sqrt{3}$ 跳过了减半这一步，是错的。",
    ),
  },
  "sat-exam-further-problem-solving-with-special-triangles": {
    intro: t(
      "A road sign is an equilateral triangle with sides of $90$ centimeters. Its height splits it into two $30$-$60$-$90$ triangles with short leg $45$, so the height is $45\\sqrt{3}$ centimeters.\n\nCheck: $45^2 + (45\\sqrt{3})^2 = 2025 + 6075 = 8100 = 90^2$.\n\nIn this lesson we find heights and areas of equilateral triangles.",
      "一块路标是边长 $90$ 厘米的等边三角形。它的高把它分成两个短直角边为 $45$ 的 $30$-$60$-$90$ 三角形，所以高是 $45\\sqrt{3}$ 厘米。\n\n检验：$45^2 + (45\\sqrt{3})^2 = 2025 + 6075 = 8100 = 90^2$。\n\n本课我们求等边三角形的高和面积。",
    ),
    watch: t(
      "Halve the side first: an equilateral triangle of side $s$ has height $\\frac{s}{2}\\sqrt{3}$, not $s\\sqrt{3}$; for side $7$ that is $\\frac{7\\sqrt{3}}{2}$.",
      "先取边长的一半：边长为 $s$ 的等边三角形高为 $\\frac{s}{2}\\sqrt{3}$，不是 $s\\sqrt{3}$；边长 $7$ 时高为 $\\frac{7\\sqrt{3}}{2}$。",
    ),
    hardWatch: t(
      "Use the shortcut and check it: the area is $\\frac{\\sqrt{3}}{4}s^2$, so side $10$ gives $25\\sqrt{3}$, the same as $\\frac{1}{2} \\times 10 \\times 5\\sqrt{3}$.",
      "用公式并验证：面积为 $\\frac{\\sqrt{3}}{4}s^2$，边长 $10$ 得 $25\\sqrt{3}$，与 $\\frac{1}{2} \\times 10 \\times 5\\sqrt{3}$ 相同。",
    ),
    tip: t(
      "An altitude of an equilateral triangle splits it into two $30$-$60$-$90$ triangles, whose short side is half the side length. The height is that half times $\\sqrt{3}$, so $h = \\frac{s\\sqrt{3}}{2}$. For side $8$: $h = 4\\sqrt{3}$. Using the full side as the short leg doubles the answer.",
      "等边三角形的高把它分成两个 $30$-$60$-$90$ 三角形，短边是边长的一半。高等于这一半乘 $\\sqrt{3}$，所以 $h = \\frac{s\\sqrt{3}}{2}$。边长为 $8$ 时：$h = 4\\sqrt{3}$。把整条边当作短直角边，答案就翻倍了。",
    ),
    hardTip: t(
      "The area is half of base times height, using the height from the split: $A = \\frac{s^2\\sqrt{3}}{4}$. For side $8$: $\\frac{1}{2}(8)(4\\sqrt{3}) = 16\\sqrt{3}$. When the answer is written as $k\\sqrt{3}$, report the number in front, not the whole area.",
      "面积等于底乘高的一半，用分割得到的高：$A = \\frac{s^2\\sqrt{3}}{4}$。边长为 $8$ 时：$\\frac{1}{2}(8)(4\\sqrt{3}) = 16\\sqrt{3}$。答案写成 $k\\sqrt{3}$ 时，回答前面的数，而不是整个面积。",
    ),
  },
  "sat-exam-solving-right-triangle-problems-by-manipulating-radicals": {
    intro: t(
      "A right triangle has legs of $\\sqrt{11}$ and $5$. Its hypotenuse is $\\sqrt{(\\sqrt{11})^2 + 5^2} = \\sqrt{11 + 25} = \\sqrt{36} = 6$.\n\nCheck: $6^2 - 5^2 = 11 = (\\sqrt{11})^2$.\n\nIn this lesson we square and simplify radicals inside the Pythagorean theorem.",
      "一个直角三角形的直角边为 $\\sqrt{11}$ 和 $5$。斜边为 $\\sqrt{(\\sqrt{11})^2 + 5^2} = \\sqrt{11 + 25} = \\sqrt{36} = 6$。\n\n检验：$6^2 - 5^2 = 11 = (\\sqrt{11})^2$。\n\n本课我们在勾股定理中对根式平方并化简。",
    ),
    watch: t(
      "Square the whole side: $(4\\sqrt{3})^2 = 16 \\times 3 = 48$, not $4 \\times 3 = 12$ and not $16\\sqrt{3}$.",
      "整条边都要平方：$(4\\sqrt{3})^2 = 16 \\times 3 = 48$，不是 $4 \\times 3 = 12$，也不是 $16\\sqrt{3}$。",
    ),
    hardWatch: t(
      "Simplify the root at the end: legs $\\sqrt{8}$ and $\\sqrt{10}$ give a hypotenuse of $\\sqrt{18} = 3\\sqrt{2}$.",
      "最后化简根式：直角边 $\\sqrt{8}$ 和 $\\sqrt{10}$ 的斜边是 $\\sqrt{18} = 3\\sqrt{2}$。",
    ),
    tip: t(
      "Squaring a product with a radical squares both factors: $(a\\sqrt{b})^2 = a^2 b$. Apply it to each leg, then add. For legs $3\\sqrt{5}$ and $\\sqrt{5}$: $45 + 5 = 50$. Forgetting to square the outside number, or keeping the radical, gives the wrong sum.",
      "含根式的乘积平方时，两个因数都要平方：$(a\\sqrt{b})^2 = a^2 b$。对每条直角边都这样算，再相加。直角边为 $3\\sqrt{5}$ 和 $\\sqrt{5}$：$45 + 5 = 50$。忘了把外面的数平方，或者保留根号，和就错了。",
    ),
    hardTip: t(
      "When both legs share a radical, factor it out and spot a familiar triple. Legs $6\\sqrt{3}$ and $8\\sqrt{3}$ are $2\\sqrt{3}$ times $3$ and $4$, so the hypotenuse is $2\\sqrt{3} \\cdot 5 = 10\\sqrt{3}$. Direct squaring gives $108 + 192 = 300$, which simplifies to the same value. Do not add the legs.",
      "两条直角边有相同的根式时，提出来并看出熟悉的勾股数。直角边 $6\\sqrt{3}$ 和 $8\\sqrt{3}$ 是 $2\\sqrt{3}$ 乘 $3$ 和 $4$，所以斜边是 $2\\sqrt{3} \\cdot 5 = 10\\sqrt{3}$。直接平方得 $108 + 192 = 300$，化简结果相同。不要把直角边相加。",
    ),
  },
  "sat-exam-radians": {
    intro: t(
      "A clock's minute hand turns $360^\\circ$ in an hour, so in $5$ minutes it turns $30^\\circ$, which is $30 \\times \\frac{\\pi}{180} = \\frac{\\pi}{6}$ radians.\n\nCheck: $\\frac{\\pi}{6} \\times \\frac{180}{\\pi} = 30$.\n\nIn this lesson we convert between degrees and radians.",
      "钟表的分针一小时转 $360^\\circ$，所以 $5$ 分钟转 $30^\\circ$，即 $30 \\times \\frac{\\pi}{180} = \\frac{\\pi}{6}$ 弧度。\n\n检验：$\\frac{\\pi}{6} \\times \\frac{180}{\\pi} = 30$。\n\n本课我们在度和弧度之间换算。",
    ),
    watch: t(
      "Simplify fully: $50^\\circ$ is $\\frac{50\\pi}{180} = \\frac{5\\pi}{18}$ radians; an unsimplified fraction may not match any option.",
      "要约分到底：$50^\\circ$ 是 $\\frac{50\\pi}{180} = \\frac{5\\pi}{18}$ 弧度；没约分的分数可能和任何选项都对不上。",
    ),
    hardWatch: t(
      "A radian measure without $\\pi$ is still radians: $2$ radians is $2 \\times \\frac{180}{\\pi} \\approx 114.6^\\circ$, not $360^\\circ$.",
      "不带 $\\pi$ 的弧度仍是弧度：$2$ 弧度是 $2 \\times \\frac{180}{\\pi} \\approx 114.6^\\circ$，不是 $360^\\circ$。",
    ),
    tip: t(
      "Since $180^\\circ$ equals $\\pi$ radians, convert degrees to radians by multiplying by $\\frac{\\pi}{180}$, then simplify the fraction. So $45^\\circ$ is $\\frac{\\pi}{4}$ radians, and $150^\\circ$ is $\\frac{5\\pi}{6}$. Using the reciprocal fraction leaves a $\\pi$ in the wrong place, which marks an incorrect option.",
      "因为 $180^\\circ$ 等于 $\\pi$ 弧度，所以把度化为弧度要乘 $\\frac{\\pi}{180}$，再约分。所以 $45^\\circ$ 是 $\\frac{\\pi}{4}$ 弧度，$150^\\circ$ 是 $\\frac{5\\pi}{6}$。用了倒数，$\\pi$ 就会出现在错误的位置，这正是错误选项的特征。",
    ),
    hardTip: t(
      "To go back to degrees, multiply radians by $\\frac{180}{\\pi}$, so that $\\pi$ cancels. So $\\frac{3\\pi}{4}$ radians is $\\frac{3}{4} \\times 180 = 135^\\circ$. A quick way is to replace $\\pi$ by $180$ and simplify. If a $\\pi$ survives in your answer, the conversion went the wrong way.",
      "要换回度，把弧度乘 $\\frac{180}{\\pi}$，使 $\\pi$ 约去。所以 $\\frac{3\\pi}{4}$ 弧度是 $\\frac{3}{4} \\times 180 = 135^\\circ$。快捷做法是把 $\\pi$ 换成 $180$ 再化简。如果答案里还留着 $\\pi$，说明换算方向错了。",
    ),
  },
  "sat-exam-arc-lengths-of-sectors": {
    intro: t(
      "A pizza of radius $9$ inches is cut into $8$ equal slices, each with a $45^\\circ$ angle. The crust on one slice is $\\frac{45}{360} \\times 2\\pi \\times 9 = \\frac{9\\pi}{4}$ inches.\n\nCheck: $8 \\times \\frac{9\\pi}{4} = 18\\pi$, the whole circumference.\n\nIn this lesson we find arc lengths as a fraction of the circumference.",
      "一张半径 $9$ 英寸的比萨被切成 $8$ 块相等的扇形，每块圆心角 $45^\\circ$。一块上的饼边长 $\\frac{45}{360} \\times 2\\pi \\times 9 = \\frac{9\\pi}{4}$ 英寸。\n\n检验：$8 \\times \\frac{9\\pi}{4} = 18\\pi$，正是整个周长。\n\n本课我们把弧长看作周长的一部分来求。",
    ),
    watch: t(
      "Circumference, not area: an arc is part of $2\\pi r$; using $\\pi r^2$ gives the area of the sector instead.",
      "用周长，不用面积：弧是 $2\\pi r$ 的一部分；用 $\\pi r^2$ 得到的是扇形面积。",
    ),
    hardWatch: t(
      "$s = r\\theta$ needs radians: an angle of $60^\\circ$ must become $\\frac{\\pi}{3}$ first, so radius $6$ gives $2\\pi$, not $360$.",
      "$s = r\\theta$ 要用弧度：$60^\\circ$ 要先化为 $\\frac{\\pi}{3}$，半径 $6$ 时弧长为 $2\\pi$，不是 $360$。",
    ),
    tip: t(
      "An arc is the same fraction of the circumference as its central angle is of the full circle: $\\text{arc} = \\frac{\\theta}{360} \\cdot 2\\pi r$. For radius $12$ and angle $60^\\circ$: $\\frac{1}{6}(24\\pi) = 4\\pi$. Using the area formula, $\\pi r^2$, instead of the circumference is the classic mistake.",
      "弧长占周长的比例，等于圆心角占整圆的比例：$\\text{arc} = \\frac{\\theta}{360} \\cdot 2\\pi r$（arc 为弧长）。半径 $12$、圆心角 $60^\\circ$：$\\frac{1}{6}(24\\pi) = 4\\pi$。用面积公式 $\\pi r^2$ 而不是周长，是典型错误。",
    ),
    hardTip: t(
      "When the angle is in radians, the formula is simply $s = r\\theta$, with no $360$. Rearranging gives the radius: $r = \\frac{s}{\\theta}$. An arc of $18$ with an angle of $3$ radians means a radius of $6$. Multiplying instead of dividing, or converting to degrees needlessly, leads you astray.",
      "角用弧度表示时，公式就是 $s = r\\theta$，没有 $360$。变形得半径：$r = \\frac{s}{\\theta}$。弧长 $18$、圆心角 $3$ 弧度时，半径是 $6$。把除法做成乘法，或者多余地换算成度，都会出错。",
    ),
  },
  "sat-exam-areas-and-circumferences-of-circles": {
    intro: t(
      "A round table has a diameter of $1.2$ meters, so its radius is $0.6$ and its top has area $\\pi \\times 0.6^2 = 0.36\\pi$ square meters, about $1.13$.\n\nCheck: the circumference is $1.2\\pi$, and $\\frac{1}{2} \\times 1.2\\pi \\times 0.6 = 0.36\\pi$, matching half the circumference times the radius.\n\nIn this lesson we use $A = \\pi r^2$ and $C = 2\\pi r$.",
      "一张圆桌直径 $1.2$ 米，所以半径 $0.6$，桌面面积为 $\\pi \\times 0.6^2 = 0.36\\pi$ 平方米，约 $1.13$。\n\n检验：周长为 $1.2\\pi$，而 $\\frac{1}{2} \\times 1.2\\pi \\times 0.6 = 0.36\\pi$，等于半个周长乘半径。\n\n本课我们使用 $A = \\pi r^2$ 和 $C = 2\\pi r$。",
    ),
    watch: t(
      "Radius, not diameter: a circle of diameter $14$ has area $\\pi \\times 7^2 = 49\\pi$, not $196\\pi$.",
      "用半径，不用直径：直径为 $14$ 的圆面积是 $\\pi \\times 7^2 = 49\\pi$，不是 $196\\pi$。",
    ),
    hardWatch: t(
      "Go through the radius: an area of $36\\pi$ means $r = 6$, so the circumference is $12\\pi$.",
      "通过半径来转换：面积为 $36\\pi$ 说明 $r = 6$，所以周长为 $12\\pi$。",
    ),
    tip: t(
      "A circle's area is $\\pi r^2$: square the radius first, then attach $\\pi$. For radius $9$ the area is $81\\pi$. Doubling the radius instead of squaring gives $18\\pi$, which is the circumference, the distractor to avoid. If a diameter is given, halve it first.",
      "圆的面积是 $\\pi r^2$：先把半径平方，再带上 $\\pi$。半径为 $9$ 时，面积是 $81\\pi$。把半径加倍而不是平方，得到的 $18\\pi$ 是周长，是要避开的干扰项。如果给的是直径，先减半。",
    ),
    hardTip: t(
      "From a circumference, recover the radius by $r = \\frac{C}{2\\pi}$, then square it for the area. A circumference of $18\\pi$ means $r = 9$ and area $81\\pi$, so the value of $k$ in $k\\pi$ is $81$. Squaring the circumference, or forgetting to halve, gives a value far too large.",
      "由周长还原半径：$r = \\frac{C}{2\\pi}$，再平方得面积。周长 $18\\pi$ 意味着 $r = 9$，面积为 $81\\pi$，所以 $k\\pi$ 中的 $k$ 是 $81$。把周长平方，或者忘了减半，结果都会大得多。",
    ),
  },
  "sat-exam-isosceles-triangles-formed-within-circles": {
    intro: t(
      "Two spokes of a wheel meet the rim at points $A$ and $B$, with $40^\\circ$ between them at the hub $O$. The spokes are radii, so triangle $OAB$ is isosceles and each angle at the rim is $\\frac{180 - 40}{2} = 70^\\circ$.\n\nCheck: $40 + 70 + 70 = 180$.\n\nIn this lesson we use equal radii to find angles.",
      "车轮的两根辐条与轮缘交于 $A$、$B$，在轮毂 $O$ 处夹角 $40^\\circ$。辐条是半径，所以三角形 $OAB$ 是等腰三角形，轮缘处每个角是 $\\frac{180 - 40}{2} = 70^\\circ$。\n\n检验：$40 + 70 + 70 = 180$。\n\n本课我们利用相等的半径求角。",
    ),
    watch: t(
      "Equal sides face equal angles: the equal angles are at $A$ and $B$, opposite the radii, not at the center $O$.",
      "等边对等角：相等的角在 $A$ 和 $B$ 处，对着半径，而不在圆心 $O$ 处。",
    ),
    hardWatch: t(
      "A diameter makes a straight angle: if $AB$ passes through $O$, angle $AOB$ is $180^\\circ$ and there is no triangle at all.",
      "直径构成平角：若 $AB$ 过圆心 $O$，$\\angle AOB = 180^\\circ$，根本形成不了三角形。",
    ),
    tip: t(
      "Two radii and the chord between their ends form an isosceles triangle, since the radii are equal. So the angles at the chord are equal: subtract the central angle from $180$ and halve. A central angle of $80^\\circ$ gives base angles of $50^\\circ$. Radii are the key fact here.",
      "两条半径和连接它们端点的弦构成等腰三角形，因为半径相等。所以弦上的两个角相等：用 $180$ 减去圆心角，再除以 $2$。圆心角为 $80^\\circ$ 时，底角是 $50^\\circ$。这里的关键事实是半径相等。",
    ),
    hardTip: t(
      "In reverse, one base angle at the chord gives the other, because the two radii are equal; then the central angle is $180$ minus twice it. If the angle between chord and radius is $25^\\circ$, the central angle is $130^\\circ$. Subtracting only one base angle ignores the second one.",
      "反过来，弦上的一个底角就给出了另一个，因为两条半径相等；圆心角等于 $180$ 减去它的两倍。若弦与半径的夹角是 $25^\\circ$，圆心角就是 $130^\\circ$。只减一个底角就忽略了另一个。",
    ),
  },
  "sat-exam-tangent-lines-to-circles": {
    intro: t(
      "A belt leaves a pulley of radius $9$ centimeters along a tangent and reaches a point $40$ centimeters from the touching point. The radius and belt meet at a right angle, so the point is $\\sqrt{9^2 + 40^2} = 41$ centimeters from the center.\n\nCheck: $41^2 = 1681 = 81 + 1600$.\n\nIn this lesson we use the right angle between a tangent and a radius.",
      "一条皮带沿切线离开半径 $9$ 厘米的滑轮，到达距切点 $40$ 厘米的一点。半径与皮带成直角，所以这一点距圆心 $\\sqrt{9^2 + 40^2} = 41$ 厘米。\n\n检验：$41^2 = 1681 = 81 + 1600$。\n\n本课我们利用切线与半径之间的直角。",
    ),
    watch: t(
      "The right angle is at the point of tangency: the segment from the center to an outside point is the hypotenuse, never a leg.",
      "直角在切点处：从圆心到圆外一点的线段是斜边，绝不是直角边。",
    ),
    hardWatch: t(
      "Two tangents from one point are equal: from a point $13$ from the center of a circle of radius $5$, both tangent segments are $12$.",
      "从同一点引的两条切线相等：从距半径 $5$ 的圆的圆心 $13$ 的点出发，两条切线段都是 $12$。",
    ),
    tip: t(
      "A radius drawn to the point of tangency is perpendicular to the tangent. So the radius, the tangent segment and the line to the centre form a right triangle, with that line as the hypotenuse. With radius $8$ and tangent $15$, the distance to the centre is $17$. Look for this right angle first.",
      "连接切点的半径与切线垂直。所以半径、切线段和到圆心的连线构成直角三角形，这条连线是斜边。半径 $8$、切线 $15$ 时，到圆心的距离是 $17$。先找到这个直角。",
    ),
    hardTip: t(
      "The same right triangle can give the radius. The distance from the external point to the centre is the hypotenuse, so subtract squares: $r = \\sqrt{d^2 - t^2}$. For $d = 17$ and $t = 15$, the radius is $8$. Adding squares here would give a radius longer than the hypotenuse.",
      "同一个直角三角形也可以用来求半径。外点到圆心的距离是斜边，所以用平方相减：$r = \\sqrt{d^2 - t^2}$。$d = 17$、$t = 15$ 时，半径是 $8$。这里把平方相加，半径就比斜边还长了。",
    ),
  },
  "sat-exam-bisectors-of-chords": {
    intro: t(
      "A round window of radius $50$ centimeters has a horizontal bar $30$ centimeters above its center. The perpendicular from the center bisects the bar, so half of it is $\\sqrt{50^2 - 30^2} = 40$ and the bar is $80$ centimeters long.\n\nCheck: $30^2 + 40^2 = 2500 = 50^2$.\n\nIn this lesson we use the perpendicular from the center that bisects a chord.",
      "一扇半径 $50$ 厘米的圆窗上，一根横杆在圆心上方 $30$ 厘米处。从圆心作的垂线平分横杆，所以它的一半是 $\\sqrt{50^2 - 30^2} = 40$，横杆长 $80$ 厘米。\n\n检验：$30^2 + 40^2 = 2500 = 50^2$。\n\n本课我们利用从圆心作的垂线平分弦。",
    ),
    watch: t(
      "Half the chord is a leg: the right triangle uses half the chord, the distance to the center and a radius to the chord's end.",
      "半条弦才是直角边：直角三角形由半条弦、到圆心的距离和连到弦端点的半径组成。",
    ),
    hardWatch: t(
      "A farther chord is shorter: in a circle of radius $10$, a chord $6$ from the center has length $16$, and one $8$ from the center has length $12$.",
      "离圆心越远，弦越短：在半径为 $10$ 的圆中，距圆心 $6$ 的弦长 $16$，距圆心 $8$ 的弦长 $12$。",
    ),
    tip: t(
      "A perpendicular from the centre to a chord bisects it, forming a right triangle with half the chord and the radius as hypotenuse. So half the chord is $\\sqrt{r^2 - d^2}$; then double it. With radius $10$ and distance $6$, half is $8$, so the chord is $16$. Forgetting to double is the trap.",
      "从圆心到弦的垂线平分这条弦，与半弦和半径（斜边）构成直角三角形。所以半弦是 $\\sqrt{r^2 - d^2}$，再加倍。半径 $10$、距离 $6$ 时，半弦是 $8$，弦长是 $16$。忘了加倍是常见的陷阱。",
    ),
    hardTip: t(
      "Reversing, halve the chord first, then use the distance as the other leg to find the radius as hypotenuse: $r = \\sqrt{(\\frac{c}{2})^2 + d^2}$. A chord of $16$ at distance $6$ gives $\\sqrt{64 + 36} = 10$. Using the entire chord as a leg makes the radius too large.",
      "反过来，先把弦减半，再以距离为另一条直角边，求斜边即半径：$r = \\sqrt{(\\frac{c}{2})^2 + d^2}$。弦长 $16$、距离 $6$ 时，得 $\\sqrt{64 + 36} = 10$。把整条弦当作直角边，半径就太大了。",
    ),
  },
  "sat-exam-the-canonical-equation-of-a-circle": {
    intro: t(
      "A sprinkler at the point $(2, -1)$ waters every point within $3$ meters, so the edge of the watered region is $(x - 2)^2 + (y + 1)^2 = 9$.\n\nCheck: the point $(5, -1)$, $3$ meters east, gives $3^2 + 0^2 = 9$.\n\nIn this lesson we write and read $(x - h)^2 + (y - k)^2 = r^2$.",
      "一个洒水器位于点 $(2, -1)$，能浇到 $3$ 米以内的每个点，所以浇水区域的边界是 $(x - 2)^2 + (y + 1)^2 = 9$。\n\n检验：向东 $3$ 米的点 $(5, -1)$ 给出 $3^2 + 0^2 = 9$。\n\n本课我们写出并读懂 $(x - h)^2 + (y - k)^2 = r^2$。",
    ),
    watch: t(
      "The signs flip: $(x + 4)^2 + (y - 1)^2 = 25$ has center $(-4, 1)$, because $x + 4 = x - (-4)$.",
      "符号要反过来：$(x + 4)^2 + (y - 1)^2 = 25$ 的圆心是 $(-4, 1)$，因为 $x + 4 = x - (-4)$。",
    ),
    hardWatch: t(
      "The right side is $r^2$: $x^2 + y^2 = 20$ has radius $\\sqrt{20} = 2\\sqrt{5}$, not $20$ or $10$.",
      "右边是 $r^2$：$x^2 + y^2 = 20$ 的半径是 $\\sqrt{20} = 2\\sqrt{5}$，不是 $20$ 也不是 $10$。",
    ),
    tip: t(
      "A circle with centre $(h, k)$ and radius $r$ has equation $(x - h)^2 + (y - k)^2 = r^2$. A centre coordinate that is negative makes a plus sign, and the radius is squared on the right. Centre $(2, -5)$ and radius $6$ give $(x - 2)^2 + (y + 5)^2 = 36$.",
      "圆心为 $(h, k)$、半径为 $r$ 的圆，方程是 $(x - h)^2 + (y - k)^2 = r^2$。圆心坐标为负时，括号内是加号；右边是半径的平方。圆心 $(2, -5)$、半径 $6$ 就是 $(x - 2)^2 + (y + 5)^2 = 36$。",
    ),
    hardTip: t(
      "The right side of the circle equation is $r^2$, so the radius is its square root. In $(x - 1)^2 + (y + 4)^2 = 49$, the radius is $7$. Reporting the right side itself, or reading it from the numbers in parentheses, which give the centre, are the traps here.",
      "圆方程的右边是 $r^2$，所以半径是它的平方根。在 $(x - 1)^2 + (y + 4)^2 = 49$ 中，半径是 $7$。直接回答右边的数，或者从括号内的数去读（那是圆心），都是这里的陷阱。",
    ),
  },
  "sat-exam-canonical-equations-of-transformed-circles": {
    intro: t(
      "A circular spotlight $(x - 1)^2 + (y - 3)^2 = 4$ slides $5$ units left on a stage. Its center moves to $(1 - 5, 3) = (-4, 3)$, so the new circle is $(x + 4)^2 + (y - 3)^2 = 4$.\n\nCheck: the radius is still $2$, since a slide does not change size.\n\nIn this lesson we shift and scale circles in the coordinate plane.",
      "舞台上的圆形光斑 $(x - 1)^2 + (y - 3)^2 = 4$ 向左滑动 $5$ 个单位。圆心移到 $(1 - 5, 3) = (-4, 3)$，所以新圆为 $(x + 4)^2 + (y - 3)^2 = 4$。\n\n检验：半径仍是 $2$，因为平移不改变大小。\n\n本课我们在坐标平面中平移和缩放圆。",
    ),
    watch: t(
      "Left and down subtract: moving $(3, 2)$ left $1$ and down $4$ gives $(2, -2)$.",
      "向左和向下要减：把 $(3, 2)$ 向左移 $1$、向下移 $4$ 得 $(2, -2)$。",
    ),
    hardWatch: t(
      "Scaling the radius squares the factor on the right: halving the radius of $x^2 + y^2 = 64$ gives $x^2 + y^2 = 16$, not $32$.",
      "半径缩放时右边要乘以倍数的平方：把 $x^2 + y^2 = 64$ 的半径减半得 $x^2 + y^2 = 16$，不是 $32$。",
    ),
    tip: t(
      "First read the centre from the equation, flipping the signs inside the parentheses. Then apply the shift to the coordinates: right adds to $x$ and up adds to $y$. The circle $(x - 1)^2 + (y + 3)^2 = 9$ has centre $(1, -3)$; moving it left $2$ and up $4$ gives $(-1, 1)$. The radius is unaffected.",
      "先从方程读出圆心，括号内的符号要反过来。再把平移作用到坐标上：向右加到 $x$，向上加到 $y$。圆 $(x - 1)^2 + (y + 3)^2 = 9$ 的圆心是 $(1, -3)$；向左移 $2$、向上移 $4$ 后是 $(-1, 1)$。半径不受影响。",
    ),
    hardTip: t(
      "Scaling the radius leaves the centre alone but changes the right side, which is $r^2$. Take the square root to find the old radius, scale it, and square again. So multiplying the radius by $k$ multiplies the right side by $k^2$. A right side of $25$ with a factor of $2$ becomes $100$, not $50$.",
      "放大半径时圆心不变，但右边的 $r^2$ 会变。先开方得到原半径，放大后再平方。所以半径乘 $k$，右边就乘 $k^2$。右边为 $25$、倍数为 $2$ 时，新值是 $100$，而不是 $50$。",
    ),
  },
  "sat-exam-general-equations-of-circles-in-the-coordinate-plane": {
    intro: t(
      "A designer's software stores a circle as $x^2 + y^2 - 10x + 4y + 20 = 0$. Completing the square gives $(x - 5)^2 + (y + 2)^2 = 25 + 4 - 20 = 9$, so the center is $(5, -2)$ and the radius is $3$.\n\nCheck: expanding $(x - 5)^2 + (y + 2)^2 = 9$ gives $x^2 - 10x + 25 + y^2 + 4y + 4 = 9$, the stored equation.\n\nIn this lesson we complete the square to find a circle's center and radius.",
      "设计软件把一个圆存为 $x^2 + y^2 - 10x + 4y + 20 = 0$。配方得 $(x - 5)^2 + (y + 2)^2 = 25 + 4 - 20 = 9$，所以圆心为 $(5, -2)$，半径为 $3$。\n\n检验：展开 $(x - 5)^2 + (y + 2)^2 = 9$ 得 $x^2 - 10x + 25 + y^2 + 4y + 4 = 9$，正是存储的方程。\n\n本课我们用配方求圆的圆心和半径。",
    ),
    watch: t(
      "Add the same to both sides: completing $x^2 + 6x$ adds $9$ on the left, so $9$ must be added on the right too.",
      "两边加同样的数：给 $x^2 + 6x$ 配方时左边加了 $9$，右边也必须加 $9$。",
    ),
    hardWatch: t(
      "Divide out a leading coefficient first: $2x^2 + 2y^2 - 8x = 10$ becomes $x^2 + y^2 - 4x = 5$, then $(x - 2)^2 + y^2 = 9$.",
      "先除去首项系数：$2x^2 + 2y^2 - 8x = 10$ 化为 $x^2 + y^2 - 4x = 5$，再得 $(x - 2)^2 + y^2 = 9$。",
    ),
    tip: t(
      "To find the centre, group the $x$ terms and the $y$ terms and complete each square: half of each linear coefficient goes inside the parentheses. In $x^2 + 4x + y^2 - 10y - 7 = 0$, these make $(x + 2)^2$ and $(y - 5)^2$, so the centre is $(-2, 5)$. Keep the opposite sign in mind.",
      "要求圆心，把 $x$ 项和 $y$ 项分别分组并配方：一次项系数的一半写进括号。在 $x^2 + 4x + y^2 - 10y - 7 = 0$ 中，得到 $(x + 2)^2$ 和 $(y - 5)^2$，所以圆心是 $(-2, 5)$。记住符号要反过来。",
    ),
    hardTip: t(
      "Completing the square adds numbers to the left, so add them to the right as well; then move the constant across. In $x^2 + 4x + y^2 - 10y - 7 = 0$: $(x + 2)^2 + (y - 5)^2 = 7 + 4 + 25 = 36$, so $r = 6$. Reading the constant alone as $r^2$ is the trap.",
      "配方时给左边加了数，右边也要加；再把常数移过去。在 $x^2 + 4x + y^2 - 10y - 7 = 0$ 中：$(x + 2)^2 + (y - 5)^2 = 7 + 4 + 25 = 36$，所以 $r = 6$。把常数单独当作 $r^2$ 是个陷阱。",
    ),
  },
  "sat-exam-solving-problems-involving-the-canonical-equation-of-a-circle": {
    intro: t(
      "A radio tower at $(0, 0)$ just reaches a town at $(-9, 12)$. The range is a circle through the town, with $r^2 = 9^2 + 12^2 = 225$, so it is $x^2 + y^2 = 225$.\n\nCheck: the radius is $15$, and $(-9)^2 + 12^2 = 81 + 144 = 225$.\n\nIn this lesson we build a circle's equation from points on it.",
      "位于 $(0, 0)$ 的电台信号刚好覆盖位于 $(-9, 12)$ 的小镇。覆盖范围是过该镇的圆，$r^2 = 9^2 + 12^2 = 225$，所以是 $x^2 + y^2 = 225$。\n\n检验：半径为 $15$，而 $(-9)^2 + 12^2 = 81 + 144 = 225$。\n\n本课我们由圆上的点写出圆的方程。",
    ),
    watch: t(
      "$r^2$ is the squared distance: there is no need to take a root, since the distance from $(1, 1)$ to $(4, 3)$ gives $r^2 = 3^2 + 2^2 = 13$ directly.",
      "$r^2$ 就是距离的平方：不必开方，由 $(1, 1)$ 到 $(4, 3)$ 的距离直接得 $r^2 = 3^2 + 2^2 = 13$。",
    ),
    hardWatch: t(
      "A diameter needs halving: endpoints $(0, 0)$ and $(10, 0)$ give center $(5, 0)$ and radius $5$, so the right side is $25$, not $100$.",
      "直径要取一半：端点为 $(0, 0)$ 和 $(10, 0)$ 时，圆心为 $(5, 0)$，半径为 $5$，右边是 $25$，不是 $100$。",
    ),
    tip: t(
      "The radius is the distance from the centre to any point on the circle, so $r^2$ comes straight from the distance formula, with no root needed. With centre $(1, 2)$ and a point $(4, 6)$: $r^2 = 3^2 + 4^2 = 25$, giving $(x - 1)^2 + (y - 2)^2 = 25$. Put $r^2$ on the right, not $r$.",
      "半径是圆心到圆上任一点的距离，所以 $r^2$ 可以直接由距离公式得到，不必开方。圆心 $(1, 2)$、点 $(4, 6)$：$r^2 = 3^2 + 4^2 = 25$，得 $(x - 1)^2 + (y - 2)^2 = 25$。右边要写 $r^2$，不是 $r$。",
    ),
    hardTip: t(
      "With endpoints of a diameter, the centre is their midpoint and the radius is half the distance between them. Equivalently, $r^2$ is a quarter of the squared diameter. For endpoints $(0, 0)$ and $(6, 8)$: the diameter is $10$, so $r^2 = 25$. Using the whole diameter gives a value four times too large.",
      "已知直径的两个端点时，圆心是中点，半径是两点距离的一半。也就是说，$r^2$ 是直径平方的四分之一。端点 $(0, 0)$ 和 $(6, 8)$：直径是 $10$，所以 $r^2 = 25$。用整条直径算，结果就大了四倍。",
    ),
  },
  "sat-exam-solving-problems-involving-inscribed-squares": {
    intro: t(
      "A square photo is cut to fit exactly inside a round frame of diameter $20$ centimeters, with its corners on the frame. The photo's diagonal is the diameter, so its side is $\\frac{20}{\\sqrt{2}} = 10\\sqrt{2}$ centimeters and its area is $200$.\n\nCheck: $(10\\sqrt{2})^2 \\times 2 = 400 = 20^2$, the diagonal squared.\n\nIn this lesson we use the diagonal of an inscribed square as a diameter.",
      "一张正方形照片被裁成恰好放进直径 $20$ 厘米的圆框，四个角都在框上。照片的对角线就是直径，所以边长为 $\\frac{20}{\\sqrt{2}} = 10\\sqrt{2}$ 厘米，面积为 $200$。\n\n检验：$(10\\sqrt{2})^2 \\times 2 = 400 = 20^2$，即对角线的平方。\n\n本课我们把内接正方形的对角线当作直径。",
    ),
    watch: t(
      "The diagonal is the diameter, not the side: a square of side $6$ in a circle has radius $3\\sqrt{2}$, not $3$.",
      "对角线是直径，边长不是：边长为 $6$ 的正方形内接于圆时，半径是 $3\\sqrt{2}$，不是 $3$。",
    ),
    hardWatch: t(
      "Half the diagonal squared, times two: a circle of radius $7$ holds a square of area $\\frac{14^2}{2} = 98$.",
      "对角线平方的一半：半径为 $7$ 的圆内接正方形面积为 $\\frac{14^2}{2} = 98$。",
    ),
    tip: t(
      "When a square is inscribed in a circle, its diagonal is a diameter. The diagonal of a square with side $s$ is $s\\sqrt{2}$, so the radius is $\\frac{s\\sqrt{2}}{2}$. For side $6$: $r = 3\\sqrt{2}$. Taking half of the side instead gives the radius of the circle inscribed in the square.",
      "正方形内接于圆时，对角线就是直径。边长为 $s$ 的正方形对角线是 $s\\sqrt{2}$，所以半径是 $\\frac{s\\sqrt{2}}{2}$。边长为 $6$ 时：$r = 3\\sqrt{2}$。取边长的一半得到的是正方形内切圆的半径。",
    ),
    hardTip: t(
      "From the radius, the diagonal is $2r$. A square's area equals half its diagonal squared, so $A = \\frac{(2r)^2}{2} = 2r^2$. For radius $5$: the area is $50$. Treating the diameter as a side gives $(2r)^2$, double the correct area, which is the trap.",
      "由半径得对角线为 $2r$。正方形的面积等于对角线平方的一半，所以 $A = \\frac{(2r)^2}{2} = 2r^2$。半径为 $5$ 时，面积是 $50$。把直径当作边长，得到 $(2r)^2$，是正确面积的两倍，这就是陷阱。",
    ),
  },
  "sat-exam-solving-problems-involving-inscribed-circles": {
    intro: t(
      "A round cake of radius $11$ centimeters fits exactly into a square box, touching all four sides. The box is $22$ centimeters on a side, with a floor of $484$ square centimeters.\n\nCheck: the cake covers $121\\pi \\approx 380$ square centimeters, less than $484$.\n\nIn this lesson we use the diameter of an inscribed circle as the side of the square.",
      "一个半径 $11$ 厘米的圆蛋糕恰好放进方盒，与四边都相切。盒子边长 $22$ 厘米，底面积 $484$ 平方厘米。\n\n检验：蛋糕占 $121\\pi \\approx 380$ 平方厘米，小于 $484$。\n\n本课我们把内切圆的直径当作正方形的边长。",
    ),
    watch: t(
      "Side equals diameter: a circle inscribed in a square of side $9$ has radius $4.5$, not $9$.",
      "边长等于直径：内切于边长 $9$ 的正方形的圆，半径是 $4.5$，不是 $9$。",
    ),
    hardWatch: t(
      "Leave $\\pi$ in the answer: the corners outside a circle of radius $5$ in its square have area $100 - 25\\pi$, which is not $75\\pi$.",
      "答案里保留 $\\pi$：半径为 $5$ 的圆与外切正方形之间的四角面积为 $100 - 25\\pi$，不是 $75\\pi$。",
    ),
    tip: t(
      "A circle inscribed in a square touches all four sides, so the square's side equals the circle's diameter. Double the radius, then square it. For a radius of $7$, the side is $14$ and the area is $196$. Squaring the radius alone gives a quarter of the correct area.",
      "内切于正方形的圆与四条边都相切，所以正方形的边长等于圆的直径。把半径加倍，再平方。半径为 $7$ 时，边长为 $14$，面积为 $196$。只把半径平方，得到的是正确面积的四分之一。",
    ),
    hardTip: t(
      "The region between the shapes is the square's area minus the circle's area. Halve the side for the radius, then subtract: side $10$ gives radius $5$, so $100 - 25\\pi$. Using the side as the radius, or adding instead of subtracting, leads to the wrong expression. Leave $\\pi$ in the answer.",
      "两个图形之间的区域，面积等于正方形面积减圆面积。把边长减半得半径，再相减：边长 $10$ 时半径为 $5$，结果是 $100 - 25\\pi$。把边长当半径，或者加而不减，都会写错。答案中保留 $\\pi$。",
    ),
  },
  "sat-exam-solving-problems-involving-circles-inscribed-in-equilateral-triangles": {
    intro: t(
      "A triangular coaster is equilateral with a round design of radius $1.5$ inches touching all three sides. The center divides each height $2 : 1$, so the height is $3 \\times 1.5 = 4.5$ inches.\n\nCheck: from the center to a corner is $3$, twice the radius, and $3 + 1.5 = 4.5$.\n\nIn this lesson we relate the inscribed circle to the height and side of an equilateral triangle.",
      "一块等边三角形杯垫上有一个与三边都相切、半径 $1.5$ 英寸的圆形图案。圆心把每条高按 $2 : 1$ 分开，所以高是 $3 \\times 1.5 = 4.5$ 英寸。\n\n检验：圆心到顶点是 $3$，为半径的两倍，而 $3 + 1.5 = 4.5$。\n\n本课我们把内切圆与等边三角形的高和边长联系起来。",
    ),
    watch: t(
      "The radius is the short part: it runs from the center to a side, one third of the height, not two thirds.",
      "半径是较短的一段：它从圆心到边，是高的三分之一，不是三分之二。",
    ),
    hardWatch: t(
      "Divide by $\\sqrt{3}$ for the side: a height of $12$ gives a side of $\\frac{24}{\\sqrt{3}} = 8\\sqrt{3}$.",
      "求边长要除以 $\\sqrt{3}$：高为 $12$ 时，边长为 $\\frac{24}{\\sqrt{3}} = 8\\sqrt{3}$。",
    ),
    tip: t(
      "In an equilateral triangle, the circle's centre is also the point where the altitudes meet, and it divides each in the ratio $2:1$. The inscribed radius is the shorter part, one third of the height. So the height is $3r$: for radius $4$, it is $12$. Doubling the radius gets only a part.",
      "在等边三角形中，内切圆的圆心也是各条高的交点，它把每条高分成 $2:1$。内切圆半径是较短的部分，即高的三分之一。所以高是 $3r$：半径为 $4$ 时，高为 $12$。把半径加倍只得到其中一部分。",
    ),
    hardTip: t(
      "Get the height from $h = 3r$, then use $h = \\frac{s\\sqrt{3}}{2}$ and solve for the side: $s = \\frac{2h}{\\sqrt{3}}$, which simplifies to $2r\\sqrt{3}$. For radius $4$: $h = 12$ and $s = 8\\sqrt{3}$. Rationalize the denominator to match the options.",
      "先由 $h = 3r$ 得到高，再用 $h = \\frac{s\\sqrt{3}}{2}$ 解出边长：$s = \\frac{2h}{\\sqrt{3}}$，化简为 $2r\\sqrt{3}$。半径为 $4$ 时：$h = 12$，$s = 8\\sqrt{3}$。分母有理化后才好与选项对照。",
    ),
  },
  "sat-exam-solving-problems-involving-equilateral-triangles-inscribed-in-circles": {
    intro: t(
      "Three lamps stand evenly around a circular path of radius $9$ meters, forming an equilateral triangle. From the center to a lamp is $9$, two thirds of the triangle's height, so the height is $13.5$ meters.\n\nCheck: the center sits $4.5$ meters from each side, and $9 + 4.5 = 13.5$.\n\nIn this lesson we relate the circle around an equilateral triangle to its height and side.",
      "三盏灯均匀地立在半径 $9$ 米的圆形小路上，组成等边三角形。圆心到灯是 $9$，为三角形高的三分之二，所以高为 $13.5$ 米。\n\n检验：圆心到每边 $4.5$ 米，而 $9 + 4.5 = 13.5$。\n\n本课我们把等边三角形的外接圆与它的高和边长联系起来。",
    ),
    watch: t(
      "Here the radius is the long part: it runs from the center to a vertex, two thirds of the height, so the height is $\\frac{3}{2}$ of the radius.",
      "这里半径是较长的一段：它从圆心到顶点，是高的三分之二，所以高是半径的 $\\frac{3}{2}$。",
    ),
    hardWatch: t(
      "Side is radius times $\\sqrt{3}$: a circle of radius $5$ holds an equilateral triangle of side $5\\sqrt{3}$, not $10$.",
      "边长等于半径乘 $\\sqrt{3}$：半径为 $5$ 的圆内接等边三角形边长为 $5\\sqrt{3}$，不是 $10$。",
    ),
    tip: t(
      "When an equilateral triangle sits inside a circle, the radius reaches a vertex, which is the longer part of an altitude, two thirds of the height. So the height is $\\frac{3}{2}r$. For radius $8$, it is $12$. Using $3r$ confuses this with the circle inscribed in the triangle.",
      "等边三角形内接于圆时，半径连到顶点，是高中较长的部分，即高的三分之二。所以高是 $\\frac{3}{2}r$。半径为 $8$ 时，高为 $12$。用 $3r$ 就和三角形内切圆的情形弄混了。",
    ),
    hardTip: t(
      "To find the side of the inscribed triangle, go through the height: $h = \\frac{3}{2}r$, then $s = \\frac{2h}{\\sqrt{3}}$, which simplifies to $s = r\\sqrt{3}$. For radius $8$: $h = 12$ and $s = 8\\sqrt{3}$. Remember that the side is longer than the radius but shorter than the diameter.",
      "要求内接三角形的边长，要经过高：$h = \\frac{3}{2}r$，再由 $s = \\frac{2h}{\\sqrt{3}}$ 化简得 $s = r\\sqrt{3}$。半径为 $8$ 时：$h = 12$，$s = 8\\sqrt{3}$。记住边长比半径长，但比直径短。",
    ),
  },
  "sat-exam-volumes-of-right-rectangular-prisms": {
    intro: t(
      "A shipping crate is $20$ inches long, $16$ inches wide and $11$ inches tall. Its floor covers $20 \\times 16 = 320$ square inches, and $11$ layers of that fill it: $320 \\times 11 = 3520$ cubic inches.\n\nCheck: $16 \\times 11 = 176$ and $176 \\times 20 = 3520$.\n\nIn this lesson we find the volume of a box as length times width times height, and work backward to a missing dimension.",
      "一个货箱长 $20$ 英寸、宽 $16$ 英寸、高 $11$ 英寸。底面积是 $20 \\times 16 = 320$ 平方英寸，叠 $11$ 层就装满：$320 \\times 11 = 3520$ 立方英寸。\n\n检验：$16 \\times 11 = 176$，$176 \\times 20 = 3520$。\n\n本课我们用长乘宽乘高求长方体的体积，并反过来求缺少的尺寸。",
    ),
    watch: t(
      "Multiply, do not add: a box $18$ by $3$ by $2$ has volume $18 \\times 3 \\times 2 = 108$, not $18 + 3 + 2 = 23$.",
      "要相乘，不要相加：$18$ 乘 $3$ 乘 $2$ 的长方体体积是 $18 \\times 3 \\times 2 = 108$，不是 $18 + 3 + 2 = 23$。",
    ),
    hardWatch: t(
      "Divide by the base area, not by one edge: a volume of $840$ with length $20$ and width $14$ gives height $\\frac{840}{280} = 3$.",
      "要除以底面积，不是除以一条棱：体积 $840$、长 $20$、宽 $14$ 时，高为 $\\frac{840}{280} = 3$。",
    ),
    tip: t(
      "The volume of a rectangular box is length times width times height, which you may multiply in any order: a $4$ by $5$ by $3$ box holds $60$ cubic units. Adding the dimensions or finding the outside faces' total are the wrong operations that the options reflect.",
      "长方体的体积等于长乘宽乘高，可以按任意顺序相乘：$4$ 乘 $5$ 乘 $3$ 的箱子容积是 $60$ 立方单位。把边长相加，或者求外表面的总和，都是选项所反映的错误运算。",
    ),
    hardTip: t(
      "A missing dimension comes from dividing. Multiply the two known dimensions to get the base area, then divide the volume by it. If $V = 72$, with length $4$ and width $3$, the height is $6$. Subtracting the dimensions from the volume has no geometric meaning.",
      "缺一个边长时要用除法。先把两个已知边长相乘得底面积，再用体积除以它。若 $V = 72$，长 $4$，宽 $3$，高就是 $6$。用体积减去边长没有几何意义。",
    ),
  },
  "sat-exam-surface-areas-of-right-rectangular-prisms": {
    intro: t(
      "To wrap a gift box $20$ by $10$ by $4$ inches, you cover two faces of each size: $2(200 + 80 + 40) = 640$ square inches of paper, before any overlap.\n\nCheck: $200 + 200 + 80 + 80 + 40 + 40 = 640$.\n\nIn this lesson we find the surface area of a box from its three pairs of faces, and work backward to a missing dimension.",
      "包一个 $20$ 乘 $10$ 乘 $4$ 英寸的礼盒，每种大小的面各要包两个：不算重叠需要 $2(200 + 80 + 40) = 640$ 平方英寸的纸。\n\n检验：$200 + 200 + 80 + 80 + 40 + 40 = 640$。\n\n本课我们用三对面求长方体的表面积，并反过来求缺少的尺寸。",
    ),
    watch: t(
      "Count every face twice: a $16$ by $5$ by $1$ box has faces $80$, $16$ and $5$, so its surface area is $2 \\times 101 = 202$, not $101$.",
      "每种面都要算两次：$16$ 乘 $5$ 乘 $1$ 的长方体面积为 $80$、$16$、$5$ 的面各两个，表面积是 $2 \\times 101 = 202$，不是 $101$。",
    ),
    hardWatch: t(
      "Take off both bases before dividing: surface area $528$ with length $16$ and width $4$ leaves $528 - 128 = 400$ for the sides, which are $2(16 + 4)h = 40h$, so $h = \\frac{400}{40} = 10$.",
      "先减去两个底面再除：表面积 $528$、长 $16$、宽 $4$ 时，侧面共 $528 - 128 = 400$，而侧面是 $2(16 + 4)h = 40h$，所以 $h = \\frac{400}{40} = 10$。",
    ),
    tip: t(
      "A box has three pairs of matching faces, so its surface area is $2(\\ell w + \\ell h + wh)$. For a $3$ by $4$ by $5$ box: $2(12 + 15 + 20) = 94$. Forgetting the factor of $2$ counts only half the faces, and multiplying all three dimensions gives the volume instead.",
      "长方体有三组相同的面，所以表面积是 $2(\\ell w + \\ell h + wh)$。$3$ 乘 $4$ 乘 $5$ 的长方体：$2(12 + 15 + 20) = 94$。忘了乘 $2$ 只算了一半的面，三个边长相乘得到的则是体积。",
    ),
    hardTip: t(
      "With a missing height, split the surface area into top and bottom, $2\\ell w$, and sides, which is the base's perimeter times the height. Subtract, then divide. For a $3$ by $4$ base and surface area $94$: $24 + 14h = 94$, so $h = 5$. Do not divide by the base area here.",
      "缺高时，把表面积分成上下两面 $2\\ell w$ 和侧面，侧面积等于底面周长乘高。先减后除。底面 $3$ 乘 $4$、表面积 $94$：$24 + 14h = 94$，所以 $h = 5$。这里不要除以底面积。",
    ),
  },
  "sat-exam-volumes-and-surface-areas-of-cubes": {
    intro: t(
      "A sugar cube $1.5$ centimeters on each edge has six square faces of $2.25$ square centimeters, so its surface is $6 \\times 2.25 = 13.5$ square centimeters, and it holds $1.5^3 = 3.375$ cubic centimeters.\n\nCheck: $\\frac{13.5}{6} = 2.25 = 1.5 \\times 1.5$.\n\nIn this lesson we find a cube's surface area and volume from its edge, and the edge from either one.",
      "一块棱长 $1.5$ 厘米的方糖有六个面积为 $2.25$ 平方厘米的正方形面，表面积是 $6 \\times 2.25 = 13.5$ 平方厘米，体积是 $1.5^3 = 3.375$ 立方厘米。\n\n检验：$\\frac{13.5}{6} = 2.25 = 1.5 \\times 1.5$。\n\n本课我们由棱长求正方体的表面积和体积，也由其中之一求棱长。",
    ),
    watch: t(
      "Six faces, not four: a cube of edge $40$ has surface area $6 \\times 1600 = 9600$; the four sides alone are only $6400$.",
      "是六个面，不是四个：棱长 $40$ 的正方体表面积是 $6 \\times 1600 = 9600$；只算四个侧面才是 $6400$。",
    ),
    hardWatch: t(
      "Go through the edge: surface area $2400$ means a face of $400$ and an edge of $20$, so the volume is $20^3 = 8000$, not $400$.",
      "要经过棱长：表面积 $2400$ 说明一个面是 $400$，棱长是 $20$，所以体积是 $20^3 = 8000$，不是 $400$。",
    ),
    tip: t(
      "A cube has six identical square faces, so its surface area is $6s^2$. For edge $5$: $6(25) = 150$. Finding $s^3$ gives the volume instead, and $6s$ forgets to square. Square the edge first and then multiply by the six faces.",
      "正方体有六个相同的正方形面，所以表面积是 $6s^2$。棱长为 $5$ 时：$6(25) = 150$。算 $s^3$ 得到的是体积，$6s$ 则是忘了平方。先把棱长平方，再乘六个面。",
    ),
    hardTip: t(
      "To go from surface area to volume, work through the edge: divide by $6$ for one face, take the square root for the edge, then cube it. A surface area of $150$ means a face of $25$, an edge of $5$ and a volume of $125$. Stopping at the edge is an unfinished answer.",
      "从表面积求体积，要经过棱长：除以 $6$ 得一个面的面积，开方得棱长，再立方。表面积 $150$ 意味着每个面 $25$，棱长 $5$，体积 $125$。停在棱长上就没做完。",
    ),
  },
  "sat-exam-volumes-of-cylinders": {
    intro: t(
      "A round cake pan has radius $15$ centimeters and depth $4$ centimeters. Its circular floor covers $\\pi \\times 15^2 = 225\\pi$ square centimeters, and $4$ centimeters of batter on it make $900\\pi$ cubic centimeters.\n\nCheck: $\\frac{900\\pi}{4} = 225\\pi$, the floor.\n\nIn this lesson we find the volume of a cylinder as base area times height, and work backward to the radius.",
      "一个圆形蛋糕模半径 $15$ 厘米，深 $4$ 厘米。圆形底面积是 $\\pi \\times 15^2 = 225\\pi$ 平方厘米，铺 $4$ 厘米厚的面糊就是 $900\\pi$ 立方厘米。\n\n检验：$\\frac{900\\pi}{4} = 225\\pi$，正是底面积。\n\n本课我们用底面积乘高求圆柱的体积，并反过来求半径。",
    ),
    watch: t(
      "Square the radius: a cylinder of radius $20$ and height $1$ holds $400\\pi$, not $20\\pi$.",
      "要把半径平方：半径 $20$、高 $1$ 的圆柱体积是 $400\\pi$，不是 $20\\pi$。",
    ),
    hardWatch: t(
      "Divide by the height, then take the root: volume $1600\\pi$ and height $16$ give $r^2 = 100$, so $r = 10$.",
      "先除以高，再开平方：体积 $1600\\pi$、高 $16$ 时 $r^2 = 100$，所以 $r = 10$。",
    ),
    tip: t(
      "A cylinder's volume is its circular base area times its height: $V = \\pi r^2 h$. For radius $3$ and height $7$: $V = 63\\pi$. Square only the radius, not the height, and do not use $2\\pi r$, which is the circumference of the base.",
      "圆柱的体积等于圆形底面积乘高：$V = \\pi r^2 h$。半径 $3$、高 $7$ 时：$V = 63\\pi$。只把半径平方，不是高，也不要用底面周长 $2\\pi r$。",
    ),
    hardTip: t(
      "To find the radius, divide the volume by $\\pi$ and by the height to isolate $r^2$, then take the square root. For $V = 63\\pi$ and height $7$: $r^2 = 9$, so $r = 3$. Forgetting the final root reports $r^2$ as the radius, a wrong option here.",
      "要求半径，把体积除以 $\\pi$ 和高，孤立出 $r^2$，再开方。对 $V = 63\\pi$、高 $7$：$r^2 = 9$，所以 $r = 3$。忘了最后开方，就把 $r^2$ 当成半径了，这是一个错误选项。",
    ),
  },
  "sat-exam-volumes-of-cylinders-word-problems": {
    intro: t(
      "A rain barrel is a cylinder $30$ inches across and $40$ inches tall. Its radius is $15$, so it holds $\\pi \\times 225 \\times 40 = 9000\\pi$ cubic inches, about $28274$.\n\nCheck: a box $30$ by $30$ by $40$ around it holds $36000$, more than the barrel, as it should.\n\nIn this lesson we use the cylinder volume in real settings, where the diameter is often given and the water level can rise.",
      "一个雨水桶是直径 $30$ 英寸、高 $40$ 英寸的圆柱。半径是 $15$，所以容积是 $\\pi \\times 225 \\times 40 = 9000\\pi$ 立方英寸，约 $28274$。\n\n检验：外接的 $30$ 乘 $30$ 乘 $40$ 的长方体容积是 $36000$，比桶大，合理。\n\n本课我们在实际情境中用圆柱体积，常常给的是直径，水面也会上升。",
    ),
    watch: t(
      "Halve the diameter first: a pipe $24$ across and $1$ long holds $144\\pi$, not $576\\pi$.",
      "先把直径减半：直径 $24$、长 $1$ 的管子容积是 $144\\pi$，不是 $576\\pi$。",
    ),
    hardWatch: t(
      "The rise is the added volume over the base area: adding $1800\\pi$ to a tank of radius $15$ raises the water $\\frac{1800\\pi}{225\\pi} = 8$ feet, which is added to the old depth.",
      "水面上升的高度等于加入的体积除以底面积：在半径 $15$ 的水箱中加 $1800\\pi$，水面上升 $\\frac{1800\\pi}{225\\pi} = 8$ 英尺，再加上原来的水深。",
    ),
    tip: t(
      "A word problem often gives a diameter, so halve it first; then apply $V = \\pi r^2 h$. A jar with diameter $10$ inches and height $6$ inches has radius $5$ and volume $150\\pi$ cubic inches. Using the diameter directly makes the result four times too large.",
      "应用题常常给出直径，所以先减半，再用 $V = \\pi r^2 h$。直径 $10$ 英寸、高 $6$ 英寸的罐子，半径是 $5$，体积是 $150\\pi$ 立方英寸。直接用直径，结果就大了四倍。",
    ),
    hardTip: t(
      "Water in a cylinder rises in proportion to the volume added: the rise is the volume over the base area. In a tank of radius $3$ with depth $2$, adding $45\\pi$ raises the level by $\\frac{45\\pi}{9\\pi} = 5$, for a depth of $7$. Give the final depth by adding the original depth to the rise.",
      "圆柱中水位的上升与加入的体积成正比：上升高度等于体积除以底面积。半径 $3$、水深 $2$ 的水箱，加入 $45\\pi$ 后水位升高 $\\frac{45\\pi}{9\\pi} = 5$，水深变为 $7$。最后的深度要把原来的水深加上升高量。",
    ),
  },
  "sat-exam-volumes-of-spheres": {
    intro: t(
      "A ball bearing has radius $0.6$ centimeters. Its volume is $\\frac{4}{3}\\pi \\times 0.6^3 = \\frac{4}{3}\\pi \\times 0.216 = 0.288\\pi$ cubic centimeters.\n\nCheck: $0.288 \\times \\frac{3}{4} = 0.216 = 0.6^3$.\n\nIn this lesson we find the volume of a sphere as four thirds of pi times the radius cubed, and work backward to the radius.",
      "一颗滚珠半径 $0.6$ 厘米。它的体积是 $\\frac{4}{3}\\pi \\times 0.6^3 = \\frac{4}{3}\\pi \\times 0.216 = 0.288\\pi$ 立方厘米。\n\n检验：$0.288 \\times \\frac{3}{4} = 0.216 = 0.6^3$。\n\n本课我们用三分之四乘圆周率乘半径的立方求球的体积，并反过来求半径。",
    ),
    watch: t(
      "Cube, do not square: a sphere of radius $60$ has volume $\\frac{4}{3}\\pi \\times 216000 = 288000\\pi$; $4\\pi r^2 = 14400\\pi$ is its surface area.",
      "要立方，不是平方：半径 $60$ 的球体积是 $\\frac{4}{3}\\pi \\times 216000 = 288000\\pi$；$4\\pi r^2 = 14400\\pi$ 是它的表面积。",
    ),
    hardWatch: t(
      "Undo the $\\frac{4}{3}$, then take the cube root: volume $4.5\\pi$ gives $r^3 = 4.5 \\times \\frac{3}{4} = 3.375$, so $r = 1.5$, not $\\sqrt{3.375}$.",
      "先消去 $\\frac{4}{3}$，再开立方：体积 $4.5\\pi$ 时 $r^3 = 4.5 \\times \\frac{3}{4} = 3.375$，所以 $r = 1.5$，不是 $\\sqrt{3.375}$。",
    ),
    tip: t(
      "A sphere's volume is $V = \\frac{4}{3}\\pi r^3$. Cube the radius first, then multiply by $\\frac{4}{3}$, keeping $\\pi$ in the answer. For radius $3$: $\\frac{4}{3}(27)\\pi = 36\\pi$. Squaring instead of cubing gives the wrong power; $4\\pi r^2$ is the surface area, not the volume.",
      "球的体积是 $V = \\frac{4}{3}\\pi r^3$。先把半径立方，再乘 $\\frac{4}{3}$，答案保留 $\\pi$。半径为 $3$ 时：$\\frac{4}{3}(27)\\pi = 36\\pi$。把立方算成平方就错了；$4\\pi r^2$ 是表面积，不是体积。",
    ),
    hardTip: t(
      "To recover the radius, divide out $\\pi$, multiply by $\\frac{3}{4}$, and take the cube root. For $V = 36\\pi$: $r^3 = 36 \\cdot \\frac{3}{4} = 27$, so $r = 3$. Taking a square root at the end is the slip, since the radius is cubed in this formula.",
      "要还原半径，先约去 $\\pi$，再乘 $\\frac{3}{4}$，最后开立方。对 $V = 36\\pi$：$r^3 = 36 \\cdot \\frac{3}{4} = 27$，所以 $r = 3$。最后开平方是疏漏，因为这个公式中半径是立方的。",
    ),
  },
  "sat-exam-volumes-of-cones": {
    intro: t(
      "A paper snow cone has radius $5$ centimeters and height $13$ centimeters. A cylinder that size holds $325\\pi$, and the cone holds one third of it: $\\frac{325}{3}\\pi$ cubic centimeters.\n\nCheck: $3 \\times \\frac{325}{3} = 325 = 25 \\times 13$.\n\nIn this lesson we find the volume of a cone as one third of base area times height, and work backward to a missing dimension.",
      "一个纸做的冰锥杯半径 $5$ 厘米、高 $13$ 厘米。同样大小的圆柱容积是 $325\\pi$，圆锥是它的三分之一：$\\frac{325}{3}\\pi$ 立方厘米。\n\n检验：$3 \\times \\frac{325}{3} = 325 = 25 \\times 13$。\n\n本课我们用底面积乘高的三分之一求圆锥的体积，并反过来求缺少的尺寸。",
    ),
    watch: t(
      "Keep the third: a cone of radius $15$ and height $1$ holds $75\\pi$; $225\\pi$ is the cylinder.",
      "别丢掉三分之一：半径 $15$、高 $1$ 的圆锥容积是 $75\\pi$；$225\\pi$ 是圆柱。",
    ),
    hardWatch: t(
      "Multiply by $3$ to undo the third: volume $40\\pi$ with radius $4$ gives $16h = 120$, so $h = 7.5$, not $\\frac{5}{6}$.",
      "乘以 $3$ 来消去三分之一：体积 $40\\pi$、半径 $4$ 时 $16h = 120$，所以 $h = 7.5$，不是 $\\frac{5}{6}$。",
    ),
    tip: t(
      "A cone holds one third of a cylinder with the same base and height: $V = \\frac{1}{3}\\pi r^2 h$. For radius $3$ and height $5$: $V = 15\\pi$. Omitting the $\\frac{1}{3}$ gives the cylinder's volume, which is the usual distractor.",
      "圆锥的体积是同底等高圆柱的三分之一：$V = \\frac{1}{3}\\pi r^2 h$。半径 $3$、高 $5$ 时：$V = 15\\pi$。漏掉 $\\frac{1}{3}$ 得到的是圆柱的体积，这是常见的干扰项。",
    ),
    hardTip: t(
      "To find the height, divide the volume by $\\pi$, multiply by $3$, and divide by $r^2$. For $V = 12\\pi$ and radius $2$: $\\frac{1}{3}(4)h = 12$, so $h = 9$. Forgetting to undo the $\\frac{1}{3}$ yields a height three times too small.",
      "要求高，把体积除以 $\\pi$，乘 $3$，再除以 $r^2$。对 $V = 12\\pi$、半径 $2$：$\\frac{1}{3}(4)h = 12$，所以 $h = 9$。忘了消去 $\\frac{1}{3}$，高就小了三倍。",
    ),
  },
  "sat-exam-volumes-of-composite-solids": {
    intro: t(
      "A grain silo is a cylinder of radius $12$ feet and height $40$ feet with a cone $6$ feet tall on top. The cylinder holds $5760\\pi$ and the cone $\\frac{1}{3} \\times 144\\pi \\times 6 = 288\\pi$, so the silo holds $6048\\pi$ cubic feet.\n\nCheck: $144\\pi(40 + 2) = 6048\\pi$.\n\nIn this lesson we find the volume of a solid built from simpler pieces by adding the parts, or subtracting a piece that is cut away.",
      "一个粮仓由半径 $12$ 英尺、高 $40$ 英尺的圆柱和顶上高 $6$ 英尺的圆锥组成。圆柱容积 $5760\\pi$，圆锥 $\\frac{1}{3} \\times 144\\pi \\times 6 = 288\\pi$，所以粮仓共 $6048\\pi$ 立方英尺。\n\n检验：$144\\pi(40 + 2) = 6048\\pi$。\n\n本课我们把立体拆成简单的部分，相加求体积，或减去被切掉的部分。",
    ),
    watch: t(
      "Use each piece's own formula: a cylinder and a cone, both of radius $1$ and height $30$, hold $30\\pi + 10\\pi = 40\\pi$, not $60\\pi$.",
      "每部分用自己的公式：半径 $1$、高 $30$ 的圆柱和圆锥合起来是 $30\\pi + 10\\pi = 40\\pi$，不是 $60\\pi$。",
    ),
    hardWatch: t(
      "Subtract volumes, not edges: a cube of edge $20$ with a cube of edge $18$ removed leaves $8000 - 5832 = 2168$, not $2^3 = 8$.",
      "要减体积，不是减棱长：棱长 $20$ 的正方体切去棱长 $18$ 的正方体，剩下 $8000 - 5832 = 2168$，不是 $2^3 = 8$。",
    ),
    tip: t(
      "Split a joined solid into pieces, find each volume with its own formula, and add. A cylinder of radius $3$ and height $4$ topped by a cone of the same radius and height $5$ has $36\\pi + 15\\pi = 51\\pi$. Be sure each piece uses its own height; only the cone has the $\\frac{1}{3}$.",
      "把组合体分成几部分，用各自的公式求体积，再相加。半径 $3$、高 $4$ 的圆柱，上面是同半径、高 $5$ 的圆锥，体积为 $36\\pi + 15\\pi = 51\\pi$。每部分要用自己的高；只有圆锥才有 $\\frac{1}{3}$。",
    ),
    hardTip: t(
      "When part of a solid is removed, subtract the removed volume from the whole. A cube of edge $5$ with a cube of edge $2$ cut from a corner has $125 - 8 = 117$ cubic units. Subtract cubes, not edges: $(5 - 2)^3$ is the classic mistake here.",
      "从立体中去掉一部分时，用整体体积减去去掉的体积。棱长 $5$ 的正方体，从一角切去棱长 $2$ 的小正方体，剩下 $125 - 8 = 117$ 立方单位。要减立方，而不是减棱长：$(5 - 2)^3$ 是这里的典型错误。",
    ),
  },
  "sat-exam-constructing-functions-representing-surface-area-and-volume": {
    intro: t(
      "A can is designed so that its height is $4$ centimeters more than its radius $r$. Its base is $\\pi r^2$ and its height is $r + 4$, so its volume is $V(r) = \\pi r^2(r + 4)$.\n\nCheck: with $r = 2$ the can is $6$ tall, and $\\pi \\times 4 \\times 6 = 24\\pi = V(2)$.\n\nIn this lesson we write volume and surface area as functions of one dimension.",
      "一个罐子设计成高比半径 $r$ 多 $4$ 厘米。底面积是 $\\pi r^2$，高是 $r + 4$，所以体积 $V(r) = \\pi r^2(r + 4)$。\n\n检验：$r = 2$ 时罐高 $6$，$\\pi \\times 4 \\times 6 = 24\\pi = V(2)$。\n\n本课我们把体积和表面积写成一个尺寸的函数。",
    ),
    watch: t(
      "Write the height in terms of the variable: a cylinder of radius $x$ whose height is $3$ times the radius has $V(x) = \\pi x^2 \\times 3x = 3\\pi x^3$.",
      "把高用变量表示：半径为 $x$、高是半径 $3$ 倍的圆柱，$V(x) = \\pi x^2 \\times 3x = 3\\pi x^3$。",
    ),
    hardWatch: t(
      "List the faces that are really there: an open box with a square base of side $x$ and height $40$ has $S(x) = x^2 + 160x$, one base and four sides.",
      "列出真正存在的面：底面边长 $x$、高 $40$ 的无盖盒子有一个底面和四个侧面，$S(x) = x^2 + 160x$。",
    ),
    tip: t(
      "Write each dimension in terms of the variable, then insert them into the volume formula. A cylinder with radius $x$ and height $5$ less than twice its radius has $V(x) = \\pi x^2(2x - 5)$. Only the radius is squared, and the height must appear as a whole expression in parentheses.",
      "用变量表示每个尺寸，再代入体积公式。半径为 $x$、高比半径的两倍少 $5$ 的圆柱，$V(x) = \\pi x^2(2x - 5)$。只有半径平方，高要作为一个带括号的整体出现。",
    ),
    hardTip: t(
      "For a surface area function, list the faces that exist and add their areas. An open box has one base and four sides. With a square base of side $x$ and height $3$: $S(x) = x^2 + 4(3x) = x^2 + 12x$. Counting a lid would add a second $x^2$, which the description excludes.",
      "写表面积函数时，列出实际存在的面，再把面积相加。无盖盒子有一个底面和四个侧面。底面边长为 $x$、高为 $3$ 时：$S(x) = x^2 + 4(3x) = x^2 + 12x$。如果算上盖子就多了一个 $x^2$，而题目排除了这一点。",
    ),
  },
  "sat-exam-surface-areas-of-combined-rectangular-prisms": {
    intro: t(
      "Two dice $1.5$ centimeters on a side are glued together face to face. Each die has $6$ faces of $2.25$ square centimeters, but the two glued faces disappear, leaving $10 \\times 2.25 = 22.5$ square centimeters.\n\nCheck: the result is a $3$ by $1.5$ by $1.5$ box, with $2(4.5 + 4.5 + 2.25) = 22.5$.\n\nIn this lesson we find the surface area of solids made by joining boxes, removing the faces that are hidden.",
      "两个棱长 $1.5$ 厘米的骰子面对面粘在一起。每个骰子有 $6$ 个 $2.25$ 平方厘米的面，但粘合的两个面消失了，剩下 $10 \\times 2.25 = 22.5$ 平方厘米。\n\n检验：结果是 $3$ 乘 $1.5$ 乘 $1.5$ 的长方体，$2(4.5 + 4.5 + 2.25) = 22.5$。\n\n本课我们求由长方体拼成的立体的表面积，去掉被遮住的面。",
    ),
    watch: t(
      "Each join hides two faces, one from each piece: $10$ cubes in a row show $6 \\times 10 - 2 \\times 9 = 42$ faces.",
      "每处粘合遮住两个面，每块各一个：$10$ 个正方体排成一排露出 $6 \\times 10 - 2 \\times 9 = 42$ 个面。",
    ),
    hardWatch: t(
      "Multiply by the face area, not the edge: $42$ faces of a cube with edge $40$ make $42 \\times 1600 = 67200$.",
      "要乘以面的面积，不是棱长：棱长 $40$ 的正方体的 $42$ 个面共 $42 \\times 1600 = 67200$。",
    ),
    tip: t(
      "Gluing solids face to face hides one face on each, so two faces disappear from the total. Two cubes of edge $3$ have $12$ faces, and $10$ remain visible: $10(9) = 90$. Doubling a single cube's surface area counts the hidden faces.",
      "把两个立体面对面粘合，各隐藏一个面，所以总共少了两个面。两个棱长为 $3$ 的正方体有 $12$ 个面，露在外面的还有 $10$ 个：$10(9) = 90$。把单个正方体的表面积加倍，就把隐藏的面也算进去了。",
    ),
    hardTip: t(
      "For a row of cubes, count faces directly: each cube shows $4$ side faces, and the row has $2$ end faces. So $n$ cubes in a row show $4n + 2$ faces. For $3$ cubes of edge $2$: $14$ faces of area $4$ give $56$. Each glued joint removes two faces from $6n$.",
      "一排正方体可以直接数面：每个正方体露出 $4$ 个侧面，整排还有 $2$ 个端面。所以 $n$ 个一排露出 $4n + 2$ 个面。$3$ 个棱长为 $2$ 的正方体：$14$ 个面积为 $4$ 的面，共 $56$。每个粘合处都从 $6n$ 中减去两个面。",
    ),
  },
  "sat-exam-congruent-triangles": {
    intro: t(
      "Two roof trusses are cut from the same pattern, so they are congruent. If one has angles of $80^\\circ$ and $50^\\circ$ at its matching corners, the other has the same angles there, and its third angle is $180 - 80 - 50 = 50$ degrees.\n\nCheck: $80 + 50 + 50 = 180$.\n\nIn this lesson we use the matching sides and angles of congruent triangles to find unknowns.",
      "两个屋架按同一模板切出，所以它们全等。若一个的对应角是 $80^\\circ$ 和 $50^\\circ$，另一个在相同位置也是这些角，第三个角是 $180 - 80 - 50 = 50$ 度。\n\n检验：$80 + 50 + 50 = 180$。\n\n本课我们利用全等三角形的对应边和对应角求未知量。",
    ),
    watch: t(
      "Follow the order of the letters: in $\\triangle PQR \\cong \\triangle STU$, angle $Q$ matches angle $T$, not angle $U$.",
      "按字母顺序对应：在 $\\triangle PQR \\cong \\triangle STU$ 中，$\\angle Q$ 对应 $\\angle T$，不是 $\\angle U$。",
    ),
    hardWatch: t(
      "Set corresponding sides equal and solve fully: $3x - 5 = 40$ gives $3x = 45$ and $x = 15$, not $45$.",
      "令对应边相等并解到底：$3x - 5 = 40$ 得 $3x = 45$，$x = 15$，不是 $45$。",
    ),
    tip: t(
      "In a congruence, the vertex order tells which parts match: in $ABC \\cong DEF$, $A$ matches $D$ and $B$ matches $E$. Use the matching to get two angles in the same triangle, then the angle sum. If $A$ is $50^\\circ$ and $E$ is $60^\\circ$, then $F$ is $70^\\circ$. Mismatched vertices cause the error.",
      "全等式中，顶点顺序说明哪些部分对应：在 $ABC \\cong DEF$ 中，$A$ 对应 $D$，$B$ 对应 $E$。用对应关系把两个角放到同一个三角形里，再用内角和。若 $A$ 是 $50^\\circ$，$E$ 是 $60^\\circ$，则 $F$ 是 $70^\\circ$。顶点对错就会出错。",
    ),
    hardTip: t(
      "Corresponding sides of congruent triangles are equal, so match the letters in order, set the expressions equal and solve. If $PQ = 3x - 2$ matches $RS = 16$, then $3x = 18$ and $x = 6$. Pairing a side with a non-corresponding one gives a wrong equation.",
      "全等三角形的对应边相等，所以按字母顺序对应，令表达式相等再求解。若 $PQ = 3x - 2$ 对应 $RS = 16$，则 $3x = 18$，$x = 6$。与非对应边配对，方程就错了。",
    ),
  },
  "sat-exam-finding-corresponding-angles-in-similar-shapes": {
    intro: t(
      "A photo is enlarged to a poster $10$ times as wide. The corner of a roof that was $100^\\circ$ in the photo is still $100^\\circ$ on the poster, because enlarging keeps the shape.\n\nCheck: if angles grew too, a triangle's angles would add to $1800$ degrees, which is impossible.\n\nIn this lesson we use the fact that corresponding angles of similar shapes are equal.",
      "一张照片放大成宽度是 $10$ 倍的海报。照片里 $100^\\circ$ 的屋角在海报上仍是 $100^\\circ$，因为放大保持形状不变。\n\n检验：如果角也变大，三角形的内角和将是 $1800$ 度，这不可能。\n\n本课我们利用相似图形的对应角相等。",
    ),
    watch: t(
      "Angles do not scale: in triangles similar with factor $10$, an angle of $20^\\circ$ corresponds to $20^\\circ$, not $200^\\circ$.",
      "角不缩放：比例因子为 $10$ 的相似三角形中，$20^\\circ$ 的角对应的仍是 $20^\\circ$，不是 $200^\\circ$。",
    ),
    hardWatch: t(
      "Find the missing angle with the angle sum after matching: if $\\triangle KLM \\sim \\triangle RST$ with $K = 90^\\circ$ and $S = 15^\\circ$, then $M = 180 - 90 - 15 = 75$ degrees.",
      "对应好之后用内角和求缺少的角：若 $\\triangle KLM \\sim \\triangle RST$，$\\angle K = 90^\\circ$，$\\angle S = 15^\\circ$，则 $\\angle M = 180 - 90 - 15 = 75$ 度。",
    ),
    tip: t(
      "Similar figures have equal corresponding angles. Use the vertex correspondence to transfer an angle from one triangle to the other, then apply the sum of $180^\\circ$. With $P$ matching $S$ and $Q$ matching $T$, if $P$ is $30^\\circ$ and $T$ is $80^\\circ$, the third angle of the first triangle is $70^\\circ$.",
      "相似图形的对应角相等。用顶点对应关系把一个角转到另一个三角形上，再用 $180^\\circ$ 的内角和。$P$ 对应 $S$，$Q$ 对应 $T$，若 $P$ 是 $30^\\circ$，$T$ 是 $80^\\circ$，第一个三角形的第三个角就是 $70^\\circ$。",
    ),
    hardTip: t(
      "A scale factor stretches sides but leaves every angle unchanged, since similarity preserves shape. So a triangle's corresponding angle stays the same however large the factor is. Multiplying $50^\\circ$ by a factor of $3$ is the wrong idea: the matching angle remains $50^\\circ$.",
      "比例系数拉伸边长，但不改变任何角，因为相似保持形状。所以无论系数多大，对应角都不变。把 $50^\\circ$ 乘系数 $3$ 的想法是错的：对应角仍然是 $50^\\circ$。",
    ),
  },
  "sat-exam-finding-corresponding-lengths-in-similar-shapes": {
    intro: t(
      "A model car is built so that $1$ inch on the model is $24$ inches on the real car. A door $1.5$ inches tall on the model is $1.5 \\times 24 = 36$ inches tall on the car.\n\nCheck: $\\frac{36}{1.5} = 24$, the scale factor.\n\nIn this lesson we find a scale factor from one pair of sides and use it for the other lengths and the perimeter.",
      "一个汽车模型按模型上 $1$ 英寸对应真车 $24$ 英寸制作。模型上高 $1.5$ 英寸的车门在真车上高 $1.5 \\times 24 = 36$ 英寸。\n\n检验：$\\frac{36}{1.5} = 24$，正是比例因子。\n\n本课我们由一组对应边求比例因子，再用它求其他长度和周长。",
    ),
    watch: t(
      "Multiply, do not add: if a side of $20$ becomes $30$, a side of $8$ becomes $8 \\times 1.5 = 12$, not $8 + 10 = 18$.",
      "要乘，不要加：若边 $20$ 变成 $30$，边 $8$ 变成 $8 \\times 1.5 = 12$，不是 $8 + 10 = 18$。",
    ),
    hardWatch: t(
      "Perimeters scale like lengths, not like areas: shapes with factor $1.5$ and a smaller perimeter of $40$ have a larger perimeter of $60$, not $90$.",
      "周长像长度一样缩放，不像面积：比例因子 $1.5$、较小周长 $40$ 时，较大周长是 $60$，不是 $90$。",
    ),
    tip: t(
      "The scale factor between similar figures is the ratio of a pair of matching sides. Multiply any other side by it. If a $4$ by $3$ rectangle corresponds to one with a side of $20$ matching the $4$, the factor is $5$ and the other side is $15$. Adding the difference of $16$ does not preserve the shape.",
      "相似图形之间的比例系数，是一对对应边的比。把任何其他边乘这个系数。$4$ 乘 $3$ 的矩形，对应矩形中与 $4$ 对应的边是 $20$，系数就是 $5$，另一边是 $15$。加上差值 $16$ 不能保持形状。",
    ),
    hardTip: t(
      "A perimeter is a sum of lengths, so it scales by the same factor as the sides. Find the factor from a matching pair, then multiply the perimeter. With sides $4$ and $20$ and a perimeter of $12$, the larger perimeter is $60$. Do not square the factor; that is for areas.",
      "周长是长度之和，所以它按与边相同的系数放大。由一对对应边求出系数，再乘周长。边为 $4$ 和 $20$、周长为 $12$ 时，大图形的周长是 $60$。不要把系数平方，那是用于面积的。",
    ),
  },
  "sat-exam-solving-problems-with-similar-triangles": {
    intro: t(
      "A tent pole $15$ feet from the corner of a triangular sail meets it at a crossbar parallel to the bottom edge. The crossbar is $12$ feet long, and the whole side is $45$ feet, so the bottom edge is $\\frac{45}{15} \\times 12 = 36$ feet.\n\nCheck: $\\frac{12}{36} = \\frac{1}{3} = \\frac{15}{45}$.\n\nIn this lesson we use a segment parallel to one side of a triangle, which cuts off a similar triangle.",
      "一面三角形帆上，在离顶点 $15$ 英尺处有一根与底边平行的横杆。横杆长 $12$ 英尺，整条边长 $45$ 英尺，所以底边是 $\\frac{45}{15} \\times 12 = 36$ 英尺。\n\n检验：$\\frac{12}{36} = \\frac{1}{3} = \\frac{15}{45}$。\n\n本课我们利用平行于三角形一边的线段，它截出一个相似的三角形。",
    ),
    watch: t(
      "Compare to the whole side, not the remaining piece: with $AD = 15$ and $DB = 30$, the factor is $\\frac{45}{15} = 3$, not $\\frac{30}{15} = 2$.",
      "要与整条边比，不是与剩下的一段比：$AD = 15$、$DB = 30$ 时，比例因子是 $\\frac{45}{15} = 3$，不是 $\\frac{30}{15} = 2$。",
    ),
    hardWatch: t(
      "Divide when going from the big triangle to the small one: $BC = 36$ with factor $6$ gives $DE = 6$, not $216$.",
      "从大三角形到小三角形要除：$BC = 36$、比例因子 $6$ 时 $DE = 6$，不是 $216$。",
    ),
    tip: t(
      "A segment parallel to a triangle's side cuts off a smaller, similar triangle. Find the scale factor from matching sides that share the vertex, then scale the base. With $AD = 3$, $AB = 12$ and $DE = 4$, the factor is $4$ and the full base is $16$. Compare whole sides, from the vertex.",
      "与三角形一边平行的线段截出一个较小的相似三角形。由共顶点的对应边求比例系数，再放大底边。$AD = 3$、$AB = 12$、$DE = 4$ 时，系数是 $4$，整条底边是 $16$。比较的是从顶点出发的整条边。",
    ),
    hardTip: t(
      "If the side is given in two pieces, add them to get the entire side before forming the ratio. With $AD = 3$ and $DB = 9$, we have $AB = 12$ and a factor of $4$; so if the base is $16$, the parallel segment is $4$. Using $\\frac{AD}{DB}$ as the factor is the classic error.",
      "如果边是分成两段给出的，要先相加得到整条边，再求比。$AD = 3$、$DB = 9$ 时，$AB = 12$，系数是 $4$；若底边为 $16$，平行线段就是 $4$。把 $\\frac{AD}{DB}$ 当作系数是典型错误。",
    ),
  },
  "sat-exam-further-problem-solving-with-embedded-right-triangles": {
    intro: t(
      "A ramp's support drops straight down from the right-angle corner to the slanted floor, splitting it into pieces of $2$ and $50$ feet. The two small triangles are similar, so the support is $\\sqrt{2 \\times 50} = 10$ feet.\n\nCheck: $\\frac{2}{10} = \\frac{10}{50}$.\n\nIn this lesson we use the altitude to the hypotenuse, which is the geometric mean of the two pieces it makes.",
      "一个坡道的支柱从直角顶点垂直落到斜面上，把斜面分成 $2$ 英尺和 $50$ 英尺两段。两个小三角形相似，所以支柱长 $\\sqrt{2 \\times 50} = 10$ 英尺。\n\n检验：$\\frac{2}{10} = \\frac{10}{50}$。\n\n本课我们利用斜边上的高，它是两段的几何平均数。",
    ),
    watch: t(
      "Multiply the pieces, then take the root: pieces of $8$ and $50$ give an altitude of $\\sqrt{400} = 20$, not $\\frac{8 + 50}{2} = 29$.",
      "把两段相乘再开平方：$8$ 和 $50$ 两段给出高 $\\sqrt{400} = 20$，不是 $\\frac{8 + 50}{2} = 29$。",
    ),
    hardWatch: t(
      "For the area, use the whole hypotenuse with the altitude and keep the half: pieces of $8$ and $50$ give $\\frac{1}{2} \\times 58 \\times 20 = 580$.",
      "求面积要用整条斜边和高，并保留二分之一：$8$ 和 $50$ 两段给出 $\\frac{1}{2} \\times 58 \\times 20 = 580$。",
    ),
    tip: t(
      "The altitude to a right triangle's hypotenuse creates similar triangles, which gives the geometric mean rule: the altitude squared equals the product of the two hypotenuse segments. With segments $4$ and $9$: $h^2 = 36$, so $h = 6$. Averaging the segments gives the wrong value.",
      "直角三角形斜边上的高形成相似三角形，由此得到射影定理：高的平方等于斜边两段的乘积。两段为 $4$ 和 $9$ 时：$h^2 = 36$，所以 $h = 6$。把两段平均是错的。",
    ),
    hardTip: t(
      "To get the whole triangle's area, find the altitude using the segments, add the segments for the hypotenuse, and take half of the product. With segments $4$ and $9$: $h = 6$ and the hypotenuse is $13$, so the area is $39$. Using a segment instead of the hypotenuse gives only a piece of the area.",
      "要求整个三角形的面积，用两段求高，把两段相加得斜边，再取乘积的一半。两段为 $4$ 和 $9$ 时：$h = 6$，斜边为 $13$，面积为 $39$。用其中一段代替斜边，只得到一部分面积。",
    ),
  },
  "sat-exam-identifying-information-needed-to-determine-similarity": {
    intro: t(
      "Two triangular road signs both have a $90^\\circ$ corner. That alone does not make them the same shape, but if each also has a $30^\\circ$ corner, their third corners are both $60^\\circ$ and the signs are similar.\n\nCheck: $90 + 30 + 60 = 180$ for both.\n\nIn this lesson we decide which extra fact is enough to prove two triangles similar.",
      "两块三角形路牌都有一个 $90^\\circ$ 的角。仅凭这一点不能说明形状相同，但如果它们都还有一个 $30^\\circ$ 的角，第三个角都是 $60^\\circ$，两块路牌就相似。\n\n检验：两者都是 $90 + 30 + 60 = 180$。\n\n本课我们判断再知道哪个事实就足以证明两个三角形相似。",
    ),
    watch: t(
      "Angles must correspond: $\\angle P = \\angle X$ and $\\angle Q = \\angle Z$ in $\\triangle PQR$ and $\\triangle XYZ$ show similarity as $\\triangle PQR \\sim \\triangle XZY$, with the letters reordered.",
      "角必须对应：在 $\\triangle PQR$ 和 $\\triangle XYZ$ 中，$\\angle P = \\angle X$、$\\angle Q = \\angle Z$ 说明 $\\triangle PQR \\sim \\triangle XZY$，字母要重新排序。",
    ),
    hardWatch: t(
      "For two proportional sides, the equal angle must be the one between them: $\\frac{PQ}{XY} = \\frac{PR}{XZ}$ needs $\\angle P = \\angle X$, not $\\angle Q = \\angle Y$.",
      "两组边成比例时，相等的角必须是它们的夹角：$\\frac{PQ}{XY} = \\frac{PR}{XZ}$ 需要 $\\angle P = \\angle X$，不是 $\\angle Q = \\angle Y$。",
    ),
    tip: t(
      "Two triangles are similar when two pairs of corresponding angles match, the AA criterion. One matching pair is known, so seek a fact about a second pair. Facts about one side, or about two angles of the same triangle, do not help. Equal angles at $B$ and $E$, for instance, are enough.",
      "两组对应角相等时，两个三角形相似，这就是 AA 判定。已知一组，所以要找关于第二组的条件。关于一条边的条件，或者同一个三角形内两个角的条件，都没有用。例如 $B$ 与 $E$ 处的角相等就足够了。",
    ),
    hardTip: t(
      "With two pairs of proportional sides, the SAS criterion needs the angle between them to match: here, the angles at the shared vertices of those sides. Angles elsewhere in the triangles do not suffice. Find the vertex common to the two sides in each triangle, and require equality there.",
      "有两组成比例的边时，SAS 判定要求它们的夹角相等，也就是这两条边公共顶点处的角。三角形其他位置的角不够。在每个三角形中找到这两条边的公共顶点，要求那里的角相等。",
    ),
  },
  "sat-exam-relating-length-and-area-in-similar-shapes": {
    intro: t(
      "A floor plan is drawn so that every length on the real house is $50$ times the drawing. A room of $2$ square inches on paper is $2 \\times 50^2 = 5000$ square inches in the house.\n\nCheck: a $1$ by $2$ inch rectangle becomes $50$ by $100$ inches, which is $5000$ square inches.\n\nIn this lesson we use the rule that areas of similar shapes scale by the square of the length factor.",
      "一张平面图上，房子的每个长度都是图上的 $50$ 倍。图上 $2$ 平方英寸的房间在房子里是 $2 \\times 50^2 = 5000$ 平方英寸。\n\n检验：$1$ 乘 $2$ 英寸的矩形变成 $50$ 乘 $100$ 英寸，面积 $5000$ 平方英寸。\n\n本课我们利用相似图形的面积按长度比例的平方缩放。",
    ),
    watch: t(
      "Square the length factor for area: shapes with factor $10$ have areas in the ratio $100$, so an area of $3$ becomes $300$.",
      "求面积要把长度比例平方：比例因子 $10$ 的图形面积比是 $100$，面积 $3$ 变成 $300$。",
    ),
    hardWatch: t(
      "Take the square root to go from area to length: areas of $5$ and $245$ have ratio $49$, so lengths scale by $7$.",
      "由面积求长度要开平方：面积 $5$ 和 $245$ 之比是 $49$，所以长度按 $7$ 缩放。",
    ),
    tip: t(
      "Area involves two lengths, so when lengths scale by $k$, areas scale by $k^2$. With sides in the ratio $1$ to $3$ and a small area of $7$, the large area is $9(7) = 63$. Multiplying the area by $3$ uses the length factor, which is the standard wrong answer.",
      "面积涉及两个长度，所以长度放大 $k$ 倍时，面积放大 $k^2$ 倍。边之比为 $1$ 比 $3$、小图形面积为 $7$ 时，大图形面积是 $9(7) = 63$。把面积乘 $3$ 用的是长度系数，这是标准的错误答案。",
    ),
    hardTip: t(
      "Going from areas to lengths, take the square root of the area ratio, then multiply the side by it. If areas are $5$ and $45$, the ratio is $9$ and the length factor is $3$, so a side of $4$ becomes $12$. Using $9$ as the length factor is the trap.",
      "从面积到长度，要对面积比开方，再乘边长。面积为 $5$ 和 $45$ 时，比是 $9$，长度系数是 $3$，所以边 $4$ 变成 $12$。把 $9$ 当作长度系数就是陷阱。",
    ),
  },
  "sat-exam-length-surface-area-and-volume-in-similar-solids": {
    intro: t(
      "A toy block is a scale model with every edge $\\frac{1}{10}$ of a real crate. The crate needs $10^2 = 100$ times the paint and holds $10^3 = 1000$ times the volume of the block.\n\nCheck: a $1$ by $1$ by $1$ block becomes $10$ by $10$ by $10$, with faces of $100$ and volume $1000$.\n\nIn this lesson we scale lengths by the factor, areas by its square and volumes by its cube.",
      "一个玩具积木是货箱的缩尺模型，每条棱是货箱的 $\\frac{1}{10}$。货箱需要的油漆是积木的 $10^2 = 100$ 倍，容积是 $10^3 = 1000$ 倍。\n\n检验：$1$ 乘 $1$ 乘 $1$ 的积木变成 $10$ 乘 $10$ 乘 $10$，每个面 $100$，体积 $1000$。\n\n本课我们让长度按比例缩放，面积按平方缩放，体积按立方缩放。",
    ),
    watch: t(
      "Cube for volume: solids with factor $6$ have volumes in the ratio $216$, not $36$ or $18$.",
      "体积要立方：比例因子 $6$ 的立体体积比是 $216$，不是 $36$，也不是 $18$。",
    ),
    hardWatch: t(
      "Go through the length factor: volumes of $1$ and $1000$ give length factor $10$, so surface areas scale by $100$, not $1000$.",
      "要经过长度比例：体积 $1$ 和 $1000$ 给出长度比例 $10$，所以表面积按 $100$ 缩放，不是 $1000$。",
    ),
    tip: t(
      "Volume involves three lengths, so a length factor of $k$ makes a volume factor of $k^3$. With edges in the ratio $1$ to $3$ and a small volume of $4$, the larger is $27(4) = 108$. Using $3$ or $9$ applies the factor for lengths or areas instead.",
      "体积涉及三个长度，所以长度系数为 $k$ 时，体积系数是 $k^3$。棱之比为 $1$ 比 $3$、小立体体积为 $4$ 时，大立体体积是 $27(4) = 108$。用 $3$ 或 $9$ 就是误用了长度或面积的系数。",
    ),
    hardTip: t(
      "To pass from volume to surface area, go through the length factor: take the cube root of the volume ratio, then square it. If volumes are $5$ and $135$, the ratio is $27$, $k = 3$, and surface area scales by $9$. A surface area of $6$ then becomes $54$. Do not apply the volume ratio directly.",
      "从体积到表面积，要经过长度系数：先对体积比开立方，再平方。体积为 $5$ 和 $135$ 时，比是 $27$，$k = 3$，表面积按 $9$ 倍放大。表面积 $6$ 变成 $54$。不要直接用体积比。",
    ),
  },
  "sat-exam-trigonometric-ratios-in-right-triangles": {
    intro: t(
      "A wheelchair ramp rises $9$ inches over a slanted length of $41$ inches, with a horizontal run of $40$ inches. At the bottom angle $A$, $\\sin A = \\frac{9}{41}$, $\\cos A = \\frac{40}{41}$ and $\\tan A = \\frac{9}{40}$.\n\nCheck: $9^2 + 40^2 = 81 + 1600 = 1681 = 41^2$.\n\nIn this lesson we read sine, cosine and tangent from the sides of a right triangle.",
      "一条轮椅坡道斜长 $41$ 英寸，升高 $9$ 英寸，水平长度 $40$ 英寸。在底部的角 $A$ 处，$\\sin A = \\frac{9}{41}$，$\\cos A = \\frac{40}{41}$，$\\tan A = \\frac{9}{40}$。\n\n检验：$9^2 + 40^2 = 81 + 1600 = 1681 = 41^2$。\n\n本课我们由直角三角形的边读出正弦、余弦和正切。",
    ),
    watch: t(
      "Opposite and adjacent depend on the angle: in a $9$, $40$, $41$ triangle, the side $9$ is opposite one acute angle and adjacent to the other.",
      "对边和邻边取决于角：在 $9$、$40$、$41$ 的三角形中，边 $9$ 是一个锐角的对边，却是另一个锐角的邻边。",
    ),
    hardWatch: t(
      "The tangent uses the two legs: from the angle opposite $40$, $\\tan = \\frac{40}{9}$; the hypotenuse $41$ does not appear.",
      "正切只用两条直角边：从 $40$ 所对的角看，正切是 $\\frac{40}{9}$；斜边 $41$ 不出现。",
    ),
    tip: t(
      "Sine is the opposite side over the hypotenuse, as in SOH-CAH-TOA. Stand at the named angle, find the side across from it, and divide by the longest side. For a $3$-$4$-$5$ triangle with $3$ opposite the angle, the sine is $\\frac{3}{5}$. Then simplify if possible.",
      "正弦等于对边除以斜边（SOH-CAH-TOA）。站在指定的角上，找到它对面的边，再除以最长的边。在 $3$-$4$-$5$ 三角形中，若 $3$ 是该角的对边，正弦就是 $\\frac{3}{5}$。能约分就约分。",
    ),
    hardTip: t(
      "Tangent is opposite over adjacent, without the hypotenuse. If the named angle is the other acute angle, the two legs swap roles. In the $3$-$4$-$5$ triangle, the angle opposite the side of $4$ has tangent $\\frac{4}{3}$. Reading from the wrong vertex gives the reciprocal, the usual wrong option.",
      "正切等于对边除以邻边，不用斜边。如果指定的是另一个锐角，两条直角边的角色就互换。在 $3$-$4$-$5$ 三角形中，边 $4$ 所对的角，正切是 $\\frac{4}{3}$。从错误的顶点读，就会得到它的倒数，这是常见的错误选项。",
    ),
  },
  "sat-exam-calculating-lengths-and-areas-using-trigonometry": {
    intro: t(
      "A kite string $65$ meters long makes an angle $A$ with the ground where $\\sin A = \\frac{12}{13}$. The kite's height is the side opposite $A$: $65 \\times \\frac{12}{13} = 60$ meters.\n\nCheck: $\\frac{60}{65} = \\frac{12}{13}$.\n\nIn this lesson we use a known ratio and one side to find another side, and then the area.",
      "一根长 $65$ 米的风筝线与地面成 $A$ 角，$\\sin A = \\frac{12}{13}$。风筝的高度是 $A$ 的对边：$65 \\times \\frac{12}{13} = 60$ 米。\n\n检验：$\\frac{60}{65} = \\frac{12}{13}$。\n\n本课我们用已知的比值和一条边求另一条边，再求面积。",
    ),
    watch: t(
      "A ratio is a fraction of a side, not a difference: hypotenuse $130$ with $\\sin A = \\frac{5}{13}$ gives $130 \\times \\frac{5}{13} = 50$, not $130 - 5 = 125$.",
      "比值是边的几分之几，不是差：斜边 $130$、$\\sin A = \\frac{5}{13}$ 时对边是 $130 \\times \\frac{5}{13} = 50$，不是 $130 - 5 = 125$。",
    ),
    hardWatch: t(
      "For the area, use the two legs and keep the half: legs of $33$ and $56$ give $\\frac{1}{2} \\times 33 \\times 56 = 924$.",
      "求面积用两条直角边并保留二分之一：直角边 $33$ 和 $56$ 给出 $\\frac{1}{2} \\times 33 \\times 56 = 924$。",
    ),
    tip: t(
      "Rearranging the definition of sine, the opposite side equals the hypotenuse times $\\sin A$. If the hypotenuse is $20$ and $\\sin A = \\frac{3}{5}$, the opposite side is $12$. Be careful: the given denominator need not be the actual hypotenuse, so multiply rather than reading a number off the fraction.",
      "把正弦的定义变形，对边等于斜边乘 $\\sin A$。斜边为 $20$、$\\sin A = \\frac{3}{5}$ 时，对边是 $12$。注意：分母不一定就是实际的斜边，所以要做乘法，而不是直接从分数上读数。",
    ),
    hardTip: t(
      "For area, you need both legs. Multiply the known adjacent leg by $\\tan A$ to get the opposite leg, then take half of the product. If the adjacent leg is $8$ and $\\tan A = \\frac{3}{4}$, the opposite is $6$ and the area is $24$. Omitting the half is the typical slip.",
      "求面积需要两条直角边。用已知的邻边乘 $\\tan A$ 得到对边，再取乘积的一半。邻边为 $8$、$\\tan A = \\frac{3}{4}$ 时，对边为 $6$，面积为 $24$。漏掉一半是典型的疏漏。",
    ),
  },
  "sat-exam-calculating-trigonometric-ratios-using-the-pythagorean-theorem": {
    intro: t(
      "A tent's guy rope is staked $9$ feet from the pole and ties on $12$ feet up. The rope is $\\sqrt{81 + 144} = 15$ feet, so at the stake $\\cos A = \\frac{9}{15} = \\frac{3}{5}$.\n\nCheck: $(\\frac{3}{5})^2 + (\\frac{4}{5})^2 = \\frac{9 + 16}{25} = 1$.\n\nIn this lesson we find a missing side with the Pythagorean theorem and then a trigonometric ratio.",
      "帐篷的拉绳钉在离杆 $9$ 英尺处，系在杆上 $12$ 英尺高。绳长 $\\sqrt{81 + 144} = 15$ 英尺，所以在钉子处 $\\cos A = \\frac{9}{15} = \\frac{3}{5}$。\n\n检验：$(\\frac{3}{5})^2 + (\\frac{4}{5})^2 = \\frac{9 + 16}{25} = 1$。\n\n本课我们先用勾股定理求缺少的边，再求三角比。",
    ),
    watch: t(
      "Find the hypotenuse before writing a sine or cosine: legs $11$ and $60$ give hypotenuse $61$, so the cosine at the angle beside $60$ is $\\frac{60}{61}$.",
      "写正弦或余弦之前先求斜边：直角边 $11$ 和 $60$ 给出斜边 $61$，所以在 $60$ 旁边的角处余弦是 $\\frac{60}{61}$。",
    ),
    hardWatch: t(
      "From a sine, the missing side is a leg: $\\sin A = \\frac{11}{61}$ gives an adjacent side of $\\sqrt{61^2 - 11^2} = \\sqrt{3600} = 60$, so $\\cos A = \\frac{60}{61}$.",
      "由正弦求出的缺边是直角边：$\\sin A = \\frac{11}{61}$ 时邻边是 $\\sqrt{61^2 - 11^2} = \\sqrt{3600} = 60$，所以 $\\cos A = \\frac{60}{61}$。",
    ),
    tip: t(
      "With both legs given, first find the hypotenuse by the Pythagorean theorem, then form the ratio and simplify. In a right triangle with legs $8$ and $6$, the hypotenuse is $10$. The cosine of the angle next to the leg of $8$ is $\\frac{8}{10} = \\frac{4}{5}$. Note which leg is adjacent.",
      "已知两条直角边时，先用勾股定理求斜边，再写比值并约分。直角边为 $8$ 和 $6$ 的三角形，斜边是 $10$。与边 $8$ 相邻的角，余弦是 $\\frac{8}{10} = \\frac{4}{5}$。注意哪条直角边是邻边。",
    ),
    hardTip: t(
      "From one ratio to another, picture a triangle: reduce the given fraction, use its parts as sides, and find the missing side. If $\\sin A = \\frac{6}{10}$, reduce to $\\frac{3}{5}$; the sides are $3$, $5$ and $4$, so $\\cos A = \\frac{4}{5}$. Do not assume that the sine and cosine share the same numerator.",
      "从一个比值推另一个，可以想象一个三角形：约分给定的分数，用它的数作边，再求缺的边。若 $\\sin A = \\frac{6}{10}$，约分为 $\\frac{3}{5}$；三边为 $3$、$5$、$4$，所以 $\\cos A = \\frac{4}{5}$。不要以为正弦和余弦的分子相同。",
    ),
  },
  "sat-exam-cofunction-relationships-and-identities": {
    intro: t(
      "In a right triangle with acute angles of $5^\\circ$ and $85^\\circ$, the side opposite the $5^\\circ$ angle is adjacent to the $85^\\circ$ angle. So $\\sin 5^\\circ$ and $\\cos 85^\\circ$ are the same side over the same hypotenuse.\n\nCheck: $5 + 85 = 90$.\n\nIn this lesson we use the rule that the sine of an angle equals the cosine of its complement.",
      "在锐角为 $5^\\circ$ 和 $85^\\circ$ 的直角三角形中，$5^\\circ$ 角的对边是 $85^\\circ$ 角的邻边。所以 $\\sin 5^\\circ$ 和 $\\cos 85^\\circ$ 是同一条边比同一条斜边。\n\n检验：$5 + 85 = 90$。\n\n本课我们利用一个角的正弦等于它的余角的余弦。",
    ),
    watch: t(
      "Change both the function and the angle: $\\sin 5^\\circ = \\cos 85^\\circ$, while $\\cos 5^\\circ$ and $\\sin 85^\\circ$ are a different pair.",
      "函数和角都要换：$\\sin 5^\\circ = \\cos 85^\\circ$，而 $\\cos 5^\\circ$ 与 $\\sin 85^\\circ$ 是另一对。",
    ),
    hardWatch: t(
      "Set the angles to add to $90$, not to be equal: $\\sin(4x - 10)^\\circ = \\cos(x)^\\circ$ gives $5x - 10 = 90$, so $x = 20$.",
      "令两角之和为 $90$，而不是相等：$\\sin(4x - 10)^\\circ = \\cos(x)^\\circ$ 给出 $5x - 10 = 90$，所以 $x = 20$。",
    ),
    tip: t(
      "The two acute angles of a right triangle are complementary, and the side opposite one is adjacent to the other. So $\\sin\\theta = \\cos(90^\\circ - \\theta)$. For example, $\\sin 20^\\circ = \\cos 70^\\circ$. The tempting wrong choices keep the same angle, or subtract from $180^\\circ$.",
      "直角三角形的两个锐角互余，一个角的对边是另一个角的邻边。所以 $\\sin\\theta = \\cos(90^\\circ - \\theta)$。例如 $\\sin 20^\\circ = \\cos 70^\\circ$。诱人的错误选项是保持同一个角，或者用 $180^\\circ$ 去减。",
    ),
    hardTip: t(
      "An equation setting a sine equal to a cosine of acute angles means the two angles add to $90^\\circ$. Add the expressions, set them equal to $90$, and solve. For $\\sin(3x + 30)^\\circ = \\cos(x)^\\circ$: $4x + 30 = 90$, so $x = 15$. Setting them equal to each other is the trap.",
      "正弦与余弦相等、角又都是锐角时，两个角的和是 $90^\\circ$。把表达式相加，令和为 $90$，再求解。对 $\\sin(3x + 30)^\\circ = \\cos(x)^\\circ$：$4x + 30 = 90$，所以 $x = 15$。令两个角相等就是陷阱。",
    ),
  },
  "sat-exam-relations-between-trigonometric-ratios-in-similar-right-triangles": {
    intro: t(
      "A $9$, $40$, $41$ triangle and a $90$, $400$, $410$ triangle are similar. The sine of the matching angle is $\\frac{9}{41}$ in the first and $\\frac{90}{410} = \\frac{9}{41}$ in the second.\n\nCheck: both sides of the fraction were multiplied by $10$.\n\nIn this lesson we use the fact that similar right triangles have the same trigonometric ratios.",
      "$9$、$40$、$41$ 的三角形与 $90$、$400$、$410$ 的三角形相似。对应角的正弦在前者是 $\\frac{9}{41}$，在后者是 $\\frac{90}{410} = \\frac{9}{41}$。\n\n检验：分子分母都乘了 $10$。\n\n本课我们利用相似直角三角形的三角比相同。",
    ),
    watch: t(
      "Scaling changes the sides but not the ratio: if the sides grow by $10$, $\\cos = \\frac{40}{41}$ stays $\\frac{40}{41}$, not $\\frac{400}{41}$.",
      "缩放改变边长，不改变比值：边长扩大 $10$ 倍时，$\\cos = \\frac{40}{41}$ 仍是 $\\frac{40}{41}$，不是 $\\frac{400}{41}$。",
    ),
    hardWatch: t(
      "Use the ratio to find a side of the large triangle: $\\tan D = \\frac{9}{40}$ and an opposite side of $90$ give an adjacent side of $90 \\times \\frac{40}{9} = 400$.",
      "用比值求大三角形的边：$\\tan D = \\frac{9}{40}$、对边 $90$ 时，邻边是 $90 \\times \\frac{40}{9} = 400$。",
    ),
    tip: t(
      "A trigonometric ratio depends only on the angle, not on the triangle's size. Scaling all sides multiplies both parts of the fraction by the same number, which cancels. So if $\\cos P = \\frac{3}{5}$ and a similar triangle is $4$ times larger, the matching angle's cosine is still $\\frac{3}{5}$.",
      "三角比只取决于角，与三角形的大小无关。所有边放大时，分数的分子分母乘同一个数，抵消了。所以若 $\\cos P = \\frac{3}{5}$，相似三角形大 $4$ 倍，对应角的余弦仍然是 $\\frac{3}{5}$。",
    ),
    hardTip: t(
      "Move the ratio to the matching angle in the other triangle, then write it using that triangle's sides and solve for the unknown. If $\\tan P = \\frac{3}{4}$, and in the similar triangle the side opposite the matching angle is $9$, then $\\frac{9}{\\text{adjacent}} = \\frac{3}{4}$, so the adjacent side is $12$.",
      "把比值移到另一个三角形的对应角上，用那个三角形的边写出来，再求未知边。若 $\\tan P = \\frac{3}{4}$，相似三角形中对应角的对边是 $9$，则 $\\frac{9}{\\text{adjacent}} = \\frac{3}{4}$（adjacent 为邻边），所以邻边是 $12$。",
    ),
  },
  "sat-exam-problem-solving-using-trigonometric-ratios-in-similar-right-triangles": {
    intro: t(
      "A flagpole casts a shadow $80$ feet long when the sun's angle $A$ has $\\tan A = \\frac{3}{4}$. The pole is opposite $A$ and the shadow is adjacent, so the pole is $80 \\times \\frac{3}{4} = 60$ feet tall.\n\nCheck: $\\frac{60}{80} = \\frac{3}{4}$.\n\nIn this lesson we solve real problems with right triangles whose angles match, using one ratio to find a length.",
      "当太阳角 $A$ 满足 $\\tan A = \\frac{3}{4}$ 时，一根旗杆的影子长 $80$ 英尺。旗杆是 $A$ 的对边，影子是邻边，所以旗杆高 $80 \\times \\frac{3}{4} = 60$ 英尺。\n\n检验：$\\frac{60}{80} = \\frac{3}{4}$。\n\n本课我们解决角相等的直角三角形的实际问题，用一个比值求长度。",
    ),
    watch: t(
      "Know which side is which: the shadow is adjacent to the sun's angle, so a shadow of $80$ with $\\tan A = \\frac{3}{4}$ gives a height of $60$, not $\\frac{320}{3}$.",
      "分清各边：影子是太阳角的邻边，所以影长 $80$、$\\tan A = \\frac{3}{4}$ 时高为 $60$，不是 $\\frac{320}{3}$。",
    ),
    hardWatch: t(
      "Find the side the ratio gives, then the other with the Pythagorean theorem: hypotenuse $100$ with $\\cos D = \\frac{3}{5}$ gives adjacent $60$ and opposite $\\sqrt{10000 - 3600} = 80$.",
      "先求比值给出的边，再用勾股定理求另一条：斜边 $100$、$\\cos D = \\frac{3}{5}$ 时邻边 $60$，对边 $\\sqrt{10000 - 3600} = 80$。",
    ),
    tip: t(
      "In a pole and shadow problem, the pole is opposite the angle of the sun, and the shadow is adjacent. So height equals shadow times the tangent. A shadow of $16$ meters with $\\tan A = \\frac{3}{4}$ gives a height of $12$ meters. Multiplying by the reciprocal is the error to avoid.",
      "杆与影子的问题中，杆是太阳仰角的对边，影子是邻边。所以高等于影长乘正切。影长 $16$ 米、$\\tan A = \\frac{3}{4}$ 时，高是 $12$ 米。要避免乘了倒数。",
    ),
    hardTip: t(
      "Equal angles make two right triangles similar, so a ratio from one holds in the other. Use it with the known side to find a second side, then the Pythagorean theorem for the third. If $\\cos A = \\frac{4}{5}$ and the hypotenuse of the other is $15$, the adjacent side is $12$ and the opposite side is $9$.",
      "角相等使两个直角三角形相似，所以一个三角形的比值在另一个中也成立。用它和已知边求第二条边，再用勾股定理求第三条。若 $\\cos A = \\frac{4}{5}$，另一个三角形的斜边是 $15$，邻边就是 $12$，对边是 $9$。",
    ),
  },
  "sat-exam-trigonometric-ratios-of-large-special-angles": {
    intro: t(
      "A Ferris wheel seat starts at the right side of the wheel and turns $150^\\circ$ counterclockwise. It is now in the second quadrant, $30^\\circ$ short of the left side, so its height is $\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$ of the radius above the center.\n\nCheck: its horizontal position is $\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$, and $\\frac{1}{4} + \\frac{3}{4} = 1$.\n\nIn this lesson we find sine and cosine of large angles from a reference angle and the quadrant's sign.",
      "摩天轮的座位从轮子右侧出发，逆时针转过 $150^\\circ$。它现在在第二象限，离左侧还差 $30^\\circ$，所以它在圆心上方的高度是半径的 $\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$。\n\n检验：它的水平位置是 $\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$，而 $\\frac{1}{4} + \\frac{3}{4} = 1$。\n\n本课我们由参考角和象限的符号求大角的正弦和余弦。",
    ),
    watch: t(
      "The sign comes from the quadrant: $\\cos 1215^\\circ = \\cos 135^\\circ = -\\frac{\\sqrt{2}}{2}$, and $\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$ gives only its size.",
      "符号由象限决定：$\\cos 1215^\\circ = \\cos 135^\\circ = -\\frac{\\sqrt{2}}{2}$，$\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$ 只给出它的大小。",
    ),
    hardWatch: t(
      "Remove full turns first, then find the reference angle: $\\sin 1230^\\circ = \\sin(1230 - 1080)^\\circ = \\sin 150^\\circ = \\frac{1}{2}$.",
      "先去掉整圈，再求参考角：$\\sin 1230^\\circ = \\sin(1230 - 1080)^\\circ = \\sin 150^\\circ = \\frac{1}{2}$。",
    ),
    tip: t(
      "For an angle past $90^\\circ$, find its reference angle, the acute angle to the $x$-axis, and its quadrant. Sine is the $y$-coordinate on the unit circle, so it is positive in the second quadrant. Thus $\\sin 135^\\circ = \\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$. The sign comes from the quadrant, the size from the reference angle.",
      "角大于 $90^\\circ$ 时，先找参考角（与 $x$ 轴所成的锐角）和所在象限。正弦是单位圆上的 $y$ 坐标，在第二象限为正。因此 $\\sin 135^\\circ = \\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$。符号由象限决定，大小由参考角决定。",
    ),
    hardTip: t(
      "Cosine is the $x$-coordinate on the unit circle, so it is negative in the second quadrant. Use the same reference angle, then attach the sign: $\\cos 135^\\circ = -\\cos 45^\\circ = -\\frac{\\sqrt{2}}{2}$. A common error is dropping this negative, or using the sine's value for the reference angle.",
      "余弦是单位圆上的 $x$ 坐标，所以在第二象限为负。用同样的参考角，再加上符号：$\\cos 135^\\circ = -\\cos 45^\\circ = -\\frac{\\sqrt{2}}{2}$。常见错误是漏掉负号，或者用了参考角的正弦值。",
    ),
  },
};
