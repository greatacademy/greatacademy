import type { KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, decimal, qty, quantityProblem, show } from "@ga/subject-physics";

const g = Q.parse("9.8");
const ten = Q.of(10);
/** sci writes a mantissa and a power of ten as an exact Q, such as sci("6.67", -11). */
const sci = (mantissa: string, power: number) => Q.parse(mantissa).mul(ten.pow(power));
const G = sci("6.67", -11);
const Gtex = "G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^{2}/kg^{2}}";
const rad = (deg: number) => (deg * Math.PI) / 180;

const bankedSpeed: KnowledgePointDef = {
  id: "speed-for-a-banked-curve",
  title: t("The speed a banked curve is built for", "倾斜弯道的设计速度"),
  explanation: t(
    `A road or track tilted towards the inside of a bend is **banked**. On a bend banked at an angle $\\theta$, the normal force of the road is tilted towards the centre, and at one speed it alone provides the centripetal force, with no sideways friction at all. Vertically and horizontally,

$$N\\cos\\theta = mg, \\qquad N\\sin\\theta = \\frac{mv^{2}}{r} \\quad\\Rightarrow\\quad \\tan\\theta = \\frac{v^{2}}{gr}, \\qquad v = \\sqrt{gr\\tan\\theta}.$$

A bend of radius $100\\ \\mathrm{m}$ banked at $15^{\\circ}$ is built for $v = \\sqrt{9.8 \\times 100 \\times \\tan 15^{\\circ}} \\approx 16.2\\ \\mathrm{m/s}$.

> **Watch out.** It is $\\tan\\theta$, not $\\sin\\theta$: the vertical part of $N$ balances the weight, so $N$ is more than $mg$. And the mass cancels.`,
    `把弯道的路面做成外高内低，叫**倾斜弯道**。倾角为 $\\theta$ 时，路面的支持力向圆心一侧倾斜，在某一速度下它单独就能提供向心力，不需要侧向摩擦力。竖直方向和水平方向分别有

$$N\\cos\\theta = mg, \\qquad N\\sin\\theta = \\frac{mv^{2}}{r} \\quad\\Rightarrow\\quad \\tan\\theta = \\frac{v^{2}}{gr}, \\qquad v = \\sqrt{gr\\tan\\theta}.$$

半径 $100\\ \\mathrm{m}$、倾角 $15^{\\circ}$ 的弯道，设计速度为 $v = \\sqrt{9.8 \\times 100 \\times \\tan 15^{\\circ}} \\approx 16.2\\ \\mathrm{m/s}$。

> **注意。** 这里是 $\\tan\\theta$，不是 $\\sin\\theta$：$N$ 的竖直分量与重力平衡，所以 $N$ 大于 $mg$。质量约去了。`,
  ),
  generate(rng) {
    const angle = rng.cycle([10, 15, 20, 25, 30, 12, 18]);
    const r = Q.of(rng.pick([50, 80, 100, 150, 200, 250]));
    const tan = Math.tan(rad(angle));
    const v = decimal(Math.sqrt(g.toNumber() * r.toNumber() * tan));
    const track = rng.pick([
      { en: "A bend of a motorway", zh: "高速公路的一个弯道" },
      { en: "The curve of a cycling track", zh: "自行车赛道的弯道" },
      { en: "A curve of a racing circuit", zh: "赛车场的一个弯道" },
    ]);
    return quantityProblem({
      prompt: t(
        `${track.en}, of radius $${qty(r, "m")}$, is banked at $${angle}^{\\circ}$ to the horizontal. At what speed can a vehicle take it with no sideways friction? Take $g = ${qty(g, "m/s^2")}$.`,
        `${track.zh}半径为 $${qty(r, "m")}$，路面与水平面成 $${angle}^{\\circ}$ 倾斜。车辆以多大的速度通过时不需要侧向摩擦力？取 $g = ${qty(g, "m/s^2")}$。`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: decimal(Math.sqrt(g.toNumber() * r.toNumber() * Math.sin(rad(angle)))),
          why: t(
            "Use $\\tan\\theta$: $N\\cos\\theta = mg$ and $N\\sin\\theta = \\frac{mv^{2}}{r}$ divide to give $\\tan\\theta = \\frac{v^{2}}{gr}$.",
            "要用 $\\tan\\theta$：$N\\cos\\theta = mg$ 与 $N\\sin\\theta = \\frac{mv^{2}}{r}$ 相除，得 $\\tan\\theta = \\frac{v^{2}}{gr}$。",
          ),
        },
        {
          value: decimal(g.toNumber() * r.toNumber() * tan),
          why: t("This is $v^{2}$: take its square root.", "这是 $v^{2}$：还要开平方。"),
        },
        {
          value: decimal(Math.sqrt(g.toNumber() * r.toNumber())),
          why: t("The angle of banking matters: $v = \\sqrt{gr\\tan\\theta}$.", "倾角会影响结果：$v = \\sqrt{gr\\tan\\theta}$。"),
        },
      ],
      solution: t(
        `With no friction, the normal force alone acts besides the weight. Its vertical part balances the weight and its horizontal part, towards the centre, is the centripetal force: $N\\cos\\theta = mg$, $N\\sin\\theta = \\frac{mv^{2}}{r}$. Dividing,

$$v = \\sqrt{gr\\tan\\theta} = \\sqrt{${show(g)} \\times ${show(r)} \\times \\tan ${angle}^{\\circ}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $\\frac{v^{2}}{gr} \\approx \\frac{${show(v.pow(2))}}{${show(g.mul(r))}} \\approx ${show(decimal(tan))} = \\tan ${angle}^{\\circ}$. ✓`,
        `没有摩擦力时，除重力外只有支持力。它的竖直分量与重力平衡，水平分量指向圆心，提供向心力：$N\\cos\\theta = mg$，$N\\sin\\theta = \\frac{mv^{2}}{r}$。两式相除，

$$v = \\sqrt{gr\\tan\\theta} = \\sqrt{${show(g)} \\times ${show(r)} \\times \\tan ${angle}^{\\circ}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $\\frac{v^{2}}{gr} \\approx \\frac{${show(v.pow(2))}}{${show(g.mul(r))}} \\approx ${show(decimal(tan))} = \\tan ${angle}^{\\circ}$。✓`,
      ),
    });
  },
};

const bankingAngle: KnowledgePointDef = {
  id: "angle-of-banking",
  title: t("The angle to bank a curve", "弯道的倾角"),
  explanation: t(
    `To design a bend for a speed $v$, choose the angle that makes the normal force alone provide the centripetal force:

$$\\tan\\theta = \\frac{v^{2}}{gr}, \\qquad \\theta = \\tan^{-1}\\frac{v^{2}}{gr}.$$

Faster traffic or a tighter bend needs a steeper bank. For $25\\ \\mathrm{m/s}$ on a bend of radius $300\\ \\mathrm{m}$, $\\tan\\theta = \\frac{625}{2940} \\approx 0.213$ and $\\theta \\approx 12.0^{\\circ}$.

> **Watch out.** Take the inverse tangent of $\\frac{v^{2}}{gr}$, not of $\\frac{v}{gr}$, and give the angle in degrees.`,
    `为速度 $v$ 设计弯道时，应选择使支持力单独提供向心力的倾角：

$$\\tan\\theta = \\frac{v^{2}}{gr}, \\qquad \\theta = \\arctan\\frac{v^{2}}{gr}.$$

车速越快、弯道越急，倾角就要越大。在半径 $300\\ \\mathrm{m}$ 的弯道上以 $25\\ \\mathrm{m/s}$ 行驶，$\\tan\\theta = \\frac{625}{2940} \\approx 0.213$，$\\theta \\approx 12.0^{\\circ}$。

> **注意。** 要对 $\\frac{v^{2}}{gr}$ 求反正切，而不是对 $\\frac{v}{gr}$；角度以度为单位。`,
  ),
  generate(rng) {
    const v = Q.of(rng.cycle([15, 20, 25, 30, 12, 18]));
    const r = Q.of(rng.pick([80, 100, 150, 200, 300, 400]));
    const ratio = v.pow(2).div(g.mul(r));
    const deg = (x: number) => decimal((Math.atan(x) * 180) / Math.PI);
    const theta = deg(ratio.toNumber());
    return quantityProblem({
      prompt: t(
        `A bend of radius $${qty(r, "m")}$ is to be banked so that cars can take it at $${qty(v, "m/s")}$ with no sideways friction. At what angle to the horizontal should it be banked? Take $g = ${qty(g, "m/s^2")}$.`,
        `一个半径为 $${qty(r, "m")}$ 的弯道要做成倾斜路面，使汽车以 $${qty(v, "m/s")}$ 通过时不需要侧向摩擦力。路面与水平面的倾角应为多大？取 $g = ${qty(g, "m/s^2")}$。`,
      ),
      answer: theta,
      unit: "°",
      mistakes: [
        {
          value: deg(v.div(g.mul(r)).toNumber()),
          why: t("Square the speed: $\\tan\\theta = \\frac{v^{2}}{gr}$.", "速度要平方：$\\tan\\theta = \\frac{v^{2}}{gr}$。"),
        },
        {
          value: decimal((Math.asin(Math.min(1, ratio.toNumber())) * 180) / Math.PI),
          why: t(
            "It is the tangent of the angle, not its sine, that equals $\\frac{v^{2}}{gr}$.",
            "等于 $\\frac{v^{2}}{gr}$ 的是倾角的正切，不是正弦。",
          ),
        },
        {
          value: deg(g.mul(r).div(v.pow(2)).toNumber()),
          why: t("Turn the fraction over: $\\tan\\theta = \\frac{v^{2}}{gr}$.", "分数倒过来了：$\\tan\\theta = \\frac{v^{2}}{gr}$。"),
        },
      ],
      solution: t(
        `For the normal force alone to provide the centripetal force, $N\\cos\\theta = mg$ and $N\\sin\\theta = \\frac{mv^{2}}{r}$, so

$$\\tan\\theta = \\frac{v^{2}}{gr} = \\frac{${show(v)}^{2}}{${show(g)} \\times ${show(r)}} \\approx ${show(ratio)}, \\qquad \\theta \\approx ${show(theta, 3)}^{\\circ}.$$

**Check.** A gentle bank of a few degrees to a few tens of degrees is what roads and tracks use, and $\\sqrt{gr\\tan\\theta}$ gives back $${show(v)}\\ \\mathrm{m/s}$. ✓`,
        `要使支持力单独提供向心力，需 $N\\cos\\theta = mg$，$N\\sin\\theta = \\frac{mv^{2}}{r}$，所以

$$\\tan\\theta = \\frac{v^{2}}{gr} = \\frac{${show(v)}^{2}}{${show(g)} \\times ${show(r)}} \\approx ${show(ratio)}, \\qquad \\theta \\approx ${show(theta, 3)}^{\\circ}.$$

**检验。** 公路和赛道的倾角一般是几度到几十度，而且 $\\sqrt{gr\\tan\\theta}$ 又得到 $${show(v)}\\ \\mathrm{m/s}$。✓`,
      ),
    });
  },
};

const offDesign: KnowledgePointDef = {
  id: "friction-on-a-banked-curve",
  title: t("Faster or slower than the design speed", "高于或低于设计速度"),
  explanation: t(
    `At the design speed of a banked bend no friction is needed. Faster than that, the normal force is not enough to turn the vehicle, and it tends to slide **up and outwards**: friction acts **down the slope**, helping to pull it in. Slower than that, the normal force pulls in too much, the vehicle tends to slide **down and inwards**, and friction acts **up the slope**.

> **Watch out.** Friction opposes the way the vehicle tends to slide, not the way it moves along the road. At exactly the design speed there is no sideways friction at all.`,
    `以设计速度通过倾斜弯道时不需要摩擦力。速度更大时，支持力不足以使车辆转弯，车辆有沿斜面**向上、向外**滑动的趋势，摩擦力沿斜面**向下**，帮助把它拉向圆心。速度更小时，支持力提供的向心力过大，车辆有沿斜面**向下、向内**滑动的趋势，摩擦力沿斜面**向上**。

> **注意。** 摩擦力阻碍的是车辆相对路面滑动的趋势，而不是它沿道路前进的运动。恰好以设计速度行驶时，没有侧向摩擦力。`,
  ),
  generate(rng) {
    const design = rng.cycle([15, 20, 25, 18, 22]);
    const kind = rng.cycle(["faster", "slower", "faster", "equal", "slower"] as const);
    const actual = kind === "faster" ? design + rng.pick([5, 8, 10]) : kind === "slower" ? design - rng.pick([5, 8, 10]) : design;
    const down = t("down the slope, towards the inside of the bend", "沿斜面向下，指向弯道内侧");
    const up = t("up the slope, towards the outside of the bend", "沿斜面向上，指向弯道外侧");
    const none = t("there is no sideways friction", "没有侧向摩擦力");
    const forward = t("backwards, against the motion along the road", "向后，与沿道路的运动方向相反");
    const correct = kind === "faster" ? down : kind === "slower" ? up : none;
    const others = [down, up, none].filter((x) => x !== correct);
    return choiceProblem(rng, {
      prompt: t(
        `A banked bend is designed for $${design}\\ \\mathrm{m/s}$. A car takes it at $${actual}\\ \\mathrm{m/s}$ without skidding. Which way does the sideways friction of the road on the car act?`,
        `一个倾斜弯道的设计速度为 $${design}\\ \\mathrm{m/s}$。一辆汽车以 $${actual}\\ \\mathrm{m/s}$ 通过且没有打滑。路面对汽车的侧向摩擦力方向如何？`,
      ),
      correct,
      wrong: [
        ...others.map((text) => ({
          text,
          why: t(
            "Compare with the design speed: faster, the car tends to slide outwards and friction pulls it in; slower, it tends to slide inwards and friction holds it out.",
            "与设计速度比较：车速更大时，车有向外滑的趋势，摩擦力向内；车速更小时，车有向内滑的趋势，摩擦力向外。",
          ),
        })),
        {
          text: forward,
          why: t(
            "The question is about sideways friction, across the road, which depends on the speed compared with the design speed.",
            "这里问的是垂直于道路方向的侧向摩擦力，它取决于车速与设计速度的大小关系。",
          ),
        },
      ],
      solution:
        kind === "faster"
          ? t(
              `At $${actual}\\ \\mathrm{m/s}$, faster than the design speed of $${design}\\ \\mathrm{m/s}$, the car needs more centripetal force than the normal force gives, and tends to slide up and out. Friction opposes that: it acts **${down.en}**.

**Check.** Friction down the slope has a part towards the centre, adding to the centripetal force as the faster speed needs. ✓`,
              `$${actual}\\ \\mathrm{m/s}$ 大于设计速度 $${design}\\ \\mathrm{m/s}$，汽车所需的向心力大于支持力所能提供的，它有向上、向外滑的趋势。摩擦力阻碍这一趋势：方向**${down["zh-CN"]}**。

**检验。** 沿斜面向下的摩擦力有指向圆心的分量，补充了更大车速所需的向心力。✓`,
            )
          : kind === "slower"
            ? t(
                `At $${actual}\\ \\mathrm{m/s}$, slower than the design speed of $${design}\\ \\mathrm{m/s}$, the normal force gives more centripetal force than needed, and the car tends to slide down and in. Friction opposes that: it acts **${up.en}**.

**Check.** Friction up the slope has a part away from the centre, reducing the inward force to what the slower speed needs. ✓`,
                `$${actual}\\ \\mathrm{m/s}$ 小于设计速度 $${design}\\ \\mathrm{m/s}$，支持力提供的向心力大于所需，汽车有向下、向内滑的趋势。摩擦力阻碍这一趋势：方向**${up["zh-CN"]}**。

**检验。** 沿斜面向上的摩擦力有背离圆心的分量，使指向圆心的合力减小到较小车速所需的大小。✓`,
              )
            : t(
                `The car goes at exactly the design speed, so the normal force alone provides the centripetal force and **${none.en}**.

**Check.** $N\\cos\\theta = mg$ and $N\\sin\\theta = \\frac{mv^{2}}{r}$ hold with no friction at all at this speed. ✓`,
                `汽车恰好以设计速度行驶，支持力单独提供向心力，所以**${none["zh-CN"]}**。

**检验。** 在这个速度下，不需要摩擦力，$N\\cos\\theta = mg$ 和 $N\\sin\\theta = \\frac{mv^{2}}{r}$ 就同时成立。✓`,
              ),
    });
  },
};

