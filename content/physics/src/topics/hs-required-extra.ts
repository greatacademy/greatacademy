import type { Figure, KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, graph, qty, quantityProblem, show } from "@ga/subject-physics";
import type { Case, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));
/** num turns a computed number, such as a square root, into an exact decimal of twelve significant figures. */
const num = (x: number): Q => Q.parse(Number(x.toPrecision(12)).toFixed(10));
const g10 = n(10);

/** Angle holds the sine, cosine and tangent of an angle used in problems, with a note giving them where they are not exact. */
interface Angle {
  readonly deg: number;
  readonly sin: Q;
  readonly cos: Q;
  readonly tan: Q;
  readonly noteEn: string;
  readonly noteZh: string;
}
const angle = (deg: number): Angle => {
  const r = (deg * Math.PI) / 180;
  if (deg === 37 || deg === 53) {
    const [s, c] = deg === 37 ? ["0.6", "0.8"] : ["0.8", "0.6"];
    const note = `$\\sin ${deg}^{\\circ} = ${s}$, $\\cos ${deg}^{\\circ} = ${c}$`;
    return { deg, sin: n(s), cos: n(c), tan: n(s).div(n(c)), noteEn: ` (${note}.)`, noteZh: `（${note}。）` };
  }
  return { deg, sin: num(Math.sin(r)), cos: num(Math.cos(r)), tan: num(Math.tan(r)), noteEn: "", noteZh: "" };
};
const sqrtQ = (q: Q): Q => num(Math.sqrt(q.toNumber()));

// Displacement on a plane

const legs = [
  { a: 30, b: 40, d1: "east", d2: "north", z1: "向东", z2: "向北" },
  { a: 60, b: 80, d1: "north", d2: "west", z1: "向北", z2: "向西" },
  { a: 90, b: 120, d1: "west", d2: "south", z1: "向西", z2: "向南" },
  { a: 50, b: 120, d1: "south", d2: "east", z1: "向南", z2: "向东" },
  { a: 80, b: 150, d1: "east", d2: "south", z1: "向东", z2: "向南" },
  { a: 70, b: 240, d1: "north", d2: "east", z1: "向北", z2: "向东" },
  { a: 200, b: 150, d1: "west", d2: "north", z1: "向西", z2: "向北" },
  { a: 120, b: 160, d1: "south", d2: "west", z1: "向南", z2: "向西" },
  { a: 160, b: 300, d1: "east", d2: "north", z1: "向东", z2: "向北" },
  { a: 400, b: 300, d1: "north", d2: "west", z1: "向北", z2: "向西" },
  { a: 240, b: 100, d1: "west", d2: "south", z1: "向西", z2: "向南" },
  { a: 210, b: 280, d1: "south", d2: "east", z1: "向南", z2: "向东" },
] as const;

const twoLegs: KnowledgePointDef = {
  id: "displacement-of-a-two-leg-trip",
  title: t("Displacement of a two-leg trip", "两段路程的位移"),
  explanation: t(
    `On a plane, displacement is the arrow from the start to the end. For a trip of $a$ in one direction and then $b$ at right angles,

- the **distance** is the length of the path: $a + b$;
- the **displacement** is the hypotenuse: $\\sqrt{a^{2} + b^{2}}$, pointing from the start to the end.

> **Watch out.** Distances add as numbers; displacements add as arrows. Two legs at right angles never give a displacement of $a + b$ or $a - b$.`,
    `在平面上，位移是从起点指向终点的有向线段。先沿一个方向走 $a$，再沿垂直方向走 $b$：

- **路程**是轨迹的长度：$a + b$；
- **位移**的大小是斜边：$\\sqrt{a^{2} + b^{2}}$，方向从起点指向终点。

> **注意。** 路程按数相加，位移按矢量（箭头）相加。互相垂直的两段，位移既不是 $a + b$，也不是 $a - b$。`,
  ),
  generate(rng) {
    const c = rng.cycle(legs);
    const [a, b] = [n(c.a), n(c.b)];
    const d = sqrtQ(a.mul(a).add(b.mul(b)));
    return quantityProblem({
      prompt: t(
        `A student walks $${qty(a, "m")}$ ${c.d1}, then $${qty(b, "m")}$ ${c.d2}. How large is the student's displacement?`,
        `一名学生先${c.z1}走 $${qty(a, "m")}$，再${c.z2}走 $${qty(b, "m")}$。这名学生的位移有多大？`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        {
          value: a.add(b),
          why: t(
            "That is the distance walked; displacement is the straight line from start to end.",
            "那是路程，位移是从起点到终点的直线距离。",
          ),
        },
        {
          value: a.sub(b).abs(),
          why: t("The legs are at right angles, not opposite: use Pythagoras.", "两段互相垂直而不是方向相反，要用勾股定理。"),
        },
      ],
      solution: withCheck(
        t(
          `The two legs are at right angles, so the displacement is the hypotenuse:

$$s = \\sqrt{${show(a)}^{2} + ${show(b)}^{2}} = ${qty(d, "m")}.$$`,
          `两段互相垂直，位移是直角三角形的斜边：

$$s = \\sqrt{${show(a)}^{2} + ${show(b)}^{2}} = ${qty(d, "m")}.$$`,
        ),
        t(
          `$${show(d)}$ lies between the longer leg, $${show(a.cmp(b) > 0 ? a : b)}$, and the distance, $${show(a.add(b))}$. ✓`,
          `$${show(d)}$ 介于较长的一段 $${show(a.cmp(b) > 0 ? a : b)}$ 和路程 $${show(a.add(b))}$ 之间。✓`,
        ),
      ),
    });
  },
};

/** laps are a track's radius in m, the fraction of a lap run, and whether the distance or the displacement is asked. */
const laps = [
  { R: 50, f: "1/4", ask: "s" },
  { R: 40, f: "1/2", ask: "s" },
  { R: 30, f: "3/4", ask: "s" },
  { R: 60, f: "1/4", ask: "d" },
  { R: 20, f: "1/2", ask: "d" },
  { R: 45, f: "3/4", ask: "d" },
  { R: 100, f: "1/2", ask: "s" },
  { R: 80, f: "1/4", ask: "s" },
  { R: 35, f: "3/4", ask: "d" },
  { R: 70, f: "1/2", ask: "d" },
  { R: 25, f: "3/4", ask: "s" },
  { R: 90, f: "1/4", ask: "d" },
] as const;

const circleTrip: KnowledgePointDef = {
  id: "distance-and-displacement-on-a-circle",
  title: t("Distance and displacement on a circle", "圆周上的路程和位移"),
  explanation: t(
    `Running round a circular track of radius $R$:

- the **distance** is the arc length: a fraction $f$ of a lap is $f \\times 2\\pi R$;
- the **displacement** is the chord from start to end: a quarter or three quarters of a lap gives $\\sqrt{2}\\,R$, half a lap gives $2R$, a whole lap gives $0$.

> **Watch out.** Three quarters of a lap is a **shorter** displacement than half a lap, though the distance is longer: the end has come back towards the start.`,
    `沿半径为 $R$ 的圆形跑道跑步：

- **路程**是弧长：跑了一圈的 $f$，路程为 $f \\times 2\\pi R$；
- **位移**是从起点到终点的弦：四分之一圈或四分之三圈为 $\\sqrt{2}\\,R$，半圈为 $2R$，一整圈为 $0$。

> **注意。** 四分之三圈的路程比半圈长，位移却比半圈**短**：终点又往起点靠近了。`,
  ),
  generate(rng) {
    const c = rng.cycle(laps);
    const R = n(c.R);
    const f = { "1/4": 0.25, "1/2": 0.5, "3/4": 0.75 }[c.f];
    const fracEn = { "1/4": "a quarter of a lap", "1/2": "half a lap", "3/4": "three quarters of a lap" }[c.f];
    const fracZh = { "1/4": "四分之一圈", "1/2": "半圈", "3/4": "四分之三圈" }[c.f];
    const s = num(f * 2 * Math.PI * c.R);
    const d = c.f === "1/2" ? R.mul(n(2)) : num(Math.SQRT2 * c.R);
    const prompt = (en: string, zh: string) =>
      t(
        `A runner starts on a circular track of radius $${qty(R, "m")}$ and runs ${fracEn}. ${en}`,
        `运动员从半径为 $${qty(R, "m")}$ 的圆形跑道上某点出发，跑了${fracZh}。${zh}`,
      );
    if (c.ask === "s") {
      return quantityProblem({
        prompt: prompt("What distance has the runner covered?", "运动员通过的路程是多少？"),
        answer: s,
        unit: "m",
        sigFigs: 3,
        mistakes: [
          { value: d, why: t("That is the displacement, the chord; the distance is the arc.", "那是位移（弦长），路程是弧长。") },
          { value: num(f * Math.PI * c.R), why: t("A whole lap is $2\\pi R$, not $\\pi R$.", "一整圈是 $2\\pi R$，不是 $\\pi R$。") },
        ],
        solution: withCheck(
          t(
            `The distance is the arc: $${f} \\times 2\\pi \\times ${show(R)} ${approx(s, 3)} ${qty(s, "m", 3)}$.`,
            `路程是弧长：$${f} \\times 2\\pi \\times ${show(R)} ${approx(s, 3)} ${qty(s, "m", 3)}$。`,
          ),
          t(
            `It is longer than the displacement, $${show(d, 3)}\\ \\mathrm{m}$, as an arc is longer than its chord. ✓`,
            `它比位移 $${show(d, 3)}\\ \\mathrm{m}$ 长，弧总比弦长。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: prompt("How large is the runner's displacement?", "运动员的位移有多大？"),
      answer: d,
      unit: "m",
      sigFigs: 3,
      mistakes: [
        { value: s, why: t("That is the distance along the arc; displacement is the straight chord.", "那是沿弧的路程，位移是直的弦。") },
        ...(c.f === "1/2"
          ? [{ value: R, why: t("Half a lap ends on the opposite side: a diameter, $2R$.", "跑半圈到达正对面：位移是直径 $2R$。") }]
          : [
              {
                value: R.mul(n(2)),
                why: t(
                  "Only half a lap ends a diameter away; here the chord is $\\sqrt{2}R$.",
                  "只有半圈才相距一条直径，这里弦长为 $\\sqrt{2}R$。",
                ),
              },
            ]),
      ],
      solution: withCheck(
        c.f === "1/2"
          ? t(
              `Half a lap ends at the opposite end of a diameter: $s = 2R = ${qty(d, "m")}$.`,
              `跑半圈到达直径的另一端：$s = 2R = ${qty(d, "m")}$。`,
            )
          : t(
              `Start and end are on two radii at right angles, so the chord is $\\sqrt{R^{2} + R^{2}} = \\sqrt{2}\\,R ${approx(d, 3)} ${qty(d, "m", 3)}$.`,
              `起点和终点所在的两条半径互相垂直，弦长为 $\\sqrt{R^{2} + R^{2}} = \\sqrt{2}\\,R ${approx(d, 3)} ${qty(d, "m", 3)}$。`,
            ),
        t(
          `It is no more than the diameter $${show(R.mul(n(2)))}\\ \\mathrm{m}$, the farthest two points of the track can be. ✓`,
          `它不超过直径 $${show(R.mul(n(2)))}\\ \\mathrm{m}$，即跑道上两点的最大距离。✓`,
        ),
      ),
    });
  },
};

/** rides are two legs at right angles in m, the total time in s, and whether speed or velocity is asked. */
const rides = [
  { a: 300, b: 400, t: 100, ask: "speed" },
  { a: 600, b: 800, t: 200, ask: "velocity" },
  { a: 90, b: 120, t: 30, ask: "speed" },
  { a: 500, b: 1200, t: 260, ask: "velocity" },
  { a: 800, b: 600, t: 140, ask: "speed" },
  { a: 120, b: 160, t: 40, ask: "velocity" },
  { a: 240, b: 70, t: 50, ask: "speed" },
  { a: 1500, b: 2000, t: 500, ask: "velocity" },
  { a: 60, b: 80, t: 20, ask: "speed" },
  { a: 700, b: 2400, t: 625, ask: "velocity" },
  { a: 450, b: 600, t: 150, ask: "speed" },
  { a: 900, b: 1200, t: 250, ask: "velocity" },
] as const;

const planeAverages: KnowledgePointDef = {
  id: "average-speed-and-velocity-on-a-plane",
  title: t("Average speed and velocity on a plane", "平面上的平均速率与平均速度"),
  explanation: t(
    `Two averages describe a trip that turns:

- **average speed** $= \\frac{\\text{distance}}{t}$, a scalar;
- **average velocity** $= \\frac{\\text{displacement}}{t}$, a vector from start to end.

For legs $a$ and $b$ at right angles in a total time $t$: average speed $\\frac{a + b}{t}$, average velocity $\\frac{\\sqrt{a^{2}+b^{2}}}{t}$.

> **Watch out.** On a path that turns, the size of the average velocity is **less** than the average speed; they are equal only on a straight path in one direction.`,
    `描述转弯的运动有两种平均：

- **平均速率** $= \\frac{\\text{路程}}{t}$，是标量；
- **平均速度** $= \\frac{\\text{位移}}{t}$，是矢量，方向从起点指向终点。

互相垂直的两段 $a$、$b$，共用时 $t$：平均速率为 $\\frac{a + b}{t}$，平均速度大小为 $\\frac{\\sqrt{a^{2}+b^{2}}}{t}$。

> **注意。** 轨迹转弯时，平均速度的大小**小于**平均速率；只有单向直线运动时两者才相等。`,
  ),
  generate(rng) {
    const c = rng.cycle(rides);
    const [a, b, tt] = [n(c.a), n(c.b), n(c.t)];
    const d = sqrtQ(a.mul(a).add(b.mul(b)));
    const speed = a.add(b).div(tt);
    const vel = d.div(tt);
    const prompt = t(
      `A cyclist rides $${qty(a, "m")}$ east along one street, then $${qty(b, "m")}$ north along another, taking $${qty(tt, "s")}$ in all.`,
      `骑车人沿一条街向东骑行 $${qty(a, "m")}$，再沿另一条街向北骑行 $${qty(b, "m")}$，共用时 $${qty(tt, "s")}$。`,
    );
    if (c.ask === "speed") {
      return quantityProblem({
        prompt: t(`${prompt.en} What is the average speed?`, `${prompt["zh-CN"]}平均速率是多少？`),
        answer: speed,
        unit: "m/s",
        sigFigs: 3,
        mistakes: [
          {
            value: vel,
            why: t(
              "That is the size of the average velocity; average speed uses the distance.",
              "那是平均速度的大小，平均速率用路程计算。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `Distance $= ${show(a)} + ${show(b)} = ${qty(a.add(b), "m")}$, so the average speed is $\\frac{${show(a.add(b))}}{${show(tt)}} ${approx(speed, 3)} ${qty(speed, "m/s", 3)}$.`,
            `路程 $= ${show(a)} + ${show(b)} = ${qty(a.add(b), "m")}$，平均速率为 $\\frac{${show(a.add(b))}}{${show(tt)}} ${approx(speed, 3)} ${qty(speed, "m/s", 3)}$。`,
          ),
          t(
            `It exceeds the average velocity, $\\frac{${show(d)}}{${show(tt)}} ${approx(vel, 3)} ${show(vel, 3)}\\ \\mathrm{m/s}$, as it must on a path that turns. ✓`,
            `它大于平均速度的大小 $\\frac{${show(d)}}{${show(tt)}} ${approx(vel, 3)} ${show(vel, 3)}\\ \\mathrm{m/s}$，转弯的运动正应如此。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(`${prompt.en} How large is the average velocity?`, `${prompt["zh-CN"]}平均速度的大小是多少？`),
      answer: vel,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        {
          value: speed,
          why: t("That is the average speed; the average velocity uses the displacement.", "那是平均速率，平均速度用位移计算。"),
        },
      ],
      solution: withCheck(
        t(
          `Displacement $= \\sqrt{${show(a)}^{2} + ${show(b)}^{2}} = ${qty(d, "m")}$, so the average velocity is $\\frac{${show(d)}}{${show(tt)}} ${approx(vel, 3)} ${qty(vel, "m/s", 3)}$, pointing from start to end.`,
          `位移 $= \\sqrt{${show(a)}^{2} + ${show(b)}^{2}} = ${qty(d, "m")}$，平均速度大小为 $\\frac{${show(d)}}{${show(tt)}} ${approx(vel, 3)} ${qty(vel, "m/s", 3)}$，方向从起点指向终点。`,
        ),
        t(
          `It is less than the average speed, $${show(speed, 3)}\\ \\mathrm{m/s}$, as it must be on a path that turns. ✓`,
          `它小于平均速率 $${show(speed, 3)}\\ \\mathrm{m/s}$，转弯的运动正应如此。✓`,
        ),
      ),
    });
  },
};

/** displacementOnAPlane teaches distance, displacement and the two averages for motion that turns on a plane. */
export const displacementOnAPlane: TopicDef = {
  id: "displacement-on-a-plane",
  title: t("Displacement on a Plane", "平面上的位移"),
  summary: t(
    "Find the displacement of trips with legs at right angles and of runs round a circular track, and tell average speed from average velocity.",
    "求互相垂直的两段路程和沿圆形跑道运动的位移，区分平均速率和平均速度。",
  ),
  strand: "mechanics",
  prerequisites: ["average-velocity", "scalars-and-vectors"],
  encompasses: [],
  intro: t(
    `A straight track makes displacement easy: it is a signed number. But a walk round the block or a lap of a running track turns, and then displacement shows its nature as an arrow.

The arrow runs straight from start to finish, whatever path was taken. Its length is found with Pythagoras or the geometry of a circle, and it is never longer than the path.

That is why average velocity, displacement over time, can be much smaller than average speed, and why a full lap has an average velocity of zero.`,
    `在直线上，位移只是一个带正负号的数。但绕街区走一圈、沿跑道跑一圈，运动方向在变，位移就显出它作为箭头（矢量）的本质。

不论走的是什么路径，位移这根箭头都从起点直指终点。它的长度要用勾股定理或圆的几何来求，而且从不超过路程。

所以平均速度（位移除以时间）可能比平均速率小得多；跑完一整圈，平均速度为零。`,
  ),
  knowledgePoints: [twoLegs, circleTrip, planeAverages],
};

// Reading motion graphs

/** meetings are two bodies' starting positions in m and velocities in m/s, their names, and whether the time or the place of meeting is asked. */
const meetings = [
  { x1: 0, v1: 4, x2: 30, v2: -2, en: ["car A", "car B"], zh: ["甲车", "乙车"], ask: "t" },
  { x1: 0, v1: 3, x2: 20, v2: 1, en: ["runner A", "runner B"], zh: ["运动员甲", "运动员乙"], ask: "x" },
  { x1: 10, v1: 2, x2: 46, v2: -4, en: ["cart A", "cart B"], zh: ["小车甲", "小车乙"], ask: "t" },
  { x1: 0, v1: 5, x2: 24, v2: 2, en: ["cyclist A", "cyclist B"], zh: ["骑车人甲", "骑车人乙"], ask: "x" },
  { x1: -10, v1: 4, x2: 30, v2: -1, en: ["boat A", "boat B"], zh: ["船甲", "船乙"], ask: "t" },
  { x1: 0, v1: 6, x2: 36, v2: 0, en: ["a bus", "a parked van"], zh: ["公交车", "停着的面包车"], ask: "x" },
  { x1: 5, v1: 3, x2: 45, v2: -5, en: ["robot A", "robot B"], zh: ["机器人甲", "机器人乙"], ask: "t" },
  { x1: 0, v1: 2, x2: 12, v2: "0.5", en: ["walker A", "walker B"], zh: ["行人甲", "行人乙"], ask: "x" },
  { x1: 20, v1: -2, x2: -16, v2: 4, en: ["toy car A", "toy car B"], zh: ["玩具车甲", "玩具车乙"], ask: "t" },
  { x1: 0, v1: 8, x2: 48, v2: -4, en: ["train A", "train B"], zh: ["列车甲", "列车乙"], ask: "x" },
  { x1: 0, v1: "1.5", x2: 18, v2: "-0.5", en: ["ant A", "ant B"], zh: ["蚂蚁甲", "蚂蚁乙"], ask: "t" },
  { x1: 8, v1: 4, x2: 32, v2: 1, en: ["drone A", "drone B"], zh: ["无人机甲", "无人机乙"], ask: "x" },
] as const;

const niceStep = (span: number) => [2, 5, 10, 20].find((s) => span / s <= 8) ?? 20;

const meetingGraph: KnowledgePointDef = {
  id: "meeting-on-a-position-time-graph",
  title: t("Meeting on a position–time graph", "位置—时间图像上的相遇"),
  explanation: t(
    `On a position–time ($x$–$t$) graph, two bodies **meet** where their lines cross: at that moment they are at the same position.

- The crossing's $t$ is **when** they meet; its $x$ is **where**.
- Each line's slope is that body's velocity; a downward slope means motion in the negative direction.

To find the crossing exactly, write $x = x_0 + vt$ for each body and set the two equal.

> **Watch out.** Crossing lines on an $x$–$t$ graph mean meeting; crossing lines on a $v$–$t$ graph only mean equal velocities at that moment.`,
    `在位置—时间（$x$–$t$）图像上，两条图线的**交点**表示两物体相遇：此刻它们位于同一位置。

- 交点的 $t$ 是相遇的**时刻**，$x$ 是相遇的**位置**；
- 每条图线的斜率是该物体的速度，向下倾斜表示沿负方向运动。

要精确求交点，可对每个物体写出 $x = x_0 + vt$，令两式相等。

> **注意。** $x$–$t$ 图线相交表示相遇；$v$–$t$ 图线相交只表示此刻速度相等。`,
  ),
  generate(rng) {
    const c = rng.cycle(meetings);
    const [x1, v1, x2, v2] = [n(c.x1), n(c.v1), n(c.x2), n(c.v2)];
    const tm = x2.sub(x1).div(v1.sub(v2));
    const xm = x1.add(v1.mul(tm));
    const T = tm.toNumber() * 2;
    const at = (x0: Q, v: Q) => x0.toNumber() + v.toNumber() * T;
    const atQ = (x0: Q, v: Q) => x0.toNumber() + (v.toNumber() * T) / 4;
    const ys = [c.x1, c.x2, at(x1, v1), at(x2, v2)].map(Number);
    const step = niceStep(Math.max(...ys) - Math.min(0, ...ys));
    const yMin = Math.floor(Math.min(0, ...ys) / step) * step;
    const yMax = Math.ceil(Math.max(...ys) / step) * step;
    const figure = fig(
      graph({ xMax: T, xStep: tm.toNumber() > 6 ? 2 : 1, yMin, yMax, yStep: step, xName: "t/s", yName: "x/m" }, [
        {
          kind: "line",
          points: [
            [0, Number(c.x1)],
            [T, at(x1, v1)],
          ],
          accent: true,
        },
        {
          kind: "line",
          points: [
            [0, Number(c.x2)],
            [T, at(x2, v2)],
          ],
          tone: "action",
        },
        { kind: "label", at: [T / 4, atQ(x1, v1)], text: "A", dir: atQ(x1, v1) > atQ(x2, v2) ? "n" : "s" },
        { kind: "label", at: [T / 4, atQ(x2, v2)], text: "B", dir: atQ(x2, v2) > atQ(x1, v1) ? "n" : "s" },
      ]),
      "Two straight position–time lines, A and B, that cross.",
      "甲、乙两条相交的直线位置—时间图像。",
    );
    const head = t(
      `The graph shows the positions of ${c.en[0]} (A) and ${c.en[1]} (B) moving along the $x$-axis.`,
      `图为${c.zh[0]}（A）和${c.zh[1]}（B）沿 $x$ 轴运动的位置—时间图像。`,
    );
    const work = t(
      `From the graph, A starts at $${show(x1)}\\ \\mathrm{m}$ with velocity $${show(v1)}\\ \\mathrm{m/s}$ and B at $${show(x2)}\\ \\mathrm{m}$ with $${show(v2)}\\ \\mathrm{m/s}$. They meet when $${show(x1)} + ${show(v1)}t = ${show(x2)} + (${show(v2)})t$, so $t = ${qty(tm, "s")}$ and $x = ${show(x1)} + ${show(v1)} \\times ${show(tm)} = ${qty(xm, "m")}$.`,
      `由图像，A 从 $${show(x1)}\\ \\mathrm{m}$ 处以 $${show(v1)}\\ \\mathrm{m/s}$ 运动，B 从 $${show(x2)}\\ \\mathrm{m}$ 处以 $${show(v2)}\\ \\mathrm{m/s}$ 运动。相遇时 $${show(x1)} + ${show(v1)}t = ${show(x2)} + (${show(v2)})t$，得 $t = ${qty(tm, "s")}$，$x = ${show(x1)} + ${show(v1)} \\times ${show(tm)} = ${qty(xm, "m")}$。`,
    );
    const check = t(
      `B is then at $${show(x2)} + (${show(v2)}) \\times ${show(tm)} = ${show(xm)}\\ \\mathrm{m}$ too: the lines cross at $(${show(tm)}, ${show(xm)})$. ✓`,
      `此时 B 也在 $${show(x2)} + (${show(v2)}) \\times ${show(tm)} = ${show(xm)}\\ \\mathrm{m}$ 处：两线交于 $(${show(tm)}, ${show(xm)})$。✓`,
    );
    if (c.ask === "t") {
      return {
        ...quantityProblem({
          prompt: t(`${head.en} When do they meet?`, `${head["zh-CN"]}它们何时相遇？`),
          answer: tm,
          unit: "s",
          mistakes: [
            {
              value: x2.sub(x1).div(v1.add(v2)).abs(),
              why: t("Use the difference of the velocities (with their signs), not the sum.", "要用两速度（带符号）之差，不是和。"),
            },
            { value: xm, why: t("That is where they meet; the time is the crossing's $t$.", "那是相遇的位置，时间是交点的 $t$。") },
          ],
          solution: withCheck(work, check),
        }),
        figure,
      };
    }
    return {
      ...quantityProblem({
        prompt: t(`${head.en} At what position do they meet?`, `${head["zh-CN"]}它们在什么位置相遇？`),
        answer: xm,
        unit: "m",
        mistakes: [
          { value: tm, why: t("That is when they meet; the position is the crossing's $x$.", "那是相遇的时刻，位置是交点的 $x$。") },
          { value: v1.mul(tm), why: t("Add A's starting position to the distance it moves.", "要把 A 的初始位置加上它移动的距离。") },
        ],
        solution: withCheck(work, check),
      }),
      figure,
    };
  },
};

const vtCats = {
  fu: {
    name: t("Moving forward, speeding up", "沿正方向运动，速度增大"),
    not: t(
      "Check the sign of $v$ for the direction, and whether $|v|$ grows or shrinks.",
      "看 $v$ 的正负判断方向，看 $|v|$ 变大还是变小。",
    ),
  },
  fd: {
    name: t("Moving forward, slowing down", "沿正方向运动，速度减小"),
    not: t(
      "Check the sign of $v$ for the direction, and whether $|v|$ grows or shrinks.",
      "看 $v$ 的正负判断方向，看 $|v|$ 变大还是变小。",
    ),
  },
  bu: {
    name: t("Moving backward, speeding up", "沿负方向运动，速度增大"),
    not: t(
      "Check the sign of $v$ for the direction, and whether $|v|$ grows or shrinks.",
      "看 $v$ 的正负判断方向，看 $|v|$ 变大还是变小。",
    ),
  },
  bd: {
    name: t("Moving backward, slowing down", "沿负方向运动，速度减小"),
    not: t(
      "Check the sign of $v$ for the direction, and whether $|v|$ grows or shrinks.",
      "看 $v$ 的正负判断方向，看 $|v|$ 变大还是变小。",
    ),
  },
} as const;

const vtCases: readonly Case<keyof typeof vtCats>[] = [
  {
    q: t(
      "On a $v$–$t$ graph, the velocity changes from $2$ to $6\\ \\mathrm{m/s}$.",
      "$v$–$t$ 图像上，速度从 $2$ 变为 $6\\ \\mathrm{m/s}$。",
    ),
    k: "fu",
    reason: t("$v > 0$ and $|v|$ grows: **forward, speeding up**.", "$v > 0$ 且 $|v|$ 变大：**沿正方向，速度增大**。"),
  },
  {
    q: t(
      "On a $v$–$t$ graph, the velocity changes from $8$ to $3\\ \\mathrm{m/s}$.",
      "$v$–$t$ 图像上，速度从 $8$ 变为 $3\\ \\mathrm{m/s}$。",
    ),
    k: "fd",
    reason: t("$v > 0$ and $|v|$ shrinks: **forward, slowing down**.", "$v > 0$ 且 $|v|$ 变小：**沿正方向，速度减小**。"),
  },
  {
    q: t(
      "On a $v$–$t$ graph, the velocity changes from $-2$ to $-7\\ \\mathrm{m/s}$.",
      "$v$–$t$ 图像上，速度从 $-2$ 变为 $-7\\ \\mathrm{m/s}$。",
    ),
    k: "bu",
    reason: t(
      "$v < 0$ and $|v|$ grows: **backward, speeding up**, though the graph slopes down.",
      "$v < 0$ 且 $|v|$ 变大：**沿负方向，速度增大**，尽管图线向下倾斜。",
    ),
  },
  {
    q: t(
      "On a $v$–$t$ graph, the velocity changes from $-9$ to $-4\\ \\mathrm{m/s}$.",
      "$v$–$t$ 图像上，速度从 $-9$ 变为 $-4\\ \\mathrm{m/s}$。",
    ),
    k: "bd",
    reason: t(
      "$v < 0$ and $|v|$ shrinks: **backward, slowing down**, though the graph slopes up.",
      "$v < 0$ 且 $|v|$ 变小：**沿负方向，速度减小**，尽管图线向上倾斜。",
    ),
  },
  {
    q: t("The line lies above the $t$-axis and slopes down towards it.", "图线在 $t$ 轴上方，向下倾斜靠近 $t$ 轴。"),
    k: "fd",
    reason: t("Positive and shrinking: **forward, slowing down**.", "为正且变小：**沿正方向，速度减小**。"),
  },
  {
    q: t("The line lies below the $t$-axis and slopes down, away from it.", "图线在 $t$ 轴下方，向下倾斜远离 $t$ 轴。"),
    k: "bu",
    reason: t("Negative and growing in size: **backward, speeding up**.", "为负且大小变大：**沿负方向，速度增大**。"),
  },
  {
    q: t("The line lies below the $t$-axis and slopes up towards it.", "图线在 $t$ 轴下方，向上倾斜靠近 $t$ 轴。"),
    k: "bd",
    reason: t("Negative and shrinking in size: **backward, slowing down**.", "为负且大小变小：**沿负方向，速度减小**。"),
  },
  {
    q: t("The line lies above the $t$-axis and slopes up, away from it.", "图线在 $t$ 轴上方，向上倾斜远离 $t$ 轴。"),
    k: "fu",
    reason: t("Positive and growing: **forward, speeding up**.", "为正且变大：**沿正方向，速度增大**。"),
  },
  {
    q: t(
      "At this moment $v = -3\\ \\mathrm{m/s}$ and $a = -1\\ \\mathrm{m/s^{2}}$.",
      "此刻 $v = -3\\ \\mathrm{m/s}$，$a = -1\\ \\mathrm{m/s^{2}}$。",
    ),
    k: "bu",
    reason: t(
      "$v$ and $a$ have the same sign: speeding up, in the negative direction: **backward, speeding up**.",
      "$v$ 与 $a$ 同号：加速，方向为负：**沿负方向，速度增大**。",
    ),
  },
  {
    q: t(
      "At this moment $v = -6\\ \\mathrm{m/s}$ and $a = 2\\ \\mathrm{m/s^{2}}$.",
      "此刻 $v = -6\\ \\mathrm{m/s}$，$a = 2\\ \\mathrm{m/s^{2}}$。",
    ),
    k: "bd",
    reason: t(
      "$v$ and $a$ have opposite signs: slowing, in the negative direction: **backward, slowing down**.",
      "$v$ 与 $a$ 异号：减速，方向为负：**沿负方向，速度减小**。",
    ),
  },
  {
    q: t(
      "At this moment $v = 5\\ \\mathrm{m/s}$ and $a = 2\\ \\mathrm{m/s^{2}}$.",
      "此刻 $v = 5\\ \\mathrm{m/s}$，$a = 2\\ \\mathrm{m/s^{2}}$。",
    ),
    k: "fu",
    reason: t("Same signs, both positive: **forward, speeding up**.", "同号且都为正：**沿正方向，速度增大**。"),
  },
  {
    q: t(
      "At this moment $v = 4\\ \\mathrm{m/s}$ and $a = -1\\ \\mathrm{m/s^{2}}$.",
      "此刻 $v = 4\\ \\mathrm{m/s}$，$a = -1\\ \\mathrm{m/s^{2}}$。",
    ),
    k: "fd",
    reason: t("Opposite signs, $v$ positive: **forward, slowing down**.", "异号，$v$ 为正：**沿正方向，速度减小**。"),
  },
];

const vtDirection: KnowledgePointDef = {
  id: "direction-and-speeding-on-a-velocity-time-graph",
  title: t("Direction and speeding up on a v–t graph", "由 v–t 图像判断运动方向与快慢变化"),
  explanation: t(
    `A velocity–time graph answers two separate questions:

- **Which way?** The sign of $v$: above the $t$-axis is the positive direction, below it the negative.
- **Faster or slower?** Whether the graph moves **away from** the $t$-axis (speeding up) or **towards** it (slowing down). Equivalently, $v$ and $a$ with the same sign mean speeding up; opposite signs mean slowing down.

> **Watch out.** A line sloping down is not always slowing down: below the axis, a falling line means the body is speeding up in the negative direction.`,
    `速度—时间图像回答两个不同的问题：

- **向哪运动？**看 $v$ 的正负：在 $t$ 轴上方为正方向，下方为负方向；
- **变快还是变慢？**看图线是**远离** $t$ 轴（加速）还是**靠近** $t$ 轴（减速）。也可以说：$v$ 与 $a$ 同号则加速，异号则减速。

> **注意。** 图线向下倾斜不一定是减速：在 $t$ 轴下方，向下倾斜表示沿负方向加速。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      vtCats,
      vtCases,
      t(
        "Read the sign of $v$ for the direction, then ask whether $|v|$ grows or shrinks.",
        "先看 $v$ 的正负定方向，再看 $|v|$ 变大还是变小。",
      ),
    ),
};

/** turnings are a starting velocity in m/s, a steady deceleration in m/s², the time shown in s, and what is asked. */
const turnings = [
  { v0: 8, a: 2, T: 6, ask: "max" },
  { v0: 6, a: 2, T: 5, ask: "disp" },
  { v0: 10, a: 2, T: 8, ask: "dist" },
  { v0: 12, a: 3, T: 6, ask: "max" },
  { v0: 9, a: 3, T: 5, ask: "disp" },
  { v0: 4, a: 1, T: 6, ask: "dist" },
  { v0: 6, a: 3, T: 4, ask: "max" },
  { v0: 10, a: 2, T: 7, ask: "disp" },
  { v0: 8, a: 4, T: 3, ask: "dist" },
  { v0: 12, a: 2, T: 8, ask: "max" },
  { v0: 8, a: 2, T: 7, ask: "disp" },
  { v0: 6, a: 2, T: 6, ask: "dist" },
] as const;

const turnaround: KnowledgePointDef = {
  id: "turning-back-on-a-velocity-time-graph",
  title: t("Turning back on a v–t graph", "v–t 图像中的折返"),
  explanation: t(
    `When a $v$–$t$ line crosses the $t$-axis, the body **stops and turns back**. The area between the line and the axis is the displacement, counted **positive above** the axis and **negative below**.

- The body is **farthest ahead** at the moment $v = 0$: the area of the triangle above the axis.
- The **displacement** at a later time is the area above minus the area below.
- The **distance** travelled is the area above plus the area below.

> **Watch out.** After the turn the body is coming back, so the displacement shrinks while the distance keeps growing.`,
    `$v$–$t$ 图线穿过 $t$ 轴时，物体**停下并折返**。图线与 $t$ 轴围成的面积表示位移，在 $t$ 轴**上方为正**，**下方为负**。

- 在 $v = 0$ 的时刻，物体离出发点**最远**：等于 $t$ 轴上方三角形的面积；
- 此后某时刻的**位移**等于上方面积减去下方面积；
- 通过的**路程**等于上方面积加上下方面积。

> **注意。** 折返后物体往回走，位移变小，而路程仍在增大。`,
  ),
  generate(rng) {
    const c = rng.cycle(turnings);
    const [v0, a, T] = [n(c.v0), n(c.a), n(c.T)];
    const t0 = v0.div(a);
    const vT = v0.sub(a.mul(T));
    const up = v0.mul(t0).div(n(2));
    const back = vT.abs().mul(T.sub(t0)).div(n(2));
    const disp = up.sub(back);
    const dist = up.add(back);
    const yMax = Math.ceil(c.v0 / 2) * 2;
    const yMin = Math.floor(vT.toNumber() / 2) * 2;
    const figure = fig(
      graph({ xMax: c.T, xStep: 1, yMin, yMax, yStep: 2, xName: "t/s", yName: "v/(m·s⁻¹)" }, [
        {
          kind: "area",
          points: [
            [0, 0],
            [0, c.v0],
            [t0.toNumber(), 0],
          ],
          tone: "result",
        },
        {
          kind: "area",
          points: [
            [t0.toNumber(), 0],
            [c.T, vT.toNumber()],
            [c.T, 0],
          ],
          tone: "action",
        },
        {
          kind: "line",
          points: [
            [0, c.v0],
            [c.T, vT.toNumber()],
          ],
          accent: true,
        },
      ]),
      "A straight velocity–time line falling from a positive value, through zero, to a negative value.",
      "一条直线速度—时间图像，从正值经过零降到负值。",
    );
    const work = t(
      `The line crosses the axis at $t_0 = \\frac{${show(v0)}}{${show(a)}} = ${qty(t0, "s")}$. Area above: $\\frac{1}{2} \\times ${show(t0)} \\times ${show(v0)} = ${qty(up, "m")}$. Area below, from $${show(t0)}$ to $${show(T)}\\ \\mathrm{s}$: $\\frac{1}{2} \\times ${show(T.sub(t0))} \\times ${show(vT.abs())} = ${qty(back, "m")}$.`,
      `图线在 $t_0 = \\frac{${show(v0)}}{${show(a)}} = ${qty(t0, "s")}$ 时穿过 $t$ 轴。上方面积：$\\frac{1}{2} \\times ${show(t0)} \\times ${show(v0)} = ${qty(up, "m")}$。下方面积（$${show(t0)}$ 到 $${show(T)}\\ \\mathrm{s}$）：$\\frac{1}{2} \\times ${show(T.sub(t0))} \\times ${show(vT.abs())} = ${qty(back, "m")}$。`,
    );
    const head = (en: string, zh: string) =>
      t(
        `The graph shows the velocity of a body moving along a straight line from $t = 0$ to $${show(T)}\\ \\mathrm{s}$. ${en}`,
        `图为物体沿直线运动从 $t = 0$ 到 $${show(T)}\\ \\mathrm{s}$ 的速度—时间图像。${zh}`,
      );
    const check = t(
      `Check with $x = v_0t - \\frac{1}{2}at^{2}$: at $${show(T)}\\ \\mathrm{s}$, $${show(v0)} \\times ${show(T)} - \\frac{1}{2} \\times ${show(a)} \\times ${show(T)}^{2} = ${show(disp)}\\ \\mathrm{m}$, the displacement. ✓`,
      `用 $x = v_0t - \\frac{1}{2}at^{2}$ 检验：$${show(T)}\\ \\mathrm{s}$ 时 $${show(v0)} \\times ${show(T)} - \\frac{1}{2} \\times ${show(a)} \\times ${show(T)}^{2} = ${show(disp)}\\ \\mathrm{m}$，正是位移。✓`,
    );
    const p =
      c.ask === "max"
        ? {
            q: head("How far from its starting point does it get in the positive direction?", "它沿正方向离出发点最远多少？"),
            ans: up,
            mis: [
              { value: disp, why: t("That is where it ends up; it was farthest when $v = 0$.", "那是最终的位置，最远是在 $v = 0$ 时。") },
              {
                value: dist,
                why: t("That is the whole distance; the farthest point is reached at the turn.", "那是总路程，最远点在折返时到达。"),
              },
            ],
            tail: t(
              `So the farthest point is $${qty(up, "m")}$ ahead, reached at $${show(t0)}\\ \\mathrm{s}$.`,
              `所以最远离出发点 $${qty(up, "m")}$，在 $${show(t0)}\\ \\mathrm{s}$ 时到达。`,
            ),
          }
        : c.ask === "disp"
          ? {
              q: head(`What is its displacement at $t = ${show(T)}\\ \\mathrm{s}$?`, `$t = ${show(T)}\\ \\mathrm{s}$ 时它的位移是多少？`),
              ans: disp,
              mis: [
                { value: dist, why: t("The area below the axis counts as negative displacement.", "$t$ 轴下方的面积表示负位移。") },
                { value: up, why: t("After the turn it came back, so subtract the area below.", "折返后它往回走了，要减去下方面积。") },
              ],
              tail: t(
                `Displacement $= ${show(up)} - ${show(back)} = ${qty(disp, "m")}$.`,
                `位移 $= ${show(up)} - ${show(back)} = ${qty(disp, "m")}$。`,
              ),
            }
          : {
              q: head(
                `What distance has it travelled by $t = ${show(T)}\\ \\mathrm{s}$?`,
                `到 $t = ${show(T)}\\ \\mathrm{s}$ 时它通过的路程是多少？`,
              ),
              ans: dist,
              mis: [
                {
                  value: disp,
                  why: t("That is the displacement; distance counts the way back as well.", "那是位移，路程还要加上返回的部分。"),
                },
                { value: up, why: t("Add the distance travelled after the turn.", "还要加上折返后走过的路程。") },
              ],
              tail: t(
                `Distance $= ${show(up)} + ${show(back)} = ${qty(dist, "m")}$.`,
                `路程 $= ${show(up)} + ${show(back)} = ${qty(dist, "m")}$。`,
              ),
            };
    return {
      ...quantityProblem({
        prompt: p.q,
        answer: p.ans,
        unit: "m",
        mistakes: p.mis,
        solution: withCheck(t(`${work.en} ${p.tail.en}`, `${work["zh-CN"]}${p.tail["zh-CN"]}`), check),
      }),
      figure,
    };
  },
};

/** interpretingMotionGraphs teaches reading meetings, directions and turning points from motion graphs. */
export const interpretingMotionGraphs: TopicDef = {
  id: "interpreting-motion-graphs",
  title: t("Interpreting Motion Graphs", "运动图像的综合理解"),
  summary: t(
    "Find when and where two bodies meet from their x–t lines, tell direction and speeding up from a v–t graph, and find the farthest point, displacement and distance when a body turns back.",
    "由 x–t 图线求两物体相遇的时刻和位置，由 v–t 图像判断运动方向和快慢变化，求物体折返时的最远距离、位移和路程。",
  ),
  strand: "mechanics",
  prerequisites: ["velocity-time-graphs"],
  encompasses: [],
  intro: t(
    `Position–time and velocity–time graphs look alike but say different things. A crossing on one is a meeting; on the other, only equal speeds.

Reading them well means asking the right question of each feature: the sign, the slope, the area, the crossing.

In this lesson we use those features together: to find where two bodies meet, which way a body is going and whether it is speeding up, and what happens when a velocity line dives below the axis and the body turns back.`,
    `位置—时间图像和速度—时间图像看起来相似，含义却不同：一种图像上的交点表示相遇，另一种只表示速度相等。

要读懂它们，就要对图像的每个特征提出正确的问题：正负、斜率、面积、交点。

这节课综合运用这些特征：求两物体在哪里相遇，判断物体向哪运动、是否在加速，以及速度图线穿到 $t$ 轴下方、物体折返时会发生什么。`,
  ),
  knowledgePoints: [meetingGraph, vtDirection, turnaround],
};

// Measuring free fall

/** catches are a ruler's fall in cm, or a reaction time in s, and what is asked. */
const catches = [
  { d: 20, ask: "t" },
  { t: "0.18", ask: "d" },
  { d: 45, ask: "t" },
  { t: "0.24", ask: "d" },
  { d: 5, ask: "t" },
  { t: "0.14", ask: "d" },
  { d: "31.25", ask: "t" },
  { t: "0.26", ask: "d" },
  { d: "12.8", ask: "t" },
  { t: "0.12", ask: "d" },
  { d: "24.2", ask: "t" },
  { t: "0.28", ask: "d" },
] as const;

const reactionRuler: KnowledgePointDef = {
  id: "reaction-time-with-a-ruler",
  title: t("Reaction time with a falling ruler", "用下落的直尺测反应时间"),
  explanation: t(
    `One person holds a ruler upright; another waits with fingers open at the zero mark. The ruler is dropped without warning and caught. It falls freely during the catcher's reaction time $t$:

$$d = \\frac{1}{2} g t^{2}, \\qquad t = \\sqrt{\\frac{2d}{g}}.$$

So a ruler can be marked directly in reaction times.

> **Watch out.** Put $d$ in **metres** before using $g = 10\\ \\mathrm{m/s^{2}}$: $20\\ \\mathrm{cm} = 0.20\\ \\mathrm{m}$. And the marks are not evenly spaced: twice the time is four times the fall.`,
    `一人竖直捏住直尺上端，另一人手指张开对准零刻度。直尺突然被释放后，被另一人捏住。在捏住者的反应时间 $t$ 内，直尺做自由落体运动：

$$d = \\frac{1}{2} g t^{2}, \\qquad t = \\sqrt{\\frac{2d}{g}}.$$

所以可以直接在直尺上标出反应时间。

> **注意。** 用 $g = 10\\ \\mathrm{m/s^{2}}$ 计算前，$d$ 要换成**米**：$20\\ \\mathrm{cm} = 0.20\\ \\mathrm{m}$。而且刻度不均匀：时间加倍，下落距离变为四倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(catches);
    if (c.ask === "t") {
      const d = n(c.d).div(n(100));
      const tt = sqrtQ(n(2).mul(d).div(g10));
      return quantityProblem({
        prompt: t(
          `In a reaction-time test, a ruler falls $${qty(n(c.d), "cm")}$ before it is caught. What is the catcher's reaction time? Take $g = 10\\ \\mathrm{m/s^{2}}$.`,
          `测反应时间时，直尺下落 $${qty(n(c.d), "cm")}$ 后被捏住。捏尺者的反应时间是多少？$g$ 取 $10\\ \\mathrm{m/s^{2}}$。`,
        ),
        answer: tt,
        unit: "s",
        sigFigs: 3,
        mistakes: [
          {
            value: sqrtQ(d.div(g10)),
            why: t(
              "$d = \\frac{1}{2}gt^{2}$, so $t = \\sqrt{\\frac{2d}{g}}$: keep the 2.",
              "$d = \\frac{1}{2}gt^{2}$，所以 $t = \\sqrt{\\frac{2d}{g}}$，不能丢掉 2。",
            ),
          },
          { value: sqrtQ(n(2).mul(n(c.d)).div(g10)), why: t("Convert centimetres to metres first.", "先把厘米换成米。") },
        ],
        solution: withCheck(
          t(
            `$d = ${show(d)}\\ \\mathrm{m}$, so $t = \\sqrt{\\frac{2d}{g}} = \\sqrt{\\frac{2 \\times ${show(d)}}{10}} ${approx(tt, 3)} ${qty(tt, "s", 3)}$.`,
            `$d = ${show(d)}\\ \\mathrm{m}$，所以 $t = \\sqrt{\\frac{2d}{g}} = \\sqrt{\\frac{2 \\times ${show(d)}}{10}} ${approx(tt, 3)} ${qty(tt, "s", 3)}$。`,
          ),
          t(
            `$\\frac{1}{2} \\times 10 \\times ${show(tt, 3)}^{2} \\approx ${show(n(5).mul(tt).mul(tt), 3)}\\ \\mathrm{m}$, the fall. ✓`,
            `$\\frac{1}{2} \\times 10 \\times ${show(tt, 3)}^{2} \\approx ${show(n(5).mul(tt).mul(tt), 3)}\\ \\mathrm{m}$，正是下落距离。✓`,
          ),
        ),
      });
    }
    const tt = n(c.t);
    const dm = n(5).mul(tt).mul(tt);
    const dcm = dm.mul(n(100));
    return quantityProblem({
      prompt: t(
        `A student's reaction time is $${qty(tt, "s")}$. How far does a dropped ruler fall before the student catches it? Take $g = 10\\ \\mathrm{m/s^{2}}$.`,
        `某同学的反应时间为 $${qty(tt, "s")}$。直尺被释放后，下落多远才被他捏住？$g$ 取 $10\\ \\mathrm{m/s^{2}}$。`,
      ),
      answer: dcm,
      unit: "cm",
      sigFigs: 3,
      mistakes: [
        {
          value: n(10).mul(tt).mul(tt).mul(n(100)),
          why: t("$d = \\frac{1}{2}gt^{2}$: include the half.", "$d = \\frac{1}{2}gt^{2}$，要乘以二分之一。"),
        },
        { value: n(5).mul(tt).mul(n(100)), why: t("Square the time.", "时间要平方。") },
      ],
      solution: withCheck(
        t(
          `$d = \\frac{1}{2}gt^{2} = \\frac{1}{2} \\times 10 \\times ${show(tt)}^{2} = ${show(dm)}\\ \\mathrm{m} = ${qty(dcm, "cm")}$.`,
          `$d = \\frac{1}{2}gt^{2} = \\frac{1}{2} \\times 10 \\times ${show(tt)}^{2} = ${show(dm)}\\ \\mathrm{m} = ${qty(dcm, "cm")}$。`,
        ),
        t(
          `$\\sqrt{\\frac{2 \\times ${show(dm)}}{10}} = ${show(tt)}\\ \\mathrm{s}$. ✓`,
          `$\\sqrt{\\frac{2 \\times ${show(dm)}}{10}} = ${show(tt)}\\ \\mathrm{s}$。✓`,
        ),
      ),
    });
  },
};

/** strobes are a flash interval in s, two successive gaps between images in cm, and what is asked. */
const strobes = [
  { T: "0.1", x1: "15.0", x2: "24.7", ask: "g" },
  { T: "0.1", x1: "19.6", x2: "29.4", ask: "v" },
  { T: "0.05", x1: "7.30", x2: "9.75", ask: "g" },
  { T: "0.1", x1: "24.4", x2: "34.0", ask: "v" },
  { T: "0.1", x1: "10.1", x2: "19.7", ask: "g" },
  { T: "0.05", x1: "5.00", x2: "7.45", ask: "v" },
  { T: "0.1", x1: "30.2", x2: "40.1", ask: "g" },
  { T: "0.1", x1: "14.7", x2: "24.5", ask: "v" },
  { T: "0.05", x1: "9.90", x2: "12.35", ask: "g" },
  { T: "0.1", x1: "29.4", x2: "39.2", ask: "v" },
  { T: "0.1", x1: "20.0", x2: "29.7", ask: "g" },
  { T: "0.05", x1: "12.0", x2: "14.4", ask: "v" },
] as const;

const strobePhoto: KnowledgePointDef = {
  id: "g-from-a-strobe-photograph",
  title: t("g from a strobe photograph", "由频闪照片测重力加速度"),
  explanation: t(
    `A strobe photograph shows a falling ball at equal time intervals $T$. For uniform acceleration, successive gaps differ by a constant amount:

$$\\Delta x = x_2 - x_1 = gT^{2}, \\qquad g = \\frac{x_2 - x_1}{T^{2}}.$$

The speed at the image between two gaps is the average over them:

$$v = \\frac{x_1 + x_2}{2T}.$$

> **Watch out.** Convert the gaps from centimetres to metres, and **square** $T$: with $T = 0.1\\ \\mathrm{s}$, $T^{2} = 0.01\\ \\mathrm{s^{2}}$.`,
    `频闪照片每隔相等时间 $T$ 拍下下落小球的位置。匀加速运动中，相邻两段间距之差为定值：

$$\\Delta x = x_2 - x_1 = gT^{2}, \\qquad g = \\frac{x_2 - x_1}{T^{2}}.$$

两段之间那个像对应的速度，等于这两段的平均速度：

$$v = \\frac{x_1 + x_2}{2T}.$$

> **注意。** 间距要从厘米换成米，$T$ 要**平方**：$T = 0.1\\ \\mathrm{s}$ 时 $T^{2} = 0.01\\ \\mathrm{s^{2}}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(strobes);
    const [T, x1, x2] = [n(c.T), n(c.x1).div(n(100)), n(c.x2).div(n(100))];
    const gm = x2.sub(x1).div(T.mul(T));
    const v = x1.add(x2).div(n(2).mul(T));
    const head = t(
      `A strobe photograph of a falling ball, taken every $${qty(T, "s")}$, shows two successive gaps of $${qty(n(c.x1), "cm")}$ and $${qty(n(c.x2), "cm")}$.`,
      `每隔 $${qty(T, "s")}$ 拍摄一次的下落小球频闪照片上，相邻两段间距为 $${qty(n(c.x1), "cm")}$ 和 $${qty(n(c.x2), "cm")}$。`,
    );
    if (c.ask === "g") {
      return quantityProblem({
        prompt: t(`${head.en} What value of $g$ does this give?`, `${head["zh-CN"]}由此测得的重力加速度是多少？`),
        answer: gm,
        unit: "m/s^2",
        sigFigs: 3,
        mistakes: [
          {
            value: x2.sub(x1).div(T),
            why: t("$\\Delta x = gT^{2}$: divide by $T^{2}$, not $T$.", "$\\Delta x = gT^{2}$，要除以 $T^{2}$，不是 $T$。"),
          },
          { value: x2.sub(x1).div(T.mul(T)).mul(n(100)), why: t("Convert the gaps to metres first.", "先把间距换成米。") },
        ],
        solution: withCheck(
          t(
            `$\\Delta x = ${show(x2)} - ${show(x1)} = ${show(x2.sub(x1))}\\ \\mathrm{m}$, so $g = \\frac{\\Delta x}{T^{2}} = \\frac{${show(x2.sub(x1))}}{${show(T.mul(T))}} ${approx(gm, 3)} ${qty(gm, "m/s^2", 3)}$.`,
            `$\\Delta x = ${show(x2)} - ${show(x1)} = ${show(x2.sub(x1))}\\ \\mathrm{m}$，所以 $g = \\frac{\\Delta x}{T^{2}} = \\frac{${show(x2.sub(x1))}}{${show(T.mul(T))}} ${approx(gm, 3)} ${qty(gm, "m/s^2", 3)}$。`,
          ),
          t(`It is close to the accepted $9.8\\ \\mathrm{m/s^{2}}$. ✓`, `与公认值 $9.8\\ \\mathrm{m/s^{2}}$ 接近。✓`),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `${head.en} How fast is the ball moving at the image between the two gaps?`,
        `${head["zh-CN"]}小球在两段之间那个像的位置时速度多大？`,
      ),
      answer: v,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        { value: x1.add(x2).div(T), why: t("The two gaps take $2T$ together.", "两段共用时 $2T$。") },
        {
          value: x2.div(T),
          why: t("Average over both gaps; one gap gives the speed at its own middle.", "要对两段求平均，一段只给出它自身中间时刻的速度。"),
        },
      ],
      solution: withCheck(
        t(
          `The image is at the middle moment of the two gaps, so $v = \\frac{x_1 + x_2}{2T} = \\frac{${show(x1)} + ${show(x2)}}{2 \\times ${show(T)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$.`,
          `这个像对应两段的中间时刻，所以 $v = \\frac{x_1 + x_2}{2T} = \\frac{${show(x1)} + ${show(x2)}}{2 \\times ${show(T)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$。`,
        ),
        t(
          `It lies between the two gaps' own average speeds, $${show(x1.div(T), 3)}$ and $${show(x2.div(T), 3)}\\ \\mathrm{m/s}$. ✓`,
          `它介于两段各自的平均速度 $${show(x1.div(T), 3)}$ 与 $${show(x2.div(T), 3)}\\ \\mathrm{m/s}$ 之间。✓`,
        ),
      ),
    });
  },
};

/** drips are a tap's height above the floor in m, the number of intervals counted and the time they take in s. */
const drips = [
  ["0.8", 30, "12.1"],
  ["1.0", 40, "18.1"],
  ["0.45", 50, "15.2"],
  ["1.25", 20, "10.1"],
  ["0.6", 60, "21.0"],
  ["0.9", 25, "10.7"],
  ["1.2", 30, "14.8"],
  ["0.5", 40, "12.8"],
  ["0.7", 50, "18.9"],
  ["1.5", 20, "11.1"],
  ["0.35", 60, "16.0"],
  ["1.1", 30, "14.2"],
] as const;

const dripping: KnowledgePointDef = {
  id: "g-from-a-dripping-tap",
  title: t("g from a dripping tap", "用滴水法测重力加速度"),
  explanation: t(
    `Adjust a tap so that each drop hits the floor just as the next one leaves the tap. Then the time between two sounds equals the time $t_1$ of one fall from height $h$.

Start a stopwatch at a sound, counting it as $0$, and stop it at the $N$th sound: $N$ intervals took time $t$, so $t_1 = \\frac{t}{N}$ and

$$h = \\frac{1}{2} g t_1^{2}, \\qquad g = \\frac{2hN^{2}}{t^{2}}.$$

> **Watch out.** Count the first sound as $0$, not $1$; otherwise there are only $N - 1$ intervals. Timing many intervals cuts the error of starting and stopping the watch.`,
    `调节水龙头，使一滴水碰到地面时恰好有下一滴离开水龙头。这样相邻两次声响的时间间隔等于一滴水从高度 $h$ 落下的时间 $t_1$。

听到某次声响时启动秒表并数"0"，数到第 $N$ 次声响时停表：$N$ 个间隔用时 $t$，所以 $t_1 = \\frac{t}{N}$，且

$$h = \\frac{1}{2} g t_1^{2}, \\qquad g = \\frac{2hN^{2}}{t^{2}}.$$

> **注意。** 第一次声响要数"0"而不是"1"，否则只有 $N - 1$ 个间隔。测量许多个间隔，可以减小启动和停止秒表带来的误差。`,
  ),
  generate(rng) {
    const [hn, N, tn] = rng.cycle(drips);
    const [h, nn, tt] = [n(hn), n(N), n(tn)];
    const gm = n(2).mul(h).mul(nn).mul(nn).div(tt.mul(tt));
    return quantityProblem({
      prompt: t(
        `A tap is $${qty(h, "m")}$ above the floor and is adjusted so each drop lands as the next one leaves. A student starts a stopwatch at one splash, counting "0", and stops it at splash number ${N}, reading $${qty(tt, "s")}$. What value of $g$ does this give?`,
        `水龙头离地面 $${qty(h, "m")}$，调节到一滴水落地时下一滴恰好离开。某同学在听到一次声响时启动秒表并数"0"，数到第 ${N} 次声响时停表，读数为 $${qty(tt, "s")}$。由此测得的重力加速度是多少？`,
      ),
      answer: gm,
      unit: "m/s^2",
      sigFigs: 3,
      mistakes: [
        {
          value: h.mul(nn).mul(nn).div(tt.mul(tt)),
          why: t(
            "$h = \\frac{1}{2}gt_1^{2}$ gives $g = \\frac{2h}{t_1^{2}}$: keep the 2.",
            "$h = \\frac{1}{2}gt_1^{2}$ 得 $g = \\frac{2h}{t_1^{2}}$，不能丢掉 2。",
          ),
        },
        {
          value: n(2)
            .mul(h)
            .mul(nn.sub(n(1)))
            .mul(nn.sub(n(1)))
            .div(tt.mul(tt)),
          why: t("Counting from $0$ to $N$ gives $N$ intervals, not $N - 1$.", "从 0 数到 $N$ 共有 $N$ 个间隔，不是 $N - 1$ 个。"),
        },
      ],
      solution: withCheck(
        t(
          `Each fall takes $t_1 = \\frac{${show(tt)}}{${N}} ${approx(tt.div(nn), 4)} ${show(tt.div(nn), 4)}\\ \\mathrm{s}$. From $h = \\frac{1}{2}gt_1^{2}$,

$$g = \\frac{2h}{t_1^{2}} = \\frac{2hN^{2}}{t^{2}} = \\frac{2 \\times ${show(h)} \\times ${N}^{2}}{${show(tt)}^{2}} ${approx(gm, 3)} ${qty(gm, "m/s^2", 3)}.$$`,
          `每滴下落时间 $t_1 = \\frac{${show(tt)}}{${N}} ${approx(tt.div(nn), 4)} ${show(tt.div(nn), 4)}\\ \\mathrm{s}$。由 $h = \\frac{1}{2}gt_1^{2}$ 得

$$g = \\frac{2h}{t_1^{2}} = \\frac{2hN^{2}}{t^{2}} = \\frac{2 \\times ${show(h)} \\times ${N}^{2}}{${show(tt)}^{2}} ${approx(gm, 3)} ${qty(gm, "m/s^2", 3)}.$$`,
        ),
        t(
          `The result is close to $9.8\\ \\mathrm{m/s^{2}}$, as a good measurement should be. ✓`,
          `结果接近 $9.8\\ \\mathrm{m/s^{2}}$，测量合理。✓`,
        ),
      ),
    });
  },
};

/** measuringFreeFall teaches measuring free fall: reaction time with a ruler, a strobe photograph and a dripping tap. */
export const measuringFreeFall: TopicDef = {
  id: "measuring-free-fall",
  title: t("Measuring Free Fall", "自由落体运动的测量"),
  summary: t(
    "Measure reaction time with a falling ruler, find g and a speed from a strobe photograph with Δx = gT², and find g by timing a dripping tap.",
    "用下落的直尺测反应时间，用频闪照片和 Δx = gT² 求 g 和速度，用滴水法测 g。",
  ),
  strand: "mechanics",
  prerequisites: ["free-fall", "ratios-in-uniform-acceleration"],
  encompasses: [],
  intro: t(
    `Galileo had no stopwatch fast enough to time a falling stone, so he slowed the fall down on a ramp. Today we have better tools, and some very simple ones.

A falling ruler turns a fall of a few centimetres into a measure of how quickly you react. A strobe photograph freezes a falling ball at equal intervals, and the gaps reveal $g$. Even a dripping tap, timed over many drops, makes a fair measurement of $g$.

Each method rests on the same two facts about uniform acceleration: $h = \\frac{1}{2}gt^{2}$ and $\\Delta x = gT^{2}$.`,
    `伽利略没有足够精确的计时器来测落石的时间，只好用斜面"冲淡"重力。今天我们有了更好的工具，也有一些非常简单的方法。

下落几厘米的直尺，能测出你的反应有多快；频闪照片以相等的时间间隔"冻结"下落的小球，间距就揭示出 $g$；就连滴水的水龙头，只要数足够多滴，也能较好地测出 $g$。

这些方法都基于匀加速运动的两个结论：$h = \\frac{1}{2}gt^{2}$ 和 $\\Delta x = gT^{2}$。`,
  ),
  knowledgePoints: [reactionRuler, strobePhoto, dripping],
};

// Friction as a pull grows

/** pulls are a block's mass in kg, its greatest static friction in N, the coefficient of sliding friction, and the pull in N. */
const pulls = [
  [5, 22, "0.4", 15],
  [5, 22, "0.4", 30],
  [10, 45, "0.4", 35],
  [10, 45, "0.4", 60],
  [8, 30, "0.3", 12],
  [8, 30, "0.3", 50],
  [4, 14, "0.3", 10],
  [20, 90, "0.4", 100],
  [6, 33, "0.5", 25],
  [12, 50, "0.35", 70],
  [2, 9, "0.4", 5],
  [15, 70, "0.4", 75],
] as const;

const frictionForPull: KnowledgePointDef = {
  id: "friction-for-a-given-pull",
  title: t("Friction for a given pull", "给定拉力时的摩擦力"),
  explanation: t(
    `Pull a block on a rough floor with a horizontal force $F$ that grows from zero:

- While $F$ is no more than the **greatest static friction** $f_{\\max}$, the block stays still and static friction exactly balances the pull: $f = F$.
- Once $F$ exceeds $f_{\\max}$, the block slides and the friction is **sliding friction**: $f = \\mu N = \\mu mg$, whatever the pull.

The greatest static friction is usually a little larger than sliding friction.

> **Watch out.** First decide whether the block moves. Using $\\mu mg$ for a block at rest, or $F$ for a sliding one, is the commonest mistake.`,
    `用逐渐增大的水平拉力 $F$ 拉粗糙地面上的木块：

- $F$ 不超过**最大静摩擦力** $f_{\\max}$ 时，木块静止，静摩擦力恰好与拉力平衡：$f = F$；
- $F$ 超过 $f_{\\max}$ 后，木块滑动，摩擦力为**滑动摩擦力**：$f = \\mu N = \\mu mg$，与拉力大小无关。

最大静摩擦力通常略大于滑动摩擦力。

> **注意。** 先判断木块是否运动。对静止的木块用 $\\mu mg$，或对滑动的木块用 $F$，是最常见的错误。`,
  ),
  generate(rng) {
    const [mn, fmn, mun, Fn] = rng.cycle(pulls);
    const [m, fmax, mu, F] = [n(mn), n(fmn), n(mun), n(Fn)];
    const slide = mu.mul(m).mul(g10);
    const still = F.cmp(fmax) <= 0;
    const f = still ? F : slide;
    return quantityProblem({
      prompt: t(
        `A block of mass $${qty(m, "kg")}$ rests on a rough floor. The greatest static friction on it is $${qty(fmax, "N")}$ and the coefficient of sliding friction is $${show(mu)}$. It is pulled with a horizontal force of $${qty(F, "N")}$. How large is the friction on it? Take $g = 10\\ \\mathrm{N/kg}$.`,
        `质量为 $${qty(m, "kg")}$ 的木块放在粗糙地面上，它受到的最大静摩擦力为 $${qty(fmax, "N")}$，动摩擦因数为 $${show(mu)}$。用 $${qty(F, "N")}$ 的水平力拉它，它受到的摩擦力多大？$g$ 取 $10\\ \\mathrm{N/kg}$。`,
      ),
      answer: f,
      unit: "N",
      mistakes: still
        ? [
            {
              value: slide,
              why: t(
                "The pull is below the greatest static friction, so the block stays still and $f = F$.",
                "拉力小于最大静摩擦力，木块静止，$f = F$。",
              ),
            },
            { value: fmax, why: t("Static friction only rises as far as needed to balance the pull.", "静摩擦力只增大到与拉力平衡为止。") },
          ]
        : [
            {
              value: F,
              why: t(
                "The block slides, so the friction is sliding friction $\\mu mg$, not the pull.",
                "木块滑动，摩擦力是滑动摩擦力 $\\mu mg$，不等于拉力。",
              ),
            },
            { value: fmax, why: t("Once sliding, the friction drops to $\\mu mg$.", "一旦滑动，摩擦力就变为 $\\mu mg$。") },
          ],
      solution: withCheck(
        still
          ? t(
              `$${show(F)}\\ \\mathrm{N} \\le ${show(fmax)}\\ \\mathrm{N}$, so the block stays at rest and static friction balances the pull: $f = ${qty(F, "N")}$.`,
              `$${show(F)}\\ \\mathrm{N} \\le ${show(fmax)}\\ \\mathrm{N}$，木块静止，静摩擦力与拉力平衡：$f = ${qty(F, "N")}$。`,
            )
          : t(
              `$${show(F)}\\ \\mathrm{N} > ${show(fmax)}\\ \\mathrm{N}$, so the block slides, and $f = \\mu mg = ${show(mu)} \\times ${show(m)} \\times 10 = ${qty(slide, "N")}$.`,
              `$${show(F)}\\ \\mathrm{N} > ${show(fmax)}\\ \\mathrm{N}$，木块滑动，$f = \\mu mg = ${show(mu)} \\times ${show(m)} \\times 10 = ${qty(slide, "N")}$。`,
            ),
        still
          ? t(`The friction is no more than $f_{\\max}$, as static friction must be. ✓`, `摩擦力不超过 $f_{\\max}$，符合静摩擦的特点。✓`)
          : t(
              `The pull exceeds the friction by $${show(F.sub(slide))}\\ \\mathrm{N}$, so the block speeds up, consistent with sliding. ✓`,
              `拉力比摩擦力大 $${show(F.sub(slide))}\\ \\mathrm{N}$，木块加速运动，与滑动相符。✓`,
            ),
      ),
    });
  },
};

/** readings are a block's mass in kg, the reading as it starts to slide and while sliding steadily in N, what is asked, and a larger pull in N. */
const readings = [
  { m: "0.5", Fs: "2.4", Fk: "2.0", ask: "mu", F: 0 },
  { m: 1, Fs: "4.5", Fk: "3.5", ask: "f", F: 6 },
  { m: "0.8", Fs: "3.0", Fk: "2.4", ask: "mu", F: 0 },
  { m: 2, Fs: 9, Fk: 7, ask: "f", F: 12 },
  { m: "1.5", Fs: "5.4", Fk: "4.5", ask: "mu", F: 0 },
  { m: "0.6", Fs: "2.2", Fk: "1.5", ask: "f", F: 3 },
  { m: "1.2", Fs: "5.0", Fk: "4.2", ask: "mu", F: 0 },
  { m: 3, Fs: 10, Fk: "7.5", ask: "f", F: 15 },
  { m: "0.4", Fs: "1.8", Fk: "1.0", ask: "mu", F: 0 },
  { m: "2.5", Fs: 8, Fk: 6, ask: "f", F: 10 },
  { m: 1, Fs: "6.0", Fk: "4.5", ask: "mu", F: 0 },
  { m: "0.5", Fs: "2.6", Fk: "2.2", ask: "f", F: 4 },
] as const;

const frictionReadings: KnowledgePointDef = {
  id: "friction-from-spring-scale-readings",
  title: t("Friction from spring-scale readings", "由弹簧测力计读数求摩擦力"),
  explanation: t(
    `Pull a block with a spring scale, slowly increasing the pull:

1. The reading just as the block starts to move is the **greatest static friction**.
2. Then, keeping the block moving at **steady speed**, the reading equals the **sliding friction** $f = \\mu mg$, so $\\mu = \\frac{F}{mg}$.

If the block is pulled harder so that it speeds up, the sliding friction does **not** change: it depends on $\\mu$ and the normal force only.

> **Watch out.** Use the steady-speed reading for $\\mu$, not the larger reading at the moment it starts.`,
    `用弹簧测力计拉木块，逐渐增大拉力：

1. 木块刚开始运动时的读数是**最大静摩擦力**；
2. 之后使木块**匀速**运动，读数等于**滑动摩擦力** $f = \\mu mg$，所以 $\\mu = \\frac{F}{mg}$。

如果用更大的力拉，使木块加速，滑动摩擦力**不变**：它只与 $\\mu$ 和压力有关。

> **注意。** 求 $\\mu$ 要用匀速时的读数，不能用刚开始运动时较大的读数。`,
  ),
  generate(rng) {
    const c = rng.cycle(readings);
    const [m, Fs, Fk] = [n(c.m), n(c.Fs), n(c.Fk)];
    const head = t(
      `A block of mass $${qty(m, "kg")}$ is pulled along a level table with a spring scale. The reading rises to $${qty(Fs, "N")}$ just as the block starts to move, and is $${qty(Fk, "N")}$ while it then moves at steady speed.`,
      `用弹簧测力计沿水平桌面拉质量为 $${qty(m, "kg")}$ 的木块。木块刚开始运动时读数为 $${qty(Fs, "N")}$，此后匀速运动时读数为 $${qty(Fk, "N")}$。`,
    );
    if (c.ask === "mu") {
      const mu = Fk.div(m.mul(g10));
      return quantityProblem({
        prompt: t(
          `${head.en} What is the coefficient of sliding friction? Take $g = 10\\ \\mathrm{N/kg}$.`,
          `${head["zh-CN"]}木块与桌面间的动摩擦因数是多少？$g$ 取 $10\\ \\mathrm{N/kg}$。`,
        ),
        answer: mu,
        unit: "",
        sigFigs: 3,
        mistakes: [
          {
            value: Fs.div(m.mul(g10)),
            why: t("Use the steady-speed reading, which equals sliding friction.", "要用匀速时的读数，它等于滑动摩擦力。"),
          },
          { value: Fk.div(m), why: t("Divide by the normal force $mg$, not the mass.", "要除以压力 $mg$，不是质量。") },
        ],
        solution: withCheck(
          t(
            `At steady speed the pull balances sliding friction: $f = ${qty(Fk, "N")}$. The normal force is $mg = ${show(m.mul(g10))}\\ \\mathrm{N}$, so $\\mu = \\frac{${show(Fk)}}{${show(m.mul(g10))}} = ${show(mu, 3)}$.`,
            `匀速时拉力与滑动摩擦力平衡：$f = ${qty(Fk, "N")}$。压力 $mg = ${show(m.mul(g10))}\\ \\mathrm{N}$，所以 $\\mu = \\frac{${show(Fk)}}{${show(m.mul(g10))}} = ${show(mu, 3)}$。`,
          ),
          t(
            `$${show(mu, 3)} \\times ${show(m.mul(g10))} = ${show(Fk)}\\ \\mathrm{N}$, less than the starting reading $${show(Fs)}\\ \\mathrm{N}$, as expected. ✓`,
            `$${show(mu, 3)} \\times ${show(m.mul(g10))} = ${show(Fk)}\\ \\mathrm{N}$，小于起动时的读数 $${show(Fs)}\\ \\mathrm{N}$，符合预期。✓`,
          ),
        ),
      });
    }
    const F = n(c.F);
    return quantityProblem({
      prompt: t(
        `${head.en} The block is then pulled with $${qty(F, "N")}$, so that it speeds up. How large is the friction on it now?`,
        `${head["zh-CN"]}随后改用 $${qty(F, "N")}$ 的力拉木块，使它加速运动。此时木块受到的摩擦力多大？`,
      ),
      answer: Fk,
      unit: "N",
      mistakes: [
        { value: F, why: t("The block is speeding up, so the pull is more than the friction.", "木块在加速，拉力大于摩擦力。") },
        {
          value: Fs,
          why: t(
            "That was the greatest static friction; while sliding the friction is the steady-speed reading.",
            "那是最大静摩擦力，滑动时摩擦力等于匀速时的读数。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Sliding friction is $\\mu mg$, which does not depend on the pull or the speed. It equals the steady-speed reading: $f = ${qty(Fk, "N")}$.`,
          `滑动摩擦力 $f = \\mu mg$，与拉力和速度无关，等于匀速时的读数：$f = ${qty(Fk, "N")}$。`,
        ),
        t(
          `The resultant $${show(F)} - ${show(Fk)} = ${show(F.sub(Fk))}\\ \\mathrm{N}$ is forward, so the block does speed up. ✓`,
          `合力 $${show(F)} - ${show(Fk)} = ${show(F.sub(Fk))}\\ \\mathrm{N}$ 向前，木块确实加速。✓`,
        ),
      ),
    });
  },
};

const staticDirCats = {
  along: {
    name: t("Along the body's motion", "与物体运动方向相同"),
    not: t(
      "Ask which way the body would slip against its support without friction; friction points the other way.",
      "想一想没有摩擦时物体相对接触面会向哪滑，摩擦力与之相反。",
    ),
  },
  against: {
    name: t("Against the body's motion", "与物体运动方向相反"),
    not: t(
      "Ask which way the body would slip against its support without friction; friction points the other way.",
      "想一想没有摩擦时物体相对接触面会向哪滑，摩擦力与之相反。",
    ),
  },
  none: {
    name: t("There is no friction", "不受摩擦力"),
    not: t("A friction force is needed whenever the body would otherwise slip.", "只要没有摩擦物体就会相对滑动，就存在摩擦力。"),
  },
} as const;

const staticDirCases: readonly Case<keyof typeof staticDirCats>[] = [
  {
    q: t(
      "A box rides on the flat back of a truck that is speeding up, without slipping. What is the static friction on the box?",
      "卡车加速行驶，平放在车厢里的箱子与车厢相对静止。箱子受到的静摩擦力方向如何？",
    ),
    k: "along",
    reason: t("Friction is what speeds the box up with the truck: **along its motion**.", "正是摩擦力使箱子随车加速：**与运动方向相同**。"),
  },
  {
    q: t(
      "A box rides on the flat back of a truck that is braking, without slipping. What is the static friction on the box?",
      "卡车刹车减速，平放在车厢里的箱子与车厢相对静止。箱子受到的静摩擦力方向如何？",
    ),
    k: "against",
    reason: t("Friction slows the box with the truck: **against its motion**.", "摩擦力使箱子随车减速：**与运动方向相反**。"),
  },
  {
    q: t(
      "A box rides on the flat back of a truck moving at constant speed on a level road. What is the friction on the box?",
      "卡车在平直公路上匀速行驶，箱子与车厢相对静止。箱子受到的摩擦力如何？",
    ),
    k: "none",
    reason: t("No horizontal force is needed to keep it moving steadily: **no friction**.", "匀速运动不需要水平方向的力：**不受摩擦力**。"),
  },
  {
    q: t(
      "A conveyor belt carries a box up a slope at steady speed. What is the static friction on the box?",
      "传送带把箱子匀速运送上斜坡。箱子受到的静摩擦力方向如何？",
    ),
    k: "along",
    reason: t(
      "Without friction the box would slide down, so friction points up the belt: **along its motion**.",
      "没有摩擦箱子会下滑，所以摩擦力沿传送带向上：**与运动方向相同**。",
    ),
  },
  {
    q: t(
      "A conveyor belt carries a box down a slope at steady speed. What is the static friction on the box?",
      "传送带把箱子匀速运送下斜坡。箱子受到的静摩擦力方向如何？",
    ),
    k: "against",
    reason: t(
      "It still stops the box sliding down, so it points up the belt: **against its motion**.",
      "它仍要阻止箱子下滑，方向沿传送带向上：**与运动方向相反**。",
    ),
  },
  {
    q: t(
      "A box rides on a level conveyor belt moving at steady speed. What is the friction on the box?",
      "箱子随水平传送带一起匀速运动。箱子受到的摩擦力如何？",
    ),
    k: "none",
    reason: t(
      "Box and belt move together steadily, with no tendency to slip: **no friction**.",
      "箱子与传送带一起匀速运动，没有相对滑动的趋势：**不受摩擦力**。",
    ),
  },
  {
    q: t(
      "A person walks forward on a level floor. What is the static friction on the person's back foot as it pushes off?",
      "人在水平地面上向前走。后脚蹬地时受到的静摩擦力方向如何？",
    ),
    k: "along",
    reason: t(
      "The foot pushes the ground back, so the ground pushes the person forward: **along the motion**.",
      "脚向后蹬地，地面对人的摩擦力向前：**与运动方向相同**。",
    ),
  },
  {
    q: t(
      "A passenger stands without holding on in a bus that is braking, and does not slip. What is the static friction on the passenger's feet?",
      "公交车刹车时，乘客不扶扶手站着且没有滑动。乘客脚受到的静摩擦力方向如何？",
    ),
    k: "against",
    reason: t("The feet must be slowed with the bus: **against the motion**.", "脚要随车减速：**与运动方向相反**。"),
  },
  {
    q: t(
      "A passenger stands in a train moving at constant speed on a straight level track. What is the friction on the passenger's feet?",
      "列车在平直轨道上匀速行驶，乘客站在车厢里。乘客脚受到的摩擦力如何？",
    ),
    k: "none",
    reason: t("Steady motion needs no horizontal force: **no friction**.", "匀速运动不需要水平方向的力：**不受摩擦力**。"),
  },
  {
    q: t(
      "The driving wheels of a car push on the road as the car speeds up. What is the static friction on the car from the road at the driving wheels?",
      "汽车加速时驱动轮推动路面。路面对驱动轮的静摩擦力方向如何？",
    ),
    k: "along",
    reason: t(
      "The tyres push the road back; the road pushes the car forward: **along the motion**.",
      "轮胎向后推路面，路面向前推汽车：**与运动方向相同**。",
    ),
  },
  {
    q: t(
      "A box moves with a level conveyor belt that is slowing down, without slipping. What is the static friction on the box?",
      "水平传送带减速时，箱子与传送带相对静止。箱子受到的静摩擦力方向如何？",
    ),
    k: "against",
    reason: t("Friction slows the box with the belt: **against its motion**.", "摩擦力使箱子随传送带减速：**与运动方向相反**。"),
  },
  {
    q: t(
      "A book lies on the floor of a lift going up at constant speed. What is the friction on the book?",
      "书放在匀速上升的电梯地板上。书受到的摩擦力如何？",
    ),
    k: "none",
    reason: t("No horizontal force is needed: **no friction**.", "水平方向不需要力：**不受摩擦力**。"),
  },
];

const staticDirection: KnowledgePointDef = {
  id: "direction-of-static-friction",
  title: t("The direction of static friction", "静摩擦力的方向"),
  explanation: t(
    `Static friction acts when a body would **slip** against its support but does not. It points opposite to that **tendency to slip**, which is not always opposite to the motion:

- A box on a truck that speeds up tends to slip backward, so friction pushes it **forward, along its motion**: it is what speeds the box up.
- On a braking truck the box tends to slip forward, so friction points **backward**.
- At steady speed on the level, there is no tendency to slip and **no friction**.

> **Watch out.** Friction opposes **relative** slipping, not motion. Static friction can drive a body forward: it is what pushes walkers and cars ahead.`,
    `物体相对接触面有**滑动趋势**而没有滑动时，受到静摩擦力。它的方向与**相对滑动趋势**相反，不一定与运动方向相反：

- 加速卡车上的箱子有相对车厢向后滑的趋势，摩擦力向前，**与运动方向相同**：正是它使箱子加速；
- 刹车时箱子有向前滑的趋势，摩擦力向后；
- 在水平路面上匀速行驶时没有滑动趋势，**不受摩擦力**。

> **注意。** 摩擦力阻碍的是**相对**滑动，不是运动。静摩擦力可以是动力：人走路、汽车前进都靠它。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      staticDirCats,
      staticDirCases,
      t(
        "Imagine the support were frictionless: which way would the body slip? Static friction points the other way.",
        "设想接触面光滑，物体会向哪滑？静摩擦力与之相反。",
      ),
    ),
};

/** frictionAsThePullGrows teaches static and sliding friction as a pull increases, measuring them, and the direction of static friction. */
export const frictionAsThePullGrows: TopicDef = {
  id: "friction-as-the-pull-grows",
  title: t("Static and Sliding Friction", "静摩擦力与滑动摩擦力"),
  summary: t(
    "Decide whether a pulled block stays still or slides and find the friction, find μ from spring-scale readings, and find the direction of static friction.",
    "判断被拉的木块静止还是滑动并求摩擦力，由弹簧测力计读数求动摩擦因数，判断静摩擦力的方向。",
  ),
  strand: "mechanics",
  prerequisites: ["friction"],
  encompasses: [],
  intro: t(
    `Push gently on a heavy wardrobe and nothing happens; push harder and it suddenly lurches into motion. The friction changed while you pushed.

While the wardrobe stays put, static friction matches your push exactly, growing with it up to a limit. Past the limit the wardrobe slides, and the friction settles at $\\mu N$, a little below the limit.

Static friction is also not always a brake. It points against the way a body would slip, which can be the way it is going: it is what carries a box along on a truck, and you forward when you walk.`,
    `轻轻推沉重的衣柜，它纹丝不动；用力推，它突然动了起来。在推的过程中，摩擦力一直在变。

衣柜不动时，静摩擦力恰好等于推力，随推力增大，直到一个上限。超过上限衣柜就滑动，摩擦力变为 $\\mu N$，比上限略小。

静摩擦力也不总是阻力。它与物体的相对滑动趋势相反，可以与运动方向相同：卡车上的箱子随车加速、人向前走，靠的都是它。`,
  ),
  knowledgePoints: [frictionForPull, frictionReadings, staticDirection],
};

// Dynamic equilibrium

const dynCats = {
  up: {
    name: t("It increases", "逐渐增大"),
    not: t(
      "Draw the triangle of forces and follow how its sides change as the angle changes.",
      "画出力的矢量三角形，跟踪角度变化时各边长的变化。",
    ),
  },
  down: {
    name: t("It decreases", "逐渐减小"),
    not: t(
      "Draw the triangle of forces and follow how its sides change as the angle changes.",
      "画出力的矢量三角形，跟踪角度变化时各边长的变化。",
    ),
  },
  dip: {
    name: t("It first decreases, then increases", "先减小后增大"),
    not: t(
      "A force with a fixed direction and a turning force: the turning one is least when perpendicular to the other.",
      "一个力方向不变、另一个力方向转动：转动的力与它垂直时最小。",
    ),
  },
  same: {
    name: t("It stays the same", "保持不变"),
    not: t("Check whether the angles in the triangle of forces really change.", "检查力的矢量三角形中的角度是否真的改变。"),
  },
} as const;

const dynCases: readonly Case<keyof typeof dynCats>[] = [
  {
    q: t(
      "A lamp hangs from two equal ropes. Their upper ends are slowly moved farther apart. How does the tension in each rope change?",
      "灯由两根等长的绳子吊着，绳的上端缓慢地分开得更远。每根绳的拉力怎样变化？",
    ),
    k: "up",
    reason: t(
      "$2T\\cos\\theta = G$: as the ropes spread, $\\cos\\theta$ falls, so $T$ **increases**.",
      "$2T\\cos\\theta = G$：绳子张开，$\\cos\\theta$ 变小，$T$ **增大**。",
    ),
  },
  {
    q: t(
      "A ball rests on a smooth slope, held by a vertical board. The slope is slowly made steeper. How does the board's force on the ball change?",
      "小球放在光滑斜面上，被竖直挡板挡住。斜面缓慢变陡，挡板对球的弹力怎样变化？",
    ),
    k: "up",
    reason: t(
      "The board's force is $G\\tan\\theta$, which grows with $\\theta$: it **increases**.",
      "挡板的弹力为 $G\\tan\\theta$，随 $\\theta$ 增大：**增大**。",
    ),
  },
  {
    q: t(
      "A box stays at rest on a plank whose end is slowly lifted. How does the static friction on the box change?",
      "木板一端被缓慢抬起，上面的箱子始终静止。箱子受到的静摩擦力怎样变化？",
    ),
    k: "up",
    reason: t("Static friction balances $G\\sin\\theta$: it **increases**.", "静摩擦力与 $G\\sin\\theta$ 平衡：**增大**。"),
  },
  {
    q: t(
      "A ball hangs by a rope against a smooth vertical wall. The rope is slowly lengthened. How does the tension change?",
      "小球用绳子挂在光滑竖直墙上，缓慢加长绳子。绳的拉力怎样变化？",
    ),
    k: "down",
    reason: t(
      "$T = \\frac{G}{\\cos\\theta}$ and a longer rope makes $\\theta$ smaller: it **decreases**.",
      "$T = \\frac{G}{\\cos\\theta}$，绳越长 $\\theta$ 越小：**减小**。",
    ),
  },
  {
    q: t(
      "A box stays at rest on a plank whose end is slowly lifted. How does the plank's normal force on the box change?",
      "木板一端被缓慢抬起，上面的箱子始终静止。木板对箱子的支持力怎样变化？",
    ),
    k: "down",
    reason: t("$N = G\\cos\\theta$: it **decreases** as the plank tilts.", "$N = G\\cos\\theta$：木板越倾斜，**越小**。"),
  },
  {
    q: t(
      "A light rod is hinged to a wall at its lower end B and holds a weight at its upper end A. A rope from A runs over a small pulley fixed on the wall above B and is slowly pulled in, raising A. How does the pull on the rope change?",
      "轻杆下端 B 用铰链固定在墙上，上端 A 挂重物。从 A 引出的绳子绕过 B 正上方墙上的小滑轮，缓慢收绳使 A 升高。绳的拉力怎样变化？",
    ),
    k: "down",
    reason: t(
      "By similar triangles $\\frac{T}{AC} = \\frac{G}{BC}$; the rope length $AC$ shrinks, so $T$ **decreases**.",
      "由相似三角形 $\\frac{T}{AC} = \\frac{G}{BC}$；绳长 $AC$ 变短，$T$ **减小**。",
    ),
  },
  {
    q: t(
      "A ball on a smooth slope is held by a board hinged at the bottom. The board is slowly turned from vertical to horizontal. How does the board's force on the ball change?",
      "光滑斜面上的小球被底端用铰链连接的挡板挡住。挡板从竖直缓慢转到水平。挡板对球的弹力怎样变化？",
    ),
    k: "dip",
    reason: t(
      "The slope's force keeps its direction while the board's force turns; it is least when perpendicular to the slope's force: it **first decreases, then increases**.",
      "斜面的弹力方向不变，挡板的弹力方向转动，两者垂直时挡板的弹力最小：**先减小后增大**。",
    ),
  },
  {
    q: t(
      "A weight hangs from a knot O. Rope OA keeps a fixed slant, while rope OB is slowly turned from horizontal to vertical, keeping O in place. How does the tension in OB change?",
      "重物挂在结点 O 上。绳 OA 方向不变，绳 OB 从水平缓慢转到竖直，O 点位置不变。OB 的拉力怎样变化？",
    ),
    k: "dip",
    reason: t(
      "OB is least when perpendicular to OA: it **first decreases, then increases**.",
      "OB 与 OA 垂直时拉力最小：**先减小后增大**。",
    ),
  },
  {
    q: t(
      "A ball on a rope is held still at a fixed angle from the vertical by a force F. The direction of F is turned slowly from horizontal to straight up. How does F change?",
      "用力 F 拉住挂在绳上的小球，使绳与竖直方向保持一定夹角。F 的方向从水平缓慢转到竖直向上。F 怎样变化？",
    ),
    k: "dip",
    reason: t(
      "The rope's direction is fixed; F is least when perpendicular to the rope: it **first decreases, then increases**.",
      "绳的方向不变，F 与绳垂直时最小：**先减小后增大**。",
    ),
  },
  {
    q: t(
      "Clothes hang from a smooth hook on a rope tied to two poles. One end of the rope is slid up its pole. How does the tension change?",
      "衣服用光滑挂钩挂在两杆间的绳子上。把绳子一端沿杆向上移动。绳的拉力怎样变化？",
    ),
    k: "same",
    reason: t(
      "$\\sin\\theta = \\frac{d}{L}$ depends only on the poles' distance and the rope's length: it **stays the same**.",
      "$\\sin\\theta = \\frac{d}{L}$ 只与两杆距离和绳长有关：**不变**。",
    ),
  },
  {
    q: t(
      "In the rod set-up, with the rod hinged at B and the rope over the pulley above B, how does the force along the rod change as the rope is pulled in?",
      "在上述轻杆装置中（杆在 B 处铰接，绳绕过 B 正上方的滑轮），收绳时杆所受的力怎样变化？",
    ),
    k: "same",
    reason: t(
      "$\\frac{N}{AB} = \\frac{G}{BC}$ and neither length changes: it **stays the same**.",
      "$\\frac{N}{AB} = \\frac{G}{BC}$，两段长度都不变：**不变**。",
    ),
  },
  {
    q: t(
      "A ball on a smooth slope is held by a vertical board. The board, kept vertical, is slowly pushed up the slope, carrying the ball. How does the board's force on the ball change?",
      "光滑斜面上的小球被竖直挡板挡住。保持挡板竖直，推着它沿斜面缓慢上移，带动小球。挡板对球的弹力怎样变化？",
    ),
    k: "same",
    reason: t(
      "No direction changes, so the triangle of forces is the same: it **stays the same**.",
      "各力方向都不变，力的三角形不变：**不变**。",
    ),
  },
];

const dynamicChanges: KnowledgePointDef = {
  id: "forces-as-the-angle-changes",
  title: t("Forces as an angle slowly changes", "角度缓慢变化时力的变化"),
  explanation: t(
    `In **dynamic equilibrium** a body is moved so slowly that it is in equilibrium at every moment. To see how a force changes, draw the **triangle of forces** for three forces:

- the weight is fixed in size and direction;
- if one other force keeps its direction while the third **turns**, the turning force is **least when perpendicular** to the fixed-direction one, so it may first decrease and then increase;
- if the triangle is similar to a triangle of lengths in the set-up, the forces scale with those lengths.

> **Watch out.** "Slowly" means equilibrium at each moment; do not add any acceleration. And check which angles really change: moving a whole set-up without turning anything changes no force.`,
    `**动态平衡**中物体移动得非常缓慢，每一时刻都处于平衡状态。要判断力的变化，可对三个力画出**力的矢量三角形**：

- 重力的大小和方向都不变；
- 若另一个力方向不变，第三个力方向**转动**，则转动的力与方向不变的力**垂直时最小**，可能先减小后增大；
- 若力的三角形与装置中的几何三角形相似，各力与对应边长成正比。

> **注意。** "缓慢"表示每一时刻都平衡，不要引入加速度。还要检查哪些角度真的改变了：整体平移而不转动，各力都不变。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      dynCats,
      dynCases,
      t(
        "Draw the triangle of forces before and after, and compare the side for the force asked.",
        "画出变化前后的力的三角形，比较所问的力对应的边。",
      ),
    ),
};

/** boards are a ball's weight in N, the slope's angle in degrees, and whether the board's or the slope's force is asked. */
const boards = [
  [30, 37, "board"],
  [40, 37, "slope"],
  [60, 53, "board"],
  [90, 53, "slope"],
  [20, 45, "board"],
  [50, 30, "slope"],
  [80, 37, "board"],
  [24, 53, "slope"],
  [100, 60, "board"],
  [36, 37, "slope"],
  [45, 53, "board"],
  [70, 30, "board"],
] as const;

const ballOnSlope: KnowledgePointDef = {
  id: "ball-held-on-a-slope-by-a-board",
  title: t("A ball held on a slope by a board", "挡板挡住斜面上的小球"),
  explanation: t(
    `A ball of weight $G$ rests on a smooth slope at angle $\\theta$, held by a **vertical** board. Three forces act: $G$ down, the slope's force $N_1$ perpendicular to the slope, the board's force $N_2$ horizontal. Resolving:

$$N_2 = G\\tan\\theta, \\qquad N_1 = \\frac{G}{\\cos\\theta}.$$

> **Watch out.** With a vertical board the slope's force is **more** than the weight, $\\frac{G}{\\cos\\theta}$; it is $G\\cos\\theta$ only when nothing but the slope holds the ball (and then it would slide).`,
    `重为 $G$ 的小球放在倾角为 $\\theta$ 的光滑斜面上，被**竖直**挡板挡住。它受三个力：竖直向下的 $G$，垂直斜面的支持力 $N_1$，水平的挡板弹力 $N_2$。正交分解得

$$N_2 = G\\tan\\theta, \\qquad N_1 = \\frac{G}{\\cos\\theta}.$$

> **注意。** 有竖直挡板时，斜面的支持力**大于**重力，为 $\\frac{G}{\\cos\\theta}$；只有当小球仅靠斜面支撑时（那样它会下滑）才是 $G\\cos\\theta$。`,
  ),
  generate(rng) {
    const [Gn, deg, ask] = rng.cycle(boards);
    const G = n(Gn);
    const A = angle(deg);
    const N2 = G.mul(A.tan);
    const N1 = G.div(A.cos);
    const prompt = (en: string, zh: string) =>
      t(
        `A ball of weight $${qty(G, "N")}$ rests on a smooth slope inclined at $${deg}^{\\circ}$, held by a vertical board. ${en}${A.noteEn}`,
        `重 $${qty(G, "N")}$ 的小球放在倾角为 $${deg}^{\\circ}$ 的光滑斜面上，被竖直挡板挡住。${zh}${A.noteZh}`,
      );
    const work = t(
      `Vertically, $N_1\\cos\\theta = G$, so $N_1 = \\frac{${show(G)}}{\\cos ${deg}^{\\circ}} ${approx(N1, 3)} ${qty(N1, "N", 3)}$. Horizontally, $N_2 = N_1\\sin\\theta = G\\tan\\theta ${approx(N2, 3)} ${qty(N2, "N", 3)}$.`,
      `竖直方向 $N_1\\cos\\theta = G$，得 $N_1 = \\frac{${show(G)}}{\\cos ${deg}^{\\circ}} ${approx(N1, 3)} ${qty(N1, "N", 3)}$；水平方向 $N_2 = N_1\\sin\\theta = G\\tan\\theta ${approx(N2, 3)} ${qty(N2, "N", 3)}$。`,
    );
    const check = t(
      `$N_1^{2} = N_2^{2} + G^{2}$: $${show(N1, 3)}^{2} \\approx ${show(N2, 3)}^{2} + ${show(G)}^{2}$. ✓`,
      `$N_1^{2} = N_2^{2} + G^{2}$：$${show(N1, 3)}^{2} \\approx ${show(N2, 3)}^{2} + ${show(G)}^{2}$。✓`,
    );
    return ask === "board"
      ? quantityProblem({
          prompt: prompt("How large is the board's force on the ball?", "挡板对小球的弹力多大？"),
          answer: N2,
          unit: "N",
          sigFigs: 3,
          mistakes: [
            {
              value: G.mul(A.sin),
              why: t(
                "The board's force is horizontal: it balances $N_1\\sin\\theta$, giving $G\\tan\\theta$.",
                "挡板的弹力是水平的，与 $N_1\\sin\\theta$ 平衡，等于 $G\\tan\\theta$。",
              ),
            },
            {
              value: G.div(A.tan),
              why: t("$\\tan\\theta$ multiplies the weight; it does not divide it.", "重力要乘以 $\\tan\\theta$，不是除以。"),
            },
          ],
          solution: withCheck(work, check),
        })
      : quantityProblem({
          prompt: prompt("How large is the slope's force on the ball?", "斜面对小球的支持力多大？"),
          answer: N1,
          unit: "N",
          sigFigs: 3,
          mistakes: [
            {
              value: G.mul(A.cos),
              why: t(
                "With the board pushing too, the slope's force is $\\frac{G}{\\cos\\theta}$, more than $G$.",
                "挡板也在推，斜面的支持力为 $\\frac{G}{\\cos\\theta}$，大于 $G$。",
              ),
            },
            {
              value: G,
              why: t(
                "The slope's force is tilted, so its vertical part alone equals $G$.",
                "斜面的支持力是倾斜的，只有它的竖直分力等于 $G$。",
              ),
            },
          ],
          solution: withCheck(work, check),
        });
  },
};

/** lines are a rope's length and the poles' distance in m, and the weight hung in N. */
const lines = [
  [5, 3, 80],
  [5, 4, 60],
  [10, 6, 120],
  [10, 8, 90],
  [2, "1.2", 40],
  [4, "2.4", 64],
  [5, 4, 120],
  ["2.5", "1.5", 100],
  [6, 3, 52],
  [8, "4.8", 48],
  [2, "1.6", 30],
  [3, "1.8", 96],
] as const;

const hangerOnRope: KnowledgePointDef = {
  id: "hanger-on-a-rope-between-poles",
  title: t("A hanger on a rope between poles", "挂在两杆间绳上的衣架"),
  explanation: t(
    `Clothes of weight $G$ hang by a **smooth hook** on a rope of length $L$ tied to two poles a distance $d$ apart. The hook lets the rope slide, so the tension is the **same on both sides** and both sides make the same angle $\\theta$ with the vertical. Straightening the two parts into one line shows

$$\\sin\\theta = \\frac{d}{L}, \\qquad 2T\\cos\\theta = G, \\qquad T = \\frac{G}{2\\cos\\theta}.$$

> **Watch out.** The heights of the knots do not matter: only $d$ and $L$ set the angle. Moving one end up or down its pole leaves the tension unchanged.`,
    `重为 $G$ 的衣服用**光滑挂钩**挂在长为 $L$ 的绳上，绳两端系在相距 $d$ 的两根杆上。挂钩可以在绳上滑动，所以两侧绳的拉力**相等**，与竖直方向的夹角 $\\theta$ 也相等。把两段绳"拉直"成一条线可得

$$\\sin\\theta = \\frac{d}{L}, \\qquad 2T\\cos\\theta = G, \\qquad T = \\frac{G}{2\\cos\\theta}.$$

> **注意。** 两个结点的高低无关紧要，夹角只由 $d$ 和 $L$ 决定。把一端沿杆上下移动，拉力不变。`,
  ),
  generate(rng) {
    const [Ln, dn, Gn] = rng.cycle(lines);
    const [L, d, G] = [n(Ln), n(dn), n(Gn)];
    const sin = d.div(L);
    const cos = sqrtQ(n(1).sub(sin.mul(sin)));
    const T = G.div(n(2).mul(cos));
    return quantityProblem({
      prompt: t(
        `A rope $${qty(L, "m")}$ long is tied between two poles $${qty(d, "m")}$ apart, its ends at different heights. Clothes weighing $${qty(G, "N")}$ hang from it by a smooth hook. What is the tension in the rope?`,
        `长 $${qty(L, "m")}$ 的绳子两端系在相距 $${qty(d, "m")}$ 的两根杆上，两端高度不同。重 $${qty(G, "N")}$ 的衣服用光滑挂钩挂在绳上。绳的拉力多大？`,
      ),
      answer: T,
      unit: "N",
      sigFigs: 3,
      mistakes: [
        {
          value: G.div(n(2)),
          why: t("The rope is slanted, so each side's tension is more than $\\frac{G}{2}$.", "绳是倾斜的，每侧拉力都大于 $\\frac{G}{2}$。"),
        },
        {
          value: G.div(n(2).mul(sin)),
          why: t(
            "$\\sin\\theta = \\frac{d}{L}$ is the angle from the vertical; the vertical parts use $\\cos\\theta$.",
            "$\\sin\\theta = \\frac{d}{L}$ 中的 $\\theta$ 是与竖直方向的夹角，竖直分力用 $\\cos\\theta$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Both sides make angle $\\theta$ with the vertical, with $\\sin\\theta = \\frac{d}{L} = \\frac{${show(d)}}{${show(L)}} = ${show(sin)}$, so $\\cos\\theta ${approx(cos, 3)} ${show(cos, 3)}$. Then

$$T = \\frac{G}{2\\cos\\theta} = \\frac{${show(G)}}{2 \\times ${show(cos, 3)}} ${approx(T, 3)} ${qty(T, "N", 3)}.$$`,
          `两侧绳与竖直方向的夹角都为 $\\theta$，$\\sin\\theta = \\frac{d}{L} = \\frac{${show(d)}}{${show(L)}} = ${show(sin)}$，所以 $\\cos\\theta ${approx(cos, 3)} ${show(cos, 3)}$。于是

$$T = \\frac{G}{2\\cos\\theta} = \\frac{${show(G)}}{2 \\times ${show(cos, 3)}} ${approx(T, 3)} ${qty(T, "N", 3)}.$$`,
        ),
        t(
          `The two vertical parts, $2 \\times ${show(T, 3)} \\times ${show(cos, 3)}$, add up to $${show(G)}\\ \\mathrm{N}$. ✓`,
          `两侧拉力的竖直分力之和 $2 \\times ${show(T, 3)} \\times ${show(cos, 3)}$ 等于 $${show(G)}\\ \\mathrm{N}$。✓`,
        ),
      ),
    });
  },
};

/** dynamicEquilibrium teaches dynamic equilibrium: forces as angles change, a ball held on a slope, and a hanger on a rope. */
export const dynamicEquilibrium: TopicDef = {
  id: "dynamic-equilibrium",
  title: t("Dynamic Equilibrium", "动态平衡"),
  summary: t(
    "Follow how forces change as an angle slowly changes with the triangle of forces, find the forces on a ball held on a slope by a board, and the tension in a rope carrying a hanger.",
    "用力的矢量三角形分析角度缓慢变化时各力的变化，求挡板挡住斜面上小球时的各力，求挂衣架的绳子的拉力。",
  ),
  strand: "mechanics",
  prerequisites: ["equilibrium-of-forces", "composition-and-resolution-of-forces"],
  encompasses: [],
  intro: t(
    `When a crane lowers its boom slowly, or you tilt a board with a book on it, everything stays in balance at every instant, yet the forces keep changing. This is **dynamic equilibrium**.

Equations for each angle would work, but a picture works faster: the three forces on a body in equilibrium close into a triangle. Watch which side keeps its length, which keeps its direction, and which turns, and the changes of all three can be read off.

We use the triangle on classic set-ups, and solve two of them exactly: a ball held on a slope by a board, and clothes on a line.`,
    `起重机缓慢放下吊臂，或者慢慢抬起放着书的木板，物体每一时刻都平衡，力却在不断变化。这就是**动态平衡**。

对每个角度列方程当然可以，但画图更快：平衡物体受的三个力首尾相接，构成一个三角形。看哪条边长度不变，哪条边方向不变，哪条边在转动，三个力的变化就一目了然。

我们用力的三角形分析几种典型装置，并精确求解其中两种：挡板挡住斜面上的小球，以及晾衣绳上的衣服。`,
  ),
  knowledgePoints: [dynamicChanges, ballOnSlope, hangerOnRope],
};

// Instantaneous acceleration

/** pairs are the masses of an upper block A and a lower block B in kg, and how they hang. */
const pairs = [
  [1, 1, "string"],
  [2, 1, "spring"],
  [1, 2, "string"],
  [2, 3, "spring"],
  [3, 1, "string"],
  [4, 2, "spring"],
  [2, 2, "spring"],
  ["0.5", 1, "string"],
  [1, 3, "spring"],
  [2, 1, "string"],
  [3, 2, "spring"],
  [1, "0.5", "string"],
] as const;

const cutHanging: KnowledgePointDef = {
  id: "cutting-a-support-in-a-hanging-pair",
  title: t("Cutting a support in a hanging pair", "剪断悬挂的连接体"),
  explanation: t(
    `Just after a string is cut, ask which forces change **at once**:

- a **string** (or light rope) stops pulling the instant it is cut, and the tension in any light string can jump at once;
- a **spring** needs time to change its length, so its force is the **same as just before**.

Write the forces on each body just after the cut, and use $a = \\frac{F_{\\text{net}}}{m}$.

Two classic cases, with A above B:

- A hangs by a **string**, B hangs from A by a **spring**: cut the string, and $a_A = \\frac{(m_A + m_B)g}{m_A}$, $a_B = 0$.
- A hangs by a **spring**, B hangs from A by a **string**: cut the string, and $a_A = \\frac{m_B g}{m_A}$ upward, $a_B = g$.

> **Watch out.** The spring still pushes or pulls with its old force at the instant of the cut; only the cut string's force vanishes.`,
    `细线刚被剪断的瞬间，要判断哪些力**立即**改变：

- **细线**（轻绳）一剪断就不再有拉力，轻绳的张力可以突变；
- **弹簧**的形变需要时间才能改变，所以弹力**与剪断前相同**。

写出剪断后瞬间每个物体的受力，用 $a = \\frac{F_{\\text{合}}}{m}$ 求加速度。

两个典型情形（A 在上，B 在下）：

- A 用**细线**悬挂，B 用**弹簧**挂在 A 下面：剪断细线，$a_A = \\frac{(m_A + m_B)g}{m_A}$，$a_B = 0$；
- A 用**弹簧**悬挂，B 用**细线**挂在 A 下面：剪断细线，$a_A = \\frac{m_B g}{m_A}$，方向向上，$a_B = g$。

> **注意。** 剪断的瞬间，弹簧仍以原来的力拉或推；只有被剪断的细线的力消失。`,
  ),
  generate(rng) {
    const [mAn, mBn, kind] = rng.cycle(pairs);
    const [mA, mB] = [n(mAn), n(mBn)];
    const a = kind === "string" ? mA.add(mB).mul(g10).div(mA) : mB.mul(g10).div(mA);
    return quantityProblem({
      prompt:
        kind === "string"
          ? t(
              `Block A ($${qty(mA, "kg")}$) hangs from the ceiling by a string, and block B ($${qty(mB, "kg")}$) hangs from A by a light spring. Everything is at rest. The string above A is cut. What is A's acceleration just afterwards? Take $g = 10\\ \\mathrm{m/s^{2}}$.`,
              `物块 A（$${qty(mA, "kg")}$）用细线挂在天花板上，物块 B（$${qty(mB, "kg")}$）用轻弹簧挂在 A 下面，都处于静止。剪断 A 上方的细线，剪断瞬间 A 的加速度多大？$g$ 取 $10\\ \\mathrm{m/s^{2}}$。`,
            )
          : t(
              `Block A ($${qty(mA, "kg")}$) hangs from the ceiling by a light spring, and block B ($${qty(mB, "kg")}$) hangs from A by a string. Everything is at rest. The string between A and B is cut. What is A's acceleration just afterwards? Take $g = 10\\ \\mathrm{m/s^{2}}$.`,
              `物块 A（$${qty(mA, "kg")}$）用轻弹簧挂在天花板上，物块 B（$${qty(mB, "kg")}$）用细线挂在 A 下面，都处于静止。剪断 A、B 间的细线，剪断瞬间 A 的加速度多大？$g$ 取 $10\\ \\mathrm{m/s^{2}}$。`,
            ),
      answer: a,
      unit: "m/s^2",
      sigFigs: 3,
      mistakes:
        kind === "string"
          ? [
              {
                value: g10,
                why: t("The spring below still pulls A down with $m_B g$ at that instant.", "此刻下面的弹簧仍以 $m_B g$ 向下拉 A。"),
              },
              { value: n(0), why: t("A does accelerate: the string's pull is gone.", "A 确实有加速度：细线的拉力消失了。") },
            ]
          : [
              {
                value: g10,
                why: t(
                  "A is still held by the spring, which pulls up with $(m_A + m_B)g$.",
                  "A 仍被弹簧拉着，弹簧向上的拉力为 $(m_A + m_B)g$。",
                ),
              },
              {
                value: mA.add(mB).mul(g10).div(mA),
                why: t(
                  "The spring now pulls up with $(m_A+m_B)g$ against A's weight $m_Ag$ only.",
                  "弹簧向上的拉力 $(m_A+m_B)g$ 只与 A 的重力 $m_Ag$ 相抵。",
                ),
              },
            ],
      solution: withCheck(
        kind === "string"
          ? t(
              `Before the cut, the spring pulls A down with $m_B g = ${show(mB.mul(g10))}\\ \\mathrm{N}$. Just after, the string's force is gone but the spring's is not, so A feels $m_A g + m_B g = ${show(mA.add(mB).mul(g10))}\\ \\mathrm{N}$ down:

$$a_A = \\frac{${show(mA.add(mB).mul(g10))}}{${show(mA)}} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}\\ \\text{downward}.$$`,
              `剪断前弹簧以 $m_B g = ${show(mB.mul(g10))}\\ \\mathrm{N}$ 向下拉 A。剪断瞬间细线的力消失而弹簧的力不变，A 受向下的合力 $m_A g + m_B g = ${show(mA.add(mB).mul(g10))}\\ \\mathrm{N}$：

$$a_A = \\frac{${show(mA.add(mB).mul(g10))}}{${show(mA)}} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}\\text{，方向向下}.$$`,
            )
          : t(
              `Before the cut the spring holds both: it pulls A up with $(m_A + m_B)g = ${show(mA.add(mB).mul(g10))}\\ \\mathrm{N}$. Just after, the string's pull is gone, so A feels $${show(mA.add(mB).mul(g10))} - ${show(mA.mul(g10))} = ${show(mB.mul(g10))}\\ \\mathrm{N}$ up:

$$a_A = \\frac{${show(mB.mul(g10))}}{${show(mA)}} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}\\ \\text{upward}.$$`,
              `剪断前弹簧拉着两个物块：向上拉 A 的力为 $(m_A + m_B)g = ${show(mA.add(mB).mul(g10))}\\ \\mathrm{N}$。剪断瞬间细线的拉力消失，A 受向上的合力 $${show(mA.add(mB).mul(g10))} - ${show(mA.mul(g10))} = ${show(mB.mul(g10))}\\ \\mathrm{N}$：

$$a_A = \\frac{${show(mB.mul(g10))}}{${show(mA)}} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}\\text{，方向向上}.$$`,
            ),
        kind === "string"
          ? t(
              `B still feels the spring's pull $m_B g$ up and its weight down, so $a_B = 0$ at that instant; together the pair has net force $(m_A + m_B)g$, all on A. ✓`,
              `此刻 B 仍受弹簧向上的拉力 $m_B g$ 和重力，$a_B = 0$；整体所受合力 $(m_A + m_B)g$ 全部作用在 A 上。✓`,
            )
          : t(
              `B, freed, falls with $a_B = g$. A's acceleration is $\\frac{m_B}{m_A}g$, larger when B was heavier. ✓`,
              `B 失去拉力，以 $a_B = g$ 下落。A 的加速度为 $\\frac{m_B}{m_A}g$，B 越重它越大。✓`,
            ),
      ),
    });
  },
};

/** holds are a ball's mass in kg, the angle of the slanting support from the vertical in degrees, and whether it is a spring or a rope. */
const holds = [
  [1, 37, "spring"],
  [2, 53, "rope"],
  ["0.5", 45, "spring"],
  [1, 30, "rope"],
  [2, 60, "spring"],
  ["0.5", 37, "rope"],
  [3, 53, "spring"],
  [2, 45, "rope"],
  [1, 30, "spring"],
  [3, 60, "rope"],
  ["1.5", 53, "spring"],
  ["1.5", 37, "rope"],
] as const;

const cutHorizontal: KnowledgePointDef = {
  id: "cutting-the-horizontal-string",
  title: t("Cutting the horizontal string", "剪断水平细线"),
  explanation: t(
    `A ball is held still by a horizontal string and a slanting support at angle $\\theta$ to the vertical. Cut the horizontal string:

- If the slanting support is a **spring**, its force is unchanged at that instant; with gravity it gives a net force equal and opposite to the old string's pull, $mg\\tan\\theta$: $a = g\\tan\\theta$, horizontal.
- If it is a **rope**, its tension changes at once. The ball starts to swing from rest, so there is no acceleration along the rope: only gravity's part along the path is left, $a = g\\sin\\theta$.

> **Watch out.** The same picture gives two answers: a spring keeps its force, a rope does not.`,
    `小球被一根水平细线和一根与竖直方向成 $\\theta$ 角的斜拉物拉住，处于静止。剪断水平细线：

- 若斜拉物是**弹簧**，此刻弹力不变，它与重力的合力和原来水平线的拉力等大反向，为 $mg\\tan\\theta$：$a = g\\tan\\theta$，方向水平；
- 若斜拉物是**细绳**，张力立即改变。小球从静止开始摆动，沿绳方向没有加速度，只剩重力沿轨迹切向的分力：$a = g\\sin\\theta$。

> **注意。** 同样的图，两个答案：弹簧的力不突变，细绳的力会突变。`,
  ),
  generate(rng) {
    const [mn, deg, kind] = rng.cycle(holds);
    const m = n(mn);
    const A = angle(deg);
    const a = kind === "spring" ? g10.mul(A.tan) : g10.mul(A.sin);
    const what = kind === "spring" ? t("a light spring", "一根轻弹簧") : t("a light rope", "一根轻绳");
    return quantityProblem({
      prompt: t(
        `A ball of mass $${qty(m, "kg")}$ is held at rest by a horizontal string and by ${what.en} making $${deg}^{\\circ}$ with the vertical. The horizontal string is cut. What is the ball's acceleration just afterwards? Take $g = 10\\ \\mathrm{m/s^{2}}$.${A.noteEn}`,
        `质量为 $${qty(m, "kg")}$ 的小球被一根水平细线和${what["zh-CN"]}拉住而静止，${what["zh-CN"].slice(2)}与竖直方向成 $${deg}^{\\circ}$。剪断水平细线，剪断瞬间小球的加速度多大？$g$ 取 $10\\ \\mathrm{m/s^{2}}$。${A.noteZh}`,
      ),
      answer: a,
      unit: "m/s^2",
      sigFigs: 3,
      mistakes:
        kind === "spring"
          ? [
              {
                value: g10.mul(A.sin),
                why: t(
                  "That is for a rope; a spring keeps its force at the instant of the cut.",
                  "那是细绳的情形，弹簧的弹力在剪断瞬间不变。",
                ),
              },
              { value: g10, why: t("The spring still pulls, so the ball does not fall freely.", "弹簧仍在拉，小球不是自由下落。") },
            ]
          : [
              {
                value: g10.mul(A.tan),
                why: t("That is for a spring; a rope's tension changes at once.", "那是弹簧的情形，细绳的张力会突变。"),
              },
              {
                value: g10,
                why: t("The rope still holds the ball, which starts to swing, not to fall.", "细绳仍拉着小球，它开始摆动而不是下落。"),
              },
            ],
      solution: withCheck(
        kind === "spring"
          ? t(
              `Before the cut, the spring and gravity together balanced the string's pull $mg\\tan\\theta$. Just after, both are unchanged, so their resultant is $mg\\tan\\theta$, horizontal, away from where the string was:

$$a = g\\tan ${deg}^{\\circ} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}.$$`,
              `剪断前，弹簧弹力与重力的合力与细线拉力 $mg\\tan\\theta$ 平衡。剪断瞬间两者都不变，合力为 $mg\\tan\\theta$，水平且背离原细线：

$$a = g\\tan ${deg}^{\\circ} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}.$$`,
            )
          : t(
              `Just after the cut the ball is at rest at the start of a swing, so it has no acceleration along the rope; the tension adjusts at once to $mg\\cos\\theta$. Only gravity's part along the path is left:

$$a = g\\sin ${deg}^{\\circ} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}.$$`,
              `剪断瞬间小球静止，正要开始摆动，沿绳方向没有加速度，张力立即变为 $mg\\cos\\theta$。只剩重力沿切向的分力：

$$a = g\\sin ${deg}^{\\circ} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}.$$`,
            ),
        kind === "spring"
          ? t(
              `The acceleration exceeds $g\\sin\\theta$, the value with a rope, since the spring does not slacken. ✓`,
              `加速度大于细绳情形的 $g\\sin\\theta$，因为弹簧的弹力没有减小。✓`,
            )
          : t(`It is less than $g$, since the rope still takes part of the weight. ✓`, `它小于 $g$，因为细绳仍承担了一部分重力。✓`),
      ),
    });
  },
};

const jumpCats = {
  keep: {
    name: t("It keeps its value for that instant", "瞬间保持不变"),
    not: t(
      "Only a body that needs time to change its shape, such as a spring or rubber band, keeps its force.",
      "只有形变需要时间才能改变的物体（如弹簧、橡皮筋），弹力才瞬间不变。",
    ),
  },
  jump: {
    name: t("It changes at once", "立即改变"),
    not: t("A light string, rod or rigid surface can change its force at once.", "轻绳、轻杆或刚性接触面的力可以立即改变。"),
  },
} as const;

const jumpCases: readonly Case<keyof typeof jumpCats>[] = [
  {
    q: t(
      "A block hangs on a spring; a string holding the block up from the side is cut. What happens to the spring's force at that instant?",
      "物块挂在弹簧上，从侧面拉住它的细线被剪断。剪断瞬间弹簧的弹力如何？",
    ),
    k: "keep",
    reason: t("The spring's length cannot change instantly: **it keeps its value**.", "弹簧的长度不能瞬间改变：**保持不变**。"),
  },
  {
    q: t(
      "Two blocks are pushed together, compressing a spring between them, and then the hand on one is removed. What happens to the spring's force at that instant?",
      "两物块之间夹着被压缩的弹簧，松开压住其中一块的手。此刻弹簧的弹力如何？",
    ),
    k: "keep",
    reason: t("The compression is the same at that instant: **it keeps its value**.", "此刻压缩量不变：**保持不变**。"),
  },
  {
    q: t(
      "A stone hangs on a stretched rubber band; the board it rested on is pulled away. What happens to the band's force at that instant?",
      "石块挂在拉长的橡皮筋上，下面托着它的木板被抽走。此刻橡皮筋的弹力如何？",
    ),
    k: "keep",
    reason: t("The stretch has not changed yet: **it keeps its value**.", "伸长量还未改变：**保持不变**。"),
  },
  {
    q: t(
      "A ball rests on a spring standing on the floor; a hand pressing on the ball is lifted away. What happens to the spring's force at that instant?",
      "小球压在立于地面的弹簧上，压着小球的手突然拿开。此刻弹簧的弹力如何？",
    ),
    k: "keep",
    reason: t("The spring is still squeezed the same: **it keeps its value**.", "弹簧的压缩量不变：**保持不变**。"),
  },
  {
    q: t(
      "A bungee jumper hangs at rest on the stretched cord; a rope that also held the jumper is cut. What happens to the cord's force at that instant?",
      "蹦极者静止挂在拉长的弹性绳上，另一根同时拉着他的绳子被剪断。此刻弹性绳的弹力如何？",
    ),
    k: "keep",
    reason: t("An elastic cord behaves like a spring: **it keeps its value**.", "弹性绳与弹簧一样：**保持不变**。"),
  },
  {
    q: t(
      "A block on a spring scale is held still; the scale's spring force is asked the instant a string pulling the block sideways snaps.",
      "物块挂在弹簧测力计上静止，拉住它的侧向细线突然断开。断开瞬间测力计的弹力如何？",
    ),
    k: "keep",
    reason: t("A spring scale is a spring: **it keeps its value**.", "测力计就是弹簧：**保持不变**。"),
  },
  {
    q: t(
      "A ball hangs from two light strings; one is cut. What happens to the tension in the other string at that instant?",
      "小球用两根细线悬挂，剪断其中一根。此刻另一根细线的张力如何？",
    ),
    k: "jump",
    reason: t(
      "A light string's tension adjusts at once to the new motion: **it changes at once**.",
      "轻绳的张力立即适应新的运动：**立即改变**。",
    ),
  },
  {
    q: t(
      "A book lies on a board held by hand; the board is suddenly pulled away. What happens to the board's push on the book?",
      "书放在手托着的木板上，木板突然被抽走。木板对书的支持力如何？",
    ),
    k: "jump",
    reason: t("The contact is lost: **it changes at once**, to zero.", "接触消失：**立即改变**，变为零。"),
  },
  {
    q: t(
      "A box rests on a rough floor with a sideways pull on it; the pull is removed. What happens to the static friction?",
      "粗糙地面上的箱子受侧向拉力而静止，拉力撤去。静摩擦力如何？",
    ),
    k: "jump",
    reason: t(
      "Static friction always matches what is needed: **it changes at once**, to zero.",
      "静摩擦力总是“按需”出现：**立即改变**，变为零。",
    ),
  },
  {
    q: t(
      "Two blocks are joined by a light string over a pulley and held; then they are released. What happens to the tension at that instant?",
      "两物块用跨过滑轮的轻绳相连，先被按住后释放。释放瞬间绳的张力如何？",
    ),
    k: "jump",
    reason: t(
      "The string's tension adjusts at once to the accelerating motion: **it changes at once**.",
      "绳的张力立即与加速运动相适应：**立即改变**。",
    ),
  },
  {
    q: t(
      "A ball rests on a slope, held by a board; the board is removed. What happens to the slope's push on the ball?",
      "小球被挡板挡在斜面上，挡板被撤去。斜面对小球的支持力如何？",
    ),
    k: "jump",
    reason: t(
      "A rigid surface's push adjusts at once (from $\\frac{G}{\\cos\\theta}$ to $G\\cos\\theta$): **it changes at once**.",
      "刚性接触面的弹力立即调整（从 $\\frac{G}{\\cos\\theta}$ 变为 $G\\cos\\theta$）：**立即改变**。",
    ),
  },
  {
    q: t(
      "A weight hangs on a light rod hinged to a wall and held by a string; the string is cut. What happens to the rod's force at that instant?",
      "重物挂在用铰链固定在墙上、并由细线拉住的轻杆上，剪断细线。此刻杆的作用力如何？",
    ),
    k: "jump",
    reason: t(
      "A light rod, like a string, can change its force at once: **it changes at once**.",
      "轻杆与轻绳一样，作用力可以突变：**立即改变**。",
    ),
  },
];

const springOrString: KnowledgePointDef = {
  id: "which-forces-change-at-once",
  title: t("Which forces change at once", "哪些力会突变"),
  explanation: t(
    `When something is cut or removed, the forces on a body split into two kinds:

- forces from **springs, elastic cords and rubber bands**: their size depends on how much they are stretched or squeezed, which takes time to change, so they **keep their value** for that instant;
- forces from **light strings, light rods, rigid surfaces** and **static friction**: they adjust at once to whatever the new motion needs.

> **Watch out.** "At that instant" the positions have not changed, but the velocities need not be zero for strings to change: a string's tension follows the motion, a spring's force follows the length.`,
    `剪断或撤去某物的瞬间，物体受的力分两类：

- **弹簧、弹性绳、橡皮筋**的弹力：大小取决于伸长或压缩量，而形变需要时间才能改变，所以瞬间**保持不变**；
- **轻绳、轻杆、刚性接触面**的弹力和**静摩擦力**：立即调整为新运动所需的值。

> **注意。** "瞬间"位置还没变化。轻绳的张力随运动而变，弹簧的弹力随长度而变。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      jumpCats,
      jumpCases,
      t("Ask whether the force depends on a stretch that takes time to change.", "看这个力是否取决于需要时间才能改变的形变量。"),
    ),
};

/** instantaneousAcceleration teaches the acceleration just after a string is cut, with springs keeping their forces. */
export const instantaneousAcceleration: TopicDef = {
  id: "instantaneous-acceleration",
  title: t("Instantaneous Acceleration", "瞬时加速度"),
  summary: t(
    "Find accelerations just after a string is cut in hanging pairs and in a ball held by a horizontal string, and tell which forces change at once and which keep their value.",
    "求悬挂的连接体和被水平细线拉住的小球在细线剪断瞬间的加速度，判断哪些力突变、哪些力瞬间不变。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-second-law", "hookes-law"],
  encompasses: [],
  intro: t(
    `Newton's second law links the force and the acceleration at each instant. So the instant a string is cut, the acceleration jumps, even though the velocity has not yet had time to change.

The puzzle is which forces jump with it. A spring needs time to stretch or shrink, so its force carries on unchanged for that first instant. A light string or a rigid surface can change its force at once.

Sorting the forces into those two kinds turns a confusing moment into a simple application of $F = ma$.`,
    `牛顿第二定律把每一时刻的力和加速度联系起来。所以细线被剪断的瞬间，加速度会突变，尽管速度还来不及改变。

难点在于哪些力随之突变。弹簧的伸长或缩短需要时间，所以它的弹力在那一瞬间保持不变；而轻绳或刚性接触面的力可以立即改变。

把力分成这两类，一个令人困惑的瞬间就变成了 $F = ma$ 的简单应用。`,
  ),
  knowledgePoints: [cutHanging, cutHorizontal, springOrString],
};

// Units in mechanics

const unitCats = {
  base: {
    name: t("A base unit of the SI", "国际单位制的基本单位"),
    not: t(
      "The SI base units of mechanics are only the metre, the kilogram and the second (with the ampere, kelvin, mole and candela elsewhere).",
      "国际单位制的基本单位只有米、千克、秒（以及安培、开尔文、摩尔、坎德拉）。",
    ),
  },
  derived: {
    name: t("A derived unit of the SI", "国际单位制的导出单位"),
    not: t(
      "Derived units are built from base units by the defining equations, such as $1\\ \\mathrm{N} = 1\\ \\mathrm{kg \\cdot m/s^{2}}$.",
      "导出单位由基本单位按定义式推出，如 $1\\ \\mathrm{N} = 1\\ \\mathrm{kg \\cdot m/s^{2}}$。",
    ),
  },
  other: {
    name: t("Not a unit of the SI", "不是国际单位制中的单位"),
    not: t("Units such as the inch, calorie or horsepower belong to other systems.", "英寸、卡路里、马力等属于其他单位制。"),
  },
} as const;

const unitCases: readonly Case<keyof typeof unitCats>[] = [
  {
    q: t("The kilogram (kg)", "千克（kg）"),
    k: "base",
    reason: t("Mass is a base quantity: **a base unit**.", "质量是基本量：**基本单位**。"),
  },
  { q: t("The metre (m)", "米（m）"), k: "base", reason: t("Length is a base quantity: **a base unit**.", "长度是基本量：**基本单位**。") },
  { q: t("The second (s)", "秒（s）"), k: "base", reason: t("Time is a base quantity: **a base unit**.", "时间是基本量：**基本单位**。") },
  {
    q: t("The ampere (A)", "安培（A）"),
    k: "base",
    reason: t("Current is one of the seven base quantities: **a base unit**.", "电流是七个基本量之一：**基本单位**。"),
  },
  {
    q: t("The newton (N)", "牛顿（N）"),
    k: "derived",
    reason: t(
      "$1\\ \\mathrm{N} = 1\\ \\mathrm{kg \\cdot m/s^{2}}$ from $F = ma$: **a derived unit**.",
      "由 $F = ma$，$1\\ \\mathrm{N} = 1\\ \\mathrm{kg \\cdot m/s^{2}}$：**导出单位**。",
    ),
  },
  {
    q: t("The joule (J)", "焦耳（J）"),
    k: "derived",
    reason: t(
      "$1\\ \\mathrm{J} = 1\\ \\mathrm{N \\cdot m}$: **a derived unit**.",
      "$1\\ \\mathrm{J} = 1\\ \\mathrm{N \\cdot m}$：**导出单位**。",
    ),
  },
  {
    q: t("The pascal (Pa)", "帕斯卡（Pa）"),
    k: "derived",
    reason: t(
      "$1\\ \\mathrm{Pa} = 1\\ \\mathrm{N/m^{2}}$: **a derived unit**.",
      "$1\\ \\mathrm{Pa} = 1\\ \\mathrm{N/m^{2}}$：**导出单位**。",
    ),
  },
  {
    q: t("The metre per second squared ($\\mathrm{m/s^{2}}$)", "米每二次方秒（$\\mathrm{m/s^{2}}$）"),
    k: "derived",
    reason: t("Built from the metre and the second: **a derived unit**.", "由米和秒组成：**导出单位**。"),
  },
  {
    q: t("The horsepower (hp)", "马力（hp）"),
    k: "other",
    reason: t(
      "An old unit of power, about $735\\ \\mathrm{W}$: **not an SI unit**.",
      "旧的功率单位，约 $735\\ \\mathrm{W}$：**不是国际单位制单位**。",
    ),
  },
  {
    q: t("The calorie (cal)", "卡路里（cal）"),
    k: "other",
    reason: t(
      "An old unit of heat, about $4.2\\ \\mathrm{J}$: **not an SI unit**.",
      "旧的热量单位，约 $4.2\\ \\mathrm{J}$：**不是国际单位制单位**。",
    ),
  },
  {
    q: t("The inch (in)", "英寸（in）"),
    k: "other",
    reason: t(
      "An imperial unit of length, $2.54\\ \\mathrm{cm}$: **not an SI unit**.",
      "英制长度单位，$2.54\\ \\mathrm{cm}$：**不是国际单位制单位**。",
    ),
  },
  {
    q: t("The jin (斤), a market unit of mass", "斤（市制质量单位）"),
    k: "other",
    reason: t(
      "A traditional Chinese unit, $0.5\\ \\mathrm{kg}$: **not an SI unit**.",
      "中国传统单位，$0.5\\ \\mathrm{kg}$：**不是国际单位制单位**。",
    ),
  },
];

const unitKinds: KnowledgePointDef = {
  id: "base-and-derived-units",
  title: t("Base and derived units", "基本单位和导出单位"),
  explanation: t(
    `A **system of units** picks a few **base quantities** and gives them **base units**; every other unit is **derived** from them through the equations that define the quantities.

In the International System (SI), the base units of mechanics are the **metre**, **kilogram** and **second**. Then:

- $1\\ \\mathrm{N} = 1\\ \\mathrm{kg \\cdot m/s^{2}}$, from $F = ma$;
- $1\\ \\mathrm{J} = 1\\ \\mathrm{N \\cdot m}$, $1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$, $1\\ \\mathrm{Pa} = 1\\ \\mathrm{N/m^{2}}$.

> **Watch out.** The newton is **not** a base unit, though force is basic to mechanics; and the gram and the hour, though common, are not the SI's base units of mass and time.`,
    `**单位制**选定几个**基本量**并规定它们的**基本单位**，其余单位都由定义物理量的公式**导出**。

国际单位制（SI）中，力学的基本单位是**米**、**千克**、**秒**。于是：

- 由 $F = ma$，$1\\ \\mathrm{N} = 1\\ \\mathrm{kg \\cdot m/s^{2}}$；
- $1\\ \\mathrm{J} = 1\\ \\mathrm{N \\cdot m}$，$1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$，$1\\ \\mathrm{Pa} = 1\\ \\mathrm{N/m^{2}}$。

> **注意。** 牛顿**不是**基本单位，尽管力是力学的核心；克和小时虽然常用，也不是国际单位制中质量和时间的基本单位。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      unitCats,
      unitCases,
      t(
        "Mechanics has three SI base units: m, kg, s; units built from them are derived.",
        "力学中国际单位制的基本单位只有 m、kg、s，由它们组成的是导出单位。",
      ),
    ),
};

const inBase: readonly Situation[] = [
  {
    q: t("Express the newton in SI base units.", "用国际单位制基本单位表示牛顿。"),
    a: t("$\\mathrm{kg \\cdot m/s^{2}}$", "$\\mathrm{kg \\cdot m/s^{2}}$"),
    wrong: [
      {
        text: t("$\\mathrm{kg \\cdot m/s}$", "$\\mathrm{kg \\cdot m/s}$"),
        why: t("That is momentum's unit; force is mass times acceleration.", "那是动量的单位，力等于质量乘加速度。"),
      },
      { text: t("$\\mathrm{kg \\cdot m^{2}/s^{2}}$", "$\\mathrm{kg \\cdot m^{2}/s^{2}}$"), why: t("That is the joule.", "那是焦耳。") },
      { text: t("$\\mathrm{kg/s^{2}}$", "$\\mathrm{kg/s^{2}}$"), why: t("That is newtons per metre.", "那是牛每米。") },
    ],
    reason: t("$F = ma$: **$\\mathrm{kg \\cdot m/s^{2}}$**.", "$F = ma$：**$\\mathrm{kg \\cdot m/s^{2}}$**。"),
  },
  {
    q: t("Express the joule in SI base units.", "用国际单位制基本单位表示焦耳。"),
    a: t("$\\mathrm{kg \\cdot m^{2}/s^{2}}$", "$\\mathrm{kg \\cdot m^{2}/s^{2}}$"),
    wrong: [
      {
        text: t("$\\mathrm{kg \\cdot m/s^{2}}$", "$\\mathrm{kg \\cdot m/s^{2}}$"),
        why: t("That is the newton; multiply by a metre.", "那是牛顿，还要乘以米。"),
      },
      { text: t("$\\mathrm{kg \\cdot m^{2}/s^{3}}$", "$\\mathrm{kg \\cdot m^{2}/s^{3}}$"), why: t("That is the watt.", "那是瓦特。") },
      {
        text: t("$\\mathrm{kg \\cdot m^{2}/s}$", "$\\mathrm{kg \\cdot m^{2}/s}$"),
        why: t("$\\frac{1}{2}mv^{2}$ has $\\mathrm{s^{2}}$ below.", "$\\frac{1}{2}mv^{2}$ 的分母是 $\\mathrm{s^{2}}$。"),
      },
    ],
    reason: t("$W = Fs$: **$\\mathrm{kg \\cdot m^{2}/s^{2}}$**.", "$W = Fs$：**$\\mathrm{kg \\cdot m^{2}/s^{2}}$**。"),
  },
  {
    q: t("Express the watt in SI base units.", "用国际单位制基本单位表示瓦特。"),
    a: t("$\\mathrm{kg \\cdot m^{2}/s^{3}}$", "$\\mathrm{kg \\cdot m^{2}/s^{3}}$"),
    wrong: [
      {
        text: t("$\\mathrm{kg \\cdot m^{2}/s^{2}}$", "$\\mathrm{kg \\cdot m^{2}/s^{2}}$"),
        why: t("That is the joule; divide by a second.", "那是焦耳，还要除以秒。"),
      },
      {
        text: t("$\\mathrm{kg \\cdot m/s^{3}}$", "$\\mathrm{kg \\cdot m/s^{3}}$"),
        why: t("$P = Fv$ gives $\\mathrm{m^{2}}$ above.", "$P = Fv$，分子是 $\\mathrm{m^{2}}$。"),
      },
      { text: t("$\\mathrm{kg \\cdot m/s^{2}}$", "$\\mathrm{kg \\cdot m/s^{2}}$"), why: t("That is the newton.", "那是牛顿。") },
    ],
    reason: t(
      "$1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$: **$\\mathrm{kg \\cdot m^{2}/s^{3}}$**.",
      "$1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}$：**$\\mathrm{kg \\cdot m^{2}/s^{3}}$**。",
    ),
  },
  {
    q: t("Express the pascal in SI base units.", "用国际单位制基本单位表示帕斯卡。"),
    a: t("$\\mathrm{kg/(m \\cdot s^{2})}$", "$\\mathrm{kg/(m \\cdot s^{2})}$"),
    wrong: [
      {
        text: t("$\\mathrm{kg \\cdot m/s^{2}}$", "$\\mathrm{kg \\cdot m/s^{2}}$"),
        why: t("That is the newton; divide by $\\mathrm{m^{2}}$.", "那是牛顿，还要除以 $\\mathrm{m^{2}}$。"),
      },
      {
        text: t("$\\mathrm{kg \\cdot m^{3}/s^{2}}$", "$\\mathrm{kg \\cdot m^{3}/s^{2}}$"),
        why: t("Pressure divides by area; it does not multiply.", "压强要除以面积，不是乘。"),
      },
      { text: t("$\\mathrm{kg/m^{3}}$", "$\\mathrm{kg/m^{3}}$"), why: t("That is the unit of density.", "那是密度的单位。") },
    ],
    reason: t(
      "$\\frac{\\mathrm{N}}{\\mathrm{m^{2}}} = \\frac{\\mathrm{kg \\cdot m/s^{2}}}{\\mathrm{m^{2}}}$: **$\\mathrm{kg/(m \\cdot s^{2})}$**.",
      "$\\frac{\\mathrm{N}}{\\mathrm{m^{2}}} = \\frac{\\mathrm{kg \\cdot m/s^{2}}}{\\mathrm{m^{2}}}$：**$\\mathrm{kg/(m \\cdot s^{2})}$**。",
    ),
  },
  {
    q: t(
      "Express the unit of a spring constant, $\\mathrm{N/m}$, in SI base units.",
      "用国际单位制基本单位表示劲度系数的单位 $\\mathrm{N/m}$。",
    ),
    a: t("$\\mathrm{kg/s^{2}}$", "$\\mathrm{kg/s^{2}}$"),
    wrong: [
      {
        text: t("$\\mathrm{kg \\cdot m/s^{2}}$", "$\\mathrm{kg \\cdot m/s^{2}}$"),
        why: t("Divide the newton by a metre.", "牛顿还要除以米。"),
      },
      {
        text: t("$\\mathrm{kg/(m \\cdot s^{2})}$", "$\\mathrm{kg/(m \\cdot s^{2})}$"),
        why: t("That is newtons per square metre.", "那是牛每平方米。"),
      },
      {
        text: t("$\\mathrm{kg \\cdot m^{2}/s^{2}}$", "$\\mathrm{kg \\cdot m^{2}/s^{2}}$"),
        why: t("That is newton-metres.", "那是牛·米。"),
      },
    ],
    reason: t(
      "$\\frac{\\mathrm{kg \\cdot m/s^{2}}}{\\mathrm{m}}$: **$\\mathrm{kg/s^{2}}$**.",
      "$\\frac{\\mathrm{kg \\cdot m/s^{2}}}{\\mathrm{m}}$：**$\\mathrm{kg/s^{2}}$**。",
    ),
  },
  {
    q: t(
      "Express the unit of impulse, $\\mathrm{N \\cdot s}$, in SI base units.",
      "用国际单位制基本单位表示冲量的单位 $\\mathrm{N \\cdot s}$。",
    ),
    a: t("$\\mathrm{kg \\cdot m/s}$", "$\\mathrm{kg \\cdot m/s}$"),
    wrong: [
      {
        text: t("$\\mathrm{kg \\cdot m/s^{2}}$", "$\\mathrm{kg \\cdot m/s^{2}}$"),
        why: t("Multiply the newton by a second.", "牛顿还要乘以秒。"),
      },
      {
        text: t("$\\mathrm{kg \\cdot m \\cdot s}$", "$\\mathrm{kg \\cdot m \\cdot s}$"),
        why: t("One second cancels one of the two in the newton.", "一个秒与牛顿中的一个秒约去。"),
      },
      { text: t("$\\mathrm{kg \\cdot m^{2}/s}$", "$\\mathrm{kg \\cdot m^{2}/s}$"), why: t("There is only one metre.", "只有一个米。") },
    ],
    reason: t(
      "$\\mathrm{kg \\cdot m/s^{2}} \\times \\mathrm{s}$: **$\\mathrm{kg \\cdot m/s}$**, the unit of momentum.",
      "$\\mathrm{kg \\cdot m/s^{2}} \\times \\mathrm{s}$：**$\\mathrm{kg \\cdot m/s}$**，正是动量的单位。",
    ),
  },
  {
    q: t(
      "Express the unit of the gravitational constant $G$, $\\mathrm{N \\cdot m^{2}/kg^{2}}$, in SI base units.",
      "用国际单位制基本单位表示引力常量 $G$ 的单位 $\\mathrm{N \\cdot m^{2}/kg^{2}}$。",
    ),
    a: t("$\\mathrm{m^{3}/(kg \\cdot s^{2})}$", "$\\mathrm{m^{3}/(kg \\cdot s^{2})}$"),
    wrong: [
      {
        text: t("$\\mathrm{m^{2}/(kg \\cdot s^{2})}$", "$\\mathrm{m^{2}/(kg \\cdot s^{2})}$"),
        why: t("The newton brings another metre.", "牛顿里还有一个米。"),
      },
      {
        text: t("$\\mathrm{kg \\cdot m^{3}/s^{2}}$", "$\\mathrm{kg \\cdot m^{3}/s^{2}}$"),
        why: t("One kilogram from the newton cancels, leaving one below.", "牛顿中的千克约去一个，分母还剩一个。"),
      },
      { text: t("$\\mathrm{m^{3}/s^{2}}$", "$\\mathrm{m^{3}/s^{2}}$"), why: t("A kilogram is left below.", "分母还剩一个千克。") },
    ],
    reason: t(
      "$\\frac{\\mathrm{kg \\cdot m/s^{2} \\cdot m^{2}}}{\\mathrm{kg^{2}}}$: **$\\mathrm{m^{3}/(kg \\cdot s^{2})}$**.",
      "$\\frac{\\mathrm{kg \\cdot m/s^{2} \\cdot m^{2}}}{\\mathrm{kg^{2}}}$：**$\\mathrm{m^{3}/(kg \\cdot s^{2})}$**。",
    ),
  },
  {
    q: t("What is the unit of a coefficient of friction $\\mu = \\frac{f}{N}$?", "动摩擦因数 $\\mu = \\frac{f}{N}$ 的单位是什么？"),
    a: t("It has no unit", "没有单位"),
    wrong: [
      { text: t("$\\mathrm{N}$", "$\\mathrm{N}$"), why: t("Newtons divided by newtons cancel.", "牛除以牛，单位约去。") },
      {
        text: t("$\\mathrm{N/m}$", "$\\mathrm{N/m}$"),
        why: t("Both forces are in newtons; no metre appears.", "两个力都用牛，不出现米。"),
      },
      { text: t("$\\mathrm{kg}$", "$\\mathrm{kg}$"), why: t("It is a ratio of two forces.", "它是两个力之比。") },
    ],
    reason: t("A force over a force: **no unit**.", "力除以力：**没有单位**。"),
  },
  {
    q: t(
      "Express the unit of work per kilogram, $\\mathrm{J/kg}$, in SI base units.",
      "用国际单位制基本单位表示每千克的功 $\\mathrm{J/kg}$ 的单位。",
    ),
    a: t("$\\mathrm{m^{2}/s^{2}}$", "$\\mathrm{m^{2}/s^{2}}$"),
    wrong: [
      { text: t("$\\mathrm{m/s^{2}}$", "$\\mathrm{m/s^{2}}$"), why: t("The joule has $\\mathrm{m^{2}}$.", "焦耳中有 $\\mathrm{m^{2}}$。") },
      {
        text: t("$\\mathrm{kg \\cdot m^{2}/s^{2}}$", "$\\mathrm{kg \\cdot m^{2}/s^{2}}$"),
        why: t("Dividing by kilograms removes the kilogram.", "除以千克后千克约去。"),
      },
      { text: t("$\\mathrm{m/s}$", "$\\mathrm{m/s}$"), why: t("It is the square of a speed.", "它是速度的平方。") },
    ],
    reason: t(
      "$\\frac{\\mathrm{kg \\cdot m^{2}/s^{2}}}{\\mathrm{kg}}$: **$\\mathrm{m^{2}/s^{2}}$**, a speed squared.",
      "$\\frac{\\mathrm{kg \\cdot m^{2}/s^{2}}}{\\mathrm{kg}}$：**$\\mathrm{m^{2}/s^{2}}$**，速度的平方。",
    ),
  },
  {
    q: t(
      "Express the unit of angular velocity, $\\mathrm{rad/s}$, in SI base units.",
      "用国际单位制基本单位表示角速度的单位 $\\mathrm{rad/s}$。",
    ),
    a: t("$\\mathrm{s^{-1}}$", "$\\mathrm{s^{-1}}$"),
    wrong: [
      {
        text: t("$\\mathrm{m/s}$", "$\\mathrm{m/s}$"),
        why: t("A radian is a ratio of two lengths, with no unit.", "弧度是两个长度之比，没有单位。"),
      },
      { text: t("$\\mathrm{s}$", "$\\mathrm{s}$"), why: t("It is per second.", "它是每秒。") },
      { text: t("$\\mathrm{m/s^{2}}$", "$\\mathrm{m/s^{2}}$"), why: t("That is an acceleration.", "那是加速度的单位。") },
    ],
    reason: t("An angle has no unit: **$\\mathrm{s^{-1}}$**.", "角度没有单位：**$\\mathrm{s^{-1}}$**。"),
  },
  {
    q: t("Express the unit of momentum in SI base units.", "用国际单位制基本单位表示动量的单位。"),
    a: t("$\\mathrm{kg \\cdot m/s}$", "$\\mathrm{kg \\cdot m/s}$"),
    wrong: [
      { text: t("$\\mathrm{kg \\cdot m/s^{2}}$", "$\\mathrm{kg \\cdot m/s^{2}}$"), why: t("That is force.", "那是力的单位。") },
      { text: t("$\\mathrm{kg \\cdot m^{2}/s^{2}}$", "$\\mathrm{kg \\cdot m^{2}/s^{2}}$"), why: t("That is energy.", "那是能量的单位。") },
      { text: t("$\\mathrm{kg/s}$", "$\\mathrm{kg/s}$"), why: t("Momentum is mass times velocity.", "动量是质量乘速度。") },
    ],
    reason: t("$p = mv$: **$\\mathrm{kg \\cdot m/s}$**.", "$p = mv$：**$\\mathrm{kg \\cdot m/s}$**。"),
  },
  {
    q: t(
      "Express the unit of $\\frac{GM}{r^{2}}$, with $G$ in $\\mathrm{N \\cdot m^{2}/kg^{2}}$, $M$ in kg and $r$ in m, in SI base units.",
      "$G$ 用 $\\mathrm{N \\cdot m^{2}/kg^{2}}$、$M$ 用 kg、$r$ 用 m 时，$\\frac{GM}{r^{2}}$ 的单位用基本单位表示是什么？",
    ),
    a: t("$\\mathrm{m/s^{2}}$", "$\\mathrm{m/s^{2}}$"),
    wrong: [
      {
        text: t("$\\mathrm{N}$", "$\\mathrm{N}$"),
        why: t("Only one mass is present, so it is a field strength, not a force.", "只有一个质量，它是引力场强度，不是力。"),
      },
      { text: t("$\\mathrm{m^{2}/s^{2}}$", "$\\mathrm{m^{2}/s^{2}}$"), why: t("Two metres cancel with $r^{2}$.", "$r^{2}$ 约去两个米。") },
      { text: t("$\\mathrm{kg \\cdot m/s^{2}}$", "$\\mathrm{kg \\cdot m/s^{2}}$"), why: t("The kilograms cancel.", "千克约去了。") },
    ],
    reason: t(
      "$\\frac{\\mathrm{m^{3}/(kg \\cdot s^{2}) \\cdot kg}}{\\mathrm{m^{2}}}$: **$\\mathrm{m/s^{2}}$**, an acceleration, as $g$ should be.",
      "$\\frac{\\mathrm{m^{3}/(kg \\cdot s^{2}) \\cdot kg}}{\\mathrm{m^{2}}}$：**$\\mathrm{m/s^{2}}$**，是加速度，正如 $g$ 应有的单位。",
    ),
  },
];

const unitsInBase: KnowledgePointDef = {
  id: "units-in-base-units",
  title: t("Derived units in base units", "用基本单位表示导出单位"),
  explanation: t(
    `Any derived unit can be written in base units by following its defining equation:

| Quantity | Equation | Unit |
| :--- | :--- | :--- |
| force | $F = ma$ | $\\mathrm{N} = \\mathrm{kg \\cdot m/s^{2}}$ |
| work, energy | $W = Fs$ | $\\mathrm{J} = \\mathrm{kg \\cdot m^{2}/s^{2}}$ |
| power | $P = \\frac{W}{t}$ | $\\mathrm{W} = \\mathrm{kg \\cdot m^{2}/s^{3}}$ |
| pressure | $p = \\frac{F}{S}$ | $\\mathrm{Pa} = \\mathrm{kg/(m \\cdot s^{2})}$ |

A ratio of two quantities of the same kind, such as $\\mu$, has no unit.

> **Watch out.** Replace each derived unit completely, then cancel: $\\mathrm{N \\cdot s} = \\mathrm{kg \\cdot m/s^{2} \\cdot s} = \\mathrm{kg \\cdot m/s}$.`,
    `任何导出单位都可以按定义式写成基本单位：

| 物理量 | 公式 | 单位 |
| :--- | :--- | :--- |
| 力 | $F = ma$ | $\\mathrm{N} = \\mathrm{kg \\cdot m/s^{2}}$ |
| 功、能 | $W = Fs$ | $\\mathrm{J} = \\mathrm{kg \\cdot m^{2}/s^{2}}$ |
| 功率 | $P = \\frac{W}{t}$ | $\\mathrm{W} = \\mathrm{kg \\cdot m^{2}/s^{3}}$ |
| 压强 | $p = \\frac{F}{S}$ | $\\mathrm{Pa} = \\mathrm{kg/(m \\cdot s^{2})}$ |

同类物理量之比（如 $\\mu$）没有单位。

> **注意。** 先把每个导出单位完全替换成基本单位，再约分：$\\mathrm{N \\cdot s} = \\mathrm{kg \\cdot m/s^{2} \\cdot s} = \\mathrm{kg \\cdot m/s}$。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      inBase,
      t("Write each unit from its defining equation in kg, m and s, then cancel.", "按定义式把每个单位写成 kg、m、s，再约分。"),
    ),
};

const formulaChecks: readonly Situation[] = [
  {
    q: t(
      "A student writes the speed of a body after falling from rest through $h$ as $v = 2gh$. Check it by units.",
      "某同学写出物体从静止下落高度 $h$ 后的速度为 $v = 2gh$。用单位检验它。",
    ),
    a: t("It must be wrong: $2gh$ has the unit $\\mathrm{m^{2}/s^{2}}$", "一定错误：$2gh$ 的单位是 $\\mathrm{m^{2}/s^{2}}$"),
    wrong: [
      {
        text: t("It may be right: the units agree", "可能正确：单位相符"),
        why: t(
          "$\\mathrm{m/s^{2} \\cdot m} = \\mathrm{m^{2}/s^{2}}$, not $\\mathrm{m/s}$.",
          "$\\mathrm{m/s^{2} \\cdot m} = \\mathrm{m^{2}/s^{2}}$，不是 $\\mathrm{m/s}$。",
        ),
      },
      {
        text: t("It must be wrong: $2gh$ has the unit $\\mathrm{m/s^{3}}$", "一定错误：$2gh$ 的单位是 $\\mathrm{m/s^{3}}$"),
        why: t("$g$ times $h$ gives $\\mathrm{m^{2}/s^{2}}$.", "$g$ 乘 $h$ 得 $\\mathrm{m^{2}/s^{2}}$。"),
      },
      { text: t("Units cannot test it", "单位无法检验"), why: t("A mismatch of units proves it wrong.", "单位不符就能证明它错误。") },
    ],
    reason: t(
      "$\\mathrm{m^{2}/s^{2}} \\ne \\mathrm{m/s}$: **it must be wrong** (the right form is $v = \\sqrt{2gh}$).",
      "$\\mathrm{m^{2}/s^{2}} \\ne \\mathrm{m/s}$：**一定错误**（正确的是 $v = \\sqrt{2gh}$）。",
    ),
  },
  {
    q: t(
      "A student writes the time to fall from rest through $h$ as $t = \\sqrt{\\frac{2h}{g}}$. Check it by units.",
      "某同学写出从静止下落高度 $h$ 所用时间为 $t = \\sqrt{\\frac{2h}{g}}$。用单位检验它。",
    ),
    a: t("It may be right: the unit is $\\mathrm{s}$", "可能正确：单位是 $\\mathrm{s}$"),
    wrong: [
      {
        text: t("It must be wrong: the unit is $\\mathrm{s^{2}}$", "一定错误：单位是 $\\mathrm{s^{2}}$"),
        why: t("The square root turns $\\mathrm{s^{2}}$ into $\\mathrm{s}$.", "开方后 $\\mathrm{s^{2}}$ 变为 $\\mathrm{s}$。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{m}$", "一定错误：单位是 $\\mathrm{m}$"),
        why: t(
          "$\\frac{\\mathrm{m}}{\\mathrm{m/s^{2}}} = \\mathrm{s^{2}}$; the metres cancel.",
          "$\\frac{\\mathrm{m}}{\\mathrm{m/s^{2}}} = \\mathrm{s^{2}}$，米约去。",
        ),
      },
      {
        text: t("It must be right because the units agree", "单位相符所以一定正确"),
        why: t(
          "Agreeing units cannot prove a formula right; a factor like 2 could be wrong.",
          "单位相符不能证明公式正确，像 2 这样的系数可能错。",
        ),
      },
    ],
    reason: t(
      "$\\sqrt{\\mathrm{m}/(\\mathrm{m/s^{2}})} = \\mathrm{s}$: **it may be right**.",
      "$\\sqrt{\\mathrm{m}/(\\mathrm{m/s^{2}})} = \\mathrm{s}$：**可能正确**。",
    ),
  },
  {
    q: t(
      "A student writes the period of a pendulum as $T = 2\\pi\\sqrt{\\frac{g}{L}}$. Check it by units.",
      "某同学写出单摆的周期为 $T = 2\\pi\\sqrt{\\frac{g}{L}}$。用单位检验它。",
    ),
    a: t("It must be wrong: the unit is $\\mathrm{s^{-1}}$", "一定错误：单位是 $\\mathrm{s^{-1}}$"),
    wrong: [
      {
        text: t("It may be right: the unit is $\\mathrm{s}$", "可能正确：单位是 $\\mathrm{s}$"),
        why: t(
          "$\\sqrt{\\frac{\\mathrm{m/s^{2}}}{\\mathrm{m}}} = \\mathrm{s^{-1}}$, upside down.",
          "$\\sqrt{\\frac{\\mathrm{m/s^{2}}}{\\mathrm{m}}} = \\mathrm{s^{-1}}$，颠倒了。",
        ),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{m}$", "一定错误：单位是 $\\mathrm{m}$"),
        why: t("The metres cancel.", "米约去了。"),
      },
      {
        text: t("Units cannot test it, because of the $2\\pi$", "因为有 $2\\pi$，单位无法检验"),
        why: t("$2\\pi$ has no unit; the rest can still be tested.", "$2\\pi$ 没有单位，其余部分仍能检验。"),
      },
    ],
    reason: t(
      "The ratio is upside down: **it must be wrong** ($T = 2\\pi\\sqrt{\\frac{L}{g}}$).",
      "比值颠倒了：**一定错误**（应为 $T = 2\\pi\\sqrt{\\frac{L}{g}}$）。",
    ),
  },
  {
    q: t(
      "A student writes a projectile's greatest range as $x = \\frac{v^{2}}{g}$. Check it by units.",
      "某同学写出抛体的最大射程为 $x = \\frac{v^{2}}{g}$。用单位检验它。",
    ),
    a: t("It may be right: the unit is $\\mathrm{m}$", "可能正确：单位是 $\\mathrm{m}$"),
    wrong: [
      {
        text: t("It must be wrong: the unit is $\\mathrm{m/s}$", "一定错误：单位是 $\\mathrm{m/s}$"),
        why: t(
          "$\\frac{\\mathrm{m^{2}/s^{2}}}{\\mathrm{m/s^{2}}} = \\mathrm{m}$.",
          "$\\frac{\\mathrm{m^{2}/s^{2}}}{\\mathrm{m/s^{2}}} = \\mathrm{m}$。",
        ),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{s}$", "一定错误：单位是 $\\mathrm{s}$"),
        why: t("The seconds cancel.", "秒约去了。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{m^{2}}$", "一定错误：单位是 $\\mathrm{m^{2}}$"),
        why: t("One metre cancels with $g$.", "一个米与 $g$ 中的米约去。"),
      },
    ],
    reason: t(
      "$\\frac{\\mathrm{m^{2}/s^{2}}}{\\mathrm{m/s^{2}}} = \\mathrm{m}$: **it may be right**.",
      "$\\frac{\\mathrm{m^{2}/s^{2}}}{\\mathrm{m/s^{2}}} = \\mathrm{m}$：**可能正确**。",
    ),
  },
  {
    q: t(
      "A student writes the centripetal force as $F = \\frac{mv}{r}$. Check it by units.",
      "某同学写出向心力为 $F = \\frac{mv}{r}$。用单位检验它。",
    ),
    a: t("It must be wrong: the unit is $\\mathrm{kg/s}$", "一定错误：单位是 $\\mathrm{kg/s}$"),
    wrong: [
      {
        text: t("It may be right: the unit is $\\mathrm{N}$", "可能正确：单位是 $\\mathrm{N}$"),
        why: t(
          "$\\frac{\\mathrm{kg \\cdot m/s}}{\\mathrm{m}} = \\mathrm{kg/s}$, not $\\mathrm{kg \\cdot m/s^{2}}$.",
          "$\\frac{\\mathrm{kg \\cdot m/s}}{\\mathrm{m}} = \\mathrm{kg/s}$，不是 $\\mathrm{kg \\cdot m/s^{2}}$。",
        ),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{J}$", "一定错误：单位是 $\\mathrm{J}$"),
        why: t("There is no $\\mathrm{m^{2}}$ above.", "分子没有 $\\mathrm{m^{2}}$。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{kg \\cdot m}$", "一定错误：单位是 $\\mathrm{kg \\cdot m}$"),
        why: t("The metre of $v$ cancels with $r$.", "$v$ 中的米与 $r$ 约去。"),
      },
    ],
    reason: t(
      "$\\mathrm{kg/s} \\ne \\mathrm{N}$: **it must be wrong** ($F = \\frac{mv^{2}}{r}$).",
      "$\\mathrm{kg/s} \\ne \\mathrm{N}$：**一定错误**（应为 $F = \\frac{mv^{2}}{r}$）。",
    ),
  },
  {
    q: t(
      "A student writes kinetic energy as $E = \\frac{1}{2}mv^{2}$. Check it by units.",
      "某同学写出动能为 $E = \\frac{1}{2}mv^{2}$。用单位检验它。",
    ),
    a: t("It may be right: the unit is $\\mathrm{J}$", "可能正确：单位是 $\\mathrm{J}$"),
    wrong: [
      {
        text: t("It must be wrong: the unit is $\\mathrm{N}$", "一定错误：单位是 $\\mathrm{N}$"),
        why: t("$\\mathrm{kg \\cdot m^{2}/s^{2}}$ is the joule.", "$\\mathrm{kg \\cdot m^{2}/s^{2}}$ 是焦耳。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{W}$", "一定错误：单位是 $\\mathrm{W}$"),
        why: t("The watt has $\\mathrm{s^{3}}$ below.", "瓦特的分母是 $\\mathrm{s^{3}}$。"),
      },
      {
        text: t("It must be wrong because of the $\\frac{1}{2}$", "因为有 $\\frac{1}{2}$ 所以一定错误"),
        why: t("A pure number does not change the unit.", "纯数不改变单位。"),
      },
    ],
    reason: t(
      "$\\mathrm{kg \\cdot m^{2}/s^{2}} = \\mathrm{J}$: **it may be right**.",
      "$\\mathrm{kg \\cdot m^{2}/s^{2}} = \\mathrm{J}$：**可能正确**。",
    ),
  },
  {
    q: t(
      "A student writes the height reached by a body thrown up at $v$ as $h = \\frac{v}{2g}$. Check it by units.",
      "某同学写出以 $v$ 竖直上抛的物体上升的高度为 $h = \\frac{v}{2g}$。用单位检验它。",
    ),
    a: t("It must be wrong: the unit is $\\mathrm{s}$", "一定错误：单位是 $\\mathrm{s}$"),
    wrong: [
      {
        text: t("It may be right: the unit is $\\mathrm{m}$", "可能正确：单位是 $\\mathrm{m}$"),
        why: t("$\\frac{\\mathrm{m/s}}{\\mathrm{m/s^{2}}} = \\mathrm{s}$.", "$\\frac{\\mathrm{m/s}}{\\mathrm{m/s^{2}}} = \\mathrm{s}$。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{m^{2}}$", "一定错误：单位是 $\\mathrm{m^{2}}$"),
        why: t("The metres cancel.", "米约去了。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{m/s}$", "一定错误：单位是 $\\mathrm{m/s}$"),
        why: t("Dividing by $g$ leaves seconds.", "除以 $g$ 剩下秒。"),
      },
    ],
    reason: t(
      "$\\frac{\\mathrm{m/s}}{\\mathrm{m/s^{2}}} = \\mathrm{s}$: **it must be wrong** ($h = \\frac{v^{2}}{2g}$).",
      "$\\frac{\\mathrm{m/s}}{\\mathrm{m/s^{2}}} = \\mathrm{s}$：**一定错误**（应为 $h = \\frac{v^{2}}{2g}$）。",
    ),
  },
  {
    q: t("A student writes the power of a force as $P = Fv$. Check it by units.", "某同学写出力的功率为 $P = Fv$。用单位检验它。"),
    a: t("It may be right: the unit is $\\mathrm{W}$", "可能正确：单位是 $\\mathrm{W}$"),
    wrong: [
      {
        text: t("It must be wrong: the unit is $\\mathrm{J}$", "一定错误：单位是 $\\mathrm{J}$"),
        why: t("$\\mathrm{N \\cdot m/s} = \\mathrm{J/s}$.", "$\\mathrm{N \\cdot m/s} = \\mathrm{J/s}$。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{N \\cdot s}$", "一定错误：单位是 $\\mathrm{N \\cdot s}$"),
        why: t("Speed has seconds below.", "速度的秒在分母上。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{Pa}$", "一定错误：单位是 $\\mathrm{Pa}$"),
        why: t("No area appears.", "没有面积。"),
      },
    ],
    reason: t(
      "$\\mathrm{N \\cdot m/s} = \\mathrm{J/s} = \\mathrm{W}$: **it may be right**.",
      "$\\mathrm{N \\cdot m/s} = \\mathrm{J/s} = \\mathrm{W}$：**可能正确**。",
    ),
  },
  {
    q: t(
      "A student writes a satellite's orbital speed as $v = \\sqrt{\\frac{GM}{r}}$. Check it by units.",
      "某同学写出卫星的环绕速度为 $v = \\sqrt{\\frac{GM}{r}}$。用单位检验它。",
    ),
    a: t("It may be right: the unit is $\\mathrm{m/s}$", "可能正确：单位是 $\\mathrm{m/s}$"),
    wrong: [
      {
        text: t("It must be wrong: the unit is $\\mathrm{m^{2}/s^{2}}$", "一定错误：单位是 $\\mathrm{m^{2}/s^{2}}$"),
        why: t("That is before the square root.", "那是开方之前的单位。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{m/s^{2}}$", "一定错误：单位是 $\\mathrm{m/s^{2}}$"),
        why: t(
          "$\\frac{GM}{r}$ has one metre less below than $\\frac{GM}{r^{2}}$.",
          "$\\frac{GM}{r}$ 比 $\\frac{GM}{r^{2}}$ 分母少一个米。",
        ),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{kg}$", "一定错误：单位是 $\\mathrm{kg}$"),
        why: t("The kilograms cancel.", "千克约去了。"),
      },
    ],
    reason: t(
      "$\\sqrt{\\mathrm{m^{3}/(kg\\,s^{2}) \\cdot kg/m}} = \\mathrm{m/s}$: **it may be right**.",
      "$\\sqrt{\\mathrm{m^{3}/(kg\\,s^{2}) \\cdot kg/m}} = \\mathrm{m/s}$：**可能正确**。",
    ),
  },
  {
    q: t(
      "A student writes the work done by a force as $W = \\frac{F}{s}$. Check it by units.",
      "某同学写出力做的功为 $W = \\frac{F}{s}$。用单位检验它。",
    ),
    a: t("It must be wrong: the unit is $\\mathrm{N/m}$", "一定错误：单位是 $\\mathrm{N/m}$"),
    wrong: [
      {
        text: t("It may be right: the unit is $\\mathrm{J}$", "可能正确：单位是 $\\mathrm{J}$"),
        why: t("A joule is a newton **times** a metre.", "焦耳是牛**乘**米。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{W}$", "一定错误：单位是 $\\mathrm{W}$"),
        why: t("No second appears from the division.", "相除不出现秒。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{N}$", "一定错误：单位是 $\\mathrm{N}$"),
        why: t("The metre is still below.", "分母还有米。"),
      },
    ],
    reason: t(
      "$\\mathrm{N/m} \\ne \\mathrm{J}$: **it must be wrong** ($W = Fs$).",
      "$\\mathrm{N/m} \\ne \\mathrm{J}$：**一定错误**（应为 $W = Fs$）。",
    ),
  },
  {
    q: t(
      "A student writes the period of a mass on a spring as $T = 2\\pi\\sqrt{\\frac{m}{k}}$. Check it by units.",
      "某同学写出弹簧振子的周期为 $T = 2\\pi\\sqrt{\\frac{m}{k}}$。用单位检验它。",
    ),
    a: t("It may be right: the unit is $\\mathrm{s}$", "可能正确：单位是 $\\mathrm{s}$"),
    wrong: [
      {
        text: t("It must be wrong: the unit is $\\mathrm{s^{-1}}$", "一定错误：单位是 $\\mathrm{s^{-1}}$"),
        why: t(
          "$\\frac{\\mathrm{kg}}{\\mathrm{kg/s^{2}}} = \\mathrm{s^{2}}$, whose root is $\\mathrm{s}$.",
          "$\\frac{\\mathrm{kg}}{\\mathrm{kg/s^{2}}} = \\mathrm{s^{2}}$，开方得 $\\mathrm{s}$。",
        ),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{m}$", "一定错误：单位是 $\\mathrm{m}$"),
        why: t(
          "$k$ in $\\mathrm{N/m}$ is $\\mathrm{kg/s^{2}}$, with no metre.",
          "$k$ 的单位 $\\mathrm{N/m} = \\mathrm{kg/s^{2}}$，没有米。",
        ),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{kg}$", "一定错误：单位是 $\\mathrm{kg}$"),
        why: t("The kilograms cancel.", "千克约去了。"),
      },
    ],
    reason: t(
      "$\\sqrt{\\frac{\\mathrm{kg}}{\\mathrm{kg/s^{2}}}} = \\mathrm{s}$: **it may be right**.",
      "$\\sqrt{\\frac{\\mathrm{kg}}{\\mathrm{kg/s^{2}}}} = \\mathrm{s}$：**可能正确**。",
    ),
  },
  {
    q: t(
      "A student writes pressure as $p = FS$, force times area. Check it by units.",
      "某同学写出压强为 $p = FS$（力乘面积）。用单位检验它。",
    ),
    a: t("It must be wrong: the unit is $\\mathrm{N \\cdot m^{2}}$", "一定错误：单位是 $\\mathrm{N \\cdot m^{2}}$"),
    wrong: [
      {
        text: t("It may be right: the unit is $\\mathrm{Pa}$", "可能正确：单位是 $\\mathrm{Pa}$"),
        why: t("A pascal is a newton **per** square metre.", "帕斯卡是牛**每**平方米。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{J}$", "一定错误：单位是 $\\mathrm{J}$"),
        why: t("A joule is $\\mathrm{N \\cdot m}$, with one metre.", "焦耳是 $\\mathrm{N \\cdot m}$，只有一个米。"),
      },
      {
        text: t("It must be wrong: the unit is $\\mathrm{N/m^{2}}$", "一定错误：单位是 $\\mathrm{N/m^{2}}$"),
        why: t("Multiplying puts $\\mathrm{m^{2}}$ above, not below.", "相乘时 $\\mathrm{m^{2}}$ 在分子上。"),
      },
    ],
    reason: t(
      "$\\mathrm{N \\cdot m^{2}} \\ne \\mathrm{Pa}$: **it must be wrong** ($p = \\frac{F}{S}$).",
      "$\\mathrm{N \\cdot m^{2}} \\ne \\mathrm{Pa}$：**一定错误**（应为 $p = \\frac{F}{S}$）。",
    ),
  },
];

const unitCheck: KnowledgePointDef = {
  id: "checking-a-formula-by-units",
  title: t("Checking a formula by units", "用单位检验公式"),
  explanation: t(
    `Both sides of a correct equation have the same unit. So working out the unit of an expression is a quick test:

- if the units **disagree**, the formula is **certainly wrong**;
- if they **agree**, it **may** be right; a wrong number such as a missing $2$ or $\\frac{1}{2}$ cannot be caught this way.

Write every quantity in base units: $g$ in $\\mathrm{m/s^{2}}$, $k$ in $\\mathrm{kg/s^{2}}$, $G$ in $\\mathrm{m^{3}/(kg \\cdot s^{2})}$.

> **Watch out.** Pure numbers like $2$, $\\pi$ and $\\frac{1}{2}$ have no unit: they neither spoil nor rescue a formula's units.`,
    `正确的等式两边单位相同。所以算出一个式子的单位，就能快速检验它：

- 若单位**不符**，公式**一定错误**；
- 若单位**相符**，公式**可能**正确；漏掉 $2$ 或 $\\frac{1}{2}$ 这类数字错误用这种方法发现不了。

把每个量都写成基本单位：$g$ 为 $\\mathrm{m/s^{2}}$，$k$ 为 $\\mathrm{kg/s^{2}}$，$G$ 为 $\\mathrm{m^{3}/(kg \\cdot s^{2})}$。

> **注意。** $2$、$\\pi$、$\\frac{1}{2}$ 这样的纯数没有单位，既不会破坏也不会挽救公式的单位。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      formulaChecks,
      t(
        "Work out the unit of the right-hand side in base units and compare it with the quantity's unit.",
        "把右边化成基本单位，与所求量的单位比较。",
      ),
    ),
};

/** unitsInMechanics teaches the SI as a system: base and derived units, derived units in base units, and checking formulas by units. */
export const unitsInMechanics: TopicDef = {
  id: "units-in-mechanics",
  title: t("The System of Units in Mechanics", "力学单位制"),
  summary: t(
    "Tell base units from derived units and from units outside the SI, write derived units in kg, m and s, and check formulas by their units.",
    "区分基本单位、导出单位和非国际单位制单位，用 kg、m、s 表示导出单位，用单位检验公式。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-second-law"],
  encompasses: [],
  intro: t(
    `Why is the newton the unit it is? Because Newton's second law, $F = ma$, defines it: one newton gives one kilogram an acceleration of one metre per second squared.

The International System picks just a few base units, the metre, kilogram and second for mechanics, and builds every other unit from them through the defining equations. That is what makes it a **system**.

It also gives a free check on our algebra: an equation whose two sides have different units cannot be right.`,
    `牛顿这个单位为什么是这样规定的？因为牛顿第二定律 $F = ma$ 定义了它：使 1 千克的物体产生 1 米每二次方秒加速度的力就是 1 牛。

国际单位制只选定几个基本单位（力学中是米、千克、秒），其余单位都由定义式从它们导出。正因如此，它才称为**单位制**。

它还能免费检验我们的推导：两边单位不同的等式一定是错的。`,
  ),
  knowledgePoints: [unitKinds, unitsInBase, unitCheck],
};

// Velocities at the ends of a rope or rod

/** boatPulls are the speed the rope is pulled in, in m/s, and the rope's angle with the water in degrees. */
const boatPulls = [
  [3, 37],
  [4, 53],
  [2, 60],
  ["1.2", 37],
  [6, 53],
  [1, 60],
  ["2.4", 37],
  [3, 53],
  ["1.5", 60],
  [8, 37],
  ["0.9", 53],
  [5, 60],
] as const;

const boatPulled: KnowledgePointDef = {
  id: "boat-pulled-in-by-a-rope",
  title: t("A boat pulled in by a rope", "绳子拉船靠岸"),
  explanation: t(
    `Someone on a high bank pulls in a rope tied to a boat. The boat moves **horizontally**: that is its actual velocity $v$, the one to resolve. Split $v$ into two parts:

- along the rope, $v\\cos\\theta$, which is how fast the rope shortens;
- perpendicular to the rope, which only turns the rope.

So the rope's speed $u = v\\cos\\theta$, and the boat's speed is

$$v = \\frac{u}{\\cos\\theta}.$$

> **Watch out.** Resolve the **actual** motion, the boat's, not the rope's. The boat moves faster than the rope is pulled in, not slower.`,
    `人站在高岸上收绳，把系在绳上的小船拉向岸边。船沿**水平**方向运动，这是它的实际速度 $v$，也就是要分解的速度。把 $v$ 分解为两个分量：

- 沿绳方向的 $v\\cos\\theta$，即绳子缩短的快慢；
- 垂直于绳的分量，只使绳子转动。

所以收绳速度 $u = v\\cos\\theta$，船速为

$$v = \\frac{u}{\\cos\\theta}.$$

> **注意。** 要分解的是物体的**实际**运动（船的速度），不是绳的速度。船比收绳快，不是更慢。`,
  ),
  generate(rng) {
    const [un, deg] = rng.cycle(boatPulls);
    const u = n(un);
    const A = angle(deg);
    const v = u.div(A.cos);
    return quantityProblem({
      prompt: t(
        `A person on a high bank pulls in a rope at $${qty(u, "m/s")}$. At the moment the rope makes $${deg}^{\\circ}$ with the water, how fast is the boat tied to it moving?${A.noteEn}`,
        `人站在高岸上以 $${qty(u, "m/s")}$ 的速度收绳。当绳与水面成 $${deg}^{\\circ}$ 角时，系在绳上的小船速度多大？${A.noteZh}`,
      ),
      answer: v,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        {
          value: u.mul(A.cos),
          why: t(
            "Resolve the boat's actual, horizontal velocity: its part along the rope is the rope's speed, so $v = \\frac{u}{\\cos\\theta}$.",
            "要分解船的实际（水平）速度：它沿绳的分量等于收绳速度，所以 $v = \\frac{u}{\\cos\\theta}$。",
          ),
        },
        { value: u, why: t("The boat moves horizontally, not along the slanting rope.", "船沿水平方向运动，不是沿倾斜的绳。") },
      ],
      solution: withCheck(
        t(
          `The boat's velocity $v$ is horizontal. Its part along the rope equals the rope's speed: $v\\cos ${deg}^{\\circ} = ${show(u)}$, so $v = \\frac{${show(u)}}{${show(A.cos, 3)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$.`,
          `船速 $v$ 沿水平方向，它沿绳的分量等于收绳速度：$v\\cos ${deg}^{\\circ} = ${show(u)}$，所以 $v = \\frac{${show(u)}}{${show(A.cos, 3)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$。`,
        ),
        t(
          `$v > u$, as it must be: only part of the boat's motion shortens the rope. ✓`,
          `$v > u$，理应如此：船的运动只有一部分使绳缩短。✓`,
        ),
      ),
    });
  },
};

/** carPulls are a car's speed in m/s and the rope's angle with the horizontal at the car in degrees. */
const carPulls = [
  [5, 37],
  [10, 53],
  [4, 60],
  [6, 37],
  [8, 53],
  [12, 60],
  [15, 37],
  [3, 53],
  [9, 60],
  [2, 37],
  [7, 53],
  [6, 60],
] as const;

const loadRaised: KnowledgePointDef = {
  id: "load-raised-by-a-moving-car",
  title: t("A load raised by a moving car", "汽车通过绳子提升重物"),
  explanation: t(
    `A car drives away along level ground, pulling a rope that runs up over a pulley and down to a load. The car's horizontal velocity $v$ is the actual motion at that end. Its part along the rope is how fast the rope runs over the pulley, and so how fast the load rises:

$$v_{\\text{load}} = v\\cos\\theta,$$

where $\\theta$ is the rope's angle with the horizontal at the car.

> **Watch out.** Here the car is the body with the known actual velocity, so the load is the slower one. As the car moves away, $\\theta$ shrinks and the load speeds up even if the car does not.`,
    `汽车在水平地面上向远离滑轮的方向行驶，拉着绕过滑轮、下端挂着重物的绳子。汽车的水平速度 $v$ 是这一端的实际运动，它沿绳的分量就是绳子通过滑轮的速度，也就是重物上升的速度：

$$v_{\\text{物}} = v\\cos\\theta,$$

其中 $\\theta$ 是汽车处绳与水平方向的夹角。

> **注意。** 这里已知实际速度的是汽车，所以重物较慢。汽车远离时 $\\theta$ 变小，即使车速不变，重物也在加速上升。`,
  ),
  generate(rng) {
    const [vn, deg] = rng.cycle(carPulls);
    const v = n(vn);
    const A = angle(deg);
    const w = v.mul(A.cos);
    return quantityProblem({
      prompt: t(
        `A car drives at $${qty(v, "m/s")}$ along level ground, pulling a rope that runs over a fixed pulley to a load hanging below it. At the moment the rope at the car makes $${deg}^{\\circ}$ with the horizontal, how fast is the load rising?${A.noteEn}`,
        `汽车以 $${qty(v, "m/s")}$ 的速度在水平地面上行驶，拉着绕过定滑轮、下端挂着重物的绳子。当汽车处的绳与水平方向成 $${deg}^{\\circ}$ 角时，重物上升的速度多大？${A.noteZh}`,
      ),
      answer: w,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        {
          value: v.div(A.cos),
          why: t(
            "The car's velocity is the actual one; take its part along the rope, $v\\cos\\theta$.",
            "汽车的速度是实际速度，取它沿绳的分量 $v\\cos\\theta$。",
          ),
        },
        {
          value: v.mul(A.sin),
          why: t(
            "The part along the rope uses the angle between the car's velocity and the rope: $\\cos\\theta$.",
            "沿绳的分量用车速与绳的夹角：$\\cos\\theta$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The rope runs over the pulley at the speed of the car's velocity resolved along the rope: $v\\cos ${deg}^{\\circ} = ${show(v)} \\times ${show(A.cos, 3)} ${approx(w, 3)} ${qty(w, "m/s", 3)}$. The load rises at that speed.`,
          `绳通过滑轮的速度等于车速沿绳的分量：$v\\cos ${deg}^{\\circ} = ${show(v)} \\times ${show(A.cos, 3)} ${approx(w, 3)} ${qty(w, "m/s", 3)}$，重物以此速度上升。`,
        ),
        t(
          `The load is slower than the car, $${show(w, 3)} < ${show(v)}$, since only part of the car's motion pulls the rope. ✓`,
          `重物比汽车慢，$${show(w, 3)} < ${show(v)}$，因为汽车的运动只有一部分在拉绳。✓`,
        ),
      ),
    });
  },
};

/** rods are a speed in m/s, the rod's angle with the floor in degrees, and which end's speed is known. */
const rods = [
  [3, 37, "B"],
  [4, 53, "A"],
  [2, 45, "B"],
  [6, 53, "B"],
  [3, 37, "A"],
  [5, 30, "B"],
  ["1.2", 53, "A"],
  [8, 37, "B"],
  [2, 60, "A"],
  ["1.5", 53, "B"],
  [4, 37, "A"],
  [3, 60, "B"],
] as const;

const slidingRod: KnowledgePointDef = {
  id: "rod-sliding-down-a-wall",
  title: t("A rod sliding down a wall", "沿墙下滑的杆"),
  explanation: t(
    `A rigid rod cannot stretch, so **both ends have the same velocity component along the rod**. For a rod with end A sliding down a smooth wall and end B sliding along the floor, with the rod at angle $\\theta$ to the floor:

$$v_A\\sin\\theta = v_B\\cos\\theta, \\qquad v_A = \\frac{v_B}{\\tan\\theta}.$$

The same rule fixes the ends of a taut rope: equal components along it.

> **Watch out.** Resolve each end's **actual** velocity, A's straight down and B's along the floor, onto the rod. The two speeds are equal only when $\\theta = 45^{\\circ}$.`,
    `刚性杆不能伸长，所以**杆两端的速度沿杆方向的分量相等**。杆的 A 端沿光滑竖直墙下滑，B 端沿地面滑动，杆与地面成 $\\theta$ 角时：

$$v_A\\sin\\theta = v_B\\cos\\theta, \\qquad v_A = \\frac{v_B}{\\tan\\theta}.$$

同样的规律也适用于绷紧的绳的两端：沿绳的分量相等。

> **注意。** 要把每一端的**实际**速度（A 竖直向下，B 沿地面）分解到杆的方向上。只有 $\\theta = 45^{\\circ}$ 时两端速度才相等。`,
  ),
  generate(rng) {
    const [sn, deg, known] = rng.cycle(rods);
    const s = n(sn);
    const A = angle(deg);
    const ans = known === "B" ? s.div(A.tan) : s.mul(A.tan);
    const [kn, an] = known === "B" ? ["B", "A"] : ["A", "B"];
    const where = (e: string) =>
      e === "A" ? t("top end A, on the wall", "上端 A（在墙上）") : t("bottom end B, on the floor", "下端 B（在地面上）");
    return quantityProblem({
      prompt: t(
        `A rod leans against a smooth wall, its ${where(kn).en} and its other end sliding as it falls. When the rod makes $${deg}^{\\circ}$ with the floor, end ${kn} moves at $${qty(s, "m/s")}$. How fast does end ${an} move?${A.noteEn}`,
        `一根杆斜靠在光滑墙上下滑，已知${where(kn)["zh-CN"]}的速度。当杆与地面成 $${deg}^{\\circ}$ 角时，${kn} 端速度为 $${qty(s, "m/s")}$。${an} 端速度多大？${A.noteZh}`,
      ),
      answer: ans,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        {
          value: known === "B" ? s.mul(A.tan) : s.div(A.tan),
          why: t(
            "Write $v_A\\sin\\theta = v_B\\cos\\theta$ with $\\theta$ from the floor, and solve for the end asked.",
            "以与地面的夹角 $\\theta$ 写出 $v_A\\sin\\theta = v_B\\cos\\theta$，再解出所求一端。",
          ),
        },
        { value: s, why: t("The ends move at equal speeds only at $45^{\\circ}$.", "只有在 $45^{\\circ}$ 时两端速度才相等。") },
      ],
      solution: withCheck(
        t(
          `Along the rod, A's downward velocity has component $v_A\\sin\\theta$ and B's horizontal one $v_B\\cos\\theta$; the rod cannot stretch, so they are equal: $v_A\\sin ${deg}^{\\circ} = v_B\\cos ${deg}^{\\circ}$. So $v_${an} ${approx(ans, 3)} ${qty(ans, "m/s", 3)}$.`,
          `沿杆方向，A 竖直向下速度的分量为 $v_A\\sin\\theta$，B 水平速度的分量为 $v_B\\cos\\theta$；杆不能伸长，两者相等：$v_A\\sin ${deg}^{\\circ} = v_B\\cos ${deg}^{\\circ}$。所以 $v_${an} ${approx(ans, 3)} ${qty(ans, "m/s", 3)}$。`,
        ),
        t(
          `$v_A\\sin\\theta$ and $v_B\\cos\\theta$ both come to about $${show((known === "B" ? s : ans).mul(A.cos), 3)}\\ \\mathrm{m/s}$. ✓`,
          `$v_A\\sin\\theta$ 与 $v_B\\cos\\theta$ 都约为 $${show((known === "B" ? s : ans).mul(A.cos), 3)}\\ \\mathrm{m/s}$。✓`,
        ),
      ),
    });
  },
};

/** velocitiesAtTheEndsOfARope teaches relating the velocities at the two ends of a rope or rod by their components along it. */
export const velocitiesAtTheEndsOfARope: TopicDef = {
  id: "velocities-at-the-ends-of-a-rope",
  title: t("Velocities Linked by a Rope or Rod", "绳、杆关联的速度"),
  summary: t(
    "Relate the speeds of bodies joined by a rope or a rod, by equal velocity components along it: a boat pulled ashore, a load raised by a car, a rod sliding down a wall.",
    "利用沿绳（杆）方向速度分量相等，求绳或杆连接的物体的速度：拉船靠岸、汽车提升重物、杆沿墙下滑。",
  ),
  strand: "mechanics",
  prerequisites: ["relative-velocity", "vector-components"],
  encompasses: [],
  intro: t(
    `Pull a boat to shore with a rope from a high bank, and a strange thing happens: you pull the rope in steadily, yet the boat speeds up as it nears you.

The key is that a taut rope or a rigid rod cannot stretch. Whatever the bodies at its two ends are doing, their velocities have **equal components along it**. The rest of each velocity only swings the rope or rod round.

We resolve each body's **actual** velocity this way, and the puzzles of the boat, the hoisting car and the sliding ladder fall out.`,
    `站在高岸上用绳拉船靠岸，会发现一件怪事：你匀速收绳，船却越靠近越快。

关键在于绷紧的绳或刚性杆不能伸长。无论两端的物体怎样运动，它们的速度**沿绳（杆）方向的分量相等**，其余部分只使绳或杆转动。

照此分解每个物体的**实际**速度，拉船、汽车提物和梯子下滑的问题就都迎刃而解了。`,
  ),
  knowledgePoints: [boatPulled, loadRaised, slidingRod],
};

// Projectiles onto a slope

/** slopeShots are a launch speed in m/s and the slope's angle in degrees. */
const slopeShots = [
  [10, 37],
  [15, 37],
  [20, 37],
  [8, 45],
  [12, 45],
  [5, 45],
  [6, 53],
  [9, 53],
  [3, 53],
  [16, 37],
  [10, 45],
  [12, 53],
] as const;

const slopeTime: KnowledgePointDef = {
  id: "time-to-land-on-a-slope",
  title: t("Time to land on a slope", "落到斜面上的时间"),
  explanation: t(
    `A ball is thrown horizontally at $v_0$ from the top of a slope at angle $\\theta$ and lands on the slope. Where it lands, its **displacement** lies along the slope:

$$\\tan\\theta = \\frac{y}{x} = \\frac{\\frac{1}{2}gt^{2}}{v_0t} = \\frac{gt}{2v_0}, \\qquad t = \\frac{2v_0\\tan\\theta}{g}.$$

> **Watch out.** It is the **displacement**, not the velocity, that points along the slope on landing. The velocity there is steeper: $\\tan\\alpha = 2\\tan\\theta$.`,
    `从倾角为 $\\theta$ 的斜面顶端以 $v_0$ 水平抛出小球，小球落在斜面上。落点处小球的**位移**沿斜面方向：

$$\\tan\\theta = \\frac{y}{x} = \\frac{\\frac{1}{2}gt^{2}}{v_0t} = \\frac{gt}{2v_0}, \\qquad t = \\frac{2v_0\\tan\\theta}{g}.$$

> **注意。** 落到斜面上时沿斜面方向的是**位移**，不是速度。落点处速度更陡：$\\tan\\alpha = 2\\tan\\theta$。`,
  ),
  generate(rng) {
    const [vn, deg] = rng.cycle(slopeShots);
    const v0 = n(vn);
    const A = angle(deg);
    const tt = n(2).mul(v0).mul(A.tan).div(g10);
    return quantityProblem({
      prompt: t(
        `A ball is thrown horizontally at $${qty(v0, "m/s")}$ from the top of a slope inclined at $${deg}^{\\circ}$, and lands on the slope. How long is it in the air? Take $g = 10\\ \\mathrm{m/s^{2}}$.${A.noteEn}`,
        `从倾角为 $${deg}^{\\circ}$ 的斜面顶端以 $${qty(v0, "m/s")}$ 水平抛出小球，小球落在斜面上。它在空中飞行了多长时间？$g$ 取 $10\\ \\mathrm{m/s^{2}}$。${A.noteZh}`,
      ),
      answer: tt,
      unit: "s",
      sigFigs: 3,
      mistakes: [
        {
          value: v0.mul(A.tan).div(g10),
          why: t(
            "$\\tan\\theta = \\frac{y}{x} = \\frac{gt}{2v_0}$: the displacement, not the velocity, lies along the slope.",
            "$\\tan\\theta = \\frac{y}{x} = \\frac{gt}{2v_0}$：沿斜面的是位移，不是速度。",
          ),
        },
        {
          value: n(2).mul(v0).div(A.tan).div(g10),
          why: t(
            "$\\tan\\theta$ is the drop over the horizontal distance, $\\frac{y}{x}$.",
            "$\\tan\\theta$ 是竖直位移比水平位移 $\\frac{y}{x}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `On landing, $\\tan\\theta = \\frac{y}{x} = \\frac{gt}{2v_0}$, so $t = \\frac{2v_0\\tan\\theta}{g} = \\frac{2 \\times ${show(v0)} \\times ${show(A.tan, 3)}}{10} ${approx(tt, 3)} ${qty(tt, "s", 3)}$.`,
          `落到斜面时 $\\tan\\theta = \\frac{y}{x} = \\frac{gt}{2v_0}$，所以 $t = \\frac{2v_0\\tan\\theta}{g} = \\frac{2 \\times ${show(v0)} \\times ${show(A.tan, 3)}}{10} ${approx(tt, 3)} ${qty(tt, "s", 3)}$。`,
        ),
        t(
          `Then $x = ${show(v0.mul(tt), 3)}\\ \\mathrm{m}$ and $y = ${show(n(5).mul(tt).mul(tt), 3)}\\ \\mathrm{m}$, and $\\frac{y}{x} \\approx ${show(A.tan, 3)} = \\tan ${deg}^{\\circ}$. ✓`,
          `此时 $x = ${show(v0.mul(tt), 3)}\\ \\mathrm{m}$，$y = ${show(n(5).mul(tt).mul(tt), 3)}\\ \\mathrm{m}$，$\\frac{y}{x} \\approx ${show(A.tan, 3)} = \\tan ${deg}^{\\circ}$。✓`,
        ),
      ),
    });
  },
};

const slopeShots2 = [
  [10, 37],
  [8, 45],
  [6, 53],
  [15, 37],
  [12, 45],
  [9, 53],
  [20, 37],
  [5, 45],
  [3, 53],
  [16, 37],
  [4, 45],
  [12, 53],
] as const;

const slopeDistance: KnowledgePointDef = {
  id: "distance-along-a-slope",
  title: t("Distance along a slope", "沿斜面的落点距离"),
  explanation: t(
    `Once the time $t = \\frac{2v_0\\tan\\theta}{g}$ is known, the horizontal distance is $x = v_0t$, and the landing point is a distance

$$L = \\frac{x}{\\cos\\theta} = \\frac{2v_0^{2}\\tan\\theta}{g\\cos\\theta}$$

down the slope from the launch point.

Doubling $v_0$ doubles the time and so **quadruples** the distance along the slope.

> **Watch out.** $L$ is measured along the slope: divide the horizontal distance by $\\cos\\theta$, do not multiply.`,
    `求出飞行时间 $t = \\frac{2v_0\\tan\\theta}{g}$ 后，水平位移 $x = v_0t$，落点到抛出点沿斜面的距离为

$$L = \\frac{x}{\\cos\\theta} = \\frac{2v_0^{2}\\tan\\theta}{g\\cos\\theta}.$$

$v_0$ 加倍，时间加倍，沿斜面的距离变为**四倍**。

> **注意。** $L$ 是沿斜面量的：水平位移要除以 $\\cos\\theta$，不是乘。`,
  ),
  generate(rng) {
    const [vn, deg] = rng.cycle(slopeShots2);
    const v0 = n(vn);
    const A = angle(deg);
    const tt = n(2).mul(v0).mul(A.tan).div(g10);
    const x = v0.mul(tt);
    const L = x.div(A.cos);
    return quantityProblem({
      prompt: t(
        `A ball is thrown horizontally at $${qty(v0, "m/s")}$ from the top of a slope inclined at $${deg}^{\\circ}$, and lands on the slope. How far down the slope from the launch point does it land? Take $g = 10\\ \\mathrm{m/s^{2}}$.${A.noteEn}`,
        `从倾角为 $${deg}^{\\circ}$ 的斜面顶端以 $${qty(v0, "m/s")}$ 水平抛出小球，小球落在斜面上。落点沿斜面离抛出点多远？$g$ 取 $10\\ \\mathrm{m/s^{2}}$。${A.noteZh}`,
      ),
      answer: L,
      unit: "m",
      sigFigs: 3,
      mistakes: [
        {
          value: x,
          why: t(
            "That is the horizontal distance; the distance along the slope is $\\frac{x}{\\cos\\theta}$.",
            "那是水平位移，沿斜面的距离为 $\\frac{x}{\\cos\\theta}$。",
          ),
        },
        {
          value: x.mul(A.cos),
          why: t("Divide by $\\cos\\theta$: the slope is longer than its horizontal run.", "要除以 $\\cos\\theta$：斜面长于它的水平投影。"),
        },
      ],
      solution: withCheck(
        t(
          `The time is $t = \\frac{2v_0\\tan\\theta}{g} ${approx(tt, 3)} ${show(tt, 3)}\\ \\mathrm{s}$, so $x = v_0t ${approx(x, 3)} ${show(x, 3)}\\ \\mathrm{m}$. Along the slope,

$$L = \\frac{x}{\\cos\\theta} = \\frac{${show(x, 3)}}{${show(A.cos, 3)}} ${approx(L, 3)} ${qty(L, "m", 3)}.$$`,
          `飞行时间 $t = \\frac{2v_0\\tan\\theta}{g} ${approx(tt, 3)} ${show(tt, 3)}\\ \\mathrm{s}$，所以 $x = v_0t ${approx(x, 3)} ${show(x, 3)}\\ \\mathrm{m}$。沿斜面

$$L = \\frac{x}{\\cos\\theta} = \\frac{${show(x, 3)}}{${show(A.cos, 3)}} ${approx(L, 3)} ${qty(L, "m", 3)}.$$`,
        ),
        t(
          `The drop $\\frac{1}{2}gt^{2} \\approx ${show(n(5).mul(tt).mul(tt), 3)}\\ \\mathrm{m}$ equals $L\\sin\\theta \\approx ${show(L.mul(A.sin), 3)}\\ \\mathrm{m}$. ✓`,
          `下落高度 $\\frac{1}{2}gt^{2} \\approx ${show(n(5).mul(tt).mul(tt), 3)}\\ \\mathrm{m}$，等于 $L\\sin\\theta \\approx ${show(L.mul(A.sin), 3)}\\ \\mathrm{m}$。✓`,
        ),
      ),
    });
  },
};

/** squareHits are a launch speed in m/s, the slope's angle in degrees, and what is asked. */
const squareHits = [
  [6, 37, "t"],
  [8, 53, "t"],
  [5, 45, "t"],
  [12, 37, "v"],
  [4, 53, "v"],
  [10, 45, "v"],
  [9, 37, "t"],
  [16, 53, "t"],
  [3, 37, "v"],
  [20, 53, "v"],
  [15, 45, "t"],
  [6, 45, "v"],
] as const;

const squareHit: KnowledgePointDef = {
  id: "hitting-a-slope-at-right-angles",
  title: t("Hitting a slope at right angles", "垂直打在斜面上"),
  explanation: t(
    `A ball thrown horizontally at $v_0$ towards a slope of angle $\\theta$ strikes it **at right angles**. Now it is the **velocity** that is fixed: perpendicular to the slope, it makes angle $\\theta$ with the vertical, so

$$\\tan\\theta = \\frac{v_0}{v_y} = \\frac{v_0}{gt}, \\qquad t = \\frac{v_0}{g\\tan\\theta}.$$

The speed on impact is $v = \\frac{v_0}{\\sin\\theta}$.

> **Watch out.** Compare with landing on a slope from its top, where the **displacement** lies along the slope. Sketch the velocity triangle and mark which angle is $\\theta$ before writing the tangent.`,
    `以 $v_0$ 水平抛出的小球**垂直**打在倾角为 $\\theta$ 的斜面上。这时确定的是**速度**的方向：它垂直于斜面，与竖直方向成 $\\theta$ 角，所以

$$\\tan\\theta = \\frac{v_0}{v_y} = \\frac{v_0}{gt}, \\qquad t = \\frac{v_0}{g\\tan\\theta}.$$

打到斜面时的速度 $v = \\frac{v_0}{\\sin\\theta}$。

> **注意。** 与从斜面顶端抛出落回斜面比较：那时沿斜面的是**位移**。写正切前先画速度三角形，标清哪个角是 $\\theta$。`,
  ),
  generate(rng) {
    const [vn, deg, ask] = rng.cycle(squareHits);
    const v0 = n(vn);
    const A = angle(deg);
    const tt = v0.div(g10.mul(A.tan));
    const v = v0.div(A.sin);
    const head = (en: string, zh: string) =>
      t(
        `A ball is thrown horizontally at $${qty(v0, "m/s")}$ and strikes a slope inclined at $${deg}^{\\circ}$ at right angles. ${en} Take $g = 10\\ \\mathrm{m/s^{2}}$.${A.noteEn}`,
        `以 $${qty(v0, "m/s")}$ 水平抛出的小球恰好垂直打在倾角为 $${deg}^{\\circ}$ 的斜面上。${zh}$g$ 取 $10\\ \\mathrm{m/s^{2}}$。${A.noteZh}`,
      );
    const work = t(
      `The velocity is perpendicular to the slope, so it makes $${deg}^{\\circ}$ with the vertical: $\\tan ${deg}^{\\circ} = \\frac{v_0}{gt}$, giving $t = \\frac{${show(v0)}}{10 \\times ${show(A.tan, 3)}} ${approx(tt, 3)} ${show(tt, 3)}\\ \\mathrm{s}$. The speed is $\\frac{v_0}{\\sin\\theta} ${approx(v, 3)} ${show(v, 3)}\\ \\mathrm{m/s}$.`,
      `速度垂直于斜面，与竖直方向成 $${deg}^{\\circ}$：$\\tan ${deg}^{\\circ} = \\frac{v_0}{gt}$，得 $t = \\frac{${show(v0)}}{10 \\times ${show(A.tan, 3)}} ${approx(tt, 3)} ${show(tt, 3)}\\ \\mathrm{s}$。速度大小 $\\frac{v_0}{\\sin\\theta} ${approx(v, 3)} ${show(v, 3)}\\ \\mathrm{m/s}$。`,
    );
    const check = t(
      `$v_y = gt \\approx ${show(g10.mul(tt), 3)}\\ \\mathrm{m/s}$, and $\\sqrt{${show(v0)}^{2} + ${show(g10.mul(tt), 3)}^{2}} \\approx ${show(v, 3)}\\ \\mathrm{m/s}$. ✓`,
      `$v_y = gt \\approx ${show(g10.mul(tt), 3)}\\ \\mathrm{m/s}$，$\\sqrt{${show(v0)}^{2} + ${show(g10.mul(tt), 3)}^{2}} \\approx ${show(v, 3)}\\ \\mathrm{m/s}$。✓`,
    );
    return ask === "t"
      ? quantityProblem({
          prompt: head("How long was it in the air?", "它在空中飞行了多长时间？"),
          answer: tt,
          unit: "s",
          sigFigs: 3,
          mistakes: [
            {
              value: v0.mul(A.tan).div(g10),
              why: t(
                "The velocity makes $\\theta$ with the **vertical**, so $\\tan\\theta = \\frac{v_0}{v_y}$.",
                "速度与**竖直**方向成 $\\theta$，所以 $\\tan\\theta = \\frac{v_0}{v_y}$。",
              ),
            },
            {
              value: n(2).mul(v0).mul(A.tan).div(g10),
              why: t(
                "That is for a ball landing on a slope from its top, where the displacement lies along the slope.",
                "那是从斜面顶端抛出落回斜面的情形，那时位移沿斜面。",
              ),
            },
          ],
          solution: withCheck(work, check),
        })
      : quantityProblem({
          prompt: head("How fast is it moving when it strikes?", "它打到斜面时速度多大？"),
          answer: v,
          unit: "m/s",
          sigFigs: 3,
          mistakes: [
            {
              value: v0.div(A.cos),
              why: t(
                "The velocity makes $\\theta$ with the vertical, so $v_0 = v\\sin\\theta$.",
                "速度与竖直方向成 $\\theta$，所以 $v_0 = v\\sin\\theta$。",
              ),
            },
            { value: v0, why: t("Add the vertical velocity it has gained.", "还要合成它获得的竖直速度。") },
          ],
          solution: withCheck(work, check),
        });
  },
};

/** projectilesOntoASlope teaches horizontal launches that land on or strike a slope. */
export const projectilesOntoASlope: TopicDef = {
  id: "projectiles-onto-a-slope",
  title: t("Projectiles and Slopes", "斜面上的平抛运动"),
  summary: t(
    "Find the time and the distance along the slope for a ball thrown from the top of a slope, and the time and speed for one that strikes a slope at right angles.",
    "求从斜面顶端平抛落回斜面的时间和沿斜面距离，求垂直打在斜面上的时间和速度。",
  ),
  strand: "mechanics",
  prerequisites: ["horizontal-launch"],
  encompasses: [],
  intro: t(
    `A ski jumper leaves the ramp horizontally and lands on the slope below; a stone thrown at a hillside hits it square. Both are horizontal launches, but the slope adds one condition that fixes the flight.

Landing on a slope from its top fixes the direction of the **displacement**. Striking a slope at right angles fixes the direction of the **velocity**. Mixing the two up is the classic mistake.

With the condition right, the usual equations of a horizontal launch give the time, and from it everything else.`,
    `跳台滑雪运动员水平飞出后落在下方的坡上；扔向山坡的石子垂直打在坡上。两者都是平抛运动，但斜面给运动加了一个条件。

从斜面顶端抛出落回斜面，确定的是**位移**的方向；垂直打在斜面上，确定的是**速度**的方向。把两者弄混是最典型的错误。

条件找对了，用平抛运动的规律就能求出时间，进而求出其他量。`,
  ),
  knowledgePoints: [slopeTime, slopeDistance, squareHit],
};

// Belt and gear transmission

/** belts are the two wheels' radii in cm, the first wheel's speed in revolutions per second, and whether ω or n is asked. */
const belts = [
  [10, 4, 2, "w"],
  [20, 5, 3, "n"],
  [15, 6, 4, "w"],
  [30, 10, 2, "n"],
  [12, 4, 5, "w"],
  [25, 10, 4, "n"],
  [8, 2, 3, "w"],
  [40, 16, 1, "n"],
  [18, 6, 2, "w"],
  [50, 20, 3, "n"],
  [9, 3, 6, "w"],
  [24, 8, 5, "n"],
] as const;

const beltRatio: KnowledgePointDef = {
  id: "wheels-joined-by-a-belt",
  title: t("Wheels joined by a belt", "皮带连接的轮子"),
  explanation: t(
    `Two wheels are joined by a belt that does not slip, or by meshing gears. Points on their **rims** move at the **same speed** $v$, so with $v = \\omega r$:

$$\\omega_1 r_1 = \\omega_2 r_2, \\qquad \\frac{\\omega_2}{\\omega_1} = \\frac{n_2}{n_1} = \\frac{r_1}{r_2}.$$

The smaller wheel turns faster. For gears, the radius is proportional to the number of teeth.

> **Watch out.** Equal **rim speeds**, not equal angular velocities: the ratio of turning rates is the **inverse** of the ratio of radii.`,
    `两轮由不打滑的皮带连接，或者两齿轮相互啮合时，**轮缘**上各点的**线速度大小相等**。由 $v = \\omega r$ 得

$$\\omega_1 r_1 = \\omega_2 r_2, \\qquad \\frac{\\omega_2}{\\omega_1} = \\frac{n_2}{n_1} = \\frac{r_1}{r_2}.$$

小轮转得快。齿轮的半径与齿数成正比。

> **注意。** 相等的是**线速度**，不是角速度：转速之比等于半径的**反比**。`,
  ),
  generate(rng) {
    const [r1n, r2n, n1n, ask] = rng.cycle(belts);
    const [r1, r2, n1] = [n(r1n), n(r2n), n(n1n)];
    const n2 = n1.mul(r1).div(r2);
    const w2 = n(2).mul(n2).mul(num(Math.PI));
    const prompt = t(
      `A wheel of radius $${qty(r1, "cm")}$ turns at $${show(n1)}$ revolutions per second and drives a wheel of radius $${qty(r2, "cm")}$ by a belt that does not slip.`,
      `半径为 $${qty(r1, "cm")}$ 的轮子以每秒 $${show(n1)}$ 转的转速转动，通过不打滑的皮带带动半径为 $${qty(r2, "cm")}$ 的轮子。`,
    );
    const work = t(
      `The rim speeds are equal, so $n_1r_1 = n_2r_2$: $n_2 = \\frac{${show(n1)} \\times ${show(r1)}}{${show(r2)}} = ${show(n2)}\\ \\mathrm{s^{-1}}$.`,
      `两轮轮缘线速度相等，$n_1r_1 = n_2r_2$：$n_2 = \\frac{${show(n1)} \\times ${show(r1)}}{${show(r2)}} = ${show(n2)}\\ \\mathrm{s^{-1}}$。`,
    );
    const check = t(
      `Rim speeds: $2\\pi \\times ${show(n1)} \\times ${show(r1.div(n(100)))}$ and $2\\pi \\times ${show(n2)} \\times ${show(r2.div(n(100)))}$, both $${show(n(2).mul(num(Math.PI)).mul(n1).mul(r1).div(n(100)), 3)}\\ \\mathrm{m/s}$. ✓`,
      `轮缘线速度：$2\\pi \\times ${show(n1)} \\times ${show(r1.div(n(100)))}$ 与 $2\\pi \\times ${show(n2)} \\times ${show(r2.div(n(100)))}$，都约为 $${show(n(2).mul(num(Math.PI)).mul(n1).mul(r1).div(n(100)), 3)}\\ \\mathrm{m/s}$。✓`,
    );
    return ask === "n"
      ? quantityProblem({
          prompt: t(
            `${prompt.en} How many revolutions per second does the second wheel make?`,
            `${prompt["zh-CN"]}第二个轮子每秒转多少转？`,
          ),
          answer: n2,
          unit: "s^-1",
          sigFigs: 3,
          mistakes: [
            {
              value: n1.mul(r2).div(r1),
              why: t(
                "Equal rim speeds give the inverse ratio of radii: the smaller wheel turns faster.",
                "线速度相等，转速与半径成反比：小轮转得快。",
              ),
            },
            { value: n1, why: t("The rim speeds are equal, not the turning rates.", "相等的是线速度，不是转速。") },
          ],
          solution: withCheck(work, check),
        })
      : quantityProblem({
          prompt: t(`${prompt.en} What is the second wheel's angular velocity?`, `${prompt["zh-CN"]}第二个轮子的角速度多大？`),
          answer: w2,
          unit: "rad/s",
          sigFigs: 3,
          mistakes: [
            {
              value: n(2).mul(num(Math.PI)).mul(n1).mul(r2).div(r1),
              why: t("Equal rim speeds give the inverse ratio of radii.", "线速度相等，角速度与半径成反比。"),
            },
            {
              value: n2,
              why: t(
                "That is in revolutions per second; multiply by $2\\pi$ for radians per second.",
                "那是每秒转数，乘以 $2\\pi$ 才是弧度每秒。",
              ),
            },
          ],
          solution: withCheck(
            t(
              `${work.en} So $\\omega_2 = 2\\pi n_2 ${approx(w2, 3)} ${qty(w2, "rad/s", 3)}$.`,
              `${work["zh-CN"]}所以 $\\omega_2 = 2\\pi n_2 ${approx(w2, 3)} ${qty(w2, "rad/s", 3)}$。`,
            ),
            check,
          ),
        });
  },
};

/** trios are the big wheel's radius, the small wheel's radius and point C's radius on the big wheel in cm, the speed of A in m/s, and what is asked. */
const trios = [
  [30, 10, 15, "vC"],
  [20, 5, 10, "wB"],
  [40, 10, 20, "aC"],
  [30, 15, 10, "vC"],
  [24, 8, 12, "wB"],
  [50, 25, 20, "aC"],
  [36, 12, 18, "vC"],
  [20, 10, 5, "wB"],
  [30, 10, 20, "aC"],
  [40, 20, 30, "vC"],
  [16, 4, 8, "wB"],
  [60, 20, 30, "aC"],
] as const;

const trioSpeeds = [3, 2, 4, 6, 2, 5, 3, 4, 6, 2, 4, 3] as const;

const threePoints: KnowledgePointDef = {
  id: "comparing-points-on-linked-wheels",
  title: t("Comparing points on linked wheels", "比较传动装置上各点的运动"),
  explanation: t(
    `A big wheel (rim point A, radius $R$) drives a small wheel (rim point B, radius $r$) by a belt; point C lies on the big wheel at radius $r_C$. Two rules settle every comparison:

- **same belt** (A and B): equal speeds, $v_A = v_B$;
- **same wheel** (A and C): equal angular velocities, $\\omega_A = \\omega_C$.

Then use $v = \\omega r$ and $a = \\frac{v^{2}}{r} = \\omega^{2}r$ to pass between them.

> **Watch out.** Apply the right rule to each pair before using any formula; a point on the same wheel as A shares its $\\omega$, not its $v$.`,
    `大轮（轮缘上一点 A，半径 $R$）通过皮带带动小轮（轮缘上一点 B，半径 $r$）；C 是大轮上半径为 $r_C$ 处的一点。两条规律解决一切比较：

- **同一皮带**（A 与 B）：线速度相等，$v_A = v_B$；
- **同一轮子**（A 与 C）：角速度相等，$\\omega_A = \\omega_C$。

再用 $v = \\omega r$ 和 $a = \\frac{v^{2}}{r} = \\omega^{2}r$ 相互换算。

> **注意。** 用公式之前，先对每一对点用对规律：与 A 在同一轮上的点和 A 的 $\\omega$ 相同，不是 $v$ 相同。`,
  ),
  generate(rng) {
    const i = rng.cycle(trios.map((_, k) => k));
    const [Rn, rn, rcn, ask] = trios[i] as (typeof trios)[number];
    const vA = n(trioSpeeds[i] as number);
    const [R, r, rc] = [n(Rn).div(n(100)), n(rn).div(n(100)), n(rcn).div(n(100))];
    const wA = vA.div(R);
    const vC = wA.mul(rc);
    const wB = vA.div(r);
    const aC = wA.mul(wA).mul(rc);
    const head = t(
      `A wheel of radius $${qty(n(Rn), "cm")}$ drives a wheel of radius $${qty(n(rn), "cm")}$ by a belt that does not slip. A point A on the big wheel's rim moves at $${qty(vA, "m/s")}$; point C is on the big wheel, $${qty(n(rcn), "cm")}$ from its axle; B is on the small wheel's rim.`,
      `半径为 $${qty(n(Rn), "cm")}$ 的大轮通过不打滑的皮带带动半径为 $${qty(n(rn), "cm")}$ 的小轮。大轮轮缘上一点 A 的速度为 $${qty(vA, "m/s")}$；C 是大轮上离轴 $${qty(n(rcn), "cm")}$ 的一点；B 在小轮轮缘上。`,
    );
    const base = t(
      `Same wheel: $\\omega_C = \\omega_A = \\frac{${show(vA)}}{${show(R)}} ${approx(wA, 3)} ${show(wA, 3)}\\ \\mathrm{rad/s}$.`,
      `同一轮子：$\\omega_C = \\omega_A = \\frac{${show(vA)}}{${show(R)}} ${approx(wA, 3)} ${show(wA, 3)}\\ \\mathrm{rad/s}$。`,
    );
    if (ask === "vC")
      return quantityProblem({
        prompt: t(`${head.en} How fast does C move?`, `${head["zh-CN"]}C 点的速度多大？`),
        answer: vC,
        unit: "m/s",
        sigFigs: 3,
        mistakes: [
          { value: vA, why: t("C shares A's angular velocity, not its speed.", "C 与 A 的角速度相同，不是线速度相同。") },
          {
            value: vA.mul(R).div(rc),
            why: t(
              "On one wheel, speed grows with radius: $v_C = v_A\\frac{r_C}{R}$.",
              "同一轮上，线速度随半径增大：$v_C = v_A\\frac{r_C}{R}$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `${base.en} So $v_C = \\omega r_C = ${show(wA, 3)} \\times ${show(rc)} ${approx(vC, 3)} ${qty(vC, "m/s", 3)}$.`,
            `${base["zh-CN"]}所以 $v_C = \\omega r_C = ${show(wA, 3)} \\times ${show(rc)} ${approx(vC, 3)} ${qty(vC, "m/s", 3)}$。`,
          ),
          t(
            `$\\frac{v_C}{v_A} = \\frac{${show(n(rcn))}}{${show(n(Rn))}}$, the ratio of radii on one wheel. ✓`,
            `$\\frac{v_C}{v_A} = \\frac{${show(n(rcn))}}{${show(n(Rn))}}$，正是同一轮上的半径之比。✓`,
          ),
        ),
      });
    if (ask === "wB")
      return quantityProblem({
        prompt: t(`${head.en} What is the small wheel's angular velocity?`, `${head["zh-CN"]}小轮的角速度多大？`),
        answer: wB,
        unit: "rad/s",
        sigFigs: 3,
        mistakes: [
          {
            value: wA,
            why: t(
              "B is on a different wheel; it shares A's speed, not its angular velocity.",
              "B 在另一个轮上，与 A 线速度相同，角速度不同。",
            ),
          },
          { value: vA.mul(r), why: t("$\\omega = \\frac{v}{r}$: divide by the radius.", "$\\omega = \\frac{v}{r}$，要除以半径。") },
        ],
        solution: withCheck(
          t(
            `Same belt: $v_B = v_A = ${qty(vA, "m/s")}$, so $\\omega_B = \\frac{v_B}{r} = \\frac{${show(vA)}}{${show(r)}} ${approx(wB, 3)} ${qty(wB, "rad/s", 3)}$.`,
            `同一皮带：$v_B = v_A = ${qty(vA, "m/s")}$，所以 $\\omega_B = \\frac{v_B}{r} = \\frac{${show(vA)}}{${show(r)}} ${approx(wB, 3)} ${qty(wB, "rad/s", 3)}$。`,
          ),
          t(
            `$\\frac{\\omega_B}{\\omega_A} = \\frac{R}{r} = ${show(n(Rn).div(n(rn)), 3)}$: the smaller wheel turns faster. ✓`,
            `$\\frac{\\omega_B}{\\omega_A} = \\frac{R}{r} = ${show(n(Rn).div(n(rn)), 3)}$：小轮转得快。✓`,
          ),
        ),
      });
    return quantityProblem({
      prompt: t(`${head.en} What is C's centripetal acceleration?`, `${head["zh-CN"]}C 点的向心加速度多大？`),
      answer: aC,
      unit: "m/s^2",
      sigFigs: 3,
      mistakes: [
        {
          value: vA.mul(vA).div(rc),
          why: t(
            "C does not move at A's speed; use $a = \\omega^{2}r_C$ with A's $\\omega$.",
            "C 的线速度不等于 A 的，要用 A 的 $\\omega$ 算 $a = \\omega^{2}r_C$。",
          ),
        },
        {
          value: vA.mul(vA).div(R),
          why: t("That is A's acceleration; C is at a smaller radius on the same wheel.", "那是 A 的向心加速度，C 在同一轮上半径不同。"),
        },
      ],
      solution: withCheck(
        t(
          `${base.en} So $a_C = \\omega^{2}r_C = ${show(wA, 3)}^{2} \\times ${show(rc)} ${approx(aC, 3)} ${qty(aC, "m/s^2", 3)}$.`,
          `${base["zh-CN"]}所以 $a_C = \\omega^{2}r_C = ${show(wA, 3)}^{2} \\times ${show(rc)} ${approx(aC, 3)} ${qty(aC, "m/s^2", 3)}$。`,
        ),
        t(
          `$a_A = \\frac{v_A^{2}}{R} = ${show(vA.mul(vA).div(R), 3)}\\ \\mathrm{m/s^{2}}$, and $\\frac{a_C}{a_A} = \\frac{r_C}{R}$ on one wheel. ✓`,
          `$a_A = \\frac{v_A^{2}}{R} = ${show(vA.mul(vA).div(R), 3)}\\ \\mathrm{m/s^{2}}$，同一轮上 $\\frac{a_C}{a_A} = \\frac{r_C}{R}$。✓`,
        ),
      ),
    });
  },
};

/** bikes are the pedalling rate in revolutions per second, the teeth of the chainring and of the rear sprocket, and the rear wheel's radius in m. */
const bikes = [
  [1, 48, 16, "0.35"],
  [1, 44, 22, "0.33"],
  ["1.5", 36, 18, "0.3"],
  [2, 52, 13, "0.35"],
  [1, 40, 20, "0.33"],
  ["0.5", 48, 12, "0.35"],
  ["1.5", 42, 14, "0.3"],
  [1, 50, 25, "0.35"],
  [2, 32, 16, "0.25"],
  ["1.2", 45, 15, "0.33"],
  ["0.8", 39, 13, "0.35"],
  [1, 34, 17, "0.3"],
] as const;

const bicycleGears: KnowledgePointDef = {
  id: "speed-of-a-bicycle",
  title: t("The speed of a bicycle", "自行车的速度"),
  explanation: t(
    `On a bicycle, three linkages pass the motion along:

1. The pedals turn the **chainring** ($N_1$ teeth) at $n$ revolutions per second.
2. The **chain** links the chainring to the rear **sprocket** ($N_2$ teeth): equal rim speeds, so the sprocket turns at $n\\frac{N_1}{N_2}$.
3. The sprocket and the rear **wheel** share an axle: equal angular velocity.

So the bicycle moves at

$$v = 2\\pi R\\, n\\frac{N_1}{N_2},$$

where $R$ is the rear wheel's radius.

> **Watch out.** The chain gives equal **rim speeds**; the axle gives equal **turning rates**. A small rear sprocket makes the wheel turn faster.`,
    `自行车中运动通过三个环节传递：

1. 脚踏带动**大齿轮**（$N_1$ 齿）以每秒 $n$ 转转动；
2. **链条**连接大齿轮和后轮的**小齿轮**（$N_2$ 齿）：线速度相等，小齿轮转速为 $n\\frac{N_1}{N_2}$；
3. 小齿轮与后**轮**同轴：角速度相等。

所以自行车的速度为

$$v = 2\\pi R\\, n\\frac{N_1}{N_2},$$

其中 $R$ 为后轮半径。

> **注意。** 链条使**线速度**相等，同轴使**转速**相等。后面的小齿轮越小，后轮转得越快。`,
  ),
  generate(rng) {
    const [nn, N1, N2, Rn] = rng.cycle(bikes);
    const [rate, R] = [n(nn), n(Rn)];
    const ratio = n(N1).div(n(N2));
    const v = n(2).mul(num(Math.PI)).mul(R).mul(rate).mul(ratio);
    return quantityProblem({
      prompt: t(
        `A cyclist pedals at $${show(rate)}$ revolutions per second. The chainring has ${N1} teeth, the rear sprocket ${N2} teeth, and the rear wheel's radius is $${qty(R, "m")}$. How fast does the bicycle move?`,
        `骑车人每秒蹬 $${show(rate)}$ 圈。大齿轮有 ${N1} 个齿，后轮小齿轮有 ${N2} 个齿，后轮半径为 $${qty(R, "m")}$。自行车行驶的速度多大？`,
      ),
      answer: v,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        {
          value: n(2).mul(num(Math.PI)).mul(R).mul(rate).div(ratio),
          why: t(
            "The chain makes the small sprocket turn **faster**: multiply by $\\frac{N_1}{N_2}$.",
            "链条使小齿轮转得**更快**：要乘以 $\\frac{N_1}{N_2}$。",
          ),
        },
        {
          value: n(2).mul(num(Math.PI)).mul(R).mul(rate),
          why: t("The rear wheel turns with the sprocket, not with the pedals.", "后轮随小齿轮转动，不是随脚踏。"),
        },
      ],
      solution: withCheck(
        t(
          `The sprocket turns $\\frac{${N1}}{${N2}} = ${show(ratio, 3)}$ times as fast as the pedals: $${show(rate.mul(ratio), 3)}$ revolutions per second. The rear wheel shares its axle, so

$$v = 2\\pi R n_2 = 2\\pi \\times ${show(R)} \\times ${show(rate.mul(ratio), 3)} ${approx(v, 3)} ${qty(v, "m/s", 3)}.$$`,
          `小齿轮转速是脚踏的 $\\frac{${N1}}{${N2}} = ${show(ratio, 3)}$ 倍：每秒 $${show(rate.mul(ratio), 3)}$ 转。后轮与它同轴，所以

$$v = 2\\pi R n_2 = 2\\pi \\times ${show(R)} \\times ${show(rate.mul(ratio), 3)} ${approx(v, 3)} ${qty(v, "m/s", 3)}.$$`,
        ),
        t(
          `About $${show(v.mul(n("3.6")), 3)}\\ \\mathrm{km/h}$, a reasonable cycling speed. ✓`,
          `约 $${show(v.mul(n("3.6")), 3)}\\ \\mathrm{km/h}$，是合理的骑行速度。✓`,
        ),
      ),
    });
  },
};

/** beltsAndGears teaches transmission by belts, gears and shared axles. */
export const beltsAndGears: TopicDef = {
  id: "belts-and-gears",
  title: t("Belts, Gears and Shared Axles", "传动装置中的圆周运动"),
  summary: t(
    "Use equal rim speeds for belts and gears and equal angular velocities for a shared axle to compare speeds, angular velocities and accelerations, and find the speed of a bicycle.",
    "利用皮带和齿轮传动线速度相等、同轴转动角速度相等，比较各点的线速度、角速度和向心加速度，求自行车的速度。",
  ),
  strand: "mechanics",
  prerequisites: ["centripetal-acceleration"],
  encompasses: [],
  intro: t(
    `Bicycles, clocks, sewing machines and car engines all pass rotation from one wheel to another, by belts, chains or meshing gears, and they change the speed of turning as they do.

Two rules govern every such machine. Wheels linked by a belt, chain or gear teeth have **equal rim speeds**. Points on one wheel, or on wheels fixed to one axle, have **equal angular velocities**.

Apply the right rule to each link, and $v = \\omega r$ does the rest.`,
    `自行车、钟表、缝纫机和汽车发动机，都通过皮带、链条或齿轮把转动从一个轮传到另一个轮，同时改变转动的快慢。

所有这类机械都遵循两条规律：用皮带、链条或齿轮连接的轮，**轮缘线速度相等**；同一个轮上的各点，或固定在同一根轴上的轮，**角速度相等**。

对每个环节用对规律，剩下的交给 $v = \\omega r$。`,
  ),
  knowledgePoints: [beltRatio, threePoints, bicycleGears],
};

// Centrifugal motion

const offCats = {
  circle: {
    name: t("It keeps moving on the circle", "继续做圆周运动"),
    not: t(
      "Compare the force supplied towards the centre with the force needed, $\\frac{mv^{2}}{r}$.",
      "比较指向圆心的力与所需向心力 $\\frac{mv^{2}}{r}$。",
    ),
  },
  out: {
    name: t("It moves outward, away from the centre", "做离心运动，远离圆心"),
    not: t(
      "A body moves outward only when the inward force is less than $\\frac{mv^{2}}{r}$.",
      "只有指向圆心的力小于 $\\frac{mv^{2}}{r}$ 时，物体才做离心运动。",
    ),
  },
  in: {
    name: t("It moves inward, towards the centre", "做近心运动，靠近圆心"),
    not: t(
      "A body moves inward only when the inward force exceeds $\\frac{mv^{2}}{r}$.",
      "只有指向圆心的力大于 $\\frac{mv^{2}}{r}$ 时，物体才做近心运动。",
    ),
  },
} as const;

const offCases: readonly Case<keyof typeof offCats>[] = [
  {
    q: t(
      "A ball whirled on a string moves at a speed for which it needs $4\\ \\mathrm{N}$ towards the centre, and the string pulls with $4\\ \\mathrm{N}$.",
      "用绳拉着做圆周运动的小球所需向心力为 $4\\ \\mathrm{N}$，绳的拉力也是 $4\\ \\mathrm{N}$。",
    ),
    k: "circle",
    reason: t("Supplied equals needed: **it keeps to the circle**.", "提供的力等于所需的力：**继续做圆周运动**。"),
  },
  {
    q: t(
      "The string of a ball being whirled in a circle on a smooth table suddenly breaks.",
      "在光滑桌面上做圆周运动的小球，绳子突然断了。",
    ),
    k: "out",
    reason: t(
      "The inward force drops to zero: it flies off along the tangent, **moving away from the centre**.",
      "指向圆心的力变为零：小球沿切线飞出，**远离圆心**。",
    ),
  },
  {
    q: t(
      "A car takes a flat bend too fast: it needs $6000\\ \\mathrm{N}$ towards the centre, but friction can give at most $5000\\ \\mathrm{N}$.",
      "汽车在水平弯道上转弯太快：需要 $6000\\ \\mathrm{N}$ 的向心力，摩擦力最多只能提供 $5000\\ \\mathrm{N}$。",
    ),
    k: "out",
    reason: t("Too little inward force: the car **slides outward**.", "指向圆心的力不足：汽车**向外侧滑**。"),
  },
  {
    q: t(
      "A satellite in a circular orbit fires its engine backward briefly, slowing down, so gravity is now more than it needs for its circle.",
      "沿圆轨道运行的卫星短暂向前喷气减速，此时引力大于它做圆周运动所需的向心力。",
    ),
    k: "in",
    reason: t(
      "Too much inward force for its speed: it **drops inward** to a lower orbit.",
      "相对它的速度，指向圆心的力过大：它**向内**落到较低的轨道。",
    ),
  },
  {
    q: t(
      "A coin on a turntable turns with it; friction can give $0.3\\ \\mathrm{N}$ and the coin needs $0.2\\ \\mathrm{N}$ towards the centre.",
      "转盘上的硬币随转盘转动；摩擦力最多能提供 $0.3\\ \\mathrm{N}$，硬币需要 $0.2\\ \\mathrm{N}$ 的向心力。",
    ),
    k: "circle",
    reason: t(
      "Static friction supplies just the $0.2\\ \\mathrm{N}$ needed: **it keeps to the circle**.",
      "静摩擦力恰好提供所需的 $0.2\\ \\mathrm{N}$：**继续做圆周运动**。",
    ),
  },
  {
    q: t(
      "A turntable speeds up until a coin on it needs more inward force than the greatest static friction.",
      "转盘越转越快，直到硬币所需向心力超过最大静摩擦力。",
    ),
    k: "out",
    reason: t("Friction cannot keep up: the coin **slides outward**.", "摩擦力跟不上：硬币**向外滑出**。"),
  },
  {
    q: t(
      "A ball on a string moves in a circle on a smooth table, and the string is pulled in through a hole at the centre, with more force than the ball needs.",
      "光滑桌面上的小球用穿过中心小孔的绳拉着做圆周运动，从小孔处用比所需更大的力拉绳。",
    ),
    k: "in",
    reason: t("More inward force than needed: the ball **moves inward**.", "指向圆心的力大于所需：小球**向内运动**。"),
  },
  {
    q: t("A train rounds a banked bend at exactly its design speed.", "火车以设计速度通过外轨高于内轨的弯道。"),
    k: "circle",
    reason: t(
      "The tilted normal force and gravity give exactly what is needed: **it keeps to the circle**.",
      "倾斜的支持力与重力的合力恰好提供所需：**继续做圆周运动**。",
    ),
  },
  {
    q: t(
      "A spin dryer turns, and a water drop on the drum's wall needs more inward force than its clinging can supply.",
      "脱水机转动时，附着在筒壁上的水滴所需向心力大于附着力能提供的力。",
    ),
    k: "out",
    reason: t(
      "Too little inward force: the drop **flies outward** through the holes.",
      "指向圆心的力不足：水滴**向外飞出**，穿过筒壁小孔。",
    ),
  },
  {
    q: t(
      "The Moon moves around the Earth, and Earth's gravity on it equals the force its circle needs.",
      "月球绕地球运动，地球对它的引力等于它做圆周运动所需的向心力。",
    ),
    k: "circle",
    reason: t("Supplied equals needed: **it keeps to its orbit**.", "提供的力等于所需的力：**继续沿轨道运动**。"),
  },
  {
    q: t(
      "A spacecraft in orbit is slowed by thin air at the edge of the atmosphere, so gravity becomes more than its circle needs.",
      "轨道上的航天器被稀薄大气减速，引力变得大于它做圆周运动所需的向心力。",
    ),
    k: "in",
    reason: t(
      "Too much inward force for its speed: its orbit **shrinks inward**.",
      "相对它的速度，指向圆心的力过大：它的轨道**向内收缩**。",
    ),
  },
  {
    q: t(
      "A stone in a sling is whirled, and the sling holds it with more than the force needed for its circle, at this speed.",
      "投石器里的石块被甩动，绳兜对它的拉力大于以此速度做圆周运动所需的力。",
    ),
    k: "in",
    reason: t("More inward force than needed: the stone **moves inward**.", "指向圆心的力大于所需：石块**向内运动**。"),
  },
];

const offCircle: KnowledgePointDef = {
  id: "staying-on-the-circle",
  title: t("Staying on the circle or leaving it", "圆周运动、离心运动和近心运动"),
  explanation: t(
    `To move in a circle of radius $r$ at speed $v$, a body needs a resultant force $\\frac{mv^{2}}{r}$ towards the centre. Compare it with the force $F$ actually supplied:

- $F = \\frac{mv^{2}}{r}$: it keeps to the circle;
- $F < \\frac{mv^{2}}{r}$, or $F = 0$: it moves **outward**: **centrifugal motion**; with $F = 0$ it flies off along the tangent;
- $F > \\frac{mv^{2}}{r}$: it moves **inward**, towards the centre.

> **Watch out.** There is no outward "centrifugal force" pushing the body. It moves outward because the inward force is **too small** to bend its path enough.`,
    `物体以速度 $v$ 沿半径为 $r$ 的圆运动，需要指向圆心的合力 $\\frac{mv^{2}}{r}$。把它与实际提供的力 $F$ 比较：

- $F = \\frac{mv^{2}}{r}$：继续做圆周运动；
- $F < \\frac{mv^{2}}{r}$ 或 $F = 0$：物体**远离圆心**，做**离心运动**；$F = 0$ 时沿切线飞出；
- $F > \\frac{mv^{2}}{r}$：物体**靠近圆心**运动。

> **注意。** 并没有向外推物体的"离心力"。物体向外运动，是因为指向圆心的力**太小**，不足以使它的路径弯得那么厉害。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      offCats,
      offCases,
      t(
        "Compare the inward force supplied with $\\frac{mv^{2}}{r}$, the force needed.",
        "比较提供的指向圆心的力与所需的 $\\frac{mv^{2}}{r}$。",
      ),
    ),
};

/** coins are the coefficient of static friction, a radius in cm or an angular velocity in rad/s, and what is asked. */
const coins = [
  { mu: "0.4", r: 10, ask: "w" },
  { mu: "0.3", w: 5, ask: "r" },
  { mu: "0.5", r: 20, ask: "v" },
  { mu: "0.2", r: 5, ask: "w" },
  { mu: "0.4", w: 4, ask: "r" },
  { mu: "0.3", r: 30, ask: "v" },
  { mu: "0.5", r: 8, ask: "w" },
  { mu: "0.2", w: 2, ask: "r" },
  { mu: "0.4", r: 40, ask: "v" },
  { mu: "0.6", r: 15, ask: "w" },
  { mu: "0.5", w: 10, ask: "r" },
  { mu: "0.25", r: 10, ask: "v" },
] as const;

const coinOnTurntable: KnowledgePointDef = {
  id: "coin-on-a-turntable",
  title: t("A coin on a turntable", "转盘上的物块"),
  explanation: t(
    `A coin turns with a level turntable. Static friction is the only force towards the centre, so it must supply $m\\omega^{2}r$. It can give at most about $\\mu mg$, so the coin stays put while

$$m\\omega^{2}r \\le \\mu mg, \\qquad \\omega \\le \\sqrt{\\frac{\\mu g}{r}}, \\qquad v \\le \\sqrt{\\mu g r}.$$

The mass cancels: a heavy coin and a light one slip at the same speed of the turntable. Farther out, the coin slips sooner.

> **Watch out.** Put $r$ in metres. The limit on $\\omega$ falls as $r$ grows; the limit on $v$ rises.`,
    `硬币随水平转盘一起转动，静摩擦力是唯一指向圆心的力，它必须提供 $m\\omega^{2}r$。静摩擦力最大约为 $\\mu mg$，所以硬币不滑动的条件是

$$m\\omega^{2}r \\le \\mu mg, \\qquad \\omega \\le \\sqrt{\\frac{\\mu g}{r}}, \\qquad v \\le \\sqrt{\\mu g r}.$$

质量约去了：轻重不同的硬币在同样的转速下开始滑动。离轴越远，越早滑动。

> **注意。** $r$ 要用米。$\\omega$ 的上限随 $r$ 增大而减小，$v$ 的上限随 $r$ 增大而增大。`,
  ),
  generate(rng) {
    const c = rng.cycle(coins);
    const mu = n(c.mu);
    const mug = mu.mul(g10);
    const take = t(
      `Take $g = 10\\ \\mathrm{m/s^{2}}$ and the greatest static friction equal to sliding friction.`,
      `$g$ 取 $10\\ \\mathrm{m/s^{2}}$，最大静摩擦力等于滑动摩擦力。`,
    );
    if (c.ask === "r") {
      const w = n(c.w);
      const r = mug.div(w.mul(w)).mul(n(100));
      return quantityProblem({
        prompt: t(
          `A level turntable turns at $${qty(w, "rad/s")}$. The coefficient of static friction between a coin and the turntable is $${show(mu)}$. How far from the axle, at most, can the coin sit without slipping? ${take.en}`,
          `水平转盘以 $${qty(w, "rad/s")}$ 的角速度转动，硬币与转盘间的动摩擦因数为 $${show(mu)}$。硬币离转轴最远多少才不会滑动？${take["zh-CN"]}`,
        ),
        answer: r,
        unit: "cm",
        sigFigs: 3,
        mistakes: [
          {
            value: mug.div(w).mul(n(100)),
            why: t("$\\mu g = \\omega^{2}r$: square the angular velocity.", "$\\mu g = \\omega^{2}r$，角速度要平方。"),
          },
          { value: mug.div(w.mul(w)), why: t("That is in metres; the answer is asked in centimetres.", "那是以米为单位，答案要用厘米。") },
        ],
        solution: withCheck(
          t(
            `Friction must supply $m\\omega^{2}r \\le \\mu mg$, so $r \\le \\frac{\\mu g}{\\omega^{2}} = \\frac{${show(mug)}}{${show(w.mul(w))}} = ${show(r.div(n(100)), 3)}\\ \\mathrm{m} ${approx(r, 3)} ${qty(r, "cm", 3)}$.`,
            `摩擦力须提供 $m\\omega^{2}r \\le \\mu mg$，所以 $r \\le \\frac{\\mu g}{\\omega^{2}} = \\frac{${show(mug)}}{${show(w.mul(w))}} = ${show(r.div(n(100)), 3)}\\ \\mathrm{m} ${approx(r, 3)} ${qty(r, "cm", 3)}$。`,
          ),
          t(
            `At that radius $\\omega^{2}r = ${show(w.mul(w))} \\times ${show(r.div(n(100)), 3)} \\approx ${show(mug)}\\ \\mathrm{m/s^{2}} = \\mu g$. ✓`,
            `在该半径处 $\\omega^{2}r = ${show(w.mul(w))} \\times ${show(r.div(n(100)), 3)} \\approx ${show(mug)}\\ \\mathrm{m/s^{2}} = \\mu g$。✓`,
          ),
        ),
      });
    }
    const rcm = n(c.r);
    const r = rcm.div(n(100));
    if (c.ask === "w") {
      const w = sqrtQ(mug.div(r));
      return quantityProblem({
        prompt: t(
          `A coin sits $${qty(rcm, "cm")}$ from the axle of a level turntable; the coefficient of static friction is $${show(mu)}$. What is the greatest angular velocity at which it turns without slipping? ${take.en}`,
          `硬币放在水平转盘上离转轴 $${qty(rcm, "cm")}$ 处，动摩擦因数为 $${show(mu)}$。转盘的角速度最大为多少时硬币不滑动？${take["zh-CN"]}`,
        ),
        answer: w,
        unit: "rad/s",
        sigFigs: 3,
        mistakes: [
          { value: sqrtQ(mug.div(rcm)), why: t("Put the radius in metres.", "半径要用米。") },
          {
            value: mug.div(r),
            why: t("$\\omega^{2} = \\frac{\\mu g}{r}$: take the square root.", "$\\omega^{2} = \\frac{\\mu g}{r}$，要开方。"),
          },
        ],
        solution: withCheck(
          t(
            `Friction supplies $m\\omega^{2}r \\le \\mu mg$, so $\\omega \\le \\sqrt{\\frac{\\mu g}{r}} = \\sqrt{\\frac{${show(mug)}}{${show(r)}}} ${approx(w, 3)} ${qty(w, "rad/s", 3)}$.`,
            `摩擦力提供 $m\\omega^{2}r \\le \\mu mg$，所以 $\\omega \\le \\sqrt{\\frac{\\mu g}{r}} = \\sqrt{\\frac{${show(mug)}}{${show(r)}}} ${approx(w, 3)} ${qty(w, "rad/s", 3)}$。`,
          ),
          t(
            `$\\omega^{2}r \\approx ${show(w, 3)}^{2} \\times ${show(r)} \\approx ${show(mug)}\\ \\mathrm{m/s^{2}} = \\mu g$. ✓`,
            `$\\omega^{2}r \\approx ${show(w, 3)}^{2} \\times ${show(r)} \\approx ${show(mug)}\\ \\mathrm{m/s^{2}} = \\mu g$。✓`,
          ),
        ),
      });
    }
    const v = sqrtQ(mug.mul(r));
    return quantityProblem({
      prompt: t(
        `A coin sits $${qty(rcm, "cm")}$ from the axle of a level turntable; the coefficient of static friction is $${show(mu)}$. What is the greatest speed the coin can have without slipping? ${take.en}`,
        `硬币放在水平转盘上离转轴 $${qty(rcm, "cm")}$ 处，动摩擦因数为 $${show(mu)}$。硬币不滑动时线速度最大为多少？${take["zh-CN"]}`,
      ),
      answer: v,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        { value: sqrtQ(mug.mul(rcm)), why: t("Put the radius in metres.", "半径要用米。") },
        { value: mug.mul(r), why: t("$v^{2} = \\mu g r$: take the square root.", "$v^{2} = \\mu g r$，要开方。") },
      ],
      solution: withCheck(
        t(
          `Friction supplies $\\frac{mv^{2}}{r} \\le \\mu mg$, so $v \\le \\sqrt{\\mu g r} = \\sqrt{${show(mug)} \\times ${show(r)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$.`,
          `摩擦力提供 $\\frac{mv^{2}}{r} \\le \\mu mg$，所以 $v \\le \\sqrt{\\mu g r} = \\sqrt{${show(mug)} \\times ${show(r)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$。`,
        ),
        t(
          `$\\frac{v^{2}}{r} \\approx \\frac{${show(v, 3)}^{2}}{${show(r)}} \\approx ${show(mug)}\\ \\mathrm{m/s^{2}} = \\mu g$. ✓`,
          `$\\frac{v^{2}}{r} \\approx \\frac{${show(v, 3)}^{2}}{${show(r)}} \\approx ${show(mug)}\\ \\mathrm{m/s^{2}} = \\mu g$。✓`,
        ),
      ),
    });
  },
};

const useCats = {
  use: {
    name: t("It makes use of centrifugal motion", "利用离心运动"),
    not: t(
      "A use lets the inward force fall short on purpose, so that something flies outward.",
      "利用离心运动，是有意让指向圆心的力不足，使某物向外飞出。",
    ),
  },
  guard: {
    name: t("It guards against centrifugal motion", "防止离心运动"),
    not: t(
      "A guard keeps the needed force $\\frac{mv^{2}}{r}$ within what can be supplied.",
      "防止离心运动，是让所需的 $\\frac{mv^{2}}{r}$ 不超过能提供的力。",
    ),
  },
} as const;

const useCases: readonly Case<keyof typeof useCats>[] = [
  {
    q: t(
      "A spin dryer whirls wet clothes so that water is thrown out through holes in the drum.",
      "脱水机高速旋转，把水从筒壁的小孔甩出。",
    ),
    k: "use",
    reason: t(
      "The water's clinging cannot supply $m\\omega^{2}r$, so it flies off: **a use**.",
      "水的附着力提供不了 $m\\omega^{2}r$，水被甩出：**利用**。",
    ),
  },
  {
    q: t(
      "A medical centrifuge spins blood samples so that the heavier cells settle at the far end of the tube.",
      "医用离心机高速旋转血样，使较重的血细胞沉到管底。",
    ),
    k: "use",
    reason: t("The denser parts move outward: **a use**.", "密度大的部分向外运动：**利用**。"),
  },
  {
    q: t("A cotton candy machine spins melted sugar out through tiny holes into threads.", "棉花糖机高速旋转，把熔化的糖从小孔甩出成丝。"),
    k: "use",
    reason: t("The syrup flies outward through the holes: **a use**.", "糖浆从小孔向外飞出：**利用**。"),
  },
  {
    q: t("A nurse shakes down a clinical thermometer with a quick swing of the arm.", "护士用力甩体温计，使水银柱回落。"),
    k: "use",
    reason: t("The mercury in the narrow neck moves outward along the swing: **a use**.", "细管中的水银顺着甩动向外运动：**利用**。"),
  },
  {
    q: t(
      "A potter's wheel, spun fast, flings off loose clay and water and so cleans its own surface.",
      "陶轮高速转动时把松散的泥和水甩出，以保持轮面干净。",
    ),
    k: "use",
    reason: t("The loose material is flung outward: **a use**.", "松散的泥水被向外甩出：**利用**。"),
  },
  {
    q: t(
      "A cement mixer for casting pipes spins a mould so that wet concrete is pressed into the walls.",
      "离心浇铸水泥管时，模具高速旋转使混凝土紧贴模壁。",
    ),
    k: "use",
    reason: t("The concrete moves outward against the wall: **a use**.", "混凝土向外压到模壁上：**利用**。"),
  },
  {
    q: t("Roads post lower speed limits on sharp bends.", "急弯处设置较低的限速。"),
    k: "guard",
    reason: t(
      "Lower $v$ keeps $\\frac{mv^{2}}{r}$ within what friction can supply: **a guard**.",
      "降低 $v$ 使 $\\frac{mv^{2}}{r}$ 不超过摩擦力能提供的值：**防止**。",
    ),
  },
  {
    q: t("Grinding wheels are marked with a greatest safe turning speed.", "砂轮上标有最高安全转速。"),
    k: "guard",
    reason: t(
      "Above it the wheel's own material cannot hold it together, and it bursts: **a guard**.",
      "超过它，砂轮自身材料承受不住而碎裂：**防止**。",
    ),
  },
  {
    q: t("Railway bends are built with the outer rail higher than the inner one.", "铁路弯道处外轨比内轨高。"),
    k: "guard",
    reason: t("The tilted support helps supply the inward force: **a guard**.", "倾斜的支持力帮助提供向心力：**防止**。"),
  },
  {
    q: t("A highway bend is banked, its outer edge higher.", "高速公路的弯道外侧比内侧高。"),
    k: "guard",
    reason: t("Banking supplies more inward force: **a guard**.", "倾斜路面提供更多向心力：**防止**。"),
  },
  {
    q: t("Flywheels in engines are given a greatest rated speed.", "发动机的飞轮规定了最高转速。"),
    k: "guard",
    reason: t(
      "Spinning faster would need more force than the metal can give: **a guard**.",
      "转得更快所需的力会超过金属能承受的：**防止**。",
    ),
  },
  {
    q: t("Drivers on icy roads take bends slowly.", "冰雪路面上司机缓慢转弯。"),
    k: "guard",
    reason: t(
      "Little friction means little inward force, so $v$ must be small: **a guard**.",
      "摩擦小，能提供的向心力小，所以 $v$ 要小：**防止**。",
    ),
  },
];

const usesAndDangers: KnowledgePointDef = {
  id: "uses-and-dangers-of-centrifugal-motion",
  title: t("Uses and dangers of centrifugal motion", "离心运动的应用和防止"),
  explanation: t(
    `Centrifugal motion is **useful** where we want something flung outward: spin dryers, centrifuges, cotton candy machines, shaking down a thermometer.

It is **dangerous** where a body must stay on its circle: a car on a bend, a grinding wheel, a flywheel. There we keep the needed force $\\frac{mv^{2}}{r}$ within what can be supplied: by **lowering the speed**, or by **supplying more inward force**, as banked roads and raised outer rails do.

> **Watch out.** Raising the outer rail does not create a new force; it tilts the support so that it supplies part of the inward force.`,
    `离心运动在需要把东西向外甩出的地方**有用**：脱水机、离心机、棉花糖机、甩体温计。

在物体必须沿圆周运动的地方它**有害**：弯道上的汽车、砂轮、飞轮。这时要让所需的 $\\frac{mv^{2}}{r}$ 不超过能提供的力：**降低速度**，或**增大指向圆心的力**，比如弯道路面外高内低、铁路外轨高于内轨。

> **注意。** 外轨加高并没有产生新的力，而是使支持力倾斜，由它提供一部分向心力。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      useCats,
      useCases,
      t(
        "Ask whether the device wants something to fly outward, or wants a body to stay on its circle.",
        "看这个做法是想让东西向外飞出，还是要物体保持在圆周上。",
      ),
    ),
};

/** centrifugalMotion teaches when a body leaves its circle, the coin on a turntable, and the uses and dangers of centrifugal motion. */
export const centrifugalMotion: TopicDef = {
  id: "centrifugal-motion",
  title: t("Centrifugal Motion", "离心现象"),
  summary: t(
    "Decide whether a body keeps to its circle, moves outward or inward by comparing the force supplied with mv²/r, find when a coin on a turntable slips, and tell uses of centrifugal motion from guards against it.",
    "比较提供的力与 mv²/r，判断物体做圆周运动、离心运动还是近心运动；求转盘上物块开始滑动的条件；区分离心运动的应用和防止。",
  ),
  strand: "mechanics",
  prerequisites: ["centripetal-force"],
  encompasses: [],
  intro: t(
    `A spin dryer gets clothes nearly dry by flinging the water out of them. A car that takes a bend too fast slides off the road. Both are **centrifugal motion**: a body moving outward from the circle it was on.

Nothing pushes them outward. A body keeps to a circle only while the force towards the centre is exactly $\\frac{mv^{2}}{r}$; if the force falls short, the path bends less, and the body drifts away from the centre.

Engineers use this in dryers and centrifuges, and guard against it with speed limits and banked bends.`,
    `脱水机靠把水甩出去使衣服几乎变干；转弯太快的汽车会滑出路面。两者都是**离心运动**：物体远离它原来的圆周。

并没有什么力把它们向外推。物体只有在指向圆心的力恰好等于 $\\frac{mv^{2}}{r}$ 时才保持在圆周上；力不足时，路径弯得不够，物体就逐渐远离圆心。

工程师在脱水机和离心机里利用它，又用限速和倾斜的弯道来防止它。`,
  ),
  knowledgePoints: [offCircle, coinOnTurntable, usesAndDangers],
};

// Starting a vehicle

/** cars are a rated power in kW, a mass in t, resistance as a fraction of the weight, and what is asked. */
const cars = [
  [60, 2, "0.1", "v"],
  [80, 4, "0.1", "f"],
  [90, 3, "0.1", "v"],
  [100, 5, "0.05", "f"],
  [120, 4, "0.1", "v"],
  [50, 2, "0.1", "f"],
  [150, 10, "0.05", "v"],
  [72, 3, "0.08", "f"],
  [30, 1, "0.1", "v"],
  [200, 8, "0.05", "f"],
  [40, 2, "0.08", "v"],
  [96, 4, "0.06", "f"],
] as const;

const topSpeed: KnowledgePointDef = {
  id: "greatest-speed-at-rated-power",
  title: t("Greatest speed at rated power", "额定功率下的最大速度"),
  explanation: t(
    `A vehicle's engine gives a traction force $F$ with power $P = Fv$. At its **rated power**, the faster it goes, the smaller $F$. It stops speeding up when $F$ has fallen to the resistance $f$, so its greatest speed is

$$v_{\\max} = \\frac{P}{f}.$$

Read the other way, $f = \\frac{P}{v_{\\max}}$ gives the resistance from the top speed.

> **Watch out.** Use watts and newtons: $60\\ \\mathrm{kW} = 6 \\times 10^{4}\\ \\mathrm{W}$, and a mass of $2\\ \\mathrm{t}$ weighs $2 \\times 10^{4}\\ \\mathrm{N}$.`,
    `汽车发动机提供牵引力 $F$，功率 $P = Fv$。以**额定功率**行驶时，速度越大，牵引力越小。当 $F$ 减小到等于阻力 $f$ 时汽车不再加速，所以最大速度为

$$v_{\\max} = \\frac{P}{f}.$$

反过来，$f = \\frac{P}{v_{\\max}}$ 可以由最大速度求阻力。

> **注意。** 单位要用瓦和牛：$60\\ \\mathrm{kW} = 6 \\times 10^{4}\\ \\mathrm{W}$，质量 $2\\ \\mathrm{t}$ 的物体重 $2 \\times 10^{4}\\ \\mathrm{N}$。`,
  ),
  generate(rng) {
    const [Pn, mn, kn, ask] = rng.cycle(cars);
    const P = n(Pn).mul(n(1000));
    const m = n(mn).mul(n(1000));
    const f = n(kn).mul(m).mul(g10);
    const v = P.div(f);
    const head = t(
      `A vehicle of mass $${qty(n(mn), "t")}$ has a rated power of $${qty(n(Pn), "kW")}$.`,
      `质量为 $${qty(n(mn), "t")}$ 的汽车额定功率为 $${qty(n(Pn), "kW")}$。`,
    );
    if (ask === "v")
      return quantityProblem({
        prompt: t(
          `${head.en} The resistance to its motion is $${show(n(kn))}$ times its weight. What is its greatest speed on a level road? Take $g = 10\\ \\mathrm{N/kg}$.`,
          `${head["zh-CN"]}它受到的阻力是车重的 $${show(n(kn))}$ 倍。它在水平路面上的最大速度多大？$g$ 取 $10\\ \\mathrm{N/kg}$。`,
        ),
        answer: v,
        unit: "m/s",
        sigFigs: 3,
        mistakes: [
          {
            value: P.div(m.mul(g10)),
            why: t("At top speed the traction equals the resistance $f$, not the weight.", "最大速度时牵引力等于阻力 $f$，不是重力。"),
          },
          { value: n(Pn).div(f), why: t("Convert kilowatts to watts first.", "先把千瓦换成瓦。") },
        ],
        solution: withCheck(
          t(
            `The resistance is $f = ${show(n(kn))} \\times ${show(m.mul(g10))} = ${show(f)}\\ \\mathrm{N}$. At top speed $F = f$, so $v_{\\max} = \\frac{P}{f} = \\frac{${show(P)}}{${show(f)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$.`,
            `阻力 $f = ${show(n(kn))} \\times ${show(m.mul(g10))} = ${show(f)}\\ \\mathrm{N}$。最大速度时 $F = f$，所以 $v_{\\max} = \\frac{P}{f} = \\frac{${show(P)}}{${show(f)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$。`,
          ),
          t(
            `$f \\cdot v_{\\max} = ${show(f)} \\times ${show(v, 3)} \\approx ${show(P)}\\ \\mathrm{W}$, the rated power. ✓`,
            `$f \\cdot v_{\\max} = ${show(f)} \\times ${show(v, 3)} \\approx ${show(P)}\\ \\mathrm{W}$，正是额定功率。✓`,
          ),
        ),
      });
    return quantityProblem({
      prompt: t(
        `${head.en} Its greatest speed on a level road is $${qty(v, "m/s", 3)}$. How large is the resistance to its motion?`,
        `${head["zh-CN"]}它在水平路面上的最大速度为 $${qty(v, "m/s", 3)}$。它受到的阻力多大？`,
      ),
      answer: f,
      unit: "N",
      sigFigs: 3,
      mistakes: [
        { value: n(Pn).div(v), why: t("Convert kilowatts to watts first.", "先把千瓦换成瓦。") },
        { value: P.mul(v), why: t("$P = fv_{\\max}$, so divide the power by the speed.", "$P = fv_{\\max}$，要用功率除以速度。") },
      ],
      solution: withCheck(
        t(
          `At top speed the traction equals the resistance: $P = fv_{\\max}$, so $f = \\frac{${show(P)}}{${show(v, 3)}} ${approx(f, 3)} ${qty(f, "N", 3)}$.`,
          `最大速度时牵引力等于阻力：$P = fv_{\\max}$，所以 $f = \\frac{${show(P)}}{${show(v, 3)}} ${approx(f, 3)} ${qty(f, "N", 3)}$。`,
        ),
        t(
          `That is $\\frac{${show(f)}}{${show(m.mul(g10))}} = ${show(n(kn))}$ of the weight, a reasonable share. ✓`,
          `它是车重的 $\\frac{${show(f)}}{${show(m.mul(g10))}} = ${show(n(kn))}$，比例合理。✓`,
        ),
      ),
    });
  },
};

/** runs are a rated power in kW, a mass in t, the resistance in N, and a speed in m/s below the top speed. */
const runs = [
  [60, 2, 2000, 10],
  [80, 4, 4000, 10],
  [90, 3, 3000, 15],
  [100, 5, 2500, 20],
  [120, 4, 4000, 20],
  [50, 2, 2000, 10],
  [150, 10, 5000, 15],
  [72, 3, 2400, 12],
  [30, 1, 1000, 10],
  [200, 8, 4000, 25],
  [40, 2, 1600, 10],
  [96, 4, 2400, 16],
] as const;

const accelAtSpeed: KnowledgePointDef = {
  id: "acceleration-at-constant-power",
  title: t("Acceleration at constant power", "恒定功率下的加速度"),
  explanation: t(
    `Driving at constant power $P$, a vehicle at speed $v$ has traction $F = \\frac{P}{v}$. Newton's second law then gives

$$a = \\frac{F - f}{m} = \\frac{\\frac{P}{v} - f}{m}.$$

As $v$ rises, $F$ falls and so does $a$: the vehicle speeds up ever more gently, approaching $v_{\\max} = \\frac{P}{f}$.

> **Watch out.** At constant power the traction is **not** constant; work it out afresh at each speed.`,
    `以恒定功率 $P$ 行驶的汽车，速度为 $v$ 时牵引力 $F = \\frac{P}{v}$。由牛顿第二定律

$$a = \\frac{F - f}{m} = \\frac{\\frac{P}{v} - f}{m}.$$

$v$ 增大时 $F$ 减小，$a$ 也减小：汽车加速越来越慢，速度趋近于 $v_{\\max} = \\frac{P}{f}$。

> **注意。** 恒定功率下牵引力**不**是恒力，每个速度下都要重新计算。`,
  ),
  generate(rng) {
    const [Pn, mn, fn, vn] = rng.cycle(runs);
    const [P, m, f, v] = [n(Pn).mul(n(1000)), n(mn).mul(n(1000)), n(fn), n(vn)];
    const F = P.div(v);
    const a = F.sub(f).div(m);
    return quantityProblem({
      prompt: t(
        `A vehicle of mass $${qty(n(mn), "t")}$ drives on a level road at its rated power of $${qty(n(Pn), "kW")}$, against a resistance of $${qty(f, "N")}$. What is its acceleration when its speed is $${qty(v, "m/s")}$?`,
        `质量为 $${qty(n(mn), "t")}$ 的汽车以额定功率 $${qty(n(Pn), "kW")}$ 在水平路面上行驶，所受阻力为 $${qty(f, "N")}$。速度为 $${qty(v, "m/s")}$ 时它的加速度多大？`,
      ),
      answer: a,
      unit: "m/s^2",
      sigFigs: 3,
      mistakes: [
        { value: F.div(m), why: t("Subtract the resistance before dividing by the mass.", "要先减去阻力，再除以质量。") },
        { value: P.div(v).sub(f).div(n(mn)), why: t("Convert tonnes to kilograms.", "要把吨换成千克。") },
      ],
      solution: withCheck(
        t(
          `The traction is $F = \\frac{P}{v} = \\frac{${show(P)}}{${show(v)}} = ${show(F)}\\ \\mathrm{N}$, so $a = \\frac{F - f}{m} = \\frac{${show(F)} - ${show(f)}}{${show(m)}} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}$.`,
          `牵引力 $F = \\frac{P}{v} = \\frac{${show(P)}}{${show(v)}} = ${show(F)}\\ \\mathrm{N}$，所以 $a = \\frac{F - f}{m} = \\frac{${show(F)} - ${show(f)}}{${show(m)}} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}$。`,
        ),
        t(
          `$v = ${show(v)}\\ \\mathrm{m/s}$ is below $v_{\\max} = \\frac{P}{f} = ${show(P.div(f), 3)}\\ \\mathrm{m/s}$, so the vehicle is indeed still speeding up. ✓`,
          `$v = ${show(v)}\\ \\mathrm{m/s}$ 小于 $v_{\\max} = \\frac{P}{f} = ${show(P.div(f), 3)}\\ \\mathrm{m/s}$，汽车确实仍在加速。✓`,
        ),
      ),
    });
  },
};

/** starts are a rated power in kW, a mass in t, the resistance in N, a steady acceleration in m/s², and what is asked. */
const starts = [
  [60, 2, 2000, 1, "t"],
  [80, 4, 4000, "0.5", "v"],
  [90, 3, 3000, 1, "t"],
  [100, 5, 2500, "0.5", "v"],
  [120, 4, 4000, 1, "t"],
  [50, 2, 2000, "0.5", "v"],
  [150, 10, 5000, "0.5", "t"],
  [72, 3, 2400, "0.8", "v"],
  [30, 1, 1000, 1, "t"],
  [200, 8, 4000, "0.5", "v"],
  [40, 2, 1600, "0.6", "t"],
  [96, 4, 2400, "0.6", "v"],
] as const;

const steadyStart: KnowledgePointDef = {
  id: "starting-with-steady-acceleration",
  title: t("Starting with steady acceleration", "以恒定加速度启动"),
  explanation: t(
    `A vehicle starts from rest with a **steady acceleration** $a$. Its traction is then constant:

$$F = ma + f.$$

Its power $P = Fv$ grows with the speed, until it reaches the rated power. That ends the steady phase, at speed and time

$$v_1 = \\frac{P}{F} = \\frac{P}{ma + f}, \\qquad t_1 = \\frac{v_1}{a}.$$

After that the power stays at its rating while the traction falls, and the speed creeps up to $v_{\\max} = \\frac{P}{f}$.

> **Watch out.** $v_1$ is **less** than $v_{\\max}$: during the steady phase the traction exceeds the resistance.`,
    `汽车从静止开始以**恒定加速度** $a$ 启动，牵引力不变：

$$F = ma + f.$$

功率 $P = Fv$ 随速度增大，直到达到额定功率，匀加速阶段结束，此时的速度和时间为

$$v_1 = \\frac{P}{F} = \\frac{P}{ma + f}, \\qquad t_1 = \\frac{v_1}{a}.$$

此后功率保持额定值，牵引力减小，速度缓慢增大到 $v_{\\max} = \\frac{P}{f}$。

> **注意。** $v_1$ **小于** $v_{\\max}$：匀加速阶段牵引力大于阻力。`,
  ),
  generate(rng) {
    const [Pn, mn, fn, an, ask] = rng.cycle(starts);
    const [P, m, f, a] = [n(Pn).mul(n(1000)), n(mn).mul(n(1000)), n(fn), n(an)];
    const F = m.mul(a).add(f);
    const v1 = P.div(F);
    const t1 = v1.div(a);
    const head = t(
      `A vehicle of mass $${qty(n(mn), "t")}$ and rated power $${qty(n(Pn), "kW")}$ starts from rest on a level road with a steady acceleration of $${qty(a, "m/s^2")}$, against a resistance of $${qty(f, "N")}$.`,
      `质量为 $${qty(n(mn), "t")}$、额定功率为 $${qty(n(Pn), "kW")}$ 的汽车在水平路面上从静止开始以 $${qty(a, "m/s^2")}$ 的加速度匀加速启动，所受阻力为 $${qty(f, "N")}$。`,
    );
    const work = t(
      `The traction is $F = ma + f = ${show(m)} \\times ${show(a)} + ${show(f)} = ${show(F)}\\ \\mathrm{N}$. The steady phase ends when $Fv = P$: $v_1 = \\frac{${show(P)}}{${show(F)}} ${approx(v1, 3)} ${show(v1, 3)}\\ \\mathrm{m/s}$, at $t_1 = \\frac{v_1}{a} ${approx(t1, 3)} ${show(t1, 3)}\\ \\mathrm{s}$.`,
      `牵引力 $F = ma + f = ${show(m)} \\times ${show(a)} + ${show(f)} = ${show(F)}\\ \\mathrm{N}$。当 $Fv = P$ 时匀加速阶段结束：$v_1 = \\frac{${show(P)}}{${show(F)}} ${approx(v1, 3)} ${show(v1, 3)}\\ \\mathrm{m/s}$，所用时间 $t_1 = \\frac{v_1}{a} ${approx(t1, 3)} ${show(t1, 3)}\\ \\mathrm{s}$。`,
    );
    const check = t(
      `$v_1 \\approx ${show(v1, 3)}\\ \\mathrm{m/s}$ is below $v_{\\max} = \\frac{P}{f} = ${show(P.div(f), 3)}\\ \\mathrm{m/s}$, as it must be. ✓`,
      `$v_1 \\approx ${show(v1, 3)}\\ \\mathrm{m/s}$ 小于 $v_{\\max} = \\frac{P}{f} = ${show(P.div(f), 3)}\\ \\mathrm{m/s}$，理应如此。✓`,
    );
    return ask === "t"
      ? quantityProblem({
          prompt: t(`${head.en} How long can the steady acceleration last?`, `${head["zh-CN"]}匀加速过程能维持多长时间？`),
          answer: t1,
          unit: "s",
          sigFigs: 3,
          mistakes: [
            {
              value: P.div(f).div(a),
              why: t(
                "During the steady phase the traction is $ma + f$, not $f$; the phase ends below $v_{\\max}$.",
                "匀加速阶段牵引力为 $ma + f$，不是 $f$；该阶段结束时速度小于 $v_{\\max}$。",
              ),
            },
            {
              value: P.div(m.mul(a)).div(a),
              why: t("Include the resistance in the traction: $F = ma + f$.", "牵引力要包括阻力：$F = ma + f$。"),
            },
          ],
          solution: withCheck(work, check),
        })
      : quantityProblem({
          prompt: t(`${head.en} What is its speed when the steady acceleration ends?`, `${head["zh-CN"]}匀加速过程结束时的速度多大？`),
          answer: v1,
          unit: "m/s",
          sigFigs: 3,
          mistakes: [
            {
              value: P.div(f),
              why: t(
                "That is the final top speed; the steady phase ends sooner, while traction still exceeds resistance.",
                "那是最终的最大速度，匀加速阶段更早结束，那时牵引力仍大于阻力。",
              ),
            },
            { value: P.div(m.mul(a)), why: t("Include the resistance in the traction: $F = ma + f$.", "牵引力要包括阻力：$F = ma + f$。") },
          ],
          solution: withCheck(work, check),
        });
  },
};

/** startingAVehicle teaches the two ways a vehicle starts: at constant power and with steady acceleration. */
export const startingAVehicle: TopicDef = {
  id: "starting-a-vehicle",
  title: t("Starting a Vehicle", "机车的两种启动方式"),
  summary: t(
    "Find a vehicle's greatest speed from its rated power and the resistance, its acceleration at a given speed at constant power, and how long a steady-acceleration start can last.",
    "由额定功率和阻力求汽车的最大速度，求恒定功率下某速度时的加速度，求匀加速启动能维持的时间和末速度。",
  ),
  strand: "mechanics",
  prerequisites: ["power"],
  encompasses: [],
  intro: t(
    `Why can't a car keep accelerating as long as you press the pedal? Because its engine has a greatest power, and power is force times speed: the faster it goes, the less force the engine can give.

A vehicle can start in two ways. At **constant power**, it pulls hardest at first and its acceleration dies away. With **steady acceleration**, its traction is constant and its power climbs, until the power reaches its limit, after which the first story takes over.

Either way it ends at the same top speed, where the traction has fallen to match the resistance.`,
    `为什么汽车不能只要踩着油门就一直加速？因为发动机有最大功率，而功率等于力乘速度：速度越大，发动机能提供的牵引力就越小。

汽车有两种启动方式。以**恒定功率**启动，开始时牵引力最大，加速度逐渐减小；以**恒定加速度**启动，牵引力不变，功率不断增大，直到达到额定功率，此后就变成前一种情形。

两种方式最终达到同一个最大速度：此时牵引力减小到与阻力相等。`,
  ),
  knowledgePoints: [topSpeed, accelAtSpeed, steadyStart],
};

// Energy of connected bodies

/** atwoods are the heavier and lighter masses in kg and the distance moved in m. */
const atwoods = [
  [3, 1, 2],
  [2, 1, 3],
  [5, 3, 1],
  [4, 1, "1.5"],
  [3, 2, 5],
  [6, 2, 1],
  ["1.5", "0.5", 2],
  [5, 1, 3],
  [4, 2, "2.5"],
  [7, 3, 1],
  [3, 1, 4],
  [2, "0.5", 2],
] as const;

const atwoodEnergy: KnowledgePointDef = {
  id: "speed-of-an-atwood-machine",
  title: t("The speed of an Atwood machine", "跨过定滑轮的两物体的速度"),
  explanation: t(
    `Two masses $M > m$ hang on a light string over a smooth, light pulley. For **the pair together**, only gravity does work, so their total mechanical energy is conserved even though the string does work on each:

$$Mgh - mgh = \\frac{1}{2}(M + m)v^{2}, \\qquad v = \\sqrt{\\frac{2(M - m)gh}{M + m}},$$

where $h$ is the distance each has moved.

> **Watch out.** Energy is conserved for the **system**, not for either mass alone: the string takes energy from $M$ and gives it to $m$. Both move at the same speed.`,
    `质量为 $M > m$ 的两物体用轻绳挂在光滑轻质定滑轮两侧。对**两物体组成的系统**，只有重力做功，所以系统机械能守恒，尽管绳对每个物体都做功：

$$Mgh - mgh = \\frac{1}{2}(M + m)v^{2}, \\qquad v = \\sqrt{\\frac{2(M - m)gh}{M + m}},$$

其中 $h$ 是每个物体移动的距离。

> **注意。** 守恒的是**系统**的机械能，不是单个物体的：绳从 $M$ 取走能量交给 $m$。两物体速度大小相同。`,
  ),
  generate(rng) {
    const [Mn, mn, hn] = rng.cycle(atwoods);
    const [M, m, h] = [n(Mn), n(mn), n(hn)];
    const v = sqrtQ(n(2).mul(M.sub(m)).mul(g10).mul(h).div(M.add(m)));
    return quantityProblem({
      prompt: t(
        `Masses of $${qty(M, "kg")}$ and $${qty(m, "kg")}$ hang on a light string over a smooth, light pulley and are released from rest. How fast are they moving after the heavier one has fallen $${qty(h, "m")}$? Take $g = 10\\ \\mathrm{m/s^{2}}$.`,
        `质量为 $${qty(M, "kg")}$ 和 $${qty(m, "kg")}$ 的两物体用轻绳挂在光滑轻质定滑轮两侧，由静止释放。较重的物体下降 $${qty(h, "m")}$ 时，它们的速度多大？$g$ 取 $10\\ \\mathrm{m/s^{2}}$。`,
      ),
      answer: v,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        {
          value: sqrtQ(n(2).mul(g10).mul(h)),
          why: t(
            "The heavier mass does not fall freely; the lighter one rises and both gain kinetic energy.",
            "较重的物体不是自由下落，较轻的物体在上升，两者都获得动能。",
          ),
        },
        {
          value: sqrtQ(n(2).mul(M.sub(m)).mul(g10).mul(h).div(M)),
          why: t(
            "Both masses move, so the kinetic energy is $\\frac{1}{2}(M + m)v^{2}$.",
            "两个物体都在运动，动能为 $\\frac{1}{2}(M + m)v^{2}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `For the pair, the potential energy lost is $(M - m)gh = ${show(M.sub(m))} \\times 10 \\times ${show(h)} = ${show(M.sub(m).mul(g10).mul(h))}\\ \\mathrm{J}$, and it becomes $\\frac{1}{2}(M + m)v^{2}$:

$$v = \\sqrt{\\frac{2 \\times ${show(M.sub(m).mul(g10).mul(h))}}{${show(M.add(m))}}} ${approx(v, 3)} ${qty(v, "m/s", 3)}.$$`,
          `对系统，减少的重力势能为 $(M - m)gh = ${show(M.sub(m))} \\times 10 \\times ${show(h)} = ${show(M.sub(m).mul(g10).mul(h))}\\ \\mathrm{J}$，全部转化为 $\\frac{1}{2}(M + m)v^{2}$：

$$v = \\sqrt{\\frac{2 \\times ${show(M.sub(m).mul(g10).mul(h))}}{${show(M.add(m))}}} ${approx(v, 3)} ${qty(v, "m/s", 3)}.$$`,
        ),
        t(
          `By forces, $a = \\frac{(M - m)g}{M + m} = ${show(M.sub(m).mul(g10).div(M.add(m)), 3)}\\ \\mathrm{m/s^{2}}$ and $\\sqrt{2ah} \\approx ${show(v, 3)}\\ \\mathrm{m/s}$. ✓`,
          `用受力分析：$a = \\frac{(M - m)g}{M + m} = ${show(M.sub(m).mul(g10).div(M.add(m)), 3)}\\ \\mathrm{m/s^{2}}$，$\\sqrt{2ah} \\approx ${show(v, 3)}\\ \\mathrm{m/s}$。✓`,
        ),
      ),
    });
  },
};

/** tables are the mass on the table and the hanging mass in kg, and the distance fallen in m. */
const tables = [
  [3, 1, 2],
  [4, 1, 1],
  [2, 2, 1],
  [1, 1, 2],
  [3, 2, "1.5"],
  [5, 1, 3],
  [2, "0.5", 1],
  [6, 2, 2],
  [4, 4, "0.5"],
  [1, 3, 1],
  [8, 2, 1],
  [7, 1, 2],
] as const;

const tableEnergy: KnowledgePointDef = {
  id: "block-on-a-table-pulled-by-a-hanging-mass",
  title: t("A block on a table pulled by a hanging mass", "桌面上的物块被悬挂物拉动"),
  explanation: t(
    `A block of mass $M$ on a smooth table is tied by a string over a pulley at the edge to a hanging mass $m$. As $m$ falls $h$, only $m$'s height changes, but **both** move at the same speed. For the system:

$$mgh = \\frac{1}{2}(M + m)v^{2}, \\qquad v = \\sqrt{\\frac{2mgh}{M + m}}.$$

> **Watch out.** The block on the table loses no potential energy, but it still shares the kinetic energy.`,
    `光滑桌面上质量为 $M$ 的物块，用跨过桌边滑轮的细绳与悬挂的质量为 $m$ 的物体相连。$m$ 下降 $h$ 时只有 $m$ 的高度改变，但**两者**速度大小相同。对系统：

$$mgh = \\frac{1}{2}(M + m)v^{2}, \\qquad v = \\sqrt{\\frac{2mgh}{M + m}}.$$

> **注意。** 桌面上的物块没有减少重力势能，但它同样分享动能。`,
  ),
  generate(rng) {
    const [Mn, mn, hn] = rng.cycle(tables);
    const [M, m, h] = [n(Mn), n(mn), n(hn)];
    const v = sqrtQ(n(2).mul(m).mul(g10).mul(h).div(M.add(m)));
    return quantityProblem({
      prompt: t(
        `A $${qty(M, "kg")}$ block on a smooth table is tied by a light string over a smooth pulley at the edge to a hanging $${qty(m, "kg")}$ mass. They are released from rest. How fast are they moving when the hanging mass has fallen $${qty(h, "m")}$? Take $g = 10\\ \\mathrm{m/s^{2}}$.`,
        `光滑桌面上质量为 $${qty(M, "kg")}$ 的物块，用跨过桌边光滑滑轮的轻绳与质量为 $${qty(m, "kg")}$ 的悬挂物相连，由静止释放。悬挂物下降 $${qty(h, "m")}$ 时它们的速度多大？$g$ 取 $10\\ \\mathrm{m/s^{2}}$。`,
      ),
      answer: v,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        {
          value: sqrtQ(n(2).mul(g10).mul(h)),
          why: t("The hanging mass also drags the block, so it falls more slowly than freely.", "悬挂物还要拖动物块，所以比自由下落慢。"),
        },
        {
          value: sqrtQ(n(2).mul(m).mul(g10).mul(h).div(M)),
          why: t(
            "The hanging mass moves too: the kinetic energy is $\\frac{1}{2}(M + m)v^{2}$.",
            "悬挂物也在运动：动能为 $\\frac{1}{2}(M + m)v^{2}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Only the hanging mass loses height: $mgh = ${show(m.mul(g10).mul(h))}\\ \\mathrm{J}$, shared as $\\frac{1}{2}(M + m)v^{2}$:

$$v = \\sqrt{\\frac{2 \\times ${show(m.mul(g10).mul(h))}}{${show(M.add(m))}}} ${approx(v, 3)} ${qty(v, "m/s", 3)}.$$`,
          `只有悬挂物降低了高度：$mgh = ${show(m.mul(g10).mul(h))}\\ \\mathrm{J}$，转化为 $\\frac{1}{2}(M + m)v^{2}$：

$$v = \\sqrt{\\frac{2 \\times ${show(m.mul(g10).mul(h))}}{${show(M.add(m))}}} ${approx(v, 3)} ${qty(v, "m/s", 3)}.$$`,
        ),
        t(
          `By forces, $a = \\frac{mg}{M + m} = ${show(m.mul(g10).div(M.add(m)), 3)}\\ \\mathrm{m/s^{2}}$ and $\\sqrt{2ah} \\approx ${show(v, 3)}\\ \\mathrm{m/s}$. ✓`,
          `用受力分析：$a = \\frac{mg}{M + m} = ${show(m.mul(g10).div(M.add(m)), 3)}\\ \\mathrm{m/s^{2}}$，$\\sqrt{2ah} \\approx ${show(v, 3)}\\ \\mathrm{m/s}$。✓`,
        ),
      ),
    });
  },
};

/** chains are a chain's length and the length hanging over the edge at first, in m. */
const chains = [
  [1, "0.2"],
  [2, "0.5"],
  ["1.5", "0.3"],
  [1, "0.5"],
  [3, 1],
  [2, "0.4"],
  ["1.2", "0.4"],
  ["2.5", "0.5"],
  ["0.8", "0.2"],
  [4, 1],
  ["1.6", "0.6"],
  [2, 1],
] as const;

const chainOffTable: KnowledgePointDef = {
  id: "chain-sliding-off-a-table",
  title: t("A chain sliding off a table", "从桌边滑下的链条"),
  explanation: t(
    `A uniform chain of length $L$ and mass $m$ lies on a smooth table with a length $a$ hanging over the edge. Released, it slides off. Find the potential energy lost from the **centres of mass** of its parts:

- At first the hanging part, mass $\\frac{a}{L}m$, has its centre $\\frac{a}{2}$ below the table top.
- At the end the whole chain hangs, its centre $\\frac{L}{2}$ below.

So the loss is $mg\\frac{L}{2} - \\frac{a}{L}mg\\frac{a}{2} = \\frac{mg(L^{2} - a^{2})}{2L}$, and as the chain leaves the table

$$v = \\sqrt{\\frac{g(L^{2} - a^{2})}{L}}.$$

> **Watch out.** Do not treat the chain as a point falling $L - a$; its parts drop by different amounts. The mass cancels.`,
    `长为 $L$、质量为 $m$ 的均匀链条放在光滑桌面上，有长 $a$ 的一段垂在桌边外。释放后链条滑下。用各部分的**重心**求减少的重力势能：

- 开始时垂下部分质量为 $\\frac{a}{L}m$，重心在桌面下 $\\frac{a}{2}$ 处；
- 最后整条链条竖直垂下，重心在桌面下 $\\frac{L}{2}$ 处。

所以减少的势能为 $mg\\frac{L}{2} - \\frac{a}{L}mg\\frac{a}{2} = \\frac{mg(L^{2} - a^{2})}{2L}$，链条刚离开桌面时

$$v = \\sqrt{\\frac{g(L^{2} - a^{2})}{L}}.$$

> **注意。** 不能把链条当作下落 $L - a$ 的质点，它的各部分下降的高度不同。质量约去了。`,
  ),
  generate(rng) {
    const [Ln, an] = rng.cycle(chains);
    const [L, a] = [n(Ln), n(an)];
    const v = sqrtQ(g10.mul(L.mul(L).sub(a.mul(a))).div(L));
    return quantityProblem({
      prompt: t(
        `A uniform chain $${qty(L, "m")}$ long lies on a smooth table with $${qty(a, "m")}$ of it hanging over the edge. It is released. How fast is it moving just as its end leaves the table? Take $g = 10\\ \\mathrm{m/s^{2}}$.`,
        `长 $${qty(L, "m")}$ 的均匀链条放在光滑桌面上，有 $${qty(a, "m")}$ 垂在桌边外。由静止释放，链条末端刚离开桌面时速度多大？$g$ 取 $10\\ \\mathrm{m/s^{2}}$。`,
      ),
      answer: v,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        {
          value: sqrtQ(n(2).mul(g10).mul(L.sub(a))),
          why: t("The parts of the chain drop by different amounts; use the centres of mass.", "链条各部分下降的高度不同，要用重心计算。"),
        },
        {
          value: sqrtQ(g10.mul(L)),
          why: t("The part that hung at first had already lost some height.", "开始垂下的那段已经降低了一些高度。"),
        },
      ],
      solution: withCheck(
        t(
          `Per kilogram of chain, the potential energy lost is $\\frac{g(L^{2} - a^{2})}{2L} = \\frac{10 \\times (${show(L)}^{2} - ${show(a)}^{2})}{2 \\times ${show(L)}} = ${show(g10.mul(L.mul(L).sub(a.mul(a))).div(n(2).mul(L)), 4)}\\ \\mathrm{J/kg}$, which equals $\\frac{1}{2}v^{2}$. So

$$v = \\sqrt{\\frac{g(L^{2} - a^{2})}{L}} ${approx(v, 3)} ${qty(v, "m/s", 3)}.$$`,
          `每千克链条减少的重力势能为 $\\frac{g(L^{2} - a^{2})}{2L} = \\frac{10 \\times (${show(L)}^{2} - ${show(a)}^{2})}{2 \\times ${show(L)}} = ${show(g10.mul(L.mul(L).sub(a.mul(a))).div(n(2).mul(L)), 4)}\\ \\mathrm{J/kg}$，等于 $\\frac{1}{2}v^{2}$。所以

$$v = \\sqrt{\\frac{g(L^{2} - a^{2})}{L}} ${approx(v, 3)} ${qty(v, "m/s", 3)}.$$`,
        ),
        t(
          `It is less than $\\sqrt{gL} \\approx ${show(sqrtQ(g10.mul(L)), 3)}\\ \\mathrm{m/s}$, the speed if none had hung over at first. ✓`,
          `它小于开始时没有垂下部分时的 $\\sqrt{gL} \\approx ${show(sqrtQ(g10.mul(L)), 3)}\\ \\mathrm{m/s}$。✓`,
        ),
      ),
    });
  },
};

/** energyOfConnectedBodies teaches conservation of mechanical energy for systems of bodies and for chains. */
export const energyOfConnectedBodies: TopicDef = {
  id: "energy-of-connected-bodies",
  title: t("Mechanical Energy of Systems", "系统的机械能守恒"),
  summary: t(
    "Apply conservation of mechanical energy to two bodies joined by a string over a pulley, a block on a table pulled by a hanging mass, and a chain sliding off a table.",
    "对跨过滑轮的两物体、被悬挂物拉动的桌面物块和从桌边滑下的链条，运用系统机械能守恒。",
  ),
  strand: "mechanics",
  prerequisites: ["conservation-of-mechanical-energy", "connected-bodies"],
  encompasses: [],
  intro: t(
    `A string pulling one body and holding back another does work on each, so neither body alone keeps its mechanical energy. But the string takes from one exactly what it gives to the other.

Treat the bodies as one **system**, and the string's work cancels: if only gravity does work, the system's total mechanical energy is conserved. One equation then gives the speed, with no need for the tension.

The same idea handles a chain sliding off a table, as long as we track the height of each part through its centre of mass.`,
    `绳子拉动一个物体、拖住另一个物体，对每个物体都做功，所以单个物体的机械能都不守恒。但绳子从一个物体取走的能量，恰好交给了另一个。

把它们看成一个**系统**，绳的功就相互抵消：只有重力做功时，系统的机械能守恒。一个方程就能求出速度，无需求绳的拉力。

同样的思路也能处理从桌边滑下的链条，只要用重心跟踪各部分的高度。`,
  ),
  knowledgePoints: [atwoodEnergy, tableEnergy, chainOffTable],
};

// Electrostatic induction and shielding

const conductorFacts: readonly Situation[] = [
  {
    q: t(
      "A metal block sits in a uniform electric field and has reached electrostatic equilibrium. What is the field inside the metal?",
      "金属块放在匀强电场中，达到静电平衡。金属内部的电场强度是多少？",
    ),
    a: t("Zero", "为零"),
    wrong: [
      {
        text: t("Equal to the outside field", "等于外电场"),
        why: t(
          "Induced charges set up a field that cancels the outside one inside the metal.",
          "感应电荷产生的电场在金属内部与外电场抵消。",
        ),
      },
      {
        text: t("Twice the outside field", "是外电场的两倍"),
        why: t("The induced field opposes the outside field; it does not add to it.", "感应电荷的电场与外电场方向相反，不是叠加增强。"),
      },
      {
        text: t("Half the outside field", "是外电场的一半"),
        why: t("Free charges keep moving until the field inside is exactly zero.", "自由电荷会一直移动，直到内部场强恰好为零。"),
      },
    ],
    reason: t(
      "Free electrons move until the induced field cancels the outside field: **zero**.",
      "自由电子移动到感应电荷的电场恰好抵消外电场为止：**为零**。",
    ),
  },
  {
    q: t("Where does the net charge on a charged metal ball in equilibrium sit?", "带电金属球达到静电平衡时，净电荷分布在哪里？"),
    a: t("On its outer surface", "外表面上"),
    wrong: [
      {
        text: t("Evenly through its volume", "均匀分布在整个球体内"),
        why: t("Any charge inside would make a field inside, and the field there is zero.", "内部若有电荷就会产生电场，而内部场强为零。"),
      },
      {
        text: t("At its centre", "集中在球心"),
        why: t("Like charges repel and move as far apart as they can: to the surface.", "同种电荷相互排斥，尽量远离，跑到表面。"),
      },
      {
        text: t("On the inner and outer surfaces equally", "内外表面各一半"),
        why: t("A solid ball has no inner surface; all the net charge is outside.", "实心球没有内表面，净电荷全在外表面。"),
      },
    ],
    reason: t("**On its outer surface.**", "**外表面上。**"),
  },
  {
    q: t("On a charged pear-shaped conductor in equilibrium, where is the charge densest?", "带电的梨形导体达到静电平衡时，哪里电荷最密？"),
    a: t("At the sharp, pointed end", "尖端处"),
    wrong: [
      {
        text: t("At the broad, flat end", "宽而平的一端"),
        why: t("Charge crowds where the surface curves most sharply.", "电荷集中在表面弯曲最厉害的地方。"),
      },
      {
        text: t("Evenly everywhere", "处处均匀"),
        why: t("Only a sphere has even charge; elsewhere curvature matters.", "只有球形才均匀，其他形状与弯曲程度有关。"),
      },
      {
        text: t("In the middle of the body", "导体中部"),
        why: t("The net charge lies on the surface, densest at the sharpest curve.", "净电荷在表面，曲率最大处最密。"),
      },
    ],
    reason: t("**At the pointed end**, which is why points discharge into the air.", "**尖端处**，所以尖端容易放电。"),
  },
  {
    q: t("What is the electric field just outside the surface of a conductor in equilibrium?", "静电平衡导体表面外侧附近的电场方向如何？"),
    a: t("Perpendicular to the surface", "垂直于表面"),
    wrong: [
      {
        text: t("Along the surface", "沿表面方向"),
        why: t("A part along the surface would move the surface charges.", "若有沿表面的分量，表面电荷就会移动。"),
      },
      {
        text: t("At $45^{\\circ}$ to the surface", "与表面成 $45^{\\circ}$"),
        why: t("Any part along the surface would move charge, so there is none.", "沿表面的分量会使电荷移动，所以没有。"),
      },
      {
        text: t("Zero everywhere", "处处为零"),
        why: t("Only the field inside is zero; outside a charged conductor there is a field.", "只有内部场强为零，带电导体外部有电场。"),
      },
    ],
    reason: t("The surface is an equipotential: the field is **perpendicular to it**.", "表面是等势面：电场**垂直于表面**。"),
  },
  {
    q: t("How do the potentials at different points of a conductor in equilibrium compare?", "静电平衡导体上各点的电势有什么关系？"),
    a: t("They are all equal", "都相等"),
    wrong: [
      {
        text: t("Highest where the charge is densest", "电荷最密处电势最高"),
        why: t(
          "With no field inside, no work is done moving a charge in it: equal potential.",
          "内部场强为零，在其中移动电荷不做功：电势相等。",
        ),
      },
      {
        text: t("Highest at the centre", "中心电势最高"),
        why: t("The whole conductor is one equipotential body.", "整个导体是一个等势体。"),
      },
      { text: t("Zero everywhere", "处处为零"), why: t("Equal, but not necessarily zero.", "相等，但不一定为零。") },
    ],
    reason: t("The conductor is **an equipotential body**.", "导体是**等势体**。"),
  },
  {
    q: t(
      "Why can a person sit safely inside a closed metal cage struck by artificial lightning?",
      "人为什么能安全地坐在被人工闪电击中的封闭金属笼中？",
    ),
    a: t("The field inside a closed conductor is zero: electrostatic shielding", "封闭导体内部场强为零：静电屏蔽"),
    wrong: [
      {
        text: t("Metal does not conduct the lightning", "金属不导电"),
        why: t("Metal conducts well; the charge flows over the outside.", "金属导电性很好，电荷沿外表面流走。"),
      },
      {
        text: t("The cage stores all the charge inside", "笼子把电荷储存在内部"),
        why: t("Charge stays on the outer surface.", "电荷留在外表面。"),
      },
      {
        text: t("Air inside the cage is an insulator", "笼内空气是绝缘体"),
        why: t("The protection comes from the conductor, not the air.", "起保护作用的是导体，不是空气。"),
      },
    ],
    reason: t("**Electrostatic shielding**: no field inside a closed conductor.", "**静电屏蔽**：封闭导体内部没有电场。"),
  },
  {
    q: t("Why do workers on live high-voltage lines wear suits woven with metal threads?", "带电作业的工人为什么穿含金属丝的屏蔽服？"),
    a: t("The suit shields the body from the strong field", "屏蔽服屏蔽强电场，保护人体"),
    wrong: [
      {
        text: t("Metal threads insulate the worker", "金属丝使工人绝缘"),
        why: t("Metal conducts; it is the conducting shell that shields.", "金属导电，起屏蔽作用的是导体外壳。"),
      },
      { text: t("They keep the worker warm", "为了保暖"), why: t("The purpose is electrical: shielding.", "目的是电学上的屏蔽。") },
      {
        text: t("They make the worker's potential zero", "使工人电势为零"),
        why: t("The worker is at the line's potential; the field inside the suit is what is zero.", "工人与导线等电势，为零的是服内场强。"),
      },
    ],
    reason: t("**The suit shields** the body: the field inside it is nearly zero.", "**屏蔽服屏蔽**电场：服内场强几乎为零。"),
  },
  {
    q: t("Why do lightning rods have pointed tips?", "避雷针为什么做成尖的？"),
    a: t("Charge is dense at a point, so it discharges gradually into the air", "尖端电荷密集，能逐渐向空气放电"),
    wrong: [
      {
        text: t("A point attracts fewer charges", "尖端吸引的电荷少"),
        why: t("A point concentrates charge, which leaks away by point discharge.", "尖端集中电荷，通过尖端放电泄走。"),
      },
      {
        text: t("A point is lighter and cheaper", "尖的更轻更便宜"),
        why: t("The shape matters electrically, through point discharge.", "形状的作用是电学上的：尖端放电。"),
      },
      {
        text: t("A point shields the building inside it", "尖端把建筑屏蔽在里面"),
        why: t(
          "A rod is not a closed shell; it works by point discharge and leading charge to earth.",
          "避雷针不是封闭外壳，它靠尖端放电并把电荷导入大地。",
        ),
      },
    ],
    reason: t("**Point discharge** neutralises charge in the cloud gradually.", "**尖端放电**逐渐中和云中电荷。"),
  },
  {
    q: t("Why are high-voltage equipment parts made with smooth, rounded surfaces?", "高压设备的导体为什么做得光滑圆润？"),
    a: t("To avoid point discharge, which wastes energy", "避免尖端放电造成能量损失"),
    wrong: [
      { text: t("To increase point discharge", "为了增强尖端放电"), why: t("Rounded surfaces reduce it.", "圆滑表面减弱尖端放电。") },
      {
        text: t("To shield the inside", "为了屏蔽内部"),
        why: t("Smoothness is about avoiding sharp points, not shielding.", "光滑是为了避免尖端，不是屏蔽。"),
      },
      { text: t("Only for appearance", "只是为了美观"), why: t("It has an electrical purpose.", "有电学上的目的。") },
    ],
    reason: t("**To avoid point discharge** (corona loss).", "**避免尖端放电**（电晕损耗）。"),
  },
  {
    q: t(
      "A sensitive instrument is enclosed in an earthed metal box. What does the box do?",
      "精密仪器装在接地的金属盒中。金属盒起什么作用？",
    ),
    a: t("It shields the instrument from outside fields", "屏蔽外电场对仪器的影响"),
    wrong: [
      {
        text: t("It charges the instrument", "使仪器带电"),
        why: t("A shield keeps fields out; it does not charge what is inside.", "屏蔽是阻挡电场，不是使内部带电。"),
      },
      {
        text: t("It concentrates outside fields on the instrument", "把外电场集中到仪器上"),
        why: t("Inside a closed conductor the field is zero.", "封闭导体内部场强为零。"),
      },
      {
        text: t("Nothing; metal boxes let fields through", "没有作用，金属盒让电场通过"),
        why: t("Static fields do not get through a closed conductor.", "静电场不能穿过封闭导体。"),
      },
    ],
    reason: t("**Electrostatic shielding.**", "**静电屏蔽。**"),
  },
  {
    q: t(
      "A charge is placed inside a hollow metal shell that is earthed. What is the field outside the shell due to it?",
      "接地的空心金属壳内放一个电荷。壳外由它产生的电场如何？",
    ),
    a: t("Zero: an earthed shell also shields the outside", "为零：接地的壳也能屏蔽外部"),
    wrong: [
      {
        text: t("The same as without the shell", "与没有壳时相同"),
        why: t("Earthing removes the induced charge on the outer surface.", "接地后外表面的感应电荷被导走。"),
      },
      { text: t("Twice as strong", "增强为两倍"), why: t("The earthed shell cancels the field outside.", "接地的壳抵消了外部电场。") },
      {
        text: t("Pointing inward everywhere", "处处指向内部"),
        why: t("With the outer surface uncharged, there is no field outside.", "外表面不带电，外部没有电场。"),
      },
    ],
    reason: t("With the shell earthed, **no field outside**.", "壳接地后，**外部没有电场**。"),
  },
  {
    q: t("A car is struck by lightning. Where is it safest to be?", "汽车遭雷击时，在哪里最安全？"),
    a: t("Inside the closed metal car body", "封闭的金属车厢内"),
    wrong: [
      {
        text: t("Standing next to the car, touching it", "站在车旁并接触车身"),
        why: t("The charge flows over the outside, through anyone touching it.", "电荷沿外表面流动，会经过接触车身的人。"),
      },
      { text: t("Lying under the car", "躺在车底下"), why: t("That is outside the metal shell.", "那在金属外壳之外。") },
      { text: t("On the car's roof", "车顶上"), why: t("That is on the outer surface, where the charge flows.", "那是电荷流过的外表面。") },
    ],
    reason: t("**Inside the metal body**: it shields the occupants.", "**金属车厢内**：车身起屏蔽作用。"),
  },
];

const conductorUses: KnowledgePointDef = {
  id: "conductors-in-equilibrium-and-their-uses",
  title: t("Conductors in equilibrium and their uses", "静电平衡导体及其应用"),
  explanation: t(
    `Put a conductor in an electric field and its free electrons move until the field of the induced charges cancels the outside field everywhere inside. The conductor is then in **electrostatic equilibrium**:

- the field **inside** is zero, and the conductor is an **equipotential** body;
- the net charge lies on the **outer surface**, densest at sharp points;
- the field just outside is **perpendicular** to the surface.

Uses follow: a closed metal shell keeps fields out (**electrostatic shielding**); sharp points leak charge into the air (**point discharge**, as in lightning rods), so high-voltage parts are made smooth.

> **Watch out.** "Zero field inside" means the **total** field. The induced charges do make a field inside; it just cancels the outside field.`,
    `把导体放入电场中，自由电子移动，直到感应电荷的电场在导体内部处处与外电场抵消。这时导体处于**静电平衡**状态：

- 导体**内部**场强为零，整个导体是**等势体**；
- 净电荷分布在**外表面**，尖端处最密；
- 表面外侧附近的电场**垂直**于表面。

由此有许多应用：封闭的金属壳把电场挡在外面（**静电屏蔽**）；尖端向空气放电（**尖端放电**，如避雷针），所以高压设备做得光滑。

> **注意。** "内部场强为零"指的是**合**场强。感应电荷在内部确实产生电场，只是与外电场抵消了。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      conductorFacts,
      t(
        "Recall the three facts of equilibrium: zero field inside, charge on the surface, field perpendicular to it.",
        "回想静电平衡的三个结论：内部场强为零，电荷在表面，表面电场垂直于表面。",
      ),
    ),
};

const inducedCats = {
  pos: {
    name: t("Positive", "带正电"),
    not: t(
      "Like charges are pushed to the far side; unlike charges are drawn to the near side.",
      "同种电荷被推到远端，异种电荷被吸到近端。",
    ),
  },
  neg: {
    name: t("Negative", "带负电"),
    not: t(
      "Like charges are pushed to the far side; unlike charges are drawn to the near side.",
      "同种电荷被推到远端，异种电荷被吸到近端。",
    ),
  },
  none: {
    name: t("Uncharged", "不带电"),
    not: t(
      "Ask whether any charge was drawn there, or left behind after the bodies were separated.",
      "看是否有电荷被吸引到那里，或分开后留下了电荷。",
    ),
  },
} as const;

const inducedCases: readonly Case<keyof typeof inducedCats>[] = [
  {
    q: t(
      "A positively charged rod is held near end A of an uncharged metal bar on an insulating stand. What is the charge on end A?",
      "带正电的棒靠近放在绝缘支架上的不带电金属杆的 A 端。A 端带什么电？",
    ),
    k: "neg",
    reason: t("Electrons are drawn to the near end: **negative**.", "电子被吸引到近端：**带负电**。"),
  },
  {
    q: t(
      "A positively charged rod is held near end A of an uncharged metal bar on an insulating stand. What is the charge on the far end B?",
      "带正电的棒靠近放在绝缘支架上的不带电金属杆的 A 端。远端 B 带什么电？",
    ),
    k: "pos",
    reason: t("Electrons left the far end: **positive**.", "电子离开了远端：**带正电**。"),
  },
  {
    q: t(
      "A negatively charged rod is held near end A of an uncharged metal bar on an insulating stand. What is the charge on end A?",
      "带负电的棒靠近放在绝缘支架上的不带电金属杆的 A 端。A 端带什么电？",
    ),
    k: "pos",
    reason: t("Electrons are pushed away from the near end: **positive**.", "电子被推离近端：**带正电**。"),
  },
  {
    q: t(
      "A negatively charged rod is held near end A of an uncharged metal bar on an insulating stand. What is the charge on the far end B?",
      "带负电的棒靠近放在绝缘支架上的不带电金属杆的 A 端。远端 B 带什么电？",
    ),
    k: "neg",
    reason: t("Electrons are pushed to the far end: **negative**.", "电子被推到远端：**带负电**。"),
  },
  {
    q: t(
      "Two touching metal spheres stand on insulators; a positive rod is brought near sphere A, the spheres are pulled apart, then the rod is removed. What is the charge on A?",
      "两个接触的金属球放在绝缘支架上，带正电的棒靠近 A 球，先把两球分开，再移走棒。A 球带什么电？",
    ),
    k: "neg",
    reason: t("A was the near side and kept its extra electrons: **negative**.", "A 在近端，保留了多出的电子：**带负电**。"),
  },
  {
    q: t(
      "Two touching metal spheres stand on insulators; a positive rod is brought near sphere A, the spheres are pulled apart, then the rod is removed. What is the charge on the far sphere B?",
      "两个接触的金属球放在绝缘支架上，带正电的棒靠近 A 球，先把两球分开，再移走棒。远处的 B 球带什么电？",
    ),
    k: "pos",
    reason: t("B lost electrons to A: **positive**.", "B 的电子跑到了 A：**带正电**。"),
  },
  {
    q: t(
      "A positive rod is held near an uncharged metal sphere on an insulator, which is briefly touched by a finger and then the finger and rod are removed. What is the sphere's charge?",
      "带正电的棒靠近放在绝缘支架上的不带电金属球，用手指摸一下球后移开手指，再移走棒。球带什么电？",
    ),
    k: "neg",
    reason: t(
      "Electrons came up from the earth through the finger and stayed: **negative**.",
      "电子经手指从大地流上来并留下：**带负电**。",
    ),
  },
  {
    q: t(
      "A negative rod is held near an uncharged metal sphere on an insulator, which is briefly touched by a finger and then the finger and rod are removed. What is the sphere's charge?",
      "带负电的棒靠近放在绝缘支架上的不带电金属球，用手指摸一下球后移开手指，再移走棒。球带什么电？",
    ),
    k: "pos",
    reason: t("Electrons were pushed to earth through the finger: **positive**.", "电子经手指被推入大地：**带正电**。"),
  },
  {
    q: t(
      "A charged rod is brought near an uncharged metal bar on an insulating stand and then taken away, without anything touching. What is the bar's charge afterwards?",
      "带电棒靠近放在绝缘支架上的不带电金属杆，然后移走，期间没有接触。之后金属杆带什么电？",
    ),
    k: "none",
    reason: t("The charges spread back evenly: **uncharged**.", "电荷重新均匀分布：**不带电**。"),
  },
  {
    q: t(
      "A hollow, uncharged metal can is placed near a charged sphere. What is the charge on the inner surface of the can?",
      "不带电的空心金属罐放在带电球附近。罐的内表面带什么电？",
    ),
    k: "none",
    reason: t(
      "With no charge inside the can, induced charge appears only on the outer surface: **uncharged**.",
      "罐内没有电荷，感应电荷只出现在外表面：**不带电**。",
    ),
  },
  {
    q: t(
      "A positive charge hangs inside a hollow metal can, not touching it. What is the charge on the can's inner surface?",
      "一个正电荷悬在空心金属罐内，不与罐接触。罐的内表面带什么电？",
    ),
    k: "neg",
    reason: t("The inner surface carries the opposite charge: **negative**.", "内表面带等量异种电荷：**带负电**。"),
  },
  {
    q: t(
      "A positive charge hangs inside an uncharged hollow metal can on an insulator, not touching it. What is the charge on the can's outer surface?",
      "一个正电荷悬在放在绝缘支架上的不带电空心金属罐内，不与罐接触。罐的外表面带什么电？",
    ),
    k: "pos",
    reason: t("The electrons went to the inner surface, leaving the outer surface **positive**.", "电子跑到内表面，外表面**带正电**。"),
  },
];

const inducedCharges: KnowledgePointDef = {
  id: "charges-induced-on-a-conductor",
  title: t("Charges induced on a conductor", "导体上的感应电荷"),
  explanation: t(
    `Bring a charged body near a conductor and its free electrons move: **unlike** charge gathers on the **near** side and **like** charge on the **far** side. This is **electrostatic induction**.

- If the conductor is split, or earthed, **while** the charged body is near, the separated charges stay when it is taken away.
- If the charged body is simply removed, the charges spread back and the conductor is uncharged again.
- A charge inside a hollow conductor induces opposite charge on the inner surface, and like charge on the outer one (unless it is earthed).

> **Watch out.** Earthing removes the charge that is **pushed away**, so a body earthed near a positive rod is left **negative**, whichever point is touched.`,
    `带电体靠近导体时，导体中的自由电子移动：**异种**电荷聚集在**近端**，**同种**电荷聚集在**远端**。这就是**静电感应**。

- 若带电体还在附近时就把导体分开或接地，移走带电体后分开的电荷保留下来；
- 若只是移走带电体，电荷重新均匀分布，导体又不带电；
- 空心导体内的电荷在内表面感应出异种电荷，在外表面感应出同种电荷（除非接地）。

> **注意。** 接地导走的是**被排斥**的电荷，所以在正电棒附近接地的物体最后**带负电**，与摸哪一点无关。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      inducedCats,
      inducedCases,
      t(
        "Unlike charge is drawn near, like charge is pushed far or to earth; then ask what stays after separating.",
        "异种电荷被吸到近端，同种电荷被推到远端或入地；再看分开后留下什么。",
      ),
    ),
};

/** nears are a point charge in nC and its distance from the centre of an uncharged conductor in cm. */
const nears = [
  [2, 10],
  [4, 20],
  [3, 30],
  [5, 10],
  [8, 40],
  [1, 5],
  [6, 30],
  [9, 30],
  [2, 20],
  [4, 10],
  [10, 50],
  [3, 15],
] as const;

const inducedField: KnowledgePointDef = {
  id: "field-of-induced-charges-inside",
  title: t("The field of the induced charges inside", "感应电荷在导体内部的电场"),
  explanation: t(
    `A point charge $Q$ is placed a distance $r$ from a point P inside a conductor in equilibrium. The **total** field at P is zero, so the field of the induced charges at P exactly cancels the field of $Q$:

$$E_{\\text{induced}} = k\\frac{Q}{r^{2}},$$

pointing **towards** $Q$ if $Q$ is positive (opposite to $Q$'s own field there). Here $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^{2}/C^{2}}$.

> **Watch out.** The induced charges are spread over the surface, so their field cannot be found from their own distances directly; use the fact that the total is zero.`,
    `点电荷 $Q$ 到处于静电平衡的导体内部一点 P 的距离为 $r$。P 点的**合**场强为零，所以感应电荷在 P 点产生的电场恰好与 $Q$ 的电场抵消：

$$E_{\\text{感}} = k\\frac{Q}{r^{2}},$$

若 $Q$ 为正，方向**指向** $Q$（与 $Q$ 在该点的电场相反）。其中 $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^{2}/C^{2}}$。

> **注意。** 感应电荷分布在表面上，不能直接用它们的距离计算场强；要利用合场强为零这一结论。`,
  ),
  generate(rng) {
    const [qn, rn] = rng.cycle(nears);
    const Qc = n(qn).mul(n("0.000000001"));
    const r = n(rn).div(n(100));
    const k = n("9000000000");
    const E = k.mul(Qc).div(r.mul(r));
    return quantityProblem({
      prompt: t(
        `A point charge of $+${qty(n(qn), "nC")}$ is placed $${qty(n(rn), "cm")}$ from the centre O of an uncharged metal ball, outside the ball. Once equilibrium is reached, how strong is the field at O due to the charges induced on the ball? Take $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^{2}/C^{2}}$.`,
        `电荷量为 $+${qty(n(qn), "nC")}$ 的点电荷放在不带电金属球外、离球心 O $${qty(n(rn), "cm")}$ 处。达到静电平衡后，球上的感应电荷在 O 点产生的场强多大？$k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^{2}/C^{2}}$。`,
      ),
      answer: E,
      unit: "N/C",
      sigFigs: 3,
      mistakes: [
        {
          value: k.mul(Qc).div(r),
          why: t("The field of a point charge falls off as $\\frac{1}{r^{2}}$.", "点电荷的场强与 $r^{2}$ 成反比。"),
        },
        { value: k.mul(Qc).div(r.mul(r)).mul(n(10000)), why: t("Put the distance in metres.", "距离要用米。") },
      ],
      solution: withCheck(
        t(
          `Inside the ball the total field is zero, so the induced charges' field at O cancels that of the point charge: $E = k\\frac{Q}{r^{2}} = \\frac{9.0 \\times 10^{9} \\times ${show(n(qn))} \\times 10^{-9}}{${show(r)}^{2}} ${approx(E, 3)} ${qty(E, "N/C", 3)}$, pointing towards the charge.`,
          `球内合场强为零，感应电荷在 O 点的场强与点电荷的场强抵消：$E = k\\frac{Q}{r^{2}} = \\frac{9.0 \\times 10^{9} \\times ${show(n(qn))} \\times 10^{-9}}{${show(r)}^{2}} ${approx(E, 3)} ${qty(E, "N/C", 3)}$，方向指向点电荷。`,
        ),
        t(
          `The two fields at O are equal and opposite, adding to the zero field inside a conductor. ✓`,
          `O 点两个场强等大反向，合场强为零，与导体内部场强为零相符。✓`,
        ),
      ),
    });
  },
};

/** electrostaticInductionAndShielding teaches conductors in electrostatic equilibrium, induced charges, shielding and point discharge. */
export const electrostaticInductionAndShielding: TopicDef = {
  id: "electrostatic-induction-and-shielding",
  title: t("Electrostatic Induction and Shielding", "静电感应与静电屏蔽"),
  summary: t(
    "State the properties of a conductor in electrostatic equilibrium and their uses in shielding and lightning rods, find the charges induced on conductors, and the field of induced charges inside.",
    "了解静电平衡导体的特点及其在静电屏蔽、避雷针中的应用，判断导体上的感应电荷，求感应电荷在导体内部的场强。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-field-strength"],
  encompasses: [],
  intro: t(
    `A car is one of the safest places to be in a thunderstorm, and not because of its rubber tyres. Its metal body is a conductor, and the field inside a closed conductor is zero.

When a conductor meets an electric field, its free electrons move until the field they create cancels the outside one inside the metal. Charge piles up on the surface, most at sharp points, and the whole conductor ends at one potential.

These few facts explain shielded cables and protective suits, why lightning rods are pointed, and why high-voltage parts are smooth and round.`,
    `雷雨中，汽车里是最安全的地方之一，但原因并不是橡胶轮胎，而是金属车身：封闭导体内部的电场为零。

导体处于电场中时，自由电子移动，直到它们产生的电场在金属内部与外电场抵消。电荷堆积在表面，尖端处最多，整个导体处于同一电势。

这几条结论解释了屏蔽线和屏蔽服，也解释了避雷针为什么是尖的、高压设备为什么光滑圆润。`,
  ),
  knowledgePoints: [conductorUses, inducedCharges, inducedField],
};

// The multimeter

const meterUse: readonly Situation[] = [
  {
    q: t(
      "When a multimeter measures a current or a voltage, which way must the current pass through it?",
      "用多用电表测电流或电压时，电流应怎样通过电表？",
    ),
    a: t("In at the red lead, out at the black", "从红表笔流入，黑表笔流出"),
    wrong: [
      {
        text: t("In at the black lead, out at the red", "从黑表笔流入，红表笔流出"),
        why: t("The red lead goes to the higher potential.", "红表笔接高电势一端。"),
      },
      { text: t("Either way", "哪个方向都可以"), why: t("A moving-coil meter's needle swings backwards if reversed.", "接反时指针反偏。") },
      {
        text: t("In at both leads", "从两支表笔同时流入"),
        why: t("Current passes through the meter from one lead to the other.", "电流从一支表笔流入，另一支流出。"),
      },
    ],
    reason: t("**Red in, black out** for currents and voltages.", "测电流、电压时**红进黑出**。"),
  },
  {
    q: t(
      "On the ohms range, which lead is connected to the positive terminal of the meter's internal battery?",
      "欧姆挡中，哪支表笔接内部电池的正极？",
    ),
    a: t("The black lead", "黑表笔"),
    wrong: [
      {
        text: t("The red lead", "红表笔"),
        why: t("Current still enters at red, so it leaves the battery through black.", "电流仍从红表笔流入，所以从黑表笔流出电池。"),
      },
      {
        text: t("Neither; there is no battery", "都不接，没有电池"),
        why: t("The ohms range needs an internal battery to drive a current.", "欧姆挡需要内部电池提供电流。"),
      },
      { text: t("Both", "两支都接"), why: t("One lead goes to each terminal.", "两支表笔分别接两极。") },
    ],
    reason: t(
      "Current leaves the meter by black and returns by red: **black** is on the battery's positive.",
      "电流从黑表笔流出、红表笔流入：**黑表笔**接电池正极。",
    ),
  },
  {
    q: t("What must be done every time the ohms range is changed?", "每次换欧姆挡后必须做什么？"),
    a: t("Touch the leads together and zero the ohms reading", "两表笔短接，重新进行欧姆调零"),
    wrong: [
      {
        text: t("Nothing", "什么都不用做"),
        why: t("Each range has a different internal resistance, so zero must be reset.", "每个挡位内阻不同，必须重新调零。"),
      },
      { text: t("Reverse the leads", "交换表笔"), why: t("The leads stay in their sockets.", "表笔不用交换。") },
      {
        text: t("Set the pointer screw to the left end", "调机械零点螺丝使指针指左端"),
        why: t(
          "Mechanical zero is set once, before use; ohms zero is set after each range change.",
          "机械调零只在使用前调一次，换挡后要做的是欧姆调零。",
        ),
      },
    ],
    reason: t("**Ohms zero** after each change of range.", "每次换挡都要**欧姆调零**。"),
  },
  {
    q: t("Before measuring a resistor in a circuit with the ohms range, what must be done?", "用欧姆挡测电路中的电阻前，必须怎样做？"),
    a: t("Disconnect it from the circuit and its power supply", "把它从电路中断开，并断开电源"),
    wrong: [
      {
        text: t("Leave the circuit switched on", "让电路保持通电"),
        why: t("Outside currents spoil the reading and can damage the meter.", "外部电流会影响读数，还可能损坏电表。"),
      },
      {
        text: t("Connect it in series with the meter while the circuit runs", "电路工作时把它与电表串联"),
        why: t("The ohms range uses its own battery; the resistor must be isolated.", "欧姆挡用自己的电池，电阻必须单独测量。"),
      },
      {
        text: t("Hold both ends with your fingers for a good contact", "用手捏住两端以接触良好"),
        why: t("Your body's resistance would be in parallel.", "人体电阻会与之并联。"),
      },
    ],
    reason: t("**Isolate the resistor** before measuring it.", "测量前要**把电阻断开**。"),
  },
  {
    q: t(
      "On the ohms range, why must you not hold both metal ends of the resistor with your hands?",
      "用欧姆挡测电阻时，为什么不能用手同时捏住电阻两端的金属部分？",
    ),
    a: t("The body's resistance would be in parallel and make the reading too small", "人体电阻与之并联，读数偏小"),
    wrong: [
      {
        text: t("You would get a dangerous shock", "会触电"),
        why: t("The meter's battery is only a few volts; the problem is accuracy.", "电表电池只有几伏，问题在于准确性。"),
      },
      {
        text: t("The reading would be too large", "读数偏大"),
        why: t("A parallel path lowers the total resistance.", "并联支路使总电阻变小。"),
      },
      {
        text: t("It would reverse the current", "会使电流反向"),
        why: t("It adds a parallel path; it does not reverse anything.", "只是增加了并联支路，不会反向。"),
      },
    ],
    reason: t("The body adds **a parallel path**: the reading is too small.", "人体形成**并联支路**：读数偏小。"),
  },
  {
    q: t(
      "On the ohms range, the needle hardly moves from the left end. What should you do?",
      "用欧姆挡测量时指针几乎不偏转（停在左端附近）。应该怎样做？",
    ),
    a: t("Switch to a larger multiplier, zero again, and remeasure", "换用倍率更大的挡，重新调零后再测"),
    wrong: [
      {
        text: t("Switch to a smaller multiplier", "换用倍率更小的挡"),
        why: t(
          "A small deflection means a large resistance; a larger multiplier brings the needle towards the middle.",
          "偏角小说明电阻大，换大倍率才能使指针靠近中央。",
        ),
      },
      { text: t("Read it as it is", "直接读数"), why: t("Readings near the left end are very inaccurate.", "左端附近读数误差很大。") },
      {
        text: t("Switch to a larger multiplier but skip zeroing", "换大倍率但不调零"),
        why: t("Every range change needs ohms zero.", "每次换挡都要欧姆调零。"),
      },
    ],
    reason: t("Large resistance: **larger multiplier**, then zero again.", "电阻大：**换大倍率**，再重新调零。"),
  },
  {
    q: t(
      "On the ohms range, the needle swings almost to the right end. What should you do?",
      "用欧姆挡测量时指针偏转到右端附近。应该怎样做？",
    ),
    a: t("Switch to a smaller multiplier, zero again, and remeasure", "换用倍率更小的挡，重新调零后再测"),
    wrong: [
      {
        text: t("Switch to a larger multiplier", "换用倍率更大的挡"),
        why: t("A large deflection means a small resistance; use a smaller multiplier.", "偏角大说明电阻小，要换小倍率。"),
      },
      {
        text: t("Read it as it is", "直接读数"),
        why: t("The scale is crowded near the right end, so readings there are rough.", "右端附近刻度很密，读数不准。"),
      },
      {
        text: t("Reverse the leads", "交换表笔"),
        why: t("A resistor has no direction; the range is the problem.", "电阻没有方向，问题在挡位。"),
      },
    ],
    reason: t("Small resistance: **smaller multiplier**, then zero again.", "电阻小：**换小倍率**，再重新调零。"),
  },
  {
    q: t(
      "On the ×100 range, the needle points to 15 on the ohms scale. What is the resistance?",
      "用 ×100 挡测量，指针指在欧姆刻度 15 处。电阻是多少？",
    ),
    a: t("$1500\\ \\Omega$", "$1500\\ \\Omega$"),
    wrong: [
      {
        text: t("$15\\ \\Omega$", "$15\\ \\Omega$"),
        why: t("Multiply the scale reading by the range's multiplier.", "刻度读数要乘以倍率。"),
      },
      { text: t("$150\\ \\Omega$", "$150\\ \\Omega$"), why: t("The multiplier is 100, not 10.", "倍率是 100，不是 10。") },
      { text: t("$0.15\\ \\Omega$", "$0.15\\ \\Omega$"), why: t("Multiply, do not divide.", "要乘，不是除。") },
    ],
    reason: t("$15 \\times 100$: **$1500\\ \\Omega$**.", "$15 \\times 100$：**$1500\\ \\Omega$**。"),
  },
  {
    q: t("After using a multimeter, where should the selector switch be left?", "多用电表用完后，选择开关应置于何处？"),
    a: t("At OFF, or the highest AC voltage range", "OFF 挡或交流电压最高挡"),
    wrong: [
      { text: t("On the ohms range", "欧姆挡"), why: t("Touching leads would drain the battery.", "表笔相碰会耗电。") },
      {
        text: t("On the smallest current range", "最小电流挡"),
        why: t("A careless next use could burn out the meter.", "下次不慎使用可能烧坏电表。"),
      },
      { text: t("Anywhere", "随便哪里"), why: t("A safe position protects the meter.", "放在安全挡位可以保护电表。") },
    ],
    reason: t("**OFF or the highest AC voltage range.**", "**OFF 挡或交流电压最高挡。**"),
  },
  {
    q: t("Why is the ohms scale of a multimeter not evenly spaced?", "多用电表的欧姆刻度为什么不均匀？"),
    a: t(
      "The current $I = \\frac{E}{R_{\\text{in}} + R_x}$ is not proportional to $R_x$",
      "电流 $I = \\frac{E}{R_{\\text{内}} + R_x}$ 与 $R_x$ 不成正比",
    ),
    wrong: [
      {
        text: t("Because of friction in the needle", "因为指针有摩擦"),
        why: t("The spacing follows from the circuit, not from friction.", "刻度分布由电路决定，与摩擦无关。"),
      },
      {
        text: t("Because the battery runs down", "因为电池会耗尽"),
        why: t("The scale is printed for the formula, whatever the battery.", "刻度按公式印制，与电池无关。"),
      },
      {
        text: t("It is evenly spaced", "它是均匀的"),
        why: t("Zero is at the right, infinity at the left, crowded towards the left.", "零在右端，无穷大在左端，越往左越密。"),
      },
    ],
    reason: t(
      "$I$ depends on $R_x$ through $\\frac{1}{R_{\\text{in}} + R_x}$: **not proportional**.",
      "$I$ 与 $R_x$ 的关系是 $\\frac{1}{R_{\\text{内}} + R_x}$：**不成正比**。",
    ),
  },
  {
    q: t("Where is zero on the ohms scale of a multimeter?", "多用电表欧姆刻度的零点在哪里？"),
    a: t("At the right end, where the current is full scale", "在右端，即电流满偏处"),
    wrong: [
      {
        text: t("At the left end", "在左端"),
        why: t("Zero resistance gives the largest current, at the right.", "电阻为零时电流最大，在右端。"),
      },
      {
        text: t("In the middle", "在中间"),
        why: t("The middle marks a resistance equal to the meter's internal resistance.", "中央刻度对应的电阻等于内阻。"),
      },
      { text: t("There is no zero", "没有零点"), why: t("Touching the leads together gives zero.", "两表笔短接就是零。") },
    ],
    reason: t("**At the right end**: zero resistance, full current.", "**在右端**：电阻为零，电流满偏。"),
  },
  {
    q: t(
      "To test a diode, the ohms range gives a small reading with the red lead on end A and a large one with it on end B. Which end is the diode's positive (anode)?",
      "用欧姆挡测二极管，红表笔接 A 端时读数小，接 B 端时读数大。哪端是二极管的正极？",
    ),
    a: t("End B", "B 端"),
    wrong: [
      {
        text: t("End A", "A 端"),
        why: t(
          "On the ohms range current leaves by the black lead, so the low reading means black is on the anode.",
          "欧姆挡电流从黑表笔流出，读数小说明黑表笔接正极。",
        ),
      },
      { text: t("Either end", "哪端都可以"), why: t("A diode conducts one way only.", "二极管单向导电。") },
      { text: t("It cannot be told", "无法判断"), why: t("The two readings tell it.", "两次读数就能判断。") },
    ],
    reason: t(
      "Small reading: black (current out) on the anode, red on A, so **B** is the anode.",
      "读数小时黑表笔（电流流出）接正极，红表笔接 A，所以 **B 端**是正极。",
    ),
  },
];

const usingMultimeter: KnowledgePointDef = {
  id: "using-a-multimeter",
  title: t("Using a multimeter", "多用电表的使用"),
  explanation: t(
    `A multimeter is one moving-coil meter with switches that make it an ammeter, a voltmeter or an ohmmeter.

- For currents and voltages, current enters at the **red** lead and leaves at the **black**.
- On the ohms range an internal battery drives the current, leaving by the **black** lead. Zero is at the **right**, infinity at the **left**, and the scale is uneven.
- Before measuring a resistance: set the range, **zero** with the leads touching, isolate the resistor, keep hands off its ends. Read **scale × multiplier**. Too small a deflection: larger multiplier; too large: smaller multiplier; zero again after each change.
- Afterwards, leave the switch at **OFF** or the highest AC voltage range.

> **Watch out.** "Red in, black out" holds on every range, so on the ohms range the black lead is on the battery's **positive**.`,
    `多用电表是一个表头加上选择开关，可以当电流表、电压表或欧姆表用。

- 测电流、电压时，电流从**红**表笔流入，**黑**表笔流出；
- 欧姆挡由内部电池提供电流，从**黑**表笔流出。零刻度在**右**端，无穷大在**左**端，刻度不均匀；
- 测电阻前：选挡，两表笔短接**欧姆调零**，把电阻从电路中断开，手不碰电阻两端。读数 = **刻度 × 倍率**。偏角太小换大倍率，偏角太大换小倍率，每次换挡都要重新调零；
- 用完后，开关置于 **OFF** 挡或交流电压最高挡。

> **注意。** 任何挡位都是"红进黑出"，所以欧姆挡中黑表笔接内部电池的**正极**。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      meterUse,
      t(
        "Recall red in, black out, ohms zero after each range change, and the right-hand zero of the ohms scale.",
        "回想红进黑出、换挡后欧姆调零、欧姆刻度零点在右端。",
      ),
    ),
};

/** ohmmeters are an EMF in V, a full-scale current in mA, and the fraction of full scale the needle reaches. */
const ohmmeters = [
  ["1.5", 1, "1/2"],
  ["1.5", 1, "1/3"],
  ["1.5", 5, "2/3"],
  [3, 1, "1/4"],
  ["1.5", "0.5", "3/4"],
  [3, 2, "1/2"],
  ["1.5", 10, "1/5"],
  [9, 1, "2/3"],
  ["1.5", 2, "1/4"],
  [3, 5, "3/5"],
  ["4.5", 1, "1/3"],
  ["1.5", "0.1", "4/5"],
] as const;

const ohmmeterReading: KnowledgePointDef = {
  id: "resistance-from-an-ohmmeter-deflection",
  title: t("Resistance from an ohmmeter's deflection", "由欧姆表指针偏转求电阻"),
  explanation: t(
    `Inside an ohmmeter, a battery of EMF $E$, the meter and an adjustable resistor make up a total internal resistance $R_{\\text{in}}$. Zeroing with the leads touching sets full-scale current:

$$I_g = \\frac{E}{R_{\\text{in}}}, \\qquad R_{\\text{in}} = \\frac{E}{I_g}.$$

With a resistance $R_x$ between the leads, $I = \\frac{E}{R_{\\text{in}} + R_x}$. If the needle reaches a fraction $k$ of full scale,

$$k = \\frac{R_{\\text{in}}}{R_{\\text{in}} + R_x}, \\qquad R_x = R_{\\text{in}}\\left(\\frac{1}{k} - 1\\right).$$

At half deflection $R_x = R_{\\text{in}}$: the middle of the scale marks the internal resistance.

> **Watch out.** A smaller deflection means a **larger** resistance; the scale runs backwards.`,
    `欧姆表内部由电动势为 $E$ 的电池、表头和可调电阻组成，总内阻为 $R_{\\text{内}}$。两表笔短接调零时电流满偏：

$$I_g = \\frac{E}{R_{\\text{内}}}, \\qquad R_{\\text{内}} = \\frac{E}{I_g}.$$

两表笔间接电阻 $R_x$ 时，$I = \\frac{E}{R_{\\text{内}} + R_x}$。若指针偏转到满偏的 $k$ 倍，

$$k = \\frac{R_{\\text{内}}}{R_{\\text{内}} + R_x}, \\qquad R_x = R_{\\text{内}}\\left(\\frac{1}{k} - 1\\right).$$

半偏时 $R_x = R_{\\text{内}}$：中央刻度值等于欧姆表的内阻。

> **注意。** 偏角越小，电阻越**大**：欧姆刻度是反向的。`,
  ),
  generate(rng) {
    const [En, Ign, kn] = rng.cycle(ohmmeters);
    const E = n(En);
    const Ig = n(Ign).div(n(1000));
    const [a, b] = kn.split("/").map(Number) as [number, number];
    const k = n(a).div(n(b));
    const Rin = E.div(Ig);
    const Rx = Rin.mul(n(1).div(k).sub(n(1)));
    return quantityProblem({
      prompt: t(
        `An ohmmeter has a battery of EMF $${qty(E, "V")}$ and a meter with full-scale current $${qty(n(Ign), "mA")}$, and has been zeroed. A resistor between its leads makes the needle reach $\\frac{${a}}{${b}}$ of full scale. What is its resistance?`,
        `欧姆表内电池电动势为 $${qty(E, "V")}$，表头满偏电流为 $${qty(n(Ign), "mA")}$，已调零。两表笔间接一电阻时指针偏转到满偏的 $\\frac{${a}}{${b}}$。该电阻多大？`,
      ),
      answer: Rx,
      unit: "Ω",
      sigFigs: 3,
      mistakes: [
        {
          value: Rin.div(k),
          why: t(
            "$\\frac{E}{I}$ is the total resistance $R_{\\text{in}} + R_x$; subtract $R_{\\text{in}}$.",
            "$\\frac{E}{I}$ 是总电阻 $R_{\\text{内}} + R_x$，还要减去 $R_{\\text{内}}$。",
          ),
        },
        {
          value: Rin.mul(k),
          why: t(
            "A smaller deflection means a larger resistance: $R_x = R_{\\text{in}}(\\frac{1}{k} - 1)$.",
            "偏角越小电阻越大：$R_x = R_{\\text{内}}(\\frac{1}{k} - 1)$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Zeroing gives $R_{\\text{in}} = \\frac{E}{I_g} = \\frac{${show(E)}}{${show(Ig)}} = ${show(Rin)}\\ \\Omega$. Then $\\frac{${a}}{${b}} = \\frac{R_{\\text{in}}}{R_{\\text{in}} + R_x}$, so $R_x = ${show(Rin)} \\times \\left(\\frac{${b}}{${a}} - 1\\right) ${approx(Rx, 3)} ${qty(Rx, "Ω", 3)}$.`,
          `调零得 $R_{\\text{内}} = \\frac{E}{I_g} = \\frac{${show(E)}}{${show(Ig)}} = ${show(Rin)}\\ \\Omega$。由 $\\frac{${a}}{${b}} = \\frac{R_{\\text{内}}}{R_{\\text{内}} + R_x}$ 得 $R_x = ${show(Rin)} \\times \\left(\\frac{${b}}{${a}} - 1\\right) ${approx(Rx, 3)} ${qty(Rx, "Ω", 3)}$。`,
        ),
        t(
          `The current is $\\frac{${show(E)}}{${show(Rin)} + ${show(Rx, 4)}} \\approx ${show(E.div(Rin.add(Rx)).mul(n(1000)), 3)}\\ \\mathrm{mA}$, which is $\\frac{${a}}{${b}}$ of $${show(n(Ign))}\\ \\mathrm{mA}$. ✓`,
          `电流 $\\frac{${show(E)}}{${show(Rin)} + ${show(Rx, 4)}} \\approx ${show(E.div(Rin.add(Rx)).mul(n(1000)), 3)}\\ \\mathrm{mA}$，正是 $${show(n(Ign))}\\ \\mathrm{mA}$ 的 $\\frac{${a}}{${b}}$。✓`,
        ),
      ),
    });
  },
};

const rangeCats = {
  bigger: {
    name: t("Switch to a larger multiplier", "换用倍率更大的挡"),
    not: t("A larger multiplier is for a needle that barely moves, showing a large resistance.", "指针偏角很小（电阻大）时才换大倍率。"),
  },
  smaller: {
    name: t("Switch to a smaller multiplier", "换用倍率更小的挡"),
    not: t("A smaller multiplier is for a needle near the right end, showing a small resistance.", "指针靠近右端（电阻小）时才换小倍率。"),
  },
  keep: {
    name: t("Keep this range and read it", "保持该挡位直接读数"),
    not: t("A reading near the middle of the scale is already accurate.", "指针在中央附近时读数已经准确。"),
  },
} as const;

const rangeCases: readonly Case<keyof typeof rangeCats>[] = [
  {
    q: t("On the ×10 range, the needle barely leaves the left end.", "用 ×10 挡时，指针几乎停在左端。"),
    k: "bigger",
    reason: t("Tiny deflection, large resistance: **a larger multiplier**.", "偏角极小，电阻很大：**换大倍率**。"),
  },
  {
    q: t(
      "On the ×1 range, the needle points near 900 on the ohms scale, close to the left end.",
      "用 ×1 挡时，指针指在欧姆刻度 900 附近，靠近左端。",
    ),
    k: "bigger",
    reason: t("Near the crowded left end: **a larger multiplier**.", "在刻度很密的左端：**换大倍率**。"),
  },
  {
    q: t("On the ×100 range, the needle swings only a tenth of the way across.", "用 ×100 挡时，指针只偏转了满偏的十分之一。"),
    k: "bigger",
    reason: t("Small deflection: **a larger multiplier**.", "偏角小：**换大倍率**。"),
  },
  {
    q: t(
      "A resistor of about $20\\ \\mathrm{k\\Omega}$ is measured on the ×10 range of a meter whose middle mark is 15.",
      "中央刻度为 15 的欧姆表，用 ×10 挡测约 $20\\ \\mathrm{k\\Omega}$ 的电阻。",
    ),
    k: "bigger",
    reason: t(
      "$20\\ \\mathrm{k\\Omega}$ is far above $150\\ \\Omega$ at mid-scale: **a larger multiplier** (×1k).",
      "$20\\ \\mathrm{k\\Omega}$ 远大于中央值 $150\\ \\Omega$：**换大倍率**（×1k）。",
    ),
  },
  {
    q: t("On the ×1k range, the needle swings almost to the right end.", "用 ×1k 挡时，指针几乎偏到右端。"),
    k: "smaller",
    reason: t("Large deflection, small resistance: **a smaller multiplier**.", "偏角大，电阻小：**换小倍率**。"),
  },
  {
    q: t(
      "On the ×100 range, the needle points near 0.5 on the ohms scale, close to the right end.",
      "用 ×100 挡时，指针指在欧姆刻度 0.5 附近，靠近右端。",
    ),
    k: "smaller",
    reason: t("Near the right end: **a smaller multiplier**.", "靠近右端：**换小倍率**。"),
  },
  {
    q: t(
      "A resistor of about $10\\ \\Omega$ is measured on the ×1k range of a meter whose middle mark is 15.",
      "中央刻度为 15 的欧姆表，用 ×1k 挡测约 $10\\ \\Omega$ 的电阻。",
    ),
    k: "smaller",
    reason: t(
      "$10\\ \\Omega$ is far below $15\\ \\mathrm{k\\Omega}$ at mid-scale: **a smaller multiplier**.",
      "$10\\ \\Omega$ 远小于中央值 $15\\ \\mathrm{k\\Omega}$：**换小倍率**。",
    ),
  },
  {
    q: t("On the ×10 range, the needle swings nine tenths of the way across.", "用 ×10 挡时，指针偏转了满偏的十分之九。"),
    k: "smaller",
    reason: t("Large deflection: **a smaller multiplier**.", "偏角大：**换小倍率**。"),
  },
  {
    q: t("On the ×10 range, the needle points near 15, the middle of the scale.", "用 ×10 挡时，指针指在刻度中央 15 附近。"),
    k: "keep",
    reason: t(
      "Mid-scale is the most accurate: **keep the range**; the resistance is about $150\\ \\Omega$.",
      "中央附近最准确：**保持挡位**，电阻约 $150\\ \\Omega$。",
    ),
  },
  {
    q: t(
      "On the ×100 range, the needle points near 20 on a scale whose middle is 15.",
      "中央刻度为 15 的欧姆表，用 ×100 挡时指针指在 20 附近。",
    ),
    k: "keep",
    reason: t("Close to the middle: **keep the range**; about $2000\\ \\Omega$.", "靠近中央：**保持挡位**，约 $2000\\ \\Omega$。"),
  },
  {
    q: t(
      "A resistor of about $1.5\\ \\mathrm{k\\Omega}$ is measured on the ×100 range of a meter whose middle mark is 15.",
      "中央刻度为 15 的欧姆表，用 ×100 挡测约 $1.5\\ \\mathrm{k\\Omega}$ 的电阻。",
    ),
    k: "keep",
    reason: t(
      "$1.5\\ \\mathrm{k\\Omega}$ is right at mid-scale: **keep the range**.",
      "$1.5\\ \\mathrm{k\\Omega}$ 正好在中央：**保持挡位**。",
    ),
  },
  {
    q: t(
      "On the ×1 range, the needle points near 10 on a scale whose middle is 15.",
      "中央刻度为 15 的欧姆表，用 ×1 挡时指针指在 10 附近。",
    ),
    k: "keep",
    reason: t("Near the middle: **keep the range**; about $10\\ \\Omega$.", "在中央附近：**保持挡位**，约 $10\\ \\Omega$。"),
  },
];

const choosingRange: KnowledgePointDef = {
  id: "choosing-an-ohms-range",
  title: t("Choosing an ohms range", "选择欧姆挡的倍率"),
  explanation: t(
    `The ohms scale is crowded at both ends and most accurate near the **middle**, where $R_x$ equals the internal resistance: the middle mark times the multiplier.

- Needle barely moves (near the left): the resistance is large: **switch to a larger multiplier**.
- Needle near the right end: the resistance is small: **switch to a smaller multiplier**.
- Needle near the middle: **read it**.

After every change, touch the leads together and zero again.

> **Watch out.** The ohms scale runs right to left: a **small** deflection means a **large** resistance.`,
    `欧姆刻度两端都很密，**中央**附近最准确；中央刻度对应的电阻等于内阻，即中央刻度值乘倍率。

- 指针偏角很小（靠近左端）：电阻大，**换大倍率**；
- 指针靠近右端：电阻小，**换小倍率**；
- 指针在中央附近：**直接读数**。

每次换挡后都要两表笔短接重新调零。

> **注意。** 欧姆刻度从右向左增大：偏角**小**，电阻**大**。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      rangeCats,
      rangeCases,
      t("Small deflection means large resistance; aim for the middle of the scale.", "偏角小说明电阻大；尽量使指针靠近中央。"),
    ),
};

/** theMultimeter teaches using a multimeter, the ohmmeter's working, and choosing an ohms range. */
export const theMultimeter: TopicDef = {
  id: "the-multimeter",
  title: t("The Multimeter", "多用电表"),
  summary: t(
    "Use a multimeter correctly on its current, voltage and ohms ranges, find a resistance from an ohmmeter's deflection, and choose the ohms range from where the needle points.",
    "正确使用多用电表的电流、电压和欧姆挡，由欧姆表指针偏转求电阻，根据指针位置选择欧姆挡倍率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ammeters-and-voltmeters", "emf-and-internal-resistance"],
  encompasses: [],
  intro: t(
    `An electrician's most used tool is a multimeter: one sensitive meter that a turn of a switch makes into an ammeter, a voltmeter or an ohmmeter.

The first two are the meters we already know. The ohmmeter is new: it carries its own battery, and a resistance between its leads cuts down the current it drives. That is why its scale runs backwards and bunches up.

We learn how it works, how to read it, and the handful of rules that keep the readings right and the meter safe.`,
    `电工最常用的工具是多用电表：一个灵敏的表头，转动选择开关，就能变成电流表、电压表或欧姆表。

前两种是我们已经熟悉的电表。欧姆表是新的：它自带电池，两表笔间的电阻使它驱动的电流变小，所以它的刻度是反向的，而且不均匀。

我们来学习它的原理和读数方法，以及保证读数准确、保护电表的几条规则。`,
  ),
  knowledgePoints: [usingMultimeter, ohmmeterReading, choosingRange],
};

// The rheostat as a current limiter or a potential divider

/** limiters are a supply voltage in V, a load's resistance and the rheostat's greatest resistance in Ω. */
const limiters = [
  [6, 10, 20],
  [12, 20, 40],
  [9, 30, 60],
  [6, 5, 25],
  [12, 10, 50],
  [3, 10, 20],
  [6, 20, 10],
  [12, 40, 20],
  [9, 15, 30],
  [4, 8, 24],
  [10, 25, 25],
  [6, 12, 36],
] as const;

const limiterRange: KnowledgePointDef = {
  id: "voltage-range-with-a-current-limiter",
  title: t("Voltage range with a current limiter", "限流接法的电压范围"),
  explanation: t(
    `In a **current-limiting** connection the rheostat is in **series** with the load $R_0$. With a supply of voltage $U$ (negligible internal resistance) and the rheostat's greatest resistance $R$, the load's voltage can be varied from

$$U_{\\min} = \\frac{R_0}{R_0 + R}U \\quad\\text{to}\\quad U.$$

The range is narrow when $R$ is small compared with $R_0$, and it can **never reach zero**.

> **Watch out.** For safety, set the rheostat to its **largest** resistance before closing the switch, so the current starts at its smallest.`,
    `**限流**接法中，滑动变阻器与负载 $R_0$ **串联**。电源电压为 $U$（内阻不计），变阻器最大阻值为 $R$，负载电压可调范围为

$$U_{\\min} = \\frac{R_0}{R_0 + R}U \\quad\\text{到}\\quad U.$$

$R$ 比 $R_0$ 小时调节范围很窄，而且电压**不能调到零**。

> **注意。** 为了安全，闭合开关前应把变阻器调到阻值**最大**处，使电流从最小开始。`,
  ),
  generate(rng) {
    const [Un, R0n, Rn] = rng.cycle(limiters);
    const [U, R0, R] = [n(Un), n(R0n), n(Rn)];
    const Umin = U.mul(R0).div(R0.add(R));
    return quantityProblem({
      prompt: t(
        `A $${qty(R0, "Ω")}$ load is connected in series with a rheostat of greatest resistance $${qty(R, "Ω")}$ across a $${qty(U, "V")}$ supply of negligible internal resistance. What is the smallest voltage that can be put across the load?`,
        `$${qty(R0, "Ω")}$ 的负载与最大阻值为 $${qty(R, "Ω")}$ 的滑动变阻器串联，接在电压为 $${qty(U, "V")}$、内阻不计的电源上。负载两端电压最小能调到多少？`,
      ),
      answer: Umin,
      unit: "V",
      sigFigs: 3,
      mistakes: [
        {
          value: U.mul(R).div(R0.add(R)),
          why: t(
            "That is the rheostat's share; the load takes $\\frac{R_0}{R_0 + R}$ of the voltage.",
            "那是变阻器分得的电压，负载分得 $\\frac{R_0}{R_0 + R}$。",
          ),
        },
        {
          value: n(0),
          why: t(
            "In series, the load always takes some voltage: the limiter cannot reach zero.",
            "串联时负载总会分到电压：限流接法调不到零。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `With the whole rheostat in series, the current is $\\frac{U}{R_0 + R} = \\frac{${show(U)}}{${show(R0.add(R))}}\\ \\mathrm{A}$, and the load's voltage $U_{\\min} = \\frac{R_0}{R_0 + R}U = \\frac{${show(R0)}}{${show(R0.add(R))}} \\times ${show(U)} ${approx(Umin, 3)} ${qty(Umin, "V", 3)}$.`,
          `变阻器全部接入时电流为 $\\frac{U}{R_0 + R} = \\frac{${show(U)}}{${show(R0.add(R))}}\\ \\mathrm{A}$，负载电压 $U_{\\min} = \\frac{R_0}{R_0 + R}U = \\frac{${show(R0)}}{${show(R0.add(R))}} \\times ${show(U)} ${approx(Umin, 3)} ${qty(Umin, "V", 3)}$。`,
        ),
        t(
          `The rheostat takes the rest, $${show(U.sub(Umin), 3)}\\ \\mathrm{V}$, in the ratio $${show(R)} : ${show(R0)}$ to the load. ✓`,
          `变阻器分得其余的 $${show(U.sub(Umin), 3)}\\ \\mathrm{V}$，与负载电压之比为 $${show(R)} : ${show(R0)}$。✓`,
        ),
      ),
    });
  },
};

/** dividers are a supply voltage in V, the rheostat's whole resistance and the load's resistance in Ω, with the slider at the middle. */
const dividers = [
  [12, 20, 10],
  [6, 40, 20],
  [9, 20, 30],
  [12, 100, 50],
  [6, 20, 40],
  [10, 40, 10],
  [12, 60, 30],
  [9, 10, 20],
  [6, 100, 100],
  [12, 20, 20],
  [8, 40, 60],
  [6, 30, 15],
] as const;

const dividerOutput: KnowledgePointDef = {
  id: "loaded-potential-divider",
  title: t("A loaded potential divider", "带负载的分压电路"),
  explanation: t(
    `In a **potential-divider** connection the whole rheostat is across the supply, and the load $R_0$ is connected between one end and the slider, in **parallel** with part of the rheostat. The load's voltage can then be varied from **zero** to the full supply voltage.

With a load attached, the parallel part has the smaller resistance $R_{\\parallel} = \\frac{R_1R_0}{R_1 + R_0}$, so with the slider at the middle ($R_1 = R_2 = \\frac{R}{2}$):

$$U_0 = \\frac{R_{\\parallel}}{R_{\\parallel} + \\frac{R}{2}}U,$$

which is **less than half** of $U$.

> **Watch out.** Set the slider so that the load's voltage is **zero** before closing the switch.`,
    `**分压**接法中，变阻器的全部电阻接在电源两端，负载 $R_0$ 接在变阻器一端与滑片之间，与变阻器的一部分**并联**。负载电压可以从**零**调到电源电压。

接上负载后，并联部分电阻变小：$R_{\\parallel} = \\frac{R_1R_0}{R_1 + R_0}$。滑片在中点时（$R_1 = R_2 = \\frac{R}{2}$）

$$U_0 = \\frac{R_{\\parallel}}{R_{\\parallel} + \\frac{R}{2}}U,$$

**小于** $U$ 的一半。

> **注意。** 闭合开关前，滑片应置于使负载电压为**零**的位置。`,
  ),
  generate(rng) {
    const [Un, Rn, R0n] = rng.cycle(dividers);
    const [U, R, R0] = [n(Un), n(Rn), n(R0n)];
    const half = R.div(n(2));
    const Rp = half.mul(R0).div(half.add(R0));
    const U0 = U.mul(Rp).div(Rp.add(half));
    return quantityProblem({
      prompt: t(
        `A rheostat of total resistance $${qty(R, "Ω")}$ is connected across a $${qty(U, "V")}$ supply of negligible internal resistance as a potential divider. A $${qty(R0, "Ω")}$ load is connected between one end and the slider, which is at the middle. What is the voltage across the load?`,
        `总阻值为 $${qty(R, "Ω")}$ 的滑动变阻器接成分压电路，接在电压为 $${qty(U, "V")}$、内阻不计的电源上。$${qty(R0, "Ω")}$ 的负载接在变阻器一端与滑片之间，滑片在中点。负载两端电压多大？`,
      ),
      answer: U0,
      unit: "V",
      sigFigs: 3,
      mistakes: [
        {
          value: U.div(n(2)),
          why: t(
            "The load in parallel lowers that half's resistance, so it takes less than half.",
            "负载并联使那一半的电阻变小，分得的电压不到一半。",
          ),
        },
        {
          value: U.mul(R0).div(R0.add(half)),
          why: t("The load is in parallel with half the rheostat, not in series with it.", "负载与半个变阻器并联，不是串联。"),
        },
      ],
      solution: withCheck(
        t(
          `The load is in parallel with half the rheostat: $R_{\\parallel} = \\frac{${show(half)} \\times ${show(R0)}}{${show(half)} + ${show(R0)}} ${approx(Rp, 4)} ${show(Rp, 4)}\\ \\Omega$. This is in series with the other half, $${show(half)}\\ \\Omega$, so

$$U_0 = \\frac{${show(Rp, 4)}}{${show(Rp, 4)} + ${show(half)}} \\times ${show(U)} ${approx(U0, 3)} ${qty(U0, "V", 3)}.$$`,
          `负载与半个变阻器并联：$R_{\\parallel} = \\frac{${show(half)} \\times ${show(R0)}}{${show(half)} + ${show(R0)}} ${approx(Rp, 4)} ${show(Rp, 4)}\\ \\Omega$，再与另一半 $${show(half)}\\ \\Omega$ 串联，所以

$$U_0 = \\frac{${show(Rp, 4)}}{${show(Rp, 4)} + ${show(half)}} \\times ${show(U)} ${approx(U0, 3)} ${qty(U0, "V", 3)}.$$`,
        ),
        t(
          `It is less than $\\frac{U}{2} = ${show(U.div(n(2)))}\\ \\mathrm{V}$, as the load lowers the lower half's resistance. ✓`,
          `它小于 $\\frac{U}{2} = ${show(U.div(n(2)))}\\ \\mathrm{V}$，因为负载使下半部分的电阻变小。✓`,
        ),
      ),
    });
  },
};

const connCats = {
  divider: {
    name: t("The potential-divider connection", "分压接法"),
    not: t(
      "Use the divider when the voltage must start from zero or span a wide range, or the load is large compared with the rheostat.",
      "要求电压从零开始、调节范围大，或负载电阻远大于变阻器时，才用分压接法。",
    ),
  },
  limiter: {
    name: t("The current-limiting connection", "限流接法"),
    not: t(
      "Use the limiter when a narrow range is enough and the load is comparable to the rheostat, to save energy.",
      "调节范围小即可、负载与变阻器阻值相近时，为节能才用限流接法。",
    ),
  },
} as const;

const connCases: readonly Case<keyof typeof connCats>[] = [
  {
    q: t("To plot a bulb's full $I$–$U$ curve, the voltage must start from zero.", "描绘小灯泡完整的 $I$–$U$ 曲线，电压要从零开始。"),
    k: "divider",
    reason: t("Only the divider reaches zero: **the divider**.", "只有分压接法能调到零：**分压接法**。"),
  },
  {
    q: t("The load is $2000\\ \\Omega$ and the rheostat only $20\\ \\Omega$.", "负载为 $2000\\ \\Omega$，变阻器只有 $20\\ \\Omega$。"),
    k: "divider",
    reason: t(
      "In series a small rheostat would barely change the current: **the divider**.",
      "串联时小变阻器几乎改变不了电流：**分压接法**。",
    ),
  },
  {
    q: t(
      "Several readings are needed over a wide range of voltages, from very small values upward.",
      "需要从很小的电压开始，在较大范围内测多组数据。",
    ),
    k: "divider",
    reason: t("A wide range from near zero: **the divider**.", "从接近零开始的大范围：**分压接法**。"),
  },
  {
    q: t(
      "Even with the rheostat at its largest, a series connection would leave the load's current above the meter's range.",
      "即使变阻器阻值调到最大，串联时负载电流仍超过电表量程。",
    ),
    k: "divider",
    reason: t("The limiter cannot bring the current low enough: **the divider**.", "限流接法不能把电流降得足够低：**分压接法**。"),
  },
  {
    q: t("A sensor's response must be checked from zero volts up to its rated voltage.", "要检测传感器从零到额定电压的响应。"),
    k: "divider",
    reason: t("From zero: **the divider**.", "从零开始：**分压接法**。"),
  },
  {
    q: t(
      "A $10\\ \\mathrm{k\\Omega}$ resistor's $I$–$U$ relation is to be measured with a $50\\ \\Omega$ rheostat.",
      "用 $50\\ \\Omega$ 的变阻器测 $10\\ \\mathrm{k\\Omega}$ 电阻的伏安特性。",
    ),
    k: "divider",
    reason: t("The load is far larger than the rheostat: **the divider**.", "负载远大于变阻器：**分压接法**。"),
  },
  {
    q: t(
      "A $10\\ \\Omega$ load needs only a small adjustment of its current, using a $20\\ \\Omega$ rheostat, and energy should be saved.",
      "$10\\ \\Omega$ 的负载只需小范围调节电流，变阻器为 $20\\ \\Omega$，并希望节能。",
    ),
    k: "limiter",
    reason: t(
      "Comparable resistances and a narrow range: **the limiter**, which wastes less power.",
      "阻值相近、范围小：**限流接法**，耗能少。",
    ),
  },
  {
    q: t(
      "A dimmer must only vary a lamp's brightness a little, and the circuit should be as simple as possible.",
      "只需稍微调节灯的亮度，电路要尽量简单。",
    ),
    k: "limiter",
    reason: t("A simple series circuit suffices: **the limiter**.", "简单的串联电路就够了：**限流接法**。"),
  },
  {
    q: t(
      "The voltage need not start from zero, and the load and rheostat are both about $20\\ \\Omega$.",
      "电压不必从零开始，负载和变阻器都约为 $20\\ \\Omega$。",
    ),
    k: "limiter",
    reason: t("No need for zero, comparable resistances: **the limiter**.", "不需从零开始，阻值相近：**限流接法**。"),
  },
  {
    q: t(
      "A battery's EMF and internal resistance are measured by varying the current over a modest range.",
      "测电池电动势和内阻，只需在一定范围内改变电流。",
    ),
    k: "limiter",
    reason: t("Only the current needs varying, modestly: **the limiter**.", "只需适当改变电流：**限流接法**。"),
  },
  {
    q: t(
      "A motor's speed needs a slight trim, and as little energy as possible should be wasted in the rheostat.",
      "电动机转速需微调，并且要尽量少在变阻器上浪费能量。",
    ),
    k: "limiter",
    reason: t(
      "A divider always draws current through the whole rheostat: **the limiter** saves energy.",
      "分压接法始终有电流流过整个变阻器：**限流接法**更节能。",
    ),
  },
  {
    q: t(
      "A $15\\ \\Omega$ heater is to be run between $4$ and $6\\ \\mathrm{V}$ from a $6\\ \\mathrm{V}$ supply with a $10\\ \\Omega$ rheostat.",
      "用 $6\\ \\mathrm{V}$ 电源和 $10\\ \\Omega$ 的变阻器，使 $15\\ \\Omega$ 的电热器工作在 $4$ 到 $6\\ \\mathrm{V}$ 之间。",
    ),
    k: "limiter",
    reason: t(
      "The limiter's lowest voltage is $\\frac{15}{25} \\times 6 = 3.6\\ \\mathrm{V}$, enough: **the limiter**.",
      "限流接法最低电压为 $\\frac{15}{25} \\times 6 = 3.6\\ \\mathrm{V}$，够用：**限流接法**。",
    ),
  },
];

const choosingConnection: KnowledgePointDef = {
  id: "choosing-limiter-or-divider",
  title: t("Choosing a limiter or a divider", "选择限流接法还是分压接法"),
  explanation: t(
    `Choose the **potential divider** when:

- the voltage must start from **zero**, or cover a wide range;
- the load's resistance is **much larger** than the rheostat's;
- even the limiter's smallest current would be too large for the load or the meters.

Otherwise the **current limiter** is simpler and wastes less energy, since no current flows through the unused part of the rheostat.

> **Watch out.** A small rheostat in series with a large load hardly changes anything; that is when the divider is needed.`,
    `下列情况选用**分压接法**：

- 电压要求从**零**开始，或调节范围大；
- 负载电阻**远大于**变阻器的阻值；
- 用限流接法时最小电流仍超过负载或电表的允许值。

其他情况**限流接法**电路简单、耗能少，因为变阻器未接入的部分没有电流。

> **注意。** 小变阻器与大负载串联几乎起不到调节作用，这时就需要分压接法。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      connCats,
      connCases,
      t(
        "Ask whether the voltage must reach zero or span a wide range, and compare the load with the rheostat.",
        "看电压是否要从零开始或大范围调节，再比较负载与变阻器的阻值。",
      ),
    ),
};

/** rheostatConnections teaches the rheostat as a current limiter and as a potential divider, and when to use each. */
export const rheostatConnections: TopicDef = {
  id: "rheostat-as-limiter-or-divider",
  title: t("Limiter and Divider Connections", "滑动变阻器的限流和分压接法"),
  summary: t(
    "Find the voltage range of a current-limiting connection and the voltage of a loaded potential divider, and choose between the two connections.",
    "求限流接法的电压调节范围和带负载分压电路的输出电压，并在两种接法之间作出选择。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["combinations-of-resistors"],
  encompasses: [],
  intro: t(
    `A rheostat can control a load in two ways. In series with it, as a **current limiter**, it throttles the current. Connected across the supply with the load tapped off by the slider, as a **potential divider**, it hands the load any share of the voltage, down to none.

The limiter is simple and frugal, but cannot reach zero, and a small rheostat barely affects a large load. The divider covers the whole range, at the cost of a current always flowing through the rheostat.

Knowing what each can do lets us pick the right one for an experiment.`,
    `滑动变阻器控制负载有两种方式。与负载串联作**限流**用，它限制电流；整个接在电源两端、由滑片引出电压给负载作**分压**用，它可以把任意大小的电压分给负载，直到零。

限流接法简单节能，但调不到零，小变阻器对大负载几乎不起作用；分压接法能覆盖全部范围，代价是变阻器中始终有电流。

了解两者的能力，才能为实验选对接法。`,
  ),
  knowledgePoints: [limiterRange, dividerOutput, choosingConnection],
};
