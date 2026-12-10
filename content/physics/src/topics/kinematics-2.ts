import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { type Point, Q } from "@ga/subject-math";
import { choiceProblem, type GraphMark, type GraphView, graph, paren, qty, quantityProblem, show } from "@ga/subject-physics";

/** Fact is a question of concepts with its answer, wrong options and the reason. */
interface Fact {
  readonly q: Text;
  readonly a: Text;
  readonly wrong: readonly Text[];
  readonly why: Text;
}

/** particleCases are bodies in situations where they may or may not be treated as particles. */
const particleCases: readonly { en: string; zh: string; yes: boolean; why: Text }[] = [
  {
    en: "the Earth, when finding the time it takes to go round the Sun",
    zh: "研究地球绕太阳公转一周所需的时间时的地球",
    yes: true,
    why: t(
      "The Earth is tiny beside its orbit, and its shape does not change the time of a turn.",
      "地球的大小与轨道相比很小，形状不影响公转的时间。",
    ),
  },
  {
    en: "the Earth, when explaining day and night",
    zh: "研究昼夜交替时的地球",
    yes: false,
    why: t("Day and night come from the Earth spinning; a point cannot spin.", "昼夜交替来自地球的自转，一个点无法自转。"),
  },
  {
    en: "a train, when finding the time it takes to travel from Beijing to Shanghai",
    zh: "计算火车从北京开到上海所用时间时的火车",
    yes: true,
    why: t("The train is a few hundred metres long against a journey of over a thousand kilometres.", "火车长几百米，而行程超过一千千米。"),
  },
  {
    en: "a train, when finding the time it takes to cross a bridge of 200 m",
    zh: "计算火车通过一座 200 m 长的桥所用时间时的火车",
    yes: false,
    why: t("The train is about as long as the bridge, and must travel its own length too.", "火车的长度与桥长相当，还要多走自身的长度。"),
  },
  {
    en: "a diver, when judging the twists and turns of a dive",
    zh: "评判跳水运动员空中翻转动作时的运动员",
    yes: false,
    why: t("The judges watch the body's movements, which a point does not have.", "裁判看的正是身体的动作，一个点没有动作可言。"),
  },
  {
    en: "a runner, when timing a marathon",
    zh: "计算马拉松运动员跑完全程所用时间时的运动员",
    yes: true,
    why: t("The runner's size is nothing beside 42 km.", "运动员的大小与 42 km 相比可以忽略。"),
  },
  {
    en: "a table-tennis ball, when studying the spin a player puts on it",
    zh: "研究乒乓球被球员击出的旋转时的乒乓球",
    yes: false,
    why: t("Spin is a turning of the ball about itself; a point cannot spin.", "旋转是球绕自身的转动，一个点无法旋转。"),
  },
  {
    en: "a satellite, when finding its orbit round the Earth",
    zh: "研究卫星绕地球运行的轨道时的卫星",
    yes: true,
    why: t("A satellite of a few metres moves on an orbit of thousands of kilometres.", "几米大小的卫星在几千千米的轨道上运行。"),
  },
  {
    en: "a car's wheel, when studying how it turns",
    zh: "研究汽车车轮的转动时的车轮",
    yes: false,
    why: t("Turning is the very thing studied, and a point does not turn.", "研究的正是转动，而一个点不会转动。"),
  },
  {
    en: "a ship, when plotting its course across the Pacific",
    zh: "确定一艘轮船横渡太平洋的航线时的轮船",
    yes: true,
    why: t("A ship of a few hundred metres crosses thousands of kilometres of ocean.", "几百米长的船横渡几千千米的海洋。"),
  },
  {
    en: "a dancer, when studying her spins",
    zh: "研究舞蹈演员的旋转动作时的演员",
    yes: false,
    why: t("A spin is a movement of the body, which a point does not have.", "旋转是身体的动作，一个点没有。"),
  },
];

const particle: KnowledgePointDef = {
  id: "when-a-body-is-a-particle",
  title: t("When a body can be treated as a particle", "物体何时可以看成质点"),
  explanation: t(
    `A **particle** is a body imagined as a single point with all its mass. Real bodies have size and shape, but when these do not matter to the question asked, treating the body as a point makes the motion far simpler to describe. This is a **physical model**: an idealisation that keeps what matters and leaves out the rest.

Whether a body is a particle depends on the question, not on the body: the Earth is a particle when we find its year, but not when we explain day and night, which come from its spinning.

> **Watch out.** Small bodies are not always particles, and large ones can be. Ask whether the size, shape or turning of the body affects the answer.`,
    `把物体看成一个具有其全部质量的点，这个点叫作**质点**。真实物体都有大小和形状，但当它们对所研究的问题没有影响时，把物体看成一个点，描述运动就简单得多。这是一种**物理模型**：抓住主要因素、忽略次要因素的理想化。

物体能否看成质点，取决于所研究的问题，而不取决于物体本身：研究地球公转一年时，地球可以看成质点；解释昼夜交替时则不行，因为昼夜来自地球的自转。

> **注意。** 小物体不一定能看成质点，大物体也可能可以。要看物体的大小、形状或转动是否影响所研究的问题。`,
  ),
  generate(rng) {
    const c = rng.cycle(particleCases);
    const yes = t("yes", "能");
    const no = t("no", "不能");
    return choiceProblem(rng, {
      prompt: t(`Consider ${c.en}. Can it be treated as a particle?`, `${c.zh}能否看成质点？`),
      correct: c.yes ? yes : no,
      wrong: [{ text: c.yes ? no : yes, why: c.why }],
      order: [yes, no],
      solution: t(
        `${c.why.en} So the size and shape of the body ${c.yes ? "do not matter here, and it **can** be treated as a particle" : "matter here, and it **cannot** be treated as a particle"}.

**Check.** A body is a particle when its size, shape and turning do not affect the answer to the question asked. ✓`,
        `${c.why["zh-CN"]}所以这里物体的大小和形状${c.yes ? "没有影响，它**能**看成质点" : "有影响，它**不能**看成质点"}。

**检验。** 当物体的大小、形状和转动不影响所研究的问题时，才能把它看成质点。✓`,
      ),
    });
  },
};

/** frameFacts are questions about frames of reference. */
const frameFacts: readonly Fact[] = [
  {
    q: t(
      "A passenger sits still in a moving train. Relative to what is the passenger at rest?",
      "乘客坐在行驶的火车里不动。乘客相对于什么是静止的？",
    ),
    a: t("the train", "火车"),
    wrong: [t("the ground", "地面"), t("the trees beside the track", "铁路旁的树"), t("a train coming the other way", "对面开来的火车")],
    why: t(
      "The passenger keeps the same place in the train, while the train moves past the ground and the trees.",
      "乘客在车厢中的位置不变，而火车相对地面和树木在运动。",
    ),
  },
  {
    q: t(
      '"The Sun rises in the east and sets in the west." Which frame of reference does this describe the Sun\'s motion in?',
      "“太阳东升西落”描述的是太阳相对于什么参考系的运动？",
    ),
    a: t("the Earth", "地球"),
    wrong: [t("the Sun itself", "太阳本身"), t("the other stars", "其他恒星"), t("the Moon", "月球")],
    why: t("We stand on the turning Earth, so the Sun seems to move across our sky.", "我们站在自转的地球上，所以看到太阳在天空中移动。"),
  },
  {
    q: t(
      '"The bridge flows while the water stands still," says an old poem. What frame of reference makes the bridge move?',
      "古诗说“桥流水不流”。以什么为参考系，桥是运动的？",
    ),
    a: t("the flowing water", "流动的水"),
    wrong: [t("the river bank", "河岸"), t("the bridge itself", "桥本身"), t("the ground", "地面")],
    why: t("Relative to the moving water, the fixed bridge moves the other way.", "相对于流动的水，固定的桥向相反方向运动。"),
  },
  {
    q: t(
      "Two cars drive side by side on a motorway at the same speed. How does each move relative to the other?",
      "两辆汽车在高速公路上以相同的速度并排行驶。每辆车相对于另一辆车怎样运动？",
    ),
    a: t("it is at rest", "静止"),
    wrong: [
      t("it moves forwards at their speed", "以它们的速度向前运动"),
      t("it moves backwards at their speed", "以它们的速度向后运动"),
      t("it moves at twice their speed", "以它们速度的两倍运动"),
    ],
    why: t(
      "Their distance apart does not change, so each is at rest in the other's frame.",
      "它们之间的距离不变，所以每辆车在另一辆车的参考系中都是静止的。",
    ),
  },
  {
    q: t(
      "A ball is dropped inside a train moving at constant velocity. What path does someone on the platform see it take?",
      "在匀速行驶的火车里释放一个小球。站台上的人看到小球的运动轨迹是什么？",
    ),
    a: t("a curve, like a horizontal launch", "曲线，像平抛运动一样"),
    wrong: [t("a straight line down", "竖直向下的直线"), t("a straight line sloping backwards", "向后倾斜的直线"), t("a circle", "圆")],
    why: t(
      "On the platform the ball keeps the train's forward velocity while it falls, so its path curves like a horizontal launch.",
      "相对站台，小球下落时保持火车向前的速度，所以轨迹像平抛运动那样是曲线。",
    ),
  },
  {
    q: t(
      "A ball is dropped inside a train moving at constant velocity. What path does a passenger see it take?",
      "在匀速行驶的火车里释放一个小球。车上的乘客看到小球的运动轨迹是什么？",
    ),
    a: t("a straight line down", "竖直向下的直线"),
    wrong: [
      t("a curve, like a horizontal launch", "曲线，像平抛运动一样"),
      t("a straight line sloping backwards", "向后倾斜的直线"),
      t("a circle", "圆"),
    ],
    why: t("In the train the ball starts at rest and simply falls.", "在车厢里，小球由静止开始，只是竖直下落。"),
  },
  {
    q: t(
      "When we say a car moves at 60 km/h without naming a frame, which frame is meant?",
      "说汽车以 60 km/h 行驶而没有指明参考系时，通常以什么为参考系？",
    ),
    a: t("the ground", "地面"),
    wrong: [t("the car itself", "汽车本身"), t("the Sun", "太阳"), t("the driver", "司机")],
    why: t(
      "Unless stated otherwise, motion on the Earth is described relative to the ground.",
      "如果不特别说明，地面上物体的运动都以地面为参考系。",
    ),
  },
  {
    q: t(
      "Can a body be at rest in one frame of reference and moving in another?",
      "一个物体能否在一个参考系中静止，而在另一个参考系中运动？",
    ),
    a: t("yes, motion is relative to the frame chosen", "能，运动是相对于所选参考系而言的"),
    wrong: [
      t("no, a body is either moving or not", "不能，物体要么运动要么静止"),
      t("only if the frames are far apart", "只有两个参考系相距很远时才能"),
      t("only for particles", "只对质点才能"),
    ],
    why: t(
      "Whether a body moves depends on the frame: the passenger in a train is at rest in the train and moving over the ground.",
      "物体是否运动取决于参考系：火车里的乘客相对火车静止，相对地面却在运动。",
    ),
  },
  {
    q: t(
      "A person on a lift going up looks at the floor of the lift. Relative to the lift, how does the floor move?",
      "乘电梯上楼的人看电梯的地板。相对于电梯，地板怎样运动？",
    ),
    a: t("it does not move", "不动"),
    wrong: [t("it moves up", "向上运动"), t("it moves down", "向下运动"), t("it moves up and down", "上下运动")],
    why: t("The floor is part of the lift, so in the lift's frame it is at rest.", "地板是电梯的一部分，所以在电梯的参考系中它是静止的。"),
  },
  {
    q: t(
      "Seen from a car overtaking it, which way does a slower car on the same road appear to move?",
      "从超车的汽车上看，同一条路上较慢的汽车看起来向哪个方向运动？",
    ),
    a: t("backwards", "向后"),
    wrong: [t("forwards", "向前"), t("it appears to stand still", "看起来静止"), t("sideways", "向侧面")],
    why: t(
      "The overtaking car gains on the slower one, so in its frame the slower car moves backwards.",
      "超车的汽车比慢车快，在它的参考系中慢车向后运动。",
    ),
  },
];