/** bankedCurves teaches the design speed and angle of a banked bend, and the friction off that speed. */
export const bankedCurves: TopicDef = {
  id: "banked-curves",
  title: t("Banked Curves", "倾斜弯道"),
  summary: t(
    "Find the speed a banked bend is built for and the angle to bank it, and the direction of friction at other speeds.",
    "求倾斜弯道的设计速度和倾角，并判断其他速度下摩擦力的方向。",
  ),
  strand: "mechanics",
  prerequisites: ["centripetal-force", "forces-on-a-slope"],
  encompasses: [{ topic: "centripetal-force", weight: 0.3 }],
  intro: t(
    `On a flat bend only friction turns a car, and on ice there is none. So fast roads, cycling tracks and railway lines are **banked**: tilted towards the inside of the bend, so that the push of the road leans towards the centre and supplies the centripetal force itself.

At one speed, the design speed, the normal force alone is exactly enough, with $\\tan\\theta = \\frac{v^{2}}{gr}$. Faster or slower than that, friction must make up the difference, one way or the other.

In this lesson we find design speeds and angles of banking, and the direction of friction off the design speed.`,
    `在水平弯道上，只有摩擦力能使汽车转弯，而冰面上几乎没有摩擦。所以高速公路、自行车赛道和铁路的弯道都做成**外高内低**的倾斜路面，使路面的支持力向圆心一侧倾斜，由它来提供向心力。

在某一速度，即设计速度下，支持力恰好单独提供向心力，$\\tan\\theta = \\frac{v^{2}}{gr}$。车速高于或低于设计速度时，就要由摩擦力来补足差额，方向或向内或向外。

这节课求倾斜弯道的设计速度和倾角，以及车速不等于设计速度时摩擦力的方向。`,
  ),
  knowledgePoints: [bankedSpeed, bankingAngle, offDesign],
};

const conicalTension: KnowledgePointDef = {
  id: "tension-in-a-conical-pendulum",
  title: t("The tension of a conical pendulum", "圆锥摆的拉力"),
  explanation: t(
    `A **conical pendulum** is a bob on a string moving in a horizontal circle, the string sweeping out a cone at an angle $\\theta$ to the vertical. The bob has no vertical acceleration, so the vertical part of the tension balances the weight:

$$T\\cos\\theta = mg, \\qquad T = \\frac{mg}{\\cos\\theta}.$$

A bob of $0.2\\ \\mathrm{kg}$ with its string at $60^{\\circ}$ to the vertical has $T = \\frac{0.2 \\times 9.8}{\\cos 60^{\\circ}} = 3.92\\ \\mathrm{N}$, twice its weight. The horizontal part, $T\\sin\\theta$, is the centripetal force.

> **Watch out.** The angle is measured from the vertical, so the weight is balanced by $T\\cos\\theta$, and $T$ is always more than $mg$.`,
    `**圆锥摆**是用细线系着的小球在水平面内做圆周运动，细线扫出一个圆锥面，与竖直方向成 $\\theta$ 角。小球在竖直方向没有加速度，所以拉力的竖直分量与重力平衡：

$$T\\cos\\theta = mg, \\qquad T = \\frac{mg}{\\cos\\theta}.$$

质量为 $0.2\\ \\mathrm{kg}$ 的小球，细线与竖直方向成 $60^{\\circ}$，$T = \\frac{0.2 \\times 9.8}{\\cos 60^{\\circ}} = 3.92\\ \\mathrm{N}$，是重力的两倍。拉力的水平分量 $T\\sin\\theta$ 提供向心力。

> **注意。** 角度是从竖直方向量起的，所以与重力平衡的是 $T\\cos\\theta$，而且 $T$ 总大于 $mg$。`,
  ),
  generate(rng) {
    const angle = rng.cycle([30, 37, 45, 53, 60, 20, 40]);
    const m = Q.parse(rng.pick(["0.1", "0.2", "0.25", "0.4", "0.5"]));
    const weight = m.mul(g);
    const T = decimal(weight.toNumber() / Math.cos(rad(angle)));
    return quantityProblem({
      prompt: t(
        `A ball of mass $${qty(m, "kg")}$ on a string moves in a horizontal circle as a conical pendulum, the string making $${angle}^{\\circ}$ with the vertical. Taking $g = ${qty(g, "m/s^2")}$, what is the tension in the string?`,
        `质量为 $${qty(m, "kg")}$ 的小球用细线系着，做圆锥摆运动，细线与竖直方向成 $${angle}^{\\circ}$。取 $g = ${qty(g, "m/s^2")}$，细线的拉力是多少？`,
      ),
      answer: T,
      unit: "N",
      mistakes: [
        {
          value: decimal(weight.toNumber() * Math.cos(rad(angle))),
          why: t(
            "Divide by $\\cos\\theta$: $T\\cos\\theta = mg$, so the tension is more than the weight.",
            "要除以 $\\cos\\theta$：$T\\cos\\theta = mg$，拉力大于重力。",
          ),
        },
        {
          value: decimal(weight.toNumber() / Math.sin(rad(angle))),
          why: t(
            "The angle is from the vertical: the vertical part of the tension is $T\\cos\\theta$.",
            "角度从竖直方向量起：拉力的竖直分量是 $T\\cos\\theta$。",
          ),
        },
        {
          value: weight,
          why: t(
            "The string is not vertical: only part of the tension holds up the weight.",
            "细线不是竖直的：拉力只有一部分用来平衡重力。",
          ),
        },
      ],
      solution: t(
        `The ball does not rise or fall, so the vertical part of the tension balances the weight, $${show(m)} \\times ${show(g)} = ${qty(weight, "N")}$:

$$T\\cos\\theta = mg \\quad\\Rightarrow\\quad T = \\frac{${show(weight)}}{\\cos ${angle}^{\\circ}} ${approx(T)} ${qty(T, "N")}.$$

**Check.** $T\\cos ${angle}^{\\circ} \\approx ${show(T)} \\times ${show(decimal(Math.cos(rad(angle))), 3)} \\approx ${show(decimal(T.toNumber() * Math.cos(rad(angle))), 3)}\\ \\mathrm{N}$, the weight. ✓`,
        `小球既不上升也不下降，拉力的竖直分量与重力 $${show(m)} \\times ${show(g)} = ${qty(weight, "N")}$ 平衡：

$$T\\cos\\theta = mg \\quad\\Rightarrow\\quad T = \\frac{${show(weight)}}{\\cos ${angle}^{\\circ}} ${approx(T)} ${qty(T, "N")}.$$

**检验。** $T\\cos ${angle}^{\\circ} \\approx ${show(T)} \\times ${show(decimal(Math.cos(rad(angle))), 3)} \\approx ${show(decimal(T.toNumber() * Math.cos(rad(angle))), 3)}\\ \\mathrm{N}$，正是重力。✓`,
      ),
    });
  },
};

const conicalSpeed: KnowledgePointDef = {
  id: "speed-of-a-conical-pendulum",
  title: t("The speed of a conical pendulum", "圆锥摆的速度"),
  explanation: t(
    `For a string of length $L$ at $\\theta$ to the vertical, the bob moves on a circle of radius $r = L\\sin\\theta$. Dividing $T\\sin\\theta = \\frac{mv^{2}}{r}$ by $T\\cos\\theta = mg$,

$$\\tan\\theta = \\frac{v^{2}}{gr}, \\qquad v = \\sqrt{gr\\tan\\theta} = \\sqrt{gL\\sin\\theta\\tan\\theta}.$$

A string of $0.5\\ \\mathrm{m}$ at $30^{\\circ}$ gives $r = 0.25\\ \\mathrm{m}$ and $v = \\sqrt{9.8 \\times 0.25 \\times \\tan 30^{\\circ}} \\approx 1.19\\ \\mathrm{m/s}$.

> **Watch out.** The radius of the circle is $L\\sin\\theta$, not the length of the string.`,
    `细线长为 $L$、与竖直方向成 $\\theta$ 角时，小球做圆周运动的半径为 $r = L\\sin\\theta$。用 $T\\sin\\theta = \\frac{mv^{2}}{r}$ 除以 $T\\cos\\theta = mg$，

$$\\tan\\theta = \\frac{v^{2}}{gr}, \\qquad v = \\sqrt{gr\\tan\\theta} = \\sqrt{gL\\sin\\theta\\tan\\theta}.$$

线长 $0.5\\ \\mathrm{m}$、偏角 $30^{\\circ}$ 时，$r = 0.25\\ \\mathrm{m}$，$v = \\sqrt{9.8 \\times 0.25 \\times \\tan 30^{\\circ}} \\approx 1.19\\ \\mathrm{m/s}$。

> **注意。** 圆周的半径是 $L\\sin\\theta$，而不是线长。`,
  ),
  generate(rng) {
    const angle = rng.cycle([30, 37, 45, 53, 60, 20, 40]);
    const L = Q.parse(rng.pick(["0.4", "0.5", "0.8", "1", "1.2", "1.5"]));
    const r = L.toNumber() * Math.sin(rad(angle));
    const v = decimal(Math.sqrt(g.toNumber() * r * Math.tan(rad(angle))));
    return quantityProblem({
      prompt: t(
        `A ball hangs on a string of length $${qty(L, "m")}$ and moves in a horizontal circle, the string making $${angle}^{\\circ}$ with the vertical. Taking $g = ${qty(g, "m/s^2")}$, what is the speed of the ball?`,
        `小球用长 $${qty(L, "m")}$ 的细线悬挂，在水平面内做圆周运动，细线与竖直方向成 $${angle}^{\\circ}$。取 $g = ${qty(g, "m/s^2")}$，小球的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: decimal(Math.sqrt(g.toNumber() * L.toNumber() * Math.tan(rad(angle)))),
          why: t("The radius of the circle is $L\\sin\\theta$, not the length of the string.", "圆周半径是 $L\\sin\\theta$，而不是线长。"),
        },
        {
          value: decimal(g.toNumber() * r * Math.tan(rad(angle))),
          why: t("This is $v^{2}$: take its square root.", "这是 $v^{2}$：还要开平方。"),
        },
        {
          value: decimal(Math.sqrt((g.toNumber() * L.toNumber() * Math.cos(rad(angle))) / Math.tan(rad(angle)))),
          why: t(
            "The angle is from the vertical: $r = L\\sin\\theta$ and $\\tan\\theta = \\frac{v^{2}}{gr}$.",
            "角度从竖直方向量起：$r = L\\sin\\theta$，$\\tan\\theta = \\frac{v^{2}}{gr}$。",
          ),
        },
      ],
      solution: t(
        `The radius of the circle is $r = L\\sin\\theta = ${show(L)} \\times \\sin ${angle}^{\\circ} \\approx ${qty(decimal(r), "m")}$. Dividing $T\\sin\\theta = \\frac{mv^{2}}{r}$ by $T\\cos\\theta = mg$ gives $\\tan\\theta = \\frac{v^{2}}{gr}$, so

$$v = \\sqrt{gr\\tan\\theta} = \\sqrt{${show(g)} \\times ${show(decimal(r))} \\times \\tan ${angle}^{\\circ}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $\\frac{v^{2}}{gr} \\approx \\frac{${show(v.pow(2))}}{${show(decimal(g.toNumber() * r))}} \\approx ${show(decimal(Math.tan(rad(angle))), 3)} = \\tan ${angle}^{\\circ}$. ✓`,
        `圆周半径 $r = L\\sin\\theta = ${show(L)} \\times \\sin ${angle}^{\\circ} \\approx ${qty(decimal(r), "m")}$。用 $T\\sin\\theta = \\frac{mv^{2}}{r}$ 除以 $T\\cos\\theta = mg$，得 $\\tan\\theta = \\frac{v^{2}}{gr}$，所以

$$v = \\sqrt{gr\\tan\\theta} = \\sqrt{${show(g)} \\times ${show(decimal(r))} \\times \\tan ${angle}^{\\circ}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $\\frac{v^{2}}{gr} \\approx \\frac{${show(v.pow(2))}}{${show(decimal(g.toNumber() * r))}} \\approx ${show(decimal(Math.tan(rad(angle))), 3)} = \\tan ${angle}^{\\circ}$。✓`,
      ),
    });
  },
};

const conicalPeriod: KnowledgePointDef = {
  id: "period-of-a-conical-pendulum",
  title: t("The period of a conical pendulum", "圆锥摆的周期"),
  explanation: t(
    `With $r = L\\sin\\theta$ and $v = \\sqrt{gr\\tan\\theta}$, the time for one turn is

$$T = \\frac{2\\pi r}{v} = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}.$$

$L\\cos\\theta$ is the height of the cone, from the point of suspension down to the plane of the circle, so the period depends only on that height. A string of $1\\ \\mathrm{m}$ at $60^{\\circ}$ has a cone $0.5\\ \\mathrm{m}$ high and $T = 2\\pi\\sqrt{\\frac{0.5}{9.8}} \\approx 1.42\\ \\mathrm{s}$.

> **Watch out.** It is $\\cos\\theta$ inside the root, not $\\sin\\theta$: the wider the cone, the shorter the period.`,
    `由 $r = L\\sin\\theta$ 和 $v = \\sqrt{gr\\tan\\theta}$，转一圈的时间为

$$T = \\frac{2\\pi r}{v} = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}.$$

$L\\cos\\theta$ 是圆锥的高，即从悬点到圆周所在平面的距离，所以周期只取决于这个高度。线长 $1\\ \\mathrm{m}$、偏角 $60^{\\circ}$ 时，圆锥高 $0.5\\ \\mathrm{m}$，$T = 2\\pi\\sqrt{\\frac{0.5}{9.8}} \\approx 1.42\\ \\mathrm{s}$。

> **注意。** 根号内是 $\\cos\\theta$，不是 $\\sin\\theta$：圆锥张得越开，周期越短。`,
  ),
  generate(rng) {
    const angle = rng.cycle([30, 37, 45, 53, 60, 20, 40]);
    const L = Q.parse(rng.pick(["0.4", "0.5", "0.8", "1", "1.2", "1.5", "2"]));
    const h = L.toNumber() * Math.cos(rad(angle));
    const T = decimal(2 * Math.PI * Math.sqrt(h / g.toNumber()));
    return quantityProblem({
      prompt: t(
        `A conical pendulum has a string of length $${qty(L, "m")}$ making $${angle}^{\\circ}$ with the vertical. Taking $g = ${qty(g, "m/s^2")}$, how long does the bob take to go round once?`,
        `圆锥摆的细线长 $${qty(L, "m")}$，与竖直方向成 $${angle}^{\\circ}$。取 $g = ${qty(g, "m/s^2")}$，小球转一圈需要多长时间？`,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        {
          value: decimal(2 * Math.PI * Math.sqrt(L.toNumber() / g.toNumber())),
          why: t(
            "Use the height of the cone, $L\\cos\\theta$, not the length of the string.",
            "要用圆锥的高 $L\\cos\\theta$，而不是线长。",
          ),
        },
        {
          value: decimal(2 * Math.PI * Math.sqrt((L.toNumber() * Math.sin(rad(angle))) / g.toNumber())),
          why: t(
            "It is $L\\cos\\theta$, the height of the cone, not $L\\sin\\theta$, the radius of the circle.",
            "应是圆锥的高 $L\\cos\\theta$，而不是圆周半径 $L\\sin\\theta$。",
          ),
        },
        {
          value: decimal(Math.sqrt(h / g.toNumber())),
          why: t("Multiply by $2\\pi$: one turn is $2\\pi r$ long.", "要乘以 $2\\pi$：一圈的路程是 $2\\pi r$。"),
        },
      ],
      solution: t(
        `The height of the cone is $L\\cos\\theta = ${show(L)} \\times \\cos ${angle}^{\\circ} \\approx ${qty(decimal(h), "m")}$. One turn of length $2\\pi r$ at $v = \\sqrt{gr\\tan\\theta}$ takes

$$T = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}} = 2\\pi\\sqrt{\\frac{${show(decimal(h))}}{${show(g)}}} ${approx(T)} ${qty(T, "s")}.$$

**Check.** A simple pendulum of length $${show(decimal(h))}\\ \\mathrm{m}$ has about the same period: the conical pendulum's period is that of its height. It is shorter than $2\\pi\\sqrt{\\frac{L}{g}}$, as the cone is lower than the string is long. ✓`,
        `圆锥的高 $L\\cos\\theta = ${show(L)} \\times \\cos ${angle}^{\\circ} \\approx ${qty(decimal(h), "m")}$。以 $v = \\sqrt{gr\\tan\\theta}$ 走过一圈 $2\\pi r$ 用时

$$T = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}} = 2\\pi\\sqrt{\\frac{${show(decimal(h))}}{${show(g)}}} ${approx(T)} ${qty(T, "s")}.$$

**检验。** 周期只取决于圆锥的高；圆锥的高小于线长，所以周期比 $2\\pi\\sqrt{\\frac{L}{g}}$ 短，符合结果。✓`,
      ),
    });
  },
};

