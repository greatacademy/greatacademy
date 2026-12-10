import type { KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, decimal, type GraphMark, graph, qty, quantityProblem, show } from "@ga/subject-physics";

const g = Q.parse("9.8");
const half = Q.parse("0.5");
const twoPi = 2 * Math.PI;

// ---------------------------------------------------------------- simple harmonic motion

const accelerationInShm: KnowledgePointDef = {
  id: "acceleration-in-shm",
  title: t("The defining equation of SHM", "简谐运动的特征方程"),
  explanation: t(
    `A body moves in **simple harmonic motion** (SHM) when its acceleration is proportional to its displacement from a fixed point and always directed towards it:

$$a = -\\omega^{2}x,$$

where $\\omega$, the **angular frequency**, is fixed for the oscillator: $\\omega = 2\\pi f = \\frac{2\\pi}{T}$. The minus sign says the acceleration points back towards the centre. At $x = 0.03\\ \\mathrm{m}$ with $\\omega = 10\\ \\mathrm{rad/s}$, the size of the acceleration is $10^{2} \\times 0.03 = 3\\ \\mathrm{m/s^2}$.

> **Watch out.** Square the angular frequency, and give the displacement in metres. If you are given the frequency $f$, first find $\\omega = 2\\pi f$.`,
    `物体的加速度与它离开某一固定点的位移成正比、方向总指向该点时，物体做**简谐运动**：

$$a = -\\omega^{2}x,$$

其中**角频率** $\\omega$ 对给定的振子是定值：$\\omega = 2\\pi f = \\frac{2\\pi}{T}$。负号表示加速度指向平衡位置。$\\omega = 10\\ \\mathrm{rad/s}$、$x = 0.03\\ \\mathrm{m}$ 时，加速度大小为 $10^{2} \\times 0.03 = 3\\ \\mathrm{m/s^2}$。

> **注意。** 角频率要平方，位移要用米。如果给的是频率 $f$，先求 $\\omega = 2\\pi f$。`,
  ),
  generate(rng) {
    const w = Q.of(rng.cycle([4, 5, 8, 10, 12, 20, 6]));
    const cm = Q.of(rng.pick([1, 2, 3, 4, 5, 6]));
    const x = cm.div(Q.of(100));
    const a = w.pow(2).mul(x);
    return quantityProblem({
      prompt: t(
        `A body moves in simple harmonic motion with angular frequency $${qty(w, "rad/s")}$. What is the size of its acceleration when it is $${qty(cm, "cm")}$ from the centre of the oscillation?`,
        `物体做简谐运动，角频率为 $${qty(w, "rad/s")}$。它离平衡位置 $${qty(cm, "cm")}$ 时，加速度的大小是多少？`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        { value: w.mul(x), why: t("Square the angular frequency: $a = \\omega^{2}x$.", "角频率要平方：$a = \\omega^{2}x$。") },
        { value: w.pow(2).mul(cm), why: t("Give the displacement in metres.", "位移要用米作单位。") },
      ],
      solution: t(
        `In SHM the size of the acceleration is $\\omega^{2}x$, with $x = ${qty(cm, "cm")} = ${qty(x, "m")}$:

$$a = \\omega^{2}x = ${show(w)}^{2} \\times ${show(x)} ${approx(a)} ${qty(a, "m/s^2")},$$

directed back towards the centre.

**Check.** The acceleration grows in proportion to the displacement; at the centre, $x = 0$, it would be zero. ✓`,
        `简谐运动中加速度大小为 $\\omega^{2}x$，$x = ${qty(cm, "cm")} = ${qty(x, "m")}$：

$$a = \\omega^{2}x = ${show(w)}^{2} \\times ${show(x)} ${approx(a)} ${qty(a, "m/s^2")},$$

方向指向平衡位置。

**检验。** 加速度与位移成正比；在平衡位置 $x = 0$ 时为零。✓`,
      ),
    });
  },
};

const maximumAcceleration: KnowledgePointDef = {
  id: "maximum-acceleration-in-shm",
  title: t("The greatest acceleration", "最大加速度"),
  explanation: t(
    `The acceleration in SHM is greatest at the ends of the oscillation, where the displacement equals the **amplitude** $A$:

$$a_{\\max} = \\omega^{2}A = (2\\pi f)^{2}A.$$

A loudspeaker cone vibrating at $f = 100\\ \\mathrm{Hz}$ with amplitude $0.1\\ \\mathrm{mm}$ has $a_{\\max} = (200\\pi)^{2} \\times 10^{-4} \\approx 39.5\\ \\mathrm{m/s^2}$, four times $g$.

> **Watch out.** Use $\\omega = 2\\pi f$, not $f$ itself, and square it.`,
    `简谐运动的加速度在振动的两端最大，那里位移等于**振幅** $A$：

$$a_{\\max} = \\omega^{2}A = (2\\pi f)^{2}A.$$

以 $f = 100\\ \\mathrm{Hz}$、振幅 $0.1\\ \\mathrm{mm}$ 振动的扬声器纸盆，$a_{\\max} = (200\\pi)^{2} \\times 10^{-4} \\approx 39.5\\ \\mathrm{m/s^2}$，是 $g$ 的四倍。

> **注意。** 要用 $\\omega = 2\\pi f$，而不是 $f$ 本身，并且要平方。`,
  ),
  generate(rng) {
    const f = Q.parse(rng.cycle(["0.5", "1", "2", "2.5", "4", "5", "1.5"]));
    const cm = Q.of(rng.pick([2, 3, 4, 5, 8, 10]));
    const A = cm.div(Q.of(100));
    const w = twoPi * f.toNumber();
    const a = decimal(w * w * A.toNumber());
    return quantityProblem({
      prompt: t(
        `A body oscillates in simple harmonic motion at a frequency of $${qty(f, "Hz")}$ with an amplitude of $${qty(cm, "cm")}$. What is its greatest acceleration?`,
        `物体做简谐运动，频率为 $${qty(f, "Hz")}$，振幅为 $${qty(cm, "cm")}$。它的最大加速度是多少？`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        {
          value: decimal(w * A.toNumber()),
          why: t("Square the angular frequency: $a_{\\max} = \\omega^{2}A$.", "角频率要平方：$a_{\\max} = \\omega^{2}A$。"),
        },
        {
          value: f.pow(2).mul(A),
          why: t("Use the angular frequency $\\omega = 2\\pi f$, not $f$.", "要用角频率 $\\omega = 2\\pi f$，而不是 $f$。"),
        },
      ],
      solution: t(
        `The angular frequency is $\\omega = 2\\pi f = 2\\pi \\times ${show(f)} \\approx ${qty(decimal(w), "rad/s")}$, and the amplitude is $A = ${qty(A, "m")}$. The acceleration is greatest at the ends:

$$a_{\\max} = \\omega^{2}A = ${show(decimal(w))}^{2} \\times ${show(A)} \\approx ${qty(a, "m/s^2")}.$$

**Check.** In terms of $f$, $a_{\\max} = 4\\pi^{2}f^{2}A = 39.48 \\times ${show(f.pow(2))} \\times ${show(A)} \\approx ${show(a)}\\ \\mathrm{m/s^2}$. ✓`,
        `角频率 $\\omega = 2\\pi f = 2\\pi \\times ${show(f)} \\approx ${qty(decimal(w), "rad/s")}$，振幅 $A = ${qty(A, "m")}$。加速度在两端最大：

$$a_{\\max} = \\omega^{2}A = ${show(decimal(w))}^{2} \\times ${show(A)} \\approx ${qty(a, "m/s^2")}.$$

**检验。** 用 $f$ 表示，$a_{\\max} = 4\\pi^{2}f^{2}A = 39.48 \\times ${show(f.pow(2))} \\times ${show(A)} \\approx ${show(a)}\\ \\mathrm{m/s^2}$。✓`,
      ),
    });
  },
};

const wheres = [
  {
    en: "speed",
    zh: "速度",
    max: true,
    answer: "centre",
    why: t(
      "The body is fastest as it passes through the centre, where all the energy is kinetic.",
      "物体经过平衡位置时最快，那里能量全部是动能。",
    ),
  },
  {
    en: "speed",
    zh: "速度",
    max: false,
    answer: "ends",
    why: t("At the ends the body stops for an instant before turning back.", "在两端物体瞬时停下，然后返回。"),
  },
  {
    en: "acceleration",
    zh: "加速度",
    max: true,
    answer: "ends",
    why: t(
      "The acceleration $-\\omega^{2}x$ is largest where the displacement is largest, at the ends.",
      "加速度 $-\\omega^{2}x$ 在位移最大的两端最大。",
    ),
  },
  {
    en: "acceleration",
    zh: "加速度",
    max: false,
    answer: "centre",
    why: t("At the centre $x = 0$, so the acceleration $-\\omega^{2}x$ is zero.", "在平衡位置 $x = 0$，加速度 $-\\omega^{2}x$ 为零。"),
  },
  {
    en: "resultant force",
    zh: "合力",
    max: true,
    answer: "ends",
    why: t(
      "The resultant force, $ma = -m\\omega^{2}x$, is largest at the largest displacement.",
      "合力 $ma = -m\\omega^{2}x$ 在位移最大处最大。",
    ),
  },
  {
    en: "resultant force",
    zh: "合力",
    max: false,
    answer: "centre",
    why: t("At the centre the restoring force is zero: it is the equilibrium position.", "平衡位置处回复力为零：这正是平衡的位置。"),
  },
  {
    en: "kinetic energy",
    zh: "动能",
    max: true,
    answer: "centre",
    why: t("The speed, and so the kinetic energy, is greatest at the centre.", "平衡位置处速度最大，动能也最大。"),
  },
  {
    en: "potential energy",
    zh: "势能",
    max: true,
    answer: "ends",
    why: t(
      "The potential energy $\\frac{1}{2}kx^{2}$ is greatest at the largest displacement.",
      "势能 $\\frac{1}{2}kx^{2}$ 在位移最大处最大。",
    ),
  },
] as const;

const places = {
  centre: t("at the centre (the equilibrium position)", "在平衡位置"),
  ends: t("at the ends (greatest displacement)", "在两端（位移最大处）"),
  halfway: t("halfway between the centre and an end", "在平衡位置与端点的中间"),
  same: t("it is the same everywhere", "处处相同"),
} as const;

const whereInOscillation: KnowledgePointDef = {
  id: "where-in-the-oscillation",
  title: t("Where things are greatest", "各量在何处最大"),
  explanation: t(
    `Through one oscillation, the quantities change in step with the displacement $x$:

| | at the centre, $x = 0$ | at the ends, $x = \\pm A$ |
| :--- | :--- | :--- |
| speed and kinetic energy | greatest | zero |
| acceleration and resultant force | zero | greatest |
| potential energy | zero | greatest |

The body speeds up as it moves towards the centre and slows down as it moves away, so it passes the centre at its fastest and stops at the ends.

> **Watch out.** The acceleration is **zero** where the speed is greatest: zero acceleration does not mean zero speed.`,
    `在一次振动中，各量随位移 $x$ 变化：

| | 平衡位置，$x = 0$ | 两端，$x = \\pm A$ |
| :--- | :--- | :--- |
| 速度和动能 | 最大 | 零 |
| 加速度和合力 | 零 | 最大 |
| 势能 | 零 | 最大 |

物体向平衡位置运动时加速，离开时减速，所以经过平衡位置时最快，到两端时停下。

> **注意。** 速度最大的地方加速度为**零**：加速度为零并不意味着速度为零。`,
  ),
  generate(rng) {
    const w = rng.cycle(wheres);
    const oscillator = rng.pick([
      { en: "a mass bouncing on a spring", zh: "在弹簧上振动的物体" },
      { en: "a pendulum swinging through small angles", zh: "小角度摆动的单摆" },
      { en: "a trolley oscillating between two springs", zh: "在两根弹簧之间振动的小车" },
    ]);
    const other = w.answer === "centre" ? "ends" : "centre";
    return choiceProblem(rng, {
      prompt: t(
        `For ${oscillator.en} in simple harmonic motion, where is its ${w.en} ${w.max ? "greatest" : "zero"}?`,
        `对做简谐运动的${oscillator.zh}，它的${w.zh}在何处${w.max ? "最大" : "为零"}？`,
      ),
      correct: places[w.answer],
      wrong: [
        { text: places[other], why: w.why },
        {
          text: places.halfway,
          why: t(
            "The quantities change steadily from centre to end, so their extremes are at the centre and the ends.",
            "这些量从平衡位置到端点逐渐变化，所以极值出现在平衡位置和两端。",
          ),
        },
        { text: places.same, why: t(`The ${w.en} changes through the oscillation.`, `${w.zh}在振动过程中是变化的。`) },
      ],
      solution: t(
        `${w.why.en}

**Check.** Speed and acceleration are out of step: where one is greatest the other is zero, and the energy passes between kinetic at the centre and potential at the ends. ✓`,
        `${w.why["zh-CN"]}

**检验。** 速度与加速度此消彼长：一个最大时另一个为零；能量在平衡位置全为动能，在两端全为势能。✓`,
      ),
    });
  },
};

