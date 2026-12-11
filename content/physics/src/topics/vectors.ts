import type { KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, decimal, paren, qty, quantityProblem, show } from "@ga/subject-physics";

/** Kind names a quantity, whether it is a vector, and why a learner might think otherwise. */
interface Kind {
  readonly en: string;
  readonly zh: string;
  readonly vector: boolean;
  readonly reason: Text;
}

// Scalars and vectors alternate, so that cycling through the list balances the answers.
const kinds: readonly Kind[] = [
  {
    en: "displacement",
    zh: "位移",
    vector: true,
    reason: t("Displacement is a change of position: so far, in a direction.", "位移是位置的变化：朝某个方向移动了多远。"),
  },
  {
    en: "distance",
    zh: "路程",
    vector: false,
    reason: t("Distance is the length of the path, the same whichever way it was travelled.", "路程是轨迹的长度，不论朝哪个方向走都一样。"),
  },
  {
    en: "velocity",
    zh: "速度",
    vector: true,
    reason: t(
      "Velocity is displacement per unit time, so it has the direction of the displacement.",
      "速度是单位时间内的位移，方向就是位移的方向。",
    ),
  },
  {
    en: "speed",
    zh: "速率",
    vector: false,
    reason: t("Speed is distance per unit time: it says how fast, not which way.", "速率是单位时间内的路程：它只说明快慢，不说明方向。"),
  },
  {
    en: "acceleration",
    zh: "加速度",
    vector: true,
    reason: t(
      "Acceleration is change of velocity per unit time, and has a direction, as braking shows.",
      "加速度是单位时间内速度的变化量，有方向，刹车就是例子。",
    ),
  },
  {
    en: "mass",
    zh: "质量",
    vector: false,
    reason: t("A mass of $2\\ \\mathrm{kg}$ points nowhere: it has size only.", "$2\\ \\mathrm{kg}$ 的质量不指向任何方向：它只有大小。"),
  },
  {
    en: "force",
    zh: "力",
    vector: true,
    reason: t(
      "A push or a pull acts in a direction; the same force in another direction has another effect.",
      "推或拉都有方向；同样大小的力方向不同，作用效果也不同。",
    ),
  },
  {
    en: "time",
    zh: "时间",
    vector: false,
    reason: t("A time interval has size only; it does not point in space.", "时间间隔只有大小，不指向空间中的任何方向。"),
  },
  {
    en: "weight",
    zh: "重力",
    vector: true,
    reason: t("Weight is a force, so it has a direction: downwards, towards the Earth.", "重力是力，所以有方向：竖直向下。"),
  },
  {
    en: "temperature",
    zh: "温度",
    vector: false,
    reason: t(
      "A temperature, even a negative one, has no direction: the sign only places it on a scale.",
      "温度即使为负也没有方向：符号只表示它在温标上的位置。",
    ),
  },
  {
    en: "momentum",
    zh: "动量",
    vector: true,
    reason: t("Momentum is mass times velocity, so it has the direction of the velocity.", "动量等于质量乘以速度，方向与速度相同。"),
  },
  {
    en: "energy",
    zh: "能量",
    vector: false,
    reason: t("Energy has an amount but no direction.", "能量有多少，没有方向。"),
  },
];

