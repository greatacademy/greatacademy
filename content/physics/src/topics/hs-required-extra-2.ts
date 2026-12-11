import type { KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
/** sh writes a number as LaTeX to `digits` significant figures. */
const sh = (x: number, digits = 3): string => show(num(x), digits);
/** qv writes a number with its unit as LaTeX to `digits` significant figures. */
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);
/** rad turns degrees into radians. */
const rad = (d: number): number => (d * Math.PI) / 180;
/** deg turns radians into degrees. */
const deg = (r: number): number => (r * 180) / Math.PI;

/** G is the acceleration of free fall in m/s² that these Chinese senior school problems take. */
const G = 10;
/** E_C is the elementary charge in C. */
const E_C = 1.6e-19;
/** M_E, M_P and M_ALPHA are the masses in kg of the electron, the proton and the α particle. */
const M_E = 9.1e-31;
const M_P = 1.67e-27;
const M_ALPHA = 6.64e-27;
/** Q_COAL is the heat of combustion of standard coal in J/kg. */
const Q_COAL = 2.9e7;

/** gTex states the acceleration of free fall learners are given. */
const gTex = "$g = 10\\ \\mathrm{m/s^2}$";

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
/** miss makes a likely wrong value with its reason in both locales. */
const miss = (x: number, en: string, zh: string): Miss => ({ x, why: t(en, zh) });

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning and the check. */
interface Worked {
  readonly prompt: Text;
  readonly answer: number;
  readonly unit: string;
  readonly mistakes?: readonly Miss[];
  readonly reason: Text;
  readonly check: Text;
}

/** apart tells whether two values differ by more than a thousandth, so that a mistake never equals the answer. */
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b), 1e-30);

/** quantityKP makes a knowledge point that works the case the seed selects into a quantity problem. */
const quantityKP = <C>(id: string, title: Text, explanation: Text, cases: readonly C[], build: (c: C) => Worked): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate(rng): Problem {
    const w = build(rng.cycle(cases));
    const kept: Miss[] = [];
    for (const m of w.mistakes ?? []) {
      if (Number.isFinite(m.x) && apart(m.x, w.answer) && kept.every((k) => apart(k.x, m.x))) kept.push(m);
    }
    return quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
  },
});

/** both joins an explanation's shared opening with the parts that differ, in both locales. */
const both = (intro: Text, en: string, zh: string): Text => t(`${intro.en}\n\n${en}`, `${intro["zh-CN"]}\n\n${zh}`);

/** same writes the same text in both locales, for formulas that need no translation. */
const same = (s: string): Text => t(s, s);

// Work done by a varying force

/** varyIntro is the shared opening of the varying-force knowledge points. */
const varyIntro = t(
  `A constant force along the motion does work $W = Fs$: on a graph of force against displacement, that is the area of a rectangle. When the force changes as the body moves, the work is still the **area under the graph**. Split the area into rectangles and triangles, or trapezia, and add them.`,
  `沿运动方向的恒力做功 $W = Fs$：在力–位移图像上，这是一个矩形的面积。力随位移变化时，功仍然等于**图线下的面积**。把面积分成矩形和三角形（或梯形）再相加。`,
);

/** graphCases are a force's value in N at the start and end of a steady rise, the rise's length in m, and the length in m that follows at the final force. */
const graphCases: readonly (readonly [number, number, number, number])[] = [
  [20, 60, 4, 3],
  [10, 50, 2, 5],
  [0, 40, 3, 2],
  [30, 90, 5, 4],
  [15, 45, 6, 2],
  [50, 100, 2, 6],
  [0, 80, 5, 1],
  [25, 75, 4, 4],
  [40, 120, 3, 3],
  [12, 36, 5, 5],
  [60, 150, 2, 4],
  [8, 24, 10, 4],
];

const graphKP = quantityKP(
  "work-from-a-force-distance-graph",
  t("Work from a force–distance graph", "由力–位移图像求功"),
  both(
    varyIntro,
    `A force that grows steadily from $F_1$ to $F_2$ over a distance $s_1$ gives a trapezium of area $\\frac{F_1 + F_2}{2}s_1$: its average times the distance. A stretch at a steady force $F_2$ over $s_2$ adds a rectangle $F_2 s_2$.

> **Watch out.** Do not multiply the whole distance by the largest force, or by the force at the start: each stretch has its own area.`,
    `力在距离 $s_1$ 内从 $F_1$ 均匀增大到 $F_2$，图线下是一个梯形，面积为 $\\frac{F_1 + F_2}{2}s_1$，即平均力乘距离。接着在 $s_2$ 内保持 $F_2$ 不变，再加上矩形面积 $F_2 s_2$。

> **注意。** 不要用最大的力或开始时的力乘全程：每一段都有自己的面积。`,
  ),
  graphCases,
  ([F1, F2, s1, s2]) => {
    const W = ((F1 + F2) / 2) * s1 + F2 * s2;
    return {
      prompt: t(
        `A force pushes a crate along a straight track, always in the direction of motion. Over the first $${s1}\\ \\mathrm{m}$ it rises steadily from $${F1}\\ \\mathrm{N}$ to $${F2}\\ \\mathrm{N}$; over the next $${s2}\\ \\mathrm{m}$ it stays at $${F2}\\ \\mathrm{N}$. How much work does it do in all?`,
        `一个力沿直线轨道推动木箱，方向始终与运动方向相同。在前 $${s1}\\ \\mathrm{m}$ 内，它从 $${F1}\\ \\mathrm{N}$ 均匀增大到 $${F2}\\ \\mathrm{N}$；在接下来的 $${s2}\\ \\mathrm{m}$ 内保持 $${F2}\\ \\mathrm{N}$ 不变。这个力一共做了多少功？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        miss(F2 * (s1 + s2), "The force was smaller during the rise: use its average there.", "上升阶段力较小：那一段要用平均力。"),
        miss(
          F1 * s1 + F2 * s2,
          "During the rise the force is not F₁ throughout: use the average (F₁ + F₂)/2.",
          "上升阶段力并不始终是 F₁：要用平均力 (F₁ + F₂)/2。",
        ),
        miss(
          ((F1 + F2) / 2) * (s1 + s2),
          "The average of the rise applies only to the rise; afterwards the force is F₂.",
          "平均力只适用于上升阶段；之后力是 F₂。",
        ),
      ],
      reason: same(
        `$$W = \\frac{${F1} + ${F2}}{2} \\times ${s1} + ${F2} \\times ${s2} = ${sh(((F1 + F2) / 2) * s1)} + ${sh(F2 * s2)} = ${qv(W, "J")}$$`,
      ),
      check: t(
        `The answer lies between $${F1} \\times ${s1 + s2} = ${sh(F1 * (s1 + s2))}\\ \\mathrm{J}$ and $${F2} \\times ${s1 + s2} = ${sh(F2 * (s1 + s2))}\\ \\mathrm{J}$, the works of the smallest and largest forces over the whole way. ✓`,
        `结果介于 $${F1} \\times ${s1 + s2} = ${sh(F1 * (s1 + s2))}\\ \\mathrm{J}$ 和 $${F2} \\times ${s1 + s2} = ${sh(F2 * (s1 + s2))}\\ \\mathrm{J}$ 之间，即最小的力和最大的力在全程做的功之间。✓`,
      ),
    };
  },
);

/** stretchCases are a spring constant in N/m and the extensions in cm before and after. */
const stretchCases: readonly (readonly [number, number, number])[] = [
  [200, 5, 10],
  [400, 10, 20],
  [150, 4, 12],
  [500, 2, 8],
  [300, 10, 15],
  [800, 5, 10],
  [100, 20, 30],
  [250, 6, 14],
  [600, 3, 9],
  [1000, 4, 6],
  [120, 10, 30],
  [450, 8, 12],
];

const stretchKP = quantityKP(
  "work-to-stretch-a-spring-further",
  t("Work to stretch a spring further", "把弹簧拉得更长所做的功"),
  both(
    varyIntro,
    `A spring's force $F = kx$ rises in a straight line from zero, so stretching it from zero to $x$ takes the triangle's area $\\frac12 kx^2$. From $x_1$ to $x_2$ the work is the difference of two triangles:

$$W = \\frac12 k x_2^2 - \\frac12 k x_1^2$$

> **Watch out.** $\\frac12 k(x_2 - x_1)^2$ is not the same: it treats the spring as if it started slack, and misses the force already there at $x_1$.`,
    `弹簧的弹力 $F = kx$ 从零开始沿直线增大，所以把它从原长拉伸到 $x$ 需要做的功是三角形面积 $\\frac12 kx^2$。从 $x_1$ 拉到 $x_2$，功是两个三角形面积之差：

$$W = \\frac12 k x_2^2 - \\frac12 k x_1^2$$

> **注意。** $\\frac12 k(x_2 - x_1)^2$ 是不对的：它把弹簧当作从原长开始拉，漏掉了在 $x_1$ 处已有的弹力。`,
  ),
  stretchCases,
  ([k, c1, c2]) => {
    const x1 = c1 / 100;
    const x2 = c2 / 100;
    const W = 0.5 * k * (x2 * x2 - x1 * x1);
    return {
      prompt: t(
        `A spring of stiffness $${k}\\ \\mathrm{N/m}$ is already stretched by $${c1}\\ \\mathrm{cm}$. How much work must be done to stretch it slowly until its extension is $${c2}\\ \\mathrm{cm}$?`,
        `劲度系数为 $${k}\\ \\mathrm{N/m}$ 的弹簧已经伸长了 $${c1}\\ \\mathrm{cm}$。要把它缓慢拉到伸长量为 $${c2}\\ \\mathrm{cm}$，需要做多少功？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        miss(
          0.5 * k * (x2 - x1) ** 2,
          "The spring already pulls back at x₁; subtract two triangles, not square the difference.",
          "弹簧在 x₁ 处已有弹力；应是两个三角形面积相减，而不是对伸长量之差平方。",
        ),
        miss(k * x2 * (x2 - x1), "The force is kx₂ only at the end; it grows on the way.", "只有最后弹力才是 kx₂；过程中弹力在增大。"),
        miss(
          0.5 * k * x2 * x2,
          "That is the work from slack; the first x₁ was already done.",
          "这是从原长开始拉的功；前面的 x₁ 已经拉好了。",
        ),
      ],
      reason: same(`$$W = \\frac12 \\times ${k} \\times (${sh(x2)}^2 - ${sh(x1)}^2) = ${qv(W, "J")}$$`),
      check: t(
        `The force grows from $${sh(k * x1)}\\ \\mathrm{N}$ to $${sh(k * x2)}\\ \\mathrm{N}$, an average of $${sh((k * (x1 + x2)) / 2)}\\ \\mathrm{N}$, over $${sh(x2 - x1)}\\ \\mathrm{m}$: $${sh((k * (x1 + x2)) / 2)} \\times ${sh(x2 - x1)} = ${sh(W)}\\ \\mathrm{J}$. ✓`,
        `弹力从 $${sh(k * x1)}\\ \\mathrm{N}$ 增大到 $${sh(k * x2)}\\ \\mathrm{N}$，平均为 $${sh((k * (x1 + x2)) / 2)}\\ \\mathrm{N}$，移动 $${sh(x2 - x1)}\\ \\mathrm{m}$：$${sh((k * (x1 + x2)) / 2)} \\times ${sh(x2 - x1)} = ${sh(W)}\\ \\mathrm{J}$。✓`,
      ),
    };
  },
);

/** tripCases are a body's mass in kg, the coefficient of friction, the kind of trip, and the length in m of one way or the circle's radius in m. */
const tripCases: readonly (readonly [number, number, "line" | "circle", number])[] = [
  [2, 0.3, "line", 5],
  [5, 0.2, "line", 4],
  [10, 0.25, "line", 3],
  [4, 0.5, "circle", 2],
  [1.5, 0.4, "line", 10],
  [8, 0.1, "circle", 4],
  [3, 0.5, "line", 6],
  [20, 0.2, "line", 3],
  [6, 0.3, "circle", 1.5],
  [12, 0.15, "line", 8],
  [2.5, 0.4, "circle", 6],
  [0.5, 0.6, "line", 15],
];

const tripKP = quantityKP(
  "work-by-friction-on-a-round-trip",
  t("Work done by friction on a round trip", "往返过程中摩擦力做的功"),
  both(
    varyIntro,
    `Sliding friction has a steady size $f = \\mu mg$ on a level floor but always points **against the motion**, so it turns round whenever the body does. Over each small step it does $-f\\,\\Delta s$, and these add up to

$$W_f = -f \\times (\\text{path length})$$

> **Watch out.** Use the distance actually travelled, not the displacement. A body that comes back to where it started has zero displacement, yet friction has taken energy all the way.`,
    `在水平面上，滑动摩擦力的大小 $f = \\mu mg$ 不变，但方向总是**与运动方向相反**，物体掉头它也跟着掉头。在每一小段上它做功 $-f\\,\\Delta s$，加起来就是

$$W_f = -f \\times (\\text{路程})$$

> **注意。** 要用实际走过的路程，而不是位移。物体回到出发点时位移为零，但摩擦力一路都在消耗能量。`,
  ),
  tripCases,
  ([m, mu, kind, L]) => {
    const f = mu * m * G;
    const path = kind === "line" ? 2 * L : 2 * Math.PI * L;
    const W = -f * path;
    const pathEn = kind === "line" ? `$2 \\times ${L} = ${sh(path)}\\ \\mathrm{m}$` : `$2\\pi \\times ${L} = ${sh(path)}\\ \\mathrm{m}$`;
    const pathZh = pathEn;
    return {
      prompt:
        kind === "line"
          ? t(
              `A box of mass $${m}\\ \\mathrm{kg}$ is pushed $${L}\\ \\mathrm{m}$ across a level floor and then pushed back to where it started. The coefficient of sliding friction is $${mu}$, and ${gTex}. How much work does friction do on the box over the whole trip? (Give its sign.)`,
              `质量为 $${m}\\ \\mathrm{kg}$ 的箱子在水平地面上被推出 $${L}\\ \\mathrm{m}$，又被推回出发点。动摩擦因数为 $${mu}$，取 ${gTex}。整个过程中摩擦力对箱子做了多少功？（写出正负。）`,
            )
          : t(
              `A sled of mass $${m}\\ \\mathrm{kg}$ is dragged once around a level circular track of radius $${L}\\ \\mathrm{m}$, back to where it started. The coefficient of sliding friction is $${mu}$, and ${gTex}. How much work does friction do on the sled? (Give its sign.)`,
              `质量为 $${m}\\ \\mathrm{kg}$ 的雪橇被拉着沿半径为 $${L}\\ \\mathrm{m}$ 的水平圆形跑道走一圈，回到出发点。动摩擦因数为 $${mu}$，取 ${gTex}。摩擦力对雪橇做了多少功？（写出正负。）`,
            ),
      answer: W,
      unit: "J",
      mistakes: [
        miss(
          0,
          "The displacement is zero, but friction opposes every step: use the path length.",
          "位移为零，但摩擦力每一步都阻碍运动：要用路程。",
        ),
        miss(-W, "Friction opposes the motion, so its work is negative.", "摩擦力阻碍运动，做负功。"),
        miss(W / 2, "Friction acts on the way back too.", "回程中摩擦力同样做功。"),
      ],
      reason: t(
        `The path is ${pathEn} and $f = \\mu mg = ${sh(f)}\\ \\mathrm{N}$:

$$W_f = -${sh(f)} \\times ${sh(path)} = ${qv(W, "J")}$$`,
        `路程为 ${pathZh}，$f = \\mu mg = ${sh(f)}\\ \\mathrm{N}$：

$$W_f = -${sh(f)} \\times ${sh(path)} = ${qv(W, "J")}$$`,
      ),
      check: t(
        `The work is negative and grows with the distance travelled, not with the displacement, which is zero. ✓`,
        `功为负值，并且随路程而不是随位移（为零）增大。✓`,
      ),
    };
  },
);

/** workByAVaryingForce teaches the work of a force that changes: areas under force–distance graphs, stretching a spring further, and friction over a round trip. */
export const workByAVaryingForce: TopicDef = {
  id: "work-by-a-varying-force",
  title: t("Work Done by a Varying Force", "变力做功"),
  summary: t(
    "Find the work of a force that changes: the area under a force–distance graph, ½k(x₂² − x₁²) to stretch a spring further, and −f times the path length for friction over a trip that comes back.",
    "求变力做的功：力–位移图像下的面积、把弹簧继续拉长所做的功 ½k(x₂² − x₁²)，以及往返过程中摩擦力做的功 −f 乘路程。",
  ),
  strand: "mechanics",
  prerequisites: ["work-done-by-a-force", "hookes-law"],
  encompasses: [],
  intro: t(
    `$W = Fs$ assumes a force that stays the same. Most real forces do not: a bow string pulls harder the further it is drawn, an engine's push builds up, and friction turns round each time the motion does.

The way out is a picture. Plot the force against the displacement, and the work is the area underneath, whatever its shape.

In this lesson you find work from a force–distance graph, the work needed to stretch a spring further, and the work friction does over a trip that comes back on itself.`,
    `$W = Fs$ 假定力保持不变。实际中的力大多不是这样：弓弦拉得越开，拉力越大；发动机的推力逐渐增大；摩擦力每当运动掉头时也跟着掉头。

办法是画图。作出力随位移变化的图像，图线下的面积就是功，不论它是什么形状。

这节课由力–位移图像求功，求把弹簧继续拉长需要做的功，并求往返过程中摩擦力做的功。`,
  ),
  knowledgePoints: [graphKP, stretchKP, tripKP],
};

// Average and instantaneous power

/** powerIntro is the shared opening of the power knowledge points. */
const powerIntro = t(
  `Power is the rate of doing work. Over a stretch of time the **average power** is $\\bar P = \\frac{W}{t}$. At one instant, a force $F$ acting on a body moving at speed $v$ has the **instantaneous power**

$$P = Fv\\cos\\alpha$$

where $\\alpha$ is the angle between the force and the velocity.`,
  `功率是做功的快慢。在一段时间内，**平均功率** $\\bar P = \\frac{W}{t}$。在某一时刻，作用在速度为 $v$ 的物体上的力 $F$ 的**瞬时功率**为

$$P = Fv\\cos\\alpha$$

其中 $\\alpha$ 是力与速度方向的夹角。`,
);

/** fallCases are a body's mass in kg and the time in s it falls from rest. */
const fallCases: readonly (readonly [number, number])[] = [
  [1, 2],
  [2, 3],
  [0.5, 3],
  [4, 1],
  [3, 2.5],
  [5, 2],
  [0.2, 4],
  [10, 1.5],
  [2, 4],
  [6, 0.5],
  [0.4, 3],
  [8, 2.5],
];

