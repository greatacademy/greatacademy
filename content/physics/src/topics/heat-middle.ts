import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { choiceProblem, graph, qty, quantityProblem, show, thermometer } from "@ga/subject-physics";
import type { Case, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const deg = (x: number | Q) => qty(typeof x === "number" ? Q.parse(String(x)) : x, "°C");

// Temperature and thermometers

/** Reading is a place a thermometer hangs, with the temperature it shows there. */
interface Reading {
  readonly where: Text;
  readonly c: number;
}

const coldReadings: readonly Reading[] = [
  { where: t("outside a window in Harbin on a winter morning", "冬天早晨哈尔滨的窗外"), c: -12 },
  { where: t("inside the freezer of a fridge", "冰箱的冷冻室里"), c: -18 },
  { where: t("on a snowy playground", "下雪的操场上"), c: -3 },
  { where: t("in a mixture of crushed ice and salt", "碎冰和盐的混合物里"), c: -7 },
  { where: t("outdoors on a winter night", "冬天夜晚的室外"), c: -9 },
  { where: t("in a cool box packed with frozen packs", "装满冰袋的保温箱里"), c: -5 },
];

const warmReadings: readonly Reading[] = [
  { where: t("on the wall of a classroom", "教室的墙上"), c: 24 },
  { where: t("in a glass of warm water", "一杯温水里"), c: 46 },
  { where: t("in bath water", "洗澡水里"), c: 42 },
  { where: t("in the shade at noon in summer", "夏天中午的树荫下"), c: 36 },
  { where: t("in the cold compartment of a fridge", "冰箱的冷藏室里"), c: 4 },
  { where: t("in a cup of hot tea", "一杯热茶里"), c: 78 },
];

const readingThermometer: KnowledgePointDef = {
  id: "reading-a-thermometer",
  title: t("Reading a thermometer", "温度计的读数"),
  explanation: t(
    `A liquid thermometer works by the liquid in it expanding when warmed and contracting when cooled. On the **Celsius scale** the temperature of a mixture of ice and water is $0\\ {}^{\\circ}\\mathrm{C}$ and that of boiling water at standard atmospheric pressure is $100\\ {}^{\\circ}\\mathrm{C}$; one hundredth of the interval is $1\\ {}^{\\circ}\\mathrm{C}$. To read a thermometer:

1. find the value of one small division;
2. find whether the top of the column is above or below $0$;
3. count the divisions from the nearest numbered mark.

Below zero the numbers grow **downwards**: a column four divisions below $0$ on a scale of $1\\ {}^{\\circ}\\mathrm{C}$ a division reads $-4\\ {}^{\\circ}\\mathrm{C}$, said "minus four degrees Celsius" or "four degrees below zero".

> **Watch out.** Check which way the numbers grow before counting. Under zero, a column that is *shorter* shows a *lower* temperature, and the reading carries a minus sign.`,
    `液体温度计是根据液体热胀冷缩的规律制成的。**摄氏温度**规定：在标准大气压下，冰水混合物的温度为 $0\\ {}^{\\circ}\\mathrm{C}$，沸水的温度为 $100\\ {}^{\\circ}\\mathrm{C}$，两者之间分成 100 等份，每一份是 $1\\ {}^{\\circ}\\mathrm{C}$。读数时：

1. 先看清分度值；
2. 再看液柱的末端在 $0$ 上方还是下方；
3. 从最近的有数字的刻度数起。

零下的数字是**往下**增大的：分度值为 $1\\ {}^{\\circ}\\mathrm{C}$ 时，液柱末端在 $0$ 下方第 4 格，读作 $-4\\ {}^{\\circ}\\mathrm{C}$，即"零下 4 摄氏度"或"负 4 摄氏度"。

> **注意。** 数格之前先看清数字增大的方向。在零下，液柱越*短*，温度越*低*，读数要带负号。`,
  ),
  generate(rng) {
    const cold = rng.cycle([true, false, true, false, false]);
    const r = rng.cycle(cold ? coldReadings : warmReadings);
    const view = cold ? { min: -20, max: 50, minor: 1, every: 10 } : { min: -10, max: 100, minor: 2, every: 10 };
    const c = Q.of(r.c);
    const below = Math.floor(r.c / 10) * 10;
    const mistakes = cold
      ? [
          { value: c.neg(), why: t("The column is below zero, so the reading is negative.", "液柱末端在 0 以下，读数是负的。") },
          {
            value: Q.of(below + (below - r.c) + 10),
            why: t("Below zero the numbers grow downwards: count down from $0$.", "零下的数字往下增大：要从 0 往下数。"),
          },
        ]
      : [
          {
            value: Q.of(below + (r.c - below) / 2),
            why: t(
              "Each small division here is $2\\ {}^{\\circ}\\mathrm{C}$, not $1\\ {}^{\\circ}\\mathrm{C}$.",
              "这里每一小格是 $2\\ {}^{\\circ}\\mathrm{C}$，不是 $1\\ {}^{\\circ}\\mathrm{C}$。",
            ),
          },
        ];
    const step = view.minor;
    const from = cold ? Math.ceil(r.c / 10) * 10 : below;
    const n = Math.abs(r.c - from) / step;
    return {
      ...quantityProblem({
        prompt: t(
          `The thermometer in the figure hangs ${r.where.en}. What temperature does it show?`,
          `图中的温度计挂在${r.where["zh-CN"]}。它的示数是多少？`,
        ),
        answer: c,
        unit: "°C",
        mistakes: mistakes.filter((m) => !m.value.eq(c)),
        solution: withCheck(
          t(
            `Ten degrees are split into ${10 / step} divisions, so each is $${deg(step)}$. The column ends ${cold ? "below" : "above"} zero, ${n} division${n === 1 ? "" : "s"} ${cold ? "below" : "above"} the mark ${show(from).replace("-", "−")}, so the temperature is $${deg(r.c)}$.`,
            `每 10 ℃ 分成 ${10 / step} 格，分度值为 $${deg(step)}$。液柱末端在零${cold ? "下" : "上"}，在刻度 ${show(from).replace("-", "−")} ${cold ? "下方" : "上方"} ${n} 格处，所以温度为 $${deg(r.c)}$。`,
          ),
          t(`The reading is a sensible temperature ${r.where.en}. ✓`, `这个读数对${r.where["zh-CN"]}来说是合理的。✓`),
        ),
      }),
      figure: fig(
        thermometer({ ...view, reading: r.c }),
        `A liquid thermometer marked every ${step} °C from ${view.min} to ${view.max} °C; the column ends between numbered marks.`,
        `一支液体温度计，刻度从 ${view.min} ℃ 到 ${view.max} ℃，分度值 ${step} ℃；液柱末端在两个数字刻度之间。`,
      ),
    };
  },
};

const thermometerUse: readonly Situation[] = [
  {
    q: t(
      "Where should the bulb of a thermometer be when measuring the temperature of a liquid in a beaker?",
      "用温度计测量烧杯中液体的温度时，玻璃泡应放在哪里？",
    ),
    a: t("Fully in the liquid, not touching the bottom or the side", "全部浸入液体中，不碰到容器底和容器壁"),
    wrong: [
      {
        text: t("Resting on the bottom of the beaker", "碰到烧杯底部"),
        why: t("The bottom may be hotter or colder than the liquid.", "容器底的温度可能与液体不同。"),
      },
      {
        text: t("Half in the liquid, half in the air", "一半在液体中，一半在空气中"),
        why: t("The bulb must be fully surrounded by the liquid.", "玻璃泡要完全被液体包围。"),
      },
    ],
    reason: t(
      "The bulb takes the temperature of what surrounds it, so it must be **fully in the liquid, not touching the bottom or the side**.",
      "玻璃泡的温度与周围物质相同，所以要**全部浸入液体中，不碰到容器底和容器壁**。",
    ),
  },
  {
    q: t("When may you read a thermometer put into hot water?", "把温度计放入热水中后，什么时候读数？"),
    a: t("When the column has stopped moving", "等液柱稳定后"),
    wrong: [
      {
        text: t("At once, as soon as it is put in", "一放入就立即读数"),
        why: t("The liquid has not yet reached the water's temperature.", "这时液体还没有达到水的温度。"),
      },
      {
        text: t("After taking it out of the water", "从水中取出后再读数"),
        why: t("Out of the water the column starts falling at once.", "离开水后液柱马上开始下降。"),
      },
    ],
    reason: t(
      "The liquid needs time to warm to the water's temperature: read it **when the column has stopped moving**, still in the water.",
      "液体需要时间达到水的温度：**等液柱稳定后**，在水中读数。",
    ),
  },
  {
    q: t("How should your eye be placed when reading a thermometer?", "读温度计时视线应怎样？"),
    a: t("Level with the top of the column", "与液柱的上表面相平"),
    wrong: [
      { text: t("Looking down from above", "从上方俯视"), why: t("Looking from above makes the reading too high.", "俯视会使读数偏大。") },
      { text: t("Looking up from below", "从下方仰视"), why: t("Looking from below makes the reading too low.", "仰视会使读数偏小。") },
    ],
    reason: t("To avoid parallax the eye must be **level with the top of the column**.", "为避免误差，视线要**与液柱的上表面相平**。"),
  },
  {
    q: t(
      "Why is an alcohol thermometer, not a mercury one, used in Antarctica, where it can fall to −60 °C?",
      "南极气温可低至 −60 ℃，为什么那里用酒精温度计而不用水银温度计？",
    ),
    a: t("Mercury freezes at −39 °C; alcohol stays liquid down to −117 °C", "水银在 −39 ℃ 凝固，酒精在 −117 ℃ 以上都是液态"),
    wrong: [
      {
        text: t("Alcohol is cheaper", "酒精更便宜"),
        why: t("The reason is physical: the liquid must not freeze.", "原因在于物理：液体不能凝固。"),
      },
      {
        text: t("Mercury boils in the cold", "水银在低温下会沸腾"),
        why: t("Cold makes a liquid freeze, not boil.", "低温使液体凝固，而不是沸腾。"),
      },
    ],
    reason: t(
      "A liquid thermometer works only while its liquid is liquid: **mercury freezes at −39 °C; alcohol stays liquid down to −117 °C**.",
      "液体温度计只有液体保持液态时才能工作：**水银在 −39 ℃ 凝固，酒精在 −117 ℃ 以上都是液态**。",
    ),
  },
  {
    q: t("Why can an alcohol thermometer not measure the temperature of boiling water?", "为什么酒精温度计不能测沸水的温度？"),
    a: t("Alcohol boils at 78 °C, below the water's temperature", "酒精的沸点是 78 ℃，低于沸水的温度"),
    wrong: [
      { text: t("Alcohol freezes in hot water", "酒精在热水中会凝固"), why: t("Heat cannot make it freeze.", "加热不会使它凝固。") },
      {
        text: t("It can, without any problem", "可以测，没有问题"),
        why: t("Above 78 °C the alcohol would boil and burst the tube.", "超过 78 ℃ 酒精会沸腾，可能胀破玻璃管。"),
      },
    ],
    reason: t(
      "The range of a thermometer is limited by its liquid: **alcohol boils at 78 °C, below the water's temperature**.",
      "温度计的量程受液体限制：**酒精的沸点是 78 ℃，低于沸水的温度**。",
    ),
  },
  {
    q: t("What should you check first, before using a thermometer?", "使用温度计前首先应观察什么？"),
    a: t("Its range and the value of one division", "它的量程和分度值"),
    wrong: [
      { text: t("Its length", "它的长度"), why: t("Length tells nothing of what it can measure.", "长度不能说明它能测什么。") },
      {
        text: t("The colour of its liquid", "液体的颜色"),
        why: t("The colour only makes the column easy to see.", "颜色只是为了便于看清液柱。"),
      },
    ],
    reason: t(
      "You must know whether the temperature is within reach and how fine the scale is: **its range and the value of one division**.",
      "要知道被测温度是否在测量范围内、刻度有多精细：**量程和分度值**。",
    ),
  },
  {
    q: t("Why does a thermometer have a thin bore and a large bulb?", "温度计为什么做成细管、大玻璃泡？"),
    a: t("So a small change in temperature moves the column a long way", "使温度稍有变化，液柱就移动较长的距离"),
    wrong: [
      {
        text: t("To hold as little liquid as possible", "为了尽量少装液体"),
        why: t("A large bulb holds more liquid, not less.", "大玻璃泡装的液体更多，而不是更少。"),
      },
      {
        text: t("To make it easier to carry", "为了便于携带"),
        why: t("The shape is for precision, not for carrying.", "这种形状是为了精确，而不是便于携带。"),
      },
    ],
    reason: t(
      "Much liquid expands into a narrow tube, **so a small change in temperature moves the column a long way** and the reading is precise.",
      "大量液体膨胀进入细管，**温度稍有变化，液柱就移动较长的距离**，读数更精确。",
    ),
  },
  {
    q: t(
      "What is the temperature of a mixture of ice and water at standard atmospheric pressure?",
      "在标准大气压下，冰水混合物的温度是多少？",
    ),
    a: t("0 °C", "0 ℃"),
    wrong: [
      {
        text: t("Below 0 °C, because of the ice", "低于 0 ℃，因为有冰"),
        why: t("While ice and water are together the temperature stays at the melting point.", "冰和水共存时，温度保持在熔点。"),
      },
      {
        text: t("4 °C", "4 ℃"),
        why: t("0 °C is fixed by the Celsius scale for the ice–water mixture.", "摄氏温度规定冰水混合物的温度为 0 ℃。"),
      },
    ],
    reason: t("The Celsius scale fixes this point: **0 °C**.", "摄氏温度规定这一点为 **0 ℃**。"),
  },
  {
    q: t("A thermometer is put into water at 60 °C. What happens to the liquid in it?", "把温度计放入 60 ℃ 的水中，温度计里的液体会怎样？"),
    a: t("It expands and rises in the tube", "受热膨胀，液柱上升"),
    wrong: [
      { text: t("It contracts and falls", "收缩，液柱下降"), why: t("Warming makes a liquid expand.", "受热时液体膨胀。") },
      { text: t("It evaporates", "汽化"), why: t("It stays liquid; it only expands.", "它仍是液态，只是膨胀。") },
    ],
    reason: t(
      "A liquid thermometer works by expansion on warming: **it expands and rises in the tube**.",
      "液体温度计根据热胀冷缩工作：**受热膨胀，液柱上升**。",
    ),
  },
  {
    q: t(
      "Two readings: −5 °C in the morning and 3 °C at noon. By how much did the temperature rise?",
      "早晨 −5 ℃，中午 3 ℃，温度升高了多少？",
    ),
    a: t("8 °C", "8 ℃"),
    wrong: [
      { text: t("2 °C", "2 ℃"), why: t("From −5 to 0 is 5 degrees, then 3 more.", "从 −5 到 0 是 5 度，再加 3 度。") },
      { text: t("−2 °C", "−2 ℃"), why: t("The temperature rose, so the change is positive.", "温度升高了，变化量是正的。") },
    ],
    reason: t("$3 - (-5) = 8$: the temperature rose by **8 °C**.", "$3 - (-5) = 8$：温度升高了 **8 ℃**。"),
  },
];

const usingThermometer: KnowledgePointDef = {
  id: "using-a-thermometer",
  title: t("Using a thermometer", "温度计的使用"),
  explanation: t(
    `To measure a temperature well:

- before use, look at the **range** and the **value of one division**, and choose a thermometer whose range covers the temperature;
- put the bulb **fully** into the liquid, touching neither the bottom nor the side;
- wait for the column to **stop moving**, then read it **in** the liquid;
- keep your eye **level** with the top of the column.

A thermometer works only while its liquid neither freezes nor boils: mercury freezes at $-39\\ {}^{\\circ}\\mathrm{C}$, alcohol boils at $78\\ {}^{\\circ}\\mathrm{C}$.

> **Watch out.** Reading from above gives too high a value, from below too low.`,
    `正确测量温度：

- 使用前观察它的**量程**和**分度值**，选择量程合适的温度计；
- 玻璃泡**全部**浸入被测液体中，不碰到容器底和容器壁；
- 待示数**稳定**后再读数，读数时玻璃泡要**留在**液体中；
- 视线要与液柱的上表面**相平**。

温度计只有在液体既不凝固也不沸腾时才能工作：水银在 $-39\\ {}^{\\circ}\\mathrm{C}$ 凝固，酒精在 $78\\ {}^{\\circ}\\mathrm{C}$ 沸腾。

> **注意。** 俯视读数偏大，仰视读数偏小。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      thermometerUse,
      t("Bulb fully in, wait until steady, read in place with the eye level.", "玻璃泡全浸入，示数稳定后不取出读数，视线相平。"),
    ),
};

const clinical: KnowledgePointDef = {
  id: "clinical-thermometer",
  title: t("The clinical thermometer", "体温计"),
  explanation: t(
    `A **clinical thermometer** reads from $35$ to $42\\ {}^{\\circ}\\mathrm{C}$ with divisions of $0.1\\ {}^{\\circ}\\mathrm{C}$. Just above its bulb the bore has a very narrow **constriction**. When the thermometer is taken from the body the mercury above the constriction cannot flow back, so it keeps showing the highest temperature it reached, and can be read after being taken out. Before each use it must be **shaken down**.

If it is not shaken down, it can only rise: it shows the old reading if the new temperature is lower, and the new temperature if that is higher.

> **Watch out.** An unshaken thermometer never falls. Compare the old reading with the new temperature and take the **higher** of the two.`,
    `**体温计**的测量范围是 $35$～$42\\ {}^{\\circ}\\mathrm{C}$，分度值为 $0.1\\ {}^{\\circ}\\mathrm{C}$。玻璃泡上方有一段非常细的**缩口**。体温计离开人体后，缩口上方的水银不能自动退回，所以它一直显示达到过的最高温度，可以离开人体读数。每次使用前都要**甩一甩**。

如果没有甩，示数只能上升：被测温度比原示数低时，仍显示原示数；比原示数高时，显示被测温度。

> **注意。** 没甩过的体温计示数不会下降。比较原示数和被测温度，取**较高**的一个。`,
  ),
  generate(rng) {
    // Two patients in turn, the second cooler than what the thermometer then shows; the question asks how far its
    // reading is off, so the prompt never states the answer.
    const [old, first, second] = rng.cycle([
      ["38.5", "37.2", "36.8"],
      ["37.8", "38.6", "37.1"],
      ["39.1", "36.8", "37.9"],
      ["36.5", "37.4", "36.9"],
      ["38.2", "38.9", "37.6"],
      ["38.0", "36.9", "37.3"],
      ["37.6", "39.2", "38.4"],
      ["39.4", "37.0", "38.5"],
      ["36.9", "38.1", "37.2"],
      ["38.8", "37.5", "36.6"],
    ] as const);
    const O = Q.parse(old);
    const R1 = Q.parse(first);
    const R2 = Q.parse(second);
    const rose = R1.cmp(O) > 0;
    const shows = rose ? R1 : O;
    const over = shows.sub(R2);
    return quantityProblem({
      prompt: t(
        `A clinical thermometer shows $${deg(O)}$. Without shaking it down, a nurse uses it on a patient whose temperature is $${deg(R1)}$, and then, still without shaking it, on a second patient whose temperature is $${deg(R2)}$. By how much is its reading for the second patient higher than that patient's temperature?`,
        `一支体温计的示数是 $${deg(O)}$。护士没有甩就用它给一位体温为 $${deg(R1)}$ 的病人测体温，接着仍没有甩，又给第二位体温为 $${deg(R2)}$ 的病人测体温。它给第二位病人测出的示数比这位病人的体温高多少？`,
      ),
      answer: over,
      unit: "°C",
      mistakes: [
        {
          value: 0,
          why: t(
            "The mercury above the constriction cannot fall back: an unshaken thermometer never goes down to a cooler patient's temperature.",
            "缩口上方的水银不能退回：没甩过的体温计示数不会降到体温较低的病人的体温。",
          ),
        },
        rose
          ? {
              value: O.sub(R2),
              why: t(
                "The first patient was warmer than the old reading, so the mercury rose past it.",
                "第一位病人的体温比原示数高，水银已经上升超过了原示数。",
              ),
            }
          : {
              value: R1.sub(R2),
              why: t(
                "The first patient was cooler than the old reading, so the thermometer still showed the old reading.",
                "第一位病人的体温比原示数低，体温计仍显示原示数。",
              ),
            },
      ],
      solution: withCheck(
        t(
          `${
            rose
              ? `The first patient's $${deg(R1)}$ is above the old $${deg(O)}$, so the mercury rises to $${deg(R1)}$.`
              : `The first patient's $${deg(R1)}$ is below the old $${deg(O)}$. The mercury cannot fall back through the constriction, so it still shows $${deg(O)}$.`
          } The second patient's $${deg(R2)}$ is below that, so it keeps showing $${deg(shows)}$, which is too high by

$$${show(shows)} - ${show(R2)} = ${deg(over)}.$$`,
          `${
            rose
              ? `第一位病人的体温 $${deg(R1)}$ 高于原示数 $${deg(O)}$，水银上升到 $${deg(R1)}$。`
              : `第一位病人的体温 $${deg(R1)}$ 低于原示数 $${deg(O)}$。水银不能通过缩口退回，所以示数仍为 $${deg(O)}$。`
          }第二位病人的体温 $${deg(R2)}$ 低于这个示数，示数仍为 $${deg(shows)}$，比实际体温高

$$${show(shows)} - ${show(R2)} = ${deg(over)}.$$`,
        ),
        t(
          "An unshaken thermometer shows the highest temperature it has reached since it was last shaken down. ✓",
          "没甩过的体温计显示的是上次甩过以后达到过的最高温度。✓",
        ),
      ),
    });
  },
};

/** temperatureAndThermometers teaches the Celsius scale, reading and using thermometers, and the clinical thermometer. */
export const temperatureAndThermometers: TopicDef = {
  id: "temperature-and-thermometers",
  title: t("Temperature and Thermometers", "温度"),
  summary: t(
    "Read a liquid thermometer above and below zero, use it correctly, and read a clinical thermometer that has not been shaken down.",
    "读出零上和零下的温度计示数，正确使用温度计，并判断没甩过的体温计的示数。",
  ),
  strand: "thermal",
  prerequisites: [],
  encompasses: [],
  intro: t(
    `"Hot" and "cold" are not reliable: put one hand in cold water and the other in hot, then both in lukewarm water, and the two hands disagree. To say how hot something is we need a number, its **temperature**, and an instrument to measure it, a **thermometer**.

Most thermometers use a liquid that expands as it warms. On the Celsius scale melting ice is $0\\ {}^{\\circ}\\mathrm{C}$ and boiling water $100\\ {}^{\\circ}\\mathrm{C}$; a winter night can be well below zero.

In this lesson we read thermometers, use them correctly, and see why a doctor's thermometer must be shaken.`,
    `"冷"和"热"并不可靠：一只手放进冷水，另一只手放进热水，再同时放进温水，两只手的感觉不一样。要说明物体有多热，需要一个数，即**温度**，还需要测量它的仪器，即**温度计**。

常用温度计利用液体的热胀冷缩。摄氏温度规定冰水混合物为 $0\\ {}^{\\circ}\\mathrm{C}$，沸水为 $100\\ {}^{\\circ}\\mathrm{C}$；冬天的夜晚可能远低于零度。

这节课学习温度计的读数和使用，并了解体温计为什么要甩。`,
  ),
  knowledgePoints: [readingThermometer, usingThermometer, clinical],
};

// Melting and solidifying

const solidCats = {
  crystal: {
    name: t("a crystal, with a definite melting point", "晶体，有确定的熔点"),
    not: t(
      "A crystal melts at one definite temperature, which stays constant while it melts.",
      "晶体在确定的温度熔化，熔化时温度保持不变。",
    ),
  },
  amorphous: {
    name: t("an amorphous solid, with no definite melting point", "非晶体，没有确定的熔点"),
    not: t("An amorphous solid softens gradually as its temperature keeps rising.", "非晶体受热逐渐变软，温度不断升高。"),
  },
} as const;

const solidCases: readonly Case<keyof typeof solidCats>[] = [
  {
    q: t("Ice: which kind of solid is it?", "冰属于哪类固体？"),
    k: "crystal",
    reason: t(
      "Ice melts at $0\\ {}^{\\circ}\\mathrm{C}$ and stays there while melting: **a crystal**.",
      "冰在 $0\\ {}^{\\circ}\\mathrm{C}$ 熔化，熔化时温度不变：**晶体**。",
    ),
  },
  {
    q: t("Paraffin wax: which kind of solid is it?", "石蜡属于哪类固体？"),
    k: "amorphous",
    reason: t("Wax softens gradually as it warms: **an amorphous solid**.", "石蜡受热逐渐变软：**非晶体**。"),
  },
  {
    q: t("Hypo (sodium thiosulfate), which melts at 48 °C: which kind of solid is it?", "海波（熔点 48 ℃）属于哪类固体？"),
    k: "crystal",
    reason: t("It has a definite melting point: **a crystal**.", "它有确定的熔点：**晶体**。"),
  },
  {
    q: t("Glass: which kind of solid is it?", "玻璃属于哪类固体？"),
    k: "amorphous",
    reason: t("Glass softens slowly in a flame before it flows: **an amorphous solid**.", "玻璃在火焰中慢慢变软后才流动：**非晶体**。"),
  },
  {
    q: t("Table salt: which kind of solid is it?", "食盐属于哪类固体？"),
    k: "crystal",
    reason: t("Salt is made of crystals with a definite melting point: **a crystal**.", "食盐由有确定熔点的晶粒组成：**晶体**。"),
  },
  {
    q: t("Rosin, used on violin bows: which kind of solid is it?", "松香属于哪类固体？"),
    k: "amorphous",
    reason: t("Rosin softens gradually: **an amorphous solid**.", "松香受热逐渐变软：**非晶体**。"),
  },
  {
    q: t("Copper: which kind of solid is it?", "铜属于哪类固体？"),
    k: "crystal",
    reason: t("Metals melt at definite temperatures: **a crystal**.", "金属在确定的温度熔化：**晶体**。"),
  },
  {
    q: t("Asphalt on a road, which grows soft on a hot day: which kind of solid is it?", "夏天会变软的路面沥青属于哪类固体？"),
    k: "amorphous",
    reason: t("It softens over a range of temperatures: **an amorphous solid**.", "它在一段温度范围内逐渐变软：**非晶体**。"),
  },
  {
    q: t("Naphthalene, which melts at 80 °C: which kind of solid is it?", "萘（熔点 80 ℃）属于哪类固体？"),
    k: "crystal",
    reason: t("A definite melting point: **a crystal**.", "有确定的熔点：**晶体**。"),
  },
  {
    q: t("Beeswax: which kind of solid is it?", "蜂蜡属于哪类固体？"),
    k: "amorphous",
    reason: t("It softens gradually: **an amorphous solid**.", "它逐渐变软：**非晶体**。"),
  },
  {
    q: t("A solid whose temperature stays constant while it melts: which kind is it?", "熔化时温度保持不变的固体属于哪一类？"),
    k: "crystal",
    reason: t(
      "A constant temperature during melting is the melting point of **a crystal**.",
      "熔化时温度不变，这个温度就是**晶体**的熔点。",
    ),
  },
  {
    q: t("A solid whose temperature keeps rising while it melts: which kind is it?", "熔化时温度不断升高的固体属于哪一类？"),
    k: "amorphous",
    reason: t("No constant melting temperature: **an amorphous solid**.", "没有确定的熔化温度：**非晶体**。"),
  },
];

const crystalOrAmorphous: KnowledgePointDef = {
  id: "crystal-or-amorphous",
  title: t("Crystal or amorphous", "晶体和非晶体"),
  explanation: t(
    `A change from solid to liquid is **melting**; from liquid to solid, **solidifying**. Solids are of two kinds.

- A **crystal**, such as ice, salt, hypo, naphthalene or a metal, melts at one definite temperature, its **melting point**, and its temperature stays at the melting point until it has all melted. A crystal's liquid solidifies at the same temperature, its **freezing point**.
- An **amorphous solid**, such as wax, glass, rosin or asphalt, has no melting point: it softens gradually while its temperature keeps rising.

> **Watch out.** Looking hard or shiny does not make a solid a crystal; glass is amorphous. What decides it is whether the temperature stays constant while it melts.`,
    `物质从固态变成液态叫做**熔化**，从液态变成固态叫做**凝固**。固体分为两类。

- **晶体**，如冰、食盐、海波、萘和各种金属，在确定的温度熔化，这个温度叫做**熔点**；在全部熔化之前，温度保持在熔点不变。同种晶体的熔点和**凝固点**相同。
- **非晶体**，如石蜡、玻璃、松香和沥青，没有熔点：受热时逐渐变软，温度不断升高。

> **注意。** 坚硬或透明发亮并不说明是晶体，玻璃就是非晶体。判断的依据是熔化时温度是否保持不变。`,
  ),
  generate: (rng) =>
    classify(rng, solidCats, solidCases, t("Ask whether the solid melts at one fixed temperature.", "看它是否在确定的温度熔化。")),
};

/** Substance is a crystal with its name and melting point, and the temperatures its curves start and end at. */
interface Substance {
  readonly name: Text;
  readonly mp: number;
  readonly low: number;
  readonly high: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly yStep: number;
  readonly yLabelEvery: number;
}

const crystals: readonly Substance[] = [
  { name: t("ice", "冰"), mp: 0, low: -10, high: 10, yMin: -20, yMax: 20, yStep: 5, yLabelEvery: 2 },
  { name: t("hypo", "海波"), mp: 48, low: 30, high: 60, yMin: 20, yMax: 70, yStep: 2, yLabelEvery: 5 },
  { name: t("naphthalene", "萘"), mp: 80, low: 60, high: 95, yMin: 50, yMax: 100, yStep: 5, yLabelEvery: 2 },
];

type Phase = "solid" | "both" | "liquid";

const phaseText: Record<Phase, Text> = {
  solid: t("solid only", "固态"),
  both: t("solid and liquid together", "固液共存"),
  liquid: t("liquid only", "液态"),
};

const meltingCurve: KnowledgePointDef = {
  id: "reading-a-melting-curve",
  title: t("Reading a melting curve", "读熔化和凝固图像"),
  explanation: t(
    `Heating a crystal steadily and plotting its temperature against time gives a curve with three parts:

1. a rising part: the **solid** warms up;
2. a **flat** part at the melting point: the substance is **solid and liquid together**, absorbing heat while its temperature stays constant;
3. a rising part again: the **liquid** warms up.

The length of the flat part is the time melting takes. Cooling the liquid gives the same curve the other way: falling, a flat part at the freezing point while it solidifies, falling again. An amorphous solid's curve has no flat part.

> **Watch out.** At the start and at the end of the flat part the substance is at the melting point but in a different state: at its start it has only just begun to melt, at its end it has only just melted.`,
    `给晶体均匀加热，画出温度随时间变化的图像，可以分为三段：

1. 上升段：**固态**物质升温；
2. 熔点处的**水平**段：**固液共存**，物质吸热，温度保持不变；
3. 再次上升段：**液态**物质升温。

水平段的长度就是熔化所用的时间。让液体冷却，得到相反的图像：下降，在凝固点处保持水平（凝固过程），再下降。非晶体的图像没有水平段。

> **注意。** 水平段的起点和终点温度都是熔点，但状态不同：起点刚开始熔化，终点刚好全部熔化。`,
  ),
  generate(rng) {
    const s = rng.cycle(crystals);
    const cooling = rng.cycle([false, true, false]);
    const a = rng.cycle([2, 3, 4]);
    const d = rng.cycle([3, 4, 5, 6, 5]);
    const end = a + d + 3;
    const startT = cooling ? s.high : s.low;
    const endT = cooling ? s.low : s.high;
    const points = [
      [0, startT],
      [a, s.mp],
      [a + d, s.mp],
      [end, endT],
    ] as const;
    const svg = graph(
      {
        xMax: end + 1,
        xStep: 1,
        yMin: s.yMin,
        yMax: s.yMax,
        yStep: s.yStep,
        xName: "t/min",
        yName: "θ/°C",
        xLabelEvery: 2,
        yLabelEvery: s.yLabelEvery,
      },
      [{ kind: "line", points: points.map(([x, y]) => [x, y] as const), accent: true }],
    );
    const figure = fig(
      svg,
      `The temperature of ${s.name.en} against time as it is ${cooling ? "cooled" : "heated"}: it ${cooling ? "falls" : "rises"} to ${s.mp} °C at ${a} min, stays level until ${a + d} min, then ${cooling ? "falls" : "rises"} again.`,
      `${s.name["zh-CN"]}${cooling ? "冷却" : "加热"}时温度随时间变化的图像：${a} min 时${cooling ? "降" : "升"}到 ${s.mp} ℃，保持不变到 ${a + d} min，然后继续${cooling ? "下降" : "上升"}。`,
    );
    const mode = rng.cycle(["point", "time", "state", "state"] as const);
    const change = cooling ? t("solidifying", "凝固") : t("melting", "熔化");
    const what = cooling ? t("liquid", "液态") : t("solid", "固态");
    if (mode === "point") {
      return {
        ...quantityProblem({
          prompt: t(
            `The figure shows the temperature of ${what.en} ${s.name.en} as it is ${cooling ? "cooled" : "heated"} steadily. What is its ${cooling ? "freezing" : "melting"} point?`,
            `图中是${what["zh-CN"]}${s.name["zh-CN"]}被均匀${cooling ? "冷却" : "加热"}时温度随时间变化的图像。它的${cooling ? "凝固点" : "熔点"}是多少？`,
          ),
          answer: Q.of(s.mp),
          unit: "°C",
          mistakes: [
            {
              value: Q.of(endT),
              why: t(
                `That is the temperature at the end; the ${cooling ? "freezing" : "melting"} point is where the curve is level.`,
                `这是最后的温度；${cooling ? "凝固点" : "熔点"}是图像水平段对应的温度。`,
              ),
            },
            {
              value: Q.of(startT),
              why: t("That is the starting temperature, not where the curve stays level.", "这是开始时的温度，不是水平段的温度。"),
            },
          ].filter((m) => !m.value.eq(Q.of(s.mp))),
          solution: withCheck(
            t(
              `While it is ${change.en} the temperature of a crystal stays constant: the level part of the curve is at $${deg(s.mp)}$, so that is the ${cooling ? "freezing" : "melting"} point.`,
              `晶体${change["zh-CN"]}时温度保持不变：图像的水平段在 $${deg(s.mp)}$，所以${cooling ? "凝固点" : "熔点"}是 $${deg(s.mp)}$。`,
            ),
            t(
              `The ${cooling ? "freezing" : "melting"} point of ${s.name.en} is indeed ${s.mp} °C. ✓`,
              `${s.name["zh-CN"]}的${cooling ? "凝固点" : "熔点"}确实是 ${s.mp} ℃。✓`,
            ),
          ),
        }),
        figure,
      };
    }
    if (mode === "time") {
      return {
        ...quantityProblem({
          prompt: t(
            `The figure shows the temperature of ${what.en} ${s.name.en} as it is ${cooling ? "cooled" : "heated"} steadily. How long does the ${change.en} take?`,
            `图中是${what["zh-CN"]}${s.name["zh-CN"]}被均匀${cooling ? "冷却" : "加热"}时温度随时间变化的图像。${change["zh-CN"]}过程持续了多长时间？`,
          ),
          answer: Q.of(d),
          unit: "min",
          mistakes: [
            {
              value: Q.of(a + d),
              why: t(
                "The process starts where the level part begins, not at time zero.",
                "这个过程从水平段的起点开始，而不是从 0 时刻开始。",
              ),
            },
            {
              value: Q.of(a),
              why: t("That is the time before it began; the process is the level part.", "这是开始前所用的时间；这个过程对应水平段。"),
            },
          ],
          solution: withCheck(
            t(
              `The ${change.en} is the level part, from $${a}\\ \\mathrm{min}$ to $${a + d}\\ \\mathrm{min}$: it takes $${a + d} - ${a} = ${d}\\ \\mathrm{min}$.`,
              `${change["zh-CN"]}过程对应水平段，从 $${a}\\ \\mathrm{min}$ 到 $${a + d}\\ \\mathrm{min}$：持续 $${a + d} - ${a} = ${d}\\ \\mathrm{min}$。`,
            ),
            t("At both ends of that part the temperature is the same, as it should be. ✓", "这一段两端的温度相同，符合规律。✓"),
          ),
        }),
        figure,
      };
    }
    const at = rng.cycle([Math.max(1, a - 1), a + Math.floor(d / 2), a + d + 2, a + 1, end - 1]);
    const phase: Phase = at < a ? (cooling ? "liquid" : "solid") : at < a + d ? "both" : cooling ? "solid" : "liquid";
    const keys: Phase[] = ["solid", "both", "liquid"];
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `The figure shows the temperature of ${what.en} ${s.name.en} as it is ${cooling ? "cooled" : "heated"} steadily. What state is it in at $${at}\\ \\mathrm{min}$?`,
          `图中是${what["zh-CN"]}${s.name["zh-CN"]}被均匀${cooling ? "冷却" : "加热"}时温度随时间变化的图像。第 $${at}\\ \\mathrm{min}$ 时它处于什么状态？`,
        ),
        correct: phaseText[phase],
        wrong: keys
          .filter((k) => k !== phase)
          .map((k) => ({
            text: phaseText[k],
            why:
              k === "both"
                ? t(
                    `It is solid and liquid together only on the level part, from ${a} to ${a + d} min.`,
                    `只有在水平段，即 ${a}～${a + d} min，才是固液共存。`,
                  )
                : t(
                    `It is ${k === "solid" ? "solid" : "liquid"} only on the part of the curve ${(k === "solid") !== cooling ? "before" : "after"} the level part.`,
                    `只有在水平段${(k === "solid") !== cooling ? "之前" : "之后"}才是${k === "solid" ? "固态" : "液态"}。`,
                  ),
          })),
        order: keys.map((k) => phaseText[k]),
        solution: withCheck(
          t(
            `The level part runs from $${a}$ to $${a + d}\\ \\mathrm{min}$. At $${at}\\ \\mathrm{min}$ the curve is ${phase === "both" ? "on the level part, so it is" : at < a ? "on the first part, before the level part, so it is" : "on the last part, after the level part, so it is"} **${phaseText[phase].en}**.`,
            `水平段从 $${a}$ 到 $${a + d}\\ \\mathrm{min}$。第 $${at}\\ \\mathrm{min}$ 时，图像${phase === "both" ? "在水平段上，所以是" : at < a ? "在水平段之前，所以是" : "在水平段之后，所以是"}**${phaseText[phase]["zh-CN"]}**。`,
          ),
          t(
            `${cooling ? "Cooling goes from liquid to solid" : "Heating goes from solid to liquid"}, with both together on the level part. ✓`,
            `${cooling ? "冷却时从液态变为固态" : "加热时从固态变为液态"}，水平段固液共存。✓`,
          ),
        ),
      }),
      figure,
    };
  },
};