const scalarOrVector: KnowledgePointDef = {
  id: "scalar-or-vector",
  title: t("Telling scalars from vectors", "区分标量和矢量"),
  explanation: t(
    `A **scalar** has a size only: mass, time, distance, speed, temperature, energy. A **vector** has a size and a direction: displacement, velocity, acceleration, force, momentum.

Ask whether turning the quantity round would change it. A $5\\ \\mathrm{N}$ push to the left and one to the right are different forces, so force is a vector; $5\\ \\mathrm{kg}$ cannot be turned round, so mass is a scalar.

> **Watch out.** Pairs of words that sound alike differ exactly here: distance is a scalar and displacement a vector; speed is a scalar and velocity a vector. And a minus sign does not make a quantity a vector: $-5\\ {}^{\\circ}\\mathrm{C}$ is a scalar below zero.`,
    `**标量**只有大小：质量、时间、路程、速率、温度、能量。**矢量**既有大小又有方向：位移、速度、加速度、力、动量。

问一问：把这个量"掉个头"，它会不会变？向左推 $5\\ \\mathrm{N}$ 和向右推 $5\\ \\mathrm{N}$ 是不同的力，所以力是矢量；$5\\ \\mathrm{kg}$ 无法掉头，所以质量是标量。

> **注意。** 听起来相近的词恰恰在这里不同：路程是标量，位移是矢量；速率是标量，速度是矢量。负号也不能让一个量成为矢量：$-5\\ {}^{\\circ}\\mathrm{C}$ 是低于零度的标量。`,
  ),
  generate(rng) {
    const k = rng.cycle(kinds);
    const scalar = t("A scalar: it has size only.", "标量：只有大小。");
    const vector = t("A vector: it has size and direction.", "矢量：既有大小又有方向。");
    const correct = k.vector ? vector : scalar;
    const wrong = k.vector ? scalar : vector;
    const pair = kinds.find((o) => o !== k && o.vector !== k.vector);
    return choiceProblem(rng, {
      prompt: t(`Is ${k.en} a scalar or a vector?`, `${k.zh}是标量还是矢量？`),
      correct,
      wrong: [{ text: wrong, why: k.reason }],
      order: [scalar, vector],
      solution: t(
        `${k.reason.en}

So ${k.en} is a **${k.vector ? "vector" : "scalar"}**.

**Check.** Turning it round ${k.vector ? "gives a different quantity, as it does for every vector" : "means nothing, as for every scalar"}; compare ${pair?.en ?? "its partner"}, which is a ${k.vector ? "scalar" : "vector"}.`,
        `${k.reason["zh-CN"]}

所以${k.zh}是**${k.vector ? "矢量" : "标量"}**。

**检验。** 把它"掉个头"${k.vector ? "就成了另一个量，矢量都是这样" : "没有意义，标量都是这样"}；对比一下${pair?.zh ?? "与它相对的量"}，它是${k.vector ? "标量" : "矢量"}。`,
      ),
    });
  },
};

/** Line is a pair of directions along a line, the first taken as positive, and what moves along it. */
interface Line {
  readonly plus: Text;
  readonly minus: Text;
  readonly force: boolean;
}

const lines: readonly Line[] = [
  { plus: t("east", "向东"), minus: t("west", "向西"), force: false },
  { plus: t("north", "向北"), minus: t("south", "向南"), force: false },
  { plus: t("to the right", "向右"), minus: t("to the left", "向左"), force: true },
  { plus: t("upwards", "向上"), minus: t("downwards", "向下"), force: true },
];

