import type { KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, decimal, paren, qty, quantityProblem, show } from "@ga/subject-physics";

const half = Q.of(1, 2);

const vehicles = [
  { en: "A car", zh: "一辆汽车" },
  { en: "A train", zh: "一列火车" },
  { en: "A bus", zh: "一辆公共汽车" },
  { en: "A motorboat", zh: "一艘汽艇" },
] as const;

const fromAverage: KnowledgePointDef = {
  id: "displacement-from-average-velocity",
  title: t("Displacement from the initial and final velocities", "由初、末速度求位移"),
  explanation: t(
    `With a steady acceleration, the velocity changes evenly, so its average is halfway between the initial and the final velocity. The displacement is that average times the time:

$$x = \\frac{v_0 + v}{2}\\,t.$$

A car that speeds up steadily from $10\\ \\mathrm{m/s}$ to $20\\ \\mathrm{m/s}$ in $6\\ \\mathrm{s}$ covers $\\dfrac{10 + 20}{2} \\times 6 = 90\\ \\mathrm{m}$.

> **Watch out.** Neither velocity alone gives the displacement: $20 \\times 6 = 120\\ \\mathrm{m}$ assumes the car went at $20\\ \\mathrm{m/s}$ all along, and $10 \\times 6 = 60\\ \\mathrm{m}$ that it never sped up. The halfway rule holds only for a steady acceleration.`,
    `加速度恒定时，速度均匀变化，所以平均速度等于初速度与末速度的平均值。位移等于平均速度乘以时间：

$$x = \\frac{v_0 + v}{2}\\,t.$$

汽车在 $6\\ \\mathrm{s}$ 内从 $10\\ \\mathrm{m/s}$ 匀加速到 $20\\ \\mathrm{m/s}$，通过 $\\dfrac{10 + 20}{2} \\times 6 = 90\\ \\mathrm{m}$。

> **注意。** 只用一个速度求不出位移：$20 \\times 6 = 120\\ \\mathrm{m}$ 相当于汽车始终以 $20\\ \\mathrm{m/s}$ 行驶，$10 \\times 6 = 60\\ \\mathrm{m}$ 相当于它根本没有加速。取平均值的做法只适用于匀变速运动。`,
  ),
  generate(rng) {
    const who = rng.pick(vehicles);
    const time = Q.of(rng.pick([2, 4, 5, 6, 8, 10, 12]));
    let v0 = Q.of(rng.pick([0, 2, 4, 5, 8, 10, 12, 15]));
    let v = Q.of(rng.pick([3, 6, 9, 14, 16, 20, 25]));
    if (v.eq(v0)) v = v.add(Q.of(5));
    const slowing = rng.cycle([false, true, false]);
    if (slowing === v.cmp(v0) > 0) [v0, v] = [v, v0];
    const x = v0.add(v).mul(half).mul(time);
    return quantityProblem({
      prompt: t(
        `${who.en} moving in a straight line ${slowing ? "slows down" : "speeds up"} steadily from $${qty(v0, "m/s")}$ to $${qty(v, "m/s")}$ in $${qty(time, "s")}$. How far does it travel in this time?`,
        `${who.zh}沿直线运动，在 $${qty(time, "s")}$ 内速度从 $${qty(v0, "m/s")}$ 均匀${slowing ? "减小" : "增大"}到 $${qty(v, "m/s")}$。这段时间内它通过的位移是多少？`,
      ),
      answer: x,
      unit: "m",
      mistakes: [
        {
          value: v.mul(time),
          why: t(
            "This uses the final velocity for the whole time. Use the average of the initial and final velocities.",
            "这是把末速度当作全程的速度。应当用初速度和末速度的平均值。",
          ),
        },
        {
          value: v0.mul(time),
          why: t(
            "This uses the initial velocity for the whole time. Use the average of the initial and final velocities.",
            "这是把初速度当作全程的速度。应当用初速度和末速度的平均值。",
          ),
        },
        {
          value: v0.add(v).mul(time),
          why: t(
            "Halve the sum of the velocities: their average is $\\frac{v_0 + v}{2}$.",
            "速度之和要除以 $2$：平均速度是 $\\frac{v_0 + v}{2}$。",
          ),
        },
      ],
      solution: t(
        `The acceleration is steady, so the average velocity is halfway between the two:

$$\\bar v = \\frac{v_0 + v}{2} = \\frac{${show(v0)} + ${show(v)}}{2} = ${qty(v0.add(v).mul(half), "m/s")}.$$

Multiply by the time: $x = ${show(v0.add(v).mul(half))} \\times ${show(time)} = ${qty(x, "m")}$.

**Check.** The displacement lies between $${show(v0)} \\times ${show(time)} = ${show(v0.mul(time))}$ and $${show(v)} \\times ${show(time)} = ${show(v.mul(time))}$, what the two speeds alone would give. ✓`,
        `加速度恒定，所以平均速度是两个速度的平均值：

$$\\bar v = \\frac{v_0 + v}{2} = \\frac{${show(v0)} + ${show(v)}}{2} = ${qty(v0.add(v).mul(half), "m/s")}.$$

乘以时间：$x = ${show(v0.add(v).mul(half))} \\times ${show(time)} = ${qty(x, "m")}$。

**检验。** 位移介于只用一个速度算出的 $${show(v0)} \\times ${show(time)} = ${show(v0.mul(time))}$ 和 $${show(v)} \\times ${show(time)} = ${show(v.mul(time))}$ 之间。✓`,
      ),
    });
  },
};

