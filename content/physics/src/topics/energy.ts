import type { KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, decimal, qty, quantityProblem, show } from "@ga/subject-physics";

const g = Q.parse("9.8");
const half = Q.of(1, 2);
const deg = (a: number) => (a * Math.PI) / 180;
const n = (x: number | string) => Q.parse(String(x));
const root = (q: Q) => decimal(Math.sqrt(q.toNumber()));

// Work done by a force

const pushes = [
  { en: "A shopper pushes a trolley", zh: "一名顾客推着购物车", forces: [20, 25, 30, 40, 50], distances: [5, 8, 10, 12, 15, 20] },
  { en: "A horse pulls a cart", zh: "一匹马拉着车", forces: [200, 300, 400, 500, 600], distances: [20, 50, 100, 150, 200] },
  {
    en: "A crane lifts a load straight up",
    zh: "起重机把货物竖直向上吊起",
    forces: [2000, 5000, 8000, 12000],
    distances: [3, 5, 8, 10, 12],
  },
  { en: "A tractor drags a log", zh: "一台拖拉机拖着一根圆木", forces: [1500, 2000, 2500, 3000], distances: [10, 20, 40, 50, 80] },
] as const;

const workAlong: KnowledgePointDef = {
  id: "work-along-the-motion",
  title: t("Work done by a force along the motion", "力沿运动方向做的功"),
  explanation: t(
    `A force does **work** on a body when the body moves along the direction of the force. For a constant force $F$ along a displacement $s$,

$$W = Fs.$$

Work is measured in **joules**: $1\\ \\mathrm{J} = 1\\ \\mathrm{N \\cdot m}$, the work a force of $1\\ \\mathrm{N}$ does over $1\\ \\mathrm{m}$. Pushing a trolley with $30\\ \\mathrm{N}$ for $10\\ \\mathrm{m}$ does $300\\ \\mathrm{J}$ of work.

> **Watch out.** Work needs both a force and a displacement along it: holding a heavy bag still does no work on it, however tiring. And a force already in newtons is not multiplied by $g$ again.`,
    `物体在力的方向上移动时，力对物体做了**功**。恒力 $F$ 沿位移 $s$ 的方向时，

$$W = Fs.$$

功的单位是**焦耳**：$1\\ \\mathrm{J} = 1\\ \\mathrm{N \\cdot m}$，即 $1\\ \\mathrm{N}$ 的力在 $1\\ \\mathrm{m}$ 的距离上做的功。用 $30\\ \\mathrm{N}$ 的力推购物车前进 $10\\ \\mathrm{m}$，做功 $300\\ \\mathrm{J}$。

> **注意。** 做功既要有力，又要在力的方向上有位移：提着重包站着不动，再累也没有对包做功。已经以牛顿为单位的力，不要再乘以 $g$。`,
  ),
  generate(rng) {
    const scene = rng.pick(pushes);
    const F = n(rng.cycle(scene.forces));
    const s = n(rng.pick(scene.distances));
    const W = F.mul(s);
    return quantityProblem({
      prompt: t(
        `${scene.en} with a constant force of $${qty(F, "N")}$ in the direction it moves, over a distance of $${qty(s, "m")}$. How much work does the force do?`,
        `${scene.zh}，施加的恒力为 $${qty(F, "N")}$，方向与运动方向相同，移动的距离为 $${qty(s, "m")}$。这个力做了多少功？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        { value: F.div(s), why: t("Work is force **times** distance: $W = Fs$.", "功等于力**乘以**距离：$W = Fs$。") },
        { value: W.mul(g), why: t("The force is already in newtons: do not multiply by $g$.", "力已经以牛顿为单位：不要再乘以 $g$。") },
      ],
      solution: t(
        `The force acts along the displacement, so the work is force times distance:

$$W = Fs = ${show(F)} \\times ${show(s)} = ${qty(W, "J")}.$$

**Check.** $\\frac{${show(W)}\\ \\mathrm{J}}{${show(s)}\\ \\mathrm{m}} = ${show(F)}\\ \\mathrm{N}$, the force given. ✓`,
        `力沿位移方向，所以功等于力乘以距离：

$$W = Fs = ${show(F)} \\times ${show(s)} = ${qty(W, "J")}.$$

**检验。** $\\frac{${show(W)}\\ \\mathrm{J}}{${show(s)}\\ \\mathrm{m}} = ${show(F)}\\ \\mathrm{N}$，正是已知的力。✓`,
      ),
    });
  },
};

const pulls = [
  {
    en: "A traveller pulls a suitcase along level ground by its handle",
    zh: "一名旅客拉着拉杆箱在水平地面上前进",
    what: "handle",
    whatZh: "拉杆",
    forces: [20, 25, 30, 40],
  },
  {
    en: "A sledge is pulled across level snow by a rope",
    zh: "用绳子拉着雪橇在水平雪地上前进",
    what: "rope",
    whatZh: "绳子",
    forces: [40, 50, 60, 80, 100],
  },
  {
    en: "A boat is towed along a straight canal by a rope from the bank",
    zh: "从岸上用绳子拉着小船沿笔直的运河前进",
    what: "rope",
    whatZh: "绳子",
    forces: [100, 150, 200, 250],
  },
] as const;

const workAngle: KnowledgePointDef = {
  id: "work-at-an-angle",
  title: t("Work done by a force at an angle", "力与位移成一定角度时的功"),
  explanation: t(
    `When a force $F$ is at an angle $\\theta$ to the displacement $s$, only its component along the displacement, $F\\cos\\theta$, does work:

$$W = Fs\\cos\\theta.$$

A rope pulling a sledge with $50\\ \\mathrm{N}$ at $30^{\\circ}$ above the ground over $20\\ \\mathrm{m}$ does $50 \\times 20 \\times \\cos 30^{\\circ} \\approx 866\\ \\mathrm{J}$ of work. The component $F\\sin\\theta$, at right angles to the motion, does none.

> **Watch out.** Use $\\cos\\theta$ when the angle is measured from the direction of motion. $Fs$ alone overstates the work, and $Fs\\sin\\theta$ uses the component that does no work.`,
    `力 $F$ 与位移 $s$ 成 $\\theta$ 角时，只有沿位移方向的分力 $F\\cos\\theta$ 做功：

$$W = Fs\\cos\\theta.$$

绳子以 $50\\ \\mathrm{N}$ 的力、与地面成 $30^{\\circ}$ 角拉雪橇前进 $20\\ \\mathrm{m}$，做功 $50 \\times 20 \\times \\cos 30^{\\circ} \\approx 866\\ \\mathrm{J}$。与运动方向垂直的分力 $F\\sin\\theta$ 不做功。

> **注意。** 角从运动方向量起时用 $\\cos\\theta$。只算 $Fs$ 会高估功，$Fs\\sin\\theta$ 用的是不做功的那个分力。`,
  ),
  generate(rng) {
    const scene = rng.pick(pulls);
    const angle = rng.cycle([20, 25, 30, 35, 40, 45, 50, 60]);
    const F = n(rng.pick(scene.forces));
    const s = n(rng.pick([10, 15, 20, 25, 40, 50]));
    const cos = decimal(Math.cos(deg(angle)));
    const W = F.mul(s).mul(cos);
    return quantityProblem({
      prompt: t(
        `${scene.en} for $${qty(s, "m")}$. The ${scene.what} pulls with a force of $${qty(F, "N")}$ at $${angle}^{\\circ}$ above the horizontal. How much work does this force do?`,
        `${scene.zh} $${qty(s, "m")}$。${scene.whatZh}的拉力为 $${qty(F, "N")}$，方向与水平方向成 $${angle}^{\\circ}$ 斜向上。这个拉力做了多少功？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        {
          value: F.mul(s),
          why: t("Only the component along the motion, $F\\cos\\theta$, does work.", "只有沿运动方向的分力 $F\\cos\\theta$ 做功。"),
        },
        {
          value: F.mul(s).mul(decimal(Math.sin(deg(angle)))),
          why: t(
            "The angle is measured from the direction of motion, so use $\\cos\\theta$, not $\\sin\\theta$.",
            "角从运动方向量起，所以用 $\\cos\\theta$，而不是 $\\sin\\theta$。",
          ),
        },
      ],
      solution: t(
        `The force is at $${angle}^{\\circ}$ to the displacement, so only its component $F\\cos ${angle}^{\\circ}$ along the ground does work:

$$W = Fs\\cos\\theta = ${show(F)} \\times ${show(s)} \\times \\cos ${angle}^{\\circ} \\approx ${qty(W, "J")}.$$

**Check.** The work is less than $Fs = ${show(F.mul(s))}\\ \\mathrm{J}$, as it must be for a force pulling partly upwards. ✓`,
        `力与位移成 $${angle}^{\\circ}$ 角，只有沿地面的分力 $F\\cos ${angle}^{\\circ}$ 做功：

$$W = Fs\\cos\\theta = ${show(F)} \\times ${show(s)} \\times \\cos ${angle}^{\\circ} \\approx ${qty(W, "J")}.$$

**检验。** 功小于 $Fs = ${show(F.mul(s))}\\ \\mathrm{J}$；拉力有一部分向上，理应如此。✓`,
      ),
    });
  },
};

type Sign = "positive" | "zero" | "negative";

const signCases: readonly { en: string; zh: string; sign: Sign; whyEn: string; whyZh: string }[] = [
  {
    en: "the friction of the floor on a box sliding across it",
    zh: "地面对在其上滑动的箱子的摩擦力",
    sign: "negative",
    whyEn: "Friction points against the sliding",
    whyZh: "摩擦力与滑动方向相反",
  },
  {
    en: "the weight of a box carried across a room at a constant height",
    zh: "被水平端着、在同一高度穿过房间的箱子所受的重力",
    sign: "zero",
    whyEn: "The weight points down and the box moves sideways, at right angles to it",
    whyZh: "重力竖直向下，箱子水平移动，两者垂直",
  },
  {
    en: "the normal force of the floor on a box sliding across it",
    zh: "地面对在其上滑动的箱子的支持力",
    sign: "zero",
    whyEn: "The normal force points up and the box moves along the floor, at right angles to it",
    whyZh: "支持力竖直向上，箱子沿地面移动，两者垂直",
  },
  {
    en: "the pull of a rope on a sledge it drags forwards",
    zh: "绳子对被它向前拖动的雪橇的拉力",
    sign: "positive",
    whyEn: "The pull points forwards, the way the sledge moves",
    whyZh: "拉力向前，与雪橇运动方向相同",
  },
  {
    en: "the weight of an apple falling from a tree",
    zh: "从树上落下的苹果所受的重力",
    sign: "positive",
    whyEn: "The weight points down, the way the apple moves",
    whyZh: "重力竖直向下，与苹果运动方向相同",
  },
  {
    en: "the weight of a ball on its way up after being thrown upwards",
    zh: "被竖直上抛的球在上升过程中所受的重力",
    sign: "negative",
    whyEn: "The weight points down while the ball moves up",
    whyZh: "重力向下，球却向上运动",
  },
  {
    en: "the braking force on a car as it slows down",
    zh: "汽车减速时受到的制动力",
    sign: "negative",
    whyEn: "The braking force points against the motion",
    whyZh: "制动力与运动方向相反",
  },
  {
    en: "the pull of the string on a stone whirled in a horizontal circle at a steady speed",
    zh: "在水平面内做匀速圆周运动的石块所受的绳子拉力",
    sign: "zero",
    whyEn: "The string pulls towards the centre, always at right angles to the motion along the circle",
    whyZh: "拉力指向圆心，始终与沿圆周的运动方向垂直",
  },
  {
    en: "the upward force of a hand lifting a bag onto a table",
    zh: "手把包提到桌上时对包施加的向上的力",
    sign: "positive",
    whyEn: "The force points up, the way the bag moves",
    whyZh: "力向上，与包的运动方向相同",
  },
  {
    en: "the air resistance on a falling skydiver",
    zh: "下落的跳伞运动员所受的空气阻力",
    sign: "negative",
    whyEn: "Air resistance points up while the skydiver moves down",
    whyZh: "空气阻力向上，运动员却向下运动",
  },
  {
    en: "the push of a rocket's engine on the rocket as it rises",
    zh: "火箭上升时发动机对火箭的推力",
    sign: "positive",
    whyEn: "The push points up, the way the rocket moves",
    whyZh: "推力向上，与火箭运动方向相同",
  },
  {
    en: "the upward force of a hand holding a bag still",
    zh: "手提着包静止不动时对包施加的向上的力",
    sign: "zero",
    whyEn: "The bag does not move, so there is no displacement",
    whyZh: "包没有移动，没有位移",
  },
];

const signWords: Record<Sign, { en: string; zh: string; why: { en: string; zh: string } }> = {
  positive: {
    en: "Positive",
    zh: "正功",
    why: {
      en: "Work is positive only when the force has a component along the displacement.",
      zh: "只有力在位移方向上有分量时，功才为正。",
    },
  },
  zero: {
    en: "Zero",
    zh: "零",
    why: {
      en: "Work is zero only when the force is at right angles to the displacement, or nothing moves.",
      zh: "只有力与位移垂直，或者物体没有移动时，功才为零。",
    },
  },
  negative: {
    en: "Negative",
    zh: "负功",
    why: {
      en: "Work is negative only when the force has a component against the displacement.",
      zh: "只有力有与位移方向相反的分量时，功才为负。",
    },
  },
};

const signOfWork: KnowledgePointDef = {
  id: "positive-negative-and-zero-work",
  title: t("Positive, negative and zero work", "正功、负功和零功"),
  explanation: t(
    `The sign of the work $W = Fs\\cos\\theta$ follows the angle between the force and the displacement:

- **positive** when the force has a component along the motion ($\\theta < 90^{\\circ}$), as the pull on a sledge;
- **zero** when the force is at right angles to the motion ($\\theta = 90^{\\circ}$), as the weight of a box carried at a constant height, or when nothing moves;
- **negative** when the force has a component against the motion ($\\theta > 90^{\\circ}$), as friction or brakes.

A force doing negative work takes energy from the body: we also say the body does work **against** it.

> **Watch out.** A large force does no work at all if it is at right angles to the motion: the weight of a trolley pushed along a level floor does none.`,
    `功 $W = Fs\\cos\\theta$ 的正负取决于力与位移的夹角：

- 力在运动方向上有分量（$\\theta < 90^{\\circ}$）时为**正**，如拉雪橇的力；
- 力与运动方向垂直（$\\theta = 90^{\\circ}$）时为**零**，如水平端着的箱子所受的重力；物体不动时也为零；
- 力有与运动方向相反的分量（$\\theta > 90^{\\circ}$）时为**负**，如摩擦力、制动力。

力做负功时，物体的能量减少，也说物体**克服**这个力做功。

> **注意。** 再大的力，只要与运动方向垂直，就不做功：在水平地面上推动小车时，小车所受的重力不做功。`,
  ),
  generate(rng) {
    const c = rng.cycle(signCases);
    const still = c.en.includes("still");
    const order: Sign[] = ["positive", "zero", "negative"];
    const texts = order.map((s) => t(signWords[s].en, signWords[s].zh));
    const option = (s: Sign) => texts[order.indexOf(s)]!;
    return choiceProblem(rng, {
      prompt: t(`Is the work done by ${c.en} positive, zero or negative?`, `${c.zh}做正功、负功，还是不做功？`),
      correct: option(c.sign),
      wrong: order.filter((s) => s !== c.sign).map((s) => ({ text: option(s), why: t(signWords[s].why.en, signWords[s].why.zh) })),
      order: order.map(option),
      solution: t(
        `${c.whyEn}.

So the work done is **${signWords[c.sign].en.toLowerCase()}**.

**Check.** ${still ? "In $W = Fs\\cos\\theta$ the displacement $s$ is zero, so $W = 0$" : `In $W = Fs\\cos\\theta$ the angle here is ${c.sign === "positive" ? "less than" : c.sign === "zero" ? "equal to" : "more than"} $90^{\\circ}$, so $\\cos\\theta$ is ${c.sign === "positive" ? "positive" : c.sign === "zero" ? "zero" : "negative"}`}. ✓`,
        `${c.whyZh}。

所以这个力${c.sign === "positive" ? "做**正功**" : c.sign === "zero" ? "**不做功**" : "做**负功**"}。

**检验。** ${still ? "在 $W = Fs\\cos\\theta$ 中位移 $s$ 为零，所以 $W = 0$" : `在 $W = Fs\\cos\\theta$ 中，这里的夹角${c.sign === "positive" ? "小于" : c.sign === "zero" ? "等于" : "大于"} $90^{\\circ}$，$\\cos\\theta$ ${c.sign === "positive" ? "为正" : c.sign === "zero" ? "为零" : "为负"}`}。✓`,
      ),
    });
  },
};

