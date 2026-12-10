import type { KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, type Num, qty, quantityProblem, show, toQ } from "@ga/subject-physics";

/** p writes a value for a formula, in parentheses when it is negative, so that "5 - (-3)" reads right. */
const p = (v: Num): string => {
  const q = toQ(v);
  return q.sign() < 0 ? `(${show(q)})` : show(q);
};

/** Body is something that moves along a straight line in a problem, named in both locales. */
interface Body {
  readonly en: string;
  readonly zh: string;
}

const bodies: readonly Body[] = [
  { en: "A cart on a straight track", zh: "直轨道上的一辆小车" },
  { en: "A toy train on a straight rail", zh: "直轨上的一列玩具火车" },
  { en: "A car on a straight road", zh: "直路上的一辆汽车" },
  { en: "A person walking along a straight corridor", zh: "沿直走廊行走的一个人" },
  { en: "A robot on a straight line marked on the floor", zh: "沿地面直线运动的一个机器人" },
];

const axis = t(
  "Positions are measured along the $x$-axis, which points to the right, in metres.",
  "位置沿 $x$ 轴计量，$x$ 轴向右为正方向，单位为米。",
);

const displacementOnALine: KnowledgePointDef = {
  id: "displacement-along-a-line",
  title: t("Displacement from two positions", "由两个位置求位移"),
  explanation: t(
    `The displacement of a body is its change of position, **final position minus initial position**:

$$\\Delta x = x_2 - x_1.$$

A body that goes from $x_1 = 3\\ \\mathrm{m}$ to $x_2 = 11\\ \\mathrm{m}$ has $\\Delta x = 11 - 3 = 8\\ \\mathrm{m}$; one that goes from $x_1 = 3\\ \\mathrm{m}$ to $x_2 = -2\\ \\mathrm{m}$ has $\\Delta x = -2 - 3 = -5\\ \\mathrm{m}$. The sign gives the direction: positive along the axis, negative against it.

> **Watch out.** Subtract in the order *final minus initial*. Writing $x_1 - x_2$ gives the right size with the wrong direction, and the final position $x_2$ alone is not the displacement unless the body started at the origin.`,
    `物体的位移是它位置的变化，等于**末位置减初位置**：

$$\\Delta x = x_2 - x_1.$$

从 $x_1 = 3\\ \\mathrm{m}$ 运动到 $x_2 = 11\\ \\mathrm{m}$，$\\Delta x = 11 - 3 = 8\\ \\mathrm{m}$；从 $x_1 = 3\\ \\mathrm{m}$ 运动到 $x_2 = -2\\ \\mathrm{m}$，$\\Delta x = -2 - 3 = -5\\ \\mathrm{m}$。符号表示方向：正号沿坐标轴正方向，负号与之相反。

> **注意。** 相减的顺序是*末减初*。写成 $x_1 - x_2$，大小对了，方向却反了；末位置 $x_2$ 本身也不是位移，除非物体从原点出发。`,
  ),
  generate(rng) {
    const body = rng.pick(bodies);
    const x1 = rng.nonZero(-12, 12);
    const d = rng.cycle([1, -1, 1, -1, -1, 1]) * rng.int(3, 18);
    const x2 = x1 + d;
    const back = d < 0;
    return quantityProblem({
      prompt: t(
        `${body.en} moves from $x_1 = ${qty(x1, "m")}$ to $x_2 = ${qty(x2, "m")}$. ${axis.en} What is its displacement?`,
        `${body.zh}从 $x_1 = ${qty(x1, "m")}$ 运动到 $x_2 = ${qty(x2, "m")}$。${axis["zh-CN"]}它的位移是多少？`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        {
          value: -d,
          why: t(
            "This is initial minus final. Displacement is final position minus initial position, $x_2 - x_1$.",
            "这是初位置减末位置。位移是末位置减初位置，即 $x_2 - x_1$。",
          ),
        },
        {
          value: x2,
          why: t(
            "This is the final position. The body did not start at the origin, so subtract its initial position.",
            "这是末位置。物体不是从原点出发的，要减去它的初位置。",
          ),
        },
      ],
      solution: t(
        `Displacement is final position minus initial position:

$$\\Delta x = x_2 - x_1 = ${show(x2)} - ${p(x1)} = ${qty(d, "m")}.$$

The sign is ${back ? "negative: the body moved to the left, against the axis" : "positive: the body moved to the right, along the axis"}.

**Check.** Starting at $${show(x1)}$ and moving by $${show(d)}$ ends at $${show(x1)} + ${p(d)} = ${show(x2)}$, the final position. ✓`,
        `位移等于末位置减初位置：

$$\\Delta x = x_2 - x_1 = ${show(x2)} - ${p(x1)} = ${qty(d, "m")}.$$

符号为${back ? "负：物体向左运动，与坐标轴方向相反" : "正：物体向右运动，沿坐标轴方向"}。

**检验。** 从 $${show(x1)}$ 出发，移动 $${show(d)}$，到达 $${show(x1)} + ${p(d)} = ${show(x2)}$，正是末位置。✓`,
      ),
    });
  },
};

/** Trip is a motion along a line that turns once: from x1 to x2, then back to x3. */
interface Trip {
  readonly x1: number;
  readonly x2: number;
  readonly x3: number;
}

function trip(rng: Parameters<KnowledgePointDef["generate"]>[0]): Trip {
  const s = rng.sign();
  const x1 = rng.int(-8, 8);
  const x2 = x1 + s * rng.int(6, 18);
  let x3 = x2 - s * rng.int(2, 24);
  if (x3 === x1) x3 -= s;
  return { x1, x2, x3 };
}

const tripText = (body: Body, { x1, x2, x3 }: Trip): Text =>
  t(
    `${body.en} starts at $x = ${qty(x1, "m")}$, moves to $x = ${qty(x2, "m")}$, then turns round and moves to $x = ${qty(x3, "m")}$. ${axis.en}`,
    `${body.zh}从 $x = ${qty(x1, "m")}$ 出发，运动到 $x = ${qty(x2, "m")}$，然后掉头运动到 $x = ${qty(x3, "m")}$。${axis["zh-CN"]}`,
  );

const distanceWithATurn: KnowledgePointDef = {
  id: "distance-with-a-turn",
  title: t("Distance travelled on a trip that turns", "往返运动的路程"),
  explanation: t(
    `The **distance** travelled is the length of the path, counted forwards whatever the direction. On a trip that turns, add the lengths of its parts. Going from $x = 2\\ \\mathrm{m}$ to $x = 10\\ \\mathrm{m}$ and then back to $x = 4\\ \\mathrm{m}$ covers

$$|10 - 2| + |4 - 10| = 8 + 6 = 14\\ \\mathrm{m}.$$

Distance is never negative and has no direction.

> **Watch out.** Distance is not final minus initial. That gives $4 - 2 = 2\\ \\mathrm{m}$, the displacement, which leaves out the $6\\ \\mathrm{m}$ walked out and back again. Split the trip where it turns.`,
    `**路程**是运动轨迹的长度，不论方向都往前累计。往返运动的路程，把各段的长度相加。从 $x = 2\\ \\mathrm{m}$ 运动到 $x = 10\\ \\mathrm{m}$，再返回到 $x = 4\\ \\mathrm{m}$，路程是

$$|10 - 2| + |4 - 10| = 8 + 6 = 14\\ \\mathrm{m}.$$

路程不会是负数，也没有方向。

> **注意。** 路程不是末位置减初位置。那样算得 $4 - 2 = 2\\ \\mathrm{m}$，是位移，漏掉了走出去又走回来的 $6\\ \\mathrm{m}$。要在掉头处把运动分段。`,
  ),
  generate(rng) {
    const body = rng.pick(bodies);
    const tr = trip(rng);
    const { x1, x2, x3 } = tr;
    const leg1 = Math.abs(x2 - x1);
    const leg2 = Math.abs(x3 - x2);
    const distance = leg1 + leg2;
    return quantityProblem({
      prompt: t(`${tripText(body, tr).en} What distance does it travel?`, `${tripText(body, tr)["zh-CN"]}它通过的路程是多少？`),
      answer: distance,
      unit: "m",
      mistakes: [
        {
          value: Math.abs(x3 - x1),
          why: t(
            "This is the size of the displacement, from the start straight to the end. Distance follows the path: add the two parts of the trip.",
            "这是位移的大小，从起点直接到终点。路程沿轨迹计算：把两段的长度相加。",
          ),
        },
      ],
      solution: t(
        `Split the trip where it turns. The first part, from $${show(x1)}$ to $${show(x2)}$, is $|${show(x2)} - ${p(x1)}| = ${qty(leg1, "m")}$ long; the second, from $${show(x2)}$ to $${show(x3)}$, is $|${show(x3)} - ${p(x2)}| = ${qty(leg2, "m")}$ long.

The distance is the sum of the lengths:

$$${leg1} + ${leg2} = ${qty(distance, "m")}.$$

**Check.** The distance is at least the size of the displacement, $|${show(x3)} - ${p(x1)}| = ${qty(Math.abs(x3 - x1), "m")}$, as it must be. ✓`,
        `在掉头处把运动分段。第一段从 $${show(x1)}$ 到 $${show(x2)}$，长 $|${show(x2)} - ${p(x1)}| = ${qty(leg1, "m")}$；第二段从 $${show(x2)}$ 到 $${show(x3)}$，长 $|${show(x3)} - ${p(x2)}| = ${qty(leg2, "m")}$。

路程是各段长度之和：

$$${leg1} + ${leg2} = ${qty(distance, "m")}.$$

**检验。** 路程不小于位移的大小 $|${show(x3)} - ${p(x1)}| = ${qty(Math.abs(x3 - x1), "m")}$，符合要求。✓`,
      ),
    });
  },
};