const fromTime: KnowledgePointDef = {
  id: "displacement-from-acceleration-and-time",
  title: t("Displacement from the acceleration and the time", "由加速度和时间求位移"),
  explanation: t(
    `Putting $v = v_0 + at$ into $x = \\frac{v_0 + v}{2}t$ gives the displacement without the final velocity:

$$x = v_0 t + \\tfrac{1}{2} a t^{2}.$$

The first term is how far the body would go at its initial velocity; the second is what the acceleration adds. A ball rolling at $2\\ \\mathrm{m/s}$ that speeds up at $3\\ \\mathrm{m/s^{2}}$ for $4\\ \\mathrm{s}$ goes $2 \\times 4 + \\frac{1}{2} \\times 3 \\times 4^{2} = 8 + 24 = 32\\ \\mathrm{m}$.

> **Watch out.** Square the time, and halve: $\\frac{1}{2}at^{2}$, not $at^{2}$ or $\\frac{1}{2}at$. And a negative acceleration makes the second term negative.`,
    `把 $v = v_0 + at$ 代入 $x = \\frac{v_0 + v}{2}t$，得到不含末速度的位移公式：

$$x = v_0 t + \\tfrac{1}{2} a t^{2}.$$

第一项是物体以初速度运动所通过的位移，第二项是加速度带来的增加量。小球以 $2\\ \\mathrm{m/s}$ 滚动，加速度为 $3\\ \\mathrm{m/s^{2}}$，$4\\ \\mathrm{s}$ 内通过 $2 \\times 4 + \\frac{1}{2} \\times 3 \\times 4^{2} = 8 + 24 = 32\\ \\mathrm{m}$。

> **注意。** 时间要平方，还要乘以二分之一：是 $\\frac{1}{2}at^{2}$，不是 $at^{2}$，也不是 $\\frac{1}{2}at$。加速度为负时，第二项为负。`,
  ),
  generate(rng) {
    const who = rng.pick(vehicles);
    const a = Q.parse(rng.cycle(["2", "1.5", "-2", "3", "0.5", "-1", "4", "2.5"]));
    const time = Q.of(rng.pick([2, 3, 4, 5, 6]));
    let v0 = Q.of(rng.pick([0, 3, 5, 8, 10, 12]));
    // A slowing body must not stop and turn back within the time.
    if (a.sign() < 0 && v0.add(a.mul(time)).sign() < 0)
      v0 = a
        .mul(time)
        .neg()
        .add(Q.of(rng.pick([2, 4])));
    const first = v0.mul(time);
    const second = half.mul(a).mul(time.pow(2));
    const x = first.add(second);
    const start = v0.isZero()
      ? t("starts from rest and", "从静止开始")
      : t(`moving at $${qty(v0, "m/s")}$`, `以 $${qty(v0, "m/s")}$ 的速度运动，`);
    return quantityProblem({
      prompt: t(
        `${who.en} ${start.en} has a steady acceleration of $${qty(a, "m/s^2")}$ ${a.sign() < 0 ? ", its direction of motion being positive" : " along its direction of motion"}. How far does it travel in $${qty(time, "s")}$?`,
        `${who.zh}${start["zh-CN"]}加速度恒为 $${qty(a, "m/s^2")}$${a.sign() < 0 ? "（以运动方向为正）" : "，与运动方向相同"}。它在 $${qty(time, "s")}$ 内通过的位移是多少？`,
      ),
      answer: x,
      unit: "m",
      mistakes: [
        {
          value: first.add(a.mul(time.pow(2))),
          why: t(
            "The term of the acceleration is $\\frac{1}{2}at^{2}$: halve it.",
            "加速度那一项是 $\\frac{1}{2}at^{2}$：要乘以二分之一。",
          ),
        },
        {
          value: first.add(half.mul(a).mul(time)),
          why: t("Square the time in the second term: $\\frac{1}{2}at^{2}$.", "第二项中的时间要平方：$\\frac{1}{2}at^{2}$。"),
        },
        ...(v0.isZero()
          ? []
          : [
              {
                value: second,
                why: t("Add $v_0 t$, how far the initial velocity alone carries the body.", "要加上 $v_0 t$，即只凭初速度通过的位移。"),
              },
            ]),
      ],
      solution: t(
        `Use $x = v_0 t + \\frac{1}{2}at^{2}$ with $v_0 = ${qty(v0, "m/s")}$, $a = ${qty(a, "m/s^2")}$ and $t = ${qty(time, "s")}$:

$$x = ${show(v0)} \\times ${show(time)} + \\tfrac{1}{2} \\times ${paren(a)} \\times ${show(time)}^{2} = ${show(first)} + ${paren(second)} = ${qty(x, "m")}.$$

**Check.** The final velocity is $v = ${show(v0)} + ${paren(a)} \\times ${show(time)} = ${show(v0.add(a.mul(time)))}\\ \\mathrm{m/s}$, and $\\frac{v_0 + v}{2}t = \\frac{${show(v0)} + ${show(v0.add(a.mul(time)))}}{2} \\times ${show(time)} = ${show(x)}$ too. ✓`,
        `用 $x = v_0 t + \\frac{1}{2}at^{2}$，其中 $v_0 = ${qty(v0, "m/s")}$，$a = ${qty(a, "m/s^2")}$，$t = ${qty(time, "s")}$：

$$x = ${show(v0)} \\times ${show(time)} + \\tfrac{1}{2} \\times ${paren(a)} \\times ${show(time)}^{2} = ${show(first)} + ${paren(second)} = ${qty(x, "m")}.$$

**检验。** 末速度 $v = ${show(v0)} + ${paren(a)} \\times ${show(time)} = ${show(v0.add(a.mul(time)))}\\ \\mathrm{m/s}$，$\\frac{v_0 + v}{2}t = \\frac{${show(v0)} + ${show(v0.add(a.mul(time)))}}{2} \\times ${show(time)} = ${show(x)}$，结果相同。✓`,
      ),
    });
  },
};

