import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, decimal, forceDiagram, qty, quantityProblem, show, spring } from "@ga/subject-physics";

/** g is the gravitational field strength at the Earth's surface, used throughout the unit. */
export const g = Q.parse("9.8");

/** fig wraps a drawing with its description in both locales. */
export const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });

/** Place is where a body is weighed, with its gravitational field strength. */
interface Place {
  readonly en: string;
  readonly zh: string;
  readonly g: string;
}

const places: readonly Place[] = [
  { en: "on the Earth", zh: "在地球上", g: "9.8" },
  { en: "on the Moon", zh: "在月球上", g: "1.6" },
  { en: "on Mars", zh: "在火星上", g: "3.7" },
  { en: "on the Earth", zh: "在地球上", g: "9.8" },
];

const loads = [
  { en: "a bag of rice", zh: "一袋大米", m: ["2.5", "5", "10"] },
  { en: "a suitcase", zh: "一个行李箱", m: ["12", "18", "23"] },
  { en: "a robot rover", zh: "一台机器人探测车", m: ["25", "40", "65"] },
  { en: "an apple", zh: "一个苹果", m: ["0.15", "0.2", "0.25"] },
] as const;

const weightFromMass: KnowledgePointDef = {
  id: "weight-from-mass",
  title: t("Weight from mass", "由质量求重力"),
  explanation: t(
    `**Mass** is the amount of matter in a body, measured in kilograms; it is the same everywhere. **Weight** is the force of gravity on the body, measured in newtons, and points down towards the centre of the planet:

$$W = mg,$$

where $g$ is the **gravitational field strength**: $9.8\\ \\mathrm{N/kg}$ at the Earth's surface, about $1.6\\ \\mathrm{N/kg}$ on the Moon. A $2\\ \\mathrm{kg}$ bag weighs $2 \\times 9.8 = 19.6\\ \\mathrm{N}$ on the Earth and $2 \\times 1.6 = 3.2\\ \\mathrm{N}$ on the Moon.

> **Watch out.** Weight is a force, in newtons, not kilograms: "it weighs $2\\ \\mathrm{kg}$" in everyday speech means its mass is $2\\ \\mathrm{kg}$. And use the $g$ of the place where the body is.`,
    `**质量**是物体所含物质的多少，单位是千克，在任何地方都相同。**重力**是由于地球（或其他星球）的吸引而使物体受到的力，单位是牛顿，方向竖直向下：

$$G = mg,$$

其中 $g$ 是**重力加速度**（也叫引力场强度）：地球表面为 $9.8\\ \\mathrm{N/kg}$，月球表面约为 $1.6\\ \\mathrm{N/kg}$。$2\\ \\mathrm{kg}$ 的袋子在地球上重 $2 \\times 9.8 = 19.6\\ \\mathrm{N}$，在月球上重 $2 \\times 1.6 = 3.2\\ \\mathrm{N}$。

> **注意。** 重力是力，单位是牛顿而不是千克：日常说的"重 $2\\ \\mathrm{kg}$"指的是质量为 $2\\ \\mathrm{kg}$。还要用物体所在之处的 $g$。`,
  ),
  generate(rng) {
    const place = rng.cycle(places);
    const load = rng.pick(loads);
    const m = Q.parse(rng.pick(load.m));
    const gp = Q.parse(place.g);
    const w = m.mul(gp);
    return quantityProblem({
      prompt: t(
        `What is the weight of ${load.en} of mass $${qty(m, "kg")}$ ${place.en}? Take $g = ${qty(gp, "N/kg")}$ there.`,
        `质量为 $${qty(m, "kg")}$ 的${load.zh}${place.zh}所受的重力是多少？那里取 $g = ${qty(gp, "N/kg")}$。`,
      ),
      answer: w,
      unit: "N",
      mistakes: [
        { value: m, why: t("This is the mass. Weight is a force: multiply by $g$.", "这是质量。重力是力：要乘以 $g$。") },
        { value: m.div(gp), why: t("Multiply by $g$, do not divide: $W = mg$.", "要乘以 $g$，而不是除以：$G = mg$。") },
        ...(place.g === "9.8"
          ? []
          : [
              {
                value: m.mul(g),
                why: t("Use the field strength of the place, not the Earth's.", "要用物体所在之处的 $g$，而不是地球的。"),
              },
            ]),
      ],
      solution: t(
        `Weight is mass times the gravitational field strength of the place:

$$W = mg = ${show(m)} \\times ${show(gp)} ${approx(w)} ${qty(w, "N")}.$$

**Check.** Dividing back, $${show(w)} \\div ${show(gp)} ${approx(m)} ${show(m)}\\ \\mathrm{kg}$, the mass given. ✓`,
        `重力等于质量乘以该处的 $g$：

$$G = mg = ${show(m)} \\times ${show(gp)} ${approx(w)} ${qty(w, "N")}.$$

**检验。** 反过来，$${show(w)} \\div ${show(gp)} ${approx(m)} ${show(m)}\\ \\mathrm{kg}$，正是已知的质量。✓`,
      ),
    });
  },
};

const massFromWeight: KnowledgePointDef = {
  id: "mass-from-weight",
  title: t("Mass from weight", "由重力求质量"),
  explanation: t(
    `A spring scale measures weight, in newtons. To find the mass, divide by the field strength:

$$m = \\frac{W}{g}.$$

A box that weighs $49\\ \\mathrm{N}$ on the Earth has mass $\\frac{49}{9.8} = 5\\ \\mathrm{kg}$. The same box would weigh only $8\\ \\mathrm{N}$ on the Moon, but its mass is still $5\\ \\mathrm{kg}$.

> **Watch out.** Divide the weight by $g$; multiplying gives a number about a hundred times too big. A mass in kilograms is always about a tenth of the weight in newtons on the Earth.`,
    `弹簧测力计测量的是重力，单位是牛顿。要求质量，就除以 $g$：

$$m = \\frac{G}{g}.$$

在地球上重 $49\\ \\mathrm{N}$ 的箱子，质量为 $\\frac{49}{9.8} = 5\\ \\mathrm{kg}$。同一个箱子在月球上只重 $8\\ \\mathrm{N}$，但质量仍是 $5\\ \\mathrm{kg}$。

> **注意。** 要用重力除以 $g$；乘以 $g$ 得到的数大了约一百倍。在地球上，以千克为单位的质量总是约为以牛顿为单位的重力的十分之一。`,
  ),
  generate(rng) {
    const place = rng.cycle(places);
    const load = rng.pick(loads);
    const m = Q.parse(rng.pick(load.m));
    const gp = Q.parse(place.g);
    const w = m.mul(gp);
    return quantityProblem({
      prompt: t(
        `${load.en[0]?.toUpperCase()}${load.en.slice(1)} hung from a spring scale ${place.en} reads $${qty(w, "N")}$. Taking $g = ${qty(gp, "N/kg")}$ there, what is its mass?`,
        `${place.zh}，把${load.zh}挂在弹簧测力计上，示数为 $${qty(w, "N")}$。那里取 $g = ${qty(gp, "N/kg")}$，它的质量是多少？`,
      ),
      answer: m,
      unit: "kg",
      mistakes: [
        { value: w.mul(gp), why: t("Divide the weight by $g$: $m = W/g$.", "要用重力除以 $g$：$m = G/g$。") },
        { value: w, why: t("This is the weight in newtons. The mass is $W/g$.", "这是以牛顿为单位的重力。质量是 $G/g$。") },
        ...(place.g === "9.8"
          ? []
          : [{ value: w.div(g), why: t("Use the field strength of the place where it was weighed.", "要用称量之处的 $g$。") }]),
      ],
      solution: t(
        `The scale gives the weight; the mass is the weight divided by the field strength:

$$m = \\frac{W}{g} = \\frac{${show(w)}}{${show(gp)}} ${approx(m)} ${qty(m, "kg")}.$$

**Check.** $${show(m)} \\times ${show(gp)} ${approx(w)} ${show(w)}\\ \\mathrm{N}$, the reading. ✓`,
        `测力计的示数是重力；质量等于重力除以 $g$：

$$m = \\frac{G}{g} = \\frac{${show(w)}}{${show(gp)}} ${approx(m)} ${qty(m, "kg")}.$$

**检验。** $${show(m)} \\times ${show(gp)} ${approx(w)} ${show(w)}\\ \\mathrm{N}$，正是示数。✓`,
      ),
    });
  },
};

/** Trip is a body taken somewhere else, with what happens to its weight there. */
interface Trip {
  readonly en: string;
  readonly zh: string;
  readonly weight: "less" | "more" | "none";
  readonly reason: Text;
}

const trips: readonly Trip[] = [
  {
    en: "the Moon",
    zh: "月球",
    weight: "less",
    reason: t(
      "the Moon's field strength, $1.6\\ \\mathrm{N/kg}$, is smaller than the Earth's",
      "月球的 $g$ 为 $1.6\\ \\mathrm{N/kg}$，比地球的小",
    ),
  },
  {
    en: "the cloud tops of Jupiter",
    zh: "木星的云层顶部",
    weight: "more",
    reason: t(
      "Jupiter's field strength, about $25\\ \\mathrm{N/kg}$, is larger than the Earth's",
      "木星的 $g$ 约为 $25\\ \\mathrm{N/kg}$，比地球的大",
    ),
  },
  {
    en: "Mars",
    zh: "火星",
    weight: "less",
    reason: t(
      "Mars's field strength, $3.7\\ \\mathrm{N/kg}$, is smaller than the Earth's",
      "火星的 $g$ 为 $3.7\\ \\mathrm{N/kg}$，比地球的小",
    ),
  },
  {
    en: "deep space, far from any star or planet",
    zh: "远离任何恒星和行星的深空",
    weight: "none",
    reason: t("far from every planet and star the gravitational field is almost zero", "远离一切行星和恒星的地方，引力场几乎为零"),
  },
];

const travellers = [
  { en: "An astronaut", zh: "一名宇航员" },
  { en: "A rover", zh: "一台探测车" },
  { en: "A box of instruments", zh: "一箱仪器" },
  { en: "A water tank", zh: "一个水箱" },
] as const;