const displacementWithATurn: KnowledgePointDef = {
  id: "displacement-with-a-turn",
  title: t("Displacement on a trip that turns", "往返运动的位移"),
  explanation: t(
    `Displacement depends only on where a body starts and where it ends, not on the path between: $\\Delta x = x_{\\text{final}} - x_{\\text{initial}}$. Going from $x = 2\\ \\mathrm{m}$ to $x = 10\\ \\mathrm{m}$ and back to $x = 4\\ \\mathrm{m}$ gives

$$\\Delta x = 4 - 2 = 2\\ \\mathrm{m},$$

although the distance travelled is $14\\ \\mathrm{m}$. A body that comes back to its start has displacement zero, however far it went.

> **Watch out.** Ignore the turning point when finding the displacement: the position where the body turned is neither its start nor its end.`,
    `位移只取决于物体的起点和终点，与中间的轨迹无关：$\\Delta x = x_{\\text{末}} - x_{\\text{初}}$。从 $x = 2\\ \\mathrm{m}$ 运动到 $x = 10\\ \\mathrm{m}$，再返回到 $x = 4\\ \\mathrm{m}$，位移是

$$\\Delta x = 4 - 2 = 2\\ \\mathrm{m},$$

尽管通过的路程是 $14\\ \\mathrm{m}$。回到出发点的物体，不论走了多远，位移都为零。

> **注意。** 求位移时不用管掉头的位置：掉头点既不是起点，也不是终点。`,
  ),
  generate(rng) {
    const body = rng.pick(bodies);
    const tr = trip(rng);
    const { x1, x2, x3 } = tr;
    const d = x3 - x1;
    const distance = Math.abs(x2 - x1) + Math.abs(x3 - x2);
    return quantityProblem({
      prompt: t(`${tripText(body, tr).en} What is its displacement?`, `${tripText(body, tr)["zh-CN"]}它的位移是多少？`),
      answer: d,
      unit: "m",
      mistakes: [
        {
          value: distance,
          why: t(
            "This is the distance travelled, along the whole path. Displacement compares only the end with the start.",
            "这是沿整个轨迹的路程。位移只比较终点和起点。",
          ),
        },
        {
          value: x2 - x1,
          why: t(
            "This is the displacement of the first part only. The body ended at the last position given.",
            "这只是第一段的位移。物体最后停在题中给出的最后一个位置。",
          ),
        },
        {
          value: -d,
          why: t("This is initial minus final; displacement is final minus initial.", "这是初位置减末位置；位移是末位置减初位置。"),
        },
      ],
      solution: t(
        `Only the start, $x = ${qty(x1, "m")}$, and the end, $x = ${qty(x3, "m")}$, matter; the turn at $${show(x2)}\\ \\mathrm{m}$ does not.

$$\\Delta x = ${show(x3)} - ${p(x1)} = ${qty(d, "m")}.$$

${d < 0 ? "It is negative: the body ends to the left of where it started." : "It is positive: the body ends to the right of where it started."}

**Check.** Adding the displacements of the two parts gives the same: $(${show(x2)} - ${p(x1)}) + (${show(x3)} - ${p(x2)}) = ${x2 - x1} + ${p(x3 - x2)} = ${d}$. ✓`,
        `只有起点 $x = ${qty(x1, "m")}$ 和终点 $x = ${qty(x3, "m")}$ 有关；在 $${show(x2)}\\ \\mathrm{m}$ 处掉头与位移无关。

$$\\Delta x = ${show(x3)} - ${p(x1)} = ${qty(d, "m")}.$$

${d < 0 ? "位移为负：物体最后停在出发点的左边。" : "位移为正：物体最后停在出发点的右边。"}

**检验。** 两段位移相加，结果相同：$(${show(x2)} - ${p(x1)}) + (${show(x3)} - ${p(x2)}) = ${x2 - x1} + ${p(x3 - x2)} = ${d}$。✓`,
      ),
    });
  },
};

/** distanceAndDisplacement teaches position on a line, displacement and distance. */
export const distanceAndDisplacement: TopicDef = {
  id: "distance-and-displacement",
  title: t("Distance and Displacement", "路程和位移"),
  summary: t(
    "Describe positions on a line, and find the displacement and the distance travelled, also on trips that turn back.",
    "用坐标描述直线上的位置，求位移和路程，包括往返的运动。",
  ),
  strand: "mechanics",
  prerequisites: [],
  encompasses: [],
  intro: t(
    `To say where a body on a straight line is, choose a point as the **origin** and a direction as positive, and give its **position** $x$: the distance from the origin, with a minus sign on the negative side. A cart $5\\ \\mathrm{m}$ to the left of the origin, with the axis pointing right, is at $x = -5\\ \\mathrm{m}$.

When the body moves from $x_1$ to $x_2$, its change of position is its **displacement**, $\\Delta x = x_2 - x_1$, read "delta $x$". It has a size and a direction, given by its sign. The **distance** travelled is the length of the path it followed, which has no direction.

For a body that moves one way only, the distance is the size of the displacement. For one that turns back, they differ: a runner who goes $100\\ \\mathrm{m}$ down a track and $100\\ \\mathrm{m}$ back has travelled $200\\ \\mathrm{m}$, and has a displacement of zero.

In this lesson we find displacements from positions, then the distance and the displacement of trips that turn.`,
    `要说明直线上物体的位置，先选一点作**原点**，选一个方向为正方向，再给出它的**位置坐标** $x$：到原点的距离，在负方向一侧加负号。坐标轴向右时，在原点左边 $5\\ \\mathrm{m}$ 处的小车位于 $x = -5\\ \\mathrm{m}$。

物体从 $x_1$ 运动到 $x_2$，位置的变化叫**位移**，$\\Delta x = x_2 - x_1$，读作"德尔塔 $x$"。位移有大小，也有方向，方向由符号表示。**路程**是物体运动轨迹的长度，没有方向。

物体只朝一个方向运动时，路程等于位移的大小。往返运动则不同：沿跑道跑出 $100\\ \\mathrm{m}$ 再跑回 $100\\ \\mathrm{m}$ 的人，路程是 $200\\ \\mathrm{m}$，位移却是零。

这节课先由位置求位移，再求往返运动的路程和位移。`,
  ),
  knowledgePoints: [displacementOnALine, distanceWithATurn, displacementWithATurn],
};

/** SpeedCase is a way a problem gives a distance and a time: their units, and the unit of the speed asked. */
type SpeedCase = "metres-seconds" | "kilometres-minutes" | "kilometres-hours";