const alongALine: KnowledgePointDef = {
  id: "adding-vectors-along-a-line",
  title: t("Adding vectors along a line", "同一直线上矢量的合成"),
  explanation: t(
    `Along a line, choose one direction as positive and give each vector a sign: positive along it, negative against it. The resultant is then the sum of the signed values.

A boat moves $12\\ \\mathrm{m}$ east and then $20\\ \\mathrm{m}$ west. Taking east as positive, its displacement is $12 + (-20) = -8\\ \\mathrm{m}$: $8\\ \\mathrm{m}$ west.

> **Watch out.** Vectors in opposite directions partly cancel. Adding the sizes, $12 + 20 = 32\\ \\mathrm{m}$, gives the distance travelled, not the resultant displacement.`,
    `在一条直线上，先选定一个方向为正，再给每个矢量带上符号：与正方向相同为正，相反为负。合矢量就是这些带符号的数值之和。

船先向东移动 $12\\ \\mathrm{m}$，再向西移动 $20\\ \\mathrm{m}$。以向东为正，位移是 $12 + (-20) = -8\\ \\mathrm{m}$，即向西 $8\\ \\mathrm{m}$。

> **注意。** 方向相反的矢量会部分抵消。把大小相加，$12 + 20 = 32\\ \\mathrm{m}$，得到的是路程，而不是合位移。`,
  ),
  generate(rng) {
    const line = rng.cycle(lines);
    const unit = line.force ? "N" : "m";
    const a = rng.int(2, 12) * (line.force ? 5 : 1);
    let b = rng.int(2, 12) * (line.force ? 5 : 1);
    if (b === a) b += line.force ? 5 : 1;
    const firstPlus = rng.bool();
    const sa = firstPlus ? a : -a;
    const sb = firstPlus ? -b : b;
    const sum = sa + sb;
    const dir = (v: number) => (v > 0 ? line.plus : line.minus);
    const what = line.force
      ? t(
          `Two forces act on a box along one line: $${qty(a, "N")}$ ${dir(sa).en} and $${qty(b, "N")}$ ${dir(sb).en}.`,
          `沿同一直线有两个力作用在一个箱子上：${dir(sa)["zh-CN"]} $${qty(a, "N")}$ 和${dir(sb)["zh-CN"]} $${qty(b, "N")}$。`,
        )
      : t(
          `A hiker walks $${qty(a, "m")}$ ${dir(sa).en} and then $${qty(b, "m")}$ ${dir(sb).en}.`,
          `一名徒步者先${dir(sa)["zh-CN"]}走 $${qty(a, "m")}$，再${dir(sb)["zh-CN"]}走 $${qty(b, "m")}$。`,
        );
    const asked = line.force ? t("resultant force", "合力") : t("resultant displacement", "合位移");
    return quantityProblem({
      prompt: t(
        `${what.en} Taking ${line.plus.en} as positive, what is the ${asked.en}?`,
        `${what["zh-CN"]}以${line.plus["zh-CN"]}为正方向，${asked["zh-CN"]}是多少？`,
      ),
      answer: sum,
      unit,
      mistakes: [
        {
          value: a + b,
          why: t(
            "The two vectors point in opposite directions, so they partly cancel: give one of them a minus sign before adding.",
            "两个矢量方向相反，会部分抵消：相加前给其中一个加上负号。",
          ),
        },
        {
          value: -sum,
          why: t(
            `The sign is reversed. ${line.plus.en[0]?.toUpperCase()}${line.plus.en.slice(1)} is positive.`,
            `符号反了。${line.plus["zh-CN"]}为正。`,
          ),
        },
      ],
      solution: t(
        `With ${line.plus.en} positive, the two vectors are $${show(sa)}\\ \\mathrm{${unit}}$ and $${show(sb)}\\ \\mathrm{${unit}}$. Add them with their signs:

$$${show(sa)} + ${paren(sb)} = ${qty(sum, unit)}.$$

That is $${qty(Math.abs(sum), unit)}$ ${dir(sum).en}.

**Check.** The resultant points the way of the larger vector, and its size is the difference of the sizes, $${Math.max(a, b)} - ${Math.min(a, b)} = ${Math.abs(sum)}$. ✓`,
        `以${line.plus["zh-CN"]}为正，两个矢量分别是 $${show(sa)}\\ \\mathrm{${unit}}$ 和 $${show(sb)}\\ \\mathrm{${unit}}$。带着符号相加：

$$${show(sa)} + ${paren(sb)} = ${qty(sum, unit)}.$$

即${dir(sum)["zh-CN"]} $${qty(Math.abs(sum), unit)}$。

**检验。** 合矢量与较大的那个矢量同向，大小等于两者大小之差，$${Math.max(a, b)} - ${Math.min(a, b)} = ${Math.abs(sum)}$。✓`,
      ),
    });
  },
};

const triples: readonly (readonly [number, number])[] = [
  [3, 4],
  [6, 8],
  [5, 12],
  [8, 6],
  [12, 5],
  [9, 12],
  [8, 15],
  [4, 3],
];

