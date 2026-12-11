import type { KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, decimal, forceDiagram, pulley, qty, quantityProblem, show, slope } from "@ga/subject-physics";
import { fig, g } from "./forces.ts";

/** PairCase is a force, with its partner by the third law and tempting wrong partners. */
interface PairCase {
  readonly en: string;
  readonly zh: string;
  readonly partner: Text;
  readonly wrong: readonly { readonly text: Text; readonly why: Text }[];
}

const notOnOther = t(
  "Both forces of this choice act on the same body, so they cannot be a third-law pair.",
  "这个选项中的两个力作用在同一个物体上，不可能是一对作用力与反作用力。",
);
const smaller = t("The two forces of a pair are always equal in size.", "作用力与反作用力总是大小相等。");

const pairCases: readonly PairCase[] = [
  {
    en: "The Earth pulls an apple downwards with a force equal to its weight. What is the other force of this third-law pair?",
    zh: "地球以等于重力的力向下吸引苹果。与这个力构成作用力与反作用力的是哪个力？",
    partner: t("The apple pulls the Earth upwards with an equal force.", "苹果以大小相等的力向上吸引地球。"),
    wrong: [
      { text: t("The table pushes the apple upwards with an equal force.", "桌面以大小相等的力向上支持苹果。"), why: notOnOther },
      { text: t("The apple pulls the Earth upwards with a much smaller force.", "苹果以小得多的力向上吸引地球。"), why: smaller },
    ],
  },
  {
    en: "A swimmer's hands push the water backwards. What is the other force of this third-law pair?",
    zh: "游泳者用手向后推水。与这个力构成作用力与反作用力的是哪个力？",
    partner: t("The water pushes the swimmer's hands forwards with an equal force.", "水以大小相等的力向前推游泳者的手。"),
    wrong: [
      {
        text: t("The water's drag on the swimmer's body, backwards.", "水对游泳者身体向后的阻力。"),
        why: t(
          "Drag is a separate force on the swimmer; the pair of the push is the water pushing back on the hands.",
          "阻力是游泳者受到的另一个力；推水的反作用力是水对手的推力。",
        ),
      },
      { text: t("The water pushes the hands forwards with a smaller force.", "水以较小的力向前推手。"), why: smaller },
    ],
  },
  {
    en: "A book rests on a table and presses down on it. What is the other force of this third-law pair?",
    zh: "书静止在桌面上，对桌面有向下的压力。与这个力构成作用力与反作用力的是哪个力？",
    partner: t("The table pushes the book upwards with an equal force.", "桌面以大小相等的力向上支持书。"),
    wrong: [
      {
        text: t("The weight of the book, downwards.", "书受到的重力，向下。"),
        why: t(
          "Weight is the Earth's pull on the book; its partner is the book's pull on the Earth.",
          "重力是地球对书的吸引；它的反作用力是书对地球的吸引。",
        ),
      },
      {
        text: t("The Earth pulls the table downwards.", "地球向下吸引桌子。"),
        why: t(
          "A pair involves the same two bodies, here the book and the table.",
          "一对作用力与反作用力发生在同样的两个物体之间，这里是书和桌子。",
        ),
      },
    ],
  },
  {
    en: "A rocket's engine pushes the exhaust gases downwards. What is the other force of this third-law pair?",
    zh: "火箭发动机向下推出燃气。与这个力构成作用力与反作用力的是哪个力？",
    partner: t("The gases push the rocket upwards with an equal force.", "燃气以大小相等的力向上推火箭。"),
    wrong: [
      {
        text: t("The air below pushes the rocket upwards.", "下方的空气向上推火箭。"),
        why: t(
          "Rockets work in empty space: the push comes from the gases, not the air.",
          "火箭在真空中也能工作：推力来自燃气，而不是空气。",
        ),
      },
      { text: t("The weight of the rocket, downwards.", "火箭受到的重力，向下。"), why: notOnOther },
    ],
  },
  {
    en: "A hammer hits a nail and pushes it into the wood. What is the other force of this third-law pair?",
    zh: "锤子敲击钉子，把它钉进木头。与锤子对钉子的力构成作用力与反作用力的是哪个力？",
    partner: t("The nail pushes the hammer back with an equal force.", "钉子以大小相等的力反推锤子。"),
    wrong: [
      {
        text: t("The wood pushes back on the nail.", "木头对钉子的阻力。"),
        why: t(
          "That force acts on the nail too: a pair acts on two different bodies, here the hammer and the nail.",
          "这个力也作用在钉子上：一对作用力与反作用力分别作用在两个物体上，这里是锤子和钉子。",
        ),
      },
      {
        text: t("The nail pushes the hammer back with a smaller force.", "钉子以较小的力反推锤子。"),
        why: t("The two forces of a pair are always equal in size.", "作用力与反作用力总是大小相等。"),
      },
    ],
  },
  {
    en: "When walking, a foot pushes backwards on the ground. What is the other force of this third-law pair?",
    zh: "走路时，脚向后蹬地面。与这个力构成作用力与反作用力的是哪个力？",
    partner: t("The ground pushes the foot forwards with an equal force.", "地面以大小相等的力向前推脚。"),
    wrong: [
      {
        text: t("The weight of the walker, downwards.", "行走者受到的重力，向下。"),
        why: t("Weight is the Earth's pull on the walker, a different interaction.", "重力是地球对行走者的吸引，是另一对相互作用。"),
      },
      {
        text: t("The ground pushes the foot backwards.", "地面向后推脚。"),
        why: t("The partner points the opposite way: forwards.", "反作用力方向相反：向前。"),
      },
    ],
  },
  {
    en: "A magnet pulls an iron nail towards it. What is the other force of this third-law pair?",
    zh: "磁铁吸引铁钉。与这个力构成作用力与反作用力的是哪个力？",
    partner: t("The nail pulls the magnet towards it with an equal force.", "铁钉以大小相等的力吸引磁铁。"),
    wrong: [
      {
        text: t("The magnet pulls the nail with a second, equal force.", "磁铁以另一个相等的力吸引铁钉。"),
        why: t("That force also acts on the nail; the partner acts on the magnet.", "这个力也作用在铁钉上；反作用力作用在磁铁上。"),
      },
      {
        text: t("None: only magnets exert magnetic forces.", "没有：只有磁铁才能施加磁力。"),
        why: t("Every force has a partner: the nail pulls the magnet just as hard.", "每个力都有反作用力：铁钉同样用力吸引磁铁。"),
      },
    ],
  },
  {
    en: "A bird's wings push the air downwards. What is the other force of this third-law pair?",
    zh: "鸟的翅膀向下推空气。与这个力构成作用力与反作用力的是哪个力？",
    partner: t("The air pushes the wings upwards with an equal force.", "空气以大小相等的力向上推翅膀。"),
    wrong: [
      {
        text: t("The weight of the bird, downwards.", "鸟受到的重力，向下。"),
        why: t(
          "Weight is the Earth's pull on the bird; its partner is the bird's pull on the Earth.",
          "重力是地球对鸟的吸引；它的反作用力是鸟对地球的吸引。",
        ),
      },
      {
        text: t("The air pushes the wings downwards.", "空气向下推翅膀。"),
        why: t("The partner points the opposite way: upwards.", "反作用力方向相反：向上。"),
      },
    ],
  },
  {
    en: "The Earth pulls the Moon towards it by gravity. What is the other force of this third-law pair?",
    zh: "地球通过引力吸引月球。与这个力构成作用力与反作用力的是哪个力？",
    partner: t("The Moon pulls the Earth towards it with an equal force.", "月球以大小相等的力吸引地球。"),
    wrong: [
      {
        text: t("The Moon pulls the Earth with a much smaller force, as it is smaller.", "月球较小，所以以小得多的力吸引地球。"),
        why: t("The two forces of a pair are always equal in size.", "作用力与反作用力总是大小相等。"),
      },
      {
        text: t("The Sun pulls the Moon away from the Earth.", "太阳把月球拉离地球。"),
        why: t(
          "A pair involves the same two bodies, here the Earth and the Moon.",
          "一对作用力与反作用力发生在同样的两个物体之间，这里是地球和月球。",
        ),
      },
    ],
  },
  {
    en: "A tyre of a car pushes backwards on the road as the car speeds up. What is the other force of this third-law pair?",
    zh: "汽车加速时，轮胎向后推路面。与这个力构成作用力与反作用力的是哪个力？",
    partner: t("The road pushes the tyre forwards with an equal force.", "路面以大小相等的力向前推轮胎。"),
    wrong: [
      {
        text: t("The air resistance on the car, backwards.", "汽车受到的空气阻力，向后。"),
        why: t("Air resistance is an interaction with the air, not with the road.", "空气阻力是与空气的相互作用，不是与路面的。"),
      },
      {
        text: t("The engine pushes the car forwards.", "发动机向前推汽车。"),
        why: t(
          "The engine is part of the car; the forward push on the car comes from the road.",
          "发动机是汽车的一部分；汽车受到的向前的推力来自路面。",
        ),
      },
    ],
  },
];

const pairs: KnowledgePointDef = {
  id: "action-and-reaction-pairs",
  title: t("Action and reaction pairs", "作用力与反作用力"),
  explanation: t(
    `**Newton's third law:** when body A exerts a force on body B, body B exerts a force on body A that is **equal in size, opposite in direction** and of the same kind. Forces always come in such pairs.

To find the partner of "A pushes B", swap the bodies: "B pushes A". The partner of "the Earth pulls the apple down" is "the apple pulls the Earth up".

> **Watch out.** The two forces of a pair act on **different** bodies, so they never cancel. The weight of a book and the table's push on it are equal and opposite, but both act on the book: they are balanced forces, not a third-law pair.`,
    `**牛顿第三定律：**物体 A 对物体 B 施加力时，B 也对 A 施加一个力，两个力**大小相等、方向相反**，并且性质相同。力总是这样成对出现的。

要找"A 推 B"的反作用力，就把两个物体对调："B 推 A"。"地球向下吸引苹果"的反作用力是"苹果向上吸引地球"。

> **注意。** 作用力与反作用力作用在**不同**的物体上，所以永远不会互相抵消。书的重力与桌面对书的支持力大小相等、方向相反，但都作用在书上：它们是一对平衡力，而不是作用力与反作用力。`,
  ),
  generate(rng) {
    const c = rng.cycle(pairCases);
    return choiceProblem(rng, {
      prompt: t(c.en, c.zh),
      correct: c.partner,
      wrong: c.wrong,
      solution: t(
        `A third-law pair is found by swapping the two bodies: the partner acts on the other body, with the same size and the opposite direction.

So: ${c.partner.en.charAt(0).toLowerCase()}${c.partner.en.slice(1)}

**Check.** The two forces act on different bodies, are of the same kind, and point opposite ways. ✓`,
        `把两个物体对调，就得到作用力的反作用力：它作用在另一个物体上，大小相等、方向相反。

所以：${c.partner["zh-CN"]}

**检验。** 两个力作用在不同的物体上，性质相同，方向相反。✓`,
      ),
    });
  },
};

/** Push is two bodies pushing each other apart, the first lighter. */
const pushPairs: readonly {
  readonly en: readonly [string, string];
  readonly zh: readonly [string, string];
  readonly m: readonly (readonly [number, number])[];
}[] = [
  {
    en: ["skater A", "skater B"],
    zh: ["滑冰者甲", "滑冰者乙"],
    m: [
      [40, 60],
      [45, 75],
      [50, 80],
    ],
  },
  {
    en: ["boat A", "boat B"],
    zh: ["小船甲", "小船乙"],
    m: [
      [150, 450],
      [200, 600],
      [120, 360],
    ],
  },
  {
    en: ["the child", "the adult"],
    zh: ["孩子", "成年人"],
    m: [
      [30, 70],
      [35, 80],
      [28, 65],
    ],
  },
];

const sizeOfThePair: KnowledgePointDef = {
  id: "force-of-the-partner",
  title: t("The force of the partner", "反作用力的大小"),
  explanation: t(
    `The two forces of a third-law pair are equal in size **whatever the bodies' masses or motions**. When a car hits a lorry, the lorry pushes the car exactly as hard as the car pushes the lorry. The effects differ, because the same force on a smaller mass gives a larger acceleration, but the forces do not.

> **Watch out.** It is tempting to think the heavier or faster body exerts the larger force. It does not: in every pair the forces are equal.`,
    `一对作用力与反作用力**无论两个物体的质量和运动如何**，大小都相等。汽车撞上货车时，货车推汽车的力与汽车推货车的力一样大。产生的效果不同，因为同样的力作用在质量较小的物体上产生的加速度较大，但力本身是相等的。

> **注意。** 人们容易以为较重或较快的物体施加的力更大。并非如此：每一对作用力与反作用力都大小相等。`,
  ),
  generate(rng) {
    const p = rng.cycle(pushPairs);
    const [m1, m2] = rng.pick(p.m);
    // The push is given by the acceleration it gives the pushed body, so the prompt never states the force asked for.
    const ab = Q.parse(rng.pick(["0.2", "0.3", "0.4", "0.5", "0.6", "0.8"]));
    const lightFirst = rng.bool();
    const [a, b] = lightFirst ? [0, 1] : [1, 0];
    const [ma, mb] = lightFirst ? [m1, m2] : [m2, m1];
    const f = Q.of(mb).mul(ab);
    return quantityProblem({
      prompt: t(
        `On smooth ice, ${p.en[a]} of mass $${qty(ma, "kg")}$ pushes ${p.en[b]} of mass $${qty(mb, "kg")}$, which accelerates at $${qty(ab, "m/s^2")}$ while they push. How large is the force on ${p.en[a]}?`,
        `在光滑的冰面上，质量为 $${qty(ma, "kg")}$ 的${p.zh[a]}推质量为 $${qty(mb, "kg")}$ 的${p.zh[b]}，推的过程中${p.zh[b]}的加速度为 $${qty(ab, "m/s^2")}$。${p.zh[a]}受到的力有多大？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        {
          value: Q.of(ma).mul(ab),
          why: t(
            `The push gives ${p.en[b]} its acceleration, so it is ${p.en[b]}'s mass times it; the force on ${p.en[a]} is its partner, equal in size.`,
            `推力使${p.zh[b]}产生加速度，所以等于${p.zh[b]}的质量乘以加速度；${p.zh[a]}受到的力是它的反作用力，大小相等。`,
          ),
        },
        {
          value: Q.of(ma + mb).mul(ab),
          why: t(
            `Only the push acts on ${p.en[b]} along the ice, so use ${p.en[b]}'s own mass, not the total.`,
            `沿冰面方向只有推力作用在${p.zh[b]}上，所以要用${p.zh[b]}自己的质量，而不是总质量。`,
          ),
        },
        {
          value: 0,
          why: t("Pushing always brings a push back: the forces come in pairs.", "推别人时自己也一定受到推力：力总是成对出现。"),
        },
      ],
      solution: t(
        `The push is the only horizontal force on ${p.en[b]}, so by the second law it is
$$F = m a = ${show(mb)} \\times ${show(ab)} = ${qty(f, "N")}.$$

By the third law, the force on ${p.en[a]} is the partner of this push: equal in size and opposite in direction, whatever the masses, so it is $${qty(f, "N")}$.

**Check.** ${smaller.en} The masses only change the effects: each body accelerates at $\\frac{F}{m}$ with its own mass, but the forces are the same. ✓`,
        `推力是${p.zh[b]}在水平方向上受到的唯一的力，由牛顿第二定律，
$$F = m a = ${show(mb)} \\times ${show(ab)} = ${qty(f, "N")}.$$

由牛顿第三定律，${p.zh[a]}受到的力是这个推力的反作用力：无论质量如何，大小相等、方向相反，所以是 $${qty(f, "N")}$。

**检验。** ${smaller["zh-CN"]}质量只影响效果：两者的加速度都用各自的质量算，是 $\\frac{F}{m}$，但两个力相等。✓`,
      ),
    });
  },
};