/** conicalPendulum teaches the tension, speed and period of a bob moving in a horizontal circle on a string. */
export const conicalPendulum: TopicDef = {
  id: "conical-pendulum",
  title: t("The Conical Pendulum", "圆锥摆"),
  summary: t(
    "Find the tension, speed and period of a bob on a string moving in a horizontal circle.",
    "求在水平面内做圆周运动的圆锥摆的拉力、速度和周期。",
  ),
  strand: "mechanics",
  prerequisites: ["centripetal-force", "equilibrium-of-forces"],
  encompasses: [{ topic: "centripetal-force", weight: 0.3 }],
  intro: t(
    `Swing a ball on a string round in a horizontal circle and the string does not stay horizontal: it slopes down, sweeping out a cone. The tension then does two jobs at once. Its vertical part holds up the weight; its horizontal part, towards the centre, is the centripetal force.

The same picture fits a chair-swing ride at a fair, whose seats fly out as it speeds up, and a car on a banked bend. Resolving the tension vertically and horizontally gives $T\\cos\\theta = mg$ and $T\\sin\\theta = \\frac{mv^{2}}{r}$, and from these the tension, the speed and the period.

In this lesson we find the tension, speed and period of conical pendulums.`,
    `用细线系着小球在水平面内甩动，细线并不保持水平，而是斜向下，扫出一个圆锥面。这时拉力同时起两个作用：竖直分量平衡重力，指向圆心的水平分量提供向心力。

游乐场里转得越快、座椅飞得越开的旋转秋千，以及倾斜弯道上的汽车，都可以用同样的图景分析。把拉力沿竖直和水平方向分解，得到 $T\\cos\\theta = mg$ 和 $T\\sin\\theta = \\frac{mv^{2}}{r}$，由此求出拉力、速度和周期。

这节课求圆锥摆的拉力、速度和周期。`,
  ),
  knowledgePoints: [conicalTension, conicalSpeed, conicalPeriod],
};

const earthRkm = Q.of(6370);

const fieldAtHeight: KnowledgePointDef = {
  id: "field-strength-at-a-height",
  title: t("Gravity above the surface", "离地面一定高度处的重力加速度"),
  explanation: t(
    `Since $g = \\frac{GM}{r^{2}}$, the gravitational field strength falls with the square of the distance from the centre. At a height $h$ above a planet of radius $R$, where it is $g_0$ on the surface,

$$g_h = g_0\\left(\\frac{R}{R + h}\\right)^{2}.$$

At the height of the International Space Station, $400\\ \\mathrm{km}$ above the Earth's $6370\\ \\mathrm{km}$ radius, $g_h = 9.8 \\times \\left(\\frac{6370}{6770}\\right)^{2} \\approx 8.68\\ \\mathrm{m/s^2}$: astronauts there are weightless not because gravity is gone, but because they are falling with their station.

> **Watch out.** Use the distance from the centre, $R + h$, not the height alone, and square the ratio.`,
    `由 $g = \\frac{GM}{r^{2}}$，重力加速度与到天体中心距离的平方成反比。天体半径为 $R$、表面重力加速度为 $g_0$ 时，离地面高 $h$ 处

$$g_h = g_0\\left(\\frac{R}{R + h}\\right)^{2}.$$

国际空间站离地面 $400\\ \\mathrm{km}$，地球半径 $6370\\ \\mathrm{km}$，那里 $g_h = 9.8 \\times \\left(\\frac{6370}{6770}\\right)^{2} \\approx 8.68\\ \\mathrm{m/s^2}$：航天员处于失重状态，并不是因为没有了引力，而是因为他们随空间站一起在"下落"。

> **注意。** 要用到中心的距离 $R + h$，而不只是高度，并且比值要平方。`,
  ),
  generate(rng) {
    const h = Q.of(rng.cycle([400, 1000, 3000, 6370, 2000, 12740, 500, 20000, 800, 35800]));
    const r = earthRkm.add(h);
    const gh = g.mul(earthRkm.div(r).pow(2));
    return quantityProblem({
      prompt: t(
        `The acceleration of free fall on the Earth's surface is $${qty(g, "m/s^2")}$ and the Earth's radius is $${qty(earthRkm, "km")}$. What is the gravitational field strength $${qty(h, "km")}$ above the surface?`,
        `地球表面的重力加速度为 $${qty(g, "m/s^2")}$，地球半径为 $${qty(earthRkm, "km")}$。离地面 $${qty(h, "km")}$ 高处的重力加速度是多少？`,
      ),
      answer: gh,
      unit: "m/s^2",
      mistakes: [
        {
          value: g.mul(earthRkm.div(r)),
          why: t("Square the ratio: gravity falls with the square of the distance.", "比值要平方：引力与距离的平方成反比。"),
        },
        {
          value: g.mul(earthRkm.div(h).pow(2)),
          why: t("Measure from the Earth's centre: the distance is $R + h$.", "要从地心量起：距离是 $R + h$。"),
        },
        {
          value: g,
          why: t(
            "Gravity weakens with height: at $${show(h)}\\ \\mathrm{km}$ the distance from the centre has grown.",
            "重力加速度随高度减小：在这个高度，到地心的距离变大了。",
          ),
        },
      ],
      solution: t(
        `The distance from the Earth's centre is $R + h = ${show(earthRkm)} + ${show(h)} = ${qty(r, "km")}$. Gravity falls with the square of that distance:

$$g_h = g_0\\left(\\frac{R}{R + h}\\right)^{2} = ${show(g)} \\times \\left(\\frac{${show(earthRkm)}}{${show(r)}}\\right)^{2} ${approx(gh)} ${qty(gh, "m/s^2")}.$$

**Check.** $g_h \\times (${show(r)})^{2} \\approx g_0 \\times (${show(earthRkm)})^{2}$: the product $gr^{2} = GM$ is the same at every height. ✓`,
        `到地心的距离为 $R + h = ${show(earthRkm)} + ${show(h)} = ${qty(r, "km")}$。重力加速度与这一距离的平方成反比：

$$g_h = g_0\\left(\\frac{R}{R + h}\\right)^{2} = ${show(g)} \\times \\left(\\frac{${show(earthRkm)}}{${show(r)}}\\right)^{2} ${approx(gh)} ${qty(gh, "m/s^2")}.$$

**检验。** $g_h \\times (${show(r)})^{2} \\approx g_0 \\times (${show(earthRkm)})^{2}$：在任何高度，$gr^{2} = GM$ 都相同。✓`,
      ),
    });
  },
};

const heightForField: KnowledgePointDef = {
  id: "height-for-a-field-strength",
  title: t("The height where gravity has a given value", "重力加速度为某值处的高度"),
  explanation: t(
    `Turned round, $g_h = g_0\\left(\\frac{R}{R + h}\\right)^{2}$ gives the height at which gravity has fallen to a given value:

$$\\frac{R + h}{R} = \\sqrt{\\frac{g_0}{g_h}}, \\qquad h = R\\left(\\sqrt{\\frac{g_0}{g_h}} - 1\\right).$$

Gravity is a quarter of its surface value where $\\sqrt{4} = 2$: at twice the radius from the centre, a height of one Earth radius, $6370\\ \\mathrm{km}$.

> **Watch out.** Take the square root of the ratio of field strengths, and subtract the radius at the end: the answer is the height above the surface.`,
    `把 $g_h = g_0\\left(\\frac{R}{R + h}\\right)^{2}$ 反过来，可以求重力加速度减小到某一数值处的高度：

$$\\frac{R + h}{R} = \\sqrt{\\frac{g_0}{g_h}}, \\qquad h = R\\left(\\sqrt{\\frac{g_0}{g_h}} - 1\\right).$$

重力加速度变为地面的四分之一时，$\\sqrt{4} = 2$：到地心的距离是半径的两倍，即离地面一个地球半径，$6370\\ \\mathrm{km}$。

> **注意。** 要对重力加速度之比开平方，最后减去半径：所求的是离地面的高度。`,
  ),
  generate(rng) {
    const k = rng.cycle(["2", "3", "1.5", "4", "1.2", "2.5", "1.1", "5", "1.25", "10"]);
    const ratio = Q.parse(k);
    const gh = g.div(ratio.pow(2));
    const h = earthRkm.mul(ratio.sub(Q.of(1)));
    return quantityProblem({
      prompt: t(
        `The acceleration of free fall on the Earth's surface is $${qty(g, "m/s^2")}$ and the Earth's radius is $${qty(earthRkm, "km")}$. At what height above the surface is the gravitational field strength $${qty(gh, "m/s^2")}$?`,
        `地球表面的重力加速度为 $${qty(g, "m/s^2")}$，地球半径为 $${qty(earthRkm, "km")}$。离地面多高处的重力加速度为 $${qty(gh, "m/s^2")}$？`,
      ),
      answer: h,
      unit: "km",
      mistakes: [
        {
          value: earthRkm.mul(ratio),
          why: t(
            "This is the distance from the centre. Subtract the Earth's radius for the height.",
            "这是到地心的距离。减去地球半径才是高度。",
          ),
        },
        {
          value: earthRkm.mul(ratio.pow(2).sub(Q.of(1))),
          why: t(
            "Take the square root of $\\frac{g_0}{g_h}$: gravity falls with the square of the distance.",
            "要对 $\\frac{g_0}{g_h}$ 开平方：引力与距离的平方成反比。",
          ),
        },
      ],
      solution: t(
        `The field strength has fallen by a factor $\\frac{g_0}{g_h} = \\frac{${show(g)}}{${show(gh)}} ${approx(ratio.pow(2))} ${show(ratio.pow(2))}$, so the distance from the centre has grown by $\\sqrt{${show(ratio.pow(2))}} = ${show(ratio)}$:

$$R + h = ${show(ratio)} \\times ${show(earthRkm)} = ${qty(earthRkm.mul(ratio), "km")}, \\qquad h = ${show(earthRkm.mul(ratio))} - ${show(earthRkm)} = ${qty(h, "km")}.$$

**Check.** $${show(g)} \\times \\left(\\frac{${show(earthRkm)}}{${show(earthRkm.mul(ratio))}}\\right)^{2} ${approx(gh)} ${show(gh)}\\ \\mathrm{m/s^2}$. ✓`,
        `重力加速度变为原来的 $\\frac{g_h}{g_0}$，$\\frac{g_0}{g_h} = \\frac{${show(g)}}{${show(gh)}} ${approx(ratio.pow(2))} ${show(ratio.pow(2))}$，所以到地心的距离变为 $\\sqrt{${show(ratio.pow(2))}} = ${show(ratio)}$ 倍：

$$R + h = ${show(ratio)} \\times ${show(earthRkm)} = ${qty(earthRkm.mul(ratio), "km")}, \\qquad h = ${show(earthRkm.mul(ratio))} - ${show(earthRkm)} = ${qty(h, "km")}.$$

**检验。** $${show(g)} \\times \\left(\\frac{${show(earthRkm)}}{${show(earthRkm.mul(ratio))}}\\right)^{2} ${approx(gh)} ${show(gh)}\\ \\mathrm{m/s^2}$。✓`,
      ),
    });
  },
};

const weightAtHeight: KnowledgePointDef = {
  id: "weight-at-a-height",
  title: t("Weight at a height", "高空中的重力"),
  explanation: t(
    `The weight of a body is $mg$, with $g$ the field strength where the body is. Above the surface,

$$W_h = mg_0\\left(\\frac{R}{R + h}\\right)^{2},$$

while its mass stays the same. A satellite of $500\\ \\mathrm{kg}$ at a height of one Earth radius weighs $\\frac{500 \\times 9.8}{4} = 1225\\ \\mathrm{N}$, a quarter of its weight on the ground.

> **Watch out.** The mass does not change with height; only the weight does. Compare distances from the centre, not heights.`,
    `物体所受的重力是 $mg$，$g$ 是物体所在处的重力加速度。在离地面高 $h$ 处，

$$W_h = mg_0\\left(\\frac{R}{R + h}\\right)^{2},$$

而物体的质量不变。质量为 $500\\ \\mathrm{kg}$ 的卫星，在离地面一个地球半径的高度，所受重力为 $\\frac{500 \\times 9.8}{4} = 1225\\ \\mathrm{N}$，是在地面上的四分之一。

> **注意。** 质量不随高度改变，改变的只是重力。比较的是到地心的距离，而不是高度。`,
  ),
  generate(rng) {
    const m = Q.of(rng.cycle([200, 500, 800, 1000, 1500, 2500]));
    const frac = rng.pick([
      { h: "R", k: 2, en: "a height equal to the Earth's radius", zh: "等于地球半径的高度" },
      { h: "2R", k: 3, en: "a height of twice the Earth's radius", zh: "地球半径两倍的高度" },
      { h: "3R", k: 4, en: "a height of three times the Earth's radius", zh: "地球半径三倍的高度" },
      { h: "R/2", k: 1.5, en: "a height of half the Earth's radius", zh: "地球半径一半的高度" },
    ]);
    const k = Q.parse(String(frac.k));
    const surface = m.mul(g);
    const W = surface.div(k.pow(2));
    return quantityProblem({
      prompt: t(
        `A satellite of mass $${qty(m, "kg")}$ is carried to ${frac.en}, $h = ${frac.h}$. Taking $g = ${qty(g, "m/s^2")}$ at the surface, what is the gravitational force of the Earth on it there?`,
        `质量为 $${qty(m, "kg")}$ 的卫星被送到${frac.zh}，$h = ${frac.h}$。地面处取 $g = ${qty(g, "m/s^2")}$，卫星在那里受到地球的引力是多少？`,
      ),
      answer: W,
      unit: "N",
      mistakes: [
        {
          value: surface.div(k),
          why: t("Gravity falls with the square of the distance from the centre.", "引力与到地心距离的平方成反比。"),
        },
        {
          value: surface,
          why: t("This is its weight on the ground. Higher up, gravity is weaker.", "这是它在地面上的重力。高空中引力更弱。"),
        },
        { value: m.div(k.pow(2)), why: t("Multiply by $g$: weight is $mg$, not the mass.", "要乘以 $g$：重力是 $mg$，不是质量。") },
      ],
      solution: t(
        `On the ground the satellite weighs $mg_0 = ${show(m)} \\times ${show(g)} = ${qty(surface, "N")}$. At $h = ${frac.h}$ it is $R + h = ${show(k)}R$ from the centre, so

$$W_h = \\frac{mg_0}{${show(k)}^{2}} = \\frac{${show(surface)}}{${show(k.pow(2))}} ${approx(W)} ${qty(W, "N")}.$$

**Check.** $${show(W)} \\times ${show(k.pow(2))} ${approx(W.mul(k.pow(2)))} ${show(surface)}\\ \\mathrm{N}$, the weight on the ground; the mass is still $${show(m)}\\ \\mathrm{kg}$. ✓`,
        `卫星在地面上的重力为 $mg_0 = ${show(m)} \\times ${show(g)} = ${qty(surface, "N")}$。在 $h = ${frac.h}$ 处，它到地心的距离为 $R + h = ${show(k)}R$，所以

$$W_h = \\frac{mg_0}{${show(k)}^{2}} = \\frac{${show(surface)}}{${show(k.pow(2))}} ${approx(W)} ${qty(W, "N")}.$$

**检验。** $${show(W)} \\times ${show(k.pow(2))} ${approx(W.mul(k.pow(2)))} ${show(surface)}\\ \\mathrm{N}$，正是地面上的重力；质量仍是 $${show(m)}\\ \\mathrm{kg}$。✓`,
      ),
    });
  },
};

/** gravityAtAHeight teaches how the gravitational field strength and weight fall with height above a planet. */
export const gravityAtAHeight: TopicDef = {
  id: "gravity-at-a-height",
  title: t("Gravity at a Height", "高空中的重力加速度"),
  summary: t(
    "Find the gravitational field strength and the weight of a body at a height above the Earth, and the height where gravity has a given value.",
    "求离地面一定高度处的重力加速度和物体所受的重力，以及重力加速度为某值处的高度。",
  ),
  strand: "mechanics",
  prerequisites: ["universal-gravitation"],
  encompasses: [{ topic: "universal-gravitation", weight: 0.3 }],
  intro: t(
    `The value $g = 9.8\\ \\mathrm{m/s^2}$ holds near the ground. Climb a mountain and it hardly changes, for even Everest adds less than $9\\ \\mathrm{km}$ to the Earth's $6370\\ \\mathrm{km}$ radius. But satellites fly hundreds or thousands of kilometres up, and there the difference counts.

By the law of gravitation, $g = \\frac{GM}{r^{2}}$ falls with the square of the distance from the Earth's centre, so comparing with the surface needs no constants at all: $g_h = g_0\\left(\\frac{R}{R + h}\\right)^{2}$.

In this lesson we find the field strength and weights at heights above the Earth, and the height at which gravity has a given value.`,
    `$g = 9.8\\ \\mathrm{m/s^2}$ 是地面附近的数值。登上高山，它几乎不变，因为即使珠穆朗玛峰的高度也不到地球半径 $6370\\ \\mathrm{km}$ 的零头 $9\\ \\mathrm{km}$。可是卫星飞在几百甚至几千千米的高空，那里的差别就不能忽略了。

由万有引力定律，$g = \\frac{GM}{r^{2}}$ 与到地心距离的平方成反比，所以与地面比较时，根本不需要任何常量：$g_h = g_0\\left(\\frac{R}{R + h}\\right)^{2}$。

这节课求离地面一定高度处的重力加速度和重力，以及重力加速度为某值处的高度。`,
  ),
  knowledgePoints: [fieldAtHeight, heightForField, weightAtHeight],
};