const massOrWeight: KnowledgePointDef = {
  id: "mass-and-weight-elsewhere",
  title: t("Mass and weight in other places", "在别处的质量和重力"),
  explanation: t(
    `Mass does not depend on where a body is: a $70\\ \\mathrm{kg}$ astronaut is $70\\ \\mathrm{kg}$ on the Earth, on the Moon and in deep space. Weight does, because $W = mg$ and $g$ changes from place to place:

| Place | $g$ in $\\mathrm{N/kg}$ | Weight of $70\\ \\mathrm{kg}$ |
| :--- | ---: | ---: |
| Earth | $9.8$ | $686\\ \\mathrm{N}$ |
| Mars | $3.7$ | $259\\ \\mathrm{N}$ |
| Moon | $1.6$ | $112\\ \\mathrm{N}$ |
| Deep space | about $0$ | about $0$ |

A balance, which compares masses, reads the same everywhere; a spring scale, which measures weight, does not.

> **Watch out.** Being lighter on the Moon is a change of weight, not of mass: no matter is lost on the way.`,
    `质量与物体所处的位置无关：$70\\ \\mathrm{kg}$ 的宇航员在地球上、月球上和深空中都是 $70\\ \\mathrm{kg}$。重力却与位置有关，因为 $G = mg$，而 $g$ 随地方而变：

| 地点 | $g$（$\\mathrm{N/kg}$） | $70\\ \\mathrm{kg}$ 所受重力 |
| :--- | ---: | ---: |
| 地球 | $9.8$ | $686\\ \\mathrm{N}$ |
| 火星 | $3.7$ | $259\\ \\mathrm{N}$ |
| 月球 | $1.6$ | $112\\ \\mathrm{N}$ |
| 深空 | 约 $0$ | 约 $0$ |

天平比较的是质量，在哪里读数都相同；弹簧测力计测量的是重力，读数会变。

> **注意。** 在月球上变"轻"了，是重力变了，而不是质量变了：途中并没有丢失任何物质。`,
  ),
  generate(rng) {
    const trip = rng.cycle(trips);
    const who = rng.pick(travellers);
    const options = {
      less: t("Its mass stays the same; its weight becomes smaller.", "质量不变，重力变小。"),
      more: t("Its mass stays the same; its weight becomes larger.", "质量不变，重力变大。"),
      none: t("Its mass stays the same; its weight becomes almost zero.", "质量不变，重力几乎变为零。"),
      both: t("Its mass and its weight both become smaller.", "质量和重力都变小。"),
      same: t("Its mass and its weight both stay the same.", "质量和重力都不变。"),
    };
    const correct = options[trip.weight];
    const wrongs = (["less", "more", "none"] as const)
      .filter((k) => k !== trip.weight)
      .map((k) => ({
        text: options[k],
        why: t(`The weight changes because ${trip.reason.en}.`, `重力变化是因为${trip.reason["zh-CN"]}。`),
      }));
    return choiceProblem(rng, {
      prompt: t(
        `${who.en} is taken from the Earth to ${trip.en}. What happens to the mass and the weight?`,
        `${who.zh}从地球被送到${trip.zh}。其质量和重力怎样变化？`,
      ),
      correct,
      wrong: [
        ...wrongs.slice(0, 1),
        {
          text: options.both,
          why: t("Mass is the amount of matter, and none is lost on the way.", "质量是所含物质的多少，途中没有丢失物质。"),
        },
        { text: options.same, why: t("Weight is $mg$, and $g$ is different there.", "重力是 $mg$，而那里的 $g$ 不同。") },
      ],
      solution: t(
        `Mass is the amount of matter, so it does not change. Weight is $W = mg$, and ${trip.reason.en}.

So ${correct.en.charAt(0).toLowerCase()}${correct.en.slice(1)}

**Check.** A balance would give the same reading there as on the Earth; a spring scale would not. ✓`,
        `质量是所含物质的多少，所以不变。重力 $G = mg$，而${trip.reason["zh-CN"]}。

所以${correct["zh-CN"]}

**检验。** 在那里用天平称，读数与在地球上相同；用弹簧测力计则不同。✓`,
      ),
    });
  },
};

/** weightAndMass teaches weight as the force of gravity, W = mg, and how it differs from mass. */
export const weightAndMass: TopicDef = {
  id: "weight-and-mass",
  title: t("Weight and Mass", "重力与质量"),
  summary: t(
    "Find weight from mass and mass from weight with W = mg, and tell how each changes from place to place.",
    "用 G = mg 由质量求重力、由重力求质量，并判断两者在不同地方怎样变化。",
  ),
  strand: "mechanics",
  prerequisites: ["free-fall", "scalars-and-vectors"],
  encompasses: [{ topic: "free-fall", weight: 0.1 }],
  intro: t(
    `A **force** is a push or a pull. It has a size, measured in **newtons** ($\\mathrm{N}$), and a direction, so it is a vector. One newton is about the weight of a small apple.

The force we meet most is **weight**, the pull of the Earth on everything near it. Drop a body and its weight makes it fall with acceleration $g = 9.8\\ \\mathrm{m/s^2}$; hold it still and you feel the same pull. Weight is proportional to mass:

$$W = mg, \\qquad g = 9.8\\ \\mathrm{N/kg}\\ \\text{at the Earth's surface}.$$

($\\mathrm{N/kg}$ and $\\mathrm{m/s^2}$ are the same unit.) Mass and weight are often confused in everyday speech, but they are different quantities: mass is how much matter there is, the same everywhere; weight is a force, and depends on where you are.

In this lesson we find weight from mass and mass from weight, and see how each changes on the Moon, on other planets and in space.`,
    `**力**是推或拉。它有大小，单位是**牛顿**（$\\mathrm{N}$），也有方向，所以是矢量。一个小苹果所受的重力约为一牛顿。

最常见的力是**重力**，即地球对它附近一切物体的吸引。松手让物体下落，重力使它以 $g = 9.8\\ \\mathrm{m/s^2}$ 的加速度下落；把它拿在手里不动，你感到的也是这个力。重力与质量成正比：

$$G = mg, \\qquad \\text{地球表面}\\ g = 9.8\\ \\mathrm{N/kg}.$$

（$\\mathrm{N/kg}$ 和 $\\mathrm{m/s^2}$ 是同一个单位。）日常说话时常把质量和重力混为一谈，但它们是不同的物理量：质量是所含物质的多少，在哪里都一样；重力是力，与所在位置有关。

这节课由质量求重力、由重力求质量，并看看两者在月球上、其他行星上和太空中怎样变化。`,
  ),
  knowledgePoints: [weightFromMass, massFromWeight, massOrWeight],
};

/** Push is a body that forces act on, named in both locales. */
const pushed = [
  { en: "a crate", zh: "一个木箱" },
  { en: "a sledge", zh: "一架雪橇" },
  { en: "a trolley", zh: "一辆手推车" },
  { en: "a boat", zh: "一条船" },
] as const;

const alongALine: KnowledgePointDef = {
  id: "resultant-along-a-line",
  title: t("Resultant of forces along a line", "同一直线上力的合成"),
  explanation: t(
    `The **resultant force** on a body is the single force with the same effect as all the forces on it together, their vector sum. Along one line:

- forces in the **same** direction add: $30\\ \\mathrm{N}$ and $20\\ \\mathrm{N}$ to the right give $50\\ \\mathrm{N}$ to the right;
- forces in **opposite** directions subtract, and the resultant points the way of the larger: $30\\ \\mathrm{N}$ right and $20\\ \\mathrm{N}$ left give $10\\ \\mathrm{N}$ to the right.

{{figure 0}}

> **Watch out.** Look at the arrows before adding: two opposite forces never give a resultant larger than the bigger of them.`,
    `物体所受的**合力**，是与它所受各力共同作用效果相同的一个力，即各力的矢量和。在同一直线上：

- **同向**的力相加：向右的 $30\\ \\mathrm{N}$ 和 $20\\ \\mathrm{N}$，合力为向右的 $50\\ \\mathrm{N}$；
- **反向**的力相减，合力方向与较大的力相同：向右 $30\\ \\mathrm{N}$、向左 $20\\ \\mathrm{N}$，合力为向右的 $10\\ \\mathrm{N}$。

{{figure 0}}

> **注意。** 相加之前先看箭头方向：两个反向的力，合力绝不会比其中较大的力还大。`,
  ),
  figures: [
    fig(
      forceDiagram([
        { angle: 0, length: 66, label: "30 N" },
        { angle: 180, length: 44, label: "20 N", tone: "action" },
      ]),
      "A body pulled by 30 N to the right and 20 N to the left.",
      "一个物体受到向右 30 N 和向左 20 N 的拉力。",
    ),
  ],
  generate(rng) {
    const same = rng.cycle([false, true, false, true]);
    const body = rng.pick(pushed);
    const a = rng.pick([40, 50, 60, 75, 80, 120, 150]);
    const b = rng.pick([15, 20, 25, 30, 35]);
    const resultant = same ? a + b : a - b;
    const other = same ? a - b : a + b;
    const len = (f: number) => 24 + (46 * f) / Math.max(a, b);
    const figure = fig(
      forceDiagram([
        { angle: 0, length: len(a), label: `${a} N` },
        { angle: 180, length: len(b), label: `${b} N`, tone: "action" },
      ]),
      `${body.en}: forces of ${a} N to the right and ${b} N to the left.`,
      `${body.zh}：${a} N 的力向右，${b} N 的力向左。`,
    );
    return {
      ...quantityProblem({
        prompt: same
          ? t(
              `Two people push ${body.en} to the right, one with $${qty(a, "N")}$ and the other with $${qty(b, "N")}$. What is the size of the resultant force on it?`,
              `两个人向右推${body.zh}，一人用力 $${qty(a, "N")}$，另一人用力 $${qty(b, "N")}$。它所受合力的大小是多少？`,
            )
          : t(
              `${body.en[0]?.toUpperCase()}${body.en.slice(1)} is pulled to the right with $${qty(a, "N")}$ while a force of $${qty(b, "N")}$ pulls it to the left. What is the size of the resultant force on it?`,
              `${body.zh}受到向右 $${qty(a, "N")}$ 的拉力，同时受到向左 $${qty(b, "N")}$ 的拉力。它所受合力的大小是多少？`,
            ),
        answer: resultant,
        unit: "N",
        mistakes: [
          {
            value: other,
            why: same
              ? t("Both forces point the same way, so they add.", "两个力方向相同，要相加。")
              : t("The forces point opposite ways, so they subtract.", "两个力方向相反，要相减。"),
          },
        ],
        solution: t(
          `${same ? "Both forces point to the right, so they add" : "The forces point opposite ways, so the smaller is taken from the larger"}:

$$F = ${same ? `${a} + ${b}` : `${a} - ${b}`} = ${qty(resultant, "N")},$$

to the right.

**Check.** ${same ? `The resultant is larger than either force, as it must be when both pull the same way` : `The resultant is smaller than the larger force, $${a}\\ \\mathrm{N}$, and points its way`}. ✓`,
          `${same ? "两个力都向右，要相加" : "两个力方向相反，用较大的力减去较小的力"}：

$$F = ${same ? `${a} + ${b}` : `${a} - ${b}`} = ${qty(resultant, "N")},$$

方向向右。

**检验。** ${same ? "合力比每个分力都大，同向的两个力理应如此" : `合力比较大的力 $${a}\\ \\mathrm{N}$ 小，方向与它相同`}。✓`,
        ),
      }),
      ...(!same && { figure }),
    };
  },
};

