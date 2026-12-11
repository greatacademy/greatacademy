import type { Figure, KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, graph, paren, qty, quantityProblem, show } from "@ga/subject-physics";

const n = (x: number | string) => Q.parse(String(x));
const half = Q.of(1, 2);
const p = "kg·m/s";

// Momentum

const bodies = [
  { en: "a tennis ball", zh: "网球", grams: [57, 58], speeds: [20, 30, 40, 50] },
  { en: "a football", zh: "足球", grams: [430, 450], speeds: [10, 15, 20, 25] },
  { en: "a cricket ball", zh: "板球", grams: [160], speeds: [20, 25, 30, 35] },
  { en: "a bullet", zh: "子弹", grams: [8, 10, 12], speeds: [300, 350, 400] },
  { en: "a car", zh: "汽车", kilograms: [900, 1000, 1200, 1500], speeds: [10, 15, 20, 25] },
  { en: "a sprinter", zh: "短跑运动员", kilograms: [55, 60, 70, 80], speeds: [6, 8, 9, 10] },
] as const;

const momentumKp: KnowledgePointDef = {
  id: "momentum-from-mass-and-velocity",
  title: t("Momentum from mass and velocity", "由质量和速度求动量"),
  explanation: t(
    `The **momentum** of a body is its mass times its velocity:

$$p = mv,$$

measured in $\\mathrm{kg \\cdot m/s}$. Momentum is a vector, in the direction of the velocity. A $0.45\\ \\mathrm{kg}$ football at $20\\ \\mathrm{m/s}$ has $p = 0.45 \\times 20 = 9\\ \\mathrm{kg \\cdot m/s}$; a $1000\\ \\mathrm{kg}$ car at the same speed has $20\\,000\\ \\mathrm{kg \\cdot m/s}$.

> **Watch out.** The mass must be in **kilograms**: a $58\\ \\mathrm{g}$ ball is $0.058\\ \\mathrm{kg}$. And momentum is $mv$, not $\\frac{1}{2}mv^{2}$, which is the kinetic energy.`,
    `物体的**动量**等于它的质量乘以速度：

$$p = mv,$$

单位为 $\\mathrm{kg \\cdot m/s}$。动量是矢量，方向与速度方向相同。质量为 $0.45\\ \\mathrm{kg}$、速度为 $20\\ \\mathrm{m/s}$ 的足球，$p = 0.45 \\times 20 = 9\\ \\mathrm{kg \\cdot m/s}$；同样速度、质量为 $1000\\ \\mathrm{kg}$ 的汽车，动量为 $20\\,000\\ \\mathrm{kg \\cdot m/s}$。

> **注意。** 质量要以**千克**为单位：$58\\ \\mathrm{g}$ 的球是 $0.058\\ \\mathrm{kg}$。动量是 $mv$，不是 $\\frac{1}{2}mv^{2}$，后者是动能。`,
  ),
  generate(rng) {
    const body = rng.cycle(bodies);
    const grams = "grams" in body;
    const given = n(rng.pick(grams ? body.grams : body.kilograms));
    const m = grams ? given.div(Q.of(1000)) : given;
    const v = n(rng.pick(body.speeds));
    const mom = m.mul(v);
    return quantityProblem({
      prompt: t(
        `What is the momentum of ${body.en} of mass $${qty(given, grams ? "g" : "kg")}$ moving at $${qty(v, "m/s")}$?`,
        `质量为 $${qty(given, grams ? "g" : "kg")}$ 的${body.zh}以 $${qty(v, "m/s")}$ 的速度运动，它的动量是多少？`,
      ),
      answer: mom,
      unit: p,
      mistakes: [
        ...(grams ? [{ value: given.mul(v), why: t("Change the mass into kilograms first.", "先把质量换算成千克。") }] : []),
        {
          value: half.mul(m).mul(v.pow(2)),
          unit: "J",
          why: t("This is the kinetic energy. Momentum is $p = mv$.", "这是动能。动量是 $p = mv$。"),
        },
      ],
      solution: t(
        `${grams ? `In kilograms the mass is $${show(given)}\\ \\mathrm{g} = ${qty(m, "kg")}$.` : `The mass is already in kilograms, $${qty(m, "kg")}$.`} Momentum is mass times velocity:

$$p = mv = ${show(m)} \\times ${show(v)} ${approx(mom)} ${qty(mom, p)}.$$

**Check.** $\\frac{${show(mom)}}{${show(m)}} ${approx(v)} ${show(v)}\\ \\mathrm{m/s}$, the speed given. ✓`,
        `${grams ? `换算成千克，质量为 $${show(given)}\\ \\mathrm{g} = ${qty(m, "kg")}$。` : `质量已经以千克为单位，为 $${qty(m, "kg")}$。`}动量等于质量乘以速度：

$$p = mv = ${show(m)} \\times ${show(v)} ${approx(mom)} ${qty(mom, p)}.$$

**检验。** $\\frac{${show(mom)}}{${show(m)}} ${approx(v)} ${show(v)}\\ \\mathrm{m/s}$，正是已知的速度。✓`,
      ),
    });
  },
};

const rebounds = [
  {
    en: "A tennis ball of mass",
    zh: "质量为",
    tail: "的网球",
    what: "wall",
    whatZh: "墙",
    masses: ["0.058", "0.06"],
    speeds: [
      [20, 15],
      [25, 20],
      [30, 24],
      [18, 12],
    ],
  },
  {
    en: "A rubber ball of mass",
    zh: "质量为",
    tail: "的橡皮球",
    what: "floor",
    whatZh: "地面",
    masses: ["0.1", "0.2", "0.25"],
    speeds: [
      [8, 6],
      [10, 8],
      [6, 5],
      [12, 9],
    ],
  },
  {
    en: "A football of mass",
    zh: "质量为",
    tail: "的足球",
    what: "goalpost",
    whatZh: "门柱",
    masses: ["0.43", "0.45"],
    speeds: [
      [20, 10],
      [15, 12],
      [25, 15],
      [18, 8],
    ],
  },
] as const;

const reboundKp: KnowledgePointDef = {
  id: "change-of-momentum-on-rebound",
  title: t("Change of momentum when a body rebounds", "物体反弹时动量的变化"),
  explanation: t(
    `Because momentum has a direction, a body that reverses changes its momentum by **more** than either momentum. Take the direction it leaves in as positive: arriving at $u$ it has $-mu$, leaving at $v$ it has $+mv$, so

$$\\Delta p = mv - (-mu) = m(v + u).$$

A $0.1\\ \\mathrm{kg}$ ball that hits a wall at $10\\ \\mathrm{m/s}$ and rebounds at $8\\ \\mathrm{m/s}$ changes its momentum by $0.1 \\times (8 + 10) = 1.8\\ \\mathrm{kg \\cdot m/s}$.

> **Watch out.** Subtracting the speeds, $m(u - v)$, ignores the reversal. A ball that bounces back changes its momentum more than one that stops dead.`,
    `动量有方向，所以反向运动的物体，动量的变化**大于**前后任一个动量。取离开的方向为正：以 $u$ 撞来时动量为 $-mu$，以 $v$ 弹回时为 $+mv$，所以

$$\\Delta p = mv - (-mu) = m(v + u).$$

质量为 $0.1\\ \\mathrm{kg}$ 的球以 $10\\ \\mathrm{m/s}$ 撞墙、以 $8\\ \\mathrm{m/s}$ 弹回，动量变化为 $0.1 \\times (8 + 10) = 1.8\\ \\mathrm{kg \\cdot m/s}$。

> **注意。** 把速度相减，$m(u - v)$，忽略了方向的反转。弹回的球，动量变化比撞上就停住的球更大。`,
  ),
  generate(rng) {
    const b = rng.pick(rebounds);
    const m = n(rng.pick(b.masses));
    const [u, v] = rng.cycle<readonly [number, number]>(b.speeds);
    const U = Q.of(u);
    const V = Q.of(v);
    const dp = m.mul(U.add(V));
    return quantityProblem({
      prompt: t(
        `${b.en} $${qty(m, "kg")}$ hits a ${b.what} head-on at $${qty(U, "m/s")}$ and bounces straight back at $${qty(V, "m/s")}$. What is the size of its change of momentum?`,
        `${b.zh} $${qty(m, "kg")}$ ${b.tail}以 $${qty(U, "m/s")}$ 的速度垂直撞到${b.whatZh}上，以 $${qty(V, "m/s")}$ 的速度沿原路弹回。它的动量变化有多大？`,
      ),
      answer: dp,
      unit: p,
      mistakes: [
        {
          value: m.mul(U.sub(V)),
          why: t(
            "The ball reverses: its momentum goes from $-mu$ to $+mv$, so the change is $m(v + u)$.",
            "球反向运动：动量从 $-mu$ 变为 $+mv$，变化量为 $m(v + u)$。",
          ),
        },
        {
          value: m.mul(U),
          why: t(
            "The ball does not stop; it bounces back, which changes its momentum further.",
            "球没有停下，而是弹回，这使动量变化更大。",
          ),
        },
      ],
      solution: t(
        `Take the direction the ball leaves in as positive. Before the impact its momentum is $-mu = -${show(m)} \\times ${u} ${approx(m.mul(U))} -${qty(m.mul(U), p)}$; after, $+mv = ${show(m)} \\times ${v} ${approx(m.mul(V))} ${qty(m.mul(V), p)}$.

$$\\Delta p = mv - (-mu) = ${show(m.mul(V))} + ${show(m.mul(U))} ${approx(dp)} ${qty(dp, p)}.$$

**Check.** The change is more than the momentum of arrival, $${show(m.mul(U))}$, as it must be for a ball that does not just stop but bounces back. ✓`,
        `取球弹回的方向为正。撞击前动量为 $-mu = -${show(m)} \\times ${u} ${approx(m.mul(U))} -${qty(m.mul(U), p)}$；撞击后为 $+mv = ${show(m)} \\times ${v} ${approx(m.mul(V))} ${qty(m.mul(V), p)}$。

$$\\Delta p = mv - (-mu) = ${show(m.mul(V))} + ${show(m.mul(U))} ${approx(dp)} ${qty(dp, p)}.$$

**检验。** 动量变化大于撞来时的动量 $${show(m.mul(U))}$；球不是停住而是弹回，理应如此。✓`,
      ),
    });
  },
};