const withoutTime: KnowledgePointDef = {
  id: "velocity-from-displacement",
  title: t("Velocity after a displacement", "由位移求速度"),
  explanation: t(
    `Eliminating the time from the equations of uniform acceleration gives

$$v^{2} = v_0^{2} + 2ax,$$

for problems that give no time. A cyclist at $4\\ \\mathrm{m/s}$ who speeds up at $0.5\\ \\mathrm{m/s^{2}}$ over $48\\ \\mathrm{m}$ reaches $v^{2} = 16 + 2 \\times 0.5 \\times 48 = 64$, so $v = 8\\ \\mathrm{m/s}$.

> **Watch out.** The equation gives $v^{2}$: take the square root at the end. And square $v_0$ before adding; $v_0 + 2ax$ mixes a velocity with the square of one.`,
    `从匀变速直线运动的公式中消去时间，得到

$$v^{2} = v_0^{2} + 2ax,$$

用于不给时间的问题。骑车人以 $4\\ \\mathrm{m/s}$ 的速度、$0.5\\ \\mathrm{m/s^{2}}$ 的加速度加速通过 $48\\ \\mathrm{m}$，$v^{2} = 16 + 2 \\times 0.5 \\times 48 = 64$，所以 $v = 8\\ \\mathrm{m/s}$。

> **注意。** 公式求出的是 $v^{2}$：最后要开平方。$v_0$ 也要先平方再相加；$v_0 + 2ax$ 把速度和速度的平方混在了一起。`,
  ),
  generate(rng) {
    const who = rng.pick(vehicles);
    const speedUp = rng.cycle([true, false, true]);
    const lo = rng.pick([0, 2, 3, 4, 5, 6, 10]);
    const hi = lo + rng.pick([2, 4, 6, 8, 10]);
    const v0 = Q.of(speedUp ? lo : hi);
    const v = Q.of(speedUp ? hi : lo);
    const size = Q.parse(rng.pick(["0.5", "1", "2", "2.5", "4", "5"]));
    const a = speedUp ? size : size.neg();
    const x = v.pow(2).sub(v0.pow(2)).div(Q.of(2).mul(a));
    const start = v0.isZero()
      ? t("starts from rest and", "从静止开始")
      : t(`moving at $${qty(v0, "m/s")}$`, `以 $${qty(v0, "m/s")}$ 的速度运动，`);
    const v2 = v.pow(2);
    return quantityProblem({
      prompt: t(
        `${who.en} ${start.en} has a steady acceleration of $${qty(a, "m/s^2")}$, its direction of motion being positive. What is its speed after it has travelled $${qty(x, "m")}$?`,
        `${who.zh}${start["zh-CN"]}加速度恒为 $${qty(a, "m/s^2")}$，以运动方向为正方向。它通过 $${qty(x, "m")}$ 后速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: v2, why: t("This is $v^{2}$. Take its square root.", "这是 $v^{2}$。还要开平方。") },
        ...(v0.isZero() || !speedUp
          ? []
          : [
              {
                value: decimal(Math.sqrt(Q.of(2).mul(a).mul(x).toNumber())).add(v0),
                why: t(
                  "Square $v_0$ and add it inside the root: $v = \\sqrt{v_0^{2} + 2ax}$.",
                  "要把 $v_0$ 平方后放进根号里相加：$v = \\sqrt{v_0^{2} + 2ax}$。",
                ),
              },
            ]),
      ],
      solution: t(
        `No time is given, so use $v^{2} = v_0^{2} + 2ax$:

$$v^{2} = ${show(v0)}^{2} + 2 \\times ${paren(a)} \\times ${show(x)} = ${show(v0.pow(2))} + ${paren(Q.of(2).mul(a).mul(x))} = ${show(v2)}.$$

So $v = \\sqrt{${show(v2)}} = ${qty(v, "m/s")}$.

**Check.** The time this takes is $t = \\frac{v - v_0}{a} = \\frac{${show(v)} - ${show(v0)}}{${paren(a)}} = ${show(v.sub(v0).div(a))}\\ \\mathrm{s}$, and $\\frac{v_0 + v}{2}t = ${show(x)}\\ \\mathrm{m}$, the displacement given. ✓`,
        `题中没有给时间，用 $v^{2} = v_0^{2} + 2ax$：

$$v^{2} = ${show(v0)}^{2} + 2 \\times ${paren(a)} \\times ${show(x)} = ${show(v0.pow(2))} + ${paren(Q.of(2).mul(a).mul(x))} = ${show(v2)}.$$

所以 $v = \\sqrt{${show(v2)}} = ${qty(v, "m/s")}$。

**检验。** 所用时间 $t = \\frac{v - v_0}{a} = \\frac{${show(v)} - ${show(v0)}}{${paren(a)}} = ${show(v.sub(v0).div(a))}\\ \\mathrm{s}$，$\\frac{v_0 + v}{2}t = ${show(x)}\\ \\mathrm{m}$，正是已知的位移。✓`,
      ),
    });
  },
};

/** equationsOfUniformAcceleration teaches the displacement and velocity of a body with a steady acceleration. */
export const equationsOfUniformAcceleration: TopicDef = {
  id: "equations-of-uniform-acceleration",
  title: t("Equations of Uniform Acceleration", "匀变速直线运动的规律"),
  summary: t(
    "Find displacements and velocities of a body with a steady acceleration, from the average velocity, from the time, and without the time.",
    "由平均速度、由时间以及不用时间，求匀变速直线运动的位移和速度。",
  ),
  strand: "mechanics",
  prerequisites: ["acceleration"],
  encompasses: [{ topic: "acceleration", weight: 0.4 }],
  intro: t(
    `When a body's acceleration stays the same, its motion is **uniformly accelerated**: a car pulling away with the pedal held still, a ball rolling down a straight slope, a train braking evenly. Its velocity then changes by the same amount every second, $v = v_0 + at$, and four quantities besides the time describe it: the initial velocity $v_0$, the final velocity $v$, the acceleration $a$ and the displacement $x$.

Because the velocity changes evenly, its average over any interval is halfway between its values at the ends, which gives the displacement. Combining this with $v = v_0 + at$ gives two more equations:

$$x = \\frac{v_0 + v}{2}t, \\qquad x = v_0 t + \\tfrac{1}{2}at^{2}, \\qquad v^{2} = v_0^{2} + 2ax.$$

Each leaves out one quantity. To solve a problem, list what is given and what is asked, and pick the equation that leaves out the one that is neither.

In this lesson we use each of the three equations in turn.`,
    `物体的加速度保持不变时，它做**匀变速直线运动**：踩住油门不动起步的汽车，沿笔直斜面滚下的小球，均匀刹车的火车。这时速度每秒变化相同的量，$v = v_0 + at$，除时间外，还有四个量描述这种运动：初速度 $v_0$、末速度 $v$、加速度 $a$ 和位移 $x$。

由于速度均匀变化，它在任一段时间内的平均值等于两端速度的平均值，由此可以求位移。再结合 $v = v_0 + at$，又得到两个公式：

$$x = \\frac{v_0 + v}{2}t, \\qquad x = v_0 t + \\tfrac{1}{2}at^{2}, \\qquad v^{2} = v_0^{2} + 2ax.$$

每个公式都少一个量。解题时，列出已知量和所求量，选用不含那个既未给出也不求的量的公式。

这节课依次使用这三个公式。`,
  ),
  knowledgePoints: [fromAverage, fromTime, withoutTime],
};

const g = Q.parse("9.8");

const speedAfterFalling: KnowledgePointDef = {
  id: "speed-after-falling-for-a-time",
  title: t("Speed after falling for a time", "下落一段时间后的速度"),
  explanation: t(
    `A body falling freely from rest has $v_0 = 0$ and $a = g = 9.8\\ \\mathrm{m/s^{2}}$, so after a time $t$

$$v = gt.$$

Each second it falls, it goes $9.8\\ \\mathrm{m/s}$ faster: after $3\\ \\mathrm{s}$, $v = 9.8 \\times 3 = 29.4\\ \\mathrm{m/s}$.

> **Watch out.** The speed grows in proportion to the time, not to its square: $gt^{2}$ is not a speed. And $\\frac{1}{2}gt$ is the *average* speed over the fall, not the speed at its end.`,
    `从静止开始自由下落的物体，$v_0 = 0$，$a = g = 9.8\\ \\mathrm{m/s^{2}}$，所以经过时间 $t$ 后

$$v = gt.$$

每下落一秒，速度增加 $9.8\\ \\mathrm{m/s}$：$3\\ \\mathrm{s}$ 后 $v = 9.8 \\times 3 = 29.4\\ \\mathrm{m/s}$。

> **注意。** 速度与时间成正比，而不是与时间的平方成正比：$gt^{2}$ 不是速度。$\\frac{1}{2}gt$ 是下落过程的*平均*速度，而不是末速度。`,
  ),
  generate(rng) {
    const time = Q.parse(rng.pick(["0.5", "1", "1.5", "2", "2.5", "3", "4", "0.8", "1.2"]));
    const what = rng.pick([
      { en: "A stone is dropped from a bridge", zh: "一块石头从桥上由静止释放" },
      { en: "An apple falls from a tree", zh: "一个苹果从树上由静止落下" },
      { en: "A ball is dropped from a balcony", zh: "一个球从阳台上由静止释放" },
    ]);
    const v = g.mul(time);
    return quantityProblem({
      prompt: t(
        `${what.en}. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how fast is it falling after $${qty(time, "s")}$?`,
        `${what.zh}。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，$${qty(time, "s")}$ 后它下落的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: g.mul(time.pow(2)),
          why: t("The speed grows with the time, not its square: $v = gt$.", "速度与时间成正比，而不是与时间的平方：$v = gt$。"),
        },
        {
          value: half.mul(g).mul(time),
          why: t("This is the average speed of the fall. The speed at the end is $gt$.", "这是下落过程的平均速度。末速度是 $gt$。"),
        },
        {
          value: half.mul(g).mul(time.pow(2)),
          why: t("This is the distance fallen, in metres, not the speed.", "这是下落的高度（单位为米），不是速度。"),
        },
      ],
      solution: t(
        `It starts from rest and gains $9.8\\ \\mathrm{m/s}$ of speed each second:

$$v = gt = ${show(g)} \\times ${show(time)} = ${qty(v, "m/s")}.$$

**Check.** $v = v_0 + at$ with $v_0 = 0$ and $a = g$ gives the same; and in $${show(time)}\\ \\mathrm{s}$ the speed is $${show(time)}$ times $9.8$. ✓`,
        `物体从静止开始，速度每秒增加 $9.8\\ \\mathrm{m/s}$：

$$v = gt = ${show(g)} \\times ${show(time)} = ${qty(v, "m/s")}.$$

**检验。** 用 $v = v_0 + at$，$v_0 = 0$，$a = g$，结果相同；$${show(time)}\\ \\mathrm{s}$ 后速度是 $9.8$ 的 $${show(time)}$ 倍。✓`,
      ),
    });
  },
};