const fallPowerKP = quantityKP(
  "average-power-of-gravity-in-a-fall",
  t("The average power of gravity in a fall", "下落过程中重力的平均功率"),
  both(
    powerIntro,
    `In a fall from rest lasting $t$, gravity does $W = mgh = mg \\cdot \\frac12 gt^2$, so its average power is

$$\\bar P = \\frac{W}{t} = mg \\cdot \\frac{gt}{2}$$

the weight times the **average** speed $\\frac{gt}{2}$.

> **Watch out.** $mg \\cdot gt$ is the power at the **end** of the fall, twice the average.`,
    `物体从静止下落时间 $t$，重力做功 $W = mgh = mg \\cdot \\frac12 gt^2$，所以平均功率为

$$\\bar P = \\frac{W}{t} = mg \\cdot \\frac{gt}{2}$$

即重力乘**平均**速度 $\\frac{gt}{2}$。

> **注意。** $mg \\cdot gt$ 是下落**末**时刻的功率，是平均功率的两倍。`,
  ),
  fallCases,
  ([m, t0]) => {
    const P = (m * G * G * t0) / 2;
    return {
      prompt: t(
        `A stone of mass $${m}\\ \\mathrm{kg}$ falls from rest for $${t0}\\ \\mathrm{s}$. Ignoring air resistance and taking ${gTex}, what is the average power of gravity over the fall?`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的石块从静止开始下落 $${t0}\\ \\mathrm{s}$。不计空气阻力，取 ${gTex}，下落过程中重力的平均功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss(m * G * G * t0, "That is the power at the end; the speed averages only gt/2.", "这是末时刻的功率；平均速度只有 gt/2。"),
        miss((m * G * G * t0 * t0) / 2, "That is the work; divide by the time.", "这是功；还要除以时间。"),
        miss((m * G * t0) / 2, "The force is the weight mg, not the mass.", "力是重力 mg，不是质量。"),
      ],
      reason: same(
        `$$h = \\frac12 g t^2 = ${sh(0.5 * G * t0 * t0)}\\ \\mathrm{m}, \\quad \\bar P = \\frac{mgh}{t} = \\frac{${sh(m * G)} \\times ${sh(0.5 * G * t0 * t0)}}{${t0}} = ${qv(P, "W")}$$`,
      ),
      check: t(
        `The weight $${sh(m * G)}\\ \\mathrm{N}$ times the average speed $\\frac{gt}{2} = ${sh((G * t0) / 2)}\\ \\mathrm{m/s}$ gives $${sh(P)}\\ \\mathrm{W}$ too. ✓`,
        `重力 $${sh(m * G)}\\ \\mathrm{N}$ 乘平均速度 $\\frac{gt}{2} = ${sh((G * t0) / 2)}\\ \\mathrm{m/s}$，同样得 $${sh(P)}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

/** launchCases are a ball's mass in kg, its launch speed in m/s and the time in s since it was thrown horizontally. */
const launchCases: readonly (readonly [number, number, number])[] = [
  [1, 10, 1],
  [2, 5, 1.5],
  [0.5, 8, 3],
  [3, 12, 0.8],
  [4, 6, 2],
  [0.2, 20, 2.5],
  [5, 15, 1.2],
  [1.5, 10, 3],
  [2.5, 4, 0.8],
  [0.6, 20, 2],
  [2, 30, 2.5],
  [0.3, 25, 3],
];

const instantKP = quantityKP(
  "power-of-gravity-at-an-instant",
  t("The power of gravity at an instant", "重力的瞬时功率"),
  both(
    powerIntro,
    `For a ball thrown horizontally, gravity is vertical while the velocity slants. Only the **vertical** part of the velocity, $v_y = gt$, lies along the force, so

$$P = mg\\,v\\cos\\alpha = mg\\,v_y = mg \\cdot gt$$

> **Watch out.** The horizontal speed $v_0$ is at right angles to gravity and adds nothing to its power.`,
    `平抛的小球受竖直向下的重力，速度却是斜的。只有速度的**竖直**分量 $v_y = gt$ 与重力同向，所以

$$P = mg\\,v\\cos\\alpha = mg\\,v_y = mg \\cdot gt$$

> **注意。** 水平速度 $v_0$ 与重力垂直，对重力的功率没有贡献。`,
  ),
  launchCases,
  ([m, v0, t0]) => {
    const vy = G * t0;
    const P = m * G * vy;
    return {
      prompt: t(
        `A ball of mass $${m}\\ \\mathrm{kg}$ is thrown horizontally at $${v0}\\ \\mathrm{m/s}$. Ignoring air resistance and taking ${gTex}, what is the power of gravity on it $${t0}\\ \\mathrm{s}$ later, before it lands?`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的小球以 $${v0}\\ \\mathrm{m/s}$ 的速度水平抛出。不计空气阻力，取 ${gTex}，抛出 $${t0}\\ \\mathrm{s}$ 时（尚未落地）重力的瞬时功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss(m * G * Math.hypot(v0, vy), "Only the vertical part of the velocity lies along gravity.", "只有速度的竖直分量与重力同向。"),
        miss(m * G * v0, "The horizontal speed is at right angles to gravity; use v_y = gt.", "水平速度与重力垂直；应该用 v_y = gt。"),
        miss(
          (m * G * vy) / 2,
          "That is the average power so far, not the power at that instant.",
          "这是这段时间的平均功率，不是该时刻的功率。",
        ),
      ],
      reason: same(`$$v_y = gt = ${sh(vy)}\\ \\mathrm{m/s}, \\quad P = mg\\,v_y = ${sh(m * G)} \\times ${sh(vy)} = ${qv(P, "W")}$$`),
      check: t(
        `The speed is $\\sqrt{${v0}^2 + ${sh(vy)}^2} = ${sh(Math.hypot(v0, vy))}\\ \\mathrm{m/s}$ at an angle with $\\cos\\alpha = \\frac{v_y}{v} = ${sh(vy / Math.hypot(v0, vy))}$ to the vertical, and $${sh(m * G)} \\times ${sh(Math.hypot(v0, vy))} \\times ${sh(vy / Math.hypot(v0, vy))} = ${sh(P)}\\ \\mathrm{W}$. ✓`,
        `速度大小为 $\\sqrt{${v0}^2 + ${sh(vy)}^2} = ${sh(Math.hypot(v0, vy))}\\ \\mathrm{m/s}$，与竖直方向夹角满足 $\\cos\\alpha = \\frac{v_y}{v} = ${sh(vy / Math.hypot(v0, vy))}$，而 $${sh(m * G)} \\times ${sh(Math.hypot(v0, vy))} \\times ${sh(vy / Math.hypot(v0, vy))} = ${sh(P)}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

/** angleCases are a pulling force in N, its angle above the horizontal in degrees, and the sled's speed in m/s. */
const angleCases: readonly (readonly [number, number, number])[] = [
  [50, 37, 2],
  [100, 60, 3],
  [40, 53, 5],
  [200, 30, 1.5],
  [80, 30, 2],
  [150, 37, 4],
  [60, 60, 6],
  [25, 53, 4],
  [120, 30, 2],
  [300, 53, 1.5],
  [90, 37, 3],
  [500, 60, 0.8],
];

const angleKP = quantityKP(
  "power-of-a-force-at-an-angle",
  t("The power of a force at an angle", "斜向拉力的功率"),
  both(
    powerIntro,
    `A rope pulling at an angle $\\alpha$ above the ground moves a sled along the ground. Only the component $F\\cos\\alpha$ lies along the motion, so the power is $P = Fv\\cos\\alpha$. In these problems $\\sin 37^\\circ = 0.6$ and $\\cos 37^\\circ = 0.8$.

> **Watch out.** $Fv$ would be right only if the rope were along the ground; $Fv\\sin\\alpha$ uses the part of the force that lifts, which does no work on a level track.`,
    `绳子以与水平方向成 $\\alpha$ 角的拉力拉着雪橇沿水平地面运动。只有分力 $F\\cos\\alpha$ 沿运动方向，所以功率 $P = Fv\\cos\\alpha$。本题取 $\\sin 37^\\circ = 0.6$，$\\cos 37^\\circ = 0.8$。

> **注意。** 只有绳子沿水平方向时 $Fv$ 才对；$Fv\\sin\\alpha$ 用的是向上提的分力，它在水平路面上不做功。`,
  ),
  angleCases,
  ([F, a, v]) => {
    const c = a === 37 ? 0.8 : a === 53 ? 0.6 : Math.cos(rad(a));
    const s = a === 37 ? 0.6 : a === 53 ? 0.8 : Math.sin(rad(a));
    const P = F * v * c;
    return {
      prompt: t(
        `A rope pulls a sled along level snow with a force of $${F}\\ \\mathrm{N}$ at $${a}^\\circ$ above the horizontal. The sled moves at a steady $${v}\\ \\mathrm{m/s}$. What is the power of the pull?`,
        `绳子以 $${F}\\ \\mathrm{N}$ 的拉力、与水平方向成 $${a}^\\circ$ 角斜向上拉雪橇，雪橇在水平雪地上以 $${v}\\ \\mathrm{m/s}$ 的速度匀速运动。拉力的功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss(F * v, "Only the component along the motion counts: multiply by cos α.", "只有沿运动方向的分力做功：要乘 cos α。"),
        miss(
          F * v * s,
          "The vertical part of the pull does no work; use cos α, not sin α.",
          "竖直分力不做功；应该用 cos α，而不是 sin α。",
        ),
      ],
      reason: same(`$$P = Fv\\cos\\alpha = ${F} \\times ${v} \\times ${sh(c)} = ${qv(P, "W")}$$`),
      check: t(
        `In one second the sled moves $${v}\\ \\mathrm{m}$ and the force along it, $${sh(F * c)}\\ \\mathrm{N}$, does $${sh(P)}\\ \\mathrm{J}$ of work. ✓`,
        `每秒雪橇移动 $${v}\\ \\mathrm{m}$，沿运动方向的分力 $${sh(F * c)}\\ \\mathrm{N}$ 做功 $${sh(P)}\\ \\mathrm{J}$。✓`,
      ),
    };
  },
);

/** averageAndInstantaneousPower teaches average power over a time and the power Fv cos α at an instant. */
export const averageAndInstantaneousPower: TopicDef = {
  id: "average-and-instantaneous-power",
  title: t("Average and Instantaneous Power", "平均功率和瞬时功率"),
  summary: t(
    "Tell average power W/t from instantaneous power Fv cos α: the average power of gravity in a fall, its power at an instant of a horizontal throw, and the power of a pull at an angle.",
    "区分平均功率 W/t 和瞬时功率 Fv cos α：下落过程中重力的平均功率、平抛运动中某一时刻重力的功率，以及斜向拉力的功率。",
  ),
  strand: "mechanics",
  prerequisites: ["power", "horizontal-launch"],
  encompasses: [],
  intro: t(
    `A sprinter's power over a whole race and at the moment of the start are very different numbers. Both are useful: one tells how much energy was spent in a time, the other how hard the body is working right now.

The first is work divided by time. The second is force times velocity, with only the part of the force along the velocity counting.

In this lesson you find the average power of gravity in a fall, the power of gravity at one instant of a horizontal throw, and the power of a pull at an angle to the motion.`,
    `短跑运动员整场比赛的功率和起跑那一刻的功率相差很大。两者都有用：前者说明一段时间里消耗了多少能量，后者说明此刻做功有多快。

前者是功除以时间。后者是力乘速度，而且只算力沿速度方向的部分。

这节课求下落过程中重力的平均功率、平抛运动中某一时刻重力的功率，以及与运动方向成一定角度的拉力的功率。`,
  ),
  knowledgePoints: [fallPowerKP, instantKP, angleKP],
};

// The work–energy theorem over a whole journey

/** journeyIntro is the shared opening of the whole-journey knowledge points. */
const journeyIntro = t(
  `The work–energy theorem holds for any stretch of a motion, so it can be applied to the **whole journey** at once. Choose a start and an end where the speeds are known, and add the work of every force over the part of the path where it acts:

$$W_1 + W_2 + \\cdots = \\frac12 mv_2^2 - \\frac12 mv_1^2$$

Forces that act only on some stretches, such as friction on a rough patch or the resistance of sand, count only there. There is no need to find the speed at the joins.`,
  `动能定理对运动的任何一段都成立，所以可以对**全过程**一次运用。选取速度已知的初、末状态，把每个力在它作用的那段路程上做的功加起来：

$$W_1 + W_2 + \\cdots = \\frac12 mv_2^2 - \\frac12 mv_1^2$$

只在某些阶段作用的力，比如粗糙路段的摩擦力、沙子的阻力，只计算那一段。不需要求各段交界处的速度。`,
);

/** sandCases are a ball's mass in kg, the height in m it falls from above the sand, and the depth in cm it sinks into the sand. */
const sandCases: readonly (readonly [number, number, number])[] = [
  [0.5, 2, 10],
  [1, 1.8, 20],
  [0.2, 5, 20],
  [2, 3, 30],
  [0.1, 4.5, 15],
  [5, 1, 25],
  [0.4, 2.4, 8],
  [1.5, 0.8, 16],
  [0.3, 6, 24],
  [3, 1.2, 40],
  [0.8, 3.6, 18],
  [0.05, 7, 35],
];

const sandKP = quantityKP(
  "resisting-force-of-sand",
  t("The resisting force of sand", "沙子的平均阻力"),
  both(
    journeyIntro,
    `A ball dropped from a height $H$ into sand stops after sinking a depth $d$. It starts and ends at rest, so the total work is zero. Gravity acts over the whole drop, $H + d$; the sand's average force $f$ acts only over $d$:

$$mg(H + d) - fd = 0 \\quad\\Rightarrow\\quad f = \\frac{mg(H + d)}{d}$$

> **Watch out.** Gravity keeps pulling while the ball sinks: its work is $mg(H + d)$, not $mgH$.`,
    `小球从高 $H$ 处落入沙坑，陷入深度 $d$ 后停下。初、末速度都为零，所以总功为零。重力在全程 $H + d$ 上做功，沙子的平均阻力 $f$ 只在 $d$ 上做功：

$$mg(H + d) - fd = 0 \\quad\\Rightarrow\\quad f = \\frac{mg(H + d)}{d}$$

> **注意。** 小球陷入沙中时重力仍在做功：重力做的功是 $mg(H + d)$，不是 $mgH$。`,
  ),
  sandCases,
  ([m, H, c]) => {
    const d = c / 100;
    const f = (m * G * (H + d)) / d;
    return {
      prompt: t(
        `A ball of mass $${m}\\ \\mathrm{kg}$ is dropped from rest $${H}\\ \\mathrm{m}$ above a sand pit and sinks $${c}\\ \\mathrm{cm}$ into the sand before stopping. Ignoring air resistance and taking ${gTex}, what is the average resisting force of the sand?`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的小球从沙坑上方 $${H}\\ \\mathrm{m}$ 处由静止释放，落入沙中 $${c}\\ \\mathrm{cm}$ 后停下。不计空气阻力，取 ${gTex}，沙子对小球的平均阻力是多少？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        miss((m * G * H) / d, "Gravity keeps working while the ball sinks: use H + d.", "小球陷入沙中时重力仍做功：要用 H + d。"),
        miss(
          (m * G * (H - d)) / d,
          "The ball goes down the extra d, so gravity's work grows: H + d, not H − d.",
          "小球又向下运动了 d，重力做功增加：是 H + d，不是 H − d。",
        ),
      ],
      reason: same(`$$f = \\frac{mg(H + d)}{d} = \\frac{${sh(m * G)} \\times (${H} + ${sh(d)})}{${sh(d)}} = ${qv(f, "N")}$$`),
      check: t(
        `Gravity does $${sh(m * G * (H + d))}\\ \\mathrm{J}$ and the sand $-${sh(f)} \\times ${sh(d)} = -${sh(f * d)}\\ \\mathrm{J}$: the total is zero, as the ball starts and ends at rest. ✓`,
        `重力做功 $${sh(m * G * (H + d))}\\ \\mathrm{J}$，沙子做功 $-${sh(f)} \\times ${sh(d)} = -${sh(f * d)}\\ \\mathrm{J}$：总功为零，与初、末速度都为零相符。✓`,
      ),
    };
  },
);

/** curveCases are a block's mass in kg, the height in m it is released from, and its speed in m/s at the bottom. */
const curveCases: readonly (readonly [number, number, number])[] = [
  [1, 5, 8],
  [2, 3, 6],
  [0.5, 10, 12],
  [3, 2, 4],
  [0.2, 20, 16],
  [5, 1.5, 5],
  [4, 4, 6],
  [1.5, 6, 10],
  [0.8, 12.5, 15],
  [2.5, 2.4, 4],
  [10, 0.8, 3],
  [6, 5, 8],
];

const curveKP = quantityKP(
  "work-against-friction-on-a-curved-track",
  t("Work against friction on a curved track", "曲面上克服摩擦力做的功"),
  both(
    journeyIntro,
    `On a curved, rough track the friction changes from point to point, so its work cannot be found as force times distance. The work–energy theorem gives it anyway. Gravity does $mgh$; the normal force does none; friction does $W_f$:

$$mgh + W_f = \\frac12 mv^2 \\quad\\Rightarrow\\quad W_{\\text{against}} = -W_f = mgh - \\frac12 mv^2$$

> **Watch out.** The work against friction is the energy **missing** at the bottom, not the whole $mgh$.`,
    `在粗糙的曲面上，摩擦力处处不同，无法用力乘距离来求它做的功。动能定理照样能求。重力做功 $mgh$，支持力不做功，摩擦力做功 $W_f$：

$$mgh + W_f = \\frac12 mv^2 \\quad\\Rightarrow\\quad W_{\\text{克}} = -W_f = mgh - \\frac12 mv^2$$

> **注意。** 克服摩擦力做的功是到达底端时**少了**的能量，而不是整个 $mgh$。`,
  ),
  curveCases,
  ([m, h, v]) => {
    const W = m * G * h - 0.5 * m * v * v;
    return {
      prompt: t(
        `A block of mass $${m}\\ \\mathrm{kg}$ is released from rest at a height of $${h}\\ \\mathrm{m}$ on a rough curved track and reaches the bottom at $${v}\\ \\mathrm{m/s}$. Taking ${gTex}, how much work is done against friction?`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的物块从粗糙曲面上高 $${h}\\ \\mathrm{m}$ 处由静止滑下，到达底端时速度为 $${v}\\ \\mathrm{m/s}$。取 ${gTex}，物块克服摩擦力做了多少功？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        miss(m * G * h, "Not all of mgh is lost: some became kinetic energy.", "mgh 并没有全部损失：一部分变成了动能。"),
        miss(
          0.5 * m * v * v,
          "That is the kinetic energy gained; the work against friction is what is missing.",
          "这是获得的动能；克服摩擦力做的功是少了的那部分。",
        ),
        miss(
          m * G * h + 0.5 * m * v * v,
          "Friction takes energy away: subtract the kinetic energy from mgh.",
          "摩擦力消耗能量：应从 mgh 中减去动能。",
        ),
      ],
      reason: same(`$$W = mgh - \\frac12 mv^2 = ${sh(m * G * h)} - ${sh(0.5 * m * v * v)} = ${qv(W, "J")}$$`),
      check: t(
        `Without friction the block would arrive at $\\sqrt{2gh} = ${sh(Math.sqrt(2 * G * h))}\\ \\mathrm{m/s}$, faster than $${v}\\ \\mathrm{m/s}$, so some energy was indeed lost. ✓`,
        `如果没有摩擦，物块到达底端的速度应为 $\\sqrt{2gh} = ${sh(Math.sqrt(2 * G * h))}\\ \\mathrm{m/s}$，比 $${v}\\ \\mathrm{m/s}$ 大，确实有能量损失。✓`,
      ),
    };
  },
);

/** floorCases are a ramp's height in m, the floor's coefficient of friction, and the block's speed in m/s at the top of the ramp. */
const floorCases: readonly (readonly [number, number, number])[] = [
  [0.8, 0.2, 2],
  [1.2, 0.3, 4],
  [0.45, 0.5, 3],
  [2, 0.4, 2],
  [0.6, 0.1, 1],
  [1.5, 0.25, 5],
  [0.3, 0.15, 2],
  [3.2, 0.5, 6],
  [1, 0.2, 3],
  [0.5, 0.4, 4],
  [2.4, 0.6, 6],
  [0.9, 0.3, 1],
];

const floorKP = quantityKP(
  "distance-slid-on-a-rough-floor",
  t("Distance slid on a rough floor", "在粗糙水平面上滑行的距离"),
  both(
    journeyIntro,
    `A block pushed off the top of a smooth ramp of height $h$ with speed $v_0$ slides onto a rough floor and stops after a distance $s$. Over the whole journey gravity does $mgh$ and the floor's friction does $-\\mu mgs$:

$$mgh - \\mu mgs = 0 - \\frac12 mv_0^2 \\quad\\Rightarrow\\quad s = \\frac{h + \\frac{v_0^2}{2g}}{\\mu}$$

The mass cancels.

> **Watch out.** Both the height and the starting speed supply energy that friction must remove.`,
    `物块以速度 $v_0$ 从高 $h$ 的光滑斜坡顶端滑下，滑上粗糙水平面，滑行距离 $s$ 后停下。全过程中重力做功 $mgh$，水平面的摩擦力做功 $-\\mu mgs$：

$$mgh - \\mu mgs = 0 - \\frac12 mv_0^2 \\quad\\Rightarrow\\quad s = \\frac{h + \\frac{v_0^2}{2g}}{\\mu}$$

质量约去了。

> **注意。** 高度和初速度都提供了能量，摩擦力要把它们全部消耗掉。`,
  ),
  floorCases,
  ([h, mu, v0]) => {
    const s = (h + (v0 * v0) / (2 * G)) / mu;
    return {
      prompt: t(
        `A block leaves the top of a smooth ramp $${h}\\ \\mathrm{m}$ high at $${v0}\\ \\mathrm{m/s}$, slides down, and runs onto a level floor where the coefficient of sliding friction is $${mu}$. Taking ${gTex}, how far does it slide along the floor before stopping?`,
        `物块以 $${v0}\\ \\mathrm{m/s}$ 的速度从高 $${h}\\ \\mathrm{m}$ 的光滑斜坡顶端滑下，滑上动摩擦因数为 $${mu}$ 的水平地面。取 ${gTex}，它在水平地面上滑行多远后停下？`,
      ),
      answer: s,
      unit: "m",
      mistakes: [
        miss(h / mu, "The block also started with kinetic energy ½mv₀².", "物块开始时还有动能 ½mv₀²。"),
        miss((v0 * v0) / (2 * mu * G), "The drop in height also gives energy mgh.", "下降的高度也提供了能量 mgh。"),
        miss(
          mu * (h + (v0 * v0) / (2 * G)),
          "Friction's work is μmgs, so divide by μ, not multiply.",
          "摩擦力做功 μmgs，应除以 μ，而不是乘 μ。",
        ),
      ],
      reason: same(`$$s = \\frac{h + \\frac{v_0^2}{2g}}{\\mu} = \\frac{${h} + ${sh((v0 * v0) / (2 * G))}}{${mu}} = ${qv(s, "m")}$$`),
      check: t(
        `For each kilogram: gravity gives $${sh(G * h)}\\ \\mathrm{J}$, the start $${sh((v0 * v0) / 2)}\\ \\mathrm{J}$, and friction takes $${sh(mu * G)} \\times ${sh(s)} = ${sh(mu * G * s)}\\ \\mathrm{J}$, the same. ✓`,
        `按每千克计：重力提供 $${sh(G * h)}\\ \\mathrm{J}$，初动能 $${sh((v0 * v0) / 2)}\\ \\mathrm{J}$，摩擦力消耗 $${sh(mu * G)} \\times ${sh(s)} = ${sh(mu * G * s)}\\ \\mathrm{J}$，两者相等。✓`,
      ),
    };
  },
);

/** workEnergyTheoremOverAWholeJourney teaches applying the work–energy theorem to a whole journey with several stages. */
export const workEnergyTheoremOverAWholeJourney: TopicDef = {
  id: "work-energy-theorem-over-a-whole-journey",
  title: t("The Work–Energy Theorem over a Whole Journey", "全过程运用动能定理"),
  summary: t(
    "Apply the work–energy theorem to a whole journey of several stages at once: the resisting force of sand, the work against friction on a curved track, and the distance a block slides on a rough floor after a ramp.",
    "对包含几个阶段的全过程一次运用动能定理：沙子的平均阻力、曲面上克服摩擦力做的功，以及物块滑下斜坡后在粗糙水平面上滑行的距离。",
  ),
  strand: "mechanics",
  prerequisites: ["work-energy-theorem"],
  encompasses: [],
  intro: t(
    `Newton's laws take a journey one stage at a time: an acceleration for each part, a speed at each join. The work–energy theorem can leap from start to finish in one step.

It only needs the speeds at the two ends and the work of each force over its own stretch. It even handles forces that change in ways no formula describes, like friction on a curved track.

In this lesson you find the resisting force of sand, the work done against friction on a curved track, and how far a block slides on a rough floor after coming down a ramp.`,
    `用牛顿定律分析一段旅程，要一段一段地来：每段求加速度，每个交界处求速度。动能定理却可以一步从起点跨到终点。

它只需要两端的速度和每个力在各自作用段上做的功。即使力的变化无法用公式描述，比如曲面上的摩擦力，它也能处理。

这节课求沙子的平均阻力、曲面上克服摩擦力做的功，以及物块滑下斜坡后在粗糙水平面上滑行的距离。`,
  ),
  knowledgePoints: [sandKP, curveKP, floorKP],
};

// Work and changes of energy

/** changeIntro is the shared opening of the work-and-energy knowledge points. */
const changeIntro = t(
  `Each kind of work changes one kind of energy:

- the work of the **resultant** force changes the kinetic energy, $W_{\\text{net}} = \\Delta E_k$;
- the work of **gravity** changes the gravitational potential energy, $W_G = -\\Delta E_p$;
- the work of all forces **other than gravity and spring forces** changes the **mechanical energy**, $W_{\\text{other}} = \\Delta E$.`,
  `每一种功对应一种能量的变化：

- **合力**做的功等于动能的变化，$W_{\\text{合}} = \\Delta E_k$；
- **重力**做的功等于重力势能变化的负值，$W_G = -\\Delta E_p$；
- **除重力和弹簧弹力以外**的力做的功等于**机械能**的变化，$W_{\\text{其他}} = \\Delta E$。`,
);

/** liftCases are a load's mass in kg, its upward acceleration in m/s², and the height in m it is lifted from rest. */
const liftCases: readonly (readonly [number, number, number])[] = [
  [50, 2, 10],
  [100, 1, 5],
  [20, 5, 3],
  [200, 0.5, 8],
  [10, 3, 4],
  [80, 2.5, 5],
  [500, 1, 2],
  [30, 4, 10],
  [5, 6, 2],
  [150, 2, 3],
  [1000, 0.4, 1.5],
  [40, 1.5, 10],
];

const liftKP = quantityKP(
  "mechanical-energy-gained-when-lifted",
  t("Mechanical energy gained when lifted", "提升过程中机械能的增加"),
  both(
    changeIntro,
    `A crane lifts a load with an upward acceleration $a$. Its pull is $F = m(g + a)$, and it is the only force besides gravity, so over a height $h$ the mechanical energy rises by

$$\\Delta E = Fh = m(g + a)h$$

That is the gain in potential energy $mgh$ plus the gain in kinetic energy $mah$.

> **Watch out.** $mgh$ alone is only the potential energy; $mah$ alone is only the kinetic energy.`,
    `起重机以向上的加速度 $a$ 提升重物。拉力 $F = m(g + a)$，它是除重力外唯一的力，所以上升高度 $h$ 时机械能增加

$$\\Delta E = Fh = m(g + a)h$$

即重力势能的增加 $mgh$ 加上动能的增加 $mah$。

> **注意。** 只算 $mgh$ 只是势能的增加；只算 $mah$ 只是动能的增加。`,
  ),
  liftCases,
  ([m, a, h]) => {
    const E = m * (G + a) * h;
    return {
      prompt: t(
        `A crane lifts a load of $${m}\\ \\mathrm{kg}$ from rest with a steady upward acceleration of $${a}\\ \\mathrm{m/s^2}$. Taking ${gTex}, by how much does the load's mechanical energy increase as it rises $${h}\\ \\mathrm{m}$?`,
        `起重机把 $${m}\\ \\mathrm{kg}$ 的重物由静止开始以 $${a}\\ \\mathrm{m/s^2}$ 的加速度匀加速向上提升。取 ${gTex}，重物上升 $${h}\\ \\mathrm{m}$ 时机械能增加了多少？`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        miss(m * G * h, "That is only the potential energy; the load also gains kinetic energy.", "这只是势能的增加；重物还获得了动能。"),
        miss(m * a * h, "That is only the kinetic energy (the work of the resultant force).", "这只是动能的增加（合力做的功）。"),
        miss(
          m * (G - a) * h,
          "The pull must exceed the weight to accelerate the load upwards: m(g + a).",
          "要使重物向上加速，拉力必须大于重力：m(g + a)。",
        ),
      ],
      reason: same(`$$\\Delta E = m(g + a)h = ${m} \\times (${G} + ${a}) \\times ${h} = ${qv(E, "J")}$$`),
      check: t(
        `The potential energy rises by $mgh = ${sh(m * G * h)}\\ \\mathrm{J}$ and the kinetic energy by $mah = ${sh(m * a * h)}\\ \\mathrm{J}$; together $${sh(E)}\\ \\mathrm{J}$. ✓`,
        `重力势能增加 $mgh = ${sh(m * G * h)}\\ \\mathrm{J}$，动能增加 $mah = ${sh(m * a * h)}\\ \\mathrm{J}$，合计 $${sh(E)}\\ \\mathrm{J}$。✓`,
      ),
    };
  },
);

/** airCases are a ball's mass in kg, its launch speed in m/s straight up, and the height in m it reaches. */
const airCases: readonly (readonly [number, number, number])[] = [
  [0.5, 20, 16],
  [0.2, 30, 40],
  [1, 10, 4],
  [0.1, 40, 72],
  [2, 15, 9],
  [0.3, 25, 25],
  [0.4, 12, 6],
  [0.05, 50, 100],
  [1.5, 16, 10],
  [0.6, 18, 15],
  [0.25, 24, 24],
  [3, 8, 2.5],
];

const airKP = quantityKP(
  "air-resistance-from-a-height-reached",
  t("Air resistance from the height reached", "由上升高度求空气阻力"),
  both(
    changeIntro,
    `A ball thrown straight up at $v_0$ would reach $\\frac{v_0^2}{2g}$ without air. It reaches a lower height $h$ because the air resistance $f$, a force other than gravity, takes mechanical energy:

$$-fh = mgh - \\frac12 mv_0^2 \\quad\\Rightarrow\\quad f = \\frac{\\frac12 mv_0^2 - mgh}{h}$$

> **Watch out.** At the top the ball still has potential energy $mgh$; only the rest of the starting kinetic energy went to the air.`,
    `以 $v_0$ 竖直上抛的小球，没有空气阻力时能上升 $\\frac{v_0^2}{2g}$。它只升到较低的高度 $h$，是因为空气阻力 $f$（重力以外的力）消耗了机械能：

$$-fh = mgh - \\frac12 mv_0^2 \\quad\\Rightarrow\\quad f = \\frac{\\frac12 mv_0^2 - mgh}{h}$$

> **注意。** 小球在最高点仍有势能 $mgh$；只有初动能中剩下的部分被空气消耗。`,
  ),
  airCases,
  ([m, v0, h]) => {
    const f = (0.5 * m * v0 * v0 - m * G * h) / h;
    return {
      prompt: t(
        `A ball of mass $${m}\\ \\mathrm{kg}$ is thrown straight up at $${v0}\\ \\mathrm{m/s}$ and rises $${h}\\ \\mathrm{m}$. Taking ${gTex} and treating the air resistance as constant, how large is it?`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的小球以 $${v0}\\ \\mathrm{m/s}$ 的速度竖直上抛，上升了 $${h}\\ \\mathrm{m}$。取 ${gTex}，把空气阻力看作恒力，它的大小是多少？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        miss(
          (0.5 * m * v0 * v0) / h,
          "At the top the ball still has potential energy mgh; subtract it.",
          "小球在最高点仍有势能 mgh，要减去。",
        ),
        miss(
          (0.5 * m * v0 * v0 + m * G * h) / h,
          "The potential energy is kept, not lost: subtract mgh.",
          "势能是保留下来的，不是损失的：要减去 mgh。",
        ),
      ],
      reason: same(`$$f = \\frac{\\frac12 mv_0^2 - mgh}{h} = \\frac{${sh(0.5 * m * v0 * v0)} - ${sh(m * G * h)}}{${h}} = ${qv(f, "N")}$$`),
      check: t(
        `Gravity and air together decelerate the ball at $g + \\frac{f}{m} = ${sh(G + f / m)}\\ \\mathrm{m/s^2}$, and $\\frac{v_0^2}{2a} = \\frac{${v0}^2}{2 \\times ${sh(G + f / m)}} = ${sh((v0 * v0) / (2 * (G + f / m)))}\\ \\mathrm{m}$, the height reached. ✓`,
        `重力和空气阻力一起使小球的加速度大小为 $g + \\frac{f}{m} = ${sh(G + f / m)}\\ \\mathrm{m/s^2}$，而 $\\frac{v_0^2}{2a} = \\frac{${v0}^2}{2 \\times ${sh(G + f / m)}} = ${sh((v0 * v0) / (2 * (G + f / m)))}\\ \\mathrm{m}$，正是上升的高度。✓`,
      ),
    };
  },
);

/** roughCases are a block's mass in kg, the slope's angle in degrees, the coefficient of friction, and the distance in m it slides down. */
const roughCases: readonly (readonly [number, number, number, number])[] = [
  [2, 37, 0.25, 5],
  [5, 30, 0.2, 4],
  [1, 53, 0.5, 3],
  [10, 37, 0.1, 6],
  [4, 30, 0.3, 2.5],
  [3, 53, 0.4, 5],
  [0.5, 37, 0.5, 8],
  [8, 60, 0.25, 4],
  [6, 37, 0.2, 10],
  [2.5, 53, 0.3, 6],
  [1.5, 30, 0.4, 3],
  [20, 60, 0.15, 2],
];

const roughKP = quantityKP(
  "mechanical-energy-lost-on-a-rough-slope",
  t("Mechanical energy lost on a rough slope", "粗糙斜面上机械能的损失"),
  both(
    changeIntro,
    `On a slope at angle $\\theta$ the normal force is $mg\\cos\\theta$, so the sliding friction is $f = \\mu mg\\cos\\theta$. It is the only force besides gravity that does work, so sliding a distance $L$ loses mechanical energy

$$\\Delta E = fL = \\mu mg\\cos\\theta \\cdot L$$

which becomes heat. In these problems $\\sin 37^\\circ = 0.6$ and $\\cos 37^\\circ = 0.8$.

> **Watch out.** On a slope the normal force is $mg\\cos\\theta$, not $mg$.`,
    `在倾角为 $\\theta$ 的斜面上，支持力为 $mg\\cos\\theta$，滑动摩擦力 $f = \\mu mg\\cos\\theta$。它是除重力外唯一做功的力，所以滑行距离 $L$ 时损失的机械能为

$$\\Delta E = fL = \\mu mg\\cos\\theta \\cdot L$$

这部分能量变成了内能。本题取 $\\sin 37^\\circ = 0.6$，$\\cos 37^\\circ = 0.8$。

> **注意。** 斜面上的支持力是 $mg\\cos\\theta$，不是 $mg$。`,
  ),
  roughCases,
  ([m, a, mu, L]) => {
    const c = a === 37 ? 0.8 : a === 53 ? 0.6 : Math.cos(rad(a));
    const s = a === 37 ? 0.6 : a === 53 ? 0.8 : Math.sin(rad(a));
    const E = mu * m * G * c * L;
    return {
      prompt: t(
        `A block of mass $${m}\\ \\mathrm{kg}$ slides $${L}\\ \\mathrm{m}$ down a slope at $${a}^\\circ$ to the horizontal. The coefficient of sliding friction is $${mu}$, and ${gTex}. How much mechanical energy does it lose?`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的物块沿倾角为 $${a}^\\circ$ 的斜面下滑 $${L}\\ \\mathrm{m}$，动摩擦因数为 $${mu}$，取 ${gTex}。物块损失了多少机械能？`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        miss(mu * m * G * L, "On a slope the normal force is mg cos θ, not mg.", "斜面上的支持力是 mg cos θ，不是 mg。"),
        miss(
          mu * m * G * s * L,
          "The normal force is the component of the weight across the slope: mg cos θ.",
          "支持力等于重力垂直于斜面的分力 mg cos θ。",
        ),
        miss(
          m * G * s * L,
          "That is the potential energy lost; part of it became kinetic energy.",
          "这是减少的重力势能；其中一部分变成了动能。",
        ),
      ],
      reason: same(
        `$$\\Delta E = \\mu mg\\cos\\theta \\cdot L = ${mu} \\times ${sh(m * G)} \\times ${sh(c)} \\times ${L} = ${qv(E, "J")}$$`,
      ),
      check: t(
        `The potential energy falls by $mgL\\sin\\theta = ${sh(m * G * s * L)}\\ \\mathrm{J}$; of that, $${sh(E)}\\ \\mathrm{J}$ is lost to heat and $${sh(m * G * s * L - E)}\\ \\mathrm{J}$ becomes kinetic energy. ✓`,
        `重力势能减少 $mgL\\sin\\theta = ${sh(m * G * s * L)}\\ \\mathrm{J}$，其中 $${sh(E)}\\ \\mathrm{J}$ 变成内能，$${sh(m * G * s * L - E)}\\ \\mathrm{J}$ 变成动能。✓`,
      ),
    };
  },
);

/** workAndChangesOfEnergy teaches which work changes which energy: lifting with an acceleration, air resistance from a height reached, and energy lost on a rough slope. */
export const workAndChangesOfEnergy: TopicDef = {
  id: "work-and-changes-of-energy",
  title: t("Work and Changes of Energy", "功能关系"),
  summary: t(
    "Match each kind of work with the energy it changes: the work of forces other than gravity changes mechanical energy, as when a load is lifted with an acceleration, air resistance slows a ball thrown up, or friction acts on a slope.",
    "把每一种功与它改变的能量对应起来：除重力以外的力做的功等于机械能的变化，例如加速提升重物、空气阻力使上抛的小球减速、斜面上的摩擦力做功。",
  ),
  strand: "mechanics",
  prerequisites: ["conservation-of-mechanical-energy", "slopes-with-friction"],
  encompasses: [],
  intro: t(
    `Work is how energy changes form, and each force has its own account. Gravity moves energy between kinetic and potential; a crane's pull adds mechanical energy; friction and air resistance take it away as heat.

Knowing which work matches which change lets you skip the details of the motion and go straight to the answer.

In this lesson you find the mechanical energy a load gains when lifted with an acceleration, the air resistance on a ball from the height it reaches, and the energy a block loses sliding down a rough slope.`,
    `做功是能量转化的过程，每个力都有自己的账。重力使能量在动能和势能之间转化；起重机的拉力增加机械能；摩擦力和空气阻力把机械能变成内能。

弄清哪种功对应哪种能量的变化，就可以不管运动的细节，直接得到结果。

这节课求加速提升重物时机械能的增加，由上升高度求小球受到的空气阻力，并求物块沿粗糙斜面下滑时损失的机械能。`,
  ),
  knowledgePoints: [liftKP, airKP, roughKP],
};

// Power stations and stored energy

/** storeIntro is the shared opening of the power station and battery knowledge points. */
const storeIntro = t(
  `Every step that turns energy from one form into another has an **efficiency** $\\eta = \\frac{E_{\\text{out}}}{E_{\\text{in}}}$, always less than one. A battery's **capacity** in milliampere-hours is a **charge**: $1\\ \\mathrm{mA \\cdot h} = 10^{-3}\\ \\mathrm{A} \\times 3600\\ \\mathrm{s} = 3.6\\ \\mathrm{C}$. The energy it holds is that charge times its voltage, $E = QU$.`,
  `能量从一种形式转化为另一种形式的每一步都有**效率** $\\eta = \\frac{E_{\\text{出}}}{E_{\\text{入}}}$，总小于 1。电池的**容量**以毫安时为单位，它是**电荷量**：$1\\ \\mathrm{mA \\cdot h} = 10^{-3}\\ \\mathrm{A} \\times 3600\\ \\mathrm{s} = 3.6\\ \\mathrm{C}$。电池储存的能量等于电荷量乘电压，$E = QU$。`,
);

/** coalCases are a power station's electrical output in MW, its overall efficiency in percent, and the running time in hours. */
const coalCases: readonly (readonly [number, number, number])[] = [
  [300, 40, 1],
  [600, 45, 1],
  [100, 30, 2],
  [1000, 40, 1],
  [200, 35, 3],
  [50, 25, 4],
  [350, 38, 2],
  [660, 42, 1],
  [125, 32, 6],
  [800, 45, 0.5],
  [150, 30, 1],
  [450, 40, 2],
];

const coalKP = quantityKP(
  "coal-burned-by-a-power-station",
  t("Coal burned by a power station", "火力发电厂消耗的煤"),
  both(
    storeIntro,
    `A coal-fired power station turns the heat of burning coal into electrical energy. If it delivers power $P$ for a time $t$ with an overall efficiency $\\eta$, the coal must supply $\\frac{Pt}{\\eta}$, so with a heat of combustion $q$ it burns

$$m = \\frac{Pt}{\\eta q}$$

> **Watch out.** The efficiency is less than one, so the coal must supply **more** energy than the electricity delivered: divide by $\\eta$.`,
    `燃煤电厂把煤燃烧放出的热量转化为电能。如果它以功率 $P$ 发电时间 $t$，总效率为 $\\eta$，煤需要提供的能量为 $\\frac{Pt}{\\eta}$，煤的热值为 $q$ 时，消耗煤的质量为

$$m = \\frac{Pt}{\\eta q}$$

> **注意。** 效率小于 1，所以煤提供的能量要**多于**输出的电能：应除以 $\\eta$。`,
  ),
  coalCases,
  ([P, e, h]) => {
    const eta = e / 100;
    const W = P * 1e6 * h * 3600;
    const m = W / (eta * Q_COAL);
    return {
      prompt: t(
        `A coal-fired power station delivers $${P}\\ \\mathrm{MW}$ of electrical power with an overall efficiency of $${e}\\%$. The heat of combustion of its coal is $2.9 \\times 10^{7}\\ \\mathrm{J/kg}$. How much coal does it burn in $${h}\\ \\mathrm{h}$?`,
        `某燃煤电厂输出电功率 $${P}\\ \\mathrm{MW}$，总效率为 $${e}\\%$，所用煤的热值为 $2.9 \\times 10^{7}\\ \\mathrm{J/kg}$。它在 $${h}\\ \\mathrm{h}$ 内要烧掉多少煤？`,
      ),
      answer: m,
      unit: "kg",
      mistakes: [
        miss(
          W / Q_COAL,
          "Only part of the coal's heat becomes electricity: divide by η as well.",
          "煤放出的热量只有一部分变成电能：还要除以 η。",
        ),
        miss(
          (eta * W) / Q_COAL,
          "The coal must supply more than the electricity delivered: divide by η, not multiply.",
          "煤提供的能量要多于输出的电能：应除以 η，而不是乘 η。",
        ),
      ],
      reason: t(
        `The electrical energy is $W = Pt = ${P} \\times 10^{6} \\times ${sh(h * 3600)} = ${sh(W)}\\ \\mathrm{J}$:

$$m = \\frac{W}{\\eta q} = \\frac{${sh(W)}}{${sh(eta)} \\times 2.9 \\times 10^{7}} = ${qv(m, "kg")}$$`,
        `输出的电能 $W = Pt = ${P} \\times 10^{6} \\times ${sh(h * 3600)} = ${sh(W)}\\ \\mathrm{J}$：

$$m = \\frac{W}{\\eta q} = \\frac{${sh(W)}}{${sh(eta)} \\times 2.9 \\times 10^{7}} = ${qv(m, "kg")}$$`,
      ),
      check: t(
        `The coal gives $${sh(m)} \\times 2.9 \\times 10^{7} = ${sh(m * Q_COAL)}\\ \\mathrm{J}$ of heat, and $${e}\\%$ of it is $${sh(W)}\\ \\mathrm{J}$, the electrical energy. ✓`,
        `这些煤放出 $${sh(m)} \\times 2.9 \\times 10^{7} = ${sh(m * Q_COAL)}\\ \\mathrm{J}$ 的热量，其中 $${e}\\%$ 为 $${sh(W)}\\ \\mathrm{J}$，正是输出的电能。✓`,
      ),
    };
  },
);

/** batteryCases are a battery's capacity in mA·h and its voltage in V. */
const batteryCases: readonly (readonly [number, number])[] = [
  [4000, 3.7],
  [3000, 3.8],
  [5000, 3.85],
  [2500, 3.7],
  [4500, 3.87],
  [10000, 3.7],
  [20000, 3.7],
  [3200, 3.8],
  [6000, 3.85],
  [2000, 4.2],
  [3600, 3.7],
  [4800, 3.82],
];

const batteryKP = quantityKP(
  "energy-stored-in-a-battery",
  t("Energy stored in a battery", "电池储存的能量"),
  both(
    storeIntro,
    `A battery rated $C$ milliampere-hours at voltage $U$ holds the charge $Q = C \\times 3.6\\ \\mathrm{C}$, and the energy

$$E = QU$$

> **Watch out.** Turn milliampere-hours into coulombs first: milli means a thousandth, and an hour is $3600\\ \\mathrm{s}$.`,
    `标有 $C$ 毫安时、电压为 $U$ 的电池储存的电荷量为 $Q = C \\times 3.6\\ \\mathrm{C}$，储存的能量为

$$E = QU$$

> **注意。** 先把毫安时换算成库仑：毫是千分之一，1 小时是 $3600\\ \\mathrm{s}$。`,
  ),
  batteryCases,
  ([C, U]) => {
    const Q = C * 3.6;
    const E = (Q * U) / 1000;
    return {
      prompt: t(
        `A phone battery is rated $${C}\\ \\mathrm{mA \\cdot h}$ at $${U}\\ \\mathrm{V}$. How much energy does it store when full?`,
        `某手机电池标有 $${C}\\ \\mathrm{mA \\cdot h}$、$${U}\\ \\mathrm{V}$。充满电时它储存了多少能量？`,
      ),
      answer: E,
      unit: "kJ",
      mistakes: [
        miss(
          C * 3.6 * U,
          "The capacity is in milliampere-hours: divide by 1000 to get ampere-hours.",
          "容量的单位是毫安时：要除以 1000 化成安时。",
        ),
        miss(
          (C * U) / 1000,
          "That is in watt-hours; an hour is 3600 s, so multiply by 3.6 to get kilojoules.",
          "这是以瓦时为单位的；1 小时是 3600 s，乘 3.6 才是千焦。",
        ),
      ],
      reason: same(
        `$$Q = ${C} \\times 10^{-3}\\ \\mathrm{A} \\times 3600\\ \\mathrm{s} = ${sh(Q)}\\ \\mathrm{C}, \\quad E = QU = ${sh(Q)} \\times ${U} = ${sh(Q * U)}\\ \\mathrm{J} = ${qv(E, "kJ")}$$`,
      ),
      check: t(
        `In watt-hours: $${sh(C / 1000)}\\ \\mathrm{A \\cdot h} \\times ${U}\\ \\mathrm{V} = ${sh((C * U) / 1000)}\\ \\mathrm{W \\cdot h}$, and each watt-hour is $3.6\\ \\mathrm{kJ}$: $${sh(E)}\\ \\mathrm{kJ}$. ✓`,
        `用瓦时计算：$${sh(C / 1000)}\\ \\mathrm{A \\cdot h} \\times ${U}\\ \\mathrm{V} = ${sh((C * U) / 1000)}\\ \\mathrm{W \\cdot h}$，每瓦时为 $3.6\\ \\mathrm{kJ}$：$${sh(E)}\\ \\mathrm{kJ}$。✓`,
      ),
    };
  },
);

/** chargeCases are a battery's capacity in mA·h and voltage in V, the charger's power in W, and the charging efficiency in percent. */
const chargeCases: readonly (readonly [number, number, number, number])[] = [
  [4000, 3.8, 20, 80],
  [3000, 3.85, 18, 75],
  [5000, 3.87, 33, 85],
  [4500, 3.85, 25, 80],
  [2500, 3.7, 10, 90],
  [4800, 3.88, 65, 75],
  [3200, 3.8, 15, 80],
  [6000, 3.85, 45, 85],
  [3600, 3.7, 12, 70],
  [5000, 3.85, 100, 80],
  [4000, 3.7, 5, 85],
  [10000, 3.7, 22.5, 80],
];

const chargeKP = quantityKP(
  "time-to-charge-a-battery",
  t("Time to charge a battery", "电池的充电时间"),
  both(
    storeIntro,
    `A charger drawing power $P$ with an efficiency $\\eta$ puts energy into the battery at the rate $\\eta P$. Filling a battery that holds $E$ takes

$$t = \\frac{E}{\\eta P}$$

> **Watch out.** Some of the charger's power is lost as heat, so charging takes **longer** than $\\frac{E}{P}$.`,
    `充电器的功率为 $P$、效率为 $\\eta$ 时，电能以 $\\eta P$ 的速率存入电池。把能储存 $E$ 的电池充满需要

$$t = \\frac{E}{\\eta P}$$

> **注意。** 充电器的一部分功率变成了热，所以充电时间比 $\\frac{E}{P}$ **长**。`,
  ),
  chargeCases,
  ([C, U, P, e]) => {
    const eta = e / 100;
    const E = C * 3.6 * U;
    const tm = E / (eta * P) / 60;
    return {
      prompt: t(
        `An empty phone battery rated $${C}\\ \\mathrm{mA \\cdot h}$ at $${U}\\ \\mathrm{V}$ is charged by a $${P}\\ \\mathrm{W}$ charger with an efficiency of $${e}\\%$. How many minutes does a full charge take?`,
        `一块标有 $${C}\\ \\mathrm{mA \\cdot h}$、$${U}\\ \\mathrm{V}$ 的手机电池电量耗尽，用功率为 $${P}\\ \\mathrm{W}$、效率为 $${e}\\%$ 的充电器充电。充满需要多少分钟？`,
      ),
      answer: tm,
      unit: "min",
      mistakes: [
        miss(E / P / 60, "Only η of the charger's power reaches the battery: divide by ηP.", "充电器的功率只有 η 存进电池：应除以 ηP。"),
        miss((eta * E) / P / 60, "Losses make charging slower: divide by η, not multiply.", "损耗使充电变慢：应除以 η，而不是乘 η。"),
      ],
      reason: same(
        `$$E = ${C} \\times 3.6 \\times ${U} = ${sh(E)}\\ \\mathrm{J}, \\quad t = \\frac{E}{\\eta P} = \\frac{${sh(E)}}{${sh(eta)} \\times ${P}} = ${sh(tm * 60)}\\ \\mathrm{s} = ${qv(tm, "min")}$$`,
      ),
      check: t(
        `The battery gains $${sh(eta * P)}\\ \\mathrm{J}$ each second, and $${sh(eta * P)} \\times ${sh(tm * 60)} = ${sh(E)}\\ \\mathrm{J}$, what it holds. ✓`,
        `电池每秒获得 $${sh(eta * P)}\\ \\mathrm{J}$，$${sh(eta * P)} \\times ${sh(tm * 60)} = ${sh(E)}\\ \\mathrm{J}$，正是它储存的能量。✓`,
      ),
    };
  },
);

/** powerStationsAndStoredEnergy teaches energy at a power station and in batteries: coal burned, energy in a battery, and charging time. */
export const powerStationsAndStoredEnergy: TopicDef = {
  id: "power-stations-and-stored-energy",
  title: t("Power Stations and Stored Energy", "发电厂与电池中的能量"),
  summary: t(
    "Follow energy into and out of store: the coal a power station burns from its output and efficiency, the energy a battery holds from its milliampere-hours and voltage, and the time a charger takes to fill it.",
    "追踪能量的来源与储存：由输出功率和效率求火力发电厂消耗的煤、由毫安时和电压求电池储存的能量，以及充电器充满电池所需的时间。",
  ),
  strand: "thermal",
  prerequisites: ["energy-sources-and-sustainability"],
  encompasses: [],
  intro: t(
    `The electricity that charges a phone at night was made moments earlier, much of it in China by burning coal. A large power station burns hundreds of tonnes an hour, and most of the energy in that coal never becomes electricity at all.

At the other end of the chain, the phone keeps its energy in a battery rated in milliampere-hours, a unit of charge that hides an energy once the voltage is known.

In this lesson you find how much coal a power station burns, how much energy a battery holds, and how long a charger takes to fill it.`,
    `夜里给手机充电的电，是片刻之前才发出来的，在中国其中很多来自燃煤。一座大型电厂每小时要烧掉几百吨煤，而煤中的能量大部分根本没有变成电能。

在这条链的另一端，手机把能量储存在电池里。电池的容量以毫安时为单位，这是电荷量的单位，知道电压后就能算出其中储存的能量。

这节课求发电厂消耗的煤、电池储存的能量，以及充电器充满电池所需的时间。`,
  ),
  knowledgePoints: [coalKP, batteryKP, chargeKP],
};

// Potentials in a uniform field

/** uniformIntro is the shared opening of the uniform-field potential knowledge points. */
const uniformIntro = t(
  `In a uniform field the potential falls **steadily** along the field: between two points the potential difference is $U = Ed$, where $d$ is the distance measured **along the field**. Two consequences follow:

- along any straight line the potential changes in proportion to the distance travelled;
- two equal, parallel segments have equal potential differences.`,
  `在匀强电场中，电势沿电场方向**均匀**降低：两点间的电势差 $U = Ed$，其中 $d$ 是两点**沿电场方向**的距离。由此可得：

- 沿任意一条直线，电势的变化与走过的距离成正比；
- 两条相等且平行的线段，两端的电势差相等。`,
);

/** cornerCases are the potentials in V of the corners A, B and C of a parallelogram ABCD. */
const cornerCases: readonly (readonly [number, number, number])[] = [
  [10, 4, -2],
  [12, 6, 2],
  [20, 8, -6],
  [5, -3, 1],
  [16, 10, 4],
  [0, -6, -9],
  [14, 2, 8],
  [-4, 6, 12],
  [9, 3, -1],
  [18, 12, -3],
  [7, -5, -1],
  [25, 15, -12],
];

const cornerKP = quantityKP(
  "potential-at-the-fourth-corner",
  t("The potential at the fourth corner", "平行四边形第四个顶点的电势"),
  both(
    uniformIntro,
    `In a parallelogram $ABCD$ in a uniform field, side $AB$ is equal and parallel to side $DC$, so $\\varphi_A - \\varphi_B = \\varphi_D - \\varphi_C$, and

$$\\varphi_D = \\varphi_A - \\varphi_B + \\varphi_C$$

> **Watch out.** Pair the sides that are parallel: $AB$ goes with $DC$, in the same direction.`,
    `在匀强电场中的平行四边形 $ABCD$ 里，$AB$ 与 $DC$ 平行且相等，所以 $\\varphi_A - \\varphi_B = \\varphi_D - \\varphi_C$，于是

$$\\varphi_D = \\varphi_A - \\varphi_B + \\varphi_C$$

> **注意。** 要把平行的边配对：$AB$ 与 $DC$ 对应，方向也相同。`,
  ),
  cornerCases,
  ([a, b, c]) => {
    const d = a - b + c;
    return {
      prompt: t(
        `$A$, $B$, $C$ and $D$ are the corners, in order, of a parallelogram in a uniform electric field, in the plane of the field. The potentials are $\\varphi_A = ${a}\\ \\mathrm{V}$, $\\varphi_B = ${b}\\ \\mathrm{V}$ and $\\varphi_C = ${c}\\ \\mathrm{V}$. What is $\\varphi_D$?`,
        `匀强电场中有一个平行四边形 $ABCD$（顶点依次排列），所在平面与电场平行。已知 $\\varphi_A = ${a}\\ \\mathrm{V}$，$\\varphi_B = ${b}\\ \\mathrm{V}$，$\\varphi_C = ${c}\\ \\mathrm{V}$，求 $\\varphi_D$。`,
      ),
      answer: d,
      unit: "V",
      mistakes: [
        miss(a + b - c, "AB pairs with DC, not with CD: φ_A − φ_B = φ_D − φ_C.", "AB 与 DC 平行且同向：φ_A − φ_B = φ_D − φ_C。"),
        miss(b + c - a, "D is opposite B, not A: φ_D = φ_A + φ_C − φ_B.", "D 与 B 相对，而不是与 A 相对：φ_D = φ_A + φ_C − φ_B。"),
      ],
      reason: same(`$$\\varphi_D = \\varphi_A - \\varphi_B + \\varphi_C = ${a} - (${b}) + (${c}) = ${qv(d, "V")}$$`),
      check: t(
        `The diagonals' midpoints coincide, so $\\frac{\\varphi_A + \\varphi_C}{2} = ${sh((a + c) / 2)}\\ \\mathrm{V}$ must equal $\\frac{\\varphi_B + \\varphi_D}{2} = ${sh((b + d) / 2)}\\ \\mathrm{V}$. ✓`,
        `两条对角线的中点重合，所以 $\\frac{\\varphi_A + \\varphi_C}{2} = ${sh((a + c) / 2)}\\ \\mathrm{V}$ 应等于 $\\frac{\\varphi_B + \\varphi_D}{2} = ${sh((b + d) / 2)}\\ \\mathrm{V}$。✓`,
      ),
    };
  },
);

/** pointCases are the potentials in V at A and B, the distance AP in cm, and the length AB in cm. */
const pointCases: readonly (readonly [number, number, number, number])[] = [
  [10, 2, 3, 8],
  [12, 0, 2, 6],
  [-4, 8, 5, 12],
  [20, 5, 4, 10],
  [6, -6, 3, 4],
  [15, -5, 1, 4],
  [9, 1, 6, 8],
  [24, 4, 3, 10],
  [0, 15, 2, 6],
  [-10, 6, 3, 8],
  [30, 10, 5, 8],
  [8, -4, 9, 12],
];

const pointKP = quantityKP(
  "potential-at-a-point-on-a-line",
  t("The potential at a point on a line", "直线上某点的电势"),
  both(
    uniformIntro,
    `If $P$ lies on the segment $AB$ with $AP$ a fraction $k = \\frac{AP}{AB}$ of the whole, the potential changes by the same fraction of $\\varphi_B - \\varphi_A$ on the way:

$$\\varphi_P = \\varphi_A + k(\\varphi_B - \\varphi_A)$$

At the midpoint, $k = \\frac12$ and $\\varphi_P = \\frac{\\varphi_A + \\varphi_B}{2}$.

> **Watch out.** Measure $k$ from the end you start at.`,
    `如果 $P$ 在线段 $AB$ 上，$AP$ 占全长的比例为 $k = \\frac{AP}{AB}$，那么从 $A$ 到 $P$ 电势变化了 $\\varphi_B - \\varphi_A$ 的同样比例：

$$\\varphi_P = \\varphi_A + k(\\varphi_B - \\varphi_A)$$

在中点，$k = \\frac12$，$\\varphi_P = \\frac{\\varphi_A + \\varphi_B}{2}$。

> **注意。** $k$ 要从出发的那一端量起。`,
  ),
  pointCases,
  ([a, b, ap, ab]) => {
    const k = ap / ab;
    const p = a + k * (b - a);
    return {
      prompt: t(
        `$A$ and $B$ are two points $${ab}\\ \\mathrm{cm}$ apart in a uniform electric field, with $\\varphi_A = ${a}\\ \\mathrm{V}$ and $\\varphi_B = ${b}\\ \\mathrm{V}$. Point $P$ lies on the segment $AB$, $${ap}\\ \\mathrm{cm}$ from $A$. What is the potential at $P$?`,
        `匀强电场中 $A$、$B$ 两点相距 $${ab}\\ \\mathrm{cm}$，$\\varphi_A = ${a}\\ \\mathrm{V}$，$\\varphi_B = ${b}\\ \\mathrm{V}$。$P$ 点在线段 $AB$ 上，距 $A$ 点 $${ap}\\ \\mathrm{cm}$。$P$ 点的电势是多少？`,
      ),
      answer: p,
      unit: "V",
      mistakes: [
        miss((a + b) / 2, "P is not the midpoint: use the fraction AP/AB.", "P 不是中点：要用比例 AP/AB。"),
        miss(b + k * (a - b), "The fraction AP/AB is measured from A, so start from φ_A.", "比例 AP/AB 是从 A 量起的，所以要从 φ_A 出发。"),
        miss(k * (b - a), "That is only the change from A to P; add it to φ_A.", "这只是从 A 到 P 的电势变化；还要加上 φ_A。"),
      ],
      reason: same(`$$\\varphi_P = ${a} + \\frac{${ap}}{${ab}} \\times (${b} - (${a})) = ${qv(p, "V")}$$`),
      check: t(
        `From $P$ to $B$ the potential changes by $${sh(b - p)}\\ \\mathrm{V}$ over $${ab - ap}\\ \\mathrm{cm}$, and from $A$ to $P$ by $${sh(p - a)}\\ \\mathrm{V}$ over $${ap}\\ \\mathrm{cm}$: the same change per centimetre. ✓`,
        `从 $P$ 到 $B$，电势在 $${ab - ap}\\ \\mathrm{cm}$ 内变化 $${sh(b - p)}\\ \\mathrm{V}$；从 $A$ 到 $P$，在 $${ap}\\ \\mathrm{cm}$ 内变化 $${sh(p - a)}\\ \\mathrm{V}$：每厘米的变化相同。✓`,
      ),
    };
  },
);

/** triangleCases are the lengths AB and AC in cm, at right angles, and the potential differences in V from A to B and from A to C. */
const triangleCases: readonly (readonly [number, number, number, number])[] = [
  [2, 2, 6, 8],
  [4, 4, 12, 9],
  [5, 10, 10, 10],
  [3, 4, 6, 16],
  [6, 8, 30, 40],
  [10, 5, 20, 15],
  [8, 6, 8, 24],
  [2, 5, 3, 20],
  [4, 8, 20, 12],
  [12, 9, 60, 27],
  [5, 4, 5, 12],
  [3, 3, 24, 6],
];

const triangleKP = quantityKP(
  "field-strength-from-potentials-at-three-points",
  t("Field strength from the potentials at three points", "由三点的电势求场强"),
  both(
    uniformIntro,
    `If $AB$ and $AC$ are at right angles, the field's component along $AB$ is $E_1 = \\frac{U_{AB}}{AB}$ and along $AC$ is $E_2 = \\frac{U_{AC}}{AC}$. These are perpendicular parts of one field, so

$$E = \\sqrt{E_1^2 + E_2^2}$$

> **Watch out.** $\\frac{U}{d}$ along one side is only a component of the field. Combine the two components by Pythagoras, not by adding.`,
    `如果 $AB$ 与 $AC$ 互相垂直，电场沿 $AB$ 方向的分量为 $E_1 = \\frac{U_{AB}}{AB}$，沿 $AC$ 方向的分量为 $E_2 = \\frac{U_{AC}}{AC}$。它们是同一电场互相垂直的两个分量，所以

$$E = \\sqrt{E_1^2 + E_2^2}$$

> **注意。** 沿一条边的 $\\frac{U}{d}$ 只是电场的一个分量。两个分量要用勾股定理合成，而不是直接相加。`,
  ),
  triangleCases,
  ([ab, ac, u1, u2]) => {
    const E1 = u1 / (ab / 100);
    const E2 = u2 / (ac / 100);
    const E = Math.hypot(E1, E2);
    return {
      prompt: t(
        `$A$, $B$ and $C$ are three points in a uniform electric field, in the plane of the field, with $AB = ${ab}\\ \\mathrm{cm}$, $AC = ${ac}\\ \\mathrm{cm}$ and $AB \\perp AC$. The potential differences are $U_{AB} = ${u1}\\ \\mathrm{V}$ and $U_{AC} = ${u2}\\ \\mathrm{V}$. What is the field strength?`,
        `匀强电场中有 $A$、$B$、$C$ 三点，所在平面与电场平行，$AB = ${ab}\\ \\mathrm{cm}$，$AC = ${ac}\\ \\mathrm{cm}$，$AB \\perp AC$。已知 $U_{AB} = ${u1}\\ \\mathrm{V}$，$U_{AC} = ${u2}\\ \\mathrm{V}$。电场强度是多少？`,
      ),
      answer: E,
      unit: "V/m",
      mistakes: [
        miss(E1 + E2, "The two components are perpendicular: combine them by Pythagoras.", "两个分量互相垂直：要用勾股定理合成。"),
        miss(
          Math.max(E1, E2),
          "That is only one component of the field; the other adds to it.",
          "这只是电场的一个分量；还要与另一个分量合成。",
        ),
      ],
      reason: same(
        `$$E_1 = \\frac{${u1}}{${sh(ab / 100)}} = ${sh(E1)}\\ \\mathrm{V/m}, \\quad E_2 = \\frac{${u2}}{${sh(ac / 100)}} = ${sh(E2)}\\ \\mathrm{V/m}, \\quad E = \\sqrt{E_1^2 + E_2^2} = ${qv(E, "V/m")}$$`,
      ),
      check: t(
        `The field is larger than either component, $${sh(E1)}$ and $${sh(E2)}\\ \\mathrm{V/m}$, but smaller than their sum $${sh(E1 + E2)}\\ \\mathrm{V/m}$. ✓`,
        `场强比两个分量 $${sh(E1)}$ 和 $${sh(E2)}\\ \\mathrm{V/m}$ 都大，但比它们的和 $${sh(E1 + E2)}\\ \\mathrm{V/m}$ 小。✓`,
      ),
    };
  },
);

/** potentialsInAUniformField teaches finding potentials and the field from the steady fall of potential in a uniform field. */
export const potentialsInAUniformField: TopicDef = {
  id: "potentials-in-a-uniform-field",
  title: t("Potentials in a Uniform Field", "匀强电场中的电势"),
  summary: t(
    "Use the steady fall of potential in a uniform field: the potential at the fourth corner of a parallelogram, at a point dividing a segment, and the field strength from the potentials at three points.",
    "利用匀强电场中电势均匀降低的规律：求平行四边形第四个顶点的电势、线段上某点的电势，以及由三点的电势求场强。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["equipotential-surfaces"],
  encompasses: [],
  intro: t(
    `In a uniform field the potential behaves like the height of a perfectly flat, tilted roof: it changes at the same rate in any one direction, everywhere.

That simple rule lets a few measured potentials fix all the others. Given three corners of a parallelogram you know the fourth; given two points you know every point between them; given three points you know the whole field.

In this lesson you find the potential at the fourth corner of a parallelogram, the potential at a point on a line, and the field strength from the potentials at three points.`,
    `匀强电场中的电势就像一块平整倾斜的屋顶的高度：沿任何一个方向，它处处以相同的快慢变化。

利用这条简单的规律，测出几个点的电势就能确定其他所有点的电势。知道平行四边形三个顶点的电势，就知道第四个；知道两点的电势，就知道它们之间每一点的电势；知道三点的电势，就知道整个电场。

这节课求平行四边形第四个顶点的电势、直线上某点的电势，并由三点的电势求场强。`,
  ),
  knowledgePoints: [cornerKP, pointKP, triangleKP],
};

// Energy of a charge in a field

/** chargeEnergyIntro is the shared opening of the knowledge points on a charge's energy in a field. */
const chargeEnergyIntro = t(
  `When only the electric force does work on a charge, its kinetic energy and electric potential energy add to a constant:

$$E_k + q\\varphi = \\text{constant}$$

Going from potential $\\varphi_1$ to $\\varphi_2$, the field does work $W = q(\\varphi_1 - \\varphi_2)$, and that is the gain in kinetic energy. With the charge counted in units of $e$ and potentials in volts, the work comes out directly in **electronvolts**: $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$.`,
  `只有电场力对电荷做功时，电荷的动能与电势能之和保持不变：

$$E_k + q\\varphi = \\text{常量}$$

从电势 $\\varphi_1$ 运动到 $\\varphi_2$，电场力做功 $W = q(\\varphi_1 - \\varphi_2)$，这就是动能的增加量。电荷量以 $e$ 为单位、电势以伏特为单位时，功直接以**电子伏特**为单位：$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$。`,
);

/** ionName names a particle of a given charge number in both locales. */
const ionName = (n: number): Text =>
  n === 1
    ? t("A proton", "质子")
    : n === -1
      ? t("An electron", "电子")
      : n === 2
        ? t("An α particle", "α 粒子")
        : n === -2
          ? t("A doubly charged negative ion", "带两个单位负电荷的离子")
          : t("A triply charged positive ion", "带三个单位正电荷的离子");

/** levelCases are a particle's charge number, the potentials in V of the starting and finishing equipotentials, and its starting kinetic energy in eV. */
const levelCases: readonly (readonly [number, number, number, number])[] = [
  [1, 10, 4, 20],
  [-1, 10, 4, 20],
  [2, 6, -4, 10],
  [-1, -5, 15, 30],
  [1, 0, 25, 40],
  [2, 12, 21, 30],
  [-2, 8, 2, 50],
  [1, -6, -20, 5],
  [-1, 30, 10, 25],
  [2, -10, 4, 45],
  [3, 4, 11, 30],
  [-1, 2, -16, 40],
];

const levelKP = quantityKP(
  "kinetic-energy-on-another-equipotential",
  t("Kinetic energy on another equipotential", "到达另一等势面时的动能"),
  both(
    chargeEnergyIntro,
    `A particle of charge $ne$ crossing from $\\varphi_1$ to $\\varphi_2$ gains $n(\\varphi_1 - \\varphi_2)$ electronvolts of kinetic energy:

$$E_{k2} = E_{k1} + n(\\varphi_1 - \\varphi_2)\\ \\mathrm{eV}$$

A positive charge speeds up going to lower potential; a negative charge, such as an electron with $n = -1$, speeds up going to higher potential.

> **Watch out.** Keep the sign of the charge and the order $\\varphi_1 - \\varphi_2$, start minus finish.`,
    `电荷量为 $ne$ 的粒子从 $\\varphi_1$ 运动到 $\\varphi_2$，动能增加 $n(\\varphi_1 - \\varphi_2)$ 电子伏特：

$$E_{k2} = E_{k1} + n(\\varphi_1 - \\varphi_2)\\ \\mathrm{eV}$$

正电荷向低电势运动时加速；负电荷（如 $n = -1$ 的电子）向高电势运动时加速。

> **注意。** 保留电荷的正负号，并按"初减末"的顺序写 $\\varphi_1 - \\varphi_2$。`,
  ),
  levelCases,
  ([n, p1, p2, k1]) => {
    const k2 = k1 + n * (p1 - p2);
    const name = ionName(n);
    return {
      prompt: t(
        `${name.en}, of charge $${n === 1 ? "" : n === -1 ? "-" : n}e$, moves under the electric force alone. It crosses the equipotential at $${p1}\\ \\mathrm{V}$ with a kinetic energy of $${k1}\\ \\mathrm{eV}$. What is its kinetic energy when it reaches the equipotential at $${p2}\\ \\mathrm{V}$?`,
        `${name["zh-CN"]}（电荷量为 $${n === 1 ? "" : n === -1 ? "-" : n}e$）只在电场力作用下运动。它经过电势为 $${p1}\\ \\mathrm{V}$ 的等势面时动能为 $${k1}\\ \\mathrm{eV}$。到达电势为 $${p2}\\ \\mathrm{V}$ 的等势面时，它的动能是多少？`,
      ),
      answer: k2,
      unit: "eV",
      mistakes: [
        miss(
          k1 - n * (p1 - p2),
          "The field's work is q(φ₁ − φ₂), start minus finish; the sign is reversed.",
          "电场力做功 q(φ₁ − φ₂)，是初减末；正负号弄反了。",
        ),
        miss(
          k1 + Math.sign(n) * (p1 - p2),
          `The charge is ${n}e, so the work is ${n} times the potential difference in eV.`,
          `电荷量是 ${n}e，所以功是电势差的 ${n} 倍（以 eV 为单位）。`,
        ),
        miss(n * (p1 - p2), "That is only the change; add the starting kinetic energy.", "这只是动能的变化量；还要加上初动能。"),
      ],
      reason: same(`$$E_{k2} = E_{k1} + n(\\varphi_1 - \\varphi_2) = ${k1} + (${n}) \\times (${p1} - (${p2})) = ${qv(k2, "eV")}$$`),
      check: t(
        `The sum $E_k + n\\varphi$ is $${k1} + (${n}) \\times (${p1}) = ${sh(k1 + n * p1)}$ at the start and $${sh(k2)} + (${n}) \\times (${p2}) = ${sh(k2 + n * p2)}$ at the end, in eV: the same. ✓`,
        `以 eV 为单位，$E_k + n\\varphi$ 在起点为 $${k1} + (${n}) \\times (${p1}) = ${sh(k1 + n * p1)}$，在终点为 $${sh(k2)} + (${n}) \\times (${p2}) = ${sh(k2 + n * p2)}$：两者相等。✓`,
      ),
    };
  },
);

/** speedCases are a particle (proton, electron or α particle), its starting speed in m/s, and the accelerating potential difference in V. */
const speedCases: readonly (readonly ["p" | "e" | "a", number, number])[] = [
  ["p", 1e5, 100],
  ["p", 2e5, 500],
  ["p", 3e5, 200],
  ["p", 2e5, 1000],
  ["e", 1e6, 5],
  ["e", 2e6, 10],
  ["e", 5e5, 20],
  ["e", 3e6, 2],
  ["a", 1e5, 300],
  ["a", 4e5, 1000],
  ["p", 1e6, 2000],
  ["e", 4e6, 50],
];

/** particleData gives a particle's name, charge in C and mass in kg, and how the prompt states them. */
const particleData = (p: "p" | "e" | "a"): { name: Text; q: number; m: number; tex: string } =>
  p === "p"
    ? {
        name: t("A proton", "质子"),
        q: E_C,
        m: M_P,
        tex: "$m = 1.67 \\times 10^{-27}\\ \\mathrm{kg}$, $q = 1.6 \\times 10^{-19}\\ \\mathrm{C}$",
      }
    : p === "e"
      ? {
          name: t("An electron", "电子"),
          q: E_C,
          m: M_E,
          tex: "$m = 9.1 \\times 10^{-31}\\ \\mathrm{kg}$, $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$",
        }
      : {
          name: t("An α particle", "α 粒子"),
          q: 2 * E_C,
          m: M_ALPHA,
          tex: "$m = 6.64 \\times 10^{-27}\\ \\mathrm{kg}$, $q = 3.2 \\times 10^{-19}\\ \\mathrm{C}$",
        };

const speedKP = quantityKP(
  "speed-after-crossing-a-potential-difference",
  t("Speed after crossing a potential difference", "经过电势差加速后的速度"),
  both(
    chargeEnergyIntro,
    `A particle that already moves at $v_0$ and is then accelerated through a potential difference $U$ gains $qU$ of kinetic energy:

$$\\frac12 mv^2 = \\frac12 mv_0^2 + qU \\quad\\Rightarrow\\quad v = \\sqrt{v_0^2 + \\frac{2qU}{m}}$$

> **Watch out.** Energies add, speeds do not: $v$ is not $v_0$ plus the speed $U$ would give from rest.`,
    `已经以 $v_0$ 运动的粒子再经过电势差 $U$ 加速，动能增加 $qU$：

$$\\frac12 mv^2 = \\frac12 mv_0^2 + qU \\quad\\Rightarrow\\quad v = \\sqrt{v_0^2 + \\frac{2qU}{m}}$$

> **注意。** 能量可以相加，速度不能：$v$ 不等于 $v_0$ 加上从静止经 $U$ 加速得到的速度。`,
  ),
  speedCases,
  ([p, v0, U]) => {
    const d = particleData(p);
    const gain = (2 * d.q * U) / d.m;
    const v = Math.sqrt(v0 * v0 + gain);
    return {
      prompt: t(
        `${d.name.en} (${d.tex}) moving at $${sh(v0)}\\ \\mathrm{m/s}$ enters an accelerating field along its direction of motion and is accelerated through a potential difference of $${U}\\ \\mathrm{V}$. Ignoring gravity, what is its speed afterwards?`,
        `${d.name["zh-CN"]}（${d.tex}）以 $${sh(v0)}\\ \\mathrm{m/s}$ 的速度沿运动方向进入加速电场，经过 $${U}\\ \\mathrm{V}$ 的电势差加速。不计重力，加速后它的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(
          v0 + Math.sqrt(gain),
          "Speeds do not add: add the kinetic energies, then take the square root.",
          "速度不能直接相加：应把动能相加，再开平方。",
        ),
        miss(
          Math.sqrt(gain),
          "The particle was already moving: include its starting kinetic energy.",
          "粒子原来就在运动：要算上它的初动能。",
        ),
      ],
      reason: same(`$$v = \\sqrt{v_0^2 + \\frac{2qU}{m}} = \\sqrt{(${sh(v0)})^2 + ${sh(gain)}} = ${qv(v, "m/s")}$$`),
      check: t(
        `The kinetic energy rises from $${sh(0.5 * d.m * v0 * v0)}\\ \\mathrm{J}$ to $${sh(0.5 * d.m * v * v)}\\ \\mathrm{J}$, a gain of $qU = ${sh(d.q * U)}\\ \\mathrm{J}$. ✓`,
        `动能从 $${sh(0.5 * d.m * v0 * v0)}\\ \\mathrm{J}$ 增加到 $${sh(0.5 * d.m * v * v)}\\ \\mathrm{J}$，增加量为 $qU = ${sh(d.q * U)}\\ \\mathrm{J}$。✓`,
      ),
    };
  },
);

/** stopCases are an electron's speed in m/s and the field strength in V/m that opposes it. */
const stopCases: readonly (readonly [number, number])[] = [
  [2e6, 100],
  [1e6, 50],
  [3e6, 500],
  [4e6, 1000],
  [1.5e6, 20],
  [5e6, 2000],
  [2.5e6, 200],
  [8e5, 10],
  [6e6, 5000],
  [1.2e6, 40],
  [3.5e6, 400],
  [7e5, 25],
];

const stopKP = quantityKP(
  "stopping-distance-against-a-field",
  t("Stopping distance against a field", "逆着电场力运动的最远距离"),
  both(
    chargeEnergyIntro,
    `An electron fired along the field lines **in the direction of the field** is pushed back by a force $eE$, which does work $-eEd$ over a distance $d$. It stops when that has used up its kinetic energy:

$$eEd = \\frac12 mv_0^2 \\quad\\Rightarrow\\quad d = \\frac{mv_0^2}{2eE}$$

> **Watch out.** The force on the electron is $eE$: the field strength alone is not a force.`,
    `电子沿电场线、**顺着电场方向**射入，受到大小为 $eE$ 的反向作用力，在距离 $d$ 内做功 $-eEd$。动能被消耗完时电子停下：

$$eEd = \\frac12 mv_0^2 \\quad\\Rightarrow\\quad d = \\frac{mv_0^2}{2eE}$$

> **注意。** 电子受的力是 $eE$：场强本身不是力。`,
  ),
  stopCases,
  ([v0, E]) => {
    const d = (M_E * v0 * v0) / (2 * E_C * E);
    const cm = d * 100;
    return {
      prompt: t(
        `An electron ($m = 9.1 \\times 10^{-31}\\ \\mathrm{kg}$, $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$) enters a uniform field of $${E}\\ \\mathrm{V/m}$ at $${sh(v0)}\\ \\mathrm{m/s}$, moving in the direction of the field. Ignoring gravity, how far does it travel before it stops?`,
        `电子（$m = 9.1 \\times 10^{-31}\\ \\mathrm{kg}$，$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$）以 $${sh(v0)}\\ \\mathrm{m/s}$ 的速度顺着电场方向射入场强为 $${E}\\ \\mathrm{V/m}$ 的匀强电场。不计重力，它运动多远后停下？`,
      ),
      answer: cm,
      unit: "cm",
      mistakes: [
        miss(2 * cm, "The kinetic energy is ½mv₀²: keep the ½.", "动能是 ½mv₀²：不要漏掉 ½。"),
        miss(
          ((M_E * v0 * v0) / (2 * E)) * 100,
          "The force is eE, not E: include the electron's charge.",
          "力是 eE，不是 E：要乘电子的电荷量。",
        ),
      ],
      reason: same(
        `$$d = \\frac{mv_0^2}{2eE} = \\frac{9.1 \\times 10^{-31} \\times (${sh(v0)})^2}{2 \\times 1.6 \\times 10^{-19} \\times ${E}} = ${sh(d)}\\ \\mathrm{m} = ${qv(cm, "cm")}$$`,
      ),
      check: t(
        `The deceleration is $\\frac{eE}{m} = ${sh((E_C * E) / M_E)}\\ \\mathrm{m/s^2}$, and $\\frac{v_0^2}{2a} = ${sh(d)}\\ \\mathrm{m}$, the same distance. ✓`,
        `减速的加速度为 $\\frac{eE}{m} = ${sh((E_C * E) / M_E)}\\ \\mathrm{m/s^2}$，而 $\\frac{v_0^2}{2a} = ${sh(d)}\\ \\mathrm{m}$，距离相同。✓`,
      ),
    };
  },
);

/** energyOfAChargeInAField teaches the conservation of kinetic and electric potential energy of a charge moving in a field. */
export const energyOfAChargeInAField: TopicDef = {
  id: "energy-of-a-charge-in-a-field",
  title: t("Energy of a Charge in a Field", "电场中电荷的能量"),
  summary: t(
    "Use E_k + qφ = constant for a charge moving under the electric force alone: its kinetic energy on another equipotential in eV, its speed after crossing a potential difference from a starting speed, and how far it goes against a field.",
    "对只受电场力作用的电荷运用 E_k + qφ = 常量：求它到达另一等势面时的动能（以 eV 为单位）、有初速度时经电势差加速后的速度，以及逆着电场力能运动多远。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["motion-of-charged-particles"],
  encompasses: [],
  intro: t(
    `A ball rolling over hills trades kinetic energy for height and back. A charge moving through a field does the same with its kinetic energy and its electric potential energy.

Keeping the account in electronvolts makes it especially easy: an electron crossing one volt gains or loses exactly one electronvolt.

In this lesson you find a charge's kinetic energy when it reaches another equipotential, its speed after crossing a potential difference when it was already moving, and how far an electron goes against a field before it stops.`,
    `在山丘间滚动的小球，用动能换高度，又用高度换回动能。在电场中运动的电荷也一样，在动能和电势能之间转换。

用电子伏特记账特别方便：电子每经过 1 V 的电势差，正好得到或失去 1 eV 的能量。

这节课求电荷到达另一等势面时的动能、已有速度的粒子经电势差加速后的速度，以及电子逆着电场力能运动多远。`,
  ),
  knowledgePoints: [levelKP, speedKP, stopKP],
};

// Charged bodies under gravity and a field

/** heavyIntro is the shared opening of the knowledge points on charged bodies under gravity. */
const heavyIntro = t(
  `A charged drop, ball or dust grain is heavy enough that its **weight** matters as well as the electric force $qE$. In a uniform field both are constant, so their resultant is constant too: the body moves with constant acceleration, and everything known about motion under gravity still applies, with one extra force.`,
  `带电的液滴、小球或尘粒质量较大，除电场力 $qE$ 外还要考虑**重力**。在匀强电场中两者都是恒力，合力也是恒力：物体做匀变速运动，关于重力作用下运动的结论仍然适用，只是多了一个力。`,
);

/** dropCases are a ball's mass in g, its charge in μC, the field strength in N/C, and whether the field points up or down. */
const dropCases: readonly (readonly [number, number, number, "up" | "down"])[] = [
  [10, 2, 2e4, "up"],
  [5, 1, 7e4, "up"],
  [20, -3, 3e4, "up"],
  [2, 0.5, 1e4, "down"],
  [4, -2, 1.5e4, "down"],
  [1, 0.2, 9e4, "up"],
  [50, 5, 5e4, "up"],
  [8, -1, 5e4, "down"],
  [3, 1, 6e4, "down"],
  [12, -4, 4.5e4, "up"],
  [6, 2, 5.1e4, "up"],
  [25, -1, 1.2e5, "down"],
];

const dropKP = quantityKP(
  "acceleration-of-a-charged-ball-in-a-vertical-field",
  t("Acceleration of a charged ball in a vertical field", "竖直电场中带电小球的加速度"),
  both(
    heavyIntro,
    `In a vertical field the electric force $qE$ is vertical too, so it simply adds to or subtracts from the weight. A positive charge is pushed along the field, a negative one against it. With upwards taken as positive for the electric force $F$,

$$a = \\frac{mg - F}{m} \\quad (\\text{downwards})$$

> **Watch out.** Decide the direction of the electric force from the sign of the charge **and** the direction of the field before combining it with the weight.`,
    `在竖直方向的电场中，电场力 $qE$ 也是竖直的，只是与重力相加或相减。正电荷受力沿电场方向，负电荷受力与电场方向相反。取电场力 $F$ 向上为正，

$$a = \\frac{mg - F}{m} \\quad (\\text{向下为正})$$

> **注意。** 先由电荷的正负**和**电场的方向判断电场力的方向，再与重力合成。`,
  ),
  dropCases,
  ([g, uc, E, dir]) => {
    const m = g / 1000;
    const q = uc * 1e-6;
    const F = q * E * (dir === "up" ? 1 : -1);
    const a = Math.abs((m * G - F) / m);
    const other = Math.abs((m * G + F) / m);
    return {
      prompt: t(
        `A small ball of mass $${g}\\ \\mathrm{g}$ carrying a charge of $${uc > 0 ? "+" : ""}${uc}\\ \\mu\\mathrm{C}$ is released from rest in a uniform electric field of $${sh(E)}\\ \\mathrm{N/C}$ pointing vertically ${dir === "up" ? "upwards" : "downwards"}. Taking ${gTex}, what is the size of its acceleration?`,
        `质量为 $${g}\\ \\mathrm{g}$、电荷量为 $${uc > 0 ? "+" : ""}${uc}\\ \\mu\\mathrm{C}$ 的小球，在场强为 $${sh(E)}\\ \\mathrm{N/C}$、方向竖直${dir === "up" ? "向上" : "向下"}的匀强电场中由静止释放。取 ${gTex}，它的加速度大小是多少？`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        miss(
          other,
          "Check the electric force's direction: it depends on both the field and the sign of the charge.",
          "检查电场力的方向：它取决于电场方向和电荷的正负。",
        ),
        miss(Math.abs(F) / m, "The weight acts too: combine qE with mg.", "重力也在起作用：要把 qE 与 mg 合成。"),
        miss(G, "The electric force changes the acceleration from g.", "电场力使加速度不再等于 g。"),
      ],
      reason: t(
        `The electric force is $qE = ${sh(Math.abs(F))}\\ \\mathrm{N}$ ${F > 0 ? "upwards" : "downwards"} and the weight $mg = ${sh(m * G)}\\ \\mathrm{N}$:

$$a = \\frac{|mg ${F > 0 ? "-" : "+"} qE|}{m} = \\frac{|${sh(m * G)} ${F > 0 ? "-" : "+"} ${sh(Math.abs(F))}|}{${sh(m)}} = ${qv(a, "m/s^2")}$$`,
        `电场力 $qE = ${sh(Math.abs(F))}\\ \\mathrm{N}$，方向${F > 0 ? "向上" : "向下"}，重力 $mg = ${sh(m * G)}\\ \\mathrm{N}$：

$$a = \\frac{|mg ${F > 0 ? "-" : "+"} qE|}{m} = \\frac{|${sh(m * G)} ${F > 0 ? "-" : "+"} ${sh(Math.abs(F))}|}{${sh(m)}} = ${qv(a, "m/s^2")}$$`,
      ),
      check: t(
        `The ball ${F < 0 ? "falls: both forces point down" : m * G > F ? "falls: the weight is larger than the upward electric force" : "rises: the upward electric force is larger than the weight"}, and $m \\times a = ${sh(m * a)}\\ \\mathrm{N}$ equals the resultant force. ✓`,
        `小球${F < 0 ? "向下运动：两个力都向下" : m * G > F ? "向下运动：重力大于向上的电场力" : "向上运动：向上的电场力大于重力"}，$m \\times a = ${sh(m * a)}\\ \\mathrm{N}$，等于合力。✓`,
      ),
    };
  },
);

/** plateCases are a ball's mass in g, its charge in μC, the voltage in V between two vertical plates, and their spacing in cm. */
const plateCases: readonly (readonly [number, number, number, number])[] = [
  [10, 2, 2000, 10],
  [5, 1, 3000, 6],
  [20, 4, 5000, 20],
  [2, 0.5, 1000, 5],
  [8, 2, 4000, 8],
  [4, 1, 1200, 4],
  [1, 0.1, 6000, 12],
  [50, 5, 8000, 16],
  [3, 0.6, 2500, 10],
  [6, 1.5, 3600, 9],
  [15, 3, 1500, 6],
  [12, 2, 9000, 15],
];

const plateKP = quantityKP(
  "drop-before-hitting-a-plate",
  t("The drop before hitting a plate", "小球打到极板前下落的高度"),
  both(
    heavyIntro,
    `Between two **vertical** plates a distance $d$ apart at voltage $U$, the field $E = \\frac{U}{d}$ is horizontal. A charged ball released from rest midway falls under gravity while it is pushed sideways with $a = \\frac{qE}{m}$. The two motions are independent and take the same time: sideways it covers $\\frac{d}{2} = \\frac12 at^2$, and meanwhile it falls

$$h = \\frac12 gt^2 = \\frac{g}{a} \\cdot \\frac{d}{2}$$

> **Watch out.** Released midway, the ball crosses only **half** the gap.`,
    `两块**竖直**放置的平行金属板相距 $d$，电压为 $U$，板间电场 $E = \\frac{U}{d}$ 沿水平方向。带电小球从两板正中间由静止释放，竖直方向在重力作用下下落，水平方向以 $a = \\frac{qE}{m}$ 加速。两个方向的运动互不影响，所用时间相同：水平方向走过 $\\frac{d}{2} = \\frac12 at^2$，同时竖直下落

$$h = \\frac12 gt^2 = \\frac{g}{a} \\cdot \\frac{d}{2}$$

> **注意。** 小球从正中间释放，水平方向只走过板间距离的**一半**。`,
  ),
  plateCases,
  ([g, uc, U, c]) => {
    const m = g / 1000;
    const q = uc * 1e-6;
    const d = c / 100;
    const a = (q * U) / d / m;
    const h = ((G / a) * d) / 2;
    return {
      prompt: t(
        `Two vertical metal plates stand $${c}\\ \\mathrm{cm}$ apart with $${U}\\ \\mathrm{V}$ between them. A small ball of mass $${g}\\ \\mathrm{g}$ and charge $${uc}\\ \\mu\\mathrm{C}$ is released from rest midway between them. Taking ${gTex}, how far does it fall before it hits a plate?`,
        `两块竖直放置的平行金属板相距 $${c}\\ \\mathrm{cm}$，两板间电压为 $${U}\\ \\mathrm{V}$。质量为 $${g}\\ \\mathrm{g}$、电荷量为 $${uc}\\ \\mu\\mathrm{C}$ 的小球从两板正中间由静止释放。取 ${gTex}，小球打到极板前下落了多高？`,
      ),
      answer: h * 100,
      unit: "cm",
      mistakes: [
        miss(2 * h * 100, "Released midway, the ball crosses only half the gap, d/2.", "小球从正中间释放，水平方向只走过 d/2。"),
        miss((h / 2) * 100, "The field is U/d with the whole gap d, not half of it.", "场强 E = U/d 中的 d 是整个板间距离，不是一半。"),
        miss((((a / G) * d) / 2) * 100, "The ratio is upside down: h = (g/a)(d/2).", "比值颠倒了：h = (g/a)(d/2)。"),
      ],
      reason: same(
        `$$a = \\frac{qU}{md} = \\frac{${sh(q)} \\times ${U}}{${sh(m)} \\times ${sh(d)}} = ${sh(a)}\\ \\mathrm{m/s^2}, \\quad h = \\frac{g}{a} \\cdot \\frac{d}{2} = \\frac{${G}}{${sh(a)}} \\times ${sh(d / 2)} = ${sh(h)}\\ \\mathrm{m} = ${qv(h * 100, "cm")}$$`,
      ),
      check: t(
        `The time is $t = \\sqrt{\\frac{d}{a}} = ${sh(Math.sqrt(d / a))}\\ \\mathrm{s}$, and $\\frac12 \\times ${G} \\times ${sh(Math.sqrt(d / a))}^2 = ${sh(h)}\\ \\mathrm{m}$. ✓`,
        `所用时间 $t = \\sqrt{\\frac{d}{a}} = ${sh(Math.sqrt(d / a))}\\ \\mathrm{s}$，而 $\\frac12 \\times ${G} \\times ${sh(Math.sqrt(d / a))}^2 = ${sh(h)}\\ \\mathrm{m}$。✓`,
      ),
    };
  },
);

/** trackCases are a ball's mass in g, its charge in μC, the horizontal field in N/C, and the radius in m of the quarter-circle track. */
const trackCases: readonly (readonly [number, number, number, number])[] = [
  [10, 2, 2e4, 0.8],
  [20, 5, 1e4, 0.5],
  [5, 1, 3e4, 1.25],
  [2, 0.4, 5e4, 0.2],
  [50, 10, 1.5e4, 2],
  [8, 2, 2e4, 0.45],
  [4, 1, 1.2e4, 1],
  [1, 0.1, 4e4, 0.3],
  [30, 3, 5e4, 1.6],
  [6, 1.2, 3e4, 0.6],
  [15, 2, 4.5e4, 0.9],
  [25, 4, 2.5e4, 2.5],
];

const trackKP = quantityKP(
  "speed-at-the-bottom-of-a-track-in-a-field",
  t("Speed at the bottom of a track in a field", "电场中圆弧轨道最低点的速度"),
  both(
    heavyIntro,
    `On a smooth track the normal force does no work, so the work–energy theorem needs only gravity and the electric force. Each does work equal to the force times the displacement **along** it: gravity $mg$ times the drop, and a horizontal electric force $qE$ times the sideways distance. Down a quarter circle of radius $R$ both are $R$:

$$mgR + qER = \\frac12 mv^2 \\quad\\Rightarrow\\quad v = \\sqrt{2R\\left(g + \\frac{qE}{m}\\right)}$$

> **Watch out.** The electric force does work too, because the ball moves sideways along it.`,
    `在光滑轨道上支持力不做功，所以动能定理中只有重力和电场力做功。每个力做的功等于力乘**沿力方向**的位移：重力 $mg$ 乘下降的高度，水平的电场力 $qE$ 乘水平位移。沿半径为 $R$ 的四分之一圆弧滑下，两者都是 $R$：

$$mgR + qER = \\frac12 mv^2 \\quad\\Rightarrow\\quad v = \\sqrt{2R\\left(g + \\frac{qE}{m}\\right)}$$

> **注意。** 小球沿电场力方向有水平位移，所以电场力也做功。`,
  ),
  trackCases,
  ([g, uc, E, R]) => {
    const m = g / 1000;
    const qEm = (uc * 1e-6 * E) / m;
    const v = Math.sqrt(2 * R * (G + qEm));
    return {
      prompt: t(
        `A smooth insulating track is a quarter circle of radius $${R}\\ \\mathrm{m}$ in a vertical plane: it starts at $A$, level with the centre, and curves down to its lowest point $B$. A uniform electric field of $${sh(E)}\\ \\mathrm{N/C}$ points horizontally, the way the ball moves sideways from $A$ to $B$. A small ball of mass $${g}\\ \\mathrm{g}$ and charge $+${uc}\\ \\mu\\mathrm{C}$ is released from rest at $A$. Taking ${gTex}, how fast is it moving at $B$?`,
        `光滑绝缘轨道是竖直平面内半径为 $${R}\\ \\mathrm{m}$ 的四分之一圆弧：起点 $A$ 与圆心等高，弧线向下弯到最低点 $B$。场强为 $${sh(E)}\\ \\mathrm{N/C}$ 的匀强电场沿水平方向，与小球从 $A$ 到 $B$ 的水平位移方向相同。质量为 $${g}\\ \\mathrm{g}$、电荷量为 $+${uc}\\ \\mu\\mathrm{C}$ 的小球从 $A$ 点由静止释放。取 ${gTex}，小球到达 $B$ 点时速度多大？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(
          Math.sqrt(2 * G * R),
          "The electric force also does work qER, since the ball moves R sideways.",
          "小球水平移动了 R，电场力也做功 qER。",
        ),
        miss(
          Math.sqrt(2 * R * (G - qEm)),
          "The field points the way the ball moves sideways, so its work is positive.",
          "电场方向与小球的水平位移方向相同，电场力做正功。",
        ),
        miss(
          Math.sqrt(R * (G + qEm)),
          "From ½mv² = (mg + qE)R, v² = 2R(g + qE/m): keep the 2.",
          "由 ½mv² = (mg + qE)R 得 v² = 2R(g + qE/m)：不要漏掉 2。",
        ),
      ],
      reason: same(
        `$$\\frac{qE}{m} = ${sh(qEm)}\\ \\mathrm{m/s^2}, \\quad v = \\sqrt{2R\\left(g + \\frac{qE}{m}\\right)} = \\sqrt{2 \\times ${R} \\times (${G} + ${sh(qEm)})} = ${qv(v, "m/s")}$$`,
      ),
      check: t(
        `Gravity does $${sh(m * G * R)}\\ \\mathrm{J}$ and the field $${sh(m * qEm * R)}\\ \\mathrm{J}$; together they equal $\\frac12 mv^2 = ${sh(0.5 * m * v * v)}\\ \\mathrm{J}$. ✓`,
        `重力做功 $${sh(m * G * R)}\\ \\mathrm{J}$，电场力做功 $${sh(m * qEm * R)}\\ \\mathrm{J}$，合计等于 $\\frac12 mv^2 = ${sh(0.5 * m * v * v)}\\ \\mathrm{J}$。✓`,
      ),
    };
  },
);

/** chargedBodiesUnderGravityAndAField teaches the motion of charged bodies whose weight matters as well as the electric force. */
export const chargedBodiesUnderGravityAndAField: TopicDef = {
  id: "charged-bodies-under-gravity-and-a-field",
  title: t("Charged Bodies under Gravity and a Field", "带电体在重力和电场力作用下的运动"),
  summary: t(
    "Combine the weight and the electric force on a charged ball: its acceleration in a vertical field, how far it falls before hitting one of two vertical plates, and its speed at the bottom of a curved track in a horizontal field.",
    "把带电小球的重力与电场力结合起来：求它在竖直电场中的加速度、在两块竖直极板间打到极板前下落的高度，以及在水平电场中沿圆弧轨道滑到最低点的速度。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["motion-of-charged-particles"],
  encompasses: [],
  intro: t(
    `An electron's weight is so small beside the electric force that it is always ignored. A charged ink drop, a dust grain in a smokestack filter or a small ball on a thread is different: gravity and the field share the work.

Since both forces are constant in a uniform field, nothing new is needed: add them as vectors, or let each do its own work.

In this lesson you find the acceleration of a charged ball in a vertical field, how far one falls between vertical plates before striking one, and the speed of one at the bottom of a curved track in a horizontal field.`,
    `电子的重力与电场力相比微不足道，所以总是忽略。带电的墨滴、烟囱除尘器里的尘粒、细线上的小球就不同了：重力和电场力都起作用。

在匀强电场中两个力都是恒力，所以不需要新的知识：把它们按矢量相加，或者让它们各自做功。

这节课求带电小球在竖直电场中的加速度、在竖直极板间打到极板前下落的高度，以及在水平电场中沿圆弧轨道滑到最低点的速度。`,
  ),
  knowledgePoints: [dropKP, plateKP, trackKP],
};

// Batteries of cells

/** cellsIntro is the shared opening of the battery knowledge points. */
const cellsIntro = t(
  `One cell gives only a volt or two. Cells are joined into a **battery**:

- in **series**, $n$ identical cells add their emfs and their internal resistances: $E_{\\text{bat}} = nE$, $r_{\\text{bat}} = nr$;
- in **parallel**, the emf stays $E$, but the internal resistance falls to $r_{\\text{bat}} = \\frac{r}{n}$.

The battery then behaves like a single source: $I = \\frac{E_{\\text{bat}}}{R + r_{\\text{bat}}}$.`,
  `一节电池只能提供一两伏的电压。几节电池可以组成**电池组**：

- $n$ 节相同的电池**串联**，电动势和内阻都相加：$E_{\\text{组}} = nE$，$r_{\\text{组}} = nr$；
- $n$ 节相同的电池**并联**，电动势仍为 $E$，内阻减小为 $r_{\\text{组}} = \\frac{r}{n}$。

电池组相当于一个电源：$I = \\frac{E_{\\text{组}}}{R + r_{\\text{组}}}$。`,
);

/** seriesCases are the number of cells, each cell's emf in V and internal resistance in Ω, and the external resistance in Ω. */
const seriesCases: readonly (readonly [number, number, number, number])[] = [
  [3, 1.5, 0.5, 3],
  [4, 1.5, 0.5, 10],
  [2, 2, 1, 3],
  [6, 1.5, 0.2, 4.8],
  [5, 2, 0.4, 3],
  [3, 1.2, 0.3, 5.1],
  [2, 1.5, 0.25, 0.5],
  [8, 1.5, 0.5, 6],
  [4, 2, 0.5, 18],
  [10, 1.2, 0.1, 15],
  [6, 2, 0.5, 2],
  [12, 1.5, 0.25, 7.5],
];

const seriesKP = quantityKP(
  "current-from-cells-in-series",
  t("Current from cells in series", "串联电池组的电流"),
  both(
    cellsIntro,
    `For $n$ cells in series driving a resistance $R$:

$$I = \\frac{nE}{R + nr}$$

> **Watch out.** Each cell brings its own internal resistance: the battery's is $nr$, not $r$.`,
    `$n$ 节电池串联，给电阻 $R$ 供电：

$$I = \\frac{nE}{R + nr}$$

> **注意。** 每节电池都有自己的内阻：电池组的内阻是 $nr$，不是 $r$。`,
  ),
  seriesCases,
  ([n, E, r, R]) => {
    const I = (n * E) / (R + n * r);
    return {
      prompt: t(
        `${n} identical cells, each of emf $${E}\\ \\mathrm{V}$ and internal resistance $${r}\\ \\Omega$, are joined in series and connected to a $${R}\\ \\Omega$ resistor. What current flows?`,
        `${n} 节相同的电池，每节电动势为 $${E}\\ \\mathrm{V}$、内阻为 $${r}\\ \\Omega$，串联后接一个 $${R}\\ \\Omega$ 的电阻。电路中的电流是多少？`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        miss((n * E) / (R + r), "In series the internal resistances add too: nr.", "串联时内阻也相加：nr。"),
        miss(E / (R + n * r), "In series the emfs add: nE.", "串联时电动势相加：nE。"),
        miss((n * E) / R, "The battery's internal resistance nr is part of the circuit.", "电池组的内阻 nr 也是电路的一部分。"),
      ],
      reason: same(`$$I = \\frac{nE}{R + nr} = \\frac{${sh(n * E)}}{${R} + ${sh(n * r)}} = ${qv(I, "A")}$$`),
      check: t(
        `The battery's terminal voltage is $${sh(n * E)} - ${sh(I)} \\times ${sh(n * r)} = ${sh(n * E - I * n * r)}\\ \\mathrm{V}$, and $IR = ${sh(I)} \\times ${R} = ${sh(I * R)}\\ \\mathrm{V}$, the same. ✓`,
        `电池组的路端电压为 $${sh(n * E)} - ${sh(I)} \\times ${sh(n * r)} = ${sh(n * E - I * n * r)}\\ \\mathrm{V}$，而 $IR = ${sh(I)} \\times ${R} = ${sh(I * R)}\\ \\mathrm{V}$，两者相等。✓`,
      ),
    };
  },
);

/** parallelCases are the number of cells, each cell's emf in V and internal resistance in Ω, and the external resistance in Ω. */
const parallelCases: readonly (readonly [number, number, number, number])[] = [
  [2, 1.5, 1, 1],
  [3, 1.5, 0.9, 0.7],
  [4, 2, 2, 0.5],
  [2, 1.2, 0.8, 2],
  [5, 1.5, 1, 2.3],
  [3, 2, 1.5, 0.75],
  [2, 6, 2, 7],
  [4, 1.5, 0.4, 0.4],
  [6, 3, 1.2, 9.8],
  [2, 9, 1, 1.75],
  [3, 1.2, 0.6, 0.3],
  [5, 4, 2, 4.6],
];

const parallelKP = quantityKP(
  "current-from-cells-in-parallel",
  t("Current from cells in parallel", "并联电池组的电流"),
  both(
    cellsIntro,
    `For $n$ identical cells in parallel driving a resistance $R$:

$$I = \\frac{E}{R + \\frac{r}{n}}$$

Parallel cells share the current, so each wastes less inside: the battery gives a larger current than one cell when $R$ is small.

> **Watch out.** Parallel cells do **not** add their emfs: the battery's emf is still $E$.`,
    `$n$ 节相同的电池并联，给电阻 $R$ 供电：

$$I = \\frac{E}{R + \\frac{r}{n}}$$

并联的电池分担电流，每节电池内部的损耗变小：外电阻 $R$ 较小时，电池组的电流比一节电池大。

> **注意。** 并联电池的电动势**不**相加：电池组的电动势仍为 $E$。`,
  ),
  parallelCases,
  ([n, E, r, R]) => {
    const I = E / (R + r / n);
    return {
      prompt: t(
        `${n} identical cells, each of emf $${E}\\ \\mathrm{V}$ and internal resistance $${r}\\ \\Omega$, are joined in parallel and connected to a $${R}\\ \\Omega$ resistor. What current flows through the resistor?`,
        `${n} 节相同的电池，每节电动势为 $${E}\\ \\mathrm{V}$、内阻为 $${r}\\ \\Omega$，并联后接一个 $${R}\\ \\Omega$ 的电阻。通过电阻的电流是多少？`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        miss(
          (n * E) / (R + r / n),
          "Parallel cells do not add their emfs: the battery's emf is E.",
          "并联电池的电动势不相加：电池组的电动势是 E。",
        ),
        miss(E / (R + n * r), "In parallel the internal resistance falls to r/n; it does not grow.", "并联时内阻减小为 r/n，而不是增大。"),
        miss(E / (R + r), "With n cells in parallel the internal resistance is r/n, not r.", "n 节电池并联，内阻是 r/n，不是 r。"),
      ],
      reason: same(`$$I = \\frac{E}{R + \\frac{r}{n}} = \\frac{${E}}{${R} + ${sh(r / n)}} = ${qv(I, "A")}$$`),
      check: t(
        `Each cell carries $\\frac{I}{${n}} = ${sh(I / n)}\\ \\mathrm{A}$, so its terminal voltage is $${E} - ${sh(I / n)} \\times ${r} = ${sh(E - (I / n) * r)}\\ \\mathrm{V}$, equal to $IR = ${sh(I * R)}\\ \\mathrm{V}$. ✓`,
        `每节电池的电流为 $\\frac{I}{${n}} = ${sh(I / n)}\\ \\mathrm{A}$，它的路端电压为 $${E} - ${sh(I / n)} \\times ${r} = ${sh(E - (I / n) * r)}\\ \\mathrm{V}$，等于 $IR = ${sh(I * R)}\\ \\mathrm{V}$。✓`,
      ),
    };
  },
);

/** countCases are the number of cells needed, each cell's emf in V and internal resistance in Ω, and the lamp's working current in A. */
const countCases: readonly (readonly [number, number, number, number])[] = [
  [2, 1.5, 0.5, 0.5],
  [3, 1.5, 0.5, 0.6],
  [4, 1.5, 0.25, 0.4],
  [5, 2, 0.5, 0.8],
  [6, 1.5, 0.2, 0.5],
  [8, 1.5, 0.5, 1],
  [7, 2, 0.1, 2],
  [9, 1.5, 0.4, 0.75],
  [10, 1.2, 0.2, 1],
  [12, 2, 0.25, 2],
  [16, 1.5, 0.25, 2],
  [20, 1.2, 0.1, 2],
];

const countKP = quantityKP(
  "number-of-cells-to-light-a-lamp",
  t("The number of cells to light a lamp", "使灯泡正常发光所需的电池节数"),
  both(
    cellsIntro,
    `To drive a working current $I_0$ through a lamp of resistance $R$ with $n$ cells in series, $nE = I_0(R + nr)$, so

$$n = \\frac{I_0 R}{E - I_0 r}$$

Each cell gives only $E - I_0 r$ at its terminals, because some of its emf is used inside.

> **Watch out.** Dividing the lamp's voltage $I_0R$ by the emf ignores the voltage lost inside the cells, and gives too few.`,
    `用 $n$ 节电池串联使电阻为 $R$ 的灯泡通过工作电流 $I_0$，需要 $nE = I_0(R + nr)$，所以

$$n = \\frac{I_0 R}{E - I_0 r}$$

每节电池两端只有 $E - I_0 r$ 的电压，因为一部分电动势消耗在电池内部。

> **注意。** 用灯泡电压 $I_0R$ 除以电动势，忽略了电池内部损失的电压，算出的节数偏少。`,
  ),
  countCases,
  ([n, E, r, I0]) => {
    const R = (n * (E - I0 * r)) / I0;
    const Rs = Number(R.toPrecision(4));
    return {
      prompt: t(
        `A lamp works normally with a current of $${I0}\\ \\mathrm{A}$ and then has a resistance of $${Rs}\\ \\Omega$. It is lit by identical cells joined in series, each of emf $${E}\\ \\mathrm{V}$ and internal resistance $${r}\\ \\Omega$. How many cells are needed for it to work normally?`,
        `某灯泡正常发光时电流为 $${I0}\\ \\mathrm{A}$，电阻为 $${Rs}\\ \\Omega$。用若干节相同的电池串联给它供电，每节电动势为 $${E}\\ \\mathrm{V}$、内阻为 $${r}\\ \\Omega$。要使灯泡正常发光，需要多少节电池？`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        miss(
          (I0 * Rs) / E,
          "Each cell loses I₀r inside: divide by E − I₀r, not E.",
          "每节电池内部要损失 I₀r 的电压：应除以 E − I₀r，而不是 E。",
        ),
        miss(
          (I0 * Rs) / (E + I0 * r),
          "The voltage lost inside is subtracted from each cell's emf, not added.",
          "电池内部损失的电压要从电动势中减去，而不是加上。",
        ),
      ],
      reason: same(`$$n = \\frac{I_0 R}{E - I_0 r} = \\frac{${I0} \\times ${Rs}}{${E} - ${I0} \\times ${r}} = ${sh(n)}$$`),
      check: t(
        `With ${n} cells, $I = \\frac{${sh(n * E)}}{${Rs} + ${sh(n * r)}} = ${sh((n * E) / (Rs + n * r))}\\ \\mathrm{A}$, the lamp's working current. ✓`,
        `用 ${n} 节电池时，$I = \\frac{${sh(n * E)}}{${Rs} + ${sh(n * r)}} = ${sh((n * E) / (Rs + n * r))}\\ \\mathrm{A}$，正是灯泡的工作电流。✓`,
      ),
    };
  },
);

/** batteriesOfCells teaches batteries of identical cells in series and in parallel. */
export const batteriesOfCells: TopicDef = {
  id: "batteries-of-cells",
  title: t("Batteries of Cells", "电池组"),
  summary: t(
    "Treat cells joined together as one source: in series nE and nr, in parallel E and r/n; find the current each gives and how many cells in series light a lamp normally.",
    "把连在一起的电池看作一个电源：串联时为 nE 和 nr，并联时为 E 和 r/n；求各自给出的电流，以及使灯泡正常发光需要串联多少节电池。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["emf-and-internal-resistance", "parallel-circuits"],
  encompasses: [],
  intro: t(
    `A torch takes two or three cells in a row; a remote control two; an electric car thousands, in rows and banks. The word **battery** first meant exactly this: a group of cells working together.

Joined end to end, cells push harder; joined side by side, they share the load. Each arrangement changes both the emf and the internal resistance.

In this lesson you find the current from cells in series and from cells in parallel, and the number of cells needed to light a lamp normally.`,
    `手电筒里装两三节电池，遥控器装两节，电动汽车则装着成千上万节，串成行、并成组。英语 battery 一词最初就是这个意思：一组共同工作的电池。

首尾相连，电池"推"得更有力；并排相连，电池分担负载。每种接法都同时改变了电动势和内阻。

这节课求串联电池组和并联电池组给出的电流，以及使灯泡正常发光所需的电池节数。`,
  ),
  knowledgePoints: [seriesKP, parallelKP, countKP],
};

// Efficiency of a source

/** sourceIntro is the shared opening of the source-efficiency knowledge points. */
const sourceIntro = t(
  `A source of emf $E$ and internal resistance $r$ driving a load $R$ carries $I = \\frac{E}{R + r}$. It produces the **total power** $EI$; the load receives the **output power** $UI = I^2R$, and $I^2r$ is wasted as heat inside. The source's **efficiency** is

$$\\eta = \\frac{UI}{EI} = \\frac{U}{E} = \\frac{R}{R + r}$$`,
  `电动势为 $E$、内阻为 $r$ 的电源给负载 $R$ 供电，电流 $I = \\frac{E}{R + r}$。电源的**总功率**为 $EI$；负载得到**输出功率** $UI = I^2R$，$I^2r$ 在电源内部变成热。电源的**效率**为

$$\\eta = \\frac{UI}{EI} = \\frac{U}{E} = \\frac{R}{R + r}$$`,
);

/** effCases are a source's emf in V and internal resistance in Ω, and the load's resistance in Ω. */
const effCases: readonly (readonly [number, number, number])[] = [
  [6, 1, 4],
  [12, 2, 6],
  [3, 0.5, 4.5],
  [9, 1, 7],
  [1.5, 0.5, 1],
  [24, 2, 23],
  [4.5, 1.5, 3.5],
  [10, 2, 3],
  [6, 0.4, 2.1],
  [12, 1, 0.5],
  [3, 1, 0.25],
  [20, 4, 26],
];

const effKP = quantityKP(
  "efficiency-of-a-source",
  t("The efficiency of a source", "电源的效率"),
  both(
    sourceIntro,
    `The larger the load compared with the internal resistance, the smaller the share wasted inside, and the higher the efficiency.

> **Watch out.** $\\frac{r}{R + r}$ is the share **wasted**, not the efficiency.`,
    `负载电阻比内阻越大，内部损耗占的比例越小，效率越高。

> **注意。** $\\frac{r}{R + r}$ 是**损耗**所占的比例，不是效率。`,
  ),
  effCases,
  ([E, r, R]) => {
    const eta = (R / (R + r)) * 100;
    return {
      prompt: t(
        `A source of emf $${E}\\ \\mathrm{V}$ and internal resistance $${r}\\ \\Omega$ drives a $${R}\\ \\Omega$ resistor. What is the source's efficiency?`,
        `电动势为 $${E}\\ \\mathrm{V}$、内阻为 $${r}\\ \\Omega$ 的电源给一个 $${R}\\ \\Omega$ 的电阻供电。电源的效率是多少？`,
      ),
      answer: eta,
      unit: "%",
      mistakes: [
        miss(
          (r / (R + r)) * 100,
          "That is the share wasted inside; the efficiency is R/(R + r).",
          "这是内部损耗所占的比例；效率是 R/(R + r)。",
        ),
        miss(
          (R / r) * 100,
          "Compare the output with the total, R/(R + r), not with the loss.",
          "应把输出与总量相比，即 R/(R + r)，而不是与损耗相比。",
        ),
        miss(50, "Efficiency is 50% only when R = r, at the greatest output power.", "只有 R = r（输出功率最大）时效率才是 50%。"),
      ],
      reason: same(`$$\\eta = \\frac{R}{R + r} = \\frac{${R}}{${R} + ${r}} = ${qv(eta, "%")}$$`),
      check: t(
        `The current is $${sh(E / (R + r))}\\ \\mathrm{A}$ and the terminal voltage $${sh((E * R) / (R + r))}\\ \\mathrm{V}$; $\\frac{U}{E} = \\frac{${sh((E * R) / (R + r))}}{${E}} = ${sh(eta)}\\%$. ✓`,
        `电流为 $${sh(E / (R + r))}\\ \\mathrm{A}$，路端电压为 $${sh((E * R) / (R + r))}\\ \\mathrm{V}$；$\\frac{U}{E} = \\frac{${sh((E * R) / (R + r))}}{${E}} = ${sh(eta)}\\%$。✓`,
      ),
    };
  },
);

/** lossCases are a source's emf in V and internal resistance in Ω, and the load's resistance in Ω. */
const lossCases: readonly (readonly [number, number, number])[] = [
  [6, 1, 2],
  [12, 2, 4],
  [9, 0.5, 4],
  [3, 1, 2],
  [24, 1, 5],
  [6, 0.5, 0.7],
  [1.5, 0.5, 1],
  [10, 1, 3],
  [18, 2, 4],
  [4.5, 1.5, 3],
  [15, 0.5, 4.5],
  [20, 4, 1],
];

const lossKP = quantityKP(
  "power-wasted-inside-a-source",
  t("Power wasted inside a source", "电源内部消耗的功率"),
  both(
    sourceIntro,
    `The power turned to heat inside the source is

$$P_r = I^2 r = \\left(\\frac{E}{R + r}\\right)^2 r$$

> **Watch out.** $\\frac{E^2}{r}$ would be the loss only with the terminals shorted; with a load the current is $\\frac{E}{R + r}$.`,
    `电源内部变成热的功率为

$$P_r = I^2 r = \\left(\\frac{E}{R + r}\\right)^2 r$$

> **注意。** 只有电源短路时内部损耗才是 $\\frac{E^2}{r}$；接上负载后电流是 $\\frac{E}{R + r}$。`,
  ),
  lossCases,
  ([E, r, R]) => {
    const I = E / (R + r);
    const P = I * I * r;
    return {
      prompt: t(
        `A source of emf $${E}\\ \\mathrm{V}$ and internal resistance $${r}\\ \\Omega$ drives a $${R}\\ \\Omega$ resistor. How much power is turned to heat inside the source?`,
        `电动势为 $${E}\\ \\mathrm{V}$、内阻为 $${r}\\ \\Omega$ 的电源给一个 $${R}\\ \\Omega$ 的电阻供电。电源内部消耗的功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss(
          (E * E) / r,
          "That is the loss on a short circuit; with the load the current is E/(R + r).",
          "这是短路时的损耗；接上负载后电流是 E/(R + r)。",
        ),
        miss(I * I * R, "That is the output power in the load; the loss inside uses r.", "这是负载上的输出功率；内部损耗要用 r。"),
        miss((E * E) / (R + r), "That is the total power EI; the part wasted inside is I²r.", "这是总功率 EI；内部损耗的是 I²r。"),
      ],
      reason: same(
        `$$I = \\frac{${E}}{${R} + ${r}} = ${sh(I)}\\ \\mathrm{A}, \\quad P_r = I^2 r = ${sh(I)}^2 \\times ${r} = ${qv(P, "W")}$$`,
      ),
      check: t(
        `The total power $EI = ${sh(E * I)}\\ \\mathrm{W}$ equals the output $I^2R = ${sh(I * I * R)}\\ \\mathrm{W}$ plus the loss $${sh(P)}\\ \\mathrm{W}$. ✓`,
        `总功率 $EI = ${sh(E * I)}\\ \\mathrm{W}$ 等于输出功率 $I^2R = ${sh(I * I * R)}\\ \\mathrm{W}$ 加上内部损耗 $${sh(P)}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

/** loadCases are the efficiency wanted in percent and the source's internal resistance in Ω. */
const loadCases: readonly (readonly [number, number])[] = [
  [80, 1],
  [75, 2],
  [90, 0.5],
  [60, 1.5],
  [50, 2.5],
  [95, 0.2],
  [70, 0.6],
  [85, 0.3],
  [40, 4.5],
  [88, 0.15],
  [92, 0.25],
  [64, 0.9],
];

const loadKP = quantityKP(
  "load-for-a-given-efficiency",
  t("The load for a given efficiency", "达到指定效率所需的负载"),
  both(
    sourceIntro,
    `To reach an efficiency $\\eta$, solve $\\eta = \\frac{R}{R + r}$ for $R$:

$$R = \\frac{\\eta r}{1 - \\eta}$$

> **Watch out.** A high efficiency needs a load **many times** the internal resistance: at $90\\%$, $R = 9r$.`,
    `要达到效率 $\\eta$，由 $\\eta = \\frac{R}{R + r}$ 解出 $R$：

$$R = \\frac{\\eta r}{1 - \\eta}$$

> **注意。** 效率高，负载电阻就要是内阻的**许多倍**：效率为 $90\\%$ 时，$R = 9r$。`,
  ),
  loadCases,
  ([e, r]) => {
    const eta = e / 100;
    const R = (eta * r) / (1 - eta);
    return {
      prompt: t(
        `A source has an internal resistance of $${r}\\ \\Omega$. What load resistance makes its efficiency $${e}\\%$?`,
        `某电源的内阻为 $${r}\\ \\Omega$。负载电阻为多大时，电源的效率为 $${e}\\%$？`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [
        miss(((1 - eta) * r) / eta, "That makes the loss, not the output, the share η.", "这样算出来的是损耗占 η，而不是输出占 η。"),
        miss(eta * r, "Solve η = R/(R + r) for R: R = ηr/(1 − η).", "由 η = R/(R + r) 解出 R：R = ηr/(1 − η)。"),
        miss(r / (1 - eta), "That is R + r, the whole circuit's resistance; subtract r.", "这是整个电路的电阻 R + r；还要减去 r。"),
      ],
      reason: same(`$$R = \\frac{\\eta r}{1 - \\eta} = \\frac{${sh(eta)} \\times ${r}}{1 - ${sh(eta)}} = ${qv(R, "Ω")}$$`),
      check: t(
        `$\\frac{R}{R + r} = \\frac{${sh(R)}}{${sh(R)} + ${r}} = ${sh(R / (R + r))}$, that is, $${e}\\%$. ✓`,
        `$\\frac{R}{R + r} = \\frac{${sh(R)}}{${sh(R)} + ${r}} = ${sh(R / (R + r))}$，即 $${e}\\%$。✓`,
      ),
    };
  },
);

/** efficiencyOfASource teaches the efficiency R/(R + r) of a source and the power it wastes inside. */
export const efficiencyOfASource: TopicDef = {
  id: "efficiency-of-a-source",
  title: t("Efficiency of a Source", "电源的效率"),
  summary: t(
    "Split a source's total power EI into the output I²R and the loss I²r: the efficiency U/E = R/(R + r), the power wasted inside, and the load that gives a chosen efficiency.",
    "把电源的总功率 EI 分为输出功率 I²R 和内部损耗 I²r：求效率 U/E = R/(R + r)、电源内部消耗的功率，以及达到指定效率所需的负载电阻。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["dynamic-circuit-analysis"],
  encompasses: [],
  intro: t(
    `A phone grows warm while it plays a game: some of the battery's energy never reaches the circuits, because it is spent driving current through the battery itself.

The greatest output power comes when the load matches the internal resistance, but then half the energy is wasted. Power stations and batteries are run far from that point, with loads much larger than their internal resistance.

In this lesson you find a source's efficiency, the power it wastes inside, and the load that gives a chosen efficiency.`,
    `手机玩游戏时会发热：电池的一部分能量根本没到达电路，而是消耗在推动电流通过电池自身上。

负载电阻等于内阻时输出功率最大，但这时有一半能量被浪费。发电厂和电池都远离这一点工作，负载电阻比内阻大得多。

这节课求电源的效率、电源内部消耗的功率，以及达到指定效率所需的负载电阻。`,
  ),
  knowledgePoints: [effKP, lossKP, loadKP],
};

// Potentials in a circuit

/** circuitPotentialIntro is the shared opening of the circuit-potential knowledge points. */
const circuitPotentialIntro = t(
  `Current flows through a resistor from high potential to low, so each resistor is a step **down**: across $R$ carrying $I$ the potential falls by $IR$. Potentials are measured from a point chosen as zero, usually one that is **earthed**. To find the potential of any point, start at the earthed point and walk to it: **add** $IR$ for each resistor crossed against the current, **subtract** it for each crossed along the current.`,
  `电流通过电阻时从高电势流向低电势，所以每个电阻都是一级"台阶"：通过电流 $I$ 的电阻 $R$ 两端电势降低 $IR$。电势要相对一个选为零的点来计算，通常是**接地**的点。求某点的电势，就从接地点出发走到该点：每逆着电流经过一个电阻就**加上** $IR$，每顺着电流经过一个电阻就**减去** $IR$。`,
);

/** pointLabel names the point asked about in a chain of three resistors, in both locales. */
const pointLabel = (w: "plus" | "minus" | "j12"): Text =>
  w === "plus"
    ? t("the positive terminal of the supply", "电源正极")
    : w === "minus"
      ? t("the negative terminal of the supply", "电源负极")
      : t("the junction of $R_1$ and $R_2$", "$R_1$ 与 $R_2$ 的连接点");

/** chainCases are a supply's voltage in V, three resistances in Ω in order from its positive terminal, and the point asked about. */
const chainCases: readonly (readonly [number, number, number, number, "plus" | "minus" | "j12"])[] = [
  [12, 2, 4, 6, "plus"],
  [9, 1, 2, 6, "minus"],
  [24, 4, 2, 6, "j12"],
  [10, 3, 5, 2, "plus"],
  [6, 1, 1, 1, "minus"],
  [18, 5, 3, 1, "plus"],
  [20, 2, 3, 5, "minus"],
  [15, 2, 5, 8, "j12"],
  [36, 6, 4, 2, "j12"],
  [8, 3, 2, 3, "minus"],
  [30, 4, 6, 5, "plus"],
  [14, 2, 3, 2, "minus"],
];

const chainKP = quantityKP(
  "potential-of-a-point-in-a-series-circuit",
  t("The potential of a point in a series circuit", "串联电路中某点的电势"),
  both(
    circuitPotentialIntro,
    `In a series chain all resistors carry the same $I = \\frac{U}{R_1 + R_2 + R_3}$. Points on the high side of the earthed point have positive potentials, points on the low side negative ones.

> **Watch out.** Earthing a point does not change any current; it only fixes where zero is. The negative terminal is negative when the earth is above it in the chain.`,
    `串联电路中各电阻的电流相同，$I = \\frac{U}{R_1 + R_2 + R_3}$。比接地点电势高的一侧各点电势为正，低的一侧为负。

> **注意。** 某点接地不改变任何电流，只是确定了零电势的位置。接地点在电路中比负极高时，负极的电势为负。`,
  ),
  chainCases,
  ([U, R1, R2, R3, w]) => {
    const I = U / (R1 + R2 + R3);
    const phi = w === "plus" ? I * (R1 + R2) : w === "minus" ? -I * R3 : I * R2;
    const lab = pointLabel(w);
    const walkEn =
      w === "plus"
        ? `from the earth back through $R_2$ and $R_1$, against the current: $\\varphi = I(R_2 + R_1)$`
        : w === "minus"
          ? `from the earth on through $R_3$, along the current: $\\varphi = -IR_3$`
          : `from the earth back through $R_2$, against the current: $\\varphi = IR_2$`;
    const walkZh =
      w === "plus"
        ? `从接地点逆着电流经过 $R_2$ 和 $R_1$：$\\varphi = I(R_2 + R_1)$`
        : w === "minus"
          ? `从接地点顺着电流经过 $R_3$：$\\varphi = -IR_3$`
          : `从接地点逆着电流经过 $R_2$：$\\varphi = IR_2$`;
    return {
      prompt: t(
        `A $${U}\\ \\mathrm{V}$ supply of negligible internal resistance drives a current through $R_1 = ${R1}\\ \\Omega$, $R_2 = ${R2}\\ \\Omega$ and $R_3 = ${R3}\\ \\Omega$ in series, in that order from its positive terminal. The junction of $R_2$ and $R_3$ is earthed. What is the potential of ${lab.en}?`,
        `内阻不计、电压为 $${U}\\ \\mathrm{V}$ 的电源，从正极起依次串联 $R_1 = ${R1}\\ \\Omega$、$R_2 = ${R2}\\ \\Omega$、$R_3 = ${R3}\\ \\Omega$。$R_2$ 与 $R_3$ 的连接点接地。${lab["zh-CN"]}的电势是多少？`,
      ),
      answer: phi,
      unit: "V",
      mistakes: [
        miss(
          -phi,
          "Walking against the current the potential rises; along it, it falls. The sign is reversed.",
          "逆着电流走电势升高，顺着电流走电势降低。正负号弄反了。",
        ),
        ...(w === "plus"
          ? [
              miss(I * R1, "Both R₁ and R₂ lie between the earth and the positive terminal.", "接地点与正极之间有 R₁ 和 R₂ 两个电阻。"),
              miss(
                U,
                "The earth is not at the negative terminal, so the positive terminal is not at U.",
                "接地的不是负极，所以正极的电势不是 U。",
              ),
            ]
          : w === "minus"
            ? [
                miss(
                  -U,
                  "The earth is not at the positive terminal, so the negative terminal is not at −U.",
                  "接地的不是正极，所以负极的电势不是 −U。",
                ),
                miss(-I * (R2 + R3), "Only R₃ lies between the earth and the negative terminal.", "接地点与负极之间只有 R₃。"),
              ]
            : [
                miss(
                  I * (R2 + R3),
                  "Zero is at the earthed junction, not at the negative terminal.",
                  "零电势在接地的连接点，而不是在负极。",
                ),
                miss(I * R1, "Between the earth and this junction lies R₂, not R₁.", "接地点与这个连接点之间是 R₂，不是 R₁。"),
              ]),
      ],
      reason: t(
        `$I = \\frac{${U}}{${R1 + R2 + R3}} = ${sh(I)}\\ \\mathrm{A}$. Walk ${walkEn}:

$$\\varphi = ${qv(phi, "V")}$$`,
        `$I = \\frac{${U}}{${R1 + R2 + R3}} = ${sh(I)}\\ \\mathrm{A}$。${walkZh}：

$$\\varphi = ${qv(phi, "V")}$$`,
      ),
      check: t(
        `The positive terminal is at $${sh(I * (R1 + R2))}\\ \\mathrm{V}$ and the negative at $${sh(-I * R3)}\\ \\mathrm{V}$: they differ by $${sh(U)}\\ \\mathrm{V}$, the supply's voltage. ✓`,
        `正极电势为 $${sh(I * (R1 + R2))}\\ \\mathrm{V}$，负极为 $${sh(-I * R3)}\\ \\mathrm{V}$：两者相差 $${sh(U)}\\ \\mathrm{V}$，正是电源电压。✓`,
      ),
    };
  },
);

/** bridgeCases are a supply's voltage in V and the resistances in Ω of R₁, R₂ (one branch) and R₃, R₄ (the other), R₁ and R₃ joined to the positive terminal. */
const bridgeCases: readonly (readonly [number, number, number, number, number])[] = [
  [12, 2, 4, 3, 3],
  [12, 4, 2, 1, 5],
  [9, 1, 2, 2, 1],
  [10, 3, 2, 1, 4],
  [6, 1, 5, 5, 1],
  [24, 2, 6, 6, 2],
  [18, 1, 2, 2, 1],
  [20, 3, 1, 1, 3],
  [15, 2, 3, 1, 4],
  [8, 3, 1, 1, 1],
  [30, 1, 2, 3, 2],
  [16, 3, 1, 1, 3],
];

const bridgeKP = quantityKP(
  "voltage-between-two-branches",
  t("The voltage between two branches", "两条支路间的电压"),
  both(
    circuitPotentialIntro,
    `Two branches, $R_1$ then $R_2$, and $R_3$ then $R_4$, are joined in parallel across a supply $U$. Taking the negative terminal as zero, the midpoints $a$ and $b$ of the branches are at

$$\\varphi_a = \\frac{UR_2}{R_1 + R_2}, \\qquad \\varphi_b = \\frac{UR_4}{R_3 + R_4}$$

and the voltage between them is $U_{ab} = \\varphi_a - \\varphi_b$.

> **Watch out.** Each branch divides the voltage on its own; $U_{ab}$ is a difference of two potentials, and its sign says which point is higher.`,
    `两条支路 $R_1$、$R_2$ 和 $R_3$、$R_4$ 并联在电压为 $U$ 的电源两端。取负极为零电势，两条支路中点 $a$、$b$ 的电势为

$$\\varphi_a = \\frac{UR_2}{R_1 + R_2}, \\qquad \\varphi_b = \\frac{UR_4}{R_3 + R_4}$$

两点间的电压为 $U_{ab} = \\varphi_a - \\varphi_b$。

> **注意。** 每条支路各自分压；$U_{ab}$ 是两个电势之差，它的正负说明哪一点电势高。`,
  ),
  bridgeCases,
  ([U, R1, R2, R3, R4]) => {
    const pa = (U * R2) / (R1 + R2);
    const pb = (U * R4) / (R3 + R4);
    const Uab = pa - pb;
    return {
      prompt: t(
        `Two branches are joined in parallel across a $${U}\\ \\mathrm{V}$ supply of negligible internal resistance. One has $R_1 = ${R1}\\ \\Omega$ then $R_2 = ${R2}\\ \\Omega$, the other $R_3 = ${R3}\\ \\Omega$ then $R_4 = ${R4}\\ \\Omega$, with $R_1$ and $R_3$ joined to the positive terminal. Point $a$ is between $R_1$ and $R_2$, point $b$ between $R_3$ and $R_4$. What is $U_{ab}$?`,
        `两条支路并联在内阻不计、电压为 $${U}\\ \\mathrm{V}$ 的电源两端。一条依次为 $R_1 = ${R1}\\ \\Omega$、$R_2 = ${R2}\\ \\Omega$，另一条依次为 $R_3 = ${R3}\\ \\Omega$、$R_4 = ${R4}\\ \\Omega$，$R_1$ 和 $R_3$ 接电源正极。$a$ 点在 $R_1$ 与 $R_2$ 之间，$b$ 点在 $R_3$ 与 $R_4$ 之间。$U_{ab}$ 是多少？`,
      ),
      answer: Uab,
      unit: "V",
      mistakes: [
        miss(-Uab, "U_ab = φ_a − φ_b: the sign is reversed.", "U_ab = φ_a − φ_b：正负号弄反了。"),
        miss(pa, "Point b is not at zero: subtract its potential.", "b 点的电势不为零：要减去它。"),
        miss(pa + pb, "The voltage between two points is the difference of their potentials.", "两点间的电压是它们电势的差。"),
      ],
      reason: same(
        `$$\\varphi_a = \\frac{${U} \\times ${R2}}{${R1} + ${R2}} = ${sh(pa)}\\ \\mathrm{V}, \\quad \\varphi_b = \\frac{${U} \\times ${R4}}{${R3} + ${R4}} = ${sh(pb)}\\ \\mathrm{V}, \\quad U_{ab} = ${qv(Uab, "V")}$$`,
      ),
      check: t(
        `Measured from the positive terminal instead, $a$ is $${sh(U - pa)}\\ \\mathrm{V}$ and $b$ is $${sh(U - pb)}\\ \\mathrm{V}$ below it, and $${sh(U - pb)} - ${sh(U - pa)} = ${sh(Uab)}\\ \\mathrm{V}$ again. ✓`,
        `改从正极算起，$a$ 点比正极低 $${sh(U - pa)}\\ \\mathrm{V}$，$b$ 点低 $${sh(U - pb)}\\ \\mathrm{V}$，$${sh(U - pb)} - ${sh(U - pa)} = ${sh(Uab)}\\ \\mathrm{V}$，结果相同。✓`,
      ),
    };
  },
);

/** realCases are a source's emf in V and internal resistance in Ω, the two external resistances in Ω in order from its positive terminal, and the terminal asked about. */
const realCases: readonly (readonly [number, number, number, number, "plus" | "minus"])[] = [
  [12, 1, 5, 6, "plus"],
  [12, 1, 5, 6, "minus"],
  [9, 0.5, 2, 2, "plus"],
  [6, 1, 3, 2, "minus"],
  [24, 2, 4, 6, "plus"],
  [3, 0.5, 1, 1.5, "minus"],
  [18, 1, 3, 5, "minus"],
  [10, 1, 3, 1, "plus"],
  [4.5, 0.5, 1, 1.5, "plus"],
  [15, 0.5, 3, 1.5, "minus"],
  [20, 2, 6, 2, "plus"],
  [9, 1, 1, 1, "minus"],
];

const realKP = quantityKP(
  "potentials-around-a-real-source",
  t("Potentials around a real source", "含内阻电源的电路中的电势"),
  both(
    circuitPotentialIntro,
    `With a source of emf $E$ and internal resistance $r$, the current is $I = \\frac{E}{R_1 + R_2 + r}$: the internal resistance takes its share of the emf, so the external resistors get less.

> **Watch out.** Leaving out $r$ makes the current, and every potential found from it, too large.`,
    `电源有电动势 $E$ 和内阻 $r$ 时，电流 $I = \\frac{E}{R_1 + R_2 + r}$：内阻分去了一部分电动势，外电阻上的电压就小了。

> **注意。** 忽略 $r$ 会使电流偏大，由它求出的各点电势也都偏大。`,
  ),
  realCases,
  ([E, r, R1, R2, w]) => {
    const I = E / (R1 + R2 + r);
    const phi = w === "plus" ? I * R1 : -I * R2;
    const I0 = E / (R1 + R2);
    const phi0 = w === "plus" ? I0 * R1 : -I0 * R2;
    return {
      prompt: t(
        `A source of emf $${E}\\ \\mathrm{V}$ and internal resistance $${r}\\ \\Omega$ drives a current through $R_1 = ${R1}\\ \\Omega$ and then $R_2 = ${R2}\\ \\Omega$, in that order from its positive terminal. The junction of $R_1$ and $R_2$ is earthed. What is the potential of the ${w === "plus" ? "positive" : "negative"} terminal?`,
        `电动势为 $${E}\\ \\mathrm{V}$、内阻为 $${r}\\ \\Omega$ 的电源，从正极起依次串联 $R_1 = ${R1}\\ \\Omega$ 和 $R_2 = ${R2}\\ \\Omega$。$R_1$ 与 $R_2$ 的连接点接地。电源${w === "plus" ? "正" : "负"}极的电势是多少？`,
      ),
      answer: phi,
      unit: "V",
      mistakes: [
        miss(phi0, "The internal resistance r is in the circuit too: I = E/(R₁ + R₂ + r).", "内阻 r 也在电路中：I = E/(R₁ + R₂ + r)。"),
        miss(
          -phi,
          "The positive terminal is above the earth, the negative below it: check the sign.",
          "正极比接地点电势高，负极比接地点低：检查正负号。",
        ),
      ],
      reason: t(
        `$$I = \\frac{E}{R_1 + R_2 + r} = \\frac{${E}}{${R1} + ${R2} + ${r}} = ${sh(I)}\\ \\mathrm{A}$$

Walk from the earth ${w === "plus" ? "back through $R_1$, against the current" : "on through $R_2$, along the current"}:

$$\\varphi = ${w === "plus" ? "IR_1" : "-IR_2"} = ${qv(phi, "V")}$$`,
        `$$I = \\frac{E}{R_1 + R_2 + r} = \\frac{${E}}{${R1} + ${R2} + ${r}} = ${sh(I)}\\ \\mathrm{A}$$

从接地点${w === "plus" ? "逆着电流经过 $R_1$" : "顺着电流经过 $R_2$"}：

$$\\varphi = ${w === "plus" ? "IR_1" : "-IR_2"} = ${qv(phi, "V")}$$`,
      ),
      check: t(
        `The terminals are at $${sh(I * R1)}\\ \\mathrm{V}$ and $${sh(-I * R2)}\\ \\mathrm{V}$, $${sh(I * (R1 + R2))}\\ \\mathrm{V}$ apart: the emf less the $${sh(I * r)}\\ \\mathrm{V}$ lost inside. ✓`,
        `正、负极的电势分别为 $${sh(I * R1)}\\ \\mathrm{V}$ 和 $${sh(-I * R2)}\\ \\mathrm{V}$，相差 $${sh(I * (R1 + R2))}\\ \\mathrm{V}$：等于电动势减去内部损失的 $${sh(I * r)}\\ \\mathrm{V}$。✓`,
      ),
    };
  },
);

/** potentialsInACircuit teaches finding the potentials of points in a circuit from an earthed point. */
export const potentialsInACircuit: TopicDef = {
  id: "potentials-in-a-circuit",
  title: t("Potentials in a Circuit", "电路中各点的电势"),
  summary: t(
    "Find potentials in a circuit by walking from the earthed point and adding or subtracting IR across each resistor: in a series chain, between two parallel branches, and around a source with internal resistance.",
    "从接地点出发，经过每个电阻时加上或减去 IR，求电路中各点的电势：串联电路中、两条并联支路之间，以及含内阻的电源电路中。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["combinations-of-resistors", "emf-and-internal-resistance"],
  encompasses: [],
  intro: t(
    `A voltmeter reads a difference of potentials between two points. Give one point in the circuit the value zero, often by joining it to the earth, and every other point gets a potential of its own.

Walking round a circuit is then like walking down a staircase: each resistor is a step down in the direction of the current, and the source lifts you back to the top.

In this lesson you find the potential of a point in a series circuit, the voltage between two parallel branches, and the potentials around a source with internal resistance.`,
    `电压表测量的是两点间的电势差。把电路中的某一点规定为零电势（常常是把它接地），其他每一点就都有了自己的电势。

沿电路走一圈就像走楼梯：顺着电流方向，每个电阻都是向下的一级台阶，电源再把你送回顶端。

这节课求串联电路中某点的电势、两条并联支路间的电压，以及含内阻的电源电路中各点的电势。`,
  ),
  knowledgePoints: [chainKP, bridgeKP, realKP],
};

// Components of the Earth's field

/** earthIntro is the shared opening of the knowledge points on the Earth's field. */
const earthIntro = t(
  `The Earth's field is not horizontal. In the northern hemisphere it points **north and downwards**, at an angle $\\theta$ below the horizontal called the **dip**. It splits into

- a **horizontal component** $B_x = B\\cos\\theta$, pointing north, which turns compass needles;
- a **vertical component** $B_y = B\\sin\\theta$, pointing down.

Near Beijing $B \\approx 55\\ \\mu\\mathrm{T}$ and the dip is about $58^\\circ$, so the vertical component is the larger.`,
  `地磁场并不是水平的。在北半球，它指向**北偏下**，与水平方向所成的角 $\\theta$ 叫作**磁倾角**。地磁场可以分解为

- **水平分量** $B_x = B\\cos\\theta$，指向北方，它使小磁针转动；
- **竖直分量** $B_y = B\\sin\\theta$，竖直向下。

北京附近 $B \\approx 55\\ \\mu\\mathrm{T}$，磁倾角约为 $58^\\circ$，所以竖直分量较大。`,
);

/** partCases are the Earth's field in μT, the dip in degrees, and which component is asked. */
const partCases: readonly (readonly [number, number, "h" | "v"])[] = [
  [50, 60, "h"],
  [50, 60, "v"],
  [55, 58, "h"],
  [48, 40, "v"],
  [60, 70, "v"],
  [40, 30, "h"],
  [52, 53, "h"],
  [45, 37, "v"],
  [58, 65, "h"],
  [35, 20, "h"],
  [62, 75, "v"],
  [46, 50, "v"],
];

const partKP = quantityKP(
  "horizontal-and-vertical-components-of-the-earths-field",
  t("Horizontal and vertical components of the Earth's field", "地磁场的水平分量和竖直分量"),
  both(
    earthIntro,
    `The dip is measured from the **horizontal**, so the horizontal component takes the cosine and the vertical the sine.

> **Watch out.** A compass responds only to the horizontal component, which can be much smaller than the whole field.`,
    `磁倾角是从**水平方向**量起的，所以水平分量用余弦，竖直分量用正弦。

> **注意。** 小磁针只对水平分量有反应，而水平分量可能比整个磁场小得多。`,
  ),
  partCases,
  ([B, d, w]) => {
    const h = B * Math.cos(rad(d));
    const v = B * Math.sin(rad(d));
    const x = w === "h" ? h : v;
    return {
      prompt: t(
        `At a place the Earth's magnetic field is $${B}\\ \\mu\\mathrm{T}$, directed $${d}^\\circ$ below the horizontal. What is its ${w === "h" ? "horizontal" : "vertical"} component?`,
        `某地的地磁场为 $${B}\\ \\mu\\mathrm{T}$，方向斜向下，与水平方向成 $${d}^\\circ$ 角。地磁场的${w === "h" ? "水平" : "竖直"}分量是多少？`,
      ),
      answer: x,
      unit: "µT",
      mistakes: [
        miss(
          w === "h" ? v : h,
          `The dip is measured from the horizontal: the ${w === "h" ? "horizontal component uses cos θ" : "vertical component uses sin θ"}.`,
          `磁倾角从水平方向量起：${w === "h" ? "水平分量用 cos θ" : "竖直分量用 sin θ"}。`,
        ),
        miss(B, "The field slants, so each component is smaller than the whole.", "磁场是斜的，每个分量都比整个磁场小。"),
      ],
      reason: same(
        `$$B_${w === "h" ? "x" : "y"} = B${w === "h" ? "\\cos" : "\\sin"}\\theta = ${B} \\times ${w === "h" ? "\\cos" : "\\sin"} ${d}^\\circ = ${qv(x, "µT")}$$`,
      ),
      check: t(
        `The components $${sh(h)}$ and $${sh(v)}\\ \\mu\\mathrm{T}$ give $\\sqrt{${sh(h)}^2 + ${sh(v)}^2} = ${sh(Math.hypot(h, v))}\\ \\mu\\mathrm{T}$, the whole field. ✓`,
        `两个分量 $${sh(h)}$ 和 $${sh(v)}\\ \\mu\\mathrm{T}$ 合成为 $\\sqrt{${sh(h)}^2 + ${sh(v)}^2} = ${sh(Math.hypot(h, v))}\\ \\mu\\mathrm{T}$，正是整个磁场。✓`,
      ),
    };
  },
);

/** windowCases are the Earth's horizontal and vertical components in μT, a window's area in m², and whether it is in a wall facing north or flat in a roof. */
const windowCases: readonly (readonly [number, number, number, "wall" | "roof"])[] = [
  [30, 40, 2, "wall"],
  [30, 40, 2, "roof"],
  [25, 45, 1.5, "roof"],
  [28, 48, 3, "wall"],
  [35, 30, 4, "roof"],
  [20, 50, 2.5, "wall"],
  [32, 45, 1.2, "roof"],
  [27, 42, 5, "wall"],
  [33, 38, 0.8, "roof"],
  [22, 52, 6, "wall"],
  [36, 28, 1, "wall"],
  [29, 44, 2.2, "roof"],
];

const windowKP = quantityKP(
  "flux-of-the-earths-field-through-a-window",
  t("Flux of the Earth's field through a window", "穿过窗户的地磁场磁通量"),
  both(
    earthIntro,
    `Flux counts only the field **perpendicular** to a surface, $\\Phi = B_\\perp S$. A window in a wall facing north is crossed by the horizontal component, so $\\Phi = B_x S$; a flat skylight in a roof is crossed by the vertical component, so $\\Phi = B_y S$.

> **Watch out.** The component that lies **along** the surface contributes nothing to the flux.`,
    `磁通量只计算**垂直于**面的磁场，$\\Phi = B_\\perp S$。朝北的墙上的窗户被水平分量穿过，$\\Phi = B_x S$；屋顶上水平的天窗被竖直分量穿过，$\\Phi = B_y S$。

> **注意。** **平行于**面的分量对磁通量没有贡献。`,
  ),
  windowCases,
  ([bx, by, S, w]) => {
    const phi = (w === "wall" ? bx : by) * S;
    return {
      prompt: t(
        `Where the Earth's field has a horizontal component of $${bx}\\ \\mu\\mathrm{T}$ (north) and a vertical component of $${by}\\ \\mu\\mathrm{T}$ (down), a window of area $${S}\\ \\mathrm{m^2}$ is ${w === "wall" ? "set in a vertical wall that faces north" : "set flat in a horizontal roof"}. What is the magnetic flux through it?`,
        `某地地磁场的水平分量为 $${bx}\\ \\mu\\mathrm{T}$（向北），竖直分量为 $${by}\\ \\mu\\mathrm{T}$（向下）。一扇面积为 $${S}\\ \\mathrm{m^2}$ 的窗户${w === "wall" ? "装在朝北的竖直墙上" : "水平地装在屋顶上"}。穿过它的磁通量是多少？`,
      ),
      answer: phi,
      unit: "µWb",
      mistakes: [
        miss(
          (w === "wall" ? by : bx) * S,
          `That component lies along the ${w === "wall" ? "wall" : "roof"}; use the one perpendicular to the window.`,
          `这个分量与${w === "wall" ? "墙面" : "屋顶"}平行；要用垂直于窗户的分量。`,
        ),
        miss(Math.hypot(bx, by) * S, "Only the component perpendicular to the window counts.", "只有垂直于窗户的分量才计入磁通量。"),
      ],
      reason: same(`$$\\Phi = B_${w === "wall" ? "x" : "y"} S = ${w === "wall" ? bx : by} \\times ${S} = ${qv(phi, "µWb")}$$`),
      check: t(
        `The units agree: $1\\ \\mu\\mathrm{T} \\times 1\\ \\mathrm{m^2} = 1\\ \\mu\\mathrm{Wb}$, and the flux is less than $${sh(Math.hypot(bx, by) * S)}\\ \\mu\\mathrm{Wb}$, what the whole field would give face on. ✓`,
        `单位一致：$1\\ \\mu\\mathrm{T} \\times 1\\ \\mathrm{m^2} = 1\\ \\mu\\mathrm{Wb}$，而且磁通量小于整个磁场垂直穿过时的 $${sh(Math.hypot(bx, by) * S)}\\ \\mu\\mathrm{Wb}$。✓`,
      ),
    };
  },
);

/** lidCases are the Earth's horizontal and vertical components in μT, a lid's area in m², and which edge its hinge is on. */
const lidCases: readonly (readonly [number, number, number, "north" | "south"])[] = [
  [30, 40, 2, "north"],
  [30, 40, 2, "south"],
  [25, 45, 1.5, "south"],
  [28, 48, 1, "north"],
  [35, 30, 2, "south"],
  [20, 50, 0.5, "north"],
  [32, 45, 1.2, "south"],
  [27, 42, 0.8, "north"],
  [24, 46, 3, "south"],
  [33, 38, 1, "north"],
  [22, 52, 2, "south"],
  [36, 28, 1.5, "north"],
];

const lidKP = quantityKP(
  "change-of-flux-when-a-lid-swings-up",
  t("Change of flux when a lid swings up", "盖板翻起时磁通量的变化"),
  both(
    earthIntro,
    `Flux has a sign: it is positive when the field crosses the surface the way its chosen face points. A horizontal lid of area $S$, with its upper face as reference, has $\\Phi_1 = -B_y S$, since the vertical component points down. Swung up about an east–west hinge until it stands vertical, its upper face now points **north** if the hinge is on the north edge, or **south** if it is on the south edge:

$$\\Phi_2 = +B_x S \\ (\\text{north hinge}), \\qquad \\Phi_2 = -B_x S \\ (\\text{south hinge})$$

The change is $|\\Phi_2 - \\Phi_1|$: $(B_x + B_y)S$ or $|B_y - B_x|S$.

> **Watch out.** Follow one face of the lid throughout; when the field comes through the other side, the flux changes sign.`,
    `磁通量有正负：磁场从选定的那一面穿出时为正。面积为 $S$ 的水平盖板，以上表面为准，$\\Phi_1 = -B_y S$，因为竖直分量向下。绕东西方向的转轴把它翻起直到竖直，如果转轴在北边，原来的上表面朝向**北**；如果在南边，则朝向**南**：

$$\\Phi_2 = +B_x S \\ (\\text{转轴在北边}), \\qquad \\Phi_2 = -B_x S \\ (\\text{转轴在南边})$$

变化量为 $|\\Phi_2 - \\Phi_1|$：$(B_x + B_y)S$ 或 $|B_y - B_x|S$。

> **注意。** 始终盯住盖板的同一面；磁场改从另一面穿过时，磁通量变号。`,
  ),
  lidCases,
  ([bx, by, S, hinge]) => {
    const dphi = hinge === "north" ? (bx + by) * S : Math.abs(by - bx) * S;
    const other = hinge === "north" ? Math.abs(by - bx) * S : (bx + by) * S;
    return {
      prompt: t(
        `Where the Earth's field has a horizontal component of $${bx}\\ \\mu\\mathrm{T}$ (north) and a vertical component of $${by}\\ \\mu\\mathrm{T}$ (down), a lid of area $${S}\\ \\mathrm{m^2}$ lies flat on the ground. It is hinged along its ${hinge} edge, which runs east–west, and is swung up until it stands vertical. By how much does the flux through it change?`,
        `某地地磁场的水平分量为 $${bx}\\ \\mu\\mathrm{T}$（向北），竖直分量为 $${by}\\ \\mu\\mathrm{T}$（向下）。一块面积为 $${S}\\ \\mathrm{m^2}$ 的盖板平放在地面上，转轴沿它${hinge === "north" ? "北" : "南"}边的东西方向。把盖板绕转轴翻起直到竖直，穿过它的磁通量变化了多少？`,
      ),
      answer: dphi,
      unit: "µWb",
      mistakes: [
        miss(
          other,
          `Follow the upper face: with the hinge on the ${hinge} edge it ends up facing ${hinge === "north" ? "north" : "south"}.`,
          `盯住上表面：转轴在${hinge === "north" ? "北" : "南"}边时，它最后朝${hinge === "north" ? "北" : "南"}。`,
        ),
        miss(
          by * S,
          "The flux does not drop to zero: the horizontal component now crosses the lid.",
          "磁通量没有变为零：现在水平分量穿过盖板。",
        ),
        miss(bx * S, "At the start the vertical component crossed the lid, with flux B_y S.", "开始时竖直分量穿过盖板，磁通量为 B_y S。"),
      ],
      reason: t(
        `Taking the upper face: $\\Phi_1 = -${by} \\times ${S} = ${sh(-by * S)}\\ \\mu\\mathrm{Wb}$ and $\\Phi_2 = ${hinge === "north" ? "+" : "-"}${bx} \\times ${S} = ${sh((hinge === "north" ? bx : -bx) * S)}\\ \\mu\\mathrm{Wb}$:

$$|\\Delta\\Phi| = |\\Phi_2 - \\Phi_1| = ${qv(dphi, "µWb")}$$`,
        `以上表面为准：$\\Phi_1 = -${by} \\times ${S} = ${sh(-by * S)}\\ \\mu\\mathrm{Wb}$，$\\Phi_2 = ${hinge === "north" ? "+" : "-"}${bx} \\times ${S} = ${sh((hinge === "north" ? bx : -bx) * S)}\\ \\mu\\mathrm{Wb}$：

$$|\\Delta\\Phi| = |\\Phi_2 - \\Phi_1| = ${qv(dphi, "µWb")}$$`,
      ),
      check: t(
        `${hinge === "north" ? "The field first went in through the upper face and now comes out of it, so the two fluxes add" : "The field goes in through the upper face both before and after, so the two fluxes partly cancel"}. ✓`,
        `${hinge === "north" ? "磁场开始时从上表面穿入，后来从上表面穿出，所以两个磁通量相加" : "磁场前后都从上表面穿入，所以两个磁通量部分抵消"}。✓`,
      ),
    };
  },
);

/** componentsOfTheEarthsField teaches the horizontal and vertical components of the Earth's field and the flux they give. */
export const componentsOfTheEarthsField: TopicDef = {
  id: "components-of-the-earths-field",
  title: t("Components of the Earth's Field", "地磁场的分量"),
  summary: t(
    "Split the Earth's field into its horizontal component B cos θ and vertical component B sin θ, find the flux each gives through windows in walls and roofs, and the change of flux when a lid swings up.",
    "把地磁场分解为水平分量 B cos θ 和竖直分量 B sin θ，求它们穿过墙上和屋顶上窗户的磁通量，以及盖板翻起时磁通量的变化。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["magnetic-flux-density-and-flux"],
  encompasses: [],
  intro: t(
    `A compass needle on a pivot only ever shows part of the Earth's field. Hung freely from its middle, a magnetised needle also tips down, its north end pointing into the ground at the angle of dip.

Splitting the field into a horizontal and a vertical part tells which part a compass feels, and which part threads a window, a roof or a coil turned this way or that.

In this lesson you find the two components of the Earth's field, the flux through windows in a wall and a roof, and the change of flux when a lid on the ground swings up.`,
    `装在支点上的小磁针只能显示地磁场的一部分。如果把磁针从中间悬挂起来让它自由转动，它还会向下倾斜，北极以磁倾角指向地下。

把地磁场分解为水平和竖直两部分，就知道小磁针感受到的是哪一部分，穿过窗户、屋顶或朝向不同的线圈的又是哪一部分。

这节课求地磁场的两个分量、穿过墙上和屋顶上窗户的磁通量，以及地面上的盖板翻起时磁通量的变化。`,
  ),
  knowledgePoints: [partKP, windowKP, lidKP],
};

// Adding magnetic fields

/** addIntro is the shared opening of the knowledge points on adding magnetic fields. */
const addIntro = t(
  `Magnetic flux density is a **vector**. Where several currents or magnets each set up a field, the field at a point is the **vector sum** of their fields, added by the parallelogram rule exactly like forces:

- fields in the same direction add, $B = B_1 + B_2$;
- opposite fields subtract, $B = |B_1 - B_2|$;
- perpendicular fields combine as $B = \\sqrt{B_1^2 + B_2^2}$.`,
  `磁感应强度是**矢量**。几个电流或磁体在某点各自产生磁场时，该点的磁场是它们的**矢量和**，与力一样按平行四边形定则相加：

- 同方向的磁场相加，$B = B_1 + B_2$；
- 反方向的磁场相减，$B = |B_1 - B_2|$；
- 互相垂直的磁场合成为 $B = \\sqrt{B_1^2 + B_2^2}$。`,
);

/** pairCases are the fields in μT of two wires at a point, and how their directions are related. */
const pairCases: readonly (readonly [number, number, "same" | "opposite" | "perpendicular"])[] = [
  [30, 40, "perpendicular"],
  [30, 40, "same"],
  [30, 40, "opposite"],
  [12, 5, "perpendicular"],
  [25, 15, "same"],
  [60, 15, "opposite"],
  [9, 12, "perpendicular"],
  [18, 24, "same"],
  [50, 32, "opposite"],
  [20, 21, "perpendicular"],
  [7, 9, "same"],
  [45, 28, "perpendicular"],
];

/** relation describes how two fields' directions are related, in both locales. */
const relation = (r: "same" | "opposite" | "perpendicular"): Text =>
  r === "same"
    ? t("in the same direction", "方向相同")
    : r === "opposite"
      ? t("in opposite directions", "方向相反")
      : t("at right angles", "方向互相垂直");

const pairKP = quantityKP(
  "field-of-two-wires-at-a-point",
  t("The field of two wires at a point", "两根导线在某点的合磁场"),
  both(
    addIntro,
    `First find the direction of each wire's field at the point with the right-hand rule; then add them as vectors.

> **Watch out.** Magnitudes add directly only when the fields point the same way.`,
    `先用安培定则判断每根导线在该点产生的磁场方向，再按矢量相加。

> **注意。** 只有方向相同时，大小才能直接相加。`,
  ),
  pairCases,
  ([b1, b2, r]) => {
    const B = r === "same" ? b1 + b2 : r === "opposite" ? Math.abs(b1 - b2) : Math.hypot(b1, b2);
    const rel = relation(r);
    return {
      prompt: t(
        `Two long straight wires carry currents. At a point $P$, one wire alone would set up a field of $${b1}\\ \\mu\\mathrm{T}$ and the other a field of $${b2}\\ \\mu\\mathrm{T}$, ${rel.en}. What is the field at $P$?`,
        `两根长直导线中有电流。在 $P$ 点，一根导线单独产生的磁场为 $${b1}\\ \\mu\\mathrm{T}$，另一根单独产生的磁场为 $${b2}\\ \\mu\\mathrm{T}$，两者${rel["zh-CN"]}。$P$ 点的磁场是多少？`,
      ),
      answer: B,
      unit: "µT",
      mistakes: [
        miss(b1 + b2, "Magnitudes add directly only when the fields point the same way.", "只有方向相同时大小才能直接相加。"),
        miss(Math.abs(b1 - b2), "Subtract only when the fields point opposite ways.", "只有方向相反时才相减。"),
        miss(Math.hypot(b1, b2), "Combine by Pythagoras only when the fields are at right angles.", "只有互相垂直时才用勾股定理合成。"),
      ],
      reason: same(
        `$$B = ${r === "same" ? `${b1} + ${b2}` : r === "opposite" ? `|${b1} - ${b2}|` : `\\sqrt{${b1}^2 + ${b2}^2}`} = ${qv(B, "µT")}$$`,
      ),
      check: t(
        `The resultant lies between $|B_1 - B_2| = ${Math.abs(b1 - b2)}\\ \\mu\\mathrm{T}$ and $B_1 + B_2 = ${b1 + b2}\\ \\mu\\mathrm{T}$, as any sum of two vectors must. ✓`,
        `合磁场介于 $|B_1 - B_2| = ${Math.abs(b1 - b2)}\\ \\mu\\mathrm{T}$ 和 $B_1 + B_2 = ${b1 + b2}\\ \\mu\\mathrm{T}$ 之间，两个矢量之和必然如此。✓`,
      ),
    };
  },
);

/** compassCases are the Earth's horizontal component in μT and the east–west field in μT of a wire at a compass. */
const compassCases: readonly (readonly [number, number])[] = [
  [40, 30],
  [40, 26],
  [25, 10],
  [35, 20],
  [28, 14],
  [32, 8],
  [50, 36],
  [36, 12],
  [45, 40],
  [40, 9],
  [24, 15],
  [30, 24],
];

const compassKP = quantityKP(
  "compass-turned-by-a-current",
  t("A compass turned by a current", "电流使小磁针偏转"),
  both(
    addIntro,
    `A wire running north–south above a compass sets up an east–west field $B_w$ at the needle, at right angles to the Earth's horizontal component $B_x$. The needle lines up with their resultant, turned from north by an angle $\\theta$ with

$$\\tan\\theta = \\frac{B_w}{B_x}$$

This is how Oersted saw the magnetic effect of a current in 1820, and how a tangent galvanometer measures one.

> **Watch out.** The two fields are the **legs** of a right triangle; neither is the hypotenuse, so the ratio gives a tangent.`,
    `沿南北方向架在小磁针上方的导线在磁针处产生东西方向的磁场 $B_w$，它与地磁场的水平分量 $B_x$ 垂直。磁针沿合磁场方向静止，偏离北方的角度 $\\theta$ 满足

$$\\tan\\theta = \\frac{B_w}{B_x}$$

1820 年奥斯特正是这样发现电流的磁效应的，正切电流计也用这个原理测电流。

> **注意。** 两个磁场是直角三角形的两条**直角边**，都不是斜边，所以它们的比值是正切。`,
  ),
  compassCases,
  ([bx, bw]) => {
    const th = deg(Math.atan(bw / bx));
    return {
      prompt: t(
        `A long straight wire is stretched north–south just above a compass. Without a current the needle points north. The Earth's horizontal component there is $${bx}\\ \\mu\\mathrm{T}$, and the current sets up an east–west field of $${bw}\\ \\mu\\mathrm{T}$ at the needle. Through what angle does the needle turn?`,
        `一根长直导线沿南北方向架在小磁针的正上方。不通电时磁针指北。该处地磁场的水平分量为 $${bx}\\ \\mu\\mathrm{T}$，通电后电流在磁针处产生东西方向的磁场 $${bw}\\ \\mu\\mathrm{T}$。磁针偏转了多大角度？`,
      ),
      answer: th,
      unit: "°",
      mistakes: [
        miss(
          deg(Math.asin(bw / bx)),
          "The two fields are the legs of a right triangle: use tan θ, not sin θ.",
          "两个磁场是直角三角形的两条直角边：用 tan θ，不是 sin θ。",
        ),
        miss(
          deg(Math.atan(bx / bw)),
          "The angle is measured from north, the Earth's direction: tan θ = B_w/B_x.",
          "偏转角从北方（地磁场方向）量起：tan θ = B_w/B_x。",
        ),
      ],
      reason: same(`$$\\tan\\theta = \\frac{B_w}{B_x} = \\frac{${bw}}{${bx}} = ${sh(bw / bx)}, \\quad \\theta = ${qv(th, "°")}$$`),
      check: t(
        `The resultant is $\\sqrt{${bx}^2 + ${bw}^2} = ${sh(Math.hypot(bx, bw))}\\ \\mu\\mathrm{T}$, and $${sh(Math.hypot(bx, bw))} \\times \\cos ${sh(th)}^\\circ = ${sh(Math.hypot(bx, bw) * Math.cos(rad(th)))}\\ \\mu\\mathrm{T}$, the Earth's component along north. ✓`,
        `合磁场为 $\\sqrt{${bx}^2 + ${bw}^2} = ${sh(Math.hypot(bx, bw))}\\ \\mu\\mathrm{T}$，$${sh(Math.hypot(bx, bw))} \\times \\cos ${sh(th)}^\\circ = ${sh(Math.hypot(bx, bw) * Math.cos(rad(th)))}\\ \\mu\\mathrm{T}$，等于指北的地磁场分量。✓`,
      ),
    };
  },
);

/** squareCases are the fields in μT that the wires at the corners A, B, C and D of a square set up at its centre, and the currents' directions (o out of the page, i into it). */
const squareCases: readonly (readonly [number, number, number, number, string])[] = [
  [20, 20, 20, 20, "ooii"],
  [20, 15, 25, 10, "oooi"],
  [30, 10, 20, 10, "oooo"],
  [30, 10, 20, 40, "oiio"],
  [15, 25, 15, 5, "oooo"],
  [12, 9, 12, 9, "oiii"],
  [10, 20, 30, 40, "oooi"],
  [8, 6, 8, 10, "ooio"],
  [16, 12, 8, 12, "oioo"],
  [30, 30, 10, 10, "oooo"],
  [25, 15, 25, 45, "ioio"],
  [6, 8, 6, 8, "oiii"],
];

/** dirWords lists which corners' currents flow out of the page and which into it, in both locales. */
const dirWords = (dirs: string): Text => {
  const corners = ["A", "B", "C", "D"];
  const out = corners.filter((_, i) => dirs[i] === "o");
  const inn = corners.filter((_, i) => dirs[i] === "i");
  const en = (xs: string[]): string => xs.map((x) => `$${x}$`).join(xs.length === 2 ? " and " : ", ");
  const zh = (xs: string[]): string => xs.map((x) => `$${x}$`).join("、");
  if (inn.length === 0) return t("All four currents flow out of the page.", "四根导线中的电流都垂直纸面向外。");
  if (out.length === 0) return t("All four currents flow into the page.", "四根导线中的电流都垂直纸面向里。");
  return t(
    `The currents at ${en(out)} flow out of the page; ${inn.length === 1 ? "the one" : "those"} at ${en(inn)} into it.`,
    `${zh(out)} 处导线中的电流垂直纸面向外，${zh(inn)} 处的垂直纸面向里。`,
  );
};

const squareKP = quantityKP(
  "field-at-the-centre-of-a-square-of-wires",
  t("The field at the centre of a square of wires", "正方形四个顶点处导线在中心的合磁场"),
  both(
    addIntro,
    `A long wire's field at a point is perpendicular to the line joining them. At the centre $O$ of a square, the wires at opposite corners $A$ and $C$ lie on one line through $O$, on opposite sides, so their fields lie along one line:

- currents in the **same** direction give **opposite** fields at $O$: $B_{AC} = |B_A - B_C|$;
- currents in **opposite** directions give fields in the **same** direction: $B_{AC} = B_A + B_C$.

The same holds for $B$ and $D$. The diagonals are perpendicular, so $B_{AC}$ and $B_{BD}$ are too:

$$B = \\sqrt{B_{AC}^2 + B_{BD}^2}$$

> **Watch out.** Two like currents on opposite sides of a point push its field opposite ways: they cancel there, not add.`,
    `长直导线在某点的磁场垂直于导线与该点的连线。在正方形中心 $O$，对角 $A$、$C$ 处的导线在过 $O$ 的同一条直线上、位于 $O$ 的两侧，所以它们在 $O$ 点的磁场在同一直线上：

- 电流方向**相同**时，它们在 $O$ 点的磁场方向**相反**：$B_{AC} = |B_A - B_C|$；
- 电流方向**相反**时，磁场方向**相同**：$B_{AC} = B_A + B_C$。

$B$、$D$ 两处也一样。两条对角线互相垂直，所以 $B_{AC}$ 与 $B_{BD}$ 也互相垂直：

$$B = \\sqrt{B_{AC}^2 + B_{BD}^2}$$

> **注意。** 位于某点两侧的两个同向电流，在该点产生的磁场方向相反：它们相互抵消，而不是相加。`,
  ),
  squareCases,
  ([bA, bB, bC, bD, dirs]) => {
    const ac = dirs[0] === dirs[2] ? Math.abs(bA - bC) : bA + bC;
    const bd = dirs[1] === dirs[3] ? Math.abs(bB - bD) : bB + bD;
    const B = Math.hypot(ac, bd);
    const acW = dirs[0] === dirs[2] ? bA + bC : Math.abs(bA - bC);
    const bdW = dirs[1] === dirs[3] ? bB + bD : Math.abs(bB - bD);
    const words = dirWords(dirs);
    return {
      prompt: t(
        `Four long straight wires pass at right angles through the page at the corners $A$, $B$, $C$ and $D$ of a square, taken in order, and $O$ is its centre. At $O$, the wires alone would set up fields of $B_A = ${bA}$, $B_B = ${bB}$, $B_C = ${bC}$ and $B_D = ${bD}\\ \\mu\\mathrm{T}$. ${words.en} What is the field at $O$?`,
        `四根长直导线垂直穿过纸面，分别位于正方形的四个顶点 $A$、$B$、$C$、$D$（依次排列），$O$ 为正方形中心。各导线单独在 $O$ 点产生的磁场为 $B_A = ${bA}$、$B_B = ${bB}$、$B_C = ${bC}$、$B_D = ${bD}\\ \\mu\\mathrm{T}$。${words["zh-CN"]}$O$ 点的磁场是多少？`,
      ),
      answer: B,
      unit: "µT",
      mistakes: [
        miss(bA + bB + bC + bD, "The four fields point different ways: add them as vectors.", "四个磁场方向各不相同：要按矢量相加。"),
        miss(
          ac + bd,
          "The two diagonals' fields are perpendicular: combine them by Pythagoras.",
          "两条对角线上的合磁场互相垂直：要用勾股定理合成。",
        ),
        miss(
          Math.hypot(acW, bdW),
          "Like currents at opposite corners give opposite fields at O; unlike ones give fields the same way.",
          "对角处同向电流在 O 点的磁场方向相反，反向电流的磁场方向相同。",
        ),
      ],
      reason: same(
        `$$B_{AC} = ${sh(ac)}\\ \\mu\\mathrm{T}, \\quad B_{BD} = ${sh(bd)}\\ \\mu\\mathrm{T}, \\quad B = \\sqrt{B_{AC}^2 + B_{BD}^2} = ${qv(B, "µT")}$$`,
      ),
      check: t(
        `The resultant is no larger than $B_{AC} + B_{BD} = ${sh(ac + bd)}\\ \\mu\\mathrm{T}$ and no smaller than either of them. ✓`,
        `合磁场不大于 $B_{AC} + B_{BD} = ${sh(ac + bd)}\\ \\mu\\mathrm{T}$，也不小于其中任何一个。✓`,
      ),
    };
  },
);

/** addingMagneticFields teaches adding the fields of several currents as vectors. */
export const addingMagneticFields: TopicDef = {
  id: "adding-magnetic-fields",
  title: t("Adding Magnetic Fields", "磁场的叠加"),
  summary: t(
    "Add magnetic fields as vectors: the field of two wires at a point, the angle a compass turns when a current's field joins the Earth's, and the field at the centre of a square of four wires.",
    "按矢量相加磁场：两根导线在某点的合磁场、电流的磁场与地磁场叠加时小磁针偏转的角度，以及正方形四个顶点处导线在中心的合磁场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["components-of-the-earths-field"],
  encompasses: [],
  intro: t(
    `Two magnets near a compass, or two wires near each other, each set up a field. The needle does not pick one: it lines up with their sum.

Fields add like forces, by the parallelogram rule. Once each field's direction is known, from the right-hand rule or a magnet's poles, the rest is geometry.

In this lesson you find the field of two wires at a point, the angle a compass turns when a current's field joins the Earth's, and the field at the centre of a square of four wires.`,
    `小磁针旁边有两块磁体，或者两根导线彼此靠近，它们各自都产生磁场。磁针并不只听其中一个：它沿着它们的合磁场方向。

磁场和力一样，按平行四边形定则相加。由安培定则或磁极确定每个磁场的方向后，剩下的就是几何问题。

这节课求两根导线在某点的合磁场、电流的磁场与地磁场叠加时小磁针偏转的角度，以及正方形四个顶点处导线在中心的合磁场。`,
  ),
  knowledgePoints: [pairKP, compassKP, squareKP],
};

// Breakdown of air and insulators

/** K_C is Coulomb's constant in N·m²/C². */
const K_C = 9e9;

/** E_AIR is the field at which dry air breaks down, in V/m. */
const E_AIR = 3e6;

/** breakdownIntro is the shared opening of the breakdown knowledge points. */
const breakdownIntro = t(
  `Air is an insulator only up to a point. A few free ions are always present; in a strong enough field they gain enough energy between collisions to knock electrons out of molecules, the new ions do the same, and the air suddenly conducts: a **spark**. For dry air this happens at about

$$E_{\\text{b}} = 3 \\times 10^6\\ \\mathrm{V/m}$$

the **breakdown field** of air. Solid insulators, such as mica or plastic film, stand much stronger fields before they break down.`,
  `空气只在一定限度内是绝缘体。空气中总有少量自由离子；电场足够强时，它们在两次碰撞之间获得的能量足以把分子中的电子打出来，新产生的离子又这样做，空气突然导电：产生**火花**。干燥空气在大约

$$E_{\\text{b}} = 3 \\times 10^6\\ \\mathrm{V/m}$$

时发生这种现象，这是空气的**击穿场强**。云母、塑料薄膜等固体绝缘材料能承受强得多的电场才被击穿。`,
);

/** gapCases are the widths in mm of air gaps between parallel plates. */
const gapCases: readonly number[] = [2, 5, 0.5, 12, 25, 1.5, 8, 40, 0.2, 3.5, 60, 0.8];

const gapKP = quantityKP(
  "greatest-voltage-across-an-air-gap",
  t("The greatest voltage across an air gap", "空气间隙能承受的最大电压"),
  both(
    breakdownIntro,
    `Between parallel plates the field is uniform, $E = \\frac{U}{d}$, so a gap of width $d$ sparks over once the voltage reaches

$$U_{\\max} = E_{\\text{b}} d$$

> **Watch out.** Convert the gap to metres first: $1\\ \\mathrm{mm} = 10^{-3}\\ \\mathrm{m}$, so each millimetre of dry air holds off about $3\\ \\mathrm{kV}$.`,
    `平行板之间是匀强电场，$E = \\frac{U}{d}$，所以宽为 $d$ 的间隙在电压达到

$$U_{\\max} = E_{\\text{b}} d$$

时发生火花放电。

> **注意。** 先把间隙换算成米：$1\\ \\mathrm{mm} = 10^{-3}\\ \\mathrm{m}$，所以每毫米干燥空气大约能承受 $3\\ \\mathrm{kV}$。`,
  ),
  gapCases,
  (d) => {
    const U = (E_AIR * d * 1e-3) / 1e3;
    return {
      prompt: t(
        `Two parallel metal plates are $${d}\\ \\mathrm{mm}$ apart in dry air, which breaks down at $3 \\times 10^6\\ \\mathrm{V/m}$. What is the greatest voltage that can be put across them without a spark?`,
        `两块平行金属板相距 $${d}\\ \\mathrm{mm}$，置于干燥空气中，空气的击穿场强为 $3 \\times 10^6\\ \\mathrm{V/m}$。两板间最多能加多大电压而不产生火花？`,
      ),
      answer: U,
      unit: "kV",
      mistakes: [
        miss(U * 10, "A millimetre is 10⁻³ m, not 10⁻² m.", "1 mm 是 10⁻³ m，不是 10⁻² m。"),
        miss(E_AIR / (d * 1e-3) / 1e3, "U = Ed: multiply the field by the gap, do not divide.", "U = Ed：场强乘以间距，而不是除以间距。"),
      ],
      reason: same(
        `$$U_{\\max} = E_{\\text{b}} d = 3 \\times 10^6 \\times ${sh(d * 1e-3)} = ${sh(U * 1e3)}\\ \\mathrm{V} = ${qv(U, "kV")}$$`,
      ),
      check: t(
        `At about $3\\ \\mathrm{kV}$ per millimetre, $${d}\\ \\mathrm{mm}$ holds off $${sh(3 * d)}\\ \\mathrm{kV}$. ✓`,
        `按每毫米约 $3\\ \\mathrm{kV}$ 计算，$${d}\\ \\mathrm{mm}$ 能承受 $${sh(3 * d)}\\ \\mathrm{kV}$。✓`,
      ),
    };
  },
);

/** ballCases are the radii in cm of metal balls in dry air. */
const ballCases: readonly number[] = [1, 2, 5, 10, 15, 20, 25, 30, 3, 8, 12, 50];

const ballKP = quantityKP(
  "greatest-charge-on-a-ball-in-air",
  t("The greatest charge on a ball in air", "空气中金属球能带的最大电荷量"),
  both(
    breakdownIntro,
    `Outside a charged metal ball the field is that of a point charge at its centre, so it is strongest at the surface, $E = \\frac{kQ}{r^2}$. The air at the surface breaks down, and the charge leaks away, once this reaches $E_{\\text{b}}$:

$$Q_{\\max} = \\frac{E_{\\text{b}} r^2}{k}$$

A small ball, or a sharp point, holds very little charge: this is why lightning rods are pointed and high-voltage terminals are large and smooth.

> **Watch out.** The radius is **squared**, and must be in metres.`,
    `带电金属球外的电场与位于球心的点电荷的电场相同，所以球面处最强，$E = \\frac{kQ}{r^2}$。它达到 $E_{\\text{b}}$ 时，球面附近的空气被击穿，电荷漏走：

$$Q_{\\max} = \\frac{E_{\\text{b}} r^2}{k}$$

小球或尖端只能带很少的电荷：所以避雷针是尖的，而高压设备的电极做得又大又光滑。

> **注意。** 半径要**平方**，而且要用米作单位。`,
  ),
  ballCases,
  (rc) => {
    const r = rc / 100;
    const Q = (E_AIR * r * r) / K_C;
    return {
      prompt: t(
        `A metal ball of radius $${rc}\\ \\mathrm{cm}$ stands in dry air, which breaks down at $3 \\times 10^6\\ \\mathrm{V/m}$. Taking $k = 9 \\times 10^9\\ \\mathrm{N\\cdot m^2/C^2}$, what is the greatest charge it can hold before the air around it breaks down?`,
        `一个半径为 $${rc}\\ \\mathrm{cm}$ 的金属球置于干燥空气中，空气的击穿场强为 $3 \\times 10^6\\ \\mathrm{V/m}$。取 $k = 9 \\times 10^9\\ \\mathrm{N\\cdot m^2/C^2}$，它周围的空气被击穿之前，球最多能带多少电荷？`,
      ),
      answer: Q * 1e6,
      unit: "µC",
      mistakes: [
        miss(((E_AIR * r) / K_C) * 1e6, "The field falls as 1/r²: the radius is squared.", "电场按 1/r² 减小：半径要平方。"),
        miss(((E_AIR * rc * rc) / K_C) * 1e6, "Convert the radius to metres before squaring it.", "半径要先换算成米再平方。"),
        miss(
          ((E_AIR * (2 * r) ** 2) / K_C) * 1e6,
          "The field is measured from the centre: use the radius, not the diameter.",
          "电场从球心算起：要用半径，不是直径。",
        ),
      ],
      reason: same(
        `$$Q_{\\max} = \\frac{E_{\\text{b}} r^2}{k} = \\frac{3 \\times 10^6 \\times ${sh(r)}^2}{9 \\times 10^9} = ${qv(Q * 1e6, "µC")}$$`,
      ),
      check: t(
        `$\\frac{kQ}{r^2} = \\frac{9 \\times 10^9 \\times ${sh(Q * 1e6)} \\times 10^{-6}}{${sh(r)}^2} = ${sh((K_C * Q) / (r * r) / 1e6)} \\times 10^6\\ \\mathrm{V/m}$, the breakdown field. ✓`,
        `$\\frac{kQ}{r^2} = \\frac{9 \\times 10^9 \\times ${sh(Q * 1e6)} \\times 10^{-6}}{${sh(r)}^2} = ${sh((K_C * Q) / (r * r) / 1e6)} \\times 10^6\\ \\mathrm{V/m}$，正是击穿场强。✓`,
      ),
    };
  },
);

/** capCases are a capacitor's capacitance in pF, its insulator's breakdown field in MV/m, and the gap between its plates in mm. */
const capCases: readonly (readonly [number, number, number])[] = [
  [100, 3, 1],
  [200, 3, 2],
  [50, 20, 0.1],
  [470, 3, 0.5],
  [1000, 10, 0.2],
  [220, 3, 4],
  [330, 15, 0.1],
  [150, 3, 3],
  [680, 25, 0.05],
  [47, 3, 10],
  [10, 3, 6],
  [560, 8, 0.25],
];

const capKP = quantityKP(
  "greatest-charge-on-a-capacitor",
  t("The greatest charge on a capacitor", "电容器能带的最大电荷量"),
  both(
    breakdownIntro,
    `The insulator between a capacitor's plates breaks down when the field in it reaches its breakdown field $E_{\\text{b}}$. With plates $d$ apart, the greatest voltage is $U_{\\max} = E_{\\text{b}} d$, the capacitor's **rated voltage**, and the greatest charge is

$$Q_{\\max} = C U_{\\max} = C E_{\\text{b}} d$$

> **Watch out.** $1\\ \\mathrm{pF} \\times 1\\ \\mathrm{kV} = 10^{-12} \\times 10^3\\ \\mathrm{C} = 1\\ \\mathrm{nC}$.`,
    `电容器两板间的绝缘材料在其中的电场达到击穿场强 $E_{\\text{b}}$ 时被击穿。两板相距 $d$，最大电压为 $U_{\\max} = E_{\\text{b}} d$，即电容器的**耐压值**，最大电荷量为

$$Q_{\\max} = C U_{\\max} = C E_{\\text{b}} d$$

> **注意。** $1\\ \\mathrm{pF} \\times 1\\ \\mathrm{kV} = 10^{-12} \\times 10^3\\ \\mathrm{C} = 1\\ \\mathrm{nC}$。`,
  ),
  capCases,
  ([C, Eb, d]) => {
    const U = Eb * d;
    const Q = C * U;
    return {
      prompt: t(
        `A parallel-plate capacitor of $${C}\\ \\mathrm{pF}$ has plates $${d}\\ \\mathrm{mm}$ apart, filled with an insulator that breaks down at $${Eb} \\times 10^6\\ \\mathrm{V/m}$. What is the greatest charge it can hold?`,
        `一个电容为 $${C}\\ \\mathrm{pF}$ 的平行板电容器，两板相距 $${d}\\ \\mathrm{mm}$，中间充满击穿场强为 $${Eb} \\times 10^6\\ \\mathrm{V/m}$ 的绝缘材料。它最多能带多少电荷？`,
      ),
      answer: Q,
      unit: "nC",
      mistakes: [
        miss(Q * 10, "A millimetre is 10⁻³ m, not 10⁻² m.", "1 mm 是 10⁻³ m，不是 10⁻² m。"),
        miss(Q / 1000, "1 pF × 1 kV = 1 nC, not 1 pC.", "1 pF × 1 kV = 1 nC，不是 1 pC。"),
        miss((C * Eb) / d, "U = Ed: multiply the field by the gap, do not divide.", "U = Ed：场强乘以间距，而不是除以间距。"),
      ],
      reason: same(
        `$$U_{\\max} = E_{\\text{b}} d = ${Eb} \\times 10^6 \\times ${sh(d * 1e-3)} = ${sh(U)}\\ \\mathrm{kV}, \\quad Q_{\\max} = C U_{\\max} = ${C} \\times 10^{-12} \\times ${sh(U * 1e3)} = ${qv(Q, "nC")}$$`,
      ),
      check: t(
        `The field is $\\frac{U}{d} = \\frac{${sh(U * 1e3)}}{${sh(d * 1e-3)}} = ${Eb} \\times 10^6\\ \\mathrm{V/m}$, just the breakdown field. ✓`,
        `电场为 $\\frac{U}{d} = \\frac{${sh(U * 1e3)}}{${sh(d * 1e-3)}} = ${Eb} \\times 10^6\\ \\mathrm{V/m}$，恰好是击穿场强。✓`,
      ),
    };
  },
);

/** breakdownOfAirAndInsulators teaches the breakdown field of air and insulators and the greatest voltage and charge it allows. */
export const breakdownOfAirAndInsulators: TopicDef = {
  id: "breakdown-of-air-and-insulators",
  title: t("Breakdown of Air and Insulators", "空气和绝缘材料的击穿"),
  summary: t(
    "Use the breakdown field of air, about 3 × 10⁶ V/m, and of solid insulators: the greatest voltage across an air gap, the greatest charge on a metal ball in air, and the greatest charge on a capacitor.",
    "利用空气的击穿场强（约 3 × 10⁶ V/m）和固体绝缘材料的击穿场强：求空气间隙能承受的最大电压、空气中金属球能带的最大电荷量，以及电容器能带的最大电荷量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["capacitors", "electrostatic-induction-and-shielding"],
  encompasses: [],
  intro: t(
    `Pull off a jumper on a dry day and you hear small crackles; touch a door handle and a spark jumps. In both, the field in a thin layer of air has grown strong enough to turn the air into a conductor for an instant.

How strong a field air and other insulators can stand decides the size of the gaps in switches and spark plugs, the shape of lightning rods and high-voltage terminals, and the voltage printed on every capacitor.

In this lesson you find the greatest voltage across an air gap, the greatest charge a metal ball can hold in air, and the greatest charge a capacitor can hold before its insulator breaks down.`,
    `干燥的天气里脱毛衣会听到噼啪声，碰门把手会冒出火花。这两种情况下，薄薄一层空气中的电场都强到足以让空气在一瞬间变成导体。

空气和其他绝缘材料能承受多强的电场，决定了开关和火花塞的间隙大小、避雷针和高压电极的形状，以及每个电容器上标注的电压。

这节课求空气间隙能承受的最大电压、金属球在空气中能带的最大电荷量，以及电容器的绝缘材料被击穿之前能带的最大电荷量。`,
  ),
  knowledgePoints: [gapKP, ballKP, capKP],
};