/** workDoneByAForce teaches the work a constant force does, along the motion or at an angle to it, and its sign. */
export const workDoneByAForce: TopicDef = {
  id: "work-done-by-a-force",
  title: t("Work Done by a Force", "功"),
  summary: t(
    "Find the work a constant force does along the motion and at an angle to it, and tell when work is positive, zero or negative.",
    "求恒力沿运动方向和与运动方向成一定角度时做的功，判断功的正负。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-second-law"],
  encompasses: [],
  intro: t(
    `In everyday speech, holding a heavy suitcase is hard work. In physics it is no work at all: **work** is done only when a force moves something along its own direction. Push a trolley across a shop, lift a box onto a shelf, drag a sledge through snow: in each a force acts and the body moves, and energy passes from whatever pushes to whatever is pushed.

Work is the measure of that energy passed on. For a constant force,

$$W = Fs\\cos\\theta,$$

where $\\theta$ is the angle between the force and the displacement. It is measured in joules, $\\mathrm{J}$, and it is a scalar: it has a sign but no direction.

In this lesson we find the work done by a force along the motion and at an angle to it, and tell when it is positive, zero or negative.`,
    `在日常说法里，提着重箱子站着是件累活；在物理学里，它却根本没有做功：只有力使物体沿力的方向移动时，力才**做功**。推着购物车穿过商店、把箱子搬上架子、在雪地里拖雪橇，都是力作用在物体上、物体移动了，能量从施力的一方传给了受力的一方。

功就是传递的这份能量的量度。对于恒力，

$$W = Fs\\cos\\theta,$$

其中 $\\theta$ 是力与位移的夹角。功的单位是焦耳 $\\mathrm{J}$；功是标量，有正负，没有方向。

这节课求力沿运动方向和与运动方向成一定角度时做的功，并判断功的正负。`,
  ),
  knowledgePoints: [workAlong, workAngle, signOfWork],
};

// Kinetic energy

const movers = [
  { en: "a car", zh: "汽车", masses: [900, 1000, 1200, 1500], speeds: [10, 15, 20, 25, 30] },
  { en: "a sprinter", zh: "短跑运动员", masses: [55, 60, 70, 80], speeds: [6, 8, 9, 10] },
  { en: "a football", zh: "足球", masses: ["0.43", "0.45"], speeds: [10, 15, 20, 25, 30] },
  { en: "a lorry", zh: "货车", masses: [8000, 10000, 12000], speeds: [10, 15, 20, 25] },
  { en: "a cyclist and bicycle together", zh: "骑车人和自行车", masses: [70, 80, 90], speeds: [4, 5, 6, 8, 10] },
] as const;

const kineticEnergyKp: KnowledgePointDef = {
  id: "kinetic-energy-of-a-moving-body",
  title: t("Kinetic energy from mass and speed", "由质量和速度求动能"),
  explanation: t(
    `A moving body has **kinetic energy**, the energy of its motion:

$$E_{\\text{k}} = \\tfrac{1}{2}mv^{2},$$

with $m$ in kilograms and $v$ in metres per second giving joules. A car of $1000\\ \\mathrm{kg}$ at $20\\ \\mathrm{m/s}$ has $\\frac{1}{2} \\times 1000 \\times 20^{2} = 200\\,000\\ \\mathrm{J}$, or $200\\ \\mathrm{kJ}$.

> **Watch out.** Only the speed is squared, and the product is halved: $mv^{2}$ is twice too large, and $\\frac{1}{2}mv$ forgets the square. Kinetic energy is never negative, whichever way the body moves.`,
    `运动的物体具有**动能**，即由于运动而具有的能量：

$$E_{\\text{k}} = \\tfrac{1}{2}mv^{2},$$

$m$ 以千克、$v$ 以米每秒为单位时，动能的单位是焦耳。质量为 $1000\\ \\mathrm{kg}$、速度为 $20\\ \\mathrm{m/s}$ 的汽车，动能为 $\\frac{1}{2} \\times 1000 \\times 20^{2} = 200\\,000\\ \\mathrm{J}$，即 $200\\ \\mathrm{kJ}$。

> **注意。** 只有速度要平方，乘积还要除以 $2$：$mv^{2}$ 大了一倍，$\\frac{1}{2}mv$ 忘了平方。无论物体朝哪个方向运动，动能都不会是负的。`,
  ),
  generate(rng) {
    const body = rng.pick(movers);
    const m = n(rng.pick<number | string>(body.masses));
    const v = n(rng.cycle(body.speeds));
    const E = half.mul(m).mul(v.pow(2));
    return quantityProblem({
      prompt: t(
        `What is the kinetic energy of ${body.en} of mass $${qty(m, "kg")}$ moving at $${qty(v, "m/s")}$?`,
        `质量为 $${qty(m, "kg")}$ 的${body.zh}以 $${qty(v, "m/s")}$ 的速度运动，它的动能是多少？`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        {
          value: m.mul(v.pow(2)),
          why: t("Halve the product: $E_{\\text{k}} = \\frac{1}{2}mv^{2}$.", "乘积要除以 $2$：$E_{\\text{k}} = \\frac{1}{2}mv^{2}$。"),
        },
        {
          value: half.mul(m).mul(v),
          why: t("Square the speed: $E_{\\text{k}} = \\frac{1}{2}mv^{2}$.", "速度要平方：$E_{\\text{k}} = \\frac{1}{2}mv^{2}$。"),
        },
      ],
      solution: t(
        `Put the mass and the speed into the formula, squaring only the speed:

$$E_{\\text{k}} = \\tfrac{1}{2}mv^{2} = \\tfrac{1}{2} \\times ${show(m)} \\times ${show(v)}^{2} ${approx(E)} ${qty(E, "J")}.$$

**Check.** Working backwards, $v = \\sqrt{\\frac{2E_{\\text{k}}}{m}} = \\sqrt{\\frac{2 \\times ${show(E)}}{${show(m)}}} = ${show(v)}\\ \\mathrm{m/s}$, the speed given. ✓`,
        `把质量和速度代入公式，只有速度平方：

$$E_{\\text{k}} = \\tfrac{1}{2}mv^{2} = \\tfrac{1}{2} \\times ${show(m)} \\times ${show(v)}^{2} ${approx(E)} ${qty(E, "J")}.$$

**检验。** 反过来算，$v = \\sqrt{\\frac{2E_{\\text{k}}}{m}} = \\sqrt{\\frac{2 \\times ${show(E)}}{${show(m)}}} = ${show(v)}\\ \\mathrm{m/s}$，正是已知的速度。✓`,
      ),
    });
  },
};