/** simpleHarmonicMotion teaches the defining equation of SHM and where its quantities peak. */
export const simpleHarmonicMotion: TopicDef = {
  id: "simple-harmonic-motion",
  title: t("Simple Harmonic Motion", "简谐运动"),
  summary: t(
    "Use a = −ω²x to find accelerations in simple harmonic motion, and tell where speed, acceleration and force are greatest.",
    "用 a = −ω²x 求简谐运动中的加速度，判断速度、加速度和力在何处最大。",
  ),
  strand: "mechanics",
  prerequisites: ["angular-velocity", "hookes-law", "newtons-second-law"],
  encompasses: [],
  intro: t(
    `A mass on a spring, a swinging pendulum, a guitar string and the atoms of a solid all **oscillate**: they move back and forth about a fixed position. In the simplest and commonest kind, the restoring force grows in proportion to the displacement, so the acceleration does too:

$$a = -\\omega^{2}x.$$

This is **simple harmonic motion**. Its period does not depend on how far the body swings, which is why a pendulum can keep time.

In this lesson we find accelerations in SHM and see where the speed, the acceleration and the force are greatest.`,
    `弹簧上的物体、摆动的单摆、吉他弦和固体中的原子都在**振动**：在一个固定位置附近来回运动。在最简单也最常见的一种振动中，回复力与位移成正比，加速度也就与位移成正比：

$$a = -\\omega^{2}x.$$

这就是**简谐运动**。它的周期与振动幅度无关，所以单摆可以计时。

这节课求简谐运动中的加速度，并看速度、加速度和力在何处最大。`,
  ),
  knowledgePoints: [accelerationInShm, maximumAcceleration, whereInOscillation],
};

// ---------------------------------------------------------------- mass on a spring

const springPeriod: KnowledgePointDef = {
  id: "period-of-a-mass-on-a-spring",
  title: t("The period of a mass on a spring", "弹簧振子的周期"),
  explanation: t(
    `A mass $m$ on a spring of spring constant $k$ moves in SHM with $\\omega^{2} = \\frac{k}{m}$, so its period is

$$T = 2\\pi\\sqrt{\\frac{m}{k}}.$$

A $0.5\\ \\mathrm{kg}$ mass on a spring with $k = 20\\ \\mathrm{N/m}$ has $T = 2\\pi\\sqrt{0.025} \\approx 0.99\\ \\mathrm{s}$. A heavier mass or a softer spring oscillates more slowly; the amplitude does not matter.

> **Watch out.** The mass is on top inside the root: $\\sqrt{\\frac{m}{k}}$, not $\\sqrt{\\frac{k}{m}}$. Give the mass in kilograms.`,
    `质量为 $m$ 的物体挂在劲度系数为 $k$ 的弹簧上做简谐运动，$\\omega^{2} = \\frac{k}{m}$，所以周期为

$$T = 2\\pi\\sqrt{\\frac{m}{k}}.$$

$0.5\\ \\mathrm{kg}$ 的物体挂在 $k = 20\\ \\mathrm{N/m}$ 的弹簧上，$T = 2\\pi\\sqrt{0.025} \\approx 0.99\\ \\mathrm{s}$。质量越大或弹簧越软，振动越慢；振幅没有影响。

> **注意。** 根号内质量在分子上：$\\sqrt{\\frac{m}{k}}$，而不是 $\\sqrt{\\frac{k}{m}}$。质量要用千克。`,
  ),
  generate(rng) {
    const grams = Q.of(rng.cycle([100, 200, 250, 400, 500, 800, 150]));
    const k = Q.of(rng.pick([10, 16, 20, 25, 40, 50, 80]));
    const m = grams.div(Q.of(1000));
    const T = decimal(twoPi * Math.sqrt(m.toNumber() / k.toNumber()));
    return quantityProblem({
      prompt: t(
        `A mass of $${qty(grams, "g")}$ hangs on a spring of spring constant $${qty(k, "N/m")}$ and is set oscillating. What is the period of its oscillation?`,
        `质量为 $${qty(grams, "g")}$ 的物体挂在劲度系数为 $${qty(k, "N/m")}$ 的弹簧上振动。振动的周期是多少？`,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        {
          value: decimal(twoPi * Math.sqrt(k.toNumber() / m.toNumber())),
          why: t("The mass goes on top: $T = 2\\pi\\sqrt{\\frac{m}{k}}$.", "质量在分子上：$T = 2\\pi\\sqrt{\\frac{m}{k}}$。"),
        },
        { value: decimal(twoPi * Math.sqrt(grams.toNumber() / k.toNumber())), why: t("Give the mass in kilograms.", "质量要用千克。") },
        { value: decimal(Math.sqrt(m.toNumber() / k.toNumber())), why: t("Multiply the root by $2\\pi$.", "根号要乘以 $2\\pi$。") },
      ],
      solution: t(
        `With $m = ${qty(grams, "g")} = ${qty(m, "kg")}$,

$$T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{${show(m)}}{${show(k)}}} \\approx ${qty(T, "s")}.$$

**Check.** $\\omega = \\frac{2\\pi}{T} \\approx ${show(decimal(twoPi / T.toNumber()))}\\ \\mathrm{rad/s}$, and $\\omega^{2} \\approx ${show(k.div(m))} = \\frac{k}{m}$. ✓`,
        `$m = ${qty(grams, "g")} = ${qty(m, "kg")}$，

$$T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{${show(m)}}{${show(k)}}} \\approx ${qty(T, "s")}.$$

**检验。** $\\omega = \\frac{2\\pi}{T} \\approx ${show(decimal(twoPi / T.toNumber()))}\\ \\mathrm{rad/s}$，$\\omega^{2} \\approx ${show(k.div(m))} = \\frac{k}{m}$。✓`,
      ),
    });
  },
};

const springConstant: KnowledgePointDef = {
  id: "spring-constant-from-the-period",
  title: t("Finding the spring constant", "由周期求劲度系数"),
  explanation: t(
    `Squaring $T = 2\\pi\\sqrt{\\frac{m}{k}}$ and rearranging gives the spring constant from a measured period:

$$k = \\frac{4\\pi^{2}m}{T^{2}}.$$

A $0.2\\ \\mathrm{kg}$ mass that oscillates with $T = 0.5\\ \\mathrm{s}$ is on a spring with $k = \\frac{4\\pi^{2} \\times 0.2}{0.25} \\approx 31.6\\ \\mathrm{N/m}$. Timing many oscillations and dividing gives a more accurate $T$.

> **Watch out.** Square the period: $T^{2}$, not $T$.`,
    `把 $T = 2\\pi\\sqrt{\\frac{m}{k}}$ 两边平方再变形，可以由测得的周期求劲度系数：

$$k = \\frac{4\\pi^{2}m}{T^{2}}.$$

$0.2\\ \\mathrm{kg}$ 的物体以 $T = 0.5\\ \\mathrm{s}$ 振动，弹簧的 $k = \\frac{4\\pi^{2} \\times 0.2}{0.25} \\approx 31.6\\ \\mathrm{N/m}$。测多次全振动的时间再求平均，周期更准确。

> **注意。** 周期要平方：是 $T^{2}$，而不是 $T$。`,
  ),
  generate(rng) {
    const m = Q.parse(rng.cycle(["0.1", "0.2", "0.25", "0.4", "0.5", "1"]));
    const n = Q.of(rng.pick([10, 20]));
    const T = Q.parse(rng.pick(["0.4", "0.5", "0.6", "0.8", "1.2"]));
    const total = n.mul(T);
    const k = decimal((4 * Math.PI ** 2 * m.toNumber()) / T.toNumber() ** 2);
    return quantityProblem({
      prompt: t(
        `A mass of $${qty(m, "kg")}$ on a spring makes $${show(n)}$ complete oscillations in $${qty(total, "s")}$. What is the spring constant?`,
        `挂在弹簧上的 $${qty(m, "kg")}$ 的物体在 $${qty(total, "s")}$ 内完成 $${show(n)}$ 次全振动。弹簧的劲度系数是多少？`,
      ),
      answer: k,
      unit: "N/m",
      mistakes: [
        {
          value: decimal((4 * Math.PI ** 2 * m.toNumber()) / total.toNumber() ** 2),
          why: t(
            `Divide the time by the number of oscillations to find the period: $T = \\frac{${show(total)}}{${show(n)}}$.`,
            `总时间除以全振动次数才是周期：$T = \\frac{${show(total)}}{${show(n)}}$。`,
          ),
        },
        {
          value: decimal((4 * Math.PI ** 2 * m.toNumber()) / T.toNumber()),
          why: t("Square the period: $k = \\frac{4\\pi^{2}m}{T^{2}}$.", "周期要平方：$k = \\frac{4\\pi^{2}m}{T^{2}}$。"),
        },
      ],
      solution: t(
        `The period is $T = \\frac{${show(total)}}{${show(n)}} = ${qty(T, "s")}$. From $T = 2\\pi\\sqrt{\\frac{m}{k}}$,

$$k = \\frac{4\\pi^{2}m}{T^{2}} = \\frac{4\\pi^{2} \\times ${show(m)}}{${show(T)}^{2}} \\approx ${qty(k, "N/m")}.$$

**Check.** $2\\pi\\sqrt{\\frac{${show(m)}}{${show(k)}}} \\approx ${show(decimal(twoPi * Math.sqrt(m.toNumber() / k.toNumber())))}\\ \\mathrm{s}$, the period. ✓`,
        `周期 $T = \\frac{${show(total)}}{${show(n)}} = ${qty(T, "s")}$。由 $T = 2\\pi\\sqrt{\\frac{m}{k}}$，

$$k = \\frac{4\\pi^{2}m}{T^{2}} = \\frac{4\\pi^{2} \\times ${show(m)}}{${show(T)}^{2}} \\approx ${qty(k, "N/m")}.$$

**检验。** $2\\pi\\sqrt{\\frac{${show(m)}}{${show(k)}}} \\approx ${show(decimal(twoPi * Math.sqrt(m.toNumber() / k.toNumber())))}\\ \\mathrm{s}$，正是周期。✓`,
      ),
    });
  },
};