/** moons are bodies orbiting a central body, with the orbit's radius and the period in days. */
const moons = [
  { en: "The Moon orbits the Earth", zh: "月球绕地球运行", centre: t("the Earth", "地球"), r: ["3.84", 8], T: "27.3" },
  { en: "The Earth orbits the Sun", zh: "地球绕太阳运行", centre: t("the Sun", "太阳"), r: ["1.50", 11], T: "365" },
  { en: "Io orbits Jupiter", zh: "木卫一绕木星运行", centre: t("Jupiter", "木星"), r: ["4.22", 8], T: "1.77" },
  { en: "Europa orbits Jupiter", zh: "木卫二绕木星运行", centre: t("Jupiter", "木星"), r: ["6.71", 8], T: "3.55" },
  { en: "Ganymede orbits Jupiter", zh: "木卫三绕木星运行", centre: t("Jupiter", "木星"), r: ["1.07", 9], T: "7.15" },
  { en: "Titan orbits Saturn", zh: "土卫六绕土星运行", centre: t("Saturn", "土星"), r: ["1.22", 9], T: "15.9" },
  { en: "Phobos orbits Mars", zh: "火卫一绕火星运行", centre: t("Mars", "火星"), r: ["9.38", 6], T: "0.319" },
  { en: "Triton orbits Neptune", zh: "海卫一绕海王星运行", centre: t("Neptune", "海王星"), r: ["3.55", 8], T: "5.88" },
  { en: "Titania orbits Uranus", zh: "天卫三绕天王星运行", centre: t("Uranus", "天王星"), r: ["4.36", 8], T: "8.71" },
  { en: "Charon orbits Pluto", zh: "冥卫一绕冥王星运行", centre: t("Pluto", "冥王星"), r: ["1.96", 7], T: "6.39" },
  { en: "Venus orbits the Sun", zh: "金星绕太阳运行", centre: t("the Sun", "太阳"), r: ["1.08", 11], T: "225" },
] as const;

const day = Q.of(86400);

const massFromOrbit: KnowledgePointDef = {
  id: "mass-from-an-orbit",
  title: t("The mass of a planet from an orbit around it", "由环绕天体的轨道求中心天体的质量"),
  explanation: t(
    `The orbit of a moon or satellite weighs the body it goes round. Gravity provides the centripetal force, and with $v = \\frac{2\\pi r}{T}$,

$$\\frac{GMm}{r^{2}} = m\\frac{4\\pi^{2}}{T^{2}}r \\quad\\Rightarrow\\quad M = \\frac{4\\pi^{2}r^{3}}{GT^{2}}.$$

The mass of the orbiting body cancels: only the radius and period of its orbit are needed. The Moon, $3.84 \\times 10^{8}\\ \\mathrm{m}$ away with a period of $27.3$ days, gives the Earth's mass as about $6.0 \\times 10^{24}\\ \\mathrm{kg}$.

> **Watch out.** Give the period in seconds, the radius in metres, and cube the radius: a day is $86\\,400\\ \\mathrm{s}$. The result is the mass of the body at the centre, not of the moon.`,
    `卫星的轨道可以用来"称"中心天体的质量。万有引力提供向心力，利用 $v = \\frac{2\\pi r}{T}$，

$$\\frac{GMm}{r^{2}} = m\\frac{4\\pi^{2}}{T^{2}}r \\quad\\Rightarrow\\quad M = \\frac{4\\pi^{2}r^{3}}{GT^{2}}.$$

环绕天体的质量约去了：只需要轨道半径和周期。月球离地球 $3.84 \\times 10^{8}\\ \\mathrm{m}$，周期 $27.3$ 天，由此求得地球质量约为 $6.0 \\times 10^{24}\\ \\mathrm{kg}$。

> **注意。** 周期要化成秒、半径用米，半径要取立方：一天是 $86\\,400\\ \\mathrm{s}$。求出的是中心天体的质量，不是卫星的质量。`,
  ),
  generate(rng) {
    const b = rng.cycle(moons);
    const r = sci(b.r[0], b.r[1]);
    const days = Q.parse(b.T);
    const T = days.mul(day);
    const fourPi2 = decimal(4 * Math.PI * Math.PI);
    const M = fourPi2.mul(r.pow(3)).div(G.mul(T.pow(2)));
    return quantityProblem({
      prompt: t(
        `${b.en} in a nearly circular orbit of radius $${qty(r, "m", 3)}$, with a period of $${show(days)}$ days. Taking $${Gtex}$, what is the mass of ${b.centre.en}?`,
        `${b.zh}，轨道近似为圆，半径为 $${qty(r, "m", 3)}$，周期为 $${show(days)}$ 天。取 $${Gtex}$，${b.centre["zh-CN"]}的质量是多少？`,
      ),
      answer: M,
      unit: "kg",
      tolerance: "0.02",
      mistakes: [
        {
          value: fourPi2.mul(r.pow(3)).div(G.mul(days.pow(2))),
          why: t("Give the period in seconds: one day is $86\\,400\\ \\mathrm{s}$.", "周期要化成秒：一天是 $86\\,400\\ \\mathrm{s}$。"),
        },
        {
          value: fourPi2.mul(r.pow(2)).div(G.mul(T.pow(2))),
          why: t("Cube the radius: $M = \\frac{4\\pi^{2}r^{3}}{GT^{2}}$.", "半径要取立方：$M = \\frac{4\\pi^{2}r^{3}}{GT^{2}}$。"),
        },
        {
          value: r.pow(3).div(G.mul(T.pow(2))),
          why: t(
            "Multiply by $4\\pi^{2}$, which comes from $v = \\frac{2\\pi r}{T}$.",
            "要乘以 $4\\pi^{2}$，它来自 $v = \\frac{2\\pi r}{T}$。",
          ),
        },
      ],
      solution: t(
        `The period is $T = ${show(days)} \\times 86\\,400 ${approx(T)} ${qty(T, "s", 3)}$. Gravity provides the centripetal force, $\\frac{GMm}{r^{2}} = m\\frac{4\\pi^{2}}{T^{2}}r$, so

$$M = \\frac{4\\pi^{2}r^{3}}{GT^{2}} = \\frac{4\\pi^{2} \\times (${show(r, 3)})^{3}}{6.67 \\times 10^{-11} \\times (${show(T, 3)})^{2}} \\approx ${qty(M, "kg", 3)}.$$

**Check.** With this mass, $2\\pi\\sqrt{\\frac{r^{3}}{GM}}$ gives back a period of $${show(T, 3)}\\ \\mathrm{s}$, $${show(days)}$ days. ✓`,
        `周期 $T = ${show(days)} \\times 86\\,400 ${approx(T)} ${qty(T, "s", 3)}$。万有引力提供向心力，$\\frac{GMm}{r^{2}} = m\\frac{4\\pi^{2}}{T^{2}}r$，所以

$$M = \\frac{4\\pi^{2}r^{3}}{GT^{2}} = \\frac{4\\pi^{2} \\times (${show(r, 3)})^{3}}{6.67 \\times 10^{-11} \\times (${show(T, 3)})^{2}} \\approx ${qty(M, "kg", 3)}.$$

**检验。** 用这个质量计算 $2\\pi\\sqrt{\\frac{r^{3}}{GM}}$，又得到周期 $${show(T, 3)}\\ \\mathrm{s}$，即 $${show(days)}$ 天。✓`,
      ),
    });
  },
};

/** surfaces are bodies with the acceleration of free fall at their surface and their radius. */
const surfaces = [
  { en: "the Earth", zh: "地球", g: "9.8", r: ["6.37", 6] },
  { en: "the Moon", zh: "月球", g: "1.62", r: ["1.74", 6] },
  { en: "Mars", zh: "火星", g: "3.71", r: ["3.39", 6] },
  { en: "Venus", zh: "金星", g: "8.87", r: ["6.05", 6] },
  { en: "Mercury", zh: "水星", g: "3.70", r: ["2.44", 6] },
  { en: "Jupiter", zh: "木星", g: "24.8", r: ["6.99", 7] },
  { en: "Saturn", zh: "土星", g: "10.4", r: ["5.82", 7] },
  { en: "Uranus", zh: "天王星", g: "8.87", r: ["2.54", 7] },
  { en: "Neptune", zh: "海王星", g: "11.2", r: ["2.46", 7] },
  { en: "Pluto", zh: "冥王星", g: "0.62", r: ["1.19", 6] },
] as const;

const massFromSurface: KnowledgePointDef = {
  id: "mass-from-surface-gravity",
  title: t("The mass of a planet from its surface gravity", "由表面重力加速度求天体质量"),
  explanation: t(
    `On the surface of a planet of radius $R$, the weight of a body is its gravitational attraction: $mg = \\frac{GMm}{R^{2}}$. So measuring $g$ there, by timing a fall or a pendulum, gives the planet's mass:

$$M = \\frac{gR^{2}}{G}.$$

For the Earth, $\\frac{9.8 \\times (6.37 \\times 10^{6})^{2}}{6.67 \\times 10^{-11}} \\approx 5.96 \\times 10^{24}\\ \\mathrm{kg}$. This is how Cavendish, measuring $G$ in 1798, was said to have "weighed the Earth".

> **Watch out.** Square the radius, in metres, and divide by $G$: a planet's mass comes out in the tens of powers of ten.`,
    `在半径为 $R$ 的天体表面，物体所受的重力就是天体对它的引力：$mg = \\frac{GMm}{R^{2}}$。所以测出那里的 $g$（例如测落体或单摆的时间），就能求出天体的质量：

$$M = \\frac{gR^{2}}{G}.$$

地球的质量为 $\\frac{9.8 \\times (6.37 \\times 10^{6})^{2}}{6.67 \\times 10^{-11}} \\approx 5.96 \\times 10^{24}\\ \\mathrm{kg}$。卡文迪什在 1798 年测出了 $G$，因此被称为"称出了地球质量"的人。

> **注意。** 半径要用米作单位并取平方，再除以 $G$：天体的质量是十的几十次方的数量级。`,
  ),
  generate(rng) {
    const p = rng.cycle(surfaces);
    const gs = Q.parse(p.g);
    const R = sci(p.r[0], p.r[1]);
    const M = gs.mul(R.pow(2)).div(G);
    return quantityProblem({
      prompt: t(
        `The acceleration of free fall at the surface of ${p.en} is $${qty(gs, "m/s^2")}$, and its radius is $${qty(R, "m", 3)}$. Taking $${Gtex}$, what is the mass of ${p.en}?`,
        `${p.zh}表面的重力加速度为 $${qty(gs, "m/s^2")}$，半径为 $${qty(R, "m", 3)}$。取 $${Gtex}$，${p.zh}的质量是多少？`,
      ),
      answer: M,
      unit: "kg",
      mistakes: [
        { value: gs.mul(R).div(G), why: t("Square the radius: $M = \\frac{gR^{2}}{G}$.", "半径要平方：$M = \\frac{gR^{2}}{G}$。") },
        {
          value: gs.mul(R.pow(2)).mul(G),
          why: t(
            "Divide by $G$: from $mg = \\frac{GMm}{R^{2}}$, $M = \\frac{gR^{2}}{G}$.",
            "要除以 $G$：由 $mg = \\frac{GMm}{R^{2}}$，$M = \\frac{gR^{2}}{G}$。",
          ),
        },
        {
          value: gs.mul(R.div(Q.of(1000)).pow(2)).div(G),
          why: t("Use the radius in metres, not kilometres.", "半径要用米作单位，而不是千米。"),
        },
      ],
      solution: t(
        `At the surface the weight of a mass $m$ is its gravitational attraction, $mg = \\frac{GMm}{R^{2}}$, so

$$M = \\frac{gR^{2}}{G} = \\frac{${show(gs)} \\times (${show(R, 3)})^{2}}{6.67 \\times 10^{-11}} \\approx ${qty(M, "kg", 3)}.$$

**Check.** $\\frac{GM}{R^{2}} = \\frac{6.67 \\times 10^{-11} \\times ${show(M, 3)}}{(${show(R, 3)})^{2}} \\approx ${show(gs)}\\ \\mathrm{m/s^2}$, the surface gravity given. ✓`,
        `在天体表面，质量为 $m$ 的物体所受重力就是引力，$mg = \\frac{GMm}{R^{2}}$，所以

$$M = \\frac{gR^{2}}{G} = \\frac{${show(gs)} \\times (${show(R, 3)})^{2}}{6.67 \\times 10^{-11}} \\approx ${qty(M, "kg", 3)}.$$

**检验。** $\\frac{GM}{R^{2}} = \\frac{6.67 \\times 10^{-11} \\times ${show(M, 3)}}{(${show(R, 3)})^{2}} \\approx ${show(gs)}\\ \\mathrm{m/s^2}$，正是给出的表面重力加速度。✓`,
      ),
    });
  },
};

const densityFromLowOrbit: KnowledgePointDef = {
  id: "density-from-a-low-orbit",
  title: t("The density of a planet from a low orbit", "由近地轨道求天体密度"),
  explanation: t(
    `A probe orbiting just above the surface of a planet has $r = R$. Then $M = \\frac{4\\pi^{2}R^{3}}{GT^{2}}$, and dividing by the planet's volume $\\frac{4}{3}\\pi R^{3}$, the radius cancels:

$$\\rho = \\frac{M}{\\frac{4}{3}\\pi R^{3}} = \\frac{3\\pi}{GT^{2}}.$$

The period of a low orbit alone gives the mean density. Close to the Earth $T \\approx 5070\\ \\mathrm{s}$, and $\\rho \\approx \\frac{3\\pi}{6.67 \\times 10^{-11} \\times 5070^{2}} \\approx 5.5 \\times 10^{3}\\ \\mathrm{kg/m^3}$, more than twice the density of rock at the surface: the Earth's core is dense iron.

> **Watch out.** This holds only for an orbit just above the surface, $r = R$. The period must be in seconds.`,
    `贴近天体表面运行的探测器，轨道半径 $r = R$。这时 $M = \\frac{4\\pi^{2}R^{3}}{GT^{2}}$，除以天体的体积 $\\frac{4}{3}\\pi R^{3}$，半径约去了：

$$\\rho = \\frac{M}{\\frac{4}{3}\\pi R^{3}} = \\frac{3\\pi}{GT^{2}}.$$

只需近地轨道的周期，就能求出天体的平均密度。贴近地面运行时 $T \\approx 5070\\ \\mathrm{s}$，$\\rho \\approx \\frac{3\\pi}{6.67 \\times 10^{-11} \\times 5070^{2}} \\approx 5.5 \\times 10^{3}\\ \\mathrm{kg/m^3}$，是地表岩石密度的两倍多：地核是由致密的铁构成的。

> **注意。** 这只适用于贴近表面的轨道，$r = R$。周期必须用秒作单位。`,
  ),
  generate(rng) {
    const T = Q.of(rng.cycle([5070, 6000, 6500, 7000, 8000, 9000, 10000, 12000, 4500, 5500, 15000]));
    const rho = decimal((3 * Math.PI) / (G.toNumber() * T.toNumber() ** 2));
    const what = rng.pick([
      { en: "A probe orbits", zh: "一个探测器" },
      { en: "A spacecraft orbits", zh: "一艘飞船" },
      { en: "A small satellite orbits", zh: "一颗小卫星" },
    ]);
    return quantityProblem({
      prompt: t(
        `${what.en} a planet in a circular orbit just above its surface, with a period of $${qty(T, "s")}$. Taking $${Gtex}$, what is the mean density of the planet?`,
        `${what.zh}贴近某行星表面做匀速圆周运动，周期为 $${qty(T, "s")}$。取 $${Gtex}$，这颗行星的平均密度是多少？`,
      ),
      answer: rho,
      unit: "kg/m^3",
      mistakes: [
        {
          value: decimal(Math.PI / (G.toNumber() * T.toNumber() ** 2)),
          why: t(
            "The volume of a sphere is $\\frac{4}{3}\\pi R^{3}$, which brings a factor $3$: $\\rho = \\frac{3\\pi}{GT^{2}}$.",
            "球的体积是 $\\frac{4}{3}\\pi R^{3}$，带来因数 $3$：$\\rho = \\frac{3\\pi}{GT^{2}}$。",
          ),
        },
        {
          value: decimal((3 * Math.PI) / (G.toNumber() * T.toNumber())),
          why: t("Square the period: $\\rho = \\frac{3\\pi}{GT^{2}}$.", "周期要平方：$\\rho = \\frac{3\\pi}{GT^{2}}$。"),
        },
      ],
      solution: t(
        `For an orbit just above the surface, $r = R$ and $M = \\frac{4\\pi^{2}R^{3}}{GT^{2}}$. Dividing by the volume $\\frac{4}{3}\\pi R^{3}$:

$$\\rho = \\frac{3\\pi}{GT^{2}} = \\frac{3\\pi}{6.67 \\times 10^{-11} \\times ${show(T)}^{2}} \\approx ${qty(rho, "kg/m^3", 3)}.$$

**Check.** Planets made of rock and metal have densities of a few thousand $\\mathrm{kg/m^3}$, and a longer period means a less dense planet, as $\\rho \\propto \\frac{1}{T^{2}}$. ✓`,
        `贴近表面运行时，$r = R$，$M = \\frac{4\\pi^{2}R^{3}}{GT^{2}}$。除以体积 $\\frac{4}{3}\\pi R^{3}$：

$$\\rho = \\frac{3\\pi}{GT^{2}} = \\frac{3\\pi}{6.67 \\times 10^{-11} \\times ${show(T)}^{2}} \\approx ${qty(rho, "kg/m^3", 3)}.$$

**检验。** 由岩石和金属构成的行星，密度为几千 $\\mathrm{kg/m^3}$；周期越长，密度越小，因为 $\\rho \\propto \\frac{1}{T^{2}}$。✓`,
      ),
    });
  },
};