const perpendicularForces: KnowledgePointDef = {
  id: "resultant-of-perpendicular-forces",
  title: t("Resultant of two perpendicular forces", "两个互相垂直的力的合成"),
  explanation: t(
    `Two forces at right angles add as vectors: draw them nose to tail, and the resultant is the hypotenuse of the right triangle they make:

$$F = \\sqrt{F_1^{2} + F_2^{2}}.$$

Forces of $30\\ \\mathrm{N}$ east and $40\\ \\mathrm{N}$ north have a resultant of $\\sqrt{900 + 1600} = 50\\ \\mathrm{N}$, pointing between them, closer to the larger.

> **Watch out.** $30 + 40 = 70\\ \\mathrm{N}$ would be right only if the forces pointed the same way. At right angles the resultant is less than the sum and more than either force.`,
    `两个互相垂直的力按矢量相加：把它们首尾相接，合力就是它们构成的直角三角形的斜边：

$$F = \\sqrt{F_1^{2} + F_2^{2}}.$$

向东 $30\\ \\mathrm{N}$ 和向北 $40\\ \\mathrm{N}$ 的两个力，合力为 $\\sqrt{900 + 1600} = 50\\ \\mathrm{N}$，方向在两者之间，偏向较大的力。

> **注意。** 只有两个力同向时，$30 + 40 = 70\\ \\mathrm{N}$ 才对。互相垂直时，合力比两力之和小，又比每个力都大。`,
  ),
  generate(rng) {
    const pair = rng.cycle([
      [30, 40],
      [60, 80],
      [50, 120],
      [12, 9],
      [20, 15],
      [25, 40],
      [70, 30],
      [8, 6],
    ] as const);
    const [a, b] = pair;
    const r = decimal(Math.hypot(a, b));
    const sum = a * a + b * b;
    const body = rng.pick(pushed);
    const scale = 75 / Math.max(a, b);
    return {
      ...quantityProblem({
        prompt: t(
          `Two ropes pull ${body.en} across level ice: one with $${qty(a, "N")}$ due east and the other with $${qty(b, "N")}$ due north. What is the size of the resultant force?`,
          `两根绳子在水平冰面上拉${body.zh}：一根向正东拉，拉力 $${qty(a, "N")}$；另一根向正北拉，拉力 $${qty(b, "N")}$。合力的大小是多少？`,
        ),
        answer: r,
        unit: "N",
        mistakes: [
          {
            value: a + b,
            why: t(
              "The forces are at right angles: add them as vectors, $\\sqrt{F_1^{2} + F_2^{2}}$.",
              "两个力互相垂直：要按矢量相加，$\\sqrt{F_1^{2} + F_2^{2}}$。",
            ),
          },
          { value: Math.abs(a - b), why: t("The forces are at right angles, not opposite.", "两个力互相垂直，而不是方向相反。") },
          { value: sum, why: t("This is $F^{2}$. Take its square root.", "这是 $F^{2}$。还要开平方。") },
        ],
        solution: t(
          `The two forces are at right angles, so the resultant is the hypotenuse:

$$F = \\sqrt{${a}^{2} + ${b}^{2}} = \\sqrt{${sum}} ${approx(r)} ${qty(r, "N")}.$$

**Check.** $${show(r)}\\ \\mathrm{N}$ is more than either force and less than their sum, $${a + b}\\ \\mathrm{N}$. ✓`,
          `两个力互相垂直，合力是斜边：

$$F = \\sqrt{${a}^{2} + ${b}^{2}} = \\sqrt{${sum}} ${approx(r)} ${qty(r, "N")}.$$

**检验。** $${show(r)}\\ \\mathrm{N}$ 比每个力都大，又比两力之和 $${a + b}\\ \\mathrm{N}$ 小。✓`,
        ),
      }),
      figure: fig(
        forceDiagram([
          { angle: 0, length: a * scale, label: `${a} N` },
          { angle: 90, length: b * scale, label: `${b} N` },
        ]),
        `Two forces on a body: ${a} N to the east and ${b} N to the north.`,
        `物体受到两个力：向东 ${a} N，向北 ${b} N。`,
      ),
    };
  },
};

const forceForAResultant: KnowledgePointDef = {
  id: "force-for-a-given-resultant",
  title: t("A force from the resultant", "由合力求一个分力"),
  explanation: t(
    `If the resultant and all but one of the forces along a line are known, the missing force is found by working back. Take one direction as positive; then

$$F_{\\text{resultant}} = F_{\\text{forward}} - F_{\\text{back}}.$$

A cyclist meets $40\\ \\mathrm{N}$ of resistance and the resultant forward is $25\\ \\mathrm{N}$, so the forward push is $25 + 40 = 65\\ \\mathrm{N}$.

> **Watch out.** The forward force must overcome the resistance **and** supply the resultant, so it is the larger of the two: subtracting the resistance from the resultant gives the wrong force.`,
    `如果知道同一直线上的合力和除一个之外的所有分力，就可以反推出这个未知的力。取一个方向为正，则

$$F_{\\text{合}} = F_{\\text{前}} - F_{\\text{后}}.$$

骑车人受到 $40\\ \\mathrm{N}$ 的阻力，向前的合力为 $25\\ \\mathrm{N}$，所以向前的推力是 $25 + 40 = 65\\ \\mathrm{N}$。

> **注意。** 向前的力既要克服阻力，**又要**提供合力，所以它比两者都大：用合力减去阻力就错了。`,
  ),
  generate(rng) {
    const movers = [
      {
        en: "A cyclist",
        zh: "骑车人",
        push: "the forward force from the pedals",
        pushZh: "蹬车产生的向前的力",
        r: [30, 40, 45, 60],
        f: [15, 20, 25, 35],
      },
      { en: "A car", zh: "一辆汽车", push: "the driving force", pushZh: "牵引力", r: [400, 600, 750, 900], f: [800, 1200, 1500, 2000] },
      {
        en: "A boat",
        zh: "一条船",
        push: "the push of the engine",
        pushZh: "发动机的推力",
        r: [250, 300, 450, 500],
        f: [150, 200, 350, 400],
      },
    ] as const;
    const mover = rng.cycle(movers);
    const resistance = rng.pick(mover.r);
    const net = rng.pick(mover.f);
    const forward = resistance + net;
    return quantityProblem({
      prompt: t(
        `${mover.en} moving forward meets a total resistance of $${qty(resistance, "N")}$, and the resultant force on it is $${qty(net, "N")}$ forward. How large is ${mover.push}?`,
        `${mover.zh}向前运动，受到的总阻力为 $${qty(resistance, "N")}$，所受合力为向前的 $${qty(net, "N")}$。${mover.pushZh}有多大？`,
      ),
      answer: forward,
      unit: "N",
      mistakes: [
        {
          value: Math.abs(net - resistance),
          why: t(
            "The forward force must overcome the resistance and supply the resultant: add them.",
            "向前的力既要克服阻力又要提供合力：两者相加。",
          ),
        },
        {
          value: net,
          why: t(
            "This is the resultant. The forward force is larger, because the resistance acts against it.",
            "这是合力。由于有阻力，向前的力比合力大。",
          ),
        },
      ],
      solution: t(
        `Take forward as positive. The resultant is the forward force minus the resistance, $F - ${resistance} = ${net}$, so

$$F = ${net} + ${resistance} = ${qty(forward, "N")}.$$

**Check.** $${forward} - ${resistance} = ${net}\\ \\mathrm{N}$ forward, the resultant given. ✓`,
        `取向前为正方向。合力等于向前的力减去阻力，$F - ${resistance} = ${net}$，所以

$$F = ${net} + ${resistance} = ${qty(forward, "N")}.$$

**检验。** $${forward} - ${resistance} = ${net}\\ \\mathrm{N}$，向前，正是已知的合力。✓`,
      ),
    });
  },
};

/** resultantForce teaches adding forces along a line and at right angles. */
export const resultantForce: TopicDef = {
  id: "resultant-force",
  title: t("Resultant Force", "合力"),
  summary: t(
    "Add forces along a line and at right angles into one resultant, and find a missing force from the resultant.",
    "把同一直线上的力和互相垂直的力合成为一个合力，并由合力求未知的分力。",
  ),
  strand: "mechanics",
  prerequisites: ["weight-and-mass", "vector-components"],
  encompasses: [{ topic: "vector-components", weight: 0.2 }],
  intro: t(
    `A body usually has several forces on it at once: a car has the push of the road on its tyres, air resistance and its weight; a kite has the wind, the string and gravity. What happens to the body depends only on their combined effect, the **resultant force**.

Because forces are vectors, the resultant is their **vector sum**:

- along one line, add the forces one way and subtract those the other way;
- at right angles, use Pythagoras;
- in general, add components, as for any vectors.

Drawing each force as an arrow from the body, in a **force diagram**, makes it clear which way each one acts.

In this lesson we find the resultant of forces along a line and at right angles, and work back from a resultant to a missing force.`,
    `物体通常同时受到几个力：汽车受到路面对轮胎的推力、空气阻力和重力；风筝受到风力、线的拉力和重力。物体怎样运动只取决于这些力共同的效果，即**合力**。

力是矢量，所以合力是它们的**矢量和**：

- 在同一直线上，同向的力相加，反向的力相减；
- 互相垂直时，用勾股定理；
- 一般情况下，像其他矢量一样按分量相加。

把每个力画成从物体出发的箭头，即**受力示意图**，能清楚地看出每个力的方向。

这节课求同一直线上和互相垂直的力的合力，并由合力反推未知的力。`,
  ),
  knowledgePoints: [alongALine, perpendicularForces, forceForAResultant],
};

/** Situation is a body in a state of motion, with the resultant force that motion needs. */
interface Situation {
  readonly en: string;
  readonly zh: string;
  readonly resultant: "zero" | "forward" | "backward";
}

const situations: readonly Situation[] = [
  {
    en: "A car travels along a straight level road at a steady 25 m/s.",
    zh: "汽车以 25 m/s 的速度在平直公路上匀速行驶。",
    resultant: "zero",
  },
  {
    en: "A train pulls out of a station, speeding up along a straight track.",
    zh: "火车沿直轨道驶出车站，速度越来越大。",
    resultant: "forward",
  },
  { en: "A cyclist brakes and slows down on a straight level road.", zh: "骑车人在平直的路上刹车减速。", resultant: "backward" },
  { en: "A skydiver falls at a steady terminal speed.", zh: "跳伞运动员以不变的收尾速度下落。", resultant: "zero" },
  { en: "A sprinter speeds up just after the start of a race.", zh: "短跑运动员起跑后正在加速。", resultant: "forward" },
  { en: "A hockey puck slides on rough ground and slows down.", zh: "冰球在粗糙的地面上滑行并减速。", resultant: "backward" },
  { en: "A lift rises at a constant speed between two floors.", zh: "电梯在两层楼之间匀速上升。", resultant: "zero" },
  { en: "A rocket lifts off and gathers speed as it climbs.", zh: "火箭点火升空，上升得越来越快。", resultant: "forward" },
  { en: "A ball rolls up a slope, getting slower and slower.", zh: "小球沿斜坡向上滚动，越滚越慢。", resultant: "backward" },
  {
    en: "A boat crosses a still lake in a straight line at a steady 4 m/s.",
    zh: "小船以 4 m/s 的速度在平静的湖面上匀速直线行驶。",
    resultant: "zero",
  },
  { en: "A ball rolls down a slope, getting faster and faster.", zh: "小球沿斜坡向下滚动，越滚越快。", resultant: "forward" },
  {
    en: "A train slows down as it comes into a station on a straight track.",
    zh: "火车沿直轨道进站，速度越来越小。",
    resultant: "backward",
  },
];