const scaleMass: KnowledgePointDef = {
  id: "changing-the-mass-on-a-spring",
  title: t("Changing the mass", "改变振子的质量"),
  explanation: t(
    `Since $T = 2\\pi\\sqrt{\\frac{m}{k}}$, the period is proportional to the **square root** of the mass. Multiplying the mass by $n$ multiplies the period by $\\sqrt{n}$:

$$T_2 = T_1\\sqrt{\\frac{m_2}{m_1}}.$$

Four times the mass doubles the period; to halve the period, the mass must be a quarter.

> **Watch out.** The period does not grow in proportion to the mass: take the square root of the ratio.`,
    `由 $T = 2\\pi\\sqrt{\\frac{m}{k}}$，周期与质量的**平方根**成正比。质量变为 $n$ 倍，周期变为 $\\sqrt{n}$ 倍：

$$T_2 = T_1\\sqrt{\\frac{m_2}{m_1}}.$$

质量变为四倍，周期加倍；要使周期减半，质量要变为四分之一。

> **注意。** 周期并不与质量成正比：要对比值开平方。`,
  ),
  generate(rng) {
    const ratio = Q.of(rng.cycle([4, 9, 2, 3, 16, 5]));
    const T1 = Q.parse(rng.pick(["0.4", "0.5", "0.6", "0.8", "1.2"]));
    const m1 = Q.parse(rng.pick(["0.1", "0.2", "0.3", "0.5"]));
    const m2 = m1.mul(ratio);
    const T2 = decimal(T1.toNumber() * Math.sqrt(ratio.toNumber()));
    return quantityProblem({
      prompt: t(
        `A mass of $${qty(m1, "kg")}$ oscillates on a spring with a period of $${qty(T1, "s")}$. It is replaced by a mass of $${qty(m2, "kg")}$ on the same spring. What is the new period?`,
        `$${qty(m1, "kg")}$ 的物体在弹簧上振动，周期为 $${qty(T1, "s")}$。在同一弹簧上换成 $${qty(m2, "kg")}$ 的物体，新的周期是多少？`,
      ),
      answer: T2,
      unit: "s",
      mistakes: [
        {
          value: T1.mul(ratio),
          why: t(
            "The period goes as the square root of the mass: $T_2 = T_1\\sqrt{\\frac{m_2}{m_1}}$.",
            "周期与质量的平方根成正比：$T_2 = T_1\\sqrt{\\frac{m_2}{m_1}}$。",
          ),
        },
        {
          value: decimal(T1.toNumber() / Math.sqrt(ratio.toNumber())),
          why: t("A heavier mass oscillates more slowly, so the period grows.", "质量越大振动越慢，周期变大。"),
        },
      ],
      solution: t(
        `The spring is the same, so $T \\propto \\sqrt{m}$. The mass is $\\frac{${show(m2)}}{${show(m1)}} = ${show(ratio)}$ times as large, so

$$T_2 = T_1\\sqrt{\\frac{m_2}{m_1}} = ${show(T1)} \\times \\sqrt{${show(ratio)}} \\approx ${qty(T2, "s")}.$$

**Check.** $\\left(\\frac{T_2}{T_1}\\right)^{2} \\approx ${show(decimal((T2.toNumber() / T1.toNumber()) ** 2))}$, the ratio of the masses. ✓`,
        `弹簧不变，$T \\propto \\sqrt{m}$。质量变为原来的 $\\frac{${show(m2)}}{${show(m1)}} = ${show(ratio)}$ 倍，所以

$$T_2 = T_1\\sqrt{\\frac{m_2}{m_1}} = ${show(T1)} \\times \\sqrt{${show(ratio)}} \\approx ${qty(T2, "s")}.$$

**检验。** $\\left(\\frac{T_2}{T_1}\\right)^{2} \\approx ${show(decimal((T2.toNumber() / T1.toNumber()) ** 2))}$，等于质量之比。✓`,
      ),
    });
  },
};

/** massOnASpring teaches the period of a mass on a spring. */
export const massOnASpring: TopicDef = {
  id: "mass-on-a-spring",
  title: t("A Mass on a Spring", "弹簧振子"),
  summary: t(
    "Find the period of a mass on a spring, the spring constant from a measured period, and how the period changes with the mass.",
    "求弹簧振子的周期，由测得的周期求劲度系数，以及周期怎样随质量变化。",
  ),
  strand: "mechanics",
  prerequisites: ["simple-harmonic-motion"],
  encompasses: [],
  intro: t(
    `Pull a mass hanging on a spring down a little and let go: it bobs up and down in simple harmonic motion. The spring's force, $kx$ by Hooke's law, gives an acceleration $\\frac{k}{m}x$ back towards the centre, so $\\omega^{2} = \\frac{k}{m}$ and

$$T = 2\\pi\\sqrt{\\frac{m}{k}}.$$

A stiff spring and a light mass oscillate quickly; a soft spring and a heavy mass slowly. Car suspensions, bathroom scales and the vibrations of molecules all follow this rule.

In this lesson we find periods, spring constants from timed oscillations, and how the period changes when the mass does.`,
    `把挂在弹簧上的物体往下拉一点再松手，它就上下做简谐运动。由胡克定律，弹簧的力 $kx$ 产生指向平衡位置的加速度 $\\frac{k}{m}x$，所以 $\\omega^{2} = \\frac{k}{m}$，

$$T = 2\\pi\\sqrt{\\frac{m}{k}}.$$

弹簧硬、质量小，振动就快；弹簧软、质量大，振动就慢。汽车的悬架、体重秤和分子的振动都遵循这一规律。

这节课求周期，由测得的振动时间求劲度系数，以及质量改变时周期怎样变化。`,
  ),
  knowledgePoints: [springPeriod, springConstant, scaleMass],
};

// ---------------------------------------------------------------- simple pendulum

const pendulumPeriod: KnowledgePointDef = {
  id: "period-of-a-pendulum",
  title: t("The period of a pendulum", "单摆的周期"),
  explanation: t(
    `A simple pendulum, a small bob on a light string of length $L$, swings in SHM for small angles, with $\\omega^{2} = \\frac{g}{L}$:

$$T = 2\\pi\\sqrt{\\frac{L}{g}}.$$

A pendulum $1\\ \\mathrm{m}$ long has $T = 2\\pi\\sqrt{\\frac{1}{9.8}} \\approx 2.01\\ \\mathrm{s}$. The period depends only on the length and on $g$: not on the mass of the bob, nor on the amplitude, as long as it is small.

> **Watch out.** The length is on top inside the root and is in metres; the mass of the bob does not appear.`,
    `单摆（轻绳长 $L$，下挂一个小摆球）在摆角很小时做简谐运动，$\\omega^{2} = \\frac{g}{L}$：

$$T = 2\\pi\\sqrt{\\frac{L}{g}}.$$

$1\\ \\mathrm{m}$ 长的单摆 $T = 2\\pi\\sqrt{\\frac{1}{9.8}} \\approx 2.01\\ \\mathrm{s}$。周期只与摆长和 $g$ 有关：与摆球质量无关，摆角小时也与振幅无关。

> **注意。** 根号内摆长在分子上，单位是米；摆球的质量不出现在公式中。`,
  ),
  generate(rng) {
    const cm = Q.of(rng.cycle([25, 40, 50, 60, 80, 100, 120, 150]));
    const mass = Q.of(rng.pick([50, 100, 200]));
    const L = cm.div(Q.of(100));
    const T = decimal(twoPi * Math.sqrt(L.toNumber() / g.toNumber()));
    return quantityProblem({
      prompt: t(
        `A pendulum bob of mass $${qty(mass, "g")}$ hangs on a light string $${qty(cm, "cm")}$ long and swings through small angles. Taking $g = ${qty(g, "m/s^2")}$, what is its period?`,
        `质量为 $${qty(mass, "g")}$ 的摆球挂在长 $${qty(cm, "cm")}$ 的轻绳上，做小角度摆动。取 $g = ${qty(g, "m/s^2")}$，它的周期是多少？`,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        {
          value: decimal(twoPi * Math.sqrt(g.toNumber() / L.toNumber())),
          why: t("The length goes on top: $T = 2\\pi\\sqrt{\\frac{L}{g}}$.", "摆长在分子上：$T = 2\\pi\\sqrt{\\frac{L}{g}}$。"),
        },
        { value: decimal(twoPi * Math.sqrt(cm.toNumber() / g.toNumber())), why: t("Give the length in metres.", "摆长要用米。") },
        { value: decimal(Math.sqrt(L.toNumber() / g.toNumber())), why: t("Multiply the root by $2\\pi$.", "根号要乘以 $2\\pi$。") },
      ],
      solution: t(
        `The mass of the bob does not matter. With $L = ${qty(cm, "cm")} = ${qty(L, "m")}$,

$$T = 2\\pi\\sqrt{\\frac{L}{g}} = 2\\pi\\sqrt{\\frac{${show(L)}}{${show(g)}}} \\approx ${qty(T, "s")}.$$

**Check.** A pendulum $1\\ \\mathrm{m}$ long has a period of about $2\\ \\mathrm{s}$; this one is ${L.cmp(Q.of(1)) < 0 ? "shorter, so its period is shorter" : L.cmp(Q.of(1)) > 0 ? "longer, so its period is longer" : "exactly that long"}. ✓`,
        `摆球质量没有影响。$L = ${qty(cm, "cm")} = ${qty(L, "m")}$，

$$T = 2\\pi\\sqrt{\\frac{L}{g}} = 2\\pi\\sqrt{\\frac{${show(L)}}{${show(g)}}} \\approx ${qty(T, "s")}.$$

**检验。** $1\\ \\mathrm{m}$ 长的单摆周期约 $2\\ \\mathrm{s}$；这个单摆${L.cmp(Q.of(1)) < 0 ? "更短，所以周期更短" : L.cmp(Q.of(1)) > 0 ? "更长，所以周期更长" : "正好这么长"}。✓`,
      ),
    });
  },
};

const pendulumLength: KnowledgePointDef = {
  id: "length-of-a-pendulum-for-a-period",
  title: t("The length for a given period", "给定周期所需的摆长"),
  explanation: t(
    `Squaring $T = 2\\pi\\sqrt{\\frac{L}{g}}$ and rearranging gives the length that swings with a chosen period:

$$L = \\frac{gT^{2}}{4\\pi^{2}}.$$

A clock pendulum that ticks once a second, swinging each way in $1\\ \\mathrm{s}$, has $T = 2\\ \\mathrm{s}$ and so $L = \\frac{9.8 \\times 4}{4\\pi^{2}} \\approx 0.99\\ \\mathrm{m}$.

> **Watch out.** Square the period, and divide by $4\\pi^{2}$, not $2\\pi$.`,
    `把 $T = 2\\pi\\sqrt{\\frac{L}{g}}$ 两边平方再变形，可以求出以给定周期摆动所需的摆长：

$$L = \\frac{gT^{2}}{4\\pi^{2}}.$$

每秒滴答一次的摆钟，单程摆动 $1\\ \\mathrm{s}$，$T = 2\\ \\mathrm{s}$，所以 $L = \\frac{9.8 \\times 4}{4\\pi^{2}} \\approx 0.99\\ \\mathrm{m}$。

> **注意。** 周期要平方，要除以 $4\\pi^{2}$，而不是 $2\\pi$。`,
  ),
  generate(rng) {
    const T = Q.parse(rng.cycle(["1", "1.5", "2", "2.5", "3", "0.8", "1.2", "0.5", "1.8", "2.2", "0.6", "1.4"]));
    const L = decimal((g.toNumber() * T.toNumber() ** 2) / (4 * Math.PI ** 2));
    return quantityProblem({
      prompt: t(
        `How long must a simple pendulum be to have a period of $${qty(T, "s")}$? Take $g = ${qty(g, "m/s^2")}$.`,
        `单摆的周期要为 $${qty(T, "s")}$，摆长应为多少？取 $g = ${qty(g, "m/s^2")}$。`,
      ),
      answer: L,
      unit: "m",
      mistakes: [
        {
          value: decimal((g.toNumber() * T.toNumber()) / (4 * Math.PI ** 2)),
          why: t("Square the period: $L = \\frac{gT^{2}}{4\\pi^{2}}$.", "周期要平方：$L = \\frac{gT^{2}}{4\\pi^{2}}$。"),
        },
        {
          value: decimal((g.toNumber() * T.toNumber() ** 2) / twoPi),
          why: t("Squaring $2\\pi$ gives $4\\pi^{2}$.", "$2\\pi$ 平方后是 $4\\pi^{2}$。"),
        },
      ],
      solution: t(
        `From $T = 2\\pi\\sqrt{\\frac{L}{g}}$, squaring gives $T^{2} = 4\\pi^{2}\\frac{L}{g}$, so

$$L = \\frac{gT^{2}}{4\\pi^{2}} = \\frac{${show(g)} \\times ${show(T)}^{2}}{4\\pi^{2}} \\approx ${qty(L, "m")}.$$

**Check.** $2\\pi\\sqrt{\\frac{${show(L)}}{${show(g)}}} \\approx ${show(decimal(twoPi * Math.sqrt(L.toNumber() / g.toNumber())))}\\ \\mathrm{s}$. ✓`,
        `由 $T = 2\\pi\\sqrt{\\frac{L}{g}}$，平方得 $T^{2} = 4\\pi^{2}\\frac{L}{g}$，所以

$$L = \\frac{gT^{2}}{4\\pi^{2}} = \\frac{${show(g)} \\times ${show(T)}^{2}}{4\\pi^{2}} \\approx ${qty(L, "m")}.$$

**检验。** $2\\pi\\sqrt{\\frac{${show(L)}}{${show(g)}}} \\approx ${show(decimal(twoPi * Math.sqrt(L.toNumber() / g.toNumber())))}\\ \\mathrm{s}$。✓`,
      ),
    });
  },
};

