import type { KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, fixed, qty, quantityProblem, ruler, show, u } from "@ga/subject-physics";

const readingRuler: KnowledgePointDef = {
  id: "reading-a-ruler",
  title: t("Reading a ruler", "用刻度尺测长度"),
  explanation: t(
    `A ruler marked in millimetres is read to its smallest division, the millimetre, and **one digit more**, estimated by eye: a reading is written in centimetres to two decimal places, such as $3.45\\ \\mathrm{cm}$, where the $5$ is estimated. An end exactly on a mark still gets that digit: $3.40\\ \\mathrm{cm}$, not $3.4\\ \\mathrm{cm}$.

When an object does not start at the zero mark, its length is the difference of the readings at its two ends: a block from $2.00\\ \\mathrm{cm}$ to $5.35\\ \\mathrm{cm}$ is $3.35\\ \\mathrm{cm}$ long.

> **Watch out.** The reading at the far end is not the length unless the near end is at zero. And leaving off the estimated digit, or a final zero, claims less precision than the ruler gives.`,
    `用毫米刻度尺测长度，要读到分度值（毫米），并**估读到分度值的下一位**：以厘米为单位时读数写到小数点后两位，如 $3.45\\ \\mathrm{cm}$，其中 $5$ 是估读的。末端正好对准刻度线时也要写出这一位：$3.40\\ \\mathrm{cm}$，而不是 $3.4\\ \\mathrm{cm}$。

物体的一端没有对准零刻度线时，长度等于两端读数之差：从 $2.00\\ \\mathrm{cm}$ 到 $5.35\\ \\mathrm{cm}$ 的木块长 $3.35\\ \\mathrm{cm}$。

> **注意。** 除非一端对准零刻度线，另一端的读数并不是长度。漏掉估读的一位或末尾的零，会使测量值显得不如刻度尺实际给出的精确。`,
  ),
  generate(rng) {
    const start = rng.cycle([1, 0, 2, 1, 2]);
    const half = rng.cycle([true, false, true]);
    const mm = rng.int(15, 42);
    const length = Q.of(mm)
      .div(Q.of(10))
      .add(half ? Q.parse("0.05") : Q.of(0));
    const end = length.add(Q.of(start));
    const from = Math.max(0, start - 1);
    const to = Math.ceil(end.toNumber() + 1e-9) + 1;
    const tolerance = (0.03 / length.toNumber()).toFixed(5);
    const coarse = Q.of(mm).div(Q.of(10));
    return {
      ...quantityProblem({
        prompt: t(
          "The drawing shows a block laid along a ruler marked in millimetres. Read the length of the block in centimetres, estimating one digit beyond the smallest division.",
          "图中木块沿毫米刻度尺放置。读出木块的长度（以厘米为单位），估读到分度值的下一位。",
        ),
        answer: length,
        unit: "cm",
        sigFigs: 3,
        tolerance,
        mistakes: [
          ...(start > 0
            ? [
                {
                  value: end,
                  why: t(
                    "This is the reading at the right end. The block starts at another mark: subtract the reading at its left end.",
                    "这是右端的读数。木块的左端不在零刻度线：要减去左端的读数。",
                  ),
                },
              ]
            : []),
          {
            value: coarse,
            figures: 2,
            why: half
              ? t(
                  "Estimate one digit beyond the millimetre: the end lies between two marks.",
                  "要估读到毫米的下一位：末端在两条刻度线之间。",
                )
              : t(
                  "The end is on a mark, but the estimated digit is still written, as a zero: two decimal places in centimetres.",
                  "末端对准了刻度线，但估读的一位仍要写出，写作 $0$：以厘米为单位写到小数点后两位。",
                ),
          },
        ],
        solution: t(
          `The left end of the block is at $${fixed(Q.of(start), 3)}\\ \\mathrm{cm}$. The right end is ${half ? "halfway between two millimetre marks" : "on a millimetre mark"}, at $${fixed(end, 3)}\\ \\mathrm{cm}$, with the last digit estimated. The length is the difference:

$$${fixed(end, 3)} - ${fixed(Q.of(start), 3)} = ${fixed(length, 3)}\\ \\mathrm{cm}.$$

**Check.** The reading has two decimal places in centimetres: the millimetres and one estimated digit more. ✓`,
          `木块左端在 $${fixed(Q.of(start), 3)}\\ \\mathrm{cm}$。右端${half ? "在两条毫米刻度线正中间" : "对准一条毫米刻度线"}，读数为 $${fixed(end, 3)}\\ \\mathrm{cm}$，最后一位是估读的。长度为两端读数之差：

$$${fixed(end, 3)} - ${fixed(Q.of(start), 3)} = ${fixed(length, 3)}\\ \\mathrm{cm}.$$

**检验。** 以厘米为单位，读数有两位小数：读到毫米，再估读一位。✓`,
        ),
      }),
      figure: {
        svg: ruler({ from, to, start, end: end.toNumber() }),
        alt: t(
          `A block laid along a ruler marked in millimetres from ${from} to ${to} cm, its left end at ${start} cm.`,
          `木块沿 ${from} 到 ${to} cm 的毫米刻度尺放置，左端在 ${start} cm 处。`,
        ),
      },
    };
  },
};

