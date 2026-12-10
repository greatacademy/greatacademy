import type { KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, decimal, qty, quantityProblem, show } from "@ga/subject-physics";

const rad = (deg: number) => (deg * Math.PI) / 180;

const range: KnowledgePointDef = {
  id: "range-of-a-resultant",
  title: t("The range of a resultant", "合力的范围"),
  explanation: t(
    `Two forces $F_1$ and $F_2$ add to the largest resultant when they point the same way, and to the smallest when they point opposite ways. At any angle between, the resultant lies between the two:

$$|F_1 - F_2| \\le F \\le F_1 + F_2.$$

As the angle between them grows from $0^{\\circ}$ to $180^{\\circ}$, the resultant shrinks steadily. Forces of $3\\ \\mathrm{N}$ and $5\\ \\mathrm{N}$ can give any resultant from $2\\ \\mathrm{N}$ to $8\\ \\mathrm{N}$, but never $1\\ \\mathrm{N}$ or $9\\ \\mathrm{N}$.

> **Watch out.** The resultant can be smaller than either force: $5\\ \\mathrm{N}$ and $4\\ \\mathrm{N}$ nearly opposite give about $1\\ \\mathrm{N}$.`,
    `两个力 $F_1$ 和 $F_2$ 同向时合力最大，反向时合力最小。夹角介于两者之间时，合力也介于两者之间：

$$|F_1 - F_2| \\le F \\le F_1 + F_2.$$

两力的夹角从 $0^{\\circ}$ 增大到 $180^{\\circ}$ 时，合力逐渐减小。$3\\ \\mathrm{N}$ 和 $5\\ \\mathrm{N}$ 的两个力，合力可以是 $2\\ \\mathrm{N}$ 到 $8\\ \\mathrm{N}$ 之间的任意值，但不可能是 $1\\ \\mathrm{N}$ 或 $9\\ \\mathrm{N}$。

> **注意。** 合力可以比每个分力都小：$5\\ \\mathrm{N}$ 和 $4\\ \\mathrm{N}$ 的力方向接近相反时，合力约为 $1\\ \\mathrm{N}$。`,
  ),
  generate(rng) {
    const [f1, f2] = rng.cycle([
      [3, 5],
      [4, 7],
      [6, 8],
      [5, 12],
      [2, 9],
      [10, 4],
      [7, 3],
      [8, 15],
      [6, 6],
      [9, 5],
      [12, 7],
    ] as const);
    const lo = Math.abs(f1 - f2);
    const hi = f1 + f2;
    // One value inside the range and three outside or on the wrong side of it.
    const inside = lo + 1 + ((f1 * 3 + f2) % (hi - lo - 1));
    const outs = [hi + 1, lo === 0 ? hi + 2 : lo - 1, hi + 3].filter((v, i, a) => v >= 0 && a.indexOf(v) === i);
    const n = (v: number) => t(`$${v}\\ \\mathrm{N}$`, `$${v}\\ \\mathrm{N}$`);
    const why = t(
      `The resultant of $${f1}\\ \\mathrm{N}$ and $${f2}\\ \\mathrm{N}$ lies between $${lo}\\ \\mathrm{N}$ and $${hi}\\ \\mathrm{N}$.`,
      `$${f1}\\ \\mathrm{N}$ 和 $${f2}\\ \\mathrm{N}$ 的合力在 $${lo}\\ \\mathrm{N}$ 与 $${hi}\\ \\mathrm{N}$ 之间。`,
    );
    return choiceProblem(rng, {
      prompt: t(
        `Two forces of $${f1}\\ \\mathrm{N}$ and $${f2}\\ \\mathrm{N}$ act on a body at some angle. Which of these could be their resultant?`,
        `两个大小分别为 $${f1}\\ \\mathrm{N}$ 和 $${f2}\\ \\mathrm{N}$ 的力以某一夹角作用在物体上。下列哪个可能是它们的合力？`,
      ),
      correct: n(inside),
      wrong: outs.map((v) => ({ text: n(v), why })),
      solution: t(
        `The resultant is largest with the forces together, $${f1} + ${f2} = ${hi}\\ \\mathrm{N}$, and smallest with them opposite, $|${f1} - ${f2}| = ${lo}\\ \\mathrm{N}$. Of the choices, only **$${inside}\\ \\mathrm{N}$** lies in $${lo}\\ \\mathrm{N} \\le F \\le ${hi}\\ \\mathrm{N}$.

**Check.** The other values are ${outs.map((v) => `$${v}\\ \\mathrm{N}$`).join(", ")}, all outside the range. ✓`,
        `两力同向时合力最大，为 $${f1} + ${f2} = ${hi}\\ \\mathrm{N}$；反向时最小，为 $|${f1} - ${f2}| = ${lo}\\ \\mathrm{N}$。选项中只有 **$${inside}\\ \\mathrm{N}$** 满足 $${lo}\\ \\mathrm{N} \\le F \\le ${hi}\\ \\mathrm{N}$。

**检验。** 其他选项 ${outs.map((v) => `$${v}\\ \\mathrm{N}$`).join("、")} 都在这个范围之外。✓`,
      ),
    });
  },
};