const meltingFacts: readonly Situation[] = [
  {
    q: t("Ice at 0 °C is put in a room at exactly 0 °C. Does it melt?", "把 0 ℃ 的冰放在恰好 0 ℃ 的房间里，冰会熔化吗？"),
    a: t("No: it reaches the melting point but cannot absorb heat", "不会：达到了熔点，但不能继续吸热"),
    wrong: [
      {
        text: t("Yes, because it is at its melting point", "会，因为达到了熔点"),
        why: t("Melting also needs heat to flow in, and there is no temperature difference.", "熔化还需要吸热，而这里没有温度差。"),
      },
      { text: t("It freezes harder", "会冻得更硬"), why: t("It cannot give out heat either.", "它也不能放热。") },
    ],
    reason: t(
      "A crystal melts only when it is at its melting point **and** keeps absorbing heat. With no temperature difference no heat flows: **no**.",
      "晶体熔化的条件是达到熔点**并且**继续吸热。没有温度差就没有热传递：**不会**。",
    ),
  },
  {
    q: t("Why is tin melted in an iron pot, never iron in a tin pot?", "为什么可以用铁锅熔化锡，却不能用锡锅熔化铁？"),
    a: t("Iron's melting point is much higher than tin's", "铁的熔点比锡高得多"),
    wrong: [
      { text: t("Iron is heavier than tin", "铁比锡重"), why: t("What matters is which melts first.", "关键是哪个先熔化。") },
      {
        text: t("Tin is a better conductor of heat", "锡的导热性更好"),
        why: t("A tin pot would melt long before the iron did.", "锡锅会在铁熔化前很久就熔化了。"),
      },
    ],
    reason: t(
      "Tin melts at about 232 °C, iron at about 1535 °C: **iron's melting point is much higher than tin's**.",
      "锡的熔点约 232 ℃，铁约 1535 ℃：**铁的熔点比锡高得多**。",
    ),
  },
  {
    q: t("Why are lamp filaments made of tungsten?", "为什么灯丝用钨制成？"),
    a: t("Tungsten has a very high melting point", "钨的熔点很高"),
    wrong: [
      {
        text: t("Tungsten melts easily and glows", "钨容易熔化而发光"),
        why: t("A filament must stay solid while white-hot.", "灯丝在白炽时必须保持固态。"),
      },
      { text: t("Tungsten is an amorphous solid", "钨是非晶体"), why: t("Tungsten is a metal, a crystal.", "钨是金属，是晶体。") },
    ],
    reason: t(
      "A glowing filament is above 2000 °C, so **tungsten has a very high melting point** (about 3410 °C) and stays solid.",
      "发光的灯丝温度在 2000 ℃ 以上，**钨的熔点很高**（约 3410 ℃），不会熔化。",
    ),
  },
  {
    q: t("Is the melting point of a crystal the same as its freezing point?", "同种晶体的熔点和凝固点相同吗？"),
    a: t("Yes", "相同"),
    wrong: [
      {
        text: t("No, the freezing point is lower", "不同，凝固点更低"),
        why: t("Water freezes at 0 °C, and ice melts at 0 °C.", "水在 0 ℃ 凝固，冰在 0 ℃ 熔化。"),
      },
      {
        text: t("No, the freezing point is higher", "不同，凝固点更高"),
        why: t("The same substance melts and freezes at one temperature.", "同种物质在同一温度熔化和凝固。"),
      },
    ],
    reason: t(
      "Melting and freezing happen at one temperature for a given crystal: **yes**.",
      "同种晶体的熔化和凝固在同一温度进行：**相同**。",
    ),
  },
  {
    q: t("While a crystal melts, what happens to its temperature and its heat?", "晶体熔化过程中，温度和吸放热情况怎样？"),
    a: t("It keeps absorbing heat while its temperature stays the same", "持续吸热，温度保持不变"),
    wrong: [
      {
        text: t("It absorbs no heat, so its temperature stays the same", "不吸热，所以温度不变"),
        why: t("Take the flame away and the melting stops: it needs heat.", "移走火焰，熔化就停止：它需要吸热。"),
      },
      {
        text: t("It absorbs heat and its temperature rises", "吸热，温度升高"),
        why: t("That is an amorphous solid; a crystal stays at its melting point.", "那是非晶体；晶体保持在熔点。"),
      },
    ],
    reason: t(
      "The heat goes into changing the state, not the temperature: **it keeps absorbing heat while its temperature stays the same**.",
      "吸收的热用来改变状态而不是温度：**持续吸热，温度保持不变**。",
    ),
  },
  {
    q: t(
      "In the experiment, why is the test tube of hypo heated in a beaker of water rather than over the flame directly?",
      "实验中为什么把装海波的试管放在盛水的烧杯中加热，而不是直接用火焰加热？",
    ),
    a: t("To heat it evenly and slowly", "使海波受热均匀，温度上升缓慢"),
    wrong: [
      {
        text: t("To make it melt faster", "使它熔化得更快"),
        why: t("The water bath slows the heating, so it can be watched.", "水浴使加热变慢，便于观察。"),
      },
      {
        text: t("To keep it below its melting point", "使它保持在熔点以下"),
        why: t("The water reaches above 48 °C, so the hypo does melt.", "水温可以超过 48 ℃，海波会熔化。"),
      },
    ],
    reason: t(
      "A water bath heats the tube **evenly and slowly**, so the temperature can be read and the level part seen.",
      "水浴法使试管**受热均匀，温度上升缓慢**，便于读数和观察水平段。",
    ),
  },
  {
    q: t(
      "Molten iron is poured into a mould and becomes a solid casting. What happens to its heat?",
      "铁水倒入模具铸成铁件。这个过程中铁吸热还是放热？",
    ),
    a: t("It gives out heat as it solidifies", "凝固放热"),
    wrong: [
      {
        text: t("It absorbs heat as it solidifies", "凝固吸热"),
        why: t("Solidifying is the reverse of melting, so it gives out heat.", "凝固与熔化相反，是放热的。"),
      },
      {
        text: t("No heat is involved", "既不吸热也不放热"),
        why: t("Every change of state involves heat.", "每种物态变化都伴随吸热或放热。"),
      },
    ],
    reason: t("Melting absorbs heat, so its reverse, solidifying, **gives out heat**.", "熔化吸热，它的逆过程凝固就**放热**。"),
  },
  {
    q: t("Farmers put tubs of water in a vegetable cellar on freezing nights. Why?", "北方冬天菜窖里常放几桶水，为什么？"),
    a: t("As the water freezes it gives out heat, keeping the vegetables from freezing", "水凝固时放热，使菜不被冻坏"),
    wrong: [
      {
        text: t("The water absorbs the cold", "水能吸收寒冷"),
        why: t("There is no such thing as absorbing cold; freezing water gives out heat.", '没有"吸收寒冷"这回事；水凝固时放热。'),
      },
      {
        text: t("To keep the air moist", "为了保持空气湿润"),
        why: t("The purpose is warmth, from the heat given out on freezing.", "目的是保暖，靠的是凝固放出的热。"),
      },
    ],
    reason: t(
      "Freezing gives out heat: **as the water freezes it gives out heat, keeping the vegetables from freezing**.",
      "凝固放热：**水凝固时放热，使菜不被冻坏**。",
    ),
  },
  {
    q: t(
      "A drink full of ice cubes stays at about 0 °C for a long time on a warm day. Why?",
      "热天里，加满冰块的饮料能长时间保持在 0 ℃ 左右。为什么？",
    ),
    a: t("Melting ice absorbs heat while staying at 0 °C", "冰熔化时吸热而温度保持 0 ℃"),
    wrong: [
      {
        text: t("Ice gives out cold", "冰能放出冷"),
        why: t("Ice absorbs heat as it melts; there is no 'cold' to give out.", '冰熔化时吸热，并不放出"冷"。'),
      },
      {
        text: t("The drink stops conducting heat", "饮料不再传热"),
        why: t("Heat keeps flowing in, and the melting ice absorbs it.", "热量一直流入，被熔化的冰吸收了。"),
      },
    ],
    reason: t(
      "Heat flowing in goes into melting the ice, not warming the drink: **melting ice absorbs heat while staying at 0 °C**.",
      "流入的热用来熔化冰，而不是使饮料升温：**冰熔化时吸热而温度保持 0 ℃**。",
    ),
  },
  {
    q: t(
      "A mixture of ice and water stands outdoors at −5 °C. What happens while both remain?",
      "冰水混合物放在 −5 ℃ 的室外，在冰和水共存时会怎样？",
    ),
    a: t("The water freezes while the temperature stays at 0 °C", "水逐渐凝固，温度保持 0 ℃"),
    wrong: [
      {
        text: t("The temperature falls to −5 °C at once", "温度立刻降到 −5 ℃"),
        why: t("While water and ice are both present the temperature is the freezing point.", "冰水共存时温度是凝固点。"),
      },
      {
        text: t("The ice melts", "冰熔化"),
        why: t("The surroundings are colder, so heat flows out and the water freezes.", "周围更冷，热量流出，水会凝固。"),
      },
    ],
    reason: t(
      "Heat flows out into the colder air: **the water freezes while the temperature stays at 0 °C**, until all of it is ice.",
      "热量流向更冷的空气：**水逐渐凝固，温度保持 0 ℃**，直到全部结冰。",
    ),
  },
];

