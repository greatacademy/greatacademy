import type { Figure, KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, beam, choiceProblem, leverArm, pulleyBlock, qty, quantityProblem, ramp, show } from "@ga/subject-physics";
import type { Case, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));

// Work

const pushes = [
  { en: "A worker pushes a cart along level ground", zh: "工人沿水平地面推小车", F: 50, s: 20, G: 300 },
  { en: "A girl pulls a sledge along level snow", zh: "女孩沿水平雪地拉雪橇", F: 40, s: 15, G: 200 },
  { en: "A man pushes a box across a level floor", zh: "一个人沿水平地板推箱子", F: 120, s: 5, G: 500 },
  { en: "A horse pulls a cart along a level road", zh: "马沿水平路面拉车", F: 800, s: 300, G: 6000 },
  { en: "A student pushes a desk along the classroom floor", zh: "学生沿教室地面推课桌", F: 30, s: 4, G: 150 },
  { en: "A tractor pulls a plough across a level field", zh: "拖拉机在水平田地里拉犁", F: 2000, s: 50, G: 8000 },
  { en: "A boy drags a suitcase along a level platform", zh: "男孩沿水平站台拖行李箱", F: 25, s: 60, G: 180 },
  { en: "A robot pushes a crate along a level track", zh: "机器人沿水平轨道推货箱", F: 80, s: 12, G: 400 },
  { en: "A shopper pushes a trolley along a level aisle", zh: "顾客沿水平通道推购物车", F: 20, s: 25, G: 250 },
  { en: "A team pulls a boat up onto a level beach", zh: "几个人把船沿水平沙滩拉上岸", F: 600, s: 8, G: 3000 },
] as const;

const workFromForce: KnowledgePointDef = {
  id: "work-from-force-and-distance",
  title: t("Work from force and distance", "由力和距离求功"),
  explanation: t(
    `A force does **work** on a body when the body moves some distance **in the direction of the force**:
$$W = F s, \\qquad 1\\ \\mathrm{J} = 1\\ \\mathrm{N \\cdot m}.$$
Pushing a cart with $50\\ \\mathrm{N}$ for $20\\ \\mathrm{m}$ along level ground does $W = 50 \\times 20 = 1000\\ \\mathrm{J}$ of work.

> **Watch out.** Use the force that moves the body and the distance along that force; the weight of a body moved along level ground does no work.`,
    `作用在物体上的力，使物体在**力的方向上**移动了一段距离，这个力就对物体**做了功**：
$$W = F s，\\qquad 1\\ \\mathrm{J} = 1\\ \\mathrm{N \\cdot m}。$$
用 $50\\ \\mathrm{N}$ 的力沿水平地面推车前进 $20\\ \\mathrm{m}$，做功 $W = 50 \\times 20 = 1000\\ \\mathrm{J}$。

> **注意。** 要用推动物体的力和沿这个力方向移动的距离；沿水平地面移动时，重力不做功。`,
  ),
  generate(rng) {
    const c = rng.cycle(pushes);
    const W = n(c.F).mul(n(c.s));
    return quantityProblem({
      prompt: t(
        `${c.en} with a steady horizontal force of ${c.F} N, moving it ${c.s} m. The load weighs ${c.G} N. How much work does the push or pull do?`,
        `${c.zh}，水平用力 ${c.F} N，使它前进 ${c.s} m。被拉或被推的物体重 ${c.G} N。这个水平拉力或推力做了多少功？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        {
          value: n(c.G).mul(n(c.s)),
          why: t(
            "The weight points down, and the load moves level: the weight does no work here.",
            "重力竖直向下，物体沿水平方向移动：重力在这里不做功。",
          ),
        },
        { value: n(c.F).add(n(c.s)), why: t("Work is force times distance, not their sum.", "功等于力乘距离，不是相加。") },
      ],
      solution: withCheck(
        t(
          `The push acts along the motion: $W = F s = ${c.F} \\times ${c.s} = ${qty(W, "J")}$.`,
          `推力或拉力沿运动方向：$W = F s = ${c.F} \\times ${c.s} = ${qty(W, "J")}$。`,
        ),
        t(
          `$\\dfrac{${show(W)}\\ \\mathrm{J}}{${c.s}\\ \\mathrm{m}} = ${c.F}\\ \\mathrm{N}$, the force. ✓`,
          `$\\dfrac{${show(W)}\\ \\mathrm{J}}{${c.s}\\ \\mathrm{m}} = ${c.F}\\ \\mathrm{N}$，正是这个力。✓`,
        ),
      ),
    });
  },
};

const workCats = {
  yes: {
    name: t("it does work", "做了功"),
    not: t(
      "Check both: a force on the body, and a distance moved along that force.",
      "两个条件都要看：有力作用在物体上，且物体沿力的方向移动了距离。",
    ),
  },
  no: {
    name: t("it does no work", "没有做功"),
    not: t(
      "Check both: a force on the body, and a distance moved along that force.",
      "两个条件都要看：有力作用在物体上，且物体沿力的方向移动了距离。",
    ),
  },
} as const;

const workCases: readonly Case<keyof typeof workCats>[] = [
  {
    q: t(
      "A student carries a schoolbag along a level corridor. Does the upward force of her hand on the bag do work?",
      "学生背着书包在水平走廊上行走。手对书包向上的力做功吗？",
    ),
    k: "no",
    reason: t(
      "The bag moves level, at right angles to the upward force: **it does no work**.",
      "书包水平移动，与向上的力垂直：**没有做功**。",
    ),
  },
  {
    q: t(
      "A weightlifter lifts a barbell from the floor above his head. Does his force on it do work?",
      "举重运动员把杠铃从地上举过头顶。他对杠铃的力做功吗？",
    ),
    k: "yes",
    reason: t("The barbell rises along the force: **it does work**.", "杠铃沿力的方向上升：**做了功**。"),
  },
  {
    q: t(
      "The weightlifter then holds the barbell still above his head for 3 s. Does his force do work during those 3 s?",
      "举重运动员接着把杠铃举在头顶静止 3 s。这 3 s 内他的力做功吗？",
    ),
    k: "no",
    reason: t("Nothing moves: **it does no work**, however tiring.", "杠铃没有移动：**没有做功**，虽然很累。"),
  },
  {
    q: t("A man pushes hard on a wall that does not move. Does his push do work?", "一个人用力推墙，墙没动。推力做功吗？"),
    k: "no",
    reason: t("No distance moved: **it does no work**.", "没有移动距离：**没有做功**。"),
  },
  {
    q: t(
      "A kicked football rolls on across the grass. Does the kick's force do work while it rolls?",
      "踢出去的足球在草地上继续滚动。滚动过程中脚的踢力做功吗？",
    ),
    k: "no",
    reason: t(
      "The foot no longer touches it; the ball rolls on by inertia: **it does no work**.",
      "脚已不再接触球，球靠惯性滚动：**没有做功**。",
    ),
  },
  {
    q: t("An apple falls from a tree. Does gravity do work on it?", "苹果从树上落下。重力对它做功吗？"),
    k: "yes",
    reason: t("It falls in the direction of gravity: **it does work**.", "苹果沿重力方向下落：**做了功**。"),
  },
  {
    q: t(
      "A puck slides across smooth ice at a steady speed. Does any horizontal force do work on it?",
      "冰球在光滑冰面上匀速滑行。有水平方向的力对它做功吗？",
    ),
    k: "no",
    reason: t("No horizontal force acts on it; it moves by inertia: **it does no work**.", "水平方向不受力，靠惯性运动：**没有做功**。"),
  },
  {
    q: t(
      "A crane lifts a steel beam up to the top of a building. Does the cable's pull do work?",
      "起重机把钢梁吊到楼顶。钢丝绳的拉力做功吗？",
    ),
    k: "yes",
    reason: t("The beam rises along the pull: **it does work**.", "钢梁沿拉力方向上升：**做了功**。"),
  },
  {
    q: t("A student pushes a heavy box, but it does not budge. Does her push do work?", "学生推一个很重的箱子，箱子纹丝不动。推力做功吗？"),
    k: "no",
    reason: t("No distance moved: **it does no work**.", "没有移动距离：**没有做功**。"),
  },
  {
    q: t("A horse pulls a cart along a road. Does the horse's pull do work?", "马拉着车在路上前进。马的拉力做功吗？"),
    k: "yes",
    reason: t("The cart moves along the pull: **it does work**.", "车沿拉力方向移动：**做了功**。"),
  },
  {
    q: t(
      "A satellite's gravity holds it in a circular orbit. Does the pull of gravity do work on it?",
      "卫星在重力作用下做匀速圆周运动。重力对它做功吗？",
    ),
    k: "no",
    reason: t(
      "It moves at right angles to the pull at every moment: **it does no work**.",
      "它每时每刻都沿与引力垂直的方向运动：**没有做功**。",
    ),
  },
  {
    q: t("A child pulls a toy car along the floor by a string. Does the pull do work?", "小孩用绳子拉着玩具车在地上走。拉力做功吗？"),
    k: "yes",
    reason: t("The car moves along the pull: **it does work**.", "玩具车沿拉力方向移动：**做了功**。"),
  },
];

const doesWork: KnowledgePointDef = {
  id: "does-the-force-do-work",
  title: t("Does the force do work?", "力是否做功"),
  explanation: t(
    `A force does work only when **both** hold:

1. the force acts on the body;
2. the body moves a distance **in the direction of the force**.

So there is **no work** when a force acts but nothing moves (pushing a wall, holding a weight still), when a body moves with no force along its path (a puck gliding on ice, a ball rolling on after a kick), or when the force is at right angles to the motion (carrying a bag along a level corridor).

> **Watch out.** Feeling tired is not doing work: holding a heavy load still does no work on it.`,
    `力做功必须**同时**满足：

1. 有力作用在物体上；
2. 物体在**这个力的方向上**移动了距离。

所以以下情况**不做功**：有力但没有移动（推墙、举着重物不动）；移动了但运动方向上没有力（冰球在冰面上滑行、踢出去的球继续滚动）；力与运动方向垂直（背着书包在水平走廊上走）。

> **注意。** 累不等于做功：举着重物静止不动，对重物没有做功。`,
  ),
  generate: (rng) =>
    classify(rng, workCats, workCases, t("A force does work only if the body moves along it.", "物体沿力的方向移动了距离，力才做功。")),
};

const lifts = [
  { en: "A student of mass 50 kg climbs the stairs to the third floor", zh: "质量为 50 kg 的学生从一楼爬到三楼", m: 50, h: 6, d: 10 },
  { en: "A worker lifts a 20 kg box onto a shelf", zh: "工人把 20 kg 的箱子搬上货架", m: 20, h: "1.5", d: 3 },
  { en: "A crane lifts a 500 kg steel beam", zh: "起重机吊起 500 kg 的钢梁", m: 500, h: 12, d: 20 },
  { en: "A climber of mass 60 kg climbs a hill", zh: "质量为 60 kg 的登山者登上小山", m: 60, h: 150, d: 900 },
  { en: "A man carries a 25 kg sack up a ramp", zh: "一个人扛着 25 kg 的袋子沿斜坡走上去", m: 25, h: 2, d: 8 },
  { en: "A lift raises a 400 kg load of passengers", zh: "电梯把 400 kg 的乘客送上楼", m: 400, h: 30, d: 0 },
  { en: "A girl of mass 40 kg walks up a staircase", zh: "质量为 40 kg 的女孩走上楼梯", m: 40, h: "4.5", d: 6 },
  { en: "A forklift raises a 300 kg crate", zh: "叉车把 300 kg 的货箱举高", m: 300, h: 2, d: 0 },
  { en: "A boy lifts a 5 kg bag of rice onto a table", zh: "男孩把 5 kg 的大米提到桌上", m: 5, h: "0.8", d: 1 },
  { en: "A hiker of mass 55 kg climbs a tower", zh: "质量为 55 kg 的游客登上一座塔", m: 55, h: 40, d: 70 },
] as const;

const workAgainstGravity: KnowledgePointDef = {
  id: "work-against-gravity",
  title: t("Work done lifting", "克服重力做功"),
  explanation: t(
    `Lifting a body at a steady speed takes a force equal to its weight, and the body rises a height $h$ along that force. So the work done against gravity is
$$W = G h = m g h.$$
Only the **height** counts, not the path: a $50\\ \\mathrm{kg}$ student climbing $6\\ \\mathrm{m}$ of stairs does $50 \\times 10 \\times 6 = 3000\\ \\mathrm{J}$, however long the staircase.

> **Watch out.** Use the weight in newtons, $mg$, not the mass, and the vertical height, not the distance walked.`,
    `匀速提升物体时，所用的力等于物体的重力，物体沿力的方向上升了高度 $h$。所以克服重力做的功为
$$W = G h = m g h。$$
只有**竖直高度**起作用，与路径无关：$50\\ \\mathrm{kg}$ 的学生爬上 $6\\ \\mathrm{m}$ 高的楼梯，做功 $50 \\times 10 \\times 6 = 3000\\ \\mathrm{J}$，无论楼梯有多长。

> **注意。** 要用重力 $mg$（牛），而不是质量；要用竖直高度，而不是走过的路程。`,
  ),
  generate(rng) {
    const c = rng.cycle(lifts);
    const W = n(c.m).mul(n(10)).mul(n(c.h));
    const along = c.d > 0;
    return quantityProblem({
      prompt: t(
        `${c.en}, rising ${c.h} m${along ? ` while moving ${c.d} m along its path` : ""}. How much work is done against gravity? Take g = 10 N/kg.`,
        `${c.zh}，升高了 ${c.h} m${along ? `，沿路径共移动了 ${c.d} m` : ""}。克服重力做了多少功？g 取 10 N/kg。`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        { value: n(c.m).mul(n(c.h)), why: t("Use the weight, mg, in newtons, not the mass.", "要用重力 mg（牛），而不是质量。") },
        ...(along
          ? [
              {
                value: n(c.m).mul(n(10)).mul(n(c.d)),
                why: t(
                  "Only the height risen counts against gravity, not the length of the path.",
                  "克服重力做功只看升高的高度，不看路径长度。",
                ),
              },
            ]
          : []),
      ],
      solution: withCheck(
        t(
          `$G = mg = ${c.m} \\times 10 = ${show(n(c.m).mul(n(10)))}\\ \\mathrm{N}$; $W = G h = ${show(n(c.m).mul(n(10)))} \\times ${c.h} = ${qty(W, "J")}$.`,
          `$G = mg = ${c.m} \\times 10 = ${show(n(c.m).mul(n(10)))}\\ \\mathrm{N}$；$W = G h = ${show(n(c.m).mul(n(10)))} \\times ${c.h} = ${qty(W, "J")}$。`,
        ),
        t("Only the vertical height entered, as it must for work against gravity. ✓", "只用了竖直高度，这正是克服重力做功的算法。✓"),
      ),
    });
  },
};

/** workMiddle teaches W = Fs, when a force does no work, and the work of lifting. */
export const workMiddle: TopicDef = {
  id: "work-middle",
  title: t("Work", "功"),
  summary: t(
    "Compute work as force times distance, tell when a force does no work, and find the work done lifting a body.",
    "用力乘距离计算功，判断力是否做功，求提升物体时克服重力做的功。",
  ),
  strand: "mechanics",
  prerequisites: ["balanced-forces-middle"],
  encompasses: [],
  intro: t(
    `In everyday speech, holding a heavy bag still for an hour is hard work. In physics it is no work at all: **work** is done only when a force moves something along its own direction.

Push a cart $20\\ \\mathrm{m}$ with $50\\ \\mathrm{N}$ and you do $1000\\ \\mathrm{J}$ of work; push a wall all day and you do none.

In this lesson we compute work, decide when a force does work, and find the work done lifting things.`,
    `日常说话中，提着很重的包站一小时是"很费劲的工作"。但在物理学里，这根本没有做功：只有力使物体沿力的方向移动，才**做功**。

用 $50\\ \\mathrm{N}$ 的力推车前进 $20\\ \\mathrm{m}$，做功 $1000\\ \\mathrm{J}$；推墙推一整天，却一点功也没做。

这节课计算功，判断力是否做功，并求提升物体时做的功。`,
  ),
  knowledgePoints: [workFromForce, doesWork, workAgainstGravity],
};

// Power

const climbs = [
  { en: "A student of mass 50 kg runs up stairs 9 m high", zh: "质量为 50 kg 的学生跑上 9 m 高的楼梯", m: 50, h: 9, t: 15 },
  { en: "A man of mass 60 kg climbs a rope 5 m high", zh: "质量为 60 kg 的人爬上 5 m 高的绳子", m: 60, h: 5, t: 10 },
  { en: "A crane lifts a 2000 kg load 15 m", zh: "起重机把 2000 kg 的货物吊高 15 m", m: 2000, h: 15, t: 30 },
  { en: "A girl of mass 45 kg walks up stairs 6 m high", zh: "质量为 45 kg 的女孩走上 6 m 高的楼梯", m: 45, h: 6, t: 20 },
  { en: "A pump lifts 600 kg of water 10 m", zh: "水泵把 600 kg 的水抽到 10 m 高处", m: 600, h: 10, t: 60 },
  { en: "A lift raises 800 kg 24 m", zh: "电梯把 800 kg 的乘客送上 24 m 高", m: 800, h: 24, t: 16 },
  { en: "A boy of mass 40 kg climbs a pole 4 m high", zh: "质量为 40 kg 的男孩爬上 4 m 高的竿", m: 40, h: 4, t: 8 },
  { en: "A worker lifts a 30 kg sack 2 m", zh: "工人把 30 kg 的袋子举高 2 m", m: 30, h: 2, t: 3 },
  { en: "A hiker of mass 70 kg climbs a slope 300 m high", zh: "质量为 70 kg 的游客登上 300 m 高的山坡", m: 70, h: 300, t: 1500 },
  { en: "A tower crane lifts 1500 kg of bricks 40 m", zh: "塔吊把 1500 kg 的砖吊高 40 m", m: 1500, h: 40, t: 50 },
] as const;

const powerFromWork: KnowledgePointDef = {
  id: "power-from-work-and-time",
  title: t("Power from work and time", "由功和时间求功率"),
  explanation: t(
    `**Power** is how fast work is done, the work done each second:
$$P = \\frac{W}{t}, \\qquad 1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}, \\quad 1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}.$$
A $50\\ \\mathrm{kg}$ student running up $9\\ \\mathrm{m}$ of stairs in $15\\ \\mathrm{s}$ does $W = mgh = 4500\\ \\mathrm{J}$, at $P = \\frac{4500}{15} = 300\\ \\mathrm{W}$.

> **Watch out.** First find the work, then divide by the time in seconds.`,
    `**功率**表示做功的快慢，等于单位时间内做的功：
$$P = \\frac{W}{t}，\\qquad 1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}，\\quad 1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}。$$
$50\\ \\mathrm{kg}$ 的学生用 $15\\ \\mathrm{s}$ 跑上 $9\\ \\mathrm{m}$ 高的楼梯，做功 $W = mgh = 4500\\ \\mathrm{J}$，功率 $P = \\frac{4500}{15} = 300\\ \\mathrm{W}$。

> **注意。** 先求功，再除以以秒为单位的时间。`,
  ),
  generate(rng) {
    const c = rng.cycle(climbs);
    const W = n(c.m).mul(n(10)).mul(n(c.h));
    const P = W.div(n(c.t));
    return quantityProblem({
      prompt: t(
        `${c.en} in ${c.t} s. What is the average power against gravity? Take g = 10 N/kg.`,
        `${c.zh}，用时 ${c.t} s。克服重力做功的平均功率是多少？g 取 10 N/kg。`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        { value: W, why: t("That is the work; power is the work divided by the time.", "这是功；功率是功除以时间。") },
        { value: n(c.m).mul(n(c.h)).div(n(c.t)), why: t("Use the weight, mg, not the mass.", "要用重力 mg，而不是质量。") },
      ],
      solution: withCheck(
        t(
          `$W = mgh = ${c.m} \\times 10 \\times ${c.h} = ${qty(W, "J")}$; $P = \\dfrac{W}{t} = \\dfrac{${show(W)}}{${c.t}} = ${qty(P, "W")}$.`,
          `$W = mgh = ${c.m} \\times 10 \\times ${c.h} = ${qty(W, "J")}$；$P = \\dfrac{W}{t} = \\dfrac{${show(W)}}{${c.t}} = ${qty(P, "W")}$。`,
        ),
        t(
          `$${show(P)}\\ \\mathrm{W} \\times ${c.t}\\ \\mathrm{s} = ${show(W)}\\ \\mathrm{J}$. ✓`,
          `$${show(P)}\\ \\mathrm{W} \\times ${c.t}\\ \\mathrm{s} = ${show(W)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    });
  },
};

