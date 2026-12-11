import type { Figure, KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import {
  approx,
  choiceProblem,
  floating,
  forceDiagram,
  graph,
  qty,
  quantityProblem,
  show,
  springBalance,
  stopwatch,
  weighedInLiquid,
} from "@ga/subject-physics";
import type { Case, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));
const cap = (s: string) => `${s[0]?.toUpperCase() ?? ""}${s.slice(1)}`;

// Measuring length and time

const stopwatchTimes = [218.5, 99, 37.5, 128, 335, 41, 282.5, 70, 397, 156, 22, 465.5] as const;

const readingStopwatch: KnowledgePointDef = {
  id: "reading-a-stopwatch",
  title: t("Reading a stopwatch", "停表的读数"),
  explanation: t(
    `A mechanical stopwatch has two dials. The **small dial** counts whole minutes, with a mark at every half minute. The **large dial** goes round once every $30\\ \\mathrm{s}$: its outer numbers $0$ to $25$ are for the first half of a minute, its inner numbers $30$ to $55$ for the second half. To read it:

1. read the whole minutes on the small dial;
2. see whether the minute hand has passed the **half-minute mark** after them;
3. if not, read the large dial with its outer numbers; if it has, with its inner numbers;
4. add: $3\\ \\mathrm{min}\\ 38.5\\ \\mathrm{s} = 218.5\\ \\mathrm{s}$.

> **Watch out.** The large hand shows the same place at $8.5\\ \\mathrm{s}$ and at $38.5\\ \\mathrm{s}$; only the small hand tells which.`,
    `机械停表有两个表盘。**小表盘**记录分钟数，每半分钟有一条刻度线。**大表盘**的指针 $30\\ \\mathrm{s}$ 转一圈：外圈数字 $0$～$25$ 用于一分钟的前半分钟，内圈数字 $30$～$55$ 用于后半分钟。读数时：

1. 先读小表盘上的整分钟数；
2. 看分针是否已经超过其后的**半分钟刻度线**；
3. 没有超过，大表盘读外圈数字；超过了，读内圈数字；
4. 相加：$3\\ \\mathrm{min}\\ 38.5\\ \\mathrm{s} = 218.5\\ \\mathrm{s}$。

> **注意。** 大表盘指针在 $8.5\\ \\mathrm{s}$ 和 $38.5\\ \\mathrm{s}$ 时指在同一位置，只有小表盘的分针能区分。`,
  ),
  generate(rng) {
    const s = rng.cycle(stopwatchTimes);
    const min = Math.floor(s / 60);
    const rest = s - min * 60;
    const late = rest >= 30;
    const other = late ? s - 30 : s + 30;
    return {
      ...quantityProblem({
        prompt: t(
          "The stopwatch in the figure has timed a run. How many seconds does it show?",
          "图中的停表记录了一次跑步的时间。它的示数是多少秒？",
        ),
        answer: n(s),
        unit: "s",
        mistakes: [
          {
            value: n(other),
            why: t(
              `Look at the minute hand: it ${late ? "has passed" : "has not reached"} the half-minute mark, so read the ${late ? "inner" : "outer"} numbers.`,
              `看分针：它${late ? "已经超过" : "还没有到"}半分钟刻度线，所以要读${late ? "内" : "外"}圈数字。`,
            ),
          },
          ...(min > 0 ? [{ value: n(rest), why: t("Add the whole minutes on the small dial.", "要加上小表盘上的整分钟数。") }] : []),
        ],
        solution: withCheck(
          t(
            `The small dial shows ${min} whole minute${min === 1 ? "" : "s"}, and its hand has ${late ? "passed" : "not reached"} the next half-minute mark, so the large dial is read with its ${late ? "inner" : "outer"} numbers: $${show(rest)}\\ \\mathrm{s}$. The time is $${min} \\times 60 + ${show(rest)} = ${qty(n(s), "s")}$.`,
            `小表盘显示 ${min} 整分钟，分针${late ? "已经超过" : "还没有到"}下一条半分钟刻度线，所以大表盘读${late ? "内" : "外"}圈数字：$${show(rest)}\\ \\mathrm{s}$。时间为 $${min} \\times 60 + ${show(rest)} = ${qty(n(s), "s")}$。`,
          ),
          t(`That is ${min} min ${show(rest)} s. ✓`, `即 ${min} min ${show(rest)} s。✓`),
        ),
      }),
      figure: fig(
        stopwatch({ seconds: s }),
        "A mechanical stopwatch: a small dial of minutes from 0 to 15 and a large dial of seconds turning once in 30 s, numbered 0 to 25 outside and 30 to 55 inside.",
        "一块机械停表：小表盘记录 0～15 分钟，大表盘 30 s 转一圈，外圈标 0～25，内圈标 30～55。",
      ),
    };
  },
};

const accumulation: KnowledgePointDef = {
  id: "measuring-by-accumulation",
  title: t("Measuring by accumulation", "累积法测微小量"),
  explanation: t(
    `Something too small to measure well, such as the thickness of a sheet of paper or the diameter of a thin wire, is measured by **accumulation**: measure many of them together and divide by how many there are.

- The thickness of a book's paper: measure the thickness of its pages and divide by the number of **sheets**. Each sheet has two pages, so $200$ pages are $100$ sheets.
- The diameter of a wire: wind it tightly round a pencil $n$ times, measure the width $L$ of the coil, and $d = \\dfrac{L}{n}$.

> **Watch out.** Count sheets, not pages: dividing by the pages gives half the thickness.`,
    `一张纸的厚度、细铜丝的直径等太小、不便直接测量的量，可以用**累积法**测量：测出许多个的总量，再除以个数。

- 测书中一张纸的厚度：测出书页的总厚度，除以纸的**张数**。每张纸有两页，所以 $200$ 页是 $100$ 张。
- 测细铜丝的直径：把铜丝在铅笔上紧密缠绕 $n$ 圈，测出线圈的宽度 $L$，则 $d = \\dfrac{L}{n}$。

> **注意。** 要数张数而不是页数：除以页数得到的厚度只有实际的一半。`,
  ),
  generate(rng) {
    const paper = rng.cycle([true, false]);
    if (paper) {
      const [pages, mm] = rng.cycle([
        [200, "8"],
        [300, "12"],
        [400, "18"],
        [160, "6.4"],
        [240, "9.6"],
      ] as const);
      const d = n(mm).div(n(pages / 2));
      return quantityProblem({
        prompt: t(
          `The pages of a book, numbered 1 to ${pages}, are pressed together and measure $${qty(n(mm), "mm")}$ thick. How thick is one sheet of its paper?`,
          `一本书正文从第 1 页到第 ${pages} 页，压紧后总厚度为 $${qty(n(mm), "mm")}$。每张纸的厚度是多少？`,
        ),
        answer: d,
        unit: "mm",
        mistakes: [
          {
            value: n(mm).div(n(pages)),
            why: t(
              "Each sheet carries two pages: divide by the number of sheets, half the number of pages.",
              "每张纸有两页：要除以张数，即页数的一半。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `${pages} pages are ${pages / 2} sheets, so one sheet is $\\dfrac{${mm}}{${pages / 2}} = ${qty(d, "mm")}$ thick.`,
            `${pages} 页是 ${pages / 2} 张纸，所以每张纸厚 $\\dfrac{${mm}}{${pages / 2}} = ${qty(d, "mm")}$。`,
          ),
          t(`$${show(d)} \\times ${pages / 2} = ${mm}$. ✓`, `$${show(d)} \\times ${pages / 2} = ${mm}$。✓`),
        ),
      });
    }
    const [turns, cm] = rng.cycle([
      [20, "3.2"],
      [25, "4"],
      [30, "2.4"],
      [40, "3.6"],
      [50, "6"],
    ] as const);
    const d = n(cm).mul(n(10)).div(n(turns));
    return quantityProblem({
      prompt: t(
        `A thin copper wire is wound tightly round a pencil ${turns} times. The coil is $${qty(n(cm), "cm")}$ wide. What is the diameter of the wire, in millimetres?`,
        `把细铜丝在铅笔上紧密缠绕 ${turns} 圈，线圈的宽度为 $${qty(n(cm), "cm")}$。铜丝的直径是多少毫米？`,
      ),
      answer: d,
      unit: "mm",
      mistakes: [
        {
          value: n(cm).div(n(turns)),
          why: t("That is the diameter in centimetres; give it in millimetres.", "这是以厘米为单位的直径，要换算成毫米。"),
        },
      ],
      solution: withCheck(
        t(
          `$L = ${qty(n(cm), "cm")} = ${qty(n(cm).mul(n(10)), "mm")}$, so $d = \\dfrac{L}{n} = \\dfrac{${show(n(cm).mul(n(10)))}}{${turns}} = ${qty(d, "mm")}$.`,
          `$L = ${qty(n(cm), "cm")} = ${qty(n(cm).mul(n(10)), "mm")}$，所以 $d = \\dfrac{L}{n} = \\dfrac{${show(n(cm).mul(n(10)))}}{${turns}} = ${qty(d, "mm")}$。`,
        ),
        t(`$${show(d)} \\times ${turns} = ${show(n(cm).mul(n(10)))}$. ✓`, `$${show(d)} \\times ${turns} = ${show(n(cm).mul(n(10)))}$。✓`),
      ),
    });
  },
};

const measuringFacts: readonly Situation[] = [
  {
    q: t("What is the difference between an error and a mistake in measuring?", "测量中的误差和错误有什么区别？"),
    a: t("An error can only be made smaller; a mistake can be avoided", "误差只能减小，不能避免；错误可以避免"),
    wrong: [
      {
        text: t("Both can always be avoided", "两者都可以避免"),
        why: t("Every measurement has some error, however careful.", "无论多仔细，测量总有误差。"),
      },
      {
        text: t("They are the same thing", "两者是一回事"),
        why: t("A mistake comes from wrong use; an error is always present.", "错误源于不正确的操作，误差则总是存在。"),
      },
    ],
    reason: t(
      "**An error can only be made smaller; a mistake can be avoided**, by measuring correctly.",
      "**误差只能减小，不能避免；错误可以避免**，只要正确测量。",
    ),
  },
  {
    q: t("Which way reduces the error of a measurement?", "下列哪种方法可以减小测量误差？"),
    a: t("Measuring several times and taking the mean", "多次测量求平均值"),
    wrong: [
      {
        text: t("Measuring once very quickly", "很快地测量一次"),
        why: t("One quick reading cannot average out random error.", "一次快速测量不能抵消偶然误差。"),
      },
      {
        text: t("Leaving out the estimated digit", "不估读"),
        why: t("That loses precision rather than gaining it.", "那只会降低精确度。"),
      },
    ],
    reason: t(
      "**Measuring several times and taking the mean**; better instruments and methods help too.",
      "**多次测量求平均值**；选用精密的仪器、改进方法也能减小误差。",
    ),
  },
  {
    q: t(
      "A length is recorded as 25.36 cm. What is the smallest division of the ruler used?",
      "某长度记录为 25.36 cm，所用刻度尺的分度值是多少？",
    ),
    a: t("1 mm", "1 mm"),
    wrong: [
      { text: t("0.1 mm", "0.1 mm"), why: t("The last digit, 0.06 cm, is estimated.", "最后一位 0.06 cm 是估读的。") },
      {
        text: t("1 cm", "1 cm"),
        why: t("The reading goes one digit beyond the smallest division, which is 0.1 cm.", "读数比分度值多一位，分度值是 0.1 cm。"),
      },
    ],
    reason: t("The last digit is estimated, so the ruler reads to 0.1 cm: **1 mm**.", "最后一位是估读的，刻度尺准确到 0.1 cm：**1 mm**。"),
  },
  {
    q: t("What is the SI unit of length?", "长度的国际单位是什么？"),
    a: t("The metre, m", "米（m）"),
    wrong: [
      { text: t("The centimetre, cm", "厘米（cm）"), why: t("The centimetre is a smaller unit.", "厘米是较小的单位。") },
      { text: t("The kilometre, km", "千米（km）"), why: t("The kilometre is a larger unit.", "千米是较大的单位。") },
    ],
    reason: t(
      "**The metre, m**; $1\\ \\mathrm{km} = 1000\\ \\mathrm{m}$, $1\\ \\mathrm{m} = 100\\ \\mathrm{cm} = 1000\\ \\mathrm{mm}$, $1\\ \\mathrm{mm} = 1000\\ \\mathrm{\\mu m}$, $1\\ \\mathrm{\\mu m} = 1000\\ \\mathrm{nm}$.",
      "**米（m）**；$1\\ \\mathrm{km} = 1000\\ \\mathrm{m}$，$1\\ \\mathrm{m} = 100\\ \\mathrm{cm} = 1000\\ \\mathrm{mm}$，$1\\ \\mathrm{mm} = 1000\\ \\mathrm{\\mu m}$，$1\\ \\mathrm{\\mu m} = 1000\\ \\mathrm{nm}$。",
    ),
  },
  {
    q: t("What is the SI unit of time?", "时间的国际单位是什么？"),
    a: t("The second, s", "秒（s）"),
    wrong: [
      { text: t("The minute, min", "分（min）"), why: t("1 min = 60 s; the SI unit is the second.", "1 min = 60 s，国际单位是秒。") },
      { text: t("The hour, h", "小时（h）"), why: t("1 h = 3600 s; the SI unit is the second.", "1 h = 3600 s，国际单位是秒。") },
    ],
    reason: t(
      "**The second, s**; $1\\ \\mathrm{h} = 60\\ \\mathrm{min} = 3600\\ \\mathrm{s}$.",
      "**秒（s）**；$1\\ \\mathrm{h} = 60\\ \\mathrm{min} = 3600\\ \\mathrm{s}$。",
    ),
  },
  {
    q: t("About how tall is a middle school student?", "一名中学生的身高约为多少？"),
    a: t("1.6 m", "1.6 m"),
    wrong: [
      { text: t("16 m", "16 m"), why: t("That is as tall as a five-storey building.", "那相当于五层楼高。") },
      { text: t("16 cm", "16 cm"), why: t("That is the length of a pencil.", "那只有一支铅笔长。") },
    ],
    reason: t("A typical student is **1.6 m** tall, $160\\ \\mathrm{cm}$.", "中学生身高约 **1.6 m**，即 $160\\ \\mathrm{cm}$。"),
  },
  {
    q: t(
      "Four readings of a desk's length are 52.1 cm, 52.3 cm, 52.2 cm and 55.9 cm. What length should be recorded?",
      "测课桌长度四次，读数为 52.1 cm、52.3 cm、52.2 cm 和 55.9 cm。应记录的长度是多少？",
    ),
    a: t("52.2 cm", "52.2 cm"),
    wrong: [
      {
        text: t("53.1 cm", "53.1 cm"),
        why: t("55.9 cm is a wrong reading and must be left out before averaging.", "55.9 cm 是错误读数，求平均值前要去掉。"),
      },
      {
        text: t("55.9 cm", "55.9 cm"),
        why: t("That reading is far from the others: it is a mistake.", "这个读数与其他读数相差很大，是错误的。"),
      },
    ],
    reason: t(
      "Leave out the wrong 55.9 cm and average the rest: $\\frac{52.1 + 52.3 + 52.2}{3} = $ **52.2 cm**.",
      "去掉错误的 55.9 cm，求其余的平均值：$\\frac{52.1 + 52.3 + 52.2}{3} = $ **52.2 cm**。",
    ),
  },
  {
    q: t("How should the ruler be placed to measure the length of a book?", "测量书本的长度时，刻度尺应怎样放置？"),
    a: t("Along the edge, with a mark at one end and the scale touching the book", "沿着被测边放置，一端对齐某刻度线，刻度线紧贴书本"),
    wrong: [
      {
        text: t("At a slant across the cover", "斜放在封面上"),
        why: t("A slanting ruler measures a longer line.", "斜放会测得更长的线段。"),
      },
      {
        text: t("Only with its very end at the edge of the book", "只能用刻度尺的最边缘对齐书本边"),
        why: t("A worn end may not be zero; any clear mark can be the start.", "磨损的端点不一定是零，可以从任一清晰刻度线量起。"),
      },
    ],
    reason: t(
      "Lay it **along the edge, with a mark at one end and the scale touching the book**, and read with the eye straight above.",
      "**沿着被测边放置，一端对齐某刻度线，刻度线紧贴书本**，读数时视线正对刻度线。",
    ),
  },
  {
    q: t("About how long does a healthy middle school student's heart take for one beat?", "健康中学生的心脏跳动一次大约需要多长时间？"),
    a: t("About 0.8 s", "约 0.8 s"),
    wrong: [
      { text: t("About 8 s", "约 8 s"), why: t("That would be fewer than 8 beats a minute.", "那样一分钟跳不到 8 次。") },
      { text: t("About 0.08 s", "约 0.08 s"), why: t("That would be 750 beats a minute.", "那样一分钟要跳 750 次。") },
    ],
    reason: t(
      "About 75 beats a minute: $60 \\div 75 \\approx 0.8$, **about 0.8 s**.",
      "每分钟约 75 次：$60 \\div 75 \\approx 0.8$，**约 0.8 s**。",
    ),
  },
  {
    q: t("How many micrometres is 0.5 mm?", "0.5 mm 等于多少微米？"),
    a: t("500 μm", "500 μm"),
    wrong: [
      { text: t("50 μm", "50 μm"), why: t("1 mm is 1000 μm.", "1 mm = 1000 μm。") },
      { text: t("5000 μm", "5000 μm"), why: t("0.5 × 1000 = 500.", "0.5 × 1000 = 500。") },
    ],
    reason: t("$0.5 \\times 1000 = 500$: **500 μm**.", "$0.5 \\times 1000 = 500$：**500 μm**。"),
  },
];

const measuringWell: KnowledgePointDef = {
  id: "units-and-errors-of-measurement",
  title: t("Units, errors and estimates", "单位、误差和估测"),
  explanation: t(
    `Length is measured in **metres**, time in **seconds**:
$$1\\ \\mathrm{km} = 10^{3}\\ \\mathrm{m},\\ 1\\ \\mathrm{m} = 10\\ \\mathrm{dm} = 100\\ \\mathrm{cm} = 1000\\ \\mathrm{mm},\\ 1\\ \\mathrm{mm} = 10^{3}\\ \\mathrm{\\mu m} = 10^{6}\\ \\mathrm{nm};\\quad 1\\ \\mathrm{h} = 60\\ \\mathrm{min} = 3600\\ \\mathrm{s}.$$

A ruler is laid along what it measures, read with the eye straight above, to its smallest division and one **estimated** digit more. The difference between a measured value and the true value is the **error**: it can be made smaller, by measuring several times and taking the mean or by better instruments, but never removed. A **mistake**, from using an instrument wrongly, can be avoided, and a reading far from the rest is left out.

> **Watch out.** A recorded length tells the ruler used: in $25.36\\ \\mathrm{cm}$ the $6$ is estimated, so the ruler reads to millimetres.`,
    `长度的单位是**米**，时间的单位是**秒**：
$$1\\ \\mathrm{km} = 10^{3}\\ \\mathrm{m},\\ 1\\ \\mathrm{m} = 10\\ \\mathrm{dm} = 100\\ \\mathrm{cm} = 1000\\ \\mathrm{mm},\\ 1\\ \\mathrm{mm} = 10^{3}\\ \\mathrm{\\mu m} = 10^{6}\\ \\mathrm{nm};\\quad 1\\ \\mathrm{h} = 60\\ \\mathrm{min} = 3600\\ \\mathrm{s}。$$

刻度尺要沿着被测长度放置，读数时视线正对刻度线，读到分度值并**估读**到下一位。测量值与真实值之间的差异叫做**误差**：多次测量求平均值、选用精密仪器可以减小误差，但不能消除。**错误**由不正确的操作造成，是可以避免的，与其他读数相差很大的数据要去掉。

> **注意。** 记录的长度能说明所用的刻度尺：$25.36\\ \\mathrm{cm}$ 中的 $6$ 是估读的，刻度尺的分度值是 1 mm。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      measuringFacts,
      t("Measure in metres and seconds, estimate one digit, average repeated readings.", "以米和秒为单位，估读一位，多次测量求平均值。"),
    ),
};

/** measuringLengthAndTime teaches the units of length and time, the stopwatch, and measuring by accumulation. */
export const measuringLengthAndTime: TopicDef = {
  id: "measuring-length-and-time",
  title: t("Measuring Length and Time", "长度和时间的测量"),
  summary: t(
    "Use the units of length and time, read a stopwatch, measure tiny lengths by accumulation, and tell an error from a mistake.",
    "运用长度和时间的单位，读停表示数，用累积法测微小长度，区分误差和错误。",
  ),
  strand: "methods",
  prerequisites: ["si-units-and-prefixes"],
  encompasses: [],
  intro: t(
    `Physics starts with measuring. How long is a desk, how long does a runner take for $100\\ \\mathrm{m}$, how thick is a sheet of paper? Each answer is a number with a unit, read from an instrument.

A ruler measures length; a stopwatch measures time, and its two dials need care. Some things are too small to measure one at a time, but a hundred of them together can be measured and divided. And no measurement is perfect: every one has an error, which care can make smaller but never remove.

In this lesson we use the units of length and time, read a stopwatch, measure by accumulation, and handle errors.`,
    `物理学从测量开始。课桌有多长？运动员跑 $100\\ \\mathrm{m}$ 用多长时间？一张纸有多厚？每个答案都是从仪器上读出的、带单位的数。

刻度尺测长度，停表测时间，停表的两个表盘要仔细读。有些东西太小，一个一个不好测，但可以把一百个放在一起测，再除以个数。没有完美的测量：每次测量都有误差，细心可以减小它，却不能消除。

这节课运用长度和时间的单位，学习读停表、用累积法测量，并认识误差。`,
  ),
  knowledgePoints: [readingStopwatch, accumulation, measuringWell],
};

// Motion and reference objects

const restCats = {
  moving: {
    name: t("moving", "运动的"),
    not: t("A body moves relative to a reference if its position relative to it changes.", "物体相对于参照物的位置改变，它就是运动的。"),
  },
  still: {
    name: t("at rest", "静止的"),
    not: t(
      "A body is at rest relative to a reference if its position relative to it does not change.",
      "物体相对于参照物的位置不变，它就是静止的。",
    ),
  },
} as const;

const restCases: readonly Case<keyof typeof restCats>[] = [
  {
    q: t(
      "A passenger sits in a moving train. Taking the train as the reference, is the passenger moving or at rest?",
      "乘客坐在行驶的火车里。以火车为参照物，乘客是运动的还是静止的？",
    ),
    k: "still",
    reason: t("The passenger's position in the train does not change: **at rest**.", "乘客相对于火车的位置不变：**静止的**。"),
  },
  {
    q: t(
      "A passenger sits in a moving train. Taking the platform as the reference, is the passenger moving or at rest?",
      "乘客坐在行驶的火车里。以站台为参照物，乘客是运动的还是静止的？",
    ),
    k: "moving",
    reason: t("The passenger moves away from the platform: **moving**.", "乘客相对于站台的位置在改变：**运动的**。"),
  },
  {
    q: t(
      "A geostationary satellite circles with the Earth. Taking the ground as the reference, is it moving or at rest?",
      "地球同步卫星随地球一起转动。以地面为参照物，它是运动的还是静止的？",
    ),
    k: "still",
    reason: t("It stays above one place on the ground: **at rest**.", "它始终在地面某处的上空：**静止的**。"),
  },
  {
    q: t(
      "A geostationary satellite circles with the Earth. Taking the Sun as the reference, is it moving or at rest?",
      "地球同步卫星随地球一起转动。以太阳为参照物，它是运动的还是静止的？",
    ),
    k: "moving",
    reason: t("It travels round the Sun with the Earth: **moving**.", "它随地球绕太阳运动：**运动的**。"),
  },
  {
    q: t(
      "A girl stands on a moving escalator. Taking the escalator step as the reference, is she moving or at rest?",
      "小女孩站在运行的自动扶梯上。以扶梯台阶为参照物，她是运动的还是静止的？",
    ),
    k: "still",
    reason: t("She keeps her place on the step: **at rest**.", "她相对于台阶的位置不变：**静止的**。"),
  },
  {
    q: t(
      "A girl stands on a moving escalator. Taking the floor of the mall as the reference, is she moving or at rest?",
      "小女孩站在运行的自动扶梯上。以商场地面为参照物，她是运动的还是静止的？",
    ),
    k: "moving",
    reason: t("She rises from one floor to the next: **moving**.", "她从一层升到另一层：**运动的**。"),
  },
  {
    q: t(
      "During air refuelling, the tanker and the fighter fly side by side. Taking the fighter as the reference, is the tanker moving or at rest?",
      "空中加油时，加油机和受油机并排飞行。以受油机为参照物，加油机是运动的还是静止的？",
    ),
    k: "still",
    reason: t("They keep the same speed and direction: **at rest**.", "它们速度大小和方向相同：**静止的**。"),
  },
  {
    q: t(
      "A boat drifts down a river with the current. Taking the water as the reference, is the boat moving or at rest?",
      "小船随水漂流而下。以河水为参照物，小船是运动的还是静止的？",
    ),
    k: "still",
    reason: t("It moves with the water, keeping its place in it: **at rest**.", "它随水一起运动，相对于水的位置不变：**静止的**。"),
  },
  {
    q: t(
      "A boat drifts down a river with the current. Taking the bank as the reference, is the boat moving or at rest?",
      "小船随水漂流而下。以河岸为参照物，小船是运动的还是静止的？",
    ),
    k: "moving",
    reason: t("It passes along the bank: **moving**.", "它相对于河岸的位置在改变：**运动的**。"),
  },
  {
    q: t(
      "A driver holds the steering wheel of a moving car. Taking the trees by the road as the reference, is the driver moving or at rest?",
      "司机握着行驶汽车的方向盘。以路边的树为参照物，司机是运动的还是静止的？",
    ),
    k: "moving",
    reason: t("The driver passes the trees: **moving**.", "司机相对于树的位置在改变：**运动的**。"),
  },
  {
    q: t(
      "A book lies on the desk of a classroom. Taking the blackboard as the reference, is the book moving or at rest?",
      "书放在教室的课桌上。以黑板为参照物，书是运动的还是静止的？",
    ),
    k: "still",
    reason: t("Its position relative to the blackboard does not change: **at rest**.", "它相对于黑板的位置不变：**静止的**。"),
  },
  {
    q: t(
      "Two runners in a relay hand over the baton, running side by side at the same speed. Taking one runner as the reference, is the other moving or at rest?",
      "接力赛交接棒时，两名运动员以相同的速度并排跑。以其中一人为参照物，另一人是运动的还是静止的？",
    ),
    k: "still",
    reason: t("Their positions relative to each other do not change: **at rest**.", "他们之间的相对位置不变：**静止的**。"),
  },
];

const movingOrAtRest: KnowledgePointDef = {
  id: "moving-or-at-rest",
  title: t("Moving or at rest", "运动还是静止"),
  explanation: t(
    `A change in the position of a body is **mechanical motion**. Whether a body moves can only be said relative to another body chosen as the **reference object**: if its position relative to the reference changes, it is **moving**; if not, it is **at rest**.

The same body can be moving relative to one reference and at rest relative to another: a passenger is at rest relative to the train and moving relative to the platform. Motion and rest are **relative**.

> **Watch out.** First find the reference named in the question, then ask whether the distance and direction to it change.`,
    `物体位置的变化叫做**机械运动**。判断一个物体是否运动，要先选定一个物体作为标准，这个物体叫做**参照物**：物体相对于参照物的位置改变，它就是**运动的**；位置不变，就是**静止的**。

同一个物体，相对于不同的参照物，可能是运动的，也可能是静止的：乘客相对于火车是静止的，相对于站台是运动的。运动和静止是**相对的**。

> **注意。** 先找出题中的参照物，再看物体与它之间的距离和方向是否改变。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      restCats,
      restCases,
      t("Ask whether the position relative to the reference changes.", "看物体相对于参照物的位置是否改变。"),
    ),
};

const referenceBank: readonly Situation[] = [
  {
    q: t('"The Sun rises in the east and sets in the west." What is the reference object?', '"太阳东升西落"选取的参照物是什么？'),
    a: t("The Earth", "地球"),
    wrong: [
      { text: t("The Sun", "太阳"), why: t("A body cannot be its own reference.", "物体不能以自己为参照物。") },
      { text: t("The Moon", "月亮"), why: t("The Sun's rising is seen from the ground.", "太阳升起是从地面上看到的。") },
    ],
    reason: t("The Sun moves relative to the ground we stand on: **the Earth**.", "太阳相对于我们所站的地面运动：**地球**。"),
  },
  {
    q: t(
      'A poem says "The light boat has passed ten thousand mountains". Relative to what does the boat move?',
      '"轻舟已过万重山"，船是以什么为参照物在运动？',
    ),
    a: t("The mountains", "山"),
    wrong: [
      { text: t("The boat itself", "船本身"), why: t("A body is always at rest relative to itself.", "物体相对于自身总是静止的。") },
      { text: t("The boatman", "船夫"), why: t("The boat is at rest relative to the boatman on it.", "船相对于船上的船夫是静止的。") },
    ],
    reason: t("The boat passes the mountains: **the mountains**.", "船经过了一座座山：**山**。"),
  },
  {
    q: t('A poem says "the mountains seem to come towards me". What is the reference object?', '"看山恰似走来迎"，选取的参照物是什么？'),
    a: t("The boat the poet is in", "诗人乘坐的船"),
    wrong: [
      { text: t("The mountains", "山"), why: t("The mountains are what is said to move.", "山是被描述为运动的物体。") },
      { text: t("The river bank", "河岸"), why: t("Relative to the bank the mountains are at rest.", "山相对于河岸是静止的。") },
    ],
    reason: t("The mountains move only relative to **the boat the poet is in**.", "山只是相对于**诗人乘坐的船**在运动。"),
  },
  {
    q: t(
      "A passenger in a train says the trees by the track rush backwards. What is the reference object?",
      "火车上的乘客说路旁的树向后飞去。选取的参照物是什么？",
    ),
    a: t("The train", "火车"),
    wrong: [
      { text: t("The ground", "地面"), why: t("Relative to the ground the trees stand still.", "树相对于地面是静止的。") },
      { text: t("The trees", "树"), why: t("The trees are what is said to move.", "树是被描述为运动的物体。") },
    ],
    reason: t("The trees move backwards only relative to **the train**.", "树只是相对于**火车**向后运动。"),
  },
  {
    q: t('"The Moon glides through the clouds." What is the reference object?', '"月亮在云中穿行"，选取的参照物是什么？'),
    a: t("The clouds", "云"),
    wrong: [
      { text: t("The Moon", "月亮"), why: t("The Moon is what is said to move.", "月亮是被描述为运动的物体。") },
      { text: t("The stars", "星星"), why: t("The Moon is seen passing the clouds.", "看到的是月亮从云旁经过。") },
    ],
    reason: t("The Moon changes its place among **the clouds**.", "月亮相对于**云**的位置在改变。"),
  },
  {
    q: t(
      '"The person crosses the bridge; the bridge flows, the water does not." What reference makes the bridge flow?',
      '"人在桥上走，桥流水不流"，说"桥流"选取的参照物是什么？',
    ),
    a: t("The water", "水"),
    wrong: [
      { text: t("The bridge", "桥"), why: t("The bridge is what is said to move.", "桥是被描述为运动的物体。") },
      { text: t("The river bank", "河岸"), why: t("Relative to the bank the bridge is fixed.", "桥相对于河岸是静止的。") },
    ],
    reason: t("Relative to the flowing **water**, the bridge moves.", "相对于流动的**水**，桥在运动。"),
  },
  {
    q: t(
      "In a train at a station, you see the train beside yours move off and think your own train has started. What did you take as reference?",
      "停在车站的火车里，你看到旁边的火车开动，以为自己的火车开了。你选取的参照物是什么？",
    ),
    a: t("The other train", "旁边的火车"),
    wrong: [
      { text: t("The platform", "站台"), why: t("Relative to the platform your train is at rest.", "你的火车相对于站台是静止的。") },
      { text: t("Your own train", "自己的火车"), why: t("Relative to itself your train is always at rest.", "火车相对于自身总是静止的。") },
    ],
    reason: t("Your train moves only relative to **the other train**.", "你的火车只是相对于**旁边的火车**在运动。"),
  },
  {
    q: t(
      "The pilot of a fighter being refuelled says the tanker above him is still. What is his reference?",
      "受油机的飞行员说上方的加油机是静止的。他选取的参照物是什么？",
    ),
    a: t("His own plane", "他自己的飞机"),
    wrong: [
      { text: t("The ground", "地面"), why: t("Relative to the ground the tanker flies fast.", "加油机相对于地面飞得很快。") },
      { text: t("The clouds", "云"), why: t("The tanker passes the clouds.", "加油机相对于云在运动。") },
    ],
    reason: t(
      "The two fly together, so the tanker is still relative to **his own plane**.",
      "两机一起飞行，加油机相对于**他自己的飞机**是静止的。",
    ),
  },
  {
    q: t(
      'A newscaster says "the satellite stays fixed above the equator". What is the reference?',
      '新闻说"这颗卫星定点在赤道上空"，选取的参照物是什么？',
    ),
    a: t("The Earth's surface", "地面"),
    wrong: [
      { text: t("The Sun", "太阳"), why: t("Relative to the Sun the satellite moves.", "卫星相对于太阳在运动。") },
      { text: t("The satellite", "卫星本身"), why: t("A body cannot be its own reference.", "物体不能以自己为参照物。") },
    ],
    reason: t("It keeps its place above a point of **the Earth's surface**.", "它始终在**地面**某点的上空。"),
  },
  {
    q: t(
      "Watching a race on television, the runner seems still while the background races past. What is the reference?",
      "看电视转播的赛跑，运动员好像不动，背景飞快后退。选取的参照物是什么？",
    ),
    a: t("The camera following the runner", "跟随运动员的摄像机"),
    wrong: [
      { text: t("The track", "跑道"), why: t("Relative to the track the runner moves.", "运动员相对于跑道是运动的。") },
      { text: t("The spectators", "观众"), why: t("Relative to the spectators the runner moves.", "运动员相对于观众是运动的。") },
    ],
    reason: t(
      "The camera moves with the runner, so the runner is still relative to **the camera following the runner**.",
      "摄像机跟着运动员一起运动，运动员相对于**跟随运动员的摄像机**是静止的。",
    ),
  },
];

const whichReference: KnowledgePointDef = {
  id: "which-reference-object",
  title: t("Finding the reference object", "判断参照物"),
  explanation: t(
    `To find the reference object behind a description, find the body said to move and ask: relative to **which other body** does its position change? That other body is the reference. Any body may be chosen, except the moving body itself, and the ground is the usual choice when none is named.

> **Watch out.** The body said to move is never its own reference: relative to itself every body is at rest.`,
    `判断一句描述中的参照物：先找出被描述为运动的物体，再问它相对于**哪个物体**的位置在改变，那个物体就是参照物。除研究对象本身外，任何物体都可以选作参照物；没有说明时，通常选地面。

> **注意。** 被研究的物体不能作为自身的参照物：任何物体相对于自己都是静止的。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      referenceBank,
      t("The reference is the body relative to which the position changes.", "参照物是位置相对于它发生变化的那个物体。"),
    ),
};

const relativeBank: readonly Situation[] = [
  {
    q: t(
      "Two cars drive side by side at the same speed in the same direction. How does each move relative to the other?",
      "两辆汽车以相同的速度同向并排行驶。它们彼此相对怎样？",
    ),
    a: t("Each is at rest relative to the other", "彼此相对静止"),
    wrong: [
      {
        text: t("Each moves forward relative to the other", "彼此相对向前运动"),
        why: t("Their distance and direction apart do not change.", "它们之间的距离和方向都不变。"),
      },
      {
        text: t("Each moves backward relative to the other", "彼此相对向后运动"),
        why: t("Neither gains on the other.", "谁也没有超过谁。"),
      },
    ],
    reason: t("Same speed, same direction: **each is at rest relative to the other**.", "速度大小、方向相同：**彼此相对静止**。"),
  },
  {
    q: t("Is there any body that is at rest in an absolute sense?", "有没有绝对静止的物体？"),
    a: t("No; motion and rest depend on the reference", "没有，运动和静止都是相对于参照物而言的"),
    wrong: [
      { text: t("Yes, the ground", "有，地面"), why: t("The ground moves with the Earth round the Sun.", "地面随地球绕太阳运动。") },
      { text: t("Yes, the Sun", "有，太阳"), why: t("The Sun moves round the centre of the galaxy.", "太阳绕银河系中心运动。") },
    ],
    reason: t(
      "Everything moves relative to something: **no; motion and rest depend on the reference**.",
      "一切物体都在运动：**没有，运动和静止都是相对于参照物而言的**。",
    ),
  },
  {
    q: t(
      "A car overtakes a slower lorry. Taking the car as the reference, which way does the lorry move?",
      "汽车超越一辆较慢的卡车。以汽车为参照物，卡车向哪个方向运动？",
    ),
    a: t("Backwards", "向后"),
    wrong: [
      {
        text: t("Forwards", "向前"),
        why: t("The car gains on the lorry, so the lorry falls behind.", "汽车越来越靠前，卡车相对于它落后。"),
      },
      { text: t("It is at rest", "静止"), why: t("Their positions change, since their speeds differ.", "速度不同，相对位置在改变。") },
    ],
    reason: t("The car is faster, so relative to the car the lorry moves **backwards**.", "汽车更快，以汽车为参照物，卡车**向后**运动。"),
  },
  {
    q: t(
      "Why must a tanker and a fighter keep the same speed and direction during air refuelling?",
      "空中加油时，加油机和受油机为什么要保持相同的速度和方向？",
    ),
    a: t("So they are at rest relative to each other", "使它们彼此相对静止"),
    wrong: [
      {
        text: t("So both are at rest relative to the ground", "使它们都相对地面静止"),
        why: t("Both fly fast relative to the ground.", "它们相对地面都在高速飞行。"),
      },
      {
        text: t("To save fuel", "为了节省燃料"),
        why: t("The reason is to keep the hose steady between them.", "原因是使两机之间的输油管保持稳定。"),
      },
    ],
    reason: t("The hose links them, **so they are at rest relative to each other**.", "输油管连着两机，**使它们彼此相对静止**。"),
  },
  {
    q: t(
      "Why is the same body said to be moving by one observer and at rest by another?",
      "为什么同一个物体，有人说它运动，有人说它静止？",
    ),
    a: t("They chose different reference objects", "他们选取的参照物不同"),
    wrong: [
      {
        text: t("One of them must be wrong", "其中一人一定错了"),
        why: t("Both can be right, each with his own reference.", "两人都可以是对的，各自有各自的参照物。"),
      },
      {
        text: t("The body moves and stops in turn", "物体时动时停"),
        why: t("It is the same moment, seen two ways.", "这是同一时刻的两种看法。"),
      },
    ],
    reason: t("Motion is relative: **they chose different reference objects**.", "运动是相对的：**他们选取的参照物不同**。"),
  },
  {
    q: t(
      "A cyclist rides east at 5 m/s and a wind blows east at 5 m/s. What does the cyclist feel?",
      "骑车人以 5 m/s 的速度向东骑行，风以 5 m/s 的速度向东吹。骑车人感觉怎样？",
    ),
    a: t("No wind at all", "感觉不到风"),
    wrong: [
      { text: t("A strong wind in the face", "迎面的大风"), why: t("The air moves with the cyclist.", "空气与骑车人一起运动。") },
      { text: t("A wind from behind", "背后吹来的风"), why: t("They move equally fast.", "两者一样快。") },
    ],
    reason: t("The air is at rest relative to the cyclist: **no wind at all**.", "空气相对于骑车人是静止的：**感觉不到风**。"),
  },
  {
    q: t(
      "A cyclist rides east and feels no wind; a flag by the road blows. Which way does the flag point?",
      "骑车人向东骑行时感觉没有风，路边的旗子在飘。旗子向哪个方向飘？",
    ),
    a: t("East", "向东"),
    wrong: [
      { text: t("West", "向西"), why: t("The wind keeps pace with the cyclist, so it blows east.", "风与骑车人同步，所以风向东吹。") },
      { text: t("It hangs still", "不飘"), why: t("Relative to the ground the air moves.", "空气相对于地面在运动。") },
    ],
    reason: t("The air moves east with the cyclist, so the flag points **east**.", "空气与骑车人一起向东运动，所以旗子**向东**飘。"),
  },
  {
    q: t(
      "Soldiers march in step in a parade. Taking one soldier as the reference, how do the others move?",
      "阅兵式上士兵们步调一致地行进。以其中一名士兵为参照物，其他士兵怎样？",
    ),
    a: t("They are at rest", "静止"),
    wrong: [
      { text: t("They move forward", "向前运动"), why: t("The ranks keep their places.", "队列的位置保持不变。") },
      { text: t("They move backward", "向后运动"), why: t("No soldier falls behind.", "没有士兵落后。") },
    ],
    reason: t("The ranks keep their places: **they are at rest**.", "队列保持整齐：**静止**。"),
  },
  {
    q: t("What must be done before saying whether a body moves?", "判断一个物体是否运动之前，必须先做什么？"),
    a: t("Choose a reference object", "选定参照物"),
    wrong: [
      {
        text: t("Measure its speed", "测出它的速度"),
        why: t("Speed itself is measured relative to a reference.", "速度本身也是相对于参照物测量的。"),
      },
      { text: t("Weigh it", "称出它的质量"), why: t("Mass has nothing to do with whether it moves.", "质量与它是否运动无关。") },
    ],
    reason: t(
      "Motion is described relative to another body: **choose a reference object**.",
      "运动是相对于另一个物体描述的：**选定参照物**。",
    ),
  },
  {
    q: t(
      "On a calm day a man walks north. Which way does the wind seem to blow on his face?",
      "无风的日子里，一个人向北走。他感觉风从哪边吹来？",
    ),
    a: t("From the north", "从北边吹来"),
    wrong: [
      {
        text: t("From the south", "从南边吹来"),
        why: t("Relative to him the air moves south, meeting his face.", "相对于他，空气向南运动，迎面吹来。"),
      },
      { text: t("There is no wind at all", "完全没有风"), why: t("Relative to him the air moves.", "相对于他，空气在运动。") },
    ],
    reason: t(
      "Relative to him, the still air moves south, so it seems to blow **from the north**.",
      "相对于他，静止的空气向南运动，感觉风**从北边吹来**。",
    ),
  },
];

const relativeRest: KnowledgePointDef = {
  id: "relative-rest",
  title: t("Motion is relative", "运动和静止的相对性"),
  explanation: t(
    `Two bodies moving with the same speed in the same direction are **at rest relative to each other**: air refuelling, a parade in step, and a relay handover all use this. A faster body sees a slower one fall behind; still air seems a wind to anyone moving through it.

No body is at rest in an absolute sense: the ground turns with the Earth, the Earth goes round the Sun. Saying a body moves or rests means nothing until a reference is chosen.

> **Watch out.** "Relatively at rest" needs the same speed **and** the same direction.`,
    `两个物体以相同的速度向相同的方向运动，它们**彼此相对静止**：空中加油、阅兵式整齐行进、接力赛交接棒都利用了这一点。快的物体看慢的物体，慢的物体在后退；在静止的空气中运动的人会感觉有风。

没有绝对静止的物体：地面随地球转动，地球绕太阳运动。不选定参照物，说物体运动或静止都没有意义。

> **注意。** "相对静止"要求速度大小相同，**而且**方向相同。`,
  ),
  generate: (rng) =>
    fromBank(rng, relativeBank, t("Same speed, same direction: at rest relative to each other.", "速度大小和方向都相同：彼此相对静止。")),
};

/** motionAndReference teaches mechanical motion and reference objects. */
export const motionAndReference: TopicDef = {
  id: "motion-and-reference-objects",
  title: t("Motion and Reference Objects", "运动的描述"),
  summary: t(
    "Decide whether a body moves relative to a reference object, find the reference behind a description, and use the relativity of motion.",
    "判断物体相对于参照物是运动还是静止，找出描述中的参照物，运用运动和静止的相对性。",
  ),
  strand: "mechanics",
  prerequisites: [],
  encompasses: [],
  intro: t(
    `You sit still at your desk, yet the Earth carries you round the Sun at about $30\\ \\mathrm{km}$ every second. Are you moving or not? Both answers are right, because motion is always described **relative to** something else, the **reference object**.

Poets knew this long ago: from a boat the mountains seem to walk towards you, and from a bridge the bridge seems to flow while the water stands still.

In this lesson we choose reference objects, decide what moves and what rests, and see why two planes can join in mid-air.`,
    `你静静地坐在课桌前，地球却带着你以每秒约 $30\\ \\mathrm{km}$ 的速度绕太阳运动。你是运动的还是静止的？两种说法都对，因为描述运动总要**相对于**另一个物体，这个物体叫做**参照物**。

诗人早就知道这一点：坐在船上看山，山仿佛向你走来；站在桥上，仿佛桥在流而水不流。

这节课学习选择参照物，判断物体是运动还是静止，并了解两架飞机为什么能在空中对接。`,
  ),
  knowledgePoints: [movingOrAtRest, whichReference, relativeRest],
};

// Speed and uniform motion

const uniformCats = {
  uniform: {
    name: t("uniform motion in a straight line", "匀速直线运动"),
    not: t(
      "Uniform motion keeps the same speed along a straight line: equal distances in equal times.",
      "匀速直线运动沿直线运动，速度不变：相等时间内通过的路程相等。",
    ),
  },
  variable: {
    name: t("variable motion in a straight line", "变速直线运动"),
    not: t("A speed that changes along a straight line makes the motion variable.", "沿直线运动而速度改变，就是变速直线运动。"),
  },
  curved: { name: t("motion along a curve", "曲线运动"), not: t("A path that bends is not a straight line.", "路线弯曲就不是直线运动。") },
} as const;

const uniformCases: readonly Case<keyof typeof uniformCats>[] = [
  {
    q: t(
      "A train runs on a straight track and covers 2 km in every minute. What kind of motion is this?",
      "火车在平直轨道上行驶，每分钟都通过 2 km。这是什么运动？",
    ),
    k: "uniform",
    reason: t(
      "Straight track, the same distance in every minute: **uniform motion in a straight line**.",
      "轨道平直，每分钟路程相同：**匀速直线运动**。",
    ),
  },
  {
    q: t("An apple falls from a tree, going faster and faster. What kind of motion is this?", "苹果从树上落下，越落越快。这是什么运动？"),
    k: "variable",
    reason: t("Straight down, but its speed grows: **variable motion in a straight line**.", "竖直下落，但速度变大：**变速直线运动**。"),
  },
  {
    q: t(
      "A car brakes on a straight road and stops at a red light. What kind of motion is this?",
      "汽车在平直公路上刹车，停在红灯前。这是什么运动？",
    ),
    k: "variable",
    reason: t("Its speed falls to zero: **variable motion in a straight line**.", "速度减小到零：**变速直线运动**。"),
  },
  {
    q: t("The tip of a clock's minute hand turns round the dial. What kind of motion is this?", "钟表分针的针尖绕表盘转动。这是什么运动？"),
    k: "curved",
    reason: t("The tip goes round a circle: **motion along a curve**.", "针尖沿圆周运动：**曲线运动**。"),
  },
  {
    q: t(
      "An escalator carries people up at a steady speed along its straight slope. What kind of motion is this?",
      "自动扶梯沿直的斜面以不变的速度把人送上楼。这是什么运动？",
    ),
    k: "uniform",
    reason: t("Straight path, steady speed: **uniform motion in a straight line**.", "直线路径，速度不变：**匀速直线运动**。"),
  },
  {
    q: t("A thrown basketball flies in an arc into the hoop. What kind of motion is this?", "投出的篮球沿弧线飞入篮筐。这是什么运动？"),
    k: "curved",
    reason: t("Its path is an arc: **motion along a curve**.", "它的路线是弧线：**曲线运动**。"),
  },
  {
    q: t(
      "A sprinter starts a 100 m race from the blocks on the straight. What kind of motion is this, over the first seconds?",
      "短跑运动员在直道上从起跑器起跑。最初几秒是什么运动？",
    ),
    k: "variable",
    reason: t("The sprinter speeds up from rest: **variable motion in a straight line**.", "运动员从静止开始加速：**变速直线运动**。"),
  },
  {
    q: t(
      "A bubble rises in a long glass tube of water, moving 5 cm in every second. What kind of motion is this?",
      "气泡在装水的长玻璃管中上升，每秒都上升 5 cm。这是什么运动？",
    ),
    k: "uniform",
    reason: t(
      "Straight up, the same distance each second: **uniform motion in a straight line**.",
      "竖直向上，每秒路程相同：**匀速直线运动**。",
    ),
  },
  {
    q: t(
      "A car drives round a roundabout at a steady 20 km/h. What kind of motion is this?",
      "汽车以 20 km/h 的速度在环岛绕行。这是什么运动？",
    ),
    k: "curved",
    reason: t("Steady speed, but the path bends: **motion along a curve**.", "速度不变，但路线弯曲：**曲线运动**。"),
  },
  {
    q: t(
      "A bus on a straight street stops at each bus stop and starts again. What kind of motion is this?",
      "公交车在笔直的街道上行驶，每站停车后再启动。这是什么运动？",
    ),
    k: "variable",
    reason: t("Its speed keeps changing: **variable motion in a straight line**.", "速度不断变化：**变速直线运动**。"),
  },
];

const uniformOrVariable: KnowledgePointDef = {
  id: "uniform-or-variable",
  title: t("Uniform or variable motion", "匀速还是变速"),
  explanation: t(
    `A body moving along a straight line at a speed that does not change is in **uniform motion in a straight line**: it covers equal distances in equal times, however short. If its speed changes, it is in **variable motion in a straight line**, and $v = \\frac{s}{t}$ gives only its average speed. A path that bends is **motion along a curve**, even at a steady speed.

> **Watch out.** Two things must hold for uniform motion in a straight line: the path is straight **and** the speed is steady.`,
    `物体沿着直线且速度不变的运动，叫做**匀速直线运动**：在任意相等的时间内通过的路程都相等。速度改变的直线运动叫做**变速直线运动**，用 $v = \\frac{s}{t}$ 求出的只是平均速度。路线弯曲的运动是**曲线运动**，即使速度大小不变。

> **注意。** 匀速直线运动要同时满足两点：路线是直的，**而且**速度不变。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      uniformCats,
      uniformCases,
      t("Ask whether the path is straight, then whether the speed is steady.", "先看路线是否是直线，再看速度是否不变。"),
    ),
};

const bridges = [
  { train: 200, bridge: 1000, time: 60 },
  { train: 150, bridge: 850, time: 40 },
  { train: 300, bridge: 1500, time: 72 },
  { train: 120, bridge: 480, time: 40 },
  { train: 250, bridge: 1750, time: 80 },
  { train: 180, bridge: 1020, time: 40 },
  { train: 400, bridge: 2000, time: 80 },
  { train: 160, bridge: 640, time: 50 },
  { train: 240, bridge: 960, time: 40 },
  { train: 100, bridge: 500, time: 30 },
  { train: 350, bridge: 1450, time: 90 },
  { train: 220, bridge: 1380, time: 64 },
] as const;

const crossingBridge: KnowledgePointDef = {
  id: "train-crossing-a-bridge",
  title: t("A train crossing a bridge", "火车过桥"),
  explanation: t(
    `A train **crosses** a bridge from the moment its front reaches the bridge to the moment its back leaves it. In that time the front travels the length of the bridge **plus** the length of the train:
$$s = L_{\\text{bridge}} + L_{\\text{train}}, \\qquad v = \\frac{s}{t}.$$
A $200\\ \\mathrm{m}$ train that crosses a $1000\\ \\mathrm{m}$ bridge in $60\\ \\mathrm{s}$ goes $1200\\ \\mathrm{m}$ in that time: $v = 20\\ \\mathrm{m/s}$.

> **Watch out.** The bridge alone is too short: the train is not across until its last carriage is off.`,
    `火车**通过**大桥，是从车头上桥到车尾离桥。在这段时间里，车头通过的路程是桥长**加上**车长：
$$s = L_{\\text{桥}} + L_{\\text{车}}, \\qquad v = \\frac{s}{t}。$$
长 $200\\ \\mathrm{m}$ 的火车用 $60\\ \\mathrm{s}$ 通过 $1000\\ \\mathrm{m}$ 长的大桥，这段时间通过的路程是 $1200\\ \\mathrm{m}$：$v = 20\\ \\mathrm{m/s}$。

> **注意。** 只算桥长是不够的：最后一节车厢离开大桥，火车才算通过。`,
  ),
  generate(rng) {
    const c = rng.cycle(bridges);
    const s = c.train + c.bridge;
    const v = n(s).div(n(c.time));
    return quantityProblem({
      prompt: t(
        `A train ${c.train} m long crosses a bridge ${c.bridge} m long at a steady speed. From its front reaching the bridge to its back leaving it takes ${c.time} s. What is its speed in m/s?`,
        `一列长 ${c.train} m 的火车匀速通过一座长 ${c.bridge} m 的大桥，从车头上桥到车尾离桥用时 ${c.time} s。火车的速度是多少 m/s？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: n(c.bridge).div(n(c.time)),
          why: t("The train also travels its own length before its back leaves the bridge.", "车尾离桥前，火车还要多走一个车长。"),
        },
        {
          value: n(c.bridge - c.train).div(n(c.time)),
          why: t("Add the train's length to the bridge's; do not subtract it.", "要把车长加到桥长上，而不是减去。"),
        },
      ],
      solution: withCheck(
        t(
          `The front travels $${c.bridge} + ${c.train} = ${s}\\ \\mathrm{m}$, so $v = \\dfrac{${s}\\ \\mathrm{m}}{${c.time}\\ \\mathrm{s}} = ${qty(v, "m/s")}$.`,
          `车头通过的路程为 $${c.bridge} + ${c.train} = ${s}\\ \\mathrm{m}$，所以 $v = \\dfrac{${s}\\ \\mathrm{m}}{${c.time}\\ \\mathrm{s}} = ${qty(v, "m/s")}$。`,
        ),
        t(
          `$${show(v)} \\times ${c.time} = ${s}$, the bridge and the train together. ✓`,
          `$${show(v)} \\times ${c.time} = ${s}$，正是桥长加车长。✓`,
        ),
      ),
    });
  },
};

const howFastBank: readonly Situation[] = [
  {
    q: t("In a 100 m race, how do the judges at the finish compare the runners' speeds?", "百米赛跑中，终点裁判怎样比较运动员的快慢？"),
    a: t("Same distance: the shorter time is faster", "路程相同，比时间，用时短的快"),
    wrong: [
      {
        text: t("Same time: the longer distance is faster", "时间相同，比路程，路程长的快"),
        why: t("The judges time each runner over the same 100 m.", "裁判记录每人跑完相同 100 m 的时间。"),
      },
      {
        text: t("Same distance: the longer time is faster", "路程相同，用时长的快"),
        why: t("A longer time over the same distance means slower.", "相同路程用时长说明慢。"),
      },
    ],
    reason: t("**Same distance: the shorter time is faster.**", "**路程相同，比时间，用时短的快。**"),
  },
  {
    q: t("Spectators watch the runners in the middle of a race. How do they tell who is faster?", "观众在比赛进行中怎样判断谁跑得快？"),
    a: t("Same time: whoever is ahead has gone further", "时间相同，比路程，跑在前面的快"),
    wrong: [
      {
        text: t("Same distance: they compare times", "路程相同，比时间"),
        why: t("Mid-race, the runners have not finished the same distance.", "比赛中途，运动员还没跑完相同的路程。"),
      },
      {
        text: t("They cannot tell until the finish", "到终点才能判断"),
        why: t("At one moment, the one ahead has run further in the same time.", "同一时刻，跑在前面的人在相同时间内跑得更远。"),
      },
    ],
    reason: t("All have run for the same time: **whoever is ahead has gone further**.", "大家跑的时间相同：**跑在前面的路程长，跑得快**。"),
  },
  {
    q: t("What does a speed of 5 m/s mean?", "速度 5 m/s 表示什么？"),
    a: t("The body travels 5 m in each second", "物体每秒通过的路程是 5 m"),
    wrong: [
      {
        text: t("The body travels 5 m in all", "物体共通过 5 m"),
        why: t("Speed is distance per unit of time, not a total distance.", "速度是单位时间内的路程，不是总路程。"),
      },
      { text: t("The body takes 5 s for each metre", "物体每米用时 5 s"), why: t("That would be 0.2 m/s.", "那是 0.2 m/s。") },
    ],
    reason: t(
      "$\\mathrm{m/s}$ is metres per second: **the body travels 5 m in each second**.",
      "$\\mathrm{m/s}$ 是米每秒：**物体每秒通过的路程是 5 m**。",
    ),
  },
  {
    q: t(
      "A body moves in uniform motion in a straight line. How does its speed depend on distance and time?",
      "物体做匀速直线运动。它的速度与路程、时间有什么关系？",
    ),
    a: t("It does not depend on them; the distance grows in proportion to the time", "速度与路程、时间无关；路程与时间成正比"),
    wrong: [
      {
        text: t("It grows with the distance", "路程越长，速度越大"),
        why: t("In uniform motion the speed stays the same however far it goes.", "匀速运动中，无论走多远，速度都不变。"),
      },
      {
        text: t("It falls as the time grows", "时间越长，速度越小"),
        why: t("A longer time brings a longer distance, in the same ratio.", "时间越长，路程也按相同比例变长。"),
      },
    ],
    reason: t(
      "$v$ is fixed, so $s = vt$: **it does not depend on them; the distance grows in proportion to the time**.",
      "$v$ 不变，$s = vt$：**速度与路程、时间无关；路程与时间成正比**。",
    ),
  },
  {
    q: t("Which is faster: a cyclist at 18 km/h or a runner at 6 m/s?", "18 km/h 的骑车人和 6 m/s 的跑步者，谁快？"),
    a: t("The runner", "跑步者"),
    wrong: [
      { text: t("The cyclist", "骑车人"), why: t("18 km/h is only 5 m/s.", "18 km/h 只有 5 m/s。") },
      { text: t("They are equally fast", "一样快"), why: t("18 km/h = 5 m/s, less than 6 m/s.", "18 km/h = 5 m/s，小于 6 m/s。") },
    ],
    reason: t(
      "$18\\ \\mathrm{km/h} = 18 \\div 3.6 = 5\\ \\mathrm{m/s} < 6\\ \\mathrm{m/s}$: **the runner**.",
      "$18\\ \\mathrm{km/h} = 18 \\div 3.6 = 5\\ \\mathrm{m/s} < 6\\ \\mathrm{m/s}$：**跑步者**。",
    ),
  },
  {
    q: t("About how fast does a middle school student walk?", "中学生步行的速度大约是多少？"),
    a: t("About 1.1 m/s", "约 1.1 m/s"),
    wrong: [
      { text: t("About 11 m/s", "约 11 m/s"), why: t("That is faster than a world-class sprinter.", "那比世界级短跑运动员还快。") },
      { text: t("About 1.1 km/h", "约 1.1 km/h"), why: t("That is a slow crawl, about 0.3 m/s.", "那只有约 0.3 m/s，太慢了。") },
    ],
    reason: t(
      "Walking covers about one metre a second: **about 1.1 m/s**, $4\\ \\mathrm{km/h}$.",
      "步行每秒约走一米：**约 1.1 m/s**，即约 $4\\ \\mathrm{km/h}$。",
    ),
  },
  {
    q: t(
      "The speeds of two uniform motions are in the ratio 2 : 1, and their times in the ratio 1 : 2. What is the ratio of their distances?",
      "两个物体做匀速直线运动，速度之比 2∶1，时间之比 1∶2。它们的路程之比是多少？",
    ),
    a: t("1 : 1", "1∶1"),
    wrong: [
      {
        text: t("4 : 1", "4∶1"),
        why: t("Multiply the ratios: $s = vt$, so $2 \\times 1 : 1 \\times 2$.", "两个比相乘：$s = vt$，$2 \\times 1 : 1 \\times 2$。"),
      },
      { text: t("1 : 4", "1∶4"), why: t("Multiply, not divide: $s = vt$.", "要相乘，不是相除：$s = vt$。") },
    ],
    reason: t("$s = vt$: $2 \\times 1 : 1 \\times 2 = 2 : 2 =$ **1 : 1**.", "$s = vt$：$2 \\times 1 : 1 \\times 2 = 2 : 2 =$ **1∶1**。"),
  },
  {
    q: t("A swallow flies at 48 km/h and a car drives at 15 m/s. Which is faster?", "燕子飞行速度为 48 km/h，汽车速度为 15 m/s。哪个快？"),
    a: t("The car", "汽车"),
    wrong: [
      { text: t("The swallow", "燕子"), why: t("48 km/h is about 13.3 m/s.", "48 km/h 约为 13.3 m/s。") },
      { text: t("They are equally fast", "一样快"), why: t("15 m/s = 54 km/h, more than 48 km/h.", "15 m/s = 54 km/h，大于 48 km/h。") },
    ],
    reason: t(
      "$15\\ \\mathrm{m/s} = 15 \\times 3.6 = 54\\ \\mathrm{km/h} > 48\\ \\mathrm{km/h}$: **the car**.",
      "$15\\ \\mathrm{m/s} = 15 \\times 3.6 = 54\\ \\mathrm{km/h} > 48\\ \\mathrm{km/h}$：**汽车**。",
    ),
  },
  {
    q: t(
      "Light reaches us from the Sun in about 500 s, at 3 × 10⁸ m/s. About how far away is the Sun?",
      "太阳光到达地球约需 500 s，光速为 3 × 10⁸ m/s。太阳离我们大约多远？",
    ),
    a: t("1.5 × 10¹¹ m", "1.5 × 10¹¹ m"),
    wrong: [
      {
        text: t("6 × 10⁵ m", "6 × 10⁵ m"),
        why: t("Distance is speed times time, not speed over time.", "路程是速度乘时间，不是除以时间。"),
      },
      { text: t("1.5 × 10⁸ m", "1.5 × 10⁸ m"), why: t("3 × 10⁸ × 500 = 1.5 × 10¹¹.", "3 × 10⁸ × 500 = 1.5 × 10¹¹。") },
    ],
    reason: t(
      "$s = vt = 3 \\times 10^{8} \\times 500 =$ **1.5 × 10¹¹ m**.",
      "$s = vt = 3 \\times 10^{8} \\times 500 =$ **1.5 × 10¹¹ m**。",
    ),
  },
  {
    q: t(
      "A body in uniform motion goes 30 m in 6 s. How fast is it moving at the 3rd second?",
      "做匀速直线运动的物体 6 s 内通过 30 m。它在第 3 s 时的速度是多少？",
    ),
    a: t("5 m/s", "5 m/s"),
    wrong: [
      { text: t("2.5 m/s", "2.5 m/s"), why: t("Uniform motion has the same speed throughout.", "匀速直线运动全程速度相同。") },
      { text: t("10 m/s", "10 m/s"), why: t("30 m over 6 s is 5 m/s, at every moment.", "30 m 除以 6 s 是 5 m/s，任何时刻都一样。") },
    ],
    reason: t("$v = 30 \\div 6 = $ **5 m/s**, the same at every moment.", "$v = 30 \\div 6 = $ **5 m/s**，任何时刻都一样。"),
  },
];

const comparingHowFast: KnowledgePointDef = {
  id: "comparing-how-fast",
  title: t("Comparing how fast", "比较运动的快慢"),
  explanation: t(
    `Two ways compare how fast bodies move: over the **same distance**, the one taking less time is faster; in the **same time**, the one going further is faster. **Speed** combines them, the distance per unit of time:
$$v = \\frac{s}{t}, \\qquad 1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}.$$
In uniform motion the speed does not depend on the distance or the time: the distance grows in proportion to the time.

> **Watch out.** Put speeds in the same unit before comparing them: $18\\ \\mathrm{km/h}$ is only $5\\ \\mathrm{m/s}$.`,
    `比较物体运动快慢有两种方法：**路程相同**，比时间，用时少的快；**时间相同**，比路程，路程长的快。**速度**把两者结合起来，表示单位时间内通过的路程：
$$v = \\frac{s}{t}, \\qquad 1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}。$$
匀速直线运动中，速度与路程、时间无关：路程与时间成正比。

> **注意。** 比较速度前先统一单位：$18\\ \\mathrm{km/h}$ 只有 $5\\ \\mathrm{m/s}$。`,
  ),
  generate: (rng) =>
    fromBank(rng, howFastBank, t("Speed is distance over time, in one unit for both.", "速度是路程与时间之比，比较时单位要统一。")),
};

/** speedAndUniformMotion teaches comparing speeds, uniform and variable motion, and a train crossing a bridge. */
export const speedAndUniformMotion: TopicDef = {
  id: "speed-and-uniform-motion",
  title: t("Speed and Uniform Motion", "速度与匀速直线运动"),
  summary: t(
    "Compare how fast bodies move, tell uniform from variable motion, and find the speed of a train crossing a bridge.",
    "比较物体运动的快慢，区分匀速直线运动和变速直线运动，求火车过桥的速度。",
  ),
  strand: "mechanics",
  prerequisites: ["average-speed", "motion-and-reference-objects"],
  encompasses: [{ topic: "average-speed", weight: 0.3 }],
  intro: t(
    `A judge at the finish line and a spectator in the stands both know who is fastest, but they compare in different ways: the judge by time over the same distance, the spectator by distance in the same time. Speed, $v = \\frac{s}{t}$, joins the two.

The simplest motion keeps one speed along a straight line: **uniform motion in a straight line**. Most real motions are not like that; for them $\\frac{s}{t}$ gives an average.

In this lesson we compare speeds, sort motions, and work out how fast a train crosses a bridge.`,
    `终点的裁判和看台上的观众都知道谁跑得最快，但比较的方法不同：裁判比相同路程所用的时间，观众比相同时间内通过的路程。速度 $v = \\frac{s}{t}$ 把两者结合起来。

最简单的运动沿直线、速度不变：**匀速直线运动**。大多数实际运动并非如此，对它们来说 $\\frac{s}{t}$ 只是平均速度。

这节课比较运动的快慢，区分运动的种类，并计算火车过桥的速度。`,
  ),
  knowledgePoints: [comparingHowFast, uniformOrVariable, crossingBridge],
};

// Graphs of uniform motion

const yScale = (top: number) => {
  const yMax = Math.ceil(top / 5) * 5;
  const yStep = yMax > 60 ? 10 : 5;
  return { yMax, yStep, yLabelEvery: yMax / yStep > 8 ? 2 : 1 };
};

const stSpeeds = [
  [2, 5],
  [3, 5],
  [4, 5],
  [5, 4],
  [1.5, 10],
  [2.5, 4],
  [6, 5],
  [3.5, 10],
  [8, 5],
  [1, 5],
] as const;

const speedFromSt: KnowledgePointDef = {
  id: "speed-from-an-s-t-graph",
  title: t("Speed from a distance–time graph", "从 s–t 图像求速度"),
  explanation: t(
    `The **distance–time graph** ($s$–$t$ graph) of uniform motion in a straight line is a straight line through the origin: the distance grows in proportion to the time. Read any point of the line, divide its distance by its time, and you have the speed:
$$v = \\frac{s}{t}.$$
A line through $(4\\ \\mathrm{s}, 20\\ \\mathrm{m})$ gives $v = 5\\ \\mathrm{m/s}$. The steeper the line, the faster the body.

> **Watch out.** Divide distance by time, $\\frac{s}{t}$, not time by distance; and read a point where the line crosses grid lines exactly.`,
    `匀速直线运动的**路程–时间图像**（$s$–$t$ 图像）是一条过原点的直线：路程与时间成正比。在直线上读一点，用它的路程除以时间，就得到速度：
$$v = \\frac{s}{t}。$$
过点 $(4\\ \\mathrm{s}, 20\\ \\mathrm{m})$ 的直线表示 $v = 5\\ \\mathrm{m/s}$。直线越陡，物体运动越快。

> **注意。** 是路程除以时间 $\\frac{s}{t}$，不是时间除以路程；要选直线恰好经过网格交点的点来读。`,
  ),
  generate(rng) {
    const [v, t0] = rng.cycle(stSpeeds);
    const s0 = v * t0;
    const y = yScale(v * 10);
    return {
      ...quantityProblem({
        prompt: t(
          "The graph shows the distance a toy car has travelled against time. Find its speed in m/s.",
          "图像表示玩具车通过的路程随时间的变化。求它的速度（m/s）。",
        ),
        answer: n(v),
        unit: "m/s",
        mistakes: [
          {
            value: n(t0).div(n(s0)),
            why: t("Divide the distance by the time, not the time by the distance.", "要用路程除以时间，而不是时间除以路程。"),
          },
          {
            value: n(s0),
            why: t("That is the distance at one moment; divide it by the time taken.", "这是某一时刻的路程，还要除以所用的时间。"),
          },
        ],
        solution: withCheck(
          t(
            `The line passes through $(${t0}\\ \\mathrm{s}, ${show(s0)}\\ \\mathrm{m})$, so $v = \\dfrac{${show(s0)}\\ \\mathrm{m}}{${t0}\\ \\mathrm{s}} = ${qty(v, "m/s")}$.`,
            `直线经过点 $(${t0}\\ \\mathrm{s}, ${show(s0)}\\ \\mathrm{m})$，所以 $v = \\dfrac{${show(s0)}\\ \\mathrm{m}}{${t0}\\ \\mathrm{s}} = ${qty(v, "m/s")}$。`,
          ),
          t(
            `At $10\\ \\mathrm{s}$ the line reaches $${show(v * 10)}\\ \\mathrm{m}$, and $${show(v * 10)} \\div 10 = ${show(v)}$. ✓`,
            `在 $10\\ \\mathrm{s}$ 时直线到达 $${show(v * 10)}\\ \\mathrm{m}$，$${show(v * 10)} \\div 10 = ${show(v)}$。✓`,
          ),
        ),
      }),
      figure: fig(
        graph({ xMax: 10, xStep: 1, xLabelEvery: 2, yMin: 0, ...y, xName: "t/s", yName: "s/m" }, [
          {
            kind: "line",
            points: [
              [0, 0],
              [10, v * 10],
            ],
            accent: true,
          },
          { kind: "guide", at: [t0, s0] },
          { kind: "point", at: [t0, s0] },
        ]),
        `A distance–time graph: a straight line from the origin through ${t0} s, ${show(s0)} m.`,
        `路程–时间图像：一条从原点出发、经过 (${t0} s, ${show(s0)} m) 的直线。`,
      ),
    };
  },
};

const stPairs = [
  [3, 1.5, 0],
  [1, 2, 0],
  [4, 2, 0],
  [2, 5, 0],
  [2, 2, 10],
  [1.5, 3, 0],
  [2, 1, 10],
  [3, 3, 10],
  [1, 4, 0],
  [2.5, 1, 15],
] as const;

const stBodies = [
  { en: "two cyclists A and B", zh: "两个骑车人 A、B" },
  { en: "two toy cars A and B", zh: "两辆玩具车 A、B" },
  { en: "two runners A and B", zh: "两名跑步者 A、B" },
  { en: "two trolleys A and B", zh: "两辆小车 A、B" },
  { en: "two boats A and B", zh: "两条船 A、B" },
  { en: "two walkers A and B", zh: "两名步行者 A、B" },
  { en: "two buses A and B", zh: "两辆公共汽车 A、B" },
  { en: "two robots A and B", zh: "两个机器人 A、B" },
  { en: "two skaters A and B", zh: "两名滑冰者 A、B" },
  { en: "two drones A and B", zh: "两架无人机 A、B" },
] as const;

const fasterOnSt: KnowledgePointDef = {
  id: "faster-on-an-s-t-graph",
  title: t("Comparing two bodies on a distance–time graph", "从 s–t 图像比较快慢"),
  explanation: t(
    `When two bodies are drawn on one $s$–$t$ graph, the **steeper** line belongs to the faster body: in the same time, it gains more distance. Parallel lines mean equal speeds, even if one body started ahead. A horizontal line means a body at rest.

To be sure, read each line's distance gained over the same time and compare: A gains $30\\ \\mathrm{m}$ in $10\\ \\mathrm{s}$, B gains $15\\ \\mathrm{m}$: A is faster.

> **Watch out.** A higher line is not a faster one: a body that started ahead can be higher and slower. Compare slopes, not heights.`,
    `把两个物体画在同一个 $s$–$t$ 图像中，**较陡**的直线对应运动较快的物体：相同时间内它通过的路程更长。两直线平行表示速度相等，即使其中一个物体起点在前。水平直线表示物体静止。

稳妥的做法是读出相同时间内各自增加的路程再比较：$10\\ \\mathrm{s}$ 内 A 增加 $30\\ \\mathrm{m}$，B 增加 $15\\ \\mathrm{m}$，A 快。

> **注意。** 位置高的直线不一定快：起点在前的物体可以位置高而速度小。要比较倾斜程度，不是比较高低。`,
  ),
  generate(rng) {
    const [a, b, b0] = rng.cycle(stPairs);
    const who = rng.cycle(stBodies);
    const y = yScale(Math.max(a * 10, b * 10 + b0));
    const key = a > b ? "a" : a < b ? "b" : "same";
    const names = {
      a: t("A is faster", "A 快"),
      b: t("B is faster", "B 快"),
      same: t("They are equally fast", "一样快"),
    };
    const why = {
      a: t("Compare the distance each gains in the same time: A gains more.", "比较相同时间内各自增加的路程：A 增加得多。"),
      b: t("Compare the distance each gains in the same time: B gains more.", "比较相同时间内各自增加的路程：B 增加得多。"),
      same: t("The lines are parallel: each gains the same distance in the same time.", "两直线平行：相同时间内增加的路程相同。"),
    };
    const keys = ["a", "b", "same"] as const;
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `The graph shows the distance–time graphs of ${who.en} moving in straight lines. Which moves faster?`,
          `图中是沿直线运动的${who.zh} 的路程–时间图像。哪个运动得快？`,
        ),
        correct: names[key],
        wrong: keys.filter((k) => k !== key).map((k) => ({ text: names[k], why: why[key] })),
        order: keys.map((k) => names[k]),
        solution: withCheck(
          t(
            `In $10\\ \\mathrm{s}$, A gains $${show(a * 10)}\\ \\mathrm{m}$ and B gains $${show(b * 10)}\\ \\mathrm{m}$: $v_A = ${qty(a, "m/s")}$, $v_B = ${qty(b, "m/s")}$, so **${names[key].en}**.`,
            `$10\\ \\mathrm{s}$ 内 A 增加 $${show(a * 10)}\\ \\mathrm{m}$，B 增加 $${show(b * 10)}\\ \\mathrm{m}$：$v_A = ${qty(a, "m/s")}$，$v_B = ${qty(b, "m/s")}$，所以**${names[key]["zh-CN"]}**。`,
          ),
          t(
            "The steeper line belongs to the faster body; parallel lines to equal speeds. ✓",
            "较陡的直线对应较快的物体，平行直线对应相等的速度。✓",
          ),
        ),
      }),
      figure: fig(
        graph({ xMax: 10, xStep: 1, xLabelEvery: 2, yMin: 0, ...y, xName: "t/s", yName: "s/m" }, [
          {
            kind: "line",
            points: [
              [0, 0],
              [10, a * 10],
            ],
            accent: true,
          },
          {
            kind: "line",
            points: [
              [0, b0],
              [10, b0 + b * 10],
            ],
            tone: "result",
          },
          { kind: "label", at: [10, a * 10], text: "A", dir: a * 10 >= b0 + b * 10 ? "ne" : "se" },
          { kind: "label", at: [10, b0 + b * 10], text: "B", dir: a * 10 >= b0 + b * 10 ? "se" : "ne" },
        ]),
        `Two straight distance–time lines: A from the origin to ${show(a * 10)} m at 10 s, B from ${b0} m to ${show(b0 + b * 10)} m at 10 s.`,
        `两条路程–时间直线：A 从原点到 10 s 时的 ${show(a * 10)} m，B 从 ${b0} m 到 10 s 时的 ${show(b0 + b * 10)} m。`,
      ),
    };
  },
};

const vtCases = [
  [2, 6],
  [3, 4],
  [4, 5],
  [5, 3],
  [6, 7],
  [8, 4],
  [10, 6],
  [1.5, 8],
  [2.5, 4],
  [7, 5],
] as const;

const distanceFromVt: KnowledgePointDef = {
  id: "distance-from-a-v-t-graph",
  title: t("Distance from a speed–time graph", "从 v–t 图像求路程"),
  explanation: t(
    `The **speed–time graph** ($v$–$t$ graph) of uniform motion is a **horizontal line**: the speed is the same at every moment. The distance covered in a time is the speed times the time, $s = vt$, which is the **area of the rectangle** under the line:
$$s = v \\times t.$$
A line at $4\\ \\mathrm{m/s}$ gives $4 \\times 5 = 20\\ \\mathrm{m}$ in the first $5\\ \\mathrm{s}$.

> **Watch out.** On a $v$–$t$ graph the height is the speed, not the distance; the distance is height times width.`,
    `匀速直线运动的**速度–时间图像**（$v$–$t$ 图像）是一条**水平直线**：每一时刻速度都相同。一段时间内通过的路程等于速度乘时间 $s = vt$，也就是直线下方**矩形的面积**：
$$s = v \\times t。$$
速度为 $4\\ \\mathrm{m/s}$ 的直线，前 $5\\ \\mathrm{s}$ 通过 $4 \\times 5 = 20\\ \\mathrm{m}$。

> **注意。** 在 $v$–$t$ 图像中，高度表示速度而不是路程；路程是高乘宽。`,
  ),
  generate(rng) {
    const [v, t1] = rng.cycle(vtCases);
    const s = n(v).mul(n(t1));
    const y = v <= 5 ? { yMax: 6, yStep: 1 } : { yMax: 12, yStep: 1, yLabelEvery: 2 };
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows the speed of a cyclist on a straight road against time. How far does the cyclist go in the first ${t1} s?`,
          `图像表示骑车人在平直公路上的速度随时间的变化。骑车人前 ${t1} s 通过的路程是多少？`,
        ),
        answer: s,
        unit: "m",
        mistakes: [
          { value: n(v), why: t("That is the speed; the distance is the speed times the time.", "这是速度；路程等于速度乘时间。") },
          {
            value: n(v).mul(n(10)),
            why: t(`Take the time asked, the first ${t1} s, not the whole graph.`, `只算题中问的前 ${t1} s，不是整个图像。`),
          },
        ],
        solution: withCheck(
          t(
            `The speed is $${qty(v, "m/s")}$ throughout, so $s = vt = ${show(v)} \\times ${t1} = ${qty(s, "m")}$, the shaded rectangle.`,
            `速度始终为 $${qty(v, "m/s")}$，所以 $s = vt = ${show(v)} \\times ${t1} = ${qty(s, "m")}$，即阴影矩形的面积。`,
          ),
          t(`$${show(s)} \\div ${t1} = ${show(v)}$, the height of the line. ✓`, `$${show(s)} \\div ${t1} = ${show(v)}$，正是直线的高度。✓`),
        ),
      }),
      figure: fig(
        graph({ xMax: 10, xStep: 1, xLabelEvery: 2, yMin: 0, ...y, xName: "t/s", yName: "v/(m·s⁻¹)" }, [
          {
            kind: "area",
            points: [
              [0, 0],
              [0, v],
              [t1, v],
              [t1, 0],
            ],
            tone: "result",
          },
          {
            kind: "line",
            points: [
              [0, v],
              [10, v],
            ],
            accent: true,
          },
        ]),
        `A speed–time graph: a horizontal line at ${show(v)} m/s from 0 to 10 s, the area under it shaded from 0 to ${t1} s.`,
        `速度–时间图像：一条位于 ${show(v)} m/s 的水平直线，从 0 到 10 s，0 到 ${t1} s 下方的面积涂有阴影。`,
      ),
    };
  },
};

/** uniformMotionGraphs teaches the distance–time and speed–time graphs of uniform motion. */
export const uniformMotionGraphs: TopicDef = {
  id: "graphs-of-uniform-motion",
  title: t("Graphs of Uniform Motion", "匀速直线运动的图像"),
  summary: t(
    "Find a speed from a distance–time graph, compare two bodies on one, and find a distance from a speed–time graph.",
    "从 s–t 图像求速度，在同一图像中比较两个物体的快慢，从 v–t 图像求路程。",
  ),
  strand: "mechanics",
  prerequisites: ["speed-and-uniform-motion"],
  encompasses: [{ topic: "speed-and-uniform-motion", weight: 0.3 }],
  intro: t(
    `A table of times and distances is hard to take in at a glance; a graph shows it at once. For uniform motion in a straight line, two graphs are simple: the **distance–time** graph is a straight line through the origin, and the **speed–time** graph a horizontal line.

The first shows speed by its steepness; the second shows distance by the area beneath it.

In this lesson we read speeds and distances off both graphs and compare two bodies on one.`,
    `一张时间和路程的表格不容易一眼看懂，图像却能一目了然。匀速直线运动有两种简单的图像：**路程–时间**图像是一条过原点的直线，**速度–时间**图像是一条水平直线。

前者用倾斜程度表示速度，后者用下方的面积表示路程。

这节课从两种图像中读出速度和路程，并在同一图像中比较两个物体。`,
  ),
  knowledgePoints: [speedFromSt, fasterOnSt, distanceFromVt],
};

// Measuring average speed

const journeys = [
  { en: "A family drives", zh: "一家人开车", d1: 90, t1: "1", stop: "0.5", d2: 60, t2: "1", unit: "km" },
  { en: "A bus travels", zh: "一辆客车行驶", d1: 120, t1: "2", stop: "0.5", d2: 80, t2: "1.5", unit: "km" },
  { en: "A cyclist rides", zh: "骑车人骑行", d1: 15, t1: "1", stop: "0.5", d2: 12, t2: "1", unit: "km" },
  { en: "A coach travels", zh: "一辆大巴行驶", d1: 200, t1: "2.5", stop: "0.5", d2: 160, t2: "2", unit: "km" },
  { en: "A lorry drives", zh: "一辆卡车行驶", d1: 140, t1: "2", stop: "1", d2: 100, t2: "2", unit: "km" },
  { en: "A family drives", zh: "一家人开车", d1: 75, t1: "1", stop: "0.25", d2: 50, t2: "0.75", unit: "km" },
  { en: "A cyclist rides", zh: "骑车人骑行", d1: 18, t1: "1.5", stop: "0.5", d2: 12, t2: "1", unit: "km" },
  { en: "A bus travels", zh: "一辆客车行驶", d1: 66, t1: "1", stop: "0.5", d2: 54, t2: "1", unit: "km" },
  { en: "A coach travels", zh: "一辆大巴行驶", d1: 180, t1: "2", stop: "1", d2: 120, t2: "2", unit: "km" },
  { en: "A cyclist rides", zh: "骑车人骑行", d1: 20, t1: "1.5", stop: "0.5", d2: 10, t2: "1", unit: "km" },
  { en: "A lorry drives", zh: "一辆卡车行驶", d1: 160, t1: "2", stop: "0.5", d2: 90, t2: "1.5", unit: "km" },
  { en: "A family drives", zh: "一家人开车", d1: 100, t1: "1.5", stop: "0.5", d2: 80, t2: "1", unit: "km" },
] as const;

const averageWithStop: KnowledgePointDef = {
  id: "average-speed-with-a-stop",
  title: t("Average speed with a stop", "含停留的平均速度"),
  explanation: t(
    `The average speed of a whole journey is its **whole distance** over its **whole time**, and the whole time includes every stop on the way:
$$v = \\frac{s_1 + s_2}{t_1 + t_{\\text{stop}} + t_2}.$$
Driving $90\\ \\mathrm{km}$ in $1\\ \\mathrm{h}$, stopping $0.5\\ \\mathrm{h}$, then $60\\ \\mathrm{km}$ in $1\\ \\mathrm{h}$ gives $\\frac{150}{2.5} = 60\\ \\mathrm{km/h}$.

> **Watch out.** The average speed is not the mean of the speeds of the parts, and the time at rest still counts.`,
    `整个行程的平均速度等于**总路程**除以**总时间**，总时间包括途中所有停留的时间：
$$v = \\frac{s_1 + s_2}{t_1 + t_{\\text{停}} + t_2}。$$
$1\\ \\mathrm{h}$ 行驶 $90\\ \\mathrm{km}$，停留 $0.5\\ \\mathrm{h}$，再用 $1\\ \\mathrm{h}$ 行驶 $60\\ \\mathrm{km}$，平均速度为 $\\frac{150}{2.5} = 60\\ \\mathrm{km/h}$。

> **注意。** 平均速度不是各段速度的平均值，停留的时间也要算进去。`,
  ),
  generate(rng) {
    const j = rng.cycle(journeys);
    const total = n(j.d1 + j.d2);
    const time = n(j.t1).add(n(j.stop)).add(n(j.t2));
    const v = total.div(time);
    const moving = total.div(n(j.t1).add(n(j.t2)));
    const mean = n(j.d1)
      .div(n(j.t1))
      .add(n(j.d2).div(n(j.t2)))
      .div(n(2));
    return quantityProblem({
      prompt: t(
        `${j.en} ${j.d1} km in ${j.t1} h, stops for ${j.stop} h, then goes ${j.d2} km more in ${j.t2} h. What is the average speed for the whole journey, in km/h?`,
        `${j.zh} ${j.d1} km 用时 ${j.t1} h，中途停留 ${j.stop} h，又用 ${j.t2} h 行驶 ${j.d2} km。全程的平均速度是多少 km/h？`,
      ),
      answer: v,
      unit: "km/h",
      sigFigs: 3,
      mistakes: [
        {
          value: moving,
          why: t("The stop is part of the journey: add its time to the whole time.", "停留也是行程的一部分：总时间要加上停留时间。"),
        },
        {
          value: mean,
          why: t(
            "Do not average the two speeds: divide the whole distance by the whole time.",
            "不要求两个速度的平均值：用总路程除以总时间。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Whole distance $${j.d1} + ${j.d2} = ${show(total)}\\ \\mathrm{km}$; whole time $${j.t1} + ${j.stop} + ${j.t2} = ${show(time)}\\ \\mathrm{h}$; $v = \\dfrac{${show(total)}}{${show(time)}} ${approx(v, 3)} ${qty(v, "km/h", 3)}$.`,
          `总路程 $${j.d1} + ${j.d2} = ${show(total)}\\ \\mathrm{km}$；总时间 $${j.t1} + ${j.stop} + ${j.t2} = ${show(time)}\\ \\mathrm{h}$；$v = \\dfrac{${show(total)}}{${show(time)}} ${approx(v, 3)} ${qty(v, "km/h", 3)}$。`,
        ),
        t("With the stop counted, the average is below the speed of either part. ✓", "算上停留时间，平均速度比两段的速度都小。✓"),
      ),
    });
  },
};

const ramps = [
  { s1: 80, t1: "5", s2: 40, t2: "3" },
  { s1: 90, t1: "6", s2: 45, t2: "4" },
  { s1: 100, t1: "5", s2: 50, t2: "3" },
  { s1: 120, t1: "6", s2: 60, t2: "4" },
  { s1: 60, t1: "4", s2: 30, t2: "2.5" },
  { s1: 80, t1: "4", s2: 40, t2: "2.5" },
  { s1: 160, t1: "8", s2: 80, t2: "5" },
  { s1: 100, t1: "4", s2: 50, t2: "2.5" },
  { s1: 90, t1: "5", s2: 45, t2: "3" },
  { s1: 120, t1: "5", s2: 60, t2: "3" },
  { s1: 60, t1: "3", s2: 30, t2: "2" },
  { s1: 140, t1: "7", s2: 70, t2: "4.5" },
] as const;

const rampAverage: KnowledgePointDef = {
  id: "average-speed-down-a-ramp",
  title: t("Average speed down a ramp", "测量斜面上小车的平均速度"),
  explanation: t(
    `To measure average speed, measure a distance with a ruler and the time with a stopwatch, and use $v = \\frac{s}{t}$. A cart released from the top of a ramp is timed over the whole ramp $s_1$ in $t_1$, and over its upper half $s_2$ in $t_2$, with a metal stop at the end of each. The **lower half** is the difference:
$$v_3 = \\frac{s_1 - s_2}{t_1 - t_2}.$$
The cart speeds up, so $v_3 > v_1 > v_2$. A gentle slope makes the times longer and easier to measure.

> **Watch out.** The lower half is not timed by releasing the cart from the middle: that would start it from rest there. Subtract times and distances instead.`,
    `测量平均速度，要用刻度尺测路程，用停表测时间，再用 $v = \\frac{s}{t}$ 计算。让小车从斜面顶端由静止滑下，测出通过全程 $s_1$ 的时间 $t_1$ 和通过上半段 $s_2$ 的时间 $t_2$，终点处用金属片挡住小车。**下半段**由两者相减得出：
$$v_3 = \\frac{s_1 - s_2}{t_1 - t_2}。$$
小车越来越快，所以 $v_3 > v_1 > v_2$。斜面坡度小一些，时间长一些，更便于测量。

> **注意。** 不能让小车从中点由静止滑下来测下半段的时间，那样它在中点的速度为零。应该把路程和时间分别相减。`,
  ),
  generate(rng) {
    const r = rng.cycle(ramps);
    const dt = n(r.t1).sub(n(r.t2));
    const v3 = n(r.s1 - r.s2).div(dt);
    const whole = n(r.s1).div(n(r.t1));
    return quantityProblem({
      prompt: t(
        `A cart released from rest at the top of a ramp takes ${r.t1} s to roll the whole ${r.s1} cm, and ${r.t2} s to roll the upper ${r.s2} cm. What is its average speed over the lower half, in cm/s?`,
        `小车从斜面顶端由静止滑下，通过全程 ${r.s1} cm 用时 ${r.t1} s，通过上半段 ${r.s2} cm 用时 ${r.t2} s。小车在下半段的平均速度是多少 cm/s？`,
      ),
      answer: v3,
      unit: "cm/s",
      sigFigs: 3,
      mistakes: [
        {
          value: n(r.s2).div(n(r.t1)),
          why: t("The lower half is not timed by t₁: it took t₁ − t₂.", "下半段所用时间不是 t₁，而是 t₁ − t₂。"),
        },
        { value: whole, why: t("That is the average over the whole ramp; take the lower half alone.", "这是全程的平均速度；只算下半段。") },
        { value: n(r.s2).div(n(r.t2)), why: t("That is the upper half, where the cart is slower.", "这是上半段，小车在那里较慢。") },
      ],
      solution: withCheck(
        t(
          `Lower half: $s_3 = ${r.s1} - ${r.s2} = ${r.s1 - r.s2}\\ \\mathrm{cm}$, $t_3 = ${r.t1} - ${r.t2} = ${show(dt)}\\ \\mathrm{s}$; $v_3 = \\dfrac{${r.s1 - r.s2}}{${show(dt)}} ${approx(v3, 3)} ${qty(v3, "cm/s", 3)}$.`,
          `下半段：$s_3 = ${r.s1} - ${r.s2} = ${r.s1 - r.s2}\\ \\mathrm{cm}$，$t_3 = ${r.t1} - ${r.t2} = ${show(dt)}\\ \\mathrm{s}$；$v_3 = \\dfrac{${r.s1 - r.s2}}{${show(dt)}} ${approx(v3, 3)} ${qty(v3, "cm/s", 3)}$。`,
        ),
        t(
          `It is more than the whole ramp's $${qty(whole, "cm/s", 3)}$: the cart speeds up. ✓`,
          `它大于全程的 $${qty(whole, "cm/s", 3)}$：小车越来越快。✓`,
        ),
      ),
    });
  },
};

const timetable = [
  { from: "08:00", to: "10:30", km: 300 },
  { from: "09:15", to: "11:15", km: 360 },
  { from: "07:40", to: "09:10", km: 270 },
  { from: "13:20", to: "15:50", km: 500 },
  { from: "10:05", to: "10:50", km: 120 },
  { from: "14:30", to: "18:30", km: 1200 },
  { from: "06:50", to: "08:20", km: 225 },
  { from: "16:10", to: "16:40", km: 90 },
  { from: "07:20", to: "09:50", km: 400 },
  { from: "11:40", to: "12:25", km: 150 },
  { from: "15:00", to: "17:15", km: 450 },
  { from: "18:05", to: "19:35", km: 315 },
] as const;

const minutesOf = (hm: string) => {
  const [h, m] = hm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

const fromTimetable: KnowledgePointDef = {
  id: "average-speed-from-a-timetable",
  title: t("Average speed from a timetable", "根据列车时刻表求平均速度"),
  explanation: t(
    `A timetable gives the time a train leaves one station and arrives at the next, and the distance between them. The time taken is the **difference of the clock times**, turned into hours:
$$8{:}00 \\to 10{:}30 \\text{ is } 2\\ \\mathrm{h}\\ 30\\ \\mathrm{min} = 2.5\\ \\mathrm{h}, \\qquad v = \\frac{300\\ \\mathrm{km}}{2.5\\ \\mathrm{h}} = 120\\ \\mathrm{km/h}.$$

> **Watch out.** Minutes are sixtieths of an hour, not hundredths: $2\\ \\mathrm{h}\\ 30\\ \\mathrm{min}$ is $2.5\\ \\mathrm{h}$, not $2.3\\ \\mathrm{h}$.`,
    `列车时刻表给出列车从一站出发和到达下一站的时刻，以及两站间的里程。所用时间等于**两个时刻之差**，再化成小时：
$$8{:}00 \\to 10{:}30 \\text{ 为 } 2\\ \\mathrm{h}\\ 30\\ \\mathrm{min} = 2.5\\ \\mathrm{h}, \\qquad v = \\frac{300\\ \\mathrm{km}}{2.5\\ \\mathrm{h}} = 120\\ \\mathrm{km/h}。$$

> **注意。** 1 分钟是 1 小时的六十分之一，不是百分之一：$2\\ \\mathrm{h}\\ 30\\ \\mathrm{min}$ 是 $2.5\\ \\mathrm{h}$，不是 $2.3\\ \\mathrm{h}$。`,
  ),
  generate(rng) {
    const r = rng.cycle(timetable);
    const mins = minutesOf(r.to) - minutesOf(r.from);
    const hours = n(mins).div(n(60));
    const v = n(r.km).div(hours);
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const wrongHours = n(`${h}.${String(m).padStart(2, "0")}`);
    return quantityProblem({
      prompt: t(
        `A train leaves one station at ${r.from} and arrives at the next at ${r.to}. The stations are ${r.km} km apart. What is the train's average speed, in km/h?`,
        `一列火车 ${r.from} 从甲站出发，${r.to} 到达乙站，两站相距 ${r.km} km。火车的平均速度是多少 km/h？`,
      ),
      answer: v,
      unit: "km/h",
      sigFigs: 3,
      mistakes: [
        ...(m > 0
          ? [
              {
                value: n(r.km).div(wrongHours),
                why: t(
                  `${h} h ${m} min is not ${show(wrongHours)} h: divide the minutes by 60.`,
                  `${h} h ${m} min 不是 ${show(wrongHours)} h：分钟数要除以 60。`,
                ),
              },
            ]
          : []),
        { value: n(r.km).div(n(mins)), why: t("That is in km per minute; the time must be in hours.", "这是千米每分钟；时间要化成小时。") },
      ],
      solution: withCheck(
        t(
          `From ${r.from} to ${r.to} is ${h > 0 ? `${h} h ` : ""}${m > 0 ? `${m} min` : ""} $= ${show(hours)}\\ \\mathrm{h}$, so $v = \\dfrac{${r.km}\\ \\mathrm{km}}{${show(hours)}\\ \\mathrm{h}} ${approx(v, 3)} ${qty(v, "km/h", 3)}$.`,
          `从 ${r.from} 到 ${r.to} 共 ${h > 0 ? `${h} h ` : ""}${m > 0 ? `${m} min` : ""} $= ${show(hours)}\\ \\mathrm{h}$，所以 $v = \\dfrac{${r.km}\\ \\mathrm{km}}{${show(hours)}\\ \\mathrm{h}} ${approx(v, 3)} ${qty(v, "km/h", 3)}$。`,
        ),
        t(`$${show(v, 3)} \\times ${show(hours)} \\approx ${r.km}$. ✓`, `$${show(v, 3)} \\times ${show(hours)} \\approx ${r.km}$。✓`),
      ),
    });
  },
};

/** measuringAverageSpeed teaches average speed over a journey, from a timetable and down a ramp. */
export const measuringAverageSpeed: TopicDef = {
  id: "measuring-average-speed",
  title: t("Measuring Average Speed", "测量平均速度"),
  summary: t(
    "Find the average speed of a journey with a stop, from a timetable, and over part of a ramp in the cart experiment.",
    "求含停留的行程、列车时刻表中的平均速度，以及斜面小车实验中某一段的平均速度。",
  ),
  strand: "mechanics",
  prerequisites: ["speed-and-uniform-motion", "measuring-length-and-time"],
  encompasses: [{ topic: "speed-and-uniform-motion", weight: 0.3 }],
  intro: t(
    `Few journeys keep one speed: a car slows at junctions, a train stops at stations, a cart rolling down a ramp speeds up all the way. For each, $v = \\frac{s}{t}$ over a stretch gives the **average speed** over that stretch, and different stretches have different averages.

In the laboratory, a ruler and a stopwatch are enough to measure it: time a cart over the whole ramp and over its upper half, and the lower half follows by subtraction.

In this lesson we find average speeds over journeys with stops, from timetables, and down a ramp.`,
    `很少有行程速度不变：汽车在路口减速，火车在车站停靠，小车沿斜面滑下越来越快。对每一种运动，在某一段上用 $v = \\frac{s}{t}$ 求出的是这一段的**平均速度**，不同路段的平均速度不同。

在实验室里，用刻度尺和停表就能测量：测出小车通过全程和上半段的时间，下半段的数据相减即得。

这节课求含停留的行程、列车时刻表和斜面小车的平均速度。`,
  ),
  knowledgePoints: [averageWithStop, fromTimetable, rampAverage],
};

// Force and its effects

const effectCats = {
  shape: {
    name: t("it changes the body's shape", "改变物体的形状"),
    not: t("Look for a body that stretches, bends, squashes or twists.", "看物体是否被拉长、弯曲、压扁或扭转。"),
  },
  motion: {
    name: t("it changes the body's motion", "改变物体的运动状态"),
    not: t("Look for a body that starts, stops, speeds up, slows down or turns.", "看物体是否由静止变为运动、停下、加速、减速或改变方向。"),
  },
} as const;

const effectCases: readonly Case<keyof typeof effectCats>[] = [
  {
    q: t(
      "A goalkeeper catches a flying football and holds it still. What does the keeper's force do?",
      "守门员接住飞来的足球并使它停住。守门员的力起了什么作用？",
    ),
    k: "motion",
    reason: t("The ball stops: **it changes the body's motion**.", "足球停下来：**改变物体的运动状态**。"),
  },
  {
    q: t("An archer draws a bow. What does the archer's pull do to the bow?", "射箭运动员拉弓。拉力对弓起了什么作用？"),
    k: "shape",
    reason: t("The bow bends: **it changes the body's shape**.", "弓被拉弯：**改变物体的形状**。"),
  },
  {
    q: t("A child squeezes a lump of plasticine into a flat cake. What does the squeeze do?", "小朋友把橡皮泥捏成饼。捏的力起了什么作用？"),
    k: "shape",
    reason: t("The plasticine is flattened: **it changes the body's shape**.", "橡皮泥被压扁：**改变物体的形状**。"),
  },
  {
    q: t(
      "A magnet near a rolling steel ball makes the ball curve towards it. What does the magnet's force do?",
      "磁铁使滚动的钢球偏向它运动。磁铁的力起了什么作用？",
    ),
    k: "motion",
    reason: t("The ball changes direction: **it changes the body's motion**.", "钢球改变了运动方向：**改变物体的运动状态**。"),
  },
  {
    q: t("Wind bends a young tree. What does the wind's force do?", "风把小树吹弯了。风力起了什么作用？"),
    k: "shape",
    reason: t("The tree bends: **it changes the body's shape**.", "小树弯曲：**改变物体的形状**。"),
  },
  {
    q: t(
      "A player heads a ball and sends it back the way it came. What does the head's force do?",
      "运动员用头把球顶回去。头的力起了什么作用？",
    ),
    k: "motion",
    reason: t("The ball reverses: **it changes the body's motion**.", "球的运动方向反过来：**改变物体的运动状态**。"),
  },
  {
    q: t(
      "A weight hung on a spring stretches it. What does the weight's pull do to the spring?",
      "弹簧下挂上重物后被拉长。重物的拉力对弹簧起了什么作用？",
    ),
    k: "shape",
    reason: t("The spring is longer: **it changes the body's shape**.", "弹簧变长：**改变物体的形状**。"),
  },
  {
    q: t("A push sets a parked trolley rolling. What does the push do?", "一推使停着的手推车滚动起来。推力起了什么作用？"),
    k: "motion",
    reason: t("The trolley starts moving: **it changes the body's motion**.", "手推车由静止变为运动：**改变物体的运动状态**。"),
  },
  {
    q: t(
      "A boy stands on a diving board and it dips. What does his weight do to the board?",
      "男孩站在跳板上，跳板被压弯。他对跳板的压力起了什么作用？",
    ),
    k: "shape",
    reason: t("The board bends: **it changes the body's shape**.", "跳板弯曲：**改变物体的形状**。"),
  },
  {
    q: t("Brakes bring a bicycle to a stop. What does the braking force do?", "刹车使自行车停下来。刹车的力起了什么作用？"),
    k: "motion",
    reason: t("The bicycle slows to rest: **it changes the body's motion**.", "自行车减速到停止：**改变物体的运动状态**。"),
  },
  {
    q: t(
      "A tennis ball hits the racket and is flattened for a moment. What does the racket's force do to the ball at that moment?",
      "网球撞到球拍上，一瞬间被压扁。这一瞬间球拍的力对网球起了什么作用？",
    ),
    k: "shape",
    reason: t("The ball is squashed: **it changes the body's shape**.", "网球被压扁：**改变物体的形状**。"),
  },
];

const whatForceChanges: KnowledgePointDef = {
  id: "what-the-force-changes",
  title: t("What a force does", "力的作用效果"),
  explanation: t(
    `A force has two kinds of effect. It can **change a body's shape**: stretch a spring, bend a bow, squash plasticine. And it can **change a body's motion**: start it, stop it, speed it up, slow it down, or turn it. A change of speed **or** of direction is a change of motion.

> **Watch out.** Turning at a steady speed is still a change of motion: the direction changed.`,
    `力的作用效果有两种。力可以**改变物体的形状**：拉长弹簧、拉弯弓、压扁橡皮泥。力也可以**改变物体的运动状态**：使物体由静止变为运动、由运动变为静止、加快、减慢或改变方向。速度大小**或**方向的改变都是运动状态的改变。

> **注意。** 速度大小不变而方向改变，运动状态也改变了。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      effectCats,
      effectCases,
      t("A change of shape, or a change of speed or direction.", "看是形状改变，还是速度大小或方向改变。"),
    ),
};

const interactionBank: readonly Situation[] = [
  {
    q: t("How many bodies take part in one force?", "产生一个力至少需要几个物体？"),
    a: t("At least two", "至少两个"),
    wrong: [
      {
        text: t("One is enough", "一个就够了"),
        why: t("A force is always exerted by one body on another.", "力总是一个物体对另一个物体的作用。"),
      },
      {
        text: t("At least three", "至少三个"),
        why: t("Two bodies are enough: the one exerting it and the one it acts on.", "两个物体就够了：施力物体和受力物体。"),
      },
    ],
    reason: t("A force needs a body that exerts it and a body it acts on: **at least two**.", "力需要施力物体和受力物体：**至少两个**。"),
  },
  {
    q: t("A swimmer pushes the water backwards with her arms. What pushes her forwards?", "游泳运动员用手臂向后划水。是什么推动她向前？"),
    a: t("The water", "水"),
    wrong: [
      { text: t("Her arms", "她的手臂"), why: t("Her arms push the water; the water pushes back on her.", "手臂推水，水反过来推人。") },
      {
        text: t("Nothing; she moves by herself", "没有物体，她自己会前进"),
        why: t("Every force on her is exerted by another body.", "她受到的每个力都由别的物体施加。"),
      },
    ],
    reason: t(
      "Force is mutual: she pushes the water back, **the water** pushes her forward.",
      "力的作用是相互的：她向后推水，**水**向前推她。",
    ),
  },
  {
    q: t("Must two bodies touch to exert a force on each other?", "两个物体必须接触才能产生力吗？"),
    a: t("No; magnets attract across a gap", "不一定，磁体隔着一段距离也能相互吸引"),
    wrong: [
      {
        text: t("Yes, always", "是的，必须接触"),
        why: t(
          "A magnet pulls a nail before they touch, and the Earth pulls a falling apple.",
          "磁铁在接触前就能吸引铁钉，地球也吸引着下落的苹果。",
        ),
      },
      {
        text: t("No; touching bodies never exert forces", "不，接触的物体之间没有力"),
        why: t("A hand pushing a cart touches it and exerts a force.", "手推车时接触小车并施加了力。"),
      },
    ],
    reason: t(
      "**No; magnets attract across a gap**, and gravity acts without contact too.",
      "**不一定，磁体隔着一段距离也能相互吸引**，重力也不需要接触。",
    ),
  },
  {
    q: t("You hit a nail with a hammer. Which body exerts a force on which?", "用锤子钉钉子。哪个物体对哪个物体施力？"),
    a: t("Each on the other: the hammer on the nail and the nail on the hammer", "相互施力：锤子对钉子施力，钉子也对锤子施力"),
    wrong: [
      {
        text: t("Only the hammer on the nail", "只有锤子对钉子施力"),
        why: t("The hammer is stopped, so the nail pushes on it too.", "锤子被挡住停下，说明钉子也对锤子施力。"),
      },
      {
        text: t("Only the nail on the hammer", "只有钉子对锤子施力"),
        why: t("The nail goes in, so the hammer pushes on it.", "钉子被钉进去，说明锤子对钉子施了力。"),
      },
    ],
    reason: t("Force is mutual: **each on the other**.", "力的作用是相互的：**相互施力**。"),
  },
  {
    q: t("A rocket rises by pushing hot gas downwards. Why does it rise?", "火箭向下喷出燃气而上升。它为什么上升？"),
    a: t("The gas pushes the rocket upwards", "燃气对火箭施加向上的力"),
    wrong: [
      {
        text: t("The air below holds it up", "下方的空气托住它"),
        why: t("Rockets rise even in space, where there is no air.", "在没有空气的太空中火箭也能前进。"),
      },
      {
        text: t("It needs no force to rise", "它上升不需要力"),
        why: t("Starting to rise is a change of motion, which needs a force.", "开始上升是运动状态的改变，需要力。"),
      },
    ],
    reason: t("The rocket pushes the gas down, so **the gas pushes the rocket upwards**.", "火箭向下推燃气，**燃气对火箭施加向上的力**。"),
  },
  {
    q: t("What is the unit of force?", "力的单位是什么？"),
    a: t("The newton, N", "牛顿（N）"),
    wrong: [
      { text: t("The kilogram, kg", "千克（kg）"), why: t("The kilogram is the unit of mass.", "千克是质量的单位。") },
      { text: t("The pascal, Pa", "帕斯卡（Pa）"), why: t("The pascal is the unit of pressure.", "帕斯卡是压强的单位。") },
    ],
    reason: t("**The newton, N**: about the force needed to hold up two eggs.", "**牛顿（N）**：托起两个鸡蛋的力大约是 1 N。"),
  },
  {
    q: t("A boy in a boat pushes the bank with an oar. What happens?", "坐在船上的人用桨推岸。会发生什么？"),
    a: t("The boat moves away from the bank", "船离岸而去"),
    wrong: [
      {
        text: t("The bank moves away from the boat", "岸离船而去"),
        why: t("The bank is fixed to the Earth; the light boat moves.", "岸与大地连在一起，轻的船才会动。"),
      },
      { text: t("Nothing moves", "什么都不动"), why: t("The bank pushes back on the oar and the boat.", "岸会反过来推桨和船。") },
    ],
    reason: t("The bank pushes back: **the boat moves away from the bank**.", "岸反过来推船：**船离岸而去**。"),
  },
  {
    q: t("A body exerts a force on another. Is it also acted on by a force?", "一个物体对另一个物体施力，它自己是否也受力？"),
    a: t("Yes; the body exerting a force is also acted on", "是，施力物体同时也是受力物体"),
    wrong: [
      {
        text: t("No; it only gives force", "否，它只施力"),
        why: t("Force is mutual: the other body pushes back.", "力的作用是相互的：另一个物体也对它施力。"),
      },
      {
        text: t("Only if it is moving", "只有运动时才受力"),
        why: t("A hand pressing a still wall feels the wall's push.", "手按着静止的墙，也能感到墙的推力。"),
      },
    ],
    reason: t(
      "**Yes; the body exerting a force is also acted on**: force is mutual.",
      "**是，施力物体同时也是受力物体**：力的作用是相互的。",
    ),
  },
  {
    q: t("When you clap, which hand exerts a force?", "拍手时，哪只手施力？"),
    a: t("Both, each on the other", "两只手互相施力"),
    wrong: [
      {
        text: t("Only the moving hand", "只有运动的那只手"),
        why: t("Both hands feel the clap: each pushes on the other.", "两只手都有感觉：它们互相施力。"),
      },
      {
        text: t("Only the stronger hand", "只有更有力的那只手"),
        why: t("Force is mutual whatever the strength.", "无论力气大小，力的作用都是相互的。"),
      },
    ],
    reason: t("**Both, each on the other**: force is mutual.", "**两只手互相施力**：力的作用是相互的。"),
  },
  {
    q: t("When you jump, what pushes you up off the ground?", "人起跳时，是什么把人推离地面？"),
    a: t("The ground", "地面"),
    wrong: [
      {
        text: t("Your legs alone", "仅仅是腿"),
        why: t("Your legs push down on the ground; the ground pushes you up.", "腿向下蹬地，地面向上推人。"),
      },
      {
        text: t("The air", "空气"),
        why: t("The air does almost nothing; the push comes from the ground.", "空气几乎不起作用，推力来自地面。"),
      },
    ],
    reason: t("You push the ground down, so **the ground** pushes you up.", "人向下蹬地，**地面**向上推人。"),
  },
];

const forcesInteract: KnowledgePointDef = {
  id: "forces-are-interactions",
  title: t("Force is mutual", "力的作用是相互的"),
  explanation: t(
    `A **force** is the action of one body on another; its unit is the **newton**, $\\mathrm{N}$. A force always involves two bodies: the one exerting it and the one it acts on. And force is **mutual**: when one body exerts a force on another, the other exerts a force back, so each body both exerts and receives a force. A swimmer pushes the water back and the water pushes her forward.

Bodies need not touch: a magnet attracts a nail across a gap, and the Earth pulls a falling apple.

> **Watch out.** What moves you forward is the force **on** you, from the other body, not the force you exert.`,
    `**力**是物体对物体的作用，单位是**牛顿**，简称牛，符号 $\\mathrm{N}$。一个力总涉及两个物体：施力物体和受力物体。物体间力的作用是**相互的**：一个物体对另一个物体施力时，另一个物体也同时对它施力，所以每个物体既是施力物体，又是受力物体。游泳时人向后划水，水向前推人。

物体不接触也可以产生力：磁铁隔着一段距离吸引铁钉，地球吸引下落的苹果。

> **注意。** 推动你前进的是另一个物体对**你**施加的力，而不是你施加的力。`,
  ),
  generate: (rng) =>
    fromBank(rng, interactionBank, t("Find the two bodies: each exerts a force on the other.", "找出两个物体：它们互相施力。")),
};

const elementsBank: readonly Situation[] = [
  {
    q: t("What are the three elements of a force?", "力的三要素是什么？"),
    a: t("Its size, its direction and its point of application", "力的大小、方向和作用点"),
    wrong: [
      {
        text: t("Its size, the body exerting it and the body it acts on", "力的大小、施力物体和受力物体"),
        why: t(
          "The three elements decide the force's effect: size, direction, point of application.",
          "影响力的作用效果的三个要素是大小、方向和作用点。",
        ),
      },
      {
        text: t("Its size, its speed and its time", "力的大小、速度和时间"),
        why: t(
          "A force has no speed; its effect depends on size, direction and point of application.",
          "力没有速度；作用效果取决于大小、方向和作用点。",
        ),
      },
    ],
    reason: t(
      "**Its size, its direction and its point of application**: each changes the effect.",
      "**力的大小、方向和作用点**：每一个都影响作用效果。",
    ),
  },
  {
    q: t(
      "A door opens more easily when pushed near the handle than near the hinge. Which element of the force makes the difference?",
      "推门时，在门把手附近推比在门轴附近推更容易。是力的哪个要素不同？",
    ),
    a: t("The point of application", "作用点"),
    wrong: [
      {
        text: t("The direction", "方向"),
        why: t("Both pushes go the same way; only where they act differs.", "两次推的方向相同，只是作用的位置不同。"),
      },
      { text: t("The size", "大小"), why: t("Even with the same size of push, the effect differs.", "即使推力大小相同，效果也不同。") },
    ],
    reason: t("The same push in a different place: **the point of application**.", "同样的推力作用在不同的位置：**作用点**。"),
  },
  {
    q: t(
      "Pushing a door opens it; pulling it the other way closes it. Which element of the force makes the difference?",
      "推门门打开，拉门门关上。是力的哪个要素不同？",
    ),
    a: t("The direction", "方向"),
    wrong: [
      {
        text: t("The point of application", "作用点"),
        why: t("The hand is at the same handle; the force points the other way.", "手在同一个门把手上，只是力的方向相反。"),
      },
      { text: t("The size", "大小"), why: t("The difference is which way, not how hard.", "不同的是方向，不是大小。") },
    ],
    reason: t("Opposite ways, opposite effects: **the direction**.", "方向相反，效果相反：**方向**。"),
  },
  {
    q: t(
      "A gentle kick sends a ball a few metres; a hard kick sends it across the field. Which element of the force makes the difference?",
      "轻轻一踢，球滚几米；用力一踢，球飞过整个球场。是力的哪个要素不同？",
    ),
    a: t("The size", "大小"),
    wrong: [
      { text: t("The direction", "方向"), why: t("Both kicks go forward; one is harder.", "两次都是向前踢，只是一次更用力。") },
      {
        text: t("The point of application", "作用点"),
        why: t("The foot meets the ball in the same place; the force is bigger.", "脚触球的位置相同，力更大。"),
      },
    ],
    reason: t("Harder kick, bigger effect: **the size**.", "用力越大，效果越明显：**大小**。"),
  },
  {
    q: t("In a force diagram, what does the length of the arrow show?", "在力的示意图中，箭头线段的长短表示什么？"),
    a: t("The size of the force", "力的大小"),
    wrong: [
      { text: t("The direction of the force", "力的方向"), why: t("The arrowhead shows the direction.", "箭头的指向表示方向。") },
      {
        text: t("The point of application", "作用点"),
        why: t("The start of the arrow marks the point of application.", "线段的起点表示作用点。"),
      },
    ],
    reason: t("A longer arrow is a bigger force: **the size of the force**.", "线段越长，力越大：**力的大小**。"),
  },
  {
    q: t("In a force diagram, where does the arrow start?", "在力的示意图中，线段的起点画在哪里？"),
    a: t("At the point of application", "力的作用点"),
    wrong: [
      {
        text: t("At the body exerting the force", "施力物体上"),
        why: t("The arrow is drawn on the body the force acts on.", "示意图画在受力物体上。"),
      },
      { text: t("Anywhere along the arrow", "线段上任意一点"), why: t("The start marks where the force acts.", "起点表示力作用在哪里。") },
    ],
    reason: t("The arrow starts **at the point of application**, on the body acted on.", "线段的起点画在**力的作用点**，在受力物体上。"),
  },
  {
    q: t(
      "A spanner turns a tight nut more easily when held at the end of its handle. Which element of the force makes the difference?",
      "用扳手拧紧螺母时，握在手柄末端更省力。是力的哪个要素不同？",
    ),
    a: t("The point of application", "作用点"),
    wrong: [
      {
        text: t("The size", "大小"),
        why: t("The same force acts better further out: where it acts matters.", "同样的力，作用得越远效果越好：作用位置在起作用。"),
      },
      { text: t("The direction", "方向"), why: t("The force points the same way at either grip.", "两种握法力的方向相同。") },
    ],
    reason: t("Further from the nut, more effect: **the point of application**.", "离螺母越远效果越好：**作用点**。"),
  },
  {
    q: t("What does the arrowhead of a force diagram show?", "力的示意图中，箭头表示什么？"),
    a: t("The direction of the force", "力的方向"),
    wrong: [
      { text: t("The size of the force", "力的大小"), why: t("The length shows the size.", "线段长短表示大小。") },
      { text: t("Where the force comes from", "力从哪里来"), why: t("It shows which way the force acts.", "它表示力向哪个方向作用。") },
    ],
    reason: t("The arrowhead points **in the direction of the force**.", "箭头指向**力的方向**。"),
  },
  {
    q: t(
      "Pushing a tall box near its top tips it over; pushing near its bottom slides it. Which element of the force makes the difference?",
      "推高箱子的上部，箱子会翻倒；推下部，箱子会滑动。是力的哪个要素不同？",
    ),
    a: t("The point of application", "作用点"),
    wrong: [
      {
        text: t("The direction", "方向"),
        why: t("Both pushes are horizontal; they act at different heights.", "两次都是水平推，只是作用的高度不同。"),
      },
      {
        text: t("The size", "大小"),
        why: t("Even an equal push has different effects at different heights.", "即使推力相同，作用在不同高度效果也不同。"),
      },
    ],
    reason: t("The same push at a different height: **the point of application**.", "同样的推力作用在不同高度：**作用点**。"),
  },
  {
    q: t(
      "A kicked ball is given spin by kicking it off-centre. Which element of the force gives the spin?",
      "踢球时踢在偏离球心的位置，球会旋转。是力的哪个要素使球旋转？",
    ),
    a: t("The point of application", "作用点"),
    wrong: [
      { text: t("The size", "大小"), why: t("A harder kick through the centre does not spin the ball.", "正对球心用力踢，球不会旋转。") },
      {
        text: t("The body exerting it", "施力物体"),
        why: t("It is still the foot; what changes is where it strikes.", "施力的仍是脚，改变的是踢的位置。"),
      },
    ],
    reason: t("Off-centre instead of through the centre: **the point of application**.", "偏离球心而不是正对球心：**作用点**。"),
  },
];

const elementsOfForce: KnowledgePointDef = {
  id: "elements-of-a-force",
  title: t("The three elements of a force", "力的三要素"),
  explanation: t(
    `The effect of a force depends on its **size**, its **direction** and its **point of application**: the three elements of a force. A door opens more easily pushed far from its hinge; pushed one way it opens, the other way it closes; a harder push opens it faster.

A **force diagram** shows a force as an arrow drawn on the body acted on: it **starts** at the point of application, its **arrowhead** points in the force's direction, and its **length** shows the size, often with the value written beside it, such as $F = 20\\ \\mathrm{N}$.

> **Watch out.** The arrow is drawn on the body the force acts on, not on the body exerting it.`,
    `力的作用效果与力的**大小**、**方向**和**作用点**有关，这三者叫做力的三要素。推门时离门轴越远越容易推开；向一个方向推门开，向另一个方向推门关；用力越大门开得越快。

**力的示意图**用一根带箭头的线段表示力，画在受力物体上：线段的**起点**表示作用点，**箭头**表示力的方向，线段的**长短**表示力的大小，旁边常标出数值，如 $F = 20\\ \\mathrm{N}$。

> **注意。** 示意图画在受力物体上，而不是施力物体上。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      elementsBank,
      t("Size, direction, point of application: find which one differs.", "大小、方向、作用点：找出哪一个不同。"),
    ),
};

/** forceAndEffects teaches what a force does, that force is mutual, and the three elements of a force. */
export const forceAndEffects: TopicDef = {
  id: "force-and-its-effects",
  title: t("Force and Its Effects", "力及其作用效果"),
  summary: t(
    "Tell whether a force changes a body's shape or its motion, explain that force is mutual, and use the three elements of a force.",
    "判断力改变了物体的形状还是运动状态，解释力的作用是相互的，运用力的三要素。",
  ),
  strand: "mechanics",
  prerequisites: [],
  encompasses: [],
  intro: t(
    `Pushing, pulling, lifting, pressing, kicking: all are **forces**, actions of one body on another. You see a force by what it does: a spring stretches, a ball stops, a door swings open.

Two facts run through everything about forces: a force always needs two bodies, and each acts on the other. And the same force can do different things depending on how big it is, which way it points and where it acts.

In this lesson we name the effects of forces, see that force is mutual, and use the three elements of a force.`,
    `推、拉、提、压、踢，都是**力**，是物体对物体的作用。我们通过力的效果认识力：弹簧被拉长，球停下来，门被推开。

关于力有两点贯穿始终：力总需要两个物体，而且它们互相作用。同样的力，因大小、方向和作用位置不同，效果也不同。

这节课认识力的作用效果，理解力的作用是相互的，并运用力的三要素。`,
  ),
  knowledgePoints: [whatForceChanges, forcesInteract, elementsOfForce],
};

// Spring balance and elastic force

const balanceScales = [
  { max: 5, minor: 0.2, every: 1 },
  { max: 10, minor: 0.5, every: 1 },
  { max: 5, minor: 0.2, every: 1 },
  { max: 5, minor: 0.25, every: 1 },
] as const;
const balanceReadings = [2.4, 3.6, 1.8, 4.2, 2.6, 0.8, 3.2, 4.6, 1.4, 2.2, 3.8, 4.4];

const readingSpringBalance: KnowledgePointDef = {
  id: "reading-a-spring-balance",
  title: t("Reading a spring balance", "弹簧测力计的读数"),
  explanation: t(
    `A **spring balance** measures force: the more its spring is stretched, the further its pointer moves down the scale. To read it:

1. find the **range**, the largest force on the scale;
2. find the **division**: the force between two numbered marks over the number of small spaces between them;
3. count the small marks from the last number to the pointer.

On a scale numbered every $1\\ \\mathrm{N}$ with five spaces between numbers, each space is $0.2\\ \\mathrm{N}$: a pointer three spaces below $2$ reads $2.6\\ \\mathrm{N}$.

> **Watch out.** Work out the division first: not every small space is $0.1\\ \\mathrm{N}$.`,
    `**弹簧测力计**用来测量力：弹簧被拉得越长，指针沿刻度向下移动得越多。读数时：

1. 看**量程**，即刻度上最大的力；
2. 求**分度值**：相邻两个数字之间的力除以其间小格的数目；
3. 从上一个数字数到指针处的小格数。

刻度每隔 $1\\ \\mathrm{N}$ 标一个数字，中间分成五小格，每小格为 $0.2\\ \\mathrm{N}$：指针在 $2$ 下面第三格，读数为 $2.6\\ \\mathrm{N}$。

> **注意。** 先求分度值：小格不一定是 $0.1\\ \\mathrm{N}$。`,
  ),
  generate(rng) {
    const view = rng.cycle(balanceScales);
    const ticks = Math.round(rng.cycle(balanceReadings) / view.minor);
    const reading = n(ticks).mul(n(view.minor));
    const whole = Math.floor(reading.toNumber() + 1e-9);
    const spaces = Math.round((reading.toNumber() - whole) / view.minor);
    const tenth = n(whole).add(n(spaces).mul(n("0.1")));
    return {
      ...quantityProblem({
        prompt: t(
          "A block hangs from the spring balance in the figure. What force does the balance show?",
          "图中弹簧测力计下挂着一个物块。测力计的示数是多少？",
        ),
        answer: reading,
        unit: "N",
        mistakes: [
          {
            value: tenth,
            why: t(
              `Find the division first: one small space is ${show(view.minor)} N, not 0.1 N.`,
              `先求分度值：每小格是 ${show(view.minor)} N，不是 0.1 N。`,
            ),
          },
        ],
        solution: withCheck(
          t(
            `Between two numbers, $1\\ \\mathrm{N}$, there are ${Math.round(1 / view.minor)} small spaces, so the division is $${show(view.minor)}\\ \\mathrm{N}$. The pointer is ${spaces} space${spaces === 1 ? "" : "s"} below $${whole}$: $${whole} + ${spaces} \\times ${show(view.minor)} = ${qty(reading, "N")}$.`,
            `相邻两个数字之间为 $1\\ \\mathrm{N}$，分成 ${Math.round(1 / view.minor)} 小格，分度值为 $${show(view.minor)}\\ \\mathrm{N}$。指针在 $${whole}$ 下面第 ${spaces} 格：$${whole} + ${spaces} \\times ${show(view.minor)} = ${qty(reading, "N")}$。`,
          ),
          t(
            `The reading lies between $${whole}$ and $${whole + 1}\\ \\mathrm{N}$, within the range of $${view.max}\\ \\mathrm{N}$. ✓`,
            `读数在 $${whole}$ 和 $${whole + 1}\\ \\mathrm{N}$ 之间，没有超过量程 $${view.max}\\ \\mathrm{N}$。✓`,
          ),
        ),
      }),
      figure: fig(
        springBalance({ min: 0, ...view, reading: reading.toNumber(), load: true }),
        `A spring balance with a scale from 0 to ${view.max} N, numbered every newton, ${Math.round(1 / view.minor)} small spaces to each newton; a block hangs from its hook.`,
        `一个弹簧测力计，刻度从 0 到 ${view.max} N，每 1 N 标一个数字，每 1 N 分成 ${Math.round(1 / view.minor)} 小格；挂钩下挂着一个物块。`,
      ),
    };
  },
};

const usingBalanceBank: readonly Situation[] = [
  {
    q: t("What should be checked first, before using a spring balance?", "使用弹簧测力计前，首先应检查什么？"),
    a: t("Its range and division, and that the pointer is at zero", "量程和分度值，以及指针是否指在零刻度线"),
    wrong: [
      {
        text: t("Only that the spring is shiny", "只看弹簧是否光亮"),
        why: t("What matters is the range, the division and the zero.", "重要的是量程、分度值和零点。"),
      },
      {
        text: t("Nothing; it can be used at once", "不用检查，直接使用"),
        why: t("A pointer off zero adds an error to every reading.", "指针不在零点，每次读数都有误差。"),
      },
    ],
    reason: t(
      "Check **its range and division, and that the pointer is at zero**, adjusting it if not.",
      "检查**量程和分度值，以及指针是否指在零刻度线**，不在零点要校零。",
    ),
  },
  {
    q: t("A spring balance has a range of 0–5 N. Can it weigh a 7 N bag?", "一个弹簧测力计的量程是 0～5 N，能用它测 7 N 的袋子吗？"),
    a: t("No; a force beyond the range may damage the spring", "不能，超过量程会损坏弹簧"),
    wrong: [
      {
        text: t("Yes; read past the last mark", "能，读到最后一格以外"),
        why: t("There are no marks past the range, and the spring may be over-stretched.", "量程外没有刻度，弹簧也可能被拉坏。"),
      },
      {
        text: t("Yes, if it is pulled slowly", "能，只要慢慢拉"),
        why: t("The force is still 7 N, beyond the range.", "力仍然是 7 N，超过了量程。"),
      },
    ],
    reason: t("**No; a force beyond the range may damage the spring.**", "**不能，超过量程会损坏弹簧。**"),
  },
  {
    q: t("How should a spring balance be pulled when measuring a force?", "用弹簧测力计测力时，应怎样拉？"),
    a: t("Along the axis of its spring", "沿弹簧的轴线方向拉"),
    wrong: [
      {
        text: t("At any angle to its spring", "与弹簧成任意角度"),
        why: t("A slanting pull rubs the spring on its case and spoils the reading.", "斜拉会使弹簧与外壳摩擦，读数不准。"),
      },
      {
        text: t("Always straight down", "总是竖直向下拉"),
        why: t("It can measure in any direction, as long as the pull is along the spring.", "任何方向都能测，只要沿弹簧轴线拉。"),
      },
    ],
    reason: t("**Along the axis of its spring**, so the spring does not rub on the case.", "**沿弹簧的轴线方向拉**，使弹簧不与外壳摩擦。"),
  },
  {
    q: t("How should the eye be placed when reading a spring balance?", "读弹簧测力计的示数时，视线应怎样？"),
    a: t("Level with the pointer, square to the scale", "与指针相平，正对刻度盘"),
    wrong: [
      { text: t("Looking down from above", "从上往下看"), why: t("Looking at a slant shifts the reading.", "斜看会使读数有偏差。") },
      { text: t("Looking up from below", "从下往上看"), why: t("Looking at a slant shifts the reading.", "斜看会使读数有偏差。") },
    ],
    reason: t("**Level with the pointer, square to the scale.**", "**与指针相平，正对刻度盘。**"),
  },
  {
    q: t("What does a spring balance work by?", "弹簧测力计是根据什么原理制成的？"),
    a: t("Within its limit, a spring's stretch is proportional to the pull", "在弹性限度内，弹簧的伸长量与所受拉力成正比"),
    wrong: [
      {
        text: t("A spring's length is proportional to the pull", "弹簧的长度与拉力成正比"),
        why: t("It is the stretch, the length minus the natural length, that is proportional.", "成正比的是伸长量，即长度减去原长。"),
      },
      {
        text: t("A spring stretches by the same amount under any pull", "弹簧在任何拉力下伸长相同"),
        why: t("A larger pull stretches it more.", "拉力越大，伸长越多。"),
      },
    ],
    reason: t("**Within its limit, a spring's stretch is proportional to the pull.**", "**在弹性限度内，弹簧的伸长量与所受拉力成正比。**"),
  },
  {
    q: t(
      "A spring balance's pointer stands at 0.2 N with nothing hung on it. A block then reads 3.0 N. What is the block's weight?",
      "弹簧测力计不挂物体时指针指在 0.2 N。挂上物块后示数为 3.0 N。物块重多少？",
    ),
    a: t("2.8 N", "2.8 N"),
    wrong: [
      { text: t("3.0 N", "3.0 N"), why: t("The pointer started at 0.2 N, not at zero.", "指针起始在 0.2 N，不在零点。") },
      { text: t("3.2 N", "3.2 N"), why: t("Subtract the zero error; do not add it.", "要减去零点误差，而不是加上。") },
    ],
    reason: t("$3.0 - 0.2 =$ **2.8 N**; better, adjust the pointer to zero first.", "$3.0 - 0.2 =$ **2.8 N**；更好的做法是先校零。"),
  },
  {
    q: t("What is an elastic force?", "什么是弹力？"),
    a: t(
      "The force a body exerts when it is deformed and tends to recover its shape",
      "物体发生弹性形变时，由于要恢复原状而对接触物体产生的力",
    ),
    wrong: [
      {
        text: t("Any force a spring feels", "弹簧受到的任何力"),
        why: t("The elastic force is exerted by the deformed body, not on it.", "弹力是发生形变的物体施加的力，不是它受到的力。"),
      },
      {
        text: t("The force of gravity on a spring", "弹簧受到的重力"),
        why: t("Gravity comes from the Earth, not from a deformation.", "重力来自地球，不是来自形变。"),
      },
    ],
    reason: t(
      "**The force a body exerts when it is deformed and tends to recover its shape**: a stretched spring pulls, a bent board pushes.",
      "**物体发生弹性形变时，由于要恢复原状而对接触物体产生的力**：拉长的弹簧有拉力，压弯的木板有支持力。",
    ),
  },
  {
    q: t("Which of these is an elastic force?", "下列哪个力是弹力？"),
    a: t("The push of a table on a book lying on it", "桌面对书的支持力"),
    wrong: [
      {
        text: t("The pull of the Earth on a book", "地球对书的吸引力"),
        why: t("That is gravity, which acts without contact or deformation.", "那是重力，不需要接触和形变。"),
      },
      {
        text: t("A magnet's pull on a nail", "磁铁对铁钉的吸引力"),
        why: t("That is a magnetic force, across a gap.", "那是磁力，隔空产生。"),
      },
    ],
    reason: t(
      "The table is pressed slightly out of shape and pushes back: **the push of a table on a book lying on it**.",
      "桌面被压得发生微小形变，反过来推书：**桌面对书的支持力**。",
    ),
  },
  {
    q: t(
      "A spring balance hangs upside down, held by its hook, with a 2 N weight hung from its ring. What does it read?",
      "把弹簧测力计倒过来，手提挂钩，在吊环上挂 2 N 的物体。示数为多少？",
    ),
    a: t("More than 2 N", "大于 2 N"),
    wrong: [
      {
        text: t("Exactly 2 N", "等于 2 N"),
        why: t("The balance's own case now hangs from its spring too.", "测力计外壳本身的重量也挂在弹簧上了。"),
      },
      {
        text: t("Less than 2 N", "小于 2 N"),
        why: t("Its case adds weight to the spring; it cannot subtract.", "外壳的重量是加到弹簧上的，不会减小。"),
      },
    ],
    reason: t(
      "The spring now carries the weight and the balance's case: **more than 2 N**.",
      "弹簧同时承受物体和测力计外壳的重量：**大于 2 N**。",
    ),
  },
  {
    q: t(
      "Two people pull the two ends of a spring balance, each with 4 N. What does it read?",
      "两人分别用 4 N 的力拉弹簧测力计的两端。测力计的示数是多少？",
    ),
    a: t("4 N", "4 N"),
    wrong: [
      {
        text: t("8 N", "8 N"),
        why: t(
          "A balance always has equal pulls at its two ends, even when hung from a hook; it reads the pull at one end, not their sum.",
          "测力计两端受到的拉力总是相等的，挂在钩子上时也一样；示数是一端的拉力，而不是两个力之和。",
        ),
      },
      { text: t("0 N", "0 N"), why: t("The spring is stretched by the pull at each end.", "弹簧被两端的拉力拉长了。") },
    ],
    reason: t(
      "A balance hung on a hook also has 4 N at each end; it reads **4 N**.",
      "测力计挂在钩上称 4 N 的物体时两端也各受 4 N；示数为 **4 N**。",
    ),
  },
];

const usingSpringBalance: KnowledgePointDef = {
  id: "using-a-spring-balance",
  title: t("Using a spring balance", "使用弹簧测力计"),
  explanation: t(
    `A body pushed or pulled out of shape that springs back is **elastic**; while deformed, it exerts an **elastic force** on what deforms it: a stretched spring pulls, a pressed table pushes. Within its **limit**, a spring's **stretch** is proportional to the pull, which is how a spring balance works.

To use one: check its range and division; set the pointer to zero; pull **along the axis** of the spring; never exceed the range; read with the eye **level** with the pointer.

> **Watch out.** A balance pulled at both ends reads the pull at **one** end: $4\\ \\mathrm{N}$ at each end reads $4\\ \\mathrm{N}$.`,
    `物体受力发生形变，撤去力后能恢复原状，这种性质叫**弹性**；发生弹性形变的物体对使它形变的物体产生**弹力**：拉长的弹簧产生拉力，被压的桌面产生支持力。在**弹性限度**内，弹簧的**伸长量**与拉力成正比，弹簧测力计就是根据这个原理制成的。

使用方法：看清量程和分度值；把指针校零；沿弹簧**轴线方向**拉；所测的力不能超过量程；读数时视线与指针**相平**。

> **注意。** 两端同时拉测力计，示数等于**一端**的拉力：两端各拉 $4\\ \\mathrm{N}$，示数为 $4\\ \\mathrm{N}$。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      usingBalanceBank,
      t(
        "Zero, range, along the axis, eye level; a spring's stretch is proportional to the pull.",
        "校零、不超量程、沿轴线、视线相平；弹簧伸长量与拉力成正比。",
      ),
    ),
};

const springs = [
  { l0: 10, f1: 2, l1: 12, f2: 5 },
  { l0: 8, f1: 3, l1: 11, f2: 4 },
  { l0: 12, f1: 4, l1: 14, f2: 6 },
  { l0: 15, f1: 5, l1: 20, f2: 3 },
  { l0: 6, f1: 1, l1: 7, f2: 4 },
  { l0: 20, f1: 2, l1: 21, f2: 8 },
  { l0: 10, f1: 4, l1: 16, f2: 2 },
  { l0: 9, f1: 2, l1: 12, f2: 3 },
  { l0: 12, f1: 3, l1: 15, f2: 5 },
  { l0: 5, f1: 2, l1: 6, f2: 6 },
  { l0: 14, f1: 4, l1: 18, f2: 3 },
  { l0: 16, f1: 5, l1: 18, f2: 10 },
] as const;

const stretchAndForce: KnowledgePointDef = {
  id: "stretch-of-a-spring-middle",
  title: t("Stretch and pull", "伸长量与拉力"),
  explanation: t(
    `Within its limit, the **stretch** of a spring, its length minus its natural length, is proportional to the pull:
$$\\frac{\\Delta L_2}{\\Delta L_1} = \\frac{F_2}{F_1}.$$
A $10\\ \\mathrm{cm}$ spring that is $12\\ \\mathrm{cm}$ long under $2\\ \\mathrm{N}$ stretches $1\\ \\mathrm{cm}$ per newton; under $5\\ \\mathrm{N}$ it stretches $5\\ \\mathrm{cm}$ and is $15\\ \\mathrm{cm}$ long.

> **Watch out.** It is the stretch that is proportional to the pull, not the whole length: add the natural length back at the end.`,
    `在弹性限度内，弹簧的**伸长量**（长度减去原长）与拉力成正比：
$$\\frac{\\Delta L_2}{\\Delta L_1} = \\frac{F_2}{F_1}。$$
原长 $10\\ \\mathrm{cm}$ 的弹簧在 $2\\ \\mathrm{N}$ 拉力下长 $12\\ \\mathrm{cm}$，每牛伸长 $1\\ \\mathrm{cm}$；在 $5\\ \\mathrm{N}$ 拉力下伸长 $5\\ \\mathrm{cm}$，长 $15\\ \\mathrm{cm}$。

> **注意。** 与拉力成正比的是伸长量，不是弹簧的总长度：最后要加上原长。`,
  ),
  generate(rng) {
    const s = rng.cycle(springs);
    const per = n(s.l1 - s.l0).div(n(s.f1));
    const stretch = per.mul(n(s.f2));
    const length = stretch.add(n(s.l0));
    return quantityProblem({
      prompt: t(
        `A spring is ${s.l0} cm long with nothing on it and ${s.l1} cm long when pulled with ${s.f1} N. How long is it when pulled with ${s.f2} N, within its limit?`,
        `一根弹簧不受拉力时长 ${s.l0} cm，受到 ${s.f1} N 的拉力时长 ${s.l1} cm。在弹性限度内，受到 ${s.f2} N 的拉力时它长多少？`,
      ),
      answer: length,
      unit: "cm",
      mistakes: [
        {
          value: n(s.l1).mul(n(s.f2)).div(n(s.f1)),
          why: t("The stretch is proportional to the pull, not the whole length.", "与拉力成正比的是伸长量，不是总长度。"),
        },
        { value: stretch, why: t("That is the stretch; add the natural length to get the length.", "这是伸长量，加上原长才是长度。") },
      ],
      solution: withCheck(
        t(
          `Stretch under $${s.f1}\\ \\mathrm{N}$: $${s.l1} - ${s.l0} = ${s.l1 - s.l0}\\ \\mathrm{cm}$, so $${show(per)}\\ \\mathrm{cm}$ per newton. Under $${s.f2}\\ \\mathrm{N}$ it stretches $${show(per)} \\times ${s.f2} = ${show(stretch)}\\ \\mathrm{cm}$ and is $${s.l0} + ${show(stretch)} = ${qty(length, "cm")}$ long.`,
          `$${s.f1}\\ \\mathrm{N}$ 时伸长 $${s.l1} - ${s.l0} = ${s.l1 - s.l0}\\ \\mathrm{cm}$，每牛伸长 $${show(per)}\\ \\mathrm{cm}$。$${s.f2}\\ \\mathrm{N}$ 时伸长 $${show(per)} \\times ${s.f2} = ${show(stretch)}\\ \\mathrm{cm}$，长度为 $${s.l0} + ${show(stretch)} = ${qty(length, "cm")}$。`,
        ),
        t(
          `$\\dfrac{${show(stretch)}}{${s.l1 - s.l0}} = \\dfrac{${s.f2}}{${s.f1}}$: the stretches are in the ratio of the pulls. ✓`,
          `$\\dfrac{${show(stretch)}}{${s.l1 - s.l0}} = \\dfrac{${s.f2}}{${s.f1}}$：伸长量之比等于拉力之比。✓`,
        ),
      ),
    });
  },
};

/** springBalanceTopic teaches elastic force and reading and using a spring balance. */
export const springBalanceTopic: TopicDef = {
  id: "spring-balance-and-elastic-force",
  title: t("Elastic Force and the Spring Balance", "弹力与弹簧测力计"),
  summary: t(
    "Read a spring balance, use it correctly, and find a spring's length from the proportion of stretch to pull.",
    "读出弹簧测力计的示数，正确使用测力计，由伸长量与拉力成正比求弹簧长度。",
  ),
  strand: "mechanics",
  prerequisites: ["force-and-its-effects"],
  encompasses: [{ topic: "force-and-its-effects", weight: 0.2 }],
  intro: t(
    `Stretch a rubber band and it pulls back; press a table and it pushes back, too little to see. A body pushed out of shape that tends to spring back exerts an **elastic force**.

A spring stretches in proportion to the pull on it, which makes it a ruler for forces: the **spring balance**. Like any instrument, it has a range, a division and a right way to be used.

In this lesson we read spring balances, use them correctly, and work out how long a spring becomes under a pull.`,
    `拉伸橡皮筋，它会往回拉；压桌面，桌面也会往回推，只是形变小得看不出来。物体发生形变后要恢复原状，会产生**弹力**。

弹簧的伸长量与拉力成正比，于是弹簧可以当作测量力的"尺子"：**弹簧测力计**。像所有仪器一样，它有量程、分度值和正确的使用方法。

这节课学习读弹簧测力计、正确使用它，并计算弹簧在拉力下的长度。`,
  ),
  knowledgePoints: [readingSpringBalance, usingSpringBalance, stretchAndForce],
};

// Gravity

const masses = [
  { en: "a schoolbag", zh: "书包", m: "4", unit: "kg" },
  { en: "a bottle of water", zh: "一瓶水", m: "550", unit: "g" },
  { en: "a middle school student", zh: "一名中学生", m: "50", unit: "kg" },
  { en: "an apple", zh: "一个苹果", m: "200", unit: "g" },
  { en: "a bag of rice", zh: "一袋大米", m: "25", unit: "kg" },
  { en: "a physics textbook", zh: "一本物理课本", m: "300", unit: "g" },
  { en: "a watermelon", zh: "一个西瓜", m: "6", unit: "kg" },
  { en: "an egg", zh: "一个鸡蛋", m: "50", unit: "g" },
  { en: "a bicycle", zh: "一辆自行车", m: "15", unit: "kg" },
  { en: "a basketball", zh: "一个篮球", m: "600", unit: "g" },
] as const;

const weightFromMass: KnowledgePointDef = {
  id: "weight-from-mass-middle",
  title: t("Weight from mass", "由质量求重力"),
  explanation: t(
    `The force with which the Earth attracts a body is its **weight**, or gravity, $G$. Weight is proportional to mass:
$$G = mg, \\qquad g = 9.8\\ \\mathrm{N/kg} \\approx 10\\ \\mathrm{N/kg},$$
meaning a mass of $1\\ \\mathrm{kg}$ weighs $9.8\\ \\mathrm{N}$. The mass must be in kilograms: $200\\ \\mathrm{g} = 0.2\\ \\mathrm{kg}$ weighs $0.2 \\times 10 = 2\\ \\mathrm{N}$.

> **Watch out.** Mass in kilograms and weight in newtons are different quantities: $G = mg$, not $G = m$.`,
    `由于地球的吸引而使物体受到的力叫做**重力**，用 $G$ 表示。物体所受的重力与它的质量成正比：
$$G = mg, \\qquad g = 9.8\\ \\mathrm{N/kg} \\approx 10\\ \\mathrm{N/kg}，$$
表示质量为 $1\\ \\mathrm{kg}$ 的物体受到的重力为 $9.8\\ \\mathrm{N}$。质量要用千克作单位：$200\\ \\mathrm{g} = 0.2\\ \\mathrm{kg}$，重 $0.2 \\times 10 = 2\\ \\mathrm{N}$。

> **注意。** 质量（千克）和重力（牛）是不同的物理量：$G = mg$，而不是 $G = m$。`,
  ),
  generate(rng) {
    const b = rng.cycle(masses);
    const g = rng.cycle(["10", "9.8", "10"] as const);
    const kg = b.unit === "g" ? n(b.m).div(n(1000)) : n(b.m);
    const G = kg.mul(n(g));
    return quantityProblem({
      prompt: t(
        `What is the weight of ${b.en} of mass ${b.m} ${b.unit}? Take g = ${g} N/kg.`,
        `质量为 ${b.m} ${b.unit} 的${b.zh.replace(/^一[个瓶名袋本辆]/, "")}受到的重力是多少？g 取 ${g} N/kg。`,
      ),
      answer: G,
      unit: "N",
      mistakes: [
        ...(b.unit === "g"
          ? [{ value: n(b.m).mul(n(g)), why: t("Turn grams into kilograms before multiplying by g.", "先把克化成千克，再乘 g。") }]
          : []),
        { value: kg.div(n(g)), why: t("Multiply the mass by g; do not divide.", "质量要乘 g，不是除以 g。") },
      ],
      solution: withCheck(
        t(
          `$m = ${qty(kg, "kg")}$, so $G = mg = ${show(kg)} \\times ${g} = ${qty(G, "N")}$.`,
          `$m = ${qty(kg, "kg")}$，所以 $G = mg = ${show(kg)} \\times ${g} = ${qty(G, "N")}$。`,
        ),
        t(`$${show(G)} \\div ${g} = ${show(kg)}\\ \\mathrm{kg}$. ✓`, `$${show(G)} \\div ${g} = ${show(kg)}\\ \\mathrm{kg}$。✓`),
      ),
    });
  },
};

const weights = [
  { en: "A sack of flour", zh: "一袋面粉", G: "250", unit: "kg" },
  { en: "A box of books", zh: "一箱书", G: "120", unit: "kg" },
  { en: "A pumpkin", zh: "一个南瓜", G: "45", unit: "kg" },
  { en: "A bag of apples", zh: "一袋苹果", G: "30", unit: "kg" },
  { en: "A dumbbell", zh: "一个哑铃", G: "50", unit: "kg" },
  { en: "A small dog", zh: "一只小狗", G: "80", unit: "kg" },
  { en: "A pencil case", zh: "一个文具盒", G: "3", unit: "g" },
  { en: "A mobile phone", zh: "一部手机", G: "2", unit: "g" },
  { en: "A cup of tea", zh: "一杯茶", G: "4", unit: "g" },
  { en: "A watermelon", zh: "一个西瓜", G: "60", unit: "kg" },
  { en: "An egg", zh: "一个鸡蛋", G: "0.5", unit: "g" },
  { en: "A football", zh: "一个足球", G: "4.3", unit: "g" },
] as const;

const massFromWeight: KnowledgePointDef = {
  id: "mass-from-weight-middle",
  title: t("Mass from weight", "由重力求质量"),
  explanation: t(
    `Turning $G = mg$ round gives the mass from the weight:
$$m = \\frac{G}{g}.$$
A box weighing $120\\ \\mathrm{N}$ has a mass of $\\frac{120}{10} = 12\\ \\mathrm{kg}$. Multiply by $1000$ for grams.

> **Watch out.** Divide by $g$, and the answer comes out in kilograms.`,
    `把 $G = mg$ 变形，就能由重力求质量：
$$m = \\frac{G}{g}。$$
重 $120\\ \\mathrm{N}$ 的箱子，质量为 $\\frac{120}{10} = 12\\ \\mathrm{kg}$。要化成克，再乘以 $1000$。

> **注意。** 要除以 $g$，结果的单位是千克。`,
  ),
  generate(rng) {
    const b = rng.cycle(weights);
    const kg = n(b.G).div(n(10));
    const answer = b.unit === "g" ? kg.mul(n(1000)) : kg;
    return quantityProblem({
      prompt: t(
        `${b.en} weighs ${b.G} N. What is its mass, in ${b.unit === "g" ? "grams" : "kilograms"}? Take g = 10 N/kg.`,
        `${b.zh}重 ${b.G} N。它的质量是多少${b.unit === "g" ? "克" : "千克"}？g 取 10 N/kg。`,
      ),
      answer,
      unit: b.unit,
      mistakes: [
        { value: n(b.G).mul(n(10)), unit: "kg", why: t("Divide the weight by g; do not multiply.", "重力要除以 g，不是乘 g。") },
        ...(b.unit === "g"
          ? [{ value: kg, unit: "g", why: t("G/g gives kilograms; turn them into grams.", "G/g 得到的是千克，要化成克。") }]
          : []),
      ],
      solution: withCheck(
        t(
          `$m = \\dfrac{G}{g} = \\dfrac{${b.G}}{10} = ${qty(kg, "kg")}${b.unit === "g" ? ` = ${qty(answer, "g")}` : ""}$.`,
          `$m = \\dfrac{G}{g} = \\dfrac{${b.G}}{10} = ${qty(kg, "kg")}${b.unit === "g" ? ` = ${qty(answer, "g")}` : ""}$。`,
        ),
        t(`$${show(kg)} \\times 10 = ${b.G}\\ \\mathrm{N}$. ✓`, `$${show(kg)} \\times 10 = ${b.G}\\ \\mathrm{N}$。✓`),
      ),
    });
  },
};

const gravityBank: readonly Situation[] = [
  {
    q: t("Which way does gravity act on a body?", "重力的方向是怎样的？"),
    a: t("Vertically downwards", "竖直向下"),
    wrong: [
      {
        text: t("At right angles to the surface it stands on", "垂直于物体所在的表面"),
        why: t("On a slope, that is not vertical; gravity always points vertically down.", "在斜面上那不是竖直方向；重力总是竖直向下。"),
      },
      {
        text: t("In the direction the body moves", "沿物体运动的方向"),
        why: t("A ball thrown upwards still has gravity acting down on it.", "向上抛出的球受到的重力仍然向下。"),
      },
    ],
    reason: t("Gravity always acts **vertically downwards**, towards the centre of the Earth.", "重力的方向总是**竖直向下**，指向地心。"),
  },
  {
    q: t(
      "A builder uses a weight on a string to check that a wall is upright. What does it use?",
      "建筑工人用细线挂重物检查墙是否竖直。这利用了什么？",
    ),
    a: t("Gravity always acts vertically downwards", "重力的方向总是竖直向下"),
    wrong: [
      {
        text: t("Gravity is proportional to mass", "重力与质量成正比"),
        why: t("The plumb line shows a direction, not a size.", "重垂线显示的是方向，不是大小。"),
      },
      {
        text: t("Force is mutual", "力的作用是相互的"),
        why: t("The plumb line hangs along the direction of gravity.", "重垂线沿重力方向下垂。"),
      },
    ],
    reason: t(
      "A plumb line hangs along gravity: **gravity always acts vertically downwards**.",
      "重垂线沿重力方向下垂：**重力的方向总是竖直向下**。",
    ),
  },
  {
    q: t("Where is the centre of gravity of a uniform ball?", "质地均匀的球的重心在哪里？"),
    a: t("At its centre", "在球心"),
    wrong: [
      {
        text: t("At its lowest point", "在最低点"),
        why: t("For a uniform regular body the centre of gravity is its geometric centre.", "质地均匀、外形规则的物体，重心在几何中心。"),
      },
      {
        text: t("On its surface", "在球面上"),
        why: t("The weight of all its parts acts as if at the centre.", "各部分的重力等效于作用在球心。"),
      },
    ],
    reason: t(
      "For a uniform, regular body it is the geometric centre: **at its centre**.",
      "质地均匀、外形规则的物体，重心在几何中心：**在球心**。",
    ),
  },
  {
    q: t("Why is a racing car built low, and a tumbler toy weighted at the bottom?", "赛车为什么做得很低，不倒翁为什么底部很重？"),
    a: t("A lower centre of gravity makes a body more stable", "重心越低，物体越稳定"),
    wrong: [
      { text: t("To make them lighter", "为了减轻重量"), why: t("Weighting the bottom adds weight.", "底部加重反而增加了重量。") },
      {
        text: t("To reduce friction", "为了减小摩擦"),
        why: t("The aim is stability, by lowering the centre of gravity.", "目的是降低重心、增加稳定性。"),
      },
    ],
    reason: t("**A lower centre of gravity makes a body more stable.**", "**重心越低，物体越稳定。**"),
  },
  {
    q: t(
      "An astronaut weighs 600 N on the Earth. On the Moon, where g is about a sixth, what is her mass?",
      "航天员在地球上重 600 N。在 g 约为地球六分之一的月球上，她的质量是多少？",
    ),
    a: t("Still 60 kg", "仍为 60 kg"),
    wrong: [
      {
        text: t("10 kg", "10 kg"),
        why: t("Her weight falls to 100 N, but her mass does not change.", "她的重力减小到 100 N，但质量不变。"),
      },
      {
        text: t("100 kg", "100 kg"),
        why: t("100 N is her weight on the Moon; her mass stays 60 kg.", "100 N 是她在月球上的重力，质量仍为 60 kg。"),
      },
    ],
    reason: t(
      "Mass does not depend on place: **still 60 kg**; her weight there is about $100\\ \\mathrm{N}$.",
      "质量不随位置变化：**仍为 60 kg**；她在月球上的重力约为 $100\\ \\mathrm{N}$。",
    ),
  },
  {
    q: t("What exerts the force of gravity on a book on a desk?", "课桌上的书受到的重力是谁施加的？"),
    a: t("The Earth", "地球"),
    wrong: [
      {
        text: t("The desk", "课桌"),
        why: t("The desk pushes the book up; gravity comes from the Earth.", "课桌对书有向上的支持力，重力来自地球。"),
      },
      { text: t("The book itself", "书本身"), why: t("A body cannot exert a force on itself.", "物体不能对自身施力。") },
    ],
    reason: t("Gravity is the pull of **the Earth**.", "重力是**地球**的吸引。"),
  },
  {
    q: t("A ball is thrown upwards. While it rises, is it acted on by gravity?", "向上抛出的球在上升过程中是否受重力？"),
    a: t("Yes, vertically downwards", "受，方向竖直向下"),
    wrong: [
      {
        text: t("No, not while it rises", "上升时不受重力"),
        why: t("Gravity acts on every body near the Earth, moving or not.", "地球附近的一切物体都受重力，不论是否运动。"),
      },
      {
        text: t("Yes, upwards", "受，方向向上"),
        why: t("Gravity always points down; that is why the ball slows.", "重力总是向下，所以球上升越来越慢。"),
      },
    ],
    reason: t(
      "Every body near the Earth is pulled down: **yes, vertically downwards**.",
      "地球附近的一切物体都受重力：**受，方向竖直向下**。",
    ),
  },
  {
    q: t("What does g = 9.8 N/kg mean?", "g = 9.8 N/kg 的物理意义是什么？"),
    a: t("A body of mass 1 kg weighs 9.8 N", "质量为 1 kg 的物体受到的重力是 9.8 N"),
    wrong: [
      {
        text: t("1 kg equals 9.8 N", "1 kg 等于 9.8 N"),
        why: t("Mass and weight are different quantities and cannot be equal.", "质量和重力是不同的物理量，不能相等。"),
      },
      {
        text: t("A body falls 9.8 m in each second", "物体每秒下落 9.8 m"),
        why: t("g here is weight per kilogram, not a distance.", "这里的 g 是每千克的重力，不是距离。"),
      },
    ],
    reason: t(
      "$g$ is weight per kilogram: **a body of mass 1 kg weighs 9.8 N**.",
      "$g$ 是每千克物体的重力：**质量为 1 kg 的物体受到的重力是 9.8 N**。",
    ),
  },
  {
    q: t(
      "A graph of weight G against mass m for several bodies is drawn. What shape is it?",
      "以质量 m 为横轴、重力 G 为纵轴，画出几个物体的图像。图像是什么形状？",
    ),
    a: t("A straight line through the origin", "过原点的直线"),
    wrong: [
      { text: t("A horizontal line", "水平直线"), why: t("Weight grows with mass.", "重力随质量增大。") },
      {
        text: t("A curve that flattens", "逐渐变平的曲线"),
        why: t("G = mg: weight is proportional to mass.", "G = mg：重力与质量成正比。"),
      },
    ],
    reason: t("$G = mg$ is a proportion: **a straight line through the origin**.", "$G = mg$ 表示正比关系：**过原点的直线**。"),
  },
  {
    q: t("Where is the centre of gravity of a uniform thin square plate?", "质地均匀的正方形薄板的重心在哪里？"),
    a: t("Where its diagonals cross", "两条对角线的交点"),
    wrong: [
      { text: t("At one corner", "某一个角上"), why: t("A uniform plate balances at its geometric centre.", "均匀薄板的重心在几何中心。") },
      {
        text: t("At the middle of one side", "某一边的中点"),
        why: t("The centre of the square is where the diagonals cross.", "正方形的中心是对角线的交点。"),
      },
    ],
    reason: t("Its geometric centre is **where its diagonals cross**.", "它的几何中心是**两条对角线的交点**。"),
  },
];

const directionOfGravity: KnowledgePointDef = {
  id: "direction-and-centre-of-gravity",
  title: t("Direction and centre of gravity", "重力的方向和重心"),
  explanation: t(
    `Gravity is exerted by the **Earth** on every body near it, moving or not, and always points **vertically downwards**: a plumb line hangs that way, which builders use to check walls are upright.

Gravity acts on every part of a body, but its effect is as if it all acted at one point, the **centre of gravity**. A uniform body of regular shape has its centre of gravity at its geometric centre: a ball's centre, a square plate's crossing diagonals. The lower the centre of gravity, the more stable the body.

> **Watch out.** "Vertically downwards" is not "at right angles to the surface": on a slope they differ.`,
    `重力是**地球**对它附近一切物体的吸引，不论物体是否运动；重力的方向总是**竖直向下**。重垂线就沿这个方向下垂，建筑工人用它检查墙是否竖直。

重力作用在物体的各个部分，但效果如同作用在一点上，这一点叫做**重心**。质地均匀、外形规则的物体，重心在它的几何中心：球的球心，正方形薄板对角线的交点。重心越低，物体越稳定。

> **注意。** "竖直向下"不是"垂直于表面向下"：在斜面上两者不同。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      gravityBank,
      t(
        "Gravity: from the Earth, vertically down, G = mg, acting at the centre of gravity.",
        "重力：来自地球，竖直向下，G = mg，作用在重心。",
      ),
    ),
};

/** gravityMiddle teaches weight as G = mg, its direction and the centre of gravity. */
export const gravityMiddle: TopicDef = {
  id: "gravity-middle",
  title: t("Gravity", "重力"),
  summary: t(
    "Find weight from mass and mass from weight with G = mg, and use the direction of gravity and the centre of gravity.",
    "用 G = mg 由质量求重力、由重力求质量，运用重力的方向和重心。",
  ),
  strand: "mechanics",
  prerequisites: ["spring-balance-and-elastic-force", "mass-and-the-balance"],
  encompasses: [{ topic: "mass-and-the-balance", weight: 0.2 }],
  intro: t(
    `Let go of anything and it falls: the Earth pulls every body near it. This pull is **gravity**, or the body's **weight**, and a spring balance measures it in newtons.

Hang $1$, $2$, then $3$ identical masses on a balance and the readings rise in proportion: weight is proportional to mass, $G = mg$, with $g \\approx 9.8\\ \\mathrm{N/kg}$. Gravity points straight down, and acts as if at one point of the body.

In this lesson we find weights from masses and masses from weights, and use the direction and centre of gravity.`,
    `松开手，东西就会落下：地球吸引它附近的一切物体。这个力叫做**重力**，可以用弹簧测力计以牛为单位测量。

在测力计上依次挂 $1$、$2$、$3$ 个相同的钩码，示数成正比增大：重力与质量成正比，$G = mg$，$g \\approx 9.8\\ \\mathrm{N/kg}$。重力竖直向下，效果如同作用在物体的一点上。

这节课由质量求重力、由重力求质量，并运用重力的方向和重心。`,
  ),
  knowledgePoints: [weightFromMass, massFromWeight, directionOfGravity],
};

// Friction

const frictionPulls = [
  { en: "a wooden block", zh: "木块", f: "2.4", more: "3.5" },
  { en: "a box", zh: "箱子", f: "12", more: "18" },
  { en: "a brick", zh: "砖块", f: "6.5", more: "9" },
  { en: "a desk", zh: "课桌", f: "40", more: "55" },
  { en: "a sled", zh: "雪橇", f: "15", more: "25" },
  { en: "a wooden block", zh: "木块", f: "1.8", more: "3" },
  { en: "a crate", zh: "木箱", f: "120", more: "150" },
  { en: "a book", zh: "书", f: "0.8", more: "1.5" },
] as const;

const steadyPull: KnowledgePointDef = {
  id: "friction-from-a-steady-pull",
  title: t("Friction from a steady pull", "匀速拉动时的摩擦力"),
  explanation: t(
    `To measure sliding friction, pull a body along a level surface with a spring balance held level, at a **steady speed**: then the pull and the friction balance, and the balance reads the friction.

Sliding friction depends only on the **pressing force** and the **roughness** of the surfaces. Pulling harder, so that the body speeds up, does not change the friction: it stays what it was, and the extra pull speeds the body up.

> **Watch out.** Only a steady speed makes the reading equal the friction; once the pull grows, the friction does not grow with it.`,
    `测量滑动摩擦力时，用水平放置的弹簧测力计拉物体在水平面上做**匀速直线运动**：这时拉力与摩擦力平衡，测力计的示数等于摩擦力。

滑动摩擦力只与**压力**和接触面的**粗糙程度**有关。用更大的力拉，使物体加速，摩擦力不变：仍是原来的大小，多出的拉力使物体加速。

> **注意。** 只有匀速时示数才等于摩擦力；拉力增大，摩擦力并不随之增大。`,
  ),
  generate(rng) {
    const p = rng.cycle(frictionPulls);
    const harder = rng.cycle([false, true, true]);
    if (!harder)
      return quantityProblem({
        prompt: t(
          `A spring balance held level pulls ${p.en} along a level floor at a steady speed, reading ${p.f} N. What is the sliding friction on it?`,
          `用水平放置的弹簧测力计拉着${p.zh}在水平地面上做匀速直线运动，示数为 ${p.f} N。${p.zh}受到的滑动摩擦力是多少？`,
        ),
        answer: n(p.f),
        unit: "N",
        mistakes: [{ value: n(0), why: t("The body slides along the floor, so friction acts on it.", "物体在地面上滑动，受到摩擦力。") }],
        solution: withCheck(
          t(
            `At a steady speed the pull and the friction balance: $f = F = ${qty(n(p.f), "N")}$.`,
            `匀速运动时拉力与摩擦力平衡：$f = F = ${qty(n(p.f), "N")}$。`,
          ),
          t("The friction points backwards, opposite to the pull, and is equal to it. ✓", "摩擦力方向向后，与拉力相反，大小相等。✓"),
        ),
      });
    return quantityProblem({
      prompt: t(
        `${cap(p.en)} slides at a steady speed along a level floor when pulled with ${p.f} N. The pull is raised to ${p.more} N, and it speeds up. What is the sliding friction on it now?`,
        `用 ${p.f} N 的水平拉力拉${p.zh}，它在水平地面上做匀速直线运动。拉力增大到 ${p.more} N 后，它加速运动。这时它受到的滑动摩擦力是多少？`,
      ),
      answer: n(p.f),
      unit: "N",
      mistakes: [
        {
          value: n(p.more),
          why: t(
            "Friction does not follow the pull: it depends on the pressing force and the roughness, which have not changed.",
            "摩擦力不随拉力变化：它取决于压力和粗糙程度，二者都没变。",
          ),
        },
        {
          value: n(p.more).sub(n(p.f)),
          why: t("That is the extra pull that speeds it up; the friction is unchanged.", "这是使它加速的那部分拉力；摩擦力不变。"),
        },
      ],
      solution: withCheck(
        t(
          `At the steady speed, $f = ${qty(n(p.f), "N")}$. The pressing force and the roughness are unchanged, so the friction stays $${qty(n(p.f), "N")}$; the pull of $${p.more}\\ \\mathrm{N}$ is now larger, which is why it speeds up.`,
          `匀速时 $f = ${qty(n(p.f), "N")}$。压力和接触面粗糙程度都没变，摩擦力仍为 $${qty(n(p.f), "N")}$；拉力 $${p.more}\\ \\mathrm{N}$ 大于摩擦力，所以物体加速。`,
        ),
        t(
          `$${p.more} > ${p.f}$: the pull exceeds the friction, matching the speeding up. ✓`,
          `$${p.more} > ${p.f}$：拉力大于摩擦力，与加速运动相符。✓`,
        ),
      ),
    });
  },
};

const factorsBank: readonly Situation[] = [
  {
    q: t(
      "A block is pulled steadily on a board, then again with a weight on top. How does the sliding friction change?",
      "在木板上匀速拉动木块，再在木块上加一个砝码匀速拉动。滑动摩擦力怎样变化？",
    ),
    a: t("It grows, because the pressing force grows", "增大，因为压力增大"),
    wrong: [
      { text: t("It stays the same", "不变"), why: t("The weight presses the surfaces harder together.", "砝码使接触面压得更紧。") },
      { text: t("It falls", "减小"), why: t("A larger pressing force gives a larger friction.", "压力越大，摩擦力越大。") },
    ],
    reason: t("**It grows, because the pressing force grows.**", "**增大，因为压力增大。**"),
  },
  {
    q: t(
      "A block is pulled steadily on wood, then on a towel laid on the wood. How does the sliding friction change?",
      "在木板上匀速拉动木块，再在木板上铺毛巾后匀速拉动。滑动摩擦力怎样变化？",
    ),
    a: t("It grows, because the surface is rougher", "增大，因为接触面更粗糙"),
    wrong: [
      { text: t("It stays the same", "不变"), why: t("The towel is rougher than the wood.", "毛巾比木板粗糙。") },
      { text: t("It falls", "减小"), why: t("A rougher surface gives more friction.", "接触面越粗糙，摩擦力越大。") },
    ],
    reason: t("**It grows, because the surface is rougher.**", "**增大，因为接触面更粗糙。**"),
  },
  {
    q: t(
      "A brick slides on its wide face, then on its narrow side, on the same floor. How does the sliding friction change?",
      "砖块先平放、再侧放在同一地面上滑动。滑动摩擦力怎样变化？",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      {
        text: t("It grows on the wide face", "平放时更大"),
        why: t("Sliding friction does not depend on the area of contact.", "滑动摩擦力与接触面积无关。"),
      },
      {
        text: t("It grows on the narrow side", "侧放时更大"),
        why: t("The pressing force and the roughness are the same.", "压力和粗糙程度都相同。"),
      },
    ],
    reason: t(
      "Same pressing force, same surfaces; area does not matter: **it stays the same**.",
      "压力和接触面都相同，与面积无关：**不变**。",
    ),
  },
  {
    q: t(
      "A block is pulled at a steady 1 cm/s, then at a steady 5 cm/s. How does the sliding friction change?",
      "分别以 1 cm/s 和 5 cm/s 的速度匀速拉动木块。滑动摩擦力怎样变化？",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      {
        text: t("It grows at the higher speed", "速度大时更大"),
        why: t("Sliding friction does not depend on speed.", "滑动摩擦力与速度无关。"),
      },
      {
        text: t("It falls at the higher speed", "速度大时更小"),
        why: t("Sliding friction does not depend on speed.", "滑动摩擦力与速度无关。"),
      },
    ],
    reason: t("Speed does not enter: **it stays the same**.", "与速度无关：**不变**。"),
  },
  {
    q: t("In the friction experiment, why must the block be pulled at a steady speed?", "在探究摩擦力的实验中，为什么要匀速拉动木块？"),
    a: t("Then the pull balances the friction, so the reading equals it", "这时拉力与摩擦力平衡，示数等于摩擦力"),
    wrong: [
      {
        text: t("So the block does not get hot", "防止木块发热"),
        why: t("The point is that balanced forces are equal.", "关键在于平衡力大小相等。"),
      },
      {
        text: t("Because friction changes with speed", "因为摩擦力随速度变化"),
        why: t("Friction does not depend on speed; a steady speed makes the forces balance.", "摩擦力与速度无关；匀速是为了使二力平衡。"),
      },
    ],
    reason: t("**Then the pull balances the friction, so the reading equals it.**", "**这时拉力与摩擦力平衡，示数等于摩擦力。**"),
  },
  {
    q: t("Which way does the sliding friction on a body point?", "物体受到的滑动摩擦力的方向是怎样的？"),
    a: t("Opposite to its motion relative to the surface", "与它相对于接触面运动的方向相反"),
    wrong: [
      {
        text: t("Always backwards, opposite to the pull", "总是与拉力相反"),
        why: t("It opposes the sliding, which is not always opposite to a pull.", "它阻碍相对滑动，不一定与拉力相反。"),
      },
      { text: t("In the direction of its motion", "与运动方向相同"), why: t("Friction hinders sliding.", "摩擦力阻碍相对滑动。") },
    ],
    reason: t(
      "Friction hinders sliding: **opposite to its motion relative to the surface**.",
      "摩擦力阻碍相对运动：**与它相对于接触面运动的方向相反**。",
    ),
  },
  {
    q: t("Which pair of factors decides the size of sliding friction?", "滑动摩擦力的大小由哪两个因素决定？"),
    a: t("The pressing force and the roughness of the surfaces", "压力大小和接触面的粗糙程度"),
    wrong: [
      {
        text: t("The area of contact and the speed", "接触面积和速度"),
        why: t("Neither area nor speed changes sliding friction.", "接触面积和速度都不影响滑动摩擦力。"),
      },
      {
        text: t("The pull and the speed", "拉力和速度"),
        why: t("The pull does not set the friction; at a steady speed it only equals it.", "拉力不决定摩擦力，匀速时只是与它相等。"),
      },
    ],
    reason: t("**The pressing force and the roughness of the surfaces.**", "**压力大小和接触面的粗糙程度。**"),
  },
  {
    q: t("Why does a ball roll much further than a block of the same weight slides?", "为什么球滚动的距离比同样重的木块滑动的距离远得多？"),
    a: t("Rolling friction is much smaller than sliding friction", "滚动摩擦比滑动摩擦小得多"),
    wrong: [
      {
        text: t("A ball has no friction at all", "球不受摩擦力"),
        why: t("A rolling ball does slow and stop: there is rolling friction.", "滚动的球也会慢下来停住：有滚动摩擦。"),
      },
      {
        text: t("A ball is lighter", "球更轻"),
        why: t("They weigh the same; the kind of friction differs.", "它们一样重，不同的是摩擦的种类。"),
      },
    ],
    reason: t("**Rolling friction is much smaller than sliding friction.**", "**滚动摩擦比滑动摩擦小得多。**"),
  },
  {
    q: t(
      "A block is pressed harder onto the same board and pulled at a steady speed. What changes in the balance's reading?",
      "把木块更用力地压在同一木板上匀速拉动。测力计的示数怎样变化？",
    ),
    a: t("It grows", "变大"),
    wrong: [
      {
        text: t("It stays the same", "不变"),
        why: t("More pressing force means more friction, which the reading equals.", "压力增大，摩擦力增大，示数等于摩擦力。"),
      },
      { text: t("It falls", "变小"), why: t("Pressing harder increases the friction.", "压得越紧摩擦力越大。") },
    ],
    reason: t("More pressing force, more friction: the reading **grows**.", "压力增大，摩擦力增大：示数**变大**。"),
  },
  {
    q: t("When does a still body on a level floor feel static friction?", "静止在水平地面上的物体什么时候受到静摩擦力？"),
    a: t("When something tries to slide it but it does not move", "当有力要使它滑动而它没动时"),
    wrong: [
      {
        text: t("Always, whenever it rests on the floor", "只要放在地面上就有"),
        why: t("With no sideways push there is nothing for friction to oppose.", "没有水平方向的推力，就没有要阻碍的趋势。"),
      },
      {
        text: t("Never; still bodies feel no friction", "静止的物体不受摩擦力"),
        why: t("A pushed box that does not move is held by static friction.", "推而不动的箱子受到静摩擦力。"),
      },
    ],
    reason: t(
      "Static friction opposes a tendency to slide: **when something tries to slide it but it does not move**.",
      "静摩擦力阻碍相对运动的趋势：**当有力要使它滑动而它没动时**。",
    ),
  },
];

const frictionFactors: KnowledgePointDef = {
  id: "what-sliding-friction-depends-on",
  title: t("What sliding friction depends on", "影响滑动摩擦力的因素"),
  explanation: t(
    `**Sliding friction** acts on a body sliding over another, opposite to its motion relative to the surface. Experiments with a block pulled steadily by a spring balance show it depends on two things:

- the **pressing force**: the harder the surfaces press together, the more friction;
- the **roughness** of the surfaces: the rougher, the more friction.

It does **not** depend on the area of contact or on the speed. Rolling friction is much smaller than sliding friction; a body pushed but not moving is held by **static friction**.

> **Watch out.** The pull is not a cause of friction: a pull at a steady speed only equals it.`,
    `一个物体在另一个物体表面滑动时，受到阻碍它相对运动的力，叫做**滑动摩擦力**，方向与相对运动方向相反。用弹簧测力计匀速拉木块的实验表明，它与两个因素有关：

- **压力**：接触面压得越紧，摩擦力越大；
- 接触面的**粗糙程度**：越粗糙，摩擦力越大。

它与接触面积和速度**无关**。滚动摩擦比滑动摩擦小得多；推而未动的物体受到**静摩擦力**。

> **注意。** 拉力不决定摩擦力：匀速时拉力只是与摩擦力相等。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      factorsBank,
      t("Pressing force and roughness decide sliding friction; area and speed do not.", "压力和粗糙程度决定滑动摩擦力，面积和速度不影响。"),
    ),
};

const frictionCats = {
  more: {
    name: t("to increase friction", "增大摩擦"),
    not: t(
      "This makes surfaces grip better: more pressing force, rougher surfaces, or sliding instead of rolling.",
      "这是让接触面更不易滑动：增大压力、使接触面更粗糙，或变滚动为滑动。",
    ),
  },
  less: {
    name: t("to reduce friction", "减小摩擦"),
    not: t(
      "This lets surfaces slip: smoother, separated by oil or air, or rolling instead of sliding.",
      "这是让接触面更容易滑动：更光滑、用油或空气隔开，或变滑动为滚动。",
    ),
  },
} as const;

const frictionCases: readonly Case<keyof typeof frictionCats>[] = [
  {
    q: t("Car tyres have deep treads. Why?", "汽车轮胎上有很深的花纹。目的是什么？"),
    k: "more",
    reason: t("A rougher surface grips the road: **to increase friction**.", "接触面更粗糙，抓地更牢：**增大摩擦**。"),
  },
  {
    q: t("Wheels turn on ball bearings. Why?", "车轮的轴上装有滚珠轴承。目的是什么？"),
    k: "less",
    reason: t("Rolling replaces sliding: **to reduce friction**.", "变滑动为滚动：**减小摩擦**。"),
  },
  {
    q: t("Oil is put on a bicycle chain. Why?", "给自行车链条加润滑油。目的是什么？"),
    k: "less",
    reason: t("The oil separates the surfaces: **to reduce friction**.", "油使接触面分离：**减小摩擦**。"),
  },
  {
    q: t("A gymnast rubs magnesium powder on her hands. Why?", "体操运动员在手上涂镁粉。目的是什么？"),
    k: "more",
    reason: t("Rougher, drier hands grip the bar: **to increase friction**.", "手更粗糙干燥，抓杠更牢：**增大摩擦**。"),
  },
  {
    q: t("A cyclist squeezes the brakes harder to stop sooner. Why does it work?", "骑车人用力捏闸，车停得更快。这是为了什么？"),
    k: "more",
    reason: t("More pressing force on the rim: **to increase friction**.", "增大闸皮对车圈的压力：**增大摩擦**。"),
  },
  {
    q: t("A hovercraft rides on a cushion of air. Why?", "气垫船靠一层空气垫托起。目的是什么？"),
    k: "less",
    reason: t("The air separates the hull from the water: **to reduce friction**.", "空气使船体与水面分离：**减小摩擦**。"),
  },
  {
    q: t("Sand is spread on an icy road. Why?", "在结冰的路面上撒沙子。目的是什么？"),
    k: "more",
    reason: t("A rougher surface: **to increase friction**.", "使路面更粗糙：**增大摩擦**。"),
  },
  {
    q: t("A heavy wardrobe is moved on rollers. Why?", "搬运沉重的衣柜时在下面垫上圆木。目的是什么？"),
    k: "less",
    reason: t("Rolling replaces sliding: **to reduce friction**.", "变滑动为滚动：**减小摩擦**。"),
  },
  {
    q: t("Sports shoes have rubber soles with patterns. Why?", "运动鞋的鞋底是带花纹的橡胶。目的是什么？"),
    k: "more",
    reason: t("Rougher soles grip the ground: **to increase friction**.", "鞋底更粗糙，抓地更牢：**增大摩擦**。"),
  },
  {
    q: t("A drawer that sticks is rubbed with candle wax. Why?", "抽屉拉不动，在滑道上涂些蜡。目的是什么？"),
    k: "less",
    reason: t("Smoother surfaces: **to reduce friction**.", "使接触面更光滑：**减小摩擦**。"),
  },
  {
    q: t("A bottle cap has ridges around its edge. Why?", "瓶盖的边缘有一道道竖纹。目的是什么？"),
    k: "more",
    reason: t("A rougher edge for the fingers: **to increase friction**.", "边缘更粗糙，手指拧得住：**增大摩擦**。"),
  },
  {
    q: t("The bottom of a skate is a polished steel blade. Why?", "冰刀是磨得光亮的钢刀。目的是什么？"),
    k: "less",
    reason: t("A smooth blade slides easily: **to reduce friction**.", "光滑的冰刀容易滑行：**减小摩擦**。"),
  },
];

const increaseOrReduceFriction: KnowledgePointDef = {
  id: "increase-or-reduce-friction",
  title: t("Increasing or reducing friction", "增大或减小摩擦"),
  explanation: t(
    `Friction is useful where we need grip and a nuisance where it wastes effort and wears parts.

- To **increase** it: press harder (squeeze the brakes), make the surfaces rougher (treads, sand, magnesium powder), or slide instead of roll (lock the wheels).
- To **reduce** it: make the surfaces smoother (polish, wax), separate them (oil, an air cushion), or roll instead of slide (bearings, rollers).

> **Watch out.** Patterns and ridges make a surface rougher, which increases friction; bearings make parts roll, which reduces it.`,
    `需要防滑时摩擦是有益的，浪费能量、磨损机件时摩擦是有害的。

- **增大**摩擦：增大压力（用力捏闸），使接触面更粗糙（花纹、撒沙子、涂镁粉），变滚动为滑动（刹住车轮）。
- **减小**摩擦：使接触面更光滑（打磨、涂蜡），使接触面分离（加润滑油、气垫），变滑动为滚动（轴承、垫圆木）。

> **注意。** 花纹和竖纹使接触面更粗糙，增大摩擦；轴承使机件滚动，减小摩擦。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      frictionCats,
      frictionCases,
      t(
        "Grip, roughness and pressing force increase friction; smoothness, separation and rolling reduce it.",
        "压力大、粗糙增大摩擦；光滑、分离、滚动减小摩擦。",
      ),
    ),
};

/** frictionMiddle teaches sliding friction, what it depends on, and increasing or reducing it. */
export const frictionMiddle: TopicDef = {
  id: "friction-middle",
  title: t("Friction: Measuring It and Changing It", "摩擦力的测量与增减"),
  summary: t(
    "Find sliding friction from a steady pull, name what it depends on, and tell ways of increasing friction from ways of reducing it.",
    "由匀速拉动求滑动摩擦力，说出影响它的因素，区分增大和减小摩擦的方法。",
  ),
  strand: "mechanics",
  prerequisites: ["spring-balance-and-elastic-force"],
  encompasses: [{ topic: "spring-balance-and-elastic-force", weight: 0.2 }],
  intro: t(
    `Push a book across a table and it soon stops; try to walk on ice and your feet slip away. Both are about **friction**, the force that acts where surfaces rub against each other.

How big is it, and what makes it bigger? Pull a block steadily with a spring balance, change one thing at a time, and the reading tells you.

In this lesson we measure sliding friction, find what it depends on, and see how people make it larger or smaller.`,
    `把书推过桌面，它很快就停下来；在冰上走路，脚会打滑。这两件事都与**摩擦力**有关，它产生于相互接触、相互摩擦的表面之间。

摩擦力有多大，什么使它变大？用弹簧测力计匀速拉木块，每次只改变一个因素，示数就会告诉你答案。

这节课测量滑动摩擦力，找出影响它的因素，并了解人们怎样增大或减小摩擦。`,
  ),
  knowledgePoints: [steadyPull, frictionFactors, increaseOrReduceFriction],
};

// Newton's first law and inertia

const slopeBank: readonly Situation[] = [
  {
    q: t(
      "In the slope-and-cart experiment, why is the cart released from the same height each time?",
      "在斜面小车实验中，为什么每次都让小车从斜面同一高度由静止滑下？",
    ),
    a: t("So it reaches the level surface at the same speed", "使小车到达水平面时的速度相同"),
    wrong: [
      {
        text: t("So it travels the same distance", "使小车运动的距离相同"),
        why: t("The distance is what is measured; the starting speed is kept the same.", "距离是要测量的量；保持相同的是初速度。"),
      },
      {
        text: t("So the friction is the same", "使摩擦力相同"),
        why: t(
          "Friction is changed on purpose by the surfaces: cloth, cotton, wood.",
          "摩擦力是通过换不同表面有意改变的：毛巾、棉布、木板。",
        ),
      },
    ],
    reason: t(
      "Only the surface should change: **so it reaches the level surface at the same speed**.",
      "只改变水平面的材料：**使小车到达水平面时的速度相同**。",
    ),
  },
  {
    q: t(
      "The cart goes furthest on smooth wood, less far on cotton, least far on a towel. What does this show?",
      "小车在木板上运动得最远，棉布上较近，毛巾上最近。这说明什么？",
    ),
    a: t("The smaller the resistance, the more slowly its speed falls", "阻力越小，速度减小得越慢"),
    wrong: [
      {
        text: t("A smooth surface pushes the cart forwards", "光滑表面推动小车前进"),
        why: t("No surface pushes it forwards; a smoother one only hinders it less.", "没有表面推它前进，光滑的表面只是阻碍得少。"),
      },
      {
        text: t("The cart needs a force to keep moving", "小车需要力来维持运动"),
        why: t("Less force against it lets it go further, not less.", "阻力越小它走得越远，而不是越近。"),
      },
    ],
    reason: t(
      "Less resistance, longer distance: **the smaller the resistance, the more slowly its speed falls**.",
      "阻力越小，运动越远：**阻力越小，速度减小得越慢**。",
    ),
  },
  {
    q: t(
      "What would the cart do on a perfectly smooth level surface, with no resistance at all?",
      "如果水平面绝对光滑、小车不受阻力，它将怎样运动？",
    ),
    a: t("Move on forever in a straight line at a steady speed", "以恒定的速度永远运动下去"),
    wrong: [
      { text: t("Slow down and stop", "慢慢停下来"), why: t("Nothing would slow it.", "没有任何东西使它减速。") },
      { text: t("Speed up", "越来越快"), why: t("No force pushes it forwards either.", "也没有力推动它向前。") },
    ],
    reason: t(
      "With nothing to slow it, it would **move on forever in a straight line at a steady speed**.",
      "没有东西使它减速，它将**以恒定的速度永远运动下去**。",
    ),
  },
  {
    q: t("Can Newton's first law be checked directly by experiment?", "牛顿第一定律能用实验直接验证吗？"),
    a: t(
      "No; it is reasoned from experiments, since no body is free of all forces",
      "不能，它是在实验基础上推理得出的，因为不受力的物体不存在",
    ),
    wrong: [
      {
        text: t("Yes, with a smooth enough table", "能，只要桌面足够光滑"),
        why: t("However smooth, some resistance remains.", "再光滑也总有一些阻力。"),
      },
      {
        text: t("Yes, in any laboratory", "能，在任何实验室都可以"),
        why: t("No laboratory removes every force.", "没有实验室能消除所有的力。"),
      },
    ],
    reason: t(
      "**No; it is reasoned from experiments, since no body is free of all forces.**",
      "**不能，它是在实验基础上推理得出的，因为不受力的物体不存在。**",
    ),
  },
  {
    q: t(
      "Aristotle said a force is needed to keep a body moving. Who first argued that motion needs no force to keep it going?",
      "亚里士多德认为维持运动需要力。谁最先提出运动不需要力来维持？",
    ),
    a: t("Galileo", "伽利略"),
    wrong: [
      { text: t("Archimedes", "阿基米德"), why: t("Archimedes is known for buoyancy and levers.", "阿基米德以浮力和杠杆闻名。") },
      { text: t("Torricelli", "托里拆利"), why: t("Torricelli measured air pressure.", "托里拆利测出了大气压。") },
    ],
    reason: t("**Galileo**, from experiments with slopes; Newton then stated the law.", "**伽利略**，通过斜面实验；后来牛顿总结出定律。"),
  },
  {
    q: t("What does Newton's first law say?", "牛顿第一定律的内容是什么？"),
    a: t(
      "A body acted on by no force stays at rest or moves in a straight line at a steady speed",
      "一切物体在没有受到力的作用时，总保持静止状态或匀速直线运动状态",
    ),
    wrong: [
      {
        text: t("A body acted on by no force always stops", "物体不受力时总会停下来"),
        why: t("A moving body would keep moving.", "运动的物体会一直运动下去。"),
      },
      {
        text: t("A moving body always needs a force", "运动的物体总需要力"),
        why: t("Force changes motion; it is not needed to keep it.", "力改变运动状态，不是维持运动所需的。"),
      },
    ],
    reason: t(
      "**A body acted on by no force stays at rest or moves in a straight line at a steady speed.**",
      "**一切物体在没有受到力的作用时，总保持静止状态或匀速直线运动状态。**",
    ),
  },
  {
    q: t("A cyclist stops pedalling and the bicycle slows down. Why?", "骑车人停止蹬车，自行车慢慢停下来。为什么？"),
    a: t("Friction and air resistance change its motion", "摩擦力和空气阻力改变了它的运动状态"),
    wrong: [
      {
        text: t("Nothing keeps it moving any more", "没有力维持它运动了"),
        why: t("Motion needs no force to continue; something must slow it.", "运动不需要力来维持；是有力使它减速。"),
      },
      {
        text: t("Its inertia runs out", "它的惯性用完了"),
        why: t("Inertia never runs out; forces against it slow it.", "惯性不会用完，是阻力使它减速。"),
      },
    ],
    reason: t(
      "A force is needed to change motion: **friction and air resistance change its motion**.",
      "改变运动状态需要力：**摩擦力和空气阻力改变了它的运动状态**。",
    ),
  },
  {
    q: t("What is the relation between force and motion?", "力和运动有什么关系？"),
    a: t("Force changes motion; it is not needed to keep it", "力是改变物体运动状态的原因，而不是维持运动的原因"),
    wrong: [
      {
        text: t("Force is what keeps a body moving", "力是维持物体运动的原因"),
        why: t("That is Aristotle's idea, which Galileo disproved.", "这是亚里士多德的观点，已被伽利略推翻。"),
      },
      {
        text: t("A body only moves while a force acts", "只有受力时物体才运动"),
        why: t("A puck on ice glides on with almost no force.", "冰面上的冰球几乎不受力也能滑行。"),
      },
    ],
    reason: t("**Force changes motion; it is not needed to keep it.**", "**力是改变物体运动状态的原因，而不是维持运动的原因。**"),
  },
  {
    q: t(
      "A space probe far from every star switches off its engine. How does it move?",
      "远离所有星体的太空探测器关闭了发动机。它将怎样运动？",
    ),
    a: t("On in a straight line at a steady speed", "做匀速直线运动"),
    wrong: [
      { text: t("It slows and stops", "慢慢停下来"), why: t("There is nothing out there to slow it.", "那里没有什么使它减速。") },
      { text: t("It falls back", "掉回来"), why: t("Far from every star, no force pulls it back.", "远离所有星体，没有力把它拉回来。") },
    ],
    reason: t("With no force on it, it goes **on in a straight line at a steady speed**.", "不受力，它将**做匀速直线运动**。"),
  },
  {
    q: t("In the slope-and-cart experiment, what is changed from one run to the next?", "在斜面小车实验中，每次改变的是什么？"),
    a: t("The surface the cart runs onto", "小车运动的水平面材料"),
    wrong: [
      {
        text: t("The height it starts from", "小车下滑的高度"),
        why: t("That stays the same so the starting speed is the same.", "高度保持不变，使初速度相同。"),
      },
      { text: t("The cart", "小车"), why: t("The same cart is used each time.", "每次都用同一辆小车。") },
    ],
    reason: t(
      "Only one thing changes: **the surface the cart runs onto**, and so the resistance.",
      "只改变一个因素：**小车运动的水平面材料**，也就是阻力。",
    ),
  },
];

const slopeExperiment: KnowledgePointDef = {
  id: "the-slope-and-cart-experiment",
  title: t("The slope and the cart", "阻力对物体运动的影响"),
  explanation: t(
    `A cart released from the same height of a slope reaches the level at the same speed. On a towel it stops soon, on cotton later, on smooth wood later still: **the smaller the resistance, the more slowly its speed falls**. Reasoning on, with no resistance at all it would never slow down.

Galileo drew this conclusion against Aristotle's belief that motion needs a force to keep it. Newton stated it as his **first law**: *a body acted on by no force stays at rest, or moves in a straight line at a steady speed.* Force changes motion; it is not needed to keep it.

> **Watch out.** The law is reasoned from experiments, not checked directly: no real body is free of all forces.`,
    `让小车从斜面同一高度由静止滑下，到达水平面时速度相同。在毛巾上它很快停下，在棉布上远一些，在木板上更远：**阻力越小，速度减小得越慢**。进一步推理，如果没有阻力，它将永远运动下去。

伽利略得出这个结论，推翻了亚里士多德"运动需要力来维持"的观点。牛顿把它总结为**牛顿第一定律**：*一切物体在没有受到力的作用时，总保持静止状态或匀速直线运动状态。* 力是改变运动状态的原因，而不是维持运动的原因。

> **注意。** 这条定律是在实验基础上推理得出的，不能直接用实验验证：不受力的物体并不存在。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      slopeBank,
      t("Less resistance, slower loss of speed; none at all, steady motion forever.", "阻力越小，速度减小得越慢；没有阻力，永远匀速运动。"),
    ),
};

const vanishCats = {
  rest: {
    name: t("it stays at rest", "保持静止"),
    not: t("At that moment the body is moving, so it keeps that motion.", "那一刻物体在运动，它将保持这种运动。"),
  },
  straight: {
    name: t("it moves on in a straight line at a steady speed", "做匀速直线运动"),
    not: t("At that moment the body is still, so it stays still.", "那一刻物体静止，它将保持静止。"),
  },
} as const;

const vanishCases: readonly Case<keyof typeof vanishCats>[] = [
  {
    q: t(
      "A pendulum bob is at the highest point of its swing, still for an instant. If every force on it vanished, what would it do?",
      "摆球摆到最高点，瞬间静止。如果此时它受到的力全部消失，它将怎样？",
    ),
    k: "rest",
    reason: t("At that instant it is still: **it stays at rest**.", "那一瞬间它静止：**保持静止**。"),
  },
  {
    q: t(
      "A pendulum bob swings through its lowest point. If every force on it vanished, what would it do?",
      "摆球经过最低点。如果此时它受到的力全部消失，它将怎样？",
    ),
    k: "straight",
    reason: t("It is moving there: **it moves on in a straight line at a steady speed**.", "它在运动：**做匀速直线运动**。"),
  },
  {
    q: t(
      "A ball thrown straight up reaches its highest point. If every force on it vanished there, what would it do?",
      "竖直上抛的球到达最高点。如果此时它受到的力全部消失，它将怎样？",
    ),
    k: "rest",
    reason: t("At the top it is still for an instant: **it stays at rest**.", "在最高点它瞬间静止：**保持静止**。"),
  },
  {
    q: t(
      "A ball thrown at a slant is at the top of its arc, moving sideways. If every force on it vanished there, what would it do?",
      "斜向上抛出的球到达最高点，此时水平运动。如果它受到的力全部消失，它将怎样？",
    ),
    k: "straight",
    reason: t("It still moves sideways: **it moves on in a straight line at a steady speed**.", "它仍在水平运动：**做匀速直线运动**。"),
  },
  {
    q: t("A book lies on a desk. If every force on it vanished, what would it do?", "书放在课桌上。如果它受到的力全部消失，它将怎样？"),
    k: "rest",
    reason: t("It was at rest: **it stays at rest**.", "它原来静止：**保持静止**。"),
  },
  {
    q: t(
      "A falling apple is halfway to the ground. If every force on it vanished, what would it do?",
      "下落的苹果落到一半。如果它受到的力全部消失，它将怎样？",
    ),
    k: "straight",
    reason: t(
      "It is moving down: **it moves on in a straight line at a steady speed**, straight down.",
      "它正向下运动：**做匀速直线运动**，竖直向下。",
    ),
  },
  {
    q: t(
      "A stone whirled on a string is at the side of its circle. If every force on it vanished, what would it do?",
      "用绳子甩动的石块转到圆周的一侧。如果它受到的力全部消失，它将怎样？",
    ),
    k: "straight",
    reason: t(
      "It is moving along its circle: **it moves on in a straight line at a steady speed**, along the tangent.",
      "它正沿圆周运动：**做匀速直线运动**，沿切线方向飞出。",
    ),
  },
  {
    q: t(
      "A car waits at a red light. If every force on it vanished, what would it do?",
      "汽车停在红灯前。如果它受到的力全部消失，它将怎样？",
    ),
    k: "rest",
    reason: t("It was at rest: **it stays at rest**.", "它原来静止：**保持静止**。"),
  },
  {
    q: t(
      "A skater glides across the ice. If every force on her vanished, what would she do?",
      "滑冰运动员在冰面上滑行。如果她受到的力全部消失，她将怎样？",
    ),
    k: "straight",
    reason: t("She was moving: **she moves on in a straight line at a steady speed**.", "她原来在运动：**做匀速直线运动**。"),
  },
  {
    q: t(
      "A swing is at the end of its arc, still for an instant, with a child on it. If every force vanished, what would the child do?",
      "荡秋千的孩子到达最高点，瞬间静止。如果所有力都消失，孩子将怎样？",
    ),
    k: "rest",
    reason: t("At that instant the child is still: **it stays at rest**.", "那一瞬间孩子静止：**保持静止**。"),
  },
];

const ifForcesVanish: KnowledgePointDef = {
  id: "if-every-force-vanished",
  title: t("If every force vanished", "所受的力全部消失"),
  explanation: t(
    `By Newton's first law, a body that loses every force keeps the motion it had **at that instant**: if it was still, it stays still; if it was moving, it goes on in a straight line at the speed and in the direction it had then.

At the highest point of a pendulum's swing, or of a ball thrown straight up, the body is still for an instant, so it would stay there. A ball at the top of a slanting throw still moves sideways, so it would go on sideways.

> **Watch out.** Look only at the motion at that instant, not at how it was moving before or would move later.`,
    `根据牛顿第一定律，物体所受的力全部消失时，它将保持**那一时刻**的运动状态：原来静止，就保持静止；原来运动，就以那一时刻的速度和方向做匀速直线运动。

摆球到达最高点、竖直上抛的球到达最高点时，物体瞬间静止，力消失后它将停在那里。斜抛的球在最高点仍在水平运动，力消失后它将沿水平方向匀速运动。

> **注意。** 只看那一时刻的运动状态，不管之前怎样运动、之后会怎样运动。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      vanishCats,
      vanishCases,
      t("Still at that instant: stays still. Moving: goes on straight at that speed.", "那一时刻静止就保持静止，运动就沿原方向匀速运动。"),
    ),
};

const inertiaBank: readonly Situation[] = [
  {
    q: t("A bus brakes suddenly. Which way do standing passengers lean?", "公交车突然刹车，站着的乘客向哪边倾倒？"),
    a: t("Forwards", "向前"),
    wrong: [
      { text: t("Backwards", "向后"), why: t("That happens when a bus starts suddenly.", "那是公交车突然启动时的情形。") },
      {
        text: t("They do not lean", "不倾倒"),
        why: t("Their feet stop with the bus while their upper bodies keep moving.", "脚随车停下，上身由于惯性继续向前。"),
      },
    ],
    reason: t(
      "Their feet stop with the bus; their upper bodies keep moving by inertia: **forwards**.",
      "脚随车停下，上身由于惯性保持运动：**向前**。",
    ),
  },
  {
    q: t("A bus starts suddenly. Which way do standing passengers lean?", "公交车突然启动，站着的乘客向哪边倾倒？"),
    a: t("Backwards", "向后"),
    wrong: [
      { text: t("Forwards", "向前"), why: t("That happens when a bus brakes.", "那是公交车刹车时的情形。") },
      { text: t("Sideways", "向侧面"), why: t("The bus moves forwards; their upper bodies stay behind.", "车向前运动，上身留在后面。") },
    ],
    reason: t(
      "Their feet move off with the bus; their upper bodies stay at rest by inertia: **backwards**.",
      "脚随车向前运动，上身由于惯性保持静止：**向后**。",
    ),
  },
  {
    q: t("Which has more inertia: a loaded lorry or a small car?", "满载的卡车和小汽车，哪个惯性大？"),
    a: t("The loaded lorry", "满载的卡车"),
    wrong: [
      {
        text: t("The small car", "小汽车"),
        why: t("Inertia depends only on mass; the lorry's is far larger.", "惯性只与质量有关，卡车的质量大得多。"),
      },
      { text: t("The faster one", "速度大的那个"), why: t("Inertia does not depend on speed.", "惯性与速度无关。") },
    ],
    reason: t("Inertia depends only on mass: **the loaded lorry**.", "惯性只与质量有关：**满载的卡车**。"),
  },
  {
    q: t("Does a car moving fast have more inertia than when it is parked?", "行驶得快的汽车比停着时惯性大吗？"),
    a: t("No; its inertia depends only on its mass", "不，惯性只与质量有关"),
    wrong: [
      {
        text: t("Yes; speed adds inertia", "是，速度越大惯性越大"),
        why: t("A fast car is harder to stop because of its speed, but its inertia is the same.", "快车难停是因为速度大，惯性并没变。"),
      },
      {
        text: t("A parked car has no inertia", "停着的车没有惯性"),
        why: t("Every body has inertia, at rest or moving.", "一切物体都有惯性，不论静止还是运动。"),
      },
    ],
    reason: t("**No; its inertia depends only on its mass.**", "**不，惯性只与质量有关。**"),
  },
  {
    q: t("Why does a long jumper run up before jumping?", "跳远运动员为什么要助跑？"),
    a: t("To use inertia: the speed carries the jumper further", "利用惯性：起跳时的速度使人跳得更远"),
    wrong: [
      {
        text: t("To increase the jumper's inertia", "为了增大惯性"),
        why: t("Running does not change mass, so inertia is unchanged.", "助跑不改变质量，惯性不变。"),
      },
      { text: t("To guard against inertia", "为了防止惯性"), why: t("The run-up makes use of inertia.", "助跑是利用惯性。") },
    ],
    reason: t("The jumper keeps the speed of the run-up in the air: **to use inertia**.", "人在空中保持助跑的速度：**利用惯性**。"),
  },
  {
    q: t("Why must drivers and passengers wear seat belts?", "司机和乘客为什么要系安全带？"),
    a: t("To guard against the harm of inertia in a sudden stop", "防止紧急刹车时由于惯性造成伤害"),
    wrong: [
      {
        text: t("To reduce their inertia", "为了减小惯性"),
        why: t("A belt does not change mass; it holds the body back.", "安全带不改变质量，只是拉住人。"),
      },
      {
        text: t("To make use of inertia", "为了利用惯性"),
        why: t("Belts protect against inertia's harm.", "安全带是防止惯性带来的危害。"),
      },
    ],
    reason: t(
      "In a sudden stop the body keeps moving forward: belts are **to guard against the harm of inertia in a sudden stop**.",
      "急刹车时人会继续向前：系安全带是**防止紧急刹车时由于惯性造成伤害**。",
    ),
  },
  {
    q: t("Dust flies out of a coat that is beaten with a stick. Why?", "用棍子拍打衣服，灰尘就掉下来。为什么？"),
    a: t("The coat moves, and the dust stays where it was by inertia", "衣服运动，灰尘由于惯性保持原来的静止状态"),
    wrong: [
      {
        text: t("The stick pushes the dust out", "棍子把灰尘推出来"),
        why: t("The stick hits the coat; the dust is left behind as the coat moves.", "棍子打的是衣服，衣服运动时灰尘留在原处。"),
      },
      {
        text: t("The dust has no inertia", "灰尘没有惯性"),
        why: t("It is the dust's inertia that separates it.", "正是灰尘的惯性使它与衣服分离。"),
      },
    ],
    reason: t(
      "**The coat moves, and the dust stays where it was by inertia**, so they part.",
      "**衣服运动，灰尘由于惯性保持原来的静止状态**，于是分离。",
    ),
  },
  {
    q: t("Why do cars keep a safe distance and keep to speed limits?", "汽车为什么要保持车距、限速行驶？"),
    a: t("Because of inertia a car cannot stop at once", "由于惯性，汽车不能立即停下"),
    wrong: [
      {
        text: t("To reduce the car's inertia", "为了减小汽车的惯性"),
        why: t("Speed limits do not change mass; they shorten stopping distances.", "限速不改变质量，只是缩短刹车距离。"),
      },
      {
        text: t("Because brakes produce inertia", "因为刹车会产生惯性"),
        why: t("Inertia is always there; braking fights it.", "惯性始终存在，刹车是克服它。"),
      },
    ],
    reason: t(
      "**Because of inertia a car cannot stop at once**, and stopping takes distance.",
      "**由于惯性，汽车不能立即停下**，需要一段距离。",
    ),
  },
  {
    q: t(
      "A hammer head is loose. Why do you bang the handle's end on the ground to tighten it?",
      "锤头松了，为什么把锤柄的一端在地上撞几下就能套紧？",
    ),
    a: t("The handle stops, and the head keeps moving down onto it", "锤柄停下，锤头由于惯性继续向下运动而套紧"),
    wrong: [
      {
        text: t("The ground pushes the head on", "地面把锤头推上去"),
        why: t("The ground stops the handle; the head moves on by itself.", "地面使锤柄停下，锤头自己继续运动。"),
      },
      {
        text: t("The head has more weight when banged", "撞击时锤头变重"),
        why: t("Banging does not change weight; the head keeps its motion.", "撞击不改变重力，是锤头保持运动。"),
      },
    ],
    reason: t(
      "By inertia: **the handle stops, and the head keeps moving down onto it**.",
      "利用惯性：**锤柄停下，锤头由于惯性继续向下运动而套紧**。",
    ),
  },
  {
    q: t("A thrown ball keeps flying after it leaves the hand. Why?", "扔出去的球离开手后仍继续飞行。为什么？"),
    a: t("The ball has inertia", "球具有惯性"),
    wrong: [
      {
        text: t("The hand's force still acts on it", "手的推力仍作用在球上"),
        why: t("Once it leaves the hand, the hand exerts no force on it.", "离手后，手对球不再有力。"),
      },
      {
        text: t("It is acted on by an inertial force", "它受到惯性力的作用"),
        why: t("Inertia is a property, not a force: say a body has inertia.", "惯性是性质，不是力：只能说物体具有惯性。"),
      },
    ],
    reason: t("**The ball has inertia**: it keeps the motion it was given.", "**球具有惯性**：保持原来的运动状态。"),
  },
];

const explainingInertia: KnowledgePointDef = {
  id: "explaining-with-inertia",
  title: t("Inertia in daily life", "生活中的惯性"),
  explanation: t(
    `Every body tends to keep its state of motion: this property is **inertia**. Newton's first law is also called the law of inertia. To explain an event with it:

1. say which part changes its motion (the feet stop with the bus);
2. say which part keeps its motion by inertia (the upper body goes on);
3. conclude (the passenger leans forwards).

Inertia depends **only on mass**: more mass, more inertia, whatever the speed. We **use** inertia in a long jump's run-up and in beating dust from a coat, and **guard against** it with seat belts, speed limits and safe distances.

> **Watch out.** Inertia is not a force: say a body *has* inertia, never that it is *acted on by* inertia.`,
    `一切物体都有保持原来运动状态不变的性质，叫做**惯性**。牛顿第一定律也叫惯性定律。用惯性解释现象时：

1. 说明哪部分的运动状态改变了（脚随车停下）；
2. 说明哪部分由于惯性保持原来的运动状态（上身继续向前运动）；
3. 得出结论（乘客向前倾倒）。

惯性**只与质量有关**：质量越大，惯性越大，与速度无关。跳远助跑、拍打衣服除尘是**利用**惯性；系安全带、限速、保持车距是**防止**惯性的危害。

> **注意。** 惯性不是力：只能说物体"具有惯性"，不能说"受到惯性作用"。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      inertiaBank,
      t(
        "Which part changes its motion, which keeps it by inertia; inertia depends only on mass.",
        "哪部分运动状态改变，哪部分由于惯性保持；惯性只与质量有关。",
      ),
    ),
};

/** firstLawMiddle teaches the slope experiment, Newton's first law and inertia in daily life. */
export const firstLawMiddle: TopicDef = {
  id: "newtons-first-law-middle",
  title: t("Newton's First Law and Inertia", "牛顿第一定律与惯性"),
  summary: t(
    "Reason from the slope experiment to Newton's first law, say how a body moves when every force vanishes, and explain events with inertia.",
    "从斜面实验推理出牛顿第一定律，判断力全部消失时物体的运动，用惯性解释现象。",
  ),
  strand: "mechanics",
  prerequisites: ["force-and-its-effects", "speed-and-uniform-motion"],
  encompasses: [],
  intro: t(
    `For two thousand years people believed, with Aristotle, that a body moves only while something pushes it: stop pushing a cart and it stops. Galileo looked again: the cart stops because something **slows** it.

Take away the friction and the cart goes further; take away all of it and it would never stop. Newton made this his first law, and named the tendency of every body to keep its motion **inertia**.

In this lesson we follow the slope experiment to the law, predict what bodies do when every force vanishes, and explain everyday events with inertia.`,
    `两千年来，人们跟随亚里士多德，认为物体只有在被推动时才运动：不推小车，它就停下。伽利略重新审视：小车停下，是因为有东西**阻碍**它。

减小摩擦，小车走得更远；完全没有摩擦，它将永远不停。牛顿把这总结为第一定律，并把物体保持运动状态的性质叫做**惯性**。

这节课从斜面实验推出牛顿第一定律，判断力全部消失时物体怎样运动，并用惯性解释日常现象。`,
  ),
  knowledgePoints: [slopeExperiment, ifForcesVanish, explainingInertia],
};

// Balanced forces

const balanceBank: readonly Situation[] = [
  {
    q: t("What four conditions must two forces meet to balance?", "二力平衡需要满足哪四个条件？"),
    a: t(
      "On the same body, equal in size, opposite in direction, along one line",
      "作用在同一物体上，大小相等，方向相反，作用在同一直线上",
    ),
    wrong: [
      {
        text: t(
          "On two bodies, equal in size, opposite in direction, along one line",
          "作用在两个物体上，大小相等，方向相反，作用在同一直线上",
        ),
        why: t("That describes an interaction pair, which never balances.", "那是相互作用力，它们不能平衡。"),
      },
      {
        text: t("On the same body, equal in size, in the same direction", "作用在同一物体上，大小相等，方向相同"),
        why: t("Two forces the same way add up; they cannot balance.", "两个同方向的力会相加，不能平衡。"),
      },
    ],
    reason: t(
      "**On the same body, equal in size, opposite in direction, along one line.**",
      "**作用在同一物体上，大小相等，方向相反，作用在同一直线上。**",
    ),
  },
  {
    q: t(
      "In the balance experiment, a card pulled by two equal opposite strings is twisted and let go. It turns back. What does this show?",
      "在二力平衡实验中，把受两个等大反向拉力的卡片扭转一个角度后松手，卡片转回原位。这说明什么？",
    ),
    a: t("Balanced forces must act along one line", "平衡的两个力必须作用在同一直线上"),
    wrong: [
      {
        text: t("Balanced forces must be equal", "平衡的两个力必须相等"),
        why: t("The forces stayed equal; only their line changed.", "两个力仍然相等，变的只是作用线。"),
      },
      {
        text: t("Balanced forces must act on one body", "平衡的两个力必须作用在同一物体上"),
        why: t("That is shown by cutting the card in two.", "这是把卡片剪开来说明的。"),
      },
    ],
    reason: t(
      "Twisted off one line, it is not balanced: **balanced forces must act along one line**.",
      "扭转后两力不在同一直线上，不平衡：**平衡的两个力必须作用在同一直线上**。",
    ),
  },
  {
    q: t(
      "In the balance experiment, the card is cut in two and the halves fly apart. What does this show?",
      "在二力平衡实验中，把卡片从中间剪开，两半向两边分开。这说明什么？",
    ),
    a: t("Balanced forces must act on the same body", "平衡的两个力必须作用在同一物体上"),
    wrong: [
      {
        text: t("Balanced forces must be opposite", "平衡的两个力方向必须相反"),
        why: t("They are still opposite; now they act on two bodies.", "它们仍然反向，但作用在两个物体上了。"),
      },
      {
        text: t("Balanced forces must be equal", "平衡的两个力必须相等"),
        why: t("They are still equal; the body was split.", "它们仍然相等，只是物体被分开了。"),
      },
    ],
    reason: t(
      "On two bodies, they no longer balance: **balanced forces must act on the same body**.",
      "作用在两个物体上就不再平衡：**平衡的两个力必须作用在同一物体上**。",
    ),
  },
  {
    q: t("A body is acted on by balanced forces. How can it be moving?", "物体受到平衡力作用。它可能处于什么状态？"),
    a: t("At rest, or in a straight line at a steady speed", "静止或匀速直线运动"),
    wrong: [
      {
        text: t("Only at rest", "只能静止"),
        why: t("A car at a steady speed on a straight road is under balanced forces too.", "在平直公路上匀速行驶的汽车也受平衡力。"),
      },
      {
        text: t("Speeding up", "加速运动"),
        why: t("Speeding up is a change of motion, which needs unbalanced forces.", "加速是运动状态改变，需要非平衡力。"),
      },
    ],
    reason: t(
      "Balanced forces leave its motion unchanged: **at rest, or in a straight line at a steady speed**.",
      "平衡力不改变运动状态：**静止或匀速直线运动**。",
    ),
  },
  {
    q: t("A body's motion is changing. Are the forces on it balanced?", "物体的运动状态正在改变。它受到的力平衡吗？"),
    a: t("No", "不平衡"),
    wrong: [
      { text: t("Yes", "平衡"), why: t("Balanced forces leave motion unchanged.", "平衡力不改变运动状态。") },
      {
        text: t("It cannot be told", "无法判断"),
        why: t("A change of motion always means unbalanced forces.", "运动状态改变一定是受到非平衡力。"),
      },
    ],
    reason: t("A change of motion needs unbalanced forces: **no**.", "运动状态改变需要非平衡力：**不平衡**。"),
  },
  {
    q: t(
      "A ball swings to the top of its arc and is still for an instant. Are the forces on it balanced?",
      "摆球摆到最高点时瞬间静止。它受到的力平衡吗？",
    ),
    a: t("No; it starts back at once", "不平衡，它马上又往回摆"),
    wrong: [
      {
        text: t("Yes, because it is still", "平衡，因为它静止"),
        why: t("An instant of stillness is not rest: its motion is still changing.", "瞬间静止不等于保持静止：它的运动状态仍在改变。"),
      },
      {
        text: t("Yes, because it has no speed", "平衡，因为速度为零"),
        why: t("Speed zero for an instant only; it speeds up again at once.", "速度只是瞬间为零，随即又加速。"),
      },
    ],
    reason: t("It does not stay still: **no; it starts back at once**.", "它不能保持静止：**不平衡，它马上又往回摆**。"),
  },
  {
    q: t(
      "A parachutist falls at a steady speed. How does the air resistance compare with her weight?",
      "跳伞运动员匀速下落。空气阻力与她的重力相比如何？",
    ),
    a: t("They are equal", "相等"),
    wrong: [
      { text: t("The resistance is smaller", "阻力较小"), why: t("Then she would speed up.", "那样她会加速。") },
      { text: t("The resistance is larger", "阻力较大"), why: t("Then she would slow down.", "那样她会减速。") },
    ],
    reason: t("A steady speed means balanced forces: **they are equal**.", "匀速说明二力平衡：**相等**。"),
  },
  {
    q: t(
      "A heavy box is pushed but does not move. How does the friction compare with the push?",
      "用力推一个重箱子，箱子没动。摩擦力与推力相比如何？",
    ),
    a: t("They are equal", "相等"),
    wrong: [
      { text: t("The friction is larger", "摩擦力较大"), why: t("Then the box would move backwards.", "那样箱子会向后运动。") },
      {
        text: t("The push is smaller than the friction", "推力小于摩擦力"),
        why: t("The box stays still, so the two balance.", "箱子保持静止，二力平衡。"),
      },
    ],
    reason: t(
      "The box stays at rest: the static friction balances the push, **they are equal**.",
      "箱子保持静止：静摩擦力与推力平衡，**相等**。",
    ),
  },
  {
    q: t("A lamp hangs still from a cord. Which force balances its weight?", "电灯静止地吊在电线下。哪个力与它的重力平衡？"),
    a: t("The pull of the cord on the lamp", "电线对电灯的拉力"),
    wrong: [
      {
        text: t("The pull of the lamp on the cord", "电灯对电线的拉力"),
        why: t("That acts on the cord, not on the lamp.", "那个力作用在电线上，不在电灯上。"),
      },
      {
        text: t("The ceiling's pull on the cord", "天花板对电线的拉力"),
        why: t("That acts on the cord, not on the lamp.", "那个力作用在电线上，不在电灯上。"),
      },
    ],
    reason: t("Both act on the lamp: **the pull of the cord on the lamp**.", "两个力都作用在电灯上：**电线对电灯的拉力**。"),
  },
  {
    q: t("A balloon rises at a steady speed. What can be said of the forces on it?", "气球匀速上升。关于它受到的力，可以得出什么？"),
    a: t("They balance", "它们平衡"),
    wrong: [
      {
        text: t("The upward force is larger", "向上的力较大"),
        why: t("A larger upward force would speed it up.", "向上的力较大会使它加速。"),
      },
      {
        text: t("No force acts on it", "它不受力"),
        why: t("Gravity and the air's push both act; they balance.", "它受重力和空气的托力，二者平衡。"),
      },
    ],
    reason: t("A steady speed in a straight line: **they balance**.", "匀速直线运动：**它们平衡**。"),
  },
];

const balanceConditions: KnowledgePointDef = {
  id: "conditions-for-balance",
  title: t("Conditions for balance", "二力平衡的条件"),
  explanation: t(
    `A body that stays at rest or moves in a straight line at a steady speed is in **equilibrium**, and the forces on it are **balanced**. Two forces balance when they are:

- on the **same body**,
- **equal** in size,
- **opposite** in direction,
- along **one line**.

Then the motion does not change. Conversely, a body whose motion changes is under **unbalanced** forces.

> **Watch out.** Being still for an instant is not equilibrium: a swing at the top of its arc starts back at once.`,
    `物体保持静止或匀速直线运动状态，就处于**平衡状态**，它受到的力**相互平衡**。两个力平衡的条件是：

- 作用在**同一物体**上，
- 大小**相等**，
- 方向**相反**，
- 作用在**同一直线**上。

这时物体的运动状态不变。反过来，运动状态改变的物体受到的是**非平衡力**。

> **注意。** 瞬间静止不是平衡状态：秋千在最高点会马上往回摆。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      balanceBank,
      t("Same body, equal, opposite, one line; balanced forces leave motion unchanged.", "同体、等大、反向、共线；平衡力不改变运动状态。"),
    ),
};

const balanceForces = [
  {
    en: "A lamp weighing {F} N hangs still from a cord. What is the pull of the cord on it?",
    zh: "重 {F} N 的电灯静止地吊在电线下。电线对它的拉力是多少？",
    F: "12",
    up: true,
    why: { en: "Weight and pull balance; there is no other force.", zh: "重力与拉力平衡，没有别的力。" },
  },
  {
    en: "A crane lifts a load weighing {F} N at a steady speed. What is the pull of the cable on it?",
    zh: "起重机吊着重 {F} N 的货物匀速上升。钢丝绳对货物的拉力是多少？",
    F: "5000",
    up: true,
    why: { en: "Rising steadily still means balanced forces: the pull equals the weight.", zh: "匀速上升也是平衡状态：拉力等于重力。" },
  },
  {
    en: "A car moves at a steady speed on a level straight road, its engine's driving force {F} N. What is the total resistance on it?",
    zh: "汽车在平直公路上匀速行驶，牵引力为 {F} N。它受到的阻力是多少？",
    F: "2400",
    up: false,
    why: { en: "At a steady speed the driving force and the resistance balance.", zh: "匀速行驶时牵引力与阻力平衡。" },
  },
  {
    en: "A parachutist with gear weighs {F} N and falls at a steady speed. What is the air resistance on her?",
    zh: "跳伞运动员连同装备重 {F} N，匀速下落。她受到的空气阻力是多少？",
    F: "750",
    up: true,
    why: { en: "A steady fall means the resistance balances the weight.", zh: "匀速下落说明阻力与重力平衡。" },
  },
  {
    en: "A box is pushed with {F} N across a level floor but does not move. What is the friction on it?",
    zh: "用 {F} N 的水平推力推地面上的箱子，箱子没动。它受到的摩擦力是多少？",
    F: "80",
    up: false,
    why: { en: "At rest, the friction balances the push, whatever its size.", zh: "保持静止，摩擦力与推力平衡。" },
  },
  {
    en: "A book weighing {F} N lies still on a desk. What is the push of the desk on it?",
    zh: "重 {F} N 的书静止在课桌上。课桌对它的支持力是多少？",
    F: "3.5",
    up: true,
    why: { en: "The desk's push balances the book's weight.", zh: "支持力与重力平衡。" },
  },
  {
    en: "A lift carrying a load weighing {F} N moves down at a steady speed. What is the pull of the cable on it?",
    zh: "电梯连同货物重 {F} N，匀速下降。钢索对它的拉力是多少？",
    F: "8000",
    up: true,
    why: { en: "Moving down steadily is still equilibrium: the pull equals the weight.", zh: "匀速下降也是平衡状态：拉力等于重力。" },
  },
  {
    en: "A sledge is pulled across level snow at a steady speed with a level pull of {F} N. What is the friction on it?",
    zh: "用 {F} N 的水平拉力拉雪橇在水平雪地上匀速前进。雪橇受到的摩擦力是多少？",
    F: "60",
    up: false,
    why: { en: "At a steady speed the friction balances the pull.", zh: "匀速前进时摩擦力与拉力平衡。" },
  },
] as const;

const forceFromBalance: KnowledgePointDef = {
  id: "force-from-balance",
  title: t("A force from balance", "利用二力平衡求力"),
  explanation: t(
    `When a body is at rest or moving in a straight line at a steady speed, and two forces act along one line, they balance and are **equal**. So one force gives the other:

- a lamp hanging still: the pull of the cord equals the weight;
- a load lifted, or lowered, at a steady speed: the pull of the cable equals the weight;
- a car at a steady speed: the resistance equals the driving force.

> **Watch out.** A steady speed **up or down** is still equilibrium: the pull equals the weight in both cases.`,
    `物体静止或做匀速直线运动时，如果沿一条直线只受两个力，它们相互平衡，**大小相等**。所以由一个力就能求出另一个力：

- 电灯静止地吊着：电线的拉力等于重力；
- 货物被匀速吊起或匀速放下：钢丝绳的拉力等于重力；
- 汽车匀速行驶：阻力等于牵引力。

> **注意。** 匀速**上升或下降**都是平衡状态：两种情况下拉力都等于重力。`,
  ),
  generate(rng) {
    const c0 = rng.cycle(balanceForces);
    const c = { ...c0, F: String(Number(c0.F) * rng.pick([1, 2])) };
    const F = n(c.F);
    const known = c.up ? "G" : "F";
    const other = c.up ? "F" : "f";
    return {
      ...quantityProblem({
        prompt: t(c.en.replace("{F}", c.F), c.zh.replace("{F}", c.F)),
        answer: F,
        unit: "N",
        mistakes: [
          {
            value: n(0),
            why: t("The body is in equilibrium, so a force must balance the one given.", "物体处于平衡状态，必有一个力与已知力平衡。"),
          },
          { value: F.mul(n(2)), why: t("Balanced forces are equal, not added.", "平衡力大小相等，不是相加。") },
        ],
        solution: withCheck(
          t(`${c.why.en} So $${other} = ${known} = ${qty(F, "N")}$.`, `${c.why.zh}所以 $${other} = ${known} = ${qty(F, "N")}$。`),
          t("The two forces are on one body, equal, opposite and along one line. ✓", "两个力作用在同一物体上，等大、反向、共线。✓"),
        ),
      }),
      figure: fig(
        forceDiagram(
          c.up
            ? [
                { angle: 90, length: 56, label: other },
                { angle: 270, length: 56, label: known, tone: "result" },
              ]
            : [
                { angle: 0, length: 56, label: "F" },
                { angle: 180, length: 56, label: "f", tone: "result" },
              ],
        ),
        c.up
          ? "A body with two arrows of equal length, one pointing up and one down."
          : "A body with two arrows of equal length, one pointing forward and one back.",
        c.up ? "物体上画有两个等长的箭头，一个向上，一个向下。" : "物体上画有两个等长的箭头，一个向前，一个向后。",
      ),
    };
  },
};

const pairCats = {
  balanced: {
    name: t("a balanced pair", "一对平衡力"),
    not: t(
      "A balanced pair acts on one body; check whether both forces act on the same body.",
      "平衡力作用在同一物体上；检查两个力是否作用在同一物体上。",
    ),
  },
  mutual: {
    name: t("an interaction pair", "一对相互作用力"),
    not: t(
      "An interaction pair is two bodies acting on each other, each force on a different body.",
      "相互作用力是两个物体相互施加的力，分别作用在两个物体上。",
    ),
  },
} as const;

const pairCases: readonly Case<keyof typeof pairCats>[] = [
  {
    q: t(
      "A book lies on a desk. The book's weight and the desk's push on the book: what pair are they?",
      "书放在桌面上。书受到的重力和桌面对书的支持力是一对什么力？",
    ),
    k: "balanced",
    reason: t("Both act on the book, equal and opposite: **a balanced pair**.", "两个力都作用在书上，等大反向：**一对平衡力**。"),
  },
  {
    q: t(
      "A book lies on a desk. The book's push on the desk and the desk's push on the book: what pair are they?",
      "书放在桌面上。书对桌面的压力和桌面对书的支持力是一对什么力？",
    ),
    k: "mutual",
    reason: t("Book and desk act on each other: **an interaction pair**.", "书和桌面相互作用：**一对相互作用力**。"),
  },
  {
    q: t(
      "A lamp hangs still. The cord's pull on the lamp and the lamp's pull on the cord: what pair are they?",
      "电灯静止地吊着。电线对电灯的拉力和电灯对电线的拉力是一对什么力？",
    ),
    k: "mutual",
    reason: t("Cord and lamp act on each other: **an interaction pair**.", "电线和电灯相互作用：**一对相互作用力**。"),
  },
  {
    q: t(
      "A lamp hangs still. The cord's pull on the lamp and the lamp's weight: what pair are they?",
      "电灯静止地吊着。电线对电灯的拉力和电灯受到的重力是一对什么力？",
    ),
    k: "balanced",
    reason: t("Both act on the lamp: **a balanced pair**.", "两个力都作用在电灯上：**一对平衡力**。"),
  },
  {
    q: t(
      "A car drives at a steady speed. The driving force on it and the resistance on it: what pair are they?",
      "汽车匀速行驶。汽车受到的牵引力和阻力是一对什么力？",
    ),
    k: "balanced",
    reason: t("Both act on the car, equal and opposite: **a balanced pair**.", "两个力都作用在汽车上，等大反向：**一对平衡力**。"),
  },
  {
    q: t(
      "A swimmer pushes the water back and the water pushes her forward. What pair are these forces?",
      "游泳的人向后推水，水向前推人。这两个力是一对什么力？",
    ),
    k: "mutual",
    reason: t("Swimmer and water act on each other: **an interaction pair**.", "人和水相互作用：**一对相互作用力**。"),
  },
  {
    q: t(
      "A person stands still on the ground. The ground's push on the person and the person's weight: what pair are they?",
      "人静止站在地面上。地面对人的支持力和人受到的重力是一对什么力？",
    ),
    k: "balanced",
    reason: t("Both act on the person: **a balanced pair**.", "两个力都作用在人身上：**一对平衡力**。"),
  },
  {
    q: t(
      "A person stands still on the ground. The person's push on the ground and the ground's push on the person: what pair are they?",
      "人静止站在地面上。人对地面的压力和地面对人的支持力是一对什么力？",
    ),
    k: "mutual",
    reason: t("Person and ground act on each other: **an interaction pair**.", "人和地面相互作用：**一对相互作用力**。"),
  },
  {
    q: t(
      "A magnet pulls an iron nail, and the nail pulls the magnet. What pair are these forces?",
      "磁铁吸引铁钉，铁钉也吸引磁铁。这两个力是一对什么力？",
    ),
    k: "mutual",
    reason: t("Magnet and nail act on each other: **an interaction pair**.", "磁铁和铁钉相互作用：**一对相互作用力**。"),
  },
  {
    q: t(
      "A box rests on the floor, pushed by a level force, and does not move. The push and the friction on the box: what pair are they?",
      "箱子在水平推力作用下静止在地面上。推力和箱子受到的摩擦力是一对什么力？",
    ),
    k: "balanced",
    reason: t("Both act on the box: **a balanced pair**.", "两个力都作用在箱子上：**一对平衡力**。"),
  },
  {
    q: t(
      "The Earth pulls an apple down and the apple pulls the Earth up. What pair are these forces?",
      "地球吸引苹果，苹果也吸引地球。这两个力是一对什么力？",
    ),
    k: "mutual",
    reason: t("Earth and apple act on each other: **an interaction pair**.", "地球和苹果相互作用：**一对相互作用力**。"),
  },
];

const balancedOrMutual: KnowledgePointDef = {
  id: "balanced-pair-or-interaction-pair",
  title: t("Balanced pair or interaction pair", "平衡力还是相互作用力"),
  explanation: t(
    `A **balanced pair** and an **interaction pair** look alike: both are equal, opposite and along one line. The difference is where they act:

- a balanced pair acts on **one body**: the book's weight and the desk's push on the book;
- an interaction pair acts on **two bodies**, each on the other: the book's push on the desk and the desk's push on the book.

Name each force as "A's force on B"; if both are on the same B, it is a balanced pair; if A and B swap, it is an interaction pair.

> **Watch out.** An interaction pair never balances, because its forces act on different bodies.`,
    `**平衡力**和**相互作用力**看起来很像：都是等大、反向、共线。区别在于作用在哪里：

- 平衡力作用在**同一物体**上：书受到的重力和桌面对书的支持力；
- 相互作用力作用在**两个物体**上，彼此施加：书对桌面的压力和桌面对书的支持力。

把每个力说成"A 对 B 的力"：两个力的 B 相同，是平衡力；A、B 互换，是相互作用力。

> **注意。** 相互作用力永远不能平衡，因为它们作用在不同的物体上。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      pairCats,
      pairCases,
      t("One body: balanced pair. Two bodies acting on each other: interaction pair.", "同一物体：平衡力；两个物体相互施加：相互作用力。"),
    ),
};

/** balancedForces teaches the conditions for two forces to balance and tells them from interaction pairs. */
export const balancedForces: TopicDef = {
  id: "balanced-forces-middle",
  title: t("Balanced Forces", "二力平衡"),
  summary: t(
    "State the conditions for two forces to balance, find a force from balance, and tell a balanced pair from an interaction pair.",
    "说出二力平衡的条件，利用二力平衡求力，区分平衡力和相互作用力。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-first-law-middle", "gravity-middle", "friction-middle"],
  encompasses: [{ topic: "newtons-first-law-middle", weight: 0.3 }],
  intro: t(
    `A lamp hangs from the ceiling and does not fall, though gravity pulls it. A car cruises at a steady speed, though the air and the road hold it back. Forces act on both, yet their motion does not change: the forces **balance**.

Newton's first law speaks of bodies with no force on them, which never exist. Real bodies at rest or in steady motion are under forces that cancel.

In this lesson we find when two forces balance, use balance to find an unknown force, and tell balanced pairs from the interaction pairs that look so much like them.`,
    `电灯吊在天花板下，虽然受到重力，却不会落下。汽车匀速行驶，虽然受到空气和路面的阻碍，速度却不变。它们都受到力，运动状态却不变：这些力**相互平衡**。

牛顿第一定律说的是不受力的物体，而这样的物体并不存在。实际中静止或匀速运动的物体，受到的力相互抵消。

这节课研究二力平衡的条件，利用二力平衡求未知力，并区分平衡力和与之相像的相互作用力。`,
  ),
  knowledgePoints: [balanceConditions, forceFromBalance, balancedOrMutual],
};

// Pressure of solids

const standers = [
  { en: "A student", zh: "一名学生", m: 50, cm2: 200, feet: 2 },
  { en: "A student", zh: "一名学生", m: 48, cm2: 160, feet: 1 },
  { en: "A man", zh: "一名成年人", m: 60, cm2: 250, feet: 2 },
  { en: "An elephant", zh: "一头大象", m: 6000, cm2: 600, feet: 4 },
  { en: "A camel", zh: "一头骆驼", m: 400, cm2: 200, feet: 4 },
  { en: "A man", zh: "一名成年人", m: 72, cm2: 240, feet: 1 },
  { en: "A table", zh: "一张桌子", m: 20, cm2: 25, feet: 4 },
  { en: "A girl", zh: "一个女孩", m: 40, cm2: 160, feet: 2 },
  { en: "A boy", zh: "一个男孩", m: 45, cm2: 150, feet: 2 },
  { en: "A horse", zh: "一匹马", m: 500, cm2: 125, feet: 4 },
  { en: "A woman", zh: "一位女士", m: 55, cm2: 110, feet: 1 },
  { en: "A table", zh: "一张桌子", m: 30, cm2: 20, feet: 4 },
] as const;

const pressureFromForceArea: KnowledgePointDef = {
  id: "pressure-from-force-and-area-middle",
  title: t("Pressure from force and area", "由压力和受力面积求压强"),
  explanation: t(
    `**Pressure** is the pressing force on each unit of area:
$$p = \\frac{F}{S}, \\qquad 1\\ \\mathrm{Pa} = 1\\ \\mathrm{N/m^2}.$$
For a body standing on level ground, the pressing force equals its weight, $F = G = mg$, and $S$ is the area actually in contact, in **square metres**: $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$. A $50\\ \\mathrm{kg}$ student on two feet of $200\\ \\mathrm{cm^2}$ each presses on $400\\ \\mathrm{cm^2} = 0.04\\ \\mathrm{m^2}$: $p = \\frac{500}{0.04} = 1.25 \\times 10^{4}\\ \\mathrm{Pa}$.

> **Watch out.** Count every foot in contact, and turn cm² into m² before dividing.`,
    `物体所受压力的大小与受力面积之比叫做**压强**：
$$p = \\frac{F}{S}, \\qquad 1\\ \\mathrm{Pa} = 1\\ \\mathrm{N/m^2}。$$
物体放在水平地面上时，压力等于重力 $F = G = mg$；$S$ 是实际接触的面积，以**平方米**为单位：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。$50\\ \\mathrm{kg}$ 的学生双脚站立，每只脚 $200\\ \\mathrm{cm^2}$，受力面积为 $400\\ \\mathrm{cm^2} = 0.04\\ \\mathrm{m^2}$：$p = \\frac{500}{0.04} = 1.25 \\times 10^{4}\\ \\mathrm{Pa}$。

> **注意。** 要算上所有接触地面的脚，并在相除前把 cm² 化成 m²。`,
  ),
  generate(rng) {
    const s = rng.cycle(standers);
    const F = n(s.m * 10);
    const area = n(s.cm2 * s.feet).div(n(10000));
    const p = F.div(area);
    const how =
      s.feet === 1
        ? { en: "while walking, with one foot on the ground", zh: "行走时（一只脚着地）" }
        : s.en === "A table"
          ? { en: "on its four legs", zh: "四条腿着地" }
          : s.feet === 4
            ? { en: "standing on four feet", zh: "四脚站立" }
            : { en: "standing on both feet", zh: "双脚站立" };
    const part = s.en === "A table" ? { en: "leg", zh: "条腿" } : { en: "foot", zh: "只脚" };
    return quantityProblem({
      prompt: t(
        `${s.en} of mass ${s.m} kg presses on level ground ${how.en}. Each ${part.en} touches ${s.cm2} cm² of ground. What is the pressure on the ground? Take g = 10 N/kg.`,
        `质量为 ${s.m} kg 的${s.zh.replace(/^一[名头张个匹位]/, "")}${how.zh}在水平地面上，每${part.zh}与地面的接触面积为 ${s.cm2} cm²。地面受到的压强是多少？g 取 10 N/kg。`,
      ),
      answer: p,
      unit: "Pa",
      sigFigs: 3,
      mistakes: [
        ...(s.feet > 1
          ? [
              {
                value: F.div(n(s.cm2).div(n(10000))),
                why: t(
                  `Every ${part.en} on the ground shares the force: the area is ${s.feet} × ${s.cm2} cm².`,
                  `所有着地的${part.zh.slice(1)}都分担压力：受力面积是 ${s.feet} × ${s.cm2} cm²。`,
                ),
              },
            ]
          : []),
        {
          value: F.div(n(s.cm2 * s.feet)),
          why: t("Turn cm² into m² before dividing: 1 cm² = 10⁻⁴ m².", "相除前要把 cm² 化成 m²：1 cm² = 10⁻⁴ m²。"),
        },
        {
          value: n(s.m).div(area),
          why: t("The pressing force is the weight mg in newtons, not the mass.", "压力是重力 mg（牛），不是质量。"),
        },
      ],
      solution: withCheck(
        t(
          `$F = G = mg = ${s.m} \\times 10 = ${show(F)}\\ \\mathrm{N}$; $S = ${s.feet === 1 ? "" : `${s.feet} \\times `}${s.cm2}\\ \\mathrm{cm^2} = ${show(area)}\\ \\mathrm{m^2}$; $p = \\dfrac{F}{S} = \\dfrac{${show(F)}}{${show(area)}} = ${qty(p, "Pa", 3)}$.`,
          `$F = G = mg = ${s.m} \\times 10 = ${show(F)}\\ \\mathrm{N}$；$S = ${s.feet === 1 ? "" : `${s.feet} \\times `}${s.cm2}\\ \\mathrm{cm^2} = ${show(area)}\\ \\mathrm{m^2}$；$p = \\dfrac{F}{S} = \\dfrac{${show(F)}}{${show(area)}} = ${qty(p, "Pa", 3)}$。`,
        ),
        t(
          `$${show(p, 3)} \\times ${show(area)} = ${show(F)}\\ \\mathrm{N}$, the weight. ✓`,
          `$${show(p, 3)} \\times ${show(area)} = ${show(F)}\\ \\mathrm{N}$，等于重力。✓`,
        ),
      ),
    });
  },
};

const pressureCats = {
  more: {
    name: t("to increase pressure", "增大压强"),
    not: t("Look at the area: a smaller area, or a larger force, increases pressure.", "看受力面积：减小受力面积或增大压力会增大压强。"),
  },
  less: {
    name: t("to reduce pressure", "减小压强"),
    not: t("Look at the area: a larger area, or a smaller force, reduces pressure.", "看受力面积：增大受力面积或减小压力会减小压强。"),
  },
} as const;

const pressureCases: readonly Case<keyof typeof pressureCats>[] = [
  {
    q: t("A knife is sharpened. Why?", "把菜刀磨得很锋利。目的是什么？"),
    k: "more",
    reason: t("A thinner edge, smaller area: **to increase pressure**.", "刀刃更薄，受力面积更小：**增大压强**。"),
  },
  {
    q: t("A tractor has wide caterpillar tracks. Why?", "拖拉机装有宽大的履带。目的是什么？"),
    k: "less",
    reason: t("A larger area on the ground: **to reduce pressure**.", "与地面的接触面积更大：**减小压强**。"),
  },
  {
    q: t("A drawing pin has a sharp point. Why?", "图钉的钉尖做得很尖。目的是什么？"),
    k: "more",
    reason: t("A tiny area at the point: **to increase pressure**.", "钉尖面积很小：**增大压强**。"),
  },
  {
    q: t("A drawing pin has a wide flat head. Why?", "图钉的钉帽做得很宽大。目的是什么？"),
    k: "less",
    reason: t("A large area against the thumb: **to reduce pressure**.", "钉帽与手指的接触面积大：**减小压强**。"),
  },
  {
    q: t("Railway rails are laid on sleepers. Why?", "铁轨铺在枕木上。目的是什么？"),
    k: "less",
    reason: t("A larger area on the ground: **to reduce pressure**.", "增大对路基的受力面积：**减小压强**。"),
  },
  {
    q: t("A woodpecker has a long, pointed beak. What does it help with?", "啄木鸟有又尖又长的喙。这有助于什么？"),
    k: "more",
    reason: t("A small area at the tip: **to increase pressure**, to break bark.", "喙尖面积小：**增大压强**，便于啄开树皮。"),
  },
  {
    q: t("A schoolbag has wide straps. Why?", "书包的背带做得很宽。目的是什么？"),
    k: "less",
    reason: t("A larger area on the shoulders: **to reduce pressure**.", "增大与肩膀的接触面积：**减小压强**。"),
  },
  {
    q: t("An emergency hammer on a bus has a pointed head. Why?", "公交车上的安全锤一端做成锥形。目的是什么？"),
    k: "more",
    reason: t("A small area to break the glass: **to increase pressure**.", "受力面积小，容易砸碎玻璃：**增大压强**。"),
  },
  {
    q: t("Skiers wear long, wide skis. Why?", "滑雪运动员穿又长又宽的滑雪板。目的是什么？"),
    k: "less",
    reason: t("A large area on the snow: **to reduce pressure**, so they do not sink.", "增大与雪面的接触面积：**减小压强**，不陷入雪中。"),
  },
  {
    q: t(
      "A lorry that may carry only a limited load is checked on the motorway. What does the limit protect?",
      "高速公路对货车限载。这是为了什么？",
    ),
    k: "less",
    reason: t("A smaller load presses less on the road: **to reduce pressure**.", "载重小，压力小：**减小压强**，保护路面。"),
  },
  {
    q: t("A needle has a very fine point. Why?", "缝衣针的针尖做得很细。目的是什么？"),
    k: "more",
    reason: t("A tiny area: **to increase pressure**.", "受力面积很小：**增大压强**。"),
  },
  {
    q: t("A building stands on a foundation wider than its walls. Why?", "房屋的地基比墙宽。目的是什么？"),
    k: "less",
    reason: t("A larger area on the ground: **to reduce pressure**.", "增大对地面的受力面积：**减小压强**。"),
  },
];

const increaseReducePressure: KnowledgePointDef = {
  id: "increase-or-reduce-pressure",
  title: t("Increasing or reducing pressure", "增大或减小压强"),
  explanation: t(
    `From $p = \\frac{F}{S}$, pressure is changed by the force or by the area:

- to **increase** it: reduce the area (sharpen a knife, point a pin) or increase the force;
- to **reduce** it: increase the area (wide tracks, wide straps, sleepers under rails, skis) or reduce the force (limit the load).

> **Watch out.** A sharp edge and a wide base work the opposite ways: small area, large pressure; large area, small pressure.`,
    `由 $p = \\frac{F}{S}$，改变压力或受力面积都能改变压强：

- **增大**压强：减小受力面积（磨刀、把针尖做尖）或增大压力；
- **减小**压强：增大受力面积（宽履带、宽背带、铁轨下铺枕木、滑雪板）或减小压力（限载）。

> **注意。** 锋利的刃和宽大的底作用相反：面积小，压强大；面积大，压强小。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      pressureCats,
      pressureCases,
      t(
        "Smaller area or larger force: more pressure; larger area or smaller force: less.",
        "面积小或压力大，压强大；面积大或压力小，压强小。",
      ),
    ),
};

const bricks = [
  { a: 20, b: 10, c: 5, kg: "2" },
  { a: 24, b: 12, c: 6, kg: "3.6" },
  { a: 20, b: 10, c: 5, kg: "2.5" },
  { a: 25, b: 10, c: 4, kg: "2" },
  { a: 24, b: 12, c: 5, kg: "2.88" },
  { a: 20, b: 12, c: 6, kg: "3" },
] as const;

const faces = [
  { key: "flat", en: "lying flat on its largest face", zh: "平放（最大面着地）" },
  { key: "side", en: "standing on its long narrow side", zh: "侧放（长侧面着地）" },
  { key: "end", en: "standing on its end", zh: "竖放（端面着地）" },
] as const;

const brickPressure: KnowledgePointDef = {
  id: "pressure-of-a-brick",
  title: t("A brick on its different faces", "砖块不同放法的压强"),
  explanation: t(
    `A brick of $a \\times b \\times c$ presses on the ground with its weight whichever face is down, but the area changes: lying flat, $ab$; on its side, $ac$; on its end, $bc$. The smallest face gives the **largest** pressure:
$$p = \\frac{mg}{S}.$$
A $2\\ \\mathrm{kg}$ brick of $20 \\times 10 \\times 5\\ \\mathrm{cm}$ on its end presses on $50\\ \\mathrm{cm^2}$: $p = \\frac{20}{0.005} = 4000\\ \\mathrm{Pa}$.

> **Watch out.** The force is the same for every face; only the area changes.`,
    `长、宽、高分别为 $a$、$b$、$c$ 的砖块，无论哪个面着地，压力都等于重力，但受力面积不同：平放为 $ab$，侧放为 $ac$，竖放为 $bc$。面积最小时压强**最大**：
$$p = \\frac{mg}{S}。$$
$2\\ \\mathrm{kg}$、$20 \\times 10 \\times 5\\ \\mathrm{cm}$ 的砖竖放时，受力面积为 $50\\ \\mathrm{cm^2}$：$p = \\frac{20}{0.005} = 4000\\ \\mathrm{Pa}$。

> **注意。** 无论怎样放，压力都相同；变化的只是受力面积。`,
  ),
  generate(rng) {
    const b = rng.cycle(bricks);
    const f = rng.pick(faces);
    const areas = { flat: b.a * b.b, side: b.a * b.c, end: b.b * b.c };
    const F = n(b.kg).mul(n(10));
    const S = n(areas[f.key]).div(n(10000));
    const p = F.div(S);
    const others = faces.filter((x) => x.key !== f.key);
    return quantityProblem({
      prompt: t(
        `A brick ${b.a} cm × ${b.b} cm × ${b.c} cm of mass ${b.kg} kg rests on level ground, ${f.en}. What pressure does it exert on the ground? Take g = 10 N/kg.`,
        `一块长 ${b.a} cm、宽 ${b.b} cm、厚 ${b.c} cm、质量为 ${b.kg} kg 的砖${f.zh}在水平地面上。它对地面的压强是多少？g 取 10 N/kg。`,
      ),
      answer: p,
      unit: "Pa",
      sigFigs: 3,
      mistakes: [
        ...others.map((o) => ({
          value: F.div(n(areas[o.key]).div(n(10000))),
          why: t(`That is the pressure ${o.en}; use the face that is down.`, `这是${o.zh.slice(0, 2)}时的压强；要用着地的那个面。`),
        })),
        { value: F.div(n(areas[f.key])), why: t("Turn cm² into m² before dividing.", "相除前要把 cm² 化成 m²。") },
      ],
      solution: withCheck(
        t(
          `$F = mg = ${b.kg} \\times 10 = ${show(F)}\\ \\mathrm{N}$. The face down is $${areas[f.key]}\\ \\mathrm{cm^2} = ${show(S)}\\ \\mathrm{m^2}$, so $p = \\dfrac{${show(F)}}{${show(S)}} = ${qty(p, "Pa", 3)}$.`,
          `$F = mg = ${b.kg} \\times 10 = ${show(F)}\\ \\mathrm{N}$。着地面积为 $${areas[f.key]}\\ \\mathrm{cm^2} = ${show(S)}\\ \\mathrm{m^2}$，所以 $p = \\dfrac{${show(F)}}{${show(S)}} = ${qty(p, "Pa", 3)}$。`,
        ),
        t(
          "Lying flat gives the least pressure and standing on end the most; this answer fits its face. ✓",
          "平放压强最小，竖放压强最大；答案与放法相符。✓",
        ),
      ),
    });
  },
};

/** pressureOfSolids teaches p = F/S, a brick on its faces, and ways of changing pressure. */
export const pressureOfSolids: TopicDef = {
  id: "pressure-of-solids",
  title: t("Pressure of Solids", "固体的压强"),
  summary: t(
    "Find pressure as force over area with areas in cm², compare a brick on its faces, and tell ways of increasing pressure from ways of reducing it.",
    "用压力除以受力面积求压强（面积以 cm² 给出），比较砖块不同放法的压强，区分增大和减小压强的方法。",
  ),
  strand: "mechanics",
  prerequisites: ["gravity-middle"],
  encompasses: [{ topic: "gravity-middle", weight: 0.2 }],
  intro: t(
    `Stand in deep snow in boots and you sink; put on skis and you glide over it. Your weight is the same; what changed is the area it is spread over. A knife cuts because its edge is thin, a tractor crosses mud because its tracks are wide.

What matters is the force on each unit of area, the **pressure**, $p = \\frac{F}{S}$, measured in pascals.

In this lesson we compute pressures, compare a brick lying on its different faces, and see how pressure is increased or reduced.`,
    `穿着靴子站在厚雪上，人会陷下去；穿上滑雪板，却能在雪上滑行。体重没变，变的是压力分布的面积。刀能切东西是因为刃很薄，拖拉机能过泥地是因为履带很宽。

起作用的是单位面积上的压力，即**压强** $p = \\frac{F}{S}$，单位是帕斯卡。

这节课计算压强，比较砖块不同放法的压强，并了解怎样增大或减小压强。`,
  ),
  knowledgePoints: [pressureFromForceArea, brickPressure, increaseReducePressure],
};

// Liquid pressure

const liquids = [
  { en: "water", zh: "水", rho: "1000" },
  { en: "alcohol", zh: "酒精", rho: "800" },
  { en: "sea water", zh: "海水", rho: "1030" },
  { en: "water", zh: "水", rho: "1000" },
  { en: "oil", zh: "油", rho: "900" },
] as const;
const depths = [
  [30, 10],
  [50, 20],
  [40, 15],
  [25, 5],
  [60, 20],
  [35, 15],
  [80, 30],
  [45, 5],
] as const;

const liquidPressureDepth: KnowledgePointDef = {
  id: "liquid-pressure-at-a-depth",
  title: t("Liquid pressure at a depth", "液体内部某深度的压强"),
  explanation: t(
    `The pressure inside a liquid at depth $h$ is
$$p = \\rho g h,$$
with $\\rho$ in $\\mathrm{kg/m^3}$ and $h$ in metres, measured **down from the free surface** to the point. A point $10\\ \\mathrm{cm}$ above the bottom of water $30\\ \\mathrm{cm}$ deep lies at $h = 20\\ \\mathrm{cm} = 0.2\\ \\mathrm{m}$: $p = 1000 \\times 10 \\times 0.2 = 2000\\ \\mathrm{Pa}$.

> **Watch out.** Depth is measured from the surface, not from the bottom; and it must be in metres.`,
    `液体内部深度为 $h$ 处的压强为
$$p = \\rho g h，$$
$\\rho$ 以 $\\mathrm{kg/m^3}$ 为单位，$h$ 以米为单位，是从**自由液面向下**到该点的竖直距离。水深 $30\\ \\mathrm{cm}$，距容器底 $10\\ \\mathrm{cm}$ 的点，深度 $h = 20\\ \\mathrm{cm} = 0.2\\ \\mathrm{m}$：$p = 1000 \\times 10 \\times 0.2 = 2000\\ \\mathrm{Pa}$。

> **注意。** 深度从液面量起，不是从容器底量起；而且要用米作单位。`,
  ),
  generate(rng) {
    const l = rng.cycle(liquids);
    const [H, x] = rng.cycle(depths);
    const h = n(H - x).div(n(100));
    const p = n(l.rho).mul(n(10)).mul(h);
    return quantityProblem({
      prompt: t(
        `A container holds ${l.en} (ρ = ${l.rho} kg/m³) ${H} cm deep. What is the pressure of the ${l.en} at a point ${x} cm above the bottom? Take g = 10 N/kg.`,
        `容器中装有 ${H} cm 深的${l.zh}（ρ = ${l.rho} kg/m³）。距容器底 ${x} cm 处${l.zh}的压强是多少？g 取 10 N/kg。`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        {
          value: n(l.rho).mul(n(10)).mul(n(x)).div(n(100)),
          why: t("Depth is measured down from the surface, not up from the bottom.", "深度从液面向下量，不是从容器底向上量。"),
        },
        {
          value: n(l.rho).mul(n(10)).mul(n(H)).div(n(100)),
          why: t("That is the pressure at the bottom; the point is higher up.", "这是容器底的压强；该点在上方。"),
        },
        {
          value: n(l.rho)
            .mul(n(10))
            .mul(n(H - x)),
          why: t("Put the depth in metres.", "深度要用米作单位。"),
        },
      ],
      solution: withCheck(
        t(
          `$h = ${H} - ${x} = ${H - x}\\ \\mathrm{cm} = ${show(h)}\\ \\mathrm{m}$; $p = \\rho g h = ${l.rho} \\times 10 \\times ${show(h)} = ${qty(p, "Pa")}$.`,
          `$h = ${H} - ${x} = ${H - x}\\ \\mathrm{cm} = ${show(h)}\\ \\mathrm{m}$；$p = \\rho g h = ${l.rho} \\times 10 \\times ${show(h)} = ${qty(p, "Pa")}$。`,
        ),
        t(
          `It is less than the pressure at the bottom, $${show(n(l.rho).mul(n(10)).mul(n(H)).div(n(100)))}\\ \\mathrm{Pa}$. ✓`,
          `它小于容器底的压强 $${show(n(l.rho).mul(n(10)).mul(n(H)).div(n(100)))}\\ \\mathrm{Pa}$。✓`,
        ),
      ),
    });
  },
};

const liquidBank: readonly Situation[] = [
  {
    q: t(
      "At one depth in a liquid, how does the pressure in different directions compare?",
      "液体内部同一深度处，各个方向的压强有什么关系？",
    ),
    a: t("It is equal in every direction", "各个方向的压强相等"),
    wrong: [
      {
        text: t("It is largest downwards", "向下的压强最大"),
        why: t(
          "Turning the probe's membrane any way leaves the U-tube reading the same.",
          "把探头的橡皮膜转向任何方向，U 形管的读数都不变。",
        ),
      },
      {
        text: t("There is only downward pressure", "只有向下的压强"),
        why: t("Water spurts sideways from holes in a bottle's wall.", "瓶壁上的小孔有水向侧面喷出。"),
      },
    ],
    reason: t("**It is equal in every direction** at one depth.", "同一深度处**各个方向的压强相等**。"),
  },
  {
    q: t("Why is a dam built wider at the bottom than at the top?", "拦河大坝为什么修成上窄下宽？"),
    a: t("Water pressure grows with depth", "液体压强随深度的增加而增大"),
    wrong: [
      {
        text: t("To hold more water", "为了多蓄水"),
        why: t("The shape is for strength where the pressure is largest.", "这种形状是为了在压强最大处更坚固。"),
      },
      {
        text: t("Water pressure is largest at the surface", "水面处压强最大"),
        why: t("At the surface the water's pressure is zero; it grows downwards.", "水面处水的压强为零，越往下越大。"),
      },
    ],
    reason: t(
      "**Water pressure grows with depth**, so the bottom must be strongest.",
      "**液体压强随深度的增加而增大**，所以底部要更坚固。",
    ),
  },
  {
    q: t("At the same depth, which presses harder: water or salt water?", "在相同深度处，清水和盐水哪个压强大？"),
    a: t("Salt water", "盐水"),
    wrong: [
      { text: t("Water", "清水"), why: t("Salt water is denser, and p = ρgh grows with density.", "盐水密度大，p = ρgh 随密度增大。") },
      { text: t("They are equal", "相等"), why: t("Equal depth, but different densities.", "深度相同，但密度不同。") },
    ],
    reason: t("$p = \\rho g h$: the denser liquid, **salt water**.", "$p = \\rho g h$：密度大的**盐水**。"),
  },
  {
    q: t(
      "Two containers of different shapes hold water to the same depth. How do the pressures on their bottoms compare?",
      "形状不同的两个容器装有深度相同的水。容器底受到水的压强有什么关系？",
    ),
    a: t("They are equal", "相等"),
    wrong: [
      {
        text: t("The wider one is larger", "宽的容器较大"),
        why: t("Liquid pressure depends only on density and depth.", "液体压强只与密度和深度有关。"),
      },
      {
        text: t("The one with more water is larger", "水多的容器较大"),
        why: t("The amount of water does not enter p = ρgh.", "p = ρgh 中不含液体的多少。"),
      },
    ],
    reason: t("Same liquid, same depth: **they are equal**.", "同种液体、深度相同：**相等**。"),
  },
  {
    q: t("Why does a liquid press on the bottom and the walls of its container?", "液体为什么对容器底和侧壁都有压强？"),
    a: t("It has weight and it flows", "液体受重力，且具有流动性"),
    wrong: [
      {
        text: t("Only because it has weight", "只是因为受重力"),
        why: t("Weight alone would press only down; flowing spreads it to the walls.", "只有重力只会向下压；流动性使它对侧壁也有压强。"),
      },
      {
        text: t("Because the air pushes it", "因为空气推它"),
        why: t("Liquid pressure exists even in a sealed vessel.", "密闭容器中的液体也有压强。"),
      },
    ],
    reason: t("**It has weight and it flows.**", "**液体受重力，且具有流动性。**"),
  },
  {
    q: t("What instrument shows the pressure inside a liquid in the laboratory?", "实验室中用什么仪器显示液体内部的压强？"),
    a: t("A U-tube manometer with a membrane probe", "带橡皮膜探头的 U 形管压强计"),
    wrong: [
      {
        text: t("A spring balance", "弹簧测力计"),
        why: t("A spring balance measures force, not pressure in a liquid.", "弹簧测力计测力，不测液体内部的压强。"),
      },
      { text: t("A thermometer", "温度计"), why: t("A thermometer measures temperature.", "温度计测温度。") },
    ],
    reason: t(
      "**A U-tube manometer with a membrane probe**: the larger the difference in its levels, the larger the pressure.",
      "**带橡皮膜探头的 U 形管压强计**：液面高度差越大，压强越大。",
    ),
  },
  {
    q: t("Why does a diver need a stronger suit at greater depths?", "潜水员潜得越深，为什么需要越坚固的潜水服？"),
    a: t("The water pressure grows with depth", "水的压强随深度增大"),
    wrong: [
      { text: t("The water gets colder", "水温更低"), why: t("The danger at depth is the pressure.", "深处的危险是压强。") },
      {
        text: t("The water gets lighter", "水变轻了"),
        why: t("Water's density hardly changes; the depth does.", "水的密度几乎不变，变的是深度。"),
      },
    ],
    reason: t("**The water pressure grows with depth.**", "**水的压强随深度增大。**"),
  },
  {
    q: t(
      "A bottle with holes at three heights is filled with water. From which hole does the water spurt furthest?",
      "在瓶壁不同高度扎三个孔，装满水。从哪个孔喷出的水最远？",
    ),
    a: t("The lowest", "最下面的孔"),
    wrong: [
      {
        text: t("The highest", "最上面的孔"),
        why: t("The highest hole is shallowest, where the pressure is least.", "最上面的孔最浅，压强最小。"),
      },
      { text: t("All the same", "一样远"), why: t("The pressure differs with depth.", "压强随深度不同。") },
    ],
    reason: t("The deepest hole has the largest pressure: **the lowest**.", "最深的孔压强最大：**最下面的孔**。"),
  },
  {
    q: t(
      "The probe of a manometer is moved deeper into water. What happens to the difference in its levels?",
      "把压强计的探头在水中向下移动。U 形管两侧液面的高度差怎样变化？",
    ),
    a: t("It grows", "变大"),
    wrong: [
      { text: t("It stays the same", "不变"), why: t("Deeper water presses harder.", "越深，压强越大。") },
      { text: t("It falls", "变小"), why: t("Pressure grows, not falls, with depth.", "压强随深度增大，而不是减小。") },
    ],
    reason: t("Pressure grows with depth: the difference **grows**.", "压强随深度增大：高度差**变大**。"),
  },
  {
    q: t("What is the depth h in p = ρgh?", "p = ρgh 中的深度 h 指什么？"),
    a: t("The vertical distance from the free surface down to the point", "从自由液面到该点的竖直距离"),
    wrong: [
      {
        text: t("The height of the point above the bottom", "该点到容器底的高度"),
        why: t("Depth is measured from the surface down.", "深度从液面向下量。"),
      },
      {
        text: t("The length of the container", "容器的长度"),
        why: t("Only the vertical distance below the surface matters.", "只有液面以下的竖直距离起作用。"),
      },
    ],
    reason: t("**The vertical distance from the free surface down to the point.**", "**从自由液面到该点的竖直距离。**"),
  },
];

const liquidFeatures: KnowledgePointDef = {
  id: "features-of-liquid-pressure",
  title: t("Features of liquid pressure", "液体压强的特点"),
  explanation: t(
    `A liquid has weight and flows, so it presses on the bottom and the walls of its container and in every direction inside. A **U-tube manometer** shows that:

- at one depth, the pressure is **equal in every direction**;
- the pressure **grows with depth**;
- at one depth, a **denser** liquid presses harder.

All three are in $p = \\rho g h$, which does not contain the shape of the container or the amount of liquid.

> **Watch out.** Containers of different shapes, filled to the same depth with the same liquid, have equal pressures on their bottoms.`,
    `液体受重力且具有流动性，所以对容器底、侧壁和内部各个方向都有压强。**U 形管压强计**显示：

- 同一深度，**各个方向的压强相等**；
- 压强**随深度的增加而增大**；
- 同一深度，液体**密度越大**，压强越大。

这三点都包含在 $p = \\rho g h$ 中，式中没有容器的形状和液体的多少。

> **注意。** 形状不同的容器装同种液体到相同深度，容器底受到的压强相等。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      liquidBank,
      t(
        "Liquid pressure depends only on density and depth, equal every way at one depth.",
        "液体压强只与密度和深度有关，同一深度各方向相等。",
      ),
    ),
};

const connectedBank: readonly Situation[] = [
  {
    q: t("What is a set of connected vessels?", "什么是连通器？"),
    a: t("Vessels open at the top and joined at the bottom", "上端开口、下端连通的容器"),
    wrong: [
      {
        text: t("Vessels closed at the top and joined at the bottom", "上端封闭、下端连通的容器"),
        why: t("They must be open at the top.", "上端必须开口。"),
      },
      {
        text: t("Any vessels of the same shape", "形状相同的任意容器"),
        why: t("Shape does not matter; being joined at the bottom does.", "形状无关，关键是底部连通。"),
      },
    ],
    reason: t("**Vessels open at the top and joined at the bottom.**", "**上端开口、下端连通的容器。**"),
  },
  {
    q: t(
      "Connected vessels hold one liquid at rest. How do the levels compare?",
      "连通器里装同种液体，液体静止时，各容器的液面有什么关系？",
    ),
    a: t("They are at the same height", "液面相平"),
    wrong: [
      {
        text: t("The widest vessel's is highest", "最宽的容器液面最高"),
        why: t("Width does not matter for one liquid at rest.", "同种液体静止时与宽窄无关。"),
      },
      {
        text: t("The narrowest vessel's is highest", "最细的容器液面最高"),
        why: t("Width does not matter for one liquid at rest.", "同种液体静止时与宽窄无关。"),
      },
    ],
    reason: t("One liquid at rest: **they are at the same height**.", "同种液体静止时：**液面相平**。"),
  },
  {
    q: t("Which of these works as connected vessels?", "下列哪个是利用连通器原理工作的？"),
    a: t("A ship lock", "船闸"),
    wrong: [
      { text: t("A syringe drawing up medicine", "用注射器吸药液"), why: t("That uses air pressure.", "那是利用大气压。") },
      {
        text: t("A U-tube manometer with its probe in water", "探头放入水中的 U 形管压强计"),
        why: t("One side is closed by the probe's membrane, so it is not open at both ends.", "一端被探头的橡皮膜封闭，不是两端开口。"),
      },
    ],
    reason: t("A lock joins the river and the chamber at the bottom: **a ship lock**.", "船闸使河道与闸室底部连通：**船闸**。"),
  },
  {
    q: t("Why does a kettle's spout rise as high as its body?", "茶壶的壶嘴为什么要和壶身一样高？"),
    a: t("Spout and body are connected vessels, so water stands level in both", "壶嘴和壶身构成连通器，水面相平"),
    wrong: [
      {
        text: t("To make the kettle look good", "为了好看"),
        why: t("A low spout would spill when the kettle is filled.", "壶嘴低了，装满水时会溢出。"),
      },
      {
        text: t("So the water boils sooner", "使水更快烧开"),
        why: t("It is about the water level, not heating.", "这与水位有关，与加热无关。"),
      },
    ],
    reason: t(
      "**Spout and body are connected vessels, so water stands level in both**: a low spout would spill.",
      "**壶嘴和壶身构成连通器，水面相平**：壶嘴低了会溢出。",
    ),
  },
  {
    q: t("How does the water gauge on a boiler show the water level inside?", "锅炉水位计怎样显示锅炉内的水位？"),
    a: t("The gauge and the boiler are connected vessels", "水位计与锅炉构成连通器"),
    wrong: [
      {
        text: t("By the pressure of the steam", "利用蒸汽的压强"),
        why: t("It is open to the boiler above and below, so levels match.", "它上下都与锅炉连通，液面相平。"),
      },
      {
        text: t("By floating a ball", "利用浮球"),
        why: t("It is a glass tube joined to the boiler, not a float.", "它是与锅炉相连的玻璃管，不是浮球。"),
      },
    ],
    reason: t(
      "**The gauge and the boiler are connected vessels**, so the water stands at the same level.",
      "**水位计与锅炉构成连通器**，水面相平。",
    ),
  },
  {
    q: t(
      "A U-tube holds water at rest. More water is poured into its left arm. What happens?",
      "U 形管中装有静止的水。往左管再倒一些水，会怎样？",
    ),
    a: t("Both levels rise until they are equal again", "两侧液面都升高，最后又相平"),
    wrong: [
      {
        text: t("Only the left level rises", "只有左侧液面升高"),
        why: t("Water flows through the bottom until the levels match.", "水从底部流过去，直到液面相平。"),
      },
      { text: t("The right level falls", "右侧液面下降"), why: t("The extra water spreads to both sides.", "多出的水分到两侧。") },
    ],
    reason: t(
      "Connected vessels level out: **both levels rise until they are equal again**.",
      "连通器的液面会相平：**两侧液面都升高，最后又相平**。",
    ),
  },
  {
    q: t("Why does a drain under a sink have a U-shaped bend?", "水池下的排水管为什么有一个 U 形弯？"),
    a: t("Water stays in the bend as connected vessels and blocks smells", "弯管构成连通器，存水挡住异味"),
    wrong: [
      {
        text: t("To slow the water down", "为了让水流慢一些"),
        why: t("The bend keeps water standing in it as a seal.", "弯管里存住的水起密封作用。"),
      },
      {
        text: t("To save pipe", "为了节省管子"),
        why: t("A bend uses more pipe; it is there to hold water.", "弯管用的管子更多，它是为了存水。"),
      },
    ],
    reason: t("**Water stays in the bend as connected vessels and blocks smells.**", "**弯管构成连通器，存水挡住异味。**"),
  },
  {
    q: t(
      "Two connected arms hold water and oil, which do not mix, at rest. Are the top levels equal?",
      "连通器两侧分别装着互不相溶的水和油，静止时。两侧液面一定相平吗？",
    ),
    a: t("Not necessarily; only one liquid at rest stands level", "不一定，只有同种液体静止时液面才相平"),
    wrong: [
      { text: t("Yes, always", "一定相平"), why: t("Levels match only for one liquid.", "只有同种液体液面才相平。") },
      {
        text: t("The water stands higher", "水面一定更高"),
        why: t("The less dense oil needs a taller column for the same pressure.", "密度小的油需要更高的液柱才能产生相同的压强。"),
      },
    ],
    reason: t("**Not necessarily; only one liquid at rest stands level.**", "**不一定，只有同种液体静止时液面才相平。**"),
  },
  {
    q: t("A water tower supplies taps lower down. Why does water come out of them?", "水塔给低处的水龙头供水。水为什么能从水龙头流出？"),
    a: t("The tower and the pipes are connected vessels, and the tower's level is higher", "水塔和水管构成连通器，水塔水面更高"),
    wrong: [
      {
        text: t("Pumps in every tap push it out", "每个水龙头里有水泵"),
        why: t("The height of the water in the tower is enough.", "水塔中水位的高度就足够了。"),
      },
      {
        text: t("Air pressure pushes it out", "大气压把水压出"),
        why: t("The air presses on both ends; the difference of levels drives the water.", "大气压作用在两端，是液面高度差使水流动。"),
      },
    ],
    reason: t(
      "**The tower and the pipes are connected vessels, and the tower's level is higher**, so water flows to the lower taps.",
      "**水塔和水管构成连通器，水塔水面更高**，水流向低处的水龙头。",
    ),
  },
  {
    q: t(
      "A ship going upstream enters a lock. The lower gate shuts and the upper valve opens. What happens?",
      "船上行进入船闸，关闭下游闸门，打开上游阀门。会发生什么？",
    ),
    a: t("Water flows in until the chamber's level matches the upper river", "水流入闸室，直到闸室水面与上游相平"),
    wrong: [
      {
        text: t("Water flows out of the chamber", "闸室的水流出"),
        why: t("The upper river is higher, so water flows in.", "上游水面高，水流进来。"),
      },
      {
        text: t("Nothing, until a pump starts", "什么都不发生，要等水泵启动"),
        why: t("Connected vessels level out by themselves.", "连通器的液面会自动相平。"),
      },
    ],
    reason: t(
      "Chamber and upper river become connected vessels: **water flows in until the chamber's level matches the upper river**.",
      "闸室与上游构成连通器：**水流入闸室，直到闸室水面与上游相平**。",
    ),
  },
];

const connectedVessels: KnowledgePointDef = {
  id: "connected-vessels",
  title: t("Connected vessels", "连通器"),
  explanation: t(
    `Vessels **open at the top and joined at the bottom** are **connected vessels**. When they hold **one liquid at rest**, its surfaces in every part stand at the **same height**: a higher level would press harder at the bottom and push liquid across until the levels match.

Kettles, boiler gauges, U-bends under sinks, water towers and **ship locks** all work this way.

> **Watch out.** Levels match only for one liquid at rest; and a vessel closed at one end, like a manometer's probe, is not open connected vessels.`,
    `**上端开口、下端连通**的容器叫做**连通器**。连通器里装**同种液体**，液体**静止**时，各部分中的液面总是**相平**的：哪边液面高，底部的压强就大，液体就流过去，直到液面相平。

茶壶、锅炉水位计、水池下的回水弯、水塔供水和**船闸**都利用了连通器。

> **注意。** 只有同种液体且静止时液面才相平；一端封闭的容器，如压强计的探头一侧，不是连通器。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      connectedBank,
      t("Open at the top, joined at the bottom, one liquid at rest: the levels match.", "上端开口、下端连通、同种液体静止：液面相平。"),
    ),
};

/** liquidPressureMiddle teaches p = ρgh, the features of liquid pressure and connected vessels. */
export const liquidPressureMiddle: TopicDef = {
  id: "liquid-pressure-middle",
  title: t("Liquid Pressure", "液体的压强"),
  summary: t(
    "Find the pressure at a depth with p = ρgh, state the features of liquid pressure, and explain connected vessels and ship locks.",
    "用 p = ρgh 求某深度的压强，说出液体压强的特点，解释连通器和船闸。",
  ),
  strand: "mechanics",
  prerequisites: ["pressure-of-solids", "uses-of-density"],
  encompasses: [{ topic: "pressure-of-solids", weight: 0.2 }],
  intro: t(
    `Dive to the bottom of a pool and your ears hurt: the water presses on you, more the deeper you go. A liquid presses not only down on the bottom but also sideways on the walls and up from below, because it has weight and flows.

Its pressure depends only on how deep and how dense it is: $p = \\rho g h$. That is why dams are thick at the bottom, and why water in a kettle stands as high in its spout as in its body.

In this lesson we compute liquid pressures, collect their features, and use connected vessels.`,
    `潜到泳池底，耳朵会疼：水压着你，越深压得越厉害。液体受重力又能流动，所以不仅向下压容器底，还向侧面压容器壁，向上压浸在其中的物体。

液体压强只与深度和密度有关：$p = \\rho g h$。所以大坝修得下宽，茶壶壶嘴里的水面与壶身里的一样高。

这节课计算液体压强，归纳它的特点，并运用连通器。`,
  ),
  knowledgePoints: [liquidPressureDepth, liquidFeatures, connectedVessels],
};

// Atmospheric pressure

const torricelliBank: readonly Situation[] = [
  {
    q: t(
      "In Torricelli's experiment at sea level, how high does the mercury stand above the dish?",
      "在海平面附近做托里拆利实验，水银柱比槽中水银面高多少？",
    ),
    a: t("About 760 mm", "约 760 mm"),
    wrong: [
      { text: t("About 76 mm", "约 76 mm"), why: t("It is 76 cm, ten times that.", "是 76 cm，是它的十倍。") },
      {
        text: t("About 10 m", "约 10 m"),
        why: t("A column of water would stand about 10 m; mercury is 13.6 times denser.", "水柱约 10 m；水银密度是水的 13.6 倍。"),
      },
    ],
    reason: t("Standard air pressure holds up **about 760 mm** of mercury.", "标准大气压能支持约 **760 mm** 高的水银柱。"),
  },
  {
    q: t(
      "In Torricelli's experiment, the tube is tilted. What happens to the vertical height of the mercury column?",
      "在托里拆利实验中，把玻璃管倾斜。水银柱的竖直高度怎样变化？",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      {
        text: t("It grows", "变大"),
        why: t(
          "The column gets longer along the tube, but its vertical height is set by the air pressure.",
          "水银柱沿管变长，但竖直高度由大气压决定。",
        ),
      },
      {
        text: t("It falls", "变小"),
        why: t("The air pressure is unchanged, so the vertical height is too.", "大气压不变，竖直高度也不变。"),
      },
    ],
    reason: t("The vertical height depends only on the air pressure: **it stays the same**.", "竖直高度只取决于大气压：**不变**。"),
  },
  {
    q: t(
      "In Torricelli's experiment, a thicker tube is used. What happens to the height of the mercury column?",
      "在托里拆利实验中，换用更粗的玻璃管。水银柱的高度怎样变化？",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      { text: t("It falls", "变小"), why: t("Liquid pressure depends on height, not on width.", "液体压强与高度有关，与粗细无关。") },
      { text: t("It grows", "变大"), why: t("The width of the tube does not matter.", "管的粗细不影响高度。") },
    ],
    reason: t("$p = \\rho g h$ has no width in it: **it stays the same**.", "$p = \\rho g h$ 中不含粗细：**不变**。"),
  },
  {
    q: t(
      "In Torricelli's experiment, a little air gets into the top of the tube. What happens to the mercury column?",
      "在托里拆利实验中，管顶混进了少量空气。水银柱会怎样？",
    ),
    a: t("It is lower than it should be", "比正常值低"),
    wrong: [
      {
        text: t("It is higher than it should be", "比正常值高"),
        why: t("The trapped air presses the mercury down.", "管内空气向下压水银。"),
      },
      { text: t("It is unchanged", "不变"), why: t("The space above the mercury is no longer empty.", "水银柱上方不再是真空。") },
    ],
    reason: t("The trapped air pushes down on the column: **it is lower than it should be**.", "管内空气向下压水银柱：**比正常值低**。"),
  },
  {
    q: t("Which experiment first showed that the atmosphere presses with great force?", "哪个实验最早有力地证明了大气压的存在？"),
    a: t("The Magdeburg hemispheres", "马德堡半球实验"),
    wrong: [
      {
        text: t("Torricelli's experiment", "托里拆利实验"),
        why: t(
          "Torricelli measured the air pressure; the hemispheres showed its force.",
          "托里拆利测出了大气压的值；马德堡半球显示了它的存在和巨大。",
        ),
      },
      { text: t("The slope-and-cart experiment", "斜面小车实验"), why: t("That is about force and motion.", "那是研究力和运动的实验。") },
    ],
    reason: t(
      "Teams of horses could not pull apart two emptied hemispheres: **the Magdeburg hemispheres**.",
      "几队马都拉不开抽成真空的两个半球：**马德堡半球实验**。",
    ),
  },
  {
    q: t("What is the value of standard atmospheric pressure?", "标准大气压的值是多少？"),
    a: t("About 1.013 × 10⁵ Pa", "约 1.013 × 10⁵ Pa"),
    wrong: [
      { text: t("About 1.013 × 10³ Pa", "约 1.013 × 10³ Pa"), why: t("That is a hundred times too small.", "小了一百倍。") },
      {
        text: t("About 760 Pa", "约 760 Pa"),
        why: t("760 is the height in mm of mercury, not the pressure in pascals.", "760 是水银柱的高度（mm），不是以帕为单位的压强。"),
      },
    ],
    reason: t(
      "$p = \\rho g h = 13.6 \\times 10^{3} \\times 9.8 \\times 0.76 \\approx$ **1.013 × 10⁵ Pa**.",
      "$p = \\rho g h = 13.6 \\times 10^{3} \\times 9.8 \\times 0.76 \\approx$ **1.013 × 10⁵ Pa**。",
    ),
  },
  {
    q: t(
      "Torricelli's experiment is done with water instead of mercury. About how tall would the water column be?",
      "如果用水代替水银做托里拆利实验，水柱大约有多高？",
    ),
    a: t("About 10 m", "约 10 m"),
    wrong: [
      {
        text: t("About 76 cm", "约 76 cm"),
        why: t("Water is 13.6 times less dense, so the column is 13.6 times taller.", "水的密度是水银的 1/13.6，水柱高 13.6 倍。"),
      },
      { text: t("About 1 m", "约 1 m"), why: t("h = p / (ρg) = 10⁵ / 10⁴ = 10 m.", "h = p/(ρg) = 10⁵/10⁴ = 10 m。") },
    ],
    reason: t(
      "$h = \\frac{p}{\\rho g} = \\frac{1.0 \\times 10^{5}}{1000 \\times 10} =$ **about 10 m**.",
      "$h = \\frac{p}{\\rho g} = \\frac{1.0 \\times 10^{5}}{1000 \\times 10} =$ **约 10 m**。",
    ),
  },
  {
    q: t("Why is the space above the mercury in Torricelli's tube a vacuum?", "托里拆利实验中水银柱上方为什么是真空？"),
    a: t("The tube was full of mercury before it was turned over", "玻璃管倒置前灌满了水银"),
    wrong: [
      {
        text: t("The air was pumped out", "空气被抽走了"),
        why: t("No pump is used: the tube is filled with mercury and turned over.", "没有用抽气机：管里灌满水银后倒置。"),
      },
      {
        text: t("The mercury absorbs air", "水银吸收了空气"),
        why: t("There was never any air in the full tube.", "灌满的管里本来就没有空气。"),
      },
    ],
    reason: t(
      "**The tube was full of mercury before it was turned over**, so no air could be above it.",
      "**玻璃管倒置前灌满了水银**，上方不会有空气。",
    ),
  },
  {
    q: t("A mercury barometer is carried up a mountain. How does the column change?", "把水银气压计带到山上。水银柱怎样变化？"),
    a: t("It falls", "变低"),
    wrong: [
      { text: t("It rises", "变高"), why: t("Air pressure falls with height.", "大气压随高度增加而减小。") },
      { text: t("It stays the same", "不变"), why: t("Less air above means less pressure.", "上方空气少，压强小。") },
    ],
    reason: t("Air pressure falls with height, so the column **falls**.", "大气压随高度增加而减小，水银柱**变低**。"),
  },
  {
    q: t(
      "In Torricelli's experiment, the tube is pushed further down into the dish. What happens to the height of the column above the dish?",
      "在托里拆利实验中，把玻璃管向下按入槽中更多。管内外水银面的高度差怎样变化？",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      {
        text: t("It falls", "变小"),
        why: t("The column adjusts; its height above the dish is set by the air pressure.", "水银柱会自动调整，高度差由大气压决定。"),
      },
      { text: t("It grows", "变大"), why: t("The air pressure is unchanged.", "大气压不变。") },
    ],
    reason: t("Only the air pressure sets it: **it stays the same**.", "只由大气压决定：**不变**。"),
  },
];

const torricelli: KnowledgePointDef = {
  id: "torricelli-experiment",
  title: t("Torricelli's experiment", "托里拆利实验"),
  explanation: t(
    `The **Magdeburg hemispheres** showed that the air presses with great force. **Torricelli** measured it: a tube about $1\\ \\mathrm{m}$ long is filled with mercury, closed, turned over into a dish of mercury and opened. The mercury falls until its column stands about **$760\\ \\mathrm{mm}$** above the dish, with a vacuum above it. The air's pressure on the dish holds up the column:
$$p_0 = \\rho_{\\text{Hg}} g h \\approx 1.013 \\times 10^{5}\\ \\mathrm{Pa}.$$
Tilting the tube, using a thicker one, or pushing it deeper leaves the **vertical** height the same; only air in the tube or a change of air pressure changes it.

> **Watch out.** The height is vertical, measured from the surface of the mercury in the dish.`,
    `**马德堡半球实验**证明了大气压的存在而且很大。**托里拆利**测出了它的值：把约 $1\\ \\mathrm{m}$ 长的玻璃管灌满水银，堵住管口倒插在水银槽中，放开后水银柱下降，到高出槽中水银面约 **$760\\ \\mathrm{mm}$** 时停止，上方是真空。大气压作用在槽中水银面上，支持着这段水银柱：
$$p_0 = \\rho_{\\text{汞}} g h \\approx 1.013 \\times 10^{5}\\ \\mathrm{Pa}。$$
把管倾斜、换粗管、把管按深一些，**竖直**高度都不变；只有管内混入空气或大气压变化才会改变它。

> **注意。** 高度是竖直高度，从槽中水银面量起。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      torricelliBank,
      t("Only the air pressure sets the vertical height of the column, about 760 mm.", "只有大气压决定水银柱的竖直高度，约 760 mm。"),
    ),
};

const airBank: readonly Situation[] = [
  {
    q: t("How does air pressure change as you climb a mountain?", "登山时，大气压怎样变化？"),
    a: t("It falls", "减小"),
    wrong: [
      { text: t("It rises", "增大"), why: t("Higher up there is less air above you.", "越高，上方的空气越少。") },
      { text: t("It stays the same", "不变"), why: t("Air pressure falls with height.", "大气压随高度增加而减小。") },
    ],
    reason: t("Less air above: it **falls**.", "上方空气少：**减小**。"),
  },
  {
    q: t("Why is it hard to cook rice well on a high plateau without a pressure cooker?", "在高原上不用高压锅为什么很难煮熟米饭？"),
    a: t("The low air pressure lowers the boiling point of water", "气压低，水的沸点低"),
    wrong: [
      {
        text: t("The fire burns hotter there", "那里火更旺"),
        why: t("The problem is the water boils at too low a temperature.", "问题是水在较低的温度就沸腾了。"),
      },
      {
        text: t("Water boils at a higher temperature there", "那里水的沸点更高"),
        why: t("Lower pressure, lower boiling point.", "气压低，沸点低。"),
      },
    ],
    reason: t("**The low air pressure lowers the boiling point of water**, below 100 °C.", "**气压低，水的沸点低**，低于 100 °C。"),
  },
  {
    q: t("How does a pressure cooker cook food faster?", "高压锅为什么能更快煮熟食物？"),
    a: t("Higher pressure inside raises the boiling point", "锅内气压高，沸点高"),
    wrong: [
      { text: t("It lowers the boiling point", "它降低了沸点"), why: t("Higher pressure raises the boiling point.", "气压高，沸点升高。") },
      {
        text: t("It uses more fire", "它用的火更大"),
        why: t("The same flame: the water just gets hotter before boiling.", "火一样大，只是水沸腾前温度更高。"),
      },
    ],
    reason: t("**Higher pressure inside raises the boiling point**, above 100 °C.", "**锅内气压高，沸点高**，高于 100 °C。"),
  },
  {
    q: t("What pushes a drink up a straw?", "用吸管喝饮料时，是什么把饮料压进嘴里？"),
    a: t("The air pressure on the drink's surface", "大气压作用在饮料表面"),
    wrong: [
      {
        text: t("The pull of the mouth on the drink", "嘴对饮料的吸力"),
        why: t(
          "The mouth lowers the pressure in the straw; the air outside pushes the drink up.",
          "嘴使吸管内气压减小，外面的大气压把饮料压上来。",
        ),
      },
      { text: t("The weight of the drink", "饮料的重力"), why: t("Weight pulls the drink down, not up.", "重力使饮料向下，不是向上。") },
    ],
    reason: t(
      "Sucking lowers the pressure in the straw, so **the air pressure on the drink's surface** pushes it up.",
      "吸气使管内气压减小，**大气压作用在饮料表面**把它压上来。",
    ),
  },
  {
    q: t("Why does a suction hook stick to a smooth wall?", "吸盘挂钩为什么能吸在光滑的墙上？"),
    a: t("The air outside presses it against the wall", "外面的大气压把它压在墙上"),
    wrong: [
      { text: t("Glue on the hook", "挂钩上有胶"), why: t("Pressing out the air, not glue, holds it.", "靠的是挤出空气，不是胶。") },
      {
        text: t("The wall attracts it", "墙吸引它"),
        why: t("With the air squeezed out, the air outside pushes it on.", "里面的空气被挤出，外面的空气把它压住。"),
      },
    ],
    reason: t(
      "With the air squeezed out from under it, **the air outside presses it against the wall**.",
      "挤出里面的空气后，**外面的大气压把它压在墙上**。",
    ),
  },
  {
    q: t(
      "A sealed bag of crisps bought at sea level is carried up a high mountain. What happens to it?",
      "在海边买的密封薯片袋，带到高山上会怎样？",
    ),
    a: t("It swells", "鼓起来"),
    wrong: [
      {
        text: t("It shrinks", "瘪下去"),
        why: t("The air outside presses less, so the air inside pushes it out.", "外面的气压小了，袋内气体把袋子撑开。"),
      },
      {
        text: t("Nothing happens", "没有变化"),
        why: t("The pressure outside falls while the inside stays the same.", "外面的气压减小，里面的不变。"),
      },
    ],
    reason: t("Lower pressure outside: it **swells**.", "外面气压低：**鼓起来**。"),
  },
  {
    q: t(
      "A glass full to the brim with water is covered with a card and turned over. Why does the card stay on?",
      "装满水的杯子盖上硬纸片后倒过来，纸片为什么不掉？",
    ),
    a: t("The air pressure pushes the card up", "大气压把纸片向上托住"),
    wrong: [
      {
        text: t("The water sticks the card on", "水把纸片粘住"),
        why: t("It is the air below pushing up that holds it.", "是下面的空气向上托住它。"),
      },
      {
        text: t("The card has no weight", "纸片没有重力"),
        why: t("It has weight; the air's push is far larger.", "它有重力，只是大气压的托力大得多。"),
      },
    ],
    reason: t(
      "**The air pressure pushes the card up**, more than the water's weight presses down.",
      "**大气压把纸片向上托住**，比水的压力大得多。",
    ),
  },
  {
    q: t("How does a syringe draw up medicine?", "注射器怎样吸进药液？"),
    a: t(
      "Pulling the plunger lowers the pressure inside, and the air pressure pushes the medicine in",
      "拉活塞使筒内气压减小，大气压把药液压进去",
    ),
    wrong: [
      {
        text: t("The plunger pulls the medicine directly", "活塞直接拉药液"),
        why: t("The plunger does not touch the medicine.", "活塞并不接触药液。"),
      },
      {
        text: t("The needle sucks it up", "针头把它吸上来"),
        why: t("It is the air pressure outside that pushes it.", "是外面的大气压把它压进去。"),
      },
    ],
    reason: t(
      "**Pulling the plunger lowers the pressure inside, and the air pressure pushes the medicine in.**",
      "**拉活塞使筒内气压减小，大气压把药液压进去。**",
    ),
  },
  {
    q: t("What instrument measures air pressure without a liquid?", "哪种仪器不用液体就能测量大气压？"),
    a: t("An aneroid barometer", "金属盒气压计（无液气压计）"),
    wrong: [
      { text: t("A mercury barometer", "水银气压计"), why: t("That one uses a liquid, mercury.", "它要用水银。") },
      { text: t("A spring balance", "弹簧测力计"), why: t("A spring balance measures force.", "弹簧测力计测力。") },
    ],
    reason: t(
      "A sealed metal box flexes with the air pressure: **an aneroid barometer**.",
      "密封的金属盒随气压变形：**金属盒气压计（无液气压计）**。",
    ),
  },
  {
    q: t("Why does a mountain climber's ear feel blocked as they climb?", "登山者向上攀登时，为什么会觉得耳朵发闷？"),
    a: t("The air pressure outside falls below that inside the ear", "外界气压降低，低于耳内的气压"),
    wrong: [
      {
        text: t("The air outside presses harder", "外面的气压增大"),
        why: t("Air pressure falls, not rises, going up.", "越往上，气压越小。"),
      },
      {
        text: t("It gets colder", "天气变冷"),
        why: t("It is the difference of pressure across the eardrum.", "是鼓膜两侧的气压差造成的。"),
      },
    ],
    reason: t(
      "**The air pressure outside falls below that inside the ear**, pushing the eardrum out.",
      "**外界气压降低，低于耳内的气压**，鼓膜向外鼓。",
    ),
  },
];

const airAroundUs: KnowledgePointDef = {
  id: "air-pressure-around-us",
  title: t("Air pressure around us", "生活中的大气压"),
  explanation: t(
    `The air presses on everything in it, in every direction. We notice it when the pressure on one side is reduced: sucking a straw, pulling a syringe's plunger, pressing out a suction hook. Then the air on the other side pushes.

Air pressure **falls with height**, and with it the **boiling point** of water: on a plateau water boils below $100\\ \\mathrm{°C}$, while a **pressure cooker** raises the pressure, and the boiling point, above it. Barometers measure air pressure: mercury ones, and aneroid ones with a sealed metal box.

> **Watch out.** A straw does not pull the drink: the mouth lowers the pressure inside, and the air outside pushes the drink up.`,
    `空气对浸在其中的物体在各个方向都有压强。当一侧的气压减小时，我们才注意到它：用吸管喝饮料、拉注射器的活塞、按压吸盘。这时另一侧的大气就把物体压过去。

大气压**随高度的增加而减小**，水的**沸点**也随之降低：在高原上水不到 $100\\ \\mathrm{°C}$ 就沸腾，而**高压锅**增大锅内气压，使沸点高于 $100\\ \\mathrm{°C}$。测量大气压用气压计：水银气压计，以及用密封金属盒的无液气压计。

> **注意。** 吸管并不"吸"饮料：嘴使管内气压减小，外面的大气压把饮料压上来。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      airBank,
      t(
        "Lower the pressure on one side and the air on the other pushes; higher up, lower pressure and boiling point.",
        "一侧气压减小，另一侧的大气就把物体压过去；越高，气压和沸点越低。",
      ),
    ),
};

const airForces = [
  { en: "A suction hook's cup", zh: "吸盘", cm2: 10, kind: "force" },
  { en: "A palm", zh: "手掌", cm2: 150, kind: "force" },
  { en: "A window pane", zh: "一块窗玻璃", cm2: 5000, kind: "force" },
  { en: "A suction hook's cup", zh: "吸盘", cm2: 20, kind: "force" },
  { en: "A desk top", zh: "桌面", cm2: 3000, kind: "force" },
  { en: "A coin", zh: "一枚硬币", cm2: 5, kind: "force" },
] as const;
const columns = [
  { en: "water", zh: "水", rho: "1000" },
  { en: "alcohol", zh: "酒精", rho: "800" },
  { en: "oil", zh: "油", rho: "800" },
  { en: "salt water", zh: "盐水", rho: "1250" },
] as const;

const forceOfAir: KnowledgePointDef = {
  id: "force-of-the-air",
  title: t("The force of the air", "大气压力"),
  explanation: t(
    `Air pressure is about $1.0 \\times 10^{5}\\ \\mathrm{Pa}$: every square metre carries a force of $10^{5}\\ \\mathrm{N}$, the weight of about ten tonnes. The force on an area is
$$F = p_0 S,$$
with $S$ in square metres: on a $10\\ \\mathrm{cm^2}$ suction cup, $F = 10^{5} \\times 10^{-3} = 100\\ \\mathrm{N}$.

The same pressure holds up a column of liquid of height $h = \\frac{p_0}{\\rho g}$: about $10\\ \\mathrm{m}$ of water.

> **Watch out.** Turn cm² into m²: $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$.`,
    `大气压约为 $1.0 \\times 10^{5}\\ \\mathrm{Pa}$：每平方米受到 $10^{5}\\ \\mathrm{N}$ 的压力，相当于约十吨物体的重力。作用在某一面积上的压力为
$$F = p_0 S，$$
$S$ 以平方米为单位：$10\\ \\mathrm{cm^2}$ 的吸盘受到 $F = 10^{5} \\times 10^{-3} = 100\\ \\mathrm{N}$。

同样的大气压能支持高 $h = \\frac{p_0}{\\rho g}$ 的液柱：约 $10\\ \\mathrm{m}$ 高的水柱。

> **注意。** 要把 cm² 化成 m²：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。`,
  ),
  generate(rng) {
    const which = rng.cycle([...airForces.map((_, i) => i), ...columns.map((_, i) => -1 - i)]);
    const force = which >= 0;
    if (force) {
      const a = airForces[which] ?? airForces[0];
      const S = n(a.cm2).div(n(10000));
      const F = n(100000).mul(S);
      return quantityProblem({
        prompt: t(
          `${a.en} has an area of ${a.cm2} cm². What force does the air pressure of 1.0 × 10⁵ Pa exert on one side of it?`,
          `${a.zh}的面积为 ${a.cm2} cm²。1.0 × 10⁵ Pa 的大气压对它一面的压力是多少？`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          { value: n(100000).mul(n(a.cm2)), why: t("Turn cm² into m² before multiplying.", "相乘前要把 cm² 化成 m²。") },
          { value: n(100000).div(S), why: t("Force is pressure times area, F = pS.", "压力等于压强乘面积，F = pS。") },
        ],
        solution: withCheck(
          t(
            `$S = ${a.cm2}\\ \\mathrm{cm^2} = ${show(S)}\\ \\mathrm{m^2}$; $F = p_0 S = 1.0 \\times 10^{5} \\times ${show(S)} = ${qty(F, "N")}$.`,
            `$S = ${a.cm2}\\ \\mathrm{cm^2} = ${show(S)}\\ \\mathrm{m^2}$；$F = p_0 S = 1.0 \\times 10^{5} \\times ${show(S)} = ${qty(F, "N")}$。`,
          ),
          t(`$\\dfrac{${show(F)}}{${show(S)}} = 10^{5}\\ \\mathrm{Pa}$. ✓`, `$\\dfrac{${show(F)}}{${show(S)}} = 10^{5}\\ \\mathrm{Pa}$。✓`),
        ),
      });
    }
    const c = columns[-1 - which] ?? columns[0];
    const h = n(100000).div(n(c.rho).mul(n(10)));
    return quantityProblem({
      prompt: t(
        `How tall a column of ${c.en} (ρ = ${c.rho} kg/m³) can an air pressure of 1.0 × 10⁵ Pa hold up? Take g = 10 N/kg.`,
        `1.0 × 10⁵ Pa 的大气压能支持多高的${c.zh}柱（ρ = ${c.rho} kg/m³）？g 取 10 N/kg。`,
      ),
      answer: h,
      unit: "m",
      mistakes: [
        {
          value: n(0.76),
          why: t("76 cm is the height for mercury; this liquid is far less dense.", "76 cm 是水银柱的高度；这种液体的密度小得多。"),
        },
        { value: n(100000).div(n(c.rho)), why: t("Divide by ρg, not by ρ alone.", "要除以 ρg，而不是只除以 ρ。") },
      ],
      solution: withCheck(
        t(
          `$p_0 = \\rho g h$, so $h = \\dfrac{p_0}{\\rho g} = \\dfrac{1.0 \\times 10^{5}}{${c.rho} \\times 10} = ${qty(h, "m")}$.`,
          `$p_0 = \\rho g h$，所以 $h = \\dfrac{p_0}{\\rho g} = \\dfrac{1.0 \\times 10^{5}}{${c.rho} \\times 10} = ${qty(h, "m")}$。`,
        ),
        t(
          `$${c.rho} \\times 10 \\times ${show(h)} = 1.0 \\times 10^{5}$. ✓`,
          `$${c.rho} \\times 10 \\times ${show(h)} = 1.0 \\times 10^{5}$。✓`,
        ),
      ),
    });
  },
};

/** atmosphericPressure teaches Torricelli's experiment, air pressure in daily life and its force. */
export const atmosphericPressure: TopicDef = {
  id: "atmospheric-pressure-middle",
  title: t("Atmospheric Pressure", "大气压强"),
  summary: t(
    "Explain Torricelli's experiment, use air pressure and its fall with height in daily life, and find the force of the air on an area.",
    "解释托里拆利实验，运用大气压及其随高度的变化解释生活现象，求大气对某一面积的压力。",
  ),
  strand: "mechanics",
  prerequisites: ["liquid-pressure-middle"],
  encompasses: [{ topic: "liquid-pressure-middle", weight: 0.3 }],
  intro: t(
    `We live at the bottom of an ocean of air, kilometres deep, and like water it presses on everything in it. We feel nothing because the air presses equally from every side, inside and out.

Take the air from one side and its force appears: in 1654, sixteen horses could not pull apart two hemispheres with the air pumped out from between them. Torricelli measured this pressure with a column of mercury: about $760\\ \\mathrm{mm}$.

In this lesson we follow Torricelli's experiment, explain straws, suction hooks and pressure cookers, and compute the force of the air.`,
    `我们生活在几十千米深的大气"海洋"的底部，大气像水一样对浸在其中的物体有压强。我们感觉不到，是因为大气从各个方向、从里到外同样地压着。

把一侧的空气抽走，它的力就显现出来：1654 年，十六匹马也没能拉开抽去空气的两个半球。托里拆利用水银柱测出了这个压强：约 $760\\ \\mathrm{mm}$ 汞柱。

这节课学习托里拆利实验，解释吸管、吸盘和高压锅，并计算大气压力。`,
  ),
  knowledgePoints: [torricelli, airAroundUs, forceOfAir],
};

// Pressure and flow speed

const flowBank: readonly Situation[] = [
  {
    q: t("In a moving fluid, where is the pressure smaller?", "在流体中，流速大的地方压强怎样？"),
    a: t("Where it flows faster", "流速大的地方压强小"),
    wrong: [
      { text: t("Where it flows more slowly", "流速小的地方压强小"), why: t("Faster flow, lower pressure.", "流速越大，压强越小。") },
      {
        text: t("Pressure does not depend on flow", "压强与流速无关"),
        why: t("Blowing between two sheets of paper pulls them together.", "向两张纸中间吹气，纸会靠拢。"),
      },
    ],
    reason: t("**Where it flows faster** the pressure is smaller.", "**流速大的地方压强小。**"),
  },
  {
    q: t("You blow hard between two sheets of paper hanging side by side. What do they do?", "向两张竖直悬挂的纸中间用力吹气，纸会怎样？"),
    a: t("Move together", "向中间靠拢"),
    wrong: [
      { text: t("Fly apart", "向两边分开"), why: t("The fast air between them has the lower pressure.", "中间的空气流速大，压强小。") },
      { text: t("Stay still", "不动"), why: t("The pressure outside is now larger than between them.", "外侧压强比中间大。") },
    ],
    reason: t("Faster air between them, lower pressure: they **move together**.", "中间空气流速大、压强小：纸**向中间靠拢**。"),
  },
  {
    q: t(
      "Why must people on a platform stand behind the safety line as a fast train passes?",
      "高速列车经过时，站台上的人为什么必须站在安全线以外？",
    ),
    a: t(
      "The fast air near the train has lower pressure, which could push people towards it",
      "列车附近空气流速大、压强小，人会被压向列车",
    ),
    wrong: [
      {
        text: t("The train's wind would blow them away from it", "列车带起的风会把人吹离列车"),
        why: t("The danger is being pushed towards the train.", "危险是被推向列车。"),
      },
      { text: t("The train is hot", "列车很热"), why: t("The danger is from the difference of pressure.", "危险来自压强差。") },
    ],
    reason: t(
      "**The fast air near the train has lower pressure, which could push people towards it.**",
      "**列车附近空气流速大、压强小，人会被压向列车。**",
    ),
  },
  {
    q: t("Why must two ships not sail close side by side?", "两艘船为什么不能并排近距离航行？"),
    a: t("The fast water between them has lower pressure and pushes them together", "两船间水流速大、压强小，会使两船相撞"),
    wrong: [
      {
        text: t("Their waves would push them apart", "波浪会把它们推开"),
        why: t("They are pushed together, not apart.", "它们被推向一起，而不是分开。"),
      },
      {
        text: t("They would block each other's view", "会互相遮挡视线"),
        why: t("The real danger is the low pressure between them.", "真正的危险是两船间的低压。"),
      },
    ],
    reason: t("**The fast water between them has lower pressure and pushes them together.**", "**两船间水流速大、压强小，会使两船相撞。**"),
  },
  {
    q: t("Why is the upper surface of an aircraft wing curved and the lower one flatter?", "飞机机翼为什么上表面弯曲、下表面较平？"),
    a: t("Air flows faster over the top, so the pressure there is lower and the wing is lifted", "上方空气流速大、压强小，使机翼获得升力"),
    wrong: [
      {
        text: t("To reduce air resistance only", "只是为了减小空气阻力"),
        why: t("The shape is what gives lift.", "这种形状是为了获得升力。"),
      },
      {
        text: t("Air flows faster under the wing", "下方空气流速大"),
        why: t("It is the curved top that the air passes faster.", "是弯曲的上表面空气流速大。"),
      },
    ],
    reason: t(
      "**Air flows faster over the top, so the pressure there is lower and the wing is lifted.**",
      "**上方空气流速大、压强小，使机翼获得升力。**",
    ),
  },
  {
    q: t("A strong wind blows over a house. Why can it lift the roof off?", "大风吹过屋顶，为什么可能把屋顶掀起？"),
    a: t("Fast air above lowers the pressure, and the still air inside pushes up", "屋顶上方空气流速大、压强小，屋内静止空气向上推"),
    wrong: [
      {
        text: t("The wind pushes it from below", "风从下面吹"),
        why: t("The wind blows over the top; the push comes from the air inside.", "风从上方吹过，推力来自屋内空气。"),
      },
      { text: t("The roof gets lighter", "屋顶变轻了"), why: t("Its weight does not change; the pressures do.", "重力不变，变的是压强。") },
    ],
    reason: t(
      "**Fast air above lowers the pressure, and the still air inside pushes up.**",
      "**屋顶上方空气流速大、压强小，屋内静止空气向上推。**",
    ),
  },
  {
    q: t(
      "You blow across the top of a strip of paper held below your lip. What does it do?",
      "把纸条放在嘴唇下方，沿纸条上表面吹气。纸条会怎样？",
    ),
    a: t("It rises", "向上飘起"),
    wrong: [
      { text: t("It drops further", "更往下垂"), why: t("The fast air above it has lower pressure.", "上方空气流速大，压强小。") },
      { text: t("It stays where it is", "不动"), why: t("The air below now presses harder.", "下方气压更大。") },
    ],
    reason: t("Lower pressure above: it **rises**.", "上方压强小：纸条**向上飘起**。"),
  },
  {
    q: t("A shower is turned on and the shower curtain moves. Which way?", "打开淋浴，浴帘会怎样飘动？"),
    a: t("Inwards, towards the falling water", "向里，飘向水流"),
    wrong: [
      {
        text: t("Outwards, away from the water", "向外，离开水流"),
        why: t("The moving air inside has lower pressure.", "里面流动的空气压强小。"),
      },
      { text: t("It stays still", "不动"), why: t("The still air outside now presses harder.", "外面静止的空气压强更大。") },
    ],
    reason: t(
      "The water drags the air inside into motion, lowering its pressure: **inwards, towards the falling water**.",
      "水流带动里面的空气流动，压强减小：**向里，飘向水流**。",
    ),
  },
  {
    q: t(
      "Blowing down through a funnel onto a table tennis ball held in it, why does the ball not blow away?",
      "从漏斗口向下吹气，漏斗里的乒乓球为什么不掉下来？",
    ),
    a: t("The fast air above the ball has lower pressure than the still air below", "球上方空气流速大、压强小，下方静止空气压强大"),
    wrong: [
      { text: t("The ball sticks to the funnel", "球粘在漏斗上"), why: t("The difference of pressure holds it.", "是压强差把它托住。") },
      {
        text: t("The air pushes it upwards from the mouth", "嘴里的气把它向上推"),
        why: t("The breath flows past the ball; the still air below pushes it up.", "气流从球旁流过，下方静止的空气把它托住。"),
      },
    ],
    reason: t(
      "**The fast air above the ball has lower pressure than the still air below.**",
      "**球上方空气流速大、压强小，下方静止空气压强大。**",
    ),
  },
  {
    q: t("Why does an umbrella sometimes turn inside out in a strong wind?", "大风天撑伞，伞为什么有时会被向上翻起？"),
    a: t("Air flows faster over the curved top, so the pressure above is lower", "伞上方空气流速大、压强小"),
    wrong: [
      {
        text: t("Air flows faster below the umbrella", "伞下方空气流速大"),
        why: t("The curved top makes the air above go faster.", "弯曲的上表面使上方空气流得更快。"),
      },
      { text: t("The umbrella is too light", "伞太轻了"), why: t("It is lifted by the difference of pressure.", "它是被压强差掀起的。") },
    ],
    reason: t(
      "Like a wing: **air flows faster over the curved top, so the pressure above is lower**.",
      "就像机翼：**伞上方空气流速大、压强小**。",
    ),
  },
];

const flowAndPressure: KnowledgePointDef = {
  id: "flow-speed-and-pressure",
  title: t("Faster flow, lower pressure", "流速越大，压强越小"),
  explanation: t(
    `Liquids and gases are **fluids**. In a moving fluid, **where it flows faster, its pressure is smaller**. Blow between two sheets of paper and they move together; blow over a strip of paper and it rises.

So bodies are pushed **towards** fast-moving fluid: two ships side by side drift together, people near a passing train are pushed towards it, which is why platforms have safety lines.

> **Watch out.** The push comes from the slower fluid on the other side, where the pressure is larger.`,
    `液体和气体统称**流体**。在流体中，**流速越大的位置，压强越小**。向两张纸中间吹气，纸会靠拢；沿纸条上方吹气，纸条会飘起。

所以物体会被推**向**流速大的一侧：两船并排航行会相互靠拢，站在高速列车旁的人会被推向列车，所以站台要设安全线。

> **注意。** 推力来自另一侧流速小的流体，那里压强大。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      flowBank,
      t("Faster flow, lower pressure: bodies are pushed towards the faster side.", "流速大处压强小：物体被推向流速大的一侧。"),
    ),
};

const liftBank: readonly Situation[] = [
  {
    q: t("What gives an aircraft its lift?", "飞机的升力是怎样产生的？"),
    a: t("The pressure under the wing is larger than above it", "机翼下方压强大于上方压强"),
    wrong: [
      {
        text: t("The engines push it upwards", "发动机把它向上推"),
        why: t("The engines push it forwards; the wings make the lift.", "发动机推它向前，升力来自机翼。"),
      },
      {
        text: t("The air is lighter than the plane", "空气比飞机轻"),
        why: t("Planes are much denser than air; it is the wing that lifts them.", "飞机比空气密度大得多，是机翼产生升力。"),
      },
    ],
    reason: t(
      "Air passes faster over the curved top: **the pressure under the wing is larger than above it**.",
      "上表面空气流速大：**机翼下方压强大于上方压强**。",
    ),
  },
  {
    q: t("Why does an aircraft take off into the wind?", "飞机为什么要逆风起飞？"),
    a: t("The air passes over the wings faster, giving more lift", "空气相对机翼的流速更大，升力更大"),
    wrong: [
      {
        text: t("The wind pushes it up", "风把它向上吹"),
        why: t("The wind blows along the runway; it speeds the air over the wings.", "风沿跑道吹，增大了机翼上空气的流速。"),
      },
      {
        text: t("It burns less fuel that way", "这样更省油"),
        why: t("The reason is more lift at a lower ground speed.", "原因是在较小的地面速度下获得更大升力。"),
      },
    ],
    reason: t("**The air passes over the wings faster, giving more lift.**", "**空气相对机翼的流速更大，升力更大。**"),
  },
  {
    q: t("How does a racing car's rear wing differ from an aircraft wing?", "赛车尾部的导流板与飞机机翼有什么不同？"),
    a: t("It is curved underneath, so it presses the car down", "它下表面弯曲，把车压向地面"),
    wrong: [
      {
        text: t("It is the same, to lift the car", "形状相同，为了把车抬起"),
        why: t("A lifted car would lose grip.", "车被抬起会失去抓地力。"),
      },
      {
        text: t("It is flat on both sides", "两面都是平的"),
        why: t("It is curved underneath, the opposite of a wing.", "它的下表面弯曲，与机翼相反。"),
      },
    ],
    reason: t(
      "Faster air underneath lowers the pressure there: **it is curved underneath, so it presses the car down**.",
      "下方空气流速大、压强小：**它下表面弯曲，把车压向地面**。",
    ),
  },
  {
    q: t(
      "A spray bottle blows air across the top of a tube dipping into liquid. Why does the liquid rise up the tube?",
      "喷雾器把空气吹过插在液体中的细管上端。液体为什么沿管上升？",
    ),
    a: t("The fast air lowers the pressure at the top of the tube", "管口上方空气流速大、压强小"),
    wrong: [
      {
        text: t("The air blows into the tube", "空气吹进管里"),
        why: t("The air passes across the tube, lowering the pressure there.", "空气从管口上方掠过，使那里压强减小。"),
      },
      {
        text: t("The liquid boils", "液体沸腾了"),
        why: t("Nothing is heated; the air pressure on the liquid pushes it up.", "并没有加热，是液面上的大气压把它压上去。"),
      },
    ],
    reason: t(
      "**The fast air lowers the pressure at the top of the tube**, and the air pressure on the liquid pushes it up.",
      "**管口上方空气流速大、压强小**，液面上的大气压把液体压上去。",
    ),
  },
  {
    q: t("When two lorries pass close at speed on a road, what does each feel?", "两辆卡车高速近距离交会时，各自会受到什么作用？"),
    a: t("A push towards the other", "一个推向对方的力"),
    wrong: [
      {
        text: t("A push away from the other", "一个推离对方的力"),
        why: t("The fast air between them has lower pressure.", "中间空气流速大，压强小。"),
      },
      { text: t("Nothing", "没有作用"), why: t("The difference of pressure pushes them together.", "压强差把它们推向一起。") },
    ],
    reason: t("Lower pressure between them: **a push towards the other**.", "中间压强小：**一个推向对方的力**。"),
  },
  {
    q: t("Why does a chimney draw smoke better on a windy day?", "有风的日子烟囱为什么抽烟更好？"),
    a: t("Wind over the top lowers the pressure there", "风吹过烟囱顶部，那里压强减小"),
    wrong: [
      {
        text: t("The wind blows down the chimney", "风吹进烟囱"),
        why: t("The wind passes over it, lowering the pressure at the top.", "风从顶部掠过，使那里压强减小。"),
      },
      { text: t("The fire burns colder", "火烧得更冷"), why: t("The draw comes from the difference of pressure.", "抽力来自压强差。") },
    ],
    reason: t(
      "**Wind over the top lowers the pressure there**, so the smoke is pushed up and out.",
      "**风吹过烟囱顶部，那里压强减小**，烟被推上去排出。",
    ),
  },
  {
    q: t("In a tornado, why do house windows sometimes burst outwards?", "龙卷风经过时，房屋的窗户为什么有时向外爆裂？"),
    a: t("The fast air outside has much lower pressure than the still air inside", "屋外空气流速大、压强小，屋内静止空气压强大"),
    wrong: [
      {
        text: t("Flying stones hit them from inside", "飞石从里面打碎窗户"),
        why: t("They burst outwards because the air inside pushes harder.", "它们向外爆裂是因为屋内气压更大。"),
      },
      { text: t("The air outside pushes harder", "屋外空气压强更大"), why: t("Fast air has lower pressure.", "流速大的空气压强小。") },
    ],
    reason: t(
      "**The fast air outside has much lower pressure than the still air inside.**",
      "**屋外空气流速大、压强小，屋内静止空气压强大。**",
    ),
  },
  {
    q: t(
      "A table tennis ball is held in a jet of air blowing upwards at a slant. Why does it not fall out of the jet?",
      "乒乓球悬在斜向上吹的气流中，为什么不会掉出气流？",
    ),
    a: t(
      "The fast air of the jet has lower pressure, so the still air around pushes it back in",
      "气流中流速大、压强小，周围静止的空气把它压回气流中",
    ),
    wrong: [
      {
        text: t("The ball has no weight in the jet", "球在气流中没有重力"),
        why: t("Its weight is there; the jet and the pressures hold it.", "重力仍在，是气流和压强差托住它。"),
      },
      {
        text: t("The jet pushes it outwards", "气流把它向外推"),
        why: t("It is pushed in, towards the faster air.", "它被推向流速大的一侧，即气流中。"),
      },
    ],
    reason: t(
      "**The fast air of the jet has lower pressure, so the still air around pushes it back in.**",
      "**气流中流速大、压强小，周围静止的空气把它压回气流中。**",
    ),
  },
  {
    q: t("Why do the tops of tall buildings and bridges need strong roofs in typhoon areas?", "台风地区的高楼屋顶为什么要特别牢固？"),
    a: t("Fast wind over the roof lowers the pressure above, so the air inside pushes it up", "屋顶上方风速大、压强小，屋内空气向上推屋顶"),
    wrong: [
      { text: t("The wind pushes the roof down", "风把屋顶往下压"), why: t("The danger is the roof being lifted.", "危险是屋顶被掀起。") },
      {
        text: t("Rain makes the roof heavy", "雨水使屋顶变重"),
        why: t("The danger is lift from the difference of pressure.", "危险来自压强差产生的向上的力。"),
      },
    ],
    reason: t(
      "**Fast wind over the roof lowers the pressure above, so the air inside pushes it up.**",
      "**屋顶上方风速大、压强小，屋内空气向上推屋顶。**",
    ),
  },
  {
    q: t("Why does a bird glide without flapping on a steady wind?", "鸟为什么能在平稳的风中不扇翅膀地滑翔？"),
    a: t("Its curved wings get lift, like an aircraft's", "它弯曲的翅膀像机翼一样获得升力"),
    wrong: [
      { text: t("It is lighter than air", "它比空气轻"), why: t("A bird is far denser than air.", "鸟的密度比空气大得多。") },
      {
        text: t("The wind blows it straight up", "风直接把它向上吹"),
        why: t("The wind flows past its wings, and the shape gives lift.", "风流过翅膀，翅膀的形状产生升力。"),
      },
    ],
    reason: t(
      "Air passes faster over the curved top: **its curved wings get lift, like an aircraft's**.",
      "上方空气流速大：**它弯曲的翅膀像机翼一样获得升力**。",
    ),
  },
];

const liftAndSafety: KnowledgePointDef = {
  id: "lift-and-safety",
  title: t("Lift and safety", "升力与安全"),
  explanation: t(
    `An aircraft **wing** is curved on top and flatter below. Air passing over the top goes faster, so the pressure above is **smaller** than below: the difference pushes the wing up, the **lift**. Flying into the wind makes the air flow faster and the lift larger. A racing car's rear wing is curved **underneath**, pressing the car onto the road.

The same rule explains a sprayer, a chimney's draw, roofs lifted by gales, and the safety line on a railway platform.

> **Watch out.** The lift is a difference of pressure: higher below, lower above.`,
    `飞机**机翼**上表面弯曲、下表面较平。空气流过上表面的速度大，压强**小**于下方：压强差把机翼向上推，这就是**升力**。逆风起飞使空气流速更大，升力更大。赛车尾部的导流板**下**表面弯曲，把车压向地面。

同样的规律可以解释喷雾器、烟囱抽烟、大风掀屋顶和站台上的安全线。

> **注意。** 升力来自压强差：下方压强大，上方压强小。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      liftBank,
      t("Faster air on one side, lower pressure there: the push is towards that side.", "一侧空气流速大、压强小：物体被推向这一侧。"),
    ),
};

const whereBank: readonly Situation[] = [
  {
    q: t(
      "Water flows steadily through a pipe with a wide part and a narrow part. Where is its pressure lower?",
      "水在粗细不同的水平管中稳定流动。哪里的压强小？",
    ),
    a: t("In the narrow part", "细的部分"),
    wrong: [
      {
        text: t("In the wide part", "粗的部分"),
        why: t("The same water must pass the narrow part faster.", "同样多的水要更快地流过细的部分。"),
      },
      { text: t("It is the same everywhere", "各处相同"), why: t("The speeds differ, so the pressures do too.", "流速不同，压强也不同。") },
    ],
    reason: t("The water flows faster where the pipe is narrow: **in the narrow part**.", "管子细的地方水流速大：**细的部分**。"),
  },
  {
    q: t(
      "Thin upright tubes stand on a level pipe with a wide and a narrow part, and water flows through. In which tube does the water stand lowest?",
      "水平管有粗细两部分，上面竖直插着细玻璃管，水在管中流动。哪根竖管中的水面最低？",
    ),
    a: t("The tube on the narrow part", "细管部分上方的竖管"),
    wrong: [
      {
        text: t("The tube on the wide part", "粗管部分上方的竖管"),
        why: t("The water there is slower, so its pressure is larger.", "那里流速小，压强大。"),
      },
      {
        text: t("They stand equally high", "一样高"),
        why: t("Only still water stands level in connected tubes.", "只有静止的水在连通器中才相平。"),
      },
    ],
    reason: t("Lowest pressure, lowest column: **the tube on the narrow part**.", "压强最小处水柱最低：**细管部分上方的竖管**。"),
  },
  {
    q: t("Air flows past an aircraft wing. Where is the pressure lower?", "空气流过机翼。哪里的压强小？"),
    a: t("Above the wing", "机翼上方"),
    wrong: [
      { text: t("Below the wing", "机翼下方"), why: t("The air below is slower.", "下方空气流速小。") },
      { text: t("Above and below are equal", "上下相等"), why: t("Then there would be no lift.", "那样就没有升力了。") },
    ],
    reason: t("The air over the curved top is faster: **above the wing**.", "弯曲的上表面空气流速大：**机翼上方**。"),
  },
  {
    q: t("Two ships sail close side by side. Where is the water pressure lower?", "两船并排航行。哪里的水压小？"),
    a: t("Between the ships", "两船之间"),
    wrong: [
      {
        text: t("On the outer sides", "两船外侧"),
        why: t("The water between them is squeezed and flows faster.", "两船之间的水被挤压，流得更快。"),
      },
      { text: t("It is the same everywhere", "各处相同"), why: t("The speeds differ.", "流速不同。") },
    ],
    reason: t("The narrow channel between them speeds the water: **between the ships**.", "两船间的狭窄水道使水流加快：**两船之间**。"),
  },
  {
    q: t("A fast train passes a platform. Where is the air pressure lower?", "高速列车经过站台。哪里的气压小？"),
    a: t("Close to the train", "靠近列车处"),
    wrong: [
      { text: t("Far from the train", "远离列车处"), why: t("The air far away is nearly still.", "远处空气几乎静止。") },
      {
        text: t("It is the same everywhere", "各处相同"),
        why: t("The train drags the nearby air along fast.", "列车带动附近空气快速流动。"),
      },
    ],
    reason: t("The air near the train moves fast: **close to the train**.", "列车附近空气流速大：**靠近列车处**。"),
  },
  {
    q: t("A gale blows over a house with its windows shut. Where is the air pressure lower?", "大风吹过门窗紧闭的房屋。哪里的气压小？"),
    a: t("Above the roof", "屋顶上方"),
    wrong: [
      { text: t("Inside the house", "屋内"), why: t("The air inside is still.", "屋内空气静止。") },
      {
        text: t("Inside and above are equal", "屋内和屋顶上方相等"),
        why: t("The wind makes the air above faster.", "风使上方空气流速大。"),
      },
    ],
    reason: t("The wind is fast over the roof: **above the roof**.", "屋顶上方风速大：**屋顶上方**。"),
  },
  {
    q: t("You blow between two hanging sheets of paper. Where is the pressure lower?", "向两张竖直悬挂的纸中间吹气。哪里的压强小？"),
    a: t("Between the sheets", "两纸之间"),
    wrong: [
      { text: t("On the outer sides of the sheets", "两纸外侧"), why: t("The air outside is still.", "外侧空气静止。") },
      {
        text: t("It is the same everywhere", "各处相同"),
        why: t("Your breath moves only the air between them.", "吹气只使中间的空气流动。"),
      },
    ],
    reason: t("The blown air is fast: **between the sheets**.", "吹出的气流速大：**两纸之间**。"),
  },
  {
    q: t(
      "A river flows through a narrow gorge after a wide valley. Where does it flow faster?",
      "河水流过宽阔的河谷后进入狭窄的峡谷。哪里流得快？",
    ),
    a: t("In the narrow gorge", "狭窄的峡谷"),
    wrong: [
      {
        text: t("In the wide valley", "宽阔的河谷"),
        why: t("The same water must pass the narrow part faster.", "同样多的水要更快地流过窄处。"),
      },
      { text: t("Equally fast in both", "一样快"), why: t("The width differs, so the speed does too.", "宽窄不同，流速也不同。") },
    ],
    reason: t("Narrow means fast: **in the narrow gorge**, where the pressure is lower too.", "窄处流速大：**狭窄的峡谷**，那里压强也小。"),
  },
  {
    q: t("A shower runs inside a curtain. Where is the air pressure lower?", "淋浴时浴帘内外，哪里的气压小？"),
    a: t("Inside the curtain, by the water", "浴帘内，靠近水流处"),
    wrong: [
      { text: t("Outside the curtain", "浴帘外"), why: t("The air outside is still.", "浴帘外空气静止。") },
      {
        text: t("Inside and outside are equal", "内外相等"),
        why: t("The falling water drags the air inside along.", "下落的水带动里面的空气流动。"),
      },
    ],
    reason: t("The water sets the air moving: **inside the curtain, by the water**.", "水流带动空气流动：**浴帘内，靠近水流处**。"),
  },
  {
    q: t("Wind blows across the top of a chimney. Where is the pressure lower?", "风吹过烟囱顶部。哪里的压强小？"),
    a: t("At the top of the chimney", "烟囱顶部"),
    wrong: [
      { text: t("In the fireplace below", "下面的炉膛"), why: t("The air in the room is nearly still.", "室内空气几乎静止。") },
      { text: t("It is the same at both", "两处相同"), why: t("The wind speeds the air at the top.", "风使顶部空气流速大。") },
    ],
    reason: t(
      "The wind is fast at the top: **at the top of the chimney**, so smoke is drawn up.",
      "顶部风速大：**烟囱顶部**，所以烟被抽上去。",
    ),
  },
];

const whereLower: KnowledgePointDef = {
  id: "where-the-pressure-is-lower",
  title: t("Finding where the pressure is lower", "判断哪里压强小"),
  explanation: t(
    `To compare pressures in a fluid, compare **flow speeds**: where it flows faster, the pressure is lower. A fluid speeds up where its path **narrows**: in the narrow part of a pipe, in a gorge, between two ships; and where something drags it along: near a train, inside a shower curtain.

Upright tubes on a level pipe show it: over the narrow part, the water stands lowest.

> **Watch out.** Narrow does not mean high pressure: the narrow part of a pipe has the fastest flow and the **lowest** pressure.`,
    `比较流体中的压强，就比较**流速**：流速大的地方压强小。流体在通道**变窄**处会加速：管子细的部分、峡谷、两船之间；被物体带动时也会加速：列车旁、浴帘内。

在水平管上竖直插几根细管可以看出：细的部分上方，竖管中的水面最低。

> **注意。** 窄处压强并不大：管子细的部分流速最大，压强**最小**。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      whereBank,
      t(
        "Find the faster flow, where the path narrows or something drags the fluid: there the pressure is lower.",
        "找出流速大的地方（通道变窄或被物体带动）：那里压强小。",
      ),
    ),
};

/** pressureAndFlow teaches that faster flow means lower pressure, lift and its uses. */
export const pressureAndFlow: TopicDef = {
  id: "pressure-and-flow-speed",
  title: t("Pressure and Flow Speed", "流体压强与流速的关系"),
  summary: t(
    "Use faster flow, lower pressure to explain sheets of paper, ships, trains and platforms, and the lift of a wing.",
    "用流速大、压强小解释纸片靠拢、两船相撞、站台安全线和机翼的升力。",
  ),
  strand: "mechanics",
  prerequisites: ["atmospheric-pressure-middle"],
  encompasses: [],
  intro: t(
    `Blow hard between two hanging sheets of paper: you might expect them to fly apart, but they move together. Moving air presses **less** than still air.

This surprising rule keeps aircraft in the sky, and it also explains why ships must not sail side by side and why you must stand back when a fast train rushes through a station.

In this lesson we use the link between flow speed and pressure to explain lift and to keep safe.`,
    `向两张竖直悬挂的纸中间用力吹气：你也许以为它们会分开，它们却靠拢了。流动的空气压强**比**静止的空气小。

这条出人意料的规律使飞机能在空中飞行，也解释了为什么两船不能并排航行，为什么高速列车进站时要站在安全线以外。

这节课运用流速与压强的关系解释升力，并注意安全。`,
  ),
  knowledgePoints: [flowAndPressure, whereLower, liftAndSafety],
};

// Buoyancy by weighing

const weighings = [
  { en: "a stone", zh: "石块", G: "5", F: "3" },
  { en: "a metal block", zh: "金属块", G: "4.8", F: "4.2" },
  { en: "an iron ball", zh: "铁球", G: "7.9", F: "6.9" },
  { en: "a stone", zh: "石块", G: "2.6", F: "1.6" },
  { en: "an aluminium block", zh: "铝块", G: "2.7", F: "1.7" },
  { en: "a copper block", zh: "铜块", G: "8.9", F: "7.9" },
  { en: "a stone", zh: "石块", G: "3.6", F: "2.2" },
  { en: "a glass marble bag", zh: "一袋玻璃球", G: "6", F: "3.6" },
  { en: "a potato", zh: "土豆", G: "2.2", F: "0.2" },
  { en: "a lead weight", zh: "铅块", G: "4.4", F: "4" },
] as const;

const byWeighing: KnowledgePointDef = {
  id: "buoyant-force-by-weighing",
  title: t("Buoyancy by weighing", "称重法求浮力"),
  explanation: t(
    `A liquid pushes up on a body in it: the **buoyant force**, $F_{\\text{浮}}$. Weigh the body in air with a spring balance, $G$, then hanging in the liquid, $F'$. The balance reads less because the liquid helps to hold the body up:
$$F_{\\text{buoyant}} = G - F'.$$
A stone of $5\\ \\mathrm{N}$ that reads $3\\ \\mathrm{N}$ in water has a buoyant force of $2\\ \\mathrm{N}$ on it, pointing **vertically upwards**.

> **Watch out.** The reading in water is not the buoyant force: it is what is left of the weight.`,
    `液体对浸在其中的物体有向上托的力，叫做**浮力** $F_{\\text{浮}}$。用弹簧测力计先在空气中称出物体的重力 $G$，再把物体浸在液体中读出示数 $F'$。示数变小，是因为液体帮着托住了物体：
$$F_{\\text{浮}} = G - F'。$$
重 $5\\ \\mathrm{N}$ 的石块在水中示数为 $3\\ \\mathrm{N}$，受到的浮力为 $2\\ \\mathrm{N}$，方向**竖直向上**。

> **注意。** 在水中的示数不是浮力，而是重力减去浮力后剩下的部分。`,
  ),
  generate(rng) {
    const w = rng.cycle(weighings);
    const Fb = n(w.G).sub(n(w.F));
    return {
      ...quantityProblem({
        prompt: t(
          `A spring balance reads ${w.G} N with ${w.en} hanging from it in air. With ${w.en.replace(/^an? /, "the ")} hanging fully under water, as in the figure, it reads ${w.F} N. What is the buoyant force on it?`,
          `${w.zh}挂在弹簧测力计下，在空气中示数为 ${w.G} N；如图把它完全浸没在水中，示数为 ${w.F} N。${w.zh}受到的浮力是多少？`,
        ),
        answer: Fb,
        unit: "N",
        mistakes: [
          {
            value: n(w.F),
            why: t(
              "That is the reading in water; the buoyant force is how much the reading fell.",
              "这是在水中的示数；浮力是示数减小的量。",
            ),
          },
          { value: n(w.G).add(n(w.F)), why: t("Subtract the reading in water from the weight.", "要用重力减去在水中的示数。") },
        ],
        solution: withCheck(
          t(
            `$F_{\\text{buoyant}} = G - F' = ${w.G} - ${w.F} = ${qty(Fb, "N")}$, vertically upwards.`,
            `$F_{\\text{浮}} = G - F' = ${w.G} - ${w.F} = ${qty(Fb, "N")}$，方向竖直向上。`,
          ),
          t(
            `$F' + F_{\\text{buoyant}} = ${w.F} + ${show(Fb)} = ${w.G}\\ \\mathrm{N}$, the weight. ✓`,
            `$F' + F_{\\text{浮}} = ${w.F} + ${show(Fb)} = ${w.G}\\ \\mathrm{N}$，等于重力。✓`,
          ),
        ),
      }),
      figure: fig(
        weighedInLiquid(`${w.F} N`, ""),
        `A body hanging from a spring balance fully under water; the balance reads ${w.F} N.`,
        `挂在弹簧测力计下的物体完全浸没在水中，测力计示数为 ${w.F} N。`,
      ),
    };
  },
};

const pressureForces = [
  { up: "15", down: "7" },
  { up: "12", down: "4" },
  { up: "20", down: "12" },
  { up: "9", down: "3" },
  { up: "25", down: "10" },
  { up: "6.5", down: "2.5" },
  { up: "18", down: "8" },
  { up: "30", down: "18" },
  { up: "10", down: "6" },
  { up: "16", down: "5" },
  { up: "22", down: "14" },
  { up: "8", down: "3.5" },
] as const;

const fromPressures: KnowledgePointDef = {
  id: "buoyant-force-from-pressures",
  title: t("Buoyancy from pressure forces", "压力差法求浮力"),
  explanation: t(
    `Buoyancy comes from liquid pressure. On a block under water, the forces on its sides cancel, but its **bottom** is deeper than its top, so the liquid pushes up on the bottom harder than it pushes down on the top:
$$F_{\\text{buoyant}} = F_{\\text{up}} - F_{\\text{down}}.$$
A block pushed up with $15\\ \\mathrm{N}$ and down with $7\\ \\mathrm{N}$ feels a buoyant force of $8\\ \\mathrm{N}$.

> **Watch out.** A body whose bottom sits tightly on the bed, like a bridge pier, has no liquid under it and feels no buoyant force.`,
    `浮力是由液体压强产生的。浸没在水中的物块，侧面受到的压力相互抵消，但它的**下表面**比上表面深，液体对下表面向上的压力大于对上表面向下的压力：
$$F_{\\text{浮}} = F_{\\text{向上}} - F_{\\text{向下}}。$$
下表面受到向上 $15\\ \\mathrm{N}$、上表面受到向下 $7\\ \\mathrm{N}$ 的压力，浮力为 $8\\ \\mathrm{N}$。

> **注意。** 底部与河床紧密接触的物体，如桥墩，下面没有液体，不受浮力。`,
  ),
  generate(rng) {
    const f = rng.cycle(pressureForces);
    const Fb = n(f.up).sub(n(f.down));
    return quantityProblem({
      prompt: t(
        `A block is held under water. The water pushes up on its bottom face with ${f.up} N and down on its top face with ${f.down} N. What is the buoyant force on it?`,
        `物块浸没在水中，水对它下表面向上的压力为 ${f.up} N，对上表面向下的压力为 ${f.down} N。它受到的浮力是多少？`,
      ),
      answer: Fb,
      unit: "N",
      mistakes: [
        {
          value: n(f.up).add(n(f.down)),
          why: t("The forces on the two faces point opposite ways: subtract them.", "两个面受到的压力方向相反：要相减。"),
        },
        { value: n(f.up), why: t("The push down on the top face reduces the buoyant force.", "上表面向下的压力会抵消一部分。") },
      ],
      solution: withCheck(
        t(
          `$F_{\\text{buoyant}} = F_{\\text{up}} - F_{\\text{down}} = ${f.up} - ${f.down} = ${qty(Fb, "N")}$.`,
          `$F_{\\text{浮}} = F_{\\text{向上}} - F_{\\text{向下}} = ${f.up} - ${f.down} = ${qty(Fb, "N")}$。`,
        ),
        t("The bottom is deeper, so the push up is larger and the buoyant force points up. ✓", "下表面更深，向上的压力更大，浮力向上。✓"),
      ),
    });
  },
};

const dependsBank: readonly Situation[] = [
  {
    q: t(
      "A stone hanging from a spring balance is lowered deeper into water, already fully under. How does the buoyant force change?",
      "已经浸没在水中的石块继续往下放。它受到的浮力怎样变化？",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      {
        text: t("It grows with depth", "随深度增大"),
        why: t("Once fully under, the volume displaced no longer changes.", "完全浸没后，排开液体的体积不再变化。"),
      },
      { text: t("It falls with depth", "随深度减小"), why: t("Depth does not change the volume displaced.", "深度不改变排开液体的体积。") },
    ],
    reason: t("Fully under, the displaced volume is fixed: **it stays the same**.", "浸没后排开液体的体积不变：**不变**。"),
  },
  {
    q: t(
      "A block is lowered slowly into water, from just touching to half under. How does the buoyant force change?",
      "把物块从刚接触水面缓慢放到一半浸入水中。浮力怎样变化？",
    ),
    a: t("It grows", "变大"),
    wrong: [
      { text: t("It stays the same", "不变"), why: t("More of it under water displaces more water.", "浸入越多，排开的水越多。") },
      { text: t("It falls", "变小"), why: t("The displaced volume grows.", "排开液体的体积在增大。") },
    ],
    reason: t("More volume under water: it **grows**.", "排开液体的体积增大：**变大**。"),
  },
  {
    q: t(
      "The same block is fully under water, then fully under salt water. Where is the buoyant force larger?",
      "同一物块分别浸没在清水和盐水中。在哪里受到的浮力大？",
    ),
    a: t("In the salt water", "盐水中"),
    wrong: [
      { text: t("In the water", "清水中"), why: t("Salt water is denser.", "盐水密度更大。") },
      { text: t("They are equal", "相等"), why: t("Same volume displaced, but different densities.", "排开的体积相同，但液体密度不同。") },
    ],
    reason: t("Denser liquid, larger buoyant force: **in the salt water**.", "液体密度越大，浮力越大：**盐水中**。"),
  },
  {
    q: t(
      "An iron block and an aluminium block of equal volume are both fully under water. How do their buoyant forces compare?",
      "体积相同的铁块和铝块都浸没在水中。它们受到的浮力有什么关系？",
    ),
    a: t("They are equal", "相等"),
    wrong: [
      {
        text: t("The iron block's is larger", "铁块的大"),
        why: t("The material of the body does not enter; the displaced volume does.", "浮力与物体的材料无关，与排开液体的体积有关。"),
      },
      { text: t("The aluminium block's is larger", "铝块的大"), why: t("Equal volumes displace equal water.", "体积相同，排开的水相同。") },
    ],
    reason: t("Same liquid, same displaced volume: **they are equal**.", "同种液体、排开体积相同：**相等**。"),
  },
  {
    q: t("What does the buoyant force on a body depend on?", "浮力的大小与什么有关？"),
    a: t("The density of the liquid and the volume of liquid displaced", "液体的密度和物体排开液体的体积"),
    wrong: [
      {
        text: t("The depth and the density of the body", "浸没的深度和物体的密度"),
        why: t("Neither the depth once under nor the body's density matters.", "浸没后的深度和物体的密度都无关。"),
      },
      {
        text: t("The weight of the body", "物体的重力"),
        why: t("Equal-volume iron and aluminium, under water, feel equal buoyancy.", "等体积的铁块和铝块浸没时浮力相等。"),
      },
    ],
    reason: t("**The density of the liquid and the volume of liquid displaced.**", "**液体的密度和物体排开液体的体积。**"),
  },
  {
    q: t("Which way does the buoyant force point?", "浮力的方向是怎样的？"),
    a: t("Vertically upwards", "竖直向上"),
    wrong: [
      {
        text: t("At right angles to the body's surface", "垂直于物体表面"),
        why: t("It is the net push of the liquid, always straight up.", "它是液体压力的合力，总是竖直向上。"),
      },
      {
        text: t("Opposite to the body's motion", "与物体运动方向相反"),
        why: t("That would be resistance, not buoyancy.", "那是阻力，不是浮力。"),
      },
    ],
    reason: t("**Vertically upwards**, opposite to gravity.", "**竖直向上**，与重力方向相反。"),
  },
  {
    q: t("Does a body that sinks to the bottom feel a buoyant force while it sinks?", "下沉的物体在下沉过程中是否受浮力？"),
    a: t("Yes; it sinks because its weight is larger", "受，它下沉是因为重力大于浮力"),
    wrong: [
      {
        text: t("No; sinking bodies feel none", "不受，下沉的物体不受浮力"),
        why: t("A stone reads less on a balance under water, even though it sinks.", "石块会下沉，但在水中称时示数也变小。"),
      },
      { text: t("Only at the surface", "只在水面处受"), why: t("It feels buoyancy all the way down.", "下沉过程中一直受浮力。") },
    ],
    reason: t("**Yes; it sinks because its weight is larger** than the buoyant force.", "**受，它下沉是因为重力大于浮力。**"),
  },
  {
    q: t(
      "A bridge pier stands in a river, its base sunk into the riverbed. What buoyant force does the water exert on it?",
      "桥墩立在河中，底部深埋在河床里。水对它的浮力是多少？",
    ),
    a: t("None", "零"),
    wrong: [
      { text: t("Its weight", "等于它的重力"), why: t("It is held up by the riverbed, not the water.", "托住它的是河床，不是水。") },
      {
        text: t("The weight of the water beside it", "等于它旁边的水重"),
        why: t("No water is under it to push up.", "它下面没有水向上推。"),
      },
    ],
    reason: t("No water pushes on its base: **none**.", "没有水对它的底部向上压：**零**。"),
  },
  {
    q: t(
      "A stone is weighed fully under water, then fully under alcohol. Where does the balance read more?",
      "石块分别浸没在水中和酒精中称量。在哪里测力计示数大？",
    ),
    a: t("In the alcohol", "酒精中"),
    wrong: [
      {
        text: t("In the water", "水中"),
        why: t("Water is denser, so it gives more buoyancy and a smaller reading.", "水的密度大，浮力大，示数小。"),
      },
      { text: t("They are equal", "相等"), why: t("The densities differ.", "液体密度不同。") },
    ],
    reason: t(
      "Alcohol is less dense, so it gives less buoyancy: the reading is larger **in the alcohol**.",
      "酒精密度小，浮力小：**酒精中**示数大。",
    ),
  },
  {
    q: t(
      "A swimmer walks from shallow water into deeper water, more of her under water. How does the push of the pool floor on her feet change?",
      "游泳的人从浅水区走向深水区，身体浸入水中越来越多。池底对脚的支持力怎样变化？",
    ),
    a: t("It falls", "变小"),
    wrong: [
      {
        text: t("It grows", "变大"),
        why: t("More of her under water means more buoyancy holding her up.", "浸入越多，浮力越大，托住她的力越大。"),
      },
      { text: t("It stays the same", "不变"), why: t("The buoyant force grows, so the floor carries less.", "浮力增大，池底承担的就少。") },
    ],
    reason: t("The buoyancy grows and takes more of her weight: it **falls**.", "浮力增大，分担了更多重力：支持力**变小**。"),
  },
];

const dependsOn: KnowledgePointDef = {
  id: "what-buoyancy-depends-on",
  title: t("What buoyancy depends on", "浮力的大小跟哪些因素有关"),
  explanation: t(
    `Experiments with a spring balance show that the buoyant force on a body depends on just two things:

- the **volume of liquid displaced**: the more of the body under the liquid, the larger;
- the **density of the liquid**: in salt water it is larger than in fresh.

It does **not** depend on how deep the body is once fully under, or on the body's own material, weight or density. It always points **vertically upwards**, and sinking bodies feel it too.

> **Watch out.** Lowering a body further *after* it is fully under changes nothing: the displaced volume is already fixed.`,
    `用弹簧测力计做实验发现，浮力的大小只与两个因素有关：

- **排开液体的体积**：物体浸入液体的体积越大，浮力越大；
- **液体的密度**：在盐水中比在清水中大。

它与物体浸没后的深度**无关**，与物体本身的材料、重力、密度也无关。浮力的方向总是**竖直向上**，下沉的物体也受浮力。

> **注意。** 物体浸没**以后**再往下放，浮力不变：排开液体的体积已经不变了。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      dependsBank,
      t("Buoyancy grows with the displaced volume and the liquid's density, nothing else.", "浮力只随排开液体的体积和液体密度增大。"),
    ),
};

/** buoyancyByWeighing teaches buoyancy by weighing, from pressure forces, and what it depends on. */
export const buoyancyByWeighing: TopicDef = {
  id: "buoyancy-by-weighing",
  title: t("Buoyancy", "浮力"),
  summary: t(
    "Find a buoyant force by weighing in a liquid and from the pressure forces on a body, and say what the buoyant force depends on.",
    "用称重法和压力差法求浮力，说出浮力的大小跟哪些因素有关。",
  ),
  strand: "mechanics",
  prerequisites: ["liquid-pressure-middle", "balanced-forces-middle"],
  encompasses: [{ topic: "liquid-pressure-middle", weight: 0.2 }],
  intro: t(
    `A heavy stone is easier to lift under water than in air; a beach ball pushed under water leaps back up. The water pushes up on whatever is in it: the **buoyant force**.

A spring balance measures it at once: a stone reads less in water than in air, and the difference is the buoyant force. It comes from the liquid's pressure, larger on the body's deeper bottom than on its top.

In this lesson we measure buoyant forces by weighing, find them from pressure forces, and find what they depend on.`,
    `重石头在水中比在空气中容易搬起；把皮球按到水下，它会跳出水面。水对浸在其中的物体有向上托的力：**浮力**。

弹簧测力计能直接测出它：石块在水中的示数比在空气中小，差值就是浮力。浮力来自液体的压强：物体下表面更深，受到的压力比上表面大。

这节课用称重法测浮力，用压力差求浮力，并研究浮力的大小跟哪些因素有关。`,
  ),
  knowledgePoints: [byWeighing, fromPressures, dependsOn],
};

// Archimedes' principle

const displaced = [
  { en: "A stone", zh: "石块", v: 200, part: 1, liquid: "water" },
  { en: "A metal ball", zh: "金属球", v: 50, part: 1, liquid: "water" },
  { en: "An iron block", zh: "铁块", v: 100, part: 1, liquid: "alcohol" },
  { en: "A wooden block", zh: "木块", v: 400, part: 0.5, liquid: "water" },
  { en: "A plastic ball", zh: "塑料球", v: 300, part: 0.6, liquid: "water" },
  { en: "A copper block", zh: "铜块", v: 150, part: 1, liquid: "salt" },
  { en: "A stone", zh: "石块", v: 500, part: 1, liquid: "alcohol" },
  { en: "A wax block", zh: "蜡块", v: 250, part: 0.8, liquid: "water" },
  { en: "An aluminium block", zh: "铝块", v: 120, part: 1, liquid: "salt" },
  { en: "A wooden ball", zh: "木球", v: 600, part: 0.4, liquid: "water" },
  { en: "An iron ball", zh: "铁球", v: 80, part: 1, liquid: "water" },
  { en: "A plastic block", zh: "塑料块", v: 200, part: 0.7, liquid: "alcohol" },
] as const;
const liquidDensity = {
  water: { en: "water", zh: "水", rho: "1000" },
  alcohol: { en: "alcohol", zh: "酒精", rho: "800" },
  salt: { en: "salt water", zh: "盐水", rho: "1200" },
} as const;

const fromDisplacedVolume: KnowledgePointDef = {
  id: "buoyant-force-from-displaced-volume",
  title: t("Archimedes' principle", "阿基米德原理"),
  explanation: t(
    `**Archimedes' principle**: a body in a liquid feels a buoyant force equal to the **weight of the liquid it displaces**:
$$F_{\\text{buoyant}} = G_{\\text{displaced}} = \\rho_{\\text{liquid}} g V_{\\text{displaced}}.$$
$V_{\\text{displaced}}$ is the volume of the body **under** the liquid, in $\\mathrm{m^3}$: all of it when fully under, part of it when floating. $1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$. A $200\\ \\mathrm{cm^3}$ stone under water: $F = 1000 \\times 10 \\times 2 \\times 10^{-4} = 2\\ \\mathrm{N}$.

> **Watch out.** Use the density of the **liquid**, not of the body, and only the part under the surface.`,
    `**阿基米德原理**：浸在液体中的物体受到向上的浮力，浮力的大小等于它**排开的液体所受的重力**：
$$F_{\\text{浮}} = G_{\\text{排}} = \\rho_{\\text{液}} g V_{\\text{排}}。$$
$V_{\\text{排}}$ 是物体浸在液体**中**的体积，以 $\\mathrm{m^3}$ 为单位：浸没时等于物体的体积，漂浮时只是一部分。$1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$。$200\\ \\mathrm{cm^3}$ 的石块浸没在水中：$F = 1000 \\times 10 \\times 2 \\times 10^{-4} = 2\\ \\mathrm{N}$。

> **注意。** 用的是**液体**的密度，而不是物体的密度；体积只算浸在液面以下的部分。`,
  ),
  generate(rng) {
    const d = rng.cycle(displaced);
    const l = liquidDensity[d.liquid];
    const V = n(d.v).mul(n(d.part)).div(n(1000000));
    const F = n(l.rho).mul(n(10)).mul(V);
    const how =
      d.part === 1
        ? { en: "is held fully under", zh: "浸没在" }
        : { en: `floats with ${Math.round(d.part * 100)}% of its volume under`, zh: `漂浮在${""}` };
    const zhTail = d.part === 1 ? `${l.zh}中` : `${l.zh}面上，有 ${Math.round(d.part * 100)}% 的体积浸在${l.zh}中`;
    return quantityProblem({
      prompt: t(
        `${d.en} of volume ${d.v} cm³ ${how.en} ${l.en} (ρ = ${l.rho} kg/m³). What is the buoyant force on it? Take g = 10 N/kg.`,
        `体积为 ${d.v} cm³ 的${d.zh}${how.zh}${zhTail}（ρ = ${l.rho} kg/m³）。它受到的浮力是多少？g 取 10 N/kg。`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        ...(d.part < 1
          ? [
              {
                value: n(l.rho).mul(n(10)).mul(n(d.v)).div(n(1000000)),
                why: t("Only the part under the surface displaces liquid.", "只有浸在液面以下的部分排开液体。"),
              },
            ]
          : []),
        ...(d.liquid !== "water"
          ? [{ value: n(10000).mul(V), why: t(`Use the density of the ${l.en}, not of water.`, `要用${l.zh}的密度，而不是水的密度。`) }]
          : []),
        {
          value: n(l.rho)
            .mul(n(10))
            .mul(n(d.v).mul(n(d.part))),
          why: t("Turn cm³ into m³: 1 cm³ = 10⁻⁶ m³.", "要把 cm³ 化成 m³：1 cm³ = 10⁻⁶ m³。"),
        },
      ],
      solution: withCheck(
        t(
          `$V_{\\text{displaced}} = ${d.part === 1 ? "" : `${d.part} \\times `}${d.v}\\ \\mathrm{cm^3} = ${show(V)}\\ \\mathrm{m^3}$; $F = \\rho g V = ${l.rho} \\times 10 \\times ${show(V)} = ${qty(F, "N")}$.`,
          `$V_{\\text{排}} = ${d.part === 1 ? "" : `${d.part} \\times `}${d.v}\\ \\mathrm{cm^3} = ${show(V)}\\ \\mathrm{m^3}$；$F_{\\text{浮}} = \\rho_{\\text{液}} g V_{\\text{排}} = ${l.rho} \\times 10 \\times ${show(V)} = ${qty(F, "N")}$。`,
        ),
        t(
          `It is the weight of $${show(n(d.v).mul(n(d.part)))}\\ \\mathrm{cm^3}$ of ${l.en}. ✓`,
          `它等于 $${show(n(d.v).mul(n(d.part)))}\\ \\mathrm{cm^3}$ ${l.zh}的重力。✓`,
        ),
      ),
    });
  },
};

const overflows = [
  { en: "a stone", zh: "石块", g: "120" },
  { en: "an apple", zh: "苹果", g: "180" },
  { en: "a metal ball", zh: "金属球", g: "40" },
  { en: "a toy boat", zh: "玩具船", g: "250" },
  { en: "a potato", zh: "土豆", g: "150" },
  { en: "a wooden block", zh: "木块", g: "90" },
  { en: "an egg", zh: "鸡蛋", g: "55" },
  { en: "a plastic duck", zh: "塑料鸭", g: "30" },
  { en: "a pear", zh: "梨", g: "160" },
  { en: "a glass bottle", zh: "玻璃瓶", g: "75" },
  { en: "a lemon", zh: "柠檬", g: "110" },
  { en: "an iron block", zh: "铁块", g: "20" },
] as const;

const overflowCup: KnowledgePointDef = {
  id: "displaced-water-and-buoyancy",
  title: t("Buoyancy from the water that overflows", "由溢出的水求浮力"),
  explanation: t(
    `An **overflow cup**, filled to its spout, catches exactly the liquid a body displaces. By Archimedes' principle, the buoyant force equals the **weight** of that liquid:
$$F_{\\text{buoyant}} = m_{\\text{displaced}} g.$$
If $120\\ \\mathrm{g}$ of water overflows, $F = 0.12 \\times 10 = 1.2\\ \\mathrm{N}$.

> **Watch out.** The cup must be full to its spout before the body goes in, and the mass must be turned into kilograms.`,
    `**溢水杯**装满水到溢水口，放入物体后溢出的水，正好是物体排开的水。根据阿基米德原理，浮力等于这些液体的**重力**：
$$F_{\\text{浮}} = m_{\\text{排}} g。$$
溢出 $120\\ \\mathrm{g}$ 水，$F_{\\text{浮}} = 0.12 \\times 10 = 1.2\\ \\mathrm{N}$。

> **注意。** 放入物体前溢水杯必须装满到溢水口；质量要化成千克。`,
  ),
  generate(rng) {
    const o = rng.cycle(overflows);
    const kg = n(o.g).div(n(1000));
    const F = kg.mul(n(10));
    return quantityProblem({
      prompt: t(
        `An overflow cup is full of water to its spout. When ${o.en} is put in, ${o.g} g of water flows out. What is the buoyant force on it? Take g = 10 N/kg.`,
        `溢水杯中装满水到溢水口，放入${o.zh}后，溢出 ${o.g} g 水。${o.zh}受到的浮力是多少？g 取 10 N/kg。`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        { value: n(o.g).mul(n(10)), why: t("Turn grams into kilograms before multiplying by g.", "先把克化成千克，再乘 g。") },
        { value: kg, why: t("That is a mass in kilograms; the buoyant force is its weight, mg.", "这是质量（千克）；浮力是它的重力 mg。") },
      ],
      solution: withCheck(
        t(
          `$m_{\\text{displaced}} = ${o.g}\\ \\mathrm{g} = ${show(kg)}\\ \\mathrm{kg}$, so $F = mg = ${show(kg)} \\times 10 = ${qty(F, "N")}$.`,
          `$m_{\\text{排}} = ${o.g}\\ \\mathrm{g} = ${show(kg)}\\ \\mathrm{kg}$，所以 $F_{\\text{浮}} = m_{\\text{排}} g = ${show(kg)} \\times 10 = ${qty(F, "N")}$。`,
        ),
        t(
          `The water that flowed out weighs $${show(F)}\\ \\mathrm{N}$, the buoyant force. ✓`,
          `溢出的水重 $${show(F)}\\ \\mathrm{N}$，等于浮力。✓`,
        ),
      ),
    });
  },
};

const twoLiquids = [
  { G: "5", Fw: "3", Fx: "3.4" },
  { G: "4", Fw: "2", Fx: "1.6" },
  { G: "6", Fw: "4", Fx: "4.4" },
  { G: "3", Fw: "1", Fx: "0.6" },
  { G: "8", Fw: "3", Fx: "4" },
  { G: "2.5", Fw: "1.5", Fx: "1.3" },
  { G: "7", Fw: "5", Fx: "5.2" },
  { G: "4.5", Fw: "2.5", Fx: "2.1" },
  { G: "6", Fw: "2", Fx: "2.8" },
  { G: "5", Fw: "1", Fx: "0.2" },
  { G: "9", Fw: "4", Fx: "5" },
  { G: "3.5", Fw: "1.5", Fx: "1.3" },
] as const;

const inTwoLiquids: KnowledgePointDef = {
  id: "buoyancy-in-two-liquids",
  title: t("The density of a liquid by weighing", "称重法测液体密度"),
  explanation: t(
    `Hang the same body fully under water, then fully under another liquid. It displaces the same volume each time, so by $F = \\rho g V$ the buoyant forces are in the ratio of the densities:
$$\\frac{\\rho_{\\text{liquid}}}{\\rho_{\\text{water}}} = \\frac{G - F_{\\text{liquid}}'}{G - F_{\\text{water}}'}.$$
A $5\\ \\mathrm{N}$ stone reading $3\\ \\mathrm{N}$ in water and $3.4\\ \\mathrm{N}$ in oil: $\\rho = \\frac{1.6}{2} \\times 1000 = 800\\ \\mathrm{kg/m^3}$.

> **Watch out.** Compare the buoyant forces, $G - F'$, not the readings themselves.`,
    `把同一物体分别浸没在水和另一种液体中。两次排开液体的体积相同，由 $F_{\\text{浮}} = \\rho g V$，浮力之比等于液体密度之比：
$$\\frac{\\rho_{\\text{液}}}{\\rho_{\\text{水}}} = \\frac{G - F_{\\text{液}}'}{G - F_{\\text{水}}'}。$$
重 $5\\ \\mathrm{N}$ 的石块在水中示数 $3\\ \\mathrm{N}$，在油中示数 $3.4\\ \\mathrm{N}$：$\\rho = \\frac{1.6}{2} \\times 1000 = 800\\ \\mathrm{kg/m^3}$。

> **注意。** 比较的是浮力 $G - F'$，而不是示数本身。`,
  ),
  generate(rng) {
    const c = rng.cycle(twoLiquids);
    const bw = n(c.G).sub(n(c.Fw));
    const bx = n(c.G).sub(n(c.Fx));
    const rho = bx.div(bw).mul(n(1000));
    return quantityProblem({
      prompt: t(
        `A stone weighs ${c.G} N in air. Fully under water it reads ${c.Fw} N on a spring balance; fully under another liquid, ${c.Fx} N. What is the density of the liquid? ρ(water) = 1000 kg/m³.`,
        `石块在空气中重 ${c.G} N，浸没在水中时弹簧测力计示数为 ${c.Fw} N，浸没在另一种液体中时示数为 ${c.Fx} N。这种液体的密度是多少？ρ水 = 1000 kg/m³。`,
      ),
      answer: rho,
      unit: "kg/m^3",
      sigFigs: 3,
      mistakes: [
        {
          value: n(c.Fx).div(n(c.Fw)).mul(n(1000)),
          why: t("Compare the buoyant forces, G − F′, not the readings.", "要比较浮力 G − F′，而不是示数。"),
        },
        {
          value: bw.div(bx).mul(n(1000)),
          why: t("The ratio is upside down: the denser liquid gives the larger buoyant force.", "比例颠倒了：密度大的液体浮力大。"),
        },
      ],
      solution: withCheck(
        t(
          `In water $F_1 = ${c.G} - ${c.Fw} = ${show(bw)}\\ \\mathrm{N}$; in the liquid $F_2 = ${c.G} - ${c.Fx} = ${show(bx)}\\ \\mathrm{N}$. The volume is the same, so $\\rho = \\dfrac{${show(bx)}}{${show(bw)}} \\times 1000 ${approx(rho, 3)} ${qty(rho, "kg/m^3", 3)}$.`,
          `水中浮力 $F_1 = ${c.G} - ${c.Fw} = ${show(bw)}\\ \\mathrm{N}$；液体中浮力 $F_2 = ${c.G} - ${c.Fx} = ${show(bx)}\\ \\mathrm{N}$。排开的体积相同，所以 $\\rho = \\dfrac{${show(bx)}}{${show(bw)}} \\times 1000 ${approx(rho, 3)} ${qty(rho, "kg/m^3", 3)}$。`,
        ),
        t(
          `The buoyant force in the liquid is ${bx.cmp(bw) > 0 ? "larger" : "smaller"} than in water, and so is its density. ✓`,
          `液体中的浮力比水中${bx.cmp(bw) > 0 ? "大" : "小"}，它的密度也比水${bx.cmp(bw) > 0 ? "大" : "小"}。✓`,
        ),
      ),
    });
  },
};

/** archimedesMiddle teaches Archimedes' principle, the overflow cup and the density of a liquid by weighing. */
export const archimedesMiddle: TopicDef = {
  id: "archimedes-principle-middle",
  title: t("Archimedes' Principle", "阿基米德原理"),
  summary: t(
    "Find a buoyant force from the displaced volume and from the liquid that overflows, and find a liquid's density by weighing one body in two liquids.",
    "由排开液体的体积和溢出的液体求浮力，用同一物体在两种液体中称重求液体密度。",
  ),
  strand: "mechanics",
  prerequisites: ["buoyancy-by-weighing"],
  encompasses: [{ topic: "buoyancy-by-weighing", weight: 0.3 }],
  intro: t(
    `The more of a body is under a liquid, and the denser the liquid, the larger the buoyant force. Archimedes found exactly how large: it equals the **weight of the liquid the body pushes aside**.

An overflow cup shows it: weigh the water that spills out when a body goes in, and it matches the buoyant force measured with a spring balance. In symbols, $F = \\rho_{\\text{liquid}} g V_{\\text{displaced}}$.

In this lesson we compute buoyant forces from volumes and overflowing water, and turn the principle round to find a liquid's density.`,
    `物体浸入液体的体积越大、液体的密度越大，浮力就越大。阿基米德找到了浮力的确切大小：它等于**物体排开的液体所受的重力**。

溢水杯可以显示这一点：称出放入物体后溢出的水的重力，它与用弹簧测力计测出的浮力相等。用公式表示：$F_{\\text{浮}} = \\rho_{\\text{液}} g V_{\\text{排}}$。

这节课由体积和溢出的水计算浮力，并反过来用这个原理测液体的密度。`,
  ),
  knowledgePoints: [fromDisplacedVolume, overflowCup, inTwoLiquids],
};

// Floating and sinking

const sinkCats = {
  float: {
    name: t("it rises and floats", "上浮，最后漂浮"),
    not: t("Compare the densities: a body denser than the liquid cannot float.", "比较密度：密度比液体大的物体不能漂浮。"),
  },
  hang: {
    name: t("it stays suspended where it is", "悬浮"),
    not: t("Suspension needs the body's density to equal the liquid's.", "悬浮要求物体密度等于液体密度。"),
  },
  sink: {
    name: t("it sinks to the bottom", "下沉到底部"),
    not: t("A body less dense than the liquid, or as dense, does not sink.", "密度小于或等于液体的物体不会下沉。"),
  },
} as const;

const sinkCases: readonly Case<keyof typeof sinkCats>[] = [
  {
    q: t(
      "A block of wax, density 0.9 g/cm³, is let go fully under water. What does it do?",
      "密度为 0.9 g/cm³ 的蜡块浸没在水中后松手。它会怎样？",
    ),
    k: "float",
    reason: t("$0.9 < 1.0$: **it rises and floats**.", "$0.9 < 1.0$：**上浮，最后漂浮**。"),
  },
  {
    q: t("An iron nail, density 7.9 g/cm³, is let go in water. What does it do?", "密度为 7.9 g/cm³ 的铁钉放入水中。它会怎样？"),
    k: "sink",
    reason: t("$7.9 > 1.0$: **it sinks to the bottom**.", "$7.9 > 1.0$：**下沉到底部**。"),
  },
  {
    q: t(
      "An iron nail, density 7.9 g/cm³, is let go in mercury, density 13.6 g/cm³. What does it do?",
      "密度为 7.9 g/cm³ 的铁钉放入密度为 13.6 g/cm³ 的水银中。它会怎样？",
    ),
    k: "float",
    reason: t("$7.9 < 13.6$: **it rises and floats**.", "$7.9 < 13.6$：**上浮，最后漂浮**。"),
  },
  {
    q: t(
      "An egg of density 1.1 g/cm³ is let go in salt water of density 1.1 g/cm³. What does it do?",
      "密度为 1.1 g/cm³ 的鸡蛋放入密度为 1.1 g/cm³ 的盐水中。它会怎样？",
    ),
    k: "hang",
    reason: t("Equal densities: **it stays suspended where it is**.", "密度相等：**悬浮**。"),
  },
  {
    q: t("An egg of density 1.1 g/cm³ is let go in fresh water. What does it do?", "密度为 1.1 g/cm³ 的鸡蛋放入清水中。它会怎样？"),
    k: "sink",
    reason: t("$1.1 > 1.0$: **it sinks to the bottom**.", "$1.1 > 1.0$：**下沉到底部**。"),
  },
  {
    q: t(
      "An egg of density 1.1 g/cm³ is let go under very salty water of density 1.2 g/cm³. What does it do?",
      "密度为 1.1 g/cm³ 的鸡蛋浸没在密度为 1.2 g/cm³ 的浓盐水中后松手。它会怎样？",
    ),
    k: "float",
    reason: t("$1.1 < 1.2$: **it rises and floats**.", "$1.1 < 1.2$：**上浮，最后漂浮**。"),
  },
  {
    q: t(
      "A piece of ice, density 0.9 g/cm³, is pushed under alcohol, density 0.8 g/cm³, and let go. What does it do?",
      "把密度为 0.9 g/cm³ 的冰块按入密度为 0.8 g/cm³ 的酒精中后松手。它会怎样？",
    ),
    k: "sink",
    reason: t("$0.9 > 0.8$: **it sinks to the bottom**.", "$0.9 > 0.8$：**下沉到底部**。"),
  },
  {
    q: t(
      "A ball whose weight equals the buoyant force on it when fully under water is let go there. What does it do?",
      "一个球浸没在水中时，重力等于它受到的浮力。松手后它会怎样？",
    ),
    k: "hang",
    reason: t("$F_{\\text{buoyant}} = G$ fully under: **it stays suspended where it is**.", "浸没时 $F_{\\text{浮}} = G$：**悬浮**。"),
  },
  {
    q: t(
      "A body fully under water feels a buoyant force of 3 N and weighs 5 N. When let go, what does it do?",
      "物体浸没在水中受到 3 N 的浮力，它重 5 N。松手后它会怎样？",
    ),
    k: "sink",
    reason: t("$3 < 5$: **it sinks to the bottom**.", "$3 < 5$：**下沉到底部**。"),
  },
  {
    q: t(
      "A body fully under water feels a buoyant force of 6 N and weighs 4 N. When let go, what does it do?",
      "物体浸没在水中受到 6 N 的浮力，它重 4 N。松手后它会怎样？",
    ),
    k: "float",
    reason: t("$6 > 4$: **it rises and floats**.", "$6 > 4$：**上浮，最后漂浮**。"),
  },
  {
    q: t(
      "A plastic ball of density 1.0 g/cm³ is placed fully under water. What does it do?",
      "密度为 1.0 g/cm³ 的塑料球浸没在水中。它会怎样？",
    ),
    k: "hang",
    reason: t("Equal densities: **it stays suspended where it is**.", "密度相等：**悬浮**。"),
  },
  {
    q: t(
      "A cork, density 0.25 g/cm³, is let go at the bottom of a tank of oil, density 0.8 g/cm³. What does it do?",
      "密度为 0.25 g/cm³ 的软木塞在密度为 0.8 g/cm³ 的油底部松手。它会怎样？",
    ),
    k: "float",
    reason: t("$0.25 < 0.8$: **it rises and floats**.", "$0.25 < 0.8$：**上浮，最后漂浮**。"),
  },
];

const floatOrSink: KnowledgePointDef = {
  id: "float-suspend-or-sink",
  title: t("Float, suspend or sink", "上浮、悬浮还是下沉"),
  explanation: t(
    `A body let go **fully under** a liquid moves according to the buoyant force on it and its weight:

- $F_{\\text{buoyant}} > G$: it **rises**, until it floats with part of it above the surface;
- $F_{\\text{buoyant}} = G$: it is **suspended**, staying wherever it is;
- $F_{\\text{buoyant}} < G$: it **sinks** to the bottom.

For a solid body, this is the same as comparing **densities**: less dense than the liquid, it floats; equally dense, it is suspended; denser, it sinks.

> **Watch out.** Floating and suspension both have $F = G$, but a floating body is partly out of the liquid and a suspended one fully in it.`,
    `浸没在液体中的物体松手后怎样运动，取决于它受到的浮力和重力：

- $F_{\\text{浮}} > G$：**上浮**，最后漂浮在液面上，一部分露出液面；
- $F_{\\text{浮}} = G$：**悬浮**，可以停在液体中任何深度；
- $F_{\\text{浮}} < G$：**下沉**到底部。

对实心物体，这等同于比较**密度**：物体密度小于液体，上浮；等于液体，悬浮；大于液体，下沉。

> **注意。** 漂浮和悬浮都有 $F_{\\text{浮}} = G$，但漂浮的物体有一部分露出液面，悬浮的物体全部浸没。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      sinkCats,
      sinkCases,
      t("Compare the buoyant force with the weight, or the body's density with the liquid's.", "比较浮力与重力，或物体密度与液体密度。"),
    ),
};

const floaters = [
  { en: "A wooden block", zh: "木块", g: "600", fraction: 0.6, ask: "force" },
  { en: "A toy duck", zh: "玩具鸭", g: "50", fraction: 0.4, ask: "volume" },
  { en: "An apple", zh: "苹果", g: "180", fraction: 0.8, ask: "force" },
  { en: "A plastic box", zh: "塑料盒", g: "120", fraction: 0.3, ask: "volume" },
  { en: "A block of ice", zh: "冰块", g: "900", fraction: 0.9, ask: "force" },
  { en: "A wooden ball", zh: "木球", g: "300", fraction: 0.5, ask: "volume" },
  { en: "A candle", zh: "蜡烛", g: "45", fraction: 0.9, ask: "force" },
  { en: "A plank", zh: "木板", g: "2000", fraction: 0.6, ask: "volume" },
  { en: "A cork", zh: "软木塞", g: "20", fraction: 0.3, ask: "force" },
  { en: "A model boat", zh: "木船模型", g: "400", fraction: 0.5, ask: "volume" },
  { en: "A table tennis ball", zh: "乒乓球", g: "3", fraction: 0.15, ask: "force" },
  { en: "A plastic bottle", zh: "塑料瓶", g: "250", fraction: 0.7, ask: "volume" },
] as const;

const floatingBody: KnowledgePointDef = {
  id: "floating-body-buoyancy",
  title: t("The buoyant force on a floating body", "漂浮物体受到的浮力"),
  explanation: t(
    `A body **floating** at rest is in balance, so the buoyant force on it equals its weight:
$$F_{\\text{buoyant}} = G = mg.$$
And by Archimedes' principle, it displaces its own weight of liquid, so the volume under the surface is
$$V_{\\text{displaced}} = \\frac{m}{\\rho_{\\text{liquid}}}.$$
A $600\\ \\mathrm{g}$ block floating in water feels $6\\ \\mathrm{N}$ and has $600\\ \\mathrm{cm^3}$ under the surface.

> **Watch out.** For a floating body, the buoyant force is its weight, whatever its size: do not use its whole volume.`,
    `**漂浮**在液面上静止的物体处于平衡状态，它受到的浮力等于重力：
$$F_{\\text{浮}} = G = mg。$$
根据阿基米德原理，它排开的液体重等于自身的重力，所以浸在液面下的体积为
$$V_{\\text{排}} = \\frac{m}{\\rho_{\\text{液}}}。$$
$600\\ \\mathrm{g}$ 的木块漂浮在水面上，受到 $6\\ \\mathrm{N}$ 的浮力，浸在水中的体积为 $600\\ \\mathrm{cm^3}$。

> **注意。** 漂浮物体受到的浮力等于它的重力，与它的大小无关：不要用它的整个体积计算。`,
  ),
  generate(rng) {
    const f = rng.cycle(floaters);
    const kg = n(f.g).div(n(1000));
    const F = kg.mul(n(10));
    const whole = n(f.g).div(n(f.fraction));
    if (f.ask === "force")
      return {
        ...quantityProblem({
          prompt: t(
            `${f.en} of mass ${f.g} g floats at rest in water, as in the figure. What is the buoyant force on it? Take g = 10 N/kg.`,
            `质量为 ${f.g} g 的${f.zh}如图静止漂浮在水面上。它受到的浮力是多少？g 取 10 N/kg。`,
          ),
          answer: F,
          unit: "N",
          mistakes: [
            { value: n(f.g).mul(n(10)), why: t("Turn grams into kilograms before multiplying by g.", "先把克化成千克，再乘 g。") },
            {
              value: F.div(n(f.fraction)),
              why: t(
                "A floating body's buoyant force is its weight, not that of its whole volume of water.",
                "漂浮物体的浮力等于自身重力，不是整个体积的水重。",
              ),
            },
          ],
          solution: withCheck(
            t(
              `Floating at rest, $F_{\\text{buoyant}} = G = mg = ${show(kg)} \\times 10 = ${qty(F, "N")}$.`,
              `漂浮静止时，$F_{\\text{浮}} = G = mg = ${show(kg)} \\times 10 = ${qty(F, "N")}$。`,
            ),
            t("The buoyant force and the weight balance, as they must for a body at rest. ✓", "浮力与重力平衡，物体才能静止。✓"),
          ),
        }),
        figure: fig(
          floating(f.fraction, ""),
          "A block floating in a tank of water, part of it above the surface.",
          "一个物块漂浮在水槽的水面上，一部分露出水面。",
        ),
      };
    return {
      ...quantityProblem({
        prompt: t(
          `${f.en} of mass ${f.g} g floats in water. What volume of it is under the surface? ρ(water) = 1.0 g/cm³.`,
          `质量为 ${f.g} g 的${f.zh}漂浮在水面上。它浸在水中的体积是多少？ρ水 = 1.0 g/cm³。`,
        ),
        answer: n(f.g),
        unit: "cm^3",
        mistakes: [
          {
            value: whole,
            why: t("That is the whole body; only the part under the surface displaces water.", "这是整个物体的体积；只有水下部分排开水。"),
          },
          {
            value: n(f.g).div(n(1000)),
            why: t("With ρ = 1.0 g/cm³, grams give cubic centimetres directly.", "ρ = 1.0 g/cm³ 时，多少克就对应多少立方厘米。"),
          },
        ],
        solution: withCheck(
          t(
            `Floating, it displaces its own weight of water: $m_{\\text{displaced}} = ${f.g}\\ \\mathrm{g}$, so $V = \\dfrac{m}{\\rho} = \\dfrac{${f.g}}{1.0} = ${qty(n(f.g), "cm^3")}$.`,
            `漂浮时排开的水重等于自身重力：$m_{\\text{排}} = ${f.g}\\ \\mathrm{g}$，所以 $V_{\\text{排}} = \\dfrac{m}{\\rho} = \\dfrac{${f.g}}{1.0} = ${qty(n(f.g), "cm^3")}$。`,
          ),
          t(
            `$${f.g}\\ \\mathrm{cm^3}$ of water has a mass of $${f.g}\\ \\mathrm{g}$, the body's own. ✓`,
            `$${f.g}\\ \\mathrm{cm^3}$ 水的质量是 $${f.g}\\ \\mathrm{g}$，正是物体的质量。✓`,
          ),
        ),
      }),
      figure: fig(
        floating(f.fraction, ""),
        "A block floating in a tank of water, part of it above the surface.",
        "一个物块漂浮在水槽的水面上，一部分露出水面。",
      ),
    };
  },
};

const usesBank: readonly Situation[] = [
  {
    q: t("How does a steel ship float, though steel is denser than water?", "钢铁比水密度大，钢铁做的轮船为什么能浮在水面上？"),
    a: t("It is hollow, so it displaces much more water", "做成空心，排开更多的水"),
    wrong: [
      {
        text: t("The steel is made lighter", "钢铁被变轻了"),
        why: t("The steel weighs the same; its shape displaces more water.", "钢铁重力不变，是形状使它排开更多的水。"),
      },
      { text: t("The engines hold it up", "发动机把它托起来"), why: t("A ship floats with its engines off.", "发动机关闭时轮船也浮着。") },
    ],
    reason: t(
      "**It is hollow, so it displaces much more water**, enough to equal its weight.",
      "**做成空心，排开更多的水**，使浮力等于重力。",
    ),
  },
  {
    q: t("How does a submarine dive and surface?", "潜水艇是怎样实现下潜和上浮的？"),
    a: t("By changing its own weight, filling or emptying its tanks", "靠改变自身重力，向水舱充水或排水"),
    wrong: [
      {
        text: t("By changing the buoyant force on it while under", "靠改变浸没时受到的浮力"),
        why: t("Fully under, its volume and so its buoyancy are fixed.", "浸没后体积不变，浮力也不变。"),
      },
      {
        text: t("By changing the water's density", "靠改变海水的密度"),
        why: t("It cannot change the sea; it changes its own weight.", "它不能改变海水，改变的是自身重力。"),
      },
    ],
    reason: t("**By changing its own weight, filling or emptying its tanks.**", "**靠改变自身重力，向水舱充水或排水。**"),
  },
  {
    q: t("A ship sails from a river into the sea. How does the buoyant force on it change?", "轮船从河里驶入海里。它受到的浮力怎样变化？"),
    a: t("It stays the same, equal to its weight", "不变，等于它的重力"),
    wrong: [
      {
        text: t("It grows, since sea water is denser", "变大，因为海水密度大"),
        why: t("Floating, it needs only its weight; it rises a little instead.", "漂浮时浮力只需等于重力；船身会上浮一些。"),
      },
      {
        text: t("It falls", "变小"),
        why: t("It floats in both, so the buoyant force equals its weight in both.", "在两处都漂浮，浮力都等于重力。"),
      },
    ],
    reason: t(
      "Floating, $F = G$ in both: **it stays the same, equal to its weight**.",
      "漂浮时两处都有 $F_{\\text{浮}} = G$：**不变，等于它的重力**。",
    ),
  },
  {
    q: t(
      "A ship sails from a river into the sea. Does it rise or settle lower in the water?",
      "轮船从河里驶入海里，船身是上浮一些还是下沉一些？",
    ),
    a: t("It rises a little", "上浮一些"),
    wrong: [
      {
        text: t("It settles lower", "下沉一些"),
        why: t("Denser water needs less volume displaced for the same buoyant force.", "海水密度大，产生相同浮力所需排开的体积小。"),
      },
      {
        text: t("It stays at the same level", "吃水深度不变"),
        why: t("The displaced volume depends on the water's density.", "排开的体积与水的密度有关。"),
      },
    ],
    reason: t(
      "Same buoyant force, denser water, less volume under: **it rises a little**.",
      "浮力不变、海水密度大，排开体积小：**上浮一些**。",
    ),
  },
  {
    q: t("What does a ship's displacement mean?", "轮船的排水量指什么？"),
    a: t("The mass of water it displaces when fully loaded", "轮船满载时排开水的质量"),
    wrong: [
      { text: t("The mass of the empty ship", "空船的质量"), why: t("Displacement is for the ship fully loaded.", "排水量是满载时的。") },
      { text: t("The volume of the ship", "轮船的体积"), why: t("It is a mass of water, in tonnes.", "它是水的质量，以吨为单位。") },
    ],
    reason: t(
      "**The mass of water it displaces when fully loaded**, equal to the mass of ship and load.",
      "**轮船满载时排开水的质量**，等于船和货物的总质量。",
    ),
  },
  {
    q: t("How does a hot-air balloon rise?", "热气球是怎样升空的？"),
    a: t("Hot air inside is less dense than the air outside", "球内热空气的密度小于外面的空气"),
    wrong: [
      {
        text: t("The flame pushes it up", "火焰把它向上推"),
        why: t("The flame heats the air; the buoyancy of the outside air lifts it.", "火焰加热空气，外面空气的浮力把它托起。"),
      },
      {
        text: t("Hot air has no weight", "热空气没有重力"),
        why: t("Hot air weighs less per volume, but not nothing.", "热空气单位体积更轻，但不是没有重力。"),
      },
    ],
    reason: t(
      "**Hot air inside is less dense than the air outside**, so the buoyant force exceeds the weight.",
      "**球内热空气的密度小于外面的空气**，浮力大于重力。",
    ),
  },
  {
    q: t("How does a hydrometer read a liquid's density?", "密度计是怎样显示液体密度的？"),
    a: t("It floats lower in a less dense liquid and higher in a denser one", "在密度小的液体中浸入得深，在密度大的液体中浸入得浅"),
    wrong: [
      {
        text: t("It sinks deeper in a denser liquid", "在密度大的液体中浸入得深"),
        why: t("A denser liquid holds it up with less volume under.", "密度大的液体只需较小的排开体积就能托住它。"),
      },
      {
        text: t("It weighs the liquid", "它称量液体的重量"),
        why: t("It floats and reads how deep it sits.", "它漂浮着，根据浸入的深度读数。"),
      },
    ],
    reason: t(
      "Floating, $F = G$ always: **it floats lower in a less dense liquid and higher in a denser one**.",
      "漂浮时总有 $F_{\\text{浮}} = G$：**在密度小的液体中浸入得深，在密度大的液体中浸入得浅**。",
    ),
  },
  {
    q: t("On a hydrometer's scale, where are the larger densities marked?", "密度计的刻度上，大的密度值标在哪里？"),
    a: t("Lower down the stem", "下面"),
    wrong: [
      {
        text: t("Higher up the stem", "上面"),
        why: t("In a denser liquid it rises, so the surface meets a lower mark.", "在密度大的液体中它浮得高，液面对着较低的刻度。"),
      },
      {
        text: t("Evenly spread from the middle", "从中间均匀分布"),
        why: t("Larger values are at the bottom, and the marks are not evenly spaced.", "大的数值在下面，而且刻度不均匀。"),
      },
    ],
    reason: t(
      "A denser liquid lifts it higher, so the surface meets marks **lower down the stem**.",
      "液体密度越大它浮得越高，液面对着**下面**的刻度。",
    ),
  },
  {
    q: t("Why does a lump of plasticine sink but a boat made of it float?", "一团橡皮泥会沉底，捏成小船却能漂浮。为什么？"),
    a: t("The boat shape displaces more water, so the buoyant force is larger", "船形排开的水更多，浮力更大"),
    wrong: [
      { text: t("The boat is lighter", "小船更轻"), why: t("It is the same plasticine, the same weight.", "是同一块橡皮泥，重力相同。") },
      {
        text: t("Plasticine's density changes", "橡皮泥的密度变了"),
        why: t("The material is the same; the hollow shape displaces more.", "材料没变，是空心形状排开更多的水。"),
      },
    ],
    reason: t(
      "**The boat shape displaces more water, so the buoyant force is larger**, enough to equal its weight.",
      "**船形排开的水更多，浮力更大**，足以等于它的重力。",
    ),
  },
  {
    q: t(
      "Salt is stirred into water holding a sunken egg until the egg floats up. Why?",
      "往沉着鸡蛋的水中加盐搅拌，鸡蛋会浮起来。为什么？",
    ),
    a: t("The water grows denser, so the buoyant force on the egg grows", "水的密度增大，鸡蛋受到的浮力增大"),
    wrong: [
      { text: t("The egg grows lighter", "鸡蛋变轻了"), why: t("The egg is unchanged; the liquid changed.", "鸡蛋没有变，变的是液体。") },
      {
        text: t("Salt pushes the egg up", "盐把鸡蛋推上来"),
        why: t("The dissolved salt raises the liquid's density.", "溶解的盐增大了液体的密度。"),
      },
    ],
    reason: t(
      "**The water grows denser, so the buoyant force on the egg grows**, beyond its weight.",
      "**水的密度增大，鸡蛋受到的浮力增大**，超过了它的重力。",
    ),
  },
];

const floatingUses: KnowledgePointDef = {
  id: "ships-submarines-and-balloons",
  title: t("Ships, submarines, balloons and hydrometers", "轮船、潜水艇、气球和密度计"),
  explanation: t(
    `People make things float or sink by changing the buoyant force or the weight:

- a **ship** is hollow, so it displaces far more water than its steel would alone; its **displacement** is the mass of water it displaces fully loaded. Floating, $F = G$ in river or sea, but it rides higher in the denser sea;
- a **submarine** changes its **weight**, filling or emptying its tanks; fully under, its buoyancy is fixed;
- a **hot-air balloon** or airship is filled with gas less dense than air;
- a **hydrometer** floats, sinking deeper in less dense liquids, so larger densities are marked lower on its stem.

> **Watch out.** A floating ship has the same buoyant force in river and sea; what changes is how deep it sits.`,
    `人们通过改变浮力或重力，使物体上浮或下沉：

- **轮船**做成空心，排开的水比实心钢铁多得多；它的**排水量**是满载时排开水的质量。漂浮时在河里、海里都有 $F_{\\text{浮}} = G$，但在密度大的海水中船身浮得高一些；
- **潜水艇**靠改变自身**重力**上浮或下潜，向水舱充水或排水；浸没后浮力不变；
- **热气球**和飞艇充入密度小于空气的气体；
- **密度计**漂浮在液体中，液体密度越小浸入越深，所以大的密度值标在下面。

> **注意。** 漂浮的轮船在河里和海里浮力相同，变化的是吃水深度。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      usesBank,
      t(
        "Floating means F = G; change the displaced volume, the liquid's density or the weight.",
        "漂浮时 F浮 = G；改变排开的体积、液体密度或自身重力。",
      ),
    ),
};

/** floatingSinkingMiddle teaches the conditions of floating and sinking and their uses. */
export const floatingSinkingMiddle: TopicDef = {
  id: "floating-and-sinking-middle",
  title: t("Floating and Sinking: Conditions and Uses", "物体的浮沉条件及应用"),
  summary: t(
    "Decide whether a body floats, is suspended or sinks, find the buoyant force on and the volume under of a floating body, and explain ships, submarines, balloons and hydrometers.",
    "判断物体上浮、悬浮还是下沉，求漂浮物体受到的浮力和浸入的体积，解释轮船、潜水艇、气球和密度计。",
  ),
  strand: "mechanics",
  prerequisites: ["archimedes-principle-middle"],
  encompasses: [{ topic: "archimedes-principle-middle", weight: 0.3 }],
  intro: t(
    `A wooden block bobs up, a stone sinks, an egg in salt water can hang in the middle. Each follows the same rule: compare the buoyant force with the weight, or, for a solid body, its density with the liquid's.

People use the rule on a grand scale: a ship of thousands of tonnes of steel floats because it is hollow, a submarine dives by taking water into its tanks, a balloon rises on hot air.

In this lesson we decide what floats and what sinks, compute for floating bodies, and explain the machines that float.`,
    `木块浮起来，石块沉下去，盐水中的鸡蛋可以停在中间。它们遵循同一个规律：比较浮力与重力，对实心物体则比较它的密度与液体的密度。

人们大规模地运用这个规律：几万吨钢铁的轮船因为是空心的而能漂浮，潜水艇向水舱充水而下潜，热气球靠热空气升空。

这节课判断物体的浮沉，计算漂浮物体的浮力，并解释利用浮沉条件的各种装置。`,
  ),
  knowledgePoints: [floatOrSink, floatingBody, floatingUses],
};