const perpendicular: KnowledgePointDef = {
  id: "adding-perpendicular-vectors",
  title: t("Adding two perpendicular vectors", "两个互相垂直的矢量的合成"),
  explanation: t(
    `Vectors at right angles do not add like numbers. Drawn tip to tail, they form the two shorter sides of a right triangle, and the resultant is its hypotenuse. By Pythagoras' theorem its size is

$$R = \\sqrt{a^{2} + b^{2}}.$$

A walk of $3\\ \\mathrm{km}$ north and $4\\ \\mathrm{km}$ east ends $\\sqrt{9 + 16} = 5\\ \\mathrm{km}$ from the start.

> **Watch out.** $3 + 4 = 7\\ \\mathrm{km}$ is the distance walked. The resultant is shorter than the sum of the sizes and longer than either one.`,
    `互相垂直的矢量不能像数那样相加。把它们首尾相接，就构成直角三角形的两条直角边，合矢量是斜边。由勾股定理，合矢量的大小为

$$R = \\sqrt{a^{2} + b^{2}}.$$

向北走 $3\\ \\mathrm{km}$、再向东走 $4\\ \\mathrm{km}$，终点离起点 $\\sqrt{9 + 16} = 5\\ \\mathrm{km}$。

> **注意。** $3 + 4 = 7\\ \\mathrm{km}$ 是走过的路程。合矢量比两者大小之和小，又比其中任何一个大。`,
  ),
  generate(rng) {
    const exact = rng.cycle([true, false, true]);
    let a: number;
    let b: number;
    if (exact) {
      const [x, y] = rng.pick(triples);
      const k = rng.pick([1, 2, 10]);
      a = x * k;
      b = y * k;
    } else {
      a = rng.int(2, 15);
      b = rng.int(2, 15);
      if (a === b) b += 1;
    }
    const r = decimal(Math.sqrt(a * a + b * b));
    const force = rng.bool();
    const unit = force ? "N" : "km";
    return quantityProblem({
      prompt: force
        ? t(
            `Two forces act on a crate at right angles: $${qty(a, "N")}$ to the east and $${qty(b, "N")}$ to the north. What is the size of their resultant?`,
            `两个互相垂直的力作用在一个木箱上：向东 $${qty(a, "N")}$，向北 $${qty(b, "N")}$。它们的合力大小是多少？`,
          )
        : t(
            `A ship sails $${qty(a, "km")}$ north and then $${qty(b, "km")}$ east. How far is it from where it started?`,
            `一艘船先向北航行 $${qty(a, "km")}$，再向东航行 $${qty(b, "km")}$。它离出发点多远？`,
          ),
      answer: r,
      unit,
      mistakes: [
        {
          value: a + b,
          why: t(
            "The vectors are at right angles, so their sizes do not add: use Pythagoras' theorem.",
            "两个矢量互相垂直，大小不能直接相加：用勾股定理。",
          ),
        },
        {
          value: Math.abs(a - b),
          why: t(
            "Only vectors in opposite directions are subtracted. These are at right angles.",
            "只有方向相反的矢量才相减。这两个矢量互相垂直。",
          ),
        },
        { value: a * a + b * b, why: t("Take the square root of the sum of the squares.", "要对平方和开平方。") },
      ],
      solution: t(
        `Drawn tip to tail, the two vectors are the shorter sides of a right triangle, and the resultant is its hypotenuse:

$$R = \\sqrt{${a}^{2} + ${b}^{2}} = \\sqrt{${a * a + b * b}} ${approx(r)} ${qty(r, unit)}.$$

**Check.** $${show(r)}$ is larger than both $${a}$ and $${b}$ and smaller than their sum, $${a + b}$. ✓`,
        `两个矢量首尾相接，构成直角三角形的两条直角边，合矢量是斜边：

$$R = \\sqrt{${a}^{2} + ${b}^{2}} = \\sqrt{${a * a + b * b}} ${approx(r)} ${qty(r, unit)}.$$

**检验。** $${show(r)}$ 比 $${a}$ 和 $${b}$ 都大，又比它们的和 $${a + b}$ 小。✓`,
      ),
    });
  },
};

/** scalarsAndVectors teaches scalars, vectors, and the adding of vectors along a line and at right angles. */
export const scalarsAndVectors: TopicDef = {
  id: "scalars-and-vectors",
  title: t("Scalars and Vectors", "标量和矢量"),
  summary: t(
    "Tell scalars from vectors, and add vectors along a line and at right angles.",
    "区分标量和矢量，求同一直线上和互相垂直的矢量的合矢量。",
  ),
  strand: "methods",
  prerequisites: ["distance-and-displacement"],
  encompasses: [{ topic: "distance-and-displacement", weight: 0.2 }],
  intro: t(
    `Some quantities are told completely by a number and a unit: a mass of $3\\ \\mathrm{kg}$, a time of $20\\ \\mathrm{s}$. These are **scalars**. Others need a direction too: "a force of $10\\ \\mathrm{N}$" is not enough until we know whether it pushes up or sideways. These are **vectors**. In print a vector is written in bold, $\\mathbf{F}$, or with an arrow, $\\vec{F}$.

A vector is drawn as an arrow whose length shows its size and which points in its direction. Two vectors are added by drawing them **tip to tail**, the second starting where the first ends; the **resultant** is the arrow from the start of the first to the end of the second.

When the vectors lie along one line, the arrows overlap, and adding them is adding signed numbers. When they are at right angles, the arrows form a right triangle, and the resultant is its hypotenuse.

In this lesson we sort quantities into scalars and vectors, and add vectors along a line and at right angles.`,
    `有些量用一个数和一个单位就能完全说明：质量 $3\\ \\mathrm{kg}$，时间 $20\\ \\mathrm{s}$。这样的量叫**标量**。另一些量还需要方向："$10\\ \\mathrm{N}$ 的力"还不够，要知道它是向上推还是向旁边推。这样的量叫**矢量**。印刷时矢量用黑体 $\\mathbf{F}$ 或加箭头 $\\vec{F}$ 表示。

矢量画成箭头，箭头的长短表示大小，指向表示方向。两个矢量相加，把它们**首尾相接**，第二个从第一个的末端画起；从第一个的起点指向第二个的末端的箭头，就是**合矢量**。

矢量在同一直线上时，箭头重叠在一起，相加就是带符号的数相加。矢量互相垂直时，箭头构成直角三角形，合矢量是斜边。

这节课先把物理量分成标量和矢量，再把同一直线上和互相垂直的矢量相加。`,
  ),
  knowledgePoints: [scalarOrVector, alongALine, perpendicular],
};