const drives = [
  { en: "A car's engine", zh: "汽车发动机", F: 2000, v: 72 },
  { en: "A lorry's engine", zh: "卡车发动机", F: 5000, v: 54 },
  { en: "A tractor", zh: "拖拉机", F: 12000, v: 18 },
  { en: "An electric scooter's motor", zh: "电动车的电动机", F: 60, v: 18 },
  { en: "A bus's engine", zh: "公共汽车发动机", F: 4000, v: 36 },
  { en: "A train's locomotive", zh: "火车机车", F: 90000, v: 108 },
  { en: "A ship's engines", zh: "轮船发动机", F: 300000, v: 36 },
  { en: "A cyclist", zh: "骑车人", F: 20, v: 18 },
  { en: "A van's engine", zh: "货车发动机", F: 3000, v: 90 },
  { en: "A sports car's engine", zh: "跑车发动机", F: 1500, v: 144 },
] as const;

const powerFromSpeed: KnowledgePointDef = {
  id: "power-from-force-and-speed",
  title: t("Power from force and speed", "由牵引力和速度求功率"),
  explanation: t(
    `When a force $F$ moves a body at a steady speed $v$ along it, the work in time $t$ is $W = F s = F v t$, so
$$P = \\frac{W}{t} = F v,$$
with $v$ in $\\mathrm{m/s}$: $1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}$. A car driven by $2000\\ \\mathrm{N}$ at $72\\ \\mathrm{km/h} = 20\\ \\mathrm{m/s}$ needs $P = 2000 \\times 20 = 4 \\times 10^{4}\\ \\mathrm{W}$.

> **Watch out.** Turn km/h into m/s by dividing by $3.6$ before multiplying. At a given power, a lower speed gives a larger force: that is why drivers change down to climb a hill.`,
    `力 $F$ 使物体沿力的方向以速度 $v$ 匀速运动时，时间 $t$ 内做功 $W = F s = F v t$，所以
$$P = \\frac{W}{t} = F v，$$
$v$ 以 $\\mathrm{m/s}$ 为单位：$1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}$。汽车牵引力 $2000\\ \\mathrm{N}$、速度 $72\\ \\mathrm{km/h} = 20\\ \\mathrm{m/s}$ 时，功率 $P = 2000 \\times 20 = 4 \\times 10^{4}\\ \\mathrm{W}$。

> **注意。** 相乘前先把 km/h 除以 $3.6$ 化成 m/s。功率一定时，速度越小牵引力越大，所以汽车上坡要换低速挡。`,
  ),
  generate(rng) {
    const c = rng.cycle(drives);
    const v = n(c.v).div(n("3.6"));
    const P = n(c.F).mul(v);
    return quantityProblem({
      prompt: t(
        `${c.en} drives it at a steady ${c.v} km/h with a driving force of ${c.F} N. What is its power?`,
        `${c.zh}以 ${c.F} N 的牵引力使它以 ${c.v} km/h 的速度匀速行驶。功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [{ value: n(c.F).mul(n(c.v)), why: t("Turn km/h into m/s first: divide by 3.6.", "先把 km/h 除以 3.6 化成 m/s。") }],
      solution: withCheck(
        t(
          `$v = \\dfrac{${c.v}}{3.6} = ${show(v)}\\ \\mathrm{m/s}$; $P = F v = ${c.F} \\times ${show(v)} = ${qty(P, "W")}$.`,
          `$v = \\dfrac{${c.v}}{3.6} = ${show(v)}\\ \\mathrm{m/s}$；$P = F v = ${c.F} \\times ${show(v)} = ${qty(P, "W")}$。`,
        ),
        t(
          `$\\dfrac{P}{v} = \\dfrac{${show(P)}}{${show(v)}} = ${c.F}\\ \\mathrm{N}$. ✓`,
          `$\\dfrac{P}{v} = \\dfrac{${show(P)}}{${show(v)}} = ${c.F}\\ \\mathrm{N}$。✓`,
        ),
      ),
    });
  },
};

const powerBank: readonly Situation[] = [
  {
    q: t("A machine's power is 800 W. What does that mean?", "某机器的功率是 800 W。它表示什么？"),
    a: t("It does 800 J of work each second", "它每秒做功 800 J"),
    wrong: [
      {
        text: t("It does 800 J of work in all", "它一共做功 800 J"),
        why: t("Power is work per second, not the total.", "功率是每秒做的功，不是总功。"),
      },
      {
        text: t("It exerts a force of 800 N", "它施加 800 N 的力"),
        why: t("Watts measure power, not force.", "瓦是功率的单位，不是力的单位。"),
      },
    ],
    reason: t(
      "$1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$: **it does 800 J of work each second**.",
      "$1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$：**它每秒做功 800 J**。",
    ),
  },
  {
    q: t(
      "Two students of equal weight climb the same stairs, A in 10 s and B in 20 s. Which has more power?",
      "体重相同的两名学生爬同一段楼梯，甲用 10 s，乙用 20 s。谁的功率大？",
    ),
    a: t("A", "甲"),
    wrong: [
      { text: t("B", "乙"), why: t("The same work in less time is the greater power.", "做相同的功，用时少的功率大。") },
      { text: t("They are equal", "相等"), why: t("They do equal work but in different times.", "做功相等，但用时不同。") },
    ],
    reason: t("Same work, less time: **A**.", "做功相同，用时少：**甲**。"),
  },
  {
    q: t("Why does a driver change to a low gear to climb a steep hill?", "汽车上陡坡时司机为什么要换低速挡？"),
    a: t("At the same power, a lower speed gives a larger driving force", "功率一定时，速度越小牵引力越大"),
    wrong: [
      {
        text: t("To save fuel", "为了省油"),
        why: t("The point is a larger force from the same power.", "目的是在功率一定时获得更大的牵引力。"),
      },
      {
        text: t("A lower gear raises the engine's power", "低速挡能提高发动机功率"),
        why: t("The power stays about the same; P = Fv trades speed for force.", "功率基本不变；P = Fv 用速度换力。"),
      },
    ],
    reason: t(
      "$P = F v$: **at the same power, a lower speed gives a larger driving force**.",
      "$P = F v$：**功率一定时，速度越小牵引力越大**。",
    ),
  },
  {
    q: t("Machine A does more work than machine B. Must A have the greater power?", "机器甲比机器乙做的功多。甲的功率一定大吗？"),
    a: t("No; it depends also on the time taken", "不一定，还要看所用的时间"),
    wrong: [
      { text: t("Yes, always", "一定大"), why: t("A might have taken much longer.", "甲可能用了长得多的时间。") },
      {
        text: t("No; A's power must be smaller", "不，甲的功率一定小"),
        why: t("Without the times we cannot tell either way.", "不知道时间，就无法判断。"),
      },
    ],
    reason: t("$P = \\frac{W}{t}$: **no; it depends also on the time taken**.", "$P = \\frac{W}{t}$：**不一定，还要看所用的时间**。"),
  },
  {
    q: t("What do you need to measure your power running up a flight of stairs?", "要测量自己跑上楼梯的功率，需要测哪些量？"),
    a: t("Your mass, the height of the stairs and the time taken", "自己的质量、楼梯的高度和所用时间"),
    wrong: [
      {
        text: t("Your mass and the length of the stairs", "自己的质量和楼梯的长度"),
        why: t("The height counts, not the length, and you need the time.", "要用高度而不是长度，而且还要测时间。"),
      },
      {
        text: t("Only the time taken", "只要测时间"),
        why: t("You need the work done too, from mass and height.", "还需要由质量和高度求出功。"),
      },
    ],
    reason: t(
      "$P = \\frac{mgh}{t}$: **your mass, the height of the stairs and the time taken**.",
      "$P = \\frac{mgh}{t}$：**自己的质量、楼梯的高度和所用时间**。",
    ),
  },
  {
    q: t("What is 1 kW in watts?", "1 kW 等于多少瓦？"),
    a: t("1000 W", "1000 W"),
    wrong: [
      { text: t("100 W", "100 W"), why: t("Kilo means a thousand.", "千表示 1000。") },
      { text: t("3600 W", "3600 W"), why: t("3600 links hours and seconds, not kilo and unit.", "3600 是小时和秒之间的换算。") },
    ],
    reason: t("Kilo is a thousand: **1000 W**.", "千是 1000：**1000 W**。"),
  },
  {
    q: t(
      "A crane and a team of workers lift the same load to the same height. The crane is much quicker. How do the work and the power compare?",
      "起重机和一组工人把同样的货物提升到同样的高度，起重机快得多。功和功率有什么关系？",
    ),
    a: t("Equal work; the crane's power is larger", "做功相等，起重机的功率大"),
    wrong: [
      {
        text: t("The crane does more work", "起重机做的功多"),
        why: t("Same load, same height: same work.", "货物和高度都相同，做功相同。"),
      },
      {
        text: t("Equal work and equal power", "功和功率都相等"),
        why: t("The crane takes less time, so its power is larger.", "起重机用时少，功率大。"),
      },
    ],
    reason: t("**Equal work; the crane's power is larger**, since it takes less time.", "**做功相等，起重机的功率大**，因为它用时少。"),
  },
  {
    q: t(
      "An engine of fixed power pulls a car at a steady speed. If the speed is doubled on a level road at the same power, what happens to the driving force?",
      "发动机功率不变，汽车匀速行驶。若在同样功率下速度变为原来的 2 倍，牵引力怎样变化？",
    ),
    a: t("It halves", "变为原来的一半"),
    wrong: [
      { text: t("It doubles", "变为原来的 2 倍"), why: t("P = Fv is fixed, so F falls as v rises.", "P = Fv 不变，v 增大则 F 减小。") },
      { text: t("It stays the same", "不变"), why: t("With P fixed, F and v cannot both stay.", "P 不变时，F 和 v 不能都不变。") },
    ],
    reason: t("$F = \\frac{P}{v}$: **it halves**.", "$F = \\frac{P}{v}$：**变为原来的一半**。"),
  },
  {
    q: t("Which is a unit of power?", "下列哪个是功率的单位？"),
    a: t("J/s", "J/s"),
    wrong: [
      { text: t("N·m", "N·m"), why: t("N·m is the joule, a unit of work.", "N·m 就是焦耳，是功的单位。") },
      { text: t("N/s", "N/s"), why: t("Power is work per time, not force per time.", "功率是功除以时间，不是力除以时间。") },
    ],
    reason: t("Work per time: **J/s**, the watt.", "功除以时间：**J/s**，即瓦特。"),
  },
  {
    q: t(
      "A person and a horse each work for 1 hour. The horse does 10 times as much work. Whose power is larger?",
      "人和马各工作 1 小时，马做的功是人的 10 倍。谁的功率大？",
    ),
    a: t("The horse's, ten times the person's", "马的，是人的 10 倍"),
    wrong: [
      {
        text: t("They are equal, as the times are equal", "相等，因为时间相等"),
        why: t("Equal times, but ten times the work.", "时间相等，但功是 10 倍。"),
      },
      { text: t("The person's", "人的"), why: t("The horse does more work in the same time.", "相同时间内马做的功多。") },
    ],
    reason: t("Same time, ten times the work: **the horse's, ten times the person's**.", "时间相同，功是 10 倍：**马的，是人的 10 倍**。"),
  },
];

const meaningOfPower: KnowledgePointDef = {
  id: "what-power-means",
  title: t("What power means", "功率的意义"),
  explanation: t(
    `Power measures **how fast** work is done, not how much: $P = \\frac{W}{t}$. Doing the same work in less time means more power; doing more work does not by itself mean more power.

Its unit is the watt: $1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$. For a vehicle at steady speed, $P = F v$: at a given power, a lower speed gives a larger force.

> **Watch out.** Compare powers through both the work and the time.`,
    `功率表示做功的**快慢**，而不是做功的多少：$P = \\frac{W}{t}$。做相同的功，用时越少功率越大；做功多不一定功率大。

单位是瓦特：$1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$。车辆匀速行驶时 $P = F v$：功率一定，速度越小牵引力越大。

> **注意。** 比较功率要同时看功和时间。`,
  ),
  generate: (rng) =>
    fromBank(rng, powerBank, t("Power is work per second: compare both the work and the time.", "功率是每秒做的功：要同时比较功和时间。")),
};

/** powerMiddle teaches P = W/t, P = Fv and the meaning of power. */
export const powerMiddle: TopicDef = {
  id: "power-middle",
  title: t("Power: How Fast Work Is Done", "功率：做功的快慢"),
  summary: t(
    "Find power from work and time and from force and speed, and explain what power measures.",
    "由功和时间、由力和速度求功率，说明功率的意义。",
  ),
  strand: "mechanics",
  prerequisites: ["work-middle"],
  encompasses: [{ topic: "work-middle", weight: 0.3 }],
  intro: t(
    `A crane and a team of workers can lift the same bricks to the same height, doing the same work. But the crane does it in a minute and the workers in an afternoon. What differs is the **power**: how fast work is done.

A strong athlete sprinting up stairs works at a few hundred watts; a car engine at tens of thousands.

In this lesson we compute power from work and time and from force and speed, and see what it means.`,
    `起重机和一组工人可以把同样的砖提升到同样的高度，做同样多的功。但起重机一分钟就完成了，工人要干一下午。不同的是**功率**：做功的快慢。

运动员冲上楼梯时功率有几百瓦，汽车发动机则有几万瓦。

这节课由功和时间、由力和速度计算功率，并理解它的意义。`,
  ),
  knowledgePoints: [powerFromWork, powerFromSpeed, meaningOfPower],
};

// Kinetic and potential energy

const keBank: readonly Situation[] = [
  {
    q: t(
      "In the experiment, a steel ball rolls down a slope and pushes a wooden block along. What shows how much kinetic energy the ball has?",
      "实验中钢球从斜面滚下，撞击木块使其移动。用什么反映钢球动能的大小？",
    ),
    a: t("How far the block is pushed", "木块被推动的距离"),
    wrong: [
      {
        text: t("How high the slope is", "斜面的高度"),
        why: t("The height sets the speed; the block's distance shows the energy.", "高度决定速度，木块移动的距离反映动能。"),
      },
      {
        text: t("How big the ball is", "钢球的大小"),
        why: t("The ball's size is a factor we change, not the measure.", "钢球的大小是改变的因素，不是测量的指标。"),
      },
    ],
    reason: t(
      "The more energy, the more work the ball does on the block: **how far the block is pushed**.",
      "动能越大，对木块做的功越多：**木块被推动的距离**。",
    ),
  },
  {
    q: t(
      "Why is the ball released from the same height to compare balls of different mass?",
      "比较质量不同的钢球时，为什么要让它们从同一高度滚下？",
    ),
    a: t("So they reach the block at the same speed", "使它们到达木块时速度相同"),
    wrong: [
      { text: t("So they have the same mass", "使它们质量相同"), why: t("The masses are meant to differ.", "质量本来就是要不同的。") },
      {
        text: t("So the block moves the same distance", "使木块移动的距离相同"),
        why: t("The distance is what we measure.", "距离是要测量的量。"),
      },
    ],
    reason: t("Controlling variables: **so they reach the block at the same speed**.", "控制变量：**使它们到达木块时速度相同**。"),
  },
  {
    q: t(
      "Two balls of equal mass roll from different heights. The one from higher up pushes the block further. What does this show?",
      "两个质量相等的钢球从不同高度滚下，高处滚下的把木块推得更远。这说明什么？",
    ),
    a: t("At equal mass, a faster body has more kinetic energy", "质量相同时，速度越大动能越大"),
    wrong: [
      {
        text: t("At equal speed, a heavier body has more kinetic energy", "速度相同时，质量越大动能越大"),
        why: t("Here the masses are equal and the speeds differ.", "这里质量相同，速度不同。"),
      },
      {
        text: t("Height is a kind of kinetic energy", "高度是一种动能"),
        why: t("Height sets the speed at the bottom.", "高度决定了到达底部时的速度。"),
      },
    ],
    reason: t("**At equal mass, a faster body has more kinetic energy.**", "**质量相同时，速度越大动能越大。**"),
  },
  {
    q: t("Why do roads set lower speed limits for heavy lorries than for cars?", "道路为什么对大货车的限速比小汽车低？"),
    a: t("At the same speed a heavier vehicle has more kinetic energy", "速度相同时，质量大的车动能大"),
    wrong: [
      {
        text: t("Lorries are slower anyway", "货车本来就慢"),
        why: t("The reason is safety: kinetic energy grows with mass.", "原因是安全：动能随质量增大。"),
      },
      {
        text: t("Lorries have more potential energy", "货车势能更大"),
        why: t("On a level road it is kinetic energy that matters.", "在平路上起作用的是动能。"),
      },
    ],
    reason: t(
      "**At the same speed a heavier vehicle has more kinetic energy**, so it is harder to stop.",
      "**速度相同时，质量大的车动能大**，更难停下。",
    ),
  },
  {
    q: t("What does a body's kinetic energy depend on?", "物体的动能与什么有关？"),
    a: t("Its mass and its speed", "质量和速度"),
    wrong: [
      {
        text: t("Its mass and its height", "质量和高度"),
        why: t("Height belongs to gravitational potential energy.", "高度影响的是重力势能。"),
      },
      { text: t("Only its speed", "只与速度有关"), why: t("A heavier body at the same speed has more.", "速度相同时，质量大的动能大。") },
    ],
    reason: t("**Its mass and its speed**: the greater each is, the more kinetic energy.", "**质量和速度**：都越大，动能越大。"),
  },
  {
    q: t("A body has kinetic energy. What can we say for certain?", "物体具有动能。可以肯定什么？"),
    a: t("It is moving", "它在运动"),
    wrong: [
      { text: t("It is high above the ground", "它在高处"), why: t("That would be gravitational potential energy.", "那是重力势能。") },
      { text: t("It is being pushed", "它正受到推力"), why: t("A body can move on with no push.", "物体不受推力也能运动。") },
    ],
    reason: t("Kinetic energy is the energy of motion: **it is moving**.", "动能是物体由于运动而具有的能：**它在运动**。"),
  },
  {
    q: t("A truck and a car move at the same speed. Which has more kinetic energy?", "卡车和小汽车以相同速度行驶。哪个动能大？"),
    a: t("The truck", "卡车"),
    wrong: [
      { text: t("The car", "小汽车"), why: t("Same speed: the heavier one has more.", "速度相同：质量大的动能大。") },
      { text: t("They are equal", "相等"), why: t("Their masses differ.", "它们的质量不同。") },
    ],
    reason: t("Same speed, larger mass: **the truck**.", "速度相同、质量大：**卡车**。"),
  },
  {
    q: t(
      "The same car speeds up from 40 km/h to 80 km/h. How does its kinetic energy change?",
      "同一辆汽车从 40 km/h 加速到 80 km/h。它的动能怎样变化？",
    ),
    a: t("It increases", "增大"),
    wrong: [
      { text: t("It stays the same", "不变"), why: t("Its speed rose, so its kinetic energy did too.", "速度增大，动能也增大。") },
      { text: t("It decreases", "减小"), why: t("A faster body has more kinetic energy.", "速度越大动能越大。") },
    ],
    reason: t("Same mass, more speed: it **increases**.", "质量不变、速度增大：动能**增大**。"),
  },
  {
    q: t(
      "In the ball-and-block experiment, what method is used to show kinetic energy?",
      "钢球撞木块实验中，用木块移动的距离反映动能，这用到了什么方法？",
    ),
    a: t("Showing it by its effect: the conversion method", "转换法：通过效果来反映"),
    wrong: [
      {
        text: t("Measuring it directly with a meter", "用仪表直接测量"),
        why: t("No meter reads kinetic energy; its effect is seen.", "没有直接读动能的仪表，看的是它产生的效果。"),
      },
      { text: t("Guessing it", "凭感觉估计"), why: t("The block's distance is a measurement.", "木块移动的距离是测量出来的。") },
    ],
    reason: t(
      "The energy is seen through the work it does: **showing it by its effect: the conversion method**.",
      "通过对木块做功来体现动能：**转换法：通过效果来反映**。",
    ),
  },
  {
    q: t("A bullet is light but very dangerous. Why?", "子弹质量很小，却非常危险。为什么？"),
    a: t("Its very high speed gives it a large kinetic energy", "速度很大，动能很大"),
    wrong: [
      { text: t("It has a large potential energy", "它的势能很大"), why: t("Its danger comes from its speed.", "它的危险来自速度。") },
      { text: t("Its mass is large", "它的质量很大"), why: t("A bullet is light.", "子弹很轻。") },
    ],
    reason: t("**Its very high speed gives it a large kinetic energy.**", "**速度很大，动能很大。**"),
  },
];

const keFactors: KnowledgePointDef = {
  id: "what-kinetic-energy-depends-on",
  title: t("What kinetic energy depends on", "动能的大小跟哪些因素有关"),
  explanation: t(
    `A body that can do work has **energy**. A moving body has **kinetic energy**. In the experiment, a steel ball rolls down a slope and pushes a block: the further the block goes, the more energy the ball had.

- From the same height (same speed), a **heavier** ball pushes further.
- The same ball from **higher up** (faster) pushes further.

So kinetic energy grows with **mass** and with **speed**. The experiment controls variables, and shows energy by its effect, the block's distance.

> **Watch out.** Height is not a factor of kinetic energy itself: it only sets the ball's speed at the bottom.`,
    `物体能够对外做功，就具有**能量**。物体由于运动而具有的能叫做**动能**。实验中钢球从斜面滚下撞击木块，木块被推得越远，钢球的动能越大。

- 从同一高度滚下（速度相同），**质量大**的钢球推得远；
- 同一钢球从**更高处**滚下（速度大），推得远。

所以动能随**质量**和**速度**的增大而增大。实验用了控制变量法，并用木块移动的距离反映动能（转换法）。

> **注意。** 高度本身不是动能的因素，它只决定钢球到达底部时的速度。`,
  ),
  generate: (rng) => fromBank(rng, keBank, t("Kinetic energy grows with mass and with speed.", "动能随质量和速度的增大而增大。")),
};

const peBank: readonly Situation[] = [
  {
    q: t("What does a body's gravitational potential energy depend on?", "重力势能的大小与什么有关？"),
    a: t("Its mass and its height", "质量和被举高的高度"),
    wrong: [
      { text: t("Its mass and its speed", "质量和速度"), why: t("Speed belongs to kinetic energy.", "速度影响的是动能。") },
      {
        text: t("Only its height", "只与高度有关"),
        why: t("A heavier body at the same height has more.", "高度相同时，质量大的重力势能大。"),
      },
    ],
    reason: t(
      "**Its mass and its height**: the greater each is, the more gravitational potential energy.",
      "**质量和被举高的高度**：都越大，重力势能越大。",
    ),
  },
  {
    q: t("What does the elastic potential energy of a spring depend on?", "弹簧的弹性势能与什么有关？"),
    a: t("How much it is stretched or squashed", "弹性形变的大小"),
    wrong: [
      { text: t("How high it is", "它的高度"), why: t("Height belongs to gravitational potential energy.", "高度影响的是重力势能。") },
      { text: t("How fast it moves", "它运动的快慢"), why: t("Speed belongs to kinetic energy.", "速度影响的是动能。") },
    ],
    reason: t(
      "The larger its elastic deformation, the more: **how much it is stretched or squashed**.",
      "弹性形变越大，弹性势能越大：**弹性形变的大小**。",
    ),
  },
  {
    q: t("Why do falling objects from tall buildings cause serious harm?", "高空坠物为什么危害很大？"),
    a: t("High up, they have large gravitational potential energy", "高处的物体重力势能大"),
    wrong: [
      {
        text: t("They are always heavy", "它们都很重"),
        why: t("Even a light object high up has much energy.", "即使很轻的物体，在高处也有很大的能量。"),
      },
      {
        text: t("They have elastic potential energy", "它们有弹性势能"),
        why: t("It is the height that gives them energy.", "是高度使它们具有能量。"),
      },
    ],
    reason: t(
      "**High up, they have large gravitational potential energy**, which becomes kinetic energy as they fall.",
      "**高处的物体重力势能大**，下落时转化为动能。",
    ),
  },
  {
    q: t("Which has elastic potential energy?", "下列哪个具有弹性势能？"),
    a: t("A drawn bow", "拉弯的弓"),
    wrong: [
      {
        text: t("A book on a shelf", "书架上的书"),
        why: t("It has gravitational potential energy, being high up.", "它被举高，具有重力势能。"),
      },
      { text: t("A rolling ball", "滚动的球"), why: t("It has kinetic energy.", "它具有动能。") },
    ],
    reason: t("A bow bent out of shape: **a drawn bow**.", "发生了弹性形变：**拉弯的弓**。"),
  },
  {
    q: t(
      "In the experiment, iron blocks drop onto table legs standing in sand. What shows how much gravitational potential energy a block had?",
      "实验中让铁块落在插在沙中的小桌上。用什么反映铁块重力势能的大小？",
    ),
    a: t("How deep the table legs sink into the sand", "小桌陷入沙中的深度"),
    wrong: [
      {
        text: t("How loud the impact is", "撞击声的大小"),
        why: t("The depth of sinking measures the work done.", "陷入的深度反映做功的多少。"),
      },
      { text: t("How big the block is", "铁块的大小"), why: t("Size is not the measure.", "大小不是衡量的指标。") },
    ],
    reason: t(
      "The more energy, the more work on the table: **how deep the table legs sink into the sand**.",
      "能量越大，对小桌做功越多：**小桌陷入沙中的深度**。",
    ),
  },
  {
    q: t(
      "Two iron blocks of equal mass drop from different heights. Which sinks the table deeper?",
      "两个质量相等的铁块从不同高度落下。哪个使小桌陷得更深？",
    ),
    a: t("The one from higher up", "从高处落下的"),
    wrong: [
      {
        text: t("The one from lower down", "从低处落下的"),
        why: t("More height, more gravitational potential energy.", "越高，重力势能越大。"),
      },
      { text: t("Equally deep", "一样深"), why: t("Their heights differ.", "它们的高度不同。") },
    ],
    reason: t("Same mass, more height: **the one from higher up**.", "质量相同、高度大：**从高处落下的**。"),
  },
  {
    q: t("A stretched rubber band shoots a paper pellet further when stretched more. Why?", "橡皮筋拉得越长，弹出的纸弹越远。为什么？"),
    a: t("Larger deformation, more elastic potential energy", "形变越大，弹性势能越大"),
    wrong: [
      {
        text: t("It gets more gravitational potential energy", "它的重力势能更大"),
        why: t("It is the stretch, not the height, that changes.", "改变的是伸长量，不是高度。"),
      },
      { text: t("The pellet gets heavier", "纸弹变重了"), why: t("The pellet is the same.", "纸弹没有变化。") },
    ],
    reason: t("**Larger deformation, more elastic potential energy.**", "**形变越大，弹性势能越大。**"),
  },
  {
    q: t(
      "A hammer is raised higher before striking a nail. Why does this drive the nail deeper?",
      "把锤子举得更高再砸钉子，钉子被钉得更深。为什么？",
    ),
    a: t("Higher up, it has more gravitational potential energy to turn into work", "举得越高，重力势能越大，能做的功越多"),
    wrong: [
      { text: t("Its mass increases", "锤子质量变大"), why: t("The hammer is the same.", "锤子没有变。") },
      { text: t("It gets elastic potential energy", "它有了弹性势能"), why: t("The hammer is not deformed.", "锤子没有发生形变。") },
    ],
    reason: t("**Higher up, it has more gravitational potential energy to turn into work.**", "**举得越高，重力势能越大，能做的功越多。**"),
  },
  {
    q: t("What are kinetic energy and potential energy together called?", "动能和势能统称为什么？"),
    a: t("Mechanical energy", "机械能"),
    wrong: [
      {
        text: t("Internal energy", "内能"),
        why: t("Internal energy belongs to the molecules inside a body.", "内能是物体内部分子的能量。"),
      },
      { text: t("Chemical energy", "化学能"), why: t("Chemical energy is stored in substances like fuel.", "化学能储存在燃料等物质中。") },
    ],
    reason: t("**Mechanical energy**: kinetic plus potential.", "**机械能**：动能与势能之和。"),
  },
  {
    q: t(
      "A balloon rests on a high shelf. A ball of the same mass rests on the floor. Which has more gravitational potential energy, taking the floor as zero?",
      "气球放在高架子上，同样质量的球放在地上。以地面为零，谁的重力势能大？",
    ),
    a: t("The balloon on the shelf", "架子上的气球"),
    wrong: [
      { text: t("The ball on the floor", "地上的球"), why: t("On the floor its height is zero.", "在地面上，它的高度为零。") },
      { text: t("They are equal", "相等"), why: t("Equal masses, different heights.", "质量相同，高度不同。") },
    ],
    reason: t("Same mass, higher up: **the balloon on the shelf**.", "质量相同、位置高：**架子上的气球**。"),
  },
];

const peFactors: KnowledgePointDef = {
  id: "what-potential-energy-depends-on",
  title: t("What potential energy depends on", "势能的大小跟哪些因素有关"),
  explanation: t(
    `A body has **gravitational potential energy** because it is raised up: the **heavier** it is and the **higher** it is, the more it has. Dropping blocks onto a small table in sand shows it: the deeper the legs sink, the more energy the block had.

A body bent, stretched or squashed has **elastic potential energy**: the **larger its elastic deformation**, the more.

Kinetic and potential energy together are **mechanical energy**.

> **Watch out.** Gravitational potential energy depends on mass and height, not on speed.`,
    `物体由于被举高而具有的能叫**重力势能**：质量越**大**、位置越**高**，重力势能越大。让铁块落在插在沙中的小桌上可以看出：小桌陷得越深，铁块的重力势能越大。

物体由于发生弹性形变而具有的能叫**弹性势能**：**弹性形变越大**，弹性势能越大。

动能和势能统称为**机械能**。

> **注意。** 重力势能与质量和高度有关，与速度无关。`,
  ),
  generate: (rng) =>
    fromBank(rng, peBank, t("Gravitational: mass and height; elastic: deformation.", "重力势能看质量和高度，弹性势能看形变。")),
};

const energyCats = {
  ke: {
    name: t("kinetic energy only", "只有动能"),
    not: t("Ask: is it moving, is it raised, is it bent or stretched?", "问三个问题：它在运动吗？被举高了吗？发生弹性形变了吗？"),
  },
  gpe: {
    name: t("gravitational potential energy only", "只有重力势能"),
    not: t("Ask: is it moving, is it raised, is it bent or stretched?", "问三个问题：它在运动吗？被举高了吗？发生弹性形变了吗？"),
  },
  epe: {
    name: t("elastic potential energy only", "只有弹性势能"),
    not: t("Ask: is it moving, is it raised, is it bent or stretched?", "问三个问题：它在运动吗？被举高了吗？发生弹性形变了吗？"),
  },
  both: {
    name: t("both kinetic and gravitational potential energy", "既有动能又有重力势能"),
    not: t("Ask: is it moving, is it raised, is it bent or stretched?", "问三个问题：它在运动吗？被举高了吗？发生弹性形变了吗？"),
  },
} as const;

const energyCases: readonly Case<keyof typeof energyCats>[] = [
  {
    q: t(
      "A car drives along a level road. Taking the road as zero height, what mechanical energy has it?",
      "汽车在水平公路上行驶。以路面为零高度，它具有什么机械能？",
    ),
    k: "ke",
    reason: t("Moving, at zero height: **kinetic energy only**.", "在运动、高度为零：**只有动能**。"),
  },
  {
    q: t("A flowerpot rests on a balcony. What mechanical energy has it?", "花盆静止放在阳台上。它具有什么机械能？"),
    k: "gpe",
    reason: t("At rest but raised: **gravitational potential energy only**.", "静止但被举高：**只有重力势能**。"),
  },
  {
    q: t(
      "A compressed spring lies on a table. Taking the table as zero height, what mechanical energy has it?",
      "被压缩的弹簧放在桌面上。以桌面为零高度，它具有什么机械能？",
    ),
    k: "epe",
    reason: t(
      "At rest, not raised, but squashed: **elastic potential energy only**.",
      "静止、没有被举高，但发生了形变：**只有弹性势能**。",
    ),
  },
  {
    q: t("An aircraft flies high in the sky. What mechanical energy has it?", "飞机在高空飞行。它具有什么机械能？"),
    k: "both",
    reason: t("Moving and raised: **both kinetic and gravitational potential energy**.", "在运动且被举高：**既有动能又有重力势能**。"),
  },
  {
    q: t("A bird perches still on a branch. What mechanical energy has it?", "小鸟静止停在树枝上。它具有什么机械能？"),
    k: "gpe",
    reason: t("At rest, raised: **gravitational potential energy only**.", "静止、被举高：**只有重力势能**。"),
  },
  {
    q: t(
      "A bowling ball rolls along the lane. Taking the lane as zero height, what mechanical energy has it?",
      "保龄球在球道上滚动。以球道为零高度，它具有什么机械能？",
    ),
    k: "ke",
    reason: t("Moving, at zero height: **kinetic energy only**.", "在运动、高度为零：**只有动能**。"),
  },
  {
    q: t(
      "A drawn bow is held still at ground level, before the arrow is let go. Ignoring its height, what mechanical energy has the bow?",
      "在地面附近拉弯的弓静止着，箭还没射出。不计高度，弓具有什么机械能？",
    ),
    k: "epe",
    reason: t("Bent and at rest: **elastic potential energy only**.", "发生形变且静止：**只有弹性势能**。"),
  },
  {
    q: t("A thrown ball flies through the air. What mechanical energy has it?", "抛出的球在空中飞行。它具有什么机械能？"),
    k: "both",
    reason: t("Moving and raised: **both kinetic and gravitational potential energy**.", "在运动且被举高：**既有动能又有重力势能**。"),
  },
  {
    q: t("A boulder rests on a hilltop. What mechanical energy has it?", "巨石静止在山顶上。它具有什么机械能？"),
    k: "gpe",
    reason: t("At rest, raised: **gravitational potential energy only**.", "静止、被举高：**只有重力势能**。"),
  },
  {
    q: t("A falling raindrop. What mechanical energy has it?", "正在下落的雨滴。它具有什么机械能？"),
    k: "both",
    reason: t(
      "Moving and above the ground: **both kinetic and gravitational potential energy**.",
      "在运动且在地面以上：**既有动能又有重力势能**。",
    ),
  },
  {
    q: t(
      "A wound clockwork spring in a toy on the floor. What mechanical energy has the spring?",
      "地上玩具里上紧的发条。发条具有什么机械能？",
    ),
    k: "epe",
    reason: t("Wound tight, not moving: **elastic potential energy only**.", "被上紧、没有运动：**只有弹性势能**。"),
  },
  {
    q: t(
      "A skater glides across a level rink. Taking the ice as zero height, what mechanical energy has she?",
      "滑冰运动员在水平冰面上滑行。以冰面为零高度，她具有什么机械能？",
    ),
    k: "ke",
    reason: t("Moving, at zero height: **kinetic energy only**.", "在运动、高度为零：**只有动能**。"),
  },
];

const kindOfEnergy: KnowledgePointDef = {
  id: "which-mechanical-energy",
  title: t("Which mechanical energy?", "具有哪种机械能"),
  explanation: t(
    `To tell what mechanical energy a body has, ask three questions:

- Is it **moving**? Then it has kinetic energy.
- Is it **raised** above the chosen zero? Then it has gravitational potential energy.
- Is it **bent, stretched or squashed**? Then it has elastic potential energy.

A plane in flight answers yes to the first two; a book on a shelf only to the second.

> **Watch out.** A body at rest has no kinetic energy, and a body at the zero height has no gravitational potential energy.`,
    `判断物体具有哪种机械能，问三个问题：

- 它在**运动**吗？是，就有动能；
- 它被**举高**了吗（相对于选定的零高度）？是，就有重力势能；
- 它发生**弹性形变**了吗？是，就有弹性势能。

飞行的飞机对前两个问题都回答"是"；书架上的书只对第二个回答"是"。

> **注意。** 静止的物体没有动能；在零高度处的物体没有重力势能。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      energyCats,
      energyCases,
      t(
        "Moving: kinetic; raised: gravitational potential; deformed: elastic potential.",
        "运动：动能；被举高：重力势能；弹性形变：弹性势能。",
      ),
    ),
};

/** kineticPotentialMiddle teaches the factors of kinetic and potential energy and how to tell them apart. */
export const kineticPotentialMiddle: TopicDef = {
  id: "kinetic-and-potential-energy-middle",
  title: t("Kinetic and Potential Energy", "动能和势能"),
  summary: t(
    "Say what kinetic, gravitational potential and elastic potential energy depend on, from experiments, and tell which a body has.",
    "由实验说出动能、重力势能和弹性势能的大小跟哪些因素有关，判断物体具有哪种机械能。",
  ),
  strand: "mechanics",
  prerequisites: ["work-middle"],
  encompasses: [],
  intro: t(
    `A rolling ball can knock down pins, a raised hammer can drive a nail, a drawn bow can shoot an arrow. Each can do work, so each has **energy**.

The ball's comes from its motion, **kinetic energy**; the hammer's from its height, **gravitational potential energy**; the bow's from its bending, **elastic potential energy**.

In this lesson we find, by experiment, what each depends on, and learn to tell them apart.`,
    `滚动的球能撞倒球瓶，举高的锤子能把钉子砸进去，拉弯的弓能把箭射出。它们都能做功，所以都具有**能量**。

球的能量来自运动，叫**动能**；锤子的来自高度，叫**重力势能**；弓的来自弯曲，叫**弹性势能**。

这节课用实验找出它们各自与哪些因素有关，并学会区分它们。`,
  ),
  knowledgePoints: [keFactors, peFactors, kindOfEnergy],
};

// Mechanical energy and its conversion

const convCats = {
  k2g: {
    name: t("kinetic → gravitational potential", "动能转化为重力势能"),
    not: t(
      "Look at what grows and what shrinks: speed for kinetic, height for gravitational, deformation for elastic.",
      "看哪个增大、哪个减小：速度对应动能，高度对应重力势能，形变对应弹性势能。",
    ),
  },
  g2k: {
    name: t("gravitational potential → kinetic", "重力势能转化为动能"),
    not: t(
      "Look at what grows and what shrinks: speed for kinetic, height for gravitational, deformation for elastic.",
      "看哪个增大、哪个减小：速度对应动能，高度对应重力势能，形变对应弹性势能。",
    ),
  },
  e2k: {
    name: t("elastic potential → kinetic", "弹性势能转化为动能"),
    not: t(
      "Look at what grows and what shrinks: speed for kinetic, height for gravitational, deformation for elastic.",
      "看哪个增大、哪个减小：速度对应动能，高度对应重力势能，形变对应弹性势能。",
    ),
  },
  k2e: {
    name: t("kinetic → elastic potential", "动能转化为弹性势能"),
    not: t(
      "Look at what grows and what shrinks: speed for kinetic, height for gravitational, deformation for elastic.",
      "看哪个增大、哪个减小：速度对应动能，高度对应重力势能，形变对应弹性势能。",
    ),
  },
} as const;

const convCases: readonly Case<keyof typeof convCats>[] = [
  {
    q: t(
      "A ball thrown straight up rises, slowing down. What energy changes into what?",
      "竖直上抛的球在上升，速度越来越小。什么能转化为什么能？",
    ),
    k: "k2g",
    reason: t("Slower and higher: **kinetic → gravitational potential**.", "速度变小、高度增加：**动能转化为重力势能**。"),
  },
  {
    q: t(
      "A child slides down a slide, speeding up. Ignoring friction, what energy changes into what?",
      "小孩从滑梯上滑下，越来越快。不计摩擦，什么能转化为什么能？",
    ),
    k: "g2k",
    reason: t("Lower and faster: **gravitational potential → kinetic**.", "高度降低、速度增大：**重力势能转化为动能**。"),
  },
  {
    q: t("A drawn bow shoots an arrow. What energy changes into what?", "拉弯的弓把箭射出。什么能转化为什么能？"),
    k: "e2k",
    reason: t("The bow straightens, the arrow flies: **elastic potential → kinetic**.", "弓恢复原状，箭飞出：**弹性势能转化为动能**。"),
  },
  {
    q: t(
      "A moving ball hits a spring and squashes it, slowing to a stop. What energy changes into what?",
      "运动的小球撞上弹簧并把它压缩，直到停下。什么能转化为什么能？",
    ),
    k: "k2e",
    reason: t("Slower and more squashed: **kinetic → elastic potential**.", "速度变小、形变增大：**动能转化为弹性势能**。"),
  },
  {
    q: t("A roller coaster car runs downhill from the top. What energy changes into what?", "过山车从最高点向下冲。什么能转化为什么能？"),
    k: "g2k",
    reason: t("Lower and faster: **gravitational potential → kinetic**.", "高度降低、速度增大：**重力势能转化为动能**。"),
  },
  {
    q: t("A pendulum swings up from its lowest point. What energy changes into what?", "摆球从最低点向上摆。什么能转化为什么能？"),
    k: "k2g",
    reason: t("Higher and slower: **kinetic → gravitational potential**.", "高度增加、速度减小：**动能转化为重力势能**。"),
  },
  {
    q: t(
      "A trampoline throws a jumper up as it springs back. What energy changes into what, while it springs back?",
      "蹦床恢复原状时把人弹起。这个过程中什么能转化为什么能？",
    ),
    k: "e2k",
    reason: t(
      "The bed straightens, the jumper speeds up: **elastic potential → kinetic**.",
      "蹦床恢复原状，人的速度增大：**弹性势能转化为动能**。",
    ),
  },
  {
    q: t(
      "A falling raindrop speeds up. Ignoring air resistance, what energy changes into what?",
      "下落的雨滴越来越快。不计空气阻力，什么能转化为什么能？",
    ),
    k: "g2k",
    reason: t("Lower and faster: **gravitational potential → kinetic**.", "高度降低、速度增大：**重力势能转化为动能**。"),
  },
  {
    q: t(
      "A satellite moves from its nearest point to Earth out towards its furthest point. What energy changes into what?",
      "卫星从近地点向远地点运行。什么能转化为什么能？",
    ),
    k: "k2g",
    reason: t("Further out and slower: **kinetic → gravitational potential**.", "离地越来越远、速度越来越小：**动能转化为重力势能**。"),
  },
  {
    q: t(
      "A moving car runs into a crash barrier of springs and is stopped. What energy changes into what?",
      "运动的汽车撞上弹簧防撞装置停下。什么能转化为什么能？",
    ),
    k: "k2e",
    reason: t("Slower and more squashed: **kinetic → elastic potential**.", "速度变小、形变增大：**动能转化为弹性势能**。"),
  },
  {
    q: t(
      "A wound-up toy car's spring unwinds, driving the car forward. What energy changes into what?",
      "上紧发条的玩具车，发条放松带动小车前进。什么能转化为什么能？",
    ),
    k: "e2k",
    reason: t(
      "The spring loosens, the car speeds up: **elastic potential → kinetic**.",
      "发条放松，小车速度增大：**弹性势能转化为动能**。",
    ),
  },
  {
    q: t(
      "A cyclist coasts up a slope without pedalling, slowing down. What energy changes into what?",
      "骑车人不蹬车，沿斜坡向上冲，越来越慢。什么能转化为什么能？",
    ),
    k: "k2g",
    reason: t("Higher and slower: **kinetic → gravitational potential**.", "高度增加、速度减小：**动能转化为重力势能**。"),
  },
];

const conversion: KnowledgePointDef = {
  id: "energy-change-in-motion",
  title: t("Which energy turns into which", "机械能的相互转化"),
  explanation: t(
    `Kinetic and potential energy can turn into each other. To tell which way, see what **grows** and what **shrinks**:

- speed falls and height rises: kinetic → gravitational potential;
- height falls and speed rises: gravitational potential → kinetic;
- a bent or squashed body springs back and something speeds up: elastic potential → kinetic, and the reverse when a moving body squashes a spring.

> **Watch out.** The energy that shrinks turns into the energy that grows; name them in that order.`,
    `动能和势能可以相互转化。判断转化方向，看哪个**增大**、哪个**减小**：

- 速度减小、高度增加：动能转化为重力势能；
- 高度降低、速度增大：重力势能转化为动能；
- 弯曲或被压缩的物体恢复原状，使物体速度增大：弹性势能转化为动能；运动物体压缩弹簧则相反。

> **注意。** 是减小的能转化为增大的能，说的时候顺序不能颠倒。`,
  ),
  generate: (rng) =>
    classify(rng, convCats, convCases, t("The energy that shrinks turns into the one that grows.", "减小的能转化为增大的能。")),
};

const pendulumBank: readonly Situation[] = [
  {
    q: t("Ignoring air resistance, where is a swinging pendulum fastest?", "不计空气阻力，摆动的摆球在哪里速度最大？"),
    a: t("At the lowest point", "最低点"),
    wrong: [
      {
        text: t("At the highest points", "最高点"),
        why: t("There it stops for an instant before swinging back.", "在最高点它瞬间静止，然后摆回。"),
      },
      { text: t("Halfway up", "半高处"), why: t("It keeps speeding up all the way down.", "向下摆的过程中一直在加速。") },
    ],
    reason: t("All the potential energy has turned into kinetic energy: **at the lowest point**.", "重力势能全部转化为动能：**最低点**。"),
  },
  {
    q: t(
      "At the highest point of its swing, what energy has a pendulum, ignoring air resistance?",
      "摆球在最高点时具有什么能（不计空气阻力）？",
    ),
    a: t("Only gravitational potential energy, at its largest", "只有重力势能，且最大"),
    wrong: [
      {
        text: t("Only kinetic energy, at its largest", "只有动能，且最大"),
        why: t("At the top it is at rest for an instant.", "在最高点它瞬间静止。"),
      },
      { text: t("No energy at all", "没有能量"), why: t("It is raised, so it has potential energy.", "它被举高，具有重力势能。") },
    ],
    reason: t(
      "At rest and highest: **only gravitational potential energy, at its largest**.",
      "瞬间静止且最高：**只有重力势能，且最大**。",
    ),
  },
  {
    q: t(
      "Ignoring friction and air resistance, how does a pendulum's mechanical energy change as it swings?",
      "不计摩擦和空气阻力，摆球摆动过程中机械能怎样变化？",
    ),
    a: t("It stays the same", "保持不变"),
    wrong: [
      { text: t("It is largest at the bottom", "在最低点最大"), why: t("Only the kinetic part is largest there.", "只是动能在那里最大。") },
      {
        text: t("It slowly falls", "逐渐减小"),
        why: t("Only friction or air resistance would take energy away.", "只有摩擦或空气阻力才会消耗机械能。"),
      },
    ],
    reason: t("Only kinetic and potential energy trade places: **it stays the same**.", "只有动能和势能相互转化：**保持不变**。"),
  },
  {
    q: t("In reality a pendulum swings lower and lower, and stops. Why?", "实际上摆球越摆越低，最后停下。为什么？"),
    a: t("Air resistance and friction turn mechanical energy into internal energy", "空气阻力和摩擦使机械能转化为内能"),
    wrong: [
      {
        text: t("Its energy disappears", "能量消失了"),
        why: t("Energy is not destroyed; it becomes internal energy.", "能量不会消失，而是转化为内能。"),
      },
      { text: t("Gravity gets weaker", "重力变小了"), why: t("Gravity stays the same.", "重力不变。") },
    ],
    reason: t("**Air resistance and friction turn mechanical energy into internal energy.**", "**空气阻力和摩擦使机械能转化为内能。**"),
  },
  {
    q: t("Why is the first hill of a roller coaster the highest?", "过山车的第一个坡为什么最高？"),
    a: t(
      "Its potential energy must carry the car over every later hill despite friction",
      "它的重力势能要使车在有摩擦的情况下越过后面所有的坡",
    ),
    wrong: [
      {
        text: t("To make the ride last longer", "为了让游玩时间更长"),
        why: t("A later hill higher than the first could not be climbed.", "后面的坡若比第一个高，车就上不去。"),
      },
      {
        text: t("To give it more kinetic energy at the top", "使车在坡顶动能更大"),
        why: t("At the top it is slow; the height stores potential energy.", "坡顶车速慢；高度储存的是重力势能。"),
      },
    ],
    reason: t(
      "Mechanical energy only falls because of friction: **its potential energy must carry the car over every later hill despite friction**.",
      "由于摩擦机械能只会减少：**它的重力势能要使车在有摩擦的情况下越过后面所有的坡**。",
    ),
  },
  {
    q: t(
      "A roller coaster car is at the bottom of a dip. Where is its kinetic energy compared with elsewhere on the track?",
      "过山车位于谷底。与轨道其他位置相比，它的动能怎样？",
    ),
    a: t("Largest", "最大"),
    wrong: [
      {
        text: t("Smallest", "最小"),
        why: t("Lowest point: most potential energy has become kinetic.", "最低点：最多的重力势能转化成了动能。"),
      },
      { text: t("Zero", "为零"), why: t("It moves fastest there.", "它在那里运动最快。") },
    ],
    reason: t("Lowest point, fastest: **largest**.", "最低、最快：**最大**。"),
  },
  {
    q: t("A ball dropped onto the floor bounces lower each time. Why?", "皮球落地后弹起，每次都比上次低。为什么？"),
    a: t("Some mechanical energy becomes internal energy at each bounce and in the air", "每次碰撞和在空中运动都有一部分机械能转化为内能"),
    wrong: [
      { text: t("Its mass decreases", "它的质量减小了"), why: t("The ball's mass is unchanged.", "球的质量不变。") },
      {
        text: t("Its elastic potential energy grows", "它的弹性势能增大了"),
        why: t("Energy is lost from the motion, not gained.", "运动中的能量在减少，而不是增加。"),
      },
    ],
    reason: t(
      "**Some mechanical energy becomes internal energy at each bounce and in the air.**",
      "**每次碰撞和在空中运动都有一部分机械能转化为内能。**",
    ),
  },
  {
    q: t(
      "A skydiver falls at a steady speed with her parachute open. How does her mechanical energy change?",
      "跳伞运动员打开降落伞后匀速下落。她的机械能怎样变化？",
    ),
    a: t("It decreases", "减小"),
    wrong: [
      {
        text: t("It stays the same", "不变"),
        why: t("Her kinetic energy is constant while her potential energy falls.", "动能不变，重力势能减小。"),
      },
      { text: t("It increases", "增大"), why: t("Nothing adds energy to her motion.", "没有什么给她增加机械能。") },
    ],
    reason: t(
      "Same speed, less height: it **decreases**; air resistance turns it into internal energy.",
      "速度不变、高度降低：机械能**减小**，空气阻力使它转化为内能。",
    ),
  },
  {
    q: t(
      "A lift carries passengers up at a steady speed. How does their mechanical energy change?",
      "电梯匀速载人上升。乘客的机械能怎样变化？",
    ),
    a: t("It increases", "增大"),
    wrong: [
      {
        text: t("It stays the same", "不变"),
        why: t("Kinetic energy is constant, but potential energy grows.", "动能不变，但重力势能增大。"),
      },
      { text: t("It decreases", "减小"), why: t("They go up, gaining potential energy.", "他们在上升，重力势能增大。") },
    ],
    reason: t(
      "Same speed, more height: it **increases**; the motor supplies the energy.",
      "速度不变、高度增加：机械能**增大**，由电动机提供能量。",
    ),
  },
  {
    q: t(
      "Ignoring air resistance, a ball is thrown up at a slant. How does its speed at the top compare with zero?",
      "不计空气阻力，斜向上抛出一个球。它在最高点的速度是否为零？",
    ),
    a: t("It is not zero; it still moves sideways", "不为零，它还在水平运动"),
    wrong: [
      { text: t("It is zero", "为零"), why: t("Only a ball thrown straight up stops at the top.", "只有竖直上抛的球在最高点速度为零。") },
      { text: t("It is largest there", "在那里最大"), why: t("It is slowest at the top.", "它在最高点速度最小。") },
    ],
    reason: t(
      "**It is not zero; it still moves sideways**, so it keeps some kinetic energy.",
      "**不为零，它还在水平运动**，所以仍有一部分动能。",
    ),
  },
];

const pendulums: KnowledgePointDef = {
  id: "pendulums-and-roller-coasters",
  title: t("Pendulums and roller coasters", "摆球与过山车"),
  explanation: t(
    `A swinging pendulum is **fastest at its lowest point** and **stops for an instant at its highest points**. On a roller coaster, the car is slowest at the tops of hills and fastest at the bottoms of dips.

When only kinetic and potential energy change into each other, the total **mechanical energy stays the same**. In real life, friction and air resistance turn some of it into internal energy, so a pendulum swings lower each time and a roller coaster's first hill must be its highest.

> **Watch out.** Steady speed at changing height means mechanical energy is changing: a parachutist's falls, a lift's passengers' rises.`,
    `摆动的摆球在**最低点速度最大**，在**最高点瞬间静止**。过山车在坡顶最慢，在谷底最快。

只有动能和势能相互转化时，**机械能的总量保持不变**。实际中摩擦和空气阻力会使一部分机械能转化为内能，所以摆球越摆越低，过山车的第一个坡必须最高。

> **注意。** 速度不变而高度变化时，机械能在变化：跳伞运动员匀速下落时机械能减小，电梯里的乘客匀速上升时机械能增大。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      pendulumBank,
      t(
        "Kinetic and potential energy trade places; friction drains the total into internal energy.",
        "动能与势能相互转化；摩擦使机械能转化为内能而减少。",
      ),
    ),
};

const satBank: readonly Situation[] = [
  {
    q: t(
      "A satellite in an elliptical orbit is nearest the Earth. Compared with the rest of its orbit, its speed there is…",
      "沿椭圆轨道运行的卫星位于近地点。与其他位置相比，它在这里的速度……",
    ),
    a: t("largest", "最大"),
    wrong: [
      {
        text: t("smallest", "最小"),
        why: t("Nearest the Earth its potential energy is least, so its kinetic energy is most.", "近地点势能最小，所以动能最大。"),
      },
      { text: t("zero", "为零"), why: t("A satellite never stops in its orbit.", "卫星在轨道上从不停下。") },
    ],
    reason: t("Least potential energy, most kinetic: its speed is **largest**.", "势能最小、动能最大：速度**最大**。"),
  },
  {
    q: t(
      "A satellite moves from its furthest point towards its nearest. What happens to its kinetic and potential energy?",
      "卫星从远地点向近地点运行。动能和势能怎样变化？",
    ),
    a: t("Potential falls, kinetic rises", "势能减小，动能增大"),
    wrong: [
      {
        text: t("Both rise", "都增大"),
        why: t(
          "Total mechanical energy is conserved in space: one rises as the other falls.",
          "太空中机械能守恒：一个增大，另一个就减小。",
        ),
      },
      {
        text: t("Potential rises, kinetic falls", "势能增大，动能减小"),
        why: t("It is coming closer, losing height.", "它在靠近地球，高度在降低。"),
      },
    ],
    reason: t("Closer to Earth: **potential falls, kinetic rises**.", "离地球越来越近：**势能减小，动能增大**。"),
  },
  {
    q: t("Why is a satellite's mechanical energy conserved in orbit?", "卫星在轨道上运行时，机械能为什么守恒？"),
    a: t("There is almost no air, so almost no resistance", "太空中几乎没有空气，几乎没有阻力"),
    wrong: [
      {
        text: t("Its engines keep running", "发动机一直在工作"),
        why: t("A satellite coasts in orbit with its engines off.", "卫星在轨道上关闭发动机滑行。"),
      },
      { text: t("It has no gravity on it", "它不受重力"), why: t("Gravity holds it in its orbit.", "正是引力使它在轨道上运行。") },
    ],
    reason: t(
      "No resistance to turn it into internal energy: **there is almost no air, so almost no resistance**.",
      "没有阻力把它转化为内能：**太空中几乎没有空气，几乎没有阻力**。",
    ),
  },
  {
    q: t("At its furthest point from Earth, a satellite's potential energy is…", "卫星在远地点时，势能……"),
    a: t("largest", "最大"),
    wrong: [
      { text: t("smallest", "最小"), why: t("Further from Earth means more potential energy.", "离地越远，势能越大。") },
      { text: t("zero", "为零"), why: t("It is high above the Earth.", "它在地球上方很高处。") },
    ],
    reason: t("Furthest from Earth: potential energy **largest**.", "离地最远：势能**最大**。"),
  },
  {
    q: t(
      "A rocket carries a satellite up at an increasing speed. How does the satellite's mechanical energy change?",
      "火箭加速把卫星送上天。卫星的机械能怎样变化？",
    ),
    a: t("It increases", "增大"),
    wrong: [
      { text: t("It stays the same", "不变"), why: t("Both its speed and its height grow.", "它的速度和高度都增大。") },
      { text: t("It decreases", "减小"), why: t("The rocket supplies energy to it.", "火箭给它提供了能量。") },
    ],
    reason: t("Faster and higher: it **increases**; the fuel's energy supplies it.", "速度和高度都增大：机械能**增大**，来自燃料的能量。"),
  },
  {
    q: t(
      "A comet swings close past the Sun and out again. Where is it fastest?",
      "彗星绕太阳运行，从远处靠近太阳又离开。它在哪里速度最大？",
    ),
    a: t("Nearest the Sun", "离太阳最近处"),
    wrong: [
      {
        text: t("Furthest from the Sun", "离太阳最远处"),
        why: t("There its potential energy is largest and its kinetic least.", "那里势能最大、动能最小。"),
      },
      {
        text: t("It moves at the same speed everywhere", "各处速度相同"),
        why: t("Energy trades between kinetic and potential as its distance changes.", "随着距离变化，动能和势能相互转化。"),
      },
    ],
    reason: t("Least potential energy, most kinetic: **nearest the Sun**.", "势能最小、动能最大：**离太阳最近处**。"),
  },
  {
    q: t(
      "A satellite's kinetic energy at its nearest point is 5 units more than at its furthest point. How much more potential energy has it at its furthest point?",
      "卫星在近地点的动能比远地点多 5 个单位。它在远地点的势能比近地点多多少？",
    ),
    a: t("5 units", "5 个单位"),
    wrong: [
      {
        text: t("10 units", "10 个单位"),
        why: t("Mechanical energy is conserved: what one loses the other gains.", "机械能守恒：一个减少多少，另一个就增加多少。"),
      },
      { text: t("0 units", "0 个单位"), why: t("The potential energy must make up the difference.", "势能必须补上这个差值。") },
    ],
    reason: t("Mechanical energy is conserved: **5 units**.", "机械能守恒：**5 个单位**。"),
  },
  {
    q: t(
      "A spacecraft re-enters the air and glows hot. What happens to its mechanical energy?",
      "返回舱进入大气层后外壳被烧得通红。它的机械能怎样变化？",
    ),
    a: t("Part of it becomes internal energy, so it decreases", "一部分转化为内能，机械能减小"),
    wrong: [
      { text: t("It stays the same", "保持不变"), why: t("Air resistance now acts on it.", "此时有空气阻力作用。") },
      { text: t("It increases", "增大"), why: t("Nothing adds energy to its motion.", "没有什么给它增加机械能。") },
    ],
    reason: t(
      "Friction with the air: **part of it becomes internal energy, so it decreases**.",
      "与空气摩擦：**一部分转化为内能，机械能减小**。",
    ),
  },
  {
    q: t(
      "A space station circles the Earth in a circular orbit at constant height. How does its kinetic energy change?",
      "空间站在圆形轨道上以不变的高度绕地球运行。它的动能怎样变化？",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      {
        text: t("It rises and falls each orbit", "每圈都时大时小"),
        why: t("At constant height its potential energy, and so its kinetic energy, does not change.", "高度不变，势能不变，动能也不变。"),
      },
      { text: t("It slowly increases", "逐渐增大"), why: t("Nothing changes its height or adds energy.", "高度不变，也没有增加能量。") },
    ],
    reason: t("Constant height, constant speed: **it stays the same**.", "高度不变、速度不变：**不变**。"),
  },
  {
    q: t(
      "When a satellite moves from nearest to furthest point, how does its mechanical energy change?",
      "卫星从近地点运行到远地点，机械能怎样变化？",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      { text: t("It increases", "增大"), why: t("Kinetic energy turns into potential; the total holds.", "动能转化为势能，总量不变。") },
      {
        text: t("It decreases", "减小"),
        why: t("Without air, nothing turns it into internal energy.", "没有空气，没有什么把它转化为内能。"),
      },
    ],
    reason: t("Only kinetic and potential energy trade: **it stays the same**.", "只有动能和势能相互转化：**不变**。"),
  },
];

const satellites: KnowledgePointDef = {
  id: "satellites-and-mechanical-energy",
  title: t("Satellites and mechanical energy", "人造卫星的机械能"),
  explanation: t(
    `A satellite in an elliptical orbit is nearest the Earth at its **perigee** and furthest at its **apogee**. Above the air there is almost no resistance, so its mechanical energy is **conserved**:

- from apogee to perigee, potential energy turns into kinetic: it speeds up;
- from perigee to apogee, kinetic energy turns into potential: it slows down.

So it is **fastest at perigee** and **slowest at apogee**.

> **Watch out.** A rocket launch or a fiery re-entry is not conservation: fuel adds energy, and the air takes it away.`,
    `沿椭圆轨道运行的卫星，离地球最近的点叫**近地点**，最远的点叫**远地点**。在大气层外几乎没有阻力，卫星的机械能**守恒**：

- 从远地点到近地点，势能转化为动能，速度增大；
- 从近地点到远地点，动能转化为势能，速度减小。

所以卫星在**近地点速度最大**，在**远地点速度最小**。

> **注意。** 火箭发射和返回舱进入大气层都不是机械能守恒：燃料增加了能量，空气消耗了能量。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      satBank,
      t("In orbit with no air, mechanical energy is conserved: nearer means faster.", "在没有空气的轨道上机械能守恒：离地越近，速度越大。"),
    ),
};

/** mechanicalEnergyMiddle teaches the conversion of mechanical energy in pendulums, roller coasters and satellites. */
export const mechanicalEnergyMiddle: TopicDef = {
  id: "mechanical-energy-middle",
  title: t("Mechanical Energy and Its Conversion", "机械能及其转化"),
  summary: t(
    "Tell which energy turns into which, explain pendulums and roller coasters, and follow a satellite's energy round its orbit.",
    "判断机械能的转化方向，解释摆球和过山车，分析卫星绕地运行时的能量变化。",
  ),
  strand: "mechanics",
  prerequisites: ["kinetic-and-potential-energy-middle"],
  encompasses: [{ topic: "kinetic-and-potential-energy-middle", weight: 0.3 }],
  intro: t(
    `Let a pendulum go and watch it: down it swings, faster and faster, then up the other side, slower and slower, almost to where it started. Its energy is not lost; it keeps changing between **kinetic** and **potential**.

Roller coasters and satellites do the same, on grander scales. Only friction and air resistance slowly turn mechanical energy into internal energy.

In this lesson we follow energy as it changes form in pendulums, rides and orbits.`,
    `放开一个摆球观察：它向下摆，越来越快，再向另一侧上摆，越来越慢，几乎回到出发的高度。它的能量没有丢失，而是在**动能**和**势能**之间不断转化。

过山车和卫星也是这样，只是规模更大。只有摩擦和空气阻力会使机械能慢慢转化为内能。

这节课跟踪摆球、过山车和卫星的能量转化。`,
  ),
  knowledgePoints: [conversion, pendulums, satellites],
};

// Levers

const armCases = [
  { tilt: 0, at: 120, angle: 60 },
  { tilt: 10, at: -120, angle: 230 },
  { tilt: -10, at: 130, angle: 300 },
  { tilt: 0, at: -125, angle: 130 },
  { tilt: 15, at: 115, angle: 45 },
  { tilt: -15, at: -115, angle: 210 },
  { tilt: 5, at: 125, angle: 320 },
  { tilt: 0, at: -120, angle: 240 },
  { tilt: -5, at: 120, angle: 70 },
  { tilt: 10, at: -130, angle: 110 },
] as const;

const momentArm: KnowledgePointDef = {
  id: "moment-arm-of-a-force",
  title: t("The moment arm of a force", "力臂"),
  explanation: t(
    `A **lever** is a rigid bar that turns about a fixed point. It has five elements:

- the **fulcrum** $O$, the point it turns about;
- the **effort** $F_1$, the force that turns it, and the **load** $F_2$, the force that resists;
- the **effort arm** $L_1$ and **load arm** $L_2$: the **perpendicular distances from $O$ to the lines of action** of the forces.

To draw a moment arm: extend the force's **line of action** (dashed), then draw the perpendicular from $O$ to that line.

> **Watch out.** The moment arm is not the distance from $O$ to where the force acts along the bar, unless the force is at right angles to the bar.`,
    `在力的作用下能绕固定点转动的硬棒叫**杠杆**。杠杆有五要素：

- **支点** $O$：杠杆绕着转动的点；
- **动力** $F_1$：使杠杆转动的力；**阻力** $F_2$：阻碍杠杆转动的力；
- **动力臂** $L_1$ 和**阻力臂** $L_2$：**从支点到力的作用线的距离**。

画力臂：先把力的**作用线**延长（画虚线），再从支点 $O$ 向作用线作垂线。

> **注意。** 力臂不是支点到力的作用点沿杠杆的距离，除非力与杠杆垂直。`,
  ),
  generate(rng) {
    const c = rng.cycle(armCases);
    const armIsA = rng.cycle([true, false, true, false, false, true, false, true, true, false]);
    const [arm, along]: readonly ["a" | "b", "a" | "b"] = armIsA ? ["a", "b"] : ["b", "a"];
    const f = rng.cycle(["F", "F₁", "F₂", "P", "T", "F", "F₁", "F₂", "P", "T"]);
    const seg = { a: t("Segment a", "线段 a"), b: t("Segment b", "线段 b") };
    const names = { arm: seg[arm], along: seg[along], arrow: t(`The length of the arrow ${f}`, `箭头 ${f} 的长度`) };
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `A lever turns about the fulcrum O. Which marked length is the moment arm of the force ${f}?`,
          `杠杆绕支点 O 转动。图中标出的哪个长度是力 ${f} 的力臂？`,
        ),
        correct: names.arm,
        wrong: [
          {
            text: names.along,
            why: t(
              `Segment ${along} runs from O to where ${f} acts, along the lever; it is not perpendicular to ${f}'s line of action.`,
              `线段 ${along} 是从 O 沿杠杆到 ${f} 作用点的距离，不垂直于 ${f} 的作用线。`,
            ),
          },
          {
            text: names.arrow,
            why: t("An arrow's length shows the size of the force, not a distance from O.", "箭头的长度表示力的大小，不是到支点的距离。"),
          },
        ],
        order: [seg.a, seg.b, names.arrow],
        solution: withCheck(
          t(
            `Extend ${f}'s line of action (dashed). The moment arm is the perpendicular from O to that line: **segment ${arm}**, which meets the line at a right angle.`,
            `延长 ${f} 的作用线（虚线）。力臂是从 O 到作用线的垂线段：**线段 ${arm}**，它与作用线垂直。`,
          ),
          t(
            `Segment ${arm} meets the dashed line at the right-angle mark; segment ${along} lies along the lever. ✓`,
            `线段 ${arm} 与虚线交于直角标记处；线段 ${along} 沿着杠杆。✓`,
          ),
        ),
      }),
      figure: fig(
        leverArm({ ...c, label: f, arm, along }),
        `A lever on a fulcrum O with a slanted force ${f}; segment ${along} runs along the lever from O to where ${f} acts, and segment ${arm} runs from O at right angles to ${f}'s dashed line of action.`,
        `支点为 O 的杠杆，受斜向的力 ${f}；线段 ${along} 沿杠杆从 O 到 ${f} 的作用点，线段 ${arm} 从 O 垂直于 ${f} 的作用线（虚线）。`,
      ),
    };
  },
};

