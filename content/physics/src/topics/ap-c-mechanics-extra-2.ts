import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { QuantityProblem } from "@ga/subject-physics";
import { qty, quantityProblem, show } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;

/** arrow draws a straight arrow from one point to another with a filled head, in the class given. */
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = "action") => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (da: number) => `${r2(x2 - 9 * Math.cos(a + da))} ${r2(y2 - 9 * Math.sin(a + da))}`;
  return `<g${cls ? ` class="${cls}"` : ""}><path d="M${r2(x1)} ${r2(y1)} L${r2(x2)} ${r2(y2)}"/><path d="M${r2(x2)} ${r2(y2)} L${h(0.4)} L${h(-0.4)} Z" fill="currentColor"/></g>`;
};

/** ground draws a level surface with hatching below it from x1 to x2 at height y. */
const ground = (x1: number, x2: number, y: number) => {
  let hatch = "";
  for (let x = x1 + 6; x <= x2; x += 12) hatch += `M${r2(x)} ${r2(y)} l-6 7 `;
  return `<path d="M${r2(x1)} ${r2(y)} H${r2(x2)}"/><path d="${hatch}" stroke-width="1"/>`;
};

/** ceiling draws a fixed support with hatching above it from x1 to x2 at height y. */
const ceiling = (x1: number, x2: number, y: number) => {
  let hatch = "";
  for (let x = x1 + 6; x <= x2; x += 12) hatch += `M${r2(x)} ${r2(y)} l-6 -7 `;
  return `<path d="M${r2(x1)} ${r2(y)} H${r2(x2)}"/><path d="${hatch}" stroke-width="1"/>`;
};

const deg = (a: number) => (a * Math.PI) / 180;

/** coef writes a coefficient before a variable, leaving out a 1. */
const coef = (a: number) => (a === 1 ? "" : sh(a));

/** arc draws a circular arc about (cx, cy) of radius r from angle a1 to a2 in degrees, measured anticlockwise from the right. */
const arc = (cx: number, cy: number, r: number, a1: number, a2: number) => {
  const p = (a: number) => `${r2(cx + r * Math.cos(deg(a)))} ${r2(cy - r * Math.sin(deg(a)))}`;
  return `<path d="M${p(a1)} A${r} ${r} 0 0 0 ${p(a2)}" stroke-width="1"/>`;
};

/** fq reads a floating-point result as an exact Q kept to six significant figures, for values of any size. */
const fq = (x: number): Q => {
  if (x === 0) return Q.zero;
  const e = Math.floor(Math.log10(Math.abs(x))) - 5;
  const m = Q.of(Math.round(x / 10 ** e));
  return e >= 0 ? m.mul(Q.of(10).pow(e)) : m.div(Q.of(10).pow(-e));
};

/** sh writes a floating-point value as LaTeX to four significant figures. */
const sh = (x: number) => show(fq(x));

const g = 9.8;
const RHO_W = 1000;

const takeG = t(" Take $g = 9.8\\ \\mathrm{m/s^2}$.", "取 $g = 9.8\\ \\mathrm{m/s^2}$。");

/** ask joins a prompt in both locales with an optional note of constants. */
const ask = (en: string, zh: string, note?: Text): Text => (note ? t(`${en}${note.en}`, `${zh}${note["zh-CN"]}`) : t(en, zh));

/** QuantityKP describes a knowledge point whose problems are numerical, one for each of its cases. */
interface QuantityKP<C> {
  readonly id: string;
  readonly title: Text;
  readonly explanation: Text;
  readonly cases: readonly C[];
  readonly make: (c: C) => QuantityProblem;
  readonly figure?: (c: C) => Figure;
}

/** quantityKP makes a knowledge point that asks the case the seed selects, with its figure when it has one. */
function quantityKP<C>(def: QuantityKP<C>): KnowledgePointDef {
  return {
    id: def.id,
    title: def.title,
    explanation: def.explanation,
    generate(rng) {
      const c = rng.cycle(def.cases);
      const problem = quantityProblem(def.make(c));
      return def.figure ? { ...problem, figure: def.figure(c) } : problem;
    },
  };
}

// Distance when the velocity changes sign

/** ReverseCase is a velocity a(t − t1)(t − t2) m/s watched from t = 0 to T s, written as at² − bt + c. */
interface ReverseCase {
  readonly a: number;
  readonly t1: number;
  readonly t2: number;
  readonly T: number;
}

const reverseCases: readonly ReverseCase[] = [
  { a: 1, t1: 1, t2: 3, T: 4 },
  { a: 2, t1: 1, t2: 4, T: 5 },
  { a: 3, t1: 1, t2: 2, T: 3 },
  { a: 1, t1: 2, t2: 5, T: 6 },
  { a: 0.5, t1: 2, t2: 6, T: 8 },
  { a: 2, t1: 0.5, t2: 3, T: 4 },
  { a: 1, t1: 1, t2: 5, T: 6 },
  { a: 3, t1: 2, t2: 4, T: 5 },
  { a: 2, t1: 1, t2: 3, T: 5 },
  { a: 1.5, t1: 2, t2: 4, T: 6 },
  { a: 4, t1: 1, t2: 2, T: 3 },
  { a: 0.5, t1: 3, t2: 6, T: 7 },
];

/** reverseMotion works out the coefficients, positions and distances of a ReverseCase. */
const reverseMotion = (c: ReverseCase) => {
  const b = c.a * (c.t1 + c.t2);
  const k = c.a * c.t1 * c.t2;
  const x = (s: number) => (c.a * s ** 3) / 3 - (b * s ** 2) / 2 + k * s;
  const [x1, x2, xT] = [x(c.t1), x(c.t2), x(c.T)];
  const legs = [Math.abs(x1), Math.abs(x2 - x1), Math.abs(xT - x2)] as const;
  return { b, k, x1, x2, xT, legs, distance: legs[0] + legs[1] + legs[2] };
};

const reverseText = (c: ReverseCase) => {
  const { b, k } = reverseMotion(c);
  const v = `v = ${coef(c.a)}t^2 - ${sh(b)}t + ${sh(k)}`;
  return t(
    `A body moves along a straight line from the origin with velocity $${v}$, where $t$ is in seconds and $v$ in metres per second.`,
    `物体从原点出发沿直线运动，速度为 $${v}$，其中 $t$ 的单位是秒，$v$ 的单位是米每秒。`,
  );
};

const reverseIdea = t(
  `The integral of the velocity gives the **displacement**: forward motion counts positive and backward motion negative, so they cancel. The **distance** travelled is the integral of the speed $|v|$. To find it, solve $v = 0$ for the times the body turns round, integrate $v$ over each interval between them, and add the sizes of the pieces:
$$d = \\int_0^T |v|\\,dt = \\sum \\left| \\int_{t_i}^{t_{i+1}} v\\,dt \\right|.$$`,
  `速度的积分给出**位移**：向前的运动记为正，向后的运动记为负，二者会相互抵消。走过的**路程**是速率 $|v|$ 的积分。求路程时，先解 $v = 0$ 求出物体掉头的时刻，在相邻时刻之间分段积分 $v$，再把各段的大小相加：
$$d = \\int_0^T |v|\\,dt = \\sum \\left| \\int_{t_i}^{t_{i+1}} v\\,dt \\right|$$`,
);