const balancedOrNot: KnowledgePointDef = {
  id: "resultant-force-and-motion",
  title: t("Resultant force and the state of motion", "合力与运动状态"),
  explanation: t(
    `**Newton's first law:** a body stays at rest, or keeps moving in a straight line at constant speed, unless a resultant force acts on it. So:

- at rest or at **constant velocity**: the forces are **balanced**, the resultant is zero;
- **speeding up**: the resultant points the way it moves;
- **slowing down**: the resultant points against its motion.

A car cruising at a steady $25\\ \\mathrm{m/s}$ still has forces on it, the driving force and the resistance, but they are equal and opposite.

> **Watch out.** Motion does not need a resultant force; only a **change** of motion does. A body moving steadily has a resultant of zero, not a resultant forward.`,
    `**牛顿第一定律：**一切物体总保持静止状态或匀速直线运动状态，除非有合力作用在它上面迫使它改变这种状态。所以：

- 静止或**匀速直线运动**：各力**平衡**，合力为零；
- **加速**：合力方向与运动方向相同；
- **减速**：合力方向与运动方向相反。

以 $25\\ \\mathrm{m/s}$ 匀速行驶的汽车仍然受力，即牵引力和阻力，只是两者大小相等、方向相反。

> **注意。** 维持运动不需要合力，只有**改变**运动才需要。匀速运动的物体所受合力为零，而不是向前的合力。`,
  ),
  generate(rng) {
    const s = rng.cycle(situations);
    const zero = t("The forces are balanced: the resultant is zero.", "各力平衡：合力为零。");
    const forward = t("The resultant points in the direction of motion.", "合力方向与运动方向相同。");
    const backward = t("The resultant points against the direction of motion.", "合力方向与运动方向相反。");
    const all = { zero, forward, backward };
    const why = {
      zero: t(
        "A resultant force of zero leaves the velocity unchanged; this body's velocity is changing.",
        "合力为零时速度不变；而这个物体的速度在变。",
      ),
      forward: t(
        "A resultant along the motion would speed the body up. A steady motion needs no resultant force.",
        "与运动同向的合力会使物体加速。匀速运动不需要合力。",
      ),
      backward: t("A resultant against the motion would slow the body down.", "与运动反向的合力会使物体减速。"),
    };
    const correct = all[s.resultant];
    const motion = {
      zero: t("its velocity does not change", "它的速度不变"),
      forward: t("it speeds up", "它在加速"),
      backward: t("it slows down", "它在减速"),
    }[s.resultant];
    return choiceProblem(rng, {
      prompt: t(`${s.en} Which statement about the forces is true?`, `${s.zh}关于所受的力，哪种说法正确？`),
      correct,
      wrong: (["zero", "forward", "backward"] as const).filter((k) => k !== s.resultant).map((k) => ({ text: all[k], why: why[k] })),
      order: [zero, forward, backward],
      solution: t(
        `By Newton's first law, only a resultant force changes a body's velocity. Here ${motion.en}.

So: ${correct.en.charAt(0).toLowerCase()}${correct.en.slice(1)}

**Check.** ${s.resultant === "zero" ? "The forces on it are not absent: they are equal and opposite, and cancel" : "A resultant of zero would keep the velocity constant, which it is not"}. ✓`,
        `由牛顿第一定律，只有合力才能改变物体的速度。这里${motion["zh-CN"]}。

所以：${correct["zh-CN"]}

**检验。** ${s.resultant === "zero" ? "它并非不受力：各力大小相等、方向相反，互相抵消" : "如果合力为零，速度就会保持不变，而实际并非如此"}。✓`,
      ),
    });
  },
};

/** InertiaCase is an everyday event explained by inertia. */
interface InertiaCase {
  readonly en: string;
  readonly zh: string;
  readonly right: Text;
  readonly wrong: readonly { readonly text: Text; readonly why: Text }[];
}

const inertiaCases: readonly InertiaCase[] = [
  {
    en: "A bus brakes suddenly, and the standing passengers lurch forward. Why?",
    zh: "公共汽车突然刹车，站着的乘客向前倾。为什么？",
    right: t(
      "Their bodies keep moving forward at the old speed while the bus slows.",
      "乘客的身体保持原来的速度继续向前运动，而车减速了。",
    ),
    wrong: [
      {
        text: t("A forward force pushes them when the bus brakes.", "刹车时有一个向前的力推乘客。"),
        why: t("No forward force acts: their bodies simply keep the motion they had.", "并没有向前的力：身体只是保持了原来的运动。"),
      },
      {
        text: t("The braking force acts on the passengers as well as the bus.", "刹车的力同时作用在乘客身上。"),
        why: t(
          "The brakes slow the bus; the passengers' feet are slowed only through the floor.",
          "刹车使车减速；乘客只有脚通过地板被减速。",
        ),
      },
    ],
  },
  {
    en: "A bus starts off suddenly, and the standing passengers lean backwards. Why?",
    zh: "公共汽车突然启动，站着的乘客向后仰。为什么？",
    right: t(
      "Their bodies tend to stay at rest while the bus moves forward under them.",
      "乘客的身体要保持静止，而车在乘客下方向前运动了。",
    ),
    wrong: [
      {
        text: t("A backward force pushes them when the bus starts.", "启动时有一个向后的力推乘客。"),
        why: t("No backward force acts: their bodies tend to stay where they were.", "并没有向后的力：身体只是要保持原来的静止状态。"),
      },
      {
        text: t("The air in the bus pushes them back.", "车里的空气把乘客往后推。"),
        why: t("The air moves with the bus; the cause is the passengers' own inertia.", "空气随车一起运动；原因是乘客自身的惯性。"),
      },
    ],
  },
  {
    en: "An empty supermarket trolley and a fully loaded one are both pushed from rest. Which is harder to get moving, and why?",
    zh: "从静止开始推一辆空的购物车和一辆装满的购物车。哪一辆更难推动？为什么？",
    right: t("The loaded one: it has more mass, so more inertia.", "装满的那辆：它的质量大，惯性大。"),
    wrong: [
      {
        text: t("The empty one: it is lighter, so it has more inertia.", "空的那辆：它轻，所以惯性大。"),
        why: t(
          "Inertia grows with mass: the more mass, the harder to change its motion.",
          "惯性随质量增大：质量越大，越难改变其运动状态。",
        ),
      },
      {
        text: t("Neither: inertia depends on speed, and both are at rest.", "一样难：惯性取决于速度，而两者都静止。"),
        why: t("Inertia depends only on mass, not on speed.", "惯性只取决于质量，与速度无关。"),
      },
    ],
  },
  {
    en: "A tablecloth is pulled quickly from under a set of plates, and the plates stay on the table. Why?",
    zh: "把桌布迅速从一摞盘子下面抽出，盘子仍留在桌上。为什么？",
    right: t(
      "The plates tend to stay at rest, and the brief, small friction hardly changes their motion.",
      "盘子要保持静止，短暂而微小的摩擦力几乎改变不了它们的运动。",
    ),
    wrong: [
      {
        text: t("The plates are too heavy for any force to move them.", "盘子太重，什么力都推不动它们。"),
        why: t(
          "Any resultant force changes a body's motion; here it acts too briefly to change it much.",
          "任何合力都会改变物体的运动；这里只是作用时间太短，改变很小。",
        ),
      },
      {
        text: t("Air pressure holds the plates down on the table.", "大气压把盘子压在桌上。"),
        why: t("It is the plates' inertia, not the air, that keeps them in place.", "使盘子留在原处的是它们的惯性，而不是空气。"),
      },
    ],
  },
  {
    en: "A runner cannot stop at once on crossing the finish line. Why?",
    zh: "赛跑运动员冲过终点后不能立刻停下。为什么？",
    right: t("The runner's body tends to keep moving at the speed it had.", "运动员的身体要保持原来的速度继续运动。"),
    wrong: [
      {
        text: t("A forward force keeps pushing the runner after the line.", "过线后仍有一个向前的力推着运动员。"),
        why: t(
          "No forward force is needed to keep moving; stopping needs a backward force.",
          "继续运动不需要向前的力；停下来才需要向后的力。",
        ),
      },
      {
        text: t("The runner's speed creates a force called inertia.", "运动员的速度产生了一种叫惯性的力。"),
        why: t("Inertia is not a force; it is the tendency to keep the same motion.", "惯性不是力，而是保持原有运动状态的性质。"),
      },
    ],
  },
  {
    en: "A loose hammer head is tightened by banging the end of the handle down on the floor. Why does the head move further onto the handle?",
    zh: "锤头松了，把锤柄的一端在地上撞几下，锤头就紧了。为什么锤头会套得更紧？",
    right: t("The handle stops suddenly, but the head keeps moving down.", "锤柄突然停住，锤头却继续向下运动。"),
    wrong: [
      {
        text: t("The floor pushes the head down onto the handle.", "地面把锤头向下推到锤柄上。"),
        why: t("The floor touches only the handle; the head carries on by its inertia.", "地面只碰到锤柄；锤头是由于惯性继续运动。"),
      },
      {
        text: t("The head is heavier, so gravity pulls it down harder at the moment of impact.", "锤头更重，撞击时重力把它拉得更厉害。"),
        why: t(
          "Gravity does not change at the impact; the head simply keeps moving while the handle stops.",
          "撞击时重力并不变化；只是锤柄停了，锤头还在运动。",
        ),
      },
    ],
  },
  {
    en: "A coin rests on a card on top of a glass. The card is flicked away sideways, and the coin drops into the glass. Why?",
    zh: "硬币放在杯口的卡片上，把卡片迅速向旁边弹开，硬币落入杯中。为什么？",
    right: t("The coin tends to stay at rest, so it is left behind and then falls.", "硬币要保持静止，于是留在原处，随后落下。"),
    wrong: [
      {
        text: t("The flick pushes the coin down into the glass.", "弹卡片的力把硬币向下推入杯中。"),
        why: t(
          "The flick is sideways on the card; the coin stays where it was and gravity pulls it down.",
          "弹力沿水平方向作用在卡片上；硬币留在原处，被重力拉下。",
        ),
      },
      {
        text: t("The card pulls the coin sideways with it, and the coin bounces into the glass.", "卡片把硬币一起带向旁边，硬币弹进杯里。"),
        why: t(
          "Friction on the coin acts too briefly to move it much: by inertia the coin stays put.",
          "摩擦力作用时间太短，几乎带不动硬币：由于惯性，硬币留在原处。",
        ),
      },
    ],
  },
  {
    en: "A loaded lorry needs a longer distance to stop than the same lorry empty, with the same braking force. Why?",
    zh: "同样的制动力下，满载的货车比空车需要更长的距离才能停下。为什么？",
    right: t("The loaded lorry has more mass, so more inertia, and slows down less quickly.", "满载的货车质量大，惯性大，减速较慢。"),
    wrong: [
      {
        text: t("The loaded lorry is moving faster, so it has more inertia.", "满载的货车跑得更快，所以惯性更大。"),
        why: t("Inertia depends on mass, not on speed.", "惯性取决于质量，与速度无关。"),
      },
      {
        text: t("The load pushes the lorry forward while it brakes.", "刹车时货物把货车向前推。"),
        why: t(
          "The load is part of the lorry's mass; what matters is the greater inertia of the greater mass.",
          "货物是货车质量的一部分；关键是质量大，惯性大。",
        ),
      },
    ],
  },
  {
    en: "Dust comes out of a hanging carpet when it is beaten with a stick. Why?",
    zh: "用棍子拍打挂着的地毯，灰尘就掉出来。为什么？",
    right: t(
      "The carpet is suddenly moved, but the dust tends to stay at rest and is left behind.",
      "地毯突然运动，灰尘却要保持静止，于是与地毯分开。",
    ),
    wrong: [
      {
        text: t("The stick hits the dust out of the carpet.", "棍子把灰尘直接打了出来。"),
        why: t(
          "The stick hits the carpet; the dust separates because it keeps its state of rest.",
          "棍子打的是地毯；灰尘是因为保持静止而与地毯分离。",
        ),
      },
      {
        text: t("Beating the carpet makes the dust lighter.", "拍打使灰尘变轻了。"),
        why: t("Beating changes neither the mass nor the weight of the dust.", "拍打不会改变灰尘的质量和重力。"),
      },
    ],
  },
  {
    en: "In a head-on crash, why are the people in a car protected by seat belts?",
    zh: "发生正面碰撞时，汽车里的人为什么要靠安全带保护？",
    right: t(
      "Their bodies would keep moving forward as the car stops, and the belts supply the force that slows them.",
      "汽车停下时人的身体会继续向前运动，安全带提供使人减速的力。",
    ),
    wrong: [
      {
        text: t("The crash throws the people forward with a large force.", "碰撞产生一个很大的力把人向前抛出。"),
        why: t(
          "No forward force acts on the people: they keep moving while the car stops.",
          "人并没有受到向前的力：车停了，人还在继续运动。",
        ),
      },
      {
        text: t("The belts are needed only because the people have weight.", "安全带之所以必要，只是因为人有重力。"),
        why: t(
          "Weight acts downwards; the belts are needed because of the people's inertia along the motion.",
          "重力竖直向下；需要安全带是因为人沿运动方向有惯性。",
        ),
      },
    ],
  },
];