const levers = [
  { F1: 20, L1: 60, F2: 60, L2: 20, ask: "F2" },
  { F1: 10, L1: 80, F2: 40, L2: 20, ask: "F1" },
  { F1: 30, L1: 40, F2: 80, L2: 15, ask: "L2" },
  { F1: 15, L1: 60, F2: 45, L2: 20, ask: "L1" },
  { F1: 50, L1: 30, F2: 75, L2: 20, ask: "F2" },
  { F1: 12, L1: 50, F2: 30, L2: 20, ask: "F1" },
  { F1: 40, L1: 45, F2: 120, L2: 15, ask: "L2" },
  { F1: 25, L1: 80, F2: 100, L2: 20, ask: "L1" },
  { F1: 8, L1: 75, F2: 30, L2: 20, ask: "F2" },
  { F1: 60, L1: 20, F2: 40, L2: 30, ask: "F1" },
  { F1: 18, L1: 50, F2: 45, L2: 20, ask: "L2" },
  { F1: 35, L1: 40, F2: 70, L2: 20, ask: "L1" },
] as const;

const leverBalance: KnowledgePointDef = {
  id: "lever-balance-condition",
  title: t("The balance condition of a lever", "杠杆的平衡条件"),
  explanation: t(
    `A lever at rest, or turning steadily, is **in balance**. Experiments show that then
$$F_1 L_1 = F_2 L_2:$$
effort times effort arm equals load times load arm. Any one of the four can be found from the other three: if $F_1 = 20\\ \\mathrm{N}$, $L_1 = 60\\ \\mathrm{cm}$ and $L_2 = 20\\ \\mathrm{cm}$, then $F_2 = \\frac{20 \\times 60}{20} = 60\\ \\mathrm{N}$.

> **Watch out.** The arms must be in the same unit on both sides; they need not be metres, since only their ratio counts.`,
    `杠杆静止或匀速转动时处于**平衡状态**。实验表明，此时
$$F_1 L_1 = F_2 L_2，$$
即动力 × 动力臂 = 阻力 × 阻力臂。已知其中三个量，就能求出第四个：若 $F_1 = 20\\ \\mathrm{N}$、$L_1 = 60\\ \\mathrm{cm}$、$L_2 = 20\\ \\mathrm{cm}$，则 $F_2 = \\frac{20 \\times 60}{20} = 60\\ \\mathrm{N}$。

> **注意。** 两边的力臂单位要相同，不一定要化成米，因为只与它们的比值有关。`,
  ),
  generate(rng) {
    const c = rng.cycle(levers);
    const total = c.L1 + c.L2;
    const known = (k: string, v: string, name: string) => (c.ask === k ? `${name} = ?` : v);
    const labels = {
      F1: known("F1", `F₁ = ${c.F1} N`, "F₁"),
      F2: known("F2", `F₂ = ${c.F2} N`, "F₂"),
      L1: c.ask === "L1" ? "L₁ = ?" : "L₁",
      L2: c.ask === "L2" ? "L₂ = ?" : "L₂",
    };
    const answer = n(c[c.ask]);
    const unit = c.ask.startsWith("F") ? "N" : "cm";
    const names = {
      F1: t("the effort F₁", "动力 F₁"),
      F2: t("the load F₂", "阻力 F₂"),
      L1: t("the effort arm L₁", "动力臂 L₁"),
      L2: t("the load arm L₂", "阻力臂 L₂"),
    };
    const given = (["F1", "L1", "F2", "L2"] as const).filter((k) => k !== c.ask);
    const shown = (k: "F1" | "F2" | "L1" | "L2") => `${k[0]}${k[1] === "1" ? "₁" : "₂"} = ${c[k]} ${k.startsWith("F") ? "N" : "cm"}`;
    const wrongVal =
      c.ask === "F2"
        ? n(c.F1).mul(n(c.L2)).div(n(c.L1))
        : c.ask === "F1"
          ? n(c.F2).mul(n(c.L1)).div(n(c.L2))
          : c.ask === "L2"
            ? n(c.L1).mul(n(c.F2)).div(n(c.F1))
            : n(c.L2).mul(n(c.F1)).div(n(c.F2));
    const ql = (k: "F1" | "F2" | "L1" | "L2") => `${k[0]}_${k[1]}`;
    return {
      ...quantityProblem({
        prompt: t(
          `The lever in the figure is balanced, with ${given.map(shown).join(", ")}. Find ${names[c.ask].en}.`,
          `图中杠杆处于平衡状态，${given.map(shown).join("，")}。求${names[c.ask]["zh-CN"]}。`,
        ),
        answer,
        unit,
        mistakes: wrongVal.eq(answer)
          ? []
          : [{ value: wrongVal, why: t("Pair each force with its own arm: F₁L₁ = F₂L₂.", "每个力要乘它自己的力臂：F₁L₁ = F₂L₂。") }],
        solution: withCheck(
          t(
            `$F_1 L_1 = F_2 L_2$, so $${ql(c.ask)} = ${c.ask === "F1" ? `\\dfrac{F_2 L_2}{L_1} = \\dfrac{${c.F2} \\times ${c.L2}}{${c.L1}}` : c.ask === "F2" ? `\\dfrac{F_1 L_1}{L_2} = \\dfrac{${c.F1} \\times ${c.L1}}{${c.L2}}` : c.ask === "L1" ? `\\dfrac{F_2 L_2}{F_1} = \\dfrac{${c.F2} \\times ${c.L2}}{${c.F1}}` : `\\dfrac{F_1 L_1}{F_2} = \\dfrac{${c.F1} \\times ${c.L1}}{${c.F2}}`} = ${qty(answer, unit)}$.`,
            `由 $F_1 L_1 = F_2 L_2$，$${ql(c.ask)} = ${c.ask === "F1" ? `\\dfrac{F_2 L_2}{L_1} = \\dfrac{${c.F2} \\times ${c.L2}}{${c.L1}}` : c.ask === "F2" ? `\\dfrac{F_1 L_1}{L_2} = \\dfrac{${c.F1} \\times ${c.L1}}{${c.L2}}` : c.ask === "L1" ? `\\dfrac{F_2 L_2}{F_1} = \\dfrac{${c.F2} \\times ${c.L2}}{${c.F1}}` : `\\dfrac{F_1 L_1}{F_2} = \\dfrac{${c.F1} \\times ${c.L1}}{${c.F2}}`} = ${qty(answer, unit)}$。`,
          ),
          t(
            `$${c.F1} \\times ${c.L1} = ${c.F1 * c.L1}$ and $${c.F2} \\times ${c.L2} = ${c.F2 * c.L2}$: equal. ✓`,
            `$${c.F1} \\times ${c.L1} = ${c.F1 * c.L1}$，$${c.F2} \\times ${c.L2} = ${c.F2 * c.L2}$：相等。✓`,
          ),
        ),
      }),
      figure: fig(
        beam({
          length: total,
          pivot: c.L1,
          loads: [
            { at: 0, kind: "down", label: labels.F1, accent: c.ask === "F1" },
            { at: total, kind: "down", label: labels.F2, accent: c.ask === "F2" },
          ],
          spans: [
            { from: 0, to: c.L1, label: labels.L1 },
            { from: c.L1, to: total, label: labels.L2 },
          ],
        }),
        "A lever on a pivot with a downward force at each end and the two arms marked below it.",
        "支点上的杠杆，两端各受一个向下的力，下方标出两个力臂。",
      ),
    };
  },
};