const compareKp: KnowledgePointDef = {
  id: "comparing-momenta",
  title: t("Comparing momenta", "比较动量"),
  explanation: t(
    `Momentum depends on mass and velocity together. A slow heavy body can have as much momentum as a fast light one: a $10\\,000\\ \\mathrm{kg}$ lorry at $2\\ \\mathrm{m/s}$ and a $1000\\ \\mathrm{kg}$ car at $20\\ \\mathrm{m/s}$ both have $20\\,000\\ \\mathrm{kg \\cdot m/s}$.

To compare, work out $mv$ for each, with the masses in the same unit.

> **Watch out.** Neither the faster body nor the heavier body need have more momentum: multiply mass by speed before deciding.`,
    `动量同时取决于质量和速度。慢而重的物体，动量可以和快而轻的物体一样大：$10\\,000\\ \\mathrm{kg}$ 的货车以 $2\\ \\mathrm{m/s}$ 行驶，$1000\\ \\mathrm{kg}$ 的汽车以 $20\\ \\mathrm{m/s}$ 行驶，动量都是 $20\\,000\\ \\mathrm{kg \\cdot m/s}$。

比较时，分别算出各自的 $mv$，质量要用同一个单位。

> **注意。** 速度大的不一定动量大，质量大的也不一定：先把质量乘以速度，再下结论。`,
  ),
  generate(rng) {
    const pair = rng.cycle([
      { a: { en: "a lorry", zh: "货车", m: 12000, v: 3 }, b: { en: "a car", zh: "汽车", m: 1200, v: 25 } },
      { a: { en: "a lorry", zh: "货车", m: 10000, v: 2 }, b: { en: "a car", zh: "汽车", m: 1000, v: 20 } },
      { a: { en: "a bowling ball", zh: "保龄球", m: 6, v: 4 }, b: { en: "a tennis ball", zh: "网球", m: "0.06", v: 50 } },
      { a: { en: "a tractor", zh: "拖拉机", m: 4000, v: 5 }, b: { en: "a motorbike", zh: "摩托车", m: 250, v: 30 } },
      { a: { en: "a shot put", zh: "铅球", m: 4, v: 12 }, b: { en: "a cricket ball", zh: "板球", m: "0.16", v: 30 } },
      { a: { en: "a train", zh: "火车", m: 200000, v: 1 }, b: { en: "a bus", zh: "公共汽车", m: 10000, v: 20 } },
      { a: { en: "a rowing boat", zh: "小划艇", m: 300, v: 2 }, b: { en: "a swimmer", zh: "游泳者", m: 75, v: 2 } },
      { a: { en: "an elephant", zh: "大象", m: 5000, v: 2 }, b: { en: "a horse", zh: "马", m: 500, v: 20 } },
    ]);
    const [x, y] = rng.bool() ? [pair.a, pair.b] : [pair.b, pair.a];
    const px = n(x.m).mul(n(x.v));
    const py = n(y.m).mul(n(y.v));
    const cmp = px.cmp(py);
    const options = [
      t(`The ${x.en.replace(/^an? /, "")}`, `${x.zh}的动量大`),
      t(`The ${y.en.replace(/^an? /, "")}`, `${y.zh}的动量大`),
      t("They are equal", "两者相等"),
    ];
    const index = cmp > 0 ? 0 : cmp < 0 ? 1 : 2;
    const faster = n(x.v).cmp(n(y.v)) > 0 ? 0 : 1;
    const heavier = n(x.m).cmp(n(y.m)) > 0 ? 0 : 1;
    const why = (i: number) =>
      i === 2
        ? t("Work out $mv$ for each: the two products are not equal.", "分别算出 $mv$：两个乘积并不相等。")
        : i === faster
          ? t(
              "The faster body need not have more momentum: multiply each speed by its mass.",
              "速度大的物体，动量不一定大：要把各自的速度乘以质量。",
            )
          : i === heavier
            ? t(
                "The heavier body need not have more momentum: multiply each mass by its speed.",
                "质量大的物体，动量不一定大：要把各自的质量乘以速度。",
              )
            : t("Compare the products $mv$, not the masses or the speeds alone.", "要比较乘积 $mv$，而不是只比较质量或速度。");
    return choiceProblem(rng, {
      prompt: t(
        `Which has more momentum: ${x.en} of mass $${qty(n(x.m), "kg")}$ moving at $${qty(n(x.v), "m/s")}$, or ${y.en} of mass $${qty(n(y.m), "kg")}$ moving at $${qty(n(y.v), "m/s")}$?`,
        `质量为 $${qty(n(x.m), "kg")}$、速度为 $${qty(n(x.v), "m/s")}$ 的${x.zh}，与质量为 $${qty(n(y.m), "kg")}$、速度为 $${qty(n(y.v), "m/s")}$ 的${y.zh}，哪个的动量大？`,
      ),
      correct: options[index]!,
      wrong: [0, 1, 2].filter((i) => i !== index).map((i) => ({ text: options[i]!, why: why(i) })),
      order: options,
      solution: t(
        `Work out $p = mv$ for each:

$$p_1 = ${show(n(x.m))} \\times ${show(n(x.v))} = ${qty(px, p)}, \\qquad p_2 = ${show(n(y.m))} \\times ${show(n(y.v))} = ${qty(py, p)}.$$

${index === 2 ? "**They are equal**." : `So **the ${(index === 0 ? x : y).en.replace(/^an? /, "")}** has more momentum.`}

**Check.** The ratio of the momenta is $\\frac{${show(px)}}{${show(py)}} ${approx(px.div(py))} ${show(px.div(py))}$, ${index === 2 ? "exactly 1" : index === 0 ? "more than 1" : "less than 1"}. ✓`,
        `分别算出 $p = mv$：

$$p_1 = ${show(n(x.m))} \\times ${show(n(x.v))} = ${qty(px, p)}, \\qquad p_2 = ${show(n(y.m))} \\times ${show(n(y.v))} = ${qty(py, p)}.$$

${index === 2 ? "**两者相等**。" : `所以**${(index === 0 ? x : y).zh}**的动量大。`}

**检验。** 两个动量之比为 $\\frac{${show(px)}}{${show(py)}} ${approx(px.div(py))} ${show(px.div(py))}$，${index === 2 ? "恰好等于 1" : index === 0 ? "大于 1" : "小于 1"}。✓`,
      ),
    });
  },
};

/** momentum teaches the momentum of a body, its change when the body rebounds, and comparing momenta. */
export const momentum: TopicDef = {
  id: "momentum",
  title: t("Momentum", "动量"),
  summary: t(
    "Find the momentum of a moving body, its change when the body rebounds, and compare the momenta of two bodies.",
    "求运动物体的动量、物体反弹时动量的变化，比较两个物体的动量。",
  ),
  strand: "mechanics",
  prerequisites: ["average-velocity", "scalars-and-vectors"],
  encompasses: [],
  intro: t(
    `A tennis ball and a lorry can move at the same speed, but stopping them is very different. Newton called the "quantity of motion" of a body the product of its mass and its velocity; we call it **momentum**:

$$\\vec p = m\\vec v.$$

Momentum is a vector, pointing the way the body moves, and is measured in $\\mathrm{kg \\cdot m/s}$. Because it has a direction, a ball that bounces back changes its momentum by more than if it had simply stopped.

Momentum matters because it is **conserved**: in collisions and explosions the total momentum of the bodies involved stays the same, even when kinetic energy does not.

In this lesson we find momenta, changes of momentum when bodies rebound, and compare the momenta of different bodies.`,
    `网球和货车可以以同样的速度运动，但要让它们停下来，难易大不相同。牛顿把物体质量与速度的乘积叫做"运动的量"，我们称之为**动量**：

$$\\vec p = m\\vec v.$$

动量是矢量，方向与物体运动方向相同，单位为 $\\mathrm{kg \\cdot m/s}$。因为动量有方向，弹回的球动量变化比停住的球更大。

动量之所以重要，是因为它**守恒**：在碰撞和爆炸中，参与的物体的总动量保持不变，即使动能并不守恒。

这节课求动量，求物体反弹时动量的变化，并比较不同物体的动量。`,
  ),
  knowledgePoints: [momentumKp, reboundKp, compareKp],
};

// Impulse

const impulseFromForce: KnowledgePointDef = {
  id: "impulse-from-force-and-time",
  title: t("Impulse from force and time", "由力和时间求冲量"),
  explanation: t(
    `A force $F$ acting for a time $\\Delta t$ gives an **impulse**

$$I = F\\Delta t,$$

measured in $\\mathrm{N \\cdot s}$, the same unit as $\\mathrm{kg \\cdot m/s}$. The impulse of the net force equals the change of momentum it causes: $F\\Delta t = \\Delta p$. A $200\\ \\mathrm{N}$ push for $0.05\\ \\mathrm{s}$ gives an impulse of $10\\ \\mathrm{N \\cdot s}$, so it changes a body's momentum by $10\\ \\mathrm{kg \\cdot m/s}$.

> **Watch out.** Put the time in **seconds**: a contact of $20\\ \\mathrm{ms}$ lasts $0.02\\ \\mathrm{s}$.`,
    `力 $F$ 作用时间 $\\Delta t$，产生的**冲量**为

$$I = F\\Delta t,$$

单位为 $\\mathrm{N \\cdot s}$，与 $\\mathrm{kg \\cdot m/s}$ 相同。合力的冲量等于它引起的动量变化：$F\\Delta t = \\Delta p$。$200\\ \\mathrm{N}$ 的力作用 $0.05\\ \\mathrm{s}$，冲量为 $10\\ \\mathrm{N \\cdot s}$，使物体的动量改变 $10\\ \\mathrm{kg \\cdot m/s}$。

> **注意。** 时间要以**秒**为单位：$20\\ \\mathrm{ms}$ 的接触时间是 $0.02\\ \\mathrm{s}$。`,
  ),
  generate(rng) {
    const scene = rng.pick([
      { en: "A footballer's boot pushes on a ball", zh: "球员的脚踢球，对球的平均作用力" },
      { en: "A golf club pushes on a ball", zh: "高尔夫球杆击球，对球的平均作用力" },
      { en: "A hockey stick pushes on a puck", zh: "冰球杆击球，对冰球的平均作用力" },
      { en: "A bat pushes on a baseball", zh: "球棒击球，对棒球的平均作用力" },
    ]);
    const F = n(rng.pick([200, 300, 400, 500, 800, 1000, 1500]));
    const ms = n(rng.cycle([2, 4, 5, 8, 10, 12, 15, 20]));
    const dt = ms.div(Q.of(1000));
    const I = F.mul(dt);
    return quantityProblem({
      prompt: t(
        `${scene.en} with an average force of $${qty(F, "N")}$ for $${qty(ms, "ms")}$. What is the impulse of this force?`,
        `${scene.zh}为 $${qty(F, "N")}$，作用时间为 $${qty(ms, "ms")}$。这个力的冲量是多少？`,
      ),
      answer: I,
      unit: "N·s",
      mistakes: [
        {
          value: F.mul(ms),
          why: t(
            "Change the time into seconds first: $1\\ \\mathrm{ms} = 0.001\\ \\mathrm{s}$.",
            "先把时间换算成秒：$1\\ \\mathrm{ms} = 0.001\\ \\mathrm{s}$。",
          ),
        },
        { value: F.div(dt), why: t("Impulse is force **times** time: $I = F\\Delta t$.", "冲量是力**乘以**时间：$I = F\\Delta t$。") },
      ],
      solution: t(
        `In seconds the contact lasts $${show(ms)}\\ \\mathrm{ms} = ${qty(dt, "s")}$. Impulse is force times time:

$$I = F\\Delta t = ${show(F)} \\times ${show(dt)} ${approx(I)} ${qty(I, "N·s")}.$$

**Check.** $\\frac{${show(I)}\\ \\mathrm{N \\cdot s}}{${show(dt)}\\ \\mathrm{s}} ${approx(F)} ${show(F)}\\ \\mathrm{N}$, the force given. ✓`,
        `换算成秒，接触时间为 $${show(ms)}\\ \\mathrm{ms} = ${qty(dt, "s")}$。冲量等于力乘以时间：

$$I = F\\Delta t = ${show(F)} \\times ${show(dt)} ${approx(I)} ${qty(I, "N·s")}.$$

**检验。** $\\frac{${show(I)}\\ \\mathrm{N \\cdot s}}{${show(dt)}\\ \\mathrm{s}} ${approx(F)} ${show(F)}\\ \\mathrm{N}$，正是已知的力。✓`,
      ),
    });
  },
};

const kicks = [
  { en: "A football of mass", zh: "质量为", tail: "的足球", masses: ["0.43", "0.45"], speeds: [15, 20, 25, 30], ms: [8, 10, 12, 15] },
  { en: "A golf ball of mass", zh: "质量为", tail: "的高尔夫球", masses: ["0.046"], speeds: [40, 50, 60, 70], ms: [0.5, 0.8, 1] },
  { en: "A tennis ball of mass", zh: "质量为", tail: "的网球", masses: ["0.058"], speeds: [30, 40, 50], ms: [4, 5, 6] },
  { en: "A volleyball of mass", zh: "质量为", tail: "的排球", masses: ["0.27"], speeds: [10, 12, 15, 20], ms: [10, 15, 20] },
] as const;