const atAngle: KnowledgePointDef = {
  id: "resultant-of-two-forces-at-an-angle",
  title: t("The resultant of two forces at an angle", "成一定夹角的两个力的合力"),
  explanation: t(
    `Two forces from one point add by the **parallelogram rule**: drawn as two sides of a parallelogram, their resultant is its diagonal. For forces $F_1$ and $F_2$ at an angle $\\theta$, the law of cosines gives

$$F = \\sqrt{F_1^{2} + F_2^{2} + 2F_1F_2\\cos\\theta}.$$

For two equal forces $F_1 = F_2 = F_0$ the diagonal halves the angle, and $F = 2F_0\\cos\\frac{\\theta}{2}$: at $60^{\\circ}$, $F = \\sqrt{3}F_0$; at $120^{\\circ}$, $F = F_0$.

> **Watch out.** The sign is $+2F_1F_2\\cos\\theta$ with $\\theta$ the angle between the forces themselves; at $90^{\\circ}$ it vanishes and the rule becomes Pythagoras.`,
    `从同一点出发的两个力按**平行四边形定则**合成：以两个力为邻边作平行四边形，它的对角线就是合力。夹角为 $\\theta$ 的两个力 $F_1$、$F_2$，由余弦定理得

$$F = \\sqrt{F_1^{2} + F_2^{2} + 2F_1F_2\\cos\\theta}.$$

两个相等的力 $F_1 = F_2 = F_0$，对角线平分夹角，$F = 2F_0\\cos\\frac{\\theta}{2}$：夹角为 $60^{\\circ}$ 时 $F = \\sqrt{3}F_0$；夹角为 $120^{\\circ}$ 时 $F = F_0$。

> **注意。** 公式中是 $+2F_1F_2\\cos\\theta$，$\\theta$ 是两个力本身的夹角；夹角为 $90^{\\circ}$ 时这一项为零，公式就变成勾股定理。`,
  ),
  generate(rng) {
    const [f1, f2] = rng.cycle([
      [3, 5],
      [4, 6],
      [10, 10],
      [6, 8],
      [5, 5],
      [8, 12],
      [20, 20],
      [7, 9],
    ] as const);
    const angle = rng.cycle([60, 120, 30, 45, 135, 150, 120]);
    const c = Math.cos(rad(angle));
    const F = decimal(Math.sqrt(f1 * f1 + f2 * f2 + 2 * f1 * f2 * c));
    const cosText = {
      30: "\\frac{\\sqrt{3}}{2}",
      45: "\\frac{\\sqrt{2}}{2}",
      60: "\\frac{1}{2}",
      120: "-\\frac{1}{2}",
      135: "-\\frac{\\sqrt{2}}{2}",
      150: "-\\frac{\\sqrt{3}}{2}",
    }[angle];
    return quantityProblem({
      prompt: t(
        `Two forces of $${f1}\\ \\mathrm{N}$ and $${f2}\\ \\mathrm{N}$ act at one point with an angle of $${angle}^{\\circ}$ between them. What is the size of their resultant?`,
        `大小为 $${f1}\\ \\mathrm{N}$ 和 $${f2}\\ \\mathrm{N}$ 的两个力作用在同一点，夹角为 $${angle}^{\\circ}$。它们的合力是多大？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        {
          value: Q.of(f1 + f2),
          why: t("Forces add as vectors: only forces in the same direction add as numbers.", "力按矢量合成：只有同向的力才能直接相加。"),
        },
        {
          value: decimal(Math.sqrt(f1 * f1 + f2 * f2)),
          why: t(
            "Pythagoras holds only at $90^{\\circ}$; add the term $2F_1F_2\\cos\\theta$.",
            "勾股定理只在夹角为 $90^{\\circ}$ 时成立，还要加上 $2F_1F_2\\cos\\theta$。",
          ),
        },
        {
          value: decimal(Math.sqrt(f1 * f1 + f2 * f2 - 2 * f1 * f2 * c)),
          why: t(
            "With $\\theta$ the angle between the forces, the sign is $+2F_1F_2\\cos\\theta$; the minus sign gives the other diagonal.",
            "$\\theta$ 是两力的夹角时，符号是 $+2F_1F_2\\cos\\theta$；用减号得到的是另一条对角线。",
          ),
        },
      ],
      solution: t(
        `By the parallelogram rule,

$$F = \\sqrt{F_1^{2} + F_2^{2} + 2F_1F_2\\cos\\theta} = \\sqrt{${f1}^{2} + ${f2}^{2} + 2 \\times ${f1} \\times ${f2} \\times \\left(${cosText}\\right)} ${approx(F)} ${qty(F, "N")}.$$

**Check.** The resultant lies between $|${f1} - ${f2}| = ${Math.abs(f1 - f2)}\\ \\mathrm{N}$ and $${f1 + f2}\\ \\mathrm{N}$, and is ${angle < 90 ? "more" : "less"} than $\\sqrt{${f1}^{2} + ${f2}^{2}} \\approx ${show(decimal(Math.sqrt(f1 * f1 + f2 * f2)), 3)}\\ \\mathrm{N}$, as an angle ${angle < 90 ? "below" : "above"} $90^{\\circ}$ requires. ✓`,
        `由平行四边形定则，

$$F = \\sqrt{F_1^{2} + F_2^{2} + 2F_1F_2\\cos\\theta} = \\sqrt{${f1}^{2} + ${f2}^{2} + 2 \\times ${f1} \\times ${f2} \\times \\left(${cosText}\\right)} ${approx(F)} ${qty(F, "N")}.$$

**检验。** 合力在 $|${f1} - ${f2}| = ${Math.abs(f1 - f2)}\\ \\mathrm{N}$ 与 $${f1 + f2}\\ \\mathrm{N}$ 之间，并且${angle < 90 ? "大于" : "小于"} $\\sqrt{${f1}^{2} + ${f2}^{2}} \\approx ${show(decimal(Math.sqrt(f1 * f1 + f2 * f2)), 3)}\\ \\mathrm{N}$，符合夹角${angle < 90 ? "小于" : "大于"} $90^{\\circ}$ 的情况。✓`,
      ),
    });
  },
};

const twoRopes: KnowledgePointDef = {
  id: "tension-in-two-ropes-holding-a-load",
  title: t("Two ropes holding a load", "两根绳子悬挂重物"),
  explanation: t(
    `A load of weight $W$ hangs from two equal ropes, each at an angle $\\theta$ to the vertical. Resolve each tension $T$ into a vertical part $T\\cos\\theta$ and a horizontal part $T\\sin\\theta$. The horizontal parts cancel; the vertical parts hold up the load:

$$2T\\cos\\theta = W, \\qquad T = \\frac{W}{2\\cos\\theta}.$$

The wider the ropes spread, the larger the tension: at $60^{\\circ}$ to the vertical each rope pulls with the whole weight $W$, and a rope pulled straight can never hold a load without sagging.

> **Watch out.** Only the vertical parts of the tensions hold the load; each tension is more than $\\frac{W}{2}$ unless the ropes hang straight down.`,
    `重为 $W$ 的物体用两根相同的绳子悬挂，每根绳子与竖直方向的夹角都是 $\\theta$。把每根绳的拉力 $T$ 分解为竖直分量 $T\\cos\\theta$ 和水平分量 $T\\sin\\theta$。水平分量相互抵消，竖直分量支撑物体：

$$2T\\cos\\theta = W, \\qquad T = \\frac{W}{2\\cos\\theta}.$$

绳子张开得越大，拉力越大：与竖直方向成 $60^{\\circ}$ 时，每根绳的拉力等于物体的全部重力 $W$；绷得笔直的绳子不下垂就不可能吊住重物。

> **注意。** 只有拉力的竖直分量支撑物体；除非绳子竖直，每根绳的拉力都大于 $\\frac{W}{2}$。`,
  ),
  generate(rng) {
    const W = Q.of(rng.cycle([40, 60, 100, 50, 80, 120, 200, 30]));
    const angle = rng.cycle([30, 45, 60, 37, 53, 30, 45]);
    const cos = angle === 37 ? Q.parse("0.8") : angle === 53 ? Q.parse("0.6") : null;
    const c = cos ? cos.toNumber() : Math.cos(rad(angle));
    const T = cos ? W.div(cos.mul(Q.of(2))) : decimal(W.toNumber() / (2 * c));
    const cosTex = cos ? `${show(cos)}` : `\\cos ${angle}^{\\circ}`;
    const thing = rng.pick([
      { en: "A lamp", zh: "灯" },
      { en: "A picture", zh: "画" },
      { en: "A sign", zh: "招牌" },
    ]);
    return quantityProblem({
      prompt: t(
        `${thing.en} weighing $${qty(W, "N")}$ hangs from two equal ropes, each at $${angle}^{\\circ}$ to the vertical${cos ? ` ($\\cos ${angle}^{\\circ} = ${show(cos)}$)` : ""}. What is the tension in each rope?`,
        `重 $${qty(W, "N")}$ 的${thing.zh}用两根相同的绳子悬挂，每根绳子与竖直方向成 $${angle}^{\\circ}$${cos ? `（$\\cos ${angle}^{\\circ} = ${show(cos)}$）` : ""}。每根绳子的拉力是多大？`,
      ),
      answer: T,
      unit: "N",
      mistakes: [
        {
          value: W.div(Q.of(2)),
          why: t(
            "Only the vertical part of each tension, $T\\cos\\theta$, holds the load.",
            "只有拉力的竖直分量 $T\\cos\\theta$ 支撑物体。",
          ),
        },
        {
          value: decimal((W.toNumber() * c) / 2),
          why: t(
            "Divide by $\\cos\\theta$: $2T\\cos\\theta = W$, so each tension is more than half the weight.",
            "要除以 $\\cos\\theta$：$2T\\cos\\theta = W$，每根绳的拉力大于重力的一半。",
          ),
        },
        {
          value: decimal(W.toNumber() / (2 * Math.sin(rad(angle)))),
          why: t(
            "The angle is to the vertical, so the vertical part is $T\\cos\\theta$, not $T\\sin\\theta$.",
            "角度是与竖直方向的夹角，竖直分量是 $T\\cos\\theta$，而不是 $T\\sin\\theta$。",
          ),
        },
        {
          value: decimal(W.toNumber() / c),
          why: t("Two ropes share the load: divide by $2\\cos\\theta$.", "两根绳子共同承担：要除以 $2\\cos\\theta$。"),
        },
      ],
      solution: t(
        `The horizontal parts of the two tensions cancel, and their vertical parts together hold the weight:

$$2T\\cos\\theta = W \\quad\\Rightarrow\\quad T = \\frac{${show(W)}}{2 \\times ${cosTex}} ${approx(T)} ${qty(T, "N")}.$$

**Check.** Each tension is more than half the weight, $${show(W.div(Q.of(2)))}\\ \\mathrm{N}$, since the ropes are not vertical${angle === 60 ? ", and at $60^{\\circ}$ it equals the whole weight" : ""}. ✓`,
        `两根绳拉力的水平分量相互抵消，竖直分量共同支撑重力：

$$2T\\cos\\theta = W \\quad\\Rightarrow\\quad T = \\frac{${show(W)}}{2 \\times ${cosTex}} ${approx(T)} ${qty(T, "N")}.$$

**检验。** 绳子不竖直，所以每根绳的拉力大于重力的一半 $${show(W.div(Q.of(2)))}\\ \\mathrm{N}$${angle === 60 ? "；夹角为 $60^{\\circ}$ 时恰好等于全部重力" : ""}。✓`,
      ),
    });
  },
};

/** compositionOfForces teaches the range of a resultant, the parallelogram rule at any angle, and two ropes holding a load. */
export const compositionOfForces: TopicDef = {
  id: "composition-and-resolution-of-forces",
  title: t("Composition and Resolution of Forces", "力的合成与分解"),
  summary: t(
    "Find the range of a resultant, add two forces at any angle by the parallelogram rule, and resolve the tensions of two ropes holding a load.",
    "求合力的范围，用平行四边形定则求任意夹角的两个力的合力，并分解悬挂重物的两根绳的拉力。",
  ),
  strand: "mechanics",
  prerequisites: ["resultant-force"],
  encompasses: [{ topic: "resultant-force", weight: 0.3 }],
  intro: t(
    `A boat towed by two ropes, a lamp hung from two wires, a sledge pulled by two children: forces from one point often act at an angle. They combine by the **parallelogram rule**, which the senior high school course states for forces at any angle, not only along a line or at right angles.

The same rule works backwards. A single force can be **resolved** into two parts along chosen directions, and many problems of equilibrium are solved by resolving every force into vertical and horizontal parts.

In this lesson we find the range of a resultant, add two forces at any angle, and find the tensions in two ropes holding a load.`,
    `两根缆绳拖动的船、两根电线悬挂的灯、两个孩子拉的雪橇：作用在同一点的力常常成一定夹角。它们按**平行四边形定则**合成，高中物理把这条定则推广到任意夹角，而不只是同一直线或互相垂直的情况。

这条定则也可以反过来用。一个力可以沿选定的方向**分解**为两个分力，许多平衡问题就是把每个力都分解为竖直和水平分量来求解的。

这节课求合力的范围，合成任意夹角的两个力，并求悬挂重物的两根绳的拉力。`,
  ),
  knowledgePoints: [range, atAngle, twoRopes],
};
