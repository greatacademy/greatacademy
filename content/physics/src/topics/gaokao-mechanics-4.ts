import type { KnowledgePointDef } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a fourth set of exam topics of mechanics.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

// Overweight and weightlessness

const liftCases = [
  [50, 2, 3],
  [60, 1, 2],
  [40, 3, 2],
  [70, 2, 1],
  [55, 4, 2],
  [65, 1, 3],
  [45, 2, 4],
  [80, 3, 1],
  [50, "1.5", "2.5"],
  [60, "2.5", "1.5"],
  [75, 2, 2],
  [48, 5, 3],
] as const;

const liftExplanation = t(
  `A person stands on a scale in a lift. The scale reads the **normal force** $N$, and Newton's second law, with up as positive, gives $N - mg = ma$:

- accelerating **upward** (speeding up going up, or slowing down going down): $N = m(g + a) > mg$, **overweight**;
- accelerating **downward** (speeding up going down, or slowing down going up): $N = m(g - a) < mg$, **weightlessness** in part, and fully when $a = g$.

The weight $mg$ itself never changes; only the reading does.

> **Watch out.** Overweight is decided by the direction of the **acceleration**, not of the velocity: a lift slowing down on its way down is overweight.`,
  `人站在电梯里的体重计上。体重计的示数是**支持力** $N$，取向上为正，由牛顿第二定律 $N - mg = ma$：

- 加速度**向上**（向上加速或向下减速）：$N = m(g + a) > mg$，**超重**；
- 加速度**向下**（向下加速或向上减速）：$N = m(g - a) < mg$，**失重**，$a = g$ 时完全失重。

人受到的重力 $mg$ 始终不变，变的只是示数。

> **注意。** 超重还是失重由**加速度**的方向决定，与速度方向无关：向下减速的电梯处于超重状态。`,
);

const liftKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The scale reading in a lift", "电梯中体重计的示数"),
  explanation: liftExplanation,
  generate(rng) {
    const [m, a1, a2] = rng.cycle(liftCases);
    const N1 = n(m).mul(n(10).add(n(a1)));
    const N2 = n(m).mul(n(10).sub(n(a2)));
    return multistep(
      {
        prompt: t(
          `A person of mass $${qty(m, "kg")}$ stands on a scale in a lift. Take $g = 10\\ \\mathrm{m/s^2}$.`,
          `质量为 $${qty(m, "kg")}$ 的人站在电梯里的体重计上。取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              `The lift starts upward with an acceleration of $${qty(a1, "m/s^2")}$. What force does the scale read?`,
              `电梯以 $${qty(a1, "m/s^2")}$ 的加速度向上启动。体重计的示数是多大？`,
            ),
            answer: N1,
            unit: "N",
            mistakes: [
              {
                value: n(m).mul(n(10).sub(n(a1))),
                why: t("The acceleration is upward, so the scale must push harder than the weight.", "加速度向上，支持力要大于重力。"),
              },
            ],
            solution: t(
              `Up is positive. The net force $N - mg$ gives the upward acceleration:

$$N = m(g + a) = ${m}\\times(10 + ${a1}) ${approx(N1)} ${qty(N1, "N")}.$$

**Check.** It is more than the weight $${m * 10}\\ \\mathrm{N}$: overweight. ✓`,
              `取向上为正，合力 $N - mg$ 产生向上的加速度：

$$N = m(g + a) = ${m}\\times(10 + ${a1}) ${approx(N1)} ${qty(N1, "N")}.$$

**检验。** 它大于重力 $${m * 10}\\ \\mathrm{N}$：超重。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `Later, moving upward, the lift slows down at $${qty(a2, "m/s^2")}$. What does the scale read now?`,
              `之后电梯在向上运动中以 $${qty(a2, "m/s^2")}$ 的加速度减速。此时体重计的示数是多大？`,
            ),
            answer: N2,
            unit: "N",
            mistakes: [
              {
                value: n(m).mul(n(10).add(n(a2))),
                why: t("Slowing down on the way up means the acceleration points down.", "向上减速时加速度向下。"),
              },
            ],
            solution: t(
              `Slowing while moving up, the acceleration points **down**, so $mg - N = ma$:

$$N = m(g - a) = ${m}\\times(10 - ${a2}) ${approx(N2)} ${qty(N2, "N")}.$$

**Check.** Less than $${m * 10}\\ \\mathrm{N}$: weightlessness in part, though the lift still moves up. ✓`,
              `向上运动时减速，加速度**向下**，$mg - N = ma$：

$$N = m(g - a) = ${m}\\times(10 - ${a2}) ${approx(N2)} ${qty(N2, "N")}.$$

**检验。** 小于 $${m * 10}\\ \\mathrm{N}$：失重，尽管电梯仍在向上运动。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const readingCases = [
  [50, 600, 2],
  [60, 660, 3],
  [40, 480, 2],
  [70, 840, 1],
  [55, 660, 2],
  [65, 715, 4],
  [45, 585, 2],
  [80, 880, 3],
  [50, 550, 4],
  [60, 780, 1],
  [75, 900, 2],
  [48, 576, 3],
] as const;

const liftHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Motion from the scale reading", "由示数求运动"),
  explanation: liftExplanation,
  generate(rng) {
    const [m, F, time] = rng.cycle(readingCases);
    const a = n(F).div(n(m)).sub(n(10));
    const d = a.mul(n(time * time)).div(n(2));
    return multistep(
      {
        prompt: t(
          `A student of mass $${qty(m, "kg")}$ stands on a scale in a lift that starts from rest. While the lift accelerates, the scale reads $${qty(F, "N")}$. Take $g = 10\\ \\mathrm{m/s^2}$.`,
          `质量为 $${qty(m, "kg")}$ 的同学站在由静止启动的电梯里的体重计上。电梯加速时，体重计的示数为 $${qty(F, "N")}$。取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the size of the lift's acceleration?", "电梯加速度的大小是多少？"),
            answer: a,
            unit: "m/s^2",
            mistakes: [{ value: n(F).div(n(m)), why: t("Gravity acts too: the net force is $N - mg$.", "还有重力：合力是 $N - mg$。") }],
            solution: t(
              `The reading exceeds the weight $${m * 10}\\ \\mathrm{N}$, so the acceleration is upward:

$$a = \\frac{N - mg}{m} = \\frac{${F} - ${m * 10}}{${m}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** Overweight, and the lift starts from rest, so it is going **up**. ✓`,
              `示数大于重力 $${m * 10}\\ \\mathrm{N}$，加速度向上：

$$a = \\frac{N - mg}{m} = \\frac{${F} - ${m * 10}}{${m}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 超重，且电梯由静止启动，所以电梯在**上升**。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `How far does the lift rise in the first $${time}\\ \\mathrm{s}$?`,
              `电梯在最初 $${time}\\ \\mathrm{s}$ 内上升了多高？`,
            ),
            answer: d,
            unit: "m",
            mistakes: [
              {
                value: a.mul(n(time * time)),
                why: t("From rest, $h = \\tfrac{1}{2}at^2$: keep the half.", "由静止开始，$h = \\tfrac{1}{2}at^2$：别漏了二分之一。"),
              },
            ],
            solution: t(
              `Starting from rest with a steady acceleration:

$$h = \\tfrac{1}{2}at^2 = \\tfrac{1}{2}\\times${show(a)}\\times${time}^2 ${approx(d)} ${qty(d, "m")}.$$

**Check.** The speed then is $${show(a.mul(n(time)))}\\ \\mathrm{m/s}$, and the average speed times the time gives the same height. ✓`,
              `由静止开始匀加速：

$$h = \\tfrac{1}{2}at^2 = \\tfrac{1}{2}\\times${show(a)}\\times${time}^2 ${approx(d)} ${qty(d, "m")}.$$

**检验。** 此时速度为 $${show(a.mul(n(time)))}\\ \\mathrm{m/s}$，平均速度乘以时间得到同样的高度。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoOverweightAndWeightlessness asks scale readings in an accelerating lift, and the motion from a reading. */
export const gaokaoOverweightAndWeightlessness = examTopic(
  "gaokao-overweight-and-weightlessness",
  t("Gaokao: Overweight and Weightlessness", "高考：超重与失重"),
  t(
    "Exam questions on a scale in a lift: its reading as the lift speeds up and slows down, and the lift's acceleration and rise from a reading.",
    "电梯中体重计的高考题：电梯加速和减速时的示数，以及由示数求电梯的加速度和上升的高度。",
  ),
  "mechanics",
  ["apparent-weight"],
  [],
  t(
    "The scale reads the normal force, not the weight: the papers ask which way the acceleration points.",
    "体重计显示的是支持力而不是重力：高考考查加速度的方向。",
  ),
  [liftKp, liftHarderKp],
);

// The conical pendulum

const coneAngles = {
  37: { sin: "0.6", cos: "0.8", tan: "0.75", tex: "0.75" },
  53: { sin: "0.8", cos: "0.6", tan: "4/3", tex: "\\tfrac{4}{3}" },
} as const;

const coneCases = [
  ["0.5", 1, 37],
  [1, 2, 37],
  ["0.2", "1.25", 53],
  ["0.4", "0.5", 37],
  [2, "1.5", 53],
  ["0.1", "0.8", 37],
  ["0.3", "2.5", 53],
  ["0.6", "1.6", 37],
  [1, "0.9", 53],
  ["0.8", "1.25", 37],
  ["0.5", "1.2", 53],
  ["0.2", "0.4", 37],
] as const;

const coneExplanation = t(
  `A ball on a string of length $L$ that sweeps out a cone, the string at $\\theta$ to the vertical, moves in a horizontal circle of radius $r = L\\sin\\theta$. Vertically it is in balance; horizontally the net force points to the centre:

$$T\\cos\\theta = mg, \\qquad mg\\tan\\theta = m\\frac{v^2}{r} = m\\omega^2 r.$$

So $T = \\dfrac{mg}{\\cos\\theta}$, $v = \\sqrt{gL\\sin\\theta\\tan\\theta}$ and $\\omega = \\sqrt{\\dfrac{g}{L\\cos\\theta}}$. The period $2\\pi\\sqrt{\\dfrac{L\\cos\\theta}{g}}$ depends only on the height $h = L\\cos\\theta$ of the cone.

> **Watch out.** The radius is $L\\sin\\theta$, not $L$: the ball circles round the axis, not round the point of support.`,
  `长为 $L$ 的细线拴着小球，细线与竖直方向成 $\\theta$ 角扫出一个圆锥，小球在半径 $r = L\\sin\\theta$ 的水平面内做圆周运动。竖直方向受力平衡，水平方向合力指向圆心：

$$T\\cos\\theta = mg, \\qquad mg\\tan\\theta = m\\frac{v^2}{r} = m\\omega^2 r.$$

所以 $T = \\dfrac{mg}{\\cos\\theta}$，$v = \\sqrt{gL\\sin\\theta\\tan\\theta}$，$\\omega = \\sqrt{\\dfrac{g}{L\\cos\\theta}}$。周期 $2\\pi\\sqrt{\\dfrac{L\\cos\\theta}{g}}$ 只取决于圆锥的高 $h = L\\cos\\theta$。

> **注意。** 半径是 $L\\sin\\theta$，不是 $L$：小球绕竖直轴转动，而不是绕悬点转动。`,
);

const coneKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Tension and speed", "拉力与线速度"),
  explanation: coneExplanation,
  generate(rng) {
    const [m, L, deg] = rng.cycle(coneCases);
    const a = coneAngles[deg];
    const T = n(m).mul(n(10)).div(n(a.cos));
    const v = sci(Math.sqrt(10 * Number(L) * n(a.sin).mul(n(a.tan)).toNumber()));
    return multistep(
      {
        prompt: t(
          `A ball of mass $${qty(m, "kg")}$ on a string $${qty(L, "m")}$ long moves in a horizontal circle, the string at $${deg}^\\circ$ to the vertical. Take $g = 10\\ \\mathrm{m/s^2}$, $\\sin37^\\circ = 0.6$ and $\\cos37^\\circ = 0.8$.`,
          `质量为 $${qty(m, "kg")}$ 的小球用长 $${qty(L, "m")}$ 的细线悬挂，在水平面内做匀速圆周运动，细线与竖直方向成 $${deg}^\\circ$ 角。取 $g = 10\\ \\mathrm{m/s^2}$，$\\sin37^\\circ = 0.6$，$\\cos37^\\circ = 0.8$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the tension in the string?", "细线的拉力是多大？"),
            answer: T,
            unit: "N",
            mistakes: [
              {
                value: n(m).mul(n(10)).mul(n(a.cos)),
                why: t(
                  "The vertical part of the tension, $T\\cos\\theta$, balances the weight.",
                  "拉力的竖直分量 $T\\cos\\theta$ 与重力平衡。",
                ),
              },
            ],
            solution: t(
              `Vertically there is no acceleration, so $T\\cos${deg}^\\circ = mg$:

$$T = \\frac{mg}{\\cos${deg}^\\circ} = \\frac{${m}\\times10}{${a.cos}} ${approx(T)} ${qty(T, "N")}.$$

**Check.** It is more than the weight $${show(n(m).mul(n(10)))}\\ \\mathrm{N}$: the string also supplies the centripetal force. ✓`,
              `竖直方向没有加速度，$T\\cos${deg}^\\circ = mg$：

$$T = \\frac{mg}{\\cos${deg}^\\circ} = \\frac{${m}\\times10}{${a.cos}} ${approx(T)} ${qty(T, "N")}.$$

**检验。** 它大于重力 $${show(n(m).mul(n(10)))}\\ \\mathrm{N}$：细线还要提供向心力。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How fast does the ball move?", "小球的线速度是多大？"),
            answer: v,
            unit: "m/s",
            mistakes: [
              {
                value: sci(Math.sqrt(10 * Number(L) * n(a.tan).toNumber())),
                why: t("The radius is $L\\sin\\theta$, not $L$.", "半径是 $L\\sin\\theta$，不是 $L$。"),
              },
            ],
            solution: t(
              `The radius is $r = L\\sin${deg}^\\circ = ${show(n(L).mul(n(a.sin)))}\\ \\mathrm{m}$, and the horizontal net force $mg\\tan${deg}^\\circ$ is the centripetal force:

$$mg\\tan\\theta = \\frac{mv^2}{r} \\quad\\Rightarrow\\quad v = \\sqrt{gr\\tan\\theta} = \\sqrt{10\\times${show(n(L).mul(n(a.sin)))}\\times${a.tex}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** The mass cancels: any ball on the same string at the same angle moves at this speed. ✓`,
              `半径 $r = L\\sin${deg}^\\circ = ${show(n(L).mul(n(a.sin)))}\\ \\mathrm{m}$，水平方向的合力 $mg\\tan${deg}^\\circ$ 提供向心力：

$$mg\\tan\\theta = \\frac{mv^2}{r} \\quad\\Rightarrow\\quad v = \\sqrt{gr\\tan\\theta} = \\sqrt{10\\times${show(n(L).mul(n(a.sin)))}\\times${a.tex}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 质量被约去：同样的线长和角度，任何小球的速度都相同。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const heightCases = ["0.1", "0.2", "0.4", "0.9", "1.6", "0.025", "0.225", "0.625", "2.5", "0.15", "0.3", "1.2"] as const;

const coneHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Angular velocity and the height of the cone", "角速度与圆锥的高"),
  explanation: coneExplanation,
  generate(rng) {
    const h = rng.cycle(heightCases);
    const w = sci(Math.sqrt(10 / Number(h)));
    const period = sci(2 * Math.PI * Math.sqrt(Number(h) / 10));
    return multistep(
      {
        prompt: t(
          `A small ball on a string turns in a horizontal circle as a conical pendulum. Its circle lies $${qty(h, "m")}$ below the point of support. Take $g = 10\\ \\mathrm{m/s^2}$.`,
          `用细线悬挂的小球做圆锥摆运动，其轨迹圆在悬点下方 $${qty(h, "m")}$ 处。取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is its angular velocity?", "小球的角速度是多大？"),
            answer: w,
            unit: "rad/s",
            mistakes: [
              {
                value: sci(10 / Number(h)),
                why: t("$\\omega^2 = \\dfrac{g}{h}$: take the square root.", "$\\omega^2 = \\dfrac{g}{h}$：要开平方。"),
              },
            ],
            solution: t(
              `With $T\\cos\\theta = mg$ and $T\\sin\\theta = m\\omega^2L\\sin\\theta$, dividing gives $\\omega^2 = \\dfrac{g}{L\\cos\\theta} = \\dfrac{g}{h}$:

$$\\omega = \\sqrt{\\frac{g}{h}} = \\sqrt{\\frac{10}{${h}}} ${approx(w)} ${qty(w, "rad/s")}.$$

**Check.** Neither the string's length nor the angle is needed, only the height. ✓`,
              `由 $T\\cos\\theta = mg$ 和 $T\\sin\\theta = m\\omega^2L\\sin\\theta$，相除得 $\\omega^2 = \\dfrac{g}{L\\cos\\theta} = \\dfrac{g}{h}$：

$$\\omega = \\sqrt{\\frac{g}{h}} = \\sqrt{\\frac{10}{${h}}} ${approx(w)} ${qty(w, "rad/s")}.$$

**检验。** 不需要线长和角度，只需要高度。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is its period?", "小球运动的周期是多少？"),
            answer: period,
            unit: "s",
            mistakes: [
              {
                value: sci(Math.PI * Math.sqrt(Number(h) / 10)),
                why: t(
                  "One turn is $2\\pi$ radians: $T = \\dfrac{2\\pi}{\\omega}$.",
                  "转一圈是 $2\\pi$ 弧度：$T = \\dfrac{2\\pi}{\\omega}$。",
                ),
              },
            ],
            solution: t(
              `One turn is $2\\pi$ radians:

$$T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{h}{g}} ${approx(period)} ${qty(period, "s")}.$$

**Check.** It is the period of a simple pendulum of length $h$: the cone's height plays the part of the length. ✓`,
              `转一圈是 $2\\pi$ 弧度：

$$T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{h}{g}} ${approx(period)} ${qty(period, "s")}.$$

**检验。** 它等于摆长为 $h$ 的单摆的周期：圆锥的高相当于摆长。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoConicalPendulum asks the tension, speed, angular velocity and period of a conical pendulum. */
export const gaokaoConicalPendulum = examTopic(
  "gaokao-conical-pendulum",
  t("Gaokao: The Conical Pendulum", "高考：圆锥摆"),
  t(
    "Exam questions on the conical pendulum: the tension and speed at a given angle, and the angular velocity and period from the height of the cone.",
    "圆锥摆的高考题：给定角度时的拉力和线速度，以及由圆锥的高求角速度和周期。",
  ),
  "mechanics",
  ["conical-pendulum"],
  [],
  t(
    "Balance up and down, centripetal force across: the papers ask the tension, the speed and the period.",
    "竖直方向平衡，水平方向提供向心力：高考考查拉力、速度和周期。",
  ),
  [coneKp, coneHarderKp],
);

// Explosions

const blastCases = [
  [3, 1, 10, 10],
  [4, 1, 20, 20],
  [5, 2, 10, 5],
  [2, 1, 10, 30],
  [6, 2, 20, 10],
  [3, 2, 20, 10],
  [4, 3, 10, 20],
  [5, 1, 20, 40],
  [6, 4, 10, 15],
  [8, 2, 15, 20],
  [10, 4, 10, 25],
  [4, 2, 30, 30],
] as const;

const blastExplanation = t(
  `An explosion lasts so short a time that its internal forces far exceed gravity and other outside forces, so **momentum is conserved** through it, as a vector:

$$Mv_0 = m_1v_1 + m_2v_2.$$

Kinetic energy is **not** conserved: chemical energy is released, and the products have more kinetic energy than the shell had. The energy released is the gain:

$$\\Delta E = \\tfrac{1}{2}m_1v_1^2 + \\tfrac{1}{2}m_2v_2^2 - \\tfrac{1}{2}Mv_0^2.$$

> **Watch out.** Choose a positive direction and give each velocity its sign: a piece thrown backwards has a negative velocity.`,
  `爆炸时间极短，内力远大于重力等外力，所以爆炸过程中**动量守恒**（矢量式）：

$$Mv_0 = m_1v_1 + m_2v_2.$$

动能**不**守恒：化学能被释放，碎块的总动能大于爆炸前的动能。释放的能量等于动能的增加量：

$$\\Delta E = \\tfrac{1}{2}m_1v_1^2 + \\tfrac{1}{2}m_2v_2^2 - \\tfrac{1}{2}Mv_0^2.$$

> **注意。** 先规定正方向，每个速度都要带上符号：向后飞出的碎块速度为负。`,
);

const blastKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The speed of the other piece", "另一块的速度"),
  explanation: blastExplanation,
  generate(rng) {
    const [M, m1, v0, u] = rng.cycle(blastCases);
    const m2 = M - m1;
    const v2 = n(M * v0 + m1 * u).div(n(m2));
    const E = n(m1 * u * u)
      .div(n(2))
      .add(n(m2).mul(v2).mul(v2).div(n(2)))
      .sub(n((M * v0 * v0) / 2));
    return multistep(
      {
        prompt: t(
          `A shell of mass $${qty(M, "kg")}$ flies horizontally at $${qty(v0, "m/s")}$ at the top of its path, and bursts into two pieces. The $${qty(m1, "kg")}$ piece flies straight back at $${qty(u, "m/s")}$.`,
          `质量为 $${qty(M, "kg")}$ 的炮弹在最高点以 $${qty(v0, "m/s")}$ 的速度水平飞行时炸成两块，其中 $${qty(m1, "kg")}$ 的一块以 $${qty(u, "m/s")}$ 的速度沿原方向反向飞出。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How fast does the other piece move just after the burst?", "爆炸后瞬间另一块的速度是多大？"),
            answer: v2,
            unit: "m/s",
            mistakes: [
              {
                value: n(M * v0 - m1 * u).div(n(m2)),
                why: t(
                  `The first piece moves backwards: its velocity is $-${u}\\ \\mathrm{m/s}$.`,
                  `第一块向后飞，速度为 $-${u}\\ \\mathrm{m/s}$。`,
                ),
              },
            ],
            solution: t(
              `Take the shell's direction as positive; the back piece has $v_1 = -${u}\\ \\mathrm{m/s}$. Momentum is conserved:

$$${M}\\times${v0} = ${m1}\\times(-${u}) + ${m2}v_2 \\quad\\Rightarrow\\quad v_2 = \\frac{${M * v0} + ${m1 * u}}{${m2}} ${approx(v2)} ${qty(v2, "m/s")}.$$

**Check.** It moves forward faster than the shell did: it carries the forward momentum the back piece gave up. ✓`,
              `取炮弹原运动方向为正，向后的碎块 $v_1 = -${u}\\ \\mathrm{m/s}$。由动量守恒：

$$${M}\\times${v0} = ${m1}\\times(-${u}) + ${m2}v_2 \\quad\\Rightarrow\\quad v_2 = \\frac{${M * v0} + ${m1 * u}}{${m2}} ${approx(v2)} ${qty(v2, "m/s")}.$$

**检验。** 它比炮弹原来飞得更快，承担了向后碎块让出的动量。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much energy does the burst release as kinetic energy?", "爆炸过程中有多少能量转化为动能？"),
            answer: E,
            unit: "J",
            mistakes: [
              {
                value: n(m1 * u * u)
                  .div(n(2))
                  .add(n(m2).mul(v2).mul(v2).div(n(2))),
                why: t("Subtract the kinetic energy the shell already had.", "要减去炮弹原有的动能。"),
              },
            ],
            solution: t(
              `The kinetic energy after the burst less that before:

$$\\Delta E = \\tfrac{1}{2}\\times${m1}\\times${u}^2 + \\tfrac{1}{2}\\times${m2}\\times${show(v2)}^2 - \\tfrac{1}{2}\\times${M}\\times${v0}^2 ${approx(E)} ${qty(E, "J")}.$$

**Check.** It is positive: an explosion adds kinetic energy, unlike a collision. ✓`,
              `爆炸后的总动能减去爆炸前的动能：

$$\\Delta E = \\tfrac{1}{2}\\times${m1}\\times${u}^2 + \\tfrac{1}{2}\\times${m2}\\times${show(v2)}^2 - \\tfrac{1}{2}\\times${M}\\times${v0}^2 ${approx(E)} ${qty(E, "J")}.$$

**检验。** 结果为正：与碰撞不同，爆炸使动能增加。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const splitCases = [
  [1, 2, 60],
  [2, 3, 150],
  [1, 3, 24],
  [3, 2, 60],
  [1, 1, 100],
  [2, 1, 75],
  [1, 4, 40],
  [4, 1, 250],
  [3, 1, 96],
  [1, 2, 300],
  [2, 2, 64],
  [3, 3, 54],
] as const;

const blastHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Pushing apart from rest", "由静止分开"),
  explanation: blastExplanation,
  generate(rng) {
    const [m1, m2, E] = rng.cycle(splitCases);
    // From rest, m1v1 = m2v2 and E = ½m1v1² + ½m2v2², so ½m1v1²(1 + m1/m2) = E.
    const E1 = n(E)
      .mul(n(m2))
      .div(n(m1 + m2));
    const v1 = sci(Math.sqrt((2 * E1.toNumber()) / m1));
    return multistep(
      {
        prompt: t(
          `Two carts of $${qty(m1, "kg")}$ and $${qty(m2, "kg")}$ rest on a smooth track with a compressed spring between them. When it is released, the spring gives up $${qty(E, "J")}$, all as kinetic energy of the carts.`,
          `光滑轨道上静止着质量为 $${qty(m1, "kg")}$ 和 $${qty(m2, "kg")}$ 的两辆小车，中间夹着一根压缩的弹簧。释放后，弹簧的 $${qty(E, "J")}$ 弹性势能全部转化为两车的动能。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(`How much kinetic energy does the $${m1}\\ \\mathrm{kg}$ cart take?`, `$${m1}\\ \\mathrm{kg}$ 的小车获得多少动能？`),
            answer: E1,
            unit: "J",
            mistakes:
              m1 === m2
                ? [{ value: n(E), why: t("Both carts move, so they share the energy.", "两车都运动，要分享能量。") }]
                : [
                    {
                      value: n(E)
                        .mul(n(m1))
                        .div(n(m1 + m2)),
                      why: t(
                        "The lighter cart takes the larger share: $E_k = \\dfrac{p^2}{2m}$ with equal $p$.",
                        "动量大小相等，$E_k = \\dfrac{p^2}{2m}$，质量小的分得多。",
                      ),
                    },
                  ],
            solution: t(
              `From rest the momenta are equal and opposite, $p_1 = p_2$. With $E_k = \\dfrac{p^2}{2m}$, the energies are in the inverse ratio of the masses, $E_1 : E_2 = ${m2} : ${m1}$, so

$$E_1 = \\frac{${m2}}{${m1 + m2}}\\times${E} ${approx(E1)} ${qty(E1, "J")}.$$

**Check.** The other cart takes $${show(n(E).sub(E1))}\\ \\mathrm{J}$, and the two add up to $${E}\\ \\mathrm{J}$. ✓`,
              `由静止分开，两车动量等大反向，$p_1 = p_2$。由 $E_k = \\dfrac{p^2}{2m}$，动能与质量成反比，$E_1 : E_2 = ${m2} : ${m1}$，所以

$$E_1 = \\frac{${m2}}{${m1 + m2}}\\times${E} ${approx(E1)} ${qty(E1, "J")}.$$

**检验。** 另一辆车得到 $${show(n(E).sub(E1))}\\ \\mathrm{J}$，两者之和为 $${E}\\ \\mathrm{J}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How fast does that cart move?", "这辆小车的速度是多大？"),
            answer: v1,
            unit: "m/s",
            mistakes: [
              {
                value: sci(Math.sqrt(E1.toNumber() / m1)),
                why: t(
                  "$E_k = \\tfrac{1}{2}mv^2$: $v = \\sqrt{\\dfrac{2E_k}{m}}$.",
                  "$E_k = \\tfrac{1}{2}mv^2$：$v = \\sqrt{\\dfrac{2E_k}{m}}$。",
                ),
              },
            ],
            solution: t(
              `From its kinetic energy:

$$v_1 = \\sqrt{\\frac{2E_1}{m_1}} = \\sqrt{\\frac{2\\times${show(E1)}}{${m1}}} ${approx(v1)} ${qty(v1, "m/s")}.$$

**Check.** $${m1}\\times${show(v1)}$ equals the other cart's momentum, as it must. ✓`,
              `由它的动能：

$$v_1 = \\sqrt{\\frac{2E_1}{m_1}} = \\sqrt{\\frac{2\\times${show(E1)}}{${m1}}} ${approx(v1)} ${qty(v1, "m/s")}.$$

**检验。** $${m1}\\times${show(v1)}$ 等于另一辆车的动量，理应如此。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoExplosions asks the speed of a fragment and the energy released when a body bursts or pushes apart. */
export const gaokaoExplosions = examTopic(
  "gaokao-explosions",
  t("Gaokao: Explosions and Pushing Apart", "高考：爆炸与反冲"),
  t(
    "Exam questions on explosions: the speed of the second fragment of a shell and the energy released, and how two carts pushed apart by a spring share its energy.",
    "爆炸与反冲的高考题：炮弹另一块的速度和释放的能量，以及弹簧推开的两辆小车怎样分配能量。",
  ),
  "mechanics",
  ["explosions-and-recoil"],
  [],
  t(
    "Momentum kept, kinetic energy gained: the papers ask both, with the signs of the velocities.",
    "动量守恒，动能增加：高考同时考查两者，并注意速度的正负。",
  ),
  [blastKp, blastHarderKp],
);

// A ball thrown up from a height

const throwCases = [
  [10, 15],
  [20, 25],
  [5, 10],
  [15, 20],
  [10, 40],
  [20, 60],
  [5, 30],
  [15, 50],
  [10, 75],
  [25, 30],
  [5, 60],
  [20, 105],
] as const;

const throwExplanation = t(
  `A ball thrown straight up at $v_0$ moves with the constant acceleration $g$ downward the whole time, going up and coming down. Taking up as positive,

$$v = v_0 - gt, \\qquad y = v_0t - \\tfrac{1}{2}gt^2.$$

It rises $\\dfrac{v_0^2}{2g}$ above the point of release in $\\dfrac{v_0}{g}$, and passes that point again, moving down at $v_0$, after $\\dfrac{2v_0}{g}$. Thrown from a height $h$, it reaches the ground when $y = -h$.

> **Watch out.** Treat the whole flight as one motion with $a = -g$; there is no need to split it at the top, provided the signs are kept.`,
  `竖直上抛的小球，上升和下落过程中加速度始终是向下的 $g$。取向上为正，

$$v = v_0 - gt, \\qquad y = v_0t - \\tfrac{1}{2}gt^2.$$

它经 $\\dfrac{v_0}{g}$ 上升到抛出点上方 $\\dfrac{v_0^2}{2g}$ 处，经 $\\dfrac{2v_0}{g}$ 以速度 $v_0$ 向下回到抛出点。从高 $h$ 处抛出时，落地时 $y = -h$。

> **注意。** 可以把全过程当作加速度为 $-g$ 的一个运动处理，不必在最高点分段，但符号要正确。`,
);

const throwKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Highest point and time of flight", "最大高度与运动时间"),
  explanation: throwExplanation,
  generate(rng) {
    const [v0, h] = rng.cycle(throwCases);
    const top = n(h).add(n((v0 * v0) / 20));
    const root = Math.sqrt(v0 * v0 + 20 * h);
    const time = n((v0 + root) / 10);
    return multistep(
      {
        prompt: t(
          `A ball is thrown straight up at $${qty(v0, "m/s")}$ from the edge of a roof $${qty(h, "m")}$ high, and falls past the roof to the ground. Ignore air resistance and take $g = 10\\ \\mathrm{m/s^2}$.`,
          `从高 $${qty(h, "m")}$ 的楼顶边缘以 $${qty(v0, "m/s")}$ 的速度竖直向上抛出一个小球，小球越过楼顶落到地面。不计空气阻力，取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How high above the ground does it rise?", "小球离地面的最大高度是多少？"),
            answer: top,
            unit: "m",
            mistakes: [
              {
                value: n((v0 * v0) / 20),
                why: t("That is the rise above the roof: add the roof's height.", "那是在楼顶上方上升的高度：还要加上楼高。"),
              },
            ],
            solution: t(
              `At the top $v = 0$, so it rises $\\dfrac{v_0^2}{2g} = \\dfrac{${v0}^2}{20} = ${(v0 * v0) / 20}\\ \\mathrm{m}$ above the roof, and

$$H = ${h} + ${(v0 * v0) / 20} ${approx(top)} ${qty(top, "m")}.$$

**Check.** It took $\\dfrac{v_0}{g} = ${v0 / 10}\\ \\mathrm{s}$ to get there. ✓`,
              `最高点 $v = 0$，小球在楼顶上方上升 $\\dfrac{v_0^2}{2g} = \\dfrac{${v0}^2}{20} = ${(v0 * v0) / 20}\\ \\mathrm{m}$，所以

$$H = ${h} + ${(v0 * v0) / 20} ${approx(top)} ${qty(top, "m")}.$$

**检验。** 到达最高点用时 $\\dfrac{v_0}{g} = ${v0 / 10}\\ \\mathrm{s}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long after the throw does it hit the ground?", "抛出后经过多长时间落地？"),
            answer: time,
            unit: "s",
            mistakes: [
              {
                value: n(v0 / 5),
                why: t(
                  "That is when it passes the roof again; it still has to fall the height of the roof.",
                  "那是回到楼顶的时刻；它还要下落楼的高度。",
                ),
              },
            ],
            solution: t(
              `With up positive, the ground is at $y = -${h}\\ \\mathrm{m}$:

$$-${h} = ${v0}t - 5t^2 \\quad\\Rightarrow\\quad 5t^2 - ${v0}t - ${h} = 0,$$

whose positive root is $t = \\dfrac{${v0} + \\sqrt{${v0 * v0} + ${20 * h}}}{10} ${approx(time)} ${qty(time, "s")}$.

**Check.** From the top, $${show(top)}\\ \\mathrm{m}$ of free fall takes $${(root / 10).toString()}\\ \\mathrm{s}$, and $${v0 / 10} + ${root / 10} = ${show(time)}$. ✓`,
              `取向上为正，地面在 $y = -${h}\\ \\mathrm{m}$ 处：

$$-${h} = ${v0}t - 5t^2 \\quad\\Rightarrow\\quad 5t^2 - ${v0}t - ${h} = 0,$$

取正根 $t = \\dfrac{${v0} + \\sqrt{${v0 * v0} + ${20 * h}}}{10} ${approx(time)} ${qty(time, "s")}$。

**检验。** 从最高点自由下落 $${show(top)}\\ \\mathrm{m}$ 用时 $${(root / 10).toString()}\\ \\mathrm{s}$，$${v0 / 10} + ${root / 10} = ${show(time)}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const throwHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Speed at the ground and time above the roof", "落地速度与在楼顶上方的时间"),
  explanation: throwExplanation,
  generate(rng) {
    const [v0, h] = rng.cycle(throwCases);
    const vg = n(Math.sqrt(v0 * v0 + 20 * h));
    const above = n(v0 / 5);
    return multistep(
      {
        prompt: t(
          `From a balcony $${qty(h, "m")}$ above the ground, a ball is thrown straight up at $${qty(v0, "m/s")}$, and later lands on the ground below. Ignore air resistance and take $g = 10\\ \\mathrm{m/s^2}$.`,
          `从离地 $${qty(h, "m")}$ 高的阳台以 $${qty(v0, "m/s")}$ 的速度竖直向上抛出一个小球，小球最后落到下方地面。不计空气阻力，取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How fast is it moving when it lands?", "小球落地时的速度是多大？"),
            answer: vg,
            unit: "m/s",
            mistakes: [
              {
                value: sci(Math.sqrt(20 * h)),
                why: t("It falls from the balcony already moving down at $v_0$.", "它回到阳台时已经以 $v_0$ 向下运动。"),
              },
            ],
            solution: t(
              `The whole flight has $a = -g$, and the displacement is $-${h}\\ \\mathrm{m}$, so $v^2 = v_0^2 + 2gh$:

$$v = \\sqrt{${v0}^2 + 2\\times10\\times${h}} ${approx(vg)} ${qty(vg, "m/s")}.$$

**Check.** Energy agrees: $\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}mv_0^2 + mgh$, whatever the direction of the throw. ✓`,
              `全过程加速度为 $-g$，位移为 $-${h}\\ \\mathrm{m}$，所以 $v^2 = v_0^2 + 2gh$：

$$v = \\sqrt{${v0}^2 + 2\\times10\\times${h}} ${approx(vg)} ${qty(vg, "m/s")}.$$

**检验。** 由能量守恒 $\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}mv_0^2 + mgh$，与抛出的方向无关。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("For how long is it above the balcony?", "小球在阳台上方运动了多长时间？"),
            answer: above,
            unit: "s",
            mistakes: [
              {
                value: n(v0 / 10),
                why: t("That is only the way up; the way down takes as long again.", "那只是上升的时间；下落回来还要同样长的时间。"),
              },
            ],
            solution: t(
              `It is above the balcony from the throw until it passes the balcony again, moving down at $${v0}\\ \\mathrm{m/s}$. Up and down take equal times:

$$t = \\frac{2v_0}{g} = \\frac{2\\times${v0}}{10} ${approx(above)} ${qty(above, "s")}.$$

**Check.** At that time $y = ${v0}t - 5t^2 = 0$. ✓`,
              `从抛出到再次经过阳台（以 $${v0}\\ \\mathrm{m/s}$ 向下），小球都在阳台上方。上升和下落用时相等：

$$t = \\frac{2v_0}{g} = \\frac{2\\times${v0}}{10} ${approx(above)} ${qty(above, "s")}.$$

**检验。** 此时 $y = ${v0}t - 5t^2 = 0$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoThrownUpFromAHeight asks a ball thrown straight up from a roof: its highest point, time of flight and landing speed. */
export const gaokaoThrownUpFromAHeight = examTopic(
  "gaokao-thrown-up-from-a-height",
  t("Gaokao: Thrown Up from a Height", "高考：从高处竖直上抛"),
  t(
    "Exam questions on a ball thrown straight up from a roof: the highest point above the ground, the time to land, the landing speed and the time above the roof.",
    "从高处竖直上抛的高考题：离地的最大高度、落地时间、落地速度以及在楼顶上方运动的时间。",
  ),
  "mechanics",
  ["thrown-upwards"],
  [],
  t(
    "One motion, one acceleration, careful signs: the papers ask when and how fast it lands.",
    "一个运动、一个加速度、注意符号：高考考查何时落地、落地多快。",
  ),
  [throwKp, throwHarderKp],
);

// A car over a bridge

const bridgeCases = [
  [1000, 40, 10],
  [1200, 50, 15],
  [800, 20, 10],
  [1500, 90, 20],
  [2000, 40, 15],
  [1000, 100, 20],
  [1200, 30, 12],
  [800, 50, 10],
  [1500, 40, 10],
  [2000, 90, 15],
  [1600, 160, 20],
  [900, 25, 10],
] as const;

const bridgeExplanation = t(
  `A car at the top of an **arched bridge** of radius $R$ moves on a circle whose centre is below it. The net force points down, to the centre:

$$mg - N = m\\frac{v^2}{R}, \\qquad N = m\\left(g - \\frac{v^2}{R}\\right) < mg.$$

The car presses less on the bridge, and at $v = \\sqrt{gR}$ not at all: it would leave the road. At the bottom of a **dip** the centre is above, and $N = m\\left(g + \\dfrac{v^2}{R}\\right) > mg$, which is why dips wear tyres.

> **Watch out.** Write the net force **towards the centre**: at a hump it is $mg - N$, in a dip $N - mg$.`,
  `汽车在半径为 $R$ 的**拱形桥**顶端时，做圆周运动的圆心在它下方，合力向下指向圆心：

$$mg - N = m\\frac{v^2}{R}, \\qquad N = m\\left(g - \\frac{v^2}{R}\\right) < mg.$$

汽车对桥的压力减小，$v = \\sqrt{gR}$ 时压力为零，汽车将离开桥面。在**凹形路面**最低点，圆心在上方，$N = m\\left(g + \\dfrac{v^2}{R}\\right) > mg$，所以凹路面对轮胎损伤大。

> **注意。** 合力要沿**指向圆心**的方向写：拱桥顶是 $mg - N$，凹路底是 $N - mg$。`,
);

const bridgeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("At the top of an arched bridge", "拱形桥顶端"),
  explanation: bridgeExplanation,
  generate(rng) {
    const [m, R, v] = rng.cycle(bridgeCases);
    const N = n(m).mul(n(10).sub(n(v * v).div(n(R))));
    const vmax = sci(Math.sqrt(10 * R));
    return multistep(
      {
        prompt: t(
          `A car of mass $${qty(m, "kg")}$ drives over an arched bridge whose top is a circular arc of radius $${qty(R, "m")}$. Take $g = 10\\ \\mathrm{m/s^2}$.`,
          `质量为 $${qty(m, "kg")}$ 的汽车驶过拱形桥，桥顶是半径为 $${qty(R, "m")}$ 的圆弧。取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              `With what force does the car press on the top of the bridge at $${qty(v, "m/s")}$?`,
              `汽车以 $${qty(v, "m/s")}$ 的速度通过桥顶时对桥面的压力是多大？`,
            ),
            answer: N,
            unit: "N",
            mistakes: [
              {
                value: n(m).mul(n(10).add(n(v * v).div(n(R)))),
                why: t("At a hump the centre is below: $mg - N = \\dfrac{mv^2}{R}$.", "拱桥顶端圆心在下方：$mg - N = \\dfrac{mv^2}{R}$。"),
              },
            ],
            solution: t(
              `The net force, down to the centre, is $mg - N = \\dfrac{mv^2}{R}$:

$$N = m\\left(g - \\frac{v^2}{R}\\right) = ${m}\\times\\left(10 - \\frac{${v * v}}{${R}}\\right) ${approx(N)} ${qty(N, "N")},$$

and by Newton's third law the car presses on the bridge with the same force.

**Check.** It is less than the weight $${m * 10}\\ \\mathrm{N}$. ✓`,
              `指向圆心（向下）的合力 $mg - N = \\dfrac{mv^2}{R}$：

$$N = m\\left(g - \\frac{v^2}{R}\\right) = ${m}\\times\\left(10 - \\frac{${v * v}}{${R}}\\right) ${approx(N)} ${qty(N, "N")},$$

由牛顿第三定律，汽车对桥面的压力也是这么大。

**检验。** 它小于重力 $${m * 10}\\ \\mathrm{N}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("Above what speed would the car leave the road at the top?", "汽车在桥顶的速度超过多大时会离开桥面？"),
            answer: vmax,
            unit: "m/s",
            mistakes: [{ value: n(10 * R), why: t("$v^2 = gR$: take the square root.", "$v^2 = gR$：要开平方。") }],
            solution: t(
              `It leaves the road when $N = 0$, so gravity alone supplies the centripetal force, $mg = \\dfrac{mv^2}{R}$:

$$v = \\sqrt{gR} = \\sqrt{10\\times${R}} ${approx(vmax)} ${qty(vmax, "m/s")}.$$

**Check.** It is more than $${v}\\ \\mathrm{m/s}$, so the car in the first part stayed on the road. ✓`,
              `$N = 0$ 时汽车将离开桥面，此时重力恰好提供向心力，$mg = \\dfrac{mv^2}{R}$：

$$v = \\sqrt{gR} = \\sqrt{10\\times${R}} ${approx(vmax)} ${qty(vmax, "m/s")}.$$

**检验。** 它大于 $${v}\\ \\mathrm{m/s}$，所以第一问中汽车没有离开桥面。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const dipCases = [
  [1000, 40, 10, 15000],
  [1200, 50, 10, 18000],
  [800, 20, 6, 12000],
  [1500, 90, 15, 20000],
  [2000, 40, 10, 30000],
  [1000, 100, 20, 18000],
  [1200, 30, 9, 20400],
  [800, 50, 10, 11200],
  [1500, 40, 8, 22500],
  [2000, 90, 15, 26000],
  [1600, 160, 20, 25600],
  [900, 25, 5, 13500],
] as const;

const bridgeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("At the bottom of a dip", "凹形路面最低点"),
  explanation: bridgeExplanation,
  generate(rng) {
    const [m, R, v, Nmax] = rng.cycle(dipCases);
    const N = n(m).mul(n(10).add(n(v * v).div(n(R))));
    const vmax = sci(Math.sqrt((Nmax / m - 10) * R));
    return multistep(
      {
        prompt: t(
          `A truck of mass $${qty(m, "kg")}$ drives through a dip whose bottom is a circular arc of radius $${qty(R, "m")}$. Its tyres can safely take a total force of $${qty(Nmax, "N")}$ from the road. Take $g = 10\\ \\mathrm{m/s^2}$.`,
          `质量为 $${qty(m, "kg")}$ 的货车驶过凹形路面，路面最低处是半径为 $${qty(R, "m")}$ 的圆弧。轮胎能安全承受的路面支持力为 $${qty(Nmax, "N")}$。取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              `What force does the road exert at the bottom at $${qty(v, "m/s")}$?`,
              `货车以 $${qty(v, "m/s")}$ 的速度经过最低点时路面的支持力是多大？`,
            ),
            answer: N,
            unit: "N",
            mistakes: [
              {
                value: n(m).mul(n(10).sub(n(v * v).div(n(R)))),
                why: t("In a dip the centre is above: $N - mg = \\dfrac{mv^2}{R}$.", "凹路面的圆心在上方：$N - mg = \\dfrac{mv^2}{R}$。"),
              },
            ],
            solution: t(
              `The net force, up to the centre, is $N - mg = \\dfrac{mv^2}{R}$:

$$N = m\\left(g + \\frac{v^2}{R}\\right) = ${m}\\times\\left(10 + \\frac{${v * v}}{${R}}\\right) ${approx(N)} ${qty(N, "N")}.$$

**Check.** It is more than the weight $${m * 10}\\ \\mathrm{N}$: the road must also bend the truck's path upward. ✓`,
              `指向圆心（向上）的合力 $N - mg = \\dfrac{mv^2}{R}$：

$$N = m\\left(g + \\frac{v^2}{R}\\right) = ${m}\\times\\left(10 + \\frac{${v * v}}{${R}}\\right) ${approx(N)} ${qty(N, "N")}.$$

**检验。** 它大于重力 $${m * 10}\\ \\mathrm{N}$：路面还要使货车的运动方向向上弯曲。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the greatest safe speed through the dip?", "货车安全通过凹形路面的最大速度是多少？"),
            answer: vmax,
            unit: "m/s",
            mistakes: [
              {
                value: sci(Math.sqrt((Nmax / m) * R)),
                why: t("The road must hold up the weight too: subtract $mg$.", "路面还要托住重力：要减去 $mg$。"),
              },
            ],
            solution: t(
              `At the limit $N_{\\max} - mg = \\dfrac{mv^2}{R}$:

$$v = \\sqrt{\\left(\\frac{N_{\\max}}{m} - g\\right)R} = \\sqrt{\\left(\\frac{${Nmax}}{${m}} - 10\\right)\\times${R}} ${approx(vmax)} ${qty(vmax, "m/s")}.$$

**Check.** Faster means a larger force from the road, so this is the upper limit. ✓`,
              `达到极限时 $N_{\\max} - mg = \\dfrac{mv^2}{R}$：

$$v = \\sqrt{\\left(\\frac{N_{\\max}}{m} - g\\right)R} = \\sqrt{\\left(\\frac{${Nmax}}{${m}} - 10\\right)\\times${R}} ${approx(vmax)} ${qty(vmax, "m/s")}.$$

**检验。** 速度越大，路面的支持力越大，所以这是速度的上限。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoCarOverABridge asks the forces on a car at the top of a hump and the bottom of a dip, and the limiting speeds. */
export const gaokaoCarOverABridge = examTopic(
  "gaokao-car-over-a-bridge",
  t("Gaokao: A Car over a Bridge", "高考：汽车过拱桥"),
  t(
    "Exam questions on a car over an arched bridge and through a dip: the force between car and road, the speed at which it leaves the road, and the greatest safe speed through a dip.",
    "汽车过拱形桥和凹形路面的高考题：车与路面间的压力、离开桥面的速度，以及安全通过凹形路面的最大速度。",
  ),
  "mechanics",
  ["vertical-circles"],
  [],
  t(
    "Lighter over a hump, heavier in a dip: the papers ask the force and the limiting speed.",
    "过拱桥变“轻”，过凹路变“重”：高考考查压力和极限速度。",
  ),
  [bridgeKp, bridgeHarderKp],
);

// A block on a rough incline

const slideCases = [
  ["0.25", 2],
  ["0.5", 4],
  ["0.125", 1],
  ["0.375", "2.5"],
  ["0.25", 8],
  ["0.5", 9],
  ["0.125", 4],
  ["0.375", 6],
  ["0.25", "4.5"],
  ["0.5", 1],
  ["0.625", 4],
  ["0.625", 16],
] as const;

const slopeExplanation = t(
  `A block on an incline at $\\theta$ has gravity's component $mg\\sin\\theta$ along the slope, and presses on it with $N = mg\\cos\\theta$, so sliding friction is $\\mu mg\\cos\\theta$, always **against the motion**:

- sliding **down**: $a = g(\\sin\\theta - \\mu\\cos\\theta)$, if $\\mu < \\tan\\theta$;
- sliding **up**: $a = g(\\sin\\theta + \\mu\\cos\\theta)$, slowing down, since friction now acts down the slope with gravity.

At the top of its slide up, it stays put if $\\mu \\ge \\tan\\theta$; otherwise it slides back down, with the smaller acceleration.

> **Watch out.** Friction changes direction when the motion does: the accelerations up and down the slope differ.`,
  `倾角为 $\\theta$ 的斜面上的物块，重力沿斜面的分力为 $mg\\sin\\theta$，对斜面的压力 $N = mg\\cos\\theta$，滑动摩擦力为 $\\mu mg\\cos\\theta$，方向总与**相对运动方向相反**：

- **下滑**：$a = g(\\sin\\theta - \\mu\\cos\\theta)$（要求 $\\mu < \\tan\\theta$）；
- **上滑**：$a = g(\\sin\\theta + \\mu\\cos\\theta)$，做减速运动，此时摩擦力与重力分力都沿斜面向下。

上滑到最高点时，若 $\\mu \\ge \\tan\\theta$ 就静止；否则以较小的加速度滑下。

> **注意。** 运动方向改变时摩擦力方向也改变：上滑和下滑的加速度不同。`,
);

const slopeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Sliding down from rest", "由静止下滑"),
  explanation: slopeExplanation,
  generate(rng) {
    const [mu, L] = rng.cycle(slideCases.filter(([m]) => Number(m) < 0.75));
    const a = n(6).sub(n(mu).mul(n(8)));
    const v = sci(Math.sqrt(2 * a.toNumber() * Number(L)));
    return multistep(
      {
        prompt: t(
          `A block slides from rest down an incline at $37^\\circ$, a distance of $${qty(L, "m")}$ along it. The coefficient of sliding friction is $${mu}$. Take $g = 10\\ \\mathrm{m/s^2}$, $\\sin37^\\circ = 0.6$, $\\cos37^\\circ = 0.8$.`,
          `物块从倾角为 $37^\\circ$ 的斜面上由静止下滑，沿斜面滑行 $${qty(L, "m")}$。动摩擦因数为 $${mu}$。取 $g = 10\\ \\mathrm{m/s^2}$，$\\sin37^\\circ = 0.6$，$\\cos37^\\circ = 0.8$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is its acceleration?", "物块的加速度是多大？"),
            answer: a,
            unit: "m/s^2",
            mistakes: [
              {
                value: n(6).sub(n(mu).mul(n(10))),
                why: t("The normal force is $mg\\cos\\theta$, not $mg$.", "压力是 $mg\\cos\\theta$，不是 $mg$。"),
              },
            ],
            solution: t(
              `Along the slope, gravity's component down less friction up:

$$a = g(\\sin37^\\circ - \\mu\\cos37^\\circ) = 10\\times(0.6 - ${mu}\\times0.8) ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** Less than $g\\sin37^\\circ = 6\\ \\mathrm{m/s^2}$, the frictionless value. ✓`,
              `沿斜面方向，重力分力向下，摩擦力向上：

$$a = g(\\sin37^\\circ - \\mu\\cos37^\\circ) = 10\\times(0.6 - ${mu}\\times0.8) ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 小于无摩擦时的 $g\\sin37^\\circ = 6\\ \\mathrm{m/s^2}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How fast is it moving at the end?", "滑行结束时物块的速度是多大？"),
            answer: v,
            unit: "m/s",
            mistakes: [
              {
                value: sci(Math.sqrt(2 * 6 * Number(L))),
                why: t("Friction slows it: use the acceleration with friction.", "摩擦力使它变慢：要用有摩擦时的加速度。"),
              },
            ],
            solution: t(
              `From rest, $v^2 = 2aL$:

$$v = \\sqrt{2\\times${show(a)}\\times${L}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** By the work–energy theorem, $\\tfrac{1}{2}mv^2 = mgL\\sin\\theta - \\mu mgL\\cos\\theta$, the same. ✓`,
              `由静止开始，$v^2 = 2aL$：

$$v = \\sqrt{2\\times${show(a)}\\times${L}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 由动能定理 $\\tfrac{1}{2}mv^2 = mgL\\sin\\theta - \\mu mgL\\cos\\theta$，结果相同。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const pushCases = [
  ["0.25", 8],
  ["0.5", 10],
  ["0.125", 4],
  ["0.375", 6],
  ["0.25", 12],
  ["0.5", 5],
  ["0.125", 8],
  ["0.375", 9],
  ["0.25", 4],
  ["0.5", 15],
  ["0.625", 11],
  ["0.625", 22],
] as const;

const slopeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Sent up the slope", "冲上斜面"),
  explanation: slopeExplanation,
  generate(rng) {
    const [mu, v0] = rng.cycle(pushCases);
    const aUp = n(6).add(n(mu).mul(n(8)));
    const s = n(v0 * v0).div(aUp.mul(n(2)));
    const aDown = n(6).sub(n(mu).mul(n(8)));
    const back = sci(Math.sqrt(2 * aDown.toNumber() * s.toNumber()));
    return multistep(
      {
        prompt: t(
          `A block is sent up an incline at $37^\\circ$ with a speed of $${qty(v0, "m/s")}$. The coefficient of sliding friction is $${mu}$. Take $g = 10\\ \\mathrm{m/s^2}$, $\\sin37^\\circ = 0.6$, $\\cos37^\\circ = 0.8$.`,
          `物块以 $${qty(v0, "m/s")}$ 的初速度冲上倾角为 $37^\\circ$ 的斜面，动摩擦因数为 $${mu}$。取 $g = 10\\ \\mathrm{m/s^2}$，$\\sin37^\\circ = 0.6$，$\\cos37^\\circ = 0.8$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How far up the slope does it slide?", "物块沿斜面上滑的最大距离是多少？"),
            answer: s,
            unit: "m",
            mistakes: [
              {
                value: n(v0 * v0).div(aDown.mul(n(2))),
                why: t(
                  "Going up, friction acts down the slope with gravity: $a = g(\\sin\\theta + \\mu\\cos\\theta)$.",
                  "上滑时摩擦力与重力分力都沿斜面向下：$a = g(\\sin\\theta + \\mu\\cos\\theta)$。",
                ),
              },
            ],
            solution: t(
              `Going up, both gravity's component and friction act down the slope:

$$a = g(\\sin37^\\circ + \\mu\\cos37^\\circ) = 10\\times(0.6 + ${mu}\\times0.8) = ${show(aUp)}\\ \\mathrm{m/s^2},$$

so it stops after $s = \\dfrac{v_0^2}{2a} = \\dfrac{${v0 * v0}}{2\\times${show(aUp)}} ${approx(s)} ${qty(s, "m")}$.

**Check.** It goes less far than without friction, $\\dfrac{${v0 * v0}}{12}\\ \\mathrm{m}$. ✓`,
              `上滑时重力分力和摩擦力都沿斜面向下：

$$a = g(\\sin37^\\circ + \\mu\\cos37^\\circ) = 10\\times(0.6 + ${mu}\\times0.8) = ${show(aUp)}\\ \\mathrm{m/s^2},$$

所以滑行 $s = \\dfrac{v_0^2}{2a} = \\dfrac{${v0 * v0}}{2\\times${show(aUp)}} ${approx(s)} ${qty(s, "m")}$ 后停下。

**检验。** 比无摩擦时的 $\\dfrac{${v0 * v0}}{12}\\ \\mathrm{m}$ 短。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "It then slides back. How fast is it moving when it returns to its starting point?",
              "之后物块滑回。它回到出发点时的速度是多大？",
            ),
            answer: back,
            unit: "m/s",
            mistakes: [
              {
                value: n(v0),
                why: t("Friction takes energy both ways: it returns slower than it left.", "上滑和下滑都有摩擦生热：回来时比出发时慢。"),
              },
            ],
            solution: t(
              `Since $\\mu = ${mu} < \\tan37^\\circ = 0.75$, it slides back, now with friction up the slope:

$$a' = g(\\sin37^\\circ - \\mu\\cos37^\\circ) = ${show(aDown)}\\ \\mathrm{m/s^2}, \\qquad v = \\sqrt{2a's} = \\sqrt{2\\times${show(aDown)}\\times${show(s)}} ${approx(back)} ${qty(back, "m/s")}.$$

**Check.** It is less than $${v0}\\ \\mathrm{m/s}$, as friction has turned some energy into heat. ✓`,
              `由于 $\\mu = ${mu} < \\tan37^\\circ = 0.75$，物块会滑下，此时摩擦力沿斜面向上：

$$a' = g(\\sin37^\\circ - \\mu\\cos37^\\circ) = ${show(aDown)}\\ \\mathrm{m/s^2}, \\qquad v = \\sqrt{2a's} = \\sqrt{2\\times${show(aDown)}\\times${show(s)}} ${approx(back)} ${qty(back, "m/s")}.$$

**检验。** 它小于 $${v0}\\ \\mathrm{m/s}$，因为摩擦把一部分能量变成了内能。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoBlockOnARoughIncline asks a block sliding down a rough incline, and one sent up it and sliding back. */
export const gaokaoBlockOnARoughIncline = examTopic(
  "gaokao-block-on-a-rough-incline",
  t("Gaokao: A Block on a Rough Incline", "高考：粗糙斜面上的物块"),
  t(
    "Exam questions on a block on a rough incline: its acceleration and speed sliding down from rest, and how far it goes when sent up and how fast it returns.",
    "粗糙斜面上物块的高考题：由静止下滑的加速度和速度，以及冲上斜面的距离和滑回出发点时的速度。",
  ),
  "mechanics",
  ["slopes-with-friction"],
  [],
  t(
    "Friction turns round with the motion: the papers send the block up and bring it back down.",
    "摩擦力随运动方向改变：高考让物块冲上去再滑下来。",
  ),
  [slopeKp, slopeHarderKp],
);
