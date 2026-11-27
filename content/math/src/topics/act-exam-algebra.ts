import { t } from "@ga/content";
import { Q } from "@ga/subject-math";

import type { ExamSpec } from "../exam.ts";
import { cx, sg, spec, step, tx, words, worked } from "../exam.ts";
import { ask, askExact, askText, opt } from "./act-exam-kit.ts";

// ACT Math Prep, Algebra: the expressions, equations, inequalities and models that have no SAT Math Prep counterpart.

const names = [
  ["A gym", "健身房"],
  ["A phone plan", "手机套餐"],
  ["A rental shop", "租赁店"],
  ["A streaming service", "流媒体服务"],
] as const;

/** tail writes a constant term after a leading term, or nothing for 0. */
const tail = (n: number): string => (n === 0 ? "" : ` ${sg(n)}`);

/** actExamAlgebra are the exam-style questions of the ACT Algebra unit that have no SAT counterpart. */
export const actExamAlgebra: ExamSpec[] = [
  spec("Expanding Powers of Binomials", "展开二项式的幂", ["squaring-binomials"], (rng, hard) => {
    const [a, b, n] = [rng.int(2, 9), rng.nonZero(-9, 9), rng.int(2, 6)];
    const v = rng.pick(["x", "y", "t", "n"]);
    if (!hard)
      return ask(
        rng,
        `Which expression is equivalent to $(${v} ${sg(b)})^2$?`,
        `哪个式子等于 $(${v} ${sg(b)})^2$？`,
        `${v}^2 ${sg(2 * b)}${v} + ${b * b}`,
        [
          `${v}^2 + ${b * b}`,
          `${v}^2 ${tx(b, v)} + ${b * b}`,
          `${v}^2 ${sg(-2 * b)}${v} + ${b * b}`,
          `${v}^2 ${sg(2 * b)}${v} + ${2 * Math.abs(b)}`,
          `${v}^2 ${sg(2 * b)}${v} - ${b * b}`,
        ],
        worked(
          [
            step(
              "Recall the pattern",
              "回顾公式",
              `$(p + q)^2 = p^2 + 2pq + q^2$, here with $p = ${v}$ and $q = ${b}$.`,
              `$(p + q)^2 = p^2 + 2pq + q^2$，这里 $p = ${v}$，$q = ${b}$。`,
            ),
            step(
              "Find each term",
              "求出每一项",
              `$${v}^2$, then $2(${b})${v} = ${cx(2 * b, v)}$, then $(${b})^2 = ${b * b}$.`,
              `$${v}^2$，然后 $2(${b})${v} = ${cx(2 * b, v)}$，再 $(${b})^2 = ${b * b}$。`,
            ),
          ],
          t(
            `At $${v} = 1$: $(1 ${sg(b)})^2 = ${(1 + b) ** 2}$ and $1 ${sg(2 * b)} + ${b * b} = ${(1 + b) ** 2}$.`,
            `取 $${v} = 1$：$(1 ${sg(b)})^2 = ${(1 + b) ** 2}$，$1 ${sg(2 * b)} + ${b * b} = ${(1 + b) ** 2}$。`,
          ),
          [
            t(
              `This leaves out the middle term $${cx(2 * b, v)}$; a square of a sum is not the sum of the squares.`,
              `这里漏掉了中间项 $${cx(2 * b, v)}$；和的平方不等于平方的和。`,
            ),
            t(
              `The middle term is twice the product, $2(${b})${v}$, not the product once.`,
              `中间项是乘积的两倍 $2(${b})${v}$，不是乘积本身。`,
            ),
            t(`This has the wrong sign on the middle term; it takes the sign of $${b}$.`, `这里中间项的符号错了；它与 $${b}$ 同号。`),
            t(`The last term squares $${b}$; it does not double it.`, `末项是 $${b}$ 的平方，不是它的两倍。`),
            t(`The last term is a square, so it is positive.`, `末项是平方，所以是正的。`),
          ],
        ),
      );
    const m = b * n;
    return ask(
      rng,
      `Which expression is equivalent to $(${a}x ${sg(b * n)}y)^2$?`,
      `哪个式子等于 $(${a}x ${sg(b * n)}y)^2$？`,
      `${a * a}x^2 ${sg(2 * a * b * n)}xy + ${b * b * n * n}y^2`,
      [
        `${a * a}x^2 + ${b * b * n * n}y^2`,
        `${a * a}x^2 ${sg(a * b * n)}xy + ${b * b * n * n}y^2`,
        `${a}x^2 ${sg(2 * a * b * n)}xy + ${Math.abs(b * n)}y^2`,
        `${a * a}x^2 ${sg(-2 * a * b * n)}xy + ${b * b * n * n}y^2`,
      ],
      worked(
        [
          step("Square the first term", "第一项平方", `$(${a}x)^2 = ${a * a}x^2$.`, `$(${a}x)^2 = ${a * a}x^2$。`),
          step(
            "Double the product",
            "乘积的两倍",
            `$2(${a}x)(${m}y) = ${cx(2 * a * m, "xy")}$.`,
            `$2(${a}x)(${m}y) = ${cx(2 * a * m, "xy")}$。`,
          ),
          step("Square the last term", "最后一项平方", `$(${m}y)^2 = ${m * m}y^2$.`, `$(${m}y)^2 = ${m * m}y^2$。`),
        ],
        t(
          `At $x = y = 1$: $(${a} ${sg(m)})^2 = ${(a + m) ** 2}$ and $${a * a} ${sg(2 * a * m)} + ${m * m} = ${(a + m) ** 2}$.`,
          `取 $x = y = 1$：$(${a} ${sg(m)})^2 = ${(a + m) ** 2}$，$${a * a} ${sg(2 * a * m)} + ${m * m} = ${(a + m) ** 2}$。`,
        ),
        [
          t(`This leaves out the middle term $${cx(2 * a * m, "xy")}$.`, `这里漏掉了中间项 $${cx(2 * a * m, "xy")}$。`),
          t(`The middle term is twice the product of the two terms, not the product once.`, `中间项是两项之积的两倍，不是乘积本身。`),
          t(
            `This squares the variables but not the coefficients $${a}$ and $${m}$.`,
            `这里只把字母平方了，没有把系数 $${a}$ 和 $${m}$ 平方。`,
          ),
          t(`The middle term takes the sign of $${m}$; this one is reversed.`, `中间项与 $${m}$ 同号；这里符号反了。`),
        ],
      ),
    );
  }),
  spec("Rewriting Expressions Using Relations", "用关系式改写式子", ["evaluating-expressions-using-given-relations"], (rng, hard) => {
    const [k, a, b, c] = [rng.int(2, 9), rng.int(2, 9), rng.int(2, 12), rng.int(1, 12)];
    if (!hard) {
      const e = a * b - c;
      return ask(
        rng,
        `If $y = x + ${b}$, which expression is equivalent to $${a}y - ${c}$?`,
        `若 $y = x + ${b}$，哪个式子等于 $${a}y - ${c}$？`,
        `${a}x${tail(e)}`,
        [`${a}x${tail(b - c)}`, `x${tail(e)}`, `${a}x ${sg(a * b + c)}`, `${a + 1}x${tail(e)}`],
        worked(
          [
            step(
              "Substitute",
              "代入",
              `Replace $y$ with $x + ${b}$: $${a}(x + ${b}) - ${c}$.`,
              `把 $y$ 换成 $x + ${b}$：$${a}(x + ${b}) - ${c}$。`,
            ),
            step(
              "Distribute and combine",
              "展开并合并",
              `$${a}x + ${a * b} - ${c} = ${a}x${tail(e)}$.`,
              `$${a}x + ${a * b} - ${c} = ${a}x${tail(e)}$。`,
            ),
          ],
          t(
            `At $x = 0$, $y = ${b}$ and $${a}(${b}) - ${c} = ${e}$, the value of $${a}x${tail(e)}$ at $x = 0$.`,
            `$x = 0$ 时 $y = ${b}$，$${a}(${b}) - ${c} = ${e}$，正是 $${a}x${tail(e)}$ 在 $x = 0$ 时的值。`,
          ),
          [
            t(`This does not multiply $${b}$ by $${a}$ when distributing.`, `这里分配时没有把 $${b}$ 乘以 $${a}$。`),
            t(`This drops the coefficient $${a}$ on $x$.`, `这里丢掉了 $x$ 的系数 $${a}$。`),
            t(`This adds $${c}$ instead of subtracting it.`, `这里加上了 $${c}$，而应减去。`),
            t(`This counts $x$ one extra time; distributing gives $${a}x$.`, `这里多算了一个 $x$；分配后是 $${a}x$。`),
          ],
        ),
      );
    }
    const m = c + 1;
    return ask(
      rng,
      `If $a = ${k}b$ and $b = ${c + 1}c$, which expression is equivalent to $a + b$ in terms of $c$?`,
      `若 $a = ${k}b$，$b = ${c + 1}c$，用 $c$ 表示 $a + b$，哪个式子正确？`,
      `${(k + 1) * (c + 1)}c`,
      [`${k * (c + 1)}c`, `${k + c + 1}c`, `${(k + 1) * (c + 1) + 1}c`, `${k * (c + 1) * (c + 1)}c`],
      worked(
        [
          step("Write a in terms of c", "用 c 表示 a", `$a = ${k}(${m}c) = ${k * m}c$.`, `$a = ${k}(${m}c) = ${k * m}c$。`),
          step("Add b", "加上 b", `$${k * m}c + ${m}c = ${(k + 1) * m}c$.`, `$${k * m}c + ${m}c = ${(k + 1) * m}c$。`),
        ],
        t(
          `At $c = 1$: $b = ${m}$, $a = ${k * m}$ and $a + b = ${(k + 1) * m}$.`,
          `取 $c = 1$：$b = ${m}$，$a = ${k * m}$，$a + b = ${(k + 1) * m}$。`,
        ),
        [
          t(`This is $a$ alone; $b$ still has to be added.`, `这只是 $a$；还要加上 $b$。`),
          t(`This adds $${k}$ and $${m}$ instead of multiplying them.`, `这里把 $${k}$ 和 $${m}$ 相加了，而应相乘。`),
          t(`This adds one $c$ too many.`, `这里多加了一个 $c$。`),
          t(`This multiplies by $${m}$ twice.`, `这里乘了两次 $${m}$。`),
        ],
      ),
    );
  }),
  spec("Working Backward to Find an Unknown", "倒推求未知数", ["two-step-equations"], (rng, hard) => {
    const [x, a, b, c] = [rng.int(2, 30), rng.int(2, 6), rng.int(2, 20), rng.int(2, 5)];
    if (!hard)
      return ask(
        rng,
        `A number is multiplied by $${a}$, and then $${b}$ is added. The result is $${a * x + b}$. What is the number?`,
        `一个数乘 $${a}$，再加 $${b}$，结果是 $${a * x + b}$。这个数是多少？`,
        x,
        [a * x, Q.of(a * x + b, a), x + b, x + a],
        worked(
          [
            step("Undo the addition", "撤销加法", `$${a * x + b} - ${b} = ${a * x}$.`, `$${a * x + b} - ${b} = ${a * x}$。`),
            step("Undo the multiplication", "撤销乘法", `$${a * x} \\div ${a} = ${x}$.`, `$${a * x} \\div ${a} = ${x}$。`),
          ],
          t(`$${x} \\times ${a} + ${b} = ${a * x + b}$, the given result.`, `$${x} \\times ${a} + ${b} = ${a * x + b}$，正是所给结果。`),
          [
            t(`This undoes the addition but not the multiplication.`, `这里撤销了加法，但没有撤销乘法。`),
            t(`This divides before subtracting $${b}$; undo the last step first.`, `这里先除后减；应先撤销最后一步。`),
            t(`This is $${b}$ more than the number.`, `这比这个数大 $${b}$。`),
            t(`This is $${a}$ more than the number.`, `这比这个数大 $${a}$。`),
          ],
        ),
      );
    const r = a * (x + b) - c;
    return ask(
      rng,
      `A number is increased by $${b}$, the sum is multiplied by $${a}$, and $${c}$ is subtracted. The result is $${a * (x + b) - c}$. What is the number?`,
      `一个数加 $${b}$，和乘 $${a}$，再减 $${c}$，结果是 $${a * (x + b) - c}$。这个数是多少？`,
      x,
      [x + b, x + b + c, x + c, Q.of(a * (x + b) - c, a)],
      worked(
        [
          step("Undo the subtraction", "撤销减法", `$${r} + ${c} = ${r + c}$.`, `$${r} + ${c} = ${r + c}$。`),
          step("Undo the multiplication", "撤销乘法", `$${r + c} \\div ${a} = ${x + b}$.`, `$${r + c} \\div ${a} = ${x + b}$。`),
          step("Undo the addition", "撤销加法", `$${x + b} - ${b} = ${x}$.`, `$${x + b} - ${b} = ${x}$。`),
        ],
        t(`$(${x} + ${b}) \\times ${a} - ${c} = ${r}$, the given result.`, `$(${x} + ${b}) \\times ${a} - ${c} = ${r}$，正是所给结果。`),
        [
          t(`This stops before subtracting $${b}$, the first step done.`, `这里还没有减去 $${b}$，即最先做的那一步。`),
          t(
            `This is $${b + c}$ more than the number; the steps are not all undone in reverse order.`,
            `这比这个数大 $${b + c}$；没有按相反顺序撤销所有步骤。`,
          ),
          t(`This is $${c}$ more than the number.`, `这比这个数大 $${c}$。`),
          t(`This only divides by $${a}$; the other two steps are not undone.`, `这里只除以了 $${a}$；另外两步没有撤销。`),
        ],
      ),
    );
  }),
  spec("Evaluating Expressions After Solving", "解方程后求值", ["equations-with-variables-on-both-sides"], (rng, hard) => {
    const [x, a, b, c, d] = [rng.int(1, 12), rng.int(2, 9), rng.int(1, 15), rng.int(2, 9), rng.int(1, 20)];
    if (!hard)
      return ask(
        rng,
        `If $${a}x + ${b} = ${a * x + b}$, what is the value of $${c}x + ${d}$?`,
        `若 $${a}x + ${b} = ${a * x + b}$，$${c}x + ${d}$ 的值是多少？`,
        c * x + d,
        [x, c * x, c * (x + d), a * x + d],
        worked(
          [
            step(
              "Solve for x",
              "解出 x",
              `$${a}x = ${a * x + b} - ${b} = ${a * x}$, so $x = ${x}$.`,
              `$${a}x = ${a * x + b} - ${b} = ${a * x}$，所以 $x = ${x}$。`,
            ),
            step("Evaluate", "求值", `$${c}(${x}) + ${d} = ${c * x + d}$.`, `$${c}(${x}) + ${d} = ${c * x + d}$。`),
          ],
          t(
            `$${a}(${x}) + ${b} = ${a * x + b}$, so $x = ${x}$ fits the equation.`,
            `$${a}(${x}) + ${b} = ${a * x + b}$，所以 $x = ${x}$ 满足方程。`,
          ),
          [
            t(`This is $x$; the question asks for $${c}x + ${d}$.`, `这是 $x$；题目问的是 $${c}x + ${d}$。`),
            t(`This leaves out the $${d}$.`, `这里漏掉了 $${d}$。`),
            t(`This multiplies $${d}$ by $${c}$ too.`, `这里把 $${d}$ 也乘了 $${c}$。`),
            t(`This uses the coefficient $${a}$ from the equation instead of $${c}$.`, `这里用了方程中的系数 $${a}$，而不是 $${c}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `If $${a * c}x + ${c * b} = ${c * (a * x + b)}$, what is the value of $${a}x + ${b}$?`,
      `若 $${a * c}x + ${c * b} = ${c * (a * x + b)}$，$${a}x + ${b}$ 的值是多少？`,
      a * x + b,
      [x, c * (a * x + b), a * x, a * x + b + c],
      worked(
        [
          step(
            "Spot the multiple",
            "看出倍数",
            `The left side is $${c}(${a}x + ${b})$, so $${c}(${a}x + ${b}) = ${c * (a * x + b)}$.`,
            `左边是 $${c}(${a}x + ${b})$，所以 $${c}(${a}x + ${b}) = ${c * (a * x + b)}$。`,
          ),
          step(
            "Divide by the factor",
            "除以这个因数",
            `$${a}x + ${b} = ${c * (a * x + b)} \\div ${c} = ${a * x + b}$.`,
            `$${a}x + ${b} = ${c * (a * x + b)} \\div ${c} = ${a * x + b}$。`,
          ),
        ],
        t(
          `Solving fully gives $x = ${x}$, and $${a}(${x}) + ${b} = ${a * x + b}$.`,
          `完整求解得 $x = ${x}$，而 $${a}(${x}) + ${b} = ${a * x + b}$。`,
        ),
        [
          t(`This is the value of $x$, not of $${a}x + ${b}$.`, `这是 $x$ 的值，不是 $${a}x + ${b}$ 的值。`),
          t(`This is the right side, $${c}$ times the expression.`, `这是右边，是所求式子的 $${c}$ 倍。`),
          t(`This leaves out the $${b}$.`, `这里漏掉了 $${b}$。`),
          t(`This adds $${c}$ instead of dividing by it.`, `这里加上了 $${c}$，而应除以它。`),
        ],
      ),
    );
  }),
  spec("Applying Linear Formulas", "应用线性公式", ["rearranging-formulas"], (rng, hard) => {
    const [c, l, w, k] = [rng.int(1, 30) * 5, rng.int(5, 30), rng.int(2, 20), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `The formula $F = \\frac{9}{5}C + 32$ converts temperatures. What is $F$ when $C = ${c}$?`,
        `公式 $F = \\frac{9}{5}C + 32$ 用于换算温度。当 $C = ${c}$ 时，$F$ 是多少？`,
        (9 * c) / 5 + 32,
        [(9 * c) / 5, c + 32, (9 * c) / 5 + 32 + 9, 2 * c + 32 === (9 * c) / 5 + 32 ? c : 2 * c + 32],
        worked(
          [
            step("Multiply", "相乘", `$\\frac{9}{5}(${c}) = ${(9 * c) / 5}$.`, `$\\frac{9}{5}(${c}) = ${(9 * c) / 5}$。`),
            step("Add 32", "加 32", `$${(9 * c) / 5} + 32 = ${(9 * c) / 5 + 32}$.`, `$${(9 * c) / 5} + 32 = ${(9 * c) / 5 + 32}$。`),
          ],
          t(
            `Working back: $${(9 * c) / 5 + 32} - 32 = ${(9 * c) / 5}$, and $\\frac{5}{9}(${(9 * c) / 5}) = ${c}$.`,
            `倒推：$${(9 * c) / 5 + 32} - 32 = ${(9 * c) / 5}$，$\\frac{5}{9}(${(9 * c) / 5}) = ${c}$。`,
          ),
          [
            t(`This forgets to add $32$.`, `这里忘了加 $32$。`),
            t(`This adds $32$ without multiplying by $\\frac{9}{5}$.`, `这里没有乘 $\\frac{9}{5}$ 就加了 $32$。`),
            t(`This adds an extra $9$.`, `这里多加了 $9$。`),
            t(`This doubles $C$ instead of multiplying it by $\\frac{9}{5}$.`, `这里把 $C$ 翻倍了，而应乘以 $\\frac{9}{5}$。`),
          ],
        ),
      );
    const p = 2 * l + 2 * (w + k);
    return ask(
      rng,
      `The perimeter of a rectangle is given by $P = 2l + 2w$. If $P = ${2 * l + 2 * (w + k)}$ and $l = ${l}$, what is $w$?`,
      `长方形的周长公式为 $P = 2l + 2w$。若 $P = ${2 * l + 2 * (w + k)}$，$l = ${l}$，$w$ 是多少？`,
      w + k,
      [2 * (w + k), l + w + k, Q.of(2 * l + 2 * (w + k), 4), w + k + 1],
      worked(
        [
          step(
            "Subtract the two lengths",
            "减去两条长",
            `$2w = ${p} - 2(${l}) = ${2 * (w + k)}$.`,
            `$2w = ${p} - 2(${l}) = ${2 * (w + k)}$。`,
          ),
          step("Divide by 2", "除以 2", `$w = ${2 * (w + k)} \\div 2 = ${w + k}$.`, `$w = ${2 * (w + k)} \\div 2 = ${w + k}$。`),
        ],
        t(`$2(${l}) + 2(${w + k}) = ${p}$, the given perimeter.`, `$2(${l}) + 2(${w + k}) = ${p}$，正是所给周长。`),
        [
          t(`This is $2w$, before dividing by $2$.`, `这是 $2w$，还没有除以 $2$。`),
          t(`This is half the perimeter, one length plus one width.`, `这是周长的一半，即一条长加一条宽。`),
          t(`This divides the perimeter by $4$, as if the rectangle were a square.`, `这里把周长除以 $4$，好像长方形是正方形。`),
          t(`This is $1$ more than the width.`, `这比宽多 $1$。`),
        ],
      ),
    );
  }),
  spec("Solving Linear Inequalities", "解一次不等式", ["further-solving-linear-inequalities"], (rng, hard) => {
    const [a, x, b, c] = [rng.int(2, 9), rng.int(-9, 12), rng.int(1, 20), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `Which is the solution set of $${a}x + ${b} > ${a * x + b}$?`,
        `$${a}x + ${b} > ${a * x + b}$ 的解集是什么？`,
        `x > ${x}`,
        [`x < ${x}`, `x > ${x + 1}`, `x < ${x + 1}`, `x > ${a * x}`, `x > ${x - 1}`],
        worked(
          [
            step("Subtract", "相减", `$${a}x > ${a * x + b} - ${b} = ${a * x}$.`, `$${a}x > ${a * x + b} - ${b} = ${a * x}$。`),
            step(
              "Divide by a positive number",
              "除以正数",
              `Dividing by $${a}$ keeps the sign: $x > ${x}$.`,
              `除以 $${a}$ 不改变方向：$x > ${x}$。`,
            ),
          ],
          t(
            `At $x = ${x}$ the two sides are equal, and at $x = ${x + 1}$ the left side is $${a * (x + 1) + b} > ${a * x + b}$.`,
            `$x = ${x}$ 时两边相等，$x = ${x + 1}$ 时左边为 $${a * (x + 1) + b} > ${a * x + b}$。`,
          ),
          [
            t(`Dividing by the positive number $${a}$ does not reverse the sign.`, `除以正数 $${a}$ 时不等号方向不变。`),
            t(
              `This leaves out values such as $${x} + \\frac{1}{2}$, which also work.`,
              `这里漏掉了 $${x} + \\frac{1}{2}$ 这样也满足的值。`,
            ),
            t(`This reverses the sign and moves the boundary.`, `这里既改变了方向，又移动了边界。`),
            t(`This does not divide by $${a}$.`, `这里没有除以 $${a}$。`),
            t(`This includes $x = ${x}$, where the two sides are equal, not greater.`, `这里包括 $x = ${x}$，而此时两边相等，不是大于。`),
          ],
        ),
      );
    return ask(
      rng,
      `Which is the solution set of $${b} - ${c}x \\le ${b - c * x}$?`,
      `$${b} - ${c}x \\le ${b - c * x}$ 的解集是什么？`,
      `x \\ge ${x}`,
      [`x \\le ${x}`, `x \\ge ${-x}`, `x \\le ${-x}`, `x \\ge ${x + 1}`, `x \\le ${x + 1}`],
      worked(
        [
          step("Subtract", "相减", `$-${c}x \\le ${b - c * x} - ${b} = ${-c * x}$.`, `$-${c}x \\le ${b - c * x} - ${b} = ${-c * x}$。`),
          step(
            "Divide by a negative number",
            "除以负数",
            `Dividing by $-${c}$ reverses the sign: $x \\ge ${x}$.`,
            `除以 $-${c}$ 时方向改变：$x \\ge ${x}$。`,
          ),
        ],
        t(
          `At $x = ${x + 1}$ the left side is $${b - c * (x + 1)} \\le ${b - c * x}$, and at $x = ${x - 1}$ it is $${b - c * (x - 1)}$, which is too large.`,
          `$x = ${x + 1}$ 时左边为 $${b - c * (x + 1)} \\le ${b - c * x}$；$x = ${x - 1}$ 时为 $${b - c * (x - 1)}$，太大了。`,
        ),
        [
          t(`Dividing by the negative number $-${c}$ reverses the sign; this keeps it.`, `除以负数 $-${c}$ 要改变方向；这里没有改变。`),
          t(`The boundary is $${x}$; this changes its sign.`, `边界是 $${x}$；这里改变了它的符号。`),
          t(`This changes the boundary's sign and keeps the inequality's direction.`, `这里改变了边界的符号，又没有改变不等号方向。`),
          t(
            `This leaves out $x = ${x}$, where the two sides are equal and $\\le$ allows it.`,
            `这里漏掉了 $x = ${x}$，此时两边相等，$\\le$ 允许相等。`,
          ),
          t(`This keeps the direction and moves the boundary.`, `这里没有改变方向，还移动了边界。`),
        ],
      ),
    );
  }),
  spec("Identifying Consequences of Inequalities", "判断不等式的推论", ["further-solving-linear-inequalities"], (rng, hard) => {
    const [a, b, c] = [rng.int(1, 20), rng.int(2, 9), rng.int(1, 9)];
    if (!hard)
      return words(
        rng,
        t(`If $x - ${c} > ${a}$, which statement must be true?`, `若 $x - ${c} > ${a}$，哪个说法一定正确？`),
        t(`$x > ${a + c}$`, `$x > ${a + c}$`),
        [t(`$x < ${a + c}$`, `$x < ${a + c}$`), t(`$x > ${a + c + 1}$`, `$x > ${a + c + 1}$`), t(`$x < ${a}$`, `$x < ${a}$`)],
        worked(
          [
            step(
              "Add to both sides",
              "两边同加",
              `Adding $${c}$ keeps the direction: $x > ${a} + ${c} = ${a + c}$.`,
              `两边加 $${c}$，方向不变：$x > ${a} + ${c} = ${a + c}$。`,
            ),
          ],
          t(
            `$x = ${a + c + 1}$ gives $${a + c + 1} - ${c} = ${a + 1} > ${a}$, and $x = ${a + c}$ gives exactly $${a}$, which is not greater.`,
            `$x = ${a + c + 1}$ 时 $${a + c + 1} - ${c} = ${a + 1} > ${a}$；$x = ${a + c}$ 时恰为 $${a}$，不大于 $${a}$。`,
          ),
          [
            t(`Adding a number to both sides does not reverse the sign.`, `两边加同一个数，不等号方向不变。`),
            t(
              `This need not hold: $x = ${a + c} + \\frac{1}{2}$ satisfies the inequality but not this.`,
              `这不一定成立：$x = ${a + c} + \\frac{1}{2}$ 满足原不等式，却不满足这一条。`,
            ),
            t(
              `Every solution is greater than $${a + c}$, so none is less than $${a}$.`,
              `每个解都大于 $${a + c}$，所以没有一个小于 $${a}$。`,
            ),
          ],
        ),
      );
    return words(
      rng,
      t(`If $x < y < -${a}$ and $k = -${b}$, which statement must be true?`, `若 $x < y < -${a}$，$k = -${b}$，哪个说法一定正确？`),
      t(`$kx > ky$`, `$kx > ky$`),
      [t(`$kx < ky$`, `$kx < ky$`), t(`$xy < 0$`, `$xy < 0$`), t(`$x + y > 0$`, `$x + y > 0$`)],
      worked(
        [
          step(
            "Multiply by k",
            "乘以 k",
            `$k = -${b}$ is negative, so multiplying $x < y$ by it reverses the sign: $kx > ky$.`,
            `$k = -${b}$ 是负数，所以 $x < y$ 乘以它时方向改变：$kx > ky$。`,
          ),
          step(
            "Test the others",
            "检查其他选项",
            `$x$ and $y$ are both negative, so $xy > 0$ and $x + y < 0$.`,
            `$x$ 和 $y$ 都是负数，所以 $xy > 0$，$x + y < 0$。`,
          ),
        ],
        t(
          `Try $x = -${a + 2}$ and $y = -${a + 1}$: $kx = ${b * (a + 2)}$ and $ky = ${b * (a + 1)}$, so $kx > ky$.`,
          `取 $x = -${a + 2}$，$y = -${a + 1}$：$kx = ${b * (a + 2)}$，$ky = ${b * (a + 1)}$，所以 $kx > ky$。`,
        ),
        [
          t(`Multiplying by a negative number reverses the sign; this keeps it.`, `乘以负数要改变不等号方向；这里没有改变。`),
          t(`The product of two negative numbers is positive.`, `两个负数之积为正。`),
          t(`The sum of two negative numbers is negative.`, `两个负数之和为负。`),
        ],
      ),
    );
  }),
  spec("Solving Three-Variable Systems", "解三元方程组", ["elimination-with-two-transformations"], (rng, hard) => {
    const [x, y, z] = [rng.int(1, 9), rng.int(1, 9), rng.int(1, 9)];
    const [a, b] = [rng.int(2, 4), rng.int(2, 4)];
    const s = x + y + z;
    if (!hard)
      return ask(
        rng,
        `If $x + y = ${x + y}$, $y + z = ${y + z}$ and $x + z = ${x + z}$, what is the value of $x + y + z$?`,
        `若 $x + y = ${x + y}$，$y + z = ${y + z}$，$x + z = ${x + z}$，$x + y + z$ 的值是多少？`,
        x + y + z,
        [2 * (x + y + z), x + y, x + y + z + 1, x + y + z + 2],
        worked(
          [
            step(
              "Add the equations",
              "三式相加",
              `Each variable appears twice: $2(x + y + z) = ${x + y} + ${y + z} + ${x + z} = ${2 * s}$.`,
              `每个未知数出现两次：$2(x + y + z) = ${x + y} + ${y + z} + ${x + z} = ${2 * s}$。`,
            ),
            step("Divide by 2", "除以 2", `$x + y + z = ${s}$.`, `$x + y + z = ${s}$。`),
          ],
          t(
            `Then $z = ${s} - ${x + y} = ${z}$, $x = ${s} - ${y + z} = ${x}$ and $y = ${y}$, which fit all three equations.`,
            `于是 $z = ${s} - ${x + y} = ${z}$，$x = ${s} - ${y + z} = ${x}$，$y = ${y}$，三个方程都成立。`,
          ),
          [
            t(`This is the sum of the three equations, before dividing by $2$.`, `这是三个方程之和，还没有除以 $2$。`),
            t(`This is only $x + y$.`, `这只是 $x + y$。`),
            t(`This is $1$ more than half of $${2 * s}$.`, `这比 $${2 * s}$ 的一半多 $1$。`),
            t(`This is $2$ more than half of $${2 * s}$.`, `这比 $${2 * s}$ 的一半多 $2$。`),
          ],
        ),
      );
    return ask(
      rng,
      `The system $x + y + z = ${x + y + z}$, $${a}x + y + z = ${a * x + y + z}$ and $x + ${b}y + z = ${x + b * y + z}$ has one solution. What is the value of $z$?`,
      `方程组 $x + y + z = ${x + y + z}$，$${a}x + y + z = ${a * x + y + z}$，$x + ${b}y + z = ${x + b * y + z}$ 有唯一解。$z$ 的值是多少？`,
      z,
      [x === z ? z + 1 : x, y === z ? z + 2 : y, x + y + z, z + 3],
      worked(
        [
          step(
            "Subtract to find x",
            "相减求 x",
            `Second minus first: $${a - 1}x = ${(a - 1) * x}$, so $x = ${x}$.`,
            `第二式减第一式：$${a - 1}x = ${(a - 1) * x}$，所以 $x = ${x}$。`,
          ),
          step(
            "Subtract to find y",
            "相减求 y",
            `Third minus first: $${b - 1}y = ${(b - 1) * y}$, so $y = ${y}$.`,
            `第三式减第一式：$${b - 1}y = ${(b - 1) * y}$，所以 $y = ${y}$。`,
          ),
          step("Find z", "求 z", `$z = ${s} - ${x} - ${y} = ${z}$.`, `$z = ${s} - ${x} - ${y} = ${z}$。`),
        ],
        t(
          `$${a}(${x}) + ${y} + ${z} = ${a * x + y + z}$ and $${x} + ${b}(${y}) + ${z} = ${x + b * y + z}$, as given.`,
          `$${a}(${x}) + ${y} + ${z} = ${a * x + y + z}$，$${x} + ${b}(${y}) + ${z} = ${x + b * y + z}$，与题设一致。`,
        ),
        [
          x === z ? t(`This is $1$ more than $z$.`, `这比 $z$ 大 $1$。`) : t(`This is the value of $x$.`, `这是 $x$ 的值。`),
          y === z ? t(`This is $2$ more than $z$.`, `这比 $z$ 大 $2$。`) : t(`This is the value of $y$.`, `这是 $y$ 的值。`),
          t(`This is $x + y + z$, the right side of the first equation.`, `这是 $x + y + z$，即第一个方程的右边。`),
          t(`This is $3$ more than $z$.`, `这比 $z$ 大 $3$。`),
        ],
      ),
    );
  }),
  spec("Expanding Binomial Powers", "展开二项式幂", ["expanding-a-binomial-using-binomial-coefficients"], (rng, hard) => {
    const [a, b, first] = [rng.int(2, 15), rng.int(2, 7), rng.int(0, 1) === 0];
    if (!hard)
      return ask(
        rng,
        `What is the coefficient of $${first ? "x^2" : "x"}$ in the expansion of $(x + ${a})^3$?`,
        `$(x + ${a})^3$ 的展开式中 $${first ? "x^2" : "x"}$ 的系数是多少？`,
        first ? 3 * a : 3 * a * a,
        [a, a * a, a * a * a, first ? 3 * a * a : 3 * a, 3],
        worked(
          [
            step(
              "Use the coefficients",
              "用二项式系数",
              `For a cube the binomial coefficients are $1, 3, 3, 1$.`,
              `三次方的二项式系数为 $1, 3, 3, 1$。`,
            ),
            step(
              "Write the term",
              "写出该项",
              first ? `The $x^2$ term is $3(${a})x^2 = ${3 * a}x^2$.` : `The $x$ term is $3(${a})^2x = ${3 * a * a}x$.`,
              first ? `$x^2$ 项为 $3(${a})x^2 = ${3 * a}x^2$。` : `$x$ 项为 $3(${a})^2x = ${3 * a * a}x$。`,
            ),
          ],
          t(
            `At $x = 1$: $(1 + ${a})^3 = ${(1 + a) ** 3}$ and $1 + ${3 * a} + ${3 * a * a} + ${a ** 3} = ${(1 + a) ** 3}$.`,
            `取 $x = 1$：$(1 + ${a})^3 = ${(1 + a) ** 3}$，$1 + ${3 * a} + ${3 * a * a} + ${a ** 3} = ${(1 + a) ** 3}$。`,
          ),
          [
            t(`This leaves out the binomial coefficient $3$.`, `这里漏掉了二项式系数 $3$。`),
            first
              ? t(`The $x^2$ term uses $${a}$ only once, with the coefficient $3$.`, `$x^2$ 项中 $${a}$ 只出现一次，还要乘系数 $3$。`)
              : t(`This leaves out the binomial coefficient $3$.`, `这里漏掉了二项式系数 $3$。`),
            t(`This is the constant term, $${a}^3$.`, `这是常数项 $${a}^3$。`),
            first
              ? t(`This is the coefficient of $x$, not of $x^2$.`, `这是 $x$ 的系数，不是 $x^2$ 的。`)
              : t(`This is the coefficient of $x^2$, not of $x$.`, `这是 $x^2$ 的系数，不是 $x$ 的。`),
            t(`This is the binomial coefficient alone, without the powers of $${a}$.`, `这只是二项式系数，没有乘 $${a}$ 的幂。`),
          ],
        ),
      );
    return ask(
      rng,
      `What is the coefficient of $x^2$ in the expansion of $${b}(x + ${a})^4$?`,
      `$${b}(x + ${a})^4$ 的展开式中，$x^2$ 的系数是多少？`,
      6 * a * a * b,
      [4 * a * a * b, 6 * a * b, 6 * a * a, 4 * a * b],
      worked(
        [
          step(
            "Use the coefficients",
            "用二项式系数",
            `For a fourth power they are $1, 4, 6, 4, 1$; the $x^2$ term takes the middle $6$.`,
            `四次方的二项式系数为 $1, 4, 6, 4, 1$；$x^2$ 项用中间的 $6$。`,
          ),
          step("Write the term", "写出该项", `$6(${a})^2x^2 = ${6 * a * a}x^2$.`, `$6(${a})^2x^2 = ${6 * a * a}x^2$。`),
          step(
            "Multiply by the outside factor",
            "乘以外面的因数",
            `$${b}(${6 * a * a}) = ${6 * a * a * b}$.`,
            `$${b}(${6 * a * a}) = ${6 * a * a * b}$。`,
          ),
        ],
        t(
          `The $x^2$ term takes two factors of $x$ and two of $${a}$ from the four brackets, in $\\binom{4}{2} = 6$ ways.`,
          `$x^2$ 项从四个括号中取两个 $x$、两个 $${a}$，共有 $\\binom{4}{2} = 6$ 种取法。`,
        ),
        [
          t(
            `This uses $4$, the coefficient of the $x^3$ and $x$ terms, instead of $6$.`,
            `这里用了 $x^3$ 项和 $x$ 项的系数 $4$，而不是 $6$。`,
          ),
          t(`This does not square $${a}$.`, `这里没有把 $${a}$ 平方。`),
          t(`This forgets the outside factor $${b}$.`, `这里忘了外面的因数 $${b}$。`),
          t(`This uses $4$ instead of $6$ and does not square $${a}$.`, `这里用了 $4$ 而不是 $6$，也没有把 $${a}$ 平方。`),
        ],
      ),
    );
  }),
  spec("Solving Higher-Degree Equations", "解高次方程", ["solving-cubic-equations-by-grouping"], (rng, hard) => {
    const [r, s, a] = [rng.int(1, 12), rng.int(2, 9), rng.int(2, 7)];
    if (!hard)
      return ask(
        rng,
        `What is the greatest solution of $x(x - ${r})(x + ${s}) = 0$?`,
        `$x(x - ${r})(x + ${s}) = 0$ 的最大解是多少？`,
        r,
        [s, -s, 0, r + s],
        worked(
          [
            step(
              "Set each factor to zero",
              "令每个因式为零",
              `$x = 0$, $x - ${r} = 0$ or $x + ${s} = 0$.`,
              `$x = 0$，$x - ${r} = 0$ 或 $x + ${s} = 0$。`,
            ),
            step(
              "List and compare",
              "列出并比较",
              `The solutions are $0$, $${r}$ and $${-s}$; the greatest is $${r}$.`,
              `解为 $0$、$${r}$ 和 $${-s}$；最大的是 $${r}$。`,
            ),
          ],
          t(`At $x = ${r}$ the factor $x - ${r}$ is $0$, so the product is $0$.`, `$x = ${r}$ 时因式 $x - ${r}$ 为 $0$，所以积为 $0$。`),
          [
            t(`The factor $x + ${s}$ gives $x = ${-s}$, not $${s}$.`, `因式 $x + ${s}$ 给出 $x = ${-s}$，不是 $${s}$。`),
            t(`This is the least solution, not the greatest.`, `这是最小的解，不是最大的。`),
            t(`$0$ is a solution, but $${r}$ is greater.`, `$0$ 是一个解，但 $${r}$ 更大。`),
            t(`This adds two numbers from the factors; it is not a solution.`, `这里把因式中的两个数相加了；它不是解。`),
          ],
        ),
      );
    const same = a === s;
    return ask(
      rng,
      `How many distinct real solutions does $x^3 + ${a}x^2 - ${s * s}x - ${a * s * s} = 0$ have?`,
      `$x^3 + ${a}x^2 - ${s * s}x - ${a * s * s} = 0$ 有多少个不同的实数解？`,
      a === s ? 2 : 3,
      a === s ? [1, 3, 0] : [1, 2, 0],
      worked(
        [
          step("Group the terms", "分组", `$x^2(x + ${a}) - ${s * s}(x + ${a})$.`, `$x^2(x + ${a}) - ${s * s}(x + ${a})$。`),
          step(
            "Factor fully",
            "完全分解",
            `$(x + ${a})(x^2 - ${s * s}) = (x + ${a})(x - ${s})(x + ${s})$.`,
            `$(x + ${a})(x^2 - ${s * s}) = (x + ${a})(x - ${s})(x + ${s})$。`,
          ),
          step(
            "Count the solutions",
            "数解的个数",
            same
              ? `The factor $x + ${s}$ appears twice, so there are only $2$ different solutions: $${s}$ and $${-s}$.`
              : `The solutions $${-a}$, $${s}$ and $${-s}$ are all different: $3$.`,
            same
              ? `因式 $x + ${s}$ 出现两次，所以不同的解只有 $2$ 个：$${s}$ 和 $${-s}$。`
              : `解 $${-a}$、$${s}$、$${-s}$ 各不相同：共 $3$ 个。`,
          ),
        ],
        t(
          `At $x = ${s}$: $${s ** 3} + ${a * s * s} - ${s ** 3} - ${a * s * s} = 0$.`,
          `取 $x = ${s}$：$${s ** 3} + ${a * s * s} - ${s ** 3} - ${a * s * s} = 0$。`,
        ),
        same
          ? [
              t(
                `Each different factor gives its own solution; there are two different ones.`,
                `每个不同的因式给出一个解；这里有两个不同的解。`,
              ),
              t(
                `The factor $x + ${s}$ appears twice, but its solution $${-s}$ is counted once.`,
                `因式 $x + ${s}$ 出现两次，但它的解 $${-s}$ 只算一次。`,
              ),
              t(`A cubic always has at least one real solution.`, `三次方程至少有一个实数解。`),
            ]
          : [
              t(`Each factor gives its own solution; there are three different ones.`, `每个因式给出一个解；这里有三个不同的解。`),
              t(`$${-a}$, $${s}$ and $${-s}$ are all different here.`, `这里 $${-a}$、$${s}$、$${-s}$ 各不相同。`),
              t(`A cubic always has at least one real solution.`, `三次方程至少有一个实数解。`),
            ],
      ),
    );
  }),
  spec(
    "Identifying Characteristics of Rational Expressions",
    "判断有理式的特征",
    ["the-domain-and-range-of-a-rational-function"],
    (rng, hard) => {
      const [a, b, c] = [rng.int(1, 12), rng.nonZero(-9, 9), rng.int(2, 9)];
      if (!hard)
        return ask(
          rng,
          `For what value of $x$ is $\\frac{${c}}{x - ${a}}$ not defined?`,
          `$x$ 为何值时 $\\frac{${c}}{x - ${a}}$ 没有定义？`,
          a,
          [-a, c, 0, a + c],
          worked(
            [
              step(
                "Set the denominator to zero",
                "令分母为零",
                `A fraction is not defined when its denominator is $0$: $x - ${a} = 0$.`,
                `分母为 $0$ 时分式没有定义：$x - ${a} = 0$。`,
              ),
              step("Solve", "求解", `$x = ${a}$.`, `$x = ${a}$。`),
            ],
            t(`At $x = ${a}$ the denominator is $${a} - ${a} = 0$.`, `$x = ${a}$ 时分母为 $${a} - ${a} = 0$。`),
            [
              t(`At $x = ${-a}$ the denominator is $${-2 * a}$, not $0$.`, `$x = ${-a}$ 时分母为 $${-2 * a}$，不是 $0$。`),
              t(`This is the numerator; the numerator can be any number.`, `这是分子；分子取什么数都可以。`),
              t(`At $x = 0$ the denominator is $${-a}$, not $0$.`, `$x = 0$ 时分母为 $${-a}$，不是 $0$。`),
              t(`At $x = ${a + c}$ the denominator is $${c}$, not $0$.`, `$x = ${a + c}$ 时分母为 $${c}$，不是 $0$。`),
            ],
          ),
        );
      const other = b === a ? a + 1 : b;
      return askText(
        rng,
        `The expression $\\frac{x + ${c}}{(x - ${a})(x ${sg(-other)})}$ is not defined for which values of $x$?`,
        `$\\frac{x + ${c}}{(x - ${a})(x ${sg(-other)})}$ 在 $x$ 为哪些值时没有定义？`,
        opt(`${a} \\text{ and } ${other}`),
        [
          opt(`${-a} \\text{ and } ${-other}`),
          opt(`${-c} \\text{ only}`),
          opt(`${a} \\text{ only}`),
          opt(`${-c}, ${a} \\text{ and } ${other}`),
        ],
        worked(
          [
            step("Set the denominator to zero", "令分母为零", `$(x - ${a})(x ${sg(-other)}) = 0$.`, `$(x - ${a})(x ${sg(-other)}) = 0$。`),
            step("Solve each factor", "解每个因式", `$x = ${a}$ or $x = ${other}$.`, `$x = ${a}$ 或 $x = ${other}$。`),
          ],
          t(
            `At $x = ${a}$ and at $x = ${other}$ one factor of the denominator is $0$; the numerator plays no part in where the expression is not defined.`,
            `$x = ${a}$ 和 $x = ${other}$ 时分母有一个因式为 $0$；分子与何处没有定义无关。`,
          ),
          [
            t(`These have the wrong signs; $x - ${a} = 0$ gives $x = ${a}$.`, `符号错了；$x - ${a} = 0$ 得 $x = ${a}$。`),
            t(
              `This uses the numerator's zero and leaves out the zeros of the denominator, $${a}$ and $${other}$.`,
              `这里用了分子的零点，漏掉了分母的零点 $${a}$ 和 $${other}$。`,
            ),
            t(`This leaves out $${other}$, the zero of the second factor.`, `这里漏掉了第二个因式的零点 $${other}$。`),
            t(`A zero of the numerator alone makes the value $0$, which is defined.`, `仅使分子为零时值为 $0$，是有定义的。`),
          ],
        ),
      );
    },
  ),
  spec("Solving Proportions", "解比例", ["proportions"], (rng, hard) => {
    const [a, b, k, c] = [rng.int(2, 9), rng.int(2, 9), rng.int(2, 9), rng.int(1, 9)];
    if (!hard)
      return ask(
        rng,
        `What value of $x$ satisfies $\\frac{${a}}{${b}} = \\frac{x}{${b * k}}$?`,
        `哪个 $x$ 满足 $\\frac{${a}}{${b}} = \\frac{x}{${b * k}}$？`,
        a * k,
        [a + k, b * k, Q.of(a, k), a * k + 1],
        worked(
          [
            step("Compare the denominators", "比较分母", `$${b * k} = ${b} \\times ${k}$.`, `$${b * k} = ${b} \\times ${k}$。`),
            step("Scale the numerator", "放大分子", `$x = ${a} \\times ${k} = ${a * k}$.`, `$x = ${a} \\times ${k} = ${a * k}$。`),
          ],
          t(
            `Cross-multiplying: $${a}(${b * k}) = ${a * b * k}$ and $${b}(${a * k}) = ${a * b * k}$.`,
            `交叉相乘：$${a}(${b * k}) = ${a * b * k}$，$${b}(${a * k}) = ${a * b * k}$。`,
          ),
          [
            t(`This adds $${k}$ to the numerator instead of multiplying by it.`, `这里给分子加了 $${k}$，而应乘以它。`),
            t(`This is the new denominator, not the numerator.`, `这是新的分母，不是分子。`),
            t(`This divides by $${k}$ instead of multiplying.`, `这里除以了 $${k}$，而应相乘。`),
            t(`This is $1$ more than the numerator that keeps the fractions equal.`, `这比使两分数相等的分子多 $1$。`),
          ],
        ),
      );
    return ask(
      rng,
      `What value of $x$ satisfies $\\frac{x + ${c}}{${a}} = \\frac{${b * k}}{${b}}$?`,
      `哪个 $x$ 满足 $\\frac{x + ${c}}{${a}} = \\frac{${b * k}}{${b}}$？`,
      a * k - c,
      [a * k, a * k + c, k - c, a + k - c],
      worked(
        [
          step("Simplify the right side", "化简右边", `$\\frac{${b * k}}{${b}} = ${k}$.`, `$\\frac{${b * k}}{${b}} = ${k}$。`),
          step("Multiply by the denominator", "乘以分母", `$x + ${c} = ${a}(${k}) = ${a * k}$.`, `$x + ${c} = ${a}(${k}) = ${a * k}$。`),
          step("Subtract", "相减", `$x = ${a * k} - ${c} = ${a * k - c}$.`, `$x = ${a * k} - ${c} = ${a * k - c}$。`),
        ],
        t(
          `$\\frac{${a * k - c} + ${c}}{${a}} = \\frac{${a * k}}{${a}} = ${k}$.`,
          `$\\frac{${a * k - c} + ${c}}{${a}} = \\frac{${a * k}}{${a}} = ${k}$。`,
        ),
        [
          t(`This is $x + ${c}$; it still has to have $${c}$ subtracted.`, `这是 $x + ${c}$；还要减去 $${c}$。`),
          t(`This adds $${c}$ instead of subtracting it.`, `这里加上了 $${c}$，而应减去。`),
          t(`This forgets to multiply by the denominator $${a}$.`, `这里忘了乘以分母 $${a}$。`),
          t(`This adds $${a}$ instead of multiplying by it.`, `这里加上了 $${a}$，而应乘以它。`),
        ],
      ),
    );
  }),
  spec("Isolating Variables From Powers", "从幂中分离变量", ["solving-equations-using-cube-roots"], (rng, hard) => {
    const [x, a, b] = [rng.int(2, 7), rng.int(2, 6), rng.int(1, 30)];
    if (!hard)
      return ask(
        rng,
        `If $${a}x^3 = ${a * x ** 3}$, what is the value of $x$?`,
        `若 $${a}x^3 = ${a * x ** 3}$，$x$ 的值是多少？`,
        x,
        [x ** 3, x + 1, Q.of(a * x ** 3, 3), x * a],
        worked(
          [
            step("Divide", "相除", `$x^3 = ${a * x ** 3} \\div ${a} = ${x ** 3}$.`, `$x^3 = ${a * x ** 3} \\div ${a} = ${x ** 3}$。`),
            step("Take the cube root", "开立方", `$x = \\sqrt[3]{${x ** 3}} = ${x}$.`, `$x = \\sqrt[3]{${x ** 3}} = ${x}$。`),
          ],
          t(`$${a}(${x})^3 = ${a}(${x ** 3}) = ${a * x ** 3}$.`, `$${a}(${x})^3 = ${a}(${x ** 3}) = ${a * x ** 3}$。`),
          [
            t(`This is $x^3$; the cube root is still needed.`, `这是 $x^3$；还要开立方。`),
            t(`$${a}(${x + 1})^3 = ${a * (x + 1) ** 3}$, which is too large.`, `$${a}(${x + 1})^3 = ${a * (x + 1) ** 3}$，太大了。`),
            t(`This divides by $3$; a cube is undone by a cube root.`, `这里除以了 $3$；立方要用开立方来撤销。`),
            t(`This multiplies by $${a}$ instead of dividing.`, `这里乘以了 $${a}$，而应相除。`),
          ],
        ),
      );
    return ask(
      rng,
      `What are all the real solutions of $${a}x^2 - ${b} = ${a * x * x - b}$?`,
      `$${a}x^2 - ${b} = ${a * x * x - b}$ 的全部实数解是什么？`,
      `x = \\pm ${x}`,
      [`x = ${x}`, `x = ${-x}`, `x = \\pm ${x * x}`, `x = \\pm ${x + 1}`],
      worked(
        [
          step(
            "Isolate the square",
            "分离平方项",
            `$${a}x^2 = ${a * x * x - b} + ${b} = ${a * x * x}$, so $x^2 = ${x * x}$.`,
            `$${a}x^2 = ${a * x * x - b} + ${b} = ${a * x * x}$，所以 $x^2 = ${x * x}$。`,
          ),
          step("Take both square roots", "取两个平方根", `$x = ${x}$ or $x = ${-x}$.`, `$x = ${x}$ 或 $x = ${-x}$。`),
        ],
        t(`$(${x})^2 = (${-x})^2 = ${x * x}$, so both values work.`, `$(${x})^2 = (${-x})^2 = ${x * x}$，所以两个值都满足。`),
        [
          t(`This leaves out $${-x}$, whose square is also $${x * x}$.`, `这里漏掉了 $${-x}$，它的平方也是 $${x * x}$。`),
          t(`This leaves out $${x}$.`, `这里漏掉了 $${x}$。`),
          t(`This is $x^2$; the square root is still needed.`, `这是 $x^2$；还要开平方。`),
          t(`$(${x + 1})^2 = ${(x + 1) ** 2}$, not $${x * x}$.`, `$(${x + 1})^2 = ${(x + 1) ** 2}$，不是 $${x * x}$。`),
        ],
      ),
    );
  }),
  spec("Identifying Characteristics of Radical Expressions", "判断根式的特征", ["square-roots-with-domain-restrictions"], (rng, hard) => {
    const [a, c] = [rng.int(1, 30), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `What is the least value of $x$ for which $\\sqrt{x - ${a}}$ is a real number?`,
        `使 $\\sqrt{x - ${a}}$ 为实数的 $x$ 的最小值是多少？`,
        a,
        [-a, 0, a + 1, a - 1],
        worked(
          [
            step("Require a nonnegative radicand", "根号内非负", `$x - ${a} \\ge 0$.`, `$x - ${a} \\ge 0$。`),
            step("Solve", "求解", `$x \\ge ${a}$, so the least value is $${a}$.`, `$x \\ge ${a}$，所以最小值是 $${a}$。`),
          ],
          t(
            `At $x = ${a}$, $\\sqrt{0} = 0$ is real; at $x = ${a - 1}$ the radicand is $-1$.`,
            `$x = ${a}$ 时 $\\sqrt{0} = 0$ 是实数；$x = ${a - 1}$ 时根号内为 $-1$。`,
          ),
          [
            t(`At $x = ${-a}$ the radicand is $${-2 * a}$, which is negative.`, `$x = ${-a}$ 时根号内为 $${-2 * a}$，是负数。`),
            t(`At $x = 0$ the radicand is $${-a}$, which is negative.`, `$x = 0$ 时根号内为 $${-a}$，是负数。`),
            t(`This works, but $${a}$ also works, since $\\sqrt{0} = 0$.`, `这个值可以，但 $${a}$ 也可以，因为 $\\sqrt{0} = 0$。`),
            t(`At $x = ${a - 1}$ the radicand is $-1$, which is negative.`, `$x = ${a - 1}$ 时根号内为 $-1$，是负数。`),
          ],
        ),
      );
    return ask(
      rng,
      `What is the greatest value of $x$ for which $\\sqrt{${c * a} - ${c}x}$ is a real number?`,
      `使 $\\sqrt{${c * a} - ${c}x}$ 为实数的 $x$ 的最大值是多少？`,
      a,
      [c * a, -a, a + c, a - 1],
      worked(
        [
          step("Require a nonnegative radicand", "根号内非负", `$${c * a} - ${c}x \\ge 0$.`, `$${c * a} - ${c}x \\ge 0$。`),
          step(
            "Solve",
            "求解",
            `$${c}x \\le ${c * a}$, so $x \\le ${a}$; the greatest value is $${a}$.`,
            `$${c}x \\le ${c * a}$，所以 $x \\le ${a}$；最大值是 $${a}$。`,
          ),
        ],
        t(
          `At $x = ${a}$ the radicand is $0$; at $x = ${a + 1}$ it is $${-c}$.`,
          `$x = ${a}$ 时根号内为 $0$；$x = ${a + 1}$ 时为 $${-c}$。`,
        ),
        [
          t(
            `This does not divide by $${c}$; at $x = ${c * a}$ the radicand is negative.`,
            `这里没有除以 $${c}$；$x = ${c * a}$ 时根号内为负。`,
          ),
          t(`This works, but it is not the greatest; every $x \\le ${a}$ works.`, `这个值可以，但不是最大的；所有 $x \\le ${a}$ 都可以。`),
          t(`At $x = ${a + c}$ the radicand is $${-c * c}$, which is negative.`, `$x = ${a + c}$ 时根号内为 $${-c * c}$，是负数。`),
          t(`This works, but $${a}$ is greater and also works.`, `这个值可以，但 $${a}$ 更大，也可以。`),
        ],
      ),
    );
  }),
  spec("Identifying Characteristics of Absolute Values", "判断绝对值的特征", ["absolute-value-expressions"], (rng, hard) => {
    const [a, b, c] = [rng.int(1, 20), rng.int(1, 20), rng.int(1, 9)];
    if (!hard)
      return ask(
        rng,
        `What is the value of $|${a} - ${a + b}| + ${c}$?`,
        `$|${a} - ${a + b}| + ${c}$ 的值是多少？`,
        b + c,
        [c - b === b + c ? 0 : c - b, -b - c, b, 2 * a + b + c],
        worked(
          [
            step("Work inside the bars", "先算绝对值内部", `$${a} - ${a + b} = ${-b}$.`, `$${a} - ${a + b} = ${-b}$。`),
            step(
              "Take the absolute value",
              "取绝对值",
              `$|${-b}| = ${b}$, and $${b} + ${c} = ${b + c}$.`,
              `$|${-b}| = ${b}$，$${b} + ${c} = ${b + c}$。`,
            ),
          ],
          t(
            `$${a}$ and $${a + b}$ are $${b}$ apart on the number line, and $${b} + ${c} = ${b + c}$.`,
            `$${a}$ 与 $${a + b}$ 在数轴上相距 $${b}$，$${b} + ${c} = ${b + c}$。`,
          ),
          [
            t(`This uses $${-b}$ without taking its absolute value.`, `这里用了 $${-b}$，没有取绝对值。`),
            t(`This is the opposite of the answer; the absolute value is not negative.`, `这是答案的相反数；绝对值不是负数。`),
            t(`This forgets to add $${c}$.`, `这里忘了加 $${c}$。`),
            t(`This adds the numbers inside the bars instead of subtracting.`, `这里把绝对值里的数相加了，而应相减。`),
          ],
        ),
      );
    return ask(
      rng,
      `What is the least possible value of $|x - ${a}| + ${b}$?`,
      `$|x - ${a}| + ${b}$ 的最小可能值是多少？`,
      b,
      [a + b, 0, a, a === b ? a + 2 : b + 1],
      worked(
        [
          step(
            "Find the least absolute value",
            "求绝对值的最小值",
            `$|x - ${a}| \\ge 0$, with $0$ at $x = ${a}$.`,
            `$|x - ${a}| \\ge 0$，$x = ${a}$ 时为 $0$。`,
          ),
          step("Add the constant", "加上常数", `The least value is $0 + ${b} = ${b}$.`, `最小值为 $0 + ${b} = ${b}$。`),
        ],
        t(
          `At $x = ${a}$ the expression is $${b}$, and any other $x$ makes the bars positive, so the value is larger.`,
          `$x = ${a}$ 时值为 $${b}$；其他 $x$ 都使绝对值为正，值更大。`,
        ),
        [
          t(`This is the value at $x = 0$, not the least value.`, `这是 $x = 0$ 时的值，不是最小值。`),
          t(`The absolute value can be $0$, but $${b}$ is still added.`, `绝对值可以为 $0$，但还要加上 $${b}$。`),
          t(`This is the $x$ that gives the least value, not the value itself.`, `这是取得最小值的 $x$，不是最小值本身。`),
          a === b
            ? t(`This is $2$ more than the least value.`, `这比最小值大 $2$。`)
            : t(`This is reached, but the expression can be $1$ less, at $x = ${a}$.`, `这个值能取到，但在 $x = ${a}$ 时可以再小 $1$。`),
        ],
      ),
    );
  }),
  spec("Determining Absolute-Value Solution Sets", "确定绝对值方程的解集", ["absolute-value-equations"], (rng, hard) => {
    const [c, d, a] = [rng.int(-9, 12), rng.int(1, 15), rng.int(2, 6)];
    if (!hard) {
      const m = c === 0 ? -1 : c;
      return ask(
        rng,
        `What is the solution set of $|x ${sg(c === 0 ? 1 : -c)}| = ${d}$?`,
        `$|x ${sg(c === 0 ? 1 : -c)}| = ${d}$ 的解集是什么？`,
        `\\{${(c === 0 ? -1 : c) - d}, ${(c === 0 ? -1 : c) + d}\\}`,
        [
          `\\{${(c === 0 ? -1 : c) + d}\\}`,
          `\\{${-(c === 0 ? -1 : c) - d}, ${-(c === 0 ? -1 : c) + d}\\}`,
          `\\{${-d}, ${d}\\}`,
          `\\{${(c === 0 ? -1 : c) - d - 1}, ${(c === 0 ? -1 : c) + d + 1}\\}`,
        ],
        worked(
          [
            step(
              "Split into two cases",
              "分两种情况",
              `$x ${sg(-m)} = ${d}$ or $x ${sg(-m)} = ${-d}$.`,
              `$x ${sg(-m)} = ${d}$ 或 $x ${sg(-m)} = ${-d}$。`,
            ),
            step("Solve each", "分别求解", `$x = ${m + d}$ or $x = ${m - d}$.`, `$x = ${m + d}$ 或 $x = ${m - d}$。`),
          ],
          t(
            `Both values are $${d}$ from $${m}$: $|${m + d} ${sg(-m)}| = |${m - d} ${sg(-m)}| = ${d}$.`,
            `两个值与 $${m}$ 的距离都是 $${d}$：$|${m + d} ${sg(-m)}| = |${m - d} ${sg(-m)}| = ${d}$。`,
          ),
          [
            t(`This leaves out the case $x ${sg(-m)} = ${-d}$.`, `这里漏掉了 $x ${sg(-m)} = ${-d}$ 这种情况。`),
            t(
              `This centers the solutions at $${-m}$; the bars hold $x ${sg(-m)}$, which is $0$ at $x = ${m}$.`,
              `这里以 $${-m}$ 为中心；绝对值内是 $x ${sg(-m)}$，在 $x = ${m}$ 时为 $0$。`,
            ),
            t(`This ignores the $${sg(-m)}$ inside the bars.`, `这里忽略了绝对值内的 $${sg(-m)}$。`),
            t(`These are $${d + 1}$ from $${m}$, not $${d}$.`, `这些值与 $${m}$ 的距离是 $${d + 1}$，不是 $${d}$。`),
          ],
        ),
      );
    }
    const v = rng.pick([-3, -2, -1, 0, 1, 2, 3]);
    const count = v < 0 ? 0 : v === 0 ? 1 : 2;
    const inner = `|x ${sg(c === 0 ? 1 : c)}|`;
    const shift = c === 0 ? 1 : c;
    const [whyEn, whyZh] =
      v < 0
        ? ["an absolute value is never negative", "绝对值不可能为负"]
        : v === 0
          ? ["only the value that makes the inside zero works", "只有使绝对值内部为零的值才满足"]
          : ["the inside can equal either a positive number or its opposite", "绝对值内部可以等于这个正数或它的相反数"];
    const whyOf = (n: number) =>
      n === 3
        ? t(`An equation $|x ${sg(shift)}| = k$ has at most two solutions.`, `形如 $|x ${sg(shift)}| = k$ 的方程至多有两个解。`)
        : n === 0
          ? t(`$${v}$ is not negative, so at least one $x$ works.`, `$${v}$ 不是负数，所以至少有一个 $x$ 满足。`)
          : n === 1
            ? count === 0
              ? t(`No $x$ makes an absolute value equal $${v}$.`, `没有 $x$ 能使绝对值等于 $${v}$。`)
              : t(
                  `Both $x ${sg(shift)} = ${v}$ and $x ${sg(shift)} = ${-v}$ give solutions.`,
                  `$x ${sg(shift)} = ${v}$ 和 $x ${sg(shift)} = ${-v}$ 都给出解。`,
                )
            : count === 0
              ? t(`An absolute value cannot equal the negative number $${v}$.`, `绝对值不能等于负数 $${v}$。`)
              : t(
                  `$${v}$ and its opposite are the same number, so only one $x$ works.`,
                  `$${v}$ 与它的相反数是同一个数，所以只有一个 $x$ 满足。`,
                );
    return askExact(
      rng,
      `How many real solutions does $${a}${inner} + ${d} = ${d + a * v}$ have?`,
      `$${a}${inner} + ${d} = ${d + a * v}$ 有多少个实数解？`,
      count,
      [0, 1, 2, 3].filter((n) => n !== count),
      worked(
        [
          step(
            "Isolate the absolute value",
            "分离绝对值",
            `Subtract $${d}$ and divide by $${a}$: $${inner} = ${v}$.`,
            `减去 $${d}$ 再除以 $${a}$：$${inner} = ${v}$。`,
          ),
          step(
            "Judge the right side",
            "判断右边",
            `Here ${whyEn}, so there ${count === 1 ? "is" : "are"} $${count}$.`,
            `这里${whyZh}，所以有 $${count}$ 个。`,
          ),
        ],
        v > 0
          ? t(
              `$x = ${v - shift}$ and $x = ${-v - shift}$ both give $${inner} = ${v}$.`,
              `$x = ${v - shift}$ 与 $x = ${-v - shift}$ 都使 $${inner} = ${v}$。`,
            )
          : v === 0
            ? t(`Only $x = ${-shift}$ makes the inside $0$.`, `只有 $x = ${-shift}$ 使绝对值内部为 $0$。`)
            : t(`Every absolute value is at least $0$, so none equals $${v}$.`, `任何绝对值都不小于 $0$，所以都不等于 $${v}$。`),
        [0, 1, 2, 3].filter((n) => n !== count).map(whyOf),
      ),
    );
  }),
  spec("Solving Absolute Value Inequalities", "解绝对值不等式", ["absolute-value-inequalities"], (rng, hard) => {
    const [c, d] = [rng.int(1, 12), rng.int(1, 15)];
    if (!hard)
      return askText(
        rng,
        `What is the solution set of $|x - ${c}| < ${d}$?`,
        `$|x - ${c}| < ${d}$ 的解集是什么？`,
        opt(`${c - d} < x < ${c + d}`),
        [
          opt(`x < ${c - d} \\text{ or } x > ${c + d}`),
          opt(`${-c - d} < x < ${-c + d}`),
          opt(`x < ${c + d}`),
          opt(`${c - d - 1} < x < ${c + d + 1}`),
        ],
        worked(
          [
            step("Write it without bars", "去掉绝对值", `$-${d} < x - ${c} < ${d}$.`, `$-${d} < x - ${c} < ${d}$。`),
            step("Add to every part", "各部分同加", `$${c - d} < x < ${c + d}$.`, `$${c - d} < x < ${c + d}$。`),
          ],
          t(
            `At $x = ${c}$ the left side is $0 < ${d}$; at $x = ${c + d}$ it is $${d}$, not less than $${d}$.`,
            `$x = ${c}$ 时左边为 $0 < ${d}$；$x = ${c + d}$ 时为 $${d}$，不小于 $${d}$。`,
          ),
          [
            t(`This is the solution of $|x - ${c}| > ${d}$.`, `这是 $|x - ${c}| > ${d}$ 的解集。`),
            t(`This centers the interval at $${-c}$ instead of $${c}$.`, `这里以 $${-c}$ 为中心，而应以 $${c}$ 为中心。`),
            t(
              `This leaves out the lower bound; $x = ${c - d - 1}$ is too far from $${c}$.`,
              `这里漏掉了下界；$x = ${c - d - 1}$ 离 $${c}$ 太远了。`,
            ),
            t(
              `This includes $x = ${c + d}$, where $|x - ${c}| = ${d}$ is not less than $${d}$.`,
              `这里包括 $x = ${c + d}$，此时 $|x - ${c}| = ${d}$，不小于 $${d}$。`,
            ),
          ],
        ),
      );
    return askText(
      rng,
      `What is the solution set of $|x - ${c}| \\ge ${d}$?`,
      `$|x - ${c}| \\ge ${d}$ 的解集是什么？`,
      opt(`x \\le ${c - d} \\text{ or } x \\ge ${c + d}`),
      [
        opt(`${c - d} \\le x \\le ${c + d}`),
        opt(`x \\ge ${c + d}`),
        opt(`x \\le ${-c - d} \\text{ or } x \\ge ${-c + d}`),
        opt(`x \\le ${c - d - 1} \\text{ or } x \\ge ${c + d + 1}`),
      ],
      worked(
        [
          step(
            "Split into two cases",
            "分两种情况",
            `$x - ${c} \\le -${d}$ or $x - ${c} \\ge ${d}$.`,
            `$x - ${c} \\le -${d}$ 或 $x - ${c} \\ge ${d}$。`,
          ),
          step("Solve each", "分别求解", `$x \\le ${c - d}$ or $x \\ge ${c + d}$.`, `$x \\le ${c - d}$ 或 $x \\ge ${c + d}$。`),
        ],
        t(
          `At $x = ${c + d}$, $|${d}| = ${d} \\ge ${d}$; at $x = ${c}$, $0$ is less than $${d}$.`,
          `$x = ${c + d}$ 时 $|${d}| = ${d} \\ge ${d}$；$x = ${c}$ 时 $0$ 小于 $${d}$。`,
        ),
        [
          t(
            `This is the solution of $|x - ${c}| \\le ${d}$, the values close to $${c}$.`,
            `这是 $|x - ${c}| \\le ${d}$ 的解集，即靠近 $${c}$ 的值。`,
          ),
          t(`This leaves out the ray below $${c - d}$.`, `这里漏掉了 $${c - d}$ 以下的射线。`),
          t(`This centers the rays at $${-c}$ instead of $${c}$.`, `这里以 $${-c}$ 为中心，而应以 $${c}$ 为中心。`),
          t(
            `This leaves out $x = ${c + d}$, where $|x - ${c}| = ${d}$ satisfies $\\ge$.`,
            `这里漏掉了 $x = ${c + d}$，此时 $|x - ${c}| = ${d}$ 满足 $\\ge$。`,
          ),
        ],
      ),
    );
  }),
  spec("Writing Structural Linear Models", "列结构性线性模型", ["modeling-with-linear-equations"], (rng, hard) => {
    const [h, r, s, x] = [rng.int(2, 9) * 5, rng.int(2, 9), rng.int(2, 9), rng.int(2, 6)];
    if (!hard)
      return ask(
        rng,
        `A stack starts $${h}$ centimeters high, and each book added raises it $${r}$ centimeters. Which expression gives its height after $b$ books are added?`,
        `一摞书起始高 $${h}$ 厘米，每加一本书升高 $${r}$ 厘米。加 $b$ 本书后的高度是哪个式子？`,
        `${h} + ${r}b`,
        [`${r} + ${h}b`, `${h + r}b`, `${h}b - ${r}`, `${h} - ${r}b`],
        worked(
          [
            step("Find the fixed part", "找出固定部分", `The stack starts at $${h}$ centimeters.`, `起始高度为 $${h}$ 厘米。`),
            step(
              "Find the part that grows",
              "找出增长部分",
              `$b$ books add $${r}b$ centimeters, so the height is $${h} + ${r}b$.`,
              `$b$ 本书增加 $${r}b$ 厘米，所以高度为 $${h} + ${r}b$。`,
            ),
          ],
          t(`With $b = 0$ the height is $${h}$, and with $b = 1$ it is $${h + r}$.`, `$b = 0$ 时高度为 $${h}$，$b = 1$ 时为 $${h + r}$。`),
          [
            t(`This swaps the starting height and the height per book.`, `这里把起始高度和每本书的高度对调了。`),
            t(`This multiplies the starting height by $b$ too; it is added only once.`, `这里把起始高度也乘了 $b$；它只加一次。`),
            t(`This multiplies the starting height by $b$ and subtracts the growth.`, `这里把起始高度乘了 $b$，又减去了增长量。`),
            t(
              `The stack grows as books are added, so the term is added, not subtracted.`,
              `加书时书摞变高，所以这一项应加上，而不是减去。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `A rectangle has width $w$ and a length $${x}$ times its width plus $${s}$. Which expression gives its perimeter?`,
      `长方形宽为 $w$，长是宽的 $${x}$ 倍再加 $${s}$。哪个式子给出它的周长？`,
      `${2 * x + 2}w + ${2 * s}`,
      [`${x + 1}w + ${s}`, `${2 * x}w + ${2 * s}`, `${x}w^2 + ${s}w`, `${2 * x + 2}w + ${s}`],
      worked(
        [
          step("Write the length", "写出长", `$${x}w + ${s}$.`, `$${x}w + ${s}$。`),
          step(
            "Add and double",
            "相加再乘 2",
            `$2(w + ${x}w + ${s}) = 2(${x + 1}w + ${s}) = ${2 * x + 2}w + ${2 * s}$.`,
            `$2(w + ${x}w + ${s}) = 2(${x + 1}w + ${s}) = ${2 * x + 2}w + ${2 * s}$。`,
          ),
        ],
        t(
          `With $w = 1$ the length is $${x + s}$ and the perimeter is $2(1 + ${x + s}) = ${2 * (1 + x + s)}$; the expression gives $${2 * x + 2} + ${2 * s} = ${2 * x + 2 + 2 * s}$.`,
          `$w = 1$ 时长为 $${x + s}$，周长为 $2(1 + ${x + s}) = ${2 * (1 + x + s)}$；式子给出 $${2 * x + 2} + ${2 * s} = ${2 * x + 2 + 2 * s}$。`,
        ),
        [
          t(`This is half the perimeter, one length plus one width.`, `这是周长的一半，即一条长加一条宽。`),
          t(`This leaves out the two widths.`, `这里漏掉了两条宽。`),
          t(`This is the area, length times width.`, `这是面积，即长乘宽。`),
          t(`This doubles the $w$ terms but not the $${s}$.`, `这里把 $w$ 项乘了 $2$，却没有把 $${s}$ 乘 $2$。`),
        ],
      ),
    );
  }),
  spec("Writing Quantity and Spending Models", "列数量和花费模型", ["modeling-with-linear-equations"], (rng, hard) => {
    const [p, q, m, n] = [rng.int(2, 9), rng.int(10, 19), rng.int(40, 200), rng.int(2, 6)];
    if (!hard)
      return ask(
        rng,
        `Pens cost $\\$${p}$ each and notebooks cost $\\$${q}$ each. Which equation states that $x$ pens and $y$ notebooks cost $\\$${m}$ in all?`,
        `钢笔每支 $${p}$ 美元，笔记本每本 $${q}$ 美元。哪个方程表示 $x$ 支钢笔和 $y$ 本笔记本共花 $${m}$ 美元？`,
        `${p}x + ${q}y = ${m}`,
        [`${q}x + ${p}y = ${m}`, `x + y = ${m}`, `${p + q}xy = ${m}`, `${p}x - ${q}y = ${m}`],
        worked(
          [
            step(
              "Cost of each item",
              "每种物品的费用",
              `$x$ pens cost $${p}x$ and $y$ notebooks cost $${q}y$.`,
              `$x$ 支钢笔花 $${p}x$，$y$ 本笔记本花 $${q}y$。`,
            ),
            step("Add to the total", "相加等于总额", `$${p}x + ${q}y = ${m}$.`, `$${p}x + ${q}y = ${m}$。`),
          ],
          t(
            `One pen and one notebook would cost $${p} + ${q} = ${p + q}$, which matches $${p}(1) + ${q}(1)$.`,
            `一支钢笔加一本笔记本花 $${p} + ${q} = ${p + q}$，与 $${p}(1) + ${q}(1)$ 一致。`,
          ),
          [
            t(`This swaps the two prices.`, `这里把两个价格对调了。`),
            t(`This adds the counts, not the costs.`, `这里加的是数量，不是费用。`),
            t(`This multiplies the counts together.`, `这里把两个数量相乘了。`),
            t(`The costs are added, not subtracted.`, `费用应相加，而不是相减。`),
          ],
        ),
      );
    return ask(
      rng,
      `Pens cost $\\$${p}$ each and notebooks cost $\\$${q}$ each. A buyer gets $${n}$ times as many pens as notebooks. Which expression gives the total cost of $y$ notebooks and those pens?`,
      `钢笔每支 $${p}$ 美元，笔记本每本 $${q}$ 美元。买的钢笔数是笔记本数的 $${n}$ 倍。哪个式子给出 $y$ 本笔记本和这些钢笔的总费用？`,
      `${p * n + q}y`,
      [`${p + q}y`, `${p + q * n}y`, `${p * n}y + ${q}`, `${p * q * n}y`],
      worked(
        [
          step(
            "Count the pens",
            "数钢笔",
            `There are $${n}y$ pens, costing $${p}(${n}y) = ${p * n}y$.`,
            `钢笔有 $${n}y$ 支，花 $${p}(${n}y) = ${p * n}y$。`,
          ),
          step("Add the notebooks", "加上笔记本", `$${p * n}y + ${q}y = ${p * n + q}y$.`, `$${p * n}y + ${q}y = ${p * n + q}y$。`),
        ],
        t(
          `With $y = 1$: $${n}$ pens cost $${p * n}$ and one notebook $${q}$, a total of $${p * n + q}$.`,
          `取 $y = 1$：$${n}$ 支钢笔花 $${p * n}$，一本笔记本花 $${q}$，共 $${p * n + q}$。`,
        ),
        [
          t(`This buys as many pens as notebooks.`, `这里买的钢笔数与笔记本数相同。`),
          t(`This multiplies the notebooks by $${n}$ instead of the pens.`, `这里把笔记本乘了 $${n}$，而应乘钢笔。`),
          t(`This charges for only one notebook.`, `这里只算了一本笔记本。`),
          t(`This multiplies the two prices together.`, `这里把两个价格相乘了。`),
        ],
      ),
    );
  }),
  spec("Modeling Mixture Problems", "混合问题建模", ["modeling-with-systems"], (rng, hard) => {
    const [a, p, b, q] = [rng.int(1, 8) * 10, rng.int(1, 4) * 10, rng.int(1, 8) * 10, rng.int(5, 9) * 10];
    const acid = (a * p + b * q) / 100;
    if (!hard) {
      const same = (a + b) * (p + q) === a * p + b * q;
      return ask(
        rng,
        `A chemist mixes $${a}$ liters of a $${p}\\%$ acid solution with $${b}$ liters of a $${q}\\%$ acid solution. How many liters of acid does the mixture contain?`,
        `化学家把 $${a}$ 升 $${p}\\%$ 的酸溶液与 $${b}$ 升 $${q}\\%$ 的酸溶液混合。混合液含多少升酸？`,
        acid,
        [((a + b) * (p + q)) / 100 === acid ? acid + 1 : Q.of((a + b) * (p + q), 100), (a * p) / 100, (b * q) / 100, a + b],
        worked(
          [
            step(
              "Acid in the first solution",
              "第一种溶液中的酸",
              `$${p}\\%$ of $${a}$ is $${(a * p) / 100}$ liters.`,
              `$${a}$ 的 $${p}\\%$ 是 $${(a * p) / 100}$ 升。`,
            ),
            step(
              "Acid in the second solution",
              "第二种溶液中的酸",
              `$${q}\\%$ of $${b}$ is $${(b * q) / 100}$ liters.`,
              `$${b}$ 的 $${q}\\%$ 是 $${(b * q) / 100}$ 升。`,
            ),
            step(
              "Add",
              "相加",
              `$${(a * p) / 100} + ${(b * q) / 100} = ${acid}$ liters.`,
              `$${(a * p) / 100} + ${(b * q) / 100} = ${acid}$ 升。`,
            ),
          ],
          t(
            `$${acid}$ lies between $${p}\\%$ and $${q}\\%$ of the $${a + b}$ liters, $${(p * (a + b)) / 100}$ and $${(q * (a + b)) / 100}$.`,
            `$${acid}$ 介于 $${a + b}$ 升的 $${p}\\%$ 与 $${q}\\%$ 之间，即 $${(p * (a + b)) / 100}$ 与 $${(q * (a + b)) / 100}$ 之间。`,
          ),
          [
            same
              ? t(`This is $1$ liter more than the acid in the two solutions.`, `这比两种溶液中的酸多 $1$ 升。`)
              : t(`This applies the sum of the two percents to the whole mixture.`, `这里把两个百分比之和用在了整个混合液上。`),
            t(`This is the acid in the first solution only.`, `这只是第一种溶液中的酸。`),
            t(`This is the acid in the second solution only.`, `这只是第二种溶液中的酸。`),
            t(`This is the whole volume of the mixture, not the acid in it.`, `这是混合液的总体积，不是其中的酸。`),
          ],
        ),
      );
    }
    const pct = Q.of(a * p + b * q, a + b);
    return ask(
      rng,
      `A chemist mixes $${a}$ liters of a $${p}\\%$ acid solution with $${b}$ liters of a $${q}\\%$ acid solution. What percent of the mixture is acid? Give the number without the percent sign.`,
      `化学家把 $${a}$ 升 $${p}\\%$ 的酸溶液与 $${b}$ 升 $${q}\\%$ 的酸溶液混合。混合液中酸占百分之几？（只填数字。）`,
      Q.of(a * p + b * q, a + b),
      [Q.of(p + q, 2), Q.of(a * p + b * q, 100), p + q, Q.of(a * p + b * q + 100, a + b)],
      worked(
        [
          step(
            "Find the acid",
            "求酸的量",
            `$${(a * p) / 100} + ${(b * q) / 100} = ${acid}$ liters.`,
            `$${(a * p) / 100} + ${(b * q) / 100} = ${acid}$ 升。`,
          ),
          step(
            "Divide by the total",
            "除以总量",
            `$\\frac{${acid}}{${a + b}} \\cdot 100 = ${pct.toLatex()}$.`,
            `$\\frac{${acid}}{${a + b}} \\cdot 100 = ${pct.toLatex()}$。`,
          ),
        ],
        t(
          `$${pct.toLatex()}$ lies between $${p}$ and $${q}$, closer to the percent of the larger amount.`,
          `$${pct.toLatex()}$ 介于 $${p}$ 与 $${q}$ 之间，更接近用量较多那种溶液的百分比。`,
        ),
        [
          t(`This averages the two percents as if the amounts were equal.`, `这里把两个百分比直接平均，好像两种用量相同。`),
          t(`This is the liters of acid, not a percent of the mixture.`, `这是酸的升数，不是占混合液的百分比。`),
          t(
            `This adds the percents; the mixture cannot be more acid than either solution.`,
            `这里把百分比相加了；混合液的浓度不会超过两种溶液。`,
          ),
          t(`This counts one extra liter of acid.`, `这里多算了 $1$ 升酸。`),
        ],
      ),
    );
  }),
  spec("Equating Linear Models", "令线性模型相等", ["systems-of-linear-equations"], (rng, hard) => {
    const [name, nameZh] = rng.pick(names);
    const [r, d, m] = [rng.int(2, 15), rng.int(1, 6), rng.int(2, 20)];
    const [f] = [rng.int(1, 12) * 5];
    const solve = [
      step(
        "Set the costs equal",
        "令费用相等",
        `$${f + d * m} + ${r}x = ${f} + ${r + d}x$.`,
        `$${f + d * m} + ${r}x = ${f} + ${r + d}x$。`,
      ),
      step(
        "Solve",
        "求解",
        `$${f + d * m} - ${f} = ${r + d}x - ${r}x$, so $${d * m} = ${cx(d)}$ and $x = ${m}$.`,
        `$${f + d * m} - ${f} = ${r + d}x - ${r}x$，所以 $${d * m} = ${cx(d)}$，$x = ${m}$。`,
      ),
    ];
    const both = t(
      `At $${m}$ months: $${f + d * m} + ${r}(${m}) = ${f + (r + d) * m}$ and $${f} + ${r + d}(${m}) = ${f + (r + d) * m}$.`,
      `$${m}$ 个月时：$${f + d * m} + ${r}(${m}) = ${f + (r + d) * m}$，$${f} + ${r + d}(${m}) = ${f + (r + d) * m}$。`,
    );
    if (!hard)
      return ask(
        rng,
        `${name} offers two options: $\\$${f + d * m}$ plus $\\$${r}$ per month, or $\\$${f}$ plus $\\$${r + d}$ per month. After how many months do they cost the same?`,
        `${nameZh}有两种选择：$${f + d * m}$ 美元加每月 $${r}$ 美元，或 $${f}$ 美元加每月 $${r + d}$ 美元。多少个月后费用相同？`,
        m,
        [d * m, Q.of(f + d * m, r), m + d, m + 1],
        worked(solve, both, [
          t(`This is the difference between the two starting fees, not a number of months.`, `这是两个起始费用之差，不是月数。`),
          t(
            `This divides one plan's starting fee by its monthly rate; the two plans must be compared.`,
            `这里用一种方案的起始费用除以它的月费；应比较两种方案。`,
          ),
          t(`This is $${d}$ months too many.`, `这多了 $${d}$ 个月。`),
          t(`This is one month too many; by then the second plan costs more.`, `这多了一个月；那时第二种方案更贵。`),
        ]),
      );
    return ask(
      rng,
      `${name} offers two options: $\\$${f + d * m}$ plus $\\$${r}$ per month, or $\\$${f}$ plus $\\$${r + d}$ per month. What is the total cost, in dollars, when the two options are equal?`,
      `${nameZh}有两种选择：$${f + d * m}$ 美元加每月 $${r}$ 美元，或 $${f}$ 美元加每月 $${r + d}$ 美元。两种费用相等时，总费用是多少美元？`,
      f + (r + d) * m,
      [m, f + r * m, f + d * m, f + (r + d) * (m + 1)],
      worked(
        [
          ...solve,
          step(
            "Find the cost",
            "求费用",
            `$${f} + ${r + d}(${m}) = ${f + (r + d) * m}$.`,
            `$${f} + ${r + d}(${m}) = ${f + (r + d) * m}$。`,
          ),
        ],
        both,
        [
          t(`This is the number of months, not the cost.`, `这是月数，不是费用。`),
          t(
            `This mixes the second plan's starting fee with the first plan's monthly rate.`,
            `这里把第二种方案的起始费用和第一种方案的月费混在了一起。`,
          ),
          t(`This is the first plan's starting fee only.`, `这只是第一种方案的起始费用。`),
          t(`This is the cost one month later, when the plans are no longer equal.`, `这是再过一个月的费用，那时两种方案已不相等。`),
        ],
      ),
    );
  }),
  spec(
    "Modeling With Nonlinear Equations",
    "用非线性方程建模",
    ["modeling-with-quadratic-equations", "modeling-with-linear-equations"],
    (rng, hard) => {
      const [w, d] = [rng.int(2, 15), rng.int(1, 9)];
      const area = w * (w + d);
      if (!hard)
        return ask(
          rng,
          `A rectangle's length is $${d}$ more than its width $w$. Which equation states that its area is $${w * (w + d)}$?`,
          `长方形的长比宽 $w$ 多 $${d}$。哪个方程表示其面积为 $${w * (w + d)}$？`,
          `w(w + ${d}) = ${w * (w + d)}`,
          [`2w + ${d} = ${w * (w + d)}`, `w + ${d} = ${w * (w + d)}`, `w^2 + ${d} = ${w * (w + d)}`, `2w + 2(w + ${d}) = ${w * (w + d)}`],
          worked(
            [
              step("Write the length", "写出长", `The length is $w + ${d}$.`, `长为 $w + ${d}$。`),
              step(
                "Multiply for the area",
                "相乘得面积",
                `Area is length times width: $w(w + ${d}) = ${area}$.`,
                `面积等于长乘宽：$w(w + ${d}) = ${area}$。`,
              ),
            ],
            t(
              `A width of $${w}$ and a length of $${w + d}$ give $${w}(${w + d}) = ${area}$.`,
              `宽 $${w}$、长 $${w + d}$ 时，$${w}(${w + d}) = ${area}$。`,
            ),
            [
              t(`This adds the width and the length instead of multiplying them.`, `这里把宽和长相加了，而应相乘。`),
              t(`This is the length alone.`, `这只是长。`),
              t(`This adds $${d}$ to $w^2$; multiplying gives $w^2 + ${d}w$.`, `这里给 $w^2$ 加了 $${d}$；相乘得到的是 $w^2 + ${d}w$。`),
              t(`This is the perimeter, not the area.`, `这是周长，不是面积。`),
            ],
          ),
        );
      return ask(
        rng,
        `A rectangle's length is $${d}$ more than its width. Its area is $${w * (w + d)}$ square units. What is its perimeter, in units?`,
        `长方形的长比宽多 $${d}$。面积为 $${w * (w + d)}$ 平方单位。它的周长是多少单位？`,
        2 * (2 * w + d),
        [2 * w + d, w * (w + d), 4 * w, 2 * (2 * w + d) + 2],
        worked(
          [
            step(
              "Write the equation",
              "列方程",
              `$w(w + ${d}) = ${area}$, so $w^2 + ${cx(d, "w")} - ${area} = 0$.`,
              `$w(w + ${d}) = ${area}$，所以 $w^2 + ${cx(d, "w")} - ${area} = 0$。`,
            ),
            step(
              "Solve",
              "求解",
              `$(w - ${w})(w + ${w + d}) = 0$, and a width is positive, so $w = ${w}$.`,
              `$(w - ${w})(w + ${w + d}) = 0$，宽为正数，所以 $w = ${w}$。`,
            ),
            step(
              "Find the perimeter",
              "求周长",
              `$2(${w} + ${w + d}) = ${2 * (2 * w + d)}$.`,
              `$2(${w} + ${w + d}) = ${2 * (2 * w + d)}$。`,
            ),
          ],
          t(`$${w}(${w + d}) = ${area}$, the given area.`, `$${w}(${w + d}) = ${area}$，正是所给面积。`),
          [
            t(`This is half the perimeter, one width plus one length.`, `这是周长的一半，即一条宽加一条长。`),
            t(`This is the area, not the perimeter.`, `这是面积，不是周长。`),
            t(`This uses the width for all four sides, as if it were a square.`, `这里四条边都用宽，好像是正方形。`),
            t(`This is $2$ more than the perimeter.`, `这比周长多 $2$。`),
          ],
        ),
      );
    },
  ),
];
