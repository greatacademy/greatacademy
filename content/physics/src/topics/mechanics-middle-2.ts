import type { Figure, KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, graph, qty, quantityProblem, ruler, show, weighedInLiquid } from "@ga/subject-physics";
import type { Case, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const water = (points: readonly (readonly [number, number])[]) =>
  `<polygon class="accent" points="${points.map(([x, y]) => `${r2(x)},${r2(y)}`).join(" ")}" fill="currentColor" fill-opacity="0.18" stroke="none"/>`;
const g10 = t("Take $g = 10\\ \\mathrm{N/kg}$.", "$g$ 取 $10\\ \\mathrm{N/kg}$。");

// Errors and estimates in measuring

const rulerCases = [
  { from: 0, to: 4, start: 1, end: 3.45 },
  { from: 2, to: 6, start: 2, end: 5.35 },
  { from: 1, to: 5, start: 1.5, end: 4.65 },
  { from: 3, to: 7, start: 3, end: 6.25 },
  { from: 0, to: 4, start: 0.5, end: 3.15 },
  { from: 5, to: 9, start: 6, end: 8.75 },
  { from: 1, to: 5, start: 2, end: 4.85 },
  { from: 4, to: 8, start: 4, end: 7.65 },
  { from: 2, to: 6, start: 3, end: 5.55 },
  { from: 0, to: 4, start: 1, end: 2.95 },
  { from: 6, to: 10, start: 7, end: 9.45 },
  { from: 3, to: 7, start: 3.5, end: 6.05 },
] as const;

const readingRuler: KnowledgePointDef = {
  id: "reading-a-ruler-from-a-mark",
  title: t("Measuring from a mark other than zero", "不从零刻度线量起"),
  explanation: t(
    `A ruler need not be used from its zero: when the end of a ruler is worn, line one end of the object up with any **clear whole mark** and subtract:
$$L = \\text{reading at the far end} - \\text{reading at the near end}.$$
Each reading goes to the smallest division, here $1\\ \\mathrm{mm}$, and **one estimated digit** beyond it. An end halfway between the $5.3\\ \\mathrm{cm}$ and $5.4\\ \\mathrm{cm}$ marks reads $5.35\\ \\mathrm{cm}$; an end exactly on the $2\\ \\mathrm{cm}$ mark reads $2.00\\ \\mathrm{cm}$.

> **Watch out.** The reading at the far end is not the length unless the object starts at zero: subtract the starting mark.`,
    `刻度尺不一定要从零刻度线量起：零刻度线磨损时，可以让物体的一端对准某一条**清晰的整刻度线**，再相减：
$$L = \\text{末端读数} - \\text{始端读数}$$
每个读数都要读到分度值（这里是 $1\\ \\mathrm{mm}$），并**估读到下一位**。末端在 $5.3\\ \\mathrm{cm}$ 和 $5.4\\ \\mathrm{cm}$ 两条刻度线正中间，读作 $5.35\\ \\mathrm{cm}$；始端正对 $2\\ \\mathrm{cm}$ 刻度线，读作 $2.00\\ \\mathrm{cm}$。

> **注意。** 物体不从零刻度线开始时，末端读数并不是长度，要减去始端所对的刻度。`,
  ),
  generate(rng) {
    const c = rng.cycle(rulerCases);
    const L = n(c.end).sub(n(c.start));
    const s = show(c.start);
    const e = show(c.end);
    return {
      ...quantityProblem({
        prompt: t(
          `A worn ruler marked in millimetres measures the block in the figure, its left end on the ${s} cm mark. How long is the block?`,
          `用一把零刻度线磨损、分度值为 1 mm 的刻度尺测量图中的木块，木块左端对准 ${s} cm 刻度线。木块长多少？`,
        ),
        answer: L,
        unit: "cm",
        mistakes: [
          {
            value: n(c.end),
            why: t(
              "That is the reading at the right end; subtract the mark the left end starts from.",
              "这是右端的读数，还要减去左端所对的刻度。",
            ),
          },
          {
            value: n(c.end).add(n(c.start)),
            why: t("Subtract the starting mark; do not add it.", "要减去始端读数，而不是加上。"),
          },
        ],
        solution: withCheck(
          t(
            `The left end is on ${s} cm, read as $${qty(n(c.start), "cm")}$; the right end lies halfway between two millimetre marks, read with an estimated digit as $${qty(n(c.end), "cm")}$. So $L = ${e} - ${s} = ${qty(L, "cm")}$.`,
            `左端对准 ${s} cm 刻度线；右端在两条毫米刻度线正中间，估读为 $${qty(n(c.end), "cm")}$。所以 $L = ${e} - ${s} = ${qty(L, "cm")}$。`,
          ),
          t(
            `$${s} + ${show(L)} = ${e}$, the right end; the last digit, $5$ hundredths of a centimetre, is the estimated one. ✓`,
            `$${s} + ${show(L)} = ${e}$，正是右端读数；最后一位（$0.05\\ \\mathrm{cm}$ 中的 $5$）是估读的。✓`,
          ),
        ),
      }),
      figure: fig(
        ruler({ from: c.from, to: c.to, start: c.start, end: c.end }),
        `A ruler from ${c.from} cm to ${c.to} cm marked in millimetres, with a block laid along it from the ${s} cm mark to halfway between two millimetre marks near ${e} cm.`,
        `一把从 ${c.from} cm 到 ${c.to} cm、分度值为 1 mm 的刻度尺，木块沿尺放置，左端对准 ${s} cm 刻度线，右端在 ${e} cm 附近两条毫米刻度线的正中间。`,
      ),
    };
  },
};

const readingSets = [
  { kept: ["25.12", "25.14", "25.13"], wrong: "28.13", what: ["a desk", "课桌的长度"] },
  { kept: ["8.46", "8.44", "8.45"], wrong: "9.86", what: ["a pencil box", "铅笔盒的长度"] },
  { kept: ["17.82", "17.86", "17.84", "17.84"], wrong: "19.24", what: ["a textbook", "课本的长度"] },
  { kept: ["3.52", "3.56", "3.54"], wrong: "4.54", what: ["an eraser", "橡皮的长度"] },
  { kept: ["42.25", "42.27", "42.26"], wrong: "46.26", what: ["a window pane", "窗玻璃的宽度"] },
  { kept: ["12.08", "12.12", "12.10"], wrong: "13.70", what: ["a mobile phone", "手机的长度"] },
  { kept: ["6.73", "6.75", "6.74"], wrong: "7.94", what: ["a matchbox", "火柴盒的长度"] },
  { kept: ["18.47", "18.43", "18.45", "18.45"], wrong: "20.15", what: ["an exercise book", "练习本的长度"] },
  { kept: ["5.21", "5.25", "5.23"], wrong: "5.89", what: ["a coin roll", "一卷硬币的长度"] },
  { kept: ["31.66", "31.62", "31.64"], wrong: "34.64", what: ["a school bag", "书包的宽度"] },
  { kept: ["9.88", "9.92", "9.90", "9.90"], wrong: "11.20", what: ["a calculator", "计算器的长度"] },
  { kept: ["14.36", "14.32", "14.34"], wrong: "15.84", what: ["a ruler box", "文具盒的宽度"] },
] as const;

const meanOfReadings: KnowledgePointDef = {
  id: "mean-of-repeated-readings",
  title: t("The mean of repeated readings", "多次测量求平均值"),
  explanation: t(
    `Measuring several times and taking the **mean** makes the error smaller. Before averaging:

1. look for a reading far from the others: it is a **mistake**, not an error, and is left out;
2. average the rest;
3. round the mean to the **same number of decimal places** as the readings, since the last digit of each was already an estimate.

Readings $12.34$, $12.36$, $12.35$ and $13.35\\ \\mathrm{cm}$ give $\\frac{12.34 + 12.36 + 12.35}{3} = 12.35\\ \\mathrm{cm}$.

> **Watch out.** Leave out the wrong reading before averaging, and do not keep more decimal places than the readings have.`,
    `多次测量求**平均值**可以减小误差。求平均值之前：

1. 找出与其他读数相差很大的数据：它是**错误**而不是误差，要去掉；
2. 求其余读数的平均值；
3. 平均值保留与读数**相同的小数位数**，因为每个读数的最后一位已经是估读的。

读数 $12.34$、$12.36$、$12.35$ 和 $13.35\\ \\mathrm{cm}$，长度为 $\\frac{12.34 + 12.36 + 12.35}{3} = 12.35\\ \\mathrm{cm}$。

> **注意。** 求平均值前要先去掉错误数据，平均值的小数位数不要比读数多。`,
  ),
  generate(rng) {
    const s = rng.cycle(readingSets);
    const all = [...s.kept, s.wrong];
    const sum = s.kept.reduce((a, x) => a.add(n(x)), n(0));
    const mean = sum.div(n(s.kept.length));
    const allMean = all.reduce((a, x) => a.add(n(x)), n(0)).div(n(all.length));
    const list = all.join(", ");
    const listZh = all.join("、");
    return quantityProblem({
      prompt: t(
        `A student measures the length of ${s.what[0]} ${all.length} times with a ruler marked in millimetres and records ${list} cm. What length should be recorded?`,
        `某同学用分度值为 1 mm 的刻度尺测量${s.what[1]} ${all.length} 次，记录为 ${listZh} cm。应记录的长度是多少？`,
      ),
      answer: mean,
      unit: "cm",
      mistakes: [
        {
          value: allMean,
          why: t(
            `${s.wrong} cm is far from the rest: it is a mistake and must be left out before averaging.`,
            `${s.wrong} cm 与其他读数相差很大，是错误数据，求平均值前要去掉。`,
          ),
        },
        {
          value: n(s.wrong),
          why: t("The reading that stands apart is the wrong one, not the true length.", "与众不同的那个读数是错误的，不是真实长度。"),
        },
      ],
      solution: withCheck(
        t(
          `${s.wrong} cm differs from the others by more than a centimetre, far beyond the error of a millimetre ruler, so it is left out. The mean of the rest is $\\frac{${s.kept.join(" + ")}}{${s.kept.length}} = ${qty(mean, "cm")}$, kept to two decimal places like the readings.`,
          `${s.wrong} cm 与其他读数相差超过 1 cm，远大于毫米刻度尺的误差，要去掉。其余读数的平均值为 $\\frac{${s.kept.join(" + ")}}{${s.kept.length}} = ${qty(mean, "cm")}$，和读数一样保留两位小数。`,
        ),
        t(
          `Every kept reading lies within $0.02\\ \\mathrm{cm}$ of $${show(mean)}\\ \\mathrm{cm}$. ✓`,
          `保留的每个读数与 $${show(mean)}\\ \\mathrm{cm}$ 相差都不超过 $0.02\\ \\mathrm{cm}$。✓`,
        ),
      ),
    });
  },
};

const estimates: readonly Situation[] = [
  {
    q: t("About how tall is a classroom door?", "教室门的高度约为多少？"),
    a: t("2 m", "2 m"),
    wrong: [
      { text: t("20 m", "20 m"), why: t("That is the height of a six-storey building.", "那相当于六层楼高。") },
      { text: t("0.2 m", "0.2 m"), why: t("That is the length of a pencil.", "那只有一支铅笔长。") },
    ],
    reason: t("A door is a little taller than a grown man: **2 m**.", "门比成年人略高：**2 m**。"),
  },
  {
    q: t("About how fast does a person walk?", "人正常步行的速度约为多少？"),
    a: t("1.1 m/s", "1.1 m/s"),
    wrong: [
      { text: t("11 m/s", "11 m/s"), why: t("That is faster than the best sprinters.", "那比最好的短跑运动员还快。") },
      {
        text: t("0.11 m/s", "0.11 m/s"),
        why: t("That is the pace of a snail-slow shuffle, 11 cm a second.", "那每秒只走 11 cm，太慢了。"),
      },
    ],
    reason: t("About four kilometres an hour: **1.1 m/s**.", "约每小时 4 千米：**1.1 m/s**。"),
  },
  {
    q: t("About what is the mass of a middle school student?", "一名中学生的质量约为多少？"),
    a: t("50 kg", "50 kg"),
    wrong: [
      { text: t("5 kg", "5 kg"), why: t("That is the mass of a small baby.", "那只是一个婴儿的质量。") },
      { text: t("500 kg", "500 kg"), why: t("That is the mass of a cow.", "那相当于一头牛的质量。") },
    ],
    reason: t("A typical student has a mass of **50 kg**.", "中学生的质量约为 **50 kg**。"),
  },
  {
    q: t("About how much do two eggs weigh?", "两个鸡蛋受到的重力约为多少？"),
    a: t("1 N", "1 N"),
    wrong: [
      { text: t("10 N", "10 N"), why: t("That is the weight of a kilogram.", "那是 1 kg 物体受到的重力。") },
      { text: t("0.1 N", "0.1 N"), why: t("That is the weight of ten grams.", "那只是 10 g 物体受到的重力。") },
    ],
    reason: t(
      "Two eggs have a mass of about $100\\ \\mathrm{g}$, so they weigh about **1 N**.",
      "两个鸡蛋的质量约为 $100\\ \\mathrm{g}$，重力约为 **1 N**。",
    ),
  },
  {
    q: t("About how wide is a fingernail?", "指甲盖的宽度约为多少？"),
    a: t("1 cm", "1 cm"),
    wrong: [
      { text: t("1 mm", "1 mm"), why: t("That is the thickness of a coin's edge.", "那只有一枚硬币那么厚。") },
      { text: t("1 dm", "1 dm"), why: t("That is the width of a palm.", "那是一个手掌的宽度。") },
    ],
    reason: t("A fingernail is about **1 cm** wide.", "指甲盖宽约 **1 cm**。"),
  },
  {
    q: t("About how long is a new pencil?", "一支新铅笔的长度约为多少？"),
    a: t("18 cm", "18 cm"),
    wrong: [
      { text: t("18 mm", "18 mm"), why: t("That is shorter than a finger joint.", "那比一节手指还短。") },
      { text: t("18 dm", "18 dm"), why: t("That is taller than a person.", "那比人还高。") },
    ],
    reason: t("A new pencil is about a hand-span long: **18 cm**.", "新铅笔约一拃长：**18 cm**。"),
  },
  {
    q: t("About how long does a student take to run 100 m?", "中学生跑完 100 m 约需多长时间？"),
    a: t("15 s", "15 s"),
    wrong: [
      { text: t("1.5 s", "1.5 s"), why: t("That would be faster than a car on a motorway.", "那比高速公路上的汽车还快。") },
      { text: t("150 s", "150 s"), why: t("That is slower than walking.", "那比步行还慢。") },
    ],
    reason: t("Running at about $7\\ \\mathrm{m/s}$: about **15 s**.", "以约 $7\\ \\mathrm{m/s}$ 的速度跑：约 **15 s**。"),
  },
  {
    q: t("About how high is the ceiling of a classroom above the floor?", "教室的高度约为多少？"),
    a: t("3 m", "3 m"),
    wrong: [
      { text: t("30 m", "30 m"), why: t("That is the height of a ten-storey building.", "那相当于十层楼高。") },
      { text: t("0.3 m", "0.3 m"), why: t("That is the length of a ruler.", "那只有一把直尺长。") },
    ],
    reason: t("One storey of a building is about **3 m**.", "一层楼约高 **3 m**。"),
  },
  {
    q: t("About how fast does a person ride a bicycle?", "人骑自行车的速度约为多少？"),
    a: t("5 m/s", "5 m/s"),
    wrong: [
      { text: t("50 m/s", "50 m/s"), why: t("That is as fast as a high-speed train.", "那和高铁一样快。") },
      { text: t("0.5 m/s", "0.5 m/s"), why: t("That is slower than walking.", "那比步行还慢。") },
    ],
    reason: t("About $18\\ \\mathrm{km/h}$: **5 m/s**.", "约 $18\\ \\mathrm{km/h}$：**5 m/s**。"),
  },
  {
    q: t("About what is the mass of a bottle holding 550 mL of mineral water?", "一瓶 550 mL 矿泉水的质量约为多少？"),
    a: t("550 g", "550 g"),
    wrong: [
      { text: t("55 g", "55 g"), why: t("1 mL of water has a mass of 1 g.", "1 mL 水的质量是 1 g。") },
      { text: t("5.5 kg", "5.5 kg"), why: t("That is the mass of a big bucket of water.", "那相当于一大桶水。") },
    ],
    reason: t("Water has $1\\ \\mathrm{g}$ per millilitre: about **550 g**.", "每毫升水的质量为 $1\\ \\mathrm{g}$：约 **550 g**。"),
  },
  {
    q: t("About what pressure does a student standing on both feet put on the floor?", "中学生双脚站立时对地面的压强约为多少？"),
    a: t("1.5 × 10⁴ Pa", "1.5 × 10⁴ Pa"),
    wrong: [
      {
        text: t("1.5 × 10² Pa", "1.5 × 10² Pa"),
        why: t("That is the pressure of a sheet of paper lying flat.", "那只是一张平放的纸对桌面的压强。"),
      },
      { text: t("1.5 × 10⁶ Pa", "1.5 × 10⁶ Pa"), why: t("That is the pressure under a nail point.", "那是钉尖下的压强量级。") },
    ],
    reason: t(
      "A weight of $500\\ \\mathrm{N}$ on about $0.035\\ \\mathrm{m^2}$ of soles: about **1.5 × 10⁴ Pa**.",
      "重 $500\\ \\mathrm{N}$，鞋底面积约 $0.035\\ \\mathrm{m^2}$：约 **1.5 × 10⁴ Pa**。",
    ),
  },
  {
    q: t("About how much does a physics textbook weigh?", "一本物理课本受到的重力约为多少？"),
    a: t("2 N", "2 N"),
    wrong: [
      { text: t("20 N", "20 N"), why: t("That is the weight of two kilograms.", "那是 2 kg 物体受到的重力。") },
      { text: t("0.2 N", "0.2 N"), why: t("That is the weight of twenty grams, a few sheets.", "那只是 20 g，几张纸的重力。") },
    ],
    reason: t("A textbook has a mass of about $200\\ \\mathrm{g}$: about **2 N**.", "课本的质量约为 $200\\ \\mathrm{g}$：约 **2 N**。"),
  },
];

const estimating: KnowledgePointDef = {
  id: "estimating-everyday-quantities",
  title: t("Estimating everyday quantities", "估测常见的物理量"),
  explanation: t(
    `To **estimate** a quantity, compare it with something you know well:

- lengths: your height about $1.6\\ \\mathrm{m}$, a storey $3\\ \\mathrm{m}$, a hand-span $18\\ \\mathrm{cm}$, a fingernail $1\\ \\mathrm{cm}$;
- speeds: walking $1.1\\ \\mathrm{m/s}$, cycling $5\\ \\mathrm{m/s}$;
- masses and weights: a student $50\\ \\mathrm{kg}$, two eggs $100\\ \\mathrm{g}$ weighing about $1\\ \\mathrm{N}$;
- times: a heartbeat $0.8\\ \\mathrm{s}$, a $100\\ \\mathrm{m}$ run $15\\ \\mathrm{s}$.

> **Watch out.** Check the unit as well as the number: the usual wrong options are ten times too big or too small.`,
    `**估测**一个量时，把它与熟悉的量作比较：

- 长度：自己的身高约 $1.6\\ \\mathrm{m}$，一层楼高 $3\\ \\mathrm{m}$，一拃 $18\\ \\mathrm{cm}$，指甲盖宽 $1\\ \\mathrm{cm}$；
- 速度：步行 $1.1\\ \\mathrm{m/s}$，骑自行车 $5\\ \\mathrm{m/s}$；
- 质量和重力：中学生 $50\\ \\mathrm{kg}$，两个鸡蛋 $100\\ \\mathrm{g}$、重约 $1\\ \\mathrm{N}$；
- 时间：心跳一次 $0.8\\ \\mathrm{s}$，跑 $100\\ \\mathrm{m}$ 约 $15\\ \\mathrm{s}$。

> **注意。** 既要看数值也要看单位：常见的错误选项往往大了或小了十倍。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      estimates,
      t(
        "Compare with a quantity you know well, such as your height or the weight of two eggs.",
        "与熟悉的量比较，如自己的身高或两个鸡蛋的重力。",
      ),
    ),
};

/** measurementErrorsMiddle teaches reading a ruler from any mark, averaging repeated readings, and estimating. */
export const measurementErrorsMiddle: TopicDef = {
  id: "errors-and-estimates-in-measuring-middle",
  title: t("Errors and Estimates in Measuring", "测量的误差与估测"),
  summary: t(
    "Measure from any mark of a ruler, average repeated readings after leaving out mistakes, and estimate everyday quantities.",
    "从刻度尺的任一刻度线量起，去掉错误数据后多次测量求平均值，估测常见的物理量。",
  ),
  strand: "mechanics",
  prerequisites: ["measuring-length-and-time"],
  encompasses: [],
  intro: t(
    `A ruler with a worn end is still a good ruler: start from any clear mark and subtract. Each reading goes to the smallest division and one estimated digit more, and that last digit is where the error lives.

No single reading is exact. Measure several times, throw out any reading that is plainly a mistake, and the mean of the rest is closer to the truth than any one of them.

And sometimes no ruler is needed at all: comparing with your own height, your stride or the weight of two eggs gives a quick estimate, good enough to catch an answer ten times too big.`,
    `零刻度线磨损的刻度尺照样能用：从任意一条清晰的刻度线量起，再相减就行。每个读数都读到分度值并估读一位，误差就出在这最后一位上。

任何一次读数都不是完全准确的。多测几次，去掉明显错误的读数，其余读数的平均值比任何一次都更接近真实值。

有时甚至不需要刻度尺：和自己的身高、步长、两个鸡蛋的重力比一比，就能很快估出大小，足以发现大了十倍的答案。`,
  ),
  knowledgePoints: [readingRuler, meanOfReadings, estimating],
};

// Relative motion

const pairs = [
  {
    a: ["car A", "汽车甲"],
    b: ["car B", "汽车乙"],
    va: 90,
    vb: 70,
    unit: "km/h",
    same: true,
    road: ["a straight motorway", "平直的高速公路上"],
  },
  {
    a: ["a passenger train", "一列客车"],
    b: ["a freight train", "一列货车"],
    va: 120,
    vb: 80,
    unit: "km/h",
    same: false,
    road: ["parallel tracks", "平行的铁轨上"],
  },
  {
    a: ["a runner", "一名跑步者"],
    b: ["a cyclist", "一名骑车人"],
    va: 5,
    vb: 8,
    unit: "m/s",
    same: true,
    road: ["a straight path", "平直的小路上"],
  },
  { a: ["boat A", "小船甲"], b: ["boat B", "小船乙"], va: 6, vb: 4, unit: "m/s", same: false, road: ["a still lake", "平静的湖面上"] },
  {
    a: ["a bus", "一辆公交车"],
    b: ["a car", "一辆小汽车"],
    va: 40,
    vb: 60,
    unit: "km/h",
    same: true,
    road: ["a straight street", "平直的街道上"],
  },
  {
    a: ["a high-speed train", "一列高铁"],
    b: ["a freight train", "一列货车"],
    va: 300,
    vb: 100,
    unit: "km/h",
    same: false,
    road: ["parallel tracks", "平行的铁轨上"],
  },
  {
    a: ["swimmer A", "游泳者甲"],
    b: ["swimmer B", "游泳者乙"],
    va: 1.2,
    vb: 1.5,
    unit: "m/s",
    same: true,
    road: ["neighbouring lanes of a pool", "泳池相邻的泳道中"],
  },
  {
    a: ["a lorry", "一辆卡车"],
    b: ["a van", "一辆面包车"],
    va: 72,
    vb: 54,
    unit: "km/h",
    same: false,
    road: ["a straight road", "平直的公路上"],
  },
  {
    a: ["lift A", "电梯甲"],
    b: ["lift B", "电梯乙"],
    va: 2,
    vb: 3,
    unit: "m/s",
    same: false,
    road: ["neighbouring shafts", "相邻的电梯井中"],
  },
  {
    a: ["jet A", "飞机甲"],
    b: ["jet B", "飞机乙"],
    va: 900,
    vb: 800,
    unit: "km/h",
    same: true,
    road: ["a straight course", "同一直线航线上"],
  },
  {
    a: ["skater A", "滑冰者甲"],
    b: ["skater B", "滑冰者乙"],
    va: 4,
    vb: 6,
    unit: "m/s",
    same: true,
    road: ["a straight stretch of ice", "平直的冰面上"],
  },
  {
    a: ["a motorbike", "一辆摩托车"],
    b: ["a car", "一辆汽车"],
    va: 15,
    vb: 25,
    unit: "m/s",
    same: false,
    road: ["a straight road", "平直的公路上"],
  },
] as const;

const relativeSpeed: KnowledgePointDef = {
  id: "speed-relative-to-another-body",
  title: t("Speed relative to a moving body", "相对于运动物体的速度"),
  explanation: t(
    `The speed of a body depends on the reference. For two bodies moving along one line, with speeds $v_1$ and $v_2$ relative to the ground, the speed of one relative to the other is

- $|v_1 - v_2|$ when they move in the **same direction**;
- $v_1 + v_2$ when they move in **opposite directions**.

Cars at $90$ and $70\\ \\mathrm{km/h}$ going the same way close or open their gap by $20\\ \\mathrm{km}$ each hour; going opposite ways, by $160\\ \\mathrm{km}$.

> **Watch out.** First decide whether the directions are the same or opposite; only then subtract or add.`,
    `物体的速度与所选的参照物有关。两个物体沿同一直线运动，相对于地面的速度分别为 $v_1$ 和 $v_2$，一个相对于另一个的速度为：

- **同向**运动时 $|v_1 - v_2|$；
- **相向**或背向运动时 $v_1 + v_2$。

速度为 $90$ 和 $70\\ \\mathrm{km/h}$ 的两辆车同向行驶，每小时间距变化 $20\\ \\mathrm{km}$；反向行驶，每小时变化 $160\\ \\mathrm{km}$。

> **注意。** 先判断方向相同还是相反，再决定相减还是相加。`,
  ),
  generate(rng) {
    const p = rng.cycle(pairs);
    const va = n(p.va);
    const vb = n(p.vb);
    const rel = p.same ? vb.sub(va).abs() : va.add(vb);
    const other = p.same ? va.add(vb) : vb.sub(va).abs();
    return quantityProblem({
      prompt: t(
        `On ${p.road[0]}, ${p.a[0]} moves at ${p.va} ${p.unit} and ${p.b[0]} at ${p.vb} ${p.unit}, ${p.same ? "in the same direction" : "in opposite directions"}, both relative to the ground. Taking ${p.a[0]} as the reference, how fast does ${p.b[0]} move?`,
        `在${p.road[1]}，${p.a[1]}以 ${p.va} ${p.unit} 的速度、${p.b[1]}以 ${p.vb} ${p.unit} 的速度${p.same ? "同向" : "相向"}运动（都相对于地面）。以${p.a[1]}为参照物，${p.b[1]}的速度是多少？`,
      ),
      answer: rel,
      unit: p.unit,
      mistakes: [
        {
          value: other,
          why: p.same
            ? t("They move the same way: subtract the speeds.", "它们同向运动，速度要相减。")
            : t("They move in opposite directions: add the speeds.", "它们反向运动，速度要相加。"),
        },
        {
          value: vb,
          why: t(
            "That is the speed relative to the ground, not relative to the other body.",
            "这是相对于地面的速度，不是相对于另一物体的速度。",
          ),
        },
      ],
      solution: withCheck(
        t(
          p.same
            ? `They move in the same direction, so the gap between them changes by the difference of the speeds: $|${p.vb} - ${p.va}| = ${qty(rel, p.unit)}$.`
            : `They move in opposite directions, so the gap between them changes by the sum of the speeds: $${p.va} + ${p.vb} = ${qty(rel, p.unit)}$.`,
          p.same
            ? `它们同向运动，间距变化的快慢等于速度之差：$|${p.vb} - ${p.va}| = ${qty(rel, p.unit)}$。`
            : `它们反向运动，间距变化的快慢等于速度之和：$${p.va} + ${p.vb} = ${qty(rel, p.unit)}$。`,
        ),
        t(
          `In one unit of time the two cover ${p.va} and ${p.vb}; the distance between them changes by ${show(rel)}. ✓`,
          `单位时间内两者分别通过 ${p.va} 和 ${p.vb}，它们之间的距离变化 ${show(rel)}。✓`,
        ),
      ),
    });
  },
};

const seenCats = {
  forwards: {
    name: t("moves forwards", "向前运动"),
    not: t(
      "A body seen to move forwards goes the same way as the observer, faster than the observer.",
      "看到物体向前运动，说明它与观察者同向且比观察者快。",
    ),
  },
  backwards: {
    name: t("moves backwards", "向后运动"),
    not: t(
      "A body seen to move backwards is slower than the observer going the same way, or comes the other way.",
      "看到物体向后运动，说明它与观察者同向但较慢，或者与观察者反向。",
    ),
  },
  still: {
    name: t("stays still", "静止不动"),
    not: t(
      "A body seen to stay still moves with the observer, same speed and same direction.",
      "看到物体静止，说明它与观察者速度大小和方向都相同。",
    ),
  },
} as const;

const seenCases: readonly Case<keyof typeof seenCats>[] = [
  {
    q: t(
      "A passenger sits in a train at 100 km/h. A train on the next track overtakes it at 150 km/h. To the passenger, how does the faster train move?",
      "乘客坐在速度为 100 km/h 的列车上，邻轨一列 150 km/h 的列车超过了它。乘客看到那列快车怎样运动？",
    ),
    k: "forwards",
    reason: t(
      "It goes the same way faster, pulling ahead by 50 km/h: it **moves forwards**.",
      "它同向且更快，以 50 km/h 向前拉开距离：**向前运动**。",
    ),
  },
  {
    q: t(
      "A cyclist riding at 5 m/s is overtaken by a car at 15 m/s. To the cyclist, how does the car move?",
      "以 5 m/s 骑行的人被 15 m/s 的汽车超过。骑车人看到汽车怎样运动？",
    ),
    k: "forwards",
    reason: t("The car goes the same way 10 m/s faster: it **moves forwards**.", "汽车同向且快 10 m/s：**向前运动**。"),
  },
  {
    q: t(
      "A driver at 60 km/h watches a car ahead driving the same way at 80 km/h. To the driver, how does that car move?",
      "以 60 km/h 行驶的司机看前方同向行驶、速度为 80 km/h 的汽车。司机看到那辆车怎样运动？",
    ),
    k: "forwards",
    reason: t("It pulls away at 20 km/h: it **moves forwards**.", "它以 20 km/h 拉开距离：**向前运动**。"),
  },
  {
    q: t(
      "A jogger at 2 m/s watches a runner ahead going the same way at 4 m/s. To the jogger, how does the runner move?",
      "以 2 m/s 慢跑的人看前方同向、速度为 4 m/s 的跑步者。慢跑者看到他怎样运动？",
    ),
    k: "forwards",
    reason: t("The runner is faster in the same direction: he **moves forwards**.", "跑步者同向且更快：**向前运动**。"),
  },
  {
    q: t(
      "A passenger in a moving train looks at the trees beside the track. How do the trees move, to the passenger?",
      "坐在行驶列车上的乘客看铁路旁的树。乘客看到树怎样运动？",
    ),
    k: "backwards",
    reason: t("The passenger passes them, so they **move backwards**.", "乘客从树旁经过，所以树**向后运动**。"),
  },
  {
    q: t(
      "A passenger in a train at 150 km/h passes a train on the next track going the same way at 100 km/h. To the passenger, how does the slower train move?",
      "乘客坐在 150 km/h 的列车上，超过邻轨同向行驶、速度为 100 km/h 的列车。乘客看到那列慢车怎样运动？",
    ),
    k: "backwards",
    reason: t("It falls behind at 50 km/h: it **moves backwards**.", "它以 50 km/h 落后：**向后运动**。"),
  },
  {
    q: t(
      "A driver sees a lorry coming towards her on the other side of the road. To the driver, how does the lorry move?",
      "司机看到对面车道迎面驶来一辆卡车。司机看到卡车怎样运动？",
    ),
    k: "backwards",
    reason: t("It comes from ahead and goes past behind her: it **moves backwards**.", "它从前方驶来，经过后到了她身后：**向后运动**。"),
  },
  {
    q: t(
      "A cyclist at 5 m/s passes a pedestrian walking the same way at 1 m/s. To the cyclist, how does the pedestrian move?",
      "以 5 m/s 骑行的人超过同向步行、速度为 1 m/s 的行人。骑车人看到行人怎样运动？",
    ),
    k: "backwards",
    reason: t("The pedestrian falls behind at 4 m/s: he **moves backwards**.", "行人以 4 m/s 落后：**向后运动**。"),
  },
  {
    q: t(
      "A passenger sits in a moving coach and looks at the passenger in the next seat. How does the neighbour move, to her?",
      "乘客坐在行驶的大客车里，看邻座的乘客。她看到邻座乘客怎样运动？",
    ),
    k: "still",
    reason: t("They move together with the coach: the neighbour **stays still**.", "两人随车一起运动：邻座乘客**静止不动**。"),
  },
  {
    q: t(
      "A lorry drives beside a car in the next lane at exactly the same speed. To the car's driver, how does the lorry move?",
      "一辆卡车在相邻车道上与小汽车以完全相同的速度并排行驶。小汽车司机看到卡车怎样运动？",
    ),
    k: "still",
    reason: t("Same speed and same direction: the lorry **stays still**.", "速度大小和方向都相同：卡车**静止不动**。"),
  },
  {
    q: t(
      "A driver glances at the rear-view mirror of his moving car. How does the mirror move, to him?",
      "司机看一眼行驶汽车的后视镜。他看到后视镜怎样运动？",
    ),
    k: "still",
    reason: t("The mirror is fixed to the car he sits in: it **stays still**.", "后视镜固定在他乘坐的车上：**静止不动**。"),
  },
  {
    q: t(
      "A drone films a cyclist, flying alongside her at her speed. To the cyclist, how does the drone move?",
      "一架无人机与骑车人以相同速度并排飞行，为她拍摄。骑车人看到无人机怎样运动？",
    ),
    k: "still",
    reason: t("It keeps its place beside her: it **stays still**.", "它始终在她身旁同一位置：**静止不动**。"),
  },
];

const seenFromMoving: KnowledgePointDef = {
  id: "motion-seen-from-a-moving-body",
  title: t("Motion seen from a moving body", "从运动物体上看到的运动"),
  explanation: t(
    `An observer who moves sees other bodies move relative to **himself**. Compare their velocities with his:

- same direction and **faster**: the body is seen to move **forwards**;
- same direction and **slower**, or the **opposite** direction: it is seen to move **backwards**;
- same direction and **same speed**: it is seen to **stay still**.

That is why trees by the track seem to run backwards, and a train overtaken by yours seems to go backwards though it is moving forwards over the ground.

> **Watch out.** "Backwards" here is relative to the observer: the slower train still moves forwards over the ground.`,
    `运动的观察者看到的是其他物体相对于**自己**的运动。把它们的速度与自己的比较：

- 同向且**更快**：看到它**向前运动**；
- 同向但**更慢**，或者**反向**：看到它**向后运动**；
- 同向且**速度相同**：看到它**静止不动**。

所以坐在车里看到路边的树向后跑；你的列车超过另一列车时，它看起来在后退，其实它相对于地面仍在前进。

> **注意。** 这里的"向后"是相对于观察者而言的：较慢的列车相对于地面仍在向前运动。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      seenCats,
      seenCases,
      t("Compare the body's speed and direction with the observer's.", "把物体的速度大小和方向与观察者的比较。"),
    ),
};

const walkways = [
  { kind: "times", t1: 60, t2: 40 },
  { kind: "with", L: 30, v1: 1, v2: 0.5 },
  { kind: "against", L: 40, v1: 1.5, v2: 0.5 },
  { kind: "times", t1: 30, t2: 20 },
  { kind: "with", L: 24, v1: 1.2, v2: 0.8 },
  { kind: "against", L: 36, v1: 2, v2: 0.5 },
  { kind: "times", t1: 90, t2: 60 },
  { kind: "with", L: 45, v1: 1, v2: 0.5 },
  { kind: "against", L: 30, v1: 1.6, v2: 0.6 },
  { kind: "times", t1: 45, t2: 30 },
  { kind: "with", L: 60, v1: 1.5, v2: 1 },
  { kind: "against", L: 50, v1: 1.5, v2: 1 },
] as const;

const walkway: KnowledgePointDef = {
  id: "walking-on-a-moving-walkway",
  title: t("Walking on a moving walkway", "在运动的扶梯上行走"),
  explanation: t(
    `A person walking on an escalator or a moving walkway has a speed **relative to the ground** made of two parts: her walking speed $v_1$ relative to the walkway, and the walkway's speed $v_2$.

- walking **with** the walkway: $v = v_1 + v_2$, so $t = \\dfrac{L}{v_1 + v_2}$;
- walking **against** it: $v = v_1 - v_2$.

If standing still on it takes $t_1$ and walking on it while it is stopped takes $t_2$, then $v_2 = \\frac{L}{t_1}$, $v_1 = \\frac{L}{t_2}$, and walking on the moving walkway takes
$$t = \\frac{L}{\\frac{L}{t_1} + \\frac{L}{t_2}} = \\frac{t_1 t_2}{t_1 + t_2}.$$

> **Watch out.** Add speeds, not times: the time is less than either $t_1$ or $t_2$, never their mean.`,
    `人在自动扶梯或自动人行道上行走，相对于**地面**的速度由两部分组成：人相对于扶梯的速度 $v_1$，以及扶梯的速度 $v_2$。

- 顺着扶梯方向走：$v = v_1 + v_2$，所以 $t = \\dfrac{L}{v_1 + v_2}$；
- 逆着扶梯方向走：$v = v_1 - v_2$。

如果站在运行的扶梯上不动需要 $t_1$，扶梯不动时人走上去需要 $t_2$，则 $v_2 = \\frac{L}{t_1}$，$v_1 = \\frac{L}{t_2}$，人在运行的扶梯上走上去需要
$$t = \\frac{L}{\\frac{L}{t_1} + \\frac{L}{t_2}} = \\frac{t_1 t_2}{t_1 + t_2}$$

> **注意。** 要把速度相加，而不是把时间相加：所用时间比 $t_1$、$t_2$ 都短，不是它们的平均值。`,
  ),
  generate(rng) {
    const w = rng.cycle(walkways);
    if (w.kind === "times") {
      const time = n(w.t1 * w.t2).div(n(w.t1 + w.t2));
      return quantityProblem({
        prompt: t(
          `Standing still on a moving escalator, a girl is carried from the bottom to the top in ${w.t1} s. With the escalator stopped, she walks up it in ${w.t2} s. How long does she take to walk up the moving escalator at the same pace?`,
          `小红站在运行的自动扶梯上不动，从底部到顶部用时 ${w.t1} s；扶梯停止时，她沿扶梯走上去用时 ${w.t2} s。如果她以同样的快慢在运行的扶梯上向上走，需要多长时间？`,
        ),
        answer: time,
        unit: "s",
        mistakes: [
          { value: n(w.t1 + w.t2).div(n(2)), why: t("Do not average the times: add the speeds.", "不能把时间取平均值，要把速度相加。") },
          { value: n(w.t1 - w.t2), why: t("Subtracting the times has no meaning: add the speeds.", "时间相减没有意义，要把速度相加。") },
        ],
        solution: withCheck(
          t(
            `Let the escalator be $L$ long. Its speed is $\\frac{L}{${w.t1}}$ and hers $\\frac{L}{${w.t2}}$; together $\\frac{L}{${w.t1}} + \\frac{L}{${w.t2}}$, so $t = \\frac{${w.t1} \\times ${w.t2}}{${w.t1} + ${w.t2}} = ${qty(time, "s")}$.`,
            `设扶梯长 $L$。扶梯速度为 $\\frac{L}{${w.t1}}$，人的速度为 $\\frac{L}{${w.t2}}$，合起来为 $\\frac{L}{${w.t1}} + \\frac{L}{${w.t2}}$，所以 $t = \\frac{${w.t1} \\times ${w.t2}}{${w.t1} + ${w.t2}} = ${qty(time, "s")}$。`,
          ),
          t(
            `In ${show(time)} s the escalator carries her $\\frac{${show(time)}}{${w.t1}}$ of the way and her legs $\\frac{${show(time)}}{${w.t2}}$; together $1$. ✓`,
            `${show(time)} s 内扶梯把她送了全程的 $\\frac{${show(time)}}{${w.t1}}$，她自己走了 $\\frac{${show(time)}}{${w.t2}}$，合起来正好是 $1$。✓`,
          ),
        ),
      });
    }
    const L = n(w.L);
    const v1 = n(w.v1);
    const v2 = n(w.v2);
    const v = w.kind === "with" ? v1.add(v2) : v1.sub(v2);
    const time = L.div(v);
    const wrongV = w.kind === "with" ? v1.sub(v2) : v1.add(v2);
    return quantityProblem({
      prompt: t(
        `A moving walkway ${w.L} m long runs at ${w.v2} m/s. A man walks along it at ${w.v1} m/s relative to the walkway, ${w.kind === "with" ? "in the direction it moves" : "against its motion"}. How long does he take to go from one end to the other?`,
        `一条长 ${w.L} m 的自动人行道以 ${w.v2} m/s 的速度运行。一个人相对于人行道以 ${w.v1} m/s 的速度${w.kind === "with" ? "顺着" : "逆着"}它的运行方向行走。他从一端走到另一端需要多长时间？`,
      ),
      answer: time,
      unit: "s",
      mistakes: [
        {
          value: L.div(wrongV),
          why:
            w.kind === "with"
              ? t("Walking with the walkway, the speeds add.", "顺着运行方向走，速度要相加。")
              : t(
                  "Walking against the walkway, it carries him back: subtract its speed.",
                  "逆着运行方向走，人行道把他往回带，速度要相减。",
                ),
        },
        { value: L.div(v1), why: t("That ignores the walkway's own motion.", "这没有考虑人行道自身的运动。") },
      ],
      solution: withCheck(
        t(
          `Relative to the ground he moves at $${w.v1} ${w.kind === "with" ? "+" : "-"} ${w.v2} = ${qty(v, "m/s")}$, so $t = \\frac{${w.L}}{${show(v)}} = ${qty(time, "s")}$.`,
          `他相对于地面的速度为 $${w.v1} ${w.kind === "with" ? "+" : "-"} ${w.v2} = ${qty(v, "m/s")}$，所以 $t = \\frac{${w.L}}{${show(v)}} = ${qty(time, "s")}$。`,
        ),
        t(
          `$${show(v)} \\times ${show(time)} = ${w.L}\\ \\mathrm{m}$, the length of the walkway. ✓`,
          `$${show(v)} \\times ${show(time)} = ${w.L}\\ \\mathrm{m}$，正是人行道的长度。✓`,
        ),
      ),
    });
  },
};

/** relativeMotionMiddle teaches speeds relative to a moving body, how motion looks from one, and walking on a moving walkway. */
export const relativeMotionMiddle: TopicDef = {
  id: "relative-motion-middle",
  title: t("Relative Motion", "运动的相对性"),
  summary: t(
    "Find the speed of one body relative to another, say how a body looks from a moving one, and time a walk on a moving walkway.",
    "求一个物体相对于另一个物体的速度，判断从运动物体上看到的运动，计算在运动的扶梯上行走的时间。",
  ),
  strand: "mechanics",
  prerequisites: ["speed-and-uniform-motion"],
  encompasses: [],
  intro: t(
    `Sit in a train that is overtaking another, and the other train seems to slide backwards, though both are racing forwards over the ground. Motion depends on who is watching.

For bodies moving along one line, the speed of one relative to the other is the difference of their speeds when they go the same way and the sum when they go opposite ways. The same rule explains why trees run backwards past a car window, and why walking up a moving escalator is so quick.

In this lesson we find relative speeds, decide how a body looks from a moving one, and time a walk on a moving walkway.`,
    `坐在正在超车的列车上，会觉得被超的列车在向后退，其实两列车相对于地面都在飞速前进。运动的描述取决于谁在观察。

沿同一直线运动的两个物体，同向时一个相对于另一个的速度是速度之差，反向时是速度之和。同一条规律还说明了为什么车窗外的树向后跑，为什么在运行的扶梯上往上走那么快。

这节课求相对速度，判断从运动物体上看到的运动，并计算在运动的扶梯上行走的时间。`,
  ),
  knowledgePoints: [relativeSpeed, seenFromMoving, walkway],
};

// Average speed over several stages

const halfMovers = [
  ["a cyclist", "一名骑车人"],
  ["a car", "一辆汽车"],
  ["a runner", "一名跑步者"],
  ["a boat", "一艘小船"],
  ["a bus", "一辆公交车"],
  ["a walker", "一名步行者"],
] as const;

const equalDistances = [
  { v1: 4, v2: 6, unit: "m/s" },
  { v1: 30, v2: 60, unit: "km/h" },
  { v1: 2, v2: 3, unit: "m/s" },
  { v1: 6, v2: 12, unit: "m/s" },
  { v1: 40, v2: 60, unit: "km/h" },
  { v1: 1, v2: 1.5, unit: "m/s" },
  { v1: 10, v2: 15, unit: "m/s" },
  { v1: 60, v2: 90, unit: "km/h" },
  { v1: 3, v2: 6, unit: "m/s" },
  { v1: 5, v2: 20, unit: "m/s" },
  { v1: 20, v2: 30, unit: "km/h" },
  { v1: 8, v2: 12, unit: "m/s" },
] as const;

const halfDistance: KnowledgePointDef = {
  id: "average-speed-over-equal-distances",
  title: t("Two halves of the distance", "前后两半路程"),
  explanation: t(
    `Average speed is **total distance over total time**, never the mean of the speeds. When a body covers the first half of a distance $s$ at $v_1$ and the second half at $v_2$:
$$t = \\frac{s/2}{v_1} + \\frac{s/2}{v_2}, \\qquad v = \\frac{s}{t} = \\frac{2 v_1 v_2}{v_1 + v_2}.$$
Half a journey at $4\\ \\mathrm{m/s}$ and half at $6\\ \\mathrm{m/s}$ averages $\\frac{2 \\times 4 \\times 6}{10} = 4.8\\ \\mathrm{m/s}$, less than $5\\ \\mathrm{m/s}$: the slow half takes longer.

> **Watch out.** $\\frac{v_1 + v_2}{2}$ is wrong here: the body spends more time at the lower speed.`,
    `平均速度等于**总路程除以总时间**，而不是速度的平均值。物体以 $v_1$ 通过路程 $s$ 的前一半，以 $v_2$ 通过后一半：
$$t = \\frac{s/2}{v_1} + \\frac{s/2}{v_2},\\qquad v = \\frac{s}{t} = \\frac{2 v_1 v_2}{v_1 + v_2}$$
前一半路程 $4\\ \\mathrm{m/s}$、后一半 $6\\ \\mathrm{m/s}$，平均速度为 $\\frac{2 \\times 4 \\times 6}{10} = 4.8\\ \\mathrm{m/s}$，小于 $5\\ \\mathrm{m/s}$：慢的那一半用时更长。

> **注意。** 这里不能用 $\\frac{v_1 + v_2}{2}$：物体以较小速度运动的时间更长。`,
  ),
  generate(rng) {
    const c = rng.cycle(equalDistances);
    const who = halfMovers[(c.v1 + c.v2) % halfMovers.length] ?? halfMovers[0];
    const v1 = n(c.v1);
    const v2 = n(c.v2);
    const v = n(2).mul(v1).mul(v2).div(v1.add(v2));
    return quantityProblem({
      prompt: t(
        `${who[0][0]?.toUpperCase()}${who[0].slice(1)} covers the first half of a journey at ${c.v1} ${c.unit} and the second half of the distance at ${c.v2} ${c.unit}. What is the average speed over the whole journey?`,
        `${who[1]}以 ${c.v1} ${c.unit} 的速度通过全程的前一半路程，以 ${c.v2} ${c.unit} 的速度通过后一半路程。全程的平均速度是多少？`,
      ),
      answer: v,
      unit: c.unit,
      mistakes: [
        {
          value: v1.add(v2).div(n(2)),
          why: t(
            "Average speed is total distance over total time, not the mean of the two speeds.",
            "平均速度是总路程除以总时间，不是两个速度的平均值。",
          ),
        },
        { value: v1.add(v2), why: t("Speeds of two stages do not add.", "两段的速度不能相加。") },
      ],
      solution: withCheck(
        t(
          `Let each half be $s$. The times are $\\frac{s}{${c.v1}}$ and $\\frac{s}{${c.v2}}$, so $v = \\frac{2s}{\\frac{s}{${c.v1}} + \\frac{s}{${c.v2}}} = \\frac{2 \\times ${c.v1} \\times ${c.v2}}{${c.v1} + ${c.v2}} ${approx(v)} ${qty(v, c.unit)}$.`,
          `设每一半路程为 $s$，所用时间分别为 $\\frac{s}{${c.v1}}$ 和 $\\frac{s}{${c.v2}}$，所以 $v = \\frac{2s}{\\frac{s}{${c.v1}} + \\frac{s}{${c.v2}}} = \\frac{2 \\times ${c.v1} \\times ${c.v2}}{${c.v1} + ${c.v2}} ${approx(v)} ${qty(v, c.unit)}$。`,
        ),
        t(
          `The answer lies between ${c.v1} and ${c.v2}, nearer the slower speed, at which more time is spent. ✓`,
          `结果在 ${c.v1} 和 ${c.v2} 之间，且更接近较小的速度，因为以它运动的时间更长。✓`,
        ),
      ),
    });
  },
};

const equalTimes = [
  { v1: 4, v2: 8, unit: "m/s" },
  { v1: 30, v2: 50, unit: "km/h" },
  { v1: 2, v2: 5, unit: "m/s" },
  { v1: 6, v2: 10, unit: "m/s" },
  { v1: 40, v2: 80, unit: "km/h" },
  { v1: 1, v2: 2, unit: "m/s" },
  { v1: 12, v2: 18, unit: "m/s" },
  { v1: 60, v2: 100, unit: "km/h" },
  { v1: 3, v2: 9, unit: "m/s" },
  { v1: 5, v2: 15, unit: "m/s" },
  { v1: 20, v2: 60, unit: "km/h" },
  { v1: 7, v2: 9, unit: "m/s" },
] as const;

const halfTime: KnowledgePointDef = {
  id: "average-speed-over-equal-times",
  title: t("Two halves of the time", "前后两半时间"),
  explanation: t(
    `When a body moves at $v_1$ for the first half of the time $t$ and at $v_2$ for the second half, the distances are $v_1 \\frac{t}{2}$ and $v_2 \\frac{t}{2}$, so
$$v = \\frac{v_1 \\frac{t}{2} + v_2 \\frac{t}{2}}{t} = \\frac{v_1 + v_2}{2}.$$
Only for **equal times** is the average speed the mean of the speeds. For equal distances it is $\\frac{2 v_1 v_2}{v_1 + v_2}$, which is smaller.

> **Watch out.** Read whether the halves are halves of the **time** or of the **distance**: the two give different answers.`,
    `物体在前一半时间内以 $v_1$ 运动，后一半时间内以 $v_2$ 运动，两段路程为 $v_1 \\frac{t}{2}$ 和 $v_2 \\frac{t}{2}$，所以
$$v = \\frac{v_1 \\frac{t}{2} + v_2 \\frac{t}{2}}{t} = \\frac{v_1 + v_2}{2}$$
只有**时间相等**时，平均速度才等于两个速度的平均值。路程相等时平均速度为 $\\frac{2 v_1 v_2}{v_1 + v_2}$，比它小。

> **注意。** 看清楚是一半**时间**还是一半**路程**：两种情况的结果不同。`,
  ),
  generate(rng) {
    const c = rng.cycle(equalTimes);
    const who = halfMovers[(c.v1 + c.v2 + 1) % halfMovers.length] ?? halfMovers[0];
    const v1 = n(c.v1);
    const v2 = n(c.v2);
    const v = v1.add(v2).div(n(2));
    return quantityProblem({
      prompt: t(
        `${who[0][0]?.toUpperCase()}${who[0].slice(1)} moves at ${c.v1} ${c.unit} for the first half of the time of a journey and at ${c.v2} ${c.unit} for the second half of the time. What is the average speed over the whole journey?`,
        `${who[1]}在全程的前一半时间内以 ${c.v1} ${c.unit} 的速度运动，后一半时间内以 ${c.v2} ${c.unit} 的速度运动。全程的平均速度是多少？`,
      ),
      answer: v,
      unit: c.unit,
      mistakes: [
        {
          value: n(2).mul(v1).mul(v2).div(v1.add(v2)),
          why: t(
            "That formula is for equal halves of the distance; here the times are equal.",
            "那是前后路程相等时的公式，这里是时间相等。",
          ),
        },
        { value: v1.add(v2), why: t("Divide the total distance by the total time.", "要用总路程除以总时间。") },
      ],
      solution: withCheck(
        t(
          `In each half of the time $\\frac{t}{2}$ the distances are $${c.v1} \\cdot \\frac{t}{2}$ and $${c.v2} \\cdot \\frac{t}{2}$, so $v = \\frac{${c.v1} + ${c.v2}}{2} = ${qty(v, c.unit)}$.`,
          `前后各 $\\frac{t}{2}$ 内通过的路程为 $${c.v1} \\cdot \\frac{t}{2}$ 和 $${c.v2} \\cdot \\frac{t}{2}$，所以 $v = \\frac{${c.v1} + ${c.v2}}{2} = ${qty(v, c.unit)}$。`,
        ),
        t(
          `Equal times at the two speeds put the average exactly halfway between ${c.v1} and ${c.v2}. ✓`,
          `以两个速度运动的时间相等，所以平均速度正好在 ${c.v1} 和 ${c.v2} 的正中间。✓`,
        ),
      ),
    });
  },
};

const secondHalves = [
  { v: 4, v1: 3, d: 1200, unit: "m/s", who: ["a runner", "一名跑步者"], dUnit: "m" },
  { v: 4.8, v1: 4, d: 2400, unit: "m/s", who: ["a cyclist", "一名骑车人"], dUnit: "m" },
  { v: 8, v1: 6, d: 4800, unit: "m/s", who: ["a cyclist", "一名骑车人"], dUnit: "m" },
  { v: 48, v1: 40, d: 120, unit: "km/h", who: ["a car", "一辆汽车"], dUnit: "km" },
  { v: 24, v1: 20, d: 60, unit: "km/h", who: ["a boat", "一艘船"], dUnit: "km" },
  { v: 12, v1: 10, d: 3000, unit: "m/s", who: ["a skater", "一名滑冰者"], dUnit: "m" },
  { v: 72, v1: 60, d: 180, unit: "km/h", who: ["a coach", "一辆大客车"], dUnit: "km" },
  { v: 40, v1: 30, d: 90, unit: "km/h", who: ["a lorry", "一辆卡车"], dUnit: "km" },
  { v: 2.4, v1: 2, d: 600, unit: "m/s", who: ["a walker", "一名步行者"], dUnit: "m" },
  { v: 9.6, v1: 8, d: 1920, unit: "m/s", who: ["a motorbike", "一辆摩托车"], dUnit: "m" },
  { v: 60, v1: 50, d: 150, unit: "km/h", who: ["a bus", "一辆公交车"], dUnit: "km" },
  { v: 6, v1: 5, d: 1500, unit: "m/s", who: ["a rower", "一名划艇运动员"], dUnit: "m" },
] as const;

const secondHalf: KnowledgePointDef = {
  id: "speed-needed-for-the-second-half",
  title: t("The speed needed for the second half", "后半程需要的速度"),
  explanation: t(
    `To reach a planned average speed $v$ over a distance $s$, the whole journey must take $t = \\frac{s}{v}$. If the first half took $t_1 = \\frac{s/2}{v_1}$, the second half has $t_2 = t - t_1$ left, and needs
$$v_2 = \\frac{s/2}{t_2}.$$
Work with **times**: a runner who averages $3\\ \\mathrm{m/s}$ over the first $600\\ \\mathrm{m}$ of $1200\\ \\mathrm{m}$ has used $200\\ \\mathrm{s}$ of the $300\\ \\mathrm{s}$ allowed, so must cover $600\\ \\mathrm{m}$ in $100\\ \\mathrm{s}$: $6\\ \\mathrm{m/s}$.

> **Watch out.** "Make up the shortfall" by $2v - v_1$ is wrong: the slow first half used more than half the time.`,
    `要在路程 $s$ 上达到计划的平均速度 $v$，全程用时应为 $t = \\frac{s}{v}$。前一半路程已用时 $t_1 = \\frac{s/2}{v_1}$，后一半只剩 $t_2 = t - t_1$，需要的速度为
$$v_2 = \\frac{s/2}{t_2}$$
要用**时间**来算：跑 $1200\\ \\mathrm{m}$，前 $600\\ \\mathrm{m}$ 平均 $3\\ \\mathrm{m/s}$，已用去计划 $300\\ \\mathrm{s}$ 中的 $200\\ \\mathrm{s}$，剩下 $600\\ \\mathrm{m}$ 只有 $100\\ \\mathrm{s}$：需要 $6\\ \\mathrm{m/s}$。

> **注意。** 用 $2v - v_1$ "补回差额"是错的：较慢的前半程已经用去了一半以上的时间。`,
  ),
  generate(rng) {
    const c = rng.cycle(secondHalves);
    const v = n(c.v);
    const v1 = n(c.v1);
    const d = n(c.d);
    const tUnit = c.dUnit === "km" ? "h" : "s";
    const total = d.div(v);
    const t1 = d.div(n(2)).div(v1);
    const t2 = total.sub(t1);
    const v2 = d.div(n(2)).div(t2);
    return quantityProblem({
      prompt: t(
        `${c.who[0][0]?.toUpperCase()}${c.who[0].slice(1)} plans to cover ${c.d} ${c.dUnit} at an average speed of ${c.v} ${c.unit}, but covers the first half of the distance at only ${c.v1} ${c.unit}. At what speed must the second half be covered to keep to the plan?`,
        `${c.who[1]}计划以 ${c.v} ${c.unit} 的平均速度通过 ${c.d} ${c.dUnit}，但前一半路程的速度只有 ${c.v1} ${c.unit}。要按计划完成，后一半路程的速度应为多少？`,
      ),
      answer: v2,
      unit: c.unit,
      mistakes: [
        {
          value: n(2).mul(v).sub(v1),
          why: t(
            "Speeds cannot be made up like marks: the slow half used more than half the time.",
            "速度不能像分数那样补差：较慢的前半程用去了一半以上的时间。",
          ),
        },
        { value: v, why: t("The second half must be faster than the planned average.", "后半程必须比计划的平均速度快。") },
      ],
      solution: withCheck(
        t(
          `The plan allows $\\frac{${c.d}}{${c.v}} = ${show(total)}\\ \\mathrm{${tUnit}}$. The first half took $\\frac{${show(d.div(n(2)))}}{${c.v1}} = ${show(t1)}\\ \\mathrm{${tUnit}}$, leaving $${show(t2)}\\ \\mathrm{${tUnit}}$, so $v_2 = \\frac{${show(d.div(n(2)))}}{${show(t2)}} = ${qty(v2, c.unit)}$.`,
          `计划用时 $\\frac{${c.d}}{${c.v}} = ${show(total)}\\ \\mathrm{${tUnit}}$。前一半用时 $\\frac{${show(d.div(n(2)))}}{${c.v1}} = ${show(t1)}\\ \\mathrm{${tUnit}}$，还剩 $${show(t2)}\\ \\mathrm{${tUnit}}$，所以 $v_2 = \\frac{${show(d.div(n(2)))}}{${show(t2)}} = ${qty(v2, c.unit)}$。`,
        ),
        t(
          `$\\frac{2 \\times ${c.v1} \\times ${show(v2)}}{${c.v1} + ${show(v2)}} = ${c.v}$, the planned average. ✓`,
          `$\\frac{2 \\times ${c.v1} \\times ${show(v2)}}{${c.v1} + ${show(v2)}} = ${c.v}$，正是计划的平均速度。✓`,
        ),
      ),
    });
  },
};

/** averageSpeedStagesMiddle teaches the average speed over halves of the distance or the time, and the speed a second half needs. */
export const averageSpeedStagesMiddle: TopicDef = {
  id: "average-speed-over-stages-middle",
  title: t("Average Speed over Several Stages", "多段运动的平均速度"),
  summary: t(
    "Find the average speed over two halves of a distance or of a time, and the speed the second half needs to keep to a plan.",
    "求前后两半路程或两半时间的平均速度，以及为完成计划后半程需要的速度。",
  ),
  strand: "mechanics",
  prerequisites: ["measuring-average-speed"],
  encompasses: [],
  intro: t(
    `Drive halfway at $30\\ \\mathrm{km/h}$ and halfway at $60\\ \\mathrm{km/h}$: is the average $45\\ \\mathrm{km/h}$? It is not. The slow half takes twice as long, and the average is $40\\ \\mathrm{km/h}$.

The rule that never fails is the definition: average speed is the total distance divided by the total time. Halves of the time give the mean of the speeds; halves of the distance give less.

In this lesson we work out both cases, and find how fast the second half must go to make up for a slow start.`,
    `一段路，前一半以 $30\\ \\mathrm{km/h}$ 行驶，后一半以 $60\\ \\mathrm{km/h}$ 行驶，平均速度是 $45\\ \\mathrm{km/h}$ 吗？不是。慢的一半用的时间是快的一半的两倍，平均速度是 $40\\ \\mathrm{km/h}$。

永远可靠的是定义：平均速度等于总路程除以总时间。前后两半时间，平均速度是两个速度的平均值；前后两半路程，平均速度比它小。

这节课分别计算这两种情况，并求出开头慢了之后，后半程要多快才能赶上计划。`,
  ),
  knowledgePoints: [halfDistance, halfTime, secondHalf],
};

// Meeting and catching up

const meetings = [
  { d: 300, v1: 4, v2: 6, du: "m", vu: "m/s", tu: "s", a: ["Xiaoming", "小明"], b: ["Xiaohong", "小红"], how: ["walk", "走"] },
  { d: 240, v1: 70, v2: 50, du: "km", vu: "km/h", tu: "h", a: ["a coach", "一辆客车"], b: ["a lorry", "一辆货车"], how: ["drive", "行驶"] },
  {
    d: 900,
    v1: 5,
    v2: 4,
    du: "m",
    vu: "m/s",
    tu: "s",
    a: ["a cyclist", "一名骑车人"],
    b: ["a runner", "一名跑步者"],
    how: ["set off", "出发"],
  },
  { d: 540, v1: 100, v2: 80, du: "km", vu: "km/h", tu: "h", a: ["a car", "一辆汽车"], b: ["a van", "一辆面包车"], how: ["drive", "行驶"] },
  { d: 120, v1: 1.5, v2: 1, du: "m", vu: "m/s", tu: "s", a: ["a boy", "一个男孩"], b: ["his father", "他的父亲"], how: ["walk", "走"] },
  {
    d: 1800,
    v1: 250,
    v2: 200,
    du: "km",
    vu: "km/h",
    tu: "h",
    a: ["a high-speed train", "一列高铁"],
    b: ["an express train", "一列快车"],
    how: ["travel", "行驶"],
  },
  {
    d: 2000,
    v1: 6,
    v2: 4,
    du: "m",
    vu: "m/s",
    tu: "s",
    a: ["a skater", "一名滑冰者"],
    b: ["a skier", "一名滑雪者"],
    how: ["set off", "出发"],
  },
  {
    d: 150,
    v1: 40,
    v2: 35,
    du: "km",
    vu: "km/h",
    tu: "h",
    a: ["a bus", "一辆公交车"],
    b: ["a tractor", "一辆拖拉机"],
    how: ["set off", "出发"],
  },
  { d: 450, v1: 2, v2: 1, du: "m", vu: "m/s", tu: "s", a: ["a girl", "一个女孩"], b: ["her friend", "她的朋友"], how: ["walk", "走"] },
  { d: 1200, v1: 7, v2: 5, du: "m", vu: "m/s", tu: "s", a: ["boat A", "小船甲"], b: ["boat B", "小船乙"], how: ["sail", "划行"] },
  {
    d: 360,
    v1: 90,
    v2: 30,
    du: "km",
    vu: "km/h",
    tu: "h",
    a: ["a car", "一辆汽车"],
    b: ["a cyclist", "一名骑车人"],
    how: ["set off", "出发"],
  },
  { d: 640, v1: 5, v2: 3, du: "m", vu: "m/s", tu: "s", a: ["a dog", "一只狗"], b: ["its owner", "它的主人"], how: ["run", "跑"] },
] as const;

const timeToMeet: KnowledgePointDef = {
  id: "time-to-meet",
  title: t("Time to meet", "相遇时间"),
  explanation: t(
    `Two bodies $d$ apart move **towards** each other at $v_1$ and $v_2$. Each second the gap closes by $v_1 + v_2$, so they meet after
$$t = \\frac{d}{v_1 + v_2}.$$
At the meeting the two distances add up to $d$: $v_1 t + v_2 t = d$.

> **Watch out.** Moving towards each other, the speeds **add**; do not divide by one speed alone.`,
    `相距 $d$ 的两个物体以 $v_1$ 和 $v_2$ **相向**运动。每秒两者之间的距离缩短 $v_1 + v_2$，所以相遇时间为
$$t = \\frac{d}{v_1 + v_2}$$
相遇时两者通过的路程之和等于 $d$：$v_1 t + v_2 t = d$。

> **注意。** 相向运动时速度要**相加**，不能只除以其中一个速度。`,
  ),
  generate(rng) {
    const c = rng.cycle(meetings);
    const time = n(c.d).div(n(c.v1 + c.v2));
    return quantityProblem({
      prompt: t(
        `${c.a[0][0]?.toUpperCase()}${c.a[0].slice(1)} and ${c.b[0]} are ${c.d} ${c.du} apart on a straight road. They ${c.how[0]} towards each other at the same moment, at ${c.v1} ${c.vu} and ${c.v2} ${c.vu}. How long after setting off do they meet?`,
        `${c.a[1]}和${c.b[1]}在一条平直的路上相距 ${c.d} ${c.du}，同时相向${c.how[1]}，速度分别为 ${c.v1} ${c.vu} 和 ${c.v2} ${c.vu}。出发后多长时间两者相遇？`,
      ),
      answer: time,
      unit: c.tu,
      mistakes: [
        {
          value: n(c.d).div(n(Math.abs(c.v1 - c.v2))),
          why: t(
            "Moving towards each other, the gap closes by the sum of the speeds, not their difference.",
            "相向运动时，距离以速度之和缩短，而不是速度之差。",
          ),
        },
        {
          value: n(c.d).div(n(c.v1)),
          why: t("Both move: the gap closes by both speeds together.", "两者都在运动，距离由两个速度共同缩短。"),
        },
      ],
      solution: withCheck(
        t(
          `The gap closes by $${c.v1} + ${c.v2} = ${c.v1 + c.v2}\\ \\mathrm{${c.vu}}$, so $t = \\frac{${c.d}}{${c.v1 + c.v2}} = ${qty(time, c.tu)}$.`,
          `距离缩短的快慢为 $${c.v1} + ${c.v2} = ${c.v1 + c.v2}\\ \\mathrm{${c.vu}}$，所以 $t = \\frac{${c.d}}{${c.v1 + c.v2}} = ${qty(time, c.tu)}$。`,
        ),
        t(
          `In that time they cover $${show(n(c.v1).mul(time))}$ and $${show(n(c.v2).mul(time))}\\ \\mathrm{${c.du}}$, which add up to ${c.d} ${c.du}. ✓`,
          `这段时间内它们分别通过 $${show(n(c.v1).mul(time))}$ 和 $${show(n(c.v2).mul(time))}\\ \\mathrm{${c.du}}$，合起来正好 ${c.d} ${c.du}。✓`,
        ),
      ),
    });
  },
};

const chases = [
  { head: "d", d: 200, v1: 3, v2: 5, du: "m", vu: "m/s", tu: "s", a: ["a walker", "一名步行者"], b: ["a cyclist", "一名骑车人"] },
  { head: "t", t0: 1, v1: 40, v2: 60, du: "km", vu: "km/h", tu: "h", a: ["a lorry", "一辆货车"], b: ["a car", "一辆小汽车"] },
  {
    head: "d",
    d: 100,
    v1: 6,
    v2: 8,
    du: "m",
    vu: "m/s",
    tu: "s",
    a: ["a runner", "一名跑步者"],
    b: ["a faster runner", "另一名更快的跑步者"],
  },
  { head: "t", t0: 0.5, v1: 60, v2: 80, du: "km", vu: "km/h", tu: "h", a: ["a bus", "一辆公交车"], b: ["a taxi", "一辆出租车"] },
  {
    head: "d",
    d: 360,
    v1: 1,
    v2: 4,
    du: "m",
    vu: "m/s",
    tu: "s",
    a: ["a boy", "一个男孩"],
    b: ["his sister on a scooter", "骑滑板车的姐姐"],
  },
  {
    head: "t",
    t0: 2,
    v1: 80,
    v2: 120,
    du: "km",
    vu: "km/h",
    tu: "h",
    a: ["a freight train", "一列货车"],
    b: ["an express train", "一列快车"],
  },
  { head: "d", d: 50, v1: 5, v2: 7.5, du: "m", vu: "m/s", tu: "s", a: ["a hare", "一只野兔"], b: ["a dog", "一只狗"] },
  { head: "t", t0: 0.25, v1: 15, v2: 60, du: "km", vu: "km/h", tu: "h", a: ["a cyclist", "一名骑车人"], b: ["a car", "一辆汽车"] },
  { head: "d", d: 600, v1: 2, v2: 5, du: "m", vu: "m/s", tu: "s", a: ["a boat", "一艘小船"], b: ["a motorboat", "一艘汽艇"] },
  { head: "t", t0: 1.5, v1: 20, v2: 50, du: "km", vu: "km/h", tu: "h", a: ["a tractor", "一辆拖拉机"], b: ["a van", "一辆面包车"] },
  { head: "d", d: 120, v1: 4, v2: 10, du: "m", vu: "m/s", tu: "s", a: ["a deer", "一只鹿"], b: ["a cheetah", "一只猎豹"] },
  { head: "t", t0: 0.5, v1: 90, v2: 120, du: "km", vu: "km/h", tu: "h", a: ["a coach", "一辆大客车"], b: ["a police car", "一辆警车"] },
] as const;

const timeToCatchUp: KnowledgePointDef = {
  id: "time-to-catch-up",
  title: t("Time to catch up", "追及时间"),
  explanation: t(
    `A faster body chases a slower one moving the **same way**. Each second it gains $v_2 - v_1$, so a lead $d$ is closed after
$$t = \\frac{d}{v_2 - v_1}.$$
If the slower one set off $t_0$ earlier from the same place, its lead when the chase begins is $d = v_1 t_0$.

> **Watch out.** Moving the same way, the gap closes by the **difference** of the speeds; and a head start in time must first be turned into a distance.`,
    `较快的物体**同向**追赶较慢的物体，每秒追近 $v_2 - v_1$，所以领先的距离 $d$ 追上所需的时间为
$$t = \\frac{d}{v_2 - v_1}$$
如果较慢的物体从同一地点早出发 $t_0$，追赶开始时它领先 $d = v_1 t_0$。

> **注意。** 同向运动时距离以速度**之差**缩短；提前出发的时间要先换算成领先的距离。`,
  ),
  generate(rng) {
    const c = rng.cycle(chases);
    const v1 = n(c.v1);
    const v2 = n(c.v2);
    const d = c.head === "d" ? n(c.d) : v1.mul(n(c.t0));
    const time = d.div(v2.sub(v1));
    return quantityProblem({
      prompt:
        c.head === "d"
          ? t(
              `On a straight road, ${c.a[0]} moving at ${c.v1} ${c.vu} is ${c.d} ${c.du} ahead of ${c.b[0]} moving the same way at ${c.v2} ${c.vu}. How long does ${c.b[0]} take to catch up?`,
              `在平直的路上，${c.a[1]}以 ${c.v1} ${c.vu} 的速度运动，在同向以 ${c.v2} ${c.vu} 运动的${c.b[1]}前方 ${c.d} ${c.du} 处。${c.b[1]}要多长时间才能追上？`,
            )
          : t(
              `${c.a[0][0]?.toUpperCase()}${c.a[0].slice(1)} leaves a town at ${c.v1} ${c.vu}. ${show(c.t0)} h later, ${c.b[0]} leaves the same town along the same road at ${c.v2} ${c.vu}. How long after setting off does ${c.b[0]} catch up?`,
              `${c.a[1]}以 ${c.v1} ${c.vu} 的速度从某镇出发，${show(c.t0)} h 后${c.b[1]}从同一地点沿同一条路以 ${c.v2} ${c.vu} 的速度出发。${c.b[1]}出发后多长时间追上？`,
            ),
      answer: time,
      unit: c.tu,
      mistakes: [
        {
          value: d.div(v1.add(v2)),
          why: t(
            "Moving the same way, the gap closes by the difference of the speeds, not their sum.",
            "同向运动时，距离以速度之差缩短，而不是速度之和。",
          ),
        },
        { value: d.div(v2), why: t("The one ahead keeps moving: use the difference of the speeds.", "前面的物体也在运动，要用速度之差。") },
      ],
      solution: withCheck(
        t(
          `${c.head === "t" ? `In ${show(c.t0)} h the first gets $${c.v1} \\times ${show(c.t0)} = ${show(d)}\\ \\mathrm{km}$ ahead. ` : ""}The chaser gains $${c.v2} - ${c.v1} = ${show(v2.sub(v1))}\\ \\mathrm{${c.vu}}$, so $t = \\frac{${show(d)}}{${show(v2.sub(v1))}} = ${qty(time, c.tu)}$.`,
          `${c.head === "t" ? `${show(c.t0)} h 内前者领先 $${c.v1} \\times ${show(c.t0)} = ${show(d)}\\ \\mathrm{km}$。` : ""}追赶者每单位时间追近 $${c.v2} - ${c.v1} = ${show(v2.sub(v1))}\\ \\mathrm{${c.vu}}$，所以 $t = \\frac{${show(d)}}{${show(v2.sub(v1))}} = ${qty(time, c.tu)}$。`,
        ),
        t(
          `In ${show(time)} ${c.tu} the chaser covers $${show(v2.mul(time))}\\ \\mathrm{${c.du}}$ and the other $${show(d)} + ${show(v1.mul(time))} = ${show(d.add(v1.mul(time)))}\\ \\mathrm{${c.du}}$ from where the chaser started: the same. ✓`,
          `${show(time)} ${c.tu} 内追赶者通过 $${show(v2.mul(time))}\\ \\mathrm{${c.du}}$，另一者离追赶者出发点 $${show(d)} + ${show(v1.mul(time))} = ${show(d.add(v1.mul(time)))}\\ \\mathrm{${c.du}}$：相同。✓`,
        ),
      ),
    });
  },
};

const meetPlaces = [
  { d: 300, v1: 4, v2: 6, du: "m", vu: "m/s", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 240, v1: 70, v2: 50, du: "km", vu: "km/h", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 900, v1: 5, v2: 4, du: "m", vu: "m/s", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 540, v1: 100, v2: 80, du: "km", vu: "km/h", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 100, v1: 1.5, v2: 1, du: "m", vu: "m/s", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 1800, v1: 250, v2: 200, du: "km", vu: "km/h", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 2000, v1: 6, v2: 4, du: "m", vu: "m/s", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 150, v1: 40, v2: 35, du: "km", vu: "km/h", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 450, v1: 2, v2: 1, du: "m", vu: "m/s", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 1200, v1: 7, v2: 5, du: "m", vu: "m/s", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 360, v1: 90, v2: 30, du: "km", vu: "km/h", a: ["A", "甲"], b: ["B", "乙"] },
  { d: 640, v1: 5, v2: 3, du: "m", vu: "m/s", a: ["A", "甲"], b: ["B", "乙"] },
] as const;

const whereTheyMeet: KnowledgePointDef = {
  id: "where-they-meet",
  title: t("Where they meet", "相遇地点"),
  explanation: t(
    `Two bodies setting off together towards each other move for the **same time** until they meet, so each covers a share of the gap in proportion to its speed:
$$s_1 = v_1 t = \\frac{v_1}{v_1 + v_2}\\, d.$$
They meet **nearer the slower one's start**: the faster covers more.

> **Watch out.** They meet at the middle only if their speeds are equal; and say from whose start the distance is measured.`,
    `两个物体同时相向出发，到相遇时运动的**时间相同**，所以各自通过的路程与速度成正比：
$$s_1 = v_1 t = \\frac{v_1}{v_1 + v_2}\\, d$$
相遇地点**离较慢者的出发点更近**：较快的物体走得更多。

> **注意。** 只有速度相等时才在中点相遇；还要看清楚距离是从谁的出发点量起。`,
  ),
  generate(rng) {
    const c = rng.cycle(meetPlaces);
    const d = n(c.d);
    const s1 = d.mul(n(c.v1)).div(n(c.v1 + c.v2));
    return quantityProblem({
      prompt: t(
        `Bodies ${c.a[0]} and ${c.b[0]} set off at the same moment from two points ${c.d} ${c.du} apart and move towards each other along a straight line, ${c.a[0]} at ${c.v1} ${c.vu} and ${c.b[0]} at ${c.v2} ${c.vu}. How far from ${c.a[0]}'s starting point do they meet?`,
        `${c.a[1]}、${c.b[1]}两物体从相距 ${c.d} ${c.du} 的两地同时出发，沿直线相向运动，${c.a[1]}的速度为 ${c.v1} ${c.vu}，${c.b[1]}的速度为 ${c.v2} ${c.vu}。相遇地点离${c.a[1]}的出发点多远？`,
      ),
      answer: s1,
      unit: c.du,
      mistakes: [
        { value: d.div(n(2)), why: t("They meet at the middle only if their speeds are equal.", "只有速度相等时才在中点相遇。") },
        {
          value: d.sub(s1),
          why: t(`That is the distance from ${c.b[0]}'s starting point.`, `这是离${c.b[1]}出发点的距离。`),
        },
      ],
      solution: withCheck(
        t(
          `They meet after $t = \\frac{${c.d}}{${c.v1} + ${c.v2}}$, in which ${c.a[0]} covers $s_1 = ${c.v1} \\times \\frac{${c.d}}{${c.v1 + c.v2}} = ${qty(s1, c.du)}$.`,
          `相遇时间为 $t = \\frac{${c.d}}{${c.v1} + ${c.v2}}$，这段时间内${c.a[1]}通过 $s_1 = ${c.v1} \\times \\frac{${c.d}}{${c.v1 + c.v2}} = ${qty(s1, c.du)}$。`,
        ),
        t(
          `${c.b[0]} covers $${show(d.sub(s1))}\\ \\mathrm{${c.du}}$; the two shares are in the ratio ${c.v1} : ${c.v2} and add up to ${c.d} ${c.du}. ✓`,
          `${c.b[1]}通过 $${show(d.sub(s1))}\\ \\mathrm{${c.du}}$；两段路程之比为 ${c.v1} : ${c.v2}，之和为 ${c.d} ${c.du}。✓`,
        ),
      ),
    });
  },
};

/** meetingAndCatchingUpMiddle teaches the time to meet, the time to catch up and the place of meeting. */
export const meetingAndCatchingUpMiddle: TopicDef = {
  id: "meeting-and-catching-up-middle",
  title: t("Meeting and Catching Up", "相遇和追及"),
  summary: t(
    "Find when two bodies moving towards each other meet and where, and when a faster body catches a slower one.",
    "求相向运动的两个物体何时、何地相遇，以及较快的物体何时追上较慢的物体。",
  ),
  strand: "mechanics",
  prerequisites: ["relative-motion-middle"],
  encompasses: [],
  intro: t(
    `Two friends walk towards each other from opposite ends of a street. When do they meet? A police car sets off half an hour after a coach. When does it catch up?

Both questions are about how fast the gap between two bodies changes. Towards each other, it closes by the sum of their speeds; one chasing the other, by the difference.

In this lesson we find the time to meet, the time to catch up, and the place where two bodies meet.`,
    `两个朋友从街道两端相向而行，什么时候相遇？客车出发半小时后警车出发去追，什么时候追上？

这两个问题都要看两个物体之间的距离变化得多快。相向运动时，距离以速度之和缩短；一个追另一个时，以速度之差缩短。

这节课求相遇时间、追及时间和相遇地点。`,
  ),
  knowledgePoints: [timeToMeet, timeToCatchUp, whereTheyMeet],
};

// Comparing distance–time and speed–time graphs

type Pt = readonly [number, number];
const curve = (f: (x: number) => number, from: number, to: number): Pt[] =>
  Array.from({ length: 21 }, (_, i) => {
    const x = from + ((to - from) * i) / 20;
    return [r2(x), r2(f(x))] as const;
  });

const shapeCats = {
  rest: { name: t("at rest", "静止"), not: t("At rest, the distance stays the same and the speed is zero.", "静止时路程不变，速度为零。") },
  uniform: {
    name: t("uniform motion", "匀速直线运动"),
    not: t(
      "Uniform motion is a straight sloping line on a distance–time graph and a level line on a speed–time graph.",
      "匀速直线运动在路程–时间图像上是倾斜的直线，在速度–时间图像上是水平直线。",
    ),
  },
  faster: {
    name: t("speeding up", "加速运动"),
    not: t(
      "Speeding up is a curve getting steeper on a distance–time graph, a rising line on a speed–time graph.",
      "加速运动在路程–时间图像上是越来越陡的曲线，在速度–时间图像上是上升的线。",
    ),
  },
  slower: {
    name: t("slowing down", "减速运动"),
    not: t(
      "Slowing down is a curve flattening out on a distance–time graph, a falling line on a speed–time graph.",
      "减速运动在路程–时间图像上是越来越平的曲线，在速度–时间图像上是下降的线。",
    ),
  },
} as const;

type ShapeKey = keyof typeof shapeCats;
const shapes: readonly { k: ShapeKey; st: boolean; pts: readonly Pt[]; en: string; zh: string }[] = [
  {
    k: "rest",
    st: true,
    pts: [
      [0, 20],
      [10, 20],
    ],
    en: "a level line at 20 m",
    zh: "一条在 20 m 处的水平直线",
  },
  {
    k: "uniform",
    st: false,
    pts: [
      [0, 6],
      [10, 6],
    ],
    en: "a level line at 6 m/s",
    zh: "一条在 6 m/s 处的水平直线",
  },
  {
    k: "faster",
    st: false,
    pts: [
      [0, 0],
      [10, 8],
    ],
    en: "a straight line rising from the origin",
    zh: "一条从原点出发、向上倾斜的直线",
  },
  {
    k: "slower",
    st: false,
    pts: [
      [0, 8],
      [10, 2],
    ],
    en: "a straight line falling from 8 m/s to 2 m/s",
    zh: "一条从 8 m/s 下降到 2 m/s 的直线",
  },
  {
    k: "uniform",
    st: true,
    pts: [
      [0, 0],
      [10, 40],
    ],
    en: "a straight line rising from the origin",
    zh: "一条从原点出发、向上倾斜的直线",
  },
  {
    k: "faster",
    st: true,
    pts: curve((x) => 0.4 * x * x, 0, 10),
    en: "a curve from the origin that gets steeper",
    zh: "一条从原点出发、越来越陡的曲线",
  },
  {
    k: "slower",
    st: true,
    pts: curve((x) => 8 * x - 0.4 * x * x, 0, 10),
    en: "a curve from the origin that flattens out",
    zh: "一条从原点出发、越来越平的曲线",
  },
  {
    k: "rest",
    st: true,
    pts: [
      [0, 30],
      [10, 30],
    ],
    en: "a level line at 30 m",
    zh: "一条在 30 m 处的水平直线",
  },
  {
    k: "rest",
    st: false,
    pts: [
      [0, 0],
      [10, 0],
    ],
    en: "a line along the time axis",
    zh: "一条与时间轴重合的直线",
  },
  {
    k: "uniform",
    st: true,
    pts: [
      [0, 10],
      [10, 30],
    ],
    en: "a straight line rising from 10 m",
    zh: "一条从 10 m 处出发、向上倾斜的直线",
  },
  {
    k: "faster",
    st: false,
    pts: [
      [0, 2],
      [10, 7],
    ],
    en: "a straight line rising from 2 m/s to 7 m/s",
    zh: "一条从 2 m/s 上升到 7 m/s 的直线",
  },
  {
    k: "slower",
    st: false,
    pts: [
      [0, 6],
      [6, 0],
    ],
    en: "a straight line falling from 6 m/s to zero",
    zh: "一条从 6 m/s 下降到零的直线",
  },
];

const shapeOfMotion: KnowledgePointDef = {
  id: "motion-from-the-shape-of-a-graph",
  title: t("Motion from the shape of a graph", "由图像的形状判断运动"),
  explanation: t(
    `The same motion looks different on the two kinds of graph:

| Motion | distance–time ($s$–$t$) | speed–time ($v$–$t$) |
| :--- | :--- | :--- |
| at rest | level line | line on the time axis |
| uniform motion | straight sloping line | level line above the axis |
| speeding up | curve getting steeper | rising line |
| slowing down | curve flattening out | falling line |

On an $s$–$t$ graph the **slope** is the speed; on a $v$–$t$ graph the **height** is the speed.

> **Watch out.** Read the axis names first: a level line means rest on an $s$–$t$ graph but uniform motion on a $v$–$t$ graph.`,
    `同一种运动在两种图像上的样子不同：

| 运动 | 路程–时间（$s$–$t$） | 速度–时间（$v$–$t$） |
| :--- | :--- | :--- |
| 静止 | 水平直线 | 与时间轴重合的直线 |
| 匀速直线运动 | 倾斜的直线 | 在时间轴上方的水平直线 |
| 加速运动 | 越来越陡的曲线 | 上升的线 |
| 减速运动 | 越来越平的曲线 | 下降的线 |

$s$–$t$ 图像的**倾斜程度**表示速度，$v$–$t$ 图像的**高度**表示速度。

> **注意。** 先看坐标轴表示什么：水平直线在 $s$–$t$ 图像上表示静止，在 $v$–$t$ 图像上却表示匀速直线运动。`,
  ),
  generate(rng) {
    const c = rng.cycle(shapes);
    const kind = c.st ? t("distance–time", "路程–时间") : t("speed–time", "速度–时间");
    const view = c.st
      ? { xMax: 10, xStep: 1, xLabelEvery: 2, yMin: 0, yMax: 45, yStep: 5, yLabelEvery: 2, xName: "t/s", yName: "s/m" }
      : { xMax: 10, xStep: 1, xLabelEvery: 2, yMin: 0, yMax: 9, yStep: 1, yLabelEvery: 2, xName: "t/s", yName: "v/(m·s⁻¹)" };
    const p = classify(
      rng,
      shapeCats,
      [
        {
          q: t(
            `The figure shows the ${kind.en} graph of a body moving in a straight line. How does the body move?`,
            `图中是物体沿直线运动的${kind["zh-CN"]}图像。物体做什么运动？`,
          ),
          k: c.k,
          reason: t(
            `On a ${kind.en} graph, ${c.en} means **${shapeCats[c.k].name.en}**.`,
            `在${kind["zh-CN"]}图像上，${c.zh}表示**${shapeCats[c.k].name["zh-CN"]}**。`,
          ),
        },
      ],
      t(
        "Read the axes first, then the shape: on an s–t graph the slope is the speed, on a v–t graph the height.",
        "先看坐标轴再看形状：s–t 图像的倾斜程度表示速度，v–t 图像的高度表示速度。",
      ),
    );
    return {
      ...p,
      figure: fig(
        graph(view, [{ kind: "line", points: c.pts, accent: true }]),
        `A ${kind.en} graph: ${c.en}.`,
        `${kind["zh-CN"]}图像：${c.zh}。`,
      ),
    };
  },
};

const stages = [
  { a: 4, b: 20, c: 6, d: 40, ask: "last", yMax: 45, yStep: 5, every: 2 },
  { a: 2, b: 10, c: 5, d: 40, ask: "first", yMax: 45, yStep: 5, every: 2 },
  { a: 3, b: 12, c: 7, d: 24, ask: "whole", yMax: 28, yStep: 4, every: 1 },
  { a: 4, b: 8, c: 8, d: 16, ask: "last", yMax: 20, yStep: 4, every: 1 },
  { a: 5, b: 30, c: 7, d: 48, ask: "first", yMax: 54, yStep: 6, every: 2 },
  { a: 2, b: 16, c: 6, d: 40, ask: "whole", yMax: 48, yStep: 8, every: 1 },
  { a: 3, b: 15, c: 5, d: 50, ask: "last", yMax: 55, yStep: 5, every: 2 },
  { a: 4, b: 24, c: 6, d: 36, ask: "first", yMax: 42, yStep: 6, every: 2 },
  { a: 5, b: 20, c: 8, d: 30, ask: "whole", yMax: 35, yStep: 5, every: 2 },
  { a: 2, b: 6, c: 4, d: 30, ask: "last", yMax: 33, yStep: 3, every: 2 },
  { a: 6, b: 18, c: 8, d: 30, ask: "first", yMax: 36, yStep: 6, every: 1 },
  { a: 4, b: 12, c: 7, d: 30, ask: "whole", yMax: 36, yStep: 6, every: 1 },
] as const;

const stageSpeed: KnowledgePointDef = {
  id: "speed-of-a-stage-from-an-s-t-graph",
  title: t("Stages on a distance–time graph", "路程–时间图像上的各段运动"),
  explanation: t(
    `A distance–time graph made of straight pieces shows a motion in **stages**. For each stage read the distance gained and the time taken:
$$v = \\frac{\\Delta s}{\\Delta t}.$$
A **level** piece is a stop: no distance is gained. The **average speed** over the whole graph is the total distance over the total time, stops included.

> **Watch out.** Use the change in distance during the stage, not the reading at its end; and keep the stop's time in the average.`,
    `由几段直线组成的路程–时间图像表示**分段**的运动。对每一段，读出增加的路程和所用的时间：
$$v = \\frac{\\Delta s}{\\Delta t}$$
**水平**的一段表示停止，路程不增加。整个过程的**平均速度**等于总路程除以总时间，停止的时间也要算在内。

> **注意。** 要用这一段内路程的变化量，而不是这一段末端的读数；求平均速度时停止的时间也要计入。`,
  ),
  generate(rng) {
    const c = rng.cycle(stages);
    const v1 = n(c.b).div(n(c.a));
    const v3 = n(c.d - c.b).div(n(10 - c.c));
    const avg = n(c.d).div(n(10));
    const moving = n(c.d).div(n(c.a + 10 - c.c));
    const ask = {
      first: t("in the first stage, from 0 s", "第一段（从 0 s 开始）"),
      last: t(`in the last stage, from ${c.c} s to 10 s`, `最后一段（${c.c} s 到 10 s）`),
      whole: t("on average over the whole 10 s", "整个 10 s 内的平均"),
    }[c.ask];
    const answer = c.ask === "first" ? v1 : c.ask === "last" ? v3 : avg;
    const mistakes =
      c.ask === "first"
        ? [
            { value: n(c.b).div(n(10)), why: t("Divide by the time of the first stage only.", "只除以第一段所用的时间。") },
            {
              value: n(c.d).div(n(10)),
              why: t("That is the average over the whole graph, not the first stage.", "这是全程的平均速度，不是第一段的。"),
            },
          ]
        : c.ask === "last"
          ? [
              {
                value: n(c.d).div(n(10 - c.c)),
                why: t("Use the distance gained in the stage, not the reading at its end.", "要用这一段增加的路程，不是末端的读数。"),
              },
              {
                value: avg,
                why: t("That is the average over the whole graph, not the last stage.", "这是全程的平均速度，不是最后一段的。"),
              },
            ]
          : [
              { value: moving, why: t("The stop counts in the total time.", "停止的时间也要算在总时间内。") },
              {
                value: v1.add(v3).div(n(2)),
                why: t(
                  "Average speed is total distance over total time, not the mean of the stage speeds.",
                  "平均速度是总路程除以总时间，不是各段速度的平均值。",
                ),
              },
            ];
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows the distance–time graph of a cyclist. What is the speed ${ask.en}?`,
          `图中是一名骑车人的路程–时间图像。${ask["zh-CN"]}的速度是多少？`,
        ),
        answer,
        unit: "m/s",
        mistakes,
        solution: withCheck(
          t(
            c.ask === "first"
              ? `In the first stage the distance grows from $0$ to $${c.b}\\ \\mathrm{m}$ in $${c.a}\\ \\mathrm{s}$: $v = \\frac{${c.b}}{${c.a}} = ${qty(v1, "m/s")}$.`
              : c.ask === "last"
                ? `From $${c.c}\\ \\mathrm{s}$ to $10\\ \\mathrm{s}$ the distance grows from $${c.b}$ to $${c.d}\\ \\mathrm{m}$: $v = \\frac{${c.d} - ${c.b}}{10 - ${c.c}} = ${qty(v3, "m/s")}$.`
                : `The cyclist covers $${c.d}\\ \\mathrm{m}$ in $10\\ \\mathrm{s}$, stop included: $v = \\frac{${c.d}}{10} = ${qty(avg, "m/s")}$.`,
            c.ask === "first"
              ? `第一段内路程从 $0$ 增加到 $${c.b}\\ \\mathrm{m}$，用时 $${c.a}\\ \\mathrm{s}$：$v = \\frac{${c.b}}{${c.a}} = ${qty(v1, "m/s")}$。`
              : c.ask === "last"
                ? `从 $${c.c}\\ \\mathrm{s}$ 到 $10\\ \\mathrm{s}$，路程从 $${c.b}$ 增加到 $${c.d}\\ \\mathrm{m}$：$v = \\frac{${c.d} - ${c.b}}{10 - ${c.c}} = ${qty(v3, "m/s")}$。`
                : `骑车人在 $10\\ \\mathrm{s}$ 内（包括停止的时间）通过 $${c.d}\\ \\mathrm{m}$：$v = \\frac{${c.d}}{10} = ${qty(avg, "m/s")}$。`,
          ),
          t(
            `The level piece from ${c.a} s to ${c.c} s is a stop. The sloping pieces have speeds ${show(v1)} and ${show(v3)} m/s; moving only, the cyclist averages $\\frac{${c.d}}{${c.a + 10 - c.c}} ${approx(moving)} ${show(moving)}\\ \\mathrm{m/s}$, and the stop pulls the whole average down to ${show(avg)} m/s. ✓`,
            `${c.a} s 到 ${c.c} s 的水平段表示停止。两段倾斜直线的速度为 ${show(v1)} 和 ${show(v3)} m/s；只算运动的时间，平均速度为 $\\frac{${c.d}}{${c.a + 10 - c.c}} ${approx(moving)} ${show(moving)}\\ \\mathrm{m/s}$，中途停止使全程的平均速度降到 ${show(avg)} m/s。✓`,
          ),
        ),
      }),
      figure: fig(
        graph(
          { xMax: 10, xStep: 1, xLabelEvery: 2, yMin: 0, yMax: c.yMax, yStep: c.yStep, yLabelEvery: c.every, xName: "t/s", yName: "s/m" },
          [
            {
              kind: "line",
              points: [
                [0, 0],
                [c.a, c.b],
                [c.c, c.b],
                [10, c.d],
              ],
              accent: true,
            },
            { kind: "guide", at: [c.a, c.b] },
            { kind: "guide", at: [c.c, c.b] },
            { kind: "guide", at: [10, c.d] },
          ],
        ),
        `A distance–time graph in three straight pieces: from 0 to ${c.b} m in the first ${c.a} s, level until ${c.c} s, then up to ${c.d} m at 10 s.`,
        `由三段直线组成的路程–时间图像：前 ${c.a} s 从 0 增加到 ${c.b} m，到 ${c.c} s 保持不变，再增加到 10 s 时的 ${c.d} m。`,
      ),
    };
  },
};

const vtStages = [
  { v1: 2, t1: 4, v2: 5, t2: 6 },
  { v1: 6, t1: 2, v2: 3, t2: 8 },
  { v1: 4, t1: 6, v2: 8, t2: 2 },
  { v1: 5, t1: 3, v2: 1, t2: 5 },
  { v1: 3, t1: 2, v2: 6, t2: 4 },
  { v1: 8, t1: 4, v2: 2, t2: 6 },
  { v1: 1, t1: 6, v2: 8, t2: 2 },
  { v1: 6, t1: 3, v2: 3, t2: 6 },
  { v1: 2, t1: 5, v2: 8, t2: 3 },
  { v1: 7, t1: 2, v2: 4, t2: 8 },
  { v1: 4, t1: 4, v2: 10, t2: 2 },
  { v1: 9, t1: 2, v2: 3, t2: 4 },
] as const;

const vtAverage: KnowledgePointDef = {
  id: "average-speed-from-a-v-t-graph",
  title: t("Average speed from a speed–time graph", "由速度–时间图像求平均速度"),
  explanation: t(
    `On a speed–time graph, the distance covered in a stage of steady speed is the **area** of the rectangle under it: $s = v t$. For a motion in two stages:
$$v_{\\text{average}} = \\frac{v_1 t_1 + v_2 t_2}{t_1 + t_2}.$$
Two seconds at $6\\ \\mathrm{m/s}$ and eight at $3\\ \\mathrm{m/s}$ cover $12 + 24 = 36\\ \\mathrm{m}$ in $10\\ \\mathrm{s}$: $3.6\\ \\mathrm{m/s}$.

> **Watch out.** The mean of the two speeds is right only when the two times are equal; weight each speed by its time.`,
    `在速度–时间图像上，匀速运动的一段通过的路程等于它下方矩形的**面积**：$s = v t$。分两段运动时：
$$v_{\\text{平均}} = \\frac{v_1 t_1 + v_2 t_2}{t_1 + t_2}$$
以 $6\\ \\mathrm{m/s}$ 运动 $2\\ \\mathrm{s}$、以 $3\\ \\mathrm{m/s}$ 运动 $8\\ \\mathrm{s}$，$10\\ \\mathrm{s}$ 内通过 $12 + 24 = 36\\ \\mathrm{m}$：平均速度 $3.6\\ \\mathrm{m/s}$。

> **注意。** 只有两段时间相等时，平均速度才等于两个速度的平均值；一般要按时间加权。`,
  ),
  generate(rng) {
    const c = rng.cycle(vtStages);
    const s1 = c.v1 * c.t1;
    const s2 = c.v2 * c.t2;
    const T = c.t1 + c.t2;
    const v = n(s1 + s2).div(n(T));
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows the speed–time graph of a toy car moving in a straight line for ${T} s. What is its average speed?`,
          `图中是一辆玩具车沿直线运动 ${T} s 的速度–时间图像。它的平均速度是多少？`,
        ),
        answer: v,
        unit: "m/s",
        mistakes: [
          {
            value: n(c.v1 + c.v2).div(n(2)),
            why: t("The two stages last different times: weight each speed by its time.", "两段运动的时间不同，要按时间加权。"),
          },
          { value: n(s1 + s2), why: t("That is the distance; divide by the time.", "这是路程，还要除以时间。") },
        ],
        solution: withCheck(
          t(
            `The areas under the graph are $${c.v1} \\times ${c.t1} = ${s1}\\ \\mathrm{m}$ and $${c.v2} \\times ${c.t2} = ${s2}\\ \\mathrm{m}$, so $v = \\frac{${s1} + ${s2}}{${T}} ${approx(v)} ${qty(v, "m/s")}$.`,
            `图像下方的面积为 $${c.v1} \\times ${c.t1} = ${s1}\\ \\mathrm{m}$ 和 $${c.v2} \\times ${c.t2} = ${s2}\\ \\mathrm{m}$，所以 $v = \\frac{${s1} + ${s2}}{${T}} ${approx(v)} ${qty(v, "m/s")}$。`,
          ),
          t(
            `${show(v)} m/s lies between ${c.v1} and ${c.v2} m/s, nearer the speed held for longer. ✓`,
            `${show(v)} m/s 在 ${c.v1} 和 ${c.v2} m/s 之间，并且更接近持续时间较长的速度。✓`,
          ),
        ),
      }),
      figure: fig(
        graph({ xMax: 10, xStep: 1, xLabelEvery: 2, yMin: 0, yMax: 10, yStep: 1, yLabelEvery: 2, xName: "t/s", yName: "v/(m·s⁻¹)" }, [
          {
            kind: "area",
            points: [
              [0, 0],
              [0, c.v1],
              [c.t1, c.v1],
              [c.t1, c.v2],
              [T, c.v2],
              [T, 0],
            ],
          },
          {
            kind: "line",
            points: [
              [0, c.v1],
              [c.t1, c.v1],
            ],
            accent: true,
          },
          {
            kind: "line",
            points: [
              [c.t1, c.v2],
              [T, c.v2],
            ],
            accent: true,
          },
          { kind: "guide", at: [c.t1, c.v1] },
          { kind: "guide", at: [T, c.v2] },
        ]),
        `A speed–time graph: ${c.v1} m/s from 0 to ${c.t1} s, then ${c.v2} m/s until ${T} s, with the area under it shaded.`,
        `速度–时间图像：0 到 ${c.t1} s 为 ${c.v1} m/s，之后到 ${T} s 为 ${c.v2} m/s，图像下方的面积涂有阴影。`,
      ),
    };
  },
};

/** motionGraphsMiddle teaches telling motions from the shape of either graph, stages of an s–t graph, and averages from a v–t graph. */
export const motionGraphsMiddle: TopicDef = {
  id: "comparing-s-t-and-v-t-graphs-middle",
  title: t("Distance–Time and Speed–Time Graphs Compared", "路程–时间图像与速度–时间图像"),
  summary: t(
    "Tell rest, uniform motion, speeding up and slowing down on both kinds of graph, read the stages of a distance–time graph, and average a speed–time graph.",
    "在两种图像上区分静止、匀速、加速和减速运动，读路程–时间图像的各段，由速度–时间图像求平均速度。",
  ),
  strand: "mechanics",
  prerequisites: ["graphs-of-uniform-motion", "average-speed-over-stages-middle"],
  encompasses: [],
  intro: t(
    `A cyclist rides, stops at a light, and rides on. Drawn as distance against time, the stop is a level piece; drawn as speed against time, it is a piece on the time axis. The same journey makes two very different pictures.

Each graph has its own way to show speed. On a distance–time graph it is the slope; on a speed–time graph it is the height, and the distance is the area underneath.

In this lesson we tell motions apart on both graphs, read stages of a distance–time graph, and find average speeds from a speed–time graph.`,
    `骑车人骑一段，遇红灯停下，再接着骑。画成路程–时间图像，停车是一段水平线；画成速度–时间图像，停车是落在时间轴上的一段。同一段行程，两幅图像看起来截然不同。

两种图像表示速度的方式不同。在路程–时间图像上，速度是倾斜程度；在速度–时间图像上，速度是高度，路程则是图像下方的面积。

这节课在两种图像上区分各种运动，读路程–时间图像的各段，并由速度–时间图像求平均速度。`,
  ),
  knowledgePoints: [shapeOfMotion, stageSpeed, vtAverage],
};

// Analysing the forces on a body

const forceSets: readonly Situation[] = [
  {
    q: t("A book lies at rest on a level desk. Which forces act on the book?", "书静止在水平桌面上。书受到哪些力？"),
    a: t("Its weight and the support force of the desk", "重力和桌面的支持力"),
    wrong: [
      {
        text: t("Its weight, the support force, and its pressure on the desk", "重力、支持力和它对桌面的压力"),
        why: t("Its pressure acts on the desk, not on the book.", "书对桌面的压力作用在桌面上，不在书上。"),
      },
      {
        text: t("Only its weight", "只受重力"),
        why: t("The desk touches the book and pushes up on it.", "桌面与书接触，对书有向上的支持力。"),
      },
    ],
    reason: t(
      "Gravity from the Earth, and a push up from the desk it touches: **its weight and the support force**.",
      "地球的吸引和与它接触的桌面向上的推力：**重力和桌面的支持力**。",
    ),
  },
  {
    q: t(
      "A football flies through the air after being kicked. Ignoring air resistance, which forces act on it?",
      "足球被踢出后在空中飞行。不计空气阻力，足球受到哪些力？",
    ),
    a: t("Only its weight", "只受重力"),
    wrong: [
      {
        text: t("Its weight and the force of the kick", "重力和脚的踢力"),
        why: t("The foot no longer touches the ball; it flies on by inertia.", "脚已离开足球，足球靠惯性继续飞行。"),
      },
      {
        text: t("Its weight and a forward force", "重力和一个向前的力"),
        why: t("Nothing touches it to push it forwards.", "没有物体与它接触，没有向前推它的力。"),
      },
    ],
    reason: t(
      "Nothing touches the ball in flight, so only gravity acts: **only its weight**.",
      "飞行中的足球不与其他物体接触，只受地球吸引：**只受重力**。",
    ),
  },
  {
    q: t(
      "A box is pushed across a level floor at a steady speed. Which forces act on the box?",
      "箱子被推着在水平地面上匀速运动。箱子受到哪些力？",
    ),
    a: t("Weight, support force, the push and friction", "重力、支持力、推力和摩擦力"),
    wrong: [
      {
        text: t("Weight, support force and the push", "重力、支持力和推力"),
        why: t("It slides over the floor, so friction acts against its motion.", "它在地面上滑动，受到阻碍运动的摩擦力。"),
      },
      {
        text: t("The push and friction", "推力和摩擦力"),
        why: t("Weight and support force act too, vertically.", "竖直方向还有重力和支持力。"),
      },
    ],
    reason: t(
      "Two vertical forces that balance, and two horizontal ones that balance: **weight, support force, the push and friction**.",
      "竖直方向一对平衡力，水平方向一对平衡力：**重力、支持力、推力和摩擦力**。",
    ),
  },
  {
    q: t("A lamp hangs at rest from a cord. Which forces act on the lamp?", "电灯用电线吊着静止不动。电灯受到哪些力？"),
    a: t("Its weight and the pull of the cord", "重力和电线的拉力"),
    wrong: [
      {
        text: t("Its weight, the pull of the cord and the pull of the ceiling", "重力、电线的拉力和天花板的拉力"),
        why: t("The ceiling does not touch the lamp; it pulls the cord.", "天花板不与电灯接触，它拉的是电线。"),
      },
      { text: t("Only the pull of the cord", "只受电线的拉力"), why: t("Gravity acts on it too.", "电灯还受重力。") },
    ],
    reason: t(
      "Gravity, and the cord that touches it: **its weight and the pull of the cord**.",
      "重力，以及与它接触的电线：**重力和电线的拉力**。",
    ),
  },
  {
    q: t("A block rests on a slope without sliding. Which forces act on the block?", "木块静止在斜面上，没有滑动。木块受到哪些力？"),
    a: t("Weight, support force, and friction up the slope", "重力、支持力和沿斜面向上的摩擦力"),
    wrong: [
      {
        text: t("Weight and support force", "重力和支持力"),
        why: t("Without friction it would slide down.", "如果没有摩擦力，木块会滑下去。"),
      },
      {
        text: t("Weight, support force, and friction down the slope", "重力、支持力和沿斜面向下的摩擦力"),
        why: t("It tends to slide down, so friction acts up the slope.", "它有下滑的趋势，摩擦力沿斜面向上。"),
      },
    ],
    reason: t(
      "It tends to slide down, so static friction holds it up the slope: **weight, support force, and friction up the slope**.",
      "它有下滑趋势，静摩擦力沿斜面向上：**重力、支持力和沿斜面向上的摩擦力**。",
    ),
  },
  {
    q: t("A car drives at a steady speed along a level road. Which forces act on the car?", "汽车在水平公路上匀速行驶。汽车受到哪些力？"),
    a: t("Weight, support force, driving force and resistance", "重力、支持力、牵引力和阻力"),
    wrong: [
      {
        text: t("Weight and support force only", "只有重力和支持力"),
        why: t("Moving against resistance, it needs a driving force.", "它在运动中受到阻力，还需要牵引力。"),
      },
      {
        text: t("Weight, support force, driving force and the force of inertia", "重力、支持力、牵引力和惯性力"),
        why: t("Inertia is not a force.", "惯性不是力。"),
      },
    ],
    reason: t(
      "Two balanced vertical forces and two balanced horizontal ones: **weight, support force, driving force and resistance**.",
      "竖直方向和水平方向各一对平衡力：**重力、支持力、牵引力和阻力**。",
    ),
  },
  {
    q: t(
      "A puck slides across a rough floor after leaving the hand, slowing down. Which forces act on it?",
      "冰球离手后在粗糙的地面上滑行，越来越慢。冰球受到哪些力？",
    ),
    a: t("Weight, support force and friction backwards", "重力、支持力和向后的摩擦力"),
    wrong: [
      {
        text: t("Weight, support force, friction and a forward push", "重力、支持力、摩擦力和向前的推力"),
        why: t("The hand no longer touches it.", "手已经不再与它接触。"),
      },
      {
        text: t("Weight and support force", "重力和支持力"),
        why: t("It slows down, so a force acts against its motion.", "它在减速，说明有阻碍运动的力。"),
      },
    ],
    reason: t(
      "No push remains; friction slows it: **weight, support force and friction backwards**.",
      "推力已不存在，摩擦力使它减速：**重力、支持力和向后的摩擦力**。",
    ),
  },
  {
    q: t(
      "A woman stands still in a lift that is going up at a steady speed. Which forces act on her?",
      "一个人站在匀速上升的电梯里。她受到哪些力？",
    ),
    a: t("Her weight and the support force of the floor", "重力和地板的支持力"),
    wrong: [
      {
        text: t("Her weight, the support force and an upward force of motion", "重力、支持力和向上的运动力"),
        why: t("A steady speed needs no extra force.", "匀速运动不需要额外的力。"),
      },
      { text: t("Only her weight", "只受重力"), why: t("The floor touches her and pushes up.", "地板与她接触，向上支持她。") },
    ],
    reason: t(
      "A steady speed is balance: **her weight and the support force**, equal and opposite.",
      "匀速运动是平衡状态：**重力和支持力**，大小相等，方向相反。",
    ),
  },
  {
    q: t(
      "A hand presses a block against a wall, and it does not slip down. Which forces act on the block?",
      "用手把木块压在竖直墙上，木块不下滑。木块受到哪些力？",
    ),
    a: t("Weight, the push of the hand, the push of the wall and friction upwards", "重力、手的压力、墙的支持力和向上的摩擦力"),
    wrong: [
      {
        text: t("Weight, the push of the hand and the push of the wall", "重力、手的压力和墙的支持力"),
        why: t("Something must hold the weight up: friction from the wall.", "必须有力托住重力：墙的摩擦力。"),
      },
      {
        text: t("The push of the hand and the push of the wall", "手的压力和墙的支持力"),
        why: t("Gravity acts, and friction balances it.", "还有重力，并有摩擦力与之平衡。"),
      },
    ],
    reason: t(
      "The horizontal pushes balance; friction up balances the weight: **four forces**.",
      "水平方向两个压力平衡，竖直方向向上的摩擦力与重力平衡：**四个力**。",
    ),
  },
  {
    q: t(
      "An apple falls from a tree, with some air resistance. Which forces act on it?",
      "苹果从树上落下，受到一定的空气阻力。苹果受到哪些力？",
    ),
    a: t("Its weight and air resistance upwards", "重力和向上的空气阻力"),
    wrong: [
      { text: t("Only its weight", "只受重力"), why: t("The question says air resistance acts.", "题中说明受到空气阻力。") },
      {
        text: t("Its weight, air resistance and a downward force of falling", "重力、空气阻力和向下的下落力"),
        why: t("There is no separate force of falling; gravity makes it fall.", "没有单独的下落力，是重力使它下落。"),
      },
    ],
    reason: t(
      "Gravity down, air resistance against the motion: **its weight and air resistance upwards**.",
      "重力向下，空气阻力与运动方向相反：**重力和向上的空气阻力**。",
    ),
  },
  {
    q: t(
      "A box rides on a lorry moving at a steady speed along a level road, not sliding. Which forces act on the box?",
      "箱子放在沿水平公路匀速行驶的卡车上，没有滑动。箱子受到哪些力？",
    ),
    a: t("Its weight and the support force", "重力和支持力"),
    wrong: [
      {
        text: t("Its weight, the support force and friction forwards", "重力、支持力和向前的摩擦力"),
        why: t("At a steady speed nothing needs to push it forwards.", "匀速运动时不需要向前推它的力。"),
      },
      {
        text: t("Its weight, the support force and friction backwards", "重力、支持力和向后的摩擦力"),
        why: t("It does not slide or tend to slide on the lorry.", "它相对于卡车既不滑动，也没有滑动趋势。"),
      },
    ],
    reason: t(
      "It moves with the lorry at a steady speed, with no tendency to slide: **its weight and the support force**.",
      "它随卡车匀速运动，没有相对滑动的趋势：**重力和支持力**。",
    ),
  },
  {
    q: t(
      "A bucket of water is pulled up a well by a rope at a steady speed. Which forces act on the bucket?",
      "用绳子把一桶水从井中匀速提起。水桶受到哪些力？",
    ),
    a: t("Its weight and the pull of the rope", "重力和绳子的拉力"),
    wrong: [
      {
        text: t("Its weight, the pull of the rope and the pull of the hand", "重力、绳子的拉力和手的拉力"),
        why: t("The hand pulls the rope, not the bucket.", "手拉的是绳子，不是水桶。"),
      },
      { text: t("Only the pull of the rope", "只受绳子的拉力"), why: t("Gravity acts on it too.", "水桶还受重力。") },
    ],
    reason: t(
      "Only the rope touches it: **its weight and the pull of the rope**, balanced.",
      "只有绳子与它接触：**重力和绳子的拉力**，二力平衡。",
    ),
  },
];

const forcesOnABody: KnowledgePointDef = {
  id: "forces-on-a-body",
  title: t("Which forces act on a body", "物体受到哪些力"),
  explanation: t(
    `To find the forces on a body:

1. **gravity** always acts, vertically down;
2. go round everything that **touches** the body: each surface pushes it (a support force) and may rub along it (friction); each rope or cord pulls it;
3. add nothing else: a force needs a body exerting it, so there is no "force of motion" or "force of inertia".

Then check: at rest or at a steady speed in a straight line, the forces must balance.

> **Watch out.** Draw only forces **on** the body; a force the body exerts on something else, such as its pressure on a desk, belongs to the other body.`,
    `分析物体受到哪些力：

1. **重力**总是存在，竖直向下；
2. 找出所有与物体**接触**的物体：每个接触面都可能推它（支持力、压力），也可能有摩擦力；每根绳子拉它；
3. 不再添加别的力：每个力都有施力物体，没有"运动力"或"惯性力"。

再检验：物体静止或做匀速直线运动时，它受到的力必须平衡。

> **注意。** 只画物体**受到**的力；物体对别的物体施加的力，如书对桌面的压力，作用在别的物体上。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      forceSets,
      t(
        "Gravity, plus one force for each thing that touches the body, and the balance check.",
        "重力，加上每个接触物体施加的力，再用平衡检验。",
      ),
    ),
};

const arrows = [
  { k: 3, x: 5, angle: 0 },
  { k: 4, x: 10, angle: 30 },
  { k: 2, x: 20, angle: 0 },
  { k: 5, x: 4, angle: 0 },
  { k: 3, x: 50, angle: 30 },
  { k: 6, x: 2, angle: 0 },
  { k: 4, x: 25, angle: 0 },
  { k: 2, x: 100, angle: 30 },
  { k: 5, x: 10, angle: 0 },
  { k: 3, x: 15, angle: 30 },
  { k: 4, x: 0.5, angle: 0 },
  { k: 6, x: 5, angle: 30 },
] as const;

/** scaledArrow draws a box pulled by an arrow divided into k equal segments, with a scale bar of one segment labelled with its force. */
function scaledArrow(k: number, x: string, angle: number): string {
  const seg = 36;
  const a = (angle * Math.PI) / 180;
  const [dx, dy] = [Math.cos(a), -Math.sin(a)];
  const start: Pt = [90, 120];
  const tip: Pt = [start[0] + dx * seg * k, start[1] + dy * seg * k];
  const back: Pt = [tip[0] - dx * 10, tip[1] - dy * 10];
  const [nx, ny] = [-dy, dx];
  const head = `<polygon class="accent" points="${r2(tip[0])},${r2(tip[1])} ${r2(back[0] + nx * 5)},${r2(back[1] + ny * 5)} ${r2(back[0] - nx * 5)},${r2(back[1] - ny * 5)}" fill="currentColor" stroke="none"/>`;
  const shaft = `<line class="accent" x1="${start[0]}" y1="${start[1]}" x2="${r2(back[0])}" y2="${r2(back[1])}" stroke-width="2"/>`;
  let ticks = "";
  for (let i = 1; i < k; i++) {
    const p: Pt = [start[0] + dx * seg * i, start[1] + dy * seg * i];
    ticks += `<line x1="${r2(p[0] + nx * 5)}" y1="${r2(p[1] + ny * 5)}" x2="${r2(p[0] - nx * 5)}" y2="${r2(p[1] - ny * 5)}"/>`;
  }
  const box = `<rect x="40" y="100" width="50" height="40" fill="currentColor" fill-opacity="0.12"/><line x1="20" y1="140" x2="340" y2="140"/>`;
  const scale = `<line x1="40" y1="175" x2="${40 + seg}" y2="175"/><line x1="40" y1="170" x2="40" y2="180"/><line x1="${40 + seg}" y1="170" x2="${40 + seg}" y2="180"/>${label(40 + seg + 10, 179, `${x} N`, "start")}`;
  return svg(360, 195, `${box}${shaft}${head}${ticks}${scale}${label(r2(tip[0] + 8), r2(tip[1] - 6), "F", "start")}`);
}

const arrowLength: KnowledgePointDef = {
  id: "length-of-a-force-arrow",
  title: t("Reading a force from its arrow", "由线段长度读出力的大小"),
  explanation: t(
    `In a force diagram drawn **to scale**, a short bar shows how much force one length stands for. To read a force, count how many of those lengths its arrow holds, from its tail at the point of application to its tip:
$$F = (\\text{number of lengths}) \\times (\\text{force per length}).$$
An arrow four lengths long, with each length standing for $10\\ \\mathrm{N}$, shows $40\\ \\mathrm{N}$.

> **Watch out.** Count the **lengths**, not the tick marks between them: an arrow of four lengths has only three marks inside it.`,
    `按**标度**画的力的图示中，用一小段线段表示一定大小的力。读一个力时，数出它的线段（从作用点的起点到箭头尖端）含有几段标度：
$$F = \\text{段数} \\times \\text{每段表示的力}$$
线段长四段，每段表示 $10\\ \\mathrm{N}$，力就是 $40\\ \\mathrm{N}$。

> **注意。** 要数**段数**，不是数中间的分隔点：四段的线段中间只有三个分隔点。`,
  ),
  generate(rng) {
    const c = rng.cycle(arrows);
    const F = n(c.k).mul(n(c.x));
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows a force $F$ pulling a box, drawn to the scale shown below it. How large is $F$?`,
          `图中是拉箱子的力 $F$ 的图示，标度画在下方。$F$ 有多大？`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          { value: n(c.k - 1).mul(n(c.x)), why: t("Count the lengths, not the marks between them.", "要数段数，不是数中间的分隔点。") },
          {
            value: n(c.x),
            why: t("That is one length of the scale; the arrow holds several.", "这只是一段标度表示的力，线段含有好几段。"),
          },
        ],
        solution: withCheck(
          t(
            `From its tail to its tip the arrow holds ${c.k} lengths of the scale, each standing for ${show(c.x)} N: $F = ${c.k} \\times ${show(c.x)} = ${qty(F, "N")}$.`,
            `线段从起点到箭头尖端共含 ${c.k} 段标度，每段表示 ${show(c.x)} N：$F = ${c.k} \\times ${show(c.x)} = ${qty(F, "N")}$。`,
          ),
          t(
            `${c.k - 1} marks inside the arrow divide it into ${c.k} equal parts, each as long as the scale bar. ✓`,
            `线段中间的 ${c.k - 1} 个分隔点把它分成 ${c.k} 等份，每份都和标度一样长。✓`,
          ),
        ),
      }),
      figure: fig(
        scaledArrow(c.k, show(c.x), c.angle),
        `A box on the floor pulled by a force F, drawn as an arrow ${c.angle === 0 ? "pointing to the right" : "pointing up to the right at 30 degrees"} and divided into ${c.k} equal lengths; below, a scale bar of one length marked ${show(c.x)} N.`,
        `地面上的箱子受到拉力 F，线段${c.angle === 0 ? "水平向右" : "与水平方向成 30 度斜向右上"}，被分成 ${c.k} 等段；下方的标度一段表示 ${show(c.x)} N。`,
      ),
    };
  },
};

const fricCats = {
  forwards: {
    name: t("forwards, the way it moves or is carried", "向前，与运动方向相同"),
    not: t("Friction points forwards when it is what drives the body or carries it along.", "摩擦力是推动或带动物体前进的力时，方向向前。"),
  },
  backwards: {
    name: t("backwards, against its motion", "向后，与运动方向相反"),
    not: t(
      "Friction points backwards when the body slides, or tends to slide, forwards over the surface.",
      "物体相对于接触面向前滑动或有向前滑动的趋势时，摩擦力向后。",
    ),
  },
  none: {
    name: t("there is no friction", "不受摩擦力"),
    not: t(
      "There is no friction when the body neither slides nor tends to slide over the surface.",
      "物体相对于接触面既不滑动也没有滑动趋势时，不受摩擦力。",
    ),
  },
} as const;

const fricCases: readonly Case<keyof typeof fricCats>[] = [
  {
    q: t(
      "A cyclist pedals along. Which way is the friction from the road on the rear wheel, the one the pedals turn?",
      "骑车人蹬车前进。地面对后轮（主动轮）的摩擦力方向如何？",
    ),
    k: "forwards",
    reason: t(
      "The rear wheel pushes the road backwards, so the road pushes it **forwards**: this friction drives the bicycle.",
      "后轮向后蹬地面，地面就给它**向前**的摩擦力，推动自行车前进。",
    ),
  },
  {
    q: t(
      "A girl walks forwards. Which way is the friction from the ground on the sole of her back foot?",
      "女孩向前走路。地面对她后脚鞋底的摩擦力方向如何？",
    ),
    k: "forwards",
    reason: t("Her foot pushes back on the ground, which pushes it **forwards**.", "她的脚向后蹬地，地面给脚**向前**的摩擦力。"),
  },
  {
    q: t(
      "A conveyor belt starts and speeds a parcel up with it, without slipping. Which way is the friction on the parcel?",
      "传送带启动，带着包裹一起加速，包裹不打滑。包裹受到的摩擦力方向如何？",
    ),
    k: "forwards",
    reason: t(
      "The parcel tends to stay behind, so friction drags it **forwards** with the belt.",
      "包裹有相对传送带向后滑的趋势，摩擦力把它**向前**带动。",
    ),
  },
  {
    q: t(
      "A lorry speeds up, and a crate on it speeds up with it without sliding. Which way is the friction on the crate?",
      "卡车加速，车上的货箱随它一起加速，没有滑动。货箱受到的摩擦力方向如何？",
    ),
    k: "forwards",
    reason: t("Only friction can speed the crate up, so it points **forwards**.", "只有摩擦力能使货箱加速，所以它**向前**。"),
  },
  {
    q: t(
      "A book is slid across a desk and slows to a stop. Which way is the friction on the book?",
      "书被推出后在桌面上滑行，逐渐停下。书受到的摩擦力方向如何？",
    ),
    k: "backwards",
    reason: t("It slides forwards over the desk, so friction acts **backwards**.", "它相对桌面向前滑动，摩擦力**向后**。"),
  },
  {
    q: t(
      "A cyclist pedals along. Which way is the friction from the road on the front wheel, which is only pushed along?",
      "骑车人蹬车前进。地面对前轮（从动轮）的摩擦力方向如何？",
    ),
    k: "backwards",
    reason: t(
      "The front wheel is pushed along and resisted by the road: friction **backwards**.",
      "前轮被车架推着前进，地面阻碍它：摩擦力**向后**。",
    ),
  },
  {
    q: t(
      "A box is pushed across the floor at a steady speed. Which way is the friction on the box?",
      "箱子被推着在地面上匀速滑动。箱子受到的摩擦力方向如何？",
    ),
    k: "backwards",
    reason: t("It slides forwards; friction acts **backwards**, balancing the push.", "它向前滑动，摩擦力**向后**，与推力平衡。"),
  },
  {
    q: t(
      "A skier glides down a level stretch of snow. Which way is the friction on the skis?",
      "滑雪者在水平雪面上滑行。雪面对滑雪板的摩擦力方向如何？",
    ),
    k: "backwards",
    reason: t("The skis slide forwards over the snow: friction **backwards**.", "滑雪板相对雪面向前滑动：摩擦力**向后**。"),
  },
  {
    q: t(
      "A parcel rides on a level conveyor belt moving at a steady speed. Which way is the friction on the parcel?",
      "包裹放在匀速运动的水平传送带上，随它一起运动。包裹受到的摩擦力方向如何？",
    ),
    k: "none",
    reason: t(
      "It moves with the belt at a steady speed, with no tendency to slide: **no friction**.",
      "它随传送带匀速运动，没有相对滑动的趋势：**不受摩擦力**。",
    ),
  },
  {
    q: t(
      "A vase stands still on a level table. Which way is the friction on the vase?",
      "花瓶静止在水平桌面上。花瓶受到的摩擦力方向如何？",
    ),
    k: "none",
    reason: t(
      "Nothing pushes it sideways, so it has no tendency to slide: **no friction**.",
      "没有沿水平方向的力，它没有滑动趋势：**不受摩擦力**。",
    ),
  },
  {
    q: t(
      "A crate rides on a lorry moving at a steady speed on a level road. Which way is the friction on the crate?",
      "货箱放在沿水平公路匀速行驶的卡车上。货箱受到的摩擦力方向如何？",
    ),
    k: "none",
    reason: t("At a steady speed it needs no horizontal force: **no friction**.", "匀速运动时它不需要水平方向的力：**不受摩擦力**。"),
  },
  {
    q: t(
      "A boy stands still on a level floor. Which way is the friction on his shoes?",
      "男孩静止站在水平地面上。地面对他鞋底的摩擦力方向如何？",
    ),
    k: "none",
    reason: t("He pushes neither forwards nor backwards: **no friction**.", "他既不向前也不向后蹬地：**不受摩擦力**。"),
  },
];

const frictionDirection: KnowledgePointDef = {
  id: "direction-of-friction",
  title: t("The direction of friction", "摩擦力的方向"),
  explanation: t(
    `Friction acts along the surface, **against the sliding, or the tendency to slide, of the body relative to the surface**, not always against its motion over the ground:

- a book sliding forwards over a desk: friction backwards;
- a foot pushing back on the ground while walking, or a driven wheel: friction **forwards**, and it is what moves the body;
- a body carried along and sped up, like a crate on a lorry that speeds up: friction forwards;
- a body with no tendency to slide, at rest on a level floor or carried at a steady speed: **no friction**.

> **Watch out.** Ask which way the body would slip if the surface were ice; friction points the other way.`,
    `摩擦力沿接触面，**与物体相对于接触面的滑动方向或滑动趋势相反**，并不总是与物体对地的运动方向相反：

- 书在桌面上向前滑动：摩擦力向后；
- 走路时脚向后蹬地，或者自行车的主动轮：摩擦力**向前**，正是它使物体前进；
- 被带动加速的物体，如随卡车加速的货箱：摩擦力向前；
- 没有滑动趋势的物体，如静止在水平地面上或被匀速带动的物体：**不受摩擦力**。

> **注意。** 想一想如果接触面是冰，物体会向哪边滑；摩擦力的方向与之相反。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      fricCats,
      fricCases,
      t(
        "Imagine the surface turned to ice: friction opposes the slip that would follow.",
        "设想接触面变成冰：摩擦力与将要发生的滑动方向相反。",
      ),
    ),
};

/** forcesOnABodyMiddle teaches finding the forces on a body, reading a force drawn to scale, and the direction of friction. */
export const forcesOnABodyMiddle: TopicDef = {
  id: "analysing-forces-on-a-body-middle",
  title: t("Analysing the Forces on a Body", "物体的受力分析"),
  summary: t(
    "List the forces acting on a body, read a force drawn to scale, and find which way friction acts.",
    "找出物体受到的所有力，读出按标度画出的力，判断摩擦力的方向。",
  ),
  strand: "mechanics",
  prerequisites: ["balanced-forces-middle"],
  encompasses: [],
  intro: t(
    `Before working out what a body will do, list what acts on it. Gravity is always there; every surface that touches it pushes, and may rub; every rope pulls. Nothing else: no force of motion, no force of inertia.

A force drawn to scale shows its size by its length, measured in a unit length shown beside it. And friction, the trickiest force, does not always point backwards: it is friction from the road that pushes a walker forwards.

In this lesson we list the forces on a body, read forces drawn to scale, and find the direction of friction.`,
    `要弄清物体会怎样运动，先要找出它受到哪些力。重力总是存在；每个与它接触的面都会推它，还可能有摩擦；每根绳子都会拉它。此外没有别的力：没有"运动力"，也没有"惯性力"。

按标度画的力，用线段的长度表示力的大小，标度画在旁边。最难判断的是摩擦力，它并不总是向后：正是地面的摩擦力推着走路的人向前。

这节课找出物体受到的所有力，读出按标度画出的力，并判断摩擦力的方向。`,
  ),
  knowledgePoints: [forcesOnABody, arrowLength, frictionDirection],
};

// Resultant of forces on a line

const linePairs = [
  { F1: 30, F2: 20, same: true, en: "Two pupils push a cart forwards along a level path", zh: "两名同学沿水平路面向前推小车" },
  { F1: 300, F2: 260, same: false, en: "Two teams pull on the two ends of a rope in a tug of war", zh: "拔河比赛中，两队分别拉绳子的两端" },
  {
    F1: 50,
    F2: 35,
    same: true,
    en: "A man pulls a sledge forwards while a boy pushes it from behind",
    zh: "一个人在前面拉雪橇，一个男孩在后面推",
  },
  { F1: 80, F2: 120, same: false, en: "Two dogs pull a toy rope in opposite directions", zh: "两只狗向相反方向拉一根玩具绳" },
  { F1: 12, F2: 8, same: true, en: "Two horizontal forces act on a block in the same direction", zh: "一个木块受到两个方向相同的水平力" },
  { F1: 15, F2: 6, same: false, en: "Two horizontal forces act on a block in opposite directions", zh: "一个木块受到两个方向相反的水平力" },
  { F1: 400, F2: 250, same: true, en: "Two tugs push a barge forwards along a canal", zh: "两艘拖轮沿运河向前推一艘驳船" },
  { F1: 45, F2: 60, same: false, en: "Two children pull a box in opposite directions", zh: "两个孩子向相反方向拉一只箱子" },
  { F1: 2.5, F2: 1.5, same: true, en: "Two springs pull a trolley the same way", zh: "两根弹簧向同一方向拉小车" },
  {
    F1: 9,
    F2: 4.5,
    same: false,
    en: "Two magnets pull a steel ball in opposite directions along a line",
    zh: "两块磁铁沿同一直线向相反方向吸引一个钢球",
  },
  { F1: 200, F2: 150, same: true, en: "Two oxen pull a plough forwards", zh: "两头牛向前拉犁" },
  { F1: 70, F2: 90, same: false, en: "Two pupils push a desk from its two opposite sides", zh: "两名同学从课桌相对的两侧推它" },
] as const;

const resultantOnALine: KnowledgePointDef = {
  id: "resultant-of-two-forces-on-a-line",
  title: t("Two forces on a line", "同一直线上的两个力"),
  explanation: t(
    `One force that has the same effect as several forces together is their **resultant**. For two forces along one line:

- **same direction**: $F = F_1 + F_2$, in that direction;
- **opposite directions**: $F = |F_1 - F_2|$, in the direction of the larger force.

Two pupils pushing a cart forwards with $30\\ \\mathrm{N}$ and $20\\ \\mathrm{N}$ give $50\\ \\mathrm{N}$ forwards; tug-of-war teams pulling with $300\\ \\mathrm{N}$ and $260\\ \\mathrm{N}$ give $40\\ \\mathrm{N}$ towards the stronger.

> **Watch out.** The resultant of opposite forces is never larger than the larger force: subtract, then give the larger force's direction.`,
    `如果一个力产生的作用效果跟几个力共同作用的效果相同，这个力就叫做那几个力的**合力**。同一直线上的两个力：

- **方向相同**：$F = F_1 + F_2$，方向与两力相同；
- **方向相反**：$F = |F_1 - F_2|$，方向与较大的力相同。

两名同学分别用 $30\\ \\mathrm{N}$ 和 $20\\ \\mathrm{N}$ 的力向前推车，合力为 $50\\ \\mathrm{N}$，向前；拔河双方分别用 $300\\ \\mathrm{N}$ 和 $260\\ \\mathrm{N}$ 拉绳，合力为 $40\\ \\mathrm{N}$，指向力大的一方。

> **注意。** 方向相反的两个力，合力不会大于其中较大的力：先相减，方向与较大的力相同。`,
  ),
  generate(rng) {
    const c = rng.cycle(linePairs);
    const F1 = n(c.F1);
    const F2 = n(c.F2);
    const F = c.same ? F1.add(F2) : F1.sub(F2).abs();
    return quantityProblem({
      prompt: t(
        `${c.en}, with forces of ${c.F1} N and ${c.F2} N along one line. How large is the resultant of the two forces?`,
        `${c.zh}，两个力沿同一直线，大小分别为 ${c.F1} N 和 ${c.F2} N。这两个力的合力有多大？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        {
          value: c.same ? F1.sub(F2).abs() : F1.add(F2),
          why: c.same
            ? t("Forces in the same direction add.", "方向相同的力要相加。")
            : t("Forces in opposite directions subtract.", "方向相反的力要相减。"),
        },
        { value: F1.add(F2).div(n(2)), why: t("A resultant is not an average.", "合力不是平均值。") },
      ],
      solution: withCheck(
        t(
          c.same
            ? `The two forces point the same way, so they add: $F = ${c.F1} + ${c.F2} = ${qty(F, "N")}$, in their direction.`
            : `The two forces point opposite ways, so they subtract: $F = |${c.F1} - ${c.F2}| = ${qty(F, "N")}$, in the direction of the ${Math.max(c.F1, c.F2)} N force.`,
          c.same
            ? `两个力方向相同，要相加：$F = ${c.F1} + ${c.F2} = ${qty(F, "N")}$，方向与两力相同。`
            : `两个力方向相反，要相减：$F = |${c.F1} - ${c.F2}| = ${qty(F, "N")}$，方向与 ${Math.max(c.F1, c.F2)} N 的力相同。`,
        ),
        t(
          c.same
            ? `The resultant is larger than either force. ✓`
            : `The resultant is smaller than the larger force, ${Math.max(c.F1, c.F2)} N. ✓`,
          c.same ? `合力比任何一个分力都大。✓` : `合力小于较大的分力 ${Math.max(c.F1, c.F2)} N。✓`,
        ),
      ),
    });
  },
};

const vertCases = [
  {
    G: 5,
    F: 1,
    up: false,
    en: "A ball of weight 5 N rises after being thrown straight up, with an air resistance of 1 N",
    zh: "重 5 N 的球被竖直向上抛出后上升，受到 1 N 的空气阻力",
  },
  {
    G: 5,
    F: 1,
    up: true,
    en: "A ball of weight 5 N falls straight down, with an air resistance of 1 N",
    zh: "重 5 N 的球竖直下落，受到 1 N 的空气阻力",
  },
  {
    G: 600,
    F: 900,
    up: true,
    en: "A parachutist of weight 600 N has just opened the parachute, which pulls up with 900 N",
    zh: "重 600 N 的跳伞运动员刚打开伞，伞对他向上的拉力为 900 N",
  },
  { G: 50, F: 70, up: true, en: "A rope pulls a 50 N bucket upwards with 70 N", zh: "绳子用 70 N 的力向上拉重 50 N 的水桶" },
  {
    G: 2,
    F: 5,
    up: true,
    en: "A balloon of weight 2 N is let go, with a buoyant force of 5 N on it",
    zh: "重 2 N 的气球被松开，它受到的浮力为 5 N",
  },
  {
    G: 2,
    F: 0.5,
    up: false,
    en: "A 2 N shuttlecock flies straight up, with an air resistance of 0.5 N",
    zh: "重 2 N 的毽子竖直向上飞，受到 0.5 N 的空气阻力",
  },
  {
    G: 8,
    F: 3,
    up: true,
    en: "A stone of weight 8 N sinks in water, held up by a buoyant force of 3 N, ignoring other resistance",
    zh: "重 8 N 的石块在水中下沉，受到 3 N 的浮力，不计其他阻力",
  },
  {
    G: 0.5,
    F: 2,
    up: true,
    en: "A cork of weight 0.5 N is let go under water, where the buoyant force on it is 2 N",
    zh: "重 0.5 N 的软木塞在水下被松开，它受到的浮力为 2 N",
  },
  {
    G: 1000,
    F: 1500,
    up: true,
    en: "A crane's cable pulls a 1000 N load upwards with 1500 N",
    zh: "起重机的钢绳用 1500 N 的力向上拉重 1000 N 的货物",
  },
  {
    G: 0.2,
    F: 0.05,
    up: false,
    en: "A 0.2 N table-tennis ball rises after being hit straight up, with an air resistance of 0.05 N",
    zh: "重 0.2 N 的乒乓球被竖直向上击出后上升，受到 0.05 N 的空气阻力",
  },
  {
    G: 3000,
    F: 5000,
    up: true,
    en: "A model rocket of weight 3000 N lifts off with an upward thrust of 5000 N",
    zh: "重 3000 N 的火箭模型以 5000 N 的向上推力起飞",
  },
  {
    G: 40,
    F: 10,
    up: false,
    en: "A 40 N rock is thrown straight up and rises, with an air resistance of 10 N",
    zh: "重 40 N 的石块被竖直向上抛出后上升，受到 10 N 的空气阻力",
  },
] as const;

const verticalResultant: KnowledgePointDef = {
  id: "resultant-on-a-rising-or-falling-body",
  title: t("Weight and one other force", "重力与另一个力的合力"),
  explanation: t(
    `Many bodies feel their **weight** and one other vertical force: a pull, a buoyant force, or air resistance. Find the direction of the second force first:

- a pull, a buoyant force, or air resistance on a **falling** body points **up**: $F = |G - F'|$;
- air resistance on a body **rising** points **down**, like the weight: $F = G + f$.

A $5\\ \\mathrm{N}$ ball with $1\\ \\mathrm{N}$ of air resistance has a resultant of $6\\ \\mathrm{N}$ going up and $4\\ \\mathrm{N}$ coming down.

> **Watch out.** Air resistance always opposes the motion, so its direction changes when the body turns round at the top.`,
    `许多物体受到**重力**和另一个竖直方向的力：拉力、浮力或空气阻力。先判断另一个力的方向：

- 拉力、浮力，以及**下落**物体受到的空气阻力，方向**向上**：$F = |G - F'|$；
- **上升**物体受到的空气阻力方向**向下**，与重力相同：$F = G + f$。

重 $5\\ \\mathrm{N}$ 的球受到 $1\\ \\mathrm{N}$ 的空气阻力，上升时合力为 $6\\ \\mathrm{N}$，下落时为 $4\\ \\mathrm{N}$。

> **注意。** 空气阻力总是与运动方向相反，物体到最高点转向后，阻力方向也随之改变。`,
  ),
  generate(rng) {
    const c = rng.cycle(vertCases);
    const G = n(c.G);
    const F = n(c.F);
    const R = c.up ? G.sub(F).abs() : G.add(F);
    return quantityProblem({
      prompt: t(`${c.en}. How large is the resultant of the two forces on it?`, `${c.zh}。它受到的这两个力的合力有多大？`),
      answer: R,
      unit: "N",
      mistakes: [
        {
          value: c.up ? G.add(F) : G.sub(F).abs(),
          why: c.up
            ? t("This force points up, against the weight: subtract.", "这个力向上，与重力方向相反，要相减。")
            : t("Rising, the air resistance points down, like the weight: add.", "上升时空气阻力向下，与重力同向，要相加。"),
        },
        { value: G, why: t("Combine the weight with the other force.", "要把重力和另一个力合成。") },
      ],
      solution: withCheck(
        t(
          c.up
            ? `The weight $${c.G}\\ \\mathrm{N}$ points down and the other force $${c.F}\\ \\mathrm{N}$ up, so $F = |${c.G} - ${c.F}| = ${qty(R, "N")}$, ${c.G > c.F ? "downwards" : "upwards"}.`
            : `Rising, the air resistance points down, the same way as the weight, so $F = ${c.G} + ${c.F} = ${qty(R, "N")}$, downwards.`,
          c.up
            ? `重力 $${c.G}\\ \\mathrm{N}$ 向下，另一个力 $${c.F}\\ \\mathrm{N}$ 向上，所以 $F = |${c.G} - ${c.F}| = ${qty(R, "N")}$，方向竖直${c.G > c.F ? "向下" : "向上"}。`
            : `上升时空气阻力向下，与重力同向，所以 $F = ${c.G} + ${c.F} = ${qty(R, "N")}$，方向竖直向下。`,
        ),
        t(
          c.up
            ? `Opposite forces: the resultant is less than the larger, ${Math.max(c.G, c.F)} N. ✓`
            : `Forces the same way: the resultant is more than the weight alone. ✓`,
          c.up ? `方向相反：合力小于较大的力 ${Math.max(c.G, c.F)} N。✓` : `方向相同：合力比重力还大。✓`,
        ),
      ),
    });
  },
};

const dirCats = {
  up: {
    name: t("vertically upwards", "竖直向上"),
    not: t(
      "The resultant points up only when the upward forces are larger than the downward ones.",
      "只有向上的力大于向下的力时，合力才竖直向上。",
    ),
  },
  down: {
    name: t("vertically downwards", "竖直向下"),
    not: t(
      "The resultant points down only when the downward forces are larger than the upward ones.",
      "只有向下的力大于向上的力时，合力才竖直向下。",
    ),
  },
  zero: {
    name: t("the resultant is zero", "合力为零"),
    not: t(
      "The resultant is zero only when the forces balance, at rest or at a steady speed.",
      "只有力相互平衡（静止或匀速直线运动）时，合力才为零。",
    ),
  },
} as const;

const dirCases: readonly Case<keyof typeof dirCats>[] = [
  {
    q: t(
      "A parachutist falling fast opens the parachute, and its pull is greater than his weight. Which way is the resultant force on him?",
      "快速下落的跳伞运动员打开伞，伞的拉力大于他的重力。他受到的合力方向如何？",
    ),
    k: "up",
    reason: t("The upward pull is larger: **vertically upwards**, and he slows down.", "向上的拉力较大：**竖直向上**，所以他减速。"),
  },
  {
    q: t(
      "A crane starts to lift a load from the ground, pulling harder than its weight. Which way is the resultant force on the load?",
      "起重机开始从地面吊起货物，拉力大于货物的重力。货物受到的合力方向如何？",
    ),
    k: "up",
    reason: t("The pull exceeds the weight: **vertically upwards**.", "拉力大于重力：**竖直向上**。"),
  },
  {
    q: t(
      "A cork is let go at the bottom of a bucket of water and rises faster and faster. Which way is the resultant force on it?",
      "软木塞在水桶底部被松开，越升越快。它受到的合力方向如何？",
    ),
    k: "up",
    reason: t(
      "It speeds up upwards, so the buoyant force exceeds the weight: **vertically upwards**.",
      "它向上加速，说明浮力大于重力：**竖直向上**。",
    ),
  },
  {
    q: t(
      "A hot-air balloon lifts off and rises faster and faster. Which way is the resultant force on it?",
      "热气球升空，越升越快。它受到的合力方向如何？",
    ),
    k: "up",
    reason: t("It speeds up upwards: **vertically upwards**.", "它向上加速：**竖直向上**。"),
  },
  {
    q: t(
      "A ball thrown straight up is still rising, slowing down. Which way is the resultant force on it?",
      "竖直向上抛出的球正在上升并减速。它受到的合力方向如何？",
    ),
    k: "down",
    reason: t("Weight and air resistance both point down: **vertically downwards**.", "重力和空气阻力都向下：**竖直向下**。"),
  },
  {
    q: t(
      "A ball falls faster and faster, with a little air resistance. Which way is the resultant force on it?",
      "球受到较小的空气阻力，越落越快。它受到的合力方向如何？",
    ),
    k: "down",
    reason: t("The weight is larger than the resistance: **vertically downwards**.", "重力大于阻力：**竖直向下**。"),
  },
  {
    q: t(
      "A stone sinks to the bottom of a pond, faster and faster. Which way is the resultant force on it?",
      "石块在池塘中加速下沉。它受到的合力方向如何？",
    ),
    k: "down",
    reason: t("Its weight exceeds the buoyant force and resistance: **vertically downwards**.", "重力大于浮力和阻力：**竖直向下**。"),
  },
  {
    q: t(
      "An apple has just come off the branch and starts to fall. Which way is the resultant force on it?",
      "苹果刚从树枝上脱落，开始下落。它受到的合力方向如何？",
    ),
    k: "down",
    reason: t("Only its weight acts at that instant: **vertically downwards**.", "那一刻只受重力：**竖直向下**。"),
  },
  {
    q: t("A parachutist falls at a steady speed. Which way is the resultant force on him?", "跳伞运动员匀速下降。他受到的合力方向如何？"),
    k: "zero",
    reason: t("A steady speed in a straight line is balance: **the resultant is zero**.", "匀速直线运动是平衡状态：**合力为零**。"),
  },
  {
    q: t("A lamp hangs still from the ceiling. Which way is the resultant force on it?", "电灯静止地吊在天花板下。它受到的合力方向如何？"),
    k: "zero",
    reason: t("At rest the forces balance: **the resultant is zero**.", "静止时受力平衡：**合力为零**。"),
  },
  {
    q: t(
      "A lift carries passengers up at a steady speed. Which way is the resultant force on the lift?",
      "电梯载着乘客匀速上升。电梯受到的合力方向如何？",
    ),
    k: "zero",
    reason: t("Steady speed, straight line: **the resultant is zero**.", "匀速直线运动：**合力为零**。"),
  },
  {
    q: t(
      "A raindrop falls at a steady speed near the ground. Which way is the resultant force on it?",
      "雨滴在接近地面时匀速下落。它受到的合力方向如何？",
    ),
    k: "zero",
    reason: t("Air resistance balances its weight: **the resultant is zero**.", "空气阻力与重力平衡：**合力为零**。"),
  },
];

const resultantDirection: KnowledgePointDef = {
  id: "direction-of-the-resultant",
  title: t("The direction of the resultant", "合力的方向"),
  explanation: t(
    `The resultant points the way of the larger forces, and it tells how the motion changes:

- at rest or at a **steady** speed in a straight line: the forces balance, the resultant is **zero**;
- **speeding up**: the resultant points the way it moves;
- **slowing down**: the resultant points against the motion.

So a ball still rising but slowing has a resultant pointing down, and a parachutist slowing down after opening the parachute has one pointing up.

> **Watch out.** The resultant does not point the way the body moves: it points the way its speed is changing.`,
    `合力指向较大的力那一方，它决定运动怎样改变：

- 静止或做**匀速**直线运动：受力平衡，合力为**零**；
- **加速**：合力方向与运动方向相同；
- **减速**：合力方向与运动方向相反。

所以仍在上升但正在减速的球，合力向下；打开伞后减速的跳伞运动员，合力向上。

> **注意。** 合力的方向不一定是物体运动的方向，而是速度变化的方向。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      dirCats,
      dirCases,
      t(
        "Balanced for rest or steady motion; along the motion for speeding up; against it for slowing down.",
        "静止或匀速时合力为零；加速时与运动同向；减速时与运动反向。",
      ),
    ),
};

/** resultantOnALineMiddle teaches the resultant of two forces on a line, of a weight and one other force, and its direction. */
export const resultantOnALineMiddle: TopicDef = {
  id: "resultant-of-forces-on-a-line-middle",
  title: t("Resultant of Forces on a Line", "同一直线上二力的合成"),
  summary: t(
    "Add or subtract two forces along one line, combine a weight with a pull, buoyancy or air resistance, and tell the direction of the resultant.",
    "求同一直线上两个力的合力，把重力与拉力、浮力或空气阻力合成，判断合力的方向。",
  ),
  strand: "mechanics",
  prerequisites: ["analysing-forces-on-a-body-middle"],
  encompasses: [],
  intro: t(
    `Two pupils push a cart; a tug-of-war team pulls against another. Each time several forces act, and one single force, the resultant, would have the same effect.

Along one line, the rule is simple: forces the same way add, forces opposite ways subtract, and the resultant takes the direction of the larger. The resultant then tells the story of the motion: zero for rest or a steady speed, along the motion for speeding up, against it for slowing down.

In this lesson we find resultants along a line, combine weight with another vertical force, and decide which way the resultant points.`,
    `两名同学一起推车，拔河的一队与另一队较劲。每次都有几个力同时作用，而一个力——合力——就能产生同样的效果。

同一直线上的力，规律很简单：同向相加，反向相减，合力方向与较大的力相同。合力还说明了运动的变化：静止或匀速时为零，加速时与运动同向，减速时与运动反向。

这节课求同一直线上的合力，把重力与另一个竖直方向的力合成，并判断合力的方向。`,
  ),
  knowledgePoints: [resultantOnALine, verticalResultant, resultantDirection],
};

// The sliding friction experiment

const frictionLoads = [
  { G1: 4, f1: 1.2, G2: 6 },
  { G1: 5, f1: 1, G2: 8 },
  { G1: 2, f1: 0.6, G2: 5 },
  { G1: 10, f1: 3, G2: 15 },
  { G1: 3, f1: 0.9, G2: 4 },
  { G1: 8, f1: 2, G2: 12 },
  { G1: 6, f1: 1.8, G2: 10 },
  { G1: 4, f1: 1.6, G2: 7 },
  { G1: 5, f1: 2, G2: 6 },
  { G1: 2.5, f1: 0.5, G2: 4 },
  { G1: 12, f1: 3, G2: 20 },
  { G1: 3, f1: 1.5, G2: 5 },
] as const;

const frictionAndPressing: KnowledgePointDef = {
  id: "friction-and-the-pressing-force",
  title: t("Friction and the pressing force", "滑动摩擦力与压力"),
  explanation: t(
    `The experiment shows that, on the same surface, sliding friction is **proportional to the pressing force**: double the pressing force and the friction doubles. On a level surface the pressing force is the total weight on it, so
$$\\frac{f_2}{f_1} = \\frac{G_2}{G_1}.$$
A $4\\ \\mathrm{N}$ block pulled steadily with $1.2\\ \\mathrm{N}$ needs $1.8\\ \\mathrm{N}$ once weights bring it to $6\\ \\mathrm{N}$.

> **Watch out.** Friction grows in **proportion**: it does not grow by the weight added, which would make it larger than the weight itself.`,
    `实验表明，在同一接触面上，滑动摩擦力与**压力成正比**：压力增大一倍，摩擦力也增大一倍。在水平面上压力等于物体的总重，所以
$$\\frac{f_2}{f_1} = \\frac{G_2}{G_1}$$
重 $4\\ \\mathrm{N}$ 的木块匀速拉动需要 $1.2\\ \\mathrm{N}$；加砝码使总重为 $6\\ \\mathrm{N}$ 后，需要 $1.8\\ \\mathrm{N}$。

> **注意。** 摩擦力是**成比例**增大，而不是增加的重量直接加到摩擦力上。`,
  ),
  generate(rng) {
    const c = rng.cycle(frictionLoads);
    const f2 = n(c.f1).mul(n(c.G2)).div(n(c.G1));
    return quantityProblem({
      prompt: t(
        `A block weighing ${c.G1} N is pulled at a steady speed along a level board by a spring balance held level, which reads ${c.f1} N. Weights are put on the block so that it weighs ${c.G2} N in all. What does the balance read now, pulling it steadily along the same board?`,
        `用水平拉着的弹簧测力计拉重 ${c.G1} N 的木块在水平木板上匀速运动，示数为 ${c.f1} N。在木块上加砝码，使总重为 ${c.G2} N，在同一木板上仍匀速拉动。这时测力计的示数是多少？`,
      ),
      answer: f2,
      unit: "N",
      mistakes: [
        {
          value: n(c.f1).add(n(c.G2 - c.G1)),
          why: t(
            "Friction grows in proportion to the pressing force, not by the weight added.",
            "摩擦力与压力成正比，不是把增加的重量直接加上去。",
          ),
        },
        { value: n(c.f1), why: t("A larger pressing force means more friction.", "压力增大，摩擦力也增大。") },
      ],
      solution: withCheck(
        t(
          `At a steady speed the reading equals the friction. The pressing force grows from ${c.G1} N to ${c.G2} N on the same board, so $f_2 = ${c.f1} \\times \\frac{${c.G2}}{${c.G1}} = ${qty(f2, "N")}$.`,
          `匀速时示数等于摩擦力。在同一木板上，压力从 ${c.G1} N 增大到 ${c.G2} N，所以 $f_2 = ${c.f1} \\times \\frac{${c.G2}}{${c.G1}} = ${qty(f2, "N")}$。`,
        ),
        t(
          `$\\frac{${c.f1}}{${c.G1}} = \\frac{${show(f2)}}{${c.G2}} = ${show(n(c.f1).div(n(c.G1)))}$: the friction is the same fraction of the pressing force. ✓`,
          `$\\frac{${c.f1}}{${c.G1}} = \\frac{${show(f2)}}{${c.G2}} = ${show(n(c.f1).div(n(c.G1)))}$：摩擦力占压力的比例不变。✓`,
        ),
      ),
    });
  },
};

const experimentBank: readonly Situation[] = [
  {
    q: t(
      "To test whether sliding friction depends on the area of contact, what should be done?",
      "要探究滑动摩擦力是否与接触面积有关，应怎样做？",
    ),
    a: t("Pull the same block lying flat and then on its side along the same board", "把同一木块平放和侧放，在同一木板上拉动"),
    wrong: [
      {
        text: t("Pull a large block and a small block along the same board", "在同一木板上拉一大一小两个木块"),
        why: t("Different blocks have different weights, so the pressing force changes too.", "不同木块的重力不同，压力也变了。"),
      },
      {
        text: t("Pull the block flat on wood and on its side on a towel", "木块平放在木板上、侧放在毛巾上拉动"),
        why: t("That changes the roughness as well as the area.", "这同时改变了接触面的粗糙程度。"),
      },
    ],
    reason: t(
      "Change only the area: **the same block flat and on its side, on the same board**.",
      "只改变接触面积：**同一木块平放和侧放，在同一木板上**。",
    ),
  },
  {
    q: t(
      "To test whether sliding friction depends on the pressing force, what should be done?",
      "要探究滑动摩擦力是否与压力大小有关，应怎样做？",
    ),
    a: t("Put weights on the same block and pull it along the same board", "在同一木块上加砝码，在同一木板上拉动"),
    wrong: [
      {
        text: t("Pull the block on a board and then on a towel", "在木板上和毛巾上分别拉动木块"),
        why: t("That changes the roughness, not the pressing force.", "这改变的是粗糙程度，不是压力。"),
      },
      {
        text: t("Pull the block faster and then slower", "先快后慢地拉动木块"),
        why: t("That changes the speed, not the pressing force.", "这改变的是速度，不是压力。"),
      },
    ],
    reason: t(
      "Change only the pressing force: **weights on the same block, on the same board**.",
      "只改变压力：**在同一木块上加砝码，在同一木板上**。",
    ),
  },
  {
    q: t(
      "To test whether sliding friction depends on the roughness of the surface, what should be done?",
      "要探究滑动摩擦力是否与接触面的粗糙程度有关，应怎样做？",
    ),
    a: t(
      "Pull the same block, with the same weights, along a board and then along a towel",
      "同一木块、同样的砝码，分别在木板和毛巾上拉动",
    ),
    wrong: [
      {
        text: t("Pull the block along a towel with weights and along a board without", "在毛巾上加砝码拉、在木板上不加砝码拉"),
        why: t("The pressing force must stay the same.", "压力必须保持不变。"),
      },
      {
        text: t("Pull the block flat and on its side along the board", "在木板上把木块平放和侧放拉动"),
        why: t("That changes the area, not the roughness.", "这改变的是接触面积，不是粗糙程度。"),
      },
    ],
    reason: t(
      "Change only the roughness: **the same block and weights on a board and on a towel**.",
      "只改变粗糙程度：**同一木块和砝码，分别在木板和毛巾上**。",
    ),
  },
  {
    q: t("Why must the block be pulled at a steady speed in this experiment?", "这个实验中为什么要匀速拉动木块？"),
    a: t("So that the pull balances the friction and the reading equals it", "使拉力与摩擦力平衡，示数等于摩擦力"),
    wrong: [
      {
        text: t("So that the friction stays small", "使摩擦力保持较小"),
        why: t("The speed does not change sliding friction.", "速度不影响滑动摩擦力的大小。"),
      },
      {
        text: t("So that the block does not tip over", "使木块不翻倒"),
        why: t("The reason is the balance of forces.", "原因是二力平衡。"),
      },
    ],
    reason: t(
      "At a steady speed the two horizontal forces balance: **the reading equals the friction**.",
      "匀速时水平方向二力平衡：**示数等于摩擦力**。",
    ),
  },
  {
    q: t("Why must the spring balance be held level while pulling?", "拉动时为什么弹簧测力计要沿水平方向？"),
    a: t("So that the pull lies along the friction, which is horizontal", "使拉力与水平方向的摩擦力在同一直线上"),
    wrong: [
      {
        text: t("So that the balance reads more", "使测力计示数更大"),
        why: t("The aim is a pull equal to the friction, not a larger reading.", "目的是使拉力等于摩擦力，不是示数更大。"),
      },
      {
        text: t("So that the block moves faster", "使木块运动得更快"),
        why: t("The speed does not matter, only that it is steady.", "速度大小无关紧要，只要匀速。"),
      },
    ],
    reason: t(
      "A slanting pull would partly lift the block and not lie along the friction: hold it **level, along the friction**.",
      "斜拉会把木块向上提一些，拉力也不与摩擦力在同一直线上：要**水平拉，与摩擦力在同一直线上**。",
    ),
  },
  {
    q: t(
      "Trial 1: a block of 3 N on a board needs 0.6 N. Trial 2: the same block on a towel needs 1.2 N. What do the two trials show?",
      "实验 1：重 3 N 的木块在木板上需要 0.6 N 的拉力；实验 2：同一木块在毛巾上需要 1.2 N。这两次实验说明什么？",
    ),
    a: t("The rougher the surface, the larger the friction", "接触面越粗糙，摩擦力越大"),
    wrong: [
      {
        text: t("The heavier the block, the larger the friction", "木块越重，摩擦力越大"),
        why: t("The block's weight did not change.", "木块的重力没有改变。"),
      },
      {
        text: t("Friction does not depend on the surface", "摩擦力与接触面无关"),
        why: t("The readings differ, so it does.", "两次示数不同，说明有关。"),
      },
    ],
    reason: t(
      "Only the surface changed, and the friction doubled: **the rougher the surface, the larger the friction**.",
      "只改变了接触面，摩擦力增大一倍：**接触面越粗糙，摩擦力越大**。",
    ),
  },
  {
    q: t(
      "Trial 1: a block of 2 N on a board needs 0.4 N. Trial 2: with 1 N of weights added, on the same board, it needs 0.6 N. What do the two trials show?",
      "实验 1：重 2 N 的木块在木板上需要 0.4 N；实验 2：加 1 N 砝码后在同一木板上需要 0.6 N。这两次实验说明什么？",
    ),
    a: t("The larger the pressing force, the larger the friction", "压力越大，摩擦力越大"),
    wrong: [
      {
        text: t("The rougher the surface, the larger the friction", "接触面越粗糙，摩擦力越大"),
        why: t("The surface was the same board.", "接触面是同一块木板。"),
      },
      {
        text: t("Friction equals the weight added", "摩擦力等于增加的重力"),
        why: t("The friction rose by 0.2 N, not by 1 N.", "摩擦力只增加了 0.2 N，不是 1 N。"),
      },
    ],
    reason: t(
      "Only the pressing force changed: **the larger the pressing force, the larger the friction**.",
      "只改变了压力：**压力越大，摩擦力越大**。",
    ),
  },
  {
    q: t(
      "It is hard to pull the block at a steady speed. What improvement gives a steady reading?",
      "很难拉着木块做匀速运动。怎样改进可以得到稳定的示数？",
    ),
    a: t("Fix the balance and the block, and pull the board out from under the block", "把测力计和木块固定，拉动木块下面的木板"),
    wrong: [
      { text: t("Pull the block faster", "拉得更快一些"), why: t("A faster pull is no steadier.", "拉得更快并不能更稳定。") },
      {
        text: t("Use a stronger spring balance", "换一个量程更大的测力计"),
        why: t("The problem is the unsteady speed, not the range.", "问题在于速度不稳，不在于量程。"),
      },
    ],
    reason: t(
      "The block stays still while the board slides under it: **fix the balance and the block, and pull the board**; the board need not move steadily.",
      "木块静止，木板在它下面滑动：**固定测力计和木块，拉动木板**，木板不必匀速。",
    ),
  },
  {
    q: t(
      "In the improved set-up, the block is held still by a fixed balance while the board is pulled out faster. What happens to the reading?",
      "改进后的装置中，木块由固定的测力计拉住保持静止，把木板拉得更快。测力计的示数怎样变化？",
    ),
    a: t("It stays the same", "保持不变"),
    wrong: [
      { text: t("It increases", "变大"), why: t("Sliding friction does not depend on the speed.", "滑动摩擦力与速度无关。") },
      { text: t("It decreases", "变小"), why: t("Neither the pressing force nor the surface changed.", "压力和接触面都没有改变。") },
    ],
    reason: t(
      "The friction on the block depends only on the pressing force and the surface: the reading **stays the same**.",
      "木块受到的摩擦力只与压力和接触面有关：示数**保持不变**。",
    ),
  },
  {
    q: t(
      "A block pulled steadily along a board reads 0.8 N lying flat and 0.8 N on its side. What does this show?",
      "木块平放和侧放在同一木板上匀速拉动，示数都是 0.8 N。这说明什么？",
    ),
    a: t("Sliding friction does not depend on the area of contact", "滑动摩擦力与接触面积无关"),
    wrong: [
      {
        text: t("Sliding friction depends on the area of contact", "滑动摩擦力与接触面积有关"),
        why: t("The readings are equal.", "两次示数相等。"),
      },
      {
        text: t("Sliding friction depends on the speed", "滑动摩擦力与速度有关"),
        why: t("The speed was not what changed.", "改变的不是速度。"),
      },
    ],
    reason: t(
      "Only the area changed, and the friction did not: **it does not depend on the area of contact**.",
      "只改变了接触面积，摩擦力不变：**与接触面积无关**。",
    ),
  },
  {
    q: t(
      "Which method is used when only one factor is changed at a time in this experiment?",
      "在这个实验中每次只改变一个因素，用的是什么方法？",
    ),
    a: t("Controlling variables", "控制变量法"),
    wrong: [
      {
        text: t("Accumulation", "累积法"),
        why: t("Accumulation measures many small things together.", "累积法是把许多微小量合起来测量。"),
      },
      {
        text: t("Equivalent substitution", "等效替代法"),
        why: t("Nothing is being replaced by something equivalent.", "这里没有用等效的东西替代。"),
      },
    ],
    reason: t(
      "Keeping the other factors fixed while one changes is **controlling variables**.",
      "改变一个因素、保持其他因素不变，是**控制变量法**。",
    ),
  },
  {
    q: t(
      "A block is pulled steadily along a board, once at 0.1 m/s and once at 0.3 m/s, and both times the balance reads 0.5 N. What does this show?",
      "木块在木板上分别以 0.1 m/s 和 0.3 m/s 被匀速拉动，测力计示数都是 0.5 N。这说明什么？",
    ),
    a: t("Sliding friction does not depend on the speed", "滑动摩擦力与速度无关"),
    wrong: [
      {
        text: t("Sliding friction grows with the speed", "滑动摩擦力随速度增大而增大"),
        why: t("The readings are equal.", "两次示数相等。"),
      },
      {
        text: t("Faster pulling needs a stronger pull", "拉得越快需要的拉力越大"),
        why: t("Both pulls were 0.5 N.", "两次拉力都是 0.5 N。"),
      },
    ],
    reason: t(
      "Only the speed changed, and the friction did not: **it does not depend on the speed**.",
      "只改变了速度，摩擦力不变：**与速度无关**。",
    ),
  },
];

const controllingVariables: KnowledgePointDef = {
  id: "controlling-variables-in-the-friction-experiment",
  title: t("Planning the friction experiment", "探究滑动摩擦力的实验设计"),
  explanation: t(
    `To find what sliding friction depends on, change **one factor at a time** and keep the others fixed: **controlling variables**.

| Factor tested | Change | Keep the same |
| :--- | :--- | :--- |
| pressing force | weights on the block | surface |
| roughness | board, then towel | block and weights |
| area | flat, then on its side | block, weights, surface |

Pull with a **level** balance at a **steady speed**, so the reading equals the friction. Better still, fix the balance and the block and pull the board out: the reading is steady however the board moves.

> **Watch out.** A comparison counts only if exactly one factor differs between the two trials.`,
    `探究滑动摩擦力与哪些因素有关时，每次只**改变一个因素**，保持其他因素不变：这就是**控制变量法**。

| 探究的因素 | 改变 | 保持不变 |
| :--- | :--- | :--- |
| 压力 | 在木块上加砝码 | 接触面 |
| 粗糙程度 | 木板换成毛巾 | 木块和砝码 |
| 接触面积 | 平放换成侧放 | 木块、砝码、接触面 |

测力计要**水平**拉动，木块要**匀速**运动，示数才等于摩擦力。更好的办法是把测力计和木块固定，拉动下面的木板：无论木板怎样运动，示数都稳定。

> **注意。** 两次实验之间只能有一个因素不同，比较才有意义。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      experimentBank,
      t(
        "Exactly one factor changes between the two trials; the reading equals the friction only in balance.",
        "两次实验只有一个因素不同；只有在平衡时示数才等于摩擦力。",
      ),
    ),
};

const boards = [
  { F: 5, r: 2 },
  { F: 8, r: 3 },
  { F: 6, r: 1.5 },
  { F: 10, r: 4 },
  { F: 4.5, r: 1.2 },
  { F: 12, r: 5 },
  { F: 7, r: 2.5 },
  { F: 9, r: 3.6 },
  { F: 3.5, r: 0.8 },
  { F: 15, r: 6 },
  { F: 6.4, r: 2.4 },
  { F: 11, r: 3.5 },
] as const;

/** boardPull draws a block on a board, held by a spring balance fixed to a wall, while a force pulls the board the other way. */
function boardPull(reading: string): string {
  const wall = `<line x1="20" y1="40" x2="20" y2="107" stroke-width="2.5"/>`;
  const balance = `<line x1="20" y1="80" x2="40" y2="80"/><rect x="40" y="70" width="50" height="20" rx="3"/><line x1="50" y1="80" x2="80" y2="80" stroke-width="1"/><line x1="90" y1="80" x2="120" y2="80"/>${label(65, 62, reading)}`;
  const block = `<rect x="120" y="65" width="60" height="30" fill="currentColor" fill-opacity="0.15"/>`;
  const board = `<rect x="90" y="95" width="200" height="12" fill="currentColor" fill-opacity="0.08"/>`;
  const floor = `<line x1="10" y1="107" x2="350" y2="107"/><g stroke-width="1">${Array.from({ length: 12 }, (_, i) => `<line x1="${20 + i * 28}" y1="107" x2="${12 + i * 28}" y2="115"/>`).join("")}</g>`;
  const pull = `<g class="accent" stroke-width="2"><line x1="290" y1="101" x2="330" y2="101"/><polygon points="342,101 330,96 330,106" fill="currentColor" stroke="none"/></g>${label(332, 90, "F")}`;
  return svg(360, 122, `${wall}${balance}${board}${block}${floor}${pull}`);
}

const boardFriction: KnowledgePointDef = {
  id: "friction-in-the-board-pulling-set-up",
  title: t("Pulling the board out", "拉动木板的装置"),
  explanation: t(
    `In the improved set-up a block rests on a board and is tied to a spring balance fixed to a wall. A force $F$ pulls the board out from under it. The block stays still, so the balance reading equals the **friction between block and board**, whatever the board's speed.

The board feels two frictions, both against its motion: from the block, $f_1$ (equal to the reading), and from the floor, $f_2$. When the board moves at a steady speed,
$$F = f_1 + f_2, \\qquad f_2 = F - f_1.$$

> **Watch out.** The balance reads only the friction on the block; the pull on the board must also overcome the floor.`,
    `改进后的装置中，木块放在木板上，用固定在墙上的弹簧测力计拉住。用力 $F$ 把木板从木块下面拉出。木块静止，测力计的示数等于**木块与木板之间的摩擦力**，与木板运动的快慢无关。

木板受到两个摩擦力，方向都与它的运动方向相反：木块对它的摩擦力 $f_1$（等于示数），地面对它的摩擦力 $f_2$。木板匀速运动时
$$F = f_1 + f_2,\\qquad f_2 = F - f_1$$

> **注意。** 测力计只测出木块受到的摩擦力；拉木板的力还要克服地面的摩擦。`,
  ),
  generate(rng) {
    const c = rng.cycle(boards);
    const f2 = n(c.F).sub(n(c.r));
    return {
      ...quantityProblem({
        prompt: t(
          `As in the figure, a block on a board is held by a spring balance fixed to the wall, which reads ${c.r} N. A force of ${c.F} N pulls the board to the right at a steady speed. What is the friction of the floor on the board?`,
          `如图，木板上的木块被固定在墙上的弹簧测力计拉住，测力计示数为 ${c.r} N。用 ${c.F} N 的力向右匀速拉动木板。地面对木板的摩擦力是多少？`,
        ),
        answer: f2,
        unit: "N",
        mistakes: [
          {
            value: n(c.F),
            why: t("Part of the pull overcomes the friction from the block.", "拉力还有一部分用来克服木块对木板的摩擦力。"),
          },
          { value: n(c.r), why: t("That is the friction between block and board.", "这是木块与木板之间的摩擦力。") },
          {
            value: n(c.F).add(n(c.r)),
            why: t("Both frictions oppose the pull: subtract the block's.", "两个摩擦力都与拉力方向相反，要减去木块的摩擦力。"),
          },
        ],
        solution: withCheck(
          t(
            `The block is still, so the friction between it and the board equals the reading, $${c.r}\\ \\mathrm{N}$; on the board it points left. The board moves steadily, so $F = f_1 + f_2$ and $f_2 = ${c.F} - ${c.r} = ${qty(f2, "N")}$, to the left.`,
            `木块静止，它与木板间的摩擦力等于示数 $${c.r}\\ \\mathrm{N}$；木板受到的这个摩擦力向左。木板匀速运动，所以 $F = f_1 + f_2$，$f_2 = ${c.F} - ${c.r} = ${qty(f2, "N")}$，方向向左。`,
          ),
          t(
            `$${c.r} + ${show(f2)} = ${c.F}\\ \\mathrm{N}$: the two frictions balance the pull. ✓`,
            `$${c.r} + ${show(f2)} = ${c.F}\\ \\mathrm{N}$：两个摩擦力与拉力平衡。✓`,
          ),
        ),
      }),
      figure: fig(
        boardPull(`${c.r} N`),
        `A block on a board, tied to a spring balance fixed to a wall on the left that reads ${c.r} N; a force F pulls the board to the right along the floor.`,
        `木板上的木块用固定在左侧墙上的弹簧测力计拉住，示数为 ${c.r} N；拉力 F 沿地面向右拉木板。`,
      ),
    };
  },
};

/** slidingFrictionExperimentMiddle teaches friction in proportion to the pressing force, planning the experiment, and the board-pulling set-up. */
export const slidingFrictionExperimentMiddle: TopicDef = {
  id: "the-sliding-friction-experiment-middle",
  title: t("The Sliding Friction Experiment", "探究影响滑动摩擦力大小的因素"),
  summary: t(
    "Scale friction with the pressing force, plan the experiment by controlling variables, and analyse the set-up in which the board is pulled out.",
    "根据压力的变化求摩擦力，用控制变量法设计实验，分析拉动木板的改进装置。",
  ),
  strand: "mechanics",
  prerequisites: ["balanced-forces-middle"],
  encompasses: [],
  intro: t(
    `A block, a board, a towel, some weights and a spring balance are enough to find what sliding friction depends on. The trick is to change one thing at a time.

The results are clean: friction grows in proportion to the pressing force and with the roughness of the surfaces, and it does not care about the area of contact or the speed. Measuring it well needs a steady pull, or, better, a clever reversal: hold the block still and pull the board out from under it.

In this lesson we use the proportion, plan the trials, and analyse the improved set-up.`,
    `一个木块、一块木板、一条毛巾、几个砝码和一个弹簧测力计，就能找出滑动摩擦力与哪些因素有关。关键是每次只改变一个因素。

结论很清楚：摩擦力与压力成正比，接触面越粗糙摩擦力越大，而与接触面积和速度无关。要测准它，需要匀速拉动；更巧妙的办法是反过来——让木块不动，把木板从下面拉出来。

这节课运用正比关系，设计实验步骤，并分析改进后的装置。`,
  ),
  knowledgePoints: [frictionAndPressing, controllingVariables, boardFriction],
};

// Inertia in daily life

const dropCats = {
  below: {
    name: t("directly below the point where it was let go", "正下方"),
    not: t("It lands directly below only when the vehicle keeps a steady speed.", "只有车辆保持匀速时，物体才落在正下方。"),
  },
  ahead: {
    name: t("ahead of that point", "正下方的前面"),
    not: t("It lands ahead only when the vehicle slows down under it.", "只有车辆在它下落时减速，物体才落在前面。"),
  },
  behind: {
    name: t("behind that point", "正下方的后面"),
    not: t("It lands behind only when the vehicle speeds up under it.", "只有车辆在它下落时加速，物体才落在后面。"),
  },
} as const;

const dropCases: readonly Case<keyof typeof dropCats>[] = [
  {
    q: t(
      "A passenger in a train moving at a steady speed drops a coin. Where on the floor does it land, compared with the point below her hand?",
      "在匀速行驶的列车里，乘客让一枚硬币自由落下。硬币落在她手的正下方、前面还是后面？",
    ),
    k: "below",
    reason: t(
      "The coin keeps the train's speed and so does the floor: **directly below**.",
      "硬币保持与列车相同的速度，地板也一样：**正下方**。",
    ),
  },
  {
    q: t(
      "A sailor drops a spanner from the top of the mast of a ship sailing at a steady speed. Where does it land, compared with the foot of the mast?",
      "船匀速航行，水手从桅杆顶上让扳手落下。扳手落在桅杆底部的什么位置？",
    ),
    k: "below",
    reason: t(
      "It keeps the ship's speed while falling: **directly below**, at the foot of the mast.",
      "下落时它保持船的速度：**正下方**，落在桅杆底部。",
    ),
  },
  {
    q: t(
      "A bus moves at a steady speed along a straight road. A passenger drops a key. Where does it land?",
      "公交车沿平直公路匀速行驶，乘客的钥匙掉落。钥匙落在哪里？",
    ),
    k: "below",
    reason: t("Key and bus share one steady speed: **directly below**.", "钥匙和公交车速度相同且不变：**正下方**。"),
  },
  {
    q: t(
      "A boy jumps straight up in a train moving at a steady speed. Where does he land, compared with where he took off?",
      "男孩在匀速行驶的列车中竖直向上跳起。他落在起跳点的什么位置？",
    ),
    k: "below",
    reason: t(
      "He keeps the train's speed in the air: he lands **directly below** the point he left, on the same spot.",
      "他在空中保持与列车相同的速度：落回**原处**。",
    ),
  },
  {
    q: t(
      "A train brakes, and at that moment a passenger drops a coin. Where does it land, compared with the point below her hand?",
      "列车刹车，这时乘客让一枚硬币落下。硬币落在她手正下方的什么位置？",
    ),
    k: "ahead",
    reason: t("The coin keeps its speed while the floor slows: it lands **ahead**.", "硬币保持原来的速度，地板却减速了：落在**前面**。"),
  },
  {
    q: t(
      "A car slows down, and at that moment a passenger drops a sweet. Where does it land?",
      "汽车减速，这时乘客手中的糖果掉落。糖果落在哪里？",
    ),
    k: "ahead",
    reason: t("The sweet keeps the old, faster speed: **ahead**.", "糖果保持原来较大的速度：落在**前面**。"),
  },
  {
    q: t(
      "A girl jumps straight up in a train that is braking. Where does she land, compared with where she took off?",
      "列车正在刹车，女孩在车厢中竖直向上跳起。她落在起跳点的什么位置？",
    ),
    k: "ahead",
    reason: t(
      "In the air she keeps her speed while the train slows: she lands **ahead**.",
      "在空中她保持原速，列车却减速了：落在**前面**。",
    ),
  },
  {
    q: t(
      "A bus pulls up at a stop, slowing down, as a passenger's pen falls from his hand. Where does it land?",
      "公交车进站减速时，乘客手中的笔掉落。笔落在哪里？",
    ),
    k: "ahead",
    reason: t("The pen keeps its speed while the bus slows: **ahead**.", "笔保持原来的速度，公交车减速：落在**前面**。"),
  },
  {
    q: t(
      "A train speeds up out of a station, and at that moment a passenger drops a coin. Where does it land?",
      "列车出站加速，这时乘客让一枚硬币落下。硬币落在哪里？",
    ),
    k: "behind",
    reason: t(
      "The coin keeps its slower speed while the floor speeds up: it lands **behind**.",
      "硬币保持原来较小的速度，地板却加速了：落在**后面**。",
    ),
  },
  {
    q: t(
      "A bus starts off from a stop as a passenger's key falls. Where does it land?",
      "公交车起步加速时，乘客的钥匙掉落。钥匙落在哪里？",
    ),
    k: "behind",
    reason: t("The bus gains speed under the falling key: **behind**.", "钥匙下落时公交车在加速：落在**后面**。"),
  },
  {
    q: t(
      "A boy jumps straight up in a train that is speeding up. Where does he land, compared with where he took off?",
      "列车正在加速，男孩在车厢中竖直向上跳起。他落在起跳点的什么位置？",
    ),
    k: "behind",
    reason: t("The train speeds up under him: he lands **behind**.", "他在空中时列车加速：落在**后面**。"),
  },
  {
    q: t(
      "A plane speeds up along the runway as a passenger drops a pen. Where does it land?",
      "飞机在跑道上加速滑行，乘客的笔掉落。笔落在哪里？",
    ),
    k: "behind",
    reason: t("The pen keeps its old speed while the plane speeds up: **behind**.", "笔保持原来的速度，飞机加速：落在**后面**。"),
  },
];

const droppedBody: KnowledgePointDef = {
  id: "where-a-dropped-body-lands",
  title: t("Where a dropped body lands", "车内下落物体的落点"),
  explanation: t(
    `A body let go in a moving vehicle keeps, by inertia, the **forward speed it had** when let go, while it falls. Where it lands depends on what the vehicle does meanwhile:

- **steady** speed: the floor keeps pace, and it lands **directly below**;
- **slowing down**: the floor falls behind it, and it lands **ahead**;
- **speeding up**: the floor runs ahead of it, and it lands **behind**.

A person jumping straight up in a vehicle is no different.

> **Watch out.** At a steady speed the body does not "fall behind": it moves forwards with the vehicle all the way down.`,
    `在运动的车辆中松开的物体，由于惯性，下落过程中保持松开时**向前的速度**。它落在哪里，取决于车辆在这段时间里怎样运动：

- **匀速**：地板与它同步前进，落在**正下方**；
- **减速**：地板落后于它，落在**前面**；
- **加速**：地板超前于它，落在**后面**。

人在车中竖直向上跳起，道理也一样。

> **注意。** 匀速时物体不会"落在后面"：它一路随车一起向前运动。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      dropCats,
      dropCases,
      t(
        "The falling body keeps its forward speed; compare it with what the vehicle does.",
        "下落的物体保持原来向前的速度，把它与车辆的运动比较。",
      ),
    ),
};

const tipCats = {
  forwards: {
    name: t("forwards", "向前"),
    not: t("Things lurch forwards when the vehicle slows down or stops.", "车辆减速或停止时，物体才向前冲。"),
  },
  backwards: {
    name: t("backwards", "向后"),
    not: t("Things lurch backwards when the vehicle starts or speeds up.", "车辆启动或加速时，物体才向后倾。"),
  },
} as const;

const tipCases: readonly Case<keyof typeof tipCats>[] = [
  {
    q: t(
      "A basin of water stands on a cart that suddenly starts forwards. Which way does the water spill?",
      "一盆水放在小车上，小车突然向前启动。水向哪边洒出？",
    ),
    k: "backwards",
    reason: t(
      "The basin moves off while the water tends to stay: it spills **backwards**.",
      "盆随车启动，水由于惯性保持静止：向**后**洒出。",
    ),
  },
  {
    q: t(
      "A toy hangs on a string from the mirror of a car that speeds up. Which way does it swing?",
      "汽车后视镜上用绳挂着一个小挂件，汽车加速时挂件向哪边摆？",
    ),
    k: "backwards",
    reason: t("The car speeds up under it: it swings **backwards**.", "汽车加速，挂件保持原速：向**后**摆。"),
  },
  {
    q: t(
      "A ball lies on the smooth floor of a train that speeds up. Which way does it roll, relative to the train?",
      "小球放在列车光滑的地板上，列车加速时小球相对于列车向哪边滚？",
    ),
    k: "backwards",
    reason: t("The ball keeps its speed while the train gains: **backwards**.", "小球保持原速，列车加速：向**后**滚。"),
  },
  {
    q: t(
      "A book lies on the shelf below the windscreen of a car that suddenly speeds up. Which way does it slide?",
      "书放在汽车前挡风玻璃下的台面上，汽车突然加速时书向哪边滑？",
    ),
    k: "backwards",
    reason: t("The car leaps forwards and the book tends to stay: **backwards**.", "汽车向前冲，书由于惯性保持原来的状态：向**后**滑。"),
  },
  {
    q: t(
      "A cup of tea stands on the tray of a plane that speeds up along the runway. Which way does the tea spill?",
      "飞机在跑道上加速滑行，小桌板上的一杯茶向哪边洒？",
    ),
    k: "backwards",
    reason: t("The cup speeds up with the plane; the tea lags: **backwards**.", "杯子随飞机加速，茶水落后：向**后**洒。"),
  },
  {
    q: t(
      "A boy stands on a sledge when the horse pulling it suddenly sets off. Which way does he fall?",
      "男孩站在雪橇上，拉雪橇的马突然起步。他向哪边倒？",
    ),
    k: "backwards",
    reason: t("His feet move off with the sledge while his body stays: **backwards**.", "脚随雪橇前进，身体保持静止：向**后**倒。"),
  },
  {
    q: t(
      "A basin of water stands on a cart that suddenly stops. Which way does the water spill?",
      "一盆水放在行驶的小车上，小车突然停下。水向哪边洒出？",
    ),
    k: "forwards",
    reason: t("The basin stops while the water keeps moving: it spills **forwards**.", "盆停下，水由于惯性继续向前：向**前**洒出。"),
  },
  {
    q: t(
      "A toy hangs on a string from the mirror of a car that brakes. Which way does it swing?",
      "汽车后视镜上用绳挂着一个小挂件，汽车刹车时挂件向哪边摆？",
    ),
    k: "forwards",
    reason: t("The car slows and the toy keeps going: **forwards**.", "汽车减速，挂件保持原速：向**前**摆。"),
  },
  {
    q: t(
      "A ball lies on the smooth floor of a train that brakes. Which way does it roll, relative to the train?",
      "小球放在列车光滑的地板上，列车刹车时小球相对于列车向哪边滚？",
    ),
    k: "forwards",
    reason: t("The ball keeps its speed while the train slows: **forwards**.", "小球保持原速，列车减速：向**前**滚。"),
  },
  {
    q: t("A train brakes hard. Which way do suitcases on the luggage rack slide?", "列车紧急刹车，行李架上的箱子向哪边滑？"),
    k: "forwards",
    reason: t("They keep moving as the train slows: **forwards**.", "列车减速，箱子保持原来的运动：向**前**滑。"),
  },
  {
    q: t(
      "The front wheel of a bicycle hits a kerb and stops. Which way is the rider thrown?",
      "自行车的前轮撞到路沿突然停住，骑车人向哪边冲出？",
    ),
    k: "forwards",
    reason: t(
      "The bicycle stops and the rider keeps going: **forwards**, over the handlebars.",
      "自行车停住，人保持原来的运动：向**前**冲出。",
    ),
  },
  {
    q: t("A runner's foot catches on a stone. Which way does she fall?", "跑步者的脚被石头绊住。她向哪边倒？"),
    k: "forwards",
    reason: t("Her foot stops while her body runs on: **forwards**.", "脚停住，身体保持向前的运动：向**前**倒。"),
  },
];

const whichWay: KnowledgePointDef = {
  id: "which-way-it-lurches",
  title: t("Which way it lurches", "向前还是向后"),
  explanation: t(
    `When a vehicle changes speed, whatever is **not firmly fixed** to it keeps its old motion by inertia, and so moves relative to the vehicle:

- the vehicle **starts or speeds up**: loose things lag **backwards**;
- the vehicle **slows down or stops**: loose things go on **forwards**.

The same holds for any body whose bottom part is stopped or set moving while its top part is free: a runner tripping falls forwards.

> **Watch out.** Nothing is pushed backwards or forwards: the loose thing keeps its motion, and the vehicle changes under it.`,
    `车辆的速度改变时，**没有牢固固定**在车上的物体，由于惯性保持原来的运动状态，因而相对于车辆运动：

- 车辆**启动或加速**：没固定的物体向**后**倾；
- 车辆**减速或停止**：没固定的物体向**前**冲。

物体的下部突然停止或开始运动、上部却自由时也一样：跑步时被绊，人向前倒。

> **注意。** 并没有力把物体向前或向后推：是物体保持原来的运动，而车辆的运动改变了。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      tipCats,
      tipCases,
      t("The loose part keeps its old motion while the vehicle changes speed.", "没有固定的部分保持原来的运动，而车辆的速度改变了。"),
    ),
};

const inertiaBank: readonly Situation[] = [
  {
    q: t(
      "A hammer's head is loose. Why does knocking the end of its handle on the ground tighten it?",
      "锤头松了，把锤柄的一端在地上撞几下就紧了。这是为什么？",
    ),
    a: t("The handle stops, and the head keeps moving down onto it", "锤柄停止运动，锤头由于惯性继续向下运动而套紧"),
    wrong: [
      { text: t("The ground pushes the head down", "地面把锤头往下压"), why: t("The ground touches only the handle.", "地面只接触锤柄。") },
      {
        text: t("The head's weight grows in the knock", "撞击时锤头的重力变大"),
        why: t("Its weight does not change.", "锤头的重力不会改变。"),
      },
    ],
    reason: t(
      "**The handle stops, and the head keeps moving down onto it** by inertia.",
      "**锤柄停止运动，锤头由于惯性继续向下运动而套紧**。",
    ),
  },
  {
    q: t("Why is a clinical thermometer shaken before use?", "使用体温计前为什么要甩几下？"),
    a: t(
      "The glass stops at the end of the shake, and the mercury keeps going down into the bulb",
      "甩动停止时玻璃管停下，水银由于惯性继续向下回到玻璃泡",
    ),
    wrong: [
      {
        text: t("Shaking cools the mercury", "甩动使水银冷却"),
        why: t("The mercury is moved, not cooled.", "水银是被甩下去的，不是冷却的。"),
      },
      { text: t("Shaking makes the mercury heavier", "甩动使水银变重"), why: t("Its weight does not change.", "水银的重力不变。") },
    ],
    reason: t(
      "**The glass stops, and the mercury keeps moving into the bulb** by inertia.",
      "**玻璃管停下，水银由于惯性继续运动回到玻璃泡**。",
    ),
  },
  {
    q: t("Why can a sprinter not stop right at the finishing line?", "短跑运动员为什么不能在终点线上立刻停下？"),
    a: t("She has inertia and keeps moving forwards", "她具有惯性，要保持向前运动"),
    wrong: [
      { text: t("She is pushed on by a force of inertia", "她受到惯性力的推动"), why: t("Inertia is not a force.", "惯性不是力。") },
      { text: t("The air pushes her forwards", "空气推着她向前"), why: t("Air resists her motion.", "空气阻碍她的运动。") },
    ],
    reason: t(
      "**She has inertia and keeps moving forwards**; it takes some distance for friction to stop her.",
      "**她具有惯性，要保持向前运动**；摩擦力需要一段距离才能使她停下。",
    ),
  },
  {
    q: t(
      "A cloth is pulled very quickly from under the dishes on a table. Why do the dishes stay put?",
      "迅速把桌布从餐具下面抽出，餐具却留在桌上。这是为什么？",
    ),
    a: t("The pull is so quick that the dishes, by inertia, barely move", "抽得很快，餐具由于惯性几乎保持静止"),
    wrong: [
      {
        text: t("The dishes are too heavy for friction to act", "餐具太重，摩擦力不起作用"),
        why: t("Friction acts, but only for a very short time.", "摩擦力存在，只是作用时间很短。"),
      },
      {
        text: t("Air pressure holds the dishes down", "大气压把餐具压住"),
        why: t("Air pressure has nothing to do with it.", "这与大气压无关。"),
      },
    ],
    reason: t("**The pull is so quick that the dishes, by inertia, barely move**.", "**抽得很快，餐具由于惯性几乎保持静止**。"),
  },
  {
    q: t("Why does shaking an umbrella get the rain off it?", "为什么抖动雨伞能把伞上的水甩掉？"),
    a: t("The umbrella stops, and the drops keep moving and leave it", "伞停止运动，水滴由于惯性继续运动而离开伞面"),
    wrong: [
      {
        text: t("Shaking dries the water", "抖动使水蒸发"),
        why: t("The water flies off; it does not evaporate.", "水是被甩掉的，不是蒸发的。"),
      },
      {
        text: t("The umbrella pushes the drops away", "伞把水滴推开"),
        why: t("At the end of each shake the umbrella stops; the drops go on.", "每次抖动结束时伞停下，水滴却继续运动。"),
      },
    ],
    reason: t("**The umbrella stops, and the drops keep moving and leave it**.", "**伞停止运动，水滴由于惯性继续运动而离开伞面**。"),
  },
  {
    q: t(
      "A coin lies on a card over a cup. Why does the coin drop into the cup when the card is flicked away?",
      "硬币放在杯口的卡片上，迅速弹走卡片，硬币落入杯中。这是为什么？",
    ),
    a: t("The coin stays still by inertia, and then gravity pulls it into the cup", "硬币由于惯性保持静止，然后在重力作用下落入杯中"),
    wrong: [
      {
        text: t("The flick pushes the coin into the cup", "弹卡片的力把硬币推进杯中"),
        why: t("The flick acts on the card, not the coin.", "弹力作用在卡片上，不在硬币上。"),
      },
      { text: t("The coin has no inertia", "硬币没有惯性"), why: t("Every body has inertia.", "一切物体都有惯性。") },
    ],
    reason: t(
      "**The coin stays still by inertia, and then gravity pulls it into the cup**.",
      "**硬币由于惯性保持静止，然后在重力作用下落入杯中**。",
    ),
  },
  {
    q: t("A plane drops supplies to a village. When must it release them?", "飞机向村庄空投物资，应在什么时候投放？"),
    a: t("Before it is above the village", "在飞到村庄正上方之前"),
    wrong: [
      {
        text: t("Right above the village", "在村庄正上方"),
        why: t("The supplies keep moving forwards as they fall.", "物资下落时还会继续向前运动。"),
      },
      {
        text: t("After it has passed the village", "飞过村庄之后"),
        why: t("Then the supplies land even further beyond.", "那样物资会落得更远。"),
      },
    ],
    reason: t(
      "The supplies keep the plane's forward speed while falling: release them **before it is above the village**.",
      "物资下落时保持飞机向前的速度：要**在飞到村庄正上方之前**投放。",
    ),
  },
  {
    q: t("A horse galloping stops suddenly. Which way is the rider thrown, and why?", "奔跑的马突然停下，骑手会向哪边冲出？为什么？"),
    a: t("Forwards: the rider keeps moving while the horse stops", "向前：马停下，骑手由于惯性保持向前运动"),
    wrong: [
      {
        text: t("Backwards: the horse pushes the rider back", "向后：马把骑手往后推"),
        why: t("The horse stops; the rider goes on.", "马停下了，骑手却继续运动。"),
      },
      {
        text: t("Straight down: gravity pulls the rider off", "竖直落下：重力把骑手拉下来"),
        why: t("The rider was moving forwards and keeps doing so.", "骑手原来向前运动，会保持这种运动。"),
      },
    ],
    reason: t("**Forwards: the rider keeps moving while the horse stops**.", "**向前：马停下，骑手由于惯性保持向前运动**。"),
  },
  {
    q: t("Why is a car on an icy road so hard to stop?", "为什么在结冰的路面上汽车很难停下？"),
    a: t(
      "The car keeps moving by inertia, and the small friction takes long to stop it",
      "汽车由于惯性继续运动，而摩擦力很小，要很长距离才能停下",
    ),
    wrong: [
      {
        text: t("Ice makes the car's inertia larger", "冰使汽车的惯性变大"),
        why: t("Inertia depends only on mass.", "惯性只与质量有关。"),
      },
      {
        text: t("Ice pushes the car forwards", "冰面推着汽车向前"),
        why: t("Ice gives only a little friction, backwards.", "冰面只提供很小的、向后的摩擦力。"),
      },
    ],
    reason: t(
      "**The car keeps moving by inertia, and the small friction takes long to stop it**.",
      "**汽车由于惯性继续运动，而摩擦力很小，要很长距离才能停下**。",
    ),
  },
  {
    q: t("Why are lorries forbidden to be overloaded, among other reasons?", "禁止货车超载的原因之一是什么？"),
    a: t("More mass means more inertia, so the lorry is harder to stop", "质量越大惯性越大，货车越难停下"),
    wrong: [
      {
        text: t("A heavy lorry moves faster", "载重的货车开得更快"),
        why: t("The point is how hard it is to stop.", "关键在于它更难停下。"),
      },
      {
        text: t("Overloading removes the lorry's inertia", "超载会使货车失去惯性"),
        why: t("More mass gives more inertia, not less.", "质量越大惯性越大，而不是越小。"),
      },
    ],
    reason: t("**More mass means more inertia, so the lorry is harder to stop**.", "**质量越大惯性越大，货车越难停下**。"),
  },
  {
    q: t("How does the drum of a spin dryer get water out of clothes?", "洗衣机的脱水桶是怎样把衣服里的水甩出去的？"),
    a: t(
      "The drum turns the clothes, and the water keeps going straight and flies out through the holes",
      "桶带着衣服转动，水由于惯性要沿直线运动，从小孔中飞出",
    ),
    wrong: [
      {
        text: t("The drum heats the water off", "桶把水加热蒸发掉"),
        why: t("The water flies off; it is not boiled away.", "水是被甩出去的，不是蒸发的。"),
      },
      {
        text: t("The holes suck the water out", "小孔把水吸出去"),
        why: t("Holes cannot pull; the water goes on by inertia.", "小孔不能吸水，是水由于惯性继续运动。"),
      },
    ],
    reason: t(
      "**The water keeps going straight by inertia and flies out through the holes**.",
      "**水由于惯性要沿直线运动，从小孔中飞出**。",
    ),
  },
  {
    q: t(
      "Why does a long-jumper land beyond the take-off board even without pushing in the air?",
      "跳远运动员在空中并不用力，为什么还能落在起跳板前方很远的地方？",
    ),
    a: t("He keeps the forward speed of his run-up by inertia", "他由于惯性保持助跑时向前的速度"),
    wrong: [
      { text: t("The air carries him forwards", "空气把他托着向前"), why: t("Air resists his motion.", "空气阻碍他的运动。") },
      {
        text: t("A force of inertia pushes him on", "惯性力推着他向前"),
        why: t("Inertia is a property, not a force.", "惯性是性质，不是力。"),
      },
    ],
    reason: t(
      "**He keeps the forward speed of his run-up by inertia**, while gravity brings him down.",
      "**他由于惯性保持助跑时向前的速度**，同时重力使他落下。",
    ),
  },
];

const inertiaAtWork: KnowledgePointDef = {
  id: "inertia-at-work",
  title: t("Inertia at work", "惯性的应用"),
  explanation: t(
    `Many tricks and tools rely on inertia. Each time, **one part stops or starts while the other keeps its motion**:

- knocking a hammer handle: the handle stops, the head goes on and tightens;
- shaking a thermometer or an umbrella: the glass or the cloth stops, the mercury or the water goes on;
- pulling a cloth quickly from under dishes: the dishes stay where they were;
- dropping supplies from a plane: they keep its forward speed, so they are released early.

> **Watch out.** Say the body **has** inertia, or keeps its motion **by** inertia; never that a "force of inertia" acts.`,
    `许多做法和工具都利用了惯性。每次都是**一部分停止或开始运动，另一部分保持原来的运动状态**：

- 撞击锤柄：锤柄停下，锤头继续运动而套紧；
- 甩体温计、抖雨伞：玻璃管或伞面停下，水银或水滴继续运动；
- 迅速抽出餐具下的桌布：餐具留在原处；
- 飞机空投物资：物资保持飞机向前的速度，所以要提前投放。

> **注意。** 要说物体**具有**惯性，或**由于**惯性保持运动；不能说受到"惯性力"。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      inertiaBank,
      t(
        "Find the part that stops or starts, and the part that keeps its motion by inertia.",
        "找出停止或开始运动的部分，以及由于惯性保持原来运动的部分。",
      ),
    ),
};

/** inertiaDailyLifeMiddle teaches where a dropped body lands in a vehicle, which way loose things lurch, and inertia at work. */
export const inertiaDailyLifeMiddle: TopicDef = {
  id: "inertia-in-daily-life-middle",
  title: t("Inertia in Daily Life", "生活中的惯性"),
  summary: t(
    "Predict where a body dropped in a vehicle lands, which way loose things lurch when it changes speed, and explain tricks and tools that use inertia.",
    "判断车内下落物体的落点、车辆变速时没固定的物体向哪边倾，并解释利用惯性的做法和工具。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-first-law-middle"],
  encompasses: [],
  intro: t(
    `Drop a coin in a train gliding at a steady speed and it lands at your feet, not metres behind. The coin was moving with the train when you let go, and it keeps moving.

Inertia is everywhere once you look: tea slopping backwards as a plane accelerates, suitcases sliding forwards when a train brakes, a hammer head tightened by knocking its handle, mercury shaken down a thermometer.

In this lesson we predict where things land in moving vehicles and which way they lurch, and explain the everyday tricks that put inertia to work.`,
    `在匀速行驶的列车里让一枚硬币落下，它落在你脚边，而不是几米之外。松手时硬币随列车一起运动，它会保持这种运动。

只要留心，惯性到处可见：飞机加速时茶水向后洒，列车刹车时行李向前滑，撞击锤柄能让锤头套紧，甩一甩体温计水银就回到玻璃泡。

这节课判断车内物体的落点以及它们向哪边倾，并解释日常生活中利用惯性的做法。`,
  ),
  knowledgePoints: [droppedBody, whichWay, inertiaAtWork],
};

// Forces and changes of motion

const balanceCats = {
  balanced: {
    name: t("balanced forces", "受平衡力"),
    not: t(
      "Forces balance only for a body at rest or moving in a straight line at a steady speed.",
      "只有静止或做匀速直线运动的物体，受力才平衡。",
    ),
  },
  unbalanced: {
    name: t("unbalanced forces", "受非平衡力"),
    not: t("Forces are unbalanced whenever the speed or the direction of motion changes.", "只要速度大小或运动方向改变，受力就不平衡。"),
  },
} as const;

const balanceCases: readonly Case<keyof typeof balanceCats>[] = [
  {
    q: t(
      "A parachutist comes down at a steady speed in a straight line. Is he acted on by balanced or unbalanced forces?",
      "跳伞运动员沿直线匀速下降。他受到平衡力还是非平衡力？",
    ),
    k: "balanced",
    reason: t("Steady speed in a straight line: **balanced forces**.", "匀速直线运动：**受平衡力**。"),
  },
  {
    q: t(
      "A lamp hangs still from a cord. Is it acted on by balanced or unbalanced forces?",
      "电灯静止地吊在电线下。它受到平衡力还是非平衡力？",
    ),
    k: "balanced",
    reason: t("At rest: **balanced forces**.", "静止：**受平衡力**。"),
  },
  {
    q: t(
      "A car drives at a steady 60 km/h along a straight road. Is it acted on by balanced or unbalanced forces?",
      "汽车以 60 km/h 的速度在平直公路上匀速行驶。它受到平衡力还是非平衡力？",
    ),
    k: "balanced",
    reason: t("Steady speed in a straight line: **balanced forces**.", "匀速直线运动：**受平衡力**。"),
  },
  {
    q: t(
      "A book lies still on a sloping desk lid. Is it acted on by balanced or unbalanced forces?",
      "书静止在倾斜的桌面上。它受到平衡力还是非平衡力？",
    ),
    k: "balanced",
    reason: t("At rest, even on a slope: **balanced forces**.", "即使在斜面上，静止也是平衡状态：**受平衡力**。"),
  },
  {
    q: t(
      "A lift carries people up at a steady speed. Is it acted on by balanced or unbalanced forces?",
      "电梯载人匀速上升。它受到平衡力还是非平衡力？",
    ),
    k: "balanced",
    reason: t("Steady speed in a straight line: **balanced forces**.", "匀速直线运动：**受平衡力**。"),
  },
  {
    q: t(
      "A raindrop falls at a steady speed near the ground. Is it acted on by balanced or unbalanced forces?",
      "雨滴在接近地面时匀速下落。它受到平衡力还是非平衡力？",
    ),
    k: "balanced",
    reason: t("Air resistance equals its weight: **balanced forces**.", "空气阻力等于重力：**受平衡力**。"),
  },
  {
    q: t(
      "A car speeds up from a traffic light. Is it acted on by balanced or unbalanced forces?",
      "汽车在红绿灯前起步加速。它受到平衡力还是非平衡力？",
    ),
    k: "unbalanced",
    reason: t("Its speed changes: **unbalanced forces**.", "速度在改变：**受非平衡力**。"),
  },
  {
    q: t(
      "A train slows down as it comes into a station. Is it acted on by balanced or unbalanced forces?",
      "列车进站时减速。它受到平衡力还是非平衡力？",
    ),
    k: "unbalanced",
    reason: t("Its speed changes: **unbalanced forces**.", "速度在改变：**受非平衡力**。"),
  },
  {
    q: t(
      "A cyclist rides round a bend at a steady speed. Is she acted on by balanced or unbalanced forces?",
      "骑车人以不变的速度大小转弯。她受到平衡力还是非平衡力？",
    ),
    k: "unbalanced",
    reason: t(
      "Her direction changes: **unbalanced forces**, even at a steady speed.",
      "运动方向在改变：即使速度大小不变，也**受非平衡力**。",
    ),
  },
  {
    q: t(
      "A ball thrown straight up is at its highest point, still for an instant. Is it acted on by balanced or unbalanced forces?",
      "竖直上抛的球到达最高点，瞬间静止。它受到平衡力还是非平衡力？",
    ),
    k: "unbalanced",
    reason: t(
      "Only its weight acts, and it starts to fall at once: **unbalanced forces**.",
      "这时只受重力，它马上开始下落：**受非平衡力**。",
    ),
  },
  {
    q: t(
      "A swinging pendulum passes through its lowest point. Is it acted on by balanced or unbalanced forces?",
      "摆动的摆球经过最低点。它受到平衡力还是非平衡力？",
    ),
    k: "unbalanced",
    reason: t("It moves along a curve, changing direction: **unbalanced forces**.", "它沿曲线运动，方向在改变：**受非平衡力**。"),
  },
  {
    q: t(
      "An apple falls faster and faster from a tree. Is it acted on by balanced or unbalanced forces?",
      "苹果从树上加速落下。它受到平衡力还是非平衡力？",
    ),
    k: "unbalanced",
    reason: t("Its speed grows: **unbalanced forces**.", "速度在增大：**受非平衡力**。"),
  },
];

const balancedOrNot: KnowledgePointDef = {
  id: "balanced-or-unbalanced-forces",
  title: t("Balanced or unbalanced", "平衡力还是非平衡力"),
  explanation: t(
    `Look at the motion to decide:

- **at rest**, or moving in a **straight line** at a **steady speed**: the forces are **balanced**, and the resultant is zero;
- any change in the **speed** or in the **direction** of motion: the forces are **unbalanced**.

So a car turning a bend at a steady speed is acted on by unbalanced forces, and a ball still for an instant at the top of its flight is too: it starts falling at once.

> **Watch out.** "Still for an instant" is not rest: a body is at rest only if it stays still.`,
    `根据运动状态判断：

- **静止**，或者做**匀速直线运动**：受力**平衡**，合力为零；
- **速度大小**或**运动方向**有任何改变：受**非平衡力**。

所以以不变的速度大小转弯的汽车受非平衡力；上抛到最高点瞬间静止的球也受非平衡力，因为它马上开始下落。

> **注意。** "瞬间静止"不是静止状态：只有保持静止才是平衡状态。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      balanceCats,
      balanceCases,
      t(
        "Rest or a steady speed in a straight line means balance; any change of speed or direction means not.",
        "静止或匀速直线运动为平衡；速度大小或方向改变就不平衡。",
      ),
    ),
};

const changeCats = {
  faster: {
    name: t("it speeds up", "加速"),
    not: t("A body speeds up when the resultant points the way it moves.", "合力方向与运动方向相同时，物体加速。"),
  },
  slower: {
    name: t("it slows down", "减速"),
    not: t("A body slows down when the resultant points against its motion.", "合力方向与运动方向相反时，物体减速。"),
  },
  steady: {
    name: t("it keeps a steady speed", "保持匀速"),
    not: t("A body keeps a steady speed only when the forces on it balance.", "只有受力平衡时，物体才保持匀速。"),
  },
} as const;

const changeCases: readonly Case<keyof typeof changeCats>[] = [
  {
    q: t(
      "A cart moving to the right is pulled to the right with 20 N against friction of 15 N. How does its motion change?",
      "向右运动的小车受到向右 20 N 的拉力和 15 N 的摩擦力。它的运动怎样变化？",
    ),
    k: "faster",
    reason: t("The resultant, 5 N, points the way it moves: **it speeds up**.", "合力 5 N，方向与运动方向相同：**加速**。"),
  },
  {
    q: t(
      "A ball falls with a weight of 3 N and an air resistance of 1 N. How does its motion change?",
      "下落的球重 3 N，受到 1 N 的空气阻力。它的运动怎样变化？",
    ),
    k: "faster",
    reason: t("A resultant of 2 N down, the way it moves: **it speeds up**.", "合力 2 N 向下，与运动方向相同：**加速**。"),
  },
  {
    q: t(
      "A car's driving force is 3000 N and the resistance 2000 N. How does its motion change?",
      "汽车的牵引力为 3000 N，阻力为 2000 N。它的运动怎样变化？",
    ),
    k: "faster",
    reason: t("1000 N forwards: **it speeds up**.", "合力 1000 N 向前：**加速**。"),
  },
  {
    q: t(
      "A bucket moving up is pulled up with 60 N; its weight is 50 N. How does its motion change?",
      "向上运动的水桶受到 60 N 的拉力，它重 50 N。它的运动怎样变化？",
    ),
    k: "faster",
    reason: t("10 N up, the way it moves: **it speeds up**.", "合力 10 N 向上，与运动方向相同：**加速**。"),
  },
  {
    q: t(
      "A sledge sliding to the left feels friction of 30 N and no other horizontal force. How does its motion change?",
      "向左滑行的雪橇受到 30 N 的摩擦力，没有其他水平方向的力。它的运动怎样变化？",
    ),
    k: "slower",
    reason: t("The only horizontal force opposes its motion: **it slows down**.", "唯一的水平力与运动方向相反：**减速**。"),
  },
  {
    q: t(
      "A ball rising after being thrown up has a weight of 2 N and an air resistance of 0.5 N. How does its motion change?",
      "被向上抛出的球正在上升，重 2 N，受到 0.5 N 的空气阻力。它的运动怎样变化？",
    ),
    k: "slower",
    reason: t("Both forces point down, against the motion: **it slows down**.", "两个力都向下，与运动方向相反：**减速**。"),
  },
  {
    q: t(
      "A car's driving force is 1500 N and the resistance 2500 N. How does its motion change?",
      "汽车的牵引力为 1500 N，阻力为 2500 N。它的运动怎样变化？",
    ),
    k: "slower",
    reason: t("1000 N backwards: **it slows down**.", "合力 1000 N 向后：**减速**。"),
  },
  {
    q: t(
      "A parachutist falling at 600 N weight opens a parachute that pulls up with 1000 N. How does his motion change?",
      "重 600 N 的跳伞运动员下落时打开伞，伞向上的拉力为 1000 N。他的运动怎样变化？",
    ),
    k: "slower",
    reason: t("400 N up while he moves down: **he slows down**.", "合力 400 N 向上，而他向下运动：**减速**。"),
  },
  {
    q: t(
      "A box moving to the right is pushed to the right with 40 N against friction of 40 N. How does its motion change?",
      "向右运动的箱子受到向右 40 N 的推力和 40 N 的摩擦力。它的运动怎样变化？",
    ),
    k: "steady",
    reason: t("The forces balance: **it keeps a steady speed**.", "受力平衡：**保持匀速**。"),
  },
  {
    q: t(
      "A raindrop of weight 0.02 N falls with an air resistance of 0.02 N. How does its motion change?",
      "重 0.02 N 的雨滴下落时受到 0.02 N 的空气阻力。它的运动怎样变化？",
    ),
    k: "steady",
    reason: t("Balanced forces: **it keeps a steady speed**.", "受力平衡：**保持匀速**。"),
  },
  {
    q: t(
      "A load moving up is pulled with 800 N; its weight is 800 N. How does its motion change?",
      "向上运动的货物受到 800 N 的拉力，它重 800 N。它的运动怎样变化？",
    ),
    k: "steady",
    reason: t("Pull equals weight: **it keeps a steady speed**.", "拉力等于重力：**保持匀速**。"),
  },
  {
    q: t(
      "A puck glides over ice with no friction and no air resistance. How does its motion change?",
      "冰球在冰面上滑行，不受摩擦力和空气阻力。它的运动怎样变化？",
    ),
    k: "steady",
    reason: t("No horizontal force at all: **it keeps a steady speed**.", "水平方向不受力：**保持匀速**。"),
  },
];

const motionChange: KnowledgePointDef = {
  id: "how-the-motion-changes",
  title: t("How the motion changes", "运动怎样改变"),
  explanation: t(
    `Compare the forces along the line of motion:

- forces along the motion **larger**: the resultant points the way it moves, and it **speeds up**;
- forces against the motion **larger**: the resultant points against it, and it **slows down**;
- forces **equal**: no resultant, and it **keeps its speed**, whatever that speed is.

A car with $3000\\ \\mathrm{N}$ of driving force and $2000\\ \\mathrm{N}$ of resistance speeds up; with $1500\\ \\mathrm{N}$, it slows down.

> **Watch out.** A body needs no force to keep moving: with no resultant it goes on at a steady speed, it does not stop.`,
    `比较沿运动方向的力：

- 与运动同向的力**较大**：合力与运动方向相同，物体**加速**；
- 与运动反向的力**较大**：合力与运动方向相反，物体**减速**；
- 两边的力**相等**：合力为零，物体**保持原来的速度**，无论速度是多少。

汽车的牵引力为 $3000\\ \\mathrm{N}$、阻力为 $2000\\ \\mathrm{N}$ 时加速；牵引力为 $1500\\ \\mathrm{N}$ 时减速。

> **注意。** 物体保持运动不需要力：合力为零时它保持匀速运动，而不是停下来。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      changeCats,
      changeCases,
      t("Along the motion: speeds up; against it: slows down; zero: steady.", "合力与运动同向则加速，反向则减速，为零则匀速。"),
    ),
};

const pullChanges = [
  { f: 20, F: 30, grow: true, who: ["a box", "箱子"] },
  { f: 50, F: 80, grow: true, who: ["a crate", "货箱"] },
  { f: 12, F: 15, grow: true, who: ["a cart", "小车"] },
  { f: 6, F: 10, grow: true, who: ["a block", "木块"] },
  { f: 200, F: 260, grow: true, who: ["a sledge", "雪橇"] },
  { f: 2.5, F: 4, grow: true, who: ["a toy car", "玩具车"] },
  { f: 40, F: 25, grow: false, who: ["a box", "箱子"] },
  { f: 15, F: 9, grow: false, who: ["a trolley", "手推车"] },
  { f: 8, F: 5, grow: false, who: ["a block", "木块"] },
  { f: 120, F: 70, grow: false, who: ["a cart", "板车"] },
  { f: 3.5, F: 1.5, grow: false, who: ["a toy car", "玩具车"] },
  { f: 60, F: 35, grow: false, who: ["a crate", "货箱"] },
] as const;

const pullGrows: KnowledgePointDef = {
  id: "resultant-when-the-pull-changes",
  title: t("When the pull changes", "拉力改变之后"),
  explanation: t(
    `A body pulled along a level floor at a **steady speed** shows the sliding friction: it equals the pull, $f = F_0$. If the pull then changes to $F$ while the body still slides, the friction **stays** $f$, since the pressing force and the surface are the same, so the resultant is
$$F_{\\text{resultant}} = |F - f|,$$
forwards if the pull grew (it speeds up), backwards if the pull shrank (it slows down).

> **Watch out.** Sliding friction does not follow the pull: it is fixed by the pressing force and the surface.`,
    `物体在水平地面上被**匀速**拉动时，拉力等于滑动摩擦力：$f = F_0$。之后拉力变为 $F$，物体仍在滑动，由于压力和接触面不变，摩擦力**仍为** $f$，所以合力为
$$F_{\\text{合}} = |F - f|$$
拉力增大时合力向前（物体加速），拉力减小时合力向后（物体减速）。

> **注意。** 滑动摩擦力不随拉力改变：它只由压力和接触面决定。`,
  ),
  generate(rng) {
    const c = rng.cycle(pullChanges);
    const R = n(c.F).sub(n(c.f)).abs();
    return quantityProblem({
      prompt: t(
        `${c.who[0][0]?.toUpperCase()}${c.who[0].slice(1)} is pulled along a level floor at a steady speed by a horizontal force of ${c.f} N. The pull then ${c.grow ? "grows" : "drops"} to ${c.F} N, and the ${c.who[0].replace(/^an? /, "")} goes on sliding. What is the resultant force on it now?`,
        `用 ${c.f} N 的水平拉力拉${c.who[1]}在水平地面上匀速运动。之后拉力${c.grow ? "增大" : "减小"}到 ${c.F} N，${c.who[1]}仍在滑动。这时它受到的合力是多少？`,
      ),
      answer: R,
      unit: "N",
      mistakes: [
        { value: n(c.F), why: t("The friction still acts: combine the pull with it.", "摩擦力仍然存在，要把拉力与它合成。") },
        { value: n(c.F).add(n(c.f)), why: t("Friction opposes the pull: subtract.", "摩擦力与拉力方向相反，要相减。") },
      ],
      solution: withCheck(
        t(
          `At a steady speed the friction equals the pull: $f = ${c.f}\\ \\mathrm{N}$. It stays the same while sliding on, so the resultant is $|${c.F} - ${c.f}| = ${qty(R, "N")}$, ${c.grow ? "forwards: it speeds up" : "backwards: it slows down"}.`,
          `匀速时摩擦力等于拉力：$f = ${c.f}\\ \\mathrm{N}$。继续滑动时摩擦力不变，所以合力为 $|${c.F} - ${c.f}| = ${qty(R, "N")}$，方向${c.grow ? "向前：物体加速" : "向后：物体减速"}。`,
        ),
        t(
          `The pressing force and the surface did not change, so neither did the friction; only the pull did. ✓`,
          `压力和接触面都没有变，所以摩擦力不变；变化的只是拉力。✓`,
        ),
      ),
    });
  },
};

/** forcesAndMotionChangeMiddle teaches telling balanced from unbalanced forces, how the motion changes, and the resultant when a pull changes. */
export const forcesAndMotionChangeMiddle: TopicDef = {
  id: "forces-and-changes-of-motion-middle",
  title: t("Forces and Changes of Motion", "力与运动状态的改变"),
  summary: t(
    "Tell balanced from unbalanced forces by the motion, predict whether a body speeds up, slows down or keeps its speed, and find the resultant when a pull changes.",
    "由运动状态判断受力是否平衡，判断物体加速、减速还是匀速，求拉力改变后的合力。",
  ),
  strand: "mechanics",
  prerequisites: ["resultant-of-forces-on-a-line-middle", "the-sliding-friction-experiment-middle"],
  encompasses: [],
  intro: t(
    `Balanced forces keep a body as it is, at rest or gliding at a steady speed. Unbalanced forces change its motion: they speed it up, slow it down, or turn it.

The direction of the resultant decides which. Along the motion, the body speeds up; against it, it slows down; with no resultant, it keeps its speed. And when a pull changes, friction does not change with it, so the difference between them drives the change.

In this lesson we tell balanced from unbalanced forces, predict how motions change, and find the resultant when a pull is changed.`,
    `平衡力使物体保持原来的状态：静止或匀速运动。非平衡力改变物体的运动状态：使它加速、减速或转向。

合力的方向决定是哪一种：与运动同向则加速，与运动反向则减速，合力为零则速度不变。拉力改变时摩擦力并不随之改变，两者之差决定了运动的变化。

这节课判断平衡力和非平衡力，预测运动怎样改变，并求拉力改变后的合力。`,
  ),
  knowledgePoints: [balancedOrNot, motionChange, pullGrows],
};

// Ship locks and connected vessels

/** shipLock draws a lock between a high river on the left and a low one on the right: two gates, each with a valve near its foot, and the chamber at the low level. */
function shipLock(): string {
  const bed = `<polyline points="10,150 350,150"/>`;
  const up = water([
    [10, 50],
    [120, 50],
    [120, 150],
    [10, 150],
  ]);
  const chamber = water([
    [126, 100],
    [234, 100],
    [234, 150],
    [126, 150],
  ]);
  const down = water([
    [240, 100],
    [350, 100],
    [350, 150],
    [240, 150],
  ]);
  const gates = `<rect x="120" y="30" width="6" height="120" fill="currentColor" fill-opacity="0.35"/><rect x="234" y="30" width="6" height="120" fill="currentColor" fill-opacity="0.35"/>`;
  const valves = `<rect x="117" y="132" width="12" height="10" fill="currentColor"/><rect x="231" y="132" width="12" height="10" fill="currentColor"/>`;
  const boat = `<path d="M150,100 L210,100 L203,90 L157,90 Z" fill="currentColor" fill-opacity="0.2"/><line x1="180" y1="90" x2="180" y2="72"/>`;
  const surfaces = `<g stroke-width="1"><line x1="10" y1="50" x2="120" y2="50"/><line x1="126" y1="100" x2="234" y2="100"/><line x1="240" y1="100" x2="350" y2="100"/></g>`;
  return svg(360, 165, `${up}${chamber}${down}${surfaces}${bed}${gates}${valves}${boat}`);
}

const lockBank: readonly Situation[] = [
  {
    q: t(
      "A ship going upstream waits below the lock, whose chamber is at the upstream level. What must be done first?",
      "上行的船在船闸下游等候，闸室水面与上游相平。首先应怎样操作？",
    ),
    a: t("Close the upper gate and valve, and open the lower valve", "关闭上游闸门和阀门，打开下游阀门"),
    wrong: [
      {
        text: t("Open the lower gate at once", "立即打开下游闸门"),
        why: t(
          "The water levels differ, so the water would press the gate shut with a huge force.",
          "两侧水位不同，水对闸门的压力差很大，闸门打不开。",
        ),
      },
      {
        text: t("Open the upper valve", "打开上游阀门"),
        why: t("That would keep the chamber at the upstream level.", "这样闸室水位仍与上游相平。"),
      },
    ],
    reason: t(
      "The chamber must first fall to the downstream level: **close the upper gate and valve, and open the lower valve**.",
      "闸室水位要先降到与下游相平：**关闭上游闸门和阀门，打开下游阀门**。",
    ),
  },
  {
    q: t("Why can a lock gate be opened only when the water on its two sides is level?", "为什么只有闸门两侧水面相平时才能打开闸门？"),
    a: t("Only then does the water press equally on its two sides", "只有这时水对闸门两侧的压强相等"),
    wrong: [
      {
        text: t("Only then is the gate light enough", "只有这时闸门才足够轻"),
        why: t("The gate's weight does not change.", "闸门的重力不变。"),
      },
      {
        text: t("Only then can the ship see the way", "只有这时船才能看清航道"),
        why: t("The reason is the pressure of the water.", "原因在于水的压强。"),
      },
    ],
    reason: t(
      "With unequal depths, the deeper side presses far harder; when level, **the pressures on the two sides are equal**.",
      "两侧深度不同时，深的一侧压强大得多；水面相平时，**闸门两侧压强相等**。",
    ),
  },
  {
    q: t("When the lower valve is opened, which two parts form connected vessels?", "打开下游阀门时，哪两部分构成连通器？"),
    a: t("The chamber and the river downstream", "闸室和下游"),
    wrong: [
      {
        text: t("The chamber and the river upstream", "闸室和上游"),
        why: t("The upper valve is closed, so they are not joined.", "上游阀门关闭，二者不连通。"),
      },
      {
        text: t("The upstream and the downstream river", "上游和下游"),
        why: t("They are separated by the closed upper gate and valve.", "它们被关闭的上游闸门和阀门隔开。"),
      },
    ],
    reason: t(
      "The open lower valve joins **the chamber and the river downstream** at the bottom.",
      "打开的下游阀门在底部连通了**闸室和下游**。",
    ),
  },
  {
    q: t(
      "When the upper valve is opened with everything else closed, which way does the water flow, and until when?",
      "其他闸门和阀门都关闭，打开上游阀门。水怎样流动？流到什么时候？",
    ),
    a: t("From upstream into the chamber, until the two surfaces are level", "从上游流入闸室，直到两边水面相平"),
    wrong: [
      {
        text: t("From the chamber upstream, until the chamber is empty", "从闸室流向上游，直到闸室流空"),
        why: t("Water flows from the higher surface to the lower.", "水从水面高的一侧流向低的一侧。"),
      },
      {
        text: t("From upstream into the chamber, until the chamber is full to the brim", "从上游流入闸室，直到闸室灌满"),
        why: t("It stops when the surfaces are level.", "水面相平时就停止流动。"),
      },
    ],
    reason: t(
      "Connected vessels with one liquid come to rest with level surfaces: **upstream into the chamber, until level**.",
      "连通器里只有一种液体时，静止后各液面相平：**从上游流入闸室，直到水面相平**。",
    ),
  },
  {
    q: t(
      "A ship going downstream is in the chamber, at the upstream level, with both gates closed. How is it lowered?",
      "下行的船在闸室中，闸室水面与上游相平，两道闸门都关闭。怎样使船下降？",
    ),
    a: t("Open the lower valve and let water flow out downstream", "打开下游阀门，让水流向下游"),
    wrong: [
      { text: t("Open the upper valve", "打开上游阀门"), why: t("The chamber is already level with upstream.", "闸室已经与上游相平。") },
      {
        text: t("Pump water up into the river upstream", "用水泵把水抽到上游"),
        why: t("No pump is needed: the water flows down by itself.", "不需要水泵，水会自己向下游流。"),
      },
    ],
    reason: t(
      "**Open the lower valve**: the chamber and downstream are joined, and the chamber falls to the lower level.",
      "**打开下游阀门**：闸室与下游连通，闸室水位降到下游水位。",
    ),
  },
  {
    q: t("What lifts a ship as it goes up through a lock?", "船通过船闸上升时，是什么使船升高的？"),
    a: t("It floats up as the water in the chamber rises", "闸室水位升高，船随水面浮起"),
    wrong: [
      { text: t("A machine raises the ship", "机器把船抬高"), why: t("No machine touches the ship.", "没有机器托起船。") },
      {
        text: t("The ship's engine drives it upwards", "船的发动机把船向上推"),
        why: t("The engine drives it forwards, not up.", "发动机只推动船前进，不能使它上升。"),
      },
    ],
    reason: t(
      "Water flowing in from upstream raises the surface, and the ship, floating, **rises with it**.",
      "上游的水流入使水面升高，漂浮的船**随水面上升**。",
    ),
  },
  {
    q: t("Which physical principle does a ship lock use?", "船闸利用了什么原理？"),
    a: t("Connected vessels", "连通器原理"),
    wrong: [
      {
        text: t("The lever", "杠杆原理"),
        why: t("The gates turn, but the lock works by the water levelling itself.", "闸门虽然转动，但船闸靠的是水面自动相平。"),
      },
      { text: t("Atmospheric pressure", "大气压"), why: t("The air presses on all the surfaces alike.", "大气压对各处水面的作用相同。") },
    ],
    reason: t(
      "Each valve joins two bodies of water at the bottom, and they level themselves: **connected vessels**.",
      "每个阀门在底部连通两部分水，水面自动相平：**连通器原理**。",
    ),
  },
  {
    q: t("Why are lock gates and dams made thicker towards the bottom?", "为什么闸门和拦河坝都做成下部较厚？"),
    a: t("The pressure of water grows with depth", "水的压强随深度增加而增大"),
    wrong: [
      { text: t("To make them look steady", "为了看起来稳固"), why: t("The reason is the force of the water.", "原因在于水的作用力。") },
      {
        text: t("The water is heavier at the bottom", "底部的水更重"),
        why: t("Water's density is the same; its pressure grows with depth.", "水的密度相同，是压强随深度增大。"),
      },
    ],
    reason: t(
      "Deeper water presses harder, so **the pressure grows with depth** and the lower part must be stronger.",
      "越深的地方压强越大，**水的压强随深度增加而增大**，所以下部要更坚固。",
    ),
  },
  {
    q: t("In what order are a valve and a gate opened to let a ship into the chamber?", "要让船进入闸室，阀门和闸门的打开顺序是怎样的？"),
    a: t("The valve first; the gate once the levels are equal", "先开阀门，水面相平后再开闸门"),
    wrong: [
      {
        text: t("The gate first, then the valve", "先开闸门，再开阀门"),
        why: t("The gate cannot be opened against unequal levels.", "水面不平时闸门打不开。"),
      },
      {
        text: t("Both at the same moment", "同时打开"),
        why: t("The gate would still face unequal levels at that moment.", "那一刻闸门两侧水面仍不平。"),
      },
    ],
    reason: t(
      "The small valve levels the water first; **the gate is opened only when the levels are equal**.",
      "先用小阀门使水面相平，**水面相平后再开闸门**。",
    ),
  },
  {
    q: t(
      "The Three Gorges lock lifts ships about 113 m in five chambers rather than one. What is one reason?",
      "三峡船闸把船提升约 113 m，分成五级而不是一级。原因之一是什么？",
    ),
    a: t(
      "Each gate then faces a smaller difference of depth, so a smaller pressure difference",
      "每道闸门两侧的水位差较小，承受的压强差也较小",
    ),
    wrong: [
      {
        text: t("Five chambers hold the ship more firmly", "五个闸室能把船夹得更牢"),
        why: t("The chambers do not hold the ship.", "闸室并不夹住船。"),
      },
      {
        text: t("Water flows faster through five chambers", "水流过五个闸室更快"),
        why: t("The reason is the pressure on each gate.", "原因在于每道闸门承受的压强。"),
      },
    ],
    reason: t(
      "A drop of over 100 m on one gate would press enormously; split into five, **each gate faces a smaller pressure difference**.",
      "一道闸门承受 100 多米的水位差，压强极大；分成五级，**每道闸门承受的压强差较小**。",
    ),
  },
  {
    q: t(
      "The lower valve is open and the water in the chamber has stopped moving. What is true now?",
      "下游阀门打开后，闸室中的水不再流动。这时有什么关系？",
    ),
    a: t("The chamber surface is level with the river downstream", "闸室水面与下游水面相平"),
    wrong: [
      {
        text: t("The chamber is empty", "闸室里的水已流空"),
        why: t("Water stops when the levels match, not when it is gone.", "水面相平时水就停止流动，并不流空。"),
      },
      {
        text: t("The chamber surface is level with the river upstream", "闸室水面与上游水面相平"),
        why: t("It is joined to downstream, not upstream.", "它与下游连通，不与上游连通。"),
      },
    ],
    reason: t(
      "Connected vessels at rest have level surfaces: **level with the river downstream**.",
      "连通器中的液体静止时液面相平：**与下游水面相平**。",
    ),
  },
  {
    q: t("Which of these also works on the same principle as a ship lock?", "下列哪一个与船闸的原理相同？"),
    a: t("The U-bend under a sink", "洗手池下的回水弯管"),
    wrong: [
      { text: t("A syringe drawing up medicine", "用注射器吸药液"), why: t("That uses the pressure of the air.", "这是利用大气压。") },
      {
        text: t("A hydraulic jack", "液压千斤顶"),
        why: t("That uses the transmission of pressure in a closed liquid.", "这是利用密闭液体传递压强。"),
      },
    ],
    reason: t(
      "A U-bend is open at both ends and joined at the bottom: **connected vessels**, like the lock.",
      "回水弯管两端开口、底部连通：和船闸一样是**连通器**。",
    ),
  },
];

const howALockWorks: KnowledgePointDef = {
  id: "how-a-ship-lock-works",
  title: t("How a ship lock works", "船闸的工作过程"),
  explanation: t(
    `{{figure 0}}

A **ship lock** carries ships between a high and a low stretch of river. Its chamber has a gate at each end, and each gate has a small **valve** near its foot. To take a ship **up**:

1. with the upper gate and valve closed, open the **lower valve**: chamber and downstream form **connected vessels**, and the chamber falls to the downstream level;
2. open the lower gate, let the ship in, and close the gate and valve;
3. open the **upper valve**: chamber and upstream form connected vessels, water flows in, and the ship floats up;
4. when the surfaces are level, open the upper gate and let the ship out.

Going down is the same in reverse.

> **Watch out.** A gate is opened only after its valve has made the two sides level; before that the deeper water presses it shut.`,
    `{{figure 0}}

**船闸**使船在水位高低不同的河段之间通行。闸室两端各有一道闸门，每道闸门下部有一个小**阀门**。船**上行**时：

1. 关闭上游闸门和阀门，打开**下游阀门**：闸室与下游构成**连通器**，闸室水位降到与下游相平；
2. 打开下游闸门，船驶入闸室，再关闭下游闸门和阀门；
3. 打开**上游阀门**：闸室与上游构成连通器，水流入闸室，船随水面上升；
4. 水面相平后，打开上游闸门，船驶出。

船下行时，过程相反。

> **注意。** 必须先用阀门使闸门两侧水面相平，才能打开闸门；否则深水一侧的压力会把闸门紧紧压住。`,
  ),
  figures: [
    fig(
      shipLock(),
      "A ship lock: a high river on the left, a chamber with a boat in the middle at the level of the low river on the right, a gate at each end of the chamber with a small valve near its foot.",
      "船闸：左边是水位高的上游，中间闸室里有一条船，水位与右边的下游相平；闸室两端各有一道闸门，闸门下部有小阀门。",
    ),
  ],
  generate: (rng) =>
    fromBank(
      rng,
      lockBank,
      t(
        "Each open valve makes connected vessels, which level themselves; gates open only on level water.",
        "打开阀门就构成连通器，液面自动相平；水面相平后才能开闸门。",
      ),
    ),
};

const uTubes = [
  { top: ["oil", "油"], rt: 800, ht: 10, bottom: ["water", "水"], rb: 1000, ask: "h", hb: 8 },
  { top: ["oil", "油"], rt: 900, ht: 20, bottom: ["water", "水"], rb: 1000, ask: "h", hb: 18 },
  { top: ["alcohol", "酒精"], rt: 800, ht: 15, bottom: ["water", "水"], rb: 1000, ask: "h", hb: 12 },
  { top: ["kerosene", "煤油"], rt: 800, ht: 25, bottom: ["water", "水"], rb: 1000, ask: "h", hb: 20 },
  { top: ["water", "水"], rt: 1000, ht: 13.6, bottom: ["mercury", "水银"], rb: 13600, ask: "h", hb: 1 },
  { top: ["water", "水"], rt: 1000, ht: 27.2, bottom: ["mercury", "水银"], rb: 13600, ask: "h", hb: 2 },
  { top: ["an oil", "某种油"], rt: 800, ht: 10, bottom: ["water", "水"], rb: 1000, ask: "rho", hb: 8 },
  { top: ["an oil", "某种油"], rt: 900, ht: 20, bottom: ["water", "水"], rb: 1000, ask: "rho", hb: 18 },
  { top: ["a liquid", "某种液体"], rt: 800, ht: 12.5, bottom: ["water", "水"], rb: 1000, ask: "rho", hb: 10 },
  { top: ["a liquid", "某种液体"], rt: 750, ht: 16, bottom: ["water", "水"], rb: 1000, ask: "rho", hb: 12 },
  { top: ["an oil", "某种油"], rt: 880, ht: 25, bottom: ["water", "水"], rb: 1000, ask: "rho", hb: 22 },
  { top: ["a liquid", "某种液体"], rt: 875, ht: 24, bottom: ["water", "水"], rb: 1000, ask: "rho", hb: 21 },
] as const;

/** uTube draws a U-tube holding a heavier liquid, with a column of a lighter one on top of it in the left arm, and the two heights above the interface marked. */
function uTube(ht: number, hb: number, left: string, right: string): string {
  const base = 190;
  const iface = 150;
  const px = Math.min(7, 125 / Math.max(ht, hb));
  const topY = iface - ht * px;
  const rightY = iface - hb * px;
  const lip = Math.max(r2(topY - 15), 6);
  const tube = `<polyline points="70,${lip} 70,${base} 200,${base} 200,${lip}"/><polyline points="100,${lip} 100,${base - 30} 170,${base - 30} 170,${lip}"/>`;
  const heavy = water([
    [70, iface],
    [100, iface],
    [100, base - 30],
    [170, base - 30],
    [170, rightY],
    [200, rightY],
    [200, base],
    [70, base],
  ]);
  const light = `<rect x="70" y="${r2(topY)}" width="30" height="${r2(ht * px)}" fill="currentColor" fill-opacity="0.08" stroke="none"/>`;
  const lines = `<g stroke-width="1"><line x1="70" y1="${r2(topY)}" x2="100" y2="${r2(topY)}"/><line x1="70" y1="${iface}" x2="100" y2="${iface}"/><line x1="170" y1="${r2(rightY)}" x2="200" y2="${r2(rightY)}"/></g><line x1="100" y1="${iface}" x2="170" y2="${iface}" stroke-width="1" stroke-dasharray="4 3"/>`;
  const dim = (x: number, y1: number, y2: number) =>
    `<g stroke-width="1"><line x1="${x}" y1="${r2(y1)}" x2="${x}" y2="${r2(y2)}"/><line x1="${x - 4}" y1="${r2(y1)}" x2="${x + 4}" y2="${r2(y1)}"/><line x1="${x - 4}" y1="${r2(y2)}" x2="${x + 4}" y2="${r2(y2)}"/></g>`;
  const marks = `${dim(55, topY, iface)}${label(48, (topY + iface) / 2 + 4, left, "end")}${dim(215, rightY, iface)}${label(222, (rightY + iface) / 2 + 4, right, "start")}`;
  return svg(300, 200, `${heavy}${light}${tube}${lines}${marks}`);
}

const twoLiquids: KnowledgePointDef = {
  id: "two-liquids-in-a-u-tube",
  title: t("Two liquids in a U-tube", "U 形管中的两种液体"),
  explanation: t(
    `Pour a lighter liquid that does not mix into one arm of a U-tube holding a heavier one. At rest the surfaces are **no longer level**. Take the level of the interface between the two liquids: at that level the pressures in the two arms are equal, so
$$\\rho_1 g h_1 = \\rho_2 g h_2, \\qquad \\rho_1 h_1 = \\rho_2 h_2,$$
where $h_1$ is the height of the lighter column above the interface and $h_2$ the height of the heavier liquid above that level in the other arm. A $10\\ \\mathrm{cm}$ column of oil ($800\\ \\mathrm{kg/m^3}$) on water balances $8\\ \\mathrm{cm}$ of water.

> **Watch out.** Measure both heights from the **interface level**, not from the bottom of the tube; the lighter liquid always stands higher.`,
    `在装有较重液体的 U 形管一侧倒入与它不相溶的较轻液体，静止后两侧液面**不再相平**。取两种液体分界面所在的水平面：在这一高度，两管内的压强相等，所以
$$\\rho_1 g h_1 = \\rho_2 g h_2,\\qquad \\rho_1 h_1 = \\rho_2 h_2$$
$h_1$ 是分界面以上较轻液柱的高度，$h_2$ 是另一管中较重液体高出这一水平面的高度。$10\\ \\mathrm{cm}$ 高的油柱（$800\\ \\mathrm{kg/m^3}$）与 $8\\ \\mathrm{cm}$ 高的水柱平衡。

> **注意。** 两个高度都要从**分界面所在的水平面**量起，不是从管底量起；较轻的液体液面总是较高。`,
  ),
  generate(rng) {
    const c = rng.cycle(uTubes);
    const hb = n(c.ht).mul(n(c.rt)).div(n(c.rb));
    const rho = n(c.rb).mul(n(c.hb)).div(n(c.ht));
    const setUp = t(
      `A U-tube holds ${c.bottom[0]} (density $${c.rb}\\ \\mathrm{kg/m^3}$). ${c.top[0][0]?.toUpperCase()}${c.top[0].slice(1)}, which does not mix with it, is poured into the left arm and stands $${c.ht}\\ \\mathrm{cm}$ above the interface.`,
      `U 形管中装有${c.bottom[1]}（密度 $${c.rb}\\ \\mathrm{kg/m^3}$），在左管中倒入与它不相溶的${c.top[1]}，${c.top[1]}柱高出分界面 $${c.ht}\\ \\mathrm{cm}$。`,
    );
    const p =
      c.ask === "h"
        ? quantityProblem({
            prompt: t(
              `${setUp.en} The density of the ${c.top[0].replace(/^an? /, "")} is $${c.rt}\\ \\mathrm{kg/m^3}$. How high does the ${c.bottom[0]} in the right arm stand above the level of the interface?`,
              `${setUp["zh-CN"]}${c.top[1]}的密度为 $${c.rt}\\ \\mathrm{kg/m^3}$。右管中${c.bottom[1]}面比分界面高多少？`,
            ),
            answer: hb,
            unit: "cm",
            mistakes: [
              {
                value: n(c.ht).mul(n(c.rb)).div(n(c.rt)),
                why: t("The heavier liquid needs the shorter column.", "较重的液体，液柱较短。"),
              },
              { value: n(c.ht), why: t("With two liquids the surfaces are not level.", "有两种液体时，两侧液面不相平。") },
            ],
            solution: withCheck(
              t(
                `At the interface level the pressures in the two arms are equal: $${c.rt} \\times ${c.ht} = ${c.rb} h$, so $h = ${qty(hb, "cm")}$.`,
                `在分界面所在的水平面上，两管压强相等：$${c.rt} \\times ${c.ht} = ${c.rb} h$，所以 $h = ${qty(hb, "cm")}$。`,
              ),
              t(
                `The ${c.bottom[0]} is the denser, so its column, ${show(hb)} cm, is shorter than ${c.ht} cm. ✓`,
                `${c.bottom[1]}密度较大，液柱 ${show(hb)} cm 比 ${c.ht} cm 短。✓`,
              ),
            ),
          })
        : quantityProblem({
            prompt: t(
              `${setUp.en} The water in the right arm stands $${c.hb}\\ \\mathrm{cm}$ above the level of the interface. What is the density of the ${c.top[0].replace(/^an? /, "")}?`,
              `${setUp["zh-CN"]}右管中水面比分界面高 $${c.hb}\\ \\mathrm{cm}$。${c.top[1]}的密度是多少？`,
            ),
            answer: rho,
            unit: "kg/m^3",
            mistakes: [
              {
                value: n(c.rb).mul(n(c.ht)).div(n(c.hb)),
                why: t(
                  "The taller column belongs to the lighter liquid: its density is the smaller.",
                  "液柱较高的是较轻的液体，它的密度较小。",
                ),
              },
              { value: n(c.rb), why: t("Unequal heights mean unequal densities.", "高度不同，说明密度不同。") },
            ],
            solution: withCheck(
              t(
                `At the interface level the pressures are equal: $\\rho \\times ${c.ht} = ${c.rb} \\times ${c.hb}$, so $\\rho = ${qty(rho, "kg/m^3")}$.`,
                `在分界面所在的水平面上压强相等：$\\rho \\times ${c.ht} = ${c.rb} \\times ${c.hb}$，所以 $\\rho = ${qty(rho, "kg/m^3")}$。`,
              ),
              t(`Its column is taller than the water's, so it is less dense than water. ✓`, `它的液柱比水柱高，所以密度比水小。✓`),
            ),
          });
    return {
      ...p,
      figure: fig(
        uTube(c.ht, c.hb, `${c.ht} cm`, c.ask === "h" ? "?" : `${c.hb} cm`),
        `A U-tube: in the left arm a column of the lighter liquid ${c.ht} cm high stands on the heavier liquid; in the right arm the heavier liquid stands ${c.ask === "h" ? "an unknown height" : `${c.hb} cm`} above the level of the interface, marked by a dashed line.`,
        `U 形管：左管中较轻的液柱高 ${c.ht} cm，压在较重的液体上；右管中较重液体高出分界面（虚线）${c.ask === "h" ? "的高度未知" : ` ${c.hb} cm`}。`,
      ),
    };
  },
};

const gates = [
  { h1: 20, h2: 5 },
  { h1: 12, h2: 4 },
  { h1: 30, h2: 10 },
  { h1: 8, h2: 3 },
  { h1: 15, h2: 6 },
  { h1: 25, h2: 9 },
  { h1: 18, h2: 2 },
  { h1: 10, h2: 7 },
  { h1: 22, h2: 14 },
  { h1: 16, h2: 11 },
  { h1: 40, h2: 25 },
  { h1: 9, h2: 1.5 },
] as const;

const gatePressure: KnowledgePointDef = {
  id: "pressure-difference-on-a-lock-gate",
  title: t("The pressure difference on a lock gate", "闸门两侧的压强差"),
  explanation: t(
    `Water presses on both sides of a closed lock gate. At its foot the pressures are $\\rho g h_1$ on the deep side and $\\rho g h_2$ on the shallow side, so the gate must withstand the difference
$$\\Delta p = \\rho g (h_1 - h_2).$$
With $20\\ \\mathrm{m}$ of water on one side and $5\\ \\mathrm{m}$ on the other, $\\Delta p = 1000 \\times 10 \\times 15 = 1.5 \\times 10^5\\ \\mathrm{Pa}$. Opening the valve brings the difference to zero.

> **Watch out.** The pressures act in opposite directions, so subtract the depths; do not add them.`,
    `关闭的闸门两侧都受到水的压强。在闸门底部，深水一侧的压强为 $\\rho g h_1$，浅水一侧为 $\\rho g h_2$，所以闸门承受的压强差为
$$\\Delta p = \\rho g (h_1 - h_2)$$
一侧水深 $20\\ \\mathrm{m}$、另一侧 $5\\ \\mathrm{m}$ 时，$\\Delta p = 1000 \\times 10 \\times 15 = 1.5 \\times 10^5\\ \\mathrm{Pa}$。打开阀门，压强差逐渐减小到零。

> **注意。** 两侧的压强方向相反，要把深度相减，不能相加。`,
  ),
  generate(rng) {
    const c = rng.cycle(gates);
    const dp = n(1000 * 10).mul(n(c.h1).sub(n(c.h2)));
    return quantityProblem({
      prompt: t(
        `A closed lock gate has water ${c.h1} m deep on one side and ${c.h2} m deep on the other. What is the difference between the pressures of the water on its two sides at its foot? ${g10.en}`,
        `关闭的闸门一侧水深 ${c.h1} m，另一侧水深 ${c.h2} m。闸门底部两侧受到水的压强之差是多少？${g10["zh-CN"]}`,
      ),
      answer: dp,
      unit: "Pa",
      mistakes: [
        { value: n(1000 * 10).mul(n(c.h1)), why: t("The shallow side presses back: subtract its pressure.", "浅水一侧也有压强，要减去。") },
        {
          value: n(1000 * 10).mul(n(c.h1).add(n(c.h2))),
          why: t("The two pressures act in opposite directions: subtract.", "两侧压强方向相反，要相减。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\Delta p = \\rho g (h_1 - h_2) = 1000 \\times 10 \\times (${c.h1} - ${c.h2}) = ${qty(dp, "Pa")}$.`,
          `$\\Delta p = \\rho g (h_1 - h_2) = 1000 \\times 10 \\times (${c.h1} - ${c.h2}) = ${qty(dp, "Pa")}$。`,
        ),
        t(
          `$1000 \\times 10 \\times ${c.h1} - 1000 \\times 10 \\times ${c.h2}$ gives the same, and it is less than the deep side's pressure alone. ✓`,
          `$1000 \\times 10 \\times ${c.h1} - 1000 \\times 10 \\times ${c.h2}$ 结果相同，并且小于深水一侧的压强。✓`,
        ),
      ),
    });
  },
};

/** shipLocksMiddle teaches how a ship lock works, two liquids in a U-tube, and the pressure difference on a lock gate. */
export const shipLocksMiddle: TopicDef = {
  id: "ship-locks-and-connected-vessels-middle",
  title: t("Ship Locks and Connected Vessels", "船闸与连通器"),
  summary: t(
    "Follow a ship through a lock, balance two liquids in a U-tube, and find the pressure difference a lock gate withstands.",
    "说明船通过船闸的过程，分析 U 形管中两种液体的平衡，求闸门两侧的压强差。",
  ),
  strand: "mechanics",
  prerequisites: ["liquid-pressure-middle"],
  encompasses: [],
  intro: t(
    `On the Yangtze, ships climb more than a hundred metres past the Three Gorges Dam without any crane. The lock simply joins its chamber to the water above or below through a valve, and the water levels itself.

The same rule fails in an instructive way when two liquids share a U-tube: the lighter one stands higher, and the heights reveal its density. And while the levels still differ, a gate must hold back the difference of two pressures.

In this lesson we follow ships through locks, balance two liquids in a U-tube, and find the pressure difference on a gate.`,
    `在长江上，船只不用起重机就能越过三峡大坝，升高一百多米。船闸只是通过阀门把闸室与上游或下游连通，水面就会自动相平。

当 U 形管里装有两种液体时，这个规律有了有趣的变化：较轻的液体液面较高，由两侧的高度可以求出它的密度。而在水面相平之前，闸门要承受两侧压强之差。

这节课说明船通过船闸的过程，分析 U 形管中两种液体的平衡，并求闸门两侧的压强差。`,
  ),
  knowledgePoints: [howALockWorks, twoLiquids, gatePressure],
};

// Air pressure and altitude

const climbs = [
  { p1: 100000, p2: 98000, ask: "h" },
  { p1: 101000, p2: 97500, ask: "h" },
  { p1: 100500, p2: 99300, ask: "h" },
  { p1: 99800, p2: 96800, ask: "h" },
  { p1: 101300, p2: 94300, ask: "h" },
  { p1: 100200, p2: 99700, ask: "h" },
  { p1: 100000, h: 800, ask: "p" },
  { p1: 101000, h: 250, ask: "p" },
  { p1: 100800, h: 1200, ask: "p" },
  { p1: 99500, h: 60, ask: "p" },
  { p1: 101200, h: 2000, ask: "p" },
  { p1: 100600, h: 450, ask: "p" },
] as const;

const heightFromDrop: KnowledgePointDef = {
  id: "height-from-a-pressure-drop",
  title: t("Height from the fall of air pressure", "由大气压的变化求高度"),
  explanation: t(
    `Air pressure **falls with height**: there is less air above to press down. Below about $3000\\ \\mathrm{m}$, it falls by roughly $100\\ \\mathrm{Pa}$ for every $10\\ \\mathrm{m}$ of climb, so
$$h \\approx \\frac{\\Delta p}{100\\ \\mathrm{Pa}} \\times 10\\ \\mathrm{m}.$$
A barometer reading $1.00 \\times 10^5\\ \\mathrm{Pa}$ at the foot of a hill and $9.80 \\times 10^4\\ \\mathrm{Pa}$ at the top shows a fall of $2000\\ \\mathrm{Pa}$: the hill is about $200\\ \\mathrm{m}$ high. An altimeter is such a barometer, marked in metres.

> **Watch out.** Each $100\\ \\mathrm{Pa}$ is $10\\ \\mathrm{m}$, not $1\\ \\mathrm{m}$; and the pressure at the top is **lower** than at the foot.`,
    `大气压随**高度增加而减小**：越往高处，上方的空气越少。在海拔 $3000\\ \\mathrm{m}$ 以内，大约每升高 $10\\ \\mathrm{m}$，大气压减小 $100\\ \\mathrm{Pa}$，所以
$$h \\approx \\frac{\\Delta p}{100\\ \\mathrm{Pa}} \\times 10\\ \\mathrm{m}$$
山脚气压计读数为 $1.00 \\times 10^5\\ \\mathrm{Pa}$，山顶为 $9.80 \\times 10^4\\ \\mathrm{Pa}$，减小了 $2000\\ \\mathrm{Pa}$：山高约 $200\\ \\mathrm{m}$。高度计就是按米刻度的气压计。

> **注意。** 每 $100\\ \\mathrm{Pa}$ 对应 $10\\ \\mathrm{m}$，而不是 $1\\ \\mathrm{m}$；山顶的气压比山脚**低**。`,
  ),
  generate(rng) {
    const c = rng.cycle(climbs);
    const rule = t(
      "Below 3000 m, take the air pressure to fall by 100 Pa for every 10 m of height.",
      "在 3000 m 以内，取每升高 10 m 大气压减小 100 Pa。",
    );
    if (c.ask === "h") {
      const dp = c.p1 - c.p2;
      const h = n(dp).div(n(10));
      return quantityProblem({
        prompt: t(
          `A barometer reads ${c.p1} Pa at the foot of a hill and ${c.p2} Pa at the top. About how high is the hill? ${rule.en}`,
          `气压计在山脚的读数为 ${c.p1} Pa，在山顶为 ${c.p2} Pa。山高约多少？${rule["zh-CN"]}`,
        ),
        answer: h,
        unit: "m",
        mistakes: [
          { value: n(dp), why: t("Each 100 Pa is 10 m, not 100 m: divide by 10.", "每 100 Pa 对应 10 m，要除以 10。") },
          { value: n(dp).div(n(100)), why: t("That counts the 10 m steps; multiply by 10 m.", "这只是 10 m 的段数，还要乘 10 m。") },
        ],
        solution: withCheck(
          t(
            `The pressure falls by $${c.p1} - ${c.p2} = ${dp}\\ \\mathrm{Pa}$, that is $${show(n(dp).div(n(100)))}$ steps of $100\\ \\mathrm{Pa}$, each $10\\ \\mathrm{m}$: $h \\approx ${qty(h, "m")}$.`,
            `气压减小了 $${c.p1} - ${c.p2} = ${dp}\\ \\mathrm{Pa}$，即 $${show(n(dp).div(n(100)))}$ 个 $100\\ \\mathrm{Pa}$，每个对应 $10\\ \\mathrm{m}$：$h \\approx ${qty(h, "m")}$。`,
          ),
          t(`${show(h)} m is below 3000 m, where the rule holds. ✓`, `${show(h)} m 在 3000 m 以内，规律适用。✓`),
        ),
      });
    }
    const p2 = n(c.p1).sub(n(c.h).mul(n(10)));
    return quantityProblem({
      prompt: t(
        `The air pressure at the foot of a hill is ${c.p1} Pa. About what is it at a point ${c.h} m higher? ${rule.en}`,
        `山脚的大气压为 ${c.p1} Pa。比山脚高 ${c.h} m 处的大气压约为多少？${rule["zh-CN"]}`,
      ),
      answer: p2,
      unit: "Pa",
      mistakes: [
        { value: n(c.p1).add(n(c.h).mul(n(10))), why: t("Air pressure falls with height.", "大气压随高度增加而减小。") },
        { value: n(c.p1).sub(n(c.h)), why: t("Each metre is 10 Pa, not 1 Pa.", "每升高 1 m 减小 10 Pa，不是 1 Pa。") },
      ],
      solution: withCheck(
        t(
          `$${c.h}\\ \\mathrm{m}$ is $${c.h / 10}$ steps of $10\\ \\mathrm{m}$, each $100\\ \\mathrm{Pa}$: a fall of $${c.h * 10}\\ \\mathrm{Pa}$, so $p \\approx ${c.p1} - ${c.h * 10} = ${qty(p2, "Pa")}$.`,
          `$${c.h}\\ \\mathrm{m}$ 是 $${c.h / 10}$ 个 $10\\ \\mathrm{m}$，每个减小 $100\\ \\mathrm{Pa}$：共减小 $${c.h * 10}\\ \\mathrm{Pa}$，所以 $p \\approx ${c.p1} - ${c.h * 10} = ${qty(p2, "Pa")}$。`,
        ),
        t(`The higher point has the lower pressure. ✓`, `较高处的气压较低。✓`),
      ),
    });
  },
};

const columns = [
  { p: 760, q: 750 },
  { p: 760, q: 740 },
  { p: 758, q: 733 },
  { p: 760, q: 700 },
  { p: 762, q: 712 },
  { p: 760, q: 735 },
  { p: 750, q: 720 },
  { p: 760, q: 738 },
  { p: 760, q: 690 },
  { p: 745, q: 730 },
  { p: 758, q: 718 },
  { p: 760, q: 715 },
] as const;

const mercuryHeight: KnowledgePointDef = {
  id: "mountain-height-from-mercury-columns",
  title: t("Height from two mercury columns", "由两次托里拆利实验求高度"),
  explanation: t(
    `A mercury barometer shows the air pressure as a height of mercury: $p = \\rho_{\\text{Hg}} g h$. Carried up a mountain, its column gets shorter. The fall of pressure is
$$\\Delta p = \\rho_{\\text{Hg}} g\\, \\Delta h,$$
with $\\Delta h$ in metres, and with the rule of about $100\\ \\mathrm{Pa}$ per $10\\ \\mathrm{m}$ it gives the height climbed. A column falling from $760\\ \\mathrm{mm}$ to $750\\ \\mathrm{mm}$: $\\Delta p = 13.6 \\times 10^3 \\times 10 \\times 0.010 = 1360\\ \\mathrm{Pa}$, about $136\\ \\mathrm{m}$.

> **Watch out.** Turn millimetres into metres before multiplying; a $1\\ \\mathrm{mm}$ fall is $136\\ \\mathrm{Pa}$, about $14\\ \\mathrm{m}$ of climb.`,
    `水银气压计用水银柱的高度表示大气压：$p = \\rho_{\\text{水银}} g h$。把它带上山，水银柱变短。大气压的减小量为
$$\\Delta p = \\rho_{\\text{水银}} g\\, \\Delta h$$
$\\Delta h$ 以米为单位。再用每升高 $10\\ \\mathrm{m}$ 约减小 $100\\ \\mathrm{Pa}$ 的规律，就能求出升高的高度。水银柱从 $760\\ \\mathrm{mm}$ 降到 $750\\ \\mathrm{mm}$：$\\Delta p = 13.6 \\times 10^3 \\times 10 \\times 0.010 = 1360\\ \\mathrm{Pa}$，约升高 $136\\ \\mathrm{m}$。

> **注意。** 先把毫米换算成米再相乘；水银柱降低 $1\\ \\mathrm{mm}$ 相当于 $136\\ \\mathrm{Pa}$，约升高 $14\\ \\mathrm{m}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(columns);
    const dmm = c.p - c.q;
    const dp = n(13600 * 10)
      .mul(n(dmm))
      .div(n(1000));
    const h = dp.div(n(10));
    return quantityProblem({
      prompt: t(
        `Torricelli's experiment at the foot of a mountain gives a mercury column of ${c.p} mm, and at the top one of ${c.q} mm. About how high is the mountain? Take the density of mercury as $13.6 \\times 10^3\\ \\mathrm{kg/m^3}$, $g = 10\\ \\mathrm{N/kg}$, and a fall of 100 Pa for every 10 m of height.`,
        `在山脚做托里拆利实验，水银柱高 ${c.p} mm，在山顶为 ${c.q} mm。山高约多少？水银的密度取 $13.6 \\times 10^3\\ \\mathrm{kg/m^3}$，$g$ 取 $10\\ \\mathrm{N/kg}$，每升高 10 m 大气压减小 100 Pa。`,
      ),
      answer: h,
      unit: "m",
      mistakes: [
        {
          value: dp,
          why: t("That is the fall of pressure in pascals; turn it into a height.", "这是气压的减小量（帕），还要换算成高度。"),
        },
        {
          value: n(dmm).mul(n(10)),
          why: t("Each millimetre of mercury is 136 Pa, about 13.6 m, not 10 m.", "每毫米水银柱约 136 Pa，对应约 13.6 m，不是 10 m。"),
        },
      ],
      solution: withCheck(
        t(
          `The column falls by $${dmm}\\ \\mathrm{mm} = ${show(n(dmm).div(n(1000)))}\\ \\mathrm{m}$, so $\\Delta p = 13.6 \\times 10^3 \\times 10 \\times ${show(n(dmm).div(n(1000)))} = ${qty(dp, "Pa")}$. At $100\\ \\mathrm{Pa}$ per $10\\ \\mathrm{m}$: $h \\approx ${qty(h, "m")}$.`,
          `水银柱降低 $${dmm}\\ \\mathrm{mm} = ${show(n(dmm).div(n(1000)))}\\ \\mathrm{m}$，所以 $\\Delta p = 13.6 \\times 10^3 \\times 10 \\times ${show(n(dmm).div(n(1000)))} = ${qty(dp, "Pa")}$。每 $10\\ \\mathrm{m}$ 减小 $100\\ \\mathrm{Pa}$：$h \\approx ${qty(h, "m")}$。`,
        ),
        t(`About 13.6 m per millimetre: $${dmm} \\times 13.6 = ${show(h)}$. ✓`, `每毫米约 13.6 m：$${dmm} \\times 13.6 = ${show(h)}$。✓`),
      ),
    });
  },
};

const liquidsForColumns = [
  { name: ["water", "水"], rho: 1000, p: 100000 },
  { name: ["alcohol", "酒精"], rho: 800, p: 100000 },
  { name: ["oil", "油"], rho: 900, p: 99000 },
  { name: ["water", "水"], rho: 1000, p: 96000 },
  { name: ["kerosene", "煤油"], rho: 800, p: 96000 },
  { name: ["salt water", "盐水"], rho: 1200, p: 96000 },
  { name: ["mercury", "水银"], rho: 13600, p: 102000 },
  { name: ["water", "水"], rho: 1000, p: 80000 },
  { name: ["alcohol", "酒精"], rho: 800, p: 92000 },
  { name: ["sea water", "海水"], rho: 1030, p: 103000 },
  { name: ["glycerine", "甘油"], rho: 1250, p: 100000 },
  { name: ["mercury", "水银"], rho: 13600, p: 95200 },
] as const;

const otherColumn: KnowledgePointDef = {
  id: "height-of-a-column-of-other-liquid",
  title: t("A barometer of another liquid", "用其他液体做托里拆利实验"),
  explanation: t(
    `The air holds up a column of any liquid until the column's pressure equals the air's:
$$\\rho g h = p_0, \\qquad h = \\frac{p_0}{\\rho g}.$$
Mercury, very dense, needs only about $0.76\\ \\mathrm{m}$; water at $p_0 = 1.0 \\times 10^5\\ \\mathrm{Pa}$ needs $h = \\frac{10^5}{1000 \\times 10} = 10\\ \\mathrm{m}$. That is why a suction pump can raise water by at most about $10\\ \\mathrm{m}$, and why Torricelli used mercury.

> **Watch out.** The lighter the liquid, the **taller** its column: the height goes as $1/\\rho$.`,
    `大气压能支持任何液体的液柱，直到液柱产生的压强等于大气压：
$$\\rho g h = p_0,\\qquad h = \\frac{p_0}{\\rho g}$$
水银密度很大，只要约 $0.76\\ \\mathrm{m}$；在 $p_0 = 1.0 \\times 10^5\\ \\mathrm{Pa}$ 时，水柱要 $h = \\frac{10^5}{1000 \\times 10} = 10\\ \\mathrm{m}$。所以抽水机最多只能把水抽高约 $10\\ \\mathrm{m}$，托里拆利也因此选用水银。

> **注意。** 液体越轻，液柱越**高**：高度与 $\\rho$ 成反比。`,
  ),
  generate(rng) {
    const c = rng.cycle(liquidsForColumns);
    const h = n(c.p).div(n(c.rho * 10));
    return quantityProblem({
      prompt: t(
        `Torricelli's experiment is done with ${c.name[0]} (density $${c.rho}\\ \\mathrm{kg/m^3}$) instead of mercury where the air pressure is ${c.p} Pa. How tall a column of ${c.name[0]} does the air hold up? ${g10.en}`,
        `在大气压为 ${c.p} Pa 的地方，用${c.name[1]}（密度 $${c.rho}\\ \\mathrm{kg/m^3}$）代替水银做托里拆利实验。大气压能支持多高的${c.name[1]}柱？${g10["zh-CN"]}`,
      ),
      answer: h,
      unit: "m",
      mistakes: [
        { value: n(c.p).div(n(c.rho)), why: t("Divide by $\\rho g$, not by $\\rho$ alone.", "要除以 $\\rho g$，不是只除以 $\\rho$。") },
        { value: n(c.p).div(n(10000)), why: t("Use the density of this liquid, not of water.", "要用这种液体的密度，不是水的密度。") },
      ],
      solution: withCheck(
        t(
          `$h = \\frac{p_0}{\\rho g} = \\frac{${c.p}}{${c.rho} \\times 10} ${approx(h)} ${qty(h, "m")}$.`,
          `$h = \\frac{p_0}{\\rho g} = \\frac{${c.p}}{${c.rho} \\times 10} ${approx(h)} ${qty(h, "m")}$。`,
        ),
        t(
          `$${c.rho} \\times 10 \\times ${show(h)} ${approx(n(c.rho * 10).mul(h))} ${c.p}\\ \\mathrm{Pa}$, the air pressure. ✓`,
          `$${c.rho} \\times 10 \\times ${show(h)} ${approx(n(c.rho * 10).mul(h))} ${c.p}\\ \\mathrm{Pa}$，等于大气压。✓`,
        ),
      ),
    });
  },
};

/** airPressureAltitudeMiddle teaches heights from the fall of air pressure, from two mercury columns, and barometers of other liquids. */
export const airPressureAltitudeMiddle: TopicDef = {
  id: "air-pressure-and-altitude-middle",
  title: t("Air Pressure and Altitude", "大气压与高度"),
  summary: t(
    "Estimate heights from the fall of air pressure and of a mercury column, and find the column of another liquid that the air can hold up.",
    "由大气压或水银柱的变化估算高度，求大气压能支持的其他液体柱的高度。",
  ),
  strand: "mechanics",
  prerequisites: ["atmospheric-pressure-middle"],
  encompasses: [],
  intro: t(
    `Climb a hill with a barometer and you can watch the pressure fall: less air is left above you. Near the ground the fall is steady enough to use as a ruler, about 100 Pa for every 10 m, and an aircraft's altimeter is just a barometer marked in metres.

Torricelli's column tells the same story in millimetres of mercury. And the very same balance explains why he chose mercury: a column of water would have to be ten metres tall.

In this lesson we turn pressure readings into heights, and heights of mercury into heights of other liquids.`,
    `带着气压计爬山，可以看到气压逐渐减小：头顶上的空气越来越少。在地面附近，这种减小相当均匀，大约每升高 10 m 减小 100 Pa，可以当作尺子用；飞机上的高度计其实就是按米刻度的气压计。

托里拆利的水银柱用毫米表达了同样的变化。同样的平衡关系也说明了他为什么选用水银：如果用水，水柱要有十米高。

这节课由气压的读数求高度，并由水银柱的高度求其他液体柱的高度。`,
  ),
  knowledgePoints: [heightFromDrop, mercuryHeight, otherColumn],
};

// Liquid pressure in containers of different shapes

type Shape = "wide" | "narrow" | "straight";

/** vessel draws a container wider at the top, narrower at the top, or straight, holding liquid to a marked depth. */
function vessel(shape: Shape, depth: string): string {
  const [bl, br, tl, tr] = shape === "wide" ? [110, 190, 70, 230] : shape === "narrow" ? [70, 230, 110, 190] : [90, 210, 90, 210];
  const yb = 170;
  const yt = 40;
  const ys = 75;
  const at = (xb: number, xt: number) => xb + ((xt - xb) * (yb - ys)) / (yb - yt);
  const fill = water([
    [bl, yb],
    [br, yb],
    [at(br, tr), ys],
    [at(bl, tl), ys],
  ]);
  const walls = `<polyline points="${tl},${yt} ${bl},${yb} ${br},${yb} ${tr},${yt}" stroke-width="2"/><line x1="${r2(at(bl, tl))}" y1="${ys}" x2="${r2(at(br, tr))}" y2="${ys}" stroke-width="1"/>`;
  const table = `<line x1="20" y1="${yb + 1}" x2="280" y2="${yb + 1}"/>`;
  const dim = `<g stroke-width="1"><line x1="255" y1="${ys}" x2="255" y2="${yb}"/><line x1="250" y1="${ys}" x2="260" y2="${ys}"/><line x1="250" y1="${yb}" x2="260" y2="${yb}"/></g>${label(262, (ys + yb) / 2 + 4, depth, "start")}`;
  return svg(320, 185, `${fill}${walls}${table}${dim}`);
}

const shapeName = {
  wide: t("a container wider at the top than at the bottom", "上口大、底小的容器"),
  narrow: t("a container narrower at the top than at the bottom", "上口小、底大的容器"),
  straight: t("a straight-sided container", "直壁容器"),
} as const;

const bases = [
  { shape: "wide", rho: 1000, h: 20, S: 50, G: 15 },
  { shape: "narrow", rho: 1000, h: 30, S: 40, G: 8 },
  { shape: "straight", rho: 1000, h: 10, S: 100, G: 10 },
  { shape: "wide", rho: 800, h: 25, S: 80, G: 22 },
  { shape: "narrow", rho: 1000, h: 15, S: 60, G: 6 },
  { shape: "wide", rho: 1000, h: 12, S: 200, G: 30 },
  { shape: "narrow", rho: 800, h: 20, S: 50, G: 5 },
  { shape: "straight", rho: 1000, h: 18, S: 50, G: 9 },
  { shape: "wide", rho: 1000, h: 8, S: 150, G: 15 },
  { shape: "narrow", rho: 1000, h: 40, S: 25, G: 7 },
  { shape: "wide", rho: 900, h: 20, S: 100, G: 25 },
  { shape: "narrow", rho: 1000, h: 25, S: 120, G: 20 },
] as const;

const forceOnBase: KnowledgePointDef = {
  id: "force-of-a-liquid-on-the-base",
  title: t("The force of a liquid on the base", "液体对容器底的压力"),
  explanation: t(
    `For the force of a liquid on the base of its container, find the **pressure first**, then the force:
$$p = \\rho g h, \\qquad F = pS.$$
Only in a **straight-sided** container does this force equal the liquid's weight. A container **wider at the top** holds more liquid than the column over its base, and the sloping walls carry the rest: $F < G$. One **narrower at the top** has walls that press down on the liquid: $F > G$.

> **Watch out.** Do not take the liquid's weight as the force on the base; use $\\rho g h$ with $h$ the depth, then $F = pS$, all in metres and square metres.`,
    `求液体对容器底的压力，要**先求压强**，再求压力：
$$p = \\rho g h,\\qquad F = pS$$
只有在**直壁**容器中，这个压力才等于液体的重力。**上口大**的容器所装液体比底面上方的液柱多，多出的部分由倾斜的侧壁承担：$F < G$；**上口小**的容器，侧壁向下压液体：$F > G$。

> **注意。** 不能直接把液体的重力当作对容器底的压力；要先用 $\\rho g h$（$h$ 是深度）求压强，再用 $F = pS$，单位都用米和平方米。`,
  ),
  generate(rng) {
    const c = rng.cycle(bases);
    const p = n(c.rho * 10)
      .mul(n(c.h))
      .div(n(100));
    const F = p.mul(n(c.S)).div(n(10000));
    return {
      ...quantityProblem({
        prompt: t(
          `As in the figure, ${shapeName[c.shape].en} stands on a table. Its base has an area of $${c.S}\\ \\mathrm{cm^2}$, and it holds liquid of density $${c.rho}\\ \\mathrm{kg/m^3}$ and weight $${c.G}\\ \\mathrm{N}$ to a depth of $${c.h}\\ \\mathrm{cm}$. What force does the liquid exert on the base? ${g10.en}`,
          `如图，${shapeName[c.shape]["zh-CN"]}放在桌面上，底面积为 $${c.S}\\ \\mathrm{cm^2}$，装有密度为 $${c.rho}\\ \\mathrm{kg/m^3}$、重 $${c.G}\\ \\mathrm{N}$ 的液体，液体深 $${c.h}\\ \\mathrm{cm}$。液体对容器底的压力是多少？${g10["zh-CN"]}`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          {
            value: n(c.G),
            why: t(
              "Only in a straight-sided container is the force on the base the liquid's weight.",
              "只有直壁容器中，液体对底的压力才等于液体的重力。",
            ),
          },
          { value: p, why: t("That is the pressure; multiply by the area in square metres.", "这是压强，还要乘以底面积（平方米）。") },
        ],
        solution: withCheck(
          t(
            `$p = \\rho g h = ${c.rho} \\times 10 \\times ${show(n(c.h).div(n(100)))} = ${qty(p, "Pa")}$, and $F = pS = ${show(p)} \\times ${show(n(c.S).div(n(10000)))} = ${qty(F, "N")}$.`,
            `$p = \\rho g h = ${c.rho} \\times 10 \\times ${show(n(c.h).div(n(100)))} = ${qty(p, "Pa")}$，$F = pS = ${show(p)} \\times ${show(n(c.S).div(n(10000)))} = ${qty(F, "N")}$。`,
          ),
          t(
            c.shape === "wide"
              ? `Wider at the top, so the force ${show(F)} N is less than the weight ${c.G} N. ✓`
              : c.shape === "narrow"
                ? `Narrower at the top, so the force ${show(F)} N is more than the weight ${c.G} N. ✓`
                : `Straight-sided, so the force equals the weight, ${c.G} N. ✓`,
            c.shape === "wide"
              ? `上口大，压力 ${show(F)} N 小于液重 ${c.G} N。✓`
              : c.shape === "narrow"
                ? `上口小，压力 ${show(F)} N 大于液重 ${c.G} N。✓`
                : `直壁容器，压力等于液重 ${c.G} N。✓`,
          ),
        ),
      }),
      figure: fig(
        vessel(c.shape, `${c.h} cm`),
        `${shapeName[c.shape].en[0]?.toUpperCase()}${shapeName[c.shape].en.slice(1)} on a table, holding liquid ${c.h} cm deep.`,
        `放在桌面上的${shapeName[c.shape]["zh-CN"]}，液体深 ${c.h} cm。`,
      ),
    };
  },
};

const tables = [
  { shape: "wide", Gc: 2, Gl: 18, S: 100, h: 15 },
  { shape: "narrow", Gc: 1, Gl: 7, S: 40, h: 25 },
  { shape: "straight", Gc: 3, Gl: 12, S: 50, h: 24 },
  { shape: "wide", Gc: 4, Gl: 36, S: 200, h: 15 },
  { shape: "narrow", Gc: 2, Gl: 13, S: 60, h: 30 },
  { shape: "wide", Gc: 5, Gl: 25, S: 120, h: 20 },
  { shape: "straight", Gc: 2, Gl: 9, S: 50, h: 18 },
  { shape: "narrow", Gc: 1.5, Gl: 4.5, S: 30, h: 25 },
  { shape: "wide", Gc: 6, Gl: 54, S: 300, h: 16 },
  { shape: "narrow", Gc: 2, Gl: 20, S: 80, h: 28 },
  { shape: "wide", Gc: 3, Gl: 42, S: 150, h: 22 },
  { shape: "straight", Gc: 2, Gl: 14, S: 40, h: 35 },
] as const;

const pressureOnTable: KnowledgePointDef = {
  id: "pressure-on-the-table",
  title: t("The pressure of a container on the table", "容器对桌面的压强"),
  explanation: t(
    `The container and its liquid together press on the table like a **solid**: the force is their total weight, spread over the base,
$$F = G_{\\text{container}} + G_{\\text{liquid}}, \\qquad p = \\frac{F}{S}.$$
This is a different question from the pressure of the liquid on the base, which is $\\rho g h$ whatever the container weighs.

> **Watch out.** For the table, start from the **forces** and then divide by the area; for the base, start from the **pressure** $\\rho g h$ and then multiply by the area.`,
    `容器和液体作为一个整体，像**固体**一样压在桌面上：压力等于它们的总重，作用在底面上，
$$F = G_{\\text{容器}} + G_{\\text{液体}},\\qquad p = \\frac{F}{S}$$
这与液体对容器底的压强不同，后者是 $\\rho g h$，与容器重多少无关。

> **注意。** 求对桌面的压强，**先求压力**再除以面积；求液体对容器底的压力，**先求压强** $\\rho g h$ 再乘以面积。`,
  ),
  generate(rng) {
    const c = rng.cycle(tables);
    const F = n(c.Gc).add(n(c.Gl));
    const p = F.mul(n(10000)).div(n(c.S));
    return {
      ...quantityProblem({
        prompt: t(
          `${shapeName[c.shape].en[0]?.toUpperCase()}${shapeName[c.shape].en.slice(1)} weighing $${c.Gc}\\ \\mathrm{N}$ stands on a table, as in the figure. Its base has an area of $${c.S}\\ \\mathrm{cm^2}$, and it holds $${c.Gl}\\ \\mathrm{N}$ of water to a depth of $${c.h}\\ \\mathrm{cm}$. What pressure does it exert on the table?`,
          `如图，重 $${c.Gc}\\ \\mathrm{N}$ 的${shapeName[c.shape]["zh-CN"]}放在桌面上，底面积为 $${c.S}\\ \\mathrm{cm^2}$，装有 $${c.Gl}\\ \\mathrm{N}$ 的水，水深 $${c.h}\\ \\mathrm{cm}$。容器对桌面的压强是多少？`,
        ),
        answer: p,
        unit: "Pa",
        mistakes: [
          {
            value: n(1000 * 10)
              .mul(n(c.h))
              .div(n(100)),
            why: t(
              "That is the pressure of the water on the base, not of the container on the table.",
              "这是水对容器底的压强，不是容器对桌面的压强。",
            ),
          },
          {
            value: n(c.Gl).mul(n(10000)).div(n(c.S)),
            why: t("The container's own weight presses on the table too.", "容器自身的重力也压在桌面上。"),
          },
        ],
        solution: withCheck(
          t(
            `$F = G_{\\text{container}} + G_{\\text{water}} = ${c.Gc} + ${c.Gl} = ${qty(F, "N")}$ and $S = ${show(n(c.S).div(n(10000)))}\\ \\mathrm{m^2}$, so $p = \\frac{${show(F)}}{${show(n(c.S).div(n(10000)))}} = ${qty(p, "Pa")}$.`,
            `$F = G_{\\text{容器}} + G_{\\text{水}} = ${c.Gc} + ${c.Gl} = ${qty(F, "N")}$，$S = ${show(n(c.S).div(n(10000)))}\\ \\mathrm{m^2}$，所以 $p = \\frac{${show(F)}}{${show(n(c.S).div(n(10000)))}} = ${qty(p, "Pa")}$。`,
          ),
          t(
            `$${show(p)} \\times ${show(n(c.S).div(n(10000)))} = ${show(F)}\\ \\mathrm{N}$, the total weight. ✓`,
            `$${show(p)} \\times ${show(n(c.S).div(n(10000)))} = ${show(F)}\\ \\mathrm{N}$，等于总重。✓`,
          ),
        ),
      }),
      figure: fig(
        vessel(c.shape, `${c.h} cm`),
        `${shapeName[c.shape].en[0]?.toUpperCase()}${shapeName[c.shape].en.slice(1)} on a table, holding water ${c.h} cm deep.`,
        `放在桌面上的${shapeName[c.shape]["zh-CN"]}，水深 ${c.h} cm。`,
      ),
    };
  },
};

const flipCats = {
  greater: {
    name: t("it becomes greater", "变大"),
    not: t(
      "It grows only if the depth grows, or the same weight rests on a smaller area.",
      "只有深度增大，或者同样的压力作用在更小的面积上，才会变大。",
    ),
  },
  same: {
    name: t("it stays the same", "不变"),
    not: t(
      "It stays the same only if neither the depth nor the area of contact changes, or if it is a force equal to the total weight.",
      "只有深度和接触面积都不变，或者它是等于总重的压力时，才不变。",
    ),
  },
  smaller: {
    name: t("it becomes smaller", "变小"),
    not: t(
      "It shrinks only if the depth shrinks, or the same weight spreads over a larger area.",
      "只有深度减小，或者同样的压力作用在更大的面积上，才会变小。",
    ),
  },
} as const;

const flipCases: readonly Case<keyof typeof flipCats>[] = [
  {
    q: t(
      "A closed container wide at the bottom and narrow at the top is half full of water. It is turned upside down to stand on its narrow end. What happens to the pressure of the water on the face it stands on?",
      "密闭容器下大上小，装有一半的水。把它倒过来，用小的一端立在桌上。水对容器底面的压强怎样变化？",
    ),
    k: "greater",
    reason: t(
      "In the narrow part the same water stands deeper: **it becomes greater**.",
      "同样多的水在窄的一端液面更高，深度变大：**变大**。",
    ),
  },
  {
    q: t(
      "The same half-full container, wide at the bottom, is turned to stand on its narrow end. What happens to its pressure on the table?",
      "同一个下大上小、装有一半水的容器，倒过来用小的一端立在桌上。它对桌面的压强怎样变化？",
    ),
    k: "greater",
    reason: t("The same weight now rests on a smaller area: **it becomes greater**.", "同样的压力作用在更小的面积上：**变大**。"),
  },
  {
    q: t(
      "A bottle half full of water, stood upright, is turned over to stand on its cap. What happens to the pressure of the water on the face it stands on?",
      "装有半瓶水的瓶子正立放置，把它倒过来立在瓶盖上。水对瓶子底面（此时为瓶盖）的压强怎样变化？",
    ),
    k: "greater",
    reason: t("In the narrow neck the water stands deeper: **it becomes greater**.", "水进入细的瓶颈，深度增大：**变大**。"),
  },
  {
    q: t(
      "A closed box half full of water lies flat and is stood up on its small end. What happens to its pressure on the table?",
      "装有半箱水的密闭长方体箱子原来平放，把它竖起来用小的一端立在桌上。它对桌面的压强怎样变化？",
    ),
    k: "greater",
    reason: t("Same weight, smaller area: **it becomes greater**.", "压力不变，受力面积变小：**变大**。"),
  },
  {
    q: t(
      "A sealed jar completely full of water is turned upside down. What happens to the pressure of the water on the face it stands on?",
      "装满水的密闭罐子倒过来放。水对容器底面的压强怎样变化？",
    ),
    k: "same",
    reason: t(
      "Full either way, the water's depth is the jar's height: **it stays the same**.",
      "无论正放倒放都是满的，水深都等于罐子的高度：**不变**。",
    ),
  },
  {
    q: t(
      "A closed container half full of water, wide at the bottom, is turned over onto its narrow end. What happens to the force it exerts on the table?",
      "下大上小、装有一半水的密闭容器，倒过来用小的一端立在桌上。它对桌面的压力怎样变化？",
    ),
    k: "same",
    reason: t("The force on the table is the total weight: **it stays the same**.", "对桌面的压力等于总重：**不变**。"),
  },
  {
    q: t(
      "A closed straight-sided cylinder half full of water is turned upside down. What happens to the pressure of the water on the face it stands on?",
      "装有一半水的密闭圆柱形容器倒过来放。水对容器底面的压强怎样变化？",
    ),
    k: "same",
    reason: t("Same cross-section everywhere, so the same depth: **it stays the same**.", "横截面处处相同，水深不变：**不变**。"),
  },
  {
    q: t(
      "A closed straight-sided cylinder half full of water is turned upside down. What happens to its pressure on the table?",
      "装有一半水的密闭圆柱形容器倒过来放。它对桌面的压强怎样变化？",
    ),
    k: "same",
    reason: t("Same weight, same area: **it stays the same**.", "压力和受力面积都不变：**不变**。"),
  },
  {
    q: t(
      "A closed container narrow at the bottom and wide at the top is half full of water. It is turned over to stand on its wide end. What happens to the pressure of the water on the face it stands on?",
      "密闭容器下小上大，装有一半的水。把它倒过来，用大的一端立在桌上。水对容器底面的压强怎样变化？",
    ),
    k: "smaller",
    reason: t("Spread over the wide end, the water is shallower: **it becomes smaller**.", "水铺在宽的一端，深度变小：**变小**。"),
  },
  {
    q: t(
      "The same half-full container, narrow at the bottom, is turned to stand on its wide end. What happens to its pressure on the table?",
      "同一个下小上大、装有一半水的容器，倒过来用大的一端立在桌上。它对桌面的压强怎样变化？",
    ),
    k: "smaller",
    reason: t("Same weight, larger area: **it becomes smaller**.", "压力不变，受力面积变大：**变小**。"),
  },
  {
    q: t(
      "A closed box half full of water stands on its small end and is laid down flat. What happens to the pressure of the water on the face it rests on?",
      "装有半箱水的密闭长方体箱子原来竖立，把它平放。水对箱子底面的压强怎样变化？",
    ),
    k: "smaller",
    reason: t("Spread over the large face, the water is shallower: **it becomes smaller**.", "水铺在大的面上，深度变小：**变小**。"),
  },
  {
    q: t(
      "A bottle half full of water stands upside down on its cap and is turned upright. What happens to its pressure on the table?",
      "装有半瓶水的瓶子倒立在瓶盖上，把它正过来放。它对桌面的压强怎样变化？",
    ),
    k: "smaller",
    reason: t("Same weight on the larger bottom: **it becomes smaller**.", "同样的压力作用在较大的瓶底上：**变小**。"),
  },
];

const turningOver: KnowledgePointDef = {
  id: "turning-a-closed-container-over",
  title: t("Turning a closed container over", "密闭容器倒置"),
  explanation: t(
    `Turn a closed container over and ask two separate questions:

- **the liquid on the face it stands on**: $p = \\rho g h$ depends only on the **depth**. If the liquid moves into a narrower part, it stands deeper and presses harder; into a wider part, shallower; a full container or a straight one keeps the same depth;
- **the container on the table**: the force is the **total weight**, which never changes; the pressure $\\frac{G}{S}$ grows when it stands on a smaller face.

> **Watch out.** Narrow end down makes **both** pressures greater for a half-full container, but for different reasons: the depth for the liquid, the area for the table.`,
    `把密闭容器倒置，要分别考虑两个问题：

- **液体对底面的压强**：$p = \\rho g h$ 只取决于**深度**。液体进入较窄的部分，液面升高，压强变大；进入较宽的部分，压强变小；装满的容器或直壁容器，深度不变；
- **容器对桌面的压强**：压力等于**总重**，始终不变；压强 $\\frac{G}{S}$ 在用较小的面着地时变大。

> **注意。** 装有一半液体的容器用窄的一端着地时，**两个**压强都变大，但原因不同：液体是因为深度变大，桌面是因为面积变小。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      flipCats,
      flipCases,
      t("For the liquid, follow the depth; for the table, the weight over the area.", "液体的压强看深度；对桌面的压强看总重和接触面积。"),
    ),
};

/** containerPressureMiddle teaches the force of a liquid on the base of containers of any shape, the pressure on the table, and turning a container over. */
export const containerPressureMiddle: TopicDef = {
  id: "liquid-pressure-in-containers-middle",
  title: t("Liquid Pressure in Containers", "容器中液体的压强与压力"),
  summary: t(
    "Find the force of a liquid on the base of containers of different shapes, the pressure of a container on the table, and what changes when a closed container is turned over.",
    "求不同形状容器中液体对容器底的压力、容器对桌面的压强，并判断密闭容器倒置后的变化。",
  ),
  strand: "mechanics",
  prerequisites: ["liquid-pressure-middle"],
  encompasses: [],
  intro: t(
    `Fill a vase wider at the top and a bottle narrower at the top to the same depth over the same base. The water presses on the two bases with the same force, though one holds far more water than the other. Only the depth counts.

The table sees something else: it carries the whole weight of the container and its water, whatever their shape. Two questions, two methods: pressure first for the liquid, force first for the table.

In this lesson we find forces on the base, pressures on the table, and what changes when a closed container is turned upside down.`,
    `上口大的花瓶和上口小的瓶子，底面积相同，装水到相同深度。水对两个容器底的压力相同，尽管一个装的水比另一个多得多：起作用的只是深度。

桌面感受到的却不同：它承受容器和水的全部重力，与形状无关。两个问题，两种方法：液体对容器底，先求压强；容器对桌面，先求压力。

这节课求液体对容器底的压力和容器对桌面的压强，并判断密闭容器倒置后的变化。`,
  ),
  knowledgePoints: [forceOnBase, pressureOnTable, turningOver],
};

// Density by weighing in water

const weighings = [
  { G: 5, F: 3 },
  { G: 2.7, F: 1.7 },
  { G: 7.8, F: 6.8 },
  { G: 4, F: 2.5 },
  { G: 10, F: 6 },
  { G: 3.2, F: 2 },
  { G: 6, F: 5.2 },
  { G: 1.5, F: 0.9 },
  { G: 8.9, F: 7.4 },
  { G: 12, F: 9 },
  { G: 2.4, F: 1.6 },
  { G: 9, F: 6.5 },
] as const;

const volumeByWeighing: KnowledgePointDef = {
  id: "volume-from-a-weighing",
  title: t("Volume from a weighing in water", "由称重法求体积"),
  explanation: t(
    `Hang a body from a spring balance, then lower it fully into water. The reading falls by the buoyant force, $F_{\\text{buoyant}} = G - F'$, and by Archimedes' principle that equals $\\rho_{\\text{water}} g V$. So the body's volume is
$$V = \\frac{G - F'}{\\rho_{\\text{water}} g}.$$
For water, every $1\\ \\mathrm{N}$ lost is $10^{-4}\\ \\mathrm{m^3} = 100\\ \\mathrm{cm^3}$. This measures the volume of a stone of any shape, without a measuring cylinder.

> **Watch out.** Use the **loss** of reading, $G - F'$, not the reading in water.`,
    `用弹簧测力计挂着物体，再把它完全浸没在水中，示数减小的量就是浮力，$F_{\\text{浮}} = G - F'$；由阿基米德原理，它等于 $\\rho_{\\text{水}} g V$。所以物体的体积
$$V = \\frac{G - F'}{\\rho_{\\text{水}} g}$$
在水中，示数每减小 $1\\ \\mathrm{N}$，体积就是 $10^{-4}\\ \\mathrm{m^3} = 100\\ \\mathrm{cm^3}$。这样不用量筒就能测出任意形状石块的体积。

> **注意。** 要用示数的**减小量** $G - F'$，不是物体在水中时的示数。`,
  ),
  generate(rng) {
    const c = rng.cycle(weighings);
    const loss = n(c.G).sub(n(c.F));
    const V = loss.mul(n(100));
    return {
      ...quantityProblem({
        prompt: t(
          `A stone hangs from a spring balance, which reads ${c.G} N in air. Fully under water, as in the figure, it reads ${c.F} N. What is the volume of the stone? ${g10.en}`,
          `石块挂在弹簧测力计下，在空气中示数为 ${c.G} N；如图完全浸没在水中时，示数为 ${c.F} N。石块的体积是多少？${g10["zh-CN"]}`,
        ),
        answer: V,
        unit: "cm^3",
        mistakes: [
          {
            value: n(c.F).mul(n(100)),
            why: t("Use the loss of reading, not the reading in water.", "要用示数的减小量，不是在水中的示数。"),
          },
          {
            value: n(c.G).mul(n(100)),
            why: t("Use the buoyant force, the loss of reading, not the weight.", "要用浮力（示数的减小量），不是重力。"),
          },
        ],
        solution: withCheck(
          t(
            `$F_{\\text{buoyant}} = ${c.G} - ${c.F} = ${show(loss)}\\ \\mathrm{N}$, so $V = \\frac{${show(loss)}}{1000 \\times 10} = ${show(loss.div(n(10000)))}\\ \\mathrm{m^3} = ${qty(V, "cm^3")}$.`,
            `$F_{\\text{浮}} = ${c.G} - ${c.F} = ${show(loss)}\\ \\mathrm{N}$，所以 $V = \\frac{${show(loss)}}{1000 \\times 10} = ${show(loss.div(n(10000)))}\\ \\mathrm{m^3} = ${qty(V, "cm^3")}$。`,
          ),
          t(
            `${show(V)} cm³ of water weighs $1000 \\times 10 \\times ${show(loss.div(n(10000)))} = ${show(loss)}\\ \\mathrm{N}$, the loss of reading. ✓`,
            `${show(V)} cm³ 的水重 $1000 \\times 10 \\times ${show(loss.div(n(10000)))} = ${show(loss)}\\ \\mathrm{N}$，等于示数的减小量。✓`,
          ),
        ),
      }),
      figure: fig(
        weighedInLiquid(`${c.F} N`, ""),
        `A stone hangs from a spring balance fully under water in a beaker; the balance reads ${c.F} N.`,
        `石块挂在弹簧测力计下，完全浸没在烧杯的水中，测力计示数为 ${c.F} N。`,
      ),
    };
  },
};

const solids = [
  { G: 5, F: 3, what: ["a stone", "石块"] },
  { G: 2.7, F: 1.7, what: ["an aluminium block", "铝块"] },
  { G: 7.8, F: 6.8, what: ["an iron block", "铁块"] },
  { G: 8.9, F: 7.9, what: ["a copper block", "铜块"] },
  { G: 6, F: 4, what: ["a stone", "石块"] },
  { G: 6, F: 5.2, what: ["a metal part", "金属零件"] },
  { G: 11.3, F: 10.3, what: ["a lead weight", "铅块"] },
  { G: 1.6, F: 0.8, what: ["a piece of plastic", "塑料块"] },
  { G: 2.2, F: 1.2, what: ["a piece of glass", "玻璃块"] },
  { G: 19.3, F: 18.3, what: ["a gold ring", "金块"] },
  { G: 10.5, F: 9.5, what: ["a silver block", "银块"] },
  { G: 5.4, F: 3.4, what: ["a piece of marble", "大理石块"] },
] as const;

const solidDensity: KnowledgePointDef = {
  id: "density-of-a-solid-by-weighing",
  title: t("The density of a solid by weighing", "称重法测固体密度"),
  explanation: t(
    `Two readings of a spring balance, in air ($G$) and fully under water ($F'$), give a solid's density. The mass is $m = \\frac{G}{g}$ and the volume $V = \\frac{G - F'}{\\rho_{\\text{water}} g}$, so
$$\\rho = \\frac{m}{V} = \\frac{G}{G - F'}\\, \\rho_{\\text{water}}.$$
A stone reading $5\\ \\mathrm{N}$ in air and $3\\ \\mathrm{N}$ in water: $\\rho = \\frac{5}{2} \\times 1000 = 2.5 \\times 10^3\\ \\mathrm{kg/m^3}$.

> **Watch out.** The denominator is the **loss**, $G - F'$; the closer the reading in water is to $G$, the denser the solid.`,
    `弹簧测力计的两次读数，在空气中为 $G$，完全浸没在水中为 $F'$，就能求出固体的密度。质量 $m = \\frac{G}{g}$，体积 $V = \\frac{G - F'}{\\rho_{\\text{水}} g}$，所以
$$\\rho = \\frac{m}{V} = \\frac{G}{G - F'}\\, \\rho_{\\text{水}}$$
石块在空气中示数 $5\\ \\mathrm{N}$、在水中 $3\\ \\mathrm{N}$：$\\rho = \\frac{5}{2} \\times 1000 = 2.5 \\times 10^3\\ \\mathrm{kg/m^3}$。

> **注意。** 分母是示数的**减小量** $G - F'$；在水中的示数越接近 $G$，固体的密度越大。`,
  ),
  generate(rng) {
    const c = rng.cycle(solids);
    const loss = n(c.G).sub(n(c.F));
    const rho = n(c.G).div(loss).mul(n(1000));
    return {
      ...quantityProblem({
        prompt: t(
          `${c.what[0][0]?.toUpperCase()}${c.what[0].slice(1)} hangs from a spring balance, which reads ${c.G} N in air and ${c.F} N with it fully under water. What is its density? ${g10.en}`,
          `${c.what[1]}挂在弹簧测力计下，在空气中示数为 ${c.G} N，完全浸没在水中时示数为 ${c.F} N。它的密度是多少？${g10["zh-CN"]}`,
        ),
        answer: rho,
        unit: "kg/m^3",
        mistakes: [
          {
            value: n(c.F).div(loss).mul(n(1000)),
            why: t("The mass comes from the weight in air, not the reading in water.", "质量要由在空气中的重力求，不是用在水中的示数。"),
          },
          {
            value: loss.div(n(c.G)).mul(n(1000)),
            why: t("The ratio is upside down: weight over loss.", "比值颠倒了：应是重力除以减小量。"),
          },
        ],
        solution: withCheck(
          t(
            `The loss is $${c.G} - ${c.F} = ${show(loss)}\\ \\mathrm{N}$, so $\\rho = \\frac{${c.G}}{${show(loss)}} \\times 1000 = ${qty(rho, "kg/m^3")}$.`,
            `示数减小了 $${c.G} - ${c.F} = ${show(loss)}\\ \\mathrm{N}$，所以 $\\rho = \\frac{${c.G}}{${show(loss)}} \\times 1000 = ${qty(rho, "kg/m^3")}$。`,
          ),
          t(
            `$m = ${show(n(c.G).div(n(10)))}\\ \\mathrm{kg}$ and $V = ${show(loss.div(n(10000)))}\\ \\mathrm{m^3}$ give the same: $\\frac{${show(n(c.G).div(n(10)))}}{${show(loss.div(n(10000)))}} = ${show(rho)}$. ✓`,
            `$m = ${show(n(c.G).div(n(10)))}\\ \\mathrm{kg}$，$V = ${show(loss.div(n(10000)))}\\ \\mathrm{m^3}$，结果相同：$\\frac{${show(n(c.G).div(n(10)))}}{${show(loss.div(n(10000)))}} = ${show(rho)}$。✓`,
          ),
        ),
      }),
      figure: fig(
        weighedInLiquid(`${c.F} N`, ""),
        `A body hangs from a spring balance fully under water in a beaker; the balance reads ${c.F} N.`,
        `物体挂在弹簧测力计下，完全浸没在烧杯的水中，测力计示数为 ${c.F} N。`,
      ),
    };
  },
};

const partly = [
  { G: 5, V: 200, f: [1, 2], rho: 1000 },
  { G: 3, V: 100, f: [1, 1], rho: 800 },
  { G: 6, V: 400, f: [3, 4], rho: 1000 },
  { G: 2, V: 100, f: [1, 2], rho: 1000 },
  { G: 8, V: 300, f: [2, 3], rho: 1000 },
  { G: 4, V: 250, f: [2, 5], rho: 1000 },
  { G: 10, V: 500, f: [1, 1], rho: 800 },
  { G: 2.5, V: 100, f: [1, 4], rho: 1000 },
  { G: 7, V: 600, f: [1, 2], rho: 900 },
  { G: 3.6, V: 160, f: [3, 4], rho: 1000 },
  { G: 9, V: 500, f: [3, 5], rho: 1000 },
  { G: 1.8, V: 80, f: [1, 2], rho: 1250 },
] as const;

const fractionText = (a: number, b: number) => {
  if (a === b) return t("fully", "完全");
  const en: Record<string, string> = {
    "1/2": "half",
    "3/4": "three quarters",
    "2/3": "two thirds",
    "2/5": "two fifths",
    "1/4": "a quarter",
    "3/5": "three fifths",
  };
  const zh: Record<string, string> = {
    "1/2": "一半",
    "3/4": "四分之三",
    "2/3": "三分之二",
    "2/5": "五分之二",
    "1/4": "四分之一",
    "3/5": "五分之三",
  };
  return t(`${en[`${a}/${b}`] ?? ""} of its volume`, `体积的${zh[`${a}/${b}`] ?? ""}`);
};

const partlyImmersed: KnowledgePointDef = {
  id: "reading-of-a-partly-immersed-body",
  title: t("The reading with part of a body under", "部分浸入时测力计的示数"),
  explanation: t(
    `When only part of a body hangs in the liquid, only that part displaces liquid:
$$F_{\\text{buoyant}} = \\rho_{\\text{liquid}} g V_{\\text{under}}, \\qquad F' = G - F_{\\text{buoyant}}.$$
A $5\\ \\mathrm{N}$ body of $200\\ \\mathrm{cm^3}$, half under water: $F_{\\text{buoyant}} = 1000 \\times 10 \\times 1 \\times 10^{-4} = 1\\ \\mathrm{N}$, and the balance reads $4\\ \\mathrm{N}$. Lowered further, the reading falls until the body is fully under; after that it stays the same at any depth.

> **Watch out.** Use the volume **under the surface**, and the density of the liquid it is in.`,
    `物体只有一部分浸在液体中时，只有这一部分排开液体：
$$F_{\\text{浮}} = \\rho_{\\text{液}} g V_{\\text{浸}},\\qquad F' = G - F_{\\text{浮}}$$
重 $5\\ \\mathrm{N}$、体积 $200\\ \\mathrm{cm^3}$ 的物体一半浸入水中：$F_{\\text{浮}} = 1000 \\times 10 \\times 1 \\times 10^{-4} = 1\\ \\mathrm{N}$，测力计示数为 $4\\ \\mathrm{N}$。继续下放，示数减小，直到物体完全浸没；此后无论多深，示数都不变。

> **注意。** 要用**浸在液面下**的体积，以及物体所在液体的密度。`,
  ),
  generate(rng) {
    const c = rng.cycle(partly);
    const Vu = n(c.V).mul(n(c.f[0])).div(n(c.f[1]));
    const Fb = n(c.rho * 10)
      .mul(Vu)
      .div(n(1000000));
    const F = n(c.G).sub(Fb);
    const frac = fractionText(c.f[0], c.f[1]);
    return quantityProblem({
      prompt: t(
        `A body weighing ${c.G} N with a volume of $${c.V}\\ \\mathrm{cm^3}$ hangs from a spring balance and is lowered until ${frac.en === "fully" ? "it is fully" : `${frac.en} is`} under a liquid of density $${c.rho}\\ \\mathrm{kg/m^3}$. What does the balance read? ${g10.en}`,
        `重 ${c.G} N、体积为 $${c.V}\\ \\mathrm{cm^3}$ 的物体挂在弹簧测力计下，下放到${frac["zh-CN"] === "完全" ? "完全浸没" : `${frac["zh-CN"]}浸入`}密度为 $${c.rho}\\ \\mathrm{kg/m^3}$ 的液体中。测力计的示数是多少？${g10["zh-CN"]}`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        {
          value: n(c.G).sub(
            n(c.rho * 10)
              .mul(n(c.V))
              .div(n(1000000)),
          ),
          why: t("Only the part under the surface displaces liquid.", "只有浸在液面下的部分排开液体。"),
        },
        { value: Fb, why: t("That is the buoyant force; the reading is the weight minus it.", "这是浮力，示数等于重力减去浮力。") },
      ],
      solution: withCheck(
        t(
          `$V_{\\text{under}} = ${show(Vu)}\\ \\mathrm{cm^3} = ${show(Vu.div(n(1000000)))}\\ \\mathrm{m^3}$, so $F_{\\text{buoyant}} = ${c.rho} \\times 10 \\times ${show(Vu.div(n(1000000)))} = ${qty(Fb, "N")}$ and $F' = ${c.G} - ${show(Fb)} = ${qty(F, "N")}$.`,
          `$V_{\\text{浸}} = ${show(Vu)}\\ \\mathrm{cm^3} = ${show(Vu.div(n(1000000)))}\\ \\mathrm{m^3}$，所以 $F_{\\text{浮}} = ${c.rho} \\times 10 \\times ${show(Vu.div(n(1000000)))} = ${qty(Fb, "N")}$，$F' = ${c.G} - ${show(Fb)} = ${qty(F, "N")}$。`,
        ),
        t(
          `$${show(F)} + ${show(Fb)} = ${c.G}\\ \\mathrm{N}$: the pull and the buoyant force together hold up the weight. ✓`,
          `$${show(F)} + ${show(Fb)} = ${c.G}\\ \\mathrm{N}$：拉力与浮力共同与重力平衡。✓`,
        ),
      ),
    });
  },
};

/** densityByWeighingMiddle teaches volumes and densities from weighings in water, and the reading with part of a body under. */
export const densityByWeighingMiddle: TopicDef = {
  id: "density-by-weighing-in-liquids-middle",
  title: t("Volume and Density by Weighing in Water", "称重法测体积和密度"),
  summary: t(
    "Find a body's volume and density from spring-balance readings in air and in water, and the reading when only part of it is under.",
    "由弹簧测力计在空气中和水中的读数求物体的体积和密度，以及部分浸入时的示数。",
  ),
  strand: "mechanics",
  prerequisites: ["archimedes-principle-middle"],
  encompasses: [],
  intro: t(
    `Legend says Archimedes found whether a crown was pure gold without harming it. A spring balance does the same today: weigh the body in air, weigh it again under water, and the difference reveals its volume.

With the mass from the first reading and the volume from the loss, the density follows. And if the body is only partly under, the balance tells how much of it displaces water.

In this lesson we measure volumes and densities by weighing, and predict the reading of a body partly under the surface.`,
    `传说阿基米德没有损坏王冠，就判断出它是不是纯金的。今天用弹簧测力计也能做到：在空气中称一次，再浸在水中称一次，示数之差就揭示了它的体积。

由第一次读数求出质量，由减小量求出体积，密度也就知道了。如果物体只有一部分浸在水中，测力计的读数也能说明它排开了多少水。

这节课用称重法测量体积和密度，并求物体部分浸入时测力计的示数。`,
  ),
  knowledgePoints: [volumeByWeighing, solidDensity, partlyImmersed],
};

// The hydrometer

const straws = [
  { m: 4, S: 0.5, rho: 1000, liquid: ["water", "水"] },
  { m: 6, S: 0.5, rho: 800, liquid: ["alcohol", "酒精"] },
  { m: 5, S: 0.4, rho: 1000, liquid: ["water", "水"] },
  { m: 9, S: 0.6, rho: 1000, liquid: ["water", "水"] },
  { m: 3, S: 0.25, rho: 1200, liquid: ["salt water", "盐水"] },
  { m: 8, S: 0.8, rho: 1000, liquid: ["water", "水"] },
  { m: 5.4, S: 0.6, rho: 1200, liquid: ["salt water", "盐水"] },
  { m: 4.5, S: 0.5, rho: 900, liquid: ["oil", "油"] },
  { m: 6.4, S: 0.4, rho: 800, liquid: ["kerosene", "煤油"] },
  { m: 11, S: 1, rho: 1100, liquid: ["salt water", "盐水"] },
  { m: 7, S: 0.5, rho: 1000, liquid: ["water", "水"] },
  { m: 3.6, S: 0.3, rho: 800, liquid: ["alcohol", "酒精"] },
] as const;

const strawDepth: KnowledgePointDef = {
  id: "depth-of-a-home-made-hydrometer",
  title: t("How deep a home-made hydrometer sinks", "自制密度计浸入的深度"),
  explanation: t(
    `A **hydrometer** floats upright; a home-made one is a straw with a little weight sealed in its lower end. Floating, it is in balance, so it displaces its own weight of liquid:
$$\\rho_{\\text{liquid}} g S h = m g, \\qquad h = \\frac{m}{\\rho_{\\text{liquid}} S},$$
where $S$ is its cross-section and $h$ the depth it sinks to. In grams, $\\mathrm{g/cm^3}$ and $\\mathrm{cm^2}$ this gives $h$ in centimetres: a $4\\ \\mathrm{g}$ straw of $0.5\\ \\mathrm{cm^2}$ in water ($1\\ \\mathrm{g/cm^3}$) sinks $8\\ \\mathrm{cm}$.

> **Watch out.** Turn the density into $\\mathrm{g/cm^3}$ ($1000\\ \\mathrm{kg/m^3} = 1\\ \\mathrm{g/cm^3}$) to keep the units together; the denser the liquid, the **less** it sinks.`,
    `**密度计**竖直漂浮在液体中；自制的密度计可以用一根下端封有少量配重的吸管做成。漂浮时受力平衡，它排开液体的重力等于自身的重力：
$$\\rho_{\\text{液}} g S h = m g,\\qquad h = \\frac{m}{\\rho_{\\text{液}} S}$$
$S$ 是它的横截面积，$h$ 是浸入的深度。用克、$\\mathrm{g/cm^3}$ 和 $\\mathrm{cm^2}$ 计算，$h$ 的单位是厘米：$4\\ \\mathrm{g}$、横截面积 $0.5\\ \\mathrm{cm^2}$ 的吸管在水（$1\\ \\mathrm{g/cm^3}$）中浸入 $8\\ \\mathrm{cm}$。

> **注意。** 把密度换算成 $\\mathrm{g/cm^3}$（$1000\\ \\mathrm{kg/m^3} = 1\\ \\mathrm{g/cm^3}$），单位才统一；液体密度越大，浸入得越**浅**。`,
  ),
  generate(rng) {
    const c = rng.cycle(straws);
    const r = n(c.rho).div(n(1000));
    const h = n(c.m).div(r.mul(n(c.S)));
    return quantityProblem({
      prompt: t(
        `A home-made hydrometer, a straw of uniform cross-section $${c.S}\\ \\mathrm{cm^2}$ weighted at the bottom, has a mass of $${c.m}\\ \\mathrm{g}$. It floats upright in ${c.liquid[0]} of density $${c.rho}\\ \\mathrm{kg/m^3}$. How deep does it sink?`,
        `用横截面积均匀、为 $${c.S}\\ \\mathrm{cm^2}$ 的吸管下端加配重制成密度计，质量为 $${c.m}\\ \\mathrm{g}$，竖直漂浮在密度为 $${c.rho}\\ \\mathrm{kg/m^3}$ 的${c.liquid[1]}中。它浸入的深度是多少？`,
      ),
      answer: h,
      unit: "cm",
      mistakes: [
        { value: n(c.m).div(n(c.S)), why: t("Divide by the density of the liquid too.", "还要除以液体的密度。") },
        {
          value: n(c.m).mul(r).div(n(c.S)),
          why: t("A denser liquid makes it sink less: divide by the density.", "液体密度越大浸入越浅，要除以密度。"),
        },
      ],
      solution: withCheck(
        t(
          `Floating, it displaces its own mass of liquid: $${show(r)} \\times ${c.S} \\times h = ${c.m}$, so $h = \\frac{${c.m}}{${show(r)} \\times ${c.S}} = ${qty(h, "cm")}$.`,
          `漂浮时排开液体的质量等于自身质量：$${show(r)} \\times ${c.S} \\times h = ${c.m}$，所以 $h = \\frac{${c.m}}{${show(r)} \\times ${c.S}} = ${qty(h, "cm")}$。`,
        ),
        t(
          `The liquid under the surface, $${c.S} \\times ${show(h)} = ${show(n(c.S).mul(h))}\\ \\mathrm{cm^3}$, has a mass of $${show(n(c.S).mul(h).mul(r))}\\ \\mathrm{g}$, the hydrometer's mass. ✓`,
          `排开的液体体积为 $${c.S} \\times ${show(h)} = ${show(n(c.S).mul(h))}\\ \\mathrm{cm^3}$，质量为 $${show(n(c.S).mul(h).mul(r))}\\ \\mathrm{g}$，等于密度计的质量。✓`,
        ),
      ),
    });
  },
};

const hydrometerDepths = [
  { hw: 8, hx: 10 },
  { hw: 12, hx: 10 },
  { hw: 9, hx: 10 },
  { hw: 15, hx: 12 },
  { hw: 10, hx: 12.5 },
  { hw: 11, hx: 10 },
  { hw: 16, hx: 20 },
  { hw: 6, hx: 5 },
  { hw: 14, hx: 16 },
  { hw: 10, hx: 8 },
  { hw: 18, hx: 20 },
  { hw: 12, hx: 15 },
] as const;

/** hydrometerPair draws the same hydrometer floating in water and in another liquid, with the depths it sinks to marked. */
function hydrometerPair(hw: number, hx: number, lw: string, lx: string): string {
  const px = 5;
  const surface = 80;
  const one = (cx: number, h: number, text: string, tag: string) => {
    const bottom = surface + h * px;
    const beaker = `<polyline points="${cx - 75},40 ${cx - 75},200 ${cx + 75},200 ${cx + 75},40" stroke-width="1.5"/>`;
    const fill = water([
      [cx - 75, surface],
      [cx + 75, surface],
      [cx + 75, 200],
      [cx - 75, 200],
    ]);
    const stick = `<rect x="${cx - 4}" y="${r2(bottom - 100)}" width="8" height="${r2(100 - 10)}" fill="none"/><circle cx="${cx}" cy="${r2(bottom - 6)}" r="7" fill="currentColor" fill-opacity="0.5"/>`;
    const dim = `<g stroke-width="1"><line x1="${cx + 18}" y1="${surface}" x2="${cx + 18}" y2="${r2(bottom)}"/><line x1="${cx + 13}" y1="${surface}" x2="${cx + 23}" y2="${surface}"/><line x1="${cx + 13}" y1="${r2(bottom)}" x2="${cx + 23}" y2="${r2(bottom)}"/></g>${label(cx + 26, (surface + bottom) / 2 + 4, text, "start")}`;
    return `${fill}${beaker}<line x1="${cx - 75}" y1="${surface}" x2="${cx + 75}" y2="${surface}" stroke-width="1"/>${stick}${dim}${label(cx, 218, tag)}`;
  };
  return svg(380, 225, `${one(95, hw, lw, "A")}${one(285, hx, lx, "B")}`);
}

const depthDensity: KnowledgePointDef = {
  id: "density-from-the-depth-of-a-hydrometer",
  title: t("Density from the depth of a hydrometer", "由密度计浸入的深度求密度"),
  explanation: t(
    `The same hydrometer floats in every liquid with the **same buoyant force**, its weight. With a uniform cross-section $S$, the displaced volume is $Sh$, so
$$\\rho_{\\text{water}} g S h_{\\text{water}} = \\rho_x g S h_x, \\qquad \\rho_x = \\frac{h_{\\text{water}}}{h_x}\\, \\rho_{\\text{water}}.$$
Sinking $8\\ \\mathrm{cm}$ in water and $10\\ \\mathrm{cm}$ in a liquid gives $\\rho_x = \\frac{8}{10} \\times 1000 = 800\\ \\mathrm{kg/m^3}$.

> **Watch out.** The depth is **inversely** proportional to the density: deeper means less dense.`,
    `同一支密度计漂浮在任何液体中，受到的**浮力都相同**，等于它的重力。横截面积 $S$ 均匀时，排开液体的体积为 $Sh$，所以
$$\\rho_{\\text{水}} g S h_{\\text{水}} = \\rho_x g S h_x,\\qquad \\rho_x = \\frac{h_{\\text{水}}}{h_x}\\, \\rho_{\\text{水}}$$
在水中浸入 $8\\ \\mathrm{cm}$，在某液体中浸入 $10\\ \\mathrm{cm}$：$\\rho_x = \\frac{8}{10} \\times 1000 = 800\\ \\mathrm{kg/m^3}$。

> **注意。** 浸入深度与液体密度成**反比**：浸得越深，密度越小。`,
  ),
  generate(rng) {
    const c = rng.cycle(hydrometerDepths);
    const rho = n(c.hw).div(n(c.hx)).mul(n(1000));
    return {
      ...quantityProblem({
        prompt: t(
          `The same hydrometer of uniform cross-section floats upright in water (A) and in another liquid (B), as in the figure. It sinks ${c.hw} cm in the water and ${c.hx} cm in the liquid. What is the density of the liquid?`,
          `如图，同一支横截面积均匀的密度计分别竖直漂浮在水（A）和另一种液体（B）中，在水中浸入 ${c.hw} cm，在液体中浸入 ${c.hx} cm。这种液体的密度是多少？`,
        ),
        answer: rho,
        unit: "kg/m^3",
        mistakes: [
          {
            value: n(c.hx).div(n(c.hw)).mul(n(1000)),
            why: t("Deeper means less dense: the ratio is upside down.", "浸得越深密度越小，比值颠倒了。"),
          },
          { value: n(1000), why: t("Different depths mean different densities.", "浸入深度不同，说明密度不同。") },
        ],
        solution: withCheck(
          t(
            `The buoyant force is the same in both: $1000 \\times ${c.hw} = \\rho \\times ${c.hx}$, so $\\rho = ${qty(rho, "kg/m^3")}$.`,
            `两次浮力相同：$1000 \\times ${c.hw} = \\rho \\times ${c.hx}$，所以 $\\rho = ${qty(rho, "kg/m^3")}$。`,
          ),
          t(
            c.hx > c.hw
              ? `It sinks deeper in the liquid, so the liquid is less dense than water. ✓`
              : `It sinks less in the liquid, so the liquid is denser than water. ✓`,
            c.hx > c.hw ? `它在液体中浸得更深，所以液体的密度比水小。✓` : `它在液体中浸得更浅，所以液体的密度比水大。✓`,
          ),
        ),
      }),
      figure: fig(
        hydrometerPair(c.hw, c.hx, `${c.hw} cm`, `${c.hx} cm`),
        `The same hydrometer floating upright in two beakers: in water (A) it sinks ${c.hw} cm, in the other liquid (B) ${c.hx} cm.`,
        `同一支密度计竖直漂浮在两个烧杯中：在水（A）中浸入 ${c.hw} cm，在另一种液体（B）中浸入 ${c.hx} cm。`,
      ),
    };
  },
};

const markCats = {
  above: {
    name: t("above the water mark", "在水的刻度线上方"),
    not: t("Only a liquid less dense than water reaches higher up the stem.", "只有密度比水小的液体，液面才在更上方的位置。"),
  },
  below: {
    name: t("below the water mark", "在水的刻度线下方"),
    not: t("Only a liquid denser than water reaches lower down the stem.", "只有密度比水大的液体，液面才在更下方的位置。"),
  },
} as const;

const markCases: readonly Case<keyof typeof markCats>[] = [
  {
    q: t(
      "On a hydrometer, where is the mark for $0.8\\ \\mathrm{g/cm^3}$, compared with the mark for water?",
      "密度计上 $0.8\\ \\mathrm{g/cm^3}$ 的刻度线在水的刻度线的上方还是下方？",
    ),
    k: "above",
    reason: t(
      "In a less dense liquid it sinks deeper, so the surface meets the stem higher: **above the water mark**.",
      "在密度较小的液体中浸得更深，液面在更高处：**在水的刻度线上方**。",
    ),
  },
  {
    q: t(
      "On a hydrometer, where is the mark for $0.9\\ \\mathrm{g/cm^3}$, compared with the mark for water?",
      "密度计上 $0.9\\ \\mathrm{g/cm^3}$ 的刻度线在水的刻度线的上方还是下方？",
    ),
    k: "above",
    reason: t("Less dense than water, it sinks deeper: **above the water mark**.", "密度比水小，浸得更深：**在水的刻度线上方**。"),
  },
  {
    q: t(
      "A hydrometer floats in alcohol. Where on its stem is the alcohol surface, compared with the water mark?",
      "密度计漂浮在酒精中。酒精液面在密度计上的位置，在水的刻度线的上方还是下方？",
    ),
    k: "above",
    reason: t(
      "Alcohol is less dense, so it sinks deeper: **above the water mark**.",
      "酒精密度较小，密度计浸得更深：**在水的刻度线上方**。",
    ),
  },
  {
    q: t(
      "A hydrometer floats in kerosene. Where on its stem is the kerosene surface, compared with the water mark?",
      "密度计漂浮在煤油中。煤油液面在密度计上的位置，在水的刻度线的上方还是下方？",
    ),
    k: "above",
    reason: t("Kerosene is less dense: **above the water mark**.", "煤油密度较小：**在水的刻度线上方**。"),
  },
  {
    q: t(
      "On a hydrometer, where is the mark for $0.7\\ \\mathrm{g/cm^3}$, compared with the mark for water?",
      "密度计上 $0.7\\ \\mathrm{g/cm^3}$ 的刻度线在水的刻度线的上方还是下方？",
    ),
    k: "above",
    reason: t("Less dense than water: **above the water mark**.", "密度比水小：**在水的刻度线上方**。"),
  },
  {
    q: t(
      "A hydrometer floats in an oil. Where on its stem is the oil surface, compared with the water mark?",
      "密度计漂浮在油中。油面在密度计上的位置，在水的刻度线的上方还是下方？",
    ),
    k: "above",
    reason: t("Oil is less dense than water: **above the water mark**.", "油的密度比水小：**在水的刻度线上方**。"),
  },
  {
    q: t(
      "On a hydrometer, where is the mark for $1.2\\ \\mathrm{g/cm^3}$, compared with the mark for water?",
      "密度计上 $1.2\\ \\mathrm{g/cm^3}$ 的刻度线在水的刻度线的上方还是下方？",
    ),
    k: "below",
    reason: t(
      "In a denser liquid it sinks less, so the surface meets the stem lower: **below the water mark**.",
      "在密度较大的液体中浸得较浅，液面在更低处：**在水的刻度线下方**。",
    ),
  },
  {
    q: t(
      "A hydrometer floats in salt water. Where on its stem is the surface, compared with the water mark?",
      "密度计漂浮在盐水中。液面在密度计上的位置，在水的刻度线的上方还是下方？",
    ),
    k: "below",
    reason: t("Salt water is denser: **below the water mark**.", "盐水密度较大：**在水的刻度线下方**。"),
  },
  {
    q: t(
      "On a hydrometer, where is the mark for $1.1\\ \\mathrm{g/cm^3}$, compared with the mark for water?",
      "密度计上 $1.1\\ \\mathrm{g/cm^3}$ 的刻度线在水的刻度线的上方还是下方？",
    ),
    k: "below",
    reason: t("Denser than water: **below the water mark**.", "密度比水大：**在水的刻度线下方**。"),
  },
  {
    q: t(
      "A hydrometer floats in sea water. Where on its stem is the surface, compared with the water mark?",
      "密度计漂浮在海水中。液面在密度计上的位置，在水的刻度线的上方还是下方？",
    ),
    k: "below",
    reason: t("Sea water is denser than fresh water: **below the water mark**.", "海水密度比淡水大：**在水的刻度线下方**。"),
  },
  {
    q: t(
      "A hydrometer floats in milk, a little denser than water. Where on its stem is the milk surface, compared with the water mark?",
      "密度计漂浮在密度略大于水的牛奶中。奶面在密度计上的位置，在水的刻度线的上方还是下方？",
    ),
    k: "below",
    reason: t("Denser than water: **below the water mark**.", "密度比水大：**在水的刻度线下方**。"),
  },
  {
    q: t(
      "On a hydrometer, where is the mark for $1.26\\ \\mathrm{g/cm^3}$ (glycerine), compared with the mark for water?",
      "密度计上 $1.26\\ \\mathrm{g/cm^3}$（甘油）的刻度线在水的刻度线的上方还是下方？",
    ),
    k: "below",
    reason: t("Denser than water: **below the water mark**.", "密度比水大：**在水的刻度线下方**。"),
  },
];

const whereMarks: KnowledgePointDef = {
  id: "where-the-marks-go",
  title: t("Where the marks of a hydrometer go", "密度计的刻度"),
  explanation: t(
    `A hydrometer sinks **deeper in a less dense liquid** and less deep in a denser one, since it must displace the same weight each time. So the surface of a less dense liquid meets the stem **higher up**:

- marks for densities **below** water's lie **above** the water mark;
- marks for densities **above** water's lie **below** it.

Read upwards, the numbers on a hydrometer **decrease**, the reverse of a measuring cylinder; and the marks are not evenly spaced.

> **Watch out.** "Sinks deeper" means the surface reaches a **higher** point on the stem.`,
    `密度计每次都要排开同样重的液体，所以在**密度较小的液体中浸得较深**，在密度较大的液体中浸得较浅。密度较小的液体，液面在密度计上的位置**较高**：

- 比水密度**小**的刻度，在水的刻度线**上方**；
- 比水密度**大**的刻度，在水的刻度线**下方**。

密度计上的数值**上小下大**，与量筒相反，而且刻度不均匀。

> **注意。** "浸得更深"意味着液面在密度计上的位置**更高**。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      markCats,
      markCases,
      t("Less dense, deeper, higher up the stem; denser, shallower, lower down.", "密度越小浸得越深，液面位置越高；密度越大，位置越低。"),
    ),
};

/** hydrometerMiddle teaches how deep a hydrometer sinks, densities from its depths, and where its marks go. */
export const hydrometerMiddle: TopicDef = {
  id: "the-hydrometer-middle",
  title: t("The Hydrometer", "密度计"),
  summary: t(
    "Find how deep a home-made hydrometer sinks, a liquid's density from the depths in water and in the liquid, and where its marks go.",
    "求自制密度计浸入的深度，由它在水中和液体中的深度求液体密度，并判断刻度的位置。",
  ),
  strand: "mechanics",
  prerequisites: ["floating-and-sinking-middle"],
  encompasses: [],
  intro: t(
    `Drop a weighted straw into a glass of water and it floats upright, sunk to some mark. Move it into salt water and it rides higher; into alcohol, lower. That straw is a hydrometer, and it reads densities directly.

The rule behind it is floating: the buoyant force always equals the straw's weight, so a denser liquid needs less of it under the surface. Measured depths give densities, and the marks on a real hydrometer run the "wrong" way, small numbers at the top.

In this lesson we compute how deep a hydrometer sinks, find densities from its depths, and place its marks.`,
    `把一根下端加了配重的吸管放进一杯水里，它竖直漂浮，浸到某个位置。放进盐水，它浮得高些；放进酒精，沉得低些。这根吸管就是密度计，可以直接读出液体的密度。

它的原理是漂浮：浮力总是等于吸管的重力，所以液体密度越大，浸在液面下的部分越少。由浸入深度可以求出密度；真正的密度计上的刻度也"反"着排列，小的数值在上面。

这节课计算密度计浸入的深度，由深度求密度，并确定刻度的位置。`,
  ),
  knowledgePoints: [strawDepth, depthDensity, whereMarks],
};

// Ships and balloons by numbers

const ships = [
  { d: 1000, own: 0 },
  { d: 5000, own: 0 },
  { d: 300, own: 0 },
  { d: 20000, own: 0 },
  { d: 450, own: 0 },
  { d: 8000, own: 0 },
  { d: 1000, own: 400 },
  { d: 5000, own: 2000 },
  { d: 300, own: 120 },
  { d: 12000, own: 4500 },
  { d: 600, own: 250 },
  { d: 2500, own: 900 },
] as const;

const displacement: KnowledgePointDef = {
  id: "buoyancy-from-the-displacement",
  title: t("Buoyancy from a ship's displacement", "由排水量求浮力"),
  explanation: t(
    `A ship's **displacement** is the mass of water it displaces when fully loaded. Floating, it displaces its own weight, so
$$F_{\\text{buoyant}} = G_{\\text{ship and load}} = m_{\\text{displacement}}\\, g.$$
A ship of $1000\\ \\mathrm{t}$ displacement feels $1000 \\times 10^3 \\times 10 = 1 \\times 10^7\\ \\mathrm{N}$ fully loaded. If the empty ship is $400\\ \\mathrm{t}$, the most cargo it can carry is $600\\ \\mathrm{t}$, weighing $6 \\times 10^6\\ \\mathrm{N}$.

> **Watch out.** $1\\ \\mathrm{t} = 1000\\ \\mathrm{kg}$: turn tonnes into kilograms before multiplying by $g$.`,
    `轮船的**排水量**是它满载时排开水的质量。漂浮时排开水的重力等于自身的重力，所以
$$F_{\\text{浮}} = G_{\\text{船和货}} = m_{\\text{排}}\\, g$$
排水量为 $1000\\ \\mathrm{t}$ 的轮船满载时，受到的浮力为 $1000 \\times 10^3 \\times 10 = 1 \\times 10^7\\ \\mathrm{N}$。如果空船质量为 $400\\ \\mathrm{t}$，最多能装 $600\\ \\mathrm{t}$ 的货物，重 $6 \\times 10^6\\ \\mathrm{N}$。

> **注意。** $1\\ \\mathrm{t} = 1000\\ \\mathrm{kg}$：先把吨换算成千克，再乘以 $g$。`,
  ),
  generate(rng) {
    const c = rng.cycle(ships);
    const full = n(c.d).mul(n(10000));
    if (c.own === 0) {
      return quantityProblem({
        prompt: t(
          `A ship has a displacement of $${c.d}\\ \\mathrm{t}$. What buoyant force acts on it when it is fully loaded? ${g10.en}`,
          `一艘轮船的排水量为 $${c.d}\\ \\mathrm{t}$。它满载时受到的浮力是多少？${g10["zh-CN"]}`,
        ),
        answer: full,
        unit: "N",
        mistakes: [
          { value: n(c.d).mul(n(10)), why: t("Turn tonnes into kilograms first.", "要先把吨换算成千克。") },
          { value: n(c.d).mul(n(1000)), why: t("That is the mass in kilograms; multiply by g.", "这是以千克为单位的质量，还要乘以 g。") },
        ],
        solution: withCheck(
          t(
            `$F = m g = ${c.d} \\times 10^3 \\times 10 = ${qty(full, "N")}$.`,
            `$F = m g = ${c.d} \\times 10^3 \\times 10 = ${qty(full, "N")}$。`,
          ),
          t(
            `Floating, the buoyant force equals the weight of the fully loaded ship, ${c.d} t. ✓`,
            `漂浮时浮力等于满载时船的总重，即 ${c.d} t 物体的重力。✓`,
          ),
        ),
      });
    }
    const cargo = n(c.d - c.own).mul(n(10000));
    return quantityProblem({
      prompt: t(
        `A ship has a displacement of $${c.d}\\ \\mathrm{t}$, and the empty ship has a mass of $${c.own}\\ \\mathrm{t}$. What is the greatest weight of cargo it can carry? ${g10.en}`,
        `一艘轮船的排水量为 $${c.d}\\ \\mathrm{t}$，空船质量为 $${c.own}\\ \\mathrm{t}$。它最多能装多重的货物？${g10["zh-CN"]}`,
      ),
      answer: cargo,
      unit: "N",
      mistakes: [
        { value: full, why: t("Part of the buoyant force holds up the ship itself.", "浮力的一部分要托起船本身。") },
        { value: n(c.d - c.own).mul(n(10)), why: t("Turn tonnes into kilograms first.", "要先把吨换算成千克。") },
      ],
      solution: withCheck(
        t(
          `Fully loaded, ship and cargo together have the displacement's mass, so the cargo is $${c.d} - ${c.own} = ${c.d - c.own}\\ \\mathrm{t}$, weighing $${c.d - c.own} \\times 10^3 \\times 10 = ${qty(cargo, "N")}$.`,
          `满载时船和货的总质量等于排水量，所以货物质量为 $${c.d} - ${c.own} = ${c.d - c.own}\\ \\mathrm{t}$，重 $${c.d - c.own} \\times 10^3 \\times 10 = ${qty(cargo, "N")}$。`,
        ),
        t(
          `The ship's own weight, $${qty(n(c.own).mul(n(10000)), "N")}$, plus the cargo makes $${qty(full, "N")}$, the full buoyant force. ✓`,
          `船自身重 $${qty(n(c.own).mul(n(10000)), "N")}$，加上货物共 $${qty(full, "N")}$，等于满载时的浮力。✓`,
        ),
      ),
    });
  },
};

const voyages = [
  { m: 1030, ask: "sea" },
  { m: 2060, ask: "sea" },
  { m: 515, ask: "sea" },
  { m: 8240, ask: "sea" },
  { m: 1200, ask: "river" },
  { m: 750, ask: "river" },
  { m: 4500, ask: "river" },
  { m: 3000, ask: "river" },
  { m: 1030, ask: "change" },
  { m: 5150, ask: "change" },
  { m: 309, ask: "change" },
  { m: 4120, ask: "change" },
] as const;

const riverAndSea: KnowledgePointDef = {
  id: "displaced-volume-in-river-and-sea",
  title: t("From the river to the sea", "从江河驶入大海"),
  explanation: t(
    `A ship floats both in a river and at sea, so the buoyant force is its weight in both. But sea water is denser ($1.03 \\times 10^3\\ \\mathrm{kg/m^3}$) than fresh water, so it displaces **less volume** at sea:
$$V = \\frac{m}{\\rho}.$$
A $1030\\ \\mathrm{t}$ ship displaces $1030\\ \\mathrm{m^3}$ of river water but only $1000\\ \\mathrm{m^3}$ of sea water: it **rises** a little as it leaves the river.

> **Watch out.** The buoyant force does not change between river and sea; only the volume under water does.`,
    `轮船在江河和大海中都漂浮，浮力都等于它的重力。但海水的密度（$1.03 \\times 10^3\\ \\mathrm{kg/m^3}$）比淡水大，所以在海里排开水的**体积较小**：
$$V = \\frac{m}{\\rho}$$
$1030\\ \\mathrm{t}$ 的轮船在江河中排开 $1030\\ \\mathrm{m^3}$ 的水，在海里只排开 $1000\\ \\mathrm{m^3}$：从江河驶入大海，船身会**上浮**一些。

> **注意。** 从江河到大海，浮力不变，变的只是排开水的体积。`,
  ),
  generate(rng) {
    const c = rng.cycle(voyages);
    const vr = n(c.m);
    const vs = n(c.m).mul(n(1000)).div(n(1030));
    const rho = t(
      "Take fresh water as $1.0 \\times 10^3\\ \\mathrm{kg/m^3}$ and sea water as $1.03 \\times 10^3\\ \\mathrm{kg/m^3}$.",
      "淡水的密度取 $1.0 \\times 10^3\\ \\mathrm{kg/m^3}$，海水取 $1.03 \\times 10^3\\ \\mathrm{kg/m^3}$。",
    );
    if (c.ask === "change") {
      const dv = vr.sub(vs);
      return quantityProblem({
        prompt: t(
          `A ship with its load has a mass of $${c.m}\\ \\mathrm{t}$. It sails from a river into the sea. By how much does the volume of water it displaces change? ${rho.en}`,
          `一艘轮船连同货物的质量为 $${c.m}\\ \\mathrm{t}$，从江河驶入大海。它排开水的体积变化了多少？${rho["zh-CN"]}`,
        ),
        answer: dv,
        unit: "m^3",
        mistakes: [
          {
            value: vs,
            why: t(
              "That is the volume at sea; subtract it from the volume in the river.",
              "这是在海里排开水的体积，要用江河中的体积减去它。",
            ),
          },
          {
            value: n(0),
            why: t("The buoyant force is the same, but the volume is not: sea water is denser.", "浮力不变，但体积变了：海水密度较大。"),
          },
        ],
        solution: withCheck(
          t(
            `In the river $V = \\frac{${c.m} \\times 10^3}{1.0 \\times 10^3} = ${show(vr)}\\ \\mathrm{m^3}$; at sea $V = \\frac{${c.m} \\times 10^3}{1.03 \\times 10^3} = ${show(vs)}\\ \\mathrm{m^3}$. It displaces $${qty(dv, "m^3")}$ less, and rises.`,
            `在江河中 $V = \\frac{${c.m} \\times 10^3}{1.0 \\times 10^3} = ${show(vr)}\\ \\mathrm{m^3}$；在海里 $V = \\frac{${c.m} \\times 10^3}{1.03 \\times 10^3} = ${show(vs)}\\ \\mathrm{m^3}$。排开水的体积减少 $${qty(dv, "m^3")}$，船身上浮。`,
          ),
          t(
            `$${show(vs)} \\times 1.03 = ${c.m}$: the mass of sea water displaced is still the ship's mass. ✓`,
            `$${show(vs)} \\times 1.03 = ${c.m}$：排开海水的质量仍等于船的质量。✓`,
          ),
        ),
      });
    }
    const sea = c.ask === "sea";
    const V = sea ? vs : vr;
    return quantityProblem({
      prompt: t(
        `A ship with its load has a mass of $${c.m}\\ \\mathrm{t}$. What volume of water does it displace ${sea ? "at sea" : "in a river"}? ${rho.en}`,
        `一艘轮船连同货物的质量为 $${c.m}\\ \\mathrm{t}$。它在${sea ? "海里" : "江河中"}排开水的体积是多少？${rho["zh-CN"]}`,
      ),
      answer: V,
      unit: "m^3",
      mistakes: [
        sea
          ? { value: vr, why: t("At sea, use the density of sea water.", "在海里要用海水的密度。") }
          : { value: vs, why: t("In a river, use the density of fresh water.", "在江河中要用淡水的密度。") },
        { value: n(c.m).mul(n(1000)), why: t("Divide the mass in kilograms by the density.", "要用以千克为单位的质量除以密度。") },
      ],
      solution: withCheck(
        t(
          `Floating, it displaces its own mass: $V = \\frac{m}{\\rho} = \\frac{${c.m} \\times 10^3}{${sea ? "1.03" : "1.0"} \\times 10^3} = ${qty(V, "m^3")}$.`,
          `漂浮时排开水的质量等于船的质量：$V = \\frac{m}{\\rho} = \\frac{${c.m} \\times 10^3}{${sea ? "1.03" : "1.0"} \\times 10^3} = ${qty(V, "m^3")}$。`,
        ),
        t(
          sea
            ? `Less than the ${c.m} m³ it would displace in a river, since sea water is denser. ✓`
            : `More than at sea, where it would displace ${show(vs)} m³. ✓`,
          sea ? `比在江河中的 ${c.m} m³ 小，因为海水密度较大。✓` : `比在海里的 ${show(vs)} m³ 大。✓`,
        ),
      ),
    });
  },
};

const balloons = [
  { V: 100, gas: "he", Gs: 300 },
  { V: 50, gas: "h", Gs: 200 },
  { V: 200, gas: "he", Gs: 500 },
  { V: 10, gas: "he", Gs: 30 },
  { V: 500, gas: "h", Gs: 1500 },
  { V: 20, gas: "h", Gs: 60 },
  { V: 1000, gas: "he", Gs: 4000 },
  { V: 300, gas: "he", Gs: 1200 },
  { V: 40, gas: "h", Gs: 100 },
  { V: 150, gas: "he", Gs: 450 },
  { V: 80, gas: "h", Gs: 250 },
  { V: 2000, gas: "he", Gs: 9000 },
] as const;

const gases = {
  he: { name: t("helium", "氦气"), rho: "0.18" },
  h: { name: t("hydrogen", "氢气"), rho: "0.09" },
} as const;

const balloonLoad: KnowledgePointDef = {
  id: "load-a-balloon-can-lift",
  title: t("The load a balloon can lift", "气球能吊起的重物"),
  explanation: t(
    `A balloon is buoyed up by the **air** it displaces: $F_{\\text{buoyant}} = \\rho_{\\text{air}} g V$, with $\\rho_{\\text{air}} = 1.29\\ \\mathrm{kg/m^3}$. That force must hold up the gas inside, the envelope and the load, so the greatest load it can lift is
$$G_{\\text{load}} = \\rho_{\\text{air}} g V - \\rho_{\\text{gas}} g V - G_{\\text{envelope}}.$$
A $100\\ \\mathrm{m^3}$ helium balloon ($0.18\\ \\mathrm{kg/m^3}$) with a $300\\ \\mathrm{N}$ envelope: $1290 - 180 - 300 = 810\\ \\mathrm{N}$.

> **Watch out.** The gas inside has weight too; that is why the lightest gases, hydrogen and helium, are used.`,
    `气球受到它排开的**空气**的浮力：$F_{\\text{浮}} = \\rho_{\\text{空气}} g V$，$\\rho_{\\text{空气}} = 1.29\\ \\mathrm{kg/m^3}$。这个力要托起球内的气体、球皮和所吊的重物，所以最多能吊起的重物
$$G_{\\text{物}} = \\rho_{\\text{空气}} g V - \\rho_{\\text{气}} g V - G_{\\text{球皮}}$$
体积 $100\\ \\mathrm{m^3}$ 的氦气球（$0.18\\ \\mathrm{kg/m^3}$），球皮重 $300\\ \\mathrm{N}$：$1290 - 180 - 300 = 810\\ \\mathrm{N}$。

> **注意。** 球内的气体也有重力；所以要用最轻的气体，氢气或氦气。`,
  ),
  generate(rng) {
    const c = rng.cycle(balloons);
    const gas = gases[c.gas];
    const Fb = n("1.29").mul(n(10)).mul(n(c.V));
    const Gg = n(gas.rho).mul(n(10)).mul(n(c.V));
    const load = Fb.sub(Gg).sub(n(c.Gs));
    return quantityProblem({
      prompt: t(
        `A balloon holds $${c.V}\\ \\mathrm{m^3}$ of ${gas.name.en} (density $${gas.rho}\\ \\mathrm{kg/m^3}$), and its envelope and basket weigh $${c.Gs}\\ \\mathrm{N}$. What is the greatest load it can hold up in air of density $1.29\\ \\mathrm{kg/m^3}$? Ignore the volume of the envelope and the load. ${g10.en}`,
        `气球内充有 $${c.V}\\ \\mathrm{m^3}$ 的${gas.name["zh-CN"]}（密度 $${gas.rho}\\ \\mathrm{kg/m^3}$），球皮和吊篮共重 $${c.Gs}\\ \\mathrm{N}$。在密度为 $1.29\\ \\mathrm{kg/m^3}$ 的空气中，它最多能吊起多重的物体？不计球皮和物体的体积。${g10["zh-CN"]}`,
      ),
      answer: load,
      unit: "N",
      mistakes: [
        { value: Fb.sub(n(c.Gs)), why: t("The gas inside has weight too.", "球内的气体也有重力。") },
        { value: Fb.sub(Gg), why: t("The envelope and basket must be held up too.", "球皮和吊篮也要托起。") },
        {
          value: Fb,
          why: t("That is the whole buoyant force; take away the gas and the envelope.", "这是全部浮力，还要减去气体和球皮的重力。"),
        },
      ],
      solution: withCheck(
        t(
          `$F_{\\text{buoyant}} = 1.29 \\times 10 \\times ${c.V} = ${qty(Fb, "N")}$ and the gas weighs $${gas.rho} \\times 10 \\times ${c.V} = ${qty(Gg, "N")}$, so $G_{\\text{load}} = ${show(Fb)} - ${show(Gg)} - ${c.Gs} = ${qty(load, "N")}$.`,
          `$F_{\\text{浮}} = 1.29 \\times 10 \\times ${c.V} = ${qty(Fb, "N")}$，气体重 $${gas.rho} \\times 10 \\times ${c.V} = ${qty(Gg, "N")}$，所以 $G_{\\text{物}} = ${show(Fb)} - ${show(Gg)} - ${c.Gs} = ${qty(load, "N")}$。`,
        ),
        t(
          `$${show(load)} + ${show(Gg)} + ${c.Gs} = ${show(Fb)}\\ \\mathrm{N}$: the buoyant force holds up all three. ✓`,
          `$${show(load)} + ${show(Gg)} + ${c.Gs} = ${show(Fb)}\\ \\mathrm{N}$：浮力托起这三者。✓`,
        ),
      ),
    });
  },
};

/** shipsAndBalloonsMiddle teaches buoyancy from displacement, ships passing from rivers to the sea, and the load a balloon can lift. */
export const shipsAndBalloonsMiddle: TopicDef = {
  id: "ships-and-balloons-by-numbers-middle",
  title: t("Ships and Balloons by Numbers", "轮船与气球的计算"),
  summary: t(
    "Find buoyant forces and cargo from a ship's displacement, the volume it displaces in river and sea, and the load a gas balloon can lift.",
    "由排水量求浮力和载货量，求轮船在江河与大海中排开水的体积，求气球能吊起的重物。",
  ),
  strand: "mechanics",
  prerequisites: ["floating-and-sinking-middle"],
  encompasses: [],
  intro: t(
    `A ship of steel floats because its hull displaces a great deal of water; its displacement, given in tonnes, says exactly how much it can weigh fully loaded. Sail it out to sea and it rides a little higher, since sea water is denser.

A balloon is a ship of the air. It displaces air, which is light, so it needs a large volume and the lightest gas inside to carry anything at all.

In this lesson we put numbers on ships and balloons: buoyant forces, cargo, displaced volumes and loads.`,
    `钢铁做的轮船能浮在水面上，是因为船身排开了大量的水；以吨表示的排水量说明了它满载时的总质量。驶入大海，船身会浮起一些，因为海水的密度更大。

气球是空气中的"船"。它排开的是很轻的空气，所以需要很大的体积，并在里面充入最轻的气体，才能载起东西。

这节课对轮船和气球进行计算：浮力、载货量、排开的体积和能吊起的重物。`,
  ),
  knowledgePoints: [displacement, riverAndSea, balloonLoad],
};