const angles = [30, 37, 45, 53, 60, 20, 70, 25] as const;
const deg = (a: number) => (a * Math.PI) / 180;

const componentsOfAVector: KnowledgePointDef = {
  id: "components-of-a-vector",
  title: t("Components from size and angle", "由大小和角度求分量"),
  explanation: t(
    `A vector of size $F$ at an angle $\\theta$ above the $x$-axis has components

$$F_x = F\\cos\\theta, \\qquad F_y = F\\sin\\theta.$$

The component **next to** the angle takes the cosine; the one **opposite** the angle takes the sine. A pull of $20\\ \\mathrm{N}$ at $30^{\\circ}$ above the horizontal has $F_x = 20\\cos 30^{\\circ} \\approx 17.3\\ \\mathrm{N}$ and $F_y = 20\\sin 30^{\\circ} = 10\\ \\mathrm{N}$.

> **Watch out.** Check which side the angle is measured from. If the angle is given from the vertical, the roles swap: the vertical component then takes the cosine. Each component is smaller than the vector itself.`,
    `大小为 $F$、与 $x$ 轴正方向成 $\\theta$ 角斜向上的矢量，分量为

$$F_x = F\\cos\\theta, \\qquad F_y = F\\sin\\theta.$$

与角**相邻**的分量用余弦，与角**相对**的分量用正弦。与水平方向成 $30^{\\circ}$ 斜向上 $20\\ \\mathrm{N}$ 的拉力，$F_x = 20\\cos 30^{\\circ} \\approx 17.3\\ \\mathrm{N}$，$F_y = 20\\sin 30^{\\circ} = 10\\ \\mathrm{N}$。

> **注意。** 看清角是从哪条边量起的。如果角是从竖直方向量起的，两者就互换：竖直分量用余弦。每个分量都比矢量本身小。`,
  ),
  generate(rng) {
    const angle = rng.pick(angles);
    const size = rng.pick([10, 20, 25, 40, 50, 80, 100, 12]);
    const horizontal = rng.cycle([true, false]);
    const velocity = rng.bool();
    const unit = velocity ? "m/s" : "N";
    const cos = decimal(size * Math.cos(deg(angle)));
    const sin = decimal(size * Math.sin(deg(angle)));
    const answer = horizontal ? cos : sin;
    const other = horizontal ? sin : cos;
    const fn = horizontal ? "\\cos" : "\\sin";
    const thing = velocity
      ? t(
          `A ball is kicked at $${qty(size, "m/s")}$ at $${angle}^{\\circ}$ above the horizontal.`,
          `一个球以 $${qty(size, "m/s")}$ 的速度被踢出，方向与水平方向成 $${angle}^{\\circ}$ 斜向上。`,
        )
      : t(
          `A rope pulls a sled with a force of $${qty(size, "N")}$ at $${angle}^{\\circ}$ above the horizontal.`,
          `一根绳子以 $${qty(size, "N")}$ 的力拉雪橇，拉力方向与水平方向成 $${angle}^{\\circ}$ 斜向上。`,
        );
    const part = horizontal ? t("horizontal", "水平") : t("vertical", "竖直");
    return quantityProblem({
      prompt: t(
        `${thing.en} What is the ${part.en} component of the ${velocity ? "velocity" : "force"}?`,
        `${thing["zh-CN"]}${velocity ? "速度" : "拉力"}的${part["zh-CN"]}分量是多少？`,
      ),
      answer,
      unit,
      mistakes: [
        {
          value: other,
          why: t(
            horizontal
              ? "This is the vertical component. The horizontal side is next to the angle, so it takes the cosine."
              : "This is the horizontal component. The vertical side is opposite the angle, so it takes the sine.",
            horizontal ? "这是竖直分量。水平边与角相邻，用余弦。" : "这是水平分量。竖直边与角相对，用正弦。",
          ),
        },
        {
          value: size,
          why: t(
            "A component is smaller than the vector: multiply by the cosine or the sine of the angle.",
            "分量比矢量本身小：要乘以角的余弦或正弦。",
          ),
        },
      ],
      solution: t(
        `The ${part.en} side is ${horizontal ? "next to" : "opposite"} the $${angle}^{\\circ}$ angle, so it takes the ${horizontal ? "cosine" : "sine"}:

$$${show(size)} ${fn} ${angle}^{\\circ} ${approx(answer, 3)} ${qty(answer, unit, 3)}.$$

**Check.** The two components make up the vector: $\\sqrt{${show(cos, 3)}^{2} + ${show(sin, 3)}^{2}} \\approx ${size}$. ✓`,
        `${part["zh-CN"]}边与 $${angle}^{\\circ}$ 角${horizontal ? "相邻" : "相对"}，用${horizontal ? "余弦" : "正弦"}：

$$${show(size)} ${fn} ${angle}^{\\circ} ${approx(answer, 3)} ${qty(answer, unit, 3)}.$$

**检验。** 两个分量合成原矢量：$\\sqrt{${show(cos, 3)}^{2} + ${show(sin, 3)}^{2}} \\approx ${size}$。✓`,
      ),
    });
  },
};