const distanceFallen: KnowledgePointDef = {
  id: "distance-fallen-in-a-time",
  title: t("Distance fallen in a time", "一段时间内下落的高度"),
  explanation: t(
    `From rest, $x = v_0 t + \\frac{1}{2}at^{2}$ becomes

$$h = \\tfrac{1}{2} g t^{2}.$$

In $2\\ \\mathrm{s}$ a body falls $\\frac{1}{2} \\times 9.8 \\times 4 = 19.6\\ \\mathrm{m}$; in twice the time, four times as far.

> **Watch out.** Square the time before multiplying, and keep the $\\frac{1}{2}$: $gt^{2}$ is twice the distance, and $gt$ is the speed at the end, not a distance.`,
    `从静止开始，$x = v_0 t + \\frac{1}{2}at^{2}$ 变为

$$h = \\tfrac{1}{2} g t^{2}.$$

物体在 $2\\ \\mathrm{s}$ 内下落 $\\frac{1}{2} \\times 9.8 \\times 4 = 19.6\\ \\mathrm{m}$；时间加倍，下落高度变为四倍。

> **注意。** 先把时间平方再相乘，并保留 $\\frac{1}{2}$：$gt^{2}$ 是下落高度的两倍，$gt$ 是末速度，不是高度。`,
  ),
  generate(rng) {
    const time = Q.parse(rng.pick(["0.5", "1", "1.5", "2", "2.5", "3", "0.4", "0.6", "1.2"]));
    const what = rng.pick([
      { en: "A coin is dropped into a well", zh: "一枚硬币由静止落入井中" },
      { en: "A rock falls from a cliff", zh: "一块岩石从悬崖上由静止落下" },
      { en: "A key is dropped from a window", zh: "一把钥匙从窗口由静止落下" },
    ]);
    const h = half.mul(g).mul(time.pow(2));
    return quantityProblem({
      prompt: t(
        `${what.en}. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how far does it fall in $${qty(time, "s")}$?`,
        `${what.zh}。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，它在 $${qty(time, "s")}$ 内下落多高？`,
      ),
      answer: h,
      unit: "m",
      mistakes: [
        {
          value: g.mul(time.pow(2)),
          why: t("Keep the $\\frac{1}{2}$: $h = \\frac{1}{2}gt^{2}$.", "要保留 $\\frac{1}{2}$：$h = \\frac{1}{2}gt^{2}$。"),
        },
        { value: half.mul(g).mul(time), why: t("Square the time: $h = \\frac{1}{2}gt^{2}$.", "时间要平方：$h = \\frac{1}{2}gt^{2}$。") },
        { value: g.mul(time), why: t("This is the speed at the end, $gt$, not the distance.", "这是末速度 $gt$，不是下落高度。") },
      ],
      solution: t(
        `From rest, with $a = g$:

$$h = \\tfrac{1}{2} g t^{2} = \\tfrac{1}{2} \\times ${show(g)} \\times ${show(time)}^{2} = ${show(half.mul(g))} \\times ${show(time.pow(2))} = ${qty(h, "m")}.$$

**Check.** The speed at the end is $gt = ${show(g.mul(time))}\\ \\mathrm{m/s}$, so the average speed is half of it, and $\\frac{${show(g.mul(time))}}{2} \\times ${show(time)} = ${show(h)}\\ \\mathrm{m}$. ✓`,
        `从静止开始，$a = g$：

$$h = \\tfrac{1}{2} g t^{2} = \\tfrac{1}{2} \\times ${show(g)} \\times ${show(time)}^{2} = ${show(half.mul(g))} \\times ${show(time.pow(2))} = ${qty(h, "m")}.$$

**检验。** 末速度 $gt = ${show(g.mul(time))}\\ \\mathrm{m/s}$，平均速度是它的一半，$\\frac{${show(g.mul(time))}}{2} \\times ${show(time)} = ${show(h)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

const timeToFall: KnowledgePointDef = {
  id: "time-to-fall-a-height",
  title: t("Time to fall a height", "下落一定高度所需的时间"),
  explanation: t(
    `Solving $h = \\frac{1}{2}gt^{2}$ for the time gives

$$t = \\sqrt{\\frac{2h}{g}}.$$

A ball dropped from $20\\ \\mathrm{m}$ takes $\\sqrt{\\frac{2 \\times 20}{9.8}} \\approx 2.02\\ \\mathrm{s}$ to land.

> **Watch out.** Multiply the height by $2$ before dividing by $g$, and take the square root last. $\\frac{h}{g}$ alone has the unit $\\mathrm{s^{2}}$, which shows that a root is missing.`,
    `由 $h = \\frac{1}{2}gt^{2}$ 解出时间：

$$t = \\sqrt{\\frac{2h}{g}}.$$

从 $20\\ \\mathrm{m}$ 高处由静止释放的球，落地需要 $\\sqrt{\\frac{2 \\times 20}{9.8}} \\approx 2.02\\ \\mathrm{s}$。

> **注意。** 先把高度乘以 $2$ 再除以 $g$，最后开平方。$\\frac{h}{g}$ 的单位是 $\\mathrm{s^{2}}$，说明还缺一次开方。`,
  ),
  generate(rng) {
    const h = Q.of(rng.pick([5, 10, 15, 20, 30, 45, 60, 80, 2, 3]));
    const what = rng.pick([
      { en: "A ball is dropped from a height of", zh: "一个球从高处由静止释放，下落高度为" },
      { en: "A stone falls from rest down a cliff", zh: "一块石头从悬崖上由静止落下，下落高度为" },
      { en: "A sandbag is released from rest from a balloon at a height of", zh: "一个沙袋从气球上由静止释放，下落高度为" },
    ]);
    const time = decimal(Math.sqrt((2 * h.toNumber()) / 9.8));
    const ratio = Q.of(2).mul(h).div(g);
    return quantityProblem({
      prompt: t(
        `${what.en} $${qty(h, "m")}$. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how long does it take to fall that far?`,
        `${what.zh} $${qty(h, "m")}$。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，下落这段高度需要多长时间？`,
      ),
      answer: time,
      unit: "s",
      mistakes: [
        {
          value: decimal(Math.sqrt(h.toNumber() / 9.8)),
          why: t("Double the height first: $t = \\sqrt{2h/g}$.", "先把高度乘以 $2$：$t = \\sqrt{2h/g}$。"),
        },
        { value: ratio, why: t("This is $t^{2}$. Take its square root.", "这是 $t^{2}$。还要开平方。") },
        { value: h.div(g), why: t("$h/g$ is not a time: $t = \\sqrt{2h/g}$.", "$h/g$ 不是时间：$t = \\sqrt{2h/g}$。") },
      ],
      solution: t(
        `From $h = \\frac{1}{2}gt^{2}$, $t^{2} = \\frac{2h}{g}$:

$$t^{2} = \\frac{2 \\times ${show(h)}}{${show(g)}} ${approx(ratio)} ${show(ratio)}\\ \\mathrm{s^{2}}, \\qquad t = \\sqrt{${show(ratio)}} \\approx ${qty(time, "s")}.$$

**Check.** $\\frac{1}{2} \\times ${show(g)} \\times ${show(time)}^{2} \\approx ${show(half.mul(g).mul(time.pow(2)), 3)}\\ \\mathrm{m}$, the height given. ✓`,
        `由 $h = \\frac{1}{2}gt^{2}$ 得 $t^{2} = \\frac{2h}{g}$：

$$t^{2} = \\frac{2 \\times ${show(h)}}{${show(g)}} ${approx(ratio)} ${show(ratio)}\\ \\mathrm{s^{2}}, \\qquad t = \\sqrt{${show(ratio)}} \\approx ${qty(time, "s")}.$$

**检验。** $\\frac{1}{2} \\times ${show(g)} \\times ${show(time)}^{2} \\approx ${show(half.mul(g).mul(time.pow(2)), 3)}\\ \\mathrm{m}$，正是已知的高度。✓`,
      ),
    });
  },
};

/** freeFall teaches the motion of a body falling from rest under gravity alone. */
export const freeFall: TopicDef = {
  id: "free-fall",
  title: t("Free Fall", "自由落体运动"),
  summary: t(
    "Find the speed, the distance fallen and the time of fall of a body dropped from rest, ignoring air resistance.",
    "不计空气阻力，求由静止下落的物体的速度、下落高度和下落时间。",
  ),
  strand: "mechanics",
  prerequisites: ["equations-of-uniform-acceleration"],
  encompasses: [{ topic: "equations-of-uniform-acceleration", weight: 0.3 }],
  intro: t(
    `Drop a stone and a sheet of paper together and the stone lands first. Crumple the paper into a tight ball and they land almost together. The difference was the air: without it, every body near the Earth's surface falls with the same acceleration, whatever its mass, as Galileo argued and as a hammer and a feather dropped on the Moon showed.

That acceleration is the **acceleration due to gravity**, $g = 9.8\\ \\mathrm{m/s^{2}}$, pointing down. A body falling from rest under gravity alone is in **free fall**: uniformly accelerated motion with $v_0 = 0$ and $a = g$. The equations of uniform acceleration become

$$v = gt, \\qquad h = \\tfrac{1}{2}gt^{2}, \\qquad v^{2} = 2gh.$$

Air resistance is small for compact, heavy bodies over short falls, so problems ignore it unless they say otherwise.

In this lesson we find how fast a body falls, how far it falls, and how long a fall takes.`,
    `让一块石头和一张纸同时落下，石头先落地。把纸揉成紧紧的一团，两者几乎同时落地。差别来自空气：没有空气时，地面附近的所有物体都以相同的加速度下落，与质量无关，伽利略这样论证过，在月球上同时释放的锤子和羽毛也证明了这一点。

这个加速度叫**重力加速度**，$g = 9.8\\ \\mathrm{m/s^{2}}$，方向竖直向下。物体只在重力作用下从静止开始下落，叫**自由落体运动**：它是 $v_0 = 0$、$a = g$ 的匀变速直线运动。匀变速运动的公式变为

$$v = gt, \\qquad h = \\tfrac{1}{2}gt^{2}, \\qquad v^{2} = 2gh.$$

对于小而重的物体、下落距离不长时，空气阻力很小，所以题目除非另有说明，都不计空气阻力。

这节课求物体下落的速度、下落的高度和下落所需的时间。`,
  ),
  knowledgePoints: [speedAfterFalling, distanceFallen, timeToFall],
};

const reactionDistance: KnowledgePointDef = {
  id: "thinking-distance",
  title: t("Thinking distance", "反应距离"),
  explanation: t(
    `Between seeing a hazard and pressing the brake, a driver needs a **reaction time**, about $0.7\\ \\mathrm{s}$ for an alert driver and longer for a tired or distracted one. During it the car keeps its speed, so it covers the **thinking distance**

$$d_{\\text{think}} = v\\,t_{\\text{reaction}}.$$

At $20\\ \\mathrm{m/s}$ with a reaction time of $0.7\\ \\mathrm{s}$, that is $14\\ \\mathrm{m}$ before the brakes even start to work.

> **Watch out.** Put the speed in $\\mathrm{m/s}$ before multiplying by a time in seconds: $72\\ \\mathrm{km/h} \\times 0.7\\ \\mathrm{s}$ is not $50.4\\ \\mathrm{m}$.`,
    `从看到险情到踩下刹车，司机需要一段**反应时间**，精神集中时约 $0.7\\ \\mathrm{s}$，疲劳或分心时更长。在这段时间里汽车保持原来的速度，通过的距离叫**反应距离**：

$$d_{\\text{反应}} = v\\,t_{\\text{反应}}.$$

速度为 $20\\ \\mathrm{m/s}$、反应时间为 $0.7\\ \\mathrm{s}$ 时，刹车开始起作用之前汽车已经行驶了 $14\\ \\mathrm{m}$。

> **注意。** 先把速度化为 $\\mathrm{m/s}$，再乘以以秒为单位的时间：$72\\ \\mathrm{km/h} \\times 0.7\\ \\mathrm{s}$ 不等于 $50.4\\ \\mathrm{m}$。`,
  ),
  generate(rng) {
    const kmh = Q.of(rng.pick([36, 54, 72, 90, 108, 45, 63]));
    const v = kmh.div(Q.parse("3.6"));
    const tr = Q.parse(rng.pick(["0.5", "0.6", "0.7", "0.8", "1", "1.2", "1.5"]));
    const d = v.mul(tr);
    const tired = tr.cmp(Q.one) >= 0;
    return quantityProblem({
      prompt: t(
        `A ${tired ? "tired " : ""}driver travelling at $${qty(kmh, "km/h")}$ sees a hazard. The driver's reaction time is $${qty(tr, "s")}$. How far does the car travel before the brakes are applied?`,
        `一名${tired ? "疲劳的" : ""}司机以 $${qty(kmh, "km/h")}$ 的速度行驶时发现险情，司机的反应时间为 $${qty(tr, "s")}$。开始刹车之前汽车行驶了多远？`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        {
          value: kmh.mul(tr),
          why: t("The speed is in kilometres per hour. Convert it to metres per second first.", "速度的单位是千米每时。先把它化成米每秒。"),
        },
        { value: v.div(tr), why: t("Distance is speed times time, not speed over time.", "距离等于速度乘以时间，而不是速度除以时间。") },
      ],
      solution: t(
        `Convert the speed: $${qty(kmh, "km/h")} = \\frac{${show(kmh)}}{3.6}\\ \\mathrm{m/s} = ${qty(v, "m/s")}$. During the reaction time the car keeps this speed:

$$d = vt = ${show(v)} \\times ${show(tr)} = ${qty(d, "m")}.$$

**Check.** $\\frac{${show(d)}\\ \\mathrm{m}}{${show(tr)}\\ \\mathrm{s}} = ${show(v)}\\ \\mathrm{m/s}$, the speed of the car. ✓`,
        `先换算速度：$${qty(kmh, "km/h")} = \\frac{${show(kmh)}}{3.6}\\ \\mathrm{m/s} = ${qty(v, "m/s")}$。在反应时间内汽车保持这个速度：

$$d = vt = ${show(v)} \\times ${show(tr)} = ${qty(d, "m")}.$$

**检验。** $\\frac{${show(d)}\\ \\mathrm{m}}{${show(tr)}\\ \\mathrm{s}} = ${show(v)}\\ \\mathrm{m/s}$，正是汽车的速度。✓`,
      ),
    });
  },
};

