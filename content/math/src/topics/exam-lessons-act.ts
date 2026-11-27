import { t } from "@ga/content";

import type { ExamLesson } from "../exam.ts";

/** actExamLessons are the lessons of the ACT exam topics, by topic id. */
export const actExamLessons: Readonly<Record<string, ExamLesson>> = {
  "act-exam-expanding-powers-of-binomials": {
    intro: t(
      "To square $x + 5$, use $(p + q)^2 = p^2 + 2pq + q^2$: $(x + 5)^2 = x^2 + 10x + 25$.\n\nCheck: at $x = 1$, $6^2 = 36$ and $1 + 10 + 25 = 36$.\n\nIn this lesson we square binomials, including ones with coefficients and two variables.",
      "求 $x + 5$ 的平方，用 $(p + q)^2 = p^2 + 2pq + q^2$：$(x + 5)^2 = x^2 + 10x + 25$。\n\n检验：$x = 1$ 时 $6^2 = 36$，$1 + 10 + 25 = 36$。\n\n本课我们求二项式的平方，包括带系数和含两个字母的情形。",
    ),
    watch: t(
      "The square of a sum is not the sum of the squares: $(x + 5)^2$ has the middle term $10x$, twice the product, and the last term is $25$, not $10$.",
      "和的平方不等于平方的和：$(x + 5)^2$ 有中间项 $10x$，是乘积的两倍；末项是 $25$，不是 $10$。",
    ),
    hardWatch: t(
      "Square the coefficients too, and keep the sign of the middle term: $(3x - 2y)^2 = 9x^2 - 12xy + 4y^2$.",
      "系数也要平方，中间项的符号要保留：$(3x - 2y)^2 = 9x^2 - 12xy + 4y^2$。",
    ),
    tip: t(
      "A squared binomial follows $(a + b)^2 = a^2 + 2ab + b^2$. Square the first term, double the product of the two terms, then square the last term. So $(n - 3)^2 = n^2 - 6n + 9$. Answers that lack the middle term, like $n^2 + 9$, are the trap, because the exponent does not distribute.",
      "二项式的平方遵循 $(a + b)^2 = a^2 + 2ab + b^2$。先把第一项平方，再取两项乘积的两倍，最后把末项平方。所以 $(n - 3)^2 = n^2 - 6n + 9$。缺少中间项的答案，如 $n^2 + 9$，就是陷阱，因为指数不能分配到和的每一项。",
    ),
    hardTip: t(
      "With coefficients and two variables, treat each whole term as one unit: the square of the coefficient and of the variable both appear. For $(2p - 5q)^2$: $4p^2 - 20pq + 25q^2$. The added difficulty is in the arithmetic, so square the coefficients as well, and carry the negative sign into the middle term.",
      "有系数和两个变量时，把每一项当作一个整体：系数和变量都要平方。对 $(2p - 5q)^2$：$4p^2 - 20pq + 25q^2$。多出来的难度在于运算，所以系数也要平方，并把负号带进中间项。",
    ),
  },
  "act-exam-rewriting-expressions-using-relations": {
    intro: t(
      "If $y = x + 3$, then $4y - 5 = 4(x + 3) - 5 = 4x + 12 - 5 = 4x + 7$.\n\nCheck: at $x = 0$, $y = 3$ and $4(3) - 5 = 7$, the value of $4x + 7$.\n\nIn this lesson we substitute one expression for a variable and simplify.",
      "若 $y = x + 3$，则 $4y - 5 = 4(x + 3) - 5 = 4x + 12 - 5 = 4x + 7$。\n\n检验：$x = 0$ 时 $y = 3$，$4(3) - 5 = 7$，正是 $4x + 7$ 的值。\n\n本课我们用一个式子代替一个字母，再化简。",
    ),
    watch: t(
      "Put the substituted expression in parentheses and distribute to every term: $4(x + 3)$ is $4x + 12$, not $4x + 3$.",
      "代入的式子要加括号，并分配到每一项：$4(x + 3)$ 是 $4x + 12$，不是 $4x + 3$。",
    ),
    hardWatch: t(
      "Chain the relations one at a time: if $a = 2b$ and $b = 3c$, then $a = 6c$ and $a + b = 9c$; $6c$ alone is only $a$.",
      "逐个代入关系式：若 $a = 2b$，$b = 3c$，则 $a = 6c$，$a + b = 9c$；$6c$ 只是 $a$。",
    ),
    tip: t(
      "Substitution means replacing the variable with its whole equal expression, in parentheses. Then distribute and combine constants. If $m = n + 3$, then $5m - 1 = 5(n + 3) - 1 = 5n + 14$. The usual slip is multiplying only the first term inside the parentheses.",
      "代入就是用相等的整个表达式替换变量，并加上括号。然后展开并合并常数。若 $m = n + 3$，则 $5m - 1 = 5(n + 3) - 1 = 5n + 14$。常见的疏漏是只乘了括号里的第一项。",
    ),
    hardTip: t(
      "With a chain of two relations, express everything in the final variable before combining. If $p = 3q$ and $q = 2r$, then $p = 6r$, and $p + q = 6r + 2r = 8r$. Stopping after one substitution leaves two different variables, so like terms still cannot be collected.",
      "有两个连环关系时，要先把一切都化成最终的变量，再合并。若 $p = 3q$，$q = 2r$，则 $p = 6r$，而 $p + q = 6r + 2r = 8r$。只代入一次会留下两个不同的变量，同类项仍然无法合并。",
    ),
  },
  "act-exam-working-backward-to-find-an-unknown": {
    intro: t(
      "A number times $4$, plus $7$, is $43$. Undo the steps in reverse: $43 - 7 = 36$, then $36 \\div 4 = 9$.\n\nCheck: $9 \\times 4 + 7 = 43$.\n\nIn this lesson we find an unknown by undoing a chain of operations from the last one back.",
      "一个数乘 $4$ 再加 $7$ 得 $43$。按相反顺序撤销：$43 - 7 = 36$，再 $36 \\div 4 = 9$。\n\n检验：$9 \\times 4 + 7 = 43$。\n\n本课我们从最后一步往回撤销一串运算，求出未知数。",
    ),
    watch: t(
      "Undo the last step first: subtract the $7$ before dividing by $4$, or the $7$ gets divided too.",
      "先撤销最后一步：先减 $7$ 再除以 $4$，否则 $7$ 也被除了。",
    ),
    hardWatch: t(
      "With three steps, undo all three in reverse order; stopping early leaves an answer that is still shifted by the first step.",
      "有三步时，要按相反顺序撤销全部三步；提前停下得到的答案还带着第一步的偏移。",
    ),
    tip: t(
      "To undo a chain of operations, start from the result and reverse each step, in reverse order. For a number tripled and then increased by $5$ to give $26$: subtract $5$ to get $21$, then divide by $3$ to get $7$. Dividing first breaks the chain and gives a wrong number.",
      "要还原一连串运算，从结果出发，按相反的顺序做相反的运算。一个数乘 $3$ 再加 $5$ 得 $26$：先减 $5$ 得 $21$，再除以 $3$ 得 $7$。先做除法就打乱了顺序，结果会出错。",
    ),
    hardTip: t(
      "With three stages, the same reversal applies; just keep a careful list. A number increased by $4$, doubled, and then reduced by $6$ gives $20$: add $6$ for $26$, halve for $13$, subtract $4$ for $9$. Check by running the original steps forward. Each operation must be inverted, including the last.",
      "有三步时，同样要倒着做，只需仔细列出每一步。一个数加 $4$，乘 $2$，再减 $6$ 得 $20$：加 $6$ 得 $26$，减半得 $13$，减 $4$ 得 $9$。再按原步骤正向验算。每个运算都要取逆，包括最后一步。",
    ),
  },
  "act-exam-evaluating-expressions-after-solving": {
    intro: t(
      "If $3x + 2 = 17$, then $3x = 15$ and $x = 5$, so $4x + 1 = 4(5) + 1 = 21$.\n\nCheck: $3(5) + 2 = 17$, so $x = 5$ fits.\n\nIn this lesson we solve an equation and then evaluate another expression, or spot a shortcut.",
      "若 $3x + 2 = 17$，则 $3x = 15$，$x = 5$，所以 $4x + 1 = 4(5) + 1 = 21$。\n\n检验：$3(5) + 2 = 17$，$x = 5$ 满足方程。\n\n本课我们先解方程再求另一个式子的值，或者找出捷径。",
    ),
    watch: t(
      "The question asks for the expression, not for $x$: after finding $x = 5$, finish by computing $4x + 1$.",
      "题目问的是式子的值，不是 $x$：求出 $x = 5$ 后，还要算 $4x + 1$。",
    ),
    hardWatch: t(
      "Look for a multiple first: $6x + 4 = 22$ is $2(3x + 2) = 22$, so $3x + 2 = 11$ without solving for $x$.",
      "先找倍数：$6x + 4 = 22$ 就是 $2(3x + 2) = 22$，所以不必求 $x$ 就得 $3x + 2 = 11$。",
    ),
    tip: t(
      "These questions ask for a new expression, not the variable. Solve for $x$ in the usual two steps, then substitute into what is asked. If $3x + 2 = 14$, then $x = 4$, so $5x - 1 = 19$. The trap is stopping at $x$, since that value also appears among the options.",
      "这类题问的是一个新的表达式，而不是变量本身。按通常的两步解出 $x$，再代入所求的式子。若 $3x + 2 = 14$，则 $x = 4$，所以 $5x - 1 = 19$。陷阱是停在 $x$ 上，因为这个值也出现在选项中。",
    ),
    hardTip: t(
      "Compare the target with the given equation before solving: if the left side is a multiple of the target, divide both sides by that factor. From $6x + 9 = 33$, dividing by $3$ gives $2x + 3 = 11$ at once. This shortcut skips fractions and avoids finding $x$ altogether.",
      "求解之前先比较目标式与已知方程：如果左边是目标式的倍数，两边同除以这个倍数。由 $6x + 9 = 33$，除以 $3$ 立刻得到 $2x + 3 = 11$。这个捷径避开了分数，完全不必求 $x$。",
    ),
  },
  "act-exam-applying-linear-formulas": {
    intro: t(
      "With $F = \\frac{9}{5}C + 32$ and $C = 25$: $\\frac{9}{5}(25) = 45$, and $45 + 32 = 77$.\n\nCheck: $77 - 32 = 45$, and $\\frac{5}{9}(45) = 25$.\n\nIn this lesson we substitute into a formula and solve a formula for one of its variables.",
      "$F = \\frac{9}{5}C + 32$，$C = 25$ 时：$\\frac{9}{5}(25) = 45$，$45 + 32 = 77$。\n\n检验：$77 - 32 = 45$，$\\frac{5}{9}(45) = 25$。\n\n本课我们把数代入公式，并从公式中解出某个字母。",
    ),
    watch: t(
      "Follow the order of operations: multiply by $\\frac{9}{5}$ first, then add $32$.",
      "按运算顺序：先乘 $\\frac{9}{5}$，再加 $32$。",
    ),
    hardWatch: t(
      "From $P = 2l + 2w$ with $P = 40$ and $l = 12$: $2w = 40 - 24 = 16$, so $w = 8$; $16$ is still $2w$.",
      "由 $P = 2l + 2w$，$P = 40$，$l = 12$：$2w = 40 - 24 = 16$，所以 $w = 8$；$16$ 还是 $2w$。",
    ),
    tip: t(
      "When a formula gives the output directly, substitute the input value and follow the order of operations: multiply first, then add. With $y = \\frac{3}{2}x + 7$ and $x = 10$, we get $15 + 7 = 22$. Simplify the fraction times the number before doing the addition.",
      "公式直接给出输出时，把输入值代入，按运算顺序计算：先乘后加。对 $y = \\frac{3}{2}x + 7$，$x = 10$，得 $15 + 7 = 22$。先算分数与数的乘积，再做加法。",
    ),
    hardTip: t(
      "When the unknown is not alone in the formula, substitute all known values and solve the resulting equation. If $T = 3a + 4b$, with $T = 40$ and $a = 8$: $4b = 40 - 24 = 16$, so $b = 4$. A common slip is stopping at $16$, which still has the coefficient to divide out.",
      "未知量不是单独一边时，把所有已知值代入，再解得到的方程。若 $T = 3a + 4b$，$T = 40$，$a = 8$：$4b = 40 - 24 = 16$，所以 $b = 4$。常见的疏漏是停在 $16$，其实还要除以系数。",
    ),
  },
  "act-exam-solving-linear-inequalities": {
    intro: t(
      "Solve $3x + 4 > 19$: subtract $4$ to get $3x > 15$, then divide by $3$ to get $x > 5$.\n\nCheck: $x = 6$ gives $22 > 19$, and $x = 5$ gives $19$, which is not greater.\n\nIn this lesson we solve linear inequalities, including ones where the sign flips.",
      "解 $3x + 4 > 19$：减 $4$ 得 $3x > 15$，再除以 $3$ 得 $x > 5$。\n\n检验：$x = 6$ 时 $22 > 19$；$x = 5$ 时为 $19$，不大于 $19$。\n\n本课我们解一次不等式，包括不等号要反向的情形。",
    ),
    watch: t(
      "Dividing by a positive number keeps the sign, and a strict $>$ leaves out the boundary itself.",
      "除以正数时不等号方向不变；严格的 $>$ 不包括边界本身。",
    ),
    hardWatch: t(
      "Dividing by a negative number flips the sign: $10 - 2x \\le 4$ gives $-2x \\le -6$ and then $x \\ge 3$.",
      "除以负数时不等号要反向：$10 - 2x \\le 4$ 得 $-2x \\le -6$，再得 $x \\ge 3$。",
    ),
    tip: t(
      "Solve an inequality like an equation: undo the constant, then divide by the coefficient. Dividing by a positive number keeps the direction. For $3x - 5 > 10$: $3x > 15$, so $x > 5$. Check that the answer keeps the original symbol, and do not flip it just because a number is negative.",
      "解不等式和解方程一样：先消去常数，再除以系数。除以正数时方向不变。对 $3x - 5 > 10$：$3x > 15$，所以 $x > 5$。检查答案是否保持原来的符号，不要因为某个数是负数就反转。",
    ),
    hardTip: t(
      "When the coefficient of the variable is negative, dividing by it reverses the inequality sign. For $10 - 2x \\le 16$: $-2x \\le 6$, so $x \\ge -3$. An option with the original direction is the standard trap. Only multiplying or dividing by a negative flips the sign, not subtracting.",
      "变量系数为负时，除以它要反转不等号。对 $10 - 2x \\le 16$：$-2x \\le 6$，所以 $x \\ge -3$。保持原方向的选项就是标准陷阱。只有乘或除以负数才要反转，减法不用。",
    ),
  },
  "act-exam-identifying-consequences-of-inequalities": {
    intro: t(
      "If $x - 4 > 6$, adding $4$ to both sides gives $x > 10$, which must be true.\n\nCheck: $x = 11$ gives $7 > 6$, and $x = 10$ gives exactly $6$, which is not greater.\n\nIn this lesson we decide which statements must follow from an inequality.",
      "若 $x - 4 > 6$，两边加 $4$ 得 $x > 10$，这一定成立。\n\n检验：$x = 11$ 时 $7 > 6$；$x = 10$ 时恰为 $6$，不大于 $6$。\n\n本课我们判断哪些说法一定可以由一个不等式推出。",
    ),
    watch: t(
      '"Must be true" means true for every solution: $x > 11$ fails for $x = 10.5$, so it does not follow from $x > 10$.',
      '"一定正确"指对每个解都成立：$x = 10.5$ 不满足 $x > 11$，所以它不能由 $x > 10$ 推出。',
    ),
    hardWatch: t(
      "Multiplying both sides by a negative number reverses the inequality, and two negative numbers have a positive product and a negative sum.",
      "两边乘负数时不等号反向；两个负数之积为正，之和为负。",
    ),
    tip: t(
      "What must be true is what you can derive by the same operation on both sides. Adding or subtracting any number keeps the direction. If $n + 3 < 9$, then $n < 6$. Statements such as $n > 6$ or $n = 6$ can fail, so test any option with a value that fits the original.",
      "必然成立的，就是两边做相同运算能推出的结论。加减任何数都不改变方向。若 $n + 3 < 9$，则 $n < 6$。像 $n > 6$ 或 $n = 6$ 这样的说法可能不成立，可用一个满足原式的值来检验选项。",
    ),
    hardTip: t(
      "Multiplying an inequality by a negative number reverses it. If $a < b < 0$ and $c$ is negative, then $ca > cb$. Also, two negatives multiply to a positive and add to a negative. Test with numbers: $a = -3$, $b = -1$ and $c = -2$ give $6 > 2$. Options that keep the direction fail.",
      "不等式乘负数要反向。若 $a < b < 0$ 且 $c$ 为负，则 $ca > cb$。另外，两个负数的积为正，和为负。用数字检验：$a = -3$，$b = -1$，$c = -2$，得 $6 > 2$。保持原方向的选项不成立。",
    ),
  },
  "act-exam-solving-three-variable-systems": {
    intro: t(
      "If $x + y = 7$, $y + z = 9$ and $x + z = 8$, adding all three gives $2(x + y + z) = 24$, so $x + y + z = 12$.\n\nCheck: then $z = 12 - 7 = 5$, $x = 3$ and $y = 4$, and all three equations hold.\n\nIn this lesson we solve systems in three variables by adding or subtracting whole equations.",
      "若 $x + y = 7$，$y + z = 9$，$x + z = 8$，三式相加得 $2(x + y + z) = 24$，所以 $x + y + z = 12$。\n\n检验：于是 $z = 12 - 7 = 5$，$x = 3$，$y = 4$，三个方程都成立。\n\n本课我们通过整式相加或相减，解三元方程组。",
    ),
    watch: t(
      "When each variable appears twice in the sum, divide by $2$; $24$ is twice the answer.",
      "每个未知数在和中出现两次时，要除以 $2$；$24$ 是答案的两倍。",
    ),
    hardWatch: t(
      "Subtracting an equation from one that differs in a single coefficient isolates that variable; find the others first, then the one asked for.",
      "用只有一个系数不同的方程相减，可以分离出那个未知数；先求出其他未知数，再求所问的那个。",
    ),
    tip: t(
      "When each equation adds two of the three variables, add all the equations: each variable appears twice, so the sum is $2(x + y + z)$. Then halve. If the pair sums are $3$, $5$ and $6$, they total $14$, so $x + y + z = 7$. Forgetting to halve gives the most tempting wrong answer.",
      "每个方程都是三个变量中两个的和时，把所有方程相加：每个变量出现两次，所以和是 $2(x + y + z)$。然后减半。若两两之和为 $3$、$5$、$6$，总和为 $14$，所以 $x + y + z = 7$。忘了减半是最诱人的错误答案。",
    ),
    hardTip: t(
      "Subtract a simple equation from the others to isolate a variable. If $a + b + c = 10$ and $2a + b + c = 13$, subtracting gives $a = 3$. Do the same with the third equation for a second variable, then substitute both into the first to obtain the last. Subtract in a consistent order to keep signs right.",
      "用其他方程减去一个简单的方程，孤立出变量。若 $a + b + c = 10$，$2a + b + c = 13$，相减得 $a = 3$。对第三个方程同样处理，得到第二个变量，再把两者代入第一个方程求最后一个。减的顺序要一致，才不会弄错符号。",
    ),
  },
  "act-exam-expanding-binomial-powers": {
    intro: t(
      "The coefficients of a cube are $1, 3, 3, 1$, so $(x + 2)^3 = x^3 + 3(2)x^2 + 3(2)^2x + 2^3 = x^3 + 6x^2 + 12x + 8$.\n\nCheck: at $x = 1$, $3^3 = 27$ and $1 + 6 + 12 + 8 = 27$.\n\nIn this lesson we find a single coefficient of a binomial power with binomial coefficients.",
      "三次方的系数为 $1, 3, 3, 1$，所以 $(x + 2)^3 = x^3 + 3(2)x^2 + 3(2)^2x + 2^3 = x^3 + 6x^2 + 12x + 8$。\n\n检验：$x = 1$ 时 $3^3 = 27$，$1 + 6 + 12 + 8 = 27$。\n\n本课我们用二项式系数求二项式幂中某一项的系数。",
    ),
    watch: t(
      "Each term is a binomial coefficient times powers of both parts: the $x$ term of $(x + 2)^3$ is $3(2)^2x$, and the power of $2$ goes up as the power of $x$ goes down.",
      "每一项都是二项式系数乘两部分的幂：$(x + 2)^3$ 的 $x$ 项是 $3(2)^2x$，$x$ 的次数降低时 $2$ 的次数升高。",
    ),
    hardWatch: t(
      "For a fourth power the coefficients are $1, 4, 6, 4, 1$; the $x^2$ term uses $6$, and a factor outside the brackets multiplies every term.",
      "四次方的系数为 $1, 4, 6, 4, 1$；$x^2$ 项用 $6$；括号外的因数要乘到每一项上。",
    ),
    tip: t(
      "For a cubed binomial, $(x + a)^3 = x^3 + 3ax^2 + 3a^2x + a^3$. Identify the term with the requested power, then compute the coefficient. In $(x + 2)^3$, the $x$ term has coefficient $3(2)^2 = 12$. The usual error is using $a$ instead of $a^2$ in this term, or mixing it with the $x^2$ term.",
      "三次方的二项式：$(x + a)^3 = x^3 + 3ax^2 + 3a^2x + a^3$。找到所求次数的项，再计算系数。在 $(x + 2)^3$ 中，$x$ 项的系数是 $3(2)^2 = 12$。常见错误是这一项用了 $a$ 而不是 $a^2$，或者与 $x^2$ 项弄混。",
    ),
    hardTip: t(
      "For the fourth power, the coefficients are $1, 4, 6, 4, 1$ from Pascal's triangle. The $x^2$ term of $(x + a)^4$ is $6a^2x^2$; a factor outside multiplies it. For $3(x + 2)^4$: $3 \\cdot 6 \\cdot 4 = 72$. The binomial coefficient, the power of $a$, and the outside factor must all appear.",
      "四次方的系数来自杨辉三角：$1, 4, 6, 4, 1$。$(x + a)^4$ 的 $x^2$ 项是 $6a^2x^2$；外面的因数还要再乘上去。对 $3(x + 2)^4$：$3 \\cdot 6 \\cdot 4 = 72$。二项式系数、$a$ 的幂和外面的因数，三者缺一不可。",
    ),
  },
  "act-exam-solving-higher-degree-equations": {
    intro: t(
      "$x(x - 3)(x + 2) = 0$ when a factor is $0$: $x = 0$, $x = 3$ or $x = -2$.\n\nCheck: at $x = -2$ the factor $x + 2$ is $0$, so the product is $0$.\n\nIn this lesson we solve factored and factorable polynomial equations and count their solutions.",
      "$x(x - 3)(x + 2) = 0$ 时某个因式为 $0$：$x = 0$、$x = 3$ 或 $x = -2$。\n\n检验：$x = -2$ 时因式 $x + 2$ 为 $0$，所以积为 $0$。\n\n本课我们解已分解或可分解的多项式方程，并数出解的个数。",
    ),
    watch: t(
      "A factor $x + 2$ gives the solution $-2$, not $2$; and the lone factor $x$ gives the solution $0$.",
      "因式 $x + 2$ 给出解 $-2$，不是 $2$；单独的因式 $x$ 给出解 $0$。",
    ),
    hardWatch: t(
      "Group to factor a cubic: $x^3 + 2x^2 - 9x - 18 = x^2(x + 2) - 9(x + 2) = (x + 2)(x - 3)(x + 3)$. Count repeated solutions once.",
      "用分组分解三次式：$x^3 + 2x^2 - 9x - 18 = x^2(x + 2) - 9(x + 2) = (x + 2)(x - 3)(x + 3)$。重复的解只算一次。",
    ),
    tip: t(
      "A product equals zero when any factor is zero, so set each factor equal to zero. Then read the question: it may want the largest root. For $x(x + 3)(x - 5) = 0$, the roots are $0$, $-3$ and $5$. The lone factor of $x$ counts too, and watch the sign in each parenthesis.",
      "乘积为零时，至少有一个因式为零，所以令每个因式等于零。再看题目要什么：可能是最大的根。对 $x(x + 3)(x - 5) = 0$，根是 $0$、$-3$ 和 $5$。单独的因式 $x$ 也要算，并留意每个括号里的符号。",
    ),
    hardTip: t(
      "A cubic with four terms can be factored by grouping: pull a common factor from the first two terms and from the last two. So $x^3 + 3x^2 - 4x - 12 = x^2(x + 3) - 4(x + 3) = (x + 3)(x - 2)(x + 2)$. Then factor the difference of squares too, and count different roots only.",
      "四项的三次式可以分组分解：从前两项和后两项分别提公因式。所以 $x^3 + 3x^2 - 4x - 12 = x^2(x + 3) - 4(x + 3) = (x + 3)(x - 2)(x + 2)$。接着把平方差也分解，只统计不同的根。",
    ),
  },
  "act-exam-identifying-characteristics-of-rational-expressions": {
    intro: t(
      "$\\frac{5}{x - 4}$ is not defined where its denominator is $0$: $x - 4 = 0$, so $x = 4$.\n\nCheck: at $x = 4$ the denominator is $4 - 4 = 0$.\n\nIn this lesson we find where rational expressions are not defined.",
      "$\\frac{5}{x - 4}$ 在分母为 $0$ 处没有定义：$x - 4 = 0$，所以 $x = 4$。\n\n检验：$x = 4$ 时分母为 $4 - 4 = 0$。\n\n本课我们找出有理式没有定义的地方。",
    ),
    watch: t(
      "Only the denominator decides where an expression is not defined; $x - 4 = 0$ gives $4$, not $-4$.",
      "只有分母决定式子在哪里没有定义；$x - 4 = 0$ 得 $4$，不是 $-4$。",
    ),
    hardWatch: t(
      "Set every factor of the denominator to zero: $\\frac{x + 1}{(x - 2)(x + 5)}$ is not defined at $2$ and $-5$. At $-1$ its value is $0$, which is defined.",
      "让分母的每个因式为零：$\\frac{x + 1}{(x - 2)(x + 5)}$ 在 $2$ 和 $-5$ 处没有定义。在 $-1$ 处值为 $0$，是有定义的。",
    ),
    tip: t(
      "A fraction is undefined exactly where its denominator is zero. Set the denominator equal to zero and solve; the numerator plays no part. For $\\frac{5}{x + 9}$, the excluded value is $x = -9$. Mind the sign: giving $9$ instead is the wrong option to avoid.",
      "分式恰好在分母为零时无定义。令分母等于零并求解；分子不起作用。对 $\\frac{5}{x + 9}$，要排除的值是 $x = -9$。注意符号：答成 $9$ 就落入了错误选项。",
    ),
    hardTip: t(
      "Take each factor of the original denominator before any cancelling, since cancelling cannot create a value where the expression exists. In $\\frac{x - 3}{(x - 3)(x + 1)}$, both $x = 3$ and $x = -1$ are excluded. The trap is cancelling the shared factor and listing only one value.",
      "要看约分之前分母的每个因式，因为约分不能让原本无定义的值变得有定义。在 $\\frac{x - 3}{(x - 3)(x + 1)}$ 中，$x = 3$ 和 $x = -1$ 都要排除。陷阱是约掉公因式后只列出一个值。",
    ),
  },
  "act-exam-solving-proportions": {
    intro: t(
      "Solve $\\frac{3}{4} = \\frac{x}{20}$: the denominator $4$ was multiplied by $5$, so $x = 3 \\times 5 = 15$.\n\nCheck: cross-multiplying, $3(20) = 60$ and $4(15) = 60$.\n\nIn this lesson we solve proportions by scaling or cross-multiplying.",
      "解 $\\frac{3}{4} = \\frac{x}{20}$：分母 $4$ 乘了 $5$，所以 $x = 3 \\times 5 = 15$。\n\n检验：交叉相乘，$3(20) = 60$，$4(15) = 60$。\n\n本课我们通过放大或交叉相乘解比例。",
    ),
    watch: t(
      "Equal fractions scale top and bottom by the same factor; adding the same number to both does not keep them equal.",
      "相等的分数是分子分母乘同一个数；分子分母加同一个数不能保持相等。",
    ),
    hardWatch: t(
      "Simplify first, then undo in order: $\\frac{x + 2}{5} = \\frac{12}{4} = 3$ gives $x + 2 = 15$ and $x = 13$.",
      "先化简，再依次撤销：$\\frac{x + 2}{5} = \\frac{12}{4} = 3$，得 $x + 2 = 15$，$x = 13$。",
    ),
    tip: t(
      "In a proportion, compare the two denominators to find the multiplier, and apply it to the numerator, or cross-multiply. For $\\frac{3}{5} = \\frac{x}{20}$, the denominator is multiplied by $4$, so $x = 12$. Adding the difference of $15$ to the numerator does not preserve the ratio.",
      "比例式中，比较两个分母得出倍数，再把它用到分子上，或者交叉相乘。对 $\\frac{3}{5} = \\frac{x}{20}$，分母乘了 $4$，所以 $x = 12$。给分子加上差值 $15$ 并不能保持比值。",
    ),
    hardTip: t(
      "When the numerator is an expression, first simplify the known fraction, then multiply by the denominator to free the expression, and solve. For $\\frac{x - 2}{3} = \\frac{10}{2}$: the right side is $5$, so $x - 2 = 15$ and $x = 17$. Do not stop at the value of the whole expression.",
      "分子是表达式时，先化简已知的分数，再乘分母把表达式解放出来，然后求解。对 $\\frac{x - 2}{3} = \\frac{10}{2}$：右边是 $5$，所以 $x - 2 = 15$，$x = 17$。不要停在整个表达式的值上。",
    ),
  },
  "act-exam-isolating-variables-from-powers": {
    intro: t(
      "Solve $2x^3 = 54$: divide by $2$ to get $x^3 = 27$, then take the cube root: $x = 3$.\n\nCheck: $2(3)^3 = 2(27) = 54$.\n\nIn this lesson we isolate a power and undo it with a root.",
      "解 $2x^3 = 54$：除以 $2$ 得 $x^3 = 27$，再开立方：$x = 3$。\n\n检验：$2(3)^3 = 2(27) = 54$。\n\n本课我们先分离出幂，再用开方撤销它。",
    ),
    watch: t(
      "A cube is undone by a cube root, not by dividing by $3$; and $27$ is still $x^3$.",
      "立方要用开立方撤销，而不是除以 $3$；$27$ 还是 $x^3$。",
    ),
    hardWatch: t(
      "An even power has two real roots: $3x^2 - 5 = 43$ gives $x^2 = 16$, so $x = 4$ or $x = -4$.",
      "偶次幂有两个实数根：$3x^2 - 5 = 43$ 得 $x^2 = 16$，所以 $x = 4$ 或 $x = -4$。",
    ),
    tip: t(
      "Peel away the coefficient first, then undo the power. For $3x^3 = 24$: divide by $3$ for $x^3 = 8$, and take the cube root to get $x = 2$. A cube root keeps the sign and gives just one real answer. Dividing by $3$ again instead of taking a root is the error.",
      "先去掉系数，再消去幂。对 $3x^3 = 24$：除以 $3$ 得 $x^3 = 8$，开立方得 $x = 2$。立方根保留符号，只有一个实数解。再除以 $3$ 而不是开方是错误的。",
    ),
    hardTip: t(
      "A squared variable can have two real solutions. Move the constant, divide by the coefficient, and write both roots. For $3x^2 - 7 = 41$: $3x^2 = 48$, $x^2 = 16$ and $x = \\pm 4$. Listing only the positive root is the trap; the right side must be nonnegative for any real solution to exist.",
      "平方的变量可能有两个实数解。移常数，除以系数，写出两个根。对 $3x^2 - 7 = 41$：$3x^2 = 48$，$x^2 = 16$，$x = \\pm 4$。只写正根就是陷阱；右边必须非负才有实数解。",
    ),
  },
  "act-exam-identifying-characteristics-of-radical-expressions": {
    intro: t(
      "$\\sqrt{x - 7}$ is real when $x - 7 \\ge 0$, that is $x \\ge 7$. The least value is $7$.\n\nCheck: at $x = 7$, $\\sqrt{0} = 0$; at $x = 6$ the radicand is $-1$.\n\nIn this lesson we find the values that keep a square root real.",
      "$\\sqrt{x - 7}$ 在 $x - 7 \\ge 0$ 即 $x \\ge 7$ 时为实数。最小值是 $7$。\n\n检验：$x = 7$ 时 $\\sqrt{0} = 0$；$x = 6$ 时根号内为 $-1$。\n\n本课我们找出使平方根为实数的取值。",
    ),
    watch: t(
      "The radicand may be $0$, since $\\sqrt{0} = 0$; the boundary value itself is allowed.",
      "根号内可以为 $0$，因为 $\\sqrt{0} = 0$；边界值本身是允许的。",
    ),
    hardWatch: t(
      "When $x$ has a negative coefficient the bound is an upper one: $12 - 3x \\ge 0$ gives $x \\le 4$, so $4$ is the greatest value.",
      "$x$ 的系数为负时得到的是上界：$12 - 3x \\ge 0$ 得 $x \\le 4$，所以 $4$ 是最大值。",
    ),
    tip: t(
      "A square root is real only when the quantity under it is at least $0$. Write that inequality and solve. For $\\sqrt{x - 6}$: $x \\ge 6$, so the least value is $6$. Writing $x > 6$ wrongly excludes the endpoint, since the square root of $0$ is a real number.",
      "平方根只有在根号下的量至少为 $0$ 时才是实数。写出这个不等式并求解。对 $\\sqrt{x - 6}$：$x \\ge 6$，所以最小值是 $6$。写成 $x > 6$ 就错误地排除了端点，因为 $0$ 的平方根是实数。",
    ),
    hardTip: t(
      "If the variable has a negative coefficient under the root, dividing by it reverses the sign, so the domain has a greatest value instead. For $\\sqrt{12 - 3x}$: $-3x \\ge -12$, so $x \\le 4$. Forgetting to reverse the sign would turn this maximum into an incorrect minimum.",
      "根号下变量系数为负时，除以它要反转不等号，所以定义域有最大值。对 $\\sqrt{12 - 3x}$：$-3x \\ge -12$，所以 $x \\le 4$。忘了反转，就会把这个最大值错当成最小值。",
    ),
  },
  "act-exam-identifying-characteristics-of-absolute-values": {
    intro: t(
      "$|3 - 10| + 2$: inside the bars $3 - 10 = -7$, and $|-7| = 7$, so the value is $7 + 2 = 9$.\n\nCheck: $3$ and $10$ are $7$ apart on the number line.\n\nIn this lesson we evaluate absolute values and find the least value of an absolute-value expression.",
      "$|3 - 10| + 2$：绝对值内 $3 - 10 = -7$，$|-7| = 7$，所以值为 $7 + 2 = 9$。\n\n检验：$3$ 与 $10$ 在数轴上相距 $7$。\n\n本课我们求绝对值，并求含绝对值式子的最小值。",
    ),
    watch: t(
      "Work inside the bars first, then take the distance from $0$; the absolute value is never negative.",
      "先算绝对值内部，再取到 $0$ 的距离；绝对值从不为负。",
    ),
    hardWatch: t(
      "$|x - 5| + 4$ is least when the bars are $0$, at $x = 5$; the least value is $4$, and $5$ is only where it happens.",
      "$|x - 5| + 4$ 在绝对值为 $0$ 即 $x = 5$ 时最小；最小值是 $4$，$5$ 只是取得最小值的位置。",
    ),
    tip: t(
      "Compute inside the bars first, take the absolute value, and then do the operations outside. For $|3 - 8| + 4$: inside is $-5$, its absolute value is $5$, and the total is $9$. Changing only the signs of the numbers before subtracting, such as $|3| - |8|$, is not allowed.",
      "先算绝对值符号内的部分，取绝对值，再做外面的运算。对 $|3 - 8| + 4$：里面是 $-5$，绝对值为 $5$，总和为 $9$。先分别改符号再相减，如 $|3| - |8|$，是不允许的。",
    ),
    hardTip: t(
      "An absolute value is never below $0$, and it reaches $0$ when the inside vanishes. So the minimum of $|x - a| + c$ is $c$, at $x = a$. For $|x + 3| + 6$, the minimum is $6$, reached at $x = -3$. Give the minimum value of the expression, not the input where it occurs.",
      "绝对值绝不会小于 $0$，里面为零时恰好取到 $0$。所以 $|x - a| + c$ 的最小值是 $c$，在 $x = a$ 处取得。对 $|x + 3| + 6$，最小值是 $6$，在 $x = -3$ 处取得。要给出表达式的最小值，而不是取得它的输入值。",
    ),
  },
  "act-exam-determining-absolute-value-solution-sets": {
    intro: t(
      "$|x - 2| = 5$ means $x - 2 = 5$ or $x - 2 = -5$, so $x = 7$ or $x = -3$.\n\nCheck: $|7 - 2| = 5$ and $|-3 - 2| = 5$.\n\nIn this lesson we solve absolute-value equations and count their solutions.",
      "$|x - 2| = 5$ 即 $x - 2 = 5$ 或 $x - 2 = -5$，所以 $x = 7$ 或 $x = -3$。\n\n检验：$|7 - 2| = 5$，$|-3 - 2| = 5$。\n\n本课我们解绝对值方程，并数出解的个数。",
    ),
    watch: t(
      "There are two cases, and the solutions sit the same distance on each side of the point that makes the inside zero, here $2$.",
      "有两种情况，解位于使内部为零的点（这里是 $2$）两侧相同距离处。",
    ),
    hardWatch: t(
      "Isolate the bars before counting: $3|x + 1| + 4 = 1$ gives $|x + 1| = -1$, which has no solution; $= 0$ has one and a positive number two.",
      "数解之前先分离绝对值：$3|x + 1| + 4 = 1$ 得 $|x + 1| = -1$，无解；等于 $0$ 有一个解，等于正数有两个解。",
    ),
    tip: t(
      "Think of $|x - a| = d$ as the points at distance $d$ from $a$, which gives $a + d$ and $a - d$. For $|x + 5| = 3$, the centre is $-5$, so the solutions are $-8$ and $-2$. Remember that a plus sign inside means the centre is negative.",
      "把 $|x - a| = d$ 看作到 $a$ 的距离为 $d$ 的点，得到 $a + d$ 和 $a - d$。对 $|x + 5| = 3$，中心是 $-5$，所以解是 $-8$ 和 $-2$。记住括号内的加号意味着中心是负数。",
    ),
    hardTip: t(
      "Isolate the absolute value first by moving the constant and dividing by the coefficient. Then look at the sign: a positive value gives two solutions, zero gives one, and a negative value gives none. For $3|x - 1| + 5 = -4$: $|x - 1| = -3$, which is impossible. Do not split this into two cases.",
      "先移常数并除以系数，把绝对值孤立出来。然后看符号：正值有两个解，零有一个解，负值无解。对 $3|x - 1| + 5 = -4$：$|x - 1| = -3$，这不可能。不要把它拆成两种情况。",
    ),
  },
  "act-exam-solving-absolute-value-inequalities": {
    intro: t(
      "$|x - 4| < 3$ means $x$ is within $3$ of $4$: $-3 < x - 4 < 3$, so $1 < x < 7$.\n\nCheck: $x = 4$ gives $0 < 3$, and $x = 7$ gives $3$, which is not less than $3$.\n\nIn this lesson we solve absolute-value inequalities as distances.",
      "$|x - 4| < 3$ 表示 $x$ 与 $4$ 的距离小于 $3$：$-3 < x - 4 < 3$，所以 $1 < x < 7$。\n\n检验：$x = 4$ 时 $0 < 3$；$x = 7$ 时为 $3$，不小于 $3$。\n\n本课我们把绝对值不等式看作距离来解。",
    ),
    watch: t(
      '"Less than" gives one interval between the two bounds, centered where the inside is $0$; a strict sign leaves out the ends.',
      '"小于"得到两个界之间的一个区间，以使内部为零的点为中心；严格不等号不包括端点。',
    ),
    hardWatch: t(
      '"At least" gives two rays: $|x - 4| \\ge 3$ means $x \\le 1$ or $x \\ge 7$, with the ends included.',
      '"至少"得到两条射线：$|x - 4| \\ge 3$ 即 $x \\le 1$ 或 $x \\ge 7$，包括端点。',
    ),
    tip: t(
      'The inequality $|x - a| < d$ describes points closer than $d$ to $a$, so it is one interval: $a - d < x < a + d$. For $|x - 5| < 3$: $2 < x < 8$. Writing this with "or" gives a different set, one that is outside the interval instead of inside it.',
      "不等式 $|x - a| < d$ 描述的是到 $a$ 的距离小于 $d$ 的点，所以是一个区间：$a - d < x < a + d$。对 $|x - 5| < 3$：$2 < x < 8$。用“或”来写，得到的是另一个集合，在区间之外而不是之内。",
    ),
    hardTip: t(
      'The inequality $|x - a| \\ge d$ describes points at least $d$ from $a$, so the solution splits into two rays joined by "or": $x \\le a - d$ or $x \\ge a + d$. For $|x - 5| \\ge 3$: $x \\le 2$ or $x \\ge 8$. A single interval is the opposite condition, and the endpoints are included here.',
      "不等式 $|x - a| \\ge d$ 描述的是到 $a$ 的距离至少为 $d$ 的点，所以解分成两条射线，用“或”连接：$x \\le a - d$ 或 $x \\ge a + d$。对 $|x - 5| \\ge 3$：$x \\le 2$ 或 $x \\ge 8$。一个区间表示的是相反的条件，这里还包含端点。",
    ),
  },
  "act-exam-writing-structural-linear-models": {
    intro: t(
      "A stack starts $20$ centimeters high and each book adds $3$ centimeters, so after $b$ books it is $20 + 3b$.\n\nCheck: $b = 0$ gives $20$, and $b = 1$ gives $23$.\n\nIn this lesson we write linear expressions from a fixed amount and a rate.",
      "一摞书起始高 $20$ 厘米，每本书增加 $3$ 厘米，所以加 $b$ 本后高 $20 + 3b$。\n\n检验：$b = 0$ 时为 $20$，$b = 1$ 时为 $23$。\n\n本课我们由固定量和变化率写出一次式。",
    ),
    watch: t(
      "The starting amount is added once; only the amount per item is multiplied by the number of items.",
      "起始量只加一次；只有每件的量才乘以件数。",
    ),
    hardWatch: t(
      "Build from the parts: a width $w$ and a length $2w + 3$ give a perimeter of $2(w + 2w + 3) = 6w + 6$, with the constant doubled too.",
      "由各部分组合：宽 $w$、长 $2w + 3$，周长为 $2(w + 2w + 3) = 6w + 6$，常数也要乘 $2$。",
    ),
    tip: t(
      "A linear model has a fixed starting amount plus a rate times the variable. Decide which number happens once and which repeats. A tank holding $50$ liters that gains $4$ liters per minute has $50 + 4m$ after $m$ minutes. Attaching the variable to the starting value reverses the roles.",
      "线性模型是固定的初始量加上变化率乘变量。判断哪个数只出现一次，哪个数不断重复。装有 $50$ 升、每分钟增加 $4$ 升的水箱，$m$ 分钟后有 $50 + 4m$ 升。把变量放到初始值上就颠倒了角色。",
    ),
    hardTip: t(
      "When a quantity is built from a geometric description, translate each side into the variable, then apply the formula and simplify. A rectangle of width $w$ and length $2w + 5$ has perimeter $2(w + 2w + 5) = 6w + 10$. Doubling only the $w$ part, not the constant, is the classic slip.",
      "由几何描述构造表达式时，先把每条边用变量表示，再代入公式并化简。宽为 $w$、长为 $2w + 5$ 的矩形，周长是 $2(w + 2w + 5) = 6w + 10$。只把含 $w$ 的部分加倍、不加倍常数，是典型的疏漏。",
    ),
  },
  "act-exam-writing-quantity-and-spending-models": {
    intro: t(
      "Pens cost $\\$2$ and notebooks $\\$5$. Spending $\\$40$ on $x$ pens and $y$ notebooks is $2x + 5y = 40$.\n\nCheck: $5$ pens and $6$ notebooks cost $10 + 30 = 40$, and $2(5) + 5(6) = 40$.\n\nIn this lesson we write equations and expressions for the cost of several items.",
      "钢笔 $\\$2$ 一支，笔记本 $\\$5$ 一本。用 $\\$40$ 买 $x$ 支钢笔和 $y$ 本笔记本，即 $2x + 5y = 40$。\n\n检验：$5$ 支钢笔和 $6$ 本笔记本花 $10 + 30 = 40$，而 $2(5) + 5(6) = 40$。\n\n本课我们为几种物品的费用列方程和式子。",
    ),
    watch: t("Each count is multiplied by its own price, and the costs are added.", "每个数量乘以各自的价格，再把费用相加。"),
    hardWatch: t(
      "Write every count in one variable: with $3$ times as many pens as notebooks, the pens are $3y$ and the cost is $2(3y) + 5y = 11y$.",
      "把每个数量都用同一个字母表示：钢笔数是笔记本数的 $3$ 倍时，钢笔为 $3y$ 支，费用为 $2(3y) + 5y = 11y$。",
    ),
    tip: t(
      "A total cost equation adds each item's price times its count: price of the first times its count, plus price of the second times its count, equals the total. Apples at $2$ dollars and melons at $5$ dollars with a total of $30$ dollars give $2a + 5m = 30$. Crossing counts and prices is the trap.",
      "总价方程把每种商品的单价乘数量相加：第一种的单价乘数量，加上第二种的单价乘数量，等于总价。苹果 $2$ 美元、甜瓜 $5$ 美元，总价 $30$ 美元，得到 $2a + 5m = 30$。把数量和单价弄混就是陷阱。",
    ),
    hardTip: t(
      "When one count is a multiple of the other, replace it with that expression so a single variable remains, then combine. Hats at $6$ dollars and scarves at $9$ dollars, with twice as many hats as scarves, cost $6(2s) + 9s = 21s$. Apply the multiple to the count, not to both prices.",
      "一种数量是另一种的倍数时，用这个表达式替换它，只留下一个变量，再合并。帽子 $6$ 美元、围巾 $9$ 美元，帽子数量是围巾的两倍，总价为 $6(2s) + 9s = 21s$。倍数要作用在数量上，而不是两个单价上。",
    ),
  },
  "act-exam-modeling-mixture-problems": {
    intro: t(
      "Mix $20$ liters of a $10\\%$ acid solution with $30$ liters of a $60\\%$ one. The acid is $2 + 18 = 20$ liters.\n\nCheck: $20$ lies between $10\\%$ and $60\\%$ of the $50$ liters, $5$ and $30$.\n\nIn this lesson we find the amount and the concentration of a substance in a mixture.",
      "把 $20$ 升 $10\\%$ 的酸溶液与 $30$ 升 $60\\%$ 的酸溶液混合。酸有 $2 + 18 = 20$ 升。\n\n检验：$20$ 介于 $50$ 升的 $10\\%$ 与 $60\\%$ 之间，即 $5$ 与 $30$ 之间。\n\n本课我们求混合物中某种成分的量和浓度。",
    ),
    watch: t(
      "Find the acid in each solution separately and add; the total volume is not the amount of acid.",
      "分别求出每种溶液中的酸再相加；总体积不是酸的量。",
    ),
    hardWatch: t(
      "The concentration is acid over total, $\\frac{20}{50} = 40\\%$, not the plain average $35\\%$, because more of the stronger solution was used.",
      "浓度是酸除以总量，$\\frac{20}{50} = 40\\%$，而不是简单平均 $35\\%$，因为浓溶液用得更多。",
    ),
    tip: t(
      "The amount of pure substance in a solution equals its volume times its percentage written as a decimal. Find it for each solution and add. For $20$ liters at $15\\%$ and $50$ liters at $40\\%$: $3 + 20 = 23$ liters of acid. Adding the percentages themselves gives no meaningful amount.",
      "溶液中纯物质的量等于体积乘百分比（写成小数）。对每种溶液分别算，再相加。$20$ 升浓度 $15\\%$ 和 $50$ 升浓度 $40\\%$：$3 + 20 = 23$ 升酸。把百分比直接相加没有意义。",
    ),
    hardTip: t(
      "The concentration of the mixture is the total pure substance over the total volume, as a percentage. With $23$ liters of acid in $70$ liters: $\\frac{23}{70}$ of the whole, or $\\frac{230}{7}$ percent. Simply averaging the two original percentages ignores their different volumes, so this is the tempting wrong answer.",
      "混合液的浓度等于纯物质总量除以总体积，再写成百分比。$70$ 升中有 $23$ 升酸：占整体的 $\\frac{23}{70}$，即百分之 $\\frac{230}{7}$。直接平均两个原浓度，忽略了体积的不同，是诱人的错误答案。",
    ),
  },
  "act-exam-equating-linear-models": {
    intro: t(
      "Plan A is $\\$50$ plus $\\$10$ a month and plan B $\\$20$ plus $\\$15$ a month. Setting $50 + 10x = 20 + 15x$ gives $30 = 5x$, so $x = 6$ months.\n\nCheck: $50 + 60 = 110$ and $20 + 90 = 110$.\n\nIn this lesson we find when two linear models are equal and what they equal then.",
      "方案 A 为 $\\$50$ 加每月 $\\$10$，方案 B 为 $\\$20$ 加每月 $\\$15$。令 $50 + 10x = 20 + 15x$，得 $30 = 5x$，所以 $x = 6$ 个月。\n\n检验：$50 + 60 = 110$，$20 + 90 = 110$。\n\n本课我们求两个线性模型何时相等，以及那时的值。",
    ),
    watch: t(
      "Divide the difference in starting fees by the difference in monthly rates; $30$ is a number of dollars, not months.",
      "用起始费用之差除以月费之差；$30$ 是美元数，不是月数。",
    ),
    hardWatch: t(
      "For the cost at that time, substitute the months into either model: $20 + 15(6) = 110$; mixing one plan's fee with the other's rate gives neither.",
      "求那时的费用，把月数代入任一模型：$20 + 15(6) = 110$；把一个方案的固定费和另一个方案的月费混用，哪个都不对。",
    ),
    tip: t(
      "Each option is a fee plus a monthly rate times the months. Set the two expressions equal, collect the months on one side and solve. With fees $30$ and $12$ and rates $2$ and $5$ dollars: $30 + 2m = 12 + 5m$ gives $18 = 3m$, so $m = 6$. Do this for any plan, gym or rental story.",
      "每种方案都是固定费用加月费乘月数。令两个表达式相等，把月数移到一边再求解。固定费用 $30$ 和 $12$、月费 $2$ 和 $5$ 美元：$30 + 2m = 12 + 5m$，得 $18 = 3m$，所以 $m = 6$。手机套餐、健身房或租赁的情境都这样做。",
    ),
    hardTip: t(
      "The question asks for a cost, so first find the month when the plans match, then put it back into either expression. With $30 + 2m = 12 + 5m$: $m = 6$, and the cost is $30 + 2(6) = 42$ dollars. Check with the other plan, which also gives $42$. Stopping at the month count is the trap.",
      "题目问的是费用，所以先求出两种方案相等的月份，再代回任一表达式。由 $30 + 2m = 12 + 5m$：$m = 6$，费用是 $30 + 2(6) = 42$ 美元。用另一个方案验算，也是 $42$。停在月数上就是陷阱。",
    ),
  },
  "act-exam-modeling-with-nonlinear-equations": {
    intro: t(
      "A rectangle's length is $3$ more than its width $w$, and its area is $40$: $w(w + 3) = 40$.\n\nCheck: $w = 5$ gives $5(8) = 40$.\n\nIn this lesson we write and solve quadratic equations for areas.",
      "长方形的长比宽 $w$ 多 $3$，面积为 $40$：$w(w + 3) = 40$。\n\n检验：$w = 5$ 时 $5(8) = 40$。\n\n本课我们为面积列出并解二次方程。",
    ),
    watch: t(
      "Area multiplies the two sides, so $w(w + 3)$, not $w + (w + 3)$ and not $w^2 + 3$.",
      "面积是两边相乘，即 $w(w + 3)$，不是 $w + (w + 3)$，也不是 $w^2 + 3$。",
    ),
    hardWatch: t(
      "Solve, keep the positive width, then answer what is asked: $w^2 + 3w - 40 = (w - 5)(w + 8) = 0$ gives $w = 5$, and the perimeter is $2(5 + 8) = 26$.",
      "解方程，保留正的宽，再回答所问：$w^2 + 3w - 40 = (w - 5)(w + 8) = 0$ 得 $w = 5$，周长为 $2(5 + 8) = 26$。",
    ),
    tip: t(
      "Name the unknown, express the other dimension using it, and apply the area formula. A rectangle whose width is $w$ and whose length is $2$ more than $w$, with area $35$, gives $w(w + 2) = 35$. The product of the sides, not their sum, is the area. Options with addition describe a half perimeter.",
      "给未知量命名，用它表示另一个尺寸，再套面积公式。宽为 $w$、长比 $w$ 多 $2$、面积为 $35$ 的矩形，得 $w(w + 2) = 35$。面积是两边之积，不是和。用加法的选项描述的是半周长。",
    ),
    hardTip: t(
      "After setting up the quadratic, solve it, keep the positive root, and use it for the requested quantity. For $w(w + 2) = 35$: the factors give $w = 5$, so the sides are $5$ and $7$ and the perimeter is $24$. Reject a negative length. Giving the width alone would stop too soon.",
      "列出二次方程后求解，保留正根，再用它求所问的量。对 $w(w + 2) = 35$：因式分解得 $w = 5$，边是 $5$ 和 $7$，周长是 $24$。负的长度要舍去。只给出宽度就停得太早了。",
    ),
  },
  "act-exam-evaluating-absolute-value-expressions": {
    intro: t(
      "To find $|7 - 19|$, work inside the bars first: $7 - 19 = -12$, and the distance of $-12$ from $0$ is $12$.\n\nCheck: on a number line $7$ and $19$ are $12$ apart, since $7 + 12 = 19$.\n\nIn this lesson we evaluate expressions with absolute values, alone and inside longer expressions.",
      "求 $|7 - 19|$，先算绝对值符号内：$7 - 19 = -12$，而 $-12$ 到 $0$ 的距离是 $12$。\n\n检验：数轴上 $7$ 与 $19$ 相距 $12$，因为 $7 + 12 = 19$。\n\n本课我们计算含绝对值的式子，包括单独出现和嵌在较长式子中的情形。",
    ),
    watch: t(
      "Subtract first and then take the distance from $0$: $|7 - 19|$ is $12$, not $-12$ and not $7 + 19 = 26$.",
      "先相减再取到 $0$ 的距离：$|7 - 19|$ 是 $12$，不是 $-12$，也不是 $7 + 19 = 26$。",
    ),
    hardWatch: t(
      "Treat each pair of bars as a group, then follow the order of operations: $3|4 - 10| - |-3| = 3(6) - 3 = 15$; the term $-|-3|$ subtracts $3$.",
      "把每对绝对值符号看作一组，再按运算顺序：$3|4 - 10| - |-3| = 3(6) - 3 = 15$；$-|-3|$ 这一项是减去 $3$。",
    ),
    tip: t(
      "Absolute value is distance from zero, so it is never negative. Subtract inside the bars first, then drop the negative sign if there is one. For $|5 - 12|$: the inside is $-7$, so the result is $7$. Adding the numbers, or keeping the negative result, gives the options to avoid.",
      "绝对值是到零的距离，所以绝不会是负数。先算绝对值符号内的减法，如果有负号就去掉。例如 $|5 - 12|$：里面是 $-7$，结果是 $7$。把数相加，或者保留负的结果，都是要避开的选项。",
    ),
    hardTip: t(
      "Treat the bars like parentheses in the order of operations: evaluate each one first, then multiply, then subtract. For $3|5 - 12| - |-4|$: $3(7) - 4 = 17$. The minus in front of the second bars stays, even though $|-4|$ on its own is positive. Multiply only the first bars.",
      "在运算顺序中，把绝对值符号看作括号：先分别算出每个，再乘，再减。对 $3|5 - 12| - |-4|$：$3(7) - 4 = 17$。第二个绝对值前面的减号保留，尽管 $|-4|$ 本身是正数。只有第一个绝对值要乘系数。",
    ),
  },
  "act-exam-evaluating-numeric-expressions": {
    intro: t(
      "In $5 + 4 \\times 3$, multiply first: $4 \\times 3 = 12$, then $5 + 12 = 17$.\n\nCheck: $17 - 5 = 12$, which is $4 \\times 3$.\n\nIn this lesson we evaluate numeric expressions in the order of operations: parentheses, powers, multiplication and division, then addition and subtraction.",
      "在 $5 + 4 \\times 3$ 中先算乘法：$4 \\times 3 = 12$，再 $5 + 12 = 17$。\n\n检验：$17 - 5 = 12$，正是 $4 \\times 3$。\n\n本课我们按运算顺序计算数值表达式：先括号，再乘方，再乘除，最后加减。",
    ),
    watch: t(
      "Do not work left to right blindly: $5 + 4 \\times 3$ is $17$, not $(5 + 4) \\times 3 = 27$.",
      "不要一味从左往右算：$5 + 4 \\times 3$ 是 $17$，不是 $(5 + 4) \\times 3 = 27$。",
    ),
    hardWatch: t(
      "Square the whole result of the parentheses, sign included: $10 - 2(3 - 7)^2 = 10 - 2(16) = -22$; $(-4)^2$ is $16$, and the product is subtracted.",
      "括号的结果连同符号一起平方：$10 - 2(3 - 7)^2 = 10 - 2(16) = -22$；$(-4)^2$ 是 $16$，乘积要被减去。",
    ),
    tip: t(
      "Multiplication comes before addition, whatever order they are written in. For $5 + 3 \\times 4$: first $3 \\times 4 = 12$, then $5 + 12 = 17$. Working from left to right gives $32$, the wrong value exam options often include. Only parentheses may change this precedence.",
      "乘法优先于加法，不管书写顺序如何。对 $5 + 3 \\times 4$：先算 $3 \\times 4 = 12$，再算 $5 + 12 = 17$。从左到右算得 $32$，这是选项中常见的错误值。只有括号才能改变这个优先级。",
    ),
    hardTip: t(
      "Follow the order: parentheses, then exponent, then multiplication, then the outer subtraction. For $7 - 3(4 - 6)^2$: inside is $-2$, squared is $4$, times $3$ is $12$, and $7 - 12 = -5$. Subtracting $7 - 3$ first breaks the order, and a negative base squared is positive.",
      "按顺序来：括号，指数，乘法，最后是外面的减法。对 $7 - 3(4 - 6)^2$：括号内是 $-2$，平方是 $4$，乘 $3$ 是 $12$，$7 - 12 = -5$。先算 $7 - 3$ 就打乱了顺序；负数的平方是正数。",
    ),
  },
  "act-exam-evaluating-factorials-and-quotients": {
    intro: t(
      "$5!$ means $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$, so $5! + 3 = 123$.\n\nCheck: $5! = 5 \\times 4!$, and $5 \\times 24 = 120$.\n\nIn this lesson we evaluate factorials and simplify quotients of factorials by canceling.",
      "$5!$ 表示 $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$，所以 $5! + 3 = 123$。\n\n检验：$5! = 5 \\times 4!$，而 $5 \\times 24 = 120$。\n\n本课我们计算阶乘，并通过约分化简阶乘的商。",
    ),
    watch: t(
      "A factorial multiplies all the way down to $1$: $5!$ is $120$, not $5$ and not $5 \\times 4 = 20$.",
      "阶乘要一直乘到 $1$：$5!$ 是 $120$，不是 $5$，也不是 $5 \\times 4 = 20$。",
    ),
    hardWatch: t(
      "Write the larger factorial down to the smaller one and cancel: $\\frac{9!}{7!} = \\frac{9 \\times 8 \\times 7!}{7!} = 72$; the factor $7$ belongs to $7!$ and cancels.",
      "把较大的阶乘写到较小的阶乘为止再约分：$\\frac{9!}{7!} = \\frac{9 \\times 8 \\times 7!}{7!} = 72$；因数 $7$ 属于 $7!$，会被约去。",
    ),
    tip: t(
      "The factorial $n!$ multiplies every whole number from $n$ down to $1$. So $3! = 3 \\cdot 2 \\cdot 1 = 6$ and $5! = 120$. Find the factorial first, then do the addition, because the symbol binds tighter than the plus. Multiplying the base by $2$ is a mistaken shortcut.",
      "阶乘 $n!$ 把从 $n$ 到 $1$ 的所有整数相乘。所以 $3! = 3 \\cdot 2 \\cdot 1 = 6$，$5! = 120$。先算阶乘，再做加法，因为这个符号比加号优先。把底数乘 $2$ 是错误的捷径。",
    ),
    hardTip: t(
      "Factorials in a fraction nearly cancel, so never multiply them out. Write the larger as a product down to the smaller: $\\frac{9!}{8!} = \\frac{9 \\cdot 8!}{8!} = 9$. Similarly, $\\frac{7!}{5!} = 7 \\cdot 6 = 42$. A difference of $1$ in the base does not make the quotient $1$.",
      "分数中的阶乘几乎可以全部约去，所以绝不要展开计算。把较大的写成乘积，一直写到较小的阶乘：$\\frac{9!}{8!} = \\frac{9 \\cdot 8!}{8!} = 9$。同样，$\\frac{7!}{5!} = 7 \\cdot 6 = 42$。底数差 $1$ 并不意味着商是 $1$。",
    ),
  },
  "act-exam-comparing-signed-number-changes": {
    intro: t(
      "The temperature went from $-6^\\circ$ to $11^\\circ$. The rise is the later reading minus the earlier one: $11 - (-6) = 17$ degrees.\n\nCheck: $6$ degrees up to $0^\\circ$ and $11$ more to $11^\\circ$ make $17$.\n\nIn this lesson we find changes between signed numbers and compare the sizes of two changes.",
      "气温从 $-6^\\circ$ 变到 $11^\\circ$。上升量是后来的读数减去先前的读数：$11 - (-6) = 17$ 度。\n\n检验：升 $6$ 度到 $0^\\circ$，再升 $11$ 度到 $11^\\circ$，共 $17$ 度。\n\n本课我们求有符号数之间的变化，并比较两次变化的大小。",
    ),
    watch: t(
      "Subtracting a negative adds: $11 - (-6) = 17$, not $11 + (-6) = 5$.",
      "减去负数等于加上它的相反数：$11 - (-6) = 17$，不是 $11 + (-6) = 5$。",
    ),
    hardWatch: t(
      "Find each change first and then compare: from $-4$ to $9$ is $13$ and from $-10$ to $5$ is $15$, so they differ by $2$; comparing only the end readings $9$ and $5$ is wrong.",
      "先分别求出每次变化再比较：从 $-4$ 到 $9$ 是 $13$，从 $-10$ 到 $5$ 是 $15$，相差 $2$；只比较终点读数 $9$ 和 $5$ 是错的。",
    ),
    tip: t(
      "A change is the final value minus the initial value. When the start is negative, subtracting it adds its size. From $-6^\\circ$ to $9^\\circ$: $9 - (-6) = 15$ degrees. Giving $3$ is the classic error of combining the numbers without respecting the sign. A number line confirms the distance.",
      "变化量等于终值减初值。起点为负时，减去它等于加上它的大小。从 $-6^\\circ$ 到 $9^\\circ$：$9 - (-6) = 15$ 度。答 $3$ 是不顾符号合并数字的典型错误。数轴可以验证这个距离。",
    ),
    hardTip: t(
      "Compute the size of each change separately, then subtract the two sizes. From $-6^\\circ$ to $9^\\circ$ is $15$, and from $-2^\\circ$ to $10^\\circ$ is $12$, so the difference is $3$. Do not mix numbers from the two cities, and the result is a positive size, whichever is larger.",
      "先分别算出每个变化量的大小，再把两个大小相减。从 $-6^\\circ$ 到 $9^\\circ$ 是 $15$，从 $-2^\\circ$ 到 $10^\\circ$ 是 $12$，差为 $3$。不要混用两个城市的数字；结果是一个正的大小，不论哪个更大。",
    ),
  },
  "act-exam-computing-integer-amounts-in-context": {
    intro: t(
      "An account has $\\$300$, and the owner makes $4$ withdrawals of $\\$25$. The withdrawals total $4 \\times 25 = 100$, so $300 - 100 = 200$ dollars remain.\n\nCheck: $200 + 100 = 300$.\n\nIn this lesson we turn money stories into whole-number operations and carry them out in order.",
      "账户有 $300$ 美元，户主取款 $4$ 次，每次 $25$ 美元。取款共 $4 \\times 25 = 100$，所以剩 $300 - 100 = 200$ 美元。\n\n检验：$200 + 100 = 300$。\n\n本课我们把与钱有关的情境转化为整数运算，并按顺序计算。",
    ),
    watch: t(
      "Repeated amounts multiply before they are subtracted: $4$ withdrawals of $\\$25$ take away $100$, not $25$ and not $4 + 25$.",
      "重复的金额要先相乘再减：$4$ 次每次 $25$ 美元共取走 $100$，不是 $25$，也不是 $4 + 25$。",
    ),
    hardWatch: t(
      "Count every charge on every transaction: $4$ withdrawals of $\\$25$ with a $\\$2$ fee each cost $4 \\times 27 = 108$, and a later deposit is added back.",
      "每次交易的每项费用都要算上：$4$ 次取款每次 $25$ 美元、手续费 $2$ 美元，共花 $4 \\times 27 = 108$，之后的存款要加回去。",
    ),
    tip: t(
      "Multiply the number of equal transactions by the amount, then subtract the product from the balance. Starting with $200$ dollars and taking out $3$ payments of $15$ dollars leaves $200 - 45 = 155$ dollars. Subtracting only one payment, or adding, gives the options to avoid.",
      "把相同交易的次数乘金额，再从余额中减去这个积。从 $200$ 美元开始，取出 $3$ 笔各 $15$ 美元的款，剩下 $200 - 45 = 155$ 美元。只减一笔，或者做加法，都是要避开的选项。",
    ),
    hardTip: t(
      "With several kinds of transaction, combine the cost per event first. If each of $3$ withdrawals of $15$ dollars has a fee of $5$ dollars, each costs $20$ dollars, for $60$ in all. From $200$, subtract $60$ and then add a deposit of $10$ to get $150$. Charging the fee just once is the trap.",
      "有多种交易时，先合并每次的费用。$3$ 次各取 $15$ 美元、每次手续费 $5$ 美元，则每次花 $20$ 美元，共 $60$ 美元。从 $200$ 减 $60$，再加存款 $10$，得 $150$。手续费只算一次就是陷阱。",
    ),
  },
  "act-exam-identifying-place-value-and-properties": {
    intro: t(
      "In $6{,}283$ the digits stand for $6$ thousands, $2$ hundreds, $8$ tens and $3$ ones, so the hundreds digit plus the ones digit is $2 + 3 = 5$.\n\nCheck: $6(1000) + 2(100) + 8(10) + 3 = 6{,}283$.\n\nIn this lesson we read place values and name the properties of operations, such as the distributive property.",
      "在 $6{,}283$ 中各数字表示 $6$ 个千、$2$ 个百、$8$ 个十、$3$ 个一，所以百位加个位是 $2 + 3 = 5$。\n\n检验：$6(1000) + 2(100) + 8(10) + 3 = 6{,}283$。\n\n本课我们读出数位的值，并说出运算性质的名称，例如分配律。",
    ),
    watch: t(
      "Count places from the right: ones, tens, hundreds, thousands; in $6{,}283$ the hundreds digit is $2$, not $6$ or $8$.",
      "从右往左数数位：个、十、百、千；在 $6{,}283$ 中百位数字是 $2$，不是 $6$ 或 $8$。",
    ),
    hardWatch: t(
      "Name a property by what changes: $5(2 + 7) = 5(2) + 5(7)$ multiplies across a sum, which is distributive; swapping order is commutative and regrouping is associative.",
      "按变化的方式说出性质：$5(2 + 7) = 5(2) + 5(7)$ 是把乘法分配到和上，即分配律；交换顺序是交换律，改变分组是结合律。",
    ),
    tip: t(
      "Name the places from the right: ones, tens, hundreds, thousands. In $4{,}527$, the ones digit is $7$, the tens digit is $2$ and the hundreds digit is $5$. Identify each requested digit, then combine them as asked. A place holding $0$ still counts, and the comma separates only the thousands.",
      "从右往左给数位命名：个位、十位、百位、千位。在 $4{,}527$ 中，个位是 $7$，十位是 $2$，百位是 $5$。找出所求的每个数字，再按要求组合。数字 $0$ 所在的数位同样算数，逗号只是隔开千位。",
    ),
    hardTip: t(
      "Name a property by what the statement does. The distributive property spreads a factor across a sum: $a(b + c) = ab + ac$. Commutative properties swap the order, and associative properties shift the grouping, while identity properties involve $0$ or $1$. A statement with a factor outside parentheses is usually distributive.",
      "要根据式子的作用来命名性质。分配律把因数分配到和的各项：$a(b + c) = ab + ac$。交换律交换顺序，结合律改变分组，单位元性质涉及 $0$ 或 $1$。括号外有因数的式子通常是分配律。",
    ),
  },
  "act-exam-adding-fractions": {
    intro: t(
      "To add $\\frac{2}{3} + \\frac{1}{4}$, use the common denominator $12$: $\\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$.\n\nCheck: $\\frac{11}{12} - \\frac{1}{4} = \\frac{11}{12} - \\frac{3}{12} = \\frac{8}{12} = \\frac{2}{3}$.\n\nIn this lesson we add fractions and mixed numbers with unlike denominators.",
      "求 $\\frac{2}{3} + \\frac{1}{4}$，用公分母 $12$：$\\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$。\n\n检验：$\\frac{11}{12} - \\frac{1}{4} = \\frac{11}{12} - \\frac{3}{12} = \\frac{8}{12} = \\frac{2}{3}$。\n\n本课我们计算异分母分数和带分数的加法。",
    ),
    watch: t(
      "Never add the denominators: $\\frac{2}{3} + \\frac{1}{4}$ is $\\frac{11}{12}$, not $\\frac{3}{7}$.",
      "分母不能相加：$\\frac{2}{3} + \\frac{1}{4}$ 是 $\\frac{11}{12}$，不是 $\\frac{3}{7}$。",
    ),
    hardWatch: t(
      "Keep the whole part and add the fractional parts: $2\\frac{1}{2} + \\frac{2}{3} = 2 + \\frac{7}{6} = 3\\frac{1}{6}$; dropping the $2$ loses two wholes.",
      "保留整数部分，分数部分相加：$2\\frac{1}{2} + \\frac{2}{3} = 2 + \\frac{7}{6} = 3\\frac{1}{6}$；丢掉 $2$ 就少了两个整数。",
    ),
    tip: t(
      "To add fractions, get a common denominator, add the numerators, keep that denominator and simplify. For $\\frac{1}{3} + \\frac{5}{6}$: rewrite as $\\frac{2}{6} + \\frac{5}{6} = \\frac{7}{6}$. Adding the denominators as well gives a value that is too small, which is a tempting wrong choice.",
      "分数相加要通分，把分子相加，分母不变，再约分。对 $\\frac{1}{3} + \\frac{5}{6}$：改写为 $\\frac{2}{6} + \\frac{5}{6} = \\frac{7}{6}$。把分母也相加，结果就太小了，这是诱人的错误选项。",
    ),
    hardTip: t(
      "A mixed number is a whole part plus a fraction. Add the fractional parts and then the whole part, or change it to an improper fraction first. For $2\\frac{1}{5} + \\frac{3}{5}$: $2 + \\frac{4}{5} = \\frac{14}{5}$. Do not multiply the whole number with the fraction or drop it.",
      "带分数是整数部分加分数部分。可以先加分数部分再加整数部分，也可以先化成假分数。对 $2\\frac{1}{5} + \\frac{3}{5}$：$2 + \\frac{4}{5} = \\frac{14}{5}$。不要把整数和分数相乘，也不要漏掉它。",
    ),
  },
  "act-exam-subtracting-fractions": {
    intro: t(
      "To find $\\frac{5}{6} - \\frac{1}{4}$, use the common denominator $24$: $\\frac{20}{24} - \\frac{6}{24} = \\frac{14}{24} = \\frac{7}{12}$.\n\nCheck: $\\frac{7}{12} + \\frac{1}{4} = \\frac{7}{12} + \\frac{3}{12} = \\frac{10}{12} = \\frac{5}{6}$.\n\nIn this lesson we subtract fractions and mixed numbers, as in lengths cut from a whole.",
      "求 $\\frac{5}{6} - \\frac{1}{4}$，用公分母 $24$：$\\frac{20}{24} - \\frac{6}{24} = \\frac{14}{24} = \\frac{7}{12}$。\n\n检验：$\\frac{7}{12} + \\frac{1}{4} = \\frac{7}{12} + \\frac{3}{12} = \\frac{10}{12} = \\frac{5}{6}$。\n\n本课我们计算分数和带分数的减法，例如从整体中剪去一段长度。",
    ),
    watch: t(
      "Scale each numerator to the common denominator before subtracting: $\\frac{5}{6} - \\frac{1}{4}$ is not $\\frac{4}{24}$; the numerators become $20$ and $6$.",
      "相减前要把每个分子按公分母扩大：$\\frac{5}{6} - \\frac{1}{4}$ 不是 $\\frac{4}{24}$；分子应变为 $20$ 和 $6$。",
    ),
    hardWatch: t(
      "Rewrite a mixed number as an improper fraction first: $3\\frac{1}{4} - \\frac{5}{8} = \\frac{26}{8} - \\frac{5}{8} = \\frac{21}{8}$.",
      "先把带分数化成假分数：$3\\frac{1}{4} - \\frac{5}{8} = \\frac{26}{8} - \\frac{5}{8} = \\frac{21}{8}$。",
    ),
    tip: t(
      "Subtracting uses a common denominator too: rewrite both fractions, subtract the numerators and simplify. For $\\frac{5}{3} - \\frac{1}{6}$: $\\frac{10}{6} - \\frac{1}{6} = \\frac{9}{6} = \\frac{3}{2}$. Subtracting tops and bottoms straight across is the error, and it can even give a zero denominator.",
      "减法同样要通分：改写两个分数，分子相减，再约分。对 $\\frac{5}{3} - \\frac{1}{6}$：$\\frac{10}{6} - \\frac{1}{6} = \\frac{9}{6} = \\frac{3}{2}$。分子分母分别直接相减是错的，甚至可能得到零分母。",
    ),
    hardTip: t(
      "When a mixed length is cut, write it as an improper fraction, reduce the cut piece if possible, then subtract. A board of $3\\frac{1}{4}$ feet with $\\frac{2}{8}$ of a foot removed is $\\frac{13}{4} - \\frac{1}{4} = 3$ feet. To convert: multiply the whole part by the denominator and add the numerator.",
      "带分数的长度被截去时，先写成假分数，能约分的截去部分先约分，再相减。$3\\frac{1}{4}$ 英尺的木板截去 $\\frac{2}{8}$ 英尺，得 $\\frac{13}{4} - \\frac{1}{4} = 3$ 英尺。换算方法：整数部分乘分母，再加分子。",
    ),
  },
  "act-exam-multiplying-fractions": {
    intro: t(
      "To multiply $\\frac{3}{4} \\times \\frac{2}{5}$, multiply straight across: $\\frac{6}{20} = \\frac{3}{10}$.\n\nCheck: $\\frac{3}{10} \\div \\frac{2}{5} = \\frac{3}{10} \\times \\frac{5}{2} = \\frac{15}{20} = \\frac{3}{4}$.\n\nIn this lesson we multiply fractions, including products with whole numbers that cancel.",
      "求 $\\frac{3}{4} \\times \\frac{2}{5}$，分子乘分子、分母乘分母：$\\frac{6}{20} = \\frac{3}{10}$。\n\n检验：$\\frac{3}{10} \\div \\frac{2}{5} = \\frac{3}{10} \\times \\frac{5}{2} = \\frac{15}{20} = \\frac{3}{4}$。\n\n本课我们计算分数乘法，包括与整数相乘时的约分。",
    ),
    watch: t(
      "Multiplying needs no common denominator: $\\frac{3}{4} \\times \\frac{2}{5} = \\frac{6}{20}$, and flipping the second fraction would divide instead.",
      "分数相乘不需要通分：$\\frac{3}{4} \\times \\frac{2}{5} = \\frac{6}{20}$；把第二个分数颠倒就成了除法。",
    ),
    hardWatch: t(
      "Cancel a whole number against a denominator first: $\\frac{2}{3} \\times \\frac{5}{7} \\times 12 = 2 \\times 4 \\times \\frac{5}{7} = \\frac{40}{7}$, because $12 \\div 3 = 4$.",
      "先用整数约去分母：$\\frac{2}{3} \\times \\frac{5}{7} \\times 12 = 2 \\times 4 \\times \\frac{5}{7} = \\frac{40}{7}$，因为 $12 \\div 3 = 4$。",
    ),
    tip: t(
      "To multiply fractions, multiply the numerators together and the denominators together; no common denominator is needed. So $\\frac{2}{3} \\times \\frac{5}{7} = \\frac{10}{21}$. Finding a common denominator and keeping it is a habit from addition that gives a wrong result here.",
      "分数相乘，分子乘分子，分母乘分母，不需要通分。所以 $\\frac{2}{3} \\times \\frac{5}{7} = \\frac{10}{21}$。通分后保留公分母是加法的习惯，用在这里会出错。",
    ),
    hardTip: t(
      "With a whole number as a third factor, cancel it against a denominator before multiplying, which keeps the numbers small. For $\\frac{5}{3} \\times \\frac{2}{5} \\times 6$: $\\frac{5 \\cdot 2 \\cdot 6}{3 \\cdot 5} = 4$. The whole number multiplies only the numerator, not the denominator as well.",
      "第三个因数是整数时，先与分母约分再乘，数字就不会变大。对 $\\frac{5}{3} \\times \\frac{2}{5} \\times 6$：$\\frac{5 \\cdot 2 \\cdot 6}{3 \\cdot 5} = 4$。整数只乘分子，不会同时乘分母。",
    ),
  },
  "act-exam-dividing-with-fractions": {
    intro: t(
      "To divide $\\frac{2}{3} \\div \\frac{4}{5}$, multiply by the reciprocal of the divisor: $\\frac{2}{3} \\times \\frac{5}{4} = \\frac{10}{12} = \\frac{5}{6}$.\n\nCheck: $\\frac{5}{6} \\times \\frac{4}{5} = \\frac{20}{30} = \\frac{2}{3}$.\n\nIn this lesson we divide by fractions, including how many pieces of a given length fit in a whole.",
      "求 $\\frac{2}{3} \\div \\frac{4}{5}$，乘除数的倒数：$\\frac{2}{3} \\times \\frac{5}{4} = \\frac{10}{12} = \\frac{5}{6}$。\n\n检验：$\\frac{5}{6} \\times \\frac{4}{5} = \\frac{20}{30} = \\frac{2}{3}$。\n\n本课我们计算除以分数，包括一个整体能分成多少段给定长度。",
    ),
    watch: t(
      "Flip only the divisor, the second fraction: flipping $\\frac{2}{3}$ instead gives $\\frac{6}{5}$, the reciprocal of the answer.",
      "只颠倒除数，即第二个分数：若颠倒 $\\frac{2}{3}$，得到的是 $\\frac{6}{5}$，即答案的倒数。",
    ),
    hardWatch: t(
      "Dividing by a piece length counts the pieces: $6 \\div \\frac{3}{4} = 6 \\times \\frac{4}{3} = 8$ pieces; multiplying $6 \\times \\frac{3}{4}$ gives a length, not a count.",
      "除以每段长度就是数段数：$6 \\div \\frac{3}{4} = 6 \\times \\frac{4}{3} = 8$ 段；$6 \\times \\frac{3}{4}$ 得到的是长度，不是段数。",
    ),
    tip: t(
      "Dividing by a fraction is multiplying by its reciprocal: keep the first fraction, flip the second one, and multiply. For $\\frac{2}{5} \\div \\frac{3}{10}$: $\\frac{2}{5} \\cdot \\frac{10}{3} = \\frac{4}{3}$. Flipping the first fraction instead gives the reciprocal of the answer, a likely wrong option.",
      "除以一个分数等于乘它的倒数：第一个分数不变，把第二个颠倒，再相乘。对 $\\frac{2}{5} \\div \\frac{3}{10}$：$\\frac{2}{5} \\cdot \\frac{10}{3} = \\frac{4}{3}$。颠倒第一个分数得到的是答案的倒数，很可能是错误选项。",
    ),
    hardTip: t(
      "Questions asking how many pieces of a given size fit into a length call for division: total length divided by piece size. A $9$-foot board cut into pieces of $\\frac{3}{5}$ of a foot gives $9 \\cdot \\frac{5}{3} = 15$ pieces. Multiplying the length by the fraction gives a smaller number, which cannot be right.",
      "问一定长度能分成多少段，要用除法：总长度除以每段的长度。$9$ 英尺的木板，每段 $\\frac{3}{5}$ 英尺，得 $9 \\cdot \\frac{5}{3} = 15$ 段。用长度乘这个分数，得到的数反而变小，显然不对。",
    ),
  },
  "act-exam-finding-a-midpoint-between-fractions": {
    intro: t(
      "The number halfway between $\\frac{1}{5}$ and $\\frac{4}{5}$ is their sum divided by $2$: $\\frac{5}{5} \\div 2 = \\frac{1}{2}$.\n\nCheck: $\\frac{1}{2} - \\frac{1}{5} = \\frac{3}{10}$ and $\\frac{4}{5} - \\frac{1}{2} = \\frac{3}{10}$.\n\nIn this lesson we find the number halfway between two fractions.",
      "$\\frac{1}{5}$ 与 $\\frac{4}{5}$ 正中间的数是两者之和除以 $2$：$\\frac{5}{5} \\div 2 = \\frac{1}{2}$。\n\n检验：$\\frac{1}{2} - \\frac{1}{5} = \\frac{3}{10}$，$\\frac{4}{5} - \\frac{1}{2} = \\frac{3}{10}$。\n\n本课我们求两个分数正中间的数。",
    ),
    watch: t(
      "The midpoint is the sum divided by $2$: halfway between $\\frac{1}{5}$ and $\\frac{3}{5}$ is $\\frac{2}{5}$, not the sum $\\frac{4}{5}$ and not half the gap, $\\frac{1}{5}$.",
      "中点是两数之和除以 $2$：$\\frac{1}{5}$ 与 $\\frac{3}{5}$ 的中点是 $\\frac{2}{5}$，不是和 $\\frac{4}{5}$，也不是距离的一半 $\\frac{1}{5}$。",
    ),
    hardWatch: t(
      "With unlike denominators, add over a common denominator and then halve: halfway between $\\frac{1}{3}$ and $\\frac{1}{2}$ is $\\frac{5}{6} \\div 2 = \\frac{5}{12}$, not $\\frac{2}{5}$.",
      "分母不同时先通分相加再除以 $2$：$\\frac{1}{3}$ 与 $\\frac{1}{2}$ 的中点是 $\\frac{5}{6} \\div 2 = \\frac{5}{12}$，不是 $\\frac{2}{5}$。",
    ),
    tip: t(
      "The number halfway between two values is their average. With equal denominators, average the numerators and keep the denominator. Halfway between $\\frac{5}{7}$ and $\\frac{9}{7}$ is $\\frac{7}{7} = 1$. Simply adding the two fractions overshoots the midpoint, so remember to divide by $2$.",
      "两个值的正中间是它们的平均数。分母相同时，把分子取平均，分母不变。$\\frac{5}{7}$ 和 $\\frac{9}{7}$ 的正中间是 $\\frac{7}{7} = 1$。只把两个分数相加就超过了中点，记得除以 $2$。",
    ),
    hardTip: t(
      "With unlike denominators, rewrite with a common one, add, and then divide by $2$, which doubles the denominator. Halfway between $\\frac{1}{2}$ and $\\frac{3}{4}$: $\\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4}$, and half of it is $\\frac{5}{8}$. Averaging numerators and denominators separately is not valid.",
      "分母不同时，先通分，相加，再除以 $2$，也就是把分母加倍。$\\frac{1}{2}$ 和 $\\frac{3}{4}$ 的正中间：$\\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4}$，它的一半是 $\\frac{5}{8}$。分别平均分子和分母是不成立的。",
    ),
  },
  "act-exam-locating-numbers-on-a-number-line": {
    intro: t(
      "A point $5$ units to the left of $2$ is at $2 - 5 = -3$, because moving left subtracts.\n\nCheck: moving $5$ units right from $-3$ returns to $2$.\n\nIn this lesson we locate points on a number line by moving left and right and by counting equal parts.",
      "在 $2$ 左边 $5$ 个单位的点是 $2 - 5 = -3$，因为向左移就是减。\n\n检验：从 $-3$ 向右移 $5$ 个单位回到 $2$。\n\n本课我们通过左右移动和数等份在数轴上定位。",
    ),
    watch: t(
      "Left means smaller: $5$ units left of $2$ is $-3$, not $7$ and not $5 - 2 = 3$.",
      "向左就是变小：$2$ 左边 $5$ 个单位是 $-3$，不是 $7$，也不是 $5 - 2 = 3$。",
    ),
    hardWatch: t(
      "Find the size of one part before counting: from $-1$ to $11$ in $4$ equal parts, each part is $\\frac{12}{4} = 3$, so $3$ parts right of $-1$ is $8$.",
      "先求一份的大小再数份数：从 $-1$ 到 $11$ 分成 $4$ 等份，每份 $\\frac{12}{4} = 3$，所以 $-1$ 右边第 $3$ 份是 $8$。",
    ),
    tip: t(
      "On a number line, moving left subtracts and moving right adds. Starting from a negative number and moving left makes it more negative: $4$ units left of $-1$ is $-5$. Moving right instead, to $3$, is the tempting wrong answer. A quick sketch confirms the direction.",
      "在数轴上，向左是减，向右是加。从负数出发向左走，数会更小：$-1$ 左边 $4$ 个单位是 $-5$。向右走到 $3$ 是诱人的错误答案。画个草图就能确认方向。",
    ),
    hardTip: t(
      "To divide a segment, find its length by subtracting the endpoints, divide by the number of parts, and add that many part lengths to the start. From $-2$ to $10$ in $6$ parts, each has length $2$; moving $3$ parts right gives $4$. Whether one part or several, start at the left endpoint rather than at zero.",
      "要等分线段，先用两端点相减求长度，再除以份数，然后从起点加上相应份数的长度。从 $-2$ 到 $10$ 分成 $6$ 份，每份长 $2$；向右走 $3$ 份得 $4$。不论是一份还是几份，都从左端点出发，而不是从零出发。",
    ),
  },
  "act-exam-ordering-rational-numbers": {
    intro: t(
      "To order $-2$, $\\frac{3}{7}$, $0.8$ and $\\frac{9}{7}$, sort by sign first, then compare with $1$: $-2 < \\frac{3}{7} < 0.8 < 1 < \\frac{9}{7}$.\n\nCheck: as decimals, $\\frac{3}{7} \\approx 0.43$ and $\\frac{9}{7} \\approx 1.29$.\n\nIn this lesson we compare and order integers, fractions and decimals.",
      "给 $-2$、$\\frac{3}{7}$、$0.8$、$\\frac{9}{7}$ 排序，先按正负分开，再与 $1$ 比较：$-2 < \\frac{3}{7} < 0.8 < 1 < \\frac{9}{7}$。\n\n检验：化成小数，$\\frac{3}{7} \\approx 0.43$，$\\frac{9}{7} \\approx 1.29$。\n\n本课我们比较整数、分数和小数的大小并排序。",
    ),
    watch: t(
      "A fraction with a smaller numerator than denominator is less than $1$: $\\frac{3}{7}$ is less than both $2$ and $2.4$.",
      "分子小于分母的分数小于 $1$：$\\frac{3}{7}$ 比 $2$ 和 $2.4$ 都小。",
    ),
    hardWatch: t(
      "Among negatives, the one farther from $0$ is less: $-3 < -\\frac{2}{5}$, even though $3$ is greater than $\\frac{2}{5}$.",
      "负数中离 $0$ 越远越小：$-3 < -\\frac{2}{5}$，尽管 $3$ 大于 $\\frac{2}{5}$。",
    ),
    tip: t(
      "To find the greatest, compare within sign groups: positives beat zero and negatives. Convert fractions and decimals to one form so the sizes compare. Among $-5$, $\\frac{1}{4}$, $3$ and $3.2$, the greatest is $3.2$, since $3.2 > 3$. A decimal can exceed a nearby whole number.",
      "要找最大的数，先按符号分组比较：正数大于零和负数。把分数和小数化成同一形式才好比大小。在 $-5$、$\\frac{1}{4}$、$3$ 和 $3.2$ 中，最大的是 $3.2$，因为 $3.2 > 3$。小数可能比相邻的整数大。",
    ),
    hardTip: t(
      "To order a list, split it at $0$. Among negatives, the larger size is the smaller number, so $-4 < -\\frac{1}{3}$. Then compare the positives using decimals. For $-\\frac{1}{3}$, $0.2$, $-4$ and $\\frac{5}{4}$: the order is $-4, -\\frac{1}{3}, 0.2, \\frac{5}{4}$. Ordering by size alone misplaces the negatives.",
      "给一列数排序时，以 $0$ 为界分开。负数中绝对值越大的数越小，所以 $-4 < -\\frac{1}{3}$。正数再用小数比较。对 $-\\frac{1}{3}$、$0.2$、$-4$ 和 $\\frac{5}{4}$：顺序是 $-4, -\\frac{1}{3}, 0.2, \\frac{5}{4}$。只按大小排，会把负数放错位置。",
    ),
  },
  "act-exam-estimating-square-roots": {
    intro: t(
      "$\\sqrt{55}$ lies between $7$ and $8$, because $7^2 = 49$ and $8^2 = 64$, and $49 < 55 < 64$.\n\nCheck: a calculator gives $\\sqrt{55} \\approx 7.42$.\n\nIn this lesson we place square roots between whole numbers and round them to the nearest whole number.",
      "$\\sqrt{55}$ 在 $7$ 和 $8$ 之间，因为 $7^2 = 49$，$8^2 = 64$，而 $49 < 55 < 64$。\n\n检验：计算器给出 $\\sqrt{55} \\approx 7.42$。\n\n本课我们把平方根放在两个整数之间，并取到最近的整数。",
    ),
    watch: t(
      "Compare with perfect squares, not with half the number: $\\sqrt{55}$ is about $7.4$, far from $\\frac{55}{2}$.",
      "要与完全平方数比较，而不是取这个数的一半：$\\sqrt{55}$ 约为 $7.4$，与 $\\frac{55}{2}$ 相差很远。",
    ),
    hardWatch: t(
      "To round, test the halfway point: $(7.5)^2 = 56.25$, so $\\sqrt{55}$ is below $7.5$ and rounds to $7$, while $\\sqrt{57}$ rounds to $8$.",
      "取整时检验中间值：$(7.5)^2 = 56.25$，所以 $\\sqrt{55}$ 小于 $7.5$，取整为 $7$；而 $\\sqrt{57}$ 取整为 $8$。",
    ),
    tip: t(
      "Find the perfect squares on either side of the number; their roots are the two whole numbers. For $\\sqrt{30}$: since $5^2 = 25$ and $6^2 = 36$, it lies between $5$ and $6$. Dividing the number by $2$ is not a square root, and that shortcut produces far too large a pair.",
      "找出这个数两侧的完全平方数，它们的平方根就是那两个整数。对 $\\sqrt{30}$：因为 $5^2 = 25$，$6^2 = 36$，所以它在 $5$ 和 $6$ 之间。把这个数除以 $2$ 并不是开平方，这种捷径得到的两个数太大了。",
    ),
    hardTip: t(
      "To round, go one step further than bracketing: compare the distance from the number to each neighbouring square. For $\\sqrt{30}$: $30$ is $5$ above $25$ and $6$ below $36$, so it rounds to $5$. Always compare the numbers under the root, and name the root as the answer, not the square.",
      "要四舍五入，比夹逼多走一步：比较这个数到两侧平方数的距离。对 $\\sqrt{30}$：$30$ 比 $25$ 大 $5$，比 $36$ 小 $6$，所以约为 $5$。始终比较根号下的数，答案要写平方根，而不是平方数。",
    ),
  },
  "act-exam-finding-a-whole-from-a-ratio": {
    intro: t(
      "Cats to dogs is $3 : 5$, and there are $18$ cats. Then one part is $18 \\div 3 = 6$, and the $3 + 5 = 8$ parts make $48$ animals.\n\nCheck: $18$ cats and $5 \\times 6 = 30$ dogs total $48$, and $18 : 30 = 3 : 5$.\n\nIn this lesson we use the size of one part to find totals and differences from a ratio.",
      "猫与狗的比是 $3 : 5$，有 $18$ 只猫。一份是 $18 \\div 3 = 6$，$3 + 5 = 8$ 份共 $48$ 只。\n\n检验：$18$ 只猫加 $5 \\times 6 = 30$ 只狗共 $48$ 只，且 $18 : 30 = 3 : 5$。\n\n本课我们用一份的大小，由比求出总数和差。",
    ),
    watch: t(
      "The numbers in a ratio count parts, not animals: with $18$ cats in a $3 : 5$ ratio there are $30$ dogs, not $5$.",
      "比中的数是份数，不是只数：猫狗比 $3 : 5$、猫 $18$ 只时，狗是 $30$ 只，不是 $5$ 只。",
    ),
    hardWatch: t(
      "With three terms, add all the parts to find one part: in $4 : 3 : 1$ with $80$ beads, one part is $\\frac{80}{8} = 10$, so the first exceeds the last by $3 \\times 10 = 30$.",
      "有三项时把所有份数相加求一份：比为 $4 : 3 : 1$、共 $80$ 颗，一份是 $\\frac{80}{8} = 10$，所以第一种比最后一种多 $3 \\times 10 = 30$ 颗。",
    ),
    tip: t(
      "Treat a ratio as equal parts. Divide the known group's count by its parts to get one part, then multiply by the total parts. With boys to girls at $3 : 5$ and $12$ boys, one part is $4$, and $8$ parts make $32$. Reporting only the second group misses the phrase in all.",
      "把比看作若干等份。用已知组的数量除以它的份数，得到一份，再乘总份数。男女生之比为 $3 : 5$、男生 $12$ 人时，一份是 $4$，$8$ 份共 $32$ 人。只报第二组的人数就漏了“一共”这个要求。",
    ),
    hardTip: t(
      "With three groups, add all the parts and divide the total by that sum to get one part. A comparison between groups then uses the difference in parts. For $5 : 2 : 1$ and $40$ items, one part is $5$, and the first group has $4$ more parts than the last, so $20$ more.",
      "有三组时，把所有份数相加，用总量除以这个和，得到一份。组间比较就用份数之差。比为 $5 : 2 : 1$、共 $40$ 个时，一份是 $5$，第一组比最后一组多 $4$ 份，所以多 $20$ 个。",
    ),
  },
  "act-exam-comparing-ratios": {
    intro: t(
      "Is $3$ cups of juice for $8$ of water the same mix as $9$ for $24$? Dividing both terms of $9 : 24$ by $3$ gives $3 : 8$, so yes.\n\nCheck: the cross products match, $3 \\times 24 = 72 = 9 \\times 8$.\n\nIn this lesson we decide whether two ratios are equal and which of two ratios is greater.",
      "$8$ 杯水配 $3$ 杯果汁与 $24$ 杯水配 $9$ 杯果汁是同样的混合吗？把 $9 : 24$ 两项都除以 $3$ 得 $3 : 8$，所以是。\n\n检验：交叉乘积相等，$3 \\times 24 = 72 = 9 \\times 8$。\n\n本课我们判断两个比是否相等，以及哪个比更大。",
    ),
    watch: t(
      "Bigger amounts in the same proportion are not a stronger mix: $9 : 24$ is exactly as strong as $3 : 8$.",
      "按相同比例用量更多并不更浓：$9 : 24$ 与 $3 : 8$ 浓度完全一样。",
    ),
    hardWatch: t(
      "Compare $\\frac{a}{b}$ and $\\frac{c}{d}$ by the cross products $ad$ and $cb$: $\\frac{5}{12}$ against $\\frac{7}{17}$ gives $85$ against $84$, so $\\frac{5}{12}$ is greater, even though $7 > 5$.",
      "用交叉乘积 $ad$ 与 $cb$ 比较 $\\frac{a}{b}$ 和 $\\frac{c}{d}$：$\\frac{5}{12}$ 对 $\\frac{7}{17}$ 得 $85$ 对 $84$，所以 $\\frac{5}{12}$ 更大，尽管 $7 > 5$。",
    ),
    tip: t(
      "Two ratios are equal when one pair of terms comes from the other by multiplying both terms by the same number. Reduce both to lowest terms and compare. So $6 : 15$ and $2 : 5$ match, since dividing by $3$ turns one into the other. Larger amounts do not mean a stronger mix.",
      "两个比相等，是指一组数由另一组数同乘一个数得到。把两个比都化成最简再比较。所以 $6 : 15$ 和 $2 : 5$ 相等，因为同除以 $3$ 就能互相转化。量更大并不代表混合物更浓。",
    ),
    hardTip: t(
      "To see which of two fractions is larger, compare the cross products, or decimals. For $\\frac{3}{8}$ and $\\frac{5}{12}$: $3(12) = 36$ and $5(8) = 40$, so the second is larger. The larger cross product belongs to the fraction whose numerator was used. More wins alone does not mean a better record.",
      "要判断两个分数哪个大，可以比较交叉乘积或小数。对 $\\frac{3}{8}$ 和 $\\frac{5}{12}$：$3(12) = 36$，$5(8) = 40$，所以第二个更大。较大的交叉乘积属于用了其分子的那个分数。赢的场数多，不等于胜率高。",
    ),
  },
  "act-exam-solving-fuel-mileage-problems": {
    intro: t(
      "A car goes $30$ miles per gallon. A $240$-mile trip uses $240 \\div 30 = 8$ gallons.\n\nCheck: $8 \\times 30 = 240$.\n\nIn this lesson we find fuel used and fuel cost from miles per gallon.",
      "一辆车每加仑行驶 $30$ 英里。$240$ 英里的行程用 $240 \\div 30 = 8$ 加仑。\n\n检验：$8 \\times 30 = 240$。\n\n本课我们由每加仑里程求用油量和油费。",
    ),
    watch: t(
      "Miles divided by miles per gallon gives gallons: $240 \\div 30 = 8$; multiplying $240 \\times 30$ has no meaning here.",
      "英里数除以每加仑英里数得加仑数：$240 \\div 30 = 8$；$240 \\times 30$ 在这里没有意义。",
    ),
    hardWatch: t(
      "Find the gallons before the cost: $240$ miles at $30$ miles per gallon is $8$ gallons, and at $\\$4$ a gallon that costs $32$; $30 \\times 4$ is not the cost of the trip.",
      "先求加仑数再求费用：$240$ 英里、每加仑 $30$ 英里是 $8$ 加仑，每加仑 $4$ 美元共 $32$ 美元；$30 \\times 4$ 不是这次行程的费用。",
    ),
    tip: t(
      "Mileage is miles per gallon, so gallons equal the distance divided by the mileage. A car getting $30$ miles per gallon uses $4$ gallons on a $120$-mile trip. Let the units guide you: multiplying miles by miles per gallon gives nonsense, and that product is the wrong option offered.",
      "油耗是每加仑行驶的英里数，所以加仑数等于路程除以油耗。每加仑 $30$ 英里的车，跑 $120$ 英里用 $4$ 加仑。让单位来引导你：英里乘每加仑英里毫无意义，这个积就是选项中的错误答案。",
    ),
    hardTip: t(
      "A cost needs two steps: find the gallons from the distance and mileage, then multiply by the price per gallon. At $30$ miles per gallon and $5$ dollars a gallon, a trip of $120$ miles uses $4$ gallons and costs $20$ dollars. Stopping at gallons is the usual unfinished answer.",
      "求费用要两步：先由路程和油耗求加仑数，再乘每加仑的价格。每加仑 $30$ 英里、每加仑 $5$ 美元时，$120$ 英里用 $4$ 加仑，花 $20$ 美元。停在加仑数上是常见的半成品答案。",
    ),
  },
  "act-exam-working-with-a-rate-of-change": {
    intro: t(
      "A tank holds $50$ gallons and gains $6$ gallons each hour. After $4$ hours it holds $50 + 6(4) = 74$ gallons.\n\nCheck: $(74 - 50) \\div 4 = 6$ gallons per hour.\n\nIn this lesson we use a constant rate of change, starting amount plus rate times time.",
      "水箱有 $50$ 加仑水，每小时增加 $6$ 加仑。$4$ 小时后有 $50 + 6(4) = 74$ 加仑。\n\n检验：$(74 - 50) \\div 4 = 6$ 加仑每小时。\n\n本课我们使用恒定的变化率：起始量加速率乘时间。",
    ),
    watch: t(
      "Only the rate is multiplied by the time: $50 + 6(4) = 74$, not $(50 + 6) \\times 4 = 224$.",
      "只有速率乘时间：$50 + 6(4) = 74$，不是 $(50 + 6) \\times 4 = 224$。",
    ),
    hardWatch: t(
      "Find the rate from two readings first: from $50$ to $68$ in $3$ hours is $\\frac{18}{3} = 6$ per hour, and the increase $18$ is not itself the hourly rate.",
      "先由两个读数求速率：$3$ 小时从 $50$ 到 $68$，即每小时 $\\frac{18}{3} = 6$；增加量 $18$ 本身不是每小时的速率。",
    ),
    tip: t(
      "A constant rate means the amount equals the start plus the rate times the time. A pool with $50$ gallons gaining $6$ gallons each hour holds $50 + 6(4) = 74$ gallons after $4$ hours. Do multiplication first; adding the start and the rate before multiplying gives an answer that is far too large.",
      "变化率恒定时，总量等于初始量加变化率乘时间。水池有 $50$ 加仑、每小时增加 $6$ 加仑，$4$ 小时后有 $50 + 6(4) = 74$ 加仑。先做乘法；先把初始量和变化率相加再乘，结果就大得多。",
    ),
    hardTip: t(
      "When the rate is not stated, find it from two readings: change in amount over change in time. Then apply it from the start. If a level goes from $20$ to $35$ over $5$ hours, the rate is $3$ per hour, and after $9$ hours it is $47$. Count time from the start, not from the second reading.",
      "变化率没有给出时，用两次读数求：量的变化除以时间的变化。再从起点开始计算。水位在 $5$ 小时内从 $20$ 升到 $35$，变化率是每小时 $3$，$9$ 小时后是 $47$。时间从起点算，而不是从第二次读数算。",
    ),
  },
  "act-exam-finding-position-or-travel-time": {
    intro: t(
      "A train at $45$ miles per hour takes $180 \\div 45 = 4$ hours to go $180$ miles.\n\nCheck: $45 \\times 4 = 180$.\n\nIn this lesson we find travel times from distance and speed and add elapsed time on a $24$-hour clock.",
      "火车每小时 $45$ 英里，走 $180$ 英里需要 $180 \\div 45 = 4$ 小时。\n\n检验：$45 \\times 4 = 180$。\n\n本课我们由距离和速度求行驶时间，并在 $24$ 小时制时钟上加经过的时间。",
    ),
    watch: t(
      "Time is distance divided by speed: $180 \\div 45 = 4$ hours, not $180 \\times 45$.",
      "时间等于距离除以速度：$180 \\div 45 = 4$ 小时，不是 $180 \\times 45$。",
    ),
    hardWatch: t(
      "Add hours and minutes separately: leaving at $7{:}00$ for $3$ hours $45$ minutes arrives at $10{:}45$; minutes under $60$ do not add an hour.",
      "小时和分钟分开加：$7{:}00$ 出发、行程 $3$ 小时 $45$ 分钟，$10{:}45$ 到达；不足 $60$ 的分钟不会进一小时。",
    ),
    tip: t(
      "Distance, rate and time are linked by $d = rt$, so time equals distance over rate. A cyclist at $12$ miles per hour takes $3$ hours for $36$ miles. Multiplying distance by speed gives a large number with no meaning. Check that the rate times your answer returns the distance.",
      "距离、速度和时间的关系是 $d = rt$，所以时间等于距离除以速度。每小时 $12$ 英里的骑手走 $36$ 英里要 $3$ 小时。距离乘速度得到一个毫无意义的大数。检查速度乘答案能否回到距离。",
    ),
    hardTip: t(
      "To add a duration to a clock time, add hours to hours and minutes to minutes, then carry if minutes reach $60$. Leaving at $9{:}40$ with a trip of $1$ hour and $35$ minutes gives $10{:}75$, which is $11{:}15$. Treating a clock like a decimal number is the main trap.",
      "把时长加到钟点上，小时加小时，分钟加分钟，分钟满 $60$ 就进位。$9{:}40$ 出发，行程 $1$ 小时 $35$ 分，得 $10{:}75$，即 $11{:}15$。把钟点当作小数来算是主要陷阱。",
    ),
  },
  "act-exam-finding-an-average-speed": {
    intro: t(
      "A car goes $210$ miles in $3$ hours, so its average speed is $210 \\div 3 = 70$ miles per hour.\n\nCheck: $70 \\times 3 = 210$.\n\nIn this lesson we find average speed as total distance over total time, also for trips at two speeds.",
      "汽车 $3$ 小时行驶 $210$ 英里，平均速度是 $210 \\div 3 = 70$ 英里每小时。\n\n检验：$70 \\times 3 = 210$。\n\n本课我们用总距离除以总时间求平均速度，包括两段速度不同的行程。",
    ),
    watch: t(
      "Average speed is total distance over total time: $210$ miles in $3$ hours is $70$ miles per hour; $210$ itself is a distance.",
      "平均速度是总距离除以总时间：$3$ 小时 $210$ 英里是每小时 $70$ 英里；$210$ 本身是距离。",
    ),
    hardWatch: t(
      "Do not average the speeds when the times differ: $60$ mph for $3$ hours and $20$ mph for $1$ hour cover $200$ miles in $4$ hours, which is $50$ mph, not $40$.",
      "用时不同时不能取速度的平均数：每小时 $60$ 英里行驶 $3$ 小时、每小时 $20$ 英里行驶 $1$ 小时，$4$ 小时共 $200$ 英里，即每小时 $50$ 英里，不是 $40$。",
    ),
    tip: t(
      "Average speed is the distance divided by the time: $s = \\frac{d}{t}$. A runner covering $18$ miles in $3$ hours averages $6$ miles per hour. Mind the order, because dividing time by distance gives hours per mile, a small value that is not a speed.",
      "平均速度等于路程除以时间：$s = \\frac{d}{t}$。$3$ 小时跑 $18$ 英里，平均每小时 $6$ 英里。注意顺序，用时间除以路程得到的是每英里所需小时数，是一个很小的值，并不是速度。",
    ),
    hardTip: t(
      "With two legs, average speed is total distance over total time, not the mean of the two speeds. Going $30$ miles per hour for $1$ hour and $60$ miles per hour for $2$ hours covers $150$ miles in $3$ hours, so $50$. The simple mean of $45$ works only with equal times.",
      "有两段路程时，平均速度是总路程除以总时间，而不是两个速度的平均。以每小时 $30$ 英里走 $1$ 小时，再以每小时 $60$ 英里走 $2$ 小时，$3$ 小时共 $150$ 英里，所以是 $50$。简单平均 $45$ 只在时间相等时才成立。",
    ),
  },
  "act-exam-solving-multi-leg-speed-problems": {
    intro: t(
      "A driver goes $50$ mph for $2$ hours and $30$ mph for $3$ hours, covering $100 + 90 = 190$ miles.\n\nCheck: $190 - 100 = 90$, which is $30$ mph for $3$ hours.\n\nIn this lesson we find distances and times for trips made of several legs.",
      "司机以每小时 $50$ 英里开 $2$ 小时，再以每小时 $30$ 英里开 $3$ 小时，共 $100 + 90 = 190$ 英里。\n\n检验：$190 - 100 = 90$，正是每小时 $30$ 英里行驶 $3$ 小时。\n\n本课我们求由几段组成的行程的距离和时间。",
    ),
    watch: t(
      "Pair each speed with its own time: $50(2) + 30(3) = 190$, not $(50 + 30)(2 + 3) = 400$.",
      "每个速度配它自己的时间：$50(2) + 30(3) = 190$，不是 $(50 + 30)(2 + 3) = 400$。",
    ),
    hardWatch: t(
      "Subtract the known leg before dividing: of $190$ miles, the first leg is $100$, so the second leg is $90$ miles and at $30$ mph takes $3$ hours, not $190 \\div 30$.",
      "先减去已知的一段再相除：$190$ 英里中第一段 $100$，所以第二段 $90$ 英里，每小时 $30$ 英里需 $3$ 小时，而不是 $190 \\div 30$。",
    ),
    tip: t(
      "Each leg has its own distance, rate times time. Compute them separately and add. For $30$ miles per hour over $2$ hours, then $50$ miles per hour over $3$ hours: $60 + 150 = 210$ miles. Adding the speeds and times first and then multiplying produces a wrong total.",
      "每一段都有自己的路程，等于速度乘时间。分别计算再相加。以每小时 $30$ 英里走 $2$ 小时，再以每小时 $50$ 英里走 $3$ 小时：$60 + 150 = 210$ 英里。先把速度和时间分别相加再相乘，总数就错了。",
    ),
    hardTip: t(
      "When a total distance is given, subtract the first leg's distance to find what remains, and divide by the second speed. A trip of $200$ miles with a first leg of $2$ hours at $30$ miles per hour leaves $140$ miles; at $70$ miles per hour, it takes $2$ hours. Dividing the full total by the second speed is the trap.",
      "已知总路程时，减去第一段的路程得到剩余，再除以第二段的速度。$200$ 英里的行程，第一段以每小时 $30$ 英里走 $2$ 小时，还剩 $140$ 英里；以每小时 $70$ 英里要 $2$ 小时。用总路程除以第二段的速度就是陷阱。",
    ),
  },
  "act-exam-combining-rates": {
    intro: t(
      "One machine makes $5$ parts a minute and another makes $7$. Together they make $12$ a minute, so in $10$ minutes they make $120$.\n\nCheck: $50 + 70 = 120$.\n\nIn this lesson we combine work rates, adding the rates of people or machines working together.",
      "一台机器每分钟做 $5$ 个零件，另一台做 $7$ 个。合起来每分钟 $12$ 个，所以 $10$ 分钟做 $120$ 个。\n\n检验：$50 + 70 = 120$。\n\n本课我们合并工作效率，把一起工作的人或机器的效率相加。",
    ),
    watch: t(
      "Rates working together add; they do not multiply: $5 + 7 = 12$ parts a minute, not $35$.",
      "一起工作时效率相加，而不是相乘：每分钟 $5 + 7 = 12$ 个，不是 $35$ 个。",
    ),
    hardWatch: t(
      "When given times, add the rates $\\frac{1}{\\text{time}}$, not the times: pumps taking $3$ and $6$ hours fill $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$ tank an hour, so one tank takes $2$ hours.",
      "给出时间时要把效率 $\\frac{1}{\\text{时间}}$ 相加，而不是把时间相加：分别 $3$ 小时和 $6$ 小时注满的两台泵每小时注 $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$ 箱，所以一箱要 $2$ 小时。",
    ),
    tip: t(
      "When workers run together, their rates add. Combine the rates, then multiply by the time. Printers at $6$ and $4$ pages per minute make $10$ pages per minute together, or $150$ pages in $15$ minutes. Do not average the rates, since both work the whole time.",
      "同时工作时，速率相加。先合并速率，再乘时间。每分钟 $6$ 页和 $4$ 页的打印机，合起来每分钟 $10$ 页，$15$ 分钟共 $150$ 页。不要取平均，因为两台都工作了全部时间。",
    ),
    hardTip: t(
      "When given the times for one job, convert each to a rate, as one job per that time, then add the fractions. Pipes taking $3$ and $6$ hours have $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$ tank per hour, so $2$ hours per tank. For several tanks, multiply. Adding the times gives a much longer, wrong result.",
      "已知完成一项工作的时间时，把每个时间化为速率，即每单位时间完成几分之一，再把分数相加。需要 $3$ 小时和 $6$ 小时的水管，每小时共完成 $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$ 箱，即每箱 $2$ 小时。多个水箱就再相乘。把时间相加得到的时间长得多，是错的。",
    ),
  },
  "act-exam-finding-a-percent-in-a-mixture": {
    intro: t(
      "A $50$-ounce drink has $20$ ounces of juice, so juice is $\\frac{20}{50} = \\frac{2}{5} = 40\\%$ of it.\n\nCheck: $40\\%$ of $50$ is $0.4 \\times 50 = 20$.\n\nIn this lesson we find the percent of a mixture that one ingredient makes up.",
      "$50$ 盎司的饮料含 $20$ 盎司果汁，所以果汁占 $\\frac{20}{50} = \\frac{2}{5} = 40\\%$。\n\n检验：$50$ 的 $40\\%$ 是 $0.4 \\times 50 = 20$。\n\n本课我们求混合物中某种成分所占的百分比。",
    ),
    watch: t(
      "Divide the part by the whole, not by the rest: juice $20$ out of $50$ is $40\\%$, while $\\frac{20}{30}$ compares juice with the other $30$ ounces.",
      "部分要除以整体，而不是除以其余部分：$50$ 中果汁 $20$ 占 $40\\%$；$\\frac{20}{30}$ 是果汁与另外 $30$ 盎司之比。",
    ),
    hardWatch: t(
      "Track the amount of the ingredient, not the percents: $40$ liters at $10\\%$ and $40$ liters at $30\\%$ hold $4 + 12 = 16$ liters in $80$, which is $20\\%$, not $40\\%$.",
      "要追踪成分的量，而不是百分比：$40$ 升 $10\\%$ 和 $40$ 升 $30\\%$ 的溶液在 $80$ 升中含 $4 + 12 = 16$ 升，即 $20\\%$，不是 $40\\%$。",
    ),
    tip: t(
      "A percent is the part divided by the whole, times $100$. Identify the whole as the entire mixture, not the other ingredient. A $50$-ounce drink with $10$ ounces of syrup is $20\\%$ syrup. Dividing $10$ by the other $40$ ounces gives the ratio to the remainder, which is a different number.",
      "百分比等于部分除以整体，再乘 $100$。整体是整个混合物，不是另一种成分。$50$ 盎司的饮料含 $10$ 盎司糖浆，糖浆占 $20\\%$。用 $10$ 除以其余的 $40$ 盎司，得到的是与其余部分的比，是另一个数。",
    ),
    hardTip: t(
      "When equal volumes of two solutions are mixed, the resulting percent is the plain mean of the two percents, since each contributes the same weight. Equal amounts at $20\\%$ and $30\\%$ make $25\\%$; the volume itself does not matter. Adding the percents gives a mixture stronger than either, which is impossible.",
      "两种溶液体积相等时，混合后的百分比就是两个百分比的平均数，因为它们权重相同。等量的 $20\\%$ 和 $30\\%$ 混合得 $25\\%$；具体体积并不重要。把百分比相加得到的浓度比任何一种都高，这是不可能的。",
    ),
  },
  "act-exam-converting-a-rate": {
    intro: t(
      "$300$ feet per minute is $300 \\div 60 = 5$ feet per second, because a minute has $60$ seconds.\n\nCheck: $5$ feet each second for $60$ seconds is $300$ feet.\n\nIn this lesson we convert rates between seconds, minutes and hours.",
      "每分钟 $300$ 英尺就是每秒 $300 \\div 60 = 5$ 英尺，因为一分钟有 $60$ 秒。\n\n检验：每秒 $5$ 英尺，$60$ 秒是 $300$ 英尺。\n\n本课我们在秒、分、时之间换算速率。",
    ),
    watch: t(
      "Per smaller unit means a smaller amount: per second is $300 \\div 60 = 5$, not $300 \\times 60$.",
      "单位时间越短，数量越小：每秒是 $300 \\div 60 = 5$，不是 $300 \\times 60$。",
    ),
    hardWatch: t(
      "Convert the time to the rate's unit: $15$ bottles a minute for $2$ hours is $15 \\times 120 = 1800$ bottles; $15 \\times 2$ treats hours as minutes.",
      "把时间换成速率的单位：每分钟 $15$ 瓶、$2$ 小时是 $15 \\times 120 = 1800$ 瓶；$15 \\times 2$ 把小时当成了分钟。",
    ),
    tip: t(
      "A seconds figure is smaller than the same rate per minute, since a second is shorter. So divide by $60$. A fan moving $480$ feet each minute moves $8$ feet each second. Multiplying by $60$ instead is the wrong direction, which you can spot by the unreasonably large answer.",
      "以秒计的量比以分钟计的同一速率小，因为一秒更短。所以要除以 $60$。风扇每分钟移动 $480$ 英尺，每秒移动 $8$ 英尺。乘 $60$ 则方向错了，从答案大得离谱就能看出来。",
    ),
    hardTip: t(
      "To find a total over hours from a rate per minute, first convert the hours to minutes by multiplying by $60$, then multiply by the rate. A press printing $20$ sheets per minute for $3$ hours makes $20(180) = 3{,}600$ sheets. Forgetting to convert leaves a value $60$ times too small.",
      "由每分钟的速率求若干小时的总量，先把小时乘 $60$ 化成分钟，再乘速率。每分钟印 $20$ 张、印 $3$ 小时的印刷机，共印 $20(180) = 3{,}600$ 张。忘了换算，结果就小了 $60$ 倍。",
    ),
  },
  "act-exam-computing-a-total-from-unit-prices": {
    intro: t(
      "Pens cost $\\$3$ and notebooks $\\$5$. Then $4$ pens and $6$ notebooks cost $4(3) + 6(5) = 12 + 30 = 42$ dollars.\n\nCheck: $42 - 12 = 30$, which is $6$ notebooks at $\\$5$.\n\nIn this lesson we total purchases of several items, each at its own unit price.",
      "钢笔每支 $3$ 美元，笔记本每本 $5$ 美元。$4$ 支钢笔和 $6$ 本笔记本共 $4(3) + 6(5) = 12 + 30 = 42$ 美元。\n\n检验：$42 - 12 = 30$，正是 $6$ 本每本 $5$ 美元。\n\n本课我们计算多种物品各按单价购买的总价。",
    ),
    watch: t(
      "Each count goes with its own price: $4(3) + 6(5) = 42$, not $(3 + 5)(4 + 6) = 80$.",
      "每个数量配它自己的单价：$4(3) + 6(5) = 42$，不是 $(3 + 5)(4 + 6) = 80$。",
    ),
    hardWatch: t(
      "With three items, find three products and add them all: leaving out one item, such as $3$ folders at $\\$2$, misses $6$ dollars.",
      "有三种物品时求三个积再全部相加：漏掉一种，比如 $3$ 个每个 $2$ 美元的文件夹，就少了 $6$ 美元。",
    ),
    tip: t(
      "A total cost is the sum over items of quantity times price. Pair each count with its own price, multiply, then add. So $3$ hats at $7$ dollars and $5$ gloves at $2$ dollars cost $21 + 10 = 31$ dollars. Swapping prices and counts is the likely error.",
      "总价是各商品数量乘单价之和。每个数量配上自己的单价，相乘，再相加。所以 $3$ 顶 $7$ 美元的帽子和 $5$ 副 $2$ 美元的手套，共 $21 + 10 = 31$ 美元。把单价和数量配错是很可能的错误。",
    ),
    hardTip: t(
      "A third item adds one more product to the sum, and the method is unchanged: multiply each pair, then add all three. For $3$ at $7$ dollars, $5$ at $2$ dollars and $4$ at $6$ dollars: $21 + 10 + 24 = 55$ dollars. Leaving out the new item is the wrong total to avoid.",
      "第三种商品只是多加一个乘积，方法不变：每对分别相乘，再把三个积相加。$3$ 件 $7$ 美元、$5$ 件 $2$ 美元、$4$ 件 $6$ 美元：$21 + 10 + 24 = 55$ 美元。漏掉新增的商品就是要避开的错误总数。",
    ),
  },
  "act-exam-finding-a-total-from-repeated-amounts": {
    intro: t(
      "A bakery sells $12$ loaves a day, every day, for $3$ weeks. That is $3 \\times 7 = 21$ days, and $21 \\times 12 = 252$ loaves.\n\nCheck: each week brings $7 \\times 12 = 84$, and $84 \\times 3 = 252$.\n\nIn this lesson we total amounts that repeat by the day and by the week.",
      "面包店每天卖 $12$ 条，每天营业，共 $3$ 周。那是 $3 \\times 7 = 21$ 天，$21 \\times 12 = 252$ 条。\n\n检验：每周卖 $7 \\times 12 = 84$ 条，$84 \\times 3 = 252$。\n\n本课我们计算按天、按周重复的总量。",
    ),
    watch: t(
      "Convert weeks to days before using a daily amount: $3$ weeks at $12$ a day is $252$, not $3 \\times 12 = 36$.",
      "用每天的量之前先把周换成天：$3$ 周、每天 $12$ 条是 $252$，不是 $3 \\times 12 = 36$。",
    ),
    hardWatch: t(
      "Build one week's total first, then repeat it: $10$ pages on $5$ days plus $15$ on the weekend is $65$ a week, so $4$ weeks give $260$; the weekend pages come every week.",
      "先求出一周的总量再重复：$5$ 天每天 $10$ 页、周末再读 $15$ 页，每周 $65$ 页，$4$ 周共 $260$ 页；周末的页数每周都有。",
    ),
    tip: t(
      "Find how many days there are first, then multiply by the daily amount. A shop open $5$ days a week for $3$ weeks is open $15$ days, so at $8$ items a day it sells $120$ items. Multiplying the daily amount by the weeks alone misses the days per week.",
      "先求出天数，再乘每天的量。每周营业 $5$ 天、持续 $3$ 周的商店，共营业 $15$ 天，每天卖 $8$ 件就是 $120$ 件。只把每天的量乘周数，就漏了每周的天数。",
    ),
    hardTip: t(
      "Build a one-week total first: the daily amount times the days, plus any weekly extra. Then multiply by the weeks. With $6$ pages on $5$ days and $9$ extra each week, a week has $39$ pages, so $3$ weeks have $117$. Counting the weekly extra only once is the trap.",
      "先算出一周的总量：每天的量乘天数，再加上每周额外的量。然后乘周数。每周 $5$ 天、每天 $6$ 页，每周另加 $9$ 页，一周共 $39$ 页，$3$ 周共 $117$ 页。额外的量只算一次就是陷阱。",
    ),
  },
  "act-exam-computing-a-cost-from-a-unit-rate": {
    intro: t(
      "$4$ pounds of apples cost $\\$12$, so one pound costs $12 \\div 4 = 3$ dollars and $7$ pounds cost $21$ dollars.\n\nCheck: $\\frac{12}{4} = \\frac{21}{7} = 3$.\n\nIn this lesson we find a unit rate and use it, also when a flat fee is part of the bill.",
      "$4$ 磅苹果 $12$ 美元，所以每磅 $12 \\div 4 = 3$ 美元，$7$ 磅 $21$ 美元。\n\n检验：$\\frac{12}{4} = \\frac{21}{7} = 3$。\n\n本课我们求单位率并使用它，包括账单中含固定费用的情形。",
    ),
    watch: t(
      "Find the price of one unit first: $7$ pounds cost $7 \\times 3 = 21$, not $7 \\times 12$.",
      "先求一个单位的价格：$7$ 磅是 $7 \\times 3 = 21$，不是 $7 \\times 12$。",
    ),
    hardWatch: t(
      "Take out a flat fee before finding the rate: a $\\$30$ fee and $2$ hours costing $\\$110$ leave $80$ for $2$ hours, so $\\$40$ an hour; the fee is charged once on any job.",
      "求速率前先去掉固定费：固定费 $30$ 美元、$2$ 小时共 $110$ 美元，剩 $80$ 美元对应 $2$ 小时，即每小时 $40$ 美元；任何工作固定费只收一次。",
    ),
    tip: t(
      "Find the unit price by dividing the total cost by the number of units, then multiply by the new amount. If $5$ kilograms cost $40$ dollars, one kilogram costs $8$ dollars, and $3$ kilograms cost $24$ dollars. Comparing units directly with a ratio gives the same answer.",
      "用总价除以单位数，得到单价，再乘新的数量。若 $5$ 千克花 $40$ 美元，每千克就是 $8$ 美元，$3$ 千克花 $24$ 美元。直接用比例比较数量，结果也一样。",
    ),
    hardTip: t(
      "A flat fee is charged once and does not scale. Subtract it, divide by the hours for the rate, then rebuild the new cost with the fee. With a $20$-dollar fee and $3$ hours totalling $110$ dollars, the rate is $30$, so $5$ hours cost $170$ dollars. Scaling the whole total counts the fee too often.",
      "固定费用只收一次，不按比例变化。先减去它，除以小时数得到每小时费率，再把新费用连同固定费用一起算出来。固定费 $20$ 美元、$3$ 小时共 $110$ 美元，费率是 $30$，所以 $5$ 小时花 $170$ 美元。按比例放大总价，就把固定费算多了。",
    ),
  },
  "act-exam-finding-a-remaining-amount": {
    intro: t(
      "A student has $\\$250$ and buys $3$ shirts at $\\$18$. The shirts cost $54$, so $250 - 54 = 196$ dollars are left.\n\nCheck: $196 + 54 = 250$.\n\nIn this lesson we find what remains after several purchases.",
      "学生有 $250$ 美元，买 $3$ 件衬衫，每件 $18$ 美元。衬衫共 $54$ 美元，所以剩 $250 - 54 = 196$ 美元。\n\n检验：$196 + 54 = 250$。\n\n本课我们求几次购买之后剩下的量。",
    ),
    watch: t(
      "The question asks for what is left, not what was spent: $196$, not $54$.",
      "题目问的是剩下的，不是花掉的：答案是 $196$，不是 $54$。",
    ),
    hardWatch: t(
      "Subtract every purchase: after $3$ shirts at $\\$18$ and $2$ caps at $\\$7$, $250 - 54 - 14 = 182$ dollars remain.",
      "每次购买都要减去：买 $3$ 件每件 $18$ 美元的衬衫和 $2$ 顶每顶 $7$ 美元的帽子后，剩 $250 - 54 - 14 = 182$ 美元。",
    ),
    tip: t(
      "Money left equals the starting amount minus the spending, and spending is the count times the price. Starting from $100$ dollars with $6$ books at $5$ dollars each, the spending is $30$ dollars and $70$ dollars remain. Reporting the spending instead of the remainder is the trap.",
      "剩余的钱等于起始金额减去花费，花费等于数量乘单价。从 $100$ 美元开始，买 $6$ 本每本 $5$ 美元的书，花 $30$ 美元，剩 $70$ 美元。把花费当作剩余就是陷阱。",
    ),
    hardTip: t(
      "With two kinds of purchase, find both costs, add them, then subtract once from the start. Starting from $100$ dollars, $6$ items at $5$ dollars and $3$ items at $7$ dollars cost $51$ dollars, leaving $49$ dollars. Deducting just one kind of item is an incomplete answer.",
      "有两种购买时，求出两种花费，相加，再从起始金额中减一次。从 $100$ 美元开始，$6$ 件 $5$ 美元和 $3$ 件 $7$ 美元共花 $51$ 美元，剩 $49$ 美元。只减一种商品的花费，答案就不完整。",
    ),
  },
  "act-exam-comparing-two-totals": {
    intro: t(
      "Plan $A$ costs $\\$9$ a month and plan $B$ costs $\\$20$. Over $6$ months plan $B$ costs $(20 - 9) \\times 6 = 66$ dollars more.\n\nCheck: $120 - 54 = 66$.\n\nIn this lesson we compare two totals built from monthly charges and start fees.",
      "方案 $A$ 每月 $9$ 美元，方案 $B$ 每月 $20$ 美元。$6$ 个月方案 $B$ 多花 $(20 - 9) \\times 6 = 66$ 美元。\n\n检验：$120 - 54 = 66$。\n\n本课我们比较由月费和开通费构成的两个总额。",
    ),
    watch: t(
      "The difference over several months is the monthly difference times the months: $11 \\times 6 = 66$, not $11$.",
      "几个月的差额是每月差额乘月数：$11 \\times 6 = 66$，不是 $11$。",
    ),
    hardWatch: t(
      "Build both totals with their fees before subtracting: $\\$40 + 10(5) = 90$ against $\\$15 + 18(5) = 105$ differ by $15$; the monthly difference alone, $40$, is wrong.",
      "相减前先把两边连同开通费的总额算出：$40 + 10(5) = 90$ 与 $15 + 18(5) = 105$ 相差 $15$；只看月费差 $40$ 是错的。",
    ),
    tip: t(
      "When both plans last the same time, the total difference is the difference in the rate times the period. For $5$ and $12$ dollars a month over $6$ months, the gap is $7(6) = 42$ dollars. You may also compute both totals and subtract. Giving a single total leaves the comparison undone.",
      "两个方案时间相同时，总差额等于费率之差乘时长。每月 $5$ 和 $12$ 美元，$6$ 个月的差额是 $7(6) = 42$ 美元。也可以求出两个总额再相减。只给出一个总额，比较就没完成。",
    ),
    hardTip: t(
      "With start fees, compute each total as fee plus monthly cost times months, then subtract the smaller from the larger. Plans with fees $30$ and $6$ and rates $5$ and $10$ dollars over $6$ months total $60$ and $66$, a gap of $6$ dollars. Ignoring the fees gives only the monthly gap.",
      "有起始费用时，每个总额等于起始费加月费乘月数，再用较大的减去较小的。起始费 $30$ 和 $6$、月费 $5$ 和 $10$ 美元，$6$ 个月的总额是 $60$ 和 $66$，差 $6$ 美元。忽略起始费只能得到月费部分的差。",
    ),
  },
  "act-exam-finding-a-net-cost-or-profit": {
    intro: t(
      "A vendor buys $20$ items at $\\$4$ and sells them at $\\$11$. Each item earns $11 - 4 = 7$, so the profit is $20 \\times 7 = 140$ dollars.\n\nCheck: sales $220$ minus cost $80$ is $140$.\n\nIn this lesson we find profit from costs, prices, fees and discounts.",
      "小贩以每件 $4$ 美元买入 $20$ 件，每件卖 $11$ 美元。每件赚 $11 - 4 = 7$，所以利润 $20 \\times 7 = 140$ 美元。\n\n检验：销售额 $220$ 减成本 $80$ 是 $140$。\n\n本课我们由成本、售价、费用和折扣求利润。",
    ),
    watch: t(
      "Profit is sales minus costs: $220$ in sales is not the profit until the $80$ of cost is taken away.",
      "利润是销售额减成本：$220$ 的销售额要减去 $80$ 的成本才是利润。",
    ),
    hardWatch: t(
      "Apply the discount to the price before selling, and subtract every cost: $40$ items listed at $\\$20$ less $25\\%$ sell at $\\$15$; with cost $\\$6$ each and a $\\$50$ fee, the profit is $600 - 240 - 50 = 310$.",
      "先在售价上打折再卖，并减去所有成本：$40$ 件标价 $20$ 美元减 $25\\%$，每件卖 $15$ 美元；每件成本 $6$ 美元、摊位费 $50$ 美元，利润是 $600 - 240 - 50 = 310$。",
    ),
    tip: t(
      "Profit is revenue minus cost. When each item has the same prices, multiply the profit per item by the number sold. Buying at $3$ dollars and selling at $8$ dollars earns $5$ dollars per item, so $20$ items earn $100$ dollars. Using only the sale price ignores what was paid.",
      "利润等于收入减成本。每件价格相同时，用每件利润乘卖出的数量。$3$ 美元买入、$8$ 美元卖出，每件赚 $5$ 美元，$20$ 件赚 $100$ 美元。只用售价就忽略了进货的花费。",
    ),
    hardTip: t(
      "Find the sale price after the discount, multiply it by the quantity for revenue, then subtract both the item cost and any fixed fee. At a list price of $50$ dollars less $20\\%$, each sells for $40$ dollars; $10$ items that cost $5$ dollars each with a $30$-dollar fee earn $400 - 50 - 30 = 320$ dollars.",
      "先求折后售价，乘数量得收入，再减去商品成本和固定费用。标价 $50$ 美元打八折（减 $20\\%$），每件卖 $40$ 美元；$10$ 件、每件成本 $5$ 美元、固定费 $30$ 美元，利润为 $400 - 50 - 30 = 320$ 美元。",
    ),
  },
  "act-exam-computing-overtime-pay": {
    intro: t(
      "A worker earns $\\$16$ an hour for $40$ hours and time-and-a-half after that. For $45$ hours: $40(16) = 640$, plus $5$ hours at $\\$24$, which is $120$, for $760$ dollars.\n\nCheck: all $45$ hours at $\\$16$ give $720$, and the extra half-rate on $5$ hours adds $5 \\times 8 = 40$.\n\nIn this lesson we compute pay with an overtime rate and work back from pay to hours.",
      "工人前 $40$ 小时每小时 $16$ 美元，之后按 $1.5$ 倍。工作 $45$ 小时：$40(16) = 640$，加上 $5$ 小时每小时 $24$ 美元即 $120$，共 $760$ 美元。\n\n检验：$45$ 小时都按 $16$ 美元是 $720$，$5$ 小时多出的半倍再加 $5 \\times 8 = 40$。\n\n本课我们计算含加班费率的工资，并由工资倒推工时。",
    ),
    watch: t(
      "Only the hours past $40$ earn the higher rate: $45$ hours at $\\$16$ with time-and-a-half pay $760$, not $45 \\times 24$.",
      "只有超过 $40$ 小时的部分按高费率：每小时 $16$ 美元、加班 $1.5$ 倍，$45$ 小时是 $760$，不是 $45 \\times 24$。",
    ),
    hardWatch: t(
      "To find hours, remove the regular pay and divide by the overtime rate: $\\$732$ with $35$ hours at $\\$12$ leaves $312$ at $\\$24$, so $13$ overtime hours and $48$ in all.",
      "求工时时先减去正常工资，再除以加班费率：$732$ 美元中 $35$ 小时每小时 $12$ 美元，剩 $312$，按每小时 $24$ 美元是 $13$ 小时加班，共 $48$ 小时。",
    ),
    tip: t(
      "Split the hours into regular and extra. Time-and-a-half means $1.5$ times the base wage, for the extra hours only. At $10$ dollars an hour with a $35$-hour threshold, $38$ hours pay $350 + 3(15) = 395$ dollars. Paying all hours at the higher rate is the classic error.",
      "把工时分成正常工时和加班工时。一倍半工资指基本工资的 $1.5$ 倍，只适用于加班工时。每小时 $10$ 美元、门槛 $35$ 小时，$38$ 小时的工资是 $350 + 3(15) = 395$ 美元。所有工时都按高费率算是典型错误。",
    ),
    hardTip: t(
      "To find the hours from the pay, reverse the process: subtract regular pay for the threshold hours, divide the rest by the overtime rate, and add the threshold back. At $10$ dollars for $35$ hours, then double: total pay $430$ leaves $80$, which is $4$ overtime hours, so $39$ hours in all.",
      "由工资求工时，要把过程倒过来：减去门槛工时的正常工资，余额除以加班费率，再把门槛工时加回去。前 $35$ 小时每小时 $10$ 美元，之后加倍：总工资 $430$，余 $80$，即加班 $4$ 小时，共 $39$ 小时。",
    ),
  },
  "act-exam-finding-a-unit-amount": {
    intro: t(
      "$6$ identical tickets cost $\\$54$, so one ticket costs $54 \\div 6 = 9$ dollars.\n\nCheck: $6 \\times 9 = 54$.\n\nIn this lesson we find the amount for one unit, also after removing a fee.",
      "$6$ 张相同的票共 $54$ 美元，所以一张 $54 \\div 6 = 9$ 美元。\n\n检验：$6 \\times 9 = 54$。\n\n本课我们求一个单位的量，包括先去掉手续费的情形。",
    ),
    watch: t(
      "Share a total by dividing: $54$ for $6$ tickets is $9$ each, not $54 - 6$.",
      "平分总价要用除法：$6$ 张共 $54$ 美元，每张 $9$ 美元，不是 $54 - 6$。",
    ),
    hardWatch: t(
      "Remove a one-time fee before dividing: $6$ tickets and a $\\$4$ fee for $\\$58$ means $54$ for the tickets, so $3$ tickets cost $27$, without the fee.",
      "相除前先去掉一次性的手续费：$6$ 张票加 $4$ 美元手续费共 $58$ 美元，票价是 $54$，所以 $3$ 张是 $27$ 美元，不含手续费。",
    ),
    tip: t(
      "Dividing a total by the number of identical items gives the amount for one. If $6$ matching pens cost $18$ dollars together, one pen costs $3$ dollars. Multiplying instead gives a larger total, which cannot be the price of a single item, and this check quickly rejects that option.",
      "用总量除以相同物品的数量，就得到一件的量。$6$ 支相同的笔共 $18$ 美元，一支就是 $3$ 美元。做乘法会得到更大的总数，不可能是单件的价格，用这一点可以快速排除这个选项。",
    ),
    hardTip: t(
      "A one-time fee sits outside the unit price, so remove it before dividing, then scale to the new quantity. If $5$ tickets plus a $4$-dollar fee cost $29$ dollars, one ticket is $5$ dollars and $10$ tickets cost $50$ dollars. The fee is not doubled, and it is not part of the requested tickets.",
      "一次性费用不包含在单价中，所以要先去掉再除，然后按新的数量放大。$5$ 张票加 $4$ 美元手续费共 $29$ 美元，一张票是 $5$ 美元，$10$ 张票是 $50$ 美元。手续费不会加倍，也不属于所求的票价。",
    ),
  },
  "act-exam-finding-a-fractional-part-of-a-whole": {
    intro: t(
      "To find $\\frac{3}{5}$ of $40$, find one fifth, $40 \\div 5 = 8$, and take three of them: $3 \\times 8 = 24$.\n\nCheck: $\\frac{3 \\times 40}{5} = \\frac{120}{5} = 24$.\n\nIn this lesson we find a fraction of a number and find the whole from a fractional part.",
      "求 $40$ 的 $\\frac{3}{5}$，先求五分之一 $40 \\div 5 = 8$，再取三份：$3 \\times 8 = 24$。\n\n检验：$\\frac{3 \\times 40}{5} = \\frac{120}{5} = 24$。\n\n本课我们求一个数的几分之几，以及由部分求整体。",
    ),
    watch: t(
      "Multiply by the numerator and divide by the denominator: $\\frac{3}{5}$ of $40$ is $24$; $8$ is only one fifth.",
      "乘分子并除以分母：$40$ 的 $\\frac{3}{5}$ 是 $24$；$8$ 只是五分之一。",
    ),
    hardWatch: t(
      "To find the whole, undo the fraction: if $\\frac{3}{5}$ of a number is $24$, one part is $8$ and the number is $5 \\times 8 = 40$; multiplying $24$ by $\\frac{3}{5}$ goes the wrong way.",
      "求整体要还原分数：若一个数的 $\\frac{3}{5}$ 是 $24$，一份是 $8$，这个数是 $5 \\times 8 = 40$；用 $24$ 乘 $\\frac{3}{5}$ 方向反了。",
    ),
    tip: t(
      "Taking a fraction of a number means multiplying: divide by the denominator, then multiply by the numerator. For $\\frac{5}{4}$ of $20$: one fourth is $5$, so the result is $25$. With the numerator above the denominator, the result exceeds the original number, which is a useful check.",
      "求一个数的几分之几就是做乘法：除以分母，再乘分子。$20$ 的 $\\frac{5}{4}$：四分之一是 $5$，结果是 $25$。分子大于分母时，结果比原数大，这是个有用的检查。",
    ),
    hardTip: t(
      "If a fraction of an unknown number is given, divide by the fraction, equivalently multiply by its reciprocal. If $\\frac{5}{4}$ of a number is $30$: one share is $6$, and four shares make $24$. Multiplying by $\\frac{5}{4}$ again goes the wrong way and yields a number that is too large.",
      "已知一个未知数的几分之几时，要除以这个分数，也就是乘它的倒数。若某数的 $\\frac{5}{4}$ 是 $30$：一份是 $6$，四份是 $24$。再乘 $\\frac{5}{4}$ 是方向错了，得到的数太大。",
    ),
  },
  "act-exam-applying-successive-fractions": {
    intro: t(
      "A class has $60$ students; $\\frac{1}{4}$ walk, and $\\frac{1}{3}$ of the walkers walk with a friend. That is $15$ walkers and $5$ with a friend.\n\nCheck: $\\frac{1}{3} \\times \\frac{1}{4} = \\frac{1}{12}$, and $\\frac{60}{12} = 5$.\n\nIn this lesson we apply one fraction after another, each to the amount left by the step before.",
      "班里有 $60$ 名学生；$\\frac{1}{4}$ 走路上学，走路的人中 $\\frac{1}{3}$ 与朋友同行。那是 $15$ 人走路，$5$ 人与朋友同行。\n\n检验：$\\frac{1}{3} \\times \\frac{1}{4} = \\frac{1}{12}$，$\\frac{60}{12} = 5$。\n\n本课我们连续应用分数，每次都作用于上一步留下的量。",
    ),
    watch: t(
      "Each fraction applies to the group named: $\\frac{1}{3}$ of the walkers is $5$, not $\\frac{1}{3}$ of the class, $20$.",
      "每个分数作用于题中指定的那一组：走路的人的 $\\frac{1}{3}$ 是 $5$，不是全班的 $\\frac{1}{3}$ 即 $20$。",
    ),
    hardWatch: t(
      "Spend from what remains: from $\\$120$, spending $\\frac{1}{4}$ leaves $90$, and then spending $\\frac{1}{3}$ of that, $30$, leaves $60$.",
      "从剩余部分中花：$120$ 美元花掉 $\\frac{1}{4}$ 剩 $90$，再花掉剩余部分的 $\\frac{1}{3}$ 即 $30$，剩 $60$。",
    ),
    tip: t(
      "A fraction of a fraction of a group means multiplying them all. If $\\frac{1}{3}$ of $120$ members swim, and $\\frac{1}{4}$ of those swimmers race, then $\\frac{1}{4} \\cdot \\frac{1}{3} \\cdot 120 = 10$ members race. Taking the second fraction of the entire group ignores the phrase of those.",
      "一组的几分之几的几分之几，就是把它们全部相乘。$120$ 名成员的 $\\frac{1}{3}$ 游泳，这些人的 $\\frac{1}{4}$ 参加比赛，则有 $\\frac{1}{4} \\cdot \\frac{1}{3} \\cdot 120 = 10$ 人。把第二个分数用到全体，就忽略了“这些人中”的说法。",
    ),
    hardTip: t(
      "When spending happens in stages, compute what remains after each stage, and take the next fraction from that. From $120$ dollars, spending $\\frac{1}{3}$ leaves $80$; spending $\\frac{1}{4}$ of the remainder leaves $60$ dollars. Taking both fractions of the original gives a different and incorrect balance.",
      "分阶段花钱时，算出每一阶段后的剩余，下一个分数都用这个剩余来算。从 $120$ 美元开始，花掉 $\\frac{1}{3}$ 剩 $80$；再花掉剩余的 $\\frac{1}{4}$，剩 $60$ 美元。两个分数都用原金额计算，得到的余额不同，是错的。",
    ),
  },
  "act-exam-packing-into-whole-groups": {
    intro: t(
      "To carry $50$ people in vans of $8$: $50 \\div 8 = 6$ remainder $2$, and the $2$ left over need a seventh van.\n\nCheck: $7$ vans hold up to $56$, while $6$ hold only $48$.\n\nIn this lesson we use quotients and remainders and decide whether to round up or down.",
      "用每辆坐 $8$ 人的车运 $50$ 人：$50 \\div 8 = 6$ 余 $2$，剩下的 $2$ 人还需第七辆。\n\n检验：$7$ 辆最多坐 $56$ 人，而 $6$ 辆只能坐 $48$ 人。\n\n本课我们使用商和余数，并判断该进一还是舍去。",
    ),
    watch: t(
      "When everyone must be carried, round up: $50$ people in vans of $8$ need $7$ vans, not $6$.",
      "当每个人都必须运走时要进一：$50$ 人、每车 $8$ 人需要 $7$ 辆，不是 $6$ 辆。",
    ),
    hardWatch: t(
      "When only full groups count, round down and report the remainder: $50$ cookies in boxes of $8$ fill $6$ boxes with $2$ left.",
      "只算装满的组时要舍去，并写出余数：$50$ 块饼干每盒 $8$ 块，装满 $6$ 盒，剩 $2$ 块。",
    ),
    tip: t(
      "To carry everyone, divide and round up, because a partly full group still needs a vehicle. With $5$ seats per car and $22$ people: $22 = 5(4) + 2$, so $5$ cars are needed. Ignoring the remainder leaves people behind, and this common rounding down is the trap.",
      "要把所有人都运走，就除后向上取整，因为没坐满也需要一辆车。每辆车 $5$ 个座位、$22$ 人：$22 = 5(4) + 2$，所以需要 $5$ 辆车。忽略余数就会有人被落下，这种向下取整是常见的陷阱。",
    ),
    hardTip: t(
      "Full groups use the quotient, rounded down, and the leftovers are the remainder. Write the number as divisor times quotient plus remainder. For $38$ eggs in cartons of $6$: $38 = 6(6) + 2$, so $6$ cartons and $2$ eggs left. The remainder is a count of items, not a decimal part.",
      "满的组数是商（向下取整），剩下的是余数。把这个数写成除数乘商加余数。$38$ 个鸡蛋、每盒 $6$ 个：$38 = 6(6) + 2$，所以是 $6$ 盒，剩 $2$ 个。余数是物品的个数，不是小数部分。",
    ),
  },
  "act-exam-finding-counts-from-waste-and-limits": {
    intro: t(
      "A $24$-foot board cuts into $24 \\div 3 = 8$ pieces of $3$ feet, so $5$ boards give $40$ pieces.\n\nCheck: $40$ pieces of $3$ feet use $120$ feet, which is $5 \\times 24$.\n\nIn this lesson we count what can be made after cutting, removing waste and filling containers.",
      "$24$ 英尺的木板切成 $24 \\div 3 = 8$ 段 $3$ 英尺，所以 $5$ 块木板出 $40$ 段。\n\n检验：$40$ 段每段 $3$ 英尺共 $120$ 英尺，正是 $5 \\times 24$。\n\n本课我们计算经过切割、剔除废品和装箱之后能得到的数量。",
    ),
    watch: t(
      "Find the count from one board, then multiply by the boards: $8 \\times 5 = 40$, not $8 + 5$.",
      "先求一块木板的段数，再乘木板数：$8 \\times 5 = 40$，不是 $8 + 5$。",
    ),
    hardWatch: t(
      "Remove the waste before filling containers, and count only full ones: $600$ parts with $20\\%$ waste leave $480$, and crates of $7$ hold $68$ full crates with $4$ left over.",
      "先剔除废品再装箱，并且只算装满的箱：$600$ 个零件、废品 $20\\%$，剩 $480$ 个，每箱 $7$ 个可装满 $68$ 箱，剩 $4$ 个。",
    ),
    tip: t(
      "Find how many pieces one unit gives by dividing, then multiply by the number of units. A $12$-foot pipe gives $4$ pieces of $3$ feet, so $5$ pipes give $20$ pieces. Dividing by the pipe count instead, or stopping after a single pipe, gives the wrong numbers.",
      "用除法求出一个单位能截成几段，再乘单位数。$12$ 英尺的管子能截成 $4$ 段 $3$ 英尺的管段，所以 $5$ 根管子共 $20$ 段。改为除以管子数，或者只算一根就停下，都得到错误的数。",
    ),
    hardTip: t(
      "Remove the waste first: a rejected percent means keeping the rest. Then divide the good items by the group size and drop any remainder, since only full groups count. With $500$ items, $20\\%$ rejected and crates of $3$, there are $400$ good items and $133$ full crates. Taking the rejected share itself is the trap.",
      "先去掉废品：被拒的百分比意味着保留其余部分。再用合格品数除以每组的数量，舍去余数，因为只算满组。$500$ 件、$20\\%$ 被拒、每箱 $3$ 件：合格品 $400$ 件，满箱 $133$ 箱。把被拒的那部分当作合格品就是陷阱。",
    ),
  },
  "act-exam-combining-segments-of-a-trip": {
    intro: t(
      "A route has legs of $12$, $35$ and $28$ miles, so its length is $12 + 35 + 28 = 75$ miles.\n\nCheck: adding in another order, $28 + 35 + 12 = 75$.\n\nIn this lesson we combine the legs of a trip into a total distance and a total time.",
      "路线分为 $12$、$35$、$28$ 英里三段，总长 $12 + 35 + 28 = 75$ 英里。\n\n检验：换个顺序相加，$28 + 35 + 12 = 75$。\n\n本课我们把行程的各段合并为总距离和总时间。",
    ),
    watch: t(
      "Include every leg: leaving out the $28$-mile leg gives $47$, not the route's length.",
      "每一段都要算上：漏掉 $28$ 英里的一段得 $47$，不是路线的总长。",
    ),
    hardWatch: t(
      "Total the distance, then divide by the speed: legs of $30$, $45$ and $15$ miles at $3$ miles a minute take $90 \\div 3 = 30$ minutes; $90$ is a distance.",
      "先求总距离再除以速度：$30$、$45$、$15$ 英里三段、每分钟 $3$ 英里，需 $90 \\div 3 = 30$ 分钟；$90$ 是距离。",
    ),
    tip: t(
      "A total route is just the sum of its parts. Add the legs in any convenient order, pairing numbers that make round tens. For legs of $25$, $15$ and $42$ miles: $25 + 15 = 40$, then $82$ miles. Every leg must be included; leaving one out produces a smaller wrong total.",
      "总路程就是各部分之和。按方便的顺序相加，把能凑成整十的数配对。路段 $25$、$15$ 和 $42$ 英里：$25 + 15 = 40$，再得 $82$ 英里。每一段都要算上；漏掉一段就得到较小的错误总数。",
    ),
    hardTip: t(
      "To get time, add the legs, then divide by the rate. Note the rate's unit: miles per minute gives minutes, not hours. For legs totalling $120$ miles at $2$ miles per minute, the route takes $60$ minutes. Dividing just one leg, or multiplying by the rate, gives an incorrect time.",
      "要求时间，把各段相加，再除以速度。注意速度的单位：每分钟英里数得到的是分钟，不是小时。总长 $120$ 英里、每分钟 $2$ 英里，路线要 $60$ 分钟。只除一段，或者乘了速度，时间就错了。",
    ),
  },
  "act-exam-identifying-a-necessary-conclusion": {
    intro: t(
      "Every member of a choir sings, and Lee is a member, so Lee sings.\n\nCheck: the conclusion uses only the two given facts.\n\nIn this lesson we decide which statements must follow from the given facts and which only might be true.",
      "合唱团的每个成员都唱歌，Lee 是成员，所以 Lee 唱歌。\n\n检验：结论只用了题中给出的两条事实。\n\n本课我们判断哪些说法必然由已知事实推出，哪些只是可能成立。",
    ),
    watch: t(
      "Do not reverse the rule: every member sings does not mean every singer is a member.",
      "不要把规则倒过来：每个成员都唱歌，不等于每个唱歌的人都是成员。",
    ),
    hardWatch: t(
      "A multiple of $12$ is a multiple of every factor of $12$, such as $4$ and $6$, but not always of $24$ or $13$: $36$ is a multiple of $12$ but of neither.",
      "$12$ 的倍数也是 $12$ 的每个因数（如 $4$ 和 $6$）的倍数，但不一定是 $24$ 或 $13$ 的倍数：$36$ 是 $12$ 的倍数，却不是这两个数的倍数。",
    ),
    tip: t(
      "A statement about every member applies to each individual in that group, and to nobody else. If every singer in a choir reads music and Kim is a singer, then Kim reads music. It does not follow that everyone who reads music sings, nor anything about those outside the group. Pick the direct conclusion.",
      "关于每个成员的陈述，适用于该组中的每个人，但不涉及别人。若合唱团每位歌手都识谱，Kim 是歌手，则 Kim 识谱。但不能推出识谱的人都唱歌，也不能推出关于组外的人的任何结论。选择直接得出的结论。",
    ),
    hardTip: t(
      "A must-be-true statement holds for every possible number, so test each option with several examples. Divisibility passes to factors: a multiple of $6$ is also a multiple of $2$ and $3$. It need not be a multiple of $12$, as $18$ shows. One counterexample is enough to eliminate an option.",
      "必然成立的结论对每个可能的数都成立，所以用几个例子检验各选项。整除性会传给因数：$6$ 的倍数也是 $2$ 和 $3$ 的倍数。但不一定是 $12$ 的倍数，$18$ 就是反例。一个反例就足以排除一个选项。",
    ),
  },
  "act-exam-finding-a-value-from-a-mean": {
    intro: t(
      "Scores of $70$, $78$ and $75$ and a mean of $76$ after four tests: the four must total $4 \\times 76 = 304$, so the fourth is $304 - 223 = 81$.\n\nCheck: $\\frac{223 + 81}{4} = \\frac{304}{4} = 76$.\n\nIn this lesson we use the total behind a mean to find a missing or removed value.",
      "成绩 $70$、$78$、$75$，第四次考试后平均 $76$：四次总分必须是 $4 \\times 76 = 304$，所以第四次是 $304 - 223 = 81$。\n\n检验：$\\frac{223 + 81}{4} = \\frac{304}{4} = 76$。\n\n本课我们用平均数背后的总和求出缺少的或被去掉的值。",
    ),
    watch: t(
      "Work with totals, not means: the missing score is $4 \\times 76 - 223 = 81$, not $76$.",
      "要用总和而不是平均数：缺少的成绩是 $4 \\times 76 - 223 = 81$，不是 $76$。",
    ),
    hardWatch: t(
      "Compare the totals before and after: $6$ numbers with mean $50$ total $300$, and after one is removed $5$ numbers with mean $46$ total $230$, so the removed number is $70$.",
      "比较前后两个总和：$6$ 个数平均 $50$，总和 $300$；去掉一个后 $5$ 个数平均 $46$，总和 $230$，所以去掉的数是 $70$。",
    ),
    tip: t(
      "The mean times the number of values gives the total the values must reach. Subtract the known ones for the missing value. If $3$ scores of $80$, $70$ and $90$ and a fourth have mean $85$, the total is $340$, so the fourth is $100$. Averaging the mean with the known scores is the wrong move.",
      "平均数乘个数，得到这些值必须达到的总和。减去已知值，就得到缺失的值。$80$、$70$、$90$ 和第四个分数的平均数为 $85$ 时，总和是 $340$，所以第四个是 $100$。把平均数与已知分数再平均是错的。",
    ),
    hardTip: t(
      "When a value is removed, compare two totals: the old mean times the old count, and the new mean times the new count. Their difference is the removed value. With $4$ numbers averaging $10$, and $3$ left averaging $8$: $40 - 24 = 16$. Subtracting the means alone gives only their change.",
      "去掉一个值时，比较两个总和：原平均数乘原个数，新平均数乘新个数。它们的差就是去掉的值。$4$ 个数平均 $10$，剩下 $3$ 个平均 $8$：$40 - 24 = 16$。只把平均数相减，得到的只是平均数的变化。",
    ),
  },
  "act-exam-finding-a-difference-of-center-measures": {
    intro: t(
      "The median of $9, 3, 7, 4, 12$ is found by sorting: $3, 4, 7, 9, 12$, and the middle value is $7$.\n\nCheck: two values lie below $7$ and two above it.\n\nIn this lesson we find medians and means and see how a change in the data moves each one.",
      "求 $9, 3, 7, 4, 12$ 的中位数先排序：$3, 4, 7, 9, 12$，中间的数是 $7$。\n\n检验：有两个数小于 $7$，两个数大于它。\n\n本课我们求中位数和平均数，并看数据变化如何影响它们。",
    ),
    watch: t(
      "Sort before taking the middle: the median of $9, 3, 7, 4, 12$ is $7$, the middle of the sorted list, not the middle of the list as written.",
      "取中间值前先排序：$9, 3, 7, 4, 12$ 的中位数是排序后中间的 $7$，不是原列表中间位置的数。",
    ),
    hardWatch: t(
      "Raising the largest value by $15$ leaves the median alone but raises the total by $15$, so the mean of $5$ values rises by $\\frac{15}{5} = 3$.",
      "把最大值增加 $15$ 不改变中位数，但总和增加 $15$，所以 $5$ 个数的平均数增加 $\\frac{15}{5} = 3$。",
    ),
    tip: t(
      "The median is the middle value after sorting. Put the numbers in order, then pick the centre. For $8, 2, 6, 3, 10$: sorted, they are $2, 3, 6, 8, 10$, so the median is $6$. Taking the middle number of the unsorted list is the mistake exam options reward.",
      "中位数是排序后位于中间的值。把数排好序，再取中间的。对 $8, 2, 6, 3, 10$：排序后是 $2, 3, 6, 8, 10$，中位数是 $6$。在未排序的列表中取中间的数，是选项所利用的错误。",
    ),
    hardTip: t(
      "Raising the largest value lifts the total by that amount, so the mean grows by the amount over the count. The median stays, as the order in the middle does not change. Increasing the top of $5$ values by $10$ raises the mean by $2$. Reporting the full increase forgets to share it out.",
      "提高最大值使总和增加相同的量，所以平均数增加的是这个量除以个数。中位数不变，因为中间的顺序没有变。$5$ 个值中最大的增加 $10$，平均数增加 $2$。报告全部增量就忘了要平摊。",
    ),
  },
  "act-exam-finding-the-area-of-a-square": {
    intro: t(
      "A square with side $9$ has area $9 \\times 9 = 81$.\n\nCheck: $81 \\div 9 = 9$, the side.\n\nIn this lesson we find the area of a square from its side, and from its perimeter.",
      "边长 $9$ 的正方形面积是 $9 \\times 9 = 81$。\n\n检验：$81 \\div 9 = 9$，正是边长。\n\n本课我们由边长以及由周长求正方形的面积。",
    ),
    watch: t(
      "Area squares the side; perimeter multiplies it by $4$: side $9$ gives area $81$ and perimeter $36$.",
      "面积是边长的平方，周长是边长乘 $4$：边长 $9$ 得面积 $81$，周长 $36$。",
    ),
    hardWatch: t(
      "From a perimeter, find the side first: perimeter $48$ means side $12$ and area $144$; squaring $48$ is wrong.",
      "已知周长时先求边长：周长 $48$ 即边长 $12$，面积 $144$；把 $48$ 平方是错的。",
    ),
    tip: t(
      "A square's area is its side times itself: $A = s^2$. For side $9$: $A = 81$. Doubling the side confuses squaring with multiplying by $2$, and $4s$ is the perimeter, not the area. Area is reported in square units.",
      "正方形的面积是边长乘自身：$A = s^2$。边长为 $9$ 时：$A = 81$。把边长加倍是把平方和乘 $2$ 弄混了，$4s$ 是周长，不是面积。面积用平方单位表示。",
    ),
    hardTip: t(
      "From a perimeter, divide by $4$ for the side, since all four sides are equal, then square it. A perimeter of $36$ means a side of $9$ and an area of $81$. Squaring the perimeter directly, or giving the side as the final answer, misses a step.",
      "由周长求面积，先除以 $4$ 得边长，因为四条边相等，再平方。周长 $36$ 意味着边长 $9$，面积 $81$。直接把周长平方，或者把边长作为最终答案，都少了一步或错了一步。",
    ),
  },
  "act-exam-finding-the-area-of-a-triangle": {
    intro: t(
      "A triangle with base $10$ and height $7$ has area $\\frac{1}{2}(10)(7) = 35$.\n\nCheck: two copies make a parallelogram of area $70$, twice $35$.\n\nIn this lesson we find triangle areas from a base and its height, including right triangles.",
      "底 $10$、高 $7$ 的三角形面积是 $\\frac{1}{2}(10)(7) = 35$。\n\n检验：两个这样的三角形拼成面积 $70$ 的平行四边形，是 $35$ 的两倍。\n\n本课我们由底和对应的高求三角形面积，包括直角三角形。",
    ),
    watch: t(
      "Do not forget the $\\frac{1}{2}$: base $10$ and height $7$ give $35$, not $70$.",
      "不要忘了 $\\frac{1}{2}$：底 $10$、高 $7$ 得 $35$，不是 $70$。",
    ),
    hardWatch: t(
      "In a right triangle the two legs are a base and its height: legs $8$ and $15$ give area $\\frac{1}{2}(8)(15) = 60$.",
      "直角三角形的两条直角边就是底和对应的高：直角边 $8$ 和 $15$ 得面积 $\\frac{1}{2}(8)(15) = 60$。",
    ),
    tip: t(
      "A triangle's area is half of base times height: $A = \\frac{1}{2}bh$. For base $8$ and height $5$: $A = 20$. Without the half, you get the area of the rectangle around the triangle, which is the typical wrong option. The height is perpendicular to the base.",
      "三角形面积是底乘高的一半：$A = \\frac{1}{2}bh$。底 $8$、高 $5$ 时：$A = 20$。不取一半，得到的是外围矩形的面积，这是典型的错误选项。高与底垂直。",
    ),
    hardTip: t(
      "In a right triangle, the two legs are perpendicular, so one is the base and the other the height. No separate height is needed. With legs $6$ and $14$: $A = \\frac{1}{2}(6)(14) = 42$. Avoid using the hypotenuse, which is not perpendicular to either leg.",
      "直角三角形的两条直角边互相垂直，所以一条是底，另一条是高，不需要另外的高。直角边为 $6$ 和 $14$ 时：$A = \\frac{1}{2}(6)(14) = 42$。不要用斜边，它与任何一条直角边都不垂直。",
    ),
  },
  "act-exam-finding-a-side-from-equal-areas": {
    intro: t(
      "A $16$ by $4$ rectangle has area $64$, so a square with the same area has side $\\sqrt{64} = 8$.\n\nCheck: $8 \\times 8 = 64$.\n\nIn this lesson we set two areas equal and solve for a missing side.",
      "$16$ 乘 $4$ 的长方形面积是 $64$，所以面积相同的正方形边长是 $\\sqrt{64} = 8$。\n\n检验：$8 \\times 8 = 64$。\n\n本课我们令两个面积相等，求出缺少的边长。",
    ),
    watch: t(
      "The side of a square is the square root of its area: area $64$ gives side $8$, not $64$ or $16$.",
      "正方形的边长是面积的平方根：面积 $64$ 得边长 $8$，不是 $64$ 或 $16$。",
    ),
    hardWatch: t(
      "Find the known area, then divide by the known side: a triangle with base $12$ and height $10$ has area $60$, so a rectangle of width $5$ has length $12$; keep the $\\frac{1}{2}$.",
      "先求已知图形的面积，再除以已知的边：底 $12$、高 $10$ 的三角形面积 $60$，所以宽 $5$ 的长方形长 $12$；别丢了 $\\frac{1}{2}$。",
    ),
    tip: t(
      "Equal areas let you compute one area and use it for the other shape. Multiply the rectangle's sides, then take the square root for the square's side. A $4$ by $25$ rectangle has area $100$, so the square's side is $10$. Averaging the rectangle's sides is the wrong shortcut.",
      "面积相等时，可以算出一个面积，用到另一个图形上。把矩形的两边相乘，再开方得正方形的边长。$4$ 乘 $25$ 的矩形面积是 $100$，所以正方形边长是 $10$。把矩形两边取平均是错误的捷径。",
    ),
    hardTip: t(
      "Compute the known shape's area with the right formula, including the half for a triangle, then divide by the rectangle's known side. A triangle with base $10$ and height $6$ has area $30$, so a rectangle of width $5$ has length $6$. Forgetting the half doubles the answer.",
      "用正确的公式求已知图形的面积，三角形别忘了一半，再除以矩形的已知边。底 $10$、高 $6$ 的三角形面积是 $30$，所以宽 $5$ 的矩形长为 $6$。忘了一半，答案就翻倍了。",
    ),
  },
  "act-exam-combining-rectangle-areas": {
    intro: t(
      "A floor with a $6$ by $8$ room and a $5$ by $4$ room has area $48 + 20 = 68$.\n\nCheck: $68 - 48 = 20$, the second room.\n\nIn this lesson we find areas of shapes made of rectangles by adding pieces and subtracting holes.",
      "由 $6$ 乘 $8$ 和 $5$ 乘 $4$ 两个房间组成的地面面积是 $48 + 20 = 68$。\n\n检验：$68 - 48 = 20$，正是第二个房间。\n\n本课我们通过加上各部分、减去空缺部分，求由长方形组成的图形的面积。",
    ),
    watch: t(
      "Find each rectangle's area separately: $6 \\times 8 + 5 \\times 4 = 68$, not $(6 + 5)(8 + 4) = 132$.",
      "每个长方形的面积要分别求：$6 \\times 8 + 5 \\times 4 = 68$，不是 $(6 + 5)(8 + 4) = 132$。",
    ),
    hardWatch: t(
      "Subtract a hole once, by its own area: a $10$ by $9$ room with a $3$ by $2$ closet has $90 - 6 = 84$ to carpet; cutting $3$ and $2$ off the sides removes far more.",
      "空缺部分按它自己的面积减一次：$10$ 乘 $9$ 的房间内有 $3$ 乘 $2$ 的壁橱，要铺 $90 - 6 = 84$；把边长分别减 $3$ 和 $2$ 去掉的要多得多。",
    ),
    tip: t(
      "Find each room's area separately, as length times width, then add. A $4$ by $7$ room and a $5$ by $3$ room together cover $28 + 15 = 43$ square units. Adding all four numbers gives a kind of perimeter. Multiplying them all together has no meaning for a floor.",
      "分别求每个房间的面积（长乘宽），再相加。$4$ 乘 $7$ 和 $5$ 乘 $3$ 的房间，共 $28 + 15 = 43$ 平方单位。把四个数相加得到的类似周长。把它们全部相乘，对地面来说没有意义。",
    ),
    hardTip: t(
      "An excluded part inside a room is subtracted, once, after adding the rooms. With rooms of $28$ and $15$ square units and a closet of $3$ by $2$ inside the first, the carpeted area is $43 - 6 = 37$. Adding the closet instead treats it as an extra room.",
      "房间内被排除的部分，在把房间相加之后减去一次。房间面积为 $28$ 和 $15$ 平方单位，第一个房间内有 $3$ 乘 $2$ 的壁橱，铺地毯的面积是 $43 - 6 = 37$。加上壁橱就把它当成了额外的房间。",
    ),
  },
  "act-exam-finding-a-shaded-fractional-area": {
    intro: t(
      "A strip of $10$ equal parts has $3$ shaded, so $\\frac{7}{10}$ of it is not shaded.\n\nCheck: $\\frac{3}{10} + \\frac{7}{10} = 1$.\n\nIn this lesson we find the fraction of a figure that is shaded or unshaded.",
      "一条被分成 $10$ 等份的长条有 $3$ 份涂色，所以 $\\frac{7}{10}$ 没有涂色。\n\n检验：$\\frac{3}{10} + \\frac{7}{10} = 1$。\n\n本课我们求图形中涂色或未涂色部分所占的比例。",
    ),
    watch: t(
      "A fraction of a figure is out of all the parts: $7$ unshaded of $10$ is $\\frac{7}{10}$, not $\\frac{7}{3}$ or $\\frac{3}{10}$.",
      "图形的几分之几以全部份数为分母：$10$ 份中 $7$ 份未涂色是 $\\frac{7}{10}$，不是 $\\frac{7}{3}$ 或 $\\frac{3}{10}$。",
    ),
    hardWatch: t(
      "Areas scale by the square of the side ratio: a square of side $4$ inside a square of side $12$ covers $\\frac{16}{144} = \\frac{1}{9}$, not $\\frac{1}{3}$.",
      "面积之比是边长之比的平方：边长 $4$ 的正方形在边长 $12$ 的正方形内占 $\\frac{16}{144} = \\frac{1}{9}$，不是 $\\frac{1}{3}$。",
    ),
    tip: t(
      "A fraction of equal parts is a count over the total. Subtract shaded parts from the total to get the rest, and simplify. If $4$ of $10$ equal parts are shaded, then $\\frac{6}{10} = \\frac{3}{5}$ is unshaded. Read the question closely: giving the shaded fraction answers the opposite question.",
      "等份的分数是份数除以总份数。用总数减去阴影部分得到其余部分，再约分。$10$ 个等份中有 $4$ 份是阴影，则 $\\frac{6}{10} = \\frac{3}{5}$ 无阴影。仔细看问题：给出阴影部分的分数就答反了。",
    ),
    hardTip: t(
      "For a square inside a square, the area fraction is the square of the side ratio. With sides $3$ and $12$, the side ratio is $\\frac{1}{4}$, and the area fraction is $\\frac{9}{144} = \\frac{1}{16}$ of the larger. Quoting the side ratio itself is the trap: lengths and areas scale differently.",
      "正方形内有小正方形时，面积比等于边长比的平方。边长为 $3$ 和 $12$ 时，边长比是 $\\frac{1}{4}$，面积比是大正方形的 $\\frac{9}{144} = \\frac{1}{16}$。直接用边长比就是陷阱：长度和面积的放大方式不同。",
    ),
  },
  "act-exam-finding-the-perimeter-of-a-rectangle": {
    intro: t(
      "A $12$ by $5$ rectangle has perimeter $2(12 + 5) = 34$.\n\nCheck: $12 + 5 + 12 + 5 = 34$.\n\nIn this lesson we find rectangle perimeters, also when the area and one side are given.",
      "$12$ 乘 $5$ 的长方形周长是 $2(12 + 5) = 34$。\n\n检验：$12 + 5 + 12 + 5 = 34$。\n\n本课我们求长方形的周长，包括已知面积和一条边的情形。",
    ),
    watch: t(
      "Each side appears twice: the perimeter of a $12$ by $5$ rectangle is $34$, not $17$ and not the area $60$.",
      "每条边各有两条：$12$ 乘 $5$ 的长方形周长是 $34$，不是 $17$，也不是面积 $60$。",
    ),
    hardWatch: t(
      "From an area and a width, find the length first: area $72$ and width $6$ give length $12$ and perimeter $2(12 + 6) = 36$.",
      "已知面积和宽时先求长：面积 $72$、宽 $6$ 得长 $12$，周长 $2(12 + 6) = 36$。",
    ),
    tip: t(
      "A rectangle's perimeter adds all four sides: $P = 2(\\ell + w)$. For $7$ by $4$: $P = 22$. Multiplying the sides gives the area instead, and adding just two sides counts only half of the way around. Add the length and width first, then double the sum.",
      "矩形的周长把四条边相加：$P = 2(\\ell + w)$。$7$ 乘 $4$ 时：$P = 22$。两边相乘得到的是面积，只加两条边只走了一半。先把长和宽相加，再把和加倍。",
    ),
    hardTip: t(
      "From an area and a width, divide to get the missing length, then find the perimeter. If the area is $24$ and the width is $4$, the length is $6$ and the perimeter is $20$. Giving the length as the final answer leaves the question unfinished; the area alone does not determine the perimeter.",
      "由面积和宽求周长，先做除法得到缺的长，再求周长。面积 $24$、宽 $4$ 时，长是 $6$，周长是 $20$。把长作为最终答案就没做完；只有面积并不能确定周长。",
    ),
  },
  "act-exam-finding-the-perimeter-of-a-square": {
    intro: t(
      "A square with side $13$ has perimeter $4 \\times 13 = 52$.\n\nCheck: $13 + 13 + 13 + 13 = 52$.\n\nIn this lesson we find a square's perimeter from its side and from its area.",
      "边长 $13$ 的正方形周长是 $4 \\times 13 = 52$。\n\n检验：$13 + 13 + 13 + 13 = 52$。\n\n本课我们由边长以及由面积求正方形的周长。",
    ),
    watch: t(
      "A square has four equal sides: side $13$ gives perimeter $52$, not $26$ and not the area $169$.",
      "正方形四边相等：边长 $13$ 得周长 $52$，不是 $26$，也不是面积 $169$。",
    ),
    hardWatch: t(
      "From an area, take the square root to get the side: area $225$ means side $15$ and perimeter $60$.",
      "已知面积时开平方得边长：面积 $225$ 即边长 $15$，周长 $60$。",
    ),
    tip: t(
      "All four sides of a square are equal, so the perimeter is $4s$. A square of side $13$ has perimeter $52$. Squaring the side gives the area rather than the distance around, and that value appears as a distractor. Multiply by $4$, not by the side itself.",
      "正方形四条边相等，所以周长是 $4s$。边长 $13$ 的正方形，周长是 $52$。把边长平方得到的是面积，而不是绕一圈的距离，这个值常作为干扰项。要乘 $4$，而不是乘边长自身。",
    ),
    hardTip: t(
      "From an area, take the square root to get the side, then multiply by $4$. An area of $169$ means a side of $13$ and a perimeter of $52$. Dividing the area by $4$ is not the same process, and it produces a value that has no relation to the square's side.",
      "由面积求周长，先开方得边长，再乘 $4$。面积 $169$ 意味着边长 $13$，周长 $52$。用面积除以 $4$ 不是这个过程，得到的值与正方形的边长毫无关系。",
    ),
  },
  "act-exam-scaling-a-rectangular-prism-volume": {
    intro: t(
      "A $3$ by $4$ by $5$ box has volume $60$. Tripling only the height gives $3 \\times 4 \\times 15 = 180$, three times as much.\n\nCheck: $60 \\times 3 = 180$.\n\nIn this lesson we see how scaling one or all dimensions of a box changes its volume.",
      "$3$ 乘 $4$ 乘 $5$ 的盒子体积是 $60$。只把高变为 $3$ 倍得 $3 \\times 4 \\times 15 = 180$，是原来的三倍。\n\n检验：$60 \\times 3 = 180$。\n\n本课我们看放大盒子的一个或全部尺寸如何改变体积。",
    ),
    watch: t(
      "Scaling one dimension by $k$ multiplies the volume by $k$, not $k^3$: tripling the height of a $60$-unit box gives $180$.",
      "把一个尺寸乘 $k$，体积乘 $k$，而不是 $k^3$：把体积 $60$ 的盒子的高变为 $3$ 倍得 $180$。",
    ),
    hardWatch: t(
      "Scaling every dimension by $k$ multiplies the volume by $k^3$: doubling all sides of a $60$-unit box gives $60 \\times 8 = 480$, not $120$ or $360$.",
      "把每个尺寸都乘 $k$，体积乘 $k^3$：把体积 $60$ 的盒子各边加倍得 $60 \\times 8 = 480$，不是 $120$ 或 $360$。",
    ),
    tip: t(
      "Volume is a product of three dimensions, so multiplying one dimension by a factor multiplies the whole volume by that same factor. A box of $2$ by $3$ by $4$ has volume $24$; tripling its height makes it $72$. Applying the factor to all three is a different question.",
      "体积是三个尺寸的乘积，所以把一个尺寸乘某个倍数，整个体积也乘这个倍数。$2$ 乘 $3$ 乘 $4$ 的盒子，体积是 $24$；把高变为三倍，体积就是 $72$。把倍数用到三个尺寸上是另一个问题。",
    ),
    hardTip: t(
      "When all three dimensions scale by $k$, the volume scales by $k^3$, because $k$ enters once per dimension. Tripling every edge of a $2$ by $3$ by $4$ box multiplies its volume by $27$, from $24$ to $648$. Using just $3$ is correct only if one dimension changes.",
      "三个尺寸都放大 $k$ 倍时，体积放大 $k^3$ 倍，因为每个尺寸都带一个 $k$。把 $2$ 乘 $3$ 乘 $4$ 的盒子每条棱都变为三倍，体积乘 $27$，从 $24$ 变成 $648$。只用 $3$ 仅在一个尺寸改变时才对。",
    ),
  },
  "act-exam-counting-packed-rectangular-units": {
    intro: t(
      "A $4$ by $3$ by $5$ box holds a layer of $4 \\times 3 = 12$ unit cubes, and $5$ layers make $60$ cubes.\n\nCheck: the volume is $4 \\times 3 \\times 5 = 60$ cubic units.\n\nIn this lesson we count how many unit cubes or blocks fill a box.",
      "$4$ 乘 $3$ 乘 $5$ 的盒子一层放 $4 \\times 3 = 12$ 个单位立方体，$5$ 层共 $60$ 个。\n\n检验：体积是 $4 \\times 3 \\times 5 = 60$ 立方单位。\n\n本课我们计算填满盒子需要多少个单位立方体或积木。",
    ),
    watch: t(
      "The count of cubes is the product of the dimensions, not their sum and not the surface area: $4 \\times 3 \\times 5 = 60$.",
      "立方体个数是三个尺寸的乘积，不是它们的和，也不是表面积：$4 \\times 3 \\times 5 = 60$。",
    ),
    hardWatch: t(
      "For larger blocks, count along each edge first: $2 \\times 4 \\times 6$ blocks in a $10$ by $12$ by $18$ box fit $5$, $3$ and $3$ along the edges, so $45$ blocks.",
      "积木较大时先数每条棱上的块数：$2 \\times 4 \\times 6$ 的积木放进 $10$ 乘 $12$ 乘 $18$ 的盒子，三条棱上分别放 $5$、$3$、$3$ 块，共 $45$ 块。",
    ),
    tip: t(
      "Unit cubes fill a box exactly when the count equals the box's volume, so multiply the three edge lengths. A $3$ by $5$ by $2$ box holds $30$ one-inch cubes. Adding the edges counts only one row along each direction, and counting the surface faces would miss the cubes inside.",
      "单位小方块恰好填满箱子时，数量等于箱子的体积，所以把三条棱长相乘。$3$ 乘 $5$ 乘 $2$ 的箱子能装 $30$ 个边长为 $1$ 英寸的小方块。把棱长相加只数了每个方向的一排，数表面的面又会漏掉里面的方块。",
    ),
    hardTip: t(
      "For larger blocks, divide each box edge by the matching block edge, then multiply those counts. Blocks of $2$ by $3$ by $1$ in an $8$ by $9$ by $5$ box fit $4$, $3$ and $5$ along the edges, which gives $60$. Pair the edges in the order given, and check by comparing volumes.",
      "方块较大时，用箱子的每条棱除以对应的方块棱，再把这些数量相乘。$2$ 乘 $3$ 乘 $1$ 的方块放入 $8$ 乘 $9$ 乘 $5$ 的箱子，沿三条棱分别放 $4$、$3$、$5$ 个，共 $60$ 个。按给出的顺序配对棱，再用体积比验算。",
    ),
  },
  "act-exam-evaluating-a-function-in-context": {
    intro: t(
      "Renting a bike for $h$ hours costs $C(h) = 20 + 12h$ dollars. For $5$ hours, put $5$ in place of $h$: $C(5) = 20 + 12(5) = 80$.\n\nCheck: $80 - 20 = 60$, which is $12$ dollars for each of the $5$ hours.\n\nIn this lesson we evaluate functions that describe real situations and read what the outputs mean.",
      "租一辆自行车 $h$ 小时的费用是 $C(h) = 20 + 12h$ 美元。租 $5$ 小时，用 $5$ 代替 $h$：$C(5) = 20 + 12(5) = 80$。\n\n检验：$80 - 20 = 60$，正是 $5$ 小时每小时 $12$ 美元。\n\n本课我们计算描述实际情境的函数，并解读输出的含义。",
    ),
    watch: t(
      "Multiply before adding: $C(5) = 20 + 12(5) = 80$, not $(20 + 12) \\cdot 5 = 160$.",
      "先乘后加：$C(5) = 20 + 12(5) = 80$，不是 $(20 + 12) \\cdot 5 = 160$。",
    ),
    hardWatch: t(
      "An increase is a difference of two outputs: from $5$ to $8$ hours the cost rises by $C(8) - C(5) = 116 - 80 = 36$, which is $12 \\cdot 3$; it is not $C(3) = 56$.",
      "增加量是两个输出之差：从 $5$ 小时到 $8$ 小时，费用增加 $C(8) - C(5) = 116 - 80 = 36$，即 $12 \\cdot 3$；不是 $C(3) = 56$。",
    ),
    tip: t(
      "The number in parentheses replaces the variable everywhere in the rule. Multiply first, then add the fixed part. For a fee given by $C(t) = 10 + 3t$: $C(5) = 10 + 15 = 25$. Here the $10$ is the starting charge and the $3$ the charge per unit, so do not combine them before multiplying.",
      "括号里的数替换规则中所有的变量。先乘，再加固定部分。费用为 $C(t) = 10 + 3t$ 时：$C(5) = 10 + 15 = 25$。这里 $10$ 是起始费用，$3$ 是每单位的费用，所以不要在相乘之前把它们合并。",
    ),
    hardTip: t(
      "To find an increase, subtract two outputs, or note that the fixed part cancels and only the rate matters: rate times change in input. With $C(t) = 10 + 3t$, moving from $5$ to $9$ raises the cost by $3(4) = 12$. Reporting the later cost alone answers a different question.",
      "求增加量时，把两个输出相减，或者注意到固定部分抵消了，只有变化率起作用：变化率乘输入的变化。对 $C(t) = 10 + 3t$，从 $5$ 变到 $9$，费用增加 $3(4) = 12$。只报告后面的费用就答了另一个问题。",
    ),
  },
  "act-exam-evaluating-a-multivariable-function": {
    intro: t(
      "For $f(x, y) = 3x + 2y$, the first number goes in for $x$ and the second for $y$: $f(4, 5) = 3(4) + 2(5) = 22$.\n\nCheck: $22 - 3(4) = 10$, which is $2(5)$.\n\nIn this lesson we evaluate functions of two variables by putting each value in its own place.",
      "对 $f(x, y) = 3x + 2y$，第一个数代入 $x$，第二个数代入 $y$：$f(4, 5) = 3(4) + 2(5) = 22$。\n\n检验：$22 - 3(4) = 10$，正是 $2(5)$。\n\n本课我们计算二元函数的值，把每个值代入各自的位置。",
    ),
    watch: t(
      "Keep the order of the pair: $f(4, 5) = 22$, while swapping the values gives $f(5, 4) = 15 + 8 = 23$.",
      "保持数对的顺序：$f(4, 5) = 22$，而把两个值交换得到 $f(5, 4) = 15 + 8 = 23$。",
    ),
    hardWatch: t(
      "The middle term uses both values at once: for $f(x, y) = x^2 - 3xy + y^2$, $f(4, 2) = 16 - 3(4)(2) + 4 = 16 - 24 + 4 = -4$.",
      "中间一项同时用到两个值：对 $f(x, y) = x^2 - 3xy + y^2$，$f(4, 2) = 16 - 3(4)(2) + 4 = 16 - 24 + 4 = -4$。",
    ),
    tip: t(
      "The order of the inputs tells you which variable gets each number: the first goes to $x$, the second to $y$. Keep negatives in parentheses. For $f(x, y) = 3x - 2y$: $f(2, -5) = 6 + 10 = 16$. Swapping the inputs changes the value, and this mix-up is a likely wrong option.",
      "输入的顺序决定每个数给哪个变量：第一个给 $x$，第二个给 $y$。负数要加括号。对 $f(x, y) = 3x - 2y$：$f(2, -5) = 6 + 10 = 16$。交换输入会改变结果，这种混淆很可能就是错误选项。",
    ),
    hardTip: t(
      "With squares and a product, substitute with parentheses and evaluate each term by itself before combining. For $f(x, y) = x^2 + 3xy - y^2$ at $(2, -1)$: $4 - 6 - 1 = -3$. A negative input squared is positive, but the subtraction in front of the term still stands, so watch both signs.",
      "有平方和乘积时，用括号代入，每一项单独算完再合并。$f(x, y) = x^2 + 3xy - y^2$ 在 $(2, -1)$ 处：$4 - 6 - 1 = -3$。负数的平方是正数，但这一项前面的减号依然存在，所以两处符号都要留意。",
    ),
  },
  "act-exam-performing-operations-on-functions": {
    intro: t(
      "If $f(x) = 2x + 5$ and $g(x) = 3x - 1$, then $(f + g)(x) = (2x + 5) + (3x - 1) = 5x + 4$.\n\nCheck: at $x = 1$, $f(1) + g(1) = 7 + 2 = 9$, and $5(1) + 4 = 9$.\n\nIn this lesson we add, subtract and multiply functions, as expressions and at a given input.",
      "若 $f(x) = 2x + 5$，$g(x) = 3x - 1$，则 $(f + g)(x) = (2x + 5) + (3x - 1) = 5x + 4$。\n\n检验：在 $x = 1$ 处，$f(1) + g(1) = 7 + 2 = 9$，而 $5(1) + 4 = 9$。\n\n本课我们对函数做加、减、乘运算，既写成式子，也在给定输入处求值。",
    ),
    watch: t(
      "Adding functions adds like terms: $2x + 3x = 5x$, not $6x$; and in $f - g$ the minus sign reaches every term of $g$.",
      "函数相加就是合并同类项：$2x + 3x = 5x$，不是 $6x$；而在 $f - g$ 中，减号作用于 $g$ 的每一项。",
    ),
    hardWatch: t(
      "$(fg)(2)$ is a product of outputs: $f(2) = 9$ and $g(2) = 5$, so $(fg)(2) = 45$; adding them would give $14$.",
      "$(fg)(2)$ 是输出的乘积：$f(2) = 9$，$g(2) = 5$，所以 $(fg)(2) = 45$；把它们相加会得到 $14$。",
    ),
    tip: t(
      "The notation $(f + g)(x)$ means $f(x) + g(x)$. Add the two rules and combine like terms: $x$ terms together and constants together. With $f(x) = 2x + 1$ and $g(x) = 5x - 4$, the sum is $7x - 3$. Carry each constant's own sign into the addition.",
      "记号 $(f + g)(x)$ 表示 $f(x) + g(x)$。把两个规则相加并合并同类项：$x$ 项合在一起，常数合在一起。$f(x) = 2x + 1$，$g(x) = 5x - 4$ 时，和为 $7x - 3$。每个常数都要带着自己的符号相加。",
    ),
    hardTip: t(
      "The notation $(fg)(a)$ means $f(a)$ times $g(a)$, so evaluate each function at the number and multiply the results. With $f(x) = 3x + 1$ and $g(x) = x + 2$: $(fg)(2) = 7(4) = 28$. This is a product, not a composition, so do not put one function inside the other.",
      "记号 $(fg)(a)$ 表示 $f(a)$ 乘 $g(a)$，所以分别求出每个函数在这个数处的值，再相乘。$f(x) = 3x + 1$，$g(x) = x + 2$ 时：$(fg)(2) = 7(4) = 28$。这是乘积，不是复合，所以不要把一个函数代入另一个。",
    ),
  },
  "act-exam-composing-functions-algebraically": {
    intro: t(
      "If $f(x) = x^2$ and $g(x) = 2x + 3$, then $f(g(x))$ puts the whole of $g(x)$ into $f$: $f(g(x)) = (2x + 3)^2 = 4x^2 + 12x + 9$.\n\nCheck: at $x = 1$, $g(1) = 5$ and $f(5) = 25$, and $4 + 12 + 9 = 25$.\n\nIn this lesson we write a composition of two functions as one expression.",
      "若 $f(x) = x^2$，$g(x) = 2x + 3$，则 $f(g(x))$ 把整个 $g(x)$ 代入 $f$：$f(g(x)) = (2x + 3)^2 = 4x^2 + 12x + 9$。\n\n检验：在 $x = 1$ 处，$g(1) = 5$，$f(5) = 25$，而 $4 + 12 + 9 = 25$。\n\n本课我们把两个函数的复合写成一个式子。",
    ),
    watch: t(
      "Square the whole binomial: $(2x + 3)^2 = 4x^2 + 12x + 9$, not $4x^2 + 9$; the middle term $12x$ is easy to lose.",
      "对整个二项式平方：$(2x + 3)^2 = 4x^2 + 12x + 9$，不是 $4x^2 + 9$；中间项 $12x$ 容易漏掉。",
    ),
    hardWatch: t(
      "The inner function goes in first: with $f(x) = 2x + 5$ and $g(x) = x^2 + 1$, $f(g(x)) = 2(x^2 + 1) + 5 = 2x^2 + 7$; at $x = 2$, $g(2) = 5$ and $f(5) = 15 = 2(4) + 7$. The order $g(f(x))$ would square $2x + 5$ instead.",
      "内层函数先代入：$f(x) = 2x + 5$，$g(x) = x^2 + 1$ 时，$f(g(x)) = 2(x^2 + 1) + 5 = 2x^2 + 7$；在 $x = 2$ 处，$g(2) = 5$，$f(5) = 15 = 2(4) + 7$。反过来的 $g(f(x))$ 则是对 $2x + 5$ 平方。",
    ),
    tip: t(
      "In $f(g(x))$, the inner rule goes in wherever $f$ has an $x$. If $f(x) = x^2$ and $g(x) = 2x + 3$, then $f(g(x)) = (2x + 3)^2$. Writing $2x^2 + 3$ is the composition in the opposite order, so check which function is on the outside.",
      "在 $f(g(x))$ 中，内层规则要放到 $f$ 中每个 $x$ 的位置上。若 $f(x) = x^2$，$g(x) = 2x + 3$，则 $f(g(x)) = (2x + 3)^2$。写成 $2x^2 + 3$ 是相反顺序的复合，所以要看清哪个函数在外层。",
    ),
    hardTip: t(
      "After substituting the inner expression, distribute and combine constants. With $f(x) = 3x + 1$ and $g(x) = x^2 + 2$: $f(g(x)) = 3(x^2 + 2) + 1 = 3x^2 + 7$. The outer multiplier applies to both terms of the inner expression; forgetting that gives a constant that is wrong.",
      "代入内层表达式后，要展开并合并常数。$f(x) = 3x + 1$，$g(x) = x^2 + 2$ 时：$f(g(x)) = 3(x^2 + 2) + 1 = 3x^2 + 7$。外层的系数要乘内层的两项；忘了这一点，常数就错了。",
    ),
  },
  "act-exam-finding-an-inverse-function": {
    intro: t(
      "If $f(x) = 3x + 4$, then $f^{-1}(19)$ is the input that $f$ sends to $19$: $3x + 4 = 19$ gives $x = 5$.\n\nCheck: $f(5) = 3(5) + 4 = 19$.\n\nIn this lesson we find values of an inverse function and write the inverse as an expression.",
      "若 $f(x) = 3x + 4$，则 $f^{-1}(19)$ 是被 $f$ 送到 $19$ 的那个输入：由 $3x + 4 = 19$ 得 $x = 5$。\n\n检验：$f(5) = 3(5) + 4 = 19$。\n\n本课我们求反函数的值，并把反函数写成式子。",
    ),
    watch: t(
      "$f^{-1}(19)$ is not $f(19) = 61$ and not $\\frac{1}{f(19)}$; it answers the question which input gives $19$.",
      "$f^{-1}(19)$ 不是 $f(19) = 61$，也不是 $\\frac{1}{f(19)}$；它回答的是哪个输入得到 $19$。",
    ),
    hardWatch: t(
      "Undo the steps in reverse order: $f$ multiplies by $3$ and then adds $4$, so $f^{-1}(x) = \\frac{x - 4}{3}$, not $3x - 4$ and not $\\frac{x}{3} - 4$. Check: $f^{-1}(19) = \\frac{15}{3} = 5$.",
      "按相反的顺序撤销各步：$f$ 先乘 $3$ 再加 $4$，所以 $f^{-1}(x) = \\frac{x - 4}{3}$，不是 $3x - 4$，也不是 $\\frac{x}{3} - 4$。检验：$f^{-1}(19) = \\frac{15}{3} = 5$。",
    ),
    tip: t(
      "The value $f^{-1}(b)$ is the input that makes $f$ output $b$. So set $f(x) = b$ and solve, without first finding the inverse's formula. For $f(x) = 3x + 2$: $3x + 2 = 14$ gives $x = 4$, so $f^{-1}(14) = 4$. Evaluating $f(14)$ goes the wrong way.",
      "$f^{-1}(b)$ 的值是使 $f$ 输出 $b$ 的输入。所以令 $f(x) = b$ 并求解，不必先求反函数的表达式。对 $f(x) = 3x + 2$：$3x + 2 = 14$ 得 $x = 4$，所以 $f^{-1}(14) = 4$。计算 $f(14)$ 就走反了方向。",
    ),
    hardTip: t(
      "To get the formula, write $y = f(x)$, solve for $x$, and then rename the variables. From $y = 3x + 2$: $x = \\frac{y - 2}{3}$, so $f^{-1}(x) = \\frac{x - 2}{3}$. Undo the operations in reverse. The reciprocal $\\frac{1}{f(x)}$ is not an inverse function, despite the notation.",
      "要求表达式，写 $y = f(x)$，解出 $x$，再交换变量名。由 $y = 3x + 2$：$x = \\frac{y - 2}{3}$，所以 $f^{-1}(x) = \\frac{x - 2}{3}$。按相反的顺序还原运算。倒数 $\\frac{1}{f(x)}$ 并不是反函数，尽管记号相似。",
    ),
  },
  "act-exam-identifying-characteristics-of-functions": {
    intro: t(
      "A function gives each input exactly one output. The set $\\{(2, 5), (4, 5)\\}$ is a function, but $\\{(2, 5), (2, 7)\\}$ is not.\n\nCheck: in the second set the input $2$ has two outputs, $5$ and $7$.\n\nIn this lesson we decide which relations are functions and compare features such as intercepts and least values.",
      "函数让每个输入恰好对应一个输出。集合 $\\{(2, 5), (4, 5)\\}$ 是函数，而 $\\{(2, 5), (2, 7)\\}$ 不是。\n\n检验：在第二个集合中，输入 $2$ 有两个输出 $5$ 和 $7$。\n\n本课我们判断哪些关系是函数，并比较截距、最小值等特征。",
    ),
    watch: t(
      "Two inputs may share an output, as in $(2, 5)$ and $(4, 5)$; only one input with two different outputs breaks the rule.",
      "两个输入可以共用一个输出，如 $(2, 5)$ 与 $(4, 5)$；只有一个输入对应两个不同输出才违反规则。",
    ),
    hardWatch: t(
      "Compare $f(x) = 2x^2 + 3$ with $g(x) = 2x + 3$: both have $y$-intercept $3$, but only $f$ has a least value, $3$ at $x = 0$, because $x^2 \\ge 0$; the line $g$ keeps falling to the left.",
      "比较 $f(x) = 2x^2 + 3$ 与 $g(x) = 2x + 3$：两者的 $y$ 轴截距都是 $3$，但只有 $f$ 有最小值，在 $x = 0$ 处取 $3$，因为 $x^2 \\ge 0$；直线 $g$ 向左一直下降。",
    ),
    tip: t(
      "A function assigns exactly one output to each input. In a set of pairs, look for a repeated first coordinate with different second coordinates. The set $\\{(1, 2), (1, 5)\\}$ fails, but $\\{(1, 2), (5, 2)\\}$ is fine, since sharing an output is allowed. Only repeated inputs cause trouble.",
      "函数给每个输入指定恰好一个输出。在一组有序对中，找第一个坐标相同、第二个坐标不同的情况。集合 $\\{(1, 2), (1, 5)\\}$ 不是函数，而 $\\{(1, 2), (5, 2)\\}$ 可以，因为允许输出相同。只有重复的输入才有问题。",
    ),
    hardTip: t(
      "To compare a quadratic with a line, think about their extremes. Since $x^2 \\ge 0$, the function $2x^2 + 1$ has a least value of $1$ at $x = 0$. The line $2x + 1$ with nonzero slope keeps falling to the left, so it has no least value. Sharing a $y$-intercept does not make them behave alike.",
      "比较二次函数和直线时，要考虑它们的极值。因为 $x^2 \\ge 0$，函数 $2x^2 + 1$ 在 $x = 0$ 处有最小值 $1$。斜率不为零的直线 $2x + 1$ 向左一直下降，所以没有最小值。$y$ 轴截距相同并不代表两者行为相似。",
    ),
  },
  "act-exam-determining-function-outputs": {
    intro: t(
      "A linear $f$ has $f(0) = 3$ and $f(1) = 7$, so each step of $1$ in $x$ adds $4$: $f(x) = 4x + 3$ and $f(6) = 27$.\n\nCheck: from $x = 1$ to $x = 6$ is $5$ steps, and $7 + 5 \\cdot 4 = 27$.\n\nIn this lesson we find outputs of a linear function from a few known values.",
      "线性函数 $f$ 满足 $f(0) = 3$，$f(1) = 7$，所以 $x$ 每增加 $1$，输出增加 $4$：$f(x) = 4x + 3$，$f(6) = 27$。\n\n检验：从 $x = 1$ 到 $x = 6$ 共 $5$ 步，而 $7 + 5 \\cdot 4 = 27$。\n\n本课我们由几个已知值求线性函数的输出。",
    ),
    watch: t(
      "A linear function with a starting value is not proportional: $f(6)$ is $27$, not $6 \\cdot f(1) = 42$.",
      "有起始值的线性函数不是正比例函数：$f(6)$ 是 $27$，不是 $6 \\cdot f(1) = 42$。",
    ),
    hardWatch: t(
      "Equal steps in $x$ give equal steps in $f$: if $f(4) = 10$ and $f(7) = 19$, each step of $3$ adds $9$, so $f(10) = 28$; the slope is $\\frac{9}{3} = 3$.",
      "$x$ 的等步长对应 $f$ 的等增量：若 $f(4) = 10$，$f(7) = 19$，则 $x$ 每增加 $3$，输出增加 $9$，所以 $f(10) = 28$；斜率是 $\\frac{9}{3} = 3$。",
    ),
    tip: t(
      "For a linear function, the value at $0$ is the intercept, and the change from $0$ to $1$ is the slope. Write the rule and substitute. If $f(0) = 3$ and $f(1) = 5$, then $f(x) = 2x + 3$ and $f(6) = 15$. Multiplying $f(1)$ by the input ignores the intercept.",
      "线性函数在 $0$ 处的值是截距，从 $0$ 到 $1$ 的变化是斜率。写出规则再代入。若 $f(0) = 3$，$f(1) = 5$，则 $f(x) = 2x + 3$，$f(6) = 15$。用 $f(1)$ 乘输入就忽略了截距。",
    ),
    hardTip: t(
      "A linear function changes by equal amounts over equal steps in the input, so you need no formula. Find the output change over the given step and repeat it. If $f(2) = 7$ and $f(5) = 16$, a step of $3$ adds $9$, so $f(8) = 25$. Doubling an output would ignore the intercept.",
      "线性函数的输入每变化相同步长，输出变化也相同，所以不需要公式。求出这段步长上输出的变化，再重复一次。若 $f(2) = 7$，$f(5) = 16$，步长 $3$ 增加 $9$，所以 $f(8) = 25$。把某个输出加倍就忽略了截距。",
    ),
  },
  "act-exam-finding-inputs-of-exponential-functions": {
    intro: t(
      "To solve $2 \\cdot 3^x + 5 = 59$, undo the outside first: subtract $5$ to get $2 \\cdot 3^x = 54$, divide by $2$ to get $3^x = 27$, so $x = 3$.\n\nCheck: $2 \\cdot 27 + 5 = 59$.\n\nIn this lesson we find the input that gives an output of an exponential function.",
      "解 $2 \\cdot 3^x + 5 = 59$，先撤销外层：减去 $5$ 得 $2 \\cdot 3^x = 54$，除以 $2$ 得 $3^x = 27$，所以 $x = 3$。\n\n检验：$2 \\cdot 27 + 5 = 59$。\n\n本课我们求使指数函数取得某个输出的输入。",
    ),
    watch: t(
      "Remove the added $5$ and the factor $2$ before reading the exponent; $3^x = 27$ means $x = 3$, not $x = 9$.",
      "先去掉加上的 $5$ 和因数 $2$，再读指数；$3^x = 27$ 意味着 $x = 3$，不是 $x = 9$。",
    ),
    hardWatch: t(
      "Write both sides with the same base: $4^{x + 1} = 2^{2x + 2}$, so $2^{3x - 1} = 4^{x + 1}$ gives $3x - 1 = 2x + 2$ and $x = 3$; both sides are then $2^8 = 4^4 = 256$.",
      "把两边写成同一底数：$4^{x + 1} = 2^{2x + 2}$，所以 $2^{3x - 1} = 4^{x + 1}$ 给出 $3x - 1 = 2x + 2$，$x = 3$；此时两边都是 $2^8 = 4^4 = 256$。",
    ),
    tip: t(
      "Peel off the outside in reverse: subtract the constant, divide by the coefficient, then express the result as a power of the base. For $3 \\cdot 2^x + 5 = 29$: $3 \\cdot 2^x = 24$, $2^x = 8$ and $x = 3$. Multiplying the coefficient into the base, as $6^x$, is the invalid step to avoid.",
      "由外向内逆向剥离：减去常数，除以系数，再把结果写成底数的幂。对 $3 \\cdot 2^x + 5 = 29$：$3 \\cdot 2^x = 24$，$2^x = 8$，$x = 3$。把系数乘进底数，写成 $6^x$，是必须避免的错误步骤。",
    ),
    hardTip: t(
      "When graphs meet, their values are equal. Rewrite both sides with a common base, then equate the exponents, using the power rule on any rewritten base. For $2^{4x - 2} = 4^{x + 1}$: $4^{x + 1} = 2^{2x + 2}$, so $4x - 2 = 2x + 2$ and $x = 2$. Double the whole exponent when you convert.",
      "图象相交时，函数值相等。把两边改写成相同的底数，再令指数相等，改写底数时要用幂的乘方法则。对 $2^{4x - 2} = 4^{x + 1}$：$4^{x + 1} = 2^{2x + 2}$，所以 $4x - 2 = 2x + 2$，$x = 2$。转换时要把整个指数加倍。",
    ),
  },
  "act-exam-evaluating-logarithms": {
    intro: t(
      "$\\log_{2} 32$ asks which power of $2$ is $32$. Since $2^5 = 32$, $\\log_{2} 32 = 5$, and $\\log_{2} 32 + 5 = 10$.\n\nCheck: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$, five factors.\n\nIn this lesson we evaluate logarithms by finding the exponent.",
      "$\\log_{2} 32$ 问的是 $2$ 的几次幂是 $32$。因为 $2^5 = 32$，所以 $\\log_{2} 32 = 5$，$\\log_{2} 32 + 5 = 10$。\n\n检验：$2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$，共五个因数。\n\n本课我们通过找指数来计算对数。",
    ),
    watch: t(
      "A logarithm is an exponent: $\\log_{2} 32 = 5$, not $\\frac{32}{2} = 16$.",
      "对数是一个指数：$\\log_{2} 32 = 5$，不是 $\\frac{32}{2} = 16$。",
    ),
    hardWatch: t(
      "The log of a reciprocal is negative: $\\frac{1}{8} = 2^{-3}$, so $\\log_{2} \\frac{1}{8} + \\log_{3} 9 = -3 + 2 = -1$.",
      "倒数的对数是负的：$\\frac{1}{8} = 2^{-3}$，所以 $\\log_{2} \\frac{1}{8} + \\log_{3} 9 = -3 + 2 = -1$。",
    ),
    tip: t(
      "The logarithm $\\log_b a$ is the exponent that turns $b$ into $a$. Ask to what power the base must be raised. Since $2^3 = 8$, we have $\\log_2 8 = 3$, and $\\log_2 8 + 5 = 8$. Dividing the two numbers, or adding the argument, is not what a logarithm does.",
      "对数 $\\log_b a$ 是把 $b$ 变成 $a$ 的那个指数。要问底数需要多少次方。因为 $2^3 = 8$，所以 $\\log_2 8 = 3$，$\\log_2 8 + 5 = 8$。把两个数相除或加上真数，都不是对数的含义。",
    ),
    hardTip: t(
      "A reciprocal argument means a negative exponent, since $b^{-n} = \\frac{1}{b^n}$. So $\\log_2 \\frac{1}{8} = -3$. Evaluate each logarithm by itself using its own base, then add: $\\log_2 \\frac{1}{8} + \\log_5 25 = -3 + 2 = -1$. Different bases cannot be combined by the product rule.",
      "真数是倒数时，指数为负，因为 $b^{-n} = \\frac{1}{b^n}$。所以 $\\log_2 \\frac{1}{8} = -3$。每个对数用各自的底数单独计算，再相加：$\\log_2 \\frac{1}{8} + \\log_5 25 = -3 + 2 = -1$。底数不同时不能用乘积法则合并。",
    ),
  },
  "act-exam-applying-logarithm-properties": {
    intro: t(
      "A difference of logs with the same base is the log of a quotient: $\\log_{2} 48 - \\log_{2} 3 = \\log_{2} 16 = 4$.\n\nCheck: $2^4 \\cdot 3 = 48$.\n\nIn this lesson we use the product, quotient and power rules of logarithms.",
      "同底对数之差是商的对数：$\\log_{2} 48 - \\log_{2} 3 = \\log_{2} 16 = 4$。\n\n检验：$2^4 \\cdot 3 = 48$。\n\n本课我们使用对数的积、商、幂法则。",
    ),
    watch: t(
      "Subtracting logs divides the numbers inside: $\\log_{2} 48 - \\log_{2} 3$ is $\\log_{2} 16$, not $\\log_{2} 45$.",
      "对数相减就是里面的数相除：$\\log_{2} 48 - \\log_{2} 3$ 是 $\\log_{2} 16$，不是 $\\log_{2} 45$。",
    ),
    hardWatch: t(
      "The power rule applies only to the factor with the exponent: if $\\log_{2} x = 3$ and $\\log_{2} y = 5$, then $\\log_{2} (x^2 y) = 2(3) + 5 = 11$, not $2(3 + 5) = 16$.",
      "幂法则只作用于带指数的那个因数：若 $\\log_{2} x = 3$，$\\log_{2} y = 5$，则 $\\log_{2} (x^2 y) = 2(3) + 5 = 11$，不是 $2(3 + 5) = 16$。",
    ),
    tip: t(
      "With the same base, a difference of logarithms is the logarithm of the quotient: $\\log_b m - \\log_b n = \\log_b \\frac{m}{n}$. So $\\log_2 20 - \\log_2 5 = \\log_2 4 = 2$. Subtracting the arguments to get $\\log_2 15$ is the invalid move, since logarithms do not distribute that way.",
      "底数相同时，对数之差等于商的对数：$\\log_b m - \\log_b n = \\log_b \\frac{m}{n}$。所以 $\\log_2 20 - \\log_2 5 = \\log_2 4 = 2$。把真数相减得到 $\\log_2 15$ 是错误的，对数不能这样分配。",
    ),
    hardTip: t(
      "A product inside splits into a sum, and an exponent comes down as a multiplier: $\\log_b(x^2 y) = 2\\log_b x + \\log_b y$. If $\\log_b x = 2$ and $\\log_b y = 5$, the value is $4 + 5 = 9$. The exponent belongs only to its own factor, so do not multiply the second logarithm too.",
      "真数中的乘积可以拆成和，指数可以提到前面作为系数：$\\log_b(x^2 y) = 2\\log_b x + \\log_b y$。若 $\\log_b x = 2$，$\\log_b y = 5$，结果是 $4 + 5 = 9$。指数只属于自己的因式，所以不要把第二个对数也乘上。",
    ),
  },
  "act-exam-relating-exponential-and-logarithmic-forms": {
    intro: t(
      "$3^x = 81$ and $x = \\log_{3} 81$ say the same thing: the base stays $3$ and the logarithm is the exponent.\n\nCheck: $\\log_{3} 81 = 4$ and $3^4 = 81$.\n\nIn this lesson we rewrite equations between exponential and logarithmic form.",
      "$3^x = 81$ 与 $x = \\log_{3} 81$ 说的是同一件事：底数仍是 $3$，对数就是指数。\n\n检验：$\\log_{3} 81 = 4$，而 $3^4 = 81$。\n\n本课我们在指数形式与对数形式之间改写方程。",
    ),
    watch: t(
      "The base of the power becomes the base of the log: $3^x = 81$ is $x = \\log_{3} 81$, not $x = \\log_{81} 3$.",
      "幂的底数就是对数的底数：$3^x = 81$ 是 $x = \\log_{3} 81$，不是 $x = \\log_{81} 3$。",
    ),
    hardWatch: t(
      "Going from log to power, the base is raised to the log's value: $\\log_{4} x = 3$ means $x = 4^3 = 64$, not $3^4 = 81$.",
      "从对数改写为幂时，底数的指数是对数的值：$\\log_{4} x = 3$ 意味着 $x = 4^3 = 64$，不是 $3^4 = 81$。",
    ),
    tip: t(
      "An exponential statement converts to a logarithm through $b^x = a \\iff x = \\log_b a$. The base stays the base, and the exponent stands alone. So $2^x = 11$ becomes $x = \\log_2 11$. Writing $\\log_{11} 2$ swaps the base and the argument, the classic wrong choice.",
      "指数式可以通过 $b^x = a \\iff x = \\log_b a$ 化成对数式。底数仍是底数，指数单独放在一边。所以 $2^x = 11$ 变成 $x = \\log_2 11$。写成 $\\log_{11} 2$ 是把底数和真数对调了，这是典型的错误选项。",
    ),
    hardTip: t(
      "Going the other way, the value of a logarithm becomes the exponent on the base. So $\\log_4 x = 3$ means $x = 4^3$. The base stays at the bottom of the power. Multiplying as $x = 4 \\cdot 3$, or writing $3^4$, misreads what the logarithm states.",
      "反过来，对数的值就成为底数上的指数。所以 $\\log_4 x = 3$ 表示 $x = 4^3$。底数仍在幂的下方。写成相乘的 $x = 4 \\cdot 3$，或者写成 $3^4$，都误解了这个对数的含义。",
    ),
  },
  "act-exam-solving-logarithmic-equations": {
    intro: t(
      "To solve $\\log_{3} (x - 3) = 2$, write it as a power: $x - 3 = 3^2 = 9$, so $x = 12$.\n\nCheck: $\\log_{3} (12 - 3) = \\log_{3} 9 = 2$.\n\nIn this lesson we solve equations with logarithms by rewriting them as powers.",
      "解 $\\log_{3} (x - 3) = 2$，把它写成幂：$x - 3 = 3^2 = 9$，所以 $x = 12$。\n\n检验：$\\log_{3} (12 - 3) = \\log_{3} 9 = 2$。\n\n本课我们把含对数的方程改写成幂来求解。",
    ),
    watch: t(
      "The base is raised to the right side: $x - 3 = 3^2 = 9$, not $2^3 = 8$.",
      "底数的指数是等号右边的值：$x - 3 = 3^2 = 9$，不是 $2^3 = 8$。",
    ),
    hardWatch: t(
      "Combine a sum of logs into one log first: $\\log_{2} x + \\log_{2} 5 = 4$ becomes $\\log_{2} (5x) = 4$, so $5x = 16$ and $x = \\frac{16}{5}$; the $5$ multiplies $x$, it is not added to it.",
      "先把对数之和合成一个对数：$\\log_{2} x + \\log_{2} 5 = 4$ 化为 $\\log_{2} (5x) = 4$，所以 $5x = 16$，$x = \\frac{16}{5}$；$5$ 是乘以 $x$，不是加到 $x$ 上。",
    ),
    tip: t(
      "Convert the logarithm to exponential form, which removes it. Then solve the linear equation inside. For $\\log_2(x + 1) = 3$: $x + 1 = 2^3 = 8$, so $x = 7$. Make sure to raise the base to the given value; multiplying them instead gives a different and wrong number.",
      "把对数化成指数形式，就去掉了对数。再解里面的线性方程。对 $\\log_2(x + 1) = 3$：$x + 1 = 2^3 = 8$，所以 $x = 7$。一定要把底数升到给定的次方；改成相乘会得到另一个错误的数。",
    ),
    hardTip: t(
      "Two logarithms with the same base must first merge into one, because a sum becomes the logarithm of a product. For $\\log_2 x + \\log_2 5 = 4$: $\\log_2 (5x) = 4$, so $5x = 16$ and $x = \\frac{16}{5}$. Treating $\\log_2 5$ as just the number $5$ is the mistake to avoid.",
      "两个同底的对数必须先合并成一个，因为和等于乘积的对数。对 $\\log_2 x + \\log_2 5 = 4$：$\\log_2 (5x) = 4$，所以 $5x = 16$，$x = \\frac{16}{5}$。把 $\\log_2 5$ 当作数字 $5$ 是要避免的错误。",
    ),
  },
  "act-exam-identifying-features-of-logarithmic-functions": {
    intro: t(
      "A logarithm takes only positive inputs, so $f(x) = \\log_{2} (x - 5)$ needs $x - 5 > 0$: its domain is $x > 5$.\n\nCheck: at $x = 6$, $f(6) = \\log_{2} 1 = 0$; at $x = 5$ the input would be $0$, which has no logarithm.\n\nIn this lesson we find the domain, intercepts and asymptote of logarithmic functions.",
      "对数只接受正的输入，所以 $f(x) = \\log_{2} (x - 5)$ 需要 $x - 5 > 0$：定义域是 $x > 5$。\n\n检验：$x = 6$ 时，$f(6) = \\log_{2} 1 = 0$；$x = 5$ 时输入为 $0$，没有对数。\n\n本课我们求对数函数的定义域、截距和渐近线。",
    ),
    watch: t(
      "The inequality is strict: the domain of $\\log_{2} (x - 5)$ is $x > 5$, not $x \\ge 5$.",
      "不等号是严格的：$\\log_{2} (x - 5)$ 的定义域是 $x > 5$，不是 $x \\ge 5$。",
    ),
    hardWatch: t(
      "The asymptote is where the input reaches $0$: for $y = \\log_{3} (x + 2) + 4$ it is $x = -2$, not $x = 2$; the $+4$ moves the graph up and leaves the asymptote in place.",
      "渐近线在输入为 $0$ 的地方：$y = \\log_{3} (x + 2) + 4$ 的渐近线是 $x = -2$，不是 $x = 2$；$+4$ 使图像上移，渐近线不动。",
    ),
    tip: t(
      "A logarithm accepts only positive inputs, so set the expression inside greater than $0$ and solve. For $\\log_2(x + 5)$: $x + 5 > 0$ gives $x > -5$. Using $\\ge$ wrongly includes the endpoint, since the logarithm of $0$ is undefined. The base has no effect on this domain.",
      "对数只接受正的输入，所以令里面的表达式大于 $0$ 并求解。对 $\\log_2(x + 5)$：$x + 5 > 0$ 得 $x > -5$。用 $\\ge$ 就错误地包含了端点，因为 $0$ 的对数无定义。底数不影响这个定义域。",
    ),
    hardTip: t(
      "The vertical asymptote of a logarithm is where its input equals $0$. Solve that equation and ignore constants outside the logarithm, which only shift the graph up or down. For $y = \\log_3(x - 2) + 4$, the asymptote is $x = 2$. A value such as $y = 4$ is a horizontal line, not an asymptote here.",
      "对数的竖直渐近线在输入等于 $0$ 的地方。解这个方程，并忽略对数外的常数，它只让图象上下移动。对 $y = \\log_3(x - 2) + 4$，渐近线是 $x = 2$。像 $y = 4$ 这样的是水平线，在这里不是渐近线。",
    ),
  },
  "act-exam-determining-domain-from-an-equation": {
    intro: t(
      "A fraction cannot have a denominator of $0$, so $f(x) = \\frac{5}{x - 3}$ has domain $x \\ne 3$.\n\nCheck: at $x = 3$ the denominator is $3 - 3 = 0$; at $x = 4$, $f(4) = 5$.\n\nIn this lesson we find the domain of a function from its equation: denominators and square roots.",
      "分母不能为 $0$，所以 $f(x) = \\frac{5}{x - 3}$ 的定义域是 $x \\ne 3$。\n\n检验：$x = 3$ 时分母为 $3 - 3 = 0$；$x = 4$ 时 $f(4) = 5$。\n\n本课我们由方程求函数的定义域：分母与平方根。",
    ),
    watch: t(
      "Set the denominator to $0$ and solve: $x - 3 = 0$ gives the excluded value $3$, not $-3$.",
      "令分母为 $0$ 并求解：$x - 3 = 0$ 给出要排除的值 $3$，不是 $-3$。",
    ),
    hardWatch: t(
      "Under a square root the expression must be at least $0$: $\\sqrt{2x - 10}$ needs $2x - 10 \\ge 0$, so $x \\ge 5$. At $x = 5$ the root is $0$; at $x = 4$ it would be $\\sqrt{-2}$.",
      "平方根下的式子必须不小于 $0$：$\\sqrt{2x - 10}$ 需要 $2x - 10 \\ge 0$，所以 $x \\ge 5$。$x = 5$ 时根号为 $0$；$x = 4$ 时会得到 $\\sqrt{-2}$。",
    ),
    tip: t(
      "The domain of a fraction excludes any input that makes the denominator zero. Set the denominator to zero, solve, and exclude that value. For $f(x) = \\frac{3}{x + 5}$, the domain is $x \\ne -5$. The numerator's value never matters, even if it happens to be large.",
      "分式的定义域要排除使分母为零的输入。令分母为零，求解，再排除这个值。对 $f(x) = \\frac{3}{x + 5}$，定义域是 $x \\ne -5$。分子的值从不起作用，哪怕它很大。",
    ),
    hardTip: t(
      "A square root requires what is under it to be at least $0$. Solve the inequality by adding, then dividing. For $f(x) = \\sqrt{2x - 8}$: $2x \\ge 8$, so $x \\ge 4$. Unlike a denominator, the boundary value is allowed here, because the root of $0$ exists.",
      "平方根要求根号下的量至少为 $0$。先加后除解这个不等式。对 $f(x) = \\sqrt{2x - 8}$：$2x \\ge 8$，所以 $x \\ge 4$。与分母不同，这里边界值是允许的，因为 $0$ 的平方根存在。",
    ),
  },
  "act-exam-reading-domain-from-a-graph": {
    intro: t(
      "A segment runs from $(-3, 4)$ to $(5, -2)$, endpoints included. Its domain is the set of $x$-values it covers: $-3 \\le x \\le 5$.\n\nCheck: the leftmost point has $x = -3$ and the rightmost has $x = 5$.\n\nIn this lesson we read the domain and range of a function from its graph.",
      "一条线段从 $(-3, 4)$ 到 $(5, -2)$，包含端点。它的定义域是它覆盖的 $x$ 值：$-3 \\le x \\le 5$。\n\n检验：最左边的点 $x = -3$，最右边的点 $x = 5$。\n\n本课我们从图像读出函数的定义域和值域。",
    ),
    watch: t(
      "The domain uses $x$-coordinates only: for this segment it is $-3 \\le x \\le 5$, whatever the heights are.",
      "定义域只用 $x$ 坐标：这条线段的定义域是 $-3 \\le x \\le 5$，与高度无关。",
    ),
    hardWatch: t(
      "The range uses the $y$-coordinates, written from lowest to highest: here $-2 \\le y \\le 4$, not $-3 \\le y \\le 5$ and not $4 \\le y \\le -2$.",
      "值域用 $y$ 坐标，从小写到大：这里是 $-2 \\le y \\le 4$，不是 $-3 \\le y \\le 5$，也不是 $4 \\le y \\le -2$。",
    ),
    tip: t(
      "The domain is what the graph covers horizontally. Look down to the $x$-axis from the leftmost and rightmost points of the segment. A segment from $(1, -2)$ to $(5, 3)$ has domain $1 \\le x \\le 5$. Solid endpoints use $\\le$, and reading the $y$-values gives the range, which is the wrong set.",
      "定义域是图象在水平方向覆盖的范围。从线段最左和最右的点向 $x$ 轴看。从 $(1, -2)$ 到 $(5, 3)$ 的线段，定义域是 $1 \\le x \\le 5$。包含端点时用 $\\le$；读 $y$ 值得到的是值域，是错误的集合。",
    ),
    hardTip: t(
      "The range is what the graph covers vertically, so read the lowest and highest points on the $y$-axis. A segment from $(1, -2)$ to $(5, 3)$ has range $-2 \\le y \\le 3$. Use the $y$-coordinates of the endpoints, not their $x$-coordinates, and write the smaller number first.",
      "值域是图象在竖直方向覆盖的范围，所以要在 $y$ 轴上读最低点和最高点。从 $(1, -2)$ 到 $(5, 3)$ 的线段，值域是 $-2 \\le y \\le 3$。要用端点的 $y$ 坐标，不是 $x$ 坐标，并把较小的数写在前面。",
    ),
  },
  "act-exam-finding-asymptotes-of-a-rational-function": {
    intro: t(
      "The graph of $y = \\frac{3}{x - 4}$ has a vertical asymptote where the denominator is $0$: $x = 4$.\n\nCheck: at $x = 4.01$, $y = \\frac{3}{0.01} = 300$, and the values grow without bound as $x$ nears $4$.\n\nIn this lesson we find the vertical and horizontal asymptotes of rational functions.",
      "$y = \\frac{3}{x - 4}$ 的图像在分母为 $0$ 处有竖直渐近线：$x = 4$。\n\n检验：$x = 4.01$ 时，$y = \\frac{3}{0.01} = 300$，$x$ 越接近 $4$，函数值越大。\n\n本课我们求有理函数的竖直渐近线和水平渐近线。",
    ),
    watch: t(
      "Solve $x - 4 = 0$: the asymptote is $x = 4$, not $x = -4$, and not the numerator $3$.",
      "解 $x - 4 = 0$：渐近线是 $x = 4$，不是 $x = -4$，也不是分子 $3$。",
    ),
    hardWatch: t(
      "For large $x$, $\\frac{2x}{x - 4}$ approaches $2$, so $y = \\frac{2x}{x - 4} + 1$ has horizontal asymptote $y = 2 + 1 = 3$; at $x = 1004$, $y = 2.008 + 1$. Do not drop the added $1$.",
      "当 $x$ 很大时，$\\frac{2x}{x - 4}$ 趋近于 $2$，所以 $y = \\frac{2x}{x - 4} + 1$ 的水平渐近线是 $y = 2 + 1 = 3$；$x = 1004$ 时 $y = 2.008 + 1$。不要丢掉加上的 $1$。",
    ),
    tip: t(
      "A vertical asymptote occurs where the denominator is zero and the numerator is not. Solve for the input and write the answer as a vertical line. For $y = \\frac{3}{x + 2}$, the asymptote is $x = -2$. Watch the sign, and do not answer with an equation for $y$.",
      "竖直渐近线出现在分母为零而分子不为零的地方。求出这个输入，答案写成一条竖直线。对 $y = \\frac{3}{x + 2}$，渐近线是 $x = -2$。注意符号，也不要写成 $y$ 的方程。",
    ),
    hardTip: t(
      "A horizontal asymptote shows the value for very large $x$. With equal degrees on top and bottom, the fraction approaches the ratio of leading coefficients; a constant outside then shifts this. For $y = \\frac{2x}{x + 3} - 1$, the fraction approaches $2$, so the line is $y = 1$. Do not forget the shift.",
      "水平渐近线表示 $x$ 很大时的值。分子分母次数相同时，分数趋向于首项系数之比；外面的常数再把它平移。对 $y = \\frac{2x}{x + 3} - 1$，分数趋向于 $2$，所以这条线是 $y = 1$。不要忘了平移。",
    ),
  },
  "act-exam-describing-behavior-of-a-function-graph": {
    intro: t(
      "As $x$ grows, $x^3$ grows without bound, so $f(x) = -2x^3$ decreases without bound.\n\nCheck: $f(10) = -2000$ and $f(100) = -2000000$.\n\nIn this lesson we describe what a polynomial graph does far to the left and far to the right.",
      "当 $x$ 增大时，$x^3$ 无限增大，所以 $f(x) = -2x^3$ 无限减小。\n\n检验：$f(10) = -2000$，$f(100) = -2000000$。\n\n本课我们描述多项式图像在最左端和最右端的走向。",
    ),
    watch: t(
      "The sign of the leading coefficient matters: $x^3$ rises to the right, but $-2x^3$ falls.",
      "首项系数的符号很重要：$x^3$ 向右上升，而 $-2x^3$ 向右下降。",
    ),
    hardWatch: t(
      "The leading term decides: $3x^4 - 5x$ has even degree and a positive coefficient, so it rises on both sides; $f(-10) = 30050$ and $f(10) = 29950$.",
      "由首项决定：$3x^4 - 5x$ 次数为偶数且系数为正，所以两端都上升；$f(-10) = 30050$，$f(10) = 29950$。",
    ),
    tip: t(
      "For large $x$, the highest power dominates. A positive input to any power stays positive, so the coefficient's sign decides the direction. For $f(x) = -3x^5$, the values fall without bound as $x$ grows. Thinking only about the odd power, without the coefficient, leads to the opposite answer.",
      "$x$ 很大时，最高次项起决定作用。正的输入的任何次方仍是正数，所以方向由系数的符号决定。对 $f(x) = -3x^5$，随着 $x$ 增大，值无限下降。只考虑奇次幂而不看系数，就会得出相反的答案。",
    ),
    hardTip: t(
      "End behavior comes from the leading term alone. With even degree, both ends go the same way: up for a positive coefficient, down for a negative one. So $2x^4 + 5x$ rises on both sides. With odd degree, the ends go opposite ways. Lower terms, like the $5x$, do not matter at the extremes.",
      "端点行为只由首项决定。次数为偶数时，两端方向相同：系数为正都向上，系数为负都向下。所以 $2x^4 + 5x$ 两端都上升。次数为奇数时，两端方向相反。低次项，如这里的 $5x$，在极端处不起作用。",
    ),
  },
  "act-exam-determining-the-range-of-a-function": {
    intro: t(
      "Since $x^2 \\ge 0$, $f(x) = 2x^2 + 3$ is never less than $3$: its range is $y \\ge 3$.\n\nCheck: $f(0) = 3$ and $f(1) = 5$, and no input gives less than $3$.\n\nIn this lesson we find the range of quadratic and absolute value functions.",
      "因为 $x^2 \\ge 0$，$f(x) = 2x^2 + 3$ 永远不小于 $3$：值域是 $y \\ge 3$。\n\n检验：$f(0) = 3$，$f(1) = 5$，没有输入能得到小于 $3$ 的值。\n\n本课我们求二次函数和绝对值函数的值域。",
    ),
    watch: t(
      "A positive coefficient on $x^2$ gives a least value: the range of $2x^2 + 3$ is $y \\ge 3$, not $y \\le 3$.",
      "$x^2$ 的系数为正时函数有最小值：$2x^2 + 3$ 的值域是 $y \\ge 3$，不是 $y \\le 3$。",
    ),
    hardWatch: t(
      "A minus sign in front of the bars flips the direction: $-|x - 1| + 5$ is at most $5$, so its range is $y \\le 5$; $f(1) = 5$ and $f(3) = 3$.",
      "绝对值前的负号使方向反转：$-|x - 1| + 5$ 最多为 $5$，所以值域是 $y \\le 5$；$f(1) = 5$，$f(3) = 3$。",
    ),
    tip: t(
      "A square is never negative, so a quadratic like $a x^2 + c$ with positive $a$ is smallest at $x = 0$. There the value is $c$, and the range is everything at or above it. For $f(x) = 3x^2 + 5$, the range is $y \\ge 5$. Stating a domain restriction on $x$ answers the wrong question.",
      "平方绝不为负，所以 $a$ 为正的二次函数 $a x^2 + c$ 在 $x = 0$ 处最小。此时的值是 $c$，值域是所有不小于它的数。对 $f(x) = 3x^2 + 5$，值域是 $y \\ge 5$。写出 $x$ 的定义域限制就答错了问题。",
    ),
    hardTip: t(
      "A negated absolute value is at most $0$, so it caps the function. The outside constant then gives the maximum, and the range lies at or below it. For $f(x) = -|x - 2| + 6$, the range is $y \\le 6$. The minus sign flips the direction, and the number inside the bars has no effect.",
      "取负的绝对值至多为 $0$，所以它给函数设了上限。外面的常数就是最大值，值域在它以下（含它本身）。对 $f(x) = -|x - 2| + 6$，值域是 $y \\le 6$。负号翻转了方向，绝对值里的数不起作用。",
    ),
  },
  "act-exam-translating-function-graphs-vertically": {
    intro: t(
      "Shifting $y = 2x + 1$ up $4$ units adds $4$ to every output: $y = 2x + 5$.\n\nCheck: the point $(0, 1)$ moves to $(0, 5)$, and $2(0) + 5 = 5$.\n\nIn this lesson we shift graphs up and down and track what changes in the equation.",
      "把 $y = 2x + 1$ 向上平移 $4$ 个单位，就是给每个输出加 $4$：$y = 2x + 5$。\n\n检验：点 $(0, 1)$ 移到 $(0, 5)$，而 $2(0) + 5 = 5$。\n\n本课我们把图像上下平移，并跟踪方程的变化。",
    ),
    watch: t(
      "A vertical shift changes the constant, not the slope: $y = 2x + 5$, not $y = 6x + 1$.",
      "竖直平移改变的是常数项，不是斜率：$y = 2x + 5$，不是 $y = 6x + 1$。",
    ),
    hardWatch: t(
      "After shifting $y = (x - 3)^2$ down $4$, solve $(x - 3)^2 - 4 = 0$: $x - 3 = \\pm 2$, so the $x$-intercepts are $x = 1$ and $x = 5$; check $(1 - 3)^2 = 4$.",
      "把 $y = (x - 3)^2$ 向下平移 $4$ 后，解 $(x - 3)^2 - 4 = 0$：$x - 3 = \\pm 2$，所以 $x$ 轴截距是 $x = 1$ 和 $x = 5$；检验 $(1 - 3)^2 = 4$。",
    ),
    tip: t(
      "Shifting up by $k$ adds $k$ to the output, so add it to the whole right side, then combine with any constant there. For $y = 2x + 1$ shifted up $5$: $y = 2x + 6$. The slope stays the same. Adding to the $x$ inside instead would be a horizontal move.",
      "向上平移 $k$ 就是给输出加 $k$，所以加到整个右边，再与那里的常数合并。$y = 2x + 1$ 向上移 $5$：$y = 2x + 6$。斜率不变。如果加到里面的 $x$ 上，就成了水平移动。",
    ),
    hardTip: t(
      "After shifting down, subtract from the output, then find the intercepts by setting $y = 0$ and solving. For $y = (x - 3)^2$ moved down $9$: $(x - 3)^2 = 9$, so $x - 3 = \\pm 3$, giving $0$ and $6$. Take both roots, and add the $3$ back to each.",
      "向下平移后，从输出减去，再令 $y = 0$ 求截距。$y = (x - 3)^2$ 向下移 $9$：$(x - 3)^2 = 9$，所以 $x - 3 = \\pm 3$，得 $0$ 和 $6$。两个根都要取，并给每个根加回 $3$。",
    ),
  },
  "act-exam-translating-horizontally-and-reflecting-graphs": {
    intro: t(
      "Shifting $y = x^2$ right $3$ units replaces $x$ with $x - 3$: $y = (x - 3)^2$.\n\nCheck: the vertex $(0, 0)$ moves to $(3, 0)$, and $(3 - 3)^2 = 0$.\n\nIn this lesson we shift graphs left and right and reflect them across the axes.",
      "把 $y = x^2$ 向右平移 $3$ 个单位，就是把 $x$ 换成 $x - 3$：$y = (x - 3)^2$。\n\n检验：顶点 $(0, 0)$ 移到 $(3, 0)$，而 $(3 - 3)^2 = 0$。\n\n本课我们把图像左右平移，并关于坐标轴作对称。",
    ),
    watch: t(
      "Right $3$ is $x - 3$, not $x + 3$; and $x^2 + 3$ would move the graph up, not right.",
      "向右 $3$ 是 $x - 3$，不是 $x + 3$；而 $x^2 + 3$ 是向上平移，不是向右。",
    ),
    hardWatch: t(
      "Reflecting across the $x$-axis negates every output: $y = (x - 2)^2 + 5$ becomes $y = -(x - 2)^2 - 5$, so the vertex $(2, 5)$ goes to $(2, -5)$; the $x$-coordinate stays.",
      "关于 $x$ 轴对称就是把每个输出取相反数：$y = (x - 2)^2 + 5$ 变为 $y = -(x - 2)^2 - 5$，顶点 $(2, 5)$ 变到 $(2, -5)$；$x$ 坐标不变。",
    ),
    tip: t(
      "A horizontal shift changes the input, against what your intuition may say: moving right by $h$ replaces $x$ with $x - h$. So $y = 2x^2$ moved right $3$ is $y = 2(x - 3)^2$. Writing $x + 3$ moves it left, and placing the $3$ outside the square moves it vertically.",
      "水平平移改变的是输入，这与直觉相反：向右移 $h$ 是把 $x$ 换成 $x - h$。所以 $y = 2x^2$ 向右移 $3$ 是 $y = 2(x - 3)^2$。写成 $x + 3$ 是向左移，把 $3$ 放在平方外面则是竖直移动。",
    ),
    hardTip: t(
      "First read the vertex from the form $y = (x - h)^2 + k$, which is $(h, k)$. A reflection across the $x$-axis negates only the $y$-coordinate. So $y = (x - 2)^2 - 5$ has vertex $(2, -5)$, which moves to $(2, 5)$. Negating both coordinates is a reflection through the origin instead.",
      "先从 $y = (x - h)^2 + k$ 读出顶点 $(h, k)$。关于 $x$ 轴的翻折只把 $y$ 坐标变号。所以 $y = (x - 2)^2 - 5$ 的顶点 $(2, -5)$ 变为 $(2, 5)$。两个坐标都变号，是关于原点的对称。",
    ),
  },
  "act-exam-matching-a-graph-to-an-equation": {
    intro: t(
      "A parabola that opens down and crosses the $x$-axis at $-1$ and $3$ fits $y = -(x + 1)(x - 3)$.\n\nCheck: $x = -1$ and $x = 3$ give $0$, and $x = 1$ gives $-(2)(-2) = 4$, a point above the axis.\n\nIn this lesson we match graphs of parabolas to equations by their intercepts, vertex and direction.",
      "开口向下、与 $x$ 轴交于 $-1$ 和 $3$ 的抛物线符合 $y = -(x + 1)(x - 3)$。\n\n检验：$x = -1$ 和 $x = 3$ 都得 $0$，$x = 1$ 得 $-(2)(-2) = 4$，在轴的上方。\n\n本课我们根据截距、顶点和开口方向把抛物线的图像与方程对应起来。",
    ),
    watch: t(
      "An intercept at $-1$ comes from the factor $x + 1$, not $x - 1$; and a leading minus sign is what makes the parabola open down.",
      "截距 $-1$ 来自因式 $x + 1$，不是 $x - 1$；开口向下靠的是前面的负号。",
    ),
    hardWatch: t(
      "In vertex form the vertex $(2, 4)$ of a downward parabola gives $y = -(x - 2)^2 + 4$; check $x = 0$: $-4 + 4 = 0$, so the graph passes through the origin.",
      "顶点式中，开口向下、顶点为 $(2, 4)$ 的抛物线是 $y = -(x - 2)^2 + 4$；检验 $x = 0$：$-4 + 4 = 0$，图像经过原点。",
    ),
    tip: t(
      "Use the graph's $x$-intercepts to write the factors: each crossing at $r$ gives a factor $(x - r)$, with the sign reversed. A parabola opening up that crosses at $3$ and $-1$ fits $y = (x - 3)(x + 1)$. A positive leading coefficient confirms the upward shape. Same-sign factors are the common error.",
      "用图象的 $x$ 轴截距写因式：在 $r$ 处穿过，对应因式 $(x - r)$，符号相反。开口向上、在 $3$ 和 $-1$ 处穿过的抛物线符合 $y = (x - 3)(x + 1)$。首项系数为正，证实了开口向上。因式符号写错是常见错误。",
    ),
    hardTip: t(
      "Read the vertex and the direction, and then use vertex form $y = a(x - h)^2 + k$. A parabola opening down with vertex $(2, 5)$ fits $y = -(x - 2)^2 + 5$. Check two things: the negative sign in front, for the direction, and the sign of $h$, which is opposite inside the parentheses.",
      "读出顶点和开口方向，再用顶点式 $y = a(x - h)^2 + k$。开口向下、顶点为 $(2, 5)$ 的抛物线符合 $y = -(x - 2)^2 + 5$。检查两点：前面的负号决定方向，括号内 $h$ 的符号相反。",
    ),
  },
  "act-exam-interpreting-piecewise-graphs": {
    intro: t(
      "Suppose a graph shows the line $y = x + 3$ for $x < 1$ and the horizontal ray $y = 2$ for $x \\ge 1$. To find $f(-2)$, use the piece above $x = -2$: $f(-2) = -2 + 3 = 1$.\n\nCheck: the point $(-2, 1)$ lies on the slanted piece, and $-2 < 1$.\n\nIn this lesson we read values and features from the graph of a piecewise function.",
      "设图像在 $x < 1$ 时是直线 $y = x + 3$，在 $x \\ge 1$ 时是水平射线 $y = 2$。求 $f(-2)$，看 $x = -2$ 上方的那一段：$f(-2) = -2 + 3 = 1$。\n\n检验：点 $(-2, 1)$ 在斜的那一段上，且 $-2 < 1$。\n\n本课我们从分段函数的图像读出函数值和特征。",
    ),
    watch: t(
      "Use only the piece whose interval contains the input; an open circle marks a point the function does not take.",
      "只用区间包含该输入的那一段；空心圆表示函数不取的点。",
    ),
    hardWatch: t(
      "$f$ is constant where its graph is horizontal: here on $x \\ge 1$, where $f(x) = 2$; any interval that reaches into the slanted piece is not one where $f$ is constant.",
      "图像水平的地方 $f$ 为常数：这里是 $x \\ge 1$，此处 $f(x) = 2$；任何伸进斜的那一段的区间上 $f$ 都不是常数。",
    ),
    tip: t(
      "To read a value from a graph, find the input on the $x$-axis, move vertically until you hit the piece covering that input, then read the height. A piecewise graph may have several parts, so select the part above that input. Reporting the input itself or a nearby endpoint's height is the common slip.",
      "要从图象读值，在 $x$ 轴上找到输入，竖直移动到覆盖这个输入的那一段，再读高度。分段图象可能有几个部分，所以要选这个输入上方的那部分。报告输入本身或相邻端点的高度是常见的疏漏。",
    ),
    hardTip: t(
      "A function is constant where its graph is horizontal. Locate the flat piece and state the $x$-interval it spans, using the point where it begins or ends. Note that the answer is a set of $x$-values, not the constant height. A slanted piece that has a gentle slope is not constant.",
      "函数在图象水平的地方是常数。找到平的那一段，用它开始或结束的点写出它覆盖的 $x$ 区间。注意答案是一组 $x$ 值，而不是那个常数高度。坡度平缓的斜线段也不是常数。",
    ),
  },
  "act-exam-working-with-arithmetic-sequences": {
    intro: t(
      "In $4, 9, 14, 19, \\ldots$ each term is $5$ more than the one before, so the next term is $24$.\n\nCheck: $9 - 4 = 14 - 9 = 19 - 14 = 5$, and $24 - 19 = 5$.\n\nIn this lesson we find the common difference and terms of arithmetic sequences.",
      "在 $4, 9, 14, 19, \\ldots$ 中，每一项比前一项多 $5$，所以下一项是 $24$。\n\n检验：$9 - 4 = 14 - 9 = 19 - 14 = 5$，且 $24 - 19 = 5$。\n\n本课我们求等差数列的公差和各项。",
    ),
    watch: t(
      "Add the difference to the last term shown: the next term is $19 + 5 = 24$, not $19 + 1$.",
      "把公差加到给出的最后一项上：下一项是 $19 + 5 = 24$，不是 $19 + 1$。",
    ),
    hardWatch: t(
      "Between two terms, divide by the number of steps: if $a_5 = 23$ and $a_9 = 43$, there are $9 - 5 = 4$ steps, so $d = \\frac{43 - 23}{4} = 5$; check $23 + 4 \\cdot 5 = 43$.",
      "两项之间要除以步数：若 $a_5 = 23$，$a_9 = 43$，共 $9 - 5 = 4$ 步，所以 $d = \\frac{43 - 23}{4} = 5$；检验 $23 + 4 \\cdot 5 = 43$。",
    ),
    tip: t(
      "An arithmetic sequence adds the same difference each step. Subtract neighbouring terms to find it, then add it to the last term shown. In $3, 7, 11, \\ldots$ the difference is $4$, so the next term is $15$. Check at least two gaps, because a sequence that multiplies has unequal gaps.",
      "等差数列每一步加相同的公差。用相邻两项相减求公差，再加到最后一项上。在 $3, 7, 11, \\ldots$ 中公差是 $4$，所以下一项是 $15$。至少检查两个间隔，因为按倍数增长的数列间隔不相等。",
    ),
    hardTip: t(
      "For terms that are not neighbours, the common difference is the change in value over the number of steps between them. If the $4$th term is $10$ and the $9$th is $25$: the change is $15$ over $5$ steps, so the difference is $3$. Dividing by the term number itself is the trap.",
      "两项不相邻时，公差等于值的变化除以它们之间的步数。若第 $4$ 项是 $10$，第 $9$ 项是 $25$：变化 $15$，共 $5$ 步，公差是 $3$。除以项的序号本身就是陷阱。",
    ),
  },
  "act-exam-finding-a-term-of-a-geometric-sequence": {
    intro: t(
      "In $2, 6, 18, \\ldots$ each term is $3$ times the one before, so the next term is $18 \\cdot 3 = 54$.\n\nCheck: $\\frac{6}{2} = \\frac{18}{6} = 3$.\n\nIn this lesson we find the common ratio and terms of geometric sequences.",
      "在 $2, 6, 18, \\ldots$ 中，每一项是前一项的 $3$ 倍，所以下一项是 $18 \\cdot 3 = 54$。\n\n检验：$\\frac{6}{2} = \\frac{18}{6} = 3$。\n\n本课我们求等比数列的公比和各项。",
    ),
    watch: t(
      "A geometric sequence multiplies: the next term after $18$ is $54$, not $18 + 12 = 30$.",
      "等比数列是相乘：$18$ 之后是 $54$，不是 $18 + 12 = 30$。",
    ),
    hardWatch: t(
      "The $n$th term is $a r^{n - 1}$: with $a = 2$ and $r = 3$, the $5$th term is $2 \\cdot 3^4 = 162$, not $2 \\cdot 3^5 = 486$; listing gives $2, 6, 18, 54, 162$.",
      "第 $n$ 项是 $a r^{n - 1}$：$a = 2$，$r = 3$ 时，第 $5$ 项是 $2 \\cdot 3^4 = 162$，不是 $2 \\cdot 3^5 = 486$；逐项列出为 $2, 6, 18, 54, 162$。",
    ),
    tip: t(
      "A geometric sequence multiplies by the same ratio each step. Divide a term by the previous one to get the ratio, then multiply the last term shown. In $2, 6, 18, \\ldots$ the ratio is $3$, so the next term is $54$. Adding the gap treats it as arithmetic, which is the wrong pattern.",
      "等比数列每一步乘相同的公比。用一项除以前一项得公比，再乘最后一项。在 $2, 6, 18, \\ldots$ 中公比是 $3$，所以下一项是 $54$。加上差值是把它当作等差数列，模式错了。",
    ),
    hardTip: t(
      "The $n$th term of a geometric sequence is $a_n = a_1 r^{n - 1}$. The first term has no factor of $r$, so the exponent is one less than the term number. With first term $2$ and ratio $3$, the $5$th term is $2(3)^4 = 162$. Multiplying first and then raising to a power is the order error.",
      "等比数列的第 $n$ 项是 $a_n = a_1 r^{n - 1}$。第一项没有 $r$ 因子，所以指数比项数小 $1$。首项 $2$、公比 $3$ 时，第 $5$ 项是 $2(3)^4 = 162$。先相乘再乘方就是顺序错误。",
    ),
  },
  "act-exam-writing-an-explicit-formula-for-a-sequence": {
    intro: t(
      "The sequence $5, 8, 11, \\ldots$ starts at $5$ and adds $3$ each time. The $n$th term is $n - 1$ steps after the first, so $a_n = 5 + 3(n - 1)$.\n\nCheck: $a_1 = 5 + 0 = 5$ and $a_3 = 5 + 3(2) = 11$.\n\nIn this lesson we write explicit formulas for arithmetic and geometric sequences.",
      "数列 $5, 8, 11, \\ldots$ 从 $5$ 开始，每次加 $3$。第 $n$ 项在首项之后 $n - 1$ 步，所以 $a_n = 5 + 3(n - 1)$。\n\n检验：$a_1 = 5 + 0 = 5$，$a_3 = 5 + 3(2) = 11$。\n\n本课我们为等差数列和等比数列写通项公式。",
    ),
    watch: t("Count steps from the first term: $a_n = 5 + 3n$ would make $a_1 = 8$.", "从首项开始数步数：$a_n = 5 + 3n$ 会使 $a_1 = 8$。"),
    hardWatch: t(
      "For $4, 12, 36, \\ldots$ the ratio is $3$, so $a_n = 4(3)^{n - 1}$; check $a_3 = 4 \\cdot 9 = 36$. The exponent is $n - 1$, and $3(4)^{n - 1}$ swaps the first term and the ratio.",
      "对 $4, 12, 36, \\ldots$，公比是 $3$，所以 $a_n = 4(3)^{n - 1}$；检验 $a_3 = 4 \\cdot 9 = 36$。指数是 $n - 1$，而 $3(4)^{n - 1}$ 把首项与公比交换了。",
    ),
    tip: t(
      "An arithmetic formula takes the first term and adds the difference $n - 1$ times: $a_n = a_1 + d(n - 1)$. For $4, 7, 10, \\ldots$: $a_n = 4 + 3(n - 1)$. Test the formula with $n = 1$; it must return the first term. Using $dn$ alone would make it overshoot by one step.",
      "等差数列的公式取首项，再加 $n - 1$ 次公差：$a_n = a_1 + d(n - 1)$。对 $4, 7, 10, \\ldots$：$a_n = 4 + 3(n - 1)$。用 $n = 1$ 检验公式，必须得到首项。只用 $dn$ 就会多走一步。",
    ),
    hardTip: t(
      "If the terms multiply by a fixed ratio, the formula uses a power: $a_n = a_1 r^{n - 1}$. For $2, 6, 18, \\ldots$: $a_n = 2(3)^{n - 1}$. Check $n = 2$, which should give $6$. A formula with the difference added would fit only the first two terms, and it would fail at the third.",
      "各项按固定公比相乘时，公式要用幂：$a_n = a_1 r^{n - 1}$。对 $2, 6, 18, \\ldots$：$a_n = 2(3)^{n - 1}$。用 $n = 2$ 检验，应得 $6$。加公差的公式只符合前两项，到第三项就不成立了。",
    ),
  },
  "act-exam-computing-terms-of-a-recursive-sequence": {
    intro: t(
      "If $a_1 = 2$ and $a_{n+1} = 2a_n + 1$, each term comes from the one before: $a_2 = 2(2) + 1 = 5$ and $a_3 = 2(5) + 1 = 11$.\n\nCheck: $11 - 1 = 10$, which is $2 \\cdot 5$.\n\nIn this lesson we compute terms of sequences defined by a recursive rule.",
      "若 $a_1 = 2$，$a_{n+1} = 2a_n + 1$，每一项由前一项得到：$a_2 = 2(2) + 1 = 5$，$a_3 = 2(5) + 1 = 11$。\n\n检验：$11 - 1 = 10$，正是 $2 \\cdot 5$。\n\n本课我们计算由递推规则定义的数列的项。",
    ),
    watch: t(
      "Go one term at a time: $a_3$ needs $a_2 = 5$ first; putting $n = 3$ into $2n + 1$ gives $7$, which is not a term here.",
      "一项一项地算：求 $a_3$ 先要 $a_2 = 5$；把 $n = 3$ 代入 $2n + 1$ 得到 $7$，它不是这里的项。",
    ),
    hardWatch: t(
      "When each term is the sum of the two before, keep both: with $a_1 = 1$ and $a_2 = 3$, $a_3 = 4$, $a_4 = 7$ and $a_5 = 4 + 7 = 11$.",
      "当每一项是前两项之和时，两项都要保留：$a_1 = 1$，$a_2 = 3$ 时，$a_3 = 4$，$a_4 = 7$，$a_5 = 4 + 7 = 11$。",
    ),
    tip: t(
      "A recursive rule builds each term from the one before, so work one step at a time. With $a_1 = 2$ and $a_{n+1} = 3a_n - 1$: $a_2 = 5$ and $a_3 = 14$. You cannot jump straight to a later term. Stopping one step short gives a wrong option.",
      "递推规则由前一项得到后一项，所以要一步一步来。$a_1 = 2$，$a_{n+1} = 3a_n - 1$ 时：$a_2 = 5$，$a_3 = 14$。不能直接跳到后面的项。少算一步就得到错误选项。",
    ),
    hardTip: t(
      "When a rule uses two previous terms, both starting values are given, and each new term adds the latest two. From $a_1 = 1$ and $a_2 = 4$: the next terms are $5$, $9$ and $14$. Keep a running list, since mistakes arise from adding a term to itself or skipping an index.",
      "规则用到前两项时，两个初始值都已给出，每个新项都是最近两项之和。由 $a_1 = 1$，$a_2 = 4$：接下来是 $5$、$9$、$14$。要边算边列出来，因为错误常来自把一项加到自身或跳过了下标。",
    ),
  },
  "act-exam-summing-an-arithmetic-series": {
    intro: t(
      "The sum of $10$ terms of an arithmetic sequence from $3$ to $30$ is the number of terms times the average of the first and last: $\\frac{10(3 + 30)}{2} = 165$.\n\nCheck: pairing first with last gives $5$ pairs of $33$, and $5 \\cdot 33 = 165$.\n\nIn this lesson we add the terms of arithmetic sequences.",
      "从 $3$ 到 $30$ 的等差数列共 $10$ 项，其和等于项数乘以首末两项的平均数：$\\frac{10(3 + 30)}{2} = 165$。\n\n检验：首尾配对得到 $5$ 对，每对和为 $33$，$5 \\cdot 33 = 165$。\n\n本课我们求等差数列各项之和。",
    ),
    watch: t("Divide by $2$ once: $10(3 + 30) = 330$ counts every pair twice.", "只除以一次 $2$：$10(3 + 30) = 330$ 把每一对算了两次。"),
    hardWatch: t(
      "When only the first terms are listed, find the last term first: for $3, 7, 11, \\ldots$ the $10$th term is $3 + 9 \\cdot 4 = 39$, so the sum is $\\frac{10(3 + 39)}{2} = 210$; there are $9$ steps, not $10$.",
      "只列出前几项时，先求末项：$3, 7, 11, \\ldots$ 的第 $10$ 项是 $3 + 9 \\cdot 4 = 39$，所以和为 $\\frac{10(3 + 39)}{2} = 210$；共 $9$ 步，不是 $10$ 步。",
    ),
    tip: t(
      "The sum of an arithmetic series is the number of terms times the average of the first and last: $S_n = \\frac{n(a_1 + a_n)}{2}$. For $10$ terms from $3$ to $21$: $S = \\frac{10(24)}{2} = 120$. Forgetting to divide by $2$ doubles the result.",
      "等差数列的和等于项数乘首末项的平均数：$S_n = \\frac{n(a_1 + a_n)}{2}$。从 $3$ 到 $21$ 共 $10$ 项：$S = \\frac{10(24)}{2} = 120$。忘了除以 $2$，结果就翻倍了。",
    ),
    hardTip: t(
      "When the last term is missing, get it first with $a_n = a_1 + (n - 1)d$, then use the sum formula. For $2, 5, 8, \\ldots$ over $10$ terms: the last is $2 + 9(3) = 29$, so the sum is $\\frac{10(31)}{2} = 155$. Multiplying by $n$ rather than $n - 1$ overshoots the last term.",
      "缺少末项时，先用 $a_n = a_1 + (n - 1)d$ 求出，再用求和公式。$2, 5, 8, \\ldots$ 共 $10$ 项：末项是 $2 + 9(3) = 29$，和是 $\\frac{10(31)}{2} = 155$。乘 $n$ 而不是 $n - 1$，末项就算多了。",
    ),
  },
  "act-exam-summing-geometric-and-other-series": {
    intro: t(
      "The first $5$ terms of the geometric sequence with first term $2$ and ratio $3$ sum to $\\frac{2(3^5 - 1)}{3 - 1} = \\frac{2 \\cdot 242}{2} = 242$.\n\nCheck: $2 + 6 + 18 + 54 + 162 = 242$.\n\nIn this lesson we sum geometric series and series written with sigma notation.",
      "首项为 $2$、公比为 $3$ 的等比数列前 $5$ 项之和是 $\\frac{2(3^5 - 1)}{3 - 1} = \\frac{2 \\cdot 242}{2} = 242$。\n\n检验：$2 + 6 + 18 + 54 + 162 = 242$。\n\n本课我们求等比级数以及用求和符号写出的级数。",
    ),
    watch: t(
      "The sum is not a single term: the $5$th term is $162$ and the $6$th is $486$, but the sum of five terms is $242$.",
      "和不是某一项：第 $5$ 项是 $162$，第 $6$ 项是 $486$，而前五项之和是 $242$。",
    ),
    hardWatch: t(
      "In $\\sum_{k=1}^{6} (2k + 1)$ the terms are $3, 5, 7, 9, 11, 13$, so the sum is $\\frac{6(3 + 13)}{2} = 48$; the constant $1$ is added six times, once in each term.",
      "在 $\\sum_{k=1}^{6} (2k + 1)$ 中各项是 $3, 5, 7, 9, 11, 13$，所以和为 $\\frac{6(3 + 13)}{2} = 48$；常数 $1$ 每项加一次，共加六次。",
    ),
    tip: t(
      "A short geometric sum may be added by hand, or use $S_n = \\frac{a_1(r^n - 1)}{r - 1}$. With first term $2$, ratio $3$ and $4$ terms: $2 + 6 + 18 + 54 = 80$, and the formula agrees. The exponent is $n$ here, not $n - 1$ as in the term formula, which is the trap.",
      "项数不多的等比数列可以手工相加，也可以用 $S_n = \\frac{a_1(r^n - 1)}{r - 1}$。首项 $2$、公比 $3$、$4$ 项：$2 + 6 + 18 + 54 = 80$，公式结果一致。这里指数是 $n$，不是通项公式中的 $n - 1$，这就是陷阱。",
    ),
    hardTip: t(
      "Sigma notation means substitute each index value and add. Either list the terms, or split it: $\\sum k$ gives the triangular number $\\frac{n(n + 1)}{2}$, and a constant is added $n$ times. For $\\sum_{k=1}^{4} (3k + 1)$: $3(10) + 4 = 34$. Adding the constant only once is the usual mistake.",
      "求和符号表示代入每个下标值再相加。可以列出各项，也可以拆开：$\\sum k$ 是三角形数 $\\frac{n(n + 1)}{2}$，常数要加 $n$ 次。对 $\\sum_{k=1}^{4} (3k + 1)$：$3(10) + 4 = 34$。常数只加一次是常见错误。",
    ),
  },
  "act-exam-converting-angle-measures": {
    intro: t(
      "$480^\\circ$ is one full turn plus $120^\\circ$. Multiply by $\\frac{\\pi}{180}$: $120 \\cdot \\frac{\\pi}{180} = \\frac{2\\pi}{3}$.\n\nCheck: $\\frac{2\\pi}{3} \\cdot \\frac{180}{\\pi} = 120$, and $120 + 360 = 480$.\n\nIn this lesson we convert between degrees and radians and find coterminal angles.",
      "$480^\\circ$ 是转一整圈再加 $120^\\circ$。乘以 $\\frac{\\pi}{180}$：$120 \\cdot \\frac{\\pi}{180} = \\frac{2\\pi}{3}$。\n\n检验：$\\frac{2\\pi}{3} \\cdot \\frac{180}{\\pi} = 120$，而 $120 + 360 = 480$。\n\n本课我们在角度与弧度之间换算，并求终边相同的角。",
    ),
    watch: t(
      "Degrees to radians multiplies by $\\frac{\\pi}{180}$, not $\\frac{180}{\\pi}$; and to land between $0$ and $2\\pi$, subtract full turns of $360^\\circ$ first.",
      "角度化弧度乘以 $\\frac{\\pi}{180}$，不是 $\\frac{180}{\\pi}$；要落在 $0$ 与 $2\\pi$ 之间，先减去若干个 $360^\\circ$。",
    ),
    hardWatch: t(
      "Put both parts in the same unit before adding: $\\frac{\\pi}{4}$ radians is $45^\\circ$, so $\\frac{\\pi}{4}$ increased by $360^\\circ$ is $405^\\circ$.",
      "相加前先把两部分换成同一单位：$\\frac{\\pi}{4}$ 弧度是 $45^\\circ$，所以 $\\frac{\\pi}{4}$ 加上 $360^\\circ$ 是 $405^\\circ$。",
    ),
    tip: t(
      "To convert degrees to radians, multiply by $\\frac{\\pi}{180}$ and simplify. If the angle exceeds $360^\\circ$, subtract full turns first to get an equivalent angle. For $150^\\circ$: $\\frac{5\\pi}{6}$. For $400^\\circ$: use $40^\\circ$, which is $\\frac{2\\pi}{9}$. Multiplying by $\\frac{180}{\\pi}$ is the opposite conversion.",
      "度化弧度，乘 $\\frac{\\pi}{180}$ 并约分。如果角超过 $360^\\circ$，先减去整圈得到等价角。$150^\\circ$ 是 $\\frac{5\\pi}{6}$。$400^\\circ$ 要用 $40^\\circ$，即 $\\frac{2\\pi}{9}$。乘 $\\frac{180}{\\pi}$ 是相反的换算。",
    ),
    hardTip: t(
      "To mix units, put everything in degrees before adding: replace $\\pi$ with $180^\\circ$. So $\\frac{3\\pi}{4}$ radians is $135^\\circ$, and adding one full turn gives $495^\\circ$. Adding $360$ to a radian number directly mixes two units, and this is the error that the options expose.",
      "单位混用时，相加之前要全部化成度：把 $\\pi$ 换成 $180^\\circ$。所以 $\\frac{3\\pi}{4}$ 弧度是 $135^\\circ$，加上一整圈得 $495^\\circ$。把 $360$ 直接加到弧度数上是混用单位，选项正是在考这个错误。",
    ),
  },
  "act-exam-finding-points-in-standard-position": {
    intro: t(
      "The terminal side of $\\theta$ passes through $(-3, 4)$. Its distance from the origin is $r = \\sqrt{9 + 16} = 5$, so $\\cos\\theta = \\frac{x}{r} = -\\frac{3}{5}$.\n\nCheck: $(-3)^2 + 4^2 = 25 = 5^2$.\n\nIn this lesson we find the trigonometric values of an angle from a point on its terminal side.",
      "$\\theta$ 的终边经过 $(-3, 4)$。它到原点的距离是 $r = \\sqrt{9 + 16} = 5$，所以 $\\cos\\theta = \\frac{x}{r} = -\\frac{3}{5}$。\n\n检验：$(-3)^2 + 4^2 = 25 = 5^2$。\n\n本课我们由终边上的一点求角的三角函数值。",
    ),
    watch: t(
      "Keep the sign of the coordinate: $x = -3$ gives $\\cos\\theta = -\\frac{3}{5}$, and $r$ is always positive.",
      "保留坐标的符号：$x = -3$ 给出 $\\cos\\theta = -\\frac{3}{5}$，而 $r$ 总是正的。",
    ),
    hardWatch: t(
      "Tangent uses the two coordinates and not $r$: $\\tan\\theta = \\frac{y}{x} = \\frac{4}{-3} = -\\frac{4}{3}$, not $\\frac{4}{5}$.",
      "正切用两个坐标，不用 $r$：$\\tan\\theta = \\frac{y}{x} = \\frac{4}{-3} = -\\frac{4}{3}$，不是 $\\frac{4}{5}$。",
    ),
    tip: t(
      "For a point on the terminal side, find its distance from the origin, $r = \\sqrt{x^2 + y^2}$, which is always positive. Then $\\cos\\theta = \\frac{x}{r}$ and keeps the sign of $x$. For $(-3, 4)$: $r = 5$, so $\\cos\\theta = -\\frac{3}{5}$. Dropping the sign, or using $y$ instead, is the trap.",
      "对于终边上的点，求它到原点的距离 $r = \\sqrt{x^2 + y^2}$，它总是正数。则 $\\cos\\theta = \\frac{x}{r}$，保留 $x$ 的符号。对 $(-3, 4)$：$r = 5$，所以 $\\cos\\theta = -\\frac{3}{5}$。丢掉符号，或者用了 $y$，都是陷阱。",
    ),
    hardTip: t(
      "Tangent needs only the coordinates, with no use of $r$: $\\tan\\theta = \\frac{y}{x}$. For $(-3, 4)$: $\\tan\\theta = -\\frac{4}{3}$. The signs come from the coordinates, so in the second quadrant the ratio is negative. Inverting the ratio to $\\frac{x}{y}$ is the likely wrong option.",
      "正切只需要坐标，不用 $r$：$\\tan\\theta = \\frac{y}{x}$。对 $(-3, 4)$：$\\tan\\theta = -\\frac{4}{3}$。符号来自坐标，所以在第二象限这个比值为负。把比值颠倒成 $\\frac{x}{y}$ 很可能是错误选项。",
    ),
  },
  "act-exam-using-the-pythagorean-identity": {
    intro: t(
      "Since $\\sin^2\\theta + \\cos^2\\theta = 1$, $5\\sin^2\\theta + 5\\cos^2\\theta + 2 = 5(1) + 2 = 7$ for every $\\theta$.\n\nCheck: at $\\theta = 0$, $5(0) + 5(1) + 2 = 7$.\n\nIn this lesson we simplify and evaluate with $\\sin^2\\theta + \\cos^2\\theta = 1$.",
      "因为 $\\sin^2\\theta + \\cos^2\\theta = 1$，对每个 $\\theta$ 都有 $5\\sin^2\\theta + 5\\cos^2\\theta + 2 = 5(1) + 2 = 7$。\n\n检验：$\\theta = 0$ 时，$5(0) + 5(1) + 2 = 7$。\n\n本课我们用 $\\sin^2\\theta + \\cos^2\\theta = 1$ 化简和求值。",
    ),
    watch: t(
      "Factor out the common coefficient first: $5\\sin^2\\theta + 5\\cos^2\\theta$ is $5$, not $1$ and not $10$.",
      "先提出公共系数：$5\\sin^2\\theta + 5\\cos^2\\theta$ 是 $5$，不是 $1$，也不是 $10$。",
    ),
    hardWatch: t(
      "Find $\\cos^2\\theta$ and then apply the coefficient: if $\\sin^2\\theta = \\frac{9}{25}$, then $\\cos^2\\theta = \\frac{16}{25}$ and $4\\cos^2\\theta = \\frac{64}{25}$; stopping at $\\frac{16}{25}$ leaves out the $4$.",
      "先求 $\\cos^2\\theta$，再乘系数：若 $\\sin^2\\theta = \\frac{9}{25}$，则 $\\cos^2\\theta = \\frac{16}{25}$，$4\\cos^2\\theta = \\frac{64}{25}$；停在 $\\frac{16}{25}$ 就漏掉了 $4$。",
    ),
    tip: t(
      "The identity $\\sin^2\\theta + \\cos^2\\theta = 1$ holds for every angle. When both squares have the same coefficient, factor it out so the identity applies. So $3\\sin^2\\theta + 3\\cos^2\\theta - 1 = 3(1) - 1 = 2$. No specific angle is needed. Counting the two squares as $2$ is a mistake.",
      "恒等式 $\\sin^2\\theta + \\cos^2\\theta = 1$ 对每个角都成立。两个平方项系数相同时，把系数提出来就能用这个恒等式。所以 $3\\sin^2\\theta + 3\\cos^2\\theta - 1 = 3(1) - 1 = 2$。不需要知道具体的角。把两个平方算作 $2$ 是错的。",
    ),
    hardTip: t(
      "Given one square, subtract it from $1$ to get the other, then apply any multiplier. If $\\sin^2\\theta = \\frac{9}{25}$ and $x = 3\\cos^2\\theta$: $\\cos^2\\theta = \\frac{16}{25}$, so $x = \\frac{48}{25}$. Do not take a root here, because the expression uses the square itself.",
      "已知一个平方时，用 $1$ 减去它得到另一个，再乘上系数。若 $\\sin^2\\theta = \\frac{9}{25}$，$x = 3\\cos^2\\theta$：$\\cos^2\\theta = \\frac{16}{25}$，所以 $x = \\frac{48}{25}$。这里不要开方，因为表达式用的就是平方本身。",
    ),
  },
  "act-exam-finding-cosine-from-sine": {
    intro: t(
      "If $\\sin\\theta = \\frac{3}{5}$ and $\\theta$ is in the first quadrant, then $\\cos\\theta = \\sqrt{1 - \\frac{9}{25}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$.\n\nCheck: $\\left(\\frac{3}{5}\\right)^2 + \\left(\\frac{4}{5}\\right)^2 = \\frac{9 + 16}{25} = 1$.\n\nIn this lesson we find cosine from sine and choose its sign by the quadrant.",
      "若 $\\sin\\theta = \\frac{3}{5}$，且 $\\theta$ 在第一象限，则 $\\cos\\theta = \\sqrt{1 - \\frac{9}{25}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$。\n\n检验：$\\left(\\frac{3}{5}\\right)^2 + \\left(\\frac{4}{5}\\right)^2 = \\frac{9 + 16}{25} = 1$。\n\n本课我们由正弦求余弦，并根据象限确定符号。",
    ),
    watch: t(
      "Reduce the given sine first: $\\frac{15}{25}$ is $\\frac{3}{5}$, which makes the right triangle $3$, $4$, $5$ easy to see.",
      "先把给出的正弦约分：$\\frac{15}{25}$ 是 $\\frac{3}{5}$，这样容易看出直角三角形 $3$、$4$、$5$。",
    ),
    hardWatch: t(
      "In the second quadrant $x$ is negative, so cosine is negative: with $\\sin\\theta = \\frac{3}{5}$ and $\\frac{\\pi}{2} < \\theta < \\pi$, $\\cos\\theta = -\\frac{4}{5}$.",
      "在第二象限 $x$ 为负，所以余弦为负：$\\sin\\theta = \\frac{3}{5}$ 且 $\\frac{\\pi}{2} < \\theta < \\pi$ 时，$\\cos\\theta = -\\frac{4}{5}$。",
    ),
    tip: t(
      "Draw a right triangle from the given ratio: sine is opposite over hypotenuse. Find the missing leg, and take adjacent over hypotenuse. If $\\sin\\theta = \\frac{3}{5}$ with a first-quadrant angle, the sides are $3$, $4$ and $5$, so $\\cos\\theta = \\frac{4}{5}$. Inverting the sine gives a value above $1$, which a cosine can't have.",
      "由给定的比画一个直角三角形：正弦是对边比斜边。求出缺的直角边，再取邻边比斜边。若 $\\sin\\theta = \\frac{3}{5}$，角在第一象限，三边为 $3$、$4$、$5$，所以 $\\cos\\theta = \\frac{4}{5}$。把正弦颠倒得到的值大于 $1$，余弦不可能取到。",
    ),
    hardTip: t(
      "The triangle gives only the size, and the quadrant gives the sign. Between $\\frac{\\pi}{2}$ and $\\pi$ cosine is negative, because $x$ is negative there, while sine stays positive. So $\\sin\\theta = \\frac{3}{5}$ in this interval gives $\\cos\\theta = -\\frac{4}{5}$. Ignoring the stated interval leaves the sign wrong.",
      "三角形只给出大小，象限决定符号。在 $\\frac{\\pi}{2}$ 到 $\\pi$ 之间余弦为负，因为那里 $x$ 是负的，而正弦仍为正。所以在这个区间内 $\\sin\\theta = \\frac{3}{5}$ 时，$\\cos\\theta = -\\frac{4}{5}$。忽略给定的区间，符号就错了。",
    ),
  },
  "act-exam-applying-quotient-and-angle-identities": {
    intro: t(
      "If $\\sin\\theta = \\frac{3}{5}$ and $\\cos\\theta = \\frac{4}{5}$, then $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3}{4}$, and $2\\tan\\theta = \\frac{3}{2}$.\n\nCheck: $\\tan\\theta \\cdot \\cos\\theta = \\frac{3}{4} \\cdot \\frac{4}{5} = \\frac{3}{5} = \\sin\\theta$.\n\nIn this lesson we use the quotient identity and the double-angle identity for sine.",
      "若 $\\sin\\theta = \\frac{3}{5}$，$\\cos\\theta = \\frac{4}{5}$，则 $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3}{4}$，$2\\tan\\theta = \\frac{3}{2}$。\n\n检验：$\\tan\\theta \\cdot \\cos\\theta = \\frac{3}{4} \\cdot \\frac{4}{5} = \\frac{3}{5} = \\sin\\theta$。\n\n本课我们使用商数关系和正弦的二倍角公式。",
    ),
    watch: t(
      "Tangent is sine over cosine: $\\frac{3}{4}$, not $\\frac{4}{3}$.",
      "正切是正弦除以余弦：$\\frac{3}{4}$，不是 $\\frac{4}{3}$。",
    ),
    hardWatch: t(
      "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = 2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5} = \\frac{24}{25}$; it is not $2\\sin\\theta = \\frac{6}{5}$, which is greater than $1$.",
      "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = 2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5} = \\frac{24}{25}$；它不是 $2\\sin\\theta = \\frac{6}{5}$，那个值大于 $1$。",
    ),
    tip: t(
      "Tangent is the quotient of sine over cosine: $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$. When both have the same denominator, it cancels. With $\\sin\\theta = \\frac{3}{5}$ and $\\cos\\theta = \\frac{4}{5}$: $\\tan\\theta = \\frac{3}{4}$. Then apply any constant factor. Inverting the quotient gives the cotangent, not the tangent.",
      "正切是正弦与余弦的商：$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$。两者分母相同时可以约去。$\\sin\\theta = \\frac{3}{5}$，$\\cos\\theta = \\frac{4}{5}$ 时：$\\tan\\theta = \\frac{3}{4}$。再乘上给定的常数。把商颠倒得到的是余切，不是正切。",
    ),
    hardTip: t(
      "The double-angle identity is $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta$. Multiply the two given values, then double. With $\\sin\\theta = \\frac{3}{5}$ and $\\cos\\theta = \\frac{4}{5}$: $\\frac{24}{25}$. Doubling the sine alone is wrong, since $\\sin(2\\theta)$ is not $2\\sin\\theta$, as it could otherwise exceed $1$.",
      "二倍角公式是 $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta$。把两个已知值相乘，再加倍。$\\sin\\theta = \\frac{3}{5}$，$\\cos\\theta = \\frac{4}{5}$ 时：$\\frac{24}{25}$。只把正弦加倍是错的，$\\sin(2\\theta)$ 并不等于 $2\\sin\\theta$，否则值可能超过 $1$。",
    ),
  },
  "act-exam-identifying-equivalent-trig-representations": {
    intro: t(
      "The sine of an angle equals the cosine of its complement: $\\sin 30^\\circ = \\cos 60^\\circ$, since $30 + 60 = 90$.\n\nCheck: both equal $\\frac{1}{2}$.\n\nIn this lesson we recognize equal trigonometric expressions through complements, full turns and symmetry.",
      "一个角的正弦等于其余角的余弦：$\\sin 30^\\circ = \\cos 60^\\circ$，因为 $30 + 60 = 90$。\n\n检验：两者都等于 $\\frac{1}{2}$。\n\n本课我们借助余角、整圈和对称性识别相等的三角表达式。",
    ),
    watch: t(
      "Switching sine to cosine also changes the angle: $\\sin 30^\\circ$ is $\\cos 60^\\circ$, not $\\cos 30^\\circ$.",
      "正弦换成余弦时角度也要变：$\\sin 30^\\circ$ 是 $\\cos 60^\\circ$，不是 $\\cos 30^\\circ$。",
    ),
    hardWatch: t(
      "Adding full turns does not change any trigonometric value: $\\cos(40^\\circ + 720^\\circ) = \\cos 40^\\circ$, because $720^\\circ$ is two full turns; it is not $-\\cos 40^\\circ$.",
      "加上整圈不改变任何三角函数值：$\\cos(40^\\circ + 720^\\circ) = \\cos 40^\\circ$，因为 $720^\\circ$ 是两整圈；它不是 $-\\cos 40^\\circ$。",
    ),
    tip: t(
      "Complementary angles add to $90^\\circ$, and the sine of one equals the cosine of the other. So $\\sin 20^\\circ = \\cos 70^\\circ$. Subtract the given angle from $90^\\circ$ and switch the function. Using $180^\\circ$ gives the supplement, for which the sine keeps its value, but the cofunction rule does not hold.",
      "互余的角和为 $90^\\circ$，一个角的正弦等于另一个角的余弦。所以 $\\sin 20^\\circ = \\cos 70^\\circ$。用 $90^\\circ$ 减去给定的角，再换函数。用 $180^\\circ$ 得到的是补角，对补角而言正弦不变，但余函数规则不成立。",
    ),
    hardTip: t(
      "Sine and cosine repeat every full turn, so adding $360^\\circ$ changes nothing: $\\cos(40^\\circ + 360^\\circ) = \\cos 40^\\circ$. Remove any whole multiples of $360^\\circ$ to simplify. Switching to sine, or changing the sign, would need a different angle. The cofunction rule does not apply when you only add turns.",
      "正弦和余弦每转一整圈就重复，所以加 $360^\\circ$ 不改变结果：$\\cos(40^\\circ + 360^\\circ) = \\cos 40^\\circ$。去掉 $360^\\circ$ 的整数倍就能化简。换成正弦或改变符号，都需要不同的角。只加整圈时，余函数规则不适用。",
    ),
  },
  "act-exam-finding-amplitude-period-and-range": {
    intro: t(
      "For $y = 3\\sin(2x) + 1$, the amplitude is $3$ and the period is $\\frac{2\\pi}{2} = \\pi$.\n\nCheck: $x = \\frac{\\pi}{4}$ gives $3\\sin\\frac{\\pi}{2} + 1 = 4$, a peak, and $x = \\frac{5\\pi}{4}$, one period later, gives $4$ again.\n\nIn this lesson we read amplitude, period and range from the equation of a sine or cosine function.",
      "对 $y = 3\\sin(2x) + 1$，振幅是 $3$，周期是 $\\frac{2\\pi}{2} = \\pi$。\n\n检验：$x = \\frac{\\pi}{4}$ 时 $3\\sin\\frac{\\pi}{2} + 1 = 4$，是波峰；一个周期后的 $x = \\frac{5\\pi}{4}$ 又得到 $4$。\n\n本课我们从正弦或余弦函数的方程读出振幅、周期和值域。",
    ),
    watch: t(
      "The period divides $2\\pi$ by the coefficient of $x$: $\\frac{2\\pi}{2} = \\pi$, not $2 \\cdot 2\\pi = 4\\pi$.",
      "周期是 $2\\pi$ 除以 $x$ 的系数：$\\frac{2\\pi}{2} = \\pi$，不是 $2 \\cdot 2\\pi = 4\\pi$。",
    ),
    hardWatch: t(
      "The range runs from the midline minus the amplitude to the midline plus it: $y = 3\\cos(2x) + 1$ has range $-2 \\le y \\le 4$, not $-3 \\le y \\le 3$.",
      "值域从中心线减振幅到中心线加振幅：$y = 3\\cos(2x) + 1$ 的值域是 $-2 \\le y \\le 4$，不是 $-3 \\le y \\le 3$。",
    ),
    tip: t(
      "In $y = A\\sin(Bx) + D$, the period depends only on $B$: it equals $\\frac{2\\pi}{B}$. For $y = 3\\sin(4x) - 1$, the period is $\\frac{\\pi}{2}$. The coefficient in front sets the height, and the constant shifts the graph, so neither belongs in this calculation. Using $\\frac{2\\pi}{A}$ is the trap.",
      "在 $y = A\\sin(Bx) + D$ 中，周期只取决于 $B$：等于 $\\frac{2\\pi}{B}$。对 $y = 3\\sin(4x) - 1$，周期是 $\\frac{\\pi}{2}$。前面的系数决定高度，常数使图象平移，两者都不参与这个计算。用 $\\frac{2\\pi}{A}$ 就是陷阱。",
    ),
    hardTip: t(
      "The range is centred at $D$ and reaches the amplitude above and below, so it runs from $D - |A|$ to $D + |A|$. For $y = 5\\cos(3x) + 2$: $-3 \\le y \\le 7$. The coefficient on $x$ has no influence here, since it squeezes the graph only sideways.",
      "值域以 $D$ 为中心，上下各延伸一个振幅，所以从 $D - |A|$ 到 $D + |A|$。对 $y = 5\\cos(3x) + 2$：$-3 \\le y \\le 7$。$x$ 的系数在这里不起作用，因为它只让图象在水平方向压缩。",
    ),
  },
  "act-exam-matching-and-transforming-trig-graphs": {
    intro: t(
      "A wave rises to $3$ and falls to $-1$. Its midline is halfway, $y = 1$, and its amplitude is the distance from the midline to a peak: $3 - 1 = 2$.\n\nCheck: $\\frac{3 - (-1)}{2} = 2$.\n\nIn this lesson we read the amplitude, midline and period from a graph and match it to an equation.",
      "一个波形最高到 $3$，最低到 $-1$。中心线在正中间，$y = 1$；振幅是中心线到波峰的距离：$3 - 1 = 2$。\n\n检验：$\\frac{3 - (-1)}{2} = 2$。\n\n本课我们从图像读出振幅、中心线和周期，并与方程对应。",
    ),
    watch: t(
      "The amplitude is half the height from trough to peak: $2$ here, not $4$ and not the peak value $3$.",
      "振幅是波谷到波峰高度的一半：这里是 $2$，不是 $4$，也不是波峰值 $3$。",
    ),
    hardWatch: t(
      "A wave between $-2$ and $2$ that repeats every $\\pi$ has $A = 2$ and $B = \\frac{2\\pi}{\\pi} = 2$; if it passes through the origin rising, it is $y = 2\\sin(2x)$, and if it starts at a peak it is $y = 2\\cos(2x)$.",
      "在 $-2$ 与 $2$ 之间、每 $\\pi$ 重复一次的波形有 $A = 2$，$B = \\frac{2\\pi}{\\pi} = 2$；若它经过原点并上升，则是 $y = 2\\sin(2x)$；若从波峰开始，则是 $y = 2\\cos(2x)$。",
    ),
    tip: t(
      "The amplitude is half the vertical distance from a trough to a peak, equal to the distance from the centre line to a peak. A graph peaking at $1$ with troughs at $-5$ has amplitude $3$. The full height of $6$ is the tempting wrong value, and so is the peak's height itself.",
      "振幅是波谷到波峰竖直距离的一半，也等于中线到波峰的距离。波峰为 $1$、波谷为 $-5$ 的图象，振幅是 $3$。整个高度 $6$ 是诱人的错误值，波峰本身的高度也是。",
    ),
    hardTip: t(
      "Read three things to build $y = A\\sin(Bx) + D$: the centre line gives $D$, the distance to a peak gives $A$, and the number of full cycles in $2\\pi$ gives $B$. A centre of $1$, peaks at $4$ and two cycles in $2\\pi$ give $y = 3\\sin(2x) + 1$. Do not use the period as $B$.",
      "要写出 $y = A\\sin(Bx) + D$，读三样东西：中线给出 $D$，到波峰的距离给出 $A$，$2\\pi$ 内的完整周期数给出 $B$。中线为 $1$、波峰为 $4$、$2\\pi$ 内两个周期，得 $y = 3\\sin(2x) + 1$。不要把周期当作 $B$。",
    ),
  },
  "act-exam-finding-triangle-area-using-sine": {
    intro: t(
      "A triangle with sides $8$ and $5$ and a $30^\\circ$ angle between them has area $\\frac{1}{2} \\cdot 8 \\cdot 5 \\cdot \\sin 30^\\circ = \\frac{1}{2} \\cdot 40 \\cdot \\frac{1}{2} = 10$.\n\nCheck: the height to the side $8$ is $5\\sin 30^\\circ = \\frac{5}{2}$, and $\\frac{1}{2} \\cdot 8 \\cdot \\frac{5}{2} = 10$.\n\nIn this lesson we find the area of a triangle from two sides and the angle between them.",
      "两边为 $8$ 和 $5$、夹角为 $30^\\circ$ 的三角形，面积是 $\\frac{1}{2} \\cdot 8 \\cdot 5 \\cdot \\sin 30^\\circ = \\frac{1}{2} \\cdot 40 \\cdot \\frac{1}{2} = 10$。\n\n检验：边 $8$ 上的高是 $5\\sin 30^\\circ = \\frac{5}{2}$，而 $\\frac{1}{2} \\cdot 8 \\cdot \\frac{5}{2} = 10$。\n\n本课我们由两边及其夹角求三角形的面积。",
    ),
    watch: t(
      "Use the angle between the two given sides, and keep both factors: the $\\frac{1}{2}$ of the formula and the sine.",
      "要用两条已知边的夹角，并保留两个因数：公式中的 $\\frac{1}{2}$ 和正弦。",
    ),
    hardWatch: t(
      "When the sine is given as a fraction, multiply it in directly: sides $8$ and $5$ with $\\sin C = \\frac{3}{5}$ give $\\frac{1}{2} \\cdot 8 \\cdot 5 \\cdot \\frac{3}{5} = 12$; leaving out the $\\frac{1}{2}$ gives $24$.",
      "正弦以分数给出时直接乘进去：两边 $8$、$5$，$\\sin C = \\frac{3}{5}$，面积是 $\\frac{1}{2} \\cdot 8 \\cdot 5 \\cdot \\frac{3}{5} = 12$；漏掉 $\\frac{1}{2}$ 会得到 $24$。",
    ),
    tip: t(
      "With two sides and the angle between them, the area is $\\frac{1}{2}ab\\sin C$. The angle must be the included one. For sides $10$ and $6$ with a $30^\\circ$ angle between them: $\\frac{1}{2}(10)(6)\\left(\\frac{1}{2}\\right) = 15$. Omitting the sine treats the triangle as if it were right-angled.",
      "已知两边及其夹角时，面积是 $\\frac{1}{2}ab\\sin C$。这个角必须是夹角。边 $10$ 和 $6$、夹角 $30^\\circ$：$\\frac{1}{2}(10)(6)\\left(\\frac{1}{2}\\right) = 15$。漏掉正弦就相当于把三角形当成了直角三角形。",
    ),
    hardTip: t(
      "When only the sine's value is given, no angle is needed: insert the value directly into $\\frac{1}{2}ab\\sin C$ and reduce the fraction. For sides $10$ and $6$ with sine $\\frac{3}{5}$: $\\frac{1}{2}(60)\\left(\\frac{3}{5}\\right) = 18$. Using the value as an angle measure, or dropping the half, gives wrong options.",
      "只给出正弦值时，不需要角度：把这个值直接代入 $\\frac{1}{2}ab\\sin C$ 并约分。边 $10$ 和 $6$、正弦为 $\\frac{3}{5}$：$\\frac{1}{2}(60)\\left(\\frac{3}{5}\\right) = 18$。把这个值当作角度，或漏掉一半，都是错误选项。",
    ),
  },
  "act-exam-using-the-law-of-sines": {
    intro: t(
      "The law of sines says $\\frac{a}{\\sin A} = \\frac{c}{\\sin C}$, so $c = \\frac{a\\sin C}{\\sin A}$. With $a = 10$, $A = 30^\\circ$ and $C = 90^\\circ$: $c = \\frac{10 \\cdot 1}{\\frac{1}{2}} = 20$.\n\nCheck: in a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle the hypotenuse is twice the shortest side, and $2 \\cdot 10 = 20$.\n\nIn this lesson we use the law of sines to find sides of triangles.",
      "正弦定理说 $\\frac{a}{\\sin A} = \\frac{c}{\\sin C}$，所以 $c = \\frac{a\\sin C}{\\sin A}$。取 $a = 10$，$A = 30^\\circ$，$C = 90^\\circ$：$c = \\frac{10 \\cdot 1}{\\frac{1}{2}} = 20$。\n\n检验：在 $30^\\circ$-$60^\\circ$-$90^\\circ$ 三角形中，斜边是最短边的两倍，$2 \\cdot 10 = 20$。\n\n本课我们用正弦定理求三角形的边。",
    ),
    watch: t(
      "Each side is paired with the sine of its opposite angle: $c = \\frac{a\\sin C}{\\sin A}$, not $\\frac{\\sin C}{a\\sin A}$.",
      "每条边与它对角的正弦配对：$c = \\frac{a\\sin C}{\\sin A}$，不是 $\\frac{\\sin C}{a\\sin A}$。",
    ),
    hardWatch: t(
      "With sines given as fractions, divide them carefully: $\\sin A = \\frac{3}{5}$, $\\sin B = \\frac{4}{5}$ and $a = 30$ give $b = 30 \\cdot \\frac{4}{5} \\div \\frac{3}{5} = 40$; both ratios are then $50$.",
      "正弦以分数给出时要仔细相除：$\\sin A = \\frac{3}{5}$，$\\sin B = \\frac{4}{5}$，$a = 30$ 给出 $b = 30 \\cdot \\frac{4}{5} \\div \\frac{3}{5} = 40$；此时两个比值都是 $50$。",
    ),
    tip: t(
      "The law of sines pairs each side with its opposite angle: $\\frac{a}{\\sin A} = \\frac{c}{\\sin C}$. Solve for the unknown by multiplying: $c = \\frac{a\\sin C}{\\sin A}$. With $a = 8$, $A = 40^\\circ$ and $C = 75^\\circ$: $\\frac{8\\sin 75^\\circ}{\\sin 40^\\circ}$. Swapping the sines is the wrong expression to avoid.",
      "正弦定理把每条边与它的对角配对：$\\frac{a}{\\sin A} = \\frac{c}{\\sin C}$。乘过去解出未知量：$c = \\frac{a\\sin C}{\\sin A}$。$a = 8$，$A = 40^\\circ$，$C = 75^\\circ$ 时：$\\frac{8\\sin 75^\\circ}{\\sin 40^\\circ}$。把两个正弦对调就是要避开的错误表达式。",
    ),
    hardTip: t(
      "When sine values are given as fractions, use $b = a \\cdot \\frac{\\sin B}{\\sin A}$. Dividing the fractions cancels a shared denominator. With $\\sin A = \\frac{1}{4}$, $\\sin B = \\frac{3}{8}$ and $a = 12$: the ratio is $\\frac{3}{2}$, so $b = 18$. The side opposite the larger sine must be longer, which is a good check.",
      "正弦值以分数给出时，用 $b = a \\cdot \\frac{\\sin B}{\\sin A}$。分数相除时公分母可以约去。$\\sin A = \\frac{1}{4}$，$\\sin B = \\frac{3}{8}$，$a = 12$：比值是 $\\frac{3}{2}$，所以 $b = 18$。正弦较大的角所对的边一定更长，这是一个好的检查。",
    ),
  },
  "act-exam-using-the-law-of-cosines": {
    intro: t(
      "For sides $5$ and $8$ with a $60^\\circ$ angle between them, the law of cosines gives $c^2 = 25 + 64 - 2 \\cdot 5 \\cdot 8 \\cos 60^\\circ = 89 - 40 = 49$, so $c = 7$.\n\nCheck: $7^2 = 49$.\n\nIn this lesson we use the law of cosines to find a side from two sides and the angle between them.",
      "两边为 $5$ 和 $8$、夹角为 $60^\\circ$ 时，余弦定理给出 $c^2 = 25 + 64 - 2 \\cdot 5 \\cdot 8 \\cos 60^\\circ = 89 - 40 = 49$，所以 $c = 7$。\n\n检验：$7^2 = 49$。\n\n本课我们用余弦定理由两边及其夹角求第三边。",
    ),
    watch: t(
      "The last term is subtracted: $c^2 = a^2 + b^2 - 2ab\\cos C$; writing $+ 2ab\\cos C$ is the most common slip.",
      "最后一项是减去的：$c^2 = a^2 + b^2 - 2ab\\cos C$；写成 $+ 2ab\\cos C$ 是最常见的错误。",
    ),
    hardWatch: t(
      "Multiply $2ab$ by the cosine before subtracting: for sides $6$ and $10$ with $\\cos C = \\frac{1}{2}$, $c^2 = 36 + 100 - 120 \\cdot \\frac{1}{2} = 76$, not $(136 - 120) \\cdot \\frac{1}{2} = 8$.",
      "先把 $2ab$ 乘以余弦再相减：两边 $6$、$10$，$\\cos C = \\frac{1}{2}$ 时，$c^2 = 36 + 100 - 120 \\cdot \\frac{1}{2} = 76$，不是 $(136 - 120) \\cdot \\frac{1}{2} = 8$。",
    ),
    tip: t(
      "With two sides and their included angle, the third side satisfies $c^2 = a^2 + b^2 - 2ab\\cos C$. For sides $5$ and $3$ with angle $120^\\circ$: $25 + 9 - 30\\cos 120^\\circ$. Keep the minus sign, keep the cosine as written, and do not forget the factor of $2$ in the last term.",
      "已知两边及其夹角时，第三边满足 $c^2 = a^2 + b^2 - 2ab\\cos C$。边 $5$ 和 $3$、夹角 $120^\\circ$：$25 + 9 - 30\\cos 120^\\circ$。保留减号，余弦按原样写出，也不要忘了最后一项的因数 $2$。",
    ),
    hardTip: t(
      "If the cosine's value is known, substitute and compute a number; the result is the third side squared, so no root is needed if that is asked. For sides $6$ and $5$ with cosine $\\frac{1}{5}$: $36 + 25 - 2(6)(5)\\left(\\frac{1}{5}\\right) = 49$. Omitting the $2$ gives a value that is too large.",
      "余弦值已知时，代入算出一个数；结果就是第三边的平方，若问的是平方，就不必开方。边 $6$ 和 $5$、余弦为 $\\frac{1}{5}$：$36 + 25 - 2(6)(5)\\left(\\frac{1}{5}\\right) = 49$。漏掉 $2$，值就太大了。",
    ),
  },
  "act-exam-solving-trig-equations-and-inequalities": {
    intro: t(
      "To solve $2\\sin t + 1 = 2$ for $0^\\circ < t < 90^\\circ$, isolate the sine: $\\sin t = \\frac{1}{2}$, so $t = 30^\\circ$.\n\nCheck: $2 \\cdot \\frac{1}{2} + 1 = 2$.\n\nIn this lesson we solve trigonometric equations and count their solutions in an interval.",
      "在 $0^\\circ < t < 90^\\circ$ 内解 $2\\sin t + 1 = 2$，先把正弦单独留下：$\\sin t = \\frac{1}{2}$，所以 $t = 30^\\circ$。\n\n检验：$2 \\cdot \\frac{1}{2} + 1 = 2$。\n\n本课我们解三角方程，并数出它在一个区间内的解的个数。",
    ),
    watch: t(
      "Isolate $\\sin t$ before naming an angle: subtract $1$, then divide by $2$.",
      "先把 $\\sin t$ 单独留下再找角：先减去 $1$，再除以 $2$。",
    ),
    hardWatch: t(
      "Over a full turn, $\\sin t = \\frac{1}{2}$ has two solutions, $30^\\circ$ and $150^\\circ$; but if isolating gives a sine greater than $1$, as $8\\sin t + 8 = 20$ gives $\\frac{3}{2}$, there are none.",
      "在一整圈内，$\\sin t = \\frac{1}{2}$ 有两个解，$30^\\circ$ 和 $150^\\circ$；但若单独留下后正弦大于 $1$，如 $8\\sin t + 8 = 20$ 得到 $\\frac{3}{2}$，就没有解。",
    ),
    tip: t(
      "Treat $\\sin t$ as the unknown: undo the constant and the coefficient to isolate it, then recall which angle gives that value. For $2\\sin t - \\sqrt{3} = 0$ in the first quadrant: $\\sin t = \\frac{\\sqrt{3}}{2}$, so $t = 60^\\circ$. Know the sines of $30^\\circ$, $45^\\circ$ and $60^\\circ$ by heart.",
      "把 $\\sin t$ 当作未知量：消去常数和系数把它孤立出来，再回想哪个角有这个值。第一象限内 $2\\sin t - \\sqrt{3} = 0$：$\\sin t = \\frac{\\sqrt{3}}{2}$，所以 $t = 60^\\circ$。$30^\\circ$、$45^\\circ$、$60^\\circ$ 的正弦值要熟记。",
    ),
    hardTip: t(
      "Over a full turn, a positive sine value less than $1$ occurs twice: at the reference angle $t$ and at $180^\\circ - t$. So $\\sin t = \\frac{\\sqrt{3}}{2}$ holds at $60^\\circ$ and $120^\\circ$. Counting only the acute solution is the trap. The values $1$ and $-1$ occur only once.",
      "在一整圈内，小于 $1$ 的正的正弦值出现两次：在参考角 $t$ 和 $180^\\circ - t$ 处。所以 $\\sin t = \\frac{\\sqrt{3}}{2}$ 在 $60^\\circ$ 和 $120^\\circ$ 处成立。只数锐角解就是陷阱。值 $1$ 和 $-1$ 只出现一次。",
    ),
  },
  "act-exam-finding-lengths-on-a-line": {
    intro: t(
      "Points $A$, $B$ and $C$ lie on a line in that order, so the two short pieces make the whole: $AB + BC = AC$. With $AC = 30$ and $AB = 12$, $BC = 30 - 12 = 18$.\n\nCheck: $12 + 18 = 30$.\n\nIn this lesson we find lengths on a line by adding and subtracting the pieces, and by writing an equation when one piece is a multiple of another.",
      "点 $A$、$B$、$C$ 依次在一条直线上，所以两段短的合起来是整段：$AB + BC = AC$。$AC = 30$，$AB = 12$，则 $BC = 30 - 12 = 18$。\n\n检验：$12 + 18 = 30$。\n\n本课我们通过把各段相加、相减求直线上的长度，当一段是另一段的倍数时就列方程。",
    ),
    watch: t(
      "Subtract the known piece from the whole; adding them gives $12 + 30 = 42$, longer than the whole segment.",
      "用整段减去已知的一段；把它们相加得 $12 + 30 = 42$，比整条线段还长。",
    ),
    hardWatch: t(
      "When $BC$ is $3$ times $AB$, call $AB = x$: then $x + 3x = 4x = AC$. With $AC = 48$, $x = 12$, and the question may ask for $BC = 36$ rather than $x$.",
      "当 $BC$ 是 $AB$ 的 $3$ 倍时，设 $AB = x$：则 $x + 3x = 4x = AC$。$AC = 48$ 时 $x = 12$，而题目问的可能是 $BC = 36$，不是 $x$。",
    ),
    tip: t(
      "For points in order on a line, the parts add to the whole: $AB + BC = AC$. Find an unknown part by subtracting. With $PR = 20$ and $PQ = 8$, we get $QR = 12$. Adding the two given lengths is the wrong operation when one of them is already the whole segment.",
      "直线上按顺序排列的点，部分之和等于整体：$AB + BC = AC$。求未知部分时做减法。$PR = 20$，$PQ = 8$ 时，$QR = 12$。如果其中一个已是整条线段，把两个给定的长度相加就错了。",
    ),
    hardTip: t(
      "If one part is a multiple of the other, write both with one variable and add them to the whole. Let $PQ = x$ and $QR = 3x$; with $PR = 24$, $4x = 24$, so $x = 6$ and $QR = 18$. Notice which part is requested, since solving for $x$ gives only the smaller one.",
      "一部分是另一部分的倍数时，用一个变量表示两者，再加起来等于整体。设 $PQ = x$，$QR = 3x$；$PR = 24$ 时，$4x = 24$，所以 $x = 6$，$QR = 18$。注意问的是哪一部分，因为解出 $x$ 只得到较小的那段。",
    ),
  },
  "act-exam-finding-reflex-and-divided-angles": {
    intro: t(
      "A full turn is $360^\\circ$, so the reflex angle that completes an angle of $70^\\circ$ is $360^\\circ - 70^\\circ = 290^\\circ$.\n\nCheck: $70 + 290 = 360$, and $290^\\circ$ is more than $180^\\circ$, as a reflex angle must be.\n\nIn this lesson we find reflex angles and the parts of an angle split by a ray in a given ratio.",
      "一整圈是 $360^\\circ$，所以补全 $70^\\circ$ 角的优角是 $360^\\circ - 70^\\circ = 290^\\circ$。\n\n检验：$70 + 290 = 360$，且 $290^\\circ$ 大于 $180^\\circ$，符合优角的要求。\n\n本课我们求优角，以及被射线按给定比例分成的角的各部分。",
    ),
    watch: t(
      "A reflex angle completes a full turn, $360^\\circ$; subtracting from $180^\\circ$ gives the supplement, $110^\\circ$, which is not reflex.",
      "优角补全的是一整圈 $360^\\circ$；用 $180^\\circ$ 去减得到的是补角 $110^\\circ$，它不是优角。",
    ),
    hardWatch: t(
      "A ratio $2 : 7$ splits the angle into $2 + 7 = 9$ equal shares. For $90^\\circ$, one share is $10^\\circ$, so the parts are $20^\\circ$ and $70^\\circ$; divide by the total of the ratio, not by either number.",
      "比 $2 : 7$ 把角分成 $2 + 7 = 9$ 等份。对 $90^\\circ$，每份 $10^\\circ$，两部分是 $20^\\circ$ 和 $70^\\circ$；要除以比的总份数，而不是其中一个数。",
    ),
    tip: t(
      "A full turn is $360^\\circ$, and a reflex angle is the larger part that completes it, between $180^\\circ$ and $360^\\circ$. So an angle of $40^\\circ$ pairs with a reflex angle of $320^\\circ$. Subtracting from $180^\\circ$ gives a supplement instead, which is not reflex.",
      "一整圈是 $360^\\circ$，优角是把它补满的较大部分，在 $180^\\circ$ 和 $360^\\circ$ 之间。所以 $40^\\circ$ 的角对应 $320^\\circ$ 的优角。用 $180^\\circ$ 去减得到的是补角，不是优角。",
    ),
    hardTip: t(
      "A ratio splits an angle into equal parts: add the ratio's terms, then divide the angle by that sum. An angle of $60^\\circ$ in the ratio $1 : 5$ has $6$ parts of $10^\\circ$, so the smaller is $10^\\circ$. Dividing by just one term of the ratio, such as $5$, gives the wrong part size.",
      "比把角分成若干等份：把比的各项相加，再用角除以这个和。$60^\\circ$ 的角按 $1 : 5$ 分，有 $6$ 份，每份 $10^\\circ$，所以较小的是 $10^\\circ$。只除以比的一项，比如 $5$，得到的每份大小就错了。",
    ),
  },
  "act-exam-problem-solving-with-intersecting-lines": {
    intro: t(
      "Two intersecting lines make two pairs of vertical angles. If one angle is $50^\\circ$, the angle across from it is also $50^\\circ$, and each neighbor is $180^\\circ - 50^\\circ = 130^\\circ$.\n\nCheck: $50 + 130 + 50 + 130 = 360$.\n\nIn this lesson we use vertical angles, which are equal, and adjacent angles, which add to $180^\\circ$.",
      "两条相交直线形成两对对顶角。若一个角是 $50^\\circ$，它对面的角也是 $50^\\circ$，相邻的角都是 $180^\\circ - 50^\\circ = 130^\\circ$。\n\n检验：$50 + 130 + 50 + 130 = 360$。\n\n本课我们利用对顶角相等、邻角之和为 $180^\\circ$ 来解题。",
    ),
    watch: t(
      "Only the angle across is equal; the angles beside it are supplementary, so the four angles are $50^\\circ$, $130^\\circ$, $50^\\circ$, $130^\\circ$, not four of $50^\\circ$ or $90^\\circ$.",
      "只有对面的角相等；旁边的角与它互补，所以四个角是 $50^\\circ$、$130^\\circ$、$50^\\circ$、$130^\\circ$，不是四个 $50^\\circ$ 或 $90^\\circ$。",
    ),
    hardWatch: t(
      "For vertical angles $(3x + 10)^\\circ$ and $(5x - 20)^\\circ$, set them equal: $3x + 10 = 5x - 20$, so $x = 15$. For adjacent angles the equation would add them to $180$ instead.",
      "对顶角 $(3x + 10)^\\circ$ 和 $(5x - 20)^\\circ$ 相等：$3x + 10 = 5x - 20$，所以 $x = 15$。若是邻角，方程应是二者之和等于 $180$。",
    ),
    tip: t(
      "Two crossing lines form two pairs of equal vertical angles, and neighbouring angles add to $180^\\circ$. If one angle is $50^\\circ$, the others are $50^\\circ$, $130^\\circ$ and $130^\\circ$. All four must total $360^\\circ$, which is a quick check. Giving a complement, from $90^\\circ$, is the trap.",
      "两条相交直线形成两对相等的对顶角，相邻的角和为 $180^\\circ$。若一个角是 $50^\\circ$，其余是 $50^\\circ$、$130^\\circ$、$130^\\circ$。四个角之和必须是 $360^\\circ$，这是个快速检查。用 $90^\\circ$ 求余角就是陷阱。",
    ),
    hardTip: t(
      "Vertical angles are equal, so set their expressions equal and solve. For $(3x + 10)^\\circ$ and $(5x - 20)^\\circ$: $2x = 30$, so $x = 15$, and both angles are $55^\\circ$. Setting them to add to $180^\\circ$ applies to adjacent angles, not to vertical pairs.",
      "对顶角相等，所以令表达式相等再求解。对 $(3x + 10)^\\circ$ 和 $(5x - 20)^\\circ$：$2x = 30$，所以 $x = 15$，两个角都是 $55^\\circ$。令其和为 $180^\\circ$ 只适用于邻角，不适用于对顶角。",
    ),
  },
  "act-exam-solving-angle-bisector-problems": {
    intro: t(
      "A bisector splits an angle into two equal angles. If ray $BD$ bisects $\\angle ABC$ and $m\\angle ABC = 80^\\circ$, then $m\\angle ABD = 80^\\circ \\div 2 = 40^\\circ$.\n\nCheck: $40 + 40 = 80$.\n\nIn this lesson we halve and double angles with a bisector, and set the two halves equal when they are given as expressions.",
      "角平分线把角分成两个相等的角。若射线 $BD$ 平分 $\\angle ABC$，$m\\angle ABC = 80^\\circ$，则 $m\\angle ABD = 80^\\circ \\div 2 = 40^\\circ$。\n\n检验：$40 + 40 = 80$。\n\n本课我们用角平分线把角减半或加倍，当两半用代数式给出时就令它们相等。",
    ),
    watch: t(
      "Read which angle is given: if the half $\\angle ABD$ is $40^\\circ$, the whole $\\angle ABC$ is $80^\\circ$, not $20^\\circ$.",
      "看清给的是哪个角：若一半 $\\angle ABD$ 是 $40^\\circ$，整个 $\\angle ABC$ 是 $80^\\circ$，不是 $20^\\circ$。",
    ),
    hardWatch: t(
      "With halves $(2x + 9)^\\circ$ and $(3x - 1)^\\circ$, $2x + 9 = 3x - 1$ gives $x = 10$, each half is $29^\\circ$, and the whole angle is $58^\\circ$. Finish the question: $x$ alone is not the angle.",
      "两半为 $(2x + 9)^\\circ$ 和 $(3x - 1)^\\circ$，由 $2x + 9 = 3x - 1$ 得 $x = 10$，每半 $29^\\circ$，整个角 $58^\\circ$。要答完题目：$x$ 本身不是角的度数。",
    ),
    tip: t(
      "A bisector cuts an angle into two equal parts, so each part is half of the whole. If the whole angle is $80^\\circ$, each part is $40^\\circ$. Doubling instead goes the wrong way, and that value appears when the question is misread. Name the requested part from the letters.",
      "角平分线把角分成相等的两部分，所以每部分是整体的一半。整个角是 $80^\\circ$ 时，每部分是 $40^\\circ$。加倍是方向错了，看错题时就会得到这个值。根据字母确认所求的是哪部分。",
    ),
    hardTip: t(
      "With expressions for both parts, set them equal, solve for $x$, substitute to get one part, and double for the whole angle. If $(2x + 5)^\\circ$ equals $(3x - 5)^\\circ$: $x = 10$, each part is $25^\\circ$ and the whole is $50^\\circ$. Stopping at $x$ or at one part is the trap.",
      "两部分都用表达式给出时，令其相等，解出 $x$，代入得一部分，再加倍得到整个角。若 $(2x + 5)^\\circ$ 等于 $(3x - 5)^\\circ$：$x = 10$，每部分 $25^\\circ$，整个角 $50^\\circ$。停在 $x$ 或一部分上就是陷阱。",
    ),
  },
  "act-exam-relating-sides-to-opposite-angles": {
    intro: t(
      "In a triangle the longest side lies opposite the largest angle. With $m\\angle P = 40^\\circ$ and $m\\angle Q = 60^\\circ$, $m\\angle R = 180^\\circ - 40^\\circ - 60^\\circ = 80^\\circ$, so the longest side is opposite $\\angle R$.\n\nCheck: $80^\\circ$ is larger than both $40^\\circ$ and $60^\\circ$.\n\nIn this lesson we order the sides of a triangle by its angles, and the angles by its sides.",
      "三角形中最长的边对着最大的角。$m\\angle P = 40^\\circ$，$m\\angle Q = 60^\\circ$，则 $m\\angle R = 180^\\circ - 40^\\circ - 60^\\circ = 80^\\circ$，所以最长边对着 $\\angle R$。\n\n检验：$80^\\circ$ 比 $40^\\circ$ 和 $60^\\circ$ 都大。\n\n本课我们根据角给三角形的边排序，也根据边给角排序。",
    ),
    watch: t(
      "Find the third angle before comparing; the largest angle may be the one that is not given.",
      "比较之前先求出第三个角；最大的角可能正是没有给出的那个。",
    ),
    hardWatch: t(
      "The angle opposite a side is at the vertex not on that side. For $PQ = 5$, $QR = 7$, $PR = 9$: the smallest angle is $\\angle R$ (opposite $PQ$) and the largest is $\\angle Q$ (opposite $PR$).",
      "一条边所对的角在不在这条边上的顶点处。$PQ = 5$，$QR = 7$，$PR = 9$：最小角是 $\\angle R$（对着 $PQ$），最大角是 $\\angle Q$（对着 $PR$）。",
    ),
    tip: t(
      "In a triangle, the longest side lies opposite the largest angle. Find the missing angle from the sum of $180^\\circ$, then compare all three. With angles $50^\\circ$ and $60^\\circ$, the third is $70^\\circ$, so it faces the longest side. Picking the largest given angle without finding the third is the trap.",
      "三角形中，最长边对着最大角。用 $180^\\circ$ 的内角和求出缺的角，再比较三个角。两角为 $50^\\circ$ 和 $60^\\circ$ 时，第三个角是 $70^\\circ$，它对着最长边。不求第三个角，就在给定的角中选最大的，是陷阱。",
    ),
    hardTip: t(
      "To order the angles, order the sides, then name the vertex that is not on each side. In triangle $ABC$ with $AB = 5$, $BC = 7$ and $AC = 8$: the angles from smallest are $\\angle C$, $\\angle A$, $\\angle B$. The angle opposite a side uses the one letter missing from that side's name.",
      "要给角排序，先给边排序，再找出不在每条边上的顶点。在三角形 $ABC$ 中，$AB = 5$，$BC = 7$，$AC = 8$：角从小到大是 $\\angle C$、$\\angle A$、$\\angle B$。一条边的对角，就是这条边的名字中缺少的那个字母。",
    ),
  },
  "act-exam-applying-the-triangle-inequality": {
    intro: t(
      "Each side of a triangle is shorter than the other two together. With sides $4$ and $10$, the third side $x$ must satisfy $10 - 4 < x < 10 + 4$, that is $6 < x < 14$.\n\nCheck: with $x = 8$, $4 + 8 > 10$, $4 + 10 > 8$ and $8 + 10 > 4$.\n\nIn this lesson we use the triangle inequality to decide which third sides are possible and to count them.",
      "三角形任一边都比另两边之和短。两边为 $4$ 和 $10$，第三边 $x$ 必须满足 $10 - 4 < x < 10 + 4$，即 $6 < x < 14$。\n\n检验：$x = 8$ 时，$4 + 8 > 10$，$4 + 10 > 8$，$8 + 10 > 4$。\n\n本课我们用三角形不等式判断哪些第三边是可能的，并数出它们的个数。",
    ),
    watch: t(
      "The inequalities are strict: with sides $4$ and $10$, a third side of $6$ or $14$ makes the triangle collapse into a segment.",
      "不等式是严格的：两边为 $4$ 和 $10$ 时，第三边为 $6$ 或 $14$ 会使三角形压成一条线段。",
    ),
    hardWatch: t(
      "To count whole-number lengths in $6 < x < 14$, take $7$ through $13$: $13 - 7 + 1 = 7$ lengths. Leave out both ends.",
      "数 $6 < x < 14$ 中的整数长度，取 $7$ 到 $13$：$13 - 7 + 1 = 7$ 个。两端都不算。",
    ),
    tip: t(
      "Each side must be shorter than the sum of the other two, so the third side lies strictly between the difference and the sum of the known ones. For sides $3$ and $8$: between $5$ and $11$. The endpoints fail, since they produce a flat figure rather than a triangle.",
      "每条边都必须小于其他两边之和，所以第三边严格介于已知两边的差与和之间。边 $3$ 和 $8$：在 $5$ 和 $11$ 之间。端点不行，因为它们形成的是一条线段而不是三角形。",
    ),
    hardTip: t(
      "To count whole-number lengths, list the integers strictly between the difference and the sum. For sides $3$ and $8$: $6$ through $10$, which makes $5$ values. Subtracting the bounds and forgetting to exclude endpoints leads to an off-by-one answer. The number is the sum minus the difference, minus $1$.",
      "要数整数长度，列出严格介于差与和之间的整数。边 $3$ 和 $8$：$6$ 到 $10$，共 $5$ 个值。把上下界相减、忘了排除端点，就会差一。个数等于和减差，再减 $1$。",
    ),
  },
  "act-exam-classifying-triangles": {
    intro: t(
      "A triangle with angles $50^\\circ$ and $60^\\circ$ has third angle $180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$. All three are less than $90^\\circ$, so it is acute, and the angles are all different, so it is scalene.\n\nCheck: $50 + 60 + 70 = 180$.\n\nIn this lesson we classify triangles by their angles and sides, and use side lengths to decide whether the largest angle is acute, right or obtuse.",
      "三角形两个角为 $50^\\circ$ 和 $60^\\circ$，第三个角是 $180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$。三个角都小于 $90^\\circ$，所以是锐角三角形；三个角各不相同，所以是不等边三角形。\n\n检验：$50 + 60 + 70 = 180$。\n\n本课我们按角和边给三角形分类，并用边长判断最大角是锐角、直角还是钝角。",
    ),
    watch: t(
      "Decide by the largest angle, which may be the missing one: angles $30^\\circ$ and $40^\\circ$ leave $110^\\circ$, so that triangle is obtuse.",
      "按最大角判断，它可能是没给出的那个：$30^\\circ$ 和 $40^\\circ$ 留下 $110^\\circ$，所以那是钝角三角形。",
    ),
    hardWatch: t(
      "Compare the square of the longest side with the sum of the other two squares. For $6$, $8$, $11$: $121 > 36 + 64 = 100$, so the triangle is obtuse; equal would mean right, less would mean acute.",
      "把最长边的平方与另两边平方和比较。对 $6$、$8$、$11$：$121 > 36 + 64 = 100$，所以是钝角三角形；相等则为直角，小于则为锐角。",
    ),
    tip: t(
      "Find the third angle from the sum of $180^\\circ$, then classify by the largest angle: over $90^\\circ$ is obtuse, exactly $90^\\circ$ is right, and otherwise acute. Angles of $50^\\circ$ and $30^\\circ$ leave $100^\\circ$, so the triangle is obtuse. Judging from the two given angles alone is the trap.",
      "用 $180^\\circ$ 的内角和求出第三个角，再按最大角分类：大于 $90^\\circ$ 是钝角，恰好 $90^\\circ$ 是直角，否则是锐角。$50^\\circ$ 和 $30^\\circ$ 的角剩下 $100^\\circ$，所以是钝角三角形。只看给定的两个角就是陷阱。",
    ),
    hardTip: t(
      "From side lengths, compare the longest side squared with the sum of the other squares. Greater means obtuse, equal means right and less means acute. For $4$, $5$ and $7$: $49 > 41$, so it is obtuse. Comparing the sides without squaring only tests whether a triangle exists.",
      "由边长判断时，比较最长边的平方与另外两边的平方和。大于是钝角，等于是直角，小于是锐角。边 $4$、$5$、$7$：$49 > 41$，所以是钝角。不平方直接比较边长，只能判断三角形是否存在。",
    ),
  },
  "act-exam-identifying-angle-and-shape-properties": {
    intro: t(
      "A quadrilateral with four right angles is a rectangle; if its sides are $9$, $4$, $9$ and $4$, the sides are not all equal, so it is not a square, and rectangle is the best name.\n\nCheck: opposite sides are equal and every angle is $90^\\circ$, as in any rectangle.\n\nIn this lesson we name quadrilaterals by their properties and decide which statements about them must be true.",
      "有四个直角的四边形是长方形；若边长为 $9$、$4$、$9$、$4$，四边不全相等，所以不是正方形，最恰当的名称是长方形。\n\n检验：对边相等，每个角都是 $90^\\circ$，与长方形一致。\n\n本课我们根据性质给四边形命名，并判断关于它们的哪些说法一定成立。",
    ),
    watch: t(
      "Pick the most specific name that fits: a rectangle is also a parallelogram, but rectangle says more.",
      "选最具体又符合的名称：长方形也是平行四边形，但“长方形”说得更多。",
    ),
    hardWatch: t(
      "In parallelogram $ABCD$ with $m\\angle A = 70^\\circ$, what must hold is $m\\angle C = 70^\\circ$, $m\\angle B = 110^\\circ$ and $CD = AB$. Nothing forces the diagonals to be equal or the sides to be equal.",
      "在平行四边形 $ABCD$ 中，$m\\angle A = 70^\\circ$，一定成立的是 $m\\angle C = 70^\\circ$，$m\\angle B = 110^\\circ$，$CD = AB$。没有条件使对角线相等或四边相等。",
    ),
    tip: t(
      "Choose the most specific name that fits. Four right angles make a rectangle; it is a square only if all sides are equal. A rhombus needs four equal sides, and a trapezoid has parallel sides but lacks these conditions. A figure with sides of $6$, $4$, $6$ and $4$ and right angles is a rectangle.",
      "选择最具体且符合的名称。四个直角是矩形；只有所有边相等才是正方形。菱形需要四条边相等，梯形有平行边但不具备这些条件。边为 $6$、$4$、$6$、$4$ 且都是直角的图形是矩形。",
    ),
    hardTip: t(
      "In a parallelogram, opposite angles are equal, opposite sides are equal, and consecutive angles add to $180^\\circ$. Vertex order matters: in $PQRS$, $\\angle P$ is opposite $\\angle R$ and $PQ$ is opposite $RS$. An option claiming that adjacent sides or angles are equal need not hold.",
      "平行四边形中，对角相等，对边相等，邻角和为 $180^\\circ$。顶点顺序很重要：在 $PQRS$ 中，$\\angle P$ 与 $\\angle R$ 相对，$PQ$ 与 $RS$ 相对。声称邻边或邻角相等的选项不一定成立。",
    ),
  },
  "act-exam-finding-interior-angles-of-polygons": {
    intro: t(
      "A polygon with $n$ sides splits into $n - 2$ triangles from one vertex, so its angles add to $(n - 2) \\cdot 180^\\circ$. For $8$ sides: $6 \\cdot 180^\\circ = 1080^\\circ$.\n\nCheck: a square has $(4 - 2) \\cdot 180 = 360$, four right angles.\n\nIn this lesson we find the sum of the interior angles of a polygon and use it to find a missing angle.",
      "$n$ 边形从一个顶点出发可分成 $n - 2$ 个三角形，所以内角和是 $(n - 2) \\cdot 180^\\circ$。$8$ 边形：$6 \\cdot 180^\\circ = 1080^\\circ$。\n\n检验：正方形是 $(4 - 2) \\cdot 180 = 360$，正好四个直角。\n\n本课我们求多边形的内角和，并用它求缺少的角。",
    ),
    watch: t(
      "Use $n - 2$ triangles, not $n$: an $8$-sided polygon has $1080^\\circ$, not $8 \\cdot 180^\\circ = 1440^\\circ$.",
      "用 $n - 2$ 个三角形，不是 $n$ 个：$8$ 边形的内角和是 $1080^\\circ$，不是 $8 \\cdot 180^\\circ = 1440^\\circ$。",
    ),
    hardWatch: t(
      "A hexagon's angles add to $720^\\circ$. With five angles of $110^\\circ$, $130^\\circ$, $120^\\circ$, $125^\\circ$ and $115^\\circ$, the sixth is $720^\\circ - 600^\\circ = 120^\\circ$.",
      "六边形的内角和是 $720^\\circ$。五个角为 $110^\\circ$、$130^\\circ$、$120^\\circ$、$125^\\circ$、$115^\\circ$，第六个是 $720^\\circ - 600^\\circ = 120^\\circ$。",
    ),
    tip: t(
      "A polygon with $n$ sides divides into $n - 2$ triangles from one vertex, so its interior angles add to $(n - 2)180^\\circ$. For a decagon: $8(180^\\circ) = 1440^\\circ$. Multiplying $n$ by $180^\\circ$ overcounts by two triangles, and that number is usually offered among the options.",
      "$n$ 边形从一个顶点出发可分成 $n - 2$ 个三角形，所以内角和是 $(n - 2)180^\\circ$。十边形：$8(180^\\circ) = 1440^\\circ$。用 $n$ 乘 $180^\\circ$ 多算了两个三角形，这个数通常就在选项中。",
    ),
    hardTip: t(
      "To find a missing angle, compute the total from $(n - 2)180^\\circ$ with $n$ being the count of sides, and subtract the known angles. A pentagon has $n = 5$; with angles of $90^\\circ$, $100^\\circ$, $110^\\circ$ and $120^\\circ$, the fifth is $120^\\circ$. Using $360^\\circ$ as the total is true only of quadrilaterals.",
      "求缺的角时，用 $(n - 2)180^\\circ$ 算出总和，$n$ 是边数，再减去已知的角。五边形 $n = 5$；角为 $90^\\circ$、$100^\\circ$、$110^\\circ$、$120^\\circ$ 时，第五个角是 $120^\\circ$。把总和当作 $360^\\circ$ 只对四边形成立。",
    ),
  },
  "act-exam-finding-angles-in-parallelograms": {
    intro: t(
      "In a parallelogram, consecutive angles add to $180^\\circ$ and opposite angles are equal. If $m\\angle A = 75^\\circ$, then $m\\angle B = 180^\\circ - 75^\\circ = 105^\\circ$.\n\nCheck: $75 + 105 + 75 + 105 = 360$.\n\nIn this lesson we find angles in parallelograms, using equal opposite angles and supplementary consecutive angles.",
      "平行四边形中邻角之和为 $180^\\circ$，对角相等。若 $m\\angle A = 75^\\circ$，则 $m\\angle B = 180^\\circ - 75^\\circ = 105^\\circ$。\n\n检验：$75 + 105 + 75 + 105 = 360$。\n\n本课我们利用对角相等、邻角互补求平行四边形的角。",
    ),
    watch: t(
      "$\\angle A$ and $\\angle B$ are neighbors, so they are supplementary; $\\angle C$ is the one equal to $\\angle A$.",
      "$\\angle A$ 与 $\\angle B$ 相邻，所以互补；与 $\\angle A$ 相等的是 $\\angle C$。",
    ),
    hardWatch: t(
      "Opposite angles $(4x + 6)^\\circ$ and $(5x - 9)^\\circ$ are equal, so $x = 15$ and each is $66^\\circ$; then $m\\angle B = 180^\\circ - 66^\\circ = 114^\\circ$. The question asks for $\\angle B$, not $x$.",
      "对角 $(4x + 6)^\\circ$ 与 $(5x - 9)^\\circ$ 相等，所以 $x = 15$，每个都是 $66^\\circ$；于是 $m\\angle B = 180^\\circ - 66^\\circ = 114^\\circ$。题目问的是 $\\angle B$，不是 $x$。",
    ),
    tip: t(
      "Consecutive angles of a parallelogram are supplementary, since the parallel sides make co-interior angles. So $\\angle A$ and $\\angle B$ add to $180^\\circ$. If $\\angle A$ is $60^\\circ$, then $\\angle B$ is $120^\\circ$. Answering with the same angle treats them as opposite, which they are not.",
      "平行四边形的邻角互补，因为平行边形成同旁内角。所以 $\\angle A$ 和 $\\angle B$ 之和为 $180^\\circ$。若 $\\angle A$ 是 $60^\\circ$，则 $\\angle B$ 是 $120^\\circ$。答成相同的角，就把它们当成了对角，其实不是。",
    ),
    hardTip: t(
      "Opposite angles are equal, so set the two expressions equal to find $x$, compute one of them, and take the supplement for a neighbouring vertex. For $(3x + 10)^\\circ$ and $(4x - 10)^\\circ$: $x = 20$, the angle is $70^\\circ$ and its neighbour is $110^\\circ$. Stopping at $70^\\circ$ answers for the wrong vertex.",
      "对角相等，所以令两个表达式相等求 $x$，算出其中一个角，再取补角得到相邻顶点的角。对 $(3x + 10)^\\circ$ 和 $(4x - 10)^\\circ$：$x = 20$，这个角是 $70^\\circ$，邻角是 $110^\\circ$。停在 $70^\\circ$ 就答错了顶点。",
    ),
  },
  "act-exam-finding-lengths-with-parallel-sides": {
    intro: t(
      "A parallelogram has two pairs of equal sides, so its perimeter is twice the sum of two adjacent sides. With one side $8$ and perimeter $50$, the adjacent side is $50 \\div 2 - 8 = 17$.\n\nCheck: $2(8 + 17) = 50$.\n\nIn this lesson we find side lengths of parallelograms from perimeters and the midsegment of a trapezoid from its bases.",
      "平行四边形有两组相等的边，所以周长是两条邻边之和的两倍。一边为 $8$、周长为 $50$，邻边是 $50 \\div 2 - 8 = 17$。\n\n检验：$2(8 + 17) = 50$。\n\n本课我们由周长求平行四边形的边长，由上下底求梯形的中位线。",
    ),
    watch: t(
      "Halve the perimeter before subtracting: $50 - 8 = 42$ counts the other three sides, not one.",
      "先把周长减半再相减：$50 - 8 = 42$ 是另外三条边的和，不是一条边。",
    ),
    hardWatch: t(
      "The segment joining the midpoints of a trapezoid's legs is the average of the bases: for bases $10$ and $24$, it is $\\frac{10 + 24}{2} = 17$, not their sum or difference.",
      "连接梯形两腰中点的线段等于两底的平均数：两底为 $10$ 和 $24$ 时，它是 $\\frac{10 + 24}{2} = 17$，不是两底之和或之差。",
    ),
    tip: t(
      "A parallelogram's perimeter is twice the sum of two adjacent sides, since opposite sides match. So halve the perimeter, then subtract the known side. A perimeter of $40$ with one side $8$ leaves an adjacent side of $12$. Subtracting the side from the whole perimeter skips the halving and overshoots.",
      "平行四边形的周长是两条邻边之和的两倍，因为对边相等。所以先把周长减半，再减去已知边。周长 $40$、一边 $8$，邻边就是 $12$。直接从整个周长中减去这条边，没有减半，结果偏大。",
    ),
    hardTip: t(
      "A trapezoid's midsegment joins the midpoints of the legs. It is parallel to the bases, and its length is their average. With bases $6$ and $14$, it has length $10$. Adding the bases without halving is the common slip, while the difference of the bases has no role here.",
      "梯形的中位线连接两腰的中点。它与底边平行，长度是两底的平均数。底为 $6$ 和 $14$ 时，长度是 $10$。把两底相加而不减半是常见的疏漏，两底之差在这里没有作用。",
    ),
  },
  "act-exam-finding-lengths-in-regular-polygons": {
    intro: t(
      "All sides of a regular polygon are equal, so each side is the perimeter divided by the number of sides. A regular octagon with perimeter $72$ has sides $72 \\div 8 = 9$.\n\nCheck: $8 \\cdot 9 = 72$.\n\nIn this lesson we find sides and perimeters of regular polygons, including figures built from equal triangles.",
      "正多边形各边相等，所以每条边等于周长除以边数。周长 $72$ 的正八边形边长为 $72 \\div 8 = 9$。\n\n检验：$8 \\cdot 9 = 72$。\n\n本课我们求正多边形的边长和周长，包括由相等三角形拼成的图形。",
    ),
    watch: t(
      "Divide by the number of sides of this polygon; a hexagon has $6$ sides and a pentagon $5$.",
      "要除以这个多边形的边数；六边形有 $6$ 条边，五边形有 $5$ 条。",
    ),
    hardWatch: t(
      "A regular hexagon made of $6$ equilateral triangles has the triangles' outer sides as its perimeter. If one triangle's perimeter is $30$, each side is $10$, and the hexagon's perimeter is $6 \\cdot 10 = 60$: the inner sides are not part of it.",
      "由 $6$ 个等边三角形组成的正六边形，周长由三角形的外边组成。若一个三角形周长为 $30$，每边是 $10$，六边形周长是 $6 \\cdot 10 = 60$：内部的边不算在内。",
    ),
    tip: t(
      "A regular polygon has equal sides, so one side is the perimeter divided by the number of sides. A regular pentagon with a perimeter of $35$ has sides of $7$. Multiplying instead gives a larger number than the perimeter, an impossible value for one side of the shape.",
      "正多边形的边都相等，所以一条边等于周长除以边数。周长 $35$ 的正五边形，边长是 $7$。做乘法得到的数比周长还大，对图形的一条边来说是不可能的。",
    ),
    hardTip: t(
      "A regular hexagon splits into $6$ equilateral triangles whose sides equal the hexagon's side. Divide one triangle's perimeter by $3$ for the side, then multiply by $6$. A triangle with perimeter $30$ gives side $10$ and a hexagon perimeter of $60$. Only the outer edges count; multiplying the whole triangle's perimeter by $6$ overcounts.",
      "正六边形可分成 $6$ 个等边三角形，三角形的边等于六边形的边。用三角形的周长除以 $3$ 得边长，再乘 $6$。周长 $30$ 的三角形，边长 $10$，六边形周长 $60$。只算外围的边；用整个三角形的周长乘 $6$ 就多算了。",
    ),
  },
  "act-exam-translating-and-reflecting-a-point": {
    intro: t(
      "Reflecting across the $x$-axis keeps $x$ and changes the sign of $y$: $(3, -5)$ becomes $(3, 5)$.\n\nCheck: $(3, -5)$ and $(3, 5)$ are the same distance, $5$, from the $x$-axis, on opposite sides.\n\nIn this lesson we reflect points across the axes and translate them, one move at a time and in order.",
      "关于 $x$ 轴对称时 $x$ 不变，$y$ 变号：$(3, -5)$ 变成 $(3, 5)$。\n\n检验：$(3, -5)$ 与 $(3, 5)$ 到 $x$ 轴的距离都是 $5$，分在两侧。\n\n本课我们把点关于坐标轴对称，并作平移，一步一步按顺序进行。",
    ),
    watch: t(
      "Across the $x$-axis, $y$ changes sign; across the $y$-axis, $x$ changes sign. Mixing them up gives $(-3, -5)$ instead of $(3, 5)$.",
      "关于 $x$ 轴对称，$y$ 变号；关于 $y$ 轴对称，$x$ 变号。弄混了就会得到 $(-3, -5)$ 而不是 $(3, 5)$。",
    ),
    hardWatch: t(
      "Do the moves in the order given. $(2, 4)$ moved $3$ right and $1$ down is $(5, 3)$, and reflected across the $y$-axis it is $(-5, 3)$; reflecting first would give $(1, 3)$.",
      "按给定的顺序移动。$(2, 4)$ 向右 $3$、向下 $1$ 得 $(5, 3)$，再关于 $y$ 轴对称得 $(-5, 3)$；先对称会得到 $(1, 3)$。",
    ),
    tip: t(
      "A reflection across the $x$-axis keeps $x$ and negates $y$, and a reflection across the $y$-axis does the reverse. So $(2, -5)$ across the $x$-axis becomes $(2, 5)$. Mixing up the axes changes the wrong coordinate; the axis named is the one whose coordinate stays put.",
      "关于 $x$ 轴的对称保持 $x$ 不变，把 $y$ 变号；关于 $y$ 轴的对称正好相反。所以 $(2, -5)$ 关于 $x$ 轴的对称点是 $(2, 5)$。把轴弄混就改错了坐标；所指定的轴，其对应坐标不变。",
    ),
    hardTip: t(
      "Do the steps in the stated order. A translation adds to $x$ for right and subtracts from $y$ for down; then the reflection negates a coordinate of the new point. From $(1, -2)$, going right $3$ and down $4$ gives $(4, -6)$, and reflecting across the $y$-axis gives $(-4, -6)$. Reversing the steps gives a different point.",
      "按给定的顺序操作。平移时向右加到 $x$，向下从 $y$ 中减；然后对新点的坐标变号。从 $(1, -2)$ 向右 $3$、向下 $4$ 得 $(4, -6)$，关于 $y$ 轴对称得 $(-4, -6)$。步骤颠倒，得到的就是另一个点。",
    ),
  },
  "act-exam-applying-a-rigid-motion": {
    intro: t(
      "Rotations, reflections and translations move a figure without stretching it, so lengths and angles stay the same. A segment of length $12$ that is rotated and then translated still has length $12$.\n\nCheck: no step of a rigid motion changes a distance, so no number in the question changes the answer.\n\nIn this lesson we use what rigid motions keep, and rotate points by $90^\\circ$ about the origin.",
      "旋转、轴对称和平移移动图形而不拉伸它，所以长度和角度不变。长度为 $12$ 的线段经旋转再平移后长度仍是 $12$。\n\n检验：刚体运动的每一步都不改变距离，所以题目里的其他数都不影响答案。\n\n本课我们利用刚体运动保持不变的量，并把点绕原点旋转 $90^\\circ$。",
    ),
    watch: t(
      "The angle a segment makes with a line can change under a rotation, but its length cannot; do not mix the given angle into the length.",
      "旋转后线段与直线的夹角可以改变，但长度不能变；不要把给出的角混进长度里。",
    ),
    hardWatch: t(
      "A $90^\\circ$ counterclockwise rotation about the origin sends $(x, y)$ to $(-y, x)$: $(3, 5)$ goes to $(-5, 3)$. Clockwise would give $(5, -3)$.",
      "绕原点逆时针旋转 $90^\\circ$ 把 $(x, y)$ 变成 $(-y, x)$：$(3, 5)$ 变成 $(-5, 3)$。顺时针则得到 $(5, -3)$。",
    ),
    tip: t(
      "Rotations, translations and reflections are rigid motions: they move a figure without changing lengths or angle measures. So after any sequence, a segment of length $9$ still has length $9$. The stated angle of the rotation is irrelevant to the length, so do not use it in a calculation.",
      "旋转、平移和对称都是刚体运动：它们移动图形，但不改变长度和角度。所以经过任何一连串这样的变换，长度为 $9$ 的线段仍是 $9$。给出的角度与长度无关，所以不要用它来计算。",
    ),
    hardTip: t(
      "A $90^\\circ$ counterclockwise rotation about the origin sends $(x, y)$ to $(-y, x)$: swap the coordinates, then negate the new first one. So $(2, 5)$ goes to $(-5, 2)$. When $y$ is negative, the new first coordinate is positive. The clockwise rule $(y, -x)$ gives the other wrong option.",
      "绕原点逆时针旋转 $90^\\circ$，把 $(x, y)$ 变为 $(-y, x)$：交换坐标，再把新的第一个坐标变号。所以 $(2, 5)$ 变为 $(-5, 2)$。$y$ 为负时，新的第一个坐标为正。顺时针的规则 $(y, -x)$ 给出的是另一个错误选项。",
    ),
  },
  "act-exam-dilating-a-figure": {
    intro: t(
      "A dilation centered at the origin with scale factor $k$ multiplies both coordinates by $k$: with $k = 3$, $(2, -5)$ goes to $(6, -15)$.\n\nCheck: $(6, -15)$ is on the same ray from the origin, $3$ times as far.\n\nIn this lesson we dilate points and figures and see how lengths and areas change.",
      "以原点为中心、比例因子为 $k$ 的位似变换把两个坐标都乘以 $k$：$k = 3$ 时 $(2, -5)$ 变成 $(6, -15)$。\n\n检验：$(6, -15)$ 在从原点出发的同一条射线上，距离是原来的 $3$ 倍。\n\n本课我们对点和图形作位似变换，看长度和面积如何变化。",
    ),
    watch: t(
      "Multiply, do not add: $(2, -5)$ with factor $3$ is $(6, -15)$, not $(5, -2)$.",
      "要相乘，不是相加：$(2, -5)$ 乘因子 $3$ 是 $(6, -15)$，不是 $(5, -2)$。",
    ),
    hardWatch: t(
      "Lengths scale by $k$ and areas by $k^2$. A $2$ by $5$ rectangle dilated by $3$ is $6$ by $15$, with area $90 = 9 \\cdot 10$, not $3 \\cdot 10 = 30$.",
      "长度乘 $k$，面积乘 $k^2$。$2$ 乘 $5$ 的长方形按 $3$ 放大后是 $6$ 乘 $15$，面积 $90 = 9 \\cdot 10$，不是 $3 \\cdot 10 = 30$。",
    ),
    tip: t(
      "A dilation centred at the origin with scale factor $k$ multiplies both coordinates by $k$, keeping their signs. So $(2, -3)$ with $k = 4$ goes to $(8, -12)$. Adding $k$ to the coordinates describes a translation, which is the error that these options exploit.",
      "以原点为中心、比例系数为 $k$ 的位似，把两个坐标都乘 $k$，符号不变。所以 $(2, -3)$ 在 $k = 4$ 时变为 $(8, -12)$。给坐标加 $k$ 描述的是平移，这些选项正是利用了这个错误。",
    ),
    hardTip: t(
      "Under a dilation, lengths scale by $k$ and areas by $k^2$, because both dimensions grow. A $2$ by $5$ rectangle with factor $3$ has area $10$ originally and $90$ afterward; multiplying the new sides, $6$ and $15$, confirms it. Multiplying the area by $k$ alone is the trap.",
      "位似变换下，长度按 $k$ 放大，面积按 $k^2$ 放大，因为两个方向都变大了。$2$ 乘 $5$ 的矩形、系数 $3$，面积从 $10$ 变成 $90$；把新的边 $6$ 和 $15$ 相乘可以验证。只把面积乘 $k$ 就是陷阱。",
    ),
  },
  "act-exam-finding-lengths-using-parallel-lines": {
    intro: t(
      "When $DE \\parallel BC$ in triangle $ABC$, the parallel line cuts the sides in the same ratio: $\\frac{AD}{DB} = \\frac{AE}{EC}$. With $AD = 6$, $DB = 9$ and $AE = 8$, $EC = 8 \\cdot \\frac{9}{6} = 12$.\n\nCheck: $\\frac{6}{9} = \\frac{8}{12}$, both $\\frac{2}{3}$.\n\nIn this lesson we use parallel lines in triangles to find lengths, through equal ratios and similar triangles.",
      "三角形 $ABC$ 中 $DE \\parallel BC$ 时，平行线按相同的比例截两边：$\\frac{AD}{DB} = \\frac{AE}{EC}$。$AD = 6$，$DB = 9$，$AE = 8$，则 $EC = 8 \\cdot \\frac{9}{6} = 12$。\n\n检验：$\\frac{6}{9} = \\frac{8}{12}$，都等于 $\\frac{2}{3}$。\n\n本课我们利用三角形中的平行线，通过相等的比和相似三角形求长度。",
    ),
    watch: t(
      "Match the pieces in the same order on both sides: $AD$ goes with $AE$ and $DB$ with $EC$.",
      "两边的线段要按同样的顺序对应：$AD$ 对 $AE$，$DB$ 对 $EC$。",
    ),
    hardWatch: t(
      "For $DE$ use the whole side: triangle $ADE$ is similar to $ABC$ with ratio $\\frac{AD}{AB} = \\frac{6}{15}$, so with $BC = 20$, $DE = 20 \\cdot \\frac{6}{15} = 8$. Using $\\frac{AD}{DB}$ here would be wrong.",
      "求 $DE$ 要用整条边：三角形 $ADE$ 与 $ABC$ 相似，比为 $\\frac{AD}{AB} = \\frac{6}{15}$，所以 $BC = 20$ 时 $DE = 20 \\cdot \\frac{6}{15} = 8$。这里用 $\\frac{AD}{DB}$ 就错了。",
    ),
    tip: t(
      "A line parallel to one side of a triangle cuts the other two sides in the same ratio: $\\frac{AD}{DB} = \\frac{AE}{EC}$. With $AD = 6$, $DB = 3$ and $AE = 8$, we get $EC = 4$. Match the pieces in the same order on both sides. Flipping one fraction is the trap.",
      "与三角形一边平行的直线，把另外两边分成相同的比：$\\frac{AD}{DB} = \\frac{AE}{EC}$。$AD = 6$，$DB = 3$，$AE = 8$ 时，$EC = 4$。两边的线段要按相同顺序对应。颠倒一个分数就是陷阱。",
    ),
    hardTip: t(
      "The parallel segment itself is related to the base by the ratio of whole sides, because the small and large triangles are similar: $\\frac{DE}{BC} = \\frac{AD}{AB}$. With $AD = 6$, $DB = 3$ and $BC = 15$: the ratio is $\\frac{2}{3}$ and $DE = 10$. Using $\\frac{AD}{DB}$ here gives a value above the base.",
      "平行线段本身与底边的关系，要用整条边的比，因为大小两个三角形相似：$\\frac{DE}{BC} = \\frac{AD}{AB}$。$AD = 6$，$DB = 3$，$BC = 15$：比是 $\\frac{2}{3}$，$DE = 10$。这里用 $\\frac{AD}{DB}$，得到的值比底边还大。",
    ),
  },
  "act-exam-finding-diagonals-and-perimeters-with-the-pythagorean-theorem": {
    intro: t(
      "A rectangle's diagonal is the hypotenuse of a right triangle whose legs are the sides. For a $9$ by $12$ rectangle: $\\sqrt{9^2 + 12^2} = \\sqrt{225} = 15$.\n\nCheck: $81 + 144 = 225 = 15^2$.\n\nIn this lesson we find diagonals of rectangles, and use a diagonal and one side to find the other side and the perimeter.",
      "长方形的对角线是以两边为直角边的直角三角形的斜边。$9$ 乘 $12$ 的长方形：$\\sqrt{9^2 + 12^2} = \\sqrt{225} = 15$。\n\n检验：$81 + 144 = 225 = 15^2$。\n\n本课我们求长方形的对角线，并由对角线和一边求另一边和周长。",
    ),
    watch: t(
      "Square, add, then take the root: the diagonal is $15$, not $9 + 12 = 21$.",
      "先平方、再相加、再开方：对角线是 $15$，不是 $9 + 12 = 21$。",
    ),
    hardWatch: t(
      "From a diagonal of $15$ and a side of $9$, the other side is $\\sqrt{225 - 81} = 12$, and the perimeter is $2(9 + 12) = 42$. Subtract the squares, and count every side.",
      "由对角线 $15$ 和一边 $9$，另一边是 $\\sqrt{225 - 81} = 12$，周长是 $2(9 + 12) = 42$。平方要相减，每条边都要算上。",
    ),
    tip: t(
      "A rectangle's diagonal is the hypotenuse of a right triangle whose legs are the sides: $d = \\sqrt{\\ell^2 + w^2}$. For $6$ by $8$: $d = 10$. Adding the sides, to $14$, is the shortcut that fails; a straight diagonal is shorter than going along two sides.",
      "矩形的对角线是直角三角形的斜边，两条直角边是矩形的边：$d = \\sqrt{\\ell^2 + w^2}$。$6$ 乘 $8$ 时：$d = 10$。把边相加得 $14$，这个捷径行不通；直的对角线比沿两边走要短。",
    ),
    hardTip: t(
      "From a diagonal and one side, subtract squares to find the other side, then compute the perimeter. With a diagonal of $17$ and a side of $8$: the other side is $\\sqrt{289 - 64} = 15$, so the perimeter is $46$. Adding the squares here, or stopping at the side, gives wrong answers.",
      "由对角线和一条边求周长，先用平方差求出另一条边，再算周长。对角线 $17$、一边 $8$：另一边是 $\\sqrt{289 - 64} = 15$，周长是 $46$。这里把平方相加，或者停在这条边上，都会得到错误答案。",
    ),
  },
  "act-exam-finding-lengths-in-figures-with-the-pythagorean-theorem": {
    intro: t(
      "A $13$-foot ladder leans on a wall with its foot $5$ feet out. The wall, the ground and the ladder form a right triangle with hypotenuse $13$, so the height is $\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$ feet.\n\nCheck: $5^2 + 12^2 = 25 + 144 = 169 = 13^2$.\n\nIn this lesson we find the right triangle hidden in a situation and use the Pythagorean theorem on it.",
      "一架 $13$ 英尺的梯子靠在墙上，梯脚离墙 $5$ 英尺。墙、地面和梯子组成斜边为 $13$ 的直角三角形，所以高度是 $\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$ 英尺。\n\n检验：$5^2 + 12^2 = 25 + 144 = 169 = 13^2$。\n\n本课我们找出情境中隐藏的直角三角形，并对它使用勾股定理。",
    ),
    watch: t(
      "Decide which length is the hypotenuse: the slanted ladder or cable is, so subtract squares to find a leg.",
      "先判断哪段是斜边：斜着的梯子或缆绳是斜边，所以求直角边时平方相减。",
    ),
    hardWatch: t(
      "A walk $5$ miles north and then $12$ miles east ends $\\sqrt{5^2 + 12^2} = 13$ miles from the start in a straight line; the $17$ miles walked is the path, not the distance.",
      "向北走 $5$ 英里再向东走 $12$ 英里，终点到起点的直线距离是 $\\sqrt{5^2 + 12^2} = 13$ 英里；走过的 $17$ 英里是路程，不是距离。",
    ),
    tip: t(
      "Locate the right angle and label the slanted length as the hypotenuse. To find a leg, subtract: $\\text{leg} = \\sqrt{c^2 - a^2}$. A $10$-foot ladder whose foot is $6$ feet from a wall reaches $8$ feet up. Adding the squares would make the leg longer than the ladder, which is impossible.",
      "找到直角，把斜着的长度标为斜边。求直角边时做减法：$\\text{leg} = \\sqrt{c^2 - a^2}$（leg 为直角边）。$10$ 英尺的梯子，底端离墙 $6$ 英尺，能够到 $8$ 英尺高。把平方相加，直角边就比梯子还长，这是不可能的。",
    ),
    hardTip: t(
      "A trip with a turn between compass directions forms a right triangle, and the straight-line distance is its hypotenuse. Walking $6$ miles west and $8$ miles south ends $10$ miles from the start. Adding the two walks gives the path travelled, not the direct distance, which is the wrong value.",
      "在互相垂直的方向之间转弯的行程构成直角三角形，直线距离就是斜边。向西走 $6$ 英里，再向南走 $8$ 英里，离起点 $10$ 英里。把两段相加得到的是所走的路程，不是直线距离，这是错误的值。",
    ),
  },
  "act-exam-finding-altitudes-and-areas-with-the-pythagorean-theorem": {
    intro: t(
      "The altitude to the base of an isosceles triangle splits the base in half. With legs $10$ and base $12$, each half is $6$, so the altitude is $\\sqrt{10^2 - 6^2} = \\sqrt{64} = 8$.\n\nCheck: $6^2 + 8^2 = 100 = 10^2$.\n\nIn this lesson we find altitudes with the Pythagorean theorem and use them to find areas.",
      "等腰三角形底边上的高把底边平分。腰为 $10$、底为 $12$，每半是 $6$，所以高是 $\\sqrt{10^2 - 6^2} = \\sqrt{64} = 8$。\n\n检验：$6^2 + 8^2 = 100 = 10^2$。\n\n本课我们用勾股定理求高，再用高求面积。",
    ),
    watch: t(
      "Use half the base as the leg of the right triangle; using the whole base, $12$, gives $\\sqrt{100 - 144}$, which is not a length.",
      "直角三角形的直角边要用底边的一半；用整条底边 $12$ 会得到 $\\sqrt{100 - 144}$，这不是长度。",
    ),
    hardWatch: t(
      "Once the altitude is $8$, the area is $\\frac{1}{2} \\cdot 12 \\cdot 8 = 48$. Use the whole base here, and the altitude rather than the slanted leg.",
      "求出高为 $8$ 后，面积是 $\\frac{1}{2} \\cdot 12 \\cdot 8 = 48$。这里要用整条底边，并用高而不是斜着的腰。",
    ),
    tip: t(
      "In an isosceles triangle, the altitude to the base cuts the base in half, forming two right triangles. The leg of the isosceles triangle is the hypotenuse. With equal sides of $10$ and base $12$: half the base is $6$, so the altitude is $8$. Using the entire base is the common slip.",
      "等腰三角形中，底边上的高把底边平分，形成两个直角三角形。等腰三角形的腰是斜边。腰为 $10$、底为 $12$ 时：底的一半是 $6$，所以高是 $8$。用整条底边是常见的疏漏。",
    ),
    hardTip: t(
      "The area needs the altitude first, so find it as above, then use $\\frac{1}{2}bh$ with the whole base. With equal sides of $10$ and base $12$: the altitude is $8$, and the area is $48$. The half-base is for the theorem only; using it for the area gives half the right value.",
      "求面积要先求高，按上面的方法求出，再用整条底边代入 $\\frac{1}{2}bh$。腰为 $10$、底为 $12$ 时：高是 $8$，面积是 $48$。底的一半只用于勾股定理；用它算面积，结果只有正确值的一半。",
    ),
  },
  "act-exam-checking-and-applying-pythagorean-relationships": {
    intro: t(
      "A triangle is right exactly when the square of its longest side equals the sum of the other two squares. For $8$, $15$, $17$: $64 + 225 = 289 = 17^2$, so it is a right triangle.\n\nCheck: the right angle is opposite the longest side, $17$.\n\nIn this lesson we test whether three lengths form a right triangle and find the length that makes one.",
      "三角形是直角三角形，当且仅当最长边的平方等于另两边平方和。对 $8$、$15$、$17$：$64 + 225 = 289 = 17^2$，所以是直角三角形。\n\n检验：直角对着最长边 $17$。\n\n本课我们检验三条长度能否组成直角三角形，并求出使它成为直角三角形的长度。",
    ),
    watch: t(
      "Test with squares, not the lengths: $8 + 15 = 23$ tells nothing about a right angle.",
      "要用平方检验，而不是长度本身：$8 + 15 = 23$ 与直角无关。",
    ),
    hardWatch: t(
      "For sides $8$, $15$ and a longest side $x$ with a right angle opposite $x$: $x^2 = 64 + 225 = 289$, so $x = 17$. Take the root at the end.",
      "边为 $8$、$15$，最长边为 $x$ 且 $x$ 所对的角是直角：$x^2 = 64 + 225 = 289$，所以 $x = 17$。最后要开平方。",
    ),
    tip: t(
      "If the two shorter sides' squares add to the longest side's square, the triangle is right, and the right angle lies opposite the longest side. For $8$, $15$ and $17$: $64 + 225 = 289$. An option that places the right angle elsewhere fails: the longest side faces the largest angle.",
      "如果两条较短边的平方和等于最长边的平方，这个三角形是直角三角形，直角对着最长边。对 $8$、$15$、$17$：$64 + 225 = 289$。把直角放在别处的选项不成立：最长边对着最大的角。",
    ),
    hardTip: t(
      "To force a right angle opposite the longest side, set $x^2$ equal to the sum of the other two squares and take the root. For sides $8$, $15$ and $x$: $x^2 = 289$, so $x = 17$. Adding the two sides directly gives $23$, which is too long to form any triangle.",
      "要让最长边的对角为直角，令 $x^2$ 等于另外两边的平方和，再开方。边为 $8$、$15$、$x$ 时：$x^2 = 289$，所以 $x = 17$。把两边直接相加得 $23$，太长了，根本构不成三角形。",
    ),
  },
  "act-exam-finding-a-length-from-an-angle-measure": {
    intro: t(
      "In a right triangle, $\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$. With hypotenuse $20$ and an angle of $40^\\circ$, the opposite side is $20\\sin 40^\\circ$.\n\nCheck: $\\frac{20\\sin 40^\\circ}{20} = \\sin 40^\\circ$, the opposite side over the hypotenuse.\n\nIn this lesson we write expressions for sides of right triangles from one side and an acute angle, choosing sine, cosine or tangent.",
      "直角三角形中 $\\sin\\theta = \\frac{\\text{对边}}{\\text{斜边}}$。斜边 $20$、角 $40^\\circ$，则对边是 $20\\sin 40^\\circ$。\n\n检验：$\\frac{20\\sin 40^\\circ}{20} = \\sin 40^\\circ$，正是对边比斜边。\n\n本课我们由一条边和一个锐角，选用正弦、余弦或正切，写出直角三角形边长的表达式。",
    ),
    watch: t(
      "Name the sides from the given angle: opposite with hypotenuse is sine, adjacent with hypotenuse is cosine, opposite with adjacent is tangent.",
      "从给定的角出发确定各边：对边与斜边用正弦，邻边与斜边用余弦，对边与邻边用正切。",
    ),
    hardWatch: t(
      "For a $50$-foot shadow and an angle of elevation of $30^\\circ$ at its tip, the shadow is adjacent and the height opposite: $\\tan 30^\\circ = \\frac{h}{50}$, so $h = 50\\tan 30^\\circ$, not $\\frac{50}{\\tan 30^\\circ}$.",
      "影长 $50$ 英尺，从影子末端看杆顶的仰角为 $30^\\circ$：影子是邻边，杆高是对边，$\\tan 30^\\circ = \\frac{h}{50}$，所以 $h = 50\\tan 30^\\circ$，不是 $\\frac{50}{\\tan 30^\\circ}$。",
    ),
    tip: t(
      "Label the sides from the given angle, then choose the ratio linking the known side and the unknown one. With the hypotenuse known and the opposite side wanted, use sine: opposite equals hypotenuse times $\\sin\\theta$. For hypotenuse $9$ at $50^\\circ$: $9\\sin 50^\\circ$. Cosine would give the adjacent side.",
      "从给定的角出发标出各边，再选择连接已知边和未知边的比。已知斜边、求对边，用正弦：对边等于斜边乘 $\\sin\\theta$。斜边 $9$、角 $50^\\circ$：$9\\sin 50^\\circ$。余弦给出的是邻边。",
    ),
    hardTip: t(
      "A shadow on level ground and a vertical pole form a right angle, with the height opposite the angle of elevation and the shadow adjacent to it. So tangent is the ratio: height equals shadow times $\\tan\\theta$. A $25$-foot shadow at $50^\\circ$ gives $25\\tan 50^\\circ$. Dividing by the tangent reverses the relationship.",
      "水平地面上的影子和竖直的杆构成直角，高是仰角的对边，影子是邻边。所以要用正切：高等于影长乘 $\\tan\\theta$。$25$ 英尺的影子、仰角 $50^\\circ$，得 $25\\tan 50^\\circ$。除以正切就把关系弄反了。",
    ),
  },
  "act-exam-writing-an-inverse-trigonometric-expression": {
    intro: t(
      "If the side opposite $\\theta$ is $5$ and the hypotenuse is $13$, then $\\sin\\theta = \\frac{5}{13}$, so $\\theta = \\sin^{-1}\\left(\\frac{5}{13}\\right)$.\n\nCheck: taking the sine of both sides gives back $\\sin\\theta = \\frac{5}{13}$.\n\nIn this lesson we write an angle with an inverse trigonometric function once we know which two sides are given.",
      "若 $\\theta$ 的对边是 $5$、斜边是 $13$，则 $\\sin\\theta = \\frac{5}{13}$，所以 $\\theta = \\sin^{-1}\\left(\\frac{5}{13}\\right)$。\n\n检验：两边取正弦，又得到 $\\sin\\theta = \\frac{5}{13}$。\n\n本课我们在知道给出的是哪两条边后，用反三角函数写出角。",
    ),
    watch: t(
      "Choose the inverse that matches the sides: opposite and hypotenuse call for $\\sin^{-1}$, not $\\cos^{-1}$ or $\\tan^{-1}$.",
      "选与边对应的反函数：对边和斜边用 $\\sin^{-1}$，不是 $\\cos^{-1}$ 或 $\\tan^{-1}$。",
    ),
    hardWatch: t(
      "A ramp that rises $3$ over a horizontal run of $10$ gives the opposite and adjacent sides, so its angle is $\\tan^{-1}\\left(\\frac{3}{10}\\right)$; the $10$ is not the ramp's slanted length.",
      "坡道在水平距离 $10$ 上升高 $3$，给出的是对边和邻边，所以角是 $\\tan^{-1}\\left(\\frac{3}{10}\\right)$；$10$ 不是坡道斜面的长度。",
    ),
    tip: t(
      "An inverse function recovers an angle from a ratio. Identify which sides you know relative to the angle, form the ratio, then apply the matching inverse. With opposite $3$ and hypotenuse $8$: $\\theta = \\sin^{-1}\\left(\\frac{3}{8}\\right)$. Using $\\cos^{-1}$ needs the adjacent side, and the fraction must not be flipped.",
      "反函数由比值还原角度。确定已知的边相对于这个角是哪两条，写出比值，再用对应的反函数。对边 $3$、斜边 $8$：$\\theta = \\sin^{-1}\\left(\\frac{3}{8}\\right)$。用 $\\cos^{-1}$ 需要邻边，分数也不能颠倒。",
    ),
    hardTip: t(
      "In a ramp, the rise is opposite the angle and the horizontal distance is adjacent, so the ratio is a tangent and the angle uses $\\tan^{-1}$. A rise of $2$ over a run of $15$ gives $\\tan^{-1}\\left(\\frac{2}{15}\\right)$. Using sine would treat the run as the slanted length of the ramp.",
      "斜坡中，升高量是角的对边，水平距离是邻边，所以比值是正切，求角要用 $\\tan^{-1}$。升高 $2$、水平距离 $15$，得 $\\tan^{-1}\\left(\\frac{2}{15}\\right)$。用正弦就把水平距离当成了斜坡的斜长。",
    ),
  },
  "act-exam-finding-areas-of-composite-rectilinear-figures": {
    intro: t(
      "An L-shaped figure with right corners can be cut into two rectangles. If it is a $10$ by $6$ rectangle with a $4$ by $3$ corner removed, its area is $60 - 12 = 48$.\n\nCheck: cut it instead into a $6$ by $6$ piece and a $4$ by $3$ piece: $36 + 12 = 48$.\n\nIn this lesson we find areas and perimeters of figures made of rectangles, filling in missing lengths from the ones given.",
      "直角拐角的 L 形图形可以切成两个长方形。若它是 $10$ 乘 $6$ 的长方形去掉一个 $4$ 乘 $3$ 的角，面积是 $60 - 12 = 48$。\n\n检验：改切成 $6$ 乘 $6$ 和 $4$ 乘 $3$ 两块：$36 + 12 = 48$。\n\n本课我们求由长方形组成的图形的面积和周长，并由已知长度补出缺少的长度。",
    ),
    watch: t(
      "Find each missing length from a full side before multiplying; a piece of a side is the full side minus the other piece.",
      "相乘之前先由整条边求出缺少的长度；边的一段等于整条边减去另一段。",
    ),
    hardWatch: t(
      "For the perimeter of a figure with only right corners, the horizontal edges add to twice the width and the vertical edges to twice the height: the L-shape above has perimeter $2(10 + 6) = 32$.",
      "只有直角拐角的图形，水平边之和是宽的两倍，竖直边之和是高的两倍：上面的 L 形周长是 $2(10 + 6) = 32$。",
    ),
    tip: t(
      "Split a figure with right-angle corners into rectangles with a line, working out any unlabelled lengths by subtraction. Then add the areas. An L shape made from a $6$ by $2$ rectangle above a $3$ by $5$ rectangle has area $12 + 15 = 27$. Using the outer box alone counts the missing corner.",
      "用一条线把直角拐角的图形分成矩形，没有标注的长度用减法求出。再把面积相加。由上方 $6$ 乘 $2$ 和下方 $3$ 乘 $5$ 的矩形组成的 L 形，面积是 $12 + 15 = 27$。只用外框就把缺的角也算进去了。",
    ),
    hardTip: t(
      "For a staircase or L shape whose corner has been cut out, the perimeter matches that of the surrounding rectangle: the inward edges just move, without changing the total. A $6$ by $7$ surrounding box gives a perimeter of $26$. This shortcut fails for a notch cut into the middle of a side.",
      "对于切掉一角的阶梯形或 L 形，周长等于外接矩形的周长：向内的边只是移动了位置，总长不变。$6$ 乘 $7$ 的外框，周长是 $26$。若缺口开在一条边的中间，这个捷径就不成立了。",
    ),
  },
  "act-exam-finding-areas-of-divided-rectangles": {
    intro: t(
      "A rectangle of height $8$ split into widths $3$ and $5$ has area $8 \\cdot (3 + 5) = 64$, the same as the two pieces together, $24 + 40$.\n\nCheck: $24 + 40 = 64$.\n\nIn this lesson we find areas of rectangles divided into pieces, working between the whole and its parts.",
      "高为 $8$、被分成宽 $3$ 和 $5$ 两部分的长方形，面积是 $8 \\cdot (3 + 5) = 64$，与两块之和 $24 + 40$ 相同。\n\n检验：$24 + 40 = 64$。\n\n本课我们求被分成几块的长方形的面积，在整体与部分之间换算。",
    ),
    watch: t(
      "Every piece has the full height: multiply the height by the total width, not by one width.",
      "每一块都有完整的高：用高乘总宽，而不是乘其中一个宽。",
    ),
    hardWatch: t(
      "From areas $24$ and $40$ with height $8$, the widths are $3$ and $5$. Adding a piece of width $2$ and the same height adds $16$, for $80$ in all.",
      "由面积 $24$ 和 $40$、高 $8$，可得宽为 $3$ 和 $5$。再加一块宽 $2$、高相同的部分，增加 $16$，共 $80$。",
    ),
    tip: t(
      "A vertical cut gives two rectangles of equal height, so the whole width is the sum of the two widths. Multiply it by the height. With height $6$ and widths $3$ and $4$: $6(7) = 42$. Multiplying only one width, or multiplying the three numbers together, gives wrong options.",
      "竖直切割得到两个高度相同的矩形，所以总宽度是两个宽度之和。再乘高。高 $6$、宽 $3$ 和 $4$：$6(7) = 42$。只乘一个宽度，或者把三个数全部相乘，都是错误选项。",
    ),
    hardTip: t(
      "Areas of adjacent pieces add, so the given areas can be used as they are. Find the area of the new piece and add it to the others. Pieces of area $18$ and $24$, plus a new piece of width $2$ and the same height $6$, make $18 + 24 + 12 = 54$. Do not work back to the widths unnecessarily.",
      "相邻部分的面积可以相加，所以给定的面积可以直接用。求出新部分的面积，再加上其他部分。面积 $18$ 和 $24$，加上宽 $2$、同样高 $6$ 的新部分，共 $18 + 24 + 12 = 54$。不必多此一举地去倒推宽度。",
    ),
  },
  "act-exam-using-a-given-perimeter": {
    intro: t(
      "A rectangle's perimeter is twice its length plus twice its width. With perimeter $40$ and width $7$, the length is $40 \\div 2 - 7 = 13$.\n\nCheck: $2(13 + 7) = 40$.\n\nIn this lesson we use a given perimeter to find a missing side, and then the area.",
      "长方形的周长是长的两倍加宽的两倍。周长 $40$、宽 $7$，长是 $40 \\div 2 - 7 = 13$。\n\n检验：$2(13 + 7) = 40$。\n\n本课我们由给定的周长求缺少的边，再求面积。",
    ),
    watch: t(
      "Half the perimeter is one length plus one width; $40 - 7 = 33$ still includes the other three sides.",
      "周长的一半是一条长加一条宽；$40 - 7 = 33$ 仍包含另外三条边。",
    ),
    hardWatch: t(
      "If the length is $3$ times the width and the perimeter is $48$, then $2(3w + w) = 8w = 48$, so $w = 6$, the length is $18$ and the area is $108$.",
      "若长是宽的 $3$ 倍、周长是 $48$，则 $2(3w + w) = 8w = 48$，所以 $w = 6$，长为 $18$，面积为 $108$。",
    ),
    tip: t(
      "Halve the perimeter to get length plus width, then subtract the known dimension. A perimeter of $30$ and a width of $6$ give $\\ell + 6 = 15$, so $\\ell = 9$. Subtracting the width from the perimeter directly ignores the second pair of sides, which is the usual error.",
      "把周长减半，得到长加宽，再减去已知的尺寸。周长 $30$、宽 $6$：$\\ell + 6 = 15$，所以 $\\ell = 9$。直接从周长中减去宽，就忽略了另一组边，这是常见错误。",
    ),
    hardTip: t(
      "If the length is a multiple of the width, write the perimeter in one variable, solve, and then multiply the two dimensions for the area. With length $3w$ and perimeter $48$: $8w = 48$, so $w = 6$ and the sides are $6$ and $18$, for an area of $108$. Stopping at the width leaves it unfinished.",
      "长是宽的倍数时，用一个变量写出周长，求解，再把两个尺寸相乘得面积。长为 $3w$、周长为 $48$：$8w = 48$，所以 $w = 6$，两边是 $6$ 和 $18$，面积是 $108$。停在宽上就没做完。",
    ),
  },
  "act-exam-finding-areas-of-quadrilaterals": {
    intro: t(
      "A parallelogram has area base times height, where the height is perpendicular to the base. With base $9$ and height $4$, the area is $36$.\n\nCheck: cut off a right triangle from one end and move it to the other: the parallelogram becomes a $9$ by $4$ rectangle.\n\nIn this lesson we find areas of parallelograms and trapezoids.",
      "平行四边形的面积是底乘高，高与底垂直。底 $9$、高 $4$，面积是 $36$。\n\n检验：从一端切下一个直角三角形移到另一端，平行四边形变成 $9$ 乘 $4$ 的长方形。\n\n本课我们求平行四边形和梯形的面积。",
    ),
    watch: t(
      "Use the perpendicular height, not a slanted side, and do not halve: halving is for triangles.",
      "要用垂直的高，不是斜边，也不要减半：减半是三角形的公式。",
    ),
    hardWatch: t(
      "A trapezoid's area is the average of the bases times the height: bases $5$ and $11$ with height $6$ give $\\frac{5 + 11}{2} \\cdot 6 = 48$.",
      "梯形的面积是两底的平均数乘高：两底 $5$ 和 $11$、高 $6$，得 $\\frac{5 + 11}{2} \\cdot 6 = 48$。",
    ),
    tip: t(
      "A parallelogram's area is base times height, where the height is perpendicular to the base. For base $9$ and height $4$: $A = 36$. There is no half here, unlike a triangle. A slanted side given in a figure must not be used as the height.",
      "平行四边形的面积是底乘高，高与底垂直。底 $9$、高 $4$ 时：$A = 36$。这里不像三角形那样取一半。图中给出的斜边不能当作高。",
    ),
    hardTip: t(
      "A trapezoid's area averages the two parallel bases, then multiplies by the height: $A = \\frac{1}{2}(b_1 + b_2)h$. For bases $5$ and $11$ and height $4$: $A = 32$. Forgetting the half doubles the result, and using only one base gives the area of a parallelogram instead.",
      "梯形面积是两条平行底的平均数乘高：$A = \\frac{1}{2}(b_1 + b_2)h$。底为 $5$ 和 $11$、高为 $4$ 时：$A = 32$。忘了一半，结果就翻倍；只用一条底得到的是平行四边形的面积。",
    ),
  },
  "act-exam-finding-areas-of-triangles": {
    intro: t(
      "A triangle is half of a parallelogram with the same base and height, so its area is $\\frac{1}{2}bh$. With base $10$ and height $7$: $\\frac{1}{2} \\cdot 10 \\cdot 7 = 35$.\n\nCheck: two copies make a parallelogram of area $70$.\n\nIn this lesson we find areas of triangles and see how the area changes when the base or height changes.",
      "三角形是同底同高平行四边形的一半，所以面积是 $\\frac{1}{2}bh$。底 $10$、高 $7$：$\\frac{1}{2} \\cdot 10 \\cdot 7 = 35$。\n\n检验：两个这样的三角形拼成面积 $70$ 的平行四边形。\n\n本课我们求三角形的面积，并看底或高变化时面积怎样变化。",
    ),
    watch: t(
      "Remember the $\\frac{1}{2}$: $10 \\cdot 7 = 70$ is the parallelogram, not the triangle.",
      "别忘了 $\\frac{1}{2}$：$10 \\cdot 7 = 70$ 是平行四边形的面积，不是三角形的。",
    ),
    hardWatch: t(
      "Area is proportional to the height when the base stays fixed: tripling the height of a triangle of area $35$ gives $105$. Only if both base and height triple does the area grow nine times.",
      "底不变时面积与高成正比：把面积 $35$ 的三角形的高变为三倍，面积是 $105$。只有底和高都变为三倍，面积才变为九倍。",
    ),
    tip: t(
      "Take half of the product of base and height: $A = \\frac{1}{2}bh$. For base $6$ and height $7$: $A = 21$. The answer without the half is the area of the rectangle that surrounds the triangle, and so it is the favourite wrong option.",
      "取底与高乘积的一半：$A = \\frac{1}{2}bh$。底 $6$、高 $7$ 时：$A = 21$。不取一半的答案是外围矩形的面积，所以它是最常见的错误选项。",
    ),
    hardTip: t(
      "With the base fixed, area is directly proportional to height, so multiply the area by the height's factor without finding the height. An area of $12$ with height tripled becomes $36$. Squaring the factor applies only if both base and height scale, so read which dimension changes.",
      "底不变时，面积与高成正比，所以把面积乘高的倍数即可，不必求出高。面积 $12$、高变为三倍，面积就是 $36$。只有底和高都放大时才把倍数平方，所以要看清哪个尺寸变了。",
    ),
  },
  "act-exam-finding-shaded-areas-with-circles": {
    intro: t(
      "A circle of radius $5$ inscribed in a square touches all four sides, so the square has side $10$. The region inside the square and outside the circle has area $100 - 25\\pi$.\n\nCheck: $25\\pi \\approx 78.5$, less than $100$, so the area is positive.\n\nIn this lesson we find shaded areas by subtracting the area of one shape from another.",
      "半径 $5$ 的圆内切于正方形，与四条边都相切，所以正方形边长是 $10$。正方形内、圆外的区域面积是 $100 - 25\\pi$。\n\n检验：$25\\pi \\approx 78.5$，小于 $100$，所以面积为正。\n\n本课我们用一个图形的面积减去另一个图形的面积，求阴影部分的面积。",
    ),
    watch: t(
      "The square's side is the circle's diameter, $10$, not the radius $5$: using $5^2 = 25$ for the square leaves a negative area.",
      "正方形的边长是圆的直径 $10$，不是半径 $5$：用 $5^2 = 25$ 作正方形面积会得到负数。",
    ),
    hardWatch: t(
      "The ring between circles of radii $3$ and $7$ has area $49\\pi - 9\\pi = 40\\pi$. Subtract the areas, not the radii: $\\pi(7 - 3)^2 = 16\\pi$ is wrong.",
      "半径 $3$ 和 $7$ 的两圆之间的圆环面积是 $49\\pi - 9\\pi = 40\\pi$。要把面积相减，而不是半径：$\\pi(7 - 3)^2 = 16\\pi$ 是错的。",
    ),
    tip: t(
      "The region between a square and its inscribed circle is the square's area minus the circle's. The side equals the diameter, or twice the radius. For radius $5$: the side is $10$, so the shaded area is $100 - 25\\pi$. Squaring the radius for the square gives only a quarter of it.",
      "正方形与其内切圆之间的区域，面积等于正方形面积减圆面积。边长等于直径，即半径的两倍。半径为 $5$ 时：边长为 $10$，阴影面积是 $100 - 25\\pi$。把半径平方作为正方形面积，只得到四分之一。",
    ),
    hardTip: t(
      "A ring's area is the larger circle's area minus the smaller circle's: $\\pi(R^2 - r^2)$. For radii $3$ and $7$: $\\pi(49 - 9) = 40\\pi$. The common trap squares the difference, giving $\\pi(7 - 3)^2 = 16\\pi$, but squares do not subtract in that way.",
      "圆环面积是大圆面积减小圆面积：$\\pi(R^2 - r^2)$。半径为 $3$ 和 $7$ 时：$\\pi(49 - 9) = 40\\pi$。常见陷阱是把差平方，得到 $\\pi(7 - 3)^2 = 16\\pi$，但平方不能这样相减。",
    ),
  },
  "act-exam-comparing-areas-of-figures": {
    intro: t(
      "If one square has side $4$ and another side $12$, the sides are in ratio $3$, and the areas, $16$ and $144$, are in ratio $144 \\div 16 = 9 = 3^2$.\n\nCheck: $3$ rows of $3$ small squares fill the large square.\n\nIn this lesson we compare areas of figures: scaled figures, and figures that share a base and a height.",
      "一个正方形边长 $4$，另一个边长 $12$，边长之比是 $3$，面积 $16$ 和 $144$ 之比是 $144 \\div 16 = 9 = 3^2$。\n\n检验：$3$ 行、每行 $3$ 个小正方形正好铺满大正方形。\n\n本课我们比较图形的面积：放大缩小的图形，以及同底同高的图形。",
    ),
    watch: t(
      "Areas compare as the square of the scale factor; tripling the side does not triple the area.",
      "面积之比是比例因子的平方；边长变为三倍，面积不是变为三倍。",
    ),
    hardWatch: t(
      "A rectangle and a triangle with the same base $6$ and height $4$ have areas $24$ and $12$: the rectangle exceeds the triangle by $12$, exactly one more triangle.",
      "底都是 $6$、高都是 $4$ 的长方形和三角形，面积分别是 $24$ 和 $12$：长方形比三角形多 $12$，正好是一个三角形。",
    ),
    tip: t(
      "For two squares, the area ratio equals the side ratio squared. Sides of $3$ and $9$ have a side ratio of $3$, so the larger area is $9$ times the smaller. Check with $81$ and $9$. Answering with the side ratio itself is the standard mistake on these questions.",
      "两个正方形的面积比等于边长比的平方。边长 $3$ 和 $9$ 的边长比是 $3$，所以大的面积是小的 $9$ 倍。用 $81$ 和 $9$ 验算。直接答边长比是这类题的标准错误。",
    ),
    hardTip: t(
      "A rectangle and a triangle sharing a base and height differ by exactly half of the rectangle, as the triangle's area is half of the product. For base $8$ and height $6$: the areas are $48$ and $24$, so the excess is $24$. Giving the rectangle's whole area answers a different question.",
      "同底等高的矩形和三角形，面积恰好相差矩形的一半，因为三角形的面积是乘积的一半。底 $8$、高 $6$：面积是 $48$ 和 $24$，多出 $24$。给出矩形的全部面积就答了另一个问题。",
    ),
  },
  "act-exam-finding-areas-of-nested-regions": {
    intro: t(
      "A $20$ by $15$ yard containing a $4$ by $4$ shed has $300 - 16 = 284$ square feet outside the shed.\n\nCheck: $284 + 16 = 300$, the whole yard.\n\nIn this lesson we find the area of a region left when one shape sits inside another, including frames and borders.",
      "$20$ 乘 $15$ 的院子里有一个 $4$ 乘 $4$ 的小屋，小屋外的面积是 $300 - 16 = 284$ 平方英尺。\n\n检验：$284 + 16 = 300$，正是整个院子。\n\n本课我们求一个图形位于另一个图形内部时剩下区域的面积，包括画框和边框。",
    ),
    watch: t(
      "Subtract the inner area, not its perimeter: $4 \\cdot 4 = 16$ happens to match here, but a $3$ by $3$ shed has area $9$ and perimeter $12$.",
      "要减去内部图形的面积，不是周长：这里 $4 \\cdot 4 = 16$ 恰好相同，但 $3$ 乘 $3$ 的小屋面积是 $9$，周长是 $12$。",
    ),
    hardWatch: t(
      "A frame $2$ wide around a $10$ by $8$ picture adds $2$ on each side, so the outside is $14$ by $12$, and the frame alone is $168 - 80 = 88$. Adding the width only once, $12$ by $10$, misses half the frame.",
      "宽 $2$ 的画框围在 $10$ 乘 $8$ 的画四周，每边都加 $2$，所以外面是 $14$ 乘 $12$，画框本身是 $168 - 80 = 88$。只加一次宽度，得 $12$ 乘 $10$，就漏掉了一半画框。",
    ),
    tip: t(
      "The area of the region around an inner shape is the outer area minus the inner area. A $12$ by $8$ lot with a $2$ by $2$ shed has $96 - 4 = 92$ square units free. Subtracting lengths before multiplying, as in $10$ by $6$, removes a strip rather than the shed.",
      "内部图形周围的区域，面积等于外部面积减内部面积。$12$ 乘 $8$ 的地块里有 $2$ 乘 $2$ 的小屋，空地有 $96 - 4 = 92$ 平方单位。先减长度再相乘，如 $10$ 乘 $6$，去掉的是一条带子，而不是小屋。",
    ),
    hardTip: t(
      "A uniform frame adds its width on both ends of each dimension, so add twice the width to the length and to the width. A $6$ by $4$ picture with a border of $2$ has outer size $10$ by $8$, so the frame is $80 - 24 = 56$. Adding the width just once is the main trap.",
      "宽度均匀的边框在每个尺寸的两端都增加宽度，所以长和宽都要加两倍的边框宽。$6$ 乘 $4$ 的画、边框宽 $2$，外框是 $10$ 乘 $8$，边框面积是 $80 - 24 = 56$。只加一次宽度是主要陷阱。",
    ),
  },
  "act-exam-finding-a-length-from-area": {
    intro: t(
      "A square's area is its side squared, so its side is the square root of the area. A square of area $81$ has side $\\sqrt{81} = 9$.\n\nCheck: $9 \\cdot 9 = 81$.\n\nIn this lesson we work backward from an area to a length, for squares and triangles.",
      "正方形的面积是边长的平方，所以边长是面积的平方根。面积 $81$ 的正方形边长为 $\\sqrt{81} = 9$。\n\n检验：$9 \\cdot 9 = 81$。\n\n本课我们由面积倒推长度，包括正方形和三角形。",
    ),
    watch: t(
      "Take the square root; halving the area, $40.5$, or dividing by $4$, which gives a quarter of the area, does not give the side.",
      "要开平方；把面积减半得 $40.5$，或除以 $4$ 得面积的四分之一，都不是边长。",
    ),
    hardWatch: t(
      "For a triangle of area $30$ and base $12$: $\\frac{1}{2} \\cdot 12 \\cdot h = 30$, so $6h = 30$ and $h = 5$. Keep the $\\frac{1}{2}$ when solving.",
      "面积 $30$、底 $12$ 的三角形：$\\frac{1}{2} \\cdot 12 \\cdot h = 30$，所以 $6h = 30$，$h = 5$。解方程时要保留 $\\frac{1}{2}$。",
    ),
    tip: t(
      "A square's area is its side squared, so reverse it with a square root. An area of $81$ means a side of $9$. Dividing by $2$ or by $4$ confuses the square root with other operations. Check your answer by squaring: the result should return the original area.",
      "正方形的面积是边长的平方，所以用开平方来还原。面积 $81$ 意味着边长 $9$。除以 $2$ 或 $4$ 是把开平方和其他运算弄混了。用平方来验算：结果应回到原来的面积。",
    ),
    hardTip: t(
      "A triangle's height comes from undoing $A = \\frac{1}{2}bh$: double the area, then divide by the base. An area of $30$ and base $12$ give $h = 5$. Dividing the area by the base alone gives half of this, so remember the half in the formula.",
      "三角形的高要由 $A = \\frac{1}{2}bh$ 还原：把面积加倍，再除以底。面积 $30$、底 $12$，得 $h = 5$。只用面积除以底，结果只有一半，所以别忘了公式中的那个一半。",
    ),
  },
  "act-exam-finding-the-circumference-of-a-circle": {
    intro: t(
      "The circumference is $\\pi$ times the diameter, or $2\\pi$ times the radius. A circle with diameter $14$ has circumference $14\\pi$.\n\nCheck: its radius is $7$, and $2\\pi \\cdot 7 = 14\\pi$.\n\nIn this lesson we find circumferences from a diameter, a radius or an area.",
      "周长是 $\\pi$ 乘直径，或 $2\\pi$ 乘半径。直径 $14$ 的圆周长是 $14\\pi$。\n\n检验：它的半径是 $7$，$2\\pi \\cdot 7 = 14\\pi$。\n\n本课我们由直径、半径或面积求周长。",
    ),
    watch: t(
      "Do not confuse circumference with area: $\\pi r^2 = 49\\pi$ is the area of that circle, not its circumference.",
      "不要把周长和面积弄混：$\\pi r^2 = 49\\pi$ 是这个圆的面积，不是周长。",
    ),
    hardWatch: t(
      "From an area of $36\\pi$, the radius is $6$. A circle with $3$ times that radius has radius $18$ and circumference $36\\pi$: a length grows by the factor itself, not its square.",
      "由面积 $36\\pi$ 得半径 $6$。半径为它 $3$ 倍的圆半径是 $18$，周长 $36\\pi$：长度只乘倍数本身，不乘它的平方。",
    ),
    tip: t(
      "Circumference is $\\pi$ times the diameter, or $2\\pi r$. With a diameter given, multiply by $\\pi$ directly: a diameter of $10$ gives $10\\pi$. Doubling the diameter treats it as a radius, and $\\pi r^2$ gives the area instead, so check which measure you have.",
      "周长等于 $\\pi$ 乘直径，或 $2\\pi r$。已知直径时直接乘 $\\pi$：直径 $10$ 得 $10\\pi$。把直径加倍是把它当成了半径，$\\pi r^2$ 得到的则是面积，所以要看清已知的是哪个量。",
    ),
    hardTip: t(
      "From an area, divide by $\\pi$ and take the root for the radius, scale the radius as stated, then use $2\\pi r$. An area of $49\\pi$ gives radius $7$; tripling makes $21$, so the circumference is $42\\pi$. Scaling the area directly, before finding the radius, breaks the chain.",
      "由面积求周长，先除以 $\\pi$ 再开方得半径，按要求放大半径，再用 $2\\pi r$。面积 $49\\pi$ 得半径 $7$；变为三倍是 $21$，周长是 $42\\pi$。在求半径之前直接放大面积，这个链条就断了。",
    ),
  },
  "act-exam-finding-distance-along-a-circle": {
    intro: t(
      "A wheel rolling without slipping moves one circumference each turn. A wheel of radius $10$ inches making $5$ turns travels $5 \\cdot 20\\pi = 100\\pi$ inches.\n\nCheck: the diameter is $20$, and $5$ turns of $\\pi d$ give $100\\pi$.\n\nIn this lesson we find distances along circles: whole turns and arcs that are a fraction of the circle.",
      "无滑动滚动的轮子每转一圈走一个周长。半径 $10$ 英寸的轮子转 $5$ 圈，走 $5 \\cdot 20\\pi = 100\\pi$ 英寸。\n\n检验：直径是 $20$，$5$ 圈 $\\pi d$ 得 $100\\pi$。\n\n本课我们求沿圆走过的距离：整圈的，以及占圆一部分的弧。",
    ),
    watch: t(
      "One turn is $2\\pi r$, not $\\pi r$ and not the area $\\pi r^2$.",
      "一圈是 $2\\pi r$，不是 $\\pi r$，也不是面积 $\\pi r^2$。",
    ),
    hardWatch: t(
      "An arc with a central angle of $60^\\circ$ is $\\frac{60}{360} = \\frac{1}{6}$ of the circle. On a circle of radius $9$, it is $\\frac{1}{6} \\cdot 18\\pi = 3\\pi$; divide by $360$, not $180$.",
      "圆心角 $60^\\circ$ 的弧占整圆的 $\\frac{60}{360} = \\frac{1}{6}$。在半径 $9$ 的圆上，弧长是 $\\frac{1}{6} \\cdot 18\\pi = 3\\pi$；要除以 $360$，不是 $180$。",
    ),
    tip: t(
      "One full rotation of a rolling wheel moves it forward by one circumference, $2\\pi r$. Multiply by the number of turns. A wheel of radius $5$ rolling $4$ turns travels $4(10\\pi) = 40\\pi$. Using $\\pi r$ alone or the area formula gives the wrong distance.",
      "车轮滚动一整圈，向前移动一个周长 $2\\pi r$。再乘圈数。半径 $5$ 的车轮滚 $4$ 圈，移动 $4(10\\pi) = 40\\pi$。只用 $\\pi r$ 或者用面积公式，距离都不对。",
    ),
    hardTip: t(
      "An arc is the fraction of the circle given by its central angle: $\\frac{\\theta}{360}$ of the circumference. For $120^\\circ$ on a circle of radius $6$: $\\frac{1}{3}(12\\pi) = 4\\pi$. Reduce the fraction first to simplify the arithmetic, and do not use the angle measure itself as the length.",
      "弧是圆的一部分，所占比例由圆心角决定：周长的 $\\frac{\\theta}{360}$。半径 $6$ 的圆上 $120^\\circ$ 的弧：$\\frac{1}{3}(12\\pi) = 4\\pi$。先约分能简化运算，也不要把角度本身当作长度。",
    ),
  },
  "act-exam-comparing-areas-of-circles": {
    intro: t(
      "Circles of radius $3$ and $12$ have areas $9\\pi$ and $144\\pi$. The radius grows by a factor of $4$, and the area by $4^2 = 16$.\n\nCheck: $144\\pi \\div 9\\pi = 16$.\n\nIn this lesson we compare areas of circles through their radii and circumferences.",
      "半径 $3$ 和 $12$ 的圆面积是 $9\\pi$ 和 $144\\pi$。半径扩大为 $4$ 倍，面积扩大为 $4^2 = 16$ 倍。\n\n检验：$144\\pi \\div 9\\pi = 16$。\n\n本课我们通过半径和周长比较圆的面积。",
    ),
    watch: t(
      "The area ratio is the square of the radius ratio, and it does not depend on the size of the circles.",
      "面积之比是半径之比的平方，与圆的大小无关。",
    ),
    hardWatch: t(
      "From circumferences $6\\pi$ and $10\\pi$, the radii are $3$ and $5$, and the areas differ by $25\\pi - 9\\pi = 16\\pi$. Squaring the difference of the radii, $4\\pi$, gives the wrong answer.",
      "由周长 $6\\pi$ 和 $10\\pi$ 得半径 $3$ 和 $5$，面积之差是 $25\\pi - 9\\pi = 16\\pi$。把半径之差平方得 $4\\pi$，是错的。",
    ),
    tip: t(
      "A circle's area depends on the square of its radius, so a radius factor of $k$ makes an area factor of $k^2$. Radii of $3$ and $9$ differ by a factor of $3$, so the areas differ by a factor of $9$. Quoting $3$ uses the radius ratio, which is the expected wrong answer.",
      "圆的面积取决于半径的平方，所以半径倍数为 $k$ 时，面积倍数是 $k^2$。半径 $3$ 和 $9$ 相差 $3$ 倍，面积相差 $9$ 倍。答 $3$ 用的是半径比，这是意料之中的错误答案。",
    ),
    hardTip: t(
      "First convert each circumference to a radius by dividing by $2\\pi$; then subtract the areas. Circumferences of $6\\pi$ and $10\\pi$ give radii $3$ and $5$, so the difference is $25\\pi - 9\\pi = 16\\pi$. Subtracting the radii before squaring gives only $4\\pi$, which is wrong.",
      "先把每个周长除以 $2\\pi$ 化成半径，再把面积相减。周长 $6\\pi$ 和 $10\\pi$ 得半径 $3$ 和 $5$，差是 $25\\pi - 9\\pi = 16\\pi$。在平方之前先减半径，只得到 $4\\pi$，这是错的。",
    ),
  },
  "act-exam-finding-arc-measure": {
    intro: t(
      "An arc has the same measure as its central angle, and the arcs around a circle add to $360^\\circ$. A central angle of $100^\\circ$ cuts a minor arc of $100^\\circ$ and a major arc of $260^\\circ$.\n\nCheck: $100 + 260 = 360$.\n\nIn this lesson we find arc measures from central angles and from the rest of the circle.",
      "弧的度数等于它的圆心角，绕圆一周的弧之和是 $360^\\circ$。$100^\\circ$ 的圆心角所对的劣弧是 $100^\\circ$，优弧是 $260^\\circ$。\n\n检验：$100 + 260 = 360$。\n\n本课我们由圆心角和圆的其余部分求弧的度数。",
    ),
    watch: t(
      "A full circle is $360^\\circ$; subtracting from $180^\\circ$ gives a supplement, not an arc of the circle.",
      "整圆是 $360^\\circ$；用 $180^\\circ$ 去减得到的是补角，不是圆上的弧。",
    ),
    hardWatch: t(
      "Three central angles fill the circle: if two are $110^\\circ$ and $90^\\circ$, the third and its arc are $360^\\circ - 110^\\circ - 90^\\circ = 160^\\circ$. Both given angles come off.",
      "三个圆心角铺满整圆：若两个是 $110^\\circ$ 和 $90^\\circ$，第三个及其所对的弧是 $360^\\circ - 110^\\circ - 90^\\circ = 160^\\circ$。两个已知角都要减去。",
    ),
    tip: t(
      "An arc's measure in degrees equals its central angle, and the whole circle measures $360^\\circ$. The major arc is the longer way around, $360^\\circ$ minus the minor arc. A central angle of $50^\\circ$ has a major arc of $310^\\circ$. Using $180^\\circ$ confuses a circle with a line.",
      "弧的度数等于它的圆心角，整个圆是 $360^\\circ$。优弧是较长的那一段，等于 $360^\\circ$ 减去劣弧。$50^\\circ$ 的圆心角对应的优弧是 $310^\\circ$。用 $180^\\circ$ 是把圆和直线弄混了。",
    ),
    hardTip: t(
      "Central angles that fill a circle add to $360^\\circ$, so subtract the known ones to get the missing angle; its arc has the same measure. With $100^\\circ$ and $60^\\circ$, the third is $200^\\circ$. A central angle can exceed $180^\\circ$, so an answer over that is not necessarily an error.",
      "填满圆的圆心角之和为 $360^\\circ$，所以减去已知的角得到缺的角；它的弧度数相同。$100^\\circ$ 和 $60^\\circ$ 时，第三个是 $200^\\circ$。圆心角可以超过 $180^\\circ$，所以答案超过它不一定是错的。",
    ),
  },
  "act-exam-finding-angles-in-circles": {
    intro: t(
      "An inscribed angle is half the central angle that cuts the same arc. If the central angle is $80^\\circ$, the inscribed angle is $40^\\circ$.\n\nCheck: the arc measures $80^\\circ$, and half of it is $40^\\circ$.\n\nIn this lesson we find inscribed angles, including angles that cut a semicircle.",
      "圆周角等于同弧所对圆心角的一半。圆心角为 $80^\\circ$，圆周角为 $40^\\circ$。\n\n检验：这段弧是 $80^\\circ$，它的一半是 $40^\\circ$。\n\n本课我们求圆周角，包括对着半圆的角。",
    ),
    watch: t(
      "The inscribed angle is half the central angle, not twice it: an inscribed angle of $160^\\circ$ for an $80^\\circ$ arc is the mistake.",
      "圆周角是圆心角的一半，不是两倍：对 $80^\\circ$ 的弧得到 $160^\\circ$ 的圆周角就错了。",
    ),
    hardWatch: t(
      "An inscribed angle that cuts a diameter is $90^\\circ$. In triangle $ABC$ with diameter $AB$ and $m\\angle A = 25^\\circ$, $m\\angle C = 90^\\circ$, so $m\\angle B = 65^\\circ$.",
      "对着直径的圆周角是 $90^\\circ$。三角形 $ABC$ 中 $AB$ 是直径，$m\\angle A = 25^\\circ$，则 $m\\angle C = 90^\\circ$，所以 $m\\angle B = 65^\\circ$。",
    ),
    tip: t(
      "An inscribed angle has its vertex on the circle, and it measures half of the central angle cutting the same arc. A central angle of $80^\\circ$ pairs with an inscribed angle of $40^\\circ$. Doubling instead is the mistake when going in this direction, so note which of the two angles is given.",
      "圆周角的顶点在圆上，它等于同弧所对圆心角的一半。$80^\\circ$ 的圆心角对应 $40^\\circ$ 的圆周角。朝这个方向却做了加倍，就错了，所以要注意给出的是这两个角中的哪一个。",
    ),
    hardTip: t(
      "A triangle inscribed in a circle with one side as a diameter has a right angle opposite that side, at the third vertex. So the other two angles are complementary. With a diameter $PQ$ and $\\angle P = 25^\\circ$, $\\angle Q = 65^\\circ$. Forgetting this leaves too few facts to finish.",
      "内接于圆、一边为直径的三角形，在第三个顶点处有一个直角，与这条边相对。所以另外两个角互余。直径为 $PQ$、$\\angle P = 25^\\circ$ 时，$\\angle Q = 65^\\circ$。忘了这一点，条件就不够了。",
    ),
  },
  "act-exam-problem-solving-with-circle-lengths": {
    intro: t(
      "From an area of $64\\pi$, $r^2 = 64$, so the radius is $8$ and the diameter $16$.\n\nCheck: a diameter of $16$ gives radius $8$ and area $\\pi \\cdot 8^2 = 64\\pi$.\n\nIn this lesson we move between a circle's area, radius and diameter, and use the diameter in figures drawn inside the circle.",
      "由面积 $64\\pi$ 得 $r^2 = 64$，所以半径是 $8$，直径是 $16$。\n\n检验：直径 $16$ 对应半径 $8$，面积 $\\pi \\cdot 8^2 = 64\\pi$。\n\n本课我们在圆的面积、半径和直径之间换算，并利用画在圆内的图形中的直径。",
    ),
    watch: t(
      "Divide by $\\pi$ and take the square root before doubling; $64$ itself is $r^2$, not a length.",
      "先除以 $\\pi$ 再开平方，然后加倍；$64$ 本身是 $r^2$，不是长度。",
    ),
    hardWatch: t(
      "A square inscribed in a circle of radius $5$ has a diagonal equal to the diameter, $10$, so its area is $\\frac{10^2}{2} = 50$. Its side is not the radius, and the square around the circle, with area $100$, is twice as large.",
      "半径 $5$ 的圆的内接正方形对角线等于直径 $10$，所以面积是 $\\frac{10^2}{2} = 50$。它的边长不是半径，而外切正方形的面积 $100$ 是它的两倍。",
    ),
    tip: t(
      "Move from area to radius by dividing by $\\pi$ and taking the root, then double the radius for the diameter. An area of $64\\pi$ means $r = 8$ and $d = 16$. Dividing the area by $2$ does not work. Stopping at the radius is the most common wrong answer.",
      "由面积求半径，先除以 $\\pi$ 再开方，然后把半径加倍得到直径。面积 $64\\pi$ 意味着 $r = 8$，$d = 16$。用面积除以 $2$ 行不通。停在半径上是最常见的错误答案。",
    ),
    hardTip: t(
      "A square inside a circle has the diameter as its diagonal. Since the area of a square is half its diagonal squared, no need to find the side. With radius $3$: the diagonal is $6$, and the area is $\\frac{36}{2} = 18$. Treating the diameter as a side gives twice the correct area.",
      "圆内接正方形的对角线就是直径。正方形的面积是对角线平方的一半，所以不必求边长。半径 $3$ 时：对角线是 $6$，面积是 $\\frac{36}{2} = 18$。把直径当作边长，面积就大了一倍。",
    ),
  },
  "act-exam-finding-the-midpoint-of-a-segment": {
    intro: t(
      "The midpoint averages the coordinates. For $(2, -3)$ and $(8, 5)$: $\\left(\\frac{2 + 8}{2}, \\frac{-3 + 5}{2}\\right) = (5, 1)$.\n\nCheck: from $(2, -3)$ to $(5, 1)$ is $3$ right and $4$ up, and from $(5, 1)$ to $(8, 5)$ is the same.\n\nIn this lesson we find midpoints and use a midpoint to find a missing endpoint.",
      "中点是坐标的平均数。$(2, -3)$ 与 $(8, 5)$：$\\left(\\frac{2 + 8}{2}, \\frac{-3 + 5}{2}\\right) = (5, 1)$。\n\n检验：从 $(2, -3)$ 到 $(5, 1)$ 是向右 $3$、向上 $4$，从 $(5, 1)$ 到 $(8, 5)$ 也一样。\n\n本课我们求中点，并用中点求缺少的端点。",
    ),
    watch: t(
      "Add the coordinates and then divide by $2$; half the difference, $(3, 4)$, is the step to the midpoint, not the midpoint.",
      "坐标相加后再除以 $2$；差的一半 $(3, 4)$ 是到中点的变化量，不是中点。",
    ),
    hardWatch: t(
      "If $(5, 1)$ is the midpoint and $(2, -3)$ one endpoint, take the same step again from the midpoint: $3$ right and $4$ up gives $(8, 5)$.",
      "若 $(5, 1)$ 是中点、$(2, -3)$ 是一个端点，从中点再走同样一步：向右 $3$、向上 $4$，得 $(8, 5)$。",
    ),
    tip: t(
      "The midpoint averages the two $x$-coordinates and, separately, the two $y$-coordinates. For $(1, 2)$ and $(5, -6)$: $(3, -2)$. Keep the signs when adding. Subtracting instead of adding gives half the difference, which belongs to a distance calculation, not to a location.",
      "中点分别取两个 $x$ 坐标的平均数和两个 $y$ 坐标的平均数。$(1, 2)$ 和 $(5, -6)$：$(3, -2)$。相加时保留符号。把加改成减得到的是差的一半，属于距离计算，不是位置。",
    ),
    hardTip: t(
      "The midpoint is halfway, so the other endpoint lies the same step beyond it: other endpoint $= 2M - A$ in each coordinate. With midpoint $(4, 1)$ and endpoint $(2, 5)$: the other is $(6, -3)$. Averaging the given points finds a new midpoint, which is the trap here.",
      "中点在正中间，所以另一端点在中点之外相同的步长处：每个坐标都是另一端点 $= 2M - A$。中点 $(4, 1)$、端点 $(2, 5)$：另一端点是 $(6, -3)$。把给定的两点平均，得到的是一个新的中点，这就是陷阱。",
    ),
  },
  "act-exam-finding-a-point-dividing-a-segment": {
    intro: t(
      "To go $\\frac{1}{4}$ of the way from $A(1, 2)$ to $B(9, 14)$, take $\\frac{1}{4}$ of each change and add it to $A$: the changes are $8$ and $12$, so $P = (1 + 2, 2 + 3) = (3, 5)$.\n\nCheck: from $P$ to $B$ the changes are $6$ and $9$, three times those from $A$ to $P$.\n\nIn this lesson we find points that divide a segment in a given fraction or ratio.",
      "从 $A(1, 2)$ 到 $B(9, 14)$ 走 $\\frac{1}{4}$，取各变化量的 $\\frac{1}{4}$ 加到 $A$ 上：变化量是 $8$ 和 $12$，所以 $P = (1 + 2, 2 + 3) = (3, 5)$。\n\n检验：从 $P$ 到 $B$ 的变化量是 $6$ 和 $9$，是从 $A$ 到 $P$ 的三倍。\n\n本课我们求按给定比例或分数分割线段的点。",
    ),
    watch: t(
      "Add the fraction of the change to the starting point; $(2, 3)$ by itself is only the step from $A$.",
      "要把变化量的那一部分加到起点上；$(2, 3)$ 本身只是从 $A$ 出发的一步。",
    ),
    hardWatch: t(
      "A ratio $AP : PB = 1 : 3$ means $4$ equal parts with $P$ one part from $A$, so $P$ is $\\frac{1}{4}$ of the way, not $\\frac{1}{3}$.",
      "比 $AP : PB = 1 : 3$ 表示分成 $4$ 等份，$P$ 离 $A$ 一份，所以 $P$ 在 $\\frac{1}{4}$ 处，不是 $\\frac{1}{3}$。",
    ),
    tip: t(
      "To go a fraction of the way from $A$ to $B$, take that fraction of each coordinate difference and add it to $A$. A quarter of the way from $(1, 2)$ to $(9, 14)$: the differences are $8$ and $12$, so the point is $(3, 5)$. Start from $A$, not from the origin.",
      "要从 $A$ 走向 $B$ 的几分之几，取每个坐标差的这个分数，再加到 $A$ 上。从 $(1, 2)$ 到 $(9, 14)$ 的四分之一处：差为 $8$ 和 $12$，所以这点是 $(3, 5)$。要从 $A$ 出发，不是从原点。",
    ),
    hardTip: t(
      "A ratio $m : n$ means the fraction of the way is $\\frac{m}{m + n}$, with the denominator being the sum of the terms. For $AP : PB = 2 : 3$ the fraction is $\\frac{2}{5}$. From $A(1, 2)$ to $B(11, 7)$, the $x$-coordinate is $1 + 4 = 5$. Using $\\frac{m}{n}$ as the fraction is the trap.",
      "比 $m : n$ 表示走过的分数是 $\\frac{m}{m + n}$，分母是各项之和。$AP : PB = 2 : 3$ 时，分数是 $\\frac{2}{5}$。从 $A(1, 2)$ 到 $B(11, 7)$，$x$ 坐标是 $1 + 4 = 5$。用 $\\frac{m}{n}$ 作分数就是陷阱。",
    ),
  },
  "act-exam-finding-the-distance-between-points": {
    intro: t(
      "The distance between two points is the hypotenuse of a right triangle whose legs are the changes in $x$ and $y$. From $(1, 2)$ to $(7, 10)$ the changes are $6$ and $8$, so the distance is $\\sqrt{36 + 64} = 10$.\n\nCheck: $6^2 + 8^2 = 100 = 10^2$.\n\nIn this lesson we use the distance formula, and work backward from a distance to a coordinate.",
      "两点之间的距离是以 $x$ 和 $y$ 的变化量为直角边的直角三角形的斜边。从 $(1, 2)$ 到 $(7, 10)$，变化量是 $6$ 和 $8$，所以距离是 $\\sqrt{36 + 64} = 10$。\n\n检验：$6^2 + 8^2 = 100 = 10^2$。\n\n本课我们使用距离公式，并由距离倒推坐标。",
    ),
    watch: t(
      "Square the changes before adding: $6 + 8 = 14$ is the path along the legs, longer than the straight distance.",
      "变化量要先平方再相加：$6 + 8 = 14$ 是沿直角边走的路程，比直线距离长。",
    ),
    hardWatch: t(
      "If $(7, t)$ is $10$ from $(1, 2)$, the horizontal leg is $6$, so the vertical leg is $\\sqrt{100 - 36} = 8$ and $t = 2 + 8 = 10$ or $2 - 8 = -6$; a condition such as $t > 2$ picks one.",
      "若 $(7, t)$ 到 $(1, 2)$ 的距离是 $10$，水平直角边是 $6$，竖直直角边是 $\\sqrt{100 - 36} = 8$，所以 $t = 2 + 8 = 10$ 或 $2 - 8 = -6$；像 $t > 2$ 这样的条件选定其中一个。",
    ),
    tip: t(
      "The distance formula is the Pythagorean theorem on the coordinate differences: $d = \\sqrt{\\Delta x^2 + \\Delta y^2}$. For $(1, 2)$ and $(4, 6)$, the differences are $3$ and $4$, so $d = 5$. Adding the differences, to $7$, gives the path along grid lines, which is too long.",
      "距离公式就是把勾股定理用在坐标差上：$d = \\sqrt{\\Delta x^2 + \\Delta y^2}$。$(1, 2)$ 和 $(4, 6)$ 的差是 $3$ 和 $4$，所以 $d = 5$。把差相加得 $7$，是沿网格线的路径，太长了。",
    ),
    hardTip: t(
      "With a coordinate unknown, find the known difference, get the other from the distance, then apply the stated condition. For $(4, t)$ at distance $5$ from $(1, 2)$, with $t > 2$: the horizontal gap is $3$, so the vertical is $4$, and $t = 6$. The other root, $t = -2$, fails the condition.",
      "有未知坐标时，先求已知的坐标差，再由距离得到另一个差，最后用给定的条件。$(4, t)$ 到 $(1, 2)$ 的距离为 $5$，$t > 2$：水平差是 $3$，竖直差是 $4$，$t = 6$。另一个根 $t = -2$ 不满足条件。",
    ),
  },
  "act-exam-finding-slope-from-two-points": {
    intro: t(
      "Slope is rise over run. Through $(1, 3)$ and $(5, 11)$, the rise is $11 - 3 = 8$ and the run is $5 - 1 = 4$, so the slope is $\\frac{8}{4} = 2$.\n\nCheck: from $(1, 3)$, moving $4$ right at slope $2$ raises $y$ by $8$, to $11$.\n\nIn this lesson we find slopes from two points and a missing coordinate from a slope.",
      "斜率是竖直变化比水平变化。经过 $(1, 3)$ 和 $(5, 11)$，竖直变化 $11 - 3 = 8$，水平变化 $5 - 1 = 4$，所以斜率是 $\\frac{8}{4} = 2$。\n\n检验：从 $(1, 3)$ 向右 $4$，斜率 $2$ 使 $y$ 增加 $8$，到 $11$。\n\n本课我们由两点求斜率，并由斜率求缺少的坐标。",
    ),
    watch: t(
      "Put the change in $y$ on top; run over rise, $\\frac{4}{8}$, is the reciprocal of the slope.",
      "$y$ 的变化放在上面；水平变化比竖直变化 $\\frac{4}{8}$ 是斜率的倒数。",
    ),
    hardWatch: t(
      "Through $(2, 1)$ and $(6, c)$ with slope $3$, the run is $4$, so the rise is $3 \\cdot 4 = 12$ and $c = 1 + 12 = 13$; the rise is the slope times the run, not the slope alone.",
      "经过 $(2, 1)$ 和 $(6, c)$、斜率为 $3$，水平变化是 $4$，竖直变化是 $3 \\cdot 4 = 12$，所以 $c = 1 + 12 = 13$；竖直变化是斜率乘水平变化，不只是斜率。",
    ),
    tip: t(
      "Slope is the change in $y$ over the change in $x$, subtracting in the same order on top and bottom: $m = \\frac{y_2 - y_1}{x_2 - x_1}$. Through $(1, 2)$ and $(3, -4)$: $m = -3$. Inverting the fraction, or mixing the order, gives a wrong size or sign.",
      "斜率是 $y$ 的变化除以 $x$ 的变化，分子分母按相同的顺序相减：$m = \\frac{y_2 - y_1}{x_2 - x_1}$。过 $(1, 2)$ 和 $(3, -4)$：$m = -3$。把分数颠倒，或者顺序混乱，大小或符号就错了。",
    ),
    hardTip: t(
      "If the slope is known and a coordinate is missing, the rise equals slope times run. Then add it to the starting $y$. Through $(1, 2)$ and $(4, c)$ with slope $-2$: $c - 2 = -2(3)$, so $c = -4$. Reporting the rise as the coordinate forgets the starting height.",
      "斜率已知、缺一个坐标时，升高量等于斜率乘水平变化量。再加到起点的 $y$ 上。过 $(1, 2)$ 和 $(4, c)$、斜率 $-2$：$c - 2 = -2(3)$，所以 $c = -4$。把升高量当作坐标，就忘了起点的高度。",
    ),
  },
  "act-exam-finding-slope-from-an-equation": {
    intro: t(
      "In $y = mx + b$, the slope is the coefficient of $x$. The line $y = 4x + 7$ has slope $4$ and $y$-intercept $7$.\n\nCheck: from $x = 0$ to $x = 1$, $y$ goes from $7$ to $11$, a rise of $4$.\n\nIn this lesson we read slopes from equations, first solving for $y$ when the equation is not in slope-intercept form.",
      "在 $y = mx + b$ 中，斜率是 $x$ 的系数。直线 $y = 4x + 7$ 的斜率是 $4$，$y$ 轴截距是 $7$。\n\n检验：$x$ 从 $0$ 到 $1$，$y$ 从 $7$ 到 $11$，上升 $4$。\n\n本课我们从方程中读出斜率，方程不是斜截式时先解出 $y$。",
    ),
    watch: t("The constant term is the intercept, not the slope.", "常数项是截距，不是斜率。"),
    hardWatch: t(
      "For $3x + 4y = 12$, solve for $y$: $4y = -3x + 12$, so $y = -\\frac{3}{4}x + 3$ and the slope is $-\\frac{3}{4}$. Keep the minus sign and divide by the coefficient of $y$.",
      "对 $3x + 4y = 12$ 解出 $y$：$4y = -3x + 12$，所以 $y = -\\frac{3}{4}x + 3$，斜率是 $-\\frac{3}{4}$。要保留负号，并除以 $y$ 的系数。",
    ),
    tip: t(
      "In the form $y = mx + b$, the coefficient of $x$ is the slope and the constant is the $y$-intercept. For $y = -3x + 5$, the slope is $-3$. Keep the sign that is attached to the coefficient. Answering with the constant confuses the two parts of the equation.",
      "在 $y = mx + b$ 中，$x$ 的系数是斜率，常数是 $y$ 轴截距。对 $y = -3x + 5$，斜率是 $-3$。要保留系数的符号。答成常数就把方程的两部分弄混了。",
    ),
    hardTip: t(
      "A line written with $x$ and $y$ on the same side must be solved for $y$ first. From $6x + 3y = 9$: $y = -2x + 3$, so the slope is $-2$. The shortcut is $-\\frac{A}{B}$ for $Ax + By = C$. Reading the coefficient of $x$ directly misses both the sign and the division.",
      "$x$ 和 $y$ 在同一边的方程要先解出 $y$。由 $6x + 3y = 9$：$y = -2x + 3$，所以斜率是 $-2$。对 $Ax + By = C$ 的捷径是 $-\\frac{A}{B}$。直接读 $x$ 的系数，符号和除法都漏掉了。",
    ),
  },
  "act-exam-comparing-and-reading-slopes": {
    intro: t(
      "Steepness is the size of the slope, whatever its sign. Of $y = 2x$, $y = -5x$ and $y = \\frac{1}{3}x$, the steepest is $y = -5x$, since $5$ is the largest size.\n\nCheck: for each step of $1$ in $x$, $y = -5x$ changes by $5$, the others by $2$ and $\\frac{1}{3}$.\n\nIn this lesson we compare slopes and use the slopes of parallel and perpendicular lines.",
      "陡峭程度看斜率的大小，不论正负。$y = 2x$、$y = -5x$、$y = \\frac{1}{3}x$ 中最陡的是 $y = -5x$，因为 $5$ 最大。\n\n检验：$x$ 每增加 $1$，$y = -5x$ 变化 $5$，另两条分别变化 $2$ 和 $\\frac{1}{3}$。\n\n本课我们比较斜率，并使用平行线和垂直线的斜率。",
    ),
    watch: t(
      "A negative slope is not small: $-5$ is steeper than $2$, because steepness ignores the sign.",
      "负斜率并不小：$-5$ 比 $2$ 陡，因为陡峭程度不看符号。",
    ),
    hardWatch: t(
      "A line parallel to $y = 3x + 1$ has slope $3$, and a perpendicular one has slope $-\\frac{1}{3}$, the negative reciprocal; their sum is $3 - \\frac{1}{3} = \\frac{8}{3}$.",
      "与 $y = 3x + 1$ 平行的直线斜率是 $3$，垂直的斜率是负倒数 $-\\frac{1}{3}$；二者之和是 $3 - \\frac{1}{3} = \\frac{8}{3}$。",
    ),
    tip: t(
      "Steepness is about the absolute value of the slope, regardless of direction. So $y = -5x$ is steeper than $y = 2x + 7$, since $5 > 2$. The constant term moves a line without changing its steepness. Picking the greatest signed slope overlooks a steep downhill line, which is the trap.",
      "陡峭程度看斜率的绝对值，与方向无关。所以 $y = -5x$ 比 $y = 2x + 7$ 更陡，因为 $5 > 2$。常数项只移动直线，不改变陡峭程度。只选带符号的最大斜率，会忽略陡峭的下降直线，这就是陷阱。",
    ),
    hardTip: t(
      "Parallel lines have equal slopes, while perpendicular slopes are negative reciprocals, multiplying to $-1$. For $y = 2x + 1$: the parallel slope is $2$, and the perpendicular slope is $-\\frac{1}{2}$. Their sum is $\\frac{3}{2}$. Taking only the negative, or only the reciprocal, gives the wrong perpendicular slope.",
      "平行线斜率相等，垂直线的斜率是负倒数，乘积为 $-1$。对 $y = 2x + 1$：平行线斜率是 $2$，垂直线斜率是 $-\\frac{1}{2}$。两者之和是 $\\frac{3}{2}$。只取负号或只取倒数，垂直线的斜率都不对。",
    ),
  },
  "act-exam-finding-a-point-on-a-line": {
    intro: t(
      "A point lies on a line when its coordinates make the equation true. On $y = 3x - 2$, at $x = 4$, $y = 3 \\cdot 4 - 2 = 10$, so $(4, 10)$ is on the line.\n\nCheck: $10 = 12 - 2$.\n\nIn this lesson we test points against an equation and find a missing coordinate from a point and a slope.",
      "一个点在直线上，当且仅当它的坐标使方程成立。在 $y = 3x - 2$ 上，$x = 4$ 时 $y = 3 \\cdot 4 - 2 = 10$，所以 $(4, 10)$ 在直线上。\n\n检验：$10 = 12 - 2$。\n\n本课我们用方程检验点，并由一个点和斜率求缺少的坐标。",
    ),
    watch: t(
      "Keep $x$ first in the pair: $(10, 4)$ swaps the coordinates and is not on the line.",
      "数对中 $x$ 在前：$(10, 4)$ 把坐标交换了，不在直线上。",
    ),
    hardWatch: t(
      "On the line through $(5, 9)$ with slope $2$, the point at $x = 3$ is $2$ to the left, so $y$ drops by $2 \\cdot 2 = 4$, to $5$. Moving left lowers $y$ when the slope is positive.",
      "在经过 $(5, 9)$、斜率为 $2$ 的直线上，$x = 3$ 处的点在左边 $2$，所以 $y$ 减少 $2 \\cdot 2 = 4$，为 $5$。斜率为正时向左移 $y$ 减小。",
    ),
    tip: t(
      "A point lies on a line exactly when its coordinates satisfy the equation. Test each option: substitute the $x$-value and compare the result with the $y$-value. On $y = 3x + 1$, the point $(2, 7)$ works, because $3(2) + 1 = 7$. Do not swap the coordinates when you substitute.",
      "点在直线上，当且仅当它的坐标满足方程。逐个检验选项：代入 $x$ 值，把结果与 $y$ 值比较。在 $y = 3x + 1$ 上，点 $(2, 7)$ 成立，因为 $3(2) + 1 = 7$。代入时不要把坐标对调。",
    ),
    hardTip: t(
      "From a point and slope, walk along the line: multiply the slope by the change in $x$ and add it to the known $y$. Through $(3, 10)$ with slope $2$, moving right $2$ raises $y$ by $4$, so $(5, 14)$ is on the line. Moving left lowers $y$ when the slope is positive.",
      "由一点和斜率出发，沿直线移动：用斜率乘 $x$ 的变化量，再加到已知的 $y$ 上。过 $(3, 10)$、斜率 $2$，向右移 $2$ 使 $y$ 升高 $4$，所以 $(5, 14)$ 在直线上。斜率为正时，向左移会使 $y$ 降低。",
    ),
  },
  "act-exam-placing-figures-in-the-coordinate-plane": {
    intro: t(
      "A rectangle with sides along the grid has vertices that share coordinates in pairs. Given $(1, 2)$, $(6, 2)$ and $(6, 5)$, the fourth vertex shares $x = 1$ with the first and $y = 5$ with the third: $(1, 5)$.\n\nCheck: the sides from $(1, 5)$ are $5$ across and $3$ down, matching the opposite sides.\n\nIn this lesson we place rectangles in the coordinate plane and find their missing vertices and areas.",
      "边沿网格方向的长方形，顶点的坐标两两相同。已知 $(1, 2)$、$(6, 2)$、$(6, 5)$，第四个顶点的 $x = 1$ 与第一个相同，$y = 5$ 与第三个相同：$(1, 5)$。\n\n检验：从 $(1, 5)$ 出发的两边是水平 $5$、竖直 $3$，与对边相等。\n\n本课我们在坐标平面中放置长方形，求缺少的顶点和面积。",
    ),
    watch: t(
      "Close the rectangle; continuing a side past a vertex, such as $(6, 8)$ or $(11, 5)$, leaves the figure open.",
      "要闭合长方形；把边延长越过顶点，如 $(6, 8)$ 或 $(11, 5)$，图形就闭不上了。",
    ),
    hardWatch: t(
      "The sides come from differences of coordinates: from $(-2, -1)$ to $(3, 4)$ the width is $3 - (-2) = 5$ and the height $4 - (-1) = 5$, for an area of $25$. Do not multiply the coordinates of a vertex.",
      "边长由坐标之差得到：从 $(-2, -1)$ 到 $(3, 4)$，宽是 $3 - (-2) = 5$，高是 $4 - (-1) = 5$，面积 $25$。不要把一个顶点的坐标相乘。",
    ),
    tip: t(
      "A rectangle with horizontal and vertical sides uses just two $x$-values and two $y$-values, each appearing twice. So the missing corner takes whichever value appears only once in each list. From $(1, 2)$, $(6, 2)$ and $(6, 5)$, the fourth vertex is $(1, 5)$. Sketch it to avoid swapping.",
      "边平行于坐标轴的矩形，只用到两个 $x$ 值和两个 $y$ 值，各出现两次。所以缺的顶点取每个列表中只出现一次的值。由 $(1, 2)$、$(6, 2)$、$(6, 5)$，第四个顶点是 $(1, 5)$。画个草图可避免对调。",
    ),
    hardTip: t(
      "Side lengths in the plane come from subtracting coordinates along each side; distance is always positive. Then multiply. For vertices at $x = -1$ and $4$, and $y = 2$ and $5$: the sides are $5$ and $3$, so the area is $15$. Using coordinates directly as lengths fails with negative values.",
      "平面上的边长由沿边的坐标相减得到；距离总是正的。然后相乘。顶点在 $x = -1$ 和 $4$、$y = 2$ 和 $5$ 处：边长为 $5$ 和 $3$，面积是 $15$。直接把坐标当作长度，遇到负数就不行了。",
    ),
  },
  "act-exam-locating-points-in-the-coordinate-plane": {
    intro: t(
      "The quadrants are numbered counterclockwise from the upper right. The point $(-4, 3)$ has a negative $x$ and a positive $y$, so it lies in Quadrant II.\n\nCheck: from the origin it is $4$ to the left and $3$ up, in the upper left of the plane.\n\nIn this lesson we locate points by the signs of their coordinates and track how they move.",
      "象限从右上方开始按逆时针编号。点 $(-4, 3)$ 的 $x$ 为负、$y$ 为正，所以在第二象限。\n\n检验：从原点出发它在左方 $4$、上方 $3$，位于平面的左上部分。\n\n本课我们根据坐标的正负确定点的位置，并跟踪点的移动。",
    ),
    watch: t(
      "The quadrants go counterclockwise, so Quadrant II is upper left and Quadrant IV lower right.",
      "象限按逆时针编号，所以第二象限在左上，第四象限在右下。",
    ),
    hardWatch: t(
      "Left and right change $x$; up and down change $y$. From $(2, -1)$, moving $5$ left and $4$ up gives $(-3, 3)$.",
      "左右移动改变 $x$，上下移动改变 $y$。从 $(2, -1)$ 向左 $5$、向上 $4$，得 $(-3, 3)$。",
    ),
    tip: t(
      "Quadrants are numbered counterclockwise from the upper right: I has $(+, +)$, II has $(-, +)$, III has $(-, -)$ and IV has $(+, -)$. So $(-2, 3)$ lies in Quadrant II. Check each coordinate's sign. Numbering them clockwise is the error that swaps II and IV.",
      "象限从右上方开始按逆时针编号：第一象限 $(+, +)$，第二象限 $(-, +)$，第三象限 $(-, -)$，第四象限 $(+, -)$。所以 $(-2, 3)$ 在第二象限。检查每个坐标的符号。按顺时针编号的错误会把第二、第四象限对调。",
    ),
    hardTip: t(
      "A horizontal move changes only $x$: right adds and left subtracts. A vertical move changes only $y$: up adds and down subtracts. From $(2, -1)$, going $5$ left and $4$ up reaches $(-3, 3)$. Applying a left move to $y$ is the slip, and values may cross zero.",
      "水平移动只改变 $x$：向右加，向左减。竖直移动只改变 $y$：向上加，向下减。从 $(2, -1)$ 向左 $5$、向上 $4$，到达 $(-3, 3)$。把向左的移动用到 $y$ 上是疏漏，数值也可能越过零。",
    ),
  },
  "act-exam-finding-a-dimension-from-volume": {
    intro: t(
      "A box's volume is length times width times height, so a missing height is the volume divided by the base area. A box of volume $120$ with length $6$ and width $4$ has height $120 \\div 24 = 5$.\n\nCheck: $6 \\cdot 4 \\cdot 5 = 120$.\n\nIn this lesson we find a missing dimension of a box or a cylinder from its volume.",
      "长方体体积是长乘宽乘高，所以缺少的高等于体积除以底面积。体积 $120$、长 $6$、宽 $4$ 的盒子高为 $120 \\div 24 = 5$。\n\n检验：$6 \\cdot 4 \\cdot 5 = 120$。\n\n本课我们由体积求长方体或圆柱缺少的尺寸。",
    ),
    watch: t(
      "Divide by the product of the two known dimensions; $24$ is the base area, not the height.",
      "要除以两个已知尺寸的积；$24$ 是底面积，不是高。",
    ),
    hardWatch: t(
      "A cylinder of volume $75\\pi$ and radius $5$: $\\pi \\cdot 5^2 \\cdot h = 75\\pi$, so $25h = 75$ and $h = 3$. Square the radius before dividing.",
      "体积 $75\\pi$、半径 $5$ 的圆柱：$\\pi \\cdot 5^2 \\cdot h = 75\\pi$，所以 $25h = 75$，$h = 3$。相除之前先把半径平方。",
    ),
    tip: t(
      "Since volume is length times width times height, divide the volume by the product of the known dimensions. A volume of $72$ with length $6$ and width $3$ gives a height of $4$. Dividing by just one of the two, or subtracting them, leaves a wrong value.",
      "体积等于长乘宽乘高，所以用体积除以已知尺寸的乘积。体积 $72$、长 $6$、宽 $3$，高是 $4$。只除以其中一个，或者把它们减去，都得到错误的值。",
    ),
    hardTip: t(
      "A cylinder's volume is $\\pi r^2 h$, so divide by $\\pi r^2$ to get the height. With volume $45\\pi$ and radius $3$: $h = \\frac{45\\pi}{9\\pi} = 5$. Remember to square the radius, since dividing by $3\\pi$ gives a value three times too large. The factors of $\\pi$ cancel.",
      "圆柱的体积是 $\\pi r^2 h$，所以除以 $\\pi r^2$ 得到高。体积 $45\\pi$、半径 $3$：$h = \\frac{45\\pi}{9\\pi} = 5$。记得把半径平方，除以 $3\\pi$ 得到的值大了三倍。$\\pi$ 可以约去。",
    ),
  },
  "act-exam-converting-volume-in-context": {
    intro: t(
      "A yard is $3$ feet, so a cubic yard is $3 \\cdot 3 \\cdot 3 = 27$ cubic feet. A box of $6$ by $3$ by $3$ feet holds $54$ cubic feet, which is $54 \\div 27 = 2$ cubic yards.\n\nCheck: in yards the box is $2$ by $1$ by $1$, and $2 \\cdot 1 \\cdot 1 = 2$.\n\nIn this lesson we convert volumes between cubic units and use the result in a cost.",
      "$1$ 码是 $3$ 英尺，所以 $1$ 立方码是 $3 \\cdot 3 \\cdot 3 = 27$ 立方英尺。$6$ 乘 $3$ 乘 $3$ 英尺的盒子有 $54$ 立方英尺，即 $54 \\div 27 = 2$ 立方码。\n\n检验：以码计盒子是 $2$ 乘 $1$ 乘 $1$，而 $2 \\cdot 1 \\cdot 1 = 2$。\n\n本课我们在立方单位之间换算体积，并用结果计算费用。",
    ),
    watch: t(
      "Volume converts by the cube of the length factor, $27$, not by $3$ or by $9$.",
      "体积换算用长度换算系数的立方 $27$，不是 $3$ 或 $9$。",
    ),
    hardWatch: t(
      "Convert before you price: $2$ cubic yards at $4$ dollars per cubic foot is $2 \\cdot 27 \\cdot 4 = 216$ dollars, not $2 \\cdot 4 = 8$.",
      "先换算再计价：$2$ 立方码、每立方英尺 $4$ 美元，费用是 $2 \\cdot 27 \\cdot 4 = 216$ 美元，不是 $2 \\cdot 4 = 8$。",
    ),
    tip: t(
      "A cubic yard is $3 \\cdot 3 \\cdot 3 = 27$ cubic feet, because each dimension converts. So find the volume in cubic feet and divide by $27$. A $6$ by $3$ by $9$ foot space is $162$ cubic feet, or $6$ cubic yards. Dividing by $3$ is the trap; it handles only one dimension.",
      "$1$ 立方码等于 $3 \\cdot 3 \\cdot 3 = 27$ 立方英尺，因为每个方向都要换算。所以先求立方英尺数，再除以 $27$。$6$ 乘 $3$ 乘 $9$ 英尺的空间是 $162$ 立方英尺，即 $6$ 立方码。除以 $3$ 是陷阱，它只换算了一个方向。",
    ),
    hardTip: t(
      "Convert to the unit in the price, then multiply. A trench of $6$ cubic yards contains $6(27) = 162$ cubic feet, so at $5$ dollars a cubic foot it costs $810$ dollars. Going from a larger unit to a smaller one multiplies. Pricing cubic yards directly misses the factor of $27$.",
      "先换算成价格所用的单位，再相乘。$6$ 立方码的沟渠有 $6(27) = 162$ 立方英尺，每立方英尺 $5$ 美元，共 $810$ 美元。从大单位换到小单位要做乘法。直接按立方码计价就漏了因数 $27$。",
    ),
  },
  "act-exam-packing-congruent-solids": {
    intro: t(
      "Cubes of edge $2$ fit $4$, $3$ and $5$ times along the edges of an $8$ by $6$ by $10$ box, so the box holds $4 \\cdot 3 \\cdot 5 = 60$ cubes.\n\nCheck: $480 \\div 2^3 = 480 \\div 8 = 60$, and the cubes fill the box exactly.\n\nIn this lesson we count how many congruent cubes fit in a box, edge by edge.",
      "棱长 $2$ 的立方体沿 $8$ 乘 $6$ 乘 $10$ 的盒子的三条棱分别能放 $4$、$3$、$5$ 个，所以盒子能装 $4 \\cdot 3 \\cdot 5 = 60$ 个。\n\n检验：$480 \\div 2^3 = 480 \\div 8 = 60$，立方体正好填满盒子。\n\n本课我们沿每条棱数出盒子能装多少个全等的立方体。",
    ),
    watch: t(
      "Multiply the counts along the three edges; adding them, $4 + 3 + 5$, counts only one row in each direction.",
      "把三条棱上的个数相乘；相加 $4 + 3 + 5$ 只数了每个方向的一排。",
    ),
    hardWatch: t(
      "When the edges do not divide evenly, round each count down: a $7$ by $5$ by $4$ box holds $3 \\cdot 2 \\cdot 2 = 12$ cubes of edge $2$, although $140 \\div 8 = 17.5$. Leftover space thinner than a cube is wasted.",
      "棱长除不尽时，每个个数都向下取整：$7$ 乘 $5$ 乘 $4$ 的盒子能装 $3 \\cdot 2 \\cdot 2 = 12$ 个棱长 $2$ 的立方体，尽管 $140 \\div 8 = 17.5$。比立方体薄的剩余空间用不上。",
    ),
    tip: t(
      "Divide each box edge by the cube's edge to find how many fit in each direction, and multiply the three counts. Cubes of edge $3$ in a $9$ by $6$ by $12$ box fit $3$, $2$ and $4$ along the edges, so $24$ in all. Forgetting a direction leaves the count too small.",
      "用箱子的每条棱除以小方块的棱，求出每个方向能放几个，再把三个数相乘。棱长 $3$ 的方块放入 $9$ 乘 $6$ 乘 $12$ 的箱子，沿棱分别放 $3$、$2$、$4$ 个，共 $24$ 个。漏掉一个方向，数量就太少了。",
    ),
    hardTip: t(
      "If an edge does not divide exactly, round down in that direction, because a partial cube cannot be packed. Cubes of edge $3$ in a $10$ by $7$ by $12$ box fit $3$, $2$ and $4$, so $24$. Dividing the volumes gives about $31$, which is too high because the extra space is wasted.",
      "如果棱不能整除，该方向要向下取整，因为不能放半个方块。棱长 $3$ 的方块放入 $10$ 乘 $7$ 乘 $12$ 的箱子，放 $3$、$2$、$4$ 个，共 $24$ 个。用体积相除约得 $31$，这太多了，因为多余的空间被浪费了。",
    ),
  },
  "act-exam-identifying-features-of-a-solid": {
    intro: t(
      "A prism with $5$-sided bases has $2$ bases and $5$ side faces, $7$ faces in all; $5$ edges on each base and $5$ joining them, $15$ edges; and $5$ corners on each base, $10$ vertices.\n\nCheck: $V - E + F = 10 - 15 + 7 = 2$.\n\nIn this lesson we count the faces, edges and vertices of prisms and pyramids.",
      "底面是五边形的棱柱有 $2$ 个底面和 $5$ 个侧面，共 $7$ 个面；每个底面 $5$ 条棱，另有 $5$ 条连接，共 $15$ 条棱；每个底面 $5$ 个角，共 $10$ 个顶点。\n\n检验：$V - E + F = 10 - 15 + 7 = 2$。\n\n本课我们数棱柱和棱锥的面、棱和顶点。",
    ),
    watch: t(
      "A prism has two bases: count both as faces and count the corners of both.",
      "棱柱有两个底面：两个都要算作面，两个底面的角都要数。",
    ),
    hardWatch: t(
      "A pyramid with a $5$-sided base has $1 + 5 = 6$ faces, $5 + 5 = 10$ edges and $5 + 1 = 6$ vertices, the apex included; check with $6 - 10 + 6 = 2$.",
      "底面是五边形的棱锥有 $1 + 5 = 6$ 个面，$5 + 5 = 10$ 条棱，$5 + 1 = 6$ 个顶点（含顶点）；用 $6 - 10 + 6 = 2$ 检验。",
    ),
    tip: t(
      "For a prism whose bases have $n$ sides, count parts by the structure: faces are $n + 2$, edges are $3n$ and vertices are $2n$. A pentagonal prism has $7$ faces, $15$ edges and $10$ vertices. Counting only one base's edges is the usual slip, since each base and the joins all contribute.",
      "底面为 $n$ 边形的棱柱，按结构来数：面有 $n + 2$ 个，棱有 $3n$ 条，顶点有 $2n$ 个。五棱柱有 $7$ 个面、$15$ 条棱、$10$ 个顶点。只数一个底面的棱是常见的疏漏，因为两个底面和连接它们的棱都要算。",
    ),
    hardTip: t(
      "A pyramid has one base and meets at one apex. With an $n$-sided base it has $n + 1$ faces (the base and $n$ triangles), $2n$ edges ($n$ around the base and $n$ up to the apex) and $n + 1$ vertices. A square pyramid has $5$ faces, $8$ edges and $5$ vertices. Using the prism counts is the usual error.",
      "棱锥只有一个底面，并汇聚于一个顶点。底面是 $n$ 边形时，它有 $n + 1$ 个面（底面和 $n$ 个三角形）、$2n$ 条棱（底面一圈 $n$ 条，通向顶点 $n$ 条）和 $n + 1$ 个顶点。四棱锥有 $5$ 个面、$8$ 条棱和 $5$ 个顶点。常见错误是套用棱柱的数目。",
    ),
  },
  "act-exam-writing-ellipse-equations": {
    intro: t(
      "An ellipse with center $(2, -1)$ that extends $5$ horizontally and $3$ vertically is $\\frac{(x - 2)^2}{25} + \\frac{(y + 1)^2}{9} = 1$.\n\nCheck: at $(7, -1)$, $\\frac{25}{25} + 0 = 1$, and at $(2, 2)$, $0 + \\frac{9}{9} = 1$.\n\nIn this lesson we write equations of ellipses from their center and extents, or from their vertices.",
      "中心为 $(2, -1)$、水平伸展 $5$、竖直伸展 $3$ 的椭圆是 $\\frac{(x - 2)^2}{25} + \\frac{(y + 1)^2}{9} = 1$。\n\n检验：在 $(7, -1)$ 处 $\\frac{25}{25} + 0 = 1$，在 $(2, 2)$ 处 $0 + \\frac{9}{9} = 1$。\n\n本课我们由中心和伸展量，或由顶点，写出椭圆的方程。",
    ),
    watch: t(
      "The center $(2, -1)$ appears as $(x - 2)$ and $(y + 1)$: the signs inside flip, and the denominators are the squares of the extents.",
      "中心 $(2, -1)$ 写作 $(x - 2)$ 和 $(y + 1)$：括号内的符号相反，分母是伸展量的平方。",
    ),
    hardWatch: t(
      "Vertices at $(-3, -1)$ and $(7, -1)$ give center $(2, -1)$ and a horizontal extent of $5$, half their distance; the denominator is $5^2 = 25$, not $10^2$.",
      "顶点在 $(-3, -1)$ 和 $(7, -1)$，中心是 $(2, -1)$，水平伸展量是它们距离的一半 $5$；分母是 $5^2 = 25$，不是 $10^2$。",
    ),
    tip: t(
      "An ellipse centred at $(h, k)$ is $\\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1$, where $a$ and $b$ are the horizontal and vertical reaches. For centre $(2, -1)$ with reaches $5$ and $3$: $\\frac{(x - 2)^2}{25} + \\frac{(y + 1)^2}{9} = 1$. Square the reaches, and flip the signs of the centre.",
      "圆心在 $(h, k)$ 的椭圆是 $\\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1$，$a$ 和 $b$ 是水平和竖直方向的延伸长度。中心 $(2, -1)$、延伸 $5$ 和 $3$：$\\frac{(x - 2)^2}{25} + \\frac{(y + 1)^2}{9} = 1$。延伸长度要平方，中心的符号要反过来。",
    ),
    hardTip: t(
      "The centre is the midpoint of the vertices. The distance from it to a vertex is $a$, and to a co-vertex is $b$. For vertices $(-4, 1)$ and $(6, 1)$ with co-vertex $(1, 4)$: the centre is $(1, 1)$, $a = 5$ and $b = 3$. Using the whole distance between vertices as $a$ is the trap.",
      "中心是两顶点的中点。它到顶点的距离是 $a$，到短轴端点的距离是 $b$。顶点 $(-4, 1)$ 和 $(6, 1)$、短轴端点 $(1, 4)$：中心 $(1, 1)$，$a = 5$，$b = 3$。把两顶点之间的整段距离当作 $a$ 就是陷阱。",
    ),
  },
  "act-exam-finding-features-of-an-ellipse": {
    intro: t(
      "In $\\frac{(x + 3)^2}{25} + \\frac{(y - 4)^2}{9} = 1$, the values subtracted from $x$ and $y$ are $-3$ and $4$, so the center is $(-3, 4)$.\n\nCheck: at $(-3, 4)$ both squares are $0$, the smallest they can be.\n\nIn this lesson we read the center, axes and foci of an ellipse from its equation.",
      "在 $\\frac{(x + 3)^2}{25} + \\frac{(y - 4)^2}{9} = 1$ 中，从 $x$ 和 $y$ 中减去的值是 $-3$ 和 $4$，所以中心是 $(-3, 4)$。\n\n检验：在 $(-3, 4)$ 处两个平方都是 $0$，取到最小值。\n\n本课我们从方程中读出椭圆的中心、轴和焦点。",
    ),
    watch: t(
      "$(x + 3)$ means $x - (-3)$, so the center has $x = -3$, not $3$.",
      "$(x + 3)$ 表示 $x - (-3)$，所以中心的 $x = -3$，不是 $3$。",
    ),
    hardWatch: t(
      "For extents $5$ and $3$, each focus is $f$ from the center with $f^2 = 25 - 9 = 16$, so $f = 4$ and the foci are $8$ apart. The major axis, $10$, and the minor axis, $6$, are different lengths.",
      "伸展量为 $5$ 和 $3$ 时，每个焦点到中心的距离 $f$ 满足 $f^2 = 25 - 9 = 16$，所以 $f = 4$，两焦点相距 $8$。长轴 $10$ 和短轴 $6$ 是另外的长度。",
    ),
    tip: t(
      "The centre comes from the numbers subtracted in the squares, so reverse the signs in the parentheses. For $\\frac{(x - 3)^2}{25} + \\frac{(y + 2)^2}{9} = 1$, the centre is $(3, -2)$. The denominators give the size, not the position, so they do not belong in this answer.",
      "中心来自平方中减去的数，所以把括号里的符号反过来。对 $\\frac{(x - 3)^2}{25} + \\frac{(y + 2)^2}{9} = 1$，中心是 $(3, -2)$。分母决定大小，不决定位置，所以不属于这个答案。",
    ),
    hardTip: t(
      "For an ellipse, the distance from centre to focus satisfies $c^2 = a^2 - b^2$, the larger denominator minus the smaller. For denominators $25$ and $9$: $c = 4$, so the foci are $8$ apart. Remember to double $c$. Adding the denominators applies to a hyperbola.",
      "椭圆中心到焦点的距离满足 $c^2 = a^2 - b^2$，即较大的分母减较小的分母。分母为 $25$ 和 $9$ 时：$c = 4$，所以两焦点相距 $8$。记得把 $c$ 加倍。把分母相加适用于双曲线。",
    ),
  },
  "act-exam-working-with-hyperbolas": {
    intro: t(
      "The hyperbola $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ has its positive term in $x$, so it opens left and right, with vertices where $y = 0$: $x^2 = 16$, so $(\\pm 4, 0)$.\n\nCheck: $\\frac{16}{16} - 0 = 1$.\n\nIn this lesson we find the vertices and asymptotes of hyperbolas centered at the origin.",
      "双曲线 $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ 的正项是 $x$ 项，所以向左右开口，顶点在 $y = 0$ 处：$x^2 = 16$，所以是 $(\\pm 4, 0)$。\n\n检验：$\\frac{16}{16} - 0 = 1$。\n\n本课我们求中心在原点的双曲线的顶点和渐近线。",
    ),
    watch: t(
      "The vertices lie on the axis of the positive term and use the square root of its denominator, $4$, not $16$.",
      "顶点在正项对应的轴上，取它的分母的平方根 $4$，不是 $16$。",
    ),
    hardWatch: t(
      "For $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$, the asymptotes are $y = \\pm\\frac{3}{4}x$: the root under $y^2$ over the root under $x^2$, not $\\pm\\frac{4}{3}$ and not $\\pm\\frac{9}{16}$.",
      "对 $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$，渐近线是 $y = \\pm\\frac{3}{4}x$：$y^2$ 下分母的平方根比 $x^2$ 下分母的平方根，不是 $\\pm\\frac{4}{3}$，也不是 $\\pm\\frac{9}{16}$。",
    ),
    tip: t(
      "A hyperbola's vertices lie along the axis of the positive term, at a distance of the root of that term's denominator. For $\\frac{y^2}{9} - \\frac{x^2}{16} = 1$, the positive term is in $y$, so the vertices are $(0, \\pm 3)$. Assuming that the larger denominator decides, as in an ellipse, is wrong here.",
      "双曲线的顶点在正项所对应的轴上，距离是这一项分母的平方根。对 $\\frac{y^2}{9} - \\frac{x^2}{16} = 1$，正项含 $y$，所以顶点是 $(0, \\pm 3)$。像椭圆那样以为较大的分母起决定作用，在这里是错的。",
    ),
    hardTip: t(
      "For $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$, the asymptotes are $y = \\pm\\frac{b}{a}x$: the square root of the $y$ denominator over that of the $x$ denominator. For $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$, the slopes are $\\pm\\frac{4}{3}$. Forgetting the roots gives $\\frac{16}{9}$, and inverting gives $\\frac{3}{4}$.",
      "对 $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$，渐近线是 $y = \\pm\\frac{b}{a}x$：$y$ 项分母的平方根除以 $x$ 项分母的平方根。对 $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$，斜率是 $\\pm\\frac{4}{3}$。忘了开方得 $\\frac{16}{9}$，颠倒则得 $\\frac{3}{4}$。",
    ),
  },
  "act-exam-analyzing-intersections-of-conics": {
    intro: t(
      "The circle $x^2 + y^2 = 25$ has radius $5$ and reaches from $y = -5$ to $y = 5$. The line $y = 7$ is above it, so they have no common points.\n\nCheck: substituting gives $x^2 = 25 - 49 = -24$, which has no solution.\n\nIn this lesson we decide how many times a line meets a circle and find where.",
      "圆 $x^2 + y^2 = 25$ 的半径是 $5$，从 $y = -5$ 到 $y = 5$。直线 $y = 7$ 在它上方，所以没有公共点。\n\n检验：代入得 $x^2 = 25 - 49 = -24$，无解。\n\n本课我们判断直线与圆有几个交点，并求出交点。",
    ),
    watch: t(
      "A line meets a circle in $0$, $1$ or $2$ points; it touches once only at exactly the radius's height.",
      "直线与圆有 $0$、$1$ 或 $2$ 个交点；只有恰好在半径的高度处才相切于一点。",
    ),
    hardWatch: t(
      "The circle $x^2 + y^2 = 25$ and the line $y = 3$ meet where $x^2 = 25 - 9 = 16$, at $(\\pm 4, 3)$, which are $8$ apart. The diameter, $10$, is longer, since the line misses the center.",
      "圆 $x^2 + y^2 = 25$ 与直线 $y = 3$ 交于 $x^2 = 25 - 9 = 16$ 处，即 $(\\pm 4, 3)$，相距 $8$。直径 $10$ 更长，因为直线不经过圆心。",
    ),
    tip: t(
      "A circle $x^2 + y^2 = r^2$ reaches only as high as $y = r$. Compare a horizontal line with that height: above means no common point, equal means one and below means two. For $x^2 + y^2 = 25$, the line $y = 7$ misses, while $y = 5$ touches once. Take the root of the right side first.",
      "圆 $x^2 + y^2 = r^2$ 最高只到 $y = r$。把水平线与这个高度比较：高于它没有公共点，相等有一个，低于它有两个。对 $x^2 + y^2 = 25$，直线 $y = 7$ 不相交，而 $y = 5$ 相切一次。先对右边开方。",
    ),
    hardTip: t(
      "Substitute the line's value into the circle to find the $x$-values, which come as a positive and negative pair. The distance between them is twice the positive root. For $x^2 + y^2 = 100$ and $y = 6$: $x^2 = 64$, so $x = \\pm 8$ and the distance is $16$. Giving just the root stops halfway.",
      "把直线的值代入圆，求出 $x$ 值，它们是一正一负的一对。两者之间的距离是正根的两倍。对 $x^2 + y^2 = 100$ 和 $y = 6$：$x^2 = 64$，所以 $x = \\pm 8$，距离是 $16$。只给出这个根就只走了一半。",
    ),
  },
  "act-exam-simplifying-integer-powers": {
    intro: t(
      "To multiply powers of the same base, add the exponents: $a^{3} \\cdot a^{4} = a^{7}$.\n\nCheck: at $a = 2$, $8 \\cdot 16 = 128 = 2^{7}$.\n\nIn this lesson we multiply powers and raise products to a power.",
      "同底数幂相乘，指数相加：$a^{3} \\cdot a^{4} = a^{7}$。\n\n检验：$a = 2$ 时 $8 \\cdot 16 = 128 = 2^{7}$。\n\n本课我们做幂的乘法，以及积的乘方。",
    ),
    watch: t(
      "Add the exponents, do not multiply them: $a^{3} \\cdot a^{4}$ is $a^{7}$, not $a^{12}$.",
      "指数相加，不是相乘：$a^{3} \\cdot a^{4}$ 是 $a^{7}$，不是 $a^{12}$。",
    ),
    hardWatch: t(
      "A power of a product raises every factor: $(3a^{2})^{2} = 9a^{4}$; the coefficient is squared too, and $(a^{2})^{2} = a^{4}$ multiplies the exponents.",
      "积的乘方要给每个因数乘方：$(3a^{2})^{2} = 9a^{4}$；系数也要平方，而 $(a^{2})^{2} = a^{4}$ 是指数相乘。",
    ),
    tip: t(
      "When multiplying powers of the same base, keep the base and add the exponents: $a^3 \\cdot a^4 = a^7$. Multiplying the exponents, as $a^{12}$, is the classic error. Writing each power out as repeated factors shows why adding is right.",
      "同底数幂相乘，底数不变，指数相加：$a^3 \\cdot a^4 = a^7$。把指数相乘得 $a^{12}$ 是典型错误。把每个幂写成重复的因数，就能看出为什么要相加。",
    ),
    hardTip: t(
      "A power of a product applies to every factor, and a power of a power multiplies exponents. So $(3a^4)^2 = 9a^8$. The coefficient is raised too, not merely doubled. Leaving the coefficient alone gives $3a^8$, and adding exponents gives $a^6$; both are wrong options.",
      "积的乘方作用于每个因数，幂的乘方把指数相乘。所以 $(3a^4)^2 = 9a^8$。系数也要乘方，不只是加倍。系数不变得 $3a^8$，指数相加得 $a^6$，都是错误选项。",
    ),
  },
  "act-exam-simplifying-negative-exponents": {
    intro: t(
      "A negative exponent means a reciprocal: $3^{-2} = \\frac{1}{3^{2}} = \\frac{1}{9}$, so $3^{-2} \\cdot 18 = 2$.\n\nCheck: $3^{2} \\cdot 3^{-2} = 3^{0} = 1$, and $9 \\cdot \\frac{1}{9} = 1$.\n\nIn this lesson we evaluate negative powers and simplify quotients of powers.",
      "负指数表示倒数：$3^{-2} = \\frac{1}{3^{2}} = \\frac{1}{9}$，所以 $3^{-2} \\cdot 18 = 2$。\n\n检验：$3^{2} \\cdot 3^{-2} = 3^{0} = 1$，而 $9 \\cdot \\frac{1}{9} = 1$。\n\n本课我们求负指数幂的值，并化简幂的商。",
    ),
    watch: t(
      "A negative exponent does not make the number negative: $3^{-2}$ is $\\frac{1}{9}$, not $-9$ or $-6$.",
      "负指数不会让数变成负数：$3^{-2}$ 是 $\\frac{1}{9}$，不是 $-9$ 或 $-6$。",
    ),
    hardWatch: t(
      "To divide powers, subtract the exponent below from the one above: $\\frac{x^{4}}{x^{9}} = x^{-5} = \\frac{1}{x^{5}}$, not $x^{5}$.",
      "同底数幂相除，用上面的指数减下面的：$\\frac{x^{4}}{x^{9}} = x^{-5} = \\frac{1}{x^{5}}$，不是 $x^{5}$。",
    ),
    tip: t(
      "A negative exponent means a reciprocal, not a negative number: $b^{-1} = \\frac{1}{b}$. So $5^{-1} \\cdot 3 = \\frac{3}{5}$. Treating the base as $-5$ gives a negative answer, which is the most frequent error, since the reciprocal of a positive number stays positive.",
      "负指数表示倒数，不是负数：$b^{-1} = \\frac{1}{b}$。所以 $5^{-1} \\cdot 3 = \\frac{3}{5}$。把底数当作 $-5$ 会得到负的答案，这是最常见的错误，因为正数的倒数仍然是正数。",
    ),
    hardTip: t(
      "When dividing powers, subtract the bottom exponent from the top one. If the result is negative, move the power to the denominator. For $\\frac{x^2}{x^7}$: $x^{-5} = \\frac{1}{x^5}$. Subtracting the other way gives $x^5$, which has the power on the wrong side of the fraction.",
      "同底数幂相除，用上面的指数减下面的指数。结果为负时，把这个幂移到分母。对 $\\frac{x^2}{x^7}$：$x^{-5} = \\frac{1}{x^5}$。反过来减得 $x^5$，这个幂就放错了位置。",
    ),
  },
  "act-exam-applying-scientific-notation": {
    intro: t(
      "Multiply the leading numbers and add the exponents: $(3 \\times 10^{4})(2 \\times 10^{5}) = 6 \\times 10^{9}$.\n\nCheck: $30{,}000 \\times 200{,}000 = 6{,}000{,}000{,}000$, which has $9$ zeros.\n\nIn this lesson we multiply and divide numbers in scientific notation.",
      "前面的数相乘，指数相加：$(3 \\times 10^{4})(2 \\times 10^{5}) = 6 \\times 10^{9}$。\n\n检验：$30{,}000 \\times 200{,}000 = 6{,}000{,}000{,}000$，有 $9$ 个零。\n\n本课我们做科学记数法的乘法和除法。",
    ),
    watch: t(
      "Keep the leading number between $1$ and $10$: $(5 \\times 10^{3})(4 \\times 10^{2}) = 20 \\times 10^{5} = 2 \\times 10^{6}$.",
      "前面的数要在 $1$ 到 $10$ 之间：$(5 \\times 10^{3})(4 \\times 10^{2}) = 20 \\times 10^{5} = 2 \\times 10^{6}$。",
    ),
    hardWatch: t(
      '"How many times" means divide, and dividing subtracts the exponents: $\\frac{8 \\times 10^{9}}{2 \\times 10^{3}} = 4 \\times 10^{6}$.',
      "“是多少倍”要用除法，相除时指数相减：$\\frac{8 \\times 10^{9}}{2 \\times 10^{3}} = 4 \\times 10^{6}$。",
    ),
    tip: t(
      "To multiply numbers in scientific notation, multiply the leading parts and add the powers of ten. So $(3 \\times 10^5)(2 \\times 10^6) = 6 \\times 10^{11}$. Multiplying the exponents gives $10^{30}$, a hugely wrong size. Adjust if the leading part reaches $10$.",
      "科学记数法相乘，把前面的数相乘，$10$ 的指数相加。所以 $(3 \\times 10^5)(2 \\times 10^6) = 6 \\times 10^{11}$。把指数相乘得 $10^{30}$，大得离谱。前面的数达到 $10$ 时要调整。",
    ),
    hardTip: t(
      "How many times one amount is another calls for division: divide the leading parts and subtract the exponents. So $\\frac{8 \\times 10^9}{4 \\times 10^3} = 2 \\times 10^6$. Subtract in the order of the question, top minus bottom. Dividing the exponents gives a very wrong power.",
      "问一个量是另一个量的多少倍，要用除法：前面的数相除，指数相减。所以 $\\frac{8 \\times 10^9}{4 \\times 10^3} = 2 \\times 10^6$。按题目的顺序相减，上减下。把指数相除得到的幂错得很远。",
    ),
  },
  "act-exam-simplifying-rational-exponents": {
    intro: t(
      "The denominator of an exponent is a root: $x^{\\frac{1}{3}} = \\sqrt[3]{x}$, and $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^{2} = 2^{2} = 4$.\n\nCheck: $4^{3} = 64 = 8^{2}$, so $4 = 8^{\\frac{2}{3}}$.\n\nIn this lesson we turn fractional exponents into roots and evaluate them.",
      "指数的分母表示开方：$x^{\\frac{1}{3}} = \\sqrt[3]{x}$，而 $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^{2} = 2^{2} = 4$。\n\n检验：$4^{3} = 64 = 8^{2}$，所以 $4 = 8^{\\frac{2}{3}}$。\n\n本课我们把分数指数化成根式并求值。",
    ),
    watch: t(
      "Split an improper exponent into a whole part and a fraction: $x^{\\frac{7}{3}} = x^{2} \\cdot x^{\\frac{1}{3}} = x^{2}\\sqrt[3]{x}$.",
      "假分数指数拆成整数部分和分数部分：$x^{\\frac{7}{3}} = x^{2} \\cdot x^{\\frac{1}{3}} = x^{2}\\sqrt[3]{x}$。",
    ),
    hardWatch: t(
      "Take the root first to keep numbers small: $27^{\\frac{2}{3}} = 3^{2} = 9$; it is not $27 \\cdot \\frac{2}{3} = 18$.",
      "先开方可以让数小一些：$27^{\\frac{2}{3}} = 3^{2} = 9$；它不是 $27 \\cdot \\frac{2}{3} = 18$。",
    ),
    tip: t(
      "A fractional exponent has a root in its denominator and a power in its numerator: $x^{\\frac{a}{b}} = \\sqrt[b]{x^a}$. So $x^{\\frac{2}{3}} = \\sqrt[3]{x^2}$. Placing the numerator as the root's index reverses them, and that swap is the error to avoid.",
      "分数指数的分母表示开方，分子表示乘方：$x^{\\frac{a}{b}} = \\sqrt[b]{x^a}$。所以 $x^{\\frac{2}{3}} = \\sqrt[3]{x^2}$。把分子当作根指数就颠倒了，这种对调是要避免的错误。",
    ),
    hardTip: t(
      "To evaluate, take the root first, which keeps numbers small, then the power. Thus $25^{\\frac{3}{2}} = (\\sqrt{25})^3 = 5^3 = 125$. Multiplying the base by the fraction is not valid, and it gives a value that is far too small. Write the base as a perfect power if needed.",
      "计算时先开方，数字不会变大，再乘方。因此 $25^{\\frac{3}{2}} = (\\sqrt{25})^3 = 5^3 = 125$。用底数乘这个分数是错的，得到的值小得多。需要时可把底数写成完全幂。",
    ),
  },
  "act-exam-evaluating-powers": {
    intro: t(
      "Evaluate each power before adding: $2^{3} + 3^{2} = 8 + 9 = 17$.\n\nCheck: $2^{3} = 2 \\cdot 2 \\cdot 2$ and $3^{2} = 3 \\cdot 3$.\n\nIn this lesson we evaluate powers of whole numbers and of fractions.",
      "先算每个幂再相加：$2^{3} + 3^{2} = 8 + 9 = 17$。\n\n检验：$2^{3} = 2 \\cdot 2 \\cdot 2$，$3^{2} = 3 \\cdot 3$。\n\n本课我们求整数和分数的幂。",
    ),
    watch: t(
      "A power is repeated multiplication, not multiplication by the exponent: $2^{3} = 8$, not $6$.",
      "幂是重复相乘，不是乘以指数：$2^{3} = 8$，不是 $6$。",
    ),
    hardWatch: t(
      "A power of a fraction raises the top and the bottom: $\\left(\\frac{2}{5}\\right)^{2} = \\frac{4}{25}$, not $\\frac{4}{5}$.",
      "分数的乘方，分子分母都要乘方：$\\left(\\frac{2}{5}\\right)^{2} = \\frac{4}{25}$，不是 $\\frac{4}{5}$。",
    ),
    tip: t(
      "Evaluate each power by itself, then add. So $3^2 + 5^2 = 9 + 25 = 34$. A power means repeated multiplication, so $3^2$ is not $6$. Adding the bases first and then squaring, $(3 + 5)^2$, gives $64$, which is the standard wrong answer.",
      "分别算出每个幂，再相加。所以 $3^2 + 5^2 = 9 + 25 = 34$。幂表示重复相乘，所以 $3^2$ 不是 $6$。先把底数相加再平方，$(3 + 5)^2$ 得 $64$，这是标准的错误答案。",
    ),
    hardTip: t(
      "Reducing a fraction before squaring keeps the numbers small: $\\left(\\frac{6}{15}\\right)^2 = \\left(\\frac{2}{5}\\right)^2 = \\frac{4}{25}$. The square applies to both numerator and denominator. Squaring only the top leaves a value that is too large, and doubling the fraction is not squaring.",
      "平方之前先约分，数字就不会变大：$\\left(\\frac{6}{15}\\right)^2 = \\left(\\frac{2}{5}\\right)^2 = \\frac{4}{25}$。平方同时作用于分子和分母。只把分子平方，值就太大了；把分数加倍也不是平方。",
    ),
  },
  "act-exam-reducing-radical-expressions": {
    intro: t(
      "Take out the largest perfect square factor: $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$.\n\nCheck: $(6\\sqrt{2})^{2} = 36 \\cdot 2 = 72$.\n\nIn this lesson we simplify square roots of numbers and of expressions with variables.",
      "提出最大的完全平方因数：$\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$。\n\n检验：$(6\\sqrt{2})^{2} = 36 \\cdot 2 = 72$。\n\n本课我们化简数的平方根，以及含字母式子的平方根。",
    ),
    watch: t(
      "Use the largest square factor, or the root is not fully simplified: $\\sqrt{72} = 2\\sqrt{18}$ still has $\\sqrt{18} = 3\\sqrt{2}$ inside.",
      "要用最大的平方因数，否则没有化简完：$\\sqrt{72} = 2\\sqrt{18}$ 里的 $\\sqrt{18}$ 还能化成 $3\\sqrt{2}$。",
    ),
    hardWatch: t(
      "For $x > 0$, $\\sqrt{x^{2}} = x$, and the outside coefficient multiplies what comes out: $5\\sqrt{12x^{2}} = 5 \\cdot 2x\\sqrt{3} = 10x\\sqrt{3}$.",
      "当 $x > 0$ 时 $\\sqrt{x^{2}} = x$，外面的系数要乘上开出来的数：$5\\sqrt{12x^{2}} = 5 \\cdot 2x\\sqrt{3} = 10x\\sqrt{3}$。",
    ),
    tip: t(
      "To simplify a square root, split out the largest perfect square factor, and take its root: $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$. Using a smaller square, like $4$, leaves more to simplify. Note that the factor remaining inside must be square free in the final form.",
      "化简平方根时，分离出最大的完全平方因数，再开方：$\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$。用较小的平方数，如 $4$，还要继续化简。注意最后根号内的因数不能再含平方因数。",
    ),
    hardTip: t(
      "With a variable and a coefficient, take the root of the square factors, including $x^2$ when $x > 0$, then multiply by what stands in front. For $3\\sqrt{18x^2}$: $\\sqrt{18x^2} = 3x\\sqrt{2}$, so the whole is $9x\\sqrt{2}$. Forgetting the outside multiplier gives an answer that is too small.",
      "有变量和系数时，对平方因数开方，$x > 0$ 时包括 $x^2$，再乘前面的数。对 $3\\sqrt{18x^2}$：$\\sqrt{18x^2} = 3x\\sqrt{2}$，所以整体是 $9x\\sqrt{2}$。忘了外面的系数，答案就太小了。",
    ),
  },
  "act-exam-rewriting-radical-sums-and-binomials": {
    intro: t(
      "Simplify each root, then add like roots: $\\sqrt{8} + \\sqrt{18} = 2\\sqrt{2} + 3\\sqrt{2} = 5\\sqrt{2}$.\n\nCheck: $(5\\sqrt{2})^{2} = 50$, and $\\sqrt{8} + \\sqrt{18} \\approx 2.83 + 4.24 = 7.07 \\approx \\sqrt{50}$.\n\nIn this lesson we add roots and square binomials that contain a root.",
      "先化简每个根式，再合并同类根式：$\\sqrt{8} + \\sqrt{18} = 2\\sqrt{2} + 3\\sqrt{2} = 5\\sqrt{2}$。\n\n检验：$(5\\sqrt{2})^{2} = 50$，而 $\\sqrt{8} + \\sqrt{18} \\approx 2.83 + 4.24 = 7.07 \\approx \\sqrt{50}$。\n\n本课我们做根式的加法，以及含根式的二项式的平方。",
    ),
    watch: t(
      "Roots do not add under one sign: $\\sqrt{8} + \\sqrt{18}$ is not $\\sqrt{26}$.",
      "根式不能合到一个根号下相加：$\\sqrt{8} + \\sqrt{18}$ 不是 $\\sqrt{26}$。",
    ),
    hardWatch: t(
      "Squaring a binomial gives a middle term: $(3 + \\sqrt{2})^{2} = 9 + 6\\sqrt{2} + 2 = 11 + 6\\sqrt{2}$, not $9 + 2$.",
      "二项式平方有中间项：$(3 + \\sqrt{2})^{2} = 9 + 6\\sqrt{2} + 2 = 11 + 6\\sqrt{2}$，不是 $9 + 2$。",
    ),
    tip: t(
      "Roots combine only when the number inside matches, so simplify each first, then add the coefficients. So $\\sqrt{12} + \\sqrt{27} = 2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}$. Adding the numbers under the root to get $\\sqrt{39}$ is not valid, and it is the option to avoid.",
      "只有根号内的数相同时才能合并，所以先分别化简，再把系数相加。所以 $\\sqrt{12} + \\sqrt{27} = 2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}$。把根号内的数相加得 $\\sqrt{39}$ 是错的，这是要避开的选项。",
    ),
    hardTip: t(
      "Squaring a sum with a root uses $(a + b)^2 = a^2 + 2ab + b^2$, where the square of $\\sqrt{c}$ is $c$. So $(3 + \\sqrt{5})^2 = 9 + 6\\sqrt{5} + 5 = 14 + 6\\sqrt{5}$. Combine the two whole numbers. Dropping the middle term, as $9 + 5$, is the trap.",
      "含根号的和的平方用 $(a + b)^2 = a^2 + 2ab + b^2$，其中 $\\sqrt{c}$ 的平方是 $c$。所以 $(3 + \\sqrt{5})^2 = 9 + 6\\sqrt{5} + 5 = 14 + 6\\sqrt{5}$。两个整数要合并。漏掉中间项，只写 $9 + 5$，就是陷阱。",
    ),
  },
  "act-exam-estimating-roots": {
    intro: t(
      "Find the perfect squares on each side: $25 < 30 < 36$, so $5 < \\sqrt{30} < 6$.\n\nCheck: $5.5^{2} = 30.25$, close to $30$ and between $25$ and $36$.\n\nIn this lesson we place square and cube roots between consecutive integers.",
      "找出两侧的完全平方数：$25 < 30 < 36$，所以 $5 < \\sqrt{30} < 6$。\n\n检验：$5.5^{2} = 30.25$，接近 $30$，在 $25$ 与 $36$ 之间。\n\n本课我们判断平方根和立方根在哪两个相邻整数之间。",
    ),
    watch: t(
      "Compare with squares, not with halves: $\\sqrt{30}$ is about $5.5$, not $15$.",
      "要与平方数比较，而不是取一半：$\\sqrt{30}$ 约是 $5.5$，不是 $15$。",
    ),
    hardWatch: t(
      "For a cube root, compare with cubes: $125 < 200 < 216$, so $5 < \\sqrt[3]{200} < 6$.",
      "立方根要与立方数比较：$125 < 200 < 216$，所以 $5 < \\sqrt[3]{200} < 6$。",
    ),
    tip: t(
      "To bracket a square root, recall consecutive perfect squares and find the pair around the number. Since $16 < 20 < 25$, the value $\\sqrt{20}$ lies between $4$ and $5$. Keep a list of squares in mind through $15^2$, as these estimates come up without a calculator.",
      "要夹逼平方根，想想连续的完全平方数，找出这个数两侧的一对。因为 $16 < 20 < 25$，所以 $\\sqrt{20}$ 在 $4$ 和 $5$ 之间。要记住到 $15^2$ 的平方数，这类估算不用计算器也常会遇到。",
    ),
    hardTip: t(
      "A cube root is bracketed the same way, but with cubes. Since $4^3 = 64$ and $5^3 = 125$, the value $\\sqrt[3]{100}$ lies between $4$ and $5$. Using squares here, which leads to $\\sqrt{100} = 10$, ignores the index on the root. Cubes grow fast, so try small numbers first.",
      "立方根也用同样的方法夹逼，只是换成立方数。因为 $4^3 = 64$，$5^3 = 125$，所以 $\\sqrt[3]{100}$ 在 $4$ 和 $5$ 之间。这里用平方数得到 $\\sqrt{100} = 10$，就忽略了根指数。立方数增长很快，所以先试小的数。",
    ),
  },
  "act-exam-identifying-characteristics-of-powers": {
    intro: t(
      "For $x < 0$, an even power is positive and an odd power is negative: $(-2)^{4} = 16$ and $(-2)^{3} = -8$.\n\nCheck: each pair of negative factors makes a positive product, and an odd count leaves one negative over.\n\nIn this lesson we decide signs of powers and use the rules of exponents to find values.",
      "当 $x < 0$ 时，偶次幂是正的，奇次幂是负的：$(-2)^{4} = 16$，$(-2)^{3} = -8$。\n\n检验：每两个负因数的积为正，奇数个时会剩下一个负因数。\n\n本课我们判断幂的符号，并用幂的运算法则求值。",
    ),
    watch: t(
      "A minus sign in front is not part of the base: $-3x^{2}$ is negative for every $x \\ne 0$, while $3x^{2}$ is positive.",
      "前面的负号不属于底数：对任何 $x \\ne 0$，$-3x^{2}$ 是负的，而 $3x^{2}$ 是正的。",
    ),
    hardWatch: t(
      "Split the power instead of solving for $x$: if $3^{x} = 5$, then $3^{x + 2} = 3^{x} \\cdot 3^{2} = 45$, not $5 + 2$.",
      "拆开幂，不必求出 $x$：若 $3^{x} = 5$，则 $3^{x + 2} = 3^{x} \\cdot 3^{2} = 45$，不是 $5 + 2$。",
    ),
    tip: t(
      "For a negative base, an even power is positive and an odd power is negative; a negative coefficient flips the sign again. If $x < 0$: $3x^4$ is positive, $3x^5$ is negative and $-3x^4$ is negative. Check sign rules on an example like $x = -1$ to eliminate options fast.",
      "底数为负时，偶次幂为正，奇次幂为负；负系数再把符号翻转一次。若 $x < 0$：$3x^4$ 为正，$3x^5$ 为负，$-3x^4$ 为负。用 $x = -1$ 这样的例子检验符号规则，可以快速排除选项。",
    ),
    hardTip: t(
      "An exponent sum separates: $a^{x + k} = a^x \\cdot a^k$. So there's no need to solve for $x$; substitute the known power. If $3^x = 5$: $3^{x + 2} = 5 \\cdot 9 = 45$. Adding $2$ to the known value treats the power like a linear expression, which is the trap.",
      "指数的和可以拆开：$a^{x + k} = a^x \\cdot a^k$。所以不必求 $x$，直接代入已知的幂。若 $3^x = 5$：$3^{x + 2} = 5 \\cdot 9 = 45$。把已知值加 $2$，是把幂当成了线性式，这就是陷阱。",
    ),
  },
  "act-exam-solving-exponential-equations": {
    intro: t(
      "With the same base on both sides, set the exponents equal: $3^{2x + 1} = 3^{9}$ gives $2x + 1 = 9$, so $x = 4$.\n\nCheck: $2(4) + 1 = 9$.\n\nIn this lesson we solve equations with the unknown in an exponent.",
      "两边底数相同时，令指数相等：$3^{2x + 1} = 3^{9}$ 得 $2x + 1 = 9$，所以 $x = 4$。\n\n检验：$2(4) + 1 = 9$。\n\n本课我们解未知数在指数上的方程。",
    ),
    watch: t(
      "Set the exponents equal only when the bases match; then solve the linear equation fully: $2x + 1 = 9$ gives $x = 4$, not $x = 8$.",
      "只有底数相同才能令指数相等；然后把一次方程解完：$2x + 1 = 9$ 得 $x = 4$，不是 $x = 8$。",
    ),
    hardWatch: t(
      "Rewrite the bases first: $9^{x} = 3^{2x}$, so $9^{x} = 3^{10}$ gives $2x = 10$ and $x = 5$.",
      "先统一底数：$9^{x} = 3^{2x}$，所以 $9^{x} = 3^{10}$ 得 $2x = 10$，$x = 5$。",
    ),
    tip: t(
      "If two powers of the same base are equal, their exponents are equal, so drop the base and solve the linear equation. For $3^{4x - 2} = 3^{10}$: $4x - 2 = 10$, so $x = 3$. Do not divide by the base, since it is only the exponents that remain to compare.",
      "同底数的两个幂相等，指数就相等，所以去掉底数解线性方程。对 $3^{4x - 2} = 3^{10}$：$4x - 2 = 10$，所以 $x = 3$。不要除以底数，因为只需比较指数。",
    ),
    hardTip: t(
      "First reduce both sides to one base, combining products by adding exponents. Negative exponents count with their sign. For $9^x = 3^8 \\cdot 3^{-2}$: the left is $3^{2x}$ and the right is $3^6$, so $2x = 6$ and $x = 3$. Not rewriting $9$ as a power of $3$ makes it easy to go wrong.",
      "先把两边化成同一个底数，乘积通过指数相加合并。负指数要带着符号算。对 $9^x = 3^8 \\cdot 3^{-2}$：左边是 $3^{2x}$，右边是 $3^6$，所以 $2x = 6$，$x = 3$。不把 $9$ 改写成 $3$ 的幂就容易出错。",
    ),
  },
  "act-exam-finding-a-greatest-common-factor": {
    intro: t(
      "List the factors or use primes: $24 = 2^{3} \\cdot 3$ and $36 = 2^{2} \\cdot 3^{2}$, so the GCF is $2^{2} \\cdot 3 = 12$.\n\nCheck: $24 \\div 12 = 2$ and $36 \\div 12 = 3$, and $2$ and $3$ share no factor.\n\nIn this lesson we find greatest common factors, also in word problems about equal groups.",
      "列出因数或分解质因数：$24 = 2^{3} \\cdot 3$，$36 = 2^{2} \\cdot 3^{2}$，最大公因数是 $2^{2} \\cdot 3 = 12$。\n\n检验：$24 \\div 12 = 2$，$36 \\div 12 = 3$，$2$ 和 $3$ 没有公因数。\n\n本课我们求最大公因数，包括平均分组的应用题。",
    ),
    watch: t(
      "A common factor is not always the greatest: $6$ divides $24$ and $36$, but $12$ does too.",
      "公因数不一定是最大的：$6$ 能整除 $24$ 和 $36$，但 $12$ 也能。",
    ),
    hardWatch: t(
      "Identical groups with nothing left over call for the GCF, not the LCM: $24$ and $36$ items make at most $12$ kits.",
      "分成相同的组且没有剩余，要用最大公因数而不是最小公倍数：$24$ 件和 $36$ 件最多分成 $12$ 份。",
    ),
    tip: t(
      "Factor both numbers into primes, then multiply the primes they share, each to its smaller power. Since $20 = 2^2 \\cdot 5$ and $70 = 2 \\cdot 5 \\cdot 7$, the greatest common factor is $2 \\cdot 5 = 10$. Stopping at a smaller shared factor, or taking a multiple of the two, gives wrong options.",
      "把两个数分解成质因数，再把共有的质因数相乘，每个取较小的次数。因为 $20 = 2^2 \\cdot 5$，$70 = 2 \\cdot 5 \\cdot 7$，最大公因数是 $2 \\cdot 5 = 10$。停在较小的公因数上，或者取两数的倍数，都是错误选项。",
    ),
    hardTip: t(
      "Splitting items into identical groups with nothing left means the group count divides each amount, so the greatest count is the greatest common factor. With $24$ cards and $36$ stickers, $12$ kits work, each with $2$ cards and $3$ stickers. A least common multiple, by contrast, is too large here.",
      "把物品分成相同的若干组且没有剩余，说明组数能整除每个数量，所以最多的组数就是最大公因数。$24$ 张卡片和 $36$ 张贴纸，可分成 $12$ 份，每份 $2$ 张卡片和 $3$ 张贴纸。相比之下，最小公倍数在这里太大了。",
    ),
  },
  "act-exam-applying-divisibility-conditions": {
    intro: t(
      "A number is divisible by $6$ when it is even and its digit sum is divisible by $3$: $234$ is even and $2 + 3 + 4 = 9$.\n\nCheck: $234 \\div 6 = 39$.\n\nIn this lesson we use the digit tests for $2$, $3$, $5$, $6$ and $9$.",
      "一个数能被 $6$ 整除，要求它是偶数且各位数字之和能被 $3$ 整除：$234$ 是偶数，$2 + 3 + 4 = 9$。\n\n检验：$234 \\div 6 = 39$。\n\n本课我们使用 $2$、$3$、$5$、$6$、$9$ 的整除特征。",
    ),
    watch: t(
      "Divisible by $6$ needs both tests: $243$ has digit sum $9$ but is odd, so it is not divisible by $6$.",
      "被 $6$ 整除两个条件都要满足：$243$ 的数字和是 $9$，但它是奇数，不能被 $6$ 整除。",
    ),
    hardWatch: t(
      "For a missing digit, find the smallest digit that makes the sum work: for $52d$ to be divisible by $3$, $7 + d$ must be a multiple of $3$, so $d = 2$.",
      "求缺失的数字时，找使数字和满足条件的最小数字：要使 $52d$ 能被 $3$ 整除，$7 + d$ 要是 $3$ 的倍数，所以 $d = 2$。",
    ),
    tip: t(
      "A number is divisible by $3$ exactly when the sum of its digits is. For $87$: $8 + 7 = 15$, a multiple of $3$, so $87 = 3(29)$. Rules also exist for others: even for $2$, and ending in $0$ or $5$ for $5$. Looking only at the last digit does not work for $3$.",
      "一个数能被 $3$ 整除，当且仅当它的数字和能被 $3$ 整除。对 $87$：$8 + 7 = 15$，是 $3$ 的倍数，所以 $87 = 3(29)$。其他数也有规则：偶数能被 $2$ 整除，末位是 $0$ 或 $5$ 能被 $5$ 整除。只看末位对 $3$ 不适用。",
    ),
    hardTip: t(
      "For a missing digit, add the known digits and find the smallest digit that brings the total to a multiple of $3$. For the number $41d$: $4 + 1 = 5$, and $d = 1$ makes $6$. Any digit from $0$ to $9$ counts as an option, so start checking at $0$.",
      "数字缺失时，把已知数字相加，找出使总和成为 $3$ 的倍数的最小数字。对 $41d$：$4 + 1 = 5$，$d = 1$ 时为 $6$。$0$ 到 $9$ 的任何数字都可以，所以从 $0$ 开始检查。",
    ),
  },
  "act-exam-finding-a-least-common-multiple": {
    intro: t(
      "Take each prime to its highest power: $8 = 2^{3}$ and $12 = 2^{2} \\cdot 3$, so the LCM is $2^{3} \\cdot 3 = 24$.\n\nCheck: $24 = 8 \\cdot 3 = 12 \\cdot 2$, and no smaller multiple of $12$, which is only $12$, is a multiple of $8$.\n\nIn this lesson we find least common multiples, also for events that repeat.",
      "每个质因数取最高次幂：$8 = 2^{3}$，$12 = 2^{2} \\cdot 3$，最小公倍数是 $2^{3} \\cdot 3 = 24$。\n\n检验：$24 = 8 \\cdot 3 = 12 \\cdot 2$，而比它小的 $12$ 的倍数只有 $12$，不是 $8$ 的倍数。\n\n本课我们求最小公倍数，包括周期重复的事件。",
    ),
    watch: t(
      "The product is a common multiple but not always the least: $8 \\cdot 12 = 96$, while the LCM is $24$.",
      "两数之积是公倍数，但不一定最小：$8 \\cdot 12 = 96$，而最小公倍数是 $24$。",
    ),
    hardWatch: t(
      "Things that repeat every $8$ and every $12$ seconds next happen together after the LCM, $24$ seconds; when one number divides the other, the LCM is the larger one.",
      "每 $8$ 秒和每 $12$ 秒重复一次的事，下次同时发生是在最小公倍数 $24$ 秒后；若一个数整除另一个，最小公倍数就是较大的那个。",
    ),
    tip: t(
      "The least common multiple is the smallest number both divide. List multiples of the larger until the smaller divides, or use product over greatest common factor. For $6$ and $15$: $\\frac{90}{3} = 30$. The full product is a common multiple but not always the least, so it is a tempting wrong choice.",
      "最小公倍数是两个数都能整除的最小的数。列出较大数的倍数，直到较小数能整除，或者用乘积除以最大公因数。$6$ 和 $15$：$\\frac{90}{3} = 30$。两数之积是公倍数，但不一定最小，所以是诱人的错误选项。",
    ),
    hardTip: t(
      "Events that repeat at fixed intervals coincide at common multiples, and the next meeting is the least of these. Buses every $12$ and $18$ minutes next leave together after $36$ minutes. Adding the intervals, or using the common factor, describes nothing useful. Check that both intervals divide the answer.",
      "按固定间隔重复的事件在公倍数处重合，下一次重合就是其中最小的。每 $12$ 分钟和每 $18$ 分钟一班的公交车，$36$ 分钟后再次同时发车。把间隔相加或用公因数都没有意义。检查两个间隔都能整除答案。",
    ),
  },
  "act-exam-using-remainders": {
    intro: t(
      "Find the largest multiple below the number: $47 = 6 \\cdot 7 + 5$, so $47$ divided by $6$ leaves remainder $5$.\n\nCheck: $42 + 5 = 47$, and $5 < 6$.\n\nIn this lesson we find remainders and track how they change.",
      "找出不超过这个数的最大倍数：$47 = 6 \\cdot 7 + 5$，所以 $47$ 除以 $6$ 余 $5$。\n\n检验：$42 + 5 = 47$，且 $5 < 6$。\n\n本课我们求余数，并分析余数的变化。",
    ),
    watch: t(
      "The remainder is what is left, not the quotient: $47 \\div 6$ has quotient $7$ and remainder $5$.",
      "余数是剩下的部分，不是商：$47 \\div 6$ 商 $7$ 余 $5$。",
    ),
    hardWatch: t(
      "Adding a multiple of the divisor keeps the remainder; adding other amounts shifts it: if $n$ leaves $4$ when divided by $6$, then $n + 12$ leaves $4$ and $n + 3$ leaves $1$.",
      "加上除数的倍数，余数不变；加上其他数，余数会移动：若 $n$ 除以 $6$ 余 $4$，则 $n + 12$ 余 $4$，$n + 3$ 余 $1$。",
    ),
    tip: t(
      "Find the largest multiple of the divisor that fits, then subtract. The remainder must be less than the divisor. For $29$ divided by $4$: $29 = 4(7) + 1$, so the remainder is $1$. The quotient $7$, or the digits after a decimal point, are not the remainder.",
      "找出不超过这个数的除数的最大倍数，再相减。余数必须小于除数。$29$ 除以 $4$：$29 = 4(7) + 1$，所以余数是 $1$。商 $7$ 或者小数点后的数字，都不是余数。",
    ),
    hardTip: t(
      "Adding a multiple of the divisor leaves the remainder unchanged, so only the part of the addition not divisible matters. If $n$ leaves $3$ on division by $5$, then $n + 15$ also leaves $3$. But $n + 7$ leaves $0$, since $3 + 7 = 10$. Try a sample number such as $n = 8$ to confirm.",
      "加上除数的倍数不改变余数，所以只有加数中不能被整除的部分才起作用。若 $n$ 除以 $5$ 余 $3$，则 $n + 15$ 也余 $3$。但 $n + 7$ 余 $0$，因为 $3 + 7 = 10$。可以用 $n = 8$ 这样的数来验证。",
    ),
  },
  "act-exam-finding-a-digit-in-a-repeating-decimal": {
    intro: t(
      "The block $0.\\overline{25}$ repeats every $2$ digits, so odd places hold $2$ and even places hold $5$; the $30$th digit is $5$.\n\nCheck: $30 = 2 \\cdot 15$ ends a block, and each block ends in $5$.\n\nIn this lesson we use the length of the repeating block and remainders to find a digit.",
      "循环节 $0.\\overline{25}$ 每 $2$ 位重复，奇数位是 $2$，偶数位是 $5$；第 $30$ 位是 $5$。\n\n检验：$30 = 2 \\cdot 15$ 正好是一个循环节的末尾，每个循环节以 $5$ 结尾。\n\n本课我们用循环节的长度和余数求某一位数字。",
    ),
    watch: t("A remainder of $0$ means the last digit of the block, not the first.", "余数为 $0$ 对应循环节的最后一位，不是第一位。"),
    hardWatch: t(
      "Divide the place by the block length and use the remainder: in $0.\\overline{3176}$, place $50 = 4 \\cdot 12 + 2$ holds the $2$nd digit, $1$.",
      "用位数除以循环节长度，看余数：在 $0.\\overline{3176}$ 中，第 $50 = 4 \\cdot 12 + 2$ 位是循环节第 $2$ 位，即 $1$。",
    ),
    tip: t(
      "The digits repeat in a cycle, so divide the place number by the cycle length and use the remainder. In $0.\\overline{247}$, the $20$th place has remainder $2$, which gives the second digit, $4$. A remainder of $0$ means the last digit of the cycle, so the $30$th place holds $7$.",
      "数字按循环节重复，所以用位数除以循环节长度，再看余数。在 $0.\\overline{247}$ 中，第 $20$ 位余 $2$，对应第二个数字 $4$。余数为 $0$ 表示循环节的最后一个数字，所以第 $30$ 位是 $7$。",
    ),
    hardTip: t(
      "A longer cycle changes only the divisor: count the repeating digits and divide by that number. In $0.\\overline{2935}$, the cycle has length $4$; since $22 = 4(5) + 2$, the $22$nd place is the second digit, $9$. Reading the quotient, or the digit under it, instead of the remainder, is the slip.",
      "循环节更长时，只是除数变了：数出循环的数字个数，再除以它。在 $0.\\overline{2935}$ 中，循环节长度是 $4$；因为 $22 = 4(5) + 2$，第 $22$ 位是第二个数字 $9$。用商或商所对应的数字，而不是余数，就错了。",
    ),
  },
  "act-exam-comparing-repeating-decimals": {
    intro: t(
      "Write the repeating part as a fraction: $0.\\overline{6} = \\frac{2}{3}$, so $2.\\overline{6} = 2 + \\frac{2}{3} = \\frac{8}{3}$.\n\nCheck: $8 \\div 3 = 2.666\\ldots$\n\nIn this lesson we change repeating decimals to fractions and compare them.",
      "把循环部分写成分数：$0.\\overline{6} = \\frac{2}{3}$，所以 $2.\\overline{6} = 2 + \\frac{2}{3} = \\frac{8}{3}$。\n\n检验：$8 \\div 3 = 2.666\\ldots$\n\n本课我们把循环小数化成分数，并比较大小。",
    ),
    watch: t(
      "A one-digit repeat is over $9$, not $10$: $0.\\overline{6} = \\frac{6}{9} = \\frac{2}{3}$, while $\\frac{6}{10} = 0.6$ stops.",
      "一位循环节的分母是 $9$，不是 $10$：$0.\\overline{6} = \\frac{6}{9} = \\frac{2}{3}$，而 $\\frac{6}{10} = 0.6$ 是有限小数。",
    ),
    hardWatch: t(
      "Compare digit by digit after writing a few places: $0.\\overline{45} = 0.4545\\ldots$ is greater than $0.\\overline{4} = 0.4444\\ldots$ and than $0.45$.",
      "多写几位再逐位比较：$0.\\overline{45} = 0.4545\\ldots$ 比 $0.\\overline{4} = 0.4444\\ldots$ 大，也比 $0.45$ 大。",
    ),
    tip: t(
      "A single repeating digit $d$ equals $\\frac{d}{9}$, so split off the whole part and add it. So $2.\\overline{7} = 2 + \\frac{7}{9} = \\frac{25}{9}$. Writing the digit over $10$ describes a terminating decimal, which is a value slightly too small. Convert to one fraction and reduce.",
      "单个循环数字 $d$ 等于 $\\frac{d}{9}$，所以把整数部分分开，再加上去。所以 $2.\\overline{7} = 2 + \\frac{7}{9} = \\frac{25}{9}$。把这个数字写在 $10$ 上表示的是有限小数，值略小。化成一个分数并约分。",
    ),
    hardTip: t(
      "To compare repeating decimals with others, write out enough digits and compare place by place. $0.\\overline{45} = 0.4545\\ldots$ is greater than $0.45$ and than $0.451$, because they already differ at the third or fourth digit. The bar means the digits never stop, so $0.\\overline{45}$ is not the same as $0.45$.",
      "比较循环小数和其他数时，多写几位数字，再逐位比较。$0.\\overline{45} = 0.4545\\ldots$ 大于 $0.45$，也大于 $0.451$，因为它们在第三或第四位就分出了大小。横线表示数字永不停止，所以 $0.\\overline{45}$ 和 $0.45$ 不是同一个数。",
    ),
  },
  "act-exam-using-prime-factorizations": {
    intro: t(
      "Split into primes and collect them: $360 = 2^{3} \\cdot 3^{2} \\cdot 5$.\n\nCheck: $8 \\cdot 9 \\cdot 5 = 360$.\n\nIn this lesson we write prime factorizations and use them to count factors.",
      "分解成质因数并合并：$360 = 2^{3} \\cdot 3^{2} \\cdot 5$。\n\n检验：$8 \\cdot 9 \\cdot 5 = 360$。\n\n本课我们写出质因数分解，并用它数因数的个数。",
    ),
    watch: t(
      "Every factor must be prime: $360 = 8 \\cdot 45$ is a factorization, but $8$ and $45$ are not primes.",
      "每个因数都必须是质数：$360 = 8 \\cdot 45$ 是一种分解，但 $8$ 和 $45$ 不是质数。",
    ),
    hardWatch: t(
      "Add one to each exponent and multiply: $2^{3} \\cdot 3^{2} \\cdot 5$ has $(3 + 1)(2 + 1)(1 + 1) = 24$ factors, since each exponent can run from $0$ up.",
      "每个指数加一再相乘：$2^{3} \\cdot 3^{2} \\cdot 5$ 有 $(3 + 1)(2 + 1)(1 + 1) = 24$ 个因数，因为每个指数都可以从 $0$ 取起。",
    ),
    tip: t(
      "Divide by the smallest primes repeatedly until only $1$ remains, then collect repeated primes as powers. For $360$: dividing by $2$ three times, by $3$ twice and by $5$ once gives $2^3 \\cdot 3^2 \\cdot 5$. Multiply the result back to check it. Non-prime factors like $4$ or $9$ cannot be left in the answer.",
      "反复除以最小的质数，直到只剩 $1$，再把重复的质数写成幂。对 $360$：除以 $2$ 三次，除以 $3$ 两次，除以 $5$ 一次，得 $2^3 \\cdot 3^2 \\cdot 5$。把结果乘回去验算。答案中不能留下 $4$ 或 $9$ 这样的合数因数。",
    ),
    hardTip: t(
      "From a factorization, the number of positive factors is the product of each exponent plus one, because each prime's power can range from $0$ up to its exponent. For $2^2 \\cdot 3^2 \\cdot 7$: $(3)(3)(2) = 18$. Adding the exponents, or skipping the plus one, undercounts the factors.",
      "由质因数分解求正因数的个数，等于每个指数加一后的乘积，因为每个质数的次数可以从 $0$ 取到它的指数。对 $2^2 \\cdot 3^2 \\cdot 7$：$(3)(3)(2) = 18$。把指数相加，或者不加一，都会数少。",
    ),
  },
  "act-exam-identifying-prime-numbers": {
    intro: t(
      "A prime has exactly two factors, $1$ and itself. To test $47$, try the primes up to $\\sqrt{47} < 7$: $2$, $3$ and $5$ do not divide it, so $47$ is prime.\n\nCheck: $7^{2} = 49 > 47$, so no larger test is needed.\n\nIn this lesson we test numbers for primality and count primes in a range.",
      "质数恰有两个因数：$1$ 和它本身。检验 $47$ 时，试不超过 $\\sqrt{47} < 7$ 的质数：$2$、$3$、$5$ 都不整除它，所以 $47$ 是质数。\n\n检验：$7^{2} = 49 > 47$，不必再试更大的数。\n\n本课我们判断一个数是否为质数，并数出一个范围内的质数。",
    ),
    watch: t(
      "Odd does not mean prime: $91 = 7 \\cdot 13$ and $51 = 3 \\cdot 17$.",
      "奇数不一定是质数：$91 = 7 \\cdot 13$，$51 = 3 \\cdot 17$。",
    ),
    hardWatch: t(
      "In a range, cross out evens, multiples of $3$, $5$ and $7$ before testing: from $20$ to $29$ only $23$ and $29$ remain, both prime.",
      "在一个范围内，先划去偶数和 $3$、$5$、$7$ 的倍数：$20$ 到 $29$ 只剩 $23$ 和 $29$，都是质数。",
    ),
    tip: t(
      "A prime has exactly two factors, $1$ and itself. Test each option by $2$, $3$, $5$ and $7$. Odd numbers can look prime without being so: $51 = 3(17)$ and $57 = 3(19)$. Use the digit sum to catch the multiples of $3$, and remember that $1$ itself is not prime.",
      "质数恰好有两个因数：$1$ 和它本身。用 $2$、$3$、$5$、$7$ 检验每个选项。奇数可能看起来像质数但其实不是：$51 = 3(17)$，$57 = 3(19)$。用数字和发现 $3$ 的倍数；另外记住 $1$ 不是质数。",
    ),
    hardTip: t(
      "To count primes in a range, cross out evens and multiples of $3$, $5$ and $7$, testing only primes up to the square root of the number. From $20$ through $30$, only $23$ and $29$ survive, for a count of $2$. Include both endpoints when the range says through, and do not count odd composite numbers.",
      "要数一个范围内的质数，划掉偶数和 $3$、$5$、$7$ 的倍数，只需用不超过平方根的质数检验。从 $20$ 到 $30$，只有 $23$ 和 $29$ 留下，共 $2$ 个。范围包含端点时两端都要算，也不要把奇合数算进去。",
    ),
  },
  "act-exam-determining-parity": {
    intro: t(
      "Odd times odd is odd, and odd plus odd is even. For odd $n$, $3n$ is odd, so $3n + 5$ is even.\n\nCheck: at $n = 1$, $3 + 5 = 8$; at $n = 3$, $9 + 5 = 14$.\n\nIn this lesson we decide whether an expression must be even or odd.",
      "奇数乘奇数是奇数，奇数加奇数是偶数。$n$ 为奇数时，$3n$ 是奇数，所以 $3n + 5$ 是偶数。\n\n检验：$n = 1$ 时 $3 + 5 = 8$；$n = 3$ 时 $9 + 5 = 14$。\n\n本课我们判断一个式子一定是偶数还是奇数。",
    ),
    watch: t(
      "Test the rule, then one value: an even number times anything is even, so $4n$ is even for every integer $n$.",
      "先用法则判断，再代一个数验证：偶数乘任何整数都是偶数，所以对任何整数 $n$，$4n$ 都是偶数。",
    ),
    hardWatch: t(
      "Track each part: with $m$ even and $n$ odd, $n^{4}$ is odd, $5n^{4}$ is odd, and $m + 5n^{4}$ is even plus odd, which is odd.",
      "逐项分析：$m$ 为偶数、$n$ 为奇数时，$n^{4}$ 是奇数，$5n^{4}$ 是奇数，$m + 5n^{4}$ 是偶数加奇数，是奇数。",
    ),
    tip: t(
      "Know the rules: odd plus odd is even, odd plus even is odd, and any product involving an even is even. With $n$ odd, $3n$ is odd, so $3n + 1$ is even and $3n + 2$ is odd. Substitute $n = 1$ to test, though a rule argument shows the answer holds for every odd $n$.",
      "要记住规则：奇数加奇数是偶数，奇数加偶数是奇数，只要有偶数因数，积就是偶数。$n$ 为奇数时，$3n$ 是奇数，所以 $3n + 1$ 是偶数，$3n + 2$ 是奇数。可以代入 $n = 1$ 检验，但用规则推理才能说明答案对每个奇数 $n$ 都成立。",
    ),
    hardTip: t(
      "With an even $m$ and an odd $n$, handle each term by the rules, then combine. A square keeps the parity of its base, so $n^2$ is odd. Thus $m + 3n^2$ is even plus odd, which is odd, while $mn$ and $5m$ are even. Test with $m = 2$ and $n = 1$ to confirm.",
      "$m$ 为偶数、$n$ 为奇数时，按规则逐项处理，再合并。平方不改变底数的奇偶性，所以 $n^2$ 是奇数。因此 $m + 3n^2$ 是偶数加奇数，为奇数，而 $mn$ 和 $5m$ 是偶数。用 $m = 2$，$n = 1$ 验证。",
    ),
  },
  "act-exam-identifying-irrational-numbers": {
    intro: t(
      "The square root of a whole number that is not a perfect square is irrational: $\\sqrt{12}$ is irrational, while $\\sqrt{16} = 4$ is rational.\n\nCheck: $3^{2} = 9 < 12 < 16 = 4^{2}$, so $\\sqrt{12}$ is not a whole number.\n\nIn this lesson we tell rational and irrational numbers apart, also after combining roots.",
      "非完全平方数的整数的平方根是无理数：$\\sqrt{12}$ 是无理数，而 $\\sqrt{16} = 4$ 是有理数。\n\n检验：$3^{2} = 9 < 12 < 16 = 4^{2}$，所以 $\\sqrt{12}$ 不是整数。\n\n本课我们区分有理数和无理数，包括根式运算之后的结果。",
    ),
    watch: t(
      "A fraction of whole numbers is rational, and so is a root that comes out whole, such as $\\sqrt[3]{27} = 3$.",
      "整数之比是有理数，开得尽的根式也是，例如 $\\sqrt[3]{27} = 3$。",
    ),
    hardWatch: t(
      "A product of roots can be rational: $\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$, but $\\sqrt{3} + \\sqrt{12} = 3\\sqrt{3}$ is not.",
      "根式的积可能是有理数：$\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$，但 $\\sqrt{3} + \\sqrt{12} = 3\\sqrt{3}$ 不是。",
    ),
    tip: t(
      "A root is rational when the number inside is a perfect square, or a perfect cube for a cube root. Otherwise it is irrational. So $\\sqrt{16}$ and $\\sqrt[3]{8}$ are whole numbers, $\\frac{3}{4}$ is rational, and $\\sqrt{12}$ is irrational. A fraction is always rational, however unusual it looks.",
      "根号内是完全平方数时，平方根是有理数；立方根则要是完全立方数。否则是无理数。所以 $\\sqrt{16}$ 和 $\\sqrt[3]{8}$ 是整数，$\\frac{3}{4}$ 是有理数，而 $\\sqrt{12}$ 是无理数。分数总是有理数，不管看起来多么特别。",
    ),
    hardTip: t(
      "A product of two irrational roots can be rational when their product under one root is a perfect square. So $\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$. But $\\sqrt{3} + \\sqrt{12} = 3\\sqrt{3}$ stays irrational, as does a rational number added to or multiplying a root. Simplify each option to check.",
      "两个无理根的积，当合并到一个根号下是完全平方数时，可以是有理数。所以 $\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$。但 $\\sqrt{3} + \\sqrt{12} = 3\\sqrt{3}$ 仍是无理数；有理数与根式相加或相乘也一样。化简每个选项来检验。",
    ),
  },
  "act-exam-using-properties-of-consecutive-integers": {
    intro: t(
      "Name the middle integer $n$: three consecutive integers adding to $45$ are $n - 1$, $n$, $n + 1$ with $3n = 45$, so they are $14$, $15$ and $16$.\n\nCheck: $14 + 15 + 16 = 45$.\n\nIn this lesson we find consecutive integers, and consecutive even or odd integers, from their sum.",
      "设中间的整数为 $n$：和为 $45$ 的三个连续整数是 $n - 1$、$n$、$n + 1$，$3n = 45$，所以是 $14$、$15$、$16$。\n\n检验：$14 + 15 + 16 = 45$。\n\n本课我们由和求连续整数，以及连续偶数或奇数。",
    ),
    watch: t(
      "Answer the question asked: the sum divided by the count is the middle number, not the greatest.",
      "回答题目问的数：和除以个数得到的是中间的数，不是最大的数。",
    ),
    hardWatch: t(
      "Consecutive even integers differ by $2$: $x$, $x + 2$, $x + 4$, $x + 6$ add to $4x + 12$, so a sum of $60$ gives $x = 12$.",
      "连续偶数相差 $2$：$x$、$x + 2$、$x + 4$、$x + 6$ 之和是 $4x + 12$，和为 $60$ 时 $x = 12$。",
    ),
    tip: t(
      "Three consecutive integers average to the middle one, so divide the sum by $3$, then read off what is asked. A sum of $45$ gives a middle of $15$ and a greatest of $16$. Answering with the middle is the usual error. You may also use $x + (x + 1) + (x + 2)$.",
      "三个连续整数的平均数就是中间那个，所以用和除以 $3$，再读出所问的数。和为 $45$ 时，中间是 $15$，最大是 $16$。答成中间数是常见错误。也可以用 $x + (x + 1) + (x + 2)$。",
    ),
    hardTip: t(
      "Consecutive even integers step by $2$, so name them $x$, $x + 2$, $x + 4$ and $x + 6$. Their sum is $4x + 12$. If the sum is $52$, then $4x = 40$ and the least is $10$. Stepping by $1$, or naming the middle as an integer, misleads here, since four terms have no middle one.",
      "连续偶数每次增加 $2$，所以设为 $x$、$x + 2$、$x + 4$、$x + 6$。它们的和是 $4x + 12$。和为 $52$ 时，$4x = 40$，最小的是 $10$。每次增加 $1$，或者把中间当作一个整数，在这里都会出错，因为四项没有中间项。",
    ),
  },
  "act-exam-identifying-true-statements-about-integers": {
    intro: t(
      '"Must be true" means true for every allowed case. If $x + y = 15$ with positive integers $x > y$, then $x \\ge 8$, since $x = 7$ would need $y = 8 > x$.\n\nCheck: $x = 8$, $y = 7$ works, and so does $x = 14$, $y = 1$; both have $x \\ge 8$.\n\nIn this lesson we test statements about integers by reasoning and by counterexamples.',
      "“一定成立”指对每种允许的情形都成立。若正整数 $x > y$ 且 $x + y = 15$，则 $x \\ge 8$，因为 $x = 7$ 时 $y = 8 > x$。\n\n检验：$x = 8$、$y = 7$ 成立，$x = 14$、$y = 1$ 也成立，两者都有 $x \\ge 8$。\n\n本课我们用推理和反例检验关于整数的说法。",
    ),
    watch: t(
      "One example that works does not make a statement true; one that fails makes it false.",
      "一个成立的例子不能说明一个说法一定成立；一个不成立的例子就能说明它不成立。",
    ),
    hardWatch: t(
      "Divisible by two numbers means divisible by their LCM, not their product: divisible by $6$ and $10$ means divisible by $30$, but not necessarily by $60$.",
      "能被两个数整除，意味着能被它们的最小公倍数整除，而不是它们的积：能被 $6$ 和 $10$ 整除即能被 $30$ 整除，但不一定能被 $60$ 整除。",
    ),
    tip: t(
      "When two different positive numbers have a fixed sum, the larger exceeds half the sum, and the smaller is below it. So if $x > y$ and $x + y = 41$, then $x > 20$. Statements about exact values may fail, so test each option with a pair like $x = 40$ and $y = 1$.",
      "两个不同的正数和固定时，较大的数超过和的一半，较小的数低于它。所以若 $x > y$，$x + y = 41$，则 $x > 20$。关于确切值的说法可能不成立，所以用 $x = 40$，$y = 1$ 这样的一对来检验每个选项。",
    ),
    hardTip: t(
      "A number divisible by two others is a multiple of their least common multiple, and it must be divisible by that. If $n$ is divisible by $4$ and $6$, it is a multiple of $12$. It need not be $12$ itself, and it need not be divisible by $24$, as $n = 12$ shows. The plain product is too strong.",
      "能被两个数整除的数，是它们最小公倍数的倍数，所以一定能被它整除。若 $n$ 能被 $4$ 和 $6$ 整除，它就是 $12$ 的倍数。它不一定就是 $12$，也不一定能被 $24$ 整除，$n = 12$ 就是例子。两数之积这个条件太强了。",
    ),
  },
  "act-exam-simplifying-expressions-with-the-imaginary-unit": {
    intro: t(
      "The powers of $i$ repeat every $4$: $i, -1, -i, 1$. So $i^{10} = i^{8} \\cdot i^{2} = -1$.\n\nCheck: $10 = 4 \\cdot 2 + 2$, and $i^{2} = -1$.\n\nIn this lesson we reduce powers of $i$ and simplify expressions with them.",
      "$i$ 的幂每 $4$ 个循环一次：$i, -1, -i, 1$。所以 $i^{10} = i^{8} \\cdot i^{2} = -1$。\n\n检验：$10 = 4 \\cdot 2 + 2$，而 $i^{2} = -1$。\n\n本课我们化简 $i$ 的幂及含它的式子。",
    ),
    watch: t(
      "Use the remainder when the exponent is divided by $4$: $i^{7}$ has remainder $3$, so it is $-i$, not $i$ or $-1$.",
      "用指数除以 $4$ 的余数：$i^{7}$ 余 $3$，所以是 $-i$，不是 $i$ 或 $-1$。",
    ),
    hardWatch: t(
      "Replace each power, then combine: $5i^{2} + 3i^{4} = 5(-1) + 3(1) = -2$.",
      "先替换每个幂，再合并：$5i^{2} + 3i^{4} = 5(-1) + 3(1) = -2$。",
    ),
    tip: t(
      "The powers of $i$ cycle through $i$, $-1$, $-i$ and $1$, so only the remainder on division by $4$ matters. For $i^{23}$: the remainder is $3$, so $i^{23} = -i$. A remainder of $0$ gives $1$. Dividing the exponent to get a smaller power, or multiplying it, is not valid.",
      "$i$ 的幂按 $i$、$-1$、$-i$、$1$ 循环，所以只有除以 $4$ 的余数起作用。对 $i^{23}$：余数是 $3$，所以 $i^{23} = -i$。余数为 $0$ 时得 $1$。把指数除一下得到更小的幂，或者把它相乘，都是错的。",
    ),
    hardTip: t(
      "Replace each power of $i$ with its real or imaginary value, then combine like a normal number. With $i^2 = -1$ and $i^4 = 1$: $3i^2 + 5i^4 = -3 + 5 = 2$. Treating them as like terms in a variable, such as adding the coefficients to $8$, ignores what these powers equal.",
      "把 $i$ 的每个幂换成它的实数或虚数值，再像普通数一样合并。由 $i^2 = -1$，$i^4 = 1$：$3i^2 + 5i^4 = -3 + 5 = 2$。把它们当作变量的同类项，把系数加成 $8$，就忽略了这些幂的值。",
    ),
  },
  "act-exam-computing-with-complex-numbers": {
    intro: t(
      "Add real parts and imaginary parts separately: $(2 + 3i) + (4 - 5i) = 6 - 2i$.\n\nCheck: $2 + 4 = 6$ and $3 - 5 = -2$.\n\nIn this lesson we add, subtract and scale complex numbers.",
      "实部与实部相加，虚部与虚部相加：$(2 + 3i) + (4 - 5i) = 6 - 2i$。\n\n检验：$2 + 4 = 6$，$3 - 5 = -2$。\n\n本课我们做复数的加法、减法和数乘。",
    ),
    watch: t("Keep the sign of each imaginary part: $3i + (-5i) = -2i$, not $8i$.", "保留每个虚部的符号：$3i + (-5i) = -2i$，不是 $8i$。"),
    hardWatch: t(
      "Subtracting a complex number changes both signs: $2(2 + 3i) - (4 - 5i) = 4 + 6i - 4 + 5i = 11i$.",
      "减去一个复数，两部分都要变号：$2(2 + 3i) - (4 - 5i) = 4 + 6i - 4 + 5i = 11i$。",
    ),
    tip: t(
      "A complex number has a real part and an imaginary part, and these combine separately, like terms in a polynomial. So $(2 + 5i) + (4 - i) = 6 + 4i$. A real number and an imaginary number do not merge into a single term, so $6 + 4i$ cannot become $10i$.",
      "复数有实部和虚部，它们分别合并，就像多项式中的同类项。所以 $(2 + 5i) + (4 - i) = 6 + 4i$。实数和虚数不能合并成一项，所以 $6 + 4i$ 不能变成 $10i$。",
    ),
    hardTip: t(
      "Distribute any factor first, then subtract the whole second number, which flips both its signs. So $3(1 + 2i) - (4 - i) = 3 + 6i - 4 + i = -1 + 7i$. Subtracting only the real part is the common trap, and it gives the imaginary term the wrong sign.",
      "先分配系数，再减去整个第二个数，它的两个符号都要变。所以 $3(1 + 2i) - (4 - i) = 3 + 6i - 4 + i = -1 + 7i$。只减实部是常见的陷阱，虚部的符号就错了。",
    ),
  },
  "act-exam-multiplying-complex-numbers": {
    intro: t(
      "Multiply like binomials and replace $i^{2}$ by $-1$: $(2 + i)(3 + 4i) = 6 + 8i + 3i + 4i^{2} = 2 + 11i$.\n\nCheck: $6 - 4 = 2$ and $8 + 3 = 11$.\n\nIn this lesson we multiply complex numbers.",
      "像二项式一样相乘，并把 $i^{2}$ 换成 $-1$：$(2 + i)(3 + 4i) = 6 + 8i + 3i + 4i^{2} = 2 + 11i$。\n\n检验：$6 - 4 = 2$，$8 + 3 = 11$。\n\n本课我们做复数的乘法。",
    ),
    watch: t(
      "$i \\cdot i$ is $-1$, a real number: $2i(3 + 4i) = 6i + 8i^{2} = -8 + 6i$.",
      "$i \\cdot i$ 是实数 $-1$：$2i(3 + 4i) = 6i + 8i^{2} = -8 + 6i$。",
    ),
    hardWatch: t(
      "Do not multiply only the real parts and only the imaginary parts: $(2 + i)(3 + 4i)$ is not $6 + 4i$; the cross terms $8i$ and $3i$ count.",
      "不能只把实部相乘、虚部相乘：$(2 + i)(3 + 4i)$ 不是 $6 + 4i$；交叉项 $8i$ 和 $3i$ 也要算。",
    ),
    tip: t(
      "Distribute the imaginary factor over both terms, then replace $i^2$ with $-1$, and write the real part first. So $2i(5 + 4i) = 10i + 8i^2 = -8 + 10i$. Keeping $8i^2$ as if it were positive gives a wrong sign. The final form should contain no power of $i$ above one.",
      "把含 $i$ 的因数分配到两项，再把 $i^2$ 换成 $-1$，实部写在前面。所以 $2i(5 + 4i) = 10i + 8i^2 = -8 + 10i$。把 $8i^2$ 当作正数，符号就错了。最终形式不应含 $i$ 的高次幂。",
    ),
    hardTip: t(
      "Two complex numbers multiply like binomials, with four products. The term with $i^2$ turns real and joins the first product. So $(2 + i)(3 + 2i) = 6 + 4i + 3i + 2i^2 = 4 + 7i$. Multiplying only the real parts together and the imaginary parts together misses the middle terms.",
      "两个复数像二项式一样相乘，有四个乘积。含 $i^2$ 的项变成实数，与第一个乘积合并。所以 $(2 + i)(3 + 2i) = 6 + 4i + 3i + 2i^2 = 4 + 7i$。只把实部相乘、虚部相乘，就漏掉了中间项。",
    ),
  },
  "act-exam-using-complex-conjugates": {
    intro: t(
      "The conjugate of $a + bi$ is $a - bi$: the conjugate of $3 + 2i$ is $3 - 2i$.\n\nCheck: $(3 + 2i) + (3 - 2i) = 6$, a real number.\n\nIn this lesson we find conjugates and multiply a number by its conjugate.",
      "$a + bi$ 的共轭是 $a - bi$：$3 + 2i$ 的共轭是 $3 - 2i$。\n\n检验：$(3 + 2i) + (3 - 2i) = 6$，是实数。\n\n本课我们求共轭复数，并计算一个数与其共轭的积。",
    ),
    watch: t(
      "Only the imaginary part changes sign: the conjugate of $3 + 2i$ is $3 - 2i$, not $-3 - 2i$.",
      "只有虚部变号：$3 + 2i$ 的共轭是 $3 - 2i$，不是 $-3 - 2i$。",
    ),
    hardWatch: t(
      "A number times its conjugate is $a^{2} + b^{2}$: $(3 + 2i)(3 - 2i) = 9 - 4i^{2} = 13$, not $9 - 4 = 5$.",
      "一个数乘它的共轭等于 $a^{2} + b^{2}$：$(3 + 2i)(3 - 2i) = 9 - 4i^{2} = 13$，不是 $9 - 4 = 5$。",
    ),
    tip: t(
      "The conjugate of $a + bi$ is $a - bi$: the real part stays and the imaginary part changes sign. So the conjugate of $3 - 2i$ is $3 + 2i$. Changing the real part's sign, or both signs, gives the negative of the number or a different number, not the conjugate.",
      "$a + bi$ 的共轭是 $a - bi$：实部不变，虚部变号。所以 $3 - 2i$ 的共轭是 $3 + 2i$。改变实部的符号，或者两个符号都变，得到的是这个数的相反数或另一个数，不是共轭。",
    ),
    hardTip: t(
      "A number times its conjugate is a real number: $(a + bi)(a - bi) = a^2 + b^2$. The middle terms cancel, and $-b^2i^2$ becomes $+b^2$. So $(3 + 2i)(3 - 2i) = 9 + 4 = 13$. Getting $a^2 - b^2$ is the trap, carried over from the real difference of squares.",
      "一个数乘它的共轭是实数：$(a + bi)(a - bi) = a^2 + b^2$。中间项抵消，$-b^2i^2$ 变成 $+b^2$。所以 $(3 + 2i)(3 - 2i) = 9 + 4 = 13$。得到 $a^2 - b^2$ 就是陷阱，这是从实数的平方差公式带来的。",
    ),
  },
  "act-exam-dividing-complex-numbers": {
    intro: t(
      "Dividing by a real number divides each part: $\\frac{6 + 9i}{3} = 2 + 3i$.\n\nCheck: $3(2 + 3i) = 6 + 9i$.\n\nIn this lesson we divide complex numbers, using the conjugate when the divisor is complex.",
      "除以实数时每一部分都除：$\\frac{6 + 9i}{3} = 2 + 3i$。\n\n检验：$3(2 + 3i) = 6 + 9i$。\n\n本课我们做复数的除法，除数是复数时用共轭。",
    ),
    watch: t(
      "Divide both parts, not just the first: $\\frac{6 + 9i}{3}$ is not $2 + 9i$.",
      "两部分都要除，不能只除第一部分：$\\frac{6 + 9i}{3}$ 不是 $2 + 9i$。",
    ),
    hardWatch: t(
      "Multiply top and bottom by the conjugate of the bottom: $\\frac{5 + 5i}{2 + i} \\cdot \\frac{2 - i}{2 - i} = \\frac{15 + 5i}{5} = 3 + i$; check that $(2 + i)(3 + i) = 5 + 5i$.",
      "分子分母同乘分母的共轭：$\\frac{5 + 5i}{2 + i} \\cdot \\frac{2 - i}{2 - i} = \\frac{15 + 5i}{5} = 3 + i$；检验 $(2 + i)(3 + i) = 5 + 5i$。",
    ),
    tip: t(
      "Dividing by a real number divides each part separately, since it distributes over the sum. So $\\frac{12 + 9i}{3} = 4 + 3i$. Dividing only the real part leaves the imaginary part too large. No conjugate is needed when the denominator has no imaginary part.",
      "除以实数时，每部分分别相除，因为除法对和有分配律。所以 $\\frac{12 + 9i}{3} = 4 + 3i$。只除实部，虚部就太大了。分母没有虚部时不需要共轭。",
    ),
    hardTip: t(
      "To divide by a complex number, multiply the top and bottom by the denominator's conjugate, which makes the bottom real. So $\\frac{10 + 5i}{1 + 2i}$ becomes $\\frac{20 - 15i}{5} = 4 - 3i$. Simply dividing real by real and imaginary by imaginary is not valid.",
      "除以复数时，分子分母同乘分母的共轭，使分母变成实数。所以 $\\frac{10 + 5i}{1 + 2i}$ 变成 $\\frac{20 - 15i}{5} = 4 - 3i$。把实部除以实部、虚部除以虚部是错的。",
    ),
  },
  "act-exam-combining-matrices": {
    intro: t(
      "Add matrices of the same size entry by entry: $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} + \\begin{bmatrix} 5 & 0 \\\\ 1 & 2 \\end{bmatrix} = \\begin{bmatrix} 6 & 2 \\\\ 4 & 6 \\end{bmatrix}$.\n\nCheck: each entry of the sum is the sum of the entries in the same place.\n\nIn this lesson we add and subtract matrices.",
      "同型矩阵按对应元素相加：$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} + \\begin{bmatrix} 5 & 0 \\\\ 1 & 2 \\end{bmatrix} = \\begin{bmatrix} 6 & 2 \\\\ 4 & 6 \\end{bmatrix}$。\n\n检验：和的每个元素都是同一位置上两个元素之和。\n\n本课我们做矩阵的加法和减法。",
    ),
    watch: t(
      "Match entries by position: the first row of the first matrix goes with the first row of the second, not with its first column.",
      "按位置对应：第一个矩阵的第一行与第二个矩阵的第一行对应，而不是与它的第一列对应。",
    ),
    hardWatch: t(
      "In a difference, subtract in order and keep signs: $3 - 5 = -2$ and $1 - 2 = -1$, so entries can be negative or zero.",
      "做减法时按顺序相减并保留符号：$3 - 5 = -2$，$1 - 2 = -1$，元素可以是负数或零。",
    ),
    tip: t(
      "Matrices of the same size add entry by entry in matching positions. So $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} + \\begin{bmatrix} 5 & 0 \\\\ -1 & 2 \\end{bmatrix} = \\begin{bmatrix} 6 & 2 \\\\ 2 & 6 \\end{bmatrix}$. Matrix multiplication rules do not apply here, and neither position should mix rows with columns.",
      "大小相同的矩阵，把对应位置的元素相加。所以 $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} + \\begin{bmatrix} 5 & 0 \\\\ -1 & 2 \\end{bmatrix} = \\begin{bmatrix} 6 & 2 \\\\ 2 & 6 \\end{bmatrix}$。这里不用矩阵乘法规则，也不能把行和列混起来。",
    ),
    hardTip: t(
      "Subtraction also goes position by position, first matrix minus second, and the order matters. So $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} - \\begin{bmatrix} 5 & 0 \\\\ -1 & 2 \\end{bmatrix} = \\begin{bmatrix} -4 & 2 \\\\ 4 & 2 \\end{bmatrix}$. Watch entries that turn negative, and subtracting a negative entry adds its size.",
      "减法也是逐个位置进行，第一个矩阵减第二个，顺序很重要。所以 $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} - \\begin{bmatrix} 5 & 0 \\\\ -1 & 2 \\end{bmatrix} = \\begin{bmatrix} -4 & 2 \\\\ 4 & 2 \\end{bmatrix}$。注意变成负数的元素；减去负元素等于加上它的大小。",
    ),
  },
  "act-exam-multiplying-a-matrix-by-a-scalar": {
    intro: t(
      "A scalar multiplies every entry: $2\\begin{bmatrix} 1 & 3 \\\\ 4 & 5 \\end{bmatrix} = \\begin{bmatrix} 2 & 6 \\\\ 8 & 10 \\end{bmatrix}$.\n\nCheck: adding the matrix to itself gives the same entries.\n\nIn this lesson we multiply matrices by numbers and undo that multiplication.",
      "数乘矩阵要乘每个元素：$2\\begin{bmatrix} 1 & 3 \\\\ 4 & 5 \\end{bmatrix} = \\begin{bmatrix} 2 & 6 \\\\ 8 & 10 \\end{bmatrix}$。\n\n检验：矩阵与自身相加得到同样的元素。\n\n本课我们做数与矩阵的乘法，以及它的逆运算。",
    ),
    watch: t("Multiply all four entries, not just the first row or the diagonal.", "四个元素都要乘，不能只乘第一行或对角线。"),
    hardWatch: t(
      "If $2X$ is known, divide every entry by $2$ to get $X$; then read the entry by row first, then column.",
      "已知 $2X$ 时，把每个元素除以 $2$ 得到 $X$；读元素时先看行，再看列。",
    ),
    tip: t(
      "A scalar multiplies every entry of the matrix: $3\\begin{bmatrix} 1 & -2 \\\\ 0 & 4 \\end{bmatrix} = \\begin{bmatrix} 3 & -6 \\\\ 0 & 12 \\end{bmatrix}$. Multiplying only the first row or the diagonal is the error these options contain. Every position must change, except for those holding $0$.",
      "数乘矩阵时，每个元素都要乘：$3\\begin{bmatrix} 1 & -2 \\\\ 0 & 4 \\end{bmatrix} = \\begin{bmatrix} 3 & -6 \\\\ 0 & 12 \\end{bmatrix}$。只乘第一行或对角线，是这些选项中的错误。除了 $0$ 所在的位置，每个位置都要变。",
    ),
    hardTip: t(
      "To undo a scalar, divide each entry by it, then read the requested position, with rows first and columns second. If $3X$ has $21$ in row $2$, column $1$, then $X$ has $7$ there. Swapping row and column picks the wrong entry, and forgetting to divide reports the entry of $3X$ instead.",
      "要消去数乘，把每个元素除以这个数，再读出所求位置的元素：先行后列。若 $3X$ 的第 $2$ 行第 $1$ 列是 $21$，则 $X$ 的这个位置是 $7$。行列对调就选错了元素，忘了除则报告的是 $3X$ 的元素。",
    ),
  },
  "act-exam-multiplying-matrices": {
    intro: t(
      "An entry of a product is a row times a column: in $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\begin{bmatrix} 5 & 6 \\\\ 7 & 8 \\end{bmatrix}$, row $1$ times column $1$ is $1 \\cdot 5 + 2 \\cdot 7 = 19$.\n\nCheck: the full product is $\\begin{bmatrix} 19 & 22 \\\\ 43 & 50 \\end{bmatrix}$, and its first entry is $19$.\n\nIn this lesson we compute entries of a product and whole products of $2 \\times 2$ matrices.",
      "积的元素是行乘列：在 $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\begin{bmatrix} 5 & 6 \\\\ 7 & 8 \\end{bmatrix}$ 中，第 $1$ 行乘第 $1$ 列是 $1 \\cdot 5 + 2 \\cdot 7 = 19$。\n\n检验：整个积是 $\\begin{bmatrix} 19 & 22 \\\\ 43 & 50 \\end{bmatrix}$，第一个元素是 $19$。\n\n本课我们求积的某个元素，以及 $2 \\times 2$ 矩阵的整个积。",
    ),
    watch: t(
      "Matrix products are not entry by entry: the first entry is $1 \\cdot 5 + 2 \\cdot 7$, not $1 \\cdot 5$.",
      "矩阵乘法不是对应元素相乘：第一个元素是 $1 \\cdot 5 + 2 \\cdot 7$，不是 $1 \\cdot 5$。",
    ),
    hardWatch: t(
      "Order matters: entry in row $r$, column $c$ uses row $r$ of the left matrix and column $c$ of the right, and swapping the factors usually changes the product.",
      "顺序有关：第 $r$ 行第 $c$ 列的元素用左边矩阵的第 $r$ 行和右边矩阵的第 $c$ 列，交换两个因子通常会改变积。",
    ),
    tip: t(
      "An entry of a product combines a row of the first matrix with a column of the second: multiply matching pairs and add. In $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\begin{bmatrix} 5 & 6 \\\\ 7 & 8 \\end{bmatrix}$, row $1$ with column $1$ gives $1(5) + 2(7) = 19$. Multiplying matching entries directly gives only $5$.",
      "乘积中的元素由第一个矩阵的行与第二个矩阵的列组合而成：对应项相乘再相加。在 $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\begin{bmatrix} 5 & 6 \\\\ 7 & 8 \\end{bmatrix}$ 中，第 $1$ 行与第 $1$ 列得 $1(5) + 2(7) = 19$。直接把对应元素相乘只得到 $5$。",
    ),
    hardTip: t(
      "For the whole product, repeat row-times-column for each position: entry $(r, c)$ uses row $r$ and column $c$. So $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\begin{bmatrix} 5 & 6 \\\\ 7 & 8 \\end{bmatrix} = \\begin{bmatrix} 19 & 22 \\\\ 43 & 50 \\end{bmatrix}$. The order of the matrices matters, because swapping them changes the answer.",
      "求整个乘积时，对每个位置重复行乘列：位置 $(r, c)$ 用第 $r$ 行和第 $c$ 列。所以 $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\begin{bmatrix} 5 & 6 \\\\ 7 & 8 \\end{bmatrix} = \\begin{bmatrix} 19 & 22 \\\\ 43 & 50 \\end{bmatrix}$。矩阵的顺序很重要，交换后答案会变。",
    ),
  },
  "act-exam-finding-determinants": {
    intro: t(
      "For $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ the determinant is $ad - bc$: for $\\begin{bmatrix} 4 & 2 \\\\ 3 & 5 \\end{bmatrix}$ it is $20 - 6 = 14$.\n\nCheck: the main diagonal product $4 \\cdot 5$ comes first, and the other diagonal $2 \\cdot 3$ is subtracted.\n\nIn this lesson we compute $2 \\times 2$ determinants and solve for a missing entry.",
      "$\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ 的行列式是 $ad - bc$：$\\begin{bmatrix} 4 & 2 \\\\ 3 & 5 \\end{bmatrix}$ 的行列式是 $20 - 6 = 14$。\n\n检验：主对角线之积 $4 \\cdot 5$ 在前，减去另一条对角线之积 $2 \\cdot 3$。\n\n本课我们计算 $2 \\times 2$ 行列式，并求缺失的元素。",
    ),
    watch: t(
      "Subtract, do not add, and keep the order $ad - bc$: $6 - 20 = -14$ has the wrong sign.",
      "是相减不是相加，顺序是 $ad - bc$：$6 - 20 = -14$ 符号错了。",
    ),
    hardWatch: t(
      "With an unknown entry, write $ad - bc$ as an equation: $\\begin{vmatrix} 4 & 2 \\\\ 3 & x \\end{vmatrix} = 10$ gives $4x - 6 = 10$, so $x = 4$.",
      "有未知元素时，把 $ad - bc$ 写成方程：$\\begin{vmatrix} 4 & 2 \\\\ 3 & x \\end{vmatrix} = 10$ 得 $4x - 6 = 10$，所以 $x = 4$。",
    ),
    tip: t(
      "The determinant of $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ is $ad - bc$: main diagonal product minus the other diagonal product. For $\\begin{bmatrix} 4 & 2 \\\\ 3 & 5 \\end{bmatrix}$: $20 - 6 = 14$. Adding the two products, or subtracting in the other order, gives the expected wrong options.",
      "$\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ 的行列式是 $ad - bc$：主对角线之积减另一条对角线之积。对 $\\begin{bmatrix} 4 & 2 \\\\ 3 & 5 \\end{bmatrix}$：$20 - 6 = 14$。把两个积相加，或者按相反的顺序减，都是预料中的错误选项。",
    ),
    hardTip: t(
      "With an unknown entry, write $ad - bc$ with the variable in place, set it equal to the given value and solve. For $\\begin{bmatrix} 2 & 3 \\\\ 1 & x \\end{bmatrix}$ with determinant $7$: $2x - 3 = 7$, so $x = 5$. Keep the minus sign in front of the off-diagonal product.",
      "有未知元素时，把变量放进 $ad - bc$，令其等于给定的值，再求解。$\\begin{bmatrix} 2 & 3 \\\\ 1 & x \\end{bmatrix}$ 的行列式为 $7$：$2x - 3 = 7$，所以 $x = 5$。副对角线之积前面的减号要保留。",
    ),
  },
  "act-exam-finding-components-of-a-vector": {
    intro: t(
      "Subtract the start from the end: from $(1, 2)$ to $(4, 6)$ the vector is $\\langle 4 - 1, 6 - 2 \\rangle = \\langle 3, 4 \\rangle$.\n\nCheck: $(1, 2)$ moved by $\\langle 3, 4 \\rangle$ lands at $(4, 6)$.\n\nIn this lesson we find a vector's components and its magnitude.",
      "终点减起点：从 $(1, 2)$ 到 $(4, 6)$ 的向量是 $\\langle 4 - 1, 6 - 2 \\rangle = \\langle 3, 4 \\rangle$。\n\n检验：$(1, 2)$ 平移 $\\langle 3, 4 \\rangle$ 后落在 $(4, 6)$。\n\n本课我们求向量的分量和模。",
    ),
    watch: t("End minus start, not start minus end, and not the sum of the points.", "是终点减起点，不是起点减终点，也不是两点相加。"),
    hardWatch: t(
      "The magnitude of $\\langle a, b \\rangle$ is $\\sqrt{a^{2} + b^{2}}$: $|\\langle 3, 4 \\rangle| = \\sqrt{9 + 16} = 5$, not $3 + 4 = 7$.",
      "$\\langle a, b \\rangle$ 的模是 $\\sqrt{a^{2} + b^{2}}$：$|\\langle 3, 4 \\rangle| = \\sqrt{9 + 16} = 5$，不是 $3 + 4 = 7$。",
    ),
    tip: t(
      "A vector's components are the end point minus the start point, for each coordinate. From $(1, 2)$ to $(4, -2)$: $\\langle 3, -4 \\rangle$. Subtracting in the opposite order reverses the direction, and adding the coordinates gives a midpoint-like value that has no meaning here.",
      "向量的分量是每个坐标的终点减起点。从 $(1, 2)$ 到 $(4, -2)$：$\\langle 3, -4 \\rangle$。反过来减，方向就反了；把坐标相加得到的是类似中点的值，在这里没有意义。",
    ),
    hardTip: t(
      "A vector's magnitude is its length, found by the Pythagorean theorem on the components. First subtract to get them, then take the root of the sum of the squares. From $(1, 2)$ to $(7, 10)$: $\\langle 6, 8 \\rangle$, with magnitude $10$. Adding components without squaring gives a wrong length.",
      "向量的模是它的长度，对分量用勾股定理求得。先相减得到分量，再求平方和的平方根。从 $(1, 2)$ 到 $(7, 10)$：$\\langle 6, 8 \\rangle$，模是 $10$。不平方直接把分量相加，长度就错了。",
    ),
  },
  "act-exam-combining-vectors": {
    intro: t(
      "Add vectors component by component: $\\langle 1, 2 \\rangle + \\langle 3, -5 \\rangle = \\langle 4, -3 \\rangle$.\n\nCheck: moving by $\\langle 1, 2 \\rangle$ and then by $\\langle 3, -5 \\rangle$ moves $4$ right and $3$ down.\n\nIn this lesson we add, subtract and scale vectors.",
      "向量按分量相加：$\\langle 1, 2 \\rangle + \\langle 3, -5 \\rangle = \\langle 4, -3 \\rangle$。\n\n检验：先平移 $\\langle 1, 2 \\rangle$ 再平移 $\\langle 3, -5 \\rangle$，共向右 $4$、向下 $3$。\n\n本课我们做向量的加法、减法和数乘。",
    ),
    watch: t(
      "Add first components together and second components together; do not mix them.",
      "第一个分量与第一个分量相加，第二个与第二个相加，不要混用。",
    ),
    hardWatch: t(
      "Scale before subtracting, and subtract both components: $2\\langle 1, 2 \\rangle - \\langle 3, -5 \\rangle = \\langle 2 - 3, 4 + 5 \\rangle = \\langle -1, 9 \\rangle$.",
      "先数乘再相减，两个分量都要减：$2\\langle 1, 2 \\rangle - \\langle 3, -5 \\rangle = \\langle 2 - 3, 4 + 5 \\rangle = \\langle -1, 9 \\rangle$。",
    ),
    tip: t(
      "Vectors add component by component: first with first, second with second. So $\\langle 2, -3 \\rangle + \\langle 5, 1 \\rangle = \\langle 7, -2 \\rangle$. Combining all the numbers into one total loses the direction, and mixing the components is the other error. Carry each sign along.",
      "向量按分量相加：第一个与第一个，第二个与第二个。所以 $\\langle 2, -3 \\rangle + \\langle 5, 1 \\rangle = \\langle 7, -2 \\rangle$。把所有数合成一个总数就失去了方向，把分量混起来是另一个错误。每个符号都要带上。",
    ),
    hardTip: t(
      "A scalar multiplies both components of its vector; then subtract component by component. For $3\\mathbf{u} - \\mathbf{v}$ with $\\mathbf{u} = \\langle 2, -3 \\rangle$ and $\\mathbf{v} = \\langle 5, 1 \\rangle$: $\\langle 6, -9 \\rangle - \\langle 5, 1 \\rangle = \\langle 1, -10 \\rangle$. Scaling only one component, or both vectors, is the trap.",
      "数乘作用于向量的两个分量；然后按分量相减。对 $3\\mathbf{u} - \\mathbf{v}$，$\\mathbf{u} = \\langle 2, -3 \\rangle$，$\\mathbf{v} = \\langle 5, 1 \\rangle$：$\\langle 6, -9 \\rangle - \\langle 5, 1 \\rangle = \\langle 1, -10 \\rangle$。只乘一个分量，或者两个向量都乘，就是陷阱。",
    ),
  },
  "act-exam-combining-like-terms": {
    intro: t(
      "A garden plan has a bed of area $4x^2 + 6x$ square feet, and a path of $x^2 - 2x$ square feet is taken out of it. The ACT asks for what is left as one expression: $(4x^2 + 6x) - (x^2 - 2x) = 3x^2 + 8x$. Other questions add up the sides of a figure written as expressions.\n\nCheck: at $x = 1$ the bed is $10$, the path is $-1$, and $10 - (-1) = 11 = 3 + 8$.\n\nIn this lesson we subtract and add groups of terms, keeping every sign, and combine only terms with the same power.",
      "一份花园设计图中，花坛面积为 $4x^2 + 6x$ 平方英尺，从中去掉一条面积为 $x^2 - 2x$ 平方英尺的小路。ACT 要求把剩下的面积写成一个式子：$(4x^2 + 6x) - (x^2 - 2x) = 3x^2 + 8x$。另一些题把图形各边写成式子，要求相加。\n\n检验：$x = 1$ 时花坛为 $10$，小路为 $-1$，而 $10 - (-1) = 11 = 3 + 8$。\n\n本课我们对成组的项做加减，保留每个符号，只合并次数相同的项。",
    ),
    watch: t(
      "The minus sign reaches the last term of the group too: $(6x^2 + x) - (2x^2 - 3x) = 4x^2 + 4x$, not $4x^2 - 2x$.",
      "减号也作用于括号里的最后一项：$(6x^2 + x) - (2x^2 - 3x) = 4x^2 + 4x$，而不是 $4x^2 - 2x$。",
    ),
    hardWatch: t(
      "A side written as $x - 4$ still has $x$ coefficient $1$: sides $2x + 3$, $x - 4$ and $3x + 2$ give a perimeter of $6x + 1$, not $5x + 1$.",
      "写成 $x - 4$ 的边，$x$ 的系数仍是 $1$：边为 $2x + 3$、$x - 4$、$3x + 2$ 时周长为 $6x + 1$，而不是 $5x + 1$。",
    ),
    tip: t(
      "Subtracting a group changes the sign of every term in it. Then combine terms with the same power. So $(5x^2 + 3x) - (2x^2 - x) = 3x^2 + 4x$. Applying the minus only to the first term gives $2x$ at the end. Unlike powers, such as $x^2$ and $x$, never merge.",
      "减去一组时，其中每一项都要变号。再合并次数相同的项。所以 $(5x^2 + 3x) - (2x^2 - x) = 3x^2 + 4x$。减号只作用于第一项，末尾就成了 $2x$。不同次的项，如 $x^2$ 和 $x$，绝不能合并。",
    ),
    hardTip: t(
      "For a perimeter, add all the side expressions: collect the $x$ coefficients and the constants separately. With sides $3x + 1$, $2x - 5$ and $x + 6$: the perimeter is $6x + 2$. Keep the sign of each constant, since a negative constant reduces the total.",
      "求周长时，把所有边的表达式相加：分别合并 $x$ 的系数和常数。边为 $3x + 1$、$2x - 5$、$x + 6$：周长是 $6x + 2$。要保留每个常数的符号，因为负的常数会减少总和。",
    ),
  },
  "act-exam-distributing-over-binomials": {
    intro: t(
      "A school orders $3$ packs of $x - 2$ markers each and returns $2$ packs of $x + 1$. The markers kept are $3(x - 2) - 2(x + 1) = x - 8$. ACT questions ask for the whole simplified expression or just its constant term.\n\nCheck: with $x = 10$, $3(8) - 2(11) = 2$, and $10 - 8 = 2$.\n\nIn this lesson we distribute each factor through its parentheses, carry signs to every term and combine the results.",
      "一所学校订了 $3$ 包、每包 $x - 2$ 支马克笔，又退回 $2$ 包、每包 $x + 1$ 支。留下的笔数是 $3(x - 2) - 2(x + 1) = x - 8$。ACT 题要求写出化简后的整个式子，或只求它的常数项。\n\n检验：取 $x = 10$，$3(8) - 2(11) = 2$，而 $10 - 8 = 2$。\n\n本课我们把每个因数乘进括号，把符号带给每一项，再合并结果。",
    ),
    watch: t(
      "A subtracted multiple changes both signs inside: $-4(x - 3) = -4x + 12$, not $-4x - 12$.",
      "减去一个倍数时，括号里两项都要变号：$-4(x - 3) = -4x + 12$，而不是 $-4x - 12$。",
    ),
    hardWatch: t(
      "Setting $x = 0$ gives the constant term at once: for $5(x - 2) + 3(2x + 1)$ it is $-10 + 3 = -7$, which is not the $-2 + 1 = -1$ of the bare numbers.",
      "令 $x = 0$ 就能直接得到常数项：$5(x - 2) + 3(2x + 1)$ 的常数项是 $-10 + 3 = -7$，而不是括号里两数之和 $-2 + 1 = -1$。",
    ),
    tip: t(
      "Multiply each outside factor through its parentheses, carrying the minus sign to both terms of a subtracted group. So $3(x - 4) - 2(x + 5) = 3x - 12 - 2x - 10 = x - 22$. Writing $+10$ instead of $-10$ is the common sign slip. Then combine like terms.",
      "把外面的每个因数乘进括号，减号要带到被减组的两项。所以 $3(x - 4) - 2(x + 5) = 3x - 12 - 2x - 10 = x - 22$。把 $-10$ 写成 $+10$ 是常见的符号错误。然后合并同类项。",
    ),
    hardTip: t(
      "The constant term comes only from multiplying each factor by its group's constant. You need not expand the $x$ terms at all. For $2(x - 3) + 5(x + 4)$: $-6 + 20 = 14$. Adding the numbers without multiplying, or dropping a sign, gives the wrong constant.",
      "常数项只来自每个因数乘它那一组的常数。根本不必展开 $x$ 项。对 $2(x - 3) + 5(x + 4)$：$-6 + 20 = 14$。不做乘法直接相加，或者丢了符号，常数就错了。",
    ),
  },
  "act-exam-expanding-products-of-binomials": {
    intro: t(
      "A square photo of side $x$ inches is trimmed $5$ inches in one direction and widened $2$ in the other, so its area is $(x + 2)(x - 5) = x^2 - 3x - 10$. ACT questions ask for the whole expansion or for one coefficient of it.\n\nCheck: at $x = 6$, $(8)(1) = 8$, and $36 - 18 - 10 = 8$.\n\nIn this lesson we multiply each term of one binomial by each term of the other and combine the middle terms.",
      "一张边长 $x$ 英寸的正方形照片，一个方向裁去 $5$ 英寸，另一个方向加宽 $2$ 英寸，面积为 $(x + 2)(x - 5) = x^2 - 3x - 10$。ACT 题要求写出整个展开式，或只求其中一个系数。\n\n检验：$x = 6$ 时，$(8)(1) = 8$，而 $36 - 18 - 10 = 8$。\n\n本课我们用一个二项式的每一项乘另一个的每一项，再合并中间两项。",
    ),
    watch: t(
      "The sign of the middle term follows the larger of the two numbers: $(x + 2)(x - 9) = x^2 - 7x - 18$, while $(x - 2)(x + 9) = x^2 + 7x - 18$.",
      "中间项的符号跟随绝对值较大的那个数：$(x + 2)(x - 9) = x^2 - 7x - 18$，而 $(x - 2)(x + 9) = x^2 + 7x - 18$。",
    ),
    hardWatch: t(
      "Each outer and inner product includes a coefficient: in $(3x + 4)(2x - 1)$ the $x$ terms are $-3x$ and $8x$, so the coefficient is $5$, not $4 - 1 = 3$.",
      "外项积和内项积都带着系数：$(3x + 4)(2x - 1)$ 中 $x$ 项为 $-3x$ 与 $8x$，系数是 $5$，而不是 $4 - 1 = 3$。",
    ),
    tip: t(
      "Each term of the first binomial multiplies each term of the second, giving four products. Then combine the middle two. So $(x + 3)(x - 7) = x^2 - 7x + 3x - 21 = x^2 - 4x - 21$. Multiplying only firsts and lasts drops the middle term, which is the trap.",
      "第一个二项式的每一项乘第二个的每一项，得四个乘积。再合并中间两项。所以 $(x + 3)(x - 7) = x^2 - 7x + 3x - 21 = x^2 - 4x - 21$。只乘首项和末项就漏了中间项，这就是陷阱。",
    ),
    hardTip: t(
      "For just the coefficient of $x$, add the outer and inner products. In $(2x + 3)(4x - 5)$: outer $-10x$ and inner $12x$ add to $2x$, so the coefficient is $2$. There is no need for the $x^2$ or constant terms. Mixing in the product of the outer numbers misleads.",
      "只求 $x$ 的系数时，把外积和内积相加。在 $(2x + 3)(4x - 5)$ 中：外积 $-10x$ 和内积 $12x$ 相加得 $2x$，所以系数是 $2$。不需要 $x^2$ 项和常数项。把首项相乘的结果混进来会出错。",
    ),
  },
  "act-exam-factoring-algebraic-expressions": {
    intro: t(
      "A rectangle has area $12x^2 - 18x$ and a width of $6x$. Its length is what is left when the common factor comes out: $12x^2 - 18x = 6x(2x - 3)$. ACT questions ask for a factored form or for the factor that completes a product.\n\nCheck: $6x \\cdot 2x = 12x^2$ and $6x \\cdot (-3) = -18x$.\n\nIn this lesson we take out the greatest common factor, numbers and variables together, and check by multiplying back.",
      "一个长方形面积为 $12x^2 - 18x$，宽为 $6x$。提出公因式后剩下的就是长：$12x^2 - 18x = 6x(2x - 3)$。ACT 题要求写出因式分解，或求补全乘积的那个因式。\n\n检验：$6x \\cdot 2x = 12x^2$，$6x \\cdot (-3) = -18x$。\n\n本课我们提出最大公因式，数字和字母一起提，并乘回去检验。",
    ),
    watch: t(
      "When the factor is a whole term, a $1$ is left in its place: $5x^2 + 5x = 5x(x + 1)$, not $5x(x)$.",
      "当公因式就是某一整项时，那一项留下的是 $1$：$5x^2 + 5x = 5x(x + 1)$，而不是 $5x(x)$。",
    ),
    hardWatch: t(
      "Each variable loses exactly one power: $8x^3y^2 \\div 4xy = 2x^2y$, not $2x^3y^2$ or $2x^2$.",
      "每个字母恰好少一次方：$8x^3y^2 \\div 4xy = 2x^2y$，而不是 $2x^3y^2$ 或 $2x^2$。",
    ),
    tip: t(
      "Take out the greatest factor shared by all terms: the number and the variable. For $6x^2 - 21x$: the common factor is $3x$, which leaves $3x(2x - 7)$. Distribute back to check. A smaller factor leaves a common factor inside, so it is not fully factored.",
      "提出所有项共有的最大因式：数和变量都要。对 $6x^2 - 21x$：公因式是 $3x$，得 $3x(2x - 7)$。乘回去验算。用较小的因式，括号内还有公因式，就没有分解完全。",
    ),
    hardTip: t(
      "With two variables, divide every term by the given factor, reducing the numbers and the variable powers. If $6x^2y + 15xy^2 = 3xy \\cdot Q$, then $Q = 2x + 5y$. Each variable loses one power. Dividing only the first term, or keeping an extra variable, leaves an expression that does not multiply back.",
      "有两个变量时，用给定的因式去除每一项，数和变量的次数都要约简。若 $6x^2y + 15xy^2 = 3xy \\cdot Q$，则 $Q = 2x + 5y$。每个变量都减少一次。只除第一项，或者多留一个变量，都不能乘回原式。",
    ),
  },
  "act-exam-simplifying-by-canceling-factors": {
    intro: t(
      "A tank's volume $3x^2 - 27$ is shared among $x - 3$ equal containers. Each gets $\\frac{3x^2 - 27}{x - 3} = \\frac{3(x - 3)(x + 3)}{x - 3} = 3x + 9$. ACT questions ask for the simplified form or for its value at a given $x$.\n\nCheck: at $x = 5$, $\\frac{75 - 27}{2} = 24$, and $3(5) + 9 = 24$.\n\nIn this lesson we factor first, cancel only whole common factors, and then simplify or substitute.",
      "一个水箱的容积 $3x^2 - 27$ 平均分到 $x - 3$ 个容器里，每个得 $\\frac{3x^2 - 27}{x - 3} = \\frac{3(x - 3)(x + 3)}{x - 3} = 3x + 9$。ACT 题要求写出化简结果，或求它在某个 $x$ 处的值。\n\n检验：$x = 5$ 时，$\\frac{75 - 27}{2} = 24$，而 $3(5) + 9 = 24$。\n\n本课我们先因式分解，只约去整个公因式，再化简或代入。",
    ),
    watch: t(
      "Terms that are added cannot be cancelled: in $\\frac{x^2 + 4}{x + 2}$ nothing cancels, since $x^2 + 4$ does not factor, so it is not $x + 2$.",
      "相加的项不能约分：$\\frac{x^2 + 4}{x + 2}$ 中什么也约不掉，因为 $x^2 + 4$ 不能分解，所以它不等于 $x + 2$。",
    ),
    hardWatch: t(
      "The factor left is the one that does not match the denominator: $\\frac{x^2 + 7x + 12}{x + 4} = x + 3$, so at $x = 2$ the value is $5$, not $6$.",
      "留下的是与分母不同的那个因式：$\\frac{x^2 + 7x + 12}{x + 4} = x + 3$，所以 $x = 2$ 时值为 $5$，而不是 $6$。",
    ),
    tip: t(
      "You can cancel only whole factors, so factor the numerator first, then remove the matching factor. Here a common number comes out, then a difference of squares. So $\\frac{2x^2 - 18}{x - 3} = \\frac{2(x - 3)(x + 3)}{x - 3} = 2x + 6$. Cancelling individual terms is the invalid move.",
      "只能约去完整的因式，所以先分解分子，再去掉相同的因式。这里先提公因数，再用平方差。所以 $\\frac{2x^2 - 18}{x - 3} = \\frac{2(x - 3)(x + 3)}{x - 3} = 2x + 6$。约去单独的项是错误的做法。",
    ),
    hardTip: t(
      "Simplify before substituting, because it reduces the arithmetic to almost nothing. Since $x^2 + 5x + 6 = (x + 2)(x + 3)$, the quotient $\\frac{x^2 + 5x + 6}{x + 2}$ equals $x + 3$, which is $10$ at $x = 7$. Direct substitution also works, but it means larger numbers.",
      "代入之前先化简，这样运算几乎就没了。因为 $x^2 + 5x + 6 = (x + 2)(x + 3)$，商 $\\frac{x^2 + 5x + 6}{x + 2}$ 等于 $x + 3$，在 $x = 7$ 处是 $10$。直接代入也行，但数字更大。",
    ),
  },
  "act-exam-evaluating-algebraic-expressions": {
    intro: t(
      "A science formula gives the height of a ball as $3t^2 - 2h$ for given values. With $t = -4$ and $h = 5$ it is $3(16) - 10 = 38$. ACT questions give negative inputs and several variables, and each one goes in with parentheses.\n\nCheck: $38 + 10 = 48$, and $48 \\div 3 = 16 = (-4)^2$.\n\nIn this lesson we substitute with parentheses and evaluate in the order of operations, even with three variables.",
      "某个科学公式给出的值是 $3t^2 - 2h$。取 $t = -4$，$h = 5$，得 $3(16) - 10 = 38$。ACT 题会给出负数和多个变量，每个都要带括号代入。\n\n检验：$38 + 10 = 48$，而 $48 \\div 3 = 16 = (-4)^2$。\n\n本课我们带括号代入，按运算顺序求值，即使有三个变量也一样。",
    ),
    watch: t(
      "A coefficient is not squared with the variable: at $x = -2$, $3x^2 = 3(4) = 12$, not $(3 \\cdot (-2))^2 = 36$.",
      "系数不随字母一起平方：$x = -2$ 时，$3x^2 = 3(4) = 12$，而不是 $(3 \\cdot (-2))^2 = 36$。",
    ),
    hardWatch: t(
      "A negative factor in front keeps its sign after the square: with $a = -3$, $b = 4$ and $c = 2$, $a(b - c)^2 = -3(4) = -12$, not $36$.",
      "前面的负因数在平方之后仍保留符号：$a = -3$，$b = 4$，$c = 2$ 时，$a(b - c)^2 = -3(4) = -12$，而不是 $36$。",
    ),
    tip: t(
      "Substitute with parentheses, then do powers before multiplication. A squared negative is positive. For $2x^2 - 4y$ with $x = -5$ and $y = 1$: $2(25) - 4 = 46$. Without parentheses, the common error reads $-5^2$ as $-25$, which makes the first term negative.",
      "用括号代入，再先算幂后算乘。负数的平方是正数。对 $2x^2 - 4y$，$x = -5$，$y = 1$：$2(25) - 4 = 46$。不加括号时，常见的错误把 $-5^2$ 读成 $-25$，第一项就成了负数。",
    ),
    hardTip: t(
      "With three variables, work inside parentheses first, then the power, then the product, and finally the addition. For $a(b - c)^2 + bc$ with $a = -2$, $b = 5$ and $c = 3$: $-2(4) + 15 = 7$. Multiplying $a$ into the group before squaring breaks the order.",
      "有三个变量时，先算括号内，再算幂，再算乘，最后算加。对 $a(b - c)^2 + bc$，$a = -2$，$b = 5$，$c = 3$：$-2(4) + 15 = 7$。在平方之前把 $a$ 乘进括号，就打乱了顺序。",
    ),
  },
  "act-exam-solving-linear-equations": {
    intro: t(
      "Two phone plans cost $6x + 4$ and $2x + 24$ dollars for $x$ gigabytes, and the ACT asks when they cost the same: $4x = 20$, so $x = 5$. Some questions then want a related expression, not $x$ itself.\n\nCheck: $6(5) + 4 = 34$ and $2(5) + 24 = 34$.\n\nIn this lesson we collect variable terms on one side, solve, and answer exactly the expression asked for.",
      "两个手机套餐在用 $x$ GB 时分别收费 $6x + 4$ 和 $2x + 24$ 美元，ACT 问何时费用相同：$4x = 20$，所以 $x = 5$。有些题接着问一个相关式子，而不是 $x$ 本身。\n\n检验：$6(5) + 4 = 34$，$2(5) + 24 = 34$。\n\n本课我们把含变量的项移到一边，求解，并准确回答题目所问的式子。",
    ),
    watch: t(
      "A term changes sign when it crosses the equals sign: from $7x + 3 = 4x + 18$, subtract to get $3x = 15$, not $3x = 21$.",
      "项移过等号要变号：由 $7x + 3 = 4x + 18$，相减得 $3x = 15$，而不是 $3x = 21$。",
    ),
    hardWatch: t(
      "Scale only the part that is known: if $3x - 2 = 13$, then $3x = 15$ and $6x + 1 = 31$; doubling $3x - 2$ instead gives $6x - 4 = 26$, a different expression.",
      "只放大已知的那一部分：若 $3x - 2 = 13$，则 $3x = 15$，$6x + 1 = 31$；把 $3x - 2$ 整个加倍得到的是 $6x - 4 = 26$，那是另一个式子。",
    ),
    tip: t(
      "Gather the variable terms on one side and the numbers on the other, changing signs as they cross. Then divide by the coefficient. For $5x + 1 = 2x + 13$: $3x = 12$, so $x = 4$. Adding terms across instead of subtracting is the usual error. Substitute back to verify.",
      "把变量项移到一边，数字移到另一边，过等号要变号。再除以系数。对 $5x + 1 = 2x + 13$：$3x = 12$，所以 $x = 4$。移项时加而不是减是常见错误。代回去验算。",
    ),
    hardTip: t(
      "Solving for a multiple of $x$ can be enough. Isolate $2x$ from the equation, then double it to reach the new expression. If $2x - 5 = 9$: $2x = 14$, so $4x + 3 = 31$. Reporting $x$ or $2x$ stops short of what the question asks, and those values appear among the options.",
      "只解出 $x$ 的倍数可能就够了。从方程中孤立出 $2x$，再加倍得到新的表达式。若 $2x - 5 = 9$：$2x = 14$，所以 $4x + 3 = 31$。报告 $x$ 或 $2x$ 都没答到题目所问，这些值也出现在选项中。",
    ),
  },
  "act-exam-solving-linear-equations-with-parentheses": {
    intro: t(
      "Six boxes, each short $2$ items, hold as many items as $3$ boxes with $x + 1$ items each: $6(x - 2) = 3(x + 1)$. Distributing gives $6x - 12 = 3x + 3$, so $x = 5$. ACT questions also put a minus sign in front of a group.\n\nCheck: $6(3) = 18$ and $3(6) = 18$.\n\nIn this lesson we distribute on both sides, minus signs included, and then solve as usual.",
      "$6$ 个各少 $2$ 件的箱子，所装件数与 $3$ 个各装 $x + 1$ 件的箱子相同：$6(x - 2) = 3(x + 1)$。展开得 $6x - 12 = 3x + 3$，所以 $x = 5$。ACT 题还会在括号前放一个负号。\n\n检验：$6(3) = 18$，$3(6) = 18$。\n\n本课我们把两边都展开，包括负号，再照常求解。",
    ),
    watch: t(
      "The factor multiplies the constant too: $5(x - 3) = 5x - 15$, so $5(x - 3) = 2x$ gives $x = 5$, while $5x - 3 = 2x$ would give $x = 1$.",
      "因数也要乘常数：$5(x - 3) = 5x - 15$，所以 $5(x - 3) = 2x$ 得 $x = 5$，而 $5x - 3 = 2x$ 会得 $x = 1$。",
    ),
    hardWatch: t(
      "A bare minus before parentheses flips every sign inside: $-(x - 6) = -x + 6$, so $2x - (x - 6) = 10$ gives $x = 4$.",
      "括号前单独的负号使括号里每一项变号：$-(x - 6) = -x + 6$，所以 $2x - (x - 6) = 10$ 得 $x = 4$。",
    ),
    tip: t(
      "Distribute first on each side, and then collect terms. So $4(x - 2) = 2(x + 3)$ becomes $4x - 8 = 2x + 6$, which leads to $2x = 14$ and $x = 7$. Multiplying just the $x$ inside parentheses leaves the constant unscaled, which is the classic mistake.",
      "先在两边分别展开，再合并各项。所以 $4(x - 2) = 2(x + 3)$ 变为 $4x - 8 = 2x + 6$，得 $2x = 14$，$x = 7$。只乘括号里的 $x$，常数没有放大，这是典型错误。",
    ),
    hardTip: t(
      "A minus sign in front of parentheses acts as a factor of $-1$ on every term inside. For $3(x - 1) - (x + 2) = 5$: $3x - 3 - x - 2 = 5$, so $2x = 10$ and $x = 5$. Writing $+2$ after the minus is the sign error the wrong options reward.",
      "括号前的减号相当于把里面每一项都乘 $-1$。对 $3(x - 1) - (x + 2) = 5$：$3x - 3 - x - 2 = 5$，所以 $2x = 10$，$x = 5$。减号之后写成 $+2$，就是错误选项所利用的符号错误。",
    ),
  },
  "act-exam-solving-literal-equations": {
    intro: t(
      "A taxi charges $C = 4 + 3m$ dollars for $m$ miles. A rider who knows the fare wants the miles, so the ACT asks for $m$ in terms of $C$: $m = \\frac{C - 4}{3}$. Other questions solve a two-variable equation for one letter.\n\nCheck: a $5$-mile ride costs $19$, and $\\frac{19 - 4}{3} = 5$.\n\nIn this lesson we isolate one letter, treating the others as numbers, and keep every sign and the whole difference.",
      "出租车行驶 $m$ 英里收费 $C = 4 + 3m$ 美元。乘客知道车费想求里程，所以 ACT 要求用 $C$ 表示 $m$：$m = \\frac{C - 4}{3}$。另一些题要求把二元方程解出其中一个字母。\n\n检验：$5$ 英里车费为 $19$，而 $\\frac{19 - 4}{3} = 5$。\n\n本课我们解出一个字母，把其他字母当作数，保留每个符号和整个差。",
    ),
    watch: t(
      "Dividing by a negative coefficient changes every sign: $2x - 4y = 8$ gives $-4y = 8 - 2x$ and $y = \\frac{2x - 8}{4}$, not $\\frac{8 - 2x}{4}$.",
      "除以负系数时每一项都变号：$2x - 4y = 8$ 得 $-4y = 8 - 2x$，$y = \\frac{2x - 8}{4}$，而不是 $\\frac{8 - 2x}{4}$。",
    ),
    hardWatch: t(
      "The whole difference goes over the coefficient: from $P = 10 + 5k$, $k = \\frac{P - 10}{5}$, and $P = 40$ gives $6$; $\\frac{P}{5} - 10$ would give $-2$.",
      "整个差都要除以系数：由 $P = 10 + 5k$ 得 $k = \\frac{P - 10}{5}$，$P = 40$ 时为 $6$；$\\frac{P}{5} - 10$ 却会得到 $-2$。",
    ),
    tip: t(
      "Treat the other letter as a number and isolate the target variable. For $3x - 5y = 10$: subtract $3x$ to get $-5y = 10 - 3x$, then divide by $-5$, which flips the signs: $y = \\frac{3x - 10}{5}$. Dividing just one term by the coefficient is the most common slip.",
      "把另一个字母当作数，孤立目标变量。对 $3x - 5y = 10$：减去 $3x$ 得 $-5y = 10 - 3x$，再除以 $-5$，符号翻转：$y = \\frac{3x - 10}{5}$。只把一项除以系数是最常见的疏漏。",
    ),
    hardTip: t(
      "In a formula, undo the addition before the multiplication, keeping the whole difference over the coefficient. For $T = 25 + 6n$: $T - 25 = 6n$, so $n = \\frac{T - 25}{6}$. Writing $\\frac{T}{6} - 25$ divides only part of the difference, which gives a wrong formula.",
      "在公式中，先消去加法，再消去乘法，整个差都要在系数之上。对 $T = 25 + 6n$：$T - 25 = 6n$，所以 $n = \\frac{T - 25}{6}$。写成 $\\frac{T}{6} - 25$ 只除了差的一部分，公式就错了。",
    ),
  },
  "act-exam-identifying-characteristics-of-linear-equations": {
    intro: t(
      "Two savings plans give $4(x + 2)$ and $4x + 8$ dollars after $x$ weeks, and they agree every week, so the equation $4(x + 2) = 4x + 8$ has infinitely many solutions. The ACT asks how many solutions an equation has, or which value of a constant makes it have none.\n\nCheck: at $x = 0$ both are $8$, and at $x = 3$ both are $20$.\n\nIn this lesson we simplify both sides and compare their $x$ terms and constants.",
      "两个储蓄计划在 $x$ 周后分别有 $4(x + 2)$ 和 $4x + 8$ 美元，每周都相同，所以方程 $4(x + 2) = 4x + 8$ 有无穷多个解。ACT 会问方程有几个解，或常数取何值时方程无解。\n\n检验：$x = 0$ 时两者都是 $8$，$x = 3$ 时都是 $20$。\n\n本课我们化简两边，比较 $x$ 项和常数。",
    ),
    watch: t(
      "A solution of $x = 0$ is still one solution: $3x + 5 = 5x + 5$ gives $x = 0$, so it has exactly one, not none.",
      "解是 $x = 0$ 也算一个解：$3x + 5 = 5x + 5$ 得 $x = 0$，所以恰有一个解，而不是无解。",
    ),
    hardWatch: t(
      "Equal constants as well would give infinitely many: for $kx + 2 = 6x + 2$, $k = 6$ makes every $x$ work, so no value of $k$ gives no solution.",
      "如果常数也相等，就会有无穷多个解：对 $kx + 2 = 6x + 2$，$k = 6$ 时任何 $x$ 都成立，所以没有哪个 $k$ 能使它无解。",
    ),
    tip: t(
      "Simplify both sides and compare. Identical sides mean infinitely many solutions; the same $x$ coefficient with different constants means none; different $x$ coefficients mean exactly one. So $3(x + 1) = 3x + 3$ holds for every $x$, while $2x + 1 = 2x + 5$ never does.",
      "化简两边再比较。两边完全相同有无穷多解；$x$ 系数相同而常数不同则无解；$x$ 系数不同恰有一解。所以 $3(x + 1) = 3x + 3$ 对每个 $x$ 都成立，而 $2x + 1 = 2x + 5$ 永不成立。",
    ),
    hardTip: t(
      "For no solution, the $x$ terms must cancel while the constants differ, so set the coefficients equal. For $kx + 5 = 3x + 9$, the value $k = 3$ leaves $5 = 9$, which is false. Solving for $x$ first is unnecessary, and setting the constants equal does nothing to remove $x$.",
      "要无解，$x$ 项必须抵消而常数不同，所以令系数相等。对 $kx + 5 = 3x + 9$，$k = 3$ 时剩下 $5 = 9$，这是假的。不必先求 $x$；令常数相等也消不掉 $x$。",
    ),
  },
  "act-exam-writing-linear-inequalities": {
    intro: t(
      "A club has $40$ members and signs up $6$ more each month. To find when it has at least $100$ members, the ACT asks for the inequality $40 + 6m \\ge 100$. Other questions describe a limit, such as the most an elevator can carry.\n\nCheck: after $10$ months there are $40 + 60 = 100$ members, which counts as at least $100$.\n\nIn this lesson we write a starting amount plus a rate times the variable and pick the symbol from the wording.",
      "一个俱乐部有 $40$ 名会员，每月再加入 $6$ 名。要求何时至少有 $100$ 名会员，ACT 要求列出不等式 $40 + 6m \\ge 100$。另一些题描述一个上限，比如电梯最多能载多少。\n\n检验：$10$ 个月后有 $40 + 60 = 100$ 名会员，算作至少 $100$ 名。\n\n本课我们写出起始量加上变化率乘变量，并根据措辞选择不等号。",
    ),
    watch: t(
      "No more than means $\\le$ and no less than means $\\ge$: spending no more than $50$ dollars at $8$ dollars each is $8n \\le 50$.",
      "“不超过”表示 $\\le$，“不少于”表示 $\\ge$：每件 $8$ 美元、花费不超过 $50$ 美元，就是 $8n \\le 50$。",
    ),
    hardWatch: t(
      "A fixed weight is counted once: a $180$-pound driver with $n$ crates of $40$ pounds is $180 + 40n$, not $180n + 40n$.",
      "固定的重量只算一次：$180$ 磅的司机加上 $n$ 箱、每箱 $40$ 磅，是 $180 + 40n$，而不是 $180n + 40n$。",
    ),
    tip: t(
      "Write the amount as a starting value plus a rate times the variable, then pick the symbol from the wording: at least means $\\ge$. Starting with $50$ dollars and adding $5$ dollars each week, reaching at least $300$ dollars gives $50 + 5w \\ge 300$. Using $\\le$ reverses the condition.",
      "把数量写成初始值加变化率乘变量，再根据措辞选符号：“至少”表示 $\\ge$。从 $50$ 美元开始、每周加 $5$ 美元，要至少达到 $300$ 美元，得 $50 + 5w \\ge 300$。用 $\\le$ 就把条件弄反了。",
    ),
    hardTip: t(
      "A limit like at most means $\\le$, and the total load includes every fixed amount. A lift with a $200$-pound rider and $15$-pound crates, with a limit of $1{,}000$ pounds, gives $200 + 15n \\le 1{,}000$. Leaving out the rider, or multiplying the rider by $n$, misstates the load.",
      "“至多”这样的限制表示 $\\le$，总负载包括每个固定的量。$200$ 磅的乘客和 $15$ 磅的箱子，上限 $1{,}000$ 磅，得 $200 + 15n \\le 1{,}000$。漏掉乘客，或者把乘客乘 $n$，都写错了负载。",
    ),
  },
  "act-exam-finding-a-threshold-from-a-linear-inequality": {
    intro: t(
      "A museum pass costs $12$ dollars plus $4$ dollars a visit, and a student has $45$ dollars. The ACT asks for the most visits: $12 + 4v \\le 45$ gives $v \\le 8.25$, so $8$ visits. Other questions ask for the fewest sales that reach a goal.\n\nCheck: $8$ visits cost $12 + 32 = 44$ dollars, and $9$ would cost $48$.\n\nIn this lesson we solve the inequality and round to a whole number in the direction the question needs.",
      "博物馆通行证需 $12$ 美元，每次参观再付 $4$ 美元，一名学生有 $45$ 美元。ACT 问最多能参观几次：$12 + 4v \\le 45$ 得 $v \\le 8.25$，所以 $8$ 次。另一些题问至少卖出多少才能达到目标。\n\n检验：$8$ 次花 $12 + 32 = 44$ 美元，$9$ 次要 $48$ 美元。\n\n本课我们解不等式，并按题目需要的方向取整。",
    ),
    watch: t(
      "For a greatest count, round down even when the decimal is large: $v \\le 9.9$ still allows only $9$, because $10$ goes over the limit.",
      "求最大次数时，即使小数部分很大也要向下取整：$v \\le 9.9$ 仍然只能取 $9$，因为 $10$ 超出了限制。",
    ),
    hardWatch: t(
      "For a least count, round up even when the decimal is small: $c \\ge 12.1$ needs $13$, because $12$ falls short of the goal.",
      "求最少数量时，即使小数部分很小也要向上取整：$c \\ge 12.1$ 需要 $13$，因为 $12$ 还达不到目标。",
    ),
    tip: t(
      "For a greatest count, solve the inequality with $\\le$ and round down when the result is not whole, since going over breaks the limit. With a $20$-dollar fee and $3$ dollars per use on a $70$-dollar budget: $3v \\le 50$, so $v \\le 16.\\overline{6}$, and the most is $16$.",
      "求最大数量时，解 $\\le$ 的不等式，结果不是整数就向下取整，因为超过就破坏了限制。固定费 $20$ 美元、每次 $3$ 美元、预算 $70$ 美元：$3v \\le 50$，所以 $v \\le 16.\\overline{6}$，最多 $16$ 次。",
    ),
    hardTip: t(
      "For a least count that reaches a goal, solve with $\\ge$ and round up when the result is not whole, since falling short misses the goal. With $20$ dollars saved and $3$ dollars per sale aiming for $70$ dollars: $c \\ge 16.\\overline{6}$, so at least $17$ sales. Rounding down leaves it just short.",
      "求达到目标的最小数量时，解 $\\ge$ 的不等式，结果不是整数就向上取整，因为不足就达不到目标。已有 $20$ 美元、每笔 $3$ 美元、目标 $70$ 美元：$c \\ge 16.\\overline{6}$，所以至少 $17$ 笔。向下取整就差一点点。",
    ),
  },
  "act-exam-graphing-linear-inequalities": {
    intro: t(
      "A graph shades the region below a dashed line through $(0, 2)$ that rises $1$ for each step right. The ACT asks which inequality it shows, $y < x + 2$, or which point lies in the shading.\n\nCheck: $(0, 0)$ is shaded, and $0 < 0 + 2$ is true.\n\nIn this lesson we read the boundary line, its style and the shaded side, and test points against the inequality.",
      "一幅图在一条虚线下方画了阴影，这条虚线过 $(0, 2)$，每向右一格升高 $1$。ACT 问它表示哪个不等式，即 $y < x + 2$，或问哪个点在阴影内。\n\n检验：$(0, 0)$ 在阴影内，而 $0 < 0 + 2$ 成立。\n\n本课我们读出边界线、线型和阴影所在一侧，并用不等式检验点。",
    ),
    watch: t(
      "A line falling to the right has a negative slope: a line through $(0, 3)$ that drops $2$ per step is $y = -2x + 3$, not $y = 2x + 3$.",
      "向右下降的直线斜率为负：过 $(0, 3)$、每格下降 $2$ 的直线是 $y = -2x + 3$，而不是 $y = 2x + 3$。",
    ),
    hardWatch: t(
      "A point on a dashed boundary is not a solution: for $y > 2x - 1$, $(2, 3)$ lies on the line, since $2(2) - 1 = 3$, and $3 > 3$ is false.",
      "虚线边界上的点不是解：对 $y > 2x - 1$，$(2, 3)$ 在直线上，因为 $2(2) - 1 = 3$，而 $3 > 3$ 不成立。",
    ),
    tip: t(
      "First read the boundary: the $y$-intercept and slope give the line. A dashed line means a strict sign, and a solid line includes equality. Shading above means $y >$, and shading below means $y <$. A dashed line crossing at $1$ with slope $3$, shaded below, is $y < 3x + 1$.",
      "先读边界：$y$ 轴截距和斜率确定直线。虚线表示严格不等号，实线包含等号。阴影在上方是 $y >$，在下方是 $y <$。虚线在 $1$ 处穿过 $y$ 轴、斜率为 $3$、阴影在下方，就是 $y < 3x + 1$。",
    ),
    hardTip: t(
      "To test a point, put its $x$ into the line's formula and compare its $y$ with the result. For $y > 3x + 1$ at $x = 1$, the line is at $4$. So $(1, 5)$ is a solution, while $(1, 4)$ is on the dashed line and $(1, 2)$ is below it, so neither qualifies.",
      "要检验一个点，把它的 $x$ 代入直线的式子，再把它的 $y$ 与结果比较。对 $y > 3x + 1$，$x = 1$ 时直线在 $4$。所以 $(1, 5)$ 是解，而 $(1, 4)$ 在虚线上，$(1, 2)$ 在线下方，都不符合。",
    ),
  },
  "act-exam-using-systems-of-linear-inequalities": {
    intro: t(
      "A farmer plants $x$ acres of corn and $y$ acres of beans with $x + y \\le 30$ and $y \\ge 10$. Corn earns $200$ dollars an acre, so the most from corn is with $y = 10$: $20$ acres and $4{,}000$ dollars. The ACT also asks which point satisfies a system.\n\nCheck: $20 + 10 = 30 \\le 30$ and $10 \\ge 10$, so the plan is allowed.\n\nIn this lesson we test points in every inequality at once and push a variable to its limit to find a maximum.",
      "一位农民种 $x$ 英亩玉米和 $y$ 英亩豆子，且 $x + y \\le 30$，$y \\ge 10$。玉米每英亩赚 $200$ 美元，所以 $y = 10$ 时玉米收入最多：$20$ 英亩，$4{,}000$ 美元。ACT 也会问哪个点满足不等式组。\n\n检验：$20 + 10 = 30 \\le 30$，$10 \\ge 10$，方案可行。\n\n本课我们把点代入每个不等式检验，并把变量推到极限来求最大值。",
    ),
    watch: t(
      "One inequality is not enough: $(1, 6)$ satisfies $y > x + 2$, but for $y < -x + 6$ it gives $6 < 5$, which is false, so it is not in the solution set.",
      "只满足一个不等式不够：$(1, 6)$ 满足 $y > x + 2$，但代入 $y < -x + 6$ 得 $6 < 5$，不成立，所以不在解集中。",
    ),
    hardWatch: t(
      "Push the variable that earns, not the one that is limited from below: with $x + y \\le 12$ and $y \\ge 4$, the largest $x$ is $8$, not $12$.",
      "要推到极限的是带来收入的变量，而不是有下限的那个：$x + y \\le 12$ 且 $y \\ge 4$ 时，$x$ 最大为 $8$，而不是 $12$。",
    ),
    tip: t(
      "A solution of a system must satisfy every inequality at once. Substitute each candidate into both. For $y > 2x - 1$ and $y < -x + 8$, the point $(2, 4)$ works, since $4 > 3$ and $4 < 6$. A point satisfying only one inequality is the trap in the options.",
      "方程组的解必须同时满足每个不等式。把每个候选点代入两个不等式。对 $y > 2x - 1$ 和 $y < -x + 8$，点 $(2, 4)$ 成立，因为 $4 > 3$，$4 < 6$。只满足其中一个不等式的点就是选项中的陷阱。",
    ),
    hardTip: t(
      "To maximize a quantity, decide which variable it depends on and push that variable to its limit. If $x + y \\le 20$ and $y \\ge 15$, then $x$ is largest when $y$ is smallest: $y = 15$ leaves $x = 5$. At $5$ dollars per unit of $x$, the most is $25$ dollars.",
      "要使某个量最大，先判断它取决于哪个变量，再把这个变量推到极限。若 $x + y \\le 20$，$y \\ge 15$，则 $y$ 最小时 $x$ 最大：$y = 15$ 时 $x = 5$。$x$ 每单位 $5$ 美元，最多 $25$ 美元。",
    ),
  },
  "act-exam-solving-linear-systems": {
    intro: t(
      "Two numbers add to $15$ and differ by $3$. Adding $x + y = 15$ and $x - y = 3$ cancels $y$: $2x = 18$, so $x = 9$. When one equation already gives $y$, the ACT expects you to substitute it into the other.\n\nCheck: $y = 15 - 9 = 6$, and $9 - 6 = 3$.\n\nIn this lesson we solve systems by adding equations or by substitution and report the variable asked for.",
      "两个数之和为 $15$，之差为 $3$。把 $x + y = 15$ 与 $x - y = 3$ 相加消去 $y$：$2x = 18$，所以 $x = 9$。当一个方程已经给出 $y$ 时，ACT 希望你把它代入另一个方程。\n\n检验：$y = 15 - 9 = 6$，而 $9 - 6 = 3$。\n\n本课我们用加减或代入法解方程组，并回答题目要求的那个变量。",
    ),
    watch: t(
      "Divide by $2$ after adding: $x + y = 11$ and $x - y = 5$ give $2x = 16$, so $x = 8$, not $16$.",
      "相加之后要除以 $2$：$x + y = 11$ 与 $x - y = 5$ 得 $2x = 16$，所以 $x = 8$，而不是 $16$。",
    ),
    hardWatch: t(
      "Put the whole expression in parentheses when substituting: with $y = 3x - 2$, $x - y = 4$ becomes $x - (3x - 2) = 4$, so $-2x + 2 = 4$ and $x = -1$.",
      "代入时要给整个式子加括号：$y = 3x - 2$ 时，$x - y = 4$ 变为 $x - (3x - 2) = 4$，所以 $-2x + 2 = 4$，$x = -1$。",
    ),
    tip: t(
      "When one variable has opposite signs in two equations, adding them cancels it. For $x + y = 7$ and $x - y = 3$: $2x = 10$, so $x = 5$. Note that the question asks for one variable; solving for the other and reporting it is the usual slip. Divide the sum by the remaining coefficient.",
      "一个变量在两个方程中符号相反时，相加就能消去它。对 $x + y = 7$ 和 $x - y = 3$：$2x = 10$，所以 $x = 5$。注意题目问的是一个变量；解出另一个并报告它是常见的疏漏。要用和除以剩下的系数。",
    ),
    hardTip: t(
      "When one equation already gives $y$, replace $y$ in the other equation with that whole expression, solve for $x$, and substitute back. For $y = 2x + 1$ and $x + y = 10$: $3x + 1 = 10$, so $x = 3$ and $y = 7$. Stopping at $x$ misses a request for $y$.",
      "一个方程已经给出 $y$ 时，把另一个方程中的 $y$ 换成这个完整的表达式，解出 $x$，再代回去。对 $y = 2x + 1$ 和 $x + y = 10$：$3x + 1 = 10$，所以 $x = 3$，$y = 7$。停在 $x$ 上就没答到所问的 $y$。",
    ),
  },
  "act-exam-solving-systems-by-elimination": {
    intro: t(
      "A café sells $4$ muffins and $3$ teas for $18$ dollars, and $4$ muffins and $1$ tea for $14$ dollars. Subtracting cancels the muffins: $2$ teas cost $4$ dollars, so a tea is $2$ dollars. The ACT also asks for a sum like $x + y$.\n\nCheck: $4$ muffins then cost $14 - 2 = 12$ dollars, $3$ dollars each, and $4(3) + 3(2) = 18$.\n\nIn this lesson we add or subtract equations to cancel a variable, solve, and finish with the combination asked for.",
      "一家咖啡馆 $4$ 个松饼加 $3$ 杯茶卖 $18$ 美元，$4$ 个松饼加 $1$ 杯茶卖 $14$ 美元。相减消去松饼：$2$ 杯茶 $4$ 美元，每杯 $2$ 美元。ACT 还会问 $x + y$ 这样的和。\n\n检验：于是 $4$ 个松饼是 $14 - 2 = 12$ 美元，每个 $3$ 美元，而 $4(3) + 3(2) = 18$。\n\n本课我们把方程相加或相减消去一个变量，求解，并算出题目要的组合。",
    ),
    watch: t(
      "Subtracting a negative term adds it: $(2x + 3y) - (2x - 4y) = 7y$, not $-y$.",
      "减去一个负项等于加上它：$(2x + 3y) - (2x - 4y) = 7y$，而不是 $-y$。",
    ),
    hardWatch: t(
      "Finish the request after finding one variable: from $x = 3$ and $y = -2$, the value of $x + y$ is $1$, and $3$ alone does not answer it.",
      "求出一个变量后还要完成所问：由 $x = 3$，$y = -2$，$x + y$ 的值是 $1$，单独的 $3$ 并不是答案。",
    ),
    tip: t(
      "If a variable has the same coefficient in both equations, subtracting cancels it. Mind the sign when subtracting a negative term. For $3x + 2y = 12$ and $3x - y = 3$: $2y - (-y) = 3y$ and $3y = 9$, so $y = 3$. Writing $2y - y$ loses a term and gives the wrong value.",
      "一个变量在两个方程中系数相同时，相减就能消去它。减去负项时要注意符号。对 $3x + 2y = 12$ 和 $3x - y = 3$：$2y - (-y) = 3y$，$3y = 9$，所以 $y = 3$。写成 $2y - y$ 就少了一项，值也错了。",
    ),
    hardTip: t(
      "Cancel one variable, find the other, substitute back, and finish with whatever combination is requested. For $2x + 3y = 13$ and $5x - 3y = 1$: adding gives $7x = 14$, so $x = 2$, then $y = 3$ and $x + y = 5$. Answering with a single variable leaves the job incomplete.",
      "消去一个变量，求出另一个，代回去，最后算出所要求的组合。对 $2x + 3y = 13$ 和 $5x - 3y = 1$：相加得 $7x = 14$，所以 $x = 2$，然后 $y = 3$，$x + y = 5$。只答一个变量就没做完。",
    ),
  },
  "act-exam-determining-how-many-solutions-a-system-has": {
    intro: t(
      "Two delivery routes are drawn as lines $x + 2y = 6$ and $2x + 4y = 12$. The second is twice the first, so they are the same line and share every point. The ACT asks how many solutions a system has or which value makes it have none.\n\nCheck: $(6, 0)$ and $(0, 3)$ satisfy both equations.\n\nIn this lesson we scale one equation to compare with the other and read off one, none or infinitely many solutions.",
      "两条送货路线画成直线 $x + 2y = 6$ 和 $2x + 4y = 12$。第二个方程是第一个的两倍，所以它们是同一条直线，所有点都是公共点。ACT 会问方程组有几个解，或参数取何值时无解。\n\n检验：$(6, 0)$ 和 $(0, 3)$ 都满足两个方程。\n\n本课我们把一个方程放大来和另一个比较，判断有一个、没有还是无穷多个解。",
    ),
    watch: t(
      "Scale the whole equation, right side included: $3x + y = 4$ times $2$ is $6x + 2y = 8$, so $6x + 2y = 4$ is parallel, with no solution.",
      "放大时要连右边一起乘：$3x + y = 4$ 乘以 $2$ 是 $6x + 2y = 8$，所以 $6x + 2y = 4$ 与它平行，无解。",
    ),
    hardWatch: t(
      "Equal slopes alone are not enough; the intercepts must differ: $y = 2x + 3$ and $3y = 6x + 9$ have the same slope and the same intercept, so they are one line.",
      "只有斜率相等还不够，截距必须不同：$y = 2x + 3$ 与 $3y = 6x + 9$ 斜率和截距都相同，是同一条直线。",
    ),
    tip: t(
      "Compare the equations by scaling one to match the other. If everything matches, they are the same line with infinitely many solutions. If only the variable side matches, the lines are parallel with none. For $2x + y = 5$: the partner $4x + 2y = 10$ gives infinitely many, and $4x + 2y = 7$ gives none.",
      "把一个方程放大来与另一个比较。如果全部相同，就是同一条直线，有无穷多解。如果只有变量部分相同，就是平行线，无解。对 $2x + y = 5$：配上 $4x + 2y = 10$ 有无穷多解，配上 $4x + 2y = 7$ 无解。",
    ),
    hardTip: t(
      "No solution means parallel lines: equal slopes and different intercepts. Put both in $y = mx + b$ form, then match the slopes. For $y = 4x + 1$ and $2y = mx + 9$: the second has slope $\\frac{m}{2}$, so $m = 8$, and the intercepts differ. Forgetting to divide by $2$ gives the trap value.",
      "无解意味着平行线：斜率相等，截距不同。把两者都写成 $y = mx + b$ 的形式，再令斜率相等。对 $y = 4x + 1$ 和 $2y = mx + 9$：第二条的斜率是 $\\frac{m}{2}$，所以 $m = 8$，截距确实不同。忘了除以 $2$ 就落入陷阱。",
    ),
  },
  "act-exam-modeling-word-problems-with-systems": {
    intro: t(
      "A bake sale sold $40$ items, cookies at $2$ dollars and pies at $5$ dollars, for $110$ dollars. With $p$ pies, $2(40 - p) + 5p = 110$ gives $p = 10$. The ACT also sets up two purchases whose sum gives a combined price at once.\n\nCheck: $30$ cookies and $10$ pies make $60 + 50 = 110$ dollars.\n\nIn this lesson we turn a count and a total value into equations and look for shortcuts that answer the question directly.",
      "一次义卖共卖出 $40$ 件，饼干每件 $2$ 美元，馅饼每件 $5$ 美元，收入 $110$ 美元。设馅饼 $p$ 件，$2(40 - p) + 5p = 110$，得 $p = 10$。ACT 还会给出两笔购买，相加后直接得到组合价格。\n\n检验：$30$ 件饼干和 $10$ 件馅饼共 $60 + 50 = 110$ 美元。\n\n本课我们把数量和总价写成方程，并寻找能直接回答问题的捷径。",
    ),
    watch: t(
      "Answer for the item asked about: if $p = 10$ pies were sold, the $30$ cookies are the other count, and choosing it answers a different question.",
      "要回答题目问的那种东西：若卖出馅饼 $p = 10$ 件，那么 $30$ 是饼干的件数，选它就答错了问题。",
    ),
    hardWatch: t(
      "The sum of the two sales must still be divided: $4s + 4c = 36$ gives $s + c = 9$, and $36$ is the price of four of each.",
      "两笔相加后还要相除：$4s + 4c = 36$ 得 $s + c = 9$，$36$ 是四套的价钱。",
    ),
    tip: t(
      "Two totals give two facts: one counts items, and one counts value. Use the first to write one count as total minus the other, then insert it in the value equation. With $50$ tickets at $10$ and $4$ dollars totalling $350$ dollars: $10a + 4(50 - a) = 350$, so $a = 25$.",
      "两个总数给出两个事实：一个数物品，一个算价值。用第一个把一种数量写成总数减另一种，再代入价值方程。$50$ 张票，单价 $10$ 和 $4$ 美元，共 $350$ 美元：$10a + 4(50 - a) = 350$，所以 $a = 25$。",
    ),
    hardTip: t(
      "Look for a shortcut before solving. When two equations swap their coefficients, adding them gives equal coefficients, and dividing yields the sum directly. From $3p + 2q = 18$ and $2p + 3q = 17$: $5p + 5q = 35$, so one of each costs $7$. Finding each price also works, but it takes longer.",
      "求解之前先找捷径。两个方程的系数对调时，相加后系数相等，再除一下就直接得到和。由 $3p + 2q = 18$ 和 $2p + 3q = 17$：$5p + 5q = 35$，所以各一件共 $7$。分别求出单价也行，但更费时间。",
    ),
  },
  "act-exam-using-a-system-solution": {
    intro: t(
      "A rectangle's length and width add to $12$ and differ by $4$, and the ACT asks for $L^2 - W^2$. Since $L^2 - W^2 = (L + W)(L - W)$, the answer is $12 \\times 4 = 48$, with no need for $L$ or $W$.\n\nCheck: $L = 8$ and $W = 4$, and $64 - 16 = 48$.\n\nIn this lesson we spot the structure of the requested expression and get it straight from the given equations.",
      "一个长方形的长与宽之和为 $12$，之差为 $4$，ACT 问 $L^2 - W^2$。因为 $L^2 - W^2 = (L + W)(L - W)$，答案是 $12 \\times 4 = 48$，不必求出 $L$ 或 $W$。\n\n检验：$L = 8$，$W = 4$，而 $64 - 16 = 48$。\n\n本课我们看出所求式子的结构，直接由已知方程得到它。",
    ),
    watch: t(
      "$x^2 - y^2$ is not $(x - y)^2$: with $x + y = 10$ and $x - y = 2$, $x^2 - y^2 = 20$ while $(x - y)^2 = 4$.",
      "$x^2 - y^2$ 不等于 $(x - y)^2$：$x + y = 10$，$x - y = 2$ 时，$x^2 - y^2 = 20$，而 $(x - y)^2 = 4$。",
    ),
    hardWatch: t(
      "Divide by the common coefficient after adding: $3x + 2y = 17$ and $2x + 3y = 13$ add to $5x + 5y = 30$, so $x + y = 6$, not $30$.",
      "相加后要除以公共系数：$3x + 2y = 17$ 与 $2x + 3y = 13$ 相加得 $5x + 5y = 30$，所以 $x + y = 6$，而不是 $30$。",
    ),
    tip: t(
      "Recognize the structure first: a difference of squares factors as $x^2 - y^2 = (x + y)(x - y)$, so multiply the two given values. If $x + y = 7$ and $x - y = 3$, then $x^2 - y^2 = 21$. Squaring the given numbers separately is a trap, and you need not find $x$ or $y$.",
      "先识别结构：平方差可分解为 $x^2 - y^2 = (x + y)(x - y)$，所以把两个给定的值相乘。若 $x + y = 7$，$x - y = 3$，则 $x^2 - y^2 = 21$。把给定的数分别平方是陷阱，也不必求出 $x$ 或 $y$。",
    ),
    hardTip: t(
      "When the requested combination has equal coefficients, add the equations to get them, then divide. From $3x + y = 14$ and $x + 3y = 10$: adding gives $4x + 4y = 24$, so $x + y = 6$. Forgetting to divide by the common coefficient leaves the sum of the two right sides.",
      "所求组合的系数相等时，把方程相加得到相等的系数，再相除。由 $3x + y = 14$ 和 $x + 3y = 10$：相加得 $4x + 4y = 24$，所以 $x + y = 6$。忘了除以公共系数，就停在两个右边之和上了。",
    ),
  },
  "act-exam-factoring-quadratic-expressions": {
    intro: t(
      "A tile layout has area $x^2 + 5x - 14$, and the ACT asks which expression is one of its side lengths. Two numbers that multiply to $-14$ and add to $5$ are $7$ and $-2$, so $x^2 + 5x - 14 = (x + 7)(x - 2)$.\n\nCheck: at $x = 3$ the area is $9 + 15 - 14 = 10$, and $(10)(1) = 10$.\n\nIn this lesson we factor quadratics by finding the pair of numbers behind the middle and last terms, with a leading coefficient or without one.",
      "一块瓷砖拼图的面积为 $x^2 + 5x - 14$，ACT 问哪个式子是它的一条边长。积为 $-14$、和为 $5$ 的两个数是 $7$ 和 $-2$，所以 $x^2 + 5x - 14 = (x + 7)(x - 2)$。\n\n检验：$x = 3$ 时面积为 $9 + 15 - 14 = 10$，而 $(10)(1) = 10$。\n\n本课我们找出中间项与常数项背后的那对数来分解二次式，首项系数可以是 $1$，也可以不是。",
    ),
    watch: t(
      "A negative constant means the two numbers have opposite signs: $x^2 - 3x - 10 = (x - 5)(x + 2)$, not $(x - 5)(x - 2)$, whose constant is $+10$.",
      "常数项为负，说明两个数异号：$x^2 - 3x - 10 = (x - 5)(x + 2)$，而不是常数项为 $+10$ 的 $(x - 5)(x - 2)$。",
    ),
    hardWatch: t(
      "With a leading coefficient, the number next to $x$ in the other factor is multiplied: $(3x + 2)(x + 4) = 3x^2 + 14x + 8$, since $3 \\times 4 + 2 = 14$, not $3x^2 + 6x + 8$.",
      "有首项系数时，另一个因式中的数要乘上它：$(3x + 2)(x + 4) = 3x^2 + 14x + 8$，因为 $3 \\times 4 + 2 = 14$，而不是 $3x^2 + 6x + 8$。",
    ),
    tip: t(
      "For $x^2 + bx + c$, find two numbers whose product is $c$ and whose sum is $b$. For $x^2 + 2x - 15$: $5$ and $-3$ work, so it factors as $(x + 5)(x - 3)$. A negative product means the numbers have opposite signs. Check the sum to choose the signs correctly.",
      "对 $x^2 + bx + c$，找两个数，积为 $c$，和为 $b$。对 $x^2 + 2x - 15$：$5$ 和 $-3$ 符合，所以分解为 $(x + 5)(x - 3)$。积为负时两个数异号。用和来确定符号。",
    ),
    hardTip: t(
      "With a leading coefficient above $1$, expand the pattern and match terms: $(2x + m)(x + n)$ has an $x$ coefficient of $2n + m$ and a constant of $mn$. For $2x^2 + 7x + 3$: $m = 1$ and $n = 3$ fit, since $6 + 1 = 7$. Multiply the outer term by the leading coefficient.",
      "首项系数大于 $1$ 时，展开模式再对应各项：$(2x + m)(x + n)$ 的 $x$ 系数是 $2n + m$，常数是 $mn$。对 $2x^2 + 7x + 3$：$m = 1$，$n = 3$ 符合，因为 $6 + 1 = 7$。外侧的项要乘上首项系数。",
    ),
  },
  "act-exam-using-factors-of-a-quadratic": {
    intro: t(
      "A ball's path is $h = (t - 1)(t - 6)$ below a ledge, and the question asks when $h$ is $0$. A product is $0$ only when a factor is, so $t = 1$ or $t = 6$. Other questions give one factor and ask for a missing coefficient.\n\nCheck: at $t = 6$, $(5)(0) = 0$.\n\nIn this lesson we read zeros from factors and use a known factor to find the rest of a quadratic.",
      "一个球相对于台面的高度为 $h = (t - 1)(t - 6)$，题目问 $h$ 何时为 $0$。乘积为 $0$ 当且仅当某个因式为 $0$，所以 $t = 1$ 或 $t = 6$。另一些题给出一个因式，求缺少的系数。\n\n检验：$t = 6$ 时 $(5)(0) = 0$。\n\n本课我们从因式读出零点，并用已知因式求出二次式的其余部分。",
    ),
    watch: t(
      "The zero of $x + 4$ is $-4$, not $4$: $(x + 4)(x - 2) = 0$ at $x = -4$ and $x = 2$.",
      "$x + 4$ 的零点是 $-4$，不是 $4$：$(x + 4)(x - 2) = 0$ 的解是 $x = -4$ 和 $x = 2$。",
    ),
    hardWatch: t(
      "The $x$ coefficient is minus the sum of the zeros: zeros $3$ and $-5$ give $x^2 + 2x - 15$, so $k = 2$, not $-2$.",
      "$x$ 的系数是两零点之和的相反数：零点 $3$ 与 $-5$ 给出 $x^2 + 2x - 15$，所以 $k = 2$，不是 $-2$。",
    ),
    tip: t(
      "A product is $0$ only when a factor is $0$, so set each factor to $0$ and solve. In $(x + 4)(x - 2) = 0$: $x = -4$ or $x = 2$. Copying the numbers inside without reversing their signs gives the wrong pair, which is a frequent option.",
      "乘积为 $0$ 只在某个因式为 $0$ 时成立，所以令每个因式为 $0$ 并求解。在 $(x + 4)(x - 2) = 0$ 中：$x = -4$ 或 $x = 2$。照抄括号内的数而不反转符号，得到的一对就错了，这是常见选项。",
    ),
    hardTip: t(
      "If one factor is known, find the other from the constant: the two constants multiply to it. For $x - 2$ a factor of $x^2 + kx - 10$: the other factor is $x + 5$, and the middle coefficient is $k = 5 - 2 = 3$. Alternatively, substitute $x = 2$, which must make the expression $0$.",
      "已知一个因式时，由常数求另一个：两个常数之积等于它。$x - 2$ 是 $x^2 + kx - 10$ 的因式：另一个因式是 $x + 5$，中间系数 $k = 5 - 2 = 3$。也可以代入 $x = 2$，它必须使这个表达式为 $0$。",
    ),
  },
  "act-exam-solving-perfect-square-equations": {
    intro: t(
      "A square patio is extended by $3$ feet on each side's length, and the new area is $64$ square feet: $(x + 3)^2 = 64$. Taking square roots gives $x + 3 = 8$ or $x + 3 = -8$, so $x = 5$ or $x = -11$.\n\nCheck: $(5 + 3)^2 = 64$ and $(-11 + 3)^2 = 64$.\n\nIn this lesson we solve equations whose left side is a square, keeping both roots, and spot squares written out in full.",
      "一块正方形露台的边长加长 $3$ 英尺后，面积为 $64$ 平方英尺：$(x + 3)^2 = 64$。两边开方得 $x + 3 = 8$ 或 $x + 3 = -8$，所以 $x = 5$ 或 $x = -11$。\n\n检验：$(5 + 3)^2 = 64$，$(-11 + 3)^2 = 64$。\n\n本课我们解左边是平方式的方程，保留两个根，并识别展开写出的完全平方。",
    ),
    watch: t(
      "Both roots count: $(x - 2)^2 = 9$ gives $x = 5$ and also $x = -1$, since $(-1 - 2)^2 = 9$.",
      "两个根都要算：$(x - 2)^2 = 9$ 得 $x = 5$，还有 $x = -1$，因为 $(-1 - 2)^2 = 9$。",
    ),
    hardWatch: t(
      "$x^2 - 8x + 16$ is $(x - 4)^2$, so $x^2 - 8x + 16 = 25$ has solutions $9$ and $-1$, which add to $8$, not $10$.",
      "$x^2 - 8x + 16$ 是 $(x - 4)^2$，所以 $x^2 - 8x + 16 = 25$ 的解是 $9$ 和 $-1$，和为 $8$，不是 $10$。",
    ),
    tip: t(
      "Taking the square root of both sides gives two cases, plus and minus. For $(x + 1)^2 = 9$: $x + 1 = \\pm 3$, so $x$ is $2$ or $-4$. Then pick what the question wants, such as the greater. Taking only the positive root may miss a solution.",
      "两边开平方得到正负两种情况。对 $(x + 1)^2 = 9$：$x + 1 = \\pm 3$，所以 $x$ 是 $2$ 或 $-4$。再按题目要求选择，比如较大的那个。只取正根可能会漏解。",
    ),
    hardTip: t(
      "First recognize a perfect square trinomial on the left, and rewrite it as a square. So $x^2 - 4x + 4 = 9$ becomes $(x - 2)^2 = 9$, with $x = 2 \\pm 3$. The two roots sum to $2(2) = 4$, since the plus and minus cancel. Moving the $9$ across also works, but it takes longer.",
      "先识别左边的完全平方三项式，把它改写成平方。所以 $x^2 - 4x + 4 = 9$ 变为 $(x - 2)^2 = 9$，$x = 2 \\pm 3$。两根之和是 $2(2) = 4$，因为正负抵消了。把 $9$ 移过去也行，但更费时间。",
    ),
  },
  "act-exam-solving-quadratic-equations-by-factoring": {
    intro: t(
      "A rectangle is $5$ feet longer than it is wide and has area $36$ square feet: $w(w + 5) = 36$, or $w^2 + 5w - 36 = 0$. It factors as $(w + 9)(w - 4) = 0$, and a width must be positive, so $w = 4$.\n\nCheck: $4 \\times 9 = 36$.\n\nIn this lesson we set a quadratic equal to $0$, factor it, and keep the root the question asks for.",
      "一个长方形的长比宽多 $5$ 英尺，面积为 $36$ 平方英尺：$w(w + 5) = 36$，即 $w^2 + 5w - 36 = 0$。分解为 $(w + 9)(w - 4) = 0$，宽必须为正，所以 $w = 4$。\n\n检验：$4 \\times 9 = 36$。\n\n本课我们把二次方程化为等于 $0$，分解后取题目要求的根。",
    ),
    watch: t(
      "Move everything to one side first: $x^2 + x = 12$ is $(x + 4)(x - 3) = 0$, while factoring $x^2 + x$ as $x(x + 1) = 12$ leads nowhere.",
      "先把所有项移到一边：$x^2 + x = 12$ 即 $(x + 4)(x - 3) = 0$；若写成 $x(x + 1) = 12$ 就无从下手。",
    ),
    hardWatch: t(
      "A word problem keeps only the root that makes sense: $w^2 + 2w - 24 = 0$ gives $w = 4$ or $w = -6$, and a width of $-6$ feet is impossible.",
      "应用题只保留有意义的根：$w^2 + 2w - 24 = 0$ 得 $w = 4$ 或 $w = -6$，宽不可能是 $-6$ 英尺。",
    ),
    tip: t(
      "A quadratic must equal $0$ before you factor, so move every term to one side first. For $x^2 + 3x = 28$: $x^2 + 3x - 28 = 0$, which is $(x + 7)(x - 4) = 0$. The positive root is $4$. Factoring $x(x + 3) = 28$ and setting pieces to $28$ is the invalid move.",
      "二次方程要先等于 $0$ 才能分解，所以先把所有项移到一边。对 $x^2 + 3x = 28$：$x^2 + 3x - 28 = 0$，即 $(x + 7)(x - 4) = 0$。正根是 $4$。分解成 $x(x + 3) = 28$ 再令各部分等于 $28$ 是错误的做法。",
    ),
    hardTip: t(
      "Turn the description into a quadratic: width times length equals area, then move the area across and factor. With length $3$ more than width and area $40$: $w(w + 3) = 40$, so $(w - 5)(w + 8) = 0$. Reject the negative root, because a length must be positive. Thus $w = 5$.",
      "把描述变成二次方程：宽乘长等于面积，再把面积移过去并分解。长比宽多 $3$、面积 $40$：$w(w + 3) = 40$，所以 $(w - 5)(w + 8) = 0$。负根舍去，因为长度必须为正。因此 $w = 5$。",
    ),
  },
  "act-exam-applying-the-quadratic-formula": {
    intro: t(
      "Some quadratics do not factor with whole numbers, like $x^2 + 3x - 2 = 0$. The formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ always works: here $\\frac{-3 \\pm \\sqrt{9 + 8}}{2} = \\frac{-3 \\pm \\sqrt{17}}{2}$.\n\nCheck: the two solutions add to $-3 = -\\frac{b}{a}$.\n\nIn this lesson we read $a$, $b$ and $c$ with their signs, compute the discriminant, and simplify the result.",
      "有些二次式不能用整数分解，例如 $x^2 + 3x - 2 = 0$。公式 $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ 总能用：这里得 $\\frac{-3 \\pm \\sqrt{9 + 8}}{2} = \\frac{-3 \\pm \\sqrt{17}}{2}$。\n\n检验：两解之和为 $-3 = -\\frac{b}{a}$。\n\n本课我们连同符号读出 $a$、$b$、$c$，计算判别式，并化简结果。",
    ),
    watch: t(
      "With $c$ negative, $-4ac$ is positive: for $2x^2 + x - 3$, $b^2 - 4ac = 1 + 24 = 25$, not $1 - 24$.",
      "$c$ 为负时，$-4ac$ 为正：对 $2x^2 + x - 3$，$b^2 - 4ac = 1 + 24 = 25$，而不是 $1 - 24$。",
    ),
    hardWatch: t(
      "Halving a root means halving the square root, not the number under it: $\\frac{\\sqrt{20}}{2} = \\frac{2\\sqrt{5}}{2} = \\sqrt{5}$, not $\\sqrt{10}$.",
      "根式减半是把平方根减半，不是把根号里的数减半：$\\frac{\\sqrt{20}}{2} = \\frac{2\\sqrt{5}}{2} = \\sqrt{5}$，不是 $\\sqrt{10}$。",
    ),
    tip: t(
      "Write the equation in standard form, read $a$, $b$ and $c$ with their signs, and insert them into $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. For $x^2 + 3x - 4 = 0$: the radicand is $9 + 16 = 25$, so $x = \\frac{-3 \\pm 5}{2}$, which is $1$ or $-4$. Dividing only the root by $2a$ is the trap.",
      "把方程写成标准形式，连同符号读出 $a$、$b$、$c$，代入 $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$。对 $x^2 + 3x - 4 = 0$：根号内是 $9 + 16 = 25$，所以 $x = \\frac{-3 \\pm 5}{2}$，即 $1$ 或 $-4$。只把根式除以 $2a$ 就是陷阱。",
    ),
    hardTip: t(
      "When the root is not a whole number, simplify and split the fraction to match the requested form. For $x^2 - 6x + 7 = 0$: the discriminant is $8$, so $x = \\frac{6 \\pm \\sqrt{8}}{2} = 3 \\pm \\sqrt{2}$, since $\\frac{\\sqrt{8}}{2} = \\sqrt{2}$. Reporting the discriminant itself skips the division.",
      "根不是整数时，要化简并拆开分数，以符合要求的形式。对 $x^2 - 6x + 7 = 0$：判别式是 $8$，所以 $x = \\frac{6 \\pm \\sqrt{8}}{2} = 3 \\pm \\sqrt{2}$，因为 $\\frac{\\sqrt{8}}{2} = \\sqrt{2}$。直接报告判别式就跳过了除法。",
    ),
  },
  "act-exam-using-the-discriminant": {
    intro: t(
      "A question asks how many times a parabola meets the $x$-axis, without asking where. The discriminant answers it: for $x^2 + 4x + 7 = 0$, $16 - 28 = -12 < 0$, so there are no real solutions. Other questions choose a constant so that there is exactly one.\n\nCheck: $x^2 + 4x + 7 = (x + 2)^2 + 3$, which is never below $3$.\n\nIn this lesson we compute $b^2 - 4ac$ and read its sign, and set it to $0$ to find a missing coefficient.",
      "一道题问抛物线与 $x$ 轴有几个交点，而不问在哪里。判别式就能回答：对 $x^2 + 4x + 7 = 0$，$16 - 28 = -12 < 0$，所以没有实数解。另一些题要求选一个常数，使方程恰有一个解。\n\n检验：$x^2 + 4x + 7 = (x + 2)^2 + 3$，永远不小于 $3$。\n\n本课我们计算 $b^2 - 4ac$ 并看它的符号，或令它为 $0$ 求出缺少的系数。",
    ),
    watch: t(
      "Square $b$ with its sign and multiply $4ac$ with all of its signs: $x^2 - 6x + 9$ gives $36 - 36 = 0$, one solution.",
      "$b$ 带符号平方，$4ac$ 带全部符号相乘：$x^2 - 6x + 9$ 得 $36 - 36 = 0$，一个解。",
    ),
    hardWatch: t(
      "Exactly one solution needs the discriminant to be $0$: for $9x^2 + 12x + c$, $144 - 36c = 0$ gives $c = 4$, not $c = 12$.",
      "恰有一解要求判别式为 $0$：对 $9x^2 + 12x + c$，$144 - 36c = 0$ 得 $c = 4$，不是 $c = 12$。",
    ),
    tip: t(
      "The discriminant $b^2 - 4ac$ counts the real solutions: positive gives two, zero gives one and negative gives none. For $x^2 + 6x + 9 = 0$: $36 - 36 = 0$, so one, while $x^2 + x + 1 = 0$ gives $-3$, so none. There is no need to solve the equation.",
      "判别式 $b^2 - 4ac$ 决定实数解的个数：正数有两个，零有一个，负数没有。对 $x^2 + 6x + 9 = 0$：$36 - 36 = 0$，有一个；而 $x^2 + x + 1 = 0$ 得 $-3$，没有。不必解方程。",
    ),
    hardTip: t(
      "Exactly one solution means the discriminant is $0$, so set it up with the unknown coefficient and solve. For $2x^2 + 8x + c = 0$: $64 - 8c = 0$, so $c = 8$. Forgetting the factor of $4$ in $4ac$ gives a value that is too large.",
      "恰有一个解意味着判别式为 $0$，所以把未知系数放进去再求解。对 $2x^2 + 8x + c = 0$：$64 - 8c = 0$，所以 $c = 8$。忘了 $4ac$ 中的因数 $4$，值就太大了。",
    ),
  },
  "act-exam-applying-vieta-s-formulas": {
    intro: t(
      "For $ax^2 + bx + c = 0$ the solutions add to $-\\frac{b}{a}$ and multiply to $\\frac{c}{a}$, so a question about their sum or product needs no solving. For $2x^2 - 6x - 8 = 0$ the product is $\\frac{-8}{2} = -4$.\n\nCheck: the equation is $2(x - 4)(x + 1) = 0$, and $4(-1) = -4$.\n\nIn this lesson we read sums and products from the coefficients and build other expressions, such as $r^2 + s^2$, from them.",
      "对 $ax^2 + bx + c = 0$，两解之和为 $-\\frac{b}{a}$，之积为 $\\frac{c}{a}$，所以问和或积的题不必解方程。对 $2x^2 - 6x - 8 = 0$，积为 $\\frac{-8}{2} = -4$。\n\n检验：方程即 $2(x - 4)(x + 1) = 0$，而 $4(-1) = -4$。\n\n本课我们从系数读出和与积，并由它们算出 $r^2 + s^2$ 等其他式子。",
    ),
    watch: t(
      "Divide by the leading coefficient: the solutions of $3x^2 - 9x + 6 = 0$ multiply to $\\frac{6}{3} = 2$, not $6$.",
      "要除以首项系数：$3x^2 - 9x + 6 = 0$ 的两解之积为 $\\frac{6}{3} = 2$，不是 $6$。",
    ),
    hardWatch: t(
      "$r^2 + s^2$ is $(r + s)^2 - 2rs$: with $r + s = 5$ and $rs = 6$ it is $25 - 12 = 13$, not $25$.",
      "$r^2 + s^2$ 等于 $(r + s)^2 - 2rs$：当 $r + s = 5$、$rs = 6$ 时为 $25 - 12 = 13$，不是 $25$。",
    ),
    tip: t(
      "For $ax^2 + bx + c = 0$, the solutions have product $\\frac{c}{a}$ and sum $-\\frac{b}{a}$, with no need to solve. For $2x^2 + 6x - 20 = 0$: the product is $-10$. Using $c$ alone ignores the leading coefficient, and the sign of $c$ must be kept.",
      "对 $ax^2 + bx + c = 0$，解的积是 $\\frac{c}{a}$，和是 $-\\frac{b}{a}$，不必求解。对 $2x^2 + 6x - 20 = 0$：积是 $-10$。只用 $c$ 就忽略了首项系数，$c$ 的符号也要保留。",
    ),
    hardTip: t(
      "A sum of squares comes from the identity $r^2 + s^2 = (r + s)^2 - 2rs$. Get the sum and product from the coefficients, then substitute. For $x^2 + 3x - 10 = 0$: the sum is $-3$ and the product is $-10$, so $9 + 20 = 29$. Squaring only the sum is the trap.",
      "平方和来自恒等式 $r^2 + s^2 = (r + s)^2 - 2rs$。由系数得到和与积，再代入。对 $x^2 + 3x - 10 = 0$：和是 $-3$，积是 $-10$，所以 $9 + 20 = 29$。只把和平方就是陷阱。",
    ),
  },
  "act-exam-modeling-with-quadratic-equations": {
    intro: t(
      "Two numbers differ by $3$ and multiply to $40$: with the smaller $n$, $n(n + 3) = 40$, which factors as $(n - 5)(n + 8) = 0$, so $n = 5$. A thrown ball's height $h = -16t^2 + vt + h_0$ is another model the ACT uses, highest at $t = \\frac{v}{32}$.\n\nCheck: $5 \\times 8 = 40$ and $8 - 5 = 3$.\n\nIn this lesson we turn a description into a quadratic equation, solve it, and keep the answer the situation allows.",
      "两个数相差 $3$，积为 $40$：设较小的为 $n$，$n(n + 3) = 40$，分解为 $(n - 5)(n + 8) = 0$，所以 $n = 5$。抛出的球的高度 $h = -16t^2 + vt + h_0$ 也是 ACT 常用的模型，在 $t = \\frac{v}{32}$ 时最高。\n\n检验：$5 \\times 8 = 40$，$8 - 5 = 3$。\n\n本课我们把文字描述写成二次方程，求解，并保留情境允许的答案。",
    ),
    watch: t(
      "Answer the quantity asked for: if the smaller number is $5$ and the question asks for the larger, the answer is $8$.",
      "回答题目问的量：若较小的数是 $5$，而题目问较大的数，答案是 $8$。",
    ),
    hardWatch: t(
      "The peak is halfway between the times at the same height: $h = -16t^2 + 64t + 5$ is $5$ at $t = 0$ and $t = 4$, so the peak is at $t = 2$, not $t = 4$.",
      "最高点在等高的两个时刻正中：$h = -16t^2 + 64t + 5$ 在 $t = 0$ 与 $t = 4$ 时都是 $5$，所以最高点在 $t = 2$，不是 $t = 4$。",
    ),
    tip: t(
      "Let the smaller quantity be the variable, express the other in terms of it, and set their product equal to the given value. For a product of $63$ with one number $2$ greater: $n(n + 2) = 63$, so $(n - 7)(n + 9) = 0$ and $n = 7$. A negative root is rejected for positive whole numbers.",
      "设较小的量为变量，用它表示另一个量，令其积等于给定的值。积为 $63$、一个数比另一个大 $2$：$n(n + 2) = 63$，所以 $(n - 7)(n + 9) = 0$，$n = 7$。题目要求正整数，负根要舍去。",
    ),
    hardTip: t(
      "A height model opening downward peaks at its vertex, which occurs at $t = -\\frac{b}{2a}$. For $h = -16t^2 + 48t + 5$: $t = \\frac{48}{32} = \\frac{3}{2}$ seconds. The question asks when, so stop here; substituting would give the height instead. Setting $h = 0$ finds when the ball lands.",
      "开口向下的高度模型在顶点处最高，顶点在 $t = -\\frac{b}{2a}$。对 $h = -16t^2 + 48t + 5$：$t = \\frac{48}{32} = \\frac{3}{2}$ 秒。题目问的是何时，所以到此为止；代入得到的是高度。令 $h = 0$ 求的是落地时间。",
    ),
  },
  "act-exam-factoring-polynomials": {
    intro: t(
      "A cubic like $x^3 + 2x^2 - 9x - 18$ factors by grouping: $x^2(x + 2) - 9(x + 2) = (x + 2)(x^2 - 9) = (x + 2)(x - 3)(x + 3)$. Higher powers often hide a common factor and a difference of squares.\n\nCheck: at $x = 1$, $1 + 2 - 9 - 18 = -24$ and $(3)(-2)(4) = -24$.\n\nIn this lesson we group terms, pull out common factors, and finish with differences of squares, then count the zeros.",
      "像 $x^3 + 2x^2 - 9x - 18$ 这样的三次式可以分组分解：$x^2(x + 2) - 9(x + 2) = (x + 2)(x^2 - 9) = (x + 2)(x - 3)(x + 3)$。更高次的式子常藏着公因式和平方差。\n\n检验：$x = 1$ 时 $1 + 2 - 9 - 18 = -24$，而 $(3)(-2)(4) = -24$。\n\n本课我们分组、提公因式，再用平方差分解到底，然后数零点。",
    ),
    watch: t(
      "$x^2 - 16$ is $(x - 4)(x + 4)$, not $(x - 4)^2$, which is $x^2 - 8x + 16$.",
      "$x^2 - 16$ 是 $(x - 4)(x + 4)$，不是 $(x - 4)^2$；后者是 $x^2 - 8x + 16$。",
    ),
    hardWatch: t(
      "A repeated factor gives one distinct zero: $x^4 - 4x^2 = x^2(x - 2)(x + 2)$ has the $3$ distinct zeros $0$, $2$ and $-2$, not $4$.",
      "重复的因式只给出一个不同的零点：$x^4 - 4x^2 = x^2(x - 2)(x + 2)$ 有 $0$、$2$、$-2$ 三个不同零点，不是 $4$ 个。",
    ),
    tip: t(
      "Four terms suggest grouping: factor the first two and the last two so that a shared binomial appears. So $x^3 + 2x^2 - 9x - 18 = x^2(x + 2) - 9(x + 2) = (x + 2)(x^2 - 9)$. Then split the difference of squares: $(x + 2)(x - 3)(x + 3)$. Stopping early leaves it unfinished.",
      "四项式适合分组：分别从前两项和后两项提公因式，使共同的二项式出现。所以 $x^3 + 2x^2 - 9x - 18 = x^2(x + 2) - 9(x + 2) = (x + 2)(x^2 - 9)$。再把平方差拆开：$(x + 2)(x - 3)(x + 3)$。提前停下就没分解完。",
    ),
    hardTip: t(
      "Factor out the greatest common power first, then any difference of squares; finally count each different root once. So $2x^4 - 8x^3 = 2x^3(x - 4)$ has just the zeros $0$ and $4$, a count of $2$. A repeated factor gives one zero, so the exponent should not be added to the count.",
      "先提出最大的公共幂，再分解平方差；最后每个不同的根只数一次。所以 $2x^4 - 8x^3 = 2x^3(x - 4)$ 的零点只有 $0$ 和 $4$，共 $2$ 个。重复的因式只给出一个零点，所以指数不应计入个数。",
    ),
  },
  "act-exam-simplifying-rational-expressions": {
    intro: t(
      "A ratio of two areas, $\\frac{x^2 + 7x + 12}{x^2 + 5x + 6}$, simplifies once both are factored: $\\frac{(x + 3)(x + 4)}{(x + 3)(x + 2)} = \\frac{x + 4}{x + 2}$.\n\nCheck: at $x = 0$, $\\frac{12}{6} = 2 = \\frac{4}{2}$.\n\nIn this lesson we factor the top and bottom completely and cancel only whole factors they share.",
      "两个面积之比 $\\frac{x^2 + 7x + 12}{x^2 + 5x + 6}$ 在分子分母都分解后就能化简：$\\frac{(x + 3)(x + 4)}{(x + 3)(x + 2)} = \\frac{x + 4}{x + 2}$。\n\n检验：$x = 0$ 时 $\\frac{12}{6} = 2 = \\frac{4}{2}$。\n\n本课我们把分子分母完全分解，只约去它们共有的整个因式。",
    ),
    watch: t(
      "Terms that are added do not cancel: $\\frac{x + 4}{x + 2}$ is not $\\frac{4}{2}$; at $x = 2$ it is $\\frac{6}{4}$.",
      "相加的项不能约分：$\\frac{x + 4}{x + 2}$ 不等于 $\\frac{4}{2}$；$x = 2$ 时它是 $\\frac{6}{4}$。",
    ),
    hardWatch: t(
      "Factor a number out first: $\\frac{3x - 6}{x^2 - 4} = \\frac{3(x - 2)}{(x - 2)(x + 2)} = \\frac{3}{x + 2}$, and the factor left is $x + 2$, not $x - 2$.",
      "先提出数字因数：$\\frac{3x - 6}{x^2 - 4} = \\frac{3(x - 2)}{(x - 2)(x + 2)} = \\frac{3}{x + 2}$，剩下的因式是 $x + 2$，不是 $x - 2$。",
    ),
    tip: t(
      "Factor both the top and bottom, then cancel matching whole factors. So $\\frac{x^2 + 7x + 10}{x^2 + 5x + 6} = \\frac{(x + 2)(x + 5)}{(x + 2)(x + 3)} = \\frac{x + 5}{x + 3}$. Crossing out the $x^2$ terms, or the $x$ terms, is not valid, because only factors cancel, never terms.",
      "分子分母都分解，再约去相同的完整因式。所以 $\\frac{x^2 + 7x + 10}{x^2 + 5x + 6} = \\frac{(x + 2)(x + 5)}{(x + 2)(x + 3)} = \\frac{x + 5}{x + 3}$。划掉 $x^2$ 项或 $x$ 项是错的，因为只能约因式，不能约项。",
    ),
    hardTip: t(
      "Spot the common factor on top and a difference of squares on the bottom. So $\\frac{4x - 8}{x^2 - 4} = \\frac{4(x - 2)}{(x - 2)(x + 2)} = \\frac{4}{x + 2}$. Leaving a factor of $x + 2$ on top by mistake is a common slip, and the given condition guarantees that the cancelled factor is not zero.",
      "在分子上找公因数，在分母上找平方差。所以 $\\frac{4x - 8}{x^2 - 4} = \\frac{4(x - 2)}{(x - 2)(x + 2)} = \\frac{4}{x + 2}$。错把 $x + 2$ 留在分子上是常见的疏漏；给定的条件保证了约去的因式不为零。",
    ),
  },
  "act-exam-combining-rational-expressions": {
    intro: t(
      "Two pipes fill a tank in $x$ and $2x$ hours, and together they fill $\\frac{1}{x} + \\frac{1}{2x}$ of it each hour. Over the common denominator $2x$ that is $\\frac{2}{2x} + \\frac{1}{2x} = \\frac{3}{2x}$.\n\nCheck: at $x = 3$, $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2} = \\frac{3}{6}$.\n\nIn this lesson we rewrite fractions over a common denominator and add or subtract whole numerators.",
      "两根水管分别用 $x$ 小时和 $2x$ 小时注满一个水箱，同时打开每小时注满 $\\frac{1}{x} + \\frac{1}{2x}$。通分到 $2x$ 得 $\\frac{2}{2x} + \\frac{1}{2x} = \\frac{3}{2x}$。\n\n检验：$x = 3$ 时 $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2} = \\frac{3}{6}$。\n\n本课我们把分数通分，再把整个分子相加或相减。",
    ),
    watch: t(
      "Do not add tops and bottoms: $\\frac{2}{x} + \\frac{1}{3x} = \\frac{7}{3x}$, not $\\frac{3}{4x}$; at $x = 1$ that is $\\frac{7}{3}$.",
      "不能分子加分子、分母加分母：$\\frac{2}{x} + \\frac{1}{3x} = \\frac{7}{3x}$，不是 $\\frac{3}{4x}$；$x = 1$ 时它等于 $\\frac{7}{3}$。",
    ),
    hardWatch: t(
      "The minus sign reaches the whole second numerator: $\\frac{2}{x - 1} - \\frac{3}{x + 1}$ has numerator $2(x + 1) - 3(x - 1) = -x + 5$, not $-x - 1$.",
      "减号作用于第二个分子的全部：$\\frac{2}{x - 1} - \\frac{3}{x + 1}$ 的分子为 $2(x + 1) - 3(x - 1) = -x + 5$，不是 $-x - 1$。",
    ),
    tip: t(
      "Fractions need a common denominator before adding. If one denominator is a multiple of the other, scale only the simpler fraction. For $\\frac{5}{x} + \\frac{1}{2x}$: rewrite as $\\frac{10}{2x} + \\frac{1}{2x} = \\frac{11}{2x}$. Adding numerators and denominators straight across is not valid.",
      "分式相加前要通分。一个分母是另一个的倍数时，只需放大较简单的分式。对 $\\frac{5}{x} + \\frac{1}{2x}$：改写为 $\\frac{10}{2x} + \\frac{1}{2x} = \\frac{11}{2x}$。分子分母直接分别相加是错的。",
    ),
    hardTip: t(
      "With unrelated binomial denominators, the common denominator is their product, and each numerator gets multiplied by the other denominator. For $\\frac{4}{x - 1} - \\frac{2}{x + 1}$: the numerator is $4(x + 1) - 2(x - 1) = 2x + 6$, over $x^2 - 1$. The subtraction changes the sign of both terms in the second product.",
      "分母是不相关的二项式时，公分母是它们的积，每个分子都要乘另一个分母。对 $\\frac{4}{x - 1} - \\frac{2}{x + 1}$：分子是 $4(x + 1) - 2(x - 1) = 2x + 6$，分母是 $x^2 - 1$。减法会改变第二个乘积中两项的符号。",
    ),
  },
  "act-exam-solving-rational-equations": {
    intro: t(
      "A recipe ratio says $\\frac{x}{x + 6} = \\frac{2}{5}$. Cross-multiplying gives $5x = 2x + 12$, so $x = 4$.\n\nCheck: $\\frac{4}{10} = \\frac{2}{5}$, and the denominator is not $0$.\n\nIn this lesson we clear denominators by multiplying, solve the equation that is left, and make sure no denominator becomes $0$.",
      "一个配方比例为 $\\frac{x}{x + 6} = \\frac{2}{5}$。交叉相乘得 $5x = 2x + 12$，所以 $x = 4$。\n\n检验：$\\frac{4}{10} = \\frac{2}{5}$，分母不为 $0$。\n\n本课我们通过相乘去分母，解剩下的方程，并确认没有分母变成 $0$。",
    ),
    watch: t(
      "Multiply the whole binomial: $\\frac{x}{x + 6} = \\frac{2}{5}$ gives $5x = 2(x + 6) = 2x + 12$, not $5x = 2x + 6$.",
      "要乘整个二项式：$\\frac{x}{x + 6} = \\frac{2}{5}$ 得 $5x = 2(x + 6) = 2x + 12$，不是 $5x = 2x + 6$。",
    ),
    hardWatch: t(
      "Divide before you subtract: $\\frac{24}{x + 2} = 4$ gives $x + 2 = 6$ and $x = 4$, not $x + 2 = 20$.",
      "先除后减：$\\frac{24}{x + 2} = 4$ 得 $x + 2 = 6$，$x = 4$，而不是 $x + 2 = 20$。",
    ),
    tip: t(
      "With one fraction on each side, cross-multiply and treat the denominator as a whole group. For $\\frac{x}{x + 6} = \\frac{2}{5}$: $5x = 2(x + 6)$, so $3x = 12$ and $x = 4$. Multiplying only the $x$ in the group loses a term. Check that no denominator becomes $0$.",
      "两边各有一个分式时，交叉相乘，并把分母作为整体。对 $\\frac{x}{x + 6} = \\frac{2}{5}$：$5x = 2(x + 6)$，所以 $3x = 12$，$x = 4$。只乘这组中的 $x$ 就少了一项。检查分母不为 $0$。",
    ),
    hardTip: t(
      "Multiply both sides by the denominator to clear the fraction; then divide and subtract. For $\\frac{20}{x + 3} = 4$: $20 = 4(x + 3)$, so $x + 3 = 5$ and $x = 2$. Stopping at the value of the whole denominator is the slip. A solution making the denominator $0$ must be rejected.",
      "两边同乘分母以消去分式；再做除法和减法。对 $\\frac{20}{x + 3} = 4$：$20 = 4(x + 3)$，所以 $x + 3 = 5$，$x = 2$。停在整个分母的值上是疏漏。使分母为 $0$ 的解必须舍去。",
    ),
  },
  "act-exam-solving-square-root-equations": {
    intro: t(
      "A pendulum formula gives $\\sqrt{L - 2} = 3$. Squaring both sides gives $L - 2 = 9$, so $L = 11$.\n\nCheck: $\\sqrt{11 - 2} = \\sqrt{9} = 3$.\n\nIn this lesson we isolate the square root, square both sides, solve, and check the answer in the original equation.",
      "一个单摆公式给出 $\\sqrt{L - 2} = 3$。两边平方得 $L - 2 = 9$，所以 $L = 11$。\n\n检验：$\\sqrt{11 - 2} = \\sqrt{9} = 3$。\n\n本课我们先分离根式，再两边平方、求解，并在原方程中检验答案。",
    ),
    watch: t(
      "Square the other side, do not add to it: $\\sqrt{x - 5} = 4$ gives $x = 21$, not $9$.",
      "要把另一边平方，而不是直接相加：$\\sqrt{x - 5} = 4$ 得 $x = 21$，不是 $9$。",
    ),
    hardWatch: t(
      "Get the root alone before squaring: $2\\sqrt{x - 1} + 6 = 12$ gives $\\sqrt{x - 1} = 3$ and $x = 10$; squaring $2\\sqrt{x - 1} = 6$ as $x - 1 = 36$ gives $37$.",
      "平方前先让根式单独在一边：$2\\sqrt{x - 1} + 6 = 12$ 得 $\\sqrt{x - 1} = 3$，$x = 10$；若把 $2\\sqrt{x - 1} = 6$ 平方成 $x - 1 = 36$，就得到错误的 $37$。",
    ),
    tip: t(
      "To undo a square root, square both sides, then solve the linear equation. For $\\sqrt{x + 2} = 4$: $x + 2 = 16$, so $x = 14$. Substitute back to confirm. Doubling the right side instead of squaring it gives a wrong value, and so does forgetting the constant inside.",
      "要消去平方根，两边平方，再解线性方程。对 $\\sqrt{x + 2} = 4$：$x + 2 = 16$，所以 $x = 14$。代回去确认。把右边加倍而不是平方会得到错误的值，忘了根号内的常数也一样。",
    ),
    hardTip: t(
      "Isolate the root before squaring, because squaring a sum does not remove it. For $\\sqrt{x - 1} + 3 = 7$: $\\sqrt{x - 1} = 4$, so $x - 1 = 16$ and $x = 17$. Squaring term by term, without first moving the $3$, is the invalid step. Then check the result in the original.",
      "平方之前先孤立根式，因为对和平方并不能消去根号。对 $\\sqrt{x - 1} + 3 = 7$：$\\sqrt{x - 1} = 4$，所以 $x - 1 = 16$，$x = 17$。不先移走 $3$ 就逐项平方是错误步骤。然后代回原式检验。",
    ),
  },
  "act-exam-solving-absolute-value-equations": {
    intro: t(
      "A part must be within $0.5$ millimeters of $20$, and the edge cases solve $|x - 20| = 0.5$: $x = 20.5$ or $x = 19.5$. An absolute value equation splits into two cases whenever the other side is positive.\n\nCheck: both values are $0.5$ from $20$.\n\nIn this lesson we isolate the absolute value, solve both cases, and work with the pair of solutions.",
      "一个零件必须在 $20$ 毫米上下 $0.5$ 毫米以内，边界情况就是 $|x - 20| = 0.5$：$x = 20.5$ 或 $x = 19.5$。只要另一边为正，绝对值方程就分成两种情况。\n\n检验：两个值到 $20$ 的距离都是 $0.5$。\n\n本课我们分离绝对值，解两种情况，并处理这一对解。",
    ),
    watch: t(
      "There are two cases: $|x - 3| = 5$ gives $x = 8$ and also $x = -2$.",
      "有两种情况：$|x - 3| = 5$ 得 $x = 8$，还有 $x = -2$。",
    ),
    hardWatch: t(
      "The solutions of $|x + 4| = 6$ are $2$ and $-10$, centered at $-4$, so they add to $-8$, not $0$ or $8$.",
      "$|x + 4| = 6$ 的解是 $2$ 和 $-10$，以 $-4$ 为中心，所以和为 $-8$，不是 $0$ 或 $8$。",
    ),
    tip: t(
      "An equation $|x - a| = d$ says that $x$ is $d$ away from $a$, on either side. So $|x - 5| = 2$ has the solutions $3$ and $7$. Equivalently, split it into $x - 5 = 2$ and $x - 5 = -2$. Giving just one solution is the trap, as the bars allow both directions.",
      "方程 $|x - a| = d$ 表示 $x$ 到 $a$ 的距离为 $d$，两侧都可以。所以 $|x - 5| = 2$ 的解是 $3$ 和 $7$。等价地，拆成 $x - 5 = 2$ 和 $x - 5 = -2$。只给一个解就是陷阱，因为绝对值允许两个方向。",
    ),
    hardTip: t(
      "Isolate the bars by undoing the outside constant and coefficient, then split in two. For $2|x + 1| - 3 = 7$: $|x + 1| = 5$, so $x$ is $4$ or $-6$. Their sum is twice the centre: $2(-1) = -2$. Distributing the coefficient into the bars before isolating is the slip.",
      "消去外面的常数和系数，孤立绝对值，再拆成两种情况。对 $2|x + 1| - 3 = 7$：$|x + 1| = 5$，所以 $x$ 是 $4$ 或 $-6$。它们的和是中心的两倍：$2(-1) = -2$。孤立之前就把系数分配进绝对值是疏漏。",
    ),
  },
  "act-exam-writing-rate-and-earnings-models": {
    intro: t(
      "A phone plan costs $\\$20$ a month plus $\\$3$ per gigabyte. The fixed part is paid once and the rate is multiplied by the amount used: $C = 20 + 3g$. A supply that runs down works the same way with a minus sign.\n\nCheck: $4$ gigabytes cost $20 + 12 = 32$ dollars.\n\nIn this lesson we tell the starting amount from the rate and write the linear model for pay, cost or a supply that is used up.",
      "一个手机套餐每月 $\\$20$，另外每 GB 流量 $\\$3$。固定部分只付一次，单价乘以用量：$C = 20 + 3g$。逐渐用完的储量也是一样，只是用减号。\n\n检验：$4$ GB 花费 $20 + 12 = 32$ 美元。\n\n本课我们分清起始量与变化率，写出工资、费用或消耗储量的线性模型。",
    ),
    watch: t(
      "The rate goes with the variable: $\\$15$ a week plus $\\$9$ an hour is $15 + 9h$, not $9 + 15h$.",
      "变化率跟着变量走：每周 $\\$15$ 加每小时 $\\$9$ 是 $15 + 9h$，不是 $9 + 15h$。",
    ),
    hardWatch: t(
      "Something used up is subtracted: $500$ sheets used at $4$ a minute leave $S = 500 - 4m$, not $500 + 4m$.",
      "用掉的要减去：$500$ 张纸每分钟用 $4$ 张，剩 $S = 500 - 4m$，不是 $500 + 4m$。",
    ),
    tip: t(
      "Flat amounts appear once, and rates multiply the variable. A worker paid a flat $20$ dollars plus $12$ dollars per hour earns $20 + 12h$. Attaching the hours to the flat fee, or to both amounts, as $(20 + 12)h$, charges the fee repeatedly, which is the wrong model.",
      "固定金额只出现一次，费率要乘变量。固定报酬 $20$ 美元、每小时 $12$ 美元的工人，收入是 $20 + 12h$。把小时数放到固定费用上，或者放到两个金额上，写成 $(20 + 12)h$，就重复收了固定费用，模型错了。",
    ),
    hardTip: t(
      "When a supply shrinks, subtract rate times time from the starting amount. A roll with $200$ sheets using $5$ each minute leaves $S = 200 - 5m$. Reversing it, as $5m - 200$, starts from a negative amount. Check at $m = 0$: the formula should give the full supply.",
      "存量减少时，从初始量中减去速率乘时间。$200$ 张的纸卷每分钟用 $5$ 张，剩下 $S = 200 - 5m$。反过来写成 $5m - 200$，一开始就是负数。用 $m = 0$ 检查：公式应给出全部存量。",
    ),
  },
  "act-exam-expressing-related-quantities": {
    intro: t(
      "Mia has $3$ times as many stamps as Leo, and Leo has $4$ fewer than Ana. If Ana has $a$ stamps, Leo has $a - 4$ and Mia has $3(a - 4)$.\n\nCheck: with $a = 10$, Leo has $6$ and Mia $18$, and $3(10 - 4) = 18$.\n\nIn this lesson we build expressions one relation at a time, keeping parentheses around a quantity that is scaled.",
      "Mia 的邮票是 Leo 的 $3$ 倍，Leo 比 Ana 少 $4$ 张。若 Ana 有 $a$ 张，Leo 有 $a - 4$ 张，Mia 有 $3(a - 4)$ 张。\n\n检验：$a = 10$ 时 Leo 有 $6$ 张，Mia 有 $18$ 张，而 $3(10 - 4) = 18$。\n\n本课我们一次处理一个关系来写式子，被放大的量要加括号。",
    ),
    watch: t(
      "Three times the whole age needs parentheses: $3(y - 4)$ is $3y - 12$, not $3y - 4$.",
      "整个年龄的 $3$ 倍要加括号：$3(y - 4)$ 是 $3y - 12$，不是 $3y - 4$。",
    ),
    hardWatch: t(
      "A total includes every part: boxes of $n$ and $2n + 5$ pencils hold $3n + 5$ in all, not $2n + 5$.",
      "总数要包括每一部分：分别装 $n$ 支和 $2n + 5$ 支的两个盒子共有 $3n + 5$ 支，不是 $2n + 5$ 支。",
    ),
    tip: t(
      "Build from the known variable outward, one relation at a time. If Ben is $3$ years younger than Cal, whose age is $y$, then Ben is $y - 3$. If Ana is twice as old as Ben, Ana is $2(y - 3)$. Doubling only the $y$ forgets that the whole expression is multiplied.",
      "从已知变量出发，一次处理一个关系。Ben 比 Cal 小 $3$ 岁，Cal 的年龄是 $y$，则 Ben 是 $y - 3$。Ana 的年龄是 Ben 的两倍，则 Ana 是 $2(y - 3)$。只把 $y$ 加倍，就忘了要乘的是整个表达式。",
    ),
    hardTip: t(
      "Translate more than times as multiply first, then add: $5$ more than $2$ times $n$ is $2n + 5$. A total adds the original quantity as well. So the two groups together hold $n + 2n + 5 = 3n + 5$. Leaving out the first group, or writing $2(n + 5)$, misreads the phrase.",
      "“比几倍多”的翻译是先乘后加：比 $n$ 的 $2$ 倍多 $5$ 是 $2n + 5$。总数还要加上原来的量。所以两组共有 $n + 2n + 5 = 3n + 5$。漏掉第一组，或者写成 $2(n + 5)$，都是误读了这个说法。",
    ),
  },
  "act-exam-using-a-given-algebraic-model": {
    intro: t(
      "A taxi charges $C = 4 + 2m$ dollars for $m$ miles. For $7$ miles, $C = 4 + 2(7) = 18$. Other questions give the output and ask for the input: a $\\$24$ ride is $4 + 2m = 24$, so $m = 10$.\n\nCheck: $4 + 2(10) = 24$.\n\nIn this lesson we substitute into a given model in the right order, or solve it backward from a given output.",
      "一辆出租车行驶 $m$ 英里收费 $C = 4 + 2m$ 美元。$7$ 英里时 $C = 4 + 2(7) = 18$。另一些题给出结果，求输入：车费 $\\$24$ 即 $4 + 2m = 24$，所以 $m = 10$。\n\n检验：$4 + 2(10) = 24$。\n\n本课我们按正确的顺序代入所给模型，或由给定的结果倒推回去。",
    ),
    watch: t(
      "Multiply before adding: $C = 30 + 5h$ at $h = 4$ is $30 + 20 = 50$, not $35 \\times 4 = 140$.",
      "先乘后加：$C = 30 + 5h$ 在 $h = 4$ 时是 $30 + 20 = 50$，不是 $35 \\times 4 = 140$。",
    ),
    hardWatch: t(
      "Set the model equal to the given value: $H = 90 - 6t = 60$ gives $6t = 30$ and $t = 5$; the drop of $30$ is not the time.",
      "让模型等于给定值：$H = 90 - 6t = 60$ 得 $6t = 30$，$t = 5$；下降的 $30$ 不是时间。",
    ),
    tip: t(
      "Substitute the value given for the input variable, multiply, and then add the fixed part. With $C = 20 + 4h$ and $6$ hours: $C = 20 + 24 = 44$. Adding the $20$ and $4$ before multiplying charges the fee every hour, and this produces the expected wrong value.",
      "把给定的值代入输入变量，先乘，再加固定部分。$C = 20 + 4h$，$6$ 小时：$C = 20 + 24 = 44$。先把 $20$ 和 $4$ 相加再乘，就每小时都收了固定费用，这会得到预料中的错误值。",
    ),
    hardTip: t(
      "When the output is given, set the model equal to it and solve for the input. With $H = 90 - 5t$ and $H = 50$: $5t = 40$, so $t = 8$. Substituting the output in place of $t$ is the error. Check by computing the model at your answer.",
      "输出已给出时，令模型等于它，解出输入。$H = 90 - 5t$，$H = 50$：$5t = 40$，所以 $t = 8$。把输出代入 $t$ 的位置就错了。用你的答案代入模型来验算。",
    ),
  },
  "act-exam-modeling-perimeter-problems": {
    intro: t(
      "A pen is $4$ meters longer than it is wide and takes $40$ meters of fence. With width $w$, $2(w + w + 4) = 40$, so $2w + 4 = 20$ and $w = 8$.\n\nCheck: the pen is $8$ by $12$, and $2(8 + 12) = 40$.\n\nIn this lesson we write a perimeter from side lengths given in terms of one variable and solve for the side asked.",
      "一个围栏的长比宽多 $4$ 米，用了 $40$ 米栅栏。设宽为 $w$，$2(w + w + 4) = 40$，所以 $2w + 4 = 20$，$w = 8$。\n\n检验：围栏是 $8$ 乘 $12$，而 $2(8 + 12) = 40$。\n\n本课我们用一个变量表示各边，写出周长，再求题目问的那条边。",
    ),
    watch: t("Finish dividing: $2w = 18$ means $w = 9$, and $18$ is twice the width.", "要除完：$2w = 18$ 表示 $w = 9$，$18$ 是宽的两倍。"),
    hardWatch: t(
      "An isosceles triangle has two equal sides: equal sides $s$ and base $s + 3$ give perimeter $3s + 3$, not $2s + 3$.",
      "等腰三角形有两条相等的边：腰为 $s$、底为 $s + 3$ 时周长为 $3s + 3$，不是 $2s + 3$。",
    ),
    tip: t(
      "Write the length in terms of the width, then use $P = 2(\\ell + w)$. With length $3$ more than width and perimeter $30$: $2(2w + 3) = 30$, so $2w + 3 = 15$ and $w = 6$. Forgetting that there are two widths and two lengths gives an equation that is off by a factor of two.",
      "用宽表示长，再用 $P = 2(\\ell + w)$。长比宽多 $3$、周长 $30$：$2(2w + 3) = 30$，所以 $2w + 3 = 15$，$w = 6$。忘了有两条宽和两条长，方程就差了两倍。",
    ),
    hardTip: t(
      "An isosceles triangle has three sides to add: two equal sides, plus the base in terms of them. If the base is $4$ longer than each equal side and the perimeter is $25$: $s + s + (s + 4) = 25$, so $s = 7$. Dividing the whole perimeter by $3$ ignores the extra length.",
      "等腰三角形有三条边要相加：两条相等的边，再加用它们表示的底。底比每条腰长 $4$、周长 $25$：$s + s + (s + 4) = 25$，所以 $s = 7$。直接用周长除以 $3$，就忽略了多出来的长度。",
    ),
  },
  "act-exam-modeling-cost-problems": {
    intro: t(
      "Tickets cost $\\$8$ for students and $\\$12$ for adults, so $s$ student and $a$ adult tickets cost $8s + 12a$. If $5$ adult tickets were sold and $\\$124$ was taken in, then $8s + 60 = 124$ and $s = 8$.\n\nCheck: $8(8) + 12(5) = 64 + 60 = 124$.\n\nIn this lesson we price each kind of item separately, add the costs, and solve for an unknown count.",
      "学生票 $\\$8$，成人票 $\\$12$，所以 $s$ 张学生票和 $a$ 张成人票共 $8s + 12a$ 美元。若卖出 $5$ 张成人票，共收入 $\\$124$，则 $8s + 60 = 124$，$s = 8$。\n\n检验：$8(8) + 12(5) = 64 + 60 = 124$。\n\n本课我们对每种物品分别计价，把费用相加，并求出未知的数量。",
    ),
    watch: t(
      "Each price goes with its own item: $\\$3$ apples and $\\$5$ melons cost $3a + 5m$, not $8(a + m)$.",
      "每个价格对应自己的物品：$\\$3$ 的苹果和 $\\$5$ 的甜瓜共 $3a + 5m$，不是 $8(a + m)$。",
    ),
    hardWatch: t(
      "Take out the known part before dividing: $\\$70$ with $4$ binders at $\\$10$ leaves $\\$30$ for $\\$3$ pens, so $10$ pens, not $70 \\div 3$.",
      "先减去已知部分再除：共 $\\$70$，$4$ 个 $\\$10$ 的活页夹后剩 $\\$30$，买 $\\$3$ 的钢笔是 $10$ 支，不是 $70 \\div 3$。",
    ),
    tip: t(
      "Each price multiplies its own quantity, and the two costs add. With pencils at $3$ dollars and rulers at $8$ dollars, the total for $p$ pencils and $r$ rulers is $3p + 8r$. Multiplying the two costs together, or crossing the prices, gives a formula that does not reflect the purchase.",
      "每个单价乘自己的数量，两部分费用相加。铅笔 $3$ 美元、尺子 $8$ 美元，$p$ 支铅笔和 $r$ 把尺子总价是 $3p + 8r$。把两部分费用相乘，或者把单价弄混，得到的公式都不符合这次购买。",
    ),
    hardTip: t(
      "If one count is known, subtract its cost from the total, then divide what is left by the other price. A $50$-dollar bill with $4$ rulers at $8$ dollars leaves $18$ dollars, which buys $6$ pencils at $3$ dollars. Dividing the total by the price without first subtracting overcounts the items.",
      "一种数量已知时，从总价中减去它的费用，再用余额除以另一种单价。账单 $50$ 美元，$4$ 把 $8$ 美元的尺子，剩 $18$ 美元，可买 $6$ 支 $3$ 美元的铅笔。不先减就用总价除以单价，就数多了。",
    ),
  },
  "act-exam-modeling-related-quantity-problems": {
    intro: t(
      "A shelf holds $50$ books, and there are $2$ more than $3$ times as many novels as atlases. With $n$ atlases, $n + 3n + 2 = 50$, so $4n = 48$ and $n = 12$.\n\nCheck: $12$ atlases and $38$ novels make $50$.\n\nIn this lesson we name one quantity, write the others from it, and solve one equation for the total.",
      "一个书架有 $50$ 本书，小说比地图册的 $3$ 倍多 $2$ 本。设地图册 $n$ 本，$n + 3n + 2 = 50$，所以 $4n = 48$，$n = 12$。\n\n检验：$12$ 本地图册加 $38$ 本小说共 $50$ 本。\n\n本课我们设一个量，用它表示其余的量，再对总数列一个方程求解。",
    ),
    watch: t(
      "Count the named quantity once more in the total: $n$ and $3n + 2$ add to $4n + 2$, not $3n + 2$.",
      "总数里还要算上所设的量：$n$ 与 $3n + 2$ 之和是 $4n + 2$，不是 $3n + 2$。",
    ),
    hardWatch: t(
      "Consecutive even integers step by $2$: $e$, $e + 2$ and $e + 4$ with sum $48$ give $e = 14$, and the greatest is $18$, not $14$.",
      "连续偶数每次加 $2$：$e$、$e + 2$、$e + 4$ 之和为 $48$ 时 $e = 14$，最大的是 $18$，不是 $14$。",
    ),
    tip: t(
      "Let the variable be the group that everything else is measured from. Express the other group, then add them to the total. With $40$ items and one group $4$ more than twice the other: $n + 2n + 4 = 40$, so $3n = 36$ and $n = 12$. Using only $2n + 4$ ignores the base group.",
      "把其他量都以之为基准的那一组设为变量。表示出另一组，再相加等于总数。共 $40$ 件、一组比另一组的两倍多 $4$：$n + 2n + 4 = 40$，所以 $3n = 36$，$n = 12$。只用 $2n + 4$ 就忽略了基准组。",
    ),
    hardTip: t(
      "Consecutive even integers increase by $2$, so three of them are $e$, $e + 2$ and $e + 4$. A sum of $48$ gives $3e + 6 = 48$, so $e = 14$, and the greatest is $18$. Reading the question matters: it may want the largest, while $e$ is the smallest.",
      "连续偶数每次增加 $2$，所以三个数是 $e$、$e + 2$、$e + 4$。和为 $48$ 时，$3e + 6 = 48$，所以 $e = 14$，最大的是 $18$。看清题目很重要：它可能问最大的，而 $e$ 是最小的。",
    ),
  },
  "act-exam-writing-linear-models-from-data": {
    intro: t(
      "A table shows shipping costs of $\\$17$, $\\$21$, $\\$25$ for $1$, $2$, $3$ boxes. Each box adds $\\$4$, and $17 - 4 = 13$, so $y = 4x + 13$. The same line then predicts costs outside the table.\n\nCheck: $4(3) + 13 = 25$.\n\nIn this lesson we find the slope from the change in $y$, find the intercept from one row, and use the model to predict.",
      "一张表显示 $1$、$2$、$3$ 箱的运费分别是 $\\$17$、$\\$21$、$\\$25$。每多一箱加 $\\$4$，而 $17 - 4 = 13$，所以 $y = 4x + 13$。这条直线还能预测表外的费用。\n\n检验：$4(3) + 13 = 25$。\n\n本课我们由 $y$ 的变化求斜率，由一行数据求截距，再用模型作预测。",
    ),
    watch: t(
      "The intercept is the value at $x = 0$, not at the first row: rows $(2, 11)$ and $(3, 14)$ give $y = 3x + 5$, not $y = 3x + 11$.",
      "截距是 $x = 0$ 时的值，不是第一行的值：数据 $(2, 11)$、$(3, 14)$ 给出 $y = 3x + 5$，不是 $y = 3x + 11$。",
    ),
    hardWatch: t(
      "Move from a known point by the change in $x$: through $(2, 9)$ with slope $3$, the value at $x = 12$ is $9 + 3(10) = 39$, not $3(12) = 36$.",
      "从已知点出发，按 $x$ 的变化量移动：过 $(2, 9)$、斜率 $3$ 时，$x = 12$ 处的值为 $9 + 3(10) = 39$，不是 $3(12) = 36$。",
    ),
    tip: t(
      "The slope is the change in $y$ per step in $x$. The intercept then comes from any pair. In a table with $(1, 5)$, $(2, 8)$ and $(3, 11)$: the slope is $3$, and $5 = 3(1) + b$ gives $b = 2$. Test the equation on another row. Reading the first $y$ as the intercept fails unless $x$ starts at $0$.",
      "斜率是 $x$ 每变化一步时 $y$ 的变化。截距再由任意一对数得到。表中有 $(1, 5)$、$(2, 8)$、$(3, 11)$：斜率是 $3$，由 $5 = 3(1) + b$ 得 $b = 2$。用另一行检验方程。除非 $x$ 从 $0$ 开始，否则把第一个 $y$ 当作截距是不对的。",
    ),
    hardTip: t(
      "From two points, compute the slope and walk from a known point to the new input. Through $(2, 9)$ and $(5, 18)$, the slope is $3$; going to $x = 10$ moves $8$ units, so the prediction is $9 + 3(8) = 33$. Multiplying the slope by $10$ alone ignores the starting value.",
      "由两点求斜率，再从已知点走到新的输入。过 $(2, 9)$ 和 $(5, 18)$，斜率是 $3$；走到 $x = 10$ 移动了 $8$ 个单位，预测值是 $9 + 3(8) = 33$。只用斜率乘 $10$ 就忽略了起始值。",
    ),
  },
  "act-exam-evaluating-a-function": {
    intro: t(
      "If $f(x) = 2x^2 - 3x + 1$, then $f(-2)$ puts $-2$ in every place $x$ appears: $2(4) - 3(-2) + 1 = 8 + 6 + 1 = 15$. Other questions give an output and ask for the input.\n\nCheck: $2(-2)^2 = 8$ is positive, since a square is never negative.\n\nIn this lesson we substitute with parentheses, keep every sign, and solve backward when the output is given.",
      "若 $f(x) = 2x^2 - 3x + 1$，求 $f(-2)$ 就是把每个 $x$ 都换成 $-2$：$2(4) - 3(-2) + 1 = 8 + 6 + 1 = 15$。另一些题给出函数值，求输入。\n\n检验：$2(-2)^2 = 8$ 为正，因为平方不会是负数。\n\n本课我们带括号代入，保留每个符号，并在给出函数值时倒推求解。",
    ),
    watch: t(
      "Square the negative number with its sign: $(-3)^2 = 9$, so $x^2$ at $x = -3$ is $9$, not $-9$.",
      "负数连同符号一起平方：$(-3)^2 = 9$，所以 $x = -3$ 时 $x^2$ 是 $9$，不是 $-9$。",
    ),
    hardWatch: t(
      "$g(k) = 23$ is an equation for $k$: with $g(x) = 3x + 5$, $3k + 5 = 23$ gives $k = 6$, while $g(23) = 74$ answers a different question.",
      "$g(k) = 23$ 是关于 $k$ 的方程：$g(x) = 3x + 5$ 时 $3k + 5 = 23$ 得 $k = 6$；$g(23) = 74$ 回答的是另一个问题。",
    ),
    tip: t(
      "Replace every $x$ with the input, in parentheses, so that signs stay correct. For $f(x) = 2x^2 - x + 1$ at $-3$: $2(9) - (-3) + 1 = 22$. Without parentheses, the square loses its sign or the middle term goes wrong, and both produce the likely wrong options.",
      "把每个 $x$ 都换成输入，并加上括号，这样符号才对。$f(x) = 2x^2 - x + 1$ 在 $-3$ 处：$2(9) - (-3) + 1 = 22$。不加括号，平方就会丢了符号，或者中间项出错，这两种情况都会得到很可能的错误选项。",
    ),
    hardTip: t(
      "When the output is given, set the rule equal to it, and solve for the input; do not substitute the output for $x$. For $g(x) = 2x + 5$ with $g(k) = 17$: $2k = 12$, so $k = 6$. Evaluating $g(17)$ answers the opposite question.",
      "输出已给出时，令规则等于它，再解出输入；不要把输出代入 $x$。$g(x) = 2x + 5$，$g(k) = 17$：$2k = 12$，所以 $k = 6$。计算 $g(17)$ 就答了相反的问题。",
    ),
  },
  "act-exam-evaluating-function-compositions": {
    intro: t(
      "$f(g(2))$ is worked from the inside out. With $g(x) = 3x - 1$ and $f(x) = x^2 + 4$: $g(2) = 5$, then $f(5) = 29$.\n\nCheck: $f(g(x)) = (3x - 1)^2 + 4$, and at $x = 2$ that is $25 + 4 = 29$.\n\nIn this lesson we evaluate compositions from the inside out and write a composition as one expression.",
      "$f(g(2))$ 从里往外算。若 $g(x) = 3x - 1$，$f(x) = x^2 + 4$：$g(2) = 5$，再算 $f(5) = 29$。\n\n检验：$f(g(x)) = (3x - 1)^2 + 4$，$x = 2$ 时为 $25 + 4 = 29$。\n\n本课我们从里往外计算复合函数，并把复合函数写成一个式子。",
    ),
    watch: t(
      "The order matters: with the same $f$ and $g$, $g(f(2)) = g(8) = 23$, not $29$.",
      "顺序很重要：同样的 $f$ 与 $g$，$g(f(2)) = g(8) = 23$，不是 $29$。",
    ),
    hardWatch: t(
      "The outer coefficient multiplies the whole inner function: $g(x) = 4x - 3$ and $f(x) = 2x + 5$ give $g(f(x)) = 4(2x + 5) - 3 = 8x + 17$, not $8x + 2$.",
      "外层的系数乘以整个内层函数：$g(x) = 4x - 3$，$f(x) = 2x + 5$ 时 $g(f(x)) = 4(2x + 5) - 3 = 8x + 17$，不是 $8x + 2$。",
    ),
    tip: t(
      "Evaluate from the inside out: compute the inner function at the number, then feed the result to the outer one. With $f(x) = x^2 + 1$ and $g(x) = 2x - 1$: $g(3) = 5$, and $f(5) = 26$. Reversing the order, or multiplying the two values, gives wrong options.",
      "由内向外计算：先求内层函数在这个数处的值，再把结果代入外层函数。$f(x) = x^2 + 1$，$g(x) = 2x - 1$：$g(3) = 5$，$f(5) = 26$。顺序颠倒，或者把两个值相乘，都是错误选项。",
    ),
    hardTip: t(
      "For a formula, put the entire inner expression in place of $x$, in parentheses, then distribute and collect. With $f(x) = 2x + 3$ and $g(x) = 4x - 1$: $g(f(x)) = 4(2x + 3) - 1 = 8x + 11$. The letter on the outside is applied last, so the order matters here.",
      "求表达式时，把整个内层表达式放到 $x$ 的位置，加上括号，再展开合并。$f(x) = 2x + 3$，$g(x) = 4x - 1$：$g(f(x)) = 4(2x + 3) - 1 = 8x + 11$。外层的字母最后作用，所以顺序很重要。",
    ),
  },
  "act-exam-writing-function-rules-from-data": {
    intro: t(
      "A table lists $x = 0, 1, 2, 3$ with $y = 10, 7, 4, 1$. The value at $0$ is $10$ and each step subtracts $3$, so $y = -3x + 10$. When the steps are not equal, the rule is not linear, and squares are the next thing to try.\n\nCheck: $-3(2) + 10 = 4$.\n\nIn this lesson we read a rule from a table and test it on every row.",
      "一张表中 $x = 0, 1, 2, 3$ 对应 $y = 10, 7, 4, 1$。$x = 0$ 时为 $10$，每步减 $3$，所以 $y = -3x + 10$。若每步变化不相等，规则就不是线性的，下一步可以试平方。\n\n检验：$-3(2) + 10 = 4$。\n\n本课我们从表格读出规则，并在每一行上检验。",
    ),
    watch: t(
      "A falling table has a negative rate: $y = 12, 8, 4$ at $x = 0, 1, 2$ fits $y = -4x + 12$, not $y = 4x + 12$.",
      "递减的表格变化率为负：$x = 0, 1, 2$ 时 $y = 12, 8, 4$，符合 $y = -4x + 12$，不是 $y = 4x + 12$。",
    ),
    hardWatch: t(
      "A rule must fit every row: $y = 5, 7, 13, 23$ at $x = 0, 1, 2, 3$ fits $y = 2x^2 + 5$; the line $y = 6x + 5$ fits $x = 0$ and $x = 3$ but gives $11$ at $x = 1$.",
      "规则必须符合每一行：$x = 0, 1, 2, 3$ 时 $y = 5, 7, 13, 23$，符合 $y = 2x^2 + 5$；直线 $y = 6x + 5$ 符合 $x = 0$ 与 $x = 3$，但在 $x = 1$ 处给出 $11$。",
    ),
    tip: t(
      "Read the value at $x = 0$ as the constant, and the steady change between rows as the slope. For $y$ values $6$, $4$, $2$ at $x = 0$, $1$, $2$: the constant is $6$ and the slope is $-2$, so $y = -2x + 6$. A falling table needs a negative slope. Check every row.",
      "把 $x = 0$ 处的值当作常数，把行与行之间的固定变化当作斜率。$x = 0$、$1$、$2$ 时 $y$ 为 $6$、$4$、$2$：常数是 $6$，斜率是 $-2$，所以 $y = -2x + 6$。下降的表格需要负斜率。每一行都要检查。",
    ),
    hardTip: t(
      "If the first differences are not constant, check the differences of those differences; a constant value means a quadratic. The coefficient of $x^2$ is half of it. For $y$ values $3$, $5$, $11$, $21$: the first differences are $2$, $6$, $10$, the second difference is $4$, and the rule is $y = 2x^2 + 3$.",
      "一阶差不恒定时，检查差的差；恒定就说明是二次函数。$x^2$ 的系数是它的一半。$y$ 值为 $3$、$5$、$11$、$21$ 时：一阶差是 $2$、$6$、$10$，二阶差是 $4$，规则是 $y = 2x^2 + 3$。",
    ),
  },
  "act-exam-matching-functions-to-representations": {
    intro: t(
      "A graph shows a line crossing the $y$-axis at $-2$ and rising $3$ for each unit to the right, so its equation is $y = 3x - 2$. Reading the intercept and the slope from grid points matches a graph to its rule.\n\nCheck: the line passes through $(1, 1)$, and $3(1) - 2 = 1$.\n\nIn this lesson we read lines from graphs, match them to equations, and read values of a function from its graph.",
      "一幅图中的直线与 $y$ 轴交于 $-2$，每向右一个单位上升 $3$，所以方程为 $y = 3x - 2$。从格点读出截距和斜率，就能把图象与规则对应起来。\n\n检验：直线过 $(1, 1)$，而 $3(1) - 2 = 1$。\n\n本课我们从图象读出直线，与方程配对，并从图象读出函数值。",
    ),
    watch: t(
      "A line that falls to the right has a negative slope: falling $2$ per unit means $y = -2x + b$, not $y = 2x + b$.",
      "向右下降的直线斜率为负：每个单位下降 $2$ 表示 $y = -2x + b$，不是 $y = 2x + b$。",
    ),
    hardWatch: t(
      "$f(-3)$ is the height of the line above $x = -3$: for $y = 2x + 1$ it is $-5$, not $-3$, which is the input.",
      "$f(-3)$ 是直线在 $x = -3$ 处的高度：对 $y = 2x + 1$ 它是 $-5$，不是输入 $-3$。",
    ),
    tip: t(
      "Match a line by its $y$-intercept and slope. The intercept is where the line crosses the vertical axis, and the slope is rise over run between grid points. A line falling $2$ per $1$ to the right and crossing at $3$ is $y = -2x + 3$. A falling line needs a negative slope.",
      "用 $y$ 轴截距和斜率来匹配直线。截距是直线穿过竖直轴的位置，斜率是网格点之间的升高除以水平距离。向右每 $1$ 下降 $2$、在 $3$ 处穿过的直线是 $y = -2x + 3$。下降的直线需要负斜率。",
    ),
    hardTip: t(
      "To find $f(a)$ from a graph, go to $x = a$ on the horizontal axis and read the line's height. If the point falls beyond the grid, write the equation and substitute. For $y = -2x + 3$: $f(4) = -5$. Finding where $y$ equals the input is the opposite question.",
      "要从图象求 $f(a)$，在水平轴上找到 $x = a$，读出直线的高度。如果该点超出网格，就写出方程再代入。对 $y = -2x + 3$：$f(4) = -5$。求 $y$ 等于输入的位置是相反的问题。",
    ),
  },
  "act-exam-determining-rates-of-change": {
    intro: t(
      "A plant grows from $12$ cm on day $2$ to $27$ cm on day $7$. Its average growth is $\\frac{27 - 12}{7 - 2} = \\frac{15}{5} = 3$ cm per day. For a curve, the same quotient gives the average rate between two points.\n\nCheck: $12 + 3 \\times 5 = 27$.\n\nIn this lesson we divide the change in output by the change in input, for data and for functions.",
      "一株植物从第 $2$ 天的 $12$ 厘米长到第 $7$ 天的 $27$ 厘米。平均每天长 $\\frac{27 - 12}{7 - 2} = \\frac{15}{5} = 3$ 厘米。对曲线，同样的商给出两点之间的平均变化率。\n\n检验：$12 + 3 \\times 5 = 27$。\n\n本课我们用输出的变化除以输入的变化，处理数据和函数两种情形。",
    ),
    watch: t(
      "Divide by the time that passed: growing $15$ cm in $5$ days is $3$ cm per day, not $15$.",
      "要除以经过的时间：$5$ 天长 $15$ 厘米是每天 $3$ 厘米，不是 $15$。",
    ),
    hardWatch: t(
      "Use both ends: for $f(x) = x^2$ from $x = 1$ to $x = 4$, the rate is $\\frac{16 - 1}{3} = 5$, not $\\frac{16}{4} = 4$.",
      "两端都要用：$f(x) = x^2$ 从 $x = 1$ 到 $x = 4$ 的变化率为 $\\frac{16 - 1}{3} = 5$，不是 $\\frac{16}{4} = 4$。",
    ),
    tip: t(
      "Average rate is change in value over change in time: subtract both, then divide. A tree that is $12$ feet tall in year $1$ and $32$ feet tall in year $5$ grows $\\frac{20}{4} = 5$ feet per year. Dividing by the final year rather than the elapsed time is the trap.",
      "平均变化率是值的变化除以时间的变化：两者都相减，再相除。第 $1$ 年高 $12$ 英尺、第 $5$ 年高 $32$ 英尺的树，每年长 $\\frac{20}{4} = 5$ 英尺。除以最后的年份而不是经过的时间，就是陷阱。",
    ),
    hardTip: t(
      "For a function, compute the outputs at both ends, then use the same difference quotient. With $f(x) = x^2 + 2x$ from $1$ to $4$: $f(1) = 3$ and $f(4) = 24$, so the rate is $\\frac{21}{3} = 7$. A curve's rate depends on the interval, so reading a coefficient gives the wrong result.",
      "对函数来说，算出两端的输出，再用同样的差商。$f(x) = x^2 + 2x$ 从 $1$ 到 $4$：$f(1) = 3$，$f(4) = 24$，所以变化率是 $\\frac{21}{3} = 7$。曲线的变化率取决于区间，所以直接读系数会得到错误结果。",
    ),
  },
  "act-exam-finding-extreme-values-of-quadratics": {
    intro: t(
      "The cost of a run is $C = 3(x - 4)^2 + 7$ hundred dollars. The square is never negative and is $0$ at $x = 4$, so the least cost is $7$. In standard form, the vertex is at $x = -\\frac{b}{2a}$.\n\nCheck: $C(5) = 10$ and $C(3) = 10$ are both above $7$.\n\nIn this lesson we read minimum and maximum values from vertex form and find where they occur from standard form.",
      "一次生产的费用为 $C = 3(x - 4)^2 + 7$ 百美元。平方项不会为负，在 $x = 4$ 时为 $0$，所以最低费用为 $7$。在一般式中，顶点在 $x = -\\frac{b}{2a}$。\n\n检验：$C(5) = 10$，$C(3) = 10$，都大于 $7$。\n\n本课我们从顶点式读出最小值或最大值，并从一般式求出取得它的位置。",
    ),
    watch: t(
      "The question may ask for the value or for where it occurs: $2(x - 3)^2 + 5$ has minimum value $5$, reached at $x = 3$.",
      "题目可能问最值，也可能问取得最值的位置：$2(x - 3)^2 + 5$ 的最小值是 $5$，在 $x = 3$ 处取得。",
    ),
    hardWatch: t(
      "Divide by $2a$ with the sign of $a$: $y = -x^2 + 6x + 1$ peaks at $x = -\\frac{6}{2(-1)} = 3$, not $-3$ or $6$.",
      "除以 $2a$ 时带上 $a$ 的符号：$y = -x^2 + 6x + 1$ 在 $x = -\\frac{6}{2(-1)} = 3$ 处最高，不是 $-3$ 或 $6$。",
    ),
    tip: t(
      "In vertex form $a(x - h)^2 + k$ with $a > 0$, the square is at least $0$, so the minimum value is $k$, reached at $x = h$. For $3(x + 2)^2 - 7$, the minimum is $-7$. The input $-2$ is where it occurs, and quoting that instead is the trap.",
      "顶点式 $a(x - h)^2 + k$ 中，$a > 0$ 时平方至少为 $0$，所以最小值是 $k$，在 $x = h$ 处取得。对 $3(x + 2)^2 - 7$，最小值是 $-7$。输入 $-2$ 是取得它的位置，答成这个就是陷阱。",
    ),
    hardTip: t(
      "In standard form, the vertex lies at $x = -\\frac{b}{2a}$, and a negative leading coefficient makes it a maximum. For $y = -x^2 + 8x - 3$: $x = -\\frac{8}{2(-1)} = 4$. Ignore the constant term, which shifts only the height. Keep the negative in the denominator.",
      "标准形式中，顶点在 $x = -\\frac{b}{2a}$，首项系数为负时是最大值。对 $y = -x^2 + 8x - 3$：$x = -\\frac{8}{2(-1)} = 4$。忽略常数项，它只改变高度。分母中的负号要保留。",
    ),
  },
  "act-exam-locating-points-on-a-parabola": {
    intro: t(
      "A parabola is symmetric about its axis. If the axis is $x = 2$ and $(5, 9)$ is on the graph, then the point $3$ units to the left, $(-1, 9)$, is on it too. The axis also sits halfway between the $x$-intercepts.\n\nCheck: $5$ and $-1$ are both $3$ from $2$.\n\nIn this lesson we reflect points across the axis and use the intercepts to find the vertex.",
      "抛物线关于对称轴对称。若对称轴为 $x = 2$，且 $(5, 9)$ 在图象上，那么向左 $3$ 个单位的点 $(-1, 9)$ 也在图象上。对称轴还位于两个 $x$ 轴截距的正中。\n\n检验：$5$ 和 $-1$ 到 $2$ 的距离都是 $3$。\n\n本课我们把点关于对称轴作对称，并用截距找出顶点。",
    ),
    watch: t(
      "The reflected point keeps its height: across $x = 1$, the point $(4, 7)$ goes to $(-2, 7)$, not $(-2, -7)$.",
      "对称点的高度不变：关于 $x = 1$，点 $(4, 7)$ 对应 $(-2, 7)$，不是 $(-2, -7)$。",
    ),
    hardWatch: t(
      "The vertex lies on the axis halfway between the intercepts: intercepts $-1$ and $7$ put it at $x = 3$, where the value is the vertex height, not $0$.",
      "顶点在两截距正中的对称轴上：截距为 $-1$ 和 $7$ 时顶点在 $x = 3$，那里的值是顶点高度，不是 $0$。",
    ),
    tip: t(
      "A parabola is symmetric about its axis, so a point has a mirror image at the same height, the same distance on the other side. With axis $x = 2$ and a point $(5, 1)$: the point is $3$ to the right, so $(-1, 1)$ is on it too. Reflecting the $y$-coordinate is the slip.",
      "抛物线关于对称轴对称，所以一个点在另一侧相同距离处有一个高度相同的镜像点。对称轴 $x = 2$、点 $(5, 1)$：这点在右边 $3$ 处，所以 $(-1, 1)$ 也在抛物线上。把 $y$ 坐标对称过去是疏漏。",
    ),
    hardTip: t(
      "The axis lies halfway between the $x$-intercepts, and the vertex is on the axis. So the function's value at that midpoint is the vertex's $y$-coordinate. With intercepts $1$ and $5$ and a vertex height of $-8$: the axis is $x = 3$, so $f(3) = -8$. No equation is needed.",
      "对称轴在两个 $x$ 轴截距的正中间，顶点在对称轴上。所以函数在这个中点的值就是顶点的 $y$ 坐标。截距 $1$ 和 $5$、顶点高度 $-8$：对称轴是 $x = 3$，所以 $f(3) = -8$。不需要方程。",
    ),
  },
  "act-exam-transforming-quadratic-functions": {
    intro: t(
      "Moving the graph of $y = x^2$ right $2$ and up $5$ gives $y = (x - 2)^2 + 5$, with its vertex at $(2, 5)$. A shift inside the square moves the graph sideways, and a number outside moves it up or down.\n\nCheck: at $x = 2$, $y = 0 + 5 = 5$, the lowest point.\n\nIn this lesson we write shifted quadratics and follow the vertex as the graph moves.",
      "把 $y = x^2$ 的图象向右移 $2$、向上移 $5$，得 $y = (x - 2)^2 + 5$，顶点在 $(2, 5)$。平方里面的平移使图象左右移动，外面的数使它上下移动。\n\n检验：$x = 2$ 时 $y = 0 + 5 = 5$，是最低点。\n\n本课我们写出平移后的二次函数，并跟踪图象移动时的顶点。",
    ),
    watch: t(
      "Inside the square the sign is opposite to the move: left $3$ is $(x + 3)^2$, not $(x - 3)^2$.",
      "平方里面的符号与移动方向相反：向左 $3$ 是 $(x + 3)^2$，不是 $(x - 3)^2$。",
    ),
    hardWatch: t(
      "Read the vertex first, then move it: $y = (x - 1)^2 + 4$ has vertex $(1, 4)$, and moving right $2$ and up $3$ gives $(3, 7)$, not $(-1, 7)$.",
      "先读出顶点再移动：$y = (x - 1)^2 + 4$ 的顶点是 $(1, 4)$，向右移 $2$、向上移 $3$ 得 $(3, 7)$，不是 $(-1, 7)$。",
    ),
    tip: t(
      "A horizontal shift goes inside the square with the opposite sign, and a vertical shift goes outside with the natural sign. Moving $y = x^2$ by $2$ right and $5$ up gives $y = (x - 2)^2 + 5$. Writing $x - 2$ for a move left is the classic trap, since left means adding inside.",
      "水平平移写在平方里面，符号相反；竖直平移写在外面，符号不变。把 $y = x^2$ 向右移 $2$、向上移 $5$，得到 $y = (x - 2)^2 + 5$。向左移却写成 $x - 2$ 是典型陷阱，因为向左是在里面做加法。",
    ),
    hardTip: t(
      "This form names the vertex: $y = (x - h)^2 + k$ has vertex $(h, k)$. Read it, flipping the sign inside. Then right and up add to the coordinates, while left and down subtract. From $(x - 1)^2 + 6$, moving $5$ right and $2$ up reaches $(6, 8)$. Do not reuse the printed sign of $h$.",
      "这种形式直接给出顶点：$y = (x - h)^2 + k$ 的顶点是 $(h, k)$。读取时要把括号内的符号反过来。然后向右、向上就加到坐标上，向左、向下就减。从 $(x - 1)^2 + 6$ 向右移 $5$、向上移 $2$，到达 $(6, 8)$。不要照搬括号中 $h$ 的符号。",
    ),
  },
  "act-exam-evaluating-exponential-functions": {
    intro: t(
      "If $f(x) = 5 \\cdot 3^x$, then $f(2) = 5 \\cdot 9 = 45$: only the base $3$ is raised to the power. A colony that doubles every $4$ hours has doubled twice after $8$ hours.\n\nCheck: $f(0) = 5$, and multiplying by $3$ twice gives $45$.\n\nIn this lesson we evaluate exponential functions and count growth periods in a situation.",
      "若 $f(x) = 5 \\cdot 3^x$，则 $f(2) = 5 \\cdot 9 = 45$：只有底数 $3$ 取幂。每 $4$ 小时翻一番的菌落，$8$ 小时后翻了两番。\n\n检验：$f(0) = 5$，再乘两次 $3$ 得 $45$。\n\n本课我们计算指数函数的值，并在情境中数出增长周期的个数。",
    ),
    watch: t(
      "The power applies to the base only: $4 \\cdot 2^3 = 4 \\cdot 8 = 32$, not $8^3 = 512$.",
      "幂只作用于底数：$4 \\cdot 2^3 = 4 \\cdot 8 = 32$，不是 $8^3 = 512$。",
    ),
    hardWatch: t(
      "Count periods, not hours: $300$ bacteria doubling every $3$ hours reach $300 \\cdot 2^4 = 4800$ after $12$ hours, not $300 \\cdot 2^{12}$.",
      "数周期，不是数小时：$300$ 个细菌每 $3$ 小时翻一番，$12$ 小时后为 $300 \\cdot 2^4 = 4800$，不是 $300 \\cdot 2^{12}$。",
    ),
    tip: t(
      "The exponent applies only to the base right below it, so compute the power first, then multiply by the coefficient. For $f(x) = 5 \\cdot 3^x$ at $2$: $3^2 = 9$, so $f(2) = 45$. Multiplying $5 \\cdot 3$ first and then squaring gives $225$, which is the trap.",
      "指数只作用在紧邻它下方的底数上，所以先算幂，再乘系数。$f(x) = 5 \\cdot 3^x$ 在 $2$ 处：$3^2 = 9$，所以 $f(2) = 45$。先算 $5 \\cdot 3$ 再平方得到 $225$，这就是陷阱。",
    ),
    hardTip: t(
      "With repeated doubling, first count the doublings: elapsed time divided by the doubling period. Then multiply the start by $2$ to that power. A count of $50$ doubling every $3$ hours for $15$ hours doubles $5$ times, reaching $50 \\cdot 32 = 1{,}600$. Using the hours as the exponent, or multiplying by $2$ times the count, is wrong.",
      "反复翻倍时，先数翻倍次数：经过的时间除以翻倍周期。再用初始量乘 $2$ 的这个次方。初始 $50$、每 $3$ 小时翻倍、经过 $15$ 小时，翻倍 $5$ 次，达到 $50 \\cdot 32 = 1{,}600$。把小时数当作指数，或者乘上 $2$ 与次数的积，都是错的。",
    ),
  },
  "act-exam-constructing-exponential-models": {
    intro: t(
      "A savings account of $\\$2000$ grows $5\\%$ a year. Each year it keeps $100\\%$ and adds $5\\%$, a factor of $1.05$, so after $t$ years it holds $2000(1.05)^t$. A loss of $5\\%$ leaves $95\\%$, a factor of $0.95$.\n\nCheck: after one year, $2000 \\times 1.05 = 2100 = 2000 + 100$.\n\nIn this lesson we turn a percent change into a growth or decay factor and write the exponential model.",
      "一个 $\\$2000$ 的储蓄账户每年增长 $5\\%$。每年保留 $100\\%$ 再加 $5\\%$，因子为 $1.05$，所以 $t$ 年后有 $2000(1.05)^t$。减少 $5\\%$ 则剩 $95\\%$，因子为 $0.95$。\n\n检验：一年后 $2000 \\times 1.05 = 2100 = 2000 + 100$。\n\n本课我们把百分比变化化为增长或衰减因子，写出指数模型。",
    ),
    watch: t(
      "The factor is $1 + r$, not $r$: growing $10\\%$ a year multiplies by $1.1$, while multiplying by $0.1$ would leave a tenth.",
      "因子是 $1 + r$，不是 $r$：每年增长 $10\\%$ 是乘以 $1.1$，乘以 $0.1$ 只剩十分之一。",
    ),
    hardWatch: t(
      "Losing $20\\%$ keeps $80\\%$: the factor is $0.8$, not $0.2$, which would keep only a fifth each year.",
      "损失 $20\\%$ 是保留 $80\\%$：因子是 $0.8$，不是 $0.2$；后者每年只剩五分之一。",
    ),
    tip: t(
      "Steady percent growth multiplies by the same factor each period, so the model is start times $(1 + r)^t$, with $r$ as a decimal. A club of $2{,}000$ members growing $3\\%$ yearly has $2{,}000(1.03)^t$. Using $0.03$ as the base, or adding $0.03t$, describes a different pattern.",
      "固定百分比增长是每期乘同一个因子，所以模型是初始量乘 $(1 + r)^t$，$r$ 用小数表示。$2{,}000$ 名成员的俱乐部每年增长 $3\\%$，即 $2{,}000(1.03)^t$。用 $0.03$ 作底数，或者加上 $0.03t$，描述的都是别的规律。",
    ),
    hardTip: t(
      "A percent loss works the same way, but the factor keeps what remains: $1 - r$. A machine worth $8{,}000$ dollars and losing $10\\%$ each year is worth $8{,}000(0.90)^n$ dollars. The usual errors use the lost part, $0.10$, as the base, or $1.10$, which would make the value grow.",
      "百分比减少的做法相同，但因子是剩下的部分：$1 - r$。价值 $8{,}000$ 美元、每年损失 $10\\%$ 的机器，价值为 $8{,}000(0.90)^n$ 美元。常见错误是用损失的部分 $0.10$ 作底数，或者用 $1.10$，那样价值反而会增长。",
    ),
  },
  "act-exam-identifying-features-of-exponential-functions": {
    intro: t(
      "The graph of $y = 4 \\cdot 2^x + 3$ crosses the $y$-axis at $4(1) + 3 = 7$, since $2^0 = 1$. As $x$ decreases, $4 \\cdot 2^x$ shrinks toward $0$, so the graph approaches the line $y = 3$.\n\nCheck: at $x = -10$, $y = \\frac{4}{1024} + 3$, just above $3$.\n\nIn this lesson we find intercepts and horizontal asymptotes of exponential functions from their equations and graphs.",
      "$y = 4 \\cdot 2^x + 3$ 的图象与 $y$ 轴交于 $4(1) + 3 = 7$，因为 $2^0 = 1$。随着 $x$ 减小，$4 \\cdot 2^x$ 趋近 $0$，所以图象趋近直线 $y = 3$。\n\n检验：$x = -10$ 时 $y = \\frac{4}{1024} + 3$，略高于 $3$。\n\n本课我们从方程和图象找出指数函数的截距与水平渐近线。",
    ),
    watch: t(
      "Any nonzero number to the power $0$ is $1$: $y = 6 \\cdot 5^x + 2$ has $y$-intercept $8$, not $2$.",
      "任何非零数的 $0$ 次方都是 $1$：$y = 6 \\cdot 5^x + 2$ 的 $y$ 轴截距是 $8$，不是 $2$。",
    ),
    hardWatch: t(
      "A constant added or subtracted moves the asymptote: $y = 3 \\cdot 2^x - 5$ approaches $y = -5$, not $y = 0$.",
      "加减的常数会移动渐近线：$y = 3 \\cdot 2^x - 5$ 趋近 $y = -5$，不是 $y = 0$。",
    ),
    tip: t(
      "The $y$-intercept comes from setting $x = 0$. Any nonzero base to the power $0$ is $1$, so $y = a \\cdot b^x + k$ crosses at $a + k$. For $y = 4 \\cdot 3^x + 2$, that is $6$. Reporting only the constant forgets the coefficient, which is what the wrong options count on.",
      "令 $x = 0$ 得到 $y$ 轴截距。任何非零底数的 $0$ 次方都是 $1$，所以 $y = a \\cdot b^x + k$ 在 $a + k$ 处穿过 $y$ 轴。$y = 4 \\cdot 3^x + 2$ 的截距是 $6$。只报常数就忘了系数，错误选项正是利用这一点。",
    ),
    hardTip: t(
      "A horizontal asymptote is the level the graph approaches but never reaches. With base above $1$ and $x$ decreasing, the term $a \\cdot b^x$ shrinks toward $0$, leaving only the added constant. So $y = 3 \\cdot 2^x + 4$ approaches $y = 4$. Keep the constant's sign, and do not confuse this with the intercept.",
      "水平渐近线是图象趋近但达不到的高度。底数大于 $1$、$x$ 减小时，$a \\cdot b^x$ 趋向 $0$，只剩下所加的常数。所以 $y = 3 \\cdot 2^x + 4$ 趋近 $y = 4$。要保留常数的符号，也不要把它与截距混淆。",
    ),
  },
  "act-exam-finding-points-and-zeros-of-a-function": {
    intro: t(
      "The $x$-intercept of $y = 3x - 12$ is where $y = 0$: $3x = 12$, so $x = 4$. The $y$-intercept is where $x = 0$: here $y = -12$. For $g(x) = (x + 2)(x - 5)$, the $y$-intercept is $g(0) = (2)(-5) = -10$.\n\nCheck: $3(4) - 12 = 0$.\n\nIn this lesson we find the points where a graph meets each axis by setting the other coordinate to $0$.",
      "$y = 3x - 12$ 的 $x$ 轴截距是 $y = 0$ 的地方：$3x = 12$，所以 $x = 4$。$y$ 轴截距是 $x = 0$ 的地方：这里 $y = -12$。对 $g(x) = (x + 2)(x - 5)$，$y$ 轴截距为 $g(0) = (2)(-5) = -10$。\n\n检验：$3(4) - 12 = 0$。\n\n本课我们令另一个坐标为 $0$，求出图象与两条坐标轴的交点。",
    ),
    watch: t(
      "The $x$-intercept sets $y$ to $0$: for $y = 2x - 8$ it is $4$, while $-8$ is the $y$-intercept.",
      "$x$ 轴截距是令 $y = 0$：对 $y = 2x - 8$ 它是 $4$，而 $-8$ 是 $y$ 轴截距。",
    ),
    hardWatch: t(
      "A point on the $y$-axis has $x = 0$: for $(x + 3)(x - 4)$ that point is $(0, -12)$, while $(-3, 0)$ and $(4, 0)$ lie on the $x$-axis.",
      "$y$ 轴上的点 $x = 0$：对 $(x + 3)(x - 4)$，该点为 $(0, -12)$，而 $(-3, 0)$ 与 $(4, 0)$ 在 $x$ 轴上。",
    ),
    tip: t(
      "An $x$-intercept is where the graph meets the horizontal axis, so set $y = 0$ and solve. For $y = 3x - 12$: $3x = 12$, so $x = 4$. The constant $-12$ is the $y$-intercept, a different point, and it is the option most often chosen by mistake.",
      "$x$ 轴截距是图象与水平轴的交点，所以令 $y = 0$ 再求解。对 $y = 3x - 12$：$3x = 12$，所以 $x = 4$。常数 $-12$ 是 $y$ 轴截距，是另一个点，也是最常被误选的选项。",
    ),
    hardTip: t(
      "Every point on the $y$-axis has $x = 0$, so evaluate the function there and write the pair. For $g(x) = (x + 2)(x - 6)$: $g(0) = -12$, which gives $(0, -12)$. Setting each factor to $0$ finds the $x$-axis crossings instead, and these are the tempting wrong points.",
      "$y$ 轴上每个点都有 $x = 0$，所以在此处求函数值，再写成数对。对 $g(x) = (x + 2)(x - 6)$：$g(0) = -12$，得到 $(0, -12)$。令各因式为 $0$ 求的是与 $x$ 轴的交点，它们正是诱人的错误选项。",
    ),
  },
  "act-exam-finding-angles-formed-by-intersecting-lines": {
    intro: t(
      "Two roads cross, and a map marks one corner as $70^\\circ$. The corner beside it shares a straight road, so it is $180 - 70 = 110^\\circ$; the corner across from it is a vertical angle, also $70^\\circ$.\n\nCheck: around the crossing, $70 + 110 + 70 + 110 = 360$.\n\nIn this lesson we find the angles at a crossing from one known angle or from an equation for a pair of vertical angles.",
      "两条路相交，地图标出一个角为 $70^\\circ$。它旁边的角与它共用一条直路，所以是 $180 - 70 = 110^\\circ$；它对面的角是对顶角，也是 $70^\\circ$。\n\n检验：交点周围 $70 + 110 + 70 + 110 = 360$。\n\n本课我们由一个已知角，或由一对对顶角的等式，求出交点处的各个角。",
    ),
    watch: t(
      "Angles beside each other on a line add to $180$; angles across from each other are equal. With $65^\\circ$ given, the neighbor is $115^\\circ$, not $65^\\circ$.",
      "直线上相邻的角之和为 $180$；相对的角相等。已知 $65^\\circ$ 时，相邻的角是 $115^\\circ$，不是 $65^\\circ$。",
    ),
    hardWatch: t(
      "When vertical angles are $(3x + 10)^\\circ$ and $70^\\circ$, the angle is $70^\\circ$ itself; $x = 20$ is only a step, and the neighbor is $110^\\circ$, not $180 - 20$.",
      "对顶角为 $(3x + 10)^\\circ$ 和 $70^\\circ$ 时，这个角就是 $70^\\circ$；$x = 20$ 只是中间一步，相邻的角是 $110^\\circ$，不是 $180 - 20$。",
    ),
    tip: t(
      "When two lines cross, angles next to each other lie on a straight line and add to $180^\\circ$, while opposite angles are equal. Given $70^\\circ$, the neighbor is $110^\\circ$ and the opposite one is $70^\\circ$. First look at where the marked angle sits, since that decides which rule applies.",
      "两条直线相交时，相邻的角在一条直线上，和为 $180^\\circ$；相对的角相等。已知 $70^\\circ$，相邻的角是 $110^\\circ$，相对的角是 $70^\\circ$。先看标记的角在什么位置，这决定用哪条规则。",
    ),
    hardTip: t(
      "Vertical angles match, so an angle written with a variable has the same size as its numeric partner, and you need not solve for $x$. If $(3x + 5)^\\circ$ is opposite $50^\\circ$, a neighbor is $130^\\circ$. Answering with $x$, or with the vertical angle itself, misses the request.",
      "对顶角相等，所以用变量表示的角与它相对的数值角一样大，不必解出 $x$。若 $(3x + 5)^\\circ$ 与 $50^\\circ$ 相对，相邻的角是 $130^\\circ$。答成 $x$ 或对顶角本身，都没答到所问的内容。",
    ),
  },
  "act-exam-finding-angles-with-parallel-lines": {
    intro: t(
      "Railroad tracks run parallel, and a road crosses them at $60^\\circ$. The angle in the same position at the second rail is also $60^\\circ$, and the angle between the rails on the same side of the road is $180 - 60 = 120^\\circ$.\n\nCheck: an acute angle and an obtuse angle at parallel lines always add to $180$: $60 + 120 = 180$.\n\nIn this lesson we use corresponding, alternate and same-side angles to find angles and unknowns at parallel lines.",
      "铁轨平行，一条路以 $60^\\circ$ 与之相交。第二条铁轨处位置相同的角也是 $60^\\circ$，两轨之间、路同侧的角为 $180 - 60 = 120^\\circ$。\n\n检验：平行线处的一个锐角与一个钝角之和总是 $180$：$60 + 120 = 180$。\n\n本课我们用同位角、内错角和同旁内角，求平行线处的角和未知数。",
    ),
    watch: t(
      "At parallel lines every angle equals either the given angle or its supplement. With $50^\\circ$ given, an obtuse angle in the figure is $130^\\circ$, never $50^\\circ$.",
      "平行线处每个角要么等于已知角，要么等于它的补角。已知 $50^\\circ$ 时，图中的钝角是 $130^\\circ$，不可能是 $50^\\circ$。",
    ),
    hardWatch: t(
      "Set corresponding angles equal before solving: $2x + 20 = 80$ gives $x = 30$, and $80$ is the angle, not $x$.",
      "先令同位角相等再求解：$2x + 20 = 80$ 得 $x = 30$，$80$ 是角，不是 $x$。",
    ),
    tip: t(
      "A line crossing two parallel lines repeats the same picture at both crossings. Angles in the same position are corresponding and equal, and alternate interior angles are also equal. So a $65^\\circ$ angle reappears as $65^\\circ$. Its supplement, $115^\\circ$, belongs to the neighboring position, so compare positions before answering.",
      "一条直线穿过两条平行线时，两个交点处的图形完全相同。位置相同的角是同位角，相等；内错角也相等。所以 $65^\\circ$ 的角会再次以 $65^\\circ$ 出现。它的补角 $115^\\circ$ 属于相邻的位置，所以回答前要比较位置。",
    ),
    hardTip: t(
      "When a corresponding angle is written with a variable, set the two expressions equal, since those angles match, and solve. From $(3x + 10)^\\circ$ and $55^\\circ$: $3x = 45$, so $x = 15$. The question wants $x$, not the angle. Do not add the two to $180$ unless they are supplementary.",
      "同位角用变量表示时，令两个表达式相等，因为这两个角相等，然后求解。由 $(3x + 10)^\\circ$ 和 $55^\\circ$：$3x = 45$，所以 $x = 15$。题目要的是 $x$，不是角度。除非两角互补，否则不要令它们的和为 $180$。",
    ),
  },
  "act-exam-problem-solving-with-parallel-lines": {
    intro: t(
      "A shelf $\\overline{DE}$ runs parallel to the floor $\\overline{BC}$ inside a triangular frame. Since $\\overline{AC}$ crosses both, angle $AED$ equals angle $ACB$, and angle $ADE$ equals angle $ABC$.\n\nCheck: the small triangle $ADE$ then has the same three angles as $ABC$, adding to $180$.\n\nIn this lesson we find angles in figures that hide parallel lines, and count the angles a crossing line makes.",
      "三角形框架内，一块搁板 $\\overline{DE}$ 平行于底边 $\\overline{BC}$。因为 $\\overline{AC}$ 同时穿过两者，角 $AED$ 等于角 $ACB$，角 $ADE$ 等于角 $ABC$。\n\n检验：小三角形 $ADE$ 的三个角与 $ABC$ 相同，和为 $180$。\n\n本课我们在藏有平行线的图形中求角，并数出截线形成的各个角。",
    ),
    watch: t(
      "Match each angle by its crossing line: angle $AED$ sits on $\\overline{AC}$, so it matches angle $C$, not angle $B$.",
      "按截线对应各角：角 $AED$ 在 $\\overline{AC}$ 上，所以对应角 $C$，不是角 $B$。",
    ),
    hardWatch: t(
      "A line crossing two parallel lines makes eight angles: four equal the given angle and four equal its supplement. With $70^\\circ$, the other four add to $4 \\times 110 = 440$.",
      "一条直线截两条平行线形成八个角：四个等于已知角，四个等于它的补角。已知 $70^\\circ$ 时，另外四个之和为 $4 \\times 110 = 440$。",
    ),
    tip: t(
      "A segment parallel to a triangle's side creates a smaller triangle with the same angles. In triangle $ABC$ with $\\overline{DE} \\parallel \\overline{BC}$, angle $ADE$ matches angle $B$ and angle $AED$ matches angle $C$. Match by position along the side: an angle at $E$ sits on $\\overline{AC}$, so it pairs with the angle at $C$. Swapping the pair is the trap.",
      "与三角形一边平行的线段形成一个角相同的小三角形。在三角形 $ABC$ 中，$\\overline{DE} \\parallel \\overline{BC}$，角 $ADE$ 对应角 $B$，角 $AED$ 对应角 $C$。按所在的边来对应：$E$ 处的角在 $\\overline{AC}$ 上，所以与 $C$ 处的角配对。配反了就是陷阱。",
    ),
    hardTip: t(
      "Two parallel lines and a transversal make eight angles of only two sizes: four equal $a$, and four equal $180^\\circ - a$. With $a = 50^\\circ$, the others are $130^\\circ$ each and total $520^\\circ$. The answer multiplies the supplement by $4$. All eight together always total $720^\\circ$, which gives a check.",
      "两条平行线和一条截线形成八个角，只有两种大小：四个等于 $a$，四个等于 $180^\\circ - a$。$a = 50^\\circ$ 时，其余每个 $130^\\circ$，总和 $520^\\circ$。答案是补角乘 $4$。八个角的总和永远是 $720^\\circ$，可以用来检验。",
    ),
  },
  "act-exam-finding-interior-angles-of-triangles": {
    intro: t(
      "A roof truss is a triangle with angles $40^\\circ$ and $75^\\circ$ at its ends. The angle at the peak is $180 - 40 - 75 = 65^\\circ$, since the angles of any triangle add to $180^\\circ$.\n\nCheck: $40 + 75 + 65 = 180$.\n\nIn this lesson we find a missing angle of a triangle, and solve for angles given as expressions in $x$.",
      "一个屋架是三角形，两端的角为 $40^\\circ$ 和 $75^\\circ$。顶角为 $180 - 40 - 75 = 65^\\circ$，因为任何三角形的内角和都是 $180^\\circ$。\n\n检验：$40 + 75 + 65 = 180$。\n\n本课我们求三角形缺少的角，并求解用 $x$ 表示的角。",
    ),
    watch: t(
      "A triangle's angles add to $180$, not $360$: with $50^\\circ$ and $60^\\circ$, the third is $70^\\circ$, not $250^\\circ$.",
      "三角形内角和为 $180$，不是 $360$：已知 $50^\\circ$ 和 $60^\\circ$ 时，第三个角是 $70^\\circ$，不是 $250^\\circ$。",
    ),
    hardWatch: t(
      "After solving for $x$, answer what is asked: with angles $x$, $2x$ and $(3x + 30)$, $6x + 30 = 180$ gives $x = 25$, and the largest angle is $105^\\circ$, not $25$.",
      "解出 $x$ 后要回答所问的量：三个角为 $x$、$2x$、$(3x + 30)$ 时，$6x + 30 = 180$ 得 $x = 25$，最大的角是 $105^\\circ$，不是 $25$。",
    ),
    tip: t(
      "The three interior angles of any triangle total $180^\\circ$, so subtract the two known angles from it. Given $50^\\circ$ and $60^\\circ$, the third is $70^\\circ$. Adding the two and stopping gives their sum, not the missing angle, and this is the first thing to avoid.",
      "任何三角形的三个内角和都是 $180^\\circ$，所以从中减去两个已知角。已知 $50^\\circ$ 和 $60^\\circ$，第三个角是 $70^\\circ$。两角相加后就停下，得到的是它们的和，而不是所缺的角，这是首先要避免的。",
    ),
    hardTip: t(
      "When angles are given as expressions, add them, set the total to $180$, solve, and then substitute to get each angle. For $x^\\circ$, $2x^\\circ$ and $(3x + 30)^\\circ$: $6x + 30 = 180$, so $x = 25$, and the angles are $25^\\circ$, $50^\\circ$ and $105^\\circ$. Compare all three before naming one.",
      "角用表达式给出时，把它们相加，令总和为 $180$，求解，再代入得到每个角。$x^\\circ$、$2x^\\circ$、$(3x + 30)^\\circ$：$6x + 30 = 180$，所以 $x = 25$，三个角是 $25^\\circ$、$50^\\circ$、$105^\\circ$。比较这三个角之后再作答。",
    ),
  },
  "act-exam-finding-exterior-angles-of-triangles": {
    intro: t(
      "A ramp's side is a triangle, and the floor is extended past one corner. The outside angle there equals the sum of the two inside angles not next to it: with $35^\\circ$ and $80^\\circ$, it is $115^\\circ$.\n\nCheck: the inside angle at that corner is $180 - 35 - 80 = 65$, and $65 + 115 = 180$ along the floor.\n\nIn this lesson we find exterior angles, and work back from an exterior angle to the angles inside.",
      "一个坡道的侧面是三角形，地面延伸过一个顶点。那里的外角等于两个不相邻内角之和：$35^\\circ$ 与 $80^\\circ$ 时为 $115^\\circ$。\n\n检验：该顶点处内角为 $180 - 35 - 80 = 65$，而沿地面 $65 + 115 = 180$。\n\n本课我们求外角，并由外角反推三角形内的角。",
    ),
    watch: t(
      "The exterior angle is the sum of the two remote angles, not the angle next to it: with $40^\\circ$ and $70^\\circ$, it is $110^\\circ$, while the angle beside it is $70^\\circ$.",
      "外角等于两个不相邻内角之和，不是与它相邻的内角：$40^\\circ$ 与 $70^\\circ$ 时外角为 $110^\\circ$，旁边的内角是 $70^\\circ$。",
    ),
    hardWatch: t(
      "The interior angle next to an exterior angle is its supplement: an exterior angle of $130^\\circ$ sits beside $50^\\circ$, whatever the remote angles are.",
      "与外角相邻的内角是它的补角：$130^\\circ$ 的外角旁边是 $50^\\circ$，与不相邻的内角无关。",
    ),
    tip: t(
      "An exterior angle equals the sum of the two interior angles that do not touch it. With remote angles of $35^\\circ$ and $60^\\circ$, the exterior angle is $95^\\circ$. Subtracting their sum from $180^\\circ$ gives the interior angle next to it, which is the wrong one.",
      "外角等于与它不相邻的两个内角之和。不相邻的内角是 $35^\\circ$ 和 $60^\\circ$ 时，外角是 $95^\\circ$。用 $180^\\circ$ 减去它们的和，得到的是相邻的内角，那就答错了。",
    ),
    hardTip: t(
      "The interior angle beside an exterior angle forms a straight line with it, so subtract from $180^\\circ$. An exterior angle of $120^\\circ$ has a neighbor of $60^\\circ$. If a remote angle of $50^\\circ$ is also given, it is a distractor: subtracting it from $120^\\circ$ finds the other remote angle, not the neighbor.",
      "外角旁边的内角与它组成一条直线，所以从 $180^\\circ$ 中减去。$120^\\circ$ 的外角，相邻内角是 $60^\\circ$。如果还给了一个不相邻的内角 $50^\\circ$，它只是干扰：用 $120^\\circ$ 减去它，得到的是另一个不相邻的内角，而不是相邻内角。",
    ),
  },
  "act-exam-finding-angles-in-isosceles-triangles": {
    intro: t(
      "A tent's front is a triangle with two equal slanted sides, and each base angle is $55^\\circ$. Equal sides face equal angles, so both base angles are $55^\\circ$ and the top angle is $180 - 2(55) = 70^\\circ$.\n\nCheck: $55 + 55 + 70 = 180$.\n\nIn this lesson we use the equal base angles of an isosceles triangle, together with straight lines and exterior angles.",
      "帐篷正面是两条斜边相等的三角形，每个底角为 $55^\\circ$。等边对等角，所以两个底角都是 $55^\\circ$，顶角为 $180 - 2(55) = 70^\\circ$。\n\n检验：$55 + 55 + 70 = 180$。\n\n本课我们用等腰三角形两底角相等，并结合平角与外角求角。",
    ),
    watch: t(
      "Subtract both base angles: with base angles of $40^\\circ$, the top is $180 - 80 = 100^\\circ$, not $140^\\circ$.",
      "两个底角都要减去：底角为 $40^\\circ$ 时，顶角为 $180 - 80 = 100^\\circ$，不是 $140^\\circ$。",
    ),
    hardWatch: t(
      "Work through the straight line first: an exterior angle of $120^\\circ$ at the base gives a base angle of $60^\\circ$, and only then the top angle $180 - 120 = 60^\\circ$.",
      "先经过平角：底边处外角为 $120^\\circ$ 时底角为 $60^\\circ$，然后才得顶角 $180 - 120 = 60^\\circ$。",
    ),
    tip: t(
      "Congruent sides face equal angles, so the two base angles match. Double the known base angle and subtract from $180^\\circ$ to get the top. A base angle of $55^\\circ$ gives a top angle of $70^\\circ$. Subtracting just one base angle forgets its twin, and this produces the tempting $125^\\circ$.",
      "相等的边对着相等的角，所以两个底角相等。把已知底角加倍，再从 $180^\\circ$ 中减去，得到顶角。底角 $55^\\circ$ 时顶角是 $70^\\circ$。只减一个底角就忘了另一个，会得到诱人的 $125^\\circ$。",
    ),
    hardTip: t(
      "An extended base adds one step: the outside angle and the base angle next to it are supplementary, so find the base angle first. Then proceed as usual. An outside angle of $130^\\circ$ gives base angles of $50^\\circ$ and a top angle of $80^\\circ$. Treating the outside angle as a base angle is impossible, since two of them exceed $180^\\circ$.",
      "底边延长多了一步：外面的角与相邻底角互补，所以先求底角。然后照常计算。外面的角 $130^\\circ$，底角是 $50^\\circ$，顶角是 $80^\\circ$。把外面的角当作底角是不可能的，因为两个这样的角就超过了 $180^\\circ$。",
    ),
  },
  "act-exam-problem-solving-with-isosceles-triangles": {
    intro: t(
      "A brace $\\overline{AD}$ inside triangle $ABC$ has $AD = BD$, so triangle $ABD$ is isosceles. With angle $B = 35^\\circ$, angle $BAD$ is also $35^\\circ$, and the exterior angle $ADC$ is $35 + 35 = 70^\\circ$.\n\nCheck: angle $ADB$ is $180 - 70 = 110$, and $35 + 35 + 110 = 180$.\n\nIn this lesson we find isosceles triangles hidden in figures, and use equal sides to find lengths from a perimeter.",
      "三角形 $ABC$ 内的一根支撑 $\\overline{AD}$ 满足 $AD = BD$，所以三角形 $ABD$ 是等腰的。角 $B = 35^\\circ$ 时，角 $BAD$ 也是 $35^\\circ$，外角 $ADC$ 为 $35 + 35 = 70^\\circ$。\n\n检验：角 $ADB$ 为 $180 - 70 = 110$，而 $35 + 35 + 110 = 180$。\n\n本课我们找出图形中藏着的等腰三角形，并用相等的边由周长求边长。",
    ),
    watch: t(
      "The equal angles face the equal sides: $AD = BD$ makes angle $B$ equal angle $BAD$, the angles across from $AD$ and $BD$.",
      "相等的角对着相等的边：$AD = BD$ 使角 $B$ 等于角 $BAD$，它们分别是 $AD$ 与 $BD$ 的对角。",
    ),
    hardWatch: t(
      "Take the base out of the perimeter before halving: perimeter $30$ with base $8$ gives sides of $(30 - 8) \\div 2 = 11$, not $15$.",
      "先从周长中减去底边再平分：周长 $30$、底边 $8$ 时腰长为 $(30 - 8) \\div 2 = 11$，不是 $15$。",
    ),
    tip: t(
      "Equal segments reveal a hidden isosceles triangle, whose two angles opposite those segments match. Then use the exterior angle rule. If $AD = BD$ and angle $B$ is $40^\\circ$, angle $BAD$ is $40^\\circ$ too, so the exterior angle $ADC$ is $80^\\circ$. Reading angle $ADC$ as the supplement of only one angle is the slip.",
      "相等的线段揭示出隐藏的等腰三角形，这两条线段所对的两个角相等。然后用外角规则。若 $AD = BD$，角 $B$ 是 $40^\\circ$，则角 $BAD$ 也是 $40^\\circ$，所以外角 $ADC$ 是 $80^\\circ$。把角 $ADC$ 当作只与一个角互补是疏漏。",
    ),
    hardTip: t(
      "Perimeter is two equal sides plus the base, so subtract the base and halve the rest: $s = \\frac{P - b}{2}$. With perimeter $30$ and base $8$: $s = 11$. Stopping before halving gives both sides together, and dividing the perimeter by $3$ wrongly treats the triangle as equilateral.",
      "周长是两条相等的边加底，所以减去底，再把余下的减半：$s = \\frac{P - b}{2}$。周长 $30$、底 $8$：$s = 11$。不减半就是两条边的总和，用周长除以 $3$ 则错把它当作等边三角形。",
    ),
  },
  "act-exam-identifying-corresponding-parts-under-congruence": {
    intro: t(
      "Two identical brackets are labeled $ABC$ and $XYZ$, and the statement $\\triangle ABC \\cong \\triangle XYZ$ lists matching corners in order: $A$ with $X$, $B$ with $Y$, $C$ with $Z$. So side $\\overline{BC}$ matches $\\overline{YZ}$, and angle $B$ equals angle $Y$.\n\nCheck: $\\overline{BC}$ and $\\overline{YZ}$ are both the side opposite the first letter.\n\nIn this lesson we read matching sides and angles from the order of the letters, and use them to find measures.",
      "两个相同的支架标为 $ABC$ 与 $XYZ$，$\\triangle ABC \\cong \\triangle XYZ$ 按顺序列出对应顶点：$A$ 对 $X$，$B$ 对 $Y$，$C$ 对 $Z$。所以边 $\\overline{BC}$ 对应 $\\overline{YZ}$，角 $B$ 等于角 $Y$。\n\n检验：$\\overline{BC}$ 与 $\\overline{YZ}$ 都是第一个字母的对边。\n\n本课我们从字母顺序读出对应边与对应角，并用它们求度量。",
    ),
    watch: t(
      "Match by position in the name, not by the look of the figure: in $\\triangle PQR \\cong \\triangle LMN$, side $\\overline{PR}$ matches $\\overline{LN}$, the 1st and 3rd letters.",
      "按名称中的位置对应，而不是看图形：在 $\\triangle PQR \\cong \\triangle LMN$ 中，边 $\\overline{PR}$ 对应 $\\overline{LN}$，即第 1、3 个字母。",
    ),
    hardWatch: t(
      "To find a matching angle, first find it in the triangle where two angles are known: angle $Y$ equals angle $B$, which is $180$ minus the other two angles of $ABC$.",
      "求对应角时，先在已知两个角的三角形中求出它：角 $Y$ 等于角 $B$，即 $180$ 减去 $ABC$ 的另两个角。",
    ),
    tip: t(
      "A congruence statement lists matching vertices in order, so the first letter pairs with the first, and so on. In $\\triangle ABC \\cong \\triangle DEF$, side $\\overline{AC}$ matches $\\overline{DF}$ because $A$ pairs with $D$ and $C$ with $F$. Use the letters, not how the figures look, since the drawing may be rotated.",
      "全等式按顺序列出对应的顶点，第一个字母配第一个，依此类推。在 $\\triangle ABC \\cong \\triangle DEF$ 中，边 $\\overline{AC}$ 对应 $\\overline{DF}$，因为 $A$ 配 $D$，$C$ 配 $F$。要依据字母，而不是图形的样子，因为图可能被旋转过。",
    ),
    hardTip: t(
      "Find which vertex in the first triangle pairs with the requested angle, then compute that angle from the triangle sum. In $\\triangle ABC \\cong \\triangle DEF$ with angle $A$ at $50^\\circ$ and angle $C$ at $65^\\circ$: angle $E$ pairs with $B$, the third angle, so it measures $65^\\circ$. Copying a given angle skips the pairing.",
      "先找出第一个三角形中与所求角配对的顶点，再用内角和算出这个角。$\\triangle ABC \\cong \\triangle DEF$，角 $A$ 为 $50^\\circ$，角 $C$ 为 $65^\\circ$：角 $E$ 与第三个角 $B$ 配对，所以是 $65^\\circ$。直接照抄已知角就跳过了配对。",
    ),
  },
  "act-exam-using-corresponding-parts-under-similarity": {
    intro: t(
      "A photo and its enlargement show similar triangles $KLM$ and $RST$. Matching angles are equal, and matching sides share one ratio: if $KL = 4$ and $RS = 12$, every side of $RST$ is $3$ times its partner.\n\nCheck: $LM = 5$ then gives $ST = 15$, and $\\frac{4}{12} = \\frac{5}{15}$.\n\nIn this lesson we use the order of the letters in a similarity to find equal angles and to scale sides.",
      "一张照片与其放大图中有相似三角形 $KLM$ 与 $RST$。对应角相等，对应边比相同：若 $KL = 4$，$RS = 12$，则 $RST$ 的每条边都是对应边的 $3$ 倍。\n\n检验：$LM = 5$ 时 $ST = 15$，而 $\\frac{4}{12} = \\frac{5}{15}$。\n\n本课我们用相似式中字母的顺序找出相等的角，并按比例求边。",
    ),
    watch: t(
      "Similar sides scale by a factor, not an added amount: if $4$ becomes $12$, then $5$ becomes $15$, not $13$.",
      "相似图形的边按倍数缩放，不是加上同一个数：$4$ 变为 $12$ 时，$5$ 变为 $15$，不是 $13$。",
    ),
    hardWatch: t(
      "Going from the larger triangle back to the smaller one divides: with factor $3$, $ST = 18$ gives $LM = 6$, not $54$.",
      "从大三角形回到小三角形要除：比例因子为 $3$ 时，$ST = 18$ 得 $LM = 6$，不是 $54$。",
    ),
    tip: t(
      "Similar triangles have equal matching angles, read from the order of the letters. Transfer the known angle to one triangle, then use the $180^\\circ$ sum. If $\\triangle ABC \\sim \\triangle DEF$, with angle $A$ at $50^\\circ$ and angle $E$ at $60^\\circ$, then angle $B$ is $60^\\circ$ and angle $C$ is $70^\\circ$. Sides change, but angles do not.",
      "相似三角形的对应角相等，按字母顺序读出。把已知角转到同一个三角形中，再用 $180^\\circ$ 的和。若 $\\triangle ABC \\sim \\triangle DEF$，角 $A$ 为 $50^\\circ$，角 $E$ 为 $60^\\circ$，则角 $B$ 是 $60^\\circ$，角 $C$ 是 $70^\\circ$。边会变，角不会变。",
    ),
    hardTip: t(
      "Matching sides have a constant ratio, so get the scale from a pair with both lengths known, then apply it in the right direction. With $AB = 4$, $DE = 12$ and $EF = 15$, the second triangle is $3$ times larger, so $BC = 5$. Multiplying where you should divide gives an answer that is too big.",
      "对应边的比值不变，所以先由两边都已知的一对求出比例，再按正确方向使用。$AB = 4$，$DE = 12$，$EF = 15$，第二个三角形大 $3$ 倍，所以 $BC = 5$。该除时做了乘法，得到的结果就太大了。",
    ),
  },
  "act-exam-finding-corresponding-lengths-in-similar-figures": {
    intro: t(
      "A $4$ by $6$ inch photo is enlarged so its width is $12$ inches. The width tripled, and a similar shape triples every length, so the length becomes $18$ inches.\n\nCheck: $\\frac{4}{6} = \\frac{12}{18}$, so the shape is unchanged.\n\nIn this lesson we find a scale factor from one pair of matching lengths and use it on another, including shadows cast at the same moment.",
      "一张 $4 \\times 6$ 英寸的照片放大后宽为 $12$ 英寸。宽变为三倍，相似图形的每个长度都变为三倍，所以长变为 $18$ 英寸。\n\n检验：$\\frac{4}{6} = \\frac{12}{18}$，形状不变。\n\n本课我们由一对对应长度求比例因子，再用到另一对上，包括同一时刻投下的影子。",
    ),
    watch: t(
      "Multiply, do not add: widening $4$ to $12$ adds $8$, but the length $6$ becomes $18$, not $14$.",
      "要乘，不要加：宽从 $4$ 到 $12$ 加了 $8$，但长 $6$ 变为 $18$，不是 $14$。",
    ),
    hardWatch: t(
      "Shadows at the same moment make similar triangles, so height over shadow is the same for both: a $5$-foot post with a $2$-foot shadow means a $16$-foot shadow belongs to a $40$-foot tree.",
      "同一时刻的影子构成相似三角形，高与影长之比相同：$5$ 英尺的柱子影长 $2$ 英尺，则影长 $16$ 英尺的树高 $40$ 英尺。",
    ),
    tip: t(
      "A similar enlargement multiplies every length by one factor. Divide the new width by the old one, then multiply the old length by that. A $4$ by $6$ picture widened to $12$ has factor $3$, so its length is $18$. Adding the $8$ to the length keeps a wrong shape and is the trap.",
      "相似放大把每个长度都乘同一个因子。用新宽除以旧宽，再用这个因子乘旧长。$4$ 乘 $6$ 的图片宽度放大到 $12$，因子是 $3$，长度是 $18$。把长度也加上 $8$ 会使形状不对，这就是陷阱。",
    ),
    hardTip: t(
      "Shadows at the same moment form similar right triangles, so height over shadow is the same for both objects. A $3$-foot stick casting $2$ feet, with a pole casting $12$ feet, gives a pole height of $18$ feet: the shadow is $6$ times longer. Pairing a height with the wrong shadow flips the ratio.",
      "同一时刻的影子形成相似直角三角形，所以两个物体的高与影长之比相同。$3$ 英尺的木棍影长 $2$ 英尺，杆子影长 $12$ 英尺，杆高是 $18$ 英尺：影子长了 $6$ 倍。把高和错误的影子配对，比例就反了。",
    ),
  },
  "act-exam-using-scale-factors-in-similar-figures": {
    intro: t(
      "A garden triangle with sides $3$, $4$ and $5$ meters is copied at scale factor $2$. Each side doubles, so the perimeter doubles too: $2 \\times 12 = 24$ meters.\n\nCheck: the new sides $6$, $8$ and $10$ add to $24$.\n\nIn this lesson we scale perimeters and lengths by a factor, and read map scales.",
      "一块三边为 $3$、$4$、$5$ 米的三角形花园按比例因子 $2$ 复制。每条边加倍，周长也加倍：$2 \\times 12 = 24$ 米。\n\n检验：新的三边 $6$、$8$、$10$ 之和为 $24$。\n\n本课我们按比例因子缩放周长与长度，并读懂地图比例尺。",
    ),
    watch: t(
      "Perimeter scales like a length, by the factor itself: factor $3$ triples the perimeter; it does not add $3$, and it does not multiply by $9$.",
      "周长与长度一样，按比例因子本身缩放：因子 $3$ 使周长变为三倍，不是加 $3$，也不是乘 $9$。",
    ),
    hardWatch: t(
      "To go from miles to map inches, divide by the miles per inch: at $1$ inch to $15$ miles, $60$ miles is $4$ inches, not $900$.",
      "从英里换成地图上的英寸要除以每英寸的英里数：$1$ 英寸代表 $15$ 英里时，$60$ 英里是 $4$ 英寸，不是 $900$。",
    ),
    tip: t(
      "A scale factor multiplies every side, so the perimeter scales by that same factor. Add the sides and multiply, or scale each side first. Sides $3$, $4$ and $5$ with factor $2$ give a perimeter of $24$. Squaring the factor applies to area, not to perimeter.",
      "比例因子乘每条边，所以周长也按同样的因子变化。把各边相加再乘，或者先把每条边放大。边长 $3$、$4$、$5$，因子 $2$，周长是 $24$。把因子平方适用于面积，不适用于周长。",
    ),
    hardTip: t(
      "A map scale is a rate: distance on the ground per inch on paper. To go from real distance to map distance, divide by that rate. At $20$ miles per inch, $100$ miles is $5$ inches. Multiplying instead goes the wrong way and gives an impossibly large map distance.",
      "地图比例尺是一个比率：纸上每英寸代表的实际距离。从实际距离换算到地图距离，要除以这个比率。每英寸 $20$ 英里时，$100$ 英里是 $5$ 英寸。改做乘法就走反了方向，会得到大得离谱的地图距离。",
    ),
  },
  "act-exam-finding-areas-of-similar-figures": {
    intro: t(
      "A rug of $6$ square feet is remade with every side $3$ times as long. Area uses two lengths, so it grows by $3^2 = 9$: the new rug has $54$ square feet.\n\nCheck: a $2$ by $3$ rug becomes $6$ by $9$, and $6 \\times 9 = 54$.\n\nIn this lesson we square the length factor to scale areas, and take square roots to go from areas back to lengths.",
      "一块 $6$ 平方英尺的地毯重做，每条边都是原来的 $3$ 倍。面积涉及两个长度，所以扩大 $3^2 = 9$ 倍：新地毯有 $54$ 平方英尺。\n\n检验：$2 \\times 3$ 的地毯变为 $6 \\times 9$，而 $6 \\times 9 = 54$。\n\n本课我们把长度比例平方来缩放面积，并开平方由面积回到长度。",
    ),
    watch: t(
      "Area scales by the square of the length factor: doubling every side makes the area $4$ times as large, not $2$ times.",
      "面积按长度比例的平方缩放：每条边加倍，面积变为 $4$ 倍，不是 $2$ 倍。",
    ),
    hardWatch: t(
      "From areas to lengths, take the square root: areas $5$ and $45$ have ratio $9$, so matching sides have ratio $3$, not $9$.",
      "由面积求长度要开平方：面积 $5$ 与 $45$ 之比为 $9$，对应边之比为 $3$，不是 $9$。",
    ),
    tip: t(
      "Area involves two lengths, so when lengths scale by $k$, area scales by $k^2$. A shape of area $5$ with sides $3$ times longer has area $5 \\cdot 9 = 45$. Multiplying just by $3$ is the trap, because it treats area like a length.",
      "面积涉及两个长度，所以长度按 $k$ 变化时，面积按 $k^2$ 变化。面积 $5$ 的图形，边长变为 $3$ 倍后，面积是 $5 \\cdot 9 = 45$。只乘 $3$ 就是陷阱，因为它把面积当成了长度。",
    ),
    hardTip: t(
      "This reverses the rule: divide the areas, take the square root, and use that as the length factor. With areas $4$ and $100$, the ratio is $25$, so lengths scale by $5$, and a side of $3$ becomes $15$. Multiplying the side by the area ratio without the root is the error.",
      "这是规则的逆用：把面积相除，开平方，作为长度因子。面积 $4$ 和 $100$，比值是 $25$，所以长度按 $5$ 变化，边长 $3$ 变为 $15$。不开方就用面积比乘边长，就错了。",
    ),
  },
  "act-exam-applying-the-pythagorean-theorem": {
    intro: t(
      "A ladder's foot, the wall and the ground make a right triangle. If the legs are $6$ and $8$, the hypotenuse is $\\sqrt{36 + 64} = 10$; if the hypotenuse is $10$ and one leg $6$, the other leg is $\\sqrt{100 - 36} = 8$.\n\nCheck: $6^2 + 8^2 = 100 = 10^2$.\n\nIn this lesson we find a missing side of a right triangle and the distance between two points.",
      "梯子、墙与地面构成直角三角形。直角边为 $6$ 和 $8$ 时，斜边为 $\\sqrt{36 + 64} = 10$；斜边为 $10$、一条直角边为 $6$ 时，另一条直角边为 $\\sqrt{100 - 36} = 8$。\n\n检验：$6^2 + 8^2 = 100 = 10^2$。\n\n本课我们求直角三角形缺少的边，以及两点间的距离。",
    ),
    watch: t(
      "For a missing leg, subtract squares, not lengths: hypotenuse $13$ and leg $5$ give $\\sqrt{169 - 25} = 12$, not $13 - 5 = 8$.",
      "求直角边时要把平方相减，而不是长度相减：斜边 $13$、直角边 $5$ 得 $\\sqrt{169 - 25} = 12$，不是 $13 - 5 = 8$。",
    ),
    hardWatch: t(
      "The distance between two points is the hypotenuse of the changes in $x$ and $y$: from $(1, 2)$ to $(4, 6)$ it is $\\sqrt{9 + 16} = 5$, not $3 + 4 = 7$.",
      "两点间的距离是 $x$、$y$ 变化量所构成直角三角形的斜边：从 $(1, 2)$ 到 $(4, 6)$ 为 $\\sqrt{9 + 16} = 5$，不是 $3 + 4 = 7$。",
    ),
    tip: t(
      "The hypotenuse is opposite the right angle, and $a^2 + b^2 = c^2$. To find a leg, subtract: $b = \\sqrt{c^2 - a^2}$. With hypotenuse $10$ and leg $6$: $\\sqrt{100 - 36} = 8$. Adding the squares when the missing side is a leg gives a length longer than the hypotenuse, which cannot be right.",
      "斜边在直角的对面，$a^2 + b^2 = c^2$。求直角边要做减法：$b = \\sqrt{c^2 - a^2}$。斜边 $10$、直角边 $6$：$\\sqrt{100 - 36} = 8$。所求为直角边时却把平方相加，得到的长度比斜边还长，这不可能。",
    ),
    hardTip: t(
      "Distance between two points is a hypotenuse: the differences in $x$ and in $y$ are the legs. From $(1, 2)$ to $(4, 6)$, the legs are $3$ and $4$, so the distance is $\\sqrt{9 + 16} = 5$. Adding the two differences, or forgetting the final square root, is the usual mistake.",
      "两点间的距离是一条斜边：$x$ 的差和 $y$ 的差是两条直角边。从 $(1, 2)$ 到 $(4, 6)$，直角边是 $3$ 和 $4$，所以距离是 $\\sqrt{9 + 16} = 5$。把两个差直接相加，或者忘了最后开方，是常见错误。",
    ),
  },
  "act-exam-modeling-situations-using-the-pythagorean-theorem": {
    intro: t(
      "A walker goes $9$ blocks east and $12$ blocks north. East and north meet at a right angle, so the straight-line distance back is $\\sqrt{81 + 144} = 15$ blocks.\n\nCheck: $15$ is shorter than the $21$ blocks walked, as a shortcut must be.\n\nIn this lesson we turn paths, wires, ladders and poles into right triangles and find the missing length.",
      "一个人向东走 $9$ 个街区，再向北走 $12$ 个街区。东与北成直角，所以回到起点的直线距离为 $\\sqrt{81 + 144} = 15$ 个街区。\n\n检验：$15$ 比走过的 $21$ 个街区短，捷径理应如此。\n\n本课我们把路径、拉线、梯子和杆子变成直角三角形，求出缺少的长度。",
    ),
    watch: t(
      "Decide which length is the hypotenuse: it is the one across from the right angle, such as the wire or the shortcut, never the pole or the ground.",
      "先判断哪个长度是斜边：它是直角所对的边，例如拉线或捷径，绝不是杆子或地面。",
    ),
    hardWatch: t(
      "Answer the question asked: when it asks how much shorter the pole is than the wire, find the pole first and then subtract it from the wire.",
      "回答题目所问：问杆比拉线短多少时，先求出杆高，再用拉线长去减。",
    ),
    tip: t(
      "Perpendicular directions such as east and north form a right angle, so the straight route between the ends is the hypotenuse. A walk of $6$ blocks east and $8$ north has a direct distance of $\\sqrt{36 + 64} = 10$. The sum, $14$, is the walked route and not the shortcut.",
      "东和北这样互相垂直的方向构成直角，所以两端之间的直线路线是斜边。向东走 $6$ 个街区再向北走 $8$ 个，直线距离是 $\\sqrt{36 + 64} = 10$。和 $14$ 是走过的路程，不是捷径。",
    ),
    hardTip: t(
      "A wire, pole and ground form a right triangle in which the wire is the hypotenuse. Subtract squares for the height, then answer what is asked, which may be a difference. A $10$-foot wire staked $6$ feet from the base gives a pole of $8$ feet, so the pole is $2$ feet shorter.",
      "绳索、杆子和地面构成直角三角形，绳索是斜边。把平方相减求高度，再回答所问的内容，可能是一个差。$10$ 英尺的绳索固定在离杆底 $6$ 英尺处，杆高 $8$ 英尺，所以杆子短 $2$ 英尺。",
    ),
  },
  "act-exam-problem-solving-with-special-triangles": {
    intro: t(
      "A square tile has side $5$. Its diagonal splits it into two $45$-$45$-$90$ triangles, so the diagonal is $5\\sqrt{2}$. A ramp at $30^\\circ$ makes a $30$-$60$-$90$ triangle, where the rise is half the ramp.\n\nCheck: $5^2 + 5^2 = 50 = (5\\sqrt{2})^2$.\n\nIn this lesson we use the side ratios $1 : 1 : \\sqrt{2}$ and $1 : \\sqrt{3} : 2$ to find sides without a calculator.",
      "一块正方形瓷砖边长 $5$。对角线把它分成两个 $45$-$45$-$90$ 三角形，所以对角线长 $5\\sqrt{2}$。倾角 $30^\\circ$ 的斜坡构成 $30$-$60$-$90$ 三角形，升高等于斜坡长的一半。\n\n检验：$5^2 + 5^2 = 50 = (5\\sqrt{2})^2$。\n\n本课我们用边长比 $1 : 1 : \\sqrt{2}$ 和 $1 : \\sqrt{3} : 2$，不用计算器求边长。",
    ),
    watch: t(
      "$\\sqrt{2}$ goes with $45^\\circ$ and $\\sqrt{3}$ goes with $30^\\circ$ and $60^\\circ$: a square's diagonal is a side times $\\sqrt{2}$, not $\\sqrt{3}$.",
      "$\\sqrt{2}$ 对应 $45^\\circ$，$\\sqrt{3}$ 对应 $30^\\circ$ 和 $60^\\circ$：正方形的对角线是边长乘 $\\sqrt{2}$，不是 $\\sqrt{3}$。",
    ),
    hardWatch: t(
      "In a $30$-$60$-$90$ triangle the side opposite $30^\\circ$ is the shortest, half the hypotenuse: a ramp of $12$ rises $6$, and runs $6\\sqrt{3}$ along the ground.",
      "在 $30$-$60$-$90$ 三角形中，$30^\\circ$ 的对边最短，等于斜边的一半：长 $12$ 的斜坡升高 $6$，地面长度为 $6\\sqrt{3}$。",
    ),
    tip: t(
      "A square's diagonal creates two $45$-$45$-$90$ triangles, whose sides are in the ratio $1 : 1 : \\sqrt{2}$. So the diagonal is $s\\sqrt{2}$, and a square of side $7$ has diagonal $7\\sqrt{2}$. Doubling the side, or using $\\sqrt{3}$ from the other special triangle, gives the wrong options.",
      "正方形的对角线形成两个 $45$-$45$-$90$ 三角形，边长之比为 $1 : 1 : \\sqrt{2}$。所以对角线是 $s\\sqrt{2}$，边长 $7$ 的正方形对角线是 $7\\sqrt{2}$。把边长加倍，或者用另一种特殊三角形的 $\\sqrt{3}$，都是错误选项。",
    ),
    hardTip: t(
      "A $30$-$60$-$90$ triangle has sides in the ratio $1 : \\sqrt{3} : 2$, so the side opposite $30^\\circ$ is half the hypotenuse. A slide $14$ feet long at $30^\\circ$ rises $7$ feet. Multiplying by $\\sqrt{3}$ gives the horizontal run, which is the side opposite $60^\\circ$, and not the height.",
      "$30$-$60$-$90$ 三角形的边长之比为 $1 : \\sqrt{3} : 2$，所以 $30^\\circ$ 所对的边是斜边的一半。长 $14$ 英尺、倾角 $30^\\circ$ 的滑梯升高 $7$ 英尺。乘 $\\sqrt{3}$ 得到的是水平距离，即 $60^\\circ$ 所对的边，而不是高度。",
    ),
  },
  "act-exam-finding-trigonometric-ratios": {
    intro: t(
      "A right triangle has legs $6$ and $8$ and hypotenuse $10$. From the angle $A$ whose opposite leg is $6$: $\\sin A = \\frac{6}{10}$, $\\cos A = \\frac{8}{10}$ and $\\tan A = \\frac{6}{8}$.\n\nCheck: $\\left(\\frac{6}{10}\\right)^2 + \\left(\\frac{8}{10}\\right)^2 = 1$.\n\nIn this lesson we label the sides from a given angle and form sine, cosine and tangent, in a figure or from side names.",
      "一个直角三角形直角边为 $6$ 和 $8$，斜边为 $10$。从对边为 $6$ 的角 $A$ 看：$\\sin A = \\frac{6}{10}$，$\\cos A = \\frac{8}{10}$，$\\tan A = \\frac{6}{8}$。\n\n检验：$\\left(\\frac{6}{10}\\right)^2 + \\left(\\frac{8}{10}\\right)^2 = 1$。\n\n本课我们从给定的角标出各边，在图中或由边名写出正弦、余弦和正切。",
    ),
    watch: t(
      "Opposite and adjacent depend on the angle: the leg opposite $A$ is adjacent to the other acute angle. Label the sides from the angle asked about each time.",
      "对边与邻边取决于是哪个角：$A$ 的对边是另一个锐角的邻边。每次都从所问的角出发标出各边。",
    ),
    hardWatch: t(
      "With only vertex names, the side that does not touch the angle is opposite: in right triangle $RST$ with the right angle at $S$, $RS$ is opposite $T$.",
      "只有顶点名称时，不经过该角的边是对边：在直角在 $S$ 的直角三角形 $RST$ 中，$RS$ 是 $T$ 的对边。",
    ),
    tip: t(
      "Label the sides from the named angle: sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, tangent is opposite over adjacent. In a $3$-$4$-$5$ triangle with the side $3$ opposite $A$, $\\cos A = \\frac{4}{5}$. Mixing the opposite and adjacent sides gives the sine instead.",
      "从所给的角来标记各边：正弦是对边比斜边，余弦是邻边比斜边，正切是对边比邻边。在 $3$-$4$-$5$ 三角形中，边 $3$ 与 $A$ 相对，$\\cos A = \\frac{4}{5}$。把对边和邻边弄混，得到的就是正弦了。",
    ),
    hardTip: t(
      "With no figure, sketch the triangle from its letters, placing the right angle first. If angle $B$ is right, $AB = 3$ and $BC = 4$, then from $C$ the opposite side is $\\overline{AB}$ and the adjacent side is $\\overline{BC}$, so $\\tan C = \\frac{3}{4}$. The reciprocal is the tangent of the other acute angle.",
      "没有图时，按字母画出三角形，先定直角。若角 $B$ 是直角，$AB = 3$，$BC = 4$，则从 $C$ 看，对边是 $\\overline{AB}$，邻边是 $\\overline{BC}$，所以 $\\tan C = \\frac{3}{4}$。它的倒数是另一个锐角的正切。",
    ),
  },
  "act-exam-finding-a-trigonometric-ratio-from-other-ratios": {
    intro: t(
      "A ramp has $\\sin \\theta = \\frac{3}{5}$. Read it as a triangle with opposite leg $3$ and hypotenuse $5$; the other leg is $\\sqrt{25 - 9} = 4$, so $\\cos \\theta = \\frac{4}{5}$ and $\\tan \\theta = \\frac{3}{4}$.\n\nCheck: $3^2 + 4^2 = 5^2$.\n\nIn this lesson we build a triangle from one ratio to find the others, and choose signs by quadrant.",
      "一个斜坡满足 $\\sin \\theta = \\frac{3}{5}$。把它看成对边 $3$、斜边 $5$ 的三角形；另一条直角边为 $\\sqrt{25 - 9} = 4$，所以 $\\cos \\theta = \\frac{4}{5}$，$\\tan \\theta = \\frac{3}{4}$。\n\n检验：$3^2 + 4^2 = 5^2$。\n\n本课我们由一个比值作出三角形，求出其余比值，并按象限确定符号。",
    ),
    watch: t(
      "Tangent is opposite over adjacent, so it needs the missing leg: from $\\cos \\theta = \\frac{5}{13}$, find the opposite leg $12$ first, then $\\tan \\theta = \\frac{12}{5}$.",
      "正切是对边比邻边，需要求出缺少的直角边：由 $\\cos \\theta = \\frac{5}{13}$ 先求对边 $12$，再得 $\\tan \\theta = \\frac{12}{5}$。",
    ),
    hardWatch: t(
      "The triangle gives the size; the quadrant gives the sign. Between $180^\\circ$ and $270^\\circ$ both sine and cosine are negative, while tangent is positive.",
      "三角形给出大小，象限给出符号。在 $180^\\circ$ 到 $270^\\circ$ 之间，正弦与余弦都为负，而正切为正。",
    ),
    tip: t(
      "Turn the given ratio into a right triangle, find the third side with the Pythagorean theorem, then read off the requested ratio. For $\\cos \\theta = \\frac{8}{17}$: adjacent $8$, hypotenuse $17$, opposite $15$. So $\\tan \\theta = \\frac{15}{8}$. Inverting the fraction gives the tangent of the complementary angle.",
      "把给定的比值变成直角三角形，用勾股定理求第三边，再读出所求的比值。对 $\\cos \\theta = \\frac{8}{17}$：邻边 $8$，斜边 $17$，对边 $15$。所以 $\\tan \\theta = \\frac{15}{8}$。把分数颠倒，得到的是余角的正切。",
    ),
    hardTip: t(
      "Outside the first quadrant, the triangle gives the size and the quadrant gives the sign. In the third quadrant, sine and cosine are negative and tangent is positive. With $\\tan \\theta = \\frac{3}{4}$ there, the triangle is $3$-$4$-$5$, so $\\cos \\theta = -\\frac{4}{5}$. Leaving off the sign is the trap.",
      "不在第一象限时，三角形决定大小，象限决定符号。第三象限中正弦和余弦为负，正切为正。在那里 $\\tan \\theta = \\frac{3}{4}$ 时，三角形是 $3$-$4$-$5$，所以 $\\cos \\theta = -\\frac{4}{5}$。漏掉符号就是陷阱。",
    ),
  },
  "act-exam-using-cofunction-relationships": {
    intro: t(
      "In a right triangle with a $35^\\circ$ angle, the other acute angle is $55^\\circ$. The leg opposite $35^\\circ$ is next to $55^\\circ$, so $\\sin 35^\\circ = \\cos 55^\\circ$.\n\nCheck: $35 + 55 = 90$, and both ratios are the same leg over the same hypotenuse.\n\nIn this lesson we swap sine and cosine between complementary angles, with degrees or with the two acute angles of a triangle.",
      "在含 $35^\\circ$ 角的直角三角形中，另一个锐角为 $55^\\circ$。$35^\\circ$ 的对边是 $55^\\circ$ 的邻边，所以 $\\sin 35^\\circ = \\cos 55^\\circ$。\n\n检验：$35 + 55 = 90$，两个比值都是同一条直角边比同一条斜边。\n\n本课我们在互余的两个角之间互换正弦与余弦，可以用度数，也可以用三角形的两个锐角。",
    ),
    watch: t(
      "A cofunction swaps both the function and the angle: $\\sin 20^\\circ = \\cos 70^\\circ$, not $\\cos 20^\\circ$ and not $\\sin 70^\\circ$.",
      "余函数关系要同时换函数和角：$\\sin 20^\\circ = \\cos 70^\\circ$，不是 $\\cos 20^\\circ$，也不是 $\\sin 70^\\circ$。",
    ),
    hardWatch: t(
      "For the acute angles $A$ and $B$ of one right triangle, $\\sin A = \\cos B$ and $\\cos A = \\sin B$; the other leg over the hypotenuse is a different number.",
      "对同一直角三角形的两个锐角 $A$、$B$，有 $\\sin A = \\cos B$，$\\cos A = \\sin B$；另一条直角边比斜边是另一个数。",
    ),
    tip: t(
      "The sine of an angle equals the cosine of its complement: $\\sin \\theta = \\cos(90^\\circ - \\theta)$. So $\\sin 35^\\circ = \\cos 55^\\circ$. The change must happen in both the function and the angle: $\\cos 35^\\circ$ or $\\sin 55^\\circ$ alone is a different value.",
      "一个角的正弦等于它余角的余弦：$\\sin \\theta = \\cos(90^\\circ - \\theta)$。所以 $\\sin 35^\\circ = \\cos 55^\\circ$。函数和角度都要变：只有 $\\cos 35^\\circ$ 或 $\\sin 55^\\circ$ 都是另一个值。",
    ),
    hardTip: t(
      "In a right triangle, the acute angles are complementary, and the side opposite one is adjacent to the other. Therefore $\\sin B = \\cos A$, with no calculation. If $\\cos A = \\frac{3}{5}$, then $\\sin B = \\frac{3}{5}$. Computing $\\sin A = \\frac{4}{5}$ answers about the wrong angle.",
      "直角三角形中，两个锐角互余，一个角的对边是另一个角的邻边。因此 $\\sin B = \\cos A$，无需计算。若 $\\cos A = \\frac{3}{5}$，则 $\\sin B = \\frac{3}{5}$。算出 $\\sin A = \\frac{4}{5}$ 就答成了另一个角。",
    ),
  },
  "act-exam-finding-a-side-from-a-trigonometric-ratio": {
    intro: t(
      "A kite string $20$ meters long makes an angle $A$ with the ground, and $\\sin A = \\frac{3}{5}$. The height is opposite $A$ and the string is the hypotenuse, so height $= 20 \\cdot \\frac{3}{5} = 12$ meters.\n\nCheck: $\\frac{12}{20} = \\frac{3}{5}$.\n\nIn this lesson we pick the ratio that links the known side with the wanted side, and solve for the side.",
      "一根长 $20$ 米的风筝线与地面成角 $A$，$\\sin A = \\frac{3}{5}$。高度是 $A$ 的对边，线是斜边，所以高度 $= 20 \\cdot \\frac{3}{5} = 12$ 米。\n\n检验：$\\frac{12}{20} = \\frac{3}{5}$。\n\n本课我们选出联系已知边与所求边的比值，再解出那条边。",
    ),
    watch: t(
      "Multiply the known side by the ratio, not by its denominator: hypotenuse $26$ with $\\sin A = \\frac{5}{13}$ gives $26 \\cdot \\frac{5}{13} = 10$.",
      "用已知边乘以比值，而不是乘它的分母：斜边 $26$、$\\sin A = \\frac{5}{13}$ 得 $26 \\cdot \\frac{5}{13} = 10$。",
    ),
    hardWatch: t(
      "For an angle of elevation, the height is opposite and the ground distance is adjacent, so tangent links them: $h = 40 \\cdot \\frac{3}{4} = 30$.",
      "仰角问题中高度是对边，地面距离是邻边，所以用正切联系：$h = 40 \\cdot \\frac{3}{4} = 30$。",
    ),
    tip: t(
      "A ratio tells a proportion, not the actual lengths. Identify which side the ratio compares with the known side, then multiply. If $\\sin A = \\frac{3}{5}$ and the hypotenuse is $20$, the opposite side is $\\frac{3}{5}(20) = 12$. Reading off the numerator as the length ignores the true size.",
      "比值表示的是比例，而不是实际长度。判断这个比值把哪条边与已知边相比，再相乘。若 $\\sin A = \\frac{3}{5}$，斜边是 $20$，对边是 $\\frac{3}{5}(20) = 12$。直接把分子读作长度就忽略了实际大小。",
    ),
    hardTip: t(
      "In a real scene, the distance along level ground is the side adjacent to the angle of elevation, and the height is the opposite side. So height equals distance times $\\tan \\theta$. Standing $40$ meters away with $\\tan \\theta = \\frac{3}{4}$ gives $30$ meters. Dividing by the ratio reverses the relation.",
      "实际情境中，水平距离是仰角的邻边，高度是对边。所以高度等于距离乘 $\\tan \\theta$。站在 $40$ 米外，$\\tan \\theta = \\frac{3}{4}$，高度是 $30$ 米。除以这个比值就把关系弄反了。",
    ),
  },
  "act-exam-finding-perimeters-of-figures": {
    intro: t(
      "A rectangular pen is $20$ feet long and $6$ feet wide. Fencing goes around all four sides: $2(20) + 2(6) = 52$ feet.\n\nCheck: $20 + 6 + 20 + 6 = 52$.\n\nIn this lesson we add up the sides of rectangles and regular polygons, and move between a side and a perimeter.",
      "一个长方形围栏长 $20$ 英尺、宽 $6$ 英尺。栅栏围住四条边：$2(20) + 2(6) = 52$ 英尺。\n\n检验：$20 + 6 + 20 + 6 = 52$。\n\n本课我们把长方形与正多边形的边相加，并在边长与周长之间换算。",
    ),
    watch: t(
      "Perimeter is a length around the edge, area is the space inside: a $20$ by $6$ pen has perimeter $52$ feet and area $120$ square feet.",
      "周长是绕边一圈的长度，面积是内部的大小：$20 \\times 6$ 的围栏周长 $52$ 英尺，面积 $120$ 平方英尺。",
    ),
    hardWatch: t(
      "Go through one side: a square of perimeter $36$ has side $9$, so a regular hexagon with that side has perimeter $6 \\times 9 = 54$.",
      "先求一条边：周长 $36$ 的正方形边长为 $9$，边长相同的正六边形周长为 $6 \\times 9 = 54$。",
    ),
    tip: t(
      "Perimeter is the distance around, so a rectangle uses $2\\ell + 2w$. A pen $9$ by $4$ needs $26$ units of fencing. The tempting wrong values are the area, $36$, and the sum of just one length and one width, $13$, which covers only half the way around.",
      "周长是绕一圈的距离，所以长方形用 $2\\ell + 2w$。$9$ 乘 $4$ 的围栏需要 $26$ 个单位。诱人的错误值是面积 $36$，以及只加一条长和一条宽的 $13$，那只走了半圈。",
    ),
    hardTip: t(
      "Move between regular shapes through the common side. Divide the known perimeter by its number of sides, then multiply by the other shape's count: pentagons have $5$, hexagons $6$ and octagons $8$. A square of perimeter $40$ shares side $10$ with a hexagon of perimeter $60$. Equal sides do not mean equal perimeters.",
      "通过共同的边长在正多边形之间转换。用已知周长除以它的边数，再乘另一个图形的边数：五边形 $5$ 条，六边形 $6$ 条，八边形 $8$ 条。周长 $40$ 的正方形与周长 $60$ 的六边形边长同为 $10$。边长相等并不等于周长相等。",
    ),
  },
  "act-exam-finding-areas-involving-circles": {
    intro: t(
      "A round table has radius $3$ feet. Its top has area $\\pi r^2 = 9\\pi$ square feet, while its edge has length $2\\pi r = 6\\pi$ feet.\n\nCheck: the table fits in a $6$ by $6$ square of area $36$, and $9\\pi \\approx 28$ is a bit more than three quarters of it.\n\nIn this lesson we find the area of a circle from its radius, its diameter or its circumference.",
      "一张圆桌半径 $3$ 英尺。桌面面积为 $\\pi r^2 = 9\\pi$ 平方英尺，桌边长为 $2\\pi r = 6\\pi$ 英尺。\n\n检验：桌子可放进面积 $36$ 的 $6 \\times 6$ 正方形，而 $9\\pi \\approx 28$，略大于它的四分之三。\n\n本课我们由半径、直径或周长求圆的面积。",
    ),
    watch: t(
      "Square the radius, not the diameter: a circle with diameter $10$ has area $25\\pi$, not $100\\pi$.",
      "要把半径平方，而不是直径：直径 $10$ 的圆面积为 $25\\pi$，不是 $100\\pi$。",
    ),
    hardWatch: t(
      "From a circumference, find the radius first: $2\\pi r = 14\\pi$ gives $r = 7$ and area $49\\pi$, not $196\\pi$.",
      "由周长先求半径：$2\\pi r = 14\\pi$ 得 $r = 7$，面积为 $49\\pi$，不是 $196\\pi$。",
    ),
    tip: t(
      "Area is $\\pi r^2$, using the radius. Check the figure: if a diameter is marked, halve it first. A radius of $5$ gives $25\\pi$. The value $10\\pi$ is the circumference, a common wrong option, and squaring a diameter without halving makes the area four times too large.",
      "面积是 $\\pi r^2$，用的是半径。看清图：如果标的是直径，先减半。半径 $5$ 时面积是 $25\\pi$。$10\\pi$ 是周长，这是常见的错误选项；不减半就把直径平方，面积会大到四倍。",
    ),
    hardTip: t(
      "Circumference gives the radius, and the radius gives the area. Solve $2\\pi r = C$ first, then square. From $C = 14\\pi$: $r = 7$, so the area is $49\\pi$. The number in front of $\\pi$ is the diameter, so squaring it directly gives an area four times too big.",
      "周长给出半径，半径给出面积。先解 $2\\pi r = C$，再平方。由 $C = 14\\pi$：$r = 7$，所以面积是 $49\\pi$。$\\pi$ 前面的数是直径，直接平方得到的面积会大到四倍。",
    ),
  },
  "act-exam-finding-arc-length": {
    intro: t(
      "A pizza of radius $6$ inches is cut into a $60^\\circ$ slice. The whole crust is $2\\pi(6) = 12\\pi$ inches, and the slice takes $\\frac{60}{360} = \\frac{1}{6}$ of it: $2\\pi$ inches.\n\nCheck: six such slices give $6 \\times 2\\pi = 12\\pi$, the whole crust.\n\nIn this lesson we find arc lengths as a share of the circumference, and the distance a turning wheel rolls.",
      "一个半径 $6$ 英寸的比萨切出 $60^\\circ$ 的一块。整圈饼边长 $2\\pi(6) = 12\\pi$ 英寸，这一块占 $\\frac{60}{360} = \\frac{1}{6}$：$2\\pi$ 英寸。\n\n检验：六块合起来 $6 \\times 2\\pi = 12\\pi$，正是整圈饼边。\n\n本课我们把弧长看作周长的一部分来求，并求转动的轮子走过的距离。",
    ),
    watch: t(
      "Arc length is a share of the circumference $2\\pi r$, not of the area $\\pi r^2$: a $90^\\circ$ arc of radius $4$ is $2\\pi$, not $4\\pi$.",
      "弧长是周长 $2\\pi r$ 的一部分，不是面积 $\\pi r^2$ 的一部分：半径 $4$ 的 $90^\\circ$ 弧长为 $2\\pi$，不是 $4\\pi$。",
    ),
    hardWatch: t(
      "Count full turns and the extra angle separately: $3$ turns and $90^\\circ$ more on a wheel of circumference $8\\pi$ is $24\\pi + 2\\pi = 26\\pi$.",
      "整圈与多转的角分开算：周长 $8\\pi$ 的轮子转 $3$ 圈又 $90^\\circ$，共 $24\\pi + 2\\pi = 26\\pi$。",
    ),
    tip: t(
      "An arc is a fraction of the circumference: $\\frac{\\theta}{360} \\cdot 2\\pi r$. Reduce the fraction, then multiply. A $60^\\circ$ sector with radius $12$ has arc $\\frac{1}{6}(24\\pi) = 4\\pi$. Using $\\pi r^2$ gives the sector's area instead of the length around its edge.",
      "弧是周长的一部分：$\\frac{\\theta}{360} \\cdot 2\\pi r$。先约分，再相乘。圆心角 $60^\\circ$、半径 $12$ 的扇形，弧长是 $\\frac{1}{6}(24\\pi) = 4\\pi$。用 $\\pi r^2$ 得到的是扇形面积，而不是边缘的长度。",
    ),
    hardTip: t(
      "Each full turn travels one circumference, and any leftover angle adds an arc. With radius $10$, two turns and a further $90^\\circ$: $2(20\\pi) + \\frac{1}{4}(20\\pi) = 45\\pi$. Leaving out either the full turns or the leftover is the trap, so compute them separately and add.",
      "每转一整圈走过一个周长，剩下的角再加一段弧。半径 $10$，转两圈再加 $90^\\circ$：$2(20\\pi) + \\frac{1}{4}(20\\pi) = 45\\pi$。漏掉整圈或剩余部分就是陷阱，所以分开计算再相加。",
    ),
  },
  "act-exam-writing-the-equation-of-a-circle": {
    intro: t(
      "A sprinkler at $(2, -3)$ waters everything within $4$ meters. The edge of the wet circle is every point $4$ from the center: $(x - 2)^2 + (y + 3)^2 = 16$.\n\nCheck: the point $(6, -3)$ is $4$ to the right of the center, and $4^2 + 0 = 16$.\n\nIn this lesson we write the equation of a circle from its center and radius, or from its center and a point on it.",
      "一个喷头位于 $(2, -3)$，浇湿 $4$ 米以内的一切。湿圆的边缘是到圆心距离为 $4$ 的所有点：$(x - 2)^2 + (y + 3)^2 = 16$。\n\n检验：点 $(6, -3)$ 在圆心右侧 $4$ 处，而 $4^2 + 0 = 16$。\n\n本课我们由圆心和半径，或由圆心和圆上一点，写出圆的等式。",
    ),
    watch: t(
      "Subtract the center and square the radius: center $(-1, 5)$ and radius $3$ give $(x + 1)^2 + (y - 5)^2 = 9$, not $= 3$ and not $(x - 1)^2$.",
      "减去圆心坐标，并把半径平方：圆心 $(-1, 5)$、半径 $3$ 得 $(x + 1)^2 + (y - 5)^2 = 9$，右边不是 $3$，也不是 $(x - 1)^2$。",
    ),
    hardWatch: t(
      "A point on the circle gives the radius by the distance formula: from $(0, 0)$ to $(6, 8)$ the radius is $10$, so the right side is $100$, not $14$.",
      "圆上一点用距离公式给出半径：从 $(0, 0)$ 到 $(6, 8)$ 半径为 $10$，所以右边是 $100$，不是 $14$。",
    ),
    tip: t(
      "A circle with center $(h, k)$ and radius $r$ has the equation $(x - h)^2 + (y - k)^2 = r^2$. For center $(2, -5)$ and radius $4$: $(x - 2)^2 + (y + 5)^2 = 16$. Two traps appear: keeping the center's printed signs, and writing $r$ rather than $r^2$ on the right.",
      "圆心 $(h, k)$、半径 $r$ 的圆，方程是 $(x - h)^2 + (y - k)^2 = r^2$。圆心 $(2, -5)$、半径 $4$：$(x - 2)^2 + (y + 5)^2 = 16$。有两个陷阱：沿用圆心坐标原有的符号，以及右边写 $r$ 而不是 $r^2$。",
    ),
    hardTip: t(
      "If a point on the circle replaces the radius, find $r^2$ directly: square the changes in $x$ and $y$ from the center, and add. With center $(1, 1)$ through $(6, 13)$: $r^2 = 25 + 144 = 169$, so $(x - 1)^2 + (y - 1)^2 = 169$. No root is needed, and $13$ alone on the right is wrong.",
      "如果给的是圆上一点而不是半径，就直接求 $r^2$：把 $x$ 和 $y$ 相对圆心的变化量平方再相加。圆心 $(1, 1)$，过 $(6, 13)$：$r^2 = 25 + 144 = 169$，所以 $(x - 1)^2 + (y - 1)^2 = 169$。不需要开方，右边只写 $13$ 就错了。",
    ),
  },
  "act-exam-problem-solving-with-circles": {
    intro: t(
      "A radar screen shows $(x - 3)^2 + (y + 1)^2 = 25$. The right side is $r^2$, so the radius is $5$, the area is $25\\pi$, and the rightmost point is $(3 + 5, -1) = (8, -1)$.\n\nCheck: $(8 - 3)^2 + 0 = 25$.\n\nIn this lesson we read the radius and center from an equation and use them for area and tangent lines.",
      "一块雷达屏显示 $(x - 3)^2 + (y + 1)^2 = 25$。右边是 $r^2$，所以半径为 $5$，面积为 $25\\pi$，最右点为 $(3 + 5, -1) = (8, -1)$。\n\n检验：$(8 - 3)^2 + 0 = 25$。\n\n本课我们从等式读出半径与圆心，并用它们求面积和切线。",
    ),
    watch: t(
      "The number on the right is already $r^2$: with $= 36$ the area is $36\\pi$, not $36^2\\pi$, and the radius is $6$.",
      "右边的数已经是 $r^2$：$= 36$ 时面积为 $36\\pi$，不是 $36^2\\pi$，半径为 $6$。",
    ),
    hardWatch: t(
      "A vertical tangent line sits one radius left or right of the center: for center $(2, 4)$ and radius $3$, the right tangent is $x = 5$ and the left one is $x = -1$.",
      "竖直切线位于圆心左右一个半径处：圆心 $(2, 4)$、半径 $3$ 时，右切线为 $x = 5$，左切线为 $x = -1$。",
    ),
    tip: t(
      "In standard form, the right side is already $r^2$. Since area is $\\pi r^2$, the area is simply that number times $\\pi$. For $(x - 1)^2 + (y + 2)^2 = 49$, the area is $49\\pi$. Squaring the $49$ again is the trap, and $14\\pi$ is the circumference.",
      "标准形式中，右边已经是 $r^2$。面积是 $\\pi r^2$，所以就是这个数乘 $\\pi$。$(x - 1)^2 + (y + 2)^2 = 49$ 的面积是 $49\\pi$。把 $49$ 再平方就是陷阱，$14\\pi$ 是周长。",
    ),
    hardTip: t(
      "A vertical tangent touches the circle at its extreme left or right point, one radius from the center horizontally. So a line to the right is $x = h + r$, and one to the left is $x = h - r$. For $(x - 2)^2 + (y + 1)^2 = 16$, the right tangent is $x = 6$. Use $r$, not $r^2$.",
      "竖直切线在圆的最左或最右点与圆相切，距圆心水平方向一个半径。所以右侧的线是 $x = h + r$，左侧的线是 $x = h - r$。对 $(x - 2)^2 + (y + 1)^2 = 16$，右侧切线是 $x = 6$。要用 $r$，不是 $r^2$。",
    ),
  },
  "act-exam-further-problem-solving-with-circles": {
    intro: t(
      "A circle comes written out as $x^2 + y^2 - 6x - 4y - 12 = 0$. Halving $-6$ and $-4$ gives $(x - 3)^2 + (y - 2)^2 = 12 + 9 + 4 = 25$: center $(3, 2)$, radius $5$.\n\nCheck: $(x - 3)^2 = x^2 - 6x + 9$ and $(y - 2)^2 = y^2 - 4y + 4$ give back the terms.\n\nIn this lesson we complete the square in $x$ and in $y$ to find the center and radius of an expanded circle.",
      "一个圆写成展开式 $x^2 + y^2 - 6x - 4y - 12 = 0$。把 $-6$ 和 $-4$ 减半，得 $(x - 3)^2 + (y - 2)^2 = 12 + 9 + 4 = 25$：圆心 $(3, 2)$，半径 $5$。\n\n检验：$(x - 3)^2 = x^2 - 6x + 9$，$(y - 2)^2 = y^2 - 4y + 4$，还原出原来的项。\n\n本课我们对 $x$ 和 $y$ 分别配方，求出展开式中圆的圆心与半径。",
    ),
    watch: t(
      "The center has the opposite sign of the halved coefficient: $-8x$ halves to $-4$, which gives $(x - 4)^2$ and an $x$-coordinate of $4$, not $-4$.",
      "圆心坐标与减半后的系数符号相反：$-8x$ 减半为 $-4$，得 $(x - 4)^2$，$x$ 坐标为 $4$，不是 $-4$。",
    ),
    hardWatch: t(
      "Add the squares you created to both sides, then take the square root: the right side $25$ means a radius of $5$, not $25$.",
      "把配方加上的平方数同时加到两边，再开平方：右边是 $25$ 意味着半径为 $5$，不是 $25$。",
    ),
    tip: t(
      "Group each variable and complete the square: halve each linear coefficient. The center's coordinates are those halves with reversed signs. For $x^2 + y^2 - 4x + 10y + c = 0$: halves are $-2$ and $5$, so the center is $(2, -5)$. Keeping the halves' signs produces the mirror-image point, which is a likely wrong option.",
      "把每个变量分组并配方：把一次项系数减半。圆心坐标就是这两个一半，符号相反。对 $x^2 + y^2 - 4x + 10y + c = 0$：一半是 $-2$ 和 $5$，所以圆心是 $(2, -5)$。保留一半的符号会得到对称的点，这是很可能的错误选项。",
    ),
    hardTip: t(
      "Beyond the center, track what gets added: the square of each half goes to the right side, as does the constant after moving. For $x^2 + y^2 - 4x + 10y - 7 = 0$: $r^2 = 7 + 4 + 25 = 36$, so $r = 6$. Forgetting the added squares, or stopping at $r^2$, is wrong.",
      "除了圆心，还要记下所加的量：每个一半的平方都加到右边，移项后的常数也在右边。对 $x^2 + y^2 - 4x + 10y - 7 = 0$：$r^2 = 7 + 4 + 25 = 36$，所以 $r = 6$。忘了所加的平方，或者停在 $r^2$ 上，都是错的。",
    ),
  },
  "act-exam-using-slopes-of-parallel-lines": {
    intro: t(
      "Two parallel bike lanes are painted on a grid; one follows $y = 2x + 1$. A parallel lane has the same slope $2$, and through $(3, 4)$ it is $y = 2x - 2$, since $4 = 2(3) + b$ gives $b = -2$.\n\nCheck: $2(3) - 2 = 4$.\n\nIn this lesson we read the slope of a line in any form and write parallel lines through a point.",
      "网格上画着两条平行的自行车道，一条沿 $y = 2x + 1$。平行车道斜率同为 $2$，过 $(3, 4)$ 时为 $y = 2x - 2$，因为 $4 = 2(3) + b$ 得 $b = -2$。\n\n检验：$2(3) - 2 = 4$。\n\n本课我们读出任意形式直线的斜率，并写出过某点的平行线。",
    ),
    watch: t(
      "Solve for $y$ before reading the slope: $3x + 2y = 8$ becomes $y = -\\frac{3}{2}x + 4$, so the slope is $-\\frac{3}{2}$, not $3$ or $\\frac{3}{2}$.",
      "先解出 $y$ 再读斜率：$3x + 2y = 8$ 化为 $y = -\\frac{3}{2}x + 4$，斜率为 $-\\frac{3}{2}$，不是 $3$，也不是 $\\frac{3}{2}$。",
    ),
    hardWatch: t(
      "Parallel lines share the slope, not the intercept: find the new intercept from the point, $b = y - mx$.",
      "平行线斜率相同，截距不同：用给定的点求新的截距，$b = y - mx$。",
    ),
    tip: t(
      "Parallel lines share a slope, so rewrite the equation as $y = mx + b$ and read $m$. From $3x + 4y = 8$: $y = -\\frac{3}{4}x + 2$, so the slope is $-\\frac{3}{4}$. The common slips are reading the coefficient of $x$ directly, and dropping the sign when moving the term across.",
      "平行线斜率相同，所以把方程改写为 $y = mx + b$，读出 $m$。由 $3x + 4y = 8$：$y = -\\frac{3}{4}x + 2$，所以斜率是 $-\\frac{3}{4}$。常见疏漏是直接读 $x$ 的系数，以及移项时丢了符号。",
    ),
    hardTip: t(
      "Keep the slope and replace the intercept: substitute the given point in $y = mx + b$ to find the new $b$. A line through $(2, 3)$ parallel to $y = 2x + 9$ has $3 = 4 + b$, so $b = -1$. Keeping the old intercept describes the original line itself.",
      "保留斜率，更换截距：把给定的点代入 $y = mx + b$，求出新的 $b$。过 $(2, 3)$ 且平行于 $y = 2x + 9$ 的直线：$3 = 4 + b$，所以 $b = -1$。沿用旧的截距，描述的就是原来那条直线。",
    ),
  },
  "act-exam-using-slopes-of-perpendicular-lines": {
    intro: t(
      "A street runs with slope $\\frac{2}{3}$, and a cross street meets it at a right angle. Perpendicular slopes are negative reciprocals, so the cross street has slope $-\\frac{3}{2}$.\n\nCheck: $\\frac{2}{3} \\cdot \\left(-\\frac{3}{2}\\right) = -1$.\n\nIn this lesson we find perpendicular slopes and use them to write and evaluate perpendicular lines.",
      "一条街的斜率为 $\\frac{2}{3}$，一条横街与它垂直相交。互相垂直的直线斜率互为负倒数，所以横街斜率为 $-\\frac{3}{2}$。\n\n检验：$\\frac{2}{3} \\cdot \\left(-\\frac{3}{2}\\right) = -1$。\n\n本课我们求垂直直线的斜率，并用它写出垂线、求出线上的值。",
    ),
    watch: t(
      "Do both steps: flip the fraction and change the sign. The perpendicular of $\\frac{4}{5}$ is $-\\frac{5}{4}$, not $\\frac{5}{4}$ or $-\\frac{4}{5}$.",
      "两步都要做：颠倒分数并变号。$\\frac{4}{5}$ 的垂线斜率是 $-\\frac{5}{4}$，不是 $\\frac{5}{4}$，也不是 $-\\frac{4}{5}$。",
    ),
    hardWatch: t(
      "Use the new slope with the new intercept: perpendicular to $y = \\frac{1}{2}x + 1$ with intercept $3$ is $y = -2x + 3$, which is $-3$ at $x = 3$.",
      "新斜率要配新截距：与 $y = \\frac{1}{2}x + 1$ 垂直、截距为 $3$ 的直线是 $y = -2x + 3$，在 $x = 3$ 时为 $-3$。",
    ),
    tip: t(
      "Perpendicular slopes are negative reciprocals: flip the fraction and change the sign, so their product is $-1$. A slope of $\\frac{4}{5}$ pairs with $-\\frac{5}{4}$. Each option wrong in one way appears: $\\frac{5}{4}$ only flips, and $-\\frac{4}{5}$ only changes the sign. Both operations are required.",
      "垂直直线的斜率互为负倒数：颠倒分数并改变符号，所以它们的积是 $-1$。斜率 $\\frac{4}{5}$ 对应 $-\\frac{5}{4}$。每种只错一处的选项都会出现：$\\frac{5}{4}$ 只颠倒了，$-\\frac{4}{5}$ 只变了号。两步都要做。",
    ),
    hardTip: t(
      "Use the negative reciprocal to build the second line with its own intercept, then evaluate at the requested $x$. Perpendicular to $y = 2x + 1$ with intercept $3$: $y = -\\frac{1}{2}x + 3$, and at $x = 4$, $y = 1$. Using the original line's intercept is the distractor.",
      "用负倒数和它自己的截距建立第二条直线，再在所求的 $x$ 处求值。垂直于 $y = 2x + 1$、截距为 $3$：$y = -\\frac{1}{2}x + 3$，$x = 4$ 时 $y = 1$。用原直线的截距是干扰项。",
    ),
  },
  "act-exam-writing-the-equation-of-a-line": {
    intro: t(
      "A phone plan's cost rises $\\$3$ per gigabyte, and $4$ gigabytes cost $\\$20$. The line has slope $3$, and $20 = 3(4) + b$ gives $b = 8$: $y = 3x + 8$.\n\nCheck: $3(4) + 8 = 20$.\n\nIn this lesson we write the equation of a line from a slope and a point, or from two points.",
      "一个手机套餐每 GB 加 $\\$3$，$4$ GB 共 $\\$20$。直线斜率为 $3$，$20 = 3(4) + b$ 得 $b = 8$：$y = 3x + 8$。\n\n检验：$3(4) + 8 = 20$。\n\n本课我们由斜率和一点，或由两点，写出直线的等式。",
    ),
    watch: t(
      "The intercept is where $x = 0$, not the $y$-coordinate of the given point: through $(2, 7)$ with slope $3$, $b = 7 - 6 = 1$, not $7$.",
      "截距是 $x = 0$ 处的值，不是所给点的 $y$ 坐标：过 $(2, 7)$、斜率 $3$ 时 $b = 7 - 6 = 1$，不是 $7$。",
    ),
    hardWatch: t(
      "From two points, find the slope first as rise over run, in the same order: $(1, 2)$ to $(3, 8)$ rises $6$ over a run of $2$, slope $3$.",
      "由两点先求斜率，竖直变化比水平变化，顺序一致：从 $(1, 2)$ 到 $(3, 8)$ 竖直变化 $6$，水平变化 $2$，斜率为 $3$。",
    ),
    tip: t(
      "With a slope and a point, write $y = mx + b$, substitute the point's coordinates, and solve for $b$. For slope $3$ through $(2, 1)$: $1 = 6 + b$, so $b = -5$ and $y = 3x - 5$. Using the point's $y$-coordinate as the intercept works only when $x = 0$.",
      "有斜率和一点时，写出 $y = mx + b$，代入点的坐标，解出 $b$。斜率 $3$、过 $(2, 1)$：$1 = 6 + b$，所以 $b = -5$，$y = 3x - 5$。把点的 $y$ 坐标当作截距，只在 $x = 0$ 时才成立。",
    ),
    hardTip: t(
      "With two points, get the slope first: rise over run, subtracting in the same order on top and bottom. Then proceed from either point. Through $(1, 2)$ and $(3, 8)$, the slope is $3$, and $2 = 3 + b$ gives $y = 3x - 1$. Inverting the fraction is the frequent mistake.",
      "有两点时，先求斜率：升高除以水平距离，分子分母按相同的顺序相减。然后从任一点继续。过 $(1, 2)$ 和 $(3, 8)$，斜率是 $3$，由 $2 = 3 + b$ 得 $y = 3x - 1$。把分数颠倒是常见错误。",
    ),
  },
  "act-exam-interpreting-slope-and-its-changes": {
    intro: t(
      "A bakery's revenue is $R = 4n + 50$ dollars for $n$ loaves. The $4$ multiplies $n$, so each extra loaf adds $\\$4$; the $50$ is the revenue with no loaves sold.\n\nCheck: $n = 10$ gives $90$ and $n = 11$ gives $94$, a rise of $4$.\n\nIn this lesson we say what the slope and the intercept of a model mean, and how far the output moves when the input changes.",
      "一家面包店卖 $n$ 个面包的收入为 $R = 4n + 50$ 美元。$4$ 乘以 $n$，所以每多卖一个面包增加 $\\$4$；$50$ 是一个都没卖时的收入。\n\n检验：$n = 10$ 时为 $90$，$n = 11$ 时为 $94$，增加了 $4$。\n\n本课我们说明模型中斜率与截距的含义，以及输入变化时输出变化多少。",
    ),
    watch: t(
      "The slope is the number multiplying the input, a rate per unit; the constant is the starting value. In $C = 25 + 12h$, the rate is $12$ per hour.",
      "斜率是乘以输入的那个数，表示每单位的变化率；常数是起始值。在 $C = 25 + 12h$ 中，变化率是每小时 $12$。",
    ),
    hardWatch: t(
      "A change in the input changes the output by the slope times that change; the fixed amount does not repeat: $5$ more miles at $\\$2$ per mile adds $\\$10$.",
      "输入变化时，输出变化量等于斜率乘以变化量；固定费用不会重复：每英里 $\\$2$，多 $5$ 英里增加 $\\$10$。",
    ),
    tip: t(
      "In a linear model, the coefficient of the variable is the change per one unit of it, and the constant is the value when the variable is $0$. In $C = 12n + 30$, each extra item adds $12$, while $30$ is the fixed starting cost. Swapping those two meanings is the trap.",
      "线性模型中，变量的系数是变量每增加一个单位的变化，常数是变量为 $0$ 时的值。在 $C = 12n + 30$ 中，每多一件增加 $12$，而 $30$ 是固定的起始费用。把这两个含义调换就是陷阱。",
    ),
    hardTip: t(
      "A change in the output is the slope times the change in the input, and the constant cancels out. With $C = 5 + 3d$, a trip $4$ miles longer costs $12$ dollars more. Substituting $d = 4$ gives $17$, which is the total price of a $4$-mile trip, not the increase.",
      "输出的变化等于斜率乘输入的变化，常数被抵消了。对 $C = 5 + 3d$，行程多 $4$ 英里，就多花 $12$ 美元。代入 $d = 4$ 得到 $17$，那是 $4$ 英里行程的总价，不是增加的部分。",
    ),
  },
  "act-exam-finding-area-in-the-coordinate-plane": {
    intro: t(
      "A plot on a map has corners at $(-2, 1)$ and $(4, 5)$. Its width is $4 - (-2) = 6$ and its height is $5 - 1 = 4$, so its area is $24$ square units.\n\nCheck: counting the grid gives $4$ rows of $6$ squares.\n\nIn this lesson we find side lengths from coordinates and use them for the areas of rectangles and triangles.",
      "地图上一块地的两个角在 $(-2, 1)$ 和 $(4, 5)$。宽为 $4 - (-2) = 6$，高为 $5 - 1 = 4$，所以面积为 $24$ 平方单位。\n\n检验：数网格得 $4$ 行，每行 $6$ 格。\n\n本课我们由坐标求边长，并用它们求长方形与三角形的面积。",
    ),
    watch: t(
      "Subtracting a negative coordinate adds: from $x = -3$ to $x = 2$ the width is $2 - (-3) = 5$, not $-1$.",
      "减去负的坐标等于加：从 $x = -3$ 到 $x = 2$，宽为 $2 - (-3) = 5$，不是 $-1$。",
    ),
    hardWatch: t(
      "For a triangle with a horizontal base, the height is the vertical distance to the third point, wherever it sits left or right, and the area is half of base times height.",
      "对底边水平的三角形，高是第三点到底边的竖直距离，与它偏左偏右无关，面积为底乘高的一半。",
    ),
    tip: t(
      "A rectangle with sides parallel to the axes has side lengths equal to the coordinate differences between opposite vertices. From $(1, 2)$ to $(6, 5)$, the sides are $5$ and $3$, so the area is $15$. Treating the diagonal as a side, or adding instead of multiplying, misses it. Differences with negatives need care.",
      "边与坐标轴平行的长方形，边长等于相对顶点的坐标差。从 $(1, 2)$ 到 $(6, 5)$，边长是 $5$ 和 $3$，所以面积是 $15$。把对角线当作边，或者做加法而不是乘法，都错了。涉及负数的差要小心。",
    ),
    hardTip: t(
      "Find the two vertices sharing a coordinate: they give a horizontal or vertical base. The height is the third vertex's perpendicular distance from that side, so only one coordinate matters. For $(1, 1)$, $(7, 1)$ and $(3, 5)$: base $6$, height $4$, area $12$. Forgetting the $\\frac{1}{2}$ doubles the answer.",
      "找出坐标相同的两个顶点：它们给出水平或竖直的底。高是第三个顶点到这条边的垂直距离，所以只有一个坐标起作用。$(1, 1)$、$(7, 1)$、$(3, 5)$：底 $6$，高 $4$，面积 $12$。忘了 $\\frac{1}{2}$，答案就翻倍了。",
    ),
  },
  "act-exam-finding-volumes-of-prisms-and-cylinders": {
    intro: t(
      "A water tank is a cylinder with radius $2$ meters and height $5$ meters. Each meter of height holds a layer of $\\pi(2)^2 = 4\\pi$ cubic meters, so the tank holds $20\\pi$.\n\nCheck: base area times height, $4\\pi \\times 5 = 20\\pi$.\n\nIn this lesson we find the volume of prisms and cylinders as base area times height, whatever shape the base has.",
      "一个水箱是半径 $2$ 米、高 $5$ 米的圆柱。每 $1$ 米高是一层 $\\pi(2)^2 = 4\\pi$ 立方米，所以水箱容积为 $20\\pi$。\n\n检验：底面积乘高，$4\\pi \\times 5 = 20\\pi$。\n\n本课我们把棱柱与圆柱的体积求为底面积乘高，无论底面是什么形状。",
    ),
    watch: t(
      "A cylinder's volume is $\\pi r^2 h$; $2\\pi rh$ is its curved side: radius $3$ and height $4$ give $36\\pi$, not $24\\pi$.",
      "圆柱体积是 $\\pi r^2 h$；$2\\pi rh$ 是侧面积：半径 $3$、高 $4$ 得 $36\\pi$，不是 $24\\pi$。",
    ),
    hardWatch: t(
      "For a triangular prism, the base area needs its $\\frac{1}{2}$: legs $6$ and $4$ and height $10$ give $\\frac{1}{2}(6)(4)(10) = 120$, not $240$.",
      "三棱柱的底面积要乘 $\\frac{1}{2}$：直角边 $6$、$4$，高 $10$ 得 $\\frac{1}{2}(6)(4)(10) = 120$，不是 $240$。",
    ),
    tip: t(
      "Any straight solid has volume equal to base area times height. For a cylinder that is $\\pi r^2 h$. Radius $2$ and height $5$ give $20\\pi$. The expression $2\\pi r h$ is the side surface, not volume, and if a diameter is given, halve it before squaring.",
      "任何直柱体的体积都等于底面积乘高。圆柱就是 $\\pi r^2 h$。半径 $2$、高 $5$，体积是 $20\\pi$。$2\\pi r h$ 是侧面积，不是体积；如果给的是直径，平方前要先减半。",
    ),
    hardTip: t(
      "The same rule holds for other bases, so compute the base's own area first. A right triangle's area is half the product of its legs. With legs $6$ and $4$ and a prism height of $5$: base $12$, volume $60$. Multiplying all three numbers without the $\\frac{1}{2}$ treats it as a box.",
      "同样的规则适用于其他底面，所以先算底面自身的面积。直角三角形的面积是两条直角边之积的一半。直角边 $6$ 和 $4$、棱柱高 $5$：底面积 $12$，体积 $60$。不带 $\\frac{1}{2}$ 就把三个数相乘，是把它当成了长方体。",
    ),
  },
  "act-exam-finding-volumes-of-pyramids-cones-and-spheres": {
    intro: t(
      "An ice cream cone has radius $3$ cm and height $6$ cm. A cylinder of the same base and height holds $\\pi(9)(6) = 54\\pi$, and a cone holds one third of that: $18\\pi$ cubic centimeters.\n\nCheck: $\\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(9)(6) = 18\\pi$.\n\nIn this lesson we use the one-third rule for pyramids and cones and $\\frac{4}{3}\\pi r^3$ for spheres.",
      "一个冰淇淋蛋筒半径 $3$ 厘米、高 $6$ 厘米。同底同高的圆柱体积为 $\\pi(9)(6) = 54\\pi$，圆锥是它的三分之一：$18\\pi$ 立方厘米。\n\n检验：$\\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(9)(6) = 18\\pi$。\n\n本课我们对棱锥与圆锥用三分之一规则，对球用 $\\frac{4}{3}\\pi r^3$。",
    ),
    watch: t(
      "A pyramid or cone holds one third of the prism or cylinder on the same base and height; leaving out the $\\frac{1}{3}$ triples the answer.",
      "棱锥或圆锥的体积是同底同高棱柱或圆柱的三分之一；漏掉 $\\frac{1}{3}$ 会使答案变为三倍。",
    ),
    hardWatch: t(
      "A sphere's volume cubes the radius: radius $3$ gives $\\frac{4}{3}\\pi(27) = 36\\pi$, while $4\\pi r^2 = 36\\pi$ is its surface area only by coincidence at $r = 3$.",
      "球的体积要把半径立方：半径 $3$ 得 $\\frac{4}{3}\\pi(27) = 36\\pi$，而 $4\\pi r^2 = 36\\pi$ 是表面积，只在 $r = 3$ 时恰好相等。",
    ),
    tip: t(
      "A cone holds one third of the cylinder with the same base and height: $V = \\frac{1}{3}\\pi r^2 h$. With radius $3$ and height $4$: $\\frac{1}{3}\\pi(9)(4) = 12\\pi$. Forgetting the $\\frac{1}{3}$ gives the cylinder's volume, and squaring the height instead of the radius is another trap.",
      "圆锥的体积是同底等高圆柱的三分之一：$V = \\frac{1}{3}\\pi r^2 h$。半径 $3$、高 $4$：$\\frac{1}{3}\\pi(9)(4) = 12\\pi$。忘了 $\\frac{1}{3}$ 得到的是圆柱的体积，把高而不是半径平方也是陷阱。",
    ),
    hardTip: t(
      "A pyramid uses the same one third, with its own base area: $V = \\frac{1}{3}Bh$. For a square base, $B = s^2$. With side $6$ and height $5$: $\\frac{1}{3}(36)(5) = 60$. Multiplying the side by the height without squaring the side is the error. A sphere has its own formula, $V = \\frac{4}{3}\\pi r^3$: with radius $3$, $V = 36\\pi$.",
      "棱锥用同样的三分之一，配上自己的底面积：$V = \\frac{1}{3}Bh$。正方形底面 $B = s^2$。边长 $6$、高 $5$：$\\frac{1}{3}(36)(5) = 60$。边长不平方就乘高是错误的。球有自己的公式 $V = \\frac{4}{3}\\pi r^3$：半径为 $3$ 时，$V = 36\\pi$。",
    ),
  },
  "act-exam-finding-the-surface-area-of-a-solid": {
    intro: t(
      "A gift box is $2$ by $3$ by $4$ inches. It has three pairs of faces: $2 \\times 3 = 6$, $3 \\times 4 = 12$ and $2 \\times 4 = 8$, so the paper covers $2(6 + 12 + 8) = 52$ square inches.\n\nCheck: top and bottom $12$, two sides $24$, front and back $16$: $52$ in all.\n\nIn this lesson we add the faces of boxes and cubes, and go from a cube's volume to its surface area.",
      "一个礼盒为 $2 \\times 3 \\times 4$ 英寸。它有三对面：$2 \\times 3 = 6$，$3 \\times 4 = 12$，$2 \\times 4 = 8$，所以包装纸面积为 $2(6 + 12 + 8) = 52$ 平方英寸。\n\n检验：上下 $12$，两侧 $24$，前后 $16$：共 $52$。\n\n本课我们把长方体与立方体的各面相加，并由立方体的体积求表面积。",
    ),
    watch: t(
      "A box has six faces in three matching pairs; adding only three faces gives half the surface area.",
      "长方体有六个面，两两相同组成三对；只加三个面得到的是表面积的一半。",
    ),
    hardWatch: t(
      "From a cube's volume, take the cube root for the edge first: volume $125$ gives edge $5$ and surface area $6 \\times 25 = 150$.",
      "由立方体体积先开立方求棱长：体积 $125$ 得棱长 $5$，表面积 $6 \\times 25 = 150$。",
    ),
    tip: t(
      "A box has three pairs of matching faces, so its surface area is $2(\\ell w + \\ell h + w h)$. A $3$ by $4$ by $5$ box has area $2(12 + 15 + 20) = 94$. The volume, $60$, is a likely wrong option, and so is leaving off the factor of $2$.",
      "长方体有三对相同的面，所以表面积是 $2(\\ell w + \\ell h + w h)$。$3$ 乘 $4$ 乘 $5$ 的盒子面积是 $2(12 + 15 + 20) = 94$。体积 $60$ 是很可能的错误选项，漏掉因数 $2$ 也是。",
    ),
    hardTip: t(
      "For a cube, go through the edge: its volume is $e^3$, so take a cube root. Then the surface is $6e^2$. A volume of $64$ gives edge $4$ and surface area $96$. Dividing the volume by $3$ is not a cube root, and multiplying the volume by $6$ skips the edge.",
      "立方体要经过棱长：体积是 $e^3$，所以先开立方。表面积就是 $6e^2$。体积 $64$ 时棱长 $4$，表面积 $96$。把体积除以 $3$ 并不是开立方，用体积乘 $6$ 就跳过了棱长。",
    ),
  },
  "act-exam-applying-volume-scale-factors": {
    intro: t(
      "A model car uses $5$ ounces of metal, and a similar model is twice as long. Volume uses three lengths, so it grows by $2^3 = 8$: the larger model uses $40$ ounces.\n\nCheck: a $1$ by $1$ by $1$ block becomes $2$ by $2$ by $2$, which holds $8$ blocks.\n\nIn this lesson we cube the length factor for volume, square it for area, and find it from a volume ratio.",
      "一个模型车用 $5$ 盎司金属，一个相似模型长度是它的两倍。体积涉及三个长度，扩大 $2^3 = 8$ 倍：大模型用 $40$ 盎司。\n\n检验：$1 \\times 1 \\times 1$ 的小块变为 $2 \\times 2 \\times 2$，包含 $8$ 个小块。\n\n本课我们对体积用长度比例的立方，对面积用平方，并由体积比求出长度比例。",
    ),
    watch: t(
      "Volume scales by the cube of the length factor: tripling every length makes the volume $27$ times as large, not $3$ or $9$ times.",
      "体积按长度比例的立方缩放：每个长度变为三倍，体积变为 $27$ 倍，不是 $3$ 倍或 $9$ 倍。",
    ),
    hardWatch: t(
      "From volumes to areas, go through the length factor: a volume ratio of $8$ means lengths scale by $2$ and surface areas by $4$, not $8$.",
      "由体积到面积要经过长度比例：体积比为 $8$ 意味着长度比为 $2$，表面积比为 $4$，不是 $8$。",
    ),
    tip: t(
      "Volume uses three lengths, so lengths scaled by $k$ make the volume scale by $k^3$. Anything proportional to volume, such as weight or material, scales the same way. A solid holding $5$ units that is made $3$ times as tall holds $5 \\cdot 27 = 135$. Multiplying by $3$ or $9$ is the trap.",
      "体积涉及三个长度，所以长度按 $k$ 变化时，体积按 $k^3$ 变化。与体积成正比的量，比如重量或材料，也一样。容纳 $5$ 个单位的立体，高变为 $3$ 倍后容纳 $5 \\cdot 27 = 135$。乘 $3$ 或 $9$ 就是陷阱。",
    ),
    hardTip: t(
      "Move between volume and surface through the length factor: take the cube root of the volume ratio, then square it. A volume ratio of $27$ means $k = 3$, so surface area scales by $9$, and an area of $10$ becomes $90$. Using the volume ratio directly on area is the error.",
      "通过长度因子在体积和表面积之间转换：对体积比开立方，再平方。体积比 $27$ 表示 $k = 3$，所以表面积按 $9$ 变化，面积 $10$ 变为 $90$。把体积比直接用在面积上是错误的。",
    ),
  },
  "act-exam-comparing-measures-of-center": {
    intro: t(
      "Five quiz scores are $10, 12, 14, 16, 48$. The median is the middle value, $14$; the mean is $100 \\div 5 = 20$, pulled up by the one high score.\n\nCheck: the mean exceeds the median by $20 - 14 = 6$.\n\nIn this lesson we find the mean and median of a list and say how an outlier pulls them apart.",
      "五次小测成绩为 $10, 12, 14, 16, 48$。中位数是中间的值 $14$；平均数是 $100 \\div 5 = 20$，被那一个高分拉高了。\n\n检验：平均数比中位数大 $20 - 14 = 6$。\n\n本课我们求一组数的平均数和中位数，并说明离群值如何把二者拉开。",
    ),
    watch: t(
      "Sort the list before taking the median, and subtract in the order the question asks: mean minus median, not the reverse.",
      "取中位数前先排序；按题目要求的顺序相减：平均数减中位数，而不是反过来。",
    ),
    hardWatch: t(
      "One far value moves the mean toward it but barely moves the median: in $38, 39, 40, 41, 102$ the median is $40$ and the mean is $52$, so the mean is greater.",
      "一个远离的值会把平均数拉向它，却几乎不改变中位数：在 $38, 39, 40, 41, 102$ 中，中位数是 $40$，平均数是 $52$，平均数更大。",
    ),
    tip: t(
      "The median is the middle value of the sorted list, and the mean is the sum over the count. Compute both, then subtract as asked. For $2, 4, 6, 8, 20$: the median is $6$ and the mean is $8$, a gap of $2$. Choosing the middle position without sorting is the common slip.",
      "中位数是排序后的中间值，平均数是总和除以个数。两个都算出来，再按要求相减。对 $2, 4, 6, 8, 20$：中位数是 $6$，平均数是 $8$，相差 $2$。不排序就取中间位置是常见疏漏。",
    ),
    hardTip: t(
      "No arithmetic is needed if one value sits far from the rest. An extreme value pulls the mean toward itself and barely moves the median. So a high outlier, as in $1, 2, 3, 4, 40$, places the mean above the median, and a low outlier places it below. Check which side the outlier is on.",
      "如果一个值远离其他值，就不需要计算。极端值把平均数拉向自己，而几乎不影响中位数。所以高的异常值，比如 $1, 2, 3, 4, 40$，使平均数高于中位数；低的异常值使它低于中位数。要看异常值在哪一侧。",
    ),
  },
  "act-exam-determining-effects-of-changing-data": {
    intro: t(
      "In $3, 5, 8, 10, 14$, raise the largest value from $14$ to $20$. The sum goes from $40$ to $46$, so the mean goes from $8$ to $9.2$, and the range from $11$ to $17$.\n\nCheck: the middle value is still $8$, so the median does not change.\n\nIn this lesson we decide which of the mean, median, range and standard deviation change when data change.",
      "在 $3, 5, 8, 10, 14$ 中，把最大值从 $14$ 改为 $20$。和从 $40$ 变为 $46$，平均数从 $8$ 变为 $9.2$，极差从 $11$ 变为 $17$。\n\n检验：中间的值仍是 $8$，所以中位数不变。\n\n本课我们判断数据变化时，平均数、中位数、极差和标准差中哪些会变。",
    ),
    watch: t(
      "Changing only the largest value leaves the median alone, but every value counts in the mean, and the largest value is one end of the range.",
      "只改最大值时中位数不变；但每个值都计入平均数，最大值又是极差的一端。",
    ),
    hardWatch: t(
      "Adding the same number to every value shifts the mean and median by that number but leaves the range and standard deviation unchanged; the spread is the same.",
      "每个值都加同一个数时，平均数和中位数都移动这个数，极差和标准差不变；离散程度没有变。",
    ),
    tip: t(
      "Raising only the largest value changes the sum and the maximum, so the mean and range change. The middle position keeps its value, so the median stays. For $1, 3, 5, 7, 9$, raising the $9$ leaves the median at $5$. The same reasoning fails if the change alters which value is in the middle.",
      "只提高最大值，会改变总和和最大值，所以平均数和极差会变。中间位置的值不变，所以中位数不变。对 $1, 3, 5, 7, 9$，提高 $9$ 后中位数仍是 $5$。如果改变影响了中间位置的值，这个推理就不成立了。",
    ),
    hardTip: t(
      "Adding the same number to every value shifts the whole list. So the mean, median, smallest and largest all rise by that number. Gaps between values stay fixed, so the range and standard deviation do not change. Multiplying each value is different, because that stretches the gaps as well.",
      "给每个值加上同一个数，整个列表都平移了。所以平均数、中位数、最小值和最大值都增加这个数。值之间的间隔不变，所以极差和标准差不变。给每个值乘一个数则不同，因为这也会拉大间隔。",
    ),
  },
  "act-exam-finding-how-a-data-change-affects-a-mean": {
    intro: t(
      "The mean of $4$ scores is $80$, so they add to $320$. A score recorded as $70$ should be $90$: the sum becomes $340$ and the mean $340 \\div 4 = 85$.\n\nCheck: the extra $20$ points shared among $4$ scores raise the mean by $5$.\n\nIn this lesson we correct or add a value and find the new mean through the sum.",
      "$4$ 个成绩的平均数是 $80$，所以和为 $320$。一个记成 $70$ 的成绩应为 $90$：和变为 $340$，平均数为 $340 \\div 4 = 85$。\n\n检验：多出的 $20$ 分分给 $4$ 个成绩，平均数提高 $5$。\n\n本课我们修正或加入一个值，借助总和求新的平均数。",
    ),
    watch: t(
      "Fix the sum first, then divide by the same count; the change in the mean is the change in the sum divided by the count, not the change itself.",
      "先修正总和，再除以原来的个数；平均数的变化是总和的变化除以个数，而不是变化量本身。",
    ),
    hardWatch: t(
      "Adding a value changes the count too: six numbers with mean $71$ add to $426$, and with $99$ added the mean is $525 \\div 7 = 75$, not $525 \\div 6$.",
      "加入一个值时个数也变了：平均数为 $71$ 的六个数和为 $426$，加入 $99$ 后平均数是 $525 \\div 7 = 75$，不是 $525 \\div 6$。",
    ),
    tip: t(
      "Correcting one value shifts the total by the error, so the mean shifts by that amount over the count. With $5$ scores of mean $80$, changing a $60$ to a $75$ adds $15$, so the mean rises by $3$ to $83$. Adding the full $15$ to the mean ignores the sharing.",
      "修正一个值使总和变化了误差那么多，所以平均数变化误差除以个数。$5$ 个分数平均 $80$，把 $60$ 改为 $75$ 多了 $15$，所以平均数提高 $3$，到 $83$。把 $15$ 全部加到平均数上，就忽略了分摊。",
    ),
    hardTip: t(
      "Adding a new value also raises the count. Rebuild the total as mean times count, add the new value, and divide by the larger count. For $4$ numbers of mean $10$ with a new $20$: $\\frac{40 + 20}{5} = 12$. Averaging $10$ and $20$ gives one value the weight of four.",
      "加入新值也会增加个数。用平均数乘个数还原总和，加上新值，再除以更大的个数。$4$ 个数平均 $10$，新加 $20$：$\\frac{40 + 20}{5} = 12$。把 $10$ 和 $20$ 平均，就让一个值有了四个值的权重。",
    ),
  },
  "act-exam-using-means-and-sums": {
    intro: t(
      "A runner's mean time over $5$ races is $55$ minutes, so the total is $5 \\times 55 = 275$ minutes.\n\nCheck: $275 \\div 5 = 55$, the given mean.\n\nIn this lesson we move between a mean and a total, and combine the means of two groups.",
      "一名跑者 $5$ 场比赛的平均用时为 $55$ 分钟，所以总用时为 $5 \\times 55 = 275$ 分钟。\n\n检验：$275 \\div 5 = 55$，正是所给的平均数。\n\n本课我们在平均数和总和之间转换，并合并两组的平均数。",
    ),
    watch: t("The total is the mean times the count; the mean alone is not the total.", "总和等于平均数乘以个数；平均数本身不是总和。"),
    hardWatch: t(
      "Combine totals, not means: $10$ students averaging $70$ and $30$ averaging $90$ give $(700 + 2700) \\div 40 = 85$, not $80$. Equal groups are the only case where the plain average works.",
      "合并的是总和，不是平均数：$10$ 名学生平均 $70$、$30$ 名平均 $90$，合起来为 $(700 + 2700) \\div 40 = 85$，不是 $80$。只有两组人数相同时才能直接平均。",
    ),
    tip: t(
      "A mean is the total divided by the count, so the total is the mean times the count. Four trips with a mean of $25$ miles cover $100$ miles altogether. Dividing the mean by the count goes in the wrong direction, and it is easy to spot because a total cannot be smaller than its mean here.",
      "平均数是总和除以个数，所以总和是平均数乘个数。四次行程平均 $25$ 英里，一共 $100$ 英里。用平均数除以个数方向就反了，这很容易发现，因为这里总和不可能比平均数小。",
    ),
    hardTip: t(
      "Two groups of different sizes combine by weighting: get each group's total, add them, and divide by everyone. Groups of $4$ with mean $80$ and $6$ with mean $90$ give $\\frac{320 + 540}{10} = 86$. The simple average of the two means, $85$, is right only for equal groups.",
      "两组大小不同时，要加权合并：算出每组的总和，相加，再除以总人数。$4$ 人平均 $80$ 和 $6$ 人平均 $90$，得 $\\frac{320 + 540}{10} = 86$。两个平均数的简单平均 $85$ 只在两组人数相等时才对。",
    ),
  },
  "act-exam-finding-unknown-values-from-center-measures": {
    intro: t(
      "Test scores of $74, 64, 73$ need a fourth score for a mean of $69$. Four tests must total $4 \\times 69 = 276$, and the three add to $211$, so the fourth is $276 - 211 = 65$.\n\nCheck: $(74 + 64 + 73 + 65) \\div 4 = 276 \\div 4 = 69$.\n\nIn this lesson we find a missing value from a given mean or median.",
      "成绩 $74, 64, 73$ 还需第四次成绩使平均数为 $69$。四次总分必须是 $4 \\times 69 = 276$，前三次和为 $211$，所以第四次为 $276 - 211 = 65$。\n\n检验：$(74 + 64 + 73 + 65) \\div 4 = 276 \\div 4 = 69$。\n\n本课我们由给定的平均数或中位数求缺失的值。",
    ),
    watch: t(
      "Find the total the mean requires, with the new count, and subtract what is already there; the target mean itself is not the missing score.",
      "按新的个数求出平均数要求的总和，再减去已有的部分；目标平均数本身不是缺失的成绩。",
    ),
    hardWatch: t(
      "Six numbers in order have the mean of the third and fourth as their median: if the third is $65$ and the median $69$, the fourth is $2(69) - 65 = 73$.",
      "按顺序排列的六个数，中位数是第三、四个数的平均数：若第三个是 $65$、中位数是 $69$，第四个就是 $2(69) - 65 = 73$。",
    ),
    tip: t(
      "Work backward: the required total is target mean times the full count, and the missing value is that total minus the known ones. Three scores of $80$, $90$ and $85$ with a target of $86$ over four tests need $344 - 255 = 89$. Averaging only the known ones with the target is the trap.",
      "倒着算：所需总和是目标平均数乘总个数，所缺的值是总和减去已知值。三次成绩 $80$、$90$、$85$，四次平均目标 $86$，需要 $344 - 255 = 89$。只把已知值与目标平均是陷阱。",
    ),
    hardTip: t(
      "With an even count, the median is the mean of the two middle values, so it can differ from every listed value. Set up that mean and solve. For $2, 6, x, 14$ with median $8$: $\\frac{6 + x}{2} = 8$, so $x = 10$. Setting $x$ equal to the median misses this.",
      "个数为偶数时，中位数是中间两个值的平均数，所以它可以不同于列出的任何值。列出这个平均式再求解。对 $2, 6, x, 14$，中位数 $8$：$\\frac{6 + x}{2} = 8$，所以 $x = 10$。令 $x$ 等于中位数就错了。",
    ),
  },
  "act-exam-comparing-measures-of-spread": {
    intro: t(
      "Set A is $15, 17, 20, 29$, with range $29 - 15 = 14$; set B is $16, 18, 22, 52$, with range $52 - 16 = 36$.\n\nCheck: B's range is greater by $36 - 14 = 22$.\n\nIn this lesson we compare spread through the range and the standard deviation.",
      "集合 A 为 $15, 17, 20, 29$，极差 $29 - 15 = 14$；集合 B 为 $16, 18, 22, 52$，极差 $52 - 16 = 36$。\n\n检验：B 的极差大 $36 - 14 = 22$。\n\n本课我们用极差和标准差比较数据的离散程度。",
    ),
    watch: t(
      "The range is the largest value minus the smallest, using only the two ends; it is not the count of values or the difference of the largest values.",
      "极差是最大值减最小值，只用两端；它不是数据个数，也不是两组最大值之差。",
    ),
    hardWatch: t(
      "Standard deviation measures the typical distance from the mean: $70, 71, 72$ and $60, 71, 82$ share the mean $71$, but the second lies farther from it, so its standard deviation is greater.",
      "标准差衡量各值到平均数的典型距离：$70, 71, 72$ 和 $60, 71, 82$ 的平均数都是 $71$，但后者离平均数更远，所以标准差更大。",
    ),
    tip: t(
      "Range is the largest minus the smallest. Find it for each set separately, then compare. Sets $2, 5, 9$ and $1, 4, 16$ have ranges $7$ and $15$, so the gap is $8$. Comparing only the largest values, or subtracting one set from the other term by term, is not the same.",
      "极差是最大值减最小值。分别求出每组的极差，再比较。$2, 5, 9$ 和 $1, 4, 16$ 的极差是 $7$ 和 $15$，所以相差 $8$。只比较最大值，或者逐项相减，都不是同一回事。",
    ),
    hardTip: t(
      "Standard deviation measures how far values lie from their mean, and comparing does not need a formula. Sets $9, 10, 11$ and $2, 10, 18$ share a mean of $10$, yet the second has values much farther away, so its standard deviation is greater. An equal mean does not imply equal spread.",
      "标准差衡量值离平均数有多远，比较时不需要公式。$9, 10, 11$ 和 $2, 10, 18$ 的平均数都是 $10$，但第二组的值离得远得多，所以标准差更大。平均数相等并不意味着离散程度相等。",
    ),
  },
  "act-exam-finding-a-median-from-frequencies": {
    intro: t(
      "The values $1, 2, 3, 4$ occur $3, 4, 2, 2$ times: $11$ values, so the median is the $6$th. The running totals are $3, 7, 9, 11$, so the $6$th value is $2$.\n\nCheck: $3$ values lie below $2$ and $4$ above, neither more than half of $11$.\n\nIn this lesson we find a median from a frequency table by counting positions.",
      "值 $1, 2, 3, 4$ 分别出现 $3, 4, 2, 2$ 次：共 $11$ 个值，中位数是第 $6$ 个。累计次数为 $3, 7, 9, 11$，所以第 $6$ 个值是 $2$。\n\n检验：低于 $2$ 的有 $3$ 个，高于的有 $4$ 个，都不超过 $11$ 的一半。\n\n本课我们在频数表中按位置数出中位数。",
    ),
    watch: t(
      "The median is about positions in the full list, not the middle of the values listed in the table or the value with the largest count.",
      "中位数看的是完整数据中的位置，不是表中所列值的中间值，也不是次数最多的值。",
    ),
    hardWatch: t(
      "With an even count $n$, the median is the mean of the values in positions $\\frac{n}{2}$ and $\\frac{n}{2} + 1$; when both fall on the same value, that value is the median.",
      "个数 $n$ 为偶数时，中位数是第 $\\frac{n}{2}$ 个与第 $\\frac{n}{2} + 1$ 个值的平均数；两者落在同一个值上时，中位数就是这个值。",
    ),
    tip: t(
      "A frequency table is a compressed list. Add the frequencies to get $n$. For an odd count, the median sits in position $\\frac{n + 1}{2}$. Count through running totals until you reach it. With $4$, $5$ and $2$ copies of $1$, $2$ and $3$: position $6$ falls among the $2$s. The middle column may mislead.",
      "频数表是压缩的列表。把频数相加得到 $n$。个数为奇数时，中位数在第 $\\frac{n + 1}{2}$ 位。累计频数直到到达这一位。$1$、$2$、$3$ 分别有 $4$、$5$、$2$ 个：第 $6$ 位落在 $2$ 中。中间那一列可能会误导。",
    ),
    hardTip: t(
      "With an even count, the median averages positions $\\frac{n}{2}$ and $\\frac{n}{2} + 1$. Find both using running totals. With $3$, $4$ and $5$ copies of $1$, $2$ and $3$: positions $6$ and $7$ are both $2$, so the median is $2$. If they straddle two values, average them. Do not take the median of the frequencies.",
      "个数为偶数时，中位数是第 $\\frac{n}{2}$ 位和第 $\\frac{n}{2} + 1$ 位的平均。用累计频数找出这两位。$1$、$2$、$3$ 分别有 $3$、$4$、$5$ 个：第 $6$、$7$ 位都是 $2$，所以中位数是 $2$。如果跨两个值，就取平均。不要求频数的中位数。",
    ),
  },
  "act-exam-reading-frequency-distributions": {
    intro: t(
      "A table shows $4, 7, 6, 3$ students reading $1, 2, 3, 4$ books. At least $3$ books means $3$ or $4$: $6 + 3 = 9$ students.\n\nCheck: the other $4 + 7 = 11$ students read fewer, and $9 + 11 = 20$, the whole class.\n\nIn this lesson we read counts and fractions from a frequency table.",
      "一张表显示读 $1, 2, 3, 4$ 本书的学生分别有 $4, 7, 6, 3$ 人。至少 $3$ 本指 $3$ 本或 $4$ 本：$6 + 3 = 9$ 人。\n\n检验：其余 $4 + 7 = 11$ 人读得更少，$9 + 11 = 20$，正是全班人数。\n\n本课我们从频数表中读出人数和比例。",
    ),
    watch: t(
      '"At least $3$" includes $3$; "more than $3$" does not. Add the counts, not the values in the top row.',
      '"至少 $3$"包括 $3$；"多于 $3$"不包括。加的是人数，不是第一行的值。',
    ),
    hardWatch: t(
      "For a fraction of the students, the denominator is the total of all the counts, here $20$, not the number of columns.",
      "求学生所占比例时，分母是所有人数之和，这里是 $20$，不是列数。",
    ),
    tip: t(
      "The top row gives the values and the bottom row gives how many people had each. At least a value includes that value and all above it, so add those frequencies. With counts $5$, $4$, $3$, $2$ for $0$ to $3$, at least $2$ means $3 + 2 = 5$. Adding the values themselves is the mistake.",
      "上面一行是值，下面一行是每个值对应的人数。“至少”包括这个值和它以上的值，所以把这些频数相加。$0$ 到 $3$ 的人数是 $5$、$4$、$3$、$2$ 时，至少 $2$ 就是 $3 + 2 = 5$。把值本身相加就错了。",
    ),
    hardTip: t(
      "A fraction needs the part over everyone, so add the entire bottom row for the denominator. Fewer than excludes that value itself, and the complement is often quicker. With counts $5$, $4$, $3$, $2$, fewer than $3$ gives $\\frac{12}{14} = \\frac{6}{7}$. Reduce to match the options, and do not use the top row as the whole.",
      "分数是部分除以全体，所以把整个下面一行相加作为分母。“少于”不包括这个值本身，用补集往往更快。人数 $5$、$4$、$3$、$2$ 时，少于 $3$ 得 $\\frac{12}{14} = \\frac{6}{7}$。要约分以符合选项，也不要把上面一行当作全体。",
    ),
  },
  "act-exam-reading-category-tables": {
    intro: t(
      "A table lists adult and child tickets for three days. For Friday and Sunday together, add all four of those cells, for example $26 + 23 + 24 + 10 = 83$.\n\nCheck: the Friday row gives $49$ and the Sunday row $34$, and $49 + 34 = 83$.\n\nIn this lesson we read sums and fractions from a table with rows and columns.",
      "一张表列出三天的成人票和儿童票。求周五和周日合计，就把这四格相加，例如 $26 + 23 + 24 + 10 = 83$。\n\n检验：周五一行为 $49$，周日一行为 $34$，$49 + 34 = 83$。\n\n本课我们从有行有列的表中读出和与比例。",
    ),
    watch: t(
      "Match each cell to both its row and its column; a question about both kinds of ticket needs every cell in those rows.",
      "每一格都要对准行和列；问两种票时，要用这些行中的每一格。",
    ),
    hardWatch: t(
      '"What fraction of all child tickets" makes the child column the whole: with $23, 29, 10$ child tickets, Saturday\'s share is $\\frac{29}{62}$, not $29$ over the grand total.',
      '"占全部儿童票的几分之几"说明整体是儿童票一列：儿童票为 $23, 29, 10$ 时，周六所占为 $\\frac{29}{62}$，而不是 $29$ 除以总数。',
    ),
    tip: t(
      "Locate the rows or columns named in the question, then add every cell inside them. Asking for both kinds on two days means two whole rows: rows with $10$, $5$ and $4$, $6$ total $25$. Reading only one column, or including the row left out, gives the wrong options.",
      "找到题目所说的行或列，再把其中每个单元格相加。问两天的两种票，就是两整行：$10$、$5$ 和 $4$、$6$ 这两行共 $25$。只读一列，或者把没问的那一行算进去，都是错误选项。",
    ),
    hardTip: t(
      "A fraction of a group uses that group's total as the denominator. If the question asks for a fraction of all child tickets, add the child column, then divide the one cell by it. With a column of $3$, $5$, $12$, the middle share is $\\frac{5}{20} = \\frac{1}{4}$. A row total or a grand total is wrong.",
      "占某一组的分数，要用这一组的总数作分母。如果问占全部儿童票的分数，就把儿童票这一列相加，再用那个单元格除以它。列为 $3$、$5$、$12$ 时，中间的份额是 $\\frac{5}{20} = \\frac{1}{4}$。用行总数或总计都是错的。",
    ),
  },
  "act-exam-reading-trend-graphs": {
    intro: t(
      "A graph shows a club with $40$ members in year $2$ and $30$ in year $6$. The change, later minus earlier, is $30 - 40 = -10$.\n\nCheck: $40 + (-10) = 30$, the later reading.\n\nIn this lesson we read changes and average rates of change from a graph.",
      "一张图显示某俱乐部第 $2$ 年有 $40$ 名会员，第 $6$ 年有 $30$ 名。变化量（后减前）为 $30 - 40 = -10$。\n\n检验：$40 + (-10) = 30$，正是后来的读数。\n\n本课我们从图中读出变化量和平均变化率。",
    ),
    watch: t(
      "Subtract earlier from later, so a drop is negative; read the values off the vertical axis, not the years.",
      "用后面的值减前面的值，所以减少为负；数值从纵轴读，不是年份。",
    ),
    hardWatch: t(
      "An average rate of change divides the change by the time between: $-10$ members over $4$ years is $-\\frac{5}{2}$ members per year.",
      "平均变化率是变化量除以经过的时间：$4$ 年减少 $10$ 人，即每年 $-\\frac{5}{2}$ 人。",
    ),
    tip: t(
      "Find the two heights on the graph at the named times, then subtract, later minus earlier. A rise from $12$ to $18$ is a change of $6$, and a fall from $18$ to $12$ is $-6$. A falling graph needs a negative sign, so reversing the subtraction produces the trap value.",
      "在图上找到指定时间的两个高度，再用后面的减前面的。从 $12$ 升到 $18$，变化是 $6$；从 $18$ 降到 $12$，变化是 $-6$。下降的图需要负号，所以减反了就得到陷阱值。",
    ),
    hardTip: t(
      "Average rate divides that change by the elapsed horizontal distance, giving units per unit of time. From $50$ down to $20$ over $6$ years: $\\frac{-30}{6} = -5$ per year. Keep the negative sign for a decline. Using only the final year as the divisor fails whenever the interval does not start at $0$.",
      "平均变化率用这个变化除以经过的水平距离，得到每单位时间的量。$6$ 年从 $50$ 降到 $20$：$\\frac{-30}{6} = -5$，即每年 $-5$。下降要保留负号。只用最后的年份作除数，在区间不从 $0$ 开始时就会错。",
    ),
  },
  "act-exam-reasoning-about-data-displays": {
    intro: t(
      "A box plot has its box from $8$ to $14$. The interquartile range is $14 - 8 = 6$.\n\nCheck: the box holds the middle half of the data, and its width is $6$.\n\nIn this lesson we read quartiles from a box plot and use the fact that each part holds about a quarter of the data.",
      "一个箱线图的箱子从 $8$ 到 $14$。四分位距为 $14 - 8 = 6$。\n\n检验：箱子包含中间一半的数据，宽度为 $6$。\n\n本课我们从箱线图读出四分位数，并利用每一段约含四分之一数据这一点。",
    ),
    watch: t(
      "The interquartile range is the third quartile minus the first, the length of the box; the range uses the whiskers' ends.",
      "四分位距是上四分位数减下四分位数，即箱子的长度；极差用的是两条须的端点。",
    ),
    hardWatch: t(
      "Each of the four parts holds about a quarter of the values however wide it is: of $36$ values, about $9$ lie at or above the third quartile.",
      "四段中每一段都约含四分之一的数据，与宽窄无关：$36$ 个值中约有 $9$ 个不低于上四分位数。",
    ),
    tip: t(
      "A box plot marks five numbers. The box runs from the first quartile to the third, and the line inside is the median. The interquartile range is the box's width: for a box from $10$ to $25$, it is $15$. The full range uses the whisker ends, and that is the wrong option.",
      "箱线图标出五个数。箱子从第一四分位数到第三四分位数，里面的线是中位数。四分位距就是箱子的宽度：箱子从 $10$ 到 $25$ 时是 $15$。极差用的是须的两端，那是错误选项。",
    ),
    hardTip: t(
      "The quartiles cut the data into four roughly equal groups, so positions convert to shares. Below the first quartile lies about a quarter, above the median half, above the third quartile a quarter. With $80$ values, about $60$ are at or above the first quartile. A plot shows these shares, not exact counts.",
      "四分位数把数据分成大致相等的四组，所以位置可以换算成比例。第一四分位数以下约占四分之一，中位数以上占一半，第三四分位数以上占四分之一。$80$ 个值中，约 $60$ 个不低于第一四分位数。图显示的是比例，不是精确计数。",
    ),
  },
  "act-exam-finding-a-simple-probability": {
    intro: t(
      "A jar holds $6$ red, $9$ blue and $13$ green marbles, $28$ in all. The chance of not blue is $\\frac{6 + 13}{28} = \\frac{19}{28}$.\n\nCheck: the chance of blue is $\\frac{9}{28}$, and $\\frac{19}{28} + \\frac{9}{28} = 1$.\n\nIn this lesson we find a probability as favorable outcomes over all equally likely outcomes.",
      "罐中有红球 $6$ 个、蓝球 $9$ 个、绿球 $13$ 个，共 $28$ 个。不是蓝球的概率为 $\\frac{6 + 13}{28} = \\frac{19}{28}$。\n\n检验：蓝球的概率为 $\\frac{9}{28}$，$\\frac{19}{28} + \\frac{9}{28} = 1$。\n\n本课我们把概率看作有利结果数除以所有等可能结果数。",
    ),
    watch: t(
      'The denominator counts every outcome, all colors together; "not blue" counts the other colors, or $1$ minus the chance of blue.',
      '分母要数所有结果，即所有颜色合起来；"不是蓝色"数的是其他颜色，或用 $1$ 减去蓝色的概率。',
    ),
    hardWatch: t(
      "Count multiples by division: from $1$ to $32$ the multiples of $5$ are $5, 10, \\ldots, 30$, which is $6$ of them, so the chance is $\\frac{6}{32} = \\frac{3}{16}$.",
      "用除法数倍数：$1$ 到 $32$ 中 $5$ 的倍数为 $5, 10, \\ldots, 30$，共 $6$ 个，所以概率为 $\\frac{6}{32} = \\frac{3}{16}$。",
    ),
    tip: t(
      "Probability is favorable outcomes over all outcomes. Add every category for the denominator. For not a color, either add the others or subtract from the total. With $4$ red, $5$ blue and $11$ green, not green is $\\frac{9}{20}$. Comparing the other colors with the excluded color gives odds rather than a probability.",
      "概率是有利结果数除以全部结果数。把所有类别相加作分母。对“不是某种颜色”，要么加上其他颜色，要么从总数中减去。$4$ 红、$5$ 蓝、$11$ 绿，不是绿色的概率是 $\\frac{9}{20}$。用其他颜色比被排除的颜色，得到的是赔率而不是概率。",
    ),
    hardTip: t(
      "When outcomes are numbers, count those that qualify, and do not list them all. The multiples of $k$ up to $N$ number $N$ divided by $k$, rounded down. From $1$ to $40$, there are $10$ multiples of $4$, so the probability is $\\frac{1}{4}$. Then reduce the fraction to match the options.",
      "结果是数字时，数出符合条件的个数，不必全部列出。不超过 $N$ 的 $k$ 的倍数有 $N$ 除以 $k$ 向下取整个。从 $1$ 到 $40$，$4$ 的倍数有 $10$ 个，所以概率是 $\\frac{1}{4}$。再约分以符合选项。",
    ),
  },
  "act-exam-finding-a-probability-from-a-two-way-table": {
    intro: t(
      'A table splits $102$ people by role and by bus or car; $29$ are students who come by car. The chance a random person is such a student is $\\frac{29}{102}$.\n\nCheck: the four cells $16, 24, 33, 29$ add to $102$, the denominator.\n\nIn this lesson we find probabilities for "and" and "or" from a two-way table.',
      '一张表按身份和乘公交或开车把 $102$ 人分类；开车来的学生有 $29$ 人。随机一人是这样的学生的概率为 $\\frac{29}{102}$。\n\n检验：四格 $16, 24, 33, 29$ 之和为 $102$，正是分母。\n\n本课我们从二维表中求"且"和"或"的概率。',
    ),
    watch: t(
      '"A student who comes by car" is one cell over the grand total; dividing by the students\' row total answers a different question.',
      '"开车来的学生"是一格除以总数；除以学生一行的合计回答的是另一个问题。',
    ),
    hardWatch: t(
      'For "student or car", add the students\' row and the car column, then subtract the cell they share: $62 + 53 - 29 = 86$, so $\\frac{86}{102} = \\frac{43}{51}$.',
      '求"学生或开车"时，把学生一行和开车一列相加，再减去它们共有的一格：$62 + 53 - 29 = 86$，所以为 $\\frac{86}{102} = \\frac{43}{51}$。',
    ),
    tip: t(
      "An outcome with two required features is one cell, and with no condition, the denominator is the whole table. So add all four cells first. A cell of $12$ in a table of $60$ gives $\\frac{1}{5}$. Dividing by that cell's row or column total answers a different, conditional question.",
      "同时具备两个特征的结果就是一个单元格，没有条件时，分母是整张表。所以先把四个单元格相加。$60$ 人的表中单元格为 $12$，概率是 $\\frac{1}{5}$。除以所在行或列的总数，回答的是另一个条件概率问题。",
    ),
    hardTip: t(
      "With or, count each person once. Add the row and the column, then subtract their shared cell. In a $2$ by $2$ table, it is quicker to remove the one cell that meets neither condition. In a table of $60$ with $15$ meeting neither, the probability is $\\frac{45}{60} = \\frac{3}{4}$. Forgetting the overlap overcounts.",
      "“或”要让每个人只算一次。把行和列相加，再减去共同的单元格。在 $2$ 乘 $2$ 的表中，去掉两个条件都不满足的那个单元格更快。$60$ 人的表中有 $15$ 人都不满足，概率是 $\\frac{45}{60} = \\frac{3}{4}$。忘了重叠就数多了。",
    ),
  },
  "act-exam-finding-a-conditional-probability-from-a-table": {
    intro: t(
      "Of $40$ drivers tested in the morning, $16$ passed. Given a morning driver, the chance of passing is $\\frac{16}{40} = \\frac{2}{5}$.\n\nCheck: the morning row is $16 + 24 = 40$, the denominator.\n\nIn this lesson we find a conditional probability by keeping only the row or column the condition names.",
      "上午参加路考的 $40$ 名司机中有 $16$ 人通过。已知是上午的司机，通过的概率为 $\\frac{16}{40} = \\frac{2}{5}$。\n\n检验：上午一行为 $16 + 24 = 40$，正是分母。\n\n本课我们只保留条件所指的行或列，求条件概率。",
    ),
    watch: t(
      'The condition sets the denominator: "a driver who took it in the morning" means the morning row\'s total, not all drivers.',
      '条件决定分母："上午参加考试的司机"指上午一行的合计，不是全部司机。',
    ),
    hardWatch: t(
      "When the condition is a column, use that column's total: given a failed driver, the chance of evening is evening-failed over all who failed, $\\frac{29}{24 + 29} = \\frac{29}{53}$.",
      "条件是某一列时，用该列的合计：已知未通过，是晚上的概率为晚上未通过人数除以全部未通过人数，$\\frac{29}{24 + 29} = \\frac{29}{53}$。",
    ),
    tip: t(
      "A phrase such as if chosen from a group shrinks the possibilities to that group. So the denominator is that row's total, not the table's. If a row has $30$ people and $12$ of them qualify, the probability is $\\frac{2}{5}$. Dividing by the whole table is the expected mistake.",
      "“从某一组中选取”这样的说法把可能性缩小到这一组。所以分母是这一行的总数，而不是整张表的。一行有 $30$ 人，其中 $12$ 人符合，概率是 $\\frac{2}{5}$。除以整张表的总数是预料中的错误。",
    ),
    hardTip: t(
      "The given condition may name a column rather than a row, so use that column's total. If a column holds $6$ and $10$, the chance of the second group is $\\frac{10}{16} = \\frac{5}{8}$. Reversing the condition changes the answer: the chance of failing given a time differs from the chance of a time given failing.",
      "给定的条件可能指向一列而不是一行，所以要用这一列的总数。一列有 $6$ 和 $10$，属于第二组的概率是 $\\frac{10}{16} = \\frac{5}{8}$。条件反过来答案就变了：已知时间时不及格的概率，不同于已知不及格时是该时间的概率。",
    ),
  },
  "act-exam-finding-a-conditional-probability": {
    intro: t(
      "A club has $27$ chess players, and $12$ of them also play go. Given a chess player, the chance of go is $\\frac{12}{27} = \\frac{4}{9}$.\n\nCheck: the denominator is the $27$ chess players, the group the condition names.\n\nIn this lesson we find conditional probabilities from counts and from draws without replacement.",
      "一个俱乐部有 $27$ 人下国际象棋，其中 $12$ 人也下围棋。已知是下国际象棋的人，也下围棋的概率为 $\\frac{12}{27} = \\frac{4}{9}$。\n\n检验：分母是条件所指的 $27$ 名国际象棋选手。\n\n本课我们由人数以及不放回抽取求条件概率。",
    ),
    watch: t("Divide by the size of the given group, not by the whole club.", "除以已知那一组的人数，而不是整个俱乐部的人数。"),
    hardWatch: t(
      "Without replacement, the first draw changes the box: after one red pen from $5$ red and $8$ black, $4$ red remain among $12$, so the chance is $\\frac{4}{12} = \\frac{1}{3}$.",
      "不放回时，第一次抽取改变了盒子：$5$ 支红笔、$8$ 支黑笔中先抽出一支红笔后，$12$ 支中剩 $4$ 支红笔，概率为 $\\frac{4}{12} = \\frac{1}{3}$。",
    ),
    tip: t(
      "Given a condition, the group described by it becomes the new whole. The largest number in the story is often irrelevant. Among $40$ swimmers in a larger club, if $10$ also row, a chosen swimmer rows with probability $\\frac{1}{4}$. Dividing by the entire club's size is the trap, and the club total is a distractor.",
      "有条件时，条件所描述的这一组就成了新的全体。题中最大的数往往无关。一个较大的俱乐部中有 $40$ 名游泳者，其中 $10$ 人也划船，选一名游泳者，划船的概率是 $\\frac{1}{4}$。除以整个俱乐部的人数是陷阱，俱乐部总数只是干扰。",
    ),
    hardTip: t(
      "Without replacement, the first draw changes the second: one fewer item overall, and one fewer of its kind. With $5$ green and $4$ white, after a green draw there remain $4$ green among $8$, so the probability is $\\frac{1}{2}$. Keeping the original $\\frac{5}{9}$ would describe replacing the item.",
      "不放回时，第一次抽取会改变第二次：总数少一个，同类也少一个。$5$ 绿 $4$ 白，抽出一个绿色后，$8$ 个中还剩 $4$ 个绿色，所以概率是 $\\frac{1}{2}$。保持原来的 $\\frac{5}{9}$ 描述的是放回的情况。",
    ),
  },
  "act-exam-estimating-a-population-from-a-sample-proportion": {
    intro: t(
      "In a random sample of $90$ bulbs, $23$ are faulty. Of $22{,}500$ bulbs, about $\\frac{23}{90}(22{,}500) = 5750$ are faulty.\n\nCheck: $22{,}500$ is $250$ samples of $90$, and $250 \\times 23 = 5750$.\n\nIn this lesson we scale a sample proportion up to a population.",
      "随机抽取的 $90$ 个灯泡中有 $23$ 个次品。$22{,}500$ 个灯泡中约有 $\\frac{23}{90}(22{,}500) = 5750$ 个次品。\n\n检验：$22{,}500$ 是 $250$ 个 $90$，$250 \\times 23 = 5750$。\n\n本课我们把样本比例放大到总体。",
    ),
    watch: t(
      "Scale the proportion, not the count: $23$ is the sample's number of faulty bulbs, not the population's.",
      "放大的是比例，不是个数：$23$ 是样本中的次品数，不是总体中的。",
    ),
    hardWatch: t(
      "In tag and recapture, the tagged share of the catch estimates the tagged share of the lake: $11$ of $55$ is $\\frac{1}{5}$, so $275$ tagged fish suggest about $275 \\times 5 = 1375$ in all.",
      "标记重捕法中，捕获样本中被标记的比例估计湖中被标记的比例：$55$ 条中 $11$ 条是 $\\frac{1}{5}$，所以 $275$ 条标记鱼说明总数约为 $275 \\times 5 = 1375$。",
    ),
    tip: t(
      "A random sample's share is the estimate for the whole group, so multiply the population by that share. If $4$ of $50$ sampled items are flawed, then of $5{,}000$ items about $400$ are flawed. Scaling up is the same: the batch is $100$ times the sample. Reporting the sample's count or its percent misses the request.",
      "随机样本的比例就是对整体的估计，所以用总体乘这个比例。抽样 $50$ 件有 $4$ 件有缺陷，$5{,}000$ 件中约有 $400$ 件有缺陷。按倍数放大也一样：这批是样本的 $100$ 倍。只报样本的个数或百分比，就没答到所问的内容。",
    ),
    hardTip: t(
      "In mark and recapture, the unknown is the population, and the marked share should match in both places: tagged in catch over catch equals tagged over total. With $50$ tagged and a catch of $30$ including $5$ tagged: $\\frac{5}{30} = \\frac{50}{N}$, so $N = 300$. Flipping one fraction gives a value too small to be possible.",
      "在标记重捕法中，未知的是总量，标记比例在两处应当一致：捕获中带标记的数除以捕获数，等于标记总数除以总量。标记 $50$，捕获 $30$，其中 $5$ 条带标记：$\\frac{5}{30} = \\frac{50}{N}$，所以 $N = 300$。把一个分数颠倒，得到的值小得不可能。",
    ),
  },
  "act-exam-judging-evidence-from-a-sample": {
    intro: t(
      'A school picks $160$ students at random, and $55\\%$ favor a later start. That supports "about $55\\%$ of the school favors it", not "exactly $55\\%$" and not a claim about other schools.\n\nCheck: the sample was random and from this school, so it speaks for this school only, with some margin.\n\nIn this lesson we judge what a sample can and cannot support.',
      '一所学校随机选出 $160$ 名学生，$55\\%$ 赞成推迟上学时间。这支持"全校约 $55\\%$ 赞成"，而不是"恰好 $55\\%$"，也不能推及其他学校。\n\n检验：样本是从本校随机抽取的，只能代表本校，并有一定误差。\n\n本课我们判断一个样本能支持什么、不能支持什么。',
    ),
    watch: t(
      "A random sample gives an estimate with some error, and only for the population it was drawn from.",
      "随机样本给出的是带误差的估计，而且只适用于抽样的总体。",
    ),
    hardWatch: t(
      "A sample chosen for convenience can be biased: people at a coffee shop drink more coffee than the town as a whole, and a larger such sample keeps the same bias.",
      "为方便而选的样本可能有偏差：咖啡店里的人比全镇居民喝更多咖啡，同样方式抽更多人，偏差依然存在。",
    ),
    tip: t(
      "A random sample supports an approximate claim about the group it was drawn from, and nothing more. So choose the conclusion that says about that percent of that group. Options that claim exactness, that extend to other groups such as all students in a country, or that assert a cause go too far.",
      "随机样本只支持对其抽样群体的近似结论，仅此而已。所以选择“这个群体中大约这个百分比”的结论。声称精确、推广到其他群体（比如全国所有学生）或者断言因果的选项，都说过头了。",
    ),
    hardTip: t(
      "A sample is biased when the place or method of selection relates to the very thing being measured. People at a stadium surely differ from their town in how often they watch sports. Making the sample larger does not fix this, so reject options blaming size. Choose the one naming the unrepresentative group.",
      "如果选取的地点或方法与所测量的内容本身有关，样本就有偏差。体育场里的人看比赛的频率肯定与全镇不同。扩大样本并不能解决这个问题，所以排除归咎于样本大小的选项。选择指出群体没有代表性的那个。",
    ),
  },
  "act-exam-identifying-a-model-type": {
    intro: t(
      "A table has $y = 3, 7, 19, 39, 67$ for $x = 0$ to $4$. The differences are $4, 12, 20, 28$, which grow by $8$ each step, so the model is quadratic.\n\nCheck: equal first differences would mean linear, and equal ratios exponential; neither holds here.\n\nIn this lesson we tell linear, quadratic and exponential models apart from tables and descriptions.",
      "一张表中 $x = 0$ 到 $4$ 时 $y = 3, 7, 19, 39, 67$。差为 $4, 12, 20, 28$，每步增加 $8$，所以是二次模型。\n\n检验：一阶差相等才是线性，比值相等才是指数；这里都不成立。\n\n本课我们从表格和描述中区分线性、二次和指数模型。",
    ),
    watch: t(
      "Equal differences mean linear, equal second differences mean quadratic, and equal ratios, as in $2, 6, 18, 54$, mean exponential.",
      "差相等是线性，二阶差相等是二次，比值相等（如 $2, 6, 18, 54$）是指数。",
    ),
    hardWatch: t(
      "In words, growth by the same amount each year is linear and growth by the same percent each year is exponential.",
      "用文字描述时，每年增加相同的量是线性，每年增加相同的百分比是指数。",
    ),
    tip: t(
      "Test a table with equally spaced inputs in order. Constant differences mean linear. Constant differences of the differences mean quadratic. A constant ratio means exponential. For $1, 2, 5, 10$, the differences are $1, 3, 5$, which rise steadily, so it is quadratic. Unequal first differences alone do not prove exponential growth.",
      "对输入等距的表格依次检验。差恒定是线性。差的差恒定是二次。比恒定是指数。$1, 2, 5, 10$ 的差是 $1, 3, 5$，稳定增加，所以是二次。仅仅一阶差不相等并不能证明是指数增长。",
    ),
    hardTip: t(
      "In a description, look at how the change is stated. The same amount per period is a constant rate, which is linear. The same percent per period is a constant multiplier, which is exponential, whether growing or decaying. Saving $50$ dollars monthly is linear; losing $10\\%$ yearly is exponential, not linear with a negative slope.",
      "在文字描述中，要看变化是怎么表述的。每期变化相同的数量是恒定变化率，是线性。每期变化相同的百分比是恒定倍数，是指数，无论增长还是衰减。每月存 $50$ 美元是线性；每年损失 $10\\%$ 是指数，不是斜率为负的线性。",
    ),
  },
  "act-exam-fitting-a-linear-model-to-data": {
    intro: t(
      "A line of best fit passes through $(0, 50)$ and $(10, 20)$. Its slope is $\\frac{20 - 50}{10 - 0} = -3$ and it crosses the $y$-axis at $50$, so $y = -3x + 50$.\n\nCheck: at $x = 10$, $-3(10) + 50 = 20$, a point on the line.\n\nIn this lesson we write the equation of a fitted line and use it to predict.",
      "一条最佳拟合直线经过 $(0, 50)$ 和 $(10, 20)$。斜率为 $\\frac{20 - 50}{10 - 0} = -3$，与 $y$ 轴交于 $50$，所以 $y = -3x + 50$。\n\n检验：$x = 10$ 时 $-3(10) + 50 = 20$，正是直线上的点。\n\n本课我们写出拟合直线的方程，并用它预测。",
    ),
    watch: t(
      "A line falling to the right has a negative slope; read the intercept where the line, not a data point, crosses the $y$-axis.",
      "向右下降的直线斜率为负；截距读的是直线与 $y$ 轴的交点，而不是某个数据点。",
    ),
    hardWatch: t(
      "Predict from the line's equation, not from the nearest plotted point: substitute the given $x$ and compute $y$.",
      "用直线的方程预测，而不是用最近的数据点：代入所给的 $x$ 求 $y$。",
    ),
    tip: t(
      "Describe the drawn line, not the dots. Read where it crosses the $y$-axis and another point it clearly passes through, then compute the slope. A line crossing at $5$ and reaching $25$ at $x = 10$ has slope $2$, so $y = 2x + 5$. Using a stray data point as an anchor skews the slope.",
      "描述的是画出的直线，不是那些点。读出它穿过 $y$ 轴的位置和它明显经过的另一点，再求斜率。在 $5$ 处穿过、$x = 10$ 时到达 $25$ 的直线，斜率是 $2$，所以 $y = 2x + 5$。用偏离的数据点作基准会使斜率出错。",
    ),
    hardTip: t(
      "A prediction uses the line, so write its equation and substitute the requested input, especially when it lies beyond the plotted region. For $y = 2x + 5$ at $x = 30$, the prediction is $65$. Reading the nearest dot, or stopping at the graph's edge, gives the tempting wrong values.",
      "预测要用这条直线，所以写出它的方程，代入所求的输入，尤其当它超出图示范围时。$y = 2x + 5$ 在 $x = 30$ 处，预测值是 $65$。读最近的点，或者停在图的边缘，都会得到诱人的错误值。",
    ),
  },
  "act-exam-using-a-linear-model": {
    intro: t(
      "A plumber charges $C = 9h + 51$ dollars. For $17$ hours that is $9(17) + 51 = 153 + 51 = 204$ dollars.\n\nCheck: $204 - 51 = 153$, and $153 \\div 9 = 17$ hours.\n\nIn this lesson we evaluate a linear model and solve it backward for the input.",
      "一名水管工收费 $C = 9h + 51$ 美元。$17$ 小时为 $9(17) + 51 = 153 + 51 = 204$ 美元。\n\n检验：$204 - 51 = 153$，$153 \\div 9 = 17$ 小时。\n\n本课我们代入线性模型求值，并反过来求输入。",
    ),
    watch: t(
      "The constant $51$ is a fixed fee charged once; the slope $9$ is the charge per hour.",
      "常数 $51$ 是只收一次的固定费用；斜率 $9$ 是每小时的费用。",
    ),
    hardWatch: t(
      "To find the hours from a bill, subtract the fixed fee first and then divide by the hourly rate; dividing the whole bill by $9$ counts the fee as hours.",
      "由账单求小时数时，先减去固定费用，再除以每小时费用；把整张账单除以 $9$ 会把固定费用也算成小时。",
    ),
    tip: t(
      "To evaluate a model, substitute the input, multiply, then add the fixed part. With $C = 20h + 15$ for $6$ hours: $120 + 15 = 135$. The fixed $15$ is charged once. Adding it to the rate first, and then multiplying by the hours, charges it every hour and overstates the bill.",
      "要计算模型的值，代入输入，先乘，再加固定部分。$C = 20h + 15$，$6$ 小时：$120 + 15 = 135$。固定的 $15$ 只收一次。先把它加到费率上再乘小时数，就每小时都收了，账单被高估。",
    ),
    hardTip: t(
      "Going from an output back to an input reverses the steps: subtract the fixed part, then divide by the rate. If $C = 20h + 15$ and the bill is $95$ dollars: $20h = 80$, so $h = 4$. Dividing the bill by the rate without subtracting first gives a value that is too large.",
      "从输出回到输入要把步骤倒过来：先减固定部分，再除以费率。若 $C = 20h + 15$，账单 $95$ 美元：$20h = 80$，所以 $h = 4$。不先减就用账单除以费率，得到的值太大。",
    ),
  },
  "act-exam-partitioning-a-total-in-a-given-ratio": {
    intro: t(
      "Split $\\$2340$ in the ratio $2:11$. There are $2 + 11 = 13$ equal parts of $2340 \\div 13 = 180$, so the shares are $360$ and $1980$.\n\nCheck: $360 + 1980 = 2340$ and $360:1980 = 2:11$.\n\nIn this lesson we divide a total in a given ratio.",
      "把 $\\$2340$ 按 $2:11$ 分配。共 $2 + 11 = 13$ 份，每份 $2340 \\div 13 = 180$，所以两份为 $360$ 和 $1980$。\n\n检验：$360 + 1980 = 2340$，且 $360:1980 = 2:11$。\n\n本课我们把一个总量按给定比例分配。",
    ),
    watch: t(
      "Divide by the sum of the ratio's terms to find one part; the ratio's terms themselves are not dollars.",
      "先用比的各项之和去除，求出一份；比的项本身不是美元数。",
    ),
    hardWatch: t(
      "A difference between pieces is a difference of parts: in $2:11:5$ of $324$, a part is $18$, so the longest exceeds the shortest by $(11 - 2)(18) = 162$.",
      "两段之差就是份数之差：$324$ 按 $2:11:5$ 分，每份 $18$，最长比最短多 $(11 - 2)(18) = 162$。",
    ),
    tip: t(
      "Add the ratio's numbers to get the total parts, divide the amount by that sum to get one part, and multiply by the share's number. Splitting $400$ in the ratio $3:5$ gives $8$ parts of $50$, so the larger share is $250$. Treating $\\frac{3}{5}$ as a fraction of the whole is the trap.",
      "把比中的数相加得到总份数，用总量除以这个和得到一份，再乘这部分的份数。按 $3:5$ 分 $400$，共 $8$ 份，每份 $50$，所以较大的一份是 $250$。把 $\\frac{3}{5}$ 当作占整体的分数就是陷阱。",
    ),
    hardTip: t(
      "With three shares, the method is the same, and a difference between shares is a difference of parts. For $64$ in the ratio $1:3:4$: $8$ parts of $8$. The largest minus the smallest is $3$ parts, or $24$. Reporting a single piece, or using all parts in the difference, misses the request.",
      "分成三份时方法相同，份额之差就是份数之差。按 $1:3:4$ 分 $64$：$8$ 份，每份 $8$。最大减最小是 $3$ 份，即 $24$。只报一部分，或者用全部份数求差，都没答到所问的内容。",
    ),
  },
  "act-exam-composing-chained-ratios": {
    intro: t(
      "If $a:b = 3:13$ and $b:c = 13:9$, the shared $b$ already matches, so $a:c = 3:9 = 1:3$.\n\nCheck: with $a = 3$, $b = 13$, $c = 9$, both given ratios hold.\n\nIn this lesson we chain two ratios through the quantity they share.",
      "若 $a:b = 3:13$，$b:c = 13:9$，共同的 $b$ 已经一致，所以 $a:c = 3:9 = 1:3$。\n\n检验：取 $a = 3$、$b = 13$、$c = 9$，两个给定的比都成立。\n\n本课我们通过共同的量把两个比连起来。",
    ),
    watch: t(
      "The shared term must be the same number in both ratios before you read off the outer two; then simplify.",
      "先让共同的项在两个比中取同一个数，再读出两端的比；最后化简。",
    ),
    hardWatch: t(
      "When the shared term differs, scale to a common value: roses to tulips $3:13$ and tulips to lilies $4:9$ become $12:52:117$, so $351$ lilies, three times $117$, go with $36$ roses.",
      "共同的项不同时，先放大到同一个值：玫瑰比郁金香 $3:13$、郁金香比百合 $4:9$ 变为 $12:52:117$，所以 $351$ 朵百合（$117$ 的三倍）对应 $36$ 朵玫瑰。",
    ),
    tip: t(
      "When the middle term has the same number in both ratios, it acts as a shared link, so the outer terms compare directly. If $a:b$ is $2:7$ and $b:c$ is $7:9$, then $a:c$ is $2:9$. Keep the order requested, because the reverse, $9:2$, is typically among the options.",
      "中间项在两个比中数值相同时，它就是共同的纽带，所以两端可以直接比较。若 $a:b$ 是 $2:7$，$b:c$ 是 $7:9$，则 $a:c$ 是 $2:9$。要保持所要求的顺序，因为反过来的 $9:2$ 通常也在选项中。",
    ),
    hardTip: t(
      "If the middle numbers differ, multiply the fractions so that the middle cancels: $\\frac{a}{c} = \\frac{a}{b} \\cdot \\frac{b}{c}$. With $a:b = 2:5$ and $b:c = 3:4$: $a:c = 6:20 = 3:10$. Then use the known amount: $c = 40$ gives $a = 12$. Reading the outer numbers directly here is the trap.",
      "中间的数不同时，把分数相乘，让中间项约掉：$\\frac{a}{c} = \\frac{a}{b} \\cdot \\frac{b}{c}$。$a:b = 2:5$，$b:c = 3:4$：$a:c = 6:20 = 3:10$。再用已知量：$c = 40$ 时 $a = 12$。在这里直接读两端的数就是陷阱。",
    ),
  },
  "act-exam-applying-proportions": {
    intro: t(
      "If $4$ notebooks cost $\\$12$, one costs $\\$3$, so $10$ notebooks cost $\\$30$.\n\nCheck: $\\frac{12}{4} = \\frac{30}{10} = 3$, the same price each.\n\nIn this lesson we solve problems where quantities grow together, and ones where one shrinks as the other grows.",
      "如果 $4$ 本笔记本要 $\\$12$，一本就是 $\\$3$，所以 $10$ 本要 $\\$30$。\n\n检验：$\\frac{12}{4} = \\frac{30}{10} = 3$，单价相同。\n\n本课我们解决两个量同增的问题，以及一个量增大时另一个减小的问题。",
    ),
    watch: t(
      "Find the unit price and multiply; adding one dollar per extra item, or multiplying the counts, ignores the price.",
      "先求单价再相乘；每多一件只加一美元，或把两个数量相乘，都忽略了单价。",
    ),
    hardWatch: t(
      "More workers take fewer days: $6$ painters for $10$ days is $60$ painter-days, so $15$ painters take $60 \\div 15 = 4$ days, not more.",
      "人越多天数越少：$6$ 人 $10$ 天是 $60$ 人天，所以 $15$ 人要 $60 \\div 15 = 4$ 天，而不是更多。",
    ),
    tip: t(
      "With a constant price, cost is proportional to quantity, so find the cost of one and scale it. If $5$ pens cost $20$ dollars, one costs $4$ dollars, and $12$ cost $48$ dollars. Adding the difference in quantity to the cost, instead of multiplying, is the additive trap.",
      "单价不变时，费用与数量成正比，所以求出一件的费用再放大。$5$ 支笔 $20$ 美元，一支 $4$ 美元，$12$ 支 $48$ 美元。把数量的差直接加到费用上，而不是相乘，就是加法陷阱。",
    ),
    hardTip: t(
      "More workers finish sooner, so this relation is inverse: workers times days stays constant. Find that total, then divide by the new number. A job taking $6$ workers $10$ days is $60$ worker-days, so $15$ workers need $4$ days. Setting up a direct proportion gives more days and is the trap.",
      "人越多完成得越快，所以这是反比关系：人数乘天数不变。求出这个总量，再除以新的人数。$6$ 人 $10$ 天的工作是 $60$ 人天，所以 $15$ 人需要 $4$ 天。列成正比会得到更多天数，这就是陷阱。",
    ),
  },
  "act-exam-finding-a-unit-rate": {
    intro: t(
      "A printer prints $180$ pages in $12$ minutes, so its rate is $180 \\div 12 = 15$ pages per minute.\n\nCheck: $15$ pages a minute for $12$ minutes is $180$ pages.\n\nIn this lesson we find unit rates and compare them.",
      "一台打印机 $12$ 分钟打印 $180$ 页，速率为 $180 \\div 12 = 15$ 页每分钟。\n\n检验：每分钟 $15$ 页，$12$ 分钟共 $180$ 页。\n\n本课我们求单位速率并比较它们。",
    ),
    watch: t(
      "A rate per minute divides the amount by the minutes; subtracting or adding them gives no rate.",
      "每分钟的速率是总量除以分钟数；把它们相减或相加得不到速率。",
    ),
    hardWatch: t(
      "Compare two machines by their rates, not their totals, since the totals cover different times: find each rate, then subtract.",
      "比较两台机器要比速率，不比总量，因为总量对应的时间不同：先分别求速率，再相减。",
    ),
    tip: t(
      "A rate per unit divides the first named quantity by the second. For miles per hour, it is miles over hours: $90$ miles in $5$ hours is $18$ miles per hour. Inverting gives hours per mile. Read the word after per, since that unit goes in the denominator.",
      "每单位的比率是用前面说的量除以后面说的量。每小时英里数就是英里除以小时：$5$ 小时 $90$ 英里，即每小时 $18$ 英里。颠倒过来就成了每英里的小时数。看“每”后面的词，这个单位放在分母。",
    ),
    hardTip: t(
      "To compare two rates, compute each unit rate first, then subtract. For $60$ items in $5$ minutes against $126$ items in $7$ minutes: $12$ and $18$ per minute, a difference of $6$. Subtracting totals is wrong, since the times differ, and dividing the difference in items by the difference in time gives nothing meaningful.",
      "比较两个比率，先分别算出单位比率，再相减。$5$ 分钟 $60$ 件与 $7$ 分钟 $126$ 件：每分钟 $12$ 和 $18$ 件，相差 $6$。直接减总数是错的，因为时间不同；用件数差除以时间差也没有意义。",
    ),
  },
  "act-exam-finding-distance-at-constant-speed": {
    intro: t(
      "A car drives at $40$ miles per hour for $2$ hours and $30$ minutes. That is $2.5$ hours, so it goes $40(2.5) = 100$ miles.\n\nCheck: $2$ hours give $80$ miles and the half hour $20$ more.\n\nIn this lesson we use distance equals speed times time, and find the average speed of a trip.",
      '一辆车以 $40$ 英里/小时行驶 $2$ 小时 $30$ 分钟。即 $2.5$ 小时，所以行驶 $40(2.5) = 100$ 英里。\n\n检验：$2$ 小时行驶 $80$ 英里，半小时再行驶 $20$ 英里。\n\n本课我们使用"路程 = 速度 × 时间"，并求一段行程的平均速度。',
    ),
    watch: t(
      "Turn minutes into hours before multiplying: $30$ minutes is $0.5$ hour, not $30$ and not a whole hour.",
      "相乘前先把分钟化成小时：$30$ 分钟是 $0.5$ 小时，不是 $30$，也不是一整小时。",
    ),
    hardWatch: t(
      "Average speed is total distance over total time: $60$ miles out at $30$ and back at $60$ takes $2 + 1 = 3$ hours for $120$ miles, so $40$, not $45$.",
      "平均速度是总路程除以总时间：以 $30$ 去 $60$ 英里、以 $60$ 返回，用时 $2 + 1 = 3$ 小时，共 $120$ 英里，所以是 $40$，不是 $45$。",
    ),
    tip: t(
      "Distance is speed times time, with the time in the same unit as the speed. So convert minutes to a fraction of an hour first. For $2$ hours and $15$ minutes at $40$ miles per hour: $2.25$ hours, so $90$ miles. Reading $2$ hours $15$ minutes as $2.15$ is the trap.",
      "距离是速度乘时间，时间的单位要与速度一致。所以先把分钟换算成小时的几分之几。$2$ 小时 $15$ 分钟，时速 $40$ 英里：$2.25$ 小时，所以 $90$ 英里。把 $2$ 小时 $15$ 分钟读成 $2.15$ 就是陷阱。",
    ),
    hardTip: t(
      "Average speed is total distance over total time, so find the time for each leg and add. For $60$ miles at $30$ and back at $60$ miles per hour: $2 + 1 = 3$ hours for $120$ miles, so $40$. The mean of the speeds, $45$, ignores the longer time at the slower pace.",
      "平均速度是总路程除以总时间，所以求出每段的时间再相加。$60$ 英里时速 $30$，返回时速 $60$：$2 + 1 = 3$ 小时走 $120$ 英里，所以是 $40$。两个速度的平均数 $45$ 忽略了慢速时用的时间更长。",
    ),
  },
  "act-exam-finding-a-percent-of-a-number": {
    intro: t(
      "$35\\%$ of $80$ is $\\frac{35}{100}(80) = 28$.\n\nCheck: $10\\%$ of $80$ is $8$, and $3.5$ of those make $28$.\n\nIn this lesson we take a percent of a number, and find the number from one of its percents.",
      "$80$ 的 $35\\%$ 是 $\\frac{35}{100}(80) = 28$。\n\n检验：$80$ 的 $10\\%$ 是 $8$，$3.5$ 个 $8$ 是 $28$。\n\n本课我们求一个数的百分之几，并由某个百分比求出这个数。",
    ),
    watch: t(
      "A percent is a number of hundredths: divide by $100$, and do not add the percent to the number.",
      "百分数表示多少个百分之一：要除以 $100$，不要把百分数加到这个数上。",
    ),
    hardWatch: t(
      "Go through the whole: if $20\\%$ of a number is $14$, the number is $14 \\div 0.2 = 70$, and $30\\%$ of it is $21$.",
      "借助整体：若一个数的 $20\\%$ 是 $14$，这个数是 $14 \\div 0.2 = 70$，它的 $30\\%$ 是 $21$。",
    ),
    tip: t(
      "A percent is a number out of $100$, so change it to a decimal or fraction and multiply. For $15\\%$ of $60$: $0.15(60) = 9$. Dividing by the percent, or forgetting to shift the decimal point, gives wrong values. A rough check also helps: $10\\%$ of $60$ is $6$, so the answer should be somewhat larger.",
      "百分比是以 $100$ 为分母的数，所以把它变成小数或分数再相乘。$60$ 的 $15\\%$：$0.15(60) = 9$。除以百分比，或者忘了移动小数点，都会错。粗略检验也有帮助：$60$ 的 $10\\%$ 是 $6$，所以答案应该略大一些。",
    ),
    hardTip: t(
      "When one percent of a number is known and another is requested, find the whole first by dividing, then apply the new percent. If $20\\%$ of a number is $8$, the number is $40$, and $70\\%$ of it is $28$. Taking the second percent of the given part is the trap.",
      "已知一个数的某个百分比而要求另一个百分比时，先做除法求出整体，再用新的百分比。若某数的 $20\\%$ 是 $8$，这个数是 $40$，它的 $70\\%$ 是 $28$。直接取已知部分的第二个百分比就是陷阱。",
    ),
  },
  "act-exam-expressing-a-ratio-as-a-percent": {
    intro: t(
      "A player made $18$ of $24$ free throws. That is $\\frac{18}{24} = 0.75$, or $75\\%$.\n\nCheck: $75\\%$ of $24$ is $18$.\n\nIn this lesson we write one quantity as a percent of another.",
      "一名球员 $24$ 次罚球投中 $18$ 次。即 $\\frac{18}{24} = 0.75$，也就是 $75\\%$。\n\n检验：$24$ 的 $75\\%$ 是 $18$。\n\n本课我们把一个量写成另一个量的百分之几。",
    ),
    watch: t(
      "Put the part over the whole and multiply by $100$; the count made is not itself a percent.",
      "用部分除以整体再乘以 $100$；投中的次数本身不是百分比。",
    ),
    hardWatch: t(
      '"A as a percent of B" makes B the whole: $150$ is $\\frac{150}{120} = 125\\%$ of $120$. That is more than $100\\%$, and the $25\\%$ is only how much more.',
      '"A 是 B 的百分之几"说明 B 是整体：$150$ 是 $120$ 的 $\\frac{150}{120} = 125\\%$。它超过 $100\\%$，而 $25\\%$ 只是多出的部分。',
    ),
    tip: t(
      "To express a part as a percent, divide the part by the whole and multiply by $100$. For $15$ out of $60$: $\\frac{15}{60} \\cdot 100 = 25$. Inverting the fraction gives a value above $100$, which is impossible here because the part cannot exceed the whole.",
      "把部分表示为百分比，用部分除以整体再乘 $100$。$60$ 中的 $15$：$\\frac{15}{60} \\cdot 100 = 25$。把分数颠倒会得到大于 $100$ 的值，这里不可能，因为部分不能超过整体。",
    ),
    hardTip: t(
      "In the phrase A is what percent of B, the quantity after of is the whole, even if it is smaller. So $90$ is $150\\%$ of $60$. The answer can exceed $100$. The tempting wrong values are the percent more, $50$, and the reversed comparison, which swaps the fraction.",
      "在“A 是 B 的百分之几”的说法中，“的”前面的 B 是整体，即使它更小。所以 $90$ 是 $60$ 的 $150\\%$。答案可以超过 $100$。诱人的错误值是多出的百分比 $50$，以及把分数颠倒的反向比较。",
    ),
  },
  "act-exam-finding-a-total-from-a-percent": {
    intro: t(
      "$12$ students are $30\\%$ of a class. Then $0.3T = 12$, so $T = 12 \\div 0.3 = 40$.\n\nCheck: $30\\%$ of $40$ is $12$.\n\nIn this lesson we find a whole from a part and its percent.",
      "$12$ 名学生占全班的 $30\\%$。则 $0.3T = 12$，所以 $T = 12 \\div 0.3 = 40$。\n\n检验：$40$ 的 $30\\%$ 是 $12$。\n\n本课我们由部分和它的百分比求出整体。",
    ),
    watch: t(
      "Divide the part by the percent written as a decimal; adding the percent to the part treats it as a count.",
      "用部分除以化成小数的百分比；把百分数加到部分上，是把它当成了人数。",
    ),
    hardWatch: t(
      "After $25\\%$ off a coat costs $\\$60$, which is $75\\%$ of the original: $60 \\div 0.75 = 80$. Adding $25\\%$ of $60$ gives $75$, which uses the wrong whole.",
      "打折 $25\\%$ 后外套售价 $\\$60$，是原价的 $75\\%$：$60 \\div 0.75 = 80$。在 $60$ 上加 $25\\%$ 得 $75$，用错了整体。",
    ),
    tip: t(
      "When the part is known and the whole is not, divide the part by the percent as a decimal. If $12$ is $30\\%$ of a group: $12 \\div 0.30 = 40$. Taking $30\\%$ of $12$ gives something smaller than the part, which cannot be the whole, so check the size of your answer.",
      "部分已知而整体未知时，用部分除以百分比的小数形式。若 $12$ 是一个群体的 $30\\%$：$12 \\div 0.30 = 40$。取 $12$ 的 $30\\%$ 得到的比部分还小，不可能是整体，所以要检查答案的大小。",
    ),
    hardTip: t(
      "After a discount, the sale price is the percent that remains, so subtract the discount from $100\\%$, and divide. A price of $60$ dollars after $20\\%$ off is $80\\%$ of the original: $60 \\div 0.80 = 75$. Adding $20\\%$ of $60$ uses the wrong base, because the discount was taken on the original price.",
      "打折后，售价是剩下的百分比，所以用 $100\\%$ 减去折扣，再相除。打掉 $20\\%$ 后 $60$ 美元，是原价的 $80\\%$：$60 \\div 0.80 = 75$。加上 $60$ 的 $20\\%$ 就用错了基数，因为折扣是按原价算的。",
    ),
  },
  "act-exam-applying-a-percent-change": {
    intro: t(
      "A $15\\%$ tip on a $\\$40$ bill is $0.15(40) = 6$, so the total is $\\$46$.\n\nCheck: in one step, $40(1.15) = 46$.\n\nIn this lesson we apply a percent increase or decrease and find the percent change between two values.",
      "$\\$40$ 账单的 $15\\%$ 小费为 $0.15(40) = 6$，所以总额为 $\\$46$。\n\n检验：一步算，$40(1.15) = 46$。\n\n本课我们应用百分比增减，并求两个值之间的百分比变化。",
    ),
    watch: t(
      "Find the percent of the amount and add it; the percent alone is not dollars, and the tip alone is not the total.",
      "先求出金额的百分之几再加上；百分数本身不是美元，小费本身也不是总额。",
    ),
    hardWatch: t(
      "Percent change compares the change with the starting value: from $800$ to $680$ is a change of $120$, and $\\frac{120}{800} = 15\\%$; dividing by $680$ uses the wrong whole.",
      "百分比变化是变化量与起始值相比：从 $800$ 到 $680$ 变化 $120$，$\\frac{120}{800} = 15\\%$；除以 $680$ 用错了整体。",
    ),
    tip: t(
      "To find a new amount, compute the increase and add it, or multiply by one factor. A $50$-dollar meal with a $10\\%$ fee costs $50(1.10) = 55$ dollars. Stopping at $5$ gives the added part alone, and the question asks for the total, so read to the end.",
      "求新的量时，算出增加的部分再相加，或者乘一个因子。$50$ 美元的餐费加 $10\\%$ 服务费，是 $50(1.10) = 55$ 美元。停在 $5$ 上只是增加的部分，而题目问的是总额，所以要读到最后。",
    ),
    hardTip: t(
      "This reverses the calculation: percent change is the change over the starting value, times $100$. From $400$ to $300$: $\\frac{100}{400} \\cdot 100 = 25$, a decrease. Dividing by the ending value gives a different and wrong percent, so always use the earlier number as the base, for rises and falls alike.",
      "这是反向计算：百分比变化是变化量除以起始值再乘 $100$。从 $400$ 到 $300$：$\\frac{100}{400} \\cdot 100 = 25$，是减少。除以结束值会得到不同的错误百分比，所以无论增减，都要用较早的数作基数。",
    ),
  },
  "act-exam-taking-successive-percents": {
    intro: t(
      "$50\\%$ of $40\\%$ of $200$: first $40\\%$ of $200$ is $80$, then $50\\%$ of $80$ is $40$.\n\nCheck: $200(0.4)(0.5) = 40$.\n\nIn this lesson we take a percent of a percent of a quantity.",
      "$200$ 的 $40\\%$ 的 $50\\%$：先求 $200$ 的 $40\\%$ 是 $80$，再求 $80$ 的 $50\\%$ 是 $40$。\n\n检验：$200(0.4)(0.5) = 40$。\n\n本课我们求一个量的百分之几的百分之几。",
    ),
    watch: t(
      '"Of" means multiply, so the percents multiply; adding them, or using only one, gives a different quantity.',
      '"的"表示相乘，所以百分数要相乘；把它们相加或只用其中一个，得到的是别的量。',
    ),
    hardWatch: t(
      "The second percent is of the subgroup: if $60\\%$ of $500$ adults own a car and $30\\%$ of owners drive to work, then $70\\%$ of the $300$ owners, $210$, own a car but do not drive to work.",
      "第二个百分比针对的是子群体：$500$ 名成年人中 $60\\%$ 有车，有车者中 $30\\%$ 开车上班，那么 $300$ 名有车者的 $70\\%$，即 $210$ 人，有车但不开车上班。",
    ),
    tip: t(
      "The word of means multiply, so a percent of a percent multiplies the decimals. Work from the right: $20\\%$ of $300$ is $60$, and $50\\%$ of that is $30$. Adding the percents to get $70\\%$ of the number is the trap, and the order of the two percents does not matter.",
      "“的”表示相乘，所以百分比的百分比就是小数相乘。从右往左算：$300$ 的 $20\\%$ 是 $60$，它的 $50\\%$ 是 $30$。把百分比相加成 $70\\%$ 就是陷阱；两个百分比的顺序无所谓。",
    ),
    hardTip: t(
      "In a story, each percent applies to the group just found, and the question may want those who do not fit. So use the complement in the last step. If $25\\%$ of $400$ own bikes and $40\\%$ of the owners ride daily, then $60\\%$ of $100$, or $60$, do not. Stopping at the riders is the trap.",
      "在情境中，每个百分比都作用于刚求出的那一组，问题也可能问不符合的人。所以最后一步用补集。$400$ 人的 $25\\%$ 有自行车，车主的 $40\\%$ 每天骑，那么 $100$ 人的 $60\\%$，即 $60$ 人不每天骑。停在骑车的人上就是陷阱。",
    ),
  },
  "act-exam-applying-successive-percent-changes": {
    intro: t(
      "A $\\$100$ price rises $20\\%$ to $\\$120$, then falls $20\\%$ to $120(0.8) = \\$96$.\n\nCheck: the fall takes $\\$24$, which is $20\\%$ of $120$, not of $100$.\n\nIn this lesson we apply one percent change after another.",
      "$\\$100$ 的价格涨 $20\\%$ 到 $\\$120$，再跌 $20\\%$ 到 $120(0.8) = \\$96$。\n\n检验：下跌了 $\\$24$，是 $120$ 的 $20\\%$，不是 $100$ 的。\n\n本课我们依次应用多次百分比变化。",
    ),
    watch: t(
      "Each change applies to the value it finds, so multiply the factors; a rise and a fall of the same percent do not cancel.",
      "每次变化都作用于当时的值，所以要把因子相乘；涨跌相同的百分比并不会抵消。",
    ),
    hardWatch: t(
      "For the final price as a percent of the original, multiply the factors: $(1.2)(0.8) = 0.96$, so $96\\%$, not $100 + 20 - 20$.",
      "求最终价格是原价的百分之几时，把因子相乘：$(1.2)(0.8) = 0.96$，即 $96\\%$，而不是 $100 + 20 - 20$。",
    ),
    tip: t(
      "Each change applies to the latest value, so multiply by one factor per change. A value of $200$ rising $10\\%$ and then falling $20\\%$ ends at $200(1.1)(0.8) = 176$. Combining the percents into a net fall of $10\\%$ gives $180$, which wrongly uses the original as both bases.",
      "每次变化都作用于最新的值，所以每次变化乘一个因子。$200$ 先升 $10\\%$ 再降 $20\\%$，最后是 $200(1.1)(0.8) = 176$。把百分比合并成净降 $10\\%$ 得到 $180$，这错把原值当作两次的基数。",
    ),
    hardTip: t(
      "No starting value is required, since the factors alone give the overall effect. Rising $20\\%$ and then falling $25\\%$ multiplies by $(1.2)(0.75) = 0.9$, so the final is $90\\%$ of the original. Note the form requested: the final as a percent differs from the overall drop of $10\\%$. Adding the percents fails too.",
      "不需要起始值，因为因子本身就给出了总体效果。先升 $20\\%$ 再降 $25\\%$，相当于乘 $(1.2)(0.75) = 0.9$，所以最后是原来的 $90\\%$。注意所要求的形式：最后占原来的百分比不同于总体下降的 $10\\%$。把百分比相加也不对。",
    ),
  },
  "act-exam-computing-with-mixed-units": {
    intro: t(
      "Boards of $3$ feet $5$ inches and $2$ feet $9$ inches are $36 + 5 = 41$ and $24 + 9 = 33$ inches, so $74$ inches together.\n\nCheck: $5$ feet and $14$ inches is $60 + 14 = 74$ inches.\n\nIn this lesson we add and multiply measurements given in two units.",
      "长 $3$ 英尺 $5$ 英寸和 $2$ 英尺 $9$ 英寸的木板分别是 $36 + 5 = 41$ 和 $24 + 9 = 33$ 英寸，共 $74$ 英寸。\n\n检验：$5$ 英尺 $14$ 英寸即 $60 + 14 = 74$ 英寸。\n\n本课我们对用两种单位给出的量做加法和乘法。",
    ),
    watch: t(
      "Convert to one unit before adding: a foot is $12$ inches, not $10$, and feet and inches cannot be added as they stand.",
      "相加前先化成同一单位：$1$ 英尺是 $12$ 英寸，不是 $10$；英尺和英寸不能直接相加。",
    ),
    hardWatch: t(
      "Multiply the whole converted amount: $4$ shifts of $2$ hours $15$ minutes are $4(135) = 540$ minutes; the minutes count in every shift, and an hour is $60$ minutes.",
      "乘以整个换算后的量：$4$ 班每班 $2$ 小时 $15$ 分钟，共 $4(135) = 540$ 分钟；每一班的分钟都要算，$1$ 小时是 $60$ 分钟。",
    ),
    tip: t(
      "Convert each mixed length to one unit before adding: feet times $12$, plus the inches. For $3$ feet $5$ inches and $2$ feet $7$ inches: $41 + 31 = 72$ inches. Adding feet and inches as if they were tenths, or leaving out the extra inches, produces the wrong options.",
      "相加之前，先把每个混合长度换成一种单位：英尺乘 $12$，再加英寸。$3$ 英尺 $5$ 英寸和 $2$ 英尺 $7$ 英寸：$41 + 31 = 72$ 英寸。把英尺和英寸当作小数相加，或者漏掉多出的英寸，都是错误选项。",
    ),
    hardTip: t(
      "Time uses $60$, not $100$, so one period is hours times $60$ plus minutes. Then multiply by how many periods there are. A task of $2$ hours $15$ minutes done $4$ times is $135(4) = 540$ minutes. Reading it as $2.15$ hours, or multiplying only the hours, misses the conversion.",
      "时间用 $60$ 进位，不是 $100$，所以一段时间是小时乘 $60$ 加分钟。再乘以段数。$2$ 小时 $15$ 分钟的任务做 $4$ 次，是 $135(4) = 540$ 分钟。把它读成 $2.15$ 小时，或者只乘小时数，都没有做好换算。",
    ),
  },
  "act-exam-converting-a-measurement": {
    intro: t(
      "A yard is $3$ feet, so $7$ yards are $7(3) = 21$ feet.\n\nCheck: $21 \\div 3 = 7$ yards, back where we started.\n\nIn this lesson we convert between a larger and a smaller unit.",
      "$1$ 码是 $3$ 英尺，所以 $7$ 码是 $7(3) = 21$ 英尺。\n\n检验：$21 \\div 3 = 7$ 码，回到了原来的量。\n\n本课我们在较大单位和较小单位之间换算。",
    ),
    watch: t(
      "Going to a smaller unit makes the number larger, so multiply by the factor once; adding it or multiplying twice is wrong.",
      "换成较小单位时数值变大，所以乘一次换算因子；加上它或乘两次都不对。",
    ),
    hardWatch: t(
      "Going to a larger unit makes the number smaller, so divide: $84$ inches are $84 \\div 12 = 7$ feet.",
      "换成较大单位时数值变小，所以相除：$84$ 英寸是 $84 \\div 12 = 7$ 英尺。",
    ),
    tip: t(
      "Going from a larger unit to a smaller one, you need more of them, so multiply by the given relationship. So $5$ yards is $15$ feet, $8$ feet is $96$ inches, and $4$ minutes is $240$ seconds. Dividing here gives a number smaller than the original, which should raise suspicion.",
      "从较大的单位换到较小的单位，数量会变多，所以乘以给定的关系。所以 $5$ 码是 $15$ 英尺，$8$ 英尺是 $96$ 英寸，$4$ 分钟是 $240$ 秒。在这里做除法，得到的数比原来还小，这就值得怀疑。",
    ),
    hardTip: t(
      "Going the other way, from a smaller unit to a larger one, you need fewer, so divide. So $21$ feet is $7$ yards, $60$ inches is $5$ feet, and $300$ seconds is $5$ minutes. Multiplying inflates the count, so ask whether the answer should be a larger or smaller number.",
      "反过来，从较小的单位换到较大的单位，数量会变少，所以做除法。所以 $21$ 英尺是 $7$ 码，$60$ 英寸是 $5$ 英尺，$300$ 秒是 $5$ 分钟。做乘法会把数量放大，所以要问答案应该变大还是变小。",
    ),
  },
  "act-exam-applying-conversion-factors": {
    intro: t(
      "At $20$ pesos per dollar, a $600$-peso meal is $600 \\div 20 = 30$ dollars, and $3$ friends sharing it pay $10$ dollars each.\n\nCheck: $3 \\times 10 = 30$ dollars, and $30 \\times 20 = 600$ pesos.\n\nIn this lesson we chain conversion factors, keeping track of units.",
      "按每美元 $20$ 比索，一顿 $600$ 比索的饭是 $600 \\div 20 = 30$ 美元，$3$ 位朋友平摊，每人 $10$ 美元。\n\n检验：$3 \\times 10 = 30$ 美元，$30 \\times 20 = 600$ 比索。\n\n本课我们连续使用换算因子，并跟踪单位。",
    ),
    watch: t(
      "Divide pesos by pesos per dollar to get dollars, then split; check that the answer is in the unit asked and for one person.",
      "比索除以每美元的比索数得到美元，再平摊；检查答案的单位是否正确、是否是一人的份额。",
    ),
    hardWatch: t(
      "Convert both units: $30$ miles per hour is $30(5280) = 158{,}400$ feet per hour, and an hour is $3600$ seconds, so $158{,}400 \\div 3600 = 44$ feet per second.",
      "两个单位都要换算：$30$ 英里/小时是每小时 $30(5280) = 158{,}400$ 英尺，$1$ 小时是 $3600$ 秒，所以为 $158{,}400 \\div 3600 = 44$ 英尺/秒。",
    ),
    tip: t(
      "With two steps, convert the currency first, then share. A rate of pesos per dollar means dollars are pesos divided by the rate. At $20$ pesos per dollar, $600$ pesos is $30$ dollars, and $5$ people pay $6$ dollars each. Multiplying by the rate goes the wrong direction.",
      "有两步时，先换算货币，再分摊。每美元兑多少比索，意味着美元数是比索数除以汇率。每美元 $20$ 比索时，$600$ 比索是 $30$ 美元，$5$ 人每人付 $6$ 美元。乘以汇率就走反了方向。",
    ),
    hardTip: t(
      "To convert a rate, multiply by fractions arranged so that unwanted units cancel. An hour is $3{,}600$ seconds, so a speed in miles per hour becomes feet per second by multiplying by $5{,}280$ and dividing by $3{,}600$. At $60$ miles per hour, that gives $88$ feet per second. Using $60$ seconds per hour is the trap.",
      "换算比率时，乘以排列好的分数，使不需要的单位约掉。一小时是 $3{,}600$ 秒，所以英里每小时换成英尺每秒，要乘 $5{,}280$ 再除以 $3{,}600$。每小时 $60$ 英里相当于每秒 $88$ 英尺。用每小时 $60$ 秒就是陷阱。",
    ),
  },
  "act-exam-finding-a-mean": {
    intro: t(
      "The mean of $4, 7, 9, 12, 13$ is their sum, $45$, divided by $5$: $9$.\n\nCheck: the distances below $9$, $5 + 2$, equal those above, $3 + 4$.\n\nIn this lesson we find the mean of numbers and of expressions.",
      "$4, 7, 9, 12, 13$ 的平均数是它们的和 $45$ 除以 $5$：$9$。\n\n检验：低于 $9$ 的距离 $5 + 2$ 等于高于 $9$ 的距离 $3 + 4$。\n\n本课我们求一组数以及一组式子的平均数。",
    ),
    watch: t(
      "Add every value and divide by how many there are; the sum alone is not the mean.",
      "把每个值相加再除以个数；总和本身不是平均数。",
    ),
    hardWatch: t(
      "For expressions, divide the whole sum: $2x + 1$, $4x + 5$ and $6x + 9$ add to $12x + 15$, so the mean is $4x + 5$; both the $x$ term and the number are divided by $3$.",
      "对式子要把整个和相除：$2x + 1$、$4x + 5$、$6x + 9$ 的和为 $12x + 15$，所以平均数为 $4x + 5$；$x$ 项和常数都要除以 $3$。",
    ),
    tip: t(
      "The mean is the sum of all the values divided by how many there are, and no sorting is needed. For $2, 8, 5, 9$: the sum is $24$ and the count is $4$, so the mean is $6$. Picking the middle of the list gives something else, and dividing by the wrong count is a common slip.",
      "平均数是所有值的和除以个数，不需要排序。对 $2, 8, 5, 9$：和是 $24$，个数是 $4$，所以平均数是 $6$。取列表的中间值得到的是别的量，除错个数也是常见疏漏。",
    ),
    hardTip: t(
      "Algebraic values follow the same rule. Add them by collecting like terms, then divide every term by the count. For $x + 2$, $3x + 4$ and $5x + 9$: the sum is $9x + 15$, so the mean is $3x + 5$. Dividing only the $x$ term leaves the constant too large.",
      "代数式同样遵循这个规则。合并同类项求和，再把每一项都除以个数。对 $x + 2$、$3x + 4$、$5x + 9$：和是 $9x + 15$，所以平均数是 $3x + 5$。只除 $x$ 项，常数就太大了。",
    ),
  },
  "act-exam-finding-a-median": {
    intro: t(
      "To find the median of $9, 3, 7, 1, 5$, sort them: $1, 3, 5, 7, 9$. The middle value is $5$.\n\nCheck: two values lie below $5$ and two above.\n\nIn this lesson we find the median of a list with an odd or even number of values.",
      "求 $9, 3, 7, 1, 5$ 的中位数，先排序：$1, 3, 5, 7, 9$。中间的值是 $5$。\n\n检验：比 $5$ 小的有两个，大的也有两个。\n\n本课我们求个数为奇数或偶数的一组数的中位数。",
    ),
    watch: t(
      "Sort first; the middle of the list as written is not the median unless the list is already in order.",
      "先排序；除非列表已经有序，否则原列表的中间数不是中位数。",
    ),
    hardWatch: t(
      "With an even count, the median is the mean of the two middle values: for $2, 4, 7, 9$ it is $\\frac{4 + 7}{2} = \\frac{11}{2}$.",
      "个数为偶数时，中位数是中间两个数的平均数：$2, 4, 7, 9$ 的中位数为 $\\frac{4 + 7}{2} = \\frac{11}{2}$。",
    ),
    tip: t(
      "Sort the list before anything else, then take the middle value. For $9, 2, 7, 4, 5$, the sorted list is $2, 4, 5, 7, 9$, and the median is $5$. Taking the middle of the original list gives $7$, which is the trap. With an odd count, the median is a listed value.",
      "首先把列表排序，然后取中间的值。对 $9, 2, 7, 4, 5$，排序后是 $2, 4, 5, 7, 9$，中位数是 $5$。取原列表的中间得到 $7$，这就是陷阱。个数为奇数时，中位数是列表中的一个值。",
    ),
    hardTip: t(
      "With an even count there is no single middle value, so average the two central values after sorting. For $3, 8, 1, 6$: sorted, the central pair is $3$ and $6$, so the median is $\\frac{9}{2}$. It need not be in the list or a whole number, so do not round.",
      "个数为偶数时，没有唯一的中间值，所以排序后取中间两个值的平均。对 $3, 8, 1, 6$：排序后中间一对是 $3$ 和 $6$，所以中位数是 $\\frac{9}{2}$。它不一定在列表中，也不一定是整数，所以不要四舍五入。",
    ),
  },
  "act-exam-finding-the-area-of-a-rectangle": {
    intro: t(
      "A patio is $12$ feet long and $5$ feet wide. Its area is $12(5) = 60$ square feet.\n\nCheck: $5$ rows of $12$ one-foot squares make $60$.\n\nIn this lesson we find the area of a rectangle from its sides or from its perimeter and one side.",
      "一个露台长 $12$ 英尺、宽 $5$ 英尺。面积为 $12(5) = 60$ 平方英尺。\n\n检验：$5$ 行，每行 $12$ 个边长 $1$ 英尺的正方形，共 $60$ 个。\n\n本课我们由边长，或由周长和一条边，求长方形的面积。",
    ),
    watch: t(
      "Area multiplies length by width; adding the sides gives part of the perimeter, which is a length, not an area.",
      "面积是长乘宽；把边相加得到的是周长的一部分，是长度而不是面积。",
    ),
    hardWatch: t(
      "From a perimeter of $34$ and a width of $5$: half the perimeter is $17$, one length plus one width, so the length is $12$ and the area $60$.",
      "由周长 $34$、宽 $5$：周长的一半 $17$ 是一条长加一条宽，所以长为 $12$，面积为 $60$。",
    ),
    tip: t(
      "Area counts square units, so multiply length by width. A $9$ by $3$ deck has area $27$ square feet. The sum, $12$, is half the perimeter, and $24$ is the entire perimeter. Both appear among the options, so match the units in the question to the operation.",
      "面积是数平方单位，所以长乘宽。$9$ 乘 $3$ 的平台面积是 $27$ 平方英尺。和 $12$ 是周长的一半，$24$ 是整个周长。两者都会出现在选项中，所以要让题目的单位与运算相符。",
    ),
    hardTip: t(
      "Given perimeter and one side, halve the perimeter first, because it equals one length plus one width. Subtract the known side, then multiply. With perimeter $20$ and width $3$: length $7$, area $21$. Subtracting the width from the entire perimeter leaves a length that is much too long.",
      "已知周长和一条边时，先把周长减半，因为这等于一条长加一条宽。减去已知边，再相乘。周长 $20$、宽 $3$：长 $7$，面积 $21$。用整个周长减去宽，得到的长就太长了。",
    ),
  },
  "act-exam-finding-the-volume-of-a-rectangular-prism": {
    intro: t(
      "A tank is $4$ feet long, $3$ feet wide and $2$ feet deep. Its volume is $4(3)(2) = 24$ cubic feet.\n\nCheck: $2$ layers of $12$ one-foot cubes make $24$.\n\nIn this lesson we find the volume of a box and count how many smaller cubes fill it.",
      "一个水箱长 $4$ 英尺、宽 $3$ 英尺、深 $2$ 英尺。体积为 $4(3)(2) = 24$ 立方英尺。\n\n检验：$2$ 层，每层 $12$ 个边长 $1$ 英尺的立方体，共 $24$ 个。\n\n本课我们求长方体的体积，并数出填满它需要多少个小立方体。",
    ),
    watch: t(
      "Volume multiplies all three dimensions; the base area leaves out the depth, and the surface area is in square units.",
      "体积是三个尺寸相乘；底面积漏掉了深度，表面积的单位是平方单位。",
    ),
    hardWatch: t(
      "A $6$ by $4$ by $8$ inch box holds $3 \\times 2 \\times 4 = 24$ cubes with $2$-inch edges; dividing volumes works too, but by $2^3 = 8$, not $2$ or $2^2$.",
      "$6 \\times 4 \\times 8$ 英寸的盒子能装 $3 \\times 2 \\times 4 = 24$ 个棱长 $2$ 英寸的立方体；也可以用体积相除，但要除以 $2^3 = 8$，不是 $2$ 或 $2^2$。",
    ),
    tip: t(
      "A rectangular solid's volume is length times width times height, in cubic units. A tank that is $3$ by $4$ by $6$ feet holds $72$ cubic feet. Adding the three numbers, or computing the surface area, gives the wrong options, so look for the word cubic.",
      "长方体的体积是长乘宽乘高，单位是立方单位。$3$ 乘 $4$ 乘 $6$ 英尺的水箱容积是 $72$ 立方英尺。把三个数相加，或者计算表面积，都是错误选项，所以要留意“立方”这个词。",
    ),
    hardTip: t(
      "For small cubes filling a box, find how many fit along each edge by dividing each edge by the cube's side, then multiply. An $8$ by $4$ by $12$ box holds $4 \\cdot 2 \\cdot 6 = 48$ cubes with $2$-inch edges. Dividing the box's volume by $2$, not by the cube's volume of $8$, is the error.",
      "小立方体填满盒子时，用每条棱除以立方体的边长，求出沿各棱能放几个，再相乘。$8$ 乘 $4$ 乘 $12$ 的盒子可放 $4 \\cdot 2 \\cdot 6 = 48$ 个棱长 $2$ 英寸的立方体。用盒子体积除以 $2$，而不是除以立方体的体积 $8$，就错了。",
    ),
  },
  "act-exam-finding-a-weighted-mean": {
    intro: t(
      "Scores of $80$ on $3$ quizzes and $90$ on $2$ quizzes have mean $\\frac{3(80) + 2(90)}{5} = \\frac{420}{5} = 84$.\n\nCheck: $84$ lies between $80$ and $90$, nearer $80$, which has more quizzes.\n\nIn this lesson we find means when values come with counts or weights.",
      "$3$ 次测验各得 $80$ 分、$2$ 次各得 $90$ 分，平均分是 $\\frac{3(80) + 2(90)}{5} = \\frac{420}{5} = 84$。\n\n检验：$84$ 在 $80$ 与 $90$ 之间，更靠近次数更多的 $80$。\n\n本课我们求带次数或权重的平均数。",
    ),
    watch: t(
      "Do not average the two values: $\\frac{80 + 90}{2} = 85$ ignores that $80$ occurs more often.",
      "不能直接平均两个值：$\\frac{80 + 90}{2} = 85$ 忽略了 $80$ 出现得更多。",
    ),
    hardWatch: t(
      "Divide by the total weight: with weights $3$ and $1$, $\\frac{3(80) + 1(92)}{4} = 83$, not $\\frac{332}{2}$.",
      "要除以总权重：权重为 $3$ 和 $1$ 时，$\\frac{3(80) + 1(92)}{4} = 83$，不是 $\\frac{332}{2}$。",
    ),
    tip: t(
      "Repeated scores need weighting: multiply each by how often it occurs, add, then divide by the total count. Three scores of $70$ and one of $90$ give $\\frac{210 + 90}{4} = 75$. The simple average of the two values, $80$, treats the groups as equal in size, which is the trap.",
      "重复的分数需要加权：每个分数乘它出现的次数，相加，再除以总次数。三次 $70$ 和一次 $90$，得 $\\frac{210 + 90}{4} = 75$。两个值的简单平均 $80$ 把两组当成一样大，这就是陷阱。",
    ),
    hardTip: t(
      "Course weights work like counts, so multiply each score by its parts, and divide by the sum of the parts. With $2$ parts at $60$ and $3$ parts at $80$: $\\frac{120 + 240}{5} = 72$. Dividing by $2$ because there are two scores ignores the weights. The result may be a fraction.",
      "课程权重的作用与次数相同，所以每个分数乘它的份数，再除以份数之和。$2$ 份 $60$ 和 $3$ 份 $80$：$\\frac{120 + 240}{5} = 72$。因为有两个分数就除以 $2$，就忽略了权重。结果可以是分数。",
    ),
  },
  "act-exam-reading-two-way-tables": {
    intro: t(
      "Each cell counts one row category and one column category together. If $12$ of the $30$ ninth graders are in band, then $12$ is the cell in that row and column, and $30$ is the row total.\n\nCheck: the cells of a row add to its total.\n\nIn this lesson we read cells and totals of two-way tables and form fractions from them.",
      "每个格子同时统计一个行类别和一个列类别。若 $30$ 名九年级学生中有 $12$ 人参加乐队，$12$ 就是那一行那一列的格子，$30$ 是行合计。\n\n检验：一行的各格之和等于该行合计。\n\n本课我们读双向表的格子和合计，并由它们组成分数。",
    ),
    watch: t("Find the row and the column the question names; a total is not a cell.", "找到题目说的行和列；合计不是某个格子。"),
    hardWatch: t(
      'The words after "of" set the denominator: the fraction of band members who are ninth graders divides by the band total, not by the ninth-grade total.',
      "“在……中”之后的群体决定分母：乐队成员中九年级的比例要除以乐队合计，不是九年级合计。",
    ),
    tip: t(
      "A two-way table sorts each person by two features, so a group described by both sits where its row meets its column. Find the row, move across to the column, and read that one cell. If a row reads $7$, $12$ and $19$, the last is the row's total and not a category.",
      "双向表按两个特征给每个人分类，所以同时具备两个特征的一组，位于它的行与列的交叉处。找到这一行，横向移到这一列，读出这个单元格。如果一行是 $7$、$12$、$19$，最后一个是这一行的总数，不是一个类别。",
    ),
    hardTip: t(
      "The phrase of the students in a group names the denominator: use that group's total from the margin, and the requested cell as the numerator. A cell of $4$ in a column totalling $20$ gives $\\frac{1}{5}$. Using the table's total, or the row's total, answers a different question.",
      "“某组学生中的”这个说法指明了分母：用边缘上这一组的总数，所求单元格作分子。总数 $20$ 的一列中单元格为 $4$，得 $\\frac{1}{5}$。用整张表的总数或这一行的总数，回答的是另一个问题。",
    ),
  },
  "act-exam-reading-bar-graphs": {
    intro: t(
      "Read each bar's height against the scale, then compute: bars of $30$ and $45$ make $75$ in all.\n\nCheck: line the top of each bar up with the axis.\n\nIn this lesson we read values from bar graphs and combine them.",
      "按刻度读出每个条形的高度再计算：$30$ 和 $45$ 两个条形共 $75$。\n\n检验：把每个条形的顶端与坐标轴对齐。\n\n本课我们从条形图读数并做运算。",
    ),
    watch: t(
      "Use only the bars the question names, and read the scale, not the gridline count.",
      "只用题目说的条形，读刻度值，而不是数格线。",
    ),
    hardWatch: t(
      "A mean per bar is the total of all bars divided by the number of bars: $\\frac{30 + 45 + 20 + 25}{4} = 30$.",
      "每个条形的平均值是所有条形之和除以条形个数：$\\frac{30 + 45 + 20 + 25}{4} = 30$。",
    ),
    tip: t(
      "Read each bar by running across from its top to the vertical axis, and check the axis's step size first. Then combine only the bars named. Bars at $40$ and $25$ total $65$. Grid lines may skip numbers, so assuming each line is $1$ gives wrong values, and including other bars overshoots.",
      "从每根柱子的顶端横向对到竖轴来读数，并且先看清轴的刻度间隔。然后只合并题目点名的柱子。$40$ 和 $25$ 的柱子共 $65$。网格线可能跳过数字，所以假定每条线代表 $1$ 就会读错，算上其他柱子也会超出。",
    ),
    hardTip: t(
      "A mean across a graph needs every bar: add all the heights, then divide by the number of bars. Bars at $20$, $30$, $40$ and $50$ have mean $35$. Reading a central bar's height is not the mean unless the data happen to balance, and the axis's top value plays no part.",
      "图上的平均数要用到每根柱子：把所有高度相加，再除以柱子的根数。$20$、$30$、$40$、$50$ 的平均数是 $35$。读中间一根柱子的高度并不是平均数，除非数据恰好平衡；轴的最大值也不起作用。",
    ),
  },
  "act-exam-working-with-circle-graphs": {
    intro: t(
      "A sector's percent is its share of the whole: $25\\%$ of $\\$200$ is $0.25 \\times 200 = \\$50$.\n\nCheck: four such sectors would make $100\\%$ and $\\$200$.\n\nIn this lesson we turn sector percents into amounts and into central angles.",
      "扇形的百分比是它占整体的份额：$200$ 美元的 $25\\%$ 是 $0.25 \\times 200 = 50$ 美元。\n\n检验：四个这样的扇形合起来是 $100\\%$，即 $200$ 美元。\n\n本课我们把扇形的百分比化成数量和圆心角。",
    ),
    watch: t("Multiply by the percent as a decimal: $25\\%$ is $0.25$, not $25$.", "百分比要化成小数再乘：$25\\%$ 是 $0.25$，不是 $25$。"),
    hardWatch: t(
      "A full circle is $360^\\circ$, so a sector's angle is its percent of $360^\\circ$: $25\\%$ gives $90^\\circ$; the number of responses does not change the angle.",
      "整个圆是 $360^\\circ$，扇形的角是 $360^\\circ$ 的相应百分比：$25\\%$ 对应 $90^\\circ$；回答的人数不影响角度。",
    ),
    tip: t(
      "Each sector's label is its percent of the whole amount, so multiply the total by that percent as a decimal. A $25\\%$ slice of a $200$-dollar budget is $50$ dollars. The label is not the amount itself, and the percents across the whole graph add to $100\\%$.",
      "每个扇形的标签是它占总量的百分比，所以用总量乘这个百分比的小数形式。$200$ 美元预算中 $25\\%$ 的部分是 $50$ 美元。标签不是金额本身，整个图的百分比之和是 $100\\%$。",
    ),
    hardTip: t(
      "A central angle is that same percent, taken of the full $360^\\circ$ circle. A $40\\%$ sector has an angle of $144^\\circ$. The number of responses does not matter, so take care if the total is also given. Reporting the percent as degrees is the trap to avoid.",
      "圆心角就是这个百分比乘整圆的 $360^\\circ$。$40\\%$ 的扇形，圆心角是 $144^\\circ$。回答的人数无关紧要，所以如果还给了总数，要小心。把百分比直接当作度数是要避免的陷阱。",
    ),
  },
  "act-exam-solving-for-a-count-given-a-probability": {
    intro: t(
      "If $P(\\text{red}) = \\frac{1}{3}$ and there are $5$ red marbles, the total $T$ satisfies $\\frac{5}{T} = \\frac{1}{3}$, so $T = 15$.\n\nCheck: $\\frac{5}{15} = \\frac{1}{3}$.\n\nIn this lesson we use a probability to find an unknown count.",
      "若 $P(\\text{红}) = \\frac{1}{3}$ 且有 $5$ 颗红球，总数 $T$ 满足 $\\frac{5}{T} = \\frac{1}{3}$，所以 $T = 15$。\n\n检验：$\\frac{5}{15} = \\frac{1}{3}$。\n\n本课我们由概率求未知的数量。",
    ),
    watch: t(
      "The probability compares red with the whole bag, not with the other colors: $15$ in all means $10$ are not red.",
      "概率是红球与全部球之比，不是与其他颜色之比：共 $15$ 颗，非红球是 $10$ 颗。",
    ),
    hardWatch: t(
      "After removing some marbles, find the new total first: $5$ red at $\\frac{1}{3}$ needs $15$ in all, so from $5$ red and $14$ blue remove $19 - 15 = 4$ blue.",
      "取出一些球后，先求新的总数：$5$ 颗红球占 $\\frac{1}{3}$ 需要共 $15$ 颗，所以从 $5$ 红 $14$ 蓝中取出 $19 - 15 = 4$ 颗蓝球。",
    ),
    tip: t(
      "A probability is favorable over total, so write that fraction with the total as an unknown and solve. With $5$ favorable and a probability of $\\frac{1}{3}$: $\\frac{5}{n} = \\frac{1}{3}$, so $n = 15$. Adding the numerator and denominator, or treating the favorable count as the total, is the trap.",
      "概率是有利数除以总数，所以把总数设为未知数，写出这个分数再求解。有利数 $5$，概率 $\\frac{1}{3}$：$\\frac{5}{n} = \\frac{1}{3}$，所以 $n = 15$。把分子分母相加，或者把有利数当成总数，都是陷阱。",
    ),
    hardTip: t(
      "Removing items of the other type changes the total, not the favorable count. Find the required total, then compare it with the present one. With $4$ red and $20$ blue and a target of $\\frac{1}{3}$: the total must be $12$, so $8$ blue stay and $12$ go. Reporting those left, rather than removed, is the slip.",
      "移走另一类物品会改变总数，而不改变有利数。求出所需的总数，再与现在的总数比较。$4$ 红 $20$ 蓝，目标 $\\frac{1}{3}$：总数必须是 $12$，所以留下 $8$ 个蓝的，移走 $12$ 个。答成留下的而不是移走的，就是疏漏。",
    ),
  },
  "act-exam-working-with-event-relationships": {
    intro: t(
      "An event and its complement add to $100\\%$: if rain has probability $30\\%$, no rain has $70\\%$.\n\nCheck: $30\\% + 70\\% = 100\\%$.\n\nIn this lesson we use complements and events that cannot happen together.",
      "一个事件与它的对立事件概率之和是 $100\\%$：下雨的概率是 $30\\%$，不下雨就是 $70\\%$。\n\n检验：$30\\% + 70\\% = 100\\%$。\n\n本课我们使用对立事件和互斥事件。",
    ),
    watch: t(
      "The complement is $100\\%$ minus the probability, not the probability itself or half of it.",
      "对立事件的概率是 $100\\%$ 减去原概率，不是原概率，也不是它的一半。",
    ),
    hardWatch: t(
      "If $A$ and $B$ cannot both occur, $P(A \\text{ or } B) = P(A) + P(B)$, so neither has $100\\% - 20\\% - 30\\% = 50\\%$.",
      "若 $A$ 与 $B$ 不能同时发生，$P(A \\text{ 或 } B) = P(A) + P(B)$，两者都不发生的概率是 $100\\% - 20\\% - 30\\% = 50\\%$。",
    ),
    tip: t(
      "An event and its opposite cover everything, so their probabilities add to $100\\%$. If the chance of snow is $35\\%$, the chance of no snow is $65\\%$. Subtract from $100\\%$ rather than from $1$ when working in percents, since mixing the two forms gives a nonsense value.",
      "一个事件与它的对立事件涵盖全部情况，所以概率之和是 $100\\%$。下雪的概率是 $35\\%$，不下雪的概率就是 $65\\%$。用百分比时要从 $100\\%$ 中减，而不是从 $1$ 中减，混用两种形式会得到荒谬的值。",
    ),
    hardTip: t(
      "Events that cannot both happen have no overlap, so the chance of one or the other is the sum. Neither is what remains. With $20\\%$ and $25\\%$: either is $45\\%$, so neither is $55\\%$. Multiplying treats them as independent, which is wrong, and stopping at the sum answers the opposite question.",
      "不能同时发生的事件没有重叠，所以其中之一发生的概率就是和。“都不发生”是剩下的部分。$20\\%$ 和 $25\\%$：其中之一是 $45\\%$，所以都不发生是 $55\\%$。相乘是把它们当作独立事件，这是错的；停在和上回答的是相反的问题。",
    ),
  },
  "act-exam-finding-a-union-with-overlap": {
    intro: t(
      "Add the two groups and subtract the overlap once: $10$ in a sport, $12$ in music and $4$ in both make $10 + 12 - 4 = 18$ in at least one.\n\nCheck: sport only $6$, music only $8$, both $4$: $6 + 8 + 4 = 18$.\n\nIn this lesson we count unions and use them to find probabilities.",
      "两组相加，再减去一次重叠：$10$ 人运动、$12$ 人学音乐、$4$ 人都参加，至少参加一项的有 $10 + 12 - 4 = 18$ 人。\n\n检验：只运动 $6$，只学音乐 $8$，都参加 $4$：$6 + 8 + 4 = 18$。\n\n本课我们求并集的人数，并用它求概率。",
    ),
    watch: t(
      "The overlap is counted in both groups, so subtract it; $10 + 12 = 22$ counts those $4$ twice.",
      "重叠部分在两组中各算了一次，要减去；$10 + 12 = 22$ 把这 $4$ 人算了两次。",
    ),
    hardWatch: t(
      '"Neither" is the total minus the union: of $30$ people, $30 - 18 = 12$ are in neither, so the probability is $\\frac{12}{30} = \\frac{2}{5}$.',
      "“都不”是总数减并集：$30$ 人中有 $30 - 18 = 12$ 人都不参加，概率是 $\\frac{12}{30} = \\frac{2}{5}$。",
    ),
    tip: t(
      "Adding two groups counts people in both twice, so subtract the overlap once: at least one equals first plus second minus both. With $10$, $7$ and $3$ in both: $14$. The sum alone is too big, and subtracting the overlap twice gives those in exactly one group.",
      "把两组相加时，同时属于两组的人被数了两次，所以减去一次重叠：至少属于一组等于第一组加第二组减两者都有。$10$、$7$，两者都有 $3$：共 $14$。只相加就太大了，减两次重叠得到的是恰好属于一组的人。",
    ),
    hardTip: t(
      "A probability of neither takes one more step: find the union, subtract it from everyone, and then divide by everyone. Of $50$ surveyed with $14$ in at least one group, $36$ remain, so the probability is $\\frac{18}{25}$. Leaving out the overlap correction, or giving $\\frac{14}{50}$, answers wrongly.",
      "“都没有”的概率多一步：求出并集，从总人数中减去，再除以总人数。$50$ 人中有 $14$ 人至少属于一组，剩下 $36$ 人，所以概率是 $\\frac{18}{25}$。漏掉重叠的修正，或者答 $\\frac{14}{50}$，都错了。",
    ),
  },
  "act-exam-applying-a-conditional-probability": {
    intro: t(
      "Given that a student is a senior, look only at seniors: if $6$ of $20$ seniors drive, the probability is $\\frac{6}{20} = \\frac{3}{10}$.\n\nCheck: the denominator is the group the condition names.\n\nIn this lesson we read conditional probabilities and use $P(A \\text{ and } B) = P(A) \\cdot P(B \\mid A)$.",
      "已知是高年级学生，就只看高年级学生：$20$ 名高年级学生中 $6$ 人开车，概率是 $\\frac{6}{20} = \\frac{3}{10}$。\n\n检验：分母是条件所说的群体。\n\n本课我们理解条件概率，并使用 $P(A \\text{ 且 } B) = P(A) \\cdot P(B \\mid A)$。",
    ),
    watch: t(
      "The condition shrinks the sample space: divide by the seniors, not by all students.",
      "条件缩小了样本空间：要除以高年级学生数，不是全体学生数。",
    ),
    hardWatch: t(
      "Multiply, do not add: $P(A) = \\frac{1}{2}$ and $P(B \\mid A) = \\frac{1}{3}$ give $P(A \\text{ and } B) = \\frac{1}{6}$.",
      "要相乘，不是相加：$P(A) = \\frac{1}{2}$，$P(B \\mid A) = \\frac{1}{3}$，则 $P(A \\text{ 且 } B) = \\frac{1}{6}$。",
    ),
    tip: t(
      "The stated condition restricts the possibilities to one group, so that group's size becomes the denominator. If $3$ of $20$ juniors cycle, a chosen junior cycles with probability $\\frac{3}{20}$. Dividing by a whole school's count is the trap. Reduce the fraction if it can be simplified.",
      "所述的条件把可能性限制在一组内，所以这一组的人数成为分母。$20$ 名三年级学生中有 $3$ 人骑车，选一名三年级学生，骑车的概率是 $\\frac{3}{20}$。除以全校人数是陷阱。分数能约分就约分。",
    ),
    hardTip: t(
      "The chance of both events is the first event's chance times the second's given the first: $P(A \\text{ and } B) = P(A)P(B \\mid A)$. With $\\frac{3}{4}$ and $\\frac{2}{5}$: $\\frac{3}{10}$. Adding them gives a value that may exceed $1$, and dividing them is the rule rearranged for a different quantity.",
      "两个事件同时发生的概率是第一个的概率乘已知第一个时第二个的概率：$P(A \\text{ and } B) = P(A)P(B \\mid A)$。$\\frac{3}{4}$ 和 $\\frac{2}{5}$：$\\frac{3}{10}$。相加可能得到大于 $1$ 的值，相除则是把规则变形后求另一个量。",
    ),
  },
  "act-exam-multiplying-independent-probabilities": {
    intro: t(
      "For independent events, the probability that both occur is the product: $\\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3}$.\n\nCheck: half of the time the first occurs, and two thirds of those times the second does too.\n\nIn this lesson we multiply probabilities of independent events, including repeated trials.",
      "独立事件同时发生的概率是它们的积：$\\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3}$。\n\n检验：一半的情况下第一个发生，其中三分之二的情况下第二个也发生。\n\n本课我们把独立事件的概率相乘，包括重复试验。",
    ),
    watch: t(
      '"Both" multiplies; adding $\\frac{1}{2} + \\frac{2}{3}$ gives more than $1$, which no probability can be.',
      "“都发生”要相乘；$\\frac{1}{2} + \\frac{2}{3}$ 大于 $1$，不可能是概率。",
    ),
    hardWatch: t(
      "Repeated trials multiply once per trial: $3$ heads in $3$ flips is $\\left(\\frac{1}{2}\\right)^{3} = \\frac{1}{8}$, not $\\frac{3}{2}$.",
      "重复试验每次都要乘一次：$3$ 次都是正面的概率是 $\\left(\\frac{1}{2}\\right)^{3} = \\frac{1}{8}$，不是 $\\frac{3}{2}$。",
    ),
    tip: t(
      "Independent means one outcome has no effect on the other, so the chance that both occur is the product. For $\\frac{1}{4}$ and $\\frac{2}{3}$: $\\frac{1}{6}$. Adding gives a larger number, but requiring two things should make the probability smaller. Reduce the given fractions first to make it simple.",
      "独立表示一个结果不影响另一个，所以两者同时发生的概率是积。$\\frac{1}{4}$ 和 $\\frac{2}{3}$：$\\frac{1}{6}$。相加得到更大的数，但要求两件事都发生，概率应该更小。先把给定的分数约分，计算更简单。",
    ),
    hardTip: t(
      "A repeated event contributes a power: $n$ fair flips all landing heads has probability $\\left(\\frac{1}{2}\\right)^n$. Multiply by any other independent chance. With $3$ flips and an event of $\\frac{2}{5}$: $\\frac{1}{8} \\cdot \\frac{2}{5} = \\frac{1}{20}$. Multiplying $\\frac{1}{2}$ by the number of flips is the error.",
      "重复的事件贡献一个幂：$n$ 次公平抛掷全部正面的概率是 $\\left(\\frac{1}{2}\\right)^n$。再乘其他独立事件的概率。$3$ 次抛掷和概率 $\\frac{2}{5}$ 的事件：$\\frac{1}{8} \\cdot \\frac{2}{5} = \\frac{1}{20}$。用 $\\frac{1}{2}$ 乘抛掷次数就错了。",
    ),
  },
  "act-exam-finding-a-without-replacement-probability": {
    intro: t(
      "Without replacement, the second draw has one card fewer: from $3$ red and $4$ blue, both red is $\\frac{3}{7} \\cdot \\frac{2}{6} = \\frac{1}{7}$.\n\nCheck: there are $\\binom{7}{2} = 21$ pairs and $\\binom{3}{2} = 3$ red pairs: $\\frac{3}{21} = \\frac{1}{7}$.\n\nIn this lesson we multiply probabilities when the draws are not replaced.",
      "不放回时，第二次少了一张：从 $3$ 红 $4$ 蓝中抽两张都是红色的概率是 $\\frac{3}{7} \\cdot \\frac{2}{6} = \\frac{1}{7}$。\n\n检验：共 $\\binom{7}{2} = 21$ 对，红色对有 $\\binom{3}{2} = 3$ 个：$\\frac{3}{21} = \\frac{1}{7}$。\n\n本课我们在不放回抽取时把概率相乘。",
    ),
    watch: t(
      "Both the count and the total drop after a red is drawn: the second factor is $\\frac{2}{6}$, not $\\frac{3}{7}$ again.",
      "抽出一张红色后，红色数和总数都减少：第二个因数是 $\\frac{2}{6}$，不是再用 $\\frac{3}{7}$。",
    ),
    hardWatch: t(
      "For red then blue, the blue count stays the same while the total drops: $\\frac{3}{7} \\cdot \\frac{4}{6} = \\frac{2}{7}$.",
      "先红后蓝时，蓝色数不变而总数减少：$\\frac{3}{7} \\cdot \\frac{4}{6} = \\frac{2}{7}$。",
    ),
    tip: t(
      "Multiply along the draws, adjusting after each one. For two of the same kind, both the top and the bottom drop by $1$. With $5$ green and $3$ white: $\\frac{5}{8} \\cdot \\frac{4}{7} = \\frac{5}{14}$. Using $\\frac{5}{8}$ twice describes putting the card back, which the problem rules out.",
      "沿着抽取的顺序相乘，每次抽取后都要调整。两次抽同一种时，分子分母都减 $1$。$5$ 绿 $3$ 白：$\\frac{5}{8} \\cdot \\frac{4}{7} = \\frac{5}{14}$。两次都用 $\\frac{5}{8}$ 描述的是把卡片放回，而题目排除了这一点。",
    ),
    hardTip: t(
      "When the second draw wants the other kind, that kind's count stays the same, and only the total drops. With $5$ red and $3$ blue, red then blue is $\\frac{5}{8} \\cdot \\frac{3}{7} = \\frac{15}{56}$. Lowering the blue count is wrong, and the stated order means there is no second path to add.",
      "第二次要抽另一种时，这一种的数量不变，只有总数减少。$5$ 红 $3$ 蓝，先红后蓝是 $\\frac{5}{8} \\cdot \\frac{3}{7} = \\frac{15}{56}$。减少蓝色的数量是错的；题目规定了顺序，所以没有第二条路径要加。",
    ),
  },
  "act-exam-problem-solving-with-dependent-selections": {
    intro: t(
      "Once a girl is picked from $3$ girls and $4$ boys, $2$ girls remain among $6$ people, so the second is a girl with probability $\\frac{2}{6} = \\frac{1}{3}$.\n\nCheck: the first pick changes both counts for the second.\n\nIn this lesson we solve problems with selections that depend on earlier ones.",
      "从 $3$ 名女生、$4$ 名男生中选出一名女生后，$6$ 人中剩 $2$ 名女生，所以第二个是女生的概率是 $\\frac{2}{6} = \\frac{1}{3}$。\n\n检验：第一次选择改变了第二次的两个数。\n\n本课我们解决前后相关的选择问题。",
    ),
    watch: t("A given first pick is already known; do not multiply by its probability again.", "已知第一次的结果时，不要再乘它的概率。"),
    hardWatch: t(
      '"Different" happens two ways, girl then boy or boy then girl: $\\frac{3}{7} \\cdot \\frac{4}{6} + \\frac{4}{7} \\cdot \\frac{3}{6} = \\frac{4}{7}$.',
      "“不同”有两种情况，先女后男或先男后女：$\\frac{3}{7} \\cdot \\frac{4}{6} + \\frac{4}{7} \\cdot \\frac{3}{6} = \\frac{4}{7}$。",
    ),
    tip: t(
      "Once the first pick is known, only the second is uncertain, so update the group and write a single fraction. From $5$ seniors and $4$ juniors, after a senior is chosen, the chance of another is $\\frac{4}{8} = \\frac{1}{2}$. Multiplying by the first pick's chance answers a different question.",
      "第一次的结果已知后，只有第二次不确定，所以更新这一组，写出一个分数。$5$ 名高年级和 $4$ 名低年级学生，选出一名高年级后，再选到高年级的概率是 $\\frac{4}{8} = \\frac{1}{2}$。再乘第一次的概率，回答的是另一个问题。",
    ),
    hardTip: t(
      "Different kinds can arise in either order, so add both paths. From $5$ and $4$: $\\frac{5}{9} \\cdot \\frac{4}{8} + \\frac{4}{9} \\cdot \\frac{5}{8} = \\frac{5}{9}$. Counting one path gives half the answer. Check with the complement: the chance of two alike is $\\frac{4}{9}$, and the two chances total $1$.",
      "不同类别可以按任一顺序出现，所以把两条路径相加。$5$ 和 $4$：$\\frac{5}{9} \\cdot \\frac{4}{8} + \\frac{4}{9} \\cdot \\frac{5}{8} = \\frac{5}{9}$。只算一条路径，答案就只有一半。用补集检验：两个相同的概率是 $\\frac{4}{9}$，两个概率之和是 $1$。",
    ),
  },
  "act-exam-finding-a-probability-of-an-arrangement": {
    intro: t(
      "In a random line of $6$ people, each person is equally likely to be in any position, so the chance Ana is third is $\\frac{1}{6}$.\n\nCheck: $5!$ of the $6!$ orders put Ana third, and $\\frac{5!}{6!} = \\frac{1}{6}$.\n\nIn this lesson we find probabilities of arrangements by counting orders.",
      "$6$ 人随机排成一行，每人在每个位置的可能性相同，所以 Ana 排第三的概率是 $\\frac{1}{6}$。\n\n检验：$6!$ 种排法中有 $5!$ 种让 Ana 排第三，$\\frac{5!}{6!} = \\frac{1}{6}$。\n\n本课我们通过数排列求概率。",
    ),
    watch: t(
      "The particular position does not matter; each of the $6$ positions has the same chance $\\frac{1}{6}$.",
      "具体是哪个位置不影响结果；$6$ 个位置的概率都是 $\\frac{1}{6}$。",
    ),
    hardWatch: t(
      "Glue the two items into one block: $X$ right before $Y$ in $6$ items gives $5!$ orders out of $6!$, so the probability is $\\frac{1}{6}$; either order would be $\\frac{2}{6}$.",
      "把两件物品捆成一块：$6$ 件中 $X$ 紧挨在 $Y$ 左边有 $5!$ 种排法，占 $6!$ 种，概率是 $\\frac{1}{6}$；若不论顺序则是 $\\frac{2}{6}$。",
    ),
    tip: t(
      "In a random lineup, a given person is equally likely to occupy each spot, so the probability of one specific spot is $1$ over the number of people. With $8$ people, it is $\\frac{1}{8}$. No factorials are needed, and counting all arrangements gives the same result the long way.",
      "随机排队时，某个人占据每个位置的可能性相同，所以在某个特定位置的概率是 $1$ 除以人数。$8$ 个人时是 $\\frac{1}{8}$。不需要阶乘，数出所有排列也会得到同样的结果，只是绕了远路。",
    ),
    hardTip: t(
      "Glue the pair into one block, which leaves $n - 1$ things to arrange. If either order is allowed, double it, so $\\frac{2(n - 1)!}{n!} = \\frac{2}{n}$. If one must be immediately left of the other, there is one order, so the answer is $\\frac{1}{n}$. With $5$ items, those are $\\frac{2}{5}$ and $\\frac{1}{5}$. Read which is requested.",
      "把这一对粘成一块，就剩 $n - 1$ 个东西要排列。如果两种顺序都可以，就加倍，所以 $\\frac{2(n - 1)!}{n!} = \\frac{2}{n}$。如果一个必须紧挨在另一个左边，只有一种顺序，答案是 $\\frac{1}{n}$。$5$ 件物品时分别是 $\\frac{2}{5}$ 和 $\\frac{1}{5}$。要看清问的是哪一种。",
    ),
  },
  "act-exam-finding-a-probability-from-a-sample-space": {
    intro: t(
      "With equally likely outcomes, divide the favorable count by the total: a spinner numbered $1$ to $10$ lands above $7$ in $3$ ways, so the probability is $\\frac{3}{10}$.\n\nCheck: $8$, $9$ and $10$ are the only numbers above $7$.\n\nIn this lesson we count outcomes in a sample space, including pairs from two dice.",
      "结果等可能时，用有利结果数除以总数：编号 $1$ 到 $10$ 的转盘转到大于 $7$ 的数有 $3$ 种，概率是 $\\frac{3}{10}$。\n\n检验：大于 $7$ 的只有 $8$、$9$、$10$。\n\n本课我们在样本空间中数结果，包括两个骰子的点数对。",
    ),
    watch: t(
      '"Greater than $7$" leaves out $7$ itself; count $10 - 7 = 3$ numbers, not $4$.',
      "“大于 $7$”不包括 $7$ 本身；共 $10 - 7 = 3$ 个数，不是 $4$ 个。",
    ),
    hardWatch: t(
      "Two dice give ordered pairs: a $4$-sided and a $6$-sided die have $4 \\cdot 6 = 24$ outcomes, not $4 + 6 = 10$; list the pairs with the target sum.",
      "两个骰子的结果是有序数对：$4$ 面和 $6$ 面的骰子有 $4 \\cdot 6 = 24$ 个结果，不是 $4 + 6 = 10$ 个；列出和为目标值的点数对。",
    ),
    tip: t(
      "List the favorable outcomes and count them, watching whether the boundary counts. On a spinner from $1$ to $8$, greater than $5$ means $6$, $7$ and $8$, so the probability is $\\frac{3}{8}$. Including the $5$ itself gives one too many, as the word greater excludes it.",
      "列出有利结果并数一数，注意边界算不算。在 $1$ 到 $8$ 的转盘上，大于 $5$ 意味着 $6$、$7$、$8$，所以概率是 $\\frac{3}{8}$。把 $5$ 也算进去就多了一个，因为“大于”排除了它。",
    ),
    hardTip: t(
      "With two dice, the sample space has one die's faces times the other's outcomes, and each ordered pair is equally likely. List pairs reaching the target. Dice of $6$ and $8$ faces have $48$ pairs, and a sum of $13$ comes from $(5, 8)$ and $(6, 7)$, so the probability is $\\frac{1}{24}$. Treat each die's limit carefully.",
      "两个骰子的样本空间是一个骰子的面数乘另一个的结果数，每个有序对可能性相同。列出达到目标的数对。$6$ 面和 $8$ 面的骰子有 $48$ 对，和为 $13$ 来自 $(5, 8)$ 和 $(6, 7)$，所以概率是 $\\frac{1}{24}$。要留意每个骰子的上限。",
    ),
  },
  "act-exam-finding-a-geometric-probability": {
    intro: t(
      "For a random point, the probability is the favorable area over the whole area: a square of side $2$ inside a square of side $8$ gives $\\frac{4}{64} = \\frac{1}{16}$.\n\nCheck: the side ratio is $\\frac{1}{4}$, and $\\left(\\frac{1}{4}\\right)^{2} = \\frac{1}{16}$.\n\nIn this lesson we find probabilities from areas and from lengths.",
      "随机取点时，概率是有利面积除以总面积：边长 $8$ 的正方形内有边长 $2$ 的正方形，概率是 $\\frac{4}{64} = \\frac{1}{16}$。\n\n检验：边长之比是 $\\frac{1}{4}$，$\\left(\\frac{1}{4}\\right)^{2} = \\frac{1}{16}$。\n\n本课我们用面积和长度求概率。",
    ),
    watch: t(
      "Compare areas, not sides: $\\frac{2}{8}$ is the ratio of sides, not the probability.",
      "比较面积而不是边长：$\\frac{2}{8}$ 是边长之比，不是概率。",
    ),
    hardWatch: t(
      'On a segment use lengths, and "within $d$ of a point" covers $d$ on each side: within $2$ of the midpoint of a segment of length $20$ has probability $\\frac{4}{20} = \\frac{1}{5}$.',
      "在线段上用长度，“距某点不超过 $d$”包括两侧各 $d$：在长 $20$ 的线段上距中点不超过 $2$ 的概率是 $\\frac{4}{20} = \\frac{1}{5}$。",
    ),
    tip: t(
      "A random point in a region lands in a part with probability equal to the area of the part over the whole. Compare areas, so square the sides: a square of side $4$ inside one of side $10$ gives $\\frac{16}{100} = \\frac{4}{25}$. The ratio of sides, $\\frac{2}{5}$, is the trap.",
      "随机点落在某部分的概率，等于这部分的面积除以整体的面积。比较的是面积，所以要把边长平方：边长 $10$ 的正方形中有边长 $4$ 的正方形，概率是 $\\frac{16}{100} = \\frac{4}{25}$。边长之比 $\\frac{2}{5}$ 就是陷阱。",
    ),
    hardTip: t(
      "On a segment, the ratio uses lengths. Being within $d$ of the midpoint allows $d$ on each side, a stretch of $2d$. On a segment of $60$, with $d = 3$, the probability is $\\frac{6}{60} = \\frac{1}{10}$. Using $d$ alone misses half the favorable stretch, and the midpoint itself plays no other role.",
      "在线段上，比值用的是长度。距中点不超过 $d$，两侧各有 $d$，共长 $2d$。长 $60$ 的线段，$d = 3$，概率是 $\\frac{6}{60} = \\frac{1}{10}$。只用 $d$ 就漏了一半有利长度；中点本身没有其他作用。",
    ),
  },
  "act-exam-computing-an-expected-value": {
    intro: t(
      "Multiply each value by its probability and add: paying $\\$10$ with probability $20\\%$ and $\\$5$ otherwise gives $0.2(10) + 0.8(5) = 6$ dollars.\n\nCheck: $6$ lies between $5$ and $10$, nearer the more likely $5$.\n\nIn this lesson we compute expected values of variables with two or three values.",
      "每个值乘以它的概率再相加：以 $20\\%$ 的概率付 $10$ 美元、否则付 $5$ 美元，期望是 $0.2(10) + 0.8(5) = 6$ 美元。\n\n检验：$6$ 在 $5$ 与 $10$ 之间，更靠近可能性更大的 $5$。\n\n本课我们计算取两个或三个值的变量的期望值。",
    ),
    watch: t(
      '"Otherwise" has the remaining probability, $100\\% - 20\\% = 80\\%$; the values are not equally likely.',
      "“否则”的概率是剩下的 $100\\% - 20\\% = 80\\%$；各值不是等可能的。",
    ),
    hardWatch: t(
      "Use every value: with three values, check that the probabilities add to $100\\%$ and that the expected value lies between the least and greatest values.",
      "每个值都要用到：有三个值时，检查概率之和是 $100\\%$，并且期望值在最小值和最大值之间。",
    ),
    tip: t(
      "Expected value is the sum of each outcome times its probability. If a game pays $10$ dollars at $30\\%$ and $1$ dollar otherwise, the other chance is $70\\%$: $3 + 0.7 = 3.7$ dollars. The plain average of the two payouts ignores how likely each is, so it is wrong here.",
      "期望值是每个结果乘它的概率之和。游戏以 $30\\%$ 的概率付 $10$ 美元，否则付 $1$ 美元，另一个概率是 $70\\%$：$3 + 0.7 = 3.7$ 美元。两个赔付的简单平均忽略了各自的可能性，所以这里是错的。",
    ),
    hardTip: t(
      "With three outcomes, the method is the same, and the probabilities should total $100\\%$. For values $5$, $10$ and $20$ at $50\\%$, $30\\%$ and $20\\%$: $2.5 + 3 + 4 = 9.5$. Pairing a value with the wrong probability is the usual slip, so match them in the order given.",
      "有三个结果时方法相同，概率之和应为 $100\\%$。值 $5$、$10$、$20$，概率 $50\\%$、$30\\%$、$20\\%$：$2.5 + 3 + 4 = 9.5$。把值与错误的概率配对是常见疏漏，所以要按给定的顺序对应。",
    ),
  },
  "act-exam-problem-solving-with-expected-value": {
    intro: t(
      "One prize of $\\$50$ among $20$ tickets gives each ticket expected winnings of $\\frac{1}{20} \\cdot 50 = \\$2.50$.\n\nCheck: the $20$ tickets together win $\\$50$, and $\\frac{50}{20} = 2.5$.\n\nIn this lesson we use expected value to judge raffles and games, including their costs.",
      "$20$ 张票中有一个 $50$ 美元的奖，每张票的期望奖金是 $\\frac{1}{20} \\cdot 50 = 2.50$ 美元。\n\n检验：$20$ 张票合计赢 $50$ 美元，$\\frac{50}{20} = 2.5$。\n\n本课我们用期望值分析抽奖和游戏，包括它们的成本。",
    ),
    watch: t(
      "A ticket does not win the prize for sure; weight the prize by the chance of winning it.",
      "一张票不一定中奖；奖金要乘以中奖的概率。",
    ),
    hardWatch: t(
      "The cost is paid on every play, so subtract it after weighting the prize: $\\frac{1}{10} \\cdot 40 - 5 = -1$ dollar per play.",
      "每次玩都要付成本，所以先给奖金加权再减成本：$\\frac{1}{10} \\cdot 40 - 5 = -1$ 美元每次。",
    ),
    tip: t(
      "A ticket's expected winnings are the prize times the chance of winning. With one prize among $N$ tickets, that is the prize over $N$. A $20$-dollar prize among $50$ tickets gives $\\frac{2}{5}$ of a dollar. The cost is excluded here, because the question asks for winnings before it.",
      "一张票的期望奖金是奖金乘中奖概率。$N$ 张票中有一个奖时，就是奖金除以 $N$。$50$ 张票中 $20$ 美元的奖，期望是 $\\frac{2}{5}$ 美元。这里不算成本，因为题目问的是扣除成本前的奖金。",
    ),
    hardTip: t(
      "Net gain is expected payout minus cost, since the cost is paid on every play, win or lose. A game costing $5$ dollars and paying $20$ dollars with probability $\\frac{1}{10}$ has a net gain of $2 - 5 = -3$ dollars. Keep the negative sign. Subtracting the cost only from the prize understates the loss.",
      "净收益是期望赔付减成本，因为无论输赢，每次都要付成本。花 $5$ 美元玩、以 $\\frac{1}{10}$ 的概率付 $20$ 美元的游戏，净收益是 $2 - 5 = -3$ 美元。要保留负号。只从奖金中减成本，就低估了损失。",
    ),
  },
  "act-exam-counting-independent-choices": {
    intro: t(
      "When each choice can go with every other, multiply: $3$ shirts, $4$ pants and $2$ hats make $3 \\cdot 4 \\cdot 2 = 24$ outfits.\n\nCheck: one shirt goes with $4 \\cdot 2 = 8$ outfits, and $3 \\cdot 8 = 24$.\n\nIn this lesson we count choices with the product rule.",
      "每个选择都能与其他选择搭配时相乘：$3$ 件衬衫、$4$ 条裤子、$2$ 顶帽子共 $3 \\cdot 4 \\cdot 2 = 24$ 种搭配。\n\n检验：一件衬衫有 $4 \\cdot 2 = 8$ 种搭配，$3 \\cdot 8 = 24$。\n\n本课我们用乘法原理计数。",
    ),
    watch: t(
      "One of each multiplies; adding $3 + 4 + 2 = 9$ counts picking a single item.",
      "各选一种要相乘；$3 + 4 + 2 = 9$ 是只选一件的数目。",
    ),
    hardWatch: t(
      "Remove unavailable options before multiplying: with $1$ of $3$ shirts out, there are $2 \\cdot 4 \\cdot 2 = 16$ outfits.",
      "先去掉不能选的再相乘：$3$ 件衬衫中 $1$ 件不能穿时，共 $2 \\cdot 4 \\cdot 2 = 16$ 种搭配。",
    ),
    tip: t(
      "When a choice from each category is made independently, multiply the numbers of options. With $3$ hats, $5$ shirts and $2$ belts, there are $30$ outfits. Adding them gives $10$, which counts single items and not full combinations. A tree diagram confirms that each branch splits again.",
      "每一类各选一项且相互独立时，把选项数相乘。$3$ 顶帽子、$5$ 件衬衫、$2$ 条腰带，有 $30$ 种搭配。相加得 $10$，数的是单件而不是完整搭配。树状图可以确认每个分支都会再分。",
    ),
    hardTip: t(
      "If some options are unavailable, reduce that category first, then multiply. With $7$ shirts, $5$ pants and $2$ hats, and with $3$ shirts out, there are $4 \\cdot 5 \\cdot 2 = 40$ outfits. Subtracting $3$ from the full product is the trap, as each missing shirt removes many outfits.",
      "如果有些选项没有了，先减少这一类，再相乘。$7$ 件衬衫、$5$ 条裤子、$2$ 顶帽子，缺 $3$ 件衬衫，有 $4 \\cdot 5 \\cdot 2 = 40$ 种搭配。从全部的积中减 $3$ 就是陷阱，因为每缺一件衬衫都会少很多种搭配。",
    ),
  },
  "act-exam-counting-character-codes": {
    intro: t(
      "Each place multiplies by its number of options: $2$ letters from $5$ and then $1$ digit from $10$, repeats allowed, make $5 \\cdot 5 \\cdot 10 = 250$ codes.\n\nCheck: $5^{2} = 25$ letter parts, each followed by $10$ digits.\n\nIn this lesson we count codes with and without repeated characters.",
      "每一位都乘以它的选择数：从 $5$ 个字母中选 $2$ 个、再从 $10$ 个数字中选 $1$ 个，可以重复，共 $5 \\cdot 5 \\cdot 10 = 250$ 种编码。\n\n检验：字母部分有 $5^{2} = 25$ 种，每种后面接 $10$ 个数字。\n\n本课我们数可以重复和不能重复的编码。",
    ),
    watch: t(
      "Two places of $5$ options are $5^{2} = 25$, not $5 \\cdot 2 = 10$.",
      "两位各 $5$ 种选择是 $5^{2} = 25$，不是 $5 \\cdot 2 = 10$。",
    ),
    hardWatch: t(
      "If two digits must differ, the second has one option fewer: $10 \\cdot 9 = 90$, not $10^{2} = 100$.",
      "若两个数字必须不同，第二个少一种选择：$10 \\cdot 9 = 90$，不是 $10^{2} = 100$。",
    ),
    tip: t(
      "Each position is a separate choice, so multiply one factor per character. With repetition allowed, the count of options stays fixed, giving powers. With $3$ letters from $5$ and $2$ digits from $10$: $5^3 \\cdot 10^2 = 12{,}500$. Multiplying the number of positions by the options, as in $3 \\cdot 5$, is wrong.",
      "每个位置都是单独的选择，所以每个字符乘一个因子。允许重复时，选项数不变，就得到幂。从 $5$ 个字母选 $3$ 个、从 $10$ 个数字选 $2$ 个：$5^3 \\cdot 10^2 = 12{,}500$。用位置数乘选项数，比如 $3 \\cdot 5$，就错了。",
    ),
    hardTip: t(
      "When characters of a type must differ, the options fall by $1$ with each pick, while repeating types still use powers. With $2$ repeatable letters from $5$ and $2$ different digits from $10$: $5^2 \\cdot 10 \\cdot 9 = 2{,}250$. Using $10^2$ allows a repeated digit, which is what the condition forbids.",
      "同一类字符必须不同时，每选一个选项就减 $1$，而可重复的类别仍用幂。从 $5$ 个字母选 $2$ 个可重复，从 $10$ 个数字选 $2$ 个不同：$5^2 \\cdot 10 \\cdot 9 = 2{,}250$。用 $10^2$ 就允许数字重复，而这正是条件所禁止的。",
    ),
  },
  "act-exam-counting-permutations": {
    intro: t(
      "When order matters and nothing repeats, multiply down: the top $3$ places among $6$ runners can go $6 \\cdot 5 \\cdot 4 = 120$ ways.\n\nCheck: $\\binom{6}{3} = 20$ groups, each in $3! = 6$ orders: $20 \\cdot 6 = 120$.\n\nIn this lesson we count ordered arrangements.",
      "顺序有关且不重复时，依次递减相乘：$6$ 名选手争前 $3$ 名有 $6 \\cdot 5 \\cdot 4 = 120$ 种结果。\n\n检验：$\\binom{6}{3} = 20$ 组，每组有 $3! = 6$ 种顺序：$20 \\cdot 6 = 120$。\n\n本课我们数有顺序的排列。",
    ),
    watch: t(
      "One runner cannot take two places, so the options drop by one each time: $6 \\cdot 5 \\cdot 4$, not $6^{3}$.",
      "一名选手不能占两个名次，所以选择数每次减一：$6 \\cdot 5 \\cdot 4$，不是 $6^{3}$。",
    ),
    hardWatch: t(
      "With a block rule, arrange each block and multiply: $4$ books first and then $2$ maps give $4! \\cdot 2! = 48$ orders, not $4! + 2!$.",
      "有分段要求时，分别排列每段再相乘：先 $4$ 本书后 $2$ 张地图有 $4! \\cdot 2! = 48$ 种排法，不是 $4! + 2!$。",
    ),
    tip: t(
      "Filling ordered places, each one uses a person who cannot appear again, so the options fall by $1$. For the top $3$ of $8$ runners: $8 \\cdot 7 \\cdot 6 = 336$. Dividing by a factorial treats order as irrelevant, which is the wrong model, since first and second differ.",
      "填充有顺序的名次时，每个名次用掉一个人，这个人不能再出现，所以选项减 $1$。$8$ 名选手的前 $3$ 名：$8 \\cdot 7 \\cdot 6 = 336$。除以阶乘就是认为顺序无关，模型错了，因为第一名和第二名不同。",
    ),
    hardTip: t(
      "If each kind must stay together in a fixed section, arrange each section on its own, then multiply. With $3$ mugs before $5$ bowls: $3! \\cdot 5! = 720$. Using $8!$ ignores the restriction, and adding the factorials misses that each mug order goes with each bowl order. The sections cannot swap here.",
      "如果每一类必须集中在固定的区段，就分别排列每个区段，再相乘。$3$ 个杯子在 $5$ 个碗之前：$3! \\cdot 5! = 720$。用 $8!$ 就忽略了限制；把阶乘相加，则没考虑到每种杯子的顺序都能配每种碗的顺序。这里两个区段不能对调。",
    ),
  },
  "act-exam-counting-combinations": {
    intro: t(
      "When order does not matter, divide out the orders: groups of $2$ from $8$ people number $\\frac{8 \\cdot 7}{2} = 28$.\n\nCheck: each of $8$ people pairs with $7$ others, and each pair is counted twice.\n\nIn this lesson we count unordered groups, also groups made of two parts.",
      "顺序无关时，要除去顺序：从 $8$ 人中选 $2$ 人有 $\\frac{8 \\cdot 7}{2} = 28$ 组。\n\n检验：$8$ 人每人与其他 $7$ 人配对，每对被算了两次。\n\n本课我们数不计顺序的组合，包括由两部分组成的组合。",
    ),
    watch: t(
      "A group of $2$ is the same in either order; $8 \\cdot 7 = 56$ counts each group twice.",
      "$2$ 人一组，顺序不同仍是同一组；$8 \\cdot 7 = 56$ 把每组算了两次。",
    ),
    hardWatch: t(
      "For a team from two groups, choose from each and multiply: $\\binom{5}{2}\\binom{4}{2} = 10 \\cdot 6 = 60$, not $\\binom{9}{4}$.",
      "从两组中选人组队，每组分别选再相乘：$\\binom{5}{2}\\binom{4}{2} = 10 \\cdot 6 = 60$，不是 $\\binom{9}{4}$。",
    ),
    tip: t(
      "When order does not matter, count ordered selections and divide by the repeats. For pairs, each is counted twice, so $\\binom{n}{2} = \\frac{n(n - 1)}{2}$. From $12$ people, that is $66$ pairs. Forgetting to divide gives $132$, which counts each pair in both orders.",
      "顺序无关时，数出有序选择，再除以重复次数。对于两人组，每组被数了两次，所以 $\\binom{n}{2} = \\frac{n(n - 1)}{2}$。$12$ 个人有 $66$ 组。忘了除，得到 $132$，这是把每组按两种顺序都数了一遍。",
    ),
    hardTip: t(
      "When a selection draws from two separate groups, compute each combination and multiply, since any choice from one pairs with any from the other. Two of $6$ and two of $5$: $15 \\cdot 10 = 150$. Adding them, or using $\\binom{11}{4}$, ignores the required split between the groups.",
      "从两个独立的组中选取时，分别算组合数再相乘，因为一组的任何选法都能配另一组的任何选法。$6$ 选 $2$ 和 $5$ 选 $2$：$15 \\cdot 10 = 150$。相加，或者用 $\\binom{11}{4}$，都忽略了两组之间规定的分配。",
    ),
  },
  "act-exam-counting-overlapping-sets": {
    intro: t(
      "A Venn diagram splits each set into an only part and a shared part: if $A$ has $15$ elements and $6$ are shared, then $15 - 6 = 9$ are in $A$ only.\n\nCheck: $9 + 6 = 15$.\n\nIn this lesson we find the parts of overlapping sets.",
      "韦恩图把每个集合分成独有部分和公共部分：$A$ 有 $15$ 个元素，公共元素 $6$ 个，则只在 $A$ 中的有 $15 - 6 = 9$ 个。\n\n检验：$9 + 6 = 15$。\n\n本课我们求重叠集合的各个部分。",
    ),
    watch: t('"$A$ only" leaves out the shared elements; $15$ is all of $A$.', "“只在 $A$ 中”不包括公共元素；$15$ 是 $A$ 的全部。"),
    hardWatch: t(
      "Remove those in neither first, then use $|A| + |B| - \\text{both} = |A \\cup B|$: of $40$, with $8$ in neither, $20 + 18 - x = 32$ gives $x = 6$.",
      "先去掉都不在的，再用 $|A| + |B| - \\text{公共} = |A \\cup B|$：$40$ 人中 $8$ 人都不在，$20 + 18 - x = 32$ 得 $x = 6$。",
    ),
    tip: t(
      "Elements in only one set are those remaining after shared ones are removed: $|A| - |A \\cap B|$. If $A$ has $20$ and $7$ are shared, then $13$ are in $A$ only. The size of $B$ is not needed, and it is a distractor. Adding the sets finds the union instead.",
      "只属于一个集合的元素，是去掉共有元素后剩下的：$|A| - |A \\cap B|$。$A$ 有 $20$ 个，共有 $7$ 个，则只属于 $A$ 的有 $13$ 个。不需要 $B$ 的大小，它只是干扰。把集合相加求的是并集。",
    ),
    hardTip: t(
      "If the overlap is the unknown, subtract those in neither from the total to get the union, then use: both equals first plus second minus union. Of $40$ with $25$, $20$ and $10$ in neither: the union is $30$, so both is $15$. Omitting the neither group gives an overlap that is too small.",
      "重叠未知时，从总数中减去两者都不属于的人，得到并集，再用：两者都有等于第一组加第二组减并集。$40$ 人，$25$、$20$，都不属于 $10$：并集是 $30$，所以两者都有的是 $15$。漏掉都不属于的这一组，重叠就太小了。",
    ),
  },
  "act-exam-identifying-possible-set-sizes": {
    intro: t(
      "The overlap of two sets cannot exceed the smaller set: with $|A| = 6$ and $|B| = 10$, at most $6$ elements are in both, when $A$ lies inside $B$.\n\nCheck: every shared element belongs to $A$, which has only $6$.\n\nIn this lesson we find the greatest and least possible sizes of overlaps and unions.",
      "两个集合的交集不会超过较小的集合：$|A| = 6$，$|B| = 10$ 时，至多 $6$ 个元素在两者中，即 $A$ 包含在 $B$ 中时。\n\n检验：每个公共元素都属于 $A$，而 $A$ 只有 $6$ 个元素。\n\n本课我们求交集和并集可能的最大值和最小值。",
    ),
    watch: t(
      "A bound is the answer only if some case reaches it; $A$ inside $B$ reaches the greatest overlap.",
      "上界只有能取到时才是答案；$A$ 包含在 $B$ 中时取到最大交集。",
    ),
    hardWatch: t(
      "The union contains the larger set, so it has at least $|B| = 10$ elements, reached when $A$ lies inside $B$; at most it has $6 + 10 = 16$.",
      "并集包含较大的集合，所以至少有 $|B| = 10$ 个元素，在 $A$ 包含在 $B$ 中时取到；至多有 $6 + 10 = 16$ 个。",
    ),
    tip: t(
      "A shared element must belong to each set, so the overlap cannot exceed the smaller set. The most it can hold is when the smaller set lies entirely inside the larger. For sizes $12$ and $20$, the greatest overlap is $12$. Choosing the larger size or the sum breaks that limit.",
      "共有元素必须同时属于两个集合，所以重叠不能超过较小的集合。当较小的集合完全包含在较大的集合内时，重叠最多。大小 $12$ 和 $20$ 时，最大重叠是 $12$。选较大的值或和，都超过了这个限度。",
    ),
    hardTip: t(
      "The union must hold every element of the larger set, so its least size is the larger size, reached when the smaller set lies inside it. For $12$ and $20$: at least $20$. The sum, $32$, is the greatest possible, for disjoint sets. Check whether the question asks for least or greatest.",
      "并集必须包含较大集合的每个元素，所以它的最小值就是较大集合的大小，在较小集合包含于其中时达到。$12$ 和 $20$：至少 $20$。和 $32$ 是最大可能值，此时两集合不相交。要看清问的是最小还是最大。",
    ),
  },
  "act-exam-estimating-a-population-mean": {
    intro: t(
      "A random sample's mean estimates the population mean: a sample mean of $2.5$ pets per household in a town of $1000$ households suggests about $2.5 \\times 1000 = 2500$ pets.\n\nCheck: $\\frac{2500}{1000} = 2.5$.\n\nIn this lesson we scale sample means to totals and read margins of error.",
      "随机样本的平均数可以估计总体平均数：样本平均每户 $2.5$ 只宠物，$1000$ 户的城镇约有 $2.5 \\times 1000 = 2500$ 只。\n\n检验：$\\frac{2500}{1000} = 2.5$。\n\n本课我们用样本平均数估计总量，并理解误差范围。",
    ),
    watch: t("Multiply by the number of households in the town, not in the sample.", "要乘以全镇的户数，不是样本的户数。"),
    hardWatch: t(
      "A margin of error applies on both sides: a mean of $50$ with margin $3$ gives the interval from $47$ to $53$.",
      "误差范围在两侧都适用：平均数 $50$、误差范围 $3$，区间是 $47$ 到 $53$。",
    ),
    tip: t(
      "A random sample's mean estimates the mean of the whole population, so multiply it by the population's size for a total. With a mean of $2.5$ across $1{,}000$ homes, the estimate is $2{,}500$. The sample's size only affects how reliable this is, so using it in the calculation is the trap.",
      "随机样本的平均数估计了总体的平均数，所以乘总体的大小得到总量。$1{,}000$ 户平均 $2.5$，估计值是 $2{,}500$。样本大小只影响可靠程度，所以把它代入计算就是陷阱。",
    ),
    hardTip: t(
      "A margin of error describes a plausible range around the estimate: subtract and add it to the sample's mean. A mean of $50$ with a margin of $3$ gives $47$ to $53$. Going in just one direction, or doubling the margin on each side, is wrong. The true mean is not guaranteed to fall inside.",
      "误差范围描述估计值周围的合理区间：用样本平均数分别减去和加上它。平均数 $50$、误差范围 $3$，得 $47$ 到 $53$。只朝一个方向，或者每侧都加倍，都是错的。真实平均数不一定保证落在区间内。",
    ),
  },
  "act-exam-applying-the-empirical-rule": {
    intro: t(
      "For a normal distribution, about $68\\%$ of values lie within one standard deviation of the mean, $95\\%$ within two and $99.7\\%$ within three. With mean $50$ and standard deviation $5$, about $68\\%$ lie between $45$ and $55$.\n\nCheck: $45 = 50 - 5$ and $55 = 50 + 5$.\n\nIn this lesson we use the empirical rule for percents and counts.",
      "正态分布中，约 $68\\%$ 的值在平均数一个标准差以内，$95\\%$ 在两个以内，$99.7\\%$ 在三个以内。平均数 $50$、标准差 $5$ 时，约 $68\\%$ 在 $45$ 与 $55$ 之间。\n\n检验：$45 = 50 - 5$，$55 = 50 + 5$。\n\n本课我们用经验法则求百分比和人数。",
    ),
    watch: t(
      "First count how many standard deviations the interval reaches on each side, then pick $68\\%$, $95\\%$ or $99.7\\%$.",
      "先看区间每侧到几个标准差，再选 $68\\%$、$95\\%$ 或 $99.7\\%$。",
    ),
    hardWatch: t(
      "A tail above the mean is half of what lies outside: above two standard deviations is $\\frac{100\\% - 95\\%}{2} = 2.5\\%$, not $5\\%$.",
      "平均数上方的尾部是区间外部分的一半：高于两个标准差的是 $\\frac{100\\% - 95\\%}{2} = 2.5\\%$，不是 $5\\%$。",
    ),
    tip: t(
      "In a normal distribution, about $68\\%$ of values lie within one standard deviation of the mean, $95\\%$ within two and $99.7\\%$ within three. First find how many deviations the bounds are from the mean. With mean $100$ and deviation $10$, the range from $80$ to $120$ holds $95\\%$.",
      "在正态分布中，约 $68\\%$ 的值在平均数的一个标准差之内，$95\\%$ 在两个之内，$99.7\\%$ 在三个之内。先求出边界离平均数有几个标准差。平均数 $100$、标准差 $10$ 时，$80$ 到 $120$ 之间占 $95\\%$。",
    ),
    hardTip: t(
      "A tail is half of what lies outside the band, because the curve is symmetric. Beyond two deviations on both sides lies $5\\%$, so $2.5\\%$ lies above. With $2{,}000$ students and a cutoff two deviations up, about $50$ students are above. Using $5\\%$ counts both tails, and that doubles the answer.",
      "尾部是带外部分的一半，因为曲线是对称的。两侧超出两个标准差的部分共占 $5\\%$，所以上方占 $2.5\\%$。$2{,}000$ 名学生，临界值高出两个标准差，约有 $50$ 人在其上。用 $5\\%$ 就算了两侧尾部，答案翻倍。",
    ),
  },
};