const directionFromComponents: KnowledgePointDef = {
  id: "direction-from-components",
  title: t("Direction from the components", "由分量求方向"),
  explanation: t(
    `A vector with components $V_x$ and $V_y$, both positive, makes an angle $\\theta$ with the $x$-axis where

$$\\tan\\theta = \\frac{V_y}{V_x}, \\qquad \\theta = \\tan^{-1}\\frac{V_y}{V_x}.$$

A velocity with $v_x = 4\\ \\mathrm{m/s}$ and $v_y = 3\\ \\mathrm{m/s}$ points at $\\tan^{-1}\\frac{3}{4} \\approx 36.9^{\\circ}$ above the $x$-axis.

> **Watch out.** The tangent is opposite over adjacent: the component opposite the angle goes on top. $\\tan^{-1}\\frac{V_x}{V_y}$ gives the angle from the $y$-axis instead.`,
    `分量为 $V_x$ 和 $V_y$（都为正）的矢量，与 $x$ 轴所成的角 $\\theta$ 满足

$$\\tan\\theta = \\frac{V_y}{V_x}, \\qquad \\theta = \\arctan\\frac{V_y}{V_x}.$$

$v_x = 4\\ \\mathrm{m/s}$、$v_y = 3\\ \\mathrm{m/s}$ 的速度，方向与 $x$ 轴成 $\\arctan\\frac{3}{4} \\approx 36.9^{\\circ}$ 斜向上。

> **注意。** 正切是对边比邻边：与角相对的分量放在分子上。$\\arctan\\frac{V_x}{V_y}$ 得到的是与 $y$ 轴所成的角。`,
  ),
  generate(rng) {
    const x = rng.int(2, 15);
    let y = rng.int(2, 15);
    if (y === x) y += 1;
    const theta = decimal((Math.atan(y / x) * 180) / Math.PI);
    const force = rng.cycle([false, true]);
    const sym = force ? "F" : "v";
    return quantityProblem({
      prompt: force
        ? t(
            `A force has components $F_x = ${qty(x, "N")}$ and $F_y = ${qty(y, "N")}$. What angle does it make with the positive $x$-axis?`,
            `一个力的分量为 $F_x = ${qty(x, "N")}$，$F_y = ${qty(y, "N")}$。它与 $x$ 轴正方向的夹角是多少？`,
          )
        : t(
            `A drone flies with velocity components $v_x = ${qty(x, "m/s")}$ and $v_y = ${qty(y, "m/s")}$. What angle does its velocity make with the positive $x$-axis?`,
            `一架无人机的速度分量为 $v_x = ${qty(x, "m/s")}$，$v_y = ${qty(y, "m/s")}$。它的速度与 $x$ 轴正方向的夹角是多少？`,
          ),
      answer: theta,
      unit: "°",
      mistakes: [
        {
          value: Q.of(90).sub(theta),
          why: t(
            "This is the angle from the $y$-axis. For the angle from the $x$-axis, the $y$-component, opposite the angle, goes on top.",
            "这是与 $y$ 轴的夹角。求与 $x$ 轴的夹角，要把与角相对的 $y$ 分量放在分子上。",
          ),
        },
      ],
      solution: t(
        `The $y$-component is opposite the angle and the $x$-component next to it, so

$$\\tan\\theta = \\frac{${sym}_y}{${sym}_x} = \\frac{${y}}{${x}}, \\qquad \\theta = \\tan^{-1}\\frac{${y}}{${x}} \\approx ${show(theta, 3)}^{\\circ}.$$

**Check.** ${y > x ? `The $y$-component is the larger, so the angle is more than $45^{\\circ}$` : `The $x$-component is the larger, so the angle is less than $45^{\\circ}$`}, as $${show(theta, 3)}^{\\circ}$ is. ✓`,
        `$y$ 分量与角相对，$x$ 分量与角相邻，所以

$$\\tan\\theta = \\frac{${sym}_y}{${sym}_x} = \\frac{${y}}{${x}}, \\qquad \\theta = \\arctan\\frac{${y}}{${x}} \\approx ${show(theta, 3)}^{\\circ}.$$

**检验。** ${y > x ? "$y$ 分量较大，所以夹角大于 $45^{\\circ}$" : "$x$ 分量较大，所以夹角小于 $45^{\\circ}$"}，$${show(theta, 3)}^{\\circ}$ 正是如此。✓`,
      ),
    });
  },
};