/** Repeat is a measurement taken several times, its readings in tenths of the unit. */
const repeats = [
  { en: "the time of ten swings of a pendulum", zh: "单摆摆动十次的时间", unit: "s", base: 152 },
  { en: "the time for a ball to roll down a ramp", zh: "小球沿斜面滚下的时间", unit: "s", base: 24 },
  { en: "the height a ball bounces to", zh: "小球反弹的高度", unit: "cm", base: 456 },
  { en: "the length a spring stretches", zh: "弹簧的伸长量", unit: "cm", base: 83 },
  { en: "the distance a toy car rolls", zh: "玩具车滑行的距离", unit: "cm", base: 1275 },
] as const;

const repeatedReadings: KnowledgePointDef = {
  id: "mean-of-repeated-readings",
  title: t("The mean of repeated readings", "多次测量取平均值"),
  explanation: t(
    `Repeating a measurement and taking the **mean** of the readings reduces the effect of random errors. A reading far from the others, an **anomalous** result, is left out of the mean, or better, measured again.

Times of ten swings of $15.2$, $15.4$, $15.3$ and $17.9\\ \\mathrm{s}$: the $17.9$ is anomalous, and the mean of the rest is $\\frac{15.2 + 15.4 + 15.3}{3} = 15.3\\ \\mathrm{s}$.

> **Watch out.** Divide by the number of readings you added, and leave out an anomalous one before adding: including it drags the mean towards it.`,
    `多次测量取读数的**平均值**，可以减小偶然误差的影响。与其他读数相差很远的读数是**异常值**，求平均值时要去掉，最好重新测量。

单摆摆动十次的时间读数为 $15.2$、$15.4$、$15.3$、$17.9\\ \\mathrm{s}$：$17.9$ 是异常值，其余读数的平均值为 $\\frac{15.2 + 15.4 + 15.3}{3} = 15.3\\ \\mathrm{s}$。

> **注意。** 除以相加的读数的个数；求和之前先去掉异常值，否则平均值会被它拉偏。`,
  ),
  generate(rng) {
    const r = rng.cycle(repeats);
    const anomalous = rng.cycle([true, false]);
    const n = rng.pick([3, 4, 5]);
    const base = r.base + rng.int(-3, 3);
    const tenths = Array.from({ length: n }, () => base + rng.int(-3, 3));
    // The last reading takes up the remainder, so the mean ends at the tenth, as the readings do.
    const remainder = tenths.reduce((a, b) => a + b, 0) % n;
    tenths[n - 1] = (tenths[n - 1] ?? base) - remainder;
    const ten = Q.of(10);
    const good = tenths.map((x) => Q.of(x).div(ten));
    const outlier = Q.of(base + (rng.bool() ? 1 : -1) * Math.max(15, Math.round(base * 0.15))).div(ten);
    const at = rng.int(0, n);
    const readings = anomalous ? [...good.slice(0, at), outlier, ...good.slice(at)] : good;
    const sum = good.reduce((a, b) => a.add(b), Q.of(0));
    const mean = sum.div(Q.of(n));
    const all = readings.reduce((a, b) => a.add(b), Q.of(0));
    const list = readings.map((x) => x.toNumber().toFixed(1)).join(",\\ ");
    const names = t(r.en, r.zh);
    return quantityProblem({
      prompt: t(
        `A student measures ${names.en} ${readings.length} times and gets, in ${r.unit === "s" ? "seconds" : "centimetres"}: $${list}$. What is the best value of the measurement?`,
        `一名学生测量${names["zh-CN"]} ${readings.length} 次，读数（单位：${r.unit === "s" ? "秒" : "厘米"}）为：$${list}$。这个量的最佳值是多少？`,
      ),
      answer: mean,
      unit: r.unit,
      tolerance: "0.0001",
      mistakes: [
        ...(anomalous
          ? [
              {
                value: all.div(Q.of(readings.length)),
                why: t(
                  `$${show(outlier)}$ is far from the other readings: leave it out of the mean.`,
                  `$${show(outlier)}$ 与其他读数相差很远：求平均值时要去掉它。`,
                ),
              },
            ]
          : []),
        {
          value: sum.div(Q.of(n + 1)),
          why: t("Divide by the number of readings added.", "要除以相加的读数的个数。"),
        },
      ],
      solution: t(
        `${anomalous ? `The reading $${show(outlier)}$ is far from the others, so it is anomalous and left out. ` : "The readings are close together, so all are used. "}The mean of the ${n} readings is

$$\\frac{${good.map((x) => show(x)).join(" + ")}}{${n}} = \\frac{${show(sum)}}{${n}} ${approx(mean)} ${qty(mean, r.unit)}.$$

**Check.** The mean lies between the smallest and the largest of the readings used, $${show(good.reduce((a, b) => (a.cmp(b) < 0 ? a : b)))}$ and $${show(good.reduce((a, b) => (a.cmp(b) > 0 ? a : b)))}$. ✓`,
        `${anomalous ? `读数 $${show(outlier)}$ 与其他读数相差很远，是异常值，要去掉。` : "各读数很接近，全部采用。"}${n} 个读数的平均值为

$$\\frac{${good.map((x) => show(x)).join(" + ")}}{${n}} = \\frac{${show(sum)}}{${n}} ${approx(mean)} ${qty(mean, r.unit)}.$$

**检验。** 平均值在所用读数的最小值 $${show(good.reduce((a, b) => (a.cmp(b) < 0 ? a : b)))}$ 和最大值 $${show(good.reduce((a, b) => (a.cmp(b) > 0 ? a : b)))}$ 之间。✓`,
      ),
    });
  },
};