const speedFromDistance: KnowledgePointDef = {
  id: "speed-from-distance-and-time",
  title: t("Average speed from distance and time", "由路程和时间求平均速率"),
  explanation: t(
    `Average speed is the distance travelled divided by the time taken:

$$v = \\frac{s}{t}.$$

A runner who covers $400\\ \\mathrm{m}$ in $80\\ \\mathrm{s}$ has an average speed of $\\dfrac{400\\ \\mathrm{m}}{80\\ \\mathrm{s}} = 5\\ \\mathrm{m/s}$. The unit of the speed is the unit of distance over the unit of time; when they are kilometres and minutes, convert them first, to metres and seconds for $\\mathrm{m/s}$, or to kilometres and hours for $\\mathrm{km/h}$.

> **Watch out.** Dividing $1.8\\ \\mathrm{km}$ by $5\\ \\mathrm{min}$ gives $0.36$ kilometres per minute, not $0.36\\ \\mathrm{m/s}$. Keep the units with the numbers, and the unit of the answer follows.`,
    `平均速率等于路程除以所用时间：

$$v = \\frac{s}{t}.$$

一个人在 $80\\ \\mathrm{s}$ 内跑了 $400\\ \\mathrm{m}$，平均速率是 $\\dfrac{400\\ \\mathrm{m}}{80\\ \\mathrm{s}} = 5\\ \\mathrm{m/s}$。速率的单位是路程的单位除以时间的单位；若给的是千米和分钟，先换算：求 $\\mathrm{m/s}$ 就化为米和秒，求 $\\mathrm{km/h}$ 就化为千米和小时。

> **注意。** $1.8\\ \\mathrm{km}$ 除以 $5\\ \\mathrm{min}$ 得到的是每分钟 $0.36$ 千米，而不是 $0.36\\ \\mathrm{m/s}$。让单位跟着数一起运算，答案的单位就随之而来。`,
  ),
  generate(rng) {
    const kind = rng.cycle<SpeedCase>(["metres-seconds", "kilometres-minutes", "kilometres-hours"]);
    const who = rng.pick([
      { en: "A cyclist", zh: "一名骑车人" },
      { en: "A runner", zh: "一名跑步者" },
      { en: "A boat", zh: "一艘船" },
      { en: "A bus", zh: "一辆公交车" },
    ]);
    if (kind === "kilometres-hours") {
      const v = Q.of(rng.pick([40, 50, 60, 72, 80, 90, 120]));
      const time = Q.parse(rng.pick(["0.5", "1.5", "2", "2.5", "3", "0.25"]));
      const s = v.mul(time);
      return quantityProblem({
        prompt: t(
          `${who.en} travels $${qty(s, "km")}$ in $${qty(time, "h")}$. What is the average speed?`,
          `${who.zh}在 $${qty(time, "h")}$ 内行驶了 $${qty(s, "km")}$。它的平均速率是多少？`,
        ),
        answer: v,
        unit: "km/h",
        mistakes: [
          {
            value: time.div(s),
            why: t(
              "This is time over distance. Speed is distance over time, $v = s/t$.",
              "这是时间除以路程。速率是路程除以时间，$v = s/t$。",
            ),
          },
          {
            value: s.mul(time),
            why: t("Speed divides the distance by the time; it does not multiply them.", "速率是路程除以时间，而不是相乘。"),
          },
        ],
        solution: t(
          `The distance is in kilometres and the time in hours, so the speed comes out in $\\mathrm{km/h}$:

$$v = \\frac{s}{t} = \\frac{${qty(s, "km")}}{${qty(time, "h")}} = ${qty(v, "km/h")}.$$

**Check.** At $${qty(v, "km/h")}$, in $${qty(time, "h")}$ it covers $${show(v)} \\times ${show(time)} = ${qty(s, "km")}$. ✓`,
          `路程以千米、时间以小时为单位，速率的单位就是 $\\mathrm{km/h}$：

$$v = \\frac{s}{t} = \\frac{${qty(s, "km")}}{${qty(time, "h")}} = ${qty(v, "km/h")}.$$

**检验。** 以 $${qty(v, "km/h")}$ 运动 $${qty(time, "h")}$，通过 $${show(v)} \\times ${show(time)} = ${qty(s, "km")}$。✓`,
        ),
      });
    }
    if (kind === "kilometres-minutes") {
      const v = Q.of(rng.pick([5, 6, 8, 10, 12, 15]));
      const minutes = Q.of(rng.pick([2, 4, 5, 10, 12, 15, 20, 25]));
      const seconds = minutes.mul(Q.of(60));
      const metres = v.mul(seconds);
      const km = metres.div(Q.of(1000));
      return quantityProblem({
        prompt: t(
          `${who.en} travels $${qty(km, "km")}$ in $${qty(minutes, "min")}$. What is the average speed in $\\mathrm{m/s}$?`,
          `${who.zh}在 $${qty(minutes, "min")}$ 内行驶了 $${qty(km, "km")}$。它的平均速率是多少 $\\mathrm{m/s}$？`,
        ),
        answer: v,
        unit: "m/s",
        mistakes: [
          {
            value: km.div(minutes),
            why: t(
              "This divides kilometres by minutes, which gives kilometres per minute. Convert to metres and seconds first.",
              "这是千米除以分钟，得到的是千米每分。先化为米和秒。",
            ),
          },
          {
            value: metres.div(minutes),
            why: t(
              "The distance is in metres, but the time is still in minutes: a minute is $60\\ \\mathrm{s}$.",
              "路程化成了米，时间却仍是分钟：$1$ 分钟是 $60\\ \\mathrm{s}$。",
            ),
          },
        ],
        solution: t(
          `For a speed in $\\mathrm{m/s}$, convert to metres and seconds: $${qty(km, "km")} = ${qty(metres, "m")}$ and $${qty(minutes, "min")} = ${show(minutes)} \\times 60\\ \\mathrm{s} = ${qty(seconds, "s")}$. Then

$$v = \\frac{s}{t} = \\frac{${qty(metres, "m")}}{${qty(seconds, "s")}} = ${qty(v, "m/s")}.$$

**Check.** In kilometres per hour, $\\dfrac{${show(km)}\\ \\mathrm{km}}{\\frac{${show(minutes)}}{60}\\ \\mathrm{h}} = ${qty(v.mul(Q.parse("3.6")), "km/h")}$, and dividing by $3.6$ gives $${qty(v, "m/s")}$ again. ✓`,
          `求以 $\\mathrm{m/s}$ 为单位的速率，先化为米和秒：$${qty(km, "km")} = ${qty(metres, "m")}$，$${qty(minutes, "min")} = ${show(minutes)} \\times 60\\ \\mathrm{s} = ${qty(seconds, "s")}$。于是

$$v = \\frac{s}{t} = \\frac{${qty(metres, "m")}}{${qty(seconds, "s")}} = ${qty(v, "m/s")}.$$

**检验。** 用千米每时计算，$\\dfrac{${show(km)}\\ \\mathrm{km}}{\\frac{${show(minutes)}}{60}\\ \\mathrm{h}} = ${qty(v.mul(Q.parse("3.6")), "km/h")}$，除以 $3.6$ 又得到 $${qty(v, "m/s")}$。✓`,
        ),
      });
    }
    const v = Q.parse(rng.pick(["2", "2.5", "4", "5", "8", "10", "12.5", "1.5"]));
    const time = Q.of(rng.pick([20, 40, 60, 80, 120]));
    const s = v.mul(time);
    return quantityProblem({
      prompt: t(
        `${who.en} travels $${qty(s, "m")}$ in $${qty(time, "s")}$. What is the average speed?`,
        `${who.zh}在 $${qty(time, "s")}$ 内通过了 $${qty(s, "m")}$。它的平均速率是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: time.div(s),
          why: t(
            "This is time over distance. Speed is distance over time, $v = s/t$.",
            "这是时间除以路程。速率是路程除以时间，$v = s/t$。",
          ),
        },
        {
          value: s.mul(time),
          why: t("Speed divides the distance by the time; it does not multiply them.", "速率是路程除以时间，而不是相乘。"),
        },
      ],
      solution: t(
        `Divide the distance by the time:

$$v = \\frac{s}{t} = \\frac{${qty(s, "m")}}{${qty(time, "s")}} = ${qty(v, "m/s")}.$$

**Check.** At $${qty(v, "m/s")}$, in $${qty(time, "s")}$ it covers $${show(v)} \\times ${show(time)} = ${qty(s, "m")}$. ✓`,
        `用路程除以时间：

$$v = \\frac{s}{t} = \\frac{${qty(s, "m")}}{${qty(time, "s")}} = ${qty(v, "m/s")}.$$

**检验。** 以 $${qty(v, "m/s")}$ 运动 $${qty(time, "s")}$，通过 $${show(v)} \\times ${show(time)} = ${qty(s, "m")}$。✓`,
      ),
    });
  },
};

const distanceOrTime: KnowledgePointDef = {
  id: "distance-or-time-from-speed",
  title: t("Distance or time from the speed", "由速率求路程或时间"),
  explanation: t(
    `The relation $v = \\dfrac{s}{t}$ can be solved for either of the other two quantities:

$$s = vt, \\qquad t = \\frac{s}{v}.$$

A train at $80\\ \\mathrm{km/h}$ for $1.5\\ \\mathrm{h}$ covers $s = 80 \\times 1.5 = 120\\ \\mathrm{km}$; it covers $200\\ \\mathrm{km}$ in $t = \\dfrac{200}{80} = 2.5\\ \\mathrm{h}$.

> **Watch out.** The units must match before multiplying: a speed in $\\mathrm{m/s}$ times a time in minutes is not a number of metres. Convert the minutes to seconds first.`,
    `由 $v = \\dfrac{s}{t}$ 可以求出另外两个量：

$$s = vt, \\qquad t = \\frac{s}{v}.$$

火车以 $80\\ \\mathrm{km/h}$ 行驶 $1.5\\ \\mathrm{h}$，通过 $s = 80 \\times 1.5 = 120\\ \\mathrm{km}$；通过 $200\\ \\mathrm{km}$ 需要 $t = \\dfrac{200}{80} = 2.5\\ \\mathrm{h}$。

> **注意。** 相乘之前单位要配套：以 $\\mathrm{m/s}$ 为单位的速率乘以以分钟为单位的时间，得到的不是米数。先把分钟化成秒。`,
  ),
  generate(rng) {
    const who = rng.pick([
      { en: "A train", zh: "一列火车" },
      { en: "A car", zh: "一辆汽车" },
      { en: "A ferry", zh: "一艘渡船" },
    ]);
    if (rng.cycle([true, false])) {
      const v = Q.of(rng.pick([4, 5, 6, 8, 12, 15, 20, 25]));
      const minutes = Q.of(rng.pick([2, 3, 5, 8, 10, 15]));
      const seconds = minutes.mul(Q.of(60));
      const s = v.mul(seconds);
      return quantityProblem({
        prompt: t(
          `${who.en} moves at a steady $${qty(v, "m/s")}$ for $${qty(minutes, "min")}$. How far does it go?`,
          `${who.zh}以 $${qty(v, "m/s")}$ 的速率匀速运动了 $${qty(minutes, "min")}$。它通过的路程是多少？`,
        ),
        answer: s,
        unit: "m",
        mistakes: [
          {
            value: v.mul(minutes),
            why: t(
              "The speed is per second but the time is in minutes. Convert the minutes to seconds before multiplying.",
              "速率是每秒的，时间却是分钟。相乘之前先把分钟化成秒。",
            ),
          },
          {
            value: seconds.div(v),
            why: t(
              "This divides the time by the speed. The distance is speed times time, $s = vt$.",
              "这是时间除以速率。路程等于速率乘以时间，$s = vt$。",
            ),
          },
        ],
        solution: t(
          `The speed is in metres per second, so put the time in seconds: $${qty(minutes, "min")} = ${show(minutes)} \\times 60\\ \\mathrm{s} = ${qty(seconds, "s")}$. Then

$$s = vt = ${show(v)}\\ \\mathrm{m/s} \\times ${qty(seconds, "s")} = ${qty(s, "m")}.$$

**Check.** $\\dfrac{${qty(s, "m")}}{${qty(seconds, "s")}} = ${qty(v, "m/s")}$, the speed given. ✓`,
          `速率以米每秒为单位，时间就化成秒：$${qty(minutes, "min")} = ${show(minutes)} \\times 60\\ \\mathrm{s} = ${qty(seconds, "s")}$。于是

$$s = vt = ${show(v)}\\ \\mathrm{m/s} \\times ${qty(seconds, "s")} = ${qty(s, "m")}.$$

**检验。** $\\dfrac{${qty(s, "m")}}{${qty(seconds, "s")}} = ${qty(v, "m/s")}$，正是已知的速率。✓`,
        ),
      });
    }
    const v = Q.of(rng.pick([40, 60, 80, 90, 100, 120]));
    const time = Q.parse(rng.pick(["0.5", "1.5", "2.5", "0.75", "3", "1.25"]));
    const s = v.mul(time);
    return quantityProblem({
      prompt: t(
        `${who.en} moves at a steady $${qty(v, "km/h")}$. How long does it take to travel $${qty(s, "km")}$?`,
        `${who.zh}以 $${qty(v, "km/h")}$ 的速率匀速运动。通过 $${qty(s, "km")}$ 需要多长时间？`,
      ),
      answer: time,
      unit: "h",
      mistakes: [
        {
          value: v.div(s),
          why: t(
            "This is speed over distance. The time is distance over speed, $t = s/v$.",
            "这是速率除以路程。时间等于路程除以速率，$t = s/v$。",
          ),
        },
        {
          value: s.mul(v),
          why: t("The time divides the distance by the speed; it does not multiply them.", "时间是路程除以速率，而不是相乘。"),
        },
      ],
      solution: t(
        `Solve $v = \\dfrac{s}{t}$ for the time: $t = \\dfrac{s}{v}$. The distance is in kilometres and the speed in kilometres per hour, so the time comes out in hours:

$$t = \\frac{${qty(s, "km")}}{${qty(v, "km/h")}} = ${qty(time, "h")}.$$

**Check.** In $${qty(time, "h")}$ at $${qty(v, "km/h")}$ it covers $${show(v)} \\times ${show(time)} = ${qty(s, "km")}$. ✓`,
        `由 $v = \\dfrac{s}{t}$ 解出时间：$t = \\dfrac{s}{v}$。路程以千米、速率以千米每时为单位，时间就以小时为单位：

$$t = \\frac{${qty(s, "km")}}{${qty(v, "km/h")}} = ${qty(time, "h")}.$$

**检验。** 以 $${qty(v, "km/h")}$ 运动 $${qty(time, "h")}$，通过 $${show(v)} \\times ${show(time)} = ${qty(s, "km")}$。✓`,
      ),
    });
  },
};

const twoLegs: KnowledgePointDef = {
  id: "average-speed-over-two-legs",
  title: t("Average speed over a trip in two parts", "两段运动的平均速率"),
  explanation: t(
    `For a trip in parts, the average speed is the **whole distance over the whole time**. Find the time of each part first, $t = \\dfrac{s}{v}$, then

$$v_{\\text{avg}} = \\frac{s_1 + s_2}{t_1 + t_2}.$$

A cyclist rides $120\\ \\mathrm{m}$ at $4\\ \\mathrm{m/s}$, taking $30\\ \\mathrm{s}$, then $60\\ \\mathrm{m}$ at $6\\ \\mathrm{m/s}$, taking $10\\ \\mathrm{s}$. The average speed is $\\dfrac{180\\ \\mathrm{m}}{40\\ \\mathrm{s}} = 4.5\\ \\mathrm{m/s}$.

> **Watch out.** The average speed is not the mean of the two speeds, $\\dfrac{4 + 6}{2} = 5\\ \\mathrm{m/s}$. The cyclist spends longer at the slower speed, so the average is nearer to it.`,
    `分段运动的平均速率，等于**总路程除以总时间**。先求每段所用的时间 $t = \\dfrac{s}{v}$，再算

$$v_{\\text{平均}} = \\frac{s_1 + s_2}{t_1 + t_2}.$$

骑车人以 $4\\ \\mathrm{m/s}$ 骑了 $120\\ \\mathrm{m}$，用时 $30\\ \\mathrm{s}$；又以 $6\\ \\mathrm{m/s}$ 骑了 $60\\ \\mathrm{m}$，用时 $10\\ \\mathrm{s}$。平均速率是 $\\dfrac{180\\ \\mathrm{m}}{40\\ \\mathrm{s}} = 4.5\\ \\mathrm{m/s}$。

> **注意。** 平均速率不是两个速率的平均数 $\\dfrac{4 + 6}{2} = 5\\ \\mathrm{m/s}$。骑车人以较慢的速率骑得更久，所以平均速率更接近慢的那个。`,
  ),
  generate(rng) {
    const [kmh, pair] = rng.cycle<readonly [boolean, readonly [number, number]]>([
      [false, [2, 6]],
      [true, [60, 90]],
      [false, [4, 6]],
      [true, [40, 60]],
      [false, [3, 5]],
      [true, [80, 120]],
      [false, [10, 15]],
      [true, [30, 50]],
      [false, [6, 9]],
      [true, [50, 100]],
      [false, [8, 12]],
      [false, [5, 10]],
    ]);
    const who = rng.pick([
      { en: "A cyclist", zh: "一名骑车人" },
      { en: "A car", zh: "一辆汽车" },
      { en: "A runner", zh: "一名跑步者" },
    ]);
    const [v1, v2] = rng.shuffle(pair) as [number, number];
    const times = kmh ? ["0.5", "1", "1.5", "2"] : ["10", "20", "30", "40", "60"];
    const [t1, t2] = rng.sample(times, 2).map((x) => Q.parse(x)) as [Q, Q];
    const s1 = Q.of(v1).mul(t1);
    const s2 = Q.of(v2).mul(t2);
    const [dist, speed, time] = kmh ? ["km", "km/h", "h"] : ["m", "m/s", "s"];
    const total = s1.add(s2);
    const totalTime = t1.add(t2);
    const avg = total.div(totalTime);
    return quantityProblem({
      prompt: t(
        `${who.en} travels $${qty(s1, dist)}$ at $${qty(v1, speed)}$, then $${qty(s2, dist)}$ at $${qty(v2, speed)}$. What is the average speed for the whole trip?`,
        `${who.zh}以 $${qty(v1, speed)}$ 通过 $${qty(s1, dist)}$，接着以 $${qty(v2, speed)}$ 通过 $${qty(s2, dist)}$。它全程的平均速率是多少？`,
      ),
      answer: avg,
      unit: speed,
      mistakes: [
        {
          value: Q.of(v1 + v2).div(Q.of(2)),
          why: t(
            "This is the mean of the two speeds. The parts take different times, so divide the whole distance by the whole time.",
            "这是两个速率的平均数。两段用时不同，应当用总路程除以总时间。",
          ),
        },
        {
          value: total.div(t1.add(t2).add(t1)),
          why: t(
            "Check the times of the parts: each is its distance over its speed.",
            "检查各段的时间：每段时间等于这一段的路程除以速率。",
          ),
        },
      ],
      solution: t(
        `Find the time of each part, $t = \\dfrac{s}{v}$:

$$t_1 = \\frac{${qty(s1, dist)}}{${qty(v1, speed)}} = ${qty(t1, time)}, \\qquad t_2 = \\frac{${qty(s2, dist)}}{${qty(v2, speed)}} = ${qty(t2, time)}.$$

Divide the whole distance by the whole time:

$$v_{\\text{avg}} = \\frac{${show(s1)} + ${show(s2)}}{${show(t1)} + ${show(t2)}} = \\frac{${qty(total, dist)}}{${qty(totalTime, time)}} ${approx(avg)} ${qty(avg, speed)}.$$

**Check.** The average lies between the two speeds, $${show(Math.min(v1, v2))}$ and $${show(Math.max(v1, v2))}$, nearer to the one kept for longer. ✓`,
        `先求每段的时间，$t = \\dfrac{s}{v}$：

$$t_1 = \\frac{${qty(s1, dist)}}{${qty(v1, speed)}} = ${qty(t1, time)}, \\qquad t_2 = \\frac{${qty(s2, dist)}}{${qty(v2, speed)}} = ${qty(t2, time)}.$$

用总路程除以总时间：

$$v_{\\text{平均}} = \\frac{${show(s1)} + ${show(s2)}}{${show(t1)} + ${show(t2)}} = \\frac{${qty(total, dist)}}{${qty(totalTime, time)}} ${approx(avg)} ${qty(avg, speed)}.$$

**检验。** 平均速率在两个速率 $${show(Math.min(v1, v2))}$ 和 $${show(Math.max(v1, v2))}$ 之间，并且更接近持续时间较长的那个。✓`,
      ),
    });
  },
};

/** averageSpeed teaches average speed as distance over time. */
export const averageSpeed: TopicDef = {
  id: "average-speed",
  title: t("Average Speed", "平均速率"),
  summary: t(
    "Find average speed as distance over time, the distance or the time from the speed, and the average speed of a trip in parts.",
    "用路程除以时间求平均速率，由速率求路程或时间，并求分段运动的平均速率。",
  ),
  strand: "mechanics",
  prerequisites: ["distance-and-displacement", "converting-speed-units"],
  encompasses: [{ topic: "converting-speed-units", weight: 0.3 }],
  intro: t(
    `How fast a body moves is measured by how far it goes in a unit of time. Few bodies keep a steady speed: a bus speeds up, stops and starts again. Over a whole trip, its **average speed** is the distance it travelled divided by the time it took:

$$v = \\frac{s}{t}.$$

A bus that covers $12\\ \\mathrm{km}$ in $0.5\\ \\mathrm{h}$ has an average speed of $24\\ \\mathrm{km/h}$, although at moments it went at $50\\ \\mathrm{km/h}$ and at others stood still. Speed has no direction, and it is never negative.

Middle school calls this quotient the average speed; senior school calls it the average *rate* (平均速率) and keeps "average velocity" (平均速度) for displacement over time, which the next topic teaches.

In this lesson we find average speeds, use them to find distances and times, and average over a trip in two parts.`,
    `物体运动的快慢，用单位时间内通过的路程来衡量。很少有物体保持速率不变：公交车加速、停车，再启动。在整个行程中，它的**平均速率**是通过的路程除以所用的时间：

$$v = \\frac{s}{t}.$$

公交车在 $0.5\\ \\mathrm{h}$ 内行驶 $12\\ \\mathrm{km}$，平均速率是 $24\\ \\mathrm{km/h}$，尽管某些时刻它的速率达到 $50\\ \\mathrm{km/h}$，另一些时刻停着不动。速率没有方向，也不会是负数。

初中把路程与时间之比叫平均速度；高中把它叫平均速率，而把"平均速度"留给位移与时间之比，下一个主题会讲。

这节课求平均速率，用它求路程和时间，并求两段运动的平均速率。`,
  ),
  knowledgePoints: [speedFromDistance, distanceOrTime, twoLegs],
};

const velocityFromPositions: KnowledgePointDef = {
  id: "velocity-from-positions",
  title: t("Average velocity from positions and times", "由位置和时刻求平均速度"),
  explanation: t(
    `Average velocity is displacement divided by the time taken:

$$\\bar v = \\frac{\\Delta x}{\\Delta t} = \\frac{x_2 - x_1}{t_2 - t_1}.$$

A cart at $x_1 = 4\\ \\mathrm{m}$ at $t_1 = 2\\ \\mathrm{s}$ and at $x_2 = -8\\ \\mathrm{m}$ at $t_2 = 5\\ \\mathrm{s}$ has $\\bar v = \\dfrac{-8 - 4}{5 - 2} = -4\\ \\mathrm{m/s}$: it moved at $4\\ \\mathrm{m/s}$ on average, against the axis.

> **Watch out.** Divide the *change* of position by the *change* of time. The final position over the final time, $\\dfrac{-8}{5}$, measures from the origin and from the moment $t = 0$, which are not where and when this motion began.`,
    `平均速度等于位移除以所用时间：

$$\\bar v = \\frac{\\Delta x}{\\Delta t} = \\frac{x_2 - x_1}{t_2 - t_1}.$$

小车在 $t_1 = 2\\ \\mathrm{s}$ 时位于 $x_1 = 4\\ \\mathrm{m}$，在 $t_2 = 5\\ \\mathrm{s}$ 时位于 $x_2 = -8\\ \\mathrm{m}$，$\\bar v = \\dfrac{-8 - 4}{5 - 2} = -4\\ \\mathrm{m/s}$：它平均以 $4\\ \\mathrm{m/s}$ 的快慢沿与坐标轴相反的方向运动。

> **注意。** 用位置的*变化量*除以时间的*变化量*。末位置除以末时刻 $\\dfrac{-8}{5}$，是从原点、从 $t = 0$ 算起的，而这段运动并不是在那里、在那时开始的。`,
  ),
  generate(rng) {
    const body = rng.pick(bodies);
    const v = Q.parse(rng.cycle(["-4", "2", "-2.5", "1.5", "3", "-1.5", "5", "-3", "2.5", "-2"]));
    const t1 = Q.of(rng.pick([1, 2, 3, 4, 5]));
    const dt = Q.of(rng.pick([2, 4, 6, 8, 10]));
    const x1 = Q.of(rng.nonZero(-10, 10));
    const x2 = x1.add(v.mul(dt));
    const t2 = t1.add(dt);
    const dx = x2.sub(x1);
    return quantityProblem({
      prompt: t(
        `${body.en} is at $x = ${qty(x1, "m")}$ at time $t = ${qty(t1, "s")}$ and at $x = ${qty(x2, "m")}$ at $t = ${qty(t2, "s")}$. ${axis.en} What is its average velocity over this time?`,
        `${body.zh}在 $t = ${qty(t1, "s")}$ 时位于 $x = ${qty(x1, "m")}$，在 $t = ${qty(t2, "s")}$ 时位于 $x = ${qty(x2, "m")}$。${axis["zh-CN"]}这段时间内它的平均速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: x2.div(t2),
          why: t(
            "This is the final position over the final time. Divide the change of position by the change of time.",
            "这是末位置除以末时刻。应当用位置的变化量除以时间的变化量。",
          ),
        },
        {
          value: v.neg(),
          why: t("The sign is reversed: the displacement is final minus initial position.", "符号反了：位移是末位置减初位置。"),
        },
      ],
      solution: t(
        `The displacement is $\\Delta x = ${show(x2)} - ${p(x1)} = ${qty(dx, "m")}$, over $\\Delta t = ${show(t2)} - ${show(t1)} = ${qty(dt, "s")}$. So

$$\\bar v = \\frac{\\Delta x}{\\Delta t} = \\frac{${qty(dx, "m")}}{${qty(dt, "s")}} = ${qty(v, "m/s")}.$$

${v.sign() < 0 ? "The negative sign means it moved to the left, against the axis." : "The positive sign means it moved to the right, along the axis."}

**Check.** Starting at $${show(x1)}$ and moving at $${show(v)}\\ \\mathrm{m/s}$ for $${show(dt)}\\ \\mathrm{s}$ ends at $${show(x1)} + ${p(v)} \\times ${show(dt)} = ${show(x2)}$. ✓`,
        `位移 $\\Delta x = ${show(x2)} - ${p(x1)} = ${qty(dx, "m")}$，所用时间 $\\Delta t = ${show(t2)} - ${show(t1)} = ${qty(dt, "s")}$。所以

$$\\bar v = \\frac{\\Delta x}{\\Delta t} = \\frac{${qty(dx, "m")}}{${qty(dt, "s")}} = ${qty(v, "m/s")}.$$

${v.sign() < 0 ? "负号表示它向左运动，与坐标轴方向相反。" : "正号表示它向右运动，沿坐标轴方向。"}

**检验。** 从 $${show(x1)}$ 出发，以 $${show(v)}\\ \\mathrm{m/s}$ 运动 $${show(dt)}\\ \\mathrm{s}$，到达 $${show(x1)} + ${p(v)} \\times ${show(dt)} = ${show(x2)}$。✓`,
      ),
    });
  },
};