const meltingFactsKp: KnowledgePointDef = {
  id: "melting-absorbs-solidifying-releases",
  title: t("Heat in melting and solidifying", "熔化吸热，凝固放热"),
  explanation: t(
    `A crystal melts only when two conditions hold: it is **at its melting point**, and it **keeps absorbing heat**. While melting, its temperature stays at the melting point. Solidifying is the reverse: a liquid crystal solidifies at its freezing point, equal to its melting point, while it **gives out heat**.

These facts explain why ice keeps a drink cold, why water in a cellar protects vegetables, and why a metal of high melting point is chosen for a pot or a lamp filament.

> **Watch out.** Reaching the melting point is not enough: with no temperature difference no heat flows, and nothing melts.`,
    `晶体熔化需要两个条件：**达到熔点**，并且**继续吸热**。熔化过程中温度保持在熔点。凝固是熔化的逆过程：液态晶体在凝固点（与熔点相同）凝固，同时**放热**。

这些规律解释了冰块为什么能使饮料保持低温、菜窖里的水为什么能防止菜被冻坏，以及为什么用熔点高的金属做锅和灯丝。

> **注意。** 只达到熔点还不够：没有温度差就没有热传递，物质不会熔化。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      meltingFacts,
      t(
        "Melting absorbs heat at the melting point; solidifying gives it out at the same temperature.",
        "晶体在熔点吸热熔化，在同一温度放热凝固。",
      ),
    ),
};

/** meltingAndSolidifying teaches melting and solidifying, crystals and amorphous solids, and melting curves. */
export const meltingAndSolidifying: TopicDef = {
  id: "melting-and-solidifying",
  title: t("Melting and Solidifying", "熔化和凝固"),
  summary: t(
    "Tell crystals from amorphous solids, read melting and solidifying curves, and use the heat absorbed in melting and given out in solidifying.",
    "区分晶体和非晶体，读熔化和凝固图像，并运用熔化吸热、凝固放热。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-and-thermometers"],
  encompasses: [{ topic: "temperature-and-thermometers", weight: 0.2 }],
  intro: t(
    `An ice cube in a warm room melts; water in a freezer turns to ice; molten iron poured into a mould sets into a casting. Changes between **solid** and **liquid** are everywhere.

Heat a crystal such as ice steadily and something surprising happens: while it melts, its temperature does not rise at all, though it keeps absorbing heat. Wax and glass behave differently, softening gradually.

In this lesson we tell the two kinds of solid apart, read their temperature–time curves, and see where the heat goes.`,
    `冰块在温暖的房间里熔化，冰箱里的水结成冰，铁水倒进模具凝固成铸件。**固态**和**液态**之间的变化随处可见。

均匀加热冰这样的晶体，会发现奇怪的现象：熔化时它一直在吸热，温度却一点也不升高。石蜡和玻璃则不同，它们是逐渐变软的。

这节课区分两类固体，读它们的温度–时间图像，并了解热到哪里去了。`,
  ),
  knowledgePoints: [crystalOrAmorphous, meltingCurve, meltingFactsKp],
};

// Evaporation and boiling

const factorCats = {
  temperature: {
    name: t("the temperature of the liquid", "液体的温度"),
    not: t("Warming the liquid, by sun or heater, changes its temperature.", "用阳光或加热器使液体变暖，改变的是液体的温度。"),
  },
  area: {
    name: t("the area of its surface", "液体的表面积"),
    not: t("Spreading the liquid out or gathering it up changes its surface area.", "把液体摊开或聚拢，改变的是表面积。"),
  },
  air: {
    name: t("the flow of air over its surface", "液体表面上方空气的流动"),
    not: t("Wind, fanning or a cover changes the flow of air over the surface.", "风、扇风或遮盖改变的是表面上方空气的流动。"),
  },
} as const;

const factorCases: readonly Case<keyof typeof factorCats>[] = [
  {
    q: t(
      "Wet clothes are hung in the sun rather than the shade to dry faster. Which factor of evaporation is used?",
      "湿衣服晾在阳光下比晾在阴凉处干得快。利用了影响蒸发的哪个因素？",
    ),
    k: "temperature",
    reason: t("The sun warms the water: **the temperature of the liquid**.", "阳光使水温升高：**液体的温度**。"),
  },
  {
    q: t(
      "Wet grain is spread out thinly on the ground to dry. Which factor of evaporation is used?",
      "把湿粮食摊开晾晒。利用了影响蒸发的哪个因素？",
    ),
    k: "area",
    reason: t("Spreading increases **the area of its surface**.", "摊开增大了**液体的表面积**。"),
  },
  {
    q: t("Washing is hung where the wind blows. Which factor of evaporation is used?", "把衣服晾在通风的地方。利用了影响蒸发的哪个因素？"),
    k: "air",
    reason: t("The wind carries vapour away: **the flow of air over its surface**.", "风把水蒸气带走：**液体表面上方空气的流动**。"),
  },
  {
    q: t(
      "A puddle on a road is swept out flat with a broom so it dries sooner. Which factor of evaporation is used?",
      "用扫帚把路面上的积水扫开，使它干得更快。利用了影响蒸发的哪个因素？",
    ),
    k: "area",
    reason: t("Sweeping it out increases **the area of its surface**.", "扫开增大了**液体的表面积**。"),
  },
  {
    q: t(
      "Fruit and vegetables are wrapped in plastic film to keep them fresh. Which factor of evaporation is used to slow it?",
      "把蔬菜水果用保鲜膜包起来保鲜。利用了影响蒸发的哪个因素来减慢蒸发？",
    ),
    k: "air",
    reason: t(
      "The film stops air flowing over them: **the flow of air over its surface**.",
      "保鲜膜阻止了空气流动：**液体表面上方空气的流动**。",
    ),
  },
  {
    q: t(
      "Vegetables are kept in the fridge to stay fresh longer. Which factor of evaporation is used to slow it?",
      "把蔬菜放进冰箱保鲜。利用了影响蒸发的哪个因素来减慢蒸发？",
    ),
    k: "temperature",
    reason: t("Cold slows evaporation: **the temperature of the liquid**.", "低温使蒸发变慢：**液体的温度**。"),
  },
  {
    q: t(
      "You fan a freshly written page to dry the ink. Which factor of evaporation is used?",
      "用扇子扇刚写好的字使墨水快干。利用了影响蒸发的哪个因素？",
    ),
    k: "air",
    reason: t(
      "Fanning moves air over the ink: **the flow of air over its surface**.",
      "扇风使墨水上方的空气流动：**液体表面上方空气的流动**。",
    ),
  },
  {
    q: t(
      "Wet hands are held under the warm air of a dryer that blows straight down without moving much air. Which factor mainly speeds the drying?",
      "把湿手放在只吹热气、风很小的烘手器下烘干。主要利用了影响蒸发的哪个因素？",
    ),
    k: "temperature",
    reason: t("It mainly warms the water: **the temperature of the liquid**.", "它主要使水温升高：**液体的温度**。"),
  },
  {
    q: t(
      "Seedlings are covered with plastic film after planting to keep the soil moist. Which factor of evaporation is used to slow it?",
      "移栽秧苗后用塑料薄膜覆盖，保持土壤湿润。利用了影响蒸发的哪个因素来减慢蒸发？",
    ),
    k: "air",
    reason: t(
      "The film keeps air from flowing over the soil: **the flow of air over its surface**.",
      "薄膜阻挡了空气流动：**液体表面上方空气的流动**。",
    ),
  },
  {
    q: t(
      "Water spilled on a table dries faster when wiped out into a thin layer. Which factor of evaporation is used?",
      "洒在桌上的水抹开后干得更快。利用了影响蒸发的哪个因素？",
    ),
    k: "area",
    reason: t("Wiping it thin increases **the area of its surface**.", "抹开增大了**液体的表面积**。"),
  },
  {
    q: t(
      "Fields are watered by drip pipes laid under the soil to save water. Which factor of evaporation is used to slow it?",
      "用埋在地下的滴灌管浇地以节约用水。利用了影响蒸发的哪个因素来减慢蒸发？",
    ),
    k: "area",
    reason: t(
      "Little water lies open at the surface: it reduces **the area of its surface**.",
      "暴露在地表的水很少：减小了**液体的表面积**。",
    ),
  },
  {
    q: t(
      "A bottle of perfume is closed with its cap after use. Which factor of evaporation is used to slow it?",
      "香水用完后盖上瓶盖。利用了影响蒸发的哪个因素来减慢蒸发？",
    ),
    k: "air",
    reason: t(
      "The cap stops air flowing over the perfume: **the flow of air over its surface**.",
      "瓶盖阻止了空气流动：**液体表面上方空气的流动**。",
    ),
  },
];

const evaporationFactors: KnowledgePointDef = {
  id: "what-speeds-evaporation",
  title: t("What speeds evaporation", "影响蒸发快慢的因素"),
  explanation: t(
    `A change from liquid to gas is **vaporization**. It happens in two ways: **evaporation**, at the surface only and at any temperature, and **boiling**. Evaporation is faster when:

- the **temperature** of the liquid is higher;
- the **area** of its surface is larger;
- **air flows** faster over its surface.

Evaporation absorbs heat, so it **cools**: sweat cools the body, and alcohol on the skin feels cold.

> **Watch out.** To slow evaporation, do the opposite: cool it, cover it or gather it up. A cover works by stopping the air flowing over the surface.`,
    `物质从液态变成气态叫做**汽化**。汽化有两种方式：**蒸发**和**沸腾**。蒸发只在液体表面发生，在任何温度下都能进行。蒸发加快的条件：

- 液体的**温度**越高；
- 液体的**表面积**越大；
- 液体表面上方的**空气流动**越快。

蒸发吸热，有**致冷**作用：出汗使身体降温，皮肤上擦酒精会感到凉。

> **注意。** 要减慢蒸发就反过来：降温、遮盖或聚拢。遮盖是通过阻止液面上方空气流动起作用的。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      factorCats,
      factorCases,
      t(
        "Ask whether the change warms the liquid, spreads it out, or moves the air over it.",
        "看它是改变了液体温度、表面积，还是液面上方空气的流动。",
      ),
    ),
};