/** massOfAPlanet teaches weighing a planet from an orbit around it or from its surface gravity, and its density. */
export const massOfAPlanet: TopicDef = {
  id: "mass-of-a-planet",
  title: t("Weighing Planets", "计算天体的质量"),
  summary: t(
    "Find the mass of a planet or star from the orbit of a body around it or from its surface gravity, and its density from a low orbit.",
    "由环绕天体的轨道或表面重力加速度求中心天体的质量，并由近地轨道求天体的密度。",
  ),
  strand: "mechanics",
  prerequisites: ["satellite-orbits"],
  encompasses: [{ topic: "satellite-orbits", weight: 0.3 }],
  intro: t(
    `No scale can hold a planet, yet we know the masses of the Sun, the planets and their moons. They are weighed by gravity: a moon's orbit depends on the mass of the body it goes round, and the weight of a body on the surface depends on the planet's mass and radius.

Setting gravity equal to the centripetal force gives $M = \\frac{4\\pi^{2}r^{3}}{GT^{2}}$ from an orbit; setting it equal to the weight gives $M = \\frac{gR^{2}}{G}$ from the surface. Both need $G$, which is why measuring it was called "weighing the Earth".

In this lesson we find the masses of planets and stars, and the density of a planet from a low orbit.`,
    `没有哪台秤能称行星，可我们却知道太阳、行星和卫星的质量。它们是用引力"称"出来的：卫星的轨道取决于中心天体的质量，物体在天体表面所受的重力取决于天体的质量和半径。

令万有引力等于向心力，由轨道得到 $M = \\frac{4\\pi^{2}r^{3}}{GT^{2}}$；令它等于重力，由表面得到 $M = \\frac{gR^{2}}{G}$。两者都需要 $G$，所以测出 $G$ 被称为"称出了地球的质量"。

这节课求行星和恒星的质量，并由近地轨道求行星的密度。`,
  ),
  knowledgePoints: [massFromOrbit, massFromSurface, densityFromLowOrbit],
};

/** OrbitQuantity is a property of a circular orbit and how it changes for a higher orbit. */
const orbitQuantities: readonly { name: Text; up: "increases" | "decreases"; why: Text }[] = [
  {
    name: t("speed", "线速度"),
    up: "decreases",
    why: t("$v = \\sqrt{\\frac{GM}{r}}$ falls as $r$ grows.", "$v = \\sqrt{\\frac{GM}{r}}$ 随 $r$ 增大而减小。"),
  },
  {
    name: t("period", "周期"),
    up: "increases",
    why: t("$T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}$ grows with $r$.", "$T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}$ 随 $r$ 增大而增大。"),
  },
  {
    name: t("angular velocity", "角速度"),
    up: "decreases",
    why: t("$\\omega = \\sqrt{\\frac{GM}{r^{3}}}$ falls as $r$ grows.", "$\\omega = \\sqrt{\\frac{GM}{r^{3}}}$ 随 $r$ 增大而减小。"),
  },
  {
    name: t("centripetal acceleration", "向心加速度"),
    up: "decreases",
    why: t("$a = \\frac{GM}{r^{2}}$ falls as $r$ grows.", "$a = \\frac{GM}{r^{2}}$ 随 $r$ 增大而减小。"),
  },
  {
    name: t("kinetic energy", "动能"),
    up: "decreases",
    why: t("$\\frac{1}{2}mv^{2} = \\frac{GMm}{2r}$ falls as $r$ grows.", "$\\frac{1}{2}mv^{2} = \\frac{GMm}{2r}$ 随 $r$ 增大而减小。"),
  },
];

const higherOrbit: KnowledgePointDef = {
  id: "higher-and-lower-orbits",
  title: t("Higher and lower orbits", "高轨道与低轨道"),
  explanation: t(
    `For every circular orbit round the same body, gravity is the centripetal force, $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r} = m\\omega^{2}r = ma$, so

$$v = \\sqrt{\\frac{GM}{r}}, \\quad \\omega = \\sqrt{\\frac{GM}{r^{3}}}, \\quad T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}, \\quad a = \\frac{GM}{r^{2}}.$$

The higher the orbit, the slower the satellite: its speed, angular velocity and acceleration are all smaller, and only its period is longer. "Higher is slower, except the period."

> **Watch out.** A higher satellite moves more slowly, though it was harder to put there: lifting it took more energy than it lost in speed.`,
    `绕同一中心天体运行的所有圆轨道，都由万有引力提供向心力，$\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r} = m\\omega^{2}r = ma$，所以

$$v = \\sqrt{\\frac{GM}{r}}, \\quad \\omega = \\sqrt{\\frac{GM}{r^{3}}}, \\quad T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}, \\quad a = \\frac{GM}{r^{2}}.$$

轨道越高，卫星运动得越慢：线速度、角速度和向心加速度都越小，只有周期越长。即"高轨低速长周期"。

> **注意。** 高轨道上的卫星运动得更慢，但把它送上去却更难：提升它所需的能量，比它在速度上减少的能量还多。`,
  ),
  generate(rng) {
    const q = rng.cycle(orbitQuantities);
    const higher = rng.cycle([true, false, true]);
    const change = higher ? q.up : q.up === "increases" ? "decreases" : "increases";
    const inc = t("it increases", "变大");
    const dec = t("it decreases", "变小");
    const same = t("it stays the same", "不变");
    const correct = change === "increases" ? inc : dec;
    const other = change === "increases" ? dec : inc;
    return choiceProblem(rng, {
      prompt: higher
        ? t(
            `A satellite moves from one circular orbit round the Earth to a higher one. What happens to its ${q.name.en}?`,
            `一颗卫星从绕地球的一条圆轨道变轨到更高的圆轨道上运行。它的${q.name["zh-CN"]}如何变化？`,
          )
        : t(
            `A satellite moves from one circular orbit round the Earth to a lower one. What happens to its ${q.name.en}?`,
            `一颗卫星从绕地球的一条圆轨道变轨到更低的圆轨道上运行。它的${q.name["zh-CN"]}如何变化？`,
          ),
      correct,
      wrong: [
        { text: other, why: t(`Use the formula for a circular orbit: ${q.why.en}`, `用圆轨道的公式判断：${q.why["zh-CN"]}`) },
        {
          text: same,
          why: t(
            "Every property of a circular orbit except the mass of the satellite depends on its radius.",
            "圆轨道的各个量都与半径有关，只是与卫星的质量无关。",
          ),
        },
      ],
      solution: t(
        `Gravity is the centripetal force on every circular orbit, and ${q.why.en} So in a ${higher ? "higher" : "lower"} orbit the ${q.name.en} **${change}**.

**Check.** Higher orbits are slower in every respect, $v$, $\\omega$ and $a$ smaller, with only the period longer; this fits. ✓`,
        `在每条圆轨道上，都是万有引力提供向心力，${q.why["zh-CN"]}所以在${higher ? "更高" : "更低"}的轨道上，${q.name["zh-CN"]}**${change === "increases" ? "变大" : "变小"}**。

**检验。** 轨道越高，$v$、$\\omega$、$a$ 都越小，只有周期越长，即"高轨低速长周期"，与此相符。✓`,
      ),
    });
  },
};

const speedRatio: KnowledgePointDef = {
  id: "ratio-of-orbital-speeds",
  title: t("Comparing orbital speeds", "比较卫星的运行速度"),
  explanation: t(
    `Since $v = \\sqrt{\\frac{GM}{r}}$ for every orbit round the same body,

$$\\frac{v_2}{v_1} = \\sqrt{\\frac{r_1}{r_2}}.$$

An orbit of four times the radius is half as fast. A satellite skimming the Earth moves at $7.9\\ \\mathrm{km/s}$; at four Earth radii from the centre, it would move at $3.95\\ \\mathrm{km/s}$.

> **Watch out.** The speed falls with the square root of the radius, not in proportion to it, and the radii are measured from the centre.`,
    `绕同一天体运行的所有轨道都有 $v = \\sqrt{\\frac{GM}{r}}$，所以

$$\\frac{v_2}{v_1} = \\sqrt{\\frac{r_1}{r_2}}.$$

轨道半径变为四倍，速度减半。贴近地面运行的卫星速度为 $7.9\\ \\mathrm{km/s}$；在距地心四个地球半径处，速度为 $3.95\\ \\mathrm{km/s}$。

> **注意。** 速度与半径的平方根成反比，而不是与半径成反比；半径从中心量起。`,
  ),
  generate(rng) {
    const k = Q.parse(rng.cycle(["4", "9", "2", "0.25", "16", "3", "1.5", "0.5", "6.6", "25"]));
    const v1 = Q.parse(rng.pick(["7.9", "7.5", "6", "3", "4"]));
    const v2 = decimal(v1.toNumber() / Math.sqrt(k.toNumber()));
    return quantityProblem({
      prompt: t(
        `A satellite moves at $${qty(v1, "km/s")}$ in a circular orbit round a planet. Another satellite of the same planet orbits at $${show(k)}$ times that radius. How fast does it move?`,
        `一颗卫星绕某行星做匀速圆周运动，速度为 $${qty(v1, "km/s")}$。该行星的另一颗卫星的轨道半径是它的 $${show(k)}$ 倍。这颗卫星的速度是多少？`,
      ),
      answer: v2,
      unit: "km/s",
      mistakes: [
        {
          value: v1.div(k),
          why: t(
            "The speed falls with the square root of the radius: $v \\propto \\frac{1}{\\sqrt{r}}$.",
            "速度与半径的平方根成反比：$v \\propto \\frac{1}{\\sqrt{r}}$。",
          ),
        },
        {
          value: decimal(v1.toNumber() * Math.sqrt(k.toNumber())),
          why: t(
            "A higher orbit is slower, not faster: $v = \\sqrt{\\frac{GM}{r}}$.",
            "轨道越高，速度越小，而不是越大：$v = \\sqrt{\\frac{GM}{r}}$。",
          ),
        },
        { value: v1, why: t("The speed depends on the radius of the orbit.", "速度与轨道半径有关。") },
      ],
      solution: t(
        `For orbits round the same planet $v = \\sqrt{\\frac{GM}{r}}$, so $\\frac{v_2}{v_1} = \\sqrt{\\frac{r_1}{r_2}} = \\frac{1}{\\sqrt{${show(k)}}}$:

$$v_2 = \\frac{${show(v1)}}{\\sqrt{${show(k)}}} ${approx(v2)} ${qty(v2, "km/s")}.$$

**Check.** $v^{2}r$ is the same for both, $GM$: $${show(v1)}^{2} \\times 1 = ${show(v1.pow(2))}$ and $${show(v2)}^{2} \\times ${show(k)} \\approx ${show(v2.pow(2).mul(k), 3)}$. ✓`,
        `绕同一行星运行时 $v = \\sqrt{\\frac{GM}{r}}$，所以 $\\frac{v_2}{v_1} = \\sqrt{\\frac{r_1}{r_2}} = \\frac{1}{\\sqrt{${show(k)}}}$：

$$v_2 = \\frac{${show(v1)}}{\\sqrt{${show(k)}}} ${approx(v2)} ${qty(v2, "km/s")}.$$

**检验。** 两者的 $v^{2}r$ 都等于 $GM$：$${show(v1)}^{2} \\times 1 = ${show(v1.pow(2))}$，$${show(v2)}^{2} \\times ${show(k)} \\approx ${show(v2.pow(2).mul(k), 3)}$。✓`,
      ),
    });
  },
};

/** sameOrbitQuantities are properties of two satellites of masses m and k·m on the same orbit. */
const sameOrbitQuantities: readonly { name: Text; scales: boolean }[] = [
  { name: t("speed", "线速度"), scales: false },
  { name: t("period", "周期"), scales: false },
  { name: t("centripetal acceleration", "向心加速度"), scales: false },
  { name: t("gravitational force from the Earth", "受到地球的引力"), scales: true },
  { name: t("kinetic energy", "动能"), scales: true },
  { name: t("angular velocity", "角速度"), scales: false },
  { name: t("momentum", "动量"), scales: true },
];

const sameOrbit: KnowledgePointDef = {
  id: "same-orbit-different-masses",
  title: t("Satellites of different masses on one orbit", "同一轨道上质量不同的卫星"),
  explanation: t(
    `In $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$ the satellite's mass $m$ cancels, so the speed, angular velocity, period and acceleration of an orbit depend only on its radius and the planet: a heavy satellite and a light one on the same orbit keep pace for ever. The quantities that contain $m$ itself, the gravitational force, the kinetic energy and the momentum, are larger for the heavier one, in proportion to its mass.

> **Watch out.** A heavier satellite does not need to go faster: it is pulled harder, but it is harder to turn, by exactly the same factor.`,
    `在 $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$ 中，卫星的质量 $m$ 约去了，所以轨道的线速度、角速度、周期和向心加速度只取决于轨道半径和中心天体：同一轨道上的重卫星和轻卫星永远并驾齐驱。而含有 $m$ 本身的量，即受到的引力、动能和动量，质量大的卫星更大，与质量成正比。

> **注意。** 质量大的卫星并不需要运动得更快：它受到的引力更大，但它也更难改变运动方向，两者的倍数恰好相同。`,
  ),
  generate(rng) {
    const q = rng.cycle(sameOrbitQuantities);
    const k = rng.cycle([2, 3, 4, 5]);
    const same = t("they are equal", "相等");
    const times = t(`the heavier one's is ${k} times as large`, `质量大的是另一颗的 ${k} 倍`);
    const fraction = t(`the heavier one's is $\\frac{1}{${k}}$ as large`, `质量大的是另一颗的 $\\frac{1}{${k}}$`);
    const root = t(`the heavier one's is $\\sqrt{${k}}$ times as large`, `质量大的是另一颗的 $\\sqrt{${k}}$ 倍`);
    const correct = q.scales ? times : same;
    const pool = [same, times, fraction, root].filter((x) => x !== correct);
    return choiceProblem(rng, {
      prompt: t(
        `Two satellites, one of mass $m$ and one of mass $${k}m$, move in the same circular orbit round the Earth. How do their ${q.name.en}s compare?`,
        `质量分别为 $m$ 和 $${k}m$ 的两颗卫星在同一圆轨道上绕地球运行。它们的${q.name["zh-CN"]}有什么关系？`,
      ),
      correct,
      wrong: pool.map((text) => ({
        text,
        why: q.scales
          ? t(
              `The ${q.name.en} contains the satellite's mass $m$ itself, while the speed on the orbit is the same: it scales with the mass.`,
              `${q.name["zh-CN"]}中含有卫星的质量 $m$，而同一轨道上速度相同：它与质量成正比。`,
            )
          : t(
              `The satellite's mass cancels in $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$: the ${q.name.en} depends only on the orbit.`,
              `卫星的质量在 $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$ 中约去了：${q.name["zh-CN"]}只取决于轨道。`,
            ),
      })),
      solution: q.scales
        ? t(
            `On the same orbit both satellites have the same speed, since $m$ cancels in $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$. But the ${q.name.en} contains the mass itself, so **${times.en}**.

**Check.** Doubling or tripling $m$ with $r$ and $v$ fixed multiplies $\\frac{GMm}{r^{2}}$, $\\frac{1}{2}mv^{2}$ and $mv$ by the same factor. ✓`,
            `在同一轨道上，两颗卫星的速度相同，因为 $m$ 在 $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$ 中约去了。但${q.name["zh-CN"]}中含有质量本身，所以**${times["zh-CN"]}**。

**检验。** $r$ 和 $v$ 不变而 $m$ 变为几倍时，$\\frac{GMm}{r^{2}}$、$\\frac{1}{2}mv^{2}$ 和 $mv$ 都变为同样的倍数。✓`,
          )
        : t(
            `The satellite's mass cancels in $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$, so the ${q.name.en} depends only on the radius of the orbit and the Earth's mass: **${same.en}**.

**Check.** The heavier satellite is pulled $${k}$ times as hard, but needs $${k}$ times the force to turn: its acceleration, and so its motion, is the same. ✓`,
            `卫星的质量在 $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$ 中约去了，所以${q.name["zh-CN"]}只取决于轨道半径和地球的质量：**${same["zh-CN"]}**。

**检验。** 质量大的卫星受到的引力是 $${k}$ 倍，转弯所需的力也是 $${k}$ 倍：加速度相同，运动也就相同。✓`,
          ),
    });
  },
};

