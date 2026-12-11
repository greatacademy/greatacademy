import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { CircuitPart } from "@ga/subject-physics";
import { circuit, graph, qty, quantityProblem, show } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string): Q => {
  const [m = "", e] = String(x).split("e");
  return e === undefined ? Q.parse(m) : Q.parse(m).mul(Q.of(10).pow(Number(e)));
};

/** bankKP makes a knowledge point that asks the situations of a bank. */
const bankKP = (id: string, title: Text, explanation: Text, items: readonly Situation[], check: Text): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => fromBank(rng, items, check),
});

/** sortKP makes a knowledge point that sorts cases into categories. */
const sortKP = <K extends string>(
  id: string,
  title: Text,
  explanation: Text,
  categories: Record<K, Category>,
  cases: readonly Case<K>[],
  check: Text,
): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => classify(rng, categories, cases, check),
});

type Pt = readonly [number, number];
const part = (kind: CircuitPart["kind"], from: Pt, to: Pt, extra: Partial<CircuitPart> = {}): CircuitPart => ({
  kind,
  from: [from[0], from[1]],
  to: [to[0], to[1]],
  ...extra,
});
const wire = (from: Pt, to: Pt) => part("wire", from, to);

// Comparing the heat values of fuels

const fuelBank: readonly Situation[] = [
  {
    q: t(
      "To compare the heat values of alcohol and kerosene, what must be the same for the two fuels?",
      "比较酒精和煤油的热值时，两种燃料的什么必须相同？",
    ),
    a: t("Their masses", "质量"),
    wrong: [
      {
        text: t("Their volumes", "体积"),
        why: t("Heat value is per kilogram, so equal masses are compared.", "热值是对单位质量而言的，要比较质量相同的燃料。"),
      },
      {
        text: t("How long they burn", "燃烧的时间"),
        why: t("Each must burn out completely, however long that takes.", "每种燃料都要完全燃尽，不论用多长时间。"),
      },
    ],
    reason: t(
      "The heat value is the heat of 1 kg burnt completely, so the fuels are compared **at equal masses**.",
      "热值是 1 kg 燃料完全燃烧放出的热量，所以要比较**质量相同**的燃料。",
    ),
  },
  {
    q: t("In the fuel experiment, how is the heat each fuel gives out shown?", "比较燃料热值的实验中，用什么反映燃料放出热量的多少？"),
    a: t("By how much the temperature of the water rises", "水升高的温度"),
    wrong: [
      {
        text: t("By how long the fuel burns", "燃料燃烧的时间"),
        why: t("A fuel may burn slowly and still give out little heat.", "燃料可能烧得很慢，放出的热量却不多。"),
      },
      { text: t("By how bright the flame is", "火焰的亮度"), why: t("Brightness is not a measure of heat.", "亮度不能衡量热量。") },
    ],
    reason: t(
      "Equal masses of water, warmed by each fuel: the larger **rise in temperature** means more heat (the method of conversion).",
      "用两种燃料分别加热质量相同的水，**水升高的温度**越多，放出的热量越多（转换法）。",
    ),
  },
  {
    q: t("When are the temperatures of the water read for the comparison?", "什么时候读出水的温度来比较？"),
    a: t("After each fuel has burnt out completely", "燃料完全燃尽之后"),
    wrong: [
      {
        text: t("After both have burnt for the same time", "燃烧相同时间之后"),
        why: t("That compares how fast they burn, not their heat values.", "那比较的是燃烧快慢，不是热值。"),
      },
      {
        text: t("As soon as the water starts to warm", "水刚开始变热时"),
        why: t("Most of the fuel has not burnt yet.", "大部分燃料还没有燃烧。"),
      },
    ],
    reason: t(
      "The heat value counts the heat of **complete** burning, so wait until **each fuel has burnt out**.",
      "热值对应的是**完全燃烧**放出的热量，所以要等**燃料全部燃尽**。",
    ),
  },
  {
    q: t("Apart from the fuels' masses, what else must be kept the same?", "除了燃料的质量，还要控制什么相同？"),
    a: t("The mass and starting temperature of the water", "水的质量和初温"),
    wrong: [
      {
        text: t("The time each fuel burns", "燃料燃烧的时间"),
        why: t("Each fuel burns until it is used up.", "每种燃料都要烧到燃尽为止。"),
      },
      { text: t("The final temperature of the water", "水的末温"), why: t("That is the result being compared.", "末温正是要比较的结果。") },
    ],
    reason: t(
      "Only the fuel may differ: the water heated must have **the same mass and starting temperature** (controlling variables).",
      "只能让燃料不同，被加热的水要**质量和初温相同**（控制变量法）。",
    ),
  },
  {
    q: t(
      "A heat value worked out from this experiment comes out much smaller than the book's. Why?",
      "根据这个实验算出的热值比课本上的小得多。原因是什么？",
    ),
    a: t(
      "Heat is lost to the air and the beaker, and the fuel may not burn completely",
      "有热量散失到空气和烧杯中，燃料也可能没有完全燃烧",
    ),
    wrong: [
      {
        text: t("The water's specific heat changes as it warms", "水的比热容随温度改变"),
        why: t("It barely changes; the losses are the reason.", "水的比热容几乎不变，原因是热量损失。"),
      },
      { text: t("The thermometer reads too high", "温度计示数偏高"), why: t("That would make the result larger.", "那会使结果偏大。") },
    ],
    reason: t(
      "Not all the heat reaches the water: **some heats the air and the beaker, and the burning is not complete**, so the result is too small.",
      "放出的热量并没有全部被水吸收：**一部分散失到空气和烧杯中，燃料也未完全燃烧**，所以结果偏小。",
    ),
  },
  {
    q: t("In which order is the apparatus put together?", "组装实验器材的顺序是怎样的？"),
    a: t("From the bottom up: the burner first, then the beaker, then the thermometer", "自下而上：先放燃具，再放烧杯，最后固定温度计"),
    wrong: [
      {
        text: t("From the top down: the thermometer first", "自上而下：先固定温度计"),
        why: t("The beaker's height must suit the flame, which is set first.", "烧杯的高度要根据火焰确定，所以先放燃具。"),
      },
      { text: t("In any order", "顺序任意"), why: t("The flame decides where the beaker goes.", "火焰的位置决定烧杯放在哪里。") },
    ],
    reason: t(
      "The beaker must sit in the hottest part of the flame and the thermometer must hang in the water, so build **from the bottom up**.",
      "烧杯要用外焰加热，温度计要浸在水中，所以要**自下而上**组装。",
    ),
  },
  {
    q: t(
      "Two fuels of equal mass heat equal masses of water. The water heated by fuel A rises 30 °C, that heated by B rises 20 °C. Which fuel has the larger heat value?",
      "质量相同的两种燃料分别加热质量相同的水，燃料 A 使水升温 30 °C，燃料 B 使水升温 20 °C。哪种燃料的热值大？",
    ),
    a: t("Fuel A", "燃料 A"),
    wrong: [
      { text: t("Fuel B", "燃料 B"), why: t("B warmed the water less, so it gave out less heat.", "B 使水升温少，放出的热量少。") },
      { text: t("They are the same", "一样大"), why: t("The rises differ, so the heats differ.", "升高的温度不同，放出的热量就不同。") },
    ],
    reason: t(
      "Equal masses of water: the larger rise means more heat from the same mass of fuel, so **fuel A** has the larger heat value.",
      "水的质量相同，升温多说明相同质量的燃料放热多，所以**燃料 A** 的热值大。",
    ),
  },
  {
    q: t(
      "How is the fuel experiment unlike the experiment comparing how substances absorb heat?",
      "比较燃料热值的实验与比较不同物质吸热能力的实验有什么不同？",
    ),
    a: t(
      "Here the fuels differ and the water is the same; there the heaters are the same and the liquids differ",
      "这里燃料不同、被加热的水相同；那里加热器相同、被加热的液体不同",
    ),
    wrong: [
      {
        text: t("They are the same experiment", "两个实验完全相同"),
        why: t("Each keeps a different thing the same.", "两个实验控制相同的因素不同。"),
      },
      {
        text: t("Here the heating time is kept the same", "这里要控制加热时间相同"),
        why: t(
          "Here each fuel burns out; equal times belong to the other experiment.",
          "这里燃料要燃尽，控制加热时间相同是另一个实验的做法。",
        ),
      },
    ],
    reason: t(
      "The fuel experiment varies **the fuel** and heats **the same water**; the absorption experiment uses **the same heater** on **different liquids**.",
      "热值实验改变的是**燃料**、加热**相同的水**；吸热能力实验用**相同的加热器**加热**不同的液体**。",
    ),
  },
  {
    q: t("Why is the burner weighed before and after the experiment?", "为什么实验前后都要称量燃具（连同燃料）的质量？"),
    a: t("To find the mass of fuel burnt", "为了求出燃烧掉的燃料质量"),
    wrong: [
      { text: t("To find the mass of the water", "为了求出水的质量"), why: t("The water is weighed separately.", "水是另外称量的。") },
      {
        text: t("To find the heat value directly", "为了直接得到热值"),
        why: t("The heat value needs the heat too, from the water.", "求热值还需要由水求出的热量。"),
      },
    ],
    reason: t(
      "The difference of the two masses is **the mass of fuel burnt**, the $m$ in $q = \\dfrac{Q}{m}$.",
      "两次质量之差就是**燃烧掉的燃料质量**，即 $q = \\dfrac{Q}{m}$ 中的 $m$。",
    ),
  },
  {
    q: t("Why should the water not be allowed to boil during the fuel experiment?", "燃料实验中为什么不能让水沸腾？"),
    a: t(
      "Boiling water stays at the same temperature, so its rise no longer shows the heat",
      "水沸腾后温度不再升高，升高的温度就不能反映吸收的热量",
    ),
    wrong: [
      { text: t("Boiling water is dangerous to the burner", "沸水会损坏燃具"), why: t("That is not the reason.", "这不是原因。") },
      {
        text: t("Boiling makes the fuel burn faster", "沸腾会使燃料烧得更快"),
        why: t("The fuel does not feel whether the water boils.", "燃料燃烧的快慢与水是否沸腾无关。"),
      },
    ],
    reason: t(
      "While it boils the water's temperature stays put however much heat it takes in, so **the rise would no longer measure the heat**: use enough water.",
      "水沸腾时吸热但温度不变，**升高的温度就不能衡量吸收的热量**，所以水要足够多。",
    ),
  },
  {
    q: t("What methods does the fuel experiment use?", "比较燃料热值的实验用到了哪些研究方法？"),
    a: t("Controlling variables and conversion", "控制变量法和转换法"),
    wrong: [
      {
        text: t("Equivalent substitution only", "只用了等效替代法"),
        why: t("Nothing here stands in for something else.", "实验中没有用一个量等效替代另一个量。"),
      },
      { text: t("Models only", "只用了模型法"), why: t("No model is built.", "实验中没有建立模型。") },
    ],
    reason: t(
      "Equal masses of fuel and water keep the other factors fixed (**controlling variables**); the rise in temperature shows the heat (**conversion**).",
      "燃料和水的质量相同，控制其他因素不变（**控制变量法**）；用升高的温度反映放出的热量（**转换法**）。",
    ),
  },
  {
    q: t(
      "A student burns the fuels until the water in one beaker boils and then stops both. What is wrong?",
      "某同学加热到一杯水沸腾就同时熄灭两个燃具。这样做错在哪里？",
    ),
    a: t("The fuels have not burnt out, so unequal masses have burnt", "燃料没有燃尽，燃烧掉的质量不相等"),
    wrong: [
      { text: t("Nothing: that is the right way", "没有错，就应该这样做"), why: t("Each fuel must burn out.", "每种燃料都要燃尽。") },
      {
        text: t("The water should have been colder", "水的初温应更低"),
        why: t("The starting temperature only has to be the same for both.", "初温只要两杯相同即可。"),
      },
    ],
    reason: t(
      "Stopping early compares partly burnt fuels: **unknown and unequal masses** have burnt. Let each burn out, with enough water not to boil.",
      "中途熄灭时燃料只烧了一部分，**燃烧掉的质量未知且不相等**。应让燃料燃尽，并用足量的水以免沸腾。",
    ),
  },
];

const fuelSetup = bankKP(
  "setting-up-the-fuel-experiment",
  t("The experiment comparing fuels", "比较不同燃料热值的实验方法"),
  t(
    `To compare the heat values of two fuels:
- burn **equal masses** of them **until they burn out**;
- with each, heat water of **the same mass and starting temperature**;
- the fuel that warms its water **more** gives out more heat, so has the larger heat value (conversion; controlling variables).

Build the apparatus **from the bottom up**, and use enough water that it does not boil.

> **Watch out.** Do not compare the fuels after equal times: that measures how fast they burn, not their heat values.`,
    `比较两种燃料的热值：
- 取**质量相同**的两种燃料，让它们**完全燃尽**；
- 分别加热**质量和初温都相同**的水；
- 使水升温**多**的燃料放热多，热值大（转换法、控制变量法）。

器材要**自下而上**组装，水要足够多，不能沸腾。

> **注意。** 不能在燃烧相同时间后比较：那比较的是燃烧快慢，不是热值。`,
  ),
  fuelBank,
  t(
    "The answer keeps the fuels' masses and the water the same and lets each fuel burn out.",
    "答案控制燃料质量和水相同，并让燃料完全燃尽。",
  ),
);

const measuredFuels: readonly {
  readonly en: string;
  readonly zh: string;
  readonly mw: number;
  readonly t0: number;
  readonly t1: number;
  readonly mf: number;
}[] = [
  { en: "alcohol", zh: "酒精", mw: 0.2, t0: 20, t1: 60, mf: 3 },
  { en: "kerosene", zh: "煤油", mw: 0.2, t0: 18, t1: 68, mf: 2 },
  { en: "paraffin wax", zh: "石蜡", mw: 0.1, t0: 20, t1: 65, mf: 1.5 },
  { en: "wood shavings", zh: "木屑", mw: 0.3, t0: 15, t1: 35, mf: 5 },
  { en: "scraps of paper", zh: "碎纸片", mw: 0.1, t0: 22, t1: 52, mf: 2 },
  { en: "alcohol", zh: "酒精", mw: 0.25, t0: 16, t1: 52, mf: 4 },
  { en: "kerosene", zh: "煤油", mw: 0.15, t0: 20, t1: 80, mf: 1.5 },
  { en: "coal dust", zh: "煤粉", mw: 0.2, t0: 25, t1: 55, mf: 2 },
  { en: "solid alcohol", zh: "固体酒精", mw: 0.2, t0: 20, t1: 45, mf: 2.5 },
  { en: "diesel", zh: "柴油", mw: 0.1, t0: 20, t1: 75, mf: 1 },
  { en: "charcoal", zh: "木炭", mw: 0.25, t0: 18, t1: 50, mf: 3 },
  { en: "alcohol", zh: "酒精", mw: 0.3, t0: 12, t1: 40, mf: 5 },
];

const measuredHeatValue: KnowledgePointDef = {
  id: "heat-value-from-the-fuel-experiment",
  title: t("A heat value from the experiment", "由实验数据求燃料的热值"),
  explanation: t(
    `If all the heat of the fuel went into the water, the water's heat would equal the fuel's:
$$c_{\\text{water}} m_{\\text{water}} \\Delta t = m_{\\text{fuel}} q,\\qquad q = \\dfrac{c_{\\text{water}} m_{\\text{water}} \\Delta t}{m_{\\text{fuel}}}.$$
Burning $2\\ \\mathrm{g}$ of fuel warms $0.2\\ \\mathrm{kg}$ of water by $50\\ ^{\\circ}\\mathrm{C}$: $Q = 4.2 \\times 10^{3} \\times 0.2 \\times 50 = 4.2 \\times 10^{4}\\ \\mathrm{J}$, so $q = \\dfrac{4.2 \\times 10^{4}}{0.002} = 2.1 \\times 10^{7}\\ \\mathrm{J/kg}$.

Heat is lost and the burning is incomplete, so this is **smaller** than the true heat value.

> **Watch out.** Turn the fuel's grams into kilograms, and use the **rise** $\\Delta t$, not the final temperature.`,
    `如果燃料放出的热量全部被水吸收，水吸收的热量就等于燃料放出的热量：
$$c_{\\text{水}} m_{\\text{水}} \\Delta t = m_{\\text{燃}} q,\\qquad q = \\dfrac{c_{\\text{水}} m_{\\text{水}} \\Delta t}{m_{\\text{燃}}}$$
燃烧 $2\\ \\mathrm{g}$ 燃料使 $0.2\\ \\mathrm{kg}$ 水升温 $50\\ ^{\\circ}\\mathrm{C}$：$Q = 4.2 \\times 10^{3} \\times 0.2 \\times 50 = 4.2 \\times 10^{4}\\ \\mathrm{J}$，所以 $q = \\dfrac{4.2 \\times 10^{4}}{0.002} = 2.1 \\times 10^{7}\\ \\mathrm{J/kg}$。

由于有热量损失，燃料也没有完全燃烧，这样测得的热值比真实值**偏小**。

> **注意。** 燃料的质量要由克化成千克；要用**升高的温度** $\\Delta t$，不是末温。`,
  ),
  generate(rng) {
    const c = rng.cycle(measuredFuels);
    const dt = n(c.t1 - c.t0);
    const Qw = n(4200).mul(n(c.mw)).mul(dt);
    const mf = n(c.mf).div(n(1000));
    const q = Qw.div(mf);
    return quantityProblem({
      prompt: t(
        `In an experiment, burning $${c.mf}\\ \\mathrm{g}$ of ${c.en} completely warms $${c.mw}\\ \\mathrm{kg}$ of water from $${c.t0}\\ ^{\\circ}\\mathrm{C}$ to $${c.t1}\\ ^{\\circ}\\mathrm{C}$. Taking all the heat to go into the water, what heat value does this give for ${c.en}? The specific heat of water is $4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$.`,
        `实验中，$${c.mf}\\ \\mathrm{g}$ ${c.zh}完全燃烧，使 $${c.mw}\\ \\mathrm{kg}$ 水从 $${c.t0}\\ ^{\\circ}\\mathrm{C}$ 升高到 $${c.t1}\\ ^{\\circ}\\mathrm{C}$。若燃料放出的热量全部被水吸收，测得${c.zh}的热值是多少？水的比热容为 $4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$。`,
      ),
      answer: q,
      unit: "J/kg",
      mistakes: [
        { value: Qw.div(n(c.mf)), why: t("Turn the grams of fuel into kilograms.", "要把燃料的克数化成千克。") },
        {
          value: n(4200).mul(n(c.mw)).mul(n(c.t1)).div(mf),
          why: t("Use the rise in temperature, not the final temperature.", "要用升高的温度，而不是末温。"),
        },
      ],
      solution: withCheck(
        t(
          `The water takes in $Q = c m \\Delta t = 4.2 \\times 10^{3} \\times ${c.mw} \\times ${show(dt)} = ${qty(Qw, "J")}$. The fuel's mass is $${show(mf)}\\ \\mathrm{kg}$, so
$$q = \\dfrac{Q}{m} = \\dfrac{${show(Qw)}}{${show(mf)}} = ${qty(q, "J/kg")}.$$
The true heat value is larger: heat was lost to the air and the beaker.`,
          `水吸收的热量 $Q = c m \\Delta t = 4.2 \\times 10^{3} \\times ${c.mw} \\times ${show(dt)} = ${qty(Qw, "J")}$。燃料的质量为 $${show(mf)}\\ \\mathrm{kg}$，所以
$$q = \\dfrac{Q}{m} = \\dfrac{${show(Qw)}}{${show(mf)}} = ${qty(q, "J/kg")}$$
由于有热量散失到空气和烧杯中，真实的热值比这个大。`,
        ),
        t(
          `$${show(mf)} \\times ${show(q)} = ${show(Qw)}\\ \\mathrm{J}$, the water's heat. ✓`,
          `$${show(mf)} \\times ${show(q)} = ${show(Qw)}\\ \\mathrm{J}$，正是水吸收的热量。✓`,
        ),
      ),
    });
  },
};

const fuelPairs: readonly { readonly qa: string; readonly t0: number; readonly ta: number; readonly tb: number }[] = [
  { qa: "3e7", t0: 20, ta: 40, tb: 50 },
  { qa: "3e7", t0: 15, ta: 45, tb: 61 },
  { qa: "4.6e7", t0: 20, ta: 66, tb: 50 },
  { qa: "3e7", t0: 20, ta: 45, tb: 30 },
  { qa: "3.4e7", t0: 18, ta: 52, tb: 38 },
  { qa: "1.2e7", t0: 20, ta: 32, tb: 54 },
  { qa: "4.6e7", t0: 10, ta: 33, tb: 25 },
  { qa: "3e7", t0: 25, ta: 40, tb: 48 },
  { qa: "2e7", t0: 20, ta: 30, tb: 37 },
  { qa: "3.4e7", t0: 22, ta: 39, tb: 28 },
  { qa: "3e7", t0: 20, ta: 44, tb: 60 },
  { qa: "4.2e7", t0: 20, ta: 50, tb: 40 },
];

const comparingFuels: KnowledgePointDef = {
  id: "heat-value-by-comparing-two-fuels",
  title: t("A heat value by comparison", "用比较法估算燃料的热值"),
  explanation: t(
    `When equal masses of two fuels each heat equal masses of water, the heats they give out are in the ratio of the rises in temperature, and so are their heat values:
$$\\dfrac{q_B}{q_A} = \\dfrac{\\Delta t_B}{\\Delta t_A}.$$
If fuel A, with $q_A = 3.0 \\times 10^{7}\\ \\mathrm{J/kg}$, warms its water by $20\\ ^{\\circ}\\mathrm{C}$ and fuel B by $30\\ ^{\\circ}\\mathrm{C}$, then $q_B = 3.0 \\times 10^{7} \\times \\dfrac{30}{20} = 4.5 \\times 10^{7}\\ \\mathrm{J/kg}$.

> **Watch out.** Compare the **rises**, final temperature minus starting temperature, not the final temperatures.`,
    `质量相同的两种燃料分别加热质量相同的水时，放出的热量之比等于水升高的温度之比，热值之比也是如此：
$$\\dfrac{q_B}{q_A} = \\dfrac{\\Delta t_B}{\\Delta t_A}$$
热值 $q_A = 3.0 \\times 10^{7}\\ \\mathrm{J/kg}$ 的燃料 A 使水升温 $20\\ ^{\\circ}\\mathrm{C}$，燃料 B 使水升温 $30\\ ^{\\circ}\\mathrm{C}$，则 $q_B = 3.0 \\times 10^{7} \\times \\dfrac{30}{20} = 4.5 \\times 10^{7}\\ \\mathrm{J/kg}$。

> **注意。** 要比较**升高的温度**（末温减初温），不是末温。`,
  ),
  generate(rng) {
    const c = rng.cycle(fuelPairs);
    const qa = n(c.qa);
    const da = n(c.ta - c.t0);
    const db = n(c.tb - c.t0);
    const qb = qa.mul(db).div(da);
    return quantityProblem({
      prompt: t(
        `Equal masses of fuel A and fuel B are burnt out, each under a beaker holding the same mass of water at $${c.t0}\\ ^{\\circ}\\mathrm{C}$. Afterwards the water over A is at $${c.ta}\\ ^{\\circ}\\mathrm{C}$ and that over B at $${c.tb}\\ ^{\\circ}\\mathrm{C}$. Fuel A's heat value is $${qty(qa, "J/kg")}$. Treating the losses as equal, estimate fuel B's heat value.`,
        `取质量相同的燃料 A 和燃料 B，分别放在装有质量相同、初温为 $${c.t0}\\ ^{\\circ}\\mathrm{C}$ 的水的烧杯下燃尽。之后 A 加热的水为 $${c.ta}\\ ^{\\circ}\\mathrm{C}$，B 加热的水为 $${c.tb}\\ ^{\\circ}\\mathrm{C}$。燃料 A 的热值为 $${qty(qa, "J/kg")}$。认为两者的热量损失相同，估算燃料 B 的热值。`,
      ),
      answer: qb,
      unit: "J/kg",
      mistakes: [
        {
          value: qa.mul(da).div(db),
          why: t("The ratio is upside down: more warming, larger heat value.", "比例倒了：升温越多，热值越大。"),
        },
        {
          value: qa.mul(n(c.tb)).div(n(c.ta)),
          why: t("Use the rises in temperature, not the final temperatures.", "要用升高的温度，而不是末温。"),
        },
      ],
      solution: withCheck(
        t(
          `The rises are $\\Delta t_A = ${c.ta} - ${c.t0} = ${show(da)}\\ ^{\\circ}\\mathrm{C}$ and $\\Delta t_B = ${c.tb} - ${c.t0} = ${show(db)}\\ ^{\\circ}\\mathrm{C}$. So
$$q_B = q_A \\cdot \\dfrac{\\Delta t_B}{\\Delta t_A} = ${show(qa)} \\times \\dfrac{${show(db)}}{${show(da)}} = ${qty(qb, "J/kg")}.$$`,
          `升高的温度 $\\Delta t_A = ${c.ta} - ${c.t0} = ${show(da)}\\ ^{\\circ}\\mathrm{C}$，$\\Delta t_B = ${c.tb} - ${c.t0} = ${show(db)}\\ ^{\\circ}\\mathrm{C}$。所以
$$q_B = q_A \\cdot \\dfrac{\\Delta t_B}{\\Delta t_A} = ${show(qa)} \\times \\dfrac{${show(db)}}{${show(da)}} = ${qty(qb, "J/kg")}$$`,
        ),
        t(
          `B warmed its water ${db.cmp(da) > 0 ? "more" : "less"} than A, and its heat value is ${db.cmp(da) > 0 ? "larger" : "smaller"}. ✓`,
          `B 使水升温比 A ${db.cmp(da) > 0 ? "多" : "少"}，热值也比 A ${db.cmp(da) > 0 ? "大" : "小"}。✓`,
        ),
      ),
    });
  },
};

/** fuelValueExperimentMiddle is the topic of the experiment comparing the heat values of fuels. */
export const fuelValueExperimentMiddle: TopicDef = {
  id: "fuel-value-experiment-middle",
  title: t("Comparing the Heat Values of Fuels", "比较不同燃料的热值"),
  summary: t(
    "Set up the experiment comparing fuels, work out a heat value from its data and explain why it comes out small, and estimate one fuel's heat value from another's.",
    "掌握比较燃料热值的实验方法，由实验数据求热值并说明结果偏小的原因，用比较法估算燃料的热值。",
  ),
  strand: "thermal",
  prerequisites: ["heat-value-middle"],
  encompasses: [],
  intro: t(
    `Which gives more heat, a gram of alcohol or a gram of kerosene? The heat value answers it, and an experiment can compare them: burn equal masses of the two fuels right out, each under a beaker of water, and see which warms its water more.

The experiment controls everything but the fuel: the same mass of fuel, the same mass and starting temperature of water. Its data even give a heat value, though always too small, because much of the heat escapes into the air.`,
    `一克酒精和一克煤油，哪个放出的热量多？热值回答了这个问题，也可以用实验来比较：取质量相同的两种燃料，分别在一杯水下烧尽，看哪杯水升温多。

实验中除燃料外其他条件都要相同：燃料的质量相同，水的质量和初温也相同。由实验数据还能算出热值，不过总是偏小，因为很多热量散失到了空气中。`,
  ),
  knowledgePoints: [fuelSetup, measuredHeatValue, comparingFuels],
};

// Designing circuits

type TwoSwitches = "series" | "parallel" | "across";
const twoSwitchCategories: Record<TwoSwitches, Category> = {
  series: {
    name: t("S₁ and S₂ in series with the device", "S₁、S₂ 串联后与用电器串联"),
    not: t(
      "Here the device must work when either switch alone is closed, or must stop when one closes.",
      "这里任一开关单独闭合用电器就要工作，或闭合某个开关时用电器要停止。",
    ),
  },
  parallel: {
    name: t("S₁ and S₂ in parallel, then in series with the device", "S₁、S₂ 并联后与用电器串联"),
    not: t(
      "Here the device must need both switches, or must stop when one closes.",
      "这里用电器需要两个开关都闭合，或闭合某个开关时要停止工作。",
    ),
  },
  across: {
    name: t(
      "S₁ in series with the device, S₂ across the device, with a protective resistor",
      "S₁ 与用电器串联，S₂ 与用电器并联，并串联保护电阻",
    ),
    not: t("Here closing a switch must start the device, not stop it.", "这里闭合开关要使用电器工作，而不是停止工作。"),
  },
};
const twoSwitchCases: readonly Case<TwoSwitches>[] = [
  {
    q: t(
      "A bank vault's door motor runs only when two managers each turn their own key switch.",
      "银行金库的门只有两位管理员各自转动自己的钥匙开关后，电动机才工作。",
    ),
    k: "series",
    reason: t("Both are needed: the switches are **in series**.", "两个开关都闭合才工作：开关**串联**。"),
  },
  {
    q: t(
      "On a bus, pressing the button at either the front or the back door rings the same bell.",
      "公交车上按前门或后门的按钮，都能使同一个电铃响。",
    ),
    k: "parallel",
    reason: t("Either one alone works the bell: the switches are **in parallel**.", "任一开关单独闭合电铃就响：开关**并联**。"),
  },
  {
    q: t(
      "A corridor lamp lights only when it is dark (a light switch closes) and there is a sound (a sound switch closes).",
      "楼道灯只有在天黑（光控开关闭合）且有声音（声控开关闭合）时才亮。",
    ),
    k: "series",
    reason: t("Both conditions at once: **in series**.", "两个条件同时满足：开关**串联**。"),
  },
  {
    q: t(
      "A car's warning lamp lights if either front door is open; each door's switch closes when its door opens.",
      "汽车的任一前门打开时警示灯就亮，每扇门的开关在门打开时闭合。",
    ),
    k: "parallel",
    reason: t("Either door alone lights it: **in parallel**.", "任一扇门单独打开灯就亮：开关**并联**。"),
  },
  {
    q: t(
      "Sitting on a car seat closes S₁ and a reminder lamp lights; fastening the seat belt closes S₂ and the lamp goes out.",
      "坐上座椅时 S₁ 闭合，提示灯亮；系好安全带时 S₂ 闭合，提示灯熄灭。",
    ),
    k: "across",
    reason: t(
      "Closing S₂ must put the lamp out: S₂ **shorts the lamp**, and a resistor keeps the source from being shorted.",
      "闭合 S₂ 要使灯熄灭：S₂ 与灯**并联把灯短路**，并串联保护电阻防止电源短路。",
    ),
  },
  {
    q: t(
      "A stamping press works only while the operator presses two buttons, one with each hand.",
      "冲压机只有在工人双手同时按下两个按钮时才工作。",
    ),
    k: "series",
    reason: t(
      "Both hands, both buttons: **in series**, so no hand is under the press.",
      "两只手按两个按钮：开关**串联**，手就不会在冲头下。",
    ),
  },
  {
    q: t(
      "In a hotel room the lamp lights only if the key card is in its slot (S₁) and the lamp's own switch (S₂) is on.",
      "酒店房间里只有房卡插入卡槽（S₁ 闭合）且灯的开关（S₂）闭合时灯才亮。",
    ),
    k: "series",
    reason: t("Card and switch both: **in series**.", "房卡和开关都要闭合：**串联**。"),
  },
  {
    q: t(
      "A phone unlocks by a fingerprint (S₁ closes) or by a password (S₂ closes); either works.",
      "手机用指纹（S₁ 闭合）或密码（S₂ 闭合）都能解锁。",
    ),
    k: "parallel",
    reason: t("Either alone unlocks it: **in parallel**.", "任一方式单独就能解锁：**并联**。"),
  },
  {
    q: t(
      "An electric scooter's motor runs only when the key switch S₁ is on and the stand switch S₂, closed when the stand is up, is closed.",
      "电动滑板车只有在钥匙开关 S₁ 闭合、并且收起支架使支架开关 S₂ 闭合时，电动机才工作。",
    ),
    k: "series",
    reason: t("Both conditions: **in series**.", "两个条件都要满足：**串联**。"),
  },
  {
    q: t(
      "A shop's door alarm: while the door is shut its switch S₂ is closed and the bell is silent; opening the door opens S₂ and the bell rings. S₁ turns the alarm on.",
      "商店门的报警器：门关着时开关 S₂ 闭合，电铃不响；开门时 S₂ 断开，电铃响。S₁ 是报警器的总开关。",
    ),
    k: "across",
    reason: t(
      "Closed S₂ keeps the bell silent: it **shorts the bell**, with a resistor in series to protect the source.",
      "S₂ 闭合时电铃不响，说明 S₂ **把电铃短路**，并串联保护电阻保护电源。",
    ),
  },
  {
    q: t(
      "A house's bell rings when the button at either the front door or the back door is pressed.",
      "按下前门或后门的按钮，屋里的同一个电铃都会响。",
    ),
    k: "parallel",
    reason: t("Either button alone: **in parallel**.", "任一按钮单独按下就响：**并联**。"),
  },
  {
    q: t(
      "A thin thread holds switch S₂ closed across an alarm bell. If a thief breaks the thread, S₂ opens and the bell rings; S₁ turns the alarm on.",
      "一根细线使与电铃并联的开关 S₂ 保持闭合。小偷碰断细线时 S₂ 断开，电铃响；S₁ 是总开关。",
    ),
    k: "across",
    reason: t(
      "While S₂ is closed the bell is **shorted**; opening it lets the current through the bell.",
      "S₂ 闭合时电铃**被短路**；S₂ 断开后电流才流过电铃。",
    ),
  },
];

const twoSwitches = sortKP(
  "two-switches-for-one-device",
  t("Two switches for one device", "两个开关控制一个用电器"),
  t(
    `How two switches control one device follows from the words of the requirement:
- "only when **both**" (and): the switches in **series**;
- "when **either**" (or): the switches in **parallel**;
- closing a switch makes the device **stop**: that switch goes **across the device**, shorting it, with a **protective resistor** in series so the source is not shorted.

> **Watch out.** A switch across a device turns it **off** when closed. Without the protective resistor it would short the source.`,
    `两个开关如何控制一个用电器，要看要求中的关键词：
- “**都**闭合才工作”（且）：开关**串联**；
- “**任一个**闭合就工作”（或）：开关**并联**；
- 闭合开关时用电器**停止**工作：这个开关**与用电器并联**，把它短路，同时串联**保护电阻**防止电源短路。

> **注意。** 与用电器并联的开关闭合时，用电器**停止**工作。没有保护电阻会造成电源短路。`,
  ),
  twoSwitchCategories,
  twoSwitchCases,
  t(
    "Close each switch in turn in the design and see that the device behaves as required.",
    "在所选电路中依次闭合各开关，用电器的工作情况与要求一致。",
  ),
);

type Together = "apart" | "both" | "branch" | "series";
const togetherCategories: Record<Together, Category> = {
  apart: {
    name: t("In parallel, each with its own switch", "并联，各支路各有一个开关"),
    not: t(
      "Here one device must not work without the other, or one switch works both.",
      "这里一个用电器不能离开另一个单独工作，或一个开关同时控制两个。",
    ),
  },
  both: {
    name: t("In parallel, one switch in the main line", "并联，一个开关在干路上"),
    not: t("Here each device must be switched on its own, or they depend on each other.", "这里两个用电器要能各自控制，或它们互相影响。"),
  },
  branch: {
    name: t("In parallel, S₁ in the main line and S₂ in one branch", "并联，S₁ 在干路上，S₂ 在一条支路上"),
    not: t("Here neither device depends on the other being on.", "这里两个用电器的工作互不依赖。"),
  },
  series: {
    name: t("In series, with one switch", "串联，一个开关控制"),
    not: t("Here one device keeps working when the other fails.", "这里一个用电器坏了，另一个仍能工作。"),
  },
};
const togetherCases: readonly Case<Together>[] = [
  {
    q: t("A cooker hood's lamp and fan can each be switched on and off on its own.", "抽油烟机的照明灯和电动机可以各自单独工作。"),
    k: "apart",
    reason: t("Each works alone: **in parallel, each with its own switch**.", "各自单独工作：**并联，各有一个开关**。"),
  },
  {
    q: t(
      "A hair dryer blows cold air with its fan alone, or hot air with fan and heating wire; the wire must never heat without the fan.",
      "电吹风只有电动机工作时吹冷风，电动机和电热丝都工作时吹热风；电热丝不能单独工作。",
    ),
    k: "branch",
    reason: t(
      "The fan must be on whenever the wire is: **S₁ in the main line, S₂ in the wire's branch**.",
      "电热丝工作时电动机一定工作：**S₁ 在干路上，S₂ 在电热丝支路上**。",
    ),
  },
  {
    q: t(
      "A fridge's lamp is switched by its door and its compressor by a thermostat; each works without the other.",
      "冰箱的照明灯由门控开关控制，压缩机由温控开关控制，二者互不影响。",
    ),
    k: "apart",
    reason: t("Independent: **in parallel, each with its own switch**.", "互不影响：**并联，各有一个开关**。"),
  },
  {
    q: t(
      "A car's two headlamps come on together with one switch, and if one bulb breaks the other still lights.",
      "汽车的两个前大灯由一个开关同时控制，其中一个灯泡坏了，另一个仍能亮。",
    ),
    k: "both",
    reason: t(
      "They work independently but share one switch: **in parallel, the switch in the main line**.",
      "能独立工作但同时控制：**并联，开关在干路上**。",
    ),
  },
  {
    q: t(
      "Two lamps in a row of a classroom are turned on by one switch; when one blows, the other stays lit.",
      "教室里一排的两盏灯由一个开关控制，一盏烧坏后另一盏仍然亮着。",
    ),
    k: "both",
    reason: t(
      "Independent, one switch for both: **in parallel, the switch in the main line**.",
      "互不影响、一个开关同时控制：**并联，开关在干路上**。",
    ),
  },
  {
    q: t(
      "In a string of small decorative lights, taking out any one bulb puts all of them out.",
      "一串小彩灯中，取下任意一个灯泡，其余的都不亮。",
    ),
    k: "series",
    reason: t("One gap stops them all: they are **in series**.", "一处断开全都不亮：它们**串联**。"),
  },
  {
    q: t(
      "A fan heater's fan may blow on its own, but its heating element must run only with the fan to keep from overheating.",
      "取暖器的风扇可以单独工作，发热体却只能在风扇工作时工作，以免过热。",
    ),
    k: "branch",
    reason: t(
      "The element depends on the fan: **S₁ in the main line, S₂ in the element's branch**.",
      "发热体依赖风扇：**S₁ 在干路上，S₂ 在发热体支路上**。",
    ),
  },
  {
    q: t("A bathroom heater's lighting lamp and heating lamps are switched separately.", "浴霸的照明灯和取暖灯分别由各自的开关控制。"),
    k: "apart",
    reason: t("Each on its own: **in parallel, each with its own switch**.", "各自控制：**并联，各有一个开关**。"),
  },
  {
    q: t(
      "All the street lamps along a road come on with one switch, and a broken one does not put out the rest.",
      "一条路上的路灯由一个开关同时控制，坏一盏不影响其他的。",
    ),
    k: "both",
    reason: t(
      "Independent lamps, one switch: **in parallel, the switch in the main line**.",
      "互不影响、一个开关：**并联，开关在干路上**。",
    ),
  },
  {
    q: t(
      "For a dim night light in a corridor, two identical 220 V lamps share the voltage, both glowing faintly, with one switch.",
      "楼道的夜间照明把两盏相同的 220 V 灯泡接成分享电压的方式，两灯都较暗，由一个开关控制。",
    ),
    k: "series",
    reason: t("Sharing the voltage, each gets half: **in series**.", "两灯分享电压，各得一半：**串联**。"),
  },
  {
    q: t(
      "A water dispenser heats with one heater and cools with a separate cooler, each run by its own thermostat.",
      "饮水机的加热器和制冷器分别由各自的温控开关控制。",
    ),
    k: "apart",
    reason: t("Independent: **in parallel, each with its own switch**.", "互不影响：**并联，各有一个开关**。"),
  },
  {
    q: t(
      "A projector's cooling fan runs whenever the projector is on, and its lamp, switched separately, may light only while the fan runs.",
      "投影仪打开时散热风扇就工作，灯泡由另一个开关控制，只能在风扇工作时发光。",
    ),
    k: "branch",
    reason: t(
      "The lamp depends on the fan: **S₁ in the main line, S₂ in the lamp's branch**.",
      "灯泡依赖风扇：**S₁ 在干路上，S₂ 在灯泡支路上**。",
    ),
  },
];

const togetherOrApart = sortKP(
  "devices-that-work-together-or-apart",
  t("Devices that work together or apart", "用电器的连接与开关的位置"),
  t(
    `For two devices, ask two questions.
- **Does each keep working if the other fails or is switched off?** Then they are in **parallel**; if not, in **series**.
- **Where are the switches?** A switch in the **main line** controls both; a switch in a **branch** controls only that branch.

So: switched separately, each switch in its branch; switched together, one switch in the main line; one device allowed only with the other, as a hair dryer's heater with its fan, a main switch S₁ for the fan and a branch switch S₂ for the heater.

> **Watch out.** "Switched on together" does not mean series: parallel devices with a switch in the main line also come on together.`,
    `对两个用电器，先问两个问题。
- **一个坏了或断开时，另一个还能工作吗？** 能，就是**并联**；不能，就是**串联**。
- **开关在哪里？** **干路**上的开关控制所有用电器，**支路**上的开关只控制它所在的支路。

所以：各自控制，开关分别在各支路；同时控制，一个开关在干路；一个用电器只能在另一个工作时工作（如电吹风的电热丝和电动机），干路开关 S₁ 控制电动机，支路开关 S₂ 控制电热丝。

> **注意。** “同时工作”不等于串联：开关在干路上的并联用电器也同时工作。`,
  ),
  togetherCategories,
  togetherCases,
  t(
    "Open each switch, or take out each device, in turn, and the others behave as required.",
    "依次断开各开关或取下各用电器，其余部分的工作情况都符合要求。",
  ),
);

const designBank: readonly Situation[] = [
  {
    q: t(
      "A staircase lamp must be switched on or off from both the top and the bottom of the stairs. How are the switches made?",
      "楼梯灯要在楼上和楼下都能开关。开关怎样连接？",
    ),
    a: t("Two single-pole double-throw switches, joined to each other by two wires", "用两个单刀双掷开关，它们之间用两根导线相连"),
    wrong: [
      {
        text: t("Two ordinary switches in series", "两个普通开关串联"),
        why: t("Then either switch could only turn it off.", "那样任一开关只能关灯，不能单独开灯。"),
      },
      {
        text: t("Two ordinary switches in parallel", "两个普通开关并联"),
        why: t("Then either switch could only turn it on.", "那样任一开关只能开灯，不能单独关灯。"),
      },
    ],
    reason: t(
      "Flipping either switch must change the lamp: **two single-pole double-throw switches linked by two wires** do that.",
      "拨动任一开关都要改变灯的状态：**两个单刀双掷开关之间用两根导线相连**可以做到。",
    ),
  },
  {
    q: t(
      "One bell rings from a button at the front door or at the back door, and a lamp shows which door. How is it wired?",
      "前门、后门各有一个按钮，按下都使同一个电铃响，并用灯显示是哪个门。怎样连接？",
    ),
    a: t(
      "Each button in series with its own lamp, the two branches in parallel, the bell in the main line",
      "每个按钮与一盏灯串联，两条支路并联，电铃在干路上",
    ),
    wrong: [
      {
        text: t("Both lamps and the bell in series", "两盏灯和电铃都串联"),
        why: t("Then one button could not ring the bell.", "那样单按一个按钮电铃不会响。"),
      },
      {
        text: t("A bell in each branch, the lamps in the main line", "每条支路一个电铃，灯在干路上"),
        why: t("Then the lamps could not tell the doors apart.", "那样灯不能区分是哪个门。"),
      },
    ],
    reason: t(
      "The bell must ring for both, so it is in **the main line**; each lamp must show its own door, so it shares **a branch with its button**.",
      "两个按钮都要使电铃响，电铃在**干路**上；每盏灯要显示对应的门，灯与**它的按钮在同一支路**上。",
    ),
  },
  {
    q: t(
      "An oven's lamp shows whenever its main switch is on, while the heater also needs its thermostat closed. How is it wired?",
      "电烤箱的总开关闭合时指示灯就亮，加热器还要温控开关闭合才工作。怎样连接？",
    ),
    a: t(
      "The lamp and the heater-with-thermostat in parallel, the main switch in the main line",
      "指示灯与（加热器和温控开关）并联，总开关在干路上",
    ),
    wrong: [
      {
        text: t("Lamp, heater and thermostat all in series", "指示灯、加热器和温控开关全部串联"),
        why: t("The lamp would go out when the thermostat opens.", "温控开关断开时指示灯也会熄灭。"),
      },
      {
        text: t("The thermostat in the main line", "温控开关在干路上"),
        why: t("It would turn off the lamp too.", "它会连指示灯一起断开。"),
      },
    ],
    reason: t(
      "The lamp must not depend on the thermostat: **lamp in one branch, heater and thermostat in the other, main switch in the main line**.",
      "指示灯不能受温控开关影响：**指示灯一条支路，加热器和温控开关另一条支路，总开关在干路上**。",
    ),
  },
  {
    q: t("How can a lamp's brightness be made adjustable?", "怎样使一盏灯的亮度可以调节？"),
    a: t("Put a rheostat in series with it", "给它串联一个滑动变阻器"),
    wrong: [
      {
        text: t("Put a rheostat in parallel with it", "给它并联一个滑动变阻器"),
        why: t("In parallel the lamp keeps the full voltage.", "并联时灯两端的电压仍是电源电压。"),
      },
      { text: t("Put a second switch in series", "再串联一个开关"), why: t("A switch only turns it on or off.", "开关只能控制通断。") },
    ],
    reason: t("A rheostat **in series** changes the current, and so the brightness.", "**串联**的滑动变阻器能改变电流，从而改变亮度。"),
  },
  {
    q: t(
      "A traffic light's red and green lamps must never be on together, and one of them is always on. What switch does it?",
      "交通灯的红灯和绿灯不能同时亮，且总有一盏亮着。用什么开关？",
    ),
    a: t("A single-pole double-throw switch sending the current to one lamp or the other", "一个单刀双掷开关，把电流接到其中一盏灯"),
    wrong: [
      {
        text: t("Two ordinary switches, one for each lamp", "每盏灯各用一个普通开关"),
        why: t("Both could then be on, or both off.", "那样可能两灯都亮或都不亮。"),
      },
      { text: t("One switch with the lamps in series", "两灯串联用一个开关"), why: t("Series lamps are on together.", "串联的灯同时亮。") },
    ],
    reason: t(
      "Exactly one on at a time: **a single-pole double-throw switch** chooses between the two lamps.",
      "每次只亮一盏：**单刀双掷开关**在两盏灯之间切换。",
    ),
  },
  {
    q: t(
      "A water-level alarm sounds when water rises to touch two metal contacts. What do the contacts act as?",
      "水位报警器在水位升高、水与两个金属触点接触时报警。两个触点相当于什么？",
    ),
    a: t("A switch in series with the alarm, closed by the water", "与报警器串联的开关，由水把它接通"),
    wrong: [
      {
        text: t("A resistor in parallel with the alarm", "与报警器并联的电阻"),
        why: t("Then the water would not turn the alarm on.", "那样水不能使报警器工作。"),
      },
      { text: t("A second source", "另一个电源"), why: t("The contacts give no voltage.", "触点不提供电压。") },
    ],
    reason: t(
      "Ordinary water conducts, so when it bridges the contacts it **closes a switch in series** with the alarm.",
      "普通的水能导电，水连通两个触点就相当于**闭合了与报警器串联的开关**。",
    ),
  },
  {
    q: t(
      "An electronic lock opens only if the code is right and the fingerprint is right; each check closes a switch. How are they joined?",
      "电子锁只有密码正确且指纹正确时才打开，每项验证通过就闭合一个开关。开关怎样连接？",
    ),
    a: t("In series", "串联"),
    wrong: [
      { text: t("In parallel", "并联"), why: t("Then either check alone would open it.", "那样任一项验证通过就能开锁。") },
      {
        text: t("One across the motor", "一个开关与电动机并联"),
        why: t("That would stop the motor, not start it.", "那会使电动机停止，而不是工作。"),
      },
    ],
    reason: t("Both conditions must hold: **in series**.", "两个条件都要满足：**串联**。"),
  },
  {
    q: t(
      "A heater has a thermostat that opens when it gets too hot. Where does the thermostat go?",
      "电暖器的温控开关在温度过高时断开。温控开关接在哪里？",
    ),
    a: t("In series with the heater", "与电热丝串联"),
    wrong: [
      {
        text: t("In parallel with the heater", "与电热丝并联"),
        why: t("Opening it would not stop the current through the heater.", "它断开时不能切断电热丝中的电流。"),
      },
      { text: t("Across the source", "与电源并联"), why: t("Closed, it would short the source.", "它闭合时会使电源短路。") },
    ],
    reason: t("Opening must cut the heater's current: **in series** with it.", "断开时要切断电热丝的电流：与它**串联**。"),
  },
  {
    q: t(
      "A heater must switch itself off if it is knocked over; a tip-over switch opens when it tilts. Where does that switch go?",
      "电暖器倾倒时要自动断电，倾倒开关在倾斜时断开。它接在哪里？",
    ),
    a: t("In series with the main switch and the heater", "与总开关、电热丝串联"),
    wrong: [
      {
        text: t("In parallel with the main switch", "与总开关并联"),
        why: t("With the main switch closed, opening it would change nothing.", "总开关闭合时，它断开不起作用。"),
      },
      {
        text: t("Across the heater", "与电热丝并联"),
        why: t("Opening a switch across the heater does not stop it.", "与电热丝并联的开关断开不能使它停止。"),
      },
    ],
    reason: t(
      "Tipping over must cut the current whatever else: **in series** with everything.",
      "倾倒时无论如何都要断电：与其他元件**串联**。",
    ),
  },
  {
    q: t(
      "A desk fan's speed can be changed by turning a knob. What does the knob turn?",
      "台式风扇转动旋钮可以调节转速。旋钮调节的是什么？",
    ),
    a: t("A rheostat in series with the motor", "与电动机串联的变阻器"),
    wrong: [
      {
        text: t("A rheostat in parallel with the motor", "与电动机并联的变阻器"),
        why: t("The motor would keep the full voltage.", "电动机两端的电压不变。"),
      },
      { text: t("A second motor", "另一个电动机"), why: t("One motor is enough; its current changes.", "只需改变这个电动机的电流。") },
    ],
    reason: t("Changing the current changes the speed: **a rheostat in series**.", "改变电流就能改变转速：**串联变阻器**。"),
  },
  {
    q: t(
      "In a quiz, whichever of two teams presses first lights its own lamp, and a buzzer sounds for either. How is it wired?",
      "抢答器中，两队谁先按按钮谁的灯亮，任一队按下时蜂鸣器都响。怎样连接？",
    ),
    a: t(
      "Each button in series with its team's lamp, the branches in parallel, the buzzer in the main line",
      "每个按钮与本队的灯串联，两支路并联，蜂鸣器在干路上",
    ),
    wrong: [
      { text: t("Both buttons in series", "两个按钮串联"), why: t("One team alone could not sound it.", "一队单独按下时不会响。") },
      {
        text: t("The buzzer in one team's branch", "蜂鸣器在一队的支路上"),
        why: t("The other team would not sound it.", "另一队按下时蜂鸣器不响。"),
      },
    ],
    reason: t(
      "The buzzer serves both, in **the main line**; each lamp shows one team, in **its button's branch**.",
      "蜂鸣器为两队共用，在**干路**上；每盏灯对应一队，与**本队按钮在同一支路**。",
    ),
  },
  {
    q: t(
      "A switch is wired across a lamp so that closing it puts the lamp out. What else must the circuit have?",
      "把一个开关与灯并联，闭合它使灯熄灭。电路中还必须有什么？",
    ),
    a: t("A protective resistor in series, so the source is not shorted", "串联一个保护电阻，防止电源短路"),
    wrong: [
      { text: t("Nothing more", "不需要别的"), why: t("With the switch closed, the source would be shorted.", "开关闭合时电源会被短路。") },
      { text: t("A second lamp in parallel", "再并联一盏灯"), why: t("That would also be shorted.", "那盏灯也会被短路。") },
    ],
    reason: t(
      "With the lamp shorted, only **a resistor in series** limits the current; without it the source is shorted.",
      "灯被短路后，只有**串联的电阻**能限制电流；没有它，电源就被短路了。",
    ),
  },
];

const designFromRequirements = bankKP(
  "circuits-from-requirements",
  t("Circuits from requirements", "根据要求设计电路"),
  t(
    `To design a circuit, turn each requirement into a rule:
- devices that work **independently** go in **parallel** branches; a device controlled with another, or limited by it, follows from where its switch is;
- a part that serves **every** case, such as one bell for two doors, goes in the **main line**; a part that tells cases apart, such as a lamp for each door, goes in **its branch**;
- switching **from two places** takes two single-pole double-throw switches; choosing **one of two** devices takes one;
- **adjusting** brightness or speed takes a **rheostat in series**.

> **Watch out.** Check the finished design case by case: close each switch, and each combination, and see that every requirement holds.`,
    `设计电路时，把每条要求变成一条规则：
- **独立**工作的用电器接在**并联**的支路上；一个用电器受另一个控制或限制，看它的开关放在哪里；
- 对**所有**情况都起作用的元件（如两个门共用的电铃）接在**干路**上；用来区分情况的元件（如每个门的指示灯）接在**各自的支路**上；
- **两地控制**一盏灯用两个单刀双掷开关；**二选一**用一个单刀双掷开关；
- **调节**亮度或转速要**串联滑动变阻器**。

> **注意。** 设计好后要逐一检验：分别闭合每个开关和每种组合，看是否满足全部要求。`,
  ),
  designBank,
  t(
    "Try every switch and combination in the chosen design: each requirement holds.",
    "在所选设计中尝试每个开关和每种组合，每条要求都能满足。",
  ),
);

/** circuitDesignMiddle is the topic of designing circuits to meet requirements. */
export const circuitDesignMiddle: TopicDef = {
  id: "circuit-design-middle",
  title: t("Designing Circuits", "设计电路"),
  summary: t(
    "Decide how switches and devices must be joined to meet a requirement: switches in series or parallel or across a device, devices together or apart, and whole designs such as staircase lamps and doorbells.",
    "根据要求确定开关和用电器的连接方式：开关串联、并联或与用电器并联，用电器同时或分别工作，以及楼梯灯、门铃等完整电路的设计。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-circuits-middle"],
  encompasses: [],
  intro: t(
    `A bank vault opens only when two managers both turn their keys; a doorbell rings from either door. The difference between "both" and "either" is the difference between switches in series and switches in parallel, and every circuit in a house is designed from words like these.

In this lesson we turn requirements into circuits: where the switches go, whether devices share a branch, and how a part that serves every case differs from one that tells cases apart.`,
    `银行金库要两位管理员都转动钥匙才能打开，门铃从前门或后门都能按响。“都”和“任一”的区别，就是开关串联和并联的区别。家里的每一个电路都是根据这样的要求设计出来的。

这节课把要求变成电路：开关放在哪里，用电器是否在同一支路，对所有情况都起作用的元件与用来区分情况的元件有什么不同。`,
  ),
  knowledgePoints: [twoSwitches, togetherOrApart, designFromRequirements],
};

// Meter ranges and equal deflections

type Range = "small" | "large" | "neither";
const rangeCategories: Record<Range, Category> = {
  small: {
    name: t("The small range", "小量程"),
    not: t("Here the small range is too small, or the value is not known yet.", "这里小量程不够用，或者待测值还不知道。"),
  },
  large: {
    name: t("The large range", "大量程"),
    not: t(
      "Here the value fits the small range, which reads it more precisely, or it is too large for either.",
      "这里待测值在小量程内，用小量程读数更精确；或者两个量程都不够。",
    ),
  },
  neither: {
    name: t("Neither: the meter cannot be used", "都不行：这个电表不能用"),
    not: t("Here one of the ranges is large enough.", "这里有一个量程够用。"),
  },
};
const rangeCases: readonly Case<Range>[] = [
  {
    q: t(
      "An ammeter with ranges 0–0.6 A and 0–3 A measures a current of about 0.4 A.",
      "量程为 0～0.6 A 和 0～3 A 的电流表，测约 0.4 A 的电流。",
    ),
    k: "small",
    reason: t("0.4 A fits within 0.6 A, and the small range reads more precisely.", "0.4 A 不超过 0.6 A，小量程读数更精确。"),
  },
  {
    q: t(
      "An ammeter with ranges 0–0.6 A and 0–3 A measures a current of about 1.2 A.",
      "量程为 0～0.6 A 和 0～3 A 的电流表，测约 1.2 A 的电流。",
    ),
    k: "large",
    reason: t("1.2 A is over 0.6 A but under 3 A.", "1.2 A 超过 0.6 A，但不超过 3 A。"),
  },
  {
    q: t(
      "A voltmeter with ranges 0–3 V and 0–15 V measures two dry cells in series.",
      "量程为 0～3 V 和 0～15 V 的电压表，测两节串联干电池的电压。",
    ),
    k: "small",
    reason: t("Two dry cells give 3 V, which the small range just takes.", "两节干电池约 3 V，小量程刚好够用。"),
  },
  {
    q: t(
      "A voltmeter with ranges 0–3 V and 0–15 V measures a battery of four dry cells in series.",
      "量程为 0～3 V 和 0～15 V 的电压表，测四节串联干电池的电压。",
    ),
    k: "large",
    reason: t("Four cells give 6 V: over 3 V, under 15 V.", "四节干电池约 6 V，超过 3 V，不超过 15 V。"),
  },
  {
    q: t(
      "A voltmeter with ranges 0–3 V and 0–15 V measures the 220 V of a household socket.",
      "量程为 0～3 V 和 0～15 V 的电压表，测家庭插座的 220 V 电压。",
    ),
    k: "neither",
    reason: t("220 V is far over 15 V: the meter would be damaged.", "220 V 远超过 15 V，电表会被损坏。"),
  },
  {
    q: t(
      "An ammeter with ranges 0–0.6 A and 0–3 A measures a current nobody knows yet.",
      "量程为 0～0.6 A 和 0～3 A 的电流表，测一个大小未知的电流。",
    ),
    k: "large",
    reason: t(
      "With the value unknown, first **touch quickly** on the large range; change to the small one if the reading allows.",
      "待测值未知时，先用大量程**试触**，示数允许再换小量程。",
    ),
  },
  {
    q: t(
      "A voltmeter with ranges 0–3 V and 0–15 V measures the 2.5 V across a small lamp.",
      "量程为 0～3 V 和 0～15 V 的电压表，测小灯泡两端约 2.5 V 的电压。",
    ),
    k: "small",
    reason: t("2.5 V fits within 3 V.", "2.5 V 不超过 3 V。"),
  },
  {
    q: t(
      "A voltmeter with ranges 0–3 V and 0–15 V measures the 3.8 V across a small lamp.",
      "量程为 0～3 V 和 0～15 V 的电压表，测小灯泡两端约 3.8 V 的电压。",
    ),
    k: "large",
    reason: t("3.8 V is over 3 V, so the large range.", "3.8 V 超过 3 V，要用大量程。"),
  },
  {
    q: t(
      "An ammeter with ranges 0–0.6 A and 0–3 A measures the 5 A of a kettle.",
      "量程为 0～0.6 A 和 0～3 A 的电流表，测电水壶约 5 A 的电流。",
    ),
    k: "neither",
    reason: t("5 A is over 3 A: the meter would be damaged.", "5 A 超过 3 A，电表会被损坏。"),
  },
  {
    q: t(
      "An ammeter with ranges 0–0.6 A and 0–3 A measures a 0.3 A current in a lamp.",
      "量程为 0～0.6 A 和 0～3 A 的电流表，测小灯泡约 0.3 A 的电流。",
    ),
    k: "small",
    reason: t("0.3 A fits within 0.6 A.", "0.3 A 不超过 0.6 A。"),
  },
  {
    q: t(
      "An ammeter with ranges 0–0.6 A and 0–3 A: tried on the large range, it shows 0.8 A.",
      "量程为 0～0.6 A 和 0～3 A 的电流表，用大量程试触时示数为 0.8 A。",
    ),
    k: "large",
    reason: t("0.8 A is over 0.6 A, so stay on the large range.", "0.8 A 超过 0.6 A，应继续用大量程。"),
  },
  {
    q: t("A voltmeter with ranges 0–3 V and 0–15 V measures one dry cell.", "量程为 0～3 V 和 0～15 V 的电压表，测一节干电池的电压。"),
    k: "small",
    reason: t("One dry cell gives 1.5 V, within 3 V.", "一节干电池为 1.5 V，不超过 3 V。"),
  },
];

const choosingRange = sortKP(
  "choosing-a-meter-range",
  t("Choosing a meter's range", "选择电表的量程"),
  t(
    `Ammeters at school have ranges of $0.6\\ \\mathrm{A}$ and $3\\ \\mathrm{A}$; voltmeters $3\\ \\mathrm{V}$ and $15\\ \\mathrm{V}$.
- If the value fits the **small range**, use it: its divisions are five times finer, so it reads more precisely.
- If it is over the small range but within the large one, use the **large range**.
- If it is over the large range, the meter **cannot be used**: it would be damaged.
- If the value is unknown, **touch quickly** on the large range first, then change down if the reading allows.

> **Watch out.** The large range is not "safer and so better": when the value fits the small range, the large one wastes precision.`,
    `学校的电流表有 $0.6\\ \\mathrm{A}$ 和 $3\\ \\mathrm{A}$ 两个量程，电压表有 $3\\ \\mathrm{V}$ 和 $15\\ \\mathrm{V}$ 两个量程。
- 待测值不超过**小量程**时用小量程：它的分度值是大量程的五分之一，读数更精确。
- 超过小量程但不超过大量程时，用**大量程**。
- 超过大量程时，电表**不能用**，否则会损坏。
- 待测值未知时，先用大量程**试触**，示数允许再换小量程。

> **注意。** 不是“大量程更安全就更好”：待测值在小量程内时，用大量程会降低精确程度。`,
  ),
  rangeCategories,
  rangeCases,
  t(
    "Compare the value with each range: the smallest range that holds it is the one chosen.",
    "把待测值与各量程比较：能容纳它的最小量程就是所选量程。",
  ),
);

const seriesMetersFigure = (r1: string, r2: string): Figure =>
  fig(
    circuit({
      parts: [
        part("cell", [0, 3], [0, 1]),
        wire([0, 1], [1, 1]),
        part("resistor", [1, 1], [2, 1], { label: r1 }),
        part("resistor", [2, 1], [4, 1], { label: r2 }),
        wire([4, 1], [4, 3]),
        part("switch", [4, 3], [2, 3], { label: "S", below: true, closed: true }),
        wire([2, 3], [0, 3]),
        wire([1, 1], [1, 2]),
        part("voltmeter", [1, 2], [2, 2], { label: "V₁", below: true }),
        wire([2, 2], [2, 1]),
        wire([1, 1], [1, 0]),
        part("voltmeter", [1, 0], [4, 0], { label: "V₂" }),
        wire([4, 0], [4, 1]),
      ],
      dots: [
        [1, 1],
        [2, 1],
        [4, 1],
      ],
    }),
    `R₁ and R₂ in series with a source and a switch; voltmeter V₁ is across R₁ alone and voltmeter V₂ across both.`,
    `R₁ 与 R₂ 串联接在电源上；电压表 V₁ 只接在 R₁ 两端，电压表 V₂ 接在 R₁ 和 R₂ 两端。`,
  );

const sameVoltDeflection: readonly { readonly u1: string; readonly r1: number; readonly ask: "u2" | "r2" | "total" }[] = [
  { u1: "1.2", r1: 10, ask: "u2" },
  { u1: "1.5", r1: 5, ask: "r2" },
  { u1: "2.4", r1: 6, ask: "total" },
  { u1: "0.8", r1: 4, ask: "u2" },
  { u1: "1.8", r1: 9, ask: "r2" },
  { u1: "2", r1: 10, ask: "total" },
  { u1: "1.4", r1: 7, ask: "u2" },
  { u1: "2.2", r1: 11, ask: "r2" },
  { u1: "1.6", r1: 8, ask: "total" },
  { u1: "2.5", r1: 25, ask: "u2" },
  { u1: "0.6", r1: 3, ask: "r2" },
  { u1: "2.8", r1: 14, ask: "total" },
];

const twoVoltmeters: KnowledgePointDef = {
  id: "two-voltmeters-with-the-same-deflection",
  title: t("Two voltmeters with the same deflection", "两个电压表指针偏转角度相同"),
  explanation: t(
    `In the figure V₂ measures the voltage across both resistors, so it reads **more** than V₁. If the two needles still point to the same place, V₁ must be on the $3\\ \\mathrm{V}$ range and V₂ on the $15\\ \\mathrm{V}$ range, and
$$U_{\\text{total}} = 5U_1,\\qquad U_2 = U_{\\text{total}} - U_1 = 4U_1.$$
In series the voltages go as the resistances, so $R_2 = 4R_1$.

> **Watch out.** "The same deflection" means the same needle position, not the same reading: the large range reads five times the small one.`,
    `图中 V₂ 测两个电阻两端的总电压，示数**大于** V₁。若两表指针偏转角度相同，则 V₁ 用 $3\\ \\mathrm{V}$ 量程，V₂ 用 $15\\ \\mathrm{V}$ 量程，
$$U_{\\text{总}} = 5U_1,\\qquad U_2 = U_{\\text{总}} - U_1 = 4U_1$$
串联电路中电压之比等于电阻之比，所以 $R_2 = 4R_1$。

> **注意。** “偏转角度相同”指指针位置相同，不是示数相同：大量程的示数是小量程的 5 倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(sameVoltDeflection);
    const u1 = n(c.u1);
    const total = u1.mul(n(5));
    const u2 = u1.mul(n(4));
    const r2 = n(c.r1 * 4);
    const askEn = { u2: "What is the voltage across R₂?", r2: "What is the resistance of R₂?", total: "What is the source's voltage?" }[
      c.ask
    ];
    const askZh = { u2: "R₂ 两端的电压是多少？", r2: "R₂ 的阻值是多少？", total: "电源电压是多少？" }[c.ask];
    const answer = c.ask === "u2" ? u2 : c.ask === "r2" ? r2 : total;
    const unit = c.ask === "r2" ? "Ω" : "V";
    const mistakes =
      c.ask === "u2"
        ? [
            { value: u1, why: t("The needles point alike, but V₂ is on the large range.", "指针位置相同，但 V₂ 用的是大量程。") },
            {
              value: total,
              why: t("That is V₂'s reading, across both resistors; take away U₁.", "那是 V₂ 的示数，是两个电阻的总电压，要减去 U₁。"),
            },
          ]
        : c.ask === "r2"
          ? [
              { value: n(c.r1 * 5), why: t("R₂ takes 4 parts of the voltage, not 5.", "R₂ 分得 4 份电压，不是 5 份。") },
              { value: n(c.r1), why: t("V₂ is on the large range, so the voltages differ.", "V₂ 用的是大量程，两电阻电压不同。") },
            ]
          : [
              {
                value: u1,
                why: t("V₂ is on the large range: its reading is five times the small one.", "V₂ 用大量程，示数是小量程读数的 5 倍。"),
              },
              { value: u2, why: t("That is R₂'s share; the source has U₁ as well.", "那是 R₂ 两端的电压，电源电压还要加上 U₁。") },
            ];
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit, $R_1 = ${c.r1}\\ \\Omega$. After closing S, the needles of V₁ and V₂ turn through the same angle, and V₁ reads $${show(u1)}\\ \\mathrm{V}$. Each voltmeter has ranges $0\\text{–}3\\ \\mathrm{V}$ and $0\\text{–}15\\ \\mathrm{V}$. ${askEn}`,
          `电路中 $R_1 = ${c.r1}\\ \\Omega$。闭合 S 后，电压表 V₁ 和 V₂ 的指针偏转角度相同，V₁ 的示数为 $${show(u1)}\\ \\mathrm{V}$。两电压表都有 $0\\text{～}3\\ \\mathrm{V}$ 和 $0\\text{～}15\\ \\mathrm{V}$ 两个量程。${askZh}`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `V₂ reads across both resistors, more than V₁, so V₂ is on the $15\\ \\mathrm{V}$ range and reads $U = 5 \\times ${show(u1)} = ${show(total)}\\ \\mathrm{V}$. Then $U_2 = ${show(total)} - ${show(u1)} = ${show(u2)}\\ \\mathrm{V}$, and since the current is shared, $R_2 = R_1 \\cdot \\dfrac{U_2}{U_1} = ${c.r1} \\times 4 = ${show(r2)}\\ \\Omega$. So the answer is $${qty(answer, unit)}$.`,
            `V₂ 测两个电阻的总电压，示数大于 V₁，所以 V₂ 用 $15\\ \\mathrm{V}$ 量程，示数 $U = 5 \\times ${show(u1)} = ${show(total)}\\ \\mathrm{V}$。于是 $U_2 = ${show(total)} - ${show(u1)} = ${show(u2)}\\ \\mathrm{V}$；串联电流相等，$R_2 = R_1 \\cdot \\dfrac{U_2}{U_1} = ${c.r1} \\times 4 = ${show(r2)}\\ \\Omega$。所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(
            `The current $\\dfrac{${show(u1)}}{${c.r1}} = \\dfrac{${show(u2)}}{${show(r2)}}$ is the same in both resistors. ✓`,
            `两个电阻中的电流 $\\dfrac{${show(u1)}}{${c.r1}} = \\dfrac{${show(u2)}}{${show(r2)}}$ 相等。✓`,
          ),
        ),
      }),
      figure: seriesMetersFigure("R₁", "R₂"),
    };
  },
};

const parallelMetersFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      wire([0, 1], [1, 1]),
      part("resistor", [1, 1], [2, 1], { label: "R₁" }),
      part("ammeter", [2, 1], [4, 1], { label: "A₁" }),
      wire([1, 1], [1, 2]),
      part("resistor", [1, 2], [4, 2], { label: "R₂", below: true }),
      wire([4, 1], [4, 2]),
      wire([4, 1], [5, 1]),
      part("ammeter", [5, 1], [5, 3], { label: "A", below: true }),
      part("switch", [5, 3], [3, 3], { label: "S", below: true, closed: true }),
      wire([3, 3], [0, 3]),
    ],
    dots: [
      [1, 1],
      [4, 1],
    ],
  }),
  "R₁ and R₂ in parallel across a source; ammeter A₁ is in R₁'s branch and ammeter A in the main line, with a switch S.",
  "R₁ 与 R₂ 并联接在电源上；电流表 A₁ 在 R₁ 支路上，电流表 A 在干路上，S 为开关。",
);

const sameAmpDeflection: readonly { readonly u: number; readonly i1: string; readonly ask: "i2" | "r1" | "r2" }[] = [
  { u: 6, i1: "0.3", ask: "i2" },
  { u: 6, i1: "0.2", ask: "r2" },
  { u: 3, i1: "0.3", ask: "r1" },
  { u: 12, i1: "0.4", ask: "r2" },
  { u: 4.5, i1: "0.15", ask: "i2" },
  { u: 6, i1: "0.5", ask: "r1" },
  { u: 9, i1: "0.45", ask: "r2" },
  { u: 3, i1: "0.12", ask: "i2" },
  { u: 12, i1: "0.5", ask: "r1" },
  { u: 6, i1: "0.24", ask: "r2" },
  { u: 2.4, i1: "0.4", ask: "i2" },
  { u: 9, i1: "0.36", ask: "r1" },
];

const twoAmmeters: KnowledgePointDef = {
  id: "two-ammeters-with-the-same-deflection",
  title: t("Two ammeters with the same deflection", "两个电流表指针偏转角度相同"),
  explanation: t(
    `In the figure A is in the main line, so it reads **more** than A₁ in a branch. If the two needles point to the same place, A₁ is on the $0.6\\ \\mathrm{A}$ range and A on the $3\\ \\mathrm{A}$ range, and
$$I = 5I_1,\\qquad I_2 = I - I_1 = 4I_1.$$
In parallel the currents go inversely as the resistances, so $R_1 = 4R_2$.

> **Watch out.** The branch with the larger current has the **smaller** resistance.`,
    `图中 A 在干路上，示数**大于**支路上的 A₁。若两表指针偏转角度相同，则 A₁ 用 $0.6\\ \\mathrm{A}$ 量程，A 用 $3\\ \\mathrm{A}$ 量程，
$$I = 5I_1,\\qquad I_2 = I - I_1 = 4I_1$$
并联电路中电流之比等于电阻的反比，所以 $R_1 = 4R_2$。

> **注意。** 电流大的支路电阻**小**。`,
  ),
  generate(rng) {
    const c = rng.cycle(sameAmpDeflection);
    const U = n(c.u);
    const i1 = n(c.i1);
    const i2 = i1.mul(n(4));
    const r1 = U.div(i1);
    const r2 = U.div(i2);
    const askEn = { i2: "What is the current in R₂?", r1: "What is the resistance of R₁?", r2: "What is the resistance of R₂?" }[c.ask];
    const askZh = { i2: "通过 R₂ 的电流是多少？", r1: "R₁ 的阻值是多少？", r2: "R₂ 的阻值是多少？" }[c.ask];
    const answer = c.ask === "i2" ? i2 : c.ask === "r1" ? r1 : r2;
    const unit = c.ask === "i2" ? "A" : "Ω";
    const mistakes =
      c.ask === "i2"
        ? [
            { value: i1.mul(n(5)), why: t("That is A's reading, the total; take away I₁.", "那是干路电流 A 的示数，要减去 I₁。") },
            { value: i1, why: t("A is on the large range, so the currents differ.", "A 用的是大量程，两支路电流不同。") },
          ]
        : c.ask === "r1"
          ? [
              {
                value: U.div(i1.mul(n(5))),
                why: t("That divides by the total current, not R₁'s.", "那是用干路电流去除，不是 R₁ 的电流。"),
              },
              { value: r2, why: t("That is R₂, with four times R₁'s current.", "那是 R₂，它的电流是 R₁ 的 4 倍。") },
            ]
          : [
              { value: r1, why: t("That is R₁; R₂ carries four times the current.", "那是 R₁，R₂ 的电流是它的 4 倍。") },
              {
                value: U.div(i1.mul(n(5))),
                why: t("That divides by the total current, not R₂'s.", "那是用干路电流去除，不是 R₂ 的电流。"),
              },
            ];
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit the source gives $${c.u}\\ \\mathrm{V}$. After closing S, the needles of A₁ and A turn through the same angle, and A₁ reads $${show(i1)}\\ \\mathrm{A}$. Each ammeter has ranges $0\\text{–}0.6\\ \\mathrm{A}$ and $0\\text{–}3\\ \\mathrm{A}$. ${askEn}`,
          `电路中电源电压为 $${c.u}\\ \\mathrm{V}$。闭合 S 后，电流表 A₁ 和 A 的指针偏转角度相同，A₁ 的示数为 $${show(i1)}\\ \\mathrm{A}$。两电流表都有 $0\\text{～}0.6\\ \\mathrm{A}$ 和 $0\\text{～}3\\ \\mathrm{A}$ 两个量程。${askZh}`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `A is in the main line and reads more, so it is on the $3\\ \\mathrm{A}$ range: $I = 5 \\times ${show(i1)} = ${show(i1.mul(n(5)))}\\ \\mathrm{A}$. Then $I_2 = I - I_1 = ${show(i2)}\\ \\mathrm{A}$. Both branches have $${c.u}\\ \\mathrm{V}$, so $R_1 = \\dfrac{${c.u}}{${show(i1)}} = ${show(r1)}\\ \\Omega$ and $R_2 = \\dfrac{${c.u}}{${show(i2)}} = ${show(r2)}\\ \\Omega$. So the answer is $${qty(answer, unit)}$.`,
            `A 在干路上，示数较大，用 $3\\ \\mathrm{A}$ 量程：$I = 5 \\times ${show(i1)} = ${show(i1.mul(n(5)))}\\ \\mathrm{A}$。于是 $I_2 = I - I_1 = ${show(i2)}\\ \\mathrm{A}$。两支路电压都是 $${c.u}\\ \\mathrm{V}$，所以 $R_1 = \\dfrac{${c.u}}{${show(i1)}} = ${show(r1)}\\ \\Omega$，$R_2 = \\dfrac{${c.u}}{${show(i2)}} = ${show(r2)}\\ \\Omega$。所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(`$R_1 = 4R_2$: $${show(r1)} = 4 \\times ${show(r2)}$. ✓`, `$R_1 = 4R_2$：$${show(r1)} = 4 \\times ${show(r2)}$。✓`),
        ),
      }),
      figure: parallelMetersFigure,
    };
  },
};

/** meterRangesMiddle is the topic of choosing meter ranges and of meters that deflect alike. */
export const meterRangesMiddle: TopicDef = {
  id: "meter-ranges-middle",
  title: t("Meter Ranges and Equal Deflections", "电表的量程与指针偏转相同"),
  summary: t(
    "Choose an ammeter's or voltmeter's range, and solve circuits where two meters on different ranges show the same deflection.",
    "选择电流表和电压表的量程，解决两个电表用不同量程、指针偏转角度相同的电路问题。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["voltage-middle"],
  encompasses: [],
  intro: t(
    `A school meter has two ranges, and the same needle position means two different readings: on an ammeter's large range everything is five times what it is on the small one. Choosing the range is the first thing to do with a meter.

The same fact solves a favourite puzzle. Two meters in a circuit, one measuring a part and one the whole, show the same deflection. They cannot be on the same range, so the whole is five times the part, and the rest of the circuit follows.`,
    `学校的电表有两个量程，指针在同一位置时有两种读数：电流表大量程的读数是小量程的 5 倍。使用电表，首先要选对量程。

这个事实还能解决一类常见的题：电路中两个电表，一个测部分、一个测整体，指针偏转角度相同。它们不可能用同一量程，所以整体是部分的 5 倍，电路的其他量也就随之求出。`,
  ),
  knowledgePoints: [choosingRange, twoVoltmeters, twoAmmeters],
};

// The experiments of Ohm's law, by numbers

const ohmExperimentFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      part("ammeter", [0, 1], [2, 1], { label: "A" }),
      part("resistor", [2, 1], [4, 1], { label: "R" }),
      wire([4, 1], [5, 1]),
      wire([5, 1], [5, 3]),
      part("rheostat", [5, 3], [3, 3], { label: "R′", below: true }),
      part("switch", [3, 3], [1, 3], { label: "S", below: true, closed: true }),
      wire([1, 3], [0, 3]),
      wire([2, 1], [2, 0]),
      part("voltmeter", [2, 0], [4, 0], { label: "V" }),
      wire([4, 0], [4, 1]),
    ],
    dots: [
      [2, 1],
      [4, 1],
    ],
  }),
  "A source, an ammeter, a fixed resistor R and a rheostat R′ in series with a switch S; a voltmeter is across R.",
  "电源、电流表、定值电阻 R、滑动变阻器 R′ 和开关 S 串联，电压表接在 R 两端。",
);

const ohmDataBank: readonly Situation[] = [
  {
    q: t(
      "Keeping the voltmeter at 2 V, a student records R = 5, 10, 20 Ω and I = 0.4, 0.2, 0.1 A. What is the conclusion?",
      "保持电压表示数为 2 V，记录 R = 5、10、20 Ω 时 I = 0.4、0.2、0.1 A。结论是什么？",
    ),
    a: t("With the voltage fixed, the current is inversely proportional to the resistance", "电压一定时，导体中的电流与导体的电阻成反比"),
    wrong: [
      {
        text: t("With the voltage fixed, the resistance is inversely proportional to the current", "电压一定时，电阻与电流成反比"),
        why: t(
          "The resistance is a property of the resistor; the current is what changes in response.",
          "电阻是导体本身的性质，随之变化的是电流。",
        ),
      },
      {
        text: t("The current is inversely proportional to the resistance", "电流与电阻成反比"),
        why: t("The condition, a fixed voltage, is missing.", "缺少“电压一定”这个条件。"),
      },
    ],
    reason: t(
      "$IR = 2\\ \\mathrm{V}$ every time: **with the voltage fixed, the current is inversely proportional to the resistance**, stated with its condition and with the current as the thing that varies.",
      "每次 $IR = 2\\ \\mathrm{V}$：**电压一定时，电流与电阻成反比**。结论要带条件，并以电流为随之变化的量。",
    ),
  },
  {
    q: t(
      "With a 10 Ω resistor a student records U = 1, 2, 3 V and I = 0.1, 0.2, 0.3 A. What is the conclusion?",
      "用 10 Ω 的电阻，记录 U = 1、2、3 V 时 I = 0.1、0.2、0.3 A。结论是什么？",
    ),
    a: t("With the resistance fixed, the current is proportional to the voltage", "电阻一定时，导体中的电流与导体两端的电压成正比"),
    wrong: [
      {
        text: t("With the resistance fixed, the voltage is proportional to the current", "电阻一定时，电压与电流成正比"),
        why: t("The voltage is the cause, the current the result.", "电压是原因，电流是结果。"),
      },
      {
        text: t("The resistance is proportional to the voltage", "电阻与电压成正比"),
        why: t("The resistance stayed 10 Ω throughout.", "电阻始终是 10 Ω。"),
      },
    ],
    reason: t(
      "$U/I = 10\\ \\Omega$ each time: **with the resistance fixed, the current is proportional to the voltage**.",
      "每次 $U/I = 10\\ \\Omega$：**电阻一定时，电流与电压成正比**。",
    ),
  },
  {
    q: t(
      "A table for a 5 Ω resistor reads U = 1, 1.5, 2, 2.5 V and I = 0.2, 0.3, 0.5, 0.5 A. Which reading is wrong?",
      "5 Ω 电阻的记录：U = 1、1.5、2、2.5 V 时 I = 0.2、0.3、0.5、0.5 A。哪组数据有误？",
    ),
    a: t("The third, 2 V and 0.5 A", "第三组：2 V、0.5 A"),
    wrong: [
      { text: t("The first, 1 V and 0.2 A", "第一组：1 V、0.2 A"), why: t("1 ÷ 0.2 = 5 Ω, as it should be.", "1 ÷ 0.2 = 5 Ω，符合。") },
      {
        text: t("The fourth, 2.5 V and 0.5 A", "第四组：2.5 V、0.5 A"),
        why: t("2.5 ÷ 0.5 = 5 Ω, as it should be.", "2.5 ÷ 0.5 = 5 Ω，符合。"),
      },
    ],
    reason: t(
      "At 2 V the current should be 2 ÷ 5 = 0.4 A; **0.5 A at 2 V** breaks the pattern.",
      "2 V 时电流应为 2 ÷ 5 = 0.4 A，**2 V、0.5 A** 不符合规律。",
    ),
  },
  {
    q: t(
      "Keeping 3 V across R, a student records R = 5, 10, 15 Ω and I = 0.6, 0.3, 0.25 A. Which reading is wrong?",
      "保持 R 两端电压为 3 V，记录 R = 5、10、15 Ω 时 I = 0.6、0.3、0.25 A。哪组数据有误？",
    ),
    a: t("15 Ω and 0.25 A", "15 Ω、0.25 A"),
    wrong: [
      { text: t("5 Ω and 0.6 A", "5 Ω、0.6 A"), why: t("0.6 × 5 = 3 V, as it should be.", "0.6 × 5 = 3 V，符合。") },
      { text: t("10 Ω and 0.3 A", "10 Ω、0.3 A"), why: t("0.3 × 10 = 3 V, as it should be.", "0.3 × 10 = 3 V，符合。") },
    ],
    reason: t(
      "$0.25 \\times 15 = 3.75\\ \\mathrm{V}$, not 3 V: the slider was **not moved back** to bring the voltage to 3 V; the current should be 0.2 A.",
      "$0.25 \\times 15 = 3.75\\ \\mathrm{V}$，不是 3 V：换电阻后**没有调节滑片**使电压回到 3 V，电流应为 0.2 A。",
    ),
  },
  {
    q: t(
      "To show that, at a fixed voltage, I is inversely proportional to R, which graph should be drawn to give a straight line through the origin?",
      "要直观地看出电压一定时 I 与 R 成反比，应画哪个图像，使它是过原点的直线？",
    ),
    a: t("I against 1/R", "I 与 1/R 的图像"),
    wrong: [
      { text: t("I against R", "I 与 R 的图像"), why: t("That is a curve, a hyperbola.", "那是一条曲线（双曲线）。") },
      { text: t("R against U", "R 与 U 的图像"), why: t("U is held fixed here.", "这里 U 保持不变。") },
    ],
    reason: t(
      "$I = U \\cdot \\dfrac{1}{R}$: plotting **I against 1/R** gives a straight line through the origin.",
      "$I = U \\cdot \\dfrac{1}{R}$：画 **I–1/R 图像**是一条过原点的直线。",
    ),
  },
  {
    q: t(
      "Why does the experiment on current and voltage use a fixed resistor and not a small lamp?",
      "探究电流与电压的关系时，为什么用定值电阻而不用小灯泡？",
    ),
    a: t("A lamp's resistance changes as it heats up, so the resistance would not stay fixed", "灯丝电阻随温度变化，不能保持电阻不变"),
    wrong: [
      { text: t("A lamp would be too bright", "小灯泡太亮"), why: t("Brightness is not the reason.", "亮度不是原因。") },
      {
        text: t("A lamp has no resistance", "小灯泡没有电阻"),
        why: t("It has resistance, but not a fixed one.", "灯丝有电阻，只是不固定。"),
      },
    ],
    reason: t(
      "The experiment needs **a fixed resistance**, and a lamp's filament changes resistance with temperature.",
      "实验要控制**电阻不变**，而灯丝的电阻随温度变化。",
    ),
  },
  {
    q: t(
      "In the experiment on current and resistance, the 10 Ω resistor is replaced by a 20 Ω one and S closed. Before adjusting, how has the voltmeter's reading changed?",
      "探究电流与电阻的关系时，把 10 Ω 的电阻换成 20 Ω 的，闭合 S。调节前电压表示数怎样变化？",
    ),
    a: t("It has risen above the preset value", "比预设值变大了"),
    wrong: [
      {
        text: t("It has fallen", "变小了"),
        why: t("The larger resistor takes a larger share of the voltage.", "电阻变大，分得的电压变大。"),
      },
      { text: t("It is unchanged", "不变"), why: t("The shares in series follow the resistances.", "串联分压与电阻有关。") },
    ],
    reason: t(
      "In series the larger resistor takes **more voltage**, so the reading rises; the rheostat must then be turned up to bring it back.",
      "串联电路中电阻大的分得**电压多**，示数变大；要增大滑动变阻器的阻值使示数回到预设值。",
    ),
  },
  {
    q: t("Why are several sets of data taken in these experiments?", "这些实验中为什么要测多组数据？"),
    a: t("To find a general law and avoid a chance result", "为了得出普遍规律，避免偶然性"),
    wrong: [
      {
        text: t("To average them and reduce error", "为了求平均值减小误差"),
        why: t("That is for measuring one fixed quantity, such as a resistance.", "那是测量某个确定的量（如电阻）时的做法。"),
      },
      { text: t("To heat the resistor", "为了让电阻发热"), why: t("Heating is avoided, not sought.", "发热正是要避免的。") },
    ],
    reason: t(
      "In an experiment **seeking a law**, several sets show that it holds in general and not by chance; averaging is for **measuring a quantity**.",
      "**探究规律**的实验测多组数据，是为了得出普遍规律、避免偶然性；求平均值减小误差是**测量物理量**时的做法。",
    ),
  },
  {
    q: t(
      "Closing S, the ammeter reads almost zero and the voltmeter reads about the source voltage. What is the fault?",
      "闭合 S，电流表示数几乎为零，电压表示数接近电源电压。故障是什么？",
    ),
    a: t("The resistor R is broken (open circuit)", "定值电阻 R 断路"),
    wrong: [
      { text: t("R is shorted", "R 短路"), why: t("Then the voltmeter would read zero.", "那样电压表示数为零。") },
      { text: t("The rheostat is broken", "滑动变阻器断路"), why: t("Then the voltmeter would read zero too.", "那样电压表也没有示数。") },
    ],
    reason: t(
      "The voltmeter is connected through to the source, but no current flows: **R is open**, and the voltmeter is in series in its place.",
      "电压表与电源连通，但几乎没有电流：**R 断路**，电压表串联进了电路。",
    ),
  },
  {
    q: t(
      "After changing to a larger resistor, however the slider is moved the voltmeter cannot be brought down to the preset value. Which change could help?",
      "换成较大的电阻后，无论怎样移动滑片，电压表示数都不能降到预设值。下列哪项能解决？",
    ),
    a: t("Use a rheostat with a larger maximum resistance", "换用最大阻值更大的滑动变阻器"),
    wrong: [
      {
        text: t("Use a source of higher voltage", "换用电压更高的电源"),
        why: t("That would push the reading up even further.", "那样示数会更大。"),
      },
      {
        text: t("Lower the preset voltage while the run continues", "在实验中途降低预设电压"),
        why: t("The voltage must be the same throughout one run.", "同一次探究中电压必须保持不变。"),
      },
    ],
    reason: t(
      "The rheostat cannot take enough of the voltage: **a larger rheostat** (or a lower source voltage) lets R's share come down.",
      "滑动变阻器分得的电压不够：换用**最大阻值更大的滑动变阻器**（或降低电源电压）能使 R 分得的电压降下来。",
    ),
  },
  {
    q: t("Before closing S, where should the rheostat's slider be?", "闭合 S 前，滑动变阻器的滑片应放在哪里？"),
    a: t("At its largest resistance", "阻值最大处"),
    wrong: [
      { text: t("At its smallest resistance", "阻值最小处"), why: t("The current could be too large.", "电流可能过大。") },
      { text: t("In the middle", "中间"), why: t("The largest resistance protects the circuit best.", "阻值最大时保护作用最好。") },
    ],
    reason: t(
      "At **its largest resistance** the current is least, which **protects the circuit**.",
      "放在**阻值最大处**，电流最小，起**保护电路**的作用。",
    ),
  },
  {
    q: t(
      "In the experiment on current and resistance, the resistor is changed but the slider is not moved. What goes wrong?",
      "探究电流与电阻的关系时，换了电阻却没有移动滑片。会出现什么问题？",
    ),
    a: t("The voltage across R changes, so the voltage is not controlled", "R 两端的电压改变，没有控制电压不变"),
    wrong: [
      {
        text: t("Nothing: the source voltage is fixed", "没有问题：电源电压不变"),
        why: t("R's share changes with R.", "R 分得的电压随 R 改变。"),
      },
      {
        text: t("The current stays the same", "电流不变"),
        why: t("The total resistance has changed, so the current changes.", "总电阻变了，电流也变了。"),
      },
    ],
    reason: t(
      "R's share of the voltage depends on R, so it changes; the **controlled variable**, the voltage across R, is lost.",
      "R 分得的电压随 R 改变，**控制变量**（R 两端的电压）没有保持不变。",
    ),
  },
];

const ohmData = bankKP(
  "data-from-the-ohms-law-experiments",
  t("Data and faults in the experiments", "探究电流与电压、电阻关系的数据与故障"),
  t(
    `Two experiments lead to Ohm's law.
- **Resistance fixed**, the voltage changed by the rheostat: **the current is proportional to the voltage**.
- **Voltage fixed**, the resistor changed and the voltage brought back each time with the rheostat: **the current is inversely proportional to the resistance**.

To read the data, check $U/I$ (constant in the first) or $IR$ (constant in the second); a reading that breaks the pattern is wrong. State a conclusion **with its condition**, and with the current as what changes.

> **Watch out.** Never say "the resistance is proportional to the voltage": the resistance belongs to the resistor and does not depend on $U$ or $I$.`,
    `由两个实验得出欧姆定律。
- **电阻一定**，用滑动变阻器改变电压：**电流与电压成正比**。
- **电压一定**，更换电阻，每次用滑动变阻器把电压调回原值：**电流与电阻成反比**。

分析数据时，检查 $U/I$（第一个实验中不变）或 $IR$（第二个实验中不变）；不符合规律的那组就是错误数据。结论要**带上条件**，并以电流为随之变化的量。

> **注意。** 不能说“电阻与电压成正比”：电阻是导体本身的性质，与 $U$、$I$ 无关。`,
  ),
  ohmDataBank,
  t("Check the data against U/I or IR, and the conclusion for its condition.", "用 U/I 或 IR 检验数据，并检查结论是否带有条件。"),
);

const presetCases: readonly { readonly u: number; readonly u0: number; readonly r: number }[] = [
  { u: 6, u0: 2, r: 10 },
  { u: 6, u0: 3, r: 15 },
  { u: 4.5, u0: 2.5, r: 10 },
  { u: 6, u0: 2.5, r: 20 },
  { u: 3, u0: 2, r: 10 },
  { u: 4.5, u0: 1.5, r: 5 },
  { u: 6, u0: 4, r: 20 },
  { u: 4.5, u0: 3, r: 25 },
  { u: 6, u0: 1.5, r: 5 },
  { u: 3, u0: 1.5, r: 20 },
  { u: 4.5, u0: 2, r: 20 },
  { u: 6, u0: 2, r: 25 },
];

const presetSetting: KnowledgePointDef = {
  id: "rheostat-setting-for-the-preset-voltage",
  title: t("Setting the rheostat for the preset voltage", "使定值电阻两端电压保持不变时变阻器的阻值"),
  explanation: t(
    `With the voltage across R held at $U_0$, the rheostat takes the rest, $U - U_0$. In series the voltages go as the resistances:
$$\\dfrac{R'}{R} = \\dfrac{U - U_0}{U_0},\\qquad R' = R \\cdot \\dfrac{U - U_0}{U_0}.$$
On $6\\ \\mathrm{V}$ with $U_0 = 2\\ \\mathrm{V}$, the rheostat takes $4\\ \\mathrm{V}$, twice R's share, so it must be set to $2R$: $20\\ \\Omega$ for a $10\\ \\Omega$ resistor.

> **Watch out.** The ratio $R'/R$ is the same for every resistor in one run, so a larger R needs a larger rheostat setting.`,
    `R 两端电压保持为 $U_0$ 时，滑动变阻器分得其余的电压 $U - U_0$。串联电路中电压之比等于电阻之比：
$$\\dfrac{R'}{R} = \\dfrac{U - U_0}{U_0},\\qquad R' = R \\cdot \\dfrac{U - U_0}{U_0}$$
电源 $6\\ \\mathrm{V}$、$U_0 = 2\\ \\mathrm{V}$ 时，变阻器分得 $4\\ \\mathrm{V}$，是 R 的 2 倍，所以要调到 $2R$：$10\\ \\Omega$ 的电阻配 $20\\ \\Omega$。

> **注意。** 同一次探究中 $R'/R$ 对每个电阻都相同，所以 R 越大，变阻器接入的阻值也越大。`,
  ),
  generate(rng) {
    const c = rng.cycle(presetCases);
    const U = n(c.u);
    const U0 = n(c.u0);
    const R = n(c.r);
    const rest = U.sub(U0);
    const Rp = R.mul(rest).div(U0);
    const I = U0.div(R);
    return {
      ...quantityProblem({
        prompt: t(
          `In the experiment on current and resistance, the source gives $${c.u}\\ \\mathrm{V}$ and the voltage across R is kept at $${c.u0}\\ \\mathrm{V}$. With $R = ${c.r}\\ \\Omega$ in place, to what resistance must the rheostat be set?`,
          `探究电流与电阻的关系时，电源电压为 $${c.u}\\ \\mathrm{V}$，R 两端的电压保持 $${c.u0}\\ \\mathrm{V}$ 不变。接入 $R = ${c.r}\\ \\Omega$ 时，滑动变阻器接入电路的阻值应为多少？`,
        ),
        answer: Rp,
        unit: "Ω",
        mistakes: [
          {
            value: R.mul(U0).div(rest),
            why: t("The ratio is upside down: the rheostat takes U − U₀.", "比例倒了：变阻器分得的电压是 U − U₀。"),
          },
          { value: U.div(I), why: t("That is the total resistance; take R away.", "那是总电阻，还要减去 R。") },
        ],
        solution: withCheck(
          t(
            `The current is $I = \\dfrac{U_0}{R} = \\dfrac{${c.u0}}{${c.r}} = ${show(I)}\\ \\mathrm{A}$, and the rheostat takes $U - U_0 = ${show(rest)}\\ \\mathrm{V}$, so
$$R' = \\dfrac{${show(rest)}}{${show(I)}} = ${qty(Rp, "Ω")}.$$`,
            `电流 $I = \\dfrac{U_0}{R} = \\dfrac{${c.u0}}{${c.r}} = ${show(I)}\\ \\mathrm{A}$，变阻器分得 $U - U_0 = ${show(rest)}\\ \\mathrm{V}$，所以
$$R' = \\dfrac{${show(rest)}}{${show(I)}} = ${qty(Rp, "Ω")}$$`,
          ),
          t(
            `$${show(I)} \\times (${c.r} + ${show(Rp)}) = ${show(I.mul(R.add(Rp)))}\\ \\mathrm{V}$, the source's voltage. ✓`,
            `$${show(I)} \\times (${c.r} + ${show(Rp)}) = ${show(I.mul(R.add(Rp)))}\\ \\mathrm{V}$，等于电源电压。✓`,
          ),
        ),
      }),
      figure: ohmExperimentFigure,
    };
  },
};

const limitCases: readonly {
  readonly u: number;
  readonly rmax: number;
  readonly u0?: number;
  readonly r?: number;
}[] = [
  { u: 6, rmax: 20, u0: 2 },
  { u: 6, rmax: 50, r: 25 },
  { u: 4.5, rmax: 20, u0: 2 },
  { u: 6, rmax: 30, r: 20 },
  { u: 4.5, rmax: 10, u0: 3 },
  { u: 6, rmax: 20, r: 30 },
  { u: 6, rmax: 40, u0: 2 },
  { u: 4.5, rmax: 15, r: 30 },
  { u: 3, rmax: 10, u0: 2 },
  { u: 6, rmax: 25, u0: 3.5 },
  { u: 4.5, rmax: 25, r: 20 },
  { u: 6, rmax: 15, r: 25 },
];

const experimentLimits: KnowledgePointDef = {
  id: "limits-of-the-ohms-law-experiment",
  title: t("What the rheostat allows", "滑动变阻器对实验的限制"),
  explanation: t(
    `The larger R is, the more the rheostat must take. With the rheostat at its largest, $R'_{\\max}$, R can still be brought down to $U_0$ only if
$$R \\le R'_{\\max} \\cdot \\dfrac{U_0}{U - U_0}.$$
Turned round, for the largest resistor $R$ to be usable, the preset voltage must be at least
$$U_0 \\ge U \\cdot \\dfrac{R}{R + R'_{\\max}}.$$
On $6\\ \\mathrm{V}$ with a $20\\ \\Omega$ rheostat and $U_0 = 2\\ \\mathrm{V}$, the largest usable resistor is $20 \\times \\dfrac{2}{4} = 10\\ \\Omega$.

> **Watch out.** The limit comes from the rheostat's **largest** resistance; the least preset voltage is a **smallest** value.`,
    `R 越大，滑动变阻器要分的电压越多。变阻器调到最大阻值 $R'_{\\max}$ 时，R 两端电压仍能降到 $U_0$ 的条件是
$$R \\le R'_{\\max} \\cdot \\dfrac{U_0}{U - U_0}$$
反过来，要使最大的电阻 $R$ 也能用，预设电压至少为
$$U_0 \\ge U \\cdot \\dfrac{R}{R + R'_{\\max}}$$
电源 $6\\ \\mathrm{V}$、变阻器最大 $20\\ \\Omega$、$U_0 = 2\\ \\mathrm{V}$ 时，能用的最大电阻为 $20 \\times \\dfrac{2}{4} = 10\\ \\Omega$。

> **注意。** 限制来自变阻器的**最大**阻值；预设电压求的是**最小**值。`,
  ),
  generate(rng) {
    const c = rng.cycle(limitCases);
    const U = n(c.u);
    const Rm = n(c.rmax);
    if (c.u0 !== undefined) {
      const U0 = n(c.u0);
      const Rlim = Rm.mul(U0).div(U.sub(U0));
      return {
        ...quantityProblem({
          prompt: t(
            `In the experiment on current and resistance, the source gives $${c.u}\\ \\mathrm{V}$, the rheostat's largest resistance is $${c.rmax}\\ \\Omega$, and the voltage across R is to be kept at $${c.u0}\\ \\mathrm{V}$. What is the largest resistor R that can be used?`,
            `探究电流与电阻的关系时，电源电压为 $${c.u}\\ \\mathrm{V}$，滑动变阻器的最大阻值为 $${c.rmax}\\ \\Omega$，R 两端电压要保持 $${c.u0}\\ \\mathrm{V}$。能接入的定值电阻 R 最大是多少？`,
          ),
          answer: Rlim,
          unit: "Ω",
          mistakes: [
            {
              value: Rm.mul(U.sub(U0)).div(U0),
              why: t("The ratio is upside down: R takes U₀, the rheostat U − U₀.", "比例倒了：R 分得 U₀，变阻器分得 U − U₀。"),
            },
            {
              value: Rm,
              why: t(
                "R need not equal the rheostat; it shares in the ratio of the voltages.",
                "R 不一定等于变阻器的阻值，要按电压之比分配。",
              ),
            },
          ],
          solution: withCheck(
            t(
              `With the rheostat at $${c.rmax}\\ \\Omega$ taking $${c.u} - ${c.u0} = ${show(U.sub(U0))}\\ \\mathrm{V}$, the current is $\\dfrac{${show(U.sub(U0))}}{${c.rmax}}\\ \\mathrm{A}$, and R, taking $${c.u0}\\ \\mathrm{V}$, can be at most
$$R = ${c.rmax} \\times \\dfrac{${c.u0}}{${show(U.sub(U0))}} = ${qty(Rlim, "Ω")}.$$`,
              `变阻器取最大阻值 $${c.rmax}\\ \\Omega$、分得 $${c.u} - ${c.u0} = ${show(U.sub(U0))}\\ \\mathrm{V}$ 时，电流为 $\\dfrac{${show(U.sub(U0))}}{${c.rmax}}\\ \\mathrm{A}$，R 分得 $${c.u0}\\ \\mathrm{V}$，所以 R 最大为
$$R = ${c.rmax} \\times \\dfrac{${c.u0}}{${show(U.sub(U0))}} = ${qty(Rlim, "Ω")}$$`,
            ),
            t(
              `In series $${show(Rlim)} : ${c.rmax} = ${c.u0} : ${show(U.sub(U0))}$. ✓`,
              `串联时 $${show(Rlim)} : ${c.rmax} = ${c.u0} : ${show(U.sub(U0))}$。✓`,
            ),
          ),
        }),
        figure: ohmExperimentFigure,
      };
    }
    const R = n(c.r ?? 0);
    const U0 = U.mul(R).div(R.add(Rm));
    return {
      ...quantityProblem({
        prompt: t(
          `In the experiment on current and resistance, the source gives $${c.u}\\ \\mathrm{V}$, the rheostat's largest resistance is $${c.rmax}\\ \\Omega$, and the largest resistor to be used is $${c.r}\\ \\Omega$. What is the least voltage at which R can be kept?`,
          `探究电流与电阻的关系时，电源电压为 $${c.u}\\ \\mathrm{V}$，滑动变阻器的最大阻值为 $${c.rmax}\\ \\Omega$，要用的最大定值电阻为 $${c.r}\\ \\Omega$。R 两端保持的电压最小为多少？`,
        ),
        answer: U0,
        unit: "V",
        mistakes: [
          {
            value: U.mul(Rm).div(R.add(Rm)),
            why: t("That is the rheostat's share; R takes the rest.", "那是变阻器分得的电压，R 分得的是其余部分。"),
          },
          { value: U.div(n(2)), why: t("The shares follow the resistances, not halves.", "电压按电阻分配，不是平分。") },
        ],
        solution: withCheck(
          t(
            `With the largest resistor $${c.r}\\ \\Omega$ and the rheostat at its largest $${c.rmax}\\ \\Omega$, R's share is the least it can be:
$$U_0 = ${c.u} \\times \\dfrac{${c.r}}{${c.r} + ${c.rmax}} = ${qty(U0, "V")}.$$
Any lower preset voltage could not be reached with this resistor.`,
            `接入最大电阻 $${c.r}\\ \\Omega$、变阻器调到最大 $${c.rmax}\\ \\Omega$ 时，R 分得的电压最小：
$$U_0 = ${c.u} \\times \\dfrac{${c.r}}{${c.r} + ${c.rmax}} = ${qty(U0, "V")}$$
预设电压再低，这个电阻就无法调到。`,
          ),
          t(
            `The rheostat takes $${c.u} - ${show(U0)} = ${show(U.sub(U0))}\\ \\mathrm{V}$, and $${show(U0)} : ${show(U.sub(U0))} = ${c.r} : ${c.rmax}$. ✓`,
            `变阻器分得 $${c.u} - ${show(U0)} = ${show(U.sub(U0))}\\ \\mathrm{V}$，且 $${show(U0)} : ${show(U.sub(U0))} = ${c.r} : ${c.rmax}$。✓`,
          ),
        ),
      }),
      figure: ohmExperimentFigure,
    };
  },
};

/** currentVoltageResistanceExperimentMiddle is the topic of the experiments on current, voltage and resistance, by numbers. */
export const currentVoltageResistanceExperimentMiddle: TopicDef = {
  id: "current-voltage-resistance-experiment-middle",
  title: t("Exploring Current, Voltage and Resistance", "探究电流与电压、电阻的关系"),
  summary: t(
    "Read the data and faults of the experiments that lead to Ohm's law, set the rheostat to hold the preset voltage, and find what resistors and preset voltages the rheostat allows.",
    "分析探究电流与电压、电阻关系实验的数据和故障，计算保持电压不变时变阻器的阻值，求变阻器允许的电阻和预设电压范围。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-in-circuits-middle"],
  encompasses: [],
  intro: t(
    `Ohm's law came from experiments: hold the resistance and change the voltage, then hold the voltage and change the resistance. The second is the harder one, because each new resistor takes a different share of the voltage, and the rheostat must bring it back every time.

In this lesson we work the experiments by numbers: which reading in a table is wrong, where the rheostat must be set, and why a rheostat that is too small makes the largest resistors unusable.`,
    `欧姆定律来自实验：先保持电阻不变、改变电压，再保持电压不变、改变电阻。后一个实验更难，因为每换一个电阻，它分得的电压就不同，每次都要用滑动变阻器把电压调回来。

这节课用数据来分析这些实验：表中哪组数据有误，滑动变阻器要调到多大，以及为什么变阻器太小会使最大的电阻无法使用。`,
  ),
  knowledgePoints: [ohmData, presetSetting, experimentLimits],
};

// Measuring a resistance with one meter and a known resistor

const voltmeterR0Figure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      wire([0, 1], [1, 1]),
      part("resistor", [1, 1], [2, 1], { label: "Rₓ" }),
      part("resistor", [2, 1], [4, 1], { label: "R₀" }),
      wire([4, 1], [4, 3]),
      part("switch", [4, 3], [2, 3], { label: "S", below: true, closed: true }),
      wire([2, 3], [0, 3]),
      wire([1, 1], [1, 0]),
      part("voltmeter", [1, 0], [2, 0], { label: "V" }),
      wire([2, 0], [2, 1]),
      wire([2, 1], [2, 2]),
      part("switch", [2, 2], [4, 2], { label: "S₁", below: true }),
    ],
    dots: [
      [1, 1],
      [2, 1],
      [4, 2],
    ],
  }),
  "Rₓ and R₀ in series with a source and switch S; a voltmeter is across Rₓ, and switch S₁, shown open, is across R₀.",
  "Rₓ 与 R₀ 串联接在电源上，S 为开关；电压表接在 Rₓ 两端，开关 S₁（图中断开）与 R₀ 并联。",
);

const voltmeterR0Cases: readonly { readonly u: number; readonly ux: number; readonly r0: number }[] = [
  { u: 3, ux: 2, r0: 10 },
  { u: 6, ux: 4, r0: 20 },
  { u: 4.5, ux: 1.5, r0: 10 },
  { u: 3, ux: 1, r0: 20 },
  { u: 6, ux: 2.4, r0: 15 },
  { u: 4.5, ux: 3, r0: 5 },
  { u: 6, ux: 1.5, r0: 30 },
  { u: 3, ux: 1.8, r0: 10 },
  { u: 4.5, ux: 2.5, r0: 8 },
  { u: 6, ux: 5, r0: 4 },
  { u: 3, ux: 2.4, r0: 5 },
  { u: 6, ux: 3.6, r0: 12 },
];

const voltmeterAndR0: KnowledgePointDef = {
  id: "resistance-with-a-voltmeter-and-a-known-resistor",
  title: t("A resistance with a voltmeter and a known resistor", "用电压表和定值电阻测电阻"),
  explanation: t(
    `Without an ammeter, the known resistor $R_0$ tells the current. Put $R_x$ and $R_0$ in series, with the voltmeter across $R_x$ and a switch S₁ across $R_0$:
- S₁ **closed** shorts $R_0$: the voltmeter reads the source voltage $U$;
- S₁ **open**: it reads $U_x$, and $R_0$ has $U - U_x$.

The current is shared, so $\\dfrac{U_x}{R_x} = \\dfrac{U - U_x}{R_0}$ and
$$R_x = \\dfrac{U_x}{U - U_x} R_0.$$

> **Watch out.** With S₁ open, the voltmeter does not read $R_0$'s voltage: that is $U - U_x$.`,
    `没有电流表时，可以用已知的定值电阻 $R_0$ 求电流。把 $R_x$ 与 $R_0$ 串联，电压表接在 $R_x$ 两端，开关 S₁ 与 $R_0$ 并联：
- 闭合 S₁，$R_0$ 被短路，电压表示数为电源电压 $U$；
- 断开 S₁，电压表示数为 $U_x$，$R_0$ 两端电压为 $U - U_x$。

串联电流相等，$\\dfrac{U_x}{R_x} = \\dfrac{U - U_x}{R_0}$，所以
$$R_x = \\dfrac{U_x}{U - U_x} R_0$$

> **注意。** 断开 S₁ 时电压表测的不是 $R_0$ 的电压，$R_0$ 两端电压是 $U - U_x$。`,
  ),
  generate(rng) {
    const c = rng.cycle(voltmeterR0Cases);
    const U = n(c.u);
    const Ux = n(c.ux);
    const R0 = n(c.r0);
    const U0 = U.sub(Ux);
    const Rx = Ux.mul(R0).div(U0);
    const I = U0.div(R0);
    return {
      ...quantityProblem({
        prompt: t(
          `To measure $R_x$, a student uses the circuit with $R_0 = ${c.r0}\\ \\Omega$. With S and S₁ both closed the voltmeter reads $${c.u}\\ \\mathrm{V}$; with S closed and S₁ open it reads $${c.ux}\\ \\mathrm{V}$. What is $R_x$?`,
          `为测 $R_x$，某同学用图示电路，$R_0 = ${c.r0}\\ \\Omega$。闭合 S、S₁ 时电压表示数为 $${c.u}\\ \\mathrm{V}$；闭合 S、断开 S₁ 时示数为 $${c.ux}\\ \\mathrm{V}$。$R_x$ 是多少？`,
        ),
        answer: Rx,
        unit: "Ω",
        mistakes: [
          { value: Ux.mul(R0).div(U), why: t("R₀'s voltage is U − Uₓ, not U.", "R₀ 两端电压是 U − Uₓ，不是 U。") },
          { value: U0.mul(R0).div(Ux), why: t("The ratio is upside down.", "比例倒了。") },
        ],
        solution: withCheck(
          t(
            `S₁ closed shorts $R_0$, so the source gives $U = ${c.u}\\ \\mathrm{V}$. With S₁ open, $R_0$ has $${c.u} - ${c.ux} = ${show(U0)}\\ \\mathrm{V}$, so the current is $I = \\dfrac{${show(U0)}}{${c.r0}} = ${show(I)}\\ \\mathrm{A}$ and
$$R_x = \\dfrac{U_x}{I} = \\dfrac{${c.ux}}{${show(I)}} = ${qty(Rx, "Ω")}.$$`,
            `闭合 S₁ 时 $R_0$ 被短路，电源电压 $U = ${c.u}\\ \\mathrm{V}$。断开 S₁ 时，$R_0$ 两端电压为 $${c.u} - ${c.ux} = ${show(U0)}\\ \\mathrm{V}$，电流 $I = \\dfrac{${show(U0)}}{${c.r0}} = ${show(I)}\\ \\mathrm{A}$，所以
$$R_x = \\dfrac{U_x}{I} = \\dfrac{${c.ux}}{${show(I)}} = ${qty(Rx, "Ω")}$$`,
          ),
          t(
            `$${show(I)} \\times (${show(Rx)} + ${c.r0}) = ${show(I.mul(Rx.add(R0)))}\\ \\mathrm{V}$, the source. ✓`,
            `$${show(I)} \\times (${show(Rx)} + ${c.r0}) = ${show(I.mul(Rx.add(R0)))}\\ \\mathrm{V}$，等于电源电压。✓`,
          ),
        ),
      }),
      figure: voltmeterR0Figure,
    };
  },
};

const ammeterR0Figure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      wire([0, 1], [1, 1]),
      part("resistor", [1, 1], [4, 1], { label: "R₀" }),
      wire([1, 1], [1, 2]),
      part("resistor", [1, 2], [2, 2], { label: "Rₓ", below: true }),
      part("switch", [2, 2], [4, 2], { label: "S₁", below: true }),
      wire([4, 1], [4, 2]),
      wire([4, 1], [5, 1]),
      part("ammeter", [5, 1], [5, 3], { label: "A", below: true }),
      part("switch", [5, 3], [3, 3], { label: "S", below: true, closed: true }),
      wire([3, 3], [0, 3]),
    ],
    dots: [
      [1, 1],
      [4, 1],
    ],
  }),
  "R₀ and Rₓ in parallel across a source, with switch S₁, shown open, in Rₓ's branch; an ammeter A and switch S are in the main line.",
  "R₀ 与 Rₓ 并联接在电源上，开关 S₁（图中断开）在 Rₓ 支路；电流表 A 和开关 S 在干路上。",
);

const ammeterR0Cases: readonly { readonly r0: number; readonly i0: string; readonly i: string }[] = [
  { r0: 10, i0: "0.3", i: "0.5" },
  { r0: 20, i0: "0.15", i: "0.45" },
  { r0: 5, i0: "0.6", i: "0.9" },
  { r0: 10, i0: "0.45", i: "0.6" },
  { r0: 15, i0: "0.2", i: "0.3" },
  { r0: 30, i0: "0.2", i: "0.6" },
  { r0: 10, i0: "0.6", i: "0.8" },
  { r0: 20, i0: "0.3", i: "0.5" },
  { r0: 12, i0: "0.25", i: "0.4" },
  { r0: 25, i0: "0.24", i: "0.54" },
  { r0: 8, i0: "0.5", i: "0.7" },
  { r0: 40, i0: "0.1", i: "0.5" },
];

const ammeterAndR0: KnowledgePointDef = {
  id: "resistance-with-an-ammeter-and-a-known-resistor",
  title: t("A resistance with an ammeter and a known resistor", "用电流表和定值电阻测电阻"),
  explanation: t(
    `Without a voltmeter, the known resistor $R_0$ tells the voltage. Put $R_0$ and $R_x$ in parallel, with a switch S₁ in $R_x$'s branch and the ammeter in the main line:
- S₁ **open**: only $R_0$ carries current, $I_0$, so the source voltage is $U = I_0 R_0$;
- S₁ **closed**: the ammeter reads the total $I$, and $R_x$ carries $I - I_0$.

So
$$R_x = \\dfrac{I_0}{I - I_0} R_0.$$

> **Watch out.** With S₁ closed the ammeter reads the **total**; $R_x$'s current is the increase $I - I_0$.`,
    `没有电压表时，可以用已知的定值电阻 $R_0$ 求电压。把 $R_0$ 与 $R_x$ 并联，开关 S₁ 在 $R_x$ 支路，电流表在干路：
- 断开 S₁，只有 $R_0$ 中有电流 $I_0$，电源电压 $U = I_0 R_0$；
- 闭合 S₁，电流表示数为干路电流 $I$，通过 $R_x$ 的电流为 $I - I_0$。

所以
$$R_x = \\dfrac{I_0}{I - I_0} R_0$$

> **注意。** 闭合 S₁ 时电流表测的是**干路**电流，$R_x$ 的电流是增加的部分 $I - I_0$。`,
  ),
  generate(rng) {
    const c = rng.cycle(ammeterR0Cases);
    const R0 = n(c.r0);
    const I0 = n(c.i0);
    const I = n(c.i);
    const U = I0.mul(R0);
    const Ix = I.sub(I0);
    const Rx = U.div(Ix);
    return {
      ...quantityProblem({
        prompt: t(
          `To measure $R_x$, a student uses the circuit with $R_0 = ${c.r0}\\ \\Omega$. With S closed and S₁ open the ammeter reads $${c.i0}\\ \\mathrm{A}$; with both closed it reads $${c.i}\\ \\mathrm{A}$. What is $R_x$?`,
          `为测 $R_x$，某同学用图示电路，$R_0 = ${c.r0}\\ \\Omega$。闭合 S、断开 S₁ 时电流表示数为 $${c.i0}\\ \\mathrm{A}$；S、S₁ 都闭合时示数为 $${c.i}\\ \\mathrm{A}$。$R_x$ 是多少？`,
        ),
        answer: Rx,
        unit: "Ω",
        mistakes: [
          { value: U.div(I), why: t("Rₓ carries I − I₀, not the total I.", "通过 Rₓ 的电流是 I − I₀，不是干路电流 I。") },
          {
            value: Ix.mul(R0).div(I0),
            why: t(
              "The ratio is upside down: in parallel, the larger current has the smaller resistance.",
              "比例倒了：并联时电流大的电阻小。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `With S₁ open, $U = I_0 R_0 = ${c.i0} \\times ${c.r0} = ${show(U)}\\ \\mathrm{V}$. With S₁ closed, $R_x$ carries $${c.i} - ${c.i0} = ${show(Ix)}\\ \\mathrm{A}$ at the same voltage, so
$$R_x = \\dfrac{${show(U)}}{${show(Ix)}} = ${qty(Rx, "Ω")}.$$`,
            `断开 S₁ 时，$U = I_0 R_0 = ${c.i0} \\times ${c.r0} = ${show(U)}\\ \\mathrm{V}$。闭合 S₁ 时，通过 $R_x$ 的电流为 $${c.i} - ${c.i0} = ${show(Ix)}\\ \\mathrm{A}$，电压相同，所以
$$R_x = \\dfrac{${show(U)}}{${show(Ix)}} = ${qty(Rx, "Ω")}$$`,
          ),
          t(
            `$\\dfrac{${show(U)}}{${c.r0}} + \\dfrac{${show(U)}}{${show(Rx)}} = ${show(U.div(R0).add(U.div(Rx)))}\\ \\mathrm{A}$, the total. ✓`,
            `$\\dfrac{${show(U)}}{${c.r0}} + \\dfrac{${show(U)}}{${show(Rx)}} = ${show(U.div(R0).add(U.div(Rx)))}\\ \\mathrm{A}$，等于干路电流。✓`,
          ),
        ),
      }),
      figure: ammeterR0Figure,
    };
  },
};

const ammeterShortFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      part("ammeter", [0, 1], [2, 1], { label: "A" }),
      part("resistor", [2, 1], [3, 1], { label: "Rₓ" }),
      part("resistor", [3, 1], [5, 1], { label: "R₀" }),
      wire([5, 1], [5, 3]),
      part("switch", [5, 3], [3, 3], { label: "S", below: true, closed: true }),
      wire([3, 3], [0, 3]),
      wire([3, 1], [3, 2]),
      part("switch", [3, 2], [5, 2], { label: "S₁", below: true }),
    ],
    dots: [
      [3, 1],
      [5, 2],
    ],
  }),
  "An ammeter, Rₓ and R₀ in series with a source and switch S; switch S₁, shown open, is across R₀.",
  "电流表、Rₓ 与 R₀ 串联接在电源上，S 为开关；开关 S₁（图中断开）与 R₀ 并联。",
);

const ammeterShortCases: readonly { readonly r0: number; readonly i1: string; readonly i2: string }[] = [
  { r0: 10, i1: "0.6", i2: "0.2" },
  { r0: 20, i1: "0.3", i2: "0.2" },
  { r0: 5, i1: "0.5", i2: "0.3" },
  { r0: 10, i1: "0.45", i2: "0.3" },
  { r0: 15, i1: "0.4", i2: "0.16" },
  { r0: 30, i1: "0.3", i2: "0.1" },
  { r0: 10, i1: "0.3", i2: "0.2" },
  { r0: 20, i1: "0.6", i2: "0.2" },
  { r0: 12, i1: "0.5", i2: "0.2" },
  { r0: 25, i1: "0.36", i2: "0.16" },
  { r0: 8, i1: "0.6", i2: "0.4" },
  { r0: 40, i1: "0.2", i2: "0.12" },
];

const ammeterShortR0: KnowledgePointDef = {
  id: "resistance-with-an-ammeter-and-a-shorting-switch",
  title: t("A resistance with an ammeter and a shorting switch", "用电流表和短路开关测电阻"),
  explanation: t(
    `With only an ammeter, $R_x$ and $R_0$ can also go **in series**, with a switch S₁ across $R_0$:
- S₁ **closed** shorts $R_0$: $I_1 = \\dfrac{U}{R_x}$;
- S₁ **open**: $I_2 = \\dfrac{U}{R_x + R_0}$.

The source voltage is the same both times, $I_1 R_x = I_2 (R_x + R_0)$, so
$$R_x = \\dfrac{I_2}{I_1 - I_2} R_0.$$

> **Watch out.** Opening S₁ **adds** $R_0$, so the current gets smaller: the larger reading belongs to S₁ closed.`,
    `只有电流表时，也可以把 $R_x$ 与 $R_0$ **串联**，开关 S₁ 与 $R_0$ 并联：
- 闭合 S₁，$R_0$ 被短路：$I_1 = \\dfrac{U}{R_x}$；
- 断开 S₁：$I_2 = \\dfrac{U}{R_x + R_0}$。

两次电源电压相同，$I_1 R_x = I_2 (R_x + R_0)$，所以
$$R_x = \\dfrac{I_2}{I_1 - I_2} R_0$$

> **注意。** 断开 S₁ 时**串入了** $R_0$，电流变小：较大的示数对应 S₁ 闭合。`,
  ),
  generate(rng) {
    const c = rng.cycle(ammeterShortCases);
    const R0 = n(c.r0);
    const I1 = n(c.i1);
    const I2 = n(c.i2);
    const Rx = I2.mul(R0).div(I1.sub(I2));
    const U = I1.mul(Rx);
    return {
      ...quantityProblem({
        prompt: t(
          `To measure $R_x$, a student uses the circuit with $R_0 = ${c.r0}\\ \\Omega$. With S and S₁ both closed the ammeter reads $${c.i1}\\ \\mathrm{A}$; with S closed and S₁ open it reads $${c.i2}\\ \\mathrm{A}$. What is $R_x$?`,
          `为测 $R_x$，某同学用图示电路，$R_0 = ${c.r0}\\ \\Omega$。S、S₁ 都闭合时电流表示数为 $${c.i1}\\ \\mathrm{A}$；闭合 S、断开 S₁ 时示数为 $${c.i2}\\ \\mathrm{A}$。$R_x$ 是多少？`,
        ),
        answer: Rx,
        unit: "Ω",
        mistakes: [
          { value: I1.mul(R0).div(I1.sub(I2)), why: t("That is Rₓ + R₀; take R₀ away.", "那是 Rₓ + R₀，还要减去 R₀。") },
          { value: I2.mul(R0).div(I1), why: t("Set up the source voltage the same in both states.", "要列出两次电源电压相等的方程。") },
        ],
        solution: withCheck(
          t(
            `The source voltage is the same: $${c.i1} R_x = ${c.i2}(R_x + ${c.r0})$, so $(${c.i1} - ${c.i2}) R_x = ${c.i2} \\times ${c.r0}$ and
$$R_x = \\dfrac{${show(I2.mul(R0))}}{${show(I1.sub(I2))}} = ${qty(Rx, "Ω")}.$$`,
            `电源电压不变：$${c.i1} R_x = ${c.i2}(R_x + ${c.r0})$，所以 $(${c.i1} - ${c.i2}) R_x = ${c.i2} \\times ${c.r0}$，
$$R_x = \\dfrac{${show(I2.mul(R0))}}{${show(I1.sub(I2))}} = ${qty(Rx, "Ω")}$$`,
          ),
          t(
            `$U = ${c.i1} \\times ${show(Rx)} = ${show(U)}\\ \\mathrm{V}$, and $${c.i2} \\times (${show(Rx)} + ${c.r0}) = ${show(I2.mul(Rx.add(R0)))}\\ \\mathrm{V}$ too. ✓`,
            `$U = ${c.i1} \\times ${show(Rx)} = ${show(U)}\\ \\mathrm{V}$，而 $${c.i2} \\times (${show(Rx)} + ${c.r0}) = ${show(I2.mul(Rx.add(R0)))}\\ \\mathrm{V}$ 也相等。✓`,
          ),
        ),
      }),
      figure: ammeterShortFigure,
    };
  },
};

/** specialResistanceMeasurementsMiddle is the topic of measuring a resistance with one meter and a known resistor. */
export const specialResistanceMeasurementsMiddle: TopicDef = {
  id: "special-resistance-measurements-middle",
  title: t("Measuring Resistance with One Meter", "只用一个电表测电阻"),
  summary: t(
    "Measure an unknown resistance with a voltmeter and a known resistor, with an ammeter and a known resistor in parallel, or with an ammeter and a switch that shorts the known resistor.",
    "用电压表和定值电阻、用电流表和并联的定值电阻、用电流表和短路定值电阻的开关测未知电阻。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["measuring-resistance-middle"],
  encompasses: [],
  intro: t(
    `The usual way to measure a resistance needs both an ammeter and a voltmeter. With only one of them, a resistor of known value can stand in for the missing meter: in series it shares the current, so its voltage tells the current; in parallel it shares the voltage, so its current tells the voltage.

A switch then lets the one meter take two readings, and two readings are enough to find the unknown resistance.`,
    `伏安法测电阻要同时用电流表和电压表。只有其中一个时，可以用阻值已知的定值电阻代替缺少的电表：串联时它与待测电阻电流相同，由它的电压可求电流；并联时它与待测电阻电压相同，由它的电流可求电压。

再用开关让一个电表读出两个示数，就足以求出未知电阻。`,
  ),
  knowledgePoints: [voltmeterAndR0, ammeterAndR0, ammeterShortR0],
};

// Source voltage from two states of a circuit

const twoStateFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      part("ammeter", [0, 1], [2, 1], { label: "A" }),
      part("resistor", [2, 1], [3, 1], { label: "R₁" }),
      part("rheostat", [3, 1], [5, 1], { label: "R₂" }),
      wire([5, 1], [5, 3]),
      part("switch", [5, 3], [3, 3], { label: "S", below: true, closed: true }),
      wire([3, 3], [0, 3]),
      wire([3, 1], [3, 0]),
      part("voltmeter", [3, 0], [5, 0], { label: "V" }),
      wire([5, 0], [5, 1]),
    ],
    dots: [
      [3, 1],
      [5, 1],
    ],
  }),
  "An ammeter, a fixed resistor R₁ and a rheostat R₂ in series with a source and switch S; a voltmeter is across R₂.",
  "电流表、定值电阻 R₁ 和滑动变阻器 R₂ 串联接在电源上，S 为开关；电压表接在 R₂ 两端。",
);

const twoPositionCases: readonly {
  readonly r1: number;
  readonly ia: string;
  readonly ib: string;
  readonly u: number;
  readonly ask: "u" | "r1";
}[] = [
  { r1: 10, ia: "0.2", ib: "0.4", u: 6, ask: "u" },
  { r1: 5, ia: "0.3", ib: "0.6", u: 4.5, ask: "r1" },
  { r1: 20, ia: "0.1", ib: "0.25", u: 6, ask: "u" },
  { r1: 10, ia: "0.15", ib: "0.35", u: 4.5, ask: "r1" },
  { r1: 15, ia: "0.2", ib: "0.3", u: 6, ask: "u" },
  { r1: 8, ia: "0.25", ib: "0.5", u: 6, ask: "r1" },
  { r1: 12, ia: "0.25", ib: "0.4", u: 9, ask: "u" },
  { r1: 6, ia: "0.5", ib: "1", u: 9, ask: "r1" },
  { r1: 20, ia: "0.2", ib: "0.4", u: 12, ask: "u" },
  { r1: 10, ia: "0.3", ib: "0.5", u: 8, ask: "r1" },
  { r1: 25, ia: "0.1", ib: "0.2", u: 6, ask: "u" },
  { r1: 4, ia: "0.25", ib: "0.5", u: 3, ask: "r1" },
];

const twoPositions: KnowledgePointDef = {
  id: "supply-voltage-from-two-slider-positions",
  title: t("Source voltage from two slider positions", "由滑片的两个位置求电源电压"),
  explanation: t(
    `With the voltmeter across the rheostat, the source voltage is $U = IR_1 + U_2$ at every position of the slider. Two positions give two equations with the same $U$ and $R_1$:
$$I_a R_1 + U_a = I_b R_1 + U_b,\\qquad R_1 = \\dfrac{U_a - U_b}{I_b - I_a}.$$
Then $U = I_a R_1 + U_a$.

> **Watch out.** As the current rises, the rheostat's voltage **falls**: the voltmeter and ammeter readings change in opposite directions.`,
    `电压表接在滑动变阻器两端时，滑片在任何位置都有 $U = IR_1 + U_2$。两个位置给出两个方程，$U$ 和 $R_1$ 相同：
$$I_a R_1 + U_a = I_b R_1 + U_b,\\qquad R_1 = \\dfrac{U_a - U_b}{I_b - I_a}$$
再由 $U = I_a R_1 + U_a$ 求电源电压。

> **注意。** 电流变大时，变阻器两端的电压**变小**：电压表与电流表的示数变化方向相反。`,
  ),
  generate(rng) {
    const c = rng.cycle(twoPositionCases);
    const R1 = n(c.r1);
    const U = n(c.u);
    const Ia = n(c.ia);
    const Ib = n(c.ib);
    const Ua = U.sub(Ia.mul(R1));
    const Ub = U.sub(Ib.mul(R1));
    const answer = c.ask === "u" ? U : R1;
    const unit = c.ask === "u" ? "V" : "Ω";
    const mistakes =
      c.ask === "u"
        ? [
            { value: Ua, why: t("That is only the rheostat's voltage; add I·R₁.", "那只是变阻器两端的电压，还要加上 I·R₁。") },
            {
              value: R1,
              why: t("That number is R₁ in ohms; the source is U = I·R₁ + U₂.", "那个数是以欧姆为单位的 R₁；电源电压 U = I·R₁ + U₂。"),
            },
          ]
        : [
            { value: Ua.div(Ia), why: t("That is the rheostat's resistance at the first position.", "那是第一个位置时变阻器的阻值。") },
            { value: Ub.div(Ib), why: t("That is the rheostat's resistance at the second position.", "那是第二个位置时变阻器的阻值。") },
          ];
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit, with the slider at one position the meters read $${show(Ia)}\\ \\mathrm{A}$ and $${show(Ua)}\\ \\mathrm{V}$; at another, $${show(Ib)}\\ \\mathrm{A}$ and $${show(Ub)}\\ \\mathrm{V}$. ${c.ask === "u" ? "What is the source's voltage?" : "What is the resistance of R₁?"}`,
          `电路中，滑片在某一位置时两表示数为 $${show(Ia)}\\ \\mathrm{A}$、$${show(Ua)}\\ \\mathrm{V}$；在另一位置时为 $${show(Ib)}\\ \\mathrm{A}$、$${show(Ub)}\\ \\mathrm{V}$。${c.ask === "u" ? "电源电压是多少？" : "R₁ 的阻值是多少？"}`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `$U = ${show(Ia)} R_1 + ${show(Ua)} = ${show(Ib)} R_1 + ${show(Ub)}$, so $R_1 = \\dfrac{${show(Ua)} - ${show(Ub)}}{${show(Ib)} - ${show(Ia)}} = ${show(R1)}\\ \\Omega$ and $U = ${show(Ia)} \\times ${show(R1)} + ${show(Ua)} = ${show(U)}\\ \\mathrm{V}$. So the answer is $${qty(answer, unit)}$.`,
            `$U = ${show(Ia)} R_1 + ${show(Ua)} = ${show(Ib)} R_1 + ${show(Ub)}$，所以 $R_1 = \\dfrac{${show(Ua)} - ${show(Ub)}}{${show(Ib)} - ${show(Ia)}} = ${show(R1)}\\ \\Omega$，$U = ${show(Ia)} \\times ${show(R1)} + ${show(Ua)} = ${show(U)}\\ \\mathrm{V}$。所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(
            `At the second position: $${show(Ib)} \\times ${show(R1)} + ${show(Ub)} = ${show(Ib.mul(R1).add(Ub))}\\ \\mathrm{V}$. ✓`,
            `第二个位置：$${show(Ib)} \\times ${show(R1)} + ${show(Ub)} = ${show(Ib.mul(R1).add(Ub))}\\ \\mathrm{V}$。✓`,
          ),
        ),
      }),
      figure: twoStateFigure,
    };
  },
};

const graphCases: readonly {
  readonly u: number;
  readonly r1: number;
  readonly imax: string;
  readonly pi: string;
  readonly ask: "u" | "r1" | "r2";
}[] = [
  { u: 6, r1: 10, imax: "0.6", pi: "0.2", ask: "u" },
  { u: 9, r1: 15, imax: "0.6", pi: "0.2", ask: "r1" },
  { u: 3, r1: 5, imax: "0.6", pi: "0.2", ask: "r2" },
  { u: 4.5, r1: 10, imax: "0.45", pi: "0.15", ask: "u" },
  { u: 6, r1: 15, imax: "0.4", pi: "0.1", ask: "r1" },
  { u: 6, r1: 12, imax: "0.5", pi: "0.2", ask: "r2" },
  { u: 3, r1: 6, imax: "0.5", pi: "0.1", ask: "u" },
  { u: 4.5, r1: 15, imax: "0.3", pi: "0.2", ask: "r1" },
  { u: 4.5, r1: 15, imax: "0.3", pi: "0.1", ask: "r2" },
  { u: 3, r1: 10, imax: "0.3", pi: "0.1", ask: "u" },
  { u: 4.5, r1: 9, imax: "0.5", pi: "0.3", ask: "r1" },
  { u: 6, r1: 30, imax: "0.2", pi: "0.05", ask: "r2" },
];

const rheostatGraph: KnowledgePointDef = {
  id: "supply-voltage-from-a-u-i-graph",
  title: t("Source voltage from the rheostat's U–I graph", "由变阻器的 U–I 图像求电源电压"),
  explanation: t(
    `A fixed resistor $R_1$ and a rheostat are in series, with a voltmeter across the rheostat. As the slider moves from one end to the other, the rheostat's voltage and the current follow $U_2 = U - IR_1$: a straight **segment** sloping down.
- At the end where the rheostat is at **zero**, $U_2 = 0$ and the current is largest: $U = I_{\\max} R_1$.
- At the other end, the rheostat is at its **largest** resistance: $U = U_2 + I_{\\min} R_1$, and $R_{2\\max} = \\dfrac{U_2}{I_{\\min}}$.

Set the two expressions for $U$ equal to find $R_1 = \\dfrac{U_2}{I_{\\max} - I_{\\min}}$, then $U = I_{\\max} R_1$.

> **Watch out.** The segment is the **rheostat's**, not $R_1$'s: $R_1$'s own line would slope up through the origin. And the segment does not reach the U-axis, so $U$ must be worked out, not read.`,
    `定值电阻 $R_1$ 与滑动变阻器串联，电压表接在变阻器两端。滑片从一端移到另一端时，变阻器两端电压与电流满足 $U_2 = U - IR_1$，是一条向下倾斜的**线段**。
- 变阻器阻值为**零**的一端：$U_2 = 0$，电流最大，$U = I_{\\max} R_1$。
- 另一端变阻器阻值**最大**：$U = U_2 + I_{\\min} R_1$，且 $R_{2\\max} = \\dfrac{U_2}{I_{\\min}}$。

两式中的 $U$ 相等，得 $R_1 = \\dfrac{U_2}{I_{\\max} - I_{\\min}}$，再由 $U = I_{\\max} R_1$ 求电源电压。

> **注意。** 这条线段是**变阻器**的图像，不是 $R_1$ 的：$R_1$ 的图像是过原点向上倾斜的直线。线段不与电压轴相交，电源电压要算出来，不能直接读。`,
  ),
  generate(rng) {
    const c = rng.cycle(graphCases);
    const U = n(c.u);
    const R1 = n(c.r1);
    const pI = n(c.pi);
    const Imax = n(c.imax);
    const pU = U.sub(pI.mul(R1));
    const R2 = pU.div(pI);
    const answer = c.ask === "u" ? U : c.ask === "r1" ? R1 : R2;
    const unit = c.ask === "u" ? "V" : "Ω";
    const mistakes =
      c.ask === "u"
        ? [
            {
              value: pU,
              why: t(
                "That is the rheostat's largest voltage; R₁ also takes a share of the source.",
                "那是变阻器两端的最大电压，R₁ 两端也分得一部分电压。",
              ),
            },
            {
              value: pI.mul(R1),
              why: t("That is R₁'s voltage at the marked end; add the rheostat's.", "那是标出的一端 R₁ 两端的电压，还要加上变阻器的电压。"),
            },
          ]
        : c.ask === "r1"
          ? [
              { value: pU.div(pI), why: t("That is the rheostat's largest resistance.", "那是变阻器的最大阻值。") },
              {
                value: pU.div(Imax),
                why: t("Divide by the change in current, I_max − I_min.", "要除以电流的变化量 I_max − I_min。"),
              },
            ]
          : [
              { value: R1, why: t("That is R₁, not the rheostat.", "那是 R₁ 的阻值，不是变阻器的。") },
              { value: U.div(pI), why: t("That is the total resistance; take R₁ away.", "那是总电阻，还要减去 R₁。") },
            ];
    const svgText = graph(
      {
        xMax: Math.ceil(Number(c.imax) * 10) / 10,
        xStep: 0.05,
        yMin: 0,
        yMax: Math.ceil(c.u),
        yStep: 0.5,
        xName: "I/A",
        yName: "U/V",
        xLabelEvery: 2,
        yLabelEvery: 2,
      },
      [
        {
          kind: "line",
          points: [
            [Number(c.pi), pU.toNumber()],
            [Number(c.imax), 0],
          ],
          accent: true,
        },
        { kind: "point", at: [Number(c.imax), 0] },
        // The axis numbers every 0.1 A already, so only a current between them is written at the end of the segment.
        ...(Number.isInteger(Math.round(Number(c.imax) * 1000) / 100)
          ? []
          : [{ kind: "label" as const, at: [Number(c.imax), 0] as const, text: c.imax, dir: "n" as const }]),
        { kind: "guide", at: [Number(c.pi), pU.toNumber()] },
        { kind: "point", at: [Number(c.pi), pU.toNumber()] },
        { kind: "label", at: [Number(c.pi), pU.toNumber()], text: `(${c.pi} A, ${show(pU)} V)`, dir: "ne" },
      ],
    );
    return {
      ...quantityProblem({
        prompt: t(
          `A fixed resistor R₁ and a rheostat are in series on a source, with a voltmeter across the rheostat. Moving the slider from one end to the other gives the segment in the graph. ${
            c.ask === "u"
              ? "What is the source's voltage?"
              : c.ask === "r1"
                ? "What is the resistance of R₁?"
                : "What is the rheostat's largest resistance?"
          }`,
          `定值电阻 R₁ 与滑动变阻器串联接在电源上，电压表接在变阻器两端。把滑片从一端移到另一端，得到图中的线段。${
            c.ask === "u" ? "电源电压是多少？" : c.ask === "r1" ? "R₁ 的阻值是多少？" : "变阻器的最大阻值是多少？"
          }`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `At the end on the I-axis the rheostat is at zero: $U = ${c.imax} R_1$. At the other end, $U = ${show(pU)} + ${c.pi} R_1$. So $R_1 = \\dfrac{${show(pU)}}{${c.imax} - ${c.pi}} = ${show(R1)}\\ \\Omega$, $U = ${c.imax} \\times ${show(R1)} = ${show(U)}\\ \\mathrm{V}$, and the rheostat's largest resistance is $\\dfrac{${show(pU)}}{${c.pi}} = ${show(R2)}\\ \\Omega$. So the answer is $${qty(answer, unit)}$.`,
            `在电流轴上的一端变阻器阻值为零：$U = ${c.imax} R_1$。另一端 $U = ${show(pU)} + ${c.pi} R_1$。所以 $R_1 = \\dfrac{${show(pU)}}{${c.imax} - ${c.pi}} = ${show(R1)}\\ \\Omega$，$U = ${c.imax} \\times ${show(R1)} = ${show(U)}\\ \\mathrm{V}$，变阻器的最大阻值为 $\\dfrac{${show(pU)}}{${c.pi}} = ${show(R2)}\\ \\Omega$。所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(
            `At the marked end $${show(pI)} \\times (${show(R1)} + ${show(R2)}) = ${show(pI.mul(R1.add(R2)))}\\ \\mathrm{V}$, the source. ✓`,
            `标出的一端 $${show(pI)} \\times (${show(R1)} + ${show(R2)}) = ${show(pI.mul(R1.add(R2)))}\\ \\mathrm{V}$，等于电源电压。✓`,
          ),
        ),
      }),
      figure: fig(
        svgText,
        `A straight segment of the rheostat's voltage against current, from the point I = ${show(pI)} A, U = ${show(pU)} V down to ${c.imax} A on the current axis.`,
        `变阻器两端电压随电流变化的线段，从 I = ${show(pI)} A、U = ${show(pU)} V 的点降到电流轴上的 ${c.imax} A。`,
      ),
    };
  },
};

const middleEndCases: readonly { readonly r1: number; readonly r2: number; readonly u: number; readonly ask: "u" | "r1" }[] = [
  { r1: 10, r2: 20, u: 6, ask: "u" },
  { r1: 10, r2: 40, u: 9, ask: "r1" },
  { r1: 20, r2: 20, u: 6, ask: "u" },
  { r1: 5, r2: 10, u: 3, ask: "r1" },
  { r1: 10, r2: 10, u: 3, ask: "u" },
  { r1: 15, r2: 30, u: 9, ask: "r1" },
  { r1: 20, r2: 40, u: 12, ask: "u" },
  { r1: 8, r2: 24, u: 6, ask: "r1" },
  { r1: 5, r2: 20, u: 4.5, ask: "u" },
  { r1: 12, r2: 24, u: 7.2, ask: "r1" },
  { r1: 30, r2: 60, u: 18, ask: "u" },
  { r1: 6, r2: 12, u: 3.6, ask: "r1" },
];

const middleAndEnd: KnowledgePointDef = {
  id: "supply-voltage-from-the-middle-and-the-end",
  title: t("Source voltage from the middle and the end", "由滑片在中点和端点时的电流求电源电压"),
  explanation: t(
    `Without a voltmeter, two currents and the rheostat's settings are enough. With the slider at the **middle** the rheostat gives $\\dfrac{R_2}{2}$, at the **end** all of $R_2$, and the source voltage is the same:
$$I_{\\text{mid}}\\left(R_1 + \\dfrac{R_2}{2}\\right) = I_{\\text{end}}(R_1 + R_2).$$
Solve for $R_1$, then $U$.

> **Watch out.** Write one equation for each state with the **same** $U$ and $R_1$; do not take the source voltage as known.`,
    `没有电压表时，两个电流和变阻器的阻值也够用。滑片在**中点**时变阻器接入 $\\dfrac{R_2}{2}$，在**端点**时接入全部 $R_2$，电源电压不变：
$$I_{\\text{中}}\\left(R_1 + \\dfrac{R_2}{2}\\right) = I_{\\text{端}}(R_1 + R_2)$$
解出 $R_1$，再求 $U$。

> **注意。** 每个状态各列一个方程，其中 $U$ 和 $R_1$ **相同**；不要把电源电压当成已知。`,
  ),
  generate(rng) {
    const c = rng.cycle(middleEndCases);
    const R1 = n(c.r1);
    const R2 = n(c.r2);
    const U = n(c.u);
    const half = R2.div(n(2));
    const Im = U.div(R1.add(half));
    const Ie = U.div(R1.add(R2));
    const answer = c.ask === "u" ? U : R1;
    const unit = c.ask === "u" ? "V" : "Ω";
    const mistakes =
      c.ask === "u"
        ? [
            { value: Ie.mul(R2), why: t("That leaves out R₁ in series.", "那漏掉了串联的 R₁。") },
            {
              value: Im.mul(R2),
              why: t("At the middle the rheostat gives R₂/2, and R₁ is in series too.", "滑片在中点时接入 R₂/2，而且还串联着 R₁。"),
            },
          ]
        : [
            {
              value: Ie.mul(R2).div(Im),
              why: t("Write the source voltage for each state, with R₁ in both.", "要分别列出两个状态的电源电压，两式中都有 R₁。"),
            },
            { value: R2, why: t("R₁ need not equal the rheostat's maximum.", "R₁ 不一定等于变阻器的最大阻值。") },
          ];
    return {
      ...quantityProblem({
        prompt: t(
          `A fixed resistor $R_1$ and a rheostat with largest resistance $${c.r2}\\ \\Omega$ are in series with a source and an ammeter. With the slider at the middle the ammeter reads $${show(Im)}\\ \\mathrm{A}$; with it at the end of largest resistance, $${show(Ie)}\\ \\mathrm{A}$. ${c.ask === "u" ? "What is the source's voltage?" : "What is the resistance of R₁?"}`,
          `定值电阻 $R_1$ 与最大阻值为 $${c.r2}\\ \\Omega$ 的滑动变阻器、电流表串联接在电源上。滑片在中点时电流表示数为 $${show(Im)}\\ \\mathrm{A}$；在阻值最大的一端时为 $${show(Ie)}\\ \\mathrm{A}$。${c.ask === "u" ? "电源电压是多少？" : "R₁ 的阻值是多少？"}`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `$${show(Im)}(R_1 + ${show(half)}) = ${show(Ie)}(R_1 + ${c.r2})$, so $(${show(Im)} - ${show(Ie)}) R_1 = ${show(Ie.mul(R2))} - ${show(Im.mul(half))}$, giving $R_1 = ${show(R1)}\\ \\Omega$ and $U = ${show(Ie)} \\times (${show(R1)} + ${c.r2}) = ${show(U)}\\ \\mathrm{V}$. So the answer is $${qty(answer, unit)}$.`,
            `$${show(Im)}(R_1 + ${show(half)}) = ${show(Ie)}(R_1 + ${c.r2})$，所以 $(${show(Im)} - ${show(Ie)}) R_1 = ${show(Ie.mul(R2))} - ${show(Im.mul(half))}$，得 $R_1 = ${show(R1)}\\ \\Omega$，$U = ${show(Ie)} \\times (${show(R1)} + ${c.r2}) = ${show(U)}\\ \\mathrm{V}$。所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(
            `At the middle: $${show(Im)} \\times (${show(R1)} + ${show(half)}) = ${show(Im.mul(R1.add(half)))}\\ \\mathrm{V}$. ✓`,
            `中点时：$${show(Im)} \\times (${show(R1)} + ${show(half)}) = ${show(Im.mul(R1.add(half)))}\\ \\mathrm{V}$。✓`,
          ),
        ),
      }),
    };
  },
};

/** supplyVoltageFromTwoStatesMiddle is the topic of finding a source voltage from two states of a circuit. */
export const supplyVoltageFromTwoStatesMiddle: TopicDef = {
  id: "supply-voltage-from-two-states-middle",
  title: t("Source Voltage from Two States", "由电路的两个状态求电源电压"),
  summary: t(
    "Find an unknown source voltage and fixed resistance from two slider positions, from the rheostat's U–I graph, or from the currents with the slider at the middle and at the end.",
    "由滑片的两个位置、变阻器的 U–I 图像或滑片在中点和端点时的电流，求未知的电源电压和定值电阻。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-in-circuits-middle"],
  encompasses: [],
  intro: t(
    `Often neither the source voltage nor the fixed resistor is given, only the meters' readings as the slider moves. One state of the circuit is one equation with two unknowns; two states give two equations, and the unknowns come out.

The key is that the source voltage does not change as the slider moves. Write it out for each state, set the expressions equal, and solve.`,
    `很多题既不给电源电压，也不给定值电阻，只给滑片移动时电表的示数。电路的一个状态只能列一个含两个未知数的方程；两个状态列两个方程，未知数就能求出。

关键在于：移动滑片时电源电压不变。分别写出每个状态的电源电压，令它们相等，即可求解。`,
  ),
  knowledgePoints: [twoPositions, rheostatGraph, middleAndEnd],
};

// I–U graphs of a lamp and a resistor in circuits

/** lampCurve is the lamp's current, in amperes, at whole volts from 0 to 6. */
const lampCurve: readonly (readonly [number, string])[] = [
  [0, "0"],
  [1, "0.2"],
  [2, "0.3"],
  [3, "0.38"],
  [4, "0.44"],
  [5, "0.48"],
  [6, "0.5"],
];
const lampI = (u: number) => n(lampCurve.find((p) => p[0] === u)?.[1] ?? "0");
const lampU = (i: string) => lampCurve.find((p) => p[1] === i)?.[0] ?? 0;

const lampAndResistorGraph = (r: number, guides: readonly (readonly [number, number])[]): Figure => {
  const end: [number, number] = 6 / r <= 0.6 ? [6, 6 / r] : [0.6 * r, 0.6];
  return fig(
    graph({ xMax: 6, xStep: 0.5, yMin: 0, yMax: 0.6, yStep: 0.05, xName: "U/V", yName: "I/A", xLabelEvery: 2, yLabelEvery: 2 }, [
      { kind: "line", points: lampCurve.map(([u, i]) => [u, Number(i)] as [number, number]), accent: true },
      { kind: "label", at: [6, 0.5], text: "L", dir: "e" },
      { kind: "line", points: [[0, 0], end] },
      { kind: "label", at: end, text: "R", dir: "e" },
      ...guides.map((g) => ({ kind: "guide" as const, at: [g[0], g[1]] as [number, number] })),
    ]),
    `Current against voltage for a lamp L, a curve bending toward the voltage axis through (1 V, 0.2 A), (2 V, 0.3 A), (3 V, 0.38 A), (4 V, 0.44 A), (5 V, 0.48 A) and (6 V, 0.5 A), and for a fixed resistor R of ${r} Ω, a straight line through the origin.`,
    `小灯泡 L 的电流随电压变化的曲线，向电压轴弯曲，经过 (1 V, 0.2 A)、(2 V, 0.3 A)、(3 V, 0.38 A)、(4 V, 0.44 A)、(5 V, 0.48 A)、(6 V, 0.5 A)；定值电阻 R（${r} Ω）的图像是过原点的直线。`,
  );
};

const parallelGraphCases: readonly { readonly r: number; readonly u: number; readonly ask: "i" | "p" }[] = [
  { r: 10, u: 2, ask: "i" },
  { r: 10, u: 4, ask: "p" },
  { r: 20, u: 3, ask: "i" },
  { r: 20, u: 6, ask: "p" },
  { r: 10, u: 5, ask: "i" },
  { r: 20, u: 2, ask: "p" },
  { r: 10, u: 3, ask: "p" },
  { r: 20, u: 4, ask: "i" },
  { r: 10, u: 1, ask: "i" },
  { r: 20, u: 5, ask: "p" },
  { r: 10, u: 6, ask: "i" },
  { r: 20, u: 1, ask: "p" },
];

const parallelFromGraph: KnowledgePointDef = {
  id: "lamp-and-resistor-in-parallel-from-graphs",
  title: t("A lamp and a resistor in parallel, from graphs", "由 I–U 图像求灯泡与电阻并联"),
  explanation: t(
    `In parallel the lamp and the resistor have **the same voltage**. Go up from that voltage on the U-axis to each graph, read the two currents, and add them:
$$I = I_L + I_R.$$
At $3\\ \\mathrm{V}$, a lamp drawing $0.38\\ \\mathrm{A}$ beside a $10\\ \\Omega$ resistor drawing $0.3\\ \\mathrm{A}$ gives $I = 0.68\\ \\mathrm{A}$ and a total power $P = UI = 2.04\\ \\mathrm{W}$.

> **Watch out.** The lamp's resistance is not fixed: read its current from its own curve at the given voltage, do not use $U/R$ with a resistance from another point.`,
    `并联时灯泡与电阻两端**电压相同**。从电压轴上这个电压向上找到两个图像，读出两个电流再相加：
$$I = I_L + I_R$$
在 $3\\ \\mathrm{V}$ 时，灯泡电流 $0.38\\ \\mathrm{A}$，$10\\ \\Omega$ 电阻电流 $0.3\\ \\mathrm{A}$，干路电流 $I = 0.68\\ \\mathrm{A}$，总功率 $P = UI = 2.04\\ \\mathrm{W}$。

> **注意。** 灯泡电阻不是定值：要从它自己的曲线读出该电压下的电流，不能用别的点的电阻按 $U/R$ 计算。`,
  ),
  generate(rng) {
    const c = rng.cycle(parallelGraphCases);
    const U = n(c.u);
    const IL = lampI(c.u);
    const IR = U.div(n(c.r));
    const I = IL.add(IR);
    const P = U.mul(I);
    const answer = c.ask === "i" ? I : P;
    const unit = c.ask === "i" ? "A" : "W";
    const mistakes =
      c.ask === "i"
        ? [
            { value: IL, why: t("That is the lamp's current alone; add the resistor's.", "那只是灯泡的电流，还要加上电阻的电流。") },
            { value: IR, why: t("That is the resistor's current alone; add the lamp's.", "那只是电阻的电流，还要加上灯泡的电流。") },
          ]
        : [
            { value: U.mul(IL), why: t("That is the lamp's power alone.", "那只是灯泡的功率。") },
            { value: U.mul(IR), why: t("That is the resistor's power alone.", "那只是电阻的功率。") },
          ];
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows current against voltage for a lamp L and a fixed resistor R of $${c.r}\\ \\Omega$. They are joined in parallel to a $${c.u}\\ \\mathrm{V}$ source. ${c.ask === "i" ? "What is the current in the main line?" : "What is the total power of the circuit?"}`,
          `图像是小灯泡 L 和 $${c.r}\\ \\Omega$ 定值电阻 R 的电流随电压变化的关系。把它们并联接在 $${c.u}\\ \\mathrm{V}$ 的电源上。${c.ask === "i" ? "干路电流是多少？" : "电路的总功率是多少？"}`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `Both have $${c.u}\\ \\mathrm{V}$. From the graphs, $I_L = ${show(IL)}\\ \\mathrm{A}$ and $I_R = \\dfrac{${c.u}}{${c.r}} = ${show(IR)}\\ \\mathrm{A}$, so $I = ${show(I)}\\ \\mathrm{A}$ and $P = UI = ${c.u} \\times ${show(I)} = ${show(P)}\\ \\mathrm{W}$. So the answer is $${qty(answer, unit)}$.`,
            `两者电压都是 $${c.u}\\ \\mathrm{V}$。由图像，$I_L = ${show(IL)}\\ \\mathrm{A}$，$I_R = \\dfrac{${c.u}}{${c.r}} = ${show(IR)}\\ \\mathrm{A}$，所以 $I = ${show(I)}\\ \\mathrm{A}$，$P = UI = ${c.u} \\times ${show(I)} = ${show(P)}\\ \\mathrm{W}$。所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(
            `The powers add too: $${show(U.mul(IL))} + ${show(U.mul(IR))} = ${show(P)}\\ \\mathrm{W}$. ✓`,
            `功率也相加：$${show(U.mul(IL))} + ${show(U.mul(IR))} = ${show(P)}\\ \\mathrm{W}$。✓`,
          ),
        ),
      }),
      figure: lampAndResistorGraph(c.r, [
        [c.u, IL.toNumber()],
        [c.u, IR.toNumber()],
      ]),
    };
  },
};

const seriesCurrentCases: readonly { readonly r: number; readonly i: string; readonly ask: "u" | "pl" }[] = [
  { r: 10, i: "0.2", ask: "u" },
  { r: 10, i: "0.3", ask: "pl" },
  { r: 20, i: "0.2", ask: "u" },
  { r: 10, i: "0.38", ask: "u" },
  { r: 20, i: "0.3", ask: "pl" },
  { r: 10, i: "0.44", ask: "u" },
  { r: 20, i: "0.38", ask: "pl" },
  { r: 10, i: "0.48", ask: "pl" },
  { r: 20, i: "0.44", ask: "u" },
  { r: 10, i: "0.5", ask: "u" },
  { r: 20, i: "0.48", ask: "pl" },
  { r: 20, i: "0.5", ask: "u" },
];

const seriesFromCurrent: KnowledgePointDef = {
  id: "lamp-and-resistor-in-series-at-a-given-current",
  title: t("A lamp and a resistor in series at a given current", "已知电流求灯泡与电阻串联的电压"),
  explanation: t(
    `In series the lamp and the resistor carry **the same current**. Go across from that current on the I-axis to each graph, read the two voltages, and add them:
$$U = U_L + U_R.$$
At $0.3\\ \\mathrm{A}$ the lamp has $2\\ \\mathrm{V}$ and a $10\\ \\Omega$ resistor $3\\ \\mathrm{V}$, so the source must give $5\\ \\mathrm{V}$; the lamp's power is $2 \\times 0.3 = 0.6\\ \\mathrm{W}$.

> **Watch out.** In series read across at the same **current**; in parallel read up at the same **voltage**.`,
    `串联时灯泡与电阻**电流相同**。从电流轴上这个电流水平找到两个图像，读出两个电压再相加：
$$U = U_L + U_R$$
电流 $0.3\\ \\mathrm{A}$ 时，灯泡两端 $2\\ \\mathrm{V}$，$10\\ \\Omega$ 电阻两端 $3\\ \\mathrm{V}$，电源电压为 $5\\ \\mathrm{V}$；灯泡功率为 $2 \\times 0.3 = 0.6\\ \\mathrm{W}$。

> **注意。** 串联时按相同的**电流**横着读；并联时按相同的**电压**竖着读。`,
  ),
  generate(rng) {
    const c = rng.cycle(seriesCurrentCases);
    const I = n(c.i);
    const UL = n(lampU(c.i));
    const UR = I.mul(n(c.r));
    const U = UL.add(UR);
    const PL = UL.mul(I);
    const answer = c.ask === "u" ? U : PL;
    const unit = c.ask === "u" ? "V" : "W";
    const mistakes =
      c.ask === "u"
        ? [
            { value: UL, why: t("That is the lamp's voltage alone; add the resistor's.", "那只是灯泡两端的电压，还要加上电阻的。") },
            { value: UR, why: t("That is the resistor's voltage alone; add the lamp's.", "那只是电阻两端的电压，还要加上灯泡的。") },
          ]
        : [
            {
              value: U.mul(I),
              why: t("That is the whole circuit's power; the lamp has only U_L.", "那是整个电路的功率，灯泡两端只有 U_L。"),
            },
            { value: UR.mul(I), why: t("That is the resistor's power.", "那是电阻的功率。") },
          ];
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows current against voltage for a lamp L and a fixed resistor R of $${c.r}\\ \\Omega$. They are joined in series to a source, and the current is $${c.i}\\ \\mathrm{A}$. ${c.ask === "u" ? "What is the source's voltage?" : "What is the lamp's power?"}`,
          `图像是小灯泡 L 和 $${c.r}\\ \\Omega$ 定值电阻 R 的电流随电压变化的关系。把它们串联接在电源上，电路中的电流为 $${c.i}\\ \\mathrm{A}$。${c.ask === "u" ? "电源电压是多少？" : "灯泡的功率是多少？"}`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `Both carry $${c.i}\\ \\mathrm{A}$. From the graph the lamp has $U_L = ${show(UL)}\\ \\mathrm{V}$, and the resistor $U_R = ${c.i} \\times ${c.r} = ${show(UR)}\\ \\mathrm{V}$. So $U = ${show(U)}\\ \\mathrm{V}$ and $P_L = U_L I = ${show(UL)} \\times ${c.i} = ${show(PL)}\\ \\mathrm{W}$. So the answer is $${qty(answer, unit)}$.`,
            `两者电流都是 $${c.i}\\ \\mathrm{A}$。由图像灯泡两端 $U_L = ${show(UL)}\\ \\mathrm{V}$，电阻两端 $U_R = ${c.i} \\times ${c.r} = ${show(UR)}\\ \\mathrm{V}$。所以 $U = ${show(U)}\\ \\mathrm{V}$，$P_L = U_L I = ${show(UL)} \\times ${c.i} = ${show(PL)}\\ \\mathrm{W}$。所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(
            `On the lamp's curve, $${show(UL)}\\ \\mathrm{V}$ goes with $${c.i}\\ \\mathrm{A}$. ✓`,
            `在灯泡的曲线上，$${show(UL)}\\ \\mathrm{V}$ 对应 $${c.i}\\ \\mathrm{A}$。✓`,
          ),
        ),
      }),
      figure: lampAndResistorGraph(c.r, [
        [UL.toNumber(), I.toNumber()],
        ...(UR.toNumber() <= 6 ? [[UR.toNumber(), I.toNumber()] as const] : []),
      ]),
    };
  },
};

const seriesSourceCases: readonly { readonly r: number; readonly i: string }[] = [
  { r: 10, i: "0.2" },
  { r: 10, i: "0.3" },
  { r: 5, i: "0.2" },
  { r: 5, i: "0.3" },
  { r: 5, i: "0.38" },
  { r: 5, i: "0.44" },
  { r: 20, i: "0.2" },
  { r: 10, i: "0.38" },
  { r: 10, i: "0.44" },
  { r: 5, i: "0.48" },
  { r: 20, i: "0.3" },
  { r: 5, i: "0.5" },
];

const seriesFromSource: KnowledgePointDef = {
  id: "lamp-and-resistor-in-series-on-a-given-source",
  title: t("A lamp and a resistor in series on a given source", "已知电源电压求串联灯泡的功率"),
  explanation: t(
    `When the **source voltage** is given instead, the current is unknown, and the lamp's resistance changes with it, so $I = \\dfrac{U}{R_L + R}$ cannot be used directly. Instead find, on the graphs, the current at which the two voltages **add up to the source voltage**:
$$U_L(I) + U_R(I) = U.$$
On $5\\ \\mathrm{V}$ with $10\\ \\Omega$: at $0.3\\ \\mathrm{A}$, $2 + 3 = 5\\ \\mathrm{V}$, so that is the current, and the lamp's power is $0.6\\ \\mathrm{W}$.

> **Watch out.** Try currents on the graph until the voltages add up; a lamp's resistance taken from its rated values would give the wrong current.`,
    `如果给出的是**电源电压**，电流就是未知的，而灯泡电阻随电流变化，不能直接用 $I = \\dfrac{U}{R_L + R}$。要在图像上找出这样的电流：两个电压**之和等于电源电压**：
$$U_L(I) + U_R(I) = U$$
电源 $5\\ \\mathrm{V}$、电阻 $10\\ \\Omega$ 时：$0.3\\ \\mathrm{A}$ 处 $2 + 3 = 5\\ \\mathrm{V}$，所以电流为 $0.3\\ \\mathrm{A}$，灯泡功率为 $0.6\\ \\mathrm{W}$。

> **注意。** 要在图像上试找电流，直到两个电压之和等于电源电压；用额定值算出的灯泡电阻会得到错误的电流。`,
  ),
  generate(rng) {
    const c = rng.cycle(seriesSourceCases);
    const I = n(c.i);
    const UL = n(lampU(c.i));
    const UR = I.mul(n(c.r));
    const U = UL.add(UR);
    const PL = UL.mul(I);
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows current against voltage for a lamp L and a fixed resistor R of $${c.r}\\ \\Omega$. They are joined in series to a $${show(U)}\\ \\mathrm{V}$ source. What is the lamp's power?`,
          `图像是小灯泡 L 和 $${c.r}\\ \\Omega$ 定值电阻 R 的电流随电压变化的关系。把它们串联接在 $${show(U)}\\ \\mathrm{V}$ 的电源上。灯泡的功率是多少？`,
        ),
        answer: PL,
        unit: "W",
        mistakes: [
          { value: U.mul(I), why: t("That is the whole circuit's power.", "那是整个电路的功率。") },
          { value: UR.mul(I), why: t("That is the resistor's power.", "那是电阻的功率。") },
        ],
        solution: withCheck(
          t(
            `Try currents on the graph. At $${c.i}\\ \\mathrm{A}$ the lamp has $${show(UL)}\\ \\mathrm{V}$ and the resistor $${c.i} \\times ${c.r} = ${show(UR)}\\ \\mathrm{V}$, together $${show(U)}\\ \\mathrm{V}$, the source. So $I = ${c.i}\\ \\mathrm{A}$ and
$$P_L = U_L I = ${show(UL)} \\times ${c.i} = ${qty(PL, "W")}.$$`,
            `在图像上试找电流。$${c.i}\\ \\mathrm{A}$ 时灯泡两端 $${show(UL)}\\ \\mathrm{V}$，电阻两端 $${c.i} \\times ${c.r} = ${show(UR)}\\ \\mathrm{V}$，合计 $${show(U)}\\ \\mathrm{V}$，等于电源电压。所以 $I = ${c.i}\\ \\mathrm{A}$，
$$P_L = U_L I = ${show(UL)} \\times ${c.i} = ${qty(PL, "W")}$$`,
          ),
          t(
            `$${show(UL)} + ${show(UR)} = ${show(U)}\\ \\mathrm{V}$, and the lamp's curve passes through $(${show(UL)}\\ \\mathrm{V}, ${c.i}\\ \\mathrm{A})$. ✓`,
            `$${show(UL)} + ${show(UR)} = ${show(U)}\\ \\mathrm{V}$，且灯泡曲线经过 $(${show(UL)}\\ \\mathrm{V}, ${c.i}\\ \\mathrm{A})$。✓`,
          ),
        ),
      }),
      figure: lampAndResistorGraph(c.r, []),
    };
  },
};

/** iUGraphsInCircuitsMiddle is the topic of using the I–U graphs of a lamp and a resistor in circuits. */
export const iUGraphsInCircuitsMiddle: TopicDef = {
  id: "i-u-graphs-in-circuits-middle",
  title: t("I–U Graphs in Circuits", "I–U 图像在电路中的应用"),
  summary: t(
    "Use the I–U graphs of a lamp and a resistor to find currents, voltages and powers when they are joined in parallel, in series at a given current, or in series on a given source.",
    "利用小灯泡和定值电阻的 I–U 图像，求它们并联、已知电流串联、已知电源电压串联时的电流、电压和功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["measuring-lamp-power-middle"],
  encompasses: [],
  intro: t(
    `A lamp's resistance rises as its filament heats, so its I–U graph is a curve and Ohm's law with one fixed resistance does not describe it. When a lamp shares a circuit with a resistor, the graphs themselves become the tool.

In parallel, read up from one voltage; in series, read across at one current. And when only the source voltage is known, search the graph for the current at which the two voltages add up.`,
    `灯丝温度升高时电阻变大，所以小灯泡的 I–U 图像是一条曲线，不能用一个固定的电阻按欧姆定律计算。灯泡与电阻接在同一电路中时，就要直接利用图像。

并联时在同一电压处竖着读；串联时在同一电流处横着读。只知道电源电压时，就在图像上寻找使两个电压之和等于电源电压的电流。`,
  ),
  knowledgePoints: [parallelFromGraph, seriesFromCurrent, seriesFromSource],
};

// The range of power in a circuit

const powerRangeFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      part("ammeter", [0, 1], [2, 1], { label: "A" }),
      part("resistor", [2, 1], [3, 1], { label: "R₁" }),
      part("rheostat", [3, 1], [5, 1], { label: "R₂" }),
      wire([5, 1], [5, 3]),
      part("switch", [5, 3], [3, 3], { label: "S", below: true, closed: true }),
      wire([3, 3], [0, 3]),
      wire([3, 1], [3, 0]),
      part("voltmeter", [3, 0], [5, 0], { label: "V" }),
      wire([5, 0], [5, 1]),
    ],
    dots: [
      [3, 1],
      [5, 1],
    ],
  }),
  "An ammeter, a fixed resistor R₁ and a rheostat R₂ in series with a source and switch S; a voltmeter is across R₂.",
  "电流表、定值电阻 R₁ 和滑动变阻器 R₂ 串联接在电源上，S 为开关；电压表接在 R₂ 两端。",
);

const safeRangeCases: readonly {
  readonly u: number;
  readonly r1: number;
  readonly rmax: number;
  readonly ia: string;
  readonly uv: number;
  readonly ask: "max" | "min";
}[] = [
  { u: 4.5, r1: 5, rmax: 20, ia: "0.6", uv: 3, ask: "max" },
  { u: 4.5, r1: 5, rmax: 20, ia: "0.6", uv: 3, ask: "min" },
  { u: 6, r1: 15, rmax: 10, ia: "0.6", uv: 3, ask: "min" },
  { u: 6, r1: 15, rmax: 20, ia: "0.6", uv: 3, ask: "max" },
  { u: 18, r1: 10, rmax: 30, ia: "0.6", uv: 15, ask: "max" },
  { u: 18, r1: 10, rmax: 30, ia: "0.6", uv: 15, ask: "min" },
  { u: 9, r1: 20, rmax: 20, ia: "0.6", uv: 3, ask: "max" },
  { u: 6, r1: 20, rmax: 30, ia: "0.6", uv: 3, ask: "min" },
  { u: 18, r1: 15, rmax: 100, ia: "0.6", uv: 15, ask: "max" },
  { u: 12, r1: 30, rmax: 20, ia: "0.6", uv: 3, ask: "max" },
  { u: 6, r1: 30, rmax: 20, ia: "0.6", uv: 3, ask: "min" },
  { u: 18, r1: 20, rmax: 30, ia: "0.6", uv: 15, ask: "min" },
];

const safePowerRange: KnowledgePointDef = {
  id: "power-range-within-meter-limits",
  title: t("The circuit's power within the meters' limits", "电表安全时电路总功率的范围"),
  explanation: t(
    `The total power is $P = UI$, so its range follows the current's.
- **Largest current**: the smaller of the ammeter's range and $\\dfrac{U}{R_1}$ (rheostat at zero).
- **Smallest current**: with the voltmeter across the rheostat, its range $U_V$ limits it, $I \\ge \\dfrac{U - U_V}{R_1}$; the rheostat's largest resistance gives $\\dfrac{U}{R_1 + R_{2\\max}}$. The smallest current allowed is the **larger** of the two.

Then $P_{\\max} = UI_{\\max}$ and $P_{\\min} = UI_{\\min}$.

> **Watch out.** The voltmeter across the rheostat limits the **smallest** current, not the largest: a larger rheostat means a larger reading.`,
    `总功率 $P = UI$，它的范围由电流的范围决定。
- **最大电流**：电流表量程和 $\\dfrac{U}{R_1}$（变阻器阻值为零）中较小的一个。
- **最小电流**：电压表接在变阻器两端时，量程 $U_V$ 限制了它，$I \\ge \\dfrac{U - U_V}{R_1}$；变阻器最大阻值时电流为 $\\dfrac{U}{R_1 + R_{2\\max}}$。允许的最小电流取两者中**较大**的。

于是 $P_{\\max} = UI_{\\max}$，$P_{\\min} = UI_{\\min}$。

> **注意。** 接在变阻器两端的电压表限制的是**最小**电流而不是最大电流：变阻器阻值越大，它的示数越大。`,
  ),
  generate(rng) {
    const c = rng.cycle(safeRangeCases);
    const U = n(c.u);
    const R1 = n(c.r1);
    const Rm = n(c.rmax);
    const Ia = n(c.ia);
    const Ir = U.div(R1);
    const Imax = Ia.cmp(Ir) < 0 ? Ia : Ir;
    const Iv = U.sub(n(c.uv)).div(R1);
    const Iend = U.div(R1.add(Rm));
    const Imin = Iv.cmp(Iend) > 0 ? Iv : Iend;
    const answer = c.ask === "max" ? U.mul(Imax) : U.mul(Imin);
    const mistakes =
      c.ask === "max"
        ? [
            {
              value: Ia.cmp(Ir) < 0 ? U.mul(Ir) : U.mul(Ia),
              why: t("The current is capped by the smaller of the ammeter's range and U/R₁.", "最大电流取电流表量程与 U/R₁ 中较小的一个。"),
            },
            {
              value: U.mul(U).div(R1.add(Rm)),
              why: t("That is the smallest power, with the rheostat at its largest.", "那是变阻器阻值最大时的最小功率。"),
            },
          ]
        : [
            {
              value: Iv.cmp(Iend) > 0 ? U.mul(Iend) : U.mul(Iv),
              why: t(
                "The smallest current is the larger of the voltmeter's limit and U/(R₁ + R₂max).",
                "最小电流取电压表限制的电流与 U/(R₁ + R₂max) 中较大的一个。",
              ),
            },
            { value: U.mul(Imax), why: t("That is the largest power.", "那是最大功率。") },
          ];
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit the source gives $${c.u}\\ \\mathrm{V}$, $R_1 = ${c.r1}\\ \\Omega$, and the rheostat's largest resistance is $${c.rmax}\\ \\Omega$. The ammeter is on its $0\\text{–}${c.ia}\\ \\mathrm{A}$ range and the voltmeter on its $0\\text{–}${c.uv}\\ \\mathrm{V}$ range. Keeping both meters safe, what is the ${c.ask === "max" ? "largest" : "smallest"} total power of the circuit?`,
          `电路中电源电压为 $${c.u}\\ \\mathrm{V}$，$R_1 = ${c.r1}\\ \\Omega$，滑动变阻器的最大阻值为 $${c.rmax}\\ \\Omega$。电流表用 $0\\text{～}${c.ia}\\ \\mathrm{A}$ 量程，电压表用 $0\\text{～}${c.uv}\\ \\mathrm{V}$ 量程。在保证两表安全的情况下，电路的总功率${c.ask === "max" ? "最大" : "最小"}是多少？`,
        ),
        answer,
        unit: "W",
        mistakes,
        solution: withCheck(
          t(
            `Largest current: $\\dfrac{U}{R_1} = ${show(Ir)}\\ \\mathrm{A}$ against the ammeter's $${c.ia}\\ \\mathrm{A}$, so $I_{\\max} = ${show(Imax)}\\ \\mathrm{A}$. Smallest current: the voltmeter allows at most $${c.uv}\\ \\mathrm{V}$ on the rheostat, so $I \\ge \\dfrac{${c.u} - ${c.uv}}{${c.r1}} = ${show(Iv)}\\ \\mathrm{A}$, while the largest rheostat gives $\\dfrac{${c.u}}{${c.r1} + ${c.rmax}} = ${show(Iend)}\\ \\mathrm{A}$; so $I_{\\min} = ${show(Imin)}\\ \\mathrm{A}$. Then $P = ${c.u} \\times ${show(c.ask === "max" ? Imax : Imin)} = ${qty(answer, "W")}$.`,
            `最大电流：$\\dfrac{U}{R_1} = ${show(Ir)}\\ \\mathrm{A}$，电流表量程 $${c.ia}\\ \\mathrm{A}$，所以 $I_{\\max} = ${show(Imax)}\\ \\mathrm{A}$。最小电流：电压表使变阻器两端电压不超过 $${c.uv}\\ \\mathrm{V}$，$I \\ge \\dfrac{${c.u} - ${c.uv}}{${c.r1}} = ${show(Iv)}\\ \\mathrm{A}$，变阻器最大时电流为 $\\dfrac{${c.u}}{${c.r1} + ${c.rmax}} = ${show(Iend)}\\ \\mathrm{A}$，所以 $I_{\\min} = ${show(Imin)}\\ \\mathrm{A}$。于是 $P = ${c.u} \\times ${show(c.ask === "max" ? Imax : Imin)} = ${qty(answer, "W")}$。`,
          ),
          t(
            `At $${show(c.ask === "max" ? Imax : Imin)}\\ \\mathrm{A}$ the rheostat has $${show(U.sub((c.ask === "max" ? Imax : Imin).mul(R1)))}\\ \\mathrm{V}$, within $${c.uv}\\ \\mathrm{V}$, and the current is within $${c.ia}\\ \\mathrm{A}$. ✓`,
            `电流为 $${show(c.ask === "max" ? Imax : Imin)}\\ \\mathrm{A}$ 时变阻器两端 $${show(U.sub((c.ask === "max" ? Imax : Imin).mul(R1)))}\\ \\mathrm{V}$，不超过 $${c.uv}\\ \\mathrm{V}$，电流也不超过 $${c.ia}\\ \\mathrm{A}$。✓`,
          ),
        ),
      }),
      figure: powerRangeFigure,
    };
  },
};

const rheostatPowerCases: readonly { readonly u: number; readonly r1: number; readonly r2?: number }[] = [
  { u: 6, r1: 10 },
  { u: 6, r1: 10, r2: 20 },
  { u: 12, r1: 20 },
  { u: 12, r1: 20, r2: 10 },
  { u: 9, r1: 15 },
  { u: 9, r1: 15, r2: 30 },
  { u: 6, r1: 5 },
  { u: 6, r1: 5, r2: 15 },
  { u: 8, r1: 8 },
  { u: 8, r1: 8, r2: 2 },
  { u: 3, r1: 5 },
  { u: 3, r1: 5, r2: 10 },
];

const rheostatPower: KnowledgePointDef = {
  id: "the-rheostats-power-in-series",
  title: t("The rheostat's own power", "滑动变阻器自身的功率"),
  explanation: t(
    `With $R_1$ and the rheostat $R_2$ in series on $U$, the rheostat's power is
$$P_2 = I^2 R_2 = \\left(\\dfrac{U}{R_1 + R_2}\\right)^2 R_2.$$
It is zero at both extremes, $R_2 = 0$ and $R_2$ very large, and **largest when $R_2 = R_1$**, the voltage then shared equally:
$$P_{2\\max} = \\dfrac{U^2}{4R_1}.$$

> **Watch out.** As $R_2$ rises from zero its power first **rises, then falls**; it does not keep growing with $R_2$.`,
    `$R_1$ 与滑动变阻器 $R_2$ 串联接在电压 $U$ 上，变阻器的功率为
$$P_2 = I^2 R_2 = \\left(\\dfrac{U}{R_1 + R_2}\\right)^2 R_2$$
$R_2 = 0$ 和 $R_2$ 很大时它都接近零，**$R_2 = R_1$ 时最大**，此时两者平分电压：
$$P_{2\\max} = \\dfrac{U^2}{4R_1}$$

> **注意。** $R_2$ 从零增大时，它的功率**先增大后减小**，并不是一直随 $R_2$ 增大。`,
  ),
  generate(rng) {
    const c = rng.cycle(rheostatPowerCases);
    const U = n(c.u);
    const R1 = n(c.r1);
    if (c.r2 === undefined) {
      const P = U.mul(U).div(R1.mul(n(4)));
      return {
        ...quantityProblem({
          prompt: t(
            `A $${c.r1}\\ \\Omega$ resistor and a rheostat are in series on a $${c.u}\\ \\mathrm{V}$ source; the rheostat can be set anywhere from $0$ to $${c.r1 * 3}\\ \\Omega$. What is the largest power the rheostat itself can take?`,
            `$${c.r1}\\ \\Omega$ 的电阻与滑动变阻器串联接在 $${c.u}\\ \\mathrm{V}$ 的电源上，变阻器可调范围为 $0$～$${c.r1 * 3}\\ \\Omega$。变阻器自身的功率最大是多少？`,
          ),
          answer: P,
          unit: "W",
          mistakes: [
            { value: U.mul(U).div(R1), why: t("That is R₁'s power with the rheostat at zero.", "那是变阻器阻值为零时 R₁ 的功率。") },
            {
              value: U.mul(U)
                .mul(n(3))
                .div(R1.mul(n(16))),
              why: t(
                "At the largest setting the power is smaller; the peak is at R₂ = R₁.",
                "变阻器阻值最大时功率反而较小，最大值在 R₂ = R₁ 处。",
              ),
            },
          ],
          solution: withCheck(
            t(
              `The rheostat's power is largest at $R_2 = R_1 = ${c.r1}\\ \\Omega$, when each has $\\dfrac{${c.u}}{2}\\ \\mathrm{V}$:
$$P_{2\\max} = \\dfrac{U^2}{4R_1} = \\dfrac{${c.u}^2}{4 \\times ${c.r1}} = ${qty(P, "W")}.$$`,
              `$R_2 = R_1 = ${c.r1}\\ \\Omega$ 时变阻器功率最大，此时两者各分 $\\dfrac{${c.u}}{2}\\ \\mathrm{V}$：
$$P_{2\\max} = \\dfrac{U^2}{4R_1} = \\dfrac{${c.u}^2}{4 \\times ${c.r1}} = ${qty(P, "W")}$$`,
            ),
            t(
              `$\\left(${show(U.div(n(2)))}\\right)^2 \\div ${c.r1} = ${show(P)}\\ \\mathrm{W}$, the half voltage squared over $R_2$. ✓`,
              `$\\left(${show(U.div(n(2)))}\\right)^2 \\div ${c.r1} = ${show(P)}\\ \\mathrm{W}$，即一半电压的平方除以 $R_2$。✓`,
            ),
          ),
        }),
        figure: powerRangeFigure,
      };
    }
    const R2 = n(c.r2);
    const I = U.div(R1.add(R2));
    const P = I.mul(I).mul(R2);
    return {
      ...quantityProblem({
        prompt: t(
          `A $${c.r1}\\ \\Omega$ resistor and a rheostat are in series on a $${c.u}\\ \\mathrm{V}$ source. With the rheostat set to $${c.r2}\\ \\Omega$, what power does the rheostat take?`,
          `$${c.r1}\\ \\Omega$ 的电阻与滑动变阻器串联接在 $${c.u}\\ \\mathrm{V}$ 的电源上。变阻器接入 $${c.r2}\\ \\Omega$ 时，变阻器的功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [
          { value: U.mul(U).div(R2), why: t("The rheostat does not have the whole source voltage.", "变阻器两端不是电源电压。") },
          { value: I.mul(I).mul(R1), why: t("That is R₁'s power.", "那是 R₁ 的功率。") },
        ],
        solution: withCheck(
          t(
            `$I = \\dfrac{${c.u}}{${c.r1} + ${c.r2}} = ${show(I)}\\ \\mathrm{A}$, so
$$P_2 = I^2 R_2 = ${show(I)}^2 \\times ${c.r2} = ${qty(P, "W")}.$$`,
            `$I = \\dfrac{${c.u}}{${c.r1} + ${c.r2}} = ${show(I)}\\ \\mathrm{A}$，所以
$$P_2 = I^2 R_2 = ${show(I)}^2 \\times ${c.r2} = ${qty(P, "W")}$$`,
          ),
          t(
            `It is below the peak $\\dfrac{${c.u}^2}{4 \\times ${c.r1}} = ${show(U.mul(U).div(R1.mul(n(4))))}\\ \\mathrm{W}$, since $R_2 \\ne R_1$. ✓`,
            `它小于最大值 $\\dfrac{${c.u}^2}{4 \\times ${c.r1}} = ${show(U.mul(U).div(R1.mul(n(4))))}\\ \\mathrm{W}$，因为 $R_2 \\ne R_1$。✓`,
          ),
        ),
      }),
      figure: powerRangeFigure,
    };
  },
};

const r1RangeCases: readonly { readonly u: number; readonly r1: number; readonly rmax: number; readonly ask: "max" | "min" | "change" }[] =
  [
    { u: 6, r1: 10, rmax: 20, ask: "min" },
    { u: 6, r1: 10, rmax: 20, ask: "change" },
    { u: 12, r1: 20, rmax: 40, ask: "min" },
    { u: 12, r1: 20, rmax: 40, ask: "max" },
    { u: 9, r1: 15, rmax: 30, ask: "change" },
    { u: 6, r1: 5, rmax: 25, ask: "min" },
    { u: 3, r1: 5, rmax: 10, ask: "change" },
    { u: 8, r1: 10, rmax: 30, ask: "min" },
    { u: 4.5, r1: 5, rmax: 10, ask: "max" },
    { u: 6, r1: 12, rmax: 18, ask: "min" },
    { u: 12, r1: 10, rmax: 50, ask: "change" },
    { u: 9, r1: 10, rmax: 20, ask: "min" },
  ];

const r1PowerRange: KnowledgePointDef = {
  id: "fixed-resistors-power-range",
  title: t("The fixed resistor's range of power", "定值电阻功率的变化范围"),
  explanation: t(
    `As the slider moves from one end to the other, the fixed resistor $R_1$ has
- its **largest** power with the rheostat at zero: $P_{1\\max} = \\dfrac{U^2}{R_1}$;
- its **smallest** power with the rheostat at its largest: $I = \\dfrac{U}{R_1 + R_{2\\max}}$, $P_{1\\min} = I^2 R_1$.

On $6\\ \\mathrm{V}$ with $R_1 = 10\\ \\Omega$ and a $20\\ \\Omega$ rheostat: $P_{1\\max} = 3.6\\ \\mathrm{W}$; $I = 0.2\\ \\mathrm{A}$, $P_{1\\min} = 0.4\\ \\mathrm{W}$; it changes by $3.2\\ \\mathrm{W}$.

> **Watch out.** $R_1$'s power goes as the **square** of the current: a third of the current gives a ninth of the power.`,
    `滑片从一端移到另一端时，定值电阻 $R_1$ 的功率
- **最大**：变阻器阻值为零，$P_{1\\max} = \\dfrac{U^2}{R_1}$；
- **最小**：变阻器阻值最大，$I = \\dfrac{U}{R_1 + R_{2\\max}}$，$P_{1\\min} = I^2 R_1$。

电源 $6\\ \\mathrm{V}$、$R_1 = 10\\ \\Omega$、变阻器最大 $20\\ \\Omega$ 时：$P_{1\\max} = 3.6\\ \\mathrm{W}$；$I = 0.2\\ \\mathrm{A}$，$P_{1\\min} = 0.4\\ \\mathrm{W}$；变化了 $3.2\\ \\mathrm{W}$。

> **注意。** $R_1$ 的功率与电流的**平方**成正比：电流变为三分之一，功率变为九分之一。`,
  ),
  generate(rng) {
    const c = rng.cycle(r1RangeCases);
    const U = n(c.u);
    const R1 = n(c.r1);
    const Rm = n(c.rmax);
    const Pmax = U.mul(U).div(R1);
    const I = U.div(R1.add(Rm));
    const Pmin = I.mul(I).mul(R1);
    const answer = c.ask === "max" ? Pmax : c.ask === "min" ? Pmin : Pmax.sub(Pmin);
    const mistakes =
      c.ask === "max"
        ? [
            { value: Pmin, why: t("That is the smallest, with the rheostat at its largest.", "那是变阻器阻值最大时的最小功率。") },
            {
              value: U.mul(U).div(R1.add(Rm)),
              why: t("That is the circuit's total power at the far end.", "那是变阻器最大时电路的总功率。"),
            },
          ]
        : c.ask === "min"
          ? [
              {
                value: U.mul(U).div(R1.add(Rm)),
                why: t("That is the circuit's total power; R₁ has only I²R₁.", "那是电路的总功率，R₁ 的功率只有 I²R₁。"),
              },
              { value: U.mul(I), why: t("R₁ does not have the whole source voltage.", "R₁ 两端不是电源电压。") },
            ]
          : [
              { value: Pmax, why: t("That is the largest; take the smallest away.", "那是最大功率，还要减去最小功率。") },
              {
                value: U.mul(U)
                  .div(R1)
                  .sub(U.mul(U).div(R1.add(Rm))),
                why: t("The smallest is R₁'s own I²R₁, not the total power.", "最小值要用 R₁ 自己的 I²R₁，不是电路的总功率。"),
              },
            ];
    const askEn = {
      max: "What is R₁'s largest power?",
      min: "What is R₁'s smallest power?",
      change: "By how much does R₁'s power change?",
    }[c.ask];
    const askZh = { max: "R₁ 的最大功率是多少？", min: "R₁ 的最小功率是多少？", change: "R₁ 的功率变化了多少？" }[c.ask];
    return {
      ...quantityProblem({
        prompt: t(
          `A fixed resistor $R_1 = ${c.r1}\\ \\Omega$ and a rheostat of largest resistance $${c.rmax}\\ \\Omega$ are in series on a $${c.u}\\ \\mathrm{V}$ source. The slider moves from one end to the other. ${askEn}`,
          `定值电阻 $R_1 = ${c.r1}\\ \\Omega$ 与最大阻值为 $${c.rmax}\\ \\Omega$ 的滑动变阻器串联接在 $${c.u}\\ \\mathrm{V}$ 的电源上，滑片从一端移到另一端。${askZh}`,
        ),
        answer,
        unit: "W",
        mistakes,
        solution: withCheck(
          t(
            `Rheostat at zero: $P_{1\\max} = \\dfrac{${c.u}^2}{${c.r1}} = ${show(Pmax)}\\ \\mathrm{W}$. Rheostat at its largest: $I = \\dfrac{${c.u}}{${c.r1} + ${c.rmax}} = ${show(I)}\\ \\mathrm{A}$, $P_{1\\min} = ${show(I)}^2 \\times ${c.r1} = ${show(Pmin)}\\ \\mathrm{W}$. So the answer is $${qty(answer, "W")}$.`,
            `变阻器阻值为零时：$P_{1\\max} = \\dfrac{${c.u}^2}{${c.r1}} = ${show(Pmax)}\\ \\mathrm{W}$。变阻器阻值最大时：$I = \\dfrac{${c.u}}{${c.r1} + ${c.rmax}} = ${show(I)}\\ \\mathrm{A}$，$P_{1\\min} = ${show(I)}^2 \\times ${c.r1} = ${show(Pmin)}\\ \\mathrm{W}$。所以答案是 $${qty(answer, "W")}$。`,
          ),
          t(
            `The current falls by the factor $\\dfrac{${c.r1} + ${c.rmax}}{${c.r1}}$, so the power by its square: $${show(Pmax)} \\div ${show(Pmax.div(Pmin))} = ${show(Pmin)}$. ✓`,
            `电流减小为原来的 $\\dfrac{${c.r1}}{${c.r1} + ${c.rmax}}$，功率按它的平方减小：$${show(Pmax)} \\div ${show(Pmax.div(Pmin))} = ${show(Pmin)}$。✓`,
          ),
        ),
      }),
    };
  },
};

/** powerRangeOfACircuitMiddle is the topic of the ranges of power as a rheostat moves. */
export const powerRangeOfACircuitMiddle: TopicDef = {
  id: "power-range-of-a-circuit-middle",
  title: t("The Range of Power in a Circuit", "电路中功率的变化范围"),
  summary: t(
    "Find the largest and smallest total power allowed by the meters, the rheostat's own power and its peak at R₂ = R₁, and the fixed resistor's range of power.",
    "求电表安全时电路总功率的最大值和最小值、滑动变阻器自身的功率及其在 R₂ = R₁ 时的最大值、定值电阻功率的变化范围。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["rheostat-range-middle", "electrical-power-middle"],
  encompasses: [],
  intro: t(
    `Moving a rheostat's slider changes every power in the circuit, but not all in the same way. The total power and the fixed resistor's power follow the current, largest when the rheostat is at zero. The rheostat's own power is different: zero at both ends, largest in between.

The meters add limits of their own. An ammeter caps the current from above; a voltmeter across the rheostat caps it from below. Within those limits lies the range of power the circuit can really have.`,
    `移动滑动变阻器的滑片，电路中的每个功率都会改变，但变化的方式不同。总功率和定值电阻的功率随电流变化，变阻器阻值为零时最大；变阻器自身的功率则不同：在两端都很小，在中间某处最大。

电表还带来自己的限制：电流表限制了电流的最大值，接在变阻器两端的电压表限制了电流的最小值。在这些限制之内，才是电路功率真正的变化范围。`,
  ),
  knowledgePoints: [safePowerRange, rheostatPower, r1PowerRange],
};

// A lamp with a resistor in series or in parallel

const lampSeriesFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 2], [0, 0]),
      part("lamp", [0, 0], [2, 0], { label: "L" }),
      part("resistor", [2, 0], [4, 0], { label: "R" }),
      wire([4, 0], [4, 2]),
      part("switch", [4, 2], [0, 2], { label: "S", below: true, closed: true }),
    ],
  }),
  "A lamp L and a resistor R in series with a source and a switch S.",
  "小灯泡 L 与电阻 R 串联，接在电源上，S 为开关。",
);

const seriesLampCases: readonly { readonly ue: number; readonly pe: string; readonly u: number }[] = [
  { ue: 6, pe: "3", u: 9 },
  { ue: 2.5, pe: "0.5", u: 4.5 },
  { ue: 3.8, pe: "0.76", u: 6 },
  { ue: 6, pe: "1.8", u: 9 },
  { ue: 12, pe: "6", u: 18 },
  { ue: 2.5, pe: "0.75", u: 5.5 },
  { ue: 3, pe: "0.9", u: 4.5 },
  { ue: 6, pe: "2.4", u: 8 },
  { ue: 8, pe: "4", u: 12 },
  { ue: 4, pe: "2", u: 6 },
  { ue: 36, pe: "18", u: 48 },
  { ue: 12, pe: "3", u: 15 },
];

const seriesResistor: KnowledgePointDef = {
  id: "series-resistor-for-a-lamp",
  title: t("A series resistor for normal brightness", "串联电阻使灯泡正常发光"),
  explanation: t(
    `A lamp rated $U_e$, $P_e$ on a higher voltage $U$ needs a resistor in series to take the rest of the voltage. When it glows normally:
- the current is $I = \\dfrac{P_e}{U_e}$;
- the resistor has $U - U_e$;
- so $R = \\dfrac{U - U_e}{I}$.

A $6\\ \\mathrm{V}$, $3\\ \\mathrm{W}$ lamp on $9\\ \\mathrm{V}$: $I = 0.5\\ \\mathrm{A}$, $R = \\dfrac{3}{0.5} = 6\\ \\Omega$.

> **Watch out.** Use the rated current $P_e/U_e$, not $U/R_L$: the resistor's voltage is $U - U_e$, not the whole $U$.`,
    `额定电压 $U_e$、额定功率 $P_e$ 的灯泡接在较高的电压 $U$ 上，要串联一个电阻分去多余的电压。灯泡正常发光时：
- 电流 $I = \\dfrac{P_e}{U_e}$；
- 电阻两端电压为 $U - U_e$；
- 所以 $R = \\dfrac{U - U_e}{I}$。

“6 V 3 W”的灯泡接在 $9\\ \\mathrm{V}$ 上：$I = 0.5\\ \\mathrm{A}$，$R = \\dfrac{3}{0.5} = 6\\ \\Omega$。

> **注意。** 要用额定电流 $P_e/U_e$；电阻两端的电压是 $U - U_e$，不是整个 $U$。`,
  ),
  generate(rng) {
    const c = rng.cycle(seriesLampCases);
    const Ue = n(c.ue);
    const Pe = n(c.pe);
    const U = n(c.u);
    const I = Pe.div(Ue);
    const R = U.sub(Ue).div(I);
    return {
      ...quantityProblem({
        prompt: t(
          `A lamp marked "${c.ue} V ${c.pe} W" is to glow normally on a $${c.u}\\ \\mathrm{V}$ source. What resistor must be put in series with it?`,
          `标有“${c.ue} V ${c.pe} W”的小灯泡要接在 $${c.u}\\ \\mathrm{V}$ 的电源上正常发光，需要串联一个多大的电阻？`,
        ),
        answer: R,
        unit: "Ω",
        mistakes: [
          { value: U.div(I), why: t("That is the total resistance; take the lamp's away.", "那是总电阻，还要减去灯泡的电阻。") },
          { value: Ue.mul(Ue).div(Pe), why: t("That is the lamp's own resistance.", "那是灯泡自身的电阻。") },
        ],
        solution: withCheck(
          t(
            `Glowing normally, $I = \\dfrac{P_e}{U_e} = \\dfrac{${c.pe}}{${c.ue}} = ${show(I)}\\ \\mathrm{A}$, and the resistor takes $${c.u} - ${c.ue} = ${show(U.sub(Ue))}\\ \\mathrm{V}$, so
$$R = \\dfrac{${show(U.sub(Ue))}}{${show(I)}} = ${qty(R, "Ω")}.$$`,
            `正常发光时 $I = \\dfrac{P_e}{U_e} = \\dfrac{${c.pe}}{${c.ue}} = ${show(I)}\\ \\mathrm{A}$，电阻分得 $${c.u} - ${c.ue} = ${show(U.sub(Ue))}\\ \\mathrm{V}$，所以
$$R = \\dfrac{${show(U.sub(Ue))}}{${show(I)}} = ${qty(R, "Ω")}$$`,
          ),
          t(
            `$${show(I)} \\times (${show(Ue.div(I))} + ${show(R)}) = ${show(I.mul(Ue.div(I).add(R)))}\\ \\mathrm{V}$, the source. ✓`,
            `$${show(I)} \\times (${show(Ue.div(I))} + ${show(R)}) = ${show(I.mul(Ue.div(I).add(R)))}\\ \\mathrm{V}$，等于电源电压。✓`,
          ),
        ),
      }),
      figure: lampSeriesFigure,
    };
  },
};

const wasteCases: readonly { readonly ue: number; readonly pe: string; readonly u: number; readonly ask: "pr" | "eff" | "total" }[] = [
  { ue: 6, pe: "3", u: 8, ask: "pr" },
  { ue: 2.5, pe: "0.5", u: 4, ask: "eff" },
  { ue: 3.8, pe: "0.76", u: 4.75, ask: "total" },
  { ue: 6, pe: "1.8", u: 10, ask: "pr" },
  { ue: 12, pe: "6", u: 15, ask: "eff" },
  { ue: 2.5, pe: "0.75", u: 4, ask: "pr" },
  { ue: 3, pe: "0.9", u: 4, ask: "total" },
  { ue: 6, pe: "2.4", u: 8, ask: "eff" },
  { ue: 8, pe: "4", u: 10, ask: "pr" },
  { ue: 4, pe: "2", u: 5, ask: "total" },
  { ue: 36, pe: "18", u: 48, ask: "eff" },
  { ue: 12, pe: "3", u: 16, ask: "pr" },
];

const seriesWaste: KnowledgePointDef = {
  id: "power-wasted-in-a-series-resistor",
  title: t("The power wasted in a series resistor", "串联电阻消耗的功率"),
  explanation: t(
    `The series resistor carries the lamp's current and turns its share of the energy into heat. With the lamp glowing normally at $I = \\dfrac{P_e}{U_e}$:
$$P_R = (U - U_e) I,\\qquad P_{\\text{total}} = UI,\\qquad \\eta = \\dfrac{P_e}{P_{\\text{total}}} = \\dfrac{U_e}{U}.$$
A $6\\ \\mathrm{V}$, $3\\ \\mathrm{W}$ lamp on $8\\ \\mathrm{V}$: $P_R = 2 \\times 0.5 = 1\\ \\mathrm{W}$, $P_{\\text{total}} = 4\\ \\mathrm{W}$, and only $\\dfrac{6}{8} = 75\\%$ of the power lights the lamp.

> **Watch out.** In series the powers divide as the **voltages**: the resistor takes $\\dfrac{U - U_e}{U}$ of the total.`,
    `串联电阻与灯泡电流相同，把它分得的电能转化为内能。灯泡正常发光、$I = \\dfrac{P_e}{U_e}$ 时：
$$P_R = (U - U_e) I,\\qquad P_{\\text{总}} = UI,\\qquad \\eta = \\dfrac{P_e}{P_{\\text{总}}} = \\dfrac{U_e}{U}$$
“6 V 3 W”的灯泡接在 $8\\ \\mathrm{V}$ 上：$P_R = 2 \\times 0.5 = 1\\ \\mathrm{W}$，$P_{\\text{总}} = 4\\ \\mathrm{W}$，只有 $\\dfrac{6}{8} = 75\\%$ 的功率用来照明。

> **注意。** 串联时功率按**电压**分配：电阻消耗总功率的 $\\dfrac{U - U_e}{U}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(wasteCases);
    const Ue = n(c.ue);
    const Pe = n(c.pe);
    const U = n(c.u);
    const I = Pe.div(Ue);
    const PR = U.sub(Ue).mul(I);
    const Pt = U.mul(I);
    const eff = Ue.div(U).mul(n(100));
    const answer = c.ask === "pr" ? PR : c.ask === "total" ? Pt : eff;
    const unit = c.ask === "eff" ? "%" : "W";
    const mistakes =
      c.ask === "pr"
        ? [
            {
              value: Pt,
              why: t("That is the whole circuit's power; the resistor has only U − Uₑ.", "那是整个电路的功率，电阻两端只有 U − Uₑ。"),
            },
            { value: Pe, why: t("That is the lamp's power.", "那是灯泡的功率。") },
          ]
        : c.ask === "total"
          ? [
              { value: Pe, why: t("That is the lamp's power alone; add the resistor's.", "那只是灯泡的功率，还要加上电阻的。") },
              { value: PR, why: t("That is the resistor's power alone.", "那只是电阻的功率。") },
            ]
          : [
              {
                value: U.sub(Ue).div(U).mul(n(100)),
                why: t("That is the resistor's share, the waste.", "那是电阻消耗的比例，是浪费的部分。"),
              },
              {
                value: Ue.div(U.sub(Ue)).mul(n(100)),
                why: t("Divide by the total voltage, not the resistor's.", "要除以总电压，不是电阻两端的电压。"),
              },
            ];
    const askEn = {
      pr: "What power does the series resistor waste?",
      total: "What is the circuit's total power?",
      eff: "What share of the total power does the lamp use?",
    }[c.ask];
    const askZh = { pr: "串联电阻消耗的功率是多少？", total: "电路的总功率是多少？", eff: "灯泡的功率占总功率的百分之几？" }[c.ask];
    return {
      ...quantityProblem({
        prompt: t(
          `A lamp marked "${c.ue} V ${c.pe} W" glows normally on a $${c.u}\\ \\mathrm{V}$ source with a resistor in series. ${askEn}`,
          `标有“${c.ue} V ${c.pe} W”的小灯泡串联一个电阻后接在 $${c.u}\\ \\mathrm{V}$ 的电源上正常发光。${askZh}`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `$I = \\dfrac{${c.pe}}{${c.ue}} = ${show(I)}\\ \\mathrm{A}$. The resistor has $${show(U.sub(Ue))}\\ \\mathrm{V}$, so $P_R = ${show(U.sub(Ue))} \\times ${show(I)} = ${show(PR)}\\ \\mathrm{W}$; the total is $P = ${c.u} \\times ${show(I)} = ${show(Pt)}\\ \\mathrm{W}$, and the lamp's share is $\\dfrac{${c.ue}}{${c.u}} = ${show(eff)}\\%$. So the answer is $${qty(answer, unit)}$.`,
            `$I = \\dfrac{${c.pe}}{${c.ue}} = ${show(I)}\\ \\mathrm{A}$。电阻两端 $${show(U.sub(Ue))}\\ \\mathrm{V}$，$P_R = ${show(U.sub(Ue))} \\times ${show(I)} = ${show(PR)}\\ \\mathrm{W}$；总功率 $P = ${c.u} \\times ${show(I)} = ${show(Pt)}\\ \\mathrm{W}$；灯泡所占比例为 $\\dfrac{${c.ue}}{${c.u}} = ${show(eff)}\\%$。所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(`$${c.pe} + ${show(PR)} = ${show(Pt)}\\ \\mathrm{W}$. ✓`, `$${c.pe} + ${show(PR)} = ${show(Pt)}\\ \\mathrm{W}$。✓`),
        ),
      }),
      figure: lampSeriesFigure,
    };
  },
};

const lampParallelFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      wire([0, 1], [1, 1]),
      part("lamp", [1, 1], [4, 1], { label: "L" }),
      wire([1, 1], [1, 2]),
      part("resistor", [1, 2], [4, 2], { label: "R", below: true }),
      wire([4, 1], [4, 2]),
      wire([4, 1], [5, 1]),
      part("ammeter", [5, 1], [5, 3], { label: "A", below: true }),
      part("switch", [5, 3], [3, 3], { label: "S", below: true, closed: true }),
      wire([3, 3], [0, 3]),
    ],
    dots: [
      [1, 1],
      [4, 1],
    ],
  }),
  "A lamp L and a resistor R in parallel across a source; an ammeter A and a switch S are in the main line.",
  "小灯泡 L 与电阻 R 并联接在电源上，电流表 A 和开关 S 在干路上。",
);

const parallelLampCases: readonly { readonly ue: number; readonly pe: string; readonly i: string; readonly ask: "r" | "pr" }[] = [
  { ue: 6, pe: "3", i: "0.8", ask: "r" },
  { ue: 6, pe: "3.6", i: "1", ask: "pr" },
  { ue: 3, pe: "0.9", i: "0.5", ask: "r" },
  { ue: 12, pe: "6", i: "0.8", ask: "pr" },
  { ue: 2.5, pe: "0.75", i: "0.55", ask: "r" },
  { ue: 6, pe: "1.2", i: "0.5", ask: "pr" },
  { ue: 4.5, pe: "1.35", i: "0.75", ask: "r" },
  { ue: 12, pe: "3", i: "0.85", ask: "pr" },
  { ue: 9, pe: "4.5", i: "0.8", ask: "r" },
  { ue: 3.8, pe: "1.14", i: "0.5", ask: "pr" },
  { ue: 6, pe: "1.8", i: "0.7", ask: "r" },
  { ue: 2.5, pe: "1", i: "0.65", ask: "pr" },
];

const parallelResistor: KnowledgePointDef = {
  id: "lamp-and-resistor-in-parallel",
  title: t("A lamp and a resistor in parallel", "灯泡与电阻并联"),
  explanation: t(
    `A lamp glowing normally in parallel with a resistor tells the source voltage: $U = U_e$. Its current is $I_L = \\dfrac{P_e}{U_e}$, so with the main-line current $I$:
$$I_R = I - I_L,\\qquad R = \\dfrac{U_e}{I_R},\\qquad P_R = U_e I_R.$$
A $6\\ \\mathrm{V}$, $3\\ \\mathrm{W}$ lamp with $I = 0.8\\ \\mathrm{A}$: $I_L = 0.5\\ \\mathrm{A}$, $I_R = 0.3\\ \\mathrm{A}$, $R = 20\\ \\Omega$.

> **Watch out.** In parallel the resistor does not change the lamp's brightness: "glowing normally" fixes the voltage of both branches.`,
    `与电阻并联的灯泡正常发光，说明电源电压 $U = U_e$。灯泡电流 $I_L = \\dfrac{P_e}{U_e}$，已知干路电流 $I$ 时：
$$I_R = I - I_L,\\qquad R = \\dfrac{U_e}{I_R},\\qquad P_R = U_e I_R$$
“6 V 3 W”的灯泡、$I = 0.8\\ \\mathrm{A}$：$I_L = 0.5\\ \\mathrm{A}$，$I_R = 0.3\\ \\mathrm{A}$，$R = 20\\ \\Omega$。

> **注意。** 并联时电阻不影响灯泡的亮度：“正常发光”确定了两条支路的电压。`,
  ),
  generate(rng) {
    const c = rng.cycle(parallelLampCases);
    const Ue = n(c.ue);
    const Pe = n(c.pe);
    const I = n(c.i);
    const IL = Pe.div(Ue);
    const IR = I.sub(IL);
    const R = Ue.div(IR);
    const PR = Ue.mul(IR);
    const answer = c.ask === "r" ? R : PR;
    const unit = c.ask === "r" ? "Ω" : "W";
    const mistakes =
      c.ask === "r"
        ? [
            {
              value: Ue.div(I),
              why: t("That uses the main-line current; the resistor carries I − I_L.", "那用的是干路电流，电阻中的电流是 I − I_L。"),
            },
            { value: Ue.mul(Ue).div(Pe), why: t("That is the lamp's resistance.", "那是灯泡的电阻。") },
          ]
        : [
            { value: Ue.mul(I), why: t("That is the circuit's total power.", "那是电路的总功率。") },
            { value: Pe, why: t("That is the lamp's power.", "那是灯泡的功率。") },
          ];
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit, a lamp marked "${c.ue} V ${c.pe} W" glows normally, and the ammeter reads $${c.i}\\ \\mathrm{A}$. ${c.ask === "r" ? "What is the resistance of R?" : "What power does R take?"}`,
          `电路中标有“${c.ue} V ${c.pe} W”的小灯泡正常发光，电流表示数为 $${c.i}\\ \\mathrm{A}$。${c.ask === "r" ? "R 的阻值是多少？" : "R 消耗的功率是多少？"}`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `The lamp glows normally, so $U = ${c.ue}\\ \\mathrm{V}$ and $I_L = \\dfrac{${c.pe}}{${c.ue}} = ${show(IL)}\\ \\mathrm{A}$. Then $I_R = ${c.i} - ${show(IL)} = ${show(IR)}\\ \\mathrm{A}$, $R = \\dfrac{${c.ue}}{${show(IR)}} = ${show(R)}\\ \\Omega$ and $P_R = ${c.ue} \\times ${show(IR)} = ${show(PR)}\\ \\mathrm{W}$. So the answer is $${qty(answer, unit)}$.`,
            `灯泡正常发光，$U = ${c.ue}\\ \\mathrm{V}$，$I_L = \\dfrac{${c.pe}}{${c.ue}} = ${show(IL)}\\ \\mathrm{A}$。于是 $I_R = ${c.i} - ${show(IL)} = ${show(IR)}\\ \\mathrm{A}$，$R = \\dfrac{${c.ue}}{${show(IR)}} = ${show(R)}\\ \\Omega$，$P_R = ${c.ue} \\times ${show(IR)} = ${show(PR)}\\ \\mathrm{W}$。所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(
            `$${c.pe} + ${show(PR)} = ${show(Ue.mul(I))}\\ \\mathrm{W} = ${c.ue} \\times ${c.i}$, the total. ✓`,
            `$${c.pe} + ${show(PR)} = ${show(Ue.mul(I))}\\ \\mathrm{W} = ${c.ue} \\times ${c.i}$，等于总功率。✓`,
          ),
        ),
      }),
      figure: lampParallelFigure,
    };
  },
};

/** lampWithASeriesResistorMiddle is the topic of a lamp working normally with a resistor in series or parallel. */
export const lampWithASeriesResistorMiddle: TopicDef = {
  id: "lamp-with-a-series-resistor-middle",
  title: t("A Lamp with a Resistor", "灯泡与电阻的组合"),
  summary: t(
    "Find the series resistor that lets a lamp glow normally on a higher voltage, the power it wastes, and the resistor beside a normally glowing lamp in parallel.",
    "求使灯泡在较高电压下正常发光需串联的电阻及其消耗的功率，以及与正常发光的灯泡并联的电阻。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electrical-power-middle"],
  encompasses: [],
  intro: t(
    `A lamp marked "6 V 3 W" glows normally only on 6 volts. On a 9-volt battery it would burn out, unless a resistor in series takes the extra 3 volts. Working out that resistor uses everything about rated values: the rated current, the voltage left over, and Ohm's law.

The resistor is not free: it carries the lamp's current and turns its share into heat. And a resistor in parallel does something else entirely: it leaves the lamp alone and adds its own current to the main line.`,
    `标有“6 V 3 W”的灯泡只有在 6 V 电压下才正常发光。接在 9 V 电池上会被烧坏，除非串联一个电阻分去多出的 3 V。求这个电阻要用到额定值的全部知识：额定电流、剩余的电压和欧姆定律。

这个电阻不是白用的：它与灯泡电流相同，把分得的电能变成了热。而并联的电阻作用完全不同：它不影响灯泡，只在干路上增加自己的电流。`,
  ),
  knowledgePoints: [seriesResistor, seriesWaste, parallelResistor],
};

// Measuring a lamp's power with one meter

const lampVoltmeterFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      wire([0, 1], [1, 1]),
      part("lamp", [1, 1], [3, 1], { label: "L" }),
      part("resistor", [3, 1], [5, 1], { label: "R₀" }),
      wire([5, 1], [5, 3]),
      part("rheostat", [5, 3], [3, 3], { label: "R′", below: true }),
      part("switch", [3, 3], [1, 3], { label: "S", below: true, closed: true }),
      wire([1, 3], [0, 3]),
      wire([1, 1], [1, 0]),
      part("voltmeter", [1, 0], [3, 0], { label: "V₁" }),
      wire([3, 0], [3, 1]),
      wire([3, 1], [3, 2]),
      part("voltmeter", [3, 2], [5, 2], { label: "V₂", below: true }),
      wire([5, 2], [5, 1]),
    ],
    dots: [
      [1, 1],
      [3, 1],
      [5, 1],
    ],
  }),
  "A lamp L, a known resistor R₀, a rheostat R′ and a switch S in series with a source; voltmeter V₁ is across L and voltmeter V₂ across R₀.",
  "小灯泡 L、定值电阻 R₀、滑动变阻器 R′ 和开关 S 串联接在电源上；电压表 V₁ 接在 L 两端，电压表 V₂ 接在 R₀ 两端。",
);

const lampVCases: readonly { readonly ue: string; readonly r0: number; readonly u0: string }[] = [
  { ue: "2.5", r0: 10, u0: "3" },
  { ue: "3.8", r0: 10, u0: "3" },
  { ue: "2.5", r0: 5, u0: "1.5" },
  { ue: "3.8", r0: 20, u0: "6" },
  { ue: "2.5", r0: 10, u0: "2.8" },
  { ue: "3", r0: 5, u0: "1.5" },
  { ue: "3.8", r0: 5, u0: "1.5" },
  { ue: "2.5", r0: 20, u0: "4" },
  { ue: "6", r0: 10, u0: "5" },
  { ue: "3", r0: 10, u0: "2.5" },
  { ue: "3.8", r0: 10, u0: "2" },
  { ue: "2.5", r0: 5, u0: "1.2" },
];

const lampVoltmeter: KnowledgePointDef = {
  id: "lamp-power-with-voltmeters-and-a-known-resistor",
  title: t("A lamp's power with voltmeters and a known resistor", "用电压表和定值电阻测小灯泡的额定功率"),
  explanation: t(
    `Without an ammeter, put a known resistor $R_0$ in series with the lamp. Move the slider until the voltmeter across the lamp reads its **rated voltage** $U_e$; then the voltmeter across $R_0$, reading $U_0$, gives the current:
$$I = \\dfrac{U_0}{R_0},\\qquad P_e = U_e I = U_e \\cdot \\dfrac{U_0}{R_0}.$$

> **Watch out.** First set the lamp to $U_e$; a current read at any other voltage gives the actual power, not the rated power.`,
    `没有电流表时，把已知的定值电阻 $R_0$ 与灯泡串联。移动滑片，使灯泡两端的电压表示数等于**额定电压** $U_e$；这时 $R_0$ 两端电压表的示数 $U_0$ 给出电流：
$$I = \\dfrac{U_0}{R_0},\\qquad P_e = U_e I = U_e \\cdot \\dfrac{U_0}{R_0}$$

> **注意。** 要先使灯泡两端电压为 $U_e$；在其他电压下得到的是实际功率，不是额定功率。`,
  ),
  generate(rng) {
    const c = rng.cycle(lampVCases);
    const Ue = n(c.ue);
    const R0 = n(c.r0);
    const U0 = n(c.u0);
    const I = U0.div(R0);
    const P = Ue.mul(I);
    return {
      ...quantityProblem({
        prompt: t(
          `To measure the rated power of a lamp rated $${c.ue}\\ \\mathrm{V}$, a student uses the circuit with $R_0 = ${c.r0}\\ \\Omega$. Moving the slider until V₁ reads $${c.ue}\\ \\mathrm{V}$, she finds that V₂ reads $${c.u0}\\ \\mathrm{V}$. What is the lamp's rated power?`,
          `为测额定电压为 $${c.ue}\\ \\mathrm{V}$ 的小灯泡的额定功率，某同学用图示电路，$R_0 = ${c.r0}\\ \\Omega$。移动滑片使 V₁ 的示数为 $${c.ue}\\ \\mathrm{V}$，此时 V₂ 的示数为 $${c.u0}\\ \\mathrm{V}$。小灯泡的额定功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [
          { value: U0.mul(U0).div(R0), why: t("That is R₀'s power, not the lamp's.", "那是 R₀ 的功率，不是灯泡的。") },
          {
            value: Ue.mul(Ue).div(R0),
            why: t("The lamp's resistance is not R₀; find the current from R₀.", "灯泡电阻不是 R₀，要由 R₀ 求电流。"),
          },
        ],
        solution: withCheck(
          t(
            `The current through $R_0$, and so through the lamp, is $I = \\dfrac{${c.u0}}{${c.r0}} = ${show(I)}\\ \\mathrm{A}$. The lamp is at its rated voltage, so
$$P_e = U_e I = ${c.ue} \\times ${show(I)} = ${qty(P, "W")}.$$`,
            `通过 $R_0$ 也就是通过灯泡的电流 $I = \\dfrac{${c.u0}}{${c.r0}} = ${show(I)}\\ \\mathrm{A}$。灯泡两端是额定电压，所以
$$P_e = U_e I = ${c.ue} \\times ${show(I)} = ${qty(P, "W")}$$`,
          ),
          t(
            `$\\dfrac{P_e}{U_e} = \\dfrac{${show(P)}}{${c.ue}} = ${show(I)}\\ \\mathrm{A}$, R₀'s current. ✓`,
            `$\\dfrac{P_e}{U_e} = \\dfrac{${show(P)}}{${c.ue}} = ${show(I)}\\ \\mathrm{A}$，正是 R₀ 中的电流。✓`,
          ),
        ),
      }),
      figure: lampVoltmeterFigure,
    };
  },
};

const lampAmmeterFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      wire([0, 1], [1, 1]),
      part("resistor", [1, 1], [2, 1], { label: "R₀" }),
      part("ammeter", [2, 1], [4, 1], { label: "A₁" }),
      wire([1, 1], [1, 2]),
      part("lamp", [1, 2], [4, 2], { label: "L", below: true }),
      wire([4, 1], [4, 2]),
      wire([4, 1], [5, 1]),
      part("ammeter", [5, 1], [5, 3], { label: "A", below: true }),
      part("rheostat", [5, 3], [3, 3], { label: "R′", below: true }),
      part("switch", [3, 3], [1, 3], { label: "S", below: true, closed: true }),
      wire([1, 3], [0, 3]),
    ],
    dots: [
      [1, 1],
      [4, 1],
    ],
  }),
  "A known resistor R₀ with ammeter A₁ in one branch and a lamp L in the other, in parallel; an ammeter A, a rheostat R′ and a switch S are in the main line.",
  "定值电阻 R₀ 与电流表 A₁ 在一条支路，小灯泡 L 在另一条支路，两支路并联；电流表 A、滑动变阻器 R′ 和开关 S 在干路上。",
);

const lampACases: readonly { readonly ue: string; readonly r0: number; readonly i: string; readonly ask: "i1" | "p" }[] = [
  { ue: "2.5", r0: 10, i: "0.55", ask: "i1" },
  { ue: "2.5", r0: 10, i: "0.55", ask: "p" },
  { ue: "3.8", r0: 10, i: "0.68", ask: "i1" },
  { ue: "3.8", r0: 10, i: "0.68", ask: "p" },
  { ue: "2.5", r0: 5, i: "0.8", ask: "p" },
  { ue: "3", r0: 10, i: "0.6", ask: "i1" },
  { ue: "3", r0: 15, i: "0.5", ask: "p" },
  { ue: "2.5", r0: 25, i: "0.4", ask: "i1" },
  { ue: "3.8", r0: 19, i: "0.5", ask: "p" },
  { ue: "6", r0: 20, i: "0.8", ask: "i1" },
  { ue: "6", r0: 30, i: "0.7", ask: "p" },
  { ue: "2.5", r0: 12.5, i: "0.45", ask: "p" },
];

const lampAmmeter: KnowledgePointDef = {
  id: "lamp-power-with-ammeters-and-a-known-resistor",
  title: t("A lamp's power with ammeters and a known resistor", "用电流表和定值电阻测小灯泡的额定功率"),
  explanation: t(
    `Without a voltmeter, put a known resistor $R_0$ **in parallel** with the lamp, with ammeter A₁ in its branch. The lamp is at its rated voltage when $R_0$ is, so move the slider until
$$I_1 = \\dfrac{U_e}{R_0}.$$
Then the main-line ammeter A reads $I$, the lamp carries $I - I_1$, and $P_e = U_e (I - I_1)$.

> **Watch out.** Set A₁ to $\\dfrac{U_e}{R_0}$ first: that is what puts the lamp at its rated voltage.`,
    `没有电压表时，把已知的定值电阻 $R_0$ 与灯泡**并联**，电流表 A₁ 在 $R_0$ 支路上。$R_0$ 两端电压等于 $U_e$ 时灯泡两端也是额定电压，所以移动滑片使
$$I_1 = \\dfrac{U_e}{R_0}$$
这时干路电流表 A 的示数为 $I$，灯泡电流为 $I - I_1$，$P_e = U_e (I - I_1)$。

> **注意。** 要先使 A₁ 的示数为 $\\dfrac{U_e}{R_0}$：这样灯泡两端才是额定电压。`,
  ),
  generate(rng) {
    const c = rng.cycle(lampACases);
    const Ue = n(c.ue);
    const R0 = n(c.r0);
    const I = n(c.i);
    const I1 = Ue.div(R0);
    const IL = I.sub(I1);
    const P = Ue.mul(IL);
    const answer = c.ask === "i1" ? I1 : P;
    const unit = c.ask === "i1" ? "A" : "W";
    const mistakes =
      c.ask === "i1"
        ? [
            { value: R0.div(Ue), why: t("The ratio is upside down: I₁ = Uₑ/R₀.", "比例倒了：I₁ = Uₑ/R₀。") },
            { value: Ue.mul(R0), why: t("Divide the voltage by the resistance, do not multiply.", "要用电压除以电阻，不是相乘。") },
          ]
        : [
            { value: Ue.mul(I), why: t("The lamp carries I − I₁, not the whole I.", "灯泡中的电流是 I − I₁，不是干路电流 I。") },
            { value: Ue.mul(I1), why: t("That is R₀'s power.", "那是 R₀ 的功率。") },
          ];
    return {
      ...quantityProblem({
        prompt: t(
          `To measure the rated power of a lamp rated $${c.ue}\\ \\mathrm{V}$, a student uses the circuit with $R_0 = ${c.r0}\\ \\Omega$. ${
            c.ask === "i1"
              ? "To what reading must she bring ammeter A₁?"
              : `She moves the slider until A₁ shows the right current, and then A reads $${c.i}\\ \\mathrm{A}$. What is the lamp's rated power?`
          }`,
          `为测额定电压为 $${c.ue}\\ \\mathrm{V}$ 的小灯泡的额定功率，某同学用图示电路，$R_0 = ${c.r0}\\ \\Omega$。${
            c.ask === "i1"
              ? "她应移动滑片使电流表 A₁ 的示数为多少？"
              : `她移动滑片使 A₁ 的示数合适后，A 的示数为 $${c.i}\\ \\mathrm{A}$。小灯泡的额定功率是多少？`
          }`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `The lamp is at $${c.ue}\\ \\mathrm{V}$ when $R_0$ is, that is when $I_1 = \\dfrac{${c.ue}}{${c.r0}} = ${show(I1)}\\ \\mathrm{A}$.${c.ask === "p" ? ` Then the lamp carries $${c.i} - ${show(I1)} = ${show(IL)}\\ \\mathrm{A}$ and $P_e = ${c.ue} \\times ${show(IL)} = ${show(P)}\\ \\mathrm{W}$.` : ""} So the answer is $${qty(answer, unit)}$.`,
            `$R_0$ 两端电压为 $${c.ue}\\ \\mathrm{V}$ 时灯泡两端也是，此时 $I_1 = \\dfrac{${c.ue}}{${c.r0}} = ${show(I1)}\\ \\mathrm{A}$。${c.ask === "p" ? `这时灯泡电流为 $${c.i} - ${show(I1)} = ${show(IL)}\\ \\mathrm{A}$，$P_e = ${c.ue} \\times ${show(IL)} = ${show(P)}\\ \\mathrm{W}$。` : ""}所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(
            `$${show(I1)} \\times ${c.r0} = ${show(I1.mul(R0))}\\ \\mathrm{V}$, the lamp's rated voltage. ✓`,
            `$${show(I1)} \\times ${c.r0} = ${show(I1.mul(R0))}\\ \\mathrm{V}$，等于灯泡的额定电压。✓`,
          ),
        ),
      }),
      figure: lampAmmeterFigure,
    };
  },
};

const lampAcrossRheostatFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      part("ammeter", [0, 1], [2, 1], { label: "A" }),
      part("lamp", [2, 1], [3, 1], { label: "L" }),
      part("rheostat", [3, 1], [5, 1], { label: "R′" }),
      wire([5, 1], [5, 3]),
      part("switch", [5, 3], [3, 3], { label: "S", below: true, closed: true }),
      wire([3, 3], [0, 3]),
      wire([3, 1], [3, 0]),
      part("voltmeter", [3, 0], [5, 0], { label: "V" }),
      wire([5, 0], [5, 1]),
    ],
    dots: [
      [3, 1],
      [5, 1],
    ],
  }),
  "An ammeter, a lamp L and a rheostat R′ in series with a source and switch S; the voltmeter is across the rheostat.",
  "电流表、小灯泡 L 和滑动变阻器 R′ 串联接在电源上，S 为开关；电压表接在滑动变阻器两端。",
);

const lampAcrossCases: readonly { readonly ue: string; readonly u: string; readonly i: string; readonly ask: "uv" | "p" }[] = [
  { ue: "3.8", u: "6", i: "0.3", ask: "uv" },
  { ue: "3.8", u: "6", i: "0.3", ask: "p" },
  { ue: "3.8", u: "4.5", i: "0.32", ask: "uv" },
  { ue: "3.8", u: "4.5", i: "0.32", ask: "p" },
  { ue: "3.8", u: "6", i: "0.28", ask: "p" },
  { ue: "4.5", u: "6", i: "0.4", ask: "uv" },
  { ue: "4.5", u: "6", i: "0.4", ask: "p" },
  { ue: "3.8", u: "6", i: "0.25", ask: "p" },
  { ue: "6", u: "9", i: "0.5", ask: "uv" },
  { ue: "6", u: "9", i: "0.5", ask: "p" },
  { ue: "3.8", u: "4.5", i: "0.35", ask: "p" },
  { ue: "4.5", u: "7.5", i: "0.3", ask: "uv" },
];

const lampAcrossRheostat: KnowledgePointDef = {
  id: "lamp-power-with-the-voltmeter-across-the-rheostat",
  title: t("A lamp's power with the voltmeter across the rheostat", "电压表接在变阻器两端测小灯泡的额定功率"),
  explanation: t(
    `A $3.8\\ \\mathrm{V}$ lamp needs the voltmeter's $15\\ \\mathrm{V}$ range, which reads coarsely, or the $3\\ \\mathrm{V}$ range, which is too small. If the source gives $6\\ \\mathrm{V}$, move the voltmeter **across the rheostat** on its $3\\ \\mathrm{V}$ range: the lamp is at $3.8\\ \\mathrm{V}$ when the rheostat has
$$U' = U - U_e = 6 - 3.8 = 2.2\\ \\mathrm{V}.$$
Then read the ammeter, $I$, and $P_e = U_e I$.

> **Watch out.** The voltmeter reads the rheostat, so it must be set to $U - U_e$, not to $U_e$; the power still uses $U_e$.`,
    `$3.8\\ \\mathrm{V}$ 的小灯泡要用电压表的 $15\\ \\mathrm{V}$ 量程，读数不够精确；$3\\ \\mathrm{V}$ 量程又不够用。若电源电压为 $6\\ \\mathrm{V}$，可以把电压表用 $3\\ \\mathrm{V}$ 量程接在**滑动变阻器两端**：变阻器两端电压为
$$U' = U - U_e = 6 - 3.8 = 2.2\\ \\mathrm{V}$$
时，灯泡两端正好是 $3.8\\ \\mathrm{V}$。再读出电流表示数 $I$，$P_e = U_e I$。

> **注意。** 电压表测的是变阻器，要调到 $U - U_e$，不是 $U_e$；算功率仍然用 $U_e$。`,
  ),
  generate(rng) {
    const c = rng.cycle(lampAcrossCases);
    const Ue = n(c.ue);
    const U = n(c.u);
    const I = n(c.i);
    const Uv = U.sub(Ue);
    const P = Ue.mul(I);
    const answer = c.ask === "uv" ? Uv : P;
    const unit = c.ask === "uv" ? "V" : "W";
    const mistakes =
      c.ask === "uv"
        ? [
            { value: Ue, why: t("The voltmeter is across the rheostat, not the lamp.", "电压表接在变阻器两端，不是灯泡两端。") },
            { value: U, why: t("That is the source; the rheostat has only U − Uₑ.", "那是电源电压，变阻器两端只有 U − Uₑ。") },
          ]
        : [
            { value: Uv.mul(I), why: t("That is the rheostat's power; the lamp has Uₑ.", "那是变阻器的功率，灯泡两端是 Uₑ。") },
            { value: U.mul(I), why: t("That is the whole circuit's power.", "那是整个电路的功率。") },
          ];
    return {
      ...quantityProblem({
        prompt: t(
          `A lamp rated $${c.ue}\\ \\mathrm{V}$ is on a $${c.u}\\ \\mathrm{V}$ source, and the voltmeter, on its $0\\text{–}3\\ \\mathrm{V}$ range, is across the rheostat. ${
            c.ask === "uv"
              ? "To what reading must the voltmeter be brought for the lamp to glow normally?"
              : `With the voltmeter set so that the lamp glows normally, the ammeter reads $${c.i}\\ \\mathrm{A}$. What is the lamp's rated power?`
          }`,
          `额定电压为 $${c.ue}\\ \\mathrm{V}$ 的小灯泡接在 $${c.u}\\ \\mathrm{V}$ 的电源上，电压表用 $0\\text{～}3\\ \\mathrm{V}$ 量程接在滑动变阻器两端。${
            c.ask === "uv"
              ? "要使灯泡正常发光，应调节滑片使电压表示数为多少？"
              : `调节滑片使灯泡正常发光时，电流表示数为 $${c.i}\\ \\mathrm{A}$。小灯泡的额定功率是多少？`
          }`,
        ),
        answer,
        unit,
        mistakes,
        solution: withCheck(
          t(
            `The lamp has $${c.ue}\\ \\mathrm{V}$ when the rheostat has $${c.u} - ${c.ue} = ${show(Uv)}\\ \\mathrm{V}$.${c.ask === "p" ? ` Then $P_e = U_e I = ${c.ue} \\times ${c.i} = ${show(P)}\\ \\mathrm{W}$.` : ""} So the answer is $${qty(answer, unit)}$.`,
            `变阻器两端电压为 $${c.u} - ${c.ue} = ${show(Uv)}\\ \\mathrm{V}$ 时，灯泡两端为 $${c.ue}\\ \\mathrm{V}$。${c.ask === "p" ? `这时 $P_e = U_e I = ${c.ue} \\times ${c.i} = ${show(P)}\\ \\mathrm{W}$。` : ""}所以答案是 $${qty(answer, unit)}$。`,
          ),
          t(
            `$${show(Uv)} + ${c.ue} = ${c.u}\\ \\mathrm{V}$, and $${show(Uv)}\\ \\mathrm{V}$ is within the $3\\ \\mathrm{V}$ range. ✓`,
            `$${show(Uv)} + ${c.ue} = ${c.u}\\ \\mathrm{V}$，且 $${show(Uv)}\\ \\mathrm{V}$ 不超过 $3\\ \\mathrm{V}$ 量程。✓`,
          ),
        ),
      }),
      figure: lampAcrossRheostatFigure,
    };
  },
};

/** specialLampPowerMeasurementsMiddle is the topic of measuring a lamp's rated power with one kind of meter. */
export const specialLampPowerMeasurementsMiddle: TopicDef = {
  id: "special-lamp-power-measurements-middle",
  title: t("Measuring a Lamp's Power in Special Ways", "特殊方法测小灯泡的额定功率"),
  summary: t(
    "Measure a lamp's rated power with voltmeters and a known resistor, with ammeters and a known resistor, or with the voltmeter across the rheostat.",
    "用电压表和定值电阻、用电流表和定值电阻、或把电压表接在变阻器两端，测小灯泡的额定功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["measuring-lamp-power-middle", "special-resistance-measurements-middle"],
  encompasses: [],
  intro: t(
    `Measuring a lamp's rated power has one rule above all: put the lamp at its rated voltage first, then find its current. With both meters this is easy. With only one, a known resistor stands in for the other, as in measuring resistance.

The difference is the first step. Before reading anything, the lamp must be brought to its rated voltage, and with a voltmeter on the wrong part, or no voltmeter at all, working out what that means for the meter you do have is the whole skill.`,
    `测小灯泡的额定功率有一条首要原则：先使灯泡两端为额定电压，再求它的电流。两个电表都有时这很容易；只有一个时，像测电阻那样用已知的定值电阻代替另一个电表。

不同之处在第一步。读数之前必须使灯泡两端为额定电压；电压表接在别处或者根本没有电压表时，弄清楚手中的电表应调到什么示数，就是这项本领的全部。`,
  ),
  knowledgePoints: [lampVoltmeter, lampAmmeter, lampAcrossRheostat],
};

// Current through the body

const bodyCases: readonly { readonly u: number; readonly r: number; readonly ask: "i" | "r" }[] = [
  { u: 220, r: 2, ask: "i" },
  { u: 36, r: 2, ask: "i" },
  { u: 220, r: 1, ask: "i" },
  { u: 220, r: 100, ask: "i" },
  { u: 12, r: 1, ask: "i" },
  { u: 220, r: 0.8, ask: "i" },
  { u: 220, r: 4, ask: "r" },
  { u: 36, r: 1.2, ask: "r" },
  { u: 220, r: 10, ask: "r" },
  { u: 380, r: 2, ask: "i" },
  { u: 220, r: 5, ask: "r" },
  { u: 24, r: 0.8, ask: "r" },
];

const bodyCurrent: KnowledgePointDef = {
  id: "current-through-the-body",
  title: t("The current through the body", "通过人体的电流"),
  explanation: t(
    `What harms a person is the **current** through the body, $I = \\dfrac{U}{R_{\\text{body}}}$. Dry skin may give a body resistance of a few thousand ohms; wet skin far less.
- About $1\\ \\mathrm{mA}$ can be felt; above about $10\\ \\mathrm{mA}$ the hand may not let go; around $30\\ \\mathrm{mA}$ and more is dangerous.
- On $220\\ \\mathrm{V}$ with $2\\ \\mathrm{k\\Omega}$: $I = \\dfrac{220}{2000} = 0.11\\ \\mathrm{A} = 110\\ \\mathrm{mA}$, deadly. That is why only voltages **not above 36 V** count as safe.

> **Watch out.** Turn kilohms into ohms, or keep volts over kilohms to get milliamps: $\\dfrac{\\mathrm{V}}{\\mathrm{k\\Omega}} = \\mathrm{mA}$.`,
    `对人造成伤害的是通过人体的**电流** $I = \\dfrac{U}{R_{\\text{人}}}$。皮肤干燥时人体电阻约几千欧，潮湿时小得多。
- 约 $1\\ \\mathrm{mA}$ 就有感觉；超过约 $10\\ \\mathrm{mA}$ 手可能摆脱不了；约 $30\\ \\mathrm{mA}$ 以上就有危险。
- $220\\ \\mathrm{V}$、$2\\ \\mathrm{k\\Omega}$ 时：$I = \\dfrac{220}{2000} = 0.11\\ \\mathrm{A} = 110\\ \\mathrm{mA}$，足以致命。所以只有**不高于 36 V** 的电压才算安全电压。

> **注意。** 千欧要化成欧；或者伏特除以千欧，得到的是毫安：$\\dfrac{\\mathrm{V}}{\\mathrm{k\\Omega}} = \\mathrm{mA}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(bodyCases);
    const U = n(c.u);
    const R = n(c.r);
    const I = U.div(R);
    if (c.ask === "i") {
      return quantityProblem({
        prompt: t(
          `A person with a body resistance of $${c.r}\\ \\mathrm{k\\Omega}$ touches a voltage of $${c.u}\\ \\mathrm{V}$. What current passes through the body, in milliamperes?`,
          `人体电阻为 $${c.r}\\ \\mathrm{k\\Omega}$ 的人接触到 $${c.u}\\ \\mathrm{V}$ 的电压，通过人体的电流是多少毫安？`,
        ),
        answer: I,
        unit: "mA",
        mistakes: [
          { value: I.div(n(1000)), why: t("That is in amperes; the question wants milliamperes.", "那是以安为单位的数值，题目要求毫安。") },
          { value: I.mul(n(1000)), why: t("Volts over kilohms already gives milliamperes.", "伏特除以千欧得到的已经是毫安。") },
        ],
        solution: withCheck(
          t(
            `$I = \\dfrac{U}{R} = \\dfrac{${c.u}\\ \\mathrm{V}}{${show(R.mul(n(1000)))}\\ \\Omega} = ${show(I.div(n(1000)))}\\ \\mathrm{A} = ${qty(I, "mA")}$, ${I.cmp(n(30)) >= 0 ? "dangerous" : I.cmp(n(10)) >= 0 ? "enough to stop the hand letting go" : "felt but not dangerous"}.`,
            `$I = \\dfrac{U}{R} = \\dfrac{${c.u}\\ \\mathrm{V}}{${show(R.mul(n(1000)))}\\ \\Omega} = ${show(I.div(n(1000)))}\\ \\mathrm{A} = ${qty(I, "mA")}$，${I.cmp(n(30)) >= 0 ? "有危险" : I.cmp(n(10)) >= 0 ? "可能使手摆脱不了" : "有感觉但不危险"}。`,
          ),
          t(
            `$${show(I.div(n(1000)))}\\ \\mathrm{A} \\times ${show(R.mul(n(1000)))}\\ \\Omega = ${c.u}\\ \\mathrm{V}$. ✓`,
            `$${show(I.div(n(1000)))}\\ \\mathrm{A} \\times ${show(R.mul(n(1000)))}\\ \\Omega = ${c.u}\\ \\mathrm{V}$。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `When a person touches $${c.u}\\ \\mathrm{V}$, a current of $${show(I)}\\ \\mathrm{mA}$ passes through the body. What is the body's resistance, in kilohms?`,
        `某人接触 $${c.u}\\ \\mathrm{V}$ 的电压时，通过人体的电流为 $${show(I)}\\ \\mathrm{mA}$。人体电阻是多少千欧？`,
      ),
      answer: R,
      unit: "kΩ",
      mistakes: [
        { value: R.mul(n(1000)), why: t("That is in ohms; the question wants kilohms.", "那是以欧为单位的数值，题目要求千欧。") },
        { value: R.div(n(1000)), why: t("Volts over milliamperes gives kilohms.", "伏特除以毫安得到的是千欧。") },
      ],
      solution: withCheck(
        t(
          `$R = \\dfrac{U}{I} = \\dfrac{${c.u}\\ \\mathrm{V}}{${show(I.div(n(1000)))}\\ \\mathrm{A}} = ${show(R.mul(n(1000)))}\\ \\Omega = ${qty(R, "kΩ")}$.`,
          `$R = \\dfrac{U}{I} = \\dfrac{${c.u}\\ \\mathrm{V}}{${show(I.div(n(1000)))}\\ \\mathrm{A}} = ${show(R.mul(n(1000)))}\\ \\Omega = ${qty(R, "kΩ")}$。`,
        ),
        t(
          `$\\dfrac{${c.u}\\ \\mathrm{V}}{${show(R)}\\ \\mathrm{k\\Omega}} = ${show(I)}\\ \\mathrm{mA}$. ✓`,
          `$\\dfrac{${c.u}\\ \\mathrm{V}}{${show(R)}\\ \\mathrm{k\\Omega}} = ${show(I)}\\ \\mathrm{mA}$。✓`,
        ),
      ),
    });
  },
};

const penCases: readonly { readonly rp: string; readonly rb: string; readonly ask: "i" | "u" }[] = [
  { rp: "1", rb: "0.1", ask: "i" },
  { rp: "2", rb: "0.2", ask: "i" },
  { rp: "1.1", rb: "0", ask: "i" },
  { rp: "0.5", rb: "0.05", ask: "u" },
  { rp: "1", rb: "0.1", ask: "u" },
  { rp: "1.9", rb: "0.1", ask: "u" },
  { rp: "0.88", rb: "0", ask: "i" },
  { rp: "1.5", rb: "0.1", ask: "u" },
  { rp: "4.4", rb: "0", ask: "i" },
  { rp: "0.9", rb: "0.2", ask: "i" },
  { rp: "2.1", rb: "0.1", ask: "u" },
  { rp: "0.4", rb: "0.04", ask: "u" },
];

const testPen: KnowledgePointDef = {
  id: "the-test-pens-resistor",
  title: t("The test pen's large resistor", "试电笔中的高值电阻"),
  explanation: t(
    `A test pen touched to the live wire sends a current through the pen, the hand and the body to the ground. The pen holds a resistor of about a **megohm**, in series with the body, so the current is tiny:
$$I = \\dfrac{U}{R_{\\text{pen}} + R_{\\text{body}}} = \\dfrac{220\\ \\mathrm{V}}{1.1 \\times 10^{6}\\ \\Omega} = 2 \\times 10^{-4}\\ \\mathrm{A} = 0.2\\ \\mathrm{mA}.$$
Almost all the $220\\ \\mathrm{V}$ falls across the pen's resistor; the body has only a small share.

> **Watch out.** $1\\ \\mathrm{M\\Omega} = 10^{6}\\ \\Omega$ and $1\\ \\mathrm{mA} = 10^{-3}\\ \\mathrm{A}$; keep the powers of ten straight.`,
    `用试电笔接触火线时，电流经笔、手、人体流入大地。笔内有一个约**兆欧**级的电阻与人体串联，所以电流很小：
$$I = \\dfrac{U}{R_{\\text{笔}} + R_{\\text{人}}} = \\dfrac{220\\ \\mathrm{V}}{1.1 \\times 10^{6}\\ \\Omega} = 2 \\times 10^{-4}\\ \\mathrm{A} = 0.2\\ \\mathrm{mA}$$
$220\\ \\mathrm{V}$ 几乎全部加在笔内电阻上，人体分得的电压很小。

> **注意。** $1\\ \\mathrm{M\\Omega} = 10^{6}\\ \\Omega$，$1\\ \\mathrm{mA} = 10^{-3}\\ \\mathrm{A}$，换算时幂次不要弄错。`,
  ),
  generate(rng) {
    const c = rng.cycle(penCases);
    const Rp = n(c.rp);
    const Rb = n(c.rb);
    const total = Rp.add(Rb);
    const ImA = n(220).div(total.mul(n(1000)));
    const Ub = ImA.div(n(1000)).mul(Rb.mul(n(1000000)));
    const Up = n(220).sub(Ub);
    const bodyEn = c.rb === "0" ? "Neglect the body's resistance." : `The body's resistance is $${c.rb}\\ \\mathrm{M\\Omega}$.`;
    const bodyZh = c.rb === "0" ? "人体电阻忽略不计。" : `人体电阻为 $${c.rb}\\ \\mathrm{M\\Omega}$。`;
    if (c.ask === "i") {
      return quantityProblem({
        prompt: t(
          `A test pen with a $${c.rp}\\ \\mathrm{M\\Omega}$ resistor touches a $220\\ \\mathrm{V}$ live wire. ${bodyEn} What current passes through the person, in milliamperes?`,
          `内有 $${c.rp}\\ \\mathrm{M\\Omega}$ 电阻的试电笔接触 $220\\ \\mathrm{V}$ 的火线。${bodyZh}通过人体的电流是多少毫安？`,
        ),
        answer: ImA,
        unit: "mA",
        mistakes: [
          {
            value: n(220).div(total),
            why: t("Megohms are 10⁶ Ω: volts over megohms gives microamperes.", "兆欧是 10⁶ Ω：伏特除以兆欧得到的是微安。"),
          },
          {
            value: ImA.div(n(1000)),
            why: t("That is in amperes; the question wants milliamperes.", "那是以安为单位的数值，题目要求毫安。"),
          },
        ],
        solution: withCheck(
          t(
            `$I = \\dfrac{220}{${show(total.mul(n(1000000)))}} = ${show(ImA.div(n(1000)))}\\ \\mathrm{A} = ${qty(ImA, "mA")}$, far below the dangerous $30\\ \\mathrm{mA}$.`,
            `$I = \\dfrac{220}{${show(total.mul(n(1000000)))}} = ${show(ImA.div(n(1000)))}\\ \\mathrm{A} = ${qty(ImA, "mA")}$，远小于危险的 $30\\ \\mathrm{mA}$。`,
          ),
          t(
            `$${show(ImA.div(n(1000)))} \\times ${show(total.mul(n(1000000)))} = 220\\ \\mathrm{V}$. ✓`,
            `$${show(ImA.div(n(1000)))} \\times ${show(total.mul(n(1000000)))} = 220\\ \\mathrm{V}$。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `A test pen with a $${c.rp}\\ \\mathrm{M\\Omega}$ resistor touches a $220\\ \\mathrm{V}$ live wire. ${bodyEn} What voltage falls across the pen's resistor?`,
        `内有 $${c.rp}\\ \\mathrm{M\\Omega}$ 电阻的试电笔接触 $220\\ \\mathrm{V}$ 的火线。${bodyZh}笔内电阻两端的电压是多少？`,
      ),
      answer: Up,
      unit: "V",
      mistakes: [
        { value: Ub, why: t("That is the body's share.", "那是人体分得的电压。") },
        { value: n(110), why: t("The voltage is shared as the resistances, not equally.", "电压按电阻分配，不是平分。") },
        { value: ImA, why: t("That number is the current in milliamperes.", "那个数是以毫安为单位的电流。") },
      ],
      solution: withCheck(
        t(
          `$I = \\dfrac{220}{${show(total.mul(n(1000000)))}} = ${show(ImA.div(n(1000)))}\\ \\mathrm{A}$, so the pen's resistor has $U = IR = ${show(ImA.div(n(1000)))} \\times ${show(Rp.mul(n(1000000)))} = ${qty(Up, "V")}$.`,
          `$I = \\dfrac{220}{${show(total.mul(n(1000000)))}} = ${show(ImA.div(n(1000)))}\\ \\mathrm{A}$，笔内电阻两端 $U = IR = ${show(ImA.div(n(1000)))} \\times ${show(Rp.mul(n(1000000)))} = ${qty(Up, "V")}$。`,
        ),
        t(
          `The body has $220 - ${show(Up)} = ${show(Ub)}\\ \\mathrm{V}$, within the safe $36\\ \\mathrm{V}$. ✓`,
          `人体分得 $220 - ${show(Up)} = ${show(Ub)}\\ \\mathrm{V}$，不超过安全电压 $36\\ \\mathrm{V}$。✓`,
        ),
      ),
    });
  },
};

const leakCases: readonly { readonly live: string; readonly r: number; readonly ask: "leak" | "neutral" }[] = [
  { live: "5", r: 2, ask: "leak" },
  { live: "5", r: 2, ask: "neutral" },
  { live: "3", r: 4, ask: "leak" },
  { live: "3", r: 4, ask: "neutral" },
  { live: "8", r: 1, ask: "leak" },
  { live: "8", r: 1, ask: "neutral" },
  { live: "2", r: 11, ask: "leak" },
  { live: "2", r: 11, ask: "neutral" },
  { live: "10", r: 5, ask: "leak" },
  { live: "4", r: 2.2, ask: "neutral" },
  { live: "6", r: 22, ask: "leak" },
  { live: "6", r: 0.88, ask: "neutral" },
];

const leakage: KnowledgePointDef = {
  id: "residual-current-and-the-leakage-protector",
  title: t("Leakage current and the leakage protector", "漏电电流与漏电保护器"),
  explanation: t(
    `Normally the current in the live wire returns through the neutral wire, so the two are equal. If a person touches the live wire, some current leaks through the body to the ground, and
$$I_{\\text{leak}} = I_{\\text{live}} - I_{\\text{neutral}} = \\dfrac{U}{R_{\\text{body}}}.$$
A leakage protector compares the two currents and cuts the circuit when the difference reaches about $30\\ \\mathrm{mA}$.

> **Watch out.** An air switch or fuse reacts to a **large** current; a leakage protector reacts to a **difference** between live and neutral, however small the total.`,
    `正常时火线中的电流经零线流回，两者相等。人接触火线时，有一部分电流经人体流入大地，
$$I_{\\text{漏}} = I_{\\text{火}} - I_{\\text{零}} = \\dfrac{U}{R_{\\text{人}}}$$
漏电保护器比较两线中的电流，差值达到约 $30\\ \\mathrm{mA}$ 时切断电路。

> **注意。** 空气开关、保险丝对**过大**的电流起作用；漏电保护器对火线与零线电流的**差值**起作用，总电流再小也会动作。`,
  ),
  generate(rng) {
    const c = rng.cycle(leakCases);
    const live = n(c.live);
    const leak = n(220).div(n(c.r));
    const neutral = live.sub(leak.div(n(1000)));
    const trips = leak.cmp(n(30)) >= 0;
    if (c.ask === "leak") {
      return quantityProblem({
        prompt: t(
          `The live wire of a household circuit carries $${c.live}\\ \\mathrm{A}$ when a person with a body resistance of $${c.r}\\ \\mathrm{k\\Omega}$ touches it while standing on the ground. What is the difference between the live and neutral currents, in milliamperes?`,
          `家庭电路火线中的电流为 $${c.live}\\ \\mathrm{A}$ 时，站在地上、人体电阻为 $${c.r}\\ \\mathrm{k\\Omega}$ 的人接触了火线。火线与零线中的电流相差多少毫安？`,
        ),
        answer: leak,
        unit: "mA",
        mistakes: [
          { value: live.mul(n(1000)), why: t("The difference is only what leaks through the person.", "差值只是经人体漏走的电流。") },
          { value: leak.div(n(1000)), why: t("Volts over kilohms gives milliamperes.", "伏特除以千欧得到的是毫安。") },
        ],
        solution: withCheck(
          t(
            `The difference is the current through the person: $\\dfrac{220\\ \\mathrm{V}}{${c.r}\\ \\mathrm{k\\Omega}} = ${qty(leak, "mA")}$. ${trips ? "It reaches 30 mA, so a leakage protector cuts the circuit." : "It is below 30 mA, so a 30 mA leakage protector would not trip; the person should still be pulled free."}`,
            `差值就是通过人体的电流：$\\dfrac{220\\ \\mathrm{V}}{${c.r}\\ \\mathrm{k\\Omega}} = ${qty(leak, "mA")}$。${trips ? "它达到 30 mA，漏电保护器会切断电路。" : "它小于 30 mA，30 mA 的漏电保护器不会动作，仍要设法使人脱离电源。"}`,
          ),
          t(
            `It does not depend on the $${c.live}\\ \\mathrm{A}$ the appliances draw. ✓`,
            `它与用电器的 $${c.live}\\ \\mathrm{A}$ 电流无关。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `The live wire of a household circuit carries $${c.live}\\ \\mathrm{A}$ when a person with a body resistance of $${c.r}\\ \\mathrm{k\\Omega}$ touches it while standing on the ground. What current then returns through the neutral wire?`,
        `家庭电路火线中的电流为 $${c.live}\\ \\mathrm{A}$ 时，站在地上、人体电阻为 $${c.r}\\ \\mathrm{k\\Omega}$ 的人接触了火线。这时零线中的电流是多少？`,
      ),
      answer: neutral,
      unit: "A",
      mistakes: [
        {
          value: live.add(leak.div(n(1000))),
          why: t("The leaked current goes to the ground, not back through the neutral.", "漏电电流流入大地，不经零线流回。"),
        },
        { value: live.sub(leak), why: t("The leak is in milliamperes; turn it into amperes.", "漏电电流以毫安计，要化成安。") },
      ],
      solution: withCheck(
        t(
          `The person carries $\\dfrac{220\\ \\mathrm{V}}{${c.r}\\ \\mathrm{k\\Omega}} = ${show(leak)}\\ \\mathrm{mA} = ${show(leak.div(n(1000)))}\\ \\mathrm{A}$ to the ground, so the neutral carries $${c.live} - ${show(leak.div(n(1000)))} = ${qty(neutral, "A")}$.`,
          `人体中有 $\\dfrac{220\\ \\mathrm{V}}{${c.r}\\ \\mathrm{k\\Omega}} = ${show(leak)}\\ \\mathrm{mA} = ${show(leak.div(n(1000)))}\\ \\mathrm{A}$ 流入大地，所以零线中电流为 $${c.live} - ${show(leak.div(n(1000)))} = ${qty(neutral, "A")}$。`,
        ),
        t(
          `$${show(neutral)} + ${show(leak.div(n(1000)))} = ${c.live}\\ \\mathrm{A}$, the live current. ✓`,
          `$${show(neutral)} + ${show(leak.div(n(1000)))} = ${c.live}\\ \\mathrm{A}$，等于火线电流。✓`,
        ),
      ),
    });
  },
};

/** currentThroughTheBodyMiddle is the topic of the current through a person and the devices that limit it. */
export const currentThroughTheBodyMiddle: TopicDef = {
  id: "current-through-the-body-middle",
  title: t("Current Through the Body", "通过人体的电流"),
  summary: t(
    "Work out the current through a person from the voltage and the body's resistance, why a test pen's large resistor keeps it tiny, and the leakage current a leakage protector detects.",
    "由电压和人体电阻求通过人体的电流，理解试电笔中的高值电阻为何使电流很小，求漏电保护器检测的漏电电流。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["household-electricity-middle"],
  encompasses: [],
  intro: t(
    `Electricity harms people by the current it drives through them, and Ohm's law tells how large that is. The same 220 volts that kill through wet skin are harmless through a test pen, because the pen holds a resistor of a million ohms.

The household's last defence works on the same numbers. A leakage protector compares the current going out on the live wire with the current coming back on the neutral; a few tens of milliamperes missing means someone may be carrying them to the ground.`,
    `电对人的伤害来自通过人体的电流，欧姆定律告诉我们它有多大。经过潮湿皮肤足以致命的 220 V 电压，通过试电笔却无害，因为笔内有一个上百万欧的电阻。

家庭电路的最后一道防线也基于同样的数字：漏电保护器比较火线流出的电流和零线流回的电流，少了几十毫安，就可能有人正把它们导入大地。`,
  ),
  knowledgePoints: [bodyCurrent, testPen, leakage],
};

// Electromagnets with springs, scales and friction

type Spring = "longer" | "shorter" | "same";
const springCategories: Record<Spring, Category> = {
  longer: {
    name: t("The spring gets longer", "弹簧变长"),
    not: t(
      "Here the pull down does not grow: the force is a push, or it shrinks, or it does not change.",
      "这里向下的拉力没有变大：力是斥力，或在变小，或没有变化。",
    ),
  },
  shorter: {
    name: t("The spring gets shorter", "弹簧变短"),
    not: t(
      "Here the hanging body is not pushed up more, nor pulled down less.",
      "这里悬挂的物体受到的向上斥力没有变大，向下的吸引力也没有变小。",
    ),
  },
  same: {
    name: t("The spring's length does not change", "弹簧长度不变"),
    not: t("Here the magnetic force on the hanging body changes.", "这里悬挂物体受到的磁力发生了变化。"),
  },
};
const springCases: readonly Case<Spring>[] = [
  {
    q: t(
      "An iron block hangs on a spring above an electromagnet. The slider is moved so that the current increases.",
      "电磁铁上方用弹簧挂着一个铁块。移动滑片使电流变大。",
    ),
    k: "longer",
    reason: t("Iron is always attracted; a larger current pulls it down **harder**.", "铁块总是被吸引，电流变大，吸引力**变大**。"),
  },
  {
    q: t(
      "An iron block hangs on a spring above an electromagnet. The slider is moved so that the current decreases.",
      "电磁铁上方用弹簧挂着一个铁块。移动滑片使电流变小。",
    ),
    k: "shorter",
    reason: t(
      "A smaller current attracts the iron **less**, so the spring is stretched less.",
      "电流变小，对铁块的吸引力**变小**，弹簧伸长量变小。",
    ),
  },
  {
    q: t(
      "A bar magnet hangs, N pole down, on a spring above an electromagnet whose top is an N pole. The current increases.",
      "电磁铁上端为 N 极，上方用弹簧挂着一个 N 极向下的条形磁体。电流变大。",
    ),
    k: "shorter",
    reason: t(
      "Like poles **repel**; a stronger electromagnet pushes the magnet up harder.",
      "同名磁极**相互排斥**，电磁铁变强，向上的斥力变大。",
    ),
  },
  {
    q: t(
      "A bar magnet hangs, S pole down, on a spring above an electromagnet whose top is an N pole. The current increases.",
      "电磁铁上端为 N 极，上方用弹簧挂着一个 S 极向下的条形磁体。电流变大。",
    ),
    k: "longer",
    reason: t(
      "Unlike poles **attract**; a stronger electromagnet pulls down harder.",
      "异名磁极**相互吸引**，电磁铁变强，向下的吸引力变大。",
    ),
  },
  {
    q: t(
      "A bar magnet hangs, N pole down, above an electromagnet whose top is an S pole. The current is reversed, keeping its size.",
      "电磁铁上端为 S 极，上方挂着一个 N 极向下的条形磁体。电流大小不变、方向反向。",
    ),
    k: "shorter",
    reason: t(
      "Reversing the current makes the top an **N pole**: attraction turns to repulsion.",
      "电流反向后电磁铁上端变为 **N 极**，吸引变为排斥。",
    ),
  },
  {
    q: t(
      "An iron block hangs above an electromagnet. The current is reversed, keeping its size.",
      "电磁铁上方挂着一个铁块。电流大小不变、方向反向。",
    ),
    k: "same",
    reason: t("Iron is attracted by either pole, as strongly: **no change**.", "铁块被任一磁极同样大小地吸引：**不变**。"),
  },
  {
    q: t(
      "An iron block hangs above an electromagnet. The iron core is pulled out of the coil.",
      "电磁铁上方挂着一个铁块。把铁芯从线圈中抽出。",
    ),
    k: "shorter",
    reason: t(
      "Without its core the electromagnet is much **weaker**; the pull on the iron falls.",
      "没有铁芯，电磁铁磁性大大**减弱**，对铁块的吸引力变小。",
    ),
  },
  {
    q: t(
      "An iron block hangs above an electromagnet. A switch puts more turns of the coil into the circuit, the current staying the same.",
      "电磁铁上方挂着一个铁块。用开关使接入电路的线圈匝数增多，电流不变。",
    ),
    k: "longer",
    reason: t(
      "More turns at the same current: a **stronger** electromagnet, a harder pull.",
      "电流不变、匝数增多，电磁铁磁性**增强**，吸引力变大。",
    ),
  },
  {
    q: t("A copper block hangs on a spring above an electromagnet. The current increases.", "电磁铁上方用弹簧挂着一个铜块。电流变大。"),
    k: "same",
    reason: t("Copper is **not attracted** by magnets.", "铜**不能被磁体吸引**。"),
  },
  {
    q: t(
      "A bar magnet hangs, N pole down, above an electromagnet whose top is an N pole. The switch is opened.",
      "电磁铁上端为 N 极，上方挂着一个 N 极向下的条形磁体。断开开关。",
    ),
    k: "longer",
    reason: t("The repulsion **disappears**, so the spring takes the whole weight again.", "斥力**消失**，弹簧重新承担全部重力。"),
  },
  {
    q: t(
      "A bar magnet hangs, S pole down, above an electromagnet whose top is an N pole. The switch is opened.",
      "电磁铁上端为 N 极，上方挂着一个 S 极向下的条形磁体。断开开关。",
    ),
    k: "shorter",
    reason: t("The attraction **disappears**; only the weight stretches the spring.", "吸引力**消失**，只有重力拉伸弹簧。"),
  },
  {
    q: t(
      "A bar magnet hangs, S pole down, above an electromagnet whose top is an S pole. A resistor is added in series.",
      "电磁铁上端为 S 极，上方挂着一个 S 极向下的条形磁体。在电路中再串联一个电阻。",
    ),
    k: "longer",
    reason: t("The current falls, so the **repulsion weakens**: the spring stretches more.", "电流变小，**斥力减小**，弹簧伸长量变大。"),
  },
];

const springAbove = sortKP(
  "spring-above-an-electromagnet",
  t("A spring above an electromagnet", "电磁铁上方的弹簧"),
  t(
    `A body hangs on a spring above an electromagnet. The spring holds its weight plus or minus the magnetic force:
- **iron**, or a magnet with its **unlike** pole down, is **attracted**: a stronger electromagnet makes the spring **longer**;
- a magnet with its **like** pole down is **repelled**: a stronger electromagnet makes it **shorter**;
- copper or aluminium feels nothing.

The electromagnet gets **stronger** with a larger current, more turns, or an iron core; reversing the current swaps its poles.

> **Watch out.** Reversing the current changes nothing for iron, but turns attraction into repulsion for a magnet.`,
    `电磁铁上方用弹簧挂着一个物体，弹簧承受的力等于重力加上或减去磁力：
- **铁块**或**异名**磁极朝下的磁体被**吸引**：电磁铁变强，弹簧**变长**；
- **同名**磁极朝下的磁体被**排斥**：电磁铁变强，弹簧**变短**；
- 铜、铝等不受磁力。

电流越大、匝数越多、有铁芯，电磁铁磁性越**强**；电流反向，磁极对调。

> **注意。** 电流反向对铁块没有影响，对磁体却会使吸引变为排斥。`,
  ),
  springCategories,
  springCases,
  t(
    "Decide attraction or repulsion first, then whether the electromagnet gets stronger or weaker.",
    "先判断是吸引还是排斥，再判断电磁铁变强还是变弱。",
  ),
);

type Friction = "toward" | "away" | "none";
const frictionCategories: Record<Friction, Category> = {
  toward: {
    name: t("Toward the electromagnet", "指向电磁铁"),
    not: t("Here the body is not pushed away from the electromagnet.", "这里物体没有被电磁铁推开的趋势。"),
  },
  away: {
    name: t("Away from the electromagnet", "背离电磁铁"),
    not: t("Here the body is not pulled toward the electromagnet.", "这里物体没有被电磁铁吸过去的趋势。"),
  },
  none: {
    name: t("No friction", "不受摩擦力"),
    not: t("Here a magnetic force acts along the table.", "这里有沿桌面的磁力。"),
  },
};
const frictionCases: readonly Case<Friction>[] = [
  {
    q: t(
      "An iron block rests on a table near the end of an electromagnet, which is switched on; the block does not move.",
      "电磁铁一端旁的桌面上静止着一个铁块，电磁铁通电后铁块仍静止。",
    ),
    k: "away",
    reason: t(
      "The block is **pulled toward** the electromagnet, so friction holds it back, **away** from it.",
      "铁块受到**指向**电磁铁的吸引力，摩擦力与之相反，**背离**电磁铁。",
    ),
  },
  {
    q: t(
      "A bar magnet rests on a table, its N pole facing the electromagnet's N pole; the magnet stays still.",
      "桌面上静止的条形磁体 N 极正对电磁铁的 N 极，磁体保持静止。",
    ),
    k: "toward",
    reason: t(
      "Like poles **push** the magnet away, so friction points **toward** the electromagnet.",
      "同名磁极把磁体**推开**，摩擦力**指向**电磁铁。",
    ),
  },
  {
    q: t(
      "A bar magnet rests on a table, its S pole facing the electromagnet's N pole; the magnet stays still.",
      "桌面上静止的条形磁体 S 极正对电磁铁的 N 极，磁体保持静止。",
    ),
    k: "away",
    reason: t("Unlike poles **pull** it closer, so friction points **away**.", "异名磁极把它**吸过去**，摩擦力**背离**电磁铁。"),
  },
  {
    q: t("An iron block rests on a table near an electromagnet whose switch is open.", "电磁铁开关断开，旁边桌面上静止着一个铁块。"),
    k: "none",
    reason: t(
      "No current, no magnetism: nothing pulls along the table, **no friction**.",
      "没有电流就没有磁性，沿桌面不受力，**不受摩擦力**。",
    ),
  },
  {
    q: t("An aluminium block rests on a table near a switched-on electromagnet.", "通电的电磁铁旁的桌面上静止着一个铝块。"),
    k: "none",
    reason: t("Aluminium is **not attracted**, so there is no friction.", "铝**不被吸引**，不受摩擦力。"),
  },
  {
    q: t(
      "A bar magnet's N pole faces the electromagnet's S pole; the current is reversed and the magnet stays still.",
      "条形磁体 N 极正对电磁铁的 S 极；把电流反向后，磁体仍静止。",
    ),
    k: "toward",
    reason: t(
      "Reversed, the electromagnet's end becomes **N**: the magnet is pushed away, friction **toward**.",
      "电流反向后电磁铁这端变为 **N 极**，磁体被推开，摩擦力**指向**电磁铁。",
    ),
  },
  {
    q: t(
      "A bar magnet's S pole faces the electromagnet's S pole; the magnet stays still.",
      "条形磁体 S 极正对电磁铁的 S 极，磁体保持静止。",
    ),
    k: "toward",
    reason: t("Like poles **repel**: friction points **toward** the electromagnet.", "同名磁极**相互排斥**，摩擦力**指向**电磁铁。"),
  },
  {
    q: t(
      "An iron block rests near an electromagnet whose current is reversed; the block stays still.",
      "电磁铁的电流反向后，旁边的铁块仍静止。",
    ),
    k: "away",
    reason: t("Iron is attracted by either pole: friction still points **away**.", "铁块被任一磁极吸引，摩擦力仍**背离**电磁铁。"),
  },
  {
    q: t(
      "A bar magnet lies across the electromagnet's axis, at equal distances from its poles, so the pulls balance; it stays still.",
      "条形磁体横放在电磁铁两极的中垂线上，受到的磁力沿桌面平衡，磁体静止。",
    ),
    k: "none",
    reason: t("No net force along the table, **no friction**.", "沿桌面方向合力为零，**不受摩擦力**。"),
  },
  {
    q: t(
      "A small iron trolley on the table, held by friction, sits beside a switched-on electromagnet's end.",
      "桌面上一辆靠摩擦力静止的小铁车停在通电电磁铁的一端旁。",
    ),
    k: "away",
    reason: t("It is **attracted**, so friction points **away**.", "它被**吸引**，摩擦力**背离**电磁铁。"),
  },
  {
    q: t(
      "A bar magnet's S pole faces the electromagnet's N pole; the switch is then opened and the magnet stays still.",
      "条形磁体 S 极正对电磁铁的 N 极；然后断开开关，磁体静止。",
    ),
    k: "none",
    reason: t("With the current off there is no magnetic force, so **no friction**.", "断电后没有磁力，**不受摩擦力**。"),
  },
  {
    q: t(
      "A bar magnet's N pole faces the electromagnet's S pole; a larger current is passed and the magnet still stays put.",
      "条形磁体 N 极正对电磁铁的 S 极；电流增大后磁体仍静止。",
    ),
    k: "away",
    reason: t(
      "Unlike poles attract, now more strongly: friction **away**, and larger.",
      "异名磁极相互吸引，吸引力更大：摩擦力**背离**电磁铁，且变大。",
    ),
  },
];

const frictionNear = sortKP(
  "friction-on-a-body-near-an-electromagnet",
  t("Friction on a body near an electromagnet", "电磁铁旁物体受到的摩擦力"),
  t(
    `A body at rest on a table beside an electromagnet is in balance: the static friction is **equal and opposite** to the magnetic force along the table.
- **Attracted** (iron, or unlike poles): the magnetic force points toward the electromagnet, so friction points **away** from it.
- **Repelled** (like poles): friction points **toward** it.
- No magnetic force (switch open, copper or aluminium): **no friction**.

A stronger electromagnet makes the friction larger, as long as the body stays put.

> **Watch out.** Static friction opposes the **tendency** to move, not the motion, and its size equals the magnetic force, not $\\mu N$.`,
    `电磁铁旁静止在桌面上的物体处于平衡，静摩擦力与沿桌面的磁力**大小相等、方向相反**。
- 被**吸引**（铁块，或异名磁极相对）：磁力指向电磁铁，摩擦力**背离**电磁铁。
- 被**排斥**（同名磁极相对）：摩擦力**指向**电磁铁。
- 不受磁力（开关断开、铜块或铝块）：**不受摩擦力**。

物体保持静止时，电磁铁越强，摩擦力越大。

> **注意。** 静摩擦力阻碍的是相对运动的**趋势**；它的大小等于磁力，不能用滑动摩擦的公式计算。`,
  ),
  frictionCategories,
  frictionCases,
  t("Find the magnetic force along the table; the friction is opposite to it.", "先找出沿桌面的磁力，摩擦力与它方向相反。"),
);

const scaleBank: readonly Situation[] = [
  {
    q: t(
      "An electromagnet stands on an electronic scale; an iron block is fixed above it on a stand not touching the scale. The current increases. How does the scale's reading change?",
      "电磁铁放在电子秤上，上方用不接触秤的支架固定一个铁块。电流变大，电子秤的示数怎样变化？",
    ),
    a: t("It decreases", "变小"),
    wrong: [
      { text: t("It increases", "变大"), why: t("The iron pulls the electromagnet up, not down.", "铁块对电磁铁的力向上，不是向下。") },
      { text: t("It does not change", "不变"), why: t("The magnetic force acts on the electromagnet too.", "磁力同样作用在电磁铁上。") },
    ],
    reason: t(
      "Forces act in pairs: the iron pulls the electromagnet **up** as hard as it is pulled down, so the scale reads **less**.",
      "力的作用是相互的：铁块对电磁铁有向**上**的吸引力，所以电子秤示数**变小**。",
    ),
  },
  {
    q: t(
      "A spring balance holds an iron block above an electromagnet. Which change makes its reading larger?",
      "弹簧测力计吊着铁块悬在电磁铁上方。下列哪项能使测力计示数变大？",
    ),
    a: t("Moving the slider so that the rheostat's resistance falls", "移动滑片使变阻器接入的电阻变小"),
    wrong: [
      { text: t("Pulling out the iron core", "抽出铁芯"), why: t("That weakens the electromagnet.", "那会使电磁铁磁性变弱。") },
      { text: t("Reversing the current", "使电流反向"), why: t("Iron is pulled equally by either pole.", "铁块被任一磁极同样吸引。") },
    ],
    reason: t(
      "Less resistance, **more current**, a stronger pull on the iron: a larger reading.",
      "电阻变小，**电流变大**，对铁块吸引力变大，示数变大。",
    ),
  },
  {
    q: t(
      "A magnet hangs on a spring balance above an electromagnet, and the reading is less than the magnet's weight. What does that show?",
      "电磁铁上方用弹簧测力计挂着一个磁体，测力计示数小于磁体的重力。这说明什么？",
    ),
    a: t("The facing poles are alike and repel", "相对的是同名磁极，相互排斥"),
    wrong: [
      {
        text: t("The facing poles are unlike", "相对的是异名磁极"),
        why: t("Then the reading would be more than the weight.", "那样示数会大于重力。"),
      },
      {
        text: t("The electromagnet has no current", "电磁铁中没有电流"),
        why: t("Then the reading would equal the weight.", "那样示数等于重力。"),
      },
    ],
    reason: t("Something pushes the magnet **up**: like poles **repel**.", "有力把磁体向**上**推：同名磁极**相互排斥**。"),
  },
  {
    q: t(
      "In a circuit with a fixed resistor and a rheostat in series with an electromagnet, a voltmeter is across the rheostat. As the iron above is pulled harder, how does the voltmeter's reading change?",
      "定值电阻、滑动变阻器与电磁铁串联，电压表接在变阻器两端。上方铁块受到的吸引力变大的过程中，电压表示数怎样变化？",
    ),
    a: t("It decreases", "变小"),
    wrong: [
      {
        text: t("It increases", "变大"),
        why: t("A larger current means the rheostat was turned down.", "电流变大说明变阻器的阻值变小了。"),
      },
      {
        text: t("It does not change", "不变"),
        why: t("The rheostat's share of the voltage changes with its resistance.", "变阻器分得的电压随其阻值变化。"),
      },
    ],
    reason: t(
      "A harder pull means a **larger current**, so the rheostat's resistance fell and with it its share of the voltage: the reading **decreases**.",
      "吸引力变大说明**电流变大**，变阻器的阻值变小，分得的电压变小：示数**变小**。",
    ),
  },
  {
    q: t(
      "An iron block hangs on a spring above an electromagnet. To keep the spring's length the same after pulling out the iron core, what must be done?",
      "电磁铁上方用弹簧挂着一个铁块。抽出铁芯后要使弹簧长度不变，应怎样做？",
    ),
    a: t("Increase the current", "增大电流"),
    wrong: [
      { text: t("Decrease the current", "减小电流"), why: t("That would weaken it further.", "那会使磁性更弱。") },
      {
        text: t("Reverse the current", "使电流反向"),
        why: t("Reversing does not change the pull on iron.", "电流反向不改变对铁块的吸引力。"),
      },
    ],
    reason: t("Without the core it is weaker; a **larger current** makes up for it.", "没有铁芯磁性变弱，要用**更大的电流**来弥补。"),
  },
  {
    q: t(
      "A magnet hangs on a spring above an electromagnet, unlike poles facing. As the slider moves, the spring gets shorter. What happened to the current?",
      "电磁铁上方用弹簧挂着一个磁体，异名磁极相对。移动滑片时弹簧变短。电流怎样变化？",
    ),
    a: t("It decreased", "变小了"),
    wrong: [
      { text: t("It increased", "变大了"), why: t("A larger current would pull it down more.", "电流变大会使向下的吸引力变大。") },
      { text: t("It reversed", "反向了"), why: t("The slider does not reverse the current.", "移动滑片不会使电流反向。") },
    ],
    reason: t(
      "Unlike poles attract; a **smaller pull** means a **smaller current**.",
      "异名磁极相互吸引，吸引力**变小**说明电流**变小**。",
    ),
  },
  {
    q: t(
      "A magnetically levitated globe floats below an electromagnet. If it sinks a little, how should the control circuit respond?",
      "磁悬浮地球仪悬浮在电磁铁下方。如果它稍稍下沉，控制电路应怎样调节？",
    ),
    a: t("Increase the electromagnet's current", "增大电磁铁中的电流"),
    wrong: [
      { text: t("Decrease the current", "减小电流"), why: t("It would fall further.", "它会继续下沉。") },
      { text: t("Switch it off", "切断电流"), why: t("It would fall.", "它会掉下来。") },
    ],
    reason: t("The pull up must grow to bring it back: **more current**.", "向上的吸引力要变大才能把它拉回：**增大电流**。"),
  },
  {
    q: t("An electromagnetic crane lifts scrap iron. What lets it drop the load?", "电磁起重机吊起废铁后，怎样把它放下？"),
    a: t("Switching off the current", "切断电流"),
    wrong: [
      { text: t("Reversing the current", "使电流反向"), why: t("Iron is attracted by either pole.", "铁被任一磁极吸引。") },
      { text: t("Increasing the current", "增大电流"), why: t("That holds the load more firmly.", "那会吸得更牢。") },
    ],
    reason: t(
      "An electromagnet's magnetism **disappears with the current**, unlike a permanent magnet's.",
      "电磁铁的磁性**随电流消失**，这是它与永磁体的区别。",
    ),
  },
  {
    q: t(
      "Two electromagnets with the same current, one of 50 turns and one of 100, each hold up a spring with an iron block. Which spring stretches more?",
      "电流相同的两个电磁铁，一个 50 匝、一个 100 匝，上方各用弹簧挂着铁块。哪个弹簧伸长得多？",
    ),
    a: t("The one above 100 turns", "100 匝上方的"),
    wrong: [
      { text: t("The one above 50 turns", "50 匝上方的"), why: t("Fewer turns, weaker magnetism.", "匝数少，磁性弱。") },
      { text: t("They stretch the same", "一样多"), why: t("The number of turns matters.", "匝数会影响磁性强弱。") },
    ],
    reason: t("Same current, **more turns**: the stronger electromagnet pulls harder.", "电流相同，**匝数越多**磁性越强，吸引力越大。"),
  },
  {
    q: t(
      "A magnet hangs above an electromagnet, like poles facing, and the spring is shorter than with no current. The current then doubles. Where is the spring?",
      "电磁铁上方挂着一个磁体，同名磁极相对，弹簧比不通电时短。电流加倍后，弹簧怎样？",
    ),
    a: t("Shorter still", "更短"),
    wrong: [
      { text: t("Longer than before", "比原来长"), why: t("The repulsion grows.", "斥力变大了。") },
      {
        text: t("Back to its length with no current", "恢复到不通电时的长度"),
        why: t("That happens only when the current stops.", "只有断电时才会这样。"),
      },
    ],
    reason: t(
      "Like poles **repel**, and more current repels more: **shorter still**.",
      "同名磁极**相互排斥**，电流越大斥力越大：**更短**。",
    ),
  },
  {
    q: t(
      "A spring balance holds an iron block above an electromagnet in a circuit with a light-dependent resistor, whose resistance falls in brighter light. The light gets brighter. How does the reading change?",
      "弹簧测力计吊着铁块悬在电磁铁上方，电路中串联一个光敏电阻，光照越强其阻值越小。光照变强时，测力计示数怎样变化？",
    ),
    a: t("It increases", "变大"),
    wrong: [
      { text: t("It decreases", "变小"), why: t("The resistance falls, so the current rises.", "电阻变小，电流变大。") },
      { text: t("It does not change", "不变"), why: t("The current changes with the light.", "电流随光照变化。") },
    ],
    reason: t(
      "Brighter light, **less resistance, more current**, a stronger pull: the reading **increases**.",
      "光照变强，**电阻变小、电流变大**，吸引力变大，示数**变大**。",
    ),
  },
  {
    q: t(
      "An iron block on a spring above an electromagnet barely moves even at the largest current. Which change would help most?",
      "电磁铁上方弹簧挂着的铁块，即使电流最大时也几乎不动。下列哪项最有效？",
    ),
    a: t("Put an iron core into the coil", "在线圈中插入铁芯"),
    wrong: [
      { text: t("Use a copper core", "插入铜芯"), why: t("Copper does not strengthen the field.", "铜芯不能增强磁性。") },
      { text: t("Reverse the current", "使电流反向"), why: t("That does not change the pull on iron.", "那不改变对铁块的吸引力。") },
    ],
    reason: t("An **iron core** strengthens an electromagnet many times over.", "**铁芯**能使电磁铁的磁性增强许多倍。"),
  },
];

const electromagnetScales = bankKP(
  "electromagnets-and-scales",
  t("Electromagnets with scales and balances", "电磁铁与测力计、电子秤"),
  t(
    `Spring balances, scales and floating toys show the electromagnet's force:
- a balance holding iron above it reads **weight + pull**; holding a repelled magnet, **weight − push**;
- forces come in **pairs**: an electromagnet on a scale that pulls iron above it is pulled **up**, so the scale reads **less**;
- anything that changes the current, a rheostat, a sensor, a switch, changes the force, and with it every reading.

> **Watch out.** To compare readings, find first whether the current rises or falls, then whether the force is a pull or a push.`,
    `弹簧测力计、电子秤和磁悬浮玩具都能显示电磁铁的磁力：
- 测力计吊着被吸引的铁块，示数为**重力 + 吸引力**；吊着被排斥的磁体，示数为**重力 − 斥力**；
- 力的作用是**相互的**：电子秤上的电磁铁吸引上方的铁块时，自身受到向**上**的力，秤的示数**变小**；
- 变阻器、传感器、开关等改变电流的因素都会改变磁力，从而改变各个示数。

> **注意。** 比较示数时，先判断电流变大还是变小，再判断磁力是吸引还是排斥。`,
  ),
  scaleBank,
  t("Trace the change from the current to the magnetic force to the reading.", "沿着“电流—磁力—示数”的顺序检查。"),
);

/** electromagnetAndSpringMiddle is the topic of the forces of an electromagnet on springs, scales and bodies at rest. */
export const electromagnetAndSpringMiddle: TopicDef = {
  id: "electromagnet-and-spring-middle",
  title: t("Electromagnets, Springs and Friction", "电磁铁与弹簧、摩擦力"),
  summary: t(
    "Decide how a spring above an electromagnet changes length, which way friction acts on a body beside it, and how balances and scales read as its current changes.",
    "判断电磁铁上方弹簧长度的变化、电磁铁旁物体所受摩擦力的方向，以及电流变化时测力计和电子秤示数的变化。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electromagnet-strength-middle"],
  encompasses: [],
  intro: t(
    `An electromagnet's force cannot be seen, but a spring shows it. Hang an iron block above the coil and turn up the current: the spring stretches. Hang a magnet with a like pole down and the spring shrinks instead.

These problems join two chains of reasoning: the circuit decides the current, the current and the poles decide the magnetic force, and the force decides what the spring, the scale or the friction does.`,
    `电磁铁的磁力看不见，弹簧却能显示它。在线圈上方挂一个铁块，增大电流，弹簧就伸长；换成同名磁极朝下的磁体，弹簧反而缩短。

这类问题把两条推理串在一起：电路决定电流，电流和磁极决定磁力，磁力再决定弹簧、电子秤或摩擦力的变化。`,
  ),
  knowledgePoints: [springAbove, frictionNear, electromagnetScales],
};

// The experiment on electromagnetic induction

type Deflect = "left" | "right" | "none";
const deflectCategories: Record<Deflect, Category> = {
  left: {
    name: t("To the left", "向左偏转"),
    not: t("Here the current is reversed relative to the first run, or there is none.", "这里电流与第一次相反，或者没有电流。"),
  },
  right: {
    name: t("To the right", "向右偏转"),
    not: t("Here the current is the same as in the first run, or there is none.", "这里电流与第一次相同，或者没有电流。"),
  },
  none: {
    name: t("No deflection", "不偏转"),
    not: t("Here the rod cuts field lines in a closed circuit.", "这里闭合电路中的导体在切割磁感线。"),
  },
};
const deflectCases: readonly Case<Deflect>[] = [
  {
    q: t("The rod moves to the left.", "导体棒向左运动。"),
    k: "right",
    reason: t("Reversing the motion **reverses** the current.", "运动方向反向，电流**反向**。"),
  },
  {
    q: t(
      "The magnet is turned over, so the field points the other way, and the rod moves to the right.",
      "把磁体上下翻转使磁场反向，导体棒向右运动。",
    ),
    k: "right",
    reason: t("Reversing the field **reverses** the current.", "磁场反向，电流**反向**。"),
  },
  {
    q: t("The magnet is turned over and the rod moves to the left.", "把磁体翻转，导体棒向左运动。"),
    k: "left",
    reason: t("Both reversed: the current goes **the original way**.", "两者都反向，电流方向**不变**。"),
  },
  {
    q: t("The rod moves up and down, along the field lines.", "导体棒沿磁感线方向上下运动。"),
    k: "none",
    reason: t("It does **not cut** the field lines.", "导体**没有切割**磁感线。"),
  },
  {
    q: t("The rod moves to the right faster.", "导体棒更快地向右运动。"),
    k: "left",
    reason: t("The same direction: a **larger** deflection, still left.", "方向相同，偏转**更大**，仍向左。"),
  },
  {
    q: t("The rod is held still and the magnet moves to the left.", "导体棒不动，磁体向左运动。"),
    k: "left",
    reason: t(
      "Relative to the magnet, the rod moves **to the right**: as in the first run.",
      "相对磁体，导体棒**向右**运动，与第一次相同。",
    ),
  },
  {
    q: t("The rod is held still and the magnet moves to the right.", "导体棒不动，磁体向右运动。"),
    k: "right",
    reason: t("Relative to the magnet, the rod moves **to the left**: reversed.", "相对磁体，导体棒**向左**运动，电流反向。"),
  },
  {
    q: t("A wire to the galvanometer comes loose and the rod moves to the right.", "连接电流计的一根导线松脱，导体棒向右运动。"),
    k: "none",
    reason: t("The circuit is **not closed**: no current.", "电路**不闭合**，没有电流。"),
  },
  {
    q: t("The rod and the magnet move to the right together at the same speed.", "导体棒和磁体以相同速度一起向右运动。"),
    k: "none",
    reason: t("No **relative** motion, no cutting.", "没有**相对**运动，不切割磁感线。"),
  },
  {
    q: t("The galvanometer's two wires are swapped and the rod moves to the right.", "把电流计的两根接线对调，导体棒向右运动。"),
    k: "right",
    reason: t(
      "The current is the same, but it enters the meter by the **other terminal**.",
      "电流方向不变，但从电流计的**另一个接线柱**流入。",
    ),
  },
  {
    q: t("The rod moves to the right more slowly.", "导体棒更慢地向右运动。"),
    k: "left",
    reason: t("Same direction, a **smaller** deflection, still left.", "方向相同，偏转**更小**，仍向左。"),
  },
  {
    q: t("The magnet is turned over and the rod is held still.", "把磁体翻转，导体棒静止不动。"),
    k: "none",
    reason: t("The rod does not move, so it cuts **no** field lines.", "导体棒不动，**没有**切割磁感线。"),
  },
];

const deflectionDirection = sortKP(
  "deflection-direction-in-the-induction-experiment",
  t("Which way the needle deflects", "感应电流的方向与电流计的偏转"),
  t(
    `In the first run the rod moves **to the right** between the magnet's poles, and the galvanometer's needle deflects **to the left**. The current's direction depends on two things:
- the direction of **motion** (relative to the magnet): reverse it and the needle goes the other way;
- the direction of the **field**: reverse it and the needle goes the other way;
- reverse **both** and the needle goes the original way.

There is no current if the rod moves along the field lines, does not move relative to the magnet, or the circuit is open.

> **Watch out.** Moving the magnet one way is like moving the rod the **other** way: only the relative motion counts.`,
    `第一次实验中，导体棒在磁体两极间**向右**运动，电流计指针**向左**偏转。电流的方向取决于两个因素：
- （相对磁体的）**运动方向**：反向，指针反向偏转；
- **磁场方向**：反向，指针反向偏转；
- **两者都**反向，指针仍按原方向偏转。

导体沿磁感线运动、与磁体没有相对运动、电路断开时，都没有电流。

> **注意。** 磁体向一个方向运动，相当于导体向**相反**方向运动：只看相对运动。`,
  ),
  deflectCategories,
  deflectCases,
  t(
    "Count the reversals from the first run: one reverses the needle, two restore it.",
    "数一数相对第一次有几处反向：一处，指针反偏；两处，恢复原方向。",
  ),
);

type Size = "larger" | "smaller" | "same";
const sizeCategories: Record<Size, Category> = {
  larger: {
    name: t("A larger deflection", "偏转角度变大"),
    not: t("Here the change does not make the current larger.", "这里的变化没有使电流变大。"),
  },
  smaller: {
    name: t("A smaller deflection", "偏转角度变小"),
    not: t("Here the change does not make the current smaller.", "这里的变化没有使电流变小。"),
  },
  same: {
    name: t("The same size of deflection", "偏转角度大小不变"),
    not: t("Here the speed, the field or the number of cutting wires changes.", "这里速度、磁场强弱或切割的导线数量发生了变化。"),
  },
};
const sizeCases: readonly Case<Size>[] = [
  {
    q: t("The rod cuts the field lines faster.", "导体棒更快地切割磁感线。"),
    k: "larger",
    reason: t("Faster cutting, **larger** current.", "切割越快，电流**越大**。"),
  },
  {
    q: t("A stronger magnet is used, the speed the same.", "换用磁性更强的磁体，速度不变。"),
    k: "larger",
    reason: t("A stronger field, **larger** current.", "磁场越强，电流**越大**。"),
  },
  {
    q: t(
      "The rod is replaced by a coil of many turns cutting the same field at the same speed.",
      "把导体棒换成多匝线圈，以相同速度切割同一磁场。",
    ),
    k: "larger",
    reason: t("Each turn adds its own share: **larger**.", "每一匝都产生电流，叠加起来**更大**。"),
  },
  {
    q: t("The rod moves the opposite way at the same speed.", "导体棒以相同速度反向运动。"),
    k: "same",
    reason: t("The direction reverses, but the **size** is unchanged.", "方向反了，**大小**不变。"),
  },
  {
    q: t("The rod moves more slowly.", "导体棒运动得更慢。"),
    k: "smaller",
    reason: t("Slower cutting, **smaller** current.", "切割越慢，电流**越小**。"),
  },
  {
    q: t("A weaker magnet is used, the speed the same.", "换用磁性较弱的磁体，速度不变。"),
    k: "smaller",
    reason: t("Weaker field, **smaller** current.", "磁场越弱，电流**越小**。"),
  },
  {
    q: t("The magnet is turned over, the speed the same.", "把磁体翻转，速度不变。"),
    k: "same",
    reason: t("Only the direction changes.", "只是方向改变。"),
  },
  {
    q: t(
      "The rod moves at the same speed but slanting across the field instead of straight across it.",
      "导体棒以相同速率斜着穿过磁场，而不是垂直切割。",
    ),
    k: "smaller",
    reason: t("Only part of the motion **cuts** the field lines: smaller.", "只有一部分运动在**切割**磁感线：变小。"),
  },
  {
    q: t("The magnet moves at the rod's former speed and the rod is held still.", "导体棒不动，磁体以导体棒原来的速度运动。"),
    k: "same",
    reason: t("The **relative** speed is the same.", "**相对**速度相同。"),
  },
  {
    q: t("In a coil-and-magnet version, the magnet is plunged in faster.", "用线圈和条形磁体做实验时，把磁体更快地插入线圈。"),
    k: "larger",
    reason: t("Faster change, **larger** current.", "变化越快，电流**越大**。"),
  },
  {
    q: t(
      "In a coil-and-magnet version, a coil of fewer turns is used, the magnet plunged in as before.",
      "用线圈和条形磁体做实验时，换用匝数较少的线圈，磁体插入的快慢不变。",
    ),
    k: "smaller",
    reason: t("Fewer turns, **smaller** current.", "匝数越少，电流**越小**。"),
  },
  {
    q: t(
      "In a coil-and-magnet version, the magnet is pulled out at the speed it went in.",
      "用线圈和条形磁体做实验时，以插入时的速度把磁体拔出。",
    ),
    k: "same",
    reason: t("The direction reverses; the **size** is the same.", "方向相反，**大小**相同。"),
  },
];

const deflectionSize = sortKP(
  "deflection-size-in-the-induction-experiment",
  t("How large the deflection is", "感应电流的大小"),
  t(
    `The induced current is **larger** when
- the conductor cuts the field lines **faster**;
- the field is **stronger**;
- more wires cut it at once, as in a coil of **many turns**.

Reversing the motion or the field changes only the **direction**, not the size. Only the **relative** motion of the conductor and the magnet counts, and only the part of it that cuts across the field.

> **Watch out.** "The needle deflects the other way" says nothing about the size; compare the angle, not its side.`,
    `下列情况下感应电流**更大**：
- 导体切割磁感线**更快**；
- 磁场**更强**；
- 同时切割的导线更多，如**匝数多**的线圈。

运动方向或磁场方向反向，只改变电流的**方向**，不改变大小。起作用的是导体与磁体的**相对**运动，而且只有切割磁感线的那部分运动。

> **注意。** “指针反向偏转”不说明大小变化；比较的是偏转角度，不是偏向哪边。`,
  ),
  sizeCategories,
  sizeCases,
  t("Ask whether the cutting got faster, the field stronger, or the turns more.", "看切割是否变快、磁场是否变强、匝数是否变多。"),
);

const inductionBank: readonly Situation[] = [
  {
    q: t(
      "Runs 1 and 2 differ only in the rod moving right then left, and the needle swings left then right. What does that show?",
      "第 1、2 次实验只是导体棒分别向右、向左运动，指针分别向左、向右偏转。说明什么？",
    ),
    a: t("The current's direction depends on the direction of motion", "感应电流的方向与导体运动的方向有关"),
    wrong: [
      {
        text: t("The current's direction depends on the field", "感应电流的方向与磁场方向有关"),
        why: t("The field was not changed.", "磁场没有改变。"),
      },
      {
        text: t("The current's size depends on speed", "感应电流的大小与速度有关"),
        why: t("The direction changed, not the size.", "改变的是方向，不是大小。"),
      },
    ],
    reason: t(
      "Only the **motion** was reversed, and the **direction** of the current reversed.",
      "只改变了**运动方向**，电流的**方向**随之改变。",
    ),
  },
  {
    q: t(
      "Runs 1 and 3 differ only in the magnet being turned over, and the needle swings the other way. What does that show?",
      "第 1、3 次实验只是把磁体翻转，指针反向偏转。说明什么？",
    ),
    a: t("The current's direction depends on the direction of the field", "感应电流的方向与磁场方向有关"),
    wrong: [
      {
        text: t("The current's direction depends on the motion", "感应电流的方向与运动方向有关"),
        why: t("The motion was the same.", "运动方向没有变。"),
      },
      { text: t("The magnet got weaker", "磁体变弱了"), why: t("Turning it over does not weaken it.", "翻转不会使磁体变弱。") },
    ],
    reason: t("Only the **field** was reversed, and the current reversed.", "只改变了**磁场方向**，电流随之反向。"),
  },
  {
    q: t(
      "The needle barely moves when the rod cuts the field. Which change would help most?",
      "导体棒切割磁感线时指针几乎不动。下列哪项最有效？",
    ),
    a: t("Replace the rod by a coil of many turns and move it faster", "把导体棒换成多匝线圈并加快运动"),
    wrong: [
      { text: t("Reverse the magnet", "把磁体翻转"), why: t("That only reverses the direction.", "那只改变方向。") },
      {
        text: t("Use a sensitive voltmeter in place of the galvanometer, leaving the circuit open", "断开电路换用灵敏电压表"),
        why: t("The current needs a closed circuit through a current meter.", "要用闭合电路和测电流的仪表。"),
      },
    ],
    reason: t("**More turns and faster cutting** make a larger current.", "**增加匝数、加快切割**能使电流变大。"),
  },
  {
    q: t(
      "Why does this experiment use a sensitive galvanometer rather than a school ammeter?",
      "这个实验为什么用灵敏电流计而不用学校的电流表？",
    ),
    a: t("The induced current is very small", "感应电流很小"),
    wrong: [
      { text: t("An ammeter cannot be in series", "电流表不能串联"), why: t("Ammeters go in series.", "电流表正是串联使用的。") },
      { text: t("The current is too large for an ammeter", "电流太大，电流表测不了"), why: t("It is the other way round.", "恰恰相反。") },
    ],
    reason: t(
      "A rod cutting a school magnet's field gives only a **tiny current**, too small for an ammeter to show.",
      "导体棒切割学校磁体的磁场，产生的电流**很小**，电流表显示不出来。",
    ),
  },
  {
    q: t("What energy change takes place when the rod is pushed and a current flows?", "推动导体棒产生电流时，发生了怎样的能量转化？"),
    a: t("Mechanical energy into electrical energy", "机械能转化为电能"),
    wrong: [
      { text: t("Electrical energy into mechanical energy", "电能转化为机械能"), why: t("That is the motor.", "那是电动机。") },
      {
        text: t("Magnetic energy is used up", "磁体的能量被消耗"),
        why: t("The magnet does not weaken; the push supplies the energy.", "磁体不会变弱，能量来自推力做功。"),
      },
    ],
    reason: t(
      "The hand's work becomes **electrical energy**: the principle of the generator.",
      "手做的功转化为**电能**：这就是发电机的原理。",
    ),
  },
  {
    q: t("Which device works on the principle shown by this experiment?", "下列哪种装置利用了这个实验的原理？"),
    a: t("A dynamo or generator", "发电机"),
    wrong: [
      { text: t("An electric motor", "电动机"), why: t("A motor turns current into motion.", "电动机把电流变成运动。") },
      { text: t("An electromagnet", "电磁铁"), why: t("That uses the magnetism of a current.", "那利用的是电流的磁效应。") },
    ],
    reason: t(
      "Motion in a field makes a current: **electromagnetic induction**, the generator's principle.",
      "在磁场中运动产生电流：**电磁感应**，发电机的原理。",
    ),
  },
  {
    q: t(
      "A student moves the rod right in run 1 and moves the magnet left in run 2, at the same speed. The needle swings the same way. Why?",
      "第 1 次导体棒向右运动，第 2 次磁体以相同速度向左运动，指针偏转方向相同。为什么？",
    ),
    a: t("In both, the rod moves to the right relative to the magnet", "两次导体棒相对磁体都向右运动"),
    wrong: [
      { text: t("The magnet does not matter", "与磁体无关"), why: t("The magnet's field is essential.", "磁体的磁场必不可少。") },
      {
        text: t("Moving the magnet reverses the current", "移动磁体会使电流反向"),
        why: t("Not when it moves the opposite way to the rod.", "磁体与导体反向运动时并不会。"),
      },
    ],
    reason: t(
      "Only **relative motion** counts: the magnet moving left is the rod moving right.",
      "只看**相对运动**：磁体向左相当于导体向右。",
    ),
  },
  {
    q: t("What is the condition for an induced current?", "产生感应电流的条件是什么？"),
    a: t("Part of a closed circuit cuts magnetic field lines", "闭合电路的一部分导体做切割磁感线运动"),
    wrong: [
      {
        text: t("A conductor sits in a magnetic field", "导体放在磁场中"),
        why: t("It must move and cut the lines.", "它必须运动并切割磁感线。"),
      },
      { text: t("Any conductor cuts field lines", "任何导体切割磁感线"), why: t("The circuit must be closed.", "电路必须闭合。") },
    ],
    reason: t(
      "Two conditions: a **closed circuit**, and part of it **cutting** field lines.",
      "两个条件：**闭合电路**，一部分导体**切割**磁感线。",
    ),
  },
  {
    q: t(
      "Keeping the magnet and the speed fixed, a student compares a rod with a 50-turn coil. Which method is that?",
      "保持磁体和速度不变，比较导体棒与 50 匝线圈的效果。这用的是什么方法？",
    ),
    a: t("Controlling variables", "控制变量法"),
    wrong: [
      { text: t("Equivalent substitution", "等效替代法"), why: t("Nothing stands in for anything else.", "没有用一个量代替另一个量。") },
      { text: t("Models", "模型法"), why: t("No model is built.", "没有建立模型。") },
    ],
    reason: t("One factor changes, the others are fixed: **controlling variables**.", "只改变一个因素、其他不变：**控制变量法**。"),
  },
  {
    q: t(
      "The needle's deflection shows the induced current. Which method is that?",
      "用电流计指针偏转反映感应电流的有无和方向，这用的是什么方法？",
    ),
    a: t("Conversion", "转换法"),
    wrong: [
      { text: t("Controlling variables", "控制变量法"), why: t("That is about which factor changes.", "那是关于改变哪个因素的。") },
      { text: t("Analogy", "类比法"), why: t("Nothing is compared with a similar thing.", "没有与相似的事物类比。") },
    ],
    reason: t("An unseen current is shown by a **visible deflection**: conversion.", "看不见的电流用**看得见的偏转**来显示：转换法。"),
  },
  {
    q: t(
      "Swinging a long wire, joined to a galvanometer, like a skipping rope makes the needle move. What field does it cut?",
      "把与电流计相连的长导线像跳绳一样甩动，指针会偏转。它切割的是什么磁场？",
    ),
    a: t("The Earth's magnetic field", "地磁场"),
    wrong: [
      {
        text: t("No field: the swinging itself makes current", "不需要磁场，甩动本身就产生电流"),
        why: t("A field is needed.", "必须有磁场。"),
      },
      {
        text: t("The galvanometer's field", "电流计的磁场"),
        why: t("The wire swings far from the meter.", "导线是在远离电流计的地方甩动的。"),
      },
    ],
    reason: t(
      "The rope cuts the **Earth's field lines**, and the circuit through the meter is closed.",
      "导线切割**地磁场**的磁感线，且通过电流计构成闭合电路。",
    ),
  },
  {
    q: t(
      "With the rod still and the switch closed, a student puts a battery into the circuit and the rod moves. What has the apparatus become?",
      "导体棒静止，闭合开关，在电路中接入电池后导体棒运动起来。这时装置变成了什么？",
    ),
    a: t("A demonstration of the force on a current, the motor's principle", "演示通电导体在磁场中受力，即电动机原理"),
    wrong: [
      {
        text: t("Still the induction experiment", "仍是电磁感应实验"),
        why: t("A source drives the current; the rod does not make it.", "电流由电源提供，不是导体运动产生的。"),
      },
      { text: t("An electromagnet", "电磁铁"), why: t("There is no coil around iron.", "没有绕在铁芯上的线圈。") },
    ],
    reason: t(
      "**With a source** the current makes motion: the motor; **without one**, motion makes current: the generator.",
      "**有电源**时电流产生运动，是电动机原理；**没有电源**时运动产生电流，是发电机原理。",
    ),
  },
];

const inductionConclusions = bankKP(
  "conclusions-from-the-induction-experiment",
  t("Conclusions and methods of the induction experiment", "电磁感应实验的结论与方法"),
  t(
    `To read the induction experiment:
- compare two runs that differ in **one** thing; the conclusion is about that thing;
- a current needs a **closed circuit** and **cutting** of field lines; only **relative** motion counts;
- the needle's deflection shows the current (**conversion**); one factor at a time (**controlling variables**);
- the energy goes from **mechanical to electrical**, as in a generator; with a **source** in the circuit instead, the same apparatus shows the **motor**'s principle.

> **Watch out.** A run where the direction reverses tells about direction; one where the angle changes tells about size. Do not mix them.`,
    `分析电磁感应实验时：
- 比较只有**一个**因素不同的两次实验，结论就是关于这个因素的；
- 产生电流需要**闭合电路**和**切割**磁感线，只看**相对**运动；
- 用指针偏转反映电流（**转换法**），每次只改变一个因素（**控制变量法**）；
- 能量由**机械能转化为电能**，与发电机相同；电路中接入**电源**时，同样的装置演示的是**电动机**原理。

> **注意。** 方向改变的那组实验说明的是方向，偏转角度改变的那组说明的是大小，二者不要混淆。`,
  ),
  inductionBank,
  t("Find the one thing that differs between the runs, and what changed in the needle.", "找出两次实验唯一不同的因素，以及指针的变化。"),
);

/** inductionExperimentMiddle is the topic of the experiment on electromagnetic induction. */
export const inductionExperimentMiddle: TopicDef = {
  id: "induction-experiment-middle",
  title: t("The Experiment on Electromagnetic Induction", "探究电磁感应现象的实验"),
  summary: t(
    "Predict which way and how far a galvanometer deflects as a rod cuts a magnet's field, and draw conclusions from the runs of the experiment.",
    "判断导体切割磁感线时电流计偏转的方向和大小，由实验的各次结果得出结论。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electromagnetic-induction-middle"],
  encompasses: [],
  intro: t(
    `Faraday's discovery fits on a desk: a magnet, a rod, a few wires and a galvanometer. Move the rod across the gap between the poles and the needle kicks; move it back and the needle kicks the other way.

The experiment asks what decides the current's direction and size. Change one thing at a time, the direction of motion, the field, the speed, the number of turns, and watch the needle: each change answers one question.`,
    `法拉第的发现在课桌上就能重现：一块磁体、一根导体棒、几根导线和一个灵敏电流计。让导体棒横穿两极之间，指针摆动；反向运动，指针向另一边摆动。

实验要探究的是：什么决定了电流的方向和大小。每次只改变一个因素——运动方向、磁场方向、速度、匝数——观察指针，每一次改变回答一个问题。`,
  ),
  knowledgePoints: [deflectionDirection, deflectionSize, inductionConclusions],
};

// Electric vehicles

const batteryCases: readonly { readonly v: number; readonly ah: number; readonly ask: "kwh" | "j" | "h"; readonly pc?: number }[] = [
  { v: 48, ah: 20, ask: "kwh" },
  { v: 36, ah: 10, ask: "j" },
  { v: 48, ah: 12, ask: "h", pc: 288 },
  { v: 400, ah: 150, ask: "kwh" },
  { v: 60, ah: 20, ask: "j" },
  { v: 350, ah: 200, ask: "h", pc: 7000 },
  { v: 72, ah: 30, ask: "kwh" },
  { v: 3.7, ah: 4, ask: "j" },
  { v: 48, ah: 20, ask: "h", pc: 240 },
  { v: 12, ah: 50, ask: "kwh" },
  { v: 400, ah: 100, ask: "h", pc: 40000 },
  { v: 24, ah: 10, ask: "j" },
];

const batteryEnergy: KnowledgePointDef = {
  id: "energy-stored-in-a-vehicle-battery",
  title: t("The energy in a battery", "蓄电池储存的电能"),
  explanation: t(
    `A battery marked with a voltage $U$ and a capacity in **ampere-hours** (A·h) stores
$$W = UIt = U \\times (\\text{capacity in A·h}) \\times 3600\\ \\mathrm{s/h}.$$
A $48\\ \\mathrm{V}$, $20\\ \\mathrm{A \\cdot h}$ battery: $W = 48 \\times 20 = 960\\ \\mathrm{W \\cdot h} = 0.96\\ \\mathrm{kW \\cdot h} = 3.456 \\times 10^{6}\\ \\mathrm{J}$. Charged at power $P$ (all stored), it fills in $t = \\dfrac{W}{P}$.

> **Watch out.** Volts times ampere-hours gives **watt-hours**; divide by 1000 for kW·h, multiply by 3600 for joules.`,
    `标有电压 $U$ 和容量（单位**安时**，A·h）的蓄电池储存的电能为
$$W = UIt = U \\times (\\text{容量},\\ \\mathrm{A \\cdot h}) \\times 3600\\ \\mathrm{s/h}$$
$48\\ \\mathrm{V}$、$20\\ \\mathrm{A \\cdot h}$ 的电池：$W = 48 \\times 20 = 960\\ \\mathrm{W \\cdot h} = 0.96\\ \\mathrm{kW \\cdot h} = 3.456 \\times 10^{6}\\ \\mathrm{J}$。以功率 $P$ 充电（全部储存）时，充满需要 $t = \\dfrac{W}{P}$。

> **注意。** 伏特乘安时得到的是**瓦时**；除以 1000 得千瓦时，乘以 3600 得焦耳。`,
  ),
  generate(rng) {
    const c = rng.cycle(batteryCases);
    const Wh = n(c.v).mul(n(c.ah));
    const kWh = Wh.div(n(1000));
    const J = Wh.mul(n(3600));
    const name = {
      en: c.v >= 300 ? "electric car" : c.v >= 36 ? "electric bicycle" : c.v >= 12 ? "electric scooter" : "phone",
      zh: c.v >= 300 ? "电动汽车" : c.v >= 36 ? "电动自行车" : c.v >= 12 ? "电动滑板车" : "手机",
    };
    if (c.ask === "h") {
      const P = n(c.pc ?? 1);
      const h = Wh.div(P);
      return quantityProblem({
        prompt: t(
          `An ${name.en}'s battery is marked $${c.v}\\ \\mathrm{V}$, $${c.ah}\\ \\mathrm{A \\cdot h}$. Charging at $${c.pc}\\ \\mathrm{W}$ with no losses, how long does it take to fill from empty?`,
          `某${name.zh}的蓄电池标有“$${c.v}\\ \\mathrm{V}$ $${c.ah}\\ \\mathrm{A \\cdot h}$”。以 $${c.pc}\\ \\mathrm{W}$ 的功率充电，不计损失，从没电到充满需要多长时间？`,
        ),
        answer: h,
        unit: "h",
        mistakes: [
          {
            value: n(c.ah).div(P),
            why: t("Multiply by the voltage first: the energy is U times the capacity.", "要先乘电压：电能等于电压乘容量。"),
          },
          { value: J.div(P), why: t("That is in seconds; the question wants hours.", "那是以秒为单位的时间，题目要求小时。") },
        ],
        solution: withCheck(
          t(
            `$W = ${c.v} \\times ${c.ah} = ${show(Wh)}\\ \\mathrm{W \\cdot h}$, so $t = \\dfrac{${show(Wh)}\\ \\mathrm{W \\cdot h}}{${c.pc}\\ \\mathrm{W}} = ${qty(h, "h")}$.`,
            `$W = ${c.v} \\times ${c.ah} = ${show(Wh)}\\ \\mathrm{W \\cdot h}$，所以 $t = \\dfrac{${show(Wh)}\\ \\mathrm{W \\cdot h}}{${c.pc}\\ \\mathrm{W}} = ${qty(h, "h")}$。`,
          ),
          t(
            `$${c.pc}\\ \\mathrm{W} \\times ${show(h)}\\ \\mathrm{h} = ${show(Wh)}\\ \\mathrm{W \\cdot h}$. ✓`,
            `$${c.pc}\\ \\mathrm{W} \\times ${show(h)}\\ \\mathrm{h} = ${show(Wh)}\\ \\mathrm{W \\cdot h}$。✓`,
          ),
        ),
      });
    }
    const answer = c.ask === "kwh" ? kWh : J;
    const unit = c.ask === "kwh" ? "kWh" : "J";
    return quantityProblem({
      prompt: t(
        `A ${name.en}'s battery is marked $${c.v}\\ \\mathrm{V}$, $${c.ah}\\ \\mathrm{A \\cdot h}$. How much electrical energy does it store when full${c.ask === "kwh" ? ", in kilowatt-hours" : ", in joules"}?`,
        `某${name.zh}的蓄电池标有“$${c.v}\\ \\mathrm{V}$ $${c.ah}\\ \\mathrm{A \\cdot h}$”。充满电时储存的电能是多少${c.ask === "kwh" ? "千瓦时" : "焦耳"}？`,
      ),
      answer,
      unit,
      mistakes:
        c.ask === "kwh"
          ? [
              { value: Wh, why: t("That is in watt-hours; divide by 1000.", "那是瓦时，要除以 1000。") },
              { value: J, why: t("That is in joules.", "那是以焦耳为单位的数值。") },
            ]
          : [
              { value: Wh, why: t("That is in watt-hours; multiply by 3600 s.", "那是瓦时，要乘以 3600 s。") },
              { value: Wh.mul(n(60)), why: t("An hour is 3600 s, not 60.", "1 h 是 3600 s，不是 60 s。") },
            ],
      solution: withCheck(
        t(
          `$W = UIt = ${c.v}\\ \\mathrm{V} \\times ${c.ah}\\ \\mathrm{A} \\times 3600\\ \\mathrm{s} = ${show(J)}\\ \\mathrm{J}$, which is $${show(Wh)}\\ \\mathrm{W \\cdot h} = ${show(kWh)}\\ \\mathrm{kW \\cdot h}$. So the answer is $${qty(answer, unit)}$.`,
          `$W = UIt = ${c.v}\\ \\mathrm{V} \\times ${c.ah}\\ \\mathrm{A} \\times 3600\\ \\mathrm{s} = ${show(J)}\\ \\mathrm{J}$，即 $${show(Wh)}\\ \\mathrm{W \\cdot h} = ${show(kWh)}\\ \\mathrm{kW \\cdot h}$。所以答案是 $${qty(answer, unit)}$。`,
        ),
        t(
          `$${show(kWh)}\\ \\mathrm{kW \\cdot h} \\times 3.6 \\times 10^{6}\\ \\mathrm{J/(kW \\cdot h)} = ${show(J)}\\ \\mathrm{J}$. ✓`,
          `$${show(kWh)}\\ \\mathrm{kW \\cdot h} \\times 3.6 \\times 10^{6}\\ \\mathrm{J/(kW \\cdot h)} = ${show(J)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    });
  },
};

const evRangeCases: readonly { readonly kwh: string; readonly eff: number; readonly f: number }[] = [
  { kwh: "0.96", eff: 75, f: 30 },
  { kwh: "60", eff: 80, f: 600 },
  { kwh: "0.5", eff: 80, f: 40 },
  { kwh: "75", eff: 90, f: 900 },
  { kwh: "0.72", eff: 75, f: 27 },
  { kwh: "50", eff: 80, f: 500 },
  { kwh: "1.2", eff: 80, f: 32 },
  { kwh: "40", eff: 90, f: 720 },
  { kwh: "0.6", eff: 80, f: 24 },
  { kwh: "100", eff: 75, f: 1000 },
  { kwh: "0.48", eff: 75, f: 20 },
  { kwh: "80", eff: 90, f: 1200 },
];

const vehicleRange: KnowledgePointDef = {
  id: "range-of-an-electric-vehicle",
  title: t("How far an electric vehicle goes", "电动车的续航里程"),
  explanation: t(
    `At a steady speed the motor's pull equals the resisting force $F$, and the useful work is $Fs$. Only the share $\\eta$ of the battery's energy $W$ does that work, so
$$\\eta W = Fs,\\qquad s = \\dfrac{\\eta W}{F}.$$
A $0.96\\ \\mathrm{kW \\cdot h}$ battery at $75\\%$ against $30\\ \\mathrm{N}$: $s = \\dfrac{0.75 \\times 3.456 \\times 10^{6}}{30} = 8.64 \\times 10^{4}\\ \\mathrm{m} = 86.4\\ \\mathrm{km}$.

> **Watch out.** Turn kW·h into joules ($1\\ \\mathrm{kW \\cdot h} = 3.6 \\times 10^{6}\\ \\mathrm{J}$) before dividing by newtons, and metres into kilometres at the end.`,
    `匀速行驶时电动机的牵引力等于阻力 $F$，有用功为 $Fs$。电池的电能 $W$ 中只有比例 $\\eta$ 用来做这个功，所以
$$\\eta W = Fs,\\qquad s = \\dfrac{\\eta W}{F}$$
$0.96\\ \\mathrm{kW \\cdot h}$ 的电池、效率 $75\\%$、阻力 $30\\ \\mathrm{N}$：$s = \\dfrac{0.75 \\times 3.456 \\times 10^{6}}{30} = 8.64 \\times 10^{4}\\ \\mathrm{m} = 86.4\\ \\mathrm{km}$。

> **注意。** 除以牛顿之前要把千瓦时化成焦耳（$1\\ \\mathrm{kW \\cdot h} = 3.6 \\times 10^{6}\\ \\mathrm{J}$），最后再把米化成千米。`,
  ),
  generate(rng) {
    const c = rng.cycle(evRangeCases);
    const W = n(c.kwh).mul(n(3600000));
    const eta = n(c.eff).div(n(100));
    const F = n(c.f);
    const sKm = eta.mul(W).div(F).div(n(1000));
    const car = n(c.kwh).cmp(n(10)) > 0;
    return quantityProblem({
      prompt: t(
        `An electric ${car ? "car" : "bicycle"}'s battery stores $${c.kwh}\\ \\mathrm{kW \\cdot h}$, and $${c.eff}\\%$ of it becomes useful work. At a steady speed the resisting force is $${c.f}\\ \\mathrm{N}$. How far can it travel on a full battery, in kilometres?`,
        `某电动${car ? "汽车" : "自行车"}的蓄电池储存 $${c.kwh}\\ \\mathrm{kW \\cdot h}$ 电能，其中 $${c.eff}\\%$ 转化为有用功。匀速行驶时受到的阻力为 $${c.f}\\ \\mathrm{N}$。充满电后最多能行驶多少千米？`,
      ),
      answer: sKm,
      unit: "km",
      mistakes: [
        {
          value: W.div(F).div(n(1000)),
          why: t("Only the efficiency's share of the energy does useful work.", "只有效率对应的那部分电能做有用功。"),
        },
        { value: eta.mul(W).div(F), why: t("That is in metres; divide by 1000.", "那是以米为单位的数值，要除以 1000。") },
      ],
      solution: withCheck(
        t(
          `$W = ${c.kwh} \\times 3.6 \\times 10^{6} = ${show(W)}\\ \\mathrm{J}$; the useful work is $${show(eta)} \\times ${show(W)} = ${show(eta.mul(W))}\\ \\mathrm{J}$, so
$$s = \\dfrac{${show(eta.mul(W))}}{${c.f}} = ${show(eta.mul(W).div(F))}\\ \\mathrm{m} = ${qty(sKm, "km")}.$$`,
          `$W = ${c.kwh} \\times 3.6 \\times 10^{6} = ${show(W)}\\ \\mathrm{J}$；有用功为 $${show(eta)} \\times ${show(W)} = ${show(eta.mul(W))}\\ \\mathrm{J}$，所以
$$s = \\dfrac{${show(eta.mul(W))}}{${c.f}} = ${show(eta.mul(W).div(F))}\\ \\mathrm{m} = ${qty(sKm, "km")}$$`,
        ),
        t(
          `$${c.f}\\ \\mathrm{N} \\times ${show(sKm.mul(n(1000)))}\\ \\mathrm{m} = ${show(eta.mul(W))}\\ \\mathrm{J}$, the useful work. ✓`,
          `$${c.f}\\ \\mathrm{N} \\times ${show(sKm.mul(n(1000)))}\\ \\mathrm{m} = ${show(eta.mul(W))}\\ \\mathrm{J}$，等于有用功。✓`,
        ),
      ),
    });
  },
};

const motorCurrentCases: readonly { readonly f: number; readonly v: number; readonly eff: number; readonly u: number }[] = [
  { f: 30, v: 5, eff: 75, u: 48 },
  { f: 40, v: 6, eff: 80, u: 48 },
  { f: 24, v: 5, eff: 80, u: 36 },
  { f: 600, v: 20, eff: 80, u: 400 },
  { f: 36, v: 4, eff: 75, u: 48 },
  { f: 500, v: 24, eff: 80, u: 300 },
  { f: 20, v: 6, eff: 80, u: 24 },
  { f: 900, v: 30, eff: 90, u: 400 },
  { f: 45, v: 4, eff: 75, u: 60 },
  { f: 720, v: 25, eff: 90, u: 500 },
  { f: 27, v: 4, eff: 75, u: 36 },
  { f: 48, v: 5, eff: 80, u: 60 },
];

const motorCurrent: KnowledgePointDef = {
  id: "current-drawn-by-a-vehicles-motor",
  title: t("The current drawn by the motor", "电动机工作时的电流"),
  explanation: t(
    `At a steady speed $v$ against a resisting force $F$, the useful power is $P_{\\text{useful}} = Fv$. The motor draws $P_{\\text{elec}} = UI$ from the battery, of which the share $\\eta$ is useful:
$$\\eta UI = Fv,\\qquad I = \\dfrac{Fv}{\\eta U}.$$
An e-bike at $5\\ \\mathrm{m/s}$ against $30\\ \\mathrm{N}$, $75\\%$ efficient on $48\\ \\mathrm{V}$: $I = \\dfrac{150}{0.75 \\times 48} \\approx 4.17\\ \\mathrm{A}$.

> **Watch out.** $Fv$ is the **output**; the electrical input $UI$ is larger, so divide by $\\eta$.`,
    `以速度 $v$ 匀速行驶、阻力为 $F$ 时，有用功率 $P_{\\text{有}} = Fv$。电动机从电池获得的电功率为 $P_{\\text{电}} = UI$，其中比例 $\\eta$ 是有用的：
$$\\eta UI = Fv,\\qquad I = \\dfrac{Fv}{\\eta U}$$
电动自行车以 $5\\ \\mathrm{m/s}$ 行驶、阻力 $30\\ \\mathrm{N}$、效率 $75\\%$、电压 $48\\ \\mathrm{V}$：$I = \\dfrac{150}{0.75 \\times 48} \\approx 4.17\\ \\mathrm{A}$。

> **注意。** $Fv$ 是**输出**功率，输入的电功率 $UI$ 更大，所以要除以 $\\eta$。`,
  ),
  generate(rng) {
    const c = rng.cycle(motorCurrentCases);
    const F = n(c.f);
    const v = n(c.v);
    const eta = n(c.eff).div(n(100));
    const U = n(c.u);
    const Pout = F.mul(v);
    const I = Pout.div(eta.mul(U));
    const car = c.u >= 300;
    return quantityProblem({
      prompt: t(
        `An electric ${car ? "car" : "bicycle"} runs at a steady $${c.v}\\ \\mathrm{m/s}$ against a resisting force of $${c.f}\\ \\mathrm{N}$. Its motor works on $${c.u}\\ \\mathrm{V}$ with an efficiency of $${c.eff}\\%$. What current does the motor draw?`,
        `某电动${car ? "汽车" : "自行车"}以 $${c.v}\\ \\mathrm{m/s}$ 的速度匀速行驶，受到的阻力为 $${c.f}\\ \\mathrm{N}$。电动机的工作电压为 $${c.u}\\ \\mathrm{V}$，效率为 $${c.eff}\\%$。电动机工作时的电流是多少？`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        { value: Pout.div(U), why: t("That leaves out the efficiency: the input is larger than Fv.", "那没有考虑效率：输入功率大于 Fv。") },
        { value: Pout.mul(eta).div(U), why: t("Divide by the efficiency, do not multiply.", "要除以效率，不是乘以效率。") },
      ],
      solution: withCheck(
        t(
          `The useful power is $Fv = ${c.f} \\times ${c.v} = ${show(Pout)}\\ \\mathrm{W}$, so the motor takes $\\dfrac{${show(Pout)}}{${show(eta)}} = ${show(Pout.div(eta))}\\ \\mathrm{W}$ and
$$I = \\dfrac{${show(Pout.div(eta))}}{${c.u}} = ${qty(I, "A")}.$$`,
          `有用功率 $Fv = ${c.f} \\times ${c.v} = ${show(Pout)}\\ \\mathrm{W}$，电动机消耗的电功率为 $\\dfrac{${show(Pout)}}{${show(eta)}} = ${show(Pout.div(eta))}\\ \\mathrm{W}$，所以
$$I = \\dfrac{${show(Pout.div(eta))}}{${c.u}} = ${qty(I, "A")}$$`,
        ),
        t(
          `$${show(eta)} \\times ${c.u} \\times ${show(I)} = ${show(eta.mul(U).mul(I))}\\ \\mathrm{W} = Fv$. ✓`,
          `$${show(eta)} \\times ${c.u} \\times ${show(I)} = ${show(eta.mul(U).mul(I))}\\ \\mathrm{W} = Fv$。✓`,
        ),
      ),
    });
  },
};

/** electricVehiclesMiddle is the topic of the energy, range and current of electric vehicles. */
export const electricVehiclesMiddle: TopicDef = {
  id: "electric-vehicles-middle",
  title: t("Electric Vehicles", "电动车中的电学计算"),
  summary: t(
    "Work out the energy in a battery from its voltage and ampere-hours and the time to charge it, the range on a full battery, and the current the motor draws at a steady speed.",
    "由电压和安时数求蓄电池储存的电能和充电时间，求充满电后的续航里程，以及匀速行驶时电动机的电流。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-motors-middle", "power-middle"],
  encompasses: [],
  intro: t(
    `An electric bicycle's battery is marked "48 V 20 A·h". Those two numbers hold its whole store of energy: volts times ampere-hours gives watt-hours. From there it is a short step to how long it takes to charge, how far it goes, and how hard the motor works.

The problems join electricity with mechanics: the battery's energy, the motor's efficiency, and the work done against the road and the air, all in one chain.`,
    `电动自行车的电池上标着“48 V 20 A·h”。这两个数就包含了它储存的全部电能：电压乘安时数得到瓦时数。由此出发，很快就能算出充电要多久、能跑多远、电动机工作时的电流多大。

这类问题把电学与力学连在一起：电池的电能、电动机的效率、克服路面和空气阻力做的功，形成一条完整的链。`,
  ),
  knowledgePoints: [batteryEnergy, vehicleRange, motorCurrent],
};