const reverseDistance = quantityKP({
  id: "distance-travelled-when-velocity-reverses",
  title: t("The distance travelled when the velocity reverses", "速度反向时走过的路程"),
  explanation: t(
    `${reverseIdea.en}
A body whose velocity is a quadratic in $t$ can go forward, back, and forward again; each leg adds to the distance.

> **Watch out.** Integrating $v$ straight from $0$ to $T$ gives the displacement, which is smaller than the distance whenever the body turns round. Split the integral at every zero of $v$ where it changes sign.`,
    `${reverseIdea["zh-CN"]}
速度是 $t$ 的二次函数时，物体可能先前进、再后退、又前进；每一段都要计入路程。

> **注意。** 把 $v$ 直接从 $0$ 积到 $T$ 得到的是位移；只要物体掉过头，位移就小于路程。要在 $v$ 每个变号的零点处把积分分开。`,
  ),
  cases: reverseCases,
  make(c) {
    const m = reverseMotion(c);
    return {
      prompt: ask(
        `${reverseText(c).en} How far does it travel in total between $t = 0$ and $t = ${c.T}\\ \\mathrm{s}$?`,
        `${reverseText(c)["zh-CN"]}从 $t = 0$ 到 $t = ${c.T}\\ \\mathrm{s}$，它一共走过多少路程？`,
      ),
      answer: fq(m.distance),
      unit: "m",
      mistakes: [
        {
          value: fq(Math.abs(m.xT)),
          why: t("That is the displacement; the backward leg must be added, not subtracted.", "那是位移；后退的一段要加上，而不是减去。"),
        },
        {
          value: fq(m.legs[0] + m.legs[2]),
          why: t(
            "The backward leg between the two turning points also counts towards the distance.",
            "两个掉头时刻之间后退的一段也要计入路程。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$v = ${coef(c.a)}(t - ${c.t1})(t - ${c.t2})$, so the body turns round at $t = ${c.t1}\\ \\mathrm{s}$ and $t = ${c.t2}\\ \\mathrm{s}$. Integrating, $x = \\frac{${c.a}}{3}t^3 - \\frac{${sh(m.b)}}{2}t^2 + ${sh(m.k)}t$, which gives $x(${c.t1}) = ${sh(m.x1)}\\ \\mathrm{m}$, $x(${c.t2}) = ${sh(m.x2)}\\ \\mathrm{m}$ and $x(${c.T}) = ${sh(m.xT)}\\ \\mathrm{m}$.\n\nThe three legs are $${sh(m.legs[0])}$, $${sh(m.legs[1])}$ and $${sh(m.legs[2])}\\ \\mathrm{m}$, so $d \\approx ${qty(fq(m.distance), "m")}$.`,
          `$v = ${coef(c.a)}(t - ${c.t1})(t - ${c.t2})$，所以物体在 $t = ${c.t1}\\ \\mathrm{s}$ 和 $t = ${c.t2}\\ \\mathrm{s}$ 时掉头。积分得 $x = \\frac{${c.a}}{3}t^3 - \\frac{${sh(m.b)}}{2}t^2 + ${sh(m.k)}t$，于是 $x(${c.t1}) = ${sh(m.x1)}\\ \\mathrm{m}$，$x(${c.t2}) = ${sh(m.x2)}\\ \\mathrm{m}$，$x(${c.T}) = ${sh(m.xT)}\\ \\mathrm{m}$。\n\n三段路程分别为 $${sh(m.legs[0])}$、$${sh(m.legs[1])}$ 和 $${sh(m.legs[2])}\\ \\mathrm{m}$，所以 $d \\approx ${qty(fq(m.distance), "m")}$。`,
        ),
        t(
          `The distance exceeds the displacement of $${sh(m.xT)}\\ \\mathrm{m}$ by twice the backward leg, $2 \\times ${sh(m.legs[1])}$. ✓`,
          `路程比位移 $${sh(m.xT)}\\ \\mathrm{m}$ 多出两倍的后退段 $2 \\times ${sh(m.legs[1])}$。✓`,
        ),
      ),
    };
  },
});

const reverseSpeed = quantityKP({
  id: "average-speed-when-velocity-reverses",
  title: t("Average speed over an interval with a reversal", "含掉头过程的平均速率"),
  explanation: t(
    `${reverseIdea.en}
The **average speed** is the distance divided by the time, $\\bar{s} = \\frac{d}{T}$, while the average velocity is the displacement divided by the time. When the body turns round they differ.

> **Watch out.** Averaging the speeds at the start and the end means nothing when the velocity is not linear in $t$. Find the distance by integration first, then divide by the whole time.`,
    `${reverseIdea["zh-CN"]}
**平均速率**等于路程除以时间，$\\bar{s} = \\frac{d}{T}$；平均速度等于位移除以时间。物体掉过头时二者不同。

> **注意。** 速度不是 $t$ 的线性函数时，把起点和终点的速率取平均没有意义。先用积分求出路程，再除以全部时间。`,
  ),
  cases: reverseCases,
  make(c) {
    const m = reverseMotion(c);
    const s = m.distance / c.T;
    return {
      prompt: ask(
        `${reverseText(c).en} What is its average speed between $t = 0$ and $t = ${c.T}\\ \\mathrm{s}$?`,
        `${reverseText(c)["zh-CN"]}从 $t = 0$ 到 $t = ${c.T}\\ \\mathrm{s}$，它的平均速率是多少？`,
      ),
      answer: fq(s),
      unit: "m/s",
      mistakes: [
        {
          value: fq(Math.abs(m.xT) / c.T),
          why: t("That is the size of the average velocity; average speed uses the distance.", "那是平均速度的大小；平均速率要用路程。"),
        },
        {
          value: fq(m.distance),
          why: t("Divide the distance by the time taken.", "要用路程除以所用时间。"),
        },
      ],
      solution: withCheck(
        t(
          `The body turns round at $t = ${c.t1}\\ \\mathrm{s}$ and $t = ${c.t2}\\ \\mathrm{s}$. With $x = \\frac{${c.a}}{3}t^3 - \\frac{${sh(m.b)}}{2}t^2 + ${sh(m.k)}t$ the legs are $${sh(m.legs[0])}$, $${sh(m.legs[1])}$ and $${sh(m.legs[2])}\\ \\mathrm{m}$, so $d = ${sh(m.distance)}\\ \\mathrm{m}$.\n\n$\\bar{s} = \\frac{${sh(m.distance)}}{${c.T}} \\approx ${qty(fq(s), "m/s")}$.`,
          `物体在 $t = ${c.t1}\\ \\mathrm{s}$ 和 $t = ${c.t2}\\ \\mathrm{s}$ 时掉头。由 $x = \\frac{${c.a}}{3}t^3 - \\frac{${sh(m.b)}}{2}t^2 + ${sh(m.k)}t$，三段路程为 $${sh(m.legs[0])}$、$${sh(m.legs[1])}$ 和 $${sh(m.legs[2])}\\ \\mathrm{m}$，所以 $d = ${sh(m.distance)}\\ \\mathrm{m}$。\n\n$\\bar{s} = \\frac{${sh(m.distance)}}{${c.T}} \\approx ${qty(fq(s), "m/s")}$。`,
        ),
        t(
          `The average velocity is only $\\frac{${sh(m.xT)}}{${c.T}} = ${sh(m.xT / c.T)}\\ \\mathrm{m/s}$, smaller than the average speed, as it must be after a reversal. ✓`,
          `平均速度只有 $\\frac{${sh(m.xT)}}{${c.T}} = ${sh(m.xT / c.T)}\\ \\mathrm{m/s}$，比平均速率小，掉过头之后理应如此。✓`,
        ),
      ),
    };
  },
});

const reverseBack = quantityKP({
  id: "distance-travelled-backwards-between-turning-points",
  title: t("How far a body goes back between its turning points", "物体在两次掉头之间后退的距离"),
  explanation: t(
    `${reverseIdea.en}
For $v = a(t - t_1)(t - t_2)$ with $a > 0$, the velocity is negative between $t_1$ and $t_2$, and the body goes back a distance
$$\\left|\\int_{t_1}^{t_2} a(t - t_1)(t - t_2)\\,dt\\right| = \\frac{a(t_2 - t_1)^3}{6}.$$

> **Watch out.** Factorise $v$ to find the turning points first; the backward leg starts at the first zero, not at $t = 0$. The slowest backward speed times the interval overestimates the distance, since the speed is less than that most of the way.`,
    `${reverseIdea["zh-CN"]}
对 $v = a(t - t_1)(t - t_2)$（$a > 0$），在 $t_1$ 与 $t_2$ 之间速度为负，物体后退的距离为
$$\\left|\\int_{t_1}^{t_2} a(t - t_1)(t - t_2)\\,dt\\right| = \\frac{a(t_2 - t_1)^3}{6}$$

> **注意。** 先把 $v$ 因式分解求出掉头时刻；后退段从第一个零点开始，不是从 $t = 0$ 开始。用后退时的最大速率乘以这段时间会高估距离，因为大部分时间里速率都比它小。`,
  ),
  cases: reverseCases,
  make(c) {
    const m = reverseMotion(c);
    const dt = c.t2 - c.t1;
    const back = (c.a * dt ** 3) / 6;
    return {
      prompt: ask(
        `${reverseText(c).en} How far does it move backwards between the two times it turns round?`,
        `${reverseText(c)["zh-CN"]}在两次掉头之间，它后退了多远？`,
      ),
      answer: fq(back),
      unit: "m",
      mistakes: [
        {
          value: fq((c.a * dt ** 3) / 4),
          why: t(
            "That multiplies the greatest backward speed by the time; the speed is smaller for most of the leg.",
            "那是用后退时的最大速率乘以时间；这一段大部分时间速率都更小。",
          ),
        },
        {
          value: fq(Math.abs(m.x2)),
          why: t("That is the position at the second turning point, measured from the start.", "那是第二次掉头时相对起点的位置。"),
        },
      ],
      solution: withCheck(
        t(
          `Factorising, $v = ${coef(c.a)}(t - ${c.t1})(t - ${c.t2})$, which is negative between $t = ${c.t1}\\ \\mathrm{s}$ and $t = ${c.t2}\\ \\mathrm{s}$.\n\nThe backward distance is $\\frac{a(t_2 - t_1)^3}{6} = \\frac{${c.a} \\times ${dt}^3}{6} \\approx ${qty(fq(back), "m")}$.`,
          `因式分解得 $v = ${coef(c.a)}(t - ${c.t1})(t - ${c.t2})$，在 $t = ${c.t1}\\ \\mathrm{s}$ 与 $t = ${c.t2}\\ \\mathrm{s}$ 之间为负。\n\n后退的距离为 $\\frac{a(t_2 - t_1)^3}{6} = \\frac{${c.a} \\times ${dt}^3}{6} \\approx ${qty(fq(back), "m")}$。`,
        ),
        t(
          `From the integral of $v$: $x(${c.t1}) - x(${c.t2}) = ${sh(m.x1)} - (${sh(m.x2)}) = ${sh(m.x1 - m.x2)}\\ \\mathrm{m}$. ✓`,
          `由 $v$ 的积分：$x(${c.t1}) - x(${c.t2}) = ${sh(m.x1)} - (${sh(m.x2)}) = ${sh(m.x1 - m.x2)}\\ \\mathrm{m}$。✓`,
        ),
      ),
    };
  },
});

/** distanceWhenVelocityChangesSign is the topic of integrating the speed rather than the velocity when a body turns round. */
export const distanceWhenVelocityChangesSign: TopicDef = {
  id: "distance-when-velocity-changes-sign",
  title: t("Distance When the Velocity Changes Sign", "速度变号时的路程"),
  summary: t(
    "Split the integral of a velocity at the times a body turns round: the total distance, the average speed, and how far it goes back.",
    "在物体掉头的时刻把速度的积分分段：总路程、平均速率，以及后退的距离。",
  ),
  strand: "mechanics",
  prerequisites: ["calculus-kinematics"],
  encompasses: [],
  intro: t(
    "A ball thrown up and caught again has zero displacement but has travelled twice the height. Integrating a velocity gives where a body ends up, not how far it went. When the velocity changes sign, the integral has to be cut at each turning point and the pieces added as sizes.",
    "把球竖直上抛再接住，位移为零，走过的路程却是高度的两倍。对速度积分得到的是物体最后在哪里，而不是它走了多远。速度变号时，要在每个掉头时刻把积分切开，再把各段的大小相加。",
  ),
  knowledgePoints: [reverseDistance, reverseSpeed, reverseBack],
};

// Projectiles on an incline

/** inclineFigure draws a slope rising at α from the launch point and a launch velocity u at θ above the horizontal, to scale. */
const inclineFigure = (alpha: number, theta: number) => {
  const [x0, y0] = [40, 190];
  const L = 250;
  const xs = x0 + L * Math.cos(deg(alpha));
  const ys = y0 - L * Math.sin(deg(alpha));
  const body = [
    ground(x0 - 20, 300, y0),
    `<path class="accent" d="M${x0} ${y0} L${r2(xs)} ${r2(ys)} L${r2(xs)} ${y0} Z" fill="currentColor" fill-opacity="0.12"/>`,
    arrow(x0, y0, x0 + 95 * Math.cos(deg(theta)), y0 - 95 * Math.sin(deg(theta))),
    label(x0 + 102 * Math.cos(deg(theta)) + 4, y0 - 102 * Math.sin(deg(theta)), "u", "start"),
    arc(x0, y0, 70, 0, alpha),
    label(x0 + 78 * Math.cos(deg(alpha / 2)) + 2, y0 - 78 * Math.sin(deg(alpha / 2)) + 5, "α", "start"),
    arc(x0, y0, 40, 0, theta),
    label(x0 + 48 * Math.cos(deg(theta / 2)), y0 - 48 * Math.sin(deg(theta / 2)) - 2, "θ", "start"),
    `<circle cx="${x0}" cy="${y0}" r="3" fill="currentColor"/>`,
  ].join("");
  return fig(
    svg(310, 205, body),
    "A slope rises at angle α from the launch point at its foot. The ball is launched with speed u at angle θ above the horizontal, steeper than the slope.",
    "斜面从坡底的抛出点以倾角 α 升起。小球以速度 u 抛出，方向与水平面成 θ 角，比斜面更陡。",
  );
};

/** InclineCase is a launch at u m/s, θ° above the horizontal, from the foot of a slope rising at α°. */
interface InclineCase {
  readonly u: number;
  readonly alpha: number;
  readonly theta: number;
}

const inclineCases: readonly InclineCase[] = [
  { u: 20, alpha: 30, theta: 60 },
  { u: 15, alpha: 20, theta: 50 },
  { u: 25, alpha: 15, theta: 45 },
  { u: 12, alpha: 25, theta: 55 },
  { u: 30, alpha: 10, theta: 40 },
  { u: 18, alpha: 35, theta: 70 },
  { u: 22, alpha: 20, theta: 60 },
  { u: 16, alpha: 30, theta: 50 },
  { u: 28, alpha: 25, theta: 65 },
  { u: 10, alpha: 15, theta: 60 },
  { u: 24, alpha: 40, theta: 75 },
  { u: 14, alpha: 10, theta: 55 },
];

const inclineText = (c: InclineCase) =>
  t(
    `A ball is launched at $${c.u}\\ \\mathrm{m/s}$, $${c.theta}^\\circ$ above the horizontal, from the foot of a slope that rises at $${c.alpha}^\\circ$, and lands on the slope.`,
    `小球从倾角为 $${c.alpha}^\\circ$ 的斜面底端抛出，速度为 $${c.u}\\ \\mathrm{m/s}$，方向与水平面成 $${c.theta}^\\circ$ 角，最后落在斜面上。`,
  );

const inclineIdea = t(
  `Tilt the axes to lie along and across the slope. Gravity then has components $g\\sin\\alpha$ down the slope and $g\\cos\\alpha$ into it, and the launch velocity makes an angle $\\theta - \\alpha$ with the slope. Across the slope the motion is like a throw straight up under $g\\cos\\alpha$, so the ball returns to the slope after
$$T = \\frac{2u\\sin(\\theta - \\alpha)}{g\\cos\\alpha}.$$`,
  `把坐标轴转到沿斜面和垂直斜面的方向。重力沿斜面向下的分量是 $g\\sin\\alpha$，垂直斜面向里的分量是 $g\\cos\\alpha$，抛出速度与斜面成 $\\theta - \\alpha$ 角。垂直斜面方向的运动就像在 $g\\cos\\alpha$ 作用下竖直上抛，所以小球经过
$$T = \\frac{2u\\sin(\\theta - \\alpha)}{g\\cos\\alpha}$$
回到斜面上。`,
);

const inclineTime = quantityKP({
  id: "time-of-flight-onto-an-incline",
  title: t("Time of flight onto a slope", "落到斜面上的飞行时间"),
  explanation: t(
    `${inclineIdea.en}
The same time follows in level axes: the ball lands where $y = x\\tan\\alpha$.

> **Watch out.** Across the slope the acceleration is $g\\cos\\alpha$, not $g$, and the launch angle that matters is the angle to the slope, $\\theta - \\alpha$. The level-ground time $\\frac{2u\\sin\\theta}{g}$ is too long, since the slope rises to meet the ball.`,
    `${inclineIdea["zh-CN"]}
用水平、竖直坐标也能得到同样的时间：小球落在 $y = x\\tan\\alpha$ 处。

> **注意。** 垂直斜面方向的加速度是 $g\\cos\\alpha$，不是 $g$；起作用的抛射角是与斜面的夹角 $\\theta - \\alpha$。水平地面上的飞行时间 $\\frac{2u\\sin\\theta}{g}$ 太长，因为斜面会升起来迎上小球。`,
  ),
  cases: inclineCases,
  figure: (c) => inclineFigure(c.alpha, c.theta),
  make(c) {
    const T = (2 * c.u * Math.sin(deg(c.theta - c.alpha))) / (g * Math.cos(deg(c.alpha)));
    return {
      prompt: ask(`${inclineText(c).en} How long is it in the air?`, `${inclineText(c)["zh-CN"]}它在空中飞行多长时间？`, takeG),
      answer: fq(T),
      unit: "s",
      mistakes: [
        {
          value: fq((2 * c.u * Math.sin(deg(c.theta))) / g),
          why: t("That is the time on level ground; the slope rises to meet the ball.", "那是落在水平地面上的时间；斜面会升起来迎上小球。"),
        },
        {
          value: fq((2 * c.u * Math.sin(deg(c.theta - c.alpha))) / g),
          why: t("Across the slope the acceleration is $g\\cos\\alpha$, not $g$.", "垂直斜面方向的加速度是 $g\\cos\\alpha$，不是 $g$。"),
        },
      ],
      solution: withCheck(
        t(
          `The launch makes $${c.theta} - ${c.alpha} = ${c.theta - c.alpha}^\\circ$ with the slope, and the acceleration across the slope is $g\\cos ${c.alpha}^\\circ = ${sh(g * Math.cos(deg(c.alpha)))}\\ \\mathrm{m/s^2}$.\n\n$T = \\frac{2 \\times ${c.u} \\sin ${c.theta - c.alpha}^\\circ}{${sh(g * Math.cos(deg(c.alpha)))}} \\approx ${qty(fq(T), "s")}$.`,
          `抛出方向与斜面成 $${c.theta} - ${c.alpha} = ${c.theta - c.alpha}^\\circ$ 角，垂直斜面方向的加速度为 $g\\cos ${c.alpha}^\\circ = ${sh(g * Math.cos(deg(c.alpha)))}\\ \\mathrm{m/s^2}$。\n\n$T = \\frac{2 \\times ${c.u} \\sin ${c.theta - c.alpha}^\\circ}{${sh(g * Math.cos(deg(c.alpha)))}} \\approx ${qty(fq(T), "s")}$。`,
        ),
        t(
          `In level axes, at this time $x = ${sh(c.u * Math.cos(deg(c.theta)) * T)}\\ \\mathrm{m}$ and $y = ${sh(c.u * Math.sin(deg(c.theta)) * T - (g * T * T) / 2)}\\ \\mathrm{m}$, and $\\frac{y}{x} = ${sh(Math.tan(deg(c.alpha)))} = \\tan ${c.alpha}^\\circ$: the ball is on the slope. ✓`,
          `用水平、竖直坐标，此时 $x = ${sh(c.u * Math.cos(deg(c.theta)) * T)}\\ \\mathrm{m}$，$y = ${sh(c.u * Math.sin(deg(c.theta)) * T - (g * T * T) / 2)}\\ \\mathrm{m}$，$\\frac{y}{x} = ${sh(Math.tan(deg(c.alpha)))} = \\tan ${c.alpha}^\\circ$：小球正在斜面上。✓`,
        ),
      ),
    };
  },
});

const inclineRange = quantityKP({
  id: "distance-up-an-incline",
  title: t("How far up a slope a projectile lands", "抛体落在斜面上多远处"),
  explanation: t(
    `${inclineIdea.en}
In the time $T$ the ball moves $x = uT\\cos\\theta$ horizontally, and the distance along the slope is
$$s = \\frac{x}{\\cos\\alpha} = \\frac{2u^2\\sin(\\theta - \\alpha)\\cos\\theta}{g\\cos^2\\alpha}.$$

> **Watch out.** The horizontal distance is not the distance along the slope: divide it by $\\cos\\alpha$. And the level-ground range $\\frac{u^2\\sin 2\\theta}{g}$ does not apply, since the ball lands higher and sooner.`,
    `${inclineIdea["zh-CN"]}
在时间 $T$ 内，小球水平移动 $x = uT\\cos\\theta$，沿斜面的距离为
$$s = \\frac{x}{\\cos\\alpha} = \\frac{2u^2\\sin(\\theta - \\alpha)\\cos\\theta}{g\\cos^2\\alpha}$$

> **注意。** 水平距离不是沿斜面的距离：要除以 $\\cos\\alpha$。水平地面上的射程 $\\frac{u^2\\sin 2\\theta}{g}$ 也不适用，因为小球落得更高、更早。`,
  ),
  cases: inclineCases,
  figure: (c) => inclineFigure(c.alpha, c.theta),
  make(c) {
    const T = (2 * c.u * Math.sin(deg(c.theta - c.alpha))) / (g * Math.cos(deg(c.alpha)));
    const x = c.u * Math.cos(deg(c.theta)) * T;
    const s = x / Math.cos(deg(c.alpha));
    return {
      prompt: ask(
        `${inclineText(c).en} How far up the slope, measured along it, does it land?`,
        `${inclineText(c)["zh-CN"]}沿斜面量，它落在离抛出点多远处？`,
        takeG,
      ),
      answer: fq(s),
      unit: "m",
      mistakes: [
        {
          value: fq(x),
          why: t(
            "That is the horizontal distance; divide by $\\cos\\alpha$ for the distance along the slope.",
            "那是水平距离；沿斜面的距离要除以 $\\cos\\alpha$。",
          ),
        },
        {
          value: fq((c.u ** 2 * Math.sin(deg(2 * c.theta))) / g),
          why: t("That is the range on level ground.", "那是在水平地面上的射程。"),
        },
      ],
      solution: withCheck(
        t(
          `Across the slope: $T = \\frac{2 \\times ${c.u} \\sin ${c.theta - c.alpha}^\\circ}{g\\cos ${c.alpha}^\\circ} = ${sh(T)}\\ \\mathrm{s}$. Horizontally the ball moves $x = ${c.u}\\cos ${c.theta}^\\circ \\times ${sh(T)} = ${sh(x)}\\ \\mathrm{m}$.\n\nAlong the slope, $s = \\frac{${sh(x)}}{\\cos ${c.alpha}^\\circ} \\approx ${qty(fq(s), "m")}$.`,
          `垂直斜面方向：$T = \\frac{2 \\times ${c.u} \\sin ${c.theta - c.alpha}^\\circ}{g\\cos ${c.alpha}^\\circ} = ${sh(T)}\\ \\mathrm{s}$。水平方向移动 $x = ${c.u}\\cos ${c.theta}^\\circ \\times ${sh(T)} = ${sh(x)}\\ \\mathrm{m}$。\n\n沿斜面的距离 $s = \\frac{${sh(x)}}{\\cos ${c.alpha}^\\circ} \\approx ${qty(fq(s), "m")}$。`,
        ),
        t(
          `The landing height is $s\\sin ${c.alpha}^\\circ = ${sh(s * Math.sin(deg(c.alpha)))}\\ \\mathrm{m}$, the same as $uT\\sin\\theta - \\frac{1}{2}gT^2 = ${sh(c.u * Math.sin(deg(c.theta)) * T - (g * T * T) / 2)}\\ \\mathrm{m}$. ✓`,
          `落点高度为 $s\\sin ${c.alpha}^\\circ = ${sh(s * Math.sin(deg(c.alpha)))}\\ \\mathrm{m}$，与 $uT\\sin\\theta - \\frac{1}{2}gT^2 = ${sh(c.u * Math.sin(deg(c.theta)) * T - (g * T * T) / 2)}\\ \\mathrm{m}$ 相同。✓`,
        ),
      ),
    };
  },
});

const inclineBest = quantityKP({
  id: "longest-range-up-an-incline",
  title: t("The longest range up a slope", "沿斜面向上的最大射程"),
  explanation: t(
    `${inclineIdea.en}
Using $2\\sin(\\theta - \\alpha)\\cos\\theta = \\sin(2\\theta - \\alpha) - \\sin\\alpha$, the range along the slope is
$$s = \\frac{u^2[\\sin(2\\theta - \\alpha) - \\sin\\alpha]}{g\\cos^2\\alpha},$$
greatest when $2\\theta - \\alpha = 90^\\circ$, that is $\\theta = 45^\\circ + \\frac{\\alpha}{2}$: aim halfway between the slope and the vertical. Then
$$s_{\\max} = \\frac{u^2(1 - \\sin\\alpha)}{g\\cos^2\\alpha} = \\frac{u^2}{g(1 + \\sin\\alpha)}.$$

> **Watch out.** The best angle up a slope is not $45^\\circ$, and the greatest range is less than the level $\\frac{u^2}{g}$. Down a slope the sign of $\\alpha$ flips and the range is longer, $\\frac{u^2}{g(1 - \\sin\\alpha)}$.`,
    `${inclineIdea["zh-CN"]}
利用 $2\\sin(\\theta - \\alpha)\\cos\\theta = \\sin(2\\theta - \\alpha) - \\sin\\alpha$，沿斜面的射程为
$$s = \\frac{u^2[\\sin(2\\theta - \\alpha) - \\sin\\alpha]}{g\\cos^2\\alpha}$$
当 $2\\theta - \\alpha = 90^\\circ$，即 $\\theta = 45^\\circ + \\frac{\\alpha}{2}$ 时最大：瞄准斜面与竖直方向的正中间。此时
$$s_{\\max} = \\frac{u^2(1 - \\sin\\alpha)}{g\\cos^2\\alpha} = \\frac{u^2}{g(1 + \\sin\\alpha)}$$

> **注意。** 沿斜面向上抛时，最佳角度不是 $45^\\circ$，最大射程也小于水平地面上的 $\\frac{u^2}{g}$。沿斜面向下抛时 $\\alpha$ 变号，射程更长，为 $\\frac{u^2}{g(1 - \\sin\\alpha)}$。`,
  ),
  cases: inclineCases,
  make(c) {
    const s = c.u ** 2 / (g * (1 + Math.sin(deg(c.alpha))));
    const best = 45 + c.alpha / 2;
    const s45 = (2 * c.u ** 2 * Math.sin(deg(45 - c.alpha)) * Math.cos(deg(45))) / (g * Math.cos(deg(c.alpha)) ** 2);
    return {
      prompt: ask(
        `A ball can be launched at $${c.u}\\ \\mathrm{m/s}$ in any direction from the foot of a slope that rises at $${c.alpha}^\\circ$. What is the greatest distance up the slope, measured along it, at which it can land?`,
        `小球能以 $${c.u}\\ \\mathrm{m/s}$ 的速度从倾角为 $${c.alpha}^\\circ$ 的斜面底端向任意方向抛出。沿斜面量，它最远能落在离抛出点多远处？`,
        takeG,
      ),
      answer: fq(s),
      unit: "m",
      mistakes: [
        {
          value: fq(s45),
          why: t(
            "$45^\\circ$ is best only on level ground; up a slope aim at $45^\\circ + \\frac{\\alpha}{2}$.",
            "$45^\\circ$ 只在水平地面上最佳；沿斜面向上应瞄准 $45^\\circ + \\frac{\\alpha}{2}$。",
          ),
        },
        {
          value: fq(c.u ** 2 / (g * (1 - Math.sin(deg(c.alpha))))),
          why: t(
            "That is the greatest range down the slope; up it, the denominator is $1 + \\sin\\alpha$.",
            "那是沿斜面向下的最大射程；向上时分母是 $1 + \\sin\\alpha$。",
          ),
        },
        {
          value: fq(c.u ** 2 / g),
          why: t("That is the greatest range on level ground.", "那是水平地面上的最大射程。"),
        },
      ],
      solution: withCheck(
        t(
          `The best launch is at $\\theta = 45^\\circ + \\frac{${c.alpha}^\\circ}{2} = ${best}^\\circ$ above the horizontal.\n\n$s_{\\max} = \\frac{u^2}{g(1 + \\sin\\alpha)} = \\frac{${c.u}^2}{9.8(1 + \\sin ${c.alpha}^\\circ)} \\approx ${qty(fq(s), "m")}$.`,
          `最佳抛射角为与水平面成 $\\theta = 45^\\circ + \\frac{${c.alpha}^\\circ}{2} = ${best}^\\circ$。\n\n$s_{\\max} = \\frac{u^2}{g(1 + \\sin\\alpha)} = \\frac{${c.u}^2}{9.8(1 + \\sin ${c.alpha}^\\circ)} \\approx ${qty(fq(s), "m")}$。`,
        ),
        t(
          `At $${best}^\\circ$ the general formula gives $\\frac{2u^2\\sin ${r2(best - c.alpha)}^\\circ\\cos ${best}^\\circ}{g\\cos^2 ${c.alpha}^\\circ} = ${sh(s)}\\ \\mathrm{m}$, and at $45^\\circ$ only $${sh(s45)}\\ \\mathrm{m}$. ✓`,
          `在 $${best}^\\circ$ 时一般公式给出 $\\frac{2u^2\\sin ${r2(best - c.alpha)}^\\circ\\cos ${best}^\\circ}{g\\cos^2 ${c.alpha}^\\circ} = ${sh(s)}\\ \\mathrm{m}$，而在 $45^\\circ$ 时只有 $${sh(s45)}\\ \\mathrm{m}$。✓`,
        ),
      ),
    };
  },
});

/** projectilesOnAnIncline is the topic of launching a projectile from the foot of a slope onto the slope. */
export const projectilesOnAnIncline: TopicDef = {
  id: "projectiles-on-an-incline",
  title: t("Projectiles on an Incline", "斜面上的抛体"),
  summary: t(
    "Resolve along and across a slope: the time a projectile takes to land on it, how far up it lands, and the launch angle for the longest range.",
    "沿斜面和垂直斜面分解：抛体落到斜面上的时间、落点沿斜面的距离，以及射程最远的抛射角。",
  ),
  strand: "mechanics",
  prerequisites: ["angled-launch", "forces-on-a-slope"],
  encompasses: [],
  intro: t(
    "A golfer on a hillside, a skier leaving a jump onto a sloping landing: projectiles often land on a slope, not on level ground. The slope rises to meet the ball, so it lands sooner and nearer. Tilting the axes to lie along the slope turns the problem into a throw straight up under a weaker gravity.",
    "山坡上的高尔夫球手、从跳台落到斜坡上的滑雪者：抛体常常落在斜面上，而不是水平地面上。斜面升起来迎上小球，所以它落得更早、更近。把坐标轴转到沿斜面的方向，问题就变成在较弱的重力下竖直上抛。",
  ),
  knowledgePoints: [inclineTime, inclineRange, inclineBest],
};

// Forces that vary with time

/** GrowCase is a force F = bt newtons pushing a body of m kg from rest on a smooth floor for T s. */
interface GrowCase {
  readonly b: number;
  readonly m: number;
  readonly T: number;
}

const growCases: readonly GrowCase[] = [
  { b: 2, m: 1, T: 3 },
  { b: 5, m: 2, T: 4 },
  { b: 3, m: 0.5, T: 2 },
  { b: 10, m: 4, T: 3 },
  { b: 6, m: 3, T: 5 },
  { b: 4, m: 2, T: 6 },
  { b: 1.5, m: 0.5, T: 4 },
  { b: 8, m: 5, T: 2 },
  { b: 12, m: 3, T: 2.5 },
  { b: 0.6, m: 0.2, T: 5 },
  { b: 9, m: 6, T: 4 },
  { b: 2.5, m: 2, T: 3 },
];

const varyIdea = t(
  `When the force depends on time, so does the acceleration, $a(t) = \\frac{F(t)}{m}$, and the equations of uniform acceleration no longer hold. Integrate instead, using the starting values to fix each constant:
$$v(t) = v_0 + \\int_0^t \\frac{F(t')}{m}\\,dt', \\qquad x(t) = x_0 + \\int_0^t v(t')\\,dt'.$$`,
  `力随时间变化时，加速度 $a(t) = \\frac{F(t)}{m}$ 也随时间变化，匀变速运动的公式不再成立。这时要积分，并用初始值确定每个积分常数：
$$v(t) = v_0 + \\int_0^t \\frac{F(t')}{m}\\,dt', \\qquad x(t) = x_0 + \\int_0^t v(t')\\,dt'$$`,
);

const growDistance = quantityKP({
  id: "distance-under-a-force-growing-with-time",
  title: t("Distance moved under a force that grows with time", "随时间增大的力作用下移动的距离"),
  explanation: t(
    `${varyIdea.en}
For $F = bt$ from rest, $v = \\frac{bt^2}{2m}$ and
$$x = \\frac{bt^3}{6m}.$$

> **Watch out.** Do not use $x = \\frac{1}{2}at^2$ with the final acceleration $\\frac{bT}{m}$: the acceleration was smaller earlier, so that overestimates the distance three times over. Integrate twice.`,
    `${varyIdea["zh-CN"]}
对从静止开始、$F = bt$ 的情形，$v = \\frac{bt^2}{2m}$，并且
$$x = \\frac{bt^3}{6m}$$

> **注意。** 不能把最后的加速度 $\\frac{bT}{m}$ 代入 $x = \\frac{1}{2}at^2$：之前的加速度更小，这样会把距离高估为三倍。要积分两次。`,
  ),
  cases: growCases,
  make(c) {
    const x = (c.b * c.T ** 3) / (6 * c.m);
    return {
      prompt: ask(
        `A horizontal force $F = ${c.b}t$ newtons, with $t$ in seconds, pushes a $${c.m}\\ \\mathrm{kg}$ block from rest along a smooth floor. How far does the block move in the first $${c.T}\\ \\mathrm{s}$?`,
        `水平力 $F = ${c.b}t$（单位为牛，$t$ 的单位为秒）推动 $${c.m}\\ \\mathrm{kg}$ 的木块从静止开始沿光滑地面运动。在最初的 $${c.T}\\ \\mathrm{s}$ 内木块移动多远？`,
      ),
      answer: fq(x),
      unit: "m",
      mistakes: [
        {
          value: fq((c.b * c.T ** 3) / (2 * c.m)),
          why: t(
            "That uses the final acceleration for the whole time; the acceleration grew from zero.",
            "那是在全程使用最后的加速度；加速度是从零开始增大的。",
          ),
        },
        {
          value: fq((c.b * c.T ** 2) / (2 * c.m)),
          why: t("That is the speed at the end; integrate once more for the distance.", "那是最后的速度；再积分一次才得到距离。"),
        },
      ],
      solution: withCheck(
        t(
          `$a = \\frac{${c.b}t}{${c.m}} = ${sh(c.b / c.m)}t$. Integrating from rest, $v = ${sh(c.b / (2 * c.m))}t^2$ and $x = ${sh(c.b / (6 * c.m))}t^3$.\n\nAt $t = ${c.T}\\ \\mathrm{s}$, $x = ${sh(c.b / (6 * c.m))} \\times ${c.T}^3 \\approx ${qty(fq(x), "m")}$.`,
          `$a = \\frac{${c.b}t}{${c.m}} = ${sh(c.b / c.m)}t$。从静止开始积分，$v = ${sh(c.b / (2 * c.m))}t^2$，$x = ${sh(c.b / (6 * c.m))}t^3$。\n\n当 $t = ${c.T}\\ \\mathrm{s}$ 时，$x = ${sh(c.b / (6 * c.m))} \\times ${c.T}^3 \\approx ${qty(fq(x), "m")}$。`,
        ),
        t(
          `The final speed is $${sh((c.b * c.T ** 2) / (2 * c.m))}\\ \\mathrm{m/s}$; the distance is a third of that speed times the time, less than half, as it must be when the body speeds up faster and faster. ✓`,
          `最后的速度为 $${sh((c.b * c.T ** 2) / (2 * c.m))}\\ \\mathrm{m/s}$；距离是这个速度乘时间的三分之一，比一半小：物体越加速越快时理应如此。✓`,
        ),
      ),
    };
  },
});

/** FadeCase is a force F0 e^(−t/τ) newtons pushing m kg from rest, asked about at time t s. */
interface FadeCase {
  readonly F0: number;
  readonly tau: number;
  readonly m: number;
  readonly t: number;
}

const fadeCases: readonly FadeCase[] = [
  { F0: 10, tau: 2, m: 2, t: 3 },
  { F0: 6, tau: 0.5, m: 1, t: 1 },
  { F0: 20, tau: 4, m: 5, t: 4 },
  { F0: 8, tau: 1, m: 2, t: 5 },
  { F0: 15, tau: 3, m: 3, t: 2 },
  { F0: 4, tau: 5, m: 0.5, t: 5 },
  { F0: 12, tau: 2, m: 4, t: 1 },
  { F0: 30, tau: 0.8, m: 6, t: 2 },
  { F0: 5, tau: 10, m: 2, t: 10 },
  { F0: 25, tau: 1.5, m: 5, t: 3 },
  { F0: 9, tau: 6, m: 3, t: 4 },
  { F0: 40, tau: 0.4, m: 8, t: 1 },
];

const fadeSpeed = quantityKP({
  id: "speed-under-a-force-that-dies-away",
  title: t("Speed under a force that dies away", "逐渐消失的力作用下的速度"),
  explanation: t(
    `${varyIdea.en}
For $F = F_0 e^{-t/\\tau}$ from rest,
$$v = \\frac{1}{m}\\int_0^t F_0 e^{-t'/\\tau}\\,dt' = \\frac{F_0\\tau}{m}\\left(1 - e^{-t/\\tau}\\right).$$
The speed climbs towards $\\frac{F_0\\tau}{m}$, the total impulse divided by the mass, but never quite reaches it.

> **Watch out.** $\\frac{F_0 t}{m}$ treats the force as if it stayed at its first value; it overestimates the speed and grows without limit. After a few time constants the speed has all but stopped growing.`,
    `${varyIdea["zh-CN"]}
对从静止开始、$F = F_0 e^{-t/\\tau}$ 的情形，
$$v = \\frac{1}{m}\\int_0^t F_0 e^{-t'/\\tau}\\,dt' = \\frac{F_0\\tau}{m}\\left(1 - e^{-t/\\tau}\\right)$$
速度向 $\\frac{F_0\\tau}{m}$（总冲量除以质量）逼近，但永远达不到。

> **注意。** $\\frac{F_0 t}{m}$ 把力当作一直保持初值，会高估速度，而且无限增大。经过几个时间常数后，速度几乎不再增加。`,
  ),
  cases: fadeCases,
  make(c) {
    const v = ((c.F0 * c.tau) / c.m) * (1 - Math.exp(-c.t / c.tau));
    return {
      prompt: ask(
        `A force $F = ${c.F0}e^{-t/${c.tau}}$ newtons, with $t$ in seconds, pushes a $${c.m}\\ \\mathrm{kg}$ body from rest along a smooth straight track. How fast is it moving at $t = ${c.t}\\ \\mathrm{s}$?`,
        `力 $F = ${c.F0}e^{-t/${c.tau}}$（单位为牛，$t$ 的单位为秒）推动 $${c.m}\\ \\mathrm{kg}$ 的物体从静止开始沿光滑直轨道运动。在 $t = ${c.t}\\ \\mathrm{s}$ 时它的速度是多少？`,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        {
          value: fq((c.F0 * c.t) / c.m),
          why: t("That keeps the force at its starting value; it dies away.", "那是让力一直保持初值；力是逐渐减小的。"),
        },
        {
          value: fq((c.F0 * c.tau) / c.m),
          why: t("That is the limit the speed approaches but never reaches.", "那是速度逼近却永远达不到的极限。"),
        },
      ],
      solution: withCheck(
        t(
          `The impulse up to time $t$ is $\\int_0^t ${c.F0}e^{-t'/${c.tau}}\\,dt' = ${sh(c.F0 * c.tau)}\\left(1 - e^{-t/${c.tau}}\\right)\\ \\mathrm{N \\cdot s}$.\n\nAt $t = ${c.t}\\ \\mathrm{s}$: $v = \\frac{${sh(c.F0 * c.tau)}(1 - e^{-${sh(c.t / c.tau)}})}{${c.m}} \\approx ${qty(fq(v), "m/s")}$.`,
          `到时刻 $t$ 为止的冲量为 $\\int_0^t ${c.F0}e^{-t'/${c.tau}}\\,dt' = ${sh(c.F0 * c.tau)}\\left(1 - e^{-t/${c.tau}}\\right)\\ \\mathrm{N \\cdot s}$。\n\n当 $t = ${c.t}\\ \\mathrm{s}$ 时：$v = \\frac{${sh(c.F0 * c.tau)}(1 - e^{-${sh(c.t / c.tau)}})}{${c.m}} \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `The speed is $${sh(1 - Math.exp(-c.t / c.tau))}$ of the limit $\\frac{F_0\\tau}{m} = ${sh((c.F0 * c.tau) / c.m)}\\ \\mathrm{m/s}$, and below $\\frac{F_0 t}{m}$, as a weakening force requires. ✓`,
          `速度是极限 $\\frac{F_0\\tau}{m} = ${sh((c.F0 * c.tau) / c.m)}\\ \\mathrm{m/s}$ 的 $${sh(1 - Math.exp(-c.t / c.tau))}$ 倍，并且小于 $\\frac{F_0 t}{m}$，这正是逐渐减弱的力应有的结果。✓`,
        ),
      ),
    };
  },
});

/** StickCase is a block of m kg on a rough floor pushed by F = bt newtons, with friction coefficients μs and μk, asked about at T s. */
interface StickCase {
  readonly m: number;
  readonly b: number;
  readonly mus: number;
  readonly muk: number;
  readonly T: number;
}

const stickCases: readonly StickCase[] = [
  { m: 2, b: 4, mus: 0.5, muk: 0.4, T: 5 },
  { m: 1, b: 3, mus: 0.6, muk: 0.5, T: 4 },
  { m: 5, b: 10, mus: 0.4, muk: 0.3, T: 3 },
  { m: 3, b: 6, mus: 0.3, muk: 0.2, T: 4 },
  { m: 0.5, b: 2, mus: 0.8, muk: 0.6, T: 3 },
  { m: 4, b: 5, mus: 0.25, muk: 0.2, T: 5 },
  { m: 10, b: 20, mus: 0.5, muk: 0.35, T: 4 },
  { m: 2, b: 8, mus: 0.7, muk: 0.5, T: 3 },
  { m: 6, b: 9, mus: 0.3, muk: 0.25, T: 6 },
  { m: 1.5, b: 5, mus: 0.45, muk: 0.3, T: 3 },
  { m: 8, b: 12, mus: 0.35, muk: 0.3, T: 5 },
  { m: 2.5, b: 4, mus: 0.2, muk: 0.15, T: 4 },
];

const stickSpeed = quantityKP({
  id: "speed-after-a-growing-force-overcomes-friction",
  title: t("Speed after a growing force overcomes friction", "增大的力克服摩擦后的速度"),
  explanation: t(
    `${varyIdea.en}
On a rough floor a force $F = bt$ does nothing at first: static friction matches it until it reaches $\\mu_s mg$, at
$$t_0 = \\frac{\\mu_s mg}{b}.$$
After that the block slides against kinetic friction $\\mu_k mg$, and
$$v(T) = \\frac{1}{m}\\int_{t_0}^{T} (bt - \\mu_k mg)\\,dt = \\frac{1}{m}\\left[\\frac{b(T^2 - t_0^2)}{2} - \\mu_k mg(T - t_0)\\right].$$

> **Watch out.** The block starts at $t_0$, not at $t = 0$, and it starts with $\\mu_s$ but slides with the smaller $\\mu_k$. Integrate only over the time it is moving.`,
    `${varyIdea["zh-CN"]}
在粗糙地面上，力 $F = bt$ 起初不起作用：静摩擦力与它相等，直到它达到 $\\mu_s mg$，即在
$$t_0 = \\frac{\\mu_s mg}{b}$$
时刻。此后木块在滑动摩擦力 $\\mu_k mg$ 作用下滑动，
$$v(T) = \\frac{1}{m}\\int_{t_0}^{T} (bt - \\mu_k mg)\\,dt = \\frac{1}{m}\\left[\\frac{b(T^2 - t_0^2)}{2} - \\mu_k mg(T - t_0)\\right]$$

> **注意。** 木块在 $t_0$ 才开始运动，不是在 $t = 0$；开始运动要克服 $\\mu_s$，滑动时则用较小的 $\\mu_k$。只在它运动的时间内积分。`,
  ),
  cases: stickCases,
  make(c) {
    const t0 = (c.mus * c.m * g) / c.b;
    const v = ((c.b * (c.T ** 2 - t0 ** 2)) / 2 - c.muk * c.m * g * (c.T - t0)) / c.m;
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ block rests on a floor with $\\mu_s = ${c.mus}$ and $\\mu_k = ${c.muk}$. From $t = 0$ a horizontal force $F = ${c.b}t$ newtons, with $t$ in seconds, pushes it. How fast is it moving at $t = ${c.T}\\ \\mathrm{s}$?`,
        `$${c.m}\\ \\mathrm{kg}$ 的木块静止在地面上，$\\mu_s = ${c.mus}$，$\\mu_k = ${c.muk}$。从 $t = 0$ 起，水平力 $F = ${c.b}t$（单位为牛，$t$ 的单位为秒）推它。在 $t = ${c.T}\\ \\mathrm{s}$ 时它的速度是多少？`,
        takeG,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        {
          value: fq(((c.b * (c.T ** 2 - t0 ** 2)) / 2 - c.mus * c.m * g * (c.T - t0)) / c.m),
          why: t("Once sliding, the friction is the kinetic $\\mu_k mg$.", "滑动后，摩擦力是滑动摩擦力 $\\mu_k mg$。"),
        },
        {
          value: fq((c.b * (c.T ** 2 - t0 ** 2)) / (2 * c.m)),
          why: t("Friction keeps acting while the block slides.", "木块滑动时摩擦力一直在起作用。"),
        },
      ],
      solution: withCheck(
        t(
          `The block starts to slide when $${c.b}t = ${c.mus} \\times ${c.m} \\times 9.8$, at $t_0 = ${sh(t0)}\\ \\mathrm{s}$. Then the kinetic friction is $${sh(c.muk * c.m * g)}\\ \\mathrm{N}$.\n\n$v = \\frac{1}{${c.m}}\\left[\\frac{${c.b}(${c.T}^2 - ${sh(t0)}^2)}{2} - ${sh(c.muk * c.m * g)}(${c.T} - ${sh(t0)})\\right] \\approx ${qty(fq(v), "m/s")}$.`,
          `当 $${c.b}t = ${c.mus} \\times ${c.m} \\times 9.8$，即 $t_0 = ${sh(t0)}\\ \\mathrm{s}$ 时木块开始滑动。此后滑动摩擦力为 $${sh(c.muk * c.m * g)}\\ \\mathrm{N}$。\n\n$v = \\frac{1}{${c.m}}\\left[\\frac{${c.b}(${c.T}^2 - ${sh(t0)}^2)}{2} - ${sh(c.muk * c.m * g)}(${c.T} - ${sh(t0)})\\right] \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `At $t_0$ the net force jumps from $0$ to $${sh(c.b * t0 - c.muk * c.m * g)}\\ \\mathrm{N}$ and grows from there, so the speed rises from zero after $t_0$ and is positive at $t = ${c.T}\\ \\mathrm{s}$. ✓`,
          `在 $t_0$ 时合力从 $0$ 跳到 $${sh(c.b * t0 - c.muk * c.m * g)}\\ \\mathrm{N}$，此后不断增大，所以速度在 $t_0$ 后从零开始增加，在 $t = ${c.T}\\ \\mathrm{s}$ 时为正。✓`,
        ),
      ),
    };
  },
});

/** forcesThatVaryWithTime is the topic of integrating Newton's second law when the force depends on time. */
export const forcesThatVaryWithTime: TopicDef = {
  id: "forces-that-vary-with-time",
  title: t("Forces That Vary with Time", "随时间变化的力"),
  summary: t(
    "Integrate Newton's second law for a force that depends on time: the distance under a growing force, the speed under a dying one, and the start of sliding against friction.",
    "对随时间变化的力积分牛顿第二定律：增大的力作用下的距离、逐渐消失的力作用下的速度，以及克服摩擦开始滑动的过程。",
  ),
  strand: "mechanics",
  prerequisites: ["friction", "calculus-kinematics"],
  encompasses: [],
  intro: t(
    "A rocket motor's thrust fades as it burns out; a tug's pull on a stuck barge rises until the barge breaks free. When the force changes with time, so does the acceleration, and the equations of uniform acceleration fail. Newton's second law still holds at each instant, and integrating it gives the speed and the position.",
    "火箭发动机燃尽时推力逐渐减小；拖船拉搁浅的驳船时拉力不断增大，直到驳船脱困。力随时间变化时加速度也随之变化，匀变速公式就失效了。但牛顿第二定律在每一瞬间仍然成立，对它积分就得到速度和位置。",
  ),
  knowledgePoints: [growDistance, fadeSpeed, stickSpeed],
};

// Movable pulleys

/** tablePulleyFigure draws a block m₁ on a smooth table pulled over a fixed pulley by a string that passes under a movable pulley carrying m₂ and is tied to a support. */
const tablePulleyFigure = () => {
  const body = [
    `<path d="M20 90 H185 M20 90 V200" stroke-width="2"/>`,
    `<rect class="accent" x="70" y="58" width="50" height="32"/>`,
    label(95, 79, "m₁"),
    `<circle cx="195" cy="90" r="10"/>`,
    `<path d="M185 90 L180 96" stroke-width="1"/>`,
    `<path d="M120 80 H195"/>`,
    `<path d="M205 90 V170 A15 15 0 0 0 235 170 V25"/>`,
    ceiling(215, 265, 25),
    `<circle cx="220" cy="170" r="15"/>`,
    `<circle cx="220" cy="170" r="2" fill="currentColor"/>`,
    `<path d="M220 170 V200"/>`,
    `<rect class="accent" x="203" y="200" width="34" height="30"/>`,
    label(220, 220, "m₂"),
  ].join("");
  return fig(
    svg(280, 245, body),
    "A block m₁ on a smooth table is tied to a string that runs over a fixed pulley at the edge, down and under a movable pulley, and up to a fixed support. A block m₂ hangs from the movable pulley.",
    "光滑桌面上的木块 m₁ 系着一根绳，绳绕过桌边的定滑轮向下，从动滑轮下方绕过，再向上系在固定支架上。动滑轮下挂着木块 m₂。",
  );
};

/** hangingPulleyFigure draws m₁ hanging from one side of a fixed pulley and a movable pulley carrying m₂ on the other, the string's end tied to the ceiling. */
const hangingPulleyFigure = () => {
  const body = [
    ceiling(60, 190, 20),
    `<path d="M100 20 V36" stroke-width="1"/>`,
    `<circle cx="100" cy="50" r="14"/>`,
    `<circle cx="100" cy="50" r="2" fill="currentColor"/>`,
    `<path d="M86 50 V160"/>`,
    `<rect class="accent" x="70" y="160" width="32" height="30"/>`,
    label(86, 180, "m₁"),
    `<path d="M114 50 V140 A16 16 0 0 0 146 140 V20"/>`,
    `<circle cx="130" cy="140" r="16"/>`,
    `<circle cx="130" cy="140" r="2" fill="currentColor"/>`,
    `<path d="M130 140 V185"/>`,
    `<rect class="accent" x="112" y="185" width="36" height="30"/>`,
    label(130, 205, "m₂"),
  ].join("");
  return fig(
    svg(220, 230, body),
    "A string over a fixed pulley has a block m₁ hanging from one end. The other side runs down, under a movable pulley and up to the ceiling. A block m₂ hangs from the movable pulley.",
    "一根绳绕过定滑轮，一端挂着木块 m₁；另一侧向下从动滑轮下方绕过，再向上系在天花板上。动滑轮下挂着木块 m₂。",
  );
};

/** PulleyCase is a pair of masses m1 and m2 in kilograms. */
interface PulleyCase {
  readonly m1: number;
  readonly m2: number;
}

const tableCases: readonly PulleyCase[] = [
  { m1: 2, m2: 3 },
  { m1: 1, m2: 4 },
  { m1: 3, m2: 2 },
  { m1: 5, m2: 5 },
  { m1: 0.5, m2: 1 },
  { m1: 4, m2: 7 },
  { m1: 2.5, m2: 1.5 },
  { m1: 1, m2: 3 },
  { m1: 6, m2: 5 },
  { m1: 1.5, m2: 3.5 },
  { m1: 3, m2: 8 },
  { m1: 0.8, m2: 2 },
];

const pulleyIdea = t(
  `A movable pulley hangs in a loop of string. If the string's free end moves a distance $x$, the loop on each side shortens by $\\frac{x}{2}$, so the pulley moves half as far, and its speed and acceleration are half those of the free end. Both sides of the loop pull up on it, so the pulley takes a force $2T$ from a string of tension $T$. Write Newton's second law for each body, add the constraint between the accelerations, and solve.`,
  `动滑轮挂在一段绳圈里。绳的自由端移动 $x$ 时，绳圈两侧各缩短 $\\frac{x}{2}$，所以动滑轮只移动一半，它的速度和加速度也是自由端的一半。绳圈两侧都向上拉它，所以张力为 $T$ 的绳给动滑轮的力是 $2T$。对每个物体写出牛顿第二定律，再加上加速度之间的约束关系，联立求解。`,
);

const tableMotion = (c: PulleyCase) => {
  const a2 = (c.m2 * g) / (c.m2 + 4 * c.m1);
  return { a2, a1: 2 * a2, T: 2 * c.m1 * a2 };
};

const tableText = (c: PulleyCase) =>
  t(
    `A $${c.m1}\\ \\mathrm{kg}$ block on a smooth table is tied to a light string that runs over a fixed pulley at the edge, down under a light movable pulley, and up to a fixed support. A $${c.m2}\\ \\mathrm{kg}$ block hangs from the movable pulley, and the system is released from rest.`,
    `光滑桌面上 $${c.m1}\\ \\mathrm{kg}$ 的木块系着一根轻绳，绳绕过桌边的定滑轮向下，从一个轻质动滑轮下方绕过，再向上系在固定支架上。动滑轮下挂着 $${c.m2}\\ \\mathrm{kg}$ 的木块，系统由静止释放。`,
  );

const tableLaw = (c: PulleyCase) =>
  t(
    `With $a_1 = 2a_2$: for the table block $T = ${c.m1} \\times 2a_2$; for the hanging block and pulley $${c.m2} \\times 9.8 - 2T = ${c.m2}a_2$. So $a_2 = \\frac{m_2 g}{m_2 + 4m_1} = \\frac{${sh(c.m2 * g)}}{${sh(c.m2 + 4 * c.m1)}}$.`,
    `由 $a_1 = 2a_2$：对桌上的木块 $T = ${c.m1} \\times 2a_2$；对悬挂的木块和动滑轮 $${c.m2} \\times 9.8 - 2T = ${c.m2}a_2$。所以 $a_2 = \\frac{m_2 g}{m_2 + 4m_1} = \\frac{${sh(c.m2 * g)}}{${sh(c.m2 + 4 * c.m1)}}$。`,
  );

const tableAccel = quantityKP({
  id: "acceleration-of-a-load-on-a-movable-pulley",
  title: t("The acceleration of a load on a movable pulley", "挂在动滑轮上的重物的加速度"),
  explanation: t(
    `${pulleyIdea.en}
For a block $m_1$ on a smooth table pulled by a string whose loop carries $m_2$ on a movable pulley, $a_1 = 2a_2$, $T = m_1 a_1$ and $m_2 g - 2T = m_2 a_2$, so
$$a_2 = \\frac{m_2 g}{m_2 + 4m_1}.$$

> **Watch out.** The two blocks do not share one acceleration: the table block moves twice as fast as the load. The formula for a single fixed pulley, $\\frac{m_2 g}{m_1 + m_2}$, does not apply.`,
    `${pulleyIdea["zh-CN"]}
光滑桌面上的木块 $m_1$ 被绳拉着，绳圈上的动滑轮挂着 $m_2$，则 $a_1 = 2a_2$，$T = m_1 a_1$，$m_2 g - 2T = m_2 a_2$，所以
$$a_2 = \\frac{m_2 g}{m_2 + 4m_1}$$

> **注意。** 两个木块的加速度不同：桌上的木块的加速度是重物的两倍。只有一个定滑轮时的公式 $\\frac{m_2 g}{m_1 + m_2}$ 在这里不适用。`,
  ),
  cases: tableCases,
  figure: () => tablePulleyFigure(),
  make(c) {
    const m = tableMotion(c);
    return {
      prompt: ask(
        `${tableText(c).en} What is the acceleration of the hanging block?`,
        `${tableText(c)["zh-CN"]}悬挂的木块的加速度是多少？`,
        takeG,
      ),
      answer: fq(m.a2),
      unit: "m/s^2",
      mistakes: [
        {
          value: fq((c.m2 * g) / (c.m1 + c.m2)),
          why: t(
            "That is for a single fixed pulley; here the table block moves twice as far.",
            "那是只有一个定滑轮的情形；这里桌上的木块移动的距离是两倍。",
          ),
        },
        {
          value: fq(m.a1),
          why: t("That is the acceleration of the block on the table, twice the load's.", "那是桌上木块的加速度，是重物的两倍。"),
        },
      ],
      solution: withCheck(
        t(
          `${tableLaw(c).en}\n\n$a_2 \\approx ${qty(fq(m.a2), "m/s^2")}$.`,
          `${tableLaw(c)["zh-CN"]}\n\n$a_2 \\approx ${qty(fq(m.a2), "m/s^2")}$。`,
        ),
        t(
          `Then $T = ${sh(m.T)}\\ \\mathrm{N}$, and $${c.m2} \\times 9.8 - 2 \\times ${sh(m.T)} = ${sh(c.m2 * g - 2 * m.T)} = ${c.m2} \\times ${sh(m.a2)}$. ✓`,
          `于是 $T = ${sh(m.T)}\\ \\mathrm{N}$，而 $${c.m2} \\times 9.8 - 2 \\times ${sh(m.T)} = ${sh(c.m2 * g - 2 * m.T)} = ${c.m2} \\times ${sh(m.a2)}$。✓`,
        ),
      ),
    };
  },
});

const tableTension = quantityKP({
  id: "tension-with-a-movable-pulley",
  title: t("The tension in a string through a movable pulley", "绕过动滑轮的绳中的张力"),
  explanation: t(
    `${pulleyIdea.en}
Once the accelerations are known, the tension follows from either body. For the block on the table, $T = m_1 a_1 = 2m_1 a_2$, so
$$T = \\frac{2m_1 m_2 g}{m_2 + 4m_1}.$$

> **Watch out.** The tension is not half the load's weight: that holds only when nothing accelerates. And use the table block's acceleration $a_1 = 2a_2$, not the load's, in $T = m_1 a_1$.`,
    `${pulleyIdea["zh-CN"]}
求出加速度后，由任一物体都能求出张力。对桌上的木块，$T = m_1 a_1 = 2m_1 a_2$，所以
$$T = \\frac{2m_1 m_2 g}{m_2 + 4m_1}$$

> **注意。** 张力不等于重物重量的一半：那只在没有加速度时成立。在 $T = m_1 a_1$ 中要用桌上木块的加速度 $a_1 = 2a_2$，不是重物的加速度。`,
  ),
  cases: tableCases,
  figure: () => tablePulleyFigure(),
  make(c) {
    const m = tableMotion(c);
    return {
      prompt: ask(`${tableText(c).en} What is the tension in the string?`, `${tableText(c)["zh-CN"]}绳中的张力是多少？`, takeG),
      answer: fq(m.T),
      unit: "N",
      mistakes: [
        {
          value: fq((c.m2 * g) / 2),
          why: t(
            "Half the load's weight holds only at rest; the load accelerates downwards.",
            "重物重量的一半只在静止时成立；重物在向下加速。",
          ),
        },
        {
          value: fq((c.m1 * c.m2 * g) / (c.m1 + c.m2)),
          why: t("That is the tension with a single fixed pulley.", "那是只有一个定滑轮时的张力。"),
        },
        {
          value: fq(c.m1 * m.a2),
          why: t("The table block's acceleration is $2a_2$, not $a_2$.", "桌上木块的加速度是 $2a_2$，不是 $a_2$。"),
        },
      ],
      solution: withCheck(
        t(
          `${tableLaw(c).en} That is $a_2 = ${sh(m.a2)}\\ \\mathrm{m/s^2}$.\n\n$T = 2m_1 a_2 = 2 \\times ${c.m1} \\times ${sh(m.a2)} \\approx ${qty(fq(m.T), "N")}$.`,
          `${tableLaw(c)["zh-CN"]} 即 $a_2 = ${sh(m.a2)}\\ \\mathrm{m/s^2}$。\n\n$T = 2m_1 a_2 = 2 \\times ${c.m1} \\times ${sh(m.a2)} \\approx ${qty(fq(m.T), "N")}$。`,
        ),
        t(
          `$2T = ${sh(2 * m.T)}\\ \\mathrm{N}$ is less than the load's weight $${sh(c.m2 * g)}\\ \\mathrm{N}$, so the load accelerates downwards, as it does. ✓`,
          `$2T = ${sh(2 * m.T)}\\ \\mathrm{N}$ 小于重物的重量 $${sh(c.m2 * g)}\\ \\mathrm{N}$，所以重物向下加速，与实际相符。✓`,
        ),
      ),
    };
  },
});

const hangCases: readonly PulleyCase[] = [
  { m1: 3, m2: 2 },
  { m1: 2, m2: 3 },
  { m1: 5, m2: 4 },
  { m1: 4, m2: 5 },
  { m1: 1.5, m2: 2 },
  { m1: 6, m2: 7 },
  { m1: 2.5, m2: 4 },
  { m1: 1, m2: 1.8 },
  { m1: 3, m2: 5 },
  { m1: 5, m2: 2 },
  { m1: 4, m2: 1 },
  { m1: 2, m2: 1 },
];

const hangAccel = quantityKP({
  id: "acceleration-of-a-mass-balanced-against-a-movable-pulley",
  title: t("A hanging mass against a load on a movable pulley", "悬挂物与动滑轮上重物的对拉"),
  explanation: t(
    `${pulleyIdea.en}
With $m_1$ hanging from the free end of a string over a fixed pulley and $m_2$ on a movable pulley in the string's loop, the load $m_2$ feels $2T$ and moves half as fast. Taking $m_1$'s acceleration $a_1$ as downwards, $m_1 g - T = m_1 a_1$ and $2T - m_2 g = m_2 \\frac{a_1}{2}$, so
$$a_1 = \\frac{2(2m_1 - m_2)g}{4m_1 + m_2}.$$
The pulley lets $m_1$ lift a load up to twice its own mass.

> **Watch out.** The masses do not balance when they are equal: $m_1$ balances $m_2$ only when $m_2 = 2m_1$. And the load's acceleration is half of $m_1$'s.`,
    `${pulleyIdea["zh-CN"]}
$m_1$ 挂在绕过定滑轮的绳的自由端，$m_2$ 挂在绳圈中的动滑轮上，则重物 $m_2$ 受到 $2T$，运动快慢只有一半。取 $m_1$ 的加速度 $a_1$ 向下为正，$m_1 g - T = m_1 a_1$，$2T - m_2 g = m_2 \\frac{a_1}{2}$，所以
$$a_1 = \\frac{2(2m_1 - m_2)g}{4m_1 + m_2}$$
动滑轮使 $m_1$ 能提起最多两倍于自身质量的重物。

> **注意。** 两个质量相等时并不平衡：只有 $m_2 = 2m_1$ 时 $m_1$ 才与 $m_2$ 平衡。重物的加速度是 $m_1$ 的一半。`,
  ),
  cases: hangCases,
  figure: () => hangingPulleyFigure(),
  make(c) {
    const a1 = (2 * (2 * c.m1 - c.m2) * g) / (4 * c.m1 + c.m2);
    const T = c.m1 * (g - a1);
    return {
      prompt: ask(
        `A $${c.m1}\\ \\mathrm{kg}$ block hangs from one end of a light string over a fixed pulley. The other side of the string runs down under a light movable pulley and up to the ceiling, and a $${c.m2}\\ \\mathrm{kg}$ block hangs from the movable pulley. The system is released from rest. What is the size of the acceleration of the $${c.m1}\\ \\mathrm{kg}$ block?`,
        `$${c.m1}\\ \\mathrm{kg}$ 的木块挂在绕过定滑轮的轻绳一端。绳的另一侧向下从轻质动滑轮下方绕过，再向上系在天花板上，动滑轮下挂着 $${c.m2}\\ \\mathrm{kg}$ 的木块。系统由静止释放。$${c.m1}\\ \\mathrm{kg}$ 的木块的加速度大小是多少？`,
        takeG,
      ),
      answer: fq(a1),
      unit: "m/s^2",
      mistakes: [
        {
          value: fq((Math.abs(c.m1 - c.m2) * g) / (c.m1 + c.m2)),
          why: t(
            "That is an ordinary Atwood machine; the movable pulley doubles the force on the load and halves its motion.",
            "那是普通的阿特伍德机；动滑轮使重物受力加倍、运动减半。",
          ),
        },
        {
          value: fq(a1 / 2),
          why: t("That is the acceleration of the load on the movable pulley.", "那是动滑轮上重物的加速度。"),
        },
      ],
      solution: withCheck(
        t(
          `Downwards for $${c.m1}\\ \\mathrm{kg}$: $${sh(c.m1 * g)} - T = ${c.m1}a_1$. Upwards for the load: $2T - ${sh(c.m2 * g)} = ${c.m2} \\times \\frac{a_1}{2}$.\n\nEliminating $T$: $a_1 = \\frac{2(2 \\times ${c.m1} - ${c.m2}) \\times 9.8}{4 \\times ${c.m1} + ${c.m2}} \\approx ${qty(fq(a1), "m/s^2")}$, with $${c.m1}\\ \\mathrm{kg}$ moving down, since $2m_1 > m_2$.`,
          `对 $${c.m1}\\ \\mathrm{kg}$ 的木块取向下为正：$${sh(c.m1 * g)} - T = ${c.m1}a_1$。对重物取向上为正：$2T - ${sh(c.m2 * g)} = ${c.m2} \\times \\frac{a_1}{2}$。\n\n消去 $T$：$a_1 = \\frac{2(2 \\times ${c.m1} - ${c.m2}) \\times 9.8}{4 \\times ${c.m1} + ${c.m2}} \\approx ${qty(fq(a1), "m/s^2")}$，因为 $2m_1 > m_2$，$${c.m1}\\ \\mathrm{kg}$ 的木块向下运动。`,
        ),
        t(
          `$T = ${c.m1}(9.8 - ${sh(a1)}) = ${sh(T)}\\ \\mathrm{N}$, and for the load $2T - ${sh(c.m2 * g)} = ${sh(2 * T - c.m2 * g)} = ${c.m2} \\times ${sh(a1 / 2)}$. ✓`,
          `$T = ${c.m1}(9.8 - ${sh(a1)}) = ${sh(T)}\\ \\mathrm{N}$，对重物 $2T - ${sh(c.m2 * g)} = ${sh(2 * T - c.m2 * g)} = ${c.m2} \\times ${sh(a1 / 2)}$。✓`,
        ),
      ),
    };
  },
});

/** movablePulleys is the topic of systems in which a pulley moves with its load and the accelerations are linked by the string. */
export const movablePulleys: TopicDef = {
  id: "movable-pulleys",
  title: t("Movable Pulleys", "动滑轮"),
  summary: t(
    "Link the accelerations through the length of the string: a load on a movable pulley pulled by a block on a table, the tension, and a hanging mass against a load on a movable pulley.",
    "通过绳长把加速度联系起来：桌上木块拉动动滑轮上的重物、绳中的张力，以及悬挂物与动滑轮上重物的对拉。",
  ),
  strand: "mechanics",
  prerequisites: ["connected-bodies"],
  encompasses: [],
  intro: t(
    "A builder's block and tackle lifts a load with half the effort, but the rope must be hauled twice as far. When a pulley moves with its load, the bodies no longer share one acceleration: the fixed length of the string ties them together in a ratio. Newton's second law for each body, plus that constraint, solves the system.",
    "建筑工人用滑轮组只需一半的力就能提起重物，但要拉动两倍长的绳。滑轮随重物一起运动时，各物体的加速度不再相同：绳长不变把它们按一定比例联系在一起。对每个物体用牛顿第二定律，再加上这个约束，就能求解整个系统。",
  ),
  knowledgePoints: [tableAccel, tableTension, hangAccel],
};

// Circular motion held by walls and friction

/** RotorCase is a rotor of radius r metres whose wall has a coefficient of static friction μ. */
interface RotorCase {
  readonly r: number;
  readonly mu: number;
}

const rotorCases: readonly RotorCase[] = [
  { r: 2.5, mu: 0.4 },
  { r: 3, mu: 0.5 },
  { r: 2, mu: 0.6 },
  { r: 4, mu: 0.35 },
  { r: 5, mu: 0.4 },
  { r: 1.5, mu: 0.7 },
  { r: 3.5, mu: 0.35 },
  { r: 2.2, mu: 0.55 },
  { r: 6, mu: 0.3 },
  { r: 2.8, mu: 0.65 },
  { r: 4.5, mu: 0.5 },
  { r: 1.8, mu: 0.8 },
];

const rotorSpin = quantityKP({
  id: "least-spin-of-a-rotor-ride",
  title: t("The slowest spin of a rotor ride", "旋转圆筒游乐设施的最小角速度"),
  explanation: t(
    `In a rotor ride, riders stand against the wall of a spinning cylinder and the floor drops away. The wall's normal force supplies the centripetal force, $N = m\\omega^2 r$, and friction from the wall holds the rider up, $f \\le \\mu N$. The rider stays up while $mg \\le \\mu m\\omega^2 r$, so the slowest spin is
$$\\omega_{\\min} = \\sqrt{\\frac{g}{\\mu r}},$$
the same for every rider, whatever their mass.

> **Watch out.** Friction here is vertical and balances the weight; the normal force is horizontal and provides the centripetal force. Putting $\\mu$ in the numerator mixes up their roles.`,
    `在旋转圆筒游乐设施里，乘客贴着旋转圆筒的内壁站立，然后地板降下。筒壁的支持力提供向心力，$N = m\\omega^2 r$；筒壁的摩擦力托住乘客，$f \\le \\mu N$。只要 $mg \\le \\mu m\\omega^2 r$，乘客就不会滑下，所以最小角速度为
$$\\omega_{\\min} = \\sqrt{\\frac{g}{\\mu r}}$$
对每位乘客都一样，与质量无关。

> **注意。** 这里摩擦力竖直向上，与重力平衡；支持力水平，提供向心力。把 $\\mu$ 放在分子上就把二者的作用弄反了。`,
  ),
  cases: rotorCases,
  make(c) {
    const w = Math.sqrt(g / (c.mu * c.r));
    return {
      prompt: ask(
        `A rotor ride is a cylinder of radius $${c.r}\\ \\mathrm{m}$ that spins about its vertical axis; when it is spinning fast enough the floor drops away and the riders stay pinned to the wall. The coefficient of static friction between rider and wall is $${c.mu}$. What is the least angular speed at which the floor can be removed?`,
        `旋转圆筒游乐设施是半径为 $${c.r}\\ \\mathrm{m}$、绕竖直轴转动的圆筒；转得足够快时地板降下，乘客紧贴在筒壁上。乘客与筒壁间的静摩擦因数为 $${c.mu}$。地板降下时圆筒的最小角速度是多少？`,
        takeG,
      ),
      answer: fq(w),
      unit: "rad/s",
      mistakes: [
        {
          value: fq(Math.sqrt((c.mu * g) / c.r)),
          why: t(
            "Friction must hold up the weight: $mg \\le \\mu m\\omega^2 r$, so $\\mu$ goes in the denominator.",
            "摩擦力要托住重力：$mg \\le \\mu m\\omega^2 r$，所以 $\\mu$ 在分母上。",
          ),
        },
        {
          value: fq(Math.sqrt(g / c.r)),
          why: t("Friction is at most $\\mu$ times the normal force.", "摩擦力最多是支持力的 $\\mu$ 倍。"),
        },
      ],
      solution: withCheck(
        t(
          `The wall pushes inwards with $N = m\\omega^2 r$, and friction up the wall can be at most $\\mu N$. The rider stays up if $mg \\le \\mu m\\omega^2 r$.\n\n$\\omega_{\\min} = \\sqrt{\\frac{9.8}{${c.mu} \\times ${c.r}}} \\approx ${qty(fq(w), "rad/s")}$.`,
          `筒壁向里的支持力为 $N = m\\omega^2 r$，沿筒壁向上的摩擦力最多为 $\\mu N$。只要 $mg \\le \\mu m\\omega^2 r$，乘客就不会滑下。\n\n$\\omega_{\\min} = \\sqrt{\\frac{9.8}{${c.mu} \\times ${c.r}}} \\approx ${qty(fq(w), "rad/s")}$。`,
        ),
        t(
          `For a $60\\ \\mathrm{kg}$ rider at this spin, $\\mu N = ${c.mu} \\times 60 \\times ${sh(w)}^2 \\times ${c.r} = ${sh(c.mu * 60 * w * w * c.r)}\\ \\mathrm{N} = 60 \\times 9.8$. ✓`,
          `对 $60\\ \\mathrm{kg}$ 的乘客，在此角速度下 $\\mu N = ${c.mu} \\times 60 \\times ${sh(w)}^2 \\times ${c.r} = ${sh(c.mu * 60 * w * w * c.r)}\\ \\mathrm{N} = 60 \\times 9.8$。✓`,
        ),
      ),
    };
  },
});

/** BowlCase is a hemispherical bowl of radius R centimetres spun at ω rad/s about its vertical axis. */
interface BowlCase {
  readonly R: number;
  readonly w: number;
}

const bowlCases: readonly BowlCase[] = [
  { R: 20, w: 10 },
  { R: 15, w: 12 },
  { R: 30, w: 8 },
  { R: 25, w: 9 },
  { R: 10, w: 15 },
  { R: 40, w: 6 },
  { R: 12, w: 14 },
  { R: 18, w: 11 },
  { R: 35, w: 7 },
  { R: 22, w: 10.5 },
  { R: 50, w: 5 },
  { R: 28, w: 8.5 },
];

const bowlHeight = quantityKP({
  id: "height-of-a-ball-in-a-spinning-bowl",
  title: t("Where a ball rides in a spinning bowl", "小球在旋转碗中的位置"),
  explanation: t(
    `A small ball in a smooth hemispherical bowl of radius $R$, spinning at $\\omega$, settles where the normal force, pointing to the bowl's centre, does two jobs. At angle $\\theta$ from the vertical, the ball circles at radius $r = R\\sin\\theta$, and
$$N\\cos\\theta = mg, \\qquad N\\sin\\theta = m\\omega^2 R\\sin\\theta,$$
so $\\cos\\theta = \\frac{g}{\\omega^2 R}$. The ball sits a height
$$h = R - R\\cos\\theta = R - \\frac{g}{\\omega^2}$$
above the bottom; if $\\omega^2 R \\le g$ it stays at the bottom.

> **Watch out.** The radius of the ball's circle is $R\\sin\\theta$, not $R$. And $\\frac{g}{\\omega^2}$ is the depth of the ball below the bowl's centre, not its height above the bottom.`,
    `光滑半球形碗的半径为 $R$，以 $\\omega$ 转动，碗里的小球停在支持力（指向碗的球心）同时完成两件事的地方。设小球与竖直方向成 $\\theta$ 角，它绕半径 $r = R\\sin\\theta$ 做圆周运动，
$$N\\cos\\theta = mg, \\qquad N\\sin\\theta = m\\omega^2 R\\sin\\theta$$
所以 $\\cos\\theta = \\frac{g}{\\omega^2 R}$。小球距碗底的高度为
$$h = R - R\\cos\\theta = R - \\frac{g}{\\omega^2}$$
如果 $\\omega^2 R \\le g$，小球就停在碗底。

> **注意。** 小球做圆周运动的半径是 $R\\sin\\theta$，不是 $R$。$\\frac{g}{\\omega^2}$ 是小球在球心下方的深度，不是它距碗底的高度。`,
  ),
  cases: bowlCases,
  make(c) {
    const R = c.R / 100;
    const h = (R - g / c.w ** 2) * 100;
    const cos = g / (c.w ** 2 * R);
    return {
      prompt: ask(
        `A smooth hemispherical bowl of radius $${c.R}\\ \\mathrm{cm}$ spins about its vertical axis at $${c.w}\\ \\mathrm{rad/s}$. A small ball inside turns with it without rolling up or down. How high above the bottom of the bowl is the ball?`,
        `半径为 $${c.R}\\ \\mathrm{cm}$ 的光滑半球形碗绕竖直轴以 $${c.w}\\ \\mathrm{rad/s}$ 转动。碗里的小球随碗一起转动，不上下滚动。小球距碗底多高？`,
        takeG,
      ),
      answer: fq(h),
      unit: "cm",
      mistakes: [
        {
          value: fq((g / c.w ** 2) * 100),
          why: t("That is the depth below the bowl's centre; subtract it from $R$.", "那是小球在球心下方的深度；要用 $R$ 减去它。"),
        },
        {
          value: fq(c.R * (1 - Math.sqrt(1 - cos * cos))),
          why: t(
            "The angle from the vertical has $\\cos\\theta = \\frac{g}{\\omega^2 R}$, and the height is $R(1 - \\cos\\theta)$.",
            "与竖直方向的夹角满足 $\\cos\\theta = \\frac{g}{\\omega^2 R}$，高度是 $R(1 - \\cos\\theta)$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\cos\\theta = \\frac{g}{\\omega^2 R} = \\frac{9.8}{${c.w}^2 \\times ${sh(R)}} = ${sh(cos)}$, so the ball is $R\\cos\\theta = ${sh((g / c.w ** 2) * 100)}\\ \\mathrm{cm}$ below the centre of the bowl.\n\n$h = ${c.R} - ${sh((g / c.w ** 2) * 100)} \\approx ${qty(fq(h), "cm")}$.`,
          `$\\cos\\theta = \\frac{g}{\\omega^2 R} = \\frac{9.8}{${c.w}^2 \\times ${sh(R)}} = ${sh(cos)}$，所以小球在碗的球心下方 $R\\cos\\theta = ${sh((g / c.w ** 2) * 100)}\\ \\mathrm{cm}$ 处。\n\n$h = ${c.R} - ${sh((g / c.w ** 2) * 100)} \\approx ${qty(fq(h), "cm")}$。`,
        ),
        t(
          `At this angle $\\tan\\theta = ${sh(Math.sqrt(1 - cos * cos) / cos)}$, and $\\frac{\\omega^2 r}{g} = \\frac{${c.w}^2 \\times ${sh(R * Math.sqrt(1 - cos * cos))}}{9.8} = ${sh((c.w ** 2 * R * Math.sqrt(1 - cos * cos)) / g)}$: the normal force tilts just enough. ✓`,
          `在这个角度，$\\tan\\theta = ${sh(Math.sqrt(1 - cos * cos) / cos)}$，而 $\\frac{\\omega^2 r}{g} = \\frac{${c.w}^2 \\times ${sh(R * Math.sqrt(1 - cos * cos))}}{9.8} = ${sh((c.w ** 2 * R * Math.sqrt(1 - cos * cos)) / g)}$：支持力倾斜得恰到好处。✓`,
        ),
      ),
    };
  },
});

/** BendCase is a car speeding up from rest at a m/s² round a flat bend of radius r metres with friction coefficient μ. */
interface BendCase {
  readonly r: number;
  readonly a: number;
  readonly mu: number;
}

const bendCases: readonly BendCase[] = [
  { r: 50, a: 2, mu: 0.6 },
  { r: 80, a: 1.5, mu: 0.5 },
  { r: 40, a: 3, mu: 0.7 },
  { r: 100, a: 1, mu: 0.4 },
  { r: 60, a: 2.5, mu: 0.8 },
  { r: 30, a: 1.2, mu: 0.5 },
  { r: 120, a: 2, mu: 0.9 },
  { r: 70, a: 0.8, mu: 0.3 },
  { r: 45, a: 1.8, mu: 0.45 },
  { r: 90, a: 3, mu: 0.6 },
  { r: 25, a: 1, mu: 0.55 },
  { r: 150, a: 1.5, mu: 0.35 },
];

const bendSlip = quantityKP({
  id: "time-before-a-car-speeding-up-on-a-bend-slips",
  title: t("When a car speeding up round a bend slips", "在弯道上加速的汽车何时打滑"),
  explanation: t(
    `A car speeding up round a flat bend needs friction for two jobs at once: a tangential part $ma_t$ to speed it up, and a radial part $\\frac{mv^2}{r}$ to turn it. Friction is a single force, so its size is
$$f = m\\sqrt{a_t^2 + \\left(\\frac{v^2}{r}\\right)^2} \\le \\mu mg.$$
The car slips when $v^2 = r\\sqrt{(\\mu g)^2 - a_t^2}$; starting from rest at a steady $a_t$, that happens at $t = \\frac{v}{a_t}$.

> **Watch out.** Speeding up uses part of the grip, so the car slips below the speed $\\sqrt{\\mu g r}$ at which a car at steady speed would. Add the two accelerations as vectors, at right angles.`,
    `在平坦弯道上加速的汽车同时需要摩擦力做两件事：切向分量 $ma_t$ 使它加速，径向分量 $\\frac{mv^2}{r}$ 使它转弯。摩擦力是一个力，它的大小为
$$f = m\\sqrt{a_t^2 + \\left(\\frac{v^2}{r}\\right)^2} \\le \\mu mg$$
当 $v^2 = r\\sqrt{(\\mu g)^2 - a_t^2}$ 时汽车打滑；以恒定的 $a_t$ 从静止开始加速，这发生在 $t = \\frac{v}{a_t}$ 时刻。

> **注意。** 加速用掉了一部分抓地力，所以汽车在低于匀速转弯时的打滑速度 $\\sqrt{\\mu g r}$ 时就会打滑。两个加速度互相垂直，要按矢量相加。`,
  ),
  cases: bendCases,
  make(c) {
    const v = Math.sqrt(c.r * Math.sqrt((c.mu * g) ** 2 - c.a ** 2));
    const time = v / c.a;
    return {
      prompt: ask(
        `A car starts from rest on a flat circular track of radius $${c.r}\\ \\mathrm{m}$ and speeds up at a steady $${c.a}\\ \\mathrm{m/s^2}$ along the track. The coefficient of static friction between tyres and road is $${c.mu}$. How long after starting does the car begin to slip?`,
        `汽车在半径为 $${c.r}\\ \\mathrm{m}$ 的平坦圆形跑道上由静止出发，沿跑道以恒定的 $${c.a}\\ \\mathrm{m/s^2}$ 加速。轮胎与路面间的静摩擦因数为 $${c.mu}$。出发后多长时间汽车开始打滑？`,
        takeG,
      ),
      answer: fq(time),
      unit: "s",
      mistakes: [
        {
          value: fq(Math.sqrt(c.mu * g * c.r) / c.a),
          why: t(
            "Speeding up takes part of the grip; combine the tangential and centripetal accelerations.",
            "加速用掉了一部分抓地力；要把切向加速度和向心加速度合成。",
          ),
        },
        {
          value: fq(Math.sqrt(c.r * (c.mu * g - c.a)) / c.a),
          why: t(
            "The two accelerations are at right angles; combine them with Pythagoras, not by subtraction.",
            "两个加速度互相垂直；要用勾股定理合成，而不是相减。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The car slips when $\\left(\\frac{v^2}{r}\\right)^2 + a_t^2 = (\\mu g)^2$: $\\frac{v^2}{r} = \\sqrt{${sh(c.mu * g)}^2 - ${c.a}^2} = ${sh(Math.sqrt((c.mu * g) ** 2 - c.a ** 2))}\\ \\mathrm{m/s^2}$, so $v = ${sh(v)}\\ \\mathrm{m/s}$.\n\n$t = \\frac{v}{a_t} = \\frac{${sh(v)}}{${c.a}} \\approx ${qty(fq(time), "s")}$.`,
          `当 $\\left(\\frac{v^2}{r}\\right)^2 + a_t^2 = (\\mu g)^2$ 时汽车打滑：$\\frac{v^2}{r} = \\sqrt{${sh(c.mu * g)}^2 - ${c.a}^2} = ${sh(Math.sqrt((c.mu * g) ** 2 - c.a ** 2))}\\ \\mathrm{m/s^2}$，所以 $v = ${sh(v)}\\ \\mathrm{m/s}$。\n\n$t = \\frac{v}{a_t} = \\frac{${sh(v)}}{${c.a}} \\approx ${qty(fq(time), "s")}$。`,
        ),
        t(
          `At that moment the total acceleration is $\\sqrt{${c.a}^2 + ${sh((v * v) / c.r)}^2} = ${sh(Math.sqrt(c.a ** 2 + ((v * v) / c.r) ** 2))}\\ \\mathrm{m/s^2} = \\mu g$. ✓`,
          `这一刻总加速度为 $\\sqrt{${c.a}^2 + ${sh((v * v) / c.r)}^2} = ${sh(Math.sqrt(c.a ** 2 + ((v * v) / c.r) ** 2))}\\ \\mathrm{m/s^2} = \\mu g$。✓`,
        ),
      ),
    };
  },
});

/** circularMotionWithWallsAndFriction is the topic of circular motion held by the normal force of a wall or bowl and by friction. */
export const circularMotionWithWallsAndFriction: TopicDef = {
  id: "circular-motion-with-walls-and-friction",
  title: t("Circular Motion with Walls and Friction", "靠壁面和摩擦维持的圆周运动"),
  summary: t(
    "Split the job between the normal force and friction: the slowest spin of a rotor ride, where a ball rides in a spinning bowl, and when a car speeding up round a bend slips.",
    "把任务分给支持力和摩擦力：旋转圆筒的最小角速度、小球在旋转碗中的位置，以及在弯道上加速的汽车何时打滑。",
  ),
  strand: "mechanics",
  prerequisites: ["centripetal-force"],
  encompasses: [],
  intro: t(
    "In a spinning rotor ride the wall pushes riders inwards while friction holds them up; a marble in a spinning bowl climbs the side until the bowl's push tilts enough to turn it. In each case the forces divide the work: one supplies the centripetal force, another balances gravity or speeds the body up. Resolve, and the conditions follow.",
    "在旋转圆筒游乐设施里，筒壁把乘客向里推，摩擦力把他们托住；旋转碗里的弹珠沿碗壁上升，直到碗对它的支持力倾斜到足以让它转弯。每种情形中各个力分工合作：一个提供向心力，另一个平衡重力或使物体加速。把力分解，条件就出来了。",
  ),
  knowledgePoints: [rotorSpin, bowlHeight, bendSlip],
};

// Motion at constant power

/** pw writes a power in watts, or in kilowatts from a thousand watts up, as LaTeX. */
const pw = (P: number) => (P >= 1000 ? `${P / 1000}\\ \\mathrm{kW}` : `${P}\\ \\mathrm{W}`);

const powerIdea = t(
  `An engine working at a constant power $P$ delivers energy at a steady rate, so with no resistance the kinetic energy grows linearly in time:
$$\\frac{1}{2}mv^2 = \\frac{1}{2}mv_0^2 + Pt.$$
The driving force $F = \\frac{P}{v}$ falls as the speed rises, so the acceleration is not constant. Newton's second law becomes $mv\\frac{dv}{dt} = P$, or, per metre, $mv^2\\frac{dv}{dx} = P$; either can be integrated.`,
  `以恒定功率 $P$ 工作的发动机以稳定的速率输出能量，所以没有阻力时动能随时间线性增加：
$$\\frac{1}{2}mv^2 = \\frac{1}{2}mv_0^2 + Pt$$
牵引力 $F = \\frac{P}{v}$ 随速度增大而减小，所以加速度不是恒定的。牛顿第二定律变为 $mv\\frac{dv}{dt} = P$，或按位移写成 $mv^2\\frac{dv}{dx} = P$；两者都可以积分。`,
);

/** PowerTimeCase is a vehicle of m kg driven at P watts from v0 m/s for t s. */
interface PowerTimeCase {
  readonly m: number;
  readonly P: number;
  readonly v0: number;
  readonly t: number;
}

const powerTimeCases: readonly PowerTimeCase[] = [
  { m: 1000, P: 40000, v0: 5, t: 10 },
  { m: 1200, P: 60000, v0: 10, t: 8 },
  { m: 800, P: 30000, v0: 4, t: 6 },
  { m: 1500, P: 90000, v0: 12, t: 5 },
  { m: 2000, P: 100000, v0: 8, t: 12 },
  { m: 60, P: 600, v0: 2, t: 5 },
  { m: 900, P: 45000, v0: 6, t: 4 },
  { m: 80, P: 400, v0: 3, t: 10 },
  { m: 1100, P: 55000, v0: 15, t: 6 },
  { m: 1300, P: 78000, v0: 9, t: 7 },
  { m: 700, P: 28000, v0: 3, t: 9 },
  { m: 3000, P: 150000, v0: 10, t: 15 },
];

const powerSpeed = quantityKP({
  id: "speed-after-a-time-at-constant-power",
  title: t("Speed after driving at constant power", "以恒定功率行驶后的速度"),
  explanation: t(
    `${powerIdea.en}
After a time $t$,
$$v = \\sqrt{v_0^2 + \\frac{2Pt}{m}}.$$

> **Watch out.** The force $\\frac{P}{v_0}$ at the start does not last: it shrinks as the body speeds up. Using it for the whole time overestimates the speed; work with energy instead.`,
    `${powerIdea["zh-CN"]}
经过时间 $t$ 后，
$$v = \\sqrt{v_0^2 + \\frac{2Pt}{m}}$$

> **注意。** 开始时的牵引力 $\\frac{P}{v_0}$ 不会一直保持：物体加速后它会变小。在全程使用它会高估速度；要用能量来算。`,
  ),
  cases: powerTimeCases,
  make(c) {
    const v = Math.sqrt(c.v0 ** 2 + (2 * c.P * c.t) / c.m);
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ vehicle moving at $${c.v0}\\ \\mathrm{m/s}$ is driven along a level road with its engine delivering a constant $${pw(c.P)}$. Ignoring resistance, how fast is it moving $${c.t}\\ \\mathrm{s}$ later?`,
        `$${c.m}\\ \\mathrm{kg}$ 的车辆以 $${c.v0}\\ \\mathrm{m/s}$ 的速度在水平路面上行驶，发动机输出恒定的 $${pw(c.P)}$ 功率。忽略阻力，$${c.t}\\ \\mathrm{s}$ 后它的速度是多少？`,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        {
          value: fq(c.v0 + (c.P * c.t) / (c.m * c.v0)),
          why: t(
            "The force $\\frac{P}{v}$ falls as the speed rises; use energy instead of the starting force.",
            "牵引力 $\\frac{P}{v}$ 随速度增大而减小；要用能量，而不是开始时的力。",
          ),
        },
        {
          value: fq(Math.sqrt((2 * c.P * c.t) / c.m)),
          why: t("Include the kinetic energy it already had.", "要算上它原有的动能。"),
        },
      ],
      solution: withCheck(
        t(
          `The engine supplies $Pt = ${sh(c.P * c.t)}\\ \\mathrm{J}$, all of which becomes kinetic energy: $\\frac{1}{2}mv^2 = ${sh(0.5 * c.m * c.v0 ** 2)} + ${sh(c.P * c.t)} = ${sh(0.5 * c.m * c.v0 ** 2 + c.P * c.t)}\\ \\mathrm{J}$.\n\n$v = \\sqrt{${c.v0}^2 + \\frac{2 \\times ${sh(c.P * c.t)}}{${c.m}}} \\approx ${qty(fq(v), "m/s")}$.`,
          `发动机提供 $Pt = ${sh(c.P * c.t)}\\ \\mathrm{J}$ 的能量，全部变成动能：$\\frac{1}{2}mv^2 = ${sh(0.5 * c.m * c.v0 ** 2)} + ${sh(c.P * c.t)} = ${sh(0.5 * c.m * c.v0 ** 2 + c.P * c.t)}\\ \\mathrm{J}$。\n\n$v = \\sqrt{${c.v0}^2 + \\frac{2 \\times ${sh(c.P * c.t)}}{${c.m}}} \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `The driving force falls from $\\frac{P}{v_0} = ${sh(c.P / c.v0)}\\ \\mathrm{N}$ to $\\frac{P}{v} = ${sh(c.P / v)}\\ \\mathrm{N}$, so the speed gained, $${sh(v - c.v0)}\\ \\mathrm{m/s}$, is less than the $${sh((c.P * c.t) / (c.m * c.v0))}\\ \\mathrm{m/s}$ the starting force would give. ✓`,
          `牵引力从 $\\frac{P}{v_0} = ${sh(c.P / c.v0)}\\ \\mathrm{N}$ 减小到 $\\frac{P}{v} = ${sh(c.P / v)}\\ \\mathrm{N}$，所以增加的速度 $${sh(v - c.v0)}\\ \\mathrm{m/s}$ 小于按开始时的力算出的 $${sh((c.P * c.t) / (c.m * c.v0))}\\ \\mathrm{m/s}$。✓`,
        ),
      ),
    };
  },
});

/** PowerDistanceCase is a vehicle of m kg driven at P watts from rest up to v m/s, or over x metres. */
interface PowerDistanceCase {
  readonly m: number;
  readonly P: number;
  readonly v: number;
  readonly x: number;
}

const powerDistanceCases: readonly PowerDistanceCase[] = [
  { m: 1000, P: 40000, v: 20, x: 100 },
  { m: 1200, P: 60000, v: 25, x: 200 },
  { m: 800, P: 30000, v: 15, x: 50 },
  { m: 1500, P: 90000, v: 30, x: 400 },
  { m: 2000, P: 100000, v: 20, x: 150 },
  { m: 60, P: 600, v: 8, x: 30 },
  { m: 900, P: 45000, v: 18, x: 80 },
  { m: 80, P: 400, v: 6, x: 20 },
  { m: 1100, P: 55000, v: 24, x: 250 },
  { m: 1300, P: 78000, v: 22, x: 120 },
  { m: 700, P: 28000, v: 14, x: 60 },
  { m: 3000, P: 150000, v: 28, x: 500 },
];

const powerDistance = quantityKP({
  id: "distance-to-reach-a-speed-at-constant-power",
  title: t("Distance to reach a speed at constant power", "以恒定功率达到某速度所需的距离"),
  explanation: t(
    `${powerIdea.en}
Separating $mv^2\\,dv = P\\,dx$ and integrating from rest,
$$\\frac{mv^3}{3} = Px, \\qquad x = \\frac{mv^3}{3P}.$$

> **Watch out.** The acceleration is not constant, so $x = \\frac{1}{2}vt$ is wrong: the body is fast for most of the time, and covers more ground than that. Integrate with $v\\frac{dv}{dx}$ for the distance.`,
    `${powerIdea["zh-CN"]}
分离变量 $mv^2\\,dv = P\\,dx$，从静止开始积分，
$$\\frac{mv^3}{3} = Px, \\qquad x = \\frac{mv^3}{3P}$$

> **注意。** 加速度不是恒定的，所以 $x = \\frac{1}{2}vt$ 是错的：物体大部分时间都跑得较快，走过的路程比它大。求距离要用 $v\\frac{dv}{dx}$ 积分。`,
  ),
  cases: powerDistanceCases,
  make(c) {
    const x = (c.m * c.v ** 3) / (3 * c.P);
    const tt = (c.m * c.v ** 2) / (2 * c.P);
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ vehicle starts from rest on a level road with its engine delivering a constant $${pw(c.P)}$. Ignoring resistance, how far does it travel before it reaches $${c.v}\\ \\mathrm{m/s}$?`,
        `$${c.m}\\ \\mathrm{kg}$ 的车辆在水平路面上由静止出发，发动机输出恒定的 $${pw(c.P)}$ 功率。忽略阻力，它达到 $${c.v}\\ \\mathrm{m/s}$ 之前行驶了多远？`,
      ),
      answer: fq(x),
      unit: "m",
      mistakes: [
        {
          value: fq((c.m * c.v ** 3) / (4 * c.P)),
          why: t(
            "That uses the average speed $\\frac{v}{2}$, true only for a constant acceleration.",
            "那是用平均速度 $\\frac{v}{2}$，只在匀加速时成立。",
          ),
        },
        {
          value: fq((c.m * c.v ** 3) / (2 * c.P)),
          why: t(
            "That multiplies the final speed by the whole time; the body was slower before.",
            "那是用最后的速度乘全部时间；物体之前更慢。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `With $F = \\frac{P}{v}$, $mv\\frac{dv}{dx} = \\frac{P}{v}$, so $mv^2\\,dv = P\\,dx$ and, from rest, $x = \\frac{mv^3}{3P}$.\n\n$x = \\frac{${c.m} \\times ${c.v}^3}{3 \\times ${c.P}} \\approx ${qty(fq(x), "m")}$.`,
          `由 $F = \\frac{P}{v}$，$mv\\frac{dv}{dx} = \\frac{P}{v}$，所以 $mv^2\\,dv = P\\,dx$，从静止开始积分得 $x = \\frac{mv^3}{3P}$。\n\n$x = \\frac{${c.m} \\times ${c.v}^3}{3 \\times ${c.P}} \\approx ${qty(fq(x), "m")}$。`,
        ),
        t(
          `The time taken is $\\frac{mv^2}{2P} = ${sh(tt)}\\ \\mathrm{s}$, and the average speed $\\frac{x}{t} = ${sh(x / tt)}\\ \\mathrm{m/s}$ is $\\frac{2}{3}$ of the final speed, more than the half a constant acceleration would give. ✓`,
          `所用时间为 $\\frac{mv^2}{2P} = ${sh(tt)}\\ \\mathrm{s}$，平均速度 $\\frac{x}{t} = ${sh(x / tt)}\\ \\mathrm{m/s}$ 是末速度的 $\\frac{2}{3}$，比匀加速时的一半要大。✓`,
        ),
      ),
    };
  },
});

const powerTime = quantityKP({
  id: "time-to-cover-a-distance-at-constant-power",
  title: t("Time to cover a distance at constant power", "以恒定功率走过一段距离所需的时间"),
  explanation: t(
    `${powerIdea.en}
From rest, $v = \\sqrt{\\frac{2P}{m}}\\,t^{1/2}$, and integrating once more,
$$x = \\frac{2}{3}\\sqrt{\\frac{2P}{m}}\\,t^{3/2}, \\qquad t = \\left(\\frac{3x}{2}\\sqrt{\\frac{m}{2P}}\\right)^{2/3}.$$

> **Watch out.** Distance is the integral of the speed over time, not the speed at the end times the time. The factor $\\frac{2}{3}$ from integrating $t^{1/2}$ is easy to drop.`,
    `${powerIdea["zh-CN"]}
从静止开始，$v = \\sqrt{\\frac{2P}{m}}\\,t^{1/2}$，再积分一次，
$$x = \\frac{2}{3}\\sqrt{\\frac{2P}{m}}\\,t^{3/2}, \\qquad t = \\left(\\frac{3x}{2}\\sqrt{\\frac{m}{2P}}\\right)^{2/3}$$

> **注意。** 距离是速度对时间的积分，不是最后的速度乘时间。积分 $t^{1/2}$ 产生的因子 $\\frac{2}{3}$ 很容易漏掉。`,
  ),
  cases: powerDistanceCases,
  make(c) {
    const k = Math.sqrt((2 * c.P) / c.m);
    const tt = ((3 * c.x) / (2 * k)) ** (2 / 3);
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ vehicle starts from rest on a level road with its engine delivering a constant $${pw(c.P)}$. Ignoring resistance, how long does it take to cover the first $${c.x}\\ \\mathrm{m}$?`,
        `$${c.m}\\ \\mathrm{kg}$ 的车辆在水平路面上由静止出发，发动机输出恒定的 $${pw(c.P)}$ 功率。忽略阻力，它走完最初的 $${c.x}\\ \\mathrm{m}$ 需要多长时间？`,
      ),
      answer: fq(tt),
      unit: "s",
      mistakes: [
        {
          value: fq((c.x / k) ** (2 / 3)),
          why: t(
            "That takes the distance as the final speed times the time; integrate $t^{1/2}$ instead.",
            "那是把距离当作末速度乘时间；要对 $t^{1/2}$ 积分。",
          ),
        },
        {
          value: fq(((2 * c.x) / k) ** (2 / 3)),
          why: t("Half the final speed is the average only for a constant acceleration.", "末速度的一半只在匀加速时才是平均速度。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\sqrt{\\frac{2P}{m}} = \\sqrt{\\frac{2 \\times ${c.P}}{${c.m}}} = ${sh(k)}$, so $v = ${sh(k)}\\,t^{1/2}$ and $x = \\frac{2}{3} \\times ${sh(k)}\\,t^{3/2}$.\n\n$t^{3/2} = \\frac{3 \\times ${c.x}}{2 \\times ${sh(k)}} = ${sh((3 * c.x) / (2 * k))}$, so $t \\approx ${qty(fq(tt), "s")}$.`,
          `$\\sqrt{\\frac{2P}{m}} = \\sqrt{\\frac{2 \\times ${c.P}}{${c.m}}} = ${sh(k)}$，所以 $v = ${sh(k)}\\,t^{1/2}$，$x = \\frac{2}{3} \\times ${sh(k)}\\,t^{3/2}$。\n\n$t^{3/2} = \\frac{3 \\times ${c.x}}{2 \\times ${sh(k)}} = ${sh((3 * c.x) / (2 * k))}$，所以 $t \\approx ${qty(fq(tt), "s")}$。`,
        ),
        t(
          `At that time $v = ${sh(k * Math.sqrt(tt))}\\ \\mathrm{m/s}$, and $\\frac{mv^3}{3P} = ${sh((c.m * (k * Math.sqrt(tt)) ** 3) / (3 * c.P))}\\ \\mathrm{m}$, the distance asked. ✓`,
          `这时 $v = ${sh(k * Math.sqrt(tt))}\\ \\mathrm{m/s}$，而 $\\frac{mv^3}{3P} = ${sh((c.m * (k * Math.sqrt(tt)) ** 3) / (3 * c.P))}\\ \\mathrm{m}$，正是所给的距离。✓`,
        ),
      ),
    };
  },
});

/** motionAtConstantPower is the topic of integrating the motion of a body driven at a constant power. */
export const motionAtConstantPower: TopicDef = {
  id: "motion-at-constant-power",
  title: t("Motion at Constant Power", "恒定功率下的运动"),
  summary: t(
    "Integrate the motion of a body driven at a constant power: the speed after a time, the distance to reach a speed, and the time to cover a distance.",
    "对以恒定功率驱动的物体的运动积分：经过一段时间后的速度、达到某速度所需的距离，以及走过一段距离所需的时间。",
  ),
  strand: "mechanics",
  prerequisites: ["power", "work-energy-theorem", "calculus-kinematics"],
  encompasses: [],
  intro: t(
    "An engine's power, not its force, is what stays roughly fixed when a car pulls away at full throttle: the faster the car goes, the less force the same power can give. The acceleration falls as the speed rises, so the equations of uniform acceleration fail. Energy and calculus give the motion exactly.",
    "汽车全油门起步时，大致保持不变的是发动机的功率，而不是牵引力：车速越快，同样的功率能提供的力越小。加速度随速度增大而减小，匀变速公式因此失效。用能量和微积分能精确地求出运动。",
  ),
  knowledgePoints: [powerSpeed, powerDistance, powerTime],
};

// Potential energy from a force

/** SpringCase is a stiffening spring with force −ax − bx³ newtons at extension x metres, a mass of m kg, and a displacement X m. */
interface SpringCase {
  readonly a: number;
  readonly b: number;
  readonly X: number;
  readonly m: number;
}

const springCases: readonly SpringCase[] = [
  { a: 100, b: 2000, X: 0.2, m: 0.5 },
  { a: 50, b: 500, X: 0.3, m: 1 },
  { a: 200, b: 10000, X: 0.1, m: 0.2 },
  { a: 80, b: 4000, X: 0.15, m: 0.4 },
  { a: 150, b: 1000, X: 0.25, m: 2 },
  { a: 40, b: 300, X: 0.4, m: 0.8 },
  { a: 300, b: 20000, X: 0.12, m: 0.3 },
  { a: 60, b: 800, X: 0.35, m: 1.5 },
  { a: 120, b: 5000, X: 0.18, m: 0.6 },
  { a: 25, b: 200, X: 0.5, m: 1.2 },
  { a: 500, b: 50000, X: 0.08, m: 0.25 },
  { a: 90, b: 1500, X: 0.22, m: 0.9 },
];

const pfIdea = t(
  `A conservative force is the negative slope of its potential energy, $F = -\\frac{dU}{dx}$, so the potential energy is minus the integral of the force:
$$U(x) = U(x_0) - \\int_{x_0}^{x} F(x')\\,dx'.$$
Once $U$ is known, energy conservation $\\frac{1}{2}mv^2 + U(x) = E$ gives the speed anywhere, and the turning points are where $U(x) = E$.`,
  `保守力是势能斜率的相反数，$F = -\\frac{dU}{dx}$，所以势能是力的积分的相反数：
$$U(x) = U(x_0) - \\int_{x_0}^{x} F(x')\\,dx'$$
知道了 $U$，由能量守恒 $\\frac{1}{2}mv^2 + U(x) = E$ 就能求出任意位置的速率；转折点在 $U(x) = E$ 处。`,
);

const springU = (c: SpringCase) => (c.a * c.X ** 2) / 2 + (c.b * c.X ** 4) / 4;

const springText = (c: SpringCase) =>
  t(
    `A stiffening spring pulls back with force $F = -${c.a}x - ${c.b}x^3$ newtons when stretched by $x$ metres.`,
    `一根越拉越硬的弹簧伸长 $x$ 米时，回复力为 $F = -${c.a}x - ${c.b}x^3$ 牛。`,
  );

const pfEnergy = quantityKP({
  id: "potential-energy-of-a-stiffening-spring",
  title: t("Potential energy of a stiffening spring", "越拉越硬的弹簧的势能"),
  explanation: t(
    `${pfIdea.en}
For $F = -ax - bx^3$ with $U(0) = 0$,
$$U(x) = \\int_0^x (ax' + bx'^3)\\,dx' = \\frac{ax^2}{2} + \\frac{bx^4}{4}.$$

> **Watch out.** The force grows as the spring stretches, so the energy is not the final force times the extension. Integrate each power of $x$: $x^n$ becomes $\\frac{x^{n+1}}{n+1}$.`,
    `${pfIdea["zh-CN"]}
对 $F = -ax - bx^3$，取 $U(0) = 0$，
$$U(x) = \\int_0^x (ax' + bx'^3)\\,dx' = \\frac{ax^2}{2} + \\frac{bx^4}{4}$$

> **注意。** 弹簧伸长时力不断增大，所以能量不等于最后的力乘以伸长量。要对 $x$ 的每个幂积分：$x^n$ 变成 $\\frac{x^{n+1}}{n+1}$。`,
  ),
  cases: springCases,
  make(c) {
    const U = springU(c);
    return {
      prompt: ask(
        `${springText(c).en} How much elastic potential energy does it store when stretched by $${c.X}\\ \\mathrm{m}$?`,
        `${springText(c)["zh-CN"]}伸长 $${c.X}\\ \\mathrm{m}$ 时它储存多少弹性势能？`,
      ),
      answer: fq(U),
      unit: "J",
      mistakes: [
        {
          value: fq((c.a * c.X + c.b * c.X ** 3) * c.X),
          why: t("That is the final force times the extension; the force grew from zero.", "那是最后的力乘以伸长量；力是从零开始增大的。"),
        },
        {
          value: fq((c.a * c.X ** 2) / 2),
          why: t("Include the energy of the stiffening term, $\\frac{bx^4}{4}$.", "要算上变硬项的能量 $\\frac{bx^4}{4}$。"),
        },
      ],
      solution: withCheck(
        t(
          `$U = \\frac{ax^2}{2} + \\frac{bx^4}{4}$, with the two terms $\\frac{${c.a} \\times ${c.X}^2}{2} = ${sh((c.a * c.X ** 2) / 2)}\\ \\mathrm{J}$ and $\\frac{${c.b} \\times ${c.X}^4}{4} = ${sh((c.b * c.X ** 4) / 4)}\\ \\mathrm{J}$.\n\n$U \\approx ${qty(fq(U), "J")}$.`,
          `$U = \\frac{ax^2}{2} + \\frac{bx^4}{4}$，两项分别为 $\\frac{${c.a} \\times ${c.X}^2}{2} = ${sh((c.a * c.X ** 2) / 2)}\\ \\mathrm{J}$ 和 $\\frac{${c.b} \\times ${c.X}^4}{4} = ${sh((c.b * c.X ** 4) / 4)}\\ \\mathrm{J}$。\n\n$U \\approx ${qty(fq(U), "J")}$。`,
        ),
        t(
          `Differentiating, $-\\frac{dU}{dx} = -(${c.a}x + ${c.b}x^3)$, the force given. ✓`,
          `求导得 $-\\frac{dU}{dx} = -(${c.a}x + ${c.b}x^3)$，正是所给的力。✓`,
        ),
      ),
    };
  },
});

const pfSpeed = quantityKP({
  id: "speed-from-the-potential-energy-of-a-stiffening-spring",
  title: t("Speed from the potential energy of a stiffening spring", "由越拉越硬的弹簧的势能求速率"),
  explanation: t(
    `${pfIdea.en}
A mass released from rest at $x = X$ on a smooth surface has $E = U(X)$; at the spring's natural length all of it is kinetic,
$$v = \\sqrt{\\frac{2U(X)}{m}}.$$

> **Watch out.** Hooke's law does not hold for this spring, so $\\frac{1}{2}kX^2$ with only the linear term misses part of the energy. Find $U$ by integrating the whole force.`,
    `${pfIdea["zh-CN"]}
在光滑平面上从 $x = X$ 处由静止释放的物体，$E = U(X)$；到弹簧原长处，能量全部变为动能，
$$v = \\sqrt{\\frac{2U(X)}{m}}$$

> **注意。** 这根弹簧不服从胡克定律，只用线性项的 $\\frac{1}{2}kX^2$ 会漏掉一部分能量。要对整个力积分求 $U$。`,
  ),
  cases: springCases,
  make(c) {
    const U = springU(c);
    const v = Math.sqrt((2 * U) / c.m);
    return {
      prompt: ask(
        `${springText(c).en} A $${c.m}\\ \\mathrm{kg}$ block on a smooth table is attached to it, pulled out $${c.X}\\ \\mathrm{m}$ and released from rest. How fast is the block moving as the spring passes its natural length?`,
        `${springText(c)["zh-CN"]}光滑桌面上 $${c.m}\\ \\mathrm{kg}$ 的木块连在弹簧上，被拉出 $${c.X}\\ \\mathrm{m}$ 后由静止释放。弹簧回到原长时木块的速率是多少？`,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        {
          value: fq(Math.sqrt((c.a * c.X ** 2) / c.m)),
          why: t("That uses only the linear term; the stiffening term stores energy too.", "那只用了线性项；变硬项也储存能量。"),
        },
        {
          value: fq(Math.sqrt(U / c.m)),
          why: t(
            "The kinetic energy is $\\frac{1}{2}mv^2$, so $v = \\sqrt{\\frac{2U}{m}}$.",
            "动能是 $\\frac{1}{2}mv^2$，所以 $v = \\sqrt{\\frac{2U}{m}}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$U(X) = \\frac{${c.a} \\times ${c.X}^2}{2} + \\frac{${c.b} \\times ${c.X}^4}{4} = ${sh(U)}\\ \\mathrm{J}$, all of which becomes kinetic energy at $x = 0$.\n\n$v = \\sqrt{\\frac{2 \\times ${sh(U)}}{${c.m}}} \\approx ${qty(fq(v), "m/s")}$.`,
          `$U(X) = \\frac{${c.a} \\times ${c.X}^2}{2} + \\frac{${c.b} \\times ${c.X}^4}{4} = ${sh(U)}\\ \\mathrm{J}$，在 $x = 0$ 处全部变为动能。\n\n$v = \\sqrt{\\frac{2 \\times ${sh(U)}}{${c.m}}} \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `$\\frac{1}{2} \\times ${c.m} \\times ${sh(v)}^2 = ${sh(0.5 * c.m * v * v)}\\ \\mathrm{J} = U(X)$. ✓`,
          `$\\frac{1}{2} \\times ${c.m} \\times ${sh(v)}^2 = ${sh(0.5 * c.m * v * v)}\\ \\mathrm{J} = U(X)$。✓`,
        ),
      ),
    };
  },
});

/** QuarticCase is a body of m kg passing x = 0 at v0 m/s under a force −cx³ newtons. */
interface QuarticCase {
  readonly c: number;
  readonly m: number;
  readonly v0: number;
}

const quarticCases: readonly QuarticCase[] = [
  { c: 4000, m: 0.5, v0: 2 },
  { c: 1000, m: 1, v0: 1.5 },
  { c: 20000, m: 0.2, v0: 3 },
  { c: 500, m: 2, v0: 1 },
  { c: 8000, m: 0.4, v0: 2.5 },
  { c: 3000, m: 1.5, v0: 1.2 },
  { c: 100, m: 0.8, v0: 0.6 },
  { c: 50000, m: 0.3, v0: 4 },
  { c: 2500, m: 0.6, v0: 1.8 },
  { c: 600, m: 1.2, v0: 0.9 },
  { c: 12000, m: 0.25, v0: 3.5 },
  { c: 1500, m: 0.9, v0: 1.4 },
];

const pfTurn = quantityKP({
  id: "turning-point-under-a-cubic-force",
  title: t("Turning point under a cubic restoring force", "立方回复力作用下的转折点"),
  explanation: t(
    `${pfIdea.en}
For $F = -cx^3$, $U = \\frac{cx^4}{4}$. A body passing $x = 0$ at speed $v_0$ turns round where $\\frac{cX^4}{4} = \\frac{1}{2}mv_0^2$:
$$X = \\left(\\frac{2mv_0^2}{c}\\right)^{1/4}.$$
It oscillates, but not in simple harmonic motion: the force is not proportional to $x$.

> **Watch out.** $X = v_0\\sqrt{\\frac{m}{c}}$ is the simple harmonic answer for $F = -cx$, which does not apply. Set the potential energy, with its factor $\\frac{1}{4}$, equal to the kinetic energy.`,
    `${pfIdea["zh-CN"]}
对 $F = -cx^3$，$U = \\frac{cx^4}{4}$。以速率 $v_0$ 经过 $x = 0$ 的物体在 $\\frac{cX^4}{4} = \\frac{1}{2}mv_0^2$ 处掉头：
$$X = \\left(\\frac{2mv_0^2}{c}\\right)^{1/4}$$
它会振动，但不是简谐运动：力与 $x$ 不成正比。

> **注意。** $X = v_0\\sqrt{\\frac{m}{c}}$ 是 $F = -cx$ 的简谐运动的结果，这里不适用。要让带因子 $\\frac{1}{4}$ 的势能等于动能。`,
  ),
  cases: quarticCases,
  make(q) {
    const X = ((2 * q.m * q.v0 ** 2) / q.c) ** 0.25;
    return {
      prompt: ask(
        `A $${q.m}\\ \\mathrm{kg}$ body moves along a smooth line under a force $F = -${q.c}x^3$ newtons, with $x$ in metres. It passes $x = 0$ at $${q.v0}\\ \\mathrm{m/s}$. How far from $x = 0$ does it turn round?`,
        `$${q.m}\\ \\mathrm{kg}$ 的物体在力 $F = -${q.c}x^3$ 牛（$x$ 的单位为米）作用下沿光滑直线运动。它以 $${q.v0}\\ \\mathrm{m/s}$ 的速率经过 $x = 0$。它在离 $x = 0$ 多远处掉头？`,
      ),
      answer: fq(X * 100),
      unit: "cm",
      mistakes: [
        {
          value: fq(((q.m * q.v0 ** 2) / (2 * q.c)) ** 0.25 * 100),
          why: t(
            "The potential energy is $\\frac{cx^4}{4}$; the quarter must be kept.",
            "势能是 $\\frac{cx^4}{4}$；要保留四分之一这个因子。",
          ),
        },
        {
          value: fq(q.v0 * Math.sqrt(q.m / q.c) * 100),
          why: t("That is the simple harmonic answer for a force proportional to $x$.", "那是力与 $x$ 成正比时简谐运动的结果。"),
        },
      ],
      solution: withCheck(
        t(
          `$U = \\frac{cx^4}{4}$, and the kinetic energy at $x = 0$ is $\\frac{1}{2} \\times ${q.m} \\times ${q.v0}^2 = ${sh(0.5 * q.m * q.v0 ** 2)}\\ \\mathrm{J}$.\n\n$X^4 = \\frac{4 \\times ${sh(0.5 * q.m * q.v0 ** 2)}}{${q.c}} = ${sh(X ** 4)}\\ \\mathrm{m^4}$, so $X = ${sh(X)}\\ \\mathrm{m} \\approx ${qty(fq(X * 100), "cm")}$.`,
          `$U = \\frac{cx^4}{4}$，在 $x = 0$ 处的动能为 $\\frac{1}{2} \\times ${q.m} \\times ${q.v0}^2 = ${sh(0.5 * q.m * q.v0 ** 2)}\\ \\mathrm{J}$。\n\n$X^4 = \\frac{4 \\times ${sh(0.5 * q.m * q.v0 ** 2)}}{${q.c}} = ${sh(X ** 4)}\\ \\mathrm{m^4}$，所以 $X = ${sh(X)}\\ \\mathrm{m} \\approx ${qty(fq(X * 100), "cm")}$。`,
        ),
        t(
          `$\\frac{${q.c} \\times ${sh(X)}^4}{4} = ${sh((q.c * X ** 4) / 4)}\\ \\mathrm{J}$, the kinetic energy at $x = 0$. ✓`,
          `$\\frac{${q.c} \\times ${sh(X)}^4}{4} = ${sh((q.c * X ** 4) / 4)}\\ \\mathrm{J}$，等于在 $x = 0$ 处的动能。✓`,
        ),
      ),
    };
  },
});

/** potentialEnergyFromAForce is the topic of finding a potential energy by integrating a force and using it with energy conservation. */
export const potentialEnergyFromAForce: TopicDef = {
  id: "potential-energy-from-a-force",
  title: t("Potential Energy from a Force", "由力求势能"),
  summary: t(
    "Integrate a conservative force to find its potential energy, then use energy conservation: a stiffening spring's energy, the speed it gives a block, and the turning point under a cubic force.",
    "对保守力积分求出势能，再用能量守恒：越拉越硬的弹簧的势能、它给木块的速率，以及立方回复力作用下的转折点。",
  ),
  strand: "mechanics",
  prerequisites: ["potential-energy-and-force"],
  encompasses: [],
  intro: t(
    "Real springs, rubber bands and the bonds between atoms do not obey Hooke's law far from equilibrium. Their forces are known as functions of position, and integrating the force gives the potential energy. With that energy, conservation of energy answers how fast and how far, without ever solving the equation of motion.",
    "真实的弹簧、橡皮筋和原子间的化学键在远离平衡位置时都不服从胡克定律。它们的力是位置的已知函数，对力积分就得到势能。有了势能，用能量守恒就能回答多快、多远，而不必解运动方程。",
  ),
  knowledgePoints: [pfEnergy, pfSpeed, pfTurn],
};

// Work to lift ropes and pump water

const liftIdea = t(
  `When different parts of a load are lifted different heights, or the load changes as it rises, the work is a sum of small pieces, $W = \\int F\\,dy$ or $W = \\int g\\,h\\,dm$. Either follow the force as the lift goes on, or cut the load into thin slices and add the work to lift each slice its own height.`,
  `当负载的不同部分被提升的高度不同，或负载在上升过程中发生变化时，功是许多小块之和，$W = \\int F\\,dy$ 或 $W = \\int g\\,h\\,dm$。要么跟踪提升过程中力的变化，要么把负载切成薄片，把每片提升各自高度所需的功加起来。`,
);

/** RopeCase is a rope of L metres and λ kg/m hanging from a roof, of which d metres are pulled up. */
interface RopeCase {
  readonly L: number;
  readonly lambda: number;
  readonly d: number;
}

const ropeCases: readonly RopeCase[] = [
  { L: 20, lambda: 0.5, d: 20 },
  { L: 30, lambda: 0.8, d: 10 },
  { L: 15, lambda: 1.2, d: 15 },
  { L: 50, lambda: 0.3, d: 20 },
  { L: 25, lambda: 0.6, d: 10 },
  { L: 40, lambda: 0.4, d: 40 },
  { L: 12, lambda: 2, d: 6 },
  { L: 60, lambda: 0.25, d: 30 },
  { L: 18, lambda: 1, d: 18 },
  { L: 35, lambda: 0.5, d: 15 },
  { L: 10, lambda: 3, d: 10 },
  { L: 45, lambda: 0.2, d: 25 },
];

const liftRope = quantityKP({
  id: "work-to-lift-a-hanging-rope",
  title: t("Work to pull up a hanging rope", "把悬挂的绳拉上来所做的功"),
  explanation: t(
    `${liftIdea.en}
A rope of length $L$ and mass $\\lambda$ per metre hangs from a roof. After a length $y$ has been pulled up, $L - y$ still hangs, weighing $\\lambda g(L - y)$. Pulling up a length $d$ takes
$$W = \\int_0^d \\lambda g(L - y)\\,dy = \\lambda g\\left(Ld - \\frac{d^2}{2}\\right),$$
which for the whole rope is $\\frac{\\lambda gL^2}{2}$: its weight times the rise of its centre of mass, $\\frac{L}{2}$.

> **Watch out.** The pull falls as the rope comes up, so the work is not the full weight times the length pulled. Integrate the weight still hanging.`,
    `${liftIdea["zh-CN"]}
长 $L$、每米质量为 $\\lambda$ 的绳从屋顶垂下。拉上长度 $y$ 后，还有 $L - y$ 悬着，重 $\\lambda g(L - y)$。拉上长度 $d$ 需要做功
$$W = \\int_0^d \\lambda g(L - y)\\,dy = \\lambda g\\left(Ld - \\frac{d^2}{2}\\right)$$
拉上整根绳为 $\\frac{\\lambda gL^2}{2}$：等于它的重量乘以质心升高的 $\\frac{L}{2}$。

> **注意。** 绳往上拉时拉力逐渐减小，所以功不等于全部重量乘以拉上的长度。要对仍然悬着的重量积分。`,
  ),
  cases: ropeCases,
  make(c) {
    const W = c.lambda * g * (c.L * c.d - c.d ** 2 / 2);
    const whole = c.d === c.L;
    const what = whole
      ? t("the whole rope up onto the roof", "把整根绳拉上屋顶")
      : t(`the top $${c.d}\\ \\mathrm{m}$ of the rope up onto the roof`, `把绳最上面的 $${c.d}\\ \\mathrm{m}$ 拉上屋顶`);
    return {
      prompt: ask(
        `A $${c.L}\\ \\mathrm{m}$ rope of mass $${c.lambda}\\ \\mathrm{kg}$ per metre hangs straight down from the edge of a roof. How much work is done in pulling ${what.en}?`,
        `一根长 $${c.L}\\ \\mathrm{m}$、每米质量为 $${c.lambda}\\ \\mathrm{kg}$ 的绳从屋顶边缘竖直垂下。${what["zh-CN"]}需要做多少功？`,
        takeG,
      ),
      answer: fq(W),
      unit: "J",
      mistakes: [
        {
          value: fq(c.lambda * g * c.L * c.d),
          why: t("The weight still hanging falls as the rope comes up.", "绳往上拉时，仍然悬着的重量在减小。"),
        },
        {
          value: fq((c.lambda * g * c.d ** 2) / 2),
          why: t(
            "The rope below the part pulled up is lifted too, by the full distance.",
            "被拉上的那段下面的绳也被提升了，而且升高了全部距离。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `With $y$ pulled up, the hanging weight is $${sh(c.lambda * g)}(${c.L} - y)\\ \\mathrm{N}$.\n\n$W = \\int_0^{${c.d}} ${sh(c.lambda * g)}(${c.L} - y)\\,dy = ${sh(c.lambda * g)}\\left(${c.L} \\times ${c.d} - \\frac{${c.d}^2}{2}\\right) \\approx ${qty(fq(W), "J")}$.`,
          `拉上 $y$ 后，悬着的重量为 $${sh(c.lambda * g)}(${c.L} - y)\\ \\mathrm{N}$。\n\n$W = \\int_0^{${c.d}} ${sh(c.lambda * g)}(${c.L} - y)\\,dy = ${sh(c.lambda * g)}\\left(${c.L} \\times ${c.d} - \\frac{${c.d}^2}{2}\\right) \\approx ${qty(fq(W), "J")}$。`,
        ),
        t(
          `The rope's potential energy rises by the same amount: its centre of mass climbs $\\frac{W}{\\lambda gL} = ${sh(W / (c.lambda * g * c.L))}\\ \\mathrm{m}$, between $0$ and the $${c.d}\\ \\mathrm{m}$ pulled. ✓`,
          `绳的势能增加同样多：它的质心升高 $\\frac{W}{\\lambda gL} = ${sh(W / (c.lambda * g * c.L))}\\ \\mathrm{m}$，在 $0$ 与拉上的 $${c.d}\\ \\mathrm{m}$ 之间。✓`,
        ),
      ),
    };
  },
});

/** tankFigure draws a cylindrical tank of radius r and height H holding water to depth h, with the pipe at the top, to scale. */
const tankFigure = (r: number, h: number, H: number) => {
  const s = 150 / Math.max(H, 2 * r);
  const [x0, y0] = [60, 180];
  const w = 2 * r * s;
  const body = [
    ground(x0 - 30, x0 + w + 60, y0),
    `<path class="accent" d="M${x0} ${r2(y0 - h * s)} H${r2(x0 + w)} V${y0} H${x0} Z" fill="currentColor" fill-opacity="0.2" stroke="none"/>`,
    `<path d="M${x0} ${r2(y0 - h * s)} H${r2(x0 + w)}" class="accent"/>`,
    `<path d="M${x0} ${r2(y0 - H * s)} V${y0} H${r2(x0 + w)} V${r2(y0 - H * s)}" stroke-width="2"/>`,
    arrow(x0 + w / 2, y0 - h * s - 4, x0 + w / 2, y0 - H * s - 18, "action"),
    `<path d="M${r2(x0 + w + 14)} ${y0} V${r2(y0 - H * s)} M${r2(x0 + w + 9)} ${r2(y0 - H * s)} h10 M${r2(x0 - 14)} ${y0} V${r2(y0 - h * s)} M${r2(x0 - 19)} ${r2(y0 - h * s)} h10" stroke-width="1"/>`,
    label(x0 + w + 20, y0 - (H * s) / 2 + 5, "H", "start"),
    label(x0 - 20, y0 - (h * s) / 2 + 5, "h", "end"),
    `<path d="M${x0} ${y0 + 14} H${r2(x0 + w / 2)}" stroke-width="1"/>`,
    label(x0 + w / 4, y0 + 28, "r"),
  ].join("");
  return fig(
    svg(r2(x0 + w + 70), 210, body),
    "A cylindrical tank of radius r and height H stands on the ground, holding water to depth h. The water is pumped out over the top rim.",
    "半径为 r、高为 H 的圆柱形水箱立在地面上，装着深 h 的水。水从顶部边缘被抽出。",
  );
};

/** TankCase is a cylindrical tank of radius r metres and height H m holding water to depth h m. */
interface TankCase {
  readonly r: number;
  readonly h: number;
  readonly H: number;
}

const tankCases: readonly TankCase[] = [
  { r: 1, h: 2, H: 3 },
  { r: 0.5, h: 1.5, H: 2 },
  { r: 2, h: 3, H: 3 },
  { r: 1.5, h: 1, H: 4 },
  { r: 0.8, h: 2.5, H: 3 },
  { r: 1.2, h: 2, H: 2.5 },
  { r: 3, h: 1.5, H: 2 },
  { r: 0.6, h: 3, H: 5 },
  { r: 1, h: 1, H: 2 },
  { r: 2.5, h: 2, H: 3 },
  { r: 0.4, h: 2, H: 6 },
  { r: 1.8, h: 2.2, H: 3 },
];

const liftTank = quantityKP({
  id: "work-to-pump-water-out-of-a-tank",
  title: t("Work to pump water out of a tank", "把水从水箱中抽出所做的功"),
  explanation: t(
    `${liftIdea.en}
A slice of water of thickness $dy$ at height $y$ in a cylindrical tank of radius $r$ has mass $\\rho\\pi r^2\\,dy$ and must rise $H - y$ to the rim. For water of depth $h$,
$$W = \\int_0^h \\rho g\\pi r^2 (H - y)\\,dy = \\rho g\\pi r^2\\left(Hh - \\frac{h^2}{2}\\right).$$
That is the water's weight times the rise of its centre of mass, from $\\frac{h}{2}$ to $H$.

> **Watch out.** The water at the bottom rises the full height $H$, the water at the surface only $H - h$. Neither $H$ nor $H - h$ alone is right for all of it.`,
    `${liftIdea["zh-CN"]}
在半径为 $r$ 的圆柱形水箱中，高度 $y$ 处厚 $dy$ 的一薄层水质量为 $\\rho\\pi r^2\\,dy$，要升高 $H - y$ 才能到达边缘。水深为 $h$ 时，
$$W = \\int_0^h \\rho g\\pi r^2 (H - y)\\,dy = \\rho g\\pi r^2\\left(Hh - \\frac{h^2}{2}\\right)$$
这等于水的重量乘以它的质心从 $\\frac{h}{2}$ 升到 $H$ 的高度。

> **注意。** 底部的水升高整个 $H$，水面的水只升高 $H - h$。单用 $H$ 或单用 $H - h$ 都不适用于全部的水。`,
  ),
  cases: tankCases,
  figure: (c) => tankFigure(c.r, c.h, c.H),
  make(c) {
    const k = RHO_W * g * Math.PI * c.r ** 2;
    const W = (k * (c.H * c.h - c.h ** 2 / 2)) / 1000;
    return {
      prompt: ask(
        `A cylindrical tank of radius $${c.r}\\ \\mathrm{m}$ and height $${c.H}\\ \\mathrm{m}$ stands on the ground holding water to a depth of $${c.h}\\ \\mathrm{m}$. How much work is needed to pump all the water out over the top rim?`,
        `半径为 $${c.r}\\ \\mathrm{m}$、高为 $${c.H}\\ \\mathrm{m}$ 的圆柱形水箱立在地面上，水深 $${c.h}\\ \\mathrm{m}$。把水全部从顶部边缘抽出需要做多少功？`,
        t(
          " Take $\\rho = 1000\\ \\mathrm{kg/m^3}$ and $g = 9.8\\ \\mathrm{m/s^2}$.",
          "取 $\\rho = 1000\\ \\mathrm{kg/m^3}$，$g = 9.8\\ \\mathrm{m/s^2}$。",
        ),
      ),
      answer: fq(W),
      unit: "kJ",
      mistakes: [
        {
          value: fq((k * c.H * c.h) / 1000),
          why: t("Only the water at the bottom rises the full height $H$.", "只有底部的水升高了整个 $H$。"),
        },
        {
          value: fq((k * c.h ** 2) / 2 / 1000),
          why: t("That lifts the water only to its own surface; it must reach the rim.", "那只是把水提升到水面；水要到达边缘。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\rho g\\pi r^2 = 1000 \\times 9.8 \\times \\pi \\times ${c.r}^2 = ${sh(k)}\\ \\mathrm{N/m}$. A slice at height $y$ rises $${c.H} - y$.\n\n$W = ${sh(k)}\\left(${c.H} \\times ${c.h} - \\frac{${c.h}^2}{2}\\right) = ${sh(W * 1000)}\\ \\mathrm{J} \\approx ${qty(fq(W), "kJ")}$.`,
          `$\\rho g\\pi r^2 = 1000 \\times 9.8 \\times \\pi \\times ${c.r}^2 = ${sh(k)}\\ \\mathrm{N/m}$。高度 $y$ 处的薄层升高 $${c.H} - y$。\n\n$W = ${sh(k)}\\left(${c.H} \\times ${c.h} - \\frac{${c.h}^2}{2}\\right) = ${sh(W * 1000)}\\ \\mathrm{J} \\approx ${qty(fq(W), "kJ")}$。`,
        ),
        t(
          `The water weighs $${sh(k * c.h)}\\ \\mathrm{N}$ and its centre of mass rises from $${sh(c.h / 2)}\\ \\mathrm{m}$ to $${c.H}\\ \\mathrm{m}$: $${sh(k * c.h)} \\times ${sh(c.H - c.h / 2)} = ${sh(W * 1000)}\\ \\mathrm{J}$. ✓`,
          `水重 $${sh(k * c.h)}\\ \\mathrm{N}$，质心从 $${sh(c.h / 2)}\\ \\mathrm{m}$ 升到 $${c.H}\\ \\mathrm{m}$：$${sh(k * c.h)} \\times ${sh(c.H - c.h / 2)} = ${sh(W * 1000)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    };
  },
});

/** BucketCase is a bucket of mb kg hauled H metres up a well on a rope of λ kg/m, its water leaking steadily from mw kg to mw2 kg on the way. */
interface BucketCase {
  readonly H: number;
  readonly mb: number;
  readonly mw: number;
  readonly mw2: number;
  readonly lambda: number;
}

const bucketCases: readonly BucketCase[] = [
  { H: 10, mb: 1, mw: 10, mw2: 6, lambda: 0.2 },
  { H: 20, mb: 1.5, mw: 12, mw2: 4, lambda: 0.1 },
  { H: 15, mb: 2, mw: 15, mw2: 9, lambda: 0.3 },
  { H: 8, mb: 0.8, mw: 8, mw2: 5, lambda: 0.5 },
  { H: 25, mb: 1, mw: 10, mw2: 2, lambda: 0.15 },
  { H: 12, mb: 1.2, mw: 20, mw2: 14, lambda: 0.25 },
  { H: 30, mb: 2, mw: 16, mw2: 10, lambda: 0.1 },
  { H: 6, mb: 0.5, mw: 5, mw2: 3, lambda: 0.4 },
  { H: 18, mb: 1, mw: 9, mw2: 3, lambda: 0.2 },
  { H: 40, mb: 1.5, mw: 14, mw2: 6, lambda: 0.05 },
  { H: 9, mb: 0.6, mw: 11, mw2: 8, lambda: 0.3 },
  { H: 22, mb: 1.8, mw: 18, mw2: 8, lambda: 0.12 },
];

const liftBucket = quantityKP({
  id: "work-to-haul-a-leaking-bucket",
  title: t("Work to haul a leaking bucket up a well", "把漏水的桶从井里提上来所做的功"),
  explanation: t(
    `${liftIdea.en}
A bucket of mass $m_b$ hauled up a well of depth $H$ on a rope of $\\lambda$ kg per metre, with its water leaking steadily from $m_w$ to $m_w'$, needs a pull at height $y$ of
$$F(y) = g\\left[m_b + m_w - (m_w - m_w')\\frac{y}{H} + \\lambda(H - y)\\right],$$
so
$$W = \\int_0^H F\\,dy = g\\left[m_b H + \\frac{m_w + m_w'}{2}H + \\frac{\\lambda H^2}{2}\\right].$$

> **Watch out.** Three things are lifted: the bucket the whole way, the water whose mass falls linearly, and the rope, which grows shorter. Integrate each; the rope's work is not its full weight times $H$.`,
    `${liftIdea["zh-CN"]}
用每米质量为 $\\lambda$ 的绳把质量为 $m_b$ 的桶从深 $H$ 的井里提上来，桶里的水均匀漏出，从 $m_w$ 减少到 $m_w'$，在高度 $y$ 处需要的拉力为
$$F(y) = g\\left[m_b + m_w - (m_w - m_w')\\frac{y}{H} + \\lambda(H - y)\\right]$$
所以
$$W = \\int_0^H F\\,dy = g\\left[m_b H + \\frac{m_w + m_w'}{2}H + \\frac{\\lambda H^2}{2}\\right]$$

> **注意。** 被提升的有三样东西：全程提升的桶、质量线性减少的水，以及越来越短的绳。要分别积分；绳所需的功不是它的全部重量乘以 $H$。`,
  ),
  cases: bucketCases,
  make(c) {
    const W = g * (c.mb * c.H + ((c.mw + c.mw2) / 2) * c.H + (c.lambda * c.H ** 2) / 2);
    return {
      prompt: ask(
        `A $${c.mb}\\ \\mathrm{kg}$ bucket holding $${c.mw}\\ \\mathrm{kg}$ of water is hauled steadily up a well $${c.H}\\ \\mathrm{m}$ deep on a rope of mass $${c.lambda}\\ \\mathrm{kg}$ per metre. The water leaks out at a steady rate, so that $${c.mw2}\\ \\mathrm{kg}$ is left at the top. How much work is done hauling it up?`,
        `装有 $${c.mw}\\ \\mathrm{kg}$ 水的 $${c.mb}\\ \\mathrm{kg}$ 的桶，用每米质量为 $${c.lambda}\\ \\mathrm{kg}$ 的绳从 $${c.H}\\ \\mathrm{m}$ 深的井里匀速提上来。水以恒定的速率漏出，到顶部时还剩 $${c.mw2}\\ \\mathrm{kg}$。提上来需要做多少功？`,
        takeG,
      ),
      answer: fq(W),
      unit: "J",
      mistakes: [
        {
          value: fq(g * ((c.mb + c.mw) * c.H + (c.lambda * c.H ** 2) / 2)),
          why: t("The water leaks on the way up; average its mass.", "水在上升途中漏出；要对它的质量取平均。"),
        },
        {
          value: fq(g * (c.mb + (c.mw + c.mw2) / 2) * c.H),
          why: t("The rope is lifted too.", "绳也被提升了。"),
        },
        {
          value: fq(g * (c.mb * c.H + ((c.mw + c.mw2) / 2) * c.H + c.lambda * c.H ** 2)),
          why: t(
            "The rope grows shorter as it comes up; its work is $\\frac{\\lambda gH^2}{2}$.",
            "绳越提越短；它所需的功是 $\\frac{\\lambda gH^2}{2}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Bucket: $${c.mb} \\times 9.8 \\times ${c.H} = ${sh(c.mb * g * c.H)}\\ \\mathrm{J}$. Water, with its mass falling linearly: $\\frac{${c.mw} + ${c.mw2}}{2} \\times 9.8 \\times ${c.H} = ${sh(((c.mw + c.mw2) / 2) * g * c.H)}\\ \\mathrm{J}$. Rope: $\\frac{${c.lambda} \\times 9.8 \\times ${c.H}^2}{2} = ${sh((c.lambda * g * c.H ** 2) / 2)}\\ \\mathrm{J}$.\n\n$W \\approx ${qty(fq(W), "J")}$.`,
          `桶：$${c.mb} \\times 9.8 \\times ${c.H} = ${sh(c.mb * g * c.H)}\\ \\mathrm{J}$。水的质量线性减少：$\\frac{${c.mw} + ${c.mw2}}{2} \\times 9.8 \\times ${c.H} = ${sh(((c.mw + c.mw2) / 2) * g * c.H)}\\ \\mathrm{J}$。绳：$\\frac{${c.lambda} \\times 9.8 \\times ${c.H}^2}{2} = ${sh((c.lambda * g * c.H ** 2) / 2)}\\ \\mathrm{J}$。\n\n$W \\approx ${qty(fq(W), "J")}$。`,
        ),
        t(
          `The pull falls from $${sh(g * (c.mb + c.mw + c.lambda * c.H))}\\ \\mathrm{N}$ at the bottom to $${sh(g * (c.mb + c.mw2))}\\ \\mathrm{N}$ at the top, linearly, and their mean times $${c.H}\\ \\mathrm{m}$ is $${sh(((g * (c.mb + c.mw + c.lambda * c.H) + g * (c.mb + c.mw2)) / 2) * c.H)}\\ \\mathrm{J}$. ✓`,
          `拉力从底部的 $${sh(g * (c.mb + c.mw + c.lambda * c.H))}\\ \\mathrm{N}$ 线性减小到顶部的 $${sh(g * (c.mb + c.mw2))}\\ \\mathrm{N}$，平均值乘以 $${c.H}\\ \\mathrm{m}$ 为 $${sh(((g * (c.mb + c.mw + c.lambda * c.H) + g * (c.mb + c.mw2)) / 2) * c.H)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    };
  },
});

/** workToLiftRopesAndPumpWater is the topic of integrating the work to lift loads whose parts rise different heights. */
export const workToLiftRopesAndPumpWater: TopicDef = {
  id: "work-to-lift-ropes-and-pump-water",
  title: t("Work to Lift Ropes and Pump Water", "提升绳索与抽水所做的功"),
  summary: t(
    "Add up the work slice by slice when parts of a load rise different heights: pulling up a hanging rope, pumping out a tank, and hauling a leaking bucket on a heavy rope.",
    "负载各部分升高不同时，逐片累加功：拉上悬挂的绳、抽空水箱，以及用重绳提起漏水的桶。",
  ),
  strand: "mechanics",
  prerequisites: ["work-by-a-variable-force"],
  encompasses: [],
  intro: t(
    "Hauling up an anchor chain gets easier as it comes aboard; emptying a tank takes more work for the water at the bottom than at the top. When the parts of a load rise different heights, or the load itself changes, the work is an integral. Slicing the load, or following the pull, turns it into one.",
    "收起锚链时越收越轻松；抽空水箱时，抽底部的水比抽顶部的水要做更多的功。当负载各部分升高的高度不同，或负载本身在变化时，功就是一个积分。把负载切片，或跟踪拉力的变化，就能把它写成积分。",
  ),
  knowledgePoints: [liftRope, liftTank, liftBucket],
};

// Collisions followed by sliding

const slideIdea = t(
  `Many collisions are followed by sliding on a rough surface. Split the problem in two. During the brief collision, friction's impulse is negligible, so **momentum** is conserved, but kinetic energy is not if the bodies stick or deform. After it, friction does work $\\mu mg\\,d$ that removes the kinetic energy, so the **work–energy theorem** links the speed just after the collision to the sliding distance:
$$\\frac{1}{2}mV^2 = \\mu mg\\,d, \\qquad V = \\sqrt{2\\mu g d}.$$`,
  `许多碰撞之后物体会在粗糙表面上滑行。把问题分成两段。在短暂的碰撞中，摩擦力的冲量可以忽略，所以**动量**守恒；但如果物体粘在一起或发生形变，动能就不守恒。碰撞之后，摩擦力做功 $\\mu mg\\,d$ 消耗掉动能，所以用**动能定理**把碰撞刚结束时的速度与滑行距离联系起来：
$$\\frac{1}{2}mV^2 = \\mu mg\\,d, \\qquad V = \\sqrt{2\\mu g d}$$`,
);

/** EmbedCase is a bullet of m grams at u m/s embedding in a block of M kg on a floor with friction coefficient μ. */
interface EmbedCase {
  readonly m: number;
  readonly u: number;
  readonly M: number;
  readonly mu: number;
}

const embedCases: readonly EmbedCase[] = [
  { m: 10, u: 400, M: 2, mu: 0.3 },
  { m: 20, u: 300, M: 3, mu: 0.4 },
  { m: 5, u: 600, M: 1, mu: 0.25 },
  { m: 15, u: 500, M: 2.5, mu: 0.35 },
  { m: 8, u: 350, M: 1.5, mu: 0.2 },
  { m: 25, u: 250, M: 4, mu: 0.5 },
  { m: 12, u: 450, M: 2, mu: 0.45 },
  { m: 30, u: 200, M: 3.5, mu: 0.3 },
  { m: 6, u: 700, M: 1.2, mu: 0.4 },
  { m: 18, u: 380, M: 2.8, mu: 0.25 },
  { m: 40, u: 150, M: 5, mu: 0.2 },
  { m: 9, u: 550, M: 1.8, mu: 0.3 },
];

const slideEmbed = quantityKP({
  id: "sliding-distance-after-a-bullet-embeds",
  title: t("How far a block slides after a bullet embeds in it", "子弹嵌入后木块滑行的距离"),
  explanation: t(
    `${slideIdea.en}
For a bullet of mass $m$ at speed $u$ embedding in a block of mass $M$, $V = \\frac{mu}{m + M}$, and the block slides
$$d = \\frac{V^2}{2\\mu g}.$$

> **Watch out.** The bullet's kinetic energy is not available for sliding: almost all of it goes into heating and tearing the block. Use momentum for the collision, and energy only afterwards.`,
    `${slideIdea["zh-CN"]}
质量为 $m$、速度为 $u$ 的子弹嵌入质量为 $M$ 的木块，$V = \\frac{mu}{m + M}$，木块滑行
$$d = \\frac{V^2}{2\\mu g}$$

> **注意。** 子弹的动能并不都能用于滑行：几乎全部变成了木块的内能和破坏。碰撞过程用动量，之后才用能量。`,
  ),
  cases: embedCases,
  make(c) {
    const m = c.m / 1000;
    const V = (m * c.u) / (m + c.M);
    const d = V ** 2 / (2 * c.mu * g);
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{g}$ bullet travelling horizontally at $${c.u}\\ \\mathrm{m/s}$ embeds itself in a $${c.M}\\ \\mathrm{kg}$ block resting on a floor. The coefficient of kinetic friction between block and floor is $${c.mu}$. How far does the block slide?`,
        `$${c.m}\\ \\mathrm{g}$ 的子弹以 $${c.u}\\ \\mathrm{m/s}$ 的速度水平射入静止在地面上的 $${c.M}\\ \\mathrm{kg}$ 木块并留在其中。木块与地面间的动摩擦因数为 $${c.mu}$。木块滑行多远？`,
        takeG,
      ),
      answer: fq(d),
      unit: "m",
      mistakes: [
        {
          value: fq((0.5 * m * c.u ** 2) / (c.mu * (m + c.M) * g)),
          why: t(
            "Kinetic energy is not conserved when the bullet embeds; use momentum for the collision.",
            "子弹嵌入时动能不守恒；碰撞过程要用动量。",
          ),
        },
        {
          value: fq(((m * c.u) / c.M) ** 2 / (2 * c.mu * g)),
          why: t("The bullet moves on with the block; divide the momentum by $m + M$.", "子弹随木块一起运动；动量要除以 $m + M$。"),
        },
      ],
      solution: withCheck(
        t(
          `Momentum in the collision: $V = \\frac{${sh(m)} \\times ${c.u}}{${sh(m + c.M)}} = ${sh(V)}\\ \\mathrm{m/s}$.\n\nFriction then removes the kinetic energy: $d = \\frac{V^2}{2\\mu g} = \\frac{${sh(V)}^2}{2 \\times ${c.mu} \\times 9.8} \\approx ${qty(fq(d), "m")}$.`,
          `碰撞中动量守恒：$V = \\frac{${sh(m)} \\times ${c.u}}{${sh(m + c.M)}} = ${sh(V)}\\ \\mathrm{m/s}$。\n\n之后摩擦力消耗动能：$d = \\frac{V^2}{2\\mu g} = \\frac{${sh(V)}^2}{2 \\times ${c.mu} \\times 9.8} \\approx ${qty(fq(d), "m")}$。`,
        ),
        t(
          `Only $\\frac{m}{m + M} = ${sh(m / (m + c.M))}$ of the bullet's $${sh(0.5 * m * c.u ** 2)}\\ \\mathrm{J}$ survives the collision, $${sh(0.5 * (m + c.M) * V ** 2)}\\ \\mathrm{J}$, and friction $${sh(c.mu * (m + c.M) * g)}\\ \\mathrm{N}$ over $${sh(d)}\\ \\mathrm{m}$ removes exactly that. ✓`,
          `子弹的 $${sh(0.5 * m * c.u ** 2)}\\ \\mathrm{J}$ 动能只有 $\\frac{m}{m + M} = ${sh(m / (m + c.M))}$ 在碰撞后保留下来，即 $${sh(0.5 * (m + c.M) * V ** 2)}\\ \\mathrm{J}$；摩擦力 $${sh(c.mu * (m + c.M) * g)}\\ \\mathrm{N}$ 在 $${sh(d)}\\ \\mathrm{m}$ 内恰好把它消耗掉。✓`,
        ),
      ),
    };
  },
});

/** CrashCase is a car of mA kg striking a stationary car of mB kg, the two skidding d metres together with friction coefficient μ. */
interface CrashCase {
  readonly mA: number;
  readonly mB: number;
  readonly mu: number;
  readonly d: number;
}

const crashCases: readonly CrashCase[] = [
  { mA: 1200, mB: 1000, mu: 0.7, d: 8 },
  { mA: 1500, mB: 900, mu: 0.6, d: 10 },
  { mA: 1000, mB: 1400, mu: 0.8, d: 5 },
  { mA: 2000, mB: 1200, mu: 0.65, d: 12 },
  { mA: 900, mB: 1100, mu: 0.75, d: 6 },
  { mA: 1800, mB: 1600, mu: 0.7, d: 9 },
  { mA: 1300, mB: 800, mu: 0.5, d: 14 },
  { mA: 1100, mB: 1300, mu: 0.8, d: 7 },
  { mA: 2500, mB: 1000, mu: 0.6, d: 11 },
  { mA: 950, mB: 950, mu: 0.7, d: 6.5 },
  { mA: 1600, mB: 2000, mu: 0.75, d: 5.5 },
  { mA: 1400, mB: 1100, mu: 0.55, d: 13 },
];

const slideCrash = quantityKP({
  id: "speed-before-a-crash-from-skid-marks",
  title: t("The speed before a crash from the skid marks", "由刹车痕迹推断碰撞前的速度"),
  explanation: t(
    `${slideIdea.en}
Accident investigators work backwards. The skid length after two cars lock together gives their common speed $V = \\sqrt{2\\mu g d}$, and momentum then gives the striking car's speed:
$$u_A = \\frac{m_A + m_B}{m_A}V.$$

> **Watch out.** The skid gives the speed **after** the crash, which is less than the speed before. Undo the collision with momentum, not energy, since energy was lost in the crash.`,
    `${slideIdea["zh-CN"]}
事故调查员是倒着推算的。两车撞在一起后的滑行距离给出它们的共同速度 $V = \\sqrt{2\\mu g d}$，再由动量求出撞击车的速度：
$$u_A = \\frac{m_A + m_B}{m_A}V$$

> **注意。** 滑行距离给出的是**碰撞后**的速度，比碰撞前小。要用动量而不是能量倒推碰撞过程，因为碰撞中损失了能量。`,
  ),
  cases: crashCases,
  make(c) {
    const V = Math.sqrt(2 * c.mu * g * c.d);
    const u = ((c.mA + c.mB) / c.mA) * V;
    return {
      prompt: ask(
        `A $${c.mA}\\ \\mathrm{kg}$ car runs into the back of a stationary $${c.mB}\\ \\mathrm{kg}$ car with its brakes off. The two lock together and skid $${c.d}\\ \\mathrm{m}$ before stopping, with a coefficient of kinetic friction of $${c.mu}$. How fast was the first car going just before the crash?`,
        `$${c.mA}\\ \\mathrm{kg}$ 的汽车撞上一辆没有刹车、静止的 $${c.mB}\\ \\mathrm{kg}$ 汽车的车尾。两车卡在一起，滑行 $${c.d}\\ \\mathrm{m}$ 后停下，动摩擦因数为 $${c.mu}$。碰撞前第一辆车的速度是多少？`,
        takeG,
      ),
      answer: fq(u),
      unit: "m/s",
      mistakes: [
        {
          value: fq(V),
          why: t("That is the common speed after the crash.", "那是碰撞后的共同速度。"),
        },
        {
          value: fq(Math.sqrt((c.mA + c.mB) / c.mA) * V),
          why: t("Energy was lost in the crash; undo it with momentum.", "碰撞中损失了能量；要用动量倒推。"),
        },
      ],
      solution: withCheck(
        t(
          `After the crash: $V = \\sqrt{2 \\times ${c.mu} \\times 9.8 \\times ${c.d}} = ${sh(V)}\\ \\mathrm{m/s}$.\n\nMomentum in the crash: $u_A = \\frac{${c.mA} + ${c.mB}}{${c.mA}} \\times ${sh(V)} \\approx ${qty(fq(u), "m/s")}$.`,
          `碰撞后：$V = \\sqrt{2 \\times ${c.mu} \\times 9.8 \\times ${c.d}} = ${sh(V)}\\ \\mathrm{m/s}$。\n\n碰撞中动量守恒：$u_A = \\frac{${c.mA} + ${c.mB}}{${c.mA}} \\times ${sh(V)} \\approx ${qty(fq(u), "m/s")}$。`,
        ),
        t(
          `$${c.mA} \\times ${sh(u)} = ${sh(c.mA * u)}\\ \\mathrm{kg \\cdot m/s} = ${c.mA + c.mB} \\times ${sh(V)}$, and the kinetic energy falls from $${sh(0.5 * c.mA * u * u)}\\ \\mathrm{J}$ to $${sh(0.5 * (c.mA + c.mB) * V * V)}\\ \\mathrm{J}$, as a crash requires. ✓`,
          `$${c.mA} \\times ${sh(u)} = ${sh(c.mA * u)}\\ \\mathrm{kg \\cdot m/s} = ${c.mA + c.mB} \\times ${sh(V)}$，动能从 $${sh(0.5 * c.mA * u * u)}\\ \\mathrm{J}$ 减少到 $${sh(0.5 * (c.mA + c.mB) * V * V)}\\ \\mathrm{J}$，碰撞理应如此。✓`,
        ),
      ),
    };
  },
});

/** ThroughCase is a bullet of m grams passing through a block of M kg, its speed falling from u to u2 m/s, on a floor with friction coefficient μ. */
interface ThroughCase {
  readonly m: number;
  readonly u: number;
  readonly u2: number;
  readonly M: number;
  readonly mu: number;
}

const throughCases: readonly ThroughCase[] = [
  { m: 10, u: 500, u2: 200, M: 2, mu: 0.3 },
  { m: 20, u: 400, u2: 150, M: 3, mu: 0.4 },
  { m: 5, u: 800, u2: 300, M: 1, mu: 0.25 },
  { m: 15, u: 600, u2: 250, M: 2.5, mu: 0.35 },
  { m: 8, u: 450, u2: 100, M: 1.5, mu: 0.2 },
  { m: 25, u: 350, u2: 100, M: 4, mu: 0.5 },
  { m: 12, u: 700, u2: 400, M: 2, mu: 0.45 },
  { m: 30, u: 300, u2: 120, M: 3.5, mu: 0.3 },
  { m: 6, u: 900, u2: 500, M: 1.2, mu: 0.4 },
  { m: 18, u: 550, u2: 200, M: 2.8, mu: 0.25 },
  { m: 40, u: 250, u2: 80, M: 5, mu: 0.2 },
  { m: 9, u: 650, u2: 250, M: 1.8, mu: 0.3 },
];

const slideThrough = quantityKP({
  id: "sliding-distance-after-a-bullet-passes-through",
  title: t("How far a block slides after a bullet passes through it", "子弹穿过后木块滑行的距离"),
  explanation: t(
    `${slideIdea.en}
When the bullet passes through and leaves at $u'$, the block keeps only the momentum the bullet lost:
$$MV = m(u - u'), \\qquad d = \\frac{V^2}{2\\mu g}.$$

> **Watch out.** The block's momentum is the bullet's **loss** of momentum, $m(u - u')$, not its whole momentum $mu$. The bullet leaves with the rest.`,
    `${slideIdea["zh-CN"]}
子弹穿过木块并以 $u'$ 射出时，木块只得到子弹损失的那部分动量：
$$MV = m(u - u'), \\qquad d = \\frac{V^2}{2\\mu g}$$

> **注意。** 木块的动量等于子弹**损失**的动量 $m(u - u')$，而不是子弹的全部动量 $mu$。其余的动量被子弹带走了。`,
  ),
  cases: throughCases,
  make(c) {
    const m = c.m / 1000;
    const V = (m * (c.u - c.u2)) / c.M;
    const d = (V ** 2 / (2 * c.mu * g)) * 100;
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{g}$ bullet travelling horizontally at $${c.u}\\ \\mathrm{m/s}$ passes straight through a $${c.M}\\ \\mathrm{kg}$ block resting on a floor and comes out at $${c.u2}\\ \\mathrm{m/s}$. The coefficient of kinetic friction between block and floor is $${c.mu}$. How far does the block slide?`,
        `$${c.m}\\ \\mathrm{g}$ 的子弹以 $${c.u}\\ \\mathrm{m/s}$ 的速度水平穿过静止在地面上的 $${c.M}\\ \\mathrm{kg}$ 木块，射出时速度为 $${c.u2}\\ \\mathrm{m/s}$。木块与地面间的动摩擦因数为 $${c.mu}$。木块滑行多远？`,
        takeG,
      ),
      answer: fq(d),
      unit: "cm",
      mistakes: [
        {
          value: fq((((m * c.u) / c.M) ** 2 / (2 * c.mu * g)) * 100),
          why: t(
            "The bullet keeps part of its momentum; the block gets only $m(u - u')$.",
            "子弹保留了一部分动量；木块只得到 $m(u - u')$。",
          ),
        },
        {
          value: fq((((m * c.u) / (m + c.M)) ** 2 / (2 * c.mu * g)) * 100),
          why: t("The bullet does not stay in the block; it leaves at $u'$.", "子弹没有留在木块里；它以 $u'$ 射出。"),
        },
      ],
      solution: withCheck(
        t(
          `Momentum in the collision: $${c.M}V = ${sh(m)}(${c.u} - ${c.u2})$, so $V = ${sh(V)}\\ \\mathrm{m/s}$.\n\n$d = \\frac{${sh(V)}^2}{2 \\times ${c.mu} \\times 9.8} = ${sh(d / 100)}\\ \\mathrm{m} \\approx ${qty(fq(d), "cm")}$.`,
          `碰撞中动量守恒：$${c.M}V = ${sh(m)}(${c.u} - ${c.u2})$，所以 $V = ${sh(V)}\\ \\mathrm{m/s}$。\n\n$d = \\frac{${sh(V)}^2}{2 \\times ${c.mu} \\times 9.8} = ${sh(d / 100)}\\ \\mathrm{m} \\approx ${qty(fq(d), "cm")}$。`,
        ),
        t(
          `Momentum before, $${sh(m * c.u)}\\ \\mathrm{kg \\cdot m/s}$, equals the bullet's $${sh(m * c.u2)}$ plus the block's $${sh(c.M * V)}$ after. ✓`,
          `碰撞前的动量 $${sh(m * c.u)}\\ \\mathrm{kg \\cdot m/s}$ 等于碰撞后子弹的 $${sh(m * c.u2)}$ 加上木块的 $${sh(c.M * V)}$。✓`,
        ),
      ),
    };
  },
});

/** collisionsFollowedBySliding is the topic of linking a collision, through momentum, to the sliding against friction that follows it. */
export const collisionsFollowedBySliding: TopicDef = {
  id: "collisions-followed-by-sliding",
  title: t("Collisions Followed by Sliding", "碰撞后的滑行"),
  summary: t(
    "Use momentum for the collision and work against friction afterwards: how far a block slides after a bullet embeds or passes through, and a car's speed before a crash from its skid marks.",
    "碰撞过程用动量，之后用摩擦力做功：子弹嵌入或穿过后木块滑行的距离，以及由刹车痕迹推断碰撞前的车速。",
  ),
  strand: "mechanics",
  prerequisites: ["elastic-and-inelastic-collisions", "work-energy-theorem"],
  encompasses: [],
  intro: t(
    "Police measure skid marks to work out how fast a car was going before a crash; a block struck by a bullet slides a measurable distance. Each event has two stages governed by different laws: a brief collision in which momentum is conserved but energy is lost, then a slide in which friction removes the remaining kinetic energy.",
    "警察测量刹车痕迹来推算汽车碰撞前的速度；被子弹击中的木块会滑行一段可测的距离。每个事件都有两个阶段，分别遵循不同的规律：短暂的碰撞中动量守恒而能量损失，之后的滑行中摩擦力消耗掉剩下的动能。",
  ),
  knowledgePoints: [slideEmbed, slideCrash, slideThrough],
};

// Forces of jets and falling chains

const jetIdea = t(
  `A steady stream of matter brought to rest exerts a steady force equal to the momentum it delivers each second. Water of density $\\rho$ in a jet of area $A$ at speed $v$ carries mass $\\rho Av$ per second, each kilogram with momentum $v$, so stopping it takes
$$F = \\frac{dp}{dt} = \\rho Av^2.$$`,
  `一股稳定的物质流被挡停时，产生的稳定作用力等于它每秒带来的动量。密度为 $\\rho$、截面积为 $A$、速度为 $v$ 的水柱每秒输送质量 $\\rho Av$，每千克带有动量 $v$，所以挡住它需要的力为
$$F = \\frac{dp}{dt} = \\rho Av^2$$`,
);

/** JetCase is a water jet of diameter d centimetres at v m/s, striking a plate moving away from it at w m/s. */
interface JetCase {
  readonly d: number;
  readonly v: number;
  readonly w: number;
}

const jetCases: readonly JetCase[] = [
  { d: 2, v: 10, w: 4 },
  { d: 3, v: 8, w: 3 },
  { d: 1.5, v: 20, w: 5 },
  { d: 4, v: 5, w: 2 },
  { d: 2.5, v: 12, w: 6 },
  { d: 1, v: 30, w: 10 },
  { d: 5, v: 6, w: 2 },
  { d: 3.5, v: 9, w: 4 },
  { d: 2, v: 15, w: 8 },
  { d: 6, v: 4, w: 1 },
  { d: 1.2, v: 25, w: 15 },
  { d: 4.5, v: 7, w: 3 },
];

const jetArea = (c: JetCase) => Math.PI * (c.d / 200) ** 2;

const jetWall = quantityKP({
  id: "force-of-a-water-jet-on-a-wall",
  title: t("The force of a water jet on a wall", "水柱对墙的冲击力"),
  explanation: t(
    `${jetIdea.en}
A jet striking a wall head on and running off sideways loses all its forward momentum, so the wall feels $\\rho Av^2$.

> **Watch out.** $\\rho Av$ is the mass arriving each second, not the force: multiply by the speed each kilogram loses. Doubling the speed quadruples the force.`,
    `${jetIdea["zh-CN"]}
水柱垂直冲击墙面后向四周流开，失去全部向前的动量，所以墙受到的力为 $\\rho Av^2$。

> **注意。** $\\rho Av$ 是每秒到达的质量，不是力：要乘以每千克水失去的速度。速度加倍，力变为四倍。`,
  ),
  cases: jetCases,
  make(c) {
    const A = jetArea(c);
    const F = RHO_W * A * c.v ** 2;
    return {
      prompt: ask(
        `A hose sends a jet of water $${c.d}\\ \\mathrm{cm}$ across at $${c.v}\\ \\mathrm{m/s}$ straight at a wall, where it spreads out sideways. What force does the jet exert on the wall?`,
        `水管射出一股直径 $${c.d}\\ \\mathrm{cm}$、速度 $${c.v}\\ \\mathrm{m/s}$ 的水柱，垂直射向墙面后向四周散开。水柱对墙的作用力是多少？`,
        t(" Take $\\rho = 1000\\ \\mathrm{kg/m^3}$.", "取 $\\rho = 1000\\ \\mathrm{kg/m^3}$。"),
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(RHO_W * A * c.v),
          why: t(
            "That is the mass arriving each second; multiply by the speed each kilogram loses.",
            "那是每秒到达的质量；要乘以每千克水失去的速度。",
          ),
        },
        {
          value: fq(0.5 * RHO_W * A * c.v ** 2),
          why: t(
            "That is the kinetic energy delivered per metre of jet; force is momentum per second.",
            "那是每米水柱带来的动能；力是每秒的动量。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$A = \\pi \\times ${sh(c.d / 200)}^2 = ${sh(A)}\\ \\mathrm{m^2}$, so the mass arriving each second is $\\rho Av = ${sh(RHO_W * A * c.v)}\\ \\mathrm{kg/s}$.\n\nEach kilogram loses $${c.v}\\ \\mathrm{m/s}$: $F = ${sh(RHO_W * A * c.v)} \\times ${c.v} \\approx ${qty(fq(F), "N")}$.`,
          `$A = \\pi \\times ${sh(c.d / 200)}^2 = ${sh(A)}\\ \\mathrm{m^2}$，所以每秒到达的质量为 $\\rho Av = ${sh(RHO_W * A * c.v)}\\ \\mathrm{kg/s}$。\n\n每千克水失去 $${c.v}\\ \\mathrm{m/s}$ 的速度：$F = ${sh(RHO_W * A * c.v)} \\times ${c.v} \\approx ${qty(fq(F), "N")}$。`,
        ),
        t(
          `Units: $\\mathrm{kg/m^3} \\times \\mathrm{m^2} \\times \\mathrm{m^2/s^2} = \\mathrm{kg \\cdot m/s^2} = \\mathrm{N}$. ✓`,
          `单位：$\\mathrm{kg/m^3} \\times \\mathrm{m^2} \\times \\mathrm{m^2/s^2} = \\mathrm{kg \\cdot m/s^2} = \\mathrm{N}$。✓`,
        ),
      ),
    };
  },
});

const jetPlate = quantityKP({
  id: "force-of-a-jet-on-a-receding-plate",
  title: t("The force of a jet on a plate moving away", "水柱对后退平板的冲击力"),
  explanation: t(
    `${jetIdea.en}
If the plate moves away at speed $w$, the water reaches it at the relative speed $v - w$: less water arrives each second, $\\rho A(v - w)$, and each kilogram loses only $v - w$ relative to the plate. So
$$F = \\rho A(v - w)^2.$$
This is the principle of a water wheel or turbine.

> **Watch out.** Both factors change, not just one: $\\rho Av(v - w)$ forgets that the receding plate also catches less water each second.`,
    `${jetIdea["zh-CN"]}
如果平板以速度 $w$ 后退，水以相对速度 $v - w$ 到达平板：每秒到达的水更少，为 $\\rho A(v - w)$，每千克水相对平板也只失去 $v - w$。所以
$$F = \\rho A(v - w)^2$$
这就是水轮机或涡轮的原理。

> **注意。** 两个因子都变了，而不只是一个：$\\rho Av(v - w)$ 忘了后退的平板每秒接住的水也更少。`,
  ),
  cases: jetCases,
  make(c) {
    const A = jetArea(c);
    const F = RHO_W * A * (c.v - c.w) ** 2;
    return {
      prompt: ask(
        `A jet of water $${c.d}\\ \\mathrm{cm}$ across at $${c.v}\\ \\mathrm{m/s}$ strikes a flat plate head on. The plate moves away from the nozzle at a steady $${c.w}\\ \\mathrm{m/s}$, and the water spreads out sideways over it. What force does the jet exert on the plate?`,
        `直径 $${c.d}\\ \\mathrm{cm}$、速度 $${c.v}\\ \\mathrm{m/s}$ 的水柱垂直冲击一块平板。平板以恒定的 $${c.w}\\ \\mathrm{m/s}$ 离开喷嘴，水在板面上向四周散开。水柱对平板的作用力是多少？`,
        t(" Take $\\rho = 1000\\ \\mathrm{kg/m^3}$.", "取 $\\rho = 1000\\ \\mathrm{kg/m^3}$。"),
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(RHO_W * A * c.v ** 2),
          why: t("That is the force on a fixed plate; this one is moving away.", "那是对固定平板的力；这块平板在后退。"),
        },
        {
          value: fq(RHO_W * A * c.v * (c.v - c.w)),
          why: t(
            "The receding plate also catches less water each second: $\\rho A(v - w)$.",
            "后退的平板每秒接住的水也更少：$\\rho A(v - w)$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `In the plate's frame the water arrives at $${c.v} - ${c.w} = ${c.v - c.w}\\ \\mathrm{m/s}$, so $\\rho A(v - w) = 1000 \\times ${sh(A)} \\times ${c.v - c.w} = ${sh(RHO_W * A * (c.v - c.w))}\\ \\mathrm{kg/s}$ reaches it.\n\nEach kilogram loses $${c.v - c.w}\\ \\mathrm{m/s}$: $F \\approx ${qty(fq(F), "N")}$.`,
          `在平板参考系中，水以 $${c.v} - ${c.w} = ${c.v - c.w}\\ \\mathrm{m/s}$ 到达，所以每秒到达 $\\rho A(v - w) = 1000 \\times ${sh(A)} \\times ${c.v - c.w} = ${sh(RHO_W * A * (c.v - c.w))}\\ \\mathrm{kg/s}$。\n\n每千克水失去 $${c.v - c.w}\\ \\mathrm{m/s}$：$F \\approx ${qty(fq(F), "N")}$。`,
        ),
        t(
          `The force is $\\left(\\frac{${c.v - c.w}}{${c.v}}\\right)^2 = ${sh(((c.v - c.w) / c.v) ** 2)}$ of the force on a fixed plate, and would vanish if the plate ran away as fast as the jet. ✓`,
          `这个力是对固定平板的力的 $\\left(\\frac{${c.v - c.w}}{${c.v}}\\right)^2 = ${sh(((c.v - c.w) / c.v) ** 2)}$ 倍；如果平板跑得和水柱一样快，力就为零。✓`,
        ),
      ),
    };
  },
});

/** chainFigure draws a chain hanging with its lower end just above a scale pan, part of it already piled on the pan. */
const chainFigure = () => {
  let links = "";
  for (let y = 60; y < 140; y += 10) links += `<ellipse cx="120" cy="${y + 5}" rx="3" ry="5"/>`;
  const body = [
    `<path d="M100 20 H140" stroke-width="1" stroke-dasharray="3 3"/>`,
    `<path d="M80 20 V60 M75 20 h10 M75 60 h10" stroke-width="1"/>`,
    label(72, 45, "x", "end"),
    `<g class="accent">${links}</g>`,
    arrow(145, 80, 145, 120, "result"),
    label(151, 105, "v", "start"),
    `<path class="accent" d="M100 160 Q120 136 140 160 Z" fill="currentColor" fill-opacity="0.3"/>`,
    `<path d="M80 160 H160" stroke-width="3"/>`,
    `<rect x="95" y="163" width="50" height="26"/>`,
    `<path d="M120 163 V175" stroke-width="1"/>`,
  ].join("");
  return fig(
    svg(240, 200, body),
    "A uniform chain, released from rest with its lower end on the pan of a scale, falls onto the pan. Its top has dropped a distance x from where it started, the length now piled on the pan, and the part still falling moves down at speed v.",
    "一根均匀链条下端放在秤盘上，由静止释放后落到秤盘上。它的上端已从起始位置下降了 x，这也是已堆在秤盘上的长度；仍在下落的部分以速度 v 向下运动。",
  );
};

/** ChainCase is a chain of L metres and M kg dropped onto a scale, x metres of it having landed. */
interface ChainCase {
  readonly L: number;
  readonly M: number;
  readonly x: number;
}

const chainCases: readonly ChainCase[] = [
  { L: 2, M: 1, x: 0.5 },
  { L: 1.5, M: 0.6, x: 1 },
  { L: 3, M: 2, x: 1 },
  { L: 1, M: 0.4, x: 0.3 },
  { L: 2.5, M: 1.5, x: 2 },
  { L: 4, M: 3, x: 1.5 },
  { L: 1.2, M: 0.9, x: 0.8 },
  { L: 2, M: 0.5, x: 1.2 },
  { L: 3.5, M: 2.8, x: 2 },
  { L: 1.8, M: 1.2, x: 1.2 },
  { L: 5, M: 4, x: 2.5 },
  { L: 0.8, M: 0.3, x: 0.5 },
];

const jetChain = quantityKP({
  id: "scale-reading-under-a-falling-chain",
  title: t("The reading of a scale under a falling chain", "下落链条下方秤的读数"),
  explanation: t(
    `${jetIdea.en}
A chain of mass per metre $\\lambda$ held with its lower end touching a scale pan and released falls freely, so when a length $x$ has landed the rest moves at $v = \\sqrt{2gx}$. The scale must support the weight already landed, $\\lambda gx$, **and** stop the stream of links arriving, $\\lambda v^2 = 2\\lambda gx$. So
$$N = 3\\lambda gx,$$
three times the weight of the chain on the pan.

> **Watch out.** The scale reads more than the weight that has landed: stopping the falling links takes a force too. And that force is $\\lambda v^2$, the momentum arriving each second, not $\\lambda v$.`,
    `${jetIdea["zh-CN"]}
每米质量为 $\\lambda$ 的链条下端刚好接触秤盘，释放后自由下落，所以当长 $x$ 的一段落到秤盘上时，其余部分以 $v = \\sqrt{2gx}$ 运动。秤既要支撑已经落下的重量 $\\lambda gx$，**又要**挡住不断落下的链节 $\\lambda v^2 = 2\\lambda gx$。所以
$$N = 3\\lambda gx$$
是秤盘上那段链条重量的三倍。

> **注意。** 秤的读数大于已落下部分的重量：挡住下落的链节也需要力。这个力是每秒到达的动量 $\\lambda v^2$，而不是 $\\lambda v$。`,
  ),
  cases: chainCases,
  figure: () => chainFigure(),
  make(c) {
    const lam = c.M / c.L;
    const N = 3 * lam * g * c.x;
    return {
      prompt: ask(
        `A uniform chain $${c.L}\\ \\mathrm{m}$ long with a mass of $${c.M}\\ \\mathrm{kg}$ is held vertically with its lower end just touching the pan of a scale, and is released. What does the scale read when $${c.x}\\ \\mathrm{m}$ of the chain has landed on it?`,
        `一根长 $${c.L}\\ \\mathrm{m}$、质量 $${c.M}\\ \\mathrm{kg}$ 的均匀链条竖直提着，下端刚好接触秤盘，然后释放。当 $${c.x}\\ \\mathrm{m}$ 长的链条落到秤盘上时，秤的读数是多少？`,
        takeG,
      ),
      answer: fq(N),
      unit: "N",
      mistakes: [
        {
          value: fq(lam * g * c.x),
          why: t(
            "That is only the weight on the pan; stopping the falling links takes a force too.",
            "那只是秤盘上的重量；挡住下落的链节也需要力。",
          ),
        },
        {
          value: fq(2 * lam * g * c.x),
          why: t(
            "That is only the force to stop the falling links; add the weight already on the pan.",
            "那只是挡住下落链节的力；还要加上秤盘上已有的重量。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\lambda = \\frac{${c.M}}{${c.L}} = ${sh(lam)}\\ \\mathrm{kg/m}$. The falling part moves at $v = \\sqrt{2 \\times 9.8 \\times ${c.x}} = ${sh(Math.sqrt(2 * g * c.x))}\\ \\mathrm{m/s}$, so stopping it takes $\\lambda v^2 = ${sh(2 * lam * g * c.x)}\\ \\mathrm{N}$, and the chain on the pan weighs $${sh(lam * g * c.x)}\\ \\mathrm{N}$.\n\n$N = ${sh(2 * lam * g * c.x)} + ${sh(lam * g * c.x)} \\approx ${qty(fq(N), "N")}$.`,
          `$\\lambda = \\frac{${c.M}}{${c.L}} = ${sh(lam)}\\ \\mathrm{kg/m}$。下落部分的速度为 $v = \\sqrt{2 \\times 9.8 \\times ${c.x}} = ${sh(Math.sqrt(2 * g * c.x))}\\ \\mathrm{m/s}$，挡住它需要 $\\lambda v^2 = ${sh(2 * lam * g * c.x)}\\ \\mathrm{N}$，秤盘上的链条重 $${sh(lam * g * c.x)}\\ \\mathrm{N}$。\n\n$N = ${sh(2 * lam * g * c.x)} + ${sh(lam * g * c.x)} \\approx ${qty(fq(N), "N")}$。`,
        ),
        t(
          `The reading is three times the weight on the pan, $3 \\times ${sh(lam * g * c.x)} = ${sh(N)}\\ \\mathrm{N}$, and when the last link lands it drops to the whole weight, $${sh(c.M * g)}\\ \\mathrm{N}$. ✓`,
          `读数是秤盘上重量的三倍，$3 \\times ${sh(lam * g * c.x)} = ${sh(N)}\\ \\mathrm{N}$；最后一节落下后，读数降为整根链条的重量 $${sh(c.M * g)}\\ \\mathrm{N}$。✓`,
        ),
      ),
    };
  },
});

/** forcesOfJetsAndFallingChains is the topic of the force a stream of matter exerts when it is stopped. */
export const forcesOfJetsAndFallingChains: TopicDef = {
  id: "forces-of-jets-and-falling-chains",
  title: t("Forces of Jets and Falling Chains", "水柱与下落链条的冲击力"),
  summary: t(
    "Find the force of a stream as the momentum it delivers each second: a water jet on a wall, a jet on a plate moving away, and a chain falling onto a scale.",
    "把物质流的冲击力看作它每秒带来的动量：水柱冲击墙面、冲击后退的平板，以及链条下落到秤上。",
  ),
  strand: "mechanics",
  prerequisites: ["impulse-by-integration"],
  encompasses: [],
  intro: t(
    "A fire hose can knock a person over; a turbine blade is pushed round by the water that strikes it; a chain falling onto a scale makes it read three times the weight that has landed. Each is a stream of matter being stopped, and the force is the momentum the stream delivers each second.",
    "消防水龙能把人冲倒；水冲击涡轮叶片推动它转动；链条落到秤上时，秤的读数是已落下部分重量的三倍。这些都是物质流被挡停的情形，冲击力等于物质流每秒带来的动量。",
  ),
  knowledgePoints: [jetWall, jetPlate, jetChain],
};

// Pivot forces on swinging rods

/** rodFigure draws a uniform rod on a pivot at angle a degrees above the horizontal, with a mass at its end when asked and the angle marked from the horizontal or the downward vertical. */
const rodFigure = (a: number, endMass: boolean, fromVertical: boolean) => {
  const [x0, y0] = [90, 130];
  const L = 110;
  const xe = x0 + L * Math.cos(deg(a));
  const ye = y0 - L * Math.sin(deg(a));
  const parts = [
    fromVertical
      ? `${ceiling(x0 - 20, x0 + 20, y0 - 34)}<path d="M${x0} ${y0 - 34} V${y0}" stroke-width="2"/>`
      : `<path d="M${x0 - 12} ${y0 + 22} L${x0} ${y0} L${x0 + 12} ${y0 + 22} Z"/><path d="M${x0 - 20} ${y0 + 22} H${x0 + 20}" stroke-width="2"/>`,
    `<path class="accent" d="M${x0} ${y0} L${r2(xe)} ${r2(ye)}" stroke-width="6" stroke-linecap="round"/>`,
    `<circle cx="${x0}" cy="${y0}" r="3.5" fill="currentColor"/>`,
  ];
  if (endMass)
    parts.push(`<circle class="accent" cx="${r2(xe)}" cy="${r2(ye)}" r="9" fill="currentColor"/>`, label(xe + 12, ye - 10, "m", "start"));
  if (fromVertical) {
    parts.push(
      `<path d="M${x0} ${y0} V${y0 + 70}" stroke-width="1" stroke-dasharray="3 3"/>`,
      arc(x0, y0, 34, 270, 360 + a),
      label(x0 + 46 * Math.cos(deg(270 + (90 + a) / 2)), y0 - 46 * Math.sin(deg(270 + (90 + a) / 2)) + 5, "φ"),
    );
  } else if (a !== 0) {
    parts.push(
      `<path d="M${x0} ${y0} H${x0 + 90}" stroke-width="1" stroke-dasharray="3 3"/>`,
      arc(x0, y0, 44, 0, a),
      label(x0 + 52 * Math.cos(deg(a / 2)) + 2, y0 - 52 * Math.sin(deg(a / 2)) + 5, "θ", "start"),
    );
  }
  parts.push(label((x0 + xe) / 2 - 10 * Math.sin(deg(a)), (y0 + ye) / 2 - 10 * Math.cos(deg(a)) - 4, "L"));
  return fig(
    svg(230, fromVertical ? 250 : 165, parts.join("")),
    fromVertical
      ? "A uniform rod of length L on a pivot at one end, held at rest at angle φ from the downward vertical before it is released."
      : endMass
        ? "A uniform rod of length L on a pivot at one end, held horizontal with a small mass m fixed to its far end."
        : "A uniform rod of length L on a pivot at one end, held at rest at angle θ above the horizontal.",
    fromVertical
      ? "长为 L 的均匀杆一端装在转轴上，释放前静止在与竖直向下方向成 φ 角的位置。"
      : endMass
        ? "长为 L 的均匀杆一端装在转轴上，保持水平，另一端固定着一个小物体 m。"
        : "长为 L 的均匀杆一端装在转轴上，静止在水平线上方 θ 角处。",
  );
};

const pivotIdea = t(
  `A pivot pushes on a swinging rod with whatever force makes the centre of mass move as Newton's second law demands:
$$\\vec{F}_{\\text{pivot}} + M\\vec{g} = M\\vec{a}_{\\text{cm}}.$$
The centre of mass, a distance $\\frac{L}{2}$ from the pivot, has a tangential acceleration $\\alpha\\frac{L}{2}$, with $\\alpha$ from the torque about the pivot, and a centripetal acceleration $\\omega^2\\frac{L}{2}$ towards the pivot, with $\\omega$ from energy. For a uniform rod about its end, $I = \\frac{1}{3}ML^2$.`,
  `转轴对摆动的杆施加的力，恰好使质心按牛顿第二定律运动：
$$\\vec{F}_{\\text{轴}} + M\\vec{g} = M\\vec{a}_{\\text{cm}}$$
质心离转轴 $\\frac{L}{2}$，它的切向加速度为 $\\alpha\\frac{L}{2}$，$\\alpha$ 由对转轴的力矩求出；向心加速度为 $\\omega^2\\frac{L}{2}$，指向转轴，$\\omega$ 由能量求出。均匀杆绕端点的转动惯量为 $I = \\frac{1}{3}ML^2$。`,
);

/** ReleaseCase is a uniform rod of M kg and L metres released from rest at θ° above the horizontal. */
interface ReleaseCase {
  readonly M: number;
  readonly L: number;
  readonly theta: number;
}

const releaseCases: readonly ReleaseCase[] = [
  { M: 2, L: 1, theta: 10 },
  { M: 3, L: 1.2, theta: 30 },
  { M: 1.5, L: 0.8, theta: 45 },
  { M: 4, L: 1.5, theta: 20 },
  { M: 2.5, L: 1, theta: 60 },
  { M: 5, L: 2, theta: 15 },
  { M: 1, L: 0.6, theta: 25 },
  { M: 6, L: 1.8, theta: 40 },
  { M: 3.5, L: 1.4, theta: 5 },
  { M: 0.8, L: 0.5, theta: 50 },
  { M: 4.5, L: 1.6, theta: 35 },
  { M: 2, L: 0.9, theta: 55 },
];

const pivotRelease = quantityKP({
  id: "force-at-the-pivot-when-a-rod-is-released",
  title: t("The force at the pivot the moment a rod is released", "杆刚释放时转轴受的力"),
  explanation: t(
    `${pivotIdea.en}
At the instant of release from rest at angle $\\theta$ above the horizontal, $\\omega = 0$, so there is no centripetal part. The torque $Mg\\frac{L}{2}\\cos\\theta$ gives $\\alpha = \\frac{3g\\cos\\theta}{2L}$, and the centre of mass accelerates at $\\frac{3}{4}g\\cos\\theta$ at right angles to the rod. So the pivot supplies $Mg\\sin\\theta$ along the rod and $Mg\\cos\\theta - \\frac{3}{4}Mg\\cos\\theta = \\frac{1}{4}Mg\\cos\\theta$ across it:
$$F = Mg\\sqrt{\\sin^2\\theta + \\frac{\\cos^2\\theta}{16}}.$$

> **Watch out.** The pivot force is not the weight: the rod starts to fall, so the pivot holds up less than $Mg$. Work along and across the rod; the component along it is not zero unless the rod is level.`,
    `${pivotIdea["zh-CN"]}
在水平线上方 $\\theta$ 角处由静止释放的瞬间，$\\omega = 0$，没有向心分量。力矩 $Mg\\frac{L}{2}\\cos\\theta$ 给出 $\\alpha = \\frac{3g\\cos\\theta}{2L}$，质心的加速度为 $\\frac{3}{4}g\\cos\\theta$，方向与杆垂直。所以转轴沿杆方向提供 $Mg\\sin\\theta$，垂直杆方向提供 $Mg\\cos\\theta - \\frac{3}{4}Mg\\cos\\theta = \\frac{1}{4}Mg\\cos\\theta$：
$$F = Mg\\sqrt{\\sin^2\\theta + \\frac{\\cos^2\\theta}{16}}$$

> **注意。** 转轴的力不等于重力：杆开始下落，所以转轴托住的力小于 $Mg$。要沿杆和垂直杆两个方向分析；除非杆水平，沿杆方向的分量不为零。`,
  ),
  cases: releaseCases,
  figure: (c) => rodFigure(c.theta, false, false),
  make(c) {
    const s = Math.sin(deg(c.theta));
    const co = Math.cos(deg(c.theta));
    const F = c.M * g * Math.sqrt(s * s + (co * co) / 16);
    return {
      prompt: ask(
        `A uniform rod of mass $${c.M}\\ \\mathrm{kg}$ and length $${c.L}\\ \\mathrm{m}$ turns freely about a horizontal axis through one end. It is held at rest at $${c.theta}^\\circ$ above the horizontal and released. What is the size of the force the axis exerts on the rod just after release?`,
        `质量 $${c.M}\\ \\mathrm{kg}$、长 $${c.L}\\ \\mathrm{m}$ 的均匀杆可绕过一端的水平轴自由转动。它静止在水平线上方 $${c.theta}^\\circ$ 处，然后释放。刚释放时轴对杆的作用力大小是多少？`,
        takeG,
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(c.M * g),
          why: t("The rod starts to fall, so the axis holds up less than its weight.", "杆开始下落，所以轴托住的力小于它的重力。"),
        },
        {
          value: fq((c.M * g * co) / 4),
          why: t(
            "That is only the part across the rod; add the part along it, $Mg\\sin\\theta$.",
            "那只是垂直杆的分量；还要加上沿杆的分量 $Mg\\sin\\theta$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\alpha = \\frac{3g\\cos ${c.theta}^\\circ}{2 \\times ${c.L}} = ${sh((3 * g * co) / (2 * c.L))}\\ \\mathrm{rad/s^2}$, so the centre of mass accelerates at $\\alpha\\frac{L}{2} = ${sh(0.75 * g * co)}\\ \\mathrm{m/s^2}$ across the rod. Across: $F_\\perp = ${sh(c.M * g * co)} - ${c.M} \\times ${sh(0.75 * g * co)} = ${sh((c.M * g * co) / 4)}\\ \\mathrm{N}$. Along: $F_\\parallel = Mg\\sin ${c.theta}^\\circ = ${sh(c.M * g * s)}\\ \\mathrm{N}$.\n\n$F = \\sqrt{${sh(c.M * g * s)}^2 + ${sh((c.M * g * co) / 4)}^2} \\approx ${qty(fq(F), "N")}$.`,
          `$\\alpha = \\frac{3g\\cos ${c.theta}^\\circ}{2 \\times ${c.L}} = ${sh((3 * g * co) / (2 * c.L))}\\ \\mathrm{rad/s^2}$，所以质心垂直杆方向的加速度为 $\\alpha\\frac{L}{2} = ${sh(0.75 * g * co)}\\ \\mathrm{m/s^2}$。垂直杆方向：$F_\\perp = ${sh(c.M * g * co)} - ${c.M} \\times ${sh(0.75 * g * co)} = ${sh((c.M * g * co) / 4)}\\ \\mathrm{N}$。沿杆方向：$F_\\parallel = Mg\\sin ${c.theta}^\\circ = ${sh(c.M * g * s)}\\ \\mathrm{N}$。\n\n$F = \\sqrt{${sh(c.M * g * s)}^2 + ${sh((c.M * g * co) / 4)}^2} \\approx ${qty(fq(F), "N")}$。`,
        ),
        t(
          `The length does not matter, and the force lies between the level-rod value $\\frac{Mg}{4} = ${sh((c.M * g) / 4)}\\ \\mathrm{N}$ and the weight $${sh(c.M * g)}\\ \\mathrm{N}$. ✓`,
          `长度不影响结果，这个力介于杆水平时的 $\\frac{Mg}{4} = ${sh((c.M * g) / 4)}\\ \\mathrm{N}$ 与重力 $${sh(c.M * g)}\\ \\mathrm{N}$ 之间。✓`,
        ),
      ),
    };
  },
});

/** SwingCase is a uniform rod of M kg and L metres released from rest at φ° from the downward vertical. */
interface SwingCase {
  readonly M: number;
  readonly L: number;
  readonly phi: number;
}

const swingCases: readonly SwingCase[] = [
  { M: 2, L: 1, phi: 90 },
  { M: 3, L: 1.2, phi: 60 },
  { M: 1.5, L: 0.8, phi: 120 },
  { M: 4, L: 1.5, phi: 45 },
  { M: 2.5, L: 1, phi: 150 },
  { M: 5, L: 2, phi: 30 },
  { M: 1, L: 0.6, phi: 90 },
  { M: 6, L: 1.8, phi: 75 },
  { M: 3.5, L: 1.4, phi: 135 },
  { M: 0.8, L: 0.5, phi: 100 },
  { M: 4.5, L: 1.6, phi: 165 },
  { M: 2, L: 0.9, phi: 40 },
];

const pivotBottom = quantityKP({
  id: "force-at-the-pivot-at-the-bottom-of-a-swing",
  title: t("The force at the pivot at the bottom of the swing", "摆到最低点时转轴受的力"),
  explanation: t(
    `${pivotIdea.en}
Released from rest at angle $\\phi$ from the downward vertical, the centre of mass falls $\\frac{L}{2}(1 - \\cos\\phi)$, so at the bottom $\\frac{1}{2}\\cdot\\frac{1}{3}ML^2\\omega^2 = Mg\\frac{L}{2}(1 - \\cos\\phi)$ and $\\omega^2 = \\frac{3g(1 - \\cos\\phi)}{L}$. There the weight has no torque, so $\\alpha = 0$, and the centre of mass accelerates straight up at $\\omega^2\\frac{L}{2}$:
$$F = Mg + M\\omega^2\\frac{L}{2} = Mg\\left[1 + \\frac{3}{2}(1 - \\cos\\phi)\\right].$$
From the horizontal, $F = \\frac{5}{2}Mg$.

> **Watch out.** The centre of mass circles at radius $\\frac{L}{2}$, not $L$. And use $I = \\frac{1}{3}ML^2$ for the energy: treating the rod as a point mass at its centre gives too large a speed.`,
    `${pivotIdea["zh-CN"]}
从与竖直向下方向成 $\\phi$ 角处由静止释放，质心下降 $\\frac{L}{2}(1 - \\cos\\phi)$，所以在最低点 $\\frac{1}{2}\\cdot\\frac{1}{3}ML^2\\omega^2 = Mg\\frac{L}{2}(1 - \\cos\\phi)$，$\\omega^2 = \\frac{3g(1 - \\cos\\phi)}{L}$。此处重力没有力矩，$\\alpha = 0$，质心的加速度竖直向上，为 $\\omega^2\\frac{L}{2}$：
$$F = Mg + M\\omega^2\\frac{L}{2} = Mg\\left[1 + \\frac{3}{2}(1 - \\cos\\phi)\\right]$$
从水平位置释放时，$F = \\frac{5}{2}Mg$。

> **注意。** 质心做圆周运动的半径是 $\\frac{L}{2}$，不是 $L$。算能量时要用 $I = \\frac{1}{3}ML^2$：把杆当作集中在中点的质点会得出过大的速度。`,
  ),
  cases: swingCases,
  figure: (c) => rodFigure(c.phi - 90, false, true),
  make(c) {
    const k = 1 - Math.cos(deg(c.phi));
    const w2 = (3 * g * k) / c.L;
    const F = c.M * g * (1 + 1.5 * k);
    return {
      prompt: ask(
        `A uniform rod of mass $${c.M}\\ \\mathrm{kg}$ and length $${c.L}\\ \\mathrm{m}$ turns freely about a horizontal axis through one end. It is released from rest at $${c.phi}^\\circ$ from the downward vertical. What force does the axis exert on the rod as it swings through the lowest point?`,
        `质量 $${c.M}\\ \\mathrm{kg}$、长 $${c.L}\\ \\mathrm{m}$ 的均匀杆可绕过一端的水平轴自由转动。它从与竖直向下方向成 $${c.phi}^\\circ$ 角处由静止释放。摆过最低点时轴对杆的作用力是多少？`,
        takeG,
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(c.M * g),
          why: t(
            "At the bottom the centre of mass is moving in a circle; the axis must also supply the centripetal force.",
            "在最低点质心在做圆周运动；轴还要提供向心力。",
          ),
        },
        {
          value: fq(c.M * g * (1 + 3 * k)),
          why: t("The centre of mass circles at radius $\\frac{L}{2}$, not $L$.", "质心做圆周运动的半径是 $\\frac{L}{2}$，不是 $L$。"),
        },
        {
          value: fq(c.M * g * (1 + 2 * k)),
          why: t(
            "That treats the rod as a point mass at its centre; use $I = \\frac{1}{3}ML^2$.",
            "那是把杆当作集中在中点的质点；要用 $I = \\frac{1}{3}ML^2$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Energy: $\\omega^2 = \\frac{3g(1 - \\cos ${c.phi}^\\circ)}{L} = \\frac{3 \\times 9.8 \\times ${sh(k)}}{${c.L}} = ${sh(w2)}\\ \\mathrm{rad^2/s^2}$. The centre of mass accelerates upwards at $\\omega^2\\frac{L}{2} = ${sh((w2 * c.L) / 2)}\\ \\mathrm{m/s^2}$.\n\n$F = ${c.M}(9.8 + ${sh((w2 * c.L) / 2)}) \\approx ${qty(fq(F), "N")}$.`,
          `由能量：$\\omega^2 = \\frac{3g(1 - \\cos ${c.phi}^\\circ)}{L} = \\frac{3 \\times 9.8 \\times ${sh(k)}}{${c.L}} = ${sh(w2)}\\ \\mathrm{rad^2/s^2}$。质心向上的加速度为 $\\omega^2\\frac{L}{2} = ${sh((w2 * c.L) / 2)}\\ \\mathrm{m/s^2}$。\n\n$F = ${c.M}(9.8 + ${sh((w2 * c.L) / 2)}) \\approx ${qty(fq(F), "N")}$。`,
        ),
        t(
          `The length cancels: $\\frac{F}{Mg} = 1 + 1.5 \\times ${sh(k)} = ${sh(F / (c.M * g))}$, which is $2.5$ for a release from the horizontal. ✓`,
          `长度约去了：$\\frac{F}{Mg} = 1 + 1.5 \\times ${sh(k)} = ${sh(F / (c.M * g))}$；从水平位置释放时为 $2.5$。✓`,
        ),
      ),
    };
  },
});

/** LoadedRodCase is a uniform rod of M kg and L metres with a small mass of m kg at its far end, released level. */
interface LoadedRodCase {
  readonly M: number;
  readonly m: number;
  readonly L: number;
}

const loadedRodCases: readonly LoadedRodCase[] = [
  { M: 2, m: 1, L: 1 },
  { M: 3, m: 0.5, L: 1.2 },
  { M: 1, m: 1, L: 0.8 },
  { M: 4, m: 2, L: 1.5 },
  { M: 1.5, m: 3, L: 1 },
  { M: 5, m: 1, L: 2 },
  { M: 2.5, m: 2.5, L: 1.1 },
  { M: 0.6, m: 0.4, L: 0.5 },
  { M: 6, m: 4, L: 1.8 },
  { M: 3, m: 3, L: 1.4 },
  { M: 2, m: 4, L: 0.9 },
  { M: 8, m: 2, L: 2.2 },
];

const pivotLoaded = quantityKP({
  id: "force-at-the-pivot-of-a-loaded-rod-at-release",
  title: t("The force at the pivot of a loaded rod at release", "带端部重物的杆释放时转轴受的力"),
  explanation: t(
    `${pivotIdea.en}
With a small mass $m$ at the far end of a level rod, take torques about the pivot for the whole body:
$$\\alpha = \\frac{g\\left(\\frac{M}{2} + m\\right)L}{\\left(\\frac{M}{3} + m\\right)L^2}.$$
The rod's centre accelerates down at $\\alpha\\frac{L}{2}$ and the end mass at $\\alpha L$, so
$$F = (M + m)g - \\alpha L\\left(\\frac{M}{2} + m\\right).$$

> **Watch out.** The end mass falls faster than the rod's centre, so the two parts have different accelerations. Write the force law for the whole body with each part's own acceleration, or use its centre of mass; the rule $F = \\frac{Mg}{4}$ is for a bare rod only.`,
    `${pivotIdea["zh-CN"]}
水平杆的远端有一个小物体 $m$ 时，对整个物体取对转轴的力矩：
$$\\alpha = \\frac{g\\left(\\frac{M}{2} + m\\right)L}{\\left(\\frac{M}{3} + m\\right)L^2}$$
杆的中点向下的加速度为 $\\alpha\\frac{L}{2}$，端部物体为 $\\alpha L$，所以
$$F = (M + m)g - \\alpha L\\left(\\frac{M}{2} + m\\right)$$

> **注意。** 端部物体比杆的中点下落得快，两部分的加速度不同。要对整个物体列方程，每部分用各自的加速度，或者用它的质心；$F = \\frac{Mg}{4}$ 只适用于光杆。`,
  ),
  cases: loadedRodCases,
  figure: () => rodFigure(0, true, false),
  make(c) {
    const alpha = (g * (c.M / 2 + c.m)) / ((c.M / 3 + c.m) * c.L);
    const F = (c.M + c.m) * g - alpha * c.L * (c.M / 2 + c.m);
    return {
      prompt: ask(
        `A uniform rod of mass $${c.M}\\ \\mathrm{kg}$ and length $${c.L}\\ \\mathrm{m}$ turns freely about a horizontal axis through one end, and a small $${c.m}\\ \\mathrm{kg}$ mass is fixed to its other end. The rod is held horizontal and released. What force does the axis exert on the rod just after release?`,
        `质量 $${c.M}\\ \\mathrm{kg}$、长 $${c.L}\\ \\mathrm{m}$ 的均匀杆可绕过一端的水平轴自由转动，另一端固定着 $${c.m}\\ \\mathrm{kg}$ 的小物体。杆保持水平后释放。刚释放时轴对杆的作用力是多少？`,
        takeG,
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(((c.M + c.m) * g) / 4),
          why: t("A quarter of the weight holds only for a bare rod.", "四分之一的重量只适用于光杆。"),
        },
        {
          value: fq((c.M * g) / 4),
          why: t(
            "The end mass changes both the torque and the moment of inertia; include it.",
            "端部物体既改变力矩又改变转动惯量；要算上它。",
          ),
        },
        {
          value: fq((c.M + c.m) * g - (c.M + c.m) * alpha * (c.L / 2)),
          why: t(
            "The end mass is at $L$, not $\\frac{L}{2}$, and falls at $\\alpha L$.",
            "端部物体在 $L$ 处而不是 $\\frac{L}{2}$ 处，它的加速度为 $\\alpha L$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Torque $= \\left(${c.M} \\times \\frac{${c.L}}{2} + ${c.m} \\times ${c.L}\\right) \\times 9.8 = ${sh(g * (c.M / 2 + c.m) * c.L)}\\ \\mathrm{N \\cdot m}$ and $I = \\left(\\frac{${c.M}}{3} + ${c.m}\\right) \\times ${c.L}^2 = ${sh((c.M / 3 + c.m) * c.L ** 2)}\\ \\mathrm{kg \\cdot m^2}$, so $\\alpha = ${sh(alpha)}\\ \\mathrm{rad/s^2}$.\n\nThe rod's centre accelerates at $${sh((alpha * c.L) / 2)}\\ \\mathrm{m/s^2}$ and the end mass at $${sh(alpha * c.L)}\\ \\mathrm{m/s^2}$: $F = ${sh((c.M + c.m) * g)} - (${c.M} \\times ${sh((alpha * c.L) / 2)} + ${c.m} \\times ${sh(alpha * c.L)}) \\approx ${qty(fq(F), "N")}$.`,
          `力矩 $= \\left(${c.M} \\times \\frac{${c.L}}{2} + ${c.m} \\times ${c.L}\\right) \\times 9.8 = ${sh(g * (c.M / 2 + c.m) * c.L)}\\ \\mathrm{N \\cdot m}$，$I = \\left(\\frac{${c.M}}{3} + ${c.m}\\right) \\times ${c.L}^2 = ${sh((c.M / 3 + c.m) * c.L ** 2)}\\ \\mathrm{kg \\cdot m^2}$，所以 $\\alpha = ${sh(alpha)}\\ \\mathrm{rad/s^2}$。\n\n杆中点的加速度为 $${sh((alpha * c.L) / 2)}\\ \\mathrm{m/s^2}$，端部物体为 $${sh(alpha * c.L)}\\ \\mathrm{m/s^2}$：$F = ${sh((c.M + c.m) * g)} - (${c.M} \\times ${sh((alpha * c.L) / 2)} + ${c.m} \\times ${sh(alpha * c.L)}) \\approx ${qty(fq(F), "N")}$。`,
        ),
        t(
          `The end falls at $${sh(alpha * c.L)}\\ \\mathrm{m/s^2}$, more than $g$, so the rod pulls the end mass down; the axis force is still upward and less than the weight $${sh((c.M + c.m) * g)}\\ \\mathrm{N}$. ✓`,
          `端部的加速度为 $${sh(alpha * c.L)}\\ \\mathrm{m/s^2}$，大于 $g$，所以杆在把端部物体往下拉；轴的作用力仍然向上，并小于总重力 $${sh((c.M + c.m) * g)}\\ \\mathrm{N}$。✓`,
        ),
      ),
    };
  },
});

/** pivotForcesOnSwingingRods is the topic of the force a pivot exerts on a rod as it is released and as it swings. */
export const pivotForcesOnSwingingRods: TopicDef = {
  id: "pivot-forces-on-swinging-rods",
  title: t("Pivot Forces on Swinging Rods", "摆动杆的转轴受力"),
  summary: t(
    "Apply Newton's second law to the centre of mass of a pivoted rod: the pivot force at release, at the bottom of the swing, and for a rod with a mass on its end.",
    "对有转轴的杆的质心用牛顿第二定律：释放瞬间、摆到最低点时，以及杆端带重物时转轴受的力。",
  ),
  strand: "mechanics",
  prerequisites: ["rods-swinging-on-a-pivot"],
  encompasses: [],
  intro: t(
    "A drawbridge's hinges and a gate's pins must carry more than the static weight when the structure swings. The force at a pivot is whatever makes the centre of mass move as Newton's second law requires: less than the weight as a rod begins to fall, more than the weight as it swings through the bottom.",
    "吊桥的铰链、大门的销轴在结构摆动时承受的不只是静止时的重量。转轴的力恰好使质心按牛顿第二定律运动：杆开始下落时小于重力，摆过最低点时大于重力。",
  ),
  knowledgePoints: [pivotRelease, pivotBottom, pivotLoaded],
};

// Yo-yos and spools

/** yoyoFigure draws a yo-yo of outer radius R falling as its string unwinds from an axle of radius r, the string held fixed above. */
const yoyoFigure = (R: number, r: number) => {
  const s = 60 / R;
  const [cx, cy] = [120, 140];
  const body = [
    ceiling(90, 150, 20),
    `<path d="M${r2(cx - r * s)} 20 V${cy}"/>`,
    `<circle class="accent" cx="${cx}" cy="${cy}" r="${r2(R * s)}"/>`,
    `<circle cx="${cx}" cy="${cy}" r="${r2(r * s)}"/>`,
    `<circle cx="${cx}" cy="${cy}" r="2" fill="currentColor"/>`,
    `<path d="M${cx} ${cy} L${r2(cx + R * s * Math.SQRT1_2)} ${r2(cy + R * s * Math.SQRT1_2)}" stroke-width="1"/>`,
    label(cx + R * s * 0.42 + 6, cy + R * s * 0.42 - 2, "R", "start"),
    `<path d="M${cx} ${cy} H${r2(cx + r * s)}" stroke-width="1"/>`,
    label(cx + r * s + 4, cy - 4, "r", "start"),
  ].join("");
  return fig(
    svg(240, 215, body),
    "A yo-yo: a disc of radius R with a string wound round its axle of radius r. The string runs straight up from the side of the axle to a fixed support.",
    "溜溜球：半径为 R 的圆盘，绳绕在半径为 r 的轴上。绳从轴的一侧竖直向上连到固定支架上。",
  );
};

/** YoyoCase is a yo-yo of m kg treated as a uniform disc of radius R centimetres, its string on an axle of radius r cm. */
interface YoyoCase {
  readonly m: number;
  readonly R: number;
  readonly r: number;
}

const yoyoCases: readonly YoyoCase[] = [
  { m: 0.1, R: 3, r: 0.5 },
  { m: 0.05, R: 4, r: 1 },
  { m: 0.2, R: 5, r: 1 },
  { m: 0.08, R: 3, r: 0.7 },
  { m: 0.06, R: 2.5, r: 0.4 },
  { m: 0.3, R: 6, r: 2 },
  { m: 0.12, R: 3.5, r: 0.5 },
  { m: 0.15, R: 4, r: 0.9 },
  { m: 0.25, R: 5, r: 2 },
  { m: 0.04, R: 2, r: 0.6 },
  { m: 0.1, R: 4.5, r: 0.6 },
  { m: 0.18, R: 3, r: 1.5 },
];

const yoyoIdea = t(
  `A yo-yo falls while its string unwinds from the axle. The string, held still at the top, makes the axle roll down it without slipping, so $a = \\alpha r$, where $r$ is the axle's radius. With tension $T$ up and weight $mg$ down,
$$mg - T = ma, \\qquad Tr = I\\alpha = \\frac{Ia}{r},$$
so
$$a = \\frac{g}{1 + \\frac{I}{mr^2}}.$$
For a uniform disc of radius $R$, $I = \\frac{1}{2}mR^2$ and $\\frac{I}{mr^2} = \\frac{R^2}{2r^2}$.`,
  `溜溜球下落时绳从轴上展开。绳的上端固定，使轴沿绳无滑动地滚下，所以 $a = \\alpha r$，$r$ 是轴的半径。张力 $T$ 向上，重力 $mg$ 向下，
$$mg - T = ma, \\qquad Tr = I\\alpha = \\frac{Ia}{r}$$
所以
$$a = \\frac{g}{1 + \\frac{I}{mr^2}}$$
对半径为 $R$ 的均匀圆盘，$I = \\frac{1}{2}mR^2$，$\\frac{I}{mr^2} = \\frac{R^2}{2r^2}$。`,
);

const yoyoText = (c: YoyoCase) =>
  t(
    `A yo-yo of mass $${c.m}\\ \\mathrm{kg}$ can be treated as a uniform disc of radius $${c.R}\\ \\mathrm{cm}$. Its string is wound round an axle of radius $${c.r}\\ \\mathrm{cm}$, and the top of the string is held still as the yo-yo falls.`,
    `质量 $${c.m}\\ \\mathrm{kg}$ 的溜溜球可视为半径 $${c.R}\\ \\mathrm{cm}$ 的均匀圆盘。绳绕在半径 $${c.r}\\ \\mathrm{cm}$ 的轴上，溜溜球下落时绳的上端保持不动。`,
  );

const yoyoK = (c: YoyoCase) => c.R ** 2 / (2 * c.r ** 2);

const yoyoAccel = quantityKP({
  id: "acceleration-of-a-falling-yo-yo",
  title: t("The acceleration of a falling yo-yo", "下落的溜溜球的加速度"),
  explanation: t(
    `${yoyoIdea.en}
A thin axle makes $\\frac{I}{mr^2}$ large, so a yo-yo falls slowly and spins fast.

> **Watch out.** The string leaves the axle, not the rim, so use the axle's radius $r$ in $a = \\alpha r$ and in the torque. With the string round the rim, the answer would be $\\frac{2}{3}g$ whatever the size.`,
    `${yoyoIdea["zh-CN"]}
轴很细时 $\\frac{I}{mr^2}$ 很大，所以溜溜球下落得慢、转得快。

> **注意。** 绳是从轴上而不是从边缘展开的，所以在 $a = \\alpha r$ 和力矩中都要用轴的半径 $r$。如果绳绕在边缘上，无论大小答案都是 $\\frac{2}{3}g$。`,
  ),
  cases: yoyoCases,
  figure: (c) => yoyoFigure(c.R, c.r),
  make(c) {
    const k = yoyoK(c);
    const a = g / (1 + k);
    return {
      prompt: ask(`${yoyoText(c).en} What is its acceleration?`, `${yoyoText(c)["zh-CN"]}它的加速度是多少？`, takeG),
      answer: fq(a),
      unit: "m/s^2",
      mistakes: [
        {
          value: fq((2 * g) / 3),
          why: t(
            "That is for a string round the rim; this one leaves the thinner axle.",
            "那是绳绕在边缘上的情形；这里绳从较细的轴上展开。",
          ),
        },
        {
          value: fq(g),
          why: t("The string's tension slows the fall and spins the yo-yo.", "绳的张力使下落变慢并使溜溜球转动。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\frac{I}{mr^2} = \\frac{R^2}{2r^2} = \\frac{${c.R}^2}{2 \\times ${c.r}^2} = ${sh(k)}$.\n\n$a = \\frac{9.8}{1 + ${sh(k)}} \\approx ${qty(fq(a), "m/s^2")}$.`,
          `$\\frac{I}{mr^2} = \\frac{R^2}{2r^2} = \\frac{${c.R}^2}{2 \\times ${c.r}^2} = ${sh(k)}$。\n\n$a = \\frac{9.8}{1 + ${sh(k)}} \\approx ${qty(fq(a), "m/s^2")}$。`,
        ),
        t(
          `Then $T = m(g - a) = ${sh(c.m * (g - a))}\\ \\mathrm{N}$, and $Tr = ${sh(c.m * (g - a) * (c.r / 100))}\\ \\mathrm{N \\cdot m}$ equals $I\\frac{a}{r} = ${sh(0.5 * c.m * (c.R / 100) ** 2 * (a / (c.r / 100)))}\\ \\mathrm{N \\cdot m}$. ✓`,
          `于是 $T = m(g - a) = ${sh(c.m * (g - a))}\\ \\mathrm{N}$，而 $Tr = ${sh(c.m * (g - a) * (c.r / 100))}\\ \\mathrm{N \\cdot m}$ 等于 $I\\frac{a}{r} = ${sh(0.5 * c.m * (c.R / 100) ** 2 * (a / (c.r / 100)))}\\ \\mathrm{N \\cdot m}$。✓`,
        ),
      ),
    };
  },
});

const yoyoTension = quantityKP({
  id: "tension-in-a-yo-yo-string",
  title: t("The tension in a yo-yo's string", "溜溜球绳中的张力"),
  explanation: t(
    `${yoyoIdea.en}
The tension follows from the force law, $T = m(g - a)$, or directly:
$$T = mg\\,\\frac{I/(mr^2)}{1 + I/(mr^2)}.$$
With a thin axle it is nearly the whole weight: the string holds the yo-yo almost still while it spins up.

> **Watch out.** The tension is not $mg$, since the yo-yo accelerates down, and not $ma$, which leaves out gravity. Find $a$ first, with the axle's radius.`,
    `${yoyoIdea["zh-CN"]}
由力的方程得到张力 $T = m(g - a)$，或直接写成
$$T = mg\\,\\frac{I/(mr^2)}{1 + I/(mr^2)}$$
轴很细时张力几乎等于全部重力：溜溜球在加速转动时，绳几乎把它托住不动。

> **注意。** 张力不是 $mg$，因为溜溜球在向下加速；也不是 $ma$，那漏掉了重力。先用轴的半径求出 $a$。`,
  ),
  cases: yoyoCases,
  figure: (c) => yoyoFigure(c.R, c.r),
  make(c) {
    const k = yoyoK(c);
    const a = g / (1 + k);
    const T = c.m * (g - a);
    return {
      prompt: ask(`${yoyoText(c).en} What is the tension in the string?`, `${yoyoText(c)["zh-CN"]}绳中的张力是多少？`, takeG),
      answer: fq(T),
      unit: "N",
      mistakes: [
        {
          value: fq(c.m * g),
          why: t("The yo-yo accelerates downwards, so the tension is less than its weight.", "溜溜球在向下加速，所以张力小于它的重力。"),
        },
        {
          value: fq(c.m * a),
          why: t("$ma$ is the net force; the tension is $m(g - a)$.", "$ma$ 是合力；张力是 $m(g - a)$。"),
        },
        {
          value: fq((c.m * g) / 3),
          why: t("That is for a string round the rim; use the axle's radius.", "那是绳绕在边缘上的情形；要用轴的半径。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\frac{I}{mr^2} = \\frac{${c.R}^2}{2 \\times ${c.r}^2} = ${sh(k)}$, so $a = \\frac{9.8}{1 + ${sh(k)}} = ${sh(a)}\\ \\mathrm{m/s^2}$.\n\n$T = ${c.m}(9.8 - ${sh(a)}) \\approx ${qty(fq(T), "N")}$.`,
          `$\\frac{I}{mr^2} = \\frac{${c.R}^2}{2 \\times ${c.r}^2} = ${sh(k)}$，所以 $a = \\frac{9.8}{1 + ${sh(k)}} = ${sh(a)}\\ \\mathrm{m/s^2}$。\n\n$T = ${c.m}(9.8 - ${sh(a)}) \\approx ${qty(fq(T), "N")}$。`,
        ),
        t(
          `The tension is $\\frac{${sh(k)}}{${sh(1 + k)}} = ${sh(k / (1 + k))}$ of the weight $${sh(c.m * g)}\\ \\mathrm{N}$, between $\\frac{1}{3}$ and $1$, as a yo-yo's must be. ✓`,
          `张力是重力 $${sh(c.m * g)}\\ \\mathrm{N}$ 的 $\\frac{${sh(k)}}{${sh(1 + k)}} = ${sh(k / (1 + k))}$，介于 $\\frac{1}{3}$ 与 $1$ 之间，溜溜球理应如此。✓`,
        ),
      ),
    };
  },
});

/** spoolFigure draws a spool of outer radius R on the ground, pulled by a thread that leaves the bottom of its axle of radius r horizontally. */
const spoolFigure = (R: number, r: number) => {
  const s = 70 / R;
  const [cx, cy] = [100, 165 - R * s];
  const yb = cy + r * s;
  const body = [
    ground(20, 280, 165),
    `<circle class="accent" cx="${cx}" cy="${r2(cy)}" r="${r2(R * s)}"/>`,
    `<circle cx="${cx}" cy="${r2(cy)}" r="${r2(r * s)}"/>`,
    `<circle cx="${cx}" cy="${r2(cy)}" r="2" fill="currentColor"/>`,
    `<path d="M${cx} ${r2(yb)} H230"/>`,
    arrow(230, yb, 270, yb),
    label(262, yb - 8, "F"),
    `<path d="M${cx} ${r2(cy)} L${r2(cx - R * s * Math.SQRT1_2)} ${r2(cy - R * s * Math.SQRT1_2)}" stroke-width="1"/>`,
    label(cx - R * s * 0.4 + 9, cy - R * s * 0.4 - 7, "R"),
    `<path d="M${cx} ${r2(cy)} V${r2(cy - r * s)}" stroke-width="1"/>`,
    label(cx + 5, cy - (r * s) / 2 + 4, "r", "start"),
  ].join("");
  return fig(
    svg(290, 180, body),
    "A spool of outer radius R stands on a horizontal floor. A thread wound on its axle of radius r leaves the bottom of the axle horizontally and is pulled with force F.",
    "外半径为 R 的线轴立在水平地面上。绕在半径为 r 的轴上的线从轴的底部水平引出，用力 F 拉。",
  );
};

/** SpoolCase is a spool of M kg treated as a uniform disc of radius R centimetres, pulled with F newtons by a thread from the bottom of an axle of radius r cm. */
interface SpoolCase {
  readonly M: number;
  readonly R: number;
  readonly r: number;
  readonly F: number;
}

const spoolCases: readonly SpoolCase[] = [
  { M: 0.5, R: 4, r: 2, F: 2 },
  { M: 1, R: 5, r: 2, F: 3 },
  { M: 2, R: 6, r: 3, F: 5 },
  { M: 0.8, R: 5, r: 1, F: 2.5 },
  { M: 1.5, R: 8, r: 4, F: 6 },
  { M: 0.3, R: 3, r: 1, F: 1 },
  { M: 3, R: 10, r: 5, F: 9 },
  { M: 0.6, R: 4, r: 1.5, F: 1.8 },
  { M: 1.2, R: 6, r: 2, F: 4 },
  { M: 2.5, R: 9, r: 3, F: 7 },
  { M: 0.4, R: 5, r: 2.5, F: 1.2 },
  { M: 1, R: 7, r: 3, F: 2 },
];

const spoolAccel = quantityKP({
  id: "acceleration-of-a-spool-pulled-by-its-thread",
  title: t("The acceleration of a spool pulled by its thread", "被线拉动的线轴的加速度"),
  explanation: t(
    `A spool on a floor, pulled by a thread from the bottom of its axle, rolls towards the pull. Let friction $f$ act backwards at the floor. For a spool rolling without slipping, $a = \\alpha R$, and
$$F - f = Ma, \\qquad fR - Fr = I\\alpha.$$
With $I = \\frac{1}{2}MR^2$ for a uniform disc,
$$a = \\frac{F\\left(1 - \\frac{r}{R}\\right)}{\\frac{3}{2}M}.$$
The thread's torque about the centre opposes the roll, so the closer $r$ is to $R$, the less the spool accelerates.

> **Watch out.** Friction is not negligible: it is what makes the spool roll, and its torque matters. Taking torques about the contact point is quicker: $Fr$ there is replaced by $F(R - r)$, and $I$ about the contact point is $\\frac{3}{2}MR^2$.`,
    `放在地面上的线轴，线从轴的底部引出被拉动时，线轴朝拉力方向滚动。设地面的摩擦力 $f$ 向后。线轴无滑动地滚动时 $a = \\alpha R$，
$$F - f = Ma, \\qquad fR - Fr = I\\alpha$$
对均匀圆盘 $I = \\frac{1}{2}MR^2$，
$$a = \\frac{F\\left(1 - \\frac{r}{R}\\right)}{\\frac{3}{2}M}$$
线对中心的力矩阻碍滚动，所以 $r$ 越接近 $R$，线轴的加速度越小。

> **注意。** 摩擦力不能忽略：正是它使线轴滚动，它的力矩也起作用。对接触点取力矩更快：那里的力矩是 $F(R - r)$，绕接触点的转动惯量是 $\\frac{3}{2}MR^2$。`,
  ),
  cases: spoolCases,
  figure: (c) => spoolFigure(c.R, c.r),
  make(c) {
    const a = (c.F * (1 - c.r / c.R)) / (1.5 * c.M);
    return {
      prompt: ask(
        `A spool of mass $${c.M}\\ \\mathrm{kg}$, which can be treated as a uniform disc of radius $${c.R}\\ \\mathrm{cm}$, stands on a rough floor. A thread wound on its axle, of radius $${c.r}\\ \\mathrm{cm}$, leaves the bottom of the axle horizontally and is pulled with a force of $${c.F}\\ \\mathrm{N}$. The spool rolls without slipping. What is its acceleration?`,
        `质量 $${c.M}\\ \\mathrm{kg}$ 的线轴可视为半径 $${c.R}\\ \\mathrm{cm}$ 的均匀圆盘，立在粗糙地面上。绕在半径 $${c.r}\\ \\mathrm{cm}$ 的轴上的线从轴的底部水平引出，用 $${c.F}\\ \\mathrm{N}$ 的力拉。线轴无滑动地滚动。它的加速度是多少？`,
      ),
      answer: fq(a),
      unit: "m/s^2",
      mistakes: [
        {
          value: fq(c.F / c.M),
          why: t("Friction acts too, and part of the effort goes into turning.", "摩擦力也在作用，并且一部分作用用于使线轴转动。"),
        },
        {
          value: fq((c.F * (1 + c.r / c.R)) / (1.5 * c.M)),
          why: t(
            "That is for a thread from the top of the axle; from the bottom its torque opposes the roll.",
            "那是线从轴的顶部引出的情形；从底部引出时它的力矩阻碍滚动。",
          ),
        },
        {
          value: fq(c.F / (1.5 * c.M)),
          why: t("The thread acts at radius $r$ below the centre, not at the centre.", "线作用在中心下方半径 $r$ 处，而不是作用在中心。"),
        },
      ],
      solution: withCheck(
        t(
          `About the contact point, the thread's force has lever arm $R - r = ${sh(c.R - c.r)}\\ \\mathrm{cm}$ and $I_P = \\frac{3}{2}MR^2$. So $F(R - r) = \\frac{3}{2}MR^2\\frac{a}{R}$.\n\n$a = \\frac{${c.F}(1 - ${sh(c.r / c.R)})}{1.5 \\times ${c.M}} \\approx ${qty(fq(a), "m/s^2")}$.`,
          `对接触点，线的拉力的力臂为 $R - r = ${sh(c.R - c.r)}\\ \\mathrm{cm}$，$I_P = \\frac{3}{2}MR^2$。所以 $F(R - r) = \\frac{3}{2}MR^2\\frac{a}{R}$。\n\n$a = \\frac{${c.F}(1 - ${sh(c.r / c.R)})}{1.5 \\times ${c.M}} \\approx ${qty(fq(a), "m/s^2")}$。`,
        ),
        t(
          `Then friction is $f = F - Ma = ${sh(c.F - c.M * a)}\\ \\mathrm{N}$ backwards, and about the centre $fR - Fr = ${sh(((c.F - c.M * a) * c.R - c.F * c.r) / 100)}\\ \\mathrm{N \\cdot m} = \\frac{1}{2}MRa$. ✓`,
          `于是摩擦力 $f = F - Ma = ${sh(c.F - c.M * a)}\\ \\mathrm{N}$，方向向后；对中心 $fR - Fr = ${sh(((c.F - c.M * a) * c.R - c.F * c.r) / 100)}\\ \\mathrm{N \\cdot m} = \\frac{1}{2}MRa$。✓`,
        ),
      ),
    };
  },
});

/** yoYosAndSpools is the topic of bodies driven by a string wound on an axle smaller than the body. */
export const yoYosAndSpools: TopicDef = {
  id: "yo-yos-and-spools",
  title: t("Yo-yos and Spools", "溜溜球与线轴"),
  summary: t(
    "Combine the force and torque laws for a body driven by a string on its axle: the acceleration of a falling yo-yo, the tension in its string, and a spool pulled along the floor by its thread.",
    "对由绕在轴上的绳驱动的物体，联立力和力矩的方程：下落溜溜球的加速度、绳中的张力，以及被线拉着在地面上滚动的线轴。",
  ),
  strand: "mechanics",
  prerequisites: ["pulleys-with-mass", "rolling-without-slipping"],
  encompasses: [],
  intro: t(
    "A yo-yo drops slowly while it spins up, because its string unwinds from a thin axle; pull a cotton reel by its thread along the floor and it rolls towards you. Both are rigid bodies driven by a string at a radius smaller than their own. The force law and the torque law together, with the condition for rolling, settle the motion.",
    "溜溜球一边加速旋转一边缓缓下落，因为绳是从很细的轴上展开的；拉着线轴的线在地面上拖，它会朝你滚过来。两者都是由绳在比自身半径小的地方驱动的刚体。力的方程和力矩的方程，再加上滚动条件，就能确定运动。",
  ),
  knowledgePoints: [yoyoAccel, yoyoTension, spoolAccel],
};

// Moments of inertia of composite bodies

const compositeIdea = t(
  `Moments of inertia about the same axis add, and a hole counts as a negative mass. Build a body from parts whose moments are known about their own centres, and move each to the common axis with the parallel-axis theorem:
$$I = \\sum \\left(I_{\\text{cm},i} + m_i d_i^2\\right),$$
where $d_i$ is the distance from part $i$'s centre of mass to the axis. Standard pieces: a rod about its centre $\\frac{1}{12}ML^2$, a disc about its axis $\\frac{1}{2}MR^2$, a solid ball about a diameter $\\frac{2}{5}MR^2$.`,
  `绕同一轴的转动惯量可以相加，孔洞看作负质量。把物体拆成绕各自质心的转动惯量已知的部分，再用平行轴定理把每部分移到共同的轴上：
$$I = \\sum \\left(I_{\\text{cm},i} + m_i d_i^2\\right)$$
其中 $d_i$ 是第 $i$ 部分的质心到轴的距离。常用的部分：细杆绕中点 $\\frac{1}{12}ML^2$，圆盘绕其轴 $\\frac{1}{2}MR^2$，实心球绕直径 $\\frac{2}{5}MR^2$。`,
);

/** holeFigure draws a uniform disc of radius R with a circular hole of radius a whose centre is d from the disc's centre, to scale. */
const holeFigure = (R: number, a: number, d: number) => {
  const s = 85 / R;
  const [cx, cy] = [110, 105];
  const hx = cx + d * s;
  const body = [
    `<path class="accent" fill="currentColor" fill-opacity="0.15" fill-rule="evenodd" d="M${r2(cx - R * s)} ${cy} a${r2(R * s)} ${r2(R * s)} 0 1 0 ${r2(2 * R * s)} 0 a${r2(R * s)} ${r2(R * s)} 0 1 0 ${r2(-2 * R * s)} 0 Z M${r2(hx - a * s)} ${cy} a${r2(a * s)} ${r2(a * s)} 0 1 0 ${r2(2 * a * s)} 0 a${r2(a * s)} ${r2(a * s)} 0 1 0 ${r2(-2 * a * s)} 0 Z"/>`,
    `<circle cx="${cx}" cy="${cy}" r="2.5" fill="currentColor"/>`,
    `<circle cx="${r2(hx)}" cy="${cy}" r="1.5" fill="currentColor"/>`,
    `<path d="M${cx} ${cy} L${r2(cx - R * s * Math.SQRT1_2)} ${r2(cy - R * s * Math.SQRT1_2)}" stroke-width="1"/>`,
    label(cx - R * s * 0.4 + 9, cy - R * s * 0.4 - 7, "R"),
    `<path d="M${cx} ${r2(cy + a * s + 12)} H${r2(hx)} M${cx} ${r2(cy + a * s + 7)} v10 M${r2(hx)} ${r2(cy + a * s + 7)} v10" stroke-width="1"/>`,
    label(cx + (d * s) / 2, cy + a * s + 27, "d"),
    `<path d="M${r2(hx)} ${cy} V${r2(cy - a * s)}" stroke-width="1"/>`,
    label(hx + 4, cy - (a * s) / 2 + 4, "a", "start"),
  ].join("");
  return fig(
    svg(220, 210, body),
    "A uniform disc of radius R with a circular hole of radius a cut out of it. The hole's centre is a distance d from the disc's centre, about which the disc turns.",
    "半径为 R 的均匀圆盘上挖去一个半径为 a 的圆孔，孔心到圆盘中心的距离为 d；圆盘绕其中心转动。",
  );
};

/** HoleCase is a uniform disc of M kg and radius R centimetres from which a hole of radius a cm, centred d cm from the centre, is cut. */
interface HoleCase {
  readonly M: number;
  readonly R: number;
  readonly a: number;
  readonly d: number;
}

const holeCases: readonly HoleCase[] = [
  { M: 2, R: 20, a: 5, d: 10 },
  { M: 3, R: 30, a: 8, d: 15 },
  { M: 1, R: 15, a: 4, d: 8 },
  { M: 4, R: 25, a: 6, d: 12 },
  { M: 5, R: 40, a: 10, d: 20 },
  { M: 1.5, R: 18, a: 5, d: 9 },
  { M: 2.5, R: 22, a: 7, d: 12 },
  { M: 6, R: 50, a: 12, d: 25 },
  { M: 0.8, R: 12, a: 3, d: 6 },
  { M: 3.5, R: 28, a: 6, d: 16 },
  { M: 2, R: 24, a: 8, d: 10 },
  { M: 4.5, R: 35, a: 9, d: 18 },
];

const compositeHole = quantityKP({
  id: "moment-of-inertia-of-a-disc-with-an-off-centre-hole",
  title: t("Moment of inertia of a disc with an off-centre hole", "挖去偏心圆孔的圆盘的转动惯量"),
  explanation: t(
    `${compositeIdea.en}
For a uniform disc of mass $M$ and radius $R$, a hole of radius $a$ removes a mass $m = M\\frac{a^2}{R^2}$. About the disc's centre, with the hole's centre at distance $d$,
$$I = \\frac{1}{2}MR^2 - \\left(\\frac{1}{2}ma^2 + md^2\\right).$$

> **Watch out.** The removed piece turns about the disc's centre, not its own, so subtract its moment **about that axis**, including $md^2$. And its mass is the fraction $\\frac{a^2}{R^2}$ of the full disc's mass.`,
    `${compositeIdea["zh-CN"]}
对质量为 $M$、半径为 $R$ 的均匀圆盘，半径为 $a$ 的孔挖去的质量为 $m = M\\frac{a^2}{R^2}$。孔心距圆盘中心 $d$，绕圆盘中心
$$I = \\frac{1}{2}MR^2 - \\left(\\frac{1}{2}ma^2 + md^2\\right)$$

> **注意。** 挖去的部分绕圆盘中心而不是绕它自己的中心转动，所以要减去它**绕这根轴**的转动惯量，包括 $md^2$。它的质量是整个圆盘质量的 $\\frac{a^2}{R^2}$。`,
  ),
  cases: holeCases,
  figure: (c) => holeFigure(c.R, c.a, c.d),
  make(c) {
    const [R, a, d] = [c.R / 100, c.a / 100, c.d / 100];
    const m = (c.M * a ** 2) / R ** 2;
    const I = 0.5 * c.M * R ** 2 - (0.5 * m * a ** 2 + m * d ** 2);
    return {
      prompt: ask(
        `A uniform disc of mass $${c.M}\\ \\mathrm{kg}$ and radius $${c.R}\\ \\mathrm{cm}$ has a circular hole of radius $${c.a}\\ \\mathrm{cm}$ cut out of it, centred $${c.d}\\ \\mathrm{cm}$ from the disc's centre. What is the moment of inertia of what remains about the axis through the disc's centre, at right angles to it?`,
        `质量 $${c.M}\\ \\mathrm{kg}$、半径 $${c.R}\\ \\mathrm{cm}$ 的均匀圆盘上挖去一个半径 $${c.a}\\ \\mathrm{cm}$ 的圆孔，孔心距圆盘中心 $${c.d}\\ \\mathrm{cm}$。剩余部分绕过圆盘中心、垂直盘面的轴的转动惯量是多少？`,
      ),
      answer: fq(I),
      unit: "kg·m^2",
      mistakes: [
        {
          value: fq(0.5 * c.M * R ** 2 - 0.5 * m * a ** 2),
          why: t(
            "The hole is off the axis: subtract its moment about the disc's centre, $\\frac{1}{2}ma^2 + md^2$.",
            "孔不在轴上：要减去它绕圆盘中心的转动惯量 $\\frac{1}{2}ma^2 + md^2$。",
          ),
        },
        {
          value: fq(0.5 * c.M * R ** 2 - m * d ** 2),
          why: t(
            "The removed piece also has its own moment $\\frac{1}{2}ma^2$ about its centre.",
            "挖去的部分绕自身中心还有转动惯量 $\\frac{1}{2}ma^2$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The hole removes $m = ${c.M} \\times \\frac{${c.a}^2}{${c.R}^2} = ${sh(m)}\\ \\mathrm{kg}$. Full disc: $\\frac{1}{2} \\times ${c.M} \\times ${sh(R)}^2 = ${sh(0.5 * c.M * R ** 2)}\\ \\mathrm{kg \\cdot m^2}$. Removed piece about the centre: $\\frac{1}{2} \\times ${sh(m)} \\times ${sh(a)}^2 + ${sh(m)} \\times ${sh(d)}^2 = ${sh(0.5 * m * a ** 2 + m * d ** 2)}\\ \\mathrm{kg \\cdot m^2}$.\n\n$I = ${sh(0.5 * c.M * R ** 2)} - ${sh(0.5 * m * a ** 2 + m * d ** 2)} \\approx ${qty(fq(I), "kg·m^2")}$.`,
          `孔挖去的质量 $m = ${c.M} \\times \\frac{${c.a}^2}{${c.R}^2} = ${sh(m)}\\ \\mathrm{kg}$。整个圆盘：$\\frac{1}{2} \\times ${c.M} \\times ${sh(R)}^2 = ${sh(0.5 * c.M * R ** 2)}\\ \\mathrm{kg \\cdot m^2}$。挖去部分绕中心：$\\frac{1}{2} \\times ${sh(m)} \\times ${sh(a)}^2 + ${sh(m)} \\times ${sh(d)}^2 = ${sh(0.5 * m * a ** 2 + m * d ** 2)}\\ \\mathrm{kg \\cdot m^2}$。\n\n$I = ${sh(0.5 * c.M * R ** 2)} - ${sh(0.5 * m * a ** 2 + m * d ** 2)} \\approx ${qty(fq(I), "kg·m^2")}$。`,
        ),
        t(
          `The answer is less than the full disc's and more than $\\frac{1}{2}(M - m)R^2 = ${sh(0.5 * (c.M - m) * R ** 2)}\\ \\mathrm{kg \\cdot m^2}$, since the hole took mass from nearer the axis than the rim. ✓`,
          `结果小于整个圆盘的转动惯量，又大于 $\\frac{1}{2}(M - m)R^2 = ${sh(0.5 * (c.M - m) * R ** 2)}\\ \\mathrm{kg \\cdot m^2}$，因为孔挖去的质量比边缘更靠近轴。✓`,
        ),
      ),
    };
  },
});

/** DumbbellCase is a uniform rod of Mr kg and L metres turning about its centre, with a solid ball of mb kg and radius rb centimetres fixed on each end. */
interface DumbbellCase {
  readonly Mr: number;
  readonly L: number;
  readonly mb: number;
  readonly rb: number;
}

const dumbbellCases: readonly DumbbellCase[] = [
  { Mr: 1, L: 1, mb: 0.5, rb: 5 },
  { Mr: 2, L: 1.5, mb: 1, rb: 8 },
  { Mr: 0.5, L: 0.8, mb: 0.3, rb: 4 },
  { Mr: 3, L: 2, mb: 2, rb: 10 },
  { Mr: 1.5, L: 1.2, mb: 0.8, rb: 6 },
  { Mr: 0.8, L: 1, mb: 1, rb: 7 },
  { Mr: 2.5, L: 1.8, mb: 1.5, rb: 9 },
  { Mr: 1.2, L: 0.6, mb: 0.4, rb: 5 },
  { Mr: 4, L: 2.4, mb: 3, rb: 12 },
  { Mr: 0.6, L: 0.5, mb: 0.2, rb: 3 },
  { Mr: 2, L: 1, mb: 2, rb: 10 },
  { Mr: 1, L: 2, mb: 0.5, rb: 6 },
];

const compositeDumbbell = quantityKP({
  id: "moment-of-inertia-of-a-rod-with-balls-on-its-ends",
  title: t("Moment of inertia of a rod with balls on its ends", "两端装有球的杆的转动惯量"),
  explanation: t(
    `${compositeIdea.en}
For a rod of mass $M_r$ and length $L$ turning about its centre, with a solid ball of mass $m_b$ and radius $r_b$ fixed on each end so that its centre is $\\frac{L}{2} + r_b$ from the axis,
$$I = \\frac{1}{12}M_r L^2 + 2\\left[\\frac{2}{5}m_b r_b^2 + m_b\\left(\\frac{L}{2} + r_b\\right)^2\\right].$$

> **Watch out.** Each ball's centre lies beyond the rod's end by its radius, and each ball has its own $\\frac{2}{5}m_b r_b^2$. Treating the balls as points at the rod's ends underestimates $I$.`,
    `${compositeIdea["zh-CN"]}
质量为 $M_r$、长为 $L$ 的杆绕中点转动，两端各固定一个质量为 $m_b$、半径为 $r_b$ 的实心球，球心离轴 $\\frac{L}{2} + r_b$，则
$$I = \\frac{1}{12}M_r L^2 + 2\\left[\\frac{2}{5}m_b r_b^2 + m_b\\left(\\frac{L}{2} + r_b\\right)^2\\right]$$

> **注意。** 每个球的球心比杆端再远一个半径，每个球自身还有 $\\frac{2}{5}m_b r_b^2$。把球当作位于杆端的质点会低估 $I$。`,
  ),
  cases: dumbbellCases,
  make(c) {
    const rb = c.rb / 100;
    const D = c.L / 2 + rb;
    const rod = (c.Mr * c.L ** 2) / 12;
    const ball = 0.4 * c.mb * rb ** 2 + c.mb * D ** 2;
    const I = rod + 2 * ball;
    return {
      prompt: ask(
        `A uniform rod of mass $${c.Mr}\\ \\mathrm{kg}$ and length $${c.L}\\ \\mathrm{m}$ has a solid ball of mass $${c.mb}\\ \\mathrm{kg}$ and radius $${c.rb}\\ \\mathrm{cm}$ fixed on each end, with the ball's surface touching the rod's end. What is the moment of inertia about an axis through the rod's centre, at right angles to the rod?`,
        `质量 $${c.Mr}\\ \\mathrm{kg}$、长 $${c.L}\\ \\mathrm{m}$ 的均匀杆两端各固定一个质量 $${c.mb}\\ \\mathrm{kg}$、半径 $${c.rb}\\ \\mathrm{cm}$ 的实心球，球面与杆端相接。绕过杆中点、垂直于杆的轴的转动惯量是多少？`,
      ),
      answer: fq(I),
      unit: "kg·m^2",
      mistakes: [
        {
          value: fq(rod + 2 * c.mb * (c.L / 2) ** 2),
          why: t(
            "The balls are not points at the rod's ends: their centres are a radius farther out, and each has its own moment.",
            "球不是位于杆端的质点：球心还要再远一个半径，每个球自身也有转动惯量。",
          ),
        },
        {
          value: fq(rod + 2 * c.mb * D ** 2),
          why: t(
            "Each ball also has its own moment $\\frac{2}{5}m_b r_b^2$ about its centre.",
            "每个球绕自身球心还有转动惯量 $\\frac{2}{5}m_b r_b^2$。",
          ),
        },
        {
          value: fq((c.Mr * c.L ** 2) / 3 + 2 * ball),
          why: t("The axis is through the rod's centre: use $\\frac{1}{12}ML^2$.", "轴过杆的中点：要用 $\\frac{1}{12}ML^2$。"),
        },
      ],
      solution: withCheck(
        t(
          `Rod: $\\frac{1}{12} \\times ${c.Mr} \\times ${c.L}^2 = ${sh(rod)}\\ \\mathrm{kg \\cdot m^2}$. Each ball's centre is $${sh(c.L / 2)} + ${sh(rb)} = ${sh(D)}\\ \\mathrm{m}$ out, so each ball gives $\\frac{2}{5} \\times ${c.mb} \\times ${sh(rb)}^2 + ${c.mb} \\times ${sh(D)}^2 = ${sh(ball)}\\ \\mathrm{kg \\cdot m^2}$.\n\n$I = ${sh(rod)} + 2 \\times ${sh(ball)} \\approx ${qty(fq(I), "kg·m^2")}$.`,
          `杆：$\\frac{1}{12} \\times ${c.Mr} \\times ${c.L}^2 = ${sh(rod)}\\ \\mathrm{kg \\cdot m^2}$。每个球的球心离轴 $${sh(c.L / 2)} + ${sh(rb)} = ${sh(D)}\\ \\mathrm{m}$，每个球贡献 $\\frac{2}{5} \\times ${c.mb} \\times ${sh(rb)}^2 + ${c.mb} \\times ${sh(D)}^2 = ${sh(ball)}\\ \\mathrm{kg \\cdot m^2}$。\n\n$I = ${sh(rod)} + 2 \\times ${sh(ball)} \\approx ${qty(fq(I), "kg·m^2")}$。`,
        ),
        t(
          `The balls' own terms are small, $2 \\times ${sh(0.4 * c.mb * rb ** 2)}\\ \\mathrm{kg \\cdot m^2}$, since their radius is small against $${sh(D)}\\ \\mathrm{m}$; the parallel-axis terms dominate. ✓`,
          `两个球自身的项很小，为 $2 \\times ${sh(0.4 * c.mb * rb ** 2)}\\ \\mathrm{kg \\cdot m^2}$，因为球的半径比 $${sh(D)}\\ \\mathrm{m}$ 小得多；平行轴项起主要作用。✓`,
        ),
      ),
    };
  },
});

/** BobCase is a uniform rod of Mr kg and L metres hanging from a pivot at its top, with a uniform disc of md kg and radius rd centimetres centred on its lower end. */
interface BobCase {
  readonly Mr: number;
  readonly L: number;
  readonly md: number;
  readonly rd: number;
}

const bobCases: readonly BobCase[] = [
  { Mr: 0.5, L: 1, md: 2, rd: 10 },
  { Mr: 1, L: 1.2, md: 3, rd: 15 },
  { Mr: 0.3, L: 0.8, md: 1, rd: 8 },
  { Mr: 2, L: 1.5, md: 4, rd: 20 },
  { Mr: 0.8, L: 1, md: 1.5, rd: 12 },
  { Mr: 1.5, L: 2, md: 5, rd: 25 },
  { Mr: 0.4, L: 0.6, md: 0.8, rd: 6 },
  { Mr: 1.2, L: 1.4, md: 2.5, rd: 18 },
  { Mr: 0.6, L: 0.9, md: 2, rd: 10 },
  { Mr: 2.5, L: 1.8, md: 6, rd: 22 },
  { Mr: 1, L: 0.7, md: 1.2, rd: 9 },
  { Mr: 0.2, L: 0.5, md: 0.5, rd: 5 },
];

const compositeBob = quantityKP({
  id: "moment-of-inertia-of-a-pendulum-with-a-disc-bob",
  title: t("Moment of inertia of a pendulum with a disc bob", "圆盘摆锤的摆的转动惯量"),
  explanation: t(
    `${compositeIdea.en}
A clock pendulum of a rod of mass $M_r$ and length $L$, pivoted at its top, with a disc bob of mass $m_d$ and radius $r_d$ centred on its lower end and swinging in its own plane, has about the pivot
$$I = \\frac{1}{3}M_r L^2 + \\frac{1}{2}m_d r_d^2 + m_d L^2.$$

> **Watch out.** The rod turns about its end, so its part is $\\frac{1}{3}M_r L^2$, not $\\frac{1}{12}M_r L^2$. And the bob is not a point: it adds its own $\\frac{1}{2}m_d r_d^2$ about its centre.`,
    `${compositeIdea["zh-CN"]}
钟摆由质量为 $M_r$、长为 $L$ 的杆和中心在杆下端、质量为 $m_d$、半径为 $r_d$ 的圆盘摆锤组成，转轴在杆的上端，圆盘在自身平面内摆动，绕转轴
$$I = \\frac{1}{3}M_r L^2 + \\frac{1}{2}m_d r_d^2 + m_d L^2$$

> **注意。** 杆绕端点转动，它的部分是 $\\frac{1}{3}M_r L^2$，不是 $\\frac{1}{12}M_r L^2$。摆锤不是质点：它绕自身中心还有 $\\frac{1}{2}m_d r_d^2$。`,
  ),
  cases: bobCases,
  make(c) {
    const rd = c.rd / 100;
    const rod = (c.Mr * c.L ** 2) / 3;
    const disc = 0.5 * c.md * rd ** 2 + c.md * c.L ** 2;
    const I = rod + disc;
    return {
      prompt: ask(
        `A pendulum is a uniform rod of mass $${c.Mr}\\ \\mathrm{kg}$ and length $${c.L}\\ \\mathrm{m}$, pivoted at its top, with a uniform disc of mass $${c.md}\\ \\mathrm{kg}$ and radius $${c.rd}\\ \\mathrm{cm}$ centred on its lower end, in the plane of the swing. What is its moment of inertia about the pivot?`,
        `一个摆由质量 $${c.Mr}\\ \\mathrm{kg}$、长 $${c.L}\\ \\mathrm{m}$ 的均匀杆和质量 $${c.md}\\ \\mathrm{kg}$、半径 $${c.rd}\\ \\mathrm{cm}$ 的均匀圆盘组成；杆的上端是转轴，圆盘的中心在杆的下端，盘面在摆动平面内。它绕转轴的转动惯量是多少？`,
      ),
      answer: fq(I),
      unit: "kg·m^2",
      mistakes: [
        {
          value: fq((c.Mr * c.L ** 2) / 12 + disc),
          why: t("The rod turns about its end: $\\frac{1}{3}M_r L^2$.", "杆绕端点转动：$\\frac{1}{3}M_r L^2$。"),
        },
        {
          value: fq(rod + c.md * c.L ** 2),
          why: t(
            "The disc also has its own moment $\\frac{1}{2}m_d r_d^2$ about its centre.",
            "圆盘绕自身中心还有转动惯量 $\\frac{1}{2}m_d r_d^2$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Rod about its end: $\\frac{1}{3} \\times ${c.Mr} \\times ${c.L}^2 = ${sh(rod)}\\ \\mathrm{kg \\cdot m^2}$. Disc: $\\frac{1}{2} \\times ${c.md} \\times ${sh(rd)}^2 + ${c.md} \\times ${c.L}^2 = ${sh(disc)}\\ \\mathrm{kg \\cdot m^2}$.\n\n$I = ${sh(rod)} + ${sh(disc)} \\approx ${qty(fq(I), "kg·m^2")}$.`,
          `杆绕端点：$\\frac{1}{3} \\times ${c.Mr} \\times ${c.L}^2 = ${sh(rod)}\\ \\mathrm{kg \\cdot m^2}$。圆盘：$\\frac{1}{2} \\times ${c.md} \\times ${sh(rd)}^2 + ${c.md} \\times ${c.L}^2 = ${sh(disc)}\\ \\mathrm{kg \\cdot m^2}$。\n\n$I = ${sh(rod)} + ${sh(disc)} \\approx ${qty(fq(I), "kg·m^2")}$。`,
        ),
        t(
          `The total mass $${sh(c.Mr + c.md)}\\ \\mathrm{kg}$ all lies within $${sh(c.L + rd)}\\ \\mathrm{m}$ of the pivot, and $I$ is less than $${sh(c.Mr + c.md)} \\times ${sh(c.L + rd)}^2 = ${sh((c.Mr + c.md) * (c.L + rd) ** 2)}\\ \\mathrm{kg \\cdot m^2}$, as it must be. ✓`,
          `总质量 $${sh(c.Mr + c.md)}\\ \\mathrm{kg}$ 全部在离转轴 $${sh(c.L + rd)}\\ \\mathrm{m}$ 以内，$I$ 小于 $${sh(c.Mr + c.md)} \\times ${sh(c.L + rd)}^2 = ${sh((c.Mr + c.md) * (c.L + rd) ** 2)}\\ \\mathrm{kg \\cdot m^2}$，理应如此。✓`,
        ),
      ),
    };
  },
});

/** momentsOfInertiaOfCompositeBodies is the topic of adding and subtracting moments of inertia of parts with the parallel-axis theorem. */
export const momentsOfInertiaOfCompositeBodies: TopicDef = {
  id: "moments-of-inertia-of-composite-bodies",
  title: t("Moments of Inertia of Composite Bodies", "组合体的转动惯量"),
  summary: t(
    "Build moments of inertia from parts with the parallel-axis theorem: a disc with an off-centre hole, a rod with balls on its ends, and a pendulum with a disc bob.",
    "用平行轴定理由各部分组合出转动惯量：挖去偏心圆孔的圆盘、两端装有球的杆，以及圆盘摆锤的摆。",
  ),
  strand: "mechanics",
  prerequisites: ["moment-of-inertia-by-integration"],
  encompasses: [],
  intro: t(
    "Real rotating things, a flywheel with lightening holes, a dumbbell, a clock's pendulum, are made of simple pieces. Their moments of inertia add about a common axis, a hole subtracts, and the parallel-axis theorem moves each piece's moment from its own centre to that axis. No new integral is needed.",
    "真实的转动物体，如开了减重孔的飞轮、哑铃、钟摆，都由简单的部分组成。绕同一轴，各部分的转动惯量可以相加，孔洞则相减；平行轴定理把每部分的转动惯量从它自己的中心移到这根轴上。不需要新的积分。",
  ),
  knowledgePoints: [compositeHole, compositeDumbbell, compositeBob],
};

// Oscillators with rotating parts

const rotOscIdea = t(
  `When part of an oscillator turns as it moves, its kinetic energy includes $\\frac{1}{2}I\\omega^2$. If the turning is tied to the motion, $\\omega = \\frac{v}{R}$, the energy is $\\frac{1}{2}\\left(m + \\frac{I}{R^2}\\right)v^2$: the body behaves as if heavier. With a spring of constant $k$,
$$\\frac{1}{2}m_{\\text{eff}}v^2 + \\frac{1}{2}kx^2 = E \\quad\\Rightarrow\\quad T = 2\\pi\\sqrt{\\frac{m_{\\text{eff}}}{k}}.$$
Differentiating the energy with respect to time gives $m_{\\text{eff}}\\ddot{x} = -kx$, simple harmonic motion.`,
  `振子的一部分在运动时还在转动，它的动能就包括 $\\frac{1}{2}I\\omega^2$。如果转动与运动相联系，$\\omega = \\frac{v}{R}$，能量为 $\\frac{1}{2}\\left(m + \\frac{I}{R^2}\\right)v^2$：物体表现得像更重了一样。连着劲度系数为 $k$ 的弹簧时，
$$\\frac{1}{2}m_{\\text{eff}}v^2 + \\frac{1}{2}kx^2 = E \\quad\\Rightarrow\\quad T = 2\\pi\\sqrt{\\frac{m_{\\text{eff}}}{k}}$$
对能量求时间导数得到 $m_{\\text{eff}}\\ddot{x} = -kx$，即简谐运动。`,
);

/** RollerCase is a solid cylinder (pipe false) or thin-walled pipe (pipe true) of M kg rolling on a spring of k N/m fixed to its axle. */
interface RollerCase {
  readonly pipe: boolean;
  readonly M: number;
  readonly k: number;
}

const rollerCases: readonly RollerCase[] = [
  { pipe: false, M: 2, k: 50 },
  { pipe: true, M: 1.5, k: 40 },
  { pipe: false, M: 1, k: 30 },
  { pipe: true, M: 4, k: 120 },
  { pipe: false, M: 3, k: 200 },
  { pipe: true, M: 2.5, k: 80 },
  { pipe: false, M: 0.8, k: 20 },
  { pipe: true, M: 0.5, k: 25 },
  { pipe: false, M: 5, k: 150 },
  { pipe: true, M: 6, k: 300 },
  { pipe: false, M: 2, k: 90 },
  { pipe: true, M: 0.6, k: 15 },
];

/** rollerFigure draws a round body on a level floor with a spring from a wall to its axle. */
const rollerFigure = () => {
  let coil = "M40 100 L60 100";
  for (let i = 0; i < 8; i++) coil += ` L${66 + i * 12} ${i % 2 === 0 ? 90 : 110}`;
  coil += " L160 100 L197 100";
  const body = [
    `<path d="M40 40 V145" stroke-width="2"/>`,
    `<path d="M40 50 l-7 7 M40 70 l-7 7 M40 90 l-7 7 M40 110 l-7 7 M40 130 l-7 7" stroke-width="1"/>`,
    ground(40, 290, 145),
    `<path d="${coil}"/>`,
    `<circle class="accent" cx="200" cy="100" r="45"/>`,
    `<circle cx="200" cy="100" r="3" fill="currentColor"/>`,
    label(118, 82, "k"),
    label(200, 70, "M"),
  ].join("");
  return fig(
    svg(300, 160, body),
    "A round body of mass M rests on a level floor. A spring of constant k joins a wall to the axle through its centre.",
    "质量为 M 的圆形物体放在水平地面上。劲度系数为 k 的弹簧把墙和穿过它中心的轴连在一起。",
  );
};

const rotOscRoller = quantityKP({
  id: "period-of-a-cylinder-rolling-on-a-spring",
  title: t("Period of a cylinder rolling on a spring", "连着弹簧滚动的圆柱的周期"),
  explanation: t(
    `${rotOscIdea.en}
A body of radius $R$ rolling without slipping, with a spring on its axle, has $m_{\\text{eff}} = M + \\frac{I}{R^2}$: $\\frac{3}{2}M$ for a solid cylinder, $2M$ for a thin-walled pipe. So
$$T = 2\\pi\\sqrt{\\frac{3M}{2k}} \\quad\\text{or}\\quad T = 2\\pi\\sqrt{\\frac{2M}{k}}.$$
The radius drops out.

> **Watch out.** A rolling body is not a block sliding on ice: the spring must also spin it up, so it oscillates more slowly than $2\\pi\\sqrt{\\frac{M}{k}}$. Static friction does no work in rolling and needs no term of its own.`,
    `${rotOscIdea["zh-CN"]}
半径为 $R$ 的物体无滑动地滚动，弹簧连在轴上，则 $m_{\\text{eff}} = M + \\frac{I}{R^2}$：实心圆柱为 $\\frac{3}{2}M$，薄壁圆管为 $2M$。所以
$$T = 2\\pi\\sqrt{\\frac{3M}{2k}} \\quad\\text{或}\\quad T = 2\\pi\\sqrt{\\frac{2M}{k}}$$
半径约去了。

> **注意。** 滚动的物体不同于在冰上滑动的木块：弹簧还要使它转起来，所以它振动得比 $2\\pi\\sqrt{\\frac{M}{k}}$ 慢。滚动时静摩擦力不做功，不需要单独的项。`,
  ),
  cases: rollerCases,
  figure: () => rollerFigure(),
  make(c) {
    const f = c.pipe ? 2 : 1.5;
    const T = 2 * Math.PI * Math.sqrt((f * c.M) / c.k);
    const what = c.pipe ? t("thin-walled pipe", "薄壁圆管") : t("solid cylinder", "实心圆柱");
    const iText = c.pipe ? "MR^2" : "\\frac{1}{2}MR^2";
    return {
      prompt: ask(
        `A ${what.en} of mass $${c.M}\\ \\mathrm{kg}$ rests on a level floor, joined to a wall by a horizontal spring of constant $${c.k}\\ \\mathrm{N/m}$ attached to its axle. Pulled aside and released, it rolls back and forth without slipping. What is the period of its oscillation?`,
        `质量 $${c.M}\\ \\mathrm{kg}$ 的${what["zh-CN"]}放在水平地面上，劲度系数 $${c.k}\\ \\mathrm{N/m}$ 的水平弹簧把它的轴与墙连在一起。把它拉开后释放，它无滑动地来回滚动。振动周期是多少？`,
      ),
      answer: fq(T),
      unit: "s",
      mistakes: [
        {
          value: fq(2 * Math.PI * Math.sqrt(c.M / c.k)),
          why: t(
            "The spring must also spin the body; its effective mass is larger than $M$.",
            "弹簧还要使物体转动；它的等效质量比 $M$ 大。",
          ),
        },
        {
          value: fq(2 * Math.PI * Math.sqrt((c.pipe ? 1.5 : 2) * (c.M / c.k))),
          why: t(
            c.pipe
              ? "A thin-walled pipe has $I = MR^2$, so $m_{\\text{eff}} = 2M$."
              : "A solid cylinder has $I = \\frac{1}{2}MR^2$, so $m_{\\text{eff}} = \\frac{3}{2}M$.",
            c.pipe
              ? "薄壁圆管的 $I = MR^2$，所以 $m_{\\text{eff}} = 2M$。"
              : "实心圆柱的 $I = \\frac{1}{2}MR^2$，所以 $m_{\\text{eff}} = \\frac{3}{2}M$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `With $I = ${iText}$, $m_{\\text{eff}} = M + \\frac{I}{R^2} = ${f} \\times ${c.M} = ${sh(f * c.M)}\\ \\mathrm{kg}$.\n\n$T = 2\\pi\\sqrt{\\frac{${sh(f * c.M)}}{${c.k}}} \\approx ${qty(fq(T), "s")}$.`,
          `由 $I = ${iText}$，$m_{\\text{eff}} = M + \\frac{I}{R^2} = ${f} \\times ${c.M} = ${sh(f * c.M)}\\ \\mathrm{kg}$。\n\n$T = 2\\pi\\sqrt{\\frac{${sh(f * c.M)}}{${c.k}}} \\approx ${qty(fq(T), "s")}$。`,
        ),
        t(
          `The period is $\\sqrt{${f}} = ${sh(Math.sqrt(f))}$ times that of a $${c.M}\\ \\mathrm{kg}$ block sliding on the same spring, $${sh(2 * Math.PI * Math.sqrt(c.M / c.k))}\\ \\mathrm{s}$. ✓`,
          `周期是同一弹簧上 $${c.M}\\ \\mathrm{kg}$ 滑块的周期 $${sh(2 * Math.PI * Math.sqrt(c.M / c.k))}\\ \\mathrm{s}$ 的 $\\sqrt{${f}} = ${sh(Math.sqrt(f))}$ 倍。✓`,
        ),
      ),
    };
  },
});

/** PulleySpringCase is a block of m kg hanging from a cord over a uniform disc pulley of Mp kg, the cord's other end held by a spring of k N/m. */
interface PulleySpringCase {
  readonly m: number;
  readonly Mp: number;
  readonly k: number;
}

const pulleySpringCases: readonly PulleySpringCase[] = [
  { m: 1, Mp: 0.5, k: 40 },
  { m: 2, Mp: 1, k: 60 },
  { m: 0.5, Mp: 0.4, k: 20 },
  { m: 3, Mp: 2, k: 100 },
  { m: 1.5, Mp: 1.5, k: 50 },
  { m: 0.8, Mp: 0.6, k: 30 },
  { m: 4, Mp: 3, k: 150 },
  { m: 2.5, Mp: 1, k: 80 },
  { m: 0.6, Mp: 0.8, k: 25 },
  { m: 5, Mp: 2, k: 200 },
  { m: 1.2, Mp: 0.4, k: 45 },
  { m: 3.5, Mp: 2.5, k: 120 },
];

/** pulleySpringFigure draws a block hanging from a cord over a pulley whose other end is held by a vertical spring fixed to the floor. */
const pulleySpringFigure = () => {
  let coil = "M90 70 L90 100";
  for (let i = 0; i < 7; i++) coil += ` L${i % 2 === 0 ? 80 : 100} ${106 + i * 10}`;
  coil += " L90 176 L90 190";
  const body = [
    ceiling(100, 160, 20),
    `<path d="M130 20 V30" stroke-width="1"/>`,
    `<circle class="accent" cx="130" cy="70" r="40"/>`,
    `<circle cx="130" cy="70" r="3" fill="currentColor"/>`,
    `<path d="${coil}"/>`,
    ground(60, 120, 190),
    `<path d="M170 70 V140"/>`,
    `<rect x="155" y="140" width="30" height="30"/>`,
    label(170, 160, "m"),
    label(130, 55, "M"),
    label(74, 145, "k", "end"),
  ].join("");
  return fig(
    svg(240, 205, body),
    "A cord passes over a pulley of mass M. On one side it holds a hanging block m; on the other it runs down to a vertical spring of constant k fixed to the floor.",
    "一根绳绕过质量为 M 的滑轮，一侧挂着木块 m，另一侧向下连到固定在地面上、劲度系数为 k 的竖直弹簧。",
  );
};

const rotOscPulley = quantityKP({
  id: "period-of-a-spring-and-mass-over-a-heavy-pulley",
  title: t("Period of a spring and mass over a heavy pulley", "绕过重滑轮的弹簧与物体的周期"),
  explanation: t(
    `${rotOscIdea.en}
A block $m$ hangs from a cord over a pulley that is a uniform disc of mass $M$; the cord's other end is held by a spring $k$. The cord does not slip, so the pulley turns at $\\omega = \\frac{v}{R}$ and adds $\\frac{I}{R^2} = \\frac{M}{2}$:
$$T = 2\\pi\\sqrt{\\frac{m + \\frac{M}{2}}{k}}.$$
Gravity only shifts the equilibrium; it does not change the period.

> **Watch out.** The pulley adds half its mass, not all of it, for a uniform disc: its rim moves at $v$ but its inner parts move more slowly.`,
    `${rotOscIdea["zh-CN"]}
木块 $m$ 挂在绕过滑轮的绳上，滑轮是质量为 $M$ 的均匀圆盘；绳的另一端由弹簧 $k$ 拉住。绳不打滑，所以滑轮以 $\\omega = \\frac{v}{R}$ 转动，增加 $\\frac{I}{R^2} = \\frac{M}{2}$：
$$T = 2\\pi\\sqrt{\\frac{m + \\frac{M}{2}}{k}}$$
重力只改变平衡位置，不改变周期。

> **注意。** 对均匀圆盘，滑轮只增加它质量的一半，而不是全部：它的边缘以 $v$ 运动，但内部各处运动得更慢。`,
  ),
  cases: pulleySpringCases,
  figure: () => pulleySpringFigure(),
  make(c) {
    const T = 2 * Math.PI * Math.sqrt((c.m + c.Mp / 2) / c.k);
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ block hangs from a light cord that passes over a pulley, a uniform disc of mass $${c.Mp}\\ \\mathrm{kg}$ on a frictionless axle. The cord's other end is tied to a vertical spring of constant $${c.k}\\ \\mathrm{N/m}$ fixed to the floor. The cord does not slip on the pulley. What is the period of small vertical oscillations of the block?`,
        `$${c.m}\\ \\mathrm{kg}$ 的木块挂在一根轻绳上，绳绕过一个滑轮，滑轮是质量 $${c.Mp}\\ \\mathrm{kg}$、装在光滑轴上的均匀圆盘。绳的另一端系在固定于地面、劲度系数 $${c.k}\\ \\mathrm{N/m}$ 的竖直弹簧上。绳在滑轮上不打滑。木块竖直小振动的周期是多少？`,
      ),
      answer: fq(T),
      unit: "s",
      mistakes: [
        {
          value: fq(2 * Math.PI * Math.sqrt(c.m / c.k)),
          why: t(
            "The pulley turns as the block moves; its moment of inertia adds $\\frac{M}{2}$.",
            "木块运动时滑轮在转动；它的转动惯量相当于增加 $\\frac{M}{2}$。",
          ),
        },
        {
          value: fq(2 * Math.PI * Math.sqrt((c.m + c.Mp) / c.k)),
          why: t(
            "A uniform disc adds only half its mass: $\\frac{I}{R^2} = \\frac{M}{2}$.",
            "均匀圆盘只增加它质量的一半：$\\frac{I}{R^2} = \\frac{M}{2}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$m_{\\text{eff}} = m + \\frac{I}{R^2} = ${c.m} + \\frac{${c.Mp}}{2} = ${sh(c.m + c.Mp / 2)}\\ \\mathrm{kg}$.\n\n$T = 2\\pi\\sqrt{\\frac{${sh(c.m + c.Mp / 2)}}{${c.k}}} \\approx ${qty(fq(T), "s")}$.`,
          `$m_{\\text{eff}} = m + \\frac{I}{R^2} = ${c.m} + \\frac{${c.Mp}}{2} = ${sh(c.m + c.Mp / 2)}\\ \\mathrm{kg}$。\n\n$T = 2\\pi\\sqrt{\\frac{${sh(c.m + c.Mp / 2)}}{${c.k}}} \\approx ${qty(fq(T), "s")}$。`,
        ),
        t(
          `The period lies between $${sh(2 * Math.PI * Math.sqrt(c.m / c.k))}\\ \\mathrm{s}$ for a massless pulley and $${sh(2 * Math.PI * Math.sqrt((c.m + c.Mp) / c.k))}\\ \\mathrm{s}$ for a pulley with all its mass at the rim. ✓`,
          `周期介于无质量滑轮的 $${sh(2 * Math.PI * Math.sqrt(c.m / c.k))}\\ \\mathrm{s}$ 与质量全在边缘的滑轮的 $${sh(2 * Math.PI * Math.sqrt((c.m + c.Mp) / c.k))}\\ \\mathrm{s}$ 之间。✓`,
        ),
      ),
    };
  },
});

/** LeverSpringCase is a uniform rod of M kg and L metres pivoted at one end, held level by a vertical spring of k N/m attached d metres from the pivot. */
interface LeverSpringCase {
  readonly M: number;
  readonly L: number;
  readonly d: number;
  readonly k: number;
}

const leverSpringCases: readonly LeverSpringCase[] = [
  { M: 2, L: 1, d: 1, k: 100 },
  { M: 1.5, L: 1.2, d: 0.8, k: 60 },
  { M: 3, L: 1.5, d: 1, k: 150 },
  { M: 1, L: 0.8, d: 0.6, k: 40 },
  { M: 4, L: 2, d: 1.5, k: 200 },
  { M: 0.8, L: 1, d: 0.5, k: 30 },
  { M: 2.5, L: 1.4, d: 1.4, k: 120 },
  { M: 5, L: 2.5, d: 2, k: 300 },
  { M: 1.2, L: 0.9, d: 0.9, k: 50 },
  { M: 3.5, L: 1.6, d: 1.2, k: 180 },
  { M: 0.5, L: 0.6, d: 0.4, k: 20 },
  { M: 6, L: 2, d: 1, k: 250 },
];

/** leverSpringFigure draws a level rod pivoted at a wall, held up by a vertical spring from the ceiling at distance d from the pivot, to scale. */
const leverSpringFigure = (L: number, d: number) => {
  const s = 200 / L;
  const [x0, y0] = [40, 150];
  const xs = x0 + d * s;
  let coil = `M${r2(xs)} 20 L${r2(xs)} 50`;
  for (let i = 0; i < 7; i++) coil += ` L${r2(xs + (i % 2 === 0 ? -10 : 10))} ${56 + i * 12}`;
  coil += ` L${r2(xs)} 134 L${r2(xs)} ${y0 - 4}`;
  const body = [
    ceiling(xs - 30, xs + 30, 20),
    `<path d="M${x0 - 10} 90 V210" stroke-width="2"/>`,
    `<circle cx="${x0}" cy="${y0}" r="4" fill="currentColor"/>`,
    `<path class="accent" d="M${x0} ${y0} H${r2(x0 + L * s)}" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="${coil}"/>`,
    label(xs + 14, 95, "k", "start"),
    `<path d="M${x0} ${y0 + 20} H${r2(xs)} M${x0} ${y0 + 40} H${r2(x0 + L * s)}" stroke-width="1"/>`,
    label(x0 + (d * s) / 2, y0 + 16, "d"),
    label(x0 + (L * s) / 2, y0 + 54, "L"),
  ].join("");
  return fig(
    svg(r2(x0 + L * s + 30), 215, body),
    "A uniform rod of length L is pivoted at one end on a wall and held level by a vertical spring of constant k hanging from the ceiling, attached at distance d from the pivot.",
    "长为 L 的均匀杆一端在墙上的转轴处，由挂在天花板上、劲度系数为 k 的竖直弹簧在距转轴 d 处拉住，保持水平。",
  );
};

const rotOscLever = quantityKP({
  id: "period-of-a-rod-held-level-by-a-spring",
  title: t("Period of a rod held level by a spring", "由弹簧保持水平的杆的周期"),
  explanation: t(
    `${rotOscIdea.en}
A uniform rod of mass $M$ and length $L$, pivoted at one end and held level by a vertical spring attached at distance $d$ from the pivot, turns through a small angle $\\theta$; the spring stretches by an extra $d\\theta$ and adds a restoring torque $kd^2\\theta$, while gravity's torque is balanced at equilibrium. So $\\frac{1}{3}ML^2\\ddot{\\theta} = -kd^2\\theta$ and
$$T = 2\\pi\\sqrt{\\frac{ML^2}{3kd^2}}.$$

> **Watch out.** The rod turns, so its inertia is $\\frac{1}{3}ML^2$ about the pivot, and the spring's lever arm $d$ enters squared: once in the stretch, once in the torque.`,
    `${rotOscIdea["zh-CN"]}
质量为 $M$、长为 $L$ 的均匀杆一端在转轴上，由距转轴 $d$ 处的竖直弹簧保持水平。杆转过小角度 $\\theta$ 时，弹簧额外伸长 $d\\theta$，产生回复力矩 $kd^2\\theta$；重力的力矩在平衡位置已被抵消。所以 $\\frac{1}{3}ML^2\\ddot{\\theta} = -kd^2\\theta$，
$$T = 2\\pi\\sqrt{\\frac{ML^2}{3kd^2}}$$

> **注意。** 杆在转动，所以它绕转轴的转动惯量是 $\\frac{1}{3}ML^2$；弹簧的力臂 $d$ 以平方出现：一次在伸长量里，一次在力矩里。`,
  ),
  cases: leverSpringCases,
  figure: (c) => leverSpringFigure(c.L, c.d),
  make(c) {
    const T = 2 * Math.PI * Math.sqrt((c.M * c.L ** 2) / (3 * c.k * c.d ** 2));
    const candidates = [
      {
        x: 2 * Math.PI * Math.sqrt(c.M / c.k),
        why: t(
          "The rod turns about its end: its inertia is $\\frac{1}{3}ML^2$, and the spring acts at $d$.",
          "杆绕端点转动：它的转动惯量是 $\\frac{1}{3}ML^2$，弹簧作用在 $d$ 处。",
        ),
      },
      {
        x: 2 * Math.PI * Math.sqrt(c.M / (3 * c.k)),
        why: t(
          "The spring is attached at $d$, not at the end: the period has the factor $\\frac{L}{d}$.",
          "弹簧连在 $d$ 处而不是端点：周期中有因子 $\\frac{L}{d}$。",
        ),
      },
      {
        x: 2 * Math.PI * Math.sqrt(((c.M * c.L ** 2) / (3 * c.k * c.d ** 2)) * (c.d / c.L)),
        why: t(
          "The lever arm enters twice, in the stretch $d\\theta$ and in the torque, so $d^2$.",
          "力臂出现两次，在伸长量 $d\\theta$ 中和力矩中，所以是 $d^2$。",
        ),
      },
    ];
    return {
      prompt: ask(
        `A uniform rod of mass $${c.M}\\ \\mathrm{kg}$ and length $${c.L}\\ \\mathrm{m}$ is pivoted at one end on a wall and held level by a vertical spring of constant $${c.k}\\ \\mathrm{N/m}$ attached $${c.d}\\ \\mathrm{m}$ from the pivot. What is the period of small oscillations of the rod about the level position?`,
        `质量 $${c.M}\\ \\mathrm{kg}$、长 $${c.L}\\ \\mathrm{m}$ 的均匀杆一端装在墙上的转轴处，由距转轴 $${c.d}\\ \\mathrm{m}$ 处、劲度系数 $${c.k}\\ \\mathrm{N/m}$ 的竖直弹簧保持水平。杆在水平位置附近小振动的周期是多少？`,
      ),
      answer: fq(T),
      unit: "s",
      mistakes: candidates.filter((m) => Math.abs(m.x - T) > 1e-9 * T).map((m) => ({ value: fq(m.x), why: m.why })),
      solution: withCheck(
        t(
          `Torque about the pivot for a small turn: $-kd^2\\theta = -${sh(c.k * c.d ** 2)}\\theta$. Inertia: $\\frac{1}{3} \\times ${c.M} \\times ${c.L}^2 = ${sh((c.M * c.L ** 2) / 3)}\\ \\mathrm{kg \\cdot m^2}$.\n\n$T = 2\\pi\\sqrt{\\frac{${sh((c.M * c.L ** 2) / 3)}}{${sh(c.k * c.d ** 2)}}} \\approx ${qty(fq(T), "s")}$.`,
          `小转动时对转轴的力矩：$-kd^2\\theta = -${sh(c.k * c.d ** 2)}\\theta$。转动惯量：$\\frac{1}{3} \\times ${c.M} \\times ${c.L}^2 = ${sh((c.M * c.L ** 2) / 3)}\\ \\mathrm{kg \\cdot m^2}$。\n\n$T = 2\\pi\\sqrt{\\frac{${sh((c.M * c.L ** 2) / 3)}}{${sh(c.k * c.d ** 2)}}} \\approx ${qty(fq(T), "s")}$。`,
        ),
        t(
          `$\\omega = \\frac{2\\pi}{T} = ${sh((2 * Math.PI) / T)}\\ \\mathrm{rad/s}$, and $\\omega^2 = ${sh(((2 * Math.PI) / T) ** 2)} = \\frac{3kd^2}{ML^2}$. ✓`,
          `$\\omega = \\frac{2\\pi}{T} = ${sh((2 * Math.PI) / T)}\\ \\mathrm{rad/s}$，$\\omega^2 = ${sh(((2 * Math.PI) / T) ** 2)} = \\frac{3kd^2}{ML^2}$。✓`,
        ),
      ),
    };
  },
});

/** oscillatorsWithRotatingParts is the topic of oscillators whose motion turns a wheel, a pulley or a rod. */
export const oscillatorsWithRotatingParts: TopicDef = {
  id: "oscillators-with-rotating-parts",
  title: t("Oscillators with Rotating Parts", "带转动部分的振子"),
  summary: t(
    "Count the energy of turning in the period of an oscillator: a cylinder rolling on a spring, a block and spring over a heavy pulley, and a rod held level by a spring.",
    "在振子的周期中计入转动的能量：连着弹簧滚动的圆柱、绕过重滑轮的弹簧与木块，以及由弹簧保持水平的杆。",
  ),
  strand: "mechanics",
  prerequisites: ["shm-from-the-differential-equation", "rolling-without-slipping"],
  encompasses: [],
  intro: t(
    "A car's suspension bounces the wheels, a heavy pulley turns as a block bobs on a spring, a trapdoor held by a spring rocks about its hinge. When part of an oscillator turns, its rotational energy acts like extra mass and slows the oscillation. Writing the total energy, or the torque equation, finds the period.",
    "汽车的悬架让车轮上下跳动，木块在弹簧上起伏时重滑轮随之转动，由弹簧拉住的活板门绕铰链摆动。振子的一部分在转动时，转动的能量相当于额外的质量，使振动变慢。写出总能量或力矩方程，就能求出周期。",
  ),
  knowledgePoints: [rotOscRoller, rotOscPulley, rotOscLever],
};