/** comparingOrbits teaches how the speed, period and other properties of a circular orbit change with its radius. */
export const comparingOrbits: TopicDef = {
  id: "comparing-orbits",
  title: t("Comparing Orbits", "比较卫星的运动"),
  summary: t(
    "Say how the speed, period, angular velocity and acceleration of an orbit change with its radius, compare speeds on two orbits, and compare satellites on one orbit.",
    "判断轨道的线速度、周期、角速度和向心加速度如何随半径变化，比较两条轨道上的速度，以及同一轨道上的不同卫星。",
  ),
  strand: "mechanics",
  prerequisites: ["satellite-orbits"],
  encompasses: [{ topic: "satellite-orbits", weight: 0.3 }],
  intro: t(
    `Hundreds of satellites circle the Earth at different heights: the space station a few hundred kilometres up, navigation satellites at twenty thousand, weather and television satellites at thirty-six thousand. For each, gravity is the centripetal force, so all their orbits obey the same equations.

From $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$ follow simple rules: the higher the orbit, the slower everything but the period, and on any one orbit the satellite's own mass does not matter.

In this lesson we compare satellites on different orbits and on the same orbit.`,
    `数以百计的卫星在不同的高度绕地球运行：空间站在几百千米高处，导航卫星在两万千米高处，气象卫星和通信卫星在三万六千千米高处。对每一颗卫星，都是万有引力提供向心力，所以它们的轨道都遵从同样的方程。

由 $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$ 可以得到简单的规律：轨道越高，除周期以外的各量都越小；在同一轨道上，卫星自身的质量无关紧要。

这节课比较不同轨道上和同一轨道上的卫星。`,
  ),
  knowledgePoints: [higherOrbit, speedRatio, sameOrbit],
};