const addingByComponents: KnowledgePointDef = {
  id: "adding-vectors-by-components",
  title: t("Adding vectors by components", "用分量合成矢量"),
  explanation: t(
    `To add vectors in any directions, add their components separately, then put the sums together:

$$R_x = A_x + B_x, \\quad R_y = A_y + B_y, \\quad R = \\sqrt{R_x^{2} + R_y^{2}}.$$

For $\\mathbf{A} = (3, -4)\\ \\mathrm{N}$ and $\\mathbf{B} = (5, 10)\\ \\mathrm{N}$: $R_x = 8$, $R_y = 6$, so $R = \\sqrt{64 + 36} = 10\\ \\mathrm{N}$.

> **Watch out.** Keep the signs of the components, and add the components before taking any square root. The sizes of the two vectors, $5$ and about $11.2$, do not add to the size of the resultant.`,
    `任意方向的矢量相加，先把各分量分别相加，再把和合成起来：

$$R_x = A_x + B_x, \\quad R_y = A_y + B_y, \\quad R = \\sqrt{R_x^{2} + R_y^{2}}.$$

$\\mathbf{A} = (3, -4)\\ \\mathrm{N}$，$\\mathbf{B} = (5, 10)\\ \\mathrm{N}$：$R_x = 8$，$R_y = 6$，所以 $R = \\sqrt{64 + 36} = 10\\ \\mathrm{N}$。

> **注意。** 保留分量的符号，先把分量相加，再开平方。两个矢量的大小 $5$ 和约 $11.2$ 相加，并不等于合矢量的大小。`,
  ),
  generate(rng) {
    const [tx, ty] = rng.pick(triples);
    const k = rng.pick([1, 2]);
    const rx = tx * k * rng.sign();
    const ry = ty * k * rng.sign();
    const ax = rng.nonZero(-9, 9);
    const ay = rng.nonZero(-9, 9);
    const bx = rx - ax;
    let by = ry - ay;
    if (bx === 0 && by === 0) by = 1;
    const r = Math.sqrt(rx * rx + ry * ry);
    const sizeA = decimal(Math.hypot(ax, ay));
    const sizeB = decimal(Math.hypot(bx, by));
    return quantityProblem({
      prompt: t(
        `Two forces act on a point: $\\mathbf{A} = (${ax}, ${ay})\\ \\mathrm{N}$ and $\\mathbf{B} = (${bx}, ${by})\\ \\mathrm{N}$, written as $(x, y)$ components. What is the size of their resultant?`,
        `两个力作用在同一点上：$\\vec{A} = (${ax}, ${ay})\\ \\mathrm{N}$，$\\vec{B} = (${bx}, ${by})\\ \\mathrm{N}$，括号中是 $(x, y)$ 分量。它们的合力大小是多少？`,
      ),
      answer: r,
      unit: "N",
      mistakes: [
        {
          value: sizeA.add(sizeB),
          why: t(
            "This adds the sizes of the two forces, which point in different directions. Add their components instead.",
            "这是把两个力的大小相加，而两个力方向不同。应当把分量相加。",
          ),
        },
        {
          value: Math.abs(rx) + Math.abs(ry),
          why: t(
            "The components are at right angles: combine them with Pythagoras' theorem, not by adding.",
            "两个分量互相垂直：用勾股定理合成，不能直接相加。",
          ),
        },
      ],
      solution: t(
        `Add the components separately:

$$R_x = ${ax} + ${paren(bx)} = ${rx}, \\qquad R_y = ${ay} + ${paren(by)} = ${ry}.$$

Then $R = \\sqrt{${paren(rx)}^{2} + ${paren(ry)}^{2}} = \\sqrt{${rx * rx + ry * ry}} = ${qty(r, "N")}$.

**Check.** The resultant is no larger than the sum of the two sizes, $${show(sizeA, 3)} + ${show(sizeB, 3)}$, as the sides of a triangle require. ✓`,
        `把分量分别相加：

$$R_x = ${ax} + ${paren(bx)} = ${rx}, \\qquad R_y = ${ay} + ${paren(by)} = ${ry}.$$

于是 $R = \\sqrt{${paren(rx)}^{2} + ${paren(ry)}^{2}} = \\sqrt{${rx * rx + ry * ry}} = ${qty(r, "N")}$。

**检验。** 合力不大于两个力的大小之和 $${show(sizeA, 3)} + ${show(sizeB, 3)}$，符合三角形三边的关系。✓`,
      ),
    });
  },
};

