import type { KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, beam, choiceProblem, decimal, qty, quantityProblem, show } from "@ga/subject-physics";

const g = Q.parse("9.8");
const half = Q.parse("0.5");

/** sin gives the sine of an angle in degrees as an exact decimal to eight places. */
const sin = (deg: number) => decimal(Math.sin((deg * Math.PI) / 180));

// ---------------------------------------------------------------- torque

const levers = [
  { en: "A spanner", zh: "扳手", what: "on the end of a spanner", whatZh: "扳手末端", d: [15, 20, 25, 30], F: [40, 50, 60, 80] },
  { en: "A door", zh: "门", what: "on the handle of a door", whatZh: "门把手", d: [70, 75, 80, 85], F: [10, 12, 15, 20] },
  { en: "A wheel nut", zh: "车轮螺母", what: "on a wheel brace", whatZh: "套筒扳手", d: [35, 40, 45, 50], F: [100, 120, 150, 200] },
  { en: "A tap", zh: "水龙头", what: "on the handle of a tap", whatZh: "水龙头把手", d: [4, 5, 6, 8], F: [5, 8, 10, 12] },
  { en: "A bicycle pedal", zh: "自行车脚踏", what: "on a bicycle pedal", whatZh: "自行车脚踏", d: [16, 17, 18], F: [150, 200, 250, 300] },
] as const;

const torqueBasic: KnowledgePointDef = {
  id: "torque-from-force-and-distance",
  title: t("The moment of a force", "力矩"),
  explanation: t(
    `A force can turn a body about a pivot or axis. Its turning effect is its **moment**, or **torque** $\\tau$: the force times the **perpendicular distance** $d$ from the pivot to its line of action,

$$\\tau = Fd,$$

in newton metres, $\\mathrm{N\\,m}$. A push of $50\\ \\mathrm{N}$ at right angles to a spanner $0.2\\ \\mathrm{m}$ from the nut has a moment of $50 \\times 0.2 = 10\\ \\mathrm{N\\,m}$. The same force farther from the pivot turns more, which is why door handles are far from the hinges.

> **Watch out.** Give the distance in metres: a spanner $20\\ \\mathrm{cm}$ long is $0.2\\ \\mathrm{m}$. And it is force **times** distance, not divided by it.`,
    `力可以使物体绕支点或转轴转动。力的转动效果叫**力矩** $\\tau$：等于力乘以支点到力的作用线的**垂直距离**（力臂）$d$，

$$\\tau = Fd,$$

单位是牛·米，$\\mathrm{N\\,m}$。在离螺母 $0.2\\ \\mathrm{m}$ 处垂直扳手推 $50\\ \\mathrm{N}$，力矩为 $50 \\times 0.2 = 10\\ \\mathrm{N\\,m}$。同样的力离支点越远，转动效果越大，所以门把手装在离合页远的一边。

> **注意。** 距离要用米作单位：$20\\ \\mathrm{cm}$ 的扳手是 $0.2\\ \\mathrm{m}$。力矩是力**乘以**距离，而不是除以距离。`,
  ),
  generate(rng) {
    const l = rng.cycle(levers);
    const cm = Q.of(rng.pick<number>(l.d));
    const F = Q.of(rng.pick<number>(l.F));
    const d = cm.div(Q.of(100));
    const tau = F.mul(d);
    return quantityProblem({
      prompt: t(
        `A force of $${qty(F, "N")}$ is applied at right angles ${l.what}, $${qty(cm, "cm")}$ from the pivot. What is the moment of the force about the pivot?`,
        `在${l.whatZh}上、离支点 $${qty(cm, "cm")}$ 处，垂直施加 $${qty(F, "N")}$ 的力。这个力对支点的力矩是多少？`,
      ),
      answer: tau,
      unit: "N·m",
      mistakes: [
        { value: F.mul(cm), why: t("Convert the distance to metres before multiplying.", "相乘之前要把距离换算成米。") },
        { value: F.div(d), why: t("The moment is the force times the distance, not divided by it.", "力矩是力乘以距离，而不是除以距离。") },
      ],
      solution: t(
        `The force is at right angles to the lever, so the perpendicular distance is $d = ${qty(cm, "cm")} = ${qty(d, "m")}$, and

$$\\tau = Fd = ${show(F)} \\times ${show(d)} ${approx(tau)} ${qty(tau, "N·m")}.$$

**Check.** Dividing the moment by the distance gives back the force: $${show(tau)} \\div ${show(d)} = ${show(F)}\\ \\mathrm{N}$. ✓`,
        `力与杠杆垂直，力臂为 $d = ${qty(cm, "cm")} = ${qty(d, "m")}$，所以

$$\\tau = Fd = ${show(F)} \\times ${show(d)} ${approx(tau)} ${qty(tau, "N·m")}.$$

**检验。** 力矩除以力臂得回力：$${show(tau)} \\div ${show(d)} = ${show(F)}\\ \\mathrm{N}$。✓`,
      ),
    });
  },
};

const angles = [30, 45, 60, 53, 37, 20, 70] as const;

const torqueAngle: KnowledgePointDef = {
  id: "torque-at-an-angle",
  title: t("A force at an angle", "斜着作用的力的力矩"),
  explanation: t(
    `When a force pulls at an angle $\\theta$ to the lever, only its component at right angles to the lever turns it. A force $F$ applied a distance $r$ from the pivot, at angle $\\theta$ to the lever, has the moment

$$\\tau = Fr\\sin\\theta.$$

Equivalently, $r\\sin\\theta$ is the perpendicular distance from the pivot to the line of the force. At $\\theta = 90^{\\circ}$, $\\sin\\theta = 1$ and the moment is largest; a force along the lever, $\\theta = 0$, does not turn it at all.

> **Watch out.** Use the sine of the angle between the force and the lever, not the cosine: the cosine gives the part of the force along the lever, which only pulls on the pivot.`,
    `力与杠杆成角 $\\theta$ 时，只有垂直于杠杆的分力使它转动。在离支点 $r$ 处、与杠杆成 $\\theta$ 角作用的力 $F$，力矩为

$$\\tau = Fr\\sin\\theta.$$

也可以说，$r\\sin\\theta$ 就是支点到力的作用线的垂直距离（力臂）。$\\theta = 90^{\\circ}$ 时 $\\sin\\theta = 1$，力矩最大；沿杠杆方向的力（$\\theta = 0$）根本不能使它转动。

> **注意。** 要用力与杠杆夹角的正弦，而不是余弦：余弦给出的是沿杠杆方向的分力，它只是拉支点。`,
  ),
  generate(rng) {
    const theta = rng.cycle(angles);
    const F = Q.of(rng.pick([20, 30, 40, 50, 60, 80]));
    const r = Q.parse(rng.pick(["0.2", "0.25", "0.3", "0.4", "0.5"]));
    const s = sin(theta);
    const c = sin(90 - theta);
    const tau = F.mul(r).mul(s);
    return quantityProblem({
      prompt: t(
        `A force of $${qty(F, "N")}$ pulls on a lever $${qty(r, "m")}$ from its pivot, at an angle of $${qty(Q.of(theta), "°")}$ to the lever. What is its moment about the pivot?`,
        `在离支点 $${qty(r, "m")}$ 处，一个 $${qty(F, "N")}$ 的力拉杠杆，力与杠杆成 $${qty(Q.of(theta), "°")}$ 角。它对支点的力矩是多少？`,
      ),
      answer: tau,
      unit: "N·m",
      mistakes: [
        {
          value: F.mul(r).mul(c),
          why: t(
            "Use the sine of the angle to the lever: the cosine gives the part along the lever, which does not turn it.",
            "要用与杠杆夹角的正弦：余弦给出沿杠杆的分力，它不产生转动。",
          ),
        },
        {
          value: F.mul(r),
          why: t(
            "The force is not at right angles: only its perpendicular component, $F\\sin\\theta$, turns the lever.",
            "力不垂直于杠杆：只有垂直分力 $F\\sin\\theta$ 使杠杆转动。",
          ),
        },
      ],
      solution: t(
        `Only the component of the force at right angles to the lever turns it, $F\\sin\\theta$, so

$$\\tau = Fr\\sin\\theta = ${show(F)} \\times ${show(r)} \\times \\sin ${theta}^{\\circ} \\approx ${qty(tau, "N·m")}.$$

**Check.** The moment is less than $Fr = ${show(F.mul(r))}\\ \\mathrm{N\\,m}$, the most the force could give at right angles. ✓`,
        `只有垂直于杠杆的分力 $F\\sin\\theta$ 使杠杆转动，所以

$$\\tau = Fr\\sin\\theta = ${show(F)} \\times ${show(r)} \\times \\sin ${theta}^{\\circ} \\approx ${qty(tau, "N·m")}.$$

**检验。** 力矩小于 $Fr = ${show(F.mul(r))}\\ \\mathrm{N\\,m}$，即这个力垂直作用时能产生的最大力矩。✓`,
      ),
    });
  },
};