const forceFromMomentum: KnowledgePointDef = {
  id: "average-force-from-change-of-momentum",
  title: t("Average force from a change of momentum", "由动量变化求平均作用力"),
  explanation: t(
    `Newton's second law in terms of momentum says the net force is the rate of change of momentum:

$$F = \\frac{\\Delta p}{\\Delta t} = \\frac{m(v - u)}{\\Delta t}.$$

A $0.45\\ \\mathrm{kg}$ football kicked from rest to $20\\ \\mathrm{m/s}$ in a contact of $0.01\\ \\mathrm{s}$ feels an average force of $\\frac{0.45 \\times 20}{0.01} = 900\\ \\mathrm{N}$. The same change of momentum spread over a longer time needs a smaller force: this is why airbags and crumple zones save lives.

> **Watch out.** Divide the change of momentum by the time, in seconds: multiplying by the time gives the wrong kind of quantity, and a time in milliseconds gives a force $1000$ times too small.`,
    `用动量表示的牛顿第二定律：合力等于动量的变化率：

$$F = \\frac{\\Delta p}{\\Delta t} = \\frac{m(v - u)}{\\Delta t}.$$

质量为 $0.45\\ \\mathrm{kg}$ 的足球在 $0.01\\ \\mathrm{s}$ 的接触时间内从静止被踢到 $20\\ \\mathrm{m/s}$，受到的平均作用力为 $\\frac{0.45 \\times 20}{0.01} = 900\\ \\mathrm{N}$。同样的动量变化，作用时间越长，所需的力越小：安全气囊和汽车的吸能区正是这样保护人的。

> **注意。** 用动量变化除以时间，时间以秒为单位：乘以时间得到的是另一种量；用毫秒计算，力会小 $1000$ 倍。`,
  ),
  generate(rng) {
    const b = rng.cycle(kicks);
    const m = n(rng.pick(b.masses));
    const v = n(rng.pick(b.speeds));
    const ms = n(rng.pick(b.ms));
    const dt = ms.div(Q.of(1000));
    const dp = m.mul(v);
    const F = dp.div(dt);
    return quantityProblem({
      prompt: t(
        `${b.en} $${qty(m, "kg")}$ is struck from rest and leaves at $${qty(v, "m/s")}$. The contact lasts $${qty(ms, "ms")}$. What average force acts on it?`,
        `${b.zh} $${qty(m, "kg")}$ ${b.tail}从静止被击出，离开时速度为 $${qty(v, "m/s")}$，接触时间为 $${qty(ms, "ms")}$。它受到的平均作用力是多大？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        { value: dp.div(ms), why: t("Change the time into seconds first.", "先把时间换算成秒。") },
        {
          value: dp.mul(dt),
          why: t(
            "Divide the change of momentum by the time: $F = \\frac{\\Delta p}{\\Delta t}$.",
            "用动量变化除以时间：$F = \\frac{\\Delta p}{\\Delta t}$。",
          ),
        },
        { value: v.div(dt), why: t("This is the acceleration. Multiply by the mass for the force.", "这是加速度。乘以质量才是力。") },
      ],
      solution: t(
        `The ball's momentum changes from $0$ to $mv = ${show(m)} \\times ${show(v)} ${approx(dp)} ${qty(dp, p)}$, in $\\Delta t = ${show(ms)}\\ \\mathrm{ms} = ${qty(dt, "s")}$:

$$F = \\frac{\\Delta p}{\\Delta t} = \\frac{${show(dp)}}{${show(dt)}} ${approx(F)} ${qty(F, "N")}.$$

**Check.** The acceleration is $\\frac{${show(v)}}{${show(dt)}} ${approx(v.div(dt))} ${show(v.div(dt))}\\ \\mathrm{m/s^{2}}$, and $ma ${approx(F)} ${show(F)}\\ \\mathrm{N}$ too. ✓`,
        `球的动量从 $0$ 变为 $mv = ${show(m)} \\times ${show(v)} ${approx(dp)} ${qty(dp, p)}$，用时 $\\Delta t = ${show(ms)}\\ \\mathrm{ms} = ${qty(dt, "s")}$：

$$F = \\frac{\\Delta p}{\\Delta t} = \\frac{${show(dp)}}{${show(dt)}} ${approx(F)} ${qty(F, "N")}.$$

**检验。** 加速度为 $\\frac{${show(v)}}{${show(dt)}} ${approx(v.div(dt))} ${show(v.div(dt))}\\ \\mathrm{m/s^{2}}$，$ma ${approx(F)} ${show(F)}\\ \\mathrm{N}$，结果相同。✓`,
      ),
    });
  },
};

/** pulse draws the force of a short impact against time, rising evenly to fMax at half the contact and falling back. */
function pulse(T: number, fMax: number, shaded: boolean): Figure {
  const xStep = T <= 6 ? 1 : 2;
  const raw = fMax / 6;
  const power = 10 ** Math.floor(Math.log10(raw));
  const yStep = [1, 2, 5, 10].map((k) => k * power).find((s) => s >= raw) ?? 10 * power;
  const points: [number, number][] = [
    [0, 0],
    [T / 2, fMax],
    [T, 0],
  ];
  const svg = graph({ xMax: T + xStep, xStep, yMin: 0, yMax: fMax + yStep, yStep, xName: "t/ms", yName: "F/N" }, [
    ...(shaded ? [{ kind: "area" as const, points, tone: "result" as const }] : []),
    { kind: "line", points, accent: true },
    { kind: "guide", at: [T / 2, fMax] },
  ]);
  return {
    svg,
    alt: t(
      `A force–time graph of an impact: the force rises evenly from 0 to ${fMax} N at ${T / 2} ms and falls back to 0 at ${T} ms, a triangle.`,
      `撞击的力–时间图像：力从 0 均匀增大，在 ${T / 2} ms 时达到 ${fMax} N，再均匀减小，在 ${T} ms 时回到 0，图像是一个三角形。`,
    ),
  };
}

const impulseFromGraph: KnowledgePointDef = {
  id: "impulse-from-a-force-time-graph",
  title: t("Impulse from a force–time graph", "由力–时间图像求冲量"),
  explanation: t(
    `In a real impact the force is not constant: it rises as the bodies squash and falls as they spring apart. The impulse is then the **area under the force–time graph**. For a triangle,

$$I = \\tfrac{1}{2} \\times F_{\\max} \\times \\Delta t.$$

{{figure 0}}

A force that rises to $600\\ \\mathrm{N}$ and falls back over $8\\ \\mathrm{ms}$ gives $\\frac{1}{2} \\times 600 \\times 0.008 = 2.4\\ \\mathrm{N \\cdot s}$.

> **Watch out.** The area of a triangle is half base times height: $F_{\\max}\\Delta t$ is the rectangle around it, twice too large. And read the time axis in milliseconds, then change it to seconds.`,
    `实际的撞击中，力不是恒定的：物体被压缩时力增大，弹开时力减小。这时冲量等于**力–时间图像与时间轴围成的面积**。图像为三角形时，

$$I = \\tfrac{1}{2} \\times F_{\\max} \\times \\Delta t.$$

{{figure 0}}

力在 $8\\ \\mathrm{ms}$ 内增大到 $600\\ \\mathrm{N}$ 又减小到零，冲量为 $\\frac{1}{2} \\times 600 \\times 0.008 = 2.4\\ \\mathrm{N \\cdot s}$。

> **注意。** 三角形的面积是底乘以高的一半：$F_{\\max}\\Delta t$ 是外面那个矩形的面积，大了一倍。时间轴上读出的是毫秒，要换算成秒。`,
  ),
  figures: [pulse(8, 600, true)],
  generate(rng) {
    // Pairs whose impulses all differ, so the graphs are never the same twice.
    const [T, fMax] = rng.cycle([
      [4, 1000],
      [6, 400],
      [8, 600],
      [12, 300],
      [16, 500],
      [20, 800],
      [10, 1200],
      [6, 1000],
      [12, 800],
      [16, 1200],
    ] as const);
    const F = Q.of(fMax);
    const dt = Q.of(T, 1000);
    const I = half.mul(F).mul(dt);
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows the force on a ball during an impact. What impulse does the force give the ball?`,
          `图像表示撞击过程中球受到的力。这个力给球的冲量是多少？`,
        ),
        answer: I,
        unit: "N·s",
        mistakes: [
          {
            value: F.mul(dt),
            why: t("The area under the graph is a triangle: half base times height.", "图像下的面积是三角形：底乘以高的一半。"),
          },
          {
            value: half.mul(F).mul(Q.of(T)),
            why: t("Read the time in milliseconds, then change it into seconds.", "时间轴的单位是毫秒，要换算成秒。"),
          },
        ],
        solution: t(
          `The impulse is the area under the force–time graph, a triangle of base $${T}\\ \\mathrm{ms} = ${qty(dt, "s")}$ and height $${qty(F, "N")}$:

$$I = \\tfrac{1}{2} \\times F_{\\max} \\times \\Delta t = \\tfrac{1}{2} \\times ${fMax} \\times ${show(dt)} ${approx(I)} ${qty(I, "N·s")}.$$

**Check.** The average force over the contact is half the peak, $${fMax / 2}\\ \\mathrm{N}$, and $${fMax / 2} \\times ${show(dt)} ${approx(I)} ${show(I)}\\ \\mathrm{N \\cdot s}$. ✓`,
          `冲量等于力–时间图像下的面积，这是一个底为 $${T}\\ \\mathrm{ms} = ${qty(dt, "s")}$、高为 $${qty(F, "N")}$ 的三角形：

$$I = \\tfrac{1}{2} \\times F_{\\max} \\times \\Delta t = \\tfrac{1}{2} \\times ${fMax} \\times ${show(dt)} ${approx(I)} ${qty(I, "N·s")}.$$

**检验。** 接触过程中的平均力是峰值的一半，即 $${fMax / 2}\\ \\mathrm{N}$，$${fMax / 2} \\times ${show(dt)} ${approx(I)} ${show(I)}\\ \\mathrm{N \\cdot s}$。✓`,
        ),
      }),
      figure: pulse(T, fMax, false),
      solutionFigure: pulse(T, fMax, true),
    };
  },
};

/** impulse teaches the impulse of a force and its link to the change of momentum. */
export const impulse: TopicDef = {
  id: "impulse",
  title: t("Impulse", "冲量"),
  summary: t(
    "Find the impulse of a force, the average force from a change of momentum, and the impulse from a force–time graph.",
    "求力的冲量，由动量变化求平均作用力，由力–时间图像求冲量。",
  ),
  strand: "mechanics",
  prerequisites: ["momentum", "newtons-second-law"],
  encompasses: [],
  intro: t(
    `To change a body's momentum, a force must act on it for some time. The product of the force and that time is the **impulse**:

$$\\vec I = \\vec F\\Delta t.$$

The impulse of the net force equals the change of momentum it produces, the **impulse-momentum theorem**:

$$\\vec F\\Delta t = \\Delta\\vec p = m\\vec v - m\\vec u.$$

This is Newton's second law in another form. It explains why a long, soft stop is safer than a short, hard one: the same change of momentum spread over more time needs less force. Airbags, crash mats, bending your knees on landing and the follow-through of a golf swing all use it.

In this lesson we find impulses from forces and times, average forces from changes of momentum, and impulses from force–time graphs.`,
    `要改变物体的动量，力必须作用一段时间。力与作用时间的乘积叫做**冲量**：

$$\\vec I = \\vec F\\Delta t.$$

合力的冲量等于它产生的动量变化，这就是**动量定理**：

$$\\vec F\\Delta t = \\Delta\\vec p = m\\vec v - m\\vec u.$$

这是牛顿第二定律的另一种形式。它说明了为什么缓慢柔和地停下比突然硬停更安全：同样的动量变化，作用时间越长，所需的力越小。安全气囊、体操垫、落地时屈膝、挥杆时的随挥动作，都利用了这一点。

这节课由力和时间求冲量，由动量变化求平均作用力，由力–时间图像求冲量。`,
  ),
  knowledgePoints: [impulseFromForce, forceFromMomentum, impulseFromGraph],
};

// Conservation of momentum

const trolleys = t("Two trolleys run on a straight, level, frictionless track.", "两辆小车在平直、光滑的轨道上运动。");