const speedFromEnergy: KnowledgePointDef = {
  id: "speed-from-kinetic-energy",
  title: t("Speed from kinetic energy", "由动能求速度"),
  explanation: t(
    `Rearranging $E_{\\text{k}} = \\frac{1}{2}mv^{2}$ for the speed gives

$$v = \\sqrt{\\frac{2E_{\\text{k}}}{m}}.$$

A ball of $0.5\\ \\mathrm{kg}$ with $25\\ \\mathrm{J}$ of kinetic energy moves at $\\sqrt{\\frac{2 \\times 25}{0.5}} = \\sqrt{100} = 10\\ \\mathrm{m/s}$.

> **Watch out.** $\\frac{2E_{\\text{k}}}{m}$ is $v^{2}$, not $v$: take its square root. And keep the $2$: $\\sqrt{E_{\\text{k}}/m}$ is too small.`,
    `把 $E_{\\text{k}} = \\frac{1}{2}mv^{2}$ 变形求速度：

$$v = \\sqrt{\\frac{2E_{\\text{k}}}{m}}.$$

质量为 $0.5\\ \\mathrm{kg}$、动能为 $25\\ \\mathrm{J}$ 的球，速度为 $\\sqrt{\\frac{2 \\times 25}{0.5}} = \\sqrt{100} = 10\\ \\mathrm{m/s}$。

> **注意。** $\\frac{2E_{\\text{k}}}{m}$ 是 $v^{2}$，不是 $v$：还要开平方。也不要漏掉 $2$：$\\sqrt{E_{\\text{k}}/m}$ 偏小。`,
  ),
  generate(rng) {
    const body = rng.pick(movers);
    const m = n(rng.pick<number | string>(body.masses));
    const v = n(rng.cycle(body.speeds));
    const E = half.mul(m).mul(v.pow(2));
    const name = body.en.charAt(0).toUpperCase() + body.en.slice(1);
    return quantityProblem({
      prompt: t(
        `${name} of mass $${qty(m, "kg")}$ has $${qty(E, "J")}$ of kinetic energy. How fast is it moving?`,
        `质量为 $${qty(m, "kg")}$ 的${body.zh}具有 $${qty(E, "J")}$ 的动能。它的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: E.mul(Q.of(2)).div(m), why: t("This is $v^{2}$. Take its square root.", "这是 $v^{2}$。还要开平方。") },
        {
          value: root(E.div(m)),
          why: t("Keep the $2$: $v = \\sqrt{2E_{\\text{k}}/m}$.", "不要漏掉 $2$：$v = \\sqrt{2E_{\\text{k}}/m}$。"),
        },
      ],
      solution: t(
        `Solve $E_{\\text{k}} = \\frac{1}{2}mv^{2}$ for $v$:

$$v = \\sqrt{\\frac{2E_{\\text{k}}}{m}} = \\sqrt{\\frac{2 \\times ${show(E)}}{${show(m)}}} = \\sqrt{${show(v.pow(2))}} = ${qty(v, "m/s")}.$$

**Check.** $\\frac{1}{2} \\times ${show(m)} \\times ${show(v)}^{2} ${approx(E)} ${show(E)}\\ \\mathrm{J}$, the energy given. ✓`,
        `由 $E_{\\text{k}} = \\frac{1}{2}mv^{2}$ 解出 $v$：

$$v = \\sqrt{\\frac{2E_{\\text{k}}}{m}} = \\sqrt{\\frac{2 \\times ${show(E)}}{${show(m)}}} = \\sqrt{${show(v.pow(2))}} = ${qty(v, "m/s")}.$$

**检验。** $\\frac{1}{2} \\times ${show(m)} \\times ${show(v)}^{2} ${approx(E)} ${show(E)}\\ \\mathrm{J}$，正是已知的动能。✓`,
      ),
    });
  },
};

const ratios = [
  { r: "2", en: "twice", zh: "2 倍" },
  { r: "3", en: "three times", zh: "3 倍" },
  { r: "0.5", en: "half", zh: "一半" },
  { r: "1.5", en: "one and a half times", zh: "1.5 倍" },
  { r: "4", en: "four times", zh: "4 倍" },
] as const;

const energyScaling: KnowledgePointDef = {
  id: "kinetic-energy-and-speed",
  title: t("How kinetic energy grows with speed", "动能随速度的变化"),
  explanation: t(
    `Because kinetic energy goes as the **square** of the speed, multiplying the speed by $k$ multiplies the kinetic energy by $k^{2}$:

$$\\frac{E_{\\text{k}2}}{E_{\\text{k}1}} = \\left(\\frac{v_2}{v_1}\\right)^{2}.$$

A car with $60\\ \\mathrm{kJ}$ at $10\\ \\mathrm{m/s}$ has $4 \\times 60 = 240\\ \\mathrm{kJ}$ at $20\\ \\mathrm{m/s}$. This is why a crash at twice the speed is so much more violent, and why stopping distances grow so fast with speed.

> **Watch out.** Doubling the speed does not double the kinetic energy: it multiplies it by four. Halving the speed leaves a quarter.`,
    `动能与速度的**平方**成正比，所以速度变为原来的 $k$ 倍，动能变为原来的 $k^{2}$ 倍：

$$\\frac{E_{\\text{k}2}}{E_{\\text{k}1}} = \\left(\\frac{v_2}{v_1}\\right)^{2}.$$

汽车以 $10\\ \\mathrm{m/s}$ 行驶时动能为 $60\\ \\mathrm{kJ}$，以 $20\\ \\mathrm{m/s}$ 行驶时动能为 $4 \\times 60 = 240\\ \\mathrm{kJ}$。所以速度加倍的碰撞要猛烈得多，刹车距离也随速度增加得很快。

> **注意。** 速度加倍，动能不是加倍，而是变为 $4$ 倍。速度减半，动能只剩四分之一。`,
  ),
  generate(rng) {
    const ratio = rng.cycle(ratios);
    const v1 = n(rng.pick([8, 10, 12, 14, 16]));
    const E1 = n(rng.pick([40, 50, 60, 75, 90, 120]));
    const k = n(ratio.r);
    const v2 = v1.mul(k);
    const E2 = E1.mul(k.pow(2));
    return quantityProblem({
      prompt: t(
        `A car moving at $${qty(v1, "m/s")}$ has $${qty(E1, "kJ")}$ of kinetic energy. What is its kinetic energy at $${qty(v2, "m/s")}$, ${ratio.en} the speed?`,
        `一辆汽车以 $${qty(v1, "m/s")}$ 的速度行驶时，动能为 $${qty(E1, "kJ")}$。速度变为原来的${/^\d/.test(ratio.zh) ? ` ${ratio.zh}` : ratio.zh}，即 $${qty(v2, "m/s")}$ 时，它的动能是多少？`,
      ),
      answer: E2,
      unit: "kJ",
      mistakes: [
        {
          value: E1.mul(k),
          why: t(
            "Kinetic energy goes as the **square** of the speed: multiply by $k^{2}$, not $k$.",
            "动能与速度的**平方**成正比：要乘以 $k^{2}$，而不是 $k$。",
          ),
        },
        {
          value: E1.div(k.pow(2)),
          why: t(
            "A faster car has more kinetic energy, not less: multiply by $(v_2/v_1)^{2}$.",
            "速度越大动能越大：要乘以 $(v_2/v_1)^{2}$。",
          ),
        },
      ],
      solution: t(
        `The mass is the same, so the kinetic energy scales with the square of the speed. The speed is multiplied by $\\frac{${show(v2)}}{${show(v1)}} = ${show(k)}$, so

$$E_{\\text{k}2} = E_{\\text{k}1}\\left(\\frac{v_2}{v_1}\\right)^{2} = ${show(E1)} \\times ${show(k)}^{2} ${approx(E2)} ${qty(E2, "kJ")}.$$

**Check.** The mass from the first speed, $m = \\frac{2E_{\\text{k}1}}{v_1^{2}}$, gives $\\frac{1}{2}mv_2^{2} ${approx(E2)} ${show(E2)}\\ \\mathrm{kJ}$ too. ✓`,
        `质量不变，所以动能与速度的平方成正比。速度变为原来的 $\\frac{${show(v2)}}{${show(v1)}} = ${show(k)}$ 倍，所以

$$E_{\\text{k}2} = E_{\\text{k}1}\\left(\\frac{v_2}{v_1}\\right)^{2} = ${show(E1)} \\times ${show(k)}^{2} ${approx(E2)} ${qty(E2, "kJ")}.$$

**检验。** 由第一个速度求出质量 $m = \\frac{2E_{\\text{k}1}}{v_1^{2}}$，再算 $\\frac{1}{2}mv_2^{2}$，同样得 $${show(E2)}\\ \\mathrm{kJ}$。✓`,
      ),
    });
  },
};

/** kineticEnergy teaches the energy of a moving body, the speed it gives, and how it grows with speed. */
export const kineticEnergy: TopicDef = {
  id: "kinetic-energy",
  title: t("Kinetic Energy", "动能"),
  summary: t(
    "Find the kinetic energy of a moving body, its speed from its kinetic energy, and how kinetic energy changes with speed.",
    "求运动物体的动能，由动能求速度，以及动能随速度的变化。",
  ),
  strand: "mechanics",
  prerequisites: ["work-done-by-a-force"],
  encompasses: [],
  intro: t(
    `A moving hammer drives a nail into wood; a moving car crumples when it hits a wall. A moving body can do work on what it hits, so it carries energy: **kinetic energy**. To bring a body of mass $m$ from rest to speed $v$, a force must do work on it, and that work is stored as

$$E_{\\text{k}} = \\tfrac{1}{2}mv^{2}.$$

Kinetic energy depends on the mass and, far more strongly, on the speed, which appears squared. It is a scalar and never negative, and like all energy it is measured in joules.

In this lesson we find kinetic energies, speeds from kinetic energies, and how kinetic energy changes when the speed does.`,
    `运动的锤子能把钉子钉进木头，运动的汽车撞到墙上会变形。运动的物体能对被撞的物体做功，所以它具有能量，即**动能**。要使质量为 $m$ 的物体从静止加速到 $v$，力必须对它做功，这份功储存为

$$E_{\\text{k}} = \\tfrac{1}{2}mv^{2}.$$

动能取决于质量，更取决于速度，因为速度是平方的。动能是标量，不会是负的；和一切能量一样，单位是焦耳。

这节课求动能，由动能求速度，并研究速度变化时动能如何变化。`,
  ),
  knowledgePoints: [kineticEnergyKp, speedFromEnergy, energyScaling],
};

// Gravitational potential energy

const lifts = [
  {
    en: "A suitcase",
    the: "the suitcase",
    zh: "手提箱",
    verbEn: "is lifted onto a luggage rack",
    verbZh: "被举到行李架上",
    masses: [8, 10, 12, 15, 18],
    heights: ["1.5", "1.8", "2", "2.2"],
  },
  {
    en: "A climber",
    the: "the climber",
    zh: "登山者",
    verbEn: "climbs a rock face",
    verbZh: "攀上一处岩壁",
    masses: [55, 60, 65, 70, 75],
    heights: [20, 35, 50, 80, 120],
  },
  {
    en: "A lift car",
    the: "the lift car",
    zh: "电梯轿厢",
    verbEn: "rises between floors",
    verbZh: "在楼层之间上升",
    masses: [600, 800, 1000, 1200],
    heights: [3, 6, 9, 12, 15, 30],
  },
  {
    en: "A bucket of water",
    the: "the bucket",
    zh: "一桶水",
    verbEn: "is hauled up a well",
    verbZh: "从井里被提上来",
    masses: [8, 10, 12, 15],
    heights: [5, 6, 8, 10, 12],
  },
] as const;

const gainedEnergy: KnowledgePointDef = {
  id: "potential-energy-gained-when-lifted",
  title: t("Potential energy gained in rising", "升高时增加的重力势能"),
  explanation: t(
    `Lifting a body of mass $m$ through a height $h$ takes work against its weight $mg$, and that work is stored as **gravitational potential energy**:

$$\\Delta E_{\\text{p}} = mgh.$$

A suitcase of $10\\ \\mathrm{kg}$ lifted $2\\ \\mathrm{m}$ gains $10 \\times 9.8 \\times 2 = 196\\ \\mathrm{J}$. Coming back down, it loses the same.

> **Watch out.** Multiply by $g$: $mh$ is not an energy. The weight is $mg$, and the mass in kilograms has to become a force before it does work.`,
    `把质量为 $m$ 的物体举高 $h$，要克服重力 $mg$ 做功，这份功储存为**重力势能**：

$$\\Delta E_{\\text{p}} = mgh.$$

质量为 $10\\ \\mathrm{kg}$ 的手提箱被举高 $2\\ \\mathrm{m}$，重力势能增加 $10 \\times 9.8 \\times 2 = 196\\ \\mathrm{J}$。落回原处时，减少同样多。

> **注意。** 要乘以 $g$：$mh$ 不是能量。重力是 $mg$，以千克为单位的质量要先变成力，才谈得上做功。`,
  ),
  generate(rng) {
    const body = rng.pick(lifts);
    const m = n(rng.pick<number | string>(body.masses));
    const h = n(rng.cycle<number | string>(body.heights));
    const E = m.mul(g).mul(h);
    return quantityProblem({
      prompt: t(
        `${body.en} of mass $${qty(m, "kg")}$ ${body.verbEn}, rising $${qty(h, "m")}$. Taking $g = ${qty(g, "m/s^2")}$, by how much does the gravitational potential energy of ${body.the} increase?`,
        `质量为 $${qty(m, "kg")}$ 的${body.zh}${body.verbZh}，升高了 $${qty(h, "m")}$。取 $g = ${qty(g, "m/s^2")}$，${body.zh}的重力势能增加了多少？`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        {
          value: m.mul(h),
          why: t("Multiply by $g$ as well: $\\Delta E_{\\text{p}} = mgh$.", "还要乘以 $g$：$\\Delta E_{\\text{p}} = mgh$。"),
        },
        { value: m.mul(g), why: t("This is the weight. Multiply it by the height risen.", "这是重力。还要乘以升高的高度。") },
      ],
      solution: t(
        `The body rises $h = ${qty(h, "m")}$ against its weight $mg$, so

$$\\Delta E_{\\text{p}} = mgh = ${show(m)} \\times ${show(g)} \\times ${show(h)} ${approx(E)} ${qty(E, "J")}.$$

**Check.** The weight is $${show(m.mul(g))}\\ \\mathrm{N}$, and $${show(m.mul(g))}\\ \\mathrm{N} \\times ${show(h)}\\ \\mathrm{m} ${approx(E)} ${show(E)}\\ \\mathrm{J}$ is the work done lifting it. ✓`,
        `物体克服重力 $mg$ 升高了 $h = ${qty(h, "m")}$，所以

$$\\Delta E_{\\text{p}} = mgh = ${show(m)} \\times ${show(g)} \\times ${show(h)} ${approx(E)} ${qty(E, "J")}.$$

**检验。** 重力为 $${show(m.mul(g))}\\ \\mathrm{N}$，$${show(m.mul(g))}\\ \\mathrm{N} \\times ${show(h)}\\ \\mathrm{m} ${approx(E)} ${show(E)}\\ \\mathrm{J}$，正是举高它所做的功。✓`,
      ),
    });
  },
};

const heightFromEnergy: KnowledgePointDef = {
  id: "height-from-potential-energy",
  title: t("Height from potential energy", "由重力势能求高度"),
  explanation: t(
    `Rearranging $\\Delta E_{\\text{p}} = mgh$ gives the height risen:

$$h = \\frac{\\Delta E_{\\text{p}}}{mg}.$$

A $60\\ \\mathrm{kg}$ climber who gains $29\\,400\\ \\mathrm{J}$ has climbed $\\frac{29\\,400}{60 \\times 9.8} = 50\\ \\mathrm{m}$.

> **Watch out.** Divide by the weight $mg$, not by the mass alone: $\\frac{\\Delta E_{\\text{p}}}{m}$ is $g$ times too large.`,
    `把 $\\Delta E_{\\text{p}} = mgh$ 变形，得到升高的高度：

$$h = \\frac{\\Delta E_{\\text{p}}}{mg}.$$

质量为 $60\\ \\mathrm{kg}$ 的登山者重力势能增加了 $29\\,400\\ \\mathrm{J}$，他攀登的高度为 $\\frac{29\\,400}{60 \\times 9.8} = 50\\ \\mathrm{m}$。

> **注意。** 要除以重力 $mg$，而不是只除以质量：$\\frac{\\Delta E_{\\text{p}}}{m}$ 大了 $g$ 倍。`,
  ),
  generate(rng) {
    const body = rng.pick(lifts);
    const m = n(rng.pick<number | string>(body.masses));
    const h = n(rng.cycle<number | string>(body.heights));
    const E = m.mul(g).mul(h);
    return quantityProblem({
      prompt: t(
        `${body.en} of mass $${qty(m, "kg")}$ ${body.verbEn} and gains $${qty(E, "J")}$ of gravitational potential energy. Taking $g = ${qty(g, "m/s^2")}$, how far does ${body.the} rise?`,
        `质量为 $${qty(m, "kg")}$ 的${body.zh}${body.verbZh}，重力势能增加了 $${qty(E, "J")}$。取 $g = ${qty(g, "m/s^2")}$，${body.zh}升高了多少？`,
      ),
      answer: h,
      unit: "m",
      mistakes: [
        { value: E.div(m), why: t("Divide by the weight $mg$, not by the mass alone.", "要除以重力 $mg$，而不是只除以质量。") },
        {
          value: E.div(g),
          why: t(
            "Divide by the mass as well: $h = \\frac{\\Delta E_{\\text{p}}}{mg}$.",
            "还要除以质量：$h = \\frac{\\Delta E_{\\text{p}}}{mg}$。",
          ),
        },
      ],
      solution: t(
        `The weight is $mg = ${show(m)} \\times ${show(g)} ${approx(m.mul(g))} ${qty(m.mul(g), "N")}$, and the energy gained is the weight times the height:

$$h = \\frac{\\Delta E_{\\text{p}}}{mg} = \\frac{${show(E)}}{${show(m.mul(g))}} ${approx(h)} ${qty(h, "m")}.$$

**Check.** $${show(m)} \\times ${show(g)} \\times ${show(h)} ${approx(E)} ${show(E)}\\ \\mathrm{J}$, the energy given. ✓`,
        `重力为 $mg = ${show(m)} \\times ${show(g)} ${approx(m.mul(g))} ${qty(m.mul(g), "N")}$，增加的重力势能等于重力乘以高度：

$$h = \\frac{\\Delta E_{\\text{p}}}{mg} = \\frac{${show(E)}}{${show(m.mul(g))}} ${approx(h)} ${qty(h, "m")}.$$

**检验。** $${show(m)} \\times ${show(g)} \\times ${show(h)} ${approx(E)} ${show(E)}\\ \\mathrm{J}$，正是已知的能量。✓`,
      ),
    });
  },
};

const paths = [
  {
    en: "A hiker of mass",
    zh: "一名登山者",
    alongEn: "walks up a winding path",
    alongZh: "沿一条蜿蜒的山路向上走",
    masses: [55, 60, 70, 80],
    lengths: [1200, 1500, 2000, 2500],
    rises: [150, 200, 250, 300, 400],
  },
  {
    en: "A crate of mass",
    zh: "一个木箱",
    alongEn: "is pushed up a ramp",
    alongZh: "被推上一个斜坡",
    masses: [20, 25, 30, 40, 50],
    lengths: [4, 5, 6, 8],
    rises: ["1.2", "1.5", "2", "2.5"],
  },
  {
    en: "A cyclist and bicycle of total mass",
    zh: "骑车人和自行车",
    alongEn: "ride up a hill road",
    alongZh: "沿一段上坡路骑行",
    masses: [75, 80, 90],
    lengths: [800, 1000, 1500],
    rises: [40, 50, 60, 80],
  },
] as const;

const pathFree: KnowledgePointDef = {
  id: "potential-energy-and-the-path",
  title: t("Potential energy depends only on the height", "重力势能只与高度有关"),
  explanation: t(
    `Gravity pulls straight down, so only the **vertical** rise $h$ counts in $\\Delta E_{\\text{p}} = mgh$, not the length of the path. Climbing a hill by a long gentle path or a short steep one gains the same potential energy, if both rise the same height.

A hiker of $60\\ \\mathrm{kg}$ who walks $2\\ \\mathrm{km}$ of path and rises $200\\ \\mathrm{m}$ gains $60 \\times 9.8 \\times 200 = 117\\,600\\ \\mathrm{J}$.

> **Watch out.** Do not use the distance along the path or the ramp: $mgL$ treats a gentle slope as if it rose straight up.`,
    `重力竖直向下，所以 $\\Delta E_{\\text{p}} = mgh$ 中只算**竖直**升高的高度 $h$，与路径的长短无关。走缓而长的路或陡而短的路登上同一高度，重力势能增加得一样多。

质量为 $60\\ \\mathrm{kg}$ 的登山者沿山路走了 $2\\ \\mathrm{km}$，升高了 $200\\ \\mathrm{m}$，重力势能增加 $60 \\times 9.8 \\times 200 = 117\\,600\\ \\mathrm{J}$。

> **注意。** 不要用沿路径或斜坡的距离：$mgL$ 把缓坡当成了竖直上升。`,
  ),
  generate(rng) {
    const p = rng.pick(paths);
    const m = n(rng.pick(p.masses));
    const L = n(rng.pick(p.lengths));
    const h = n(rng.cycle<number | string>(p.rises));
    const E = m.mul(g).mul(h);
    return quantityProblem({
      prompt: t(
        `${p.en} $${qty(m, "kg")}$ ${p.alongEn} $${qty(L, "m")}$ long, rising $${qty(h, "m")}$ in height. Taking $g = ${qty(g, "m/s^2")}$, by how much does the gravitational potential energy increase?`,
        `${p.zh}${p.zh.includes("和") ? "的总质量为" : "的质量为"} $${qty(m, "kg")}$，${p.alongZh}，路长 $${qty(L, "m")}$，升高了 $${qty(h, "m")}$。取 $g = ${qty(g, "m/s^2")}$，重力势能增加了多少？`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        {
          value: m.mul(g).mul(L),
          why: t("Only the vertical rise counts, not the length of the path.", "只算竖直升高的高度，与路径长度无关。"),
        },
        {
          value: m.mul(g).mul(L.add(h)),
          why: t("Only the vertical rise counts: $\\Delta E_{\\text{p}} = mgh$.", "只算竖直升高的高度：$\\Delta E_{\\text{p}} = mgh$。"),
        },
      ],
      solution: t(
        `Gravity acts vertically, so only the rise of $${qty(h, "m")}$ matters; the $${qty(L, "m")}$ of path does not:

$$\\Delta E_{\\text{p}} = mgh = ${show(m)} \\times ${show(g)} \\times ${show(h)} ${approx(E)} ${qty(E, "J")}.$$

**Check.** Lifting straight up through $${show(h)}\\ \\mathrm{m}$ would gain the same, since the start and end heights are the same. ✓`,
        `重力竖直向下，只有升高的 $${qty(h, "m")}$ 起作用，$${qty(L, "m")}$ 的路长无关：

$$\\Delta E_{\\text{p}} = mgh = ${show(m)} \\times ${show(g)} \\times ${show(h)} ${approx(E)} ${qty(E, "J")}.$$

**检验。** 竖直举高 $${show(h)}\\ \\mathrm{m}$ 也增加同样多，因为起点和终点的高度相同。✓`,
      ),
    });
  },
};

/** gravitationalPotentialEnergy teaches the energy a body has from its height. */
export const gravitationalPotentialEnergy: TopicDef = {
  id: "gravitational-potential-energy",
  title: t("Gravitational Potential Energy", "重力势能"),
  summary: t(
    "Find the gravitational potential energy a body gains or loses, the height from the energy, and see that only the height counts.",
    "求物体增加或减少的重力势能，由能量求高度，认识重力势能只与高度有关。",
  ),
  strand: "mechanics",
  prerequisites: ["work-done-by-a-force"],
  encompasses: [],
  intro: t(
    `Water held behind a dam, a raised pile-driver, a skier at the top of a slope: each is high up, and each can do work by coming down. Energy stored by a body's height is **gravitational potential energy**. Lifting a body of mass $m$ through a height $h$ takes work against its weight $mg$, and that work is stored:

$$\\Delta E_{\\text{p}} = mgh.$$

Only changes of potential energy matter, so we measure $h$ from any convenient level, such as the ground or the bottom of a slope. And because gravity acts straight down, only the vertical height counts, not the route taken.

In this lesson we find the potential energy gained in rising, the height from the energy, and why the path does not matter.`,
    `水坝后蓄着的水、被举高的打桩锤、站在坡顶的滑雪者，都在高处，落下时都能做功。物体由于高度而具有的能量叫做**重力势能**。把质量为 $m$ 的物体举高 $h$，要克服重力 $mg$ 做功，这份功储存起来：

$$\\Delta E_{\\text{p}} = mgh.$$

有意义的只是重力势能的变化，所以 $h$ 可以从任何方便的水平面量起，比如地面或坡底。又因为重力竖直向下，只有竖直高度起作用，与所走的路径无关。

这节课求升高时增加的重力势能，由能量求高度，并说明为什么路径无关。`,
  ),
  knowledgePoints: [gainedEnergy, heightFromEnergy, pathFree],
};

// The work-energy theorem

const speedAfterWork: KnowledgePointDef = {
  id: "speed-after-a-net-force-acts",
  title: t("Speed after a net force does work", "合力做功后的速度"),
  explanation: t(
    `The **work-energy theorem** says that the work done by the net force on a body equals the change in its kinetic energy:

$$W_{\\text{net}} = \\tfrac{1}{2}mv^{2} - \\tfrac{1}{2}mu^{2}.$$

A net force $F$ along the motion over a distance $s$ does work $Fs$, so a body that starts at $u$ ends at

$$v = \\sqrt{u^{2} + \\frac{2Fs}{m}}.$$

A $2\\ \\mathrm{kg}$ trolley at $3\\ \\mathrm{m/s}$, pushed by a net $8\\ \\mathrm{N}$ over $5\\ \\mathrm{m}$, gains $40\\ \\mathrm{J}$ and ends at $\\sqrt{9 + 40} = 7\\ \\mathrm{m/s}$.

> **Watch out.** Add the work to the kinetic energy the body already has: starting from $u$, not from rest. Speeds do not add; energies do.`,
    `**动能定理**：合力对物体做的功等于物体动能的变化：

$$W_{\\text{合}} = \\tfrac{1}{2}mv^{2} - \\tfrac{1}{2}mu^{2}.$$

沿运动方向的合力 $F$ 在距离 $s$ 上做功 $Fs$，所以初速度为 $u$ 的物体，末速度为

$$v = \\sqrt{u^{2} + \\frac{2Fs}{m}}.$$

质量为 $2\\ \\mathrm{kg}$、速度为 $3\\ \\mathrm{m/s}$ 的小车，在 $8\\ \\mathrm{N}$ 的合力推动下前进 $5\\ \\mathrm{m}$，动能增加 $40\\ \\mathrm{J}$，末速度为 $\\sqrt{9 + 40} = 7\\ \\mathrm{m/s}$。

> **注意。** 功要加到物体原有的动能上：从 $u$ 开始，而不是从静止开始。速度不能直接相加，能量才能相加。`,
  ),
  generate(rng) {
    // Choose u and v whole, so that the work comes out exact: Fs = ½m(v² − u²).
    const [u, v] = rng.cycle([
      [3, 7],
      [2, 6],
      [4, 8],
      [1, 5],
      [5, 9],
      [6, 10],
      [3, 5],
      [2, 4],
    ] as const);
    const m = n(rng.pick([2, 4, 5, 10]));
    const work = half.mul(m).mul(Q.of(v * v - u * u));
    const s = n(rng.pick([2, 4, 5, 8]));
    const F = work.div(s);
    const U = Q.of(u);
    return quantityProblem({
      prompt: t(
        `A trolley of mass $${qty(m, "kg")}$ moves at $${qty(U, "m/s")}$ along a straight track. A net force of $${qty(F, "N")}$ then acts on it along its motion over $${qty(s, "m")}$. Using the work-energy theorem, what is its speed at the end?`,
        `质量为 $${qty(m, "kg")}$ 的小车以 $${qty(U, "m/s")}$ 的速度沿直轨道运动。随后，大小为 $${qty(F, "N")}$、沿运动方向的合力作用在它上面，使它前进了 $${qty(s, "m")}$。用动能定理求末速度。`,
      ),
      answer: Q.of(v),
      unit: "m/s",
      mistakes: [
        {
          value: root(work.mul(Q.of(2)).div(m)),
          why: t(
            "The trolley was already moving: add the work to its kinetic energy at $u$.",
            "小车原来就在运动：功要加到它原有的动能上。",
          ),
        },
        {
          value: U.add(root(work.mul(Q.of(2)).div(m))),
          why: t("Speeds do not add. Add the energies, then find the speed.", "速度不能直接相加。先把能量相加，再求速度。"),
        },
        { value: U.pow(2).add(work.mul(Q.of(2)).div(m)), why: t("This is $v^{2}$. Take its square root.", "这是 $v^{2}$。还要开平方。") },
      ],
      solution: t(
        `The net force does work $W = Fs = ${show(F)} \\times ${show(s)} = ${qty(work, "J")}$, which adds to the kinetic energy the trolley had, $\\frac{1}{2} \\times ${show(m)} \\times ${u}^{2} = ${qty(half.mul(m).mul(U.pow(2)), "J")}$.

$$\\tfrac{1}{2}mv^{2} = ${show(half.mul(m).mul(U.pow(2)))} + ${show(work)} = ${show(half.mul(m).mul(Q.of(v * v)))}, \\qquad v = \\sqrt{\\frac{2 \\times ${show(half.mul(m).mul(Q.of(v * v)))}}{${show(m)}}} = ${qty(Q.of(v), "m/s")}.$$

**Check.** The acceleration is $\\frac{${show(F)}}{${show(m)}} = ${show(F.div(m))}\\ \\mathrm{m/s^{2}}$, and $u^{2} + 2as = ${u * u} + 2 \\times ${show(F.div(m))} \\times ${show(s)} = ${v * v} = ${v}^{2}$. ✓`,
        `合力做功 $W = Fs = ${show(F)} \\times ${show(s)} = ${qty(work, "J")}$，加到小车原有的动能 $\\frac{1}{2} \\times ${show(m)} \\times ${u}^{2} = ${qty(half.mul(m).mul(U.pow(2)), "J")}$ 上。

$$\\tfrac{1}{2}mv^{2} = ${show(half.mul(m).mul(U.pow(2)))} + ${show(work)} = ${show(half.mul(m).mul(Q.of(v * v)))}, \\qquad v = \\sqrt{\\frac{2 \\times ${show(half.mul(m).mul(Q.of(v * v)))}}{${show(m)}}} = ${qty(Q.of(v), "m/s")}.$$

**检验。** 加速度为 $\\frac{${show(F)}}{${show(m)}} = ${show(F.div(m))}\\ \\mathrm{m/s^{2}}$，$u^{2} + 2as = ${u * u} + 2 \\times ${show(F.div(m))} \\times ${show(s)} = ${v * v} = ${v}^{2}$。✓`,
      ),
    });
  },
};

const brakingByEnergy: KnowledgePointDef = {
  id: "braking-distance-from-energy",
  title: t("Braking distance from energy", "由能量求制动距离"),
  explanation: t(
    `A braking force $F$ does negative work on a car until its kinetic energy is gone. By the work-energy theorem, $Fs = \\frac{1}{2}mv^{2}$, so the braking distance is

$$s = \\frac{mv^{2}}{2F}.$$

A $1000\\ \\mathrm{kg}$ car at $20\\ \\mathrm{m/s}$, braked by $8000\\ \\mathrm{N}$, stops in $\\frac{1000 \\times 400}{2 \\times 8000} = 25\\ \\mathrm{m}$. Twice the speed needs four times the distance.

> **Watch out.** The brakes must remove the kinetic energy $\\frac{1}{2}mv^{2}$: forgetting the $\\frac{1}{2}$ doubles the distance, and forgetting to square the speed gives a distance that does not grow fast enough with speed.`,
    `制动力 $F$ 对汽车做负功，直到汽车的动能耗尽。由动能定理，$Fs = \\frac{1}{2}mv^{2}$，所以制动距离为

$$s = \\frac{mv^{2}}{2F}.$$

质量为 $1000\\ \\mathrm{kg}$、速度为 $20\\ \\mathrm{m/s}$ 的汽车，在 $8000\\ \\mathrm{N}$ 的制动力作用下，经过 $\\frac{1000 \\times 400}{2 \\times 8000} = 25\\ \\mathrm{m}$ 停下。速度加倍，制动距离变为 $4$ 倍。

> **注意。** 制动力要消除的是动能 $\\frac{1}{2}mv^{2}$：漏掉 $\\frac{1}{2}$，距离就大了一倍；忘了速度平方，距离就不会随速度那么快地增大。`,
  ),
  generate(rng) {
    const m = n(rng.pick([800, 1000, 1200, 1500, 2000]));
    const v = n(rng.cycle([10, 12, 15, 18, 20, 25, 30]));
    const F = n(rng.pick([4000, 5000, 6000, 8000, 10000]));
    const s = m.mul(v.pow(2)).div(Q.of(2).mul(F));
    const E = half.mul(m).mul(v.pow(2));
    return quantityProblem({
      prompt: t(
        `A car of mass $${qty(m, "kg")}$ moving at $${qty(v, "m/s")}$ brakes with a constant braking force of $${qty(F, "N")}$. Using the work-energy theorem, how far does it travel before stopping?`,
        `质量为 $${qty(m, "kg")}$ 的汽车以 $${qty(v, "m/s")}$ 的速度行驶，以 $${qty(F, "N")}$ 的恒定制动力刹车。用动能定理求它停下前行驶的距离。`,
      ),
      answer: s,
      unit: "m",
      mistakes: [
        {
          value: s.mul(Q.of(2)),
          why: t(
            "The kinetic energy is $\\frac{1}{2}mv^{2}$: keep the $\\frac{1}{2}$.",
            "动能是 $\\frac{1}{2}mv^{2}$：不要漏掉 $\\frac{1}{2}$。",
          ),
        },
        {
          value: m.mul(v).div(Q.of(2).mul(F)),
          why: t("Square the speed: the brakes must remove $\\frac{1}{2}mv^{2}$.", "速度要平方：制动力要消除的是 $\\frac{1}{2}mv^{2}$。"),
        },
      ],
      solution: t(
        `The car's kinetic energy is $\\frac{1}{2}mv^{2} = \\frac{1}{2} \\times ${show(m)} \\times ${show(v)}^{2} = ${qty(E, "J")}$, and the braking force must do that much work against the motion:

$$Fs = \\tfrac{1}{2}mv^{2}, \\qquad s = \\frac{${show(E)}}{${show(F)}} ${approx(s)} ${qty(s, "m")}.$$

**Check.** The deceleration is $\\frac{${show(F)}}{${show(m)}} ${approx(F.div(m))} ${show(F.div(m))}\\ \\mathrm{m/s^{2}}$, and $\\frac{v^{2}}{2a}$ gives the same $${show(s)}\\ \\mathrm{m}$. ✓`,
        `汽车的动能为 $\\frac{1}{2}mv^{2} = \\frac{1}{2} \\times ${show(m)} \\times ${show(v)}^{2} = ${qty(E, "J")}$，制动力要克服运动做这么多功：

$$Fs = \\tfrac{1}{2}mv^{2}, \\qquad s = \\frac{${show(E)}}{${show(F)}} ${approx(s)} ${qty(s, "m")}.$$

**检验。** 减速度为 $\\frac{${show(F)}}{${show(m)}} ${approx(F.div(m))} ${show(F.div(m))}\\ \\mathrm{m/s^{2}}$，用 $\\frac{v^{2}}{2a}$ 计算也得 $${show(s)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

const slides = [
  {
    en: "A box slides across a rough floor",
    zh: "一个箱子在粗糙的地面上滑行",
    masses: [5, 8, 10, 20],
    speeds: [
      [6, 2],
      [5, 3],
      [4, 1],
      [8, 4],
      [6, 3],
    ],
  },
  {
    en: "A puck slides across rough ice",
    zh: "一个冰球在粗糙的冰面上滑行",
    masses: ["0.16", "0.17"],
    speeds: [
      [20, 12],
      [15, 9],
      [18, 10],
      [24, 16],
      [30, 20],
    ],
  },
  {
    en: "A sledge slides across level snow",
    zh: "一架雪橇在水平雪地上滑行",
    masses: [12, 15, 20, 30],
    speeds: [
      [6, 2],
      [8, 3],
      [5, 4],
      [7, 1],
      [9, 5],
    ],
  },
] as const;

const workAgainstFriction: KnowledgePointDef = {
  id: "work-done-against-resistance",
  title: t("Work done against resistance", "克服阻力做的功"),
  explanation: t(
    `When friction or another resistance slows a body, it does negative work, equal to the change in kinetic energy. So the work done **against** the resistance is the kinetic energy lost:

$$W = \\tfrac{1}{2}mu^{2} - \\tfrac{1}{2}mv^{2}.$$

A $10\\ \\mathrm{kg}$ box that slows from $6\\ \\mathrm{m/s}$ to $2\\ \\mathrm{m/s}$ loses $\\frac{1}{2} \\times 10 \\times (36 - 4) = 160\\ \\mathrm{J}$: friction does $-160\\ \\mathrm{J}$ of work, and that energy becomes heat.

> **Watch out.** Square each speed before subtracting: $\\frac{1}{2}m(u - v)^{2}$ is not the change in kinetic energy.`,
    `摩擦力或其他阻力使物体减速时，它做负功，大小等于动能的变化。所以物体**克服**阻力做的功等于减少的动能：

$$W = \\tfrac{1}{2}mu^{2} - \\tfrac{1}{2}mv^{2}.$$

质量为 $10\\ \\mathrm{kg}$ 的箱子从 $6\\ \\mathrm{m/s}$ 减速到 $2\\ \\mathrm{m/s}$，动能减少 $\\frac{1}{2} \\times 10 \\times (36 - 4) = 160\\ \\mathrm{J}$：摩擦力做功 $-160\\ \\mathrm{J}$，这部分能量变成了内能。

> **注意。** 先把每个速度平方再相减：$\\frac{1}{2}m(u - v)^{2}$ 不是动能的变化。`,
  ),
  generate(rng) {
    const scene = rng.pick(slides);
    const m = n(rng.pick<number | string>(scene.masses));
    const [u, v] = rng.cycle<readonly [number, number]>(scene.speeds);
    const U = Q.of(u);
    const V = Q.of(v);
    const W = half.mul(m).mul(U.pow(2).sub(V.pow(2)));
    return quantityProblem({
      prompt: t(
        `${scene.en}. Its mass is $${qty(m, "kg")}$, and it slows from $${qty(U, "m/s")}$ to $${qty(V, "m/s")}$. How much work is done against friction?`,
        `${scene.zh}，质量为 $${qty(m, "kg")}$，速度从 $${qty(U, "m/s")}$ 减小到 $${qty(V, "m/s")}$。克服摩擦力做了多少功？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        {
          value: half.mul(m).mul(U.sub(V).pow(2)),
          why: t(
            "Square each speed first: $\\frac{1}{2}mu^{2} - \\frac{1}{2}mv^{2}$, not $\\frac{1}{2}m(u - v)^{2}$.",
            "先把每个速度平方：$\\frac{1}{2}mu^{2} - \\frac{1}{2}mv^{2}$，而不是 $\\frac{1}{2}m(u - v)^{2}$。",
          ),
        },
        {
          value: half.mul(m).mul(U.pow(2)),
          why: t(
            "The body does not stop: it keeps $\\frac{1}{2}mv^{2}$. Subtract that.",
            "物体没有停下：它还有 $\\frac{1}{2}mv^{2}$ 的动能。要减去这部分。",
          ),
        },
      ],
      solution: t(
        `The work done against friction equals the kinetic energy lost:

$$W = \\tfrac{1}{2}mu^{2} - \\tfrac{1}{2}mv^{2} = \\tfrac{1}{2} \\times ${show(m)} \\times (${u}^{2} - ${v}^{2}) ${approx(W)} ${qty(W, "J")}.$$

**Check.** Before, $\\frac{1}{2}mu^{2} ${approx(half.mul(m).mul(U.pow(2)))} ${show(half.mul(m).mul(U.pow(2)))}\\ \\mathrm{J}$; after, $${show(half.mul(m).mul(V.pow(2)))}\\ \\mathrm{J}$; the difference is $${show(W)}\\ \\mathrm{J}$. ✓`,
        `克服摩擦力做的功等于减少的动能：

$$W = \\tfrac{1}{2}mu^{2} - \\tfrac{1}{2}mv^{2} = \\tfrac{1}{2} \\times ${show(m)} \\times (${u}^{2} - ${v}^{2}) ${approx(W)} ${qty(W, "J")}.$$

**检验。** 减速前 $\\frac{1}{2}mu^{2} ${approx(half.mul(m).mul(U.pow(2)))} ${show(half.mul(m).mul(U.pow(2)))}\\ \\mathrm{J}$，减速后 $${show(half.mul(m).mul(V.pow(2)))}\\ \\mathrm{J}$，相差 $${show(W)}\\ \\mathrm{J}$。✓`,
      ),
    });
  },
};

/** workEnergyTheorem teaches that the net work on a body is its change of kinetic energy. */
export const workEnergyTheorem: TopicDef = {
  id: "work-energy-theorem",
  title: t("The Work-Energy Theorem", "动能定理"),
  summary: t(
    "Use the work-energy theorem to find speeds after a net force acts, braking distances, and the work done against resistance.",
    "用动能定理求合力做功后的速度、制动距离和克服阻力做的功。",
  ),
  strand: "mechanics",
  prerequisites: ["kinetic-energy", "friction"],
  encompasses: [{ topic: "kinetic-energy", weight: 0.3 }],
  intro: t(
    `Push a trolley and it speeds up; brake a car and it slows down. In both, a force does work, and the kinetic energy changes by exactly that work. This is the **work-energy theorem**:

$$W_{\\text{net}} = \\Delta E_{\\text{k}} = \\tfrac{1}{2}mv^{2} - \\tfrac{1}{2}mu^{2}.$$

Here $W_{\\text{net}}$ is the work done by the **net** force, or the sum of the work done by every force. Positive net work speeds a body up; negative net work, from brakes or friction, slows it down.

The theorem often reaches an answer faster than the equations of motion: it needs no time and no acceleration, only forces, distances and speeds.

In this lesson we find speeds after a net force has acted, braking distances, and the work done against friction.`,
    `推小车，小车加速；踩刹车，汽车减速。两者都是力做了功，动能的变化恰好等于这份功。这就是**动能定理**：

$$W_{\\text{合}} = \\Delta E_{\\text{k}} = \\tfrac{1}{2}mv^{2} - \\tfrac{1}{2}mu^{2}.$$

这里 $W_{\\text{合}}$ 是**合力**做的功，也就是各个力做功的代数和。合力做正功，物体加速；合力做负功（如制动力、摩擦力），物体减速。

动能定理常常比运动学公式更快得出结果：它不需要时间和加速度，只需要力、距离和速度。

这节课求合力做功后的速度、制动距离和克服摩擦力做的功。`,
  ),
  knowledgePoints: [speedAfterWork, brakingByEnergy, workAgainstFriction],
};

// Conservation of mechanical energy

const drops = [
  {
    en: "A child slides from rest down a playground slide",
    the: "the child",
    theZh: "孩子",
    zh: "一个孩子从静止开始沿滑梯滑下",
    heights: ["1.8", "2", "2.5", "3"],
  },
  {
    en: "A roller-coaster car starts from rest at the top of a slope",
    the: "the car",
    theZh: "过山车",
    zh: "过山车从坡顶由静止开始下滑",
    heights: [20, 30, 40, 45, 60],
  },
  {
    en: "A pendulum bob is released from rest",
    the: "the bob",
    theZh: "摆球",
    zh: "一个摆球由静止释放",
    heights: ["0.2", "0.3", "0.45", "0.5", "0.8"],
  },
  {
    en: "A skateboarder starts from rest at the rim of a half-pipe",
    the: "the skateboarder",
    theZh: "滑板运动员",
    zh: "一名滑板运动员从 U 形池边缘由静止开始滑下",
    heights: ["2.5", "3", "3.5", "4"],
  },
] as const;

const speedAtBottom: KnowledgePointDef = {
  id: "speed-after-a-fall-in-height",
  title: t("Speed after falling a height", "下降一定高度后的速度"),
  explanation: t(
    `When only gravity does work, as on a frictionless slide or a swinging pendulum, the **mechanical energy** $E_{\\text{k}} + E_{\\text{p}}$ stays the same. Potential energy lost becomes kinetic energy gained:

$$mgh = \\tfrac{1}{2}mv^{2}, \\qquad v = \\sqrt{2gh}.$$

The mass cancels: a heavy and a light body that fall the same height reach the same speed. From $5\\ \\mathrm{m}$, $v = \\sqrt{2 \\times 9.8 \\times 5} \\approx 9.90\\ \\mathrm{m/s}$, whatever the shape of the slope.

> **Watch out.** $2gh$ is $v^{2}$: take the square root. And the height is the **vertical** drop, not the length of the slope.`,
    `只有重力做功时，比如在无摩擦的滑梯上，或者摆动的单摆，**机械能** $E_{\\text{k}} + E_{\\text{p}}$ 保持不变。减少的重力势能变成增加的动能：

$$mgh = \\tfrac{1}{2}mv^{2}, \\qquad v = \\sqrt{2gh}.$$

质量消去了：轻的和重的物体下降同样的高度，获得同样的速度。下降 $5\\ \\mathrm{m}$ 时，无论坡道形状如何，$v = \\sqrt{2 \\times 9.8 \\times 5} \\approx 9.90\\ \\mathrm{m/s}$。

> **注意。** $2gh$ 是 $v^{2}$：还要开平方。高度是**竖直**下降的高度，不是坡道的长度。`,
  ),
  generate(rng) {
    const scene = rng.pick(drops);
    const h = n(rng.cycle<number | string>(scene.heights));
    const v = root(Q.of(2).mul(g).mul(h));
    return quantityProblem({
      prompt: t(
        `${scene.en}, from a point $${qty(h, "m")}$ above the lowest point of its path. Ignoring friction and air resistance and taking $g = ${qty(g, "m/s^2")}$, how fast is ${scene.the} moving at the lowest point?`,
        `${scene.zh}，起点比运动路径的最低点高 $${qty(h, "m")}$。不计摩擦和空气阻力，取 $g = ${qty(g, "m/s^2")}$，到达最低点时速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: Q.of(2).mul(g).mul(h), why: t("This is $v^{2}$. Take its square root.", "这是 $v^{2}$。还要开平方。") },
        {
          value: root(g.mul(h)),
          why: t(
            "Keep the $2$: $mgh = \\frac{1}{2}mv^{2}$ gives $v = \\sqrt{2gh}$.",
            "不要漏掉 $2$：由 $mgh = \\frac{1}{2}mv^{2}$ 得 $v = \\sqrt{2gh}$。",
          ),
        },
      ],
      solution: t(
        `Only gravity does work, so mechanical energy is conserved: the potential energy lost becomes kinetic energy, and the mass cancels.

$$mgh = \\tfrac{1}{2}mv^{2}, \\qquad v = \\sqrt{2gh} = \\sqrt{2 \\times ${show(g)} \\times ${show(h)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $\\frac{v^{2}}{2g} = \\frac{${show(v)}^{2}}{2 \\times ${show(g)}} \\approx ${show(h)}\\ \\mathrm{m}$, the height given. ✓`,
        `只有重力做功，机械能守恒：减少的重力势能变成动能，质量消去。

$$mgh = \\tfrac{1}{2}mv^{2}, \\qquad v = \\sqrt{2gh} = \\sqrt{2 \\times ${show(g)} \\times ${show(h)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $\\frac{v^{2}}{2g} = \\frac{${show(v)}^{2}}{2 \\times ${show(g)}} \\approx ${show(h)}\\ \\mathrm{m}$，正是已知的高度。✓`,
      ),
    });
  },
};

const climbs = [
  {
    en: "A skateboarder rolls up a frictionless ramp",
    the: "the skateboarder",
    theZh: "滑板运动员",
    zh: "一名滑板运动员冲上一个无摩擦的斜坡",
    speeds: [4, 5, 6, 7, 8],
  },
  {
    en: "A pendulum bob passes its lowest point",
    the: "the bob",
    theZh: "摆球",
    zh: "一个摆球经过最低点",
    speeds: ["1.4", "2", "2.8", "3"],
  },
  {
    en: "A cyclist stops pedalling at the foot of a hill and freewheels up it",
    the: "the cyclist",
    theZh: "骑车人",
    zh: "骑车人在坡底停止蹬车，靠惯性冲上坡",
    speeds: [5, 6, 8, 10],
  },
] as const;

const heightReached: KnowledgePointDef = {
  id: "height-reached-from-a-speed",
  title: t("Height reached from a speed", "由速度求能上升的高度"),
  explanation: t(
    `Run conservation of energy the other way: a body moving at $v$ can rise until all its kinetic energy has become potential energy,

$$\\tfrac{1}{2}mv^{2} = mgh, \\qquad h = \\frac{v^{2}}{2g},$$

whatever the path, if only gravity does work. A skateboarder at $6\\ \\mathrm{m/s}$ can roll up a ramp to a height of $\\frac{36}{19.6} \\approx 1.84\\ \\mathrm{m}$.

> **Watch out.** Divide by $2g$, not $g$; and square the speed. The height is vertical, however long the ramp.`,
    `反过来用机械能守恒：速度为 $v$ 的物体，能上升到动能全部变为重力势能为止：

$$\\tfrac{1}{2}mv^{2} = mgh, \\qquad h = \\frac{v^{2}}{2g},$$

只要只有重力做功，就与路径无关。速度为 $6\\ \\mathrm{m/s}$ 的滑板运动员能冲上 $\\frac{36}{19.6} \\approx 1.84\\ \\mathrm{m}$ 高。

> **注意。** 要除以 $2g$，而不是 $g$；速度要平方。无论斜坡多长，高度都是竖直高度。`,
  ),
  generate(rng) {
    const scene = rng.pick(climbs);
    const v = n(rng.cycle<number | string>(scene.speeds));
    const h = v.pow(2).div(Q.of(2).mul(g));
    return quantityProblem({
      prompt: t(
        `${scene.en} at $${qty(v, "m/s")}$. Ignoring friction and air resistance and taking $g = ${qty(g, "m/s^2")}$, how high above that point can ${scene.the} rise?`,
        `${scene.zh}，此时速度为 $${qty(v, "m/s")}$。不计摩擦和空气阻力，取 $g = ${qty(g, "m/s^2")}$，${scene.theZh}最多能比这一点高出多少？`,
      ),
      answer: h,
      unit: "m",
      mistakes: [
        { value: v.pow(2).div(g), why: t("Divide by $2g$: $\\frac{1}{2}mv^{2} = mgh$.", "要除以 $2g$：$\\frac{1}{2}mv^{2} = mgh$。") },
        { value: v.div(Q.of(2).mul(g)), why: t("Square the speed: $h = \\frac{v^{2}}{2g}$.", "速度要平方：$h = \\frac{v^{2}}{2g}$。") },
      ],
      solution: t(
        `Only gravity does work, so it rises until its kinetic energy has all become potential energy; the mass cancels:

$$\\tfrac{1}{2}mv^{2} = mgh, \\qquad h = \\frac{v^{2}}{2g} = \\frac{${show(v)}^{2}}{2 \\times ${show(g)}} ${approx(h)} ${qty(h, "m")}.$$

**Check.** Falling back through $${show(h)}\\ \\mathrm{m}$ gives $\\sqrt{2 \\times ${show(g)} \\times ${show(h)}} \\approx ${show(v)}\\ \\mathrm{m/s}$, the speed it started with. ✓`,
        `只有重力做功，它上升到动能全部变为重力势能为止，质量消去：

$$\\tfrac{1}{2}mv^{2} = mgh, \\qquad h = \\frac{v^{2}}{2g} = \\frac{${show(v)}^{2}}{2 \\times ${show(g)}} ${approx(h)} ${qty(h, "m")}.$$

**检验。** 从 $${show(h)}\\ \\mathrm{m}$ 落回，速度为 $\\sqrt{2 \\times ${show(g)} \\times ${show(h)}} \\approx ${show(v)}\\ \\mathrm{m/s}$，正是开始的速度。✓`,
      ),
    });
  },
};

const speedLower: KnowledgePointDef = {
  id: "speed-at-another-height",
  title: t("Speed at another height", "另一高度处的速度"),
  explanation: t(
    `In general the total of kinetic and potential energy is the same at any two points, when only gravity does work:

$$\\tfrac{1}{2}mv_1^{2} + mgh_1 = \\tfrac{1}{2}mv_2^{2} + mgh_2, \\qquad v_2 = \\sqrt{v_1^{2} + 2g(h_1 - h_2)}.$$

A roller-coaster car at $5\\ \\mathrm{m/s}$ on a crest $30\\ \\mathrm{m}$ high reaches a dip $10\\ \\mathrm{m}$ high at $\\sqrt{25 + 2 \\times 9.8 \\times 20} \\approx 20.4\\ \\mathrm{m/s}$.

> **Watch out.** Use the **drop** in height $h_1 - h_2$, not either height alone; and keep the kinetic energy the body started with.`,
    `一般地，只有重力做功时，任意两点的动能与重力势能之和相等：

$$\\tfrac{1}{2}mv_1^{2} + mgh_1 = \\tfrac{1}{2}mv_2^{2} + mgh_2, \\qquad v_2 = \\sqrt{v_1^{2} + 2g(h_1 - h_2)}.$$

过山车以 $5\\ \\mathrm{m/s}$ 的速度经过 $30\\ \\mathrm{m}$ 高的坡顶，到达 $10\\ \\mathrm{m}$ 高的谷底时，速度为 $\\sqrt{25 + 2 \\times 9.8 \\times 20} \\approx 20.4\\ \\mathrm{m/s}$。

> **注意。** 要用高度的**下降量** $h_1 - h_2$，而不是某一个高度；也不要漏掉物体原有的动能。`,
  ),
  generate(rng) {
    const v1 = n(rng.pick([2, 3, 4, 5, 6, 8]));
    const [h1, h2] = rng.cycle([
      [30, 10],
      [40, 15],
      [25, 5],
      [35, 20],
      [50, 12],
      [45, 30],
      [20, 8],
    ] as const);
    const drop = Q.of(h1 - h2);
    const v2 = root(v1.pow(2).add(Q.of(2).mul(g).mul(drop)));
    return quantityProblem({
      prompt: t(
        `A roller-coaster car passes over a crest $${qty(h1, "m")}$ above the ground at $${qty(v1, "m/s")}$. Ignoring friction and air resistance and taking $g = ${qty(g, "m/s^2")}$, how fast is it moving at the bottom of the next dip, $${qty(h2, "m")}$ above the ground?`,
        `过山车以 $${qty(v1, "m/s")}$ 的速度经过离地 $${qty(h1, "m")}$ 高的坡顶。不计摩擦和空气阻力，取 $g = ${qty(g, "m/s^2")}$，它到达下一个离地 $${qty(h2, "m")}$ 高的谷底时速度是多少？`,
      ),
      answer: v2,
      unit: "m/s",
      mistakes: [
        {
          value: root(Q.of(2).mul(g).mul(drop)),
          why: t(
            "The car was already moving at the crest: keep its kinetic energy $\\frac{1}{2}mv_1^{2}$.",
            "过山车在坡顶已经有速度：要保留它的动能 $\\frac{1}{2}mv_1^{2}$。",
          ),
        },
        {
          value: root(v1.pow(2).add(Q.of(2).mul(g).mul(Q.of(h1)))),
          why: t("The car does not fall to the ground: use the drop $h_1 - h_2$.", "过山车并没有落到地面：要用下降的高度 $h_1 - h_2$。"),
        },
        {
          value: v1.add(root(Q.of(2).mul(g).mul(drop))),
          why: t(
            "Speeds do not add; energies do. Add $v_1^{2}$ and $2g(h_1 - h_2)$ before the square root.",
            "速度不能直接相加，能量才能相加。要在开平方之前把 $v_1^{2}$ 与 $2g(h_1 - h_2)$ 相加。",
          ),
        },
      ],
      solution: t(
        `Only gravity does work, so the mechanical energy at the crest equals that at the dip. Dividing by $m$:

$$\\tfrac{1}{2}v_1^{2} + gh_1 = \\tfrac{1}{2}v_2^{2} + gh_2, \\qquad v_2 = \\sqrt{v_1^{2} + 2g(h_1 - h_2)} = \\sqrt{${show(v1)}^{2} + 2 \\times ${show(g)} \\times ${show(drop)}} ${approx(v2)} ${qty(v2, "m/s")}.$$

**Check.** The car ends faster than it started, as it must after going down $${show(drop)}\\ \\mathrm{m}$; and $\\frac{v_2^{2} - v_1^{2}}{2g} \\approx ${show(drop)}\\ \\mathrm{m}$. ✓`,
        `只有重力做功，坡顶的机械能等于谷底的机械能。两边除以 $m$：

$$\\tfrac{1}{2}v_1^{2} + gh_1 = \\tfrac{1}{2}v_2^{2} + gh_2, \\qquad v_2 = \\sqrt{v_1^{2} + 2g(h_1 - h_2)} = \\sqrt{${show(v1)}^{2} + 2 \\times ${show(g)} \\times ${show(drop)}} ${approx(v2)} ${qty(v2, "m/s")}.$$

**检验。** 下降 $${show(drop)}\\ \\mathrm{m}$ 后速度比开始大，理应如此；$\\frac{v_2^{2} - v_1^{2}}{2g} \\approx ${show(drop)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

/** conservationOfMechanicalEnergy teaches that kinetic plus potential energy stays the same when only gravity does work. */
export const conservationOfMechanicalEnergy: TopicDef = {
  id: "conservation-of-mechanical-energy",
  title: t("Conservation of Mechanical Energy", "机械能守恒定律"),
  summary: t(
    "Use conservation of mechanical energy to find speeds after a drop, heights reached, and speeds at another height.",
    "用机械能守恒定律求下降后的速度、能上升的高度和另一高度处的速度。",
  ),
  strand: "mechanics",
  prerequisites: ["gravitational-potential-energy", "work-energy-theorem"],
  encompasses: [],
  intro: t(
    `A pendulum swings back almost to the height it started from; a roller coaster climbs hill after hill with no engine. As they move, kinetic and potential energy turn into each other, and their total, the **mechanical energy**, stays the same:

$$E_{\\text{k}} + E_{\\text{p}} = \\text{constant}, \\qquad \\tfrac{1}{2}mv_1^{2} + mgh_1 = \\tfrac{1}{2}mv_2^{2} + mgh_2.$$

This holds when only gravity does work. Normal forces at right angles to the motion do none, so a body on a frictionless slope of any shape obeys it. Friction and air resistance take mechanical energy away as heat; we ignore them here.

The law links speeds and heights directly, without the time, the acceleration or the shape of the path.

In this lesson we find speeds after a drop, the heights bodies can reach, and speeds at other heights.`,
    `单摆几乎能摆回出发时的高度，过山车没有发动机也能一次次冲上坡。运动中，动能和重力势能相互转化，两者之和即**机械能**保持不变：

$$E_{\\text{k}} + E_{\\text{p}} = \\text{常量}, \\qquad \\tfrac{1}{2}mv_1^{2} + mgh_1 = \\tfrac{1}{2}mv_2^{2} + mgh_2.$$

这在只有重力做功时成立。与运动方向垂直的支持力不做功，所以在任意形状的光滑轨道上运动的物体都遵守它。摩擦和空气阻力会把机械能变成内能，这里不计。

这条定律直接联系速度和高度，不需要时间、加速度，也不需要路径的形状。

这节课求下降后的速度、物体能上升的高度和另一高度处的速度。`,
  ),
  knowledgePoints: [speedAtBottom, heightReached, speedLower],
};

// Power

const powerFromWork: KnowledgePointDef = {
  id: "power-from-work-and-time",
  title: t("Power from work and time", "由功和时间求功率"),
  explanation: t(
    `**Power** is the rate of doing work, the work done per second:

$$P = \\frac{W}{t}.$$

It is measured in **watts**: $1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$. A motor that does $6000\\ \\mathrm{J}$ of work in $2\\ \\mathrm{min} = 120\\ \\mathrm{s}$ has a power of $50\\ \\mathrm{W}$.

> **Watch out.** Divide by the time in **seconds**: a time in minutes gives a power 60 times too large. And power is work divided by time, not multiplied by it.`,
    `**功率**是做功的快慢，即每秒做的功：

$$P = \\frac{W}{t}.$$

功率的单位是**瓦特**：$1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$。电动机在 $2\\ \\mathrm{min} = 120\\ \\mathrm{s}$ 内做功 $6000\\ \\mathrm{J}$，功率为 $50\\ \\mathrm{W}$。

> **注意。** 时间要以**秒**为单位：用分钟计算，功率会大 $60$ 倍。功率是功除以时间，不是乘以时间。`,
  ),
  generate(rng) {
    const scene = rng.pick([
      { en: "An electric motor does", zh: "一台电动机做功" },
      { en: "A winch does", zh: "一台卷扬机做功" },
      { en: "A water pump does", zh: "一台水泵做功" },
    ]);
    const minutes = rng.cycle([false, true, false]);
    const P = n(rng.pick([40, 50, 60, 75, 100, 120, 150, 200, 250]));
    const t0 = n(minutes ? rng.pick([2, 3, 4, 5, 10]) : rng.pick([10, 20, 25, 30, 40]));
    const seconds = minutes ? t0.mul(Q.of(60)) : t0;
    const W = P.mul(seconds);
    const unit = minutes ? "min" : "s";
    return quantityProblem({
      prompt: t(
        `${scene.en} $${qty(W, "J")}$ of work in $${qty(t0, unit)}$. What is its power?`,
        `${scene.zh} $${qty(W, "J")}$，用时 $${qty(t0, unit)}$。它的功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        ...(minutes ? [{ value: W.div(t0), why: t("Change the time into seconds first.", "先把时间换算成秒。") }] : []),
        {
          value: W.mul(seconds),
          why: t("Power is work **divided** by time: $P = \\frac{W}{t}$.", "功率是功**除以**时间：$P = \\frac{W}{t}$。"),
        },
      ],
      solution: t(
        `${minutes ? `First the time in seconds: $${show(t0)}\\ \\mathrm{min} = ${show(seconds)}\\ \\mathrm{s}$.` : `The time is already in seconds, $t = ${qty(seconds, "s")}$.`} Power is the work done per second:

$$P = \\frac{W}{t} = \\frac{${show(W)}}{${show(seconds)}} = ${qty(P, "W")}.$$

**Check.** $${show(P)}\\ \\mathrm{J}$ each second for $${show(seconds)}\\ \\mathrm{s}$ is $${show(W)}\\ \\mathrm{J}$. ✓`,
        `${minutes ? `先把时间换算成秒：$${show(t0)}\\ \\mathrm{min} = ${show(seconds)}\\ \\mathrm{s}$。` : `时间已经以秒为单位，$t = ${qty(seconds, "s")}$。`}功率是每秒做的功：

$$P = \\frac{W}{t} = \\frac{${show(W)}}{${show(seconds)}} = ${qty(P, "W")}.$$

**检验。** 每秒 $${show(P)}\\ \\mathrm{J}$，$${show(seconds)}\\ \\mathrm{s}$ 共 $${show(W)}\\ \\mathrm{J}$。✓`,
      ),
    });
  },
};

const liftingPower: KnowledgePointDef = {
  id: "power-of-lifting",
  title: t("Power needed to lift a load", "提升重物所需的功率"),
  explanation: t(
    `Lifting a load of mass $m$ at a steady speed through a height $h$ takes work $mgh$. Done in a time $t$, it needs a power

$$P = \\frac{mgh}{t}.$$

A crane that lifts $500\\ \\mathrm{kg}$ through $12\\ \\mathrm{m}$ in $20\\ \\mathrm{s}$ works at $\\frac{500 \\times 9.8 \\times 12}{20} = 2940\\ \\mathrm{W}$. A student of $50\\ \\mathrm{kg}$ running up $3\\ \\mathrm{m}$ of stairs in $4\\ \\mathrm{s}$ develops about $370\\ \\mathrm{W}$.

> **Watch out.** First the work, $mgh$, with $g$ in it; then divide by the time. $mgh$ alone is an energy in joules, not a power.`,
    `把质量为 $m$ 的重物匀速提升高度 $h$，要做功 $mgh$。在时间 $t$ 内完成，所需功率为

$$P = \\frac{mgh}{t}.$$

起重机在 $20\\ \\mathrm{s}$ 内把 $500\\ \\mathrm{kg}$ 的货物提升 $12\\ \\mathrm{m}$，功率为 $\\frac{500 \\times 9.8 \\times 12}{20} = 2940\\ \\mathrm{W}$。质量为 $50\\ \\mathrm{kg}$ 的学生用 $4\\ \\mathrm{s}$ 跑上 $3\\ \\mathrm{m}$ 高的楼梯，功率约为 $370\\ \\mathrm{W}$。

> **注意。** 先求功 $mgh$，别忘了 $g$；再除以时间。$mgh$ 本身是以焦耳为单位的能量，不是功率。`,
  ),
  generate(rng) {
    const scene = rng.cycle([
      {
        en: "A crane lifts a load of",
        zh: "起重机把质量为",
        tail: "的货物",
        masses: [200, 300, 500, 800],
        heights: [10, 12, 15, 20],
        times: [10, 15, 20, 30],
      },
      {
        en: "A student of",
        zh: "一名",
        tail: "的学生跑上楼梯，",
        masses: [45, 50, 55, 60],
        heights: [3, "3.5", 6, 9],
        times: [4, 5, 6, 8, 10],
      },
      {
        en: "A lift raises its car and passengers, of total mass",
        after: ",",
        zh: "电梯把总质量为",
        tail: "的轿厢和乘客",
        masses: [600, 800, 1000],
        heights: [12, 18, 24, 30],
        times: [10, 12, 15, 20],
      },
    ]);
    const m = n(rng.pick<number | string>(scene.masses));
    const h = n(rng.pick(scene.heights));
    const time = n(rng.pick(scene.times));
    const E = m.mul(g).mul(h);
    const P = E.div(time);
    const student = scene.en.startsWith("A student");
    return quantityProblem({
      prompt: student
        ? t(
            `A student of mass $${qty(m, "kg")}$ runs up a flight of stairs, rising $${qty(h, "m")}$ in $${qty(time, "s")}$. Taking $g = ${qty(g, "m/s^2")}$, what is the student's average power against gravity?`,
            `一名质量为 $${qty(m, "kg")}$ 的学生跑上楼梯，用 $${qty(time, "s")}$ 升高了 $${qty(h, "m")}$。取 $g = ${qty(g, "m/s^2")}$，这名学生克服重力做功的平均功率是多少？`,
          )
        : t(
            `${scene.en} $${qty(m, "kg")}$${"after" in scene ? scene.after : ""} at a steady speed through $${qty(h, "m")}$ in $${qty(time, "s")}$. Taking $g = ${qty(g, "m/s^2")}$, what power does this need?`,
            `${scene.zh} $${qty(m, "kg")}$ ${scene.tail}在 $${qty(time, "s")}$ 内匀速提升 $${qty(h, "m")}$。取 $g = ${qty(g, "m/s^2")}$，需要多大的功率？`,
          ),
      answer: P,
      unit: "W",
      mistakes: [
        { value: m.mul(h).div(time), why: t("The work is $mgh$: multiply by $g$.", "功是 $mgh$：要乘以 $g$。") },
        { value: E, why: t("This is the work done. Divide it by the time.", "这是做的功。还要除以时间。") },
      ],
      solution: t(
        `The work done against gravity is $mgh = ${show(m)} \\times ${show(g)} \\times ${show(h)} ${approx(E)} ${qty(E, "J")}$. Spread over $${qty(time, "s")}$:

$$P = \\frac{mgh}{t} = \\frac{${show(E)}}{${show(time)}} ${approx(P)} ${qty(P, "W")}.$$

**Check.** The weight $${show(m.mul(g))}\\ \\mathrm{N}$ times the speed of rising, $\\frac{${show(h)}}{${show(time)}}\\ \\mathrm{m/s}$, gives the same $${show(P)}\\ \\mathrm{W}$. ✓`,
        `克服重力做的功为 $mgh = ${show(m)} \\times ${show(g)} \\times ${show(h)} ${approx(E)} ${qty(E, "J")}$，用时 $${qty(time, "s")}$：

$$P = \\frac{mgh}{t} = \\frac{${show(E)}}{${show(time)}} ${approx(P)} ${qty(P, "W")}.$$

**检验。** 重力 $${show(m.mul(g))}\\ \\mathrm{N}$ 乘以上升的速度 $\\frac{${show(h)}}{${show(time)}}\\ \\mathrm{m/s}$，也得 $${show(P)}\\ \\mathrm{W}$。✓`,
      ),
    });
  },
};

const powerSpeed: KnowledgePointDef = {
  id: "power-force-and-speed",
  title: t("Power, force and speed", "功率、力和速度"),
  explanation: t(
    `A force $F$ that moves its point of action at speed $v$ along itself does work $Fv$ every second, so

$$P = Fv.$$

A car driving steadily at $25\\ \\mathrm{m/s}$ against $600\\ \\mathrm{N}$ of resistance needs a driving force of $600\\ \\mathrm{N}$ and a power of $600 \\times 25 = 15\\,000\\ \\mathrm{W} = 15\\ \\mathrm{kW}$. At full power, a car's top speed is where $\\frac{P}{v}$ falls to the resistance.

> **Watch out.** At a steady speed the driving force equals the resistance. Multiply force by speed for power; divide power by speed for force.`,
    `力 $F$ 使受力点沿力的方向以速度 $v$ 运动，每秒做功 $Fv$，所以

$$P = Fv.$$

汽车以 $25\\ \\mathrm{m/s}$ 匀速行驶，受到 $600\\ \\mathrm{N}$ 的阻力，需要 $600\\ \\mathrm{N}$ 的牵引力，功率为 $600 \\times 25 = 15\\,000\\ \\mathrm{W} = 15\\ \\mathrm{kW}$。汽车以最大功率行驶时，当 $\\frac{P}{v}$ 减小到等于阻力，速度达到最大。

> **注意。** 匀速行驶时，牵引力等于阻力。求功率用力乘以速度；求力用功率除以速度。`,
  ),
  generate(rng) {
    const askForce = rng.cycle([false, true]);
    const v = n(rng.pick([10, 15, 20, 25, 30]));
    const F = n(rng.cycle([400, 500, 600, 800, 1000, 1200, 1500]));
    const P = F.mul(v).div(Q.of(1000));
    const vehicle = rng.pick([
      { en: "A car", zh: "一辆汽车" },
      { en: "A van", zh: "一辆厢式货车" },
      { en: "A bus", zh: "一辆公共汽车" },
    ]);
    if (askForce)
      return quantityProblem({
        prompt: t(
          `${vehicle.en} drives along a level road at a steady $${qty(v, "m/s")}$, its engine delivering $${qty(P, "kW")}$ to the wheels. How large is the total resistance to its motion?`,
          `${vehicle.zh}在水平路面上以 $${qty(v, "m/s")}$ 的速度匀速行驶，发动机输出到车轮的功率为 $${qty(P, "kW")}$。它受到的总阻力是多大？`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          {
            value: P.div(v),
            why: t(
              "Change the power into watts first: $1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}$.",
              "先把功率换算成瓦特：$1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}$。",
            ),
          },
          {
            value: P.mul(Q.of(1000)).mul(v),
            why: t("Divide the power by the speed: $F = \\frac{P}{v}$.", "功率要除以速度：$F = \\frac{P}{v}$。"),
          },
        ],
        solution: t(
          `At a steady speed the driving force balances the resistance, and $P = Fv$ with the power in watts, $${show(P)}\\ \\mathrm{kW} = ${show(P.mul(Q.of(1000)))}\\ \\mathrm{W}$:

$$F = \\frac{P}{v} = \\frac{${show(P.mul(Q.of(1000)))}}{${show(v)}} = ${qty(F, "N")}.$$

**Check.** $${show(F)}\\ \\mathrm{N} \\times ${show(v)}\\ \\mathrm{m/s} = ${show(P.mul(Q.of(1000)))}\\ \\mathrm{W}$, the power given. ✓`,
          `匀速行驶时牵引力与阻力平衡；$P = Fv$ 中的功率要以瓦特为单位，$${show(P)}\\ \\mathrm{kW} = ${show(P.mul(Q.of(1000)))}\\ \\mathrm{W}$：

$$F = \\frac{P}{v} = \\frac{${show(P.mul(Q.of(1000)))}}{${show(v)}} = ${qty(F, "N")}.$$

**检验。** $${show(F)}\\ \\mathrm{N} \\times ${show(v)}\\ \\mathrm{m/s} = ${show(P.mul(Q.of(1000)))}\\ \\mathrm{W}$，正是已知的功率。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `${vehicle.en} drives along a level road at a steady $${qty(v, "m/s")}$ against a total resistance of $${qty(F, "N")}$. What power must its engine deliver to the wheels?`,
        `${vehicle.zh}在水平路面上以 $${qty(v, "m/s")}$ 的速度匀速行驶，受到的总阻力为 $${qty(F, "N")}$。发动机输出到车轮的功率是多少？`,
      ),
      answer: P,
      unit: "kW",
      mistakes: [
        { value: F.div(v).div(Q.of(1000)), why: t("Multiply the force by the speed: $P = Fv$.", "力要乘以速度：$P = Fv$。") },
        {
          value: F.mul(v).div(Q.of(2000)),
          why: t(
            "At a steady speed the driving force equals the resistance, and $P = Fv$ with no $\\frac{1}{2}$.",
            "匀速行驶时牵引力等于阻力，$P = Fv$，没有 $\\frac{1}{2}$。",
          ),
        },
      ],
      solution: t(
        `At a steady speed the driving force equals the resistance, $${qty(F, "N")}$. The power is force times speed:

$$P = Fv = ${show(F)} \\times ${show(v)} = ${show(F.mul(v))}\\ \\mathrm{W} = ${qty(P, "kW")}.$$

**Check.** $\\frac{${show(F.mul(v))}\\ \\mathrm{W}}{${show(v)}\\ \\mathrm{m/s}} = ${show(F)}\\ \\mathrm{N}$, the resistance given. ✓`,
        `匀速行驶时牵引力等于阻力，为 $${qty(F, "N")}$。功率等于力乘以速度：

$$P = Fv = ${show(F)} \\times ${show(v)} = ${show(F.mul(v))}\\ \\mathrm{W} = ${qty(P, "kW")}.$$

**检验。** $\\frac{${show(F.mul(v))}\\ \\mathrm{W}}{${show(v)}\\ \\mathrm{m/s}} = ${show(F)}\\ \\mathrm{N}$，正是已知的阻力。✓`,
      ),
    });
  },
};

/** power teaches the rate of doing work, from work and time, in lifting, and as force times speed. */
export const power: TopicDef = {
  id: "power",
  title: t("Power", "功率"),
  summary: t(
    "Find power from work and time, the power needed to lift a load, and power as force times speed.",
    "由功和时间求功率，求提升重物所需的功率，以及用力和速度求功率。",
  ),
  strand: "mechanics",
  prerequisites: ["gravitational-potential-energy"],
  encompasses: [],
  intro: t(
    `Two people carry the same box up the same stairs, one walking and one running. They do the same work, $mgh$, but the runner does it faster. **Power** measures how fast work is done:

$$P = \\frac{W}{t}.$$

Its unit is the **watt**, one joule per second. A light bulb may use $10\\ \\mathrm{W}$, a person climbing stairs a few hundred watts, a car engine tens of kilowatts. Engines and motors are rated by their power, because it decides how fast they can lift, pump or drive.

For a force moving its point of action at speed $v$, the work done each second is $Fv$, so $P = Fv$.

In this lesson we find power from work and time, the power needed to lift loads, and power from force and speed.`,
    `两个人把同样的箱子搬上同样的楼梯，一个走上去，一个跑上去。他们做的功同样是 $mgh$，但跑的人做得快。**功率**表示做功的快慢：

$$P = \\frac{W}{t}.$$

功率的单位是**瓦特**，即每秒一焦耳。一盏灯约 $10\\ \\mathrm{W}$，爬楼梯的人有几百瓦，汽车发动机有几十千瓦。发动机和电动机都用功率标定，因为功率决定它们能多快地提升、抽水或驱动。

力使受力点以速度 $v$ 沿力的方向运动时，每秒做功 $Fv$，所以 $P = Fv$。

这节课由功和时间求功率，求提升重物所需的功率，以及由力和速度求功率。`,
  ),
  knowledgePoints: [powerFromWork, liftingPower, powerSpeed],
};

// Efficiency

const machines = [
  {
    en: "An electric motor",
    zh: "一台电动机",
    input: "electrical energy",
    inputZh: "电能",
    useful: "lifting a load",
    usefulZh: "提升重物",
  },
  {
    en: "A car engine",
    zh: "一台汽车发动机",
    input: "chemical energy from its fuel",
    inputZh: "燃料的化学能",
    useful: "driving the wheels",
    usefulZh: "驱动车轮",
  },
  { en: "A kettle", zh: "一个电热水壶", input: "electrical energy", inputZh: "电能", useful: "heating the water", usefulZh: "加热水" },
  {
    en: "A pulley system",
    zh: "一套滑轮组",
    input: "work done by the person pulling the rope",
    inputZh: "机械能",
    useful: "lifting the load",
    usefulZh: "提升重物",
  },
  {
    en: "A solar panel",
    zh: "一块太阳能电池板",
    input: "light energy",
    inputZh: "光能",
    useful: "producing electricity",
    usefulZh: "产生电能",
  },
] as const;

const efficiencyPercent: KnowledgePointDef = {
  id: "efficiency-from-energies",
  title: t("Efficiency from useful and total energy", "由有用能量和总能量求效率"),
  explanation: t(
    `No machine turns all the energy put into it to the use intended: some is wasted, mostly as heat. Its **efficiency** is the fraction that is useful:

$$\\eta = \\frac{\\text{useful energy out}}{\\text{total energy in}} \\times 100\\%.$$

A motor given $2000\\ \\mathrm{J}$ that lifts a load by $1500\\ \\mathrm{J}$ is $\\frac{1500}{2000} \\times 100\\% = 75\\%$ efficient; the other $500\\ \\mathrm{J}$ is wasted. The same holds with powers in place of energies.

> **Watch out.** Put the useful energy on top: efficiency is never more than $100\\%$. And the wasted energy over the total is not the efficiency, but what is left of it.`,
    `任何机械都不能把输入的能量全部用于预定的用途：总有一部分被浪费，大多变成了内能。**效率**是有用部分所占的比例：

$$\\eta = \\frac{\\text{有用的能量}}{\\text{输入的总能量}} \\times 100\\%.$$

给电动机输入 $2000\\ \\mathrm{J}$ 的电能，它把重物提升时做了 $1500\\ \\mathrm{J}$ 的功，效率为 $\\frac{1500}{2000} \\times 100\\% = 75\\%$；其余 $500\\ \\mathrm{J}$ 被浪费了。用功率代替能量也一样。

> **注意。** 有用的能量放在分子上：效率不会超过 $100\\%$。浪费的能量与总能量之比不是效率，而是 $100\\%$ 减去效率。`,
  ),
  generate(rng) {
    const machine = rng.pick(machines);
    const eff = rng.cycle([20, 25, 30, 40, 60, 75, 80, 85, 90]);
    const total = n(rng.pick([400, 500, 800, 1000, 2000, 5000]));
    const useful = total.mul(Q.of(eff, 100));
    const inverted = total.div(useful).mul(Q.of(100));
    return quantityProblem({
      prompt: t(
        `${machine.en} takes in $${qty(total, "J")}$ of ${machine.input}, and $${qty(useful, "J")}$ of it goes into ${machine.useful}. What is its efficiency, as a percentage?`,
        `${machine.zh}输入了 $${qty(total, "J")}$ 的${machine.inputZh}，其中 $${qty(useful, "J")}$ 用于${machine.usefulZh}。它的效率是百分之几？`,
      ),
      answer: Q.of(eff),
      unit: "%",
      mistakes: [
        {
          value: Q.of(100 - eff),
          why: t("This is the fraction wasted. The efficiency is the useful fraction.", "这是浪费的比例。效率是有用的比例。"),
        },
        {
          value: inverted,
          why: t("Put the useful energy on top: efficiency is never more than $100\\%$.", "有用的能量放在分子上：效率不会超过 $100\\%$。"),
        },
      ],
      solution: t(
        `The useful energy is $${qty(useful, "J")}$ out of $${qty(total, "J")}$ put in:

$$\\eta = \\frac{${show(useful)}}{${show(total)}} \\times 100\\% = ${eff}\\%.$$

**Check.** The wasted energy is $${show(total.sub(useful))}\\ \\mathrm{J}$, that is $${100 - eff}\\%$, and $${eff}\\% + ${100 - eff}\\% = 100\\%$. ✓`,
        `有用的能量是 $${qty(useful, "J")}$，输入的总能量是 $${qty(total, "J")}$：

$$\\eta = \\frac{${show(useful)}}{${show(total)}} \\times 100\\% = ${eff}\\%.$$

**检验。** 浪费的能量为 $${show(total.sub(useful))}\\ \\mathrm{J}$，即 $${100 - eff}\\%$，$${eff}\\% + ${100 - eff}\\% = 100\\%$。✓`,
      ),
    });
  },
};

const usefulFromEfficiency: KnowledgePointDef = {
  id: "useful-energy-from-efficiency",
  title: t("Useful energy from efficiency", "由效率求有用能量"),
  explanation: t(
    `Knowing the efficiency, the useful energy is that fraction of what goes in:

$$E_{\\text{useful}} = \\eta \\times E_{\\text{in}},$$

with $\\eta$ as a decimal: $40\\% = 0.40$. A car engine of $25\\%$ efficiency that burns fuel holding $80\\ \\mathrm{MJ}$ delivers $0.25 \\times 80 = 20\\ \\mathrm{MJ}$ to the wheels; the other $60\\ \\mathrm{MJ}$ heats the engine and the air.

> **Watch out.** Write the percentage as a decimal before multiplying: $25\\% = 0.25$, not $25$. The useful energy is always less than the energy put in.`,
    `已知效率，有用的能量就是输入能量的这一比例：

$$E_{\\text{有用}} = \\eta \\times E_{\\text{输入}},$$

$\\eta$ 要写成小数：$40\\% = 0.40$。效率为 $25\\%$ 的汽车发动机烧掉含有 $80\\ \\mathrm{MJ}$ 能量的燃料，输出到车轮的能量为 $0.25 \\times 80 = 20\\ \\mathrm{MJ}$；其余 $60\\ \\mathrm{MJ}$ 使发动机和空气变热。

> **注意。** 先把百分数写成小数再相乘：$25\\% = 0.25$，而不是 $25$。有用的能量总是小于输入的能量。`,
  ),
  generate(rng) {
    const machine = rng.pick(machines);
    const eff = rng.cycle([15, 20, 25, 30, 40, 60, 80, 90]);
    const total = n(rng.pick([200, 500, 800, 1200, 2500, 4000]));
    const useful = total.mul(Q.of(eff, 100));
    return quantityProblem({
      prompt: t(
        `${machine.en} is $${eff}\\%$ efficient. It takes in $${qty(total, "J")}$ of ${machine.input}. How much energy goes into ${machine.useful}?`,
        `${machine.zh}的效率为 $${eff}\\%$，输入了 $${qty(total, "J")}$ 的${machine.inputZh}。有多少能量用于${machine.usefulZh}？`,
      ),
      answer: useful,
      unit: "J",
      mistakes: [
        {
          value: total.sub(useful),
          why: t(
            "This is the energy wasted. The useful energy is the efficiency times the energy in.",
            "这是浪费的能量。有用的能量等于效率乘以输入的能量。",
          ),
        },
        {
          value: total.div(Q.of(eff, 100)),
          why: t("Multiply by the efficiency: the useful energy is less than the energy put in.", "要乘以效率：有用的能量小于输入的能量。"),
        },
      ],
      solution: t(
        `The efficiency as a decimal is $${eff}\\% = ${show(Q.of(eff, 100))}$, the useful fraction of the energy put in:

$$E_{\\text{useful}} = \\eta E_{\\text{in}} = ${show(Q.of(eff, 100))} \\times ${show(total)} = ${qty(useful, "J")}.$$

**Check.** $\\frac{${show(useful)}}{${show(total)}} \\times 100\\% = ${eff}\\%$, the efficiency given. ✓`,
        `效率写成小数是 $${eff}\\% = ${show(Q.of(eff, 100))}$，即有用部分占输入能量的比例：

$$E_{\\text{有用}} = \\eta E_{\\text{输入}} = ${show(Q.of(eff, 100))} \\times ${show(total)} = ${qty(useful, "J")}.$$

**检验。** $\\frac{${show(useful)}}{${show(total)}} \\times 100\\% = ${eff}\\%$，正是已知的效率。✓`,
      ),
    });
  },
};

const inputFromEfficiency: KnowledgePointDef = {
  id: "energy-in-from-efficiency",
  title: t("Energy needed from efficiency", "由效率求所需输入的能量"),
  explanation: t(
    `To get a certain useful energy out of a machine, more must go in:

$$E_{\\text{in}} = \\frac{E_{\\text{useful}}}{\\eta}.$$

A motor of $80\\%$ efficiency lifting a $50\\ \\mathrm{kg}$ load through $4\\ \\mathrm{m}$ does useful work $50 \\times 9.8 \\times 4 = 1960\\ \\mathrm{J}$, and needs $\\frac{1960}{0.80} = 2450\\ \\mathrm{J}$ of electrical energy.

> **Watch out.** Divide by the efficiency, do not multiply: the energy put in is always **more** than the useful energy.`,
    `要从机械得到一定的有用能量，输入的能量必须更多：

$$E_{\\text{输入}} = \\frac{E_{\\text{有用}}}{\\eta}.$$

效率为 $80\\%$ 的电动机把 $50\\ \\mathrm{kg}$ 的重物提升 $4\\ \\mathrm{m}$，有用功为 $50 \\times 9.8 \\times 4 = 1960\\ \\mathrm{J}$，需要 $\\frac{1960}{0.80} = 2450\\ \\mathrm{J}$ 的电能。

> **注意。** 要除以效率，不是乘以效率：输入的能量总是**大于**有用的能量。`,
  ),
  generate(rng) {
    const eff = rng.cycle([50, 60, 70, 75, 80, 90]);
    const m = n(rng.pick([20, 25, 40, 50, 80, 100]));
    const h = n(rng.pick([2, 3, 4, 5, 6, 8]));
    const useful = m.mul(g).mul(h);
    const input = useful.div(Q.of(eff, 100));
    return quantityProblem({
      prompt: t(
        `An electric motor of efficiency $${eff}\\%$ lifts a load of $${qty(m, "kg")}$ through $${qty(h, "m")}$. Taking $g = ${qty(g, "m/s^2")}$, how much electrical energy does it use?`,
        `一台效率为 $${eff}\\%$ 的电动机把 $${qty(m, "kg")}$ 的重物提升 $${qty(h, "m")}$。取 $g = ${qty(g, "m/s^2")}$，它消耗了多少电能？`,
      ),
      answer: input,
      unit: "J",
      mistakes: [
        {
          value: useful.mul(Q.of(eff, 100)),
          why: t("Divide by the efficiency: the energy put in is more than the useful energy.", "要除以效率：输入的能量大于有用的能量。"),
        },
        {
          value: useful,
          why: t(
            "This is the useful work. The motor needs more than this, because it is not $100\\%$ efficient.",
            "这是有用功。电动机的效率不是 $100\\%$，需要的电能比这多。",
          ),
        },
      ],
      solution: t(
        `The useful work is lifting the load: $mgh = ${show(m)} \\times ${show(g)} \\times ${show(h)} ${approx(useful)} ${qty(useful, "J")}$. That is only $${eff}\\%$ of the electrical energy used, so

$$E_{\\text{in}} = \\frac{E_{\\text{useful}}}{\\eta} = \\frac{${show(useful)}}{${show(Q.of(eff, 100))}} ${approx(input)} ${qty(input, "J")}.$$

**Check.** $${show(Q.of(eff, 100))} \\times ${show(input)} \\approx ${show(useful)}\\ \\mathrm{J}$, the useful work. ✓`,
        `有用功是提升重物所做的功：$mgh = ${show(m)} \\times ${show(g)} \\times ${show(h)} ${approx(useful)} ${qty(useful, "J")}$。它只占消耗电能的 $${eff}\\%$，所以

$$E_{\\text{输入}} = \\frac{E_{\\text{有用}}}{\\eta} = \\frac{${show(useful)}}{${show(Q.of(eff, 100))}} ${approx(input)} ${qty(input, "J")}.$$

**检验。** $${show(Q.of(eff, 100))} \\times ${show(input)} \\approx ${show(useful)}\\ \\mathrm{J}$，正是有用功。✓`,
      ),
    });
  },
};

/** efficiency teaches the useful fraction of the energy a machine takes in. */
export const efficiency: TopicDef = {
  id: "efficiency",
  title: t("Efficiency", "机械效率"),
  summary: t(
    "Find the efficiency of a machine, the useful energy from the efficiency, and the energy a machine needs.",
    "求机械的效率，由效率求有用能量和机械所需输入的能量。",
  ),
  strand: "mechanics",
  prerequisites: ["power"],
  encompasses: [],
  intro: t(
    `Energy is never destroyed, but it is not all useful. A car engine turns only about a quarter of the energy of its fuel into motion; the rest leaves as heat from the radiator and the exhaust. An electric motor does better, a kettle better still. The **efficiency** of a machine says how much of what goes in comes out as what we want:

$$\\eta = \\frac{\\text{useful energy out}}{\\text{total energy in}} \\times 100\\% = \\frac{\\text{useful power out}}{\\text{total power in}} \\times 100\\%.$$

Efficiency has no unit and is always less than $100\\%$: friction, resistance and heating take a share in every real machine.

In this lesson we find efficiencies, useful energies, and the energy a machine needs to do a job.`,
    `能量不会消灭，但并不都有用。汽车发动机只把燃料能量的大约四分之一变成运动，其余的从散热器和排气管以内能的形式散失。电动机好一些，电热水壶更好。机械的**效率**表示输入的能量中有多少变成了我们需要的形式：

$$\\eta = \\frac{\\text{有用的能量}}{\\text{输入的总能量}} \\times 100\\% = \\frac{\\text{有用功率}}{\\text{输入的总功率}} \\times 100\\%.$$

效率没有单位，总小于 $100\\%$：任何实际机械中，摩擦、阻力和发热都会占去一部分。

这节课求效率、有用能量，以及机械完成一项工作所需输入的能量。`,
  ),
  knowledgePoints: [efficiencyPercent, usefulFromEfficiency, inputFromEfficiency],
};

// Elastic potential energy

const springs = [
  { en: "A spring in a toy launcher", zh: "玩具发射器里的弹簧", ks: [200, 250, 400, 500], cms: [2, 3, 4, 5, 6] },
  { en: "A car's suspension spring", zh: "汽车悬架的弹簧", ks: [20000, 25000, 30000, 40000], cms: [2, 3, 4, 5, 8] },
  { en: "A spring in a pinball machine", zh: "弹球机里的弹簧", ks: [100, 150, 200, 300], cms: [4, 5, 6, 8, 10] },
  { en: "A door spring", zh: "门上的弹簧", ks: [300, 400, 600, 800], cms: [5, 8, 10, 12, 15] },
] as const;

const storedEnergy: KnowledgePointDef = {
  id: "energy-stored-in-a-spring",
  title: t("Energy stored in a stretched spring", "弹簧储存的弹性势能"),
  explanation: t(
    `A spring stretched or compressed by $x$ pushes back with a force $kx$ that grows from zero, so the work done on it, and the **elastic potential energy** it stores, is

$$E_{\\text{p}} = \\tfrac{1}{2}kx^{2},$$

where $k$ is its spring constant in $\\mathrm{N/m}$. A spring of $k = 400\\ \\mathrm{N/m}$ compressed by $5\\ \\mathrm{cm} = 0.05\\ \\mathrm{m}$ stores $\\frac{1}{2} \\times 400 \\times 0.05^{2} = 0.5\\ \\mathrm{J}$.

> **Watch out.** Put the extension in **metres** before squaring: $5^{2}$ for $5\\ \\mathrm{cm}$ is $10\\,000$ times too large. And the force grows from zero, hence the $\\frac{1}{2}$: $kx^{2}$ is twice too large.`,
    `弹簧被拉伸或压缩 $x$ 时，产生的弹力 $kx$ 从零开始增大，所以对它做的功，即它储存的**弹性势能**为

$$E_{\\text{p}} = \\tfrac{1}{2}kx^{2},$$

其中 $k$ 是劲度系数，单位为 $\\mathrm{N/m}$。劲度系数 $k = 400\\ \\mathrm{N/m}$ 的弹簧被压缩 $5\\ \\mathrm{cm} = 0.05\\ \\mathrm{m}$，储存的弹性势能为 $\\frac{1}{2} \\times 400 \\times 0.05^{2} = 0.5\\ \\mathrm{J}$。

> **注意。** 先把形变量换算成**米**再平方：把 $5\\ \\mathrm{cm}$ 当作 $5$ 来平方，结果大了 $10\\,000$ 倍。弹力从零开始增大，所以有 $\\frac{1}{2}$：$kx^{2}$ 大了一倍。`,
  ),
  generate(rng) {
    const spring = rng.pick(springs);
    const k = n(rng.pick(spring.ks));
    const cm = n(rng.cycle(spring.cms));
    const x = cm.div(Q.of(100));
    const E = half.mul(k).mul(x.pow(2));
    return quantityProblem({
      prompt: t(
        `${spring.en} has a spring constant of $${qty(k, "N/m")}$ and is compressed by $${qty(cm, "cm")}$. How much elastic potential energy does it store?`,
        `${spring.zh}劲度系数为 $${qty(k, "N/m")}$，被压缩了 $${qty(cm, "cm")}$。它储存了多少弹性势能？`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        { value: half.mul(k).mul(cm.pow(2)), why: t("Change the compression into metres before squaring.", "先把压缩量换算成米再平方。") },
        {
          value: k.mul(x.pow(2)),
          why: t(
            "The force grows from zero: $E_{\\text{p}} = \\frac{1}{2}kx^{2}$.",
            "弹力从零开始增大：$E_{\\text{p}} = \\frac{1}{2}kx^{2}$。",
          ),
        },
        {
          value: half.mul(k).mul(x),
          why: t("Square the compression: $E_{\\text{p}} = \\frac{1}{2}kx^{2}$.", "压缩量要平方：$E_{\\text{p}} = \\frac{1}{2}kx^{2}$。"),
        },
      ],
      solution: t(
        `In metres the compression is $x = ${show(cm)}\\ \\mathrm{cm} = ${qty(x, "m")}$. The stored energy is

$$E_{\\text{p}} = \\tfrac{1}{2}kx^{2} = \\tfrac{1}{2} \\times ${show(k)} \\times ${show(x)}^{2} ${approx(E)} ${qty(E, "J")}.$$

**Check.** The force at full compression is $kx = ${show(k.mul(x))}\\ \\mathrm{N}$; the average force $${show(k.mul(x).div(Q.of(2)))}\\ \\mathrm{N}$ over $${show(x)}\\ \\mathrm{m}$ gives the same $${show(E)}\\ \\mathrm{J}$. ✓`,
        `换算成米，压缩量为 $x = ${show(cm)}\\ \\mathrm{cm} = ${qty(x, "m")}$。储存的弹性势能为

$$E_{\\text{p}} = \\tfrac{1}{2}kx^{2} = \\tfrac{1}{2} \\times ${show(k)} \\times ${show(x)}^{2} ${approx(E)} ${qty(E, "J")}.$$

**检验。** 完全压缩时弹力为 $kx = ${show(k.mul(x))}\\ \\mathrm{N}$；平均弹力 $${show(k.mul(x).div(Q.of(2)))}\\ \\mathrm{N}$ 乘以 $${show(x)}\\ \\mathrm{m}$，也得 $${show(E)}\\ \\mathrm{J}$。✓`,
      ),
    });
  },
};

const launchSpeed: KnowledgePointDef = {
  id: "launch-speed-from-a-spring",
  title: t("Launch speed from a spring", "弹簧弹出物体的速度"),
  explanation: t(
    `A compressed spring released against a body gives it the energy it stored. With no friction, all of it becomes kinetic energy:

$$\\tfrac{1}{2}kx^{2} = \\tfrac{1}{2}mv^{2}, \\qquad v = x\\sqrt{\\frac{k}{m}}.$$

A spring of $k = 200\\ \\mathrm{N/m}$ compressed $10\\ \\mathrm{cm}$ launches a $0.02\\ \\mathrm{kg}$ ball at $0.1 \\times \\sqrt{10\\,000} = 10\\ \\mathrm{m/s}$.

> **Watch out.** The compression goes in metres, and the energy equation has $x^{2}$ and $v^{2}$: take the square root at the end.`,
    `被压缩的弹簧释放时，把储存的能量传给物体。没有摩擦时，这些能量全部变成动能：

$$\\tfrac{1}{2}kx^{2} = \\tfrac{1}{2}mv^{2}, \\qquad v = x\\sqrt{\\frac{k}{m}}.$$

劲度系数 $k = 200\\ \\mathrm{N/m}$ 的弹簧压缩 $10\\ \\mathrm{cm}$，把 $0.02\\ \\mathrm{kg}$ 的小球弹出，速度为 $0.1 \\times \\sqrt{10\\,000} = 10\\ \\mathrm{m/s}$。

> **注意。** 压缩量要用米；能量方程里是 $x^{2}$ 和 $v^{2}$，最后要开平方。`,
  ),
  generate(rng) {
    const [k, m] = rng.cycle([
      [200, "0.02"],
      [400, "0.04"],
      [500, "0.05"],
      [300, "0.03"],
      [800, "0.02"],
      [250, "0.01"],
      [900, "0.04"],
    ] as const);
    const cm = n(rng.pick([2, 4, 5, 6, 8, 10]));
    const K = n(k);
    const M = n(m);
    const x = cm.div(Q.of(100));
    const v = root(K.div(M)).mul(x);
    return quantityProblem({
      prompt: t(
        `A toy launcher has a spring of spring constant $${qty(K, "N/m")}$, compressed by $${qty(cm, "cm")}$ behind a ball of mass $${qty(M, "kg")}$. Ignoring friction, at what speed does the ball leave the launcher?`,
        `玩具发射器的弹簧劲度系数为 $${qty(K, "N/m")}$，被压缩了 $${qty(cm, "cm")}$，前面放着一个质量为 $${qty(M, "kg")}$ 的小球。不计摩擦，小球离开发射器时速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: root(K.div(M)).mul(cm), why: t("Change the compression into metres first.", "先把压缩量换算成米。") },
        { value: K.mul(x.pow(2)).div(M), why: t("This is $v^{2}$. Take its square root.", "这是 $v^{2}$。还要开平方。") },
      ],
      solution: t(
        `The spring stores $\\frac{1}{2}kx^{2} = \\frac{1}{2} \\times ${show(K)} \\times ${show(x)}^{2} ${approx(half.mul(K).mul(x.pow(2)))} ${qty(half.mul(K).mul(x.pow(2)), "J")}$, with $x$ in metres, and all of it becomes the ball's kinetic energy:

$$\\tfrac{1}{2}mv^{2} = \\tfrac{1}{2}kx^{2}, \\qquad v = x\\sqrt{\\frac{k}{m}} = ${show(x)} \\times \\sqrt{\\frac{${show(K)}}{${show(M)}}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $\\frac{1}{2} \\times ${show(M)} \\times ${show(v)}^{2} \\approx ${show(half.mul(K).mul(x.pow(2)))}\\ \\mathrm{J}$, the energy the spring stored. ✓`,
        `弹簧储存的弹性势能为 $\\frac{1}{2}kx^{2} = \\frac{1}{2} \\times ${show(K)} \\times ${show(x)}^{2} ${approx(half.mul(K).mul(x.pow(2)))} ${qty(half.mul(K).mul(x.pow(2)), "J")}$（$x$ 以米为单位），全部变成小球的动能：

$$\\tfrac{1}{2}mv^{2} = \\tfrac{1}{2}kx^{2}, \\qquad v = x\\sqrt{\\frac{k}{m}} = ${show(x)} \\times \\sqrt{\\frac{${show(K)}}{${show(M)}}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $\\frac{1}{2} \\times ${show(M)} \\times ${show(v)}^{2} \\approx ${show(half.mul(K).mul(x.pow(2)))}\\ \\mathrm{J}$，正是弹簧储存的能量。✓`,
      ),
    });
  },
};

const compressionFromEnergy: KnowledgePointDef = {
  id: "compression-from-stored-energy",
  title: t("Compression from stored energy", "由弹性势能求形变量"),
  explanation: t(
    `Rearranging $E_{\\text{p}} = \\frac{1}{2}kx^{2}$ gives the compression or extension that stores a given energy:

$$x = \\sqrt{\\frac{2E_{\\text{p}}}{k}}.$$

To store $2\\ \\mathrm{J}$ in a spring of $k = 400\\ \\mathrm{N/m}$ it must be compressed by $\\sqrt{\\frac{4}{400}} = 0.1\\ \\mathrm{m} = 10\\ \\mathrm{cm}$.

> **Watch out.** $\\frac{2E_{\\text{p}}}{k}$ is $x^{2}$: take its square root. The answer comes out in metres.`,
    `把 $E_{\\text{p}} = \\frac{1}{2}kx^{2}$ 变形，得到储存一定能量所需的形变量：

$$x = \\sqrt{\\frac{2E_{\\text{p}}}{k}}.$$

要在劲度系数 $k = 400\\ \\mathrm{N/m}$ 的弹簧中储存 $2\\ \\mathrm{J}$ 的能量，需要压缩 $\\sqrt{\\frac{4}{400}} = 0.1\\ \\mathrm{m} = 10\\ \\mathrm{cm}$。

> **注意。** $\\frac{2E_{\\text{p}}}{k}$ 是 $x^{2}$：还要开平方。结果以米为单位。`,
  ),
  generate(rng) {
    const spring = rng.pick(springs);
    const k = n(rng.pick(spring.ks));
    const cm = n(rng.cycle(spring.cms));
    const x = cm.div(Q.of(100));
    const E = half.mul(k).mul(x.pow(2));
    return quantityProblem({
      prompt: t(
        `${spring.en} has a spring constant of $${qty(k, "N/m")}$. How far must it be compressed to store $${qty(E, "J")}$ of elastic potential energy?`,
        `${spring.zh}劲度系数为 $${qty(k, "N/m")}$。要储存 $${qty(E, "J")}$ 的弹性势能，需要压缩多少？`,
      ),
      answer: x,
      unit: "m",
      mistakes: [
        { value: E.mul(Q.of(2)).div(k), unit: "m^2", why: t("This is $x^{2}$. Take its square root.", "这是 $x^{2}$。还要开平方。") },
        {
          value: root(E.div(k)),
          why: t("Keep the $2$: $x = \\sqrt{2E_{\\text{p}}/k}$.", "不要漏掉 $2$：$x = \\sqrt{2E_{\\text{p}}/k}$。"),
        },
      ],
      solution: t(
        `Solve $E_{\\text{p}} = \\frac{1}{2}kx^{2}$ for $x$:

$$x = \\sqrt{\\frac{2E_{\\text{p}}}{k}} = \\sqrt{\\frac{2 \\times ${show(E)}}{${show(k)}}} = \\sqrt{${show(x.pow(2))}} = ${qty(x, "m")} = ${qty(cm, "cm")}.$$

**Check.** $\\frac{1}{2} \\times ${show(k)} \\times ${show(x)}^{2} ${approx(E)} ${show(E)}\\ \\mathrm{J}$, the energy asked for. ✓`,
        `由 $E_{\\text{p}} = \\frac{1}{2}kx^{2}$ 解出 $x$：

$$x = \\sqrt{\\frac{2E_{\\text{p}}}{k}} = \\sqrt{\\frac{2 \\times ${show(E)}}{${show(k)}}} = \\sqrt{${show(x.pow(2))}} = ${qty(x, "m")} = ${qty(cm, "cm")}.$$

**检验。** $\\frac{1}{2} \\times ${show(k)} \\times ${show(x)}^{2} ${approx(E)} ${show(E)}\\ \\mathrm{J}$，正是要储存的能量。✓`,
      ),
    });
  },
};

/** elasticPotentialEnergy teaches the energy stored in a stretched or compressed spring. */
export const elasticPotentialEnergy: TopicDef = {
  id: "elastic-potential-energy",
  title: t("Elastic Potential Energy", "弹性势能"),
  summary: t(
    "Find the energy stored in a spring, the speed it launches a body at, and the compression that stores a given energy.",
    "求弹簧储存的弹性势能、它弹出物体的速度，以及储存一定能量所需的形变量。",
  ),
  strand: "mechanics",
  prerequisites: ["kinetic-energy", "hookes-law"],
  encompasses: [],
  intro: t(
    `A drawn bow, a wound clock spring, a compressed spring in a toy launcher: each stores energy in its change of shape, and gives it back as it springs back. This is **elastic potential energy**.

A spring stretched or compressed by $x$ pulls or pushes back with a force $F = kx$, where $k$, the **spring constant**, measures its stiffness in $\\mathrm{N/m}$. Because the force grows steadily from zero, the work done to stretch the spring, and the energy it stores, is the average force $\\frac{1}{2}kx$ times $x$:

$$E_{\\text{p}} = \\tfrac{1}{2}kx^{2}.$$

Elastic potential energy joins kinetic and gravitational potential energy in the mechanical energy, which stays the same when only gravity and springs do work.

In this lesson we find the energy stored in springs, the speeds springs launch bodies at, and the compressions that store a given energy.`,
    `拉开的弓、上紧的发条、玩具发射器里被压缩的弹簧，都因形变而储存能量，恢复原状时又把能量释放出来。这就是**弹性势能**。

弹簧被拉伸或压缩 $x$ 时，产生的弹力 $F = kx$，其中**劲度系数** $k$ 表示弹簧的软硬，单位为 $\\mathrm{N/m}$。弹力从零开始均匀增大，所以拉伸弹簧所做的功，即它储存的能量，等于平均弹力 $\\frac{1}{2}kx$ 乘以 $x$：

$$E_{\\text{p}} = \\tfrac{1}{2}kx^{2}.$$

弹性势能和动能、重力势能一起构成机械能；只有重力和弹力做功时，机械能守恒。

这节课求弹簧储存的弹性势能、弹簧弹出物体的速度，以及储存一定能量所需的形变量。`,
  ),
  knowledgePoints: [storedEnergy, launchSpeed, compressionFromEnergy],
};