const frames: KnowledgePointDef = {
  id: "motion-depends-on-the-frame",
  title: t("Frames of reference", "参考系"),
  explanation: t(
    `To say a body moves, we must say relative to what. The body or set of bodies we measure motion against is the **frame of reference**. A passenger sitting in a train is at rest relative to the train and moving relative to the ground; the trees outside seem to rush backwards in the train's frame.

The same motion can look different in different frames, even in its path: a ball dropped in a steadily moving train falls straight down for the passengers, but traces a curve for someone on the platform. Unless stated otherwise, motion on the Earth is described relative to the ground.

> **Watch out.** No frame is the "true" one. Name the frame before saying whether a body moves, how fast, or along what path.`,
    `说物体运动，必须说明相对于什么。用来作为参照、描述物体运动的物体或物体系叫作**参考系**。坐在火车里的乘客相对火车静止，相对地面却在运动；在火车的参考系中，窗外的树向后飞驰。

同一个运动，在不同的参考系中看起来可能不同，连轨迹也不同：在匀速行驶的火车里释放的小球，乘客看它竖直下落，站台上的人看它沿曲线运动。如果不特别说明，地面上物体的运动都以地面为参考系。

> **注意。** 没有哪个参考系是“真正的”。说物体是否运动、运动多快、沿什么轨迹之前，先要指明参考系。`,
  ),
  generate(rng) {
    const f = rng.cycle(frameFacts);
    return choiceProblem(rng, {
      prompt: f.q,
      correct: f.a,
      wrong: f.wrong.map((text) => ({ text, why: f.why })),
      solution: t(
        `${f.why.en} So the answer is **${f.a.en}**.

**Check.** Motion is always relative to a frame: describe it in the frame the question names. ✓`,
        `${f.why["zh-CN"]}所以答案是**${f.a["zh-CN"]}**。

**检验。** 运动总是相对于某个参考系的：要在题目所说的参考系中描述它。✓`,
      ),
    });
  },
};

const moments: KnowledgePointDef = {
  id: "moments-and-intervals",
  title: t("Moments and intervals of time", "时刻和时间间隔"),
  explanation: t(
    `A **moment** is a point on the time axis, such as "at $3\\ \\mathrm{s}$" or "at the end of the 3rd second"; an **interval** is a stretch of time between two moments, such as "the first $3\\ \\mathrm{s}$" or "the 3rd second", which runs from $2\\ \\mathrm{s}$ to $3\\ \\mathrm{s}$ and lasts $1\\ \\mathrm{s}$.

The end of the 3rd second and the start of the 4th second are the same moment. Positions and velocities belong to moments; displacements and average velocities belong to intervals.

> **Watch out.** "The 3rd second" lasts one second; "the first 3 seconds" last three. "The end of the 2nd second" is the moment $2\\ \\mathrm{s}$, not $3\\ \\mathrm{s}$.`,
    `**时刻**是时间轴上的一个点，如“$3\\ \\mathrm{s}$ 时”“第 3 s 末”；**时间间隔**是两个时刻之间的一段时间，如“前 $3\\ \\mathrm{s}$”“第 $3\\ \\mathrm{s}$ 内”，后者从 $2\\ \\mathrm{s}$ 到 $3\\ \\mathrm{s}$，长 $1\\ \\mathrm{s}$。

第 3 s 末和第 4 s 初是同一时刻。位置和速度对应时刻；位移和平均速度对应时间间隔。

> **注意。** “第 3 s 内”只有 1 s；“前 3 s”有 3 s。“第 2 s 末”是 $2\\ \\mathrm{s}$ 这一时刻，而不是 $3\\ \\mathrm{s}$。`,
  ),
  generate(rng) {
    const n = rng.cycle([3, 5, 2, 4, 6, 7, 8, 10]);
    const kind = rng.cycle(["nth", "first", "end", "start", "nth", "first"] as const);
    const ordinal = (k: number) => `${k}${k === 1 ? "st" : k === 2 ? "nd" : k === 3 ? "rd" : "th"}`;
    const phrase = {
      nth: t(`the ${ordinal(n)} second`, `第 ${n} s 内`),
      first: t(`the first ${n} seconds`, `前 ${n} s`),
      end: t(`the end of the ${ordinal(n)} second`, `第 ${n} s 末`),
      start: t(`the start of the ${ordinal(n)} second`, `第 ${n} s 初`),
    }[kind];
    const options = {
      nth: t(`an interval from ${n - 1} s to ${n} s, lasting 1 s`, `从 ${n - 1} s 到 ${n} s 的时间间隔，长 1 s`),
      first: t(`an interval from 0 to ${n} s, lasting ${n} s`, `从 0 到 ${n} s 的时间间隔，长 ${n} s`),
      end: t(`the moment ${n} s`, `${n} s 这一时刻`),
      start: t(`the moment ${n - 1} s`, `${n - 1} s 这一时刻`),
    };
    const wrongs = {
      nth: [
        options.first,
        t(`the moment ${n} s`, `${n} s 这一时刻`),
        t(`an interval from ${n} s to ${n + 1} s, lasting 1 s`, `从 ${n} s 到 ${n + 1} s 的时间间隔，长 1 s`),
      ],
      first: [
        t(`an interval from ${n - 1} s to ${n} s, lasting 1 s`, `从 ${n - 1} s 到 ${n} s 的时间间隔，长 1 s`),
        t(`the moment ${n} s`, `${n} s 这一时刻`),
        t(`an interval from 0 to ${n - 1} s, lasting ${n - 1} s`, `从 0 到 ${n - 1} s 的时间间隔，长 ${n - 1} s`),
      ],
      end: [
        t(`the moment ${n + 1} s`, `${n + 1} s 这一时刻`),
        t(`the moment ${n - 1} s`, `${n - 1} s 这一时刻`),
        t(`an interval from ${n - 1} s to ${n} s, lasting 1 s`, `从 ${n - 1} s 到 ${n} s 的时间间隔，长 1 s`),
      ],
      start: [
        t(`the moment ${n} s`, `${n} s 这一时刻`),
        t(`the moment ${n + 1} s`, `${n + 1} s 这一时刻`),
        t(`an interval from ${n - 1} s to ${n} s, lasting 1 s`, `从 ${n - 1} s 到 ${n} s 的时间间隔，长 1 s`),
      ],
    }[kind];
    const why = t(
      `On the time axis, the ${ordinal(n)} second runs from ${n - 1} s to ${n} s: its start is the moment ${n - 1} s and its end the moment ${n} s, while the first ${n} seconds run from 0 to ${n} s.`,
      `在时间轴上，第 ${n} s 从 ${n - 1} s 到 ${n} s：第 ${n} s 初是 ${n - 1} s 这一时刻，第 ${n} s 末是 ${n} s 这一时刻；而前 ${n} s 是从 0 到 ${n} s。`,
    );
    return choiceProblem(rng, {
      prompt: t(`On a time axis starting at 0, what is "${phrase.en}"?`, `在从 0 开始的时间轴上，“${phrase["zh-CN"]}”指的是什么？`),
      correct: options[kind],
      wrong: wrongs.map((text) => ({ text, why })),
      solution: t(
        `${why.en} So "${phrase.en}" is **${options[kind].en}**.

**Check.** A moment is a point of the axis and an interval a stretch of it; "${phrase.en}" is ${kind === "end" || kind === "start" ? "a point" : "a stretch"}. ✓`,
        `${why["zh-CN"]}所以“${phrase["zh-CN"]}”是**${options[kind]["zh-CN"]}**。

**检验。** 时刻是时间轴上的点，时间间隔是轴上的一段；“${phrase["zh-CN"]}”是${kind === "end" || kind === "start" ? "一个点" : "一段"}。✓`,
      ),
    });
  },
};