const gFromPendulum: KnowledgePointDef = {
  id: "measuring-g-with-a-pendulum",
  title: t("Measuring g with a pendulum", "用单摆测重力加速度"),
  explanation: t(
    `Timing a pendulum of known length measures $g$:

$$g = \\frac{4\\pi^{2}L}{T^{2}}.$$

To reduce the error of starting and stopping the stopwatch, time many swings, say $20$, and divide: $T = \\frac{t}{20}$. A pendulum $0.8\\ \\mathrm{m}$ long that makes $20$ oscillations in $35.9\\ \\mathrm{s}$ has $T = 1.795\\ \\mathrm{s}$ and $g \\approx 9.80\\ \\mathrm{m/s^2}$.

> **Watch out.** Divide the total time by the number of oscillations **before** squaring.`,
    `测出已知摆长的单摆的周期，就能测得 $g$：

$$g = \\frac{4\\pi^{2}L}{T^{2}}.$$

为减小启动和停止秒表带来的误差，要测多次全振动的时间，比如 $20$ 次，再相除：$T = \\frac{t}{20}$。$0.8\\ \\mathrm{m}$ 长的单摆 $20$ 次全振动用时 $35.9\\ \\mathrm{s}$，$T = 1.795\\ \\mathrm{s}$，$g \\approx 9.80\\ \\mathrm{m/s^2}$。

> **注意。** 先用总时间除以全振动次数，**再**平方。`,
  ),
  generate(rng) {
    const L = Q.parse(rng.cycle(["0.5", "0.6", "0.8", "1", "1.2", "0.4"]));
    const n = Q.of(rng.pick([10, 20, 30]));
    const gTrue = rng.pick([9.78, 9.8, 9.81, 9.79, 9.83]);
    const total = decimal(Math.round(n.toNumber() * twoPi * Math.sqrt(L.toNumber() / gTrue) * 10) / 10);
    const T = total.div(n);
    const gm = decimal((4 * Math.PI ** 2 * L.toNumber()) / T.toNumber() ** 2);
    return quantityProblem({
      prompt: t(
        `A pendulum $${qty(L, "m")}$ long makes $${show(n)}$ complete oscillations in $${qty(total, "s")}$. What value of $g$ does this give?`,
        `长 $${qty(L, "m")}$ 的单摆在 $${qty(total, "s")}$ 内完成 $${show(n)}$ 次全振动。由此测得的 $g$ 是多少？`,
      ),
      answer: gm,
      unit: "m/s^2",
      tolerance: "0.005",
      mistakes: [
        {
          value: decimal((4 * Math.PI ** 2 * L.toNumber()) / total.toNumber() ** 2),
          why: t("Divide the total time by the number of oscillations to find the period first.", "先用总时间除以全振动次数，求出周期。"),
        },
        {
          value: decimal((4 * Math.PI ** 2 * L.toNumber()) / T.toNumber()),
          why: t("Square the period: $g = \\frac{4\\pi^{2}L}{T^{2}}$.", "周期要平方：$g = \\frac{4\\pi^{2}L}{T^{2}}$。"),
        },
      ],
      solution: t(
        `The period is $T = \\frac{${show(total)}}{${show(n)}} ${approx(T)} ${qty(T, "s")}$. Then

$$g = \\frac{4\\pi^{2}L}{T^{2}} = \\frac{4\\pi^{2} \\times ${show(L)}}{${show(T)}^{2}} \\approx ${qty(gm, "m/s^2")}.$$

**Check.** The result is close to the accepted $9.8\\ \\mathrm{m/s^2}$. ✓`,
        `周期 $T = \\frac{${show(total)}}{${show(n)}} ${approx(T)} ${qty(T, "s")}$。于是

$$g = \\frac{4\\pi^{2}L}{T^{2}} = \\frac{4\\pi^{2} \\times ${show(L)}}{${show(T)}^{2}} \\approx ${qty(gm, "m/s^2")}.$$

**检验。** 结果接近公认值 $9.8\\ \\mathrm{m/s^2}$。✓`,
      ),
    });
  },
};

/** simplePendulum teaches the period of a simple pendulum and measuring g with it. */
export const simplePendulum: TopicDef = {
  id: "simple-pendulum",
  title: t("The Simple Pendulum", "单摆"),
  summary: t(
    "Find the period of a simple pendulum, the length for a given period, and g from a timed pendulum.",
    "求单摆的周期、给定周期所需的摆长，以及由单摆的振动时间测重力加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["simple-harmonic-motion"],
  encompasses: [],
  intro: t(
    `Galileo, watching a lamp swing in the cathedral of Pisa, noticed that each swing took the same time however wide it was. For small swings a pendulum moves in simple harmonic motion, with a period set only by its length and by $g$:

$$T = 2\\pi\\sqrt{\\frac{L}{g}}.$$

The bob's mass does not appear: a heavy bob is pulled harder but is also harder to accelerate. For three centuries pendulums were the best clocks there were, and timing one is still the simplest way to measure $g$.

In this lesson we find periods and lengths of pendulums, and measure $g$ from a timed pendulum.`,
    `伽利略在比萨大教堂看着吊灯摆动，发现不论摆幅大小，每次摆动的时间都相同。摆角小时，单摆做简谐运动，周期只由摆长和 $g$ 决定：

$$T = 2\\pi\\sqrt{\\frac{L}{g}}.$$

摆球的质量不出现：重的摆球受的拉力大，但也更难加速。三百年来，摆钟一直是最好的钟；测单摆的周期至今仍是测 $g$ 最简单的方法。

这节课求单摆的周期和摆长，并由单摆的振动时间测 $g$。`,
  ),
  knowledgePoints: [pendulumPeriod, pendulumLength, gFromPendulum],
};

// ---------------------------------------------------------------- energy in SHM

const maxSpeed: KnowledgePointDef = {
  id: "maximum-speed-in-shm",
  title: t("The greatest speed", "最大速度"),
  explanation: t(
    `An oscillator passes the centre at its greatest speed,

$$v_{\\max} = \\omega A,$$

where $A$ is the amplitude. For a mass on a spring, $\\omega = \\sqrt{\\frac{k}{m}}$. A $0.5\\ \\mathrm{kg}$ mass on a spring with $k = 50\\ \\mathrm{N/m}$ has $\\omega = 10\\ \\mathrm{rad/s}$; with amplitude $4\\ \\mathrm{cm}$ it reaches $10 \\times 0.04 = 0.4\\ \\mathrm{m/s}$.

> **Watch out.** $v_{\\max} = \\omega A$, not $\\omega^{2}A$, which is the greatest acceleration.`,
    `振子经过平衡位置时速度最大，

$$v_{\\max} = \\omega A,$$

$A$ 是振幅。对弹簧振子，$\\omega = \\sqrt{\\frac{k}{m}}$。$0.5\\ \\mathrm{kg}$ 的物体挂在 $k = 50\\ \\mathrm{N/m}$ 的弹簧上，$\\omega = 10\\ \\mathrm{rad/s}$；振幅 $4\\ \\mathrm{cm}$ 时，最大速度为 $10 \\times 0.04 = 0.4\\ \\mathrm{m/s}$。

> **注意。** $v_{\\max} = \\omega A$，而不是 $\\omega^{2}A$（那是最大加速度）。`,
  ),
  generate(rng) {
    const pairs = [
      ["0.5", "50"],
      ["0.2", "20"],
      ["0.1", "40"],
      ["2", "50"],
      ["0.25", "100"],
      ["0.4", "10"],
      ["1", "16"],
    ] as const;
    const [ms, ks] = rng.cycle(pairs);
    const m = Q.parse(ms);
    const k = Q.parse(ks);
    const cm = Q.of(rng.pick([2, 3, 4, 5, 6, 8]));
    const A = cm.div(Q.of(100));
    const w = decimal(Math.sqrt(k.toNumber() / m.toNumber()));
    const v = decimal(w.toNumber() * A.toNumber());
    return quantityProblem({
      prompt: t(
        `A mass of $${qty(m, "kg")}$ on a spring of spring constant $${qty(k, "N/m")}$ oscillates with an amplitude of $${qty(cm, "cm")}$. What is its greatest speed?`,
        `$${qty(m, "kg")}$ 的物体挂在劲度系数为 $${qty(k, "N/m")}$ 的弹簧上，以 $${qty(cm, "cm")}$ 的振幅振动。它的最大速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: k.div(m).mul(A),
          why: t(
            "This is $\\omega^{2}A$, the greatest acceleration; the greatest speed is $\\omega A$.",
            "这是最大加速度 $\\omega^{2}A$；最大速度是 $\\omega A$。",
          ),
        },
        { value: decimal(w.toNumber() * cm.toNumber()), why: t("Give the amplitude in metres.", "振幅要用米作单位。") },
      ],
      solution: t(
        `The angular frequency is $\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{${show(k)}}{${show(m)}}} ${approx(w)} ${qty(w, "rad/s")}$, and $A = ${qty(A, "m")}$. The speed is greatest at the centre:

$$v_{\\max} = \\omega A = ${show(w)} \\times ${show(A)} \\approx ${qty(v, "m/s")}.$$

**Check.** By energy, $\\frac{1}{2}mv_{\\max}^{2} = \\frac{1}{2}kA^{2}$ gives $v_{\\max} = A\\sqrt{\\frac{k}{m}}$, the same. ✓`,
        `角频率 $\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{${show(k)}}{${show(m)}}} ${approx(w)} ${qty(w, "rad/s")}$，$A = ${qty(A, "m")}$。速度在平衡位置最大：

$$v_{\\max} = \\omega A = ${show(w)} \\times ${show(A)} \\approx ${qty(v, "m/s")}.$$

**检验。** 由能量，$\\frac{1}{2}mv_{\\max}^{2} = \\frac{1}{2}kA^{2}$，得 $v_{\\max} = A\\sqrt{\\frac{k}{m}}$，结果相同。✓`,
      ),
    });
  },
};

const totalEnergy: KnowledgePointDef = {
  id: "total-energy-of-an-oscillator",
  title: t("The total energy of an oscillator", "振子的总能量"),
  explanation: t(
    `Without friction, the energy of a mass on a spring passes back and forth between kinetic energy and elastic potential energy, and the total stays the same. At the ends it is all potential, so

$$E = \\frac{1}{2}kA^{2}.$$

At the centre it is all kinetic, $\\frac{1}{2}mv_{\\max}^{2}$. Doubling the amplitude makes the energy four times as large.

> **Watch out.** Use the **amplitude** in metres, and square it.`,
    `没有摩擦时，弹簧振子的能量在动能和弹性势能之间来回转化，总能量不变。在两端全部是势能，所以

$$E = \\frac{1}{2}kA^{2}.$$

在平衡位置全部是动能 $\\frac{1}{2}mv_{\\max}^{2}$。振幅加倍，能量变为四倍。

> **注意。** 用以米为单位的**振幅**，并且要平方。`,
  ),
  generate(rng) {
    const k = Q.of(rng.cycle([20, 40, 50, 80, 100, 200, 250]));
    const cm = Q.of(rng.pick([2, 3, 4, 5, 6, 10]));
    const A = cm.div(Q.of(100));
    const E = half.mul(k).mul(A.pow(2));
    return quantityProblem({
      prompt: t(
        `A mass on a spring of spring constant $${qty(k, "N/m")}$ oscillates with an amplitude of $${qty(cm, "cm")}$. What is the total energy of the oscillation?`,
        `劲度系数为 $${qty(k, "N/m")}$ 的弹簧振子以 $${qty(cm, "cm")}$ 的振幅振动。振动的总能量是多少？`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        { value: k.mul(A.pow(2)), why: t("Keep the half: $E = \\frac{1}{2}kA^{2}$.", "不要丢掉二分之一：$E = \\frac{1}{2}kA^{2}$。") },
        { value: half.mul(k).mul(A), why: t("Square the amplitude.", "振幅要平方。") },
        { value: half.mul(k).mul(cm.pow(2)), why: t("Give the amplitude in metres.", "振幅要用米作单位。") },
      ],
      solution: t(
        `At the ends of the oscillation the mass stops for an instant and all the energy is stored in the spring, with $A = ${qty(cm, "cm")} = ${qty(A, "m")}$:

$$E = \\frac{1}{2}kA^{2} = \\frac{1}{2} \\times ${show(k)} \\times ${show(A)}^{2} ${approx(E)} ${qty(E, "J")}.$$

**Check.** The units: $\\mathrm{N/m} \\times \\mathrm{m^{2}} = \\mathrm{N\\,m} = \\mathrm{J}$. ✓`,
        `在振动的两端物体瞬时停下，能量全部储存在弹簧中，$A = ${qty(cm, "cm")} = ${qty(A, "m")}$：

$$E = \\frac{1}{2}kA^{2} = \\frac{1}{2} \\times ${show(k)} \\times ${show(A)}^{2} ${approx(E)} ${qty(E, "J")}.$$

**检验。** 单位：$\\mathrm{N/m} \\times \\mathrm{m^{2}} = \\mathrm{N\\,m} = \\mathrm{J}$。✓`,
      ),
    });
  },
};

const speedAtX: KnowledgePointDef = {
  id: "speed-at-a-displacement",
  title: t("The speed at a given displacement", "某一位移处的速度"),
  explanation: t(
    `At displacement $x$ part of the energy is potential, $\\frac{1}{2}kx^{2}$, and the rest kinetic. From $\\frac{1}{2}mv^{2} + \\frac{1}{2}kx^{2} = \\frac{1}{2}kA^{2}$ and $\\omega^{2} = \\frac{k}{m}$,

$$v = \\omega\\sqrt{A^{2} - x^{2}}.$$

With $\\omega = 10\\ \\mathrm{rad/s}$, $A = 5\\ \\mathrm{cm}$ and $x = 3\\ \\mathrm{cm}$, $v = 10\\sqrt{0.05^{2} - 0.03^{2}} = 0.4\\ \\mathrm{m/s}$.

> **Watch out.** Subtract the **squares**, $A^{2} - x^{2}$, not $(A - x)^{2}$.`,
    `在位移 $x$ 处，一部分能量是势能 $\\frac{1}{2}kx^{2}$，其余是动能。由 $\\frac{1}{2}mv^{2} + \\frac{1}{2}kx^{2} = \\frac{1}{2}kA^{2}$ 和 $\\omega^{2} = \\frac{k}{m}$，

$$v = \\omega\\sqrt{A^{2} - x^{2}}.$$

$\\omega = 10\\ \\mathrm{rad/s}$，$A = 5\\ \\mathrm{cm}$，$x = 3\\ \\mathrm{cm}$ 时，$v = 10\\sqrt{0.05^{2} - 0.03^{2}} = 0.4\\ \\mathrm{m/s}$。

> **注意。** 是**平方**相减，$A^{2} - x^{2}$，而不是 $(A - x)^{2}$。`,
  ),
  generate(rng) {
    const pairs = [
      [5, 3],
      [5, 4],
      [10, 6],
      [10, 8],
      [4, 2],
      [6, 3],
      [8, 4],
      [13, 5],
    ] as const;
    const [Acm, xcm] = rng.cycle(pairs);
    const w = Q.of(rng.pick([2, 4, 5, 8, 10, 12]));
    const A = Q.of(Acm).div(Q.of(100));
    const x = Q.of(xcm).div(Q.of(100));
    const v = decimal(w.toNumber() * Math.sqrt(A.toNumber() ** 2 - x.toNumber() ** 2));
    return quantityProblem({
      prompt: t(
        `A body oscillates in simple harmonic motion with angular frequency $${qty(w, "rad/s")}$ and amplitude $${qty(Q.of(Acm), "cm")}$. How fast is it moving when it is $${qty(Q.of(xcm), "cm")}$ from the centre?`,
        `物体做简谐运动，角频率为 $${qty(w, "rad/s")}$，振幅为 $${qty(Q.of(Acm), "cm")}$。它离平衡位置 $${qty(Q.of(xcm), "cm")}$ 时速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: w.mul(A.sub(x)),
          why: t(
            "Subtract the squares: $v = \\omega\\sqrt{A^{2} - x^{2}}$, not $\\omega(A - x)$.",
            "要平方后相减：$v = \\omega\\sqrt{A^{2} - x^{2}}$，而不是 $\\omega(A - x)$。",
          ),
        },
        {
          value: w.mul(A),
          why: t(
            "This is the greatest speed, at the centre; away from the centre the body is slower.",
            "这是平衡位置的最大速度；离开平衡位置后速度较小。",
          ),
        },
      ],
      solution: t(
        `With $A = ${qty(A, "m")}$ and $x = ${qty(x, "m")}$, energy conservation gives

$$v = \\omega\\sqrt{A^{2} - x^{2}} = ${show(w)}\\sqrt{${show(A)}^{2} - ${show(x)}^{2}} \\approx ${qty(v, "m/s")}.$$

**Check.** The speed is less than the greatest speed $\\omega A = ${show(w.mul(A))}\\ \\mathrm{m/s}$, as it must be away from the centre. ✓`,
        `$A = ${qty(A, "m")}$，$x = ${qty(x, "m")}$，由能量守恒得

$$v = \\omega\\sqrt{A^{2} - x^{2}} = ${show(w)}\\sqrt{${show(A)}^{2} - ${show(x)}^{2}} \\approx ${qty(v, "m/s")}.$$

**检验。** 速度小于最大速度 $\\omega A = ${show(w.mul(A))}\\ \\mathrm{m/s}$，离开平衡位置后理应如此。✓`,
      ),
    });
  },
};