const inertia: KnowledgePointDef = {
  id: "inertia",
  title: t("Inertia", "惯性"),
  explanation: t(
    `**Inertia** is the tendency of every body to keep its state of motion: to stay at rest, or to keep moving at the same velocity. The first law is also called the law of inertia. The more mass a body has, the greater its inertia, and the harder it is to start, stop or turn.

When a bus brakes, the bus is slowed by the brakes, but the passengers' bodies are not: they keep moving forward and lurch towards the front.

> **Watch out.** Inertia is not a force. Nothing pushes the passengers forward; they simply carry on as they were, while the bus changes speed under them. And inertia depends on mass alone, not on speed.`,
    `**惯性**是物体保持原有运动状态的性质：静止的保持静止，运动的保持原来的速度。牛顿第一定律也叫惯性定律。物体的质量越大，惯性越大，越难使它启动、停下或转向。

公共汽车刹车时，刹车使车减速，却没有使乘客的身体减速：身体继续向前运动，于是向前倾。

> **注意。** 惯性不是力。并没有什么力把乘客向前推；乘客只是保持原来的运动，而车在乘客下面改变了速度。惯性只取决于质量，与速度无关。`,
  ),
  generate(rng) {
    const c = rng.cycle(inertiaCases);
    return choiceProblem(rng, {
      prompt: t(c.en, c.zh),
      correct: c.right,
      wrong: c.wrong,
      solution: t(
        `Every body tends to keep its state of motion, and the more mass it has, the stronger that tendency: this is inertia.

So: ${c.right.en.charAt(0).toLowerCase()}${c.right.en.slice(1)}

**Check.** No extra force is needed to explain it: the body only carries on as it was until a force changes its motion. ✓`,
        `一切物体都要保持原来的运动状态，质量越大，这种趋势越强：这就是惯性。

所以：${c.right["zh-CN"]}

**检验。** 解释它不需要额外的力：物体只是保持原来的运动，直到有力改变它。✓`,
      ),
    });
  },
};

const forceAtConstantVelocity: KnowledgePointDef = {
  id: "forces-at-constant-velocity",
  title: t("Forces on a body at constant velocity", "匀速运动物体所受的力"),
  explanation: t(
    `A body at rest or moving at constant velocity has a resultant force of zero, so the forces on it cancel. Along a line, the forces one way equal the forces the other way:

- a car cruising steadily: driving force $=$ total resistance;
- a skydiver at terminal speed: air resistance $=$ weight $= mg$;
- a lift rising at a steady speed: tension in the cable $=$ weight.

A $70\\ \\mathrm{kg}$ skydiver falling at terminal speed meets an air resistance of $70 \\times 9.8 = 686\\ \\mathrm{N}$.

> **Watch out.** "The resultant is zero" does not mean "there are no forces". Each force can be large; they only cancel. Find the unknown force from the one it balances.`,
    `静止或匀速直线运动的物体所受合力为零，各力互相抵消。在同一直线上，一个方向的力等于另一个方向的力：

- 匀速行驶的汽车：牵引力 $=$ 总阻力；
- 以收尾速度下落的跳伞运动员：空气阻力 $=$ 重力 $= mg$；
- 匀速上升的电梯：钢缆的拉力 $=$ 重力。

$70\\ \\mathrm{kg}$ 的跳伞运动员以收尾速度下落时，受到的空气阻力为 $70 \\times 9.8 = 686\\ \\mathrm{N}$。

> **注意。** "合力为零"不等于"不受力"。每个力都可以很大，只是互相抵消。要由与未知力平衡的那个力求出它。`,
  ),
  generate(rng) {
    const kind = rng.cycle(["skydiver", "car", "lift", "crate"] as const);
    if (kind === "car" || kind === "crate") {
      const f = kind === "car" ? rng.pick([1500, 1800, 2400, 3200]) : rng.pick([120, 150, 180, 240]);
      const m = kind === "car" ? rng.pick([900, 1200, 1500]) : rng.pick([30, 40, 50]);
      const speed = rng.pick([20, 25, 30]);
      return quantityProblem({
        prompt:
          kind === "car"
            ? t(
                `A car of mass $${qty(m, "kg")}$ travels along a straight level road at a constant $${qty(speed, "m/s")}$. The driving force is $${qty(f, "N")}$. What is the total resistance on the car?`,
                `质量为 $${qty(m, "kg")}$ 的汽车在平直公路上以 $${qty(speed, "m/s")}$ 匀速行驶，牵引力为 $${qty(f, "N")}$。汽车受到的总阻力是多少？`,
              )
            : t(
                `A crate of mass $${qty(m, "kg")}$ is pushed across a level floor at a constant speed with a horizontal force of $${qty(f, "N")}$. What is the friction on the crate?`,
                `用 $${qty(f, "N")}$ 的水平推力推着质量为 $${qty(m, "kg")}$ 的木箱在水平地面上匀速运动。木箱受到的摩擦力是多少？`,
              ),
        answer: f,
        unit: "N",
        mistakes: [
          {
            value: 0,
            why: t(
              "The resultant is zero, but each force is not: the resistance balances the forward force.",
              "合力为零，但每个力都不为零：阻力与向前的力平衡。",
            ),
          },
          {
            value: Q.of(m).mul(g),
            why: t(
              "This is the weight, which acts vertically. The horizontal forces balance each other.",
              "这是重力，方向竖直。水平方向的力互相平衡。",
            ),
          },
        ],
        solution: t(
          `The ${kind} moves at constant velocity, so by the first law the resultant force is zero. Horizontally there are two forces, and they must be equal and opposite:

$$F_{\\text{resistance}} = F_{\\text{forward}} = ${qty(f, "N")}.$$

**Check.** $${f} - ${f} = 0$: no resultant, so no change of speed, as described. ✓`,
          `${kind === "car" ? "汽车" : "木箱"}做匀速直线运动，由牛顿第一定律，合力为零。水平方向有两个力，它们必然大小相等、方向相反：

$$F_{\\text{阻}} = F_{\\text{前}} = ${qty(f, "N")}.$$

**检验。** $${f} - ${f} = 0$：合力为零，速度不变，与题意相符。✓`,
        ),
      });
    }
    const m = kind === "skydiver" ? Q.of(rng.pick([60, 65, 72, 80, 85])) : Q.of(rng.pick([600, 750, 800, 950]));
    const w = m.mul(g);
    return quantityProblem({
      prompt:
        kind === "skydiver"
          ? t(
              `A skydiver of total mass $${qty(m, "kg")}$ falls at a steady terminal speed. Taking $g = ${qty(g, "N/kg")}$, what is the air resistance on the skydiver?`,
              `总质量为 $${qty(m, "kg")}$ 的跳伞运动员以不变的收尾速度下落。取 $g = ${qty(g, "N/kg")}$，运动员受到的空气阻力是多少？`,
            )
          : t(
              `A lift of total mass $${qty(m, "kg")}$ rises at a constant speed. Taking $g = ${qty(g, "N/kg")}$, what is the tension in the cable holding it?`,
              `总质量为 $${qty(m, "kg")}$ 的电梯匀速上升。取 $g = ${qty(g, "N/kg")}$，吊着它的钢缆的拉力是多少？`,
            ),
      answer: w,
      unit: "N",
      mistakes: [
        {
          value: m,
          why: t("This is the mass. The force balances the weight, $mg$, in newtons.", "这是质量。这个力与重力 $mg$ 平衡，单位是牛顿。"),
        },
        {
          value: 0,
          why: t(
            "The resultant is zero, but each force is not: this force balances the weight.",
            "合力为零，但每个力都不为零：这个力与重力平衡。",
          ),
        },
      ],
      solution: t(
        `The ${kind === "skydiver" ? "skydiver" : "lift"} moves at constant velocity, so the resultant force is zero: the upward force balances the weight.

$$F = mg = ${show(m)} \\times ${show(g)} ${approx(w)} ${qty(w, "N")}.$$

**Check.** Up $${show(w)}\\ \\mathrm{N}$, down $${show(w)}\\ \\mathrm{N}$: no resultant, so the speed stays the same. ✓`,
        `${kind === "skydiver" ? "跳伞运动员" : "电梯"}做匀速直线运动，合力为零：向上的力与重力平衡。

$$F = mg = ${show(m)} \\times ${show(g)} ${approx(w)} ${qty(w, "N")}.$$

**检验。** 向上 $${show(w)}\\ \\mathrm{N}$，向下 $${show(w)}\\ \\mathrm{N}$：合力为零，速度不变。✓`,
      ),
    });
  },
};