const velocityWithATurn: KnowledgePointDef = {
  id: "average-velocity-with-a-turn",
  title: t("Average velocity on a trip that turns", "往返运动的平均速度"),
  explanation: t(
    `On a trip that turns back, average velocity and average speed differ, because displacement and distance do:

$$\\bar v = \\frac{\\text{displacement}}{\\text{time}}, \\qquad \\text{average speed} = \\frac{\\text{distance}}{\\text{time}}.$$

A dog runs from $x = 0$ to $x = 30\\ \\mathrm{m}$ in $6\\ \\mathrm{s}$, then back to $x = 10\\ \\mathrm{m}$ in $4\\ \\mathrm{s}$. Its displacement is $10\\ \\mathrm{m}$ in $10\\ \\mathrm{s}$, so $\\bar v = 1\\ \\mathrm{m/s}$; its distance is $50\\ \\mathrm{m}$, so its average speed is $5\\ \\mathrm{m/s}$.

> **Watch out.** Use the whole time, both parts of the trip, and the displacement from the very start to the very end. The velocity of the first part alone, $\\dfrac{30}{6} = 5\\ \\mathrm{m/s}$, is not the average over the trip.`,
    `往返运动中，平均速度和平均速率不同，因为位移和路程不同：

$$\\bar v = \\frac{\\text{位移}}{\\text{时间}}, \\qquad \\text{平均速率} = \\frac{\\text{路程}}{\\text{时间}}.$$

一只狗在 $6\\ \\mathrm{s}$ 内从 $x = 0$ 跑到 $x = 30\\ \\mathrm{m}$，又在 $4\\ \\mathrm{s}$ 内跑回 $x = 10\\ \\mathrm{m}$。它在 $10\\ \\mathrm{s}$ 内的位移是 $10\\ \\mathrm{m}$，所以 $\\bar v = 1\\ \\mathrm{m/s}$；路程是 $50\\ \\mathrm{m}$，所以平均速率是 $5\\ \\mathrm{m/s}$。

> **注意。** 时间要用两段的总时间，位移要从最初的起点算到最后的终点。只算第一段的速度 $\\dfrac{30}{6} = 5\\ \\mathrm{m/s}$，不是全程的平均速度。`,
  ),
  generate(rng) {
    const body = rng.pick(bodies.filter((b) => !b.en.includes("walking")));
    const total = Q.of(rng.pick([10, 20, 40, 50]));
    const v = Q.parse(rng.cycle(["0.5", "-1", "1.5", "-0.5", "1", "-2", "2", "-1.5"]));
    const D = v.mul(total).toNumber();
    const s = Math.sign(D);
    const first = rng.bool() ? s * rng.int(Math.abs(D) + 4, Math.abs(D) + 25) : -s * rng.int(3, 15);
    const x1 = rng.int(-6, 6);
    const x2 = x1 + first;
    const x3 = x1 + D;
    const ta = Q.of(rng.int(2, total.toNumber() - 2));
    const tb = total.sub(ta);
    const distance = Math.abs(first) + Math.abs(D - first);
    return quantityProblem({
      prompt: t(
        `${body.en} moves from $x = ${qty(x1, "m")}$ to $x = ${qty(x2, "m")}$ in $${qty(ta, "s")}$, then turns round and moves to $x = ${qty(x3, "m")}$ in $${qty(tb, "s")}$. ${axis.en} What is its average velocity for the whole motion?`,
        `${body.zh}用 $${qty(ta, "s")}$ 从 $x = ${qty(x1, "m")}$ 运动到 $x = ${qty(x2, "m")}$，然后掉头，用 $${qty(tb, "s")}$ 运动到 $x = ${qty(x3, "m")}$。${axis["zh-CN"]}整个运动的平均速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: Q.of(distance).div(total),
          why: t(
            "This is the distance over the time, the average speed. Average velocity divides the displacement by the time.",
            "这是路程除以时间，即平均速率。平均速度是位移除以时间。",
          ),
        },
        {
          value: Q.of(first).div(ta),
          why: t(
            "This is the velocity of the first part only. Use the whole motion: the displacement from start to end over the whole time.",
            "这只是第一段的速度。要对整个运动计算：从起点到终点的位移除以总时间。",
          ),
        },
        {
          value: v.neg(),
          why: t("The sign is reversed: the displacement is final minus initial position.", "符号反了：位移是末位置减初位置。"),
        },
      ],
      solution: t(
        `The displacement runs from the start, $${show(x1)}\\ \\mathrm{m}$, to the end, $${show(x3)}\\ \\mathrm{m}$: $\\Delta x = ${show(x3)} - ${p(x1)} = ${qty(D, "m")}$. The whole time is $${show(ta)} + ${show(tb)} = ${qty(total, "s")}$. So

$$\\bar v = \\frac{\\Delta x}{\\Delta t} = \\frac{${qty(D, "m")}}{${qty(total, "s")}} = ${qty(v, "m/s")}.$$

**Check.** The average speed, $\\dfrac{${qty(distance, "m")}}{${qty(total, "s")}} = ${qty(Q.of(distance).div(total), "m/s")}$, is larger than the size of the average velocity, as it must be on a trip that turns. ✓`,
        `位移从起点 $${show(x1)}\\ \\mathrm{m}$ 算到终点 $${show(x3)}\\ \\mathrm{m}$：$\\Delta x = ${show(x3)} - ${p(x1)} = ${qty(D, "m")}$。总时间是 $${show(ta)} + ${show(tb)} = ${qty(total, "s")}$。所以

$$\\bar v = \\frac{\\Delta x}{\\Delta t} = \\frac{${qty(D, "m")}}{${qty(total, "s")}} = ${qty(v, "m/s")}.$$

**检验。** 平均速率 $\\dfrac{${qty(distance, "m")}}{${qty(total, "s")}} = ${qty(Q.of(distance).div(total), "m/s")}$ 大于平均速度的大小，往返运动正应如此。✓`,
      ),
    });
  },
};

/** Loop is a trip that ends where it started, with its length in metres. */
interface Loop {
  readonly en: (n: number, len: number) => string;
  readonly zh: (n: number, len: number) => string;
  readonly lengths: readonly number[];
  /** speeds are plausible average speeds, in metres per second. */
  readonly speeds: readonly string[];
}

const loops: readonly Loop[] = [
  {
    en: (n, len) => `A runner runs ${n === 1 ? "one lap" : `${n} laps`} of a $${len}\\ \\mathrm{m}$ track, finishing at the start,`,
    zh: (n, len) => `一名运动员沿 $${len}\\ \\mathrm{m}$ 的跑道跑了 ${n} 圈，回到起点，`,
    lengths: [200, 400],
    speeds: ["4", "5", "8"],
  },
  {
    en: (n, len) => `A swimmer swims ${2 * n} lengths of a $${len / 2}\\ \\mathrm{m}$ pool, finishing at the starting end,`,
    zh: (n, len) => `一名游泳者在 $${len / 2}\\ \\mathrm{m}$ 长的泳池里游了 ${2 * n} 个单程，回到出发的一端，`,
    lengths: [50, 100],
    speeds: ["1", "1.25", "2"],
  },
  {
    en: (n, len) => `A robot drives ${n === 1 ? "once" : "twice"} round a closed $${len}\\ \\mathrm{m}$ path back to its charger,`,
    zh: (n, len) => `一个机器人沿一条 $${len}\\ \\mathrm{m}$ 长的闭合路线绕了 ${n} 圈，回到充电座，`,
    lengths: [60, 120],
    speeds: ["0.5", "1", "2"],
  },
];

const speedAndVelocityOfALoop: KnowledgePointDef = {
  id: "speed-and-velocity-of-a-round-trip",
  title: t("Speed and velocity of a round trip", "回到起点的运动的速率和速度"),
  explanation: t(
    `A body that ends where it started has a displacement of zero, so its average velocity over the trip is zero, however fast it went. Its average speed is the distance over the time, which is not zero.

A runner who completes a $400\\ \\mathrm{m}$ lap in $80\\ \\mathrm{s}$ has an average speed of $\\dfrac{400}{80} = 5\\ \\mathrm{m/s}$ and an average velocity of $0$.

> **Watch out.** Average velocity being zero does not mean the body stood still; it means it came back. Speed answers "how fast", velocity "how far it got, in which direction, per second".`,
    `回到起点的物体，位移为零，所以全程的平均速度为零，不论它运动得多快。它的平均速率等于路程除以时间，不为零。

运动员用 $80\\ \\mathrm{s}$ 跑完 $400\\ \\mathrm{m}$ 一圈，平均速率是 $\\dfrac{400}{80} = 5\\ \\mathrm{m/s}$，平均速度是 $0$。

> **注意。** 平均速度为零，并不表示物体一直没动，而是表示它回到了原处。速率回答"运动多快"，速度回答"每秒在哪个方向上移动了多远"。`,
  ),
  generate(rng) {
    const loop = rng.cycle(loops);
    const n = rng.pick([1, 2]);
    const len = rng.pick(loop.lengths);
    const speed = Q.parse(rng.pick(loop.speeds));
    const distance = n * len;
    const time = Q.of(distance).div(speed);
    const both = (s: Q, v: Q | 0): Text =>
      t(
        `Average speed $${qty(s, "m/s")}$; average velocity $${v === 0 ? "0" : qty(v, "m/s")}$.`,
        `平均速率 $${qty(s, "m/s")}$；平均速度 $${v === 0 ? "0" : qty(v, "m/s")}$。`,
      );
    const correct = both(speed, 0);
    return choiceProblem(rng, {
      prompt: t(
        `${loop.en(n, len)} in $${qty(time, "s")}$. What are the average speed and the average velocity over the whole time?`,
        `${loop.zh(n, len)}用时 $${qty(time, "s")}$。全程的平均速率和平均速度各是多少？`,
      ),
      correct,
      wrong: [
        {
          text: both(speed, speed),
          why: t(
            "The velocity uses the displacement, and the trip ends where it began: the displacement is zero.",
            "速度用的是位移，而运动结束在起点：位移为零。",
          ),
        },
        {
          text: t("Average speed $0$; average velocity $0$.", "平均速率 $0$；平均速度 $0$。"),
          why: t(
            "The speed uses the distance, which is not zero: the path was travelled.",
            "速率用的是路程，路程不为零：这段路确实走过了。",
          ),
        },
        {
          text: both(speed.div(Q.of(2)), 0),
          why: t("Use the whole distance travelled, not half of it.", "要用走过的全部路程，而不是一半。"),
        },
      ],
      solution: t(
        `The distance travelled is $${qty(distance, "m")}$, so the average speed is $\\dfrac{${qty(distance, "m")}}{${qty(time, "s")}} = ${qty(speed, "m/s")}$.

The trip ends where it began, so the displacement is $0$, and the average velocity is $\\dfrac{0}{${qty(time, "s")}} = 0$.

**Check.** The size of the average velocity is never larger than the average speed: $0 \\le ${show(speed)}$. ✓`,
        `走过的路程是 $${qty(distance, "m")}$，所以平均速率是 $\\dfrac{${qty(distance, "m")}}{${qty(time, "s")}} = ${qty(speed, "m/s")}$。

运动结束在起点，位移为 $0$，所以平均速度是 $\\dfrac{0}{${qty(time, "s")}} = 0$。

**检验。** 平均速度的大小不会超过平均速率：$0 \\le ${show(speed)}$。✓`,
      ),
    });
  },
};

/** averageVelocity teaches average velocity as displacement over time. */
export const averageVelocity: TopicDef = {
  id: "average-velocity",
  title: t("Average Velocity", "平均速度"),
  summary: t(
    "Find average velocity as displacement over time, with its sign, and tell it apart from average speed.",
    "用位移除以时间求平均速度及其方向，并把它与平均速率区分开。",
  ),
  strand: "mechanics",
  prerequisites: ["average-speed"],
  encompasses: [
    { topic: "average-speed", weight: 0.3 },
    { topic: "distance-and-displacement", weight: 0.4 },
  ],
  intro: t(
    `Speed says how fast a body goes; it does not say where. **Velocity** says both: it is displacement per unit time, and it has a direction. Over a time $\\Delta t$ in which a body's displacement is $\\Delta x$, its **average velocity** is

$$\\bar v = \\frac{\\Delta x}{\\Delta t},$$

read "$v$ bar". Along a line, its sign gives the direction: a cart that moves $12\\ \\mathrm{m}$ against the axis in $3\\ \\mathrm{s}$ has $\\bar v = -4\\ \\mathrm{m/s}$. Its unit is that of speed.

When a body moves one way only, average velocity and average speed have the same size. When it turns back, the displacement is shorter than the distance, so the average velocity is smaller, and for a body that returns to its start it is zero.

In this lesson we find average velocities from positions and times, over trips that turn, and over trips that come back.`,
    `速率只说明物体运动的快慢，不说明往哪里运动。**速度**两者都说明：它是单位时间内的位移，有方向。在时间 $\\Delta t$ 内物体的位移为 $\\Delta x$，它的**平均速度**是

$$\\bar v = \\frac{\\Delta x}{\\Delta t},$$

读作"$v$ 拔"。在直线上，它的符号表示方向：在 $3\\ \\mathrm{s}$ 内沿与坐标轴相反的方向运动 $12\\ \\mathrm{m}$ 的小车，$\\bar v = -4\\ \\mathrm{m/s}$。它的单位与速率相同。

物体只朝一个方向运动时，平均速度的大小等于平均速率。物体掉头时，位移比路程短，平均速度就较小；回到起点的物体，平均速度为零。

这节课由位置和时刻求平均速度，再求往返运动和回到起点的运动的平均速度。`,
  ),
  knowledgePoints: [velocityFromPositions, velocityWithATurn, speedAndVelocityOfALoop],
};

const accelerationFromVelocities: KnowledgePointDef = {
  id: "acceleration-from-velocities",
  title: t("Acceleration from the change of velocity", "由速度的变化求加速度"),
  explanation: t(
    `Average acceleration is the change of velocity divided by the time it took:

$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{v - v_0}{t}.$$

A car whose velocity goes from $v_0 = 5\\ \\mathrm{m/s}$ to $v = 17\\ \\mathrm{m/s}$ in $4\\ \\mathrm{s}$ has $a = \\dfrac{17 - 5}{4} = 3\\ \\mathrm{m/s^{2}}$: its velocity grows by $3\\ \\mathrm{m/s}$ each second. The unit is metres per second **per second**, $\\mathrm{m/s^{2}}$.

> **Watch out.** Subtract the initial velocity first. $\\dfrac{v}{t} = \\dfrac{17}{4}$ treats the car as starting from rest. And keep the signs: a velocity that falls from $12\\ \\mathrm{m/s}$ to $4\\ \\mathrm{m/s}$ has a negative change, $-8\\ \\mathrm{m/s}$.`,
    `平均加速度等于速度的变化量除以所用时间：

$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{v - v_0}{t}.$$

汽车的速度在 $4\\ \\mathrm{s}$ 内从 $v_0 = 5\\ \\mathrm{m/s}$ 变为 $v = 17\\ \\mathrm{m/s}$，$a = \\dfrac{17 - 5}{4} = 3\\ \\mathrm{m/s^{2}}$：它的速度每秒增加 $3\\ \\mathrm{m/s}$。单位是米每二次方秒，$\\mathrm{m/s^{2}}$。

> **注意。** 先减去初速度。$\\dfrac{v}{t} = \\dfrac{17}{4}$ 相当于把汽车当作从静止开始运动。还要保留符号：速度从 $12\\ \\mathrm{m/s}$ 减小到 $4\\ \\mathrm{m/s}$，变化量是负的，为 $-8\\ \\mathrm{m/s}$。`,
  ),
  generate(rng) {
    const a = Q.parse(rng.cycle(["2", "-3", "1.5", "-2", "0.5", "-1.5", "3", "-4", "4", "-0.5"]));
    const time = Q.of(rng.pick([2, 3, 4, 5, 8, 10]));
    let v0 = Q.of(rng.pick([2, 4, 5, 10, 15, 20, 24]));
    if (a.sign() < 0 && v0.add(a.mul(time)).sign() < 0)
      v0 = a
        .mul(time)
        .neg()
        .add(Q.of(rng.pick([2, 4, 6])));
    const v = v0.add(a.mul(time));
    const who = rng.pick([
      { en: "A car", zh: "一辆汽车" },
      { en: "A train", zh: "一列火车" },
      { en: "A cyclist", zh: "一名骑车人" },
    ]);
    const dv = v.sub(v0);
    return quantityProblem({
      prompt: t(
        `${who.en} moving in a straight line changes its velocity from $${qty(v0, "m/s")}$ to $${qty(v, "m/s")}$ in $${qty(time, "s")}$, keeping its direction. What is its average acceleration, taking its direction of motion as positive?`,
        `${who.zh}沿直线运动，方向不变，速度在 $${qty(time, "s")}$ 内从 $${qty(v0, "m/s")}$ 变为 $${qty(v, "m/s")}$。以运动方向为正方向，它的平均加速度是多少？`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        {
          value: v.div(time),
          why: t(
            "This divides the final velocity by the time, as if it started from rest. Divide the change of velocity, $v - v_0$.",
            "这是末速度除以时间，相当于从静止开始。应当用速度的变化量 $v - v_0$ 去除。",
          ),
        },
        {
          value: a.neg(),
          why: t("The sign is reversed: the change of velocity is final minus initial.", "符号反了：速度的变化量是末速度减初速度。"),
        },
        {
          value: dv.mul(time),
          why: t(
            "Acceleration divides the change of velocity by the time; it does not multiply them.",
            "加速度是速度的变化量除以时间，而不是相乘。",
          ),
        },
      ],
      solution: t(
        `The change of velocity is $\\Delta v = v - v_0 = ${show(v)} - ${show(v0)} = ${qty(dv, "m/s")}$. Divide it by the time:

$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{${qty(dv, "m/s")}}{${qty(time, "s")}} = ${qty(a, "m/s^2")}.$$

${a.sign() < 0 ? "It is negative because the body slows down: the acceleration points against the motion." : "It is positive because the velocity grows in the direction of motion."}

**Check.** Starting at $${show(v0)}\\ \\mathrm{m/s}$ and changing by $${show(a)}\\ \\mathrm{m/s}$ each second for $${show(time)}\\ \\mathrm{s}$ gives $${show(v0)} + ${p(a)} \\times ${show(time)} = ${show(v)}\\ \\mathrm{m/s}$. ✓`,
        `速度的变化量 $\\Delta v = v - v_0 = ${show(v)} - ${show(v0)} = ${qty(dv, "m/s")}$。除以时间：

$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{${qty(dv, "m/s")}}{${qty(time, "s")}} = ${qty(a, "m/s^2")}.$$

${a.sign() < 0 ? "加速度为负，因为物体在减速：加速度的方向与运动方向相反。" : "加速度为正，因为速度沿运动方向增大。"}

**检验。** 从 $${show(v0)}\\ \\mathrm{m/s}$ 开始，每秒变化 $${show(a)}\\ \\mathrm{m/s}$，经过 $${show(time)}\\ \\mathrm{s}$ 后为 $${show(v0)} + ${p(a)} \\times ${show(time)} = ${show(v)}\\ \\mathrm{m/s}$。✓`,
      ),
    });
  },
};

const finalVelocity: KnowledgePointDef = {
  id: "final-velocity-from-acceleration",
  title: t("Velocity after a steady acceleration", "匀变速后的速度"),
  explanation: t(
    `With a steady acceleration $a$, the velocity changes by $a$ every second, so after a time $t$ it has changed by $at$:

$$v = v_0 + at.$$

A ball rolling at $v_0 = 6\\ \\mathrm{m/s}$ with $a = -1.5\\ \\mathrm{m/s^{2}}$ has, after $3\\ \\mathrm{s}$, $v = 6 + (-1.5)(3) = 1.5\\ \\mathrm{m/s}$.

> **Watch out.** The initial velocity stays in: $at$ is only the change. And a negative acceleration is added as a negative number, so it lowers the velocity; it is not subtracted a second time.`,
    `加速度 $a$ 保持不变时，速度每秒变化 $a$，经过时间 $t$ 共变化 $at$：

$$v = v_0 + at.$$

小球以 $v_0 = 6\\ \\mathrm{m/s}$ 滚动，$a = -1.5\\ \\mathrm{m/s^{2}}$，经过 $3\\ \\mathrm{s}$ 后 $v = 6 + (-1.5)(3) = 1.5\\ \\mathrm{m/s}$。

> **注意。** 初速度要保留：$at$ 只是变化量。负的加速度作为负数加上去，使速度减小；不要再把它减一次。`,
  ),
  generate(rng) {
    const a = Q.parse(rng.cycle(["2", "-1.5", "0.5", "-2", "3", "-0.5", "1.5", "-3"]));
    const time = Q.of(rng.pick([2, 3, 4, 5, 6]));
    let v0 = Q.of(rng.pick([3, 5, 8, 10, 12, 20]));
    if (a.sign() < 0 && v0.add(a.mul(time)).sign() <= 0)
      v0 = a
        .mul(time)
        .neg()
        .add(Q.of(rng.pick([1, 3, 5])));
    const v = v0.add(a.mul(time));
    const who = rng.pick([
      { en: "A ball rolling along a straight path", zh: "沿直线滚动的小球" },
      { en: "A car on a straight road", zh: "直路上的汽车" },
      { en: "A sled on straight snow", zh: "在笔直雪道上的雪橇" },
    ]);
    return quantityProblem({
      prompt: t(
        `${who.en} has velocity $${qty(v0, "m/s")}$ and a steady acceleration of $${qty(a, "m/s^2")}$, with its direction of motion positive. What is its velocity after $${qty(time, "s")}$?`,
        `${who.zh}的速度为 $${qty(v0, "m/s")}$，加速度恒为 $${qty(a, "m/s^2")}$，以运动方向为正方向。经过 $${qty(time, "s")}$ 后它的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: a.mul(time),
          why: t(
            "This is the change of velocity only. Add it to the initial velocity, $v = v_0 + at$.",
            "这只是速度的变化量。要加上初速度：$v = v_0 + at$。",
          ),
        },
        {
          value: v0.sub(a.mul(time)),
          why: t("The change $at$ is added with its sign, not subtracted.", "变化量 $at$ 应带着符号加上去，而不是减去。"),
        },
        { value: v0.add(a), why: t("The acceleration acts for the whole time: multiply it by $t$.", "加速度作用了整段时间：要乘以 $t$。") },
      ],
      solution: t(
        `In $${qty(time, "s")}$ the velocity changes by $at = ${p(a)} \\times ${show(time)} = ${qty(a.mul(time), "m/s")}$. Add the change to the initial velocity:

$$v = v_0 + at = ${show(v0)} + ${p(a.mul(time))} = ${qty(v, "m/s")}.$$

**Check.** The acceleration ${a.sign() < 0 ? "points against the motion, so the speed fell" : "points along the motion, so the speed grew"}: from $${show(v0)}$ to $${show(v)}\\ \\mathrm{m/s}$. ✓`,
        `在 $${qty(time, "s")}$ 内速度的变化量为 $at = ${p(a)} \\times ${show(time)} = ${qty(a.mul(time), "m/s")}$。把变化量加到初速度上：

$$v = v_0 + at = ${show(v0)} + ${p(a.mul(time))} = ${qty(v, "m/s")}.$$

**检验。** 加速度${a.sign() < 0 ? "与运动方向相反，速率减小" : "与运动方向相同，速率增大"}：从 $${show(v0)}$ 变为 $${show(v)}\\ \\mathrm{m/s}$。✓`,
      ),
    });
  },
};