/** vectorComponents teaches resolving a vector into components and finding a vector from them. */
export const vectorComponents: TopicDef = {
  id: "vector-components",
  title: t("Vector Components", "矢量的分解"),
  summary: t(
    "Resolve a vector into components with sine and cosine, find its direction from its components, and add vectors by components.",
    "用正弦和余弦把矢量分解为分量，由分量求方向，并用分量合成矢量。",
  ),
  strand: "methods",
  prerequisites: ["scalars-and-vectors"],
  encompasses: [{ topic: "scalars-and-vectors", weight: 0.4 }],
  intro: t(
    `A vector pointing at an angle does two things at once. A rope pulling a sled at $30^{\\circ}$ above the ground drags it forwards and lifts it a little. The two effects are the vector's **components**: the vector is the resultant of a horizontal and a vertical vector, the sides of a right triangle whose hypotenuse it is.

The sides of a right triangle are found from its hypotenuse $F$ and an angle $\\theta$ by the trigonometric ratios. The side next to the angle is $F\\cos\\theta$, the side opposite it $F\\sin\\theta$, and the ratio opposite over adjacent is $\\tan\\theta$. A calculator in degree mode gives these ratios, and $\\tan^{-1}$ turns a ratio back into an angle.

Working with components turns every problem about vectors into problems about numbers along two lines, which we already know how to add.

In this lesson we resolve vectors into components, find a vector's direction from its components, and add vectors by their components.`,
    `斜向的矢量同时起着两种作用。与地面成 $30^{\\circ}$ 斜向上拉雪橇的绳子，一面把雪橇向前拖，一面把它略微向上提。这两种作用就是矢量的**分量**：矢量是一个水平矢量和一个竖直矢量的合矢量，是以它们为直角边的直角三角形的斜边。

已知斜边 $F$ 和一个角 $\\theta$，直角三角形的两边由三角函数求出：与角相邻的边是 $F\\cos\\theta$，与角相对的边是 $F\\sin\\theta$，对边与邻边之比是 $\\tan\\theta$。计算器在角度模式下给出这些比值，$\\arctan$（计算器上的 $\\tan^{-1}$）把比值换回角度。

用分量计算，把每个矢量问题都化成了两条直线上的数的问题，而这些数我们已经会加了。

这节课学习把矢量分解为分量，由分量求矢量的方向，以及用分量合成矢量。`,
  ),
  knowledgePoints: [componentsOfAVector, directionFromComponents, addingByComponents],
};