/** newtonsFirstLaw teaches the first law: balanced forces, constant velocity, and inertia. */
export const newtonsFirstLaw: TopicDef = {
  id: "newtons-first-law",
  title: t("Newton's First Law", "牛顿第一定律"),
  summary: t(
    "Relate the resultant force to a body's state of motion, explain events by inertia, and find a force on a body at constant velocity.",
    "由运动状态判断合力，用惯性解释现象，并求匀速运动物体所受的力。",
  ),
  strand: "mechanics",
  prerequisites: ["resultant-force"],
  encompasses: [{ topic: "resultant-force", weight: 0.3 }],
  intro: t(
    `For two thousand years people believed, with Aristotle, that a moving body needs a force to keep it moving: stop pushing a cart and it stops. Galileo saw that the cart stops because of friction. On smoother and smoother surfaces a rolling ball goes farther and farther; with no friction at all it would roll on forever.

Newton made this his **first law**:

> A body remains at rest, or moves in a straight line at constant speed, unless a resultant force acts on it.

So forces do not keep things moving; they **change** how things move. A body at constant velocity, like one at rest, has balanced forces on it. The tendency of a body to keep its motion is its **inertia**, and it is greater the more mass the body has.

In this lesson we tell from a body's motion what the resultant force on it must be, explain everyday events by inertia, and find the forces on bodies moving steadily.`,
    `两千年来，人们跟随亚里士多德，认为运动的物体需要力来维持运动：不推小车，它就停下。伽利略看出，小车停下是因为摩擦。表面越光滑，滚动的小球滚得越远；如果完全没有摩擦，它将永远滚下去。

牛顿把这一点总结为**第一定律**：

> 一切物体总保持静止状态或匀速直线运动状态，除非作用在它上面的合力迫使它改变这种状态。

所以，力不是维持物体运动的原因，而是**改变**物体运动状态的原因。匀速直线运动的物体与静止的物体一样，所受的力是平衡的。物体保持原有运动状态的性质叫作**惯性**，质量越大，惯性越大。

这节课由物体的运动判断它所受的合力，用惯性解释日常现象，并求匀速运动的物体所受的力。`,
  ),
  knowledgePoints: [balancedOrNot, inertia, forceAtConstantVelocity],
};

const springStiffnesses = [50, 80, 100, 120, 200, 250, 400];