const leverCats = {
  saving: {
    name: t("a force-saving lever", "省力杠杆"),
    not: t(
      "Compare the arms: effort arm longer saves force; shorter saves distance; equal does neither.",
      "比较力臂：动力臂长的省力；短的省距离；相等的既不省力也不省距离。",
    ),
  },
  distance: {
    name: t("a distance-saving lever", "费力杠杆"),
    not: t(
      "Compare the arms: effort arm longer saves force; shorter saves distance; equal does neither.",
      "比较力臂：动力臂长的省力；短的省距离；相等的既不省力也不省距离。",
    ),
  },
  equal: {
    name: t("an equal-arm lever", "等臂杠杆"),
    not: t(
      "Compare the arms: effort arm longer saves force; shorter saves distance; equal does neither.",
      "比较力臂：动力臂长的省力；短的省距离；相等的既不省力也不省距离。",
    ),
  },
} as const;

const leverCases: readonly Case<keyof typeof leverCats>[] = [
  {
    q: t("A crowbar levers up a heavy stone. What kind of lever is it?", "用撬棒撬起大石头。撬棒是哪种杠杆？"),
    k: "saving",
    reason: t("Effort arm longer than load arm: **a force-saving lever**.", "动力臂大于阻力臂：**省力杠杆**。"),
  },
  {
    q: t("A pair of tweezers picks up a stamp. What kind of lever is it?", "用镊子夹邮票。镊子是哪种杠杆？"),
    k: "distance",
    reason: t(
      "The fingers press near the hinge; effort arm shorter: **a distance-saving lever**.",
      "手指压在靠近支点处，动力臂较短：**费力杠杆**。",
    ),
  },
  {
    q: t("A laboratory balance. What kind of lever is it?", "实验室用的天平。它是哪种杠杆？"),
    k: "equal",
    reason: t("Both arms are equal: **an equal-arm lever**.", "两臂相等：**等臂杠杆**。"),
  },
  {
    q: t("A bottle opener lifts a cap. What kind of lever is it?", "用开瓶器开瓶盖。开瓶器是哪种杠杆？"),
    k: "saving",
    reason: t("The hand is far from the fulcrum: **a force-saving lever**.", "手离支点远：**省力杠杆**。"),
  },
  {
    q: t("A fishing rod lifts a fish. What kind of lever is it?", "用钓鱼竿钓鱼。钓鱼竿是哪种杠杆？"),
    k: "distance",
    reason: t("The pulling hand is close to the fulcrum hand: **a distance-saving lever**.", "拉竿的手离支点近：**费力杠杆**。"),
  },
  {
    q: t("A seesaw with the pivot in the middle. What kind of lever is it?", "支点在中间的跷跷板。它是哪种杠杆？"),
    k: "equal",
    reason: t("Equal arms either side: **an equal-arm lever**.", "两边力臂相等：**等臂杠杆**。"),
  },
  {
    q: t("A wheelbarrow carries soil. What kind of lever is it?", "用独轮车运土。独轮车是哪种杠杆？"),
    k: "saving",
    reason: t(
      "The handles are far from the wheel, the load near it: **a force-saving lever**.",
      "车把离车轮远，货物离车轮近：**省力杠杆**。",
    ),
  },
  {
    q: t("Chopsticks pick up food. What kind of lever are they?", "用筷子夹菜。筷子是哪种杠杆？"),
    k: "distance",
    reason: t("The fingers are nearer the fulcrum than the food: **a distance-saving lever**.", "手指离支点比食物近：**费力杠杆**。"),
  },
  {
    q: t("A fixed pulley. What kind of lever is it?", "定滑轮。它相当于哪种杠杆？"),
    k: "equal",
    reason: t("Both arms are the wheel's radius: **an equal-arm lever**.", "两个力臂都等于轮的半径：**等臂杠杆**。"),
  },
  {
    q: t(
      "Garden shears for cutting thick branches have long handles. What kind of lever are they?",
      "剪粗树枝用的修枝剪手柄很长。它是哪种杠杆？",
    ),
    k: "saving",
    reason: t("Long handles, branch near the hinge: **a force-saving lever**.", "手柄长，树枝靠近转轴：**省力杠杆**。"),
  },
  {
    q: t(
      "The forearm lifts a dumbbell, the biceps pulling near the elbow. What kind of lever is it?",
      "前臂举起哑铃，肱二头肌在肘部附近拉。前臂是哪种杠杆？",
    ),
    k: "distance",
    reason: t("The muscle pulls close to the elbow: **a distance-saving lever**.", "肌肉的拉力靠近肘关节：**费力杠杆**。"),
  },
  {
    q: t("A nutcracker cracks a walnut. What kind of lever is it?", "用核桃夹夹核桃。核桃夹是哪种杠杆？"),
    k: "saving",
    reason: t("The nut sits near the hinge, the hand far away: **a force-saving lever**.", "核桃靠近转轴，手离转轴远：**省力杠杆**。"),
  },
];