const brakingDistance: KnowledgePointDef = {
  id: "braking-distance",
  title: t("Braking distance", "刹车距离"),
  explanation: t(
    `Once the brakes act, a car slows with a steady deceleration $a$ until it stops. With $v = 0$, $v^{2} = v_0^{2} + 2ax$ gives the **braking distance**

$$d_{\\text{brake}} = \\frac{v_0^{2}}{2a},$$

with $a$ the size of the deceleration. At $20\\ \\mathrm{m/s}$ and $5\\ \\mathrm{m/s^{2}}$, $d = \\frac{400}{10} = 40\\ \\mathrm{m}$.

> **Watch out.** The braking distance grows with the **square** of the speed: twice as fast needs four times the distance. And divide by $2a$, not by $a$.`,
    `刹车起作用后，汽车以恒定的加速度减速，直到停下。由 $v^{2} = v_0^{2} + 2ax$，令 $v = 0$，得到**刹车距离**

$$d_{\\text{刹车}} = \\frac{v_0^{2}}{2a},$$

其中 $a$ 是减速的加速度大小。速度为 $20\\ \\mathrm{m/s}$、加速度大小为 $5\\ \\mathrm{m/s^{2}}$ 时，$d = \\frac{400}{10} = 40\\ \\mathrm{m}$。

> **注意。** 刹车距离与速度的**平方**成正比：速度加倍，刹车距离变为四倍。还要除以 $2a$，而不是 $a$。`,
  ),
  generate(rng) {
    const v0 = Q.of(rng.pick([10, 12, 15, 20, 25, 30, 8]));
    const a = Q.parse(rng.pick(["4", "5", "6", "8", "2.5", "7.5"]));
    const d = v0.pow(2).div(Q.of(2).mul(a));
    const road = a.cmp(Q.of(5)) < 0 ? t(" on a wet road", "在湿滑路面上") : t("", "");
    return quantityProblem({
      prompt: t(
        `A car moving at $${qty(v0, "m/s")}$ brakes${road.en} with a steady deceleration of $${qty(a, "m/s^2")}$. How far does it travel while braking to a stop?`,
        `以 $${qty(v0, "m/s")}$ 行驶的汽车${road["zh-CN"]}刹车，减速的加速度大小恒为 $${qty(a, "m/s^2")}$。从刹车到停下，它行驶了多远？`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        { value: v0.pow(2).div(a), why: t("Divide by $2a$: $d = \\frac{v_0^{2}}{2a}$.", "要除以 $2a$：$d = \\frac{v_0^{2}}{2a}$。") },
        {
          value: v0.div(a),
          why: t(
            "This is the braking time, in seconds. The distance is $\\frac{v_0^{2}}{2a}$.",
            "这是刹车时间（单位为秒）。刹车距离是 $\\frac{v_0^{2}}{2a}$。",
          ),
        },
        {
          value: v0.div(Q.of(2).mul(a)),
          why: t("Square the speed: $d = \\frac{v_0^{2}}{2a}$.", "速度要平方：$d = \\frac{v_0^{2}}{2a}$。"),
        },
      ],
      solution: t(
        `The car ends at rest, $v = 0$, so $0 = v_0^{2} - 2ad$ and

$$d = \\frac{v_0^{2}}{2a} = \\frac{${show(v0)}^{2}}{2 \\times ${show(a)}} = \\frac{${show(v0.pow(2))}}{${show(Q.of(2).mul(a))}} ${approx(d)} ${qty(d, "m")}.$$

**Check.** Braking takes $\\frac{v_0}{a} ${approx(v0.div(a))} ${show(v0.div(a))}\\ \\mathrm{s}$ at an average speed of $${show(v0.div(Q.of(2)))}\\ \\mathrm{m/s}$, and $${show(v0.div(Q.of(2)))} \\times ${show(v0.div(a))} ${approx(d)} ${show(d)}\\ \\mathrm{m}$. ✓`,
        `汽车最后静止，$v = 0$，所以 $0 = v_0^{2} - 2ad$，

$$d = \\frac{v_0^{2}}{2a} = \\frac{${show(v0)}^{2}}{2 \\times ${show(a)}} = \\frac{${show(v0.pow(2))}}{${show(Q.of(2).mul(a))}} ${approx(d)} ${qty(d, "m")}.$$

**检验。** 刹车用时 $\\frac{v_0}{a} ${approx(v0.div(a))} ${show(v0.div(a))}\\ \\mathrm{s}$，平均速度为 $${show(v0.div(Q.of(2)))}\\ \\mathrm{m/s}$，$${show(v0.div(Q.of(2)))} \\times ${show(v0.div(a))} ${approx(d)} ${show(d)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

const stoppingTotal: KnowledgePointDef = {
  id: "total-stopping-distance",
  title: t("Total stopping distance", "停车距离"),
  explanation: t(
    `The **stopping distance** is the thinking distance plus the braking distance:

$$d = v_0 t_{\\text{reaction}} + \\frac{v_0^{2}}{2a}.$$

At $20\\ \\mathrm{m/s}$, with a reaction time of $0.7\\ \\mathrm{s}$ and a deceleration of $5\\ \\mathrm{m/s^{2}}$: $14 + 40 = 54\\ \\mathrm{m}$.

> **Watch out.** The car does not slow during the reaction time, so the braking only starts after the thinking distance. Leaving either part out underestimates how far ahead a driver must look.`,
    `**停车距离**等于反应距离加刹车距离：

$$d = v_0 t_{\\text{反应}} + \\frac{v_0^{2}}{2a}.$$

速度为 $20\\ \\mathrm{m/s}$、反应时间为 $0.7\\ \\mathrm{s}$、减速的加速度大小为 $5\\ \\mathrm{m/s^{2}}$ 时：$14 + 40 = 54\\ \\mathrm{m}$。

> **注意。** 反应时间内汽车并不减速，刹车在反应距离之后才开始。漏掉任何一部分，都会低估司机需要提前观察的距离。`,
  ),
  generate(rng) {
    const v0 = Q.of(rng.pick([10, 15, 20, 25, 30, 12]));
    const tr = Q.parse(rng.pick(["0.5", "0.6", "0.7", "0.8", "1"]));
    const a = Q.parse(rng.pick(["4", "5", "6", "7.5"]));
    const think = v0.mul(tr);
    const brake = v0.pow(2).div(Q.of(2).mul(a));
    const d = think.add(brake);
    return quantityProblem({
      prompt: t(
        `A driver moving at $${qty(v0, "m/s")}$ sees a fallen tree ahead. The driver's reaction time is $${qty(tr, "s")}$, and the brakes then decelerate the car at $${qty(a, "m/s^2")}$. What is the stopping distance?`,
        `司机以 $${qty(v0, "m/s")}$ 的速度行驶时看到前方有倒下的树。司机的反应时间为 $${qty(tr, "s")}$，之后刹车使汽车减速，加速度大小为 $${qty(a, "m/s^2")}$。停车距离是多少？`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        {
          value: brake,
          why: t(
            "This is the braking distance only. Add the thinking distance, travelled before the brakes act.",
            "这只是刹车距离。还要加上刹车起作用之前的反应距离。",
          ),
        },
        { value: think, why: t("This is the thinking distance only. Add the braking distance.", "这只是反应距离。还要加上刹车距离。") },
        {
          value: think.add(v0.pow(2).div(a)),
          why: t("The braking distance is $\\frac{v_0^{2}}{2a}$: divide by $2a$.", "刹车距离是 $\\frac{v_0^{2}}{2a}$：要除以 $2a$。"),
        },
      ],
      solution: t(
        `During the reaction time the car keeps its speed: $d_{\\text{think}} = ${show(v0)} \\times ${show(tr)} = ${qty(think, "m")}$. Then it brakes to rest: $d_{\\text{brake}} = \\frac{${show(v0)}^{2}}{2 \\times ${show(a)}} ${approx(brake)} ${qty(brake, "m")}$.

$$d = ${show(think)} + ${show(brake)} ${approx(d)} ${qty(d, "m")}.$$

**Check.** The braking distance is the larger part at this speed, as it is for any speed above $2a\\,t_{\\text{reaction}} = ${show(Q.of(2).mul(a).mul(tr))}\\ \\mathrm{m/s}$. ✓`,
        `反应时间内汽车保持原速：$d_{\\text{反应}} = ${show(v0)} \\times ${show(tr)} = ${qty(think, "m")}$。随后刹车直到静止：$d_{\\text{刹车}} = \\frac{${show(v0)}^{2}}{2 \\times ${show(a)}} ${approx(brake)} ${qty(brake, "m")}$。

$$d = ${show(think)} + ${show(brake)} ${approx(d)} ${qty(d, "m")}.$$

**检验。** 速度超过 $2a\\,t_{\\text{反应}} = ${show(Q.of(2).mul(a).mul(tr))}\\ \\mathrm{m/s}$ 时刹车距离比反应距离长，这里的数据也是如此。✓`,
      ),
    });
  },
};