const speedingUp: KnowledgePointDef = {
  id: "speeding-up-or-slowing-down",
  title: t("Speeding up or slowing down", "加速还是减速"),
  explanation: t(
    `Whether a body speeds up depends on the signs of its velocity and its acceleration **together**:

- the same sign, both positive or both negative: it **speeds up**;
- opposite signs: it **slows down**;
- zero acceleration: its velocity stays the same.

A car moving in the negative direction, $v = -10\\ \\mathrm{m/s}$, with $a = -2\\ \\mathrm{m/s^{2}}$ speeds up: each second its velocity becomes $2\\ \\mathrm{m/s}$ more negative, $-12$, $-14$, …, so it goes faster.

> **Watch out.** A negative acceleration does not always mean slowing down, and a positive one does not always mean speeding up. The sign of $a$ alone depends only on which way the axis points.`,
    `物体是加速还是减速，取决于速度和加速度的符号**放在一起**看：

- 符号相同，同为正或同为负：**加速**；
- 符号相反：**减速**；
- 加速度为零：速度保持不变。

沿负方向运动的汽车，$v = -10\\ \\mathrm{m/s}$，$a = -2\\ \\mathrm{m/s^{2}}$，它在加速：速度每秒变得更负 $2\\ \\mathrm{m/s}$，$-12$、$-14$……所以越来越快。

> **注意。** 加速度为负并不一定是减速，加速度为正也不一定是加速。单看 $a$ 的符号，只反映坐标轴朝哪边。`,
  ),
  generate(rng) {
    const sv = rng.sign();
    const kind = rng.cycle(["up", "down", "down", "up", "steady", "down", "up"] as const);
    const v = Q.of(sv * rng.pick([3, 4, 6, 8, 10, 12]));
    const a = kind === "steady" ? Q.zero : Q.parse(rng.pick(["0.5", "1", "1.5", "2", "3"])).mul(Q.of(kind === "up" ? sv : -sv));
    const upT = t("It is speeding up.", "它在加速。");
    const downT = t("It is slowing down.", "它在减速。");
    const steadyT = t("Its speed is not changing.", "它的速率不变。");
    const correct = kind === "up" ? upT : kind === "down" ? downT : steadyT;
    const byA = a.sign() > 0 ? upT : a.sign() < 0 ? downT : undefined;
    const whyFor = (o: Text): Text | undefined =>
      o === byA
        ? t(
            "This goes by the sign of the acceleration alone. Compare it with the sign of the velocity.",
            "这只看了加速度的符号。要把它和速度的符号比较。",
          )
        : undefined;
    const options = [upT, downT, steadyT];
    const sentence =
      kind === "up"
        ? ["They have the same sign, so the body speeds up.", "两者符号相同，物体加速。"]
        : kind === "down"
          ? ["They have opposite signs, so the body slows down.", "两者符号相反，物体减速。"]
          : ["The acceleration is zero, so the velocity does not change.", "加速度为零，速度不变。"];
    const next = v.add(a);
    return choiceProblem(rng, {
      prompt: t(
        `A body moving along the $x$-axis has, at this moment, velocity $v = ${qty(v, "m/s")}$ and acceleration $a = ${qty(a, "m/s^2")}$. Which is true at this moment?`,
        `沿 $x$ 轴运动的物体，此刻速度 $v = ${qty(v, "m/s")}$，加速度 $a = ${qty(a, "m/s^2")}$。此刻下列哪种说法正确？`,
      ),
      correct,
      wrong: options
        .filter((o) => o !== correct)
        .map((o) => {
          const why = whyFor(o);
          return { text: o, ...(why && { why }) };
        }),
      order: options,
      solution: t(
        `The velocity is ${v.sign() > 0 ? "positive" : "negative"} and the acceleration is ${a.sign() > 0 ? "positive" : a.sign() < 0 ? "negative" : "zero"}. ${sentence[0]}

**Check.** One second later, if the acceleration stays the same, the velocity is $${show(v)} + ${p(a)} = ${show(next)}\\ \\mathrm{m/s}$, whose size, $${show(next.abs())}$, is ${next.abs().cmp(v.abs()) > 0 ? "larger" : next.abs().cmp(v.abs()) < 0 ? "smaller" : "the same"} than $${show(v.abs())}$. ✓`,
        `速度为${v.sign() > 0 ? "正" : "负"}，加速度${a.sign() > 0 ? "为正" : a.sign() < 0 ? "为负" : "为零"}。${sentence[1]}

**检验。** 若加速度保持不变，一秒后速度为 $${show(v)} + ${p(a)} = ${show(next)}\\ \\mathrm{m/s}$，大小 $${show(next.abs())}$ ${next.abs().cmp(v.abs()) > 0 ? "大于" : next.abs().cmp(v.abs()) < 0 ? "小于" : "等于"} $${show(v.abs())}$。✓`,
      ),
    });
  },
};