const kindsOfLevers: KnowledgePointDef = {
  id: "kinds-of-levers",
  title: t("Kinds of levers", "杠杆的分类"),
  explanation: t(
    `From $F_1 L_1 = F_2 L_2$:

- effort arm **longer** than load arm, $L_1 > L_2$: the effort is smaller than the load, a **force-saving lever** (crowbar, bottle opener, wheelbarrow), but the hand moves further;
- effort arm **shorter**, $L_1 < L_2$: a **distance-saving lever**, which takes more force but moves the load further and faster (tweezers, fishing rod, chopsticks);
- arms **equal**: an **equal-arm lever**, saving neither (balance, fixed pulley).

> **Watch out.** No lever saves both force and distance.`,
    `由 $F_1 L_1 = F_2 L_2$：

- 动力臂**大于**阻力臂 $L_1 > L_2$：动力小于阻力，是**省力杠杆**（撬棒、开瓶器、独轮车），但手移动的距离更大；
- 动力臂**小于**阻力臂 $L_1 < L_2$：是**费力杠杆**，费力但省距离（镊子、钓鱼竿、筷子）；
- 两臂**相等**：**等臂杠杆**，既不省力也不省距离（天平、定滑轮）。

> **注意。** 没有既省力又省距离的杠杆。`,
  ),
  generate: (rng) => classify(rng, leverCats, leverCases, t("Compare the effort arm with the load arm.", "比较动力臂和阻力臂。")),
};