const accelerationsOfThePair: KnowledgePointDef = {
  id: "accelerations-of-a-pair",
  title: t("Accelerations from a pair of forces", "一对相互作用力产生的加速度"),
  explanation: t(
    `The two forces of a pair are equal, but they act on different masses, so by the second law they give different accelerations:

$$a_1 = \\frac{F}{m_1}, \\qquad a_2 = \\frac{F}{m_2}.$$

Two skaters of $40\\ \\mathrm{kg}$ and $60\\ \\mathrm{kg}$ pushing each other apart with $120\\ \\mathrm{N}$ accelerate at $3.0\\ \\mathrm{m/s^2}$ and $2.0\\ \\mathrm{m/s^2}$, in opposite directions.

> **Watch out.** Each acceleration uses that body's own mass, not the total mass and not the other body's mass.`,
    `作用力与反作用力大小相等，但作用在质量不同的物体上，由牛顿第二定律，产生的加速度不同：

$$a_1 = \\frac{F}{m_1}, \\qquad a_2 = \\frac{F}{m_2}.$$

$40\\ \\mathrm{kg}$ 和 $60\\ \\mathrm{kg}$ 的两名滑冰者用 $120\\ \\mathrm{N}$ 的力互相推开，加速度分别为 $3.0\\ \\mathrm{m/s^2}$ 和 $2.0\\ \\mathrm{m/s^2}$，方向相反。

> **注意。** 每个加速度都要用该物体自己的质量，而不是总质量，也不是另一个物体的质量。`,
  ),
  generate(rng) {
    const p = rng.cycle(pushPairs);
    const [m1, m2] = rng.pick(p.m);
    const f = Q.of(rng.pick([60, 90, 120, 150, 180]));
    const askHeavy = rng.bool();
    const [mine, other] = askHeavy ? [m2, m1] : [m1, m2];
    const who = askHeavy ? 1 : 0;
    const a = f.div(Q.of(mine));
    return quantityProblem({
      prompt: t(
        `On smooth ice, ${p.en[0]} of mass $${qty(m1, "kg")}$ and ${p.en[1]} of mass $${qty(m2, "kg")}$ push each other apart with a force of $${qty(f, "N")}$. What is the acceleration of ${p.en[who]} while they push?`,
        `在光滑的冰面上，质量为 $${qty(m1, "kg")}$ 的${p.zh[0]}和质量为 $${qty(m2, "kg")}$ 的${p.zh[1]}用 $${qty(f, "N")}$ 的力互相推开。推的过程中，${p.zh[who]}的加速度是多少？`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        { value: f.div(Q.of(other)), why: t("Use the mass of the body whose acceleration you want.", "要用所求加速度的那个物体的质量。") },
        {
          value: f.div(Q.of(m1 + m2)),
          why: t(
            "Each body is pushed separately: divide by its own mass, not the total.",
            "两个物体分别受力：要除以它自己的质量，而不是总质量。",
          ),
        },
      ],
      solution: t(
        `By the third law, each is pushed with $${qty(f, "N")}$. By the second law, ${p.en[who]} accelerates at

$$a = \\frac{F}{m} = \\frac{${show(f)}}{${mine}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** The other accelerates at $\\frac{${show(f)}}{${other}} ${approx(f.div(Q.of(other)))} ${show(f.div(Q.of(other)))}\\ \\mathrm{m/s^2}$; the ${askHeavy ? "heavier one has the smaller" : "lighter one has the larger"} acceleration, as it should. ✓`,
        `由牛顿第三定律，两者各受 $${qty(f, "N")}$ 的力。由牛顿第二定律，${p.zh[who]}的加速度为

$$a = \\frac{F}{m} = \\frac{${show(f)}}{${mine}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 另一个的加速度为 $\\frac{${show(f)}}{${other}} ${approx(f.div(Q.of(other)))} ${show(f.div(Q.of(other)))}\\ \\mathrm{m/s^2}$；${askHeavy ? "较重的加速度较小" : "较轻的加速度较大"}，理应如此。✓`,
      ),
    });
  },
};

/** newtonsThirdLaw teaches that forces come in equal and opposite pairs acting on different bodies. */
export const newtonsThirdLaw: TopicDef = {
  id: "newtons-third-law",
  title: t("Newton's Third Law", "牛顿第三定律"),
  summary: t(
    "Identify the partner of a force, and find the force and the accelerations a pair of forces gives two bodies.",
    "找出一个力的反作用力，并求一对相互作用力的大小和它们使两个物体产生的加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-second-law"],
  encompasses: [{ topic: "newtons-second-law", weight: 0.2 }],
  intro: t(
    `Push against a wall and the wall pushes back on you; step off a small boat and the boat moves away behind you; a rocket pushes its exhaust down and is pushed up. A force is always an interaction between two bodies, and each body pushes or pulls on the other.

**Newton's third law** says how:

> When body A exerts a force on body B, body B exerts a force on body A equal in size and opposite in direction.

The two forces, often called **action and reaction**, are of the same kind, act at the same moment, and act on **different** bodies. That is why they do not cancel: each affects a different body. Their effects can differ greatly, since by the second law the same force gives a small mass a large acceleration.

In this lesson we find the partner of a force, see that the two forces of a pair are always equal, and work out the different accelerations they give two bodies.`,
    `用手推墙，墙也推你；从小船上跨出，小船就向后退；火箭向下喷出燃气，自己被向上推。力总是两个物体之间的相互作用，每个物体都对另一个物体施加推力或拉力。

**牛顿第三定律**说明了这一点：

> 两个物体之间的作用力和反作用力总是大小相等，方向相反，作用在同一条直线上。

这两个力常叫作**作用力与反作用力**，性质相同，同时产生，作用在**不同**的物体上。所以它们不会互相抵消：它们分别作用于不同的物体。它们的效果可以相差很大，因为由第二定律，同样的力使质量小的物体产生大的加速度。

这节课找出一个力的反作用力，认识作用力与反作用力总是相等，并求它们使两个物体产生的不同加速度。`,
  ),
  knowledgePoints: [pairs, sizeOfThePair, accelerationsOfThePair],
};

const rad = (a: number) => (a * Math.PI) / 180;
const sin = (a: number) => decimal(Math.sin(rad(a)));
const cos = (a: number) => decimal(Math.cos(rad(a)));

/** Sliding is a body that slides on a level surface, with plausible masses and coefficients of friction. */
const sliders = [
  {
    en: "a wooden crate",
    zh: "木箱",
    on: "a concrete floor",
    onZh: "水泥地面",
    m: ["20", "25", "40", "50"],
    mu: ["0.3", "0.35", "0.4", "0.5"],
  },
  { en: "a sledge", zh: "雪橇", on: "packed snow", onZh: "压实的雪地", m: ["15", "30", "45", "60"], mu: ["0.05", "0.08", "0.1", "0.12"] },
  { en: "a steel block", zh: "钢块", on: "a steel bench", onZh: "钢制台面", m: ["2", "4", "5", "8"], mu: ["0.15", "0.2", "0.25", "0.3"] },
] as const;