/** energyInShm teaches the energy of a simple harmonic oscillator. */
export const energyInShm: TopicDef = {
  id: "energy-in-shm",
  title: t("Energy in Simple Harmonic Motion", "简谐运动的能量"),
  summary: t(
    "Find the greatest speed, the total energy and the speed at any displacement of an oscillator.",
    "求振子的最大速度、总能量和任一位移处的速度。",
  ),
  strand: "mechanics",
  prerequisites: ["mass-on-a-spring", "elastic-potential-energy"],
  encompasses: [{ topic: "elastic-potential-energy", weight: 0.2 }],
  intro: t(
    `As a mass on a spring oscillates, its energy changes form twice each swing. At the ends it stops and all the energy is in the stretched or squashed spring; at the centre the spring is at its natural length and all the energy is kinetic. Without friction the total never changes:

$$\\frac{1}{2}mv^{2} + \\frac{1}{2}kx^{2} = \\frac{1}{2}kA^{2}.$$

From this one equation come the greatest speed, $\\omega A$, and the speed at every point in between.

In this lesson we find the energy of an oscillator and its speed at the centre and anywhere else.`,
    `弹簧振子振动时，能量每振动一次两次改变形式。在两端物体停下，能量全部储存在被拉长或压缩的弹簧中；在平衡位置弹簧恢复原长，能量全部是动能。没有摩擦时，总能量不变：

$$\\frac{1}{2}mv^{2} + \\frac{1}{2}kx^{2} = \\frac{1}{2}kA^{2}.$$

由这一个方程可以得出最大速度 $\\omega A$，以及其间每一点的速度。

这节课求振子的能量，以及它在平衡位置和其他位置的速度。`,
  ),
  knowledgePoints: [maxSpeed, totalEnergy, speedAtX],
};

// ---------------------------------------------------------------- displacement-time graphs

const amplitudes = [2, 3, 4, 5, 6] as const;
const periods = ["0.4", "0.8", "1.2", "1.6", "2"] as const;

/** shmGraph draws two cycles of x = A sin(2πt/T), in centimetres against seconds. */
function shmGraph(A: number, T: number, cosine: boolean) {
  const points = Array.from({ length: 81 }, (_, i): [number, number] => {
    const time = (2 * T * i) / 80;
    const phase = (twoPi * time) / T;
    return [time, A * (cosine ? Math.cos(phase) : Math.sin(phase))];
  });
  const yStep = A > 4 ? 2 : 1;
  const yMax = Math.ceil(A / yStep) * yStep + yStep;
  const marks: GraphMark[] = [{ kind: "line", points, accent: true }];
  return {
    svg: graph({ xMax: 2 * T + T / 4, xStep: T / 4, yMin: -yMax, yMax, yStep, xName: "t/s", yName: "x/cm", xLabelEvery: 2 }, marks),
    alt: t(
      `A displacement–time graph of simple harmonic motion: x in centimetres against t in seconds, a ${cosine ? "cosine" : "sine"} curve with amplitude ${A} cm and period ${T} s, showing two full oscillations.`,
      `简谐运动的位移—时间图像：x（厘米）对 t（秒），${cosine ? "余弦" : "正弦"}曲线，振幅 ${A} cm，周期 ${T} s，画出两次全振动。`,
    ),
  };
}

const graphAmplitude: KnowledgePointDef = {
  id: "amplitude-from-a-graph",
  title: t("Reading the amplitude", "读出振幅"),
  explanation: t(
    `The displacement–time graph of SHM is a sine or cosine curve, $x = A\\sin\\omega t$ or $x = A\\cos\\omega t$. The **amplitude** $A$ is the greatest displacement from the centre: the height of a peak above the time axis.

{{figure 0}}

Here the peaks are at $4\\ \\mathrm{cm}$ and the troughs at $-4\\ \\mathrm{cm}$, so $A = 4\\ \\mathrm{cm}$.

> **Watch out.** The amplitude is measured from the centre line to a peak, not from a trough to a peak, which is $2A$.`,
    `简谐运动的位移—时间图像是正弦或余弦曲线，$x = A\\sin\\omega t$ 或 $x = A\\cos\\omega t$。**振幅** $A$ 是离开平衡位置的最大位移：波峰到时间轴的高度。

{{figure 0}}

图中波峰在 $4\\ \\mathrm{cm}$，波谷在 $-4\\ \\mathrm{cm}$，所以 $A = 4\\ \\mathrm{cm}$。

> **注意。** 振幅是从中线量到波峰，而不是从波谷量到波峰（那是 $2A$）。`,
  ),
  figures: [shmGraph(4, 1.6, false)],
  generate(rng) {
    const A = rng.cycle(amplitudes);
    const T = Q.parse(rng.pick(periods));
    const cosine = rng.pick([false, true]);
    const figure = shmGraph(A, T.toNumber(), cosine);
    const problem = quantityProblem({
      prompt: t(
        "The graph shows the displacement $x$ of an oscillating body against time. What is the amplitude of the oscillation?",
        "图像表示振动物体的位移 $x$ 随时间的变化。振动的振幅是多少？",
      ),
      answer: Q.of(A),
      unit: "cm",
      mistakes: [
        {
          value: Q.of(2 * A),
          why: t("Measure from the centre line to a peak, not from a trough to a peak.", "要从中线量到波峰，而不是从波谷量到波峰。"),
        },
        {
          value: T,
          unit: "s",
          why: t(
            "That is the period, read on the time axis; the amplitude is read on the displacement axis.",
            "那是在时间轴上读出的周期；振幅要在位移轴上读。",
          ),
        },
      ],
      solution: t(
        `The curve rises to $x = ${A}\\ \\mathrm{cm}$ and falls to $x = -${A}\\ \\mathrm{cm}$, either side of the centre line $x = 0$. The amplitude is the height of a peak above that line:

$$A = ${qty(Q.of(A), "cm")}.$$

**Check.** From trough to peak is $${2 * A}\\ \\mathrm{cm}$, twice the amplitude. ✓`,
        `曲线最高到 $x = ${A}\\ \\mathrm{cm}$，最低到 $x = -${A}\\ \\mathrm{cm}$，在中线 $x = 0$ 两侧。振幅是波峰到中线的高度：

$$A = ${qty(Q.of(A), "cm")}.$$

**检验。** 从波谷到波峰是 $${2 * A}\\ \\mathrm{cm}$，是振幅的两倍。✓`,
      ),
    });
    return { ...problem, figure };
  },
};