/** leversMiddle teaches the elements of a lever, moment arms, the balance condition and kinds of levers. */
export const leversMiddle: TopicDef = {
  id: "levers-middle",
  title: t("Levers", "杠杆"),
  summary: t(
    "Find the moment arm of a force, use F₁L₁ = F₂L₂, and tell force-saving, distance-saving and equal-arm levers apart.",
    "找出力的力臂，运用 F₁L₁ = F₂L₂，区分省力、费力和等臂杠杆。",
  ),
  strand: "mechanics",
  prerequisites: ["balanced-forces-middle"],
  encompasses: [],
  intro: t(
    `"Give me a place to stand and I will move the Earth," Archimedes is said to have boasted. A long enough lever lets a small force balance a huge one.

Crowbars, scissors, chopsticks and seesaws are all levers: rigid bars turning about a fulcrum. What matters is not only the forces but how far their lines of action are from the fulcrum, their **moment arms**.

In this lesson we draw moment arms, use the balance condition $F_1 L_1 = F_2 L_2$, and sort levers into kinds.`,
    `相传阿基米德说过："给我一个支点，我就能撬动地球。"足够长的杠杆能使很小的力与很大的力平衡。

撬棒、剪刀、筷子和跷跷板都是杠杆：绕支点转动的硬棒。起作用的不只是力的大小，还有力的作用线离支点多远，即**力臂**。

这节课画力臂，运用杠杆平衡条件 $F_1 L_1 = F_2 L_2$，并给杠杆分类。`,
  ),
  knowledgePoints: [momentArm, leverBalance, kindsOfLevers],
};

// Pulleys

const pulleyBank: readonly Situation[] = [
  {
    q: t("What does a fixed pulley do?", "定滑轮有什么作用？"),
    a: t("It changes the direction of the force, but saves no force", "能改变力的方向，但不省力"),
    wrong: [
      { text: t("It halves the force needed", "能省一半的力"), why: t("That is a movable pulley.", "那是动滑轮。") },
      { text: t("It saves both force and distance", "既省力又省距离"), why: t("No machine saves both.", "没有既省力又省距离的机械。") },
    ],
    reason: t(
      "An equal-arm lever: **it changes the direction of the force, but saves no force**.",
      "等臂杠杆：**能改变力的方向，但不省力**。",
    ),
  },
  {
    q: t(
      "Ignoring friction and the pulley's weight, what force lifts a load G with one movable pulley?",
      "不计摩擦和滑轮重，用一个动滑轮提起重为 G 的物体需要多大的力？",
    ),
    a: t("G/2", "G/2"),
    wrong: [
      { text: t("G", "G"), why: t("Two strands share the load.", "两段绳子分担物重。") },
      { text: t("2G", "2G"), why: t("A movable pulley saves force; it does not double it.", "动滑轮省力，不会使力加倍。") },
    ],
    reason: t("Two strands hold it up: **G/2**.", "两段绳子承担物重：**G/2**。"),
  },
  {
    q: t("A movable pulley lifts a load 1 m. How far must the rope's free end move?", "用动滑轮把物体提高 1 m，绳子自由端要移动多远？"),
    a: t("2 m", "2 m"),
    wrong: [
      { text: t("1 m", "1 m"), why: t("Both strands shorten by 1 m.", "两段绳子都要缩短 1 m。") },
      { text: t("0.5 m", "0.5 m"), why: t("A force-saving machine costs distance, not saves it.", "省力的机械要费距离，而不是省距离。") },
    ],
    reason: t("Force saved, distance paid: **2 m**.", "省力就要费距离：**2 m**。"),
  },
  {
    q: t("Why is a fixed pulley used at the top of a flagpole?", "旗杆顶端为什么用定滑轮？"),
    a: t("So the flag can be raised by pulling down", "向下拉绳就能使旗子上升"),
    wrong: [
      { text: t("To halve the force", "为了省一半力"), why: t("A fixed pulley saves no force.", "定滑轮不省力。") },
      {
        text: t("To make the flag rise faster", "使旗子升得更快"),
        why: t("The flag moves as fast as the rope.", "旗子和绳子移动得一样快。"),
      },
    ],
    reason: t("It changes the direction: **so the flag can be raised by pulling down**.", "它改变了力的方向：**向下拉绳就能使旗子上升**。"),
  },
  {
    q: t("Why does a block and tackle combine fixed and movable pulleys?", "滑轮组为什么要把定滑轮和动滑轮组合在一起？"),
    a: t("To save force and to change its direction", "既能省力，又能改变力的方向"),
    wrong: [
      { text: t("To save distance", "为了省距离"), why: t("A block and tackle costs distance.", "滑轮组要费距离。") },
      {
        text: t("To make it look stronger", "为了看起来更结实"),
        why: t("Each kind of pulley has its own use.", "每种滑轮都有自己的作用。"),
      },
    ],
    reason: t(
      "Movable pulleys save force, fixed ones turn it: **to save force and to change its direction**.",
      "动滑轮省力，定滑轮改变方向：**既能省力，又能改变力的方向**。",
    ),
  },
  {
    q: t("How do you count n for a block and tackle?", "怎样确定滑轮组承担物重的绳子段数 n？"),
    a: t("Count the strands attached to the movable pulleys or the lower block", "数与动滑轮（下面的滑轮框）相连的绳子段数"),
    wrong: [
      { text: t("Count all the pulleys", "数滑轮的个数"), why: t("Strands, not pulleys, share the load.", "分担物重的是绳子，不是滑轮。") },
      {
        text: t("Count every strand, the free end included", "数所有绳子，包括自由端"),
        why: t(
          "A free end pulled down over a fixed pulley does not hold up the lower block.",
          "向下拉、绕过定滑轮的自由端不承担下面滑轮框的重。",
        ),
      },
    ],
    reason: t(
      "**Count the strands attached to the movable pulleys or the lower block.**",
      "**数与动滑轮（下面的滑轮框）相连的绳子段数。**",
    ),
  },
  {
    q: t("What kind of lever is a movable pulley?", "动滑轮相当于什么杠杆？"),
    a: t("A lever whose effort arm is twice its load arm", "动力臂是阻力臂 2 倍的杠杆"),
    wrong: [
      { text: t("An equal-arm lever", "等臂杠杆"), why: t("That is a fixed pulley.", "那是定滑轮。") },
      { text: t("A distance-saving lever", "费力杠杆"), why: t("A movable pulley saves force.", "动滑轮省力。") },
    ],
    reason: t(
      "Its arms are the diameter and the radius: **a lever whose effort arm is twice its load arm**.",
      "力臂分别是直径和半径：**动力臂是阻力臂 2 倍的杠杆**。",
    ),
  },
  {
    q: t(
      "A rope is pulled over a fixed pulley at different angles to lift the same load. How do the pulls compare, ignoring friction?",
      "通过定滑轮沿不同方向拉绳提起同一物体。不计摩擦，拉力的大小有什么关系？",
    ),
    a: t("They are all equal", "都相等"),
    wrong: [
      {
        text: t("The vertical pull is smallest", "竖直向下拉最省力"),
        why: t("A fixed pulley's arms are always the radius, whatever the angle.", "无论什么方向，定滑轮的两个力臂都是半径。"),
      },
      { text: t("The slanted pull is smallest", "斜着拉最省力"), why: t("The arm stays the radius.", "力臂始终是半径。") },
    ],
    reason: t("Both arms are always the radius: **they are all equal**.", "两个力臂总是半径：**都相等**。"),
  },
  {
    q: t("Which simple machine is a winding wheel on a well, turned by a handle?", "井上用摇把转动的辘轳，属于哪种简单机械？"),
    a: t("A wheel and axle", "轮轴"),
    wrong: [
      {
        text: t("A fixed pulley", "定滑轮"),
        why: t("The handle turns a circle larger than the axle: a wheel and axle.", "摇把转过的圆比轴大：是轮轴。"),
      },
      { text: t("An inclined plane", "斜面"), why: t("It turns about an axle.", "它绕轴转动。") },
    ],
    reason: t("A large wheel turning a small axle: **a wheel and axle**, which saves force.", "大轮带动小轴：**轮轴**，可以省力。"),
  },
  {
    q: t("Why do mountain roads wind back and forth instead of going straight up?", "盘山公路为什么修得弯弯曲曲，而不是笔直向上？"),
    a: t("A longer, gentler slope takes less force", "斜面越长越缓越省力"),
    wrong: [
      { text: t("To make the road shorter", "为了使路程更短"), why: t("Winding makes it longer.", "弯曲使路更长。") },
      {
        text: t("To save work", "为了省功"),
        why: t("No machine saves work; it trades force for distance.", "任何机械都不省功；它用距离换力。"),
      },
    ],
    reason: t("An inclined plane: **a longer, gentler slope takes less force**.", "斜面：**斜面越长越缓越省力**。"),
  },
];

