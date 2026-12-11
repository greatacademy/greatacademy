import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, decimal, qty, quantityProblem, show } from "@ga/subject-physics";

const g = Q.parse("9.8");
const ten = Q.of(10);
/** sci writes a mantissa and a power of ten as an exact Q, such as sci("6.67", -11). */
const sci = (mantissa: string, power: number) => Q.parse(mantissa).mul(ten.pow(power));
const G = sci("6.67", -11);

/** Spinner is something that turns at a steady rate, with the turns and seconds of a timing. */
const spinners = [
  { en: "A fairground wheel", zh: "摩天轮", turns: [2, 3, 4], seconds: [240, 300, 360, 480] },
  { en: "A washing machine drum", zh: "洗衣机滚筒", turns: [100, 150, 200, 250], seconds: [10, 12, 15, 20] },
  { en: "A bicycle wheel", zh: "自行车车轮", turns: [20, 30, 40, 50], seconds: [8, 10, 12, 15] },
  { en: "A ceiling fan", zh: "吊扇", turns: [30, 45, 60, 90], seconds: [10, 15, 20, 30] },
  { en: "A playground roundabout", zh: "游乐场的转盘", turns: [5, 6, 8, 10], seconds: [20, 24, 30, 40] },
] as const;

const periodFrequency: KnowledgePointDef = {
  id: "period-and-frequency",
  title: t("Period and frequency", "周期和频率"),
  explanation: t(
    `A body moving round a circle at a steady rate repeats its motion. The time for one turn is the **period** $T$, in seconds; the number of turns each second is the **frequency** $f$, in hertz ($\\mathrm{Hz}$, one per second):

$$T = \\frac{t}{n}, \\qquad f = \\frac{n}{t} = \\frac{1}{T},$$

where $n$ turns take a time $t$. A wheel making $30$ turns in $10\\ \\mathrm{s}$ has $T = \\frac{10}{30} \\approx 0.333\\ \\mathrm{s}$ and $f = 3\\ \\mathrm{Hz}$.

> **Watch out.** Period is time per turn, frequency turns per time: they are reciprocals. A long period is a low frequency.`,
    `做匀速圆周运动的物体，运动是周而复始的。转一圈所用的时间叫**周期** $T$，单位是秒；每秒转的圈数叫**频率** $f$，单位是赫兹（$\\mathrm{Hz}$，即每秒一次）：

$$T = \\frac{t}{n}, \\qquad f = \\frac{n}{t} = \\frac{1}{T},$$

其中 $n$ 圈用时 $t$。$10\\ \\mathrm{s}$ 内转 $30$ 圈的车轮，$T = \\frac{10}{30} \\approx 0.333\\ \\mathrm{s}$，$f = 3\\ \\mathrm{Hz}$。

> **注意。** 周期是每圈的时间，频率是每单位时间的圈数：两者互为倒数。周期长，频率就低。`,
  ),
  generate(rng) {
    const s = rng.cycle(spinners);
    const n = Q.of(rng.pick(s.turns));
    const time = Q.of(rng.pick(s.seconds));
    const period = time.div(n);
    const frequency = n.div(time);
    const askPeriod = rng.cycle([true, false, false, true]);
    const answer = askPeriod ? period : frequency;
    return quantityProblem({
      prompt: t(
        `${s.en} makes $${show(n)}$ complete turns in $${qty(time, "s")}$ at a steady rate. What is its ${askPeriod ? "period" : "frequency"}?`,
        `${s.zh}匀速转动，$${qty(time, "s")}$ 内转了 $${show(n)}$ 圈。它的${askPeriod ? "周期" : "频率"}是多少？`,
      ),
      answer,
      unit: askPeriod ? "s" : "Hz",
      mistakes: [
        {
          value: askPeriod ? frequency : period,
          why: askPeriod
            ? t(
                "This is the number of turns per second, the frequency. The period is the time for one turn.",
                "这是每秒的圈数，即频率。周期是转一圈的时间。",
              )
            : t(
                "This is the time for one turn, the period. The frequency is the number of turns per second.",
                "这是转一圈的时间，即周期。频率是每秒的圈数。",
              ),
        },
        { value: n.mul(time), why: t("Divide, do not multiply, the turns and the time.", "圈数和时间要相除，而不是相乘。") },
      ],
      solution: askPeriod
        ? t(
            `The period is the time for one turn:

$$T = \\frac{t}{n} = \\frac{${show(time)}}{${show(n)}} ${approx(period)} ${qty(period, "s")}.$$

**Check.** $${show(n)}$ turns of $${show(period)}\\ \\mathrm{s}$ each take $${show(time)}\\ \\mathrm{s}$. ✓`,
            `周期是转一圈的时间：

$$T = \\frac{t}{n} = \\frac{${show(time)}}{${show(n)}} ${approx(period)} ${qty(period, "s")}.$$

**检验。** 每圈 $${show(period)}\\ \\mathrm{s}$，$${show(n)}$ 圈共用 $${show(time)}\\ \\mathrm{s}$。✓`,
          )
        : t(
            `The frequency is the number of turns each second:

$$f = \\frac{n}{t} = \\frac{${show(n)}}{${show(time)}} ${approx(frequency)} ${qty(frequency, "Hz")}.$$

**Check.** In $${show(time)}\\ \\mathrm{s}$, $${show(frequency)}$ turns a second make $${show(n)}$ turns. ✓`,
            `频率是每秒转的圈数：

$$f = \\frac{n}{t} = \\frac{${show(n)}}{${show(time)}} ${approx(frequency)} ${qty(frequency, "Hz")}.$$

**检验。** 每秒 $${show(frequency)}$ 圈，$${show(time)}\\ \\mathrm{s}$ 内正好 $${show(n)}$ 圈。✓`,
          ),
    });
  },
};

const periods = ["0.5", "2", "4", "5", "8", "10", "20", "40", "60", "0.2"];

const angularVelocity: KnowledgePointDef = {
  id: "angular-velocity-from-period",
  title: t("Angular velocity", "角速度"),
  explanation: t(
    `**Angular velocity** $\\omega$ is the angle turned each second. Angles are measured in **radians**: a whole turn is $2\\pi\\ \\mathrm{rad}$, so a body that turns once every period $T$ has

$$\\omega = \\frac{2\\pi}{T} = 2\\pi f,$$

in radians per second, $\\mathrm{rad/s}$. A wheel that turns once every $2\\ \\mathrm{s}$ has $\\omega = \\frac{2\\pi}{2} \\approx 3.14\\ \\mathrm{rad/s}$.

> **Watch out.** One turn is $2\\pi$ radians, not $\\pi$ and not $360$: $\\omega = \\frac{2\\pi}{T}$ in $\\mathrm{rad/s}$, and $\\frac{1}{T}$ alone is the frequency.`,
    `**角速度** $\\omega$ 是每秒转过的角度。角度用**弧度**表示：一整圈是 $2\\pi\\ \\mathrm{rad}$，所以周期为 $T$ 的物体

$$\\omega = \\frac{2\\pi}{T} = 2\\pi f,$$

单位是弧度每秒，$\\mathrm{rad/s}$。每 $2\\ \\mathrm{s}$ 转一圈的车轮，$\\omega = \\frac{2\\pi}{2} \\approx 3.14\\ \\mathrm{rad/s}$。

> **注意。** 一圈是 $2\\pi$ 弧度，不是 $\\pi$，也不是 $360$：$\\omega = \\frac{2\\pi}{T}$，单位 $\\mathrm{rad/s}$；单独的 $\\frac{1}{T}$ 是频率。`,
  ),
  generate(rng) {
    const period = Q.parse(rng.cycle(periods));
    const omega = decimal((2 * Math.PI) / period.toNumber());
    const fromFrequency = rng.cycle([false, true, false]);
    const f = Q.of(1).div(period);
    return quantityProblem({
      prompt: fromFrequency
        ? t(
            `A turntable spins at a steady frequency of $${qty(f, "Hz")}$. What is its angular velocity?`,
            `转盘以 $${qty(f, "Hz")}$ 的频率匀速转动。它的角速度是多少？`,
          )
        : t(
            `A body moves round a circle at a steady rate, making one turn every $${qty(period, "s")}$. What is its angular velocity?`,
            `物体做匀速圆周运动，每 $${qty(period, "s")}$ 转一圈。它的角速度是多少？`,
          ),
      answer: omega,
      unit: "rad/s",
      mistakes: [
        {
          value: f,
          why: t(
            "This is the frequency. One turn is $2\\pi$ radians: $\\omega = 2\\pi f$.",
            "这是频率。一圈是 $2\\pi$ 弧度：$\\omega = 2\\pi f$。",
          ),
        },
        {
          value: decimal(Math.PI / period.toNumber()),
          why: t("One turn is $2\\pi$ radians, not $\\pi$.", "一圈是 $2\\pi$ 弧度，不是 $\\pi$。"),
        },
        {
          value: decimal(2 * Math.PI * period.toNumber()),
          why: t("Divide $2\\pi$ by the period: a longer period is a slower turn.", "用 $2\\pi$ 除以周期：周期越长，转得越慢。"),
        },
      ],
      solution: t(
        `${fromFrequency ? `A frequency of $${show(f)}\\ \\mathrm{Hz}$ is a period of $T = \\frac{1}{f} = ${qty(period, "s")}$. ` : ""}Each turn is $2\\pi$ radians, made in $${qty(period, "s")}$:

$$\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{${show(period)}} \\approx ${qty(omega, "rad/s")}.$$

**Check.** In one period, $${show(omega)} \\times ${show(period)} \\approx ${show(omega.mul(period))} \\approx 2\\pi$ radians, one turn. ✓`,
        `${fromFrequency ? `频率 $${show(f)}\\ \\mathrm{Hz}$ 对应周期 $T = \\frac{1}{f} = ${qty(period, "s")}$。` : ""}每圈 $2\\pi$ 弧度，用时 $${qty(period, "s")}$：

$$\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{${show(period)}} \\approx ${qty(omega, "rad/s")}.$$

**检验。** 一个周期内转过 $${show(omega)} \\times ${show(period)} \\approx ${show(omega.mul(period))} \\approx 2\\pi$ 弧度，正好一圈。✓`,
      ),
    });
  },
};

const circlers = [
  { en: "A child on the edge of a playground roundabout", zh: "坐在游乐场转盘边缘的孩子", r: ["1.5", "2", "2.5"], T: ["4", "5", "6", "8"] },
  { en: "A capsule on a fairground wheel", zh: "摩天轮上的座舱", r: ["20", "30", "40", "60"], T: ["120", "180", "240", "300"] },
  {
    en: "A point on the rim of a bicycle wheel",
    zh: "自行车车轮边缘上的一点",
    r: ["0.3", "0.35", "0.33"],
    T: ["0.25", "0.3", "0.4", "0.5"],
  },
  { en: "A stone whirled on a string", zh: "用绳子甩动的石块", r: ["0.5", "0.8", "1.2", "1.5"], T: ["0.5", "0.8", "1", "1.2"] },
  { en: "The tip of a clock's minute hand", zh: "时钟分针的针尖", r: ["0.1", "0.15", "0.2", "0.25"], T: ["3600"] },
] as const;