const slidingFriction: KnowledgePointDef = {
  id: "sliding-friction",
  title: t("Sliding friction", "滑动摩擦力"),
  explanation: t(
    `When a body slides over a surface, **sliding friction** acts on it along the surface, against its motion relative to the surface. Its size is proportional to the **normal force** $N$, the push of the surface at right angles to it:

$$f = \\mu N,$$

where $\\mu$ is the **coefficient of friction**, which depends on the two surfaces. On a level surface with no other vertical forces, $N = mg$. A $20\\ \\mathrm{kg}$ crate sliding on a floor with $\\mu = 0.30$ has $f = 0.30 \\times 20 \\times 9.8 \\approx 58.8\\ \\mathrm{N}$.

> **Watch out.** $\\mu$ multiplies a force, the normal force in newtons, not the mass in kilograms. And sliding friction does not depend on the speed or on the area in contact.`,
    `物体在另一个物体表面上滑动时，受到沿接触面、阻碍相对运动的**滑动摩擦力**。它的大小与**压力**（即垂直于接触面的弹力）$N$ 成正比：

$$f = \\mu N,$$

其中 $\\mu$ 是**动摩擦因数**，与两个接触面的材料和粗糙程度有关。在水平面上、竖直方向没有其他力时，$N = mg$。$20\\ \\mathrm{kg}$ 的木箱在 $\\mu = 0.30$ 的地面上滑动，$f = 0.30 \\times 20 \\times 9.8 \\approx 58.8\\ \\mathrm{N}$。

> **注意。** $\\mu$ 乘以的是力，即以牛顿为单位的压力，而不是以千克为单位的质量。滑动摩擦力与速度和接触面积无关。`,
  ),
  generate(rng) {
    const askMu = rng.cycle([false, true, false]);
    const s = rng.pick(sliders);
    const m = Q.parse(rng.pick(s.m));
    const mu = Q.parse(rng.pick(s.mu));
    const n = m.mul(g);
    const f = mu.mul(n);
    if (askMu)
      return quantityProblem({
        prompt: t(
          `A ${s.en.slice(2)} of mass $${qty(m, "kg")}$ is pulled at a constant speed across ${s.on} by a horizontal force of $${qty(f, "N")}$. Taking $g = ${qty(g, "N/kg")}$, what is the coefficient of friction?`,
          `用 $${qty(f, "N")}$ 的水平拉力拉着质量为 $${qty(m, "kg")}$ 的${s.zh}在${s.onZh}上匀速运动。取 $g = ${qty(g, "N/kg")}$，动摩擦因数是多少？`,
        ),
        answer: mu,
        unit: "",
        mistakes: [
          {
            value: f.div(m),
            why: t("Divide by the normal force $mg$, in newtons, not by the mass.", "要除以压力 $mg$（单位为牛顿），而不是质量。"),
          },
          { value: n.div(f), why: t("$\\mu = \\frac{f}{N}$: friction over the normal force.", "$\\mu = \\frac{f}{N}$：摩擦力除以压力。") },
        ],
        solution: t(
          `At constant speed the resultant is zero, so friction balances the pull: $f = ${qty(f, "N")}$. On level ground the normal force is the weight, $N = mg = ${show(m)} \\times ${show(g)} ${approx(n)} ${qty(n, "N")}$. So

$$\\mu = \\frac{f}{N} = \\frac{${show(f)}}{${show(n)}} ${approx(mu)} ${show(mu)}.$$

**Check.** $${show(mu)} \\times ${show(n)} ${approx(f)} ${show(f)}\\ \\mathrm{N}$, the pull. ✓`,
          `匀速运动时合力为零，摩擦力与拉力平衡：$f = ${qty(f, "N")}$。在水平面上，压力等于重力，$N = mg = ${show(m)} \\times ${show(g)} ${approx(n)} ${qty(n, "N")}$。所以

$$\\mu = \\frac{f}{N} = \\frac{${show(f)}}{${show(n)}} ${approx(mu)} ${show(mu)}.$$

**检验。** $${show(mu)} \\times ${show(n)} ${approx(f)} ${show(f)}\\ \\mathrm{N}$，正是拉力。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A ${s.en.slice(2)} of mass $${qty(m, "kg")}$ slides across ${s.on}. The coefficient of friction is $${show(mu)}$. Taking $g = ${qty(g, "N/kg")}$, what is the friction on it?`,
        `质量为 $${qty(m, "kg")}$ 的${s.zh}在${s.onZh}上滑动，动摩擦因数为 $${show(mu)}$。取 $g = ${qty(g, "N/kg")}$，它受到的摩擦力是多少？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        { value: mu.mul(m), why: t("Multiply $\\mu$ by the normal force $mg$, not by the mass.", "$\\mu$ 要乘以压力 $mg$，而不是质量。") },
        { value: n, why: t("This is the normal force. Friction is $\\mu$ times it.", "这是压力。摩擦力是它的 $\\mu$ 倍。") },
      ],
      solution: t(
        `On level ground the normal force equals the weight: $N = mg = ${show(m)} \\times ${show(g)} ${approx(n)} ${qty(n, "N")}$. Then

$$f = \\mu N = ${show(mu)} \\times ${show(n)} ${approx(f)} ${qty(f, "N")},$$

against the motion.

**Check.** $\\mu < 1$, so the friction is less than the weight, as it is: $${show(f)} < ${show(n)}$. ✓`,
        `在水平面上，压力等于重力：$N = mg = ${show(m)} \\times ${show(g)} ${approx(n)} ${qty(n, "N")}$。于是

$$f = \\mu N = ${show(mu)} \\times ${show(n)} ${approx(f)} ${qty(f, "N")},$$

方向与运动方向相反。

**检验。** $\\mu < 1$，所以摩擦力小于重力，确实 $${show(f)} < ${show(n)}$。✓`,
      ),
    });
  },
};

const staticFriction: KnowledgePointDef = {
  id: "static-friction",
  title: t("Static friction", "静摩擦力"),
  explanation: t(
    `Push gently on a heavy crate and it does not move: **static friction** holds it. Static friction is as large as it needs to be to stop the surfaces sliding, up to a greatest value $\\mu_s N$. So while the crate stays at rest,

$$f_{\\text{static}} = \\text{the push}.$$

A crate pushed with $80\\ \\mathrm{N}$ that does not move has $80\\ \\mathrm{N}$ of static friction on it; pushed with $120\\ \\mathrm{N}$ and still at rest, $120\\ \\mathrm{N}$. Only when the push exceeds the greatest static friction does the crate start to slide.

> **Watch out.** $\\mu_s N$ is only the **greatest** static friction. Below it, the friction equals the push, whatever $\\mu_s$ is.`,
    `轻轻推一个很重的木箱，它不动：是**静摩擦力**使它保持静止。静摩擦力的大小恰好能阻止两个表面相对滑动，但不超过最大值 $\\mu_s N$。所以木箱保持静止时，

$$f_{\\text{静}} = \\text{推力}.$$

用 $80\\ \\mathrm{N}$ 推木箱而它不动，它受到的静摩擦力是 $80\\ \\mathrm{N}$；用 $120\\ \\mathrm{N}$ 推仍不动，则是 $120\\ \\mathrm{N}$。只有推力超过最大静摩擦力时，木箱才开始滑动。

> **注意。** $\\mu_s N$ 只是**最大**静摩擦力。在此之下，摩擦力等于推力，与 $\\mu_s$ 无关。`,
  ),
  generate(rng) {
    const m = Q.of(rng.cycle([40, 50, 60, 80, 100]));
    const mus = Q.parse(rng.pick(["0.4", "0.5", "0.6"]));
    const n = m.mul(g);
    const max = mus.mul(n);
    const total = Math.floor((max.toNumber() * rng.pick([0.3, 0.5, 0.6, 0.75])) / 10) * 10;
    // Two pushes the same way, so the prompt never states the friction asked for.
    const p1 = Math.ceil((total * 0.6) / 10) * 10;
    const p2 = total - p1;
    const push = Q.of(total);
    return quantityProblem({
      prompt: t(
        `A crate of mass $${qty(m, "kg")}$ rests on a level floor; the coefficient of static friction between them is $${show(mus)}$. Two children push it horizontally in the same direction, one with $${qty(p1, "N")}$ and the other with $${qty(p2, "N")}$, and it does not move. Taking $g = ${qty(g, "N/kg")}$, what is the friction on it?`,
        `质量为 $${qty(m, "kg")}$ 的木箱静止在水平地面上，它们之间的静摩擦因数为 $${show(mus)}$。两个孩子沿同一方向水平推木箱，一个用 $${qty(p1, "N")}$ 的力，另一个用 $${qty(p2, "N")}$ 的力，木箱没有动。取 $g = ${qty(g, "N/kg")}$，木箱受到的摩擦力是多少？`,
      ),
      answer: push,
      unit: "N",
      mistakes: [
        {
          value: p1 - p2,
          why: t("The two pushes act the same way, so together they push with their sum.", "两个推力方向相同，合起来的推力是它们的和。"),
        },
        {
          value: max,
          why: t(
            "$\\mu_s N$ is the greatest static friction. At rest, friction just balances the push.",
            "$\\mu_s N$ 是最大静摩擦力。静止时，摩擦力恰好与推力平衡。",
          ),
        },
        {
          value: 0,
          why: t(
            "Without friction the push would move the crate. Friction balances the push.",
            "如果没有摩擦力，推力就会推动木箱。摩擦力与推力平衡。",
          ),
        },
      ],
      solution: t(
        `The two pushes act the same way, so together they push with $${show(p1)} + ${show(p2)} = ${qty(push, "N")}$. The crate stays at rest, so the resultant force on it is zero, and static friction balances the push:

$$f = ${qty(push, "N")}.$$

**Check.** The greatest static friction is $\\mu_s mg = ${show(mus)} \\times ${show(m)} \\times ${show(g)} ${approx(max)} ${show(max)}\\ \\mathrm{N}$, more than the push, so the crate indeed stays put. ✓`,
        `两个推力方向相同，合起来为 $${show(p1)} + ${show(p2)} = ${qty(push, "N")}$。木箱保持静止，所受合力为零，静摩擦力与推力平衡：

$$f = ${qty(push, "N")}.$$

**检验。** 最大静摩擦力为 $\\mu_s mg = ${show(mus)} \\times ${show(m)} \\times ${show(g)} ${approx(max)} ${show(max)}\\ \\mathrm{N}$，大于推力，所以木箱确实不动。✓`,
      ),
    });
  },
};

const accelerationWithFriction: KnowledgePointDef = {
  id: "acceleration-against-friction",
  title: t("Acceleration against friction", "有摩擦时的加速度"),
  explanation: t(
    `A body pulled along a level surface by a horizontal force $F$ while sliding friction $\\mu mg$ acts against it has a resultant $F - \\mu mg$, so

$$a = \\frac{F - \\mu mg}{m}.$$

A $10\\ \\mathrm{kg}$ box pulled with $50\\ \\mathrm{N}$ on a floor with $\\mu = 0.20$ meets $0.20 \\times 10 \\times 9.8 = 19.6\\ \\mathrm{N}$ of friction and accelerates at $\\frac{50 - 19.6}{10} = 3.04\\ \\mathrm{m/s^2}$.

> **Watch out.** Find the friction first and take it away from the pull: $\\frac{F}{m}$ alone ignores the friction.`,
    `物体在水平面上受到水平拉力 $F$，同时受到与之相反的滑动摩擦力 $\\mu mg$，合力为 $F - \\mu mg$，所以

$$a = \\frac{F - \\mu mg}{m}.$$

$10\\ \\mathrm{kg}$ 的箱子在 $\\mu = 0.20$ 的地面上受到 $50\\ \\mathrm{N}$ 的拉力，摩擦力为 $0.20 \\times 10 \\times 9.8 = 19.6\\ \\mathrm{N}$，加速度为 $\\frac{50 - 19.6}{10} = 3.04\\ \\mathrm{m/s^2}$。

> **注意。** 先求摩擦力，再从拉力中减去：只算 $\\frac{F}{m}$ 就忽略了摩擦力。`,
  ),
  generate(rng) {
    const m = Q.of(rng.cycle([5, 8, 10, 12, 20, 25]));
    const mu = Q.parse(rng.pick(["0.1", "0.15", "0.2", "0.25", "0.3"]));
    const f = mu.mul(m).mul(g);
    const pull = Q.of(Math.ceil((f.toNumber() * rng.pick([1.5, 2, 2.5, 3])) / 5) * 5);
    const a = pull.sub(f).div(m);
    return {
      ...quantityProblem({
        prompt: t(
          `A box of mass $${qty(m, "kg")}$ is pulled along a level floor by a horizontal force of $${qty(pull, "N")}$. The coefficient of friction is $${show(mu)}$. Taking $g = ${qty(g, "N/kg")}$, what is the acceleration of the box?`,
          `用 $${qty(pull, "N")}$ 的水平拉力拉着质量为 $${qty(m, "kg")}$ 的箱子在水平地面上运动，动摩擦因数为 $${show(mu)}$。取 $g = ${qty(g, "N/kg")}$，箱子的加速度是多少？`,
        ),
        answer: a,
        unit: "m/s^2",
        mistakes: [
          {
            value: pull.div(m),
            why: t(
              "Friction acts against the pull: subtract it before dividing by the mass.",
              "摩擦力与拉力方向相反：先减去它，再除以质量。",
            ),
          },
          {
            value: pull.add(f).div(m),
            why: t("Friction opposes the motion: subtract it, do not add it.", "摩擦力阻碍运动：要减去，而不是加上。"),
          },
          {
            value: pull.sub(mu.mul(m)).div(m),
            why: t("Friction is $\\mu$ times the normal force $mg$, not the mass.", "摩擦力是压力 $mg$ 的 $\\mu$ 倍，而不是质量的。"),
          },
        ],
        solution: t(
          `The friction is $f = \\mu mg = ${show(mu)} \\times ${show(m)} \\times ${show(g)} ${approx(f)} ${qty(f, "N")}$, against the pull. The resultant is $${show(pull)} - ${show(f)} ${approx(pull.sub(f))} ${qty(pull.sub(f), "N")}$, so

$$a = \\frac{F - f}{m} = \\frac{${show(pull.sub(f))}}{${show(m)}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** $ma + f = ${show(m)} \\times ${show(a)} + ${show(f)} ${approx(pull)} ${show(pull)}\\ \\mathrm{N}$, the pull. ✓`,
          `摩擦力 $f = \\mu mg = ${show(mu)} \\times ${show(m)} \\times ${show(g)} ${approx(f)} ${qty(f, "N")}$，与拉力方向相反。合力为 $${show(pull)} - ${show(f)} ${approx(pull.sub(f))} ${qty(pull.sub(f), "N")}$，所以

$$a = \\frac{F - f}{m} = \\frac{${show(pull.sub(f))}}{${show(m)}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** $ma + f = ${show(m)} \\times ${show(a)} + ${show(f)} ${approx(pull)} ${show(pull)}\\ \\mathrm{N}$，正是拉力。✓`,
        ),
      }),
      figure: fig(
        forceDiagram(
          [
            { angle: 0, length: 62, label: `F = ${show(pull)} N` },
            { angle: 180, length: 14 + (48 * f.toNumber()) / pull.toNumber(), label: "f", tone: "action" },
          ],
          `${show(m)} kg`,
        ),
        `A ${show(m)} kg box pulled to the right by ${show(pull)} N, with friction f to the left.`,
        `${show(m)} kg 的箱子受到向右 ${show(pull)} N 的拉力和向左的摩擦力 f。`,
      ),
    };
  },
};

/** friction teaches sliding and static friction and motion against friction. */
export const friction: TopicDef = {
  id: "friction",
  title: t("Friction", "摩擦力"),
  summary: t(
    "Find sliding friction with f = μN, static friction on a body at rest, and the acceleration of a body pulled against friction.",
    "用 f = μN 求滑动摩擦力，求静止物体受到的静摩擦力，以及物体克服摩擦力运动时的加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-second-law"],
  encompasses: [{ topic: "newtons-second-law", weight: 0.3 }],
  intro: t(
    `Slide a book across a table and it slows and stops: **friction** acts on it. Friction is the force between two surfaces in contact that opposes their sliding over each other. It comes from the roughness of the surfaces and from the attraction between their molecules where they touch.

There are two kinds:

- **sliding friction**, on a body that slides, of size $f = \\mu N$, where $N$ is the normal force and $\\mu$ the coefficient of friction of the two surfaces;
- **static friction**, on a body that is pushed but does not slide, as large as it needs to be, up to a greatest value.

Friction is often a nuisance, wearing out machines and wasting energy, but without it we could not walk, drive or hold a pen.

In this lesson we find sliding friction, the static friction on a body at rest, and the acceleration of a body pulled against friction.`,
    `把书推出去，它在桌面上滑行一段就停下：它受到了**摩擦力**。摩擦力是两个相互接触的物体之间阻碍相对滑动的力，来自表面的粗糙和接触处分子之间的吸引。

摩擦力分为两种：

- **滑动摩擦力**，作用在滑动的物体上，大小 $f = \\mu N$，$N$ 是压力，$\\mu$ 是两个表面之间的动摩擦因数；
- **静摩擦力**，作用在受推却没有滑动的物体上，大小随需要而定，但不超过一个最大值。

摩擦力常常有害，磨损机器、浪费能量，但没有它，我们就不能走路、开车，也握不住笔。

这节课求滑动摩擦力、静止物体受到的静摩擦力，以及物体克服摩擦力运动时的加速度。`,
  ),
  knowledgePoints: [slidingFriction, staticFriction, accelerationWithFriction],
};

const perpendicularBalance: KnowledgePointDef = {
  id: "balancing-two-perpendicular-forces",
  title: t("Balancing two perpendicular forces", "与两个垂直的力平衡的力"),
  explanation: t(
    `A body is in **equilibrium** when the resultant force on it is zero. If two forces at right angles act on it, a third force must cancel their resultant: it is equal in size to that resultant and points the opposite way:

$$F_3 = \\sqrt{F_1^{2} + F_2^{2}}.$$

A ring pulled by $6\\ \\mathrm{N}$ east and $8\\ \\mathrm{N}$ north is held still by a third force of $10\\ \\mathrm{N}$, pointing south-west between them.

> **Watch out.** The balancing force is not $F_1 + F_2$: it must cancel the vector sum, which for perpendicular forces is found by Pythagoras.`,
    `物体所受合力为零时，处于**平衡状态**。如果物体受到两个互相垂直的力，第三个力必须抵消它们的合力：大小与该合力相等，方向相反：

$$F_3 = \\sqrt{F_1^{2} + F_2^{2}}.$$

一个圆环受到向东 $6\\ \\mathrm{N}$ 和向北 $8\\ \\mathrm{N}$ 的拉力，要用 $10\\ \\mathrm{N}$ 的第三个力才能使它静止，方向指向西南。

> **注意。** 平衡力不是 $F_1 + F_2$：它要抵消矢量和，而互相垂直的两个力的矢量和要用勾股定理求。`,
  ),
  generate(rng) {
    const base = rng.cycle([
      [3, 4],
      [5, 12],
      [4, 3],
      [8, 15],
      [12, 5],
      [7, 24],
      [15, 8],
      [20, 21],
    ] as const);
    const k = rng.pick([2, 3, 4, 5, 10]);
    const [a, b] = base.map((x) => x * k) as [number, number];
    const f = decimal(Math.hypot(a, b));
    const sum = a * a + b * b;
    return {
      ...quantityProblem({
        prompt: t(
          `Three ropes are tied to a ring, which stays at rest. One rope pulls with $${qty(a, "N")}$ due east, another with $${qty(b, "N")}$ due north. How large is the pull of the third rope?`,
          `三根绳子系在一个圆环上，圆环保持静止。一根绳子向正东拉，拉力为 $${qty(a, "N")}$；另一根向正北拉，拉力为 $${qty(b, "N")}$。第三根绳子的拉力有多大？`,
        ),
        answer: f,
        unit: "N",
        mistakes: [
          {
            value: a + b,
            why: t(
              "The two forces are at right angles: their resultant is $\\sqrt{F_1^{2} + F_2^{2}}$.",
              "两个力互相垂直：它们的合力是 $\\sqrt{F_1^{2} + F_2^{2}}$。",
            ),
          },
          { value: Math.abs(a - b), why: t("The two forces are at right angles, not opposite.", "两个力互相垂直，而不是方向相反。") },
        ],
        solution: t(
          `The ring is in equilibrium, so the third pull cancels the resultant of the other two. They are at right angles, so

$$F_3 = \\sqrt{${a}^{2} + ${b}^{2}} = \\sqrt{${sum}} ${approx(f)} ${qty(f, "N")},$$

pointing south-west, opposite their resultant.

**Check.** Larger than either pull and smaller than their sum, $${a + b}\\ \\mathrm{N}$. ✓`,
          `圆环处于平衡状态，第三根绳子的拉力抵消另外两个力的合力。两个力互相垂直，所以

$$F_3 = \\sqrt{${a}^{2} + ${b}^{2}} = \\sqrt{${sum}} ${approx(f)} ${qty(f, "N")},$$

方向指向西南，与那两个力的合力相反。

**检验。** 比每个拉力都大，又比两者之和 $${a + b}\\ \\mathrm{N}$ 小。✓`,
        ),
      }),
      figure: fig(
        forceDiagram([
          // Drawn to scale, the balancing force the longest.
          { angle: 0, length: (75 * a) / Math.hypot(a, b), label: `${a} N` },
          { angle: 90, length: (75 * b) / Math.hypot(a, b), label: `${b} N` },
          { angle: 180 + (Math.atan2(b, a) * 180) / Math.PI, length: 75, label: "?", tone: "action" },
        ]),
        `A ring pulled by ${a} N east, ${b} N north and an unknown third force pointing south-west.`,
        `圆环受到向东 ${a} N、向北 ${b} N 的拉力和指向西南的未知的第三个力。`,
      ),
    };
  },
};

const twoStrings: KnowledgePointDef = {
  id: "tension-in-two-supporting-strings",
  title: t("Tension in two supporting strings", "两根悬绳的拉力"),
  explanation: t(
    `A picture hung from two strings, each at an angle $\\theta$ to the vertical, is in equilibrium. Resolve the tensions: their horizontal components cancel, and their vertical components together hold up the weight:

$$2T\\cos\\theta = W, \\qquad T = \\frac{W}{2\\cos\\theta}.$$

With $W = 40\\ \\mathrm{N}$ and $\\theta = 30^{\\circ}$, $T = \\frac{40}{2 \\times 0.866} \\approx 23.1\\ \\mathrm{N}$. The wider the angle, the greater the tension.

> **Watch out.** Each string carries more than half the weight whenever it is not vertical: $\\frac{W}{2}$ is right only for $\\theta = 0$. Use $\\cos\\theta$ for an angle measured from the **vertical**.`,
    `用两根绳子悬挂的画框，每根绳子与竖直方向成 $\\theta$ 角，画框处于平衡状态。把拉力分解：水平分力互相抵消，竖直分力共同承担重力：

$$2T\\cos\\theta = G, \\qquad T = \\frac{G}{2\\cos\\theta}.$$

$G = 40\\ \\mathrm{N}$、$\\theta = 30^{\\circ}$ 时，$T = \\frac{40}{2 \\times 0.866} \\approx 23.1\\ \\mathrm{N}$。夹角越大，拉力越大。

> **注意。** 只要绳子不竖直，每根绳子承受的力就大于重力的一半：只有 $\\theta = 0$ 时才是 $\\frac{G}{2}$。角从**竖直方向**量起时用 $\\cos\\theta$。`,
  ),
  generate(rng) {
    const angle = rng.cycle([30, 45, 60, 20, 40, 50]);
    const w = Q.of(rng.pick([20, 30, 40, 50, 60, 80]));
    const c = cos(angle);
    const tension = w.div(Q.of(2).mul(c));
    return {
      ...quantityProblem({
        prompt: t(
          `A picture of weight $${qty(w, "N")}$ hangs at rest from two strings, each at $${angle}^{\\circ}$ to the vertical. What is the tension in each string?`,
          `重 $${qty(w, "N")}$ 的画框用两根绳子静止地悬挂着，每根绳子与竖直方向的夹角都是 $${angle}^{\\circ}$。每根绳子的拉力是多少？`,
        ),
        answer: tension,
        unit: "N",
        mistakes: [
          {
            value: w.div(Q.of(2)),
            why: t(
              "Only the vertical components hold up the weight: divide by $2\\cos\\theta$.",
              "只有竖直分力承担重力：要除以 $2\\cos\\theta$。",
            ),
          },
          {
            value: w.div(Q.of(2).mul(sin(angle))),
            why: t(
              "The angle is measured from the vertical, so the vertical component is $T\\cos\\theta$.",
              "角从竖直方向量起，所以竖直分力是 $T\\cos\\theta$。",
            ),
          },
          {
            value: w.div(c),
            why: t("There are two strings sharing the weight: $2T\\cos\\theta = W$.", "有两根绳子共同承担重力：$2T\\cos\\theta = G$。"),
          },
        ],
        solution: t(
          `The horizontal components of the two tensions cancel. The vertical components, $T\\cos ${angle}^{\\circ}$ each, together balance the weight:

$$2T\\cos ${angle}^{\\circ} = ${show(w)}, \\qquad T = \\frac{${show(w)}}{2 \\times ${show(c)}} ${approx(tension)} ${qty(tension, "N")}.$$

**Check.** Each string carries more than half the weight, $${show(w.div(Q.of(2)))}\\ \\mathrm{N}$, as it must when it slants. ✓`,
          `两个拉力的水平分力互相抵消。竖直分力各为 $T\\cos ${angle}^{\\circ}$，合起来与重力平衡：

$$2T\\cos ${angle}^{\\circ} = ${show(w)}, \\qquad T = \\frac{${show(w)}}{2 \\times ${show(c)}} ${approx(tension)} ${qty(tension, "N")}.$$

**检验。** 每根绳子承受的力大于重力的一半 $${show(w.div(Q.of(2)))}\\ \\mathrm{N}$，绳子倾斜时理应如此。✓`,
        ),
      }),
      figure: fig(
        forceDiagram([
          { angle: 90 + angle, length: 62, label: "T" },
          { angle: 90 - angle, length: 62, label: "T" },
          { angle: 270, length: 62, label: `${show(w)} N`, tone: "action" },
        ]),
        `A picture held by two tensions T, each at ${angle}° to the vertical, and its weight ${show(w)} N.`,
        `画框受到两个拉力 T（各与竖直方向成 ${angle}°）和重力 ${show(w)} N。`,
      ),
    };
  },
};

const pulledAtAnAngle: KnowledgePointDef = {
  id: "normal-force-when-pulled-at-an-angle",
  title: t("Normal force when pulled at an angle", "斜向拉动时的支持力"),
  explanation: t(
    `A box on a level floor pulled by a force $F$ at an angle $\\theta$ above the horizontal is lifted a little by the pull. Vertically it is in equilibrium, so

$$N + F\\sin\\theta = mg, \\qquad N = mg - F\\sin\\theta.$$

A $20\\ \\mathrm{kg}$ box pulled with $50\\ \\mathrm{N}$ at $30^{\\circ}$ has $N = 196 - 25 = 171\\ \\mathrm{N}$. The horizontal component, $F\\cos\\theta$, is what moves it along.

> **Watch out.** The normal force is not always $mg$: an upward component of a pull reduces it, and a downward push increases it.`,
    `水平地面上的箱子受到与水平方向成 $\\theta$ 角斜向上的拉力 $F$，拉力把它稍稍向上提。竖直方向上箱子处于平衡状态，所以

$$N + F\\sin\\theta = mg, \\qquad N = mg - F\\sin\\theta.$$

$20\\ \\mathrm{kg}$ 的箱子受到与水平方向成 $30^{\\circ}$、大小为 $50\\ \\mathrm{N}$ 的拉力，$N = 196 - 25 = 171\\ \\mathrm{N}$。拉力的水平分力 $F\\cos\\theta$ 使它沿地面运动。

> **注意。** 支持力并不总是 $mg$：向上的拉力分量使它减小，向下的推力分量使它增大。`,
  ),
  generate(rng) {
    const angle = rng.cycle([30, 37, 45, 53, 60, 20]);
    const m = Q.of(rng.pick([10, 15, 20, 25, 30]));
    const f = Q.of(rng.pick([40, 50, 60, 80]));
    const w = m.mul(g);
    const up = f.mul(sin(angle));
    const n = w.sub(up);
    return {
      ...quantityProblem({
        prompt: t(
          `A box of mass $${qty(m, "kg")}$ is pulled along a level floor by a rope at $${angle}^{\\circ}$ above the horizontal, with a force of $${qty(f, "N")}$. Taking $g = ${qty(g, "N/kg")}$, what is the normal force of the floor on the box?`,
          `用与水平方向成 $${angle}^{\\circ}$ 斜向上的绳子拉着质量为 $${qty(m, "kg")}$ 的箱子在水平地面上运动，拉力为 $${qty(f, "N")}$。取 $g = ${qty(g, "N/kg")}$，地面对箱子的支持力是多少？`,
        ),
        answer: n,
        unit: "N",
        mistakes: [
          {
            value: w,
            why: t(
              "The pull has an upward component, $F\\sin\\theta$, which takes part of the weight.",
              "拉力有向上的分力 $F\\sin\\theta$，承担了一部分重力。",
            ),
          },
          {
            value: w.add(up),
            why: t("The pull's component is upwards, so it reduces the normal force.", "拉力的分力向上，所以使支持力减小。"),
          },
          {
            value: w.sub(f.mul(cos(angle))),
            why: t(
              "The vertical component of the pull is $F\\sin\\theta$ for an angle above the horizontal.",
              "角从水平方向量起时，拉力的竖直分力是 $F\\sin\\theta$。",
            ),
          },
        ],
        solution: t(
          `Vertically there is no acceleration, so the upward forces balance the weight: $N + F\\sin\\theta = mg$. The weight is $${show(m)} \\times ${show(g)} ${approx(w)} ${qty(w, "N")}$ and the upward component of the pull $${show(f)}\\sin ${angle}^{\\circ} ${approx(up)} ${qty(up, "N")}$, so

$$N = ${show(w)} - ${show(up)} ${approx(n)} ${qty(n, "N")}.$$

**Check.** $${show(n)} + ${show(up)} ${approx(w)} ${show(w)}\\ \\mathrm{N}$, the weight. ✓`,
          `竖直方向没有加速度，向上的力与重力平衡：$N + F\\sin\\theta = mg$。重力为 $${show(m)} \\times ${show(g)} ${approx(w)} ${qty(w, "N")}$，拉力向上的分力为 $${show(f)}\\sin ${angle}^{\\circ} ${approx(up)} ${qty(up, "N")}$，所以

$$N = ${show(w)} - ${show(up)} ${approx(n)} ${qty(n, "N")}.$$

**检验。** $${show(n)} + ${show(up)} ${approx(w)} ${show(w)}\\ \\mathrm{N}$，正是重力。✓`,
        ),
      }),
      figure: fig(
        forceDiagram(
          [
            { angle, length: 66, label: `${show(f)} N` },
            { angle: 270, length: 58, label: "mg", tone: "action" },
            { angle: 90, length: 44, label: "N" },
          ],
          `${show(m)} kg`,
        ),
        `A ${show(m)} kg box pulled by ${show(f)} N at ${angle}° above the horizontal, with its weight mg and the normal force N.`,
        `${show(m)} kg 的箱子受到与水平方向成 ${angle}° 的 ${show(f)} N 拉力、重力 mg 和支持力 N。`,
      ),
    };
  },
};

/** equilibriumOfForces teaches bodies at rest under several forces, resolving forces to balance them. */
export const equilibriumOfForces: TopicDef = {
  id: "equilibrium-of-forces",
  title: t("Equilibrium of Forces", "共点力的平衡"),
  summary: t(
    "Find the force that balances two perpendicular forces, the tension in two supporting strings, and the normal force on a body pulled at an angle.",
    "求与两个垂直的力平衡的力、两根悬绳的拉力，以及斜向拉动时物体受到的支持力。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-first-law"],
  encompasses: [{ topic: "newtons-first-law", weight: 0.3 }],
  intro: t(
    `A bridge, a hanging lamp, a book on a shelf: most of the bodies around us are at rest, held by several forces at once. A body at rest, or moving at constant velocity, is in **equilibrium**: the resultant of all the forces on it is zero.

When the forces are not along one line, the condition is easiest to use in components. Choose two directions at right angles, usually horizontal and vertical, and resolve every force:

$$\\sum F_x = 0, \\qquad \\sum F_y = 0.$$

The forces pushing one way along each direction then balance those pushing the other way. With two unknown forces, these two equations find them both.

In this lesson we find the force that balances two others, the tension in strings that hold up a weight, and the normal force on a body pulled at an angle.`,
    `桥梁、吊灯、书架上的书：我们周围的大多数物体都是静止的，同时受到几个力的作用。静止或做匀速直线运动的物体处于**平衡状态**：它所受各力的合力为零。

各力不在同一直线上时，用分量来表示平衡条件最方便。选取两个互相垂直的方向，通常是水平和竖直方向，把每个力都分解：

$$\\sum F_x = 0, \\qquad \\sum F_y = 0.$$

于是在每个方向上，指向一边的力与指向另一边的力平衡。如果有两个未知的力，这两个方程就能把它们都求出来。

这节课求与另外两个力平衡的力、悬挂重物的绳子的拉力，以及斜向拉动时物体受到的支持力。`,
  ),
  knowledgePoints: [perpendicularBalance, twoStrings, pulledAtAnAngle],
};

const slopeAngles = [15, 20, 25, 30, 35, 40] as const;

const weightComponents: KnowledgePointDef = {
  id: "components-of-weight-on-a-slope",
  title: t("Components of weight on a slope", "斜面上重力的分解"),
  explanation: t(
    `On a slope at angle $\\theta$ to the horizontal, resolve the weight $mg$ along the slope and at right angles to it:

$$\\text{down the slope: } mg\\sin\\theta, \\qquad \\text{into the slope: } mg\\cos\\theta.$$

The angle between the weight and the line at right angles to the slope is $\\theta$ itself, the angle of the slope. A $5\\ \\mathrm{kg}$ block on a $30^{\\circ}$ slope has $49 \\times 0.5 = 24.5\\ \\mathrm{N}$ down the slope and $49 \\times 0.866 \\approx 42.4\\ \\mathrm{N}$ into it. The normal force balances the second: $N = mg\\cos\\theta$.

{{figure 0}}

> **Watch out.** The steeper the slope, the larger $\\sin\\theta$: the part **down the slope** uses $\\sin$, not $\\cos$. Check with extremes: on level ground, $\\theta = 0$, nothing pulls along the surface.`,
    `在倾角为 $\\theta$ 的斜面上，把重力 $mg$ 沿斜面方向和垂直于斜面方向分解：

$$\\text{沿斜面向下：} mg\\sin\\theta, \\qquad \\text{垂直于斜面：} mg\\cos\\theta.$$

重力与斜面法线之间的夹角就是斜面的倾角 $\\theta$。$5\\ \\mathrm{kg}$ 的物块在 $30^{\\circ}$ 的斜面上，沿斜面向下的分力为 $49 \\times 0.5 = 24.5\\ \\mathrm{N}$，垂直于斜面的分力为 $49 \\times 0.866 \\approx 42.4\\ \\mathrm{N}$。支持力与后者平衡：$N = mg\\cos\\theta$。

{{figure 0}}

> **注意。** 斜面越陡，$\\sin\\theta$ 越大：**沿斜面**的分力用 $\\sin$，不是 $\\cos$。用极端情况检验：在水平面上 $\\theta = 0$，没有沿表面的分力。`,
  ),
  figures: [
    fig(
      slope(30, "θ", [
        { along: "weight", label: "mg", tone: "action" },
        { along: "down", label: "mg sin θ", length: 32 },
        { along: "normal", label: "N" },
      ]),
      "A block on a slope at angle θ, with its weight mg, the component mg sin θ down the slope and the normal force N.",
      "倾角为 θ 的斜面上的物块，受重力 mg、沿斜面向下的分力 mg sin θ 和支持力 N。",
    ),
  ],
  generate(rng) {
    const along = rng.cycle([true, false]);
    const angle = rng.pick(slopeAngles);
    const m = Q.of(rng.pick([2, 4, 5, 8, 10, 12]));
    const w = m.mul(g);
    const s = sin(angle);
    const c = cos(angle);
    const answer = w.mul(along ? s : c);
    const other = w.mul(along ? c : s);
    const what = along
      ? t("the component of its weight down the slope", "重力沿斜面向下的分力")
      : t("the normal force of the slope on it", "斜面对它的支持力");
    return {
      ...quantityProblem({
        prompt: t(
          `A block of mass $${qty(m, "kg")}$ rests on a slope at $${angle}^{\\circ}$ to the horizontal. Taking $g = ${qty(g, "N/kg")}$, what is ${what.en}?`,
          `质量为 $${qty(m, "kg")}$ 的物块静止在倾角为 $${angle}^{\\circ}$ 的斜面上。取 $g = ${qty(g, "N/kg")}$，${what["zh-CN"]}是多少？`,
        ),
        answer,
        unit: "N",
        mistakes: [
          {
            value: other,
            why: along
              ? t(
                  "Down the slope is $mg\\sin\\theta$; $mg\\cos\\theta$ is into the slope.",
                  "沿斜面向下是 $mg\\sin\\theta$；$mg\\cos\\theta$ 是垂直于斜面的分力。",
                )
              : t(
                  "The normal force balances $mg\\cos\\theta$; $mg\\sin\\theta$ is along the slope.",
                  "支持力与 $mg\\cos\\theta$ 平衡；$mg\\sin\\theta$ 沿斜面。",
                ),
          },
          {
            value: w,
            why: t("On a slope only a component of the weight acts in each direction.", "在斜面上，每个方向只有重力的一个分力。"),
          },
          {
            value: m.mul(along ? s : c),
            why: t("Resolve the weight $mg$ in newtons, not the mass.", "要分解的是以牛顿为单位的重力 $mg$，而不是质量。"),
          },
        ],
        solution: along
          ? t(
              `The weight is $mg = ${show(m)} \\times ${show(g)} ${approx(w)} ${qty(w, "N")}$. Its component down the slope is

$$mg\\sin ${angle}^{\\circ} = ${show(w)} \\times ${show(s)} ${approx(answer)} ${qty(answer, "N")}.$$

**Check.** $${angle}^{\\circ} < 45^{\\circ}$ would give less than the part into the slope, $${show(other)}\\ \\mathrm{N}$; here it is ${angle < 45 ? "less" : "more"}, as expected. ✓`,
              `重力 $mg = ${show(m)} \\times ${show(g)} ${approx(w)} ${qty(w, "N")}$。沿斜面向下的分力为

$$mg\\sin ${angle}^{\\circ} = ${show(w)} \\times ${show(s)} ${approx(answer)} ${qty(answer, "N")}.$$

**检验。** 倾角小于 $45^{\\circ}$ 时它应小于垂直于斜面的分力 $${show(other)}\\ \\mathrm{N}$；这里确实${angle < 45 ? "更小" : "更大"}。✓`,
            )
          : t(
              `The weight is $mg = ${show(m)} \\times ${show(g)} ${approx(w)} ${qty(w, "N")}$. At right angles to the slope nothing accelerates, so the normal force balances the component of the weight into the slope:

$$N = mg\\cos ${angle}^{\\circ} = ${show(w)} \\times ${show(c)} ${approx(answer)} ${qty(answer, "N")}.$$

**Check.** $N$ is less than the weight, $${show(w)}\\ \\mathrm{N}$, as it is on any slope. ✓`,
              `重力 $mg = ${show(m)} \\times ${show(g)} ${approx(w)} ${qty(w, "N")}$。垂直于斜面的方向没有加速度，支持力与重力垂直于斜面的分力平衡：

$$N = mg\\cos ${angle}^{\\circ} = ${show(w)} \\times ${show(c)} ${approx(answer)} ${qty(answer, "N")}.$$

**检验。** $N$ 小于重力 $${show(w)}\\ \\mathrm{N}$，在斜面上总是如此。✓`,
            ),
      }),
      figure: fig(
        slope(angle, `${angle}°`, [], `${show(m)} kg`),
        `A ${show(m)} kg block on a slope at ${angle}°.`,
        `倾角为 ${angle}° 的斜面上有一个 ${show(m)} kg 的物块。`,
      ),
    };
  },
};

const smoothSlopeAcceleration: KnowledgePointDef = {
  id: "acceleration-down-a-smooth-slope",
  title: t("Acceleration down a smooth slope", "沿光滑斜面下滑的加速度"),
  explanation: t(
    `On a smooth slope there is no friction. The normal force balances $mg\\cos\\theta$, so the resultant is the component of the weight down the slope, $mg\\sin\\theta$, and

$$a = \\frac{mg\\sin\\theta}{m} = g\\sin\\theta.$$

The mass cancels: every body slides down the same smooth slope with the same acceleration. On a $30^{\\circ}$ slope, $a = 9.8 \\times 0.5 = 4.9\\ \\mathrm{m/s^2}$.

> **Watch out.** The acceleration is $g\\sin\\theta$, always less than $g$; using $\\cos\\theta$ would make it largest on the gentlest slopes.`,
    `光滑斜面上没有摩擦力。支持力与 $mg\\cos\\theta$ 平衡，合力就是重力沿斜面向下的分力 $mg\\sin\\theta$，所以

$$a = \\frac{mg\\sin\\theta}{m} = g\\sin\\theta.$$

质量消去了：任何物体沿同一个光滑斜面下滑，加速度都相同。在 $30^{\\circ}$ 的斜面上，$a = 9.8 \\times 0.5 = 4.9\\ \\mathrm{m/s^2}$。

> **注意。** 加速度是 $g\\sin\\theta$，总小于 $g$；如果用 $\\cos\\theta$，越平缓的斜面加速度反而越大。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["a", "a", "v"] as const);
    const angle = rng.pick(slopeAngles);
    const s = sin(angle);
    const a = g.mul(s);
    if (ask === "a") {
      const m = Q.of(rng.pick([2, 5, 10, 40, 60]));
      return quantityProblem({
        prompt: t(
          `A ${rng.pick(["sledge", "trolley", "block"])} of mass $${qty(m, "kg")}$ is released on a smooth slope at $${angle}^{\\circ}$ to the horizontal. Taking $g = ${qty(g, "m/s^2")}$, what is its acceleration?`,
          `质量为 $${qty(m, "kg")}$ 的物体在倾角为 $${angle}^{\\circ}$ 的光滑斜面上由静止释放。取 $g = ${qty(g, "m/s^2")}$，它的加速度是多少？`,
        ),
        answer: a,
        unit: "m/s^2",
        mistakes: [
          {
            value: g.mul(cos(angle)),
            why: t("Down the slope the component of the weight is $mg\\sin\\theta$.", "重力沿斜面向下的分力是 $mg\\sin\\theta$。"),
          },
          { value: g, why: t("Only the component of the weight along the slope accelerates it.", "只有重力沿斜面的分力使它加速。") },
          {
            value: a.mul(m),
            why: t(
              "This is the force $mg\\sin\\theta$; divide by the mass for the acceleration.",
              "这是力 $mg\\sin\\theta$；除以质量才是加速度。",
            ),
          },
        ],
        solution: t(
          `With no friction, the resultant down the slope is $mg\\sin\\theta$, so the mass cancels:

$$a = g\\sin ${angle}^{\\circ} = ${show(g)} \\times ${show(s)} ${approx(a)} ${qty(a, "m/s^2")}.$$

The mass, $${qty(m, "kg")}$, does not matter.

**Check.** Less than $g$, as it must be on a slope, and larger on steeper slopes. ✓`,
          `没有摩擦力，沿斜面向下的合力为 $mg\\sin\\theta$，质量消去：

$$a = g\\sin ${angle}^{\\circ} = ${show(g)} \\times ${show(s)} ${approx(a)} ${qty(a, "m/s^2")}.$$

质量 $${qty(m, "kg")}$ 并不影响结果。

**检验。** 比 $g$ 小，在斜面上理应如此；斜面越陡，加速度越大。✓`,
        ),
      });
    }
    const len = Q.of(rng.pick([2, 3, 4, 5, 6, 8]));
    const v2 = Q.of(2).mul(a).mul(len);
    const v = decimal(Math.sqrt(v2.toNumber()));
    return quantityProblem({
      prompt: t(
        `A block slides from rest down a smooth slope $${qty(len, "m")}$ long, at $${angle}^{\\circ}$ to the horizontal. Taking $g = ${qty(g, "m/s^2")}$, how fast is it moving at the bottom?`,
        `物块从静止开始沿长 $${qty(len, "m")}$、倾角为 $${angle}^{\\circ}$ 的光滑斜面滑下。取 $g = ${qty(g, "m/s^2")}$，它到达底端时的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: decimal(Math.sqrt(2 * g.toNumber() * len.toNumber())),
          why: t("The acceleration along the slope is $g\\sin\\theta$, not $g$.", "沿斜面的加速度是 $g\\sin\\theta$，不是 $g$。"),
        },
        { value: v2, why: t("This is $v^{2}$; take its square root.", "这是 $v^{2}$；还要开平方。") },
        {
          value: decimal(Math.sqrt(2 * g.toNumber() * cos(angle).toNumber() * len.toNumber())),
          why: t("Down the slope the acceleration is $g\\sin\\theta$.", "沿斜面向下的加速度是 $g\\sin\\theta$。"),
        },
      ],
      solution: t(
        `The acceleration down the smooth slope is $a = g\\sin ${angle}^{\\circ} = ${show(g)} \\times ${show(s)} ${approx(a)} ${qty(a, "m/s^2")}$. From rest over a distance $L$, $v^{2} = 2aL$:

$$v = \\sqrt{2 \\times ${show(a)} \\times ${show(len)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** Falling straight down the height $L\\sin\\theta$ would give the same speed, $\\sqrt{2gL\\sin\\theta}$: a smooth slope changes the time, not the final speed. ✓`,
        `沿光滑斜面向下的加速度 $a = g\\sin ${angle}^{\\circ} = ${show(g)} \\times ${show(s)} ${approx(a)} ${qty(a, "m/s^2")}$。从静止开始滑过距离 $L$，$v^{2} = 2aL$：

$$v = \\sqrt{2 \\times ${show(a)} \\times ${show(len)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 从高度 $L\\sin\\theta$ 竖直落下，速度也是 $\\sqrt{2gL\\sin\\theta}$：光滑斜面只改变所用的时间，不改变末速度。✓`,
      ),
    });
  },
};

const pushUpASlope: KnowledgePointDef = {
  id: "force-to-hold-a-body-on-a-smooth-slope",
  title: t("Holding a body on a smooth slope", "使物体静止在光滑斜面上的力"),
  explanation: t(
    `To hold a body still on a smooth slope with a force along the slope, the force must balance the component of the weight down the slope:

$$F = mg\\sin\\theta.$$

To pull it up the slope at constant speed needs the same force, since constant velocity means a zero resultant too. Holding a $50\\ \\mathrm{kg}$ trolley on a $20^{\\circ}$ ramp takes $490 \\times 0.342 \\approx 168\\ \\mathrm{N}$, about a third of its weight: this is why ramps make loads easier to raise.

> **Watch out.** The force along the slope balances only $mg\\sin\\theta$; the other component, $mg\\cos\\theta$, is balanced by the normal force.`,
    `用沿斜面的力使物体静止在光滑斜面上，这个力必须与重力沿斜面向下的分力平衡：

$$F = mg\\sin\\theta.$$

沿斜面匀速向上拉它也需要同样大的力，因为匀速运动时合力同样为零。在 $20^{\\circ}$ 的坡道上拉住 $50\\ \\mathrm{kg}$ 的推车，需要 $490 \\times 0.342 \\approx 168\\ \\mathrm{N}$，约为重力的三分之一：这就是用斜面搬运重物更省力的原因。

> **注意。** 沿斜面的力只平衡 $mg\\sin\\theta$；另一个分力 $mg\\cos\\theta$ 由支持力平衡。`,
  ),
  generate(rng) {
    const moving = rng.cycle([false, true]);
    const angle = rng.pick([10, 12, 15, 20, 25, 30]);
    const m = Q.of(rng.pick([20, 30, 50, 60, 80, 120]));
    const w = m.mul(g);
    const f = w.mul(sin(angle));
    const how = moving ? t("pull it up the slope at a constant speed", "沿斜面匀速向上拉它") : t("hold it at rest", "使它保持静止");
    return {
      ...quantityProblem({
        prompt: t(
          `A trolley of mass $${qty(m, "kg")}$ is on a smooth ramp at $${angle}^{\\circ}$ to the horizontal. Taking $g = ${qty(g, "N/kg")}$, what force along the ramp is needed to ${how.en}?`,
          `质量为 $${qty(m, "kg")}$ 的推车在倾角为 $${angle}^{\\circ}$ 的光滑坡道上。取 $g = ${qty(g, "N/kg")}$，要${how["zh-CN"]}，需要沿坡道施加多大的力？`,
        ),
        answer: f,
        unit: "N",
        mistakes: [
          {
            value: w.mul(cos(angle)),
            why: t(
              "The force along the slope balances $mg\\sin\\theta$; $mg\\cos\\theta$ is balanced by the normal force.",
              "沿斜面的力平衡 $mg\\sin\\theta$；$mg\\cos\\theta$ 由支持力平衡。",
            ),
          },
          {
            value: w,
            why: t("On a ramp only the component of the weight along it must be balanced.", "在坡道上只需平衡重力沿坡道的分力。"),
          },
        ],
        solution: t(
          `${moving ? "At constant speed" : "At rest"} the resultant is zero, so along the ramp the force balances the component of the weight down it. The weight is $${show(m)} \\times ${show(g)} ${approx(w)} ${qty(w, "N")}$, and

$$F = mg\\sin ${angle}^{\\circ} = ${show(w)} \\times ${show(sin(angle))} ${approx(f)} ${qty(f, "N")}.$$

**Check.** The force is much less than the weight, which is the point of a ramp. ✓`,
          `${moving ? "匀速运动时" : "静止时"}合力为零，所以沿坡道方向，拉力与重力沿坡道向下的分力平衡。重力为 $${show(m)} \\times ${show(g)} ${approx(w)} ${qty(w, "N")}$，

$$F = mg\\sin ${angle}^{\\circ} = ${show(w)} \\times ${show(sin(angle))} ${approx(f)} ${qty(f, "N")}.$$

**检验。** 所需的力比重力小得多，这正是坡道的用处。✓`,
        ),
      }),
      figure: fig(
        slope(angle, `${angle}°`, [{ along: "up", label: "F" }], `${show(m)} kg`),
        `A ${show(m)} kg trolley on a ramp at ${angle}°, with a force F up the ramp.`,
        `倾角为 ${angle}° 的坡道上 ${show(m)} kg 的推车，受沿坡道向上的力 F。`,
      ),
    };
  },
};

/** forcesOnASlope teaches resolving weight on an inclined plane and motion on a smooth slope. */
export const forcesOnASlope: TopicDef = {
  id: "forces-on-a-slope",
  title: t("Forces on a Slope", "斜面上的受力"),
  summary: t(
    "Resolve the weight of a body on a slope, find its acceleration and speed down a smooth slope, and the force that holds it there.",
    "把斜面上物体的重力分解，求物体沿光滑斜面下滑的加速度和速度，以及使它静止的力。",
  ),
  strand: "mechanics",
  prerequisites: ["equilibrium-of-forces", "newtons-second-law"],
  encompasses: [{ topic: "equilibrium-of-forces", weight: 0.3 }],
  intro: t(
    `Ramps, roads up hills, slides in a playground: slopes are everywhere, and a body on one is pulled along it by part of its own weight.

To deal with a slope, resolve the forces not horizontally and vertically but **along the slope and at right angles to it**. Then the normal force and the motion each lie along one of the two directions. For a slope at angle $\\theta$ to the horizontal:

- the weight has a component $mg\\sin\\theta$ down the slope and $mg\\cos\\theta$ into it;
- the normal force balances the part into the slope, $N = mg\\cos\\theta$;
- what is left along the slope decides the motion.

In this lesson we resolve the weight, find the acceleration and the final speed down a smooth slope, and the force needed to hold a load on a ramp.`,
    `坡道、上山的公路、游乐场的滑梯：斜面随处可见，斜面上的物体受到自身重力的一部分沿斜面拉它。

处理斜面问题时，不按水平和竖直方向分解，而是**沿斜面和垂直于斜面**分解各力。这样，支持力和运动方向各自落在一个方向上。对于倾角为 $\\theta$ 的斜面：

- 重力沿斜面向下的分力为 $mg\\sin\\theta$，垂直于斜面的分力为 $mg\\cos\\theta$；
- 支持力与垂直于斜面的分力平衡，$N = mg\\cos\\theta$；
- 沿斜面剩下的力决定物体的运动。

这节课分解重力，求物体沿光滑斜面下滑的加速度和末速度，以及在坡道上拉住重物所需的力。`,
  ),
  knowledgePoints: [weightComponents, smoothSlopeAcceleration, pushUpASlope],
};

const atRestOnARoughSlope: KnowledgePointDef = {
  id: "friction-on-a-body-at-rest-on-a-slope",
  title: t("Friction on a body at rest on a slope", "静止在斜面上的物体受到的摩擦力"),
  explanation: t(
    `A body at rest on a rough slope is held by static friction up the slope. Along the slope the forces balance, so

$$f = mg\\sin\\theta.$$

The friction depends on the angle and the weight, not on $\\mu$, as long as the body does not slide. A $3\\ \\mathrm{kg}$ book at rest on a board tilted at $20^{\\circ}$ has $f = 29.4 \\times 0.342 \\approx 10.1\\ \\mathrm{N}$ of friction on it.

> **Watch out.** $\\mu mg\\cos\\theta$ is only the greatest static friction. A body at rest needs just enough friction to balance $mg\\sin\\theta$.`,
    `静止在粗糙斜面上的物体受到沿斜面向上的静摩擦力。沿斜面方向各力平衡，所以

$$f = mg\\sin\\theta.$$

只要物体不滑动，摩擦力就只取决于倾角和重力，而与 $\\mu$ 无关。$3\\ \\mathrm{kg}$ 的书静止在倾斜 $20^{\\circ}$ 的木板上，受到的摩擦力为 $f = 29.4 \\times 0.342 \\approx 10.1\\ \\mathrm{N}$。

> **注意。** $\\mu mg\\cos\\theta$ 只是最大静摩擦力。静止的物体只需要恰好与 $mg\\sin\\theta$ 平衡的摩擦力。`,
  ),
  generate(rng) {
    const angle = rng.cycle([10, 15, 20, 25]);
    const m = Q.of(rng.pick([2, 3, 5, 8, 10]));
    const mu = Q.parse(rng.pick(["0.6", "0.7", "0.8"]));
    const w = m.mul(g);
    const f = w.mul(sin(angle));
    return {
      ...quantityProblem({
        prompt: t(
          `A box of mass $${qty(m, "kg")}$ rests on a board tilted at $${angle}^{\\circ}$ to the horizontal. The coefficient of static friction is $${show(mu)}$. Taking $g = ${qty(g, "N/kg")}$, what is the friction on the box?`,
          `质量为 $${qty(m, "kg")}$ 的盒子静止在倾角为 $${angle}^{\\circ}$ 的木板上，静摩擦因数为 $${show(mu)}$。取 $g = ${qty(g, "N/kg")}$，盒子受到的摩擦力是多少？`,
        ),
        answer: f,
        unit: "N",
        mistakes: [
          {
            value: mu.mul(w).mul(cos(angle)),
            why: t(
              "$\\mu mg\\cos\\theta$ is the greatest static friction; at rest friction just balances $mg\\sin\\theta$.",
              "$\\mu mg\\cos\\theta$ 是最大静摩擦力；静止时摩擦力恰好平衡 $mg\\sin\\theta$。",
            ),
          },
          {
            value: w.mul(cos(angle)),
            why: t("Friction acts along the slope, so it balances $mg\\sin\\theta$.", "摩擦力沿斜面，所以与 $mg\\sin\\theta$ 平衡。"),
          },
          {
            value: mu.mul(w),
            why: t(
              "At rest the friction is not found from $\\mu$: it balances $mg\\sin\\theta$.",
              "静止时摩擦力不由 $\\mu$ 求出：它与 $mg\\sin\\theta$ 平衡。",
            ),
          },
        ],
        solution: t(
          `The box is at rest, so along the slope the friction balances the component of the weight down it:

$$f = mg\\sin ${angle}^{\\circ} = ${show(m)} \\times ${show(g)} \\times ${show(sin(angle))} ${approx(f)} ${qty(f, "N")},$$

up the slope. The coefficient is not needed.

**Check.** The greatest static friction, $\\mu mg\\cos\\theta ${approx(mu.mul(w).mul(cos(angle)))} ${show(mu.mul(w).mul(cos(angle)))}\\ \\mathrm{N}$, is larger, so the box can indeed stay at rest. ✓`,
          `盒子静止，所以沿斜面方向，摩擦力与重力沿斜面向下的分力平衡：

$$f = mg\\sin ${angle}^{\\circ} = ${show(m)} \\times ${show(g)} \\times ${show(sin(angle))} ${approx(f)} ${qty(f, "N")},$$

方向沿斜面向上。用不到摩擦因数。

**检验。** 最大静摩擦力 $\\mu mg\\cos\\theta ${approx(mu.mul(w).mul(cos(angle)))} ${show(mu.mul(w).mul(cos(angle)))}\\ \\mathrm{N}$ 更大，所以盒子确实能保持静止。✓`,
        ),
      }),
      figure: fig(
        slope(angle, `${angle}°`, [], `${show(m)} kg`),
        `A ${show(m)} kg box at rest on a board at ${angle}°.`,
        `倾角为 ${angle}° 的木板上静止着一个 ${show(m)} kg 的盒子。`,
      ),
    };
  },
};

const constantSpeedSlope: KnowledgePointDef = {
  id: "sliding-down-a-slope-at-constant-speed",
  title: t("Sliding down a slope at constant speed", "沿斜面匀速下滑"),
  explanation: t(
    `A body that slides down a rough slope at constant speed has a zero resultant. Along the slope sliding friction balances $mg\\sin\\theta$, and at right angles $N = mg\\cos\\theta$, so

$$\\mu mg\\cos\\theta = mg\\sin\\theta, \\qquad \\mu = \\tan\\theta.$$

A block that slides steadily down a plank tilted at $20^{\\circ}$ has $\\mu = \\tan 20^{\\circ} \\approx 0.364$. This is a simple way to measure a coefficient of friction.

> **Watch out.** $\\mu = \\tan\\theta$ holds only for sliding at **constant speed**. The mass cancels, so it is not needed.`,
    `沿粗糙斜面匀速下滑的物体合力为零。沿斜面方向，滑动摩擦力与 $mg\\sin\\theta$ 平衡；垂直于斜面方向，$N = mg\\cos\\theta$。所以

$$\\mu mg\\cos\\theta = mg\\sin\\theta, \\qquad \\mu = \\tan\\theta.$$

物块沿倾斜 $20^{\\circ}$ 的木板匀速下滑，$\\mu = \\tan 20^{\\circ} \\approx 0.364$。这是测量动摩擦因数的一个简单方法。

> **注意。** $\\mu = \\tan\\theta$ 只在**匀速**下滑时成立。质量消去了，用不到。`,
  ),
  generate(rng) {
    const angle = rng.cycle([12, 15, 18, 20, 22, 25, 28, 30]);
    const m = Q.of(rng.pick([1, 2, 3, 5]));
    const mu = decimal(Math.tan(rad(angle)));
    return quantityProblem({
      prompt: t(
        `A block of mass $${qty(m, "kg")}$ slides down a plank tilted at $${angle}^{\\circ}$ to the horizontal at a constant speed. What is the coefficient of friction between them?`,
        `质量为 $${qty(m, "kg")}$ 的物块沿倾角为 $${angle}^{\\circ}$ 的木板匀速下滑。它们之间的动摩擦因数是多少？`,
      ),
      answer: mu,
      unit: "",
      mistakes: [
        {
          value: sin(angle),
          why: t(
            "$\\mu = \\frac{f}{N} = \\frac{mg\\sin\\theta}{mg\\cos\\theta} = \\tan\\theta$.",
            "$\\mu = \\frac{f}{N} = \\frac{mg\\sin\\theta}{mg\\cos\\theta} = \\tan\\theta$。",
          ),
        },
        {
          value: decimal(1 / Math.tan(rad(angle))),
          why: t(
            "Friction balances $mg\\sin\\theta$ and $N = mg\\cos\\theta$: the ratio is $\\tan\\theta$, not its reciprocal.",
            "摩擦力平衡 $mg\\sin\\theta$，$N = mg\\cos\\theta$：比值是 $\\tan\\theta$，不是它的倒数。",
          ),
        },
      ],
      solution: t(
        `At constant speed the resultant is zero. Along the slope, friction balances the weight's component: $f = mg\\sin\\theta$. At right angles, $N = mg\\cos\\theta$. So

$$\\mu = \\frac{f}{N} = \\frac{mg\\sin ${angle}^{\\circ}}{mg\\cos ${angle}^{\\circ}} = \\tan ${angle}^{\\circ} ${approx(mu)} ${show(mu)}.$$

The mass cancels.

**Check.** A gentle slope means a small $\\mu$: $${angle}^{\\circ}$ gives $${show(mu)}$, ${angle < 45 ? "less" : "more"} than $1$. ✓`,
        `匀速运动时合力为零。沿斜面方向，摩擦力与重力的分力平衡：$f = mg\\sin\\theta$。垂直于斜面方向，$N = mg\\cos\\theta$。所以

$$\\mu = \\frac{f}{N} = \\frac{mg\\sin ${angle}^{\\circ}}{mg\\cos ${angle}^{\\circ}} = \\tan ${angle}^{\\circ} ${approx(mu)} ${show(mu)}.$$

质量消去了。

**检验。** 斜面平缓，$\\mu$ 就小：$${angle}^{\\circ}$ 对应 $${show(mu)}$，${angle < 45 ? "小于" : "大于"} $1$。✓`,
      ),
    });
  },
};

const roughSlopeAcceleration: KnowledgePointDef = {
  id: "acceleration-down-a-rough-slope",
  title: t("Acceleration down a rough slope", "沿粗糙斜面下滑的加速度"),
  explanation: t(
    `On a rough slope, sliding friction $\\mu mg\\cos\\theta$ acts up the slope against a body sliding down. The resultant is $mg\\sin\\theta - \\mu mg\\cos\\theta$, so

$$a = g(\\sin\\theta - \\mu\\cos\\theta).$$

On a $30^{\\circ}$ slope with $\\mu = 0.20$: $a = 9.8 \\times (0.5 - 0.2 \\times 0.866) \\approx 3.20\\ \\mathrm{m/s^2}$, less than $4.9\\ \\mathrm{m/s^2}$ on a smooth one.

> **Watch out.** Friction is $\\mu N$ with $N = mg\\cos\\theta$ on a slope, not $\\mu mg$.`,
    `在粗糙斜面上，向下滑动的物体受到沿斜面向上的滑动摩擦力 $\\mu mg\\cos\\theta$。合力为 $mg\\sin\\theta - \\mu mg\\cos\\theta$，所以

$$a = g(\\sin\\theta - \\mu\\cos\\theta).$$

在 $30^{\\circ}$、$\\mu = 0.20$ 的斜面上：$a = 9.8 \\times (0.5 - 0.2 \\times 0.866) \\approx 3.20\\ \\mathrm{m/s^2}$，比光滑斜面上的 $4.9\\ \\mathrm{m/s^2}$ 小。

> **注意。** 在斜面上，摩擦力是 $\\mu N$，而 $N = mg\\cos\\theta$，不是 $\\mu mg$。`,
  ),
  generate(rng) {
    const angle = rng.cycle([25, 30, 35, 40, 45]);
    const mu = Q.parse(rng.pick(["0.1", "0.15", "0.2", "0.25", "0.3"]));
    const s = sin(angle);
    const c = cos(angle);
    const a = g.mul(s.sub(mu.mul(c)));
    return {
      ...quantityProblem({
        prompt: t(
          `A sledge slides down a snowy slope at $${angle}^{\\circ}$ to the horizontal. The coefficient of friction is $${show(mu)}$. Taking $g = ${qty(g, "m/s^2")}$, what is its acceleration?`,
          `雪橇沿倾角为 $${angle}^{\\circ}$ 的雪坡下滑，动摩擦因数为 $${show(mu)}$。取 $g = ${qty(g, "m/s^2")}$，它的加速度是多少？`,
        ),
        answer: a,
        unit: "m/s^2",
        mistakes: [
          { value: g.mul(s), why: t("This ignores friction, which acts up the slope.", "这忽略了沿斜面向上的摩擦力。") },
          {
            value: g.mul(s.sub(mu)),
            why: t(
              "Friction is $\\mu mg\\cos\\theta$ on a slope, not $\\mu mg$.",
              "在斜面上，摩擦力是 $\\mu mg\\cos\\theta$，不是 $\\mu mg$。",
            ),
          },
          { value: g.mul(s.add(mu.mul(c))), why: t("Friction opposes sliding down, so it is subtracted.", "摩擦力阻碍下滑，所以要减去。") },
        ],
        solution: t(
          `Down the slope act $mg\\sin\\theta$ and, against it, friction $\\mu N = \\mu mg\\cos\\theta$. By the second law the mass cancels:

$$a = g(\\sin ${angle}^{\\circ} - ${show(mu)}\\cos ${angle}^{\\circ}) = ${show(g)} \\times (${show(s)} - ${show(mu)} \\times ${show(c)}) ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** Less than on a smooth slope, $g\\sin\\theta ${approx(g.mul(s))} ${show(g.mul(s))}\\ \\mathrm{m/s^2}$, because friction holds it back. ✓`,
          `沿斜面向下有 $mg\\sin\\theta$，与之相反的是摩擦力 $\\mu N = \\mu mg\\cos\\theta$。由牛顿第二定律，质量消去：

$$a = g(\\sin ${angle}^{\\circ} - ${show(mu)}\\cos ${angle}^{\\circ}) = ${show(g)} \\times (${show(s)} - ${show(mu)} \\times ${show(c)}) ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 比光滑斜面上的 $g\\sin\\theta ${approx(g.mul(s))} ${show(g.mul(s))}\\ \\mathrm{m/s^2}$ 小，因为摩擦力阻碍它。✓`,
        ),
      }),
      figure: fig(
        slope(angle, `${angle}°`, [
          { along: "weight", label: "mg", tone: "action" },
          { along: "normal", label: "N" },
          { along: "up", label: "f", length: 30 },
        ]),
        `A sledge on a slope at ${angle}°, with its weight mg, the normal force N and friction f up the slope.`,
        `倾角为 ${angle}° 的斜坡上的雪橇，受重力 mg、支持力 N 和沿斜面向上的摩擦力 f。`,
      ),
    };
  },
};

/** slopesWithFriction teaches static and sliding friction on an inclined plane. */
export const slopesWithFriction: TopicDef = {
  id: "slopes-with-friction",
  title: t("Slopes with Friction", "有摩擦的斜面"),
  summary: t(
    "Find the friction on a body at rest on a slope, the coefficient of friction from steady sliding, and the acceleration down a rough slope.",
    "求静止在斜面上的物体受到的摩擦力，由匀速下滑求动摩擦因数，以及沿粗糙斜面下滑的加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["forces-on-a-slope", "friction"],
  encompasses: [
    { topic: "forces-on-a-slope", weight: 0.4 },
    { topic: "friction", weight: 0.3 },
  ],
  intro: t(
    `Real slopes are rough. A book stays on a tilted board until the board is steep enough; a sledge slides down a snowy hill more slowly than it would on ice. Friction acts along the slope, against the sliding or the tendency to slide.

On a slope at angle $\\theta$:

- the normal force is $N = mg\\cos\\theta$, so sliding friction is $\\mu mg\\cos\\theta$;
- a body at rest needs static friction equal to $mg\\sin\\theta$, up the slope;
- a body sliding down has the resultant $mg\\sin\\theta - \\mu mg\\cos\\theta$.

In this lesson we find the friction on a body at rest on a slope, measure a coefficient of friction from steady sliding, and find the acceleration down a rough slope.`,
    `真实的斜面都是粗糙的。书放在倾斜的木板上，要木板足够陡才会滑下；雪橇在雪坡上比在冰面上滑得慢。摩擦力沿着斜面，阻碍物体滑动或滑动的趋势。

在倾角为 $\\theta$ 的斜面上：

- 支持力 $N = mg\\cos\\theta$，所以滑动摩擦力为 $\\mu mg\\cos\\theta$；
- 静止的物体需要沿斜面向上、大小为 $mg\\sin\\theta$ 的静摩擦力；
- 向下滑动的物体所受合力为 $mg\\sin\\theta - \\mu mg\\cos\\theta$。

这节课求静止在斜面上的物体受到的摩擦力，由匀速下滑测动摩擦因数，并求沿粗糙斜面下滑的加速度。`,
  ),
  knowledgePoints: [atRestOnARoughSlope, constantSpeedSlope, roughSlopeAcceleration],
};

const pushedBlocks: KnowledgePointDef = {
  id: "force-between-connected-bodies",
  title: t("Force between connected bodies", "连接体之间的作用力"),
  explanation: t(
    `Two bodies that move together have the same acceleration. Treat them first as one body: $a = \\frac{F}{m_1 + m_2}$. Then look at one of them alone: the force between them is what gives that one its acceleration. For a car of mass $m_1$ towing a trailer of mass $m_2$ on a smooth level road,

$$T = m_2 a = \\frac{m_2}{m_1 + m_2}F.$$

A $1000\\ \\mathrm{kg}$ car with driving force $3000\\ \\mathrm{N}$ towing a $500\\ \\mathrm{kg}$ trailer accelerates at $2\\ \\mathrm{m/s^2}$, and the tow bar pulls the trailer with $500 \\times 2 = 1000\\ \\mathrm{N}$.

> **Watch out.** The force between the bodies is not the whole driving force: it accelerates only the body behind.`,
    `一起运动的两个物体加速度相同。先把它们看作一个整体：$a = \\frac{F}{m_1 + m_2}$。再单独看其中一个：它们之间的作用力正是使这一个产生加速度的力。质量为 $m_1$ 的汽车在光滑水平路面上拖着质量为 $m_2$ 的拖车，

$$T = m_2 a = \\frac{m_2}{m_1 + m_2}F.$$

$1000\\ \\mathrm{kg}$ 的汽车牵引力为 $3000\\ \\mathrm{N}$，拖着 $500\\ \\mathrm{kg}$ 的拖车，加速度为 $2\\ \\mathrm{m/s^2}$，拖杆对拖车的拉力为 $500 \\times 2 = 1000\\ \\mathrm{N}$。

> **注意。** 物体之间的作用力不是整个牵引力：它只使后面的物体加速。`,
  ),
  generate(rng) {
    const i = rng.cycle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const tow = i % 2 === 0;
    if (tow) {
      const [m1, m2] =
        (
          [
            [1000, 500],
            [1200, 600],
            [1500, 500],
            [1200, 800],
            [1600, 400],
          ] as const
        )[i >> 1] ?? ([2, 3] as const);
      const f = Q.of(rng.pick([2400, 3000, 3600, 4000, 4800]));
      const a = f.div(Q.of(m1 + m2));
      const tension = a.mul(Q.of(m2));
      return quantityProblem({
        prompt: t(
          `A car of mass $${qty(m1, "kg")}$ tows a trailer of mass $${qty(m2, "kg")}$ along a level road. The driving force is $${qty(f, "N")}$, and resistance can be ignored. What is the force in the tow bar?`,
          `质量为 $${qty(m1, "kg")}$ 的汽车在水平路面上拖着质量为 $${qty(m2, "kg")}$ 的拖车，牵引力为 $${qty(f, "N")}$，阻力不计。拖杆中的拉力是多少？`,
        ),
        answer: tension,
        unit: "N",
        mistakes: [
          {
            value: f,
            why: t(
              "The driving force accelerates both; the tow bar accelerates only the trailer.",
              "牵引力使两者一起加速；拖杆只使拖车加速。",
            ),
          },
          {
            value: a.mul(Q.of(m1)),
            why: t("The tow bar pulls the trailer, so use the trailer's mass.", "拖杆拉的是拖车，要用拖车的质量。"),
          },
          {
            value: f.div(Q.of(2)),
            why: t("The force is not shared equally: it is in proportion to the trailer's mass.", "力不是平分的：它与拖车的质量成正比。"),
          },
        ],
        solution: t(
          `Car and trailer together: $a = \\frac{F}{m_1 + m_2} = \\frac{${show(f)}}{${m1 + m2}} ${approx(a)} ${qty(a, "m/s^2")}$.

The trailer alone is pulled only by the tow bar, so

$$T = m_2 a = ${m2} \\times ${show(a)} ${approx(tension)} ${qty(tension, "N")}.$$

**Check.** For the car alone, $F - T = ${show(f)} - ${show(tension)} ${approx(f.sub(tension))} ${show(f.sub(tension))}\\ \\mathrm{N}$, and $${m1} \\times ${show(a)} ${approx(a.mul(Q.of(m1)))} ${show(a.mul(Q.of(m1)))}\\ \\mathrm{N}$. ✓`,
          `把汽车和拖车看作整体：$a = \\frac{F}{m_1 + m_2} = \\frac{${show(f)}}{${m1 + m2}} ${approx(a)} ${qty(a, "m/s^2")}$。

单独看拖车，它只受拖杆的拉力，所以

$$T = m_2 a = ${m2} \\times ${show(a)} ${approx(tension)} ${qty(tension, "N")}.$$

**检验。** 单独看汽车，$F - T = ${show(f)} - ${show(tension)} ${approx(f.sub(tension))} ${show(f.sub(tension))}\\ \\mathrm{N}$，而 $${m1} \\times ${show(a)} ${approx(a.mul(Q.of(m1)))} ${show(a.mul(Q.of(m1)))}\\ \\mathrm{N}$。✓`,
        ),
      });
    }
    const [m1, m2] =
      (
        [
          [2, 3],
          [3, 1],
          [4, 6],
          [5, 3],
          [6, 2],
        ] as const
      )[i >> 1] ?? ([2, 3] as const);
    const f = Q.of(rng.pick([10, 12, 15, 20, 24]));
    const a = f.div(Q.of(m1 + m2));
    const contact = a.mul(Q.of(m2));
    return {
      ...quantityProblem({
        prompt: t(
          `Two blocks touch on a smooth level table: A of mass $${qty(m1, "kg")}$ and B of mass $${qty(m2, "kg")}$. A horizontal force of $${qty(f, "N")}$ pushes A, and A pushes B. How large is the force of A on B?`,
          `光滑水平桌面上有两个紧靠的物块：A 的质量为 $${qty(m1, "kg")}$，B 的质量为 $${qty(m2, "kg")}$。用 $${qty(f, "N")}$ 的水平力推 A，A 推动 B。A 对 B 的作用力有多大？`,
        ),
        answer: contact,
        unit: "N",
        mistakes: [
          {
            value: f,
            why: t(
              "The push accelerates both blocks; A pushes B only hard enough to accelerate B.",
              "推力使两个物块一起加速；A 对 B 的力只需使 B 加速。",
            ),
          },
          { value: a.mul(Q.of(m1)), why: t("A pushes B, so use B's mass.", "A 推的是 B，要用 B 的质量。") },
        ],
        solution: t(
          `Both blocks together: $a = \\frac{F}{m_A + m_B} = \\frac{${show(f)}}{${m1 + m2}} ${approx(a)} ${qty(a, "m/s^2")}$.

B alone is pushed only by A, so

$$F_{AB} = m_B a = ${m2} \\times ${show(a)} ${approx(contact)} ${qty(contact, "N")}.$$

**Check.** For A alone, $${show(f)} - ${show(contact)} ${approx(f.sub(contact))} ${show(f.sub(contact))}\\ \\mathrm{N} = ${m1} \\times ${show(a)}$. ✓`,
          `把两个物块看作整体：$a = \\frac{F}{m_A + m_B} = \\frac{${show(f)}}{${m1 + m2}} ${approx(a)} ${qty(a, "m/s^2")}$。

单独看 B，它只受 A 的推力，所以

$$F_{AB} = m_B a = ${m2} \\times ${show(a)} ${approx(contact)} ${qty(contact, "N")}.$$

**检验。** 单独看 A，$${show(f)} - ${show(contact)} ${approx(f.sub(contact))} ${show(f.sub(contact))}\\ \\mathrm{N} = ${m1} \\times ${show(a)}$。✓`,
        ),
      }),
    };
  },
};

const pulleyPairs = [
  [2, 1],
  [3, 1],
  [3, 2],
  [4, 1],
  [4, 2],
  [5, 3],
  [6, 2],
  [8, 2],
  [1, 1],
  [2, 3],
  [5, 1],
  [5, 2],
  [6, 3],
  [10, 2],
] as const;

const pulleyAcceleration: KnowledgePointDef = {
  id: "acceleration-of-a-pulley-system",
  title: t("Acceleration of a pulley system", "滑轮连接体的加速度"),
  explanation: t(
    `A block of mass $m_1$ on a smooth table is tied by a string over a pulley to a hanging mass $m_2$. Both move together with the same acceleration. Only the weight of the hanging mass drives them, and it must accelerate both masses:

$$a = \\frac{m_2 g}{m_1 + m_2}.$$

{{figure 0}}

With $m_1 = 3\\ \\mathrm{kg}$ and $m_2 = 1\\ \\mathrm{kg}$, $a = \\frac{9.8}{4} = 2.45\\ \\mathrm{m/s^2}$.

> **Watch out.** The hanging mass does not fall with $g$: its weight drives **both** masses, so divide by the total mass.`,
    `光滑桌面上质量为 $m_1$ 的物块，用跨过滑轮的细绳与悬挂的质量为 $m_2$ 的物体相连，两者一起运动，加速度相同。只有悬挂物体的重力在驱动它们，而这个力要使两个物体都加速：

$$a = \\frac{m_2 g}{m_1 + m_2}.$$

{{figure 0}}

$m_1 = 3\\ \\mathrm{kg}$、$m_2 = 1\\ \\mathrm{kg}$ 时，$a = \\frac{9.8}{4} = 2.45\\ \\mathrm{m/s^2}$。

> **注意。** 悬挂的物体不是以 $g$ 下落：它的重力要驱动**两个**物体，所以要除以总质量。`,
  ),
  figures: [
    fig(
      pulley("m₁", "m₂"),
      "A block m₁ on a table tied by a string over a pulley to a hanging mass m₂.",
      "桌面上的物块 m₁ 用跨过滑轮的细绳与悬挂的物体 m₂ 相连。",
    ),
  ],
  generate(rng) {
    const [m1, m2] = rng.cycle(pulleyPairs);
    const a = Q.of(m2)
      .mul(g)
      .div(Q.of(m1 + m2));
    return {
      ...quantityProblem({
        prompt: t(
          `A block of mass $${qty(m1, "kg")}$ on a smooth level table is tied by a light string over a smooth pulley to a hanging mass of $${qty(m2, "kg")}$. Taking $g = ${qty(g, "m/s^2")}$, what is their acceleration?`,
          `光滑水平桌面上质量为 $${qty(m1, "kg")}$ 的物块，用跨过光滑滑轮的轻绳与质量为 $${qty(m2, "kg")}$ 的悬挂物体相连。取 $g = ${qty(g, "m/s^2")}$，它们的加速度是多少？`,
        ),
        answer: a,
        unit: "m/s^2",
        mistakes: [
          {
            value: g,
            why: t(
              "The hanging mass also drags the block: its weight accelerates both.",
              "悬挂的物体还要拖动物块：它的重力使两者一起加速。",
            ),
          },
          {
            value: Q.of(m2).mul(g).div(Q.of(m1)),
            why: t("Both masses accelerate: divide by $m_1 + m_2$.", "两个物体都在加速：要除以 $m_1 + m_2$。"),
          },
          {
            value: Q.of(m2).div(Q.of(m1 + m2)),
            why: t("The driving force is the weight $m_2 g$, in newtons.", "驱动力是重力 $m_2 g$，单位是牛顿。"),
          },
        ],
        solution: t(
          `Table and pulley are smooth, so the only force driving the system is the hanging weight, $m_2 g = ${m2} \\times ${show(g)} ${approx(Q.of(m2).mul(g))} ${qty(Q.of(m2).mul(g), "N")}$. It accelerates both masses together:

$$a = \\frac{m_2 g}{m_1 + m_2} = \\frac{${show(Q.of(m2).mul(g))}}{${m1 + m2}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** Less than $g$, as it must be while the hanging mass drags the block. ✓`,
          `桌面和滑轮都光滑，驱动整个系统的只有悬挂物体的重力 $m_2 g = ${m2} \\times ${show(g)} ${approx(Q.of(m2).mul(g))} ${qty(Q.of(m2).mul(g), "N")}$。它使两个物体一起加速：

$$a = \\frac{m_2 g}{m_1 + m_2} = \\frac{${show(Q.of(m2).mul(g))}}{${m1 + m2}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 比 $g$ 小，悬挂的物体拖着物块时理应如此。✓`,
        ),
      }),
      figure: fig(
        pulley(`${m1} kg`, `${m2} kg`),
        `A ${m1} kg block on a table tied over a pulley to a hanging ${m2} kg mass.`,
        `桌面上 ${m1} kg 的物块跨过滑轮与悬挂的 ${m2} kg 物体相连。`,
      ),
    };
  },
};

const pulleyTension: KnowledgePointDef = {
  id: "tension-in-a-pulley-string",
  title: t("Tension in a pulley string", "滑轮细绳的拉力"),
  explanation: t(
    `Once the acceleration of the pulley system is known, look at one body alone. The block on the smooth table is pulled only by the string, so

$$T = m_1 a = \\frac{m_1 m_2 g}{m_1 + m_2}.$$

For the hanging mass, $m_2 g - T = m_2 a$ gives the same tension. With $m_1 = 3\\ \\mathrm{kg}$, $m_2 = 1\\ \\mathrm{kg}$: $a = 2.45\\ \\mathrm{m/s^2}$ and $T = 3 \\times 2.45 = 7.35\\ \\mathrm{N}$.

> **Watch out.** The tension is **less** than the hanging weight $m_2 g$: if it were equal, the hanging mass would not accelerate.`,
    `求出滑轮系统的加速度后，单独看其中一个物体。光滑桌面上的物块只受细绳的拉力，所以

$$T = m_1 a = \\frac{m_1 m_2 g}{m_1 + m_2}.$$

对悬挂的物体，$m_2 g - T = m_2 a$ 得出同样的拉力。$m_1 = 3\\ \\mathrm{kg}$、$m_2 = 1\\ \\mathrm{kg}$ 时：$a = 2.45\\ \\mathrm{m/s^2}$，$T = 3 \\times 2.45 = 7.35\\ \\mathrm{N}$。

> **注意。** 拉力**小于**悬挂物体的重力 $m_2 g$：如果相等，悬挂的物体就不会加速。`,
  ),
  generate(rng) {
    const [m1, m2] = rng.cycle(pulleyPairs);
    const w2 = Q.of(m2).mul(g);
    const a = w2.div(Q.of(m1 + m2));
    const tension = a.mul(Q.of(m1));
    return {
      ...quantityProblem({
        prompt: t(
          `A block of mass $${qty(m1, "kg")}$ on a smooth level table is tied by a light string over a smooth pulley to a hanging mass of $${qty(m2, "kg")}$. Taking $g = ${qty(g, "N/kg")}$, what is the tension in the string while they move?`,
          `光滑水平桌面上质量为 $${qty(m1, "kg")}$ 的物块，用跨过光滑滑轮的轻绳与质量为 $${qty(m2, "kg")}$ 的悬挂物体相连。取 $g = ${qty(g, "N/kg")}$，运动过程中绳子的拉力是多少？`,
        ),
        answer: tension,
        unit: "N",
        mistakes: [
          {
            value: w2,
            why: t(
              "If the tension equalled the hanging weight, the hanging mass would not accelerate.",
              "如果拉力等于悬挂物体的重力，悬挂的物体就不会加速。",
            ),
          },
          {
            value: a.mul(Q.of(m2)),
            why: t(
              "The string pulls the table block, so $T = m_1 a$; $m_2 a$ is the resultant on the hanging mass.",
              "绳子拉的是桌上的物块，$T = m_1 a$；$m_2 a$ 是悬挂物体所受的合力。",
            ),
          },
        ],
        solution: t(
          `First the acceleration of the whole system: $a = \\frac{m_2 g}{m_1 + m_2} = \\frac{${show(w2)}}{${m1 + m2}} ${approx(a)} ${qty(a, "m/s^2")}$.

The block on the smooth table is pulled only by the string:

$$T = m_1 a = ${m1} \\times ${show(a)} ${approx(tension)} ${qty(tension, "N")}.$$

**Check.** For the hanging mass, $m_2 g - T = ${show(w2)} - ${show(tension)} ${approx(w2.sub(tension))} ${show(w2.sub(tension))}\\ \\mathrm{N}$, which is $m_2 a = ${m2} \\times ${show(a)}$. ✓`,
          `先求整个系统的加速度：$a = \\frac{m_2 g}{m_1 + m_2} = \\frac{${show(w2)}}{${m1 + m2}} ${approx(a)} ${qty(a, "m/s^2")}$。

光滑桌面上的物块只受绳子的拉力：

$$T = m_1 a = ${m1} \\times ${show(a)} ${approx(tension)} ${qty(tension, "N")}.$$

**检验。** 对悬挂的物体，$m_2 g - T = ${show(w2)} - ${show(tension)} ${approx(w2.sub(tension))} ${show(w2.sub(tension))}\\ \\mathrm{N}$，正是 $m_2 a = ${m2} \\times ${show(a)}$。✓`,
        ),
      }),
      figure: fig(
        pulley(`${m1} kg`, `${m2} kg`),
        `A ${m1} kg block on a table tied over a pulley to a hanging ${m2} kg mass.`,
        `桌面上 ${m1} kg 的物块跨过滑轮与悬挂的 ${m2} kg 物体相连。`,
      ),
    };
  },
};

/** connectedBodies teaches bodies that move together: towing, pushing and pulley systems. */
export const connectedBodies: TopicDef = {
  id: "connected-bodies",
  title: t("Connected Bodies", "连接体"),
  summary: t(
    "Find the force between bodies moving together, and the acceleration and tension of a block pulled over a pulley by a hanging mass.",
    "求一起运动的物体之间的作用力，以及悬挂物体通过滑轮拉动物块时的加速度和绳子的拉力。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-third-law"],
  encompasses: [{ topic: "newtons-second-law", weight: 0.3 }],
  intro: t(
    `A train of carriages, a car towing a caravan, a lift and its counterweight: often several bodies move together, linked by couplings, strings or simple contact. They share one acceleration, and the forces between them come in third-law pairs.

The method has two steps:

1. Treat the bodies as **one system**. The forces between them cancel in pairs, so only the outside forces count: $a = \\frac{F_{\\text{outside}}}{m_{\\text{total}}}$.
2. Look at **one body alone**. The force on it from its partner is now an outside force, and the second law for that body finds it.

In this lesson we find the force in a tow bar and between blocks pushed together, and the acceleration and tension of a block pulled across a table by a hanging mass over a pulley.`,
    `一列车厢、拖着房车的汽车、电梯和它的配重：常常有几个物体通过挂钩、绳子或直接接触连在一起运动。它们的加速度相同，彼此之间的力成对出现，遵从牛顿第三定律。

方法分两步：

1. 把这些物体看作**一个整体**。它们之间的力成对抵消，只有外力起作用：$a = \\frac{F_{\\text{外}}}{m_{\\text{总}}}$。
2. **单独**看其中一个物体。这时同伴对它的力成了外力，对这个物体用牛顿第二定律就能求出。

这节课求拖杆中的力和被一起推动的物块之间的力，以及悬挂物体通过滑轮拉动桌上物块时的加速度和绳子的拉力。`,
  ),
  knowledgePoints: [pushedBlocks, pulleyAcceleration, pulleyTension],
};

const liftScale: KnowledgePointDef = {
  id: "scale-reading-in-a-lift",
  title: t("Scale reading in a lift", "电梯中台秤的示数"),
  explanation: t(
    `A person standing on bathroom scales in a lift is pressed by the floor with the normal force $N$, which is what the scales read. Take up as positive. By the second law, $N - mg = ma$, so

$$N = m(g + a),$$

where $a$ is the acceleration, positive upwards. Accelerating upwards (starting to rise, or stopping on the way down) the reading is greater than $mg$: **overweight**. Accelerating downwards (starting to fall, or stopping on the way up) it is less: **weightlessness in part**. A $50\\ \\mathrm{kg}$ person in a lift accelerating up at $2\\ \\mathrm{m/s^2}$ reads $50 \\times 11.8 = 590\\ \\mathrm{N}$.

> **Watch out.** What matters is the direction of the **acceleration**, not of the motion. At constant velocity, up or down, the reading is just $mg$.`,
    `人站在电梯里的台秤上，地板对人的支持力 $N$ 就是台秤的示数。取向上为正方向，由牛顿第二定律，$N - mg = ma$，所以

$$N = m(g + a),$$

其中 $a$ 是加速度，向上为正。加速度向上（向上启动，或向下运动时减速）时，示数大于 $mg$：**超重**。加速度向下（向下启动，或向上运动时减速）时，示数小于 $mg$：**失重**。$50\\ \\mathrm{kg}$ 的人在以 $2\\ \\mathrm{m/s^2}$ 向上加速的电梯中，示数为 $50 \\times 11.8 = 590\\ \\mathrm{N}$。

> **注意。** 起决定作用的是**加速度**的方向，而不是运动的方向。匀速运动时，无论向上还是向下，示数都等于 $mg$。`,
  ),
  generate(rng) {
    const cases = [
      { en: "starts moving upwards", zh: "向上启动", up: true },
      { en: "is moving downwards and slows to a stop", zh: "向下运动并减速停下", up: true },
      { en: "starts moving downwards", zh: "向下启动", up: false },
      { en: "is moving upwards and slows to a stop", zh: "向上运动并减速停下", up: false },
    ] as const;
    const c = rng.cycle(cases);
    const m = Q.of(rng.pick([40, 45, 50, 55, 60, 70]));
    const a = Q.parse(rng.pick(["0.8", "1.2", "1.5", "2", "2.5"]));
    const n = m.mul(c.up ? g.add(a) : g.sub(a));
    return quantityProblem({
      prompt: t(
        `A person of mass $${qty(m, "kg")}$ stands on scales in a lift. The lift ${c.en}, with an acceleration of size $${qty(a, "m/s^2")}$. Taking $g = ${qty(g, "m/s^2")}$, what do the scales read, in newtons?`,
        `质量为 $${qty(m, "kg")}$ 的人站在电梯里的台秤上。电梯${c.zh}，加速度大小为 $${qty(a, "m/s^2")}$。取 $g = ${qty(g, "m/s^2")}$，台秤的示数是多少牛顿？`,
      ),
      answer: n,
      unit: "N",
      mistakes: [
        {
          value: m.mul(c.up ? g.sub(a) : g.add(a)),
          why: t(
            "Find the direction of the acceleration, not of the motion: it decides whether the reading rises or falls.",
            "要看加速度的方向，而不是运动的方向：它决定示数变大还是变小。",
          ),
        },
        {
          value: m.mul(g),
          why: t("The lift accelerates, so the floor's push differs from the weight.", "电梯在加速，地板的支持力不等于重力。"),
        },
        {
          value: m.mul(a),
          why: t("This is only the resultant $ma$; the floor must also support the weight.", "这只是合力 $ma$；地板还要承担重力。"),
        },
      ],
      solution: t(
        `The acceleration is ${c.up ? "upwards" : "downwards"}. With up positive, $N - mg = ma$ where $a = ${c.up ? "" : "-"}${show(a)}\\ \\mathrm{m/s^2}$, so

$$N = m(g ${c.up ? "+" : "-"} ${show(a)}) = ${show(m)} \\times ${show(c.up ? g.add(a) : g.sub(a))} ${approx(n)} ${qty(n, "N")}.$$

**Check.** The weight is $${show(m.mul(g))}\\ \\mathrm{N}$; the reading is ${c.up ? "more" : "less"}, as an ${c.up ? "upward" : "downward"} acceleration requires. ✓`,
        `加速度方向${c.up ? "向上" : "向下"}。取向上为正，$N - mg = ma$，其中 $a = ${c.up ? "" : "-"}${show(a)}\\ \\mathrm{m/s^2}$，所以

$$N = m(g ${c.up ? "+" : "-"} ${show(a)}) = ${show(m)} \\times ${show(c.up ? g.add(a) : g.sub(a))} ${approx(n)} ${qty(n, "N")}.$$

**检验。** 重力为 $${show(m.mul(g))}\\ \\mathrm{N}$；示数${c.up ? "更大" : "更小"}，与加速度${c.up ? "向上" : "向下"}相符。✓`,
      ),
    });
  },
};

const heavierOrLighter: KnowledgePointDef = {
  id: "overweight-and-weightlessness",
  title: t("Overweight and weightlessness", "超重和失重"),
  explanation: t(
    `Whether scales read more or less than the weight depends only on the direction of the acceleration:

- acceleration **upwards**: reading greater than $mg$ (**overweight**);
- **no** acceleration, at rest or at constant velocity: reading equal to $mg$;
- acceleration **downwards**: reading less than $mg$ (**weightlessness**); in free fall, $a = g$, the reading is zero, **complete weightlessness**.

A lift slowing down on its way up accelerates downwards, so its passengers feel lighter even though they are still rising.

> **Watch out.** Overweight does not mean the weight $mg$ has grown: only the normal force has changed. The Earth's pull is the same throughout.`,
    `台秤的示数比重力大还是小，只取决于加速度的方向：

- 加速度**向上**：示数大于 $mg$（**超重**）；
- **没有**加速度，静止或匀速运动：示数等于 $mg$；
- 加速度**向下**：示数小于 $mg$（**失重**）；自由下落时 $a = g$，示数为零，叫作**完全失重**。

电梯在上升途中减速时加速度向下，所以乘客虽然仍在上升，却感到变轻了。

> **注意。** 超重并不是重力 $mg$ 变大了：变的只是支持力。地球的吸引始终不变。`,
  ),
  generate(rng) {
    const situations = [
      { en: "A lift starts moving upwards from the ground floor.", zh: "电梯从一楼开始向上启动。", k: "more" },
      { en: "A lift moving downwards slows to a stop at the ground floor.", zh: "向下运动的电梯在一楼减速停下。", k: "more" },
      { en: "A lift moves upwards at a constant speed.", zh: "电梯匀速上升。", k: "same" },
      { en: "A lift moves downwards at a constant speed.", zh: "电梯匀速下降。", k: "same" },
      { en: "A lift starts moving downwards from the top floor.", zh: "电梯从顶楼开始向下启动。", k: "less" },
      { en: "A lift moving upwards slows to a stop at the top floor.", zh: "向上运动的电梯在顶楼减速停下。", k: "less" },
      { en: "A lift is at rest between two floors.", zh: "电梯静止在两层楼之间。", k: "same" },
      { en: "A lift moving upwards speeds up between two floors.", zh: "向上运动的电梯在两层楼之间加速。", k: "more" },
      { en: "A lift moving downwards speeds up between two floors.", zh: "向下运动的电梯在两层楼之间加速。", k: "less" },
      {
        en: "A rocket accelerates upwards just after lift-off, with an astronaut on board.",
        zh: "火箭刚刚点火升空，向上加速，宇航员在舱内。",
        k: "more",
      },
    ] as const;
    const s = rng.cycle(situations);
    const options = {
      more: t("More than the person's weight", "大于人的重力"),
      same: t("Equal to the person's weight", "等于人的重力"),
      less: t("Less than the person's weight", "小于人的重力"),
    };
    const why = {
      more: t("Here the acceleration is upwards, so the normal force exceeds $mg$.", "这里加速度向上，支持力大于 $mg$。"),
      same: t("Here there is no acceleration, so the normal force equals $mg$.", "这里没有加速度，支持力等于 $mg$。"),
      less: t("Here the acceleration is downwards, so the normal force is less than $mg$.", "这里加速度向下，支持力小于 $mg$。"),
    };
    const acc = { more: t("upwards", "向上"), same: t("zero", "为零"), less: t("downwards", "向下") }[s.k];
    return choiceProblem(rng, {
      prompt: t(
        `${s.en} Compared with the weight of a person standing on scales inside, what do the scales read?`,
        `${s.zh}站在里面台秤上的人，台秤的示数与人的重力相比怎样？`,
      ),
      correct: options[s.k],
      wrong: (["more", "same", "less"] as const).filter((k) => k !== s.k).map((k) => ({ text: options[k], why: why[s.k] })),
      order: [options.more, options.same, options.less],
      solution: t(
        `The reading is the normal force $N = m(g + a)$, with $a$ positive upwards. Here the acceleration is ${acc.en}.

So the reading is ${options[s.k].en.toLowerCase()}.

**Check.** Only the direction of the acceleration matters, not that of the motion. ✓`,
        `示数等于支持力 $N = m(g + a)$，$a$ 以向上为正。这里加速度${acc["zh-CN"]}。

所以示数${options[s.k]["zh-CN"]}。

**检验。** 起决定作用的只是加速度的方向，而不是运动的方向。✓`,
      ),
    });
  },
};

const accelerationFromScale: KnowledgePointDef = {
  id: "acceleration-from-a-scale-reading",
  title: t("Acceleration from a scale reading", "由台秤示数求加速度"),
  explanation: t(
    `Turn $N = m(g + a)$ round to find the acceleration of a lift from the reading of scales in it:

$$a = \\frac{N - mg}{m} = \\frac{N}{m} - g.$$

A positive answer is an upward acceleration, a negative one downward. A $60\\ \\mathrm{kg}$ person whose scales read $540\\ \\mathrm{N}$ has $a = \\frac{540}{60} - 9.8 = -0.8\\ \\mathrm{m/s^2}$: $0.8\\ \\mathrm{m/s^2}$ downwards.

> **Watch out.** Subtract the weight before dividing: $\\frac{N}{m}$ alone is not the acceleration.`,
    `把 $N = m(g + a)$ 变形，就能由电梯里台秤的示数求出电梯的加速度：

$$a = \\frac{N - mg}{m} = \\frac{N}{m} - g.$$

结果为正，加速度向上；为负，加速度向下。$60\\ \\mathrm{kg}$ 的人，台秤示数为 $540\\ \\mathrm{N}$，$a = \\frac{540}{60} - 9.8 = -0.8\\ \\mathrm{m/s^2}$：大小 $0.8\\ \\mathrm{m/s^2}$，方向向下。

> **注意。** 先减去重力再除以质量：只算 $\\frac{N}{m}$ 不是加速度。`,
  ),
  generate(rng) {
    const up = rng.cycle([true, false]);
    const m = Q.of(rng.pick([40, 50, 60, 70, 80]));
    const a = Q.parse(rng.pick(["0.6", "1", "1.2", "1.5", "2"]));
    const n = m.mul(up ? g.add(a) : g.sub(a));
    return quantityProblem({
      prompt: t(
        `A person of mass $${qty(m, "kg")}$ stands on scales in a lift; the scales read $${qty(n, "N")}$. Taking $g = ${qty(g, "m/s^2")}$, what is the size of the lift's acceleration?`,
        `质量为 $${qty(m, "kg")}$ 的人站在电梯里的台秤上，台秤示数为 $${qty(n, "N")}$。取 $g = ${qty(g, "m/s^2")}$，电梯加速度的大小是多少？`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        {
          value: n.div(m),
          why: t("The floor also supports the weight: subtract $mg$ before dividing.", "地板还要承担重力：先减去 $mg$ 再除以质量。"),
        },
        {
          value: n.div(m).add(g),
          why: t("The acceleration is $\\frac{N}{m} - g$: subtract $g$.", "加速度是 $\\frac{N}{m} - g$：要减去 $g$。"),
        },
      ],
      solution: t(
        `The weight is $mg = ${show(m)} \\times ${show(g)} ${approx(m.mul(g))} ${qty(m.mul(g), "N")}$. The resultant is $N - mg = ${show(n)} - ${show(m.mul(g))} ${approx(n.sub(m.mul(g)))} ${show(n.sub(m.mul(g)))}\\ \\mathrm{N}$, so

$$a = \\frac{N - mg}{m} = \\frac{${show(n.sub(m.mul(g)))}}{${show(m)}} ${approx(up ? a : a.mul(Q.of(-1)))} ${show(up ? a : a.mul(Q.of(-1)))}\\ \\mathrm{m/s^2},$$

so the acceleration is $${qty(a, "m/s^2")}$, ${up ? "upwards" : "downwards"}.

**Check.** The reading is ${up ? "more" : "less"} than the weight, which fits an acceleration ${up ? "upwards" : "downwards"}. ✓`,
        `重力 $mg = ${show(m)} \\times ${show(g)} ${approx(m.mul(g))} ${qty(m.mul(g), "N")}$。合力 $N - mg = ${show(n)} - ${show(m.mul(g))} ${approx(n.sub(m.mul(g)))} ${show(n.sub(m.mul(g)))}\\ \\mathrm{N}$，所以

$$a = \\frac{N - mg}{m} = \\frac{${show(n.sub(m.mul(g)))}}{${show(m)}} ${approx(up ? a : a.mul(Q.of(-1)))} ${show(up ? a : a.mul(Q.of(-1)))}\\ \\mathrm{m/s^2},$$

即加速度大小为 $${qty(a, "m/s^2")}$，方向${up ? "向上" : "向下"}。

**检验。** 示数${up ? "大于" : "小于"}重力，与加速度${up ? "向上" : "向下"}相符。✓`,
      ),
    });
  },
};

/** apparentWeight teaches overweight and weightlessness: scales in an accelerating lift. */
export const apparentWeight: TopicDef = {
  id: "apparent-weight",
  title: t("Overweight and Weightlessness", "超重和失重"),
  summary: t(
    "Find the reading of scales in an accelerating lift, tell whether it is more or less than the weight, and find the acceleration from a reading.",
    "求加速运动的电梯中台秤的示数，判断它比重力大还是小，并由示数求加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-second-law"],
  encompasses: [{ topic: "newtons-second-law", weight: 0.3 }],
  intro: t(
    `As a lift starts upwards you feel pressed into the floor; as it starts down, your stomach seems to float. Your weight, the Earth's pull $mg$, has not changed. What changes is the push of the floor, the **normal force**, which is what scales measure and what you feel.

By Newton's second law, with up positive,

$$N - mg = ma, \\qquad N = m(g + a).$$

When the acceleration is upwards the floor pushes harder than $mg$: this is **overweight**. When it is downwards the floor pushes less: **weightlessness**. In free fall the floor does not push at all, the complete weightlessness of astronauts in orbit.

In this lesson we find the reading of scales in a lift, decide whether it is more or less than the weight, and find a lift's acceleration from the reading.`,
    `电梯向上启动时，你感到被压向地板；向下启动时，胃好像飘了起来。你的重力，即地球的吸引 $mg$，并没有变。变化的是地板的推力，即**支持力**，台秤测的正是它，你感到的也正是它。

由牛顿第二定律，取向上为正，

$$N - mg = ma, \\qquad N = m(g + a).$$

加速度向上时，地板的推力大于 $mg$：这是**超重**。加速度向下时，推力小于 $mg$：这是**失重**。自由下落时地板完全不推，这就是轨道上宇航员的完全失重。

这节课求电梯中台秤的示数，判断它比重力大还是小，并由示数求电梯的加速度。`,
  ),
  knowledgePoints: [liftScale, heavierOrLighter, accelerationFromScale],
};