/** stoppingDistance teaches the thinking, braking and total stopping distances of a vehicle. */
export const stoppingDistance: TopicDef = {
  id: "stopping-distance",
  title: t("Stopping Distance", "停车距离"),
  summary: t(
    "Find the thinking distance, the braking distance and the total stopping distance of a vehicle.",
    "求汽车的反应距离、刹车距离和停车距离。",
  ),
  strand: "mechanics",
  prerequisites: ["equations-of-uniform-acceleration"],
  encompasses: [{ topic: "equations-of-uniform-acceleration", weight: 0.3 }],
  intro: t(
    `A car cannot stop the instant its driver sees danger. First the driver must notice and react, while the car rolls on at full speed; then the brakes slow it, steadily, to rest. The **stopping distance** is the sum of the two parts: the **thinking distance** travelled during the reaction time, and the **braking distance** travelled while braking.

The thinking distance grows in proportion to the speed; the braking distance, $\\frac{v_0^{2}}{2a}$, grows with its square. That is why a little more speed needs a lot more road, why speed limits near schools are low, and why tiredness, alcohol and phones, which lengthen the reaction time, and wet or icy roads, which reduce the deceleration, are so dangerous.

In this lesson we find each part of the stopping distance and add them.`,
    `司机看到危险时，汽车不能立即停下。司机先要察觉并作出反应，这段时间里汽车仍以原速行驶；然后刹车使它匀减速直到静止。**停车距离**是两部分之和：反应时间内行驶的**反应距离**，和刹车过程中行驶的**刹车距离**。

反应距离与速度成正比；刹车距离 $\\frac{v_0^{2}}{2a}$ 与速度的平方成正比。所以速度稍快一点，就需要长得多的路面；所以学校附近限速很低；所以使反应时间变长的疲劳、饮酒和看手机，以及使减速变慢的湿滑或结冰路面，都非常危险。

这节课分别求停车距离的两部分，再把它们相加。`,
  ),
  knowledgePoints: [reactionDistance, brakingDistance, stoppingTotal],
};