const graphPeriod: KnowledgePointDef = {
  id: "period-from-a-graph",
  title: t("Reading the period", "读出周期"),
  explanation: t(
    `The **period** $T$ is the time for one complete oscillation: on the graph, the time from one peak to the next, or between any two points where the curve repeats itself. The frequency is then $f = \\frac{1}{T}$.

A curve that crosses the axis going up at $t = 0$ crosses it going **down** half a period later, and going up again at $t = T$.

> **Watch out.** Two neighbouring crossings of the time axis are only **half** a period apart.`,
    `**周期** $T$ 是完成一次全振动所用的时间：在图像上，是从一个波峰到下一个波峰的时间，或曲线重复出现的任意两点之间的时间。频率为 $f = \\frac{1}{T}$。

曲线在 $t = 0$ 时向上穿过时间轴，半个周期后向**下**穿过，到 $t = T$ 时再向上穿过。

> **注意。** 曲线相邻两次与时间轴相交，只相隔**半个**周期。`,
  ),
  generate(rng) {
    const T = Q.parse(rng.cycle(periods));
    const A = rng.pick(amplitudes);
    const cosine = rng.pick([false, true]);
    const askFrequency = rng.cycle([false, true, false]);
    const figure = shmGraph(A, T.toNumber(), cosine);
    const f = Q.of(1).div(T);
    const problem = askFrequency
      ? quantityProblem({
          prompt: t(
            "The graph shows the displacement $x$ of an oscillating body against time. What is the frequency of the oscillation?",
            "图像表示振动物体的位移 $x$ 随时间的变化。振动的频率是多少？",
          ),
          answer: f,
          unit: "Hz",
          mistakes: [
            { value: T, unit: "s", why: t("This is the period; the frequency is $\\frac{1}{T}$.", "这是周期；频率是 $\\frac{1}{T}$。") },
            {
              value: Q.of(1).div(T.div(Q.of(2))),
              why: t(
                "Neighbouring crossings of the axis are half a period apart; read a full cycle.",
                "相邻两次与时间轴相交只隔半个周期；要读一个完整的周期。",
              ),
            },
          ],
          solution: t(
            `The curve repeats itself every $${qty(T, "s")}$: from one peak to the next is one full oscillation. So $T = ${qty(T, "s")}$ and

$$f = \\frac{1}{T} = \\frac{1}{${show(T)}} ${approx(f)} ${qty(f, "Hz")}.$$

**Check.** In the $${show(T.mul(Q.of(2)))}\\ \\mathrm{s}$ shown there are two full oscillations, and $${show(f)} \\times ${show(T.mul(Q.of(2)))} ${approx(f.mul(T).mul(Q.of(2)))} 2$. ✓`,
            `曲线每 $${qty(T, "s")}$ 重复一次：从一个波峰到下一个波峰是一次全振动。所以 $T = ${qty(T, "s")}$，

$$f = \\frac{1}{T} = \\frac{1}{${show(T)}} ${approx(f)} ${qty(f, "Hz")}.$$

**检验。** 图中 $${show(T.mul(Q.of(2)))}\\ \\mathrm{s}$ 内有两次全振动，$${show(f)} \\times ${show(T.mul(Q.of(2)))} ${approx(f.mul(T).mul(Q.of(2)))} 2$。✓`,
          ),
        })
      : quantityProblem({
          prompt: t(
            "The graph shows the displacement $x$ of an oscillating body against time. What is the period of the oscillation?",
            "图像表示振动物体的位移 $x$ 随时间的变化。振动的周期是多少？",
          ),
          answer: T,
          unit: "s",
          mistakes: [
            {
              value: T.div(Q.of(2)),
              why: t(
                "Neighbouring crossings of the axis are only half a period apart; read from one peak to the next.",
                "相邻两次与时间轴相交只隔半个周期；要从一个波峰读到下一个波峰。",
              ),
            },
            {
              value: T.mul(Q.of(2)),
              why: t("The graph shows two oscillations; the period is the time for one.", "图中有两次全振动；周期是一次全振动的时间。"),
            },
          ],
          solution: t(
            `One full oscillation runs from a peak to the next peak. Reading the time axis, the peaks are $${qty(T, "s")}$ apart, so

$$T = ${qty(T, "s")}.$$

**Check.** The whole graph, $${show(T.mul(Q.of(2)))}\\ \\mathrm{s}$ long, holds exactly two oscillations. ✓`,
            `一次全振动从一个波峰到下一个波峰。读时间轴，相邻波峰相隔 $${qty(T, "s")}$，所以

$$T = ${qty(T, "s")}.$$

**检验。** 整个图像长 $${show(T.mul(Q.of(2)))}\\ \\mathrm{s}$，正好有两次全振动。✓`,
          ),
        });
    return { ...problem, figure };
  },
};

const graphSpeed: KnowledgePointDef = {
  id: "maximum-speed-from-a-graph",
  title: t("The greatest speed from a graph", "由图像求最大速度"),
  explanation: t(
    `Read the amplitude $A$ and the period $T$ from the graph; then $\\omega = \\frac{2\\pi}{T}$ and

$$v_{\\max} = \\omega A = \\frac{2\\pi A}{T}.$$

On the graph, the speed is the gradient of the curve: steepest where it crosses the time axis, at the centre of the oscillation, and zero at the peaks and troughs.

> **Watch out.** Turn the amplitude into metres, and use $\\omega = \\frac{2\\pi}{T}$, not $\\frac{1}{T}$.`,
    `从图像读出振幅 $A$ 和周期 $T$；于是 $\\omega = \\frac{2\\pi}{T}$，

$$v_{\\max} = \\omega A = \\frac{2\\pi A}{T}.$$

在图像上，速度就是曲线的斜率：在曲线穿过时间轴处（振动的平衡位置）最陡，在波峰和波谷处为零。

> **注意。** 振幅要换算成米，要用 $\\omega = \\frac{2\\pi}{T}$，而不是 $\\frac{1}{T}$。`,
  ),
  generate(rng) {
    const A = rng.cycle(amplitudes);
    const T = Q.parse(rng.pick(periods));
    const cosine = rng.pick([false, true]);
    const figure = shmGraph(A, T.toNumber(), cosine);
    const Am = A / 100;
    const v = decimal((twoPi * Am) / T.toNumber());
    const problem = quantityProblem({
      prompt: t(
        "The graph shows the displacement $x$ of an oscillating body against time. What is the greatest speed of the body, in metres per second?",
        "图像表示振动物体的位移 $x$ 随时间的变化。物体的最大速度是多少米每秒？",
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: decimal(Am / T.toNumber()),
          why: t(
            "Use $\\omega = \\frac{2\\pi}{T}$: $v_{\\max} = \\frac{2\\pi A}{T}$.",
            "要用 $\\omega = \\frac{2\\pi}{T}$：$v_{\\max} = \\frac{2\\pi A}{T}$。",
          ),
        },
        {
          value: decimal((twoPi * A) / T.toNumber()),
          why: t("The graph gives the amplitude in centimetres; turn it into metres.", "图中振幅以厘米为单位；要换算成米。"),
        },
        {
          value: decimal((twoPi * 2 * Am) / T.toNumber()),
          why: t("The amplitude is from the centre line to a peak, not trough to peak.", "振幅从中线量到波峰，而不是从波谷到波峰。"),
        },
      ],
      solution: t(
        `From the graph, the amplitude is $A = ${A}\\ \\mathrm{cm} = ${qty(Q.parse(String(Am)), "m")}$ and the period is $T = ${qty(T, "s")}$. Then $\\omega = \\frac{2\\pi}{T}$ and

$$v_{\\max} = \\frac{2\\pi A}{T} = \\frac{2\\pi \\times ${show(Q.parse(String(Am)))}}{${show(T)}} \\approx ${qty(v, "m/s")}.$$

**Check.** In one period the body travels $4A = ${4 * A}\\ \\mathrm{cm}$, an average speed of $${show(decimal((4 * Am) / T.toNumber()))}\\ \\mathrm{m/s}$; the greatest speed is $\\frac{\\pi}{2}$ times that. ✓`,
        `从图像读出振幅 $A = ${A}\\ \\mathrm{cm} = ${qty(Q.parse(String(Am)), "m")}$，周期 $T = ${qty(T, "s")}$。于是 $\\omega = \\frac{2\\pi}{T}$，

$$v_{\\max} = \\frac{2\\pi A}{T} = \\frac{2\\pi \\times ${show(Q.parse(String(Am)))}}{${show(T)}} \\approx ${qty(v, "m/s")}.$$

**检验。** 一个周期内物体走过 $4A = ${4 * A}\\ \\mathrm{cm}$，平均速率为 $${show(decimal((4 * Am) / T.toNumber()))}\\ \\mathrm{m/s}$；最大速度是它的 $\\frac{\\pi}{2}$ 倍。✓`,
      ),
    });
    return { ...problem, figure };
  },
};

/** displacementTimeGraphsOfShm teaches reading amplitude, period and speed from graphs of SHM. */
export const displacementTimeGraphsOfShm: TopicDef = {
  id: "displacement-time-graphs-of-shm",
  title: t("Graphs of Simple Harmonic Motion", "简谐运动的图像"),
  summary: t(
    "Read the amplitude, the period and the frequency from a displacement–time graph of SHM, and find the greatest speed.",
    "从简谐运动的位移—时间图像读出振幅、周期和频率，并求最大速度。",
  ),
  strand: "mechanics",
  prerequisites: ["simple-harmonic-motion", "position-time-graphs"],
  encompasses: [],
  intro: t(
    `Fix a pen to an oscillating mass and pull a strip of paper steadily past it: the pen draws a wave, the displacement–time graph of the motion. For simple harmonic motion it is a sine or cosine curve,

$$x = A\\sin\\omega t \\quad\\text{or}\\quad x = A\\cos\\omega t.$$

The height of its peaks is the amplitude, the distance between them the period, and the steepness where it crosses the axis the greatest speed. Seismographs and heart monitors draw graphs of this kind.

In this lesson we read amplitudes, periods and frequencies from graphs of SHM, and find the greatest speed from them.`,
    `在振动的物体上装一支笔，让纸带匀速从笔下拉过：笔画出一条波形曲线，就是运动的位移—时间图像。简谐运动的图像是正弦或余弦曲线，

$$x = A\\sin\\omega t \\quad\\text{或}\\quad x = A\\cos\\omega t.$$

波峰的高度是振幅，相邻波峰的距离是周期，曲线穿过时间轴处的陡度是最大速度。地震仪和心电监护仪画的就是这类图像。

这节课从简谐运动的图像读出振幅、周期和频率，并由它们求最大速度。`,
  ),
  knowledgePoints: [graphAmplitude, graphPeriod, graphSpeed],
};

// ---------------------------------------------------------------- damping and resonance