/** framesOfReference teaches the particle model, frames of reference, and moments and intervals of time. */
export const framesOfReference: TopicDef = {
  id: "particles-and-frames-of-reference",
  title: t("Particles and Frames of Reference", "质点和参考系"),
  summary: t(
    "Decide when a body can be treated as a particle, describe motion in a frame of reference, and tell moments from intervals of time.",
    "判断物体何时能看成质点，在参考系中描述运动，区分时刻和时间间隔。",
  ),
  strand: "mechanics",
  prerequisites: [],
  encompasses: [],
  intro: t(
    `Before measuring motion, we must decide what is moving, relative to what, and when. Physics answers with three simple ideas. A body whose size does not matter is treated as a **particle**, a single point. Its motion is described relative to a chosen **frame of reference**, such as the ground or a train. And time is marked by **moments**, points on the time axis, and **intervals** between them.

These ideas open the senior high school course, and they settle many puzzles: why the Sun "rises", why a ball dropped on a train falls straight for some and curves for others.

In this lesson we judge when bodies are particles, describe motion in different frames, and read moments and intervals.`,
    `研究运动之前，先要确定什么在运动、相对于什么运动、在什么时间。物理学用三个简单的概念来回答。大小可以忽略的物体看成**质点**，即一个点。它的运动相对于选定的**参考系**（如地面或火车）来描述。时间则用**时刻**（时间轴上的点）和它们之间的**时间间隔**来表示。

这些概念是高中物理的开篇，也能解释许多现象：为什么太阳会“升起”，为什么火车上落下的小球，有人看它竖直下落，有人看它沿曲线运动。

这节课判断物体何时能看成质点，在不同参考系中描述运动，并区分时刻和时间间隔。`,
  ),
  knowledgePoints: [particle, frames, moments],
};

const nthSecond: KnowledgePointDef = {
  id: "distance-in-the-nth-second",
  title: t("The distance in the nth second", "第 n 秒内的位移"),
  explanation: t(
    `A body starting from rest with acceleration $a$ has gone $\\frac{1}{2}at^{2}$ after a time $t$. The distance in the $n$th second, from $t = n - 1$ to $t = n$, is the difference:

$$x_n = \\tfrac{1}{2}an^{2} - \\tfrac{1}{2}a(n-1)^{2} = \\tfrac{1}{2}a(2n - 1).$$

At $a = 2\\ \\mathrm{m/s^2}$, the 5th second covers $\\frac{1}{2} \\times 2 \\times 9 = 9\\ \\mathrm{m}$, while the first $5\\ \\mathrm{s}$ cover $25\\ \\mathrm{m}$.

> **Watch out.** The $n$th second is one second long: subtract the distance after $n - 1$ seconds from the distance after $n$ seconds.`,
    `物体由静止开始以加速度 $a$ 运动，经过时间 $t$ 的位移为 $\\frac{1}{2}at^{2}$。第 $n$ 秒内（从 $t = n - 1$ 到 $t = n$）的位移是两者之差：

$$x_n = \\tfrac{1}{2}an^{2} - \\tfrac{1}{2}a(n-1)^{2} = \\tfrac{1}{2}a(2n - 1).$$

$a = 2\\ \\mathrm{m/s^2}$ 时，第 5 s 内的位移为 $\\frac{1}{2} \\times 2 \\times 9 = 9\\ \\mathrm{m}$，而前 $5\\ \\mathrm{s}$ 内的位移是 $25\\ \\mathrm{m}$。

> **注意。** 第 $n$ 秒只有 1 s：用前 $n$ 秒的位移减去前 $n - 1$ 秒的位移。`,
  ),
  generate(rng) {
    const a = Q.parse(rng.cycle(["2", "4", "1.5", "3", "0.5", "5", "2.5"]));
    const n = rng.cycle([3, 4, 5, 6, 2, 8, 10]);
    const half = a.div(Q.of(2));
    const x = half.mul(Q.of(2 * n - 1));
    const who = rng.pick([
      { en: "A car", zh: "一辆汽车" },
      { en: "A trolley", zh: "一辆小车" },
      { en: "A train", zh: "一列火车" },
    ]);
    return quantityProblem({
      prompt: t(
        `${who.en} starts from rest and accelerates uniformly at $${qty(a, "m/s^2")}$. How far does it go in the ${n}${n === 2 ? "nd" : n === 3 ? "rd" : "th"} second?`,
        `${who.zh}由静止开始以 $${qty(a, "m/s^2")}$ 的加速度做匀加速直线运动。它在第 ${n} s 内的位移是多少？`,
      ),
      answer: x,
      unit: "m",
      mistakes: [
        {
          value: half.mul(Q.of(n * n)),
          why: t(
            `This is the distance in the first ${n} seconds. The ${n}th second is only the last of them.`,
            `这是前 ${n} s 内的位移。第 ${n} s 内只是其中的最后 1 s。`,
          ),
        },
        {
          value: a.mul(Q.of(n)),
          why: t("This is the velocity at the end of the second, not the distance in it.", "这是这一秒末的速度，而不是这一秒内的位移。"),
        },
        {
          value: half.mul(Q.of((n - 1) * (n - 1))),
          why: t(
            "This is the distance in the first $n - 1$ seconds. Subtract it from the distance in the first $n$.",
            "这是前 $n - 1$ 秒的位移。要用前 $n$ 秒的位移减去它。",
          ),
        },
      ],
      solution: t(
        `From rest, $x = \\frac{1}{2}at^{2}$. After ${n} s the car has gone $\\frac{1}{2} \\times ${show(a)} \\times ${n}^{2} = ${qty(half.mul(Q.of(n * n)), "m")}$, and after ${n - 1} s, $\\frac{1}{2} \\times ${show(a)} \\times ${n - 1}^{2} = ${qty(half.mul(Q.of((n - 1) * (n - 1))), "m")}$. The ${n}th second is the difference:

$$x_{${n}} = ${show(half.mul(Q.of(n * n)))} - ${show(half.mul(Q.of((n - 1) * (n - 1))))} = ${qty(x, "m")}.$$

**Check.** $\\frac{1}{2}a(2n - 1) = \\frac{1}{2} \\times ${show(a)} \\times ${2 * n - 1} = ${show(x)}\\ \\mathrm{m}$, and it equals the average velocity in that second, $\\frac{${show(a.mul(Q.of(n - 1)))} + ${show(a.mul(Q.of(n)))}}{2}\\ \\mathrm{m/s}$, times $1\\ \\mathrm{s}$. ✓`,
        `由静止开始，$x = \\frac{1}{2}at^{2}$。${n} s 内的位移为 $\\frac{1}{2} \\times ${show(a)} \\times ${n}^{2} = ${qty(half.mul(Q.of(n * n)), "m")}$，${n - 1} s 内的位移为 $\\frac{1}{2} \\times ${show(a)} \\times ${n - 1}^{2} = ${qty(half.mul(Q.of((n - 1) * (n - 1))), "m")}$。第 ${n} s 内的位移是两者之差：

$$x_{${n}} = ${show(half.mul(Q.of(n * n)))} - ${show(half.mul(Q.of((n - 1) * (n - 1))))} = ${qty(x, "m")}.$$

**检验。** $\\frac{1}{2}a(2n - 1) = \\frac{1}{2} \\times ${show(a)} \\times ${2 * n - 1} = ${show(x)}\\ \\mathrm{m}$，也等于这一秒内的平均速度 $\\frac{${show(a.mul(Q.of(n - 1)))} + ${show(a.mul(Q.of(n)))}}{2}\\ \\mathrm{m/s}$ 乘以 $1\\ \\mathrm{s}$。✓`,
      ),
    });
  },
};