const launches = [
  { en: "A ball is thrown straight up", zh: "一个球被竖直向上抛出，" },
  { en: "A stone is thrown vertically upwards", zh: "一块石头被竖直向上抛出，" },
  { en: "A toy rocket leaves the ground going straight up, its fuel already spent,", zh: "一枚燃料已耗尽的玩具火箭竖直向上离开地面，" },
] as const;

const upSpeeds = ["4.9", "9.8", "14.7", "19.6", "24.5", "29.4", "10", "12", "15", "20"];

const timeToTop: KnowledgePointDef = {
  id: "time-to-the-top",
  title: t("Time to reach the top", "上升到最高点的时间"),
  explanation: t(
    `Take upwards as positive. A body thrown up at $v_0$ has the acceleration $-g$, so $v = v_0 - gt$. At the top it stops for an instant, $v = 0$, so

$$t_{\\text{top}} = \\frac{v_0}{g}.$$

A ball thrown up at $19.6\\ \\mathrm{m/s}$ reaches the top after $\\frac{19.6}{9.8} = 2\\ \\mathrm{s}$, and, with no air resistance, lands again after twice that.

> **Watch out.** At the top the velocity is zero but the acceleration is still $g$, downwards: the body does not hover. And $\\frac{2v_0}{g}$ is the time of the whole flight, up and down.`,
    `取向上为正方向。以 $v_0$ 竖直上抛的物体，加速度为 $-g$，所以 $v = v_0 - gt$。在最高点它的速度瞬间为零，$v = 0$，所以

$$t_{\\text{上}} = \\frac{v_0}{g}.$$

以 $19.6\\ \\mathrm{m/s}$ 竖直上抛的球，经过 $\\frac{19.6}{9.8} = 2\\ \\mathrm{s}$ 到达最高点；不计空气阻力时，再经过同样长的时间落回原处。

> **注意。** 在最高点速度为零，但加速度仍是 $g$，方向向下：物体不会悬停。$\\frac{2v_0}{g}$ 是上升和下落的全部时间。`,
  ),
  generate(rng) {
    const what = rng.pick(launches);
    const v0 = Q.parse(rng.cycle(upSpeeds));
    const time = v0.div(g);
    const flight = rng.cycle([false, true, false]);
    const answer = flight ? time.mul(Q.of(2)) : time;
    return quantityProblem({
      prompt: t(
        `${what.en} at $${qty(v0, "m/s")}$. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how long does it take ${flight ? "to come back to where it was thrown from" : "to reach its highest point"}?`,
        `${what.zh}初速度为 $${qty(v0, "m/s")}$。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，它${flight ? "经过多长时间落回抛出点" : "经过多长时间到达最高点"}？`,
      ),
      answer,
      unit: "s",
      mistakes: [
        flight
          ? {
              value: time,
              why: t("This is the time to the top. Coming down takes as long again.", "这是上升到最高点的时间。下落还要同样长的时间。"),
            }
          : {
              value: time.mul(Q.of(2)),
              why: t(
                "This is the time of the whole flight. The top is reached halfway.",
                "这是上升和下落的全部时间。到达最高点只用了一半。",
              ),
            },
        { value: v0.mul(g), why: t("Divide the speed by $g$: $t = \\frac{v_0}{g}$.", "要用速度除以 $g$：$t = \\frac{v_0}{g}$。") },
      ],
      solution: t(
        `With upwards positive, $v = v_0 - gt$, and at the top $v = 0$:

$$t_{\\text{top}} = \\frac{v_0}{g} = \\frac{${show(v0)}}{${show(g)}} ${approx(time)} ${qty(time, "s")}.$$${flight ? `\n\nThe way down mirrors the way up, so the flight lasts $2 \\times ${show(time)} ${approx(answer)} ${qty(answer, "s")}$.` : ""}

**Check.** Each second the body loses $9.8\\ \\mathrm{m/s}$ of its $${show(v0)}\\ \\mathrm{m/s}$, so it stops after $${show(time)}\\ \\mathrm{s}$. ✓`,
        `取向上为正方向，$v = v_0 - gt$，在最高点 $v = 0$：

$$t_{\\text{上}} = \\frac{v_0}{g} = \\frac{${show(v0)}}{${show(g)}} ${approx(time)} ${qty(time, "s")}.$$${flight ? `\n\n下落过程与上升过程对称，所以全程用时 $2 \\times ${show(time)} ${approx(answer)} ${qty(answer, "s")}$。` : ""}

**检验。** 物体每秒失去 $9.8\\ \\mathrm{m/s}$ 的速度，$${show(v0)}\\ \\mathrm{m/s}$ 的速度在 $${show(time)}\\ \\mathrm{s}$ 后减为零。✓`,
      ),
    });
  },
};

