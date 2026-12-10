import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a second set of exam topics of mechanics and waves, calculations in parts in the style of the papers.

const n = (x: number | string): Q => toQ(String(x));
const g = n(10);
const half = n("0.5");

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

/** sq is √x to ten significant figures. */
const sq = (x: Q): Q => sci(Math.sqrt(x.toNumber()));

// Connected bodies

const linkCases = [
  [2, 1, "0.2"],
  [3, 2, "0.2"],
  [4, 1, "0.1"],
  [1, 1, "0.5"],
  [2, 2, "0.5"],
  [3, 1, "0.1"],
  [4, 2, "0.25"],
  [1, "0.5", "0.2"],
  [5, 3, "0.4"],
  [2, 3, "0.5"],
  [3, 3, "0.5"],
  [6, 2, "0.2"],
] as const;

const linkExplanation = t(
  `A block $A$ on a rough table is tied by a light string over a smooth pulley to a hanging block $B$. Treated as **one system** along the string, the driving force is $B$'s weight and the resisting force is $A$'s friction:

$$a = \\frac{m_Bg - \\mu m_Ag}{m_A + m_B}.$$

To find the tension, **isolate** one body: for $B$, $m_Bg - T = m_Ba$. When $B$ lands, the string goes slack, and $A$ slides on alone, slowing at $\\mu g$.

> **Watch out.** The tension is not $m_Bg$: $B$ is accelerating, so the string pulls on it with less than its weight.`,
  `粗糙水平桌面上的物块 $A$ 通过跨过光滑定滑轮的轻绳与悬挂的物块 $B$ 相连。沿绳把两者看作**整体**，动力是 $B$ 的重力，阻力是 $A$ 受的摩擦力：

$$a = \\frac{m_Bg - \\mu m_Ag}{m_A + m_B}.$$

求绳的拉力时要**隔离**一个物体：对 $B$，$m_Bg - T = m_Ba$。$B$ 落地后绳子松弛，$A$ 单独滑行，减速度为 $\\mu g$。

> **注意。** 拉力不等于 $m_Bg$：$B$ 在加速下降，绳对它的拉力小于它的重力。`,
);

const linkScene = (mA: number, mB: number | string, mu: string, h?: number | string): Text =>
  t(
    `Block $A$ of mass $${qty(mA, "kg")}$ rests on a horizontal table, the coefficient of friction between them being $\\mu = ${mu}$. A light string runs from $A$ over a smooth pulley at the table's edge to a hanging block $B$ of mass $${qty(mB, "kg")}$${h === undefined ? "" : `, which is $${qty(h, "m")}$ above the floor`}. The blocks are released from rest. Take $g = ${qty(10, "m/s^2")}$.`,
    `质量为 $${qty(mA, "kg")}$ 的物块 $A$ 放在水平桌面上，与桌面间的动摩擦因数 $\\mu = ${mu}$。轻绳一端系 $A$，跨过桌边的光滑定滑轮，另一端挂质量为 $${qty(mB, "kg")}$ 的物块 $B$${h === undefined ? "" : `，$B$ 离地面高 $${qty(h, "m")}$`}。由静止释放。取 $g = ${qty(10, "m/s^2")}$。`,
  );

const linkAcceleration = (mA: number, mB: number | string, mu: string) => {
  const a = n(mB)
    .mul(g)
    .sub(n(mu).mul(n(mA)).mul(g))
    .div(n(mA).add(n(mB)));
  return {
    a,
    problem: quantityProblem({
      prompt: t("What is the acceleration of the blocks?", "两物块的加速度是多大？"),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        {
          value: n(mB)
            .mul(g)
            .sub(n(mu).mul(n(mA)).mul(g))
            .div(n(mA)),
          why: t("Both blocks are accelerated: divide by the total mass.", "两个物体都在加速：要除以总质量。"),
        },
        {
          value: n(mB)
            .mul(g)
            .div(n(mA).add(n(mB))),
          why: t("The table is rough: take away $A$'s friction.", "桌面粗糙：要减去 $A$ 受的摩擦力。"),
        },
      ],
      solution: t(
        `Along the string the system is driven by $m_Bg = ${show(n(mB).mul(g))}\\ \\mathrm{N}$ and resisted by $\\mu m_Ag = ${show(n(mu).mul(n(mA)).mul(g))}\\ \\mathrm{N}$:

$$a = \\frac{m_Bg - \\mu m_Ag}{m_A + m_B} = \\frac{${show(n(mB).mul(g))} - ${show(n(mu).mul(n(mA)).mul(g))}}{${show(n(mA).add(n(mB)))}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** It is positive, so $B$'s weight does overcome the friction and the blocks move. ✓`,
        `沿绳方向，整体的动力 $m_Bg = ${show(n(mB).mul(g))}\\ \\mathrm{N}$，阻力 $\\mu m_Ag = ${show(n(mu).mul(n(mA)).mul(g))}\\ \\mathrm{N}$：

$$a = \\frac{m_Bg - \\mu m_Ag}{m_A + m_B} = \\frac{${show(n(mB).mul(g))} - ${show(n(mu).mul(n(mA)).mul(g))}}{${show(n(mA).add(n(mB)))}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 结果为正，$B$ 的重力确实大于摩擦力，物块能运动起来。✓`,
      ),
    }),
  };
};

const linkKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Acceleration of the pair and the tension in the string", "整体的加速度与绳的拉力"),
  explanation: linkExplanation,
  generate(rng) {
    const [mA, mB, mu] = rng.cycle(linkCases);
    const { a, problem } = linkAcceleration(mA, mB, mu);
    const T = n(mB).mul(g.sub(a));
    return multistep({ prompt: linkScene(mA, mB, mu) }, [
      part(problem),
      part(
        quantityProblem({
          prompt: t("What is the tension in the string?", "绳的拉力是多大？"),
          answer: T,
          unit: "N",
          mistakes: [
            {
              value: n(mB).mul(g),
              why: t("$B$ accelerates downward, so the string pulls with less than its weight.", "$B$ 加速下降，绳的拉力小于它的重力。"),
            },
          ],
          solution: t(
            `Isolate $B$: its weight down and the tension up give it the acceleration $a$:

$$m_Bg - T = m_Ba \\;\\Rightarrow\\; T = m_B(g - a) = ${show(n(mB))}\\times(10 - ${show(a)}) ${approx(T)} ${qty(T, "N")}.$$

**Check.** For $A$, $T - \\mu m_Ag = ${show(T)} - ${show(n(mu).mul(n(mA)).mul(g))} = ${show(T.sub(n(mu).mul(n(mA)).mul(g)))}\\ \\mathrm{N} = m_Aa$. ✓`,
            `隔离 $B$：重力向下、拉力向上，合力产生加速度 $a$：

$$m_Bg - T = m_Ba \\;\\Rightarrow\\; T = m_B(g - a) = ${show(n(mB))}\\times(10 - ${show(a)}) ${approx(T)} ${qty(T, "N")}.$$

**检验。** 对 $A$：$T - \\mu m_Ag = ${show(T)} - ${show(n(mu).mul(n(mA)).mul(g))} = ${show(T.sub(n(mu).mul(n(mA)).mul(g)))}\\ \\mathrm{N} = m_Aa$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const linkHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("How far $A$ slides after $B$ lands", "B 落地后 A 继续滑行的距离"),
  explanation: linkExplanation,
  generate(rng) {
    const [mA, mB, mu] = rng.cycle(linkCases);
    const h = rng.pick([1, 2, "0.5", "0.8"] as const);
    const { a, problem } = linkAcceleration(mA, mB, mu);
    const v2 = n(2).mul(a).mul(n(h));
    const s = v2.div(n(2).mul(n(mu)).mul(g));
    return multistep({ prompt: linkScene(mA, mB, mu, h) }, [
      part(problem),
      part(
        quantityProblem({
          prompt: t(
            "After $B$ lands, how much farther does $A$ slide before it stops? (It does not reach the pulley.)",
            "$B$ 落地后，$A$ 还能滑行多远？（$A$ 不会碰到滑轮。）",
          ),
          answer: s,
          unit: "m",
          mistakes: [
            {
              value: v2.div(n(2).mul(a)),
              why: t(
                "Once the string is slack, only friction acts on $A$: it slows at $\\mu g$.",
                "绳松弛后 $A$ 只受摩擦力，减速度为 $\\mu g$。",
              ),
            },
            {
              value: s.add(n(h)),
              why: t("Asked is the distance after $B$ lands, not the whole.", "所求的是 $B$ 落地后的距离，不是全程。"),
            },
          ],
          solution: t(
            `When $B$ lands, both have fallen and slid $h$: $v^2 = 2ah = 2\\times${show(a)}\\times${h} = ${show(v2)}\\ \\mathrm{m^2/s^2}$. Then the string goes slack and friction alone slows $A$ at $\\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$:

$$s = \\frac{v^2}{2\\mu g} = \\frac{${show(v2)}}{2\\times${show(n(mu).mul(g))}} ${approx(s)} ${qty(s, "m")}.$$

**Check.** By energy, friction's work $\\mu m_Ag\\,s = ${show(n(mu).mul(n(mA)).mul(g).mul(s))}\\ \\mathrm{J}$ takes away $A$'s kinetic energy $\\tfrac{1}{2}m_Av^2 = ${show(half.mul(n(mA)).mul(v2))}\\ \\mathrm{J}$. ✓`,
            `$B$ 落地时两者都运动了 $h$：$v^2 = 2ah = 2\\times${show(a)}\\times${h} = ${show(v2)}\\ \\mathrm{m^2/s^2}$。此后绳子松弛，$A$ 只受摩擦力，减速度 $\\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$：

$$s = \\frac{v^2}{2\\mu g} = \\frac{${show(v2)}}{2\\times${show(n(mu).mul(g))}} ${approx(s)} ${qty(s, "m")}.$$

**检验。** 由能量，摩擦力做功 $\\mu m_Ag\\,s = ${show(n(mu).mul(n(mA)).mul(g).mul(s))}\\ \\mathrm{J}$，正好等于 $A$ 的动能 $\\tfrac{1}{2}m_Av^2 = ${show(half.mul(n(mA)).mul(v2))}\\ \\mathrm{J}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoConnectedBodies asks a block on a table pulled by a hanging block: acceleration, tension and the slide after landing. */
export const gaokaoConnectedBodies = examTopic(
  "gaokao-connected-bodies",
  t("Gaokao: Connected Bodies", "高考：连接体问题"),
  t(
    "Exam questions on a block on a rough table pulled over a pulley by a hanging block: the acceleration, the tension, and how far the block slides after the other lands.",
    "连接体的高考题：粗糙桌面上的物块被悬挂物块拉动时的加速度、绳的拉力，以及悬挂物块落地后物块继续滑行的距离。",
  ),
  "mechanics",
  ["connected-bodies"],
  ["equations-of-uniform-acceleration"],
  t(
    "Whole system for the acceleration, one body for the force between them: the papers test both moves, and what happens when the string goes slack.",
    "用整体法求加速度，用隔离法求相互作用力：高考考查这两种方法，以及绳子松弛后的运动。",
  ),
  [linkKp, linkHarderKp],
);

// Up a rough slope and back down

const slopeCases = [
  ["0.25", 4],
  ["0.5", 5],
  ["0.25", 8],
  ["0.125", 7],
  ["0.5", 10],
  ["0.25", 6],
  ["0.125", 14],
  ["0.5", 6],
  ["0.25", 12],
  ["0.375", 9],
  ["0.125", 3.5],
  ["0.375", 4.5],
] as const;

const slopeExplanation = t(
  `A block sent up a rough slope of angle $\\theta$ has both gravity's component and friction against it:

$$a_{\\text{up}} = g(\\sin\\theta + \\mu\\cos\\theta).$$

At the top it stops for an instant. If $\\mu < \\tan\\theta$ it slides back, friction now **up** the slope:

$$a_{\\text{down}} = g(\\sin\\theta - \\mu\\cos\\theta).$$

The distance is the same both ways, so it comes back slower than it set out, and takes longer to come down than to go up.

> **Watch out.** Friction always opposes the motion: it changes direction when the block turns round, so the two accelerations differ.`,
  `物块冲上倾角为 $\\theta$ 的粗糙斜面时，重力沿斜面的分力和摩擦力都阻碍它：

$$a_{\\text{上}} = g(\\sin\\theta + \\mu\\cos\\theta).$$

到达最高点时速度瞬间为零。若 $\\mu < \\tan\\theta$，物块会滑下来，这时摩擦力沿斜面**向上**：

$$a_{\\text{下}} = g(\\sin\\theta - \\mu\\cos\\theta).$$

上滑和下滑的距离相同，所以返回时的速度比出发时小，下滑用的时间也比上滑长。

> **注意。** 摩擦力总是阻碍相对运动：物块掉头时摩擦力方向改变，两段的加速度不同。`,
);

const slopeScene = (mu: string, v0: number): Text =>
  t(
    `A block is sent up a long slope at $37^\\circ$ to the horizontal with a speed $v_0 = ${qty(v0, "m/s")}$. The coefficient of friction is $\\mu = ${mu}$. Take $g = ${qty(10, "m/s^2")}$, $\\sin 37^\\circ = 0.6$ and $\\cos 37^\\circ = 0.8$.`,
    `物块以 $v_0 = ${qty(v0, "m/s")}$ 的初速度冲上倾角为 $37^\\circ$ 的足够长斜面，物块与斜面间的动摩擦因数 $\\mu = ${mu}$。取 $g = ${qty(10, "m/s^2")}$，$\\sin 37^\\circ = 0.6$，$\\cos 37^\\circ = 0.8$。`,
  );

const upSlope = (mu: string, v0: number) => {
  const a1 = g.mul(n("0.6").add(n(mu).mul(n("0.8"))));
  const s = n(v0).pow(2).div(n(2).mul(a1));
  return { a1, s };
};

const slopeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Deceleration up the slope and the distance travelled", "上滑的加速度与上滑距离"),
  explanation: slopeExplanation,
  generate(rng) {
    const [mu, v0] = rng.cycle(slopeCases);
    const { a1, s } = upSlope(mu, v0);
    return multistep({ prompt: slopeScene(mu, v0) }, [
      part(
        quantityProblem({
          prompt: t("What is the size of the block's acceleration as it slides up?", "物块上滑时加速度的大小是多少？"),
          answer: a1,
          unit: "m/s^2",
          mistakes: [
            {
              value: g.mul(n("0.6").sub(n(mu).mul(n("0.8")))),
              why: t("Going up, friction acts down the slope, with gravity's component.", "上滑时摩擦力沿斜面向下，与重力分力同向。"),
            },
          ],
          solution: t(
            `Both gravity's component $mg\\sin\\theta$ and friction $\\mu mg\\cos\\theta$ act down the slope:

$$a_1 = g(\\sin\\theta + \\mu\\cos\\theta) = 10\\times(0.6 + ${mu}\\times0.8) ${approx(a1)} ${qty(a1, "m/s^2")}.$$

**Check.** It is more than $g\\sin\\theta = 6\\ \\mathrm{m/s^2}$, the deceleration a smooth slope would give. ✓`,
            `重力沿斜面的分力 $mg\\sin\\theta$ 和摩擦力 $\\mu mg\\cos\\theta$ 都沿斜面向下：

$$a_1 = g(\\sin\\theta + \\mu\\cos\\theta) = 10\\times(0.6 + ${mu}\\times0.8) ${approx(a1)} ${qty(a1, "m/s^2")}.$$

**检验。** 它大于光滑斜面时的 $g\\sin\\theta = 6\\ \\mathrm{m/s^2}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("How far up the slope does it go?", "物块沿斜面上滑的最大距离是多少？"),
          answer: s,
          unit: "m",
          mistakes: [
            {
              value: n(v0)
                .pow(2)
                .div(n(2).mul(n(6))),
              why: t("Friction slows it too: use $a_1$, not $g\\sin\\theta$.", "摩擦力也使它减速：要用 $a_1$，不是 $g\\sin\\theta$。"),
            },
          ],
          solution: t(
            `It slows uniformly from $v_0$ to rest:

$$s = \\frac{v_0^2}{2a_1} = \\frac{${v0}^2}{2\\times${show(a1)}} ${approx(s)} ${qty(s, "m")}.$$

**Check.** By energy, $\\tfrac{1}{2}mv_0^2 = m(g\\sin\\theta + \\mu g\\cos\\theta)s$: $\\tfrac{1}{2}\\times${v0}^2 = ${show(half.mul(n(v0).pow(2)))}$ and $${show(a1)}\\times${show(s)} ${approx(half.mul(n(v0).pow(2)))} ${show(half.mul(n(v0).pow(2)))}$. ✓`,
            `物块从 $v_0$ 匀减速到零：

$$s = \\frac{v_0^2}{2a_1} = \\frac{${v0}^2}{2\\times${show(a1)}} ${approx(s)} ${qty(s, "m")}.$$

**检验。** 由能量，$\\tfrac{1}{2}mv_0^2 = m(g\\sin\\theta + \\mu g\\cos\\theta)s$：$\\tfrac{1}{2}\\times${v0}^2 = ${show(half.mul(n(v0).pow(2)))}$，$${show(a1)}\\times${show(s)} ${approx(half.mul(n(v0).pow(2)))} ${show(half.mul(n(v0).pow(2)))}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const slopeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Sliding back down: the acceleration and the speed on return", "滑回时的加速度与返回出发点的速度"),
  explanation: slopeExplanation,
  generate(rng) {
    const [mu, v0] = rng.cycle(slopeCases);
    const { s } = upSlope(mu, v0);
    const a2 = g.mul(n("0.6").sub(n(mu).mul(n("0.8"))));
    const v = sq(n(2).mul(a2).mul(s));
    return multistep({ prompt: slopeScene(mu, v0) }, [
      part(
        quantityProblem({
          prompt: t(
            "After it stops, it slides back. What is the size of its acceleration on the way down?",
            "物块到达最高点后滑下。下滑时加速度的大小是多少？",
          ),
          answer: a2,
          unit: "m/s^2",
          mistakes: [
            {
              value: g.mul(n("0.6").add(n(mu).mul(n("0.8")))),
              why: t("Coming down, friction acts up the slope, against gravity's component.", "下滑时摩擦力沿斜面向上，与重力分力反向。"),
            },
          ],
          solution: t(
            `Since $\\mu = ${mu} < \\tan 37^\\circ = 0.75$, it does slide back. Now friction acts up the slope:

$$a_2 = g(\\sin\\theta - \\mu\\cos\\theta) = 10\\times(0.6 - ${mu}\\times0.8) ${approx(a2)} ${qty(a2, "m/s^2")}.$$

**Check.** It is less than $g\\sin\\theta = 6\\ \\mathrm{m/s^2}$, as friction holds it back. ✓`,
            `因为 $\\mu = ${mu} < \\tan 37^\\circ = 0.75$，物块能滑下。这时摩擦力沿斜面向上：

$$a_2 = g(\\sin\\theta - \\mu\\cos\\theta) = 10\\times(0.6 - ${mu}\\times0.8) ${approx(a2)} ${qty(a2, "m/s^2")}.$$

**检验。** 它小于 $g\\sin\\theta = 6\\ \\mathrm{m/s^2}$，因为摩擦力阻碍下滑。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("With what speed does it return to its starting point?", "物块回到出发点时的速度是多大？"),
          answer: v,
          unit: "m/s",
          mistakes: [
            { value: n(v0), why: t("Friction takes energy both ways: it returns slower.", "上下两段摩擦力都做负功：返回时速度变小。") },
          ],
          solution: t(
            `It went up $s = \\frac{v_0^2}{2a_1} = ${show(s)}\\ \\mathrm{m}$, and comes down the same distance from rest:

$$v = \\sqrt{2a_2s} = \\sqrt{2\\times${show(a2)}\\times${show(s)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $\\frac{v^2}{v_0^2} = \\frac{a_2}{a_1} = ${show(a2.div(g.mul(n("0.6").add(n(mu).mul(n("0.8"))))))}$, less than 1. ✓`,
            `上滑距离 $s = \\frac{v_0^2}{2a_1} = ${show(s)}\\ \\mathrm{m}$，从静止下滑同样的距离：

$$v = \\sqrt{2a_2s} = \\sqrt{2\\times${show(a2)}\\times${show(s)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $\\frac{v^2}{v_0^2} = \\frac{a_2}{a_1} = ${show(a2.div(g.mul(n("0.6").add(n(mu).mul(n("0.8"))))))}$，小于 1。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoUpAndBackDownASlope asks a block sent up a rough slope: its deceleration, distance and return. */
export const gaokaoUpAndBackDownASlope = examTopic(
  "gaokao-up-and-back-down-a-slope",
  t("Gaokao: Up a Rough Slope and Back", "高考：物块在粗糙斜面上的往返运动"),
  t(
    "Exam questions on a block sent up a rough slope: its deceleration and distance going up, then its acceleration and speed coming back.",
    "物块冲上粗糙斜面的高考题：上滑的加速度和距离，以及滑回时的加速度和返回出发点的速度。",
  ),
  "mechanics",
  ["slopes-with-friction"],
  ["equations-of-uniform-acceleration", "forces-on-a-slope"],
  t(
    "Up and down the same slope, the forces are the same but friction turns round: the papers ask for both accelerations and what they do to the return.",
    "在同一斜面上往返，受力相同但摩擦力反向：高考要求分别求两段的加速度，以及它们对返回速度的影响。",
  ),
  [slopeKp, slopeHarderKp],
);

// Chasing and meeting

const chaseCases = [
  [10, 2],
  [12, 3],
  [8, 2],
  [15, 3],
  [20, 4],
  [6, 1],
  [9, 3],
  [16, 4],
  [10, "2.5"],
  [18, 3],
  [14, 2],
  [24, 4],
] as const;

const chaseExplanation = t(
  `Two vehicles on one road: write each one's position as a function of time and compare.

- A car starting from rest with acceleration $a$ as another passes at a steady $v$: the gap grows while the car is slower, and is **greatest when their speeds are equal**, at $t = \\frac{v}{a}$, when it is $\\frac{v^2}{2a}$. The car catches up when $\\tfrac{1}{2}at^2 = vt$, at $t = \\frac{2v}{a}$.
- A vehicle ahead that is braking may **stop before** it is caught: first find when it stops, then whether the chaser has reached it by then.

> **Watch out.** A braking vehicle does not move backwards after it stops: do not use $x = v_0t - \\tfrac{1}{2}at^2$ beyond $t = \\frac{v_0}{a}$.`,
  `同一条路上的两辆车：分别写出各自位置随时间的关系再比较。

- 一辆车由静止以加速度 $a$ 启动，同时另一辆车以速度 $v$ 匀速经过：前者较慢时两车距离增大，**速度相等时距离最大**，此时 $t = \\frac{v}{a}$，最大距离为 $\\frac{v^2}{2a}$。当 $\\tfrac{1}{2}at^2 = vt$，即 $t = \\frac{2v}{a}$ 时追上。
- 前车刹车时，可能在被追上**之前就已停下**：先求它何时停下，再判断那时后车是否已追上。

> **注意。** 刹车的车停下后不会倒退：$t > \\frac{v_0}{a}$ 时不能再用 $x = v_0t - \\tfrac{1}{2}at^2$。`,
);

const chaseKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The greatest gap and the time to catch up", "最大距离与追上的时间"),
  explanation: chaseExplanation,
  generate(rng) {
    const [v, a] = rng.cycle(chaseCases);
    const gap = n(v)
      .pow(2)
      .div(n(2).mul(n(a)));
    const tc = n(2).mul(n(v)).div(n(a));
    return multistep(
      {
        prompt: t(
          `A car at a traffic light starts from rest with acceleration $${qty(a, "m/s^2")}$ just as a lorry passes it at a steady $${qty(v, "m/s")}$, in the same direction.`,
          `汽车在路口由静止开始以 $${qty(a, "m/s^2")}$ 的加速度启动，恰好此时一辆货车以 $${qty(v, "m/s")}$ 的速度匀速从旁边同向驶过。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What is the greatest distance between them before the car catches up?",
              "汽车追上货车之前，两车间的最大距离是多少？",
            ),
            answer: gap,
            unit: "m",
            mistakes: [
              {
                value: n(v).pow(2).div(n(a)),
                why: t(
                  "The gap is $vt - \\tfrac{1}{2}at^2$ at $t = \\frac{v}{a}$: that is $\\frac{v^2}{2a}$.",
                  "距离为 $t = \\frac{v}{a}$ 时的 $vt - \\tfrac{1}{2}at^2$，即 $\\frac{v^2}{2a}$。",
                ),
              },
            ],
            solution: t(
              `The gap grows while the car is slower than the lorry, and is greatest when their speeds are equal, at $t = \\frac{v}{a} = \\frac{${v}}{${show(n(a))}} = ${show(n(v).div(n(a)))}\\ \\mathrm{s}$:

$$\\Delta x = vt - \\tfrac{1}{2}at^2 = \\frac{v^2}{2a} = \\frac{${v}^2}{2\\times${show(n(a))}} ${approx(gap)} ${qty(gap, "m")}.$$

**Check.** On a $v$–$t$ graph the gap is the triangle between the lorry's line and the car's, $\\tfrac{1}{2}\\times${show(n(v).div(n(a)))}\\times${v} = ${show(gap)}\\ \\mathrm{m}$. ✓`,
              `汽车速度小于货车时距离增大，速度相等时距离最大，此时 $t = \\frac{v}{a} = \\frac{${v}}{${show(n(a))}} = ${show(n(v).div(n(a)))}\\ \\mathrm{s}$：

$$\\Delta x = vt - \\tfrac{1}{2}at^2 = \\frac{v^2}{2a} = \\frac{${v}^2}{2\\times${show(n(a))}} ${approx(gap)} ${qty(gap, "m")}.$$

**检验。** 在 $v$–$t$ 图上，距离等于两图线间的三角形面积 $\\tfrac{1}{2}\\times${show(n(v).div(n(a)))}\\times${v} = ${show(gap)}\\ \\mathrm{m}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long after starting does the car catch the lorry?", "汽车启动后经过多长时间追上货车？"),
            answer: tc,
            unit: "s",
            mistakes: [
              {
                value: n(v).div(n(a)),
                why: t("That is when the gap is greatest; the car catches up later.", "那是距离最大的时刻；追上还要更晚。"),
              },
            ],
            solution: t(
              `It catches up when both have gone the same distance:

$$\\tfrac{1}{2}at^2 = vt \\;\\Rightarrow\\; t = \\frac{2v}{a} = \\frac{2\\times${v}}{${show(n(a))}} ${approx(tc)} ${qty(tc, "s")}.$$

**Check.** The car's speed then is $at = ${show(n(a).mul(tc))}\\ \\mathrm{m/s}$, twice the lorry's, as its average speed must equal the lorry's. ✓`,
              `两车位移相等时追上：

$$\\tfrac{1}{2}at^2 = vt \\;\\Rightarrow\\; t = \\frac{2v}{a} = \\frac{2\\times${v}}{${show(n(a))}} ${approx(tc)} ${qty(tc, "s")}.$$

**检验。** 这时汽车速度 $at = ${show(n(a).mul(tc))}\\ \\mathrm{m/s}$，是货车的两倍，因为它的平均速度必须等于货车的速度。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const brakeCases = [
  [10, 2, 4, 7],
  [12, 3, 6, 12],
  [20, 4, 8, 20],
  [15, 3, 5, 10],
  [10, 1, 5, 20],
  [8, 2, 4, 8],
  [16, 4, 8, 16],
  [12, 2, 6, 18],
  [20, 5, 10, 20],
  [18, 3, 9, 27],
  [10, "2.5", 4, 10],
  [14, 2, 7, 21],
] as const;

const chaseHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Catching a vehicle that brakes to a stop", "追赶刹车的前车"),
  explanation: chaseExplanation,
  generate(rng) {
    const [v1, a, v2, d] = rng.cycle(brakeCases);
    const tStop = n(v1).div(n(a));
    const xStop = n(v1)
      .pow(2)
      .div(n(2).mul(n(a)));
    const tc = n(d).add(xStop).div(n(v2));
    return multistep(
      {
        prompt: t(
          `Car $A$ is $${qty(d, "m")}$ ahead of car $B$ on a straight road. $A$, moving at $${qty(v1, "m/s")}$, starts to brake with a deceleration of $${qty(a, "m/s^2")}$; $B$ keeps a steady $${qty(v2, "m/s")}$ in the same direction.`,
          `平直公路上，汽车 $A$ 在汽车 $B$ 前方 $${qty(d, "m")}$ 处。$A$ 以 $${qty(v1, "m/s")}$ 的速度开始刹车，加速度大小为 $${qty(a, "m/s^2")}$；$B$ 一直以 $${qty(v2, "m/s")}$ 的速度同向匀速行驶。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How far does $A$ travel while braking to a stop?", "$A$ 刹车到停下共滑行多远？"),
            answer: xStop,
            unit: "m",
            mistakes: [{ value: n(v1).pow(2).div(n(a)), why: t("$v_0^2 = 2ax$: divide by $2a$.", "$v_0^2 = 2ax$：要除以 $2a$。") }],
            solution: t(
              `It slows from $${v1}\\ \\mathrm{m/s}$ to rest, which takes $\\frac{v_1}{a} = ${show(tStop)}\\ \\mathrm{s}$:

$$x_A = \\frac{v_1^2}{2a} = \\frac{${v1}^2}{2\\times${show(n(a))}} ${approx(xStop)} ${qty(xStop, "m")}.$$

**Check.** Average speed times time: $\\frac{${v1}}{2}\\times${show(tStop)} = ${show(n(v1).div(n(2)).mul(tStop))}\\ \\mathrm{m}$. ✓`,
              `$A$ 从 $${v1}\\ \\mathrm{m/s}$ 减速到零，用时 $\\frac{v_1}{a} = ${show(tStop)}\\ \\mathrm{s}$：

$$x_A = \\frac{v_1^2}{2a} = \\frac{${v1}^2}{2\\times${show(n(a))}} ${approx(xStop)} ${qty(xStop, "m")}.$$

**检验。** 平均速度乘时间：$\\frac{${v1}}{2}\\times${show(tStop)} = ${show(n(v1).div(n(2)).mul(tStop))}\\ \\mathrm{m}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long after $A$ starts braking does $B$ catch it?", "$A$ 开始刹车后经过多长时间 $B$ 追上 $A$？"),
            answer: tc,
            unit: "s",
            mistakes: [
              {
                value: sci(quadCatch(n(v1), n(a), n(v2), n(d))),
                why: t("$A$ stops before it is caught: it does not keep moving backwards.", "$A$ 在被追上之前已经停下，不会倒退。"),
              },
            ],
            solution: t(
              `By the time $A$ stops, at $${show(tStop)}\\ \\mathrm{s}$, $B$ has gone $${v2}\\times${show(tStop)} = ${show(n(v2).mul(tStop))}\\ \\mathrm{m}$, less than the $${d} + ${show(xStop)} = ${show(n(d).add(xStop))}\\ \\mathrm{m}$ needed: $A$ is at rest when caught. So

$$t = \\frac{d + x_A}{v_2} = \\frac{${show(n(d).add(xStop))}}{${v2}} ${approx(tc)} ${qty(tc, "s")}.$$

**Check.** $${show(tc)}\\ \\mathrm{s}$ is later than $${show(tStop)}\\ \\mathrm{s}$, when $A$ stopped. ✓`,
              `$A$ 停下时（$${show(tStop)}\\ \\mathrm{s}$），$B$ 行驶了 $${v2}\\times${show(tStop)} = ${show(n(v2).mul(tStop))}\\ \\mathrm{m}$，小于需要的 $${d} + ${show(xStop)} = ${show(n(d).add(xStop))}\\ \\mathrm{m}$：被追上时 $A$ 已经静止。所以

$$t = \\frac{d + x_A}{v_2} = \\frac{${show(n(d).add(xStop))}}{${v2}} ${approx(tc)} ${qty(tc, "s")}.$$

**检验。** $${show(tc)}\\ \\mathrm{s}$ 晚于 $A$ 停下的时刻 $${show(tStop)}\\ \\mathrm{s}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** quadCatch is the time a naive solution finds by letting the braking car's equation run on: the root of d + v1 t − ½at² = v2 t. */
function quadCatch(v1: Q, a: Q, v2: Q, d: Q): number {
  const A = a.toNumber() / 2;
  const B = v2.toNumber() - v1.toNumber();
  const C = -d.toNumber();
  return (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A);
}

/** gaokaoChasingAndMeeting asks two vehicles on one road: the greatest gap, catching up, and catching a braking car. */
export const gaokaoChasingAndMeeting = examTopic(
  "gaokao-chasing-and-meeting",
  t("Gaokao: Chasing and Meeting", "高考：追及与相遇问题"),
  t(
    "Exam questions on two vehicles on one road: the greatest gap and the time to catch up, and catching a vehicle that brakes to a stop.",
    "追及与相遇的高考题：最大距离和追上的时间，以及追赶刹车停下的前车。",
  ),
  "mechanics",
  ["chasing-and-meeting"],
  ["equations-of-uniform-acceleration"],
  t(
    "Two motions on one line: the papers ask when the gap is greatest, when they meet, and whether a braking vehicle has already stopped.",
    "同一直线上的两个运动：高考考查何时距离最大、何时相遇，以及刹车的车是否已经停下。",
  ),
  [chaseKp, chaseHarderKp],
);

// Power of a vehicle

const carCases = [
  [2000, 60, "0.1", 1],
  [1500, 45, "0.1", 1],
  [2000, 80, "0.1", 2],
  [1000, 40, "0.2", 2],
  [4000, 80, "0.1", "0.5"],
  [2500, 75, "0.1", 1],
  [3000, 90, "0.1", "0.5"],
  [1200, 36, "0.1", 2],
  [2000, 100, "0.1", "1.5"],
  [5000, 100, "0.05", "0.5"],
  [1600, 48, "0.1", 1],
  [800, 32, "0.2", 1],
] as const;

const carExplanation = t(
  `A vehicle's engine gives power $P = Fv$, the traction times the speed. With resistance $f$:

- **At rated power**, the traction $\\frac{P}{v}$ falls as the speed rises, and so does the acceleration $\\frac{P/v - f}{m}$, until the traction equals the resistance: the greatest speed is $v_m = \\frac{P}{f}$.
- **Starting with constant acceleration** $a$, the traction is constant, $F = f + ma$, and the power $Fv$ grows until it reaches the rated power at $v_1 = \\frac{P}{F}$. That phase lasts $t = \\frac{v_1}{a}$; afterwards the power stays at $P$ and the acceleration falls.

> **Watch out.** At the end of the constant-acceleration phase the vehicle is **not** at its greatest speed: $v_1 = \\frac{P}{f + ma}$ is less than $\\frac{P}{f}$.`,
  `机车发动机的功率 $P = Fv$，即牵引力乘速度。阻力为 $f$ 时：

- **以额定功率启动**：速度增大时牵引力 $\\frac{P}{v}$ 减小，加速度 $\\frac{P/v - f}{m}$ 也减小，直到牵引力等于阻力，达到最大速度 $v_m = \\frac{P}{f}$。
- **以恒定加速度 $a$ 启动**：牵引力不变，$F = f + ma$，功率 $Fv$ 随速度增大，在 $v_1 = \\frac{P}{F}$ 时达到额定功率。这一阶段持续 $t = \\frac{v_1}{a}$；此后功率保持 $P$，加速度减小。

> **注意。** 匀加速阶段结束时机车**并未**达到最大速度：$v_1 = \\frac{P}{f + ma}$ 小于 $\\frac{P}{f}$。`,
);

const carScene = (m: number, P: number, k: string): Text =>
  t(
    `A car of mass $${qty(m, "kg")}$ has an engine of rated power $${qty(P, "kW")}$. On a level road the resistance to its motion is $${k}$ times its weight. Take $g = ${qty(10, "m/s^2")}$.`,
    `质量为 $${qty(m, "kg")}$ 的汽车，发动机额定功率为 $${qty(P, "kW")}$，在水平路面上行驶时所受阻力为车重的 $${k}$ 倍。取 $g = ${qty(10, "m/s^2")}$。`,
  );

const carKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Greatest speed, and the acceleration at a lower speed", "最大速度与某速度时的加速度"),
  explanation: carExplanation,
  generate(rng) {
    const [m, P, k] = rng.cycle(carCases);
    const f = n(k).mul(n(m)).mul(g);
    const vm = n(P * 1000).div(f);
    const v = vm.div(n(rng.pick([2, 3, 4])));
    const a = n(P * 1000)
      .div(v)
      .sub(f)
      .div(n(m));
    return multistep({ prompt: carScene(m, P, k) }, [
      part(
        quantityProblem({
          prompt: t("What is the car's greatest speed at rated power?", "汽车以额定功率行驶的最大速度是多少？"),
          answer: vm,
          unit: "m/s",
          mistakes: [{ value: n(P).div(f), why: t("Change kilowatts into watts.", "千瓦要换算成瓦。") }],
          solution: t(
            `The resistance is $f = ${k}\\times${m}\\times10 = ${show(f)}\\ \\mathrm{N}$. At the greatest speed the traction just balances it, $F = f$:

$$v_m = \\frac{P}{f} = \\frac{${P}\\times10^3}{${show(f)}} ${approx(vm)} ${qty(vm, "m/s")}.$$

**Check.** $fv_m = ${show(f)}\\times${show(vm)} ${approx(n(P * 1000))} ${P * 1000}\\ \\mathrm{W}$, the rated power. ✓`,
            `阻力 $f = ${k}\\times${m}\\times10 = ${show(f)}\\ \\mathrm{N}$。达到最大速度时牵引力等于阻力，$F = f$：

$$v_m = \\frac{P}{f} = \\frac{${P}\\times10^3}{${show(f)}} ${approx(vm)} ${qty(vm, "m/s")}.$$

**检验。** $fv_m = ${show(f)}\\times${show(vm)} ${approx(n(P * 1000))} ${P * 1000}\\ \\mathrm{W}$，正是额定功率。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            `Still at rated power, what is its acceleration when its speed is $${qty(v, "m/s")}$?`,
            `仍以额定功率行驶，速度为 $${qty(v, "m/s")}$ 时汽车的加速度是多大？`,
          ),
          answer: a,
          unit: "m/s^2",
          mistakes: [
            {
              value: n(P * 1000)
                .div(v)
                .div(n(m)),
              why: t("Take away the resistance from the traction.", "牵引力还要减去阻力。"),
            },
          ],
          solution: t(
            `At $${show(v)}\\ \\mathrm{m/s}$ the traction is $F = \\frac{P}{v} = ${show(n(P * 1000).div(v))}\\ \\mathrm{N}$. By Newton's second law:

$$a = \\frac{F - f}{m} = \\frac{${show(n(P * 1000).div(v))} - ${show(f)}}{${m}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** At a lower speed the traction is larger, so the acceleration is positive: the car is still speeding up toward $v_m$. ✓`,
            `速度为 $${show(v)}\\ \\mathrm{m/s}$ 时牵引力 $F = \\frac{P}{v} = ${show(n(P * 1000).div(v))}\\ \\mathrm{N}$。由牛顿第二定律：

$$a = \\frac{F - f}{m} = \\frac{${show(n(P * 1000).div(v))} - ${show(f)}}{${m}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 速度较小时牵引力较大，加速度为正：汽车仍在向 $v_m$ 加速。✓`,
          ),
        }),
      ),
    ]);
  },
};

const carHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Starting with constant acceleration: when it ends", "以恒定加速度启动：匀加速阶段的时间"),
  explanation: carExplanation,
  generate(rng) {
    const [m, P, k, a] = rng.cycle(carCases);
    const f = n(k).mul(n(m)).mul(g);
    const F = f.add(n(m).mul(n(a)));
    const v1 = n(P * 1000).div(F);
    const time = v1.div(n(a));
    return multistep(
      {
        prompt: t(
          `${carScene(m, P, k).en} It starts from rest with a constant acceleration of $${qty(a, "m/s^2")}$.`,
          `${carScene(m, P, k)["zh-CN"]}汽车由静止开始以 $${qty(a, "m/s^2")}$ 的加速度匀加速启动。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the traction during the constant acceleration?", "匀加速阶段的牵引力是多大？"),
            answer: F,
            unit: "N",
            mistakes: [
              {
                value: n(m).mul(n(a)),
                why: t("The traction must also overcome the resistance: $F = f + ma$.", "牵引力还要克服阻力：$F = f + ma$。"),
              },
            ],
            solution: t(
              `The resistance is $f = ${show(f)}\\ \\mathrm{N}$. By Newton's second law, $F - f = ma$:

$$F = f + ma = ${show(f)} + ${m}\\times${show(n(a))} ${approx(F)} ${qty(F, "N")}.$$

**Check.** $\\frac{F - f}{m} = \\frac{${show(F.sub(f))}}{${m}} = ${show(n(a))}\\ \\mathrm{m/s^2}$. ✓`,
              `阻力 $f = ${show(f)}\\ \\mathrm{N}$。由牛顿第二定律 $F - f = ma$：

$$F = f + ma = ${show(f)} + ${m}\\times${show(n(a))} ${approx(F)} ${qty(F, "N")}.$$

**检验。** $\\frac{F - f}{m} = \\frac{${show(F.sub(f))}}{${m}} = ${show(n(a))}\\ \\mathrm{m/s^2}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long can the constant acceleration last?", "匀加速阶段能维持多长时间？"),
            answer: time,
            unit: "s",
            mistakes: [
              {
                value: n(P * 1000)
                  .div(f)
                  .div(n(a)),
                why: t(
                  "The phase ends at $v_1 = \\frac{P}{F}$, not at the greatest speed $\\frac{P}{f}$.",
                  "匀加速在 $v_1 = \\frac{P}{F}$ 时结束，不是在最大速度 $\\frac{P}{f}$ 时。",
                ),
              },
            ],
            solution: t(
              `The power $Fv$ grows with the speed until it reaches the rated power, at

$$v_1 = \\frac{P}{F} = \\frac{${P}\\times10^3}{${show(F)}} = ${show(v1)}\\ \\mathrm{m/s}, \\qquad t = \\frac{v_1}{a} = \\frac{${show(v1)}}{${show(n(a))}} ${approx(time)} ${qty(time, "s")}.$$

**Check.** $v_1$ is less than the greatest speed $\\frac{P}{f} = ${show(n(P * 1000).div(f))}\\ \\mathrm{m/s}$: after this the car still speeds up, more and more slowly. ✓`,
              `功率 $Fv$ 随速度增大，达到额定功率时

$$v_1 = \\frac{P}{F} = \\frac{${P}\\times10^3}{${show(F)}} = ${show(v1)}\\ \\mathrm{m/s}, \\qquad t = \\frac{v_1}{a} = \\frac{${show(v1)}}{${show(n(a))}} ${approx(time)} ${qty(time, "s")}.$$

**检验。** $v_1$ 小于最大速度 $\\frac{P}{f} = ${show(n(P * 1000).div(f))}\\ \\mathrm{m/s}$：此后汽车仍在加速，但越来越慢。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoPowerOfAVehicle asks a car's starts at rated power and at constant acceleration. */
export const gaokaoPowerOfAVehicle = examTopic(
  "gaokao-power-of-a-vehicle",
  t("Gaokao: Starting a Vehicle", "高考：机车启动问题"),
  t(
    "Exam questions on a car starting at rated power or with constant acceleration: its greatest speed, its acceleration on the way, and how long the constant acceleration lasts.",
    "机车启动的高考题：以额定功率或恒定加速度启动时的最大速度、中途的加速度和匀加速阶段的时间。",
  ),
  "mechanics",
  ["power"],
  ["newtons-second-law"],
  t(
    "$P = Fv$ joins power to Newton's second law: the papers ask the two ways of starting a car and where each one's speed is limited.",
    "$P = Fv$ 把功率和牛顿第二定律联系起来：高考考查机车的两种启动方式，以及各自速度受到的限制。",
  ),
  [carKp, carHarderKp],
);

// A bullet into a block

const bulletCases = [
  [10, "0.99", 400],
  [20, "1.98", 300],
  [10, "1.99", 600],
  [50, "0.95", 200],
  [10, "0.49", 250],
  [20, "0.98", 500],
  [10, "0.39", 200],
  [25, "0.975", 400],
  [20, "1.18", 300],
  [10, "0.79", 320],
  [40, "1.96", 250],
  [15, "1.485", 400],
] as const;

const bulletExplanation = t(
  `A bullet that lodges in a block is a perfectly inelastic collision: over the brief impact, **momentum** is conserved, but much kinetic energy becomes heat.

$$m_0v_0 = (m_0 + M)v.$$

After the impact the block and bullet move together, and **energy** takes over: hung on a string, they rise until $\\tfrac{1}{2}(m_0 + M)v^2 = (m_0 + M)gh$; on a rough floor, they slide until friction's work takes all their kinetic energy.

> **Watch out.** Do not apply conservation of mechanical energy across the impact itself: the heat made in the block is lost from it.`,
  `子弹射入木块并留在其中是完全非弹性碰撞：在短暂的碰撞过程中**动量**守恒，但大量动能转化为内能：

$$m_0v_0 = (m_0 + M)v.$$

碰撞后子弹和木块一起运动，改用**能量**：用绳悬挂时，它们上升到 $\\tfrac{1}{2}(m_0 + M)v^2 = (m_0 + M)gh$；在粗糙地面上，它们滑行到摩擦力做功耗尽动能为止。

> **注意。** 碰撞过程本身不能用机械能守恒：木块中产生的热量损失了。`,
);

const bulletScene = (m0: number, M: string, v0: number, rest: Text): Text =>
  t(
    `A bullet of mass $${qty(m0, "g")}$ moving horizontally at $${qty(v0, "m/s")}$ strikes a wooden block of mass $${qty(M, "kg")}$ and stays in it. ${rest.en} Take $g = ${qty(10, "m/s^2")}$.`,
    `质量为 $${qty(m0, "g")}$ 的子弹以 $${qty(v0, "m/s")}$ 的速度水平射入质量为 $${qty(M, "kg")}$ 的木块并留在其中。${rest["zh-CN"]}取 $g = ${qty(10, "m/s^2")}$。`,
  );

const commonSpeed = (m0: number, M: string, v0: number) => {
  const mb = n(m0).div(n(1000));
  const total = mb.add(n(M));
  const v = mb.mul(n(v0)).div(total);
  return {
    mb,
    total,
    v,
    problem: quantityProblem({
      prompt: t("With what speed do the block and bullet move just after the impact?", "子弹射入后，子弹和木块的共同速度是多大？"),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: sq(mb.mul(n(v0).pow(2)).div(total)),
          why: t("Kinetic energy is not conserved in the impact: use momentum.", "碰撞中动能不守恒：要用动量守恒。"),
        },
      ],
      solution: t(
        `Over the impact momentum is conserved, with $m_0 = ${show(mb)}\\ \\mathrm{kg}$:

$$m_0v_0 = (m_0 + M)v \\;\\Rightarrow\\; v = \\frac{${show(mb)}\\times${v0}}{${show(total)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $(m_0 + M)v = ${show(total.mul(v))}\\ \\mathrm{kg\\cdot m/s} = m_0v_0$. ✓`,
        `碰撞过程动量守恒，$m_0 = ${show(mb)}\\ \\mathrm{kg}$：

$$m_0v_0 = (m_0 + M)v \\;\\Rightarrow\\; v = \\frac{${show(mb)}\\times${v0}}{${show(total)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $(m_0 + M)v = ${show(total.mul(v))}\\ \\mathrm{kg\\cdot m/s} = m_0v_0$。✓`,
      ),
    }),
  };
};

const bulletKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The ballistic pendulum: common speed and height risen", "冲击摆：共同速度与上升高度"),
  explanation: bulletExplanation,
  generate(rng) {
    const [m0, M, v0] = rng.cycle(bulletCases);
    const { v, problem } = commonSpeed(m0, M, v0);
    const h = v.pow(2).div(n(20));
    return multistep({ prompt: bulletScene(m0, M, v0, t("The block hangs at rest from a light string.", "木块用轻绳静止悬挂。")) }, [
      part(problem),
      part(
        quantityProblem({
          prompt: t("How high does the block swing above its lowest point?", "木块摆起的最大高度是多少？"),
          answer: h,
          unit: "m",
          mistakes: [
            {
              value: n(v0).pow(2).div(n(20)),
              why: t("Use the speed after the impact, not the bullet's.", "要用碰撞后的共同速度，不是子弹的初速度。"),
            },
          ],
          solution: t(
            `After the impact the string does no work, so mechanical energy is conserved on the swing:

$$\\tfrac{1}{2}(m_0 + M)v^2 = (m_0 + M)gh \\;\\Rightarrow\\; h = \\frac{v^2}{2g} = \\frac{${show(v)}^2}{20} ${approx(h)} ${qty(h, "m")}.$$

**Check.** The mass cancels, so the height depends only on the speed after the impact. ✓`,
            `碰撞后绳的拉力不做功，摆动过程机械能守恒：

$$\\tfrac{1}{2}(m_0 + M)v^2 = (m_0 + M)gh \\;\\Rightarrow\\; h = \\frac{v^2}{2g} = \\frac{${show(v)}^2}{20} ${approx(h)} ${qty(h, "m")}.$$

**检验。** 质量约去，高度只取决于碰撞后的速度。✓`,
          ),
        }),
      ),
    ]);
  },
};

const bulletHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Heat made in the impact and the slide on a rough floor", "碰撞产生的热量与在粗糙地面上滑行的距离"),
  explanation: bulletExplanation,
  generate(rng) {
    const [m0, M, v0] = rng.cycle(bulletCases);
    const mu = rng.pick(["0.2", "0.25", "0.5"] as const);
    const { mb, total, v } = commonSpeed(m0, M, v0);
    const heat = half
      .mul(mb)
      .mul(n(v0).pow(2))
      .sub(half.mul(total).mul(v.pow(2)));
    const s = v.pow(2).div(n(2).mul(n(mu)).mul(g));
    return multistep(
      {
        prompt: bulletScene(
          m0,
          M,
          v0,
          t(
            `The block rests on a floor, the coefficient of friction being $${mu}$.`,
            `木块静止在水平地面上，与地面间的动摩擦因数为 $${mu}$。`,
          ),
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How much heat is made as the bullet lodges in the block?", "子弹射入木块的过程中产生的热量是多少？"),
            answer: heat,
            unit: "J",
            mistakes: [
              {
                value: half.mul(mb).mul(n(v0).pow(2)),
                why: t("Part of the energy remains as the pair's kinetic energy.", "还有一部分能量成为两者共同运动的动能。"),
              },
            ],
            solution: t(
              `Momentum gives the common speed $v = \\frac{m_0v_0}{m_0 + M} = ${show(v)}\\ \\mathrm{m/s}$. The heat is the kinetic energy lost:

$$Q = \\tfrac{1}{2}m_0v_0^2 - \\tfrac{1}{2}(m_0 + M)v^2 = ${show(half.mul(mb).mul(n(v0).pow(2)))} - ${show(half.mul(total).mul(v.pow(2)))} ${approx(heat)} ${qty(heat, "J")}.$$

**Check.** The fraction kept is $\\frac{m_0}{m_0 + M} = ${show(mb.div(total))}$: almost all the bullet's energy becomes heat. ✓`,
              `由动量守恒得共同速度 $v = \\frac{m_0v_0}{m_0 + M} = ${show(v)}\\ \\mathrm{m/s}$。产生的热量等于损失的动能：

$$Q = \\tfrac{1}{2}m_0v_0^2 - \\tfrac{1}{2}(m_0 + M)v^2 = ${show(half.mul(mb).mul(n(v0).pow(2)))} - ${show(half.mul(total).mul(v.pow(2)))} ${approx(heat)} ${qty(heat, "J")}.$$

**检验。** 保留下来的比例为 $\\frac{m_0}{m_0 + M} = ${show(mb.div(total))}$：子弹的能量几乎全部变成了热量。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How far does the block slide along the floor?", "木块在地面上滑行的距离是多少？"),
            answer: s,
            unit: "m",
            mistakes: [{ value: s.mul(n(2)), why: t("$v^2 = 2\\mu g s$: divide by $2\\mu g$.", "$v^2 = 2\\mu g s$：要除以 $2\\mu g$。") }],
            solution: t(
              `Friction $\\mu(m_0 + M)g$ slows the pair at $\\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$ until it stops:

$$s = \\frac{v^2}{2\\mu g} = \\frac{${show(v)}^2}{2\\times${show(n(mu).mul(g))}} ${approx(s)} ${qty(s, "m")}.$$

**Check.** Friction's work $\\mu(m_0 + M)gs = ${show(n(mu).mul(total).mul(g).mul(s))}\\ \\mathrm{J}$ equals the kinetic energy after the impact, $${show(half.mul(total).mul(v.pow(2)))}\\ \\mathrm{J}$. ✓`,
              `摩擦力 $\\mu(m_0 + M)g$ 使它们以 $\\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$ 减速到停下：

$$s = \\frac{v^2}{2\\mu g} = \\frac{${show(v)}^2}{2\\times${show(n(mu).mul(g))}} ${approx(s)} ${qty(s, "m")}.$$

**检验。** 摩擦力做功 $\\mu(m_0 + M)gs = ${show(n(mu).mul(total).mul(g).mul(s))}\\ \\mathrm{J}$，等于碰撞后的动能 $${show(half.mul(total).mul(v.pow(2)))}\\ \\mathrm{J}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoBulletIntoABlock asks a bullet lodging in a block: common speed, swing height, heat and slide. */
export const gaokaoBulletIntoABlock = examTopic(
  "gaokao-bullet-into-a-block",
  t("Gaokao: A Bullet into a Block", "高考：子弹打木块模型"),
  t(
    "Exam questions on a bullet that lodges in a block: the common speed, the height of a ballistic pendulum, the heat made and the slide on a rough floor.",
    "子弹打木块的高考题：共同速度、冲击摆上升的高度、碰撞产生的热量和在粗糙地面上滑行的距离。",
  ),
  "mechanics",
  ["elastic-and-inelastic-collisions", "conservation-of-mechanical-energy"],
  ["conservation-of-momentum"],
  t(
    "Momentum across the impact, energy after it: the papers set the bullet and block to test whether a learner switches law at the right moment.",
    "碰撞过程用动量，碰撞之后用能量：高考用子弹打木块考查能否在正确的时刻换用规律。",
  ),
  [bulletKp, bulletHarderKp],
);

// Wave graphs

const waveCases = [
  [4, 2, 5],
  [2, 4, 10],
  [8, 4, 4],
  [6, 3, 2],
  [4, 8, 3],
  [12, 6, 5],
  [2, 1, 8],
  [10, 5, 6],
  [8, 16, 2],
  [6, 12, 4],
  [4, 4, 10],
  [16, 8, 3],
] as const;

const waveExplanation = t(
  `A wave graph shows the displacement of every particle at one instant: from it read the **wavelength** $\\lambda$ and the **amplitude** $A$. With the wave speed $v$:

$$T = \\frac{\\lambda}{v}, \\qquad f = \\frac{1}{T}.$$

Each particle oscillates in place; in one period it travels a **path** of $4A$, so in a time $t$ that is a whole number of quarter periods its path is $\\frac{t}{T}\\cdot 4A$. The wave travels on at $v$, reaching a particle $\\Delta x$ away after $\\frac{\\Delta x}{v}$.

> **Watch out.** The particles do not move along with the wave: the path of a particle is counted in amplitudes, not in wavelengths.`,
  `波形图表示某一时刻各质点的位移：从图中读出**波长** $\\lambda$ 和**振幅** $A$。已知波速 $v$ 时：

$$T = \\frac{\\lambda}{v}, \\qquad f = \\frac{1}{T}.$$

各质点只在平衡位置附近振动；一个周期内通过的**路程**是 $4A$，所以在整数个四分之一周期的时间 $t$ 内，路程为 $\\frac{t}{T}\\cdot 4A$。波以速度 $v$ 向前传播，传到相距 $\\Delta x$ 的质点需要 $\\frac{\\Delta x}{v}$。

> **注意。** 质点不随波迁移：质点的路程按振幅计算，不按波长计算。`,
);

const waveScene = (lam: number, v: number, A: number): Text =>
  t(
    `A transverse wave travels along the $+x$ axis at $${qty(v, "m/s")}$. A graph of the wave at $t = 0$ shows a wavelength of $${qty(lam, "m")}$ and an amplitude of $${qty(A, "cm")}$.`,
    `一列横波以 $${qty(v, "m/s")}$ 的速度沿 $x$ 轴正方向传播，$t = 0$ 时刻的波形图显示波长为 $${qty(lam, "m")}$，振幅为 $${qty(A, "cm")}$。`,
  );

const waveKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Period from the graph, and a particle's path in a given time", "由波形图求周期与质点在一段时间内的路程"),
  explanation: waveExplanation,
  generate(rng) {
    const [lam, v, A] = rng.cycle(waveCases);
    const T = n(lam).div(n(v));
    const quarters = rng.pick([3, 5, 6, 10]);
    const time = T.mul(n(quarters)).div(n(4));
    const path = n(A * quarters);
    return multistep({ prompt: waveScene(lam, v, A) }, [
      part(
        quantityProblem({
          prompt: t("What is the period of the wave?", "这列波的周期是多少？"),
          answer: T,
          unit: "s",
          mistakes: [
            {
              value: n(v).div(n(lam)),
              why: t("That is the frequency; the period is $\\frac{\\lambda}{v}$.", "那是频率；周期是 $\\frac{\\lambda}{v}$。"),
            },
          ],
          solution: t(
            `In one period the wave moves on one wavelength:

$$T = \\frac{\\lambda}{v} = \\frac{${lam}}{${v}} ${approx(T)} ${qty(T, "s")}.$$

**Check.** $\\lambda f = ${lam}\\times${show(n(v).div(n(lam)))} = ${v}\\ \\mathrm{m/s} = v$. ✓`,
            `一个周期内波向前传播一个波长：

$$T = \\frac{\\lambda}{v} = \\frac{${lam}}{${v}} ${approx(T)} ${qty(T, "s")}.$$

**检验。** $\\lambda f = ${lam}\\times${show(n(v).div(n(lam)))} = ${v}\\ \\mathrm{m/s} = v$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            `What path does any one particle of the medium travel in the first $${qty(time, "s")}$?`,
            `在最初的 $${qty(time, "s")}$ 内，介质中任一质点通过的路程是多少？`,
          ),
          answer: path,
          unit: "cm",
          mistakes: [
            {
              value: n(v).mul(time).mul(n(100)),
              why: t("That is how far the wave travels; the particle only oscillates.", "那是波传播的距离；质点只在原地振动。"),
            },
            { value: n(A), why: t("Count the quarter periods: each adds one amplitude.", "数一数有几个四分之一周期：每个增加一个振幅。") },
          ],
          solution: t(
            `The time is $\\frac{${show(time)}}{${show(T)}} = ${show(n(quarters).div(n(4)))}$ periods, ${quarters} quarter periods. In each quarter period a particle moves through one amplitude:

$$s = ${quarters}A = ${quarters}\\times${A} ${approx(path)} ${qty(path, "cm")}.$$

**Check.** Whatever its starting point, a particle covers $4A = ${4 * A}\\ \\mathrm{cm}$ in a period, and $${show(n(quarters).div(n(4)))}\\times${4 * A} = ${show(path)}\\ \\mathrm{cm}$. ✓`,
            `这段时间为 $\\frac{${show(time)}}{${show(T)}} = ${show(n(quarters).div(n(4)))}$ 个周期，即 ${quarters} 个四分之一周期。每个四分之一周期质点通过一个振幅：

$$s = ${quarters}A = ${quarters}\\times${A} ${approx(path)} ${qty(path, "cm")}.$$

**检验。** 无论从哪里开始，质点一个周期通过 $4A = ${4 * A}\\ \\mathrm{cm}$，$${show(n(quarters).div(n(4)))}\\times${4 * A} = ${show(path)}\\ \\mathrm{cm}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const waveHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("When the wave reaches a distant particle, and the path of the source meanwhile", "波传到远处质点的时间与此间波源质点的路程"),
  explanation: waveExplanation,
  generate(rng) {
    const [lam, v, A] = rng.cycle(waveCases);
    const T = n(lam).div(n(v));
    const quarters = rng.pick([5, 6, 7, 9]);
    const dx = n(lam).mul(n(quarters)).div(n(4));
    const time = dx.div(n(v));
    const path = n(A * quarters);
    return multistep(
      {
        prompt: t(
          `${waveScene(lam, v, A).en} At $t = 0$ the wave has just reached the particle $P$; the particle $Q$ is $${qty(dx, "m")}$ further along the $+x$ axis.`,
          `${waveScene(lam, v, A)["zh-CN"]}$t = 0$ 时波刚好传到质点 $P$，质点 $Q$ 在 $P$ 沿 $x$ 轴正方向 $${qty(dx, "m")}$ 处。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How long after $t = 0$ does $Q$ begin to move?", "$t = 0$ 之后经过多长时间 $Q$ 开始振动？"),
            answer: time,
            unit: "s",
            mistakes: [
              {
                value: T,
                why: t(
                  "The wave must travel the whole distance from $P$ to $Q$: $\\frac{\\Delta x}{v}$.",
                  "波要从 $P$ 传到 $Q$：时间为 $\\frac{\\Delta x}{v}$。",
                ),
              },
            ],
            solution: t(
              `The disturbance travels at the wave speed:

$$t = \\frac{\\Delta x}{v} = \\frac{${show(dx)}}{${v}} ${approx(time)} ${qty(time, "s")}.$$

**Check.** $\\Delta x = ${show(dx.div(n(lam)))}\\lambda$, so it takes $${show(dx.div(n(lam)))}T = ${show(dx.div(n(lam)).mul(T))}\\ \\mathrm{s}$. ✓`,
              `振动以波速向前传播：

$$t = \\frac{\\Delta x}{v} = \\frac{${show(dx)}}{${v}} ${approx(time)} ${qty(time, "s")}.$$

**检验。** $\\Delta x = ${show(dx.div(n(lam)))}\\lambda$，用时 $${show(dx.div(n(lam)))}T = ${show(dx.div(n(lam)).mul(T))}\\ \\mathrm{s}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What path has $P$ travelled by then?", "这段时间内质点 $P$ 通过的路程是多少？"),
            answer: path,
            unit: "cm",
            mistakes: [
              {
                value: dx.mul(n(100)),
                why: t(
                  "$P$ oscillates in place: count amplitudes, not the distance the wave went.",
                  "$P$ 在原地振动：要按振幅计算，不是波传播的距离。",
                ),
              },
            ],
            solution: t(
              `The period is $T = \\frac{\\lambda}{v} = ${show(T)}\\ \\mathrm{s}$, so $P$ oscillates for $\\frac{${show(time)}}{${show(T)}} = ${show(n(quarters).div(n(4)))}$ periods, ${quarters} quarter periods, each through one amplitude:

$$s = ${quarters}A = ${quarters}\\times${A} ${approx(path)} ${qty(path, "cm")}.$$

**Check.** $P$ started from its equilibrium position, so each quarter period is exactly one amplitude. ✓`,
              `周期 $T = \\frac{\\lambda}{v} = ${show(T)}\\ \\mathrm{s}$，$P$ 振动了 $\\frac{${show(time)}}{${show(T)}} = ${show(n(quarters).div(n(4)))}$ 个周期，即 ${quarters} 个四分之一周期，每个通过一个振幅：

$$s = ${quarters}A = ${quarters}\\times${A} ${approx(path)} ${qty(path, "cm")}.$$

**检验。** $P$ 从平衡位置开始振动，每个四分之一周期恰好通过一个振幅。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoWaveGraphs asks the period of a wave from its graph and the paths of particles as it travels. */
export const gaokaoWaveGraphs = examTopic(
  "gaokao-wave-graphs",
  t("Gaokao: Wave Graphs", "高考：波的图像"),
  t(
    "Exam questions on a wave graph: the period from the wavelength and speed, the path of a particle in a given time, and when the wave reaches a distant particle.",
    "波的图像的高考题：由波长和波速求周期，质点在一段时间内的路程，以及波传到远处质点的时间。",
  ),
  "waves-and-optics",
  ["wave-graphs"],
  ["simple-harmonic-motion"],
  t(
    "A wave graph is a photograph of all the particles at once; the papers ask what it says about one particle over time.",
    "波形图是所有质点在同一时刻的“照片”；高考考查从中读出某一质点随时间的运动。",
  ),
  [waveKp, waveHarderKp],
);