const dampingFacts = [
  {
    prompt: t(
      "A pendulum swinging in air is lightly damped. What happens to its oscillation over time?",
      "在空气中摆动的单摆受到轻微阻尼。它的振动随时间怎样变化？",
    ),
    correct: t("The amplitude slowly decreases while the period stays almost the same.", "振幅逐渐减小，周期几乎不变。"),
    wrong: [
      {
        text: t("The period slowly decreases while the amplitude stays the same.", "周期逐渐减小，振幅不变。"),
        why: t(
          "Damping takes energy away, which shows as a falling amplitude; the period hardly changes.",
          "阻尼带走能量，表现为振幅减小；周期几乎不变。",
        ),
      },
      {
        text: t("The amplitude and the period both stay the same.", "振幅和周期都不变。"),
        why: t("Damping removes energy, so the amplitude must fall.", "阻尼带走能量，振幅一定减小。"),
      },
      {
        text: t("The amplitude grows as the pendulum settles into its motion.", "单摆稳定下来后振幅增大。"),
        why: t("Nothing feeds energy in, so the amplitude cannot grow.", "没有能量输入，振幅不可能增大。"),
      },
    ],
    why: t(
      "Friction and air resistance turn the oscillator's energy into heat, so the amplitude dies away; light damping barely changes the period.",
      "摩擦和空气阻力把振子的能量转化为内能，所以振幅逐渐减小；轻微阻尼几乎不改变周期。",
    ),
  },
  {
    prompt: t(
      "A car's shock absorbers are designed so that after a bump the car returns to its rest position as quickly as possible without oscillating. What is this kind of damping called?",
      "汽车减震器的设计使汽车在颠簸后尽快回到静止位置而不振动。这种阻尼叫什么？",
    ),
    correct: t("Critical damping", "临界阻尼"),
    wrong: [
      {
        text: t("Light damping", "轻微阻尼（欠阻尼）"),
        why: t("With light damping the car would bounce up and down several times.", "轻微阻尼会使汽车上下颠簸好几次。"),
      },
      {
        text: t("Heavy damping", "过阻尼"),
        why: t("Heavy damping also stops oscillation, but the car would creep back slowly.", "过阻尼也不振动，但汽车会很慢地回到原位。"),
      },
      {
        text: t("Resonance", "共振"),
        why: t(
          "Resonance is a large response to a driving force, the opposite of what shock absorbers are for.",
          "共振是对驱动力的强烈响应，与减震器的作用恰恰相反。",
        ),
      },
    ],
    why: t(
      "Critical damping is just enough to stop any oscillation, and returns the system to rest in the shortest time.",
      "临界阻尼恰好足以阻止振动，并使系统在最短时间内回到静止。",
    ),
  },
  {
    prompt: t(
      "An oscillator is so heavily damped that, when displaced and released, it creeps slowly back to its rest position without passing it. What kind of damping is this?",
      "一个振子受到很大的阻尼，偏离后松开，它慢慢地回到静止位置而不越过。这是哪种阻尼？",
    ),
    correct: t("Heavy damping (overdamping)", "过阻尼"),
    wrong: [
      {
        text: t("Critical damping", "临界阻尼"),
        why: t(
          "Critical damping returns the system as fast as possible without oscillating; a slow creep means more damping than that.",
          "临界阻尼使系统以最快速度回到原位而不振动；慢慢爬回说明阻尼比临界阻尼还大。",
        ),
      },
      {
        text: t("Light damping", "轻微阻尼（欠阻尼）"),
        why: t("A lightly damped oscillator overshoots and oscillates.", "轻微阻尼的振子会越过平衡位置并振动。"),
      },
      { text: t("No damping", "无阻尼"), why: t("Without damping it would oscillate forever.", "没有阻尼它会一直振动下去。") },
    ],
    why: t(
      "Damping heavier than critical stops the oscillation but slows the return to rest.",
      "比临界阻尼更大的阻尼阻止了振动，但使回到静止的过程变慢。",
    ),
  },
  {
    prompt: t("Which change makes the resonance peak of a driven oscillator lower and broader?", "哪种改变使受迫振动的共振峰变低、变宽？"),
    correct: t("Increasing the damping", "增大阻尼"),
    wrong: [
      {
        text: t("Decreasing the damping", "减小阻尼"),
        why: t("Less damping makes the peak taller and sharper.", "阻尼越小，共振峰越高越尖。"),
      },
      {
        text: t("Increasing the driving frequency", "提高驱动频率"),
        why: t(
          "Changing the driving frequency moves along the curve; it does not change its shape.",
          "改变驱动频率只是沿曲线移动，不改变曲线的形状。",
        ),
      },
      {
        text: t("Increasing the mass while keeping the damping", "保持阻尼不变而增大质量"),
        why: t(
          "That mainly moves the natural frequency; it is damping that flattens the peak.",
          "这主要改变固有频率；使共振峰变平的是阻尼。",
        ),
      },
    ],
    why: t(
      "Damping takes energy away each cycle, limiting the amplitude at resonance and spreading the response over a wider range of frequencies.",
      "阻尼在每个周期带走能量，限制了共振时的振幅，并使响应分布在更宽的频率范围内。",
    ),
  },
  {
    prompt: t("When an oscillation is damped, what becomes of the energy it loses?", "振动受到阻尼时，它失去的能量变成了什么？"),
    correct: t("It is turned into internal energy (heat) of the oscillator and its surroundings.", "转化为振子和周围环境的内能（热）。"),
    wrong: [
      { text: t("It is destroyed.", "被消灭了。"), why: t("Energy is never destroyed; it changes form.", "能量不会消灭，只会转化形式。") },
      {
        text: t("It is stored as extra potential energy in the spring.", "作为额外的势能储存在弹簧中。"),
        why: t(
          "Stored energy would come back; damped energy is lost to the oscillation for good.",
          "储存的能量还会转化回来；被阻尼带走的能量不再回到振动中。",
        ),
      },
      {
        text: t("It makes the oscillator speed up.", "使振子运动加快。"),
        why: t("Losing energy slows the oscillation down; it cannot speed it up.", "失去能量会使振动减弱，不会使它加快。"),
      },
    ],
    why: t(
      "Friction and drag do work against the motion, turning the oscillator's energy into internal energy, so the amplitude falls.",
      "摩擦和阻力对运动做负功，把振子的能量转化为内能，所以振幅减小。",
    ),
  },
  {
    prompt: t(
      "The same pendulum is set swinging once in air and once with its bob in oil. How do the two oscillations compare?",
      "同一个单摆，一次在空气中摆动，一次把摆球浸在油中摆动。两次振动相比如何？",
    ),
    correct: t("In oil the amplitude dies away much faster.", "在油中振幅衰减得快得多。"),
    wrong: [
      {
        text: t("In oil the amplitude dies away more slowly.", "在油中振幅衰减得更慢。"),
        why: t("Oil resists motion far more than air, so it takes energy away faster.", "油对运动的阻力比空气大得多，带走能量更快。"),
      },
      {
        text: t("Both die away at the same rate.", "两者衰减得一样快。"),
        why: t("The damping force depends on the fluid, and oil gives much more of it.", "阻尼力与流体有关，油产生的阻尼大得多。"),
      },
      {
        text: t("In oil the period becomes much shorter.", "在油中周期变得短得多。"),
        why: t("Damping slows the swing if anything; mainly it reduces the amplitude.", "阻尼即使改变周期也是使它稍长；它主要减小振幅。"),
      },
    ],
    why: t(
      "A thick fluid like oil gives heavy damping, so the energy is lost in a few swings, or the pendulum may not swing at all.",
      "油这样黏稠的液体产生很大的阻尼，能量在几次摆动内就耗尽，甚至根本摆不起来。",
    ),
  },
  {
    prompt: t(
      "The needle of an electrical meter is damped so that it settles on its reading quickly without swinging about it. What damping suits it best?",
      "电表的指针受到阻尼，使它很快停在读数上而不在读数附近摆动。哪种阻尼最合适？",
    ),
    correct: t("Critical damping", "临界阻尼"),
    wrong: [
      {
        text: t("Light damping", "轻微阻尼（欠阻尼）"),
        why: t("The needle would swing back and forth about the reading before settling.", "指针会在读数附近来回摆动后才停下。"),
      },
      {
        text: t("Heavy damping", "过阻尼"),
        why: t("The needle would creep slowly to the reading, taking longer than needed.", "指针会慢慢爬到读数，花的时间比必要的长。"),
      },
      {
        text: t("No damping", "无阻尼"),
        why: t("Without damping the needle would oscillate about the reading for a long time.", "没有阻尼，指针会在读数附近长时间振动。"),
      },
    ],
    why: t(
      "Critical damping brings the needle to rest at its reading in the shortest time without overshooting.",
      "临界阻尼使指针在最短时间内停在读数上，而不越过。",
    ),
  },
  {
    prompt: t(
      "A lightly damped mass on a spring is set oscillating. How does its period change as the oscillation dies away?",
      "轻微阻尼的弹簧振子开始振动。振动逐渐衰减时，它的周期怎样变化？",
    ),
    correct: t("It stays almost the same.", "几乎不变。"),
    wrong: [
      {
        text: t("It gets steadily shorter.", "逐渐变短。"),
        why: t(
          "The period of SHM does not depend on the amplitude, and light damping barely changes it.",
          "简谐运动的周期与振幅无关，轻微阻尼几乎不改变它。",
        ),
      },
      {
        text: t("It gets steadily longer.", "逐渐变长。"),
        why: t(
          "The period of SHM does not depend on the amplitude, and light damping barely changes it.",
          "简谐运动的周期与振幅无关，轻微阻尼几乎不改变它。",
        ),
      },
      {
        text: t("It falls to zero with the amplitude.", "随振幅一起减小到零。"),
        why: t(
          "The period is the time for one oscillation; it does not shrink with the amplitude.",
          "周期是一次全振动的时间，不会随振幅减小。",
        ),
      },
    ],
    why: t(
      "The period of simple harmonic motion is independent of the amplitude, so as light damping shrinks the amplitude the period stays almost the same.",
      "简谐运动的周期与振幅无关，所以轻微阻尼使振幅减小时，周期几乎不变。",
    ),
  },
  {
    prompt: t(
      "A tuning fork is struck and left to ring. Why does its sound gradually fade?",
      "音叉被敲响后任其振动。它的声音为什么逐渐减弱？",
    ),
    correct: t(
      "Its vibration is damped: energy is carried away as sound and lost to friction.",
      "它的振动受到阻尼：能量以声音的形式传走，并因摩擦而损失。",
    ),
    wrong: [
      {
        text: t("Its natural frequency gradually falls to zero.", "它的固有频率逐渐降到零。"),
        why: t("The pitch, set by the natural frequency, stays the same as it fades.", "由固有频率决定的音调在减弱时保持不变。"),
      },
      {
        text: t("It is in resonance with the air.", "它与空气发生共振。"),
        why: t("Resonance would build the vibration up, not let it fade.", "共振会使振动增强，而不是减弱。"),
      },
      {
        text: t("Its period grows longer and longer.", "它的周期越来越长。"),
        why: t("The pitch, and so the period, stays the same as the sound fades.", "声音减弱时音调不变，周期也不变。"),
      },
    ],
    why: t(
      "Every vibration loses some energy each cycle to the air and to internal friction, so the amplitude, and the loudness, die away.",
      "每次振动都有一部分能量传给空气或因内部摩擦损失，所以振幅和响度逐渐减小。",
    ),
  },
  {
    prompt: t(
      "A child on a swing stops pumping and is left to swing freely. What happens to the swing?",
      "秋千上的孩子不再用力，任秋千自由摆动。秋千会怎样？",
    ),
    correct: t("Its swings get gradually smaller, at nearly the same rate of swinging.", "摆幅逐渐变小，摆动的快慢几乎不变。"),
    wrong: [
      {
        text: t("It keeps swinging just as high for ever.", "永远保持同样的高度摆下去。"),
        why: t("Friction and air resistance take energy away, so the swings shrink.", "摩擦和空气阻力带走能量，摆幅会减小。"),
      },
      {
        text: t("It swings faster and faster as the swings get smaller.", "摆幅越小，摆得越快。"),
        why: t("The time of a swing hardly depends on how high it goes.", "摆动一次的时间几乎与摆多高无关。"),
      },
      {
        text: t("It stops at once.", "立刻停下。"),
        why: t("The damping on a swing is light, so it takes many swings to die away.", "秋千受到的阻尼很小，要摆很多次才停下。"),
      },
    ],
    why: t(
      "The swing is lightly damped: its amplitude falls a little with each swing while its period stays nearly the same.",
      "秋千受到轻微阻尼：每摆一次振幅减小一点，而周期几乎不变。",
    ),
  },
] as const;