const greatestHeight: KnowledgePointDef = {
  id: "greatest-height",
  title: t("Greatest height", "上升的最大高度"),
  explanation: t(
    `At the top $v = 0$, so $v^{2} = v_0^{2} - 2gh$ gives the greatest height:

$$h_{\\max} = \\frac{v_0^{2}}{2g}.$$

A ball thrown up at $14.7\\ \\mathrm{m/s}$ rises $\\frac{14.7^{2}}{2 \\times 9.8} = 11.025\\ \\mathrm{m}$. Throw it twice as fast and it goes four times as high.

> **Watch out.** Square the speed and divide by $2g$: $\\frac{v_0^{2}}{g}$ is twice the height, and $\\frac{v_0}{g}$ is the time to the top, not a height.`,
    `在最高点 $v = 0$，由 $v^{2} = v_0^{2} - 2gh$ 得到上升的最大高度：

$$h_{\\max} = \\frac{v_0^{2}}{2g}.$$

以 $14.7\\ \\mathrm{m/s}$ 竖直上抛的球，上升 $\\frac{14.7^{2}}{2 \\times 9.8} = 11.025\\ \\mathrm{m}$。抛出速度加倍，上升高度变为四倍。

> **注意。** 速度要平方，再除以 $2g$：$\\frac{v_0^{2}}{g}$ 是最大高度的两倍，$\\frac{v_0}{g}$ 是上升时间，不是高度。`,
  ),
  generate(rng) {
    const what = rng.pick(launches);
    const v0 = Q.parse(rng.cycle(upSpeeds));
    const h = v0.pow(2).div(Q.of(2).mul(g));
    return quantityProblem({
      prompt: t(
        `${what.en} at $${qty(v0, "m/s")}$. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how high above the point of release does it rise?`,
        `${what.zh}初速度为 $${qty(v0, "m/s")}$。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，它能上升到抛出点以上多高？`,
      ),
      answer: h,
      unit: "m",
      mistakes: [
        { value: v0.pow(2).div(g), why: t("Divide by $2g$: $h = \\frac{v_0^{2}}{2g}$.", "要除以 $2g$：$h = \\frac{v_0^{2}}{2g}$。") },
        {
          value: v0.div(Q.of(2).mul(g)),
          why: t("Square the speed: $h = \\frac{v_0^{2}}{2g}$.", "速度要平方：$h = \\frac{v_0^{2}}{2g}$。"),
        },
        { value: v0.div(g), why: t("This is the time to the top, in seconds, not the height.", "这是上升时间（单位为秒），不是高度。") },
      ],
      solution: t(
        `At the top $v = 0$, so $0 = v_0^{2} - 2gh$:

$$h = \\frac{v_0^{2}}{2g} = \\frac{${show(v0)}^{2}}{2 \\times ${show(g)}} ${approx(v0.pow(2))} \\frac{${show(v0.pow(2))}}{${show(Q.of(2).mul(g))}} ${approx(h)} ${qty(h, "m")}.$$

**Check.** The rise takes $\\frac{v_0}{g} ${approx(v0.div(g))} ${show(v0.div(g))}\\ \\mathrm{s}$ at an average speed of $\\frac{v_0}{2} = ${show(v0.div(Q.of(2)))}\\ \\mathrm{m/s}$, and $${show(v0.div(Q.of(2)))} \\times ${show(v0.div(g))} ${approx(h)} ${show(h)}\\ \\mathrm{m}$. ✓`,
        `在最高点 $v = 0$，所以 $0 = v_0^{2} - 2gh$：

$$h = \\frac{v_0^{2}}{2g} = \\frac{${show(v0)}^{2}}{2 \\times ${show(g)}} ${approx(v0.pow(2))} \\frac{${show(v0.pow(2))}}{${show(Q.of(2).mul(g))}} ${approx(h)} ${qty(h, "m")}.$$

**检验。** 上升用时 $\\frac{v_0}{g} ${approx(v0.div(g))} ${show(v0.div(g))}\\ \\mathrm{s}$，平均速度为 $\\frac{v_0}{2} = ${show(v0.div(Q.of(2)))}\\ \\mathrm{m/s}$，$${show(v0.div(Q.of(2)))} \\times ${show(v0.div(g))} ${approx(h)} ${show(h)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

const velocityLater: KnowledgePointDef = {
  id: "velocity-of-a-body-thrown-up",
  title: t("Velocity some time after the throw", "抛出一段时间后的速度"),
  explanation: t(
    `With upwards positive, $v = v_0 - gt$ holds for the whole flight, up and down. Before the top $v$ is positive: the body is still rising. After the top $v$ is negative: it is falling.

A ball thrown up at $9.8\\ \\mathrm{m/s}$ has, after $3\\ \\mathrm{s}$, $v = 9.8 - 9.8 \\times 3 = -19.6\\ \\mathrm{m/s}$: it is falling at $19.6\\ \\mathrm{m/s}$.

> **Watch out.** Gravity takes speed away on the way up: $v_0 + gt$ is wrong. And keep the sign: $-19.6\\ \\mathrm{m/s}$ and $19.6\\ \\mathrm{m/s}$ are velocities in opposite directions.`,
    `取向上为正方向，$v = v_0 - gt$ 对上升和下落的全过程都成立。到达最高点之前 $v$ 为正：物体仍在上升；越过最高点后 $v$ 为负：物体在下落。

以 $9.8\\ \\mathrm{m/s}$ 竖直上抛的球，$3\\ \\mathrm{s}$ 后 $v = 9.8 - 9.8 \\times 3 = -19.6\\ \\mathrm{m/s}$：它正以 $19.6\\ \\mathrm{m/s}$ 的速度下落。

> **注意。** 上升时重力使速度减小：$v_0 + gt$ 是错的。还要保留正负号：$-19.6\\ \\mathrm{m/s}$ 和 $19.6\\ \\mathrm{m/s}$ 是方向相反的两个速度。`,
  ),
  generate(rng) {
    const what = rng.pick(launches.slice(0, 2));
    const v0 = Q.parse(rng.pick(["9.8", "14.7", "19.6", "24.5", "29.4", "20", "15"]));
    const time = Q.parse(rng.pick(["0.5", "1", "1.5", "2", "2.5", "3", "4"]));
    const v = v0.sub(g.mul(time));
    const state = v.sign() > 0 ? t("still rising", "仍在上升") : v.sign() < 0 ? t("falling", "在下落") : t("at the top", "在最高点");
    return quantityProblem({
      prompt: t(
        `${what.en} at $${qty(v0, "m/s")}$. Taking upwards as positive, ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, what is its velocity $${qty(time, "s")}$ later?`,
        `${what.zh}初速度为 $${qty(v0, "m/s")}$。取向上为正方向，不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，$${qty(time, "s")}$ 后它的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: v0.add(g.mul(time)),
          why: t(
            "Gravity pulls downwards, against the upward velocity: $v = v_0 - gt$.",
            "重力向下，与向上的速度方向相反：$v = v_0 - gt$。",
          ),
        },
        ...(v.sign() < 0
          ? [
              {
                value: v.neg(),
                why: t(
                  "Past the top the body is falling, so with upwards positive its velocity is negative.",
                  "越过最高点后物体在下落，取向上为正时速度为负。",
                ),
              },
            ]
          : []),
        { value: g.mul(time), why: t("Start from the launch velocity: $v = v_0 - gt$.", "要从初速度算起：$v = v_0 - gt$。") },
      ],
      solution: t(
        `With upwards positive the acceleration is $-g$:

$$v = v_0 - gt = ${show(v0)} - ${show(g)} \\times ${show(time)} = ${qty(v, "m/s")}.$$

The body is ${state.en}.

**Check.** It reaches the top after $\\frac{v_0}{g} ${approx(v0.div(g))} ${show(v0.div(g))}\\ \\mathrm{s}$; at $${show(time)}\\ \\mathrm{s}$ it is ${v.sign() > 0 ? "before" : v.sign() < 0 ? "after" : "at"} that moment, as the sign of $v$ says. ✓`,
        `取向上为正方向，加速度为 $-g$：

$$v = v_0 - gt = ${show(v0)} - ${show(g)} \\times ${show(time)} = ${qty(v, "m/s")}.$$

物体${state["zh-CN"]}。

**检验。** 物体在 $\\frac{v_0}{g} ${approx(v0.div(g))} ${show(v0.div(g))}\\ \\mathrm{s}$ 时到达最高点；$${show(time)}\\ \\mathrm{s}$ ${v.sign() > 0 ? "在这之前" : v.sign() < 0 ? "在这之后" : "正是这一时刻"}，与 $v$ 的正负相符。✓`,
      ),
    });
  },
};

/** thrownUpwards teaches the motion of a body thrown straight up under gravity alone. */
export const thrownUpwards: TopicDef = {
  id: "thrown-upwards",
  title: t("Bodies Thrown Upwards", "竖直上抛运动"),
  summary: t(
    "Find the time to the top, the greatest height and the velocity of a body thrown straight up, ignoring air resistance.",
    "不计空气阻力，求竖直上抛物体上升到最高点的时间、最大高度和任一时刻的速度。",
  ),
  strand: "mechanics",
  prerequisites: ["free-fall"],
  encompasses: [{ topic: "free-fall", weight: 0.3 }],
  intro: t(
    `Throw a ball straight up and it slows, stops for an instant, and falls back into your hand. All the while, with air resistance ignored, its acceleration is the same: $g = 9.8\\ \\mathrm{m/s^{2}}$, downwards. Going up, that acceleration takes speed away; at the top the velocity is zero; coming down, it adds speed again. The way down mirrors the way up: the fall takes as long as the rise, and the ball comes back at the speed it was thrown.

Take **upwards as positive**. Then $a = -g$ for the whole flight, and the equations of uniform acceleration become

$$v = v_0 - gt, \\qquad x = v_0 t - \\tfrac{1}{2}gt^{2}, \\qquad v^{2} = v_0^{2} - 2gx.$$

A negative $v$ means the body is falling; a negative $x$ means it is below the point of release.

In this lesson we find how long a body takes to reach the top, how high it rises, and its velocity at any moment of its flight.`,
    `把球竖直向上抛出，它越来越慢，在最高点瞬间停住，然后落回手中。不计空气阻力时，整个过程中它的加速度都相同：$g = 9.8\\ \\mathrm{m/s^{2}}$，方向竖直向下。上升时，这个加速度使速度减小；在最高点速度为零；下落时，速度又逐渐增大。下落过程与上升过程对称：下落用的时间等于上升用的时间，球落回抛出点时的速度大小等于抛出时的速度大小。

取**向上为正方向**。整个过程中 $a = -g$，匀变速直线运动的公式变为

$$v = v_0 - gt, \\qquad x = v_0 t - \\tfrac{1}{2}gt^{2}, \\qquad v^{2} = v_0^{2} - 2gx.$$

$v$ 为负表示物体在下落；$x$ 为负表示物体在抛出点下方。

这节课求物体上升到最高点的时间、上升的最大高度，以及运动中任一时刻的速度。`,
  ),
  knowledgePoints: [timeToTop, greatestHeight, velocityLater],
};