const oddRatios: KnowledgePointDef = {
  id: "distances-in-successive-intervals",
  title: t("Distances in equal intervals from rest", "初速度为零的匀加速运动在相等时间内的位移"),
  explanation: t(
    `Starting from rest with a steady acceleration, the distances covered in successive equal intervals of time are in the ratio of the odd numbers:

$$x_1 : x_2 : x_3 : \\dots = 1 : 3 : 5 : \\dots,$$

and the distances covered from the start, after $1, 2, 3, \\dots$ intervals, are as $1 : 4 : 9 : \\dots$. If a ball rolling from rest goes $0.2\\ \\mathrm{m}$ in its first second, it goes $5 \\times 0.2 = 1.0\\ \\mathrm{m}$ in its third.

> **Watch out.** The ratios hold only from rest. The $k$th interval is $(2k - 1)$ times the first, not $k$ times and not $k^{2}$ times.`,
    `由静止开始做匀加速直线运动，在连续相等的时间间隔内的位移之比等于连续奇数之比：

$$x_1 : x_2 : x_3 : \\dots = 1 : 3 : 5 : \\dots,$$

而从开始起，经过 $1, 2, 3, \\dots$ 个间隔的总位移之比为 $1 : 4 : 9 : \\dots$。若小球由静止滚下，第 1 s 内滚过 $0.2\\ \\mathrm{m}$，则第 3 s 内滚过 $5 \\times 0.2 = 1.0\\ \\mathrm{m}$。

> **注意。** 这些比例只在初速度为零时成立。第 $k$ 个间隔的位移是第一个的 $(2k - 1)$ 倍，既不是 $k$ 倍，也不是 $k^{2}$ 倍。`,
  ),
  generate(rng) {
    const d = Q.parse(rng.cycle(["0.2", "0.5", "1.5", "2", "3", "0.8", "4", "1.2"]));
    const k = rng.cycle([3, 4, 5, 2, 6, 7]);
    const T = rng.pick([1, 2]);
    const x = d.mul(Q.of(2 * k - 1));
    const ord = `${k}${k === 2 ? "nd" : k === 3 ? "rd" : "th"}`;
    const first = T === 1 ? t("first second", "第一个 1 s") : t("first 2 s", "第一个 2 s");
    const kth = T === 1 ? t(`${ord} second`, `第 ${k} 个 1 s`) : t(`${ord} interval of 2 s`, `第 ${k} 个 2 s`);
    return quantityProblem({
      prompt: t(
        `A ball rolls from rest down a slope with a steady acceleration. In the ${first.en} it rolls $${qty(d, "m")}$. How far does it roll in the ${kth.en}?`,
        `小球由静止沿斜面匀加速滚下，在${first["zh-CN"]}内滚过 $${qty(d, "m")}$。它在${kth["zh-CN"]}内滚过多远？`,
      ),
      answer: x,
      unit: "m",
      mistakes: [
        {
          value: d.mul(Q.of(k * k)),
          why: t(
            `$${k}^{2}$ times the first gives the total from the start, not the ${k}th interval alone.`,
            `第一个的 $${k}^{2}$ 倍是从开始起的总位移，而不只是第 ${k} 个间隔的位移。`,
          ),
        },
        {
          value: d.mul(Q.of(k)),
          why: t(
            "The distances grow as the odd numbers $1 : 3 : 5$, not as $1 : 2 : 3$.",
            "位移按奇数 $1 : 3 : 5$ 增大，而不是按 $1 : 2 : 3$。",
          ),
        },
        {
          value: d.mul(Q.of(2 * k + 1)),
          why: t(`The ${k}th odd number is $2k - 1 = ${2 * k - 1}$.`, `第 ${k} 个奇数是 $2k - 1 = ${2 * k - 1}$。`),
        },
      ],
      solution: t(
        `From rest, the distances in successive equal intervals are as $1 : 3 : 5 : \\dots$, so the ${k}th is $2k - 1 = ${2 * k - 1}$ times the first:

$$x_{${k}} = ${2 * k - 1} \\times ${show(d)} = ${qty(x, "m")}.$$

**Check.** The totals from the start are as $1 : 4 : 9$: after ${k} intervals $${k * k} \\times ${show(d)} = ${show(d.mul(Q.of(k * k)))}\\ \\mathrm{m}$, after ${k - 1}, $${(k - 1) * (k - 1)} \\times ${show(d)} = ${show(d.mul(Q.of((k - 1) * (k - 1))))}\\ \\mathrm{m}$; the difference is $${show(x)}\\ \\mathrm{m}$. ✓`,
        `由静止开始，连续相等时间内的位移之比为 $1 : 3 : 5 : \\dots$，所以第 ${k} 个是第一个的 $2k - 1 = ${2 * k - 1}$ 倍：

$$x_{${k}} = ${2 * k - 1} \\times ${show(d)} = ${qty(x, "m")}.$$

**检验。** 从开始起的总位移之比为 $1 : 4 : 9$：${k} 个间隔后为 $${k * k} \\times ${show(d)} = ${show(d.mul(Q.of(k * k)))}\\ \\mathrm{m}$，${k - 1} 个间隔后为 $${(k - 1) * (k - 1)} \\times ${show(d)} = ${show(d.mul(Q.of((k - 1) * (k - 1))))}\\ \\mathrm{m}$，相差 $${show(x)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

const deltaX: KnowledgePointDef = {
  id: "acceleration-from-successive-intervals",
  title: t("Acceleration from successive intervals: Δx = aT²", "由连续相等时间内的位移差求加速度：Δx = aT²"),
  explanation: t(
    `For any uniformly accelerated motion, from rest or not, the distances in two successive intervals of the same length $T$ differ by a fixed amount:

$$\\Delta x = x_2 - x_1 = aT^{2}, \\qquad a = \\frac{x_2 - x_1}{T^{2}}.$$

This is how acceleration is found from a ticker tape or a strobe photograph: if successive $0.1\\ \\mathrm{s}$ intervals cover $2.0\\ \\mathrm{cm}$ and $2.8\\ \\mathrm{cm}$, then $a = \\frac{0.008}{0.01} = 0.8\\ \\mathrm{m/s^2}$.

> **Watch out.** Divide by $T^{2}$, not $T$, and use metres with seconds.`,
    `对任何匀变速直线运动，不论初速度是否为零，连续两个相等时间间隔 $T$ 内的位移之差都是恒定的：

$$\\Delta x = x_2 - x_1 = aT^{2}, \\qquad a = \\frac{x_2 - x_1}{T^{2}}.$$

用打点计时器的纸带或频闪照片求加速度，用的就是这个关系：连续两个 $0.1\\ \\mathrm{s}$ 内分别通过 $2.0\\ \\mathrm{cm}$ 和 $2.8\\ \\mathrm{cm}$，则 $a = \\frac{0.008}{0.01} = 0.8\\ \\mathrm{m/s^2}$。

> **注意。** 要除以 $T^{2}$，而不是 $T$；长度用米，时间用秒。`,
  ),
  generate(rng) {
    const T = Q.parse(rng.cycle(["0.1", "0.2", "1", "2", "0.5", "0.04"]));
    const aChoices = T.toNumber() < 0.5 ? ["0.5", "0.8", "1.2", "2", "2.5", "1.5"] : ["0.5", "1", "1.5", "2", "3", "4"];
    const a = Q.parse(rng.pick(aChoices));
    const v0 = T.toNumber() < 0.5 ? Q.parse(rng.pick(["0.1", "0.2", "0.3", "0.4"])) : Q.of(rng.pick([1, 2, 3, 4]));
    const x1 = v0.mul(T).add(a.mul(T.pow(2)).div(Q.of(2)));
    const x2 = x1.add(a.mul(T.pow(2)));
    const small = T.toNumber() < 0.5;
    const unit = small ? "cm" : "m";
    const k = small ? Q.of(100) : Q.of(1);
    const [s1, s2] = [x1.mul(k), x2.mul(k)];
    return quantityProblem({
      prompt: small
        ? t(
            `On a ticker tape of a trolley accelerating uniformly, two successive intervals of $${qty(T, "s")}$ measure $${qty(s1, "cm")}$ and $${qty(s2, "cm")}$. What is the trolley's acceleration?`,
            `匀加速运动的小车打出的纸带上，连续两个 $${qty(T, "s")}$ 的间隔分别长 $${qty(s1, "cm")}$ 和 $${qty(s2, "cm")}$。小车的加速度是多少？`,
          )
        : t(
            `A car accelerating uniformly covers $${qty(s1, "m")}$ in one interval of $${qty(T, "s")}$ and $${qty(s2, "m")}$ in the next. What is its acceleration?`,
            `一辆汽车做匀加速直线运动，在一段 $${qty(T, "s")}$ 内通过 $${qty(s1, "m")}$，在紧接着的 $${qty(T, "s")}$ 内通过 $${qty(s2, "m")}$。它的加速度是多少？`,
          ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        { value: x2.sub(x1).div(T), why: t("Divide by $T^{2}$: $\\Delta x = aT^{2}$.", "要除以 $T^{2}$：$\\Delta x = aT^{2}$。") },
        ...(small ? [{ value: s2.sub(s1).div(T.pow(2)), why: t("Change centimetres to metres first.", "先把厘米化成米。") }] : []),
        {
          value: x2.add(x1).div(T.pow(2)),
          why: t("Use the difference of the two distances, not their sum.", "要用两段位移之差，而不是它们的和。"),
        },
      ],
      solution: t(
        `In uniformly accelerated motion, successive equal intervals differ by $\\Delta x = aT^{2}$. Here $\\Delta x = ${show(s2)} - ${show(s1)} = ${qty(s2.sub(s1), unit)}${small ? ` = ${qty(x2.sub(x1), "m")}` : ""}$, so

$$a = \\frac{\\Delta x}{T^{2}} = \\frac{${show(x2.sub(x1))}}{${paren(T)}^{2}} = ${qty(a, "m/s^2")}.$$

**Check.** The average velocities of the two intervals are $${show(x1.div(T))}$ and $${show(x2.div(T))}\\ \\mathrm{m/s}$, at moments $${show(T)}\\ \\mathrm{s}$ apart: $\\frac{${show(x2.sub(x1).div(T))}}{${show(T)}} = ${show(a)}\\ \\mathrm{m/s^2}$. ✓`,
        `匀变速直线运动中，连续相等时间内的位移差 $\\Delta x = aT^{2}$。这里 $\\Delta x = ${show(s2)} - ${show(s1)} = ${qty(s2.sub(s1), unit)}${small ? ` = ${qty(x2.sub(x1), "m")}` : ""}$，所以

$$a = \\frac{\\Delta x}{T^{2}} = \\frac{${show(x2.sub(x1))}}{${paren(T)}^{2}} = ${qty(a, "m/s^2")}.$$

**检验。** 两段的平均速度分别为 $${show(x1.div(T))}$ 和 $${show(x2.div(T))}\\ \\mathrm{m/s}$，对应的时刻相隔 $${show(T)}\\ \\mathrm{s}$：$\\frac{${show(x2.sub(x1).div(T))}}{${show(T)}} = ${show(a)}\\ \\mathrm{m/s^2}$。✓`,
      ),
    });
  },
};