const boilingCurve: KnowledgePointDef = {
  id: "reading-a-boiling-curve",
  title: t("Reading a boiling curve", "读沸腾图像"),
  explanation: t(
    `**Boiling** is vaporization throughout the liquid, inside and at the surface, with large bubbles rising and bursting. It happens only at one temperature, the **boiling point**, and only while the liquid keeps absorbing heat. While a liquid boils its temperature **stays at the boiling point**, so its temperature–time curve rises and then runs level.

The boiling point depends on the pressure above the liquid: at standard atmospheric pressure water boils at $100\\ {}^{\\circ}\\mathrm{C}$; where the pressure is **lower** it boils **below** $100\\ {}^{\\circ}\\mathrm{C}$, and where it is higher, above.

> **Watch out.** Heating a boiling liquid harder does not raise its temperature; it only makes it boil away faster.`,
    `**沸腾**是在液体内部和表面同时发生的剧烈汽化现象，大量气泡上升、变大，到水面破裂。液体只有在一定温度下才能沸腾，这个温度叫做**沸点**，并且沸腾时要继续吸热。沸腾时液体温度**保持在沸点**不变，所以温度–时间图像先上升，后水平。

沸点与液面上方的气压有关：在标准大气压下水的沸点是 $100\\ {}^{\\circ}\\mathrm{C}$；气压**越低**，沸点**越低**；气压越高，沸点越高。

> **注意。** 加大火力不能使沸腾液体的温度升高，只会使它汽化得更快。`,
  ),
  generate(rng) {
    const bp = rng.cycle([98, 100, 97, 99, 96, 100, 98]);
    const start = rng.cycle([90, 88, 92, 86]);
    const a = rng.cycle([4, 5, 6, 3]);
    const end = a + 4;
    const svg = graph(
      { xMax: end + 1, xStep: 1, yMin: 84, yMax: 102, yStep: 1, xName: "t/min", yName: "θ/°C", xLabelEvery: 2, yLabelEvery: 2 },
      [
        {
          kind: "line",
          points: [
            [0, start],
            [a, bp],
            [end, bp],
          ],
          accent: true,
        },
      ],
    );
    const figure = fig(
      svg,
      `The temperature of water heated steadily: it rises from ${start} °C to ${bp} °C at ${a} min and then stays level.`,
      `均匀加热的水温随时间变化的图像：从 ${start} ℃ 上升，${a} min 时达到 ${bp} ℃，之后保持水平。`,
    );
    const mode = rng.cycle(["point", "pressure", "point", "pressure", "after"] as const);
    const intro = t(
      `In a class experiment, water is heated steadily and its temperature recorded, as in the figure.`,
      `在课堂实验中均匀加热水并记录温度，得到如图所示的图像。`,
    );
    if (mode === "point") {
      return {
        ...quantityProblem({
          prompt: t(`${intro.en} What is the boiling point of the water?`, `${intro["zh-CN"]}水的沸点是多少？`),
          answer: Q.of(bp),
          unit: "°C",
          mistakes: [
            {
              value: Q.of(100),
              why: t(
                "Water boils at 100 °C only at standard atmospheric pressure; read the level part of the curve.",
                "只有在标准大气压下水的沸点才是 100 ℃；要读图像水平段的温度。",
              ),
            },
            { value: Q.of(start), why: t("That is the starting temperature.", "这是开始时的温度。") },
          ].filter((m) => !m.value.eq(Q.of(bp))),
          solution: withCheck(
            t(
              `Once the water boils its temperature stops rising: the level part is at $${deg(bp)}$, the boiling point.`,
              `水沸腾后温度不再升高：水平段对应 $${deg(bp)}$，这就是沸点。`,
            ),
            t(
              `The curve rises before $${a}\\ \\mathrm{min}$ and runs level after it, as boiling should. ✓`,
              `图像在 $${a}\\ \\mathrm{min}$ 前上升，之后水平，符合沸腾规律。✓`,
            ),
          ),
        }),
        figure,
      };
    }
    if (mode === "after") {
      const later = a + rng.cycle([1, 2, 3]);
      return {
        ...quantityProblem({
          prompt: t(
            `${intro.en} The flame is kept on. What is the temperature of the water at $${later}\\ \\mathrm{min}$?`,
            `${intro["zh-CN"]}继续加热，第 $${later}\\ \\mathrm{min}$ 时水温是多少？`,
          ),
          answer: Q.of(bp),
          unit: "°C",
          mistakes: [
            {
              value: Q.of(bp + (later - a) * 2),
              why: t("Once the water boils, heating no longer raises its temperature.", "水沸腾后，继续加热温度也不再升高。"),
            },
          ],
          solution: withCheck(
            t(
              `From $${a}\\ \\mathrm{min}$ the water is boiling, and a boiling liquid stays at its boiling point: **$${deg(bp)}$**.`,
              `从 $${a}\\ \\mathrm{min}$ 起水在沸腾，沸腾时温度保持在沸点：**$${deg(bp)}$**。`,
            ),
            t("The level part of the curve continues to that time. ✓", "图像的水平段一直延续到这一时刻。✓"),
          ),
        }),
        figure,
      };
    }
    const k = bp < 100 ? "below" : "equal";
    const choices = {
      below: t("lower than standard atmospheric pressure", "低于标准大气压"),
      equal: t("equal to standard atmospheric pressure", "等于标准大气压"),
      above: t("higher than standard atmospheric pressure", "高于标准大气压"),
    } as const;
    const keys = ["below", "equal", "above"] as const;
    return {
      ...choiceProblem(rng, {
        prompt: t(`${intro.en} What can you say about the air pressure in the room?`, `${intro["zh-CN"]}实验时教室里的气压怎样？`),
        correct: choices[k],
        wrong: keys
          .filter((x) => x !== k)
          .map((x) => ({
            text: choices[x],
            why:
              x === "above"
                ? t("A higher pressure would raise the boiling point above 100 °C.", "气压高于标准大气压时沸点高于 100 ℃。")
                : x === "equal"
                  ? t("At standard pressure water boils at exactly 100 °C.", "标准大气压下水的沸点正好是 100 ℃。")
                  : t("A lower pressure would give a boiling point below 100 °C.", "气压低于标准大气压时沸点低于 100 ℃。"),
          })),
        order: keys.map((x) => choices[x]),
        solution: withCheck(
          t(
            `The curve levels off at $${deg(bp)}$, the boiling point. ${bp < 100 ? "That is below 100 °C, so the pressure was **lower than standard atmospheric pressure**." : "That is 100 °C, so the pressure was **equal to standard atmospheric pressure**."}`,
            `图像在 $${deg(bp)}$ 处变平，这就是沸点。${bp < 100 ? "它低于 100 ℃，所以气压**低于标准大气压**。" : "它正好是 100 ℃，所以气压**等于标准大气压**。"}`,
          ),
          t("The lower the pressure, the lower the boiling point. ✓", "气压越低，沸点越低。✓"),
        ),
      }),
      figure,
    };
  },
};

const boilingFacts: readonly Situation[] = [
  {
    q: t("Why do climbers on high mountains find it hard to cook rice in an ordinary pot?", "为什么在高山上用普通锅很难煮熟米饭？"),
    a: t("The air pressure is low, so water boils below 100 °C", "气压低，水的沸点低于 100 ℃"),
    wrong: [
      {
        text: t("It is too cold for water to boil", "太冷了，水不能沸腾"),
        why: t("The water does boil, but at a lower temperature.", "水能沸腾，只是沸点较低。"),
      },
      {
        text: t("The air pressure is high, so water boils above 100 °C", "气压高，水的沸点高于 100 ℃"),
        why: t("Air pressure falls with height.", "海拔越高，气压越低。"),
      },
    ],
    reason: t(
      "High up **the air pressure is low, so water boils below 100 °C** and the food is not hot enough to cook.",
      "高山上**气压低，水的沸点低于 100 ℃**，食物不容易煮熟。",
    ),
  },
  {
    q: t("How does a pressure cooker cook food faster?", "高压锅为什么能更快地煮熟食物？"),
    a: t("The pressure inside rises, so water boils above 100 °C", "锅内气压增大，水的沸点高于 100 ℃"),
    wrong: [
      {
        text: t("It makes the water boil at a lower temperature", "使水在更低的温度沸腾"),
        why: t("A higher pressure raises the boiling point.", "气压增大，沸点升高。"),
      },
      {
        text: t("It heats the water without letting it boil", "加热水但不让它沸腾"),
        why: t("The water still boils, at a higher temperature.", "水仍然沸腾，只是沸点更高。"),
      },
    ],
    reason: t(
      "The sealed lid traps the steam: **the pressure inside rises, so water boils above 100 °C**, and food cooks at a higher temperature.",
      "密封的锅盖困住蒸汽：**锅内气压增大，水的沸点高于 100 ℃**，食物在更高温度下煮熟。",
    ),
  },
  {
    q: t(
      "A small bowl of water floats in a large pot of boiling water. Does the water in the bowl boil?",
      "把一小碗水放在一大锅沸水中，碗里的水会沸腾吗？",
    ),
    a: t("No: it reaches 100 °C but cannot keep absorbing heat", "不会：能达到 100 ℃，但不能继续吸热"),
    wrong: [
      {
        text: t("Yes, at the same time as the pot", "会，和锅里的水同时沸腾"),
        why: t("Once the bowl is at 100 °C, no heat flows into it.", "碗里的水达到 100 ℃ 后，就没有热量流入了。"),
      },
      {
        text: t("Yes, before the pot does", "会，比锅里的水先沸腾"),
        why: t("It can never get hotter than the water around it.", "它的温度不会超过周围的水。"),
      },
    ],
    reason: t(
      "Boiling needs both the boiling point and continued heating. With no temperature difference no heat flows: **no**.",
      "沸腾既要达到沸点，又要继续吸热。没有温度差就没有热传递：**不会**。",
    ),
  },
  {
    q: t("How does evaporation differ from boiling?", "蒸发和沸腾有什么不同？"),
    a: t(
      "Evaporation is at the surface at any temperature; boiling is throughout, at the boiling point",
      "蒸发只在表面、任何温度下都能发生；沸腾在内部和表面同时发生，只在沸点发生",
    ),
    wrong: [
      {
        text: t("Evaporation gives out heat; boiling absorbs it", "蒸发放热，沸腾吸热"),
        why: t("Both are vaporization, and both absorb heat.", "两者都是汽化，都吸热。"),
      },
      {
        text: t("Evaporation happens only at high temperatures", "蒸发只在高温下发生"),
        why: t("Puddles evaporate even in cold weather.", "冷天里水洼也会蒸发。"),
      },
    ],
    reason: t(
      "Both are vaporization and absorb heat, but **evaporation is at the surface at any temperature; boiling is throughout, at the boiling point**.",
      "两者都是汽化、都吸热，但**蒸发只在表面、任何温度下都能发生；沸腾在内部和表面同时发生，只在沸点发生**。",
    ),
  },
  {
    q: t(
      "Once soup is boiling, a cook turns the flame down low and the soup keeps boiling. Why is this sensible?",
      "汤烧开后，厨师把火调小，汤仍然沸腾。这样做为什么合理？",
    ),
    a: t("Its temperature stays at the boiling point anyway, and fuel is saved", "反正温度保持在沸点，还能节约燃料"),
    wrong: [
      {
        text: t("A low flame makes the soup hotter", "小火使汤温度更高"),
        why: t("The temperature of a boiling liquid does not change with the flame.", "沸腾液体的温度不随火力变化。"),
      },
      {
        text: t("The soup stops absorbing heat", "汤不再吸热"),
        why: t("It still absorbs heat, just less, and keeps boiling.", "它仍在吸热，只是少一些，所以继续沸腾。"),
      },
    ],
    reason: t(
      "A bigger flame only boils it away faster: **its temperature stays at the boiling point anyway, and fuel is saved**.",
      "大火只会使汤汽化得更快：**温度反正保持在沸点，还能节约燃料**。",
    ),
  },
  {
    q: t("Water is boiling in a beaker over a burner. The burner is removed. What happens?", "烧杯中的水正在沸腾，移走酒精灯后会怎样？"),
    a: t("It soon stops boiling", "很快停止沸腾"),
    wrong: [
      {
        text: t("It keeps boiling as hard as before", "照样剧烈沸腾"),
        why: t("Boiling needs a continued supply of heat.", "沸腾需要持续吸热。"),
      },
      { text: t("Its temperature jumps up", "温度突然升高"), why: t("Without heat it can only cool.", "没有热源，它只会降温。") },
    ],
    reason: t(
      "Boiling needs continued heating; without it the water **soon stops boiling**.",
      "沸腾需要持续吸热；没有热源，水**很快停止沸腾**。",
    ),
  },
  {
    q: t("Why does a drop of alcohol on your arm feel cold?", "手臂上擦一滴酒精，为什么感觉凉？"),
    a: t("It evaporates and absorbs heat from the skin", "酒精蒸发，从皮肤吸热"),
    wrong: [
      {
        text: t("Alcohol is always colder than the air", "酒精总是比空气冷"),
        why: t("It starts at room temperature; evaporation cools it.", "它开始时是室温，是蒸发使它变凉。"),
      },
      {
        text: t("It condenses and gives out cold", "酒精液化放出冷"),
        why: t("It evaporates, and evaporation absorbs heat.", "酒精是蒸发，蒸发吸热。"),
      },
    ],
    reason: t("Evaporation absorbs heat: **it evaporates and absorbs heat from the skin**.", "蒸发吸热：**酒精蒸发，从皮肤吸热**。"),
  },
  {
    q: t("What do the bubbles in water do just before it boils, and once it boils?", "水沸腾前和沸腾时，水中气泡的变化有什么不同？"),
    a: t("Before, they shrink as they rise; when boiling, they grow as they rise", "沸腾前气泡上升时变小；沸腾时气泡上升时变大"),
    wrong: [
      {
        text: t("Before, they grow as they rise; when boiling, they shrink", "沸腾前上升时变大，沸腾时上升时变小"),
        why: t(
          "Before boiling the upper water is cooler, so the vapour in the bubbles condenses.",
          "沸腾前上层水温较低，气泡中的水蒸气液化。",
        ),
      },
      {
        text: t("They do not change size", "大小不变"),
        why: t("Their size changes clearly, which is how boiling is recognised.", "气泡大小变化明显，可据此判断是否沸腾。"),
      },
    ],
    reason: t(
      "Before boiling the upper water is cooler and the vapour condenses; once boiling, vapour joins the bubbles all the way up: **before, they shrink as they rise; when boiling, they grow as they rise**.",
      "沸腾前上层水温低，气泡中的水蒸气液化；沸腾时水温均匀，不断有水汽化进入气泡：**沸腾前气泡上升时变小；沸腾时气泡上升时变大**。",
    ),
  },
  {
    q: t(
      "Water can be boiled in a paper cup over a flame without the cup burning. Why?",
      "用纸杯装水放在火上加热，水能烧开而纸杯不会燃烧。为什么？",
    ),
    a: t("The water stays at 100 °C or less, below the temperature at which paper burns", "水温不超过 100 ℃，低于纸的着火点"),
    wrong: [
      { text: t("Paper does not burn in a flame", "纸在火焰中不会燃烧"), why: t("Dry paper burns easily.", "干纸很容易燃烧。") },
      {
        text: t("The water makes the flame cooler", "水使火焰温度降低"),
        why: t("The flame is as hot as ever; the water keeps the paper cool.", "火焰温度不变，是水使纸保持较低温度。"),
      },
    ],
    reason: t(
      "Boiling water stays at its boiling point, so **the water stays at 100 °C or less, below the temperature at which paper burns**.",
      "沸腾的水保持在沸点，所以**水温不超过 100 ℃，低于纸的着火点**。",
    ),
  },
  {
    q: t(
      "In the boiling experiment, why is a card with a hole placed over the beaker?",
      "在观察水沸腾的实验中，为什么要在烧杯上盖一块有孔的纸板？",
    ),
    a: t("To reduce heat loss, so the water boils sooner", "减少热量散失，缩短加热时间"),
    wrong: [
      {
        text: t("To raise the boiling point far above 100 °C", "使沸点远高于 100 ℃"),
        why: t("The hole keeps the pressure almost unchanged.", "纸板上有孔，气压几乎不变。"),
      },
      { text: t("To stop the water from boiling", "防止水沸腾"), why: t("The aim is to make it boil sooner.", "目的是使水更快沸腾。") },
    ],
    reason: t(
      "The card keeps in heat **to reduce heat loss, so the water boils sooner**; the hole holds the thermometer and keeps the pressure normal.",
      "纸板**减少热量散失，缩短加热时间**；小孔用来插温度计，并使杯内气压保持正常。",
    ),
  },
];