/** acceleration teaches acceleration as the rate of change of velocity. */
export const acceleration: TopicDef = {
  id: "acceleration",
  title: t("Acceleration", "加速度"),
  summary: t(
    "Find acceleration as change of velocity over time, the velocity after a steady acceleration, and whether a body speeds up or slows down.",
    "用速度变化量除以时间求加速度，求匀变速后的速度，并判断物体是加速还是减速。",
  ),
  strand: "mechanics",
  prerequisites: ["average-velocity"],
  encompasses: [{ topic: "average-velocity", weight: 0.2 }],
  intro: t(
    `A car pulling away from traffic lights and a train braking into a station both change their velocity. How fast velocity changes is **acceleration**: the change of velocity per unit time,

$$a = \\frac{\\Delta v}{\\Delta t}.$$

A car that goes from rest to $20\\ \\mathrm{m/s}$ in $8\\ \\mathrm{s}$ gains $2.5\\ \\mathrm{m/s}$ of velocity each second: its acceleration is $2.5\\ \\mathrm{m/s^{2}}$, read "metres per second squared", a velocity per second.

Like velocity, acceleration has a direction, given along a line by its sign. A body whose velocity and acceleration point the same way speeds up; one whose acceleration points against its velocity slows down. Braking is an acceleration too, in everyday words a deceleration.

In this lesson we find accelerations from changes of velocity, use a steady acceleration to find a later velocity, and read from the signs whether a body speeds up or slows down.`,
    `汽车在红绿灯前起步，火车进站刹车，速度都在变化。速度变化的快慢叫**加速度**，等于单位时间内速度的变化量：

$$a = \\frac{\\Delta v}{\\Delta t}.$$

汽车在 $8\\ \\mathrm{s}$ 内从静止加速到 $20\\ \\mathrm{m/s}$，速度每秒增加 $2.5\\ \\mathrm{m/s}$：加速度是 $2.5\\ \\mathrm{m/s^{2}}$，读作"米每二次方秒"，即每秒的速度变化。

和速度一样，加速度有方向，在直线上用符号表示。速度和加速度方向相同，物体加速；加速度与速度方向相反，物体减速。刹车也是一种加速度，生活中叫减速。

这节课由速度的变化求加速度，由恒定的加速度求之后的速度，并从符号判断物体是加速还是减速。`,
  ),
  knowledgePoints: [accelerationFromVelocities, finalVelocity, speedingUp],
};