/** ratiosInUniformAcceleration teaches the distance in the nth second, the odd-number ratios from rest, and Δx = aT². */
export const ratiosInUniformAcceleration: TopicDef = {
  id: "ratios-in-uniform-acceleration",
  title: t("Patterns of Uniform Acceleration", "匀变速直线运动的规律推论"),
  summary: t(
    "Find the distance in the nth second, use the odd-number ratios of motion from rest, and find an acceleration from Δx = aT².",
    "求第 n 秒内的位移，运用初速度为零时的奇数比，并由 Δx = aT² 求加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["equations-of-uniform-acceleration"],
  encompasses: [{ topic: "equations-of-uniform-acceleration", weight: 0.3 }],
  intro: t(
    `Galileo, rolling balls down a gentle slope, found that the distances covered in successive equal times grew as $1, 3, 5, 7, \\dots$: the first sign that falling bodies accelerate uniformly. From the equations of uniform acceleration follow a few such patterns, short cuts that turn long calculations into a line.

The distance in the $n$th second, the odd-number ratios from rest, and the constant difference $\\Delta x = aT^{2}$ between successive intervals are used everywhere, most of all in reading ticker tapes and strobe photographs in the laboratory.

In this lesson we use these three patterns of uniformly accelerated motion.`,
    `伽利略让小球沿平缓的斜面滚下，发现连续相等时间内通过的距离按 $1, 3, 5, 7, \\dots$ 增大：这是落体做匀加速运动的最早证据。由匀变速直线运动的公式，可以推出几条这样的规律，把冗长的计算变成一行。

第 $n$ 秒内的位移、初速度为零时的奇数比，以及连续相等时间内恒定的位移差 $\\Delta x = aT^{2}$，用途很广，尤其是在实验室里分析纸带和频闪照片时。

这节课运用匀变速直线运动的这三条推论。`,
  ),
  knowledgePoints: [nthSecond, oddRatios, deltaX],
};

const catchUp: KnowledgePointDef = {
  id: "time-to-catch-up",
  title: t("Catching up from rest", "由静止开始追赶"),
  explanation: t(
    `A car starts from rest with acceleration $a$ just as a cyclist at steady speed $v$ passes it. The car catches up when both have gone the same distance:

$$\\tfrac{1}{2}at^{2} = vt \\quad\\Rightarrow\\quad t = \\frac{2v}{a}.$$

At that moment the car is moving at $at = 2v$, twice the cyclist's speed. With $v = 6\\ \\mathrm{m/s}$ and $a = 2\\ \\mathrm{m/s^2}$, $t = 6\\ \\mathrm{s}$, after $36\\ \\mathrm{m}$.

> **Watch out.** When the two speeds are equal, at $t = \\frac{v}{a}$, the car has not caught up: it is then furthest behind. Equal distances, not equal speeds, mean meeting.`,
    `汽车由静止开始以加速度 $a$ 启动，恰在此时一辆以速度 $v$ 匀速行驶的自行车从旁经过。两者通过相同的位移时，汽车追上自行车：

$$\\tfrac{1}{2}at^{2} = vt \\quad\\Rightarrow\\quad t = \\frac{2v}{a}.$$

这时汽车的速度为 $at = 2v$，是自行车的两倍。$v = 6\\ \\mathrm{m/s}$、$a = 2\\ \\mathrm{m/s^2}$ 时，$t = 6\\ \\mathrm{s}$，追上时各走了 $36\\ \\mathrm{m}$。

> **注意。** 两者速度相等时（$t = \\frac{v}{a}$），汽车还没有追上，这时两者相距最远。相遇的条件是位移相等，而不是速度相等。`,
  ),
  generate(rng) {
    const v = Q.of(rng.cycle([4, 5, 6, 8, 10, 12, 15]));
    const a = Q.parse(rng.cycle(["1", "2", "1.5", "2.5", "3", "0.5"]));
    const time = v.mul(Q.of(2)).div(a);
    const askDistance = rng.cycle([false, true, false]);
    const dist = v.mul(time);
    const pair = rng.pick([
      { en: ["a car", "a cyclist"], zh: ["一辆汽车", "一辆自行车"] },
      { en: ["a police car", "a lorry"], zh: ["一辆警车", "一辆货车"] },
      { en: ["a motorbike", "a bus"], zh: ["一辆摩托车", "一辆公共汽车"] },
    ]);
    return quantityProblem({
      prompt: t(
        `${pair.en[0]![0]!.toUpperCase()}${pair.en[0]!.slice(1)} starts from rest at a crossing with an acceleration of $${qty(a, "m/s^2")}$, just as ${pair.en[1]} moving steadily at $${qty(v, "m/s")}$ passes it in the same direction. ${askDistance ? "How far from the crossing does it catch up?" : "How long does it take to catch up?"}`,
        `${pair.zh[0]}在路口由静止开始以 $${qty(a, "m/s^2")}$ 的加速度启动，恰在此时，${pair.zh[1]}以 $${qty(v, "m/s")}$ 的速度匀速同向驶过。${askDistance ? "在离路口多远处追上？" : "经过多长时间追上？"}`,
      ),
      answer: askDistance ? dist : time,
      unit: askDistance ? "m" : "s",
      mistakes: askDistance
        ? [
            {
              value: v.pow(2).div(a.mul(Q.of(2))),
              why: t(
                "This is how far apart they are at the greatest, when their speeds are equal; the car catches up later.",
                "这是速度相等时两者的最大距离；追上还在后面。",
              ),
            },
            {
              value: v.pow(2).div(a),
              why: t(
                "This is how far the slower one goes by the moment the speeds are equal, not where they meet.",
                "这是速度相等时匀速者走过的路程，不是相遇的位置。",
              ),
            },
          ]
        : [
            {
              value: v.div(a),
              why: t(
                "At $t = \\frac{v}{a}$ the speeds are equal, which is when they are furthest apart, not when they meet.",
                "$t = \\frac{v}{a}$ 时速度相等，此时两者相距最远，并没有相遇。",
              ),
            },
            {
              value: v.div(a.mul(Q.of(2))),
              why: t(
                "Set the distances equal: $\\frac{1}{2}at^{2} = vt$ gives $t = \\frac{2v}{a}$.",
                "令位移相等：$\\frac{1}{2}at^{2} = vt$，得 $t = \\frac{2v}{a}$。",
              ),
            },
          ],
      solution: t(
        `They meet when they have gone the same distance from the crossing:

$$\\tfrac{1}{2}at^{2} = vt \\quad\\Rightarrow\\quad t = \\frac{2v}{a} = \\frac{2 \\times ${show(v)}}{${show(a)}} = ${qty(time, "s")}${askDistance ? `, \\qquad x = vt = ${show(v)} \\times ${show(time)} = ${qty(dist, "m")}` : ""}.$$

**Check.** In $${show(time)}\\ \\mathrm{s}$ the accelerating one goes $\\frac{1}{2} \\times ${show(a)} \\times ${paren(time)}^{2} = ${show(a.mul(time.pow(2)).div(Q.of(2)))}\\ \\mathrm{m}$ and the steady one $${show(dist)}\\ \\mathrm{m}$: the same. ✓`,
        `两者从路口起走过相同的位移时相遇：

$$\\tfrac{1}{2}at^{2} = vt \\quad\\Rightarrow\\quad t = \\frac{2v}{a} = \\frac{2 \\times ${show(v)}}{${show(a)}} = ${qty(time, "s")}${askDistance ? `, \\qquad x = vt = ${show(v)} \\times ${show(time)} = ${qty(dist, "m")}` : ""}.$$

**检验。** $${show(time)}\\ \\mathrm{s}$ 内，加速者走了 $\\frac{1}{2} \\times ${show(a)} \\times ${paren(time)}^{2} = ${show(a.mul(time.pow(2)).div(Q.of(2)))}\\ \\mathrm{m}$，匀速者走了 $${show(dist)}\\ \\mathrm{m}$：相等。✓`,
      ),
    });
  },
};

const greatestGap: KnowledgePointDef = {
  id: "greatest-separation-before-catching-up",
  title: t("The greatest separation", "追上之前的最大距离"),
  explanation: t(
    `Before the accelerating car catches the cyclist, the gap first grows, while the cyclist is faster, then shrinks, once the car is faster. It is greatest when the two speeds are equal, at $t = \\frac{v}{a}$:

$$\\Delta x_{\\max} = vt - \\tfrac{1}{2}at^{2} = \\frac{v^{2}}{a} - \\frac{v^{2}}{2a} = \\frac{v^{2}}{2a}.$$

With $v = 6\\ \\mathrm{m/s}$ and $a = 2\\ \\mathrm{m/s^2}$, the gap is greatest after $3\\ \\mathrm{s}$, at $9\\ \\mathrm{m}$.

> **Watch out.** Equal speeds mark the greatest gap, not the meeting. And subtract the car's distance from the cyclist's.`,
    `加速的汽车追上自行车之前，两者的距离先增大（自行车较快时），后减小（汽车较快以后）。两者速度相等时，即 $t = \\frac{v}{a}$ 时，距离最大：

$$\\Delta x_{\\max} = vt - \\tfrac{1}{2}at^{2} = \\frac{v^{2}}{a} - \\frac{v^{2}}{2a} = \\frac{v^{2}}{2a}.$$

$v = 6\\ \\mathrm{m/s}$、$a = 2\\ \\mathrm{m/s^2}$ 时，$3\\ \\mathrm{s}$ 后距离最大，为 $9\\ \\mathrm{m}$。

> **注意。** 速度相等对应距离最大，而不是相遇。最大距离是自行车的位移减去汽车的位移。`,
  ),
  generate(rng) {
    const v = Q.of(rng.cycle([4, 5, 6, 8, 10, 12, 15]));
    const a = Q.parse(rng.cycle(["1", "2", "1.5", "2.5", "3", "0.5"]));
    const gap = v.pow(2).div(a.mul(Q.of(2)));
    const tEq = v.div(a);
    return quantityProblem({
      prompt: t(
        `A car starts from rest with an acceleration of $${qty(a, "m/s^2")}$ just as a cyclist riding steadily at $${qty(v, "m/s")}$ passes it. Before the car catches up, what is the greatest distance between them?`,
        `汽车由静止开始以 $${qty(a, "m/s^2")}$ 的加速度启动，恰在此时，以 $${qty(v, "m/s")}$ 匀速骑行的自行车从旁经过。汽车追上自行车之前，两者间的最大距离是多少？`,
      ),
      answer: gap,
      unit: "m",
      mistakes: [
        {
          value: v.pow(2).div(a),
          why: t(
            "This is how far the cyclist has gone when the speeds are equal. Subtract the car's distance, $\\frac{v^{2}}{2a}$.",
            "这是速度相等时自行车走过的路程，还要减去汽车走过的 $\\frac{v^{2}}{2a}$。",
          ),
        },
        {
          value: v.mul(Q.of(2)).div(a).mul(v),
          why: t("This is where they meet, when the gap is zero again.", "这是两者相遇的位置，此时距离又为零。"),
        },
        {
          value: tEq,
          why: t(
            "This is the time when the speeds are equal, in seconds; find the distance then.",
            "这是速度相等的时刻，单位是秒；还要求出那时的距离。",
          ),
        },
      ],
      solution: t(
        `The gap grows while the cyclist is faster and shrinks once the car is faster, so it is greatest when the speeds are equal: $at = v$, $t = \\frac{${show(v)}}{${show(a)}} = ${qty(tEq, "s")}$. Then

$$\\Delta x = vt - \\tfrac{1}{2}at^{2} = ${show(v)} \\times ${show(tEq)} - \\tfrac{1}{2} \\times ${show(a)} \\times ${paren(tEq)}^{2} = ${qty(gap, "m")}.$$

**Check.** $\\frac{v^{2}}{2a} = \\frac{${show(v.pow(2))}}{${show(a.mul(Q.of(2)))}} = ${show(gap)}\\ \\mathrm{m}$. ✓`,
        `自行车较快时距离增大，汽车较快后距离减小，所以速度相等时距离最大：$at = v$，$t = \\frac{${show(v)}}{${show(a)}} = ${qty(tEq, "s")}$。这时

$$\\Delta x = vt - \\tfrac{1}{2}at^{2} = ${show(v)} \\times ${show(tEq)} - \\tfrac{1}{2} \\times ${show(a)} \\times ${paren(tEq)}^{2} = ${qty(gap, "m")}.$$

**检验。** $\\frac{v^{2}}{2a} = \\frac{${show(v.pow(2))}}{${show(a.mul(Q.of(2)))}} = ${show(gap)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

const avoidCollision: KnowledgePointDef = {
  id: "braking-to-avoid-a-collision",
  title: t("Braking to avoid a collision", "刹车避免相撞"),
  explanation: t(
    `A car at $v_1$ comes up behind a slower lorry at $v_2$, a distance $d$ ahead, and brakes. It just avoids hitting the lorry if, by the time its speed has fallen to $v_2$, it has closed exactly the gap $d$. In the lorry's frame the car starts at $v_1 - v_2$ and must stop within $d$:

$$(v_1 - v_2)^{2} = 2ad, \\qquad a_{\\min} = \\frac{(v_1 - v_2)^{2}}{2d}.$$

A car at $30\\ \\mathrm{m/s}$, $50\\ \\mathrm{m}$ behind a lorry at $20\\ \\mathrm{m/s}$, needs $a \\ge \\frac{10^{2}}{100} = 1\\ \\mathrm{m/s^2}$.

> **Watch out.** The car need not stop, only slow to the lorry's speed. Use the difference of the speeds, not the car's own.`,
    `速度为 $v_1$ 的汽车追上前方 $d$ 处速度较小、为 $v_2$ 的货车时刹车。若汽车速度减小到 $v_2$ 时恰好追上货车，就恰好不相撞。在货车的参考系中，汽车以 $v_1 - v_2$ 的初速度开始减速，必须在 $d$ 内停下：

$$(v_1 - v_2)^{2} = 2ad, \\qquad a_{\\min} = \\frac{(v_1 - v_2)^{2}}{2d}.$$

速度为 $30\\ \\mathrm{m/s}$ 的汽车在以 $20\\ \\mathrm{m/s}$ 行驶的货车后方 $50\\ \\mathrm{m}$ 处，需要 $a \\ge \\frac{10^{2}}{100} = 1\\ \\mathrm{m/s^2}$。

> **注意。** 汽车不必停下，只要减速到与货车速度相同。要用两者的速度差，而不是汽车自身的速度。`,
  ),
  generate(rng) {
    const v1 = Q.of(rng.cycle([30, 25, 20, 32, 28, 24]));
    const dv = Q.of(rng.cycle([10, 8, 5, 12, 6]));
    const v2 = v1.sub(dv);
    const d = Q.of(rng.pick([25, 40, 50, 60, 80, 100]));
    const a = dv.pow(2).div(d.mul(Q.of(2)));
    return quantityProblem({
      prompt: t(
        `A car travelling at $${qty(v1, "m/s")}$ sees a lorry $${qty(d, "m")}$ ahead moving the same way at a steady $${qty(v2, "m/s")}$, and brakes at once. What is the least deceleration that avoids a collision?`,
        `以 $${qty(v1, "m/s")}$ 行驶的汽车发现前方 $${qty(d, "m")}$ 处有一辆货车以 $${qty(v2, "m/s")}$ 同向匀速行驶，立即刹车。不相撞所需的最小加速度大小是多少？`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        {
          value: v1.pow(2).div(d.mul(Q.of(2))),
          why: t(
            "The car need not stop, only slow to the lorry's speed: use $v_1 - v_2$.",
            "汽车不必停下，只需减速到货车的速度：要用 $v_1 - v_2$。",
          ),
        },
        {
          value: v1
            .pow(2)
            .sub(v2.pow(2))
            .div(d.mul(Q.of(2))),
          why: t(
            "The lorry moves on while the car brakes: work in the lorry's frame, with $(v_1 - v_2)^{2}$.",
            "汽车刹车时货车仍在前进：要在货车的参考系中计算，用 $(v_1 - v_2)^{2}$。",
          ),
        },
        { value: dv.pow(2).div(d), why: t("$v^{2} = 2ad$: divide by $2d$.", "$v^{2} = 2ad$：要除以 $2d$。") },
      ],
      solution: t(
        `In the lorry's frame the car approaches at $v_1 - v_2 = ${show(v1)} - ${show(v2)} = ${qty(dv, "m/s")}$ from $${qty(d, "m")}$ away, and must come to rest relative to the lorry within that gap:

$$(v_1 - v_2)^{2} = 2ad \\quad\\Rightarrow\\quad a = \\frac{${show(dv)}^{2}}{2 \\times ${show(d)}} = ${qty(a, "m/s^2")}.$$

**Check.** At this deceleration the car reaches $${show(v2)}\\ \\mathrm{m/s}$ after $\\frac{${show(dv)}}{${show(a)}} = ${show(dv.div(a))}\\ \\mathrm{s}$, having gone $\\frac{${show(v1)} + ${show(v2)}}{2} \\times ${show(dv.div(a))} = ${show(v1.add(v2).div(Q.of(2)).mul(dv.div(a)))}\\ \\mathrm{m}$, while the lorry went $${show(v2.mul(dv.div(a)))}\\ \\mathrm{m}$: the car gained exactly $${show(d)}\\ \\mathrm{m}$. ✓`,
        `在货车的参考系中，汽车以 $v_1 - v_2 = ${show(v1)} - ${show(v2)} = ${qty(dv, "m/s")}$ 的速度从 $${qty(d, "m")}$ 外接近，必须在这段距离内相对货车停下：

$$(v_1 - v_2)^{2} = 2ad \\quad\\Rightarrow\\quad a = \\frac{${show(dv)}^{2}}{2 \\times ${show(d)}} = ${qty(a, "m/s^2")}.$$

**检验。** 以这个加速度，汽车经过 $\\frac{${show(dv)}}{${show(a)}} = ${show(dv.div(a))}\\ \\mathrm{s}$ 减速到 $${show(v2)}\\ \\mathrm{m/s}$，走了 $\\frac{${show(v1)} + ${show(v2)}}{2} \\times ${show(dv.div(a))} = ${show(v1.add(v2).div(Q.of(2)).mul(dv.div(a)))}\\ \\mathrm{m}$，货车走了 $${show(v2.mul(dv.div(a)))}\\ \\mathrm{m}$：汽车恰好多走了 $${show(d)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

/** chasingAndMeeting teaches problems of one body catching up with another. */
export const chasingAndMeeting: TopicDef = {
  id: "chasing-and-meeting",
  title: t("Catching Up and Meeting", "追及与相遇"),
  summary: t(
    "Find when an accelerating body catches a steady one, their greatest separation before it does, and the braking that avoids a collision.",
    "求加速的物体何时追上匀速的物体、追上前的最大距离，以及避免相撞所需的刹车加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["equations-of-uniform-acceleration"],
  encompasses: [{ topic: "equations-of-uniform-acceleration", weight: 0.2 }],
  intro: t(
    `A police car sets off after a speeding lorry; a car comes up fast behind a slow one on a foggy road. Problems of catching up and meeting join two motions on one road, and the key is to write each body's position and ask when they are equal.

Two moments matter. Bodies **meet** when their positions are equal. The gap between them is **greatest or least** when their velocities are equal, which is also the moment that decides whether a braking car hits the one in front.

In this lesson we find catching-up times and distances, greatest separations, and the braking that avoids a collision.`,
    `警车追赶超速的货车；雾天里，一辆车从后面快速驶近一辆慢车。追及与相遇问题把两个运动放在同一条路上，关键是写出每个物体的位置，再看它们何时相等。

有两个关键时刻。两物体位置相同时**相遇**。两者速度相等时，它们之间的距离**最大或最小**，这也决定了刹车的汽车会不会撞上前车。

这节课求追及的时间和距离、追上前的最大距离，以及避免相撞所需的刹车加速度。`,
  ),
  knowledgePoints: [catchUp, greatestGap, avoidCollision],
};

const at = { x: "t/s", y: "a/(m·s⁻²)" };

/** atView is a window for an acceleration–time graph over tMax seconds with values between lo and hi. */
function atView(tMax: number, lo: number, hi: number): GraphView {
  return {
    xMax: tMax,
    xStep: 1,
    yMin: Math.min(0, lo) - (lo < 0 ? 1 : 0),
    yMax: Math.max(hi, 0) + 1,
    yStep: 1,
    xName: at.x,
    yName: at.y,
    ...(tMax > 8 && { xLabelEvery: 2 }),
  };
}

/** steps draws an acceleration–time graph of two constant pieces with the areas under them shaded. */
function steps(a1: number, t1: number, a2: number, t2: number): Figure {
  const marks: GraphMark[] = [
    {
      kind: "area",
      points: [
        [0, 0],
        [0, a1],
        [t1, a1],
        [t1, 0],
      ],
    },
    ...(a2 !== 0
      ? [
          {
            kind: "area" as const,
            points: [
              [t1, 0],
              [t1, a2],
              [t2, a2],
              [t2, 0],
            ] as Point[],
            tone: "action" as const,
          },
        ]
      : []),
    {
      kind: "line",
      points: [
        [0, a1],
        [t1, a1],
        [t1, a2],
        [t2, a2],
      ],
      accent: true,
    },
  ];
  return {
    svg: graph(atView(t2, Math.min(a1, a2), Math.max(a1, a2)), marks),
    alt: t(
      `An acceleration–time graph: ${a1} m/s² from 0 to ${t1} s, then ${a2} m/s² from ${t1} s to ${t2} s.`,
      `加速度—时间图像：0 到 ${t1} s 为 ${a1} m/s²，${t1} s 到 ${t2} s 为 ${a2} m/s²。`,
    ),
  };
}

/** stepCases are acceleration–time graphs of two pieces: a1 for t1 seconds, then a2 until t2. */
const stepCases: readonly [number, number, number, number][] = [
  [2, 3, 0, 6],
  [3, 2, -1, 6],
  [2, 4, -2, 6],
  [4, 2, 1, 5],
  [1, 5, -1, 8],
  [2, 2, 3, 4],
  [3, 3, -2, 6],
  [-2, 2, 1, 6],
  [1, 4, 2, 6],
  [2, 5, -3, 8],
  [4, 3, 0, 7],
  [-1, 3, 2, 5],
];

const areaUnderAt: KnowledgePointDef = {
  id: "change-of-velocity-from-an-acceleration-time-graph",
  title: t("Change of velocity from an acceleration–time graph", "由加速度—时间图像求速度变化量"),
  explanation: t(
    `On an **acceleration–time graph**, the **area** between the line and the time axis is the change of velocity: for a constant acceleration it is the rectangle $\\Delta v = a\\,\\Delta t$, and pieces add up. Area below the axis counts as negative.

If $a = 2\\ \\mathrm{m/s^2}$ for $3\\ \\mathrm{s}$ and then $-1\\ \\mathrm{m/s^2}$ for $2\\ \\mathrm{s}$, the velocity changes by $6 - 2 = 4\\ \\mathrm{m/s}$ in all. Adding the starting velocity gives the final one: $v = v_0 + \\Delta v$.

> **Watch out.** The area is the change of velocity, not the velocity itself, and not a distance. Count areas below the axis as negative.`,
    `在**加速度—时间图像**中，图线与时间轴所围的**面积**表示速度的变化量：加速度恒定时是矩形面积 $\\Delta v = a\\,\\Delta t$，各段相加。时间轴下方的面积取负值。

若 $a = 2\\ \\mathrm{m/s^2}$ 持续 $3\\ \\mathrm{s}$，接着 $-1\\ \\mathrm{m/s^2}$ 持续 $2\\ \\mathrm{s}$，速度共变化 $6 - 2 = 4\\ \\mathrm{m/s}$。再加上初速度，就得到末速度：$v = v_0 + \\Delta v$。

> **注意。** 面积是速度的变化量，不是速度本身，也不是位移。时间轴下方的面积取负值。`,
  ),
  figure: steps(2, 3, -1, 5),
  generate(rng) {
    const [a1, t1, a2, t2] = rng.cycle(stepCases);
    const v0 = rng.cycle([0, 2, 5, 0, 4, 10, 3]);
    const askFinal = v0 !== 0;
    const d1 = a1 * t1;
    const d2 = a2 * (t2 - t1);
    const dv = Q.of(d1 + d2);
    const v = Q.of(v0).add(dv);
    const answer = askFinal ? v : dv;
    return {
      ...quantityProblem({
        prompt: askFinal
          ? t(
              `A body moving in a straight line has a velocity of $${qty(Q.of(v0), "m/s")}$ at $t = 0$, and its acceleration is shown in the graph. What is its velocity at $${t2}\\ \\mathrm{s}$?`,
              `做直线运动的物体在 $t = 0$ 时速度为 $${qty(Q.of(v0), "m/s")}$，它的加速度如图所示。它在 $${t2}\\ \\mathrm{s}$ 时的速度是多少？`,
            )
          : t(
              `The graph shows the acceleration of a body moving in a straight line. By how much does its velocity change from $0$ to $${t2}\\ \\mathrm{s}$?`,
              `图像表示做直线运动的物体的加速度。从 $0$ 到 $${t2}\\ \\mathrm{s}$，它的速度变化了多少？`,
            ),
        answer,
        unit: "m/s",
        mistakes: [
          {
            value: Q.of(v0 + Math.abs(d1) + Math.abs(d2)),
            why: t("Area below the time axis is negative: it lowers the velocity.", "时间轴下方的面积为负：它使速度减小。"),
          },
          {
            value: Q.of(v0 + d1),
            why: t(`Add the area of the second piece, from ${t1} s to ${t2} s, too.`, `还要加上第二段（从 ${t1} s 到 ${t2} s）的面积。`),
          },
          ...(askFinal
            ? [{ value: dv, why: t("This is the change of velocity. Add the starting velocity.", "这是速度的变化量，还要加上初速度。") }]
            : []),
          {
            value: Q.of(v0 + a2),
            why: t(
              "Read the area under the graph, not the value of the acceleration at the end.",
              "要读图线下的面积，而不是末时刻的加速度值。",
            ),
          },
        ],
        solution: t(
          `The area under an acceleration–time graph is the change of velocity. The first piece gives $${a1} \\times ${t1} = ${d1}\\ \\mathrm{m/s}$, the second $${paren(Q.of(a2))} \\times (${t2} - ${t1}) = ${d2}\\ \\mathrm{m/s}$, so $\\Delta v = ${d1} + ${paren(Q.of(d2))} = ${qty(dv, "m/s")}$${
            askFinal
              ? `, and

$$v = v_0 + \\Delta v = ${v0} + ${paren(dv)} = ${qty(v, "m/s")}.$$`
              : "."
          }

**Check.** At ${t1} s the velocity is $${v0} + ${paren(Q.of(d1))} = ${v0 + d1}\\ \\mathrm{m/s}$; then $${paren(Q.of(a2))}\\ \\mathrm{m/s^2}$ for $${t2 - t1}\\ \\mathrm{s}$ brings it to $${show(v)}\\ \\mathrm{m/s}$${askFinal ? "" : `, a change of $${show(dv)}\\ \\mathrm{m/s}$ from $${v0}$`}. ✓`,
          `加速度—时间图像下的面积等于速度的变化量。第一段为 $${a1} \\times ${t1} = ${d1}\\ \\mathrm{m/s}$，第二段为 $${paren(Q.of(a2))} \\times (${t2} - ${t1}) = ${d2}\\ \\mathrm{m/s}$，所以 $\\Delta v = ${d1} + ${paren(Q.of(d2))} = ${qty(dv, "m/s")}$${
            askFinal
              ? `，

$$v = v_0 + \\Delta v = ${v0} + ${paren(dv)} = ${qty(v, "m/s")}.$$`
              : "。"
          }

**检验。** ${t1} s 时速度为 $${v0} + ${paren(Q.of(d1))} = ${v0 + d1}\\ \\mathrm{m/s}$；之后以 $${paren(Q.of(a2))}\\ \\mathrm{m/s^2}$ 运动 $${t2 - t1}\\ \\mathrm{s}$，速度变为 $${show(v)}\\ \\mathrm{m/s}$${askFinal ? "" : `，比初速度 $${v0}$ 变化了 $${show(dv)}\\ \\mathrm{m/s}$`}。✓`,
        ),
      }),
      figure: steps(a1, t1, a2, t2),
    };
  },
};

const motionFromAt: KnowledgePointDef = {
  id: "motion-from-an-acceleration-time-graph",
  title: t("Describing motion from an acceleration–time graph", "由加速度—时间图像判断运动"),
  explanation: t(
    `An acceleration–time graph tells how the velocity is changing, not the velocity itself. A horizontal line above the axis is a steady increase of velocity; on the axis, $a = 0$, the velocity stays the same, so the body moves at constant velocity or stays at rest; below the axis the velocity decreases.

Whether the body **speeds up** or **slows down** depends on the direction of the velocity too: a body moving forwards with a negative acceleration slows down.

> **Watch out.** $a = 0$ does not mean the body is at rest: it keeps whatever velocity it has.`,
    `加速度—时间图像表示速度怎样变化，而不是速度本身。在时间轴上方的水平线表示速度均匀增大；在轴上，$a = 0$，速度不变，物体做匀速直线运动或保持静止；在轴下方，速度减小。

物体是**加速**还是**减速**还要看速度的方向：向前运动而加速度为负的物体在减速。

> **注意。** $a = 0$ 并不表示物体静止：它保持原有的速度。`,
  ),
  generate(rng) {
    const [a1, t1, a2, t2] = rng.cycle(stepCases.filter(([first]) => first > 0));
    const v1 = a1 * t1;
    const who = rng.cycle([
      { en: "A trolley", zh: "一辆小车" },
      { en: "A car", zh: "一辆汽车" },
      { en: "A lift", zh: "一部电梯" },
    ]);
    const kind = a2 > 0 ? "faster" : a2 === 0 ? "steady" : "slower";
    // A body that starts from rest and slows from v1 at |a2| still moves forwards while it slows, within these cases.
    const options = {
      faster: t("it moves forwards, speeding up steadily", "向前做匀加速直线运动"),
      steady: t("it moves forwards at a constant velocity", "向前做匀速直线运动"),
      slower: t("it moves forwards, slowing down steadily", "向前做匀减速直线运动"),
      rest: t("it is at rest", "静止"),
    } as const;
    const why = t(
      `The body starts from rest and reaches $${v1}\\ \\mathrm{m/s}$ forwards at ${t1} s. After that, $a = ${a2}\\ \\mathrm{m/s^2}$: ${a2 > 0 ? "the velocity keeps growing steadily" : a2 === 0 ? "the velocity stays the same" : `the velocity falls by $${-a2}\\ \\mathrm{m/s}$ each second, and is still forwards at ${t2} s, at $${v1 + a2 * (t2 - t1)}\\ \\mathrm{m/s}$`}.`,
      `物体由静止开始，在 ${t1} s 时速度达到向前 $${v1}\\ \\mathrm{m/s}$。此后 $a = ${a2}\\ \\mathrm{m/s^2}$：${a2 > 0 ? "速度继续均匀增大" : a2 === 0 ? "速度保持不变" : `速度每秒减小 $${-a2}\\ \\mathrm{m/s}$，到 ${t2} s 时仍向前，为 $${v1 + a2 * (t2 - t1)}\\ \\mathrm{m/s}$`}。`,
    );
    const correct = options[kind];
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `${who.en} starts from rest, and its acceleration is shown in the graph. How does it move from ${t1} s to ${t2} s?`,
          `${who.zh}由静止开始运动，它的加速度如图所示。从 ${t1} s 到 ${t2} s，它怎样运动？`,
        ),
        correct,
        wrong: (["faster", "steady", "slower", "rest"] as const).filter((k) => k !== kind).map((k) => ({ text: options[k], why })),
        solution: t(
          `${why.en} So **${correct.en}**.

**Check.** The area up to ${t1} s, $${a1} \\times ${t1} = ${v1}\\ \\mathrm{m/s}$, is the velocity gained from rest, and the sign of $a$ afterwards says how it changes. ✓`,
          `${why["zh-CN"]}所以物体**${correct["zh-CN"]}**。

**检验。** ${t1} s 之前的面积 $${a1} \\times ${t1} = ${v1}\\ \\mathrm{m/s}$ 是由静止获得的速度，之后加速度的正负决定速度如何变化。✓`,
        ),
      }),
      figure: steps(a1, t1, a2, t2),
    };
  },
};

/** accelerationTimeGraphs teaches reading acceleration–time graphs. */
export const accelerationTimeGraphs: TopicDef = {
  id: "acceleration-time-graphs",
  title: t("Acceleration–Time Graphs", "加速度—时间图像"),
  summary: t(
    "Find the change of velocity as the area under an acceleration–time graph, and describe the motion it shows.",
    "由加速度—时间图像下的面积求速度变化量，并判断它所表示的运动。",
  ),
  strand: "mechanics",
  prerequisites: ["velocity-time-graphs"],
  encompasses: [{ topic: "velocity-time-graphs", weight: 0.2 }],
  intro: t(
    `A position–time graph has the velocity as its slope; a velocity–time graph has the acceleration as its slope and the displacement as its area. One step further, an **acceleration–time graph** has the change of velocity as its area.

Accelerometers in phones, cars and rockets record exactly such graphs, and engineers read the velocity from them by adding up areas. For a motion in pieces of constant acceleration, each piece is a rectangle.

In this lesson we read changes of velocity and kinds of motion from acceleration–time graphs.`,
    `位置—时间图像的斜率是速度；速度—时间图像的斜率是加速度，面积是位移。再进一步，**加速度—时间图像**的面积是速度的变化量。

手机、汽车和火箭中的加速度计记录的正是这样的图像，工程师把面积相加，就能求出速度。对分段做匀变速运动的物体，每一段都是一个矩形。

这节课由加速度—时间图像读出速度的变化量和运动的类型。`,
  ),
  knowledgePoints: [areaUnderAt, motionFromAt],
};