const couplingKp: KnowledgePointDef = {
  id: "bodies-that-join",
  title: t("Bodies that join after colliding", "碰撞后结合在一起的物体"),
  explanation: t(
    `When no outside force acts, the total momentum of colliding bodies is the same before and after: **momentum is conserved**. If a body of mass $m_1$ moving at $u$ hits a body of mass $m_2$ at rest and they move off joined together at $v$,

$$m_1u = (m_1 + m_2)v, \\qquad v = \\frac{m_1u}{m_1 + m_2}.$$

A $2\\ \\mathrm{kg}$ trolley at $6\\ \\mathrm{m/s}$ that couples to a $1\\ \\mathrm{kg}$ trolley at rest moves off with it at $\\frac{2 \\times 6}{3} = 4\\ \\mathrm{m/s}$.

> **Watch out.** After the collision the **combined** mass $m_1 + m_2$ moves: dividing by $m_2$ alone, or halving the speed whatever the masses, is wrong.`,
    `没有外力作用时，相碰物体的总动量在碰撞前后相同：**动量守恒**。质量为 $m_1$、速度为 $u$ 的物体撞上静止的质量为 $m_2$ 的物体，两者结合在一起以 $v$ 运动，则

$$m_1u = (m_1 + m_2)v, \\qquad v = \\frac{m_1u}{m_1 + m_2}.$$

$2\\ \\mathrm{kg}$ 的小车以 $6\\ \\mathrm{m/s}$ 撞上静止的 $1\\ \\mathrm{kg}$ 的小车并挂在一起，共同速度为 $\\frac{2 \\times 6}{3} = 4\\ \\mathrm{m/s}$。

> **注意。** 碰撞后运动的是**总质量** $m_1 + m_2$：只除以 $m_2$，或者不管质量多少都把速度减半，都是错的。`,
  ),
  generate(rng) {
    const [m1, m2] = rng.cycle([
      [2, 1],
      [1, 2],
      [3, 1],
      [1, 3],
      [2, 3],
      [3, 2],
      [4, 1],
      [1, 4],
    ] as const);
    const u = n(rng.pick([2, 3, 4, 5, 6, 8, 10]));
    const M1 = n(m1);
    const M2 = n(m2);
    const v = M1.mul(u).div(M1.add(M2));
    return quantityProblem({
      prompt: t(
        `${trolleys.en} Trolley A, of mass $${qty(M1, "kg")}$, moves at $${qty(u, "m/s")}$ and hits trolley B, of mass $${qty(M2, "kg")}$, which is at rest. They couple together. How fast do they move afterwards?`,
        `${trolleys["zh-CN"]}质量为 $${qty(M1, "kg")}$ 的小车 A 以 $${qty(u, "m/s")}$ 的速度撞上静止的、质量为 $${qty(M2, "kg")}$ 的小车 B，两车挂在一起。碰撞后它们的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: M1.mul(u).div(M2),
          why: t(
            "Afterwards both trolleys move: divide by the combined mass $m_1 + m_2$.",
            "碰撞后两车一起运动：要除以总质量 $m_1 + m_2$。",
          ),
        },
        {
          value: u.div(Q.of(2)),
          why: t(
            "The speed halves only for equal masses. Use $m_1u = (m_1 + m_2)v$.",
            "只有质量相等时速度才减半。要用 $m_1u = (m_1 + m_2)v$。",
          ),
        },
      ],
      solution: t(
        `No outside force acts along the track, so momentum is conserved. Before, only A moves: $p = ${show(M1)} \\times ${show(u)} = ${qty(M1.mul(u), p)}$. Afterwards the joined trolleys, of mass $${show(M1.add(M2))}\\ \\mathrm{kg}$, carry the same momentum:

$$(m_1 + m_2)v = m_1u, \\qquad v = \\frac{${show(M1.mul(u))}}{${show(M1.add(M2))}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $${show(M1.add(M2))} \\times ${show(v)} ${approx(M1.mul(u))} ${show(M1.mul(u))}\\ \\mathrm{kg \\cdot m/s}$, the momentum before. ✓`,
        `沿轨道方向没有外力，动量守恒。碰撞前只有 A 运动：$p = ${show(M1)} \\times ${show(u)} = ${qty(M1.mul(u), p)}$。碰撞后总质量为 $${show(M1.add(M2))}\\ \\mathrm{kg}$ 的两车具有同样的动量：

$$(m_1 + m_2)v = m_1u, \\qquad v = \\frac{${show(M1.mul(u))}}{${show(M1.add(M2))}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $${show(M1.add(M2))} \\times ${show(v)} ${approx(M1.mul(u))} ${show(M1.mul(u))}\\ \\mathrm{kg \\cdot m/s}$，正是碰撞前的动量。✓`,
      ),
    });
  },
};

const afterKp: KnowledgePointDef = {
  id: "velocity-after-a-collision",
  title: t("A velocity after a collision", "碰撞后某物体的速度"),
  explanation: t(
    `In any collision without outside forces, the total momentum before equals the total after:

$$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2.$$

Knowing three of the four velocities, solve for the fourth. Velocities are signed: choose one direction as positive, and a velocity the other way is negative. A $2\\ \\mathrm{kg}$ trolley at $5\\ \\mathrm{m/s}$ hits a $3\\ \\mathrm{kg}$ trolley at rest and continues at $-1\\ \\mathrm{m/s}$, that is backwards; then $10 = 2 \\times (-1) + 3v_2$ and $v_2 = 4\\ \\mathrm{m/s}$.

> **Watch out.** A body that bounces back has a **negative** velocity: leaving out its sign gives the wrong answer for the other body.`,
    `在没有外力的任何碰撞中，碰撞前的总动量等于碰撞后的总动量：

$$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2.$$

已知四个速度中的三个，就能求出第四个。速度带符号：选定一个方向为正，反方向的速度为负。$2\\ \\mathrm{kg}$ 的小车以 $5\\ \\mathrm{m/s}$ 撞上静止的 $3\\ \\mathrm{kg}$ 的小车，之后以 $-1\\ \\mathrm{m/s}$ 运动，即向后退；则 $10 = 2 \\times (-1) + 3v_2$，$v_2 = 4\\ \\mathrm{m/s}$。

> **注意。** 弹回的物体速度为**负**：漏掉它的符号，另一个物体的速度就算错了。`,
  ),
  generate(rng) {
    // m1, m2, u1, v1 chosen so that v2 = (m1(u1 − v1))/m2 is exact and A may bounce back.
    const [m1, m2, u1, v1] = rng.cycle([
      [2, 3, 5, -1],
      [1, 2, 6, -2],
      [3, 2, 4, 2],
      [2, 2, 6, 1],
      [1, 3, 8, -1],
      [4, 2, 3, 1],
      [2, 4, 9, -3],
      [3, 1, 2, 1],
    ] as const);
    const k = rng.pick([1, 2]);
    const [M1, M2, U1, V1] = [m1 * k, m2 * k, u1, v1].map((x) => Q.of(x)) as [Q, Q, Q, Q];
    const v2 = M1.mul(U1.sub(V1)).div(M2);
    const back = v1 < 0;
    return quantityProblem({
      prompt: t(
        `${trolleys.en} Trolley A, of mass $${qty(M1, "kg")}$, moves at $${qty(U1, "m/s")}$ and hits trolley B, of mass $${qty(M2, "kg")}$, which is at rest. Afterwards A ${back ? `moves **backwards** at $${qty(V1.neg(), "m/s")}$` : `continues forwards at $${qty(V1, "m/s")}$`}. Taking A's first direction as positive, what is B's velocity afterwards?`,
        `${trolleys["zh-CN"]}质量为 $${qty(M1, "kg")}$ 的小车 A 以 $${qty(U1, "m/s")}$ 的速度撞上静止的、质量为 $${qty(M2, "kg")}$ 的小车 B。碰撞后 A ${back ? `以 $${qty(V1.neg(), "m/s")}$ 的速度**向后**运动` : `以 $${qty(V1, "m/s")}$ 的速度继续向前运动`}。以 A 原来的运动方向为正，碰撞后 B 的速度是多少？`,
      ),
      answer: v2,
      unit: "m/s",
      mistakes: [
        ...(back
          ? [
              {
                value: M1.mul(U1.add(V1)).div(M2),
                why: t(
                  `A moves backwards, so its velocity afterwards is negative: $v_1 = ${show(V1)}\\ \\mathrm{m/s}$.`,
                  `A 向后运动，碰撞后速度为负：$v_1 = ${show(V1)}\\ \\mathrm{m/s}$。`,
                ),
              },
            ]
          : []),
        {
          value: M1.mul(U1).div(M2),
          why: t("A still has momentum afterwards: subtract $m_1v_1$.", "碰撞后 A 仍有动量：要减去 $m_1v_1$。"),
        },
        {
          value: M1.mul(U1).div(M1.add(M2)),
          why: t("The trolleys do not join: they move apart at different velocities.", "两车没有挂在一起：它们以不同的速度分开。"),
        },
      ],
      solution: t(
        `No outside force acts along the track, so the total momentum is the same before and after:

$$m_1u_1 + 0 = m_1v_1 + m_2v_2, \\qquad ${show(M1)} \\times ${show(U1)} = ${show(M1)} \\times ${paren(V1)} + ${show(M2)}v_2,$$

$$v_2 = \\frac{${show(M1.mul(U1))} - ${paren(M1.mul(V1))}}{${show(M2)}} ${approx(v2)} ${qty(v2, "m/s")}.$$

**Check.** After: $${show(M1)} \\times ${paren(V1)} + ${show(M2)} \\times ${show(v2)} = ${show(M1.mul(V1).add(M2.mul(v2)))}\\ \\mathrm{kg \\cdot m/s}$, equal to the $${show(M1.mul(U1))}\\ \\mathrm{kg \\cdot m/s}$ before. ✓`,
        `沿轨道方向没有外力，碰撞前后总动量相同：

$$m_1u_1 + 0 = m_1v_1 + m_2v_2, \\qquad ${show(M1)} \\times ${show(U1)} = ${show(M1)} \\times ${paren(V1)} + ${show(M2)}v_2,$$

$$v_2 = \\frac{${show(M1.mul(U1))} - ${paren(M1.mul(V1))}}{${show(M2)}} ${approx(v2)} ${qty(v2, "m/s")}.$$

**检验。** 碰撞后：$${show(M1)} \\times ${paren(V1)} + ${show(M2)} \\times ${show(v2)} = ${show(M1.mul(V1).add(M2.mul(v2)))}\\ \\mathrm{kg \\cdot m/s}$，等于碰撞前的 $${show(M1.mul(U1))}\\ \\mathrm{kg \\cdot m/s}$。✓`,
      ),
    });
  },
};

const headOnKp: KnowledgePointDef = {
  id: "head-on-collision-of-moving-bodies",
  title: t("Head-on collision of two moving bodies", "两个相向运动物体的碰撞"),
  explanation: t(
    `When two bodies move towards each other, their momenta have opposite signs and partly cancel. If they join,

$$m_1u_1 + m_2u_2 = (m_1 + m_2)v,$$

with $u_2$ negative. A $3\\ \\mathrm{kg}$ trolley at $4\\ \\mathrm{m/s}$ and a $1\\ \\mathrm{kg}$ trolley at $6\\ \\mathrm{m/s}$ the other way join and move at $\\frac{12 - 6}{4} = 1.5\\ \\mathrm{m/s}$ in the first one's direction. A negative answer means the joined bodies move the other way.

> **Watch out.** Momenta in opposite directions **subtract**: adding $12$ and $6$ forgets that one of them points the other way.`,
    `两个物体相向运动时，它们的动量符号相反，会部分抵消。如果它们结合在一起，

$$m_1u_1 + m_2u_2 = (m_1 + m_2)v,$$

其中 $u_2$ 为负。$3\\ \\mathrm{kg}$ 的小车以 $4\\ \\mathrm{m/s}$ 运动，$1\\ \\mathrm{kg}$ 的小车以 $6\\ \\mathrm{m/s}$ 相向运动，两车结合后以 $\\frac{12 - 6}{4} = 1.5\\ \\mathrm{m/s}$ 的速度沿第一辆车的方向运动。结果为负，表示结合体沿反方向运动。

> **注意。** 方向相反的动量要**相减**：把 $12$ 和 $6$ 相加，就忘了其中一个方向相反。`,
  ),
  generate(rng) {
    const [m1, u1, m2, u2] = rng.cycle([
      [3, 4, 1, 6],
      [2, 5, 3, 2],
      [1, 6, 2, 5],
      [4, 3, 2, 3],
      [2, 3, 2, 5],
      [5, 2, 1, 4],
      [1, 8, 3, 2],
      [3, 2, 2, 6],
    ] as const);
    const k = rng.pick([1, 2]);
    const [M1, U1, M2, U2] = [m1 * k, u1, m2 * k, u2].map((x) => Q.of(x)) as [Q, Q, Q, Q];
    const total = M1.mul(U1).sub(M2.mul(U2));
    const v = total.div(M1.add(M2));
    return quantityProblem({
      prompt: t(
        `${trolleys.en} Trolley A, of mass $${qty(M1, "kg")}$, moves to the right at $${qty(U1, "m/s")}$; trolley B, of mass $${qty(M2, "kg")}$, moves to the left at $${qty(U2, "m/s")}$. They collide head-on and couple together. Taking right as positive, what is their velocity afterwards?`,
        `${trolleys["zh-CN"]}质量为 $${qty(M1, "kg")}$ 的小车 A 以 $${qty(U1, "m/s")}$ 的速度向右运动，质量为 $${qty(M2, "kg")}$ 的小车 B 以 $${qty(U2, "m/s")}$ 的速度向左运动。两车正碰后挂在一起。以向右为正，碰撞后它们的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: M1.mul(U1).add(M2.mul(U2)).div(M1.add(M2)),
          why: t("B moves to the left, so its momentum is negative: subtract it.", "B 向左运动，动量为负：要减去它。"),
        },
        ...(v.isZero()
          ? []
          : [
              {
                value: v.neg(),
                why: t(
                  "Check the sign: the trolley with the larger momentum decides the direction.",
                  "检查符号：动量大的小车决定运动方向。",
                ),
              },
            ]),
      ],
      solution: t(
        `With right as positive, B's velocity is $-${qty(U2, "m/s")}$. The total momentum before is

$$m_1u_1 + m_2u_2 = ${show(M1)} \\times ${show(U1)} + ${show(M2)} \\times (-${show(U2)}) = ${qty(total, p)},$$

and the joined trolleys, of mass $${show(M1.add(M2))}\\ \\mathrm{kg}$, carry it: $v = \\frac{${show(total)}}{${show(M1.add(M2))}} ${approx(v)} ${qty(v, "m/s")}$${v.sign() > 0 ? ", to the right" : v.sign() < 0 ? ", that is to the left" : ": they stop"}.

**Check.** $${show(M1.add(M2))} \\times ${paren(v)} ${approx(total)} ${show(total)}\\ \\mathrm{kg \\cdot m/s}$, the total before. ✓`,
        `以向右为正，B 的速度为 $-${qty(U2, "m/s")}$。碰撞前的总动量为

$$m_1u_1 + m_2u_2 = ${show(M1)} \\times ${show(U1)} + ${show(M2)} \\times (-${show(U2)}) = ${qty(total, p)},$$

总质量为 $${show(M1.add(M2))}\\ \\mathrm{kg}$ 的两车具有这一动量：$v = \\frac{${show(total)}}{${show(M1.add(M2))}} ${approx(v)} ${qty(v, "m/s")}$${v.sign() > 0 ? "，向右" : v.sign() < 0 ? "，即向左" : "：两车停下"}。

**检验。** $${show(M1.add(M2))} \\times ${paren(v)} ${approx(total)} ${show(total)}\\ \\mathrm{kg \\cdot m/s}$，正是碰撞前的总动量。✓`,
      ),
    });
  },
};

/** conservationOfMomentum teaches that the total momentum of colliding bodies stays the same. */
export const conservationOfMomentum: TopicDef = {
  id: "conservation-of-momentum",
  title: t("Conservation of Momentum", "动量守恒定律"),
  summary: t(
    "Use conservation of momentum for bodies that join, for a velocity after a collision, and for head-on collisions.",
    "用动量守恒定律求结合在一起的物体的速度、碰撞后某物体的速度和相向碰撞后的速度。",
  ),
  strand: "mechanics",
  prerequisites: ["impulse", "newtons-third-law"],
  encompasses: [],
  intro: t(
    `When two trolleys collide, each pushes on the other. By Newton's third law the two forces are equal and opposite, and they last exactly as long, so their impulses are equal and opposite: whatever momentum one body gains, the other loses. If no outside force acts, the total momentum of the two does not change:

$$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2.$$

This is the **law of conservation of momentum**. It holds in every collision, whether the bodies bounce apart or stick together, however violent or complicated the impact. Since momentum is a vector, along a line we give velocities signs: one direction positive, the other negative.

In this lesson we use the law for bodies that join, for one velocity after a collision, and for bodies that collide head-on.`,
    `两辆小车相碰时，彼此都对对方施力。根据牛顿第三定律，这两个力大小相等、方向相反，作用时间也完全相同，所以它们的冲量大小相等、方向相反：一个物体增加多少动量，另一个就减少多少。如果没有外力作用，两者的总动量不变：

$$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2.$$

这就是**动量守恒定律**。无论物体碰后弹开还是粘在一起，无论撞击多么剧烈复杂，它都成立。动量是矢量，所以在同一直线上要给速度带上符号：一个方向为正，另一个方向为负。

这节课用动量守恒定律求结合在一起的物体的速度、碰撞后某物体的速度，以及相向碰撞后的速度。`,
  ),
  knowledgePoints: [couplingKp, afterKp, headOnKp],
};

// Elastic and inelastic collisions

const energyLostKp: KnowledgePointDef = {
  id: "kinetic-energy-lost-in-a-collision",
  title: t("Kinetic energy lost when bodies join", "物体结合时损失的动能"),
  explanation: t(
    `Momentum is always conserved in a collision, but kinetic energy usually is not: some becomes heat, sound and the work of denting. When the bodies **join**, the loss is the greatest possible. Find the common velocity from momentum, then compare kinetic energies:

$$\\Delta E_{\\text{k}} = \\tfrac{1}{2}m_1u^{2} - \\tfrac{1}{2}(m_1 + m_2)v^{2}.$$

A $2\\ \\mathrm{kg}$ trolley at $6\\ \\mathrm{m/s}$ joins a $1\\ \\mathrm{kg}$ one at rest; they move at $4\\ \\mathrm{m/s}$. Kinetic energy falls from $36\\ \\mathrm{J}$ to $24\\ \\mathrm{J}$, so $12\\ \\mathrm{J}$ is lost.

> **Watch out.** Do not assume kinetic energy is conserved to find the velocity: use momentum for the velocity, then kinetic energy for the loss.`,
    `碰撞中动量总是守恒的，但动能通常不守恒：一部分变成了内能、声音和使物体变形所做的功。物体**结合在一起**时，动能损失最大。先由动量守恒求共同速度，再比较动能：

$$\\Delta E_{\\text{k}} = \\tfrac{1}{2}m_1u^{2} - \\tfrac{1}{2}(m_1 + m_2)v^{2}.$$

$2\\ \\mathrm{kg}$ 的小车以 $6\\ \\mathrm{m/s}$ 撞上静止的 $1\\ \\mathrm{kg}$ 的小车并结合在一起，共同速度为 $4\\ \\mathrm{m/s}$。动能从 $36\\ \\mathrm{J}$ 减小到 $24\\ \\mathrm{J}$，损失 $12\\ \\mathrm{J}$。

> **注意。** 不要假定动能守恒来求速度：速度用动量守恒求，再用动能求损失。`,
  ),
  generate(rng) {
    const [m1, m2] = rng.cycle([
      [2, 1],
      [1, 1],
      [3, 1],
      [1, 2],
      [2, 2],
      [1, 3],
      [3, 2],
    ] as const);
    const u = n(rng.pick([2, 3, 4, 6, 8]));
    const M1 = Q.of(m1);
    const M2 = Q.of(m2);
    const v = M1.mul(u).div(M1.add(M2));
    const before = half.mul(M1).mul(u.pow(2));
    const after = half.mul(M1.add(M2)).mul(v.pow(2));
    const lost = before.sub(after);
    return quantityProblem({
      prompt: t(
        `${trolleys.en} Trolley A, of mass $${qty(M1, "kg")}$, moves at $${qty(u, "m/s")}$ and hits trolley B, of mass $${qty(M2, "kg")}$, which is at rest. They couple together. How much kinetic energy is lost in the collision?`,
        `${trolleys["zh-CN"]}质量为 $${qty(M1, "kg")}$ 的小车 A 以 $${qty(u, "m/s")}$ 的速度撞上静止的、质量为 $${qty(M2, "kg")}$ 的小车 B，两车挂在一起。碰撞中损失了多少动能？`,
      ),
      answer: lost,
      unit: "J",
      mistakes: [
        {
          value: after,
          why: t(
            "This is the kinetic energy left afterwards. Subtract it from the kinetic energy before.",
            "这是碰撞后剩下的动能。要用碰撞前的动能减去它。",
          ),
        },
        {
          value: before,
          why: t("The joined trolleys still move and keep some kinetic energy: subtract it.", "结合后的两车仍在运动，还有动能：要减去它。"),
        },
      ],
      solution: t(
        `By conservation of momentum the joined trolleys move at $v = \\frac{m_1u}{m_1 + m_2} = \\frac{${show(M1.mul(u))}}{${show(M1.add(M2))}} ${approx(v)} ${qty(v, "m/s")}$. Compare the kinetic energies:

$$E_{\\text{before}} = \\tfrac{1}{2} \\times ${show(M1)} \\times ${show(u)}^{2} = ${show(before)}\\ \\mathrm{J}, \\qquad E_{\\text{after}} = \\tfrac{1}{2} \\times ${show(M1.add(M2))} \\times ${show(v)}^{2} ${approx(after)} ${show(after)}\\ \\mathrm{J},$$

so $${show(before)} - ${show(after)} ${approx(lost)} ${qty(lost, "J")}$ is lost.

**Check.** The fraction lost is $\\frac{m_2}{m_1 + m_2} = \\frac{${m2}}{${m1 + m2}}$ of the kinetic energy before, and $\\frac{${m2}}{${m1 + m2}} \\times ${show(before)} ${approx(lost)} ${show(lost)}\\ \\mathrm{J}$. ✓`,
        `由动量守恒，结合后两车的速度为 $v = \\frac{m_1u}{m_1 + m_2} = \\frac{${show(M1.mul(u))}}{${show(M1.add(M2))}} ${approx(v)} ${qty(v, "m/s")}$。比较动能：

$$E_{\\text{前}} = \\tfrac{1}{2} \\times ${show(M1)} \\times ${show(u)}^{2} = ${show(before)}\\ \\mathrm{J}, \\qquad E_{\\text{后}} = \\tfrac{1}{2} \\times ${show(M1.add(M2))} \\times ${show(v)}^{2} ${approx(after)} ${show(after)}\\ \\mathrm{J},$$

所以损失了 $${show(before)} - ${show(after)} ${approx(lost)} ${qty(lost, "J")}$。

**检验。** 损失的比例是碰撞前动能的 $\\frac{m_2}{m_1 + m_2} = \\frac{${m2}}{${m1 + m2}}$，$\\frac{${m2}}{${m1 + m2}} \\times ${show(before)} ${approx(lost)} ${show(lost)}\\ \\mathrm{J}$。✓`,
      ),
    });
  },
};

type Kind = "elastic" | "inelastic" | "perfectly";

const kindWords: Record<Kind, { en: string; zh: string }> = {
  elastic: { en: "Elastic: no kinetic energy is lost", zh: "弹性碰撞：没有动能损失" },
  inelastic: { en: "Inelastic: some kinetic energy is lost, and the trolleys separate", zh: "非弹性碰撞：损失了一部分动能，两车分开" },
  perfectly: { en: "Perfectly inelastic: the trolleys move off together", zh: "完全非弹性碰撞：两车以共同速度运动" },
};

const kindKp: KnowledgePointDef = {
  id: "elastic-or-inelastic",
  title: t("Telling elastic from inelastic collisions", "判断弹性碰撞和非弹性碰撞"),
  explanation: t(
    `Collisions are sorted by what happens to kinetic energy, since momentum is conserved in all of them:

- **elastic**: the total kinetic energy after equals that before, as in collisions of hard steel balls or of atoms;
- **inelastic**: some kinetic energy is lost and the bodies separate;
- **perfectly inelastic**: the bodies stick together and move with one velocity, losing the most kinetic energy momentum allows.

To decide, compute $\\frac{1}{2}mv^{2}$ for each body before and after, and compare the totals.

> **Watch out.** Conservation of momentum does not make a collision elastic: momentum is conserved in every collision. Only the kinetic energy tells them apart.`,
    `碰撞按动能的变化分类，因为在所有碰撞中动量都守恒：

- **弹性碰撞**：碰撞后的总动能等于碰撞前的，如坚硬钢球之间、原子之间的碰撞；
- **非弹性碰撞**：损失了一部分动能，物体碰后分开；
- **完全非弹性碰撞**：物体粘在一起，以共同速度运动，损失的动能在动量守恒允许的范围内最多。

判断时，分别算出碰撞前后各物体的 $\\frac{1}{2}mv^{2}$，比较总动能。

> **注意。** 动量守恒不能说明碰撞是弹性的：任何碰撞中动量都守恒。只有动能能区分它们。`,
  ),
  generate(rng) {
    const kind = rng.cycle<Kind>(["elastic", "inelastic", "perfectly", "elastic", "inelastic"]);
    // Masses and a speed that make the elastic velocities whole: u is a multiple of m1 + m2.
    const [m1, m2] = rng.pick([
      [1, 1],
      [2, 1],
      [1, 2],
      [3, 1],
      [1, 3],
      [2, 2],
    ] as const);
    const total = m1 + m2;
    const u = total * rng.pick([1, 2, 3]) * (total <= 2 ? 2 : 1);

    const elastic2 = (2 * m1 * u) / total;
    const common = (m1 * u) / total;
    const v2 = kind === "elastic" ? elastic2 : kind === "perfectly" ? common : (common + elastic2) / 2;
    const v1 = (m1 * u - m2 * v2) / m1;
    const [M1, M2, U, V1, V2] = [m1, m2, u, v1, v2].map((x) => Q.parse(String(x))) as [Q, Q, Q, Q, Q];
    const before = half.mul(M1).mul(U.pow(2));
    const after = half
      .mul(M1)
      .mul(V1.pow(2))
      .add(half.mul(M2).mul(V2.pow(2)));
    const kinds: Kind[] = ["elastic", "inelastic", "perfectly"];
    const texts = kinds.map((k) => t(kindWords[k].en, kindWords[k].zh));
    const option = (k: Kind) => texts[kinds.indexOf(k)]!;
    const whyWrong: Record<Kind, ReturnType<typeof t>> = {
      elastic: t(
        "Compare the kinetic energies: the total after is less than before, so the collision is not elastic.",
        "比较动能：碰撞后的总动能小于碰撞前，所以不是弹性碰撞。",
      ),
      inelastic:
        kind === "elastic"
          ? t(
              "Compare the kinetic energies: the totals before and after are equal, so none is lost.",
              "比较动能：碰撞前后的总动能相等，没有损失。",
            )
          : t("The trolleys move off with the same velocity: they move together.", "两车碰后速度相同：它们一起运动。"),
      perfectly: t(
        "The trolleys move off at different velocities, so they did not stick together.",
        "两车碰后速度不同，所以没有粘在一起。",
      ),
    };
    return choiceProblem(rng, {
      prompt: t(
        `${trolleys.en} Trolley A, of mass $${qty(M1, "kg")}$, moves at $${qty(U, "m/s")}$ and hits trolley B, of mass $${qty(M2, "kg")}$, which is at rest. Afterwards A's velocity is $${qty(V1, "m/s")}$ and B's is $${qty(V2, "m/s")}$, with A's first direction positive. What kind of collision is this?`,
        `${trolleys["zh-CN"]}质量为 $${qty(M1, "kg")}$ 的小车 A 以 $${qty(U, "m/s")}$ 的速度撞上静止的、质量为 $${qty(M2, "kg")}$ 的小车 B。以 A 原来的运动方向为正，碰撞后 A 的速度为 $${qty(V1, "m/s")}$，B 的速度为 $${qty(V2, "m/s")}$。这是哪种碰撞？`,
      ),
      correct: option(kind),
      wrong: kinds.filter((k) => k !== kind).map((k) => ({ text: option(k), why: whyWrong[k] })),
      order: kinds.map(option),
      solution: t(
        `Momentum is conserved, as in every collision: $${show(M1)} \\times ${show(U)} = ${show(M1)} \\times ${paren(V1)} + ${show(M2)} \\times ${show(V2)}$. The kinetic energy decides:

$$E_{\\text{before}} = \\tfrac{1}{2} \\times ${show(M1)} \\times ${show(U)}^{2} = ${show(before)}\\ \\mathrm{J}, \\qquad E_{\\text{after}} = \\tfrac{1}{2} \\times ${show(M1)} \\times ${paren(V1)}^{2} + \\tfrac{1}{2} \\times ${show(M2)} \\times ${show(V2)}^{2} = ${show(after)}\\ \\mathrm{J}.$$

${kind === "elastic" ? "The totals are equal, so the collision is **elastic**." : kind === "perfectly" ? `Kinetic energy is lost and both trolleys move at $${show(V2)}\\ \\mathrm{m/s}$: they move together, so the collision is **perfectly inelastic**.` : `$${show(before.sub(after))}\\ \\mathrm{J}$ is lost and the trolleys separate, so the collision is **inelastic**.`}

**Check.** ${kind === "elastic" ? "In an elastic collision the speed of separation equals the speed of approach" : "The speed of separation is less than the speed of approach"}: $${show(V2.sub(V1))}\\ \\mathrm{m/s}$ against $${show(U)}\\ \\mathrm{m/s}$. ✓`,
        `和任何碰撞一样，动量守恒：$${show(M1)} \\times ${show(U)} = ${show(M1)} \\times ${paren(V1)} + ${show(M2)} \\times ${show(V2)}$。由动能判断：

$$E_{\\text{前}} = \\tfrac{1}{2} \\times ${show(M1)} \\times ${show(U)}^{2} = ${show(before)}\\ \\mathrm{J}, \\qquad E_{\\text{后}} = \\tfrac{1}{2} \\times ${show(M1)} \\times ${paren(V1)}^{2} + \\tfrac{1}{2} \\times ${show(M2)} \\times ${show(V2)}^{2} = ${show(after)}\\ \\mathrm{J}.$$

${kind === "elastic" ? "总动能相等，所以是**弹性碰撞**。" : kind === "perfectly" ? `动能有损失，两车都以 $${show(V2)}\\ \\mathrm{m/s}$ 运动：它们一起运动，所以是**完全非弹性碰撞**。` : `损失了 $${show(before.sub(after))}\\ \\mathrm{J}$ 的动能，两车分开，所以是**非弹性碰撞**。`}

**检验。** ${kind === "elastic" ? "弹性碰撞中，分离速度等于接近速度" : "分离速度小于接近速度"}：$${show(V2.sub(V1))}\\ \\mathrm{m/s}$ 对 $${show(U)}\\ \\mathrm{m/s}$。✓`,
      ),
    });
  },
};

const elasticKp: KnowledgePointDef = {
  id: "elastic-collision-with-a-body-at-rest",
  title: t("Elastic collision with a body at rest", "与静止物体的弹性碰撞"),
  explanation: t(
    `When a body of mass $m_1$ at $u$ hits a body of mass $m_2$ at rest **elastically**, conserving both momentum and kinetic energy gives

$$v_1 = \\frac{m_1 - m_2}{m_1 + m_2}\\,u, \\qquad v_2 = \\frac{2m_1}{m_1 + m_2}\\,u.$$

Equal masses exchange velocities: the first stops and the second moves off at $u$, as in a clean hit at snooker. A light body bounces back from a heavy one; a heavy body hitting a light one carries on, a little slower.

> **Watch out.** In an elastic collision the bodies do not move off together: $\\frac{m_1u}{m_1 + m_2}$ is the velocity only when they stick.`,
    `质量为 $m_1$、速度为 $u$ 的物体与静止的、质量为 $m_2$ 的物体发生**弹性碰撞**，由动量守恒和动能守恒得

$$v_1 = \\frac{m_1 - m_2}{m_1 + m_2}\\,u, \\qquad v_2 = \\frac{2m_1}{m_1 + m_2}\\,u.$$

质量相等时交换速度：第一个物体停下，第二个以 $u$ 运动，就像台球中的正碰。轻的物体撞重的物体会弹回；重的物体撞轻的物体会继续前进，只是慢一些。

> **注意。** 弹性碰撞中两个物体不会一起运动：$\\frac{m_1u}{m_1 + m_2}$ 只是它们粘在一起时的速度。`,
  ),
  generate(rng) {
    const askFirst = rng.cycle([false, true, false]);
    const [m1, m2] = rng.cycle([
      [2, 1],
      [1, 2],
      [3, 1],
      [1, 3],
      [3, 2],
      [2, 3],
      [1, 1],
      [4, 1],
    ] as const);
    const u = n(rng.pick([2, 3, 4, 5, 6, 10]));
    const M1 = Q.of(m1);
    const M2 = Q.of(m2);
    const sum = M1.add(M2);
    const v1 = M1.sub(M2).div(sum).mul(u);
    const v2 = Q.of(2).mul(M1).div(sum).mul(u);
    const answer = askFirst ? v1 : v2;
    return quantityProblem({
      prompt: t(
        `${trolleys.en} Trolley A, of mass $${qty(M1, "kg")}$, moves at $${qty(u, "m/s")}$ and collides **elastically** with trolley B, of mass $${qty(M2, "kg")}$, which is at rest. Taking A's first direction as positive, what is ${askFirst ? "A's" : "B's"} velocity afterwards?`,
        `${trolleys["zh-CN"]}质量为 $${qty(M1, "kg")}$ 的小车 A 以 $${qty(u, "m/s")}$ 的速度与静止的、质量为 $${qty(M2, "kg")}$ 的小车 B 发生**弹性碰撞**。以 A 原来的运动方向为正，碰撞后 ${askFirst ? "A" : "B"} 的速度是多少？`,
      ),
      answer,
      unit: "m/s",
      mistakes: [
        {
          value: M1.mul(u).div(sum),
          why: t("In an elastic collision the trolleys do not move off together.", "弹性碰撞中两车不会一起运动。"),
        },
        ...(askFirst
          ? [
              {
                value: v1.neg(),
                why: t("Check the sign: $v_1 = \\frac{m_1 - m_2}{m_1 + m_2}u$.", "检查符号：$v_1 = \\frac{m_1 - m_2}{m_1 + m_2}u$。"),
              },
            ]
          : [
              {
                value: u,
                why: t("B takes A's whole velocity only when the masses are equal.", "只有质量相等时，B 才会获得 A 的全部速度。"),
              },
            ]),
      ],
      solution: t(
        `For an elastic collision with a body at rest, momentum and kinetic energy together give

$$${askFirst ? "v_1 = \\frac{m_1 - m_2}{m_1 + m_2}\\,u" : "v_2 = \\frac{2m_1}{m_1 + m_2}\\,u"} = \\frac{${askFirst ? `${m1} - ${m2}` : `2 \\times ${m1}`}}{${m1 + m2}} \\times ${show(u)} ${approx(answer)} ${qty(answer, "m/s")}.$$

${askFirst ? `So B moves off at $v_2 = ${show(v2)}\\ \\mathrm{m/s}$, and A ${v1.sign() < 0 ? "bounces back" : v1.isZero() ? "stops" : "carries on"}.` : `And A moves at $v_1 = ${show(v1)}\\ \\mathrm{m/s}$.`}

**Check.** Momentum: $${m1} \\times ${paren(v1)} + ${m2} \\times ${show(v2)} = ${show(M1.mul(v1).add(M2.mul(v2)))} = ${m1} \\times ${show(u)}$; kinetic energy: $${show(
          half
            .mul(M1)
            .mul(v1.pow(2))
            .add(half.mul(M2).mul(v2.pow(2))),
        )}\\ \\mathrm{J} = \\frac{1}{2} \\times ${m1} \\times ${show(u)}^{2}$. ✓`,
        `与静止物体的弹性碰撞，由动量守恒和动能守恒得

$$${askFirst ? "v_1 = \\frac{m_1 - m_2}{m_1 + m_2}\\,u" : "v_2 = \\frac{2m_1}{m_1 + m_2}\\,u"} = \\frac{${askFirst ? `${m1} - ${m2}` : `2 \\times ${m1}`}}{${m1 + m2}} \\times ${show(u)} ${approx(answer)} ${qty(answer, "m/s")}.$$

${askFirst ? `B 以 $v_2 = ${show(v2)}\\ \\mathrm{m/s}$ 运动，A ${v1.sign() < 0 ? "被弹回" : v1.isZero() ? "停下" : "继续前进"}。` : `A 的速度为 $v_1 = ${show(v1)}\\ \\mathrm{m/s}$。`}

**检验。** 动量：$${m1} \\times ${paren(v1)} + ${m2} \\times ${show(v2)} = ${show(M1.mul(v1).add(M2.mul(v2)))} = ${m1} \\times ${show(u)}$；动能：$${show(
          half
            .mul(M1)
            .mul(v1.pow(2))
            .add(half.mul(M2).mul(v2.pow(2))),
        )}\\ \\mathrm{J} = \\frac{1}{2} \\times ${m1} \\times ${show(u)}^{2}$。✓`,
      ),
    });
  },
};

/** elasticAndInelasticCollisions teaches what happens to kinetic energy in collisions. */
export const elasticAndInelasticCollisions: TopicDef = {
  id: "elastic-and-inelastic-collisions",
  title: t("Elastic and Inelastic Collisions", "弹性碰撞和非弹性碰撞"),
  summary: t(
    "Find the kinetic energy lost when bodies join, tell elastic from inelastic collisions, and find velocities after an elastic collision.",
    "求物体结合时损失的动能，判断弹性碰撞和非弹性碰撞，求弹性碰撞后的速度。",
  ),
  strand: "mechanics",
  prerequisites: ["conservation-of-momentum", "kinetic-energy"],
  encompasses: [],
  intro: t(
    `Every collision conserves momentum, but they differ in what happens to kinetic energy. Two steel balls clack together and fly apart with all their kinetic energy; two lumps of clay hit and stick, and much of their kinetic energy becomes heat and the work of squashing.

- In an **elastic** collision kinetic energy is conserved too.
- In an **inelastic** collision some is lost.
- In a **perfectly inelastic** collision the bodies stick together and the loss is the greatest momentum allows.

Real collisions of everyday objects are inelastic; collisions of atoms and of hard, springy bodies are close to elastic.

In this lesson we find the kinetic energy lost when bodies join, tell the kinds of collision apart, and find velocities after an elastic collision with a body at rest.`,
    `任何碰撞都遵守动量守恒，但动能的去向各不相同。两个钢球相碰，带着全部动能弹开；两团黏土相碰后粘在一起，大部分动能变成了内能和使它们变形所做的功。

- **弹性碰撞**中动能也守恒。
- **非弹性碰撞**中损失一部分动能。
- **完全非弹性碰撞**中物体粘在一起，损失的动能在动量守恒允许的范围内最多。

日常物体的碰撞都是非弹性的；原子之间以及坚硬而有弹性的物体之间的碰撞接近弹性碰撞。

这节课求物体结合时损失的动能，判断碰撞的类型，并求与静止物体发生弹性碰撞后的速度。`,
  ),
  knowledgePoints: [energyLostKp, kindKp, elasticKp],
};

// Explosions and recoil

const guns = [
  {
    en: "A rifle of mass",
    zh: "质量为",
    tail: "的步枪",
    massKg: [3, 4, 5],
    shotEn: "bullet",
    shotZh: "子弹",
    grams: [8, 10, 12],
    speeds: [300, 350, 400, 500],
  },
  {
    en: "A cannon of mass",
    zh: "质量为",
    tail: "的大炮",
    massKg: [800, 1000, 1200, 1500],
    shotEn: "cannonball",
    shotZh: "炮弹",
    grams: [5000, 8000, 10000],
    speeds: [100, 120, 150],
  },
  {
    en: "A toy cannon of mass",
    zh: "质量为",
    tail: "的玩具炮",
    massKg: ["0.5", "0.8", 1],
    shotEn: "plastic ball",
    shotZh: "塑料球",
    grams: [10, 20, 25],
    speeds: [5, 8, 10],
  },
] as const;

const recoilKp: KnowledgePointDef = {
  id: "recoil-of-a-gun",
  title: t("Recoil of a gun", "枪炮的反冲"),
  explanation: t(
    `Before firing, a gun and its bullet are at rest: total momentum zero. The explosion pushes them apart, and the total stays zero, so the gun **recoils** with momentum equal and opposite to the bullet's:

$$0 = mv + MV, \\qquad V = -\\frac{mv}{M}.$$

A $4\\ \\mathrm{kg}$ rifle firing a $10\\ \\mathrm{g}$ bullet at $400\\ \\mathrm{m/s}$ recoils at $\\frac{0.01 \\times 400}{4} = 1\\ \\mathrm{m/s}$. The heavy gun moves slowly; the light bullet fast.

> **Watch out.** Put the bullet's mass in **kilograms**. And the gun's speed is far smaller than the bullet's: the momenta are equal, not the speeds.`,
    `开枪前，枪和子弹都静止，总动量为零。火药爆炸把它们推开，总动量仍为零，所以枪以与子弹动量大小相等、方向相反的动量**反冲**：

$$0 = mv + MV, \\qquad V = -\\frac{mv}{M}.$$

$4\\ \\mathrm{kg}$ 的步枪以 $400\\ \\mathrm{m/s}$ 射出 $10\\ \\mathrm{g}$ 的子弹，反冲速度为 $\\frac{0.01 \\times 400}{4} = 1\\ \\mathrm{m/s}$。枪重，动得慢；子弹轻，飞得快。

> **注意。** 子弹的质量要以**千克**为单位。枪的速度比子弹小得多：相等的是动量，不是速度。`,
  ),
  generate(rng) {
    const gun = rng.pick(guns);
    const M = n(rng.pick<number | string>(gun.massKg));
    const grams = n(rng.cycle(gun.grams));
    const m = grams.div(Q.of(1000));
    // A heavy shot is given in kilograms, as a cannonball would be.
    const inKg = grams.cmp(Q.of(1000)) >= 0;
    const shown = inKg ? qty(m, "kg") : qty(grams, "g");
    const v = n(rng.pick(gun.speeds));
    const V = m.mul(v).div(M);
    return quantityProblem({
      prompt: t(
        `${gun.en} $${qty(M, "kg")}$, free to move, fires a ${gun.shotEn} of mass $${shown}$ horizontally at $${qty(v, "m/s")}$. At what speed does it recoil?`,
        `${gun.zh} $${qty(M, "kg")}$ ${gun.tail}可以自由移动，它沿水平方向以 $${qty(v, "m/s")}$ 的速度射出质量为 $${shown}$ 的${gun.shotZh}。它的反冲速度是多大？`,
      ),
      answer: V,
      unit: "m/s",
      mistakes: [
        ...(inKg
          ? []
          : [{ value: grams.mul(v).div(M), why: t("Change the mass of the shot into kilograms first.", "先把弹丸的质量换算成千克。") }]),
        {
          value: M.mul(v).div(m),
          why: t("The momenta are equal: $MV = mv$, so $V = \\frac{mv}{M}$.", "动量大小相等：$MV = mv$，所以 $V = \\frac{mv}{M}$。"),
        },
      ],
      solution: t(
        `Before firing, the total momentum is zero, and it stays zero, so the gun's momentum is equal and opposite to the ${gun.shotEn}'s. In kilograms the ${gun.shotEn} has $m = ${qty(m, "kg")}$:

$$MV = mv, \\qquad V = \\frac{mv}{M} = \\frac{${show(m)} \\times ${show(v)}}{${show(M)}} ${approx(V)} ${qty(V, "m/s")},$$

backwards.

**Check.** The momenta, $${show(m.mul(v))}$ and $${show(M)} \\times ${show(V)} ${approx(M.mul(V))} ${show(M.mul(V))}\\ \\mathrm{kg \\cdot m/s}$, are equal, and opposite, adding to zero. ✓`,
        `开炮（枪）前总动量为零，之后仍为零，所以枪炮的动量与${gun.shotZh}的动量大小相等、方向相反。换算成千克，${gun.shotZh}的质量 $m = ${qty(m, "kg")}$：

$$MV = mv, \\qquad V = \\frac{mv}{M} = \\frac{${show(m)} \\times ${show(v)}}{${show(M)}} ${approx(V)} ${qty(V, "m/s")},$$

方向向后。

**检验。** 两个动量 $${show(m.mul(v))}$ 和 $${show(M)} \\times ${show(V)} ${approx(M.mul(V))} ${show(M.mul(V))}\\ \\mathrm{kg \\cdot m/s}$ 大小相等、方向相反，和为零。✓`,
      ),
    });
  },
};

const pushApartKp: KnowledgePointDef = {
  id: "bodies-pushed-apart",
  title: t("Bodies pushed apart from rest", "从静止被推开的物体"),
  explanation: t(
    `Two bodies at rest that push each other apart, like two skaters or two trolleys with a spring between them, start with zero momentum and end with zero total. Their momenta are equal and opposite:

$$m_1v_1 = m_2v_2, \\qquad v_2 = \\frac{m_1v_1}{m_2}.$$

A $60\\ \\mathrm{kg}$ skater and a $40\\ \\mathrm{kg}$ skater push apart; if the first moves off at $2\\ \\mathrm{m/s}$, the second moves at $\\frac{60 \\times 2}{40} = 3\\ \\mathrm{m/s}$ the other way. The lighter one moves faster.

> **Watch out.** The speeds are in the **inverse** ratio of the masses: the lighter body moves faster, so $\\frac{m_2v_1}{m_1}$ has the ratio upside down.`,
    `两个静止的物体互相推开，比如两名滑冰者，或者中间夹着弹簧的两辆小车，开始时总动量为零，之后总动量仍为零。它们的动量大小相等、方向相反：

$$m_1v_1 = m_2v_2, \\qquad v_2 = \\frac{m_1v_1}{m_2}.$$

$60\\ \\mathrm{kg}$ 和 $40\\ \\mathrm{kg}$ 的两名滑冰者互相推开，前者以 $2\\ \\mathrm{m/s}$ 运动，后者以 $\\frac{60 \\times 2}{40} = 3\\ \\mathrm{m/s}$ 向相反方向运动。轻的那个运动得快。

> **注意。** 速度之比等于质量的**反比**：轻的物体速度大，$\\frac{m_2v_1}{m_1}$ 把比例弄反了。`,
  ),
  generate(rng) {
    const skaters = rng.cycle([true, false, true]);
    const [m1, m2] = skaters
      ? rng.pick([
          [60, 40],
          [80, 50],
          [75, 60],
          [50, 40],
          [90, 60],
          [70, 35],
        ] as const)
      : rng.pick([
          [2, 1],
          [3, 2],
          [4, 1],
          ["1.5", "0.5"],
          [3, 1],
        ] as const);
    const M1 = n(m1);
    const M2 = n(m2);
    const v1 = n(skaters ? rng.pick(["1.5", 2, "2.5", 3]) : rng.pick([1, 2, 3, "0.5"]));
    const v2 = M1.mul(v1).div(M2);
    return quantityProblem({
      prompt: skaters
        ? t(
            `Two ice skaters, of masses $${qty(M1, "kg")}$ and $${qty(M2, "kg")}$, stand still facing each other and push apart. The $${qty(M1, "kg")}$ skater moves off at $${qty(v1, "m/s")}$. Ignoring friction, how fast does the other skater move?`,
            `质量分别为 $${qty(M1, "kg")}$ 和 $${qty(M2, "kg")}$ 的两名滑冰者面对面静止站立，然后互相推开。$${qty(M1, "kg")}$ 的滑冰者以 $${qty(v1, "m/s")}$ 的速度离开。不计摩擦，另一名滑冰者的速度是多大？`,
          )
        : t(
            `Two trolleys, of masses $${qty(M1, "kg")}$ and $${qty(M2, "kg")}$, rest on a level frictionless track with a compressed spring between them. When the spring is released, the $${qty(M1, "kg")}$ trolley moves off at $${qty(v1, "m/s")}$. How fast does the other trolley move?`,
            `质量分别为 $${qty(M1, "kg")}$ 和 $${qty(M2, "kg")}$ 的两辆小车静止在水平光滑的轨道上，中间夹着一根被压缩的弹簧。释放弹簧后，$${qty(M1, "kg")}$ 的小车以 $${qty(v1, "m/s")}$ 的速度离开。另一辆小车的速度是多大？`,
          ),
      answer: v2,
      unit: "m/s",
      mistakes: [
        {
          value: M2.mul(v1).div(M1),
          why: t(
            "The lighter body moves faster: $m_1v_1 = m_2v_2$ gives $v_2 = \\frac{m_1v_1}{m_2}$.",
            "轻的物体速度大：由 $m_1v_1 = m_2v_2$ 得 $v_2 = \\frac{m_1v_1}{m_2}$。",
          ),
        },
        {
          value: v1,
          why: t("The speeds are equal only for equal masses. The momenta are equal.", "只有质量相等时速度才相等。相等的是动量。"),
        },
      ],
      solution: t(
        `Both start at rest, so the total momentum is zero before and after: the two momenta are equal and opposite.

$$m_1v_1 = m_2v_2, \\qquad v_2 = \\frac{m_1v_1}{m_2} = \\frac{${show(M1)} \\times ${show(v1)}}{${show(M2)}} ${approx(v2)} ${qty(v2, "m/s")},$$

in the opposite direction.

**Check.** $${show(M2)} \\times ${show(v2)} ${approx(M1.mul(v1))} ${show(M1.mul(v1))}\\ \\mathrm{kg \\cdot m/s} = ${show(M1)} \\times ${show(v1)}$, and the lighter body moves faster. ✓`,
        `两者开始时都静止，碰撞前后总动量都为零：两个动量大小相等、方向相反。

$$m_1v_1 = m_2v_2, \\qquad v_2 = \\frac{m_1v_1}{m_2} = \\frac{${show(M1)} \\times ${show(v1)}}{${show(M2)}} ${approx(v2)} ${qty(v2, "m/s")},$$

方向相反。

**检验。** $${show(M2)} \\times ${show(v2)} ${approx(M1.mul(v1))} ${show(M1.mul(v1))}\\ \\mathrm{kg \\cdot m/s} = ${show(M1)} \\times ${show(v1)}$，而且轻的物体速度大。✓`,
      ),
    });
  },
};

const splitKp: KnowledgePointDef = {
  id: "a-moving-body-that-splits",
  title: t("A moving body that splits in two", "运动物体分裂成两块"),
  explanation: t(
    `When a moving body breaks into two pieces, as a firework shell bursting or a rocket dropping a stage, the total momentum after equals the body's momentum before:

$$Mu = m_1v_1 + m_2v_2, \\qquad M = m_1 + m_2.$$

A $3\\ \\mathrm{kg}$ shell moving at $20\\ \\mathrm{m/s}$ bursts into a $1\\ \\mathrm{kg}$ piece moving forwards at $50\\ \\mathrm{m/s}$ and a $2\\ \\mathrm{kg}$ piece with $v_2 = \\frac{60 - 50}{2} = 5\\ \\mathrm{m/s}$, also forwards. A negative answer means the piece moves backwards.

> **Watch out.** The total before is **not zero** here: the body was moving. Start from $Mu$, not from $0$.`,
    `运动的物体分裂成两块时，比如在空中炸开的礼花弹，或者抛掉一级的火箭，分裂后的总动量等于分裂前物体的动量：

$$Mu = m_1v_1 + m_2v_2, \\qquad M = m_1 + m_2.$$

$3\\ \\mathrm{kg}$ 的礼花弹以 $20\\ \\mathrm{m/s}$ 运动，炸成 $1\\ \\mathrm{kg}$ 和 $2\\ \\mathrm{kg}$ 的两块，前者以 $50\\ \\mathrm{m/s}$ 向前运动，后者 $v_2 = \\frac{60 - 50}{2} = 5\\ \\mathrm{m/s}$，也向前。结果为负，表示这一块向后运动。

> **注意。** 这里分裂前的总动量**不是零**：物体原来在运动。要从 $Mu$ 出发，而不是从 $0$ 出发。`,
  ),
  generate(rng) {
    const [m1, m2, u, v1] = rng.cycle([
      [1, 2, 20, 50],
      [2, 3, 10, 30],
      [1, 1, 15, 40],
      [2, 2, 12, 30],
      [1, 3, 8, 40],
      [3, 1, 10, 6],
      [1, 2, 30, 60],
      [2, 1, 20, 35],
    ] as const);
    const k = rng.pick([Q.of(1, 2), Q.of(1)]);
    const [M1, M2] = [Q.of(m1).mul(k), Q.of(m2).mul(k)] as [Q, Q];
    const [U, V1] = [Q.of(u), Q.of(v1)] as [Q, Q];
    const M = M1.add(M2);
    const v2 = M.mul(U).sub(M1.mul(V1)).div(M2);
    const same = M1.eq(M2);
    return quantityProblem({
      prompt: t(
        `A firework shell of mass $${qty(M, "kg")}$ moves horizontally at $${qty(U, "m/s")}$ when it bursts into two pieces. ${same ? `One piece, of mass $${qty(M1, "kg")}$,` : `The $${qty(M1, "kg")}$ piece`} moves straight on at $${qty(V1, "m/s")}$. Taking the shell's direction as positive, what is the velocity of the ${same ? "other piece" : `$${qty(M2, "kg")}$ piece`}?`,
        `质量为 $${qty(M, "kg")}$ 的礼花弹以 $${qty(U, "m/s")}$ 的速度水平运动时炸成两块。${same ? `两块质量都是 $${qty(M1, "kg")}$，其中一块` : `$${qty(M1, "kg")}$ 的一块`}以 $${qty(V1, "m/s")}$ 的速度沿原方向运动。以礼花弹原来的运动方向为正，${same ? "另一块" : `$${qty(M2, "kg")}$ 的另一块`}的速度是多少？`,
      ),
      answer: v2,
      unit: "m/s",
      mistakes: [
        {
          value: M1.mul(V1).div(M2).neg(),
          why: t("The shell was moving: the total momentum before is $Mu$, not zero.", "礼花弹原来在运动：分裂前的总动量是 $Mu$，不是零。"),
        },
        {
          value: M.mul(U).add(M1.mul(V1)).div(M2),
          why: t(
            "Subtract the first piece's momentum from the total: $m_2v_2 = Mu - m_1v_1$.",
            "要从总动量中减去第一块的动量：$m_2v_2 = Mu - m_1v_1$。",
          ),
        },
      ],
      solution: t(
        `No outside force acts in the horizontal direction during the burst, so the total momentum is the shell's momentum before, $Mu = ${show(M)} \\times ${show(U)} = ${qty(M.mul(U), p)}$:

$$m_2v_2 = Mu - m_1v_1 = ${show(M.mul(U))} - ${show(M1)} \\times ${show(V1)}, \\qquad v_2 = \\frac{${show(M.mul(U).sub(M1.mul(V1)))}}{${show(M2)}} ${approx(v2)} ${qty(v2, "m/s")}${v2.sign() < 0 ? ", that is backwards" : v2.isZero() ? ": it stops" : ", forwards"}.$$

**Check.** $${show(M1)} \\times ${show(V1)} + ${show(M2)} \\times ${paren(v2)} = ${show(M1.mul(V1).add(M2.mul(v2)))}\\ \\mathrm{kg \\cdot m/s}$, the momentum before. ✓`,
        `爆炸过程中水平方向没有外力，总动量等于爆炸前礼花弹的动量 $Mu = ${show(M)} \\times ${show(U)} = ${qty(M.mul(U), p)}$：

$$m_2v_2 = Mu - m_1v_1 = ${show(M.mul(U))} - ${show(M1)} \\times ${show(V1)}, \\qquad v_2 = \\frac{${show(M.mul(U).sub(M1.mul(V1)))}}{${show(M2)}} ${approx(v2)} ${qty(v2, "m/s")}${v2.sign() < 0 ? "\\text{，即向后}" : v2.isZero() ? "\\text{：它停住}" : "\\text{，向前}"}.$$

**检验。** $${show(M1)} \\times ${show(V1)} + ${show(M2)} \\times ${paren(v2)} = ${show(M1.mul(V1).add(M2.mul(v2)))}\\ \\mathrm{kg \\cdot m/s}$，正是爆炸前的动量。✓`,
      ),
    });
  },
};

/** explosionsAndRecoil teaches conservation of momentum when bodies are pushed apart. */
export const explosionsAndRecoil: TopicDef = {
  id: "explosions-and-recoil",
  title: t("Explosions and Recoil", "爆炸和反冲"),
  summary: t(
    "Use conservation of momentum for the recoil of a gun, bodies pushed apart from rest, and a moving body that splits in two.",
    "用动量守恒定律求枪炮的反冲速度、从静止被推开的物体的速度，以及运动物体分裂后的速度。",
  ),
  strand: "mechanics",
  prerequisites: ["conservation-of-momentum"],
  encompasses: [],
  intro: t(
    `A rifle kicks back against the shoulder; a skater who throws a heavy ball rolls backwards; a rocket rises by throwing gas downwards. In each, bodies are pushed **apart** by forces between them, and conservation of momentum says how they move.

If the bodies start at rest, the total momentum is zero before and must be zero after: the pieces move off in opposite directions with **equal and opposite momenta**, the lighter one faster. This is **recoil**. If the body was already moving, as a firework shell that bursts in flight, the total momentum after equals its momentum before.

Explosions release kinetic energy, from chemical energy or a spring, so kinetic energy is not conserved; momentum always is.

In this lesson we find the recoil of guns, the speeds of bodies pushed apart, and the velocities of the pieces of a moving body that splits.`,
    `开枪时步枪向后撞击肩膀；滑冰者扔出重球后会向后滑；火箭向下喷出燃气而上升。这些都是物体之间的相互作用力把物体**推开**，动量守恒定律说明它们如何运动。

如果物体开始时静止，总动量开始为零，之后也必须为零：各部分以**大小相等、方向相反的动量**向相反方向运动，轻的速度大。这就是**反冲**。如果物体原来就在运动，比如在空中炸开的礼花弹，分裂后的总动量等于它原来的动量。

爆炸会释放动能（来自化学能或弹簧），所以动能不守恒；动量则始终守恒。

这节课求枪炮的反冲速度、互相推开的物体的速度，以及运动物体分裂后各部分的速度。`,
  ),
  knowledgePoints: [recoilKp, pushApartKp, splitKp],
};