const effectsOfDamping: KnowledgePointDef = {
  id: "effects-of-damping",
  title: t("Damping", "阻尼"),
  explanation: t(
    `Real oscillations die away: friction and air resistance take energy away each cycle. This is **damping**.

- **Light damping**: the amplitude falls gradually; the period hardly changes.
- **Critical damping**: just enough to stop the oscillation; the system returns to rest in the shortest time without overshooting, as a car's suspension should.
- **Heavy damping**: the system creeps back to rest slowly, without oscillating.

> **Watch out.** Damping reduces the **amplitude**, not the period: a lightly damped pendulum keeps nearly the same time as it dies away.`,
    `实际的振动会逐渐停止：摩擦和空气阻力在每个周期带走能量。这就是**阻尼**。

- **轻微阻尼**（欠阻尼）：振幅逐渐减小，周期几乎不变。
- **临界阻尼**：恰好足以阻止振动，系统在最短时间内回到静止而不越过平衡位置，汽车悬架就应当如此。
- **过阻尼**：系统慢慢地回到静止，不振动。

> **注意。** 阻尼减小的是**振幅**，而不是周期：轻微阻尼的单摆在振动衰减时几乎保持同样的节拍。`,
  ),
  generate(rng) {
    const fact = rng.cycle(dampingFacts);
    return choiceProblem(rng, {
      prompt: fact.prompt,
      correct: fact.correct,
      wrong: [...fact.wrong],
      solution: t(
        `${fact.why.en}

**Check.** Damping only ever removes energy: it can slow or stop an oscillation, never make it grow. ✓`,
        `${fact.why["zh-CN"]}

**检验。** 阻尼只会带走能量：它能使振动减弱或停止，但绝不会使振动增强。✓`,
      ),
    });
  },
};

const oscillators = [
  { en: "a mass on a spring", zh: "弹簧振子", f0: ["2", "2.5", "4", "5"] },
  { en: "a child's swing", zh: "秋千", f0: ["0.4", "0.5", "0.6"] },
  { en: "a footbridge", zh: "人行桥", f0: ["1.5", "2", "3"] },
  { en: "a car's suspension", zh: "汽车悬架", f0: ["1.2", "1.5", "1.8"] },
  { en: "a wine glass", zh: "酒杯", f0: ["800", "900", "1000"] },
] as const;

const resonance: KnowledgePointDef = {
  id: "resonance",
  title: t("Resonance", "共振"),
  explanation: t(
    `An oscillator left alone swings at its **natural frequency** $f_0$. Driven by a periodic force of frequency $f$, it settles into **forced oscillations** at the driving frequency. The amplitude is greatest when the driving frequency equals the natural frequency,

$$f = f_0:$$

this is **resonance**. Each push then comes at just the right moment to add energy, as when a swing is pushed in time with its motion.

> **Watch out.** Resonance happens at the natural frequency itself, not at twice or half of it. Driving faster or slower gives a smaller amplitude.`,
    `不受外力的振子以它的**固有频率** $f_0$ 振动。在频率为 $f$ 的周期性驱动力作用下，它最终以驱动频率做**受迫振动**。驱动频率等于固有频率时，振幅最大，

$$f = f_0:$$

这就是**共振**。这时每次推动都恰好在适当的时刻输入能量，就像合着节拍推秋千一样。

> **注意。** 共振发生在固有频率本身，而不是它的两倍或一半。驱动得更快或更慢，振幅都会变小。`,
  ),
  generate(rng) {
    const o = rng.cycle(oscillators);
    const f0 = Q.parse(rng.pick<string>(o.f0));
    const options = [f0.div(Q.of(2)), f0.mul(Q.of(2)), f0.mul(Q.of(4))];
    return choiceProblem(rng, {
      prompt: t(
        `The natural frequency of ${o.en} is $${qty(f0, "Hz")}$. It is driven by periodic forces of the same size but different frequencies. At which driving frequency is the amplitude of its oscillation greatest?`,
        `${o.zh}的固有频率为 $${qty(f0, "Hz")}$。用大小相同、频率不同的周期性驱动力驱动它。驱动频率为多少时，它的振幅最大？`,
      ),
      correct: t(`$${qty(f0, "Hz")}$`, `$${qty(f0, "Hz")}$`),
      wrong: options.map((f) => ({
        text: t(`$${qty(f, "Hz")}$`, `$${qty(f, "Hz")}$`),
        why: t(
          "Away from the natural frequency the pushes fall out of step with the motion, and the amplitude is smaller.",
          "偏离固有频率时，推动与运动不合拍，振幅较小。",
        ),
      })),
      solution: t(
        `The amplitude of forced oscillations is greatest at resonance, when the driving frequency equals the natural frequency: $f = f_0 = ${qty(f0, "Hz")}$.

**Check.** Each push then arrives once a cycle at the same point of the motion, adding energy every time. ✓`,
        `受迫振动的振幅在共振时最大，即驱动频率等于固有频率：$f = f_0 = ${qty(f0, "Hz")}$。

**检验。** 这时每个周期的推动都在运动的同一时刻到来，每次都输入能量。✓`,
      ),
    });
  },
};

const kinds = {
  free: t("Free oscillation", "自由振动"),
  damped: t("Damping", "阻尼"),
  resonance: t("Resonance", "共振"),
  none: t("Not an oscillation at all", "根本不是振动"),
} as const;

const examples = [
  {
    en: "A singer breaks a wine glass by holding a note at its natural frequency.",
    zh: "歌手持续唱出酒杯固有频率的音，把酒杯震碎。",
    kind: "resonance",
  },
  {
    en: "A footbridge sways more and more as crowds walk across in step with its natural frequency.",
    zh: "人群以人行桥固有频率的步伐齐步走过，桥摆动得越来越厉害。",
    kind: "resonance",
  },
  {
    en: "A microwave oven heats food because the microwaves drive water molecules at a frequency they absorb strongly.",
    zh: "微波炉加热食物，是因为微波以水分子强烈吸收的频率驱动它们。",
    kind: "resonance",
  },
  {
    en: "A radio is tuned so that its circuit responds strongly to one station's frequency.",
    zh: "调谐收音机，使电路对某一电台的频率产生强烈响应。",
    kind: "resonance",
  },
  {
    en: "A car's shock absorbers stop it bouncing after it goes over a bump.",
    zh: "汽车开过颠簸后，减震器使它不再上下颠簸。",
    kind: "damped",
  },
  {
    en: "A door closer makes a door shut slowly without slamming or swinging back.",
    zh: "闭门器使门慢慢关上，不会猛关或弹回。",
    kind: "damped",
  },
  {
    en: "A pendulum's swings get smaller and smaller because of air resistance.",
    zh: "由于空气阻力，单摆的摆幅越来越小。",
    kind: "damped",
  },
  {
    en: "Tall buildings carry large swinging masses that soak up the energy of their sway in the wind.",
    zh: "高楼装有巨大的摆动质量块，吸收大楼在风中摇摆的能量。",
    kind: "damped",
  },
  { en: "A guitar string, plucked once, vibrates at its own frequency.", zh: "吉他弦拨一下后，以自己的频率振动。", kind: "free" },
  { en: "A tuning fork, struck once, rings at its own frequency.", zh: "音叉敲一下后，以自己的频率发声。", kind: "free" },
  {
    en: "A child on a swing is pulled back once and let go, and swings on its own.",
    zh: "把秋千上的孩子拉起来松手一次，秋千自己摆动。",
    kind: "free",
  },
  { en: "A ball rolls down a slope and comes to rest at the bottom.", zh: "球沿斜面滚下，停在底部。", kind: "none" },
] as const;

const classify: KnowledgePointDef = {
  id: "examples-of-damping-and-resonance",
  title: t("Damping and resonance around us", "生活中的阻尼和共振"),
  explanation: t(
    `Oscillations of everyday things fall into a few kinds:

- **free oscillation**: displaced once and released, a body oscillates at its own natural frequency;
- **damping**: friction or a damper takes energy away, so oscillations die away, sometimes by design;
- **resonance**: a periodic driving force at the natural frequency builds up a large amplitude, which can be useful (tuning a radio, a microwave oven) or destructive (a collapsing bridge, a shattered glass).

> **Watch out.** Resonance needs a **driving force** repeated at the natural frequency; a body set going once and left alone is in free oscillation.`,
    `日常事物的振动可以分为几类：

- **自由振动**：偏离一次后松开，物体以自己的固有频率振动；
- **阻尼**：摩擦或阻尼器带走能量，振动逐渐消失，有时是有意设计的；
- **共振**：以固有频率重复作用的驱动力使振幅变得很大，可能有用（调谐收音机、微波炉），也可能有害（桥梁倒塌、玻璃震碎）。

> **注意。** 共振需要以固有频率重复作用的**驱动力**；只被推动一次然后不再受力的物体做的是自由振动。`,
  ),
  generate(rng) {
    const e = rng.cycle(examples);
    const all = ["free", "damped", "resonance", "none"] as const;
    const reasons = {
      free: t("A free oscillation is set going once and left alone, with nothing driving it.", "自由振动只被推动一次然后不受驱动。"),
      damped: t("Damping takes energy away so that the oscillation dies down or never starts.", "阻尼带走能量，使振动减弱或根本不出现。"),
      resonance: t("Resonance needs a periodic driving force at the natural frequency.", "共振需要以固有频率重复作用的驱动力。"),
      none: t("Something here does oscillate.", "这里确实有东西在振动。"),
    } as const;
    return choiceProblem(rng, {
      prompt: t(`Which best describes this example? ${e.en}`, `下面的例子最符合哪一种？${e.zh}`),
      correct: kinds[e.kind],
      wrong: all.filter((k) => k !== e.kind).map((k) => ({ text: kinds[k], why: reasons[k] })),
      solution: t(
        `${reasons[e.kind].en.replace("Something here does oscillate.", "Nothing here goes back and forth about a fixed position, so there is no oscillation at all.")}

**Check.** Ask whether something drives it repeatedly (resonance), whether energy is being taken away (damping), or whether it was set going once and left alone (free oscillation). ✓`,
        `${reasons[e.kind]["zh-CN"].replace("这里确实有东西在振动。", "这里没有任何东西在固定位置附近来回运动，所以根本不是振动。")}

**检验。** 看它是否受到重复的驱动（共振），是否在被带走能量（阻尼），还是只被推动一次然后不受力（自由振动）。✓`,
      ),
    });
  },
};

/** dampingAndResonance teaches damped and forced oscillations and resonance. */
export const dampingAndResonance: TopicDef = {
  id: "damping-and-resonance",
  title: t("Damping and Resonance", "阻尼和共振"),
  summary: t(
    "Tell light, critical and heavy damping apart, find the driving frequency of resonance, and recognise both in everyday examples.",
    "区分轻微阻尼、临界阻尼和过阻尼，求共振的驱动频率，并在日常例子中识别阻尼和共振。",
  ),
  strand: "mechanics",
  prerequisites: ["energy-in-shm"],
  encompasses: [],
  intro: t(
    `No real swing goes on for ever: friction and air resistance take its energy away and the swings die down. This is **damping**, and engineers design it in, to stop cars bouncing and doors slamming.

Push a swing in time with its motion, though, and each push adds energy: the swings grow larger and larger. Driving an oscillator at its own natural frequency is **resonance**. It lets a radio pick out one station and a microwave oven heat water, and it has brought down bridges.

In this lesson we compare kinds of damping, find the frequency of resonance, and recognise both in the world around us.`,
    `真实的秋千不会永远摆下去：摩擦和空气阻力带走它的能量，摆动逐渐减弱。这就是**阻尼**；工程师有意设计阻尼，让汽车不颠簸、门不猛关。

但如果合着秋千的节拍推它，每次推动都输入能量，摆动就越来越大。以振子自己的固有频率驱动它，就是**共振**。共振使收音机能选出一个电台、微波炉能加热水，也曾使桥梁倒塌。

这节课比较不同的阻尼，求共振的频率，并在身边的世界里识别阻尼和共振。`,
  ),
  knowledgePoints: [effectsOfDamping, resonance, classify],
};