const boilingFactsKp: KnowledgePointDef = {
  id: "boiling-and-pressure",
  title: t("Boiling, its conditions and pressure", "沸腾的条件和气压"),
  explanation: t(
    `A liquid boils only when two conditions hold: it is **at its boiling point**, and it **keeps absorbing heat**. While it boils its temperature stays at the boiling point. Evaporation and boiling are both vaporization and both absorb heat, but evaporation happens only at the surface and at any temperature, while boiling happens throughout the liquid and only at the boiling point.

The boiling point rises with the pressure above the liquid: a pressure cooker raises it above $100\\ {}^{\\circ}\\mathrm{C}$, and on high mountains, where the air pressure is low, water boils below $100\\ {}^{\\circ}\\mathrm{C}$.

> **Watch out.** At the boiling point without further heat, a liquid does not boil.`,
    `液体沸腾需要两个条件：**达到沸点**，并且**继续吸热**。沸腾时温度保持在沸点不变。蒸发和沸腾都是汽化，都吸热；但蒸发只在液体表面发生，任何温度下都能进行，沸腾在液体内部和表面同时发生，只在沸点进行。

液面上方气压越高，沸点越高：高压锅使沸点高于 $100\\ {}^{\\circ}\\mathrm{C}$；高山上气压低，水的沸点低于 $100\\ {}^{\\circ}\\mathrm{C}$。

> **注意。** 达到沸点而不能继续吸热，液体不会沸腾。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      boilingFacts,
      t(
        "Boiling needs the boiling point and continued heat; higher pressure, higher boiling point.",
        "沸腾要达到沸点并继续吸热；气压越高，沸点越高。",
      ),
    ),
};

/** evaporationAndBoiling teaches evaporation, boiling and the boiling point. */
export const evaporationAndBoiling: TopicDef = {
  id: "evaporation-and-boiling",
  title: t("Evaporation and Boiling", "汽化：蒸发和沸腾"),
  summary: t(
    "Name what speeds evaporation, read a boiling curve, and use the conditions for boiling and the effect of pressure on the boiling point.",
    "说出影响蒸发快慢的因素，读沸腾图像，并运用沸腾的条件和气压对沸点的影响。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-and-thermometers"],
  encompasses: [{ topic: "temperature-and-thermometers", weight: 0.2 }],
  intro: t(
    `A puddle vanishes on a sunny day; a kettle bubbles furiously on the stove. Both are **vaporization**, liquid turning to gas, but in two very different ways: quietly at the surface, **evaporation**, or violently throughout, **boiling**.

Evaporation goes faster in warm, windy weather and from a wide surface, and it cools what it leaves behind. Boiling happens only at one temperature, which depends on the air pressure: on a high mountain water boils well below $100\\ {}^{\\circ}\\mathrm{C}$.

In this lesson we study both ways of vaporization and read the temperature curve of boiling water.`,
    `晴天里水洼不见了，炉子上的水壶咕嘟咕嘟地翻滚着。两者都是**汽化**，即液体变成气体，但方式很不一样：一种在表面悄悄进行，叫**蒸发**；一种在内部和表面剧烈进行，叫**沸腾**。

天气暖和、有风，液体表面越大，蒸发越快，而且蒸发会使剩下的东西变凉。沸腾只在一定温度下进行，这个温度与气压有关：在高山上，水不到 $100\\ {}^{\\circ}\\mathrm{C}$ 就沸腾了。

这节课学习这两种汽化方式，并读水沸腾时的温度图像。`,
  ),
  knowledgePoints: [evaporationFactors, boilingCurve, boilingFactsKp],
};

// Condensation

const sideCats = {
  inside: {
    name: t("on the inside surface", "在内表面"),
    not: t(
      "Mist forms on the side where the warm, moist air is, when that air meets the colder glass.",
      "水雾出现在温暖潮湿空气所在的一侧，因为那里的水蒸气遇到冷玻璃而液化。",
    ),
  },
  outside: {
    name: t("on the outside surface", "在外表面"),
    not: t(
      "Mist forms on the side where the warm, moist air is, when that air meets the colder glass.",
      "水雾出现在温暖潮湿空气所在的一侧，因为那里的水蒸气遇到冷玻璃而液化。",
    ),
  },
} as const;

const sideCases: readonly Case<keyof typeof sideCats>[] = [
  {
    q: t(
      "On a cold winter morning, mist forms on the windows of a warm bedroom. On which surface of the glass?",
      "寒冷的冬天早晨，温暖卧室的窗玻璃上出现水雾。水雾在玻璃的哪一面？",
    ),
    k: "inside",
    reason: t(
      "The warm, moist air is in the room; its vapour condenses on the cold glass **on the inside surface**.",
      "温暖潮湿的空气在室内，水蒸气遇冷玻璃液化，水雾**在内表面**。",
    ),
  },
  {
    q: t(
      "On a hot summer day, mist forms on the windows of a car with the air conditioning on. On which surface?",
      "炎热的夏天，开着空调的汽车车窗上出现水雾。水雾在玻璃的哪一面？",
    ),
    k: "outside",
    reason: t(
      "The warm, moist air is outside the cold car: the mist is **on the outside surface**.",
      "温暖潮湿的空气在车外，车窗被空调冷却：水雾**在外表面**。",
    ),
  },
  {
    q: t(
      "A can of cold drink taken from the fridge on a summer day soon becomes wet. On which surface of the can?",
      "夏天从冰箱里拿出的冷饮罐，过一会儿表面变湿。水在罐的哪一面？",
    ),
    k: "outside",
    reason: t(
      "Vapour in the warm air condenses on the cold can: **on the outside surface**.",
      "温暖空气中的水蒸气遇冷罐液化：**在外表面**。",
    ),
  },
  {
    q: t(
      "A cup of hot tea has a lid; drops of water collect on the lid. On which surface of the lid?",
      "一杯热茶盖着盖子，盖子上有小水珠。水珠在盖子的哪一面？",
    ),
    k: "inside",
    reason: t("The vapour comes from the hot tea below: **on the inside surface**.", "水蒸气来自下面的热茶：**在内表面**。"),
  },
  {
    q: t(
      "In winter, a person wearing glasses walks from the cold street into a warm restaurant, and the lenses mist up. On which surface?",
      "冬天戴眼镜的人从寒冷的室外走进温暖的饭馆，镜片上起雾。雾在镜片的哪一面？",
    ),
    k: "outside",
    reason: t(
      "The warm, moist air of the room meets the cold lenses from outside: **on the outside surface**.",
      "室内温暖潮湿的空气遇到冷镜片：雾**在外表面**（朝向室内空气的一面）。",
    ),
  },
  {
    q: t(
      "After a hot shower in winter, the bathroom mirror mists up. On which surface of the mirror's glass?",
      "冬天洗完热水澡，浴室镜子上起雾。雾在镜子玻璃的哪一面？",
    ),
    k: "outside",
    reason: t(
      "The steam is in the bathroom, in front of the mirror: **on the outside surface**, facing the room.",
      "水蒸气在浴室里、镜子前面：雾**在外表面**，即朝向浴室的一面。",
    ),
  },
  {
    q: t(
      "A plastic bag is tied over a leafy branch in the sun; drops of water appear. On which surface of the bag?",
      "在阳光下用塑料袋套住带叶的树枝，袋上出现水珠。水珠在袋的哪一面？",
    ),
    k: "inside",
    reason: t("The vapour comes from the leaves inside the bag: **on the inside surface**.", "水蒸气来自袋内的树叶：**在内表面**。"),
  },
  {
    q: t(
      "In the morning on a cold day, mist forms on the windows of a crowded bus. On which surface?",
      "寒冷的早晨，拥挤公交车的车窗上起雾。雾在玻璃的哪一面？",
    ),
    k: "inside",
    reason: t("The warm breath of the passengers is inside: **on the inside surface**.", "乘客呼出的温暖水蒸气在车内：雾**在内表面**。"),
  },
  {
    q: t(
      "A glass of ice water stands on a table on a humid day and drops form on the glass. On which surface?",
      "潮湿的天气里，一杯冰水放在桌上，杯壁上出现水珠。水珠在杯壁的哪一面？",
    ),
    k: "outside",
    reason: t("The moist air is outside the cold glass: **on the outside surface**.", "潮湿的空气在冷杯子外面：**在外表面**。"),
  },
  {
    q: t(
      "A pot of soup is simmering with its lid on; water drips from the lid when it is lifted. On which surface of the lid was the water?",
      "盖着锅盖煮汤，掀开锅盖时有水滴落下。水在锅盖的哪一面？",
    ),
    k: "inside",
    reason: t("The steam rises from the soup under the lid: **on the inside surface**.", "水蒸气从锅盖下面的汤中升起：**在内表面**。"),
  },
  {
    q: t(
      "A room is cooled by air conditioning on a muggy summer day; mist appears on the windows. On which surface?",
      "闷热的夏天，室内开着空调，窗玻璃上起雾。雾在玻璃的哪一面？",
    ),
    k: "outside",
    reason: t(
      "The warm, moist air is outdoors, meeting glass cooled from inside: **on the outside surface**.",
      "温暖潮湿的空气在室外，遇到被室内冷却的玻璃：雾**在外表面**。",
    ),
  },
  {
    q: t(
      "A cold box is opened on a warm day; later, the cold lid is closed and water drops form on the lid's underside facing the ice. On which surface relative to the box?",
      "热天打开冷藏箱后关上，冷的箱盖上靠近冰的一面出现了水珠。水珠在箱盖的哪一面？",
    ),
    k: "inside",
    reason: t(
      "Warm, moist air let in is trapped inside and condenses: **on the inside surface**.",
      "放进去的温暖潮湿的空气被关在箱内，遇冷液化：**在内表面**。",
    ),
  },
];

const whichSide: KnowledgePointDef = {
  id: "which-side-the-mist-forms",
  title: t("Which side the mist forms on", "水雾在哪一面"),
  explanation: t(
    `A change from gas to liquid is **liquefaction**, or **condensation**. Water vapour in the air is invisible; when it meets something **colder**, it condenses into tiny drops of water, which we see as mist, dew or drops.

So mist forms on the side of a window, a lens or a cup where the **warm, moist air** is, and the glass must be **colder** than that air. In winter that is the inside of a warm room's windows; in summer, the outside of an air-conditioned car.

> **Watch out.** Ask where the vapour comes from and which side is colder. The mist is always on the warm, moist side of the cold surface.`,
    `物质从气态变成液态叫做**液化**。空气中的水蒸气是看不见的；它遇到**较冷**的物体时，液化成小水滴，就是我们看到的水雾、露水或水珠。

所以水雾出现在窗玻璃、镜片或杯子上**温暖潮湿的空气**所在的一侧，而且玻璃要比这部分空气**冷**。冬天，它在温暖房间窗户的内表面；夏天，它在开着空调的汽车车窗的外表面。

> **注意。** 想一想水蒸气从哪里来、哪一侧更冷。水雾总在冷物体朝向温暖潮湿空气的那一面。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      sideCats,
      sideCases,
      t("Mist forms where the warm, moist air meets the colder surface.", "水雾在温暖潮湿的空气遇到较冷表面的一侧形成。"),
    ),
};