const springForce: KnowledgePointDef = {
  id: "spring-force-from-extension",
  title: t("Spring force from the extension", "由伸长量求弹力"),
  explanation: t(
    `**Hooke's law:** the force needed to stretch a spring is proportional to its **extension**, how much longer it is than its natural length:

$$F = kx,$$

where $k$ is the **spring constant**, or stiffness, in $\\mathrm{N/m}$. A spring with $k = 200\\ \\mathrm{N/m}$, natural length $15.0\\ \\mathrm{cm}$, stretched to $18.0\\ \\mathrm{cm}$ has $x = 3.0\\ \\mathrm{cm} = 0.030\\ \\mathrm{m}$ and pulls back with $200 \\times 0.030 = 6.0\\ \\mathrm{N}$. The law holds up to the spring's **limit of proportionality**.

> **Watch out.** Use the extension, not the stretched length, and in metres when $k$ is in $\\mathrm{N/m}$: $200 \\times 3$ would give a force a hundred times too large.`,
    `**胡克定律：**拉伸弹簧所需的力与弹簧的**伸长量**成正比，伸长量是弹簧比原长多出的长度：

$$F = kx,$$

其中 $k$ 是弹簧的**劲度系数**，单位是 $\\mathrm{N/m}$。劲度系数 $k = 200\\ \\mathrm{N/m}$、原长 $15.0\\ \\mathrm{cm}$ 的弹簧被拉长到 $18.0\\ \\mathrm{cm}$，$x = 3.0\\ \\mathrm{cm} = 0.030\\ \\mathrm{m}$，弹力为 $200 \\times 0.030 = 6.0\\ \\mathrm{N}$。这一定律在弹簧的**弹性限度**内成立。

> **注意。** 要用伸长量而不是拉长后的长度；$k$ 的单位是 $\\mathrm{N/m}$ 时，伸长量要用米：$200 \\times 3$ 得到的力大了一百倍。`,
  ),
  generate(rng) {
    const k = rng.cycle(springStiffnesses);
    const natural = rng.pick([10, 12, 15, 20, 25]);
    const stretch = Q.parse(rng.pick(["2.0", "3.0", "4.0", "5.0", "2.5", "6.0", "1.5"]));
    const stretched = Q.of(natural).add(stretch);
    const x = stretch.div(Q.of(100));
    const f = Q.of(k).mul(x);
    return quantityProblem({
      prompt: t(
        `A spring of spring constant $${qty(k, "N/m")}$ has a natural length of $${qty(natural, "cm")}$. It is stretched to a length of $${qty(stretched, "cm")}$. What force does it exert?`,
        `一根弹簧的劲度系数为 $${qty(k, "N/m")}$，原长 $${qty(natural, "cm")}$。把它拉长到 $${qty(stretched, "cm")}$，它产生的弹力是多少？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        {
          value: Q.of(k).mul(stretched).div(Q.of(100)),
          why: t("Use the extension, the increase in length, not the stretched length.", "要用伸长量，即增加的长度，而不是拉长后的长度。"),
        },
        {
          value: Q.of(k).mul(stretch),
          why: t("Convert the extension to metres first: $k$ is in newtons per metre.", "先把伸长量换算成米：$k$ 的单位是牛每米。"),
        },
      ],
      solution: t(
        `The extension is $x = ${show(stretched)} - ${natural} = ${show(stretch)}\\ \\mathrm{cm} = ${show(x)}\\ \\mathrm{m}$. By Hooke's law,

$$F = kx = ${k} \\times ${show(x)} ${approx(f)} ${qty(f, "N")}.$$

**Check.** Twice the extension would need twice the force, $${show(f.mul(Q.of(2)))}\\ \\mathrm{N}$; and $${show(f)} \\div ${k} = ${show(x)}\\ \\mathrm{m}$. ✓`,
        `伸长量 $x = ${show(stretched)} - ${natural} = ${show(stretch)}\\ \\mathrm{cm} = ${show(x)}\\ \\mathrm{m}$。由胡克定律，

$$F = kx = ${k} \\times ${show(x)} ${approx(f)} ${qty(f, "N")}.$$

**检验。** 伸长量加倍，所需的力也加倍，为 $${show(f.mul(Q.of(2)))}\\ \\mathrm{N}$；且 $${show(f)} \\div ${k} = ${show(x)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

const springConstant: KnowledgePointDef = {
  id: "spring-constant-from-a-load",
  title: t("Spring constant from a hanging load", "由悬挂的重物求劲度系数"),
  explanation: t(
    `Hang a mass $m$ on a spring and let it come to rest: the spring then pulls up with a force equal to the weight, $kx = mg$. So the spring constant is

$$k = \\frac{mg}{x}.$$

A $0.50\\ \\mathrm{kg}$ mass that stretches a spring by $4.0\\ \\mathrm{cm}$ gives $k = \\frac{0.50 \\times 9.8}{0.040} \\approx 123\\ \\mathrm{N/m}$.

{{figure 0}}

> **Watch out.** The force is the weight $mg$, in newtons, not the mass; and the extension must be in metres.`,
    `把质量为 $m$ 的物体挂在弹簧上，静止时弹簧向上的拉力等于重力，$kx = mg$。所以劲度系数为

$$k = \\frac{mg}{x}.$$

$0.50\\ \\mathrm{kg}$ 的物体使弹簧伸长 $4.0\\ \\mathrm{cm}$，则 $k = \\frac{0.50 \\times 9.8}{0.040} \\approx 123\\ \\mathrm{N/m}$。

{{figure 0}}

> **注意。** 力是重力 $mg$，单位是牛顿，而不是质量；伸长量要用米。`,
  ),
  figures: [
    fig(
      spring("m", "x"),
      "A mass m hanging on a spring, which it stretches by x beyond its natural length.",
      "质量为 m 的物体挂在弹簧上，使弹簧比原长伸长 x。",
    ),
  ],
  generate(rng) {
    const m = Q.parse(rng.cycle(["0.10", "0.20", "0.25", "0.40", "0.50", "0.30"]));
    const stretch = Q.parse(rng.pick(["2.0", "2.5", "4.0", "5.0", "8.0"]));
    const x = stretch.div(Q.of(100));
    const k = m.mul(g).div(x);
    return {
      ...quantityProblem({
        prompt: t(
          `A mass of $${qty(m, "kg")}$ hangs at rest on a spring and stretches it by $${qty(stretch, "cm")}$. Taking $g = ${qty(g, "N/kg")}$, what is the spring constant?`,
          `质量为 $${qty(m, "kg")}$ 的物体静止地挂在弹簧上，使弹簧伸长 $${qty(stretch, "cm")}$。取 $g = ${qty(g, "N/kg")}$，弹簧的劲度系数是多少？`,
        ),
        answer: k,
        unit: "N/m",
        mistakes: [
          { value: m.div(x), why: t("The force on the spring is the weight $mg$, not the mass.", "弹簧受到的力是重力 $mg$，而不是质量。") },
          { value: m.mul(g).div(stretch), why: t("Convert the extension to metres before dividing.", "相除之前先把伸长量换算成米。") },
        ],
        solution: t(
          `At rest the spring's pull balances the weight: $kx = mg$. The weight is $${show(m)} \\times ${show(g)} ${approx(m.mul(g))} ${qty(m.mul(g), "N")}$ and the extension $${show(x)}\\ \\mathrm{m}$, so

$$k = \\frac{mg}{x} = \\frac{${show(m.mul(g))}}{${show(x)}} ${approx(k)} ${qty(k, "N/m")}.$$

**Check.** $${show(k)} \\times ${show(x)} ${approx(k.mul(x))} ${show(k.mul(x))}\\ \\mathrm{N}$, the weight. ✓`,
          `静止时弹簧的拉力与重力平衡：$kx = mg$。重力为 $${show(m)} \\times ${show(g)} ${approx(m.mul(g))} ${qty(m.mul(g), "N")}$，伸长量为 $${show(x)}\\ \\mathrm{m}$，所以

$$k = \\frac{mg}{x} = \\frac{${show(m.mul(g))}}{${show(x)}} ${approx(k)} ${qty(k, "N/m")}.$$

**检验。** $${show(k)} \\times ${show(x)} ${approx(k.mul(x))} ${show(k.mul(x))}\\ \\mathrm{N}$，正是重力。✓`,
        ),
      }),
      figure: fig(
        spring(`${show(m)} kg`, `${show(stretch)} cm`, 11 * stretch.toNumber()),
        `A ${show(m)} kg mass stretching a spring by ${show(stretch)} cm.`,
        `${show(m)} kg 的物体使弹簧伸长 ${show(stretch)} cm。`,
      ),
    };
  },
};

const lengthUnderLoad: KnowledgePointDef = {
  id: "length-of-a-loaded-spring",
  title: t("Length of a loaded spring", "受力后弹簧的长度"),
  explanation: t(
    `To find how long a spring becomes under a force $F$, find the extension first, then add it to the natural length:

$$x = \\frac{F}{k}, \\qquad L = L_0 + x.$$

A spring of natural length $20.0\\ \\mathrm{cm}$ and $k = 150\\ \\mathrm{N/m}$, pulled with $4.5\\ \\mathrm{N}$, stretches $x = \\frac{4.5}{150} = 0.030\\ \\mathrm{m} = 3.0\\ \\mathrm{cm}$, to a length of $23.0\\ \\mathrm{cm}$.

> **Watch out.** $\\frac{F}{k}$ is the extension, not the length. Add the natural length, in the same unit.`,
    `要求弹簧在力 $F$ 作用下的长度，先求伸长量，再加上原长：

$$x = \\frac{F}{k}, \\qquad L = L_0 + x.$$

原长 $20.0\\ \\mathrm{cm}$、$k = 150\\ \\mathrm{N/m}$ 的弹簧受到 $4.5\\ \\mathrm{N}$ 的拉力，伸长 $x = \\frac{4.5}{150} = 0.030\\ \\mathrm{m} = 3.0\\ \\mathrm{cm}$，长度变为 $23.0\\ \\mathrm{cm}$。

> **注意。** $\\frac{F}{k}$ 是伸长量，而不是长度。还要加上原长，单位要统一。`,
  ),
  generate(rng) {
    const k = rng.cycle(springStiffnesses);
    const natural = Q.of(rng.pick([10, 12, 15, 20, 25]));
    const stretch = Q.parse(rng.pick(["2.0", "3.0", "4.0", "5.0", "1.5", "2.5"]));
    const f = Q.of(k).mul(stretch).div(Q.of(100));
    const length = natural.add(stretch);
    return quantityProblem({
      prompt: t(
        `A spring of natural length $${qty(natural, "cm")}$ and spring constant $${qty(k, "N/m")}$ is pulled with a force of $${qty(f, "N")}$. How long is it then?`,
        `一根弹簧原长 $${qty(natural, "cm")}$，劲度系数为 $${qty(k, "N/m")}$，受到 $${qty(f, "N")}$ 的拉力。这时它有多长？`,
      ),
      answer: length,
      unit: "cm",
      mistakes: [
        {
          value: stretch,
          why: t("This is the extension. Add the natural length to get the length.", "这是伸长量。还要加上原长才是长度。"),
        },
        { value: natural.sub(stretch), why: t("A pull stretches the spring: add the extension.", "拉力使弹簧伸长：要加上伸长量。") },
        {
          value: natural.add(f.div(Q.of(k))),
          why: t(
            "$\\frac{F}{k}$ is in metres; convert it to centimetres before adding.",
            "$\\frac{F}{k}$ 的单位是米；相加之前先换算成厘米。",
          ),
        },
      ],
      solution: t(
        `First the extension, by Hooke's law: $x = \\frac{F}{k} = \\frac{${show(f)}}{${k}} = ${show(stretch.div(Q.of(100)))}\\ \\mathrm{m} = ${qty(stretch, "cm")}$. Then add the natural length:

$$L = L_0 + x = ${show(natural)} + ${show(stretch)} = ${qty(length, "cm")}.$$

**Check.** $${k} \\times ${show(stretch.div(Q.of(100)))} = ${show(f)}\\ \\mathrm{N}$, the force given. ✓`,
        `先由胡克定律求伸长量：$x = \\frac{F}{k} = \\frac{${show(f)}}{${k}} = ${show(stretch.div(Q.of(100)))}\\ \\mathrm{m} = ${qty(stretch, "cm")}$。再加上原长：

$$L = L_0 + x = ${show(natural)} + ${show(stretch)} = ${qty(length, "cm")}.$$

**检验。** $${k} \\times ${show(stretch.div(Q.of(100)))} = ${show(f)}\\ \\mathrm{N}$，正是已知的力。✓`,
      ),
    });
  },
};

/** hookesLaw teaches the force of a stretched spring, F = kx. */
export const hookesLaw: TopicDef = {
  id: "hookes-law",
  title: t("Hooke's Law", "胡克定律"),
  summary: t(
    "Use F = kx to find the force of a stretched spring, its spring constant from a hanging load, and its length under a load.",
    "用 F = kx 求弹簧的弹力、由悬挂的重物求劲度系数，以及受力后弹簧的长度。",
  ),
  strand: "mechanics",
  prerequisites: ["weight-and-mass"],
  encompasses: [{ topic: "weight-and-mass", weight: 0.2 }],
  intro: t(
    `Stretch a spring and it pulls back; squash it and it pushes back. This force of a body that has been deformed and tries to return to its shape is an **elastic force**, and it is everywhere: in springs and rubber bands, in a stretched rope, in a table top that bends a little under a book.

In 1678 Robert Hooke found that for a spring the force grows in step with the stretch: double the extension and the force doubles. **Hooke's law** writes it as

$$F = kx,$$

with $x$ the extension and $k$ the **spring constant**, large for a stiff spring and small for a soft one. A spring scale works this way: its scale is even because the extension is proportional to the force. Beyond the **limit of proportionality** the law fails, and stretched too far the spring no longer returns to its length.

In this lesson we find the force of a stretched spring, measure a spring constant with a hanging mass, and find the length of a spring under a load.`,
    `拉伸弹簧，它会往回拉；压缩弹簧，它会往外推。发生形变的物体要恢复原状而产生的力叫作**弹力**，它无处不在：弹簧和橡皮筋里、拉紧的绳子里、放着书而稍稍弯曲的桌面里。

1678 年，罗伯特·胡克发现，弹簧的弹力与伸长量同步增大：伸长量加倍，弹力也加倍。**胡克定律**写作

$$F = kx,$$

其中 $x$ 是伸长量，$k$ 是**劲度系数**：硬弹簧的 $k$ 大，软弹簧的 $k$ 小。弹簧测力计就是这样工作的：伸长量与力成正比，所以它的刻度是均匀的。超出**弹性限度**，定律就不再成立，拉得太长的弹簧也不能恢复原长。

这节课求拉伸弹簧的弹力，用悬挂的重物测劲度系数，并求受力后弹簧的长度。`,
  ),
  knowledgePoints: [springForce, springConstant, lengthUnderLoad],
};

/** Vehicle is a body accelerated by a driving force against a resistance. */
const vehicles = [
  { en: "A car", zh: "一辆汽车", m: [900, 1200, 1500], f: [2400, 3000, 3600, 4500], r: [300, 600, 900] },
  { en: "A van", zh: "一辆厢式货车", m: [2000, 2500, 3000], f: [5000, 6000, 7500], r: [500, 800, 1000] },
  { en: "A tractor", zh: "一台拖拉机", m: [2000, 2500, 3000], f: [4000, 5000, 6000], r: [1000, 1200, 1500] },
] as const;

const accelerationFromForce: KnowledgePointDef = {
  id: "acceleration-from-the-resultant-force",
  title: t("Acceleration from the resultant force", "由合力求加速度"),
  explanation: t(
    `**Newton's second law:** the acceleration of a body is proportional to the resultant force on it and inversely proportional to its mass, and points the way of the resultant:

$$a = \\frac{F_{\\text{resultant}}}{m}, \\qquad F = ma.$$

One newton is the resultant force that gives $1\\ \\mathrm{kg}$ an acceleration of $1\\ \\mathrm{m/s^2}$. A $1200\\ \\mathrm{kg}$ car with a driving force of $3000\\ \\mathrm{N}$ and resistance of $600\\ \\mathrm{N}$ has a resultant of $2400\\ \\mathrm{N}$ and accelerates at $\\frac{2400}{1200} = 2.0\\ \\mathrm{m/s^2}$.

{{figure 0}}

> **Watch out.** Use the **resultant** force, not the driving force alone: the resistance takes away part of it.`,
    `**牛顿第二定律：**物体加速度的大小跟它所受的合力成正比，跟它的质量成反比，加速度的方向跟合力的方向相同：

$$a = \\frac{F_{\\text{合}}}{m}, \\qquad F = ma.$$

使质量为 $1\\ \\mathrm{kg}$ 的物体产生 $1\\ \\mathrm{m/s^2}$ 加速度的合力就是 $1\\ \\mathrm{N}$。$1200\\ \\mathrm{kg}$ 的汽车，牵引力 $3000\\ \\mathrm{N}$，阻力 $600\\ \\mathrm{N}$，合力为 $2400\\ \\mathrm{N}$，加速度为 $\\frac{2400}{1200} = 2.0\\ \\mathrm{m/s^2}$。

{{figure 0}}

> **注意。** 要用**合力**，而不只是牵引力：阻力抵消了它的一部分。`,
  ),
  figures: [
    fig(
      forceDiagram(
        [
          { angle: 0, length: 66, label: "3000 N" },
          { angle: 180, length: 28, label: "600 N", tone: "action" },
        ],
        "1200 kg",
      ),
      "A 1200 kg car with a driving force of 3000 N forward and a resistance of 600 N backward.",
      "1200 kg 的汽车受到向前 3000 N 的牵引力和向后 600 N 的阻力。",
    ),
  ],
  generate(rng) {
    const v = rng.cycle(vehicles);
    const m = Q.of(rng.pick(v.m));
    const f = Q.of(rng.pick(v.f));
    const r = Q.of(rng.pick(v.r));
    const net = f.sub(r);
    const a = net.div(m);
    return {
      ...quantityProblem({
        prompt: t(
          `${v.en} of mass $${qty(m, "kg")}$ has a driving force of $${qty(f, "N")}$ and meets a total resistance of $${qty(r, "N")}$ on a level road. What is its acceleration?`,
          `质量为 $${qty(m, "kg")}$ 的${v.zh.slice(2)}在水平路面上行驶，牵引力为 $${qty(f, "N")}$，受到的总阻力为 $${qty(r, "N")}$。它的加速度是多少？`,
        ),
        answer: a,
        unit: "m/s^2",
        mistakes: [
          { value: f.div(m), why: t("Use the resultant force: take away the resistance first.", "要用合力：先减去阻力。") },
          {
            value: f.add(r).div(m),
            why: t("The resistance acts backwards: subtract it from the driving force.", "阻力向后：要从牵引力中减去它。"),
          },
          { value: m.div(net), why: t("$a = F/m$: divide the force by the mass.", "$a = F/m$：用力除以质量。") },
        ],
        solution: t(
          `The resultant force is the driving force minus the resistance: $F = ${show(f)} - ${show(r)} = ${qty(net, "N")}$ forward. By the second law,

$$a = \\frac{F}{m} = \\frac{${show(net)}}{${show(m)}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** $ma = ${show(m)} \\times ${show(a)} ${approx(m.mul(a))} ${show(m.mul(a))}\\ \\mathrm{N}$, the resultant. ✓`,
          `合力等于牵引力减去阻力：$F = ${show(f)} - ${show(r)} = ${qty(net, "N")}$，向前。由牛顿第二定律，

$$a = \\frac{F}{m} = \\frac{${show(net)}}{${show(m)}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** $ma = ${show(m)} \\times ${show(a)} ${approx(m.mul(a))} ${show(m.mul(a))}\\ \\mathrm{N}$，正是合力。✓`,
        ),
      }),
      figure: fig(
        forceDiagram(
          [
            { angle: 0, length: 66, label: `${show(f)} N` },
            { angle: 180, length: 14 + (52 * r.toNumber()) / f.toNumber(), label: `${show(r)} N`, tone: "action" },
          ],
          `${show(m)} kg`,
        ),
        `A ${show(m)} kg vehicle with ${show(f)} N forward and ${show(r)} N backward.`,
        `${show(m)} kg 的车受到向前 ${show(f)} N、向后 ${show(r)} N 的力。`,
      ),
    };
  },
};

const forceForAnAcceleration: KnowledgePointDef = {
  id: "driving-force-for-an-acceleration",
  title: t("Driving force for an acceleration", "产生一定加速度所需的牵引力"),
  explanation: t(
    `To give a body an acceleration $a$ against a resistance $R$, the forward force must supply the resultant $ma$ **and** overcome the resistance:

$$F - R = ma, \\qquad F = ma + R.$$

A $1000\\ \\mathrm{kg}$ car accelerating at $1.5\\ \\mathrm{m/s^2}$ against $500\\ \\mathrm{N}$ of resistance needs $F = 1000 \\times 1.5 + 500 = 2000\\ \\mathrm{N}$.

> **Watch out.** $ma$ is the resultant, not the driving force. With resistance present, the driving force is larger by $R$.`,
    `要使物体在阻力 $R$ 作用下产生加速度 $a$，向前的力既要提供合力 $ma$，**又要**克服阻力：

$$F - R = ma, \\qquad F = ma + R.$$

$1000\\ \\mathrm{kg}$ 的汽车克服 $500\\ \\mathrm{N}$ 的阻力、以 $1.5\\ \\mathrm{m/s^2}$ 加速，需要 $F = 1000 \\times 1.5 + 500 = 2000\\ \\mathrm{N}$。

> **注意。** $ma$ 是合力，不是牵引力。有阻力时，牵引力要再大 $R$。`,
  ),
  generate(rng) {
    const v = rng.cycle(vehicles);
    const m = Q.of(rng.pick(v.m));
    const a = Q.parse(rng.pick(["0.5", "1.2", "1.5", "2.0", "2.5", "0.8"]));
    const r = Q.of(rng.pick(v.r));
    const f = m.mul(a).add(r);
    return quantityProblem({
      prompt: t(
        `${v.en} of mass $${qty(m, "kg")}$ accelerates at $${qty(a, "m/s^2")}$ along a level road against a total resistance of $${qty(r, "N")}$. What driving force is needed?`,
        `质量为 $${qty(m, "kg")}$ 的${v.zh.slice(2)}在水平路面上以 $${qty(a, "m/s^2")}$ 的加速度行驶，受到的总阻力为 $${qty(r, "N")}$。需要多大的牵引力？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        {
          value: m.mul(a),
          why: t("$ma$ is the resultant force. The driving force must also overcome the resistance.", "$ma$ 是合力。牵引力还要克服阻力。"),
        },
        {
          value: m.mul(a).sub(r).abs(),
          why: t("The resistance acts against the motion: add it to $ma$.", "阻力与运动方向相反：要把它加到 $ma$ 上。"),
        },
      ],
      solution: t(
        `Take forward as positive. The resultant is $F - R$, and by the second law it equals $ma$:

$$F = ma + R = ${show(m)} \\times ${show(a)} + ${show(r)} = ${show(m.mul(a))} + ${show(r)} = ${qty(f, "N")}.$$

**Check.** $\\frac{${show(f)} - ${show(r)}}{${show(m)}} = ${show(a)}\\ \\mathrm{m/s^2}$, the acceleration given. ✓`,
        `取向前为正方向。合力为 $F - R$，由牛顿第二定律，它等于 $ma$：

$$F = ma + R = ${show(m)} \\times ${show(a)} + ${show(r)} = ${show(m.mul(a))} + ${show(r)} = ${qty(f, "N")}.$$

**检验。** $\\frac{${show(f)} - ${show(r)}}{${show(m)}} = ${show(a)}\\ \\mathrm{m/s^2}$，正是已知的加速度。✓`,
      ),
    });
  },
};

const forceFromMotion: KnowledgePointDef = {
  id: "force-from-a-change-of-velocity",
  title: t("Force from a change of velocity", "由速度变化求力"),
  explanation: t(
    `When a problem gives the motion instead of the acceleration, find the acceleration first with the equations of motion, then the force with $F = ma$. For a change of velocity in a time $t$:

$$a = \\frac{v - u}{t}, \\qquad F = ma.$$

A $1200\\ \\mathrm{kg}$ car braking from $20\\ \\mathrm{m/s}$ to rest in $4.0\\ \\mathrm{s}$ has $a = \\frac{0 - 20}{4.0} = -5.0\\ \\mathrm{m/s^2}$, so the resultant braking force is $1200 \\times 5.0 = 6000\\ \\mathrm{N}$, backwards.

> **Watch out.** $m \\times v$ is not a force: divide the change of velocity by the time first to get the acceleration.`,
    `如果题目给出的是运动情况而不是加速度，先用运动学公式求加速度，再用 $F = ma$ 求力。速度在时间 $t$ 内发生变化时：

$$a = \\frac{v - v_0}{t}, \\qquad F = ma.$$

$1200\\ \\mathrm{kg}$ 的汽车在 $4.0\\ \\mathrm{s}$ 内从 $20\\ \\mathrm{m/s}$ 刹车到停止，$a = \\frac{0 - 20}{4.0} = -5.0\\ \\mathrm{m/s^2}$，所以合力即制动力为 $1200 \\times 5.0 = 6000\\ \\mathrm{N}$，方向向后。

> **注意。** $m \\times v$ 不是力：要先用速度的变化除以时间求出加速度。`,
  ),
  generate(rng) {
    const braking = rng.cycle([true, false, true, false]);
    const m = Q.of(rng.pick([800, 1000, 1200, 1500, 1600]));
    const v = Q.of(rng.pick([10, 12, 15, 20, 24, 30]));
    const limit = braking ? 8 : 4;
    const time = Q.parse(
      rng.pick(["2.0", "2.5", "3.0", "4.0", "5.0", "6.0", "8.0", "10"].filter((x) => v.toNumber() / Number(x) <= limit)),
    );
    const a = v.div(time);
    const f = m.mul(a);
    return quantityProblem({
      prompt: braking
        ? t(
            `A car of mass $${qty(m, "kg")}$ travelling at $${qty(v, "m/s")}$ brakes and comes to rest in $${qty(time, "s")}$. Assuming steady braking, what is the size of the resultant braking force?`,
            `质量为 $${qty(m, "kg")}$ 的汽车以 $${qty(v, "m/s")}$ 的速度行驶，刹车后经过 $${qty(time, "s")}$ 停下。设刹车过程是匀减速的，合力即制动力有多大？`,
          )
        : t(
            `A car of mass $${qty(m, "kg")}$ speeds up steadily from rest to $${qty(v, "m/s")}$ in $${qty(time, "s")}$. What is the size of the resultant force on it?`,
            `质量为 $${qty(m, "kg")}$ 的汽车从静止开始匀加速，经过 $${qty(time, "s")}$ 速度达到 $${qty(v, "m/s")}$。它所受合力有多大？`,
          ),
      answer: f,
      unit: "N",
      mistakes: [
        {
          value: m.mul(v),
          why: t("Find the acceleration first: divide the change of velocity by the time.", "先求加速度：用速度的变化除以时间。"),
        },
        {
          value: m.mul(v).mul(time),
          why: t(
            "The acceleration is $\\frac{\\Delta v}{t}$: divide by the time, do not multiply.",
            "加速度是 $\\frac{\\Delta v}{t}$：要除以时间，而不是乘以时间。",
          ),
        },
        { value: m.div(a), why: t("$F = ma$: multiply the mass by the acceleration.", "$F = ma$：用质量乘以加速度。") },
      ],
      solution: t(
        `First the acceleration: the velocity changes by $${show(v)}\\ \\mathrm{m/s}$ in $${show(time)}\\ \\mathrm{s}$, so $a = \\frac{${show(v)}}{${show(time)}} ${approx(a)} ${qty(a, "m/s^2")}$${braking ? ", a deceleration" : ""}. Then by the second law,

$$F = ma = ${show(m)} \\times ${show(a)} ${approx(f)} ${qty(f, "N")}${braking ? ", backwards" : ", forwards"}.$$

**Check.** $\\frac{F}{m} \\times t = \\frac{${show(f)}}{${show(m)}} \\times ${show(time)} ${approx(v)} ${show(v)}\\ \\mathrm{m/s}$, the change of velocity. ✓`,
        `先求加速度：速度在 $${show(time)}\\ \\mathrm{s}$ 内变化了 $${show(v)}\\ \\mathrm{m/s}$，所以加速度大小 $a = \\frac{${show(v)}}{${show(time)}} ${approx(a)} ${qty(a, "m/s^2")}$${braking ? "（减速）" : ""}。再由牛顿第二定律，

$$F = ma = ${show(m)} \\times ${show(a)} ${approx(f)} ${qty(f, "N")}，$$

方向${braking ? "向后" : "向前"}。

**检验。** $\\frac{F}{m} \\times t = \\frac{${show(f)}}{${show(m)}} \\times ${show(time)} ${approx(v)} ${show(v)}\\ \\mathrm{m/s}$，正是速度的变化。✓`,
      ),
    });
  },
};

/** newtonsSecondLaw teaches F = ma: acceleration from the resultant force and force from a change of motion. */
export const newtonsSecondLaw: TopicDef = {
  id: "newtons-second-law",
  title: t("Newton's Second Law", "牛顿第二定律"),
  summary: t(
    "Use F = ma to find an acceleration from the resultant force, the driving force an acceleration needs, and a force from a change of velocity.",
    "用 F = ma 由合力求加速度、求产生一定加速度所需的牵引力，以及由速度变化求力。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-first-law"],
  encompasses: [{ topic: "resultant-force", weight: 0.3 }],
  intro: t(
    `The first law says that a resultant force changes a body's motion; the **second law** says by how much. Push a trolley twice as hard and it speeds up twice as fast; load it with twice the mass and the same push speeds it up half as fast. In one equation:

$$F = ma,$$

where $F$ is the **resultant** force, $m$ the mass and $a$ the acceleration, which points the same way as the resultant. This equation defines the newton: $1\\ \\mathrm{N} = 1\\ \\mathrm{kg \\cdot m/s^2}$.

The second law links forces to motion. From the forces we find the acceleration, and then, with the equations of uniform acceleration, how fast and how far the body goes; or from the motion we find the acceleration, and then the force that caused it.

In this lesson we find accelerations from forces, the driving force an acceleration needs, and forces from changes of velocity.`,
    `第一定律说，合力会改变物体的运动；**第二定律**说改变多少。用两倍的力推小车，它加速得快一倍；小车的质量加倍，同样的推力使它加速得慢一半。写成一个式子：

$$F = ma,$$

其中 $F$ 是**合力**，$m$ 是质量，$a$ 是加速度，方向与合力相同。这个式子定义了牛顿：$1\\ \\mathrm{N} = 1\\ \\mathrm{kg \\cdot m/s^2}$。

第二定律把力和运动联系起来。由力求出加速度，再用匀变速运动的公式求物体运动得多快、多远；或者由运动求出加速度，再求产生它的力。

这节课由力求加速度、求产生一定加速度所需的牵引力，并由速度的变化求力。`,
  ),
  knowledgePoints: [accelerationFromForce, forceForAnAcceleration, forceFromMotion],
};