const firstCosmic: KnowledgePointDef = {
  id: "first-cosmic-velocity",
  title: t("The first cosmic velocity", "第一宇宙速度"),
  explanation: t(
    `The fastest circular orbit round a planet is the lowest, just above its surface, where $r = R$. There gravity, the weight $mg$, is the centripetal force:

$$mg = \\frac{mv^{2}}{R}, \\qquad v_1 = \\sqrt{gR} = \\sqrt{\\frac{GM}{R}}.$$

For the Earth, $v_1 = \\sqrt{9.8 \\times 6.37 \\times 10^{6}} \\approx 7.9\\ \\mathrm{km/s}$, the **first cosmic velocity**: the least speed at which a body launched horizontally goes into orbit, and the greatest speed of any circular orbit.

> **Watch out.** It is the least launch speed for an orbit, but the greatest orbital speed: higher orbits are slower. Use the radius in metres.`,
    `绕天体运行的圆轨道中，速度最大的是最低的、贴近表面的轨道，$r = R$。那里万有引力即重力 $mg$ 提供向心力：

$$mg = \\frac{mv^{2}}{R}, \\qquad v_1 = \\sqrt{gR} = \\sqrt{\\frac{GM}{R}}.$$

对地球，$v_1 = \\sqrt{9.8 \\times 6.37 \\times 10^{6}} \\approx 7.9\\ \\mathrm{km/s}$，这就是**第一宇宙速度**：物体水平发射后进入绕地轨道的最小发射速度，也是圆轨道上的最大运行速度。

> **注意。** 它是最小的发射速度，却是最大的环绕速度：轨道越高，速度越小。半径要用米作单位。`,
  ),
  generate(rng) {
    const p = rng.cycle(surfaces);
    const gs = Q.parse(p.g);
    const R = sci(p.r[0], p.r[1]);
    const v = decimal(Math.sqrt(gs.mul(R).toNumber()));
    return quantityProblem({
      prompt: t(
        `The acceleration of free fall at the surface of ${p.en} is $${qty(gs, "m/s^2")}$ and its radius is $${qty(R, "m", 3)}$. What is the speed of a satellite in a circular orbit just above its surface?`,
        `${p.zh}表面的重力加速度为 $${qty(gs, "m/s^2")}$，半径为 $${qty(R, "m", 3)}$。贴近它表面做匀速圆周运动的卫星，速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: gs.mul(R), why: t("This is $v^{2}$: take its square root.", "这是 $v^{2}$：还要开平方。") },
        {
          value: decimal(Math.sqrt(2 * gs.mul(R).toNumber())),
          why: t(
            "This is the escape speed $\\sqrt{2gR}$. A circular orbit needs $\\sqrt{gR}$.",
            "这是逃逸速度 $\\sqrt{2gR}$。圆轨道只需 $\\sqrt{gR}$。",
          ),
        },
        {
          value: decimal(Math.sqrt(gs.mul(R).div(Q.of(1000)).toNumber())),
          why: t("Use the radius in metres, not kilometres.", "半径要用米作单位，而不是千米。"),
        },
      ],
      solution: t(
        `Just above the surface $r = R$, and the weight $mg$ is the centripetal force:

$$mg = \\frac{mv^{2}}{R} \\quad\\Rightarrow\\quad v = \\sqrt{gR} = \\sqrt{${show(gs)} \\times ${show(R, 3)}} \\approx ${qty(v, "m/s", 3)}.$$

**Check.** $\\frac{v^{2}}{R} \\approx \\frac{${show(v.pow(2), 3)}}{${show(R, 3)}} \\approx ${show(gs)}\\ \\mathrm{m/s^2}$: the centripetal acceleration is the surface gravity. ✓`,
        `贴近表面时 $r = R$，重力 $mg$ 提供向心力：

$$mg = \\frac{mv^{2}}{R} \\quad\\Rightarrow\\quad v = \\sqrt{gR} = \\sqrt{${show(gs)} \\times ${show(R, 3)}} \\approx ${qty(v, "m/s", 3)}.$$

**检验。** $\\frac{v^{2}}{R} \\approx \\frac{${show(v.pow(2), 3)}}{${show(R, 3)}} \\approx ${show(gs)}\\ \\mathrm{m/s^2}$：向心加速度正是表面的重力加速度。✓`,
      ),
    });
  },
};

/** spinners are bodies with the period of one rotation in seconds, mass and radius, for synchronous orbits. */
const spinners = [
  { en: "the Earth", zh: "地球", T: 86164, m: ["5.97", 24], r: ["6.37", 6], word: t("geostationary", "地球静止") },
  { en: "Mars", zh: "火星", T: 88642, m: ["6.42", 23], r: ["3.39", 6], word: t("areostationary", "火星静止") },
  { en: "Jupiter", zh: "木星", T: 35730, m: ["1.90", 27], r: ["6.99", 7], word: t("synchronous", "同步") },
  { en: "Saturn", zh: "土星", T: 38362, m: ["5.68", 26], r: ["5.82", 7], word: t("synchronous", "同步") },
  { en: "Uranus", zh: "天王星", T: 62064, m: ["8.68", 25], r: ["2.54", 7], word: t("synchronous", "同步") },
  { en: "Neptune", zh: "海王星", T: 57996, m: ["1.02", 26], r: ["2.46", 7], word: t("synchronous", "同步") },
  { en: "Pluto", zh: "冥王星", T: 551856, m: ["1.31", 22], r: ["1.19", 6], word: t("synchronous", "同步") },
] as const;

const synchronousOrbit: KnowledgePointDef = {
  id: "height-of-a-synchronous-orbit",
  title: t("The height of a geostationary orbit", "同步卫星的高度"),
  explanation: t(
    `A **geostationary** satellite stays above the same point of the equator: it goes round once in the time the Earth turns once, $T = 86\\,164\\ \\mathrm{s}$, in the same direction. From $T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}$, that fixes the radius of its orbit:

$$r = \\sqrt[3]{\\frac{GMT^{2}}{4\\pi^{2}}} \\approx 4.22 \\times 10^{7}\\ \\mathrm{m},$$

a height of $r - R \\approx 3.58 \\times 10^{7}\\ \\mathrm{m}$, about $36\\,000\\ \\mathrm{km}$, above the equator. Every geostationary satellite is at that one height. Other planets have such orbits too, for their own day.

> **Watch out.** Take the **cube** root, and subtract the planet's radius if the height above the surface is asked.`,
    `**地球静止轨道卫星**（同步卫星）始终位于赤道上同一点的上空：它绕地球一周的时间与地球自转一周的时间相同，$T = 86\\,164\\ \\mathrm{s}$，方向也相同。由 $T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}$，轨道半径就确定了：

$$r = \\sqrt[3]{\\frac{GMT^{2}}{4\\pi^{2}}} \\approx 4.22 \\times 10^{7}\\ \\mathrm{m},$$

离地面的高度为 $r - R \\approx 3.58 \\times 10^{7}\\ \\mathrm{m}$，约 $36\\,000\\ \\mathrm{km}$，位于赤道上空。所有的地球静止轨道卫星都在这一个高度上。其他行星按各自的自转周期，也有这样的轨道。

> **注意。** 要开**立方**根；如果问的是离地面的高度，还要减去天体的半径。`,
  ),
  generate(rng) {
    const s = rng.cycle(spinners);
    const askHeight = rng.cycle([true, false, true]);
    const M = sci(s.m[0], s.m[1]);
    const R = sci(s.r[0], s.r[1]);
    const T = Q.of(s.T);
    const r = decimal(Math.cbrt((G.toNumber() * M.toNumber() * s.T ** 2) / (4 * Math.PI * Math.PI)));
    const h = r.sub(R);
    const answer = askHeight ? h : r;
    return quantityProblem({
      prompt: t(
        `${s.en[0]?.toUpperCase()}${s.en.slice(1)} turns once on its axis every $${qty(T, "s")}$, and has mass $${qty(M, "kg", 3)}$ and radius $${qty(R, "m", 3)}$. A ${s.word.en} satellite goes round it once in the same time, staying above one point of its equator. Taking $${Gtex}$, what is ${askHeight ? "its height above the surface" : "the radius of its orbit"}?`,
        `${s.zh}自转一周的时间为 $${qty(T, "s")}$，质量为 $${qty(M, "kg", 3)}$，半径为 $${qty(R, "m", 3)}$。一颗${s.word["zh-CN"]}卫星绕它运行一周的时间与此相同，始终位于其赤道上同一点的上空。取 $${Gtex}$，这颗卫星${askHeight ? "离地面的高度" : "的轨道半径"}是多少？`,
      ),
      answer,
      unit: "m",
      tolerance: "0.02",
      mistakes: [
        askHeight
          ? {
              value: r,
              why: t(
                "This is the radius of the orbit, from the centre. Subtract the planet's radius for the height.",
                "这是从中心量起的轨道半径。减去天体半径才是高度。",
              ),
            }
          : {
              value: h,
              why: t(
                "This is the height above the surface. The radius of the orbit is measured from the centre.",
                "这是离地面的高度。轨道半径要从中心量起。",
              ),
            },
        {
          value: decimal(Math.sqrt((G.toNumber() * M.toNumber() * s.T ** 2) / (4 * Math.PI * Math.PI))),
          why: t("Take the cube root: $r^{3} = \\frac{GMT^{2}}{4\\pi^{2}}$.", "要开立方根：$r^{3} = \\frac{GMT^{2}}{4\\pi^{2}}$。"),
        },
      ],
      solution: t(
        `The satellite's period equals the planet's day, $T = ${qty(T, "s")}$. From $T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}$,

$$r = \\sqrt[3]{\\frac{GMT^{2}}{4\\pi^{2}}} = \\sqrt[3]{\\frac{6.67 \\times 10^{-11} \\times ${show(M, 3)} \\times ${show(T)}^{2}}{4\\pi^{2}}} \\approx ${qty(r, "m", 3)}${
          askHeight
            ? `,$$

and the height above the surface is $h = r - R \\approx ${show(r, 3)} - ${show(R, 3)} \\approx ${qty(h, "m", 3)}$.`
            : ".$$"
        }

**Check.** $2\\pi\\sqrt{\\frac{r^{3}}{GM}}$ with $r \\approx ${show(r, 3)}\\ \\mathrm{m}$ gives back about $${show(T)}\\ \\mathrm{s}$, one turn of ${s.en}. ✓`,
        `卫星的周期等于天体自转的周期，$T = ${qty(T, "s")}$。由 $T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}$，

$$r = \\sqrt[3]{\\frac{GMT^{2}}{4\\pi^{2}}} = \\sqrt[3]{\\frac{6.67 \\times 10^{-11} \\times ${show(M, 3)} \\times ${show(T)}^{2}}{4\\pi^{2}}} \\approx ${qty(r, "m", 3)}${
          askHeight
            ? `,$$

离地面的高度为 $h = r - R \\approx ${show(r, 3)} - ${show(R, 3)} \\approx ${qty(h, "m", 3)}$。`
            : ".$$"
        }

**检验。** 用 $r \\approx ${show(r, 3)}\\ \\mathrm{m}$ 计算 $2\\pi\\sqrt{\\frac{r^{3}}{GM}}$，又得到约 $${show(T)}\\ \\mathrm{s}$，正是${s.zh}自转一周的时间。✓`,
      ),
    });
  },
};

/** cosmicFacts are questions about the cosmic velocities and geostationary satellites, each with its answer and wrong options. */
const cosmicFacts: readonly { q: Text; a: Text; wrong: readonly Text[]; why: Text }[] = [
  {
    q: t(
      "What is the least speed at which a body launched from the Earth's surface goes into orbit round the Earth?",
      "从地面发射的物体要绕地球运行，最小的发射速度是多少？",
    ),
    a: t("$7.9\\ \\mathrm{km/s}$", "$7.9\\ \\mathrm{km/s}$"),
    wrong: [
      t("$11.2\\ \\mathrm{km/s}$", "$11.2\\ \\mathrm{km/s}$"),
      t("$16.7\\ \\mathrm{km/s}$", "$16.7\\ \\mathrm{km/s}$"),
      t("$3.1\\ \\mathrm{km/s}$", "$3.1\\ \\mathrm{km/s}$"),
    ],
    why: t(
      "$7.9\\ \\mathrm{km/s} = \\sqrt{gR}$ is the speed of the lowest orbit, the first cosmic velocity.",
      "$7.9\\ \\mathrm{km/s} = \\sqrt{gR}$ 是最低轨道上的速度，即第一宇宙速度。",
    ),
  },
  {
    q: t(
      "What is the least launch speed at which a body escapes from the Earth's gravity altogether?",
      "物体要完全挣脱地球引力的束缚，最小的发射速度是多少？",
    ),
    a: t("$11.2\\ \\mathrm{km/s}$", "$11.2\\ \\mathrm{km/s}$"),
    wrong: [
      t("$7.9\\ \\mathrm{km/s}$", "$7.9\\ \\mathrm{km/s}$"),
      t("$16.7\\ \\mathrm{km/s}$", "$16.7\\ \\mathrm{km/s}$"),
      t("$3.0 \\times 10^{5}\\ \\mathrm{km/s}$", "$3.0 \\times 10^{5}\\ \\mathrm{km/s}$"),
    ],
    why: t(
      "$11.2\\ \\mathrm{km/s}$, the second cosmic velocity, is the escape speed from the Earth.",
      "$11.2\\ \\mathrm{km/s}$ 是第二宇宙速度，即脱离地球的逃逸速度。",
    ),
  },
  {
    q: t(
      "What is the least launch speed from the Earth at which a body leaves the Solar System?",
      "从地球发射的物体要飞出太阳系，最小的发射速度是多少？",
    ),
    a: t("$16.7\\ \\mathrm{km/s}$", "$16.7\\ \\mathrm{km/s}$"),
    wrong: [
      t("$7.9\\ \\mathrm{km/s}$", "$7.9\\ \\mathrm{km/s}$"),
      t("$11.2\\ \\mathrm{km/s}$", "$11.2\\ \\mathrm{km/s}$"),
      t("$29.8\\ \\mathrm{km/s}$", "$29.8\\ \\mathrm{km/s}$"),
    ],
    why: t(
      "$16.7\\ \\mathrm{km/s}$, the third cosmic velocity, frees a body from the Sun as well.",
      "$16.7\\ \\mathrm{km/s}$ 是第三宇宙速度，物体能挣脱太阳的引力。",
    ),
  },
  {
    q: t(
      "A body is launched from the Earth at a speed between $7.9\\ \\mathrm{km/s}$ and $11.2\\ \\mathrm{km/s}$. What does it do?",
      "物体从地面发射时的速度介于 $7.9\\ \\mathrm{km/s}$ 和 $11.2\\ \\mathrm{km/s}$ 之间，它会怎样运动？",
    ),
    a: t("it orbits the Earth on an ellipse", "沿椭圆轨道绕地球运行"),
    wrong: [
      t("it falls back to the ground", "落回地面"),
      t("it escapes from the Earth and orbits the Sun", "挣脱地球，绕太阳运行"),
      t("it leaves the Solar System", "飞出太阳系"),
    ],
    why: t(
      "Faster than a circular orbit but slower than escape, it stays bound to the Earth on an ellipse.",
      "比圆轨道速度大，又比逃逸速度小，它仍受地球束缚，沿椭圆轨道运行。",
    ),
  },
  {
    q: t("Over which part of the Earth must a geostationary satellite be?", "地球静止轨道卫星必须位于地球哪一部分的上空？"),
    a: t("the equator", "赤道"),
    wrong: [
      t("the North Pole", "北极"),
      t("the country that launched it", "发射它的国家"),
      t("any latitude, at the right height", "只要高度合适，任何纬度都可以"),
    ],
    why: t(
      "Its orbit's centre must be the Earth's centre, and it must turn with the ground, so it lies in the plane of the equator.",
      "它的轨道圆心必须是地心，又要随地面一起转动，所以轨道只能在赤道平面内。",
    ),
  },
  {
    q: t("What is the period of a geostationary satellite?", "地球静止轨道卫星的周期是多少？"),
    a: t("one day, the time the Earth takes to turn once", "一天，即地球自转一周的时间"),
    wrong: [t("about an hour and a half", "大约一个半小时"), t("one month", "一个月"), t("one year", "一年")],
    why: t(
      "It stays above one point of the ground, so it must turn exactly as the Earth does.",
      "它始终在地面上同一点的上空，所以必须与地球自转同步。",
    ),
  },
  {
    q: t("How do the heights of all geostationary satellites compare?", "所有地球静止轨道卫星的高度有什么关系？"),
    a: t("they are all at the same height", "都在同一高度"),
    wrong: [
      t("heavier ones orbit lower", "质量大的轨道较低"),
      t("heavier ones orbit higher", "质量大的轨道较高"),
      t("each may be at any height", "每颗可以在任意高度"),
    ],
    why: t(
      "The period fixes the radius through $T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}$, whatever the satellite's mass.",
      "周期通过 $T = 2\\pi\\sqrt{\\frac{r^{3}}{GM}}$ 确定了半径，与卫星的质量无关。",
    ),
  },
  {
    q: t(
      "A body is launched from the Earth at a speed between $11.2\\ \\mathrm{km/s}$ and $16.7\\ \\mathrm{km/s}$. What does it do?",
      "物体从地面发射时的速度介于 $11.2\\ \\mathrm{km/s}$ 和 $16.7\\ \\mathrm{km/s}$ 之间，它会怎样运动？",
    ),
    a: t("it escapes from the Earth and orbits the Sun", "挣脱地球，绕太阳运行"),
    wrong: [
      t("it orbits the Earth on an ellipse", "沿椭圆轨道绕地球运行"),
      t("it leaves the Solar System", "飞出太阳系"),
      t("it falls back to the ground", "落回地面"),
    ],
    why: t(
      "Faster than escape from the Earth but slower than escape from the Sun, it becomes a small planet of the Sun.",
      "速度超过脱离地球的速度，又小于脱离太阳的速度，它成为绕太阳运行的人造行星。",
    ),
  },
  {
    q: t(
      "A body is launched horizontally from the Earth's surface at less than $7.9\\ \\mathrm{km/s}$ (ignoring air). What does it do?",
      "不计空气阻力，物体从地面水平发射的速度小于 $7.9\\ \\mathrm{km/s}$，它会怎样运动？",
    ),
    a: t("it falls back to the ground", "落回地面"),
    wrong: [
      t("it orbits the Earth on a circle", "沿圆轨道绕地球运行"),
      t("it orbits the Earth on an ellipse", "沿椭圆轨道绕地球运行"),
      t("it escapes from the Earth", "挣脱地球"),
    ],
    why: t(
      "Below $\\sqrt{gR}$ gravity is more than the centripetal force the motion needs, so the path curves down into the ground.",
      "速度小于 $\\sqrt{gR}$ 时，引力大于运动所需的向心力，轨迹弯向地面，物体落回地面。",
    ),
  },
  {
    q: t(
      "How does the speed of a geostationary satellite compare with $7.9\\ \\mathrm{km/s}$?",
      "地球静止轨道卫星的运行速度与 $7.9\\ \\mathrm{km/s}$ 相比如何？",
    ),
    a: t("it is smaller", "较小"),
    wrong: [t("it is larger", "较大"), t("it is equal", "相等"), t("it is zero, as the satellite stays still", "为零，因为卫星静止不动")],
    why: t(
      "Its orbit is far higher than the lowest one, and $v = \\sqrt{\\frac{GM}{r}}$ falls with height: about $3.1\\ \\mathrm{km/s}$.",
      "它的轨道远高于最低轨道，而 $v = \\sqrt{\\frac{GM}{r}}$ 随高度减小，约为 $3.1\\ \\mathrm{km/s}$。",
    ),
  },
  {
    q: t(
      "Why is $7.9\\ \\mathrm{km/s}$ called the greatest speed of a circular orbit round the Earth?",
      "为什么说 $7.9\\ \\mathrm{km/s}$ 是绕地球做圆周运动的最大速度？",
    ),
    a: t("it belongs to the lowest orbit, and higher orbits are slower", "它是最低轨道的速度，轨道越高速度越小"),
    wrong: [
      t("no rocket can go faster", "火箭不能飞得更快"),
      t("faster bodies burn up in the air", "速度更大的物体会在大气中烧毁"),
      t("it is the speed of light in orbit", "它是轨道上的光速"),
    ],
    why: t(
      "$v = \\sqrt{\\frac{GM}{r}}$ is largest for the smallest $r$, the Earth's radius.",
      "$v = \\sqrt{\\frac{GM}{r}}$ 在 $r$ 最小，即等于地球半径时最大。",
    ),
  },
];

const cosmicVelocities: KnowledgePointDef = {
  id: "cosmic-velocities-and-geostationary-satellites",
  title: t("The three cosmic velocities", "三个宇宙速度"),
  explanation: t(
    `Three launch speeds from the Earth's surface mark what a body can reach:

- the **first cosmic velocity**, $7.9\\ \\mathrm{km/s}$: the least for an orbit round the Earth;
- the **second cosmic velocity**, $11.2\\ \\mathrm{km/s}$: the least to escape the Earth altogether, so that the body goes round the Sun;
- the **third cosmic velocity**, $16.7\\ \\mathrm{km/s}$: the least to leave the Solar System.

Between the first and the second, a body orbits the Earth on an ellipse. A geostationary satellite orbits above the equator, once a day, all at the same height of about $36\\,000\\ \\mathrm{km}$.

> **Watch out.** These are launch speeds from the ground. A satellite already in a higher orbit moves more slowly than $7.9\\ \\mathrm{km/s}$.`,
    `从地面发射物体，有三个标志性的发射速度：

- **第一宇宙速度** $7.9\\ \\mathrm{km/s}$：物体绕地球运行所需的最小发射速度；
- **第二宇宙速度** $11.2\\ \\mathrm{km/s}$：物体挣脱地球引力、成为绕太阳运行的天体所需的最小发射速度；
- **第三宇宙速度** $16.7\\ \\mathrm{km/s}$：物体飞出太阳系所需的最小发射速度。

发射速度介于第一和第二宇宙速度之间时，物体沿椭圆轨道绕地球运行。地球静止轨道卫星位于赤道上空，一天绕一周，全都在约 $36\\,000\\ \\mathrm{km}$ 的同一高度上。

> **注意。** 这些都是从地面发射的速度。已在较高轨道上运行的卫星，速度小于 $7.9\\ \\mathrm{km/s}$。`,
  ),
  generate(rng) {
    const f = rng.cycle(cosmicFacts);
    return choiceProblem(rng, {
      prompt: f.q,
      correct: f.a,
      wrong: f.wrong.map((text) => ({ text, why: f.why })),
      solution: t(
        `${f.why.en} So the answer is **${f.a.en}**.

**Check.** The three cosmic velocities rise in order, $7.9 < 11.2 < 16.7\\ \\mathrm{km/s}$: orbit, escape from the Earth, escape from the Sun. ✓`,
        `${f.why["zh-CN"]}所以答案是**${f.a["zh-CN"]}**。

**检验。** 三个宇宙速度依次增大，$7.9 < 11.2 < 16.7\\ \\mathrm{km/s}$：绕地球运行、脱离地球、脱离太阳。✓`,
      ),
    });
  },
};

/** cosmicVelocities teaches the first cosmic velocity, synchronous orbits and the meaning of the three cosmic velocities. */
export const cosmicVelocitiesTopic: TopicDef = {
  id: "cosmic-velocities",
  title: t("Cosmic Velocities and Geostationary Satellites", "宇宙速度与同步卫星"),
  summary: t(
    "Find the speed of the lowest orbit round a planet and the height of a geostationary orbit, and know the three cosmic velocities.",
    "求绕天体运行的最低轨道的速度和同步卫星的高度，并了解三个宇宙速度。",
  ),
  strand: "mechanics",
  prerequisites: ["satellite-orbits"],
  encompasses: [{ topic: "satellite-orbits", weight: 0.3 }],
  intro: t(
    `How fast must a rocket go? Launched at $7.9\\ \\mathrm{km/s}$, a body just circles the Earth above the ground; at $11.2\\ \\mathrm{km/s}$ it leaves the Earth for good; at $16.7\\ \\mathrm{km/s}$ it leaves the Sun as well. These are the three **cosmic velocities**, and the first follows from gravity providing the centripetal force at the surface: $v_1 = \\sqrt{gR}$.

One orbit is special for television and weather satellites: the **geostationary** orbit, high above the equator, where a satellite turns with the Earth and hangs over one place, so a dish on the ground can point at it without moving.

In this lesson we find the speed of the lowest orbit, the height of geostationary orbits, and the meaning of the three cosmic velocities.`,
    `火箭要飞多快？以 $7.9\\ \\mathrm{km/s}$ 发射，物体恰好贴着地面绕地球运行；以 $11.2\\ \\mathrm{km/s}$ 发射，它永远离开地球；以 $16.7\\ \\mathrm{km/s}$ 发射，它连太阳也离开了。这就是三个**宇宙速度**，其中第一宇宙速度由地面处万有引力提供向心力得到：$v_1 = \\sqrt{gR}$。

有一条轨道对通信和气象卫星特别重要：**地球静止轨道**。它在赤道上空很高的地方，卫星在那里随地球一起转动，悬在一处上空不动，地面的天线对准它后就不必再转动。

这节课求最低轨道的速度、同步卫星的高度，并了解三个宇宙速度的含义。`,
  ),
  knowledgePoints: [firstCosmic, synchronousOrbit, cosmicVelocities],
};

/** keplerFacts are questions about Kepler's first and second laws, each with its answer and wrong options. */
const keplerFacts: readonly { q: Text; a: Text; wrong: readonly Text[]; why: Text }[] = [
  {
    q: t(
      "What shape are the orbits of the planets round the Sun, by Kepler's first law?",
      "由开普勒第一定律，行星绕太阳运行的轨道是什么形状？",
    ),
    a: t("ellipses, with the Sun at one focus", "椭圆，太阳在椭圆的一个焦点上"),
    wrong: [
      t("circles, with the Sun at the centre", "圆，太阳在圆心"),
      t("ellipses, with the Sun at the centre", "椭圆，太阳在椭圆的中心"),
      t("parabolas", "抛物线"),
    ],
    why: t(
      "Kepler's first law: each planet moves on an ellipse with the Sun at one focus, not at the centre.",
      "开普勒第一定律：每颗行星沿椭圆轨道运行，太阳在椭圆的一个焦点上，而不在中心。",
    ),
  },
  {
    q: t("Where in its orbit does a planet move fastest?", "行星在轨道的什么位置运动得最快？"),
    a: t("at perihelion, nearest the Sun", "近日点，离太阳最近处"),
    wrong: [
      t("at aphelion, farthest from the Sun", "远日点，离太阳最远处"),
      t("everywhere at the same speed", "各处速度相同"),
      t("midway between the two", "近日点和远日点的中间"),
    ],
    why: t(
      "By the second law the line to the Sun sweeps equal areas in equal times, so near the Sun, where the line is short, the planet must move faster.",
      "由第二定律，行星与太阳的连线在相等时间内扫过相等的面积，离太阳近时连线短，行星必须运动得更快。",
    ),
  },
  {
    q: t("Where in its orbit does a comet move most slowly?", "彗星在轨道的什么位置运动得最慢？"),
    a: t("at aphelion, farthest from the Sun", "远日点，离太阳最远处"),
    wrong: [
      t("at perihelion, nearest the Sun", "近日点，离太阳最近处"),
      t("everywhere at the same speed", "各处速度相同"),
      t("where its tail is longest", "彗尾最长的地方"),
    ],
    why: t(
      "Equal areas in equal times: far from the Sun the line to it is long, so the comet moves slowly.",
      "相等时间扫过相等面积：远离太阳时连线长，彗星运动得慢。",
    ),
  },
  {
    q: t("What does Kepler's second law say?", "开普勒第二定律的内容是什么？"),
    a: t("the line from the Sun to a planet sweeps out equal areas in equal times", "太阳与行星的连线在相等的时间内扫过相等的面积"),
    wrong: [
      t("a planet moves at a constant speed", "行星做匀速运动"),
      t("$\\frac{T^{2}}{a^{3}}$ is the same for all planets", "所有行星的 $\\frac{T^{2}}{a^{3}}$ 都相等"),
      t("the orbits are ellipses with the Sun at a focus", "轨道是椭圆，太阳在一个焦点上"),
    ],
    why: t(
      "The second law is the law of areas; the shape of the orbit is the first law and $\\frac{T^{2}}{a^{3}}$ the third.",
      "第二定律是面积定律；轨道形状是第一定律，$\\frac{T^{2}}{a^{3}}$ 是第三定律。",
    ),
  },
  {
    q: t(
      "In Kepler's third law, $\\frac{T^{2}}{a^{3}} = k$ for an elliptical orbit. What is $a$?",
      "开普勒第三定律 $\\frac{T^{2}}{a^{3}} = k$ 用于椭圆轨道时，$a$ 是什么？",
    ),
    a: t("the semi-major axis, half the longest diameter of the ellipse", "半长轴，即椭圆最长直径的一半"),
    wrong: [
      t("the distance at perihelion", "近日点的距离"),
      t("the distance at aphelion", "远日点的距离"),
      t("the semi-minor axis", "半短轴"),
    ],
    why: t(
      "For an ellipse the third law uses the semi-major axis, the mean of the nearest and farthest distances from the Sun.",
      "对椭圆轨道，第三定律用的是半长轴，即近日距和远日距的平均值。",
    ),
  },
  {
    q: t("For which bodies is $k$ in $\\frac{T^{2}}{a^{3}} = k$ the same?", "$\\frac{T^{2}}{a^{3}} = k$ 中的 $k$ 对哪些天体相同？"),
    a: t("for all bodies orbiting the same central body", "绕同一中心天体运行的所有天体"),
    wrong: [
      t("for all bodies in the universe", "宇宙中所有天体"),
      t("for bodies of the same mass", "质量相同的天体"),
      t("only for the planets, not for moons", "只对行星，不对卫星"),
    ],
    why: t(
      "$k = \\frac{4\\pi^{2}}{GM}$ depends on the mass $M$ of the central body only.",
      "$k = \\frac{4\\pi^{2}}{GM}$ 只取决于中心天体的质量 $M$。",
    ),
  },
  {
    q: t(
      "The Earth is nearest the Sun in early January. When does it move fastest in its orbit?",
      "地球在一月初离太阳最近。地球在什么时候运动得最快？",
    ),
    a: t("in early January", "一月初"),
    wrong: [
      t("in early July", "七月初"),
      t("at the equinoxes in March and September", "三月和九月的春分、秋分"),
      t("at the same speed all year", "全年速度相同"),
    ],
    why: t(
      "By the law of areas a planet moves fastest at perihelion, nearest the Sun.",
      "由面积定律，行星在离太阳最近的近日点运动得最快。",
    ),
  },
  {
    q: t("Where is the Sun in the ellipse of a planet's orbit?", "太阳在行星椭圆轨道的什么位置？"),
    a: t("at one focus", "一个焦点上"),
    wrong: [t("at the centre", "椭圆中心"), t("at both foci", "两个焦点上"), t("on the ellipse itself", "椭圆轨道上")],
    why: t(
      "Kepler's first law puts the Sun at one focus of each ellipse; the other focus is empty.",
      "开普勒第一定律指出太阳在每个椭圆的一个焦点上，另一个焦点是空的。",
    ),
  },
  {
    q: t(
      "Two planets orbit the Sun, one with four times the semi-major axis of the other. How do their periods compare?",
      "两颗行星绕太阳运行，一颗的半长轴是另一颗的四倍。它们的周期有什么关系？",
    ),
    a: t("the farther one's is 8 times as long", "远的那颗是近的 8 倍"),
    wrong: [
      t("the farther one's is 4 times as long", "远的那颗是近的 4 倍"),
      t("the farther one's is 16 times as long", "远的那颗是近的 16 倍"),
      t("the farther one's is 2 times as long", "远的那颗是近的 2 倍"),
    ],
    why: t(
      "$T^{2} \\propto a^{3}$, so $T \\propto a^{3/2}$, and $4^{3/2} = 8$.",
      "$T^{2} \\propto a^{3}$，所以 $T \\propto a^{3/2}$，$4^{3/2} = 8$。",
    ),
  },
  {
    q: t(
      "For a circular orbit, what takes the place of the semi-major axis $a$ in $\\frac{T^{2}}{a^{3}} = k$?",
      "对于圆轨道，$\\frac{T^{2}}{a^{3}} = k$ 中的半长轴 $a$ 用什么代替？",
    ),
    a: t("the radius of the circle", "圆的半径"),
    wrong: [
      t("the diameter of the circle", "圆的直径"),
      t("the circumference of the circle", "圆的周长"),
      t("the height above the surface", "离地面的高度"),
    ],
    why: t(
      "A circle is an ellipse whose semi-major axis is its radius, measured from the centre of the central body.",
      "圆是半长轴等于半径的椭圆，半径从中心天体的中心量起。",
    ),
  },
  {
    q: t("Which law explains why a planet moves fastest nearest the Sun?", "哪条定律说明行星离太阳最近时运动得最快？"),
    a: t("Kepler's second law, the law of areas", "开普勒第二定律，即面积定律"),
    wrong: [
      t("Kepler's first law, the law of orbits", "开普勒第一定律，即轨道定律"),
      t("Kepler's third law, the law of periods", "开普勒第三定律，即周期定律"),
      t("Newton's first law", "牛顿第一定律"),
    ],
    why: t(
      "Equal areas in equal times: where the line to the Sun is short, the planet must cover more of its path.",
      "相等时间扫过相等面积：连线短的地方，行星在同样时间内要走过更长的路程。",
    ),
  },
];

const keplerLaws: KnowledgePointDef = {
  id: "keplers-first-and-second-laws",
  title: t("Kepler's first and second laws", "开普勒第一、第二定律"),
  explanation: t(
    `From Tycho Brahe's observations, Kepler found three laws of the planets' motion:

1. **The law of orbits.** Each planet moves on an ellipse, with the Sun at one focus.
2. **The law of areas.** The line from the Sun to a planet sweeps out equal areas in equal times, so a planet moves fastest at **perihelion**, nearest the Sun, and slowest at **aphelion**, farthest away.
3. **The law of periods.** $\\frac{T^{2}}{a^{3}}$ is the same for all bodies orbiting the same central body, where $a$ is the semi-major axis.

A circle is an ellipse whose two foci meet at the centre, so circular orbits obey all three.

> **Watch out.** The Sun is at a focus of the ellipse, not at its centre; and planets do not move at a steady speed on their ellipses.`,
    `开普勒根据第谷的观测资料，发现了行星运动的三条定律：

1. **轨道定律。** 所有行星绕太阳运动的轨道都是椭圆，太阳处在椭圆的一个焦点上。
2. **面积定律。** 太阳与行星的连线在相等的时间内扫过相等的面积，所以行星在离太阳最近的**近日点**运动得最快，在最远的**远日点**运动得最慢。
3. **周期定律。** 绕同一中心天体运行的所有天体，$\\frac{T^{2}}{a^{3}}$ 都相等，$a$ 是椭圆的半长轴。

圆是两个焦点重合于圆心的椭圆，所以圆轨道也遵从这三条定律。

> **注意。** 太阳在椭圆的焦点上，而不在椭圆的中心；行星在椭圆轨道上运动的速度大小也不是恒定的。`,
  ),
  generate(rng) {
    const f = rng.cycle(keplerFacts);
    return choiceProblem(rng, {
      prompt: f.q,
      correct: f.a,
      wrong: f.wrong.map((text) => ({ text, why: f.why })),
      solution: t(
        `${f.why.en} So the answer is **${f.a.en}**.

**Check.** Kepler's three laws are about the shape of the orbit, the areas swept and the periods; this question is answered by the matching law. ✓`,
        `${f.why["zh-CN"]}所以答案是**${f.a["zh-CN"]}**。

**检验。** 开普勒三定律分别讲轨道的形状、扫过的面积和周期；本题由相应的那条定律回答。✓`,
      ),
    });
  },
};

/** ellipses are orbits round the Sun with their perihelion and aphelion distances in AU and the speed at one end in km/s. */
const ellipses = [
  { en: "the Earth", zh: "地球", rp: "0.983", ra: "1.017", vp: "30.29" },
  { en: "Mars", zh: "火星", rp: "1.381", ra: "1.666", vp: "26.50" },
  { en: "Mercury", zh: "水星", rp: "0.307", ra: "0.467", vp: "58.98" },
  { en: "Halley's Comet", zh: "哈雷彗星", rp: "0.586", ra: "35.1", vp: "54.6" },
  { en: "Pluto", zh: "冥王星", rp: "29.7", ra: "49.3", vp: "6.10" },
  { en: "Jupiter", zh: "木星", rp: "4.95", ra: "5.46", vp: "13.72" },
  { en: "Encke's Comet", zh: "恩克彗星", rp: "0.336", ra: "4.09", vp: "69.9" },
  { en: "an asteroid", zh: "一颗小行星", rp: "1.5", ra: "3.5", vp: "28.0" },
  { en: "a comet", zh: "一颗彗星", rp: "0.8", ra: "12", vp: "45.0" },
  { en: "Saturn", zh: "土星", rp: "9.04", ra: "10.1", vp: "10.18" },
] as const;

const perihelionSpeed: KnowledgePointDef = {
  id: "speeds-at-perihelion-and-aphelion",
  title: t("Speeds at perihelion and aphelion", "近日点和远日点的速度"),
  explanation: t(
    `At perihelion and aphelion a planet moves at right angles to the line from the Sun. In a short time $\\Delta t$ the line sweeps a thin triangle of area $\\frac{1}{2}rv\\Delta t$, and by the law of areas these are equal at both ends:

$$r_{\\mathrm{p}}v_{\\mathrm{p}} = r_{\\mathrm{a}}v_{\\mathrm{a}}, \\qquad v_{\\mathrm{a}} = v_{\\mathrm{p}}\\frac{r_{\\mathrm{p}}}{r_{\\mathrm{a}}}.$$

The Earth is $0.983\\ \\mathrm{AU}$ from the Sun at perihelion, moving at $30.29\\ \\mathrm{km/s}$, and $1.017\\ \\mathrm{AU}$ at aphelion, where it moves at $30.29 \\times \\frac{0.983}{1.017} \\approx 29.28\\ \\mathrm{km/s}$.

> **Watch out.** The speed is **inversely** proportional to the distance: farther out is slower. This holds only at the two ends of the ellipse, where the velocity is perpendicular to the radius.`,
    `在近日点和远日点，行星的速度方向与它和太阳的连线垂直。在很短的时间 $\\Delta t$ 内，连线扫过一个面积为 $\\frac{1}{2}rv\\Delta t$ 的细长三角形，由面积定律，两端的面积相等：

$$r_{\\mathrm{p}}v_{\\mathrm{p}} = r_{\\mathrm{a}}v_{\\mathrm{a}}, \\qquad v_{\\mathrm{a}} = v_{\\mathrm{p}}\\frac{r_{\\mathrm{p}}}{r_{\\mathrm{a}}}.$$

地球在近日点距太阳 $0.983\\ \\mathrm{AU}$，速度为 $30.29\\ \\mathrm{km/s}$；在远日点距太阳 $1.017\\ \\mathrm{AU}$，速度为 $30.29 \\times \\frac{0.983}{1.017} \\approx 29.28\\ \\mathrm{km/s}$。

> **注意。** 速度与距离**成反比**：离得越远，速度越小。这只在椭圆的两端成立，那里速度与半径垂直。`,
  ),
  generate(rng) {
    const e = rng.cycle(ellipses);
    const rp = Q.parse(e.rp);
    const ra = Q.parse(e.ra);
    const vp = Q.parse(e.vp);
    const va = vp.mul(rp).div(ra);
    const askAphelion = rng.cycle([true, false, true, true, false]);
    const [known, knownR, otherR, answer] = askAphelion ? [vp, rp, ra, va] : [va, ra, rp, vp];
    return quantityProblem({
      prompt: askAphelion
        ? t(
            `At perihelion ${e.en} is $${show(rp)}\\ \\mathrm{AU}$ from the Sun and moves at $${qty(vp, "km/s")}$. At aphelion it is $${show(ra)}\\ \\mathrm{AU}$ from the Sun. How fast does it move there?`,
            `${e.zh}在近日点距太阳 $${show(rp)}\\ \\mathrm{AU}$，速度为 $${qty(vp, "km/s")}$；在远日点距太阳 $${show(ra)}\\ \\mathrm{AU}$。它在远日点的速度是多少？`,
          )
        : t(
            `At aphelion ${e.en} is $${show(ra)}\\ \\mathrm{AU}$ from the Sun and moves at $${qty(known, "km/s")}$. At perihelion it is $${show(rp)}\\ \\mathrm{AU}$ from the Sun. How fast does it move there?`,
            `${e.zh}在远日点距太阳 $${show(ra)}\\ \\mathrm{AU}$，速度为 $${qty(known, "km/s")}$；在近日点距太阳 $${show(rp)}\\ \\mathrm{AU}$。它在近日点的速度是多少？`,
          ),
      answer,
      unit: "km/s",
      mistakes: [
        {
          value: known.mul(otherR).div(knownR),
          why: t(
            "The speed is inversely proportional to the distance: $r_{\\mathrm{p}}v_{\\mathrm{p}} = r_{\\mathrm{a}}v_{\\mathrm{a}}$.",
            "速度与距离成反比：$r_{\\mathrm{p}}v_{\\mathrm{p}} = r_{\\mathrm{a}}v_{\\mathrm{a}}$。",
          ),
        },
        {
          value: decimal(known.toNumber() * Math.sqrt(knownR.toNumber() / otherR.toNumber())),
          why: t(
            "On an ellipse use the law of areas, $rv$ the same at both ends, not the circular-orbit rule $v \\propto \\frac{1}{\\sqrt{r}}$.",
            "椭圆轨道要用面积定律，两端的 $rv$ 相等，而不是圆轨道的规律 $v \\propto \\frac{1}{\\sqrt{r}}$。",
          ),
        },
      ],
      solution: t(
        `At both ends of the ellipse the velocity is perpendicular to the line from the Sun, and by the law of areas $rv$ is the same:

$$v = ${show(known)} \\times \\frac{${show(knownR)}}{${show(otherR)}} ${approx(answer)} ${qty(answer, "km/s")}.$$

**Check.** ${askAphelion ? "Farther from the Sun, it is slower" : "Nearer the Sun, it is faster"}, and $${show(knownR)} \\times ${show(known)} ${approx(knownR.mul(known))} ${show(knownR.mul(known))}$ while $${show(otherR)} \\times ${show(answer)} \\approx ${show(otherR.mul(answer))}$. ✓`,
        `在椭圆的两端，速度方向都与行星和太阳的连线垂直，由面积定律，$rv$ 相等：

$$v = ${show(known)} \\times \\frac{${show(knownR)}}{${show(otherR)}} ${approx(answer)} ${qty(answer, "km/s")}.$$

**检验。** ${askAphelion ? "离太阳越远，速度越小" : "离太阳越近，速度越大"}；$${show(knownR)} \\times ${show(known)} ${approx(knownR.mul(known))} ${show(knownR.mul(known))}$，$${show(otherR)} \\times ${show(answer)} \\approx ${show(otherR.mul(answer))}$。✓`,
      ),
    });
  },
};

const ellipsePeriod: KnowledgePointDef = {
  id: "period-of-an-elliptical-orbit",
  title: t("The period of an elliptical orbit", "椭圆轨道的周期"),
  explanation: t(
    `The semi-major axis of an orbit is half its longest diameter, the mean of the distances at perihelion and aphelion:

$$a = \\frac{r_{\\mathrm{p}} + r_{\\mathrm{a}}}{2}.$$

For bodies orbiting the Sun, measuring $a$ in astronomical units (the Earth's mean distance, $\\mathrm{AU}$) and $T$ in years makes Kepler's third law simply $T^{2} = a^{3}$, since the Earth has $a = 1$ and $T = 1$. Halley's Comet, between $0.586$ and $35.1\\ \\mathrm{AU}$, has $a \\approx 17.8\\ \\mathrm{AU}$ and $T = 17.8^{3/2} \\approx 75$ years.

> **Watch out.** Use the semi-major axis, not the perihelion or aphelion distance, and take $a^{3/2}$, not $a$.`,
    `轨道的半长轴是椭圆最长直径的一半，等于近日距和远日距的平均值：

$$a = \\frac{r_{\\mathrm{p}} + r_{\\mathrm{a}}}{2}.$$

对绕太阳运行的天体，用天文单位（地球到太阳的平均距离，$\\mathrm{AU}$）量 $a$、用年量 $T$，由于地球 $a = 1$、$T = 1$，开普勒第三定律就简化为 $T^{2} = a^{3}$。哈雷彗星的轨道在 $0.586\\ \\mathrm{AU}$ 和 $35.1\\ \\mathrm{AU}$ 之间，$a \\approx 17.8\\ \\mathrm{AU}$，$T = 17.8^{3/2} \\approx 75$ 年。

> **注意。** 要用半长轴，而不是近日距或远日距；要取 $a^{3/2}$，而不是 $a$。`,
  ),
  generate(rng) {
    const e = rng.cycle(ellipses);
    const rp = Q.parse(e.rp);
    const ra = Q.parse(e.ra);
    const a = rp.add(ra).div(Q.of(2));
    const T = decimal(a.toNumber() ** 1.5);
    return quantityProblem({
      prompt: t(
        `${e.en[0]?.toUpperCase()}${e.en.slice(1)} orbits the Sun on an ellipse, $${show(rp)}\\ \\mathrm{AU}$ from it at perihelion and $${show(ra)}\\ \\mathrm{AU}$ at aphelion. Using Kepler's third law with the Earth's orbit, $a = 1\\ \\mathrm{AU}$ and $T = 1$ year, how many years does it take to go round once?`,
        `${e.zh}沿椭圆轨道绕太阳运行，近日距为 $${show(rp)}\\ \\mathrm{AU}$，远日距为 $${show(ra)}\\ \\mathrm{AU}$。以地球轨道（$a = 1\\ \\mathrm{AU}$，$T = 1$ 年）为参照，用开普勒第三定律求它绕太阳一周需要多少年。`,
      ),
      answer: T,
      unit: "",
      mistakes: [
        {
          value: decimal(ra.toNumber() ** 1.5),
          why: t(
            "Use the semi-major axis, the mean of the two distances, not the aphelion distance.",
            "要用半长轴，即两个距离的平均值，而不是远日距。",
          ),
        },
        {
          value: decimal(rp.add(ra).toNumber() ** 1.5),
          why: t("Halve the sum: the semi-major axis is half the longest diameter.", "和要除以 2：半长轴是最长直径的一半。"),
        },
        { value: a, why: t("$T^{2} = a^{3}$, so $T = a^{3/2}$, not $a$.", "$T^{2} = a^{3}$，所以 $T = a^{3/2}$，而不是 $a$。") },
      ],
      solution: t(
        `The semi-major axis is the mean of the two distances:

$$a = \\frac{${show(rp)} + ${show(ra)}}{2} = ${show(a)}\\ \\mathrm{AU}.$$

With the Earth's orbit as the unit, $T^{2} = a^{3}$, so $T = ${show(a)}^{3/2} ${approx(T)} ${show(T)}$ years.

**Check.** $${show(T)}^{2} \\approx ${show(T.pow(2))}$ and $${show(a)}^{3} \\approx ${show(a.pow(3))}$: equal, as the third law requires. ✓`,
        `半长轴是两个距离的平均值：

$$a = \\frac{${show(rp)} + ${show(ra)}}{2} = ${show(a)}\\ \\mathrm{AU}.$$

以地球轨道为单位，$T^{2} = a^{3}$，所以 $T = ${show(a)}^{3/2} ${approx(T)} ${show(T)}$ 年。

**检验。** $${show(T)}^{2} \\approx ${show(T.pow(2))}$，$${show(a)}^{3} \\approx ${show(a.pow(3))}$：两者相等，符合第三定律。✓`,
      ),
    });
  },
};

/** keplersLaws teaches Kepler's three laws for elliptical orbits. */
export const keplersLaws: TopicDef = {
  id: "keplers-laws",
  title: t("Kepler's Laws", "开普勒定律"),
  summary: t(
    "State Kepler's three laws, compare speeds at perihelion and aphelion, and find the period of an elliptical orbit.",
    "了解开普勒三定律，比较近日点和远日点的速度，并求椭圆轨道的周期。",
  ),
  strand: "mechanics",
  prerequisites: ["satellite-orbits"],
  encompasses: [{ topic: "satellite-orbits", weight: 0.2 }],
  intro: t(
    `For two thousand years astronomers assumed the heavens moved in perfect circles. Kepler, working through Tycho Brahe's careful observations of Mars, found that they do not: the planets move on ellipses, faster near the Sun and slower far from it, by three simple laws.

Kepler did not know why. Seventy years later Newton showed that all three follow from his law of gravitation: the inverse square law gives ellipses, the law of areas holds for any force towards the Sun, and the law of periods is the one we met for circles, with the semi-major axis in place of the radius.

In this lesson we use Kepler's three laws for elliptical orbits.`,
    `两千年来，天文学家一直认为天体做完美的圆周运动。开普勒仔细研究了第谷对火星的观测资料，发现并非如此：行星沿椭圆轨道运动，离太阳近时快，离太阳远时慢，遵从三条简单的定律。

开普勒并不知道其中的原因。七十年后，牛顿证明了这三条定律都可以由万有引力定律推出：平方反比的引力给出椭圆轨道，面积定律对任何指向太阳的力都成立，周期定律就是我们在圆轨道中见过的那条，只是用半长轴代替了半径。

这节课运用开普勒三定律分析椭圆轨道。`,
  ),
  knowledgePoints: [keplerLaws, perihelionSpeed, ellipsePeriod],
};