const condensationFacts: readonly Situation[] = [
  {
    q: t('What is the "white air" that rises from an ice lolly on a summer day?', '夏天冰棍周围冒出的"白气"是什么？'),
    a: t("Tiny drops of water condensed from vapour in the air", "空气中的水蒸气遇冷液化成的小水滴"),
    wrong: [
      {
        text: t("Water vapour from the ice lolly", "冰棍冒出的水蒸气"),
        why: t("Water vapour is invisible; what we see is liquid water.", "水蒸气是看不见的，看到的是液态的小水滴。"),
      },
      { text: t("Smoke from the ice lolly", "冰棍冒出的烟"), why: t("Nothing burns; it is water.", "没有东西在燃烧，那是水。") },
    ],
    reason: t(
      "Vapour in the warm air around the cold lolly is cooled and condenses: **tiny drops of water condensed from vapour in the air**.",
      "冰棍周围空气中的水蒸气遇冷液化：**空气中的水蒸气遇冷液化成的小水滴**。",
    ),
  },
  {
    q: t(
      "Why is a scald from steam at 100 °C worse than one from water at 100 °C?",
      "为什么被 100 ℃ 的水蒸气烫伤比被 100 ℃ 的水烫伤更严重？",
    ),
    a: t("Steam gives out extra heat as it condenses on the skin", "水蒸气在皮肤上液化时还要放出大量的热"),
    wrong: [
      { text: t("Steam is hotter than 100 °C", "水蒸气比 100 ℃ 更热"), why: t("Both are at 100 °C here.", "这里两者都是 100 ℃。") },
      {
        text: t("Steam absorbs heat from the skin", "水蒸气从皮肤吸热"),
        why: t("Condensation gives out heat, it does not absorb it.", "液化是放热的，不是吸热。"),
      },
    ],
    reason: t(
      "Condensation gives out heat: **steam gives out extra heat as it condenses on the skin**, then the hot water burns as well.",
      "液化放热：**水蒸气在皮肤上液化时还要放出大量的热**，然后热水再烫伤皮肤。",
    ),
  },
  {
    q: t(
      "How is the gas for cooking stoves stored as a liquid in a steel bottle at room temperature?",
      "液化石油气在常温下是怎样装进钢瓶里的？",
    ),
    a: t("By compressing it", "压缩体积"),
    wrong: [
      {
        text: t("By heating it", "加热"),
        why: t("Heating turns liquids into gases, not the reverse.", "加热使液体变成气体，而不是相反。"),
      },
      { text: t("By freezing it", "冷冻"), why: t("At room temperature it is liquefied by pressure.", "常温下是靠加压液化的。") },
    ],
    reason: t(
      "Gases are liquefied in two ways, cooling and compressing; at room temperature the gas is liquefied **by compressing it**.",
      "使气体液化有两种方法：降低温度和压缩体积；常温下液化石油气是**压缩体积**液化的。",
    ),
  },
  {
    q: t("What are the two ways of liquefying a gas?", "使气体液化的两种方法是什么？"),
    a: t("Lowering its temperature and compressing it", "降低温度和压缩体积"),
    wrong: [
      {
        text: t("Heating it and letting it expand", "加热和让它膨胀"),
        why: t("Both of these keep it a gas.", "这两种做法都使它保持气态。"),
      },
      { text: t("Stirring it and shaking it", "搅拌和摇晃"), why: t("Neither changes its state.", "两者都不能改变它的状态。") },
    ],
    reason: t(
      "**Lowering its temperature and compressing it** both bring the particles close enough to form a liquid.",
      "**降低温度和压缩体积**都能使气体液化。",
    ),
  },
  {
    q: t("Where does the dew on grass on an autumn morning come from?", "秋天早晨草叶上的露珠是怎样形成的？"),
    a: t("Vapour in the air condensing on the cold grass at night", "夜间空气中的水蒸气遇到冷的草叶液化"),
    wrong: [
      {
        text: t("Rain that fell in the night", "夜里下的雨"),
        why: t("Dew forms on clear nights with no rain.", "露常在无雨的晴朗夜晚形成。"),
      },
      {
        text: t("Water rising up from the soil as liquid", "土壤中的水以液态冒上来"),
        why: t("It condenses from the air on the cool leaves.", "它是空气中的水蒸气在冷叶片上液化形成的。"),
      },
    ],
    reason: t(
      "At night the grass cools, and **vapour in the air condenses on the cold grass**.",
      "夜间草叶变冷，**空气中的水蒸气遇冷液化**成露珠。",
    ),
  },
  {
    q: t(
      'When a kettle boils, the "white steam" appears a little away from the spout, not right at it. Why?',
      '水壶烧开时，"白气"在离壶嘴稍远处才出现，壶嘴处反而看不见。为什么？',
    ),
    a: t("At the spout the vapour is still hot; farther out it cools and condenses", "壶嘴处水蒸气温度还很高，稍远处遇冷液化"),
    wrong: [
      {
        text: t("The spout blows the white steam away", "壶嘴把白气吹走了"),
        why: t("Right at the spout the vapour has not yet condensed.", "壶嘴处的水蒸气还没有液化。"),
      },
      {
        text: t("White steam is a gas that becomes visible as it moves", "白气是气体，运动时才能看见"),
        why: t("The visible part is liquid droplets.", "看得见的部分是小水滴。"),
      },
    ],
    reason: t(
      "Water vapour is invisible. **At the spout the vapour is still hot; farther out it cools and condenses** into visible droplets.",
      "水蒸气看不见。**壶嘴处水蒸气温度还很高，稍远处遇冷液化**成看得见的小水滴。",
    ),
  },
  {
    q: t("Does condensation absorb or give out heat?", "液化吸热还是放热？"),
    a: t("It gives out heat", "放热"),
    wrong: [
      { text: t("It absorbs heat", "吸热"), why: t("Vaporization absorbs heat; its reverse gives it out.", "汽化吸热，它的逆过程放热。") },
      {
        text: t("Neither", "既不吸热也不放热"),
        why: t("Every change of state absorbs or gives out heat.", "每种物态变化都伴随吸热或放热。"),
      },
    ],
    reason: t(
      "Condensation is the reverse of vaporization, which absorbs heat, so condensation **gives out heat**.",
      "液化是汽化的逆过程，汽化吸热，所以液化**放热**。",
    ),
  },
  {
    q: t("How does fog form on a cool morning?", "早晨的雾是怎样形成的？"),
    a: t("Vapour near the ground cools and condenses into tiny drops in the air", "地面附近的水蒸气遇冷液化成悬浮在空气中的小水滴"),
    wrong: [
      {
        text: t("Water evaporates into a visible gas", "水蒸发成看得见的气体"),
        why: t("Vapour is invisible; fog is liquid droplets.", "水蒸气看不见，雾是液态小水滴。"),
      },
      {
        text: t("Ice crystals form by deposition", "凝华形成冰晶"),
        why: t("Fog is liquid water, formed by condensation.", "雾是液态的水，是液化形成的。"),
      },
    ],
    reason: t(
      "Fog is liquid: **vapour near the ground cools and condenses into tiny drops in the air**.",
      "雾是液态的：**地面附近的水蒸气遇冷液化成悬浮在空气中的小水滴**。",
    ),
  },
  {
    q: t(
      "A dentist warms the little mirror before putting it into a patient's mouth. Why?",
      "牙医把小镜子放进病人口中前，先在火焰上烤一烤。为什么？",
    ),
    a: t("So that vapour from the breath does not condense on it", "防止口中的水蒸气在镜面上液化"),
    wrong: [
      {
        text: t("To kill germs only", "只是为了消毒"),
        why: t("Warming it is mainly to stop it misting up.", "烤一烤主要是为了防止起雾。"),
      },
      {
        text: t("So that it reflects better when hot", "热的镜子反射更好"),
        why: t("Heat does not improve the reflection; it prevents mist.", "加热不能改善反射，只是防止起雾。"),
      },
    ],
    reason: t(
      "A cold mirror would mist up in the warm, moist mouth, so it is warmed **so that vapour from the breath does not condense on it**.",
      "冷镜子在温暖潮湿的口腔中会起雾，所以先烤热，**防止口中的水蒸气在镜面上液化**。",
    ),
  },
  {
    q: t("In winter you can see your breath outdoors but not indoors. Why?", '冬天在室外能看到呼出的"白气"，在室内却看不到。为什么？'),
    a: t("Outdoors the cold air makes the vapour in your breath condense", "室外气温低，呼出的水蒸气遇冷液化"),
    wrong: [
      {
        text: t("You breathe out more vapour outdoors", "在室外呼出的水蒸气更多"),
        why: t("The vapour is the same; only outdoors is it cold enough to condense.", "呼出的水蒸气一样多，只是室外够冷才会液化。"),
      },
      {
        text: t("Your breath freezes into ice outdoors", "在室外呼出的气结成冰"),
        why: t("The white cloud is liquid droplets.", "白气是液态的小水滴。"),
      },
    ],
    reason: t(
      "**Outdoors the cold air makes the vapour in your breath condense** into droplets; indoors it is too warm.",
      "**室外气温低，呼出的水蒸气遇冷液化**成小水滴；室内温度较高，不易液化。",
    ),
  },
];

const condensationKp: KnowledgePointDef = {
  id: "condensation-in-daily-life",
  title: t("Condensation around us", "生活中的液化"),
  explanation: t(
    `Gases are liquefied in two ways: by **lowering their temperature** and by **compressing them**. Bottled cooking gas is liquefied by pressure. In nature, vapour in the air condenses when it is cooled: dew on grass, fog over fields, the "white air" around an ice lolly and the cloud of a boiling kettle are all **liquid droplets**. Condensation **gives out heat**, which is why steam scalds worse than boiling water.

> **Watch out.** Water vapour itself cannot be seen. Anything visible and white, "steam" included, is liquid water that has condensed.`,
    `使气体液化有两种方法：**降低温度**和**压缩体积**。液化石油气是用加压的方法液化的。自然界中，空气里的水蒸气遇冷会液化：草叶上的露、田野上的雾、冰棍周围的"白气"、烧开水时壶嘴上方的"白气"，都是**液态的小水滴**。液化**放热**，所以水蒸气烫伤比开水烫伤更严重。

> **注意。** 水蒸气本身是看不见的。凡是看得见的"白气"，都是液化形成的小水滴。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      condensationFacts,
      t(
        'Visible "steam" is liquid; condensation needs cooling or compression and gives out heat.',
        '看得见的"白气"是液体；液化要降温或压缩，并放热。',
      ),
    ),
};

/** condensation teaches liquefaction. */
export const condensation: TopicDef = {
  id: "condensation",
  title: t("Condensation", "液化"),
  summary: t(
    'Explain mist, dew, fog and "white air" as condensed water, say which side of a window mist forms on, and use the heat given out in condensation.',
    '把水雾、露、雾和"白气"解释为液化形成的小水滴，判断窗户哪一面起雾，并运用液化放热。',
  ),
  strand: "thermal",
  prerequisites: ["evaporation-and-boiling"],
  encompasses: [],
  intro: t(
    `Take a cold can from the fridge and in a minute it is covered in drops. Breathe on a mirror and it mists up. The water did not leak through: it came from the air, where invisible water vapour turns back into liquid when it is cooled. This is **condensation**, or **liquefaction**.

The white cloud over a boiling kettle, the fog on an autumn morning and the dew on the grass are all tiny drops of liquid water.

In this lesson we explain everyday mist and dew, decide which side of a window they form on, and see why steam scalds so badly.`,
    `从冰箱里拿出一罐冷饮，一会儿罐外就布满了水珠；对着镜子哈气，镜面会变模糊。水并不是渗出来的，而是来自空气：空气中看不见的水蒸气遇冷又变成了液态的水。这就是**液化**。

水壶上方的"白气"、秋天早晨的雾、草叶上的露珠，都是液态的小水滴。

这节课解释日常生活中的水雾和露，判断它们出现在窗户的哪一面，并了解水蒸气为什么烫伤更严重。`,
  ),
  knowledgePoints: [whichSide, condensationKp],
};

// Sublimation and deposition

const subCats = {
  sublimation: {
    name: t("sublimation: solid straight to gas", "升华：固态直接变成气态"),
    not: t(
      "Sublimation is a solid becoming gas with no liquid stage, as a mothball shrinks.",
      "升华是固态不经液态直接变成气态，如樟脑丸变小。",
    ),
  },
  deposition: {
    name: t("deposition: gas straight to solid", "凝华：气态直接变成固态"),
    not: t("Deposition is a gas becoming solid with no liquid stage, as frost forms.", "凝华是气态不经液态直接变成固态，如霜的形成。"),
  },
} as const;

const subCases: readonly Case<keyof typeof subCats>[] = [
  {
    q: t(
      "Mothballs in a wardrobe grow smaller and smaller until they vanish. Which change of state is it?",
      "衣柜里的樟脑丸越来越小，最后不见了。这是哪种物态变化？",
    ),
    k: "sublimation",
    reason: t("The solid becomes gas directly: **sublimation**.", "固态直接变成气态：**升华**。"),
  },
  {
    q: t("Frost forms on roofs on a cold winter night. Which change of state is it?", "寒冷的冬夜，屋顶上结了霜。这是哪种物态变化？"),
    k: "deposition",
    reason: t("Vapour becomes ice crystals directly: **deposition**.", "水蒸气直接变成冰晶：**凝华**。"),
  },
  {
    q: t(
      "Frozen washing on a line dries even though the temperature stays below 0 °C. Which change of state is it?",
      "冬天气温一直在 0 ℃ 以下，冻得硬邦邦的衣服也能晾干。这是哪种物态变化？",
    ),
    k: "sublimation",
    reason: t("The ice turns to vapour without melting: **sublimation**.", "冰没有熔化就直接变成水蒸气：**升华**。"),
  },
  {
    q: t(
      "Rime (feathery ice) forms on tree branches on a freezing, foggy night. Which change of state is it?",
      "寒冷的雾夜，树枝上结出雾凇。这是哪种物态变化？",
    ),
    k: "deposition",
    reason: t("Vapour becomes ice directly on the cold branches: **deposition**.", "水蒸气在冷树枝上直接变成冰：**凝华**。"),
  },
  {
    q: t(
      "A lump of dry ice on a table shrinks and disappears without leaving a puddle. Which change of state is it?",
      "桌上的一块干冰逐渐变小、消失，没有留下液体。这是哪种物态变化？",
    ),
    k: "sublimation",
    reason: t("Solid carbon dioxide becomes gas directly: **sublimation**.", "固态二氧化碳直接变成气体：**升华**。"),
  },
  {
    q: t(
      "Ice flowers form on the inside of a window on a very cold night. Which change of state is it?",
      "很冷的夜晚，窗玻璃内表面结出冰花。这是哪种物态变化？",
    ),
    k: "deposition",
    reason: t("Vapour in the room becomes ice directly on the cold glass: **deposition**.", "室内的水蒸气在冷玻璃上直接变成冰：**凝华**。"),
  },
  {
    q: t(
      "The tungsten filament of an old lamp grows thinner over years of use. Which change of state is it?",
      "用久了的白炽灯钨丝变细了。这是哪种物态变化？",
    ),
    k: "sublimation",
    reason: t("Hot tungsten turns to vapour directly: **sublimation**.", "高温下钨直接变成气态：**升华**。"),
  },
  {
    q: t(
      "The inside of an old lamp bulb turns black with a thin layer of tungsten. Which change of state is it?",
      "用久了的灯泡内壁变黑，附着一层钨。这是哪种物态变化？",
    ),
    k: "deposition",
    reason: t("Tungsten vapour becomes solid on the cooler glass: **deposition**.", "钨蒸气在较冷的玻璃上直接变成固态：**凝华**。"),
  },
  {
    q: t(
      "Iodine crystals in a sealed tube are gently warmed, and purple vapour fills the tube. Which change of state is it?",
      "密封管中的碘晶体被微微加热，管内充满紫色的碘蒸气。这是哪种物态变化？",
    ),
    k: "sublimation",
    reason: t("Solid iodine becomes vapour directly: **sublimation**.", "固态碘直接变成碘蒸气：**升华**。"),
  },
  {
    q: t(
      "The purple iodine vapour cools and dark crystals appear on the cool wall of the tube. Which change of state is it?",
      "紫色碘蒸气冷却后，管壁上出现暗紫色的晶体。这是哪种物态变化？",
    ),
    k: "deposition",
    reason: t("Vapour becomes solid directly: **deposition**.", "碘蒸气直接变成固态：**凝华**。"),
  },
  {
    q: t(
      "A snowman in a freezing, dry, windy place grows smaller though it never melts. Which change of state is it?",
      "在寒冷、干燥、多风的地方，雪人从未熔化却变小了。这是哪种物态变化？",
    ),
    k: "sublimation",
    reason: t("The snow turns to vapour directly: **sublimation**.", "雪直接变成水蒸气：**升华**。"),
  },
  {
    q: t(
      "Frost forms on frozen meat taken out of a freezer. Which change of state is it?",
      "从冷冻室拿出的冻肉表面出现一层白霜。这是哪种物态变化？",
    ),
    k: "deposition",
    reason: t(
      "Vapour in the air turns to ice directly on the very cold meat: **deposition**.",
      "空气中的水蒸气在很冷的冻肉上直接变成冰：**凝华**。",
    ),
  },
];

const subOrDep: KnowledgePointDef = {
  id: "sublimation-or-deposition",
  title: t("Sublimation or deposition", "升华还是凝华"),
  explanation: t(
    `Some changes skip the liquid stage altogether.

- **Sublimation** is a solid turning straight into a gas: mothballs shrinking, dry ice vanishing, frozen washing drying below $0\\ {}^{\\circ}\\mathrm{C}$. It **absorbs heat**.
- **Deposition** is a gas turning straight into a solid: frost, rime and ice flowers on windows. It **gives out heat**.

> **Watch out.** Frost is not frozen dew: it forms directly from vapour, by deposition. Look at the starting state and the end state; if no liquid ever appears, it is sublimation or deposition.`,
    `有些物态变化完全跳过了液态。

- **升华**：物质从固态直接变成气态，如樟脑丸变小、干冰消失、冰冻的衣服在 $0\\ {}^{\\circ}\\mathrm{C}$ 以下晾干。升华**吸热**。
- **凝华**：物质从气态直接变成固态，如霜、雾凇、窗玻璃上的冰花。凝华**放热**。

> **注意。** 霜不是露水冻成的，而是水蒸气直接凝华形成的。看清初态和末态；如果始终没有出现液体，就是升华或凝华。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      subCats,
      subCases,
      t(
        "Find the starting and final states; no liquid in between means sublimation or deposition.",
        "找出初态和末态；中间没有液态就是升华或凝华。",
      ),
    ),
};