const measurements = [
  { en: "A length", zh: "长度", unit: "cm", values: ["25.0", "12.5", "40.0", "8.0", "50.0"], plus: ["0.5", "0.1", "0.2"] },
  { en: "A time", zh: "时间", unit: "s", values: ["2.5", "4.0", "10.0", "12.5", "20.0"], plus: ["0.1", "0.2", "0.5"] },
  { en: "A mass", zh: "质量", unit: "g", values: ["50.0", "125", "200", "250", "400"], plus: ["0.5", "1", "2"] },
  { en: "A current", zh: "电流", unit: "A", values: ["0.40", "0.50", "1.25", "2.00"], plus: ["0.02", "0.05", "0.01"] },
] as const;

const percentUncertainty: KnowledgePointDef = {
  id: "percentage-uncertainty",
  title: t("Absolute and percentage uncertainty", "绝对不确定度和百分比不确定度"),
  explanation: t(
    `A measurement written as $25.0 \\pm 0.5\\ \\mathrm{cm}$ lies between $24.5$ and $25.5\\ \\mathrm{cm}$. The $0.5\\ \\mathrm{cm}$ is its **absolute uncertainty**, in the unit of the measurement. Compared with the value, it is the **percentage uncertainty**:

$$\\text{percentage uncertainty} = \\frac{\\text{absolute uncertainty}}{\\text{value}} \\times 100\\%,$$

here $\\frac{0.5}{25.0} \\times 100\\% = 2\\%$. The same $0.5\\ \\mathrm{cm}$ on a length of $5.0\\ \\mathrm{cm}$ is $10\\%$: a short length measured with the same ruler is less precise.

> **Watch out.** Divide the uncertainty by the value, not the value by the uncertainty, and multiply by $100$ to give a percentage.`,
    `测量值写作 $25.0 \\pm 0.5\\ \\mathrm{cm}$，表示它在 $24.5$ 到 $25.5\\ \\mathrm{cm}$ 之间。$0.5\\ \\mathrm{cm}$ 是它的**绝对不确定度**，单位与测量值相同。它与测量值之比是**百分比不确定度**：

$$\\text{百分比不确定度} = \\frac{\\text{绝对不确定度}}{\\text{测量值}} \\times 100\\%,$$

这里为 $\\frac{0.5}{25.0} \\times 100\\% = 2\\%$。同样的 $0.5\\ \\mathrm{cm}$ 放在 $5.0\\ \\mathrm{cm}$ 的长度上就是 $10\\%$：用同一把尺子量较短的长度，精确程度较低。

> **注意。** 用不确定度除以测量值，而不是用测量值除以不确定度；再乘以 $100$ 才是百分数。`,
  ),
  generate(rng) {
    const m = rng.cycle(measurements);
    const written = rng.pick(m.values);
    const value = Q.parse(written);
    const plus = Q.parse(rng.pick(m.plus));
    const percent = plus.div(value).mul(Q.of(100));
    const backwards = rng.cycle([false, false, true]);
    const shown = `${written} \\pm ${show(plus)}`;
    if (backwards)
      return quantityProblem({
        prompt: t(
          `${m.en} of $${qty(value, m.unit)}$ is measured with a percentage uncertainty of $${show(percent)}\\%$. What is its absolute uncertainty?`,
          `测得${m.zh}为 $${qty(value, m.unit)}$，百分比不确定度为 $${show(percent)}\\%$。它的绝对不确定度是多少？`,
        ),
        answer: plus,
        unit: m.unit,
        mistakes: [
          {
            value: percent.mul(value),
            why: t("Turn the percentage into a fraction first: divide it by $100$.", "先把百分数化成小数：除以 $100$。"),
          },
          { value: value.div(percent), why: t("Multiply the value by the percentage as a fraction.", "用测量值乘以化成小数的百分比。") },
        ],
        solution: t(
          `The absolute uncertainty is the percentage of the value:

$$${show(percent)}\\% \\times ${show(value)} = ${show(percent.div(Q.of(100)))} \\times ${show(value)} = ${qty(plus, m.unit)}.$$

**Check.** $\\frac{${show(plus)}}{${show(value)}} \\times 100\\% = ${show(percent)}\\%$. ✓`,
          `绝对不确定度等于测量值乘以百分比：

$$${show(percent)}\\% \\times ${show(value)} = ${show(percent.div(Q.of(100)))} \\times ${show(value)} = ${qty(plus, m.unit)}.$$

**检验。** $\\frac{${show(plus)}}{${show(value)}} \\times 100\\% = ${show(percent)}\\%$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `${m.en} is measured as $${shown}\\ ${u(m.unit)}$. What is its percentage uncertainty?`,
        `测得${m.zh}为 $${shown}\\ ${u(m.unit)}$。它的百分比不确定度是多少？`,
      ),
      answer: percent,
      unit: "%",
      mistakes: [
        {
          value: value.div(plus).mul(Q.of(100)),
          why: t("Divide the uncertainty by the value, not the value by the uncertainty.", "用不确定度除以测量值，而不是反过来。"),
        },
        {
          value: plus.div(value),
          why: t("This is the fraction. Multiply by $100$ for a percentage.", "这是小数形式。乘以 $100$ 才是百分数。"),
        },
      ],
      solution: t(
        `The absolute uncertainty is $${qty(plus, m.unit)}$ on a value of $${qty(value, m.unit)}$:

$$\\frac{${show(plus)}}{${show(value)}} \\times 100\\% ${approx(percent)} ${show(percent)}\\%.$$

**Check.** $${show(percent)}\\%$ of $${show(value)}$ is $${show(percent.div(Q.of(100)).mul(value))}$, the uncertainty given. ✓`,
        `绝对不确定度为 $${qty(plus, m.unit)}$，测量值为 $${qty(value, m.unit)}$：

$$\\frac{${show(plus)}}{${show(value)}} \\times 100\\% ${approx(percent)} ${show(percent)}\\%.$$

**检验。** $${show(value)}$ 的 $${show(percent)}\\%$ 是 $${show(percent.div(Q.of(100)).mul(value))}$，正是已知的不确定度。✓`,
      ),
    });
  },
};

/** measurementAndUncertainty teaches reading a scale, averaging repeated readings and stating an uncertainty. */
export const measurementAndUncertainty: TopicDef = {
  id: "measurement-and-uncertainty",
  title: t("Measurement and Uncertainty", "测量和不确定度"),
  summary: t(
    "Read a ruler to the estimated digit, take the mean of repeated readings, and find absolute and percentage uncertainties.",
    "用刻度尺读数并估读，多次测量取平均值，求绝对不确定度和百分比不确定度。",
  ),
  strand: "methods",
  prerequisites: ["significant-figures"],
  encompasses: [{ topic: "significant-figures", weight: 0.2 }],
  intro: t(
    `Every measurement is a reading of a scale, and no scale is infinitely fine. A ruler marked in millimetres lets you be sure of the millimetres and estimate a tenth of one; a stopwatch gives hundredths of a second, but a hand starts and stops it less precisely than that.

So a measurement has an **uncertainty**: a range within which the true value lies. Physics reduces it where it can, by reading scales carefully and by repeating measurements and averaging them, and states what remains, as in $25.0 \\pm 0.5\\ \\mathrm{cm}$.

In this lesson we read a ruler, take the mean of repeated readings, and find absolute and percentage uncertainties.`,
    `每次测量都是在某个刻度上读数，而刻度不可能无限精细。毫米刻度尺能读准毫米，并估读到毫米的十分之一；秒表显示到百分之一秒，但用手按表的精确程度达不到这一点。

所以测量值都有**不确定度**：真实值所在的范围。物理学尽量减小它：仔细读数，多次测量取平均值；剩下的不确定度则写出来，如 $25.0 \\pm 0.5\\ \\mathrm{cm}$。

这节课学习用刻度尺读数、多次测量取平均值，以及求绝对不确定度和百分比不确定度。`,
  ),
  knowledgePoints: [readingRuler, repeatedReadings, percentUncertainty],
};

/** Cause is a cause of error in a measurement, and whether it is systematic. */
interface Cause {
  readonly text: Text;
  readonly systematic: boolean;
  readonly why: Text;
}

const causes: readonly Cause[] = [
  {
    text: t("a balance that reads $0.3\\ \\mathrm{g}$ with nothing on it", "空载时示数为 $0.3\\ \\mathrm{g}$ 的天平"),
    systematic: true,
    why: t("A zero error adds the same amount to every reading.", "零点误差使每次读数都多出同样的量。"),
  },
  {
    text: t("starting and stopping a stopwatch by hand", "用手按秒表开始和停止计时"),
    systematic: false,
    why: t("Reaction time varies from one try to the next, sometimes early, sometimes late.", "反应时间每次都不同，有时早，有时晚。"),
  },
  {
    text: t("a metal ruler used on a hot day, when it has expanded", "热天使用的、已经受热膨胀的金属尺"),
    systematic: true,
    why: t("An expanded ruler reads every length too short, by the same proportion.", "膨胀了的尺子把每个长度都读小，而且按同样的比例。"),
  },
  {
    text: t("judging where the top of a bouncing ball reaches", "判断弹跳的小球到达的最高点"),
    systematic: false,
    why: t("The judgement scatters above and below the true height from one bounce to the next.", "每次判断都会在真实高度上下散布。"),
  },
  {
    text: t("always reading a measuring cylinder from above the liquid level", "总是从液面上方俯视读量筒"),
    systematic: true,
    why: t(
      "Looking from above always gives a reading too high: the error has the same sign every time.",
      "俯视读数总是偏大：每次误差的方向都相同。",
    ),
  },
  {
    text: t("small changes in the draught while timing a falling paper cone", "给下落的纸锥计时时气流的微小变化"),
    systematic: false,
    why: t("Draughts change unpredictably, so the readings scatter.", "气流的变化无法预测，读数因此分散。"),
  },
  {
    text: t(
      "an ammeter whose needle points to $0.02\\ \\mathrm{A}$ before the circuit is closed",
      "电路闭合前指针就指在 $0.02\\ \\mathrm{A}$ 的电流表",
    ),
    systematic: true,
    why: t("A zero error shifts every reading by the same amount.", "零点误差使每次读数偏移同样的量。"),
  },
  {
    text: t("estimating the last digit between two marks of a scale", "在两条刻度线之间估读最后一位"),
    systematic: false,
    why: t("The estimate is sometimes a little high, sometimes a little low.", "估读有时略大，有时略小。"),
  },
  {
    text: t("a stopwatch that runs slow", "走得慢的秒表"),
    systematic: true,
    why: t("A slow clock makes every time too short.", "走得慢的表使每次测得的时间都偏小。"),
  },
  {
    text: t("a thermometer read while the liquid is still being stirred", "液体还在搅拌时读温度计"),
    systematic: false,
    why: t("The reading flickers up and down as the liquid mixes.", "液体混合时读数上下波动。"),
  },
  {
    text: t("measuring a length from the worn end of a ruler, where the zero mark is missing", "从磨损的尺端（零刻度线已缺失）量起"),
    systematic: true,
    why: t("Every length comes out short by the same worn-off amount.", "每次量得的长度都少了同样的磨损量。"),
  },
  {
    text: t(
      "a pendulum's swings counted by eye, starting at a slightly different point each time",
      "用眼睛数单摆的摆动次数，每次起点略有不同",
    ),
    systematic: false,
    why: t("The starting point varies at random, so the times scatter.", "起点随机变化，测得的时间因此分散。"),
  },
];

const systematicOrRandom: KnowledgePointDef = {
  id: "systematic-and-random-errors",
  title: t("Systematic and random errors", "系统误差和偶然误差"),
  explanation: t(
    `Errors are of two kinds.

- A **random error** scatters readings above and below the true value, differently each time: reaction time with a stopwatch, judging a moving pointer. Repeating and averaging reduces it.
- A **systematic error** shifts every reading the same way: a balance that does not read zero when empty, a ruler that has stretched, a scale always read from above. Averaging does not remove it; the instrument or the method must be corrected.

> **Watch out.** Taking more readings does nothing to a systematic error: a balance that reads $0.3\\ \\mathrm{g}$ too much gives a mean $0.3\\ \\mathrm{g}$ too much, however many readings are taken.`,
    `误差分为两类。

- **偶然误差**使读数在真实值上下散布，每次都不同：用秒表计时的反应时间、判断运动中的指针位置。多次测量取平均值可以减小它。
- **系统误差**使每次读数都向同一方向偏离：空载时示数不为零的天平、伸长了的尺子、总是俯视读数。取平均值不能消除它，必须校正仪器或改进方法。

> **注意。** 多测几次对系统误差毫无作用：多出 $0.3\\ \\mathrm{g}$ 的天平，不论测多少次，平均值都多出 $0.3\\ \\mathrm{g}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(causes);
    const systematic = t("a systematic error", "系统误差");
    const random = t("a random error", "偶然误差");
    return choiceProblem(rng, {
      prompt: t(`What kind of error comes from ${c.text.en}?`, `${c.text["zh-CN"]}带来的是哪一类误差？`),
      correct: c.systematic ? systematic : random,
      wrong: [{ text: c.systematic ? random : systematic, why: c.why }],
      order: [systematic, random],
      solution: t(
        `${c.why.en}

So it is **${c.systematic ? "a systematic error" : "a random error"}**.

**Check.** ${c.systematic ? "Averaging many readings would leave it in place" : "Averaging many readings would make it smaller"}, as it does for every ${c.systematic ? "systematic" : "random"} error. ✓`,
        `${c.why["zh-CN"]}

所以它是**${c.systematic ? "系统误差" : "偶然误差"}**。

**检验。** 多次测量取平均值${c.systematic ? "并不能消除它" : "能使它减小"}，${c.systematic ? "系统" : "偶然"}误差都是这样。✓`,
      ),
    });
  },
};

const accuracyPrecision: KnowledgePointDef = {
  id: "accuracy-and-precision",
  title: t("Accuracy and precision", "准确度和精密度"),
  explanation: t(
    `Two words describe a set of repeated readings.

- **Precise** readings are close to **each other**: their spread is small.
- **Accurate** readings are close to the **true value**: their mean is near it.

Readings of $9.6$, $9.7$, $9.6\\ \\mathrm{m/s^2}$ for $g = 9.8\\ \\mathrm{m/s^2}$ are precise but not accurate, the mark of a systematic error; readings of $9.3$, $10.2$, $9.9$ have a mean of $9.8$ and are accurate but not precise.

> **Watch out.** Readings can agree closely with each other and still all be wrong: precision does not show accuracy.`,
    `两个词描述一组多次测量的读数。

- **精密**的读数彼此**接近**：分散程度小。
- **准确**的读数接近**真实值**：平均值接近它。

测 $g = 9.8\\ \\mathrm{m/s^2}$ 得到 $9.6$、$9.7$、$9.6\\ \\mathrm{m/s^2}$，精密但不准确，这是系统误差的特征；读数 $9.3$、$10.2$、$9.9$ 的平均值为 $9.8$，准确但不精密。

> **注意。** 读数彼此非常接近，也可能全都偏离真实值：精密不等于准确。`,
  ),
  generate(rng) {
    const kinds = [
      { accurate: true, precise: true },
      { accurate: false, precise: true },
      { accurate: true, precise: false },
      { accurate: false, precise: false },
    ];
    const k = rng.cycle(kinds);
    const setups = [
      { en: "the acceleration due to gravity, whose true value is", zh: "重力加速度，其真实值为", truth: 98, unit: "m/s^2" },
      { en: "the boiling point of water, whose true value is", zh: "水的沸点，其真实值为", truth: 1000, unit: "°C" },
      { en: "the length of a rod, whose true value is", zh: "一根棒的长度，其真实值为", truth: 500, unit: "cm" },
      { en: "the speed of sound in air, whose true value is", zh: "空气中的声速，其真实值为", truth: 3430, unit: "m/s" },
    ] as const;
    const s = rng.pick(setups);
    const shift = k.accurate ? 0 : Math.round(s.truth * 0.05) * (rng.bool() ? 1 : -1);
    const spread = k.precise ? 1 : Math.max(4, Math.round(s.truth * 0.05));
    const offsets = k.precise
      ? rng.shuffle([-1, 0, 1, 0])
      : rng.shuffle([-spread, spread, -Math.round(spread / 2), Math.round(spread / 2)]);
    const readings = offsets.map((o) => Q.of(s.truth + shift + o).div(Q.of(10)));
    const truth = Q.of(s.truth).div(Q.of(10));
    const label = (a: boolean, p: boolean) =>
      t(`${a ? "accurate" : "not accurate"} and ${p ? "precise" : "not precise"}`, `${a ? "准确" : "不准确"}且${p ? "精密" : "不精密"}`);
    const all = kinds.map((x) => label(x.accurate, x.precise));
    const correct = all[kinds.indexOf(k)] ?? label(k.accurate, k.precise);
    const mean = readings.reduce((a, b) => a.add(b), Q.of(0)).div(Q.of(readings.length));
    return choiceProblem(rng, {
      prompt: t(
        `Four measurements of ${s.en} $${qty(truth, s.unit)}$, give $${readings.map((r) => r.toNumber().toFixed(1)).join(",\\ ")}$ in $${u(s.unit)}$. How would you describe them?`,
        `四次测量${s.zh} $${qty(truth, s.unit)}$，得到 $${readings.map((r) => r.toNumber().toFixed(1)).join(",\\ ")}$（单位 $${u(s.unit)}$）。这组读数的特点是什么？`,
      ),
      correct,
      wrong: kinds
        .filter((x) => x !== k)
        .map((x) => ({
          text: all[kinds.indexOf(x)] ?? label(x.accurate, x.precise),
          why:
            x.precise !== k.precise
              ? t("Look at the spread: how close are the readings to each other?", "看分散程度：读数彼此有多接近？")
              : t("Compare the mean of the readings with the true value.", "比较读数的平均值与真实值。"),
        })),
      order: all,
      solution: t(
        `The readings spread over $${show(readings.reduce((a, b) => (a.cmp(b) > 0 ? a : b)).sub(readings.reduce((a, b) => (a.cmp(b) < 0 ? a : b))))}$, so they are ${k.precise ? "close to each other: **precise**" : "widely scattered: **not precise**"}. Their mean is $${show(mean)}$ against a true value of $${show(truth)}$, so they are ${k.accurate ? "**accurate**" : "**not accurate**"}.

So they are **${correct.en}**.

**Check.** ${k.accurate ? "The mean matches the true value" : "The mean misses the true value"}${k.precise ? " and the readings agree closely" : " and the readings disagree"}. ✓`,
        `读数的分布范围为 $${show(readings.reduce((a, b) => (a.cmp(b) > 0 ? a : b)).sub(readings.reduce((a, b) => (a.cmp(b) < 0 ? a : b))))}$，所以${k.precise ? "彼此接近：**精密**" : "很分散：**不精密**"}。平均值为 $${show(mean)}$，真实值为 $${show(truth)}$，所以${k.accurate ? "**准确**" : "**不准确**"}。

所以这组读数**${correct["zh-CN"]}**。

**检验。** 平均值${k.accurate ? "与真实值相符" : "偏离真实值"}，读数${k.precise ? "彼此吻合" : "彼此不一致"}。✓`,
      ),
    });
  },
};

const zeroInstruments = [
  {
    en: "A spring balance",
    zh: "弹簧测力计",
    unit: "N",
    zero: ["0.2", "0.1", "-0.2", "0.3"],
    reading: ["3.6", "4.8", "2.5", "6.2", "1.9"],
  },
  {
    en: "An electronic balance",
    zh: "电子秤",
    unit: "g",
    zero: ["0.4", "-0.3", "1.2", "0.8"],
    reading: ["56.3", "124.7", "88.1", "203.5"],
  },
  { en: "An ammeter", zh: "电流表", unit: "A", zero: ["0.02", "-0.02", "0.04"], reading: ["0.36", "0.48", "1.24", "0.82"] },
] as const;

const zeroError: KnowledgePointDef = {
  id: "correcting-a-zero-error",
  title: t("Correcting a zero error", "校正零点误差"),
  explanation: t(
    `An instrument has a **zero error** when it does not read zero with nothing to measure. Every reading is then off by that amount, so the true value is

$$\\text{true value} = \\text{reading} - \\text{zero reading}.$$

A spring balance that reads $0.2\\ \\mathrm{N}$ with nothing hanging and $3.6\\ \\mathrm{N}$ with a load gives a weight of $3.6 - 0.2 = 3.4\\ \\mathrm{N}$. If it reads $-0.2\\ \\mathrm{N}$ empty, the weight is $3.6 - (-0.2) = 3.8\\ \\mathrm{N}$.

> **Watch out.** Mind the sign: a zero reading below zero is subtracted as a negative number, which adds to the reading.`,
    `仪器在没有被测对象时示数不为零，就有**零点误差**。这时每个读数都偏差同样的量，所以真实值为

$$\\text{真实值} = \\text{读数} - \\text{零点读数}.$$

弹簧测力计不挂物体时示数为 $0.2\\ \\mathrm{N}$，挂上物体后为 $3.6\\ \\mathrm{N}$，物重为 $3.6 - 0.2 = 3.4\\ \\mathrm{N}$。如果空载示数为 $-0.2\\ \\mathrm{N}$，物重就是 $3.6 - (-0.2) = 3.8\\ \\mathrm{N}$。

> **注意。** 注意正负号：零点读数在零以下时，减去一个负数，相当于加上它。`,
  ),
  generate(rng) {
    const i = rng.cycle(zeroInstruments);
    const zero = Q.parse(rng.pick(i.zero));
    const reading = Q.parse(rng.cycle(i.reading));
    const value = reading.sub(zero);
    const below = zero.sign() < 0;
    const zeroText = t(
      below ? `$${qty(zero.neg(), i.unit)}$ below zero` : `$${qty(zero, i.unit)}$`,
      below ? `零刻度线以下 $${qty(zero.neg(), i.unit)}$ 处` : ` $${qty(zero, i.unit)}$`,
    );
    const action = i.unit === "A" ? t("in a circuit", "接入电路后") : t("with a load", "测量物体时");
    return quantityProblem({
      prompt: t(
        `${i.en} reads ${zeroText.en} with nothing to measure, and $${qty(reading, i.unit)}$ ${action.en}. What is the true value of the measurement?`,
        `${i.zh}在没有测量对象时示数为${zeroText["zh-CN"]}，${action["zh-CN"]}示数为 $${qty(reading, i.unit)}$。被测量的真实值是多少？`,
      ),
      answer: value,
      unit: i.unit,
      tolerance: "0.0001",
      mistakes: [
        { value: reading, why: t("Correct the reading for the zero error.", "要按零点误差校正读数。") },
        {
          value: reading.add(zero),
          why: below
            ? t("The zero reading is below zero, so subtracting it adds its size.", "零点读数在零以下，减去它相当于加上它的大小。")
            : t("The instrument reads too much: subtract the zero reading.", "仪器读数偏大：要减去零点读数。"),
        },
      ],
      solution: t(
        `With nothing to measure the instrument reads $${qty(zero, i.unit)}$, and every reading is off by this amount. So

$$${show(reading)} - ${zero.sign() < 0 ? `(${show(zero)})` : show(zero)} = ${qty(value, i.unit)}.$$

**Check.** Adding the zero reading back, $${show(value)} + ${zero.sign() < 0 ? `(${show(zero)})` : show(zero)} = ${show(reading)}$, gives the reading shown. ✓`,
        `没有测量对象时仪器示数为 $${qty(zero, i.unit)}$，每个读数都偏差这个量。所以

$$${show(reading)} - ${zero.sign() < 0 ? `(${show(zero)})` : show(zero)} = ${qty(value, i.unit)}.$$

**检验。** 加回零点读数，$${show(value)} + ${zero.sign() < 0 ? `(${show(zero)})` : show(zero)} = ${show(reading)}$，正是仪器的示数。✓`,
      ),
    });
  },
};

/** errorsInMeasurement teaches the kinds of error, accuracy and precision, and correcting a zero error. */
export const errorsInMeasurement: TopicDef = {
  id: "errors-in-measurement",
  title: t("Errors in Measurement", "测量误差"),
  summary: t(
    "Tell systematic errors from random ones, describe readings as accurate or precise, and correct a zero error.",
    "区分系统误差和偶然误差，判断读数是否准确、精密，并校正零点误差。",
  ),
  strand: "methods",
  prerequisites: ["measurement-and-uncertainty"],
  encompasses: [{ topic: "measurement-and-uncertainty", weight: 0.2 }],
  intro: t(
    `The difference between a measured value and the true value is its **error**. It is not a mistake, such as misreading a scale, which can be avoided; some error remains however carefully we measure.

Where it comes from decides what to do about it. Some errors scatter readings randomly, and repeating and averaging tames them; others push every reading the same way, and only finding and correcting their cause removes them. Telling the two apart is what lets an experiment be trusted.

In this lesson we tell systematic errors from random ones, describe readings as accurate or precise, and correct an instrument's zero error.`,
    `测量值与真实值之差叫作**误差**。误差不同于错误（例如读错刻度），错误可以避免，而无论测量多么仔细，误差总是存在。

误差的来源决定了怎样对付它。有些误差使读数随机分散，多次测量取平均值可以减小它；有些误差使每次读数都向同一方向偏离，只有找到并消除它的原因才能去掉。分清这两类误差，实验结果才值得信赖。

这节课学习区分系统误差和偶然误差，判断读数是否准确、精密，以及校正仪器的零点误差。`,
  ),
  knowledgePoints: [systematicOrRandom, accuracyPrecision, zeroError],
};