const fixedAndMovable: KnowledgePointDef = {
  id: "fixed-and-movable-pulleys",
  title: t("Fixed and movable pulleys", "定滑轮和动滑轮"),
  explanation: t(
    `A **fixed pulley** turns on an axle that stays put. It is an equal-arm lever: it **changes the direction** of the force but **saves no force**.

A **movable pulley** rises with the load. It is a lever whose effort arm is twice its load arm: ignoring friction and its own weight, it **halves the force**, but the rope's end moves **twice as far**.

A **block and tackle** combines both: it saves force and changes its direction. Wheels and axles and inclined planes are other simple machines that save force at the cost of distance.

> **Watch out.** No machine saves both force and distance, so none saves work.`,
    `轴固定不动的滑轮叫**定滑轮**。它是等臂杠杆：能**改变力的方向**，但**不省力**。

轴随物体一起移动的滑轮叫**动滑轮**。它相当于动力臂是阻力臂 2 倍的杠杆：不计摩擦和滑轮重时，**省一半的力**，但绳子自由端移动的距离是物体的 **2 倍**。

**滑轮组**由定滑轮和动滑轮组成，既能省力又能改变力的方向。轮轴和斜面也是省力但费距离的简单机械。

> **注意。** 没有既省力又省距离的机械，所以任何机械都不省功。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      pulleyBank,
      t("Fixed: turns the force; movable: halves it and doubles the distance.", "定滑轮改变方向；动滑轮省一半力、费一倍距离。"),
    ),
};

const tackles = [
  { n: 2, G: 400, g: 20 },
  { n: 3, G: 570, g: 30 },
  { n: 4, G: 760, g: 40 },
  { n: 5, G: 960, g: 40 },
  { n: 2, G: 180, g: 20 },
  { n: 3, G: 840, g: 60 },
  { n: 4, G: 1160, g: 40 },
  { n: 5, G: 480, g: 20 },
  { n: 2, G: 90, g: 10 },
  { n: 3, G: 270, g: 30 },
  { n: 4, G: 340, g: 60 },
  { n: 5, G: 1450, g: 50 },
] as const;

const pullOnTackle: KnowledgePointDef = {
  id: "pull-on-a-pulley-block",
  title: t("The pull on a block and tackle", "滑轮组的拉力"),
  explanation: t(
    `In a block and tackle, the load and the movable pulleys hang from $n$ strands of one rope, each pulling with the same force. Ignoring friction and the rope's weight, the pull on the free end is
$$F = \\frac{G + G_{\\text{pulley}}}{n}.$$
To find $n$, count the strands attached to the **lower block**. With $n = 3$, a $570\\ \\mathrm{N}$ load and $30\\ \\mathrm{N}$ of movable pulley: $F = \\frac{600}{3} = 200\\ \\mathrm{N}$.

> **Watch out.** A free end pulled down over a fixed pulley does not hold up the lower block; do not count it.`,
    `滑轮组中，物体和动滑轮由同一根绳子的 $n$ 段承担，每段的拉力相同。不计摩擦和绳重时，绳子自由端的拉力为
$$F = \\frac{G + G_{\\text{动}}}{n}。$$
$n$ 是与**下面滑轮框（动滑轮）**相连的绳子段数。若 $n = 3$，物重 $570\\ \\mathrm{N}$，动滑轮重 $30\\ \\mathrm{N}$：$F = \\frac{600}{3} = 200\\ \\mathrm{N}$。

> **注意。** 绕过定滑轮向下拉的自由端不承担下面滑轮框的重，不要算进去。`,
  ),
  generate(rng) {
    const c = rng.cycle(tackles);
    const F = n(c.G + c.g).div(n(c.n));
    return {
      ...quantityProblem({
        prompt: t(
          `The block and tackle in the figure lifts a load of ${c.G} N; its movable pulleys weigh ${c.g} N in all. Ignoring friction and the rope's weight, what pull F on the free end lifts the load at a steady speed?`,
          `用图中的滑轮组提起重 ${c.G} N 的物体，动滑轮共重 ${c.g} N。不计摩擦和绳重，匀速提起物体时绳子自由端的拉力 F 是多少？`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          { value: n(c.G).div(n(c.n)), why: t("The movable pulleys are lifted too: add their weight.", "动滑轮也被提起，要加上它的重。") },
          {
            value: n(c.G + c.g).div(n(c.n + 1)),
            why: t("Count only the strands attached to the lower block, not the free end.", "只数与下面滑轮框相连的绳子，不算自由端。"),
          },
          ...(c.n > 2
            ? [
                {
                  value: n(c.G + c.g).div(n(c.n - 1)),
                  why: t(
                    "Count every strand attached to the lower block, the tied end included.",
                    "与下面滑轮框相连的每段绳子都要数，包括系在上面的那一段。",
                  ),
                },
              ]
            : []),
        ],
        solution: withCheck(
          t(
            `${c.n} strands hold up the lower block, so $F = \\dfrac{G + G_{\\text{pulley}}}{n} = \\dfrac{${c.G} + ${c.g}}{${c.n}} = ${qty(F, "N")}$.`,
            `与下面滑轮框相连的绳子有 ${c.n} 段，所以 $F = \\dfrac{G + G_{\\text{动}}}{n} = \\dfrac{${c.G} + ${c.g}}{${c.n}} = ${qty(F, "N")}$。`,
          ),
          t(
            `$${c.n} \\times ${show(F)} = ${c.G + c.g}\\ \\mathrm{N}$, the load and pulleys together. ✓`,
            `$${c.n} \\times ${show(F)} = ${c.G + c.g}\\ \\mathrm{N}$，等于物重加动滑轮重。✓`,
          ),
        ),
      }),
      figure: fig(
        pulleyBlock({ strands: c.n, load: "G", force: "F" }),
        `A block and tackle: ${c.n} strands of rope hold up the lower block with the load G, and the free end is pulled down with force F.`,
        `滑轮组：${c.n} 段绳子承担下面挂着物体 G 的滑轮框，绳子自由端用力 F 向下拉。`,
      ),
    };
  },
};

const ropeCases = [
  { n: 2, h: "1.5", ask: "s" },
  { n: 3, h: "2", ask: "s" },
  { n: 4, h: "0.5", ask: "h" },
  { n: 5, h: "2", ask: "s" },
  { n: 3, h: "1.2", ask: "h" },
  { n: 2, h: "3", ask: "h" },
  { n: 4, h: "2.5", ask: "s" },
  { n: 5, h: "0.8", ask: "h" },
  { n: 3, h: "4", ask: "s" },
  { n: 2, h: "0.6", ask: "s" },
  { n: 4, h: "1.5", ask: "h" },
  { n: 5, h: "3", ask: "s" },
] as const;

const ropeDistance: KnowledgePointDef = {
  id: "rope-and-load-distance",
  title: t("How far the rope moves", "绳子自由端移动的距离"),
  explanation: t(
    `When the load rises $h$, each of the $n$ strands holding the lower block shortens by $h$, so the rope's free end moves
$$s = n h,$$
and moves $n$ times as fast as the load. With $n = 3$, lifting a load $2\\ \\mathrm{m}$ means pulling $6\\ \\mathrm{m}$ of rope.

> **Watch out.** The force is divided by $n$ but the distance is multiplied by $n$: a block and tackle saves force, never work.`,
    `物体上升 $h$ 时，承担下面滑轮框的 $n$ 段绳子都要缩短 $h$，所以绳子自由端移动的距离为
$$s = n h，$$
自由端的速度也是物体的 $n$ 倍。$n = 3$ 时，把物体提高 $2\\ \\mathrm{m}$ 要拉 $6\\ \\mathrm{m}$ 绳子。

> **注意。** 力变为 $\\frac{1}{n}$，距离却变为 $n$ 倍：滑轮组省力，但不省功。`,
  ),
  generate(rng) {
    const c = rng.cycle(ropeCases);
    const h = n(c.h);
    const s = h.mul(n(c.n));
    const figure = fig(
      pulleyBlock({ strands: c.n, load: "G", force: "F" }),
      `A block and tackle with ${c.n} strands holding up the lower block.`,
      `下面滑轮框由 ${c.n} 段绳子承担的滑轮组。`,
    );
    if (c.ask === "s")
      return {
        ...quantityProblem({
          prompt: t(
            `The block and tackle in the figure lifts its load ${c.h} m. How far must the free end of the rope be pulled?`,
            `用图中的滑轮组把物体提高 ${c.h} m。绳子自由端要拉动多远？`,
          ),
          answer: s,
          unit: "m",
          mistakes: [
            {
              value: h,
              why: t(
                "Every strand holding the lower block shortens by h; the free end moves n times as far.",
                "承担下面滑轮框的每段绳子都缩短 h，自由端移动 n 倍的距离。",
              ),
            },
            {
              value: h.div(n(c.n)),
              why: t("Saving force costs distance: multiply by n, do not divide.", "省力要费距离：应乘 n，而不是除以 n。"),
            },
          ],
          solution: withCheck(
            t(
              `${c.n} strands hold the lower block: $s = n h = ${c.n} \\times ${c.h} = ${qty(s, "m")}$.`,
              `承担下面滑轮框的绳子有 ${c.n} 段：$s = n h = ${c.n} \\times ${c.h} = ${qty(s, "m")}$。`,
            ),
            t(
              `$\\dfrac{${show(s)}}{${c.n}} = ${c.h}\\ \\mathrm{m}$, the height. ✓`,
              `$\\dfrac{${show(s)}}{${c.n}} = ${c.h}\\ \\mathrm{m}$，正是提升的高度。✓`,
            ),
          ),
        }),
        figure,
      };
    return {
      ...quantityProblem({
        prompt: t(
          `The free end of the rope in the figure is pulled ${show(s)} m. How high does the load rise?`,
          `把图中滑轮组绳子的自由端拉动 ${show(s)} m。物体上升多高？`,
        ),
        answer: h,
        unit: "m",
        mistakes: [
          { value: s, why: t("The load rises less than the rope moves: divide by n.", "物体上升的高度小于绳子移动的距离：要除以 n。") },
          {
            value: s.mul(n(c.n)),
            why: t("The load rises less than the rope moves: divide by n.", "物体上升的高度小于绳子移动的距离：要除以 n。"),
          },
        ],
        solution: withCheck(
          t(
            `${c.n} strands hold the lower block: $h = \\dfrac{s}{n} = \\dfrac{${show(s)}}{${c.n}} = ${qty(h, "m")}$.`,
            `承担下面滑轮框的绳子有 ${c.n} 段：$h = \\dfrac{s}{n} = \\dfrac{${show(s)}}{${c.n}} = ${qty(h, "m")}$。`,
          ),
          t(`$${c.n} \\times ${c.h} = ${show(s)}\\ \\mathrm{m}$ of rope. ✓`, `$${c.n} \\times ${c.h} = ${show(s)}\\ \\mathrm{m}$ 绳子。✓`),
        ),
      }),
      figure,
    };
  },
};

/** pulleysMiddle teaches fixed and movable pulleys and the force and distance of a block and tackle. */
export const pulleysMiddle: TopicDef = {
  id: "pulleys-middle",
  title: t("Pulleys and Other Simple Machines", "滑轮及其他简单机械"),
  summary: t(
    "Tell fixed from movable pulleys, and find the pull on and the rope's distance for a block and tackle.",
    "区分定滑轮和动滑轮，求滑轮组的拉力和绳子自由端移动的距离。",
  ),
  strand: "mechanics",
  prerequisites: ["levers-middle"],
  encompasses: [{ topic: "levers-middle", weight: 0.2 }],
  intro: t(
    `A flag rises when you pull its rope down; a builder lifts a heavy bucket with a small pull on a block and tackle. Pulleys are wheels with a groove for a rope, and they are levers in disguise.

A **fixed pulley** turns the force round; a **movable pulley** shares the load between two strands. Combine several and the load hangs on many strands, so a small pull can lift a large weight, at the price of pulling a long rope.

In this lesson we compare pulleys and compute the force and distance of a block and tackle.`,
    `向下拉绳子，旗子就上升；建筑工人用滑轮组只用很小的力就能提起沉重的料桶。滑轮是边缘有槽、能绕轴转动的轮子，它其实是变形的杠杆。

**定滑轮**改变力的方向；**动滑轮**由两段绳子分担物重。把多个滑轮组合起来，物体由多段绳子承担，小小的拉力就能提起很重的物体，代价是要拉很长的绳子。

这节课比较定滑轮和动滑轮，并计算滑轮组的拉力和绳子移动的距离。`,
  ),
  knowledgePoints: [fixedAndMovable, pullOnTackle, ropeDistance],
};

// Mechanical efficiency

const effTackles = [
  { n: 2, G: 400, F: 250 },
  { n: 3, G: 600, F: 250 },
  { n: 4, G: 900, F: 250 },
  { n: 3, G: 540, F: 200 },
  { n: 2, G: 360, F: 200 },
  { n: 5, G: 1200, F: 300 },
  { n: 4, G: 720, F: 200 },
  { n: 3, G: 810, F: 300 },
  { n: 2, G: 900, F: 500 },
  { n: 5, G: 1800, F: 400 },
  { n: 4, G: 1500, F: 500 },
  { n: 3, G: 450, F: 180 },
] as const;