const subFacts: readonly Situation[] = [
  {
    q: t("How does scattering dry ice from a plane help bring rain?", "用飞机在云层中撒干冰为什么能实现人工降雨？"),
    a: t(
      "Dry ice sublimes and absorbs heat, so vapour in the cloud turns to ice and water",
      "干冰升华吸热，使云中的水蒸气凝华成冰晶或液化成水滴",
    ),
    wrong: [
      {
        text: t("Dry ice melts into rain water", "干冰熔化成雨水"),
        why: t("Dry ice sublimes; it never becomes liquid water.", "干冰是升华的，不会变成液态水。"),
      },
      {
        text: t("Dry ice gives out heat that makes clouds rain", "干冰放热使云下雨"),
        why: t("Sublimation absorbs heat, cooling the air.", "升华吸热，使空气降温。"),
      },
    ],
    reason: t(
      "**Dry ice sublimes and absorbs heat, so vapour in the cloud turns to ice and water**; the drops and crystals grow and fall.",
      "**干冰升华吸热，使云中的水蒸气凝华成冰晶或液化成水滴**，它们长大后落下。",
    ),
  },
  {
    q: t(
      "Why is iodine warmed in a beaker of hot water, not over a flame, to show sublimation?",
      "演示碘的升华时，为什么用热水加热而不用火焰直接加热？",
    ),
    a: t(
      "Iodine melts at about 114 °C, above the water's temperature, so it cannot melt first",
      "碘的熔点约 114 ℃，高于水温，碘不会先熔化",
    ),
    wrong: [
      {
        text: t("A flame would make the iodine burn", "火焰会使碘燃烧"),
        why: t("The reason is to avoid melting, not burning.", "原因是避免熔化，而不是燃烧。"),
      },
      {
        text: t("Iodine does not change state above 100 °C", "碘在 100 ℃ 以上不发生物态变化"),
        why: t("Above its melting point it would melt and then boil.", "超过熔点，它会熔化再汽化。"),
      },
    ],
    reason: t(
      "A flame could take it past its melting point, so the vapour might come from liquid iodine. **Iodine melts at about 114 °C, above the water's temperature, so it cannot melt first.**",
      "火焰可能使碘超过熔点，蒸气就可能来自液态碘。**碘的熔点约 114 ℃，高于水温，碘不会先熔化。**",
    ),
  },
  {
    q: t("Does frost form from frozen dew?", "霜是露水冻成的吗？"),
    a: t("No, it forms from vapour directly, by deposition", "不是，霜是水蒸气直接凝华形成的"),
    wrong: [
      {
        text: t("Yes, dew freezes into frost", "是的，露水结冰变成霜"),
        why: t("Frozen dew would be clear ice, not white crystals.", "露水结冰会形成透明的冰，而不是白色的冰晶。"),
      },
      {
        text: t("No, it is snow that fell in the night", "不是，霜是夜里下的雪"),
        why: t("Frost forms on clear, still nights.", "霜在晴朗无风的夜晚形成。"),
      },
    ],
    reason: t(
      "When the ground is below 0 °C, vapour turns straight to ice crystals: **no, it forms from vapour directly, by deposition**.",
      "地面温度低于 0 ℃ 时，水蒸气直接变成冰晶：**霜是水蒸气直接凝华形成的**。",
    ),
  },
  {
    q: t("Why is dry ice used to keep ice cream cold when it is sent by post?", "为什么快递冰淇淋时用干冰保冷？"),
    a: t("It absorbs heat as it sublimes and leaves no liquid behind", "干冰升华吸热，而且不留下液体"),
    wrong: [
      {
        text: t("It melts into very cold water", "它熔化成很冷的水"),
        why: t("Dry ice sublimes; it never becomes liquid at normal pressure.", "在常压下干冰升华，不会变成液体。"),
      },
      { text: t("It gives out cold as it melts", "它熔化时放出冷"), why: t("It absorbs heat, and it sublimes.", "它是升华吸热。") },
    ],
    reason: t(
      "**It absorbs heat as it sublimes and leaves no liquid behind**, so the parcel stays cold and dry.",
      "**干冰升华吸热，而且不留下液体**，包裹既冷又干。",
    ),
  },
  {
    q: t("Do sublimation and deposition absorb or give out heat?", "升华和凝华分别吸热还是放热？"),
    a: t("Sublimation absorbs heat; deposition gives it out", "升华吸热，凝华放热"),
    wrong: [
      {
        text: t("Sublimation gives out heat; deposition absorbs it", "升华放热，凝华吸热"),
        why: t("Going from solid to gas needs heat.", "从固态到气态需要吸热。"),
      },
      {
        text: t("Both absorb heat", "都吸热"),
        why: t("Deposition is the reverse of sublimation, so it gives out heat.", "凝华是升华的逆过程，所以放热。"),
      },
    ],
    reason: t(
      "Solid to gas needs energy, gas to solid releases it: **sublimation absorbs heat; deposition gives it out**.",
      "固态变气态需要能量，气态变固态放出能量：**升华吸热，凝华放热**。",
    ),
  },
  {
    q: t(
      "At a concert, dry ice is dropped into warm water and a thick white mist rolls across the stage. What is the mist?",
      "舞台上把干冰放入温水中，产生大量白雾。白雾是什么？",
    ),
    a: t("Water droplets, condensed from vapour cooled by the subliming dry ice", "干冰升华吸热，使空气中的水蒸气遇冷液化成的小水滴"),
    wrong: [
      { text: t("Carbon dioxide gas", "二氧化碳气体"), why: t("Carbon dioxide gas is invisible.", "二氧化碳气体是看不见的。") },
      { text: t("Smoke from burning dry ice", "干冰燃烧产生的烟"), why: t("Dry ice does not burn.", "干冰不会燃烧。") },
    ],
    reason: t(
      "The subliming dry ice absorbs heat and chills the air, so the mist is **water droplets, condensed from vapour cooled by the subliming dry ice**.",
      "干冰升华吸热使空气变冷，所以白雾是**空气中的水蒸气遇冷液化成的小水滴**。",
    ),
  },
  {
    q: t("Why does an old freezer gather a thick layer of frost on its walls?", "冰箱冷冻室的内壁上为什么会结一层厚厚的霜？"),
    a: t("Vapour in the air let in deposits as ice on the cold walls", "进入的空气中的水蒸气在冷壁上凝华成冰"),
    wrong: [
      {
        text: t("Water leaks in and freezes", "有水漏进去结了冰"),
        why: t("The frost forms from vapour, not leaking water.", "霜来自水蒸气，而不是漏进的水。"),
      },
      {
        text: t("The walls sublime into frost", "内壁升华成了霜"),
        why: t("The walls do not change; the vapour does.", "内壁并没有变化，变化的是水蒸气。"),
      },
    ],
    reason: t(
      "Each time the door opens, moist air enters, and **vapour in the air let in deposits as ice on the cold walls**.",
      "每次开门都有潮湿空气进入，**空气中的水蒸气在冷壁上凝华成冰**。",
    ),
  },
  {
    q: t(
      "Why do the snow and ice on the ground slowly disappear on a sunny day below 0 °C?",
      "在 0 ℃ 以下的晴天里，地上的积雪为什么也会慢慢变少？",
    ),
    a: t("They sublime into vapour, absorbing heat from the sunshine", "雪升华成水蒸气，并从阳光吸热"),
    wrong: [
      { text: t("They melt", "雪熔化了"), why: t("Below 0 °C ice does not melt.", "0 ℃ 以下冰不会熔化。") },
      { text: t("They condense", "雪液化了"), why: t("Condensation is gas to liquid; snow is solid.", "液化是气态变液态，雪是固态。") },
    ],
    reason: t(
      "Below the melting point snow can still go straight to vapour: **they sublime into vapour, absorbing heat from the sunshine**.",
      "低于熔点时，雪仍可以直接变成水蒸气：**雪升华成水蒸气，并从阳光吸热**。",
    ),
  },
  {
    q: t(
      "Snowflakes form in clouds when the air is far below 0 °C. Which change of state forms most of them?",
      "云中温度远低于 0 ℃ 时形成雪花。雪花主要是哪种物态变化形成的？",
    ),
    a: t("Deposition: vapour turning straight into ice crystals", "凝华：水蒸气直接变成冰晶"),
    wrong: [
      {
        text: t("Solidifying: rain drops freezing", "凝固：雨滴冻结"),
        why: t("Frozen drops make hail or sleet, not six-pointed flakes.", "雨滴冻结形成的是冰雹或冰粒，而不是六角形的雪花。"),
      },
      { text: t("Sublimation", "升华"), why: t("Sublimation is solid to gas, the other way.", "升华是固态变气态，方向相反。") },
    ],
    reason: t(
      "The six-pointed crystals grow from vapour: **deposition: vapour turning straight into ice crystals**.",
      "六角形的冰晶是由水蒸气生长成的：**凝华：水蒸气直接变成冰晶**。",
    ),
  },
  {
    q: t("Why are mothballs placed in a wardrobe?", "为什么在衣柜里放樟脑丸？"),
    a: t("Their vapour, from sublimation, keeps insects away", "樟脑丸升华产生的气体能驱虫"),
    wrong: [
      {
        text: t("They melt and coat the clothes", "樟脑丸熔化后涂在衣服上"),
        why: t("They never melt in a wardrobe; they sublime.", "在衣柜里它们不会熔化，而是升华。"),
      },
      {
        text: t("They absorb water from the air", "它们吸收空气中的水分"),
        why: t("Their purpose is their vapour, which repels insects.", "它们的作用来自驱虫的气体。"),
      },
    ],
    reason: t(
      "Camphor sublimes slowly, and **their vapour, from sublimation, keeps insects away**.",
      "樟脑慢慢升华，**升华产生的气体能驱虫**。",
    ),
  },
];

const subFactsKp: KnowledgePointDef = {
  id: "uses-of-sublimation",
  title: t("Sublimation and deposition at work", "升华和凝华的应用"),
  explanation: t(
    `Because sublimation **absorbs heat** and leaves no liquid behind, dry ice (solid carbon dioxide) is used to keep goods cold, to make stage mist and to seed clouds for rain: as it sublimes it chills the air, and vapour in the air condenses into drops or deposits as ice crystals. Snowflakes and frost grow by **deposition**, which gives out heat.

To show sublimation of iodine, it is warmed in hot water: the water stays below iodine's melting point, so the iodine cannot melt first.

> **Watch out.** The white mist of dry ice is water, not carbon dioxide, which is invisible.`,
    `升华**吸热**而且不留下液体，所以干冰（固态二氧化碳）可用来冷藏物品、制造舞台烟雾和人工降雨：干冰升华时使空气降温，空气中的水蒸气液化成小水滴或凝华成冰晶。雪花和霜是**凝华**形成的，凝华放热。

演示碘的升华时用热水加热：水温低于碘的熔点，碘不会先熔化。

> **注意。** 干冰产生的白雾是水，而不是二氧化碳，二氧化碳是看不见的。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      subFacts,
      t("Sublimation absorbs heat; deposition gives it out; visible mist is always water.", "升华吸热，凝华放热；看得见的白雾总是水。"),
    ),
};

/** sublimationAndDeposition teaches sublimation and deposition. */
export const sublimationAndDeposition: TopicDef = {
  id: "sublimation-and-deposition",
  title: t("Sublimation and Deposition", "升华和凝华"),
  summary: t(
    "Tell sublimation from deposition, and explain dry ice, frost, snow and iodine by them.",
    "区分升华和凝华，并用它们解释干冰、霜、雪和碘的现象。",
  ),
  strand: "thermal",
  prerequisites: ["melting-and-solidifying", "condensation"],
  encompasses: [],
  intro: t(
    `Mothballs in a drawer shrink to nothing without ever turning wet. On a freezing night, feathery frost grows on the window, though no water touched it. In both a substance skips the liquid stage: solid straight to gas is **sublimation**, gas straight to solid is **deposition**.

Dry ice, solid carbon dioxide, sublimes so strongly that it is used to chill parcels, to make stage mist and even to bring rain.

In this lesson we pick out sublimation and deposition and explain how they are used.`,
    `抽屉里的樟脑丸越来越小，最后不见了，却从没变湿过。寒冷的夜晚，窗户上长出了冰花，而并没有水碰到它。在这两种现象中，物质都跳过了液态：固态直接变成气态叫做**升华**，气态直接变成固态叫做**凝华**。

干冰（固态二氧化碳）升华得非常剧烈，可以用来冷藏包裹、制造舞台烟雾，甚至人工降雨。

这节课辨别升华和凝华，并了解它们的应用。`,
  ),
  knowledgePoints: [subOrDep, subFactsKp],
};

// Changes of state around us

const changeCats = {
  melting: { name: t("melting", "熔化"), not: t("Melting is solid to liquid.", "熔化是固态变液态。") },
  solidifying: { name: t("solidifying", "凝固"), not: t("Solidifying is liquid to solid.", "凝固是液态变固态。") },
  vaporization: { name: t("vaporization", "汽化"), not: t("Vaporization is liquid to gas.", "汽化是液态变气态。") },
  liquefaction: { name: t("liquefaction", "液化"), not: t("Liquefaction is gas to liquid.", "液化是气态变液态。") },
  sublimation: { name: t("sublimation", "升华"), not: t("Sublimation is solid to gas.", "升华是固态变气态。") },
  deposition: { name: t("deposition", "凝华"), not: t("Deposition is gas to solid.", "凝华是气态变固态。") },
} as const;

type Change = keyof typeof changeCats;

const changeCases: readonly Case<Change>[] = [
  {
    q: t("Dew forms on leaves on a summer morning. Which change of state is it?", "夏天早晨叶子上出现露珠。这是哪种物态变化？"),
    k: "liquefaction",
    reason: t("Vapour becomes liquid drops: **liquefaction**.", "水蒸气变成小水滴：**液化**。"),
  },
  {
    q: t("Frost covers the grass on a winter morning. Which change of state is it?", "冬天早晨草地上覆盖着霜。这是哪种物态变化？"),
    k: "deposition",
    reason: t("Vapour becomes ice crystals directly: **deposition**.", "水蒸气直接变成冰晶：**凝华**。"),
  },
  {
    q: t(
      '"White air" appears around an ice cream on a hot day. Which change of state forms it?',
      '热天里冰淇淋周围冒"白气"。"白气"是哪种物态变化形成的？',
    ),
    k: "liquefaction",
    reason: t("Vapour in the air is cooled into droplets: **liquefaction**.", "空气中的水蒸气遇冷变成小水滴：**液化**。"),
  },
  {
    q: t("An ice cream drips as it softens in the sun. Which change of state is it?", "冰淇淋在阳光下变软、滴落。这是哪种物态变化？"),
    k: "melting",
    reason: t("Solid becomes liquid: **melting**.", "固态变液态：**熔化**。"),
  },
  {
    q: t(
      "Water in an ice tray becomes ice cubes in the freezer. Which change of state is it?",
      "冰格里的水在冷冻室里结成冰块。这是哪种物态变化？",
    ),
    k: "solidifying",
    reason: t("Liquid becomes solid: **solidifying**.", "液态变固态：**凝固**。"),
  },
  {
    q: t("A puddle dries up in the sun. Which change of state is it?", "水洼在阳光下干了。这是哪种物态变化？"),
    k: "vaporization",
    reason: t("Liquid becomes vapour: **vaporization**, by evaporation.", "液态变气态：**汽化**（蒸发）。"),
  },
  {
    q: t("Mothballs shrink in a wardrobe. Which change of state is it?", "衣柜里的樟脑丸变小了。这是哪种物态变化？"),
    k: "sublimation",
    reason: t("Solid becomes gas directly: **sublimation**.", "固态直接变气态：**升华**。"),
  },
  {
    q: t("Fog fills a valley on a cool morning. Which change of state forms it?", "凉爽的早晨，山谷里起了雾。雾是哪种物态变化形成的？"),
    k: "liquefaction",
    reason: t("Vapour becomes droplets: **liquefaction**.", "水蒸气变成小水滴：**液化**。"),
  },
  {
    q: t("Molten wax from a candle hardens on the table. Which change of state is it?", "蜡烛流下的蜡油在桌上变硬。这是哪种物态变化？"),
    k: "solidifying",
    reason: t("Liquid becomes solid: **solidifying**.", "液态变固态：**凝固**。"),
  },
  {
    q: t("Sweat on your skin dries on a breezy day. Which change of state is it?", "有风的天气里，皮肤上的汗干了。这是哪种物态变化？"),
    k: "vaporization",
    reason: t("Liquid becomes vapour: **vaporization**.", "液态变气态：**汽化**。"),
  },
  {
    q: t("Ice on a pond turns to water in spring. Which change of state is it?", "春天池塘里的冰化成了水。这是哪种物态变化？"),
    k: "melting",
    reason: t("Solid becomes liquid: **melting**.", "固态变液态：**熔化**。"),
  },
  {
    q: t(
      "Ice flowers grow on the inside of a window on a bitterly cold night. Which change of state is it?",
      "严寒的夜晚，窗户内表面长出冰花。这是哪种物态变化？",
    ),
    k: "deposition",
    reason: t("Vapour becomes ice directly: **deposition**.", "水蒸气直接变成冰：**凝华**。"),
  },
  {
    q: t(
      "A block of dry ice in a box disappears without a trace of liquid. Which change of state is it?",
      "盒子里的干冰消失了，没有留下任何液体。这是哪种物态变化？",
    ),
    k: "sublimation",
    reason: t("Solid becomes gas directly: **sublimation**.", "固态直接变气态：**升华**。"),
  },
  {
    q: t("Water boils away from a pan left on the stove. Which change of state is it?", "忘在炉子上的锅里的水烧干了。这是哪种物态变化？"),
    k: "vaporization",
    reason: t("Liquid becomes vapour by boiling: **vaporization**.", "液态沸腾变成气态：**汽化**。"),
  },
  {
    q: t("Molten steel is poured into a mould and sets. Which change of state is it?", "钢水浇入模具后凝成钢件。这是哪种物态变化？"),
    k: "solidifying",
    reason: t("Liquid becomes solid: **solidifying**.", "液态变固态：**凝固**。"),
  },
  {
    q: t("Butter in a hot pan turns to liquid. Which change of state is it?", "黄油在热锅里化成液体。这是哪种物态变化？"),
    k: "melting",
    reason: t("Solid becomes liquid: **melting**.", "固态变液态：**熔化**。"),
  },
  {
    q: t(
      "A hard-frozen snowman shrinks over a sunny week while the temperature stays below 0 °C. Which change of state is it?",
      "气温一直低于 0 ℃ 的晴朗一周里，冻硬的雪人变小了。这是哪种物态变化？",
    ),
    k: "sublimation",
    reason: t("Snow becomes vapour directly: **sublimation**.", "雪直接变成水蒸气：**升华**。"),
  },
  {
    q: t("Rime forms on trees on a freezing foggy night. Which change of state is it?", "寒冷的雾夜，树上结了雾凇。这是哪种物态变化？"),
    k: "deposition",
    reason: t("Vapour becomes ice directly: **deposition**.", "水蒸气直接变成冰：**凝华**。"),
  },
];

const nameTheChange: KnowledgePointDef = {
  id: "name-the-change-of-state",
  title: t("Naming the change of state", "判断物态变化"),
  explanation: t(
    `Matter has three states, solid, liquid and gas, and six changes between them:

| From | To | Change | Heat |
| --- | --- | --- | --- |
| solid | liquid | melting | absorbed |
| liquid | solid | solidifying | given out |
| liquid | gas | vaporization | absorbed |
| gas | liquid | liquefaction | given out |
| solid | gas | sublimation | absorbed |
| gas | solid | deposition | given out |

To name a change, find the state **before** and the state **after**.

> **Watch out.** Visible mist, fog, dew and "white air" are liquid: they come from liquefaction. Frost, rime and snow are solid formed from vapour: deposition.`,
    `物质有固态、液态、气态三种状态，它们之间有六种物态变化：

| 初态 | 末态 | 物态变化 | 吸放热 |
| --- | --- | --- | --- |
| 固态 | 液态 | 熔化 | 吸热 |
| 液态 | 固态 | 凝固 | 放热 |
| 液态 | 气态 | 汽化 | 吸热 |
| 气态 | 液态 | 液化 | 放热 |
| 固态 | 气态 | 升华 | 吸热 |
| 气态 | 固态 | 凝华 | 放热 |

判断物态变化，要找出变化**前**和变化**后**的状态。

> **注意。** 看得见的雾、露和"白气"是液态的，由液化形成；霜、雾凇、雪是水蒸气直接形成的固态，由凝华形成。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      changeCats,
      changeCases,
      t("Name the state before and after, then the change between them.", "先确定变化前后的状态，再确定物态变化。"),
    ),
};