const circleSpeed: KnowledgePointDef = {
  id: "speed-in-a-circle",
  title: t("Speed in a circle", "圆周运动的线速度"),
  explanation: t(
    `In one period a body on a circle of radius $r$ travels the circumference, $2\\pi r$. So its speed, the **linear speed**, is

$$v = \\frac{2\\pi r}{T} = \\omega r.$$

A capsule on a fairground wheel of radius $30\\ \\mathrm{m}$ turning once every $180\\ \\mathrm{s}$ moves at $\\frac{2\\pi \\times 30}{180} \\approx 1.05\\ \\mathrm{m/s}$. Every point of a turning wheel has the same $\\omega$, but points farther out move faster.

> **Watch out.** The distance round is $2\\pi r$, not $\\pi r$ and not $2r$: the radius is half the diameter, and the speed is distance divided by time, not multiplied by it.`,
    `在一个周期内，半径为 $r$ 的圆周上的物体正好走过周长 $2\\pi r$。所以它的速度大小，即**线速度**为

$$v = \\frac{2\\pi r}{T} = \\omega r.$$

半径为 $30\\ \\mathrm{m}$、每 $180\\ \\mathrm{s}$ 转一圈的摩天轮，座舱的速度为 $\\frac{2\\pi \\times 30}{180} \\approx 1.05\\ \\mathrm{m/s}$。转动的轮子上各点的 $\\omega$ 相同，但离轴越远的点运动得越快。

> **注意。** 一圈的路程是 $2\\pi r$，不是 $\\pi r$，也不是 $2r$；速度是路程除以时间，而不是乘以时间。`,
  ),
  generate(rng) {
    const c = rng.cycle(circlers);
    const r = Q.parse(rng.pick(c.r));
    const T = Q.parse(rng.pick(c.T));
    const v = decimal((2 * Math.PI * r.toNumber()) / T.toNumber());
    return quantityProblem({
      prompt: t(
        `${c.en} moves round a circle of radius $${qty(r, "m")}$, making one turn every $${qty(T, "s")}$. What is its speed?`,
        `${c.zh}沿半径为 $${qty(r, "m")}$ 的圆周运动，每 $${qty(T, "s")}$ 转一圈。它的线速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: decimal((Math.PI * r.toNumber()) / T.toNumber()),
          why: t("The distance round a circle is $2\\pi r$, not $\\pi r$.", "圆的周长是 $2\\pi r$，不是 $\\pi r$。"),
        },
        {
          value: decimal((2 * Math.PI) / T.toNumber()),
          why: t(
            "This is the angular velocity in $\\mathrm{rad/s}$. Multiply by the radius: $v = \\omega r$.",
            "这是角速度（单位 $\\mathrm{rad/s}$）。还要乘以半径：$v = \\omega r$。",
          ),
        },
        {
          value: r.div(T),
          why: t("In one turn the body goes round the whole circumference, $2\\pi r$.", "转一圈物体走过整个周长 $2\\pi r$。"),
        },
      ],
      solution: t(
        `In one period of $${qty(T, "s")}$ the body goes once round the circumference, $2\\pi r$:

$$v = \\frac{2\\pi r}{T} = \\frac{2\\pi \\times ${show(r)}}{${show(T)}} \\approx ${qty(v, "m/s")}.$$

**Check.** At $${show(v)}\\ \\mathrm{m/s}$ for $${show(T)}\\ \\mathrm{s}$ the body travels $${show(v.mul(T))}\\ \\mathrm{m}$, the circumference $2\\pi \\times ${show(r)} \\approx ${show(decimal(2 * Math.PI * r.toNumber()))}\\ \\mathrm{m}$. ✓`,
        `在一个周期 $${qty(T, "s")}$ 内，物体沿圆周走过一圈，路程为 $2\\pi r$：

$$v = \\frac{2\\pi r}{T} = \\frac{2\\pi \\times ${show(r)}}{${show(T)}} \\approx ${qty(v, "m/s")}.$$

**检验。** 以 $${show(v)}\\ \\mathrm{m/s}$ 运动 $${show(T)}\\ \\mathrm{s}$，路程为 $${show(v.mul(T))}\\ \\mathrm{m}$，正是周长 $2\\pi \\times ${show(r)} \\approx ${show(decimal(2 * Math.PI * r.toNumber()))}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

/** angularVelocityTopic teaches period, frequency, angular velocity and the speed of a body moving round a circle. */
export const angularVelocityTopic: TopicDef = {
  id: "angular-velocity",
  title: t("Period, Frequency and Angular Velocity", "周期、频率和角速度"),
  summary: t(
    "Find the period and frequency of steady turning, the angular velocity in radians per second, and the speed round a circle.",
    "求匀速转动的周期和频率、以弧度每秒为单位的角速度，以及圆周运动的线速度。",
  ),
  strand: "mechanics",
  prerequisites: ["average-speed"],
  encompasses: [{ topic: "average-speed", weight: 0.2 }],
  intro: t(
    `Wheels, fans, fairground rides, the hands of a clock and satellites all move round circles. When they do so at a steady rate, the motion is **uniform circular motion**: the speed stays the same, but the direction keeps changing.

Steady turning is described by how long one turn takes, the **period**, or how many turns are made each second, the **frequency**. The angle turned each second is the **angular velocity**, measured in radians per second; it is the same for every point of a turning wheel, while the speed of a point grows with its distance from the axle.

In this lesson we find periods, frequencies and angular velocities, and the speed of a body moving round a circle.`,
    `车轮、风扇、游乐设施、钟表的指针和人造卫星都在做圆周运动。如果转动得均匀，就是**匀速圆周运动**：速度大小不变，方向却不断改变。

匀速转动可以用转一圈所用的时间，即**周期**，或每秒转的圈数，即**频率**来描述。每秒转过的角度叫**角速度**，单位是弧度每秒；转动的轮子上各点的角速度都相同，而各点的速度大小随着到轴的距离增大而增大。

这节课求周期、频率和角速度，以及圆周运动的线速度。`,
  ),
  knowledgePoints: [periodFrequency, angularVelocity, circleSpeed],
};

const centripetalFromSpeed: KnowledgePointDef = {
  id: "centripetal-acceleration-from-speed",
  title: t("Centripetal acceleration from the speed", "由线速度求向心加速度"),
  explanation: t(
    `A body moving round a circle at a steady speed is still accelerating, because the direction of its velocity keeps changing. The acceleration points to the centre of the circle, and is called **centripetal**. For speed $v$ on a circle of radius $r$,

$$a = \\frac{v^{2}}{r}.$$

A car going round a roundabout of radius $20\\ \\mathrm{m}$ at $10\\ \\mathrm{m/s}$ has $a = \\frac{10^{2}}{20} = 5\\ \\mathrm{m/s^2}$ towards the centre.

> **Watch out.** The speed is squared and the radius is not: doubling the speed makes the acceleration four times larger, while doubling the radius halves it.`,
    `做匀速圆周运动的物体速度大小不变，却仍有加速度，因为速度的方向不断改变。这个加速度指向圆心，叫**向心加速度**。速度为 $v$、半径为 $r$ 时，

$$a = \\frac{v^{2}}{r}.$$

汽车以 $10\\ \\mathrm{m/s}$ 绕半径为 $20\\ \\mathrm{m}$ 的环岛行驶，向心加速度为 $a = \\frac{10^{2}}{20} = 5\\ \\mathrm{m/s^2}$，指向圆心。

> **注意。** 速度要平方，半径不平方：速度加倍，加速度变为四倍；半径加倍，加速度减半。`,
  ),
  generate(rng) {
    const cases = [
      { en: "A car drives round a roundabout", zh: "汽车绕环岛行驶", v: [8, 10, 12, 15], r: [15, 20, 25, 30, 40] },
      { en: "A runner rounds the bend of a track", zh: "运动员跑过跑道的弯道", v: [6, 7, 8, 9], r: [32, 36, 40] },
      { en: "A train takes a curve of the line", zh: "列车通过铁路弯道", v: [20, 25, 30, 40], r: [500, 800, 1000, 1200] },
      {
        en: "A stone whirled on a string moves in a horizontal circle",
        zh: "用绳子甩动的石块在水平面内做圆周运动",
        v: [3, 4, 5, 6],
        r: ["0.5", "0.8", "1", "1.2"],
      },
    ] as const;
    const c = rng.cycle(cases);
    const v = Q.parse(String(rng.pick<string | number>(c.v)));
    const r = Q.parse(String(rng.pick<string | number>(c.r)));
    const a = v.pow(2).div(r);
    return quantityProblem({
      prompt: t(
        `${c.en} at a steady speed of $${qty(v, "m/s")}$, on a circle of radius $${qty(r, "m")}$. What is its centripetal acceleration?`,
        `${c.zh}，速度大小恒为 $${qty(v, "m/s")}$，圆周半径为 $${qty(r, "m")}$。它的向心加速度是多少？`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        { value: v.div(r), why: t("Square the speed: $a = \\frac{v^{2}}{r}$.", "速度要平方：$a = \\frac{v^{2}}{r}$。") },
        {
          value: v.pow(2).mul(r),
          why: t("Divide by the radius: a tighter circle needs a larger acceleration.", "要除以半径：圆越小，所需的加速度越大。"),
        },
        {
          value: Q.of(0),
          why: t(
            "The speed is steady but the direction changes, and a change of velocity is an acceleration.",
            "速度大小不变，但方向在变，速度变化就有加速度。",
          ),
        },
      ],
      solution: t(
        `The velocity keeps turning towards the centre, so there is a centripetal acceleration:

$$a = \\frac{v^{2}}{r} = \\frac{${show(v)}^{2}}{${show(r)}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** $a r = ${show(a)} \\times ${show(r)} ${approx(a.mul(r))} ${show(a.mul(r))} = ${show(v)}^{2}$. ✓`,
        `速度方向不断转向圆心，所以有向心加速度：

$$a = \\frac{v^{2}}{r} = \\frac{${show(v)}^{2}}{${show(r)}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** $a r = ${show(a)} \\times ${show(r)} ${approx(a.mul(r))} ${show(a.mul(r))} = ${show(v)}^{2}$。✓`,
      ),
    });
  },
};

const centripetalFromOmega: KnowledgePointDef = {
  id: "centripetal-acceleration-from-angular-velocity",
  title: t("Centripetal acceleration from the angular velocity", "由角速度求向心加速度"),
  explanation: t(
    `Since $v = \\omega r$, the centripetal acceleration can also be written with the angular velocity:

$$a = \\frac{v^{2}}{r} = \\omega^{2} r.$$

This form suits a turning wheel or drum, where every point has the same $\\omega$: the farther out, the larger the acceleration. The drum of a washing machine of radius $0.25\\ \\mathrm{m}$ spinning at $\\omega = 100\\ \\mathrm{rad/s}$ gives its clothes $a = 100^{2} \\times 0.25 = 2500\\ \\mathrm{m/s^2}$.

> **Watch out.** Here the radius multiplies: $\\omega^{2} r$, not $\\frac{\\omega^{2}}{r}$. With $v$ it divides, with $\\omega$ it multiplies.`,
    `因为 $v = \\omega r$，向心加速度也可以用角速度表示：

$$a = \\frac{v^{2}}{r} = \\omega^{2} r.$$

这个形式适用于转动的轮子或滚筒，其上各点的 $\\omega$ 相同：越靠外，加速度越大。半径为 $0.25\\ \\mathrm{m}$ 的洗衣机滚筒以 $\\omega = 100\\ \\mathrm{rad/s}$ 转动时，衣物的加速度为 $a = 100^{2} \\times 0.25 = 2500\\ \\mathrm{m/s^2}$。

> **注意。** 这里半径是乘的：$\\omega^{2} r$，而不是 $\\frac{\\omega^{2}}{r}$。用 $v$ 时除以半径，用 $\\omega$ 时乘以半径。`,
  ),
  generate(rng) {
    const cases = [
      { en: "A point on the drum of a washing machine", zh: "洗衣机滚筒上的一点", w: [80, 100, 120, 150], r: ["0.2", "0.25", "0.3"] },
      { en: "A sample in a centrifuge", zh: "离心机中的样品", w: [300, 400, 500, 600], r: ["0.08", "0.1", "0.12", "0.15"] },
      { en: "A child on a playground roundabout", zh: "游乐场转盘上的孩子", w: ["1.2", "1.5", "2", "2.5"], r: ["1", "1.5", "2"] },
      { en: "A rider on a spinning fairground ride", zh: "旋转游乐设施上的乘客", w: ["1.5", "2", "2.5", "3"], r: [4, 5, 6, 8] },
    ] as const;
    const c = rng.cycle(cases);
    const w = Q.parse(String(rng.pick<string | number>(c.w)));
    const r = Q.parse(String(rng.pick<string | number>(c.r)));
    const a = w.pow(2).mul(r);
    return quantityProblem({
      prompt: t(
        `${c.en} turns with an angular velocity of $${qty(w, "rad/s")}$ at $${qty(r, "m")}$ from the axis. What is its centripetal acceleration?`,
        `${c.zh}到转轴的距离为 $${qty(r, "m")}$，角速度为 $${qty(w, "rad/s")}$。它的向心加速度是多少？`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        {
          value: w.pow(2).div(r),
          why: t(
            "With the angular velocity the radius multiplies: $a = \\omega^{2} r$.",
            "用角速度表示时要乘以半径：$a = \\omega^{2} r$。",
          ),
        },
        {
          value: w.mul(r),
          why: t(
            "This is the speed $v = \\omega r$. The acceleration is $\\omega^{2} r$.",
            "这是线速度 $v = \\omega r$。加速度是 $\\omega^{2} r$。",
          ),
        },
        {
          value: w.mul(r).pow(2),
          why: t(
            "Square only $\\omega$: $a = \\omega^{2} r$, or $\\frac{v^{2}}{r}$ with $v = \\omega r$.",
            "只有 $\\omega$ 要平方：$a = \\omega^{2} r$，或用 $v = \\omega r$ 代入 $\\frac{v^{2}}{r}$。",
          ),
        },
      ],
      solution: t(
        `Every point of the turning body has the angular velocity $\\omega = ${qty(w, "rad/s")}$, and this one is $${qty(r, "m")}$ from the axis:

$$a = \\omega^{2} r = ${show(w)}^{2} \\times ${show(r)} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** With $v = \\omega r = ${show(w.mul(r))}\\ \\mathrm{m/s}$, $\\frac{v^{2}}{r} = \\frac{${show(w.mul(r))}^{2}}{${show(r)}} ${approx(a)} ${show(a)}\\ \\mathrm{m/s^2}$, the same. ✓`,
        `转动物体上各点的角速度都是 $\\omega = ${qty(w, "rad/s")}$，这一点到转轴的距离为 $${qty(r, "m")}$：

$$a = \\omega^{2} r = ${show(w)}^{2} \\times ${show(r)} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 线速度 $v = \\omega r = ${show(w.mul(r))}\\ \\mathrm{m/s}$，$\\frac{v^{2}}{r} = \\frac{${show(w.mul(r))}^{2}}{${show(r)}} ${approx(a)} ${show(a)}\\ \\mathrm{m/s^2}$，结果相同。✓`,
      ),
    });
  },
};

const turning: readonly Text[] = [
  t("a car driving round a roundabout at a steady speed", "以恒定速率绕环岛行驶的汽车"),
  t("a satellite in a circular orbit round the Earth", "沿圆形轨道绕地球运行的卫星"),
  t("a stone whirled in a horizontal circle on a string", "用绳子在水平面内甩动的石块"),
  t("the Moon going round the Earth, taken as a circle", "绕地球运行的月球（轨道看作圆）"),
  t("a capsule of a fairground wheel turning steadily", "匀速转动的摩天轮的座舱"),
  t("clothes pressed against the wall of a spinning washing machine drum", "紧贴在旋转的洗衣机滚筒壁上的衣物"),
  t("a child on a turning playground roundabout", "转动的游乐场转盘上的孩子"),
  t("a runner going round the bend of a track at a steady speed", "以恒定速率跑过弯道的运动员"),
  t("a train taking a circular curve of the line at a steady speed", "以恒定速率通过圆弧形弯道的列车"),
  t("an electron going round a nucleus in a simple model of the atom", "原子的简单模型中绕原子核运动的电子"),
  t("the tip of the second hand of a clock", "时钟秒针的针尖"),
  t("a cyclist riding round a circular track at a steady speed", "以恒定速率在圆形赛道上骑行的自行车运动员"),
];

const centripetalDirection: KnowledgePointDef = {
  id: "direction-of-centripetal-acceleration",
  title: t("The direction of the acceleration", "向心加速度的方向"),
  explanation: t(
    `In uniform circular motion the velocity at each moment is along the **tangent** to the circle, and its size stays the same. What changes is its direction, always turning towards the inside of the circle. So the acceleration, and the resultant force that causes it, point **towards the centre** at every moment, at right angles to the velocity.

> **Watch out.** A steady speed does not mean zero acceleration: a changing direction is a changing velocity. And nothing pushes the body outwards: if the inward force stopped, it would fly off along the tangent, not outwards along the radius.`,
    `匀速圆周运动中，任一时刻的速度沿圆的**切线**方向，大小不变。变化的是速度的方向，它总是转向圆的内侧。所以加速度和产生它的合力，时时刻刻都**指向圆心**，与速度垂直。

> **注意。** 速率不变并不意味着加速度为零：方向改变，速度就在改变。也没有什么力把物体向外推：如果指向圆心的力消失，物体会沿切线飞出，而不是沿半径向外飞出。`,
  ),
  generate(rng) {
    const what = rng.cycle(turning);
    const centre = t("towards the centre of the circle", "指向圆心");
    const tangent = t("along the tangent, the way it is moving", "沿切线，指向运动方向");
    const outwards = t("away from the centre of the circle", "背离圆心");
    const none = t("it has no acceleration, since its speed is steady", "没有加速度，因为速率不变");
    return choiceProblem(rng, {
      prompt: t(`Which way does the acceleration of ${what.en} point?`, `${what["zh-CN"]}，它的加速度方向如何？`),
      correct: centre,
      wrong: [
        {
          text: tangent,
          why: t(
            "The velocity is along the tangent; its change, the acceleration, is towards the centre.",
            "速度沿切线方向；速度的变化，即加速度，指向圆心。",
          ),
        },
        {
          text: outwards,
          why: t(
            "Nothing pulls it outwards: the velocity keeps turning inwards, so the acceleration points in.",
            "没有向外的拉力：速度不断向内转，加速度指向圆心。",
          ),
        },
        {
          text: none,
          why: t(
            "The direction of the velocity changes, so the velocity changes: there is an acceleration.",
            "速度方向在变，速度就在变：有加速度。",
          ),
        },
      ],
      solution: t(
        `The speed of ${what.en} is steady, but the direction of its velocity keeps turning towards the inside of the circle. That change of velocity is an acceleration pointing **towards the centre of the circle**.

**Check.** The acceleration is at right angles to the velocity, along the radius, so it changes only the direction of motion, not the speed. ✓`,
        `${what["zh-CN"]}速率不变，但速度方向不断转向圆的内侧。速度的这种变化就是**指向圆心**的加速度。

**检验。** 加速度沿半径方向，与速度垂直，所以只改变运动方向，不改变速率。✓`,
      ),
    });
  },
};

/** centripetalAcceleration teaches the size and direction of the acceleration of uniform circular motion. */
export const centripetalAcceleration: TopicDef = {
  id: "centripetal-acceleration",
  title: t("Centripetal Acceleration", "向心加速度"),
  summary: t(
    "Find the centripetal acceleration of uniform circular motion from the speed or the angular velocity, and give its direction.",
    "由线速度或角速度求匀速圆周运动的向心加速度，并判断它的方向。",
  ),
  strand: "mechanics",
  prerequisites: ["angular-velocity", "acceleration"],
  encompasses: [{ topic: "angular-velocity", weight: 0.3 }],
  intro: t(
    `A car going round a roundabout at a steady $10\\ \\mathrm{m/s}$ is not moving at a constant velocity: every moment its direction changes. A change of velocity is an acceleration, so a body in uniform circular motion is accelerating all the time, even though its speedometer reading never changes.

The acceleration points towards the centre of the circle and is called **centripetal**, "centre-seeking". Its size depends on how fast the body goes and how tight the circle is: $a = \\frac{v^{2}}{r} = \\omega^{2} r$.

In this lesson we find centripetal accelerations and their direction.`,
    `汽车以恒定的 $10\\ \\mathrm{m/s}$ 绕环岛行驶，速度并不恒定：每时每刻方向都在变。速度变化就有加速度，所以做匀速圆周运动的物体始终在加速，尽管速度表的读数一直不变。

这个加速度指向圆心，叫**向心加速度**。它的大小取决于物体运动得多快、圆周多小：$a = \\frac{v^{2}}{r} = \\omega^{2} r$。

这节课求向心加速度的大小和方向。`,
  ),
  knowledgePoints: [centripetalFromSpeed, centripetalFromOmega, centripetalDirection],
};

const forceFromSpeed: KnowledgePointDef = {
  id: "centripetal-force-from-speed",
  title: t("The force needed to move in a circle", "做圆周运动所需的向心力"),
  explanation: t(
    `By Newton's second law, the centripetal acceleration needs a resultant force towards the centre, the **centripetal force**:

$$F = ma = \\frac{mv^{2}}{r} = m\\omega^{2} r.$$

A car of $1200\\ \\mathrm{kg}$ going round a bend of radius $50\\ \\mathrm{m}$ at $10\\ \\mathrm{m/s}$ needs $F = \\frac{1200 \\times 10^{2}}{50} = 2400\\ \\mathrm{N}$ towards the centre.

> **Watch out.** The centripetal force is not an extra force of its own: it is the resultant of the real forces, such as friction, tension or gravity, that point towards the centre.`,
    `由牛顿第二定律，向心加速度需要一个指向圆心的合力，即**向心力**：

$$F = ma = \\frac{mv^{2}}{r} = m\\omega^{2} r.$$

质量为 $1200\\ \\mathrm{kg}$ 的汽车以 $10\\ \\mathrm{m/s}$ 通过半径为 $50\\ \\mathrm{m}$ 的弯道，需要 $F = \\frac{1200 \\times 10^{2}}{50} = 2400\\ \\mathrm{N}$ 指向圆心的力。

> **注意。** 向心力不是另外一种力：它是摩擦力、拉力、重力等实际的力指向圆心方向的合力。`,
  ),
  generate(rng) {
    const cases = [
      { en: "A car of mass", zh: "质量为", what: "的汽车", m: [900, 1000, 1200, 1500], v: [8, 10, 12, 15], r: [30, 40, 50, 60] },
      {
        en: "A cyclist riding a bicycle, of total mass",
        zh: "总质量为",
        what: "的骑车人和自行车",
        m: [70, 75, 80, 90],
        v: [5, 6, 8],
        r: [10, 15, 20, 25],
      },
      {
        en: "A ball on a string, of mass",
        zh: "质量为",
        what: "的小球用绳系着，",
        m: ["0.2", "0.25", "0.5"],
        v: [2, 3, 4, 5],
        r: ["0.5", "0.8", "1"],
      },
      { en: "A runner of mass", zh: "质量为", what: "的运动员", m: [50, 60, 65, 70], v: [6, 7, 8], r: [32, 36, 40] },
    ] as const;
    const c = rng.cycle(cases);
    const m = Q.parse(String(rng.pick<string | number>(c.m)));
    const v = Q.parse(String(rng.pick<string | number>(c.v)));
    const r = Q.parse(String(rng.pick<string | number>(c.r)));
    const F = m.mul(v.pow(2)).div(r);
    return quantityProblem({
      prompt: t(
        `${c.en} $${qty(m, "kg")}$${c.en.includes(",") ? "," : ""} moves round a horizontal circle of radius $${qty(r, "m")}$ at a steady $${qty(v, "m/s")}$. What centripetal force is needed?`,
        `${c.zh} $${qty(m, "kg")}$ ${c.what}以恒定的 $${qty(v, "m/s")}$ 沿半径为 $${qty(r, "m")}$ 的水平圆周运动。需要多大的向心力？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        { value: m.mul(v).div(r), why: t("Square the speed: $F = \\frac{mv^{2}}{r}$.", "速度要平方：$F = \\frac{mv^{2}}{r}$。") },
        { value: v.pow(2).div(r), why: t("This is the acceleration. Multiply by the mass for the force.", "这是加速度。乘以质量才是力。") },
        {
          value: m.mul(v.pow(2)).mul(r),
          why: t("Divide by the radius: a tighter circle needs a larger force.", "要除以半径：圆越小，所需的力越大。"),
        },
      ],
      solution: t(
        `The centripetal acceleration is $a = \\frac{v^{2}}{r} = \\frac{${show(v)}^{2}}{${show(r)}} ${approx(v.pow(2).div(r))} ${qty(v.pow(2).div(r), "m/s^2")}$, and by Newton's second law the force towards the centre is

$$F = ma = \\frac{mv^{2}}{r} = \\frac{${show(m)} \\times ${show(v)}^{2}}{${show(r)}} ${approx(F)} ${qty(F, "N")}.$$

**Check.** $\\frac{F}{m} = \\frac{${show(F)}}{${show(m)}} ${approx(F.div(m))} ${show(F.div(m))}\\ \\mathrm{m/s^2}$, the centripetal acceleration. ✓`,
        `向心加速度为 $a = \\frac{v^{2}}{r} = \\frac{${show(v)}^{2}}{${show(r)}} ${approx(v.pow(2).div(r))} ${qty(v.pow(2).div(r), "m/s^2")}$，由牛顿第二定律，指向圆心的力为

$$F = ma = \\frac{mv^{2}}{r} = \\frac{${show(m)} \\times ${show(v)}^{2}}{${show(r)}} ${approx(F)} ${qty(F, "N")}.$$

**检验。** $\\frac{F}{m} = \\frac{${show(F)}}{${show(m)}} ${approx(F.div(m))} ${show(F.div(m))}\\ \\mathrm{m/s^2}$，正是向心加速度。✓`,
      ),
    });
  },
};

/** Provider is a circular motion and the force that keeps it on its circle. */
const providers: readonly { what: Text; force: "friction" | "gravity" | "tension" | "normal" | "electric" }[] = [
  { what: t("a car going round a flat bend", "在水平弯道上转弯的汽车"), force: "friction" },
  { what: t("a satellite orbiting the Earth", "绕地球运行的卫星"), force: "gravity" },
  { what: t("a stone whirled in a horizontal circle on a string", "用绳子在水平面内甩动的石块"), force: "tension" },
  { what: t("clothes against the wall of a spinning washing machine drum", "贴在旋转的洗衣机滚筒壁上的衣物"), force: "normal" },
  { what: t("an electron going round a nucleus in a simple model of the atom", "原子的简单模型中绕原子核运动的电子"), force: "electric" },
  { what: t("the Earth going round the Sun", "绕太阳公转的地球"), force: "gravity" },
  { what: t("a coin turning with a record turntable without slipping", "随唱片转盘一起转动而不打滑的硬币"), force: "friction" },
  { what: t("a hammer thrower's hammer, swung round on its wire", "链球运动员用链子甩动的链球"), force: "tension" },
  { what: t('a rider on the wall of a spinning "wall of death" ride', '在旋转的"魔鬼转筒"游乐设施里贴着筒壁的乘客'), force: "normal" },
  { what: t("the Moon going round the Earth", "绕地球运行的月球"), force: "gravity" },
  { what: t("a runner rounding the bend of a flat track", "在水平跑道弯道上奔跑的运动员"), force: "friction" },
  { what: t("a conker swung round on a string", "用绳子甩动的七叶树果"), force: "tension" },
];

const forceNames = {
  friction: t("friction from the ground", "地面的摩擦力"),
  gravity: t("gravitational attraction", "万有引力"),
  tension: t("the tension of the string or wire", "绳或链的拉力"),
  normal: t("the push of the wall, a normal force", "筒壁的支持力（弹力）"),
  electric: t("electric attraction", "电荷间的吸引力"),
} as const;

const providedBy: KnowledgePointDef = {
  id: "what-provides-the-centripetal-force",
  title: t("What provides the centripetal force", "向心力由什么力提供"),
  explanation: t(
    `Every circular motion needs a real force towards the centre, and each finds it in a different place:

- a car on a flat bend: **friction** between the tyres and the road;
- a satellite or a planet: **gravitational attraction** to the body it orbits;
- a stone whirled on a string: the **tension** of the string;
- clothes in a spinning drum: the **push of the wall** on them, a normal force;
- an electron round a nucleus: **electric attraction**.

> **Watch out.** There is no outward "centrifugal force" acting on the body: what we feel pressing us outwards on a ride is the wall or seat pushing us inwards, making us turn.`,
    `每个圆周运动都需要一个指向圆心的实际的力，不同情况下由不同的力提供：

- 汽车在水平弯道上转弯：轮胎与路面间的**摩擦力**；
- 卫星或行星：受到的中心天体的**万有引力**；
- 用绳子甩动的石块：绳的**拉力**；
- 旋转滚筒中的衣物：**筒壁对衣物的支持力**（弹力）；
- 绕原子核运动的电子：**电荷间的吸引力**。

> **注意。** 物体并不受向外的"离心力"：乘坐游乐设施时感到被向外压，其实是筒壁或座椅在把我们向内推，使我们转弯。`,
  ),
  generate(rng) {
    const p = rng.cycle(providers);
    const correct = forceNames[p.force];
    const centrifugal = t("an outward centrifugal force", "向外的离心力");
    const others = (Object.keys(forceNames) as (keyof typeof forceNames)[]).filter((k) => k !== p.force);
    const picked = rng.shuffle(others).slice(0, 2);
    return choiceProblem(rng, {
      prompt: t(`What provides the centripetal force on ${p.what.en}?`, `${p.what["zh-CN"]}，向心力由什么力提供？`),
      correct,
      wrong: [
        ...picked.map((k) => ({
          text: forceNames[k],
          why: t("Ask which real force points towards the centre of this circle.", "想一想：在这个圆周运动中，哪个实际的力指向圆心？"),
        })),
        {
          text: centrifugal,
          why: t(
            "No outward force acts: the body needs an inward force to turn, and something real must supply it.",
            "并没有向外的力：物体转弯需要向内的力，必须由某个实际的力提供。",
          ),
        },
      ],
      solution: t(
        `The force towards the centre of the circle for ${p.what.en} is **${correct.en}**: it is the only force acting that points inwards along the radius.

**Check.** Were that force to vanish, ${p.what.en} would carry on along the tangent in a straight line, so it is indeed the force that keeps the motion circular. ✓`,
        `${p.what["zh-CN"]}，指向圆心的力是**${correct["zh-CN"]}**：在作用于它的力中，只有这个力沿半径指向圆心。

**检验。** 如果这个力消失，物体会沿切线做直线运动，所以正是它维持着圆周运动。✓`,
      ),
    });
  },
};

const flatBend: KnowledgePointDef = {
  id: "speed-on-a-flat-bend",
  title: t("The fastest speed round a flat bend", "水平弯道上的最大速度"),
  explanation: t(
    `On a flat bend only friction pulls a car towards the centre. The largest friction the road can give is $\\mu mg$, where $\\mu$ is the coefficient of friction between the tyres and the road. The car keeps its circle as long as the force it needs is no more than this:

$$\\frac{mv^{2}}{r} \\le \\mu mg, \\qquad v_{\\max} = \\sqrt{\\mu g r}.$$

The mass cancels. On a bend of radius $40\\ \\mathrm{m}$ with $\\mu = 0.5$, $v_{\\max} = \\sqrt{0.5 \\times 9.8 \\times 40} = 14\\ \\mathrm{m/s}$; on a wet road with $\\mu = 0.2$ only about $8.9\\ \\mathrm{m/s}$.

> **Watch out.** The answer does not depend on the mass of the car, and it needs a square root: $\\mu g r$ is $v^{2}$.`,
    `在水平弯道上，只有摩擦力把汽车拉向圆心。路面能提供的最大摩擦力是 $\\mu mg$，$\\mu$ 是轮胎与路面间的动摩擦因数。只要所需的向心力不超过它，汽车就能沿圆周行驶：

$$\\frac{mv^{2}}{r} \\le \\mu mg, \\qquad v_{\\max} = \\sqrt{\\mu g r}.$$

质量约去了。在半径为 $40\\ \\mathrm{m}$、$\\mu = 0.5$ 的弯道上，$v_{\\max} = \\sqrt{0.5 \\times 9.8 \\times 40} = 14\\ \\mathrm{m/s}$；在 $\\mu = 0.2$ 的湿滑路面上，只有约 $8.9\\ \\mathrm{m/s}$。

> **注意。** 结果与汽车的质量无关，而且要开平方：$\\mu g r$ 是 $v^{2}$。`,
  ),
  generate(rng) {
    const mu = Q.parse(rng.cycle(["0.5", "0.6", "0.4", "0.7", "0.2", "0.8"]));
    const r = Q.of(rng.pick([20, 25, 30, 40, 50, 60, 80]));
    const m = Q.of(rng.pick([900, 1100, 1300, 1500]));
    const squared = mu.mul(g).mul(r);
    const v = decimal(Math.sqrt(squared.toNumber()));
    return quantityProblem({
      prompt: t(
        `A car of mass $${qty(m, "kg")}$ goes round a flat bend of radius $${qty(r, "m")}$. The coefficient of friction between its tyres and the road is $${show(mu)}$. Taking $g = ${qty(g, "m/s^2")}$, what is the greatest speed at which it can take the bend without skidding?`,
        `质量为 $${qty(m, "kg")}$ 的汽车通过半径为 $${qty(r, "m")}$ 的水平弯道，轮胎与路面间的动摩擦因数为 $${show(mu)}$。取 $g = ${qty(g, "m/s^2")}$，汽车不打滑地通过弯道的最大速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: squared, why: t("This is $v^{2}$: take its square root.", "这是 $v^{2}$：还要开平方。") },
        {
          value: decimal(Math.sqrt(mu.mul(r).toNumber())),
          why: t(
            "The friction is $\\mu mg$, so $g$ belongs inside the root: $v = \\sqrt{\\mu g r}$.",
            "摩擦力是 $\\mu mg$，根号内要有 $g$：$v = \\sqrt{\\mu g r}$。",
          ),
        },
        {
          value: decimal(Math.sqrt(squared.mul(m).toNumber())),
          why: t("The mass appears on both sides and cancels.", "质量在两边都出现，可以约去。"),
        },
      ],
      solution: t(
        `Friction is the only force towards the centre, and at most $\\mu mg$. At the fastest speed it is just enough:

$$\\frac{mv^{2}}{r} = \\mu mg \\quad\\Rightarrow\\quad v = \\sqrt{\\mu g r} = \\sqrt{${show(mu)} \\times ${show(g)} \\times ${show(r)}} = \\sqrt{${show(squared)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** At that speed the car needs $\\frac{v^{2}}{r} \\approx ${show(squared.div(r))}\\ \\mathrm{m/s^2}$, which is $\\mu g = ${show(mu.mul(g))}\\ \\mathrm{m/s^2}$, the most friction can give. ✓`,
        `摩擦力是唯一指向圆心的力，最大为 $\\mu mg$。速度最大时，它恰好够用：

$$\\frac{mv^{2}}{r} = \\mu mg \\quad\\Rightarrow\\quad v = \\sqrt{\\mu g r} = \\sqrt{${show(mu)} \\times ${show(g)} \\times ${show(r)}} = \\sqrt{${show(squared)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 这个速度下汽车所需的向心加速度为 $\\frac{v^{2}}{r} \\approx ${show(squared.div(r))}\\ \\mathrm{m/s^2}$，正是 $\\mu g = ${show(mu.mul(g))}\\ \\mathrm{m/s^2}$，即摩擦力所能提供的最大值。✓`,
      ),
    });
  },
};

/** centripetalForce teaches the resultant force of circular motion and where it comes from. */
export const centripetalForce: TopicDef = {
  id: "centripetal-force",
  title: t("Centripetal Force", "向心力"),
  summary: t(
    "Find the centripetal force a circular motion needs, say which real force provides it, and find the fastest speed round a flat bend.",
    "求圆周运动所需的向心力，判断它由哪个实际的力提供，并求水平弯道上的最大速度。",
  ),
  strand: "mechanics",
  prerequisites: ["centripetal-acceleration", "friction"],
  encompasses: [
    { topic: "centripetal-acceleration", weight: 0.3 },
    { topic: "newtons-second-law", weight: 0.2 },
  ],
  intro: t(
    `By Newton's first law a moving body goes straight on unless a force acts on it. So a body moving round a circle must have a resultant force on it, and since its acceleration points to the centre, so does the force: the **centripetal force**, $F = \\frac{mv^{2}}{r}$.

The name says what the force does, not what it is. On a bend it is friction, in orbit it is gravity, on a string it is tension. Whenever the real forces cannot supply enough, the body leaves its circle: a car skids outwards on ice, a string snaps and the stone flies off along the tangent.

In this lesson we find the centripetal force a motion needs, say what provides it, and find how fast a car can take a flat bend.`,
    `由牛顿第一定律，运动的物体如果不受力，就会沿直线运动下去。所以做圆周运动的物体一定受到合力的作用；它的加速度指向圆心，合力也指向圆心，这就是**向心力**，$F = \\frac{mv^{2}}{r}$。

这个名称说的是力的作用效果，而不是力的种类。转弯时它是摩擦力，在轨道上是万有引力，用绳子甩动时是拉力。一旦实际的力提供不了足够的向心力，物体就会离开圆周：汽车在冰面上向外侧滑，绳子断了，石块沿切线飞出。

这节课求圆周运动所需的向心力，判断它由什么力提供，并求汽车通过水平弯道的最大速度。`,
  ),
  knowledgePoints: [forceFromSpeed, providedBy, flatBend],
};

/**
 * bottomFigure draws a ball at the lowest point of a vertical circle with the tension and the weight on it, to scale for
 * the example of the explanation: $14.9\ \mathrm{N}$ up and $4.9\ \mathrm{N}$ down, 4 units to the newton.
 */
const bottomFigure: Figure = {
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle"><circle cx="130" cy="90" r="70" stroke-dasharray="4 4"/><line x1="130" y1="90" x2="80.5" y2="40.5"/><circle cx="130" cy="90" r="2.5" fill="currentColor" stroke="none"/><text x="117" y="86" stroke="none" fill="currentColor">O</text><text x="96" y="74" stroke="none" fill="currentColor" font-style="italic">r</text><g class="action" stroke-width="2"><line x1="130" y1="160" x2="130" y2="109.4"/><polygon points="130,100.4 126,109.4 134,109.4" fill="currentColor" stroke="none"/><line x1="130" y1="160" x2="130" y2="170.6"/><polygon points="130,179.6 126,170.6 134,170.6" fill="currentColor" stroke="none"/></g><g stroke-width="2"><line x1="137" y1="160" x2="168" y2="160"/><polygon points="177,160 168,156 168,164" fill="currentColor" stroke="none"/></g><circle class="accent" cx="130" cy="160" r="6" fill="currentColor" stroke="none"/><text x="140" y="114" stroke="none" fill="currentColor" font-style="italic" text-anchor="start">T</text><text x="140" y="184" stroke="none" fill="currentColor" font-style="italic" text-anchor="start">mg</text><text x="183" y="164" stroke="none" fill="currentColor" font-style="italic" text-anchor="start">v</text></svg>`,
  alt: t(
    "A ball on a string moves in a vertical circle of radius r about the centre O. At the lowest point the tension T points up, towards O, and the weight mg points down; T is drawn three times as long as mg, as in the example of 14.9 N and 4.9 N. The velocity v is horizontal, along the circle.",
    "小球系在绳上，绕圆心 O 在竖直平面内做半径为 r 的圆周运动。在最低点，拉力 T 向上指向 O，重力 mg 向下；T 画得是 mg 的三倍长，与例子中的 14.9 N 和 4.9 N 相符。速度 v 沿水平方向，与圆相切。",
  ),
};

const swingBottom: KnowledgePointDef = {
  id: "tension-at-the-bottom",
  title: t("Tension at the bottom of a vertical circle", "竖直圆周最低点的拉力"),
  figures: [bottomFigure],
  explanation: t(
    `At the bottom of a vertical circle, the string pulls up with tension $T$ and gravity pulls down with $mg$. Their resultant, upwards towards the centre, gives the centripetal force:

$$T - mg = \\frac{mv^{2}}{r}, \\qquad T = mg + \\frac{mv^{2}}{r}.$$

{{figure 0}}

A ball of $0.5\\ \\mathrm{kg}$ moving at $4\\ \\mathrm{m/s}$ on a string of $0.8\\ \\mathrm{m}$ has $T = 0.5 \\times 9.8 + \\frac{0.5 \\times 16}{0.8} = 14.9\\ \\mathrm{N}$ at the bottom, three times its weight. That is why a swing feels heaviest at the bottom.

> **Watch out.** The tension must hold up the weight **and** supply the centripetal force: it is more than $\\frac{mv^{2}}{r}$ by $mg$.`,
    `在竖直圆周的最低点，绳子以拉力 $T$ 向上拉，重力 $mg$ 向下。两者的合力向上，指向圆心，提供向心力：

$$T - mg = \\frac{mv^{2}}{r}, \\qquad T = mg + \\frac{mv^{2}}{r}.$$

{{figure 0}}

质量为 $0.5\\ \\mathrm{kg}$ 的小球系在 $0.8\\ \\mathrm{m}$ 长的绳上，以 $4\\ \\mathrm{m/s}$ 经过最低点时，$T = 0.5 \\times 9.8 + \\frac{0.5 \\times 16}{0.8} = 14.9\\ \\mathrm{N}$，约为重力的三倍。所以荡秋千时在最低点感觉最"重"。

> **注意。** 拉力既要承受重力，**又**要提供向心力：它比 $\\frac{mv^{2}}{r}$ 大 $mg$。`,
  ),
  generate(rng) {
    const swingers = [
      { en: "A ball of mass", zh: "小球", m: ["0.2", "0.5", "0.4", "0.3"], r: ["0.5", "0.8", "1", "1.2"], v: [2, 3, 4, 5] },
      { en: "A child of mass", zh: "孩子", m: [25, 30, 35, 40], r: ["2", "2.5", "3"], v: [3, 4, 5] },
      { en: "A bucket of water of mass", zh: "一桶水", m: ["2", "2.5", "3"], r: ["0.8", "1"], v: [4, 5, 6] },
    ] as const;
    const s = rng.cycle(swingers);
    const m = Q.parse(String(rng.pick<string | number>(s.m)));
    const r = Q.parse(String(rng.pick<string | number>(s.r)));
    const v = Q.of(rng.pick(s.v));
    const needed = m.mul(v.pow(2)).div(r);
    const weight = m.mul(g);
    const T = weight.add(needed);
    const swing = s.zh === "孩子";
    return quantityProblem({
      prompt: swing
        ? t(
            `A child of mass $${qty(m, "kg")}$ sits on a swing whose ropes are $${qty(r, "m")}$ long, and passes the lowest point at $${qty(v, "m/s")}$. Treating the child as a point and taking $g = ${qty(g, "m/s^2")}$, what is the total tension in the ropes there?`,
            `质量为 $${qty(m, "kg")}$ 的孩子坐在秋千上，秋千绳长 $${qty(r, "m")}$，以 $${qty(v, "m/s")}$ 经过最低点。把孩子看作质点，取 $g = ${qty(g, "m/s^2")}$，此时绳子的总拉力是多少？`,
          )
        : t(
            `${s.en} $${qty(m, "kg")}$ is swung in a vertical circle on a rope of length $${qty(r, "m")}$, and passes the lowest point at $${qty(v, "m/s")}$. Taking $g = ${qty(g, "m/s^2")}$, what is the tension in the rope there?`,
            `用长 $${qty(r, "m")}$ 的绳子使质量为 $${qty(m, "kg")}$ 的${s.zh}在竖直平面内做圆周运动，经过最低点时速度为 $${qty(v, "m/s")}$。取 $g = ${qty(g, "m/s^2")}$，此时绳子的拉力是多少？`,
          ),
      answer: T,
      unit: "N",
      mistakes: [
        {
          value: needed,
          why: t(
            "The tension must also hold up the weight: $T = mg + \\frac{mv^{2}}{r}$.",
            "拉力还要承受重力：$T = mg + \\frac{mv^{2}}{r}$。",
          ),
        },
        {
          value: needed.sub(weight).abs(),
          why: t(
            "At the bottom the centre is above: tension up minus weight down gives the centripetal force, so add $mg$.",
            "在最低点圆心在上方：向上的拉力减去向下的重力等于向心力，所以要加上 $mg$。",
          ),
        },
        {
          value: weight,
          why: t(
            "Moving in a circle needs a resultant force towards the centre, so the tension is more than the weight.",
            "做圆周运动需要指向圆心的合力，所以拉力大于重力。",
          ),
        },
      ],
      solution: t(
        `At the lowest point the centre is straight above. The resultant of the tension (up) and the weight (down) is the centripetal force:

$$T - mg = \\frac{mv^{2}}{r} \\quad\\Rightarrow\\quad T = ${show(m)} \\times ${show(g)} + \\frac{${show(m)} \\times ${show(v)}^{2}}{${show(r)}} ${approx(T)} ${show(weight)} + ${show(needed)} = ${qty(T, "N")}.$$

**Check.** The tension exceeds the weight, $${show(weight)}\\ \\mathrm{N}$, by $${show(needed)}\\ \\mathrm{N}$, exactly the centripetal force $\\frac{mv^{2}}{r}$. ✓`,
        `在最低点，圆心在正上方。拉力（向上）与重力（向下）的合力提供向心力：

$$T - mg = \\frac{mv^{2}}{r} \\quad\\Rightarrow\\quad T = ${show(m)} \\times ${show(g)} + \\frac{${show(m)} \\times ${show(v)}^{2}}{${show(r)}} ${approx(T)} ${show(weight)} + ${show(needed)} = ${qty(T, "N")}.$$

**检验。** 拉力比重力 $${show(weight)}\\ \\mathrm{N}$ 大 $${show(needed)}\\ \\mathrm{N}$，正是向心力 $\\frac{mv^{2}}{r}$。✓`,
      ),
    });
  },
};

const slowestTop: KnowledgePointDef = {
  id: "slowest-speed-at-the-top",
  title: t("The slowest speed at the top of a vertical circle", "竖直圆周最高点的最小速度"),
  explanation: t(
    `At the top of a vertical circle the centre is below, and gravity pulls towards it. A string can only pull, so the centripetal force is at least the weight:

$$\\frac{mv^{2}}{r} = mg + T \\ge mg.$$

The slowest speed at which the string stays tight is when $T = 0$ and gravity alone provides the centripetal force:

$$v_{\\min} = \\sqrt{gr}.$$

For a ball on a string of $0.9\\ \\mathrm{m}$, $v_{\\min} = \\sqrt{9.8 \\times 0.9} \\approx 2.97\\ \\mathrm{m/s}$. The same holds for water in a bucket swung over the head, and for a roller coaster car going round a loop, with the track's push in place of the tension.

> **Watch out.** At the top, slower than $\\sqrt{gr}$, gravity is more than the circle needs and the body falls inside it. The mass does not matter.`,
    `在竖直圆周的最高点，圆心在下方，重力指向圆心。绳子只能拉，不能推，所以向心力至少等于重力：

$$\\frac{mv^{2}}{r} = mg + T \\ge mg.$$

绳子恰好不松弛时速度最小，此时 $T = 0$，重力单独提供向心力：

$$v_{\\min} = \\sqrt{gr}.$$

系在 $0.9\\ \\mathrm{m}$ 长的绳上的小球，$v_{\\min} = \\sqrt{9.8 \\times 0.9} \\approx 2.97\\ \\mathrm{m/s}$。在头顶上甩动的水桶里的水、过山车通过圆形轨道顶部，也是如此，只是用轨道的压力代替了拉力。

> **注意。** 在最高点，如果速度小于 $\\sqrt{gr}$，重力大于所需的向心力，物体就会落到圆内。结果与质量无关。`,
  ),
  generate(rng) {
    const cases = [
      {
        en: "a ball on a string swung in a vertical circle of radius",
        zh: "系在绳上、在竖直平面内做圆周运动的小球，圆周半径为",
        r: ["0.4", "0.6", "0.9", "1.2", "1.6"],
      },
      {
        en: "a bucket of water swung over the head in a vertical circle of radius",
        zh: "在头顶上方竖直平面内甩动的水桶，圆周半径为",
        r: ["0.8", "0.9", "1", "1.1"],
      },
      {
        en: "a roller coaster car going round a vertical loop of radius",
        zh: "沿竖直圆形轨道运动的过山车，轨道半径为",
        r: ["5", "6", "8", "10", "12"],
      },
    ] as const;
    const [c, radius] = rng.cycle(cases.flatMap((k) => k.r.map((x) => [k, x] as const)));
    const r = Q.parse(radius);
    const squared = g.mul(r);
    const v = decimal(Math.sqrt(squared.toNumber()));
    return quantityProblem({
      prompt: t(
        `For ${c.en} $${qty(r, "m")}$, what is the slowest speed at the top of the circle that keeps it on the circle? Take $g = ${qty(g, "m/s^2")}$.`,
        `${c.zh} $${qty(r, "m")}$。要使它在最高点仍沿圆周运动，最高点的速度至少是多少？取 $g = ${qty(g, "m/s^2")}$。`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: squared, why: t("This is $v^{2}$: take its square root.", "这是 $v^{2}$：还要开平方。") },
        {
          value: decimal(Math.sqrt(2 * squared.toNumber())),
          why: t(
            "At the top gravity alone provides $\\frac{mv^{2}}{r}$: $mg = \\frac{mv^{2}}{r}$, so $v = \\sqrt{gr}$, with no factor $2$.",
            "在最高点重力单独提供向心力：$mg = \\frac{mv^{2}}{r}$，所以 $v = \\sqrt{gr}$，没有因数 $2$。",
          ),
        },
        {
          value: Q.of(0),
          why: t(
            "At zero speed it would simply fall: it needs enough speed for gravity to be no more than the centripetal force.",
            "速度为零时它会直接落下：速度要足够大，使重力不超过所需的向心力。",
          ),
        },
      ],
      solution: t(
        `At the slowest speed the ${c.en.startsWith("a roller") ? "track pushes" : "rope pulls"} with no force at the top, and gravity alone provides the centripetal force:

$$mg = \\frac{mv^{2}}{r} \\quad\\Rightarrow\\quad v = \\sqrt{gr} = \\sqrt{${show(g)} \\times ${show(r)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** At this speed $\\frac{v^{2}}{r} \\approx \\frac{${show(squared)}}{${show(r)}} = ${show(g)}\\ \\mathrm{m/s^2}$: the centripetal acceleration is exactly $g$. ✓`,
        `速度最小时，在最高点${c.zh.includes("过山车") ? "轨道对车没有压力" : "绳子没有拉力"}，重力单独提供向心力：

$$mg = \\frac{mv^{2}}{r} \\quad\\Rightarrow\\quad v = \\sqrt{gr} = \\sqrt{${show(g)} \\times ${show(r)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 这个速度下 $\\frac{v^{2}}{r} \\approx \\frac{${show(squared)}}{${show(r)}} = ${show(g)}\\ \\mathrm{m/s^2}$：向心加速度恰好等于 $g$。✓`,
      ),
    });
  },
};

const humpBridge: KnowledgePointDef = {
  id: "over-a-hump",
  title: t("Over the top of a hump", "通过拱形桥顶"),
  explanation: t(
    `A car driving over a hump-backed bridge moves on part of a vertical circle, with its centre below the road. At the top the weight $mg$ pulls down, towards the centre, and the road pushes up with a normal force $N$. Their resultant, downwards, is the centripetal force:

$$mg - N = \\frac{mv^{2}}{r}, \\qquad N = mg - \\frac{mv^{2}}{r}.$$

The road pushes up less than the weight, so passengers feel lighter. A car of $1000\\ \\mathrm{kg}$ at $10\\ \\mathrm{m/s}$ over a hump of radius $40\\ \\mathrm{m}$ is pushed up with $9800 - 2500 = 7300\\ \\mathrm{N}$.

> **Watch out.** Over a hump the centre is below, so the normal force is **less** than the weight; in a dip it is more. Adding $\\frac{mv^{2}}{r}$ at the top of a hump is the mistake.`,
    `汽车驶过拱形桥时，沿竖直圆周的一部分运动，圆心在路面下方。在桥顶，重力 $mg$ 向下，指向圆心；路面对车有向上的支持力 $N$。两者的合力向下，提供向心力：

$$mg - N = \\frac{mv^{2}}{r}, \\qquad N = mg - \\frac{mv^{2}}{r}.$$

路面的支持力小于重力，所以乘客感觉变轻了。质量为 $1000\\ \\mathrm{kg}$ 的汽车以 $10\\ \\mathrm{m/s}$ 驶过半径为 $40\\ \\mathrm{m}$ 的拱形桥顶时，受到的支持力为 $9800 - 2500 = 7300\\ \\mathrm{N}$。

> **注意。** 在拱形桥顶圆心在下方，支持力**小于**重力；在凹形路面的最低点则大于重力。在拱形桥顶加上 $\\frac{mv^{2}}{r}$ 是常见的错误。`,
  ),
  generate(rng) {
    const m = Q.of(rng.pick([800, 1000, 1200, 1500]));
    const v = Q.of(rng.cycle([8, 10, 12, 15, 6]));
    const r = Q.of(rng.pick([40, 50, 60, 80, 100]));
    const weight = m.mul(g);
    const needed = m.mul(v.pow(2)).div(r);
    const dip = rng.cycle([false, false, true]);
    const N = dip ? weight.add(needed) : weight.sub(needed);
    return quantityProblem({
      prompt: dip
        ? t(
            `A car of mass $${qty(m, "kg")}$ drives through a dip in the road, the bottom of which is part of a circle of radius $${qty(r, "m")}$, at $${qty(v, "m/s")}$. Taking $g = ${qty(g, "m/s^2")}$, what normal force does the road exert on the car at the bottom of the dip?`,
            `质量为 $${qty(m, "kg")}$ 的汽车以 $${qty(v, "m/s")}$ 驶过凹形路面，路面最低处是半径为 $${qty(r, "m")}$ 的圆弧。取 $g = ${qty(g, "m/s^2")}$，在最低点路面对汽车的支持力是多少？`,
          )
        : t(
            `A car of mass $${qty(m, "kg")}$ drives over a hump-backed bridge, the top of which is part of a circle of radius $${qty(r, "m")}$, at $${qty(v, "m/s")}$. Taking $g = ${qty(g, "m/s^2")}$, what normal force does the road exert on the car at the top?`,
            `质量为 $${qty(m, "kg")}$ 的汽车以 $${qty(v, "m/s")}$ 驶过拱形桥，桥顶是半径为 $${qty(r, "m")}$ 的圆弧。取 $g = ${qty(g, "m/s^2")}$，在桥顶路面对汽车的支持力是多少？`,
          ),
      answer: N,
      unit: "N",
      mistakes: [
        {
          value: dip ? weight.sub(needed) : weight.add(needed),
          why: dip
            ? t(
                "In a dip the centre is above: the road must push up more than the weight.",
                "在凹形路面最低点圆心在上方：路面的支持力要大于重力。",
              )
            : t(
                "Over a hump the centre is below: the weight minus the normal force gives the centripetal force, so subtract.",
                "在拱形桥顶圆心在下方：重力减去支持力等于向心力，所以要减。",
              ),
        },
        {
          value: weight,
          why: t(
            "The car moves on a circle, so the forces do not balance: there is a resultant towards the centre.",
            "汽车做圆周运动，受力不平衡：合力指向圆心。",
          ),
        },
        {
          value: needed,
          why: t(
            "This is the centripetal force. The normal force differs from the weight by this amount.",
            "这是向心力。支持力与重力相差这么多。",
          ),
        },
      ],
      solution: dip
        ? t(
            `At the bottom of the dip the centre is above. The normal force (up) minus the weight (down) is the centripetal force:

$$N = mg + \\frac{mv^{2}}{r} = ${show(weight)} + \\frac{${show(m)} \\times ${show(v)}^{2}}{${show(r)}} ${approx(N)} ${qty(N, "N")}.$$

**Check.** The road pushes up more than the weight, $${show(weight)}\\ \\mathrm{N}$, by $${show(needed)}\\ \\mathrm{N}$: passengers feel heavier in a dip. ✓`,
            `在凹形路面的最低点，圆心在上方。支持力（向上）减去重力（向下）等于向心力：

$$N = mg + \\frac{mv^{2}}{r} = ${show(weight)} + \\frac{${show(m)} \\times ${show(v)}^{2}}{${show(r)}} ${approx(N)} ${qty(N, "N")}.$$

**检验。** 支持力比重力 $${show(weight)}\\ \\mathrm{N}$ 大 $${show(needed)}\\ \\mathrm{N}$：在凹形路面上乘客感觉变重。✓`,
          )
        : t(
            `At the top of the hump the centre is below. The weight (down) minus the normal force (up) is the centripetal force:

$$N = mg - \\frac{mv^{2}}{r} = ${show(weight)} - \\frac{${show(m)} \\times ${show(v)}^{2}}{${show(r)}} ${approx(N)} ${qty(N, "N")}.$$

**Check.** The normal force is less than the weight, $${show(weight)}\\ \\mathrm{N}$, but still positive, so the car stays on the road. ✓`,
            `在拱形桥顶，圆心在下方。重力（向下）减去支持力（向上）等于向心力：

$$N = mg - \\frac{mv^{2}}{r} = ${show(weight)} - \\frac{${show(m)} \\times ${show(v)}^{2}}{${show(r)}} ${approx(N)} ${qty(N, "N")}.$$

**检验。** 支持力小于重力 $${show(weight)}\\ \\mathrm{N}$，但仍为正值，所以汽车没有离开路面。✓`,
          ),
    });
  },
};

/** verticalCircles teaches the forces at the top and bottom of motion in a vertical circle. */
export const verticalCircles: TopicDef = {
  id: "vertical-circles",
  title: t("Motion in a Vertical Circle", "竖直平面内的圆周运动"),
  summary: t(
    "Find the tension at the bottom of a vertical circle, the slowest speed at the top, and the normal force over a hump or in a dip.",
    "求竖直圆周最低点的拉力、最高点的最小速度，以及拱形桥顶和凹形路面最低点的支持力。",
  ),
  strand: "mechanics",
  prerequisites: ["centripetal-force"],
  encompasses: [{ topic: "centripetal-force", weight: 0.4 }],
  intro: t(
    `When the circle is vertical, gravity takes part. At the bottom it pulls away from the centre, so the string, seat or road must pull or push harder than the weight; at the top it pulls towards the centre and helps. That is why a swing presses hardest at the bottom, a car feels light over a hump, and a bucket of water swung over the head must go fast enough at the top or the water falls out.

At each point the method is the same: take the forces along the radius, with those towards the centre positive, and set their resultant equal to $\\frac{mv^{2}}{r}$.

In this lesson we find tensions and normal forces at the top and bottom of vertical circles, and the slowest speed at the top.`,
    `圆周在竖直平面内时，重力也参与进来。在最低点，重力背离圆心，所以绳子、座椅或路面的拉力或支持力必须大于重力；在最高点，重力指向圆心，起帮助作用。所以荡秋千时在最低点压力最大，汽车驶过拱形桥时感觉变轻，在头顶上甩动的水桶在最高点必须足够快，否则水会洒出来。

每一点的方法都一样：沿半径方向分析力，指向圆心为正，令合力等于 $\\frac{mv^{2}}{r}$。

这节课求竖直圆周最高点和最低点的拉力和支持力，以及最高点的最小速度。`,
  ),
  knowledgePoints: [swingBottom, slowestTop, humpBridge],
};

/** pairs are bodies attracting each other, with their masses and the distance between their centres as mantissa and power of ten. */
const pairs = [
  { en: "the Earth and the Moon", zh: "地球和月球", m1: ["5.97", 24], m2: ["7.35", 22], r: ["3.84", 8] },
  { en: "the Sun and the Earth", zh: "太阳和地球", m1: ["1.99", 30], m2: ["5.97", 24], r: ["1.50", 11] },
  { en: "the Earth and a satellite", zh: "地球和一颗卫星", m1: ["5.97", 24], m2: ["1.0", 3], r: ["7.0", 6] },
  { en: "two large ships", zh: "两艘大型轮船", m1: ["5.0", 7], m2: ["5.0", 7], r: ["2.0", 2] },
  { en: "two people standing side by side", zh: "并排站立的两个人", m1: ["6.0", 1], m2: ["7.0", 1], r: ["1.0", 0] },
  { en: "the Sun and Jupiter", zh: "太阳和木星", m1: ["1.99", 30], m2: ["1.90", 27], r: ["7.78", 11] },
  { en: "the Earth and the International Space Station", zh: "地球和国际空间站", m1: ["5.97", 24], m2: ["4.2", 5], r: ["6.77", 6] },
  { en: "Mars and its moon Phobos", zh: "火星和它的卫星火卫一", m1: ["6.42", 23], m2: ["1.07", 16], r: ["9.38", 6] },
  { en: "Jupiter and its moon Io", zh: "木星和它的卫星木卫一", m1: ["1.90", 27], m2: ["8.93", 22], r: ["4.22", 8] },
  { en: "Saturn and its moon Titan", zh: "土星和它的卫星土卫六", m1: ["5.68", 26], m2: ["1.35", 23], r: ["1.22", 9] },
  { en: "the Earth and a person on its surface", zh: "地球和站在地面上的人", m1: ["5.97", 24], m2: ["6.0", 1], r: ["6.37", 6] },
  { en: "the Moon and an astronaut on its surface", zh: "月球和站在月面上的航天员", m1: ["7.35", 22], m2: ["8.0", 1], r: ["1.74", 6] },
  {
    en: "a large lead sphere and a small lead sphere in a torsion balance",
    zh: "扭秤中的一个大铅球和一个小铅球",
    m1: ["1.58", 2],
    m2: ["7.3", -1],
    r: ["2.3", -1],
  },
] as const;

const gravityForce: KnowledgePointDef = {
  id: "gravitational-force-between-masses",
  title: t("The gravitational force between two masses", "两个物体间的万有引力"),
  explanation: t(
    `Every two masses attract each other. Newton's **law of universal gravitation** gives the size of the force between point masses $m_1$ and $m_2$, or spheres, whose centres are $r$ apart:

$$F = \\frac{Gm_1 m_2}{r^{2}}, \\qquad G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}.$$

The Earth and the Moon, $5.97 \\times 10^{24}\\ \\mathrm{kg}$ and $7.35 \\times 10^{22}\\ \\mathrm{kg}$ with centres $3.84 \\times 10^{8}\\ \\mathrm{m}$ apart, attract each other with about $1.98 \\times 10^{20}\\ \\mathrm{N}$. Each pulls the other with the same force, by Newton's third law.

> **Watch out.** Square the distance, and measure it between the **centres**. $G$ is tiny, so between everyday objects the force is far too small to notice.`,
    `任何两个物体之间都相互吸引。牛顿的**万有引力定律**给出了两个质点 $m_1$、$m_2$（或两个球体，球心相距 $r$）之间引力的大小：

$$F = \\frac{Gm_1 m_2}{r^{2}}, \\qquad G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}.$$

地球和月球的质量分别为 $5.97 \\times 10^{24}\\ \\mathrm{kg}$ 和 $7.35 \\times 10^{22}\\ \\mathrm{kg}$，球心相距 $3.84 \\times 10^{8}\\ \\mathrm{m}$，相互吸引的力约为 $1.98 \\times 10^{20}\\ \\mathrm{N}$。由牛顿第三定律，两者对彼此的引力大小相等。

> **注意。** 距离要平方，而且要量两个**球心**之间的距离。$G$ 非常小，所以日常物体之间的引力小得察觉不到。`,
  ),
  generate(rng) {
    const p = rng.cycle(pairs);
    const m1 = sci(p.m1[0], p.m1[1]);
    const m2 = sci(p.m2[0], p.m2[1]);
    const r = sci(p.r[0], p.r[1]);
    const F = G.mul(m1).mul(m2).div(r.pow(2));
    return quantityProblem({
      prompt: t(
        `The masses of ${p.en} are $${qty(m1, "kg", 3)}$ and $${qty(m2, "kg", 3)}$, and their centres are $${qty(r, "m", 3)}$ apart. What is the gravitational force between them? Take $G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}$.`,
        `${p.zh}的质量分别为 $${qty(m1, "kg", 3)}$ 和 $${qty(m2, "kg", 3)}$，中心相距 $${qty(r, "m", 3)}$。它们之间的万有引力是多少？取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}$。`,
      ),
      answer: F,
      unit: "N",
      tolerance: "0.01",
      mistakes: [
        {
          value: G.mul(m1).mul(m2).div(r),
          why: t("Divide by the square of the distance: $F = \\frac{Gm_1m_2}{r^{2}}$.", "要除以距离的平方：$F = \\frac{Gm_1m_2}{r^{2}}$。"),
        },
        { value: m1.mul(m2).div(r.pow(2)), why: t("Multiply by the gravitational constant $G$.", "还要乘以引力常量 $G$。") },
      ],
      solution: t(
        `By the law of gravitation, with the distance between centres $r = ${qty(r, "m", 3)}$:

$$F = \\frac{Gm_1m_2}{r^{2}} = \\frac{6.67 \\times 10^{-11} \\times ${show(m1, 3)} \\times ${show(m2, 3)}}{(${show(r, 3)})^{2}} \\approx ${qty(F, "N", 3)}.$$

**Check.** The powers of ten: $10^{-11}$ times the masses, divided by $(${show(r, 3)})^{2} \\approx ${show(r.pow(2), 3)}$, give a force of order $10^{${Math.floor(Math.log10(F.toNumber()))}}\\ \\mathrm{N}$. ✓`,
        `由万有引力定律，球心距离 $r = ${qty(r, "m", 3)}$：

$$F = \\frac{Gm_1m_2}{r^{2}} = \\frac{6.67 \\times 10^{-11} \\times ${show(m1, 3)} \\times ${show(m2, 3)}}{(${show(r, 3)})^{2}} \\approx ${qty(F, "N", 3)}.$$

**检验。** 看数量级：$10^{-11}$ 乘以两个质量，再除以 $(${show(r, 3)})^{2} \\approx ${show(r.pow(2), 3)}$，得到的力的数量级为 $10^{${Math.floor(Math.log10(F.toNumber()))}}\\ \\mathrm{N}$。✓`,
      ),
    });
  },
};

const inverseSquare: KnowledgePointDef = {
  id: "inverse-square-law",
  title: t("Gravity and distance: the inverse square law", "引力与距离：平方反比定律"),
  explanation: t(
    `The force of gravity is inversely proportional to the **square** of the distance between centres. Multiplying the distance by $k$ divides the force by $k^{2}$:

$$\\frac{F_2}{F_1} = \\left(\\frac{r_1}{r_2}\\right)^{2}.$$

An astronaut who weighs $800\\ \\mathrm{N}$ on the Earth's surface, one Earth radius $R$ from its centre, weighs $\\frac{800}{2^{2}} = 200\\ \\mathrm{N}$ at a height of $R$, twice as far from the centre.

> **Watch out.** Measure from the centre, not the surface: a height of one radius doubles the distance. And square the ratio: doubling the distance quarters the force, it does not halve it.`,
    `引力与球心距离的**平方**成反比。距离变为 $k$ 倍，引力变为原来的 $\\frac{1}{k^{2}}$：

$$\\frac{F_2}{F_1} = \\left(\\frac{r_1}{r_2}\\right)^{2}.$$

在地面上（距地心一个地球半径 $R$）重 $800\\ \\mathrm{N}$ 的航天员，在离地面高 $R$ 处，距地心是原来的两倍，重 $\\frac{800}{2^{2}} = 200\\ \\mathrm{N}$。

> **注意。** 距离从球心量起，而不是从地面：离地高一个半径，距离就变为两倍。比值要平方：距离加倍，引力变为四分之一，而不是一半。`,
  ),
  generate(rng) {
    const k = rng.cycle([2, 3, 4, 5, 1.5]);
    const weight = Q.of(rng.pick([600, 700, 800, 900, 720]));
    const fromSurface = rng.cycle([true, false]);
    const ratio = Q.parse(String(k));
    const F = weight.div(ratio.pow(2));
    const height = ratio.sub(Q.of(1));
    return quantityProblem({
      prompt: fromSurface
        ? t(
            `An astronaut weighs $${qty(weight, "N")}$ on the Earth's surface. What is the gravitational force of the Earth on the astronaut at a height of $${show(height)}R$ above the surface, where $R$ is the Earth's radius?`,
            `航天员在地面上重 $${qty(weight, "N")}$。在离地面高 $${show(height)}R$ 处（$R$ 为地球半径），地球对航天员的引力是多少？`,
          )
        : t(
            `A probe feels a gravitational force of $${qty(weight, "N")}$ from a planet. What is the force when it is $${show(ratio)}$ times as far from the planet's centre?`,
            `探测器受到某行星的引力为 $${qty(weight, "N")}$。当它到该行星中心的距离变为原来的 $${show(ratio)}$ 倍时，引力是多少？`,
          ),
      answer: F,
      unit: "N",
      mistakes: [
        { value: weight.div(ratio), why: t("The force falls with the **square** of the distance.", "引力与距离的**平方**成反比。") },
        ...(fromSurface && !height.eq(Q.of(0))
          ? [
              {
                value: weight.div(height.pow(2)),
                why: t(
                  "Measure from the Earth's centre: at a height of $hR$ the distance is $(1 + h)R$.",
                  "距离要从地心量起：离地高 $hR$ 处，距地心 $(1 + h)R$。",
                ),
              },
            ]
          : []),
        {
          value: weight.mul(ratio.pow(2)),
          why: t("Farther away, the force is smaller: divide by the square of the ratio.", "距离越远，引力越小：要除以比值的平方。"),
        },
      ],
      solution: t(
        `${fromSurface ? `On the surface the distance from the centre is $R$; at a height of $${show(height)}R$ it is $${show(ratio)}R$. ` : ""}The distance is multiplied by $${show(ratio)}$, so the force is divided by $${show(ratio)}^{2} = ${show(ratio.pow(2))}$:

$$F = \\frac{${show(weight)}}{${show(ratio)}^{2}} ${approx(F)} ${qty(F, "N")}.$$

**Check.** $${show(F)} \\times ${show(ratio.pow(2))} ${approx(F.mul(ratio.pow(2)))} ${show(F.mul(ratio.pow(2)))}\\ \\mathrm{N}$, the force at the starting distance. ✓`,
        `${fromSurface ? `在地面上距地心 $R$；离地高 $${show(height)}R$ 处距地心 $${show(ratio)}R$。` : ""}距离变为 $${show(ratio)}$ 倍，引力变为原来的 $\\frac{1}{${show(ratio)}^{2}} = \\frac{1}{${show(ratio.pow(2))}}$：

$$F = \\frac{${show(weight)}}{${show(ratio)}^{2}} ${approx(F)} ${qty(F, "N")}.$$

**检验。** $${show(F)} \\times ${show(ratio.pow(2))} ${approx(F.mul(ratio.pow(2)))} ${show(F.mul(ratio.pow(2)))}\\ \\mathrm{N}$，正是原来距离处的引力。✓`,
      ),
    });
  },
};

/** Planet is a body with its mass and radius, as mantissa and power of ten. */
const planets = [
  { en: "the Earth", zh: "地球", m: ["5.97", 24], r: ["6.37", 6] },
  { en: "the Moon", zh: "月球", m: ["7.35", 22], r: ["1.74", 6] },
  { en: "Mars", zh: "火星", m: ["6.42", 23], r: ["3.39", 6] },
  { en: "Venus", zh: "金星", m: ["4.87", 24], r: ["6.05", 6] },
  { en: "Mercury", zh: "水星", m: ["3.30", 23], r: ["2.44", 6] },
  { en: "Jupiter", zh: "木星", m: ["1.90", 27], r: ["6.99", 7] },
  { en: "Saturn", zh: "土星", m: ["5.68", 26], r: ["5.82", 7] },
  { en: "Uranus", zh: "天王星", m: ["8.68", 25], r: ["2.54", 7] },
  { en: "Neptune", zh: "海王星", m: ["1.02", 26], r: ["2.46", 7] },
  { en: "Pluto", zh: "冥王星", m: ["1.31", 22], r: ["1.19", 6] },
  { en: "Io, a moon of Jupiter", zh: "木卫一", m: ["8.93", 22], r: ["1.82", 6] },
] as const;

const surfaceGravity: KnowledgePointDef = {
  id: "surface-gravity-from-mass-and-radius",
  title: t("Gravitational field strength at a surface", "天体表面的重力加速度"),
  explanation: t(
    `The weight of a mass $m$ on the surface of a planet of mass $M$ and radius $R$ is its gravitational attraction: $mg = \\frac{GMm}{R^{2}}$. So the gravitational field strength, the acceleration of free fall, at the surface is

$$g = \\frac{GM}{R^{2}}.$$

For the Earth, $\\frac{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24}}{(6.37 \\times 10^{6})^{2}} \\approx 9.81\\ \\mathrm{m/s^2}$; for the Moon about $1.62\\ \\mathrm{m/s^2}$, a sixth as much.

> **Watch out.** Give the radius in metres, not kilometres, and square it. The mass of the falling body cancels: $g$ depends only on the planet.`,
    `质量为 $m$ 的物体在质量为 $M$、半径为 $R$ 的天体表面所受的重力，就是天体对它的引力：$mg = \\frac{GMm}{R^{2}}$。所以天体表面的重力加速度（引力场强度）为

$$g = \\frac{GM}{R^{2}}.$$

地球表面 $g = \\frac{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24}}{(6.37 \\times 10^{6})^{2}} \\approx 9.81\\ \\mathrm{m/s^2}$；月球表面约为 $1.62\\ \\mathrm{m/s^2}$，是地球的六分之一。

> **注意。** 半径要用米而不是千米作单位，而且要平方。下落物体的质量约去了：$g$ 只由天体决定。`,
  ),
  generate(rng) {
    const p = rng.cycle(planets);
    const M = sci(p.m[0], p.m[1]);
    const R = sci(p.r[0], p.r[1]);
    const gs = G.mul(M).div(R.pow(2));
    return quantityProblem({
      prompt: t(
        `${p.en[0]?.toUpperCase()}${p.en.slice(1)} has a mass of $${qty(M, "kg", 3)}$ and a radius of $${qty(R, "m", 3)}$. What is the acceleration of free fall at its surface? Take $G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}$.`,
        `${p.zh}的质量为 $${qty(M, "kg", 3)}$，半径为 $${qty(R, "m", 3)}$。它表面的重力加速度是多少？取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}$。`,
      ),
      answer: gs,
      unit: "m/s^2",
      tolerance: "0.01",
      mistakes: [
        {
          value: G.mul(M).div(R),
          why: t("Divide by the square of the radius: $g = \\frac{GM}{R^{2}}$.", "要除以半径的平方：$g = \\frac{GM}{R^{2}}$。"),
        },
        {
          value: G.mul(M).div(R.div(Q.of(1000)).pow(2)),
          why: t("Use the radius in metres, not kilometres.", "半径要用米作单位，而不是千米。"),
        },
      ],
      solution: t(
        `At the surface the weight of a mass $m$ is its gravitational attraction, $mg = \\frac{GMm}{R^{2}}$, so

$$g = \\frac{GM}{R^{2}} = \\frac{6.67 \\times 10^{-11} \\times ${show(M, 3)}}{(${show(R, 3)})^{2}} \\approx ${qty(gs, "m/s^2", 3)}.$$

**Check.** ${p.en === "the Earth" ? "This is the familiar $9.8\\ \\mathrm{m/s^2}$." : `This is ${gs.toNumber() < 9.8 ? "less" : "more"} than the Earth's $9.8\\ \\mathrm{m/s^2}$, as expected for ${p.en}.`} ✓`,
        `在天体表面，质量为 $m$ 的物体所受重力就是引力，$mg = \\frac{GMm}{R^{2}}$，所以

$$g = \\frac{GM}{R^{2}} = \\frac{6.67 \\times 10^{-11} \\times ${show(M, 3)}}{(${show(R, 3)})^{2}} \\approx ${qty(gs, "m/s^2", 3)}.$$

**检验。** ${p.en === "the Earth" ? "这就是熟悉的 $9.8\\ \\mathrm{m/s^2}$。" : `比地球的 $9.8\\ \\mathrm{m/s^2}$ ${gs.toNumber() < 9.8 ? "小" : "大"}，与${p.zh}的情况相符。`}✓`,
      ),
    });
  },
};

/** universalGravitation teaches Newton's law of gravitation, the inverse square law and the gravity at a planet's surface. */
export const universalGravitation: TopicDef = {
  id: "universal-gravitation",
  title: t("Newton's Law of Gravitation", "万有引力定律"),
  summary: t(
    "Find the gravitational force between two masses, how it changes with distance, and the acceleration of free fall at a planet's surface.",
    "求两个物体间的万有引力、它随距离的变化，以及天体表面的重力加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-third-law"],
  encompasses: [{ topic: "weight-and-mass", weight: 0.2 }],
  intro: t(
    `The force that makes an apple fall is the same force that keeps the Moon in its orbit. Newton saw this and wrote it as one law: every two masses attract each other with a force proportional to the product of their masses and inversely proportional to the square of the distance between their centres,

$$F = \\frac{Gm_1 m_2}{r^{2}}.$$

The constant $G$ is so small that two people feel no pull towards each other at all; only when one of the masses is as large as a planet does the force become the weight we know. The same law gives the acceleration of free fall on the Moon or Mars, and keeps planets and satellites in their orbits.

In this lesson we use the law of gravitation to find forces between masses, how they change with distance, and the gravity at a planet's surface.`,
    `使苹果落地的力，与使月球绕地球运行的力是同一种力。牛顿看到了这一点，把它写成一条定律：任何两个物体都相互吸引，引力的大小与它们质量的乘积成正比，与它们球心距离的平方成反比，

$$F = \\frac{Gm_1 m_2}{r^{2}}.$$

常量 $G$ 非常小，两个人之间根本感觉不到相互吸引；只有当其中一个物体大到像行星那样时，引力才成为我们熟悉的重力。同一条定律给出月球或火星表面的重力加速度，并使行星和卫星保持在轨道上。

这节课用万有引力定律求物体间的引力、引力随距离的变化，以及天体表面的重力加速度。`,
  ),
  knowledgePoints: [gravityForce, inverseSquare, surfaceGravity],
};

const earthM = sci("5.97", 24);
const earthR = sci("6.37", 6);
const heights = [
  { km: 300, en: "a height at which satellites soon slow and fall", zh: "卫星很快就会减速坠落的高度" },
  { km: 400, en: "the height of the International Space Station", zh: "国际空间站的高度" },
  { km: 500, en: "a typical height for a space telescope", zh: "空间望远镜常见的高度" },
  { km: 600, en: "a typical height for an Earth-observation satellite", zh: "对地观测卫星常见的高度" },
  { km: 800, en: "a typical height for a weather satellite in polar orbit", zh: "极地轨道气象卫星常见的高度" },
  { km: 1000, en: "a height in low Earth orbit", zh: "近地轨道的一个高度" },
  { km: 1200, en: "the height of some communication satellite constellations", zh: "一些通信卫星星座的高度" },
  { km: 1500, en: "a height near the top of the busiest orbits", zh: "常用轨道上部的一个高度" },
  { km: 2000, en: "the top of low Earth orbit", zh: "近地轨道的上限高度" },
  { km: 10000, en: "a height in medium Earth orbit", zh: "中地球轨道的一个高度" },
  { km: 20200, en: "the height of the GPS satellites", zh: "GPS 卫星的高度" },
  { km: 35800, en: "the height of geostationary orbit", zh: "地球静止轨道的高度" },
] as const;

const orbitalSpeed: KnowledgePointDef = {
  id: "orbital-speed",
  title: t("Orbital speed", "卫星的运行速度"),
  explanation: t(
    `A satellite in a circular orbit is held on its circle by gravity alone, so gravity is the centripetal force:

$$\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}, \\qquad v = \\sqrt{\\frac{GM}{r}},$$

where $M$ is the mass of the planet and $r = R + h$ is the radius of the orbit, the planet's radius plus the height above the surface. The mass of the satellite cancels. The International Space Station, $400\\ \\mathrm{km}$ up, has $r = 6.77 \\times 10^{6}\\ \\mathrm{m}$ and $v \\approx 7.67\\ \\mathrm{km/s}$.

> **Watch out.** $r$ is measured from the **centre** of the Earth: add its radius to the height. Higher orbits are slower.`,
    `沿圆轨道运行的卫星只受万有引力，所以万有引力提供向心力：

$$\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}, \\qquad v = \\sqrt{\\frac{GM}{r}},$$

其中 $M$ 是中心天体的质量，$r = R + h$ 是轨道半径，等于天体半径加上离地面的高度。卫星的质量约去了。国际空间站离地面 $400\\ \\mathrm{km}$，$r = 6.77 \\times 10^{6}\\ \\mathrm{m}$，$v \\approx 7.67\\ \\mathrm{km/s}$。

> **注意。** $r$ 从地球的**球心**量起：要把地球半径加到高度上。轨道越高，运行速度越小。`,
  ),
  generate(rng) {
    const h = rng.cycle(heights);
    const r = earthR.add(Q.of(h.km * 1000));
    const v = decimal(Math.sqrt(G.mul(earthM).div(r).toNumber()));
    const wrongR = Q.of(h.km * 1000);
    return quantityProblem({
      prompt: t(
        `A satellite moves in a circular orbit $${qty(Q.of(h.km), "km")}$ above the Earth's surface, ${h.en}. The Earth has mass $${qty(earthM, "kg", 3)}$ and radius $${qty(earthR, "m", 3)}$. Taking $G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}$, what is the speed of the satellite?`,
        `一颗卫星在离地面 $${qty(Q.of(h.km), "km")}$ 的圆轨道上运行，这是${h.zh}。地球质量为 $${qty(earthM, "kg", 3)}$，半径为 $${qty(earthR, "m", 3)}$。取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}$，卫星的运行速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      tolerance: "0.01",
      mistakes: [
        {
          value: decimal(Math.sqrt(G.mul(earthM).div(wrongR).toNumber())),
          why: t("The radius of the orbit is measured from the Earth's centre: $r = R + h$.", "轨道半径从地心量起：$r = R + h$。"),
        },
        { value: G.mul(earthM).div(r), why: t("This is $v^{2}$: take its square root.", "这是 $v^{2}$：还要开平方。") },
        {
          value: decimal(Math.sqrt(G.mul(earthM).div(earthR).toNumber())),
          why: t("Use the radius of the orbit, $R + h$, not the Earth's radius alone.", "要用轨道半径 $R + h$，而不只是地球半径。"),
        },
      ],
      solution: t(
        `The radius of the orbit, from the Earth's centre, is $r = R + h = ${show(earthR, 3)} + ${show(Q.of(h.km * 1000), 3)} = ${qty(r, "m", 3)}$. Gravity provides the centripetal force, $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$, so

$$v = \\sqrt{\\frac{GM}{r}} = \\sqrt{\\frac{6.67 \\times 10^{-11} \\times ${show(earthM, 3)}}{${show(r, 3)}}} \\approx ${qty(v, "m/s", 3)}.$$

**Check.** ${h.km <= 1500 ? "A low orbit gives a speed of about $7$ to $8\\ \\mathrm{km/s}$, as here." : "A high orbit is much slower than the $7.9\\ \\mathrm{km/s}$ of an orbit just above the surface, as here."} ✓`,
        `从地心算起的轨道半径为 $r = R + h = ${show(earthR, 3)} + ${show(Q.of(h.km * 1000), 3)} = ${qty(r, "m", 3)}$。万有引力提供向心力，$\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$，所以

$$v = \\sqrt{\\frac{GM}{r}} = \\sqrt{\\frac{6.67 \\times 10^{-11} \\times ${show(earthM, 3)}}{${show(r, 3)}}} \\approx ${qty(v, "m/s", 3)}.$$

**检验。** ${h.km <= 1500 ? "低轨道卫星的速度约为 $7$ 至 $8\\ \\mathrm{km/s}$，与这里相符。" : "高轨道卫星的速度比贴近地面运行的 $7.9\\ \\mathrm{km/s}$ 小得多，与这里相符。"}✓`,
      ),
    });
  },
};

const orbitalPeriod: KnowledgePointDef = {
  id: "orbital-period",
  title: t("Orbital period", "卫星的运行周期"),
  explanation: t(
    `A satellite goes once round its orbit, a distance $2\\pi r$, in one period $T$ at speed $v = \\sqrt{\\frac{GM}{r}}$:

$$T = \\frac{2\\pi r}{v} = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}.$$

The International Space Station, with $r = 6.77 \\times 10^{6}\\ \\mathrm{m}$, goes round in about $5.55 \\times 10^{3}\\ \\mathrm{s}$, a little over an hour and a half. A satellite above the equator whose period is the time of one turn of the Earth, about $86\\,164\\ \\mathrm{s}$, stays above the same point of the ground: it is **geostationary**.

> **Watch out.** Use the radius of the orbit, $R + h$, and cube it inside the root. Higher orbits take longer.`,
    `卫星以速度 $v = \\sqrt{\\frac{GM}{r}}$ 在一个周期 $T$ 内绕轨道运行一周，路程为 $2\\pi r$：

$$T = \\frac{2\\pi r}{v} = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}.$$

国际空间站的 $r = 6.77 \\times 10^{6}\\ \\mathrm{m}$，绕地球一周约需 $5.55 \\times 10^{3}\\ \\mathrm{s}$，比一个半小时稍长。周期等于地球自转一周的时间（约 $86\\,164\\ \\mathrm{s}$）、在赤道上空运行的卫星，相对地面静止，叫**地球静止轨道卫星**。

> **注意。** 要用轨道半径 $R + h$，并在根号内取立方。轨道越高，周期越长。`,
  ),
  generate(rng) {
    const h = rng.cycle(heights);
    const r = earthR.add(Q.of(h.km * 1000));
    const T = decimal(2 * Math.PI * Math.sqrt(r.pow(3).div(G.mul(earthM)).toNumber()));
    const wrongR = Q.of(h.km * 1000);
    return quantityProblem({
      prompt: t(
        `A satellite moves in a circular orbit $${qty(Q.of(h.km), "km")}$ above the Earth's surface. The Earth has mass $${qty(earthM, "kg", 3)}$ and radius $${qty(earthR, "m", 3)}$. Taking $G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}$, what is its period?`,
        `一颗卫星在离地面 $${qty(Q.of(h.km), "km")}$ 的圆轨道上运行。地球质量为 $${qty(earthM, "kg", 3)}$，半径为 $${qty(earthR, "m", 3)}$。取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}$，它的运行周期是多少？`,
      ),
      answer: T,
      unit: "s",
      tolerance: "0.01",
      mistakes: [
        {
          value: decimal(2 * Math.PI * Math.sqrt(wrongR.pow(3).div(G.mul(earthM)).toNumber())),
          why: t("The radius of the orbit is measured from the Earth's centre: $r = R + h$.", "轨道半径从地心量起：$r = R + h$。"),
        },
        {
          value: decimal(Math.sqrt(r.pow(3).div(G.mul(earthM)).toNumber())),
          why: t("Multiply by $2\\pi$: one orbit is $2\\pi r$ long.", "要乘以 $2\\pi$：一周的路程是 $2\\pi r$。"),
        },
      ],
      solution: t(
        `The radius of the orbit is $r = R + h = ${qty(r, "m", 3)}$. With gravity as the centripetal force, $v = \\sqrt{\\frac{GM}{r}}$, and one orbit of length $2\\pi r$ takes

$$T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}} = 2\\pi\\sqrt{\\frac{(${show(r, 3)})^{3}}{6.67 \\times 10^{-11} \\times ${show(earthM, 3)}}} \\approx ${qty(T, "s", 3)}.$$

**Check.** That is about $${show(T.div(Q.of(3600)), 3)}\\ \\mathrm{h}$; ${h.km === 35800 ? "a geostationary orbit takes a day, as here" : h.km <= 1500 ? "low orbits take about one and a half to two hours, as here" : "between the hour and a half of low orbits and the day of geostationary orbit, as expected"}. ✓`,
        `轨道半径 $r = R + h = ${qty(r, "m", 3)}$。万有引力提供向心力，$v = \\sqrt{\\frac{GM}{r}}$，运行一周路程为 $2\\pi r$，用时

$$T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}} = 2\\pi\\sqrt{\\frac{(${show(r, 3)})^{3}}{6.67 \\times 10^{-11} \\times ${show(earthM, 3)}}} \\approx ${qty(T, "s", 3)}.$$

**检验。** 约为 $${show(T.div(Q.of(3600)), 3)}\\ \\mathrm{h}$；${h.km === 35800 ? "地球静止轨道的周期约为一天，与这里相符" : h.km <= 1500 ? "低轨道卫星的周期约为一个半到两个小时，与这里相符" : "介于低轨道的一个半小时和静止轨道的一天之间，符合预期"}。✓`,
      ),
    });
  },
};

const keplerRatio: KnowledgePointDef = {
  id: "keplers-third-law",
  title: t("Kepler's third law", "开普勒第三定律"),
  explanation: t(
    `Squaring $T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}$ gives **Kepler's third law**: for all the bodies orbiting the same centre,

$$\\frac{T^{2}}{r^{3}} = \\frac{4\\pi^{2}}{GM}, \\text{ the same for each.}$$

So comparing two orbits needs no constants: if one orbit has $4$ times the radius of another, its period is $\\sqrt{4^{3}} = 8$ times as long. Mars, $1.52$ times as far from the Sun as the Earth, takes $\\sqrt{1.52^{3}} \\approx 1.87$ years to go round.

> **Watch out.** The period grows as the radius to the power $\\frac{3}{2}$, not in proportion: four times the radius is eight times the period, not four.`,
    `把 $T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}$ 两边平方，就得到**开普勒第三定律**：绕同一中心天体运行的所有天体，

$$\\frac{T^{2}}{r^{3}} = \\frac{4\\pi^{2}}{GM}, \\text{ 都相同。}$$

所以比较两条轨道不需要任何常量：一条轨道半径是另一条的 $4$ 倍，它的周期就是 $\\sqrt{4^{3}} = 8$ 倍。火星到太阳的距离是地球的 $1.52$ 倍，公转一周需要 $\\sqrt{1.52^{3}} \\approx 1.87$ 年。

> **注意。** 周期与半径的 $\\frac{3}{2}$ 次方成正比，而不是与半径成正比：半径变为四倍，周期变为八倍，而不是四倍。`,
  ),
  generate(rng) {
    const cases = [
      { k: "4", T: "2", unit: "h" },
      { k: "9", T: "2", unit: "d" },
      { k: "0.25", T: "16", unit: "h" },
      { k: "2", T: "1.5", unit: "h" },
      { k: "1.52", T: "1", unit: "year" },
      { k: "5.2", T: "1", unit: "year" },
      { k: "16", T: "1.5", unit: "d" },
      { k: "0.5", T: "24", unit: "h" },
      { k: "3", T: "2", unit: "h" },
      { k: "1.5", T: "4", unit: "h" },
      { k: "9.54", T: "1", unit: "year" },
      { k: "0.72", T: "1", unit: "year" },
    ] as const;
    const c = rng.cycle(cases);
    const k = Q.parse(c.k);
    const T1 = Q.parse(c.T);
    const factor = decimal(k.toNumber() ** 1.5);
    const T2 = T1.mul(factor);
    const units = { h: t("hours", "小时"), d: t("days", "天"), year: t("years", "年") } as const;
    const unitName = units[c.unit];
    const planet = c.unit === "year";
    return quantityProblem({
      prompt: planet
        ? t(
            `A planet orbits the Sun at $${show(k)}$ times the radius of the Earth's orbit, which takes $1$ year. Taking both orbits as circles, how many years does the planet take to go round the Sun once?`,
            `一颗行星绕太阳运行的轨道半径是地球轨道半径的 $${show(k)}$ 倍，地球公转周期为 $1$ 年。把两条轨道都看作圆，这颗行星绕太阳一周需要多少年？`,
          )
        : t(
            `Two satellites orbit the same planet in circles. The first has a period of $${show(T1)}$ ${unitName.en}. The second orbits at $${show(k)}$ times the radius of the first. What is the period of the second, in ${unitName.en}?`,
            `两颗卫星绕同一行星做圆周运动。第一颗的周期为 $${show(T1)}$ ${unitName["zh-CN"]}，第二颗的轨道半径是第一颗的 $${show(k)}$ 倍。第二颗卫星的周期是多少${unitName["zh-CN"]}？`,
          ),
      answer: T2,
      unit: "",
      tolerance: "0.01",
      mistakes: [
        {
          value: T1.mul(k),
          why: t(
            "The period is not proportional to the radius: $T^{2} \\propto r^{3}$, so $T \\propto r^{3/2}$.",
            "周期与半径不成正比：$T^{2} \\propto r^{3}$，所以 $T \\propto r^{3/2}$。",
          ),
        },
        {
          value: T1.mul(k.pow(2)),
          why: t(
            "$T^{2} \\propto r^{3}$: the period grows as $r^{3/2}$, not $r^{2}$.",
            "$T^{2} \\propto r^{3}$：周期与 $r^{3/2}$ 成正比，而不是 $r^{2}$。",
          ),
        },
        {
          value: T1.mul(k.pow(3)),
          why: t(
            "$r^{3}$ is proportional to $T^{2}$, not $T$: take the square root.",
            "$r^{3}$ 与 $T^{2}$ 成正比，而不是与 $T$：还要开平方。",
          ),
        },
      ],
      solution: t(
        `By Kepler's third law $\\frac{T^{2}}{r^{3}}$ is the same for both orbits, so $T \\propto r^{3/2}$. The radius is $${show(k)}$ times as large, so the period is

$$T_2 = T_1 \\times ${show(k)}^{3/2} = ${show(T1)} \\times ${show(factor)} ${approx(T2)} ${show(T2)}\\ \\text{${unitName.en}}.$$

**Check.** $\\left(\\frac{T_2}{T_1}\\right)^{2} \\approx ${show(factor.pow(2))}$ and $\\left(\\frac{r_2}{r_1}\\right)^{3} = ${show(k.pow(3))}$: equal, as the law requires. ✓`,
        `由开普勒第三定律，两条轨道的 $\\frac{T^{2}}{r^{3}}$ 相同，所以 $T \\propto r^{3/2}$。半径变为 $${show(k)}$ 倍，周期为

$$T_2 = T_1 \\times ${show(k)}^{3/2} = ${show(T1)} \\times ${show(factor)} ${approx(T2)} ${show(T2)}\\ \\text{${unitName["zh-CN"]}}.$$

**检验。** $\\left(\\frac{T_2}{T_1}\\right)^{2} \\approx ${show(factor.pow(2))}$，$\\left(\\frac{r_2}{r_1}\\right)^{3} = ${show(k.pow(3))}$：两者相等，符合定律。✓`,
      ),
    });
  },
};

/** satelliteOrbits teaches the speed and period of circular orbits and Kepler's third law. */
export const satelliteOrbits: TopicDef = {
  id: "satellite-orbits",
  title: t("Satellites and Orbits", "卫星和轨道"),
  summary: t(
    "Find the speed and period of a circular orbit from gravity as the centripetal force, and compare orbits with Kepler's third law.",
    "由万有引力提供向心力，求圆轨道的运行速度和周期，并用开普勒第三定律比较不同的轨道。",
  ),
  strand: "mechanics",
  prerequisites: ["universal-gravitation", "centripetal-force"],
  encompasses: [
    { topic: "universal-gravitation", weight: 0.3 },
    { topic: "centripetal-force", weight: 0.2 },
  ],
  intro: t(
    `Throw a stone horizontally and it curves down to the ground; throw it faster and it lands farther away. Newton imagined throwing it so fast that the ground curved away beneath it as quickly as it fell: it would never land, but fall round the Earth for ever. That is an orbit.

In a circular orbit gravity is the only force, and it provides exactly the centripetal force:

$$\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}.$$

From this one equation come the speed and the period of every circular orbit, and Kepler's third law, which he found from the planets' motions decades before Newton explained it.

In this lesson we find the speeds and periods of satellites, and compare orbits with Kepler's third law.`,
    `把石块水平抛出，它沿曲线落到地面；抛得越快，落得越远。牛顿设想：如果抛得足够快，地面向下弯曲的速度和石块下落一样快，它就永远不会落地，而是绕着地球不停地"下落"。这就是轨道。

在圆轨道上，万有引力是唯一的力，它恰好提供向心力：

$$\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}.$$

由这一个方程，可以得到一切圆轨道的运行速度和周期，以及开普勒第三定律。开普勒在牛顿作出解释之前几十年，就从行星的运动中发现了这条定律。

这节课求卫星的运行速度和周期，并用开普勒第三定律比较不同的轨道。`,
  ),
  knowledgePoints: [orbitalSpeed, orbitalPeriod, keplerRatio],
};