const forceForTorque: KnowledgePointDef = {
  id: "force-for-a-torque",
  title: t("The force needed for a moment", "产生一定力矩所需的力"),
  explanation: t(
    `Rearranging $\\tau = Fd$ gives the force needed to produce a moment at a given distance:

$$F = \\frac{\\tau}{d}.$$

A nut that needs $60\\ \\mathrm{N\\,m}$ to loosen it needs $\\frac{60}{0.3} = 200\\ \\mathrm{N}$ on a spanner $0.3\\ \\mathrm{m}$ long, but only $100\\ \\mathrm{N}$ on one twice as long. A longer lever needs less force.

> **Watch out.** Divide the moment by the distance; multiplying gives a force that grows with the lever, the opposite of what happens.`,
    `把 $\\tau = Fd$ 变形，可以求出在一定距离处产生某一力矩所需的力：

$$F = \\frac{\\tau}{d}.$$

拧松一个需要 $60\\ \\mathrm{N\\,m}$ 力矩的螺母，用 $0.3\\ \\mathrm{m}$ 长的扳手需要 $\\frac{60}{0.3} = 200\\ \\mathrm{N}$ 的力，用两倍长的扳手只要 $100\\ \\mathrm{N}$。杠杆越长，越省力。

> **注意。** 要用力矩除以距离；如果相乘，得到的力会随杠杆变长而变大，与事实相反。`,
  ),
  generate(rng) {
    const tau = Q.of(rng.cycle([30, 40, 45, 60, 80, 90, 120, 150]));
    const cm = Q.of(rng.pick([20, 25, 30, 40, 50, 60]));
    const d = cm.div(Q.of(100));
    const F = tau.div(d);
    return quantityProblem({
      prompt: t(
        `A bolt needs a moment of $${qty(tau, "N·m")}$ to turn it. What force, at right angles to the spanner, must be applied $${qty(cm, "cm")}$ from the bolt?`,
        `转动一个螺栓需要 $${qty(tau, "N·m")}$ 的力矩。在离螺栓 $${qty(cm, "cm")}$ 处垂直扳手施力，需要多大的力？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        {
          value: tau.mul(d),
          why: t("Divide the moment by the distance: $F = \\frac{\\tau}{d}$.", "要用力矩除以距离：$F = \\frac{\\tau}{d}$。"),
        },
        {
          value: tau.div(cm),
          why: t("Give the distance in metres, since the moment is in newton metres.", "力矩以牛·米为单位，距离要用米。"),
        },
      ],
      solution: t(
        `The distance is $${qty(cm, "cm")} = ${qty(d, "m")}$. From $\\tau = Fd$,

$$F = \\frac{\\tau}{d} = \\frac{${show(tau)}}{${show(d)}} ${approx(F)} ${qty(F, "N")}.$$

**Check.** $${show(F)} \\times ${show(d)} ${approx(F.mul(d))} ${show(F.mul(d))}\\ \\mathrm{N\\,m}$, the moment needed. ✓`,
        `距离 $${qty(cm, "cm")} = ${qty(d, "m")}$。由 $\\tau = Fd$，

$$F = \\frac{\\tau}{d} = \\frac{${show(tau)}}{${show(d)}} ${approx(F)} ${qty(F, "N")}.$$

**检验。** $${show(F)} \\times ${show(d)} ${approx(F.mul(d))} ${show(F.mul(d))}\\ \\mathrm{N\\,m}$，正是所需的力矩。✓`,
      ),
    });
  },
};

/** torque teaches the moment of a force about a pivot. */
export const torque: TopicDef = {
  id: "torque",
  title: t("Moments and Torque", "力矩"),
  summary: t(
    "Find the moment of a force about a pivot, for a force at right angles or at an angle, and the force a moment needs.",
    "求力对支点的力矩（力垂直或斜着作用），以及产生一定力矩所需的力。",
  ),
  strand: "mechanics",
  prerequisites: ["resultant-force"],
  encompasses: [],
  intro: t(
    `Push a door near its hinges and it hardly moves; push the same amount at the handle and it swings open. A force can turn a body as well as move it, and how much it turns depends on where and in which direction it acts, not only on its size.

The turning effect of a force is its **moment**, also called **torque**: the force times the perpendicular distance from the pivot to the line along which it acts. Spanners, crowbars, bottle openers and the handlebars of a bicycle all use long distances to make small forces turn things.

In this lesson we find the moments of forces at right angles and at an angle to a lever, and the force needed to produce a moment.`,
    `在靠近合页处推门，门几乎不动；在门把手处用同样大的力推，门就开了。力不仅能使物体移动，还能使物体转动；转动效果不仅取决于力的大小，还取决于力作用在哪里、沿什么方向。

力的转动效果叫**力矩**：力乘以支点到力的作用线的垂直距离。扳手、撬棍、开瓶器和自行车车把，都是用较长的力臂，让较小的力转动物体。

这节课求力垂直于杠杆或斜着作用时的力矩，以及产生一定力矩所需的力。`,
  ),
  knowledgePoints: [torqueBasic, torqueAngle, forceForTorque],
};

// ---------------------------------------------------------------- rotational equilibrium

const seesaw: KnowledgePointDef = {
  id: "balancing-a-see-saw",
  title: t("Balancing a see-saw", "使跷跷板平衡"),
  explanation: t(
    `A body that does not turn is in **rotational equilibrium**: the moments about any point balance. This is the **principle of moments**:

$$\\text{sum of clockwise moments} = \\text{sum of anticlockwise moments}.$$

On a see-saw pivoted at its centre, a child of weight $W_1$ at distance $d_1$ balances a child of weight $W_2$ at distance $d_2$ on the other side when $W_1 d_1 = W_2 d_2$. Since $W = mg$, the $g$ cancels and $m_1 d_1 = m_2 d_2$: a heavier child sits closer to the pivot.

> **Watch out.** Distances are measured from the **pivot**, not from the ends. The heavier person sits nearer the pivot, so the answer must be shorter on the heavier side.`,
    `不转动的物体处于**转动平衡**：对任一点的力矩相互抵消。这就是**力矩平衡条件**（杠杆平衡条件）：

$$\\text{顺时针力矩之和} = \\text{逆时针力矩之和}.$$

在中点支起的跷跷板上，重 $W_1$、离支点 $d_1$ 的孩子与另一侧重 $W_2$、离支点 $d_2$ 的孩子平衡时，$W_1 d_1 = W_2 d_2$。因为 $W = mg$，$g$ 约去，$m_1 d_1 = m_2 d_2$：较重的孩子坐得离支点较近。

> **注意。** 距离从**支点**量起，而不是从两端量起。较重的人坐得离支点较近，所以较重一侧的距离应较短。`,
  ),
  generate(rng) {
    const m1 = Q.of(rng.cycle([20, 25, 30, 35, 40, 45]));
    const m2 = Q.of(rng.pick([30, 40, 50, 60]));
    const d1 = Q.parse(rng.pick(["1.2", "1.5", "1.6", "2", "2.4"]));
    const d2 = m1.mul(d1).div(m2);
    const figure = {
      svg: beam({
        length: 5,
        pivot: 2.5,
        loads: [
          { at: 2.5 - d1.toNumber(), label: `${show(m1)} kg`, kind: "block" },
          { at: Math.min(4.9, 2.5 + d2.toNumber()), label: `${show(m2)} kg`, kind: "block", accent: true },
        ],
        spans: [
          { from: 2.5 - d1.toNumber(), to: 2.5, label: `${show(d1)} m` },
          { from: 2.5, to: Math.min(4.9, 2.5 + d2.toNumber()), label: "d" },
        ],
      }),
      alt: t(
        `A see-saw on a central pivot: ${show(m1)} kg sits ${show(d1)} m to the left of the pivot, ${show(m2)} kg at an unknown distance d to the right.`,
        `中点支起的跷跷板：${show(m1)} kg 坐在支点左侧 ${show(d1)} m 处，${show(m2)} kg 坐在支点右侧未知距离 d 处。`,
      ),
    };
    const problem = quantityProblem({
      prompt: t(
        `A see-saw is pivoted at its centre. A child of mass $${qty(m1, "kg")}$ sits $${qty(d1, "m")}$ from the pivot. How far from the pivot, on the other side, must a person of mass $${qty(m2, "kg")}$ sit to balance it?`,
        `跷跷板在中点支起。质量为 $${qty(m1, "kg")}$ 的孩子坐在离支点 $${qty(d1, "m")}$ 处。质量为 $${qty(m2, "kg")}$ 的人应坐在另一侧离支点多远处，跷跷板才能平衡？`,
      ),
      answer: d2,
      unit: "m",
      mistakes: [
        {
          value: m2.mul(d1).div(m1),
          why: t(
            "The heavier person sits nearer the pivot: $m_1 d_1 = m_2 d_2$ gives $d_2 = \\frac{m_1 d_1}{m_2}$.",
            "较重的人坐得离支点较近：由 $m_1 d_1 = m_2 d_2$ 得 $d_2 = \\frac{m_1 d_1}{m_2}$。",
          ),
        },
        { value: d1, why: t("Equal distances balance only equal masses.", "只有质量相等时，距离相等才能平衡。") },
      ],
      solution: t(
        `Take moments about the pivot. The weights are $m_1 g$ and $m_2 g$, and $g$ cancels, so for balance

$$m_1 d_1 = m_2 d_2 \\quad\\Rightarrow\\quad d_2 = \\frac{m_1 d_1}{m_2} = \\frac{${show(m1)} \\times ${show(d1)}}{${show(m2)}} ${approx(d2)} ${qty(d2, "m")}.$$

**Check.** $${show(m2)} \\times ${show(d2)} ${approx(m2.mul(d2))} ${show(m2.mul(d2))}$ and $${show(m1)} \\times ${show(d1)} = ${show(m1.mul(d1))}$: the moments balance. ✓`,
        `对支点取力矩。两人重力分别为 $m_1 g$ 和 $m_2 g$，$g$ 约去，平衡时

$$m_1 d_1 = m_2 d_2 \\quad\\Rightarrow\\quad d_2 = \\frac{m_1 d_1}{m_2} = \\frac{${show(m1)} \\times ${show(d1)}}{${show(m2)}} ${approx(d2)} ${qty(d2, "m")}.$$

**检验。** $${show(m2)} \\times ${show(d2)} ${approx(m2.mul(d2))} ${show(m2.mul(d2))}$，$${show(m1)} \\times ${show(d1)} = ${show(m1.mul(d1))}$：力矩平衡。✓`,
      ),
    });
    return { ...problem, figure };
  },
};

const leverEffort: KnowledgePointDef = {
  id: "force-to-balance-a-lever",
  title: t("The force that balances a lever", "使杠杆平衡的力"),
  explanation: t(
    `A lever lets a small force balance a large load. With the load $W$ at distance $d_1$ from the pivot and the effort $F$ at distance $d_2$ on the other side, moments about the pivot give

$$F d_2 = W d_1, \\qquad F = \\frac{W d_1}{d_2}.$$

A crowbar holding up a $600\\ \\mathrm{N}$ load $0.1\\ \\mathrm{m}$ from the pivot needs only $\\frac{600 \\times 0.1}{1.2} = 50\\ \\mathrm{N}$ pushed down $1.2\\ \\mathrm{m}$ from it.

> **Watch out.** The force on the long side is the **smaller** one: put the load's distance on top, $F = \\frac{W d_1}{d_2}$.`,
    `杠杆能用较小的力平衡较大的负载。负载 $W$ 离支点 $d_1$，动力 $F$ 在另一侧离支点 $d_2$，对支点取力矩得

$$F d_2 = W d_1, \\qquad F = \\frac{W d_1}{d_2}.$$

撬棍撬起离支点 $0.1\\ \\mathrm{m}$、重 $600\\ \\mathrm{N}$ 的重物，在离支点 $1.2\\ \\mathrm{m}$ 处只需向下压 $\\frac{600 \\times 0.1}{1.2} = 50\\ \\mathrm{N}$。

> **注意。** 力臂长的一侧的力**较小**：负载的力臂在分子上，$F = \\frac{W d_1}{d_2}$。`,
  ),
  generate(rng) {
    const cases = [
      { en: "a crowbar", zh: "撬棍", W: [400, 500, 600, 800], d1: ["0.1", "0.15", "0.2"], d2: ["1", "1.2", "1.5"] },
      { en: "a lever", zh: "杠杆", W: [300, 450, 600], d1: ["0.25", "0.3", "0.4"], d2: ["1.2", "1.5"] },
      {
        en: "a long plank as a lever",
        zh: "当作杠杆用的长木板",
        W: [900, 1000, 1200],
        d1: ["0.3", "0.4", "0.5"],
        d2: ["2", "2.5", "3"],
      },
    ] as const;
    const c = rng.cycle(cases);
    const W = Q.of(rng.cycle<number>(c.W));
    const d1 = Q.parse(rng.pick<string>(c.d1));
    const d2 = Q.parse(rng.pick<string>(c.d2));
    const F = W.mul(d1).div(d2);
    const length = d1.add(d2).toNumber();
    const figure = {
      svg: beam({
        length,
        pivot: d1.toNumber(),
        loads: [
          { at: 0, label: `${show(W)} N`, kind: "down" },
          { at: length, label: "F", kind: "down", accent: true },
        ],
        spans: [
          { from: 0, to: d1.toNumber(), label: `${show(d1)} m` },
          { from: d1.toNumber(), to: length, label: `${show(d2)} m` },
        ],
      }),
      alt: t(
        `A lever on a pivot: a load of ${show(W)} N pushes down ${show(d1)} m to the left of the pivot, and an unknown force F pushes down ${show(d2)} m to the right.`,
        `支在支点上的杠杆：${show(W)} N 的负载在支点左侧 ${show(d1)} m 处向下压，未知的力 F 在支点右侧 ${show(d2)} m 处向下压。`,
      ),
    };
    const problem = quantityProblem({
      prompt: t(
        `Using ${c.en}, a load of $${qty(W, "N")}$ is held $${qty(d1, "m")}$ from the pivot. What force pushing down $${qty(d2, "m")}$ from the pivot on the other side holds it in balance?`,
        `用${c.zh}撑住离支点 $${qty(d1, "m")}$ 处 $${qty(W, "N")}$ 的负载。在另一侧离支点 $${qty(d2, "m")}$ 处向下用多大的力，才能使它平衡？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        {
          value: W.mul(d2).div(d1),
          why: t(
            "The longer distance needs the smaller force: $F = \\frac{W d_1}{d_2}$.",
            "力臂长的一侧所需的力较小：$F = \\frac{W d_1}{d_2}$。",
          ),
        },
        {
          value: W,
          why: t(
            "A lever does not need an equal force: the moments balance, not the forces.",
            "杠杆不需要相等的力：平衡的是力矩，而不是力。",
          ),
        },
      ],
      solution: t(
        `Take moments about the pivot. The load turns the lever one way and the force the other, so for balance

$$F \\times ${show(d2)} = ${show(W)} \\times ${show(d1)} \\quad\\Rightarrow\\quad F = \\frac{${show(W)} \\times ${show(d1)}}{${show(d2)}} ${approx(F)} ${qty(F, "N")}.$$

**Check.** The force is smaller than the load because it acts ${show(d2.div(d1))} times as far from the pivot. ✓`,
        `对支点取力矩。负载和动力使杠杆向相反方向转动，平衡时

$$F \\times ${show(d2)} = ${show(W)} \\times ${show(d1)} \\quad\\Rightarrow\\quad F = \\frac{${show(W)} \\times ${show(d1)}}{${show(d2)}} ${approx(F)} ${qty(F, "N")}.$$

**检验。** 动力的力臂是负载力臂的 ${show(d2.div(d1))} 倍，所以动力比负载小。✓`,
      ),
    });
    return { ...problem, figure };
  },
};

const uniformBeam: KnowledgePointDef = {
  id: "weight-of-a-uniform-beam",
  title: t("A beam whose weight counts", "考虑横梁自身重力"),
  explanation: t(
    `A beam has weight of its own. For a **uniform** beam, the whole weight acts at its **centre**, halfway along, its centre of gravity. When the pivot is not at the centre, the beam's own weight has a moment about it, which must be balanced like any other.

A uniform plank $4\\ \\mathrm{m}$ long and $200\\ \\mathrm{N}$ in weight, pivoted $1\\ \\mathrm{m}$ from one end, has its weight acting $2 - 1 = 1\\ \\mathrm{m}$ beyond the pivot. A load at the near end, $1\\ \\mathrm{m}$ from the pivot, balances it when $L \\times 1 = 200 \\times 1$, so $L = 200\\ \\mathrm{N}$.

> **Watch out.** Measure the moment arm of the beam's weight from the **pivot** to the beam's **centre**: half the length minus the distance from the end to the pivot.`,
    `横梁本身有重力。**均匀**横梁的全部重力都作用在它的**中点**，即它的重心。支点不在中点时，横梁自身的重力对支点有力矩，和其他力矩一样需要平衡。

长 $4\\ \\mathrm{m}$、重 $200\\ \\mathrm{N}$ 的均匀木板，在离一端 $1\\ \\mathrm{m}$ 处支起，重力作用点在支点另一侧 $2 - 1 = 1\\ \\mathrm{m}$ 处。在近端（离支点 $1\\ \\mathrm{m}$）挂重物 $L$，平衡时 $L \\times 1 = 200 \\times 1$，所以 $L = 200\\ \\mathrm{N}$。

> **注意。** 横梁重力的力臂是从**支点**到横梁**中点**的距离：等于半个梁长减去端点到支点的距离。`,
  ),
  generate(rng) {
    const L = Q.of(rng.cycle([4, 5, 6, 3, 8]));
    const W = Q.of(rng.pick([100, 120, 150, 200, 240]));
    const p = Q.parse(rng.pick(["0.5", "1", "1.2"]));
    const arm = L.div(Q.of(2)).sub(p);
    const load = W.mul(arm).div(p);
    const figure = {
      svg: beam({
        length: L.toNumber(),
        pivot: p.toNumber(),
        loads: [{ at: 0, label: "?", kind: "down", accent: true }],
        centre: `${show(W)} N`,
        spans: [
          { from: 0, to: p.toNumber(), label: `${show(p)} m` },
          { from: 0, to: L.toNumber(), label: `${show(L)} m` },
        ],
      }),
      alt: t(
        `A uniform beam ${show(L)} m long, weight ${show(W)} N acting at its centre, rests on a pivot ${show(p)} m from its left end; an unknown load hangs from the left end.`,
        `长 ${show(L)} m 的均匀横梁，重 ${show(W)} N，作用在中点；支点离左端 ${show(p)} m；左端挂着未知的重物。`,
      ),
    };
    const problem = quantityProblem({
      prompt: t(
        `A uniform beam $${qty(L, "m")}$ long weighs $${qty(W, "N")}$. It rests on a pivot $${qty(p, "m")}$ from one end. What weight hung from that end keeps the beam level?`,
        `一根长 $${qty(L, "m")}$、重 $${qty(W, "N")}$ 的均匀横梁，支在离一端 $${qty(p, "m")}$ 处。在这一端挂多重的物体，横梁才能保持水平？`,
      ),
      answer: load,
      unit: "N",
      mistakes: [
        {
          value: W.mul(L.div(Q.of(2))).div(p),
          why: t(
            "The beam's weight acts at its centre, measured from the pivot: $\\frac{L}{2} - p$, not $\\frac{L}{2}$.",
            "横梁重力作用在中点，力臂从支点量起：是 $\\frac{L}{2} - p$，而不是 $\\frac{L}{2}$。",
          ),
        },
        {
          value: W.mul(L.sub(p)).div(p),
          why: t("The whole weight acts at the centre, not at the far end.", "全部重力作用在中点，而不是远端。"),
        },
        {
          value: W,
          why: t(
            "The two moment arms differ, so the load need not equal the beam's weight.",
            "两个力臂不相等，所以重物不必等于横梁的重力。",
          ),
        },
      ],
      solution: t(
        `The beam's weight acts at its centre, $${show(L.div(Q.of(2)))}\\ \\mathrm{m}$ from the end, so $${show(L.div(Q.of(2)))} - ${show(p)} = ${qty(arm, "m")}$ beyond the pivot. The load at the end is $${qty(p, "m")}$ from the pivot on the other side. Taking moments about the pivot,

$$X \\times ${show(p)} = ${show(W)} \\times ${show(arm)} \\quad\\Rightarrow\\quad X = \\frac{${show(W)} \\times ${show(arm)}}{${show(p)}} ${approx(load)} ${qty(load, "N")}.$$

**Check.** Clockwise and anticlockwise moments are both $${show(W.mul(arm))}\\ \\mathrm{N\\,m}$. ✓`,
        `横梁重力作用在中点，离端点 $${show(L.div(Q.of(2)))}\\ \\mathrm{m}$，在支点另一侧 $${show(L.div(Q.of(2)))} - ${show(p)} = ${qty(arm, "m")}$ 处。端点的重物在支点这一侧 $${qty(p, "m")}$ 处。对支点取力矩，

$$X \\times ${show(p)} = ${show(W)} \\times ${show(arm)} \\quad\\Rightarrow\\quad X = \\frac{${show(W)} \\times ${show(arm)}}{${show(p)}} ${approx(load)} ${qty(load, "N")}.$$

**检验。** 顺时针和逆时针力矩都是 $${show(W.mul(arm))}\\ \\mathrm{N\\,m}$。✓`,
      ),
    });
    return { ...problem, figure };
  },
};

/** rotationalEquilibrium teaches the principle of moments for see-saws, levers and beams. */
export const rotationalEquilibrium: TopicDef = {
  id: "rotational-equilibrium",
  title: t("The Principle of Moments", "力矩平衡"),
  summary: t(
    "Balance see-saws, levers and beams with the principle of moments, counting the weight of a uniform beam at its centre.",
    "用力矩平衡条件使跷跷板、杠杆和横梁平衡，均匀横梁的重力作用在中点。",
  ),
  strand: "mechanics",
  prerequisites: ["torque", "equilibrium-of-forces"],
  encompasses: [{ topic: "torque", weight: 0.3 }],
  intro: t(
    `A body at rest must not only have no resultant force on it: it must not start to turn either. For that, the turning effects of the forces on it must cancel. About any point, the moments turning it clockwise add up to the moments turning it anticlockwise: this is the **principle of moments**.

It explains why a light child can balance a heavy adult on a see-saw by sitting farther out, how a crowbar lifts a rock, and how much a plank sticking out over a wall can carry before it tips. A beam's own weight counts too: for a uniform beam it acts at the centre.

In this lesson we balance see-saws, levers and beams by taking moments about the pivot.`,
    `静止的物体不仅所受合力为零，还不能开始转动。为此，作用在它上面的各个力的转动效果必须相互抵消：对任一点，使物体顺时针转动的力矩之和等于使它逆时针转动的力矩之和。这就是**力矩平衡条件**。

它说明了为什么轻的孩子坐得远一些就能和重的大人在跷跷板上平衡，撬棍怎样撬起石块，一块伸出墙外的木板能承受多重才不会翻倒。横梁自身的重力也要算上：均匀横梁的重力作用在中点。

这节课对支点取力矩，使跷跷板、杠杆和横梁平衡。`,
  ),
  knowledgePoints: [seesaw, leverEffort, uniformBeam],
};

// ---------------------------------------------------------------- centre of mass

const twoMasses: KnowledgePointDef = {
  id: "centre-of-mass-of-two-masses",
  title: t("The centre of mass of two masses", "两个质点的质心"),
  explanation: t(
    `The **centre of mass** of a body is the point that moves as if all its mass were there; in a uniform gravitational field it is also the centre of gravity, the point the body balances on. For masses $m_1$ and $m_2$ at positions $x_1$ and $x_2$ along a line,

$$x_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}.$$

Two masses of $1\\ \\mathrm{kg}$ and $3\\ \\mathrm{kg}$ at the ends of a light rod $2\\ \\mathrm{m}$ long have their centre of mass $\\frac{3 \\times 2}{4} = 1.5\\ \\mathrm{m}$ from the lighter one: closer to the heavier mass.

> **Watch out.** The centre of mass lies nearer the **heavier** mass, not halfway. Measuring from the lighter mass, the heavier one's mass goes on top.`,
    `物体的**质心**是这样一个点：物体运动时，好像全部质量都集中在这一点。在均匀的重力场中，它也是重心，即物体能在其上平衡的点。质量为 $m_1$、$m_2$ 的两个质点分别位于直线上 $x_1$、$x_2$ 处，

$$x_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}.$$

$2\\ \\mathrm{m}$ 长的轻杆两端分别固定 $1\\ \\mathrm{kg}$ 和 $3\\ \\mathrm{kg}$ 的质点，质心离较轻的质点 $\\frac{3 \\times 2}{4} = 1.5\\ \\mathrm{m}$：更靠近较重的质点。

> **注意。** 质心更靠近**较重**的质点，而不在正中间。从较轻的质点量起时，分子上是较重质点的质量。`,
  ),
  generate(rng) {
    const m1 = Q.of(rng.cycle([1, 2, 3, 4, 5]));
    const m2 = Q.of(rng.pick([2, 3, 6, 7, 8, 9]));
    const L = Q.parse(rng.pick(["0.6", "1", "1.2", "1.5", "2"]));
    const x = m2.mul(L).div(m1.add(m2));
    return quantityProblem({
      prompt: t(
        `Masses of $${qty(m1, "kg")}$ and $${qty(m2, "kg")}$ are fixed to the ends of a light rod $${qty(L, "m")}$ long. How far from the $${qty(m1, "kg")}$ mass is the centre of mass?`,
        `一根长 $${qty(L, "m")}$ 的轻杆两端分别固定着 $${qty(m1, "kg")}$ 和 $${qty(m2, "kg")}$ 的质点。质心离 $${qty(m1, "kg")}$ 的质点多远？`,
      ),
      answer: x,
      unit: "m",
      mistakes: [
        {
          value: m1.mul(L).div(m1.add(m2)),
          why: t(
            "This is the distance from the other mass: measured from $m_1$, it is $\\frac{m_2 L}{m_1 + m_2}$.",
            "这是离另一个质点的距离：从 $m_1$ 量起是 $\\frac{m_2 L}{m_1 + m_2}$。",
          ),
        },
        { value: L.div(Q.of(2)), why: t("The centre of mass is halfway only for equal masses.", "只有两个质量相等时，质心才在正中间。") },
        { value: m2.mul(L), why: t("Divide by the total mass, $m_1 + m_2$.", "还要除以总质量 $m_1 + m_2$。") },
      ],
      solution: t(
        `Put the $${qty(m1, "kg")}$ mass at $x_1 = 0$ and the $${qty(m2, "kg")}$ mass at $x_2 = ${qty(L, "m")}$:

$$x_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} = \\frac{${show(m1)} \\times 0 + ${show(m2)} \\times ${show(L)}}{${show(m1)} + ${show(m2)}} ${approx(x)} ${qty(x, "m")}.$$

**Check.** Moments about the centre of mass balance: $${show(m1)} \\times ${show(x)} \\approx ${show(m2)} \\times ${show(L.sub(x))}$, both about $${show(m1.mul(x))}$. ✓`,
        `设 $${qty(m1, "kg")}$ 的质点在 $x_1 = 0$，$${qty(m2, "kg")}$ 的质点在 $x_2 = ${qty(L, "m")}$：

$$x_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} = \\frac{${show(m1)} \\times 0 + ${show(m2)} \\times ${show(L)}}{${show(m1)} + ${show(m2)}} ${approx(x)} ${qty(x, "m")}.$$

**检验。** 对质心的力矩平衡：$${show(m1)} \\times ${show(x)} \\approx ${show(m2)} \\times ${show(L.sub(x))}$，都约为 $${show(m1.mul(x))}$。✓`,
      ),
    });
  },
};

const threeMasses: KnowledgePointDef = {
  id: "centre-of-mass-of-three-masses",
  title: t("Several masses on a line", "直线上的多个质点"),
  explanation: t(
    `For any number of masses along a line, each mass times its position is added up and divided by the total mass:

$$x_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2 + m_3 x_3}{m_1 + m_2 + m_3}.$$

Masses of $2$, $1$ and $1\\ \\mathrm{kg}$ at $0$, $1$ and $3\\ \\mathrm{m}$ have $x_{\\text{cm}} = \\frac{0 + 1 + 3}{4} = 1\\ \\mathrm{m}$.

> **Watch out.** Weight each position by its mass: the plain average of the positions is the centre of mass only when the masses are equal.`,
    `直线上任意多个质点，把每个质量与它的位置相乘后相加，再除以总质量：

$$x_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2 + m_3 x_3}{m_1 + m_2 + m_3}.$$

质量分别为 $2$、$1$、$1\\ \\mathrm{kg}$ 的质点位于 $0$、$1$、$3\\ \\mathrm{m}$ 处，$x_{\\text{cm}} = \\frac{0 + 1 + 3}{4} = 1\\ \\mathrm{m}$。

> **注意。** 每个位置都要乘以它的质量：只有质量都相等时，位置的简单平均值才是质心。`,
  ),
  generate(rng) {
    const sets = [
      [2, 3, 5],
      [1, 4, 3],
      [3, 1, 2],
      [4, 2, 2],
      [5, 3, 2],
      [2, 2, 6],
      [1, 2, 3],
      [6, 3, 1],
    ] as const;
    const ms = rng.cycle(sets).map((m) => Q.of(m));
    const xs = rng
      .pick([
        [0, 2, 5],
        [0, 1, 4],
        [0, 3, 6],
        [0, 4, 10],
        [0, 0.5, 2],
      ])
      .map((x) => Q.parse(String(x)));
    const [m1, m2, m3] = ms as [Q, Q, Q];
    const [x1, x2, x3] = xs as [Q, Q, Q];
    const top = m1.mul(x1).add(m2.mul(x2)).add(m3.mul(x3));
    const total = m1.add(m2).add(m3);
    const xcm = top.div(total);
    const plain = x1.add(x2).add(x3).div(Q.of(3));
    return quantityProblem({
      prompt: t(
        `Three small masses lie along a line: $${qty(m1, "kg")}$ at $x = ${show(x1)}\\ \\mathrm{m}$, $${qty(m2, "kg")}$ at $x = ${show(x2)}\\ \\mathrm{m}$ and $${qty(m3, "kg")}$ at $x = ${show(x3)}\\ \\mathrm{m}$. Where is their centre of mass, as a value of $x$?`,
        `三个小质点在一条直线上：$${qty(m1, "kg")}$ 在 $x = ${show(x1)}\\ \\mathrm{m}$ 处，$${qty(m2, "kg")}$ 在 $x = ${show(x2)}\\ \\mathrm{m}$ 处，$${qty(m3, "kg")}$ 在 $x = ${show(x3)}\\ \\mathrm{m}$ 处。它们的质心在 $x$ 等于多少处？`,
      ),
      answer: xcm,
      unit: "m",
      mistakes: [
        {
          value: plain,
          why: t(
            "Weight each position by its mass; the plain average treats the masses as equal.",
            "每个位置要乘以它的质量；简单平均相当于把质量看作相等。",
          ),
        },
        { value: top, why: t("Divide by the total mass.", "还要除以总质量。") },
      ],
      solution: t(
        `Multiply each position by its mass, add, and divide by the total mass, $${show(total)}\\ \\mathrm{kg}$:

$$x_{\\text{cm}} = \\frac{${show(m1)} \\times ${show(x1)} + ${show(m2)} \\times ${show(x2)} + ${show(m3)} \\times ${show(x3)}}{${show(total)}} = \\frac{${show(top)}}{${show(total)}} ${approx(xcm)} ${qty(xcm, "m")}.$$

**Check.** The centre of mass lies between the outer masses, $${show(x1)}$ and $${show(x3)}\\ \\mathrm{m}$, as it must. ✓`,
        `每个位置乘以它的质量，相加，再除以总质量 $${show(total)}\\ \\mathrm{kg}$：

$$x_{\\text{cm}} = \\frac{${show(m1)} \\times ${show(x1)} + ${show(m2)} \\times ${show(x2)} + ${show(m3)} \\times ${show(x3)}}{${show(total)}} = \\frac{${show(top)}}{${show(total)}} ${approx(xcm)} ${qty(xcm, "m")}.$$

**检验。** 质心在最外侧两个质点（$${show(x1)}$ 和 $${show(x3)}\\ \\mathrm{m}$）之间，符合要求。✓`,
      ),
    });
  },
};

const massForCentre: KnowledgePointDef = {
  id: "mass-to-place-the-centre-of-mass",
  title: t("Choosing a mass to move the centre of mass", "移动质心所需的质量"),
  explanation: t(
    `Turning the formula round finds the mass that puts the centre of mass at a chosen point. With $m_1$ at one end of a light rod of length $L$ and the centre of mass to be $x$ from it, moments about the centre of mass give

$$m_1 x = m_2 (L - x), \\qquad m_2 = \\frac{m_1 x}{L - x}.$$

To bring the centre of mass of a $2\\ \\mathrm{kg}$ mass and a rod $1\\ \\mathrm{m}$ long to $0.8\\ \\mathrm{m}$ from it, the other end needs $\\frac{2 \\times 0.8}{0.2} = 8\\ \\mathrm{kg}$.

> **Watch out.** The centre of mass is far from $m_1$, so $m_2$ must be the **larger** mass: $m_1$ is multiplied by its own distance $x$.`,
    `把公式反过来，可以求出使质心落在指定位置所需的质量。轻杆长 $L$，$m_1$ 在一端，要使质心离它 $x$，对质心取力矩得

$$m_1 x = m_2 (L - x), \\qquad m_2 = \\frac{m_1 x}{L - x}.$$

要使 $2\\ \\mathrm{kg}$ 的质点与 $1\\ \\mathrm{m}$ 长的杆另一端的质点的质心离它 $0.8\\ \\mathrm{m}$，另一端需要 $\\frac{2 \\times 0.8}{0.2} = 8\\ \\mathrm{kg}$。

> **注意。** 质心离 $m_1$ 较远，所以 $m_2$ 一定是**较大**的质量：$m_1$ 乘以它自己到质心的距离 $x$。`,
  ),
  generate(rng) {
    const m1 = Q.of(rng.cycle([2, 3, 4, 5, 6, 1]));
    const L = Q.of(rng.pick([1, 2, 3]));
    const frac = Q.parse(rng.pick(["0.6", "0.75", "0.8", "0.7"]));
    const x = L.mul(frac);
    const m2 = m1.mul(x).div(L.sub(x));
    return quantityProblem({
      prompt: t(
        `A $${qty(m1, "kg")}$ mass is fixed to one end of a light rod $${qty(L, "m")}$ long. What mass must be fixed to the other end so that the centre of mass is $${qty(x, "m")}$ from the $${qty(m1, "kg")}$ mass?`,
        `一根长 $${qty(L, "m")}$ 的轻杆一端固定着 $${qty(m1, "kg")}$ 的质点。另一端要固定多大的质量，才能使质心离 $${qty(m1, "kg")}$ 的质点 $${qty(x, "m")}$？`,
      ),
      answer: m2,
      unit: "kg",
      mistakes: [
        {
          value: m1.mul(L.sub(x)).div(x),
          why: t(
            "The centre of mass is nearer the heavier mass, so the far mass must be the larger: $m_2 = \\frac{m_1 x}{L - x}$.",
            "质心靠近较重的质点，所以另一端的质量较大：$m_2 = \\frac{m_1 x}{L - x}$。",
          ),
        },
        {
          value: m1.mul(x).div(L),
          why: t(
            "Each mass's moment uses its own distance from the centre of mass: $m_2$'s is $L - x$.",
            "每个质量的力矩用它自己到质心的距离：$m_2$ 的是 $L - x$。",
          ),
        },
      ],
      solution: t(
        `The $${qty(m1, "kg")}$ mass is $x = ${qty(x, "m")}$ from the centre of mass and the other is $L - x = ${qty(L.sub(x), "m")}$ from it. Their moments about it balance:

$$${show(m1)} \\times ${show(x)} = m_2 \\times ${show(L.sub(x))} \\quad\\Rightarrow\\quad m_2 = \\frac{${show(m1.mul(x))}}{${show(L.sub(x))}} ${approx(m2)} ${qty(m2, "kg")}.$$

**Check.** $x_{\\text{cm}} = \\frac{${show(m2)} \\times ${show(L)}}{${show(m1)} + ${show(m2)}} ${approx(m2.mul(L).div(m1.add(m2)))} ${show(m2.mul(L).div(m1.add(m2)))}\\ \\mathrm{m}$. ✓`,
        `$${qty(m1, "kg")}$ 的质点离质心 $x = ${qty(x, "m")}$，另一个离质心 $L - x = ${qty(L.sub(x), "m")}$。两者对质心的力矩平衡：

$$${show(m1)} \\times ${show(x)} = m_2 \\times ${show(L.sub(x))} \\quad\\Rightarrow\\quad m_2 = \\frac{${show(m1.mul(x))}}{${show(L.sub(x))}} ${approx(m2)} ${qty(m2, "kg")}.$$

**检验。** $x_{\\text{cm}} = \\frac{${show(m2)} \\times ${show(L)}}{${show(m1)} + ${show(m2)}} ${approx(m2.mul(L).div(m1.add(m2)))} ${show(m2.mul(L).div(m1.add(m2)))}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

/** centreOfMass teaches the centre of mass of point masses along a line. */
export const centreOfMass: TopicDef = {
  id: "centre-of-mass",
  title: t("Centre of Mass", "质心"),
  summary: t(
    "Find the centre of mass of two or three masses along a line, and the mass that puts it at a chosen point.",
    "求直线上两个或三个质点的质心，以及使质心落在指定位置所需的质量。",
  ),
  strand: "mechanics",
  prerequisites: ["rotational-equilibrium"],
  encompasses: [],
  intro: t(
    `A thrown hammer tumbles as it flies, but one point of it follows a smooth parabola, as a thrown stone would: its **centre of mass**. A body moves as if all its mass were gathered there, and, when gravity is the same everywhere across it, it balances when supported there.

The centre of mass is an average of the positions of the parts of a body, each counted by its mass, so it lies nearer the heavier parts. A hammer's is near its head; the centre of mass of the Earth and the Moon lies inside the Earth.

In this lesson we find the centre of mass of masses along a line, and the mass needed to move it to a chosen point.`,
    `抛出的锤子在空中翻转，但它上面有一点像抛出的石块一样沿平滑的抛物线运动：这就是它的**质心**。物体运动时，就好像全部质量都集中在这一点；在重力处处相同时，支起这一点物体就能平衡。

质心是物体各部分位置按质量加权的平均，所以它靠近较重的部分。锤子的质心靠近锤头；地球和月球的质心在地球内部。

这节课求直线上各质点的质心，以及使质心移到指定位置所需的质量。`,
  ),
  knowledgePoints: [twoMasses, threeMasses, massForCentre],
};

// ---------------------------------------------------------------- moment of inertia

const pointInertia: KnowledgePointDef = {
  id: "moment-of-inertia-of-point-masses",
  title: t("Moment of inertia of point masses", "质点的转动惯量"),
  explanation: t(
    `Mass resists being accelerated; the **moment of inertia** $I$ resists being set turning. It depends not only on the mass but on how far it lies from the axis. For small masses $m$ at distances $r$ from the axis,

$$I = \\sum m r^{2},$$

in $\\mathrm{kg\\,m^{2}}$. Two $2\\ \\mathrm{kg}$ masses at the ends of a light rod $1\\ \\mathrm{m}$ long, turning about its centre, have $I = 2 \\times 0.5^{2} + 2 \\times 0.5^{2} = 1\\ \\mathrm{kg\\,m^{2}}$.

> **Watch out.** The distance is **squared** and measured from the **axis**: mass twice as far out counts four times as much.`,
    `质量阻碍物体加速；**转动惯量** $I$ 阻碍物体开始转动。它不仅取决于质量，还取决于质量离转轴多远。离转轴 $r$ 处的小质点 $m$，

$$I = \\sum m r^{2},$$

单位是 $\\mathrm{kg\\,m^{2}}$。$1\\ \\mathrm{m}$ 长的轻杆两端各有一个 $2\\ \\mathrm{kg}$ 的质点，绕杆的中点转动，$I = 2 \\times 0.5^{2} + 2 \\times 0.5^{2} = 1\\ \\mathrm{kg\\,m^{2}}$。

> **注意。** 距离要**平方**，而且从**转轴**量起：离轴远一倍的质量，贡献是四倍。`,
  ),
  generate(rng) {
    const m1 = Q.of(rng.cycle([1, 2, 3, 4, 5]));
    const m2 = m1.add(Q.of(rng.pick([1, 2, 3, 4])));
    const L = Q.parse(rng.pick(["0.4", "0.6", "0.8", "1", "1.2"]));
    const aboutEnd = rng.cycle([false, true, false]);
    const r1 = aboutEnd ? Q.of(0) : L.div(Q.of(2));
    const r2 = aboutEnd ? L : L.div(Q.of(2));
    const I = m1.mul(r1.pow(2)).add(m2.mul(r2.pow(2)));
    return quantityProblem({
      prompt: aboutEnd
        ? t(
            `Masses of $${qty(m1, "kg")}$ and $${qty(m2, "kg")}$ are fixed to the ends of a light rod $${qty(L, "m")}$ long. What is the moment of inertia about an axis through the $${qty(m1, "kg")}$ mass, at right angles to the rod?`,
            `一根长 $${qty(L, "m")}$ 的轻杆两端分别固定着 $${qty(m1, "kg")}$ 和 $${qty(m2, "kg")}$ 的质点。绕通过 $${qty(m1, "kg")}$ 质点、垂直于杆的轴转动时，转动惯量是多少？`,
          )
        : t(
            `Masses of $${qty(m1, "kg")}$ and $${qty(m2, "kg")}$ are fixed to the ends of a light rod $${qty(L, "m")}$ long. What is the moment of inertia about an axis through the middle of the rod, at right angles to it?`,
            `一根长 $${qty(L, "m")}$ 的轻杆两端分别固定着 $${qty(m1, "kg")}$ 和 $${qty(m2, "kg")}$ 的质点。绕通过杆的中点、垂直于杆的轴转动时，转动惯量是多少？`,
          ),
      answer: I,
      unit: "kg·m^2",
      mistakes: [
        {
          value: m1.mul(r1).add(m2.mul(r2)),
          why: t("Square each distance: $I = \\sum m r^{2}$.", "每个距离都要平方：$I = \\sum m r^{2}$。"),
        },
        aboutEnd
          ? {
              value: m1.add(m2).mul(L.pow(2)),
              why: t("The mass on the axis has $r = 0$ and adds nothing.", "在转轴上的质点 $r = 0$，没有贡献。"),
            }
          : {
              value: m1.add(m2).mul(L.pow(2)),
              why: t(
                "Measure each distance from the axis at the middle: $\\frac{L}{2}$, not $L$.",
                "距离从中点的转轴量起：是 $\\frac{L}{2}$，而不是 $L$。",
              ),
            },
      ],
      solution: t(
        `${aboutEnd ? `The $${qty(m1, "kg")}$ mass is on the axis, $r_1 = 0$; the other is $r_2 = ${qty(L, "m")}$ from it.` : `Each mass is half the rod's length from the axis, $r = ${qty(L.div(Q.of(2)), "m")}$.`} Adding $mr^{2}$ for each,

$$I = ${show(m1)} \\times ${show(r1)}^{2} + ${show(m2)} \\times ${show(r2)}^{2} ${approx(I)} ${qty(I, "kg·m^2")}.$$

**Check.** The units are $\\mathrm{kg} \\times \\mathrm{m^{2}}$, and the moment of inertia is no more than the whole mass, $${show(m1.add(m2))}\\ \\mathrm{kg}$, times the largest distance squared, $${show(r2.pow(2))}\\ \\mathrm{m^{2}}$. ✓`,
        `${aboutEnd ? `$${qty(m1, "kg")}$ 的质点在转轴上，$r_1 = 0$；另一个离转轴 $r_2 = ${qty(L, "m")}$。` : `每个质点离转轴都是杆长的一半，$r = ${qty(L.div(Q.of(2)), "m")}$。`}把每个质点的 $mr^{2}$ 相加，

$$I = ${show(m1)} \\times ${show(r1)}^{2} + ${show(m2)} \\times ${show(r2)}^{2} ${approx(I)} ${qty(I, "kg·m^2")}.$$

**检验。** 单位是 $\\mathrm{kg} \\times \\mathrm{m^{2}}$；转动惯量不超过总质量 $${show(m1.add(m2))}\\ \\mathrm{kg}$ 乘以最大距离的平方 $${show(r2.pow(2))}\\ \\mathrm{m^{2}}$。✓`,
      ),
    });
  },
};

/** shapes are the standard bodies with the factor k of their moment of inertia kMR² about the usual axis. */
const shapes = [
  {
    key: "hoop",
    en: "a thin hoop about its central axis",
    zh: "细圆环（绕中心轴）",
    k: "1",
    formula: "MR^{2}",
    name: t("a thin hoop", "细圆环"),
  },
  {
    key: "disc",
    en: "a solid disc about its central axis",
    zh: "实心圆盘（绕中心轴）",
    k: "0.5",
    formula: "\\frac{1}{2}MR^{2}",
    name: t("a solid disc", "实心圆盘"),
  },
  {
    key: "sphere",
    en: "a solid sphere about a diameter",
    zh: "实心球（绕直径）",
    k: "0.4",
    formula: "\\frac{2}{5}MR^{2}",
    name: t("a solid sphere", "实心球"),
  },
  {
    key: "shell",
    en: "a thin hollow sphere about a diameter",
    zh: "薄球壳（绕直径）",
    k: "2/3",
    formula: "\\frac{2}{3}MR^{2}",
    name: t("a thin hollow sphere", "薄球壳"),
  },
] as const;

const objects = [
  { en: "A bicycle wheel, taken as a thin hoop", zh: "自行车车轮（看作细圆环）", shape: 0, M: ["1.2", "1.5", "2"], R: ["0.3", "0.35"] },
  { en: "A potter's wheel, a solid disc", zh: "陶轮（实心圆盘）", shape: 1, M: ["10", "12", "15"], R: ["0.2", "0.25", "0.3"] },
  { en: "A bowling ball, a solid sphere", zh: "保龄球（实心球）", shape: 2, M: ["5", "6", "7"], R: ["0.1", "0.11"] },
  { en: "A basketball, a thin hollow sphere", zh: "篮球（薄球壳）", shape: 3, M: ["0.6", "0.62"], R: ["0.12", "0.125"] },
  { en: "A flywheel, a solid disc", zh: "飞轮（实心圆盘）", shape: 1, M: ["20", "30", "40"], R: ["0.4", "0.5"] },
  { en: "A ring of metal, a thin hoop", zh: "金属圆环（细圆环）", shape: 0, M: ["0.5", "0.8"], R: ["0.1", "0.15"] },
] as const;

const shapeInertia: KnowledgePointDef = {
  id: "moment-of-inertia-of-standard-shapes",
  title: t("Moments of inertia of standard shapes", "常见物体的转动惯量"),
  explanation: t(
    `For a solid body the sum $\\sum mr^{2}$ runs over all its parts; the results for common shapes of mass $M$ and radius $R$ are

| Body and axis | $I$ |
| :--- | :--- |
| thin hoop, about its central axis | $MR^{2}$ |
| solid disc or cylinder, about its central axis | $\\frac{1}{2}MR^{2}$ |
| solid sphere, about a diameter | $\\frac{2}{5}MR^{2}$ |
| thin hollow sphere, about a diameter | $\\frac{2}{3}MR^{2}$ |

All the mass of a hoop is at the rim, as far out as it can be, so it has the largest; a solid body has mass nearer the axis.

> **Watch out.** $R$ is the **radius**, not the diameter: a wheel $0.6\\ \\mathrm{m}$ across has $R = 0.3\\ \\mathrm{m}$. And keep the fraction in front.`,
    `实心物体的 $\\sum mr^{2}$ 要对它的各部分求和；质量为 $M$、半径为 $R$ 的常见物体的结果为

| 物体和转轴 | $I$ |
| :--- | :--- |
| 细圆环，绕中心轴 | $MR^{2}$ |
| 实心圆盘或圆柱，绕中心轴 | $\\frac{1}{2}MR^{2}$ |
| 实心球，绕直径 | $\\frac{2}{5}MR^{2}$ |
| 薄球壳，绕直径 | $\\frac{2}{3}MR^{2}$ |

圆环的质量全部在边缘，离轴最远，所以转动惯量最大；实心物体有一部分质量离轴较近。

> **注意。** $R$ 是**半径**，不是直径：直径 $0.6\\ \\mathrm{m}$ 的车轮 $R = 0.3\\ \\mathrm{m}$。前面的系数也不能丢。`,
  ),
  generate(rng) {
    const o = rng.cycle(objects);
    const s = shapes[o.shape] ?? shapes[0];
    const M = Q.parse(rng.pick<string>(o.M));
    const R = Q.parse(rng.pick<string>(o.R));
    const k = Q.parse(s.k);
    const I = k.mul(M).mul(R.pow(2));
    const D = R.mul(Q.of(2));
    return quantityProblem({
      prompt: t(
        `${o.en}, has mass $${qty(M, "kg")}$ and diameter $${qty(D, "m")}$. Taking $I = ${s.formula}$, what is its moment of inertia?`,
        `${o.zh}的质量为 $${qty(M, "kg")}$，直径为 $${qty(D, "m")}$。取 $I = ${s.formula}$，它的转动惯量是多少？`,
      ),
      answer: I,
      unit: "kg·m^2",
      mistakes: [
        { value: k.mul(M).mul(D.pow(2)), why: t("Use the radius, half the diameter.", "要用半径，即直径的一半。") },
        ...(s.k === "1"
          ? []
          : [
              { value: M.mul(R.pow(2)), why: t(`Keep the factor in front: $I = ${s.formula}$.`, `前面的系数不能丢：$I = ${s.formula}$。`) },
            ]),
        { value: k.mul(M).mul(R), why: t("Square the radius.", "半径要平方。") },
      ],
      solution: t(
        `The radius is half the diameter, $R = ${qty(R, "m")}$. For ${s.en},

$$I = ${s.formula} = ${s.k === "2/3" ? "\\frac{2}{3}" : s.k === "1" ? "" : `${show(k)} \\times `}${show(M)} \\times ${show(R)}^{2} ${approx(I)} ${qty(I, "kg·m^2")}.$$

**Check.** It is ${s.k === "1" ? "equal to" : "less than"} $MR^{2} = ${show(M.mul(R.pow(2)))}\\ \\mathrm{kg\\,m^{2}}$, the value with all the mass at the rim. ✓`,
        `半径是直径的一半，$R = ${qty(R, "m")}$。对${s.zh}，

$$I = ${s.formula} = ${s.k === "2/3" ? "\\frac{2}{3}" : s.k === "1" ? "" : `${show(k)} \\times `}${show(M)} \\times ${show(R)}^{2} ${approx(I)} ${qty(I, "kg·m^2")}.$$

**检验。** 它${s.k === "1" ? "等于" : "小于"} $MR^{2} = ${show(M.mul(R.pow(2)))}\\ \\mathrm{kg\\,m^{2}}$，即质量全部在边缘时的值。✓`,
      ),
    });
  },
};

const triples = [
  [0, 1, 2],
  [0, 1, 3],
  [0, 2, 3],
  [1, 2, 3],
] as const;

const compareInertia: KnowledgePointDef = {
  id: "comparing-moments-of-inertia",
  title: t("Which is hardest to turn?", "哪个最难转动？"),
  explanation: t(
    `Bodies of the same mass and radius differ in moment of inertia according to where their mass lies. In order, from most to least:

$$\\text{hoop } (1) > \\text{hollow sphere } \\left(\\tfrac{2}{3}\\right) > \\text{solid disc } \\left(\\tfrac{1}{2}\\right) > \\text{solid sphere } \\left(\\tfrac{2}{5}\\right),$$

each as a multiple of $MR^{2}$. The larger the moment of inertia, the harder the body is to start or stop turning, and the slower it rolls down a slope.

> **Watch out.** Same mass does not mean same moment of inertia: what counts is how far the mass is from the axis. A hollow body beats a solid one of the same mass and size.`,
    `质量和半径都相同的物体，转动惯量因质量分布不同而不同。从大到小依次为

$$\\text{圆环 } (1) > \\text{球壳 } \\left(\\tfrac{2}{3}\\right) > \\text{实心圆盘 } \\left(\\tfrac{1}{2}\\right) > \\text{实心球 } \\left(\\tfrac{2}{5}\\right),$$

都是 $MR^{2}$ 的倍数。转动惯量越大，物体越难开始转动或停止转动，沿斜面滚下也越慢。

> **注意。** 质量相同，转动惯量不一定相同：关键是质量离转轴多远。质量和大小都相同时，空心物体的转动惯量比实心的大。`,
  ),
  generate(rng) {
    const trio = rng.cycle(triples).map((i) => shapes[i] ?? shapes[0]);
    const M = Q.parse(rng.pick(["0.5", "1", "2", "3", "4"]));
    const R = Q.parse(rng.pick(["0.1", "0.2", "0.25", "0.3"]));
    const largest = rng.cycle([true, false, true, false, false, true, false]);
    const sorted = [...trio].sort((a, b) => Q.parse(a.k).cmp(Q.parse(b.k)));
    const answer = (largest ? sorted[2] : sorted[0]) ?? sorted[0];
    const others = trio.filter((s) => s !== answer);
    const names = (s: (typeof shapes)[number]) => s.name;
    const names3 = trio.map((s) => s.name.en);
    const list = `${names3.slice(0, -1).join(", ")} and ${names3[names3.length - 1]}`;
    const listZh = trio.map((s) => s.name["zh-CN"]).join("、");
    return choiceProblem(rng, {
      prompt: t(
        `${list[0]?.toUpperCase()}${list.slice(1)} each have mass $${qty(M, "kg")}$ and radius $${qty(R, "m")}$, and each turns about its central axis or a diameter. Which has the ${largest ? "largest" : "smallest"} moment of inertia?`,
        `${listZh}的质量都是 $${qty(M, "kg")}$，半径都是 $${qty(R, "m")}$，各自绕中心轴或直径转动。哪个的转动惯量${largest ? "最大" : "最小"}？`,
      ),
      correct: names(answer as (typeof shapes)[number]),
      wrong: others.map((s) => ({
        text: names(s),
        why: t(
          `Its moment of inertia is $${s.formula}$, ${largest ? "less" : "more"} than $${answer?.formula}$.`,
          `它的转动惯量是 $${s.formula}$，${largest ? "小于" : "大于"} $${answer?.formula}$。`,
        ),
      })),
      solution: t(
        `With the same $M$ and $R$, compare the factors in front of $MR^{2}$: ${trio.map((s) => `${s.name.en}, $${s.formula}$`).join("; ")}. The ${largest ? "largest" : "smallest"} is **${answer?.name.en}**, whose mass lies ${largest ? "farthest from" : "nearest"} the axis.

**Check.** ${largest ? "A hoop or a hollow body, with its mass at the outside, is always harder to turn than a solid body of the same size." : "A solid body has much of its mass near the axis, so it is the easiest to turn."} ✓`,
        `$M$ 和 $R$ 相同时，比较 $MR^{2}$ 前的系数：${trio.map((s) => `${s.name["zh-CN"]}为 $${s.formula}$`).join("；")}。${largest ? "最大" : "最小"}的是**${answer?.name["zh-CN"]}**，它的质量离转轴${largest ? "最远" : "最近"}。

**检验。** ${largest ? "质量分布在外侧的圆环或空心物体，总比同样大小的实心物体难转动。" : "实心物体有很多质量靠近转轴，所以最容易转动。"}✓`,
      ),
    });
  },
};

/** momentOfInertia teaches the moment of inertia of point masses and standard shapes. */
export const momentOfInertia: TopicDef = {
  id: "moment-of-inertia",
  title: t("Moment of Inertia", "转动惯量"),
  summary: t(
    "Find the moment of inertia of point masses and of hoops, discs and spheres, and compare bodies of the same mass and radius.",
    "求质点以及圆环、圆盘和球的转动惯量，并比较质量和半径相同的物体。",
  ),
  strand: "mechanics",
  prerequisites: ["torque", "angular-velocity"],
  encompasses: [],
  intro: t(
    `It is easier to swing a hammer held by its head than by the end of its handle, though the hammer's mass is the same either way. What resists turning is not just mass but how far the mass lies from the axis: the **moment of inertia**.

For point masses it is $\\sum mr^{2}$; for a hoop, a disc or a sphere, adding up all its parts gives $MR^{2}$ times a number that depends on the shape. Flywheels are made heavy at the rim to store as much turning as they can, and a figure skater pulls in their arms to spin faster.

In this lesson we find moments of inertia of point masses and of standard shapes, and compare bodies whose mass lies in different places.`,
    `握住锤头挥锤子，比握住锤柄末端挥更容易，尽管锤子的质量都一样。阻碍转动的不仅是质量，还有质量离转轴多远：这就是**转动惯量**。

对质点，它等于 $\\sum mr^{2}$；对圆环、圆盘或球，把各部分加起来，得到 $MR^{2}$ 乘以一个由形状决定的数。飞轮的质量集中在边缘，以便储存尽可能多的转动；花样滑冰运动员收拢双臂，转得更快。

这节课求质点和常见物体的转动惯量，并比较质量分布不同的物体。`,
  ),
  knowledgePoints: [pointInertia, shapeInertia, compareInertia],
};

// ---------------------------------------------------------------- rotational kinematics

const spinUps = [
  { en: "A wheel", zh: "车轮" },
  { en: "A fan", zh: "风扇" },
  { en: "A drill bit", zh: "钻头" },
  { en: "A turbine", zh: "涡轮" },
  { en: "A washing machine drum", zh: "洗衣机滚筒" },
] as const;

const angularAcceleration: KnowledgePointDef = {
  id: "angular-acceleration-from-angular-velocities",
  title: t("Angular acceleration", "角加速度"),
  explanation: t(
    `When a turning body speeds up or slows down, its angular velocity changes. The change each second is the **angular acceleration** $\\alpha$, in $\\mathrm{rad/s^2}$:

$$\\alpha = \\frac{\\omega - \\omega_0}{t}.$$

The equations of uniform acceleration carry over with $\\theta$, $\\omega$ and $\\alpha$ in place of $s$, $v$ and $a$: $\\omega = \\omega_0 + \\alpha t$, $\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^{2}$, $\\omega^{2} = \\omega_0^{2} + 2\\alpha\\theta$.

> **Watch out.** Subtract the starting angular velocity before dividing; a body slowing down has a negative $\\alpha$.`,
    `转动物体加快或减慢时，角速度在变化。每秒角速度的变化量叫**角加速度** $\\alpha$，单位是 $\\mathrm{rad/s^2}$：

$$\\alpha = \\frac{\\omega - \\omega_0}{t}.$$

匀变速直线运动的公式可以照搬，用 $\\theta$、$\\omega$、$\\alpha$ 代替 $s$、$v$、$a$：$\\omega = \\omega_0 + \\alpha t$，$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^{2}$，$\\omega^{2} = \\omega_0^{2} + 2\\alpha\\theta$。

> **注意。** 先减去初角速度再除以时间；减速转动的 $\\alpha$ 为负。`,
  ),
  generate(rng) {
    const s = rng.cycle(spinUps);
    const w0 = Q.of(rng.pick([0, 5, 10, 20]));
    const w = w0.add(Q.of(rng.pick([10, 20, 30, 40, 60])));
    const time = Q.of(rng.pick([2, 4, 5, 8, 10]));
    const alpha = w.sub(w0).div(time);
    return quantityProblem({
      prompt: t(
        `${s.en} speeds up steadily from $${qty(w0, "rad/s")}$ to $${qty(w, "rad/s")}$ in $${qty(time, "s")}$. What is its angular acceleration?`,
        `${s.zh}在 $${qty(time, "s")}$ 内从 $${qty(w0, "rad/s")}$ 均匀加速到 $${qty(w, "rad/s")}$。它的角加速度是多少？`,
      ),
      answer: alpha,
      unit: "rad/s^2",
      mistakes: [
        ...(w0.isZero()
          ? []
          : [
              {
                value: w.div(time),
                why: t(
                  "Subtract the starting angular velocity first: $\\alpha = \\frac{\\omega - \\omega_0}{t}$.",
                  "先减去初角速度：$\\alpha = \\frac{\\omega - \\omega_0}{t}$。",
                ),
              },
            ]),
        { value: w.sub(w0).mul(time), why: t("Divide the change of angular velocity by the time.", "角速度的变化量要除以时间。") },
      ],
      solution: t(
        `The angular velocity rises by $${show(w)} - ${show(w0)} = ${qty(w.sub(w0), "rad/s")}$ in $${qty(time, "s")}$:

$$\\alpha = \\frac{\\omega - \\omega_0}{t} = \\frac{${show(w.sub(w0))}}{${show(time)}} ${approx(alpha)} ${qty(alpha, "rad/s^2")}.$$

**Check.** $\\omega_0 + \\alpha t = ${show(w0)} + ${show(alpha)} \\times ${show(time)} ${approx(w0.add(alpha.mul(time)))} ${show(w0.add(alpha.mul(time)))}\\ \\mathrm{rad/s}$, the final angular velocity. ✓`,
        `角速度在 $${qty(time, "s")}$ 内增加了 $${show(w)} - ${show(w0)} = ${qty(w.sub(w0), "rad/s")}$：

$$\\alpha = \\frac{\\omega - \\omega_0}{t} = \\frac{${show(w.sub(w0))}}{${show(time)}} ${approx(alpha)} ${qty(alpha, "rad/s^2")}.$$

**检验。** $\\omega_0 + \\alpha t = ${show(w0)} + ${show(alpha)} \\times ${show(time)} ${approx(w0.add(alpha.mul(time)))} ${show(w0.add(alpha.mul(time)))}\\ \\mathrm{rad/s}$，正是末角速度。✓`,
      ),
    });
  },
};

const angleTurned: KnowledgePointDef = {
  id: "angle-turned-while-accelerating",
  title: t("The angle turned while accelerating", "加速转动时转过的角度"),
  explanation: t(
    `With a steady angular acceleration $\\alpha$ from an angular velocity $\\omega_0$, the angle turned in time $t$ is

$$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^{2},$$

in radians, just as $s = ut + \\frac{1}{2}at^{2}$ for motion in a line. A wheel starting from rest with $\\alpha = 2\\ \\mathrm{rad/s^2}$ turns $\\frac{1}{2} \\times 2 \\times 5^{2} = 25\\ \\mathrm{rad}$ in $5\\ \\mathrm{s}$, about $4$ turns, since one turn is $2\\pi\\ \\mathrm{rad}$.

> **Watch out.** Keep the $\\frac{1}{2}$ in front of $\\alpha t^{2}$, and do not forget the $\\omega_0 t$ the body turns anyway.`,
    `从角速度 $\\omega_0$ 开始以恒定的角加速度 $\\alpha$ 转动，时间 $t$ 内转过的角度为

$$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^{2},$$

单位是弧度，与直线运动的 $s = ut + \\frac{1}{2}at^{2}$ 一样。车轮从静止以 $\\alpha = 2\\ \\mathrm{rad/s^2}$ 加速，$5\\ \\mathrm{s}$ 内转过 $\\frac{1}{2} \\times 2 \\times 5^{2} = 25\\ \\mathrm{rad}$，约 $4$ 圈，因为一圈是 $2\\pi\\ \\mathrm{rad}$。

> **注意。** $\\alpha t^{2}$ 前的 $\\frac{1}{2}$ 不能丢，也不要漏掉物体本来就会转过的 $\\omega_0 t$。`,
  ),
  generate(rng) {
    const w0 = Q.of(rng.cycle([0, 2, 4, 5, 10, 3]));
    const alpha = Q.parse(rng.pick(["0.5", "1", "1.5", "2", "3"]));
    const time = Q.of(rng.pick([2, 3, 4, 5, 6]));
    const theta = w0.mul(time).add(half.mul(alpha).mul(time.pow(2)));
    return quantityProblem({
      prompt: t(
        `A wheel turning at $${qty(w0, "rad/s")}$ is given a steady angular acceleration of $${qty(alpha, "rad/s^2")}$. Through what angle does it turn in the next $${qty(time, "s")}$?`,
        `以 $${qty(w0, "rad/s")}$ 转动的车轮获得 $${qty(alpha, "rad/s^2")}$ 的恒定角加速度。在接下来的 $${qty(time, "s")}$ 内，它转过多大的角度？`,
      ),
      answer: theta,
      unit: "rad",
      mistakes: [
        {
          value: w0.mul(time).add(alpha.mul(time.pow(2))),
          why: t(
            "Keep the $\\frac{1}{2}$: $\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^{2}$.",
            "不要丢掉 $\\frac{1}{2}$：$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^{2}$。",
          ),
        },
        ...(w0.isZero()
          ? []
          : [
              {
                value: half.mul(alpha).mul(time.pow(2)),
                why: t(
                  "Add the angle $\\omega_0 t$ the wheel turns at its starting rate.",
                  "还要加上车轮以初角速度转过的角度 $\\omega_0 t$。",
                ),
              },
            ]),
        {
          value: w0.mul(time),
          why: t("The wheel speeds up, so it turns more than $\\omega_0 t$.", "车轮在加速，转过的角度大于 $\\omega_0 t$。"),
        },
      ],
      solution: t(
        `With $\\omega_0 = ${qty(w0, "rad/s")}$, $\\alpha = ${qty(alpha, "rad/s^2")}$ and $t = ${qty(time, "s")}$,

$$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^{2} = ${show(w0)} \\times ${show(time)} + \\frac{1}{2} \\times ${show(alpha)} \\times ${show(time)}^{2} ${approx(theta)} ${qty(theta, "rad")}.$$

**Check.** The final angular velocity is $${show(w0.add(alpha.mul(time)))}\\ \\mathrm{rad/s}$; the average, $${show(w0.add(w0.add(alpha.mul(time))).div(Q.of(2)))}\\ \\mathrm{rad/s}$, times $${show(time)}\\ \\mathrm{s}$ gives the same $${show(theta)}\\ \\mathrm{rad}$. ✓`,
        `$\\omega_0 = ${qty(w0, "rad/s")}$，$\\alpha = ${qty(alpha, "rad/s^2")}$，$t = ${qty(time, "s")}$，

$$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^{2} = ${show(w0)} \\times ${show(time)} + \\frac{1}{2} \\times ${show(alpha)} \\times ${show(time)}^{2} ${approx(theta)} ${qty(theta, "rad")}.$$

**检验。** 末角速度为 $${show(w0.add(alpha.mul(time)))}\\ \\mathrm{rad/s}$；平均角速度 $${show(w0.add(w0.add(alpha.mul(time))).div(Q.of(2)))}\\ \\mathrm{rad/s}$ 乘以 $${show(time)}\\ \\mathrm{s}$，同样得 $${show(theta)}\\ \\mathrm{rad}$。✓`,
      ),
    });
  },
};

const turnsToStop: KnowledgePointDef = {
  id: "turns-before-stopping",
  title: t("Turns made while slowing to rest", "减速到停止前转过的圈数"),
  explanation: t(
    `A wheel slowing steadily from $\\omega_0$ to rest in time $t$ turns at an average angular velocity of $\\frac{\\omega_0}{2}$, so it turns through

$$\\theta = \\frac{\\omega_0}{2} t$$

radians, which is $\\frac{\\theta}{2\\pi}$ turns. A fan at $30\\ \\mathrm{rad/s}$ that stops in $8\\ \\mathrm{s}$ turns $\\frac{30}{2} \\times 8 = 120\\ \\mathrm{rad}$, about $19.1$ turns.

> **Watch out.** Radians are not turns: divide by $2\\pi$ to count turns. And use the **average** angular velocity, half the starting one.`,
    `车轮在时间 $t$ 内从 $\\omega_0$ 均匀减速到停止，平均角速度为 $\\frac{\\omega_0}{2}$，所以转过

$$\\theta = \\frac{\\omega_0}{2} t$$

弧度，即 $\\frac{\\theta}{2\\pi}$ 圈。以 $30\\ \\mathrm{rad/s}$ 转动的风扇在 $8\\ \\mathrm{s}$ 内停下，转过 $\\frac{30}{2} \\times 8 = 120\\ \\mathrm{rad}$，约 $19.1$ 圈。

> **注意。** 弧度不是圈数：要除以 $2\\pi$ 才是圈数。还要用**平均**角速度，即初角速度的一半。`,
  ),
  generate(rng) {
    const s = rng.cycle(spinUps);
    const w0 = Q.of(rng.pick([20, 30, 40, 50, 60, 80]));
    const time = Q.of(rng.pick([4, 5, 6, 8, 10, 12]));
    const theta = w0.mul(time).div(Q.of(2));
    const turns = decimal(theta.toNumber() / (2 * Math.PI));
    return quantityProblem({
      prompt: t(
        `${s.en} turning at $${qty(w0, "rad/s")}$ slows down steadily and stops in $${qty(time, "s")}$. How many turns does it make while stopping?`,
        `以 $${qty(w0, "rad/s")}$ 转动的${s.zh}均匀减速，$${qty(time, "s")}$ 后停下。停下之前它转了多少圈？`,
      ),
      answer: turns,
      unit: "",
      mistakes: [
        {
          value: theta,
          why: t("This is the angle in radians; one turn is $2\\pi$ radians.", "这是以弧度表示的角度；一圈是 $2\\pi$ 弧度。"),
        },
        {
          value: decimal(w0.mul(time).toNumber() / (2 * Math.PI)),
          why: t(
            "Use the average angular velocity, $\\frac{\\omega_0}{2}$, since it slows to rest.",
            "转速减到零，要用平均角速度 $\\frac{\\omega_0}{2}$。",
          ),
        },
      ],
      solution: t(
        `Slowing steadily to rest, the average angular velocity is $\\frac{${show(w0)}}{2} = ${qty(w0.div(Q.of(2)), "rad/s")}$, so the angle turned is

$$\\theta = \\frac{\\omega_0}{2} t = ${show(w0.div(Q.of(2)))} \\times ${show(time)} = ${qty(theta, "rad")}, \\qquad \\frac{${show(theta)}}{2\\pi} \\approx ${show(turns)} \\text{ turns}.$$

**Check.** The angular deceleration is $\\frac{${show(w0)}}{${show(time)}} = ${show(w0.div(time))}\\ \\mathrm{rad/s^2}$, and $\\frac{\\omega_0^{2}}{2\\alpha} = \\frac{${show(w0)}^{2}}{2 \\times ${show(w0.div(time))}} = ${show(theta)}\\ \\mathrm{rad}$, the same. ✓`,
        `均匀减速到停止，平均角速度为 $\\frac{${show(w0)}}{2} = ${qty(w0.div(Q.of(2)), "rad/s")}$，转过的角度为

$$\\theta = \\frac{\\omega_0}{2} t = ${show(w0.div(Q.of(2)))} \\times ${show(time)} = ${qty(theta, "rad")}, \\qquad \\frac{${show(theta)}}{2\\pi} \\approx ${show(turns)} \\text{ 圈}.$$

**检验。** 角加速度大小为 $\\frac{${show(w0)}}{${show(time)}} = ${show(w0.div(time))}\\ \\mathrm{rad/s^2}$，$\\frac{\\omega_0^{2}}{2\\alpha} = \\frac{${show(w0)}^{2}}{2 \\times ${show(w0.div(time))}} = ${show(theta)}\\ \\mathrm{rad}$，结果相同。✓`,
      ),
    });
  },
};

/** rotationalKinematics teaches angular acceleration and the equations of uniformly accelerated rotation. */
export const rotationalKinematics: TopicDef = {
  id: "rotational-kinematics",
  title: t("Angular Acceleration", "角加速度和匀变速转动"),
  summary: t(
    "Find angular accelerations, the angle turned while speeding up, and the turns made while slowing to rest.",
    "求角加速度、加速转动时转过的角度，以及减速到停止前转过的圈数。",
  ),
  strand: "mechanics",
  prerequisites: ["angular-velocity", "equations-of-uniform-acceleration"],
  encompasses: [{ topic: "equations-of-uniform-acceleration", weight: 0.2 }],
  intro: t(
    `A fan switched on does not reach full speed at once: its angular velocity grows second by second. The rate of that growth is the **angular acceleration**, and when it is steady the rotation obeys the same equations as motion in a straight line with steady acceleration.

Every quantity has a turning twin: the angle $\\theta$ for the displacement $s$, the angular velocity $\\omega$ for the velocity $v$, the angular acceleration $\\alpha$ for the acceleration $a$. So $\\omega = \\omega_0 + \\alpha t$, $\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^{2}$ and $\\omega^{2} = \\omega_0^{2} + 2\\alpha\\theta$.

In this lesson we find angular accelerations, angles turned and the number of turns a wheel makes as it speeds up or slows down.`,
    `风扇打开后不会马上达到全速：它的角速度一秒一秒地增大。角速度增大的快慢就是**角加速度**；角加速度恒定时，转动遵循与匀变速直线运动相同的公式。

每个量都有一个对应的转动量：角度 $\\theta$ 对应位移 $s$，角速度 $\\omega$ 对应速度 $v$，角加速度 $\\alpha$ 对应加速度 $a$。所以 $\\omega = \\omega_0 + \\alpha t$，$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^{2}$，$\\omega^{2} = \\omega_0^{2} + 2\\alpha\\theta$。

这节课求角加速度、转过的角度，以及车轮加速或减速时转过的圈数。`,
  ),
  knowledgePoints: [angularAcceleration, angleTurned, turnsToStop],
};

// ---------------------------------------------------------------- Newton's second law for rotation

const alphaFromTorque: KnowledgePointDef = {
  id: "angular-acceleration-from-torque",
  title: t("Torque and angular acceleration", "力矩与角加速度"),
  explanation: t(
    `Newton's second law has a turning form: the resultant torque on a body equals its moment of inertia times its angular acceleration,

$$\\tau = I\\alpha, \\qquad \\alpha = \\frac{\\tau}{I}.$$

A torque of $6\\ \\mathrm{N\\,m}$ on a wheel with $I = 0.3\\ \\mathrm{kg\\,m^{2}}$ gives $\\alpha = \\frac{6}{0.3} = 20\\ \\mathrm{rad/s^2}$. Torque plays the part of force and moment of inertia the part of mass.

> **Watch out.** Divide the torque by the moment of inertia: a larger $I$ means a **smaller** angular acceleration.`,
    `牛顿第二定律有对应的转动形式：物体所受的合力矩等于它的转动惯量乘以角加速度，

$$\\tau = I\\alpha, \\qquad \\alpha = \\frac{\\tau}{I}.$$

$6\\ \\mathrm{N\\,m}$ 的力矩作用在 $I = 0.3\\ \\mathrm{kg\\,m^{2}}$ 的车轮上，$\\alpha = \\frac{6}{0.3} = 20\\ \\mathrm{rad/s^2}$。力矩相当于力，转动惯量相当于质量。

> **注意。** 用力矩除以转动惯量：$I$ 越大，角加速度**越小**。`,
  ),
  generate(rng) {
    const tau = Q.parse(rng.cycle(["2", "3", "4.5", "6", "8", "12", "1.5"]));
    const I = Q.parse(rng.pick(["0.05", "0.1", "0.2", "0.25", "0.4", "0.5"]));
    const alpha = tau.div(I);
    return quantityProblem({
      prompt: t(
        `A resultant torque of $${qty(tau, "N·m")}$ acts on a wheel whose moment of inertia is $${qty(I, "kg·m^2")}$. What is its angular acceleration?`,
        `转动惯量为 $${qty(I, "kg·m^2")}$ 的轮子受到 $${qty(tau, "N·m")}$ 的合力矩。它的角加速度是多少？`,
      ),
      answer: alpha,
      unit: "rad/s^2",
      mistakes: [
        {
          value: tau.mul(I),
          why: t(
            "Divide the torque by the moment of inertia: $\\alpha = \\frac{\\tau}{I}$.",
            "用力矩除以转动惯量：$\\alpha = \\frac{\\tau}{I}$。",
          ),
        },
        {
          value: I.div(tau),
          why: t("The torque goes on top: more torque, more angular acceleration.", "力矩在分子上：力矩越大，角加速度越大。"),
        },
      ],
      solution: t(
        `By Newton's second law for rotation, $\\tau = I\\alpha$, so

$$\\alpha = \\frac{\\tau}{I} = \\frac{${show(tau)}}{${show(I)}} ${approx(alpha)} ${qty(alpha, "rad/s^2")}.$$

**Check.** $I\\alpha = ${show(I)} \\times ${show(alpha)} ${approx(I.mul(alpha))} ${show(I.mul(alpha))}\\ \\mathrm{N\\,m}$, the torque. ✓`,
        `由转动的牛顿第二定律 $\\tau = I\\alpha$，

$$\\alpha = \\frac{\\tau}{I} = \\frac{${show(tau)}}{${show(I)}} ${approx(alpha)} ${qty(alpha, "rad/s^2")}.$$

**检验。** $I\\alpha = ${show(I)} \\times ${show(alpha)} ${approx(I.mul(alpha))} ${show(I.mul(alpha))}\\ \\mathrm{N\\,m}$，正是力矩。✓`,
      ),
    });
  },
};

const torqueForDisc: KnowledgePointDef = {
  id: "torque-to-spin-up-a-disc",
  title: t("The torque to spin up a disc", "使圆盘加速转动所需的力矩"),
  explanation: t(
    `To give a body an angular acceleration, find its moment of inertia first, then multiply: $\\tau = I\\alpha$. For a solid disc of mass $M$ and radius $R$, $I = \\frac{1}{2}MR^{2}$, so

$$\\tau = \\frac{1}{2}MR^{2}\\alpha.$$

A grinding wheel of $2\\ \\mathrm{kg}$ and radius $0.1\\ \\mathrm{m}$ has $I = 0.01\\ \\mathrm{kg\\,m^{2}}$; to reach $\\alpha = 50\\ \\mathrm{rad/s^2}$ it needs $\\tau = 0.5\\ \\mathrm{N\\,m}$.

> **Watch out.** Use the disc's $\\frac{1}{2}MR^{2}$, not $MR^{2}$, and square the radius.`,
    `要使物体获得某一角加速度，先求它的转动惯量，再相乘：$\\tau = I\\alpha$。质量为 $M$、半径为 $R$ 的实心圆盘 $I = \\frac{1}{2}MR^{2}$，所以

$$\\tau = \\frac{1}{2}MR^{2}\\alpha.$$

质量 $2\\ \\mathrm{kg}$、半径 $0.1\\ \\mathrm{m}$ 的砂轮 $I = 0.01\\ \\mathrm{kg\\,m^{2}}$；要达到 $\\alpha = 50\\ \\mathrm{rad/s^2}$，需要 $\\tau = 0.5\\ \\mathrm{N\\,m}$。

> **注意。** 圆盘要用 $\\frac{1}{2}MR^{2}$，而不是 $MR^{2}$；半径要平方。`,
  ),
  generate(rng) {
    const M = Q.parse(rng.cycle(["2", "4", "5", "8", "10", "1.5"]));
    const R = Q.parse(rng.pick(["0.1", "0.15", "0.2", "0.25", "0.3"]));
    const alpha = Q.of(rng.pick([5, 10, 20, 40, 50]));
    const I = half.mul(M).mul(R.pow(2));
    const tau = I.mul(alpha);
    return quantityProblem({
      prompt: t(
        `A solid disc of mass $${qty(M, "kg")}$ and radius $${qty(R, "m")}$ turns about its central axis, for which $I = \\frac{1}{2}MR^{2}$. What resultant torque gives it an angular acceleration of $${qty(alpha, "rad/s^2")}$?`,
        `质量为 $${qty(M, "kg")}$、半径为 $${qty(R, "m")}$ 的实心圆盘绕中心轴转动，$I = \\frac{1}{2}MR^{2}$。要使它获得 $${qty(alpha, "rad/s^2")}$ 的角加速度，需要多大的合力矩？`,
      ),
      answer: tau,
      unit: "N·m",
      mistakes: [
        {
          value: M.mul(R.pow(2)).mul(alpha),
          why: t("A solid disc has $I = \\frac{1}{2}MR^{2}$: keep the half.", "实心圆盘 $I = \\frac{1}{2}MR^{2}$：不要丢掉二分之一。"),
        },
        { value: half.mul(M).mul(R).mul(alpha), why: t("Square the radius in the moment of inertia.", "转动惯量中半径要平方。") },
      ],
      solution: t(
        `The disc's moment of inertia is $I = \\frac{1}{2}MR^{2} = \\frac{1}{2} \\times ${show(M)} \\times ${show(R)}^{2} = ${qty(I, "kg·m^2")}$. Then

$$\\tau = I\\alpha = ${show(I)} \\times ${show(alpha)} ${approx(tau)} ${qty(tau, "N·m")}.$$

**Check.** $\\frac{\\tau}{I} = \\frac{${show(tau)}}{${show(I)}} = ${show(alpha)}\\ \\mathrm{rad/s^2}$, the angular acceleration wanted. ✓`,
        `圆盘的转动惯量 $I = \\frac{1}{2}MR^{2} = \\frac{1}{2} \\times ${show(M)} \\times ${show(R)}^{2} = ${qty(I, "kg·m^2")}$。所以

$$\\tau = I\\alpha = ${show(I)} \\times ${show(alpha)} ${approx(tau)} ${qty(tau, "N·m")}.$$

**检验。** $\\frac{\\tau}{I} = \\frac{${show(tau)}}{${show(I)}} = ${show(alpha)}\\ \\mathrm{rad/s^2}$，正是所要的角加速度。✓`,
      ),
    });
  },
};

const ropeOnPulley: KnowledgePointDef = {
  id: "rope-pulled-round-a-pulley",
  title: t("A rope pulled round a pulley", "绕在滑轮上的绳子被拉动"),
  explanation: t(
    `A rope wound round a pulley of radius $R$ and pulled with force $F$ exerts the torque $\\tau = FR$, since the rope leaves the rim at right angles to the radius. For a pulley that is a solid disc, $I = \\frac{1}{2}MR^{2}$, so

$$\\alpha = \\frac{FR}{\\frac{1}{2}MR^{2}} = \\frac{2F}{MR}.$$

A pull of $10\\ \\mathrm{N}$ on a $4\\ \\mathrm{kg}$ disc of radius $0.2\\ \\mathrm{m}$ gives $\\alpha = \\frac{2 \\times 10}{4 \\times 0.2} = 25\\ \\mathrm{rad/s^2}$.

> **Watch out.** The torque is $FR$, not $F$: multiply the force by the radius before dividing by the moment of inertia.`,
    `绳子绕在半径为 $R$ 的滑轮上，用力 $F$ 拉，绳子从轮缘沿垂直于半径的方向离开，所以力矩 $\\tau = FR$。如果滑轮是实心圆盘，$I = \\frac{1}{2}MR^{2}$，

$$\\alpha = \\frac{FR}{\\frac{1}{2}MR^{2}} = \\frac{2F}{MR}.$$

用 $10\\ \\mathrm{N}$ 的力拉半径 $0.2\\ \\mathrm{m}$、质量 $4\\ \\mathrm{kg}$ 的圆盘，$\\alpha = \\frac{2 \\times 10}{4 \\times 0.2} = 25\\ \\mathrm{rad/s^2}$。

> **注意。** 力矩是 $FR$，而不是 $F$：先用力乘以半径，再除以转动惯量。`,
  ),
  generate(rng) {
    const F = Q.of(rng.cycle([5, 8, 10, 12, 15, 20, 6]));
    const M = Q.of(rng.pick([2, 3, 4, 5, 6]));
    const R = Q.parse(rng.pick(["0.1", "0.15", "0.2", "0.25"]));
    const alpha = Q.of(2).mul(F).div(M.mul(R));
    return quantityProblem({
      prompt: t(
        `A rope is wound round a pulley, a solid disc of mass $${qty(M, "kg")}$ and radius $${qty(R, "m")}$ that turns freely about its axis ($I = \\frac{1}{2}MR^{2}$). The rope is pulled with a steady force of $${qty(F, "N")}$. What is the angular acceleration of the pulley?`,
        `绳子绕在一个滑轮上，滑轮是质量为 $${qty(M, "kg")}$、半径为 $${qty(R, "m")}$ 的实心圆盘，可绕轴自由转动（$I = \\frac{1}{2}MR^{2}$）。用 $${qty(F, "N")}$ 的恒力拉绳子，滑轮的角加速度是多少？`,
      ),
      answer: alpha,
      unit: "rad/s^2",
      mistakes: [
        {
          value: F.div(M.mul(R)),
          why: t(
            "The disc has $I = \\frac{1}{2}MR^{2}$, which gives $\\alpha = \\frac{2F}{MR}$.",
            "圆盘 $I = \\frac{1}{2}MR^{2}$，所以 $\\alpha = \\frac{2F}{MR}$。",
          ),
        },
        {
          value: Q.of(2)
            .mul(F)
            .div(M.mul(R.pow(2))),
          why: t("The torque is $FR$: multiply the force by the radius.", "力矩是 $FR$：力要乘以半径。"),
        },
        {
          value: Q.of(2).mul(F).div(M),
          why: t(
            "This is the acceleration of the rope in $\\mathrm{m/s^2}$; divide by $R$ for the angular acceleration.",
            "这是绳子的加速度（单位 $\\mathrm{m/s^2}$）；除以 $R$ 才是角加速度。",
          ),
        },
      ],
      solution: t(
        `The rope pulls at the rim at right angles to the radius, so $\\tau = FR = ${show(F)} \\times ${show(R)} = ${qty(F.mul(R), "N·m")}$. The pulley's moment of inertia is $I = \\frac{1}{2} \\times ${show(M)} \\times ${show(R)}^{2} = ${qty(half.mul(M).mul(R.pow(2)), "kg·m^2")}$, so

$$\\alpha = \\frac{\\tau}{I} = \\frac{${show(F.mul(R))}}{${show(half.mul(M).mul(R.pow(2)))}} ${approx(alpha)} ${qty(alpha, "rad/s^2")}.$$

**Check.** The formula $\\alpha = \\frac{2F}{MR} = \\frac{2 \\times ${show(F)}}{${show(M)} \\times ${show(R)}}$ gives the same. ✓`,
        `绳子在轮缘处沿垂直于半径的方向拉，$\\tau = FR = ${show(F)} \\times ${show(R)} = ${qty(F.mul(R), "N·m")}$。滑轮的转动惯量 $I = \\frac{1}{2} \\times ${show(M)} \\times ${show(R)}^{2} = ${qty(half.mul(M).mul(R.pow(2)), "kg·m^2")}$，所以

$$\\alpha = \\frac{\\tau}{I} = \\frac{${show(F.mul(R))}}{${show(half.mul(M).mul(R.pow(2)))}} ${approx(alpha)} ${qty(alpha, "rad/s^2")}.$$

**检验。** 用公式 $\\alpha = \\frac{2F}{MR} = \\frac{2 \\times ${show(F)}}{${show(M)} \\times ${show(R)}}$ 得到同样的结果。✓`,
      ),
    });
  },
};

/** newtonsSecondLawForRotation teaches τ = Iα. */
export const newtonsSecondLawForRotation: TopicDef = {
  id: "newtons-second-law-for-rotation",
  title: t("Newton's Second Law for Rotation", "转动定律"),
  summary: t(
    "Use τ = Iα to find angular accelerations from torques, the torque a disc needs, and the spin of a pulley pulled by a rope.",
    "用 τ = Iα 由力矩求角加速度，求圆盘所需的力矩，以及绳子拉动的滑轮的角加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["moment-of-inertia", "rotational-kinematics", "newtons-second-law"],
  encompasses: [
    { topic: "moment-of-inertia", weight: 0.3 },
    { topic: "rotational-kinematics", weight: 0.2 },
  ],
  intro: t(
    `A resultant force gives a mass a linear acceleration, $F = ma$. A resultant torque gives a body an angular acceleration in just the same way:

$$\\tau = I\\alpha,$$

with the torque in place of the force and the moment of inertia in place of the mass. The same torque spins up a light wheel quickly and a heavy flywheel slowly.

In this lesson we find angular accelerations from torques, the torques needed to spin up a disc, and how fast a pulley turns when a rope wound round it is pulled.`,
    `合力使物体产生加速度，$F = ma$。同样地，合力矩使物体产生角加速度：

$$\\tau = I\\alpha,$$

力矩代替了力，转动惯量代替了质量。同样的力矩能使轻的轮子很快转起来，却只能使重的飞轮慢慢转起来。

这节课由力矩求角加速度，求使圆盘加速转动所需的力矩，以及拉动绕在滑轮上的绳子时滑轮转得多快。`,
  ),
  knowledgePoints: [alphaFromTorque, torqueForDisc, ropeOnPulley],
};

// ---------------------------------------------------------------- rotational kinetic energy

const flywheelEnergy: KnowledgePointDef = {
  id: "kinetic-energy-of-a-spinning-body",
  title: t("Kinetic energy of a spinning body", "转动物体的动能"),
  explanation: t(
    `A turning body has kinetic energy even if it stays in one place, since all its parts are moving. Adding $\\frac{1}{2}mv^{2}$ over its parts, with $v = \\omega r$, gives the **rotational kinetic energy**

$$E_k = \\frac{1}{2}I\\omega^{2}.$$

Speeds of turning are often given in revolutions per minute: $1\\ \\mathrm{rev/min} = \\frac{2\\pi}{60}\\ \\mathrm{rad/s}$. A flywheel with $I = 2\\ \\mathrm{kg\\,m^{2}}$ at $600\\ \\mathrm{rev/min}$, $\\omega = 20\\pi \\approx 62.8\\ \\mathrm{rad/s}$, stores about $3.95\\ \\mathrm{kJ}$.

> **Watch out.** $\\omega$ must be in **radians per second**; turn revolutions per minute into $\\mathrm{rad/s}$ first. And keep the $\\frac{1}{2}$.`,
    `转动的物体即使停在原地也有动能，因为它的各部分都在运动。对各部分的 $\\frac{1}{2}mv^{2}$ 求和，$v = \\omega r$，得到**转动动能**

$$E_k = \\frac{1}{2}I\\omega^{2}.$$

转速常用转每分表示：$1\\ \\mathrm{r/min} = \\frac{2\\pi}{60}\\ \\mathrm{rad/s}$。$I = 2\\ \\mathrm{kg\\,m^{2}}$ 的飞轮以 $600\\ \\mathrm{r/min}$（$\\omega = 20\\pi \\approx 62.8\\ \\mathrm{rad/s}$）转动，储存约 $3.95\\ \\mathrm{kJ}$ 的能量。

> **注意。** $\\omega$ 必须以**弧度每秒**为单位；转每分要先换算成 $\\mathrm{rad/s}$。$\\frac{1}{2}$ 也不能丢。`,
  ),
  generate(rng) {
    const I = Q.parse(rng.cycle(["0.5", "1.2", "2", "3", "0.8", "5"]));
    const rpm = Q.of(rng.pick([300, 600, 900, 1200, 1500]));
    const w = decimal((rpm.toNumber() * 2 * Math.PI) / 60);
    const E = half.mul(I).mul(w.pow(2));
    return quantityProblem({
      prompt: t(
        `A flywheel with moment of inertia $${qty(I, "kg·m^2")}$ spins at $${show(rpm)}$ revolutions per minute. How much kinetic energy does it store?`,
        `转动惯量为 $${qty(I, "kg·m^2")}$ 的飞轮以每分钟 $${show(rpm)}$ 转的转速转动。它储存了多少动能？`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        {
          value: half.mul(I).mul(rpm.pow(2)),
          why: t(
            "Turn revolutions per minute into radians per second first: multiply by $\\frac{2\\pi}{60}$.",
            "先把转每分换算成弧度每秒：乘以 $\\frac{2\\pi}{60}$。",
          ),
        },
        {
          value: I.mul(w.pow(2)),
          why: t("Keep the half: $E_k = \\frac{1}{2}I\\omega^{2}$.", "不要丢掉二分之一：$E_k = \\frac{1}{2}I\\omega^{2}$。"),
        },
        { value: half.mul(I).mul(w), why: t("Square the angular velocity.", "角速度要平方。") },
      ],
      solution: t(
        `First the angular velocity in radians per second: $\\omega = ${show(rpm)} \\times \\frac{2\\pi}{60} \\approx ${qty(w, "rad/s")}$. Then

$$E_k = \\frac{1}{2}I\\omega^{2} = \\frac{1}{2} \\times ${show(I)} \\times ${show(w)}^{2} \\approx ${qty(E, "J")}.$$

**Check.** Each revolution per second is $2\\pi\\ \\mathrm{rad/s}$, and $${show(rpm)}\\ \\mathrm{rev/min}$ is $${show(rpm.div(Q.of(60)))}$ revolutions a second, so $\\omega \\approx ${show(w)}\\ \\mathrm{rad/s}$ is right. ✓`,
        `先求以弧度每秒为单位的角速度：$\\omega = ${show(rpm)} \\times \\frac{2\\pi}{60} \\approx ${qty(w, "rad/s")}$。于是

$$E_k = \\frac{1}{2}I\\omega^{2} = \\frac{1}{2} \\times ${show(I)} \\times ${show(w)}^{2} \\approx ${qty(E, "J")}.$$

**检验。** 每秒一转是 $2\\pi\\ \\mathrm{rad/s}$，每分钟 $${show(rpm)}$ 转就是每秒 $${show(rpm.div(Q.of(60)))}$ 转，所以 $\\omega \\approx ${show(w)}\\ \\mathrm{rad/s}$ 是对的。✓`,
      ),
    });
  },
};

const rollers = [
  { en: "a solid cylinder", zh: "实心圆柱", k: "0.5", formula: "\\frac{1}{2}MR^{2}" },
  { en: "a hoop", zh: "圆环", k: "1", formula: "MR^{2}" },
  { en: "a solid ball", zh: "实心球", k: "0.4", formula: "\\frac{2}{5}MR^{2}" },
  { en: "a thin hollow ball", zh: "薄壁空心球", k: "2/3", formula: "\\frac{2}{3}MR^{2}" },
] as const;

const rollingEnergy: KnowledgePointDef = {
  id: "kinetic-energy-of-a-rolling-body",
  title: t("Kinetic energy of a rolling body", "滚动物体的动能"),
  explanation: t(
    `A body rolling without slipping both moves along and turns, with $v = \\omega R$. Its kinetic energy has two parts:

$$E_k = \\frac{1}{2}Mv^{2} + \\frac{1}{2}I\\omega^{2}.$$

With $I = kMR^{2}$ and $\\omega = \\frac{v}{R}$, the turning part is $\\frac{1}{2}kMv^{2}$, so $E_k = \\frac{1}{2}(1 + k)Mv^{2}$. A rolling solid cylinder ($k = \\frac{1}{2}$) has half as much again as the same mass sliding.

> **Watch out.** Count both parts: the energy of moving along **and** the energy of turning.`,
    `做纯滚动（不打滑）的物体既平动又转动，$v = \\omega R$。它的动能有两部分：

$$E_k = \\frac{1}{2}Mv^{2} + \\frac{1}{2}I\\omega^{2}.$$

$I = kMR^{2}$，$\\omega = \\frac{v}{R}$，转动部分为 $\\frac{1}{2}kMv^{2}$，所以 $E_k = \\frac{1}{2}(1 + k)Mv^{2}$。滚动的实心圆柱（$k = \\frac{1}{2}$）的动能是同样质量滑动时的一倍半。

> **注意。** 两部分都要算：平动的动能**和**转动的动能。`,
  ),
  generate(rng) {
    const r = rng.cycle(rollers);
    const M = Q.parse(rng.pick(["0.5", "1", "2", "4", "5"]));
    const v = Q.of(rng.pick([2, 3, 4, 5, 6]));
    const k = Q.parse(r.k);
    const trans = half.mul(M).mul(v.pow(2));
    const rot = trans.mul(k);
    const E = trans.add(rot);
    return quantityProblem({
      prompt: t(
        `${r.en[0]?.toUpperCase()}${r.en.slice(1)} of mass $${qty(M, "kg")}$ rolls without slipping at $${qty(v, "m/s")}$. Taking $I = ${r.formula}$, what is its total kinetic energy?`,
        `质量为 $${qty(M, "kg")}$ 的${r.zh}以 $${qty(v, "m/s")}$ 的速度做纯滚动。取 $I = ${r.formula}$，它的总动能是多少？`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        { value: trans, why: t("Add the energy of turning, $\\frac{1}{2}I\\omega^{2}$.", "还要加上转动动能 $\\frac{1}{2}I\\omega^{2}$。") },
        {
          value: rot,
          why: t(
            "This is only the energy of turning; add $\\frac{1}{2}Mv^{2}$ for moving along.",
            "这只是转动动能；还要加上平动动能 $\\frac{1}{2}Mv^{2}$。",
          ),
        },
      ],
      solution: t(
        `Moving along: $\\frac{1}{2}Mv^{2} = \\frac{1}{2} \\times ${show(M)} \\times ${show(v)}^{2} = ${qty(trans, "J")}$. Turning, with $\\omega = \\frac{v}{R}$ and $I = ${r.formula}$, $\\frac{1}{2}I\\omega^{2} = ${r.k === "2/3" ? "\\frac{2}{3}" : r.k === "1" ? "" : show(k)}${r.k === "1" ? "" : " \\times "}\\frac{1}{2}Mv^{2} ${approx(rot)} ${qty(rot, "J")}$. Together,

$$E_k = ${show(trans)} + ${show(rot)} ${approx(E)} ${qty(E, "J")}.$$

**Check.** $\\frac{1}{2}(1 + k)Mv^{2}$ with $k = ${r.k === "2/3" ? "\\frac{2}{3}" : show(k)}$ gives the same, $${show(Q.of(1).add(k))} \\times ${show(trans)}$. ✓`,
        `平动：$\\frac{1}{2}Mv^{2} = \\frac{1}{2} \\times ${show(M)} \\times ${show(v)}^{2} = ${qty(trans, "J")}$。转动：$\\omega = \\frac{v}{R}$，$I = ${r.formula}$，$\\frac{1}{2}I\\omega^{2} = ${r.k === "2/3" ? "\\frac{2}{3}" : r.k === "1" ? "" : show(k)}${r.k === "1" ? "" : " \\times "}\\frac{1}{2}Mv^{2} ${approx(rot)} ${qty(rot, "J")}$。合起来，

$$E_k = ${show(trans)} + ${show(rot)} ${approx(E)} ${qty(E, "J")}.$$

**检验。** 用 $\\frac{1}{2}(1 + k)Mv^{2}$，$k = ${r.k === "2/3" ? "\\frac{2}{3}" : show(k)}$，得 $${show(Q.of(1).add(k))} \\times ${show(trans)}$，结果相同。✓`,
      ),
    });
  },
};

const rollingDown: KnowledgePointDef = {
  id: "speed-after-rolling-down-a-slope",
  title: t("Speed after rolling down a slope", "沿斜面滚下后的速度"),
  explanation: t(
    `A body rolling down a slope without slipping turns its potential energy into kinetic energy of both kinds. Falling a height $h$,

$$Mgh = \\frac{1}{2}(1 + k)Mv^{2}, \\qquad v = \\sqrt{\\frac{2gh}{1 + k}},$$

where $I = kMR^{2}$. Neither the mass nor the radius matters, only the shape: a solid ball ($k = \\frac{2}{5}$) beats a solid cylinder ($k = \\frac{1}{2}$), which beats a hoop ($k = 1$), and all are slower than a body sliding without friction, $\\sqrt{2gh}$.

> **Watch out.** Part of the energy goes into turning, so a rolling body is slower than $\\sqrt{2gh}$: divide by $1 + k$ inside the root.`,
    `沿斜面做纯滚动的物体，把势能转化为两种动能。下降高度 $h$ 时，

$$Mgh = \\frac{1}{2}(1 + k)Mv^{2}, \\qquad v = \\sqrt{\\frac{2gh}{1 + k}},$$

其中 $I = kMR^{2}$。质量和半径都无关，只有形状有关：实心球（$k = \\frac{2}{5}$）比实心圆柱（$k = \\frac{1}{2}$）快，实心圆柱比圆环（$k = 1$）快，而它们都比无摩擦滑下的物体慢（$\\sqrt{2gh}$）。

> **注意。** 一部分能量用于转动，所以滚动物体的速度小于 $\\sqrt{2gh}$：根号内要除以 $1 + k$。`,
  ),
  generate(rng) {
    const r = rng.cycle(rollers);
    const h = Q.parse(rng.pick(["0.5", "0.8", "1", "1.2", "1.5", "2"]));
    const k = Q.parse(r.k);
    const v = decimal(Math.sqrt((2 * g.toNumber() * h.toNumber()) / (1 + k.toNumber())));
    return quantityProblem({
      prompt: t(
        `${r.en[0]?.toUpperCase()}${r.en.slice(1)} starts from rest and rolls without slipping down a slope, dropping a height of $${qty(h, "m")}$. Taking $I = ${r.formula}$ and $g = ${qty(g, "m/s^2")}$, how fast is it moving at the bottom?`,
        `${r.zh}从静止开始沿斜面做纯滚动，下降了 $${qty(h, "m")}$ 的高度。取 $I = ${r.formula}$，$g = ${qty(g, "m/s^2")}$，它到达底端时的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: decimal(Math.sqrt(2 * g.toNumber() * h.toNumber())),
          why: t(
            "Part of the energy goes into turning: $Mgh = \\frac{1}{2}(1 + k)Mv^{2}$.",
            "一部分能量用于转动：$Mgh = \\frac{1}{2}(1 + k)Mv^{2}$。",
          ),
        },
        {
          value: decimal((2 * g.toNumber() * h.toNumber()) / (1 + k.toNumber())),
          why: t("This is $v^{2}$: take its square root.", "这是 $v^{2}$：还要开平方。"),
        },
      ],
      solution: t(
        `The potential energy lost becomes kinetic energy of moving along and of turning, with $I = kMR^{2}$, $k = ${r.k === "2/3" ? "\\frac{2}{3}$" : `${show(k)}$`}, and $\\omega = \\frac{v}{R}$:

$$Mgh = \\frac{1}{2}(1 + k)Mv^{2} \\quad\\Rightarrow\\quad v = \\sqrt{\\frac{2gh}{1 + k}} = \\sqrt{\\frac{2 \\times ${show(g)} \\times ${show(h)}}{${show(Q.of(1).add(k))}}} \\approx ${qty(v, "m/s")}.$$

**Check.** A block sliding without friction would reach $\\sqrt{2gh} \\approx ${show(decimal(Math.sqrt(2 * g.toNumber() * h.toNumber())))}\\ \\mathrm{m/s}$; the rolling body is slower, as it must be. ✓`,
        `减少的势能转化为平动动能和转动动能，$I = kMR^{2}$，$k = ${r.k === "2/3" ? "\\frac{2}{3}$" : `${show(k)}$`}，$\\omega = \\frac{v}{R}$：

$$Mgh = \\frac{1}{2}(1 + k)Mv^{2} \\quad\\Rightarrow\\quad v = \\sqrt{\\frac{2gh}{1 + k}} = \\sqrt{\\frac{2 \\times ${show(g)} \\times ${show(h)}}{${show(Q.of(1).add(k))}}} \\approx ${qty(v, "m/s")}.$$

**检验。** 无摩擦滑下的物块速度为 $\\sqrt{2gh} \\approx ${show(decimal(Math.sqrt(2 * g.toNumber() * h.toNumber())))}\\ \\mathrm{m/s}$；滚动物体慢一些，符合预期。✓`,
      ),
    });
  },
};

/** rotationalKineticEnergy teaches the kinetic energy of spinning and rolling bodies. */
export const rotationalKineticEnergy: TopicDef = {
  id: "rotational-kinetic-energy",
  title: t("Rotational Kinetic Energy", "转动动能"),
  summary: t(
    "Find the kinetic energy of spinning and rolling bodies, and the speed of a body that rolls down a slope.",
    "求转动和滚动物体的动能，以及沿斜面滚下的物体的速度。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-second-law-for-rotation", "conservation-of-mechanical-energy"],
  encompasses: [{ topic: "conservation-of-mechanical-energy", weight: 0.2 }],
  intro: t(
    `Every part of a spinning wheel is moving, so the wheel has kinetic energy even when its axle stays still: $\\frac{1}{2}I\\omega^{2}$. Flywheels store energy this way, and some buses and racing cars recover the energy of braking in a spinning flywheel.

A rolling body has both kinds at once, moving along and turning. Roll a ball and a hoop down the same slope and the ball wins every time, whatever their masses: the hoop puts more of its energy into turning and has less left for moving along.

In this lesson we find the kinetic energy of spinning and rolling bodies and the speed of bodies that roll down slopes.`,
    `转动的车轮各部分都在运动，所以即使轮轴不动，车轮也有动能：$\\frac{1}{2}I\\omega^{2}$。飞轮就是这样储存能量的；一些公共汽车和赛车用旋转的飞轮回收刹车时的能量。

滚动的物体同时具有两种动能：平动的和转动的。让一个球和一个圆环从同一斜面滚下，不论质量如何，总是球先到底：圆环把更多的能量用于转动，留给平动的就少了。

这节课计算转动和滚动的物体具有的动能，并求物体沿斜面滚下时的速度。`,
  ),
  knowledgePoints: [flywheelEnergy, rollingEnergy, rollingDown],
};

// ---------------------------------------------------------------- angular momentum

const angularMomentumBasic: KnowledgePointDef = {
  id: "angular-momentum-of-a-spinning-body",
  title: t("Angular momentum", "角动量"),
  explanation: t(
    `A spinning body has **angular momentum**, the turning counterpart of momentum:

$$L = I\\omega,$$

in $\\mathrm{kg\\,m^{2}/s}$. A wheel with $I = 0.4\\ \\mathrm{kg\\,m^{2}}$ turning at $15\\ \\mathrm{rad/s}$ has $L = 6\\ \\mathrm{kg\\,m^{2}/s}$. Just as a force changes momentum, a torque changes angular momentum.

> **Watch out.** Angular momentum is $I\\omega$, not $\\frac{1}{2}I\\omega^{2}$, which is the kinetic energy; and $\\omega$ must be in $\\mathrm{rad/s}$.`,
    `转动的物体具有**角动量**，它是动量对应的转动量：

$$L = I\\omega,$$

单位是 $\\mathrm{kg\\,m^{2}/s}$。$I = 0.4\\ \\mathrm{kg\\,m^{2}}$ 的车轮以 $15\\ \\mathrm{rad/s}$ 转动，$L = 6\\ \\mathrm{kg\\,m^{2}/s}$。正如力改变动量，力矩改变角动量。

> **注意。** 角动量是 $I\\omega$，而不是 $\\frac{1}{2}I\\omega^{2}$（那是动能）；$\\omega$ 要以 $\\mathrm{rad/s}$ 为单位。`,
  ),
  generate(rng) {
    const I = Q.parse(rng.cycle(["0.2", "0.4", "0.5", "1.5", "2", "0.08"]));
    const fromPeriod = rng.cycle([false, true, false]);
    const w = fromPeriod ? null : Q.of(rng.pick([4, 6, 10, 15, 20, 30]));
    const T = Q.parse(rng.pick(["0.5", "1", "2", "4"]));
    const omega = w ?? decimal((2 * Math.PI) / T.toNumber());
    const L = I.mul(omega);
    return quantityProblem({
      prompt: fromPeriod
        ? t(
            `A wheel with moment of inertia $${qty(I, "kg·m^2")}$ makes one turn every $${qty(T, "s")}$. What is its angular momentum?`,
            `转动惯量为 $${qty(I, "kg·m^2")}$ 的轮子每 $${qty(T, "s")}$ 转一圈。它的角动量是多少？`,
          )
        : t(
            `A wheel with moment of inertia $${qty(I, "kg·m^2")}$ spins at $${qty(omega, "rad/s")}$. What is its angular momentum?`,
            `转动惯量为 $${qty(I, "kg·m^2")}$ 的轮子以 $${qty(omega, "rad/s")}$ 转动。它的角动量是多少？`,
          ),
      answer: L,
      unit: "kg·m^2/s",
      mistakes: [
        {
          value: half.mul(I).mul(omega.pow(2)),
          why: t("This is the kinetic energy; angular momentum is $I\\omega$.", "这是动能；角动量是 $I\\omega$。"),
        },
        ...(fromPeriod
          ? [
              {
                value: I.div(T),
                why: t(
                  "Turn the period into an angular velocity first: $\\omega = \\frac{2\\pi}{T}$.",
                  "先把周期换算成角速度：$\\omega = \\frac{2\\pi}{T}$。",
                ),
              },
            ]
          : []),
        {
          value: I.mul(omega.pow(2)),
          why: t("Angular momentum has $\\omega$ to the first power: $L = I\\omega$.", "角动量中 $\\omega$ 是一次方：$L = I\\omega$。"),
        },
      ],
      solution: t(
        `${fromPeriod ? `One turn every $${qty(T, "s")}$ is $\\omega = \\frac{2\\pi}{T} \\approx ${qty(omega, "rad/s")}$. ` : ""}The angular momentum is

$$L = I\\omega = ${show(I)} \\times ${show(omega)} \\approx ${qty(L, "kg·m^2/s")}.$$

**Check.** Dividing by the moment of inertia gives back the angular velocity: $${show(L)} \\div ${show(I)} \\approx ${show(omega)}\\ \\mathrm{rad/s}$. ✓`,
        `${fromPeriod ? `每 $${qty(T, "s")}$ 转一圈，$\\omega = \\frac{2\\pi}{T} \\approx ${qty(omega, "rad/s")}$。` : ""}角动量为

$$L = I\\omega = ${show(I)} \\times ${show(omega)} \\approx ${qty(L, "kg·m^2/s")}.$$

**检验。** 除以转动惯量得回角速度：$${show(L)} \\div ${show(I)} \\approx ${show(omega)}\\ \\mathrm{rad/s}$。✓`,
      ),
    });
  },
};

const spinners = [
  {
    en: "A figure skater spinning with arms out",
    zh: "张开双臂旋转的花样滑冰运动员",
    act: "pulls the arms in",
    actZh: "收拢双臂",
    I1: ["4", "3.5", "5"],
    I2: ["1.2", "1.5", "1"],
  },
  {
    en: "A diver tumbling with body straight",
    zh: "伸直身体翻转的跳水运动员",
    act: "tucks into a ball",
    actZh: "抱膝团身",
    I1: ["12", "14", "15"],
    I2: ["3", "3.5", "4"],
  },
  {
    en: "A student on a turning stool holding weights at arm's length",
    zh: "坐在转椅上、双手平举哑铃旋转的学生",
    act: "pulls the weights in to the chest",
    actZh: "把哑铃收到胸前",
    I1: ["6", "5", "4.5"],
    I2: ["2", "2.5", "1.5"],
  },
  {
    en: "A gymnast turning on a bar with body stretched",
    zh: "伸展身体在单杠上转动的体操运动员",
    act: "pikes the body",
    actZh: "屈体",
    I1: ["10", "9"],
    I2: ["5", "4.5", "6"],
  },
] as const;

const skater: KnowledgePointDef = {
  id: "conservation-of-angular-momentum",
  title: t("Conservation of angular momentum", "角动量守恒"),
  explanation: t(
    `When no outside torque acts on a body, its angular momentum stays the same:

$$I_1\\omega_1 = I_2\\omega_2.$$

A skater who pulls in their arms makes their moment of inertia smaller, so their angular velocity grows. Halving $I$ doubles $\\omega$.

> **Watch out.** A **smaller** moment of inertia means a **faster** spin: $\\omega_2 = \\frac{I_1}{I_2}\\omega_1$, with the starting $I$ on top.`,
    `物体不受外力矩时，它的角动量保持不变：

$$I_1\\omega_1 = I_2\\omega_2.$$

花样滑冰运动员收拢双臂，转动惯量变小，角速度就变大。$I$ 减半，$\\omega$ 加倍。

> **注意。** 转动惯量**变小**，转得**更快**：$\\omega_2 = \\frac{I_1}{I_2}\\omega_1$，原来的 $I$ 在分子上。`,
  ),
  generate(rng) {
    const s = rng.cycle(spinners);
    const I1 = Q.parse(rng.pick<string>(s.I1));
    const I2 = Q.parse(rng.pick<string>(s.I2));
    const w1 = Q.parse(rng.pick(["2", "3", "4", "1.5", "5"]));
    const w2 = I1.mul(w1).div(I2);
    return quantityProblem({
      prompt: t(
        `${s.en} has a moment of inertia of $${qty(I1, "kg·m^2")}$ and turns at $${qty(w1, "rad/s")}$. Then the person ${s.act}, reducing the moment of inertia to $${qty(I2, "kg·m^2")}$. Ignoring friction, what is the new angular velocity?`,
        `${s.zh}的转动惯量为 $${qty(I1, "kg·m^2")}$，以 $${qty(w1, "rad/s")}$ 转动。然后${s.actZh}，转动惯量减小到 $${qty(I2, "kg·m^2")}$。忽略摩擦，新的角速度是多少？`,
      ),
      answer: w2,
      unit: "rad/s",
      mistakes: [
        {
          value: I2.mul(w1).div(I1),
          why: t(
            "A smaller moment of inertia gives a faster spin: $\\omega_2 = \\frac{I_1}{I_2}\\omega_1$.",
            "转动惯量变小，转得更快：$\\omega_2 = \\frac{I_1}{I_2}\\omega_1$。",
          ),
        },
        {
          value: w1,
          why: t(
            "No outside torque acts, so the angular momentum, not the angular velocity, stays the same.",
            "没有外力矩，保持不变的是角动量，而不是角速度。",
          ),
        },
      ],
      solution: t(
        `No outside torque acts, so angular momentum is conserved:

$$I_1\\omega_1 = I_2\\omega_2 \\quad\\Rightarrow\\quad \\omega_2 = \\frac{I_1\\omega_1}{I_2} = \\frac{${show(I1)} \\times ${show(w1)}}{${show(I2)}} ${approx(w2)} ${qty(w2, "rad/s")}.$$

**Check.** Before, $L = ${show(I1.mul(w1))}\\ \\mathrm{kg\\,m^{2}/s}$; after, $${show(I2)} \\times ${show(w2)} ${approx(I2.mul(w2))} ${show(I2.mul(w2))}\\ \\mathrm{kg\\,m^{2}/s}$. ✓`,
        `没有外力矩，角动量守恒：

$$I_1\\omega_1 = I_2\\omega_2 \\quad\\Rightarrow\\quad \\omega_2 = \\frac{I_1\\omega_1}{I_2} = \\frac{${show(I1)} \\times ${show(w1)}}{${show(I2)}} ${approx(w2)} ${qty(w2, "rad/s")}.$$

**检验。** 之前 $L = ${show(I1.mul(w1))}\\ \\mathrm{kg\\,m^{2}/s}$；之后 $${show(I2)} \\times ${show(w2)} ${approx(I2.mul(w2))} ${show(I2.mul(w2))}\\ \\mathrm{kg\\,m^{2}/s}$。✓`,
      ),
    });
  },
};

const turntableDrop: KnowledgePointDef = {
  id: "discs-that-join-while-turning",
  title: t("Bodies that join while turning", "转动中结合在一起的物体"),
  explanation: t(
    `When a disc is dropped onto a turning turntable and the two then turn together, the angular momentum of the pair is conserved, just like momentum when two trolleys stick together:

$$I_1\\omega_1 + I_2\\omega_2 = (I_1 + I_2)\\omega.$$

For a disc at rest, $\\omega = \\frac{I_1\\omega_1}{I_1 + I_2}$: the turntable slows down.

> **Watch out.** After joining, both turn together with the **total** moment of inertia, $I_1 + I_2$.`,
    `把一个圆盘放到转动的转盘上，两者随后一起转动，整体的角动量守恒，正如两辆小车碰撞后粘在一起时动量守恒：

$$I_1\\omega_1 + I_2\\omega_2 = (I_1 + I_2)\\omega.$$

圆盘原来静止时，$\\omega = \\frac{I_1\\omega_1}{I_1 + I_2}$：转盘变慢了。

> **注意。** 结合后两者一起转动，转动惯量是**总和** $I_1 + I_2$。`,
  ),
  generate(rng) {
    const I1 = Q.parse(rng.cycle(["0.02", "0.05", "0.1", "0.2", "0.04", "0.12"]));
    const I2 = Q.parse(rng.pick(["0.01", "0.02", "0.03", "0.05", "0.06"]));
    const w1 = Q.of(rng.pick([3, 4, 5, 6, 8, 10]));
    const w = I1.mul(w1).div(I1.add(I2));
    return quantityProblem({
      prompt: t(
        `A turntable with moment of inertia $${qty(I1, "kg·m^2")}$ turns freely at $${qty(w1, "rad/s")}$. A disc with moment of inertia $${qty(I2, "kg·m^2")}$, not turning, is dropped onto it centrally and they turn together. What is their angular velocity?`,
        `转动惯量为 $${qty(I1, "kg·m^2")}$ 的转盘以 $${qty(w1, "rad/s")}$ 自由转动。把一个转动惯量为 $${qty(I2, "kg·m^2")}$、不转动的圆盘同心地放到转盘上，两者一起转动。它们的角速度是多少？`,
      ),
      answer: w,
      unit: "rad/s",
      mistakes: [
        {
          value: I1.mul(w1).div(I2),
          why: t(
            "After joining, both turn together: divide by the total moment of inertia, $I_1 + I_2$.",
            "结合后两者一起转动：要除以总转动惯量 $I_1 + I_2$。",
          ),
        },
        { value: w1, why: t("The disc must be set turning, so the turntable slows down.", "圆盘要被带动转起来，所以转盘会变慢。") },
      ],
      solution: t(
        `No outside torque acts on the turntable and disc together, so their angular momentum is conserved. The disc starts at rest:

$$I_1\\omega_1 = (I_1 + I_2)\\omega \\quad\\Rightarrow\\quad \\omega = \\frac{${show(I1)} \\times ${show(w1)}}{${show(I1)} + ${show(I2)}} ${approx(w)} ${qty(w, "rad/s")}.$$

**Check.** $(${show(I1.add(I2))}) \\times ${show(w)} ${approx(I1.add(I2).mul(w))} ${show(I1.add(I2).mul(w))}$ equals the starting $${show(I1.mul(w1))}\\ \\mathrm{kg\\,m^{2}/s}$. ✓`,
        `转盘和圆盘整体不受外力矩，角动量守恒。圆盘原来静止：

$$I_1\\omega_1 = (I_1 + I_2)\\omega \\quad\\Rightarrow\\quad \\omega = \\frac{${show(I1)} \\times ${show(w1)}}{${show(I1)} + ${show(I2)}} ${approx(w)} ${qty(w, "rad/s")}.$$

**检验。** $(${show(I1.add(I2))}) \\times ${show(w)} ${approx(I1.add(I2).mul(w))} ${show(I1.add(I2).mul(w))}$，等于原来的 $${show(I1.mul(w1))}\\ \\mathrm{kg\\,m^{2}/s}$。✓`,
      ),
    });
  },
};

/** AngularImpulseCase is one steady torque on a turning body: what is asked, the body in both languages, I in kg·m², ω₀ in rad/s, τ in N·m (negative when it slows the body) and Δt in s. */
interface AngularImpulseCase {
  readonly ask: "change" | "speed" | "time";
  readonly en: string;
  readonly zh: string;
  readonly I: string;
  readonly w0: string;
  readonly tau: string;
  readonly dt: string;
}

/** angularImpulseCases are the bodies turned by a steady torque. */
const angularImpulseCases: readonly AngularImpulseCase[] = [
  { ask: "change", en: "A drill motor turns its chuck with", zh: "电钻的电动机以", I: "0", w0: "0", tau: "2.5", dt: "0.8" },
  { ask: "speed", en: "A potter's wheel", zh: "陶轮", I: "1.2", w0: "0", tau: "3", dt: "4" },
  { ask: "time", en: "A ceiling fan", zh: "吊扇", I: "0.3", w0: "20", tau: "-0.4", dt: "0" },
  { ask: "change", en: "A child pushes a roundabout with", zh: "孩子以", I: "0", w0: "0", tau: "60", dt: "3" },
  { ask: "speed", en: "A grindstone", zh: "砂轮", I: "0.6", w0: "5", tau: "1.8", dt: "5" },
  { ask: "time", en: "A bicycle wheel on a stand", zh: "架在支架上的自行车轮", I: "0.5", w0: "12", tau: "-0.25", dt: "0" },
  {
    ask: "change",
    en: "A starter motor turns an engine's flywheel with",
    zh: "起动机带动发动机飞轮，以",
    I: "0",
    w0: "0",
    tau: "40",
    dt: "1.5",
  },
  { ask: "speed", en: "A playground roundabout", zh: "游乐场转盘", I: "150", w0: "0", tau: "75", dt: "4" },
  { ask: "time", en: "A spinning top", zh: "陀螺", I: "0.0002", w0: "100", tau: "-0.004", dt: "0" },
  { ask: "change", en: "Friction in a wheel's bearing acts with", zh: "车轮轴承中的摩擦以", I: "0", w0: "0", tau: "0.05", dt: "40" },
  { ask: "speed", en: "A flywheel", zh: "飞轮", I: "2", w0: "30", tau: "-8", dt: "5" },
  { ask: "time", en: "A record turntable", zh: "唱片转盘", I: "0.02", w0: "3.5", tau: "-0.007", dt: "0" },
];

const angularImpulseKP: KnowledgePointDef = {
  id: "torque-and-change-of-angular-momentum",
  title: t("Torque and the change of angular momentum", "力矩与角动量的变化"),
  explanation: t(
    `A force acting for a time changes momentum, $F\\Delta t = \\Delta p$. In the same way a torque acting for a time changes angular momentum:

$$\\tau\\Delta t = \\Delta L.$$

The product $\\tau\\Delta t$ is the **angular impulse**, in $\\mathrm{N\\,m\\,s}$, the same unit as $\\mathrm{kg\\,m^{2}/s}$. For a body of fixed moment of inertia, $\\Delta L = I\\,\\Delta\\omega$, so

$$\\omega = \\omega_0 + \\frac{\\tau\\Delta t}{I}.$$

A torque that turns the body the way it spins speeds it up; one against the spin, such as friction, slows it down, and it stops when $\\tau\\Delta t$ has taken away all of $I\\omega_0$. A torque of $3\\ \\mathrm{N\\,m}$ for $4\\ \\mathrm{s}$ gives any body $12\\ \\mathrm{kg\\,m^{2}/s}$ of angular momentum; a wheel with $I = 1.2\\ \\mathrm{kg\\,m^{2}}$ starting from rest then turns at $10\\ \\mathrm{rad/s}$.

> **Watch out.** $\\tau\\Delta t$ is the change of angular momentum, not of angular velocity: divide by $I$ to get $\\Delta\\omega$.`,
    `力作用一段时间会改变动量，$F\\Delta t = \\Delta p$。同样，力矩作用一段时间会改变角动量：

$$\\tau\\Delta t = \\Delta L.$$

乘积 $\\tau\\Delta t$ 叫**角冲量**，单位是 $\\mathrm{N\\,m\\,s}$，与 $\\mathrm{kg\\,m^{2}/s}$ 相同。转动惯量不变的物体，$\\Delta L = I\\,\\Delta\\omega$，所以

$$\\omega = \\omega_0 + \\frac{\\tau\\Delta t}{I}.$$

与转动方向相同的力矩使物体转得更快；与转动方向相反的力矩（如摩擦）使它变慢，当 $\\tau\\Delta t$ 抵消了全部 $I\\omega_0$ 时，物体停止转动。$3\\ \\mathrm{N\\,m}$ 的力矩作用 $4\\ \\mathrm{s}$，使任何物体获得 $12\\ \\mathrm{kg\\,m^{2}/s}$ 的角动量；$I = 1.2\\ \\mathrm{kg\\,m^{2}}$ 的轮子从静止开始，就以 $10\\ \\mathrm{rad/s}$ 转动。

> **注意。** $\\tau\\Delta t$ 是角动量的变化，不是角速度的变化：要除以 $I$ 才得到 $\\Delta\\omega$。`,
  ),
  generate(rng) {
    const c = rng.cycle(angularImpulseCases);
    const I = Q.parse(c.I);
    const w0 = Q.parse(c.w0);
    const tau = Q.parse(c.tau);
    const dt = Q.parse(c.dt);
    const size = tau.abs();
    if (c.ask === "change") {
      const dL = tau.mul(dt);
      return quantityProblem({
        prompt: t(
          `${c.en} a steady torque of $${qty(tau, "N·m")}$ for $${qty(dt, "s")}$. By how much does the angular momentum change?`,
          `${c.zh} $${qty(tau, "N·m")}$ 的恒定力矩作用 $${qty(dt, "s")}$。角动量改变了多少？`,
        ),
        answer: dL,
        unit: "kg·m^2/s",
        mistakes: [
          {
            value: tau.div(dt),
            why: t("Multiply the torque by the time: $\\Delta L = \\tau\\Delta t$.", "力矩要乘以时间：$\\Delta L = \\tau\\Delta t$。"),
          },
          {
            value: half.mul(dL),
            why: t(
              "A steady torque gives $\\Delta L = \\tau\\Delta t$, with no factor ½.",
              "恒定力矩给出 $\\Delta L = \\tau\\Delta t$，没有因子 ½。",
            ),
          },
        ],
        solution: t(
          `The angular impulse equals the change of angular momentum:

$$\\Delta L = \\tau\\Delta t = ${show(tau)} \\times ${show(dt)} = ${qty(dL, "kg·m^2/s")}.$$

**Check.** Dividing by the time gives back the torque: $${show(dL)} \\div ${show(dt)} = ${show(tau)}\\ \\mathrm{N\\,m}$. ✓`,
          `角冲量等于角动量的变化：

$$\\Delta L = \\tau\\Delta t = ${show(tau)} \\times ${show(dt)} = ${qty(dL, "kg·m^2/s")}.$$

**检验。** 除以时间得回力矩：$${show(dL)} \\div ${show(dt)} = ${show(tau)}\\ \\mathrm{N\\,m}$。✓`,
        ),
      });
    }
    if (c.ask === "speed") {
      const dL = tau.mul(dt);
      const w = w0.add(dL.div(I));
      const slowing = tau.toNumber() < 0;
      return quantityProblem({
        prompt: t(
          `${c.en} with moment of inertia $${qty(I, "kg·m^2")}$ ${w0.toNumber() === 0 ? "starts from rest" : `turns at $${qty(w0, "rad/s")}$`}. A steady torque of $${qty(size, "N·m")}$ ${slowing ? "against" : "in the direction of"} its turning acts for $${qty(dt, "s")}$. What is its angular velocity then?`,
          `转动惯量为 $${qty(I, "kg·m^2")}$ 的${c.zh}${w0.toNumber() === 0 ? "从静止开始" : `以 $${qty(w0, "rad/s")}$ 转动`}。$${qty(size, "N·m")}$ 的恒定力矩${slowing ? "逆着" : "顺着"}它的转动方向作用 $${qty(dt, "s")}$。此时它的角速度是多少？`,
        ),
        answer: w,
        unit: "rad/s",
        mistakes: [
          ...(w0.toNumber() === 0
            ? []
            : [
                {
                  value: dL.div(I),
                  why: t(
                    "That is the change of angular velocity; add it to the starting $\\omega_0$.",
                    "这是角速度的变化；要与初始的 $\\omega_0$ 相加。",
                  ),
                },
              ]),
          {
            value: w0.add(dL),
            why: t(
              "$\\tau\\Delta t$ is the change of angular momentum: divide by $I$ for the change of $\\omega$.",
              "$\\tau\\Delta t$ 是角动量的变化：除以 $I$ 才是 $\\omega$ 的变化。",
            ),
          },
          ...(slowing
            ? [{ value: w0.sub(dL.div(I)), why: t("A torque against the turning slows the body down.", "逆着转动方向的力矩使物体转慢。") }]
            : []),
        ],
        solution: t(
          `The angular impulse is $\\tau\\Delta t = ${show(tau)} \\times ${show(dt)} = ${qty(dL, "kg·m^2/s")}$${slowing ? ", negative because the torque opposes the turning" : ""}. So

$$\\omega = \\omega_0 + \\frac{\\tau\\Delta t}{I} = ${show(w0)} + \\frac{${show(dL)}}{${show(I)}} = ${qty(w, "rad/s")}.$$

**Check.** The angular momentum went from $${qty(I.mul(w0), "kg·m^2/s")}$ to $${qty(I.mul(w), "kg·m^2/s")}$, a change of $${show(dL)}$. ✓`,
          `角冲量为 $\\tau\\Delta t = ${show(tau)} \\times ${show(dt)} = ${qty(dL, "kg·m^2/s")}$${slowing ? "，因为力矩与转动方向相反，所以为负" : ""}。所以

$$\\omega = \\omega_0 + \\frac{\\tau\\Delta t}{I} = ${show(w0)} + \\frac{${show(dL)}}{${show(I)}} = ${qty(w, "rad/s")}.$$

**检验。** 角动量从 $${qty(I.mul(w0), "kg·m^2/s")}$ 变为 $${qty(I.mul(w), "kg·m^2/s")}$，变化了 $${show(dL)}$。✓`,
        ),
      });
    }
    const L0 = I.mul(w0);
    const time = L0.div(size);
    return quantityProblem({
      prompt: t(
        `${c.en} with moment of inertia $${qty(I, "kg·m^2")}$ turns at $${qty(w0, "rad/s")}$. A steady friction torque of $${qty(size, "N·m")}$ slows it. How long does it take to stop?`,
        `转动惯量为 $${qty(I, "kg·m^2")}$ 的${c.zh}以 $${qty(w0, "rad/s")}$ 转动。$${qty(size, "N·m")}$ 的恒定摩擦力矩使它变慢。它要多长时间才停下？`,
      ),
      answer: time,
      unit: "s",
      mistakes: [
        {
          value: w0.div(size),
          why: t(
            "The torque must remove the angular momentum $I\\omega_0$, not just $\\omega_0$.",
            "力矩要抵消的是角动量 $I\\omega_0$，而不只是 $\\omega_0$。",
          ),
        },
        {
          value: L0.mul(size),
          why: t(
            "Divide the angular momentum by the torque: $\\Delta t = I\\omega_0/\\tau$.",
            "要用角动量除以力矩：$\\Delta t = I\\omega_0/\\tau$。",
          ),
        },
      ],
      solution: t(
        `The body starts with $L_0 = I\\omega_0 = ${show(I)} \\times ${show(w0)} = ${qty(L0, "kg·m^2/s")}$ and stops when the friction's angular impulse has removed all of it:

$$\\Delta t = \\frac{I\\omega_0}{\\tau} = \\frac{${show(L0)}}{${show(size)}} = ${qty(time, "s")}.$$

**Check.** $${show(size)}\\ \\mathrm{N\\,m} \\times ${show(time)}\\ \\mathrm{s} = ${show(L0)}\\ \\mathrm{kg\\,m^{2}/s}$, the angular momentum it had. ✓`,
        `物体开始时 $L_0 = I\\omega_0 = ${show(I)} \\times ${show(w0)} = ${qty(L0, "kg·m^2/s")}$，当摩擦的角冲量把它全部抵消时停下：

$$\\Delta t = \\frac{I\\omega_0}{\\tau} = \\frac{${show(L0)}}{${show(size)}} = ${qty(time, "s")}.$$

**检验。** $${show(size)}\\ \\mathrm{N\\,m} \\times ${show(time)}\\ \\mathrm{s} = ${show(L0)}\\ \\mathrm{kg\\,m^{2}/s}$，正是它原有的角动量。✓`,
      ),
    });
  },
};

/** angularMomentum teaches angular momentum and its conservation. */
export const angularMomentum: TopicDef = {
  id: "angular-momentum",
  title: t("Angular Momentum", "角动量"),
  summary: t(
    "Find the angular momentum of spinning bodies, and use its conservation for skaters, divers and turntables.",
    "求转动物体的角动量，并用角动量守恒分析滑冰运动员、跳水运动员和转盘。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-second-law-for-rotation", "conservation-of-momentum"],
  encompasses: [],
  intro: t(
    `A spinning skater pulls in their arms and suddenly spins much faster; a diver tucks into a ball and somersaults three times before reaching the water. Nobody pushes them round faster: they change how their mass is spread, and their **angular momentum**, $L = I\\omega$, stays the same.

Angular momentum is the turning counterpart of momentum. With no outside torque it is conserved, just as momentum is with no outside force. It keeps spinning tops upright, bicycles steady and planets in their orbits.

In this lesson we find the angular momentum of spinning bodies and use its conservation.`,
    `旋转的花样滑冰运动员收拢双臂，突然转得快多了；跳水运动员抱膝团身，入水前能翻三周。并没有人推着他们转得更快：他们改变了质量的分布，而**角动量** $L = I\\omega$ 保持不变。

角动量是动量对应的转动量。不受外力矩时，它守恒，正如不受外力时动量守恒。它使旋转的陀螺不倒、自行车保持稳定、行星保持在轨道上。

这节课求转动物体的角动量，并运用角动量守恒。`,
  ),
  knowledgePoints: [angularMomentumBasic, skater, turntableDrop, angularImpulseKP],
};