const heatCats = {
  absorb: { name: t("it absorbs heat", "吸热"), not: t("Melting, vaporization and sublimation absorb heat.", "熔化、汽化、升华吸热。") },
  release: {
    name: t("it gives out heat", "放热"),
    not: t("Solidifying, liquefaction and deposition give out heat.", "凝固、液化、凝华放热。"),
  },
} as const;

const heatCases: readonly Case<keyof typeof heatCats>[] = [
  {
    q: t("Ice cubes melt in a glass of juice. Does the ice absorb or give out heat?", "果汁里的冰块熔化。冰吸热还是放热？"),
    k: "absorb",
    reason: t("Melting **absorbs heat**, cooling the juice.", "熔化**吸热**，使果汁变凉。"),
  },
  {
    q: t("Water freezes in a cellar on a winter night. Does the water absorb or give out heat?", "冬夜菜窖里的水结冰。水吸热还是放热？"),
    k: "release",
    reason: t("Solidifying **gives out heat**.", "凝固**放热**。"),
  },
  {
    q: t("Sweat evaporates from your skin. Does the sweat absorb or give out heat?", "汗水从皮肤上蒸发。汗水吸热还是放热？"),
    k: "absorb",
    reason: t("Vaporization **absorbs heat**, cooling the body.", "汽化**吸热**，使身体降温。"),
  },
  {
    q: t("Steam condenses on your hand. Does the steam absorb or give out heat?", "水蒸气在手上液化。水蒸气吸热还是放热？"),
    k: "release",
    reason: t("Liquefaction **gives out heat**, which is why steam scalds.", "液化**放热**，所以水蒸气会烫伤人。"),
  },
  {
    q: t(
      "Dry ice sublimes in a box of ice cream. Does the dry ice absorb or give out heat?",
      "装冰淇淋的箱子里的干冰升华。干冰吸热还是放热？",
    ),
    k: "absorb",
    reason: t("Sublimation **absorbs heat**, keeping the ice cream cold.", "升华**吸热**，使冰淇淋保持低温。"),
  },
  {
    q: t("Frost forms on a window. Does the water vapour absorb or give out heat?", "窗户上结霜。水蒸气吸热还是放热？"),
    k: "release",
    reason: t("Deposition **gives out heat**.", "凝华**放热**。"),
  },
  {
    q: t(
      "Alcohol wiped on a feverish child's forehead dries. Does the alcohol absorb or give out heat?",
      "给发烧的孩子额头擦酒精，酒精很快干了。酒精吸热还是放热？",
    ),
    k: "absorb",
    reason: t("Evaporation **absorbs heat**, lowering the temperature.", "蒸发**吸热**，起降温作用。"),
  },
  {
    q: t(
      "The refrigerant in a fridge turns from gas to liquid in the pipes at the back. Does it absorb or give out heat?",
      "冰箱背后管道里的制冷剂由气态变成液态。它吸热还是放热？",
    ),
    k: "release",
    reason: t("Liquefaction **gives out heat**, which is why the back of a fridge is warm.", "液化**放热**，所以冰箱背后是热的。"),
  },
  {
    q: t(
      "The refrigerant turns from liquid to gas in the pipes inside the freezer. Does it absorb or give out heat?",
      "冷冻室内管道里的制冷剂由液态变成气态。它吸热还是放热？",
    ),
    k: "absorb",
    reason: t("Vaporization **absorbs heat**, cooling the inside of the fridge.", "汽化**吸热**，使冰箱内部降温。"),
  },
  {
    q: t("Molten iron sets into a casting. Does the iron absorb or give out heat?", "铁水凝固成铸件。铁吸热还是放热？"),
    k: "release",
    reason: t("Solidifying **gives out heat**.", "凝固**放热**。"),
  },
  {
    q: t("Snow turns to water on a sunny spring day. Does the snow absorb or give out heat?", "晴朗的春日里雪化成水。雪吸热还是放热？"),
    k: "absorb",
    reason: t("Melting **absorbs heat**, which is why it feels colder while snow melts.", "熔化**吸热**，所以化雪时感觉更冷。"),
  },
  {
    q: t("Dew forms on grass at night. Does the water vapour absorb or give out heat?", "夜间草叶上形成露珠。水蒸气吸热还是放热？"),
    k: "release",
    reason: t("Liquefaction **gives out heat**.", "液化**放热**。"),
  },
];

const absorbOrRelease: KnowledgePointDef = {
  id: "absorbs-or-gives-out-heat",
  title: t("Absorbing or giving out heat", "吸热还是放热"),
  explanation: t(
    `Every change of state involves heat. The three changes that take a substance towards a more spread-out state, **melting**, **vaporization** and **sublimation**, absorb heat. Their reverses, **solidifying**, **liquefaction** and **deposition**, give out heat.

A fridge uses both: inside, a liquid vaporizes and absorbs heat; behind, the vapour is compressed and liquefies, giving the heat out to the room.

> **Watch out.** "Cold" is not given out. Ice cools a drink by absorbing heat as it melts.`,
    `每种物态变化都伴随吸热或放热。物质由固态到液态到气态方向的三种变化，即**熔化**、**汽化**、**升华**，都吸热；它们的逆过程，即**凝固**、**液化**、**凝华**，都放热。

冰箱同时利用了两者：冰箱内部，制冷剂汽化吸热；冰箱背后，制冷剂被压缩后液化放热，把热量散到室内。

> **注意。** 并没有"放冷"这回事。冰块使饮料变凉，是因为冰熔化时吸热。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      heatCats,
      heatCases,
      t("Solid → liquid → gas absorbs heat; the reverse gives it out.", "固 → 液 → 气方向吸热，反方向放热。"),
    ),
};

const cycleFacts: readonly Situation[] = [
  {
    q: t("How does water from the sea get into the clouds?", "海洋中的水是怎样进入云中的？"),
    a: t("It evaporates, and the vapour rises and condenses or deposits in the cold air", "水蒸发成水蒸气，上升后在冷空气中液化或凝华"),
    wrong: [
      {
        text: t("Waves throw it up into the sky", "海浪把水抛上天空"),
        why: t("Water rises as invisible vapour.", "水是以看不见的水蒸气形式上升的。"),
      },
      { text: t("It sublimes from the sea", "从海面升华"), why: t("Sea water is liquid; it evaporates.", "海水是液态的，是蒸发。") },
    ],
    reason: t(
      "Sunshine warms the sea: **it evaporates, and the vapour rises and condenses or deposits in the cold air** into droplets and crystals.",
      "阳光使海水升温：**水蒸发成水蒸气，上升后在冷空气中液化成小水滴或凝华成小冰晶**。",
    ),
  },
  {
    q: t("What are clouds made of?", "云是由什么组成的？"),
    a: t("Tiny drops of water and tiny crystals of ice", "小水滴和小冰晶"),
    wrong: [
      { text: t("Water vapour", "水蒸气"), why: t("Water vapour is invisible; clouds are visible.", "水蒸气看不见，而云是看得见的。") },
      {
        text: t("Smoke and dust", "烟和灰尘"),
        why: t("Clouds are water, though dust helps drops form.", "云是水，灰尘只是帮助水滴形成。"),
      },
    ],
    reason: t(
      "A cloud is visible, so it is not vapour: it is **tiny drops of water and tiny crystals of ice**.",
      "云看得见，所以不是水蒸气：它由**小水滴和小冰晶**组成。",
    ),
  },
  {
    q: t("Hailstones fall in a summer storm. How do they form?", "夏天暴雨中下冰雹。冰雹是怎样形成的？"),
    a: t("Water drops are carried up into freezing air and solidify", "水滴被上升气流带到很冷的高空，凝固成冰"),
    wrong: [
      {
        text: t("Vapour deposits as hail near the ground", "地面附近的水蒸气凝华成冰雹"),
        why: t("Hail forms high in the storm cloud, from drops freezing.", "冰雹在高空的雷雨云中由水滴凝固形成。"),
      },
      {
        text: t("Snowflakes melt and refreeze on the ground", "雪花在地面上融化后再冻结"),
        why: t("Hail is already solid when it falls.", "冰雹落下时已经是固态。"),
      },
    ],
    reason: t(
      "Strong updraughts carry drops into freezing air: **water drops are carried up into freezing air and solidify**, growing in layers.",
      "强烈的上升气流把水滴带到冷空气中：**水滴凝固成冰**，并一层层长大。",
    ),
  },
  {
    q: t("Why should we save water, if water goes round and round in the water cycle?", "既然水在自然界中循环，我们为什么还要节约用水？"),
    a: t("Fresh water we can use is limited and unevenly spread", "可利用的淡水资源有限，而且分布不均"),
    wrong: [
      {
        text: t("Water is destroyed when it evaporates", "水蒸发后就消失了"),
        why: t("Evaporated water comes back as rain; it is not destroyed.", "蒸发的水会以雨的形式回来，并没有消失。"),
      },
      {
        text: t("The water cycle has stopped", "水循环已经停止"),
        why: t("The water cycle continues, but usable fresh water is scarce.", "水循环一直在进行，但可利用的淡水稀少。"),
      },
    ],
    reason: t(
      "Most water is salt sea water or locked in ice: **fresh water we can use is limited and unevenly spread**, and much is polluted.",
      "地球上的水大多是海水或冰川：**可利用的淡水资源有限，而且分布不均**，许多还被污染了。",
    ),
  },
  {
    q: t(
      "Snow on high mountains in spring feeds rivers. Which change of state is this?",
      "春天高山上的积雪为河流补充水量。这是哪种物态变化？",
    ),
    a: t("Melting", "熔化"),
    wrong: [
      {
        text: t("Sublimation", "升华"),
        why: t("The snow becomes liquid water that flows, so it melts.", "雪变成了流动的液态水，所以是熔化。"),
      },
      { text: t("Liquefaction", "液化"), why: t("Liquefaction is gas to liquid; snow is solid.", "液化是气态变液态，雪是固态。") },
    ],
    reason: t("Solid snow becomes liquid water: **melting**.", "固态的雪变成液态的水：**熔化**。"),
  },
  {
    q: t("Rain falls from clouds when what happens?", "云中的什么变化导致下雨？"),
    a: t("Droplets join into drops too heavy to stay up, and ice crystals melt as they fall", "小水滴合并成大水滴，小冰晶下落时熔化"),
    wrong: [
      {
        text: t("Water vapour suddenly becomes heavy", "水蒸气突然变重"),
        why: t("Rain is liquid drops that grew large.", "雨是长大了的液态水滴。"),
      },
      { text: t("The cloud boils", "云沸腾了"), why: t("Clouds are cold; nothing boils.", "云是冷的，没有东西在沸腾。") },
    ],
    reason: t(
      "**Droplets join into drops too heavy to stay up, and ice crystals melt as they fall**, reaching the ground as rain.",
      "**小水滴合并成大水滴，小冰晶下落时熔化**，到达地面就是雨。",
    ),
  },
  {
    q: t("In the water cycle, which changes of state absorb heat?", "水循环中，哪些物态变化吸热？"),
    a: t("Evaporation of sea water and melting of snow and ice", "海水蒸发和冰雪熔化"),
    wrong: [
      {
        text: t("Formation of clouds, dew and frost", "云、露和霜的形成"),
        why: t("Those are liquefaction and deposition, which give out heat.", "它们是液化和凝华，都放热。"),
      },
      { text: t("Freezing of rivers in winter", "冬天河水结冰"), why: t("Freezing gives out heat.", "结冰是凝固，放热。") },
    ],
    reason: t(
      "Vaporization and melting absorb heat: **evaporation of sea water and melting of snow and ice**.",
      "汽化和熔化吸热：**海水蒸发和冰雪熔化**。",
    ),
  },
  {
    q: t("Why is it often colder while snow is melting than while it is falling?", '为什么"下雪不冷化雪冷"？'),
    a: t("Melting snow absorbs heat from the air", "雪熔化时从空气中吸热"),
    wrong: [
      {
        text: t("Melting snow gives out cold", "雪熔化时放出冷"),
        why: t("There is no 'cold' to give out; melting absorbs heat.", '没有"冷"可放，熔化是吸热。'),
      },
      {
        text: t("Falling snow absorbs heat", "下雪时吸热"),
        why: t("Snow forming in the clouds gives out heat.", "云中雪的形成是放热的。"),
      },
    ],
    reason: t(
      "**Melting snow absorbs heat from the air**, lowering the temperature; snow forming by deposition gave out heat.",
      "**雪熔化时从空气中吸热**，使气温降低；而下雪时凝华放热。",
    ),
  },
  {
    q: t(
      "Drops of water inside a plastic bag over a potted plant in the sun show what?",
      "阳光下套在盆栽上的塑料袋内壁出现水珠，这说明了什么？",
    ),
    a: t("Water evaporates from the plant and condenses on the cooler bag", "植物中的水蒸发，在较冷的袋壁上液化"),
    wrong: [
      { text: t("The plastic bag makes water", "塑料袋产生了水"), why: t("The bag only collects it.", "塑料袋只是收集了水。") },
      {
        text: t("Water deposits as ice on the bag", "水蒸气在袋上凝华成冰"),
        why: t("The drops are liquid, so it is liquefaction.", "水珠是液态的，所以是液化。"),
      },
    ],
    reason: t(
      "It is a small water cycle: **water evaporates from the plant and condenses on the cooler bag**.",
      "这是一个小小的水循环：**植物中的水蒸发，在较冷的袋壁上液化**。",
    ),
  },
  {
    q: t("What powers the water cycle?", "水循环的能量来自哪里？"),
    a: t("Energy from the Sun", "太阳能"),
    wrong: [
      {
        text: t("The Earth's rotation", "地球自转"),
        why: t("Rotation moves winds, but the Sun's heat lifts the water.", "自转影响风向，但把水送上天空的是太阳的热。"),
      },
      { text: t("The Moon's pull", "月球的引力"), why: t("The Moon raises tides, not evaporation.", "月球引起潮汐，而不是蒸发。") },
    ],
    reason: t(
      "The Sun's heat evaporates water and drives the winds: **energy from the Sun**.",
      "太阳的热使水蒸发并推动大气运动：**太阳能**。",
    ),
  },
];

const waterCycle: KnowledgePointDef = {
  id: "the-water-cycle",
  title: t("The water cycle", "水循环"),
  explanation: t(
    `Water on the Earth moves round in a **cycle**, powered by the Sun. Sea, lake and plant water **evaporates**; the vapour rises and cools, and **condenses** into droplets or **deposits** as ice crystals, forming clouds. Drops and crystals grow and fall as rain, snow or hail; snow and ice **melt** and run into rivers and the sea. Each step is a change of state, absorbing or giving out heat.

Though water keeps cycling, the **fresh water** people can use is a very small share of it, and must be saved and kept clean.

> **Watch out.** Clouds, fog and rain are liquid or solid; the vapour that carries water upward is invisible.`,
    `地球上的水在太阳的推动下不断**循环**。海洋、湖泊和植物中的水**蒸发**成水蒸气；水蒸气上升遇冷，**液化**成小水滴或**凝华**成小冰晶，形成云。小水滴和小冰晶长大后以雨、雪或冰雹的形式落下；冰雪**熔化**后汇入江河，流入海洋。每一步都是物态变化，伴随吸热或放热。

尽管水在不断循环，但人类可以利用的**淡水**只占很小一部分，我们要节约用水，保护水资源。

> **注意。** 云、雾、雨是液态或固态的；把水带上天空的水蒸气是看不见的。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      cycleFacts,
      t(
        "Follow the water: evaporate, rise, condense or deposit, fall, melt, flow.",
        "跟着水走：蒸发、上升、液化或凝华、降落、熔化、流动。",
      ),
    ),
};

/** changesOfStateAround teaches naming the changes of state in everyday phenomena, their heat, and the water cycle. */
export const changesOfStateAround: TopicDef = {
  id: "changes-of-state-in-daily-life",
  title: t("Changes of State Around Us", "物态变化与水循环"),
  summary: t(
    'Name the change of state behind frost, dew, fog, "white air" and more, say whether it absorbs or gives out heat, and follow the water cycle.',
    '判断霜、露、雾、"白气"等现象的物态变化，说出吸热还是放热，并描述水循环。',
  ),
  strand: "thermal",
  prerequisites: ["sublimation-and-deposition"],
  encompasses: [
    { topic: "sublimation-and-deposition", weight: 0.3 },
    { topic: "condensation", weight: 0.3 },
    { topic: "melting-and-solidifying", weight: 0.2 },
  ],
  intro: t(
    `Six changes of state link solid, liquid and gas, and you meet all of them every day: dew and frost on the grass, fog in the valley, the "white air" around an ice cream, a puddle drying, ice cubes melting in a drink.

Three of the changes absorb heat and three give it out, which explains why sweating cools you, why steam scalds, and why it feels colder while snow melts. Together they drive the great **water cycle** of the Earth.

In this lesson we name the change behind each everyday sight, say which way the heat goes, and follow water round its cycle.`,
    `固态、液态、气态之间有六种物态变化，每天都能遇到：草地上的露和霜、山谷里的雾、冰淇淋周围的"白气"、水洼变干、饮料里的冰块熔化。

其中三种吸热，三种放热，这解释了出汗为什么能降温、水蒸气为什么会烫伤人、"化雪"时为什么更冷。它们共同推动着地球上巨大的**水循环**。

这节课判断日常现象背后的物态变化，说出热的去向，并跟随水完成一次循环。`,
  ),
  knowledgePoints: [nameTheChange, absorbOrRelease, waterCycle],
};
