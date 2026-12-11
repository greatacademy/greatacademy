import type { Figure, KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, energyLevels, graph, hydrogenLevels, qty, quantityProblem, rails, show } from "@ga/subject-physics";
import type { Case } from "./sound.ts";
import { classify, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));
/** num turns a computed number, such as a square root, into an exact decimal of twelve significant figures. */
const num = (x: number): Q => Q.parse(Number(x.toPrecision(12)).toFixed(10));
const g10 = n(10);

/** Angle holds the sine, cosine and tangent of an angle used in problems, with a note giving them where they are not exact. */
interface Angle {
  readonly deg: number;
  readonly sin: Q;
  readonly cos: Q;
  readonly tan: Q;
  readonly noteEn: string;
  readonly noteZh: string;
}
const angle = (deg: number): Angle => {
  const r = (deg * Math.PI) / 180;
  if (deg === 37 || deg === 53) {
    const [s, c] = deg === 37 ? ["0.6", "0.8"] : ["0.8", "0.6"];
    const note = `$\\sin ${deg}^{\\circ} = ${s}$, $\\cos ${deg}^{\\circ} = ${c}$`;
    return { deg, sin: n(s), cos: n(c), tan: n(s).div(n(c)), noteEn: ` (${note}.)`, noteZh: `（${note}。）` };
  }
  return { deg, sin: num(Math.sin(r)), cos: num(Math.cos(r)), tan: num(Math.tan(r)), noteEn: "", noteZh: "" };
};
const sqrtQ = (q: Q): Q => num(Math.sqrt(q.toNumber()));

// Applying the momentum theorem

const cushionCats = {
  less: {
    name: t("A smaller average force, because the stop takes longer", "平均作用力较小，因为停下来用的时间较长"),
    not: t(
      "Here the change of momentum is spread over a longer time, so $F = \\frac{\\Delta p}{\\Delta t}$ is smaller.",
      "这里动量的变化在较长时间内完成，$F = \\frac{\\Delta p}{\\Delta t}$ 较小。",
    ),
  },
  more: {
    name: t("A larger average force, because the stop is quicker", "平均作用力较大，因为停下来很快"),
    not: t(
      "Here the change of momentum happens in a very short time, so $F = \\frac{\\Delta p}{\\Delta t}$ is large.",
      "这里动量的变化在很短时间内完成，$F = \\frac{\\Delta p}{\\Delta t}$ 很大。",
    ),
  },
} as const;

const cushionCases: readonly Case<keyof typeof cushionCats>[] = [
  {
    q: t(
      "A jumper lands bending the knees deeply instead of keeping the legs straight. Compared with landing stiffly, what is the floor's average force on the jumper?",
      "跳远运动员落地时深深屈膝，而不是直腿落地。与直腿落地相比，地面对人的平均作用力怎样？",
    ),
    k: "less",
    reason: t(
      "Bending the knees stretches out the time to stop; the same $\\Delta p$ over a longer $\\Delta t$ means a **smaller force**.",
      "屈膝延长了停下来的时间，同样的 $\\Delta p$ 用了更长的 $\\Delta t$，**作用力较小**。",
    ),
  },
  {
    q: t(
      "Glasses are packed in a box with foam around them. If the box is dropped, what does the foam do to the average force on a glass as it stops?",
      "玻璃杯装箱时四周垫上泡沫。箱子掉落时，泡沫对玻璃杯停下时受到的平均作用力有什么影响？",
    ),
    k: "less",
    reason: t(
      "The foam squashes slowly, lengthening the stop: a **smaller force** for the same change of momentum.",
      "泡沫慢慢被压缩，延长了停下的时间：动量变化相同，**作用力较小**。",
    ),
  },
  {
    q: t(
      "In a crash an airbag inflates in front of the driver. Compared with hitting the steering wheel, what is the average force on the driver's head?",
      "汽车相撞时，安全气囊在驾驶员前方弹出。与撞到方向盘相比，驾驶员头部受到的平均作用力怎样？",
    ),
    k: "less",
    reason: t(
      "The bag lets the head stop over a longer time, so the **force is smaller**.",
      "气囊使头部在更长时间内停下，**作用力较小**。",
    ),
  },
  {
    q: t(
      "A player catches a fast ball, drawing the hands back as it arrives. Compared with holding the hands still, what is the ball's average force on the hands?",
      "运动员接快速飞来的球时，手随球后撤。与手保持不动相比，球对手的平均作用力怎样？",
    ),
    k: "less",
    reason: t("Drawing back lengthens the time the ball takes to stop: a **smaller force**.", "手后撤延长了球停下的时间：**作用力较小**。"),
  },
  {
    q: t(
      "Boxers wear padded gloves. Compared with a bare fist moving at the same speed, what is the average force of a punch on the opponent?",
      "拳击运动员戴软垫手套。与以同样速度出拳的裸拳相比，对对手的平均作用力怎样？",
    ),
    k: "less",
    reason: t(
      "The padding squashes, so the fist stops over a longer time: a **smaller force**.",
      "软垫被压缩，拳头停下的时间较长：**作用力较小**。",
    ),
  },
  {
    q: t(
      "High jumpers land on a thick soft mat rather than on the ground. What is the mat's average force on the jumper compared with the ground's?",
      "跳高运动员落在厚厚的软垫上，而不是地面上。与地面相比，软垫对运动员的平均作用力怎样？",
    ),
    k: "less",
    reason: t("The mat sinks in slowly, lengthening the stop: a **smaller force**.", "软垫慢慢下陷，延长了停下的时间：**作用力较小**。"),
  },
  {
    q: t(
      "A nail is driven with a steel hammer rather than a rubber mallet swung at the same speed. What is the average force on the nail?",
      "用钢锤而不是以同样速度挥动的橡胶锤钉钉子。钉子受到的平均作用力怎样？",
    ),
    k: "more",
    reason: t(
      "The steel head stops in a very short time, so the same $\\Delta p$ gives a **larger force**: that drives the nail.",
      "钢锤头在极短时间内停下，同样的 $\\Delta p$ 产生**较大的力**，正是这样把钉子钉进去。",
    ),
  },
  {
    q: t(
      "A jumper lands on concrete with straight, stiff legs. Compared with landing on sand, what is the average force on the legs?",
      "运动员直腿落在水泥地上。与落在沙坑里相比，腿受到的平均作用力怎样？",
    ),
    k: "more",
    reason: t(
      "Concrete stops the body almost at once: a short $\\Delta t$ and a **larger force**, which is why it hurts.",
      "水泥地几乎立即使人停下：$\\Delta t$ 短，**作用力较大**，所以会受伤。",
    ),
  },
  {
    q: t(
      "A glass falls onto a tiled floor rather than a carpet from the same height. What is the floor's average force on the glass?",
      "玻璃杯从同一高度掉在瓷砖地上，而不是地毯上。地面对杯子的平均作用力怎样？",
    ),
    k: "more",
    reason: t(
      "Tile hardly gives, so the glass stops very quickly: a **larger force**, and it breaks.",
      "瓷砖几乎不形变，杯子很快停下：**作用力较大**，于是摔碎了。",
    ),
  },
  {
    q: t(
      "A machine punches holes in steel plate with a hard, fast-moving punch. Why is it made hard: what does that do to the average force?",
      "冲床用坚硬、高速运动的冲头在钢板上冲孔。冲头做得坚硬，对平均作用力有什么影响？",
    ),
    k: "more",
    reason: t(
      "A hard punch stops in a tiny time, so the force is **very large**, enough to shear the steel.",
      "坚硬的冲头在极短时间内停下，作用力**很大**，足以冲断钢板。",
    ),
  },
  {
    q: t(
      "A car without a crumple zone hits a wall at the same speed as one with a crumple zone. What is the average force on the rigid car?",
      "没有溃缩区的汽车与有溃缩区的汽车以同样速度撞墙。刚性车受到的平均作用力怎样？",
    ),
    k: "more",
    reason: t(
      "A rigid body stops in a shorter time, so the force is **larger**; crumple zones are there to lengthen the stop.",
      "刚性车身停下的时间更短，作用力**较大**；溃缩区正是为了延长停下的时间。",
    ),
  },
  {
    q: t(
      "A karate expert breaks a board with a very fast strike that stops in a few milliseconds. What does the short stopping time do to the force?",
      "空手道高手用极快的一击劈断木板，手在几毫秒内停下。很短的停止时间对作用力有什么影响？",
    ),
    k: "more",
    reason: t(
      "A large $\\Delta p$ in a tiny $\\Delta t$ means a **large force**.",
      "很大的 $\\Delta p$ 在极短的 $\\Delta t$ 内发生，**作用力很大**。",
    ),
  },
];

const cushioning: KnowledgePointDef = {
  id: "cushioning-and-impact-time",
  title: t("Cushioning and the time of impact", "缓冲与作用时间"),
  explanation: t(
    `The momentum theorem says $F\\Delta t = \\Delta p$, so the average force while a body is stopped is

$$F = \\frac{\\Delta p}{\\Delta t}.$$

When the change of momentum is fixed (the same body arriving at the same speed), the force depends on the time:

- a **longer** time gives a **smaller** force: bending knees, foam packing, airbags, soft mats, crumple zones;
- a **shorter** time gives a **larger** force: hammers, punches, hard floors.

> **Watch out.** Cushioning does not reduce the change of momentum or the impulse: the body still stops. It only spreads the same impulse over more time.`,
    `动量定理 $F\\Delta t = \\Delta p$ 说明，物体停下时受到的平均作用力为

$$F = \\frac{\\Delta p}{\\Delta t}.$$

当动量的变化一定时（同一物体以同样的速度到来），作用力取决于时间：

- 时间**越长**，作用力**越小**：屈膝、泡沫包装、安全气囊、软垫、汽车溃缩区；
- 时间**越短**，作用力**越大**：锤子、冲床、坚硬的地面。

> **注意。** 缓冲并不减小动量的变化量和冲量，物体照样停下。它只是把同样的冲量分摊到更长的时间里。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      cushionCats,
      cushionCases,
      t(
        "With the same $\\Delta p$, ask whether the arrangement lengthens or shortens the time of the stop.",
        "在 $\\Delta p$ 相同时，看这种做法是延长还是缩短了停下的时间。",
      ),
    ),
};

/** landings are a body's mass in kg, the height it falls from and the height it rebounds to in m, and the contact time in s. */
const landings = [
  [0.5, 1.8, 1.25, 0.1],
  [0.2, 0.8, 0.45, 0.05],
  [60, 0.8, 0, 0.2],
  [60, 0.8, 0, 1],
  [0.1, 5, 3.2, 0.02],
  [2, 1.25, 0, 0.05],
  [0.4, 3.2, 1.8, 0.1],
  [50, 1.8, 0, 0.5],
  [0.6, 0.45, 0.2, 0.04],
  [1, 5, 0, 0.1],
  [0.3, 1.25, 0.8, 0.06],
  [70, 0.45, 0, 0.3],
] as const;

const landingForce: KnowledgePointDef = {
  id: "average-force-on-landing",
  title: t("Average force on landing", "落地时的平均作用力"),
  explanation: t(
    `A body falls from height $h_1$, hits the floor at $v_1 = \\sqrt{2gh_1}$ and leaves it at $v_2 = \\sqrt{2gh_2}$ (or stays, $v_2 = 0$). During the contact time $\\Delta t$ **two** forces act: the floor's force $F$ up and the weight $mg$ down. Taking up as positive,

$$(F - mg)\\Delta t = mv_2 - (-mv_1) \\quad\\Rightarrow\\quad F = \\frac{m(v_1 + v_2)}{\\Delta t} + mg.$$

> **Watch out.** Two traps: the change of momentum on a rebound is $m(v_1 + v_2)$, not $m(v_1 - v_2)$, as the velocity reverses; and the floor's force must also hold up the weight, so add $mg$. Leave $mg$ out only when $\\Delta t$ is so short that $mg$ is tiny beside $F$.`,
    `物体从高 $h_1$ 处落下，以 $v_1 = \\sqrt{2gh_1}$ 撞地，以 $v_2 = \\sqrt{2gh_2}$ 弹起（或停住，$v_2 = 0$）。在接触时间 $\\Delta t$ 内，物体受**两个**力：地面向上的作用力 $F$ 和向下的重力 $mg$。取向上为正方向，

$$(F - mg)\\Delta t = mv_2 - (-mv_1) \\quad\\Rightarrow\\quad F = \\frac{m(v_1 + v_2)}{\\Delta t} + mg.$$

> **注意。** 有两个陷阱：反弹时速度反向，动量的变化量是 $m(v_1 + v_2)$，不是 $m(v_1 - v_2)$；地面的力还要支撑重力，所以要加上 $mg$。只有当 $\\Delta t$ 极短、$mg$ 比 $F$ 小得多时才可忽略重力。`,
  ),
  generate(rng) {
    const [mm, h1n, h2n, dtn] = rng.cycle(landings);
    const [m, h1, h2, dt] = [n(mm), n(h1n), n(h2n), n(dtn)];
    const v1 = sqrtQ(g10.mul(h1).mul(n(2)));
    const v2 = sqrtQ(g10.mul(h2).mul(n(2)));
    const W = m.mul(g10);
    const dp = m.mul(v1.add(v2));
    const F = dp.div(dt).add(W);
    const person = mm >= 50;
    const prompt = person
      ? t(
          `A person of mass $${qty(m, "kg")}$ jumps down from a height of $${qty(h1, "m")}$ and lands on the ground, taking $${qty(dt, "s")}$ to stop. What is the ground's average force on the person? ($g = 10\\ \\mathrm{m/s^2}$.)`,
          `质量为 $${qty(m, "kg")}$ 的人从 $${qty(h1, "m")}$ 高处跳下，落地后经 $${qty(dt, "s")}$ 停下。地面对人的平均作用力是多大？（$g = 10\\ \\mathrm{m/s^2}$。）`,
        )
      : h2n === 0
        ? t(
            `A ball of mass $${qty(m, "kg")}$ falls from a height of $${qty(h1, "m")}$ onto the floor and stops without bouncing, the contact lasting $${qty(dt, "s")}$. What is the floor's average force on the ball? ($g = 10\\ \\mathrm{m/s^2}$.)`,
            `质量为 $${qty(m, "kg")}$ 的球从 $${qty(h1, "m")}$ 高处落到地面上，没有反弹，与地面接触 $${qty(dt, "s")}$。地面对球的平均作用力是多大？（$g = 10\\ \\mathrm{m/s^2}$。）`,
          )
        : t(
            `A ball of mass $${qty(m, "kg")}$ falls from a height of $${qty(h1, "m")}$ onto the floor and bounces back up to $${qty(h2, "m")}$, the contact lasting $${qty(dt, "s")}$. What is the floor's average force on the ball? ($g = 10\\ \\mathrm{m/s^2}$; ignore air resistance.)`,
            `质量为 $${qty(m, "kg")}$ 的球从 $${qty(h1, "m")}$ 高处落到地面，反弹到 $${qty(h2, "m")}$ 高处，与地面接触 $${qty(dt, "s")}$。地面对球的平均作用力是多大？（$g = 10\\ \\mathrm{m/s^2}$，不计空气阻力。）`,
          );
    const mistakes = [
      { value: dp.div(dt), why: t("The floor must also hold up the weight: add $mg$.", "地面还要支撑重力，要加上 $mg$。") },
      {
        value: dp.div(dt).sub(W),
        why: t(
          "Up is positive: $F - mg = \\frac{\\Delta p}{\\Delta t}$, so $F$ is $\\frac{\\Delta p}{\\Delta t}$ **plus** $mg$.",
          "取向上为正：$F - mg = \\frac{\\Delta p}{\\Delta t}$，所以 $F$ 等于 $\\frac{\\Delta p}{\\Delta t}$ **加** $mg$。",
        ),
      },
      ...(h2n === 0
        ? []
        : [
            {
              value: m.mul(v1.sub(v2)).div(dt).add(W),
              why: t(
                "The velocity reverses, so the change is $m(v_1 + v_2)$, not $m(v_1 - v_2)$.",
                "速度反向了，动量的变化量是 $m(v_1 + v_2)$，不是 $m(v_1 - v_2)$。",
              ),
            },
          ]),
    ];
    return quantityProblem({
      prompt,
      answer: F,
      unit: "N",
      sigFigs: 3,
      mistakes,
      solution: withCheck(
        t(
          `Arriving speed $v_1 = \\sqrt{2gh_1} = \\sqrt{2 \\times 10 \\times ${show(h1)}} = ${qty(v1, "m/s")}$${h2n === 0 ? ", leaving speed $0$" : `; leaving speed $v_2 = \\sqrt{2 \\times 10 \\times ${show(h2)}} = ${qty(v2, "m/s")}$`}.

Taking up as positive, $(F - mg)\\Delta t = m(v_1 + v_2)$:

$$F = \\frac{${show(m)} \\times ${show(v1.add(v2))}}{${show(dt)}} + ${show(W)} = ${show(dp.div(dt))} + ${show(W)} = ${qty(F, "N")}.$$`,
          `落地速度 $v_1 = \\sqrt{2gh_1} = \\sqrt{2 \\times 10 \\times ${show(h1)}} = ${qty(v1, "m/s")}$${h2n === 0 ? "，离地速度为 $0$" : `，离地速度 $v_2 = \\sqrt{2 \\times 10 \\times ${show(h2)}} = ${qty(v2, "m/s")}$`}。

取向上为正方向，$(F - mg)\\Delta t = m(v_1 + v_2)$：

$$F = \\frac{${show(m)} \\times ${show(v1.add(v2))}}{${show(dt)}} + ${show(W)} = ${show(dp.div(dt))} + ${show(W)} = ${qty(F, "N")}.$$`,
        ),
        t(
          `The net upward impulse is $(${show(F)} - ${show(W)}) \\times ${show(dt)} = ${show(dp)}\\ \\mathrm{N\\cdot s}$, equal to the change of momentum $${show(m)} \\times ${show(v1.add(v2))}$. ✓`,
          `合力的冲量为 $(${show(F)} - ${show(W)}) \\times ${show(dt)} = ${show(dp)}\\ \\mathrm{N\\cdot s}$，等于动量的变化量 $${show(m)} \\times ${show(v1.add(v2))}$。✓`,
        ),
      ),
    });
  },
};

/** streams are a fluid (water or wind), the area it strikes in cm² for water or m² for wind, and its speed in m/s. */
const streams = [
  ["water", 2, 10],
  ["wind", 2, 10],
  ["water", 1, 20],
  ["wind", 1.5, 20],
  ["water", 0.5, 30],
  ["wind", 4, 15],
  ["water", 4, 5],
  ["wind", 3, 25],
  ["water", 3, 12],
  ["wind", 0.5, 40],
  ["water", 10, 8],
  ["wind", 2.5, 12],
] as const;

const streamForce: KnowledgePointDef = {
  id: "force-of-a-stream",
  title: t("Force of a stream on a wall", "流体对墙的冲击力"),
  explanation: t(
    `A stream of density $\\rho$ and cross-section $S$ hits a wall at speed $v$ and stops (spreading sideways). Take the fluid that arrives in time $\\Delta t$: a column $v\\Delta t$ long, of mass $\\Delta m = \\rho S v \\Delta t$. The wall stops it, so by the momentum theorem

$$F\\Delta t = \\Delta m\\, v = \\rho S v^{2} \\Delta t \\quad\\Rightarrow\\quad F = \\rho S v^{2}.$$

By Newton's third law the stream pushes the wall with the same force.

> **Watch out.** The speed appears **twice**: once in how much fluid arrives each second, $\\rho S v$, and once in how much momentum each kilogram brings. Doubling the speed makes the force four times as large.`,
    `密度为 $\\rho$、横截面积为 $S$ 的流体以速度 $v$ 冲到墙上后停下（向四周散开）。取 $\\Delta t$ 时间内到达的流体：长为 $v\\Delta t$ 的柱体，质量 $\\Delta m = \\rho S v \\Delta t$。墙使它停下，由动量定理

$$F\\Delta t = \\Delta m\\, v = \\rho S v^{2} \\Delta t \\quad\\Rightarrow\\quad F = \\rho S v^{2}.$$

由牛顿第三定律，流体对墙的作用力与此等大。

> **注意。** 速度出现**两次**：一次决定每秒到达的流体质量 $\\rho S v$，一次决定每千克流体带来的动量。速度加倍，作用力变为四倍。`,
  ),
  generate(rng) {
    const [kind, an, vn] = rng.cycle(streams);
    const v = n(vn);
    const water = kind === "water";
    const rho = water ? n(1000) : n("1.3");
    const S = water ? n(an).div(n(10000)) : n(an);
    const F = rho.mul(S).mul(v).mul(v);
    const prompt = water
      ? t(
          `A water jet of cross-section $${show(n(an))}\\ \\mathrm{cm^{2}}$ hits a wall at $${qty(v, "m/s")}$ and the water then runs down the wall with no speed away from it. What force does the jet exert on the wall? (Density of water $1.0 \\times 10^{3}\\ \\mathrm{kg/m^{3}}$.)`,
          `横截面积为 $${show(n(an))}\\ \\mathrm{cm^{2}}$ 的水柱以 $${qty(v, "m/s")}$ 的速度垂直冲到墙上，之后水沿墙流下，离开墙面方向的速度为零。水柱对墙的冲击力是多大？（水的密度为 $1.0 \\times 10^{3}\\ \\mathrm{kg/m^{3}}$。）`,
        )
      : t(
          `A wind of $${qty(v, "m/s")}$ blows straight at a sign of area $${show(S)}\\ \\mathrm{m^{2}}$. Assuming the air hitting the sign is brought to rest, what force does the wind exert on it? (Density of air $1.3\\ \\mathrm{kg/m^{3}}$.)`,
          `风速为 $${qty(v, "m/s")}$ 的风垂直吹向面积为 $${show(S)}\\ \\mathrm{m^{2}}$ 的广告牌。设吹到牌上的空气速度都减为零，风对广告牌的作用力是多大？（空气的密度为 $1.3\\ \\mathrm{kg/m^{3}}$。）`,
        );
    const perSec = rho.mul(S).mul(v);
    return quantityProblem({
      prompt,
      answer: F,
      unit: "N",
      sigFigs: 3,
      mistakes: [
        {
          value: perSec,
          why: t(
            "That is the mass arriving each second; multiply by $v$ for the momentum it brings.",
            "那是每秒到达的质量，还要乘以 $v$ 才是它带来的动量。",
          ),
        },
        {
          value: F.div(n(2)),
          why: t(
            "There is no $\\frac{1}{2}$: this is momentum, $\\rho S v \\cdot v$, not kinetic energy.",
            "这里没有 $\\frac{1}{2}$：算的是动量 $\\rho S v \\cdot v$，不是动能。",
          ),
        },
        {
          value: F.mul(n(2)),
          why: t("The fluid stops; it would be doubled only if it bounced straight back.", "流体是停下，只有原速弹回时才加倍。"),
        },
      ],
      solution: withCheck(
        t(
          `${water ? `$S = ${show(n(an))}\\ \\mathrm{cm^{2}} = ${show(S)}\\ \\mathrm{m^{2}}$. ` : ""}Mass arriving each second: $\\rho S v = ${show(rho)} \\times ${show(S)} \\times ${show(v)} = ${show(perSec)}\\ \\mathrm{kg/s}$.

Each kilogram loses momentum $v$, so $F = \\rho S v^{2} = ${show(perSec)} \\times ${show(v)} ${approx(F, 3)} ${qty(F, "N", 3)}$.`,
          `${water ? `$S = ${show(n(an))}\\ \\mathrm{cm^{2}} = ${show(S)}\\ \\mathrm{m^{2}}$。` : ""}每秒到达的质量：$\\rho S v = ${show(rho)} \\times ${show(S)} \\times ${show(v)} = ${show(perSec)}\\ \\mathrm{kg/s}$。

每千克流体失去的动量为 $v$，所以 $F = \\rho S v^{2} = ${show(perSec)} \\times ${show(v)} ${approx(F, 3)} ${qty(F, "N", 3)}$。`,
        ),
        t(
          `Units: $\\mathrm{kg/m^{3}} \\times \\mathrm{m^{2}} \\times \\mathrm{m^{2}/s^{2}} = \\mathrm{kg\\cdot m/s^{2}} = \\mathrm{N}$, a force. ✓`,
          `单位：$\\mathrm{kg/m^{3}} \\times \\mathrm{m^{2}} \\times \\mathrm{m^{2}/s^{2}} = \\mathrm{kg\\cdot m/s^{2}} = \\mathrm{N}$，是力的单位。✓`,
        ),
      ),
    });
  },
};

/** applyingTheMomentumTheorem teaches cushioning, the average force on landing with the weight included, and the force of a stream. */
export const applyingTheMomentumTheorem: TopicDef = {
  id: "applying-the-momentum-theorem",
  title: t("Applying the Momentum Theorem", "动量定理的应用"),
  summary: t(
    "Explain cushioning by the time of impact, find the average force on a landing body with its weight included, and find the force of a stream of water or wind.",
    "用作用时间解释缓冲，求落地时含重力在内的平均作用力，求水流或风的冲击力。",
  ),
  strand: "mechanics",
  prerequisites: ["impulse"],
  encompasses: [],
  intro: t(
    `Drop an egg onto a pillow and it survives; drop it onto the floor and it breaks. In both cases it arrives with the same momentum and ends with none, so the impulse on it is the same. What differs is the time.

The momentum theorem, $F\\Delta t = \\Delta p$, turns this into numbers. A long stop means a small force; a short one, a large force. That is why we bend our knees on landing and why hammers are hard.

The same theorem handles forces that act on a body while it stops, where the weight must be counted too, and the steady push of a stream of water or a wind, where fluid arrives and stops continuously.`,
    `鸡蛋掉在枕头上完好无损，掉在地板上就碎了。两种情况下，鸡蛋到达时动量相同，最后都变为零，受到的冲量一样。不同的是时间。

动量定理 $F\\Delta t = \\Delta p$ 把这一点变成了数量关系：停下的时间长，力就小；时间短，力就大。所以落地时要屈膝，锤子要做得坚硬。

同一定理还能处理物体停下过程中的作用力（这时要把重力算进去），以及水流、风这种流体源源不断到达又停下所产生的持续推力。`,
  ),
  knowledgePoints: [cushioning, landingForce, streamForce],
};

// A person walking on a boat

/** boats are the person's and the boat's masses in kg, the boat's length in m, and whether the boat's or the person's displacement is asked. */
const boats = [
  [60, 120, 3, "boat"],
  [60, 240, 4, "person"],
  [50, 200, 5, "boat"],
  [80, 320, 5, "person"],
  [70, 140, 6, "boat"],
  [60, 90, 4, "person"],
  [45, 180, 2.5, "boat"],
  [75, 300, 3, "person"],
  [50, 150, 4, "boat"],
  [65, 195, 4, "person"],
  [40, 160, 6, "boat"],
  [55, 220, 6, "person"],
] as const;

const walkerOnBoat: KnowledgePointDef = {
  id: "boat-moved-by-a-walker",
  title: t("A boat moved by a walker", "人在船上走动时船的位移"),
  explanation: t(
    `A person of mass $m$ walks from one end of a boat of mass $M$ and length $L$ to the other, on still water with no resistance. The total momentum stays zero, so at every moment $mv_{\\text{person}} = Mv_{\\text{boat}}$, and over the whole walk the displacements (relative to the water) obey

$$m x_{\\text{person}} = M x_{\\text{boat}}, \\qquad x_{\\text{person}} + x_{\\text{boat}} = L.$$

So $x_{\\text{boat}} = \\frac{m}{m + M}L$ and $x_{\\text{person}} = \\frac{M}{m + M}L$, in opposite directions. The centre of mass of person and boat does not move.

> **Watch out.** $L$ is how far the person moves **relative to the boat**; the two displacements relative to the water add up to $L$. The lighter body moves farther.`,
    `质量为 $m$ 的人从质量为 $M$、长为 $L$ 的船的一端走到另一端，水面静止，不计水的阻力。系统总动量始终为零，所以每一时刻 $mv_{\\text{人}} = Mv_{\\text{船}}$，整个过程中相对水面的位移满足

$$m x_{\\text{人}} = M x_{\\text{船}}, \\qquad x_{\\text{人}} + x_{\\text{船}} = L.$$

所以 $x_{\\text{船}} = \\frac{m}{m + M}L$，$x_{\\text{人}} = \\frac{M}{m + M}L$，方向相反。人和船的质心位置不变。

> **注意。** $L$ 是人**相对于船**走过的距离；人和船相对水面的位移之和才等于 $L$。质量小的一方移动得远。`,
  ),
  generate(rng) {
    const [mn, Mn, Ln, ask] = rng.cycle(boats);
    const [m, M, L] = [n(mn), n(Mn), n(Ln)];
    const xb = m.mul(L).div(m.add(M));
    const xp = M.mul(L).div(m.add(M));
    const head = t(
      `A person of mass $${qty(m, "kg")}$ stands at one end of a boat of mass $${qty(M, "kg")}$ and length $${qty(L, "m")}$, at rest on still water. The person walks to the other end. Ignoring the water's resistance,`,
      `质量为 $${qty(m, "kg")}$ 的人站在静止于水面的船的一端，船的质量为 $${qty(M, "kg")}$、长为 $${qty(L, "m")}$。人走到船的另一端。不计水的阻力，`,
    );
    const boat = ask === "boat";
    return quantityProblem({
      prompt: boat
        ? t(`${head.en} how far does the boat move?`, `${head["zh-CN"]}船移动了多远？`)
        : t(`${head.en} how far does the person move relative to the water?`, `${head["zh-CN"]}人相对水面移动了多远？`),
      answer: boat ? xb : xp,
      unit: "m",
      sigFigs: 3,
      mistakes: [
        {
          value: boat ? m.mul(L).div(M) : L,
          why: boat
            ? t("The two displacements add to $L$: divide by $m + M$, not by $M$.", "两个位移之和为 $L$：要除以 $m + M$，而不是 $M$。")
            : t("$L$ is the walk relative to the boat; the boat moved back meanwhile.", "$L$ 是人相对船走的距离，同时船向后退了。"),
        },
        {
          value: boat ? xp : xb,
          why: boat
            ? t("That is the person's displacement; the heavier boat moves less.", "那是人的位移，较重的船移动得少。")
            : t("That is the boat's displacement; the lighter person moves farther.", "那是船的位移，较轻的人移动得远。"),
        },
      ],
      solution: withCheck(
        t(
          `Momentum stays zero, so $m x_{\\text{person}} = M x_{\\text{boat}}$, and $x_{\\text{person}} + x_{\\text{boat}} = L$.

${boat ? `$x_{\\text{boat}} = \\frac{m}{m + M}L = \\frac{${show(m)}}{${show(m.add(M))}} \\times ${show(L)} = ${qty(xb, "m", 3)}$.` : `$x_{\\text{person}} = \\frac{M}{m + M}L = \\frac{${show(M)}}{${show(m.add(M))}} \\times ${show(L)} = ${qty(xp, "m", 3)}$.`}`,
          `动量始终为零，$m x_{\\text{人}} = M x_{\\text{船}}$，且 $x_{\\text{人}} + x_{\\text{船}} = L$。

${boat ? `$x_{\\text{船}} = \\frac{m}{m + M}L = \\frac{${show(m)}}{${show(m.add(M))}} \\times ${show(L)} = ${qty(xb, "m", 3)}$。` : `$x_{\\text{人}} = \\frac{M}{m + M}L = \\frac{${show(M)}}{${show(m.add(M))}} \\times ${show(L)} = ${qty(xp, "m", 3)}$。`}`,
        ),
        t(
          `$${show(m)} \\times ${show(xp, 3)} = ${show(M)} \\times ${show(xb, 3)}$, and $${show(xp, 3)} + ${show(xb, 3)} = ${show(L)}$. ✓`,
          `$${show(m)} \\times ${show(xp, 3)} = ${show(M)} \\times ${show(xb, 3)}$，且 $${show(xp, 3)} + ${show(xb, 3)} = ${show(L)}$。✓`,
        ),
      ),
    });
  },
};

/** balloons are the balloon's and the person's masses in kg, a height or climb in m, and whether the rope's length or the balloon's drop is asked. */
const balloons = [
  [240, 60, 20, "rope"],
  [240, 60, 10, "drop"],
  [300, 60, 15, "rope"],
  [180, 60, 12, "drop"],
  [200, 50, 16, "rope"],
  [320, 80, 5, "drop"],
  [450, 50, 27, "rope"],
  [200, 50, 15, "drop"],
  [280, 70, 24, "rope"],
  [350, 70, 6, "drop"],
  [150, 50, 12, "rope"],
  [140, 60, 10, "drop"],
] as const;

const balloonLadder: KnowledgePointDef = {
  id: "climbing-a-rope-ladder-from-a-balloon",
  title: t("Climbing a rope ladder from a balloon", "气球下的绳梯"),
  explanation: t(
    `A balloon of mass $M$ hovers at rest with a person of mass $m$ on its rope ladder; the net external force on the pair is zero. When the person climbs, the balloon moves the other way, and as for a person on a boat

$$m x_{\\text{person}} = M x_{\\text{balloon}}.$$

- Climbing a length $l$ **along the ladder**: $x_{\\text{person}} + x_{\\text{balloon}} = l$, so the balloon drops $\\frac{m}{M + m}l$.
- Climbing **down** to reach the ground from a height $h$: the person goes down $h$ while the balloon rises $\\frac{m}{M}h$, so the ladder must be $L = h + \\frac{m}{M}h = \\frac{M + m}{M}h$ long.

> **Watch out.** A ladder just $h$ long is too short: as the person climbs down, the balloon (and the ladder's end) rises.`,
    `质量为 $M$ 的气球静止悬浮，绳梯上有质量为 $m$ 的人，系统所受合外力为零。人沿绳梯爬动时，气球向相反方向运动，与人船模型一样

$$m x_{\\text{人}} = M x_{\\text{球}}.$$

- 人**沿绳梯**爬过 $l$：$x_{\\text{人}} + x_{\\text{球}} = l$，气球下降 $\\frac{m}{M + m}l$。
- 人从高 $h$ 处沿绳梯**下到地面**：人下降 $h$，气球上升 $\\frac{m}{M}h$，绳梯至少长 $L = h + \\frac{m}{M}h = \\frac{M + m}{M}h$。

> **注意。** 绳梯只有 $h$ 长是不够的：人往下爬时，气球（和绳梯的下端）在上升。`,
  ),
  generate(rng) {
    const [Mn, mn, hn, ask] = rng.cycle(balloons);
    const [M, m, h] = [n(Mn), n(mn), n(hn)];
    if (ask === "rope") {
      const L = M.add(m).mul(h).div(M);
      return quantityProblem({
        prompt: t(
          `A balloon of mass $${qty(M, "kg")}$ hovers at rest with a person of mass $${qty(m, "kg")}$ on a light rope ladder hanging from it, the person $${qty(h, "m")}$ above the ground. The person wants to climb down the ladder to the ground. Ignoring air resistance, how long must the ladder be at least?`,
          `质量为 $${qty(M, "kg")}$ 的气球静止悬浮在空中，下面挂着轻绳梯，质量为 $${qty(m, "kg")}$ 的人站在绳梯上，离地 $${qty(h, "m")}$。人想沿绳梯爬到地面。不计空气阻力，绳梯至少多长？`,
        ),
        answer: L,
        unit: "m",
        sigFigs: 3,
        mistakes: [
          {
            value: h,
            why: t(
              "The balloon rises as the person climbs down, carrying the ladder's end up.",
              "人往下爬时气球上升，绳梯下端也随之上升。",
            ),
          },
          {
            value: M.mul(h).div(M.add(m)),
            why: t("The person must go down the whole $h$; it is the ladder that is longer.", "人要下降整整 $h$，是绳梯要比 $h$ 长。"),
          },
        ],
        solution: withCheck(
          t(
            `The person goes down $h = ${qty(h, "m")}$; the balloon rises $x$ with $mh = Mx$, so $x = \\frac{${show(m)} \\times ${show(h)}}{${show(M)}} = ${qty(L.sub(h), "m", 3)}$.

The ladder must span both: $L = ${show(h)} + ${show(L.sub(h), 3)} = ${qty(L, "m", 3)}$.`,
            `人下降 $h = ${qty(h, "m")}$，气球上升 $x$，由 $mh = Mx$ 得 $x = \\frac{${show(m)} \\times ${show(h)}}{${show(M)}} = ${qty(L.sub(h), "m", 3)}$。

绳梯要覆盖两段：$L = ${show(h)} + ${show(L.sub(h), 3)} = ${qty(L, "m", 3)}$。`,
          ),
          t(
            `$\\frac{M + m}{M}h = \\frac{${show(M.add(m))}}{${show(M)}} \\times ${show(h)} = ${show(L, 3)}\\ \\mathrm{m}$, a little more than $h$ since the balloon is heavier. ✓`,
            `$\\frac{M + m}{M}h = \\frac{${show(M.add(m))}}{${show(M)}} \\times ${show(h)} = ${show(L, 3)}\\ \\mathrm{m}$，比 $h$ 稍长，因为气球比人重。✓`,
          ),
        ),
      });
    }
    const drop = m.mul(h).div(M.add(m));
    return quantityProblem({
      prompt: t(
        `A balloon of mass $${qty(M, "kg")}$ hovers at rest with a person of mass $${qty(m, "kg")}$ on a light rope ladder below it. The person climbs $${qty(h, "m")}$ up along the ladder. Ignoring air resistance, how far does the balloon move down?`,
        `质量为 $${qty(M, "kg")}$ 的气球静止悬浮，下面轻绳梯上有质量为 $${qty(m, "kg")}$ 的人。人沿绳梯向上爬了 $${qty(h, "m")}$。不计空气阻力，气球下降了多少？`,
      ),
      answer: drop,
      unit: "m",
      sigFigs: 3,
      mistakes: [
        {
          value: m.mul(h).div(M),
          why: t(
            "The climb along the ladder is the sum of both displacements: divide by $M + m$.",
            "沿绳梯爬的距离是两者位移之和：要除以 $M + m$。",
          ),
        },
        {
          value: M.mul(h).div(M.add(m)),
          why: t("That is how far the person rises; the heavier balloon moves less.", "那是人上升的距离，较重的气球移动得少。"),
        },
      ],
      solution: withCheck(
        t(
          `With $m x_{\\text{person}} = M x_{\\text{balloon}}$ and $x_{\\text{person}} + x_{\\text{balloon}} = ${show(h)}\\ \\mathrm{m}$:

$$x_{\\text{balloon}} = \\frac{m}{M + m}l = \\frac{${show(m)}}{${show(M.add(m))}} \\times ${show(h)} = ${qty(drop, "m", 3)}.$$`,
          `由 $m x_{\\text{人}} = M x_{\\text{球}}$ 及 $x_{\\text{人}} + x_{\\text{球}} = ${show(h)}\\ \\mathrm{m}$：

$$x_{\\text{球}} = \\frac{m}{M + m}l = \\frac{${show(m)}}{${show(M.add(m))}} \\times ${show(h)} = ${qty(drop, "m", 3)}.$$`,
        ),
        t(
          `The person rises $${show(h.sub(drop), 3)}\\ \\mathrm{m}$, and $${show(m)} \\times ${show(h.sub(drop), 3)} = ${show(M)} \\times ${show(drop, 3)}$. ✓`,
          `人上升 $${show(h.sub(drop), 3)}\\ \\mathrm{m}$，$${show(m)} \\times ${show(h.sub(drop), 3)} = ${show(M)} \\times ${show(drop, 3)}$。✓`,
        ),
      ),
    });
  },
};

/** wedges are the block's and the wedge's masses in kg, the wedge's base in m, and whether the wedge's or the block's horizontal displacement is asked. */
const wedges = [
  [1, 3, 0.8, "wedge"],
  [2, 6, 1.2, "block"],
  [1, 4, 1, "wedge"],
  [0.5, 2, 1.5, "block"],
  [2, 8, 2, "wedge"],
  [1, 2, 0.9, "block"],
  [3, 9, 1.6, "wedge"],
  [1, 5, 1.2, "block"],
  [2, 3, 1, "wedge"],
  [0.4, 1.6, 0.5, "block"],
  [1.5, 4.5, 1.2, "wedge"],
  [2, 2, 1.6, "block"],
] as const;

const freeWedge: KnowledgePointDef = {
  id: "block-sliding-down-a-free-wedge",
  title: t("A block sliding down a free wedge", "物块沿可自由滑动的斜面下滑"),
  explanation: t(
    `A block of mass $m$ slides from the top of a wedge of mass $M$, whose base is $b$ long, to the bottom; the wedge sits on a **smooth** floor. No horizontal external force acts, so **horizontal** momentum stays zero (vertical momentum does not: the floor pushes up). Horizontally, as for a person on a boat,

$$m x_{\\text{block}} = M x_{\\text{wedge}}, \\qquad x_{\\text{block}} + x_{\\text{wedge}} = b,$$

so the wedge moves $\\frac{m}{M + m}b$ back and the block $\\frac{M}{M + m}b$ forward.

> **Watch out.** Only the horizontal direction is conserved here. The block moves $b$ horizontally **relative to the wedge**, not relative to the floor.`,
    `质量为 $m$ 的物块从质量为 $M$、底边长为 $b$ 的斜面体顶端滑到底端，斜面体放在**光滑**水平面上。系统水平方向不受外力，**水平方向**动量守恒且为零（竖直方向不守恒：地面有支持力）。水平方向与人船模型相同：

$$m x_{\\text{块}} = M x_{\\text{斜}}, \\qquad x_{\\text{块}} + x_{\\text{斜}} = b,$$

所以斜面体后退 $\\frac{m}{M + m}b$，物块向前移动 $\\frac{M}{M + m}b$。

> **注意。** 这里只有水平方向动量守恒。物块水平移动 $b$ 是**相对斜面体**的，不是相对地面的。`,
  ),
  generate(rng) {
    const [mn, Mn, bn, ask] = rng.cycle(wedges);
    const [m, M, b] = [n(mn), n(Mn), n(bn)];
    const xw = m.mul(b).div(M.add(m));
    const xk = M.mul(b).div(M.add(m));
    const wedge = ask === "wedge";
    const head = t(
      `A wedge of mass $${qty(M, "kg")}$ with a base $${qty(b, "m")}$ long rests on a smooth horizontal floor. A small block of mass $${qty(m, "kg")}$ is released at the top of its smooth slope and slides to the bottom.`,
      `质量为 $${qty(M, "kg")}$、底边长 $${qty(b, "m")}$ 的斜面体静止在光滑水平面上。质量为 $${qty(m, "kg")}$ 的小物块从光滑斜面顶端由静止释放，滑到底端。`,
    );
    return quantityProblem({
      prompt: wedge
        ? t(`${head.en} How far does the wedge move?`, `${head["zh-CN"]}斜面体移动了多远？`)
        : t(`${head.en} How far does the block move horizontally relative to the floor?`, `${head["zh-CN"]}物块相对地面的水平位移是多大？`),
      answer: wedge ? xw : xk,
      unit: "m",
      sigFigs: 3,
      mistakes: [
        {
          value: wedge ? m.mul(b).div(M) : b,
          why: wedge
            ? t("The two horizontal displacements add to $b$: divide by $M + m$.", "两个水平位移之和为 $b$：要除以 $M + m$。")
            : t("$b$ is relative to the wedge, which moved back.", "$b$ 是相对斜面体的，而斜面体向后移动了。"),
        },
        {
          value: wedge ? xk : xw,
          why: wedge
            ? t("That is the block's displacement; the heavier wedge moves less.", "那是物块的位移，较重的斜面体移动得少。")
            : t("That is the wedge's displacement.", "那是斜面体的位移。"),
        },
      ],
      solution: withCheck(
        t(
          `Horizontal momentum stays zero: $m x_{\\text{block}} = M x_{\\text{wedge}}$ with $x_{\\text{block}} + x_{\\text{wedge}} = ${show(b)}\\ \\mathrm{m}$.

${wedge ? `$x_{\\text{wedge}} = \\frac{m}{M + m}b = \\frac{${show(m)}}{${show(M.add(m))}} \\times ${show(b)} = ${qty(xw, "m", 3)}$.` : `$x_{\\text{block}} = \\frac{M}{M + m}b = \\frac{${show(M)}}{${show(M.add(m))}} \\times ${show(b)} = ${qty(xk, "m", 3)}$.`}`,
          `水平方向动量为零：$m x_{\\text{块}} = M x_{\\text{斜}}$，且 $x_{\\text{块}} + x_{\\text{斜}} = ${show(b)}\\ \\mathrm{m}$。

${wedge ? `$x_{\\text{斜}} = \\frac{m}{M + m}b = \\frac{${show(m)}}{${show(M.add(m))}} \\times ${show(b)} = ${qty(xw, "m", 3)}$。` : `$x_{\\text{块}} = \\frac{M}{M + m}b = \\frac{${show(M)}}{${show(M.add(m))}} \\times ${show(b)} = ${qty(xk, "m", 3)}$。`}`,
        ),
        t(
          `$${show(m)} \\times ${show(xk, 3)} = ${show(M)} \\times ${show(xw, 3)}$, and the two add to $${show(b)}\\ \\mathrm{m}$. ✓`,
          `$${show(m)} \\times ${show(xk, 3)} = ${show(M)} \\times ${show(xw, 3)}$，两者之和为 $${show(b)}\\ \\mathrm{m}$。✓`,
        ),
      ),
    });
  },
};

/** personAndBoat teaches the displacements of two bodies that push each other from rest: a walker on a boat, a climber on a balloon's ladder, and a block on a free wedge. */
export const personAndBoat: TopicDef = {
  id: "person-and-boat",
  title: t("A Person on a Boat", "人船模型"),
  summary: t(
    "Use zero total momentum to find how far a boat, a balloon or a wedge moves when a body on it moves, from the masses and the distance moved relative to it.",
    "由总动量为零，根据质量和相对移动的距离，求人在船上走、人在绳梯上爬、物块沿斜面下滑时各自的位移。",
  ),
  strand: "mechanics",
  prerequisites: ["explosions-and-recoil", "centre-of-mass"],
  encompasses: [],
  intro: t(
    `Step off a small rowing boat onto a jetty and the boat slides away under your foot. Walk along a boat floating free and it creeps the other way. This is recoil, spread out over a whole walk.

Two bodies that start at rest and push only on each other keep a total momentum of zero. At every moment their momenta are equal and opposite, so their displacements are in the inverse ratio of their masses: the heavy boat moves a little, the light person a lot.

The displacements must also fit together: the two of them add up to how far the person moved relative to the boat. These two facts settle every problem of this kind, from boats to balloons to blocks on wedges.`,
    `从小船跨上码头时，船会从脚下滑开；在自由漂浮的船上行走，船会向相反方向慢慢移动。这就是反冲，只是分散在整个行走过程中。

两个物体从静止开始，只有相互作用，总动量保持为零。每一时刻它们的动量等大反向，所以位移与质量成反比：重的船移动得少，轻的人移动得多。

两段位移还要拼得起来：它们之和等于人相对于船移动的距离。这两条就能解决这一类问题，从人船到气球，再到斜面上的物块。`,
  ),
  knowledgePoints: [walkerOnBoat, balloonLadder, freeWedge],
};

// Judging collisions

const outcomeCats = {
  yes: {
    name: t("Possible", "可能"),
    not: t(
      "Check all three conditions: momentum, kinetic energy, and whether the bodies could pass through each other.",
      "逐条检查三个条件：动量、动能、两物体能否互相穿过。",
    ),
  },
  no: {
    name: t("Impossible", "不可能"),
    not: t(
      "Momentum is conserved, kinetic energy does not increase, and the back body is not faster than the front one: all three hold.",
      "动量守恒、动能不增加、后面的物体不比前面的快：三条都满足。",
    ),
  },
} as const;

const outcomeCases: readonly Case<keyof typeof outcomeCats>[] = [
  {
    q: t(
      "Ball A ($1\\ \\mathrm{kg}$, $6\\ \\mathrm{m/s}$) hits ball B ($2\\ \\mathrm{kg}$) at rest. Afterwards both move on at $2\\ \\mathrm{m/s}$. Is this possible?",
      "A 球（$1\\ \\mathrm{kg}$，$6\\ \\mathrm{m/s}$）撞静止的 B 球（$2\\ \\mathrm{kg}$）。碰后两球都以 $2\\ \\mathrm{m/s}$ 向前运动。这可能吗？",
    ),
    k: "yes",
    reason: t(
      "Momentum $6 = 2 + 4$ ✓; kinetic energy falls from $18\\ \\mathrm{J}$ to $6\\ \\mathrm{J}$ ✓; they move together ✓: **possible**, a perfectly inelastic collision.",
      "动量 $6 = 2 + 4$ ✓；动能由 $18\\ \\mathrm{J}$ 减为 $6\\ \\mathrm{J}$ ✓；两球一起运动 ✓：**可能**，是完全非弹性碰撞。",
    ),
  },
  {
    q: t(
      "Ball A ($1\\ \\mathrm{kg}$, $6\\ \\mathrm{m/s}$) hits ball B ($2\\ \\mathrm{kg}$) at rest. Afterwards A moves at $-2\\ \\mathrm{m/s}$ and B at $4\\ \\mathrm{m/s}$. Is this possible?",
      "A 球（$1\\ \\mathrm{kg}$，$6\\ \\mathrm{m/s}$）撞静止的 B 球（$2\\ \\mathrm{kg}$）。碰后 A 的速度为 $-2\\ \\mathrm{m/s}$，B 为 $4\\ \\mathrm{m/s}$。这可能吗？",
    ),
    k: "yes",
    reason: t(
      "Momentum $-2 + 8 = 6$ ✓; kinetic energy $2 + 16 = 18\\ \\mathrm{J}$, unchanged ✓; A bounces back ✓: **possible**, an elastic collision.",
      "动量 $-2 + 8 = 6$ ✓；动能 $2 + 16 = 18\\ \\mathrm{J}$，不变 ✓；A 被弹回 ✓：**可能**，是弹性碰撞。",
    ),
  },
  {
    q: t(
      "Ball A ($1\\ \\mathrm{kg}$, $6\\ \\mathrm{m/s}$) hits ball B ($2\\ \\mathrm{kg}$) at rest. Afterwards A moves at $4\\ \\mathrm{m/s}$ and B at $1\\ \\mathrm{m/s}$, both forward. Is this possible?",
      "A 球（$1\\ \\mathrm{kg}$，$6\\ \\mathrm{m/s}$）撞静止的 B 球（$2\\ \\mathrm{kg}$）。碰后 A 以 $4\\ \\mathrm{m/s}$、B 以 $1\\ \\mathrm{m/s}$ 都向前运动。这可能吗？",
    ),
    k: "no",
    reason: t(
      "Momentum $4 + 2 = 6$ ✓ and energy $9\\ \\mathrm{J} < 18\\ \\mathrm{J}$ ✓, but A, behind, would be faster than B in front: it would pass through B. **Impossible.**",
      "动量 $4 + 2 = 6$ ✓，动能 $9\\ \\mathrm{J} < 18\\ \\mathrm{J}$ ✓，但在后面的 A 比前面的 B 快，A 要穿过 B。**不可能。**",
    ),
  },
  {
    q: t(
      "Ball A ($1\\ \\mathrm{kg}$, $6\\ \\mathrm{m/s}$) hits ball B ($2\\ \\mathrm{kg}$) at rest. Afterwards A moves at $-4\\ \\mathrm{m/s}$ and B at $5\\ \\mathrm{m/s}$. Is this possible?",
      "A 球（$1\\ \\mathrm{kg}$，$6\\ \\mathrm{m/s}$）撞静止的 B 球（$2\\ \\mathrm{kg}$）。碰后 A 的速度为 $-4\\ \\mathrm{m/s}$，B 为 $5\\ \\mathrm{m/s}$。这可能吗？",
    ),
    k: "no",
    reason: t(
      "Momentum $-4 + 10 = 6$ ✓, but kinetic energy $8 + 25 = 33\\ \\mathrm{J} > 18\\ \\mathrm{J}$: energy cannot appear from nothing. **Impossible.**",
      "动量 $-4 + 10 = 6$ ✓，但动能 $8 + 25 = 33\\ \\mathrm{J} > 18\\ \\mathrm{J}$，能量不能凭空增加。**不可能。**",
    ),
  },
  {
    q: t(
      "Ball A ($2\\ \\mathrm{kg}$, $3\\ \\mathrm{m/s}$) hits ball B ($1\\ \\mathrm{kg}$) at rest. Afterwards A moves at $1\\ \\mathrm{m/s}$ and B at $4\\ \\mathrm{m/s}$, both forward. Is this possible?",
      "A 球（$2\\ \\mathrm{kg}$，$3\\ \\mathrm{m/s}$）撞静止的 B 球（$1\\ \\mathrm{kg}$）。碰后 A 以 $1\\ \\mathrm{m/s}$、B 以 $4\\ \\mathrm{m/s}$ 都向前运动。这可能吗？",
    ),
    k: "yes",
    reason: t(
      "Momentum $2 + 4 = 6$ ✓; kinetic energy $1 + 8 = 9\\ \\mathrm{J}$, unchanged ✓; B ahead is faster ✓: **possible**, elastic.",
      "动量 $2 + 4 = 6$ ✓；动能 $1 + 8 = 9\\ \\mathrm{J}$，不变 ✓；前面的 B 更快 ✓：**可能**，是弹性碰撞。",
    ),
  },
  {
    q: t(
      "Ball A ($2\\ \\mathrm{kg}$, $3\\ \\mathrm{m/s}$) hits ball B ($1\\ \\mathrm{kg}$) at rest. Afterwards A moves at $2\\ \\mathrm{m/s}$ and B at $3\\ \\mathrm{m/s}$, both forward. Is this possible?",
      "A 球（$2\\ \\mathrm{kg}$，$3\\ \\mathrm{m/s}$）撞静止的 B 球（$1\\ \\mathrm{kg}$）。碰后 A 以 $2\\ \\mathrm{m/s}$、B 以 $3\\ \\mathrm{m/s}$ 都向前运动。这可能吗？",
    ),
    k: "no",
    reason: t(
      "Momentum before is $6$, after $4 + 3 = 7\\ \\mathrm{kg\\cdot m/s}$: not conserved. **Impossible.**",
      "碰前动量为 $6$，碰后为 $4 + 3 = 7\\ \\mathrm{kg\\cdot m/s}$，不守恒。**不可能。**",
    ),
  },
  {
    q: t(
      "Ball A ($1\\ \\mathrm{kg}$, $5\\ \\mathrm{m/s}$) hits an equal ball B at rest. Afterwards A stops and B moves at $5\\ \\mathrm{m/s}$. Is this possible?",
      "A 球（$1\\ \\mathrm{kg}$，$5\\ \\mathrm{m/s}$）撞静止的等质量 B 球。碰后 A 停下，B 以 $5\\ \\mathrm{m/s}$ 运动。这可能吗？",
    ),
    k: "yes",
    reason: t(
      "Momentum $5$ ✓; energy unchanged ✓; A stays behind ✓: **possible**, equal masses exchanging velocities.",
      "动量 $5$ ✓；动能不变 ✓；A 留在后面 ✓：**可能**，是等质量弹性碰撞交换速度。",
    ),
  },
  {
    q: t(
      "Ball A ($1\\ \\mathrm{kg}$, $5\\ \\mathrm{m/s}$) hits an equal ball B at rest. Afterwards A moves at $-1\\ \\mathrm{m/s}$ and B at $6\\ \\mathrm{m/s}$. Is this possible?",
      "A 球（$1\\ \\mathrm{kg}$，$5\\ \\mathrm{m/s}$）撞静止的等质量 B 球。碰后 A 的速度为 $-1\\ \\mathrm{m/s}$，B 为 $6\\ \\mathrm{m/s}$。这可能吗？",
    ),
    k: "no",
    reason: t(
      "Momentum $-1 + 6 = 5$ ✓, but kinetic energy $0.5 + 18 = 18.5\\ \\mathrm{J} > 12.5\\ \\mathrm{J}$. **Impossible.**",
      "动量 $-1 + 6 = 5$ ✓，但动能 $0.5 + 18 = 18.5\\ \\mathrm{J} > 12.5\\ \\mathrm{J}$。**不可能。**",
    ),
  },
  {
    q: t(
      "Ball A ($3\\ \\mathrm{kg}$, $4\\ \\mathrm{m/s}$) hits ball B ($1\\ \\mathrm{kg}$) at rest. Afterwards A moves at $1\\ \\mathrm{m/s}$ and B at $9\\ \\mathrm{m/s}$. Is this possible?",
      "A 球（$3\\ \\mathrm{kg}$，$4\\ \\mathrm{m/s}$）撞静止的 B 球（$1\\ \\mathrm{kg}$）。碰后 A 以 $1\\ \\mathrm{m/s}$、B 以 $9\\ \\mathrm{m/s}$ 运动。这可能吗？",
    ),
    k: "no",
    reason: t(
      "Momentum $3 + 9 = 12$ ✓, but kinetic energy $1.5 + 40.5 = 42\\ \\mathrm{J} > 24\\ \\mathrm{J}$. **Impossible**: even an elastic collision gives B only $6\\ \\mathrm{m/s}$.",
      "动量 $3 + 9 = 12$ ✓，但动能 $1.5 + 40.5 = 42\\ \\mathrm{J} > 24\\ \\mathrm{J}$。**不可能**：即使弹性碰撞，B 也只有 $6\\ \\mathrm{m/s}$。",
    ),
  },
  {
    q: t(
      "Ball A ($2\\ \\mathrm{kg}$, $6\\ \\mathrm{m/s}$) catches up with ball B ($4\\ \\mathrm{kg}$, $3\\ \\mathrm{m/s}$) moving the same way. Afterwards both move at $4\\ \\mathrm{m/s}$. Is this possible?",
      "A 球（$2\\ \\mathrm{kg}$，$6\\ \\mathrm{m/s}$）追上同向运动的 B 球（$4\\ \\mathrm{kg}$，$3\\ \\mathrm{m/s}$）。碰后两球都以 $4\\ \\mathrm{m/s}$ 运动。这可能吗？",
    ),
    k: "yes",
    reason: t(
      "Momentum $12 + 12 = 24 = 8 + 16$ ✓; kinetic energy falls from $54\\ \\mathrm{J}$ to $48\\ \\mathrm{J}$ ✓; same speed afterwards ✓: **possible**.",
      "动量 $12 + 12 = 24 = 8 + 16$ ✓；动能由 $54\\ \\mathrm{J}$ 减为 $48\\ \\mathrm{J}$ ✓；碰后速度相同 ✓：**可能**。",
    ),
  },
  {
    q: t(
      "Ball A ($2\\ \\mathrm{kg}$, $6\\ \\mathrm{m/s}$) catches up with ball B ($4\\ \\mathrm{kg}$, $3\\ \\mathrm{m/s}$) moving the same way. Afterwards A moves at $5\\ \\mathrm{m/s}$ and B at $3.5\\ \\mathrm{m/s}$. Is this possible?",
      "A 球（$2\\ \\mathrm{kg}$，$6\\ \\mathrm{m/s}$）追上同向运动的 B 球（$4\\ \\mathrm{kg}$，$3\\ \\mathrm{m/s}$）。碰后 A 以 $5\\ \\mathrm{m/s}$、B 以 $3.5\\ \\mathrm{m/s}$ 运动。这可能吗？",
    ),
    k: "no",
    reason: t(
      "Momentum $10 + 14 = 24$ ✓ and energy $49.5\\ \\mathrm{J} < 54\\ \\mathrm{J}$ ✓, but A behind is still faster than B: they would pass through. **Impossible.**",
      "动量 $10 + 14 = 24$ ✓，动能 $49.5\\ \\mathrm{J} < 54\\ \\mathrm{J}$ ✓，但后面的 A 仍比 B 快，要穿过 B。**不可能。**",
    ),
  },
  {
    q: t(
      "Two $1\\ \\mathrm{kg}$ balls move towards each other at $4\\ \\mathrm{m/s}$ each and collide head-on. Afterwards each moves back at $4\\ \\mathrm{m/s}$. Is this possible?",
      "两个 $1\\ \\mathrm{kg}$ 的球各以 $4\\ \\mathrm{m/s}$ 相向运动，正碰。碰后各以 $4\\ \\mathrm{m/s}$ 反向弹回。这可能吗？",
    ),
    k: "yes",
    reason: t(
      "Momentum $0$ before and after ✓; kinetic energy $16\\ \\mathrm{J}$ unchanged ✓; they move apart ✓: **possible**, elastic.",
      "碰前碰后动量都为 $0$ ✓；动能 $16\\ \\mathrm{J}$ 不变 ✓；两球分开 ✓：**可能**，是弹性碰撞。",
    ),
  },
];

const possibleOutcome: KnowledgePointDef = {
  id: "possible-or-impossible-collision",
  title: t("Possible or impossible collision", "碰撞结果是否可能"),
  explanation: t(
    `A proposed outcome of a collision must pass **three** tests:

1. **Momentum** is conserved: $m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'$.
2. **Kinetic energy** does not increase: $E_k' \\le E_k$ (equal only for an elastic collision).
3. The motion makes sense: if A hits B from behind and both then move the same way, A cannot be faster than B, $v_A' \\le v_B'$; A cannot pass through B.

> **Watch out.** Passing the momentum test is not enough. Many tempting outcomes conserve momentum but create kinetic energy, or leave the back body overtaking the front one.`,
    `一个碰撞结果要可能发生，必须通过**三项**检验：

1. **动量**守恒：$m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'$。
2. **动能**不增加：$E_k' \\le E_k$（只有弹性碰撞才相等）。
3. 运动情景合理：A 从后面撞 B，碰后若同向运动，A 不能比 B 快，$v_A' \\le v_B'$，A 不能穿过 B。

> **注意。** 只满足动量守恒是不够的。很多看似合理的结果动量守恒，却使动能增加，或者让后面的物体超过前面的。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      outcomeCats,
      outcomeCases,
      t(
        "Test momentum, then kinetic energy, then whether the back body ends up faster than the front one.",
        "依次检验动量、动能，以及后面的物体是否比前面的快。",
      ),
    ),
};

/** strikes are the moving ball's mass in kg and speed in m/s, the struck ball's mass in kg, and whether its least or greatest speed is asked. */
const strikes = [
  [1, 6, 2, "min"],
  [3, 4, 1, "max"],
  [2, 9, 1, "min"],
  [1, 10, 4, "max"],
  [4, 5, 1, "min"],
  [1, 6, 2, "max"],
  [2, 6, 4, "min"],
  [3, 10, 2, "max"],
  [1, 9, 2, "min"],
  [2, 7, 5, "max"],
  [5, 3, 1, "min"],
  [1, 12, 3, "max"],
] as const;

const speedRange: KnowledgePointDef = {
  id: "range-of-speeds-after-a-collision",
  title: t("Range of speeds after a collision", "碰后速度的范围"),
  explanation: t(
    `Ball A ($m_1$, speed $v_0$) hits ball B ($m_2$) at rest, head-on. B's speed afterwards depends on how much kinetic energy is lost, and lies between two extremes:

- **perfectly inelastic** (they stick, most energy lost): $v_B = \\frac{m_1}{m_1 + m_2}v_0$, the **least**;
- **elastic** (no energy lost): $v_B = \\frac{2m_1}{m_1 + m_2}v_0$, the **greatest**.

Every real collision gives a speed of B in between: $\\frac{m_1}{m_1 + m_2}v_0 \\le v_B \\le \\frac{2m_1}{m_1 + m_2}v_0$.

> **Watch out.** It is the **elastic** collision that gives the struck ball the most speed, exactly twice the perfectly inelastic speed, not the other way round.`,
    `A 球（质量 $m_1$，速度 $v_0$）与静止的 B 球（质量 $m_2$）正碰。B 碰后的速度取决于损失多少动能，介于两个极端之间：

- **完全非弹性碰撞**（粘在一起，损失动能最多）：$v_B = \\frac{m_1}{m_1 + m_2}v_0$，**最小**；
- **弹性碰撞**（不损失动能）：$v_B = \\frac{2m_1}{m_1 + m_2}v_0$，**最大**。

任何实际碰撞，B 的速度都在两者之间：$\\frac{m_1}{m_1 + m_2}v_0 \\le v_B \\le \\frac{2m_1}{m_1 + m_2}v_0$。

> **注意。** 使被碰球速度**最大**的是**弹性**碰撞，恰好是完全非弹性碰撞时的两倍，不要弄反。`,
  ),
  generate(rng) {
    const [m1n, v0n, m2n, ask] = rng.cycle(strikes);
    const [m1, v0, m2] = [n(m1n), n(v0n), n(m2n)];
    const lo = m1.mul(v0).div(m1.add(m2));
    const hi = lo.mul(n(2));
    const least = ask === "min";
    return quantityProblem({
      prompt: t(
        `Ball A of mass $${qty(m1, "kg")}$ moving at $${qty(v0, "m/s")}$ collides head-on with ball B of mass $${qty(m2, "kg")}$ at rest on a smooth surface. Whatever kind of collision it is, what is the ${least ? "least" : "greatest"} speed B can have afterwards?`,
        `光滑水平面上，质量为 $${qty(m1, "kg")}$ 的 A 球以 $${qty(v0, "m/s")}$ 的速度与静止的、质量为 $${qty(m2, "kg")}$ 的 B 球正碰。不论是哪种碰撞，B 碰后的速度${least ? "最小" : "最大"}是多少？`,
      ),
      answer: least ? lo : hi,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        {
          value: least ? hi : lo,
          why: least
            ? t(
                "That is the elastic speed, the greatest; the least comes when the balls stick.",
                "那是弹性碰撞的速度，是最大值；粘在一起时最小。",
              )
            : t(
                "That is the speed when they stick, the least; the elastic collision gives the most.",
                "那是粘在一起时的速度，是最小值；弹性碰撞时最大。",
              ),
        },
        {
          value: m1.mul(v0).div(m2),
          why: t("A keeps some momentum: share it as $m_1v_0 = m_1v_A + m_2v_B$.", "A 碰后仍有动量：$m_1v_0 = m_1v_A + m_2v_B$。"),
        },
        {
          value: v0,
          why: t(
            "B gets exactly $v_0$ only when the masses are equal and the collision is elastic.",
            "只有质量相等的弹性碰撞，B 才恰好得到 $v_0$。",
          ),
        },
      ],
      solution: withCheck(
        least
          ? t(
              `B is slowest when the balls stick (perfectly inelastic): $m_1v_0 = (m_1 + m_2)v$.

$$v_B = \\frac{${show(m1)} \\times ${show(v0)}}{${show(m1.add(m2))}} ${approx(lo, 3)} ${qty(lo, "m/s", 3)}.$$`,
              `两球粘在一起（完全非弹性碰撞）时 B 最慢：$m_1v_0 = (m_1 + m_2)v$。

$$v_B = \\frac{${show(m1)} \\times ${show(v0)}}{${show(m1.add(m2))}} ${approx(lo, 3)} ${qty(lo, "m/s", 3)}.$$`,
            )
          : t(
              `B is fastest when the collision is elastic: $v_B = \\frac{2m_1}{m_1 + m_2}v_0$.

$$v_B = \\frac{2 \\times ${show(m1)} \\times ${show(v0)}}{${show(m1.add(m2))}} ${approx(hi, 3)} ${qty(hi, "m/s", 3)}.$$`,
              `弹性碰撞时 B 最快：$v_B = \\frac{2m_1}{m_1 + m_2}v_0$。

$$v_B = \\frac{2 \\times ${show(m1)} \\times ${show(v0)}}{${show(m1.add(m2))}} ${approx(hi, 3)} ${qty(hi, "m/s", 3)}.$$`,
            ),
        t(
          `B's speed lies between $${show(lo, 3)}$ and $${show(hi, 3)}\\ \\mathrm{m/s}$; the upper end is twice the lower, as it should be. ✓`,
          `B 的速度在 $${show(lo, 3)}$ 与 $${show(hi, 3)}\\ \\mathrm{m/s}$ 之间，上限恰为下限的两倍。✓`,
        ),
      ),
    });
  },
};

/** swaps are the velocities of two equal balls before a head-on elastic collision in m/s, right positive, and which ball's velocity afterwards is asked. */
const swaps = [
  [5, -3, "A"],
  [6, 2, "B"],
  [4, -4, "A"],
  [8, 3, "A"],
  [3, -6, "B"],
  [2, -5, "A"],
  [7, -1, "B"],
  [9, 4, "B"],
  [4, -2, "A"],
  [6, -6, "B"],
  [5, 1, "A"],
  [10, -2, "B"],
] as const;

const equalSwap: KnowledgePointDef = {
  id: "equal-masses-exchange-velocities",
  title: t("Equal masses exchange velocities", "等质量弹性碰撞交换速度"),
  explanation: t(
    `In a head-on **elastic** collision between two **equal** masses, momentum and kinetic energy are both conserved:

$$v_A + v_B = v_A' + v_B', \\qquad v_A^{2} + v_B^{2} = v_A'^{2} + v_B'^{2}.$$

The only solution other than "no collision" is $v_A' = v_B$, $v_B' = v_A$: the balls **exchange velocities**. A moving ball hitting an equal one at rest stops dead, as in Newton's cradle.

> **Watch out.** Keep the signs. Two balls moving towards each other at $5$ and $-3\\ \\mathrm{m/s}$ end at $-3$ and $5\\ \\mathrm{m/s}$; they do not both bounce back at their own speeds unless those speeds were equal.`,
    `两个**等质量**的物体发生**弹性**正碰，动量和动能都守恒：

$$v_A + v_B = v_A' + v_B', \\qquad v_A^{2} + v_B^{2} = v_A'^{2} + v_B'^{2}.$$

除了"没有碰撞"那组解，唯一的解是 $v_A' = v_B$，$v_B' = v_A$：两球**交换速度**。运动的球撞上静止的等质量球后立即停下，就像牛顿摆那样。

> **注意。** 要带着正负号。以 $5$ 和 $-3\\ \\mathrm{m/s}$ 相向运动的两球，碰后分别为 $-3$ 和 $5\\ \\mathrm{m/s}$；只有原来速率相等时，才是各自以原速率弹回。`,
  ),
  generate(rng) {
    const [an, bn, ask] = rng.cycle(swaps);
    const [vA, vB] = [n(an), n(bn)];
    const after = ask === "A" ? vB : vA;
    const own = ask === "A" ? vA : vB;
    // The change of velocity is asked, so the prompt never states the answer.
    const ans = after.sub(own);
    const dir = (v: Q) => (v.cmp(Q.zero) > 0 ? t("to the right", "向右") : t("to the left", "向左"));
    return quantityProblem({
      prompt: t(
        `Two identical steel balls A and B move along a straight line on a smooth surface, A at $${qty(vA, "m/s")}$ and B at $${qty(vB, "m/s")}$ (right positive). They collide head-on and elastically. By how much does ball ${ask}'s velocity change in the collision, final minus initial, right positive?`,
        `两个完全相同的钢球 A、B 在光滑水平面上沿同一直线运动，A 的速度为 $${qty(vA, "m/s")}$，B 为 $${qty(vB, "m/s")}$（向右为正）。它们发生弹性正碰。碰撞中 ${ask} 球的速度变化量（末速度减初速度，向右为正）是多少？`,
      ),
      answer: ans,
      unit: "m/s",
      mistakes: [
        {
          value: vA.add(vB).div(n(2)).sub(own),
          why: t(
            "That is the change if they stuck together; an elastic collision loses no energy.",
            "那是粘在一起时的速度变化，弹性碰撞不损失动能。",
          ),
        },
        {
          value: own.neg().sub(own),
          why: t(
            "Each ball does not simply reverse its own velocity; equal masses swap velocities.",
            "不是各自把速度反向，等质量弹性碰撞是交换速度。",
          ),
        },
        {
          value: own.sub(after),
          why: t("The change is final minus initial, not the other way round.", "速度变化量是末速度减初速度，不能反过来。"),
        },
        { value: after, why: t("That is the velocity afterwards; subtract the velocity before.", "那是碰后的速度，还要减去碰前的速度。") },
      ],
      solution: withCheck(
        t(
          `Equal masses in an elastic head-on collision exchange velocities: $v_A' = v_B = ${show(vB)}\\ \\mathrm{m/s}$ and $v_B' = v_A = ${show(vA)}\\ \\mathrm{m/s}$.

So ball ${ask} ends at $${qty(after, "m/s")}$, ${dir(after).en}, and its velocity changes by

$$\\Delta v = ${show(after)} - (${show(own)}) = ${qty(ans, "m/s")}.$$`,
          `等质量弹性正碰交换速度：$v_A' = v_B = ${show(vB)}\\ \\mathrm{m/s}$，$v_B' = v_A = ${show(vA)}\\ \\mathrm{m/s}$。

所以 ${ask} 球碰后的速度为 $${qty(after, "m/s")}$，${dir(after)["zh-CN"]}，速度变化量为

$$\\Delta v = ${show(after)} - (${show(own)}) = ${qty(ans, "m/s")}.$$`,
        ),
        t(
          `Momentum: $${show(vA)} + (${show(vB)}) = ${show(vA.add(vB))}$ before and after; kinetic energy: $${show(vA.mul(vA))} + ${show(vB.mul(vB))}$ before and after (per $\\frac{m}{2}$). ✓`,
          `动量：碰前碰后都是 $${show(vA)} + (${show(vB)}) = ${show(vA.add(vB))}$；动能：碰前碰后都是 $${show(vA.mul(vA))} + ${show(vB.mul(vB))}$（乘以 $\\frac{m}{2}$）。✓`,
        ),
      ),
    });
  },
};

/** judgingCollisions teaches the three tests of a collision's outcome, the range of the struck body's speed, and the exchange of velocities between equal masses. */
export const judgingCollisions: TopicDef = {
  id: "judging-collisions",
  title: t("Judging Collisions", "碰撞的可能性"),
  summary: t(
    "Test whether a proposed collision can happen by momentum, kinetic energy and the motion, find the range of a struck ball's speed, and use the exchange of velocities between equal masses.",
    "用动量、动能和运动情景判断碰撞结果是否可能，求被碰球速度的范围，运用等质量弹性碰撞交换速度。",
  ),
  strand: "mechanics",
  prerequisites: ["elastic-and-inelastic-collisions"],
  encompasses: [],
  intro: t(
    `Momentum conservation gives one equation for a collision, but two unknown velocities come out of it. So a collision on its own does not settle the result: it depends on how much kinetic energy is lost.

That freedom has limits. Kinetic energy can be lost, never gained. Bodies cannot pass through each other. And momentum must balance. Any proposed outcome that breaks one of these rules cannot happen.

The limits also bracket the answer. A struck ball moves at least as fast as when the two stick together, and at most as fast as in an elastic collision; and two equal balls colliding elastically simply swap velocities.`,
    `动量守恒只给碰撞列出一个方程，碰后却有两个未知速度。所以仅凭碰撞本身不能确定结果，还要看损失了多少动能。

这种不确定是有限度的：动能只能减少，不能增加；物体不能互相穿过；动量必须守恒。违反任何一条的结果都不可能发生。

这些限度也给答案划出了范围：被碰球的速度不小于两球粘在一起时的速度，不大于弹性碰撞时的速度；两个等质量的球发生弹性碰撞，只是交换速度。`,
  ),
  knowledgePoints: [possibleOutcome, speedRange, equalSwap],
};

// The equation of simple harmonic motion

/** piTex writes a fraction of π, given as "p/q", in LaTeX. */
const piTex = (f: string): string =>
  ({
    "0": "0",
    "1/6": "\\frac{\\pi}{6}",
    "1/4": "\\frac{\\pi}{4}",
    "1/3": "\\frac{\\pi}{3}",
    "1/2": "\\frac{\\pi}{2}",
    "3/4": "\\frac{3\\pi}{4}",
    "1": "\\pi",
  })[f] ?? f;
/** piOf is the value of a fraction of π, given as "p/q", in units of π. */
const piOf = (f: string): number => {
  const [p, q] = f.split("/").map(Number);
  return (p ?? 0) / (q ?? 1);
};
/** fracPi writes a multiple of π, given in units of π, as a fraction in LaTeX. */
const fracPi = (x: number): string => {
  const d = [1, 2, 3, 4, 6, 12].find((q) => Math.abs(x * q - Math.round(x * q)) < 1e-9) ?? 1;
  const p = Math.round(x * d);
  const top = p === 1 ? "\\pi" : `${p}\\pi`;
  return d === 1 ? top : `\\frac{${top}}{${d}}`;
};
/** omegaTex writes kπ in LaTeX. */
const omegaTex = (k: number): string => (k === 1 ? "\\pi" : `${k}\\pi`);
/** shmTex writes x = A sin(kπt + φ) in cm. */
const shmTex = (A: number, k: number, phi: string): string =>
  `x = ${A}\\sin\\left(${omegaTex(k)} t${phi === "0" ? "" : ` + ${piTex(phi)}`}\\right)\\ \\mathrm{cm}`;

/** equations are the amplitude in cm, ω in units of π rad/s, the initial phase as a fraction of π, and whether the period or the frequency is asked. */
const equations = [
  [5, 4, "1/2", "T"],
  [10, 2, "1/6", "f"],
  [3, 8, "1/3", "T"],
  [6, 5, "1/4", "f"],
  [4, 10, "0", "T"],
  [8, 1, "1/2", "f"],
  [2, 20, "1", "T"],
  [12, 6, "1/3", "f"],
  [5, 0.5, "1/4", "T"],
  [7, 4, "3/4", "f"],
  [9, 2.5, "1/2", "T"],
  [6, 16, "1/6", "f"],
] as const;

const readingEquation: KnowledgePointDef = {
  id: "reading-the-shm-equation",
  title: t("Reading the equation of SHM", "读简谐运动的表达式"),
  explanation: t(
    `Simple harmonic motion is written

$$x = A\\sin(\\omega t + \\varphi),$$

where $A$ is the **amplitude**, $\\omega$ the **angular frequency**, $\\omega t + \\varphi$ the **phase** and $\\varphi$ the **initial phase** (the phase at $t = 0$). Since the sine repeats when the phase grows by $2\\pi$,

$$T = \\frac{2\\pi}{\\omega}, \\qquad f = \\frac{1}{T} = \\frac{\\omega}{2\\pi}.$$

For $x = 5\\sin(4\\pi t + \\frac{\\pi}{2})\\ \\mathrm{cm}$: $A = 5\\ \\mathrm{cm}$, $\\omega = 4\\pi\\ \\mathrm{rad/s}$, $T = 0.5\\ \\mathrm{s}$, $f = 2\\ \\mathrm{Hz}$.

> **Watch out.** $\\omega$ is not the frequency: $f = \\frac{\\omega}{2\\pi}$. With $\\omega = 4\\pi$, $f$ is $2\\ \\mathrm{Hz}$, not $4\\ \\mathrm{Hz}$.`,
    `简谐运动的表达式为

$$x = A\\sin(\\omega t + \\varphi),$$

其中 $A$ 是**振幅**，$\\omega$ 是**圆频率**（角频率），$\\omega t + \\varphi$ 是**相位**，$\\varphi$ 是**初相位**（$t = 0$ 时的相位）。相位每增加 $2\\pi$，正弦函数重复一次，所以

$$T = \\frac{2\\pi}{\\omega}, \\qquad f = \\frac{1}{T} = \\frac{\\omega}{2\\pi}.$$

例如 $x = 5\\sin(4\\pi t + \\frac{\\pi}{2})\\ \\mathrm{cm}$：$A = 5\\ \\mathrm{cm}$，$\\omega = 4\\pi\\ \\mathrm{rad/s}$，$T = 0.5\\ \\mathrm{s}$，$f = 2\\ \\mathrm{Hz}$。

> **注意。** $\\omega$ 不是频率：$f = \\frac{\\omega}{2\\pi}$。$\\omega = 4\\pi$ 时，$f$ 是 $2\\ \\mathrm{Hz}$，不是 $4\\ \\mathrm{Hz}$。`,
  ),
  generate(rng) {
    const [A, k, phi, ask] = rng.cycle(equations);
    const T = n(2).div(n(k));
    const f = n(k).div(n(2));
    const eq = shmTex(A, k, phi);
    const period = ask === "T";
    return quantityProblem({
      prompt: period
        ? t(
            `An oscillator moves as $${eq}$, with $t$ in seconds. What is its period?`,
            `某振子的运动表达式为 $${eq}$，$t$ 的单位为秒。它的周期是多少？`,
          )
        : t(
            `An oscillator moves as $${eq}$, with $t$ in seconds. What is its frequency?`,
            `某振子的运动表达式为 $${eq}$，$t$ 的单位为秒。它的频率是多少？`,
          ),
      answer: period ? T : f,
      unit: period ? "s" : "Hz",
      sigFigs: 3,
      mistakes: period
        ? [
            {
              value: n(1).div(n(k)),
              why: t(
                "$T = \\frac{2\\pi}{\\omega}$: with $\\omega = k\\pi$, $T = \\frac{2}{k}$, not $\\frac{1}{k}$.",
                "$T = \\frac{2\\pi}{\\omega}$：$\\omega = k\\pi$ 时 $T = \\frac{2}{k}$，不是 $\\frac{1}{k}$。",
              ),
            },
            { value: f, why: t("That is the frequency; the period is its reciprocal.", "那是频率，周期是它的倒数。") },
          ]
        : [
            { value: T, why: t("That is the period; the frequency is its reciprocal.", "那是周期，频率是它的倒数。") },
            {
              value: n(k),
              why: t(
                "$f = \\frac{\\omega}{2\\pi}$: divide $k\\pi$ by $2\\pi$, giving $\\frac{k}{2}$.",
                "$f = \\frac{\\omega}{2\\pi}$：$k\\pi$ 除以 $2\\pi$ 得 $\\frac{k}{2}$。",
              ),
            },
          ],
      solution: withCheck(
        t(
          `Compare with $x = A\\sin(\\omega t + \\varphi)$: $\\omega = ${omegaTex(k)}\\ \\mathrm{rad/s}$.

${period ? `$T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{${omegaTex(k)}} = ${qty(T, "s", 3)}$.` : `$f = \\frac{\\omega}{2\\pi} = \\frac{${omegaTex(k)}}{2\\pi} = ${qty(f, "Hz", 3)}$.`}`,
          `与 $x = A\\sin(\\omega t + \\varphi)$ 比较：$\\omega = ${omegaTex(k)}\\ \\mathrm{rad/s}$。

${period ? `$T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{${omegaTex(k)}} = ${qty(T, "s", 3)}$。` : `$f = \\frac{\\omega}{2\\pi} = \\frac{${omegaTex(k)}}{2\\pi} = ${qty(f, "Hz", 3)}$。`}`,
        ),
        t(
          `After one period the phase grows by $${omegaTex(k)} \\times ${show(T)} = 2\\pi$, and $f \\times T = ${show(f)} \\times ${show(T)} = 1$. ✓`,
          `经过一个周期，相位增加 $${omegaTex(k)} \\times ${show(T)} = 2\\pi$；且 $f \\times T = ${show(f)} \\times ${show(T)} = 1$。✓`,
        ),
      ),
    });
  },
};

/** instants are the amplitude in cm, ω in units of π rad/s, the initial phase as a fraction of π, and the time in s. */
const instants = [
  [10, 2, "0", 0.25],
  [8, 4, "1/6", 0.25],
  [6, 2, "1/2", 0.5],
  [5, 1, "1/6", 0.5],
  [12, 5, "0", 0.3],
  [4, 10, "1/3", 0.05],
  [10, 0.5, "1/6", 1],
  [3, 8, "1/2", 0.25],
  [20, 2, "1/4", 0.5],
  [6, 4, "0", 0.125],
  [9, 3, "1/6", 0.5],
  [15, 1, "1/3", 0.5],
] as const;

const displacementAtTime: KnowledgePointDef = {
  id: "displacement-at-a-time",
  title: t("Displacement at a given time", "某时刻的位移"),
  explanation: t(
    `To find where an oscillator is at time $t$, put $t$ into $x = A\\sin(\\omega t + \\varphi)$:

1. work out the phase $\\omega t + \\varphi$, best as a multiple of $\\pi$;
2. take its sine, using $\\sin\\frac{\\pi}{6} = \\frac{1}{2}$, $\\sin\\frac{\\pi}{2} = 1$, $\\sin\\pi = 0$, $\\sin\\frac{7\\pi}{6} = -\\frac{1}{2}$, $\\sin\\frac{3\\pi}{2} = -1$ and so on;
3. multiply by $A$.

A negative $x$ means the oscillator is on the negative side of its equilibrium position.

> **Watch out.** Include the initial phase: the phase is $\\omega t + \\varphi$, not $\\omega t$. And the angle is in **radians**: $\\sin(\\frac{\\pi}{2})$ is $1$, not $\\sin 1.57^{\\circ}$.`,
    `求振子在 $t$ 时刻的位置，把 $t$ 代入 $x = A\\sin(\\omega t + \\varphi)$：

1. 算出相位 $\\omega t + \\varphi$，最好写成 $\\pi$ 的倍数；
2. 求它的正弦，利用 $\\sin\\frac{\\pi}{6} = \\frac{1}{2}$，$\\sin\\frac{\\pi}{2} = 1$，$\\sin\\pi = 0$，$\\sin\\frac{7\\pi}{6} = -\\frac{1}{2}$，$\\sin\\frac{3\\pi}{2} = -1$ 等；
3. 乘以 $A$。

$x$ 为负表示振子在平衡位置的负方向一侧。

> **注意。** 别漏了初相位：相位是 $\\omega t + \\varphi$，不是 $\\omega t$。角度的单位是**弧度**：$\\sin\\frac{\\pi}{2}$ 等于 $1$，不是 $\\sin 1.57^{\\circ}$。`,
  ),
  generate(rng) {
    const [A, k, phi, tt] = rng.cycle(instants);
    const phase = k * tt + piOf(phi);
    const x = num(A * Math.sin(Math.PI * phase));
    const eq = shmTex(A, k, phi);
    const phaseTex = fracPi(phase);
    return quantityProblem({
      prompt: t(
        `An oscillator moves as $${eq}$, with $t$ in seconds. What is its displacement at $t = ${show(n(tt))}\\ \\mathrm{s}$?`,
        `某振子的运动表达式为 $${eq}$，$t$ 的单位为秒。$t = ${show(n(tt))}\\ \\mathrm{s}$ 时它的位移是多少？`,
      ),
      answer: x,
      unit: "cm",
      sigFigs: 3,
      mistakes: [
        {
          value: n(A),
          why: t(
            "That is the amplitude, the greatest displacement; work out the phase at this time.",
            "那是振幅（最大位移），要算出这一时刻的相位。",
          ),
        },
        {
          value: num(A * Math.sin(Math.PI * k * tt)),
          why: t("The phase includes the initial phase $\\varphi$.", "相位要加上初相位 $\\varphi$。"),
        },
        { value: x.neg(), why: t("Mind the sign of the sine in each quarter of the circle.", "注意正弦在各象限的正负。") },
      ],
      solution: withCheck(
        t(
          `Phase at $t = ${show(n(tt))}\\ \\mathrm{s}$: $${omegaTex(k)} \\times ${show(n(tt))}${phi === "0" ? "" : ` + ${piTex(phi)}`} = ${phaseTex}$.

$$x = ${A}\\sin(${phaseTex}) ${approx(x, 3)} ${qty(x, "cm", 3)}.$$`,
          `$t = ${show(n(tt))}\\ \\mathrm{s}$ 时的相位：$${omegaTex(k)} \\times ${show(n(tt))}${phi === "0" ? "" : ` + ${piTex(phi)}`} = ${phaseTex}$。

$$x = ${A}\\sin(${phaseTex}) ${approx(x, 3)} ${qty(x, "cm", 3)}.$$`,
        ),
        t(
          `$|x| = ${show(x.abs(), 3)}\\ \\mathrm{cm}$ is no more than the amplitude $${A}\\ \\mathrm{cm}$. ✓`,
          `$|x| = ${show(x.abs(), 3)}\\ \\mathrm{cm}$，不超过振幅 $${A}\\ \\mathrm{cm}$。✓`,
        ),
      ),
    });
  },
};

const phaseCats = {
  zero: {
    name: t("$\\varphi = 0$", "$\\varphi = 0$"),
    not: t(
      "$\\varphi = 0$ means $x = 0$ at $t = 0$, moving in the positive direction.",
      "$\\varphi = 0$ 表示 $t = 0$ 时 $x = 0$，且向正方向运动。",
    ),
  },
  half: {
    name: t("$\\varphi = \\frac{\\pi}{2}$", "$\\varphi = \\frac{\\pi}{2}$"),
    not: t("$\\varphi = \\frac{\\pi}{2}$ means $x = +A$ at $t = 0$.", "$\\varphi = \\frac{\\pi}{2}$ 表示 $t = 0$ 时 $x = +A$。"),
  },
  pi: {
    name: t("$\\varphi = \\pi$", "$\\varphi = \\pi$"),
    not: t(
      "$\\varphi = \\pi$ means $x = 0$ at $t = 0$, moving in the negative direction.",
      "$\\varphi = \\pi$ 表示 $t = 0$ 时 $x = 0$，且向负方向运动。",
    ),
  },
  threeHalf: {
    name: t("$\\varphi = \\frac{3\\pi}{2}$", "$\\varphi = \\frac{3\\pi}{2}$"),
    not: t("$\\varphi = \\frac{3\\pi}{2}$ means $x = -A$ at $t = 0$.", "$\\varphi = \\frac{3\\pi}{2}$ 表示 $t = 0$ 时 $x = -A$。"),
  },
} as const;

/** phaseGraphs are an amplitude in cm, a period in s and the initial phase drawn. */
const phaseGraphs: readonly { A: number; T: number; k: keyof typeof phaseCats }[] = [
  { A: 4, T: 0.4, k: "zero" },
  { A: 5, T: 0.8, k: "half" },
  { A: 2, T: 2, k: "pi" },
  { A: 10, T: 4, k: "threeHalf" },
  { A: 6, T: 0.8, k: "zero" },
  { A: 3, T: 0.4, k: "half" },
  { A: 8, T: 4, k: "pi" },
  { A: 5, T: 2, k: "threeHalf" },
  { A: 10, T: 2, k: "zero" },
  { A: 2, T: 4, k: "half" },
  { A: 4, T: 0.8, k: "pi" },
  { A: 6, T: 0.4, k: "threeHalf" },
];

const phaseValue = { zero: 0, half: 0.5, pi: 1, threeHalf: 1.5 } as const;
const phaseTexOf = { zero: "0", half: "\\frac{\\pi}{2}", pi: "\\pi", threeHalf: "\\frac{3\\pi}{2}" } as const;

const phaseFromGraph: KnowledgePointDef = {
  id: "initial-phase-from-a-graph",
  title: t("Initial phase from a graph", "由图像读初相位"),
  explanation: t(
    `On an $x$–$t$ graph of SHM, the amplitude $A$ is the height of a crest, the period $T$ the time for one full cycle, and $\\omega = \\frac{2\\pi}{T}$. The **initial phase** comes from the start of the graph, at $t = 0$:

| At $t = 0$ | $\\varphi$ |
| :--- | :--- |
| $x = 0$, then rising (moving to $+$) | $0$ |
| $x = +A$, at the top | $\\frac{\\pi}{2}$ |
| $x = 0$, then falling (moving to $-$) | $\\pi$ |
| $x = -A$, at the bottom | $\\frac{3\\pi}{2}$ |

Then the equation is $x = A\\sin(\\frac{2\\pi}{T}t + \\varphi)$.

> **Watch out.** $x = 0$ at $t = 0$ does not settle $\\varphi$: look at which way the graph goes next. Rising gives $0$; falling gives $\\pi$.`,
    `在简谐运动的 $x$–$t$ 图像上，振幅 $A$ 是波峰的高度，周期 $T$ 是完成一次全振动的时间，$\\omega = \\frac{2\\pi}{T}$。**初相位**由图像的起点（$t = 0$）读出：

| $t = 0$ 时 | $\\varphi$ |
| :--- | :--- |
| $x = 0$，接着上升（向正方向运动） | $0$ |
| $x = +A$，在最高点 | $\\frac{\\pi}{2}$ |
| $x = 0$，接着下降（向负方向运动） | $\\pi$ |
| $x = -A$，在最低点 | $\\frac{3\\pi}{2}$ |

于是表达式为 $x = A\\sin(\\frac{2\\pi}{T}t + \\varphi)$。

> **注意。** $t = 0$ 时 $x = 0$ 还不能确定 $\\varphi$，要看图像接下来往哪走：上升为 $0$，下降为 $\\pi$。`,
  ),
  generate(rng) {
    const c = rng.cycle(phaseGraphs);
    const p = phaseValue[c.k];
    const pts: [number, number][] = [];
    for (let i = 0; i <= 96; i++) {
      const tt = (i / 96) * 2 * c.T;
      pts.push([tt, c.A * Math.sin((2 * Math.PI * tt) / c.T + Math.PI * p)]);
    }
    const figure = fig(
      graph({ xMax: 2 * c.T, xStep: c.T / 4, xLabelEvery: 2, yMin: -c.A, yMax: c.A, yStep: c.A, xName: "t/s", yName: "x/cm" }, [
        { kind: "line", points: pts, accent: true },
      ]),
      "A sine-shaped displacement–time graph of an oscillator over two periods.",
      "振子两个周期内正弦形状的位移—时间图像。",
    );
    const omega = n(2).div(n(c.T));
    const eqTex = `x = ${c.A}\\sin\\left(${omegaTex(omega.toNumber())} t${c.k === "zero" ? "" : ` + ${phaseTexOf[c.k]}`}\\right)\\ \\mathrm{cm}`;
    const start = {
      zero: t("At $t = 0$ the graph is at $x = 0$ and rising next", "$t = 0$ 时图像在 $x = 0$ 处，接着上升"),
      half: t(`At $t = 0$ the graph is at its top, $x = +${c.A}\\ \\mathrm{cm}$`, `$t = 0$ 时图像在最高点 $x = +${c.A}\\ \\mathrm{cm}$`),
      pi: t("At $t = 0$ the graph is at $x = 0$ and falling next", "$t = 0$ 时图像在 $x = 0$ 处，接着下降"),
      threeHalf: t(
        `At $t = 0$ the graph is at its bottom, $x = -${c.A}\\ \\mathrm{cm}$`,
        `$t = 0$ 时图像在最低点 $x = -${c.A}\\ \\mathrm{cm}$`,
      ),
    }[c.k];
    const reason = t(
      `${start.en}, so $\\varphi = ${phaseTexOf[c.k]}$.

With $T = ${show(n(c.T))}\\ \\mathrm{s}$, $\\omega = \\frac{2\\pi}{T} = ${omegaTex(omega.toNumber())}\\ \\mathrm{rad/s}$, and the motion is $${eqTex}$.`,
      `${start["zh-CN"]}，所以 $\\varphi = ${phaseTexOf[c.k]}$。

$T = ${show(n(c.T))}\\ \\mathrm{s}$，$\\omega = \\frac{2\\pi}{T} = ${omegaTex(omega.toNumber())}\\ \\mathrm{rad/s}$，表达式为 $${eqTex}$。`,
    );
    const problem = classify(
      rng,
      phaseCats,
      [
        {
          q: t(
            `The graph shows the displacement of an oscillator of amplitude $${c.A}\\ \\mathrm{cm}$ and period $${show(n(c.T))}\\ \\mathrm{s}$. Its motion is written $x = A\\sin(\\omega t + \\varphi)$ with $0 \\le \\varphi < 2\\pi$. What is $\\varphi$?`,
            `图为振幅 $${c.A}\\ \\mathrm{cm}$、周期 $${show(n(c.T))}\\ \\mathrm{s}$ 的振子的位移—时间图像。它的运动写成 $x = A\\sin(\\omega t + \\varphi)$，$0 \\le \\varphi < 2\\pi$。$\\varphi$ 是多少？`,
          ),
          k: c.k,
          reason,
        },
      ],
      t(
        `Put $t = 0$ into $${eqTex}$: it gives $x = ${show(num(c.A * Math.sin(Math.PI * p)))}\\ \\mathrm{cm}$, where the graph starts. ✓`,
        `把 $t = 0$ 代入 $${eqTex}$，得 $x = ${show(num(c.A * Math.sin(Math.PI * p)))}\\ \\mathrm{cm}$，正是图像的起点。✓`,
      ),
    );
    return { ...problem, figure };
  },
};

/** equationOfSimpleHarmonicMotion teaches the sine equation of SHM: reading its period and frequency, finding a displacement at a time, and reading the initial phase from a graph. */
export const equationOfSimpleHarmonicMotion: TopicDef = {
  id: "equation-of-simple-harmonic-motion",
  title: t("The Equation of Simple Harmonic Motion", "简谐运动的表达式"),
  summary: t(
    "Read amplitude, angular frequency, period and frequency from x = A sin(ωt + φ), find the displacement at a given time, and read the initial phase from a graph.",
    "从 x = A sin(ωt + φ) 读出振幅、圆频率、周期和频率，求某时刻的位移，由图像读初相位。",
  ),
  strand: "mechanics",
  prerequisites: ["displacement-time-graphs-of-shm"],
  encompasses: [],
  intro: t(
    `The displacement–time graph of simple harmonic motion is a sine curve, so the motion can be written as a formula: $x = A\\sin(\\omega t + \\varphi)$.

Each symbol carries one feature of the motion. $A$ is how far it swings, $\\omega$ how fast it repeats, and $\\varphi$ where in its cycle it was when the clock started. The whole bracket, the phase, tells where the oscillator is in its cycle at any moment.

With the formula you can read a period without a stopwatch, say where the oscillator will be at any time, and turn a graph back into an equation.`,
    `简谐运动的位移—时间图像是正弦曲线，所以它的运动可以写成公式：$x = A\\sin(\\omega t + \\varphi)$。

每个符号对应运动的一个特征：$A$ 表示振动的幅度，$\\omega$ 表示重复的快慢，$\\varphi$ 表示开始计时时振子处在振动的哪个阶段。括号里的整体叫相位，它说明任一时刻振子处在一次全振动的哪个阶段。

有了这个公式，不用秒表也能读出周期，能说出任一时刻振子的位置，还能把图像写回成表达式。`,
  ),
  knowledgePoints: [readingEquation, displacementAtTime, phaseFromGraph],
};

// The vertical spring oscillator

const shmCats = {
  shm: {
    name: t("Simple harmonic", "是简谐运动"),
    not: t(
      "Find the net force about the equilibrium position: here it is proportional to the displacement and points back, $F = -kx$.",
      "找出偏离平衡位置时的合力：这里它与位移成正比且指向平衡位置，$F = -kx$。",
    ),
  },
  not: {
    name: t("Not simple harmonic", "不是简谐运动"),
    not: t(
      "Here the restoring force is not proportional to the displacement, or the motion loses energy or is not a to-and-fro oscillation at all.",
      "这里回复力不与位移成正比，或者运动在损失能量，或者根本不是往复振动。",
    ),
  },
} as const;

const shmCases: readonly Case<keyof typeof shmCats>[] = [
  {
    q: t(
      "A block on a smooth horizontal table, fixed to a light spring, is pulled aside and released.",
      "光滑水平桌面上连着轻弹簧的木块被拉开后释放。",
    ),
    k: "shm",
    reason: t("The spring's force is $-kx$: **simple harmonic**.", "弹簧的弹力为 $-kx$：**是简谐运动**。"),
  },
  {
    q: t(
      "A block hanging from a light vertical spring is pulled down a little and released.",
      "挂在竖直轻弹簧下的木块被向下拉一点后释放。",
    ),
    k: "shm",
    reason: t(
      "Measured from the equilibrium position, where the spring already holds up the weight, the net force is $-kx$: **simple harmonic**.",
      "从平衡位置（弹簧已经平衡重力的位置）量起，合力为 $-kx$：**是简谐运动**。",
    ),
  },
  {
    q: t("A pendulum swings through an angle of $4^{\\circ}$.", "单摆以 $4^{\\circ}$ 的摆角摆动。"),
    k: "shm",
    reason: t(
      "For small angles the restoring force is $-\\frac{mg}{l}x$: **simple harmonic**, very nearly.",
      "摆角很小时，回复力为 $-\\frac{mg}{l}x$：**是简谐运动**（非常接近）。",
    ),
  },
  {
    q: t(
      "A uniform wooden rod floats upright in water. It is pushed down a little and released (ignore the water's resistance).",
      "均匀木棒竖直漂浮在水中，被向下按一点后释放（不计水的阻力）。",
    ),
    k: "shm",
    reason: t(
      "The extra buoyancy is $\\rho g S x$, proportional to how far it is pushed down and pointing back: **simple harmonic**.",
      "多出的浮力为 $\\rho g S x$，与下按的深度成正比且指向平衡位置：**是简谐运动**。",
    ),
  },
  {
    q: t(
      "Water in a U-tube is pushed down on one side and let go, and sloshes up and down (ignore friction).",
      "U 形管中的水一侧被压下后放开，水面上下振荡（不计摩擦）。",
    ),
    k: "shm",
    reason: t(
      "The unbalanced column of height $2x$ pushes back with a force proportional to $x$: **simple harmonic**.",
      "高为 $2x$ 的液柱差产生与 $x$ 成正比的回复力：**是简谐运动**。",
    ),
  },
  {
    q: t(
      "A block between two stretched springs on a smooth table is pushed aside and released.",
      "光滑桌面上的木块被两根拉伸的弹簧夹在中间，推开后释放。",
    ),
    k: "shm",
    reason: t(
      "Both springs pull back in proportion to $x$, together $-(k_1 + k_2)x$: **simple harmonic**.",
      "两根弹簧都产生与 $x$ 成正比的回复力，共 $-(k_1 + k_2)x$：**是简谐运动**。",
    ),
  },
  {
    q: t("A ball bounces up and down elastically on a hard floor, again and again.", "小球在坚硬地面上一次次弹性地上下弹跳。"),
    k: "not",
    reason: t(
      "In the air only the weight acts, a constant force, not one proportional to displacement: **not simple harmonic**.",
      "在空中只受重力，是恒力，不与位移成正比：**不是简谐运动**。",
    ),
  },
  {
    q: t("A pendulum is pulled out to $60^{\\circ}$ and released.", "单摆被拉到 $60^{\\circ}$ 后释放。"),
    k: "not",
    reason: t(
      "The restoring force is $mg\\sin\\theta$; at large angles it is no longer proportional to the displacement: **not simple harmonic**.",
      "回复力为 $mg\\sin\\theta$，摆角大时不再与位移成正比：**不是简谐运动**。",
    ),
  },
  {
    q: t(
      "A block on a spring slides back and forth on a rough table, its swings getting smaller.",
      "连在弹簧上的木块在粗糙桌面上来回滑动，振幅越来越小。",
    ),
    k: "not",
    reason: t(
      "Friction takes energy away and the amplitude falls: a damped oscillation, **not simple harmonic**.",
      "摩擦消耗能量，振幅减小：是阻尼振动，**不是简谐运动**。",
    ),
  },
  {
    q: t("A small ball rolls back and forth in a smooth V-shaped trough.", "小球在光滑的 V 形槽中来回滚动。"),
    k: "not",
    reason: t(
      "On each side the force along the slope is constant, $mg\\sin\\theta$, whatever the displacement: **not simple harmonic**.",
      "在每一侧沿斜面的力都是恒定的 $mg\\sin\\theta$，与位移无关：**不是简谐运动**。",
    ),
  },
  {
    q: t("A child bounces on a trampoline, flying clear of it at the top of each bounce.", "孩子在蹦床上弹跳，每次都离开床面飞到空中。"),
    k: "not",
    reason: t(
      "While in the air only the weight acts, a constant force: **not simple harmonic**.",
      "在空中只受重力（恒力）：**不是简谐运动**。",
    ),
  },
  {
    q: t("A stone on a string is whirled round a horizontal circle at constant speed.", "用细绳系着石块，在水平面内做匀速圆周运动。"),
    k: "not",
    reason: t(
      "That is circular motion, not a to-and-fro oscillation along a line; only its shadow on a line is simple harmonic. **Not simple harmonic.**",
      "这是圆周运动，不是沿直线的往复振动；只有它在直线上的投影才是简谐运动。**不是简谐运动。**",
    ),
  },
];

const isItShm: KnowledgePointDef = {
  id: "is-it-simple-harmonic",
  title: t("Is it simple harmonic?", "是不是简谐运动"),
  explanation: t(
    `A motion is simple harmonic when the **restoring force** (the net force along the line of motion) is proportional to the displacement from the equilibrium position and points back towards it:

$$F = -kx.$$

To decide, find the equilibrium position, displace the body by $x$, and ask what the net force is. Springs, small-angle pendulums, floating rods and liquid in a U-tube all give $F \\propto -x$.

> **Watch out.** Any to-and-fro motion is an oscillation, but not every oscillation is simple harmonic. A constant restoring force (a bouncing ball, a ball in a V-shaped trough) or a large-angle pendulum is not; nor is a damped oscillation that loses energy.`,
    `当**回复力**（沿运动方向的合力）与偏离平衡位置的位移成正比、并且总指向平衡位置时，运动就是简谐运动：

$$F = -kx.$$

判断时，先找平衡位置，让物体偏离 $x$，再看合力是多少。弹簧、小角度单摆、漂浮的木棒、U 形管中的液体都给出 $F \\propto -x$。

> **注意。** 往复运动都是振动，但不是所有振动都是简谐运动。回复力是恒力（弹跳的球、V 形槽中的球）、大角度单摆都不是；损失能量的阻尼振动也不是。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      shmCats,
      shmCases,
      t(
        "Ask whether the net force about equilibrium is proportional to the displacement and opposite to it, with no energy lost.",
        "看相对平衡位置的合力是否与位移成正比、方向相反，并且没有能量损失。",
      ),
    ),
};

/** hangers are a mass in kg, a spring constant in N/m, an amplitude in cm, and whether the spring's force at the lowest or highest point, or the greatest acceleration, is asked. */
const hangers = [
  [0.5, 100, 3, "low"],
  [0.5, 100, 3, "high"],
  [1, 200, 4, "low"],
  [1, 200, 4, "acc"],
  [2, 400, 2, "high"],
  [0.2, 50, 2, "low"],
  [0.4, 80, 3, "acc"],
  [1.5, 300, 4, "high"],
  [0.8, 160, 5, "low"],
  [2, 500, 3, "acc"],
  [0.6, 150, 2, "high"],
  [3, 600, 4, "low"],
] as const;

const springEnds: KnowledgePointDef = {
  id: "spring-force-at-the-ends",
  title: t("Spring force at the top and bottom", "竖直弹簧振子在最高点和最低点的弹力"),
  explanation: t(
    `A block of mass $m$ hangs on a spring of stiffness $k$. At equilibrium the spring is stretched $x_0 = \\frac{mg}{k}$. Pulled down and released, the block does SHM of amplitude $A$ about this point, with restoring force $-kx$ measured from it.

- **Lowest point**: stretch $x_0 + A$, spring force $mg + kA$, acceleration $\\frac{kA}{m}$ upward.
- **Highest point**: stretch $x_0 - A$, spring force $mg - kA$, acceleration $\\frac{kA}{m}$ downward.

The greatest acceleration, $\\frac{kA}{m}$, is the same at both ends: SHM is symmetric about equilibrium.

> **Watch out.** The restoring force is not the spring's force: it is the **net** force, spring minus weight. At the ends the spring's force is $mg \\pm kA$, while the restoring force is $kA$.`,
    `质量为 $m$ 的木块挂在劲度系数为 $k$ 的弹簧下。平衡时弹簧伸长 $x_0 = \\frac{mg}{k}$。把木块拉下后释放，它以该点为平衡位置做振幅为 $A$ 的简谐运动，回复力 $-kx$ 从该点量起。

- **最低点**：伸长 $x_0 + A$，弹力 $mg + kA$，加速度 $\\frac{kA}{m}$ 向上。
- **最高点**：伸长 $x_0 - A$，弹力 $mg - kA$，加速度 $\\frac{kA}{m}$ 向下。

最大加速度 $\\frac{kA}{m}$ 在两端相同：简谐运动关于平衡位置对称。

> **注意。** 回复力不是弹力，而是**合力**（弹力与重力的合力）。在两端，弹力为 $mg \\pm kA$，回复力为 $kA$。`,
  ),
  generate(rng) {
    const [mn, kn, Acm, ask] = rng.cycle(hangers);
    const [m, k] = [n(mn), n(kn)];
    const A = n(Acm).div(n(100));
    const W = m.mul(g10);
    const kA = k.mul(A);
    const head = t(
      `A block of mass $${qty(m, "kg")}$ hangs from a light spring of stiffness $${show(k)}\\ \\mathrm{N/m}$. It is pulled down $${Acm}\\ \\mathrm{cm}$ from its equilibrium position and released, and oscillates vertically. ($g = 10\\ \\mathrm{m/s^2}$.)`,
      `质量为 $${qty(m, "kg")}$ 的木块挂在劲度系数为 $${show(k)}\\ \\mathrm{N/m}$ 的轻弹簧下，从平衡位置向下拉 $${Acm}\\ \\mathrm{cm}$ 后释放，在竖直方向振动。（$g = 10\\ \\mathrm{m/s^2}$。）`,
    );
    if (ask === "acc") {
      const a = kA.div(m);
      return quantityProblem({
        prompt: t(`${head.en} What is the block's greatest acceleration?`, `${head["zh-CN"]}木块的最大加速度是多大？`),
        answer: a,
        unit: "m/s^2",
        sigFigs: 3,
        mistakes: [
          {
            value: a.add(g10),
            why: t(
              "The restoring force is $kA$ alone: measured from equilibrium the weight is already balanced.",
              "回复力就是 $kA$：从平衡位置量起，重力已被平衡。",
            ),
          },
          {
            value: k.mul(n(Acm)).div(m),
            why: t("Turn the amplitude into metres before multiplying by $k$.", "乘以 $k$ 之前要把振幅换算成米。"),
          },
        ],
        solution: withCheck(
          t(
            `The greatest acceleration is at either end, where the restoring force is $kA = ${show(k)} \\times ${show(A)} = ${qty(kA, "N")}$.

$$a = \\frac{kA}{m} = \\frac{${show(kA)}}{${show(m)}} = ${qty(a, "m/s^2", 3)}.$$`,
            `最大加速度在两端，回复力为 $kA = ${show(k)} \\times ${show(A)} = ${qty(kA, "N")}$。

$$a = \\frac{kA}{m} = \\frac{${show(kA)}}{${show(m)}} = ${qty(a, "m/s^2", 3)}.$$`,
          ),
          t(
            `At the lowest point the spring pulls $${show(W.add(kA))}\\ \\mathrm{N}$ against a weight of $${show(W)}\\ \\mathrm{N}$: net $${show(kA)}\\ \\mathrm{N}$, giving the same $a$. ✓`,
            `在最低点，弹力 $${show(W.add(kA))}\\ \\mathrm{N}$，重力 $${show(W)}\\ \\mathrm{N}$，合力 $${show(kA)}\\ \\mathrm{N}$，得到同样的 $a$。✓`,
          ),
        ),
      });
    }
    const low = ask === "low";
    const F = low ? W.add(kA) : W.sub(kA);
    return quantityProblem({
      prompt: t(
        `${head.en} What is the spring's force on the block at the ${low ? "lowest" : "highest"} point?`,
        `${head["zh-CN"]}在${low ? "最低点" : "最高点"}，弹簧对木块的弹力是多大？`,
      ),
      answer: F,
      unit: "N",
      sigFigs: 3,
      mistakes: [
        {
          value: kA,
          why: t(
            "$kA$ is the restoring (net) force; the spring must also hold up the weight.",
            "$kA$ 是回复力（合力），弹簧还要支撑重力。",
          ),
        },
        {
          value: low ? W.sub(kA) : W.add(kA),
          why: low
            ? t(
                "At the lowest point the spring is stretched more than at equilibrium: $mg + kA$.",
                "在最低点弹簧比平衡时伸长得多：$mg + kA$。",
              )
            : t(
                "At the highest point the spring is stretched less than at equilibrium: $mg - kA$.",
                "在最高点弹簧比平衡时伸长得少：$mg - kA$。",
              ),
        },
        {
          value: W,
          why: t("That is the spring's force at equilibrium; at the ends it differs by $kA$.", "那是平衡位置的弹力，两端要相差 $kA$。"),
        },
      ],
      solution: withCheck(
        t(
          `At equilibrium the spring's force equals the weight, $${qty(W, "N")}$. Moving ${low ? "down" : "up"} by $A$ changes it by $kA = ${show(k)} \\times ${show(A)} = ${qty(kA, "N")}$.

$$F = mg ${low ? "+" : "-"} kA = ${show(W)} ${low ? "+" : "-"} ${show(kA)} = ${qty(F, "N", 3)}.$$`,
          `平衡时弹力等于重力 $${qty(W, "N")}$。${low ? "向下" : "向上"}偏离 $A$，弹力改变 $kA = ${show(k)} \\times ${show(A)} = ${qty(kA, "N")}$。

$$F = mg ${low ? "+" : "-"} kA = ${show(W)} ${low ? "+" : "-"} ${show(kA)} = ${qty(F, "N", 3)}.$$`,
        ),
        t(
          `Net force $|${show(F)} - ${show(W)}| = ${show(kA)}\\ \\mathrm{N} = kA$, pointing ${low ? "up" : "down"}, towards equilibrium. ✓`,
          `合力 $|${show(F)} - ${show(W)}| = ${show(kA)}\\ \\mathrm{N} = kA$，方向${low ? "向上" : "向下"}，指向平衡位置。✓`,
        ),
      ),
    });
  },
};

/** plates are a platform's and a block's masses in kg, a spring constant in N/m, an amplitude in cm (0 when the largest amplitude is asked), and what is asked. */
const plates = [
  [0.5, 1.5, 400, 0, "amax"],
  [0.5, 1.5, 400, 2, "bottom"],
  [1, 1, 500, 0, "amax"],
  [1, 1, 500, 3, "bottom"],
  [0.5, 0.5, 400, 0, "amax"],
  [0.5, 0.5, 400, 1, "top"],
  [1, 2, 1000, 0, "amax"],
  [1, 2, 1000, 2, "bottom"],
  [2, 2, 800, 0, "amax"],
  [2, 2, 800, 4, "bottom"],
  [0.3, 0.9, 300, 0, "amax"],
  [0.3, 0.9, 300, 2, "top"],
] as const;

const blockOnPlate: KnowledgePointDef = {
  id: "block-on-an-oscillating-platform",
  title: t("A block on an oscillating platform", "振动平台上的物块"),
  explanation: t(
    `A platform of mass $M$ sits on a vertical spring of stiffness $k$, with a block of mass $m$ resting on it. Together they do SHM with greatest acceleration $a = \\frac{kA}{M + m}$.

For the block alone, the platform's normal force $N$ and the weight act:

- at the **bottom**, acceleration up: $N = m(g + a)$, the greatest;
- at the **top**, acceleration down: $N = m(g - a)$, the least.

The block leaves the platform if $N$ would fall below zero, that is if $a > g$ at the top. So the largest amplitude for which it stays on is

$$A_{\\max} = \\frac{(M + m)g}{k}.$$

> **Watch out.** Use the **total** mass $M + m$: the spring accelerates the platform and the block together. At the top, $a = g$ means the spring is at its natural length.`,
    `质量为 $M$ 的平台放在劲度系数为 $k$ 的竖直弹簧上，平台上放着质量为 $m$ 的物块。两者一起做简谐运动，最大加速度 $a = \\frac{kA}{M + m}$。

对物块，受平台的支持力 $N$ 和重力：

- 在**最低点**，加速度向上：$N = m(g + a)$，最大；
- 在**最高点**，加速度向下：$N = m(g - a)$，最小。

若在最高点 $a > g$，$N$ 将小于零，物块就会离开平台。所以物块不离开平台的最大振幅为

$$A_{\\max} = \\frac{(M + m)g}{k}.$$

> **注意。** 要用**总**质量 $M + m$：弹簧使平台和物块一起加速。在最高点 $a = g$ 时，弹簧恰好处于原长。`,
  ),
  generate(rng) {
    const [Mn, mn, kn, Acm, ask] = rng.cycle(plates);
    const [M, m, k] = [n(Mn), n(mn), n(kn)];
    const total = M.add(m);
    const head = t(
      `A platform of mass $${qty(M, "kg")}$ is fixed on top of a light vertical spring of stiffness $${show(k)}\\ \\mathrm{N/m}$, and a block of mass $${qty(m, "kg")}$ rests on the platform. They oscillate vertically together. ($g = 10\\ \\mathrm{m/s^2}$.)`,
      `质量为 $${qty(M, "kg")}$ 的平台固定在劲度系数为 $${show(k)}\\ \\mathrm{N/m}$ 的竖直轻弹簧上端，质量为 $${qty(m, "kg")}$ 的物块放在平台上，两者一起在竖直方向振动。（$g = 10\\ \\mathrm{m/s^2}$。）`,
    );
    if (ask === "amax") {
      const Am = total.mul(g10).div(k).mul(n(100));
      return quantityProblem({
        prompt: t(
          `${head.en} What is the largest amplitude for which the block never leaves the platform?`,
          `${head["zh-CN"]}要使物块始终不离开平台，振幅最大为多少？`,
        ),
        answer: Am,
        unit: "cm",
        sigFigs: 3,
        mistakes: [
          {
            value: m.mul(g10).div(k).mul(n(100)),
            why: t("The spring accelerates platform and block together: use $M + m$.", "弹簧使平台和物块一起加速：要用 $M + m$。"),
          },
          {
            value: Am.mul(n(2)),
            why: t(
              "At the limit the acceleration at the top is just $g$: $kA = (M + m)g$, with no factor 2.",
              "临界时最高点加速度恰为 $g$：$kA = (M + m)g$，没有因子 2。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `The block stays on while its acceleration at the top is at most $g$. The greatest acceleration is $\\frac{kA}{M + m}$, so

$$A_{\\max} = \\frac{(M + m)g}{k} = \\frac{${show(total)} \\times 10}{${show(k)}}\\ \\mathrm{m} = ${qty(Am, "cm", 3)}.$$`,
            `物块不离开平台，要求它在最高点的加速度不超过 $g$。最大加速度为 $\\frac{kA}{M + m}$，所以

$$A_{\\max} = \\frac{(M + m)g}{k} = \\frac{${show(total)} \\times 10}{${show(k)}}\\ \\mathrm{m} = ${qty(Am, "cm", 3)}.$$`,
          ),
          t(
            `$A_{\\max}$ equals the spring's compression at equilibrium, $\\frac{(M + m)g}{k}$: at the top the spring is just at its natural length and pushes nothing. ✓`,
            `$A_{\\max}$ 恰等于平衡时弹簧的压缩量 $\\frac{(M + m)g}{k}$：在最高点弹簧恰为原长，不再推平台。✓`,
          ),
        ),
      });
    }
    const A = n(Acm).div(n(100));
    const a = k.mul(A).div(total);
    const bottom = ask === "bottom";
    const N = bottom ? m.mul(g10.add(a)) : m.mul(g10.sub(a));
    return quantityProblem({
      prompt: t(
        `${head.en} The amplitude is $${Acm}\\ \\mathrm{cm}$. What is the platform's normal force on the block at the ${bottom ? "lowest" : "highest"} point?`,
        `${head["zh-CN"]}振幅为 $${Acm}\\ \\mathrm{cm}$。在${bottom ? "最低点" : "最高点"}，平台对物块的支持力是多大？`,
      ),
      answer: N,
      unit: "N",
      sigFigs: 3,
      mistakes: [
        { value: m.mul(g10), why: t("The block is accelerating at the ends, so $N \\ne mg$.", "物块在两端有加速度，所以 $N \\ne mg$。") },
        {
          value: bottom ? m.mul(g10.sub(a)) : m.mul(g10.add(a)),
          why: bottom
            ? t("At the bottom the acceleration is upward: $N = m(g + a)$.", "在最低点加速度向上：$N = m(g + a)$。")
            : t("At the top the acceleration is downward: $N = m(g - a)$.", "在最高点加速度向下：$N = m(g - a)$。"),
        },
        {
          value: bottom ? m.mul(g10).add(k.mul(A)) : m.mul(g10).sub(k.mul(A)),
          why: t(
            "Use the total mass to find the acceleration, then apply Newton's second law to the block alone.",
            "先用总质量求加速度，再对物块单独用牛顿第二定律。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Greatest acceleration: $a = \\frac{kA}{M + m} = \\frac{${show(k)} \\times ${show(A)}}{${show(total)}} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}$, ${bottom ? "upward at the bottom" : "downward at the top"}.

For the block: $N ${bottom ? "- mg = ma" : "= mg - ma"}$, so $N = ${show(m)} \\times (10 ${bottom ? "+" : "-"} ${show(a, 3)}) ${approx(N, 3)} ${qty(N, "N", 3)}$.`,
          `最大加速度：$a = \\frac{kA}{M + m} = \\frac{${show(k)} \\times ${show(A)}}{${show(total)}} ${approx(a, 3)} ${qty(a, "m/s^2", 3)}$，${bottom ? "在最低点向上" : "在最高点向下"}。

对物块：$N ${bottom ? "- mg = ma" : "= mg - ma"}$，$N = ${show(m)} \\times (10 ${bottom ? "+" : "-"} ${show(a, 3)}) ${approx(N, 3)} ${qty(N, "N", 3)}$。`,
        ),
        t(
          `$a = ${show(a, 3)} < g$, so the block stays on, and $N$ is ${bottom ? "more" : "less"} than its weight $${show(m.mul(g10))}\\ \\mathrm{N}$, as it should be at the ${bottom ? "bottom" : "top"}. ✓`,
          `$a = ${show(a, 3)} < g$，物块不会离开平台；$N$ ${bottom ? "大于" : "小于"}重力 $${show(m.mul(g10))}\\ \\mathrm{N}$，与${bottom ? "最低点" : "最高点"}的情况相符。✓`,
        ),
      ),
    });
  },
};

/** verticalSpringOscillator teaches how to recognise SHM by its restoring force, the spring's force at the ends of a vertical oscillation, and a block riding on an oscillating platform. */
export const verticalSpringOscillator: TopicDef = {
  id: "vertical-spring-oscillator",
  title: t("Restoring Force and the Vertical Spring", "回复力与竖直弹簧振子"),
  summary: t(
    "Decide whether a motion is simple harmonic from its restoring force, find a vertical spring's force at the top and bottom of an oscillation, and find when a block on an oscillating platform stays on.",
    "由回复力判断是否为简谐运动，求竖直弹簧振子在最高点和最低点的弹力，求振动平台上的物块不离开平台的条件。",
  ),
  strand: "mechanics",
  prerequisites: ["mass-on-a-spring"],
  encompasses: [],
  intro: t(
    `What makes a motion simple harmonic is its restoring force: the net force that pulls a body back towards equilibrium must grow in step with the displacement, $F = -kx$. Many oscillations pass this test; many to-and-fro motions do not.

A spring hung vertically adds the weight to the picture. The equilibrium position moves down to where the spring holds the weight, and about that point the oscillation is just as simple harmonic as on a table. The spring's force, though, is no longer the restoring force: it is the weight plus or minus $kA$.

That difference decides practical questions, such as how hard a platform presses on what it carries, and when a load riding on it will start to jump.`,
    `决定一个运动是否为简谐运动的是回复力：把物体拉回平衡位置的合力必须与位移成正比，$F = -kx$。许多振动满足这一条，许多往复运动则不满足。

把弹簧竖直悬挂，就多了重力。平衡位置下移到弹簧恰好支撑重力的地方，在这一点附近的振动与水平桌面上的一样是简谐运动。但弹力已不再是回复力，而是重力加上或减去 $kA$。

这一差别决定着实际问题，比如平台对上面物体的压力有多大，以及物体何时会被抛离平台。`,
  ),
  knowledgePoints: [isItShm, springEnds, blockOnPlate],
};

// Pendulums in other conditions

/** lifts are a pendulum's length in m, a lift's acceleration in m/s², and whether the acceleration is up or down. */
const lifts = [
  [1, 2.5, "up"],
  [1, 5, "down"],
  [0.4, 6, "up"],
  [2, 2, "down"],
  [0.5, 5, "up"],
  [1.6, 6, "down"],
  [0.8, 8, "up"],
  [1.2, 2, "down"],
  [2.5, 3, "up"],
  [1.8, 4, "down"],
  [2.4, 5, "up"],
  [0.6, 4, "down"],
] as const;

const pendulumInLift: KnowledgePointDef = {
  id: "pendulum-in-an-accelerating-lift",
  title: t("A pendulum in an accelerating lift", "加速升降机中的单摆"),
  explanation: t(
    `In a lift accelerating with $a$, the bob behaves as if gravity were changed to an **effective** $g'$:

- accelerating **upward** (speeding up going up, or slowing down going down): $g' = g + a$;
- accelerating **downward**: $g' = g - a$.

The period is then $T = 2\\pi\\sqrt{\\frac{l}{g'}}$: shorter when the lift accelerates up, longer when it accelerates down. In free fall, $g' = 0$ and the pendulum does not swing at all.

> **Watch out.** It is the direction of the **acceleration** that matters, not the direction of motion. A lift moving at steady speed, up or down, leaves the period unchanged.`,
    `在以加速度 $a$ 运动的升降机中，摆球的表现如同重力加速度变成了**等效**的 $g'$：

- 加速度**向上**（向上加速或向下减速）：$g' = g + a$；
- 加速度**向下**：$g' = g - a$。

周期为 $T = 2\\pi\\sqrt{\\frac{l}{g'}}$：升降机加速度向上时周期变短，向下时变长。完全失重时 $g' = 0$，单摆根本不摆动。

> **注意。** 起作用的是**加速度**的方向，不是运动方向。升降机匀速运动，不论上行还是下行，周期都不变。`,
  ),
  generate(rng) {
    const [ln, an, dir] = rng.cycle(lifts);
    const [l, a] = [n(ln), n(an)];
    const up = dir === "up";
    const gEff = up ? g10.add(a) : g10.sub(a);
    const period = (gg: Q) => num(2 * Math.PI * Math.sqrt(l.toNumber() / gg.toNumber()));
    const T = period(gEff);
    return quantityProblem({
      prompt: t(
        `A simple pendulum $${qty(l, "m")}$ long swings with small amplitude in a lift that has an acceleration of $${qty(a, "m/s^2")}$ ${up ? "upward" : "downward"}. What is its period? ($g = 10\\ \\mathrm{m/s^2}$.)`,
        `摆长为 $${qty(l, "m")}$ 的单摆在升降机中做小角度摆动，升降机的加速度为 $${qty(a, "m/s^2")}$，方向${up ? "向上" : "向下"}。单摆的周期是多少？（$g = 10\\ \\mathrm{m/s^2}$。）`,
      ),
      answer: T,
      unit: "s",
      sigFigs: 3,
      mistakes: [
        {
          value: period(g10),
          why: t(
            "The lift's acceleration changes the effective $g$; only a steady lift leaves it at $10$.",
            "升降机的加速度改变了等效重力加速度，只有匀速时才是 $10$。",
          ),
        },
        {
          value: period(up ? g10.sub(a) : g10.add(a)),
          why: up
            ? t("An upward acceleration presses the bob down harder: $g' = g + a$.", "加速度向上时摆球像是更重了：$g' = g + a$。")
            : t("A downward acceleration makes the bob lighter: $g' = g - a$.", "加速度向下时摆球像是变轻了：$g' = g - a$。"),
        },
      ],
      solution: withCheck(
        t(
          `Effective gravity: $g' = g ${up ? "+" : "-"} a = 10 ${up ? "+" : "-"} ${show(a)} = ${qty(gEff, "m/s^2")}$.

$$T = 2\\pi\\sqrt{\\frac{l}{g'}} = 2\\pi\\sqrt{\\frac{${show(l)}}{${show(gEff)}}} ${approx(T, 3)} ${qty(T, "s", 3)}.$$`,
          `等效重力加速度：$g' = g ${up ? "+" : "-"} a = 10 ${up ? "+" : "-"} ${show(a)} = ${qty(gEff, "m/s^2")}$。

$$T = 2\\pi\\sqrt{\\frac{l}{g'}} = 2\\pi\\sqrt{\\frac{${show(l)}}{${show(gEff)}}} ${approx(T, 3)} ${qty(T, "s", 3)}.$$`,
        ),
        t(
          `On the ground it would be $${show(period(g10), 3)}\\ \\mathrm{s}$; the period is ${up ? "shorter" : "longer"}, as it should be for an acceleration ${up ? "upward" : "downward"}. ✓`,
          `在地面上周期为 $${show(period(g10), 3)}\\ \\mathrm{s}$；现在周期${up ? "变短" : "变长"}，与加速度${up ? "向上" : "向下"}相符。✓`,
        ),
      ),
    });
  },
};

const clockCats = {
  fast: {
    name: t("It gains time (runs fast)", "走快了"),
    not: t("Here the period gets shorter: $l$ smaller or $g$ larger.", "这里周期变短了：$l$ 变小或 $g$ 变大。"),
  },
  slow: {
    name: t("It loses time (runs slow)", "走慢了"),
    not: t("Here the period gets longer: $l$ larger or $g$ smaller.", "这里周期变长了：$l$ 变大或 $g$ 变小。"),
  },
  same: {
    name: t("It keeps time", "走时准确"),
    not: t(
      "Here neither the length nor the effective $g$ changes, and the period does not depend on anything else.",
      "这里摆长和等效重力加速度都没变，周期与其他因素无关。",
    ),
  },
} as const;

const clockCases: readonly Case<keyof typeof clockCats>[] = [
  {
    q: t(
      "A pendulum clock that keeps time is adjusted by shortening its pendulum. How does it now run?",
      "一台走时准确的摆钟，把摆长调短了。它现在怎样走时？",
    ),
    k: "fast",
    reason: t(
      "Shorter $l$ gives a shorter period: it ticks more often and **gains time**.",
      "$l$ 变短，周期变短：钟摆得更频繁，**走快了**。",
    ),
  },
  {
    q: t(
      "A pendulum clock that keeps time at the equator is taken to the North Pole. How does it run there?",
      "在赤道走时准确的摆钟被带到北极。它在那里怎样走时？",
    ),
    k: "fast",
    reason: t("$g$ is larger at the poles, so the period is shorter: it **gains time**.", "两极的 $g$ 较大，周期变短：**走快了**。"),
  },
  {
    q: t(
      "A pendulum clock with a metal rod keeps time in summer. In a cold winter the rod contracts. How does the clock run?",
      "金属摆杆的摆钟夏天走时准确。寒冷的冬天摆杆收缩。摆钟怎样走时？",
    ),
    k: "fast",
    reason: t("A shorter rod gives a shorter period: it **gains time**.", "摆杆变短，周期变短：**走快了**。"),
  },
  {
    q: t(
      "A pendulum clock is placed in a lift that is accelerating upward. How does it run while the acceleration lasts?",
      "摆钟放在向上加速的升降机中。加速期间它怎样走时？",
    ),
    k: "fast",
    reason: t(
      "Effective $g' = g + a$ is larger, so the period is shorter: it **gains time**.",
      "等效 $g' = g + a$ 变大，周期变短：**走快了**。",
    ),
  },
  {
    q: t(
      "A pendulum clock that keeps time at sea level is carried to the top of a high mountain. How does it run there?",
      "在海平面走时准确的摆钟被带到高山顶上。它在那里怎样走时？",
    ),
    k: "slow",
    reason: t(
      "$g$ is smaller farther from the Earth's centre, so the period is longer: it **loses time**.",
      "离地心越远 $g$ 越小，周期变长：**走慢了**。",
    ),
  },
  {
    q: t(
      "A pendulum clock with a metal rod keeps time in winter. In summer heat the rod expands. How does the clock run?",
      "金属摆杆的摆钟冬天走时准确。夏天受热摆杆伸长。摆钟怎样走时？",
    ),
    k: "slow",
    reason: t("A longer rod gives a longer period: it **loses time**.", "摆杆变长，周期变长：**走慢了**。"),
  },
  {
    q: t(
      "A pendulum clock that keeps time on Earth is taken to the Moon. How does it run there?",
      "在地球上走时准确的摆钟被带到月球上。它在那里怎样走时？",
    ),
    k: "slow",
    reason: t(
      "$g$ on the Moon is about a sixth of Earth's, so the period is about $\\sqrt{6}$ times as long: it **loses time**.",
      "月球上的 $g$ 约为地球的六分之一，周期约为 $\\sqrt{6}$ 倍：**走慢了**。",
    ),
  },
  {
    q: t(
      "A pendulum clock is placed in a lift that is accelerating downward. How does it run while the acceleration lasts?",
      "摆钟放在向下加速的升降机中。加速期间它怎样走时？",
    ),
    k: "slow",
    reason: t(
      "Effective $g' = g - a$ is smaller, so the period is longer: it **loses time**.",
      "等效 $g' = g - a$ 变小，周期变长：**走慢了**。",
    ),
  },
  {
    q: t(
      "The bob of a pendulum clock that keeps time is replaced by a heavier one of the same size. How does the clock now run?",
      "把走时准确的摆钟的摆球换成同样大小但更重的。摆钟现在怎样走时？",
    ),
    k: "same",
    reason: t(
      "$T = 2\\pi\\sqrt{\\frac{l}{g}}$ does not depend on the mass: it **keeps time**.",
      "$T = 2\\pi\\sqrt{\\frac{l}{g}}$ 与质量无关：**走时准确**。",
    ),
  },
  {
    q: t(
      "A pendulum clock's swing gets slightly smaller as its spring runs down, staying a small angle. How does it run?",
      "摆钟的发条渐渐松了，摆角略微变小，但仍是小角度。它怎样走时？",
    ),
    k: "same",
    reason: t(
      "For small swings the period does not depend on the amplitude (isochronism): it **keeps time**.",
      "小角度摆动时周期与振幅无关（等时性）：**走时准确**。",
    ),
  },
  {
    q: t("A pendulum clock is in a lift moving up at a steady speed. How does it run?", "摆钟放在匀速上升的升降机中。它怎样走时？"),
    k: "same",
    reason: t("No acceleration, so the effective $g$ is unchanged: it **keeps time**.", "没有加速度，等效 $g$ 不变：**走时准确**。"),
  },
  {
    q: t(
      "A pendulum clock is on a ship sailing in a straight line at a steady speed on a calm sea. How does it run?",
      "摆钟放在平静海面上匀速直线航行的船上。它怎样走时？",
    ),
    k: "same",
    reason: t("Uniform motion changes nothing: it **keeps time**.", "匀速直线运动不改变任何条件：**走时准确**。"),
  },
];

const clockFastOrSlow: KnowledgePointDef = {
  id: "pendulum-clock-fast-or-slow",
  title: t("Does a pendulum clock gain or lose?", "摆钟变快还是变慢"),
  explanation: t(
    `A pendulum clock counts swings: each swing moves the hands on by a fixed amount. So

- if the period gets **shorter**, it swings more often and **gains** time (runs fast);
- if the period gets **longer**, it **loses** time (runs slow).

From $T = 2\\pi\\sqrt{\\frac{l}{g}}$, only the length $l$ and the (effective) $g$ matter: longer $l$ or smaller $g$ makes it slow; shorter $l$ or larger $g$ makes it fast. Mass and small changes of amplitude change nothing.

> **Watch out.** A larger period means a **slower** clock, not a faster one: fewer swings in each real hour.`,
    `摆钟是数摆动次数的：每摆动一次，指针走过固定的量。所以

- 周期变**短**，摆动更频繁，钟**走快**了；
- 周期变**长**，钟**走慢**了。

由 $T = 2\\pi\\sqrt{\\frac{l}{g}}$，只有摆长 $l$ 和（等效）重力加速度 $g$ 起作用：$l$ 变长或 $g$ 变小，钟走慢；$l$ 变短或 $g$ 变大，钟走快。质量以及振幅的微小变化都没有影响。

> **注意。** 周期变大表示钟**走慢**了，不是走快了：每个真实的小时里摆动的次数少了。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      clockCats,
      clockCases,
      t(
        "Decide whether $l$ or the effective $g$ changes, then whether the period gets shorter (fast) or longer (slow).",
        "判断 $l$ 或等效 $g$ 是否改变，再看周期变短（走快）还是变长（走慢）。",
      ),
    ),
};

/** planets are a pendulum's period on Earth in s, and a planet's mass and radius as multiples of the Earth's. */
const planets = [
  [2, 8, 2],
  [1, 1, 2],
  [1.5, 2, 2],
  [2, 16, 2],
  [1, 0.5, 0.5],
  [3, 1, 0.5],
  [2, 27, 3],
  [1.2, 4, 1],
  [2, 1, 1.5],
  [1.6, 2, 1],
  [2.4, 1, 2],
  [1, 9, 1.5],
] as const;

const pendulumOnPlanet: KnowledgePointDef = {
  id: "pendulum-on-another-planet",
  title: t("A pendulum on another planet", "其他星球上的单摆"),
  explanation: t(
    `At a planet's surface $g = \\frac{GM}{R^{2}}$, so a planet with $p$ times the Earth's mass and $q$ times its radius has

$$\\frac{g'}{g} = \\frac{p}{q^{2}}.$$

The same pendulum then has period $T' = T\\sqrt{\\frac{g}{g'}} = T\\,\\frac{q}{\\sqrt{p}}$: weaker gravity, slower swings.

> **Watch out.** The period goes as $\\frac{1}{\\sqrt{g}}$, not $\\frac{1}{g}$: gravity a quarter as strong doubles the period, it does not make it four times as long.`,
    `星球表面 $g = \\frac{GM}{R^{2}}$。质量是地球 $p$ 倍、半径是地球 $q$ 倍的星球上

$$\\frac{g'}{g} = \\frac{p}{q^{2}}.$$

同一单摆在那里的周期为 $T' = T\\sqrt{\\frac{g}{g'}} = T\\,\\frac{q}{\\sqrt{p}}$：重力越弱，摆得越慢。

> **注意。** 周期与 $\\frac{1}{\\sqrt{g}}$ 成正比，不是与 $\\frac{1}{g}$ 成正比：重力变为四分之一，周期变为两倍，而不是四倍。`,
  ),
  generate(rng) {
    const [Tn, p, q] = rng.cycle(planets);
    const T = n(Tn);
    const ratio = n(p).div(n(q).mul(n(q)));
    const T2 = num((Tn * q) / Math.sqrt(p));
    return quantityProblem({
      prompt: t(
        `A simple pendulum has a period of $${qty(T, "s")}$ on the Earth. It is taken to a planet with $${show(n(p))}$ times the Earth's mass and $${show(n(q))}$ times its radius. What is its period there?`,
        `某单摆在地球上的周期为 $${qty(T, "s")}$。把它带到质量是地球的 $${show(n(p))}$ 倍、半径是地球的 $${show(n(q))}$ 倍的星球上，它的周期是多少？`,
      ),
      answer: T2,
      unit: "s",
      sigFigs: 3,
      mistakes: [
        {
          value: num((Tn * Math.sqrt(p)) / q),
          why: t(
            "Weaker gravity means a longer period: $T' = T\\sqrt{\\frac{g}{g'}}$, not $T\\sqrt{\\frac{g'}{g}}$.",
            "重力越弱周期越长：$T' = T\\sqrt{\\frac{g}{g'}}$，不是 $T\\sqrt{\\frac{g'}{g}}$。",
          ),
        },
        {
          value: T.div(ratio),
          why: t(
            "The period goes as $\\frac{1}{\\sqrt{g}}$: take the square root of the ratio.",
            "周期与 $\\frac{1}{\\sqrt{g}}$ 成正比，要对比值开方。",
          ),
        },
        {
          value: num((Tn * Math.sqrt(q)) / Math.sqrt(p)),
          why: t("$g \\propto \\frac{M}{R^{2}}$: the radius is squared.", "$g \\propto \\frac{M}{R^{2}}$：半径要平方。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\frac{g'}{g} = \\frac{p}{q^{2}} = \\frac{${show(n(p))}}{${show(n(q))}^{2}} = ${show(ratio, 3)}$.

$$T' = T\\sqrt{\\frac{g}{g'}} = ${show(T)} \\times \\sqrt{\\frac{1}{${show(ratio, 3)}}} ${approx(T2, 3)} ${qty(T2, "s", 3)}.$$`,
          `$\\frac{g'}{g} = \\frac{p}{q^{2}} = \\frac{${show(n(p))}}{${show(n(q))}^{2}} = ${show(ratio, 3)}$。

$$T' = T\\sqrt{\\frac{g}{g'}} = ${show(T)} \\times \\sqrt{\\frac{1}{${show(ratio, 3)}}} ${approx(T2, 3)} ${qty(T2, "s", 3)}.$$`,
        ),
        t(
          `Gravity there is ${ratio.cmp(n(1)) < 0 ? "weaker" : "stronger"}, and the period is ${ratio.cmp(n(1)) < 0 ? "longer" : "shorter"} than $${show(T)}\\ \\mathrm{s}$, as it should be. ✓`,
          `那里重力${ratio.cmp(n(1)) < 0 ? "较弱" : "较强"}，周期比 $${show(T)}\\ \\mathrm{s}$ ${ratio.cmp(n(1)) < 0 ? "长" : "短"}，正应如此。✓`,
        ),
      ),
    });
  },
};

/** pendulumsInOtherConditions teaches the period of a pendulum in an accelerating lift, whether a pendulum clock gains or loses, and its period on another planet. */
export const pendulumsInOtherConditions: TopicDef = {
  id: "pendulums-in-other-conditions",
  title: t("Pendulums in Other Conditions", "不同条件下的单摆"),
  summary: t(
    "Find the period of a pendulum in an accelerating lift and on another planet, and decide whether a pendulum clock gains or loses time when its length or gravity changes.",
    "求单摆在加速升降机中和其他星球上的周期，判断摆长或重力变化时摆钟变快还是变慢。",
  ),
  strand: "mechanics",
  prerequisites: ["simple-pendulum", "universal-gravitation"],
  encompasses: [],
  intro: t(
    `The period of a simple pendulum, $T = 2\\pi\\sqrt{\\frac{l}{g}}$, depends on only two things: its length and gravity. That is what made pendulum clocks so good, and also what makes them sensitive.

Carry a clock up a mountain, to the pole, or to the Moon, and $g$ changes; let its rod expand in summer, and $l$ changes. Put it in an accelerating lift and the bob feels an effective gravity different from $g$.

Each time, the same formula says by how much the period changes, and whether the clock will gain or lose.`,
    `单摆的周期 $T = 2\\pi\\sqrt{\\frac{l}{g}}$ 只取决于两个量：摆长和重力加速度。这正是摆钟准确的原因，也使它对这两个量很敏感。

把钟带上高山、带到两极或月球，$g$ 就变了；夏天摆杆受热伸长，$l$ 就变了；放进加速的升降机，摆球感受到的等效重力加速度也不同于 $g$。

每一种情况，都用同一个公式求出周期变化多少，判断钟是变快还是变慢。`,
  ),
  knowledgePoints: [pendulumInLift, clockFastOrSlow, pendulumOnPlanet],
};

// Multiple solutions of waves

/** snapshots draws a wave at t = 0 (solid) and at a later time (dashed), shifted forward along x by a fraction f of a wavelength λ, over two wavelengths. */
const snapshots = (lambda: number, f: number, A: number): Figure => {
  const wave = (shift: number): [number, number][] => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 96; i++) {
      const x = (i / 96) * 2 * lambda;
      pts.push([x, A * Math.sin((2 * Math.PI * (x - shift)) / lambda)]);
    }
    return pts;
  };
  return fig(
    graph({ xMax: 2 * lambda, xStep: lambda / 4, xLabelEvery: 2, yMin: -A, yMax: A, yStep: A, xName: "x/m", yName: "y/cm" }, [
      { kind: "line", points: wave(0), accent: true },
      { kind: "line", points: wave(f * lambda), tone: "action", dashed: true },
    ]),
    "Two snapshots of a sine wave along the x-axis over two wavelengths: a solid curve and a dashed curve shifted from it.",
    "沿 x 轴两个波长的正弦波的两个时刻的波形：一条实线和一条相对它错开的虚线。",
  );
};

const snapshotHead = (lambda: number, dt: Q) =>
  t(
    `The solid curve is the shape of a transverse wave along the $x$-axis at $t = 0$, and the dashed curve its shape at $t = ${show(dt)}\\ \\mathrm{s}$. The wavelength is $${lambda}\\ \\mathrm{m}$.`,
    `实线是沿 $x$ 轴传播的横波在 $t = 0$ 时的波形，虚线是 $t = ${show(dt)}\\ \\mathrm{s}$ 时的波形。波长为 $${lambda}\\ \\mathrm{m}$。`,
  );

/** pairs are a wavelength in m, the dashed curve's shift as a fraction of it, the time between the snapshots in s, and the direction of travel. */
const pairs = [
  [4, 0.25, 0.5, "right"],
  [4, 0.25, 0.5, "left"],
  [8, 0.75, 0.3, "right"],
  [8, 0.75, 0.2, "left"],
  [2, 0.25, 0.1, "right"],
  [12, 0.25, 1, "left"],
  [6, 0.75, 0.9, "right"],
  [4, 0.75, 0.1, "left"],
  [16, 0.25, 0.4, "right"],
  [2, 0.75, 0.5, "left"],
  [8, 0.25, 0.25, "right"],
  [6, 0.25, 1.5, "left"],
] as const;

const speedFromSnapshots: KnowledgePointDef = {
  id: "wave-speed-from-two-snapshots",
  title: t("Wave speed from two snapshots", "由两个时刻的波形求波速"),
  explanation: t(
    `Two snapshots of a wave, $\\Delta t$ apart, show how far the shape has moved. But a wave looks the same after moving a whole wavelength, so the distance moved is not unique:

- travelling towards $+x$: $\\Delta x = n\\lambda + d_{+}$, where $d_{+}$ is the shift of the dashed curve to the right (less than $\\lambda$);
- travelling towards $-x$: $\\Delta x = n\\lambda + d_{-}$, with $d_{-} = \\lambda - d_{+}$;

with $n = 0, 1, 2, \\dots$, and $v = \\frac{\\Delta x}{\\Delta t}$. If we are told $\\Delta t < T$, the wave moved less than a wavelength, so $n = 0$ and the answer is unique.

> **Watch out.** A shift of $\\frac{\\lambda}{4}$ to the right is the same picture as a shift of $\\frac{3\\lambda}{4}$ to the left. Use the shift **in the direction of travel**.`,
    `相隔 $\\Delta t$ 的两个波形可以显示波形移动了多远。但波形平移一个整波长后看起来完全一样，所以移动的距离不唯一：

- 沿 $+x$ 方向传播：$\\Delta x = n\\lambda + d_{+}$，$d_{+}$ 是虚线相对实线向右错开的距离（小于 $\\lambda$）；
- 沿 $-x$ 方向传播：$\\Delta x = n\\lambda + d_{-}$，$d_{-} = \\lambda - d_{+}$；

其中 $n = 0, 1, 2, \\dots$，$v = \\frac{\\Delta x}{\\Delta t}$。若已知 $\\Delta t < T$，波传播的距离小于一个波长，$n = 0$，答案唯一。

> **注意。** 向右错开 $\\frac{\\lambda}{4}$ 与向左错开 $\\frac{3\\lambda}{4}$ 是同一幅图。要用**沿传播方向**错开的距离。`,
  ),
  generate(rng) {
    const [lambda, f, dtn, dir] = rng.cycle(pairs);
    const dt = n(dtn);
    const L = n(lambda);
    const dRight = L.mul(n(f));
    const dLeft = L.sub(dRight);
    const right = dir === "right";
    const dx = right ? dRight : dLeft;
    const v = dx.div(dt);
    const other = (right ? dLeft : dRight).div(dt);
    return {
      ...quantityProblem({
        prompt: t(
          `${snapshotHead(lambda, dt).en} The wave travels in the ${right ? "$+x$" : "$-x$"} direction, and its period is longer than $${show(dt)}\\ \\mathrm{s}$. What is the wave speed?`,
          `${snapshotHead(lambda, dt)["zh-CN"]}波沿 ${right ? "$+x$" : "$-x$"} 方向传播，周期大于 $${show(dt)}\\ \\mathrm{s}$。波速是多少？`,
        ),
        answer: v,
        unit: "m/s",
        sigFigs: 3,
        mistakes: [
          { value: other, why: t("That shift is the one for the other direction of travel.", "那是波沿另一方向传播时对应的距离。") },
          {
            value: dx.add(L).div(dt),
            why: t(
              "$T > \\Delta t$ means the wave moved less than one wavelength: $n = 0$.",
              "$T > \\Delta t$ 说明波传播的距离小于一个波长：$n = 0$。",
            ),
          },
          { value: L.div(dt), why: t("The wave moved only part of a wavelength in this time.", "这段时间内波只传播了波长的一部分。") },
        ],
        solution: withCheck(
          t(
            `The dashed curve is the solid one moved ${right ? "right" : "left"} by $${show(dx)}\\ \\mathrm{m}$ (${right ? "" : `$\\lambda - ${show(dRight)} = ${show(dx)}\\ \\mathrm{m}$, `}less than $\\lambda$). Since $T > \\Delta t$, that is the whole distance moved.

$$v = \\frac{\\Delta x}{\\Delta t} = \\frac{${show(dx)}}{${show(dt)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}.$$`,
            `虚线是实线向${right ? "右" : "左"}平移 $${show(dx)}\\ \\mathrm{m}$ 得到的（${right ? "" : `$\\lambda - ${show(dRight)} = ${show(dx)}\\ \\mathrm{m}$，`}小于 $\\lambda$）。因为 $T > \\Delta t$，这就是波传播的全部距离。

$$v = \\frac{\\Delta x}{\\Delta t} = \\frac{${show(dx)}}{${show(dt)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}.$$`,
          ),
          t(
            `The period is $T = \\frac{\\lambda}{v} = \\frac{${lambda}}{${show(v, 3)}} ${approx(L.div(v), 3)} ${show(L.div(v), 3)}\\ \\mathrm{s}$, indeed longer than $${show(dt)}\\ \\mathrm{s}$. ✓`,
            `周期 $T = \\frac{\\lambda}{v} = \\frac{${lambda}}{${show(v, 3)}} ${approx(L.div(v), 3)} ${show(L.div(v), 3)}\\ \\mathrm{s}$，确实大于 $${show(dt)}\\ \\mathrm{s}$。✓`,
          ),
        ),
      }),
      figure: snapshots(lambda, f, 5),
    };
  },
};

const travelCats = {
  right: {
    name: t("Towards $+x$", "沿 $+x$ 方向"),
    not: t(
      "Divide $v\\Delta t$ by $\\lambda$: the leftover fraction matches the shift of the dashed curve to the right.",
      "用 $v\\Delta t$ 除以 $\\lambda$：余下的部分与虚线向右错开的距离相符。",
    ),
  },
  left: {
    name: t("Towards $-x$", "沿 $-x$ 方向"),
    not: t(
      "Divide $v\\Delta t$ by $\\lambda$: the leftover fraction matches the shift of the dashed curve to the left.",
      "用 $v\\Delta t$ 除以 $\\lambda$：余下的部分与虚线向左错开的距离相符。",
    ),
  },
} as const;

/** directions are a wavelength in m, the dashed curve's shift to the right as a fraction of it, the time between the snapshots in s, the wave speed in m/s and the direction it implies. */
const directions = [
  [4, 0.25, 0.5, 10, "right"],
  [4, 0.25, 0.5, 14, "left"],
  [8, 0.75, 0.2, 70, "right"],
  [8, 0.75, 0.2, 90, "left"],
  [2, 0.25, 0.1, 45, "right"],
  [2, 0.25, 0.1, 35, "left"],
  [6, 0.75, 0.5, 21, "right"],
  [6, 0.75, 0.5, 27, "left"],
  [12, 0.25, 1, 15, "right"],
  [12, 0.25, 1, 21, "left"],
  [4, 0.75, 0.2, 55, "right"],
  [4, 0.75, 0.2, 65, "left"],
] as const;

const directionFromSpeed: KnowledgePointDef = {
  id: "direction-from-the-wave-speed",
  title: t("Direction of travel from the speed", "由波速判断传播方向"),
  explanation: t(
    `If the speed is known, the two snapshots tell the direction. Work out how far the wave moved and compare it with whole wavelengths:

$$\\frac{\\Delta x}{\\lambda} = \\frac{v\\Delta t}{\\lambda} = n + \\text{(a fraction)}.$$

The whole wavelengths change nothing in the picture; the leftover fraction is the visible shift. If it equals the dashed curve's shift to the right, $\\frac{d_{+}}{\\lambda}$, the wave travels towards $+x$; if it equals the shift to the left, $1 - \\frac{d_{+}}{\\lambda}$, towards $-x$.

> **Watch out.** Throw away the whole wavelengths first, then compare: a wave that moved $1\\frac{3}{4}$ wavelengths shows the same picture as one that moved $\\frac{3}{4}$.`,
    `已知波速时，由两个时刻的波形可以判断传播方向。先求波传播的距离，再与整波长比较：

$$\\frac{\\Delta x}{\\lambda} = \\frac{v\\Delta t}{\\lambda} = n + \\text{（小数部分）}.$$

整数个波长不改变波形，余下的小数部分才是看得见的平移。若它等于虚线向右错开的 $\\frac{d_{+}}{\\lambda}$，波沿 $+x$ 方向传播；若等于向左错开的 $1 - \\frac{d_{+}}{\\lambda}$，波沿 $-x$ 方向传播。

> **注意。** 先去掉整数个波长再比较：传播了 $1\\frac{3}{4}$ 个波长与传播了 $\\frac{3}{4}$ 个波长，波形图是一样的。`,
  ),
  generate(rng) {
    const c = rng.cycle(directions);
    const [lambda, f, dtn, vn, k] = c;
    const dt = n(dtn);
    const dx = n(vn).mul(dt);
    const ratio = dx.div(n(lambda));
    const whole = Math.floor(ratio.toNumber() + 1e-9);
    const frac = ratio.sub(n(whole));
    const problem = classify(
      rng,
      travelCats,
      [
        {
          q: t(
            `${snapshotHead(lambda, dt).en} The wave speed is $${show(n(vn))}\\ \\mathrm{m/s}$. Which way does the wave travel?`,
            `${snapshotHead(lambda, dt)["zh-CN"]}波速为 $${show(n(vn))}\\ \\mathrm{m/s}$。波沿哪个方向传播？`,
          ),
          k,
          reason: t(
            `In $${show(dt)}\\ \\mathrm{s}$ the wave moves $\\Delta x = ${show(n(vn))} \\times ${show(dt)} = ${show(dx)}\\ \\mathrm{m} = ${show(ratio)}\\lambda$: $${whole}$ whole wavelength${whole === 1 ? "" : "s"} and $${show(frac)}\\lambda$ more.

The dashed curve is the solid one shifted $${show(n(f))}\\lambda$ to the right, or $${show(n(1 - f))}\\lambda$ to the left. The leftover $${show(frac)}\\lambda$ matches the shift to the **${k === "right" ? "right" : "left"}**, so the wave travels towards ${k === "right" ? "$+x$" : "$-x$"}.`,
            `$${show(dt)}\\ \\mathrm{s}$ 内波传播 $\\Delta x = ${show(n(vn))} \\times ${show(dt)} = ${show(dx)}\\ \\mathrm{m} = ${show(ratio)}\\lambda$，即 $${whole}$ 个整波长再加 $${show(frac)}\\lambda$。

虚线相当于实线向右平移 $${show(n(f))}\\lambda$，或向左平移 $${show(n(1 - f))}\\lambda$。余下的 $${show(frac)}\\lambda$ 与**向${k === "right" ? "右" : "左"}**平移相符，所以波沿 ${k === "right" ? "$+x$" : "$-x$"} 方向传播。`,
          ),
        },
      ],
      t(
        `Shift the solid curve ${k === "right" ? "right" : "left"} by $${show(frac)}\\lambda = ${show(frac.mul(n(lambda)))}\\ \\mathrm{m}$: it lands on the dashed curve. ✓`,
        `把实线向${k === "right" ? "右" : "左"}平移 $${show(frac)}\\lambda = ${show(frac.mul(n(lambda)))}\\ \\mathrm{m}$，恰好与虚线重合。✓`,
      ),
    );
    return { ...problem, figure: snapshots(lambda, f, 5) };
  },
};

/** pointPairs are whether two points are at a crest and a trough ("opposite") or both at crests ("same"), their distance in m, the number n of the solution, and a range of wavelengths that picks it. */
const pointPairs = [
  ["opposite", 3, 1, "1.5", "3"],
  ["same", 4, 1, "3", ""],
  ["opposite", 6, 0, "6", ""],
  ["same", 6, 2, "2.5", "5"],
  ["opposite", 5, 2, "1.5", "3"],
  ["same", 9, 3, "2.5", "4"],
  ["opposite", 1.5, 1, "0.8", "2"],
  ["same", 10, 4, "2.2", "3"],
  ["opposite", 7, 3, "1.6", "2.5"],
  ["same", 12, 2, "5", "10"],
  ["opposite", 4.5, 1, "2", "5"],
  ["same", 2.4, 3, "0.7", "1"],
] as const;

const twoPoints: KnowledgePointDef = {
  id: "wavelength-from-two-points",
  title: t("Wavelength from two points on a wave", "由两质点的位置求波长"),
  explanation: t(
    `Two points a distance $s$ apart on a wave, seen at one moment, fix the wavelength only up to whole wavelengths:

- one at a **crest** and the other at a **trough**: $s = (n + \\frac{1}{2})\\lambda$, so $\\lambda = \\frac{2s}{2n + 1}$, giving $2s, \\frac{2s}{3}, \\frac{2s}{5}, \\dots$;
- **both** at crests (with crests between them possible): $s = n\\lambda$ with $n \\ge 1$, so $\\lambda = \\frac{s}{n}$, giving $s, \\frac{s}{2}, \\frac{s}{3}, \\dots$

An extra condition, such as a range for $\\lambda$, picks out one $n$.

> **Watch out.** Do not assume the two points are the nearest crest and trough. Unless told so, any number of whole wavelengths may lie between them.`,
    `波上相距 $s$ 的两个质点，在同一时刻的位置只能确定波长到整波长的不确定：

- 一个在**波峰**、另一个在**波谷**：$s = (n + \\frac{1}{2})\\lambda$，$\\lambda = \\frac{2s}{2n + 1}$，可能为 $2s, \\frac{2s}{3}, \\frac{2s}{5}, \\dots$；
- **都**在波峰（中间可以还有波峰）：$s = n\\lambda$，$n \\ge 1$，$\\lambda = \\frac{s}{n}$，可能为 $s, \\frac{s}{2}, \\frac{s}{3}, \\dots$

再加一个条件（如 $\\lambda$ 的范围），才能确定 $n$。

> **注意。** 不要以为两点之间就是相邻的波峰和波谷。除非题目说明，它们之间可以隔着任意整数个波长。`,
  ),
  generate(rng) {
    const [kind, s, k, lo, hi] = rng.cycle(pointPairs);
    const S = n(s);
    const opp = kind === "opposite";
    const lam = (j: number) => (opp ? S.mul(n(2)).div(n(2 * j + 1)) : S.div(n(j)));
    const L = lam(k);
    const range =
      hi === ""
        ? t(`longer than $${lo}\\ \\mathrm{m}$`, `大于 $${lo}\\ \\mathrm{m}$`)
        : t(`between $${lo}\\ \\mathrm{m}$ and $${hi}\\ \\mathrm{m}$`, `在 $${lo}\\ \\mathrm{m}$ 与 $${hi}\\ \\mathrm{m}$ 之间`);
    const where = opp ? t("P is at a crest and Q is at a trough", "P 在波峰，Q 在波谷") : t("P and Q are both at crests", "P、Q 都在波峰");
    const mistakes = [
      {
        value: lam(k + 1),
        why: t("That wavelength lies outside the given range; try the next $n$.", "这个波长不在给定范围内，换相邻的 $n$ 试试。"),
      },
      ...((opp ? k > 0 : k > 1)
        ? [{ value: lam(k - 1), why: t("That wavelength lies outside the given range.", "这个波长不在给定范围内。") }]
        : []),
      {
        value: opp ? S : S.mul(n(2)),
        why: opp
          ? t(
              "A crest and a trough are half a wavelength apart (plus whole wavelengths), not one.",
              "波峰和波谷相距半个波长（再加整数个波长），不是一个波长。",
            )
          : t("Two crests are a whole number of wavelengths apart, not half.", "两个波峰相距整数个波长，不是半个。"),
      },
    ];
    const list = [0, 1, 2, 3].map((j) => (opp ? j : j + 1)).map((j) => show(lam(j), 3));
    return quantityProblem({
      prompt: t(
        `P and Q are two points $${qty(S, "m")}$ apart along the direction a transverse wave travels. At a certain moment ${where.en}. The wavelength is known to be ${range.en}. What is it?`,
        `P、Q 是横波传播方向上相距 $${qty(S, "m")}$ 的两个质点。某时刻${where["zh-CN"]}。已知波长${range["zh-CN"]}。波长是多少？`,
      ),
      answer: L,
      unit: "m",
      sigFigs: 3,
      mistakes,
      solution: withCheck(
        t(
          `${opp ? `A crest and a trough: $s = (n + \\frac{1}{2})\\lambda$, so $\\lambda = \\frac{2s}{2n + 1}$, with $n = 0, 1, 2, \\dots$` : `Two crests: $s = n\\lambda$, so $\\lambda = \\frac{s}{n}$, with $n = 1, 2, 3, \\dots$`} The possible wavelengths are $${list.join(",\\ ")}, \\dots\\ \\mathrm{m}$.

Only $n = ${k}$ gives a wavelength ${range.en}: $\\lambda ${approx(L, 3)} ${qty(L, "m", 3)}$.`,
          `${opp ? "一个波峰一个波谷：$s = (n + \\frac{1}{2})\\lambda$，$\\lambda = \\frac{2s}{2n + 1}$，$n = 0, 1, 2, \\dots$" : "两个波峰：$s = n\\lambda$，$\\lambda = \\frac{s}{n}$，$n = 1, 2, 3, \\dots$"}可能的波长为 $${list.join(",\\ ")}, \\dots\\ \\mathrm{m}$。

只有 $n = ${k}$ 时波长${range["zh-CN"]}：$\\lambda ${approx(L, 3)} ${qty(L, "m", 3)}$。`,
        ),
        t(
          `$${show(S)}\\ \\mathrm{m} \\div ${show(L, 3)}\\ \\mathrm{m} = ${show(S.div(L), 3)}$ wavelengths, ${opp ? "a whole number plus a half: crest to trough" : "a whole number: crest to crest"}. ✓`,
          `$${show(S)}\\ \\mathrm{m} \\div ${show(L, 3)}\\ \\mathrm{m} = ${show(S.div(L), 3)}$ 个波长，${opp ? "是整数加半个：波峰到波谷" : "是整数：波峰到波峰"}。✓`,
        ),
      ),
    });
  },
};

/** multipleSolutionsOfWaves teaches why wave problems can have many answers: the speed from two snapshots, the direction from a known speed, and the wavelength from two points. */
export const multipleSolutionsOfWaves: TopicDef = {
  id: "multiple-solutions-of-waves",
  title: t("Multiple Solutions of Waves", "波的多解问题"),
  summary: t(
    "Find a wave's speed from two snapshots, its direction of travel from a known speed, and its wavelength from two points, allowing for whole periods and wavelengths.",
    "考虑整数个周期和波长，由两个时刻的波形求波速，由已知波速判断传播方向，由两个质点的位置求波长。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["wave-graphs"],
  encompasses: [],
  intro: t(
    `A wave repeats itself in space every wavelength and in time every period. That makes a single snapshot, or two of them, ambiguous: the shape after moving a quarter of a wavelength looks exactly like the shape after moving a wavelength and a quarter.

So many wave problems have not one answer but a family: $\\Delta x = n\\lambda + d$, and $n$ can be $0, 1, 2$ or more. And unless the direction is given, the shift can be read either way.

The skill is to write the whole family first, and then use whatever else is known, a direction, a speed, a range, to choose the member that fits.`,
    `波在空间上每隔一个波长重复一次，在时间上每隔一个周期重复一次。这使得一个或两个时刻的波形都可能有歧义：平移四分之一波长后的波形，与平移一又四分之一个波长后的完全一样。

所以很多波的问题答案不是一个，而是一族：$\\Delta x = n\\lambda + d$，$n$ 可以是 $0, 1, 2$ 或更多。如果不知道传播方向，平移还可以从两个方向来理解。

解题的方法是先写出这一族解，再用其他已知条件（方向、波速、范围）选出符合的那一个。`,
  ),
  knowledgePoints: [speedFromSnapshots, directionFromSpeed, twoPoints],
};

// Colour and refractive index

const colourCats = {
  red: {
    name: t("Red light", "红光"),
    not: t(
      "Red light has the smallest refractive index: it bends least, travels fastest in glass and has the largest critical angle.",
      "红光的折射率最小：偏折最小，在玻璃中最快，临界角最大。",
    ),
  },
  violet: {
    name: t("Violet light", "紫光"),
    not: t(
      "Violet light has the largest refractive index: it bends most, travels slowest in glass and has the smallest critical angle.",
      "紫光的折射率最大：偏折最大，在玻璃中最慢，临界角最小。",
    ),
  },
} as const;

const colourCases: readonly Case<keyof typeof colourCats>[] = [
  {
    q: t("Which travels faster in glass, red light or violet light?", "在玻璃中，红光和紫光哪个传播得快？"),
    k: "red",
    reason: t("$v = \\frac{c}{n}$ and red has the smaller $n$: **red** is faster.", "$v = \\frac{c}{n}$，红光的 $n$ 较小：**红光**快。"),
  },
  {
    q: t("White light passes through a glass prism. Which colour is deviated least?", "白光通过玻璃三棱镜。哪种色光偏折最小？"),
    k: "red",
    reason: t("The smallest refractive index gives the least bending: **red**.", "折射率最小，偏折最小：**红光**。"),
  },
  {
    q: t("Which has the larger critical angle in glass, red or violet light?", "在玻璃中，红光和紫光哪个的临界角大？"),
    k: "red",
    reason: t(
      "$\\sin C = \\frac{1}{n}$: the smaller $n$ of red gives the **larger** critical angle.",
      "$\\sin C = \\frac{1}{n}$：红光的 $n$ 小，临界角**大**。",
    ),
  },
  {
    q: t(
      "With the same double-slit apparatus, which colour gives the wider fringe spacing?",
      "用同一双缝干涉装置，哪种色光的条纹间距较宽？",
    ),
    k: "red",
    reason: t(
      "$\\Delta x = \\frac{l}{d}\\lambda$ and red has the longest wavelength: **red**.",
      "$\\Delta x = \\frac{l}{d}\\lambda$，红光波长最长：**红光**。",
    ),
  },
  {
    q: t(
      "White light inside glass meets the surface at a growing angle of incidence. Which colour is the last to keep emerging, just before all are totally reflected?",
      "玻璃中的白光射向表面，入射角逐渐增大。在全部发生全反射之前，最后仍能射出的是哪种色光？",
    ),
    k: "red",
    reason: t(
      "Red has the largest critical angle, so it is the last to be totally reflected: **red**.",
      "红光的临界角最大，最后发生全反射：**红光**。",
    ),
  },
  {
    q: t(
      "A glass lens is used with red and with violet light. For which colour is its focal length longer?",
      "同一玻璃透镜分别用红光和紫光照射。对哪种色光焦距较长？",
    ),
    k: "red",
    reason: t("Red is bent least, so it comes to a focus farther away: **red**.", "红光偏折最小，会聚点较远：**红光**。"),
  },
  {
    q: t("For which colour does glass have the greatest refractive index, red or violet?", "玻璃对红光和紫光，哪个折射率大？"),
    k: "violet",
    reason: t("The refractive index grows with frequency: **violet** has the greatest.", "折射率随频率增大而增大：**紫光**最大。"),
  },
  {
    q: t("White light passes through a glass prism. Which colour is deviated most?", "白光通过玻璃三棱镜。哪种色光偏折最大？"),
    k: "violet",
    reason: t("The greatest refractive index gives the most bending: **violet**.", "折射率最大，偏折最大：**紫光**。"),
  },
  {
    q: t(
      "White light inside glass meets the surface at a growing angle of incidence. Which colour is totally reflected first?",
      "玻璃中的白光射向表面，入射角逐渐增大。哪种色光最先发生全反射？",
    ),
    k: "violet",
    reason: t(
      "Violet has the smallest critical angle, so it is reflected first: **violet**.",
      "紫光的临界角最小，最先发生全反射：**紫光**。",
    ),
  },
  {
    q: t("Which travels slower in glass, red light or violet light?", "在玻璃中，红光和紫光哪个传播得慢？"),
    k: "violet",
    reason: t("$v = \\frac{c}{n}$ with the larger $n$: **violet** is slower.", "$v = \\frac{c}{n}$，$n$ 较大：**紫光**慢。"),
  },
  {
    q: t("Which colour of visible light has the highest frequency?", "可见光中哪种色光的频率最高？"),
    k: "violet",
    reason: t(
      "Visible frequencies run from red (lowest) to violet (highest): **violet**.",
      "可见光频率从红光（最低）到紫光（最高）：**紫光**。",
    ),
  },
  {
    q: t(
      "With the same double-slit apparatus, which colour gives the narrowest fringe spacing?",
      "用同一双缝干涉装置，哪种色光的条纹间距最窄？",
    ),
    k: "violet",
    reason: t(
      "Violet has the shortest wavelength, so $\\Delta x = \\frac{l}{d}\\lambda$ is smallest: **violet**.",
      "紫光波长最短，$\\Delta x = \\frac{l}{d}\\lambda$ 最小：**紫光**。",
    ),
  },
];

const whichColour: KnowledgePointDef = {
  id: "red-or-violet",
  title: t("Red or violet?", "红光还是紫光"),
  explanation: t(
    `A medium's refractive index is slightly different for each colour: it **grows with frequency**, from red (least) to violet (most). That is why a prism spreads white light into a spectrum. From red to violet:

| | Red | → | Violet |
| :--- | :--- | :--- | :--- |
| frequency | lowest | | highest |
| wavelength (in vacuum) | longest | | shortest |
| refractive index $n$ | smallest | | largest |
| bending by a prism | least | | most |
| speed in glass, $\\frac{c}{n}$ | fastest | | slowest |
| critical angle, $\\sin C = \\frac{1}{n}$ | largest | | smallest |

> **Watch out.** Larger $n$ means **smaller** critical angle and **lower** speed: violet is totally reflected first, red last.`,
    `同一介质对不同色光的折射率略有不同：折射率**随频率增大而增大**，红光最小，紫光最大。所以三棱镜能把白光分成光谱。从红光到紫光：

| | 红光 | → | 紫光 |
| :--- | :--- | :--- | :--- |
| 频率 | 最低 | | 最高 |
| 波长（真空中） | 最长 | | 最短 |
| 折射率 $n$ | 最小 | | 最大 |
| 经三棱镜的偏折 | 最小 | | 最大 |
| 在玻璃中的速度 $\\frac{c}{n}$ | 最快 | | 最慢 |
| 临界角 $\\sin C = \\frac{1}{n}$ | 最大 | | 最小 |

> **注意。** $n$ 越大，临界角越**小**，速度越**慢**：紫光最先发生全反射，红光最后。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      colourCats,
      colourCases,
      t(
        "Start from the refractive index: red smallest, violet largest; then follow $v = \\frac{c}{n}$, $\\sin C = \\frac{1}{n}$ and the bending.",
        "从折射率出发：红光最小，紫光最大；再由 $v = \\frac{c}{n}$、$\\sin C = \\frac{1}{n}$ 和偏折程度推出结论。",
      ),
    ),
};

/** media are a medium's names, its refractive indices for red and for violet light, the colour asked about, and whether its critical angle or its speed is asked. */
const media = [
  ["crown glass", "冕牌玻璃", 1.5, 1.53, "red", "C"],
  ["crown glass", "冕牌玻璃", 1.5, 1.53, "violet", "v"],
  ["flint glass", "火石玻璃", 1.61, 1.66, "violet", "C"],
  ["flint glass", "火石玻璃", 1.61, 1.66, "red", "v"],
  ["water", "水", 1.33, 1.34, "red", "C"],
  ["water", "水", 1.33, 1.34, "violet", "v"],
  ["fused quartz", "石英玻璃", 1.45, 1.47, "violet", "C"],
  ["fused quartz", "石英玻璃", 1.45, 1.47, "red", "v"],
  ["dense flint glass", "重火石玻璃", 1.62, 1.68, "red", "C"],
  ["dense flint glass", "重火石玻璃", 1.62, 1.68, "violet", "v"],
  ["diamond", "金刚石", 2.41, 2.45, "violet", "C"],
  ["diamond", "金刚石", 2.41, 2.45, "red", "v"],
] as const;

const colourNumbers: KnowledgePointDef = {
  id: "critical-angle-and-speed-of-each-colour",
  title: t("Critical angle and speed of each colour", "各色光的临界角和速度"),
  explanation: t(
    `For each colour use its own refractive index:

$$v = \\frac{c}{n}, \\qquad \\sin C = \\frac{1}{n}, \\qquad c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}.$$

For crown glass with $n_{\\text{red}} = 1.50$ and $n_{\\text{violet}} = 1.53$: red travels at $2.00 \\times 10^{8}\\ \\mathrm{m/s}$ with $C = 41.8^{\\circ}$, violet at $1.96 \\times 10^{8}\\ \\mathrm{m/s}$ with $C = 40.8^{\\circ}$.

> **Watch out.** Pick the index of the colour asked about. The differences are small, so the answer for the other colour is close but wrong.`,
    `每种色光用它自己的折射率：

$$v = \\frac{c}{n}, \\qquad \\sin C = \\frac{1}{n}, \\qquad c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}.$$

例如冕牌玻璃 $n_{\\text{红}} = 1.50$，$n_{\\text{紫}} = 1.53$：红光速度为 $2.00 \\times 10^{8}\\ \\mathrm{m/s}$，临界角 $C = 41.8^{\\circ}$；紫光速度为 $1.96 \\times 10^{8}\\ \\mathrm{m/s}$，临界角 $C = 40.8^{\\circ}$。

> **注意。** 要用所问色光的折射率。差别很小，用另一种色光算出的答案很接近，但是错的。`,
  ),
  generate(rng) {
    const [en, zh, nr, nv, colour, ask] = rng.cycle(media);
    const red = colour === "red";
    const nn = n(red ? nr : nv);
    const other = n(red ? nv : nr);
    const cEn = red ? "red" : "violet";
    const cZh = red ? "红光" : "紫光";
    const head = t(
      `The refractive index of ${en} is $${show(n(nr))}$ for red light and $${show(n(nv))}$ for violet light.`,
      `${zh}对红光的折射率为 $${show(n(nr))}$，对紫光的折射率为 $${show(n(nv))}$。`,
    );
    if (ask === "v") {
      const c = n(300000000);
      const v = c.div(nn);
      return quantityProblem({
        prompt: t(
          `${head.en} What is the speed of ${cEn} light in it? ($c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
          `${head["zh-CN"]}${cZh}在其中的速度是多少？（$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
        ),
        answer: v,
        unit: "m/s",
        sigFigs: 3,
        mistakes: [
          { value: c.div(other), why: t("That uses the other colour's refractive index.", "那用的是另一种色光的折射率。") },
          { value: c.mul(nn), why: t("Light slows down in a medium: divide $c$ by $n$.", "光在介质中变慢：用 $c$ 除以 $n$。") },
        ],
        solution: withCheck(
          t(
            `For ${cEn} light $n = ${show(nn)}$, so $v = \\frac{c}{n} = \\frac{3.0 \\times 10^{8}}{${show(nn)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$.`,
            `${cZh}的 $n = ${show(nn)}$，所以 $v = \\frac{c}{n} = \\frac{3.0 \\times 10^{8}}{${show(nn)}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$。`,
          ),
          t(
            `${red ? "Red" : "Violet"} light, with the ${red ? "smaller" : "larger"} index, should be ${red ? "faster" : "slower"} than ${red ? "violet" : "red"}, at $${show(c.div(other), 3)}\\ \\mathrm{m/s}$: it is. ✓`,
            `${cZh}的折射率较${red ? "小" : "大"}，应比${red ? "紫光" : "红光"}（$${show(c.div(other), 3)}\\ \\mathrm{m/s}$）${red ? "快" : "慢"}：确实如此。✓`,
          ),
        ),
      });
    }
    const crit = (x: Q) => num((Math.asin(1 / x.toNumber()) * 180) / Math.PI);
    const C = crit(nn);
    return quantityProblem({
      prompt: t(
        `${head.en} What is the critical angle for ${cEn} light going from it into air?`,
        `${head["zh-CN"]}${cZh}从其中射向空气时的临界角是多少？`,
      ),
      answer: C,
      unit: "°",
      sigFigs: 3,
      mistakes: [
        { value: crit(other), why: t("That uses the other colour's refractive index.", "那用的是另一种色光的折射率。") },
        {
          value: num((Math.acos(1 / nn.toNumber()) * 180) / Math.PI),
          why: t("$\\sin C = \\frac{1}{n}$, not $\\cos C$.", "是 $\\sin C = \\frac{1}{n}$，不是 $\\cos C$。"),
        },
      ],
      solution: withCheck(
        t(
          `For ${cEn} light $\\sin C = \\frac{1}{${show(nn)}} ${approx(n(1).div(nn), 3)} ${show(n(1).div(nn), 3)}$, so $C ${approx(C, 3)} ${qty(C, "°", 3)}$.`,
          `${cZh}：$\\sin C = \\frac{1}{${show(nn)}} ${approx(n(1).div(nn), 3)} ${show(n(1).div(nn), 3)}$，所以 $C ${approx(C, 3)} ${qty(C, "°", 3)}$。`,
        ),
        t(
          `For ${red ? "violet" : "red"} light the critical angle is $${show(crit(other), 3)}^{\\circ}$; ${cEn}, with the ${red ? "smaller" : "larger"} index, has the ${red ? "larger" : "smaller"} angle. ✓`,
          `${red ? "紫光" : "红光"}的临界角为 $${show(crit(other), 3)}^{\\circ}$；${cZh}折射率较${red ? "小" : "大"}，临界角较${red ? "大" : "小"}。✓`,
        ),
      ),
    });
  },
};

/** spreads are an angle of incidence in degrees and a medium's refractive indices for red and for violet light. */
const spreads = [
  [60, 1.5, 1.53],
  [45, 1.61, 1.66],
  [53, 1.33, 1.34],
  [30, 1.62, 1.68],
  [70, 1.45, 1.47],
  [60, 2.41, 2.45],
  [45, 1.5, 1.53],
  [53, 1.62, 1.68],
  [30, 1.5, 1.53],
  [37, 1.61, 1.66],
  [80, 1.33, 1.34],
  [60, 1.45, 1.47],
] as const;

const spreadOfColours: KnowledgePointDef = {
  id: "angle-between-red-and-violet-rays",
  title: t("Angle between the red and violet rays", "红光与紫光折射光线的夹角"),
  explanation: t(
    `A narrow beam of white light enters glass from air at incidence $i$. Each colour refracts by Snell's law with its own index:

$$\\sin r_{\\text{red}} = \\frac{\\sin i}{n_{\\text{red}}}, \\qquad \\sin r_{\\text{violet}} = \\frac{\\sin i}{n_{\\text{violet}}}.$$

Violet, with the larger index, has the smaller angle of refraction: it is bent more towards the normal. The beam fans out by $r_{\\text{red}} - r_{\\text{violet}}$, usually under a degree, which a prism's second face widens further.

> **Watch out.** Find each angle separately and then subtract. The spread is not $(n_{\\text{violet}} - n_{\\text{red}})$ times anything simple, and it is small: keep enough figures in the two angles.`,
    `一束细白光从空气以入射角 $i$ 射入玻璃。每种色光都用自己的折射率按折射定律折射：

$$\\sin r_{\\text{红}} = \\frac{\\sin i}{n_{\\text{红}}}, \\qquad \\sin r_{\\text{紫}} = \\frac{\\sin i}{n_{\\text{紫}}}.$$

紫光折射率较大，折射角较小：偏向法线更多。光束张开的角度为 $r_{\\text{红}} - r_{\\text{紫}}$，通常不到 $1^{\\circ}$，三棱镜的第二个面会把它进一步拉大。

> **注意。** 先分别求出两个折射角再相减。张角并不是 $(n_{\\text{紫}} - n_{\\text{红}})$ 乘以某个简单的量，而且很小：两个角度要多保留几位有效数字。`,
  ),
  generate(rng) {
    const [deg, nr, nv] = rng.cycle(spreads);
    const A = angle(deg);
    const r = (nn: number) => num((Math.asin(A.sin.toNumber() / nn) * 180) / Math.PI);
    const [rr, rv] = [r(nr), r(nv)];
    const d = rr.sub(rv);
    return quantityProblem({
      prompt: t(
        `A narrow beam of white light enters a glass block from air at an angle of incidence of $${deg}^{\\circ}$. The glass has refractive index $${show(n(nr))}$ for red light and $${show(n(nv))}$ for violet light. What angle do the red and violet rays make with each other inside the glass?${A.noteEn}`,
        `一束细白光从空气以 $${deg}^{\\circ}$ 的入射角射入玻璃砖。玻璃对红光的折射率为 $${show(n(nr))}$，对紫光为 $${show(n(nv))}$。玻璃中红光与紫光的夹角是多少？${A.noteZh}`,
      ),
      answer: d,
      unit: "°",
      sigFigs: 2,
      mistakes: [
        {
          value: rr,
          why: t("That is the red ray's angle of refraction; subtract the violet ray's.", "那是红光的折射角，还要减去紫光的折射角。"),
        },
        {
          value: rv,
          why: t("That is the violet ray's angle of refraction; the spread is the difference.", "那是紫光的折射角，夹角是两者之差。"),
        },
      ],
      solution: withCheck(
        t(
          `Red: $\\sin r = \\frac{\\sin ${deg}^{\\circ}}{${show(n(nr))}}$, $r_{\\text{red}} ${approx(rr, 4)} ${show(rr, 4)}^{\\circ}$. Violet: $\\sin r = \\frac{\\sin ${deg}^{\\circ}}{${show(n(nv))}}$, $r_{\\text{violet}} ${approx(rv, 4)} ${show(rv, 4)}^{\\circ}$.

The angle between them is $${show(rr, 4)}^{\\circ} - ${show(rv, 4)}^{\\circ} ${approx(d, 2)} ${qty(d, "°", 2)}$.`,
          `红光：$\\sin r = \\frac{\\sin ${deg}^{\\circ}}{${show(n(nr))}}$，$r_{\\text{红}} ${approx(rr, 4)} ${show(rr, 4)}^{\\circ}$。紫光：$\\sin r = \\frac{\\sin ${deg}^{\\circ}}{${show(n(nv))}}$，$r_{\\text{紫}} ${approx(rv, 4)} ${show(rv, 4)}^{\\circ}$。

两者夹角为 $${show(rr, 4)}^{\\circ} - ${show(rv, 4)}^{\\circ} ${approx(d, 2)} ${qty(d, "°", 2)}$。`,
        ),
        t(
          `Violet, with the larger index, is bent more and has the smaller angle of refraction, so the difference is positive and small. ✓`,
          `紫光折射率大，偏折多，折射角小，所以差值为正且很小。✓`,
        ),
      ),
    });
  },
};

/** colourAndRefractiveIndex teaches how the refractive index depends on colour: comparing red and violet, the critical angle and speed of each colour, and the spread of a white beam. */
export const colourAndRefractiveIndex: TopicDef = {
  id: "colour-and-refractive-index",
  title: t("Colour and Refractive Index", "光的颜色与折射率"),
  summary: t(
    "Compare red and violet light in bending, speed, critical angle and fringe spacing, find each colour's critical angle and speed from its refractive index, and find the spread of a white beam entering glass.",
    "比较红光和紫光的偏折、速度、临界角和条纹间距，由各色光的折射率求临界角和速度，求白光射入玻璃后的张角。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["total-internal-reflection", "double-slit-interference"],
  encompasses: [],
  intro: t(
    `A prism splits white light into a rainbow because glass does not bend all colours equally. Its refractive index is a little larger for violet light than for red.

The difference is small, a few hundredths, but everything that depends on $n$ follows it. Violet bends more, travels more slowly in glass, and has a smaller critical angle, so it is totally reflected first. Its shorter wavelength also makes narrower interference fringes.

Keeping this order straight, red at one end and violet at the other, answers a whole family of questions about prisms, rainbows, fibres and fringes.`,
    `三棱镜能把白光分成彩虹般的光谱，是因为玻璃对各种色光的偏折程度不同：它对紫光的折射率比对红光的略大。

差别很小，只有百分之几，但凡是与 $n$ 有关的量都随之而变：紫光偏折更多，在玻璃中更慢，临界角更小，因而最先发生全反射；它的波长较短，干涉条纹也较窄。

记清这个顺序（红光在一端，紫光在另一端），就能回答关于三棱镜、彩虹、光纤和条纹的一系列问题。`,
  ),
  knowledgePoints: [whichColour, colourNumbers, spreadOfColours],
};

// Ampère force in practice

/** bentWires are a wire's shape, its sizes in m, the field in T and the current in A. */
const bentWires = [
  ["semicircle", 0.1, 0, 0.5, 2],
  ["corner", 0.3, 0.4, 0.2, 5],
  ["quarter", 0.2, 0, 0.5, 3],
  ["semicircle", 0.05, 0, 0.8, 5],
  ["corner", 0.6, 0.8, 0.1, 10],
  ["quarter", 0.1, 0, 1, 4],
  ["semicircle", 0.2, 0, 0.3, 2],
  ["corner", 0.12, 0.16, 0.5, 5],
  ["quarter", 0.3, 0, 0.2, 6],
  ["semicircle", 0.15, 0, 0.4, 5],
  ["corner", 0.5, 1.2, 0.2, 2],
  ["quarter", 0.25, 0, 0.4, 2],
] as const;

const bentWire: KnowledgePointDef = {
  id: "effective-length-of-a-bent-wire",
  title: t("Effective length of a bent wire", "弯曲导线的有效长度"),
  explanation: t(
    `A bent wire lying in a plane perpendicular to a uniform field $B$, carrying current $I$, feels the same total force as a **straight** wire joining its two ends:

$$F = BIL_{\\text{eff}},$$

where $L_{\\text{eff}}$ is the straight-line distance from one end to the other (the forces on the pieces add as vectors, and their sideways parts cancel).

- semicircle of radius $r$: $L_{\\text{eff}} = 2r$;
- quarter circle of radius $r$: $L_{\\text{eff}} = \\sqrt{2}\\,r$;
- two straight pieces $a$ and $b$ at right angles: $L_{\\text{eff}} = \\sqrt{a^{2} + b^{2}}$.

> **Watch out.** Do not use the length of wire along its curve. A closed loop has $L_{\\text{eff}} = 0$: a uniform field exerts no net force on it.`,
    `弯曲导线所在平面与匀强磁场 $B$ 垂直，通有电流 $I$，它受到的合力与连接两端点的**直**导线相同：

$$F = BIL_{\\text{有效}},$$

$L_{\\text{有效}}$ 是从一端到另一端的直线距离（各段受力按矢量相加，侧向分量互相抵消）。

- 半径为 $r$ 的半圆：$L_{\\text{有效}} = 2r$；
- 半径为 $r$ 的四分之一圆：$L_{\\text{有效}} = \\sqrt{2}\\,r$；
- 互相垂直的两段直导线 $a$、$b$：$L_{\\text{有效}} = \\sqrt{a^{2} + b^{2}}$。

> **注意。** 不能用沿曲线的导线长度。闭合线圈的 $L_{\\text{有效}} = 0$：匀强磁场对它的合力为零。`,
  ),
  generate(rng) {
    const [shape, a, b, Bn, In] = rng.cycle(bentWires);
    const [B, I] = [n(Bn), n(In)];
    const BI = B.mul(I);
    const shapeText =
      shape === "semicircle"
        ? t(`bent into a semicircle of radius $${qty(n(a), "m")}$`, `弯成半径为 $${qty(n(a), "m")}$ 的半圆`)
        : shape === "quarter"
          ? t(`bent into a quarter circle of radius $${qty(n(a), "m")}$`, `弯成半径为 $${qty(n(a), "m")}$ 的四分之一圆弧`)
          : t(
              `bent at a right angle into two straight pieces $${qty(n(a), "m")}$ and $${qty(n(b), "m")}$ long`,
              `折成互相垂直的两段，长分别为 $${qty(n(a), "m")}$ 和 $${qty(n(b), "m")}$`,
            );
    const Leff = shape === "semicircle" ? n(a).mul(n(2)) : shape === "quarter" ? num(Math.SQRT2 * a) : sqrtQ(n(a * a + b * b));
    const along = shape === "semicircle" ? num(Math.PI * a) : shape === "quarter" ? num((Math.PI * a) / 2) : n(a + b);
    const effTex =
      shape === "semicircle"
        ? `L_{\\text{eff}} = 2r = ${show(Leff)}\\ \\mathrm{m}`
        : shape === "quarter"
          ? `L_{\\text{eff}} = \\sqrt{2}\\,r ${approx(Leff, 3)} ${show(Leff, 3)}\\ \\mathrm{m}`
          : `L_{\\text{eff}} = \\sqrt{${show(n(a))}^{2} + ${show(n(b))}^{2}} = ${show(Leff)}\\ \\mathrm{m}`;
    const F = BI.mul(Leff);
    return quantityProblem({
      prompt: t(
        `A wire ${shapeText.en} lies in a plane perpendicular to a uniform magnetic field of $${qty(B, "T")}$ and carries a current of $${qty(I, "A")}$. What is the total Ampère force on it?`,
        `一根导线${shapeText["zh-CN"]}，放在与磁感应强度为 $${qty(B, "T")}$ 的匀强磁场垂直的平面内，通有 $${qty(I, "A")}$ 的电流。它受到的安培力的合力是多大？`,
      ),
      answer: F,
      unit: "N",
      sigFigs: 3,
      mistakes: [
        {
          value: BI.mul(along),
          why: t(
            "Use the straight distance between the ends, not the length along the wire.",
            "要用两端点间的直线距离，而不是沿导线的长度。",
          ),
        },
        { value: BI.mul(n(a)), why: t("The effective length joins the two ends of the wire.", "有效长度是连接导线两端的线段。") },
      ],
      solution: withCheck(
        t(
          `The effective length is the straight line joining the ends: $${effTex.replace(/\\text\{eff\}/g, "\\text{eff}")}$.

$$F = BIL_{\\text{eff}} = ${show(B)} \\times ${show(I)} \\times ${show(Leff, 3)} ${approx(F, 3)} ${qty(F, "N", 3)}.$$`,
          `有效长度是连接两端的线段：$${effTex.replace(/\\text\{eff\}/g, "\\text{有效}")}$。

$$F = BIL_{\\text{有效}} = ${show(B)} \\times ${show(I)} \\times ${show(Leff, 3)} ${approx(F, 3)} ${qty(F, "N", 3)}.$$`,
        ),
        t(
          `A straight wire of length $L$ always gives at least as much force as a bent one of the same length; here $${show(Leff, 3)}\\ \\mathrm{m} < ${show(along, 3)}\\ \\mathrm{m}$ of wire, so the force is less than $BI$ times the wire's length. ✓`,
          `同样长的导线，伸直时受力最大；这里 $${show(Leff, 3)}\\ \\mathrm{m}$ 小于导线长 $${show(along, 3)}\\ \\mathrm{m}$，所以力小于 $BI$ 乘以导线长度。✓`,
        ),
      ),
    });
  },
};

/** balances are a coil's turns, its lower side's length in cm, the current in A, and either the mass added in g (B asked) or the field in T (mass asked). */
const balances = [
  [10, 10, 0.5, 20, "B"],
  [20, 5, 0.4, 0.5, "m"],
  [5, 10, 1, 10, "B"],
  [50, 4, 0.2, 0.25, "m"],
  [10, 8, 0.5, 24, "B"],
  [25, 6, 0.4, 0.5, "m"],
  [40, 5, 0.25, 25, "B"],
  [9, 10, 1, 0.4, "m"],
  [20, 10, 0.1, 6, "B"],
  [30, 4, 0.5, 0.2, "m"],
  [15, 8, 0.5, 24, "B"],
  [100, 2, 0.1, 0.5, "m"],
] as const;

const currentBalance: KnowledgePointDef = {
  id: "measuring-b-with-a-current-balance",
  title: t("Measuring B with a current balance", "用电流天平测磁感应强度"),
  explanation: t(
    `A rectangular coil of $N$ turns hangs from one arm of a balance with its lower side, of length $L$, in a horizontal field $B$ perpendicular to it. The other sides' forces cancel or lie outside the field, so the field pushes on the lower side with $NBIL$, up or down depending on the current's direction.

Balance it with the current one way; then reverse the current. The force flips from one direction to the other, a change of $2NBIL$, and a mass $\\Delta m$ must be moved to restore balance:

$$2NBIL = \\Delta m\\,g \\quad\\Rightarrow\\quad B = \\frac{\\Delta m\\,g}{2NIL}.$$

> **Watch out.** Reversing the current changes the force by **twice** $NBIL$, and each of the $N$ turns carries $I$ through the field.`,
    `$N$ 匝矩形线圈挂在天平一臂下，下边长为 $L$，处在与它垂直的水平磁场 $B$ 中。其他边受力抵消或不在磁场中，磁场对下边的作用力为 $NBIL$，方向向上或向下由电流方向决定。

先在某一电流方向下使天平平衡，再使电流反向。安培力由一个方向变为相反方向，改变了 $2NBIL$，需要移动质量为 $\\Delta m$ 的砝码才能重新平衡：

$$2NBIL = \\Delta m\\,g \\quad\\Rightarrow\\quad B = \\frac{\\Delta m\\,g}{2NIL}.$$

> **注意。** 电流反向，安培力改变的是 $NBIL$ 的**两倍**；而且 $N$ 匝线圈中每一匝都有电流 $I$ 通过磁场。`,
  ),
  generate(rng) {
    const [N, Lcm, In, x, ask] = rng.cycle(balances);
    const L = n(Lcm).div(n(100));
    const I = n(In);
    const NIL = n(N).mul(I).mul(L);
    const head = t(
      `A rectangular coil of $${N}$ turns hangs from a balance, its lower side, $${Lcm}\\ \\mathrm{cm}$ long, in a horizontal uniform field perpendicular to that side. With a current of $${qty(I, "A")}$ the balance is balanced. When the current is reversed,`,
      `$${N}$ 匝矩形线圈挂在天平下，下边长 $${Lcm}\\ \\mathrm{cm}$，处在与该边垂直的水平匀强磁场中。线圈中通以 $${qty(I, "A")}$ 的电流时天平平衡。电流反向后，`,
    );
    if (ask === "B") {
      const dm = n(x).div(n(1000));
      const B = dm.mul(g10).div(NIL.mul(n(2)));
      return quantityProblem({
        prompt: t(
          `${head.en} a mass of $${x}\\ \\mathrm{g}$ must be added to the coil's side to balance it again. What is the field? ($g = 10\\ \\mathrm{m/s^2}$.)`,
          `${head["zh-CN"]}需要在线圈一侧加 $${x}\\ \\mathrm{g}$ 的砝码才能重新平衡。磁感应强度是多大？（$g = 10\\ \\mathrm{m/s^2}$。）`,
        ),
        answer: B,
        unit: "T",
        sigFigs: 3,
        mistakes: [
          {
            value: B.mul(n(2)),
            why: t("Reversing the current changes the force by $2NBIL$, not $NBIL$.", "电流反向，安培力改变 $2NBIL$，不是 $NBIL$。"),
          },
          {
            value: B.mul(n(N)),
            why: t("All $N$ turns carry the current through the field: divide by $N$.", "$N$ 匝都有电流通过磁场：要除以 $N$。"),
          },
        ],
        solution: withCheck(
          t(
            `The force on the lower side flips direction, changing by $2NBIL$, which the added weight $\\Delta m\\,g = ${show(dm)} \\times 10 = ${show(dm.mul(g10))}\\ \\mathrm{N}$ makes up.

$$B = \\frac{\\Delta m\\,g}{2NIL} = \\frac{${show(dm.mul(g10))}}{2 \\times ${N} \\times ${show(I)} \\times ${show(L)}} ${approx(B, 3)} ${qty(B, "T", 3)}.$$`,
            `下边受力反向，改变 $2NBIL$，由加上的砝码重力 $\\Delta m\\,g = ${show(dm)} \\times 10 = ${show(dm.mul(g10))}\\ \\mathrm{N}$ 补足。

$$B = \\frac{\\Delta m\\,g}{2NIL} = \\frac{${show(dm.mul(g10))}}{2 \\times ${N} \\times ${show(I)} \\times ${show(L)}} ${approx(B, 3)} ${qty(B, "T", 3)}.$$`,
          ),
          t(
            `The force each way is $NBIL = ${show(NIL.mul(B), 3)}\\ \\mathrm{N}$; twice that is $${show(dm.mul(g10))}\\ \\mathrm{N}$, the added weight. ✓`,
            `每个方向的力为 $NBIL = ${show(NIL.mul(B), 3)}\\ \\mathrm{N}$，两倍正是 $${show(dm.mul(g10))}\\ \\mathrm{N}$，即加上的砝码重力。✓`,
          ),
        ),
      });
    }
    const B = n(x);
    const dm = NIL.mul(B).mul(n(2)).div(g10).mul(n(1000));
    return quantityProblem({
      prompt: t(
        `${head.en} what mass must be added to restore balance, if the field is $${qty(B, "T")}$? ($g = 10\\ \\mathrm{m/s^2}$.)`,
        `${head["zh-CN"]}若磁感应强度为 $${qty(B, "T")}$，需要加多少克砝码才能重新平衡？（$g = 10\\ \\mathrm{m/s^2}$。）`,
      ),
      answer: dm,
      unit: "g",
      sigFigs: 3,
      mistakes: [
        { value: dm.div(n(2)), why: t("Reversing the current changes the force by twice $NBIL$.", "电流反向，安培力改变 $NBIL$ 的两倍。") },
        { value: dm.div(n(N)), why: t("Each of the $N$ turns adds its own force: multiply by $N$.", "$N$ 匝各自受力：要乘以 $N$。") },
      ],
      solution: withCheck(
        t(
          `Force on the lower side: $NBIL = ${N} \\times ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(NIL.mul(B))}\\ \\mathrm{N}$. Reversing the current changes it by twice that, $${show(NIL.mul(B).mul(n(2)))}\\ \\mathrm{N}$.

$$\\Delta m = \\frac{2NBIL}{g} = \\frac{${show(NIL.mul(B).mul(n(2)))}}{10}\\ \\mathrm{kg} = ${qty(dm, "g", 3)}.$$`,
          `下边受力：$NBIL = ${N} \\times ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(NIL.mul(B))}\\ \\mathrm{N}$。电流反向，力改变它的两倍，即 $${show(NIL.mul(B).mul(n(2)))}\\ \\mathrm{N}$。

$$\\Delta m = \\frac{2NBIL}{g} = \\frac{${show(NIL.mul(B).mul(n(2)))}}{10}\\ \\mathrm{kg} = ${qty(dm, "g", 3)}.$$`,
        ),
        t(
          `Back the other way: $B = \\frac{\\Delta m\\,g}{2NIL} = \\frac{${show(dm.div(n(1000)))} \\times 10}{2 \\times ${show(NIL)}} = ${show(B)}\\ \\mathrm{T}$. ✓`,
          `反过来算：$B = \\frac{\\Delta m\\,g}{2NIL} = \\frac{${show(dm.div(n(1000)))} \\times 10}{2 \\times ${show(NIL)}} = ${show(B)}\\ \\mathrm{T}$。✓`,
        ),
      ),
    });
  },
};

/** hungRods are a rod's mass in kg, its length in m, the field in T, the current in A (0 when the current for zero tension is asked), and the Ampère force's direction. */
const hungRods = [
  [0.1, 0.5, 0.4, 0, "zero"],
  [0.1, 0.5, 0.4, 2, "up"],
  [0.2, 0.4, 0.5, 0, "zero"],
  [0.2, 0.4, 0.5, 3, "down"],
  [0.05, 0.2, 1, 0, "zero"],
  [0.05, 0.2, 1, 1, "up"],
  [0.3, 0.6, 0.4, 0, "zero"],
  [0.3, 0.6, 0.4, 5, "down"],
  [0.12, 0.3, 0.8, 0, "zero"],
  [0.12, 0.3, 0.8, 2, "up"],
  [0.5, 1, 0.2, 0, "zero"],
  [0.5, 1, 0.2, 10, "down"],
] as const;

const hangingRod: KnowledgePointDef = {
  id: "rod-hanging-in-a-field",
  title: t("A rod hanging in a field", "悬挂在磁场中的通电导体棒"),
  explanation: t(
    `A horizontal rod of mass $m$ and length $L$ hangs from two light vertical wires in a horizontal field $B$ perpendicular to it. With current $I$ the Ampère force $BIL$ is vertical, up or down by the left-hand rule. Balancing forces on the rod:

- force **up**: $2T + BIL = mg$, so each wire's tension is $T = \\frac{mg - BIL}{2}$;
- force **down**: $2T = mg + BIL$, so $T = \\frac{mg + BIL}{2}$.

The tension becomes zero when the upward Ampère force alone holds up the rod: $BIL = mg$, so $I = \\frac{mg}{BL}$.

> **Watch out.** There are **two** wires sharing the load: divide by $2$ for the tension in each.`,
    `质量为 $m$、长为 $L$ 的水平导体棒用两根轻质竖直细线悬挂，处在与它垂直的水平磁场 $B$ 中。通以电流 $I$ 后，安培力 $BIL$ 沿竖直方向，向上还是向下由左手定则判断。对棒列平衡方程：

- 安培力**向上**：$2T + BIL = mg$，每根线的拉力 $T = \\frac{mg - BIL}{2}$；
- 安培力**向下**：$2T = mg + BIL$，$T = \\frac{mg + BIL}{2}$。

当向上的安培力单独托起棒时拉力为零：$BIL = mg$，$I = \\frac{mg}{BL}$。

> **注意。** 有**两根**细线分担，求每根线的拉力要除以 $2$。`,
  ),
  generate(rng) {
    const [mn, Ln, Bn, In, dir] = rng.cycle(hungRods);
    const [m, L, B] = [n(mn), n(Ln), n(Bn)];
    const W = m.mul(g10);
    const head = t(
      `A horizontal metal rod of mass $${qty(m, "kg")}$ and length $${qty(L, "m")}$ hangs from two light vertical wires in a horizontal uniform field of $${qty(B, "T")}$ perpendicular to the rod. ($g = 10\\ \\mathrm{m/s^2}$.)`,
      `质量为 $${qty(m, "kg")}$、长为 $${qty(L, "m")}$ 的水平金属棒用两根轻质竖直细线悬挂，处在与棒垂直、磁感应强度为 $${qty(B, "T")}$ 的水平匀强磁场中。（$g = 10\\ \\mathrm{m/s^2}$。）`,
    );
    if (dir === "zero") {
      const I = W.div(B.mul(L));
      return quantityProblem({
        prompt: t(
          `${head.en} What current, in the right direction, makes the tension in the wires zero?`,
          `${head["zh-CN"]}通以多大的电流（方向合适）可使细线的拉力为零？`,
        ),
        answer: I,
        unit: "A",
        sigFigs: 3,
        mistakes: [
          { value: W.div(B), why: t("The force is $BIL$: divide by the length too.", "安培力是 $BIL$，还要除以长度。") },
          {
            value: I.div(n(2)),
            why: t("The Ampère force must hold up the whole weight, not half of it.", "安培力要托起整个重力，不是一半。"),
          },
        ],
        solution: withCheck(
          t(
            `With no tension, the upward Ampère force alone balances the weight: $BIL = mg$.

$$I = \\frac{mg}{BL} = \\frac{${show(W)}}{${show(B)} \\times ${show(L)}} = ${qty(I, "A", 3)}.$$`,
            `拉力为零时，向上的安培力单独与重力平衡：$BIL = mg$。

$$I = \\frac{mg}{BL} = \\frac{${show(W)}}{${show(B)} \\times ${show(L)}} = ${qty(I, "A", 3)}.$$`,
          ),
          t(
            `$BIL = ${show(B)} \\times ${show(I, 3)} \\times ${show(L)} = ${show(W)}\\ \\mathrm{N} = mg$. ✓`,
            `$BIL = ${show(B)} \\times ${show(I, 3)} \\times ${show(L)} = ${show(W)}\\ \\mathrm{N} = mg$。✓`,
          ),
        ),
      });
    }
    const I = n(In);
    const F = B.mul(I).mul(L);
    const up = dir === "up";
    const T = (up ? W.sub(F) : W.add(F)).div(n(2));
    return quantityProblem({
      prompt: t(
        `${head.en} A current of $${qty(I, "A")}$ is passed through the rod, in the direction that makes the Ampère force point ${up ? "up" : "down"}. What is the tension in each wire?`,
        `${head["zh-CN"]}棒中通以 $${qty(I, "A")}$ 的电流，方向使安培力${up ? "向上" : "向下"}。每根细线的拉力是多大？`,
      ),
      answer: T,
      unit: "N",
      sigFigs: 3,
      mistakes: [
        { value: T.mul(n(2)), why: t("That is the two wires together; each carries half.", "那是两根细线的拉力之和，每根只承担一半。") },
        {
          value: (up ? W.add(F) : W.sub(F)).div(n(2)),
          why: up
            ? t("An upward Ampère force takes some of the load off the wires.", "向上的安培力替细线分担了一部分重力。")
            : t("A downward Ampère force adds to the load on the wires.", "向下的安培力增加了细线的负担。"),
        },
        { value: W.div(n(2)), why: t("Include the Ampère force $BIL$.", "要计入安培力 $BIL$。") },
      ],
      solution: withCheck(
        t(
          `Ampère force: $F = BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}$, ${up ? "up" : "down"}. Weight: $mg = ${qty(W, "N")}$.

$$2T = mg ${up ? "-" : "+"} BIL = ${show(W)} ${up ? "-" : "+"} ${show(F)} \\quad\\Rightarrow\\quad T = ${qty(T, "N", 3)}.$$`,
          `安培力：$F = BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}$，方向${up ? "向上" : "向下"}。重力：$mg = ${qty(W, "N")}$。

$$2T = mg ${up ? "-" : "+"} BIL = ${show(W)} ${up ? "-" : "+"} ${show(F)} \\quad\\Rightarrow\\quad T = ${qty(T, "N", 3)}.$$`,
        ),
        t(
          `Upward forces $2T${up ? " + F" : ""} = ${show(T.mul(n(2)).add(up ? F : n(0)))}\\ \\mathrm{N}$ balance downward forces $mg${up ? "" : " + F"} = ${show(up ? W : W.add(F))}\\ \\mathrm{N}$. ✓`,
          `向上的力 $2T${up ? " + F" : ""} = ${show(T.mul(n(2)).add(up ? F : n(0)))}\\ \\mathrm{N}$ 与向下的力 $mg${up ? "" : " + F"} = ${show(up ? W : W.add(F))}\\ \\mathrm{N}$ 平衡。✓`,
        ),
      ),
    });
  },
};

/** ampereForceInPractice teaches the effective length of a bent wire, measuring a field with a current balance, and the forces on a rod hanging in a field. */
export const ampereForceInPractice: TopicDef = {
  id: "ampere-force-in-practice",
  title: t("The Ampère Force in Practice", "安培力的应用"),
  summary: t(
    "Find the force on a bent wire from its effective length, measure a field with a current balance, and find the tension in the wires holding a current-carrying rod.",
    "用有效长度求弯曲导线受的安培力，用电流天平测磁感应强度，求悬挂通电导体棒的细线拉力。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["force-on-a-current-carrying-wire"],
  encompasses: [],
  intro: t(
    `$F = BIL$ is simple for a straight wire across a field. Real problems bend the wire, wind it into coils, and hang it from things.

A bent wire in a uniform field turns out to feel the same force as a straight wire joining its ends. A coil of $N$ turns multiplies the force by $N$, and reversing the current flips the force, which is how a current balance weighs a magnetic field.

And when the force acts on a rod held up by wires, it simply joins the weight and the tensions in an ordinary balance of forces.`,
    `对垂直于磁场的直导线，$F = BIL$ 很简单。实际问题中，导线会被弯折、绕成线圈、被悬挂起来。

在匀强磁场中，弯曲导线受到的力与连接其两端的直导线相同。$N$ 匝线圈使力变为 $N$ 倍；电流反向，力也反向，电流天平就是这样"称"出磁场的。

当安培力作用在用细线悬挂的导体棒上时，它只是与重力、拉力一起参与普通的受力平衡。`,
  ),
  knowledgePoints: [bentWire, currentBalance, hangingRod],
};

// A rotating rod

/** spinningRods are a field in T, an angular speed in rad/s and a rod's length in m. */
const spinningRods = [
  [0.5, 10, 0.4],
  [0.2, 20, 0.5],
  [1, 5, 0.2],
  [0.4, 50, 0.3],
  [0.1, 100, 1],
  [0.8, 15, 0.5],
  [0.5, 40, 0.2],
  [0.3, 30, 0.4],
  [0.6, 25, 0.2],
  [0.25, 80, 0.5],
  [2, 10, 0.1],
  [0.5, 12, 0.6],
] as const;

const rodEmf: KnowledgePointDef = {
  id: "emf-of-a-rod-turning-about-one-end",
  title: t("Emf of a rod turning about one end", "绕一端转动的导体棒的电动势"),
  explanation: t(
    `A rod of length $l$ turns at angular speed $\\omega$ about one end, in a plane perpendicular to a uniform field $B$. Points along it move at different speeds, from $0$ at the axis to $\\omega l$ at the tip. Speed grows evenly along the rod, so the rod cuts field lines as if it all moved at the **average** speed $\\frac{\\omega l}{2}$, the speed of its midpoint:

$$E = Bl\\,\\bar v = Bl \\cdot \\frac{\\omega l}{2} = \\frac{1}{2}B\\omega l^{2}.$$

The same result follows from $E = \\frac{\\Delta\\Phi}{\\Delta t}$: in one turn the rod sweeps a circle of area $\\pi l^{2}$ in the time $\\frac{2\\pi}{\\omega}$.

> **Watch out.** Use the midpoint's speed, not the tip's: $Bl \\cdot \\omega l$ is twice the true emf.`,
    `长为 $l$ 的导体棒在与匀强磁场 $B$ 垂直的平面内绕一端以角速度 $\\omega$ 转动。棒上各点的速度不同，从转轴处的 $0$ 到端点的 $\\omega l$，沿棒均匀增大，所以棒切割磁感线的效果相当于整根棒都以**平均**速度 $\\frac{\\omega l}{2}$（即中点的速度）运动：

$$E = Bl\\,\\bar v = Bl \\cdot \\frac{\\omega l}{2} = \\frac{1}{2}B\\omega l^{2}.$$

用 $E = \\frac{\\Delta\\Phi}{\\Delta t}$ 也能得到同样的结果：棒转一周扫过面积 $\\pi l^{2}$，用时 $\\frac{2\\pi}{\\omega}$。

> **注意。** 要用中点的速度，不能用端点的速度：$Bl \\cdot \\omega l$ 是真实电动势的两倍。`,
  ),
  generate(rng) {
    const [Bn, w, ln] = rng.cycle(spinningRods);
    const [B, W, L] = [n(Bn), n(w), n(ln)];
    const E = B.mul(W).mul(L).mul(L).div(n(2));
    return quantityProblem({
      prompt: t(
        `A metal rod $${qty(L, "m")}$ long turns about one end at $${w}\\ \\mathrm{rad/s}$, in a plane perpendicular to a uniform magnetic field of $${qty(B, "T")}$. What emf is induced between its ends?`,
        `长 $${qty(L, "m")}$ 的金属棒在与磁感应强度为 $${qty(B, "T")}$ 的匀强磁场垂直的平面内，绕一端以 $${w}\\ \\mathrm{rad/s}$ 的角速度转动。棒两端的感应电动势是多大？`,
      ),
      answer: E,
      unit: "V",
      sigFigs: 3,
      mistakes: [
        {
          value: E.mul(n(2)),
          why: t(
            "That uses the tip's speed $\\omega l$; the rod moves on average at half of it.",
            "那用的是端点速度 $\\omega l$，棒的平均速度只有它的一半。",
          ),
        },
        {
          value: B.mul(W).mul(L).div(n(2)),
          why: t(
            "The length enters twice: once as $l$, once in the speed $\\frac{\\omega l}{2}$.",
            "长度出现两次：一次是 $l$，一次在速度 $\\frac{\\omega l}{2}$ 中。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The midpoint moves at $\\frac{\\omega l}{2} = \\frac{${w} \\times ${show(L)}}{2} = ${show(W.mul(L).div(n(2)))}\\ \\mathrm{m/s}$, the average speed of the rod.

$$E = \\frac{1}{2}B\\omega l^{2} = \\frac{1}{2} \\times ${show(B)} \\times ${w} \\times ${show(L)}^{2} = ${qty(E, "V", 3)}.$$`,
          `中点速度 $\\frac{\\omega l}{2} = \\frac{${w} \\times ${show(L)}}{2} = ${show(W.mul(L).div(n(2)))}\\ \\mathrm{m/s}$，就是棒的平均速度。

$$E = \\frac{1}{2}B\\omega l^{2} = \\frac{1}{2} \\times ${show(B)} \\times ${w} \\times ${show(L)}^{2} = ${qty(E, "V", 3)}.$$`,
        ),
        t(
          `By flux: in one turn the rod sweeps $\\pi l^{2}$ in $\\frac{2\\pi}{\\omega}$, so $E = \\frac{B\\pi l^{2}\\omega}{2\\pi} = \\frac{1}{2}B\\omega l^{2}$, the same. ✓`,
          `用磁通量算：棒转一周扫过 $\\pi l^{2}$，用时 $\\frac{2\\pi}{\\omega}$，$E = \\frac{B\\pi l^{2}\\omega}{2\\pi} = \\frac{1}{2}B\\omega l^{2}$，结果相同。✓`,
        ),
      ),
    });
  },
};

/** discs are a field in T, an angular speed in rad/s, a disc's radius in m and the resistance of the circuit in Ω. */
const discs = [
  [0.5, 100, 0.2, 0.5],
  [1, 50, 0.1, 0.25],
  [0.4, 200, 0.1, 2],
  [0.2, 300, 0.2, 3],
  [0.8, 100, 0.15, 1.8],
  [0.5, 120, 0.1, 0.3],
  [1, 80, 0.2, 4],
  [0.6, 50, 0.2, 0.6],
  [0.25, 400, 0.1, 0.5],
  [0.4, 150, 0.2, 1.2],
  [0.3, 200, 0.2, 0.4],
  [2, 25, 0.1, 0.5],
] as const;

const faradayDisc: KnowledgePointDef = {
  id: "current-from-a-faraday-disc",
  title: t("Current from a Faraday disc", "法拉第圆盘发电机的电流"),
  explanation: t(
    `A metal disc of radius $r$ turning at $\\omega$ in a uniform field $B$ along its axle is a generator: think of it as countless rods from the axle to the rim, side by side, each with emf $\\frac{1}{2}B\\omega r^{2}$. They are **in parallel**, so the disc's emf is the same:

$$E = \\frac{1}{2}B\\omega r^{2}.$$

Brushes on the axle and the rim connect it to a resistor $R$; ignoring the disc's own resistance, $I = \\frac{E}{R}$.

> **Watch out.** The many radii are in parallel, not in series: the emf is that of **one** radius.`,
    `半径为 $r$ 的金属圆盘在沿转轴方向的匀强磁场 $B$ 中以角速度 $\\omega$ 转动，就是一台发电机：可以把它看成无数根从转轴到边缘的导体棒，每根的电动势都是 $\\frac{1}{2}B\\omega r^{2}$。它们**并联**，所以圆盘的电动势也是

$$E = \\frac{1}{2}B\\omega r^{2}.$$

电刷分别接触转轴和边缘，与电阻 $R$ 相连；不计圆盘电阻时 $I = \\frac{E}{R}$。

> **注意。** 无数根半径是并联而不是串联的：电动势等于**一根**半径的电动势。`,
  ),
  generate(rng) {
    const [Bn, w, rn, Rn] = rng.cycle(discs);
    const [B, W, r, R] = [n(Bn), n(w), n(rn), n(Rn)];
    const E = B.mul(W).mul(r).mul(r).div(n(2));
    const I = E.div(R);
    return quantityProblem({
      prompt: t(
        `A copper disc of radius $${qty(r, "m")}$ turns at $${w}\\ \\mathrm{rad/s}$ in a uniform magnetic field of $${qty(B, "T")}$ along its axle. Brushes on the axle and on the rim connect it to a resistor of $${qty(R, "Ω")}$; the rest of the circuit has no resistance. What current flows through the resistor?`,
        `半径为 $${qty(r, "m")}$ 的铜盘在沿转轴方向、磁感应强度为 $${qty(B, "T")}$ 的匀强磁场中以 $${w}\\ \\mathrm{rad/s}$ 的角速度转动。分别与转轴和盘边缘接触的电刷把它与 $${qty(R, "Ω")}$ 的电阻相连，电路其余部分电阻不计。通过电阻的电流是多大？`,
      ),
      answer: I,
      unit: "A",
      sigFigs: 3,
      mistakes: [
        {
          value: I.mul(n(2)),
          why: t(
            "Each radius moves on average at half the rim's speed: $E = \\frac{1}{2}B\\omega r^{2}$.",
            "每根半径的平均速度是边缘速度的一半：$E = \\frac{1}{2}B\\omega r^{2}$。",
          ),
        },
        {
          value: E,
          why: t("That is the emf in volts; divide by the resistance for the current.", "那是电动势（伏特），还要除以电阻得到电流。"),
        },
      ],
      solution: withCheck(
        t(
          `The disc acts like one radius turning about the axle: $E = \\frac{1}{2}B\\omega r^{2} = \\frac{1}{2} \\times ${show(B)} \\times ${w} \\times ${show(r)}^{2} = ${qty(E, "V", 3)}$.

$$I = \\frac{E}{R} = \\frac{${show(E, 3)}}{${show(R)}} ${approx(I, 3)} ${qty(I, "A", 3)}.$$`,
          `圆盘相当于一根绕转轴转动的半径：$E = \\frac{1}{2}B\\omega r^{2} = \\frac{1}{2} \\times ${show(B)} \\times ${w} \\times ${show(r)}^{2} = ${qty(E, "V", 3)}$。

$$I = \\frac{E}{R} = \\frac{${show(E, 3)}}{${show(R)}} ${approx(I, 3)} ${qty(I, "A", 3)}.$$`,
        ),
        t(
          `Power check: $EI = ${show(E.mul(I), 3)}\\ \\mathrm{W}$ and $I^{2}R = ${show(I.mul(I).mul(R), 3)}\\ \\mathrm{W}$ agree. ✓`,
          `功率检验：$EI = ${show(E.mul(I), 3)}\\ \\mathrm{W}$，$I^{2}R = ${show(I.mul(I).mul(R), 3)}\\ \\mathrm{W}$，两者相等。✓`,
        ),
      ),
    });
  },
};

const potentialEnds = {
  axis: {
    name: t("The end at the axis, O", "转轴处的 O 端"),
    not: t(
      "Use the right-hand rule on a point of the rod: the induced current inside it flows towards the higher-potential end.",
      "对棒上一点用右手定则：棒内感应电流流向电势高的一端。",
    ),
  },
  tip: {
    name: t("The far end, A", "远端 A"),
    not: t(
      "Use the right-hand rule on a point of the rod: the induced current inside it flows towards the higher-potential end.",
      "对棒上一点用右手定则：棒内感应电流流向电势高的一端。",
    ),
  },
} as const;

/** spinSetups are what turns, the field's direction as seen, and the sense of rotation as seen. */
const spinSetups = [
  ["rod", "in", "cw"],
  ["rod", "in", "ccw"],
  ["rod", "out", "ccw"],
  ["rod", "out", "cw"],
  ["disc", "in", "cw"],
  ["disc", "in", "ccw"],
  ["disc", "out", "ccw"],
  ["disc", "out", "cw"],
  ["wheel", "out", "ccw"],
  ["wheel", "in", "ccw"],
  ["blade", "in", "cw"],
  ["up", "out", "cw"],
] as const;

const spinCases: readonly Case<keyof typeof potentialEnds>[] = spinSetups.map(([what, field, sense]) => {
  const outward = (field === "in") === (sense === "cw");
  const fEn = field === "in" ? "into the page" : "out of the page";
  const fZh = field === "in" ? "垂直纸面向里" : "垂直纸面向外";
  const sEn = sense === "cw" ? "clockwise" : "anticlockwise";
  const sZh = sense === "cw" ? "顺时针" : "逆时针";
  const q =
    what === "rod"
      ? t(
          `A metal rod OA turns about its end O in the plane of the page, ${sEn}, in a uniform field pointing ${fEn}. Which end is at the higher potential?`,
          `金属棒 OA 在纸面内绕 O 端${sZh}转动，匀强磁场${fZh}。哪一端电势高？`,
        )
      : what === "disc"
        ? t(
            `A copper disc in the plane of the page turns ${sEn} about its axle O, in a uniform field pointing ${fEn}. Which is at the higher potential, the axle O or a point A on the rim?`,
            `纸面内的铜盘绕转轴 O ${sZh}转动，匀强磁场${fZh}。转轴 O 与盘边缘上的点 A，哪个电势高？`,
          )
        : what === "wheel"
          ? t(
              `A metal wheel with spokes, in the plane of the page, turns ${sEn} about its hub O in a uniform field pointing ${fEn}. Which is at the higher potential, the hub O or the end A of a spoke on the rim?`,
              `纸面内带辐条的金属轮绕轮轴 O ${sZh}转动，匀强磁场${fZh}。轮轴 O 与辐条在轮缘上的端点 A，哪个电势高？`,
            )
          : what === "blade"
            ? t(
                "In the Northern Hemisphere the Earth's field has a downward vertical part. A helicopter's metal blade turns clockwise as seen from above. Which is at the higher potential, the hub O or the tip A?",
                "北半球地磁场有竖直向下的分量。直升机的金属桨叶从上往下看顺时针转动。桨叶的转轴 O 与桨尖 A，哪个电势高？",
              )
            : t(
                "A metal rod OA turns in a horizontal plane about its end O, clockwise as seen from above, in a uniform field pointing vertically upward. Which end is at the higher potential?",
                "金属棒 OA 在水平面内绕 O 端转动，从上往下看为顺时针，匀强磁场竖直向上。哪一端电势高？",
              );
  const seenEn =
    what === "blade"
      ? "Seen from above, the field points into the view and the blade turns clockwise."
      : what === "up"
        ? "Seen from above, the field points out of the view and the rod turns clockwise."
        : `The field points ${fEn} and the rotation is ${sEn}.`;
  const seenZh =
    what === "blade"
      ? "从上往下看，磁场背离观察者（向里），桨叶顺时针转动。"
      : what === "up"
        ? "从上往下看，磁场指向观察者（向外），棒顺时针转动。"
        : `磁场${fZh}，转动方向为${sZh}。`;
  return {
    q,
    k: outward ? "tip" : "axis",
    reason: t(
      `${seenEn} By the right-hand rule on any point of the rod, the induced current in it flows from ${outward ? "O towards A" : "A towards O"}.

Inside a source current flows from the lower to the higher potential, so **${outward ? "A" : "O"}** is higher.`,
      `${seenZh}对棒上任一点用右手定则，棒中感应电流从 ${outward ? "O 流向 A" : "A 流向 O"}。

在电源内部电流从低电势流向高电势，所以 **${outward ? "A" : "O"}** 端电势高。`,
    ),
  };
});

const higherEnd: KnowledgePointDef = {
  id: "which-end-of-a-turning-rod-is-higher",
  title: t("Which end of a turning rod is higher", "转动导体棒哪端电势高"),
  explanation: t(
    `A turning rod is a source of emf. To find its positive end, pick any point on it and use the **right-hand rule**: field lines into the palm, thumb along that point's velocity (perpendicular to the rod), and the fingers give the induced current's direction along the rod.

Inside a source, current flows from **low to high** potential, so the end the current flows towards is the positive end, at the higher potential.

For a field into the page: turning clockwise drives the current out towards the tip; anticlockwise drives it in towards the axis. Reversing either the field or the rotation reverses the answer.

> **Watch out.** In the outside circuit current flows from high to low; **inside** the rod, which is the source, it flows from low to high.`,
    `转动的导体棒是一个电源。要找它的正极，在棒上任取一点用**右手定则**：磁感线垂直穿入手心，拇指指向该点的速度方向（与棒垂直），四指所指就是棒中感应电流的方向。

在电源内部，电流从**低电势流向高电势**，所以电流流向的那一端是正极，电势高。

磁场垂直纸面向里时：顺时针转动，电流流向远端；逆时针转动，电流流向转轴。磁场或转向改变其中一个，结论就反过来。

> **注意。** 外电路中电流从高电势流向低电势；而在作为电源的棒**内部**，电流从低电势流向高电势。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      potentialEnds,
      spinCases,
      t(
        "Reverse the field or the rotation and the higher end swaps: the rule gives one answer for each pair.",
        "磁场或转向反过来，电势高的一端就随之互换：每种组合只有一个答案。",
      ),
    ),
};

/** rotatingRodEmf teaches the emf of a rod turning about one end, the current from a Faraday disc, and which end of a turning rod is at the higher potential. */
export const rotatingRodEmf: TopicDef = {
  id: "rotating-rod-emf",
  title: t("The Emf of a Rotating Rod", "转动切割的电动势"),
  summary: t(
    "Find the emf $\\frac{1}{2}B\\omega l^{2}$ of a rod turning about one end, the current from a Faraday disc, and which end of a turning rod is at the higher potential.",
    "求绕一端转动的导体棒的电动势 $\\frac{1}{2}B\\omega l^{2}$、法拉第圆盘发电机的电流，判断转动导体棒哪端电势高。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["motional-emf"],
  encompasses: [],
  intro: t(
    `$E = Blv$ assumes every part of the rod moves at the same speed. A rod turning about one end breaks that: the end at the axis stands still, while the tip races round.

Because the speed grows evenly along the rod, the answer is still simple: use the average speed, that of the midpoint. The result, $\\frac{1}{2}B\\omega l^{2}$, also follows from the area the rod sweeps per second.

Faraday's first generator, a copper disc turning between the poles of a magnet, works the same way: every radius is such a rod, and together they drive a steady current.`,
    `$E = Blv$ 假定棒上各处速度相同。导体棒绕一端转动时就不是这样了：转轴处的一端不动，远端飞快地转。

由于速度沿棒均匀增大，答案仍然简单：用平均速度，即中点的速度。结果 $\\frac{1}{2}B\\omega l^{2}$ 也可以由棒每秒扫过的面积得到。

法拉第的第一台发电机（在磁极间转动的铜盘）也是这个原理：每一条半径都是这样一根棒，它们一起提供稳定的电流。`,
  ),
  knowledgePoints: [rodEmf, faradayDisc, higherEnd],
};

// Voltages in induction circuits

/** railRuns are a field in T, the rails' spacing in m, the rod's speed in m/s, the resistor in Ω and the rod's resistance in Ω. */
const railRuns = [
  [0.5, 0.4, 5, 3, 1],
  [1, 0.5, 4, 4, 1],
  [0.2, 1, 10, 8, 2],
  [0.4, 0.5, 6, 5, 1],
  [0.8, 0.25, 10, 9, 1],
  [0.5, 0.2, 10, 1.5, 0.5],
  [2, 0.1, 6, 2, 1],
  [0.6, 0.5, 8, 10, 2],
  [0.3, 1, 5, 4, 0.5],
  [1, 0.3, 10, 2.5, 0.5],
  [0.5, 0.6, 4, 3, 0.6],
  [0.25, 0.8, 10, 7, 1],
] as const;

const rodVoltage: KnowledgePointDef = {
  id: "voltage-across-a-moving-rod",
  title: t("Voltage across a moving rod", "运动导体棒两端的电压"),
  explanation: t(
    `A rod sliding on rails is a source: emf $E = BLv$ and internal resistance $r$, its own resistance. With a resistor $R$ across the rails it drives $I = \\frac{E}{R + r}$, and the voltage between the rod's ends is the **terminal voltage**:

$$U_{ab} = IR = \\frac{R}{R + r}\\,E.$$

> **Watch out.** $U_{ab}$ is not $BLv$ unless the rod has no resistance or no current flows: the rod loses $Ir$ inside itself.`,
    `在导轨上滑动的导体棒是一个电源：电动势 $E = BLv$，内阻 $r$ 就是棒自身的电阻。导轨间接电阻 $R$ 时，电流 $I = \\frac{E}{R + r}$，棒两端的电压是**路端电压**：

$$U_{ab} = IR = \\frac{R}{R + r}\\,E.$$

> **注意。** 除非棒没有电阻或电路中没有电流，$U_{ab}$ 并不等于 $BLv$：棒内部还有电压降 $Ir$。`,
  ),
  generate(rng) {
    const [Bn, Ln, vn, Rn, rn] = rng.cycle(railRuns);
    const [B, L, v, R, r] = [n(Bn), n(Ln), n(vn), n(Rn), n(rn)];
    const E = B.mul(L).mul(v);
    const I = E.div(R.add(r));
    const U = I.mul(R);
    return {
      ...quantityProblem({
        prompt: t(
          `Rails $${qty(L, "m")}$ apart are joined by a resistor of $${qty(R, "Ω")}$, in a uniform field of $${qty(B, "T")}$ perpendicular to their plane. A rod ab of resistance $${qty(r, "Ω")}$ slides along them at $${qty(v, "m/s")}$. The rails have no resistance. What is the voltage between a and b?`,
          `相距 $${qty(L, "m")}$ 的导轨一端接 $${qty(R, "Ω")}$ 的电阻，处在与导轨平面垂直、磁感应强度为 $${qty(B, "T")}$ 的匀强磁场中。电阻为 $${qty(r, "Ω")}$ 的导体棒 ab 以 $${qty(v, "m/s")}$ 的速度沿导轨滑动，导轨电阻不计。a、b 间的电压是多大？`,
        ),
        answer: U,
        unit: "V",
        sigFigs: 3,
        mistakes: [
          {
            value: E,
            why: t("That is the emf; the rod's own resistance takes $Ir$ of it.", "那是电动势，棒自身电阻上还有 $Ir$ 的电压降。"),
          },
          {
            value: I.mul(r),
            why: t(
              "That is the drop inside the rod; $U_{ab}$ is the voltage across the outside resistor.",
              "那是棒内部的电压降，$U_{ab}$ 是外电阻两端的电压。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `The rod is a source of emf $E = BLv = ${show(B)} \\times ${show(L)} \\times ${show(v)} = ${qty(E, "V")}$ with internal resistance $${qty(r, "Ω")}$. Current: $I = \\frac{E}{R + r} = \\frac{${show(E)}}{${show(R.add(r))}} ${approx(I, 3)} ${qty(I, "A", 3)}$.

$$U_{ab} = IR ${approx(U, 3)} ${qty(U, "V", 3)}.$$`,
            `棒相当于电动势 $E = BLv = ${show(B)} \\times ${show(L)} \\times ${show(v)} = ${qty(E, "V")}$、内阻 $${qty(r, "Ω")}$ 的电源。电流 $I = \\frac{E}{R + r} = \\frac{${show(E)}}{${show(R.add(r))}} ${approx(I, 3)} ${qty(I, "A", 3)}$。

$$U_{ab} = IR ${approx(U, 3)} ${qty(U, "V", 3)}.$$`,
          ),
          t(
            `$U_{ab} + Ir = ${show(U, 3)} + ${show(I.mul(r), 3)} = ${show(E)}\\ \\mathrm{V} = E$. ✓`,
            `$U_{ab} + Ir = ${show(U, 3)} + ${show(I.mul(r), 3)} = ${show(E)}\\ \\mathrm{V} = E$。✓`,
          ),
        ),
      }),
      figure: fig(
        rails({ field: "in", source: "resistor", velocity: "right", width: "L" }),
        "Two parallel horizontal rails joined at the left by a resistor, a rod ab across them moving right, in a field into the page; the rails are L apart.",
        "两根平行水平导轨左端接电阻，导体棒 ab 横跨导轨向右运动，磁场垂直纸面向里，导轨间距为 L。",
      ),
    };
  },
};

/** loops are a field in T, a square loop's side in m, its speed in m/s and which voltage is asked. */
const loops = [
  [0.5, 0.2, 4, "front"],
  [1, 0.1, 2, "back"],
  [0.4, 0.5, 5, "inside"],
  [0.2, 0.4, 10, "front"],
  [0.8, 0.25, 4, "back"],
  [0.5, 0.3, 6, "inside"],
  [1, 0.2, 5, "front"],
  [0.6, 0.5, 4, "back"],
  [2, 0.1, 3, "inside"],
  [0.5, 0.4, 8, "front"],
  [0.4, 0.25, 10, "back"],
  [0.3, 0.2, 10, "inside"],
] as const;

const loopSides: KnowledgePointDef = {
  id: "voltage-across-a-side-of-a-loop",
  title: t("Voltage across a side of a loop entering a field", "进入磁场的线框各边的电压"),
  explanation: t(
    `A square loop of uniform wire, side $a$ and total resistance $R$, moves at $v$ into a uniform field. While only the front side is inside, that side is the source, $E = Bav$ with internal resistance $\\frac{R}{4}$; the other three sides, $\\frac{3R}{4}$, are the outside circuit, and $I = \\frac{E}{R}$.

- across the **front** side (the terminal voltage): $U = I \\cdot \\frac{3R}{4} = \\frac{3}{4}E$;
- across the **back** side (one of the outside sides): $U = I \\cdot \\frac{R}{4} = \\frac{1}{4}E$.

Once the whole loop is inside, both front and back cut field lines with equal emfs that cancel round the loop: no current flows, but each of them still has $U = E$ between its ends.

> **Watch out.** No current does not mean no voltage: with the loop wholly inside, the front side still has $Bav$ across it.`,
    `用均匀导线做成的正方形线框，边长 $a$，总电阻 $R$，以速度 $v$ 进入匀强磁场。只有前边在磁场中时，前边是电源，$E = Bav$，内阻 $\\frac{R}{4}$；其余三边共 $\\frac{3R}{4}$ 是外电路，$I = \\frac{E}{R}$。

- **前边**两端（路端电压）：$U = I \\cdot \\frac{3R}{4} = \\frac{3}{4}E$；
- **后边**两端（外电路的一边）：$U = I \\cdot \\frac{R}{4} = \\frac{1}{4}E$。

整个线框都进入磁场后，前后两边都切割磁感线，电动势相等，在回路中互相抵消：没有电流，但每边两端的电压仍为 $U = E$。

> **注意。** 没有电流不等于没有电压：线框全部在磁场中时，前边两端仍有 $Bav$ 的电压。`,
  ),
  generate(rng) {
    const [Bn, an, vn, ask] = rng.cycle(loops);
    const [B, a, v] = [n(Bn), n(an), n(vn)];
    const E = B.mul(a).mul(v);
    const frac = ask === "front" ? n("0.75") : ask === "back" ? n("0.25") : n(1);
    const U = E.mul(frac);
    const when =
      ask === "front"
        ? t(
            "While its front side is in the field and its back side still outside, what is the voltage between the ends of the front side?",
            "前边已进入磁场而后边还在磁场外时，前边两端的电压是多大？",
          )
        : ask === "back"
          ? t(
              "While its front side is in the field and its back side still outside, what is the voltage between the ends of the back side?",
              "前边已进入磁场而后边还在磁场外时，后边两端的电压是多大？",
            )
          : t(
              "Once the whole loop is inside the field, what is the voltage between the ends of the front side?",
              "整个线框都进入磁场后，前边两端的电压是多大？",
            );
    return quantityProblem({
      prompt: t(
        `A square loop of uniform wire, side $${qty(a, "m")}$, moves at a steady $${qty(v, "m/s")}$ into a uniform field of $${qty(B, "T")}$ perpendicular to it, its front side parallel to the field's edge. The field is wider than the loop. ${when.en}`,
        `用均匀导线做成的正方形线框边长 $${qty(a, "m")}$，以 $${qty(v, "m/s")}$ 的速度匀速进入与它垂直、磁感应强度为 $${qty(B, "T")}$ 的匀强磁场，前边与磁场边界平行。磁场区域比线框宽。${when["zh-CN"]}`,
      ),
      answer: U,
      unit: "V",
      sigFigs: 3,
      mistakes: [
        ...(ask === "inside"
          ? []
          : [{ value: E, why: t("$Bav$ is the emf; part of it is lost inside the front side.", "$Bav$ 是电动势，前边内部还有电压降。") }]),
        ...(ask === "back"
          ? []
          : [
              {
                value: E.mul(n("0.25")),
                why: t(
                  "That is the voltage across a side of the outside circuit while only the front side is in the field.",
                  "那是只有前边在磁场中时，外电路某一边两端的电压。",
                ),
              },
            ]),
        ...(ask === "front"
          ? []
          : [
              {
                value: E.mul(n("0.75")),
                why: t("That is the front side's terminal voltage while the loop enters.", "那是线框进入过程中前边的路端电压。"),
              },
            ]),
      ],
      solution: withCheck(
        ask === "inside"
          ? t(
              `With the whole loop inside, front and back each have emf $Bav = ${show(B)} \\times ${show(a)} \\times ${show(v)} = ${qty(E, "V")}$, cancelling round the loop: no current.

With no current there is no drop inside the front side, so $U = E = ${qty(U, "V", 3)}$.`,
              `线框全部在磁场中时，前后两边的电动势都是 $Bav = ${show(B)} \\times ${show(a)} \\times ${show(v)} = ${qty(E, "V")}$，在回路中抵消：没有电流。

没有电流，前边内部没有电压降，所以 $U = E = ${qty(U, "V", 3)}$。`,
            )
          : t(
              `The front side is the source: $E = Bav = ${show(B)} \\times ${show(a)} \\times ${show(v)} = ${qty(E, "V")}$, with a quarter of the resistance; the other three sides are the outside circuit, and $I = \\frac{E}{R}$.

The ${ask === "front" ? "front side's voltage is the terminal voltage, across the three outside sides" : "back side is one of the outside sides, a quarter of the resistance"}: $U = \\frac{${ask === "front" ? 3 : 1}}{4}E = ${qty(U, "V", 3)}$.`,
              `前边是电源：$E = Bav = ${show(B)} \\times ${show(a)} \\times ${show(v)} = ${qty(E, "V")}$，内阻为总电阻的四分之一；其余三边是外电路，$I = \\frac{E}{R}$。

${ask === "front" ? "前边两端的电压是路端电压，加在外面三条边上" : "后边是外电路的一边，电阻占四分之一"}：$U = \\frac{${ask === "front" ? 3 : 1}}{4}E = ${qty(U, "V", 3)}$。`,
            ),
        ask === "inside"
          ? t(
              `Going round the loop, the two emfs of $${show(E)}\\ \\mathrm{V}$ oppose each other and add to zero, matching zero current. ✓`,
              `沿回路一周，两个 $${show(E)}\\ \\mathrm{V}$ 的电动势方向相反，总和为零，与无电流一致。✓`,
            )
          : t(
              `The voltages round the outside add up: the three outside sides take $\\frac{1}{4}E$ each, $\\frac{3}{4}E$ in all, the front side's terminal voltage. ✓`,
              `外电路三边各分得 $\\frac{1}{4}E$，共 $\\frac{3}{4}E$，正是前边的路端电压。✓`,
            ),
      ),
    });
  },
};

const higherPoint = {
  a: {
    name: t("End a", "a 端"),
    not: t(
      "Use the right-hand rule: inside the moving conductor the induced current flows towards the higher-potential end.",
      "用右手定则：运动导体内部的感应电流流向电势高的一端。",
    ),
  },
  b: {
    name: t("End b", "b 端"),
    not: t(
      "Use the right-hand rule: inside the moving conductor the induced current flows towards the higher-potential end.",
      "用右手定则：运动导体内部的感应电流流向电势高的一端。",
    ),
  },
} as const;

const higherCases: readonly Case<keyof typeof higherPoint>[] = [
  {
    q: t(
      "A vertical rod, a at the top and b at the bottom, moves right in a field into the page. Which end is at the higher potential?",
      "竖直导体棒上端为 a、下端为 b，在垂直纸面向里的磁场中向右运动。哪端电势高？",
    ),
    k: "a",
    reason: t(
      "Right-hand rule: the current in the rod flows upward, from b to a. Inside a source current flows from low to high potential: **a** is higher.",
      "右手定则：棒中电流向上，从 b 到 a。电源内部电流从低电势流向高电势：**a** 端高。",
    ),
  },
  {
    q: t(
      "A vertical rod, a at the top and b at the bottom, moves left in a field into the page. Which end is at the higher potential?",
      "竖直导体棒上端为 a、下端为 b，在垂直纸面向里的磁场中向左运动。哪端电势高？",
    ),
    k: "b",
    reason: t(
      "Reversing the motion reverses the current: it flows down, from a to b, so **b** is higher.",
      "运动方向反过来，电流也反过来：从 a 流向 b，所以 **b** 端高。",
    ),
  },
  {
    q: t(
      "A vertical rod, a at the top and b at the bottom, moves right in a field out of the page. Which end is at the higher potential?",
      "竖直导体棒上端为 a、下端为 b，在垂直纸面向外的磁场中向右运动。哪端电势高？",
    ),
    k: "b",
    reason: t(
      "Right-hand rule: the current flows down, from a to b, so **b** is higher.",
      "右手定则：电流向下，从 a 到 b，所以 **b** 端高。",
    ),
  },
  {
    q: t(
      "A vertical rod, a at the top and b at the bottom, moves left in a field out of the page. Which end is at the higher potential?",
      "竖直导体棒上端为 a、下端为 b，在垂直纸面向外的磁场中向左运动。哪端电势高？",
    ),
    k: "a",
    reason: t(
      "Both the field and the motion are reversed, so the current flows up again, from b to a: **a** is higher.",
      "磁场和运动方向都反过来，电流仍向上，从 b 到 a：**a** 端高。",
    ),
  },
  {
    q: t(
      "A horizontal rod, a on the left and b on the right, moves up the page in a field into the page. Which end is at the higher potential?",
      "水平导体棒左端为 a、右端为 b，在垂直纸面向里的磁场中向上运动。哪端电势高？",
    ),
    k: "a",
    reason: t(
      "Right-hand rule: the current flows to the left, from b to a: **a** is higher.",
      "右手定则：电流向左，从 b 到 a：**a** 端高。",
    ),
  },
  {
    q: t(
      "A horizontal rod, a on the left and b on the right, moves down the page in a field into the page. Which end is at the higher potential?",
      "水平导体棒左端为 a、右端为 b，在垂直纸面向里的磁场中向下运动。哪端电势高？",
    ),
    k: "b",
    reason: t(
      "Right-hand rule: the current flows to the right, from a to b: **b** is higher.",
      "右手定则：电流向右，从 a 到 b：**b** 端高。",
    ),
  },
  {
    q: t(
      "A horizontal rod, a on the left and b on the right, moves up the page in a field out of the page. Which end is at the higher potential?",
      "水平导体棒左端为 a、右端为 b，在垂直纸面向外的磁场中向上运动。哪端电势高？",
    ),
    k: "b",
    reason: t(
      "Right-hand rule: the current flows to the right, from a to b: **b** is higher.",
      "右手定则：电流向右，从 a 到 b：**b** 端高。",
    ),
  },
  {
    q: t(
      "A horizontal rod, a on the left and b on the right, moves down the page in a field out of the page. Which end is at the higher potential?",
      "水平导体棒左端为 a、右端为 b，在垂直纸面向外的磁场中向下运动。哪端电势高？",
    ),
    k: "a",
    reason: t(
      "Right-hand rule: the current flows to the left, from b to a: **a** is higher.",
      "右手定则：电流向左，从 b 到 a：**a** 端高。",
    ),
  },
  {
    q: t(
      "A plane flies level in the Northern Hemisphere, where the Earth's field has a downward vertical part. Let a be the tip of the pilot's left wing and b that of the right wing. Which is at the higher potential?",
      "飞机在北半球水平飞行，那里地磁场有竖直向下的分量。设驾驶员左侧机翼尖端为 a，右侧机翼尖端为 b。哪端电势高？",
    ),
    k: "a",
    reason: t(
      "Seen from above the downward field points into the view; with the plane moving forward, the right-hand rule drives the current in the wings towards the pilot's left: **a** is higher, whatever the heading.",
      "从上往下看，竖直向下的磁场背离观察者；飞机向前运动，由右手定则，机翼中电流流向驾驶员左侧：**a** 端高，与航向无关。",
    ),
  },
  {
    q: t(
      "A plane flies level in the Southern Hemisphere, where the Earth's field has an upward vertical part. Let a be the tip of the pilot's left wing and b that of the right wing. Which is at the higher potential?",
      "飞机在南半球水平飞行，那里地磁场有竖直向上的分量。设驾驶员左侧机翼尖端为 a，右侧机翼尖端为 b。哪端电势高？",
    ),
    k: "b",
    reason: t(
      "The vertical part now points up, the opposite of the Northern Hemisphere, so the current is driven towards the pilot's right: **b** is higher.",
      "竖直分量向上，与北半球相反，所以电流流向驾驶员右侧：**b** 端高。",
    ),
  },
  {
    q: t(
      "Near the equator the Earth's field is horizontal and points north. A horizontal metal rod lying east–west falls straight down, with a at its west end and b at its east end. Which end is at the higher potential?",
      "赤道附近地磁场水平指向北。一根东西放置的水平金属棒竖直下落，西端为 a，东端为 b。哪端电势高？",
    ),
    k: "b",
    reason: t(
      "With velocity down and field north, the right-hand rule drives the current towards the east: **b** is higher.",
      "速度向下、磁场向北，由右手定则电流流向东：**b** 端高。",
    ),
  },
  {
    q: t(
      "A lorry drives along a level road in the Northern Hemisphere, where the Earth's field has a downward vertical part. Let a be the end of its metal axle on the driver's left and b the end on the right. Which is at the higher potential?",
      "卡车在北半球的水平公路上行驶，那里地磁场有竖直向下的分量。设金属车轴在驾驶员左侧的一端为 a，右侧的一端为 b。哪端电势高？",
    ),
    k: "a",
    reason: t(
      "This is the same as the wings of a plane: the downward field and forward motion drive the current to the driver's left, so **a** is higher.",
      "与飞机机翼的情形相同：竖直向下的磁场和向前的运动使电流流向驾驶员左侧，所以 **a** 端高。",
    ),
  },
];

const whichEndHigher: KnowledgePointDef = {
  id: "which-end-of-a-moving-conductor-is-higher",
  title: t("Which end of a moving conductor is higher", "运动导体哪端电势高"),
  explanation: t(
    `A conductor moving across a field is a source. Use the **right-hand rule**: field lines into the palm, thumb along the velocity, and the fingers point along the induced current **inside** the conductor.

Inside a source current flows from the negative to the positive terminal, from **low to high** potential. So the end the fingers point to is at the higher potential, whether or not the circuit is closed.

> **Watch out.** Do not use the outside-circuit rule (high to low) inside the moving conductor: there it runs the other way.`,
    `切割磁感线的导体是一个电源。用**右手定则**：磁感线垂直穿入手心，拇指指向速度方向，四指所指就是导体**内部**的感应电流方向。

在电源内部，电流从负极流向正极，即从**低电势流向高电势**。所以四指所指的那一端电势高，电路是否闭合都一样。

> **注意。** 不要把外电路的规律（从高到低）用到运动导体内部：在那里方向正好相反。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      higherPoint,
      higherCases,
      t(
        "Reverse the field or the velocity and the higher end swaps; reverse both and it stays.",
        "磁场或速度反向一个，电势高的一端互换；两个都反向，结论不变。",
      ),
    ),
};

/** voltagesInInductionCircuits teaches the terminal voltage of a moving rod, the voltages across the sides of a loop entering a field, and which end of a moving conductor is at the higher potential. */
export const voltagesInInductionCircuits: TopicDef = {
  id: "voltages-in-induction-circuits",
  title: t("Voltages in Induction Circuits", "电磁感应中的电路问题"),
  summary: t(
    "Treat a moving conductor as a source with internal resistance: find the voltage across a moving rod and across each side of a loop entering a field, and tell which end is at the higher potential.",
    "把切割磁感线的导体看作有内阻的电源：求运动导体棒两端和进入磁场的线框各边的电压，判断哪端电势高。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["motional-emf"],
  encompasses: [],
  intro: t(
    `The part of a circuit that moves through a field, or sits in a changing one, is a battery: it has an emf, an internal resistance, and a positive and a negative end. The rest of the circuit is the load.

Once that is seen, induction circuits are ordinary circuits. The voltage between the ends of a moving rod is a terminal voltage, smaller than the emf whenever current flows.

Which end is positive follows from the right-hand rule, with one twist that catches many: inside the source current flows from low potential to high.`,
    `电路中切割磁感线（或处在变化磁场中）的那部分就是电源：有电动势、有内阻、有正负极，电路的其余部分是外电路。

看清这一点，电磁感应的电路就是普通的电路。运动导体棒两端的电压是路端电压，只要有电流，它就小于电动势。

哪端是正极由右手定则判断，只是要注意一个常见的陷阱：在电源内部，电流从低电势流向高电势。`,
  ),
  knowledgePoints: [rodVoltage, loopSides, whichEndHigher],
};

// Transformers with several coils

/** probeCoils are the reading in V of a probe coil, its turns, the primary's and a secondary's voltages in V, and which coil's turns are asked. */
const probeCoils = [
  [0.2, 1, 220, 12, "primary"],
  [0.25, 1, 220, 12, "secondary"],
  [0.5, 2, 220, 36, "primary"],
  [0.1, 1, 220, 36, "secondary"],
  [0.4, 4, 220, 6, "primary"],
  [0.2, 1, 220, 6, "secondary"],
  [0.5, 1, 220, 24, "primary"],
  [0.3, 3, 220, 24, "secondary"],
  [0.25, 1, 110, 9, "primary"],
  [0.2, 2, 110, 9, "secondary"],
  [0.5, 5, 200, 3, "primary"],
  [0.1, 1, 200, 3, "secondary"],
] as const;

const voltsPerTurn: KnowledgePointDef = {
  id: "turns-from-the-volts-per-turn",
  title: t("Turns from the volts per turn", "由每匝电压求匝数"),
  explanation: t(
    `In an ideal transformer every turn on the core, on any coil, links the same changing flux, so every turn has the **same emf**. The voltage per turn is the same for all coils:

$$\\frac{U_1}{n_1} = \\frac{U_2}{n_2} = \\frac{U_3}{n_3} = \\dots$$

This holds however many coils there are. A few turns of wire wound on the core and joined to a voltmeter, a probe coil, measure this voltage per turn; from it any coil's turns follow: $n = \\frac{U}{U_0 / n_0}$.

> **Watch out.** The ratio $\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$ holds for any two coils; it is the current ratio that fails with more than one secondary.`,
    `理想变压器中，铁芯上每一匝线圈（不论属于哪个线圈）都穿过相同的变化磁通量，所以每匝的**感应电动势相同**。各线圈每匝的电压都相等：

$$\\frac{U_1}{n_1} = \\frac{U_2}{n_2} = \\frac{U_3}{n_3} = \\dots$$

无论有几个线圈都成立。在铁芯上绕几匝导线接电压表（探测线圈），就能测出每匝的电压；由此可以求出任一线圈的匝数：$n = \\frac{U}{U_0 / n_0}$。

> **注意。** 电压比 $\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$ 对任意两个线圈都成立；有多个副线圈时，不成立的是电流比。`,
  ),
  generate(rng) {
    const [U0n, n0, U1n, U2n, which] = rng.cycle(probeCoils);
    const U0 = n(U0n);
    const perTurn = U0.div(n(n0));
    const pri = which === "primary";
    const U = n(pri ? U1n : U2n);
    const N = U.div(perTurn);
    const other = n(pri ? U2n : U1n).div(perTurn);
    return quantityProblem({
      prompt: t(
        `A transformer's primary is connected to $${qty(n(U1n), "V")}$ AC and its secondary gives $${qty(n(U2n), "V")}$. To find the turns, $${n0}$ turn${n0 === 1 ? "" : "s"} of wire ${n0 === 1 ? "is" : "are"} wound on the core and joined to an AC voltmeter, which reads $${qty(U0, "V")}$. How many turns does the ${pri ? "primary" : "secondary"} have?`,
        `变压器原线圈接 $${qty(n(U1n), "V")}$ 交流电，副线圈输出 $${qty(n(U2n), "V")}$。为测匝数，在铁芯上绕 $${n0}$ 匝导线并接交流电压表，示数为 $${qty(U0, "V")}$。${pri ? "原" : "副"}线圈有多少匝？`,
      ),
      answer: N,
      unit: "",
      sigFigs: 4,
      mistakes: [
        {
          value: other,
          why: t(
            pri ? "That is the secondary's number of turns." : "That is the primary's number of turns.",
            pri ? "那是副线圈的匝数。" : "那是原线圈的匝数。",
          ),
        },
        ...(n0 > 1
          ? [
              {
                value: U.div(U0),
                why: t("Divide by the voltage **per turn**: the probe has more than one turn.", "要除以**每匝**的电压：探测线圈不止一匝。"),
              },
            ]
          : []),
      ],
      solution: withCheck(
        t(
          `Every turn on the core has the same voltage: $\\frac{${show(U0)}\\ \\mathrm{V}}{${n0}} = ${show(perTurn)}\\ \\mathrm{V}$ per turn.

$$n = \\frac{${show(U)}}{${show(perTurn)}} = ${show(N)}\\ \\text{turns}.$$`,
          `铁芯上每匝的电压相同：每匝 $\\frac{${show(U0)}\\ \\mathrm{V}}{${n0}} = ${show(perTurn)}\\ \\mathrm{V}$。

$$n = \\frac{${show(U)}}{${show(perTurn)}} = ${show(N)}\\ \\text{匝}.$$`,
        ),
        t(
          `$\\frac{U}{U_0} = \\frac{${show(U)}}{${show(U0)}} = ${show(U.div(U0))}$ and $\\frac{n}{n_0} = \\frac{${show(N)}}{${n0}} = ${show(U.div(U0))}$: the voltages are in the ratio of the turns. ✓`,
          `$\\frac{U}{U_0} = \\frac{${show(U)}}{${show(U0)}} = ${show(U.div(U0))}$，$\\frac{n}{n_0} = \\frac{${show(N)}}{${n0}} = ${show(U.div(U0))}$：电压之比等于匝数之比。✓`,
        ),
      ),
    });
  },
};

/** twoLoads are the supply voltage in V, the turns of the primary and of two secondaries, and the resistors on the secondaries in Ω. */
const twoLoads = [
  [220, 1100, 60, 300, 6, 100],
  [220, 2200, 120, 360, 12, 36],
  [110, 550, 30, 100, 9, 40],
  [220, 1100, 30, 500, 3, 50],
  [240, 1200, 60, 600, 6, 60],
  [220, 880, 24, 440, 6, 110],
  [200, 1000, 30, 250, 9, 25],
  [220, 1100, 40, 200, 8, 40],
  [110, 1100, 120, 300, 12, 30],
  [220, 2200, 90, 600, 9, 60],
  [240, 960, 24, 120, 3, 10],
  [200, 800, 40, 100, 10, 25],
] as const;

const primaryCurrent: KnowledgePointDef = {
  id: "primary-current-with-two-secondaries",
  title: t("Primary current with two secondaries", "有两个副线圈时的原线圈电流"),
  explanation: t(
    `An ideal transformer loses no energy: the power drawn by the primary equals the total power delivered by all the secondaries,

$$U_1I_1 = U_2I_2 + U_3I_3.$$

With one secondary this gives $\\frac{I_1}{I_2} = \\frac{n_2}{n_1}$, but with two or more there is no simple current ratio. Find each secondary's voltage from the turns, each load's power, and then $I_1 = \\frac{P_2 + P_3}{U_1}$.

> **Watch out.** $\\frac{I_1}{I_2} = \\frac{n_2}{n_1}$ is wrong when there is more than one secondary: use the balance of power, or $n_1I_1 = n_2I_2 + n_3I_3$.`,
    `理想变压器没有能量损失：原线圈输入的功率等于所有副线圈输出功率之和，

$$U_1I_1 = U_2I_2 + U_3I_3.$$

只有一个副线圈时由此得 $\\frac{I_1}{I_2} = \\frac{n_2}{n_1}$；有两个或更多副线圈时，就没有简单的电流比了。先由匝数求各副线圈的电压，再求各负载的功率，最后 $I_1 = \\frac{P_2 + P_3}{U_1}$。

> **注意。** 有多个副线圈时，$\\frac{I_1}{I_2} = \\frac{n_2}{n_1}$ 不成立：要用功率守恒，或 $n_1I_1 = n_2I_2 + n_3I_3$。`,
  ),
  generate(rng) {
    const [U1n, n1, n2, n3, R2n, R3n] = rng.cycle(twoLoads);
    const U1 = n(U1n);
    const U2 = U1.mul(n(n2)).div(n(n1));
    const U3 = U1.mul(n(n3)).div(n(n1));
    const [I2, I3] = [U2.div(n(R2n)), U3.div(n(R3n))];
    const [P2, P3] = [U2.mul(I2), U3.mul(I3)];
    const I1 = P2.add(P3).div(U1);
    return quantityProblem({
      prompt: t(
        `An ideal transformer's primary of $${n1}$ turns is connected to $${qty(U1, "V")}$ AC. It has two secondaries: one of $${n2}$ turns supplies a resistor of $${qty(n(R2n), "Ω")}$, the other of $${n3}$ turns a resistor of $${qty(n(R3n), "Ω")}$. What is the current in the primary?`,
        `理想变压器原线圈 $${n1}$ 匝，接 $${qty(U1, "V")}$ 交流电。它有两个副线圈：$${n2}$ 匝的接 $${qty(n(R2n), "Ω")}$ 的电阻，$${n3}$ 匝的接 $${qty(n(R3n), "Ω")}$ 的电阻。原线圈中的电流是多大？`,
      ),
      answer: I1,
      unit: "A",
      sigFigs: 3,
      mistakes: [
        {
          value: I2.mul(n(n2)).div(n(n1)),
          why: t("That counts only the first secondary; the primary supplies both.", "那只算了第一个副线圈，原线圈要为两个副线圈供电。"),
        },
        {
          value: I2.add(I3)
            .mul(n(n2 + n3))
            .div(n(n1))
            .div(n(2)),
          why: t(
            "With two secondaries there is no single current ratio: balance the powers.",
            "有两个副线圈时没有统一的电流比，要用功率守恒。",
          ),
        },
        {
          value: I3.mul(n(n3)).div(n(n1)),
          why: t("That counts only the second secondary; the primary supplies both.", "那只算了第二个副线圈，原线圈要为两个副线圈供电。"),
        },
      ],
      solution: withCheck(
        t(
          `Voltages: $U_2 = ${show(U1)} \\times \\frac{${n2}}{${n1}} = ${qty(U2, "V")}$, $U_3 = ${show(U1)} \\times \\frac{${n3}}{${n1}} = ${qty(U3, "V")}$. Powers: $P_2 = \\frac{U_2^{2}}{R_2} = ${qty(P2, "W", 3)}$, $P_3 = \\frac{U_3^{2}}{R_3} = ${qty(P3, "W", 3)}$.

$$I_1 = \\frac{P_2 + P_3}{U_1} = \\frac{${show(P2.add(P3), 3)}}{${show(U1)}} ${approx(I1, 3)} ${qty(I1, "A", 3)}.$$`,
          `电压：$U_2 = ${show(U1)} \\times \\frac{${n2}}{${n1}} = ${qty(U2, "V")}$，$U_3 = ${show(U1)} \\times \\frac{${n3}}{${n1}} = ${qty(U3, "V")}$。功率：$P_2 = \\frac{U_2^{2}}{R_2} = ${qty(P2, "W", 3)}$，$P_3 = \\frac{U_3^{2}}{R_3} = ${qty(P3, "W", 3)}$。

$$I_1 = \\frac{P_2 + P_3}{U_1} = \\frac{${show(P2.add(P3), 3)}}{${show(U1)}} ${approx(I1, 3)} ${qty(I1, "A", 3)}.$$`,
        ),
        t(
          `Ampere-turns: $n_2I_2 + n_3I_3 = ${n2} \\times ${show(I2, 3)} + ${n3} \\times ${show(I3, 3)} = ${show(n(n2).mul(I2).add(n(n3).mul(I3)), 4)}$, and $n_1I_1 = ${n1} \\times ${show(I1, 4)} ${approx(n(n1).mul(I1), 4)} ${show(n(n1).mul(I1), 4)}$. ✓`,
          `安匝数：$n_2I_2 + n_3I_3 = ${n2} \\times ${show(I2, 3)} + ${n3} \\times ${show(I3, 3)} = ${show(n(n2).mul(I2).add(n(n3).mul(I3)), 4)}$，$n_1I_1 = ${n1} \\times ${show(I1, 4)} ${approx(n(n1).mul(I1), 4)} ${show(n(n1).mul(I1), 4)}$。✓`,
        ),
      ),
    });
  },
};

const instrumentCats = {
  voltage: {
    name: t("Voltage transformer", "电压互感器"),
    not: t(
      "A voltage transformer is a step-down transformer joined across the line, feeding a voltmeter.",
      "电压互感器是并联在线路上的降压变压器，副线圈接电压表。",
    ),
  },
  current: {
    name: t("Current transformer", "电流互感器"),
    not: t(
      "A current transformer has a primary of few turns in series with the line, feeding an ammeter.",
      "电流互感器的原线圈匝数少，串联在线路中，副线圈接电流表。",
    ),
  },
} as const;

const instrumentCases: readonly Case<keyof typeof instrumentCats>[] = [
  {
    q: t(
      "Which instrument transformer is joined across the two wires of a high-voltage line, in parallel?",
      "哪种互感器并联在高压线路的两根导线之间？",
    ),
    k: "voltage",
    reason: t(
      "To measure a voltage the primary goes **across** the line: a **voltage transformer**.",
      "要测电压，原线圈**并联**在线路上：**电压互感器**。",
    ),
  },
  {
    q: t("Which instrument transformer has a primary with many more turns than its secondary?", "哪种互感器的原线圈匝数远多于副线圈？"),
    k: "voltage",
    reason: t(
      "It steps a high voltage **down** to a safe one, so $n_1 > n_2$: a **voltage transformer**.",
      "它把高电压**降**为安全电压，$n_1 > n_2$：**电压互感器**。",
    ),
  },
  {
    q: t("Which instrument transformer has a voltmeter on its secondary?", "哪种互感器的副线圈接电压表？"),
    k: "voltage",
    reason: t("It reports the line's voltage, scaled down: a **voltage transformer**.", "它按比例缩小后反映线路电压：**电压互感器**。"),
  },
  {
    q: t("Which instrument transformer must never have its secondary short-circuited?", "哪种互感器的副线圈绝不能短路？"),
    k: "voltage",
    reason: t(
      "Its secondary has a voltage across it; shorting it would draw a huge current and burn it out: a **voltage transformer**.",
      "它的副线圈两端有电压，短路会产生很大的电流而烧毁：**电压互感器**。",
    ),
  },
  {
    q: t(
      "A transformer with turns ratio $1000 : 1$ feeds a meter reading $110\\ \\mathrm{V}$, from which the line is found to be at $110\\ \\mathrm{kV}$. Which kind is it?",
      "匝数比为 $1000 : 1$ 的互感器接的电表示数为 $110\\ \\mathrm{V}$，由此得知线路电压为 $110\\ \\mathrm{kV}$。它是哪种互感器？",
    ),
    k: "voltage",
    reason: t(
      "$U_1 = \\frac{n_1}{n_2}U_2$ scales the meter's voltage up to the line's: a **voltage transformer**.",
      "$U_1 = \\frac{n_1}{n_2}U_2$，把电表的电压按比例放大为线路电压：**电压互感器**。",
    ),
  },
  {
    q: t(
      "Which instrument transformer lets an ordinary voltmeter measure the voltage of a high-voltage line safely?",
      "哪种互感器能让普通电压表安全地测高压线路的电压？",
    ),
    k: "voltage",
    reason: t(
      "It steps the voltage down so that a low-range voltmeter can read it: a **voltage transformer**.",
      "它把电压降低，使小量程电压表能够测量：**电压互感器**。",
    ),
  },
  {
    q: t("Which instrument transformer is joined in series with one wire of the line?", "哪种互感器串联在线路的一根导线中？"),
    k: "current",
    reason: t(
      "To measure a current the primary carries the line current, **in series**: a **current transformer**.",
      "要测电流，原线圈中要通过线路电流，即**串联**：**电流互感器**。",
    ),
  },
  {
    q: t(
      "Which instrument transformer has a primary with fewer turns than its secondary, sometimes just one?",
      "哪种互感器的原线圈匝数少于副线圈，有时只有一匝？",
    ),
    k: "current",
    reason: t(
      "$I_2 = \\frac{n_1}{n_2}I_1$: few primary turns make the secondary current small: a **current transformer**.",
      "$I_2 = \\frac{n_1}{n_2}I_1$，原线圈匝数少，副线圈电流就小：**电流互感器**。",
    ),
  },
  {
    q: t("Which instrument transformer has an ammeter on its secondary?", "哪种互感器的副线圈接电流表？"),
    k: "current",
    reason: t("It reports the line's current, scaled down: a **current transformer**.", "它按比例缩小后反映线路电流：**电流互感器**。"),
  },
  {
    q: t(
      "Which instrument transformer must never have its secondary circuit opened while the line carries current?",
      "线路有电流时，哪种互感器的副线圈绝不能开路？",
    ),
    k: "current",
    reason: t(
      "With the secondary open nothing opposes the primary's flux, and a dangerously high voltage appears across the many secondary turns: a **current transformer**.",
      "副线圈开路时没有电流抵消原线圈的磁通，匝数很多的副线圈两端会产生危险的高电压：**电流互感器**。",
    ),
  },
  {
    q: t(
      "A clamp meter is clipped round one wire to measure its current without cutting it. What does it work as?",
      "钳形电流表夹住一根导线就能测其电流，无需断开导线。它相当于哪种互感器？",
    ),
    k: "current",
    reason: t(
      "The wire through the jaws is a one-turn primary in series with its own circuit: a **current transformer**.",
      "穿过钳口的导线就是串联在自身电路中的一匝原线圈：**电流互感器**。",
    ),
  },
  {
    q: t(
      "Which instrument transformer lets an ordinary ammeter measure the large current in a power line?",
      "哪种互感器能让普通电流表测输电线中的大电流？",
    ),
    k: "current",
    reason: t(
      "It scales the large current down so that a low-range ammeter can read it: a **current transformer**.",
      "它把大电流按比例减小，使小量程电流表能够测量：**电流互感器**。",
    ),
  },
];

const instrumentTransformers: KnowledgePointDef = {
  id: "voltage-and-current-transformers",
  title: t("Voltage and current transformers", "电压互感器和电流互感器"),
  explanation: t(
    `High voltages and large currents are measured through **instrument transformers**, which scale them down for ordinary meters:

| | voltage transformer | current transformer |
| :--- | :--- | :--- |
| primary joined | across the line (parallel) | in the line (series) |
| turns | $n_1 > n_2$ (steps voltage down) | $n_1 < n_2$ (steps current down) |
| meter on secondary | voltmeter | ammeter |
| line quantity | $U_1 = \\frac{n_1}{n_2}U_2$ | $I_1 = \\frac{n_2}{n_1}I_2$ |
| never | short the secondary | open the secondary |

The secondary is also earthed for safety.

> **Watch out.** A current transformer has **fewer** turns on its primary: it steps the voltage up and the current down. Opening its secondary leaves a dangerous high voltage across it.`,
    `高电压和大电流要通过**互感器**按比例缩小后，再用普通电表测量：

| | 电压互感器 | 电流互感器 |
| :--- | :--- | :--- |
| 原线圈接法 | 并联在线路上 | 串联在线路中 |
| 匝数 | $n_1 > n_2$（降压） | $n_1 < n_2$（减小电流） |
| 副线圈接 | 电压表 | 电流表 |
| 线路中的量 | $U_1 = \\frac{n_1}{n_2}U_2$ | $I_1 = \\frac{n_2}{n_1}I_2$ |
| 绝不能 | 副线圈短路 | 副线圈开路 |

为了安全，副线圈还要接地。

> **注意。** 电流互感器原线圈的匝数**少**：它升高电压、减小电流。副线圈开路时两端会出现危险的高电压。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      instrumentCats,
      instrumentCases,
      t(
        "Measure a voltage across the line, a current in series with it; the meter on the secondary matches.",
        "测电压就并联在线路上，测电流就串联在线路中；副线圈上的电表与之相应。",
      ),
    ),
};

/** transformersWithSeveralCoils teaches finding turns from the voltage per turn, the primary current with two secondaries, and voltage and current transformers. */
export const transformersWithSeveralCoils: TopicDef = {
  id: "transformers-with-several-coils",
  title: t("Transformers with Several Coils", "多个副线圈的变压器与互感器"),
  summary: t(
    "Find a coil's turns from the voltage per turn, the primary current of a transformer with two secondaries, and tell voltage transformers from current transformers.",
    "由每匝电压求线圈匝数，求有两个副线圈的变压器的原线圈电流，区分电压互感器和电流互感器。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["transformers"],
  encompasses: [],
  intro: t(
    `The rules of the ideal transformer come from two facts: every turn on the core links the same changing flux, and no energy is lost.

The first gives the voltages: every turn of every coil has the same emf, so the voltage per turn is shared by all coils, however many there are. The second gives the currents: the power in equals the total power out.

With one secondary these combine into the familiar current ratio. With two, only the balance of power survives, and it is what you must use. The same two facts explain the instrument transformers that let small meters read power lines.`,
    `理想变压器的规律来自两个事实：铁芯上每一匝都穿过同样变化的磁通量；没有能量损失。

第一个事实给出电压：每个线圈的每一匝电动势都相同，所以无论有几个线圈，每匝电压都相同。第二个事实给出电流：输入功率等于输出总功率。

只有一个副线圈时，二者结合得到熟悉的电流比。有两个副线圈时，只有功率守恒仍然成立，必须用它。同样这两个事实也解释了让小电表测量输电线的互感器。`,
  ),
  knowledgePoints: [voltsPerTurn, primaryCurrent, instrumentTransformers],
};

// Saturated vapour and humidity

const truthCats = {
  yes: {
    name: t("True", "正确"),
    not: t(
      "Recall that saturated vapour is in dynamic balance with its liquid and its pressure depends only on the substance and the temperature.",
      "回忆：饱和汽与液体处于动态平衡，饱和汽压只与物质种类和温度有关。",
    ),
  },
  no: {
    name: t("False", "错误"),
    not: t(
      "Recall that saturated vapour is in dynamic balance with its liquid and its pressure depends only on the substance and the temperature.",
      "回忆：饱和汽与液体处于动态平衡，饱和汽压只与物质种类和温度有关。",
    ),
  },
} as const;

const vapourCases: readonly Case<keyof typeof truthCats>[] = [
  {
    q: t("True or false: the saturated vapour pressure of water rises as the temperature rises.", "判断：水的饱和汽压随温度升高而增大。"),
    k: "yes",
    reason: t(
      "Hotter liquid sends out more molecules each second, so balance is reached at a denser vapour: **true**.",
      "温度越高，单位时间逸出液面的分子越多，平衡时蒸汽密度越大：**正确**。",
    ),
  },
  {
    q: t(
      "True or false: at a fixed temperature, the saturated vapour pressure does not depend on the volume the vapour fills.",
      "判断：温度一定时，饱和汽压与饱和汽所占的体积无关。",
    ),
    k: "yes",
    reason: t(
      "A larger space just takes more evaporated molecules to fill to the same density: **true**.",
      "空间大，只是需要更多分子蒸发来达到同样的密度：**正确**。",
    ),
  },
  {
    q: t(
      "True or false: when the vapour above a liquid is saturated, molecules still leave the liquid, but just as many return each second.",
      "判断：液面上方的蒸汽饱和时，仍有分子离开液体，只是单位时间回到液体中的分子数与之相等。",
    ),
    k: "yes",
    reason: t("Saturation is a **dynamic** balance, not a stop: **true**.", "饱和是**动态**平衡，并不是停止：**正确**。"),
  },
  {
    q: t(
      "True or false: a liquid boils when its saturated vapour pressure equals the pressure above it.",
      "判断：液体的饱和汽压等于外界压强时，液体沸腾。",
    ),
    k: "yes",
    reason: t(
      "Then bubbles of vapour can form inside the liquid: **true**. That is why water boils below $100^{\\circ}\\mathrm{C}$ on a mountain.",
      "这时液体内部能形成蒸汽泡：**正确**。所以在高山上水不到 $100^{\\circ}\\mathrm{C}$ 就沸腾。",
    ),
  },
  {
    q: t(
      "True or false: compressing saturated vapour slowly at constant temperature makes some of it condense, while its pressure stays the same.",
      "判断：保持温度不变缓慢压缩饱和汽，一部分汽会凝结成液体，而汽的压强不变。",
    ),
    k: "yes",
    reason: t(
      "The density of saturated vapour is fixed by the temperature; the extra molecules condense: **true**.",
      "饱和汽的密度由温度决定，多出的分子凝结成液体：**正确**。",
    ),
  },
  {
    q: t(
      "True or false: at the same temperature, alcohol and water have different saturated vapour pressures.",
      "判断：在同一温度下，酒精和水的饱和汽压不同。",
    ),
    k: "yes",
    reason: t(
      "Saturated vapour pressure depends on the substance as well as the temperature: **true**.",
      "饱和汽压既与温度有关，也与物质种类有关：**正确**。",
    ),
  },
  {
    q: t(
      "True or false: compressing saturated vapour at constant temperature raises its pressure, as Boyle's law says.",
      "判断：保持温度不变压缩饱和汽，它的压强按玻意耳定律增大。",
    ),
    k: "no",
    reason: t(
      "Saturated vapour does not obey the gas laws: its pressure stays fixed while some of it condenses: **false**.",
      "饱和汽不遵守气体实验定律：压强不变，一部分汽凝结：**错误**。",
    ),
  },
  {
    q: t(
      "True or false: once the vapour above water is saturated, evaporation stops completely.",
      "判断：水面上方的蒸汽饱和后，蒸发就完全停止了。",
    ),
    k: "no",
    reason: t(
      "Molecules still leave; as many return. It is a dynamic balance: **false**.",
      "分子仍在离开，只是回来的一样多，是动态平衡：**错误**。",
    ),
  },
  {
    q: t(
      "True or false: the larger the closed space above a liquid, the larger the saturated vapour pressure in it.",
      "判断：液体上方密闭空间越大，其中的饱和汽压越大。",
    ),
    k: "no",
    reason: t(
      "At a fixed temperature the saturated vapour pressure does not depend on the volume: **false**.",
      "温度一定时，饱和汽压与体积无关：**错误**。",
    ),
  },
  {
    q: t(
      "True or false: water always boils at $100^{\\circ}\\mathrm{C}$, whatever the air pressure.",
      "判断：无论气压多大，水总是在 $100^{\\circ}\\mathrm{C}$ 沸腾。",
    ),
    k: "no",
    reason: t(
      "Water boils where its saturated vapour pressure reaches the pressure above it; at lower pressure that happens at a lower temperature: **false**.",
      "水在饱和汽压等于外界压强时沸腾，气压低时沸点就低：**错误**。",
    ),
  },
  {
    q: t("True or false: cooling unsaturated vapour can never make it saturated.", "判断：降低温度不可能使未饱和汽变成饱和汽。"),
    k: "no",
    reason: t(
      "Cooling lowers the saturated vapour pressure until it meets the actual vapour pressure: that is how dew forms: **false**.",
      "降温使饱和汽压减小，直到等于实际的汽压：露就是这样形成的：**错误**。",
    ),
  },
  {
    q: t(
      "True or false: heating saturated vapour in a closed container with no liquid left keeps it saturated.",
      "判断：密闭容器中已无液体时，加热饱和汽，它仍保持饱和。",
    ),
    k: "no",
    reason: t(
      "The saturated vapour pressure rises with temperature, but with no liquid to supply molecules the vapour's density stays the same: it becomes unsaturated: **false**.",
      "饱和汽压随温度升高而增大，但没有液体补充分子，汽的密度不变：变为未饱和汽：**错误**。",
    ),
  },
];

const saturatedVapour: KnowledgePointDef = {
  id: "saturated-vapour-pressure",
  title: t("Saturated vapour pressure", "饱和汽与饱和汽压"),
  explanation: t(
    `In a closed space above a liquid, molecules keep escaping from the liquid and others return. When as many return as leave each second, the vapour is **saturated**: a **dynamic balance**, not a stop. Its pressure is the **saturated vapour pressure** $p_s$:

- it depends only on the **substance** and the **temperature**, rising quickly as the temperature rises;
- it does **not** depend on the volume or on other gases present: compressing saturated vapour at constant temperature condenses some of it, and the pressure stays $p_s$;
- a liquid **boils** when $p_s$ reaches the pressure above it.

Vapour below $p_s$ is **unsaturated** and behaves roughly like an ideal gas.

> **Watch out.** Saturated vapour does **not** obey Boyle's law: squeeze it and it condenses instead of rising in pressure.`,
    `在液体上方的密闭空间里，分子不断从液体中逸出，也有分子回到液体中。当单位时间回到液体中的分子数等于逸出的分子数时，蒸汽就是**饱和汽**：这是**动态平衡**，不是停止。饱和汽的压强叫**饱和汽压** $p_s$：

- 它只与**物质种类**和**温度**有关，随温度升高而迅速增大；
- 它与体积无关，也与是否有其他气体无关：保持温度不变压缩饱和汽，一部分汽凝结，压强仍为 $p_s$；
- 当 $p_s$ 等于液面上方的压强时，液体**沸腾**。

压强低于 $p_s$ 的蒸汽是**未饱和汽**，近似遵守理想气体的规律。

> **注意。** 饱和汽**不**遵守玻意耳定律：压缩它，它会凝结，而不是压强增大。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      truthCats,
      vapourCases,
      t(
        "Saturated vapour pressure is set by the substance and the temperature alone: test each statement against that.",
        "饱和汽压只由物质种类和温度决定：用这一点检验每个说法。",
      ),
    ),
};

/** airs are a temperature in °C, water's saturated vapour pressure there in kPa, and either the vapour pressure in kPa (humidity asked) or the relative humidity in % (vapour pressure asked). */
const airs = [
  [20, 2.338, 1.4, "B"],
  [30, 4.243, 3, "B"],
  [25, 3.168, 1.6, "B"],
  [15, 1.705, 1.2, "B"],
  [20, 2.338, 60, "p"],
  [30, 4.243, 80, "p"],
  [10, 1.228, 0.9, "B"],
  [25, 3.168, 40, "p"],
  [30, 4.243, 2.1, "B"],
  [15, 1.705, 50, "p"],
  [20, 2.338, 2, "B"],
  [10, 1.228, 90, "p"],
] as const;

const relativeHumidity: KnowledgePointDef = {
  id: "relative-humidity",
  title: t("Relative humidity", "相对湿度"),
  explanation: t(
    `The water vapour in air has a pressure $p$, the **absolute humidity**, measured by the pressure of the vapour. How damp the air feels depends on how close $p$ is to the saturated vapour pressure $p_s$ at that temperature: the **relative humidity**

$$B = \\frac{p}{p_s} \\times 100\\%.$$

For water, $p_s$ is $1.228\\ \\mathrm{kPa}$ at $10^{\\circ}\\mathrm{C}$, $1.705\\ \\mathrm{kPa}$ at $15^{\\circ}\\mathrm{C}$, $2.338\\ \\mathrm{kPa}$ at $20^{\\circ}\\mathrm{C}$, $3.168\\ \\mathrm{kPa}$ at $25^{\\circ}\\mathrm{C}$ and $4.243\\ \\mathrm{kPa}$ at $30^{\\circ}\\mathrm{C}$. People are most comfortable at about $60\\%$ to $70\\%$.

> **Watch out.** Divide by the saturated vapour pressure **at the air's temperature**, not by atmospheric pressure.`,
    `空气中水蒸气的压强 $p$ 叫**绝对湿度**，用水蒸气的压强来表示。人感觉空气潮湿与否，取决于 $p$ 与同温度下水的饱和汽压 $p_s$ 的接近程度，即**相对湿度**

$$B = \\frac{p}{p_s} \\times 100\\%.$$

水的饱和汽压：$10^{\\circ}\\mathrm{C}$ 时为 $1.228\\ \\mathrm{kPa}$，$15^{\\circ}\\mathrm{C}$ 时为 $1.705\\ \\mathrm{kPa}$，$20^{\\circ}\\mathrm{C}$ 时为 $2.338\\ \\mathrm{kPa}$，$25^{\\circ}\\mathrm{C}$ 时为 $3.168\\ \\mathrm{kPa}$，$30^{\\circ}\\mathrm{C}$ 时为 $4.243\\ \\mathrm{kPa}$。人感到最舒适的相对湿度约为 $60\\%$ 到 $70\\%$。

> **注意。** 要除以**空气温度下**水的饱和汽压，而不是大气压。`,
  ),
  generate(rng) {
    const [T, psn, x, ask] = rng.cycle(airs);
    const ps = n(psn);
    const head = t(
      `At $${T}^{\\circ}\\mathrm{C}$ the saturated vapour pressure of water is $${show(ps)}\\ \\mathrm{kPa}$.`,
      `$${T}^{\\circ}\\mathrm{C}$ 时水的饱和汽压为 $${show(ps)}\\ \\mathrm{kPa}$。`,
    );
    if (ask === "B") {
      const p = n(x);
      const B = p.div(ps).mul(n(100));
      return quantityProblem({
        prompt: t(
          `${head.en} The water vapour in the air at this temperature has a pressure of $${show(p)}\\ \\mathrm{kPa}$. What is the relative humidity?`,
          `${head["zh-CN"]}此温度下空气中水蒸气的压强为 $${show(p)}\\ \\mathrm{kPa}$。相对湿度是多少？`,
        ),
        answer: B,
        unit: "%",
        sigFigs: 3,
        mistakes: [
          {
            value: ps.div(p).mul(n(100)),
            why: t("The vapour's own pressure goes on top: $B = \\frac{p}{p_s}$.", "实际汽压在分子上：$B = \\frac{p}{p_s}$。"),
          },
          {
            value: p.div(n(101)).mul(n(100)),
            why: t("Compare with the saturated vapour pressure, not atmospheric pressure.", "要与饱和汽压比较，不是与大气压比较。"),
          },
        ],
        solution: withCheck(
          t(
            `The relative humidity compares the vapour's pressure with the saturated vapour pressure at the same temperature.

$$B = \\frac{p}{p_s} \\times 100\\% = \\frac{${show(p)}}{${show(ps)}} \\times 100\\% ${approx(B, 3)} ${qty(B, "%", 3)}.$$`,
            `相对湿度是水蒸气的实际压强与同温度下饱和汽压之比。

$$B = \\frac{p}{p_s} \\times 100\\% = \\frac{${show(p)}}{${show(ps)}} \\times 100\\% ${approx(B, 3)} ${qty(B, "%", 3)}.$$`,
          ),
          t(
            `$${show(p)}\\ \\mathrm{kPa}$ is below $${show(ps)}\\ \\mathrm{kPa}$, so the humidity is under $100\\%$: the air is not saturated. ✓`,
            `$${show(p)}\\ \\mathrm{kPa}$ 小于 $${show(ps)}\\ \\mathrm{kPa}$，相对湿度小于 $100\\%$：空气未饱和。✓`,
          ),
        ),
      });
    }
    const B = n(x);
    const p = ps.mul(B).div(n(100));
    return quantityProblem({
      prompt: t(
        `${head.en} The relative humidity is $${x}\\%$. What is the pressure of the water vapour in the air?`,
        `${head["zh-CN"]}相对湿度为 $${x}\\%$。空气中水蒸气的压强是多少？`,
      ),
      answer: p,
      unit: "kPa",
      sigFigs: 3,
      mistakes: [
        {
          value: ps.div(B).mul(n(100)),
          why: t("Multiply the saturated vapour pressure by the humidity: $p = Bp_s$.", "用饱和汽压乘以相对湿度：$p = Bp_s$。"),
        },
        {
          value: ps,
          why: t("That is the saturated vapour pressure; the air holds only part of it.", "那是饱和汽压，空气中的汽压只是它的一部分。"),
        },
      ],
      solution: withCheck(
        t(
          `From $B = \\frac{p}{p_s}$, the vapour's pressure is the given fraction of the saturated vapour pressure.

$$p = Bp_s = ${show(B.div(n(100)))} \\times ${show(ps)} ${approx(p, 3)} ${qty(p, "kPa", 3)}.$$`,
          `由 $B = \\frac{p}{p_s}$，水蒸气的压强是饱和汽压的相应比例。

$$p = Bp_s = ${show(B.div(n(100)))} \\times ${show(ps)} ${approx(p, 3)} ${qty(p, "kPa", 3)}.$$`,
        ),
        t(
          `$\\frac{${show(p, 3)}}{${show(ps)}} ${approx(p.div(ps), 3)} ${show(p.div(ps), 3)} = ${x}\\%$. ✓`,
          `$\\frac{${show(p, 3)}}{${show(ps)}} ${approx(p.div(ps), 3)} ${show(p.div(ps), 3)} = ${x}\\%$。✓`,
        ),
      ),
    });
  },
};

/** saturation maps a temperature in °C to water's saturated vapour pressure in kPa. */
const saturation: Readonly<Record<number, string>> = { 5: "0.872", 10: "1.228", 15: "1.705", 20: "2.338", 25: "3.168", 30: "4.243" };

/** coolings are a temperature in °C and relative humidity in % by day, and the temperature in °C the air cools to at night. */
const coolings = [
  [30, 40, 20],
  [25, 50, 15],
  [20, 40, 10],
  [30, 30, 15],
  [25, 30, 10],
  [20, 50, 15],
  [30, 50, 25],
  [15, 60, 10],
  [25, 40, 20],
  [30, 35, 20],
  [20, 30, 5],
  [10, 60, 5],
] as const;

const coolingAir: KnowledgePointDef = {
  id: "humidity-when-the-air-cools",
  title: t("Humidity when the air cools", "气温降低时的相对湿度"),
  explanation: t(
    `When air cools without gaining or losing water vapour, the vapour's pressure $p$ stays about the same, but the saturated vapour pressure $p_s$ falls. So the **relative humidity rises**:

$$B_2 = \\frac{p}{p_{s2}} = B_1\\,\\frac{p_{s1}}{p_{s2}}.$$

If the air cools until $p_s$ falls to $p$, the vapour becomes saturated and starts to condense: that temperature is the **dew point**. Dew on grass at night and mist on a cold glass both form this way.

> **Watch out.** The amount of vapour has not changed; only the saturated vapour pressure has. Keep $p$ fixed and use $p_s$ at the **new** temperature.`,
    `空气降温而水蒸气的量不变时，水蒸气的压强 $p$ 基本不变，饱和汽压 $p_s$ 却减小了，所以**相对湿度增大**：

$$B_2 = \\frac{p}{p_{s2}} = B_1\\,\\frac{p_{s1}}{p_{s2}}.$$

如果降温到 $p_s$ 减小到等于 $p$，水蒸气就达到饱和并开始凝结，这个温度叫**露点**。夜里草上的露水、冷杯子外的水珠都是这样形成的。

> **注意。** 水蒸气的量没有变，变的只是饱和汽压。保持 $p$ 不变，用**新**温度下的 $p_s$。`,
  ),
  generate(rng) {
    const [T1, B1n, T2] = rng.cycle(coolings);
    const [ps1, ps2] = [n(saturation[T1] ?? "1"), n(saturation[T2] ?? "1")];
    const p = ps1.mul(n(B1n)).div(n(100));
    const B2 = p.div(ps2).mul(n(100));
    return quantityProblem({
      prompt: t(
        `By day the air is at $${T1}^{\\circ}\\mathrm{C}$ with a relative humidity of $${B1n}\\%$. At night it cools to $${T2}^{\\circ}\\mathrm{C}$ with no change in the water vapour it holds. What is the relative humidity then? The saturated vapour pressure of water is $${show(ps1)}\\ \\mathrm{kPa}$ at $${T1}^{\\circ}\\mathrm{C}$ and $${show(ps2)}\\ \\mathrm{kPa}$ at $${T2}^{\\circ}\\mathrm{C}$.`,
        `白天气温 $${T1}^{\\circ}\\mathrm{C}$，相对湿度 $${B1n}\\%$。夜间气温降到 $${T2}^{\\circ}\\mathrm{C}$，空气中水蒸气的量不变。这时相对湿度是多少？水的饱和汽压：$${T1}^{\\circ}\\mathrm{C}$ 时为 $${show(ps1)}\\ \\mathrm{kPa}$，$${T2}^{\\circ}\\mathrm{C}$ 时为 $${show(ps2)}\\ \\mathrm{kPa}$。`,
      ),
      answer: B2,
      unit: "%",
      sigFigs: 3,
      mistakes: [
        {
          value: n(B1n),
          why: t(
            "The vapour is the same, but the saturated vapour pressure is lower at night: the humidity rises.",
            "水蒸气不变，但夜间饱和汽压较低：相对湿度增大。",
          ),
        },
        {
          value: n(B1n).mul(ps2).div(ps1),
          why: t(
            "Cooling lowers $p_s$, so the humidity goes up, not down: divide by the new $p_s$.",
            "降温使 $p_s$ 减小，相对湿度增大而不是减小：要除以新的 $p_s$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The vapour's pressure by day: $p = B_1p_{s1} = ${show(n(B1n).div(n(100)))} \\times ${show(ps1)} ${approx(p, 4)} ${show(p, 4)}\\ \\mathrm{kPa}$, unchanged at night.

$$B_2 = \\frac{p}{p_{s2}} = \\frac{${show(p, 4)}}{${show(ps2)}} \\times 100\\% ${approx(B2, 3)} ${qty(B2, "%", 3)}.$$`,
          `白天水蒸气的压强 $p = B_1p_{s1} = ${show(n(B1n).div(n(100)))} \\times ${show(ps1)} ${approx(p, 4)} ${show(p, 4)}\\ \\mathrm{kPa}$，夜间不变。

$$B_2 = \\frac{p}{p_{s2}} = \\frac{${show(p, 4)}}{${show(ps2)}} \\times 100\\% ${approx(B2, 3)} ${qty(B2, "%", 3)}.$$`,
        ),
        t(
          `The humidity rose from $${B1n}\\%$ but stays under $100\\%$, so the air has not yet reached its dew point. ✓`,
          `相对湿度从 $${B1n}\\%$ 增大，但仍小于 $100\\%$，空气还没有降到露点。✓`,
        ),
      ),
    });
  },
};

/** saturatedVapourAndHumidity teaches saturated vapour and its pressure, relative humidity, and how the humidity rises as the air cools. */
export const saturatedVapourAndHumidity: TopicDef = {
  id: "saturated-vapour-and-humidity",
  title: t("Saturated Vapour and Humidity", "饱和汽与湿度"),
  summary: t(
    "Tell what the saturated vapour pressure depends on, find the relative humidity of air, and find how it rises as the air cools towards its dew point.",
    "判断饱和汽压与哪些因素有关，求空气的相对湿度，求空气降温时相对湿度的变化与露点。",
  ),
  strand: "thermal",
  prerequisites: ["solids-and-liquids"],
  encompasses: [],
  intro: t(
    `Water left in a closed jar evaporates only until the air above it holds a certain amount of vapour; after that, molecules return as fast as they leave. That vapour is saturated, and its pressure depends only on the temperature.

Open air is rarely saturated. How damp it feels is measured by the relative humidity: how close the vapour present comes to the saturated amount at that temperature.

Because the saturated vapour pressure falls steeply as the air cools, the same vapour that was comfortable by day can saturate the air at night, and settle as dew.`,
    `把水放在密闭的瓶中，它只蒸发到上方空气中有一定量的水蒸气为止；此后分子回来的和离开的一样快。这样的蒸汽是饱和汽，它的压强只与温度有关。

开放的空气很少饱和。空气的潮湿程度用相对湿度表示：空气中的水蒸气与该温度下饱和时的量相差多少。

由于饱和汽压随温度降低而迅速减小，白天感觉舒适的同样多的水蒸气，到夜里可能使空气饱和，凝结成露。`,
  ),
  knowledgePoints: [saturatedVapour, relativeHumidity, coolingAir],
};

// The hydrogen spectrum

const spectrumCats = {
  continuous: {
    name: t("Continuous spectrum", "连续谱"),
    not: t(
      "A continuous spectrum comes from hot solids, liquids and dense gases: every colour, no gaps.",
      "连续谱来自炽热的固体、液体和高压气体：各种颜色连成一片，没有间断。",
    ),
  },
  line: {
    name: t("Line (emission) spectrum", "线状谱（发射光谱）"),
    not: t(
      "A line spectrum comes from a hot, thin gas: bright lines at wavelengths set by its atoms.",
      "线状谱来自炽热的稀薄气体：在由原子决定的波长处有亮线。",
    ),
  },
  absorption: {
    name: t("Absorption spectrum", "吸收光谱"),
    not: t(
      "An absorption spectrum is white light that has passed through a cooler gas: dark lines on a continuous background.",
      "吸收光谱是白光通过较冷的气体后形成的：连续背景上有暗线。",
    ),
  },
} as const;

const spectrumCases: readonly Case<keyof typeof spectrumCats>[] = [
  {
    q: t("What kind of spectrum does the glowing tungsten filament of a light bulb give?", "白炽灯发光的钨丝产生哪种光谱？"),
    k: "continuous",
    reason: t("A hot solid gives every wavelength: a **continuous spectrum**.", "炽热的固体发出各种波长的光：**连续谱**。"),
  },
  {
    q: t("What kind of spectrum does molten steel pouring from a furnace give?", "从炉中倒出的熔化钢水产生哪种光谱？"),
    k: "continuous",
    reason: t("A hot liquid gives every wavelength: a **continuous spectrum**.", "炽热的液体发出各种波长的光：**连续谱**。"),
  },
  {
    q: t("What kind of spectrum does a red-hot iron bar give?", "烧红的铁棒产生哪种光谱？"),
    k: "continuous",
    reason: t(
      "A hot solid: a **continuous spectrum**, brighter at the red end while it is only red-hot.",
      "炽热的固体：**连续谱**，烧红时红光一端较亮。",
    ),
  },
  {
    q: t("What kind of spectrum does a gas at very high pressure give when it is white-hot?", "高压下炽热的气体产生哪种光谱？"),
    k: "continuous",
    reason: t(
      "Atoms packed closely disturb one another, and the lines smear into a **continuous spectrum**.",
      "原子挤得很近，相互干扰，谱线展宽连成**连续谱**。",
    ),
  },
  {
    q: t("What kind of spectrum does the glowing gas in a neon sign give?", "霓虹灯中发光的气体产生哪种光谱？"),
    k: "line",
    reason: t(
      "A thin glowing gas gives bright lines characteristic of neon: a **line spectrum**.",
      "发光的稀薄气体发出氖特有的亮线：**线状谱**。",
    ),
  },
  {
    q: t("What kind of spectrum does a hydrogen discharge tube give?", "氢气放电管产生哪种光谱？"),
    k: "line",
    reason: t(
      "Thin hot hydrogen gives its four visible Balmer lines and others: a **line spectrum**.",
      "稀薄的炽热氢气发出巴耳末系四条可见谱线等：**线状谱**。",
    ),
  },
  {
    q: t("What kind of spectrum does table salt sprinkled into a flame give?", "把食盐撒在火焰上产生哪种光谱？"),
    k: "line",
    reason: t(
      "The sodium vapour in the flame gives its bright yellow lines: a **line spectrum**.",
      "火焰中的钠蒸气发出明亮的黄色谱线：**线状谱**。",
    ),
  },
  {
    q: t("What kind of spectrum does a low-pressure sodium street lamp give?", "低压钠灯（路灯）产生哪种光谱？"),
    k: "line",
    reason: t(
      "Thin glowing sodium vapour gives almost only its yellow lines: a **line spectrum**.",
      "稀薄的发光钠蒸气几乎只发出黄色谱线：**线状谱**。",
    ),
  },
  {
    q: t("What kind of spectrum does sunlight give, with its many dark lines?", "带有许多暗线的太阳光谱是哪种光谱？"),
    k: "absorption",
    reason: t(
      "The cooler gases of the Sun's atmosphere absorb certain wavelengths of the light from below: an **absorption spectrum**.",
      "太阳大气中较冷的气体吸收了来自下方的光中某些波长：**吸收光谱**。",
    ),
  },
  {
    q: t(
      "White light from a lamp passes through cool sodium vapour. What kind of spectrum is seen?",
      "灯发出的白光通过较冷的钠蒸气后，看到哪种光谱？",
    ),
    k: "absorption",
    reason: t(
      "The sodium absorbs exactly the yellow wavelengths it would emit: dark lines, an **absorption spectrum**.",
      "钠蒸气恰好吸收它自己会发出的黄光波长：出现暗线，**吸收光谱**。",
    ),
  },
  {
    q: t(
      "White light passes through a tube of cool hydrogen gas. What kind of spectrum is seen?",
      "白光通过装有较冷氢气的管子后，看到哪种光谱？",
    ),
    k: "absorption",
    reason: t(
      "Hydrogen absorbs its own line wavelengths: dark lines on a continuous background, an **absorption spectrum**.",
      "氢吸收它自己谱线的波长：连续背景上出现暗线，**吸收光谱**。",
    ),
  },
  {
    q: t(
      "Light from a star passes through a cool cloud of gas on its way to us. What kind of spectrum is seen?",
      "恒星发出的光在传到地球的途中穿过一团较冷的气体云，看到哪种光谱？",
    ),
    k: "absorption",
    reason: t(
      "The cool cloud removes the wavelengths its atoms absorb: an **absorption spectrum**, which tells what the cloud is made of.",
      "较冷的气体云吸收了其原子对应的波长：**吸收光谱**，由此可知气体云的成分。",
    ),
  },
];

const kindsOfSpectra: KnowledgePointDef = {
  id: "kinds-of-spectra",
  title: t("Kinds of spectra", "光谱的种类"),
  explanation: t(
    `A spectroscope spreads light into its wavelengths. There are three kinds of spectrum:

- **continuous**: every wavelength, no gaps; from hot **solids, liquids and dense gases**;
- **line** (emission): a few bright lines; from a hot **thin gas** or vapour;
- **absorption**: dark lines on a continuous background; from white light that has passed through a **cooler gas**.

Each element's lines sit at the same wavelengths, whether bright in emission or dark in absorption: they are its **fingerprint**, and **spectral analysis** uses them to find which elements are present, even in stars.

> **Watch out.** A hot gas gives a line spectrum only when it is **thin**: at high pressure the lines blur into a continuous spectrum.`,
    `分光镜把光按波长展开。光谱有三种：

- **连续谱**：各种波长连成一片，没有间断；来自炽热的**固体、液体和高压气体**；
- **线状谱**（发射光谱）：几条分立的亮线；来自炽热的**稀薄气体**或蒸气；
- **吸收光谱**：连续背景上的暗线；白光通过**较冷的气体**后形成。

每种元素的谱线位置都是确定的，在发射光谱中是亮线，在吸收光谱中是暗线，位置相同：这是元素的**特征谱线**。**光谱分析**利用它确定物质中含有哪些元素，甚至可以分析恒星。

> **注意。** 炽热的气体只有在**稀薄**时才产生线状谱；高压下谱线会连成连续谱。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      spectrumCats,
      spectrumCases,
      t(
        "Ask what emits the light and what it passes through: hot dense matter, thin hot gas, or white light through cool gas.",
        "看光由什么发出、又穿过了什么：炽热的稠密物质、炽热的稀薄气体，还是白光穿过冷气体。",
      ),
    ),
};

const Ryd = n(11000000);
/** hcEv is Planck's constant times the speed of light, in eV·nm, from h = 6.63 × 10⁻³⁴ J·s, c = 3.0 × 10⁸ m/s and e = 1.6 × 10⁻¹⁹ C. */
const hcEv = n("1243.125");

/** balmerLines are the upper level n of a Balmer line and what is asked: its wavelength, frequency or photon energy. */
const balmerLines = [
  [3, "lambda"],
  [4, "nu"],
  [5, "E"],
  [6, "lambda"],
  [3, "nu"],
  [4, "E"],
  [5, "lambda"],
  [6, "nu"],
  [3, "E"],
  [4, "lambda"],
  [5, "nu"],
  [6, "E"],
] as const;

const balmerFormula: KnowledgePointDef = {
  id: "the-balmer-formula",
  title: t("The Balmer formula", "巴耳末公式"),
  explanation: t(
    `Hydrogen's four visible lines fit a simple formula found by Balmer in 1885:

$$\\frac{1}{\\lambda} = R\\left(\\frac{1}{2^{2}} - \\frac{1}{n^{2}}\\right), \\qquad n = 3, 4, 5, \\dots$$

with the **Rydberg constant** $R = 1.10 \\times 10^{7}\\ \\mathrm{m^{-1}}$. $n = 3$ gives the red line at $656\\ \\mathrm{nm}$, $n = 4$ the blue-green at $486\\ \\mathrm{nm}$, then $434\\ \\mathrm{nm}$ and $410\\ \\mathrm{nm}$ in the violet.

From the wavelength follow the frequency $\\nu = \\frac{c}{\\lambda}$ and the photon energy $E = h\\nu = \\frac{hc}{\\lambda}$. Bohr later explained the formula: each line is a jump from level $n$ down to level $2$.

> **Watch out.** The formula gives $\\frac{1}{\\lambda}$: take the reciprocal at the end, and convert metres to nanometres.`,
    `氢原子的四条可见谱线符合巴耳末在 1885 年发现的简单公式：

$$\\frac{1}{\\lambda} = R\\left(\\frac{1}{2^{2}} - \\frac{1}{n^{2}}\\right), \\qquad n = 3, 4, 5, \\dots$$

其中**里德伯常量** $R = 1.10 \\times 10^{7}\\ \\mathrm{m^{-1}}$。$n = 3$ 对应 $656\\ \\mathrm{nm}$ 的红线，$n = 4$ 对应 $486\\ \\mathrm{nm}$ 的蓝绿线，然后是紫光区的 $434\\ \\mathrm{nm}$ 和 $410\\ \\mathrm{nm}$。

由波长可得频率 $\\nu = \\frac{c}{\\lambda}$ 和光子能量 $E = h\\nu = \\frac{hc}{\\lambda}$。后来玻尔解释了这个公式：每条谱线都是从能级 $n$ 跃迁到能级 $2$ 产生的。

> **注意。** 公式给出的是 $\\frac{1}{\\lambda}$：最后要取倒数，并把米换算成纳米。`,
  ),
  generate(rng) {
    const [nn, ask] = rng.cycle(balmerLines);
    const x = n(1)
      .div(n(4))
      .sub(n(1).div(n(nn * nn)));
    const inv = Ryd.mul(x);
    const lam = n(1000000000).div(inv);
    const nu = n(300000000).mul(inv);
    const E = hcEv.div(lam);
    const given = t(
      `Use $R = 1.10 \\times 10^{7}\\ \\mathrm{m^{-1}}$${ask === "lambda" ? "" : ask === "nu" ? ", $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$" : ", $h = 6.63 \\times 10^{-34}\\ \\mathrm{J\\cdot s}$, $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$, $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$"}.`,
      `取 $R = 1.10 \\times 10^{7}\\ \\mathrm{m^{-1}}$${ask === "lambda" ? "" : ask === "nu" ? "，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$" : "，$h = 6.63 \\times 10^{-34}\\ \\mathrm{J\\cdot s}$，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$，$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$"}。`,
    );
    const what =
      ask === "lambda"
        ? t("its wavelength", "它的波长")
        : ask === "nu"
          ? t("its frequency", "它的频率")
          : t("the energy of its photons, in electronvolts", "它的光子能量（以电子伏特为单位）");
    const step1 = t(
      `$\\frac{1}{\\lambda} = R\\left(\\frac{1}{4} - \\frac{1}{${nn * nn}}\\right) = 1.10 \\times 10^{7} \\times ${show(x, 4)} ${approx(inv, 4)} ${show(inv, 4)}\\ \\mathrm{m^{-1}}$, so $\\lambda ${approx(lam, 3)} ${show(lam, 3)}\\ \\mathrm{nm}$.`,
      `$\\frac{1}{\\lambda} = R\\left(\\frac{1}{4} - \\frac{1}{${nn * nn}}\\right) = 1.10 \\times 10^{7} \\times ${show(x, 4)} ${approx(inv, 4)} ${show(inv, 4)}\\ \\mathrm{m^{-1}}$，所以 $\\lambda ${approx(lam, 3)} ${show(lam, 3)}\\ \\mathrm{nm}$。`,
    );
    const answer = ask === "lambda" ? lam : ask === "nu" ? nu : E;
    const unit = ask === "lambda" ? "nm" : ask === "nu" ? "Hz" : "eV";
    const step2 =
      ask === "lambda"
        ? t("", "")
        : ask === "nu"
          ? t(
              `$$\\nu = \\frac{c}{\\lambda} = c \\cdot \\frac{1}{\\lambda} = 3.0 \\times 10^{8} \\times ${show(inv, 4)} ${approx(nu, 3)} ${qty(nu, "Hz", 3)}.$$`,
              `$$\\nu = \\frac{c}{\\lambda} = c \\cdot \\frac{1}{\\lambda} = 3.0 \\times 10^{8} \\times ${show(inv, 4)} ${approx(nu, 3)} ${qty(nu, "Hz", 3)}.$$`,
            )
          : t(
              `$$E = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${show(lam, 4)} \\times 10^{-9} \\times 1.6 \\times 10^{-19}}\\ \\mathrm{eV} ${approx(E, 3)} ${qty(E, "eV", 3)}.$$`,
              `$$E = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${show(lam, 4)} \\times 10^{-9} \\times 1.6 \\times 10^{-19}}\\ \\mathrm{eV} ${approx(E, 3)} ${qty(E, "eV", 3)}.$$`,
            );
    const bohr = n("13.6").mul(x);
    return quantityProblem({
      prompt: t(
        `A line of hydrogen's Balmer series has $n = ${nn}$ in the Balmer formula. What is ${what.en}? ${given.en}`,
        `氢原子巴耳末系中的一条谱线，在巴耳末公式中 $n = ${nn}$。${what["zh-CN"]}是多少？${given["zh-CN"]}`,
      ),
      answer,
      unit,
      sigFigs: 3,
      mistakes:
        ask === "lambda"
          ? [
              {
                value: n(1000000000).div(
                  Ryd.mul(
                    n(1)
                      .div(n(4))
                      .add(n(1).div(n(nn * nn))),
                  ),
                ),
                why: t(
                  "Subtract, don't add: $\\frac{1}{2^{2}} - \\frac{1}{n^{2}}$.",
                  "是相减，不是相加：$\\frac{1}{2^{2}} - \\frac{1}{n^{2}}$。",
                ),
              },
              {
                value: n(1000000000).div(Ryd.mul(n(1).div(n(4)))),
                why: t("That is the series limit, $n \\to \\infty$.", "那是线系极限，$n \\to \\infty$。"),
              },
            ]
          : ask === "nu"
            ? [
                {
                  value: n(300000000).div(inv).mul(n(1000000000)),
                  why: t(
                    "$\\nu = \\frac{c}{\\lambda}$: multiply $c$ by $\\frac{1}{\\lambda}$.",
                    "$\\nu = \\frac{c}{\\lambda}$：用 $c$ 乘以 $\\frac{1}{\\lambda}$。",
                  ),
                },
                {
                  value: n(300000000).mul(Ryd).div(n(4)),
                  why: t(
                    "That is the frequency of the series limit; subtract $\\frac{1}{n^{2}}$.",
                    "那是线系极限的频率，还要减去 $\\frac{1}{n^{2}}$。",
                  ),
                },
              ]
            : [
                {
                  value: n("13.6").div(n(nn * nn)),
                  why: t(
                    "That is the binding energy of level $n$; the photon carries the difference between levels $n$ and $2$.",
                    "那是能级 $n$ 上电子的电离能；光子能量是能级 $n$ 与 $2$ 之差。",
                  ),
                },
                {
                  value: n("13.6").mul(n(1).sub(n(1).div(n(nn * nn)))),
                  why: t("Balmer lines end on level $2$, not level $1$.", "巴耳末系跃迁到能级 $2$，不是能级 $1$。"),
                },
              ],
      solution: withCheck(
        ask === "lambda" ? step1 : t(`${step1.en}\n\n${step2.en}`, `${step1["zh-CN"]}\n\n${step2["zh-CN"]}`),
        ask === "E"
          ? t(
              `Bohr's levels give $E_${nn} - E_2 = 13.6\\left(\\frac{1}{4} - \\frac{1}{${nn * nn}}\\right) ${approx(bohr, 3)} ${show(bohr, 3)}\\ \\mathrm{eV}$, in agreement. ✓`,
              `由玻尔能级，$E_${nn} - E_2 = 13.6\\left(\\frac{1}{4} - \\frac{1}{${nn * nn}}\\right) ${approx(bohr, 3)} ${show(bohr, 3)}\\ \\mathrm{eV}$，两者一致。✓`,
            )
          : t(
              `${ask === "lambda" ? `$${show(lam, 3)}\\ \\mathrm{nm}$` : `$\\lambda = \\frac{c}{\\nu} ${approx(lam, 3)} ${show(lam, 3)}\\ \\mathrm{nm}$`} lies between the series limit, $364\\ \\mathrm{nm}$, and the first line, $656\\ \\mathrm{nm}$, as every Balmer line must. ✓`,
              `${ask === "lambda" ? `$${show(lam, 3)}\\ \\mathrm{nm}$` : `$\\lambda = \\frac{c}{\\nu} ${approx(lam, 3)} ${show(lam, 3)}\\ \\mathrm{nm}$`} 在线系极限 $364\\ \\mathrm{nm}$ 与第一条谱线 $656\\ \\mathrm{nm}$ 之间，巴耳末系的谱线都应如此。✓`,
            ),
      ),
    });
  },
};

/** otherLines are a series' lower level m and the upper level n of a line, 0 for the series limit. */
const otherLines = [
  [1, 2],
  [3, 4],
  [1, 0],
  [3, 5],
  [1, 3],
  [3, 0],
  [4, 5],
  [1, 4],
  [2, 0],
  [3, 6],
  [4, 6],
  [4, 0],
] as const;

const seriesNames: Readonly<Record<number, [string, string]>> = {
  1: ["Lyman", "莱曼系"],
  2: ["Balmer", "巴耳末系"],
  3: ["Paschen", "帕邢系"],
  4: ["Brackett", "布喇开系"],
};

const otherSeries: KnowledgePointDef = {
  id: "lines-of-other-series",
  title: t("Lines of the other series", "其他线系的谱线"),
  explanation: t(
    `Balmer's formula is one of a family. Replacing $2^{2}$ by $m^{2}$ gives a series for each $m$:

$$\\frac{1}{\\lambda} = R\\left(\\frac{1}{m^{2}} - \\frac{1}{n^{2}}\\right), \\qquad n = m + 1, m + 2, \\dots$$

- $m = 1$, the **Lyman** series, in the ultraviolet;
- $m = 2$, the **Balmer** series, partly visible;
- $m = 3$, the **Paschen** series, and $m = 4$, the **Brackett** series, in the infrared.

The longest wavelength of a series is its first line, $n = m + 1$; the shortest is its **limit**, $n \\to \\infty$, where $\\frac{1}{\\lambda} = \\frac{R}{m^{2}}$.

> **Watch out.** The larger $n$, the **shorter** the wavelength: the lines crowd together towards the series limit.`,
    `巴耳末公式只是一族公式中的一个。把 $2^{2}$ 换成 $m^{2}$，每个 $m$ 对应一个线系：

$$\\frac{1}{\\lambda} = R\\left(\\frac{1}{m^{2}} - \\frac{1}{n^{2}}\\right), \\qquad n = m + 1, m + 2, \\dots$$

- $m = 1$：**莱曼系**，在紫外区；
- $m = 2$：**巴耳末系**，部分在可见光区；
- $m = 3$：**帕邢系**；$m = 4$：**布喇开系**，都在红外区。

线系中波长最长的是第一条谱线 $n = m + 1$；最短的是**线系极限** $n \\to \\infty$，此时 $\\frac{1}{\\lambda} = \\frac{R}{m^{2}}$。

> **注意。** $n$ 越大，波长越**短**：谱线向线系极限越来越密。`,
  ),
  generate(rng) {
    const [m, nn] = rng.cycle(otherLines);
    const limit = nn === 0;
    const x = limit
      ? n(1).div(n(m * m))
      : n(1)
          .div(n(m * m))
          .sub(n(1).div(n(nn * nn)));
    const lam = n(1000000000).div(Ryd.mul(x));
    const [sEn, sZh] = seriesNames[m] ?? ["", ""];
    const which = limit
      ? t(`the shortest wavelength of the ${sEn} series (its limit)`, `${sZh}的最短波长（线系极限）`)
      : t(`the wavelength of the ${sEn} line with $n = ${nn}$`, `${sZh}中 $n = ${nn}$ 的谱线波长`);
    const region =
      lam.toNumber() < 380 ? t("ultraviolet", "紫外区") : lam.toNumber() > 760 ? t("infrared", "红外区") : t("visible", "可见光区");
    return quantityProblem({
      prompt: t(
        `The ${sEn} series of hydrogen has $m = ${m}$ in $\\frac{1}{\\lambda} = R\\left(\\frac{1}{m^{2}} - \\frac{1}{n^{2}}\\right)$. What is ${which.en}? Use $R = 1.10 \\times 10^{7}\\ \\mathrm{m^{-1}}$.`,
        `氢原子的${sZh}在 $\\frac{1}{\\lambda} = R\\left(\\frac{1}{m^{2}} - \\frac{1}{n^{2}}\\right)$ 中 $m = ${m}$。${which["zh-CN"]}是多少？取 $R = 1.10 \\times 10^{7}\\ \\mathrm{m^{-1}}$。`,
      ),
      answer: lam,
      unit: "nm",
      sigFigs: 3,
      mistakes: [
        ...(limit
          ? [
              {
                value: n(1000000000).div(
                  Ryd.mul(
                    n(1)
                      .div(n(m * m))
                      .sub(n(1).div(n((m + 1) * (m + 1)))),
                  ),
                ),
                why: t(
                  "That is the series' first line, its longest wavelength; the limit has $n \\to \\infty$.",
                  "那是线系的第一条谱线，波长最长；线系极限是 $n \\to \\infty$。",
                ),
              },
            ]
          : [
              {
                value: n(1000000000).div(Ryd.mul(n(1).div(n(m * m)))),
                why: t("That is the series limit; subtract $\\frac{1}{n^{2}}$.", "那是线系极限，还要减去 $\\frac{1}{n^{2}}$。"),
              },
            ]),
        ...(limit || nn > 2
          ? [
              {
                value: n(1000000000).div(
                  Ryd.mul(
                    n(1)
                      .div(n(4))
                      .sub(limit ? n(0) : n(1).div(n(nn * nn))),
                  ),
                ),
                why: t("Use the series' own $m$, not Balmer's $2$.", "要用该线系自己的 $m$，不能用巴耳末系的 $2$。"),
              },
            ]
          : []),
      ].filter((k) => k.value.cmp(lam) !== 0),
      solution: withCheck(
        t(
          `${limit ? `At the limit $\\frac{1}{n^{2}} \\to 0$: $\\frac{1}{\\lambda} = \\frac{R}{${m * m}}$` : `$\\frac{1}{\\lambda} = R\\left(\\frac{1}{${m * m}} - \\frac{1}{${nn * nn}}\\right) = 1.10 \\times 10^{7} \\times ${show(x, 4)}`} ${approx(Ryd.mul(x), 4)} ${show(Ryd.mul(x), 4)}\\ \\mathrm{m^{-1}}$.

$$\\lambda = \\frac{1}{${show(Ryd.mul(x), 4)}}\\ \\mathrm{m} ${approx(lam, 3)} ${qty(lam, "nm", 3)}.$$`,
          `${limit ? `线系极限处 $\\frac{1}{n^{2}} \\to 0$：$\\frac{1}{\\lambda} = \\frac{R}{${m * m}}$` : `$\\frac{1}{\\lambda} = R\\left(\\frac{1}{${m * m}} - \\frac{1}{${nn * nn}}\\right) = 1.10 \\times 10^{7} \\times ${show(x, 4)}`} ${approx(Ryd.mul(x), 4)} ${show(Ryd.mul(x), 4)}\\ \\mathrm{m^{-1}}$。

$$\\lambda = \\frac{1}{${show(Ryd.mul(x), 4)}}\\ \\mathrm{m} ${approx(lam, 3)} ${qty(lam, "nm", 3)}.$$`,
        ),
        t(
          `$${show(lam, 3)}\\ \\mathrm{nm}$ is in the ${region.en}, where the ${sEn} series lies. ✓`,
          `$${show(lam, 3)}\\ \\mathrm{nm}$ 在${region["zh-CN"]}，与${sZh}所在的区域相符。✓`,
        ),
      ),
    });
  },
};

/** hydrogenSpectrum teaches the kinds of spectra, Balmer's formula for hydrogen's visible lines, and the other series of hydrogen. */
export const hydrogenSpectrum: TopicDef = {
  id: "hydrogen-spectrum-and-the-balmer-series",
  title: t("The Hydrogen Spectrum and the Balmer Series", "氢原子光谱与巴耳末系"),
  summary: t(
    "Tell continuous, line and absorption spectra apart, find the wavelength, frequency and photon energy of a Balmer line, and find lines and limits of hydrogen's other series.",
    "区分连续谱、线状谱和吸收光谱，求巴耳末系谱线的波长、频率和光子能量，求氢原子其他线系的谱线和线系极限。",
  ),
  strand: "modern",
  prerequisites: ["bohr-model"],
  encompasses: [],
  intro: t(
    `Pass the light of glowing hydrogen through a prism and you do not see a rainbow, only four thin coloured lines. Every element has its own pattern of lines, which is why spectra can tell what the Sun and distant stars are made of.

Hydrogen's lines are the simplest of all. In 1885 Balmer, a schoolteacher, noticed that their wavelengths fit a formula with whole numbers in it, and soon other series were found in the ultraviolet and infrared that fit the same pattern.

Bohr's model explained the whole numbers: each line is a jump between two energy levels.`,
    `让发光的氢气的光通过三棱镜，看到的不是彩虹，而是四条细细的彩色亮线。每种元素都有自己的一组谱线，所以光谱能告诉我们太阳和遥远的恒星是由什么组成的。

氢的谱线是所有元素中最简单的。1885 年，中学教师巴耳末发现它们的波长符合一个含有整数的公式；不久又在紫外区和红外区发现了符合同样规律的其他线系。

玻尔模型解释了这些整数：每条谱线都对应两个能级之间的跃迁。`,
  ),
  knowledgePoints: [kindsOfSpectra, balmerFormula, otherSeries],
};

// Excitation and ionization

/** levelEv maps a level of hydrogen to its energy's size in eV, as the textbook rounds them. */
const levelEv: Readonly<Record<number, string>> = { 1: "13.6", 2: "3.4", 3: "1.51", 4: "0.85", 5: "0.54" };
const eLevel = (k: number): Q => n(levelEv[k] ?? "0").neg();

/** levelsFigure draws hydrogen's levels up to n = 5 with one accented jump. */
const levelsFigure = (from: number, to: number | "∞"): Figure =>
  fig(
    energyLevels(hydrogenLevels(5), [{ from, to, accent: true }]),
    `The energy levels of hydrogen from n = 1 (−13.6 eV) to n = 5 (−0.54 eV) and n = ∞ (0), with an arrow up from n = ${from} to n = ${to}.`,
    `氢原子能级图：n = 1（−13.6 eV）到 n = 5（−0.54 eV）以及 n = ∞（0），箭头从 n = ${from} 向上指到 n = ${to}。`,
  );

const exciteCats = {
  yes: {
    name: t("Yes", "能"),
    not: t(
      "A photon must match a jump exactly, or have enough to ionize; an electron need only have at least the jump's energy.",
      "光子能量必须恰好等于能级差，或足以使原子电离；电子只要动能不小于能级差即可。",
    ),
  },
  no: {
    name: t("No", "不能"),
    not: t(
      "A photon must match a jump exactly, or have enough to ionize; an electron need only have at least the jump's energy.",
      "光子能量必须恰好等于能级差，或足以使原子电离；电子只要动能不小于能级差即可。",
    ),
  },
} as const;

const exciteCases: readonly Case<keyof typeof exciteCats>[] = [
  {
    q: t(
      "Can a photon of $10.2\\ \\mathrm{eV}$ raise a ground-state hydrogen atom to a higher state?",
      "能量为 $10.2\\ \\mathrm{eV}$ 的光子能否使基态氢原子跃迁到较高的状态？",
    ),
    k: "yes",
    reason: t(
      "$E_2 - E_1 = -3.4 - (-13.6) = 10.2\\ \\mathrm{eV}$ exactly: it is absorbed, to $n = 2$. **Yes.**",
      "$E_2 - E_1 = -3.4 - (-13.6) = 10.2\\ \\mathrm{eV}$，恰好相等：被吸收，跃迁到 $n = 2$。**能。**",
    ),
  },
  {
    q: t(
      "Can a photon of $12.09\\ \\mathrm{eV}$ raise a ground-state hydrogen atom to a higher state?",
      "能量为 $12.09\\ \\mathrm{eV}$ 的光子能否使基态氢原子跃迁到较高的状态？",
    ),
    k: "yes",
    reason: t(
      "$E_3 - E_1 = -1.51 - (-13.6) = 12.09\\ \\mathrm{eV}$ exactly: to $n = 3$. **Yes.**",
      "$E_3 - E_1 = -1.51 - (-13.6) = 12.09\\ \\mathrm{eV}$，恰好相等：跃迁到 $n = 3$。**能。**",
    ),
  },
  {
    q: t(
      "Can a photon of $12.75\\ \\mathrm{eV}$ raise a ground-state hydrogen atom to a higher state?",
      "能量为 $12.75\\ \\mathrm{eV}$ 的光子能否使基态氢原子跃迁到较高的状态？",
    ),
    k: "yes",
    reason: t(
      "$E_4 - E_1 = -0.85 - (-13.6) = 12.75\\ \\mathrm{eV}$ exactly: to $n = 4$. **Yes.**",
      "$E_4 - E_1 = -0.85 - (-13.6) = 12.75\\ \\mathrm{eV}$，恰好相等：跃迁到 $n = 4$。**能。**",
    ),
  },
  {
    q: t(
      "Can a photon of $14\\ \\mathrm{eV}$ raise a ground-state hydrogen atom to a higher state?",
      "能量为 $14\\ \\mathrm{eV}$ 的光子能否使基态氢原子跃迁到较高的状态？",
    ),
    k: "yes",
    reason: t(
      "It is more than the $13.6\\ \\mathrm{eV}$ needed to ionize, so it is absorbed and frees the electron, which leaves with $0.4\\ \\mathrm{eV}$. **Yes.**",
      "它大于电离所需的 $13.6\\ \\mathrm{eV}$，被吸收并使电子脱离，电子带走 $0.4\\ \\mathrm{eV}$ 的动能。**能。**",
    ),
  },
  {
    q: t(
      "Can an electron with $11\\ \\mathrm{eV}$ of kinetic energy, colliding with a ground-state hydrogen atom, raise it to a higher state?",
      "动能为 $11\\ \\mathrm{eV}$ 的电子与基态氢原子碰撞，能否使它跃迁到较高的状态？",
    ),
    k: "yes",
    reason: t(
      "An electron can hand over **part** of its energy: $10.2\\ \\mathrm{eV}$ lifts the atom to $n = 2$ and the electron keeps $0.8\\ \\mathrm{eV}$. **Yes.**",
      "电子可以只交出**一部分**能量：$10.2\\ \\mathrm{eV}$ 使原子跃迁到 $n = 2$，电子还剩 $0.8\\ \\mathrm{eV}$。**能。**",
    ),
  },
  {
    q: t(
      "Can an electron with $12.5\\ \\mathrm{eV}$ of kinetic energy, colliding with a ground-state hydrogen atom, raise it to a higher state?",
      "动能为 $12.5\\ \\mathrm{eV}$ 的电子与基态氢原子碰撞，能否使它跃迁到较高的状态？",
    ),
    k: "yes",
    reason: t(
      "It has enough for $n = 2$ ($10.2\\ \\mathrm{eV}$) or $n = 3$ ($12.09\\ \\mathrm{eV}$), and keeps the rest. **Yes.**",
      "它的动能足够使原子跃迁到 $n = 2$（$10.2\\ \\mathrm{eV}$）或 $n = 3$（$12.09\\ \\mathrm{eV}$），余下的能量自己保留。**能。**",
    ),
  },
  {
    q: t(
      "Can a photon of $11\\ \\mathrm{eV}$ raise a ground-state hydrogen atom to a higher state?",
      "能量为 $11\\ \\mathrm{eV}$ 的光子能否使基态氢原子跃迁到较高的状态？",
    ),
    k: "no",
    reason: t(
      "$11\\ \\mathrm{eV}$ matches no jump from $n = 1$ ($10.2$, $12.09$, …) and cannot ionize: the photon is not absorbed. **No.**",
      "$11\\ \\mathrm{eV}$ 不等于从 $n = 1$ 出发的任何能级差（$10.2$、$12.09$ 等），也不足以电离：光子不被吸收。**不能。**",
    ),
  },
  {
    q: t(
      "Can a photon of $10.5\\ \\mathrm{eV}$ raise a ground-state hydrogen atom to a higher state?",
      "能量为 $10.5\\ \\mathrm{eV}$ 的光子能否使基态氢原子跃迁到较高的状态？",
    ),
    k: "no",
    reason: t(
      "It is more than $10.2\\ \\mathrm{eV}$ but a photon cannot give part of itself: it must match a jump exactly. **No.**",
      "它大于 $10.2\\ \\mathrm{eV}$，但光子不能只交出一部分能量：必须恰好等于能级差。**不能。**",
    ),
  },
  {
    q: t(
      "Can a photon of $12.5\\ \\mathrm{eV}$ raise a ground-state hydrogen atom to a higher state?",
      "能量为 $12.5\\ \\mathrm{eV}$ 的光子能否使基态氢原子跃迁到较高的状态？",
    ),
    k: "no",
    reason: t(
      "It lies between $12.09\\ \\mathrm{eV}$ ($n = 3$) and $12.75\\ \\mathrm{eV}$ ($n = 4$), matching neither. **No.**",
      "它在 $12.09\\ \\mathrm{eV}$（$n = 3$）与 $12.75\\ \\mathrm{eV}$（$n = 4$）之间，与两者都不相等。**不能。**",
    ),
  },
  {
    q: t(
      "Can a photon of $13\\ \\mathrm{eV}$ raise a ground-state hydrogen atom to a higher state?",
      "能量为 $13\\ \\mathrm{eV}$ 的光子能否使基态氢原子跃迁到较高的状态？",
    ),
    k: "no",
    reason: t(
      "It lies between $12.75\\ \\mathrm{eV}$ ($n = 4$) and $13.06\\ \\mathrm{eV}$ ($n = 5$) and is below $13.6\\ \\mathrm{eV}$: no match, no ionization. **No.**",
      "它在 $12.75\\ \\mathrm{eV}$（$n = 4$）与 $13.06\\ \\mathrm{eV}$（$n = 5$）之间，又小于 $13.6\\ \\mathrm{eV}$：既不相等，也不能电离。**不能。**",
    ),
  },
  {
    q: t(
      "Can an electron with $10\\ \\mathrm{eV}$ of kinetic energy, colliding with a ground-state hydrogen atom, raise it to a higher state?",
      "动能为 $10\\ \\mathrm{eV}$ 的电子与基态氢原子碰撞，能否使它跃迁到较高的状态？",
    ),
    k: "no",
    reason: t(
      "The smallest jump, to $n = 2$, needs $10.2\\ \\mathrm{eV}$; the electron has less. **No.**",
      "最小的跃迁（到 $n = 2$）需要 $10.2\\ \\mathrm{eV}$，电子的动能不够。**不能。**",
    ),
  },
  {
    q: t(
      "Can an electron with $9\\ \\mathrm{eV}$ of kinetic energy, colliding with a ground-state hydrogen atom, raise it to a higher state?",
      "动能为 $9\\ \\mathrm{eV}$ 的电子与基态氢原子碰撞，能否使它跃迁到较高的状态？",
    ),
    k: "no",
    reason: t(
      "$9\\ \\mathrm{eV}$ is below the $10.2\\ \\mathrm{eV}$ of the smallest jump: the collision leaves the atom in its ground state. **No.**",
      "$9\\ \\mathrm{eV}$ 小于最小跃迁所需的 $10.2\\ \\mathrm{eV}$：碰撞后原子仍处于基态。**不能。**",
    ),
  },
];

const photonOrElectron: KnowledgePointDef = {
  id: "excitation-by-photons-and-electrons",
  title: t("Excitation by photons and by electrons", "光子激发与电子碰撞激发"),
  explanation: t(
    `A hydrogen atom in its ground state, $E_1 = -13.6\\ \\mathrm{eV}$, can be raised to a higher level in two ways:

- by a **photon**, which is absorbed whole or not at all: its energy must **equal** a jump, $h\\nu = E_m - E_1$ ($10.2$, $12.09$, $12.75\\ \\mathrm{eV}$, …), unless it is $13.6\\ \\mathrm{eV}$ or more, enough to **ionize** the atom;
- by a colliding **electron**, which can hand over **part** of its kinetic energy: it excites the atom if it has **at least** the jump's energy, and keeps the rest.

> **Watch out.** A photon of $10.5\\ \\mathrm{eV}$ passes straight through a ground-state hydrogen atom; an electron of $10.5\\ \\mathrm{eV}$ can excite it.`,
    `基态氢原子（$E_1 = -13.6\\ \\mathrm{eV}$）有两种方式跃迁到较高能级：

- 吸收**光子**：光子要么被整个吸收，要么完全不被吸收，所以能量必须**恰好等于**能级差 $h\\nu = E_m - E_1$（$10.2$、$12.09$、$12.75\\ \\mathrm{eV}$ 等）；除非它不小于 $13.6\\ \\mathrm{eV}$，足以使原子**电离**；
- 与**电子**碰撞：电子可以只交出**一部分**动能，只要动能**不小于**能级差就能使原子激发，余下的能量自己保留。

> **注意。** $10.5\\ \\mathrm{eV}$ 的光子不能被基态氢原子吸收；$10.5\\ \\mathrm{eV}$ 的电子却能使它激发。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      exciteCats,
      exciteCases,
      t(
        "For a photon, look for an exact match or at least $13.6\\ \\mathrm{eV}$; for an electron, at least $10.2\\ \\mathrm{eV}$.",
        "光子：看是否恰好等于能级差或不小于 $13.6\\ \\mathrm{eV}$；电子：看是否不小于 $10.2\\ \\mathrm{eV}$。",
      ),
    ),
};

/** ionizings are a level of hydrogen and the energy in eV of a photon that ionizes an atom in it. */
const ionizings = [
  [1, 15],
  [2, 5],
  [1, 20],
  [3, 2],
  [2, 4],
  [1, 16],
  [2, 10],
  [3, 3],
  [4, 1],
  [1, 14],
  [2, 3.6],
  [3, 5],
] as const;

const ionization: KnowledgePointDef = {
  id: "kinetic-energy-after-ionization",
  title: t("Kinetic energy after ionization", "电离后电子的动能"),
  explanation: t(
    `To **ionize** a hydrogen atom in level $n$ takes $0 - E_n$, lifting the electron to the level $n = \\infty$ where it is free and at rest. A photon with more energy than that is absorbed, and the excess becomes the freed electron's kinetic energy:

$$E_k = h\\nu + E_n = h\\nu - |E_n|.$$

With $E_1 = -13.6$, $E_2 = -3.4$, $E_3 = -1.51$, $E_4 = -0.85\\ \\mathrm{eV}$, ionizing from $n = 2$ takes only $3.4\\ \\mathrm{eV}$, a photon of visible light.

> **Watch out.** Subtract the ionization energy **from the atom's own level**, not $13.6\\ \\mathrm{eV}$, unless the atom is in its ground state.`,
    `使处于能级 $n$ 的氢原子**电离**需要 $0 - E_n$ 的能量，电子被提升到 $n = \\infty$，成为静止的自由电子。能量更大的光子也能被吸收，多余的能量成为电子的动能：

$$E_k = h\\nu + E_n = h\\nu - |E_n|.$$

$E_1 = -13.6$，$E_2 = -3.4$，$E_3 = -1.51$，$E_4 = -0.85\\ \\mathrm{eV}$，所以使 $n = 2$ 的氢原子电离只需 $3.4\\ \\mathrm{eV}$，一个可见光光子就够了。

> **注意。** 要减去原子**所在能级**的电离能；只有原子处于基态时才是 $13.6\\ \\mathrm{eV}$。`,
  ),
  generate(rng) {
    const [k, En] = rng.cycle(ionizings);
    const E = n(En);
    const Ek = E.add(eLevel(k));
    return {
      ...quantityProblem({
        prompt: t(
          `A hydrogen atom in the level $n = ${k}$ ($E_${k} = ${show(eLevel(k))}\\ \\mathrm{eV}$) absorbs a photon of $${show(E)}\\ \\mathrm{eV}$ and is ionized. What is the kinetic energy of the freed electron?`,
          `处于 $n = ${k}$ 能级（$E_${k} = ${show(eLevel(k))}\\ \\mathrm{eV}$）的氢原子吸收一个 $${show(E)}\\ \\mathrm{eV}$ 的光子后电离。脱离原子的电子动能是多少？`,
        ),
        answer: Ek,
        unit: "eV",
        sigFigs: 3,
        mistakes: [
          { value: E, why: t("Part of the photon's energy goes into freeing the electron.", "光子能量的一部分用于使电子脱离原子。") },
          {
            value: E.sub(eLevel(k)),
            why: t("Ionizing costs energy: subtract $|E_n|$, don't add it.", "电离要消耗能量：应减去 $|E_n|$，不是加上。"),
          },
          ...(k === 1 || E.cmp(n("13.6")) <= 0
            ? []
            : [
                {
                  value: E.sub(n("13.6")),
                  why: t("The atom is not in its ground state: use its own level's energy.", "原子不在基态：要用它所在能级的能量。"),
                },
              ]),
        ],
        solution: withCheck(
          t(
            `Freeing the electron from $n = ${k}$ takes $0 - E_${k} = ${show(eLevel(k).neg())}\\ \\mathrm{eV}$; the rest of the photon's energy is kinetic.

$$E_k = h\\nu - |E_${k}| = ${show(E)} - ${show(eLevel(k).neg())} = ${qty(Ek, "eV", 3)}.$$`,
            `使电子从 $n = ${k}$ 脱离需要 $0 - E_${k} = ${show(eLevel(k).neg())}\\ \\mathrm{eV}$，光子其余的能量成为动能。

$$E_k = h\\nu - |E_${k}| = ${show(E)} - ${show(eLevel(k).neg())} = ${qty(Ek, "eV", 3)}.$$`,
          ),
          t(
            `Energy balance: $E_${k} + h\\nu = ${show(eLevel(k))} + ${show(E)} = ${show(Ek)}\\ \\mathrm{eV}$, the free electron's energy above the level $0$. ✓`,
            `能量守恒：$E_${k} + h\\nu = ${show(eLevel(k))} + ${show(E)} = ${show(Ek)}\\ \\mathrm{eV}$，即自由电子高出 $0$ 能级的能量。✓`,
          ),
        ),
      }),
      figure: levelsFigure(k, "∞"),
    };
  },
};

/** bombardments are the kinetic energy in eV of an electron that strikes a ground-state hydrogen atom. */
const bombardments = ["10.5", "12.2", "12.8", "13.1", "11", "12.5", "13", "11.5", "12.6", "13.2", "12", "13.3"] as const;

const electronCollision: KnowledgePointDef = {
  id: "electron-left-after-exciting-an-atom",
  title: t("The electron left after exciting an atom", "碰撞激发后电子剩余的动能"),
  explanation: t(
    `An electron of kinetic energy $E_k$ strikes a ground-state hydrogen atom. It can lift the atom to any level $m$ with $E_m - E_1 \\le E_k$, and keeps the rest:

$$E_k' = E_k - (E_m - E_1).$$

The jumps from $n = 1$ need $10.2$ ($n = 2$), $12.09$ ($n = 3$), $12.75$ ($n = 4$) and $13.06\\ \\mathrm{eV}$ ($n = 5$). To find the **highest** level reachable, take the largest jump that does not exceed $E_k$.

> **Watch out.** Unlike a photon, the electron need not match a jump: it gives what the jump needs and moves on with the remainder.`,
    `动能为 $E_k$ 的电子撞击基态氢原子，可以使原子跃迁到满足 $E_m - E_1 \\le E_k$ 的任一能级 $m$，余下的能量自己保留：

$$E_k' = E_k - (E_m - E_1).$$

从 $n = 1$ 出发的跃迁需要 $10.2$（$n = 2$）、$12.09$（$n = 3$）、$12.75$（$n = 4$）和 $13.06\\ \\mathrm{eV}$（$n = 5$）。要找**最高**能到达的能级，就取不超过 $E_k$ 的最大能级差。

> **注意。** 与光子不同，电子的动能不必恰好等于能级差：它只交出跃迁所需的能量，带着剩余的能量继续运动。`,
  ),
  generate(rng) {
    const K = n(rng.cycle(bombardments));
    const gap = (m: number) => eLevel(m).sub(eLevel(1));
    let top = 1;
    for (let m = 2; m <= 5; m++) if (gap(m).cmp(K) <= 0) top = m;
    const left = K.sub(gap(top));
    return {
      ...quantityProblem({
        prompt: t(
          `An electron with $${show(K)}\\ \\mathrm{eV}$ of kinetic energy strikes a hydrogen atom in its ground state and raises it to the highest level it can. How much kinetic energy does the electron keep? (Levels: $E_1 = -13.6$, $E_2 = -3.4$, $E_3 = -1.51$, $E_4 = -0.85$, $E_5 = -0.54\\ \\mathrm{eV}$.)`,
          `动能为 $${show(K)}\\ \\mathrm{eV}$ 的电子撞击基态氢原子，使它跃迁到能到达的最高能级。电子还剩多少动能？（能级：$E_1 = -13.6$，$E_2 = -3.4$，$E_3 = -1.51$，$E_4 = -0.85$，$E_5 = -0.54\\ \\mathrm{eV}$。）`,
        ),
        answer: left,
        unit: "eV",
        sigFigs: 2,
        mistakes: [
          {
            value: K.sub(gap(2)),
            why: t("That excites only to $n = 2$; a higher level is within reach.", "那只跃迁到 $n = 2$，还能到达更高的能级。"),
          },
          {
            value: K.add(eLevel(top)),
            why: t(
              "The atom starts in the ground state: the jump costs $E_m - E_1$, not $|E_m|$.",
              "原子从基态出发：跃迁需要 $E_m - E_1$，不是 $|E_m|$。",
            ),
          },
          ...(top < 5
            ? [
                {
                  value: K.sub(gap(top + 1)).abs(),
                  why: t("The electron has too little energy for that level.", "电子的动能不足以使原子到达那个能级。"),
                },
              ]
            : []),
        ].filter((m) => m.value.cmp(left) !== 0),
        solution: withCheck(
          t(
            `The largest jump from $n = 1$ that $${show(K)}\\ \\mathrm{eV}$ can pay for is to $n = ${top}$: $E_${top} - E_1 = ${show(eLevel(top))} - (-13.6) = ${show(gap(top))}\\ \\mathrm{eV}$${top < 5 ? `; the next, to $n = ${top + 1}$, needs $${show(gap(top + 1))}\\ \\mathrm{eV}$, too much` : ""}.

$$E_k' = ${show(K)} - ${show(gap(top))} = ${qty(left, "eV", 2)}.$$`,
            `$${show(K)}\\ \\mathrm{eV}$ 能支付的从 $n = 1$ 出发的最大跃迁是到 $n = ${top}$：$E_${top} - E_1 = ${show(eLevel(top))} - (-13.6) = ${show(gap(top))}\\ \\mathrm{eV}$${top < 5 ? `；再高一级 $n = ${top + 1}$ 需要 $${show(gap(top + 1))}\\ \\mathrm{eV}$，不够` : ""}。

$$E_k' = ${show(K)} - ${show(gap(top))} = ${qty(left, "eV", 2)}.$$`,
          ),
          t(
            `The energy given to the atom plus the energy kept: $${show(gap(top))} + ${show(left)} = ${show(K)}\\ \\mathrm{eV}$. ✓`,
            `交给原子的能量加上剩余的能量：$${show(gap(top))} + ${show(left)} = ${show(K)}\\ \\mathrm{eV}$。✓`,
          ),
        ),
      }),
      figure: levelsFigure(1, top),
    };
  },
};

/** excitationAndIonization teaches how photons and electrons excite hydrogen, the electron freed by ionization, and the electron left after exciting an atom. */
export const excitationAndIonization: TopicDef = {
  id: "excitation-and-ionization",
  title: t("Excitation and Ionization", "原子的激发与电离"),
  summary: t(
    "Tell whether a photon or an electron can excite a hydrogen atom, find the kinetic energy of an electron freed by ionization, and find what a colliding electron keeps after exciting an atom.",
    "判断光子或电子能否使氢原子激发，求电离后电子的动能，求碰撞激发后电子剩余的动能。",
  ),
  strand: "modern",
  prerequisites: ["bohr-model"],
  encompasses: [],
  intro: t(
    `An atom in its ground state can be given energy in two ways: by absorbing light or by being struck by a fast particle. Both lift it to a higher level, but they follow different rules.

A photon is all or nothing. It is absorbed only if its energy matches a jump exactly, or if it is big enough to tear the electron away altogether. A colliding electron can give any part of its energy, so it excites the atom whenever it has enough.

Franck and Hertz showed this in 1914 by firing electrons through mercury vapour: the electrons lost energy only in fixed amounts, direct evidence for energy levels.`,
    `基态原子获得能量有两种方式：吸收光，或者被快速粒子撞击。两者都能使原子跃迁到较高能级，但遵循不同的规则。

光子是"全部或没有"：只有当它的能量恰好等于能级差，或者大到足以把电子完全拉走时，才能被吸收。碰撞的电子可以交出任意一部分能量，所以只要能量够，就能使原子激发。

1914 年弗兰克和赫兹让电子穿过汞蒸气，发现电子只会损失一定数值的能量，这是能级存在的直接证据。`,
  ),
  knowledgePoints: [photonOrElectron, ionization, electronCollision],
};

// Gases of changing mass

/** pumpings are a tank's volume in L, its starting pressure in kPa, the air drawn in per stroke in L at 100 kPa, and either the strokes (pressure asked) or the target pressure in kPa (strokes asked). */
const pumpings = [
  [10, 100, 0.5, 20, "p"],
  [5, 100, 0.2, 300, "N"],
  [8, 100, 0.4, 30, "p"],
  [20, 120, 1, 40, "p"],
  [6, 100, 0.3, 250, "N"],
  [2, 100, 0.1, 15, "p"],
  [12, 150, 0.6, 25, "p"],
  [4, 100, 0.2, 400, "N"],
  [15, 100, 0.5, 45, "p"],
  [3, 100, 0.15, 24, "p"],
  [10, 200, 0.5, 300, "N"],
  [25, 100, 1, 50, "p"],
] as const;

const pumpingUp: KnowledgePointDef = {
  id: "pumping-air-into-a-tank",
  title: t("Pumping air into a tank", "打气问题"),
  explanation: t(
    `Each stroke of a pump pushes a volume $V_0$ of outside air, at pressure $p_0$, into a tank of volume $V$. The mass in the tank changes, so the gas laws cannot be applied to the tank's gas alone. Instead, take as the system **all the gas that ends up in the tank**: the gas already there plus the $N$ strokes of outside air. At constant temperature Boyle's law applies to it:

$$p_1V + Np_0V_0 = p_2V.$$

> **Watch out.** Include the gas that was in the tank to begin with: the final pressure is $p_1 + \\frac{Np_0V_0}{V}$, not just the added part.`,
    `打气筒每次把压强为 $p_0$、体积为 $V_0$ 的外界空气压入容积为 $V$ 的容器。容器中气体的质量在变，不能只对容器中原有的气体用气体实验定律。应把**最后容器中的全部气体**作为研究对象：原有的气体加上 $N$ 次打入的空气。温度不变时，对它用玻意耳定律：

$$p_1V + Np_0V_0 = p_2V.$$

> **注意。** 不要漏掉容器中原有的气体：最后的压强是 $p_1 + \\frac{Np_0V_0}{V}$，不只是打入的那一部分。`,
  ),
  generate(rng) {
    const [V, p1n, V0, x, ask] = rng.cycle(pumpings);
    const [Vq, p1, V0q, p0] = [n(V), n(p1n), n(V0), n(100)];
    const head = t(
      `A tank of $${V}\\ \\mathrm{L}$ holds air at $${show(p1)}\\ \\mathrm{kPa}$. Each stroke of a pump pushes in $${show(V0q)}\\ \\mathrm{L}$ of outside air at $100\\ \\mathrm{kPa}$. The temperature stays the same.`,
      `容积为 $${V}\\ \\mathrm{L}$ 的容器中空气压强为 $${show(p1)}\\ \\mathrm{kPa}$。打气筒每次把 $${show(V0q)}\\ \\mathrm{L}$、压强为 $100\\ \\mathrm{kPa}$ 的外界空气打入容器，温度保持不变。`,
    );
    if (ask === "p") {
      const N = n(x);
      const added = N.mul(p0).mul(V0q).div(Vq);
      const p2 = p1.add(added);
      return quantityProblem({
        prompt: t(
          `${head.en} What is the pressure in the tank after $${x}$ strokes?`,
          `${head["zh-CN"]}打气 $${x}$ 次后容器中的压强是多少？`,
        ),
        answer: p2,
        unit: "kPa",
        sigFigs: 3,
        mistakes: [
          { value: added, why: t("Add the gas that was in the tank to begin with.", "还要加上容器中原有的气体。") },
          {
            value: p1.add(
              N.mul(p0)
                .mul(V0q)
                .div(Vq.add(N.mul(V0q))),
            ),
            why: t("All the gas ends up in the tank's volume $V$.", "全部气体最后都在容器的体积 $V$ 中。"),
          },
        ],
        solution: withCheck(
          t(
            `Take all the gas that ends up in the tank: the gas inside plus $${x} \\times ${show(V0q)} = ${show(N.mul(V0q))}\\ \\mathrm{L}$ of air at $100\\ \\mathrm{kPa}$. Boyle's law: $p_1V + Np_0V_0 = p_2V$.

$$p_2 = ${show(p1)} + \\frac{${x} \\times 100 \\times ${show(V0q)}}{${V}} = ${show(p1)} + ${show(added, 3)} = ${qty(p2, "kPa", 3)}.$$`,
            `以最后容器中的全部气体为研究对象：原有的气体加上 $${x} \\times ${show(V0q)} = ${show(N.mul(V0q))}\\ \\mathrm{L}$、$100\\ \\mathrm{kPa}$ 的空气。玻意耳定律：$p_1V + Np_0V_0 = p_2V$。

$$p_2 = ${show(p1)} + \\frac{${x} \\times 100 \\times ${show(V0q)}}{${V}} = ${show(p1)} + ${show(added, 3)} = ${qty(p2, "kPa", 3)}.$$`,
          ),
          t(
            `$p_2V = ${show(p2.mul(Vq), 4)}$ equals $p_1V + Np_0V_0 = ${show(p1.mul(Vq))} + ${show(N.mul(p0).mul(V0q))}$ (kPa·L). ✓`,
            `$p_2V = ${show(p2.mul(Vq), 4)}$，等于 $p_1V + Np_0V_0 = ${show(p1.mul(Vq))} + ${show(N.mul(p0).mul(V0q))}$（kPa·L）。✓`,
          ),
        ),
      });
    }
    const p2 = n(x);
    const N = p2.sub(p1).mul(Vq).div(p0.mul(V0q));
    return quantityProblem({
      prompt: t(
        `${head.en} How many strokes raise the pressure to $${show(p2)}\\ \\mathrm{kPa}$?`,
        `${head["zh-CN"]}打气多少次能使压强增大到 $${show(p2)}\\ \\mathrm{kPa}$？`,
      ),
      answer: N,
      unit: "",
      sigFigs: 3,
      mistakes: [
        {
          value: p2.mul(Vq).div(p0.mul(V0q)),
          why: t(
            "The tank already held gas at $p_1$: only $p_2 - p_1$ has to be added.",
            "容器中原来就有压强为 $p_1$ 的气体：只需增加 $p_2 - p_1$。",
          ),
        },
        {
          value: p2.sub(p1).mul(Vq).div(p2.mul(V0q)),
          why: t(
            "Each stroke takes in air at the outside pressure $p_0$, not the final pressure.",
            "每次打入的空气压强是外界的 $p_0$，不是最后的压强。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `All the gas that ends up in the tank obeys Boyle's law: $p_1V + Np_0V_0 = p_2V$, so $Np_0V_0 = (p_2 - p_1)V$.

$$N = \\frac{(p_2 - p_1)V}{p_0V_0} = \\frac{${show(p2.sub(p1))} \\times ${V}}{100 \\times ${show(V0q)}} = ${show(N)}.$$`,
          `最后容器中的全部气体遵守玻意耳定律：$p_1V + Np_0V_0 = p_2V$，所以 $Np_0V_0 = (p_2 - p_1)V$。

$$N = \\frac{(p_2 - p_1)V}{p_0V_0} = \\frac{${show(p2.sub(p1))} \\times ${V}}{100 \\times ${show(V0q)}} = ${show(N)}.$$`,
        ),
        t(
          `After $${show(N)}$ strokes: $p = ${show(p1)} + \\frac{${show(N)} \\times 100 \\times ${show(V0q)}}{${V}} = ${show(p2)}\\ \\mathrm{kPa}$. ✓`,
          `打气 $${show(N)}$ 次后：$p = ${show(p1)} + \\frac{${show(N)} \\times 100 \\times ${show(V0q)}}{${V}} = ${show(p2)}\\ \\mathrm{kPa}$。✓`,
        ),
      ),
    });
  },
};

/** cylinders are a large cylinder's volume in L and pressure in kPa, and each small bottle's volume in L and the pressure in kPa it is filled to. */
const cylinders = [
  [20, 3000, 5, 200],
  [40, 1500, 10, 300],
  [10, 2000, 2, 500],
  [30, 1200, 5, 200],
  [50, 1000, 10, 250],
  [20, 1600, 2, 400],
  [60, 900, 12, 300],
  [8, 2500, 1, 500],
  [25, 2100, 5, 300],
  [16, 1100, 2, 100],
  [40, 800, 8, 200],
  [12, 3000, 3, 600],
] as const;

const fillingBottles: KnowledgePointDef = {
  id: "filling-bottles-from-a-cylinder",
  title: t("Filling bottles from a cylinder", "分装问题"),
  explanation: t(
    `A large cylinder of volume $V$ at pressure $p$ fills empty small bottles of volume $V_0$, each to pressure $p'$. Filling stops when the cylinder's own pressure has fallen to $p'$: then no more gas flows out. Take **all the gas** as the system; at constant temperature

$$pV = p'V + Np'V_0 \\quad\\Rightarrow\\quad N = \\frac{(p - p')V}{p'V_0}.$$

> **Watch out.** Gas at $p'$ is left behind in the cylinder: not all of $pV$ goes into bottles.`,
    `容积为 $V$、压强为 $p$ 的大钢瓶给容积为 $V_0$ 的空小瓶充气，每瓶充到压强 $p'$。当钢瓶内的压强也降到 $p'$ 时，气体不再流出，分装结束。以**全部气体**为研究对象，温度不变时

$$pV = p'V + Np'V_0 \\quad\\Rightarrow\\quad N = \\frac{(p - p')V}{p'V_0}.$$

> **注意。** 钢瓶中还剩有压强为 $p'$ 的气体：$pV$ 并不能全部装进小瓶。`,
  ),
  generate(rng) {
    const [V, pn, V0, pfn] = rng.cycle(cylinders);
    const [Vq, p, V0q, pf] = [n(V), n(pn), n(V0), n(pfn)];
    const N = p.sub(pf).mul(Vq).div(pf.mul(V0q));
    return quantityProblem({
      prompt: t(
        `A $${V}\\ \\mathrm{L}$ oxygen cylinder at $${show(p)}\\ \\mathrm{kPa}$ is used to fill empty $${V0}\\ \\mathrm{L}$ bottles, each to $${show(pf)}\\ \\mathrm{kPa}$. The temperature stays the same. How many bottles can be filled?`,
        `容积为 $${V}\\ \\mathrm{L}$、压强为 $${show(p)}\\ \\mathrm{kPa}$ 的氧气瓶，给容积为 $${V0}\\ \\mathrm{L}$ 的空小瓶充气，每瓶充到 $${show(pf)}\\ \\mathrm{kPa}$，温度不变。能充多少瓶？`,
      ),
      answer: N,
      unit: "",
      sigFigs: 3,
      mistakes: [
        {
          value: p.mul(Vq).div(pf.mul(V0q)),
          why: t(
            "Filling stops when the cylinder falls to $p'$: that gas stays behind.",
            "钢瓶压强降到 $p'$ 时分装就停止了，这部分气体留在瓶中。",
          ),
        },
        {
          value: p.sub(pf).mul(Vq).div(p.mul(V0q)),
          why: t(
            "Each bottle holds gas at $p'$, not at the cylinder's starting pressure.",
            "每个小瓶中气体的压强是 $p'$，不是钢瓶原来的压强。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `All the gas obeys Boyle's law. At the end the cylinder still holds $${V}\\ \\mathrm{L}$ at $${show(pf)}\\ \\mathrm{kPa}$, and $N$ bottles hold $${V0}\\ \\mathrm{L}$ each at the same pressure: $pV = p'V + Np'V_0$.

$$N = \\frac{(p - p')V}{p'V_0} = \\frac{${show(p.sub(pf))} \\times ${V}}{${show(pf)} \\times ${V0}} = ${show(N)}.$$`,
          `全部气体遵守玻意耳定律。最后钢瓶中仍有 $${V}\\ \\mathrm{L}$、$${show(pf)}\\ \\mathrm{kPa}$ 的气体，$N$ 个小瓶中各有 $${V0}\\ \\mathrm{L}$、同样压强的气体：$pV = p'V + Np'V_0$。

$$N = \\frac{(p - p')V}{p'V_0} = \\frac{${show(p.sub(pf))} \\times ${V}}{${show(pf)} \\times ${V0}} = ${show(N)}.$$`,
        ),
        t(
          `$p'(V + NV_0) = ${show(pf)} \\times (${V} + ${show(N)} \\times ${V0}) = ${show(pf.mul(Vq.add(N.mul(V0q))))}$, equal to $pV = ${show(p.mul(Vq))}$ (kPa·L). ✓`,
          `$p'(V + NV_0) = ${show(pf)} \\times (${V} + ${show(N)} \\times ${V0}) = ${show(pf.mul(Vq.add(N.mul(V0q))))}$，等于 $pV = ${show(p.mul(Vq))}$（kPa·L）。✓`,
        ),
      ),
    });
  },
};

/** escapes are how gas leaves a container (a leak at constant temperature, or heating with the container open at constant pressure) and the start and end values: pressures in kPa or temperatures in °C. */
const escapes = [
  ["leak", 500, 400],
  ["heat", 27, 127],
  ["leak", 300, 200],
  ["heat", 7, 77],
  ["leak", 1200, 900],
  ["heat", -3, 27],
  ["leak", 250, 100],
  ["heat", 27, 87],
  ["leak", 800, 600],
  ["heat", 17, 107],
  ["leak", 150, 120],
  ["heat", 0, 91],
] as const;

const escapingGas: KnowledgePointDef = {
  id: "fraction-of-gas-that-escapes",
  title: t("Fraction of gas that escapes", "漏气问题中跑掉的气体"),
  explanation: t(
    `When gas leaks out, follow the gas that **stays**, or imagine the escaped gas collected in a bag so that the total mass is fixed. Two common cases, for a container of fixed volume:

- a **leak at constant temperature**: the mass left is in the ratio of the pressures, $\\frac{m_2}{m_1} = \\frac{p_2}{p_1}$;
- **heating with the container open**, at constant pressure: the mass left is in the inverse ratio of the absolute temperatures, $\\frac{m_2}{m_1} = \\frac{T_1}{T_2}$.

Both follow from $pV = \\frac{m}{M}RT$. The fraction that escaped is $1 - \\frac{m_2}{m_1}$.

> **Watch out.** Use **kelvins** for the temperatures, $T = t + 273\\ \\mathrm{K}$; a ratio of Celsius temperatures means nothing.`,
    `漏气时，可以跟踪**留下**的气体，或设想把跑掉的气体收集在一个袋子里，使总质量不变。对体积不变的容器，有两种常见情形：

- **温度不变时漏气**：剩余气体的质量与压强成正比，$\\frac{m_2}{m_1} = \\frac{p_2}{p_1}$；
- **开口加热**（压强不变）：剩余气体的质量与热力学温度成反比，$\\frac{m_2}{m_1} = \\frac{T_1}{T_2}$。

两者都由 $pV = \\frac{m}{M}RT$ 得到。跑掉的气体占 $1 - \\frac{m_2}{m_1}$。

> **注意。** 温度要用**热力学温度** $T = t + 273\\ \\mathrm{K}$；摄氏温度之比没有意义。`,
  ),
  generate(rng) {
    const [kind, a, b] = rng.cycle(escapes);
    const leak = kind === "leak";
    const [A, B] = leak ? [n(a), n(b)] : [n(a + 273), n(b + 273)];
    const kept = leak ? B.div(A) : A.div(B);
    const lost = n(1).sub(kept).mul(n(100));
    return quantityProblem({
      prompt: leak
        ? t(
            `A gas cylinder of fixed volume holds gas at $${a}\\ \\mathrm{kPa}$. After a slow leak at constant temperature the pressure is $${b}\\ \\mathrm{kPa}$. What percentage of the gas has escaped?`,
            `体积不变的钢瓶中气体压强为 $${a}\\ \\mathrm{kPa}$。温度不变时缓慢漏气后，压强变为 $${b}\\ \\mathrm{kPa}$。跑掉的气体占原来的百分之几？`,
          )
        : t(
            `An open flask holds air at $${a}^{\\circ}\\mathrm{C}$. It is heated to $${b}^{\\circ}\\mathrm{C}$, with the pressure staying that of the room. What percentage of the air has left the flask?`,
            `开口烧瓶中空气温度为 $${a}^{\\circ}\\mathrm{C}$，把它加热到 $${b}^{\\circ}\\mathrm{C}$，压强始终等于室内气压。跑出瓶外的空气占原来的百分之几？`,
          ),
      answer: lost,
      unit: "%",
      sigFigs: 3,
      mistakes: [
        {
          value: kept.mul(n(100)),
          why: t(
            "That is the fraction left in the container; the question asks what escaped.",
            "那是留在容器中的比例，题目问的是跑掉的部分。",
          ),
        },
        ...(leak
          ? [
              {
                value: A.sub(B).div(B).mul(n(100)),
                why: t("Compare the escaped gas with the original amount, at $p_1$.", "跑掉的气体要与原来（压强为 $p_1$ 时）的总量比较。"),
              },
            ]
          : [
              {
                value: n(1)
                  .sub(n(a).div(n(b)))
                  .mul(n(100)),
                why: t("Use kelvins, not degrees Celsius.", "要用热力学温度，不能用摄氏温度。"),
              },
            ]),
      ].filter((m) => m.value.cmp(lost) !== 0 && Number.isFinite(m.value.toNumber())),
      solution: withCheck(
        leak
          ? t(
              `At fixed volume and temperature the mass of gas is proportional to its pressure: $\\frac{m_2}{m_1} = \\frac{p_2}{p_1} = \\frac{${b}}{${a}} ${approx(kept, 3)} ${show(kept, 3)}$.

The fraction escaped is $1 - ${show(kept, 3)} ${approx(lost, 3)} ${qty(lost, "%", 3)}$.`,
              `体积和温度不变时，气体质量与压强成正比：$\\frac{m_2}{m_1} = \\frac{p_2}{p_1} = \\frac{${b}}{${a}} ${approx(kept, 3)} ${show(kept, 3)}$。

跑掉的比例为 $1 - ${show(kept, 3)} ${approx(lost, 3)} ${qty(lost, "%", 3)}$。`,
            )
          : t(
              `At fixed volume and pressure the mass of gas is inversely proportional to its absolute temperature: $T_1 = ${a + 273}\\ \\mathrm{K}$, $T_2 = ${b + 273}\\ \\mathrm{K}$, $\\frac{m_2}{m_1} = \\frac{T_1}{T_2} = \\frac{${a + 273}}{${b + 273}} ${approx(kept, 3)} ${show(kept, 3)}$.

The fraction that left is $1 - ${show(kept, 3)} ${approx(lost, 3)} ${qty(lost, "%", 3)}$.`,
              `体积和压强不变时，气体质量与热力学温度成反比：$T_1 = ${a + 273}\\ \\mathrm{K}$，$T_2 = ${b + 273}\\ \\mathrm{K}$，$\\frac{m_2}{m_1} = \\frac{T_1}{T_2} = \\frac{${a + 273}}{${b + 273}} ${approx(kept, 3)} ${show(kept, 3)}$。

跑出的比例为 $1 - ${show(kept, 3)} ${approx(lost, 3)} ${qty(lost, "%", 3)}$。`,
            ),
        leak
          ? t(
              `Collect the escaped gas in a bag at $${b}\\ \\mathrm{kPa}$: all the gas would fill $\\frac{${a}}{${b}}$ of the cylinder's volume, of which the part outside is $${show(lost, 3)}\\%$. ✓`,
              `把跑掉的气体收集在压强为 $${b}\\ \\mathrm{kPa}$ 的袋中：全部气体占钢瓶容积的 $\\frac{${a}}{${b}}$ 倍，其中在瓶外的部分占 $${show(lost, 3)}\\%$。✓`,
            )
          : t(
              `Let all the air expand at constant pressure: its volume grows by $\\frac{T_2}{T_1} = \\frac{${b + 273}}{${a + 273}}$, and the part beyond the flask is $${show(lost, 3)}\\%$ of it. ✓`,
              `设全部空气在压强不变时膨胀：体积变为原来的 $\\frac{T_2}{T_1} = \\frac{${b + 273}}{${a + 273}}$ 倍，超出烧瓶的部分占 $${show(lost, 3)}\\%$。✓`,
            ),
      ),
    });
  },
};

/** gasesOfChangingMass teaches the gas laws when gas is added or removed: pumping air into a tank, filling bottles from a cylinder, and the gas that escapes in a leak or on heating. */
export const gasesOfChangingMass: TopicDef = {
  id: "gases-of-changing-mass",
  title: t("Gases of Changing Mass", "变质量气体问题"),
  summary: t(
    "Apply the gas laws when gas is added or removed by choosing a system of fixed mass: pumping air into a tank, filling bottles from a cylinder, and the fraction that escapes in a leak or on heating.",
    "选取质量不变的研究对象，把气体实验定律用于充气、分装和漏气：打气问题、分装问题以及漏气或开口加热时跑掉的气体。",
  ),
  strand: "thermal",
  prerequisites: ["ideal-gas-law"],
  encompasses: [],
  intro: t(
    `The gas laws are about a fixed amount of gas. Yet the gas in a tyre being pumped up, an oxygen cylinder filling bottles, or a flask being heated with its mouth open, keeps changing in amount.

The trick is to choose the system cleverly so that its mass does not change: the gas already in the tyre together with all the strokes of air that will go in; all the gas of the cylinder, whether it ends in the bottles or stays behind; or the escaped gas imagined collected in a bag.

With a fixed mass chosen, Boyle's law or the ideal gas law applies as usual.`,
    `气体实验定律研究的是质量一定的气体。但正在打气的轮胎、给小瓶分装的氧气瓶、开口加热的烧瓶，其中气体的质量都在变化。

解题的关键是巧妙地选取研究对象，使它的质量不变：轮胎中原有的气体连同将要打入的全部空气；钢瓶中的全部气体，不论最后在小瓶里还是留在钢瓶中；或者设想把跑掉的气体收集在一个袋子里。

选好质量一定的研究对象后，就可以照常使用玻意耳定律或理想气体状态方程。`,
  ),
  knowledgePoints: [pumpingUp, fillingBottles, escapingGas],
};