const effOfTackle: KnowledgePointDef = {
  id: "efficiency-of-a-pulley-block",
  title: t("Efficiency of a block and tackle", "滑轮组的机械效率"),
  explanation: t(
    `Lifting a load $G$ a height $h$ is the **useful work**, $W_{\\text{useful}} = G h$. The pull does the **total work**, $W_{\\text{total}} = F s$, including **extra work** on the pulleys and against friction. The **mechanical efficiency** is
$$\\eta = \\frac{W_{\\text{useful}}}{W_{\\text{total}}} \\times 100\\%.$$
For a block and tackle $s = n h$, so $\\eta = \\frac{G h}{F n h} = \\frac{G}{n F}$: with $n = 3$, $G = 600\\ \\mathrm{N}$ and $F = 250\\ \\mathrm{N}$, $\\eta = \\frac{600}{750} = 80\\%$.

> **Watch out.** There is always extra work, so $\\eta < 100\\%$.`,
    `把重 $G$ 的物体提高 $h$ 是**有用功** $W_{\\text{有}} = G h$。拉力做的是**总功** $W_{\\text{总}} = F s$，其中包括提升动滑轮和克服摩擦所做的**额外功**。**机械效率**为
$$\\eta = \\frac{W_{\\text{有}}}{W_{\\text{总}}} \\times 100\\%。$$
对滑轮组 $s = n h$，所以 $\\eta = \\frac{G h}{F n h} = \\frac{G}{n F}$：$n = 3$、$G = 600\\ \\mathrm{N}$、$F = 250\\ \\mathrm{N}$ 时，$\\eta = \\frac{600}{750} = 80\\%$。

> **注意。** 额外功总是存在的，所以 $\\eta < 100\\%$。`,
  ),
  generate(rng) {
    const c = rng.cycle(effTackles);
    const eta = n(c.G)
      .div(n(c.n * c.F))
      .mul(n(100));
    return {
      ...quantityProblem({
        prompt: t(
          `The block and tackle in the figure lifts a load of ${c.G} N at a steady speed with a pull F = ${c.F} N on the free end. What is its mechanical efficiency, as a percentage?`,
          `用图中的滑轮组匀速提起重 ${c.G} N 的物体，绳子自由端的拉力 F = ${c.F} N。滑轮组的机械效率是百分之几？`,
        ),
        answer: eta,
        unit: "%",
        sigFigs: 3,
        mistakes: [
          {
            value: n(c.F).div(n(c.G)).mul(n(100)),
            why: t("Useful work over total work: the load's work goes on top.", "有用功除以总功：物体的功在分子上。"),
          },
          {
            value: n(c.G).div(n(c.F)).mul(n(100)),
            why: t("The rope moves n times as far as the load: total work is F times nh.", "绳子移动的距离是物体的 n 倍：总功是 F 乘 nh。"),
          },
        ],
        solution: withCheck(
          t(
            `${c.n} strands hold the lower block, so $s = ${c.n}h$ and $\\eta = \\dfrac{G h}{F s} = \\dfrac{G}{n F} = \\dfrac{${c.G}}{${c.n} \\times ${c.F}} ${approx(eta, 3)} ${qty(eta, "%", 3)}$.`,
            `承担下面滑轮框的绳子有 ${c.n} 段，$s = ${c.n}h$，所以 $\\eta = \\dfrac{G h}{F s} = \\dfrac{G}{n F} = \\dfrac{${c.G}}{${c.n} \\times ${c.F}} ${approx(eta, 3)} ${qty(eta, "%", 3)}$。`,
          ),
          t(`It is below 100%, as it must be with pulleys and friction to lift. ✓`, `结果小于 100%，因为要提升动滑轮、克服摩擦。✓`),
        ),
      }),
      figure: fig(
        pulleyBlock({ strands: c.n, load: "G", force: "F" }),
        `A block and tackle with ${c.n} strands holding up the lower block, pulled with force F.`,
        `下面滑轮框由 ${c.n} 段绳子承担的滑轮组，自由端用力 F 拉。`,
      ),
    };
  },
};

const slopes = [
  { G: 1000, h: 1, F: 250, s: 5 },
  { G: 600, h: "1.5", F: 300, s: 4 },
  { G: 800, h: 2, F: 400, s: 5 },
  { G: 500, h: 1, F: 200, s: 3 },
  { G: 1200, h: "0.5", F: 150, s: 5 },
  { G: 400, h: "1.2", F: 160, s: 4 },
  { G: 900, h: 1, F: 300, s: 4 },
  { G: 2000, h: 2, F: 800, s: 6 },
  { G: 300, h: "0.6", F: 90, s: 2.5 },
  { G: 750, h: "1.6", F: 400, s: 4 },
  { G: 1500, h: 1, F: 500, s: 4 },
  { G: 450, h: "0.8", F: 150, s: 3 },
] as const;

const effOfSlope: KnowledgePointDef = {
  id: "efficiency-of-a-slope",
  title: t("Efficiency of a slope", "斜面的机械效率"),
  explanation: t(
    `Pushing or pulling a load up a slope of length $s$ to a height $h$:

- useful work, raising the load: $W_{\\text{useful}} = G h$;
- total work, done by the pull along the slope: $W_{\\text{total}} = F s$;
- extra work, against friction: $W_{\\text{total}} - W_{\\text{useful}}$.

$$\\eta = \\frac{G h}{F s} \\times 100\\%.$$
A $1000\\ \\mathrm{N}$ crate pulled with $250\\ \\mathrm{N}$ up a $5\\ \\mathrm{m}$ slope $1\\ \\mathrm{m}$ high: $\\eta = \\frac{1000}{1250} = 80\\%$.

> **Watch out.** The useful work uses the height $h$; the total work uses the length $s$ along the slope.`,
    `沿长 $s$ 的斜面把物体推或拉到高 $h$ 处：

- 有用功是提升物体：$W_{\\text{有}} = G h$；
- 总功是沿斜面的拉力做的功：$W_{\\text{总}} = F s$；
- 额外功是克服摩擦做的功：$W_{\\text{总}} - W_{\\text{有}}$。

$$\\eta = \\frac{G h}{F s} \\times 100\\%。$$
用 $250\\ \\mathrm{N}$ 的力把 $1000\\ \\mathrm{N}$ 的木箱沿长 $5\\ \\mathrm{m}$、高 $1\\ \\mathrm{m}$ 的斜面拉上去：$\\eta = \\frac{1000}{1250} = 80\\%$。

> **注意。** 有用功用高度 $h$，总功用斜面长度 $s$。`,
  ),
  generate(rng) {
    const c = rng.cycle(slopes);
    const useful = n(c.G).mul(n(c.h));
    const total = n(c.F).mul(n(c.s));
    const eta = useful.div(total).mul(n(100));
    return {
      ...quantityProblem({
        prompt: t(
          `A crate weighing ${c.G} N is pulled at a steady speed up the slope in the figure with a force of ${c.F} N along it. The slope is ${c.s} m long and ${c.h} m high. What is its mechanical efficiency, as a percentage?`,
          `用沿斜面 ${c.F} N 的拉力，把重 ${c.G} N 的木箱沿图中长 ${c.s} m、高 ${c.h} m 的斜面匀速拉上去。斜面的机械效率是百分之几？`,
        ),
        answer: eta,
        unit: "%",
        sigFigs: 3,
        mistakes: [
          {
            value: n(c.F).div(n(c.G)).mul(n(100)),
            why: t("Efficiency compares works, Gh with Fs, not just the forces.", "机械效率比较的是功 Gh 和 Fs，不只是力。"),
          },
          { value: total.div(useful).mul(n(100)), why: t("Useful work goes on top: η = Gh / Fs.", "有用功在分子上：η = Gh/Fs。") },
        ],
        solution: withCheck(
          t(
            `$W_{\\text{useful}} = G h = ${c.G} \\times ${c.h} = ${qty(useful, "J")}$; $W_{\\text{total}} = F s = ${c.F} \\times ${c.s} = ${qty(total, "J")}$; $\\eta = \\dfrac{${show(useful)}}{${show(total)}} ${approx(eta, 3)} ${qty(eta, "%", 3)}$.`,
            `$W_{\\text{有}} = G h = ${c.G} \\times ${c.h} = ${qty(useful, "J")}$；$W_{\\text{总}} = F s = ${c.F} \\times ${c.s} = ${qty(total, "J")}$；$\\eta = \\dfrac{${show(useful)}}{${show(total)}} ${approx(eta, 3)} ${qty(eta, "%", 3)}$。`,
          ),
          t(
            `The extra work against friction is $${show(total.sub(useful))}\\ \\mathrm{J}$, more than zero, so η < 100%. ✓`,
            `克服摩擦的额外功为 $${show(total.sub(useful))}\\ \\mathrm{J}$，大于零，所以 η < 100%。✓`,
          ),
        ),
      }),
      figure: fig(
        ramp({ length: `s = ${c.s} m`, height: `h = ${c.h} m`, force: "F", rise: Number(c.h) / Number(c.s) }),
        `A crate pulled up a slope ${c.s} m long and ${c.h} m high by a force F along the slope.`,
        `沿斜面方向用力 F 把木箱拉上长 ${c.s} m、高 ${c.h} m 的斜面。`,
      ),
    };
  },
};

const raiseBank: readonly Situation[] = [
  {
    q: t("How can the efficiency of a block and tackle be raised?", "怎样提高滑轮组的机械效率？"),
    a: t("Lift a heavier load, or use lighter pulleys and less friction", "增大物重，或减轻动滑轮、减小摩擦"),
    wrong: [
      {
        text: t("Use more strands", "增加绳子的段数"),
        why: t(
          "More strands save force but add pulleys and friction; they do not raise η.",
          "增加段数可以省力，但增加了滑轮和摩擦，不能提高效率。",
        ),
      },
      {
        text: t("Lift the load higher", "把物体提得更高"),
        why: t("η = G/(nF) does not depend on the height.", "η = G/(nF) 与提升高度无关。"),
      },
    ],
    reason: t(
      "More useful work, or less extra work: **lift a heavier load, or use lighter pulleys and less friction**.",
      "增大有用功或减小额外功：**增大物重，或减轻动滑轮、减小摩擦**。",
    ),
  },
  {
    q: t("Can any machine have an efficiency of 100%?", "机械效率能达到 100% 吗？"),
    a: t("No; there is always some extra work", "不能，总有额外功"),
    wrong: [
      {
        text: t("Yes, if it is well oiled", "能，只要润滑得好"),
        why: t("Friction and the machine's own parts always take some work.", "摩擦和机械自身部件总要消耗一些功。"),
      },
      {
        text: t("Yes, a fixed pulley does", "能，定滑轮就是"),
        why: t("A fixed pulley still has friction at its axle.", "定滑轮的轴也有摩擦。"),
      },
    ],
    reason: t("**No; there is always some extra work.**", "**不能，总有额外功。**"),
  },
  {
    q: t("Machine A is more efficient than machine B. What does that mean?", "机械甲的机械效率比乙高。这表示什么？"),
    a: t("More of A's total work is useful", "甲的有用功在总功中所占的比例大"),
    wrong: [
      { text: t("A has more power", "甲的功率大"), why: t("Efficiency and power are different things.", "机械效率和功率是两回事。") },
      { text: t("A saves more force", "甲更省力"), why: t("Efficiency says nothing about force saved.", "机械效率与是否省力无关。") },
    ],
    reason: t("**More of A's total work is useful.**", "**甲的有用功在总功中所占的比例大。**"),
  },
  {
    q: t(
      "How does making a slope steeper change its efficiency, the surface being the same?",
      "斜面的粗糙程度不变，把斜面变陡，机械效率怎样变化？",
    ),
    a: t("It rises", "提高"),
    wrong: [
      {
        text: t("It falls", "降低"),
        why: t("A steeper slope presses less on the surface, so there is less friction.", "斜面越陡，物体对斜面的压力越小，摩擦越小。"),
      },
      { text: t("It stays the same", "不变"), why: t("The friction, and so the extra work, changes.", "摩擦力和额外功都变了。") },
    ],
    reason: t(
      "Less friction for the same height: it **rises**, though more force is needed.",
      "提升相同高度摩擦更小：效率**提高**，但更费力。",
    ),
  },
  {
    q: t("In a block and tackle, what is the extra work spent on, ignoring the rope?", "使用滑轮组时（不计绳重），额外功用在哪里？"),
    a: t("Lifting the movable pulleys and overcoming friction", "提升动滑轮和克服摩擦"),
    wrong: [
      { text: t("Lifting the load", "提升物体"), why: t("That is the useful work.", "那是有用功。") },
      { text: t("Moving the fixed pulleys", "移动定滑轮"), why: t("Fixed pulleys do not move up or down.", "定滑轮不上下移动。") },
    ],
    reason: t("**Lifting the movable pulleys and overcoming friction.**", "**提升动滑轮和克服摩擦。**"),
  },
  {
    q: t(
      "A pulley block lifts a heavier load than before. Its pulleys and friction are unchanged. How does its efficiency change?",
      "同一滑轮组提升比原来更重的物体，滑轮和摩擦不变。机械效率怎样变化？",
    ),
    a: t("It rises", "提高"),
    wrong: [
      {
        text: t("It falls", "降低"),
        why: t("The useful work grows while the extra work stays about the same.", "有用功增大，额外功基本不变。"),
      },
      { text: t("It stays the same", "不变"), why: t("The share of useful work grows.", "有用功所占的比例增大了。") },
    ],
    reason: t("More useful work for about the same extra: it **rises**.", "有用功增大而额外功基本不变：**提高**。"),
  },
  {
    q: t("A pump has an efficiency of 70%. What does that mean?", "某水泵的机械效率是 70%。它表示什么？"),
    a: t("70% of the total work is useful", "有用功占总功的 70%"),
    wrong: [
      {
        text: t("It works 70% of the time", "它 70% 的时间在工作"),
        why: t("Efficiency is a share of work, not of time.", "效率是功的比例，不是时间的比例。"),
      },
      { text: t("It saves 70% of the force", "它省 70% 的力"), why: t("Efficiency says nothing about force saved.", "效率与省力无关。") },
    ],
    reason: t("**70% of the total work is useful**; the rest is extra work.", "**有用功占总功的 70%**，其余是额外功。"),
  },
  {
    q: t(
      "In measuring a pulley block's efficiency, what need you measure besides the load G and the pull F?",
      "测滑轮组机械效率时，除了物重 G 和拉力 F，还需要什么？",
    ),
    a: t("The height h the load rises and the distance s the rope moves", "物体上升的高度 h 和绳子自由端移动的距离 s"),
    wrong: [
      { text: t("The time taken", "所用的时间"), why: t("Time gives power, not efficiency.", "时间用于求功率，不是效率。") },
      { text: t("The mass of the rope", "绳子的质量"), why: t("η = Gh / Fs needs the two distances.", "η = Gh/Fs 需要两个距离。") },
    ],
    reason: t(
      "$\\eta = \\frac{G h}{F s}$: **the height h the load rises and the distance s the rope moves**.",
      "$\\eta = \\frac{G h}{F s}$：**物体上升的高度 h 和绳子自由端移动的距离 s**。",
    ),
  },
  {
    q: t(
      "Why must the spring balance be pulled at a steady speed when measuring a pulley block's efficiency?",
      "测滑轮组机械效率时，为什么要匀速拉动弹簧测力计？",
    ),
    a: t("So the reading equals the pull, steady and not changing", "使示数稳定，等于拉力"),
    wrong: [
      { text: t("To make the load lighter", "使物体变轻"), why: t("The load's weight does not change.", "物重不变。") },
      { text: t("To save work", "为了省功"), why: t("No method saves work.", "任何方法都不能省功。") },
    ],
    reason: t(
      "A steady pull gives a steady reading: **so the reading equals the pull, steady and not changing**.",
      "匀速拉动示数才稳定：**使示数稳定，等于拉力**。",
    ),
  },
  {
    q: t("Oiling the axles of a pulley block changes its efficiency how?", "给滑轮组的轴加润滑油，机械效率怎样变化？"),
    a: t("It rises", "提高"),
    wrong: [
      { text: t("It falls", "降低"), why: t("Less friction means less extra work.", "摩擦减小，额外功减少。") },
      { text: t("It stays the same", "不变"), why: t("The extra work against friction falls.", "克服摩擦的额外功减少了。") },
    ],
    reason: t("Less friction, less extra work: it **rises**.", "摩擦减小、额外功减少：**提高**。"),
  },
];

const raisingEff: KnowledgePointDef = {
  id: "raising-mechanical-efficiency",
  title: t("Raising mechanical efficiency", "提高机械效率"),
  explanation: t(
    `Efficiency is the share of useful work in the total, $\\eta = \\frac{W_{\\text{useful}}}{W_{\\text{useful}} + W_{\\text{extra}}}$. To raise it:

- do **more useful work** each time: lift a heavier load with the same machine;
- do **less extra work**: lighter movable pulleys, less friction (oil, smoother surfaces), a steeper slope.

The height lifted, and the number of strands alone, do not change it. Because extra work never vanishes, $\\eta < 100\\%$ always.

> **Watch out.** Efficiency is not power, and it is not force saved.`,
    `机械效率是有用功在总功中所占的比例，$\\eta = \\frac{W_{\\text{有}}}{W_{\\text{有}} + W_{\\text{额}}}$。要提高它：

- 每次做**更多有用功**：用同一机械提升更重的物体；
- 做**更少额外功**：减轻动滑轮、减小摩擦（加润滑油、使接触面光滑）、把斜面变陡。

提升的高度、单纯改变绳子段数都不会改变它。因为额外功不可能为零，所以总有 $\\eta < 100\\%$。

> **注意。** 机械效率不是功率，也不是省力的程度。`,
  ),
  generate: (rng) =>
    fromBank(rng, raiseBank, t("More useful work or less extra work raises the efficiency.", "增大有用功或减小额外功，可以提高机械效率。")),
};

/** mechanicalEfficiencyMiddle teaches useful, extra and total work and the efficiency of pulleys and slopes. */
export const mechanicalEfficiencyMiddle: TopicDef = {
  id: "mechanical-efficiency-middle",
  title: t("Mechanical Efficiency", "机械效率"),
  summary: t(
    "Separate useful, extra and total work, find the efficiency of a block and tackle and of a slope, and say how to raise it.",
    "区分有用功、额外功和总功，求滑轮组和斜面的机械效率，说出提高机械效率的方法。",
  ),
  strand: "mechanics",
  prerequisites: ["pulleys-middle", "work-middle"],
  encompasses: [{ topic: "pulleys-middle", weight: 0.3 }],
  intro: t(
    `A block and tackle lets you lift a heavy load with a small pull, but you pay twice over: you pull a long rope, and you also lift the pulleys and fight the friction in their axles.

So the work you put in is always more than the work the load needs. The share that is useful is the machine's **efficiency**, and it is always less than $100\\%$.

In this lesson we separate useful, extra and total work, compute the efficiency of pulleys and slopes, and see how to raise it.`,
    `滑轮组让你用很小的拉力提起重物，但要付出代价：要拉很长的绳子，还要提升动滑轮、克服轴上的摩擦。

所以你所做的功总比物体所需的功多。有用部分所占的比例就是机械的**机械效率**，它总小于 $100\\%$。

这节课区分有用功、额外功和总功，计算滑轮组和斜面的机械效率，并看看怎样提高它。`,
  ),
  knowledgePoints: [effOfTackle, effOfSlope, raisingEff],
};
