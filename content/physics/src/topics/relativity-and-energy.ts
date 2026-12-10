import type { KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { decimal, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const n = (x: number | string): Q => toQ(String(x));
const C = n("3e8");

/** bank makes a knowledge point that asks the situations of a bank. */
const bank = (id: string, title: Text, explanation: Text, items: readonly Situation[], check: Text): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => fromBank(rng, items, check),
});

/** root is √(1 − β²), read exactly to eight places. */
const root = (beta: string): Q => decimal(Math.sqrt(1 - Number(beta) ** 2));

// The postulates of special relativity

const postulateBank: readonly Situation[] = [
  {
    q: t("Which is one of the two postulates of special relativity?", "下列哪一条是狭义相对论的基本假设？"),
    a: t("The laws of physics are the same in every inertial frame", "在不同的惯性参考系中，物理规律的形式都相同"),
    wrong: [
      {
        text: t("Time passes at the same rate for everyone", "时间对所有人流逝得一样快"),
        why: t("Relativity shows that it does not.", "相对论表明并非如此。"),
      },
      { text: t("Mass is always conserved", "质量总是守恒的"), why: t("That is not a postulate of relativity.", "这不是相对论的假设。") },
    ],
    reason: t(
      "The principle of relativity: **the laws of physics are the same in every inertial frame**.",
      "相对性原理：**在不同的惯性参考系中，物理规律的形式都相同**。",
    ),
  },
  {
    q: t("Which is the other postulate of special relativity?", "狭义相对论的另一条基本假设是什么？"),
    a: t("The speed of light in a vacuum is the same in every inertial frame", "真空中的光速在不同的惯性参考系中都相同"),
    wrong: [
      {
        text: t("Light always travels in straight lines", "光总是沿直线传播"),
        why: t("That is not a postulate of relativity.", "这不是相对论的假设。"),
      },
      { text: t("Nothing can be at rest", "没有物体能静止"), why: t("Rest is relative, not impossible.", "静止是相对的，不是不可能。") },
    ],
    reason: t(
      "The constancy of the speed of light: **the speed of light in a vacuum is the same in every inertial frame**.",
      "光速不变原理：**真空中的光速在不同的惯性参考系中都相同**。",
    ),
  },
  {
    q: t(
      "Inside a ship sailing smoothly at constant velocity with no windows, can any experiment tell whether the ship is moving?",
      "在匀速平稳航行、没有窗户的船舱里，能否用实验判断船是否在运动？",
    ),
    a: t("No, every experiment gives the same result as at rest", "不能，任何实验结果都与静止时相同"),
    wrong: [
      {
        text: t("Yes, with a pendulum", "能，用单摆"),
        why: t("A pendulum swings the same way in any inertial frame.", "单摆在任何惯性系中摆动规律都相同。"),
      },
      {
        text: t("Yes, by measuring the speed of light", "能，测光速"),
        why: t("Light has the same speed c in every inertial frame.", "光速在任何惯性系中都是 c。"),
      },
    ],
    reason: t(
      "The principle of relativity: **no, every experiment gives the same result as at rest**.",
      "相对性原理：**不能，任何实验结果都与静止时相同**。",
    ),
  },
  {
    q: t(
      "Which experiment showed that the speed of light does not depend on the motion of the Earth?",
      "哪个实验表明光速与地球的运动无关？",
    ),
    a: t("The Michelson–Morley experiment", "迈克耳孙—莫雷实验"),
    wrong: [
      { text: t("Young's double-slit experiment", "杨氏双缝实验"), why: t("That showed light is a wave.", "那个实验说明光是波。") },
      { text: t("Cavendish's torsion balance", "卡文迪什扭秤实验"), why: t("That measured G.", "那个实验测的是引力常量 G。") },
    ],
    reason: t(
      "**The Michelson–Morley experiment** found no change in light's speed with direction.",
      "**迈克耳孙—莫雷实验**没有发现光速随方向变化。",
    ),
  },
  {
    q: t("Who put forward the two postulates of special relativity, in 1905?", "1905 年提出狭义相对论两条基本假设的是谁？"),
    a: t("Einstein", "爱因斯坦"),
    wrong: [
      { text: t("Newton", "牛顿"), why: t("Newton founded classical mechanics.", "牛顿创立了经典力学。") },
      { text: t("Galileo", "伽利略"), why: t("Galileo stated relativity for mechanics only.", "伽利略只提出了力学的相对性原理。") },
    ],
    reason: t("**Einstein**, in 1905.", "**爱因斯坦**，1905 年。"),
  },
  {
    q: t("Classical mechanics says velocities simply add. For light, this...", "经典力学认为速度直接相加。对于光，这……"),
    a: t("Fails: light's speed is c whatever the motion of its source", "不成立：无论光源怎样运动，光速都是 c"),
    wrong: [
      { text: t("Holds exactly", "完全成立"), why: t("Then light from a moving source would be faster.", "那样运动光源发出的光会更快。") },
      {
        text: t("Holds only for light moving backwards", "只对向后发出的光成立"),
        why: t("It fails in every direction.", "任何方向都不成立。"),
      },
    ],
    reason: t("**Fails: light's speed is c whatever the motion of its source.**", "**不成立：无论光源怎样运动，光速都是 c。**"),
  },
  {
    q: t("What is an inertial frame of reference?", "什么是惯性参考系？"),
    a: t("A frame in which Newton's first law holds", "牛顿第一定律成立的参考系"),
    wrong: [
      {
        text: t("Any frame that moves", "任何运动的参考系"),
        why: t("An accelerating frame is not inertial.", "加速运动的参考系不是惯性系。"),
      },
      {
        text: t("Only a frame at rest on the Earth", "只有静止在地面上的参考系"),
        why: t("Any frame moving uniformly relative to one is also inertial.", "相对惯性系匀速运动的参考系也是惯性系。"),
      },
    ],
    reason: t("**A frame in which Newton's first law holds.**", "**牛顿第一定律成立的参考系。**"),
  },
  {
    q: t("Can any object with mass be sped up to the speed of light?", "有质量的物体能被加速到光速吗？"),
    a: t("No, c is a speed limit it can approach but never reach", "不能，c 是只能接近、不能达到的极限速度"),
    wrong: [
      {
        text: t("Yes, with a strong enough force", "能，只要力足够大"),
        why: t("The energy needed grows without limit.", "所需能量会无限增大。"),
      },
      { text: t("Yes, but only in space", "能，但只在太空中"), why: t("Nowhere.", "任何地方都不能。") },
    ],
    reason: t("**No, c is a speed limit it can approach but never reach.**", "**不能，c 是只能接近、不能达到的极限速度。**"),
  },
  {
    q: t("Why did the constancy of the speed of light force a new view of space and time?", "光速不变为什么迫使人们改变时空观？"),
    a: t("If c is the same for all, time and length cannot be the same for all", "既然光速对所有人相同，时间和长度就不能对所有人相同"),
    wrong: [
      { text: t("Because light is very fast", "因为光很快"), why: t("Speed alone changes nothing.", "仅仅快并不改变什么。") },
      { text: t("Because light has no mass", "因为光没有质量"), why: t("The reason is the constancy of c.", "原因是光速不变。") },
    ],
    reason: t(
      "Speed is distance over time: **if c is the same for all, time and length cannot be the same for all**.",
      "速度等于距离除以时间：**既然光速对所有人相同，时间和长度就不能对所有人相同**。",
    ),
  },
  {
    q: t("In Newtonian mechanics, time and space are...", "在牛顿力学中，时间和空间是……"),
    a: t("Absolute: the same for every observer, whatever their motion", "绝对的：与观察者的运动无关"),
    wrong: [
      {
        text: t("Relative to the observer's motion", "与观察者的运动有关"),
        why: t("That is the relativistic view.", "那是相对论的时空观。"),
      },
      {
        text: t("Only defined on the Earth", "只在地球上有定义"),
        why: t("Newton's time and space are universal.", "牛顿的时空是普遍的。"),
      },
    ],
    reason: t("**Absolute: the same for every observer, whatever their motion.**", "**绝对的：与观察者的运动无关。**"),
  },
];

const lightCases: readonly { what: Text; beta: string; forward: boolean }[] = [
  { what: t("A spaceship", "一艘飞船"), beta: "0.5", forward: true },
  { what: t("A rocket", "一枚火箭"), beta: "0.8", forward: false },
  { what: t("A probe", "一个探测器"), beta: "0.3", forward: true },
  { what: t("A spaceship", "一艘飞船"), beta: "0.9", forward: false },
  { what: t("A star", "一颗恒星"), beta: "0.1", forward: true },
  { what: t("A fast particle", "一个高速粒子"), beta: "0.99", forward: true },
  { what: t("A rocket", "一枚火箭"), beta: "0.6", forward: true },
  { what: t("A probe", "一个探测器"), beta: "0.4", forward: false },
  { what: t("A spaceship", "一艘飞船"), beta: "0.7", forward: true },
  { what: t("A distant galaxy", "一个遥远的星系"), beta: "0.2", forward: false },
  { what: t("A rocket", "一枚火箭"), beta: "0.25", forward: true },
  { what: t("A spaceship", "一艘飞船"), beta: "0.75", forward: false },
];

const lightKP: KnowledgePointDef = {
  id: "speed-of-light-in-every-frame",
  title: t("The speed of light in every frame", "光速不变"),
  explanation: t(
    `In Newtonian mechanics velocities add: a ball thrown forward at $u$ from a cart moving at $v$ goes at $u + v$. **Light does not obey this rule.**

Light in a vacuum travels at $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$ measured in **every** inertial frame, whether its source moves towards the observer, away, or not at all.

> **Watch out.** Do not add the source's speed to $c$, or take it away: every observer measures $c$.`,
    `牛顿力学中速度直接相加：从速度为 $v$ 的车上向前以 $u$ 抛出的球，速度是 $u + v$。**光不遵守这个规则。**

真空中的光在**任何**惯性参考系中测得的速度都是 $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$，无论光源靠近、远离还是静止。

> **注意。** 不要把光源的速度加到 $c$ 上或从 $c$ 中减去：所有观察者测得的都是 $c$。`,
  ),
  generate(rng) {
    const c = rng.cycle(lightCases);
    const b = n(c.beta);
    return quantityProblem({
      prompt: t(
        `${c.what.en} moves away from the Earth at $${show(b)}c$ and sends out a beam of light ${c.forward ? "forward, in its direction of motion" : "backward, towards the Earth"}. What speed does an observer on the Earth measure for this light? Take $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$.`,
        `${c.what["zh-CN"]}以 $${show(b)}c$ 的速度远离地球，并${c.forward ? "沿运动方向向前" : "向后朝地球"}发出一束光。地球上的观察者测得这束光的速度是多少？取 $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$。`,
      ),
      answer: C,
      unit: "m/s",
      sigFigs: 2,
      mistakes: [
        {
          value: C.mul(n(1).add(b)),
          why: t("Speeds do not add for light: it is c in every frame.", "光速不能叠加：在任何参考系中都是 c。"),
        },
        {
          value: C.mul(n(1).sub(b)),
          why: t("Speeds do not subtract for light: it is c in every frame.", "光速不能相减：在任何参考系中都是 c。"),
        },
      ],
      solution: withCheck(
        t(
          `By the constancy of the speed of light, every inertial observer measures $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$, whatever the source's motion.`,
          `由光速不变原理，任何惯性系中的观察者测得的光速都是 $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$，与光源的运动无关。`,
        ),
        t("Michelson and Morley's experiment and many since agree. ✓", "迈克耳孙—莫雷实验及此后的许多实验都证实了这一点。✓"),
      ),
    });
  },
};

const simultaneityBank: readonly Situation[] = [
  {
    q: t(
      "Two events happen at the same time in one frame, at different places. In a frame moving past along the line between them, they are...",
      "两个事件在某参考系中不同地点同时发生。在沿两地连线运动的参考系中，它们……",
    ),
    a: t("Not simultaneous", "不同时发生"),
    wrong: [
      { text: t("Still simultaneous", "仍同时发生"), why: t("Simultaneity is relative.", "同时是相对的。") },
      { text: t("At the same place", "发生在同一地点"), why: t("Distance between them stays.", "它们之间仍有距离。") },
    ],
    reason: t("The relativity of simultaneity: **not simultaneous**.", "同时的相对性：**不同时发生**。"),
  },
  {
    q: t(
      "A lamp in the middle of a moving train car flashes. To a passenger, the light reaches the front and back doors...",
      "运动车厢正中的灯闪了一下。车厢里的乘客看到光到达前后两门……",
    ),
    a: t("At the same time", "同时"),
    wrong: [
      { text: t("Back door first", "先到后门"), why: t("That is what someone on the platform sees.", "那是站台上的人看到的。") },
      {
        text: t("Front door first", "先到前门"),
        why: t("The doors are equally far from the lamp in the car.", "在车厢里两门到灯的距离相等。"),
      },
    ],
    reason: t(
      "In the car the doors are equally far and light goes at c both ways: **at the same time**.",
      "在车厢中两门等距，光向两边速度都是 c：**同时**。",
    ),
  },
  {
    q: t(
      "The same flash, seen from the platform as the car moves forward: the light reaches...",
      "同一次闪光，站台上的人看车厢向前运动：光……",
    ),
    a: t("The back door first", "先到达后门"),
    wrong: [
      { text: t("The front door first", "先到达前门"), why: t("The front door runs away from the light.", "前门在远离光。") },
      {
        text: t("Both doors together", "同时到达两门"),
        why: t("Light has c in both directions from the platform too.", "站台上看光向两边速度也都是 c。"),
      },
    ],
    reason: t("The back door comes to meet the light: **the back door first**.", "后门迎着光运动：**先到达后门**。"),
  },
  {
    q: t(
      "Two events at the same place and the same time in one frame are, in every other frame...",
      "在某参考系中同一地点同时发生的两个事件，在其他参考系中……",
    ),
    a: t("Also simultaneous", "也同时发生"),
    wrong: [
      {
        text: t("Never simultaneous", "都不同时"),
        why: t("Events at one place and one time coincide for everyone.", "同时同地的事件对所有人都重合。"),
      },
      {
        text: t("Simultaneous only at low speeds", "只在低速时同时"),
        why: t("Coinciding events coincide at any speed.", "重合的事件在任何速度下都重合。"),
      },
    ],
    reason: t("They are one meeting point in space and time: **also simultaneous**.", "它们是时空中同一点：**也同时发生**。"),
  },
  {
    q: t("Why do we not notice the relativity of simultaneity in daily life?", "日常生活中为什么觉察不到同时的相对性？"),
    a: t("Our speeds are tiny compared with c", "我们的速度远小于光速"),
    wrong: [
      { text: t("It happens only in space", "它只在太空中发生"), why: t("It holds everywhere.", "它处处成立。") },
      {
        text: t("Clocks are not accurate", "钟不准确"),
        why: t("The effect is real but tiny at our speeds.", "效应是真实的，只是在低速下极小。"),
      },
    ],
    reason: t("**Our speeds are tiny compared with c.**", "**我们的速度远小于光速。**"),
  },
  {
    q: t(
      "In Newtonian mechanics, if two events are simultaneous for one observer they are...",
      "在牛顿力学中，对一个观察者同时的两个事件，对其他观察者……",
    ),
    a: t("Simultaneous for all observers", "也都同时"),
    wrong: [
      {
        text: t("Simultaneous only for observers at rest", "只对静止的观察者同时"),
        why: t("Newton's time is absolute.", "牛顿的时间是绝对的。"),
      },
      { text: t("Never simultaneous for others", "对其他人都不同时"), why: t("Newton's time is absolute.", "牛顿的时间是绝对的。") },
    ],
    reason: t("Absolute time: **simultaneous for all observers**.", "绝对时间：**也都同时**。"),
  },
  {
    q: t("Which postulate leads to the relativity of simultaneity?", "同时的相对性是由哪条假设得出的？"),
    a: t("The constancy of the speed of light", "光速不变原理"),
    wrong: [
      { text: t("Conservation of energy", "能量守恒"), why: t("Energy is not involved.", "与能量无关。") },
      { text: t("Newton's third law", "牛顿第三定律"), why: t("No forces are involved.", "与力无关。") },
    ],
    reason: t(
      "Light goes at c both ways in every frame: **the constancy of the speed of light**.",
      "光在各参考系中向两边的速度都是 c：**光速不变原理**。",
    ),
  },
  {
    q: t(
      "Lightning strikes both ends of a moving train at once, for someone on the ground halfway between. Someone in the middle of the train sees...",
      "对站在中点的地面观察者，闪电同时击中运动火车的两端。站在火车中点的人看到……",
    ),
    a: t("The front strike first", "前端先被击中"),
    wrong: [
      { text: t("The back strike first", "后端先被击中"), why: t("They move towards the front flash.", "他们迎着前端的闪光运动。") },
      { text: t("Both together", "同时击中"), why: t("Simultaneity is relative.", "同时是相对的。") },
    ],
    reason: t(
      "They move towards the front flash and meet its light first: **the front strike first**.",
      "他们迎着前端的光运动，先接收到它：**前端先被击中**。",
    ),
  },
  {
    q: t(
      "Is the relativity of simultaneity an illusion caused by light taking time to arrive?",
      "同时的相对性是光传播需要时间而造成的错觉吗？",
    ),
    a: t("No, it remains even after allowing for the light's travel time", "不是，扣除光传播时间后仍然存在"),
    wrong: [
      {
        text: t("Yes, it is only an illusion", "是，只是错觉"),
        why: t("It survives the correction for travel time.", "修正传播时间后它依然存在。"),
      },
      { text: t("Yes, it disappears with faster light", "是，光更快就消失了"), why: t("Light's speed is fixed at c.", "光速固定为 c。") },
    ],
    reason: t("**No, it remains even after allowing for the light's travel time.**", "**不是，扣除光传播时间后仍然存在。**"),
  },
  {
    q: t(
      "Can the order of two events that are cause and effect be reversed by changing frame?",
      "互为因果的两个事件，换个参考系先后顺序会颠倒吗？",
    ),
    a: t("No, a cause always comes before its effect", "不会，原因总在结果之前"),
    wrong: [
      {
        text: t("Yes, in a fast enough frame", "会，只要参考系足够快"),
        why: t("No frame can travel faster than light.", "参考系的速度不能超过光速。"),
      },
      { text: t("Yes, always", "总会"), why: t("Causal order is the same for all.", "因果顺序对所有人相同。") },
    ],
    reason: t("**No, a cause always comes before its effect.**", "**不会，原因总在结果之前。**"),
  },
];

/** postulatesOfSpecialRelativity teaches the two postulates of special relativity and the relativity of simultaneity. */
export const postulatesOfSpecialRelativity: TopicDef = {
  id: "postulates-of-special-relativity",
  title: t("The Postulates of Special Relativity", "狭义相对论的两个基本假设"),
  summary: t(
    "State the principle of relativity and the constancy of the speed of light, use the speed of light in every frame, and explain why simultaneity is relative.",
    "说出相对性原理和光速不变原理，判断不同参考系中的光速，并解释同时的相对性。",
  ),
  strand: "modern",
  prerequisites: ["particles-and-frames-of-reference", "newtons-first-law"],
  encompasses: [],
  intro: t(
    `Throw a ball forward from a moving train and its speed adds to the train's. Shine a torch forward from the same train and, astonishingly, the light's speed does not: every careful measurement gives the same $c$.

In 1905 Einstein took this seriously. He kept the principle that physics is the same in every inertial frame, added that light has the same speed in all of them, and followed the two ideas wherever they led, even to the conclusion that two events at the same time for one observer need not be at the same time for another.

In this lesson we meet the two postulates of special relativity and the relativity of simultaneity.`,
    `从行驶的火车上向前抛球，球的速度要加上火车的速度；从同一列火车上向前打开手电筒，令人惊讶的是光速并不增加：每一次精确测量得到的都是同一个 $c$。

1905 年，爱因斯坦认真对待了这个事实。他保留了物理规律在一切惯性系中相同的原理，又加上光速在一切惯性系中相同，并沿着这两个想法一直推下去，甚至得出：对一个观察者同时发生的两个事件，对另一个观察者未必同时。

这节课认识狭义相对论的两个基本假设和同时的相对性。`,
  ),
  knowledgePoints: [
    bank(
      "two-postulates",
      t("The two postulates", "两个基本假设"),
      t(
        `Special relativity rests on two **postulates**:

1. **The principle of relativity**: the laws of physics are the same in every **inertial frame**, a frame in which Newton's first law holds. No experiment inside a smoothly moving ship can tell whether it moves.
2. **The constancy of the speed of light**: light in a vacuum has the same speed $c$ in every inertial frame, whatever the motion of its source or observer.

Newtonian mechanics treats time and space as **absolute**; the second postulate, confirmed by the Michelson–Morley experiment, forces us to give that up.

> **Watch out.** The principle of relativity covers all of physics, light included, not only mechanics as in Galileo's version.`,
        `狭义相对论建立在两个**基本假设**上：

1. **相对性原理**：在不同的**惯性参考系**（牛顿第一定律成立的参考系）中，一切物理规律的形式都相同。在匀速平稳航行的船舱里，任何实验都无法判断船是否在运动。
2. **光速不变原理**：真空中的光速在不同的惯性参考系中都是相同的 $c$，与光源和观察者的运动无关。

牛顿力学认为时间和空间是**绝对的**；被迈克耳孙—莫雷实验证实的第二条假设，迫使我们放弃这种观念。

> **注意。** 爱因斯坦的相对性原理适用于包括光在内的一切物理规律，而不只是伽利略所说的力学规律。`,
      ),
      postulateBank,
      t("Physics is the same in every inertial frame, and so is c.", "物理规律在一切惯性系中相同，光速也相同。"),
    ),
    lightKP,
    bank(
      "relativity-of-simultaneity",
      t("The relativity of simultaneity", "同时的相对性"),
      t(
        `A lamp flashes in the middle of a moving train car.

- **In the car**, the doors are equally far from the lamp and light travels at $c$ both ways: the light reaches both doors **at the same time**.
- **From the platform**, the light still travels at $c$ both ways, but the back door moves to meet it and the front door runs away: it reaches the **back door first**.

So two events at **different places** that are simultaneous in one frame are **not simultaneous** in a frame moving along the line between them. This is the **relativity of simultaneity**. Events at the same place and time stay together in every frame, and a cause comes before its effect for everyone.

> **Watch out.** It is not an illusion of the light's travel time: it remains after that is allowed for.`,
        `运动车厢正中的灯闪了一下。

- **车厢里**的人看：前后门到灯的距离相等，光向两边的速度都是 $c$，光**同时**到达两门。
- **站台上**的人看：光向两边的速度仍都是 $c$，但后门迎着光运动、前门远离光，光**先到后门**。

所以，在一个参考系中**不同地点**同时发生的两个事件，在沿两地连线运动的参考系中**不同时**。这就是**同时的相对性**。同时同地的事件在任何参考系中都重合，因果顺序对所有人都相同。

> **注意。** 这不是光传播需要时间造成的错觉：扣除传播时间后它依然存在。`,
      ),
      simultaneityBank,
      t("Simultaneity at different places depends on the frame.", "不同地点的同时性与参考系有关。"),
    ),
  ],
};

// Time dilation

const dilationCases: readonly { what: Text; beta: string; tau: string; unit: string; ask: "t" | "tau" }[] = [
  { what: t("A clock on a spaceship", "飞船上的钟"), beta: "0.6", tau: "4", unit: "h", ask: "t" },
  { what: t("A muon at rest would live", "静止的 μ 子寿命"), beta: "0.8", tau: "2.2e-6", unit: "s", ask: "t" },
  { what: t("An astronaut's heart on a fast ship", "高速飞船上宇航员的心脏"), beta: "0.96", tau: "0.8", unit: "s", ask: "t" },
  { what: t("A clock on a rocket", "火箭上的钟"), beta: "0.8", tau: "10", unit: "h", ask: "tau" },
  { what: t("A pion at rest would live", "静止的 π 介子寿命"), beta: "0.6", tau: "2.6e-8", unit: "s", ask: "t" },
  { what: t("A clock on a spaceship", "飞船上的钟"), beta: "0.28", tau: "24", unit: "h", ask: "tau" },
  { what: t("A clock on a probe", "探测器上的钟"), beta: "0.9", tau: "1", unit: "h", ask: "t" },
  { what: t("A muon", "一个 μ 子"), beta: "0.99", tau: "2.2e-6", unit: "s", ask: "t" },
  { what: t("A clock on a spaceship", "飞船上的钟"), beta: "0.6", tau: "50", unit: "min", ask: "tau" },
  { what: t("A light flashing on a fast ship", "高速飞船上一盏闪烁的灯"), beta: "0.8", tau: "3", unit: "s", ask: "tau" },
  { what: t("A clock on a rocket", "火箭上的钟"), beta: "0.96", tau: "5", unit: "min", ask: "tau" },
  { what: t("A clock on a spaceship", "飞船上的钟"), beta: "0.5", tau: "6", unit: "h", ask: "t" },
];

const dilationKP: KnowledgePointDef = {
  id: "time-dilation-calculations",
  title: t("Calculating time dilation", "时间延缓的计算"),
  explanation: t(
    `A clock moving at speed $v$ relative to an observer runs **slow** in the observer's frame. If the clock measures an interval $\\Delta\\tau$ (its **proper time**, between two events at the same place in its own frame), the observer measures the longer

$$\\Delta t = \\frac{\\Delta\\tau}{\\sqrt{1 - \\dfrac{v^2}{c^2}}}.$$

Write $v = \\beta c$; then $\\sqrt{1 - v^2/c^2} = \\sqrt{1 - \\beta^2}$. At $0.6c$ it is 0.8; at $0.8c$, 0.6.

Fast muons made high in the atmosphere reach the ground although at rest they would decay first: in the Earth's frame their lives are dilated.

> **Watch out.** $\\Delta t$ is always longer than $\\Delta\\tau$: divide by the root to go from proper time to the observer's time, multiply to go back.`,
    `相对观察者以速度 $v$ 运动的钟，在观察者看来走得**慢**。若这个钟测得的时间间隔为 $\\Delta\\tau$（**固有时间**，即在它自己的参考系中同一地点发生的两个事件的时间间隔），观察者测得的时间间隔更长：

$$\\Delta t = \\frac{\\Delta\\tau}{\\sqrt{1 - \\dfrac{v^2}{c^2}}}。$$

记 $v = \\beta c$，则 $\\sqrt{1 - v^2/c^2} = \\sqrt{1 - \\beta^2}$。速度为 $0.6c$ 时它等于 0.8；为 $0.8c$ 时等于 0.6。

高空产生的高速 μ 子能到达地面，尽管静止时它们早该衰变了：在地面参考系中，它们的寿命延长了。

> **注意。** $\\Delta t$ 总比 $\\Delta\\tau$ 长：由固有时间求观察者的时间要除以根式，反过来要乘以根式。`,
  ),
  generate(rng) {
    const c = rng.cycle(dilationCases);
    const b = n(c.beta);
    const r = root(c.beta);
    const tau = n(c.tau);
    if (c.ask === "t") {
      const dt = tau.div(r);
      return quantityProblem({
        prompt: t(
          `${c.what.en} measures an interval of $${qty(tau, c.unit)}$ in its own frame. It moves at $${show(b)}c$ relative to the Earth. How long is this interval measured from the Earth?`,
          `${c.what["zh-CN"]}在自身参考系中测得的时间间隔为 $${qty(tau, c.unit)}$，它相对地球以 $${show(b)}c$ 运动。在地球上测得这段时间间隔是多少？`,
        ),
        answer: dt,
        unit: c.unit,
        sigFigs: 3,
        mistakes: [
          {
            value: tau.mul(r),
            why: t("A moving clock runs slow: the Earth measures a longer interval.", "运动的钟变慢：地球上测得的时间更长。"),
          },
          { value: tau.div(n(1).sub(b.mul(b))), why: t("Take the square root of 1 − v²/c².", "要对 1 − v²/c² 开平方。") },
        ],
        solution: withCheck(
          t(
            `$\\sqrt{1 - ${show(b)}^2} = ${show(r, 4)}$, so $\\Delta t = \\dfrac{\\Delta\\tau}{\\sqrt{1 - v^2/c^2}} = \\dfrac{${show(tau)}}{${show(r, 4)}} = ${qty(dt, c.unit, 3)}$.`,
            `$\\sqrt{1 - ${show(b)}^2} = ${show(r, 4)}$，所以 $\\Delta t = \\dfrac{\\Delta\\tau}{\\sqrt{1 - v^2/c^2}} = \\dfrac{${show(tau)}}{${show(r, 4)}} = ${qty(dt, c.unit, 3)}$。`,
          ),
          t("Longer than the proper time, as a moving clock runs slow. ✓", "比固有时间长，运动的钟变慢。✓"),
        ),
      });
    }
    const dtau = tau.mul(r);
    return quantityProblem({
      prompt: t(
        `${c.what.en} moves at $${show(b)}c$ relative to the Earth. Observers on the Earth measure an interval of $${qty(tau, c.unit)}$ between two ticks of it. How long is this interval in the clock's own frame?`,
        `${c.what["zh-CN"]}相对地球以 $${show(b)}c$ 运动。地球上的观察者测得它两次走时之间的时间间隔为 $${qty(tau, c.unit)}$。在它自身的参考系中，这段时间间隔是多少？`,
      ),
      answer: dtau,
      unit: c.unit,
      sigFigs: 3,
      mistakes: [{ value: tau.div(r), why: t("The proper time is the shorter one: multiply by the root.", "固有时间较短：要乘以根式。") }],
      solution: withCheck(
        t(
          `The clock's own time is the proper time: $\\Delta\\tau = \\Delta t\\sqrt{1 - v^2/c^2} = ${show(tau)} \\times ${show(r, 4)} = ${qty(dtau, c.unit, 3)}$.`,
          `钟自身参考系中的时间是固有时间：$\\Delta\\tau = \\Delta t\\sqrt{1 - v^2/c^2} = ${show(tau)} \\times ${show(r, 4)} = ${qty(dtau, c.unit, 3)}$。`,
        ),
        t("Shorter than the Earth's measurement. ✓", "比地球上测得的短。✓"),
      ),
    });
  },
};

const muonCases: readonly { beta: string; d: string }[] = [
  { beta: "0.995", d: "4.5" },
  { beta: "0.99", d: "3" },
  { beta: "0.998", d: "6" },
  { beta: "0.98", d: "2" },
  { beta: "0.999", d: "10" },
  { beta: "0.995", d: "8" },
  { beta: "0.99", d: "5" },
  { beta: "0.98", d: "3.5" },
  { beta: "0.998", d: "9" },
  { beta: "0.999", d: "12" },
  { beta: "0.96", d: "1.5" },
  { beta: "0.96", d: "2.5" },
];

const muonKP: KnowledgePointDef = {
  id: "muons-reaching-the-ground",
  title: t("Muons reaching the ground", "μ 子到达地面"),
  explanation: t(
    `Muons made by cosmic rays high in the atmosphere live on average $\\Delta\\tau = 2.2 \\times 10^{-6}\\ \\mathrm{s}$ at rest. Even at nearly $c$ they would cover only about $660\\ \\mathrm{m}$ in that time, yet many reach the ground.

In the Earth's frame their average life is **dilated** to $\\Delta t = \\dfrac{\\Delta\\tau}{\\sqrt{1 - v^2/c^2}}$, and in that time they travel $v\\,\\Delta t$, kilometres.

> **Watch out.** Use the dilated time with the speed measured on Earth; the rest lifetime belongs to the muon's own frame.`,
    `宇宙射线在高空产生的 μ 子，静止时平均寿命为 $\\Delta\\tau = 2.2 \\times 10^{-6}\\ \\mathrm{s}$。即使速度接近 $c$，这段时间内也只能飞行约 $660\\ \\mathrm{m}$，但很多 μ 子能到达地面。

在地面参考系中，它们的平均寿命**延长**为 $\\Delta t = \\dfrac{\\Delta\\tau}{\\sqrt{1 - v^2/c^2}}$，在这段时间里能飞行 $v\\,\\Delta t$，达数千米。

> **注意。** 地面上的速度要配地面上测得的（延长了的）时间；静止寿命属于 μ 子自己的参考系。`,
  ),
  generate(rng) {
    const c = rng.cycle(muonCases);
    const b = n(c.beta);
    const r = root(c.beta);
    const tau = n("2.2e-6");
    const dist = b.mul(C).mul(tau).div(r);
    return quantityProblem({
      prompt: t(
        `A muon made ${c.d} km above the ground moves down at $${show(b)}c$. At rest it lives $2.2 \\times 10^{-6}\\ \\mathrm{s}$ on average. How far does it travel, measured from the Earth, in one average lifetime? Take $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$.`,
        `离地 ${c.d} km 处产生的一个 μ 子以 $${show(b)}c$ 向下运动，它静止时的平均寿命为 $2.2 \\times 10^{-6}\\ \\mathrm{s}$。在地面上测量，它在一个平均寿命内飞行多远？取 $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$。`,
      ),
      answer: dist,
      unit: "m",
      sigFigs: 2,
      mistakes: [{ value: b.mul(C).mul(tau), why: t("In the Earth's frame its lifetime is dilated.", "在地面参考系中它的寿命延长了。") }],
      solution: withCheck(
        t(
          `$\\sqrt{1 - ${show(b)}^2} = ${show(r, 3)}$, so $\\Delta t = \\dfrac{2.2 \\times 10^{-6}}{${show(r, 3)}} = ${qty(tau.div(r), "s", 2)}$, and $d = v\\,\\Delta t = ${show(b.mul(C), 3)} \\times ${show(tau.div(r), 3)} = ${qty(dist, "m", 2)}$.`,
          `$\\sqrt{1 - ${show(b)}^2} = ${show(r, 3)}$，所以 $\\Delta t = \\dfrac{2.2 \\times 10^{-6}}{${show(r, 3)}} = ${qty(tau.div(r), "s", 2)}$，$d = v\\,\\Delta t = ${show(b.mul(C), 3)} \\times ${show(tau.div(r), 3)} = ${qty(dist, "m", 2)}$。`,
        ),
        t(
          `${dist.cmp(n(c.d).mul(n(1000))) >= 0 ? "Further than its height, so it can reach the ground" : "Less than its height, so most would decay on the way"}. ✓`,
          `${dist.cmp(n(c.d).mul(n(1000))) >= 0 ? "比它离地的高度远，所以能到达地面" : "比它离地的高度近，所以多数会在途中衰变"}。✓`,
        ),
      ),
    });
  },
};

const properBank: readonly Situation[] = [
  {
    q: t(
      "An astronaut flies past the Earth fast. Whose clock runs slow, according to observers on the Earth?",
      "宇航员高速飞过地球。地球上的观察者认为谁的钟变慢？",
    ),
    a: t("The astronaut's", "宇航员的"),
    wrong: [
      { text: t("The Earth's", "地球上的"), why: t("That is what the astronaut says.", "那是宇航员的看法。") },
      { text: t("Neither", "都不变慢"), why: t("A moving clock runs slow.", "运动的钟变慢。") },
    ],
    reason: t("A moving clock runs slow: **the astronaut's**.", "运动的钟变慢：**宇航员的**。"),
  },
  {
    q: t("According to the astronaut in the same case, whose clock runs slow?", "同样情况下，宇航员认为谁的钟变慢？"),
    a: t("The Earth's", "地球上的"),
    wrong: [
      { text: t("The astronaut's own", "自己的"), why: t("In their frame their clock is at rest.", "在自己的参考系中自己的钟是静止的。") },
      { text: t("Both run at the same rate", "两个钟一样快"), why: t("Each sees the other's clock move.", "每一方都看到对方的钟在运动。") },
    ],
    reason: t("The effect is mutual: **the Earth's**.", "效应是相互的：**地球上的**。"),
  },
  {
    q: t("What is proper time?", "什么是固有时间？"),
    a: t(
      "The time between two events measured in the frame where they happen at the same place",
      "在两事件发生于同一地点的参考系中测得的时间间隔",
    ),
    wrong: [
      {
        text: t("The time measured on the Earth", "地球上测得的时间"),
        why: t("It depends on whose frame has the events at one place.", "要看哪个参考系中两事件在同一地点。"),
      },
      {
        text: t("The longest time any observer measures", "任何观察者测得的最长时间"),
        why: t("Proper time is the shortest.", "固有时间最短。"),
      },
    ],
    reason: t(
      "**The time between two events measured in the frame where they happen at the same place.**",
      "**在两事件发生于同一地点的参考系中测得的时间间隔。**",
    ),
  },
  {
    q: t(
      "A muon's lifetime at rest is its proper lifetime. Measured from the Earth while it flies fast, its lifetime is...",
      "μ 子静止时的寿命是固有寿命。它高速飞行时，在地面上测得的寿命……",
    ),
    a: t("Longer", "更长"),
    wrong: [
      { text: t("Shorter", "更短"), why: t("Moving clocks, muons included, run slow.", "运动的钟（包括 μ 子）变慢。") },
      { text: t("The same", "相同"), why: t("Time is relative.", "时间是相对的。") },
    ],
    reason: t("Time dilation: **longer**.", "时间延缓：**更长**。"),
  },
  {
    q: t("Does a person on a fast ship feel their own time slow down?", "高速飞船上的人会感到自己的时间变慢吗？"),
    a: t("No, in their own frame everything runs normally", "不会，在自己的参考系中一切正常"),
    wrong: [
      {
        text: t("Yes, they move in slow motion", "会，他们的动作像慢镜头"),
        why: t("Only another observer sees that.", "只有其他观察者才这样看。"),
      },
      {
        text: t("Yes, their heart beats slowly", "会，心跳变慢"),
        why: t("Their heart beats normally in their frame.", "在自己的参考系中心跳正常。"),
      },
    ],
    reason: t(
      "By the principle of relativity: **no, in their own frame everything runs normally**.",
      "由相对性原理：**不会，在自己的参考系中一切正常**。",
    ),
  },
  {
    q: t(
      "As a clock's speed approaches c, the time an observer measures for one of its ticks...",
      "钟的速度趋近光速时，观察者测得它走一下的时间……",
    ),
    a: t("Grows without limit", "趋于无限长"),
    wrong: [
      { text: t("Approaches zero", "趋于零"), why: t("Dividing by a root near zero gives a huge time.", "除以接近零的根式，时间很长。") },
      { text: t("Doubles at most", "最多加倍"), why: t("There is no upper limit.", "没有上限。") },
    ],
    reason: t("$\\sqrt{1 - v^2/c^2} \\to 0$: **grows without limit**.", "$\\sqrt{1 - v^2/c^2} \\to 0$：**趋于无限长**。"),
  },
  {
    q: t("Atomic clocks flown round the world in jets came back...", "用喷气式飞机载着原子钟绕地球飞行后，原子钟……"),
    a: t("Differing from clocks on the ground by tiny amounts, as relativity predicts", "与地面上的钟相差极小的时间，符合相对论的预言"),
    wrong: [
      {
        text: t("Exactly agreeing with clocks on the ground", "与地面的钟完全一致"),
        why: t("Precise clocks show the tiny effect.", "精密的钟能测出这个微小效应。"),
      },
      { text: t("Hours behind", "落后几个小时"), why: t("At jet speeds the effect is nanoseconds.", "喷气机速度下效应只有纳秒量级。") },
    ],
    reason: t(
      "**Differing from clocks on the ground by tiny amounts, as relativity predicts.**",
      "**与地面上的钟相差极小的时间，符合相对论的预言。**",
    ),
  },
  {
    q: t("At 0.6c, a moving clock runs slow by a factor of...", "速度为 0.6c 时，运动的钟变慢的倍数是……"),
    a: t("1.25", "1.25"),
    wrong: [
      { text: t("0.8", "0.8"), why: t("That is the root; the factor is its reciprocal.", "那是根式的值，倍数是它的倒数。") },
      { text: t("1.6", "1.6"), why: t("√(1 − 0.36) = 0.8, and 1/0.8 = 1.25.", "√(1 − 0.36) = 0.8，1/0.8 = 1.25。") },
    ],
    reason: t("$1/\\sqrt{1 - 0.36} = 1/0.8 = $ **1.25**.", "$1/\\sqrt{1 - 0.36} = 1/0.8 = $ **1.25**。"),
  },
  {
    q: t("Why do GPS satellites' clocks need corrections from relativity?", "GPS 卫星上的钟为什么需要相对论修正？"),
    a: t("Their tiny time differences would add up to large errors in position", "微小的时间差会积累成很大的定位误差"),
    wrong: [
      { text: t("Their clocks are badly made", "它们的钟做得不好"), why: t("They are atomic clocks.", "它们是原子钟。") },
      {
        text: t("Satellites move faster than light", "卫星的速度超过光速"),
        why: t("They move at about 4 km/s.", "它们的速度约为 4 km/s。"),
      },
    ],
    reason: t(
      "Light travels 30 cm in a nanosecond: **their tiny time differences would add up to large errors in position**.",
      "光 1 纳秒走 30 cm：**微小的时间差会积累成很大的定位误差**。",
    ),
  },
  {
    q: t("Time dilation follows from...", "时间延缓是由什么推出的？"),
    a: t("The constancy of the speed of light", "光速不变原理"),
    wrong: [
      { text: t("Newton's laws of motion", "牛顿运动定律"), why: t("Newton's time is absolute.", "牛顿的时间是绝对的。") },
      { text: t("The law of gravitation", "万有引力定律"), why: t("Special relativity needs no gravity.", "狭义相对论不涉及引力。") },
    ],
    reason: t(
      "A light clock seen moving: light goes further at the same speed, so takes longer: **the constancy of the speed of light**.",
      "运动的光钟中光走的路更长而速度不变，所以用时更长：**光速不变原理**。",
    ),
  },
];

/** timeDilation teaches that moving clocks run slow, with Δt = Δτ/√(1 − v²/c²). */
export const timeDilation: TopicDef = {
  id: "time-dilation",
  title: t("Time Dilation", "时间延缓"),
  summary: t(
    "Use Δt = Δτ/√(1 − v²/c²) to find dilated and proper times, explain muons reaching the ground, and say whose clock runs slow.",
    "用 Δt = Δτ/√(1 − v²/c²) 求延长的时间和固有时间，解释 μ 子能到达地面，并判断谁的钟变慢。",
  ),
  strand: "modern",
  prerequisites: ["postulates-of-special-relativity"],
  encompasses: [],
  intro: t(
    `Imagine a clock that ticks by bouncing light between two mirrors. On a passing spaceship, you see the light travel a longer, slanting path; since its speed is still $c$, each tick takes longer. The moving clock runs slow.

This is not a fault of the clock: every process on the ship, from heartbeats to radioactive decay, slows down in your frame. Muons made high in the atmosphere live long enough to reach the ground only because of it.

In this lesson we calculate time dilation and meet the evidence for it.`,
    `设想一个靠光在两面镜子之间往返来计时的钟。看一艘飞过的飞船上的这种钟，光走的是更长的斜线路径；而光速仍是 $c$，所以每走一下用时更长：运动的钟变慢了。

这不是钟的毛病：在你的参考系中，飞船上的一切过程，从心跳到放射性衰变，都变慢了。正是因为这一点，高空产生的 μ 子才能活到抵达地面。

这节课计算时间延缓，并了解它的实验证据。`,
  ),
  knowledgePoints: [
    dilationKP,
    muonKP,
    bank(
      "whose-clock-runs-slow",
      t("Whose clock runs slow", "谁的钟变慢"),
      t(
        `The **proper time** $\\Delta\\tau$ between two events is measured in the frame where both happen at the **same place**, such as by a clock carried along. Every other frame measures a **longer** time.

The effect is **mutual**: the Earth sees the ship's clocks run slow, and the ship sees the Earth's clocks run slow. Nobody feels their own time slow down.

Atomic clocks flown in jets and the clocks of GPS satellites confirm it; at everyday speeds it is far too small to notice.

> **Watch out.** Proper time is the **shortest** measurement of the interval, not the longest.`,
        `两个事件之间的**固有时间** $\\Delta\\tau$，是在两事件发生于**同一地点**的参考系中测得的，例如随物体一起运动的钟测得的时间。其他参考系测得的时间都**更长**。

这个效应是**相互的**：地球上的人认为飞船上的钟变慢，飞船上的人认为地球上的钟变慢。没有人会感到自己的时间变慢。

用喷气机携带的原子钟和 GPS 卫星上的钟都证实了它；在日常速度下，它小得无法察觉。

> **注意。** 固有时间是所有测量中**最短**的，而不是最长的。`,
      ),
      properBank,
      t("A moving clock runs slow; proper time is the shortest.", "运动的钟变慢；固有时间最短。"),
    ),
  ],
};

// Length contraction

const lengthCases: readonly { what: Text; beta: string; l: string; ask: "l" | "l0" | "v" }[] = [
  { what: t("A spaceship", "一艘飞船"), beta: "0.6", l: "100", ask: "l" },
  { what: t("A rocket", "一枚火箭"), beta: "0.8", l: "50", ask: "l" },
  { what: t("A rod", "一根杆"), beta: "0.96", l: "2", ask: "l" },
  { what: t("A spaceship", "一艘飞船"), beta: "0.8", l: "36", ask: "l0" },
  { what: t("A rocket", "一枚火箭"), beta: "0.6", l: "40", ask: "l0" },
  { what: t("A train of the future", "一列未来的列车"), beta: "0.28", l: "300", ask: "l" },
  { what: t("A spaceship", "一艘飞船"), beta: "0.6", l: "80", ask: "v" },
  { what: t("A probe", "一个探测器"), beta: "0.8", l: "15", ask: "v" },
  { what: t("A rod", "一根杆"), beta: "0.9", l: "1", ask: "l" },
  { what: t("A spaceship", "一艘飞船"), beta: "0.96", l: "56", ask: "l0" },
  { what: t("A rocket", "一枚火箭"), beta: "0.28", l: "25", ask: "v" },
  { what: t("A space station", "一个空间站"), beta: "0.5", l: "120", ask: "l" },
];

const lengthKP: KnowledgePointDef = {
  id: "length-contraction-calculations",
  title: t("Calculating length contraction", "长度收缩的计算"),
  explanation: t(
    `A body has its **proper length** $l_0$ in the frame where it is at rest. Measured from a frame in which it moves at $v$ **along its length**, it is shorter:

$$l = l_0\\sqrt{1 - \\frac{v^2}{c^2}}.$$

Going back, $l_0 = \\dfrac{l}{\\sqrt{1 - v^2/c^2}}$; and from the ratio $l/l_0$, $\\dfrac{v}{c} = \\sqrt{1 - (l/l_0)^2}$.

> **Watch out.** Only the length **along** the motion contracts; widths across it do not change.`,
    `物体在相对它静止的参考系中的长度叫**固有长度** $l_0$。在它**沿长度方向**以速度 $v$ 运动的参考系中测得的长度更短：

$$l = l_0\\sqrt{1 - \\frac{v^2}{c^2}}。$$

反过来，$l_0 = \\dfrac{l}{\\sqrt{1 - v^2/c^2}}$；由比值 $l/l_0$ 可求 $\\dfrac{v}{c} = \\sqrt{1 - (l/l_0)^2}$。

> **注意。** 只有**沿运动方向**的长度收缩，垂直于运动方向的尺寸不变。`,
  ),
  generate(rng) {
    const c = rng.cycle(lengthCases);
    const b = n(c.beta);
    const r = root(c.beta);
    const l = n(c.l);
    if (c.ask === "l") {
      const ans = l.mul(r);
      return quantityProblem({
        prompt: t(
          `${c.what.en} is $${qty(l, "m")}$ long at rest. How long is it measured from the Earth when it moves along its length at $${show(b)}c$?`,
          `${c.what["zh-CN"]}静止时长 $${qty(l, "m")}$。当它沿长度方向以 $${show(b)}c$ 相对地球运动时，在地球上测得它多长？`,
        ),
        answer: ans,
        unit: "m",
        sigFigs: 3,
        mistakes: [
          { value: l.div(r), why: t("A moving body is shorter, not longer.", "运动的物体变短，而不是变长。") },
          { value: l.mul(n(1).sub(b.mul(b))), why: t("Take the square root of 1 − v²/c².", "要对 1 − v²/c² 开平方。") },
        ],
        solution: withCheck(
          t(
            `$l = l_0\\sqrt{1 - v^2/c^2} = ${show(l)} \\times ${show(r, 4)} = ${qty(ans, "m", 3)}$.`,
            `$l = l_0\\sqrt{1 - v^2/c^2} = ${show(l)} \\times ${show(r, 4)} = ${qty(ans, "m", 3)}$。`,
          ),
          t("Shorter than its proper length. ✓", "比固有长度短。✓"),
        ),
      });
    }
    if (c.ask === "l0") {
      const ans = l.div(r);
      return quantityProblem({
        prompt: t(
          `${c.what.en} moving along its length at $${show(b)}c$ is measured from the Earth to be $${qty(l, "m")}$ long. How long is it at rest?`,
          `${c.what["zh-CN"]}沿长度方向以 $${show(b)}c$ 运动，在地球上测得它长 $${qty(l, "m")}$。它静止时多长？`,
        ),
        answer: ans,
        unit: "m",
        sigFigs: 3,
        mistakes: [{ value: l.mul(r), why: t("The proper length is the longer one.", "固有长度较长。") }],
        solution: withCheck(
          t(
            `$l_0 = \\dfrac{l}{\\sqrt{1 - v^2/c^2}} = \\dfrac{${show(l)}}{${show(r, 4)}} = ${qty(ans, "m", 3)}$.`,
            `$l_0 = \\dfrac{l}{\\sqrt{1 - v^2/c^2}} = \\dfrac{${show(l)}}{${show(r, 4)}} = ${qty(ans, "m", 3)}$。`,
          ),
          t("Longer than the moving length. ✓", "比运动时测得的长。✓"),
        ),
      });
    }
    const l0 = l.div(r);
    const v = b.mul(C);
    return quantityProblem({
      prompt: t(
        `${c.what.en} is $${qty(l0, "m", 3)}$ long at rest. Moving along its length, it is measured from the Earth to be $${qty(l, "m")}$ long. How fast does it move? Take $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$.`,
        `${c.what["zh-CN"]}静止时长 $${qty(l0, "m", 3)}$，沿长度方向运动时在地球上测得它长 $${qty(l, "m")}$。它的速度是多少？取 $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$。`,
      ),
      answer: v,
      unit: "m/s",
      sigFigs: 2,
      mistakes: [{ value: r.mul(C), why: t("l/l₀ is the root; v/c = √(1 − (l/l₀)²).", "l/l₀ 是根式的值；v/c = √(1 − (l/l₀)²)。") }],
      solution: withCheck(
        t(
          `$\\dfrac{l}{l_0} = ${show(r, 3)}$, so $\\dfrac{v}{c} = \\sqrt{1 - ${show(r, 3)}^2} = ${show(b)}$ and $v = ${qty(v, "m/s", 2)}$.`,
          `$\\dfrac{l}{l_0} = ${show(r, 3)}$，所以 $\\dfrac{v}{c} = \\sqrt{1 - ${show(r, 3)}^2} = ${show(b)}$，$v = ${qty(v, "m/s", 2)}$。`,
        ),
        t("Less than c, as it must be. ✓", "小于光速，符合要求。✓"),
      ),
    });
  },
};

const contractBank: readonly Situation[] = [
  {
    q: t(
      "A square plate flies past edge-first along one side at 0.8c. To an observer at rest, it looks like...",
      "一块正方形板沿一边的方向以 0.8c 飞过。静止的观察者测得它是……",
    ),
    a: t("A rectangle, shorter in the direction of motion", "沿运动方向变短的长方形"),
    wrong: [
      { text: t("A smaller square", "较小的正方形"), why: t("Widths across the motion do not change.", "垂直于运动方向的尺寸不变。") },
      { text: t("A larger square", "较大的正方形"), why: t("Nothing grows.", "没有尺寸变大。") },
    ],
    reason: t(
      "Only the side along the motion shrinks: **a rectangle, shorter in the direction of motion**.",
      "只有沿运动方向的边变短：**沿运动方向变短的长方形**。",
    ),
  },
  {
    q: t("An astronaut measures the length of their own ship while flying fast. They find...", "宇航员在高速飞行中测量自己的飞船，测得……"),
    a: t("Its proper length", "它的固有长度"),
    wrong: [
      { text: t("A contracted length", "收缩后的长度"), why: t("The ship is at rest relative to them.", "飞船相对他们静止。") },
      { text: t("A longer length", "更长的长度"), why: t("Nothing is longer than the proper length.", "没有比固有长度更长的测量。") },
    ],
    reason: t("At rest in their frame: **its proper length**.", "在他们的参考系中静止：**它的固有长度**。"),
  },
  {
    q: t(
      "For the muon flying down through the atmosphere, the height of the atmosphere is...",
      "对于向下穿过大气的 μ 子来说，大气层的厚度……",
    ),
    a: t("Contracted, so it can cross it within its short life", "收缩了，所以它能在短暂的寿命内穿过"),
    wrong: [
      {
        text: t("Unchanged", "不变"),
        why: t("In the muon's frame the Earth rushes up at nearly c.", "在 μ 子参考系中地球以接近光速迎面而来。"),
      },
      { text: t("Longer", "变长"), why: t("Moving lengths contract.", "运动的长度收缩。") },
    ],
    reason: t(
      "The muon's frame explains the same result: **contracted, so it can cross it within its short life**.",
      "从 μ 子的参考系也能解释同一结果：**收缩了，所以它能在短暂的寿命内穿过**。",
    ),
  },
  {
    q: t("What is the proper length of a body?", "物体的固有长度是什么？"),
    a: t("Its length measured in the frame where it is at rest", "在相对它静止的参考系中测得的长度"),
    wrong: [
      {
        text: t("Its length measured from the Earth", "在地球上测得的长度"),
        why: t("Only if it is at rest on the Earth.", "只有它相对地球静止时才是。"),
      },
      { text: t("Its shortest possible length", "它可能的最短长度"), why: t("The proper length is the longest.", "固有长度是最长的。") },
    ],
    reason: t("**Its length measured in the frame where it is at rest.**", "**在相对它静止的参考系中测得的长度。**"),
  },
  {
    q: t(
      "A rod moves at 0.6c at right angles to its length. Its measured length is...",
      "一根杆垂直于自身长度方向以 0.6c 运动，测得的长度……",
    ),
    a: t("Unchanged", "不变"),
    wrong: [
      {
        text: t("0.8 of its rest length", "为静止长度的 0.8 倍"),
        why: t("Only lengths along the motion contract.", "只有沿运动方向的长度收缩。"),
      },
      { text: t("1.25 times its rest length", "为静止长度的 1.25 倍"), why: t("Nothing gets longer.", "不会变长。") },
    ],
    reason: t("Across the motion: **unchanged**.", "垂直于运动方向：**不变**。"),
  },
  {
    q: t("Length contraction is...", "长度收缩是……"),
    a: t("Mutual: each frame finds the other's lengths shorter", "相互的：每个参考系都测得对方的长度变短"),
    wrong: [
      {
        text: t("Only seen by the observer at rest on the Earth", "只有地球上静止的观察者才能看到"),
        why: t("No frame is special.", "没有特殊的参考系。"),
      },
      {
        text: t("A real squeezing of the body's atoms", "物体原子真的被挤压了"),
        why: t("Nothing presses on the body.", "没有力挤压物体。"),
      },
    ],
    reason: t(
      "By the principle of relativity: **mutual: each frame finds the other's lengths shorter**.",
      "由相对性原理：**相互的：每个参考系都测得对方的长度变短**。",
    ),
  },
  {
    q: t("Why does a car moving on a road not look shorter?", "为什么公路上行驶的汽车看起来没有变短？"),
    a: t("Its speed is so small compared with c that the contraction is far too tiny", "它的速度远小于光速，收缩小得无法察觉"),
    wrong: [
      {
        text: t("Cars are too stiff to contract", "汽车太硬，不能收缩"),
        why: t("Contraction is about space, not stiffness.", "收缩是时空的性质，与硬度无关。"),
      },
      {
        text: t("Contraction only happens in space", "收缩只在太空中发生"),
        why: t("It happens at any speed, tinily at low ones.", "任何速度都有，低速时极小。"),
      },
    ],
    reason: t(
      "**Its speed is so small compared with c that the contraction is far too tiny.**",
      "**它的速度远小于光速，收缩小得无法察觉。**",
    ),
  },
  {
    q: t("At 0.8c a moving rod's length is what fraction of its proper length?", "速度为 0.8c 时，运动的杆长是固有长度的几倍？"),
    a: t("0.6", "0.6"),
    wrong: [
      { text: t("0.8", "0.8"), why: t("√(1 − 0.64) = 0.6.", "√(1 − 0.64) = 0.6。") },
      { text: t("0.36", "0.36"), why: t("Take the square root of 1 − 0.64.", "要对 1 − 0.64 开平方。") },
    ],
    reason: t("$\\sqrt{1 - 0.64} = $ **0.6**.", "$\\sqrt{1 - 0.64} = $ **0.6**。"),
  },
  {
    q: t("As its speed approaches c, the measured length of a moving rod...", "运动杆的速度趋近光速时，测得的长度……"),
    a: t("Approaches zero", "趋近于零"),
    wrong: [
      { text: t("Approaches half its proper length", "趋近于固有长度的一半"), why: t("The root goes to zero.", "根式趋于零。") },
      { text: t("Grows without limit", "趋于无限长"), why: t("Moving lengths shrink.", "运动的长度缩短。") },
    ],
    reason: t("$\\sqrt{1 - v^2/c^2} \\to 0$: **approaches zero**.", "$\\sqrt{1 - v^2/c^2} \\to 0$：**趋近于零**。"),
  },
  {
    q: t(
      "A moving ship's length is measured from the Earth. To get a fair result, the positions of its two ends must be marked...",
      "在地球上测量运动飞船的长度，两端的位置必须……",
    ),
    a: t("At the same time in the Earth's frame", "在地球参考系中同时记录"),
    wrong: [
      { text: t("One after the other, a second apart", "先后相隔一秒记录"), why: t("The ship moves in between.", "这期间飞船移动了。") },
      {
        text: t("At the same time in the ship's frame", "在飞船参考系中同时记录"),
        why: t("Those are not simultaneous for the Earth.", "那在地球上不同时。"),
      },
    ],
    reason: t(
      "Length contraction is tied to simultaneity: **at the same time in the Earth's frame**.",
      "长度收缩与同时的相对性相联系：**在地球参考系中同时记录**。",
    ),
  },
];

/** lengthContraction teaches that moving lengths contract along the motion, with l = l₀√(1 − v²/c²). */
export const lengthContraction: TopicDef = {
  id: "length-contraction",
  title: t("Length Contraction", "长度收缩"),
  summary: t(
    "Use l = l₀√(1 − v²/c²) to find contracted and proper lengths and the speed, and say which lengths contract and for whom.",
    "用 l = l₀√(1 − v²/c²) 求收缩长度、固有长度和速度，并判断哪些长度收缩、对谁收缩。",
  ),
  strand: "modern",
  prerequisites: ["time-dilation"],
  encompasses: [{ topic: "time-dilation", weight: 0.2 }],
  intro: t(
    `If moving clocks run slow, something must happen to lengths too. A muon crossing the atmosphere lives longer in the Earth's frame; in the muon's own frame its life is short, so the atmosphere rushing past must be thinner.

So it is: a body moving past you is shorter along its motion than at rest, by the same factor $\\sqrt{1 - v^2/c^2}$ that slows its clocks.

In this lesson we calculate length contraction and see which lengths it affects.`,
    `既然运动的钟变慢，长度也一定有所变化。μ 子穿过大气层，在地球参考系中寿命延长了；而在 μ 子自己的参考系中寿命很短，那么迎面飞过的大气层就一定变薄了。

事实正是如此：从你身边运动过去的物体，沿运动方向的长度比静止时短，收缩的因子与钟变慢的因子 $\\sqrt{1 - v^2/c^2}$ 相同。

这节课计算长度收缩，并看看它影响哪些长度。`,
  ),
  knowledgePoints: [
    lengthKP,
    bank(
      "which-lengths-contract",
      t("Which lengths contract", "哪些长度收缩"),
      t(
        `- A body's **proper length** $l_0$ is measured where it is **at rest**; every frame in which it moves measures it **shorter**.
- Only the dimension **along** the motion contracts; widths across the motion stay the same.
- The effect is **mutual**: each of two frames finds the other's metre sticks shorter.
- To measure a moving length, mark both ends **at the same time** in your frame.

In the muon's frame, the atmosphere is contracted; in the Earth's frame, the muon's life is dilated. Both give the same result: it reaches the ground.

> **Watch out.** Contraction is not a squeezing of the body; it is a property of space and time.`,
        `- 物体的**固有长度** $l_0$ 是在它**静止**的参考系中测得的；在它运动的任何参考系中测得的长度都**更短**。
- 只有**沿运动方向**的尺寸收缩，垂直于运动方向的尺寸不变。
- 这个效应是**相互的**：两个参考系都认为对方的尺变短了。
- 测量运动物体的长度，要在自己的参考系中**同时**记录两端的位置。

在 μ 子的参考系中，大气层收缩了；在地球参考系中，μ 子的寿命延长了。两种看法得出同一结果：它能到达地面。

> **注意。** 收缩不是物体被挤压，而是时空本身的性质。`,
      ),
      contractBank,
      t("Moving lengths contract along the motion only.", "运动的长度只沿运动方向收缩。"),
    ),
    bank(
      "relativistic-space-and-time",
      t("The relativistic view of space and time", "相对论时空观"),
      t(
        `Newtonian mechanics holds that time and length are **absolute**, the same for every observer. Special relativity replaces this with a view in which they depend on the observer's motion:

- **simultaneity** at different places is relative;
- **moving clocks run slow**: $\\Delta t = \\dfrac{\\Delta\\tau}{\\sqrt{1 - v^2/c^2}}$;
- **moving lengths contract**: $l = l_0\\sqrt{1 - v^2/c^2}$.

All three follow from the constancy of $c$, and all three are tiny at everyday speeds.

> **Watch out.** These are effects of measurement between frames, not of faulty clocks or rulers.`,
        `牛顿力学认为时间和长度是**绝对的**，对所有观察者都一样。狭义相对论代之以与观察者运动有关的时空观：

- 不同地点的**同时**是相对的；
- **运动的钟变慢**：$\\Delta t = \\dfrac{\\Delta\\tau}{\\sqrt{1 - v^2/c^2}}$；
- **运动的尺缩短**：$l = l_0\\sqrt{1 - v^2/c^2}$。

三者都由光速不变推出，在日常速度下都极小。

> **注意。** 这些是不同参考系之间测量的效应，不是钟或尺出了毛病。`,
      ),
      [
        ...properBank.slice(0, 2),
        ...contractBank.slice(5, 7),
        ...simultaneityBank.slice(4, 6),
        ...postulateBank.slice(8, 10),
        ...properBank.slice(5, 6),
        ...contractBank.slice(8, 9),
      ],
      t("Time and length depend on the frame; c does not.", "时间和长度与参考系有关，光速与参考系无关。"),
    ),
  ],
};

// The limits of Newtonian mechanics

type Theory = "newton" | "relativity" | "quantum";
const theoryCategories: Record<Theory, Category> = {
  newton: {
    name: t("Newtonian mechanics is enough", "牛顿力学就足够"),
    not: t("Ask: is it near c, or on the scale of atoms?", "想一想：速度是否接近光速，尺度是否是原子级？"),
  },
  relativity: {
    name: t("Relativity is needed", "需要相对论"),
    not: t("Ask: is it near c, or on the scale of atoms?", "想一想：速度是否接近光速，尺度是否是原子级？"),
  },
  quantum: {
    name: t("Quantum mechanics is needed", "需要量子力学"),
    not: t("Ask: is it near c, or on the scale of atoms?", "想一想：速度是否接近光速，尺度是否是原子级？"),
  },
};
const theoryCases: readonly Case<Theory>[] = [
  {
    q: t("Working out the path of a thrown basketball. Which theory?", "计算投出的篮球的运动轨迹，用哪种理论？"),
    k: "newton",
    reason: t("Slow and large: **Newtonian mechanics is enough**.", "低速、宏观：**牛顿力学就足够**。"),
  },
  {
    q: t(
      "Describing protons racing round a large collider at 0.999c. Which theory?",
      "描述在大型对撞机中以 0.999c 运动的质子，用哪种理论？",
    ),
    k: "relativity",
    reason: t("Near c: **relativity is needed**.", "接近光速：**需要相对论**。"),
  },
  {
    q: t("Explaining the light given out by hydrogen atoms. Which theory?", "解释氢原子发出的光，用哪种理论？"),
    k: "quantum",
    reason: t("Atomic scale: **quantum mechanics is needed**.", "原子尺度：**需要量子力学**。"),
  },
  {
    q: t("Planning a car's braking distance. Which theory?", "计算汽车的刹车距离，用哪种理论？"),
    k: "newton",
    reason: t("Everyday speeds: **Newtonian mechanics is enough**.", "日常速度：**牛顿力学就足够**。"),
  },
  {
    q: t(
      "Explaining why fast muons from the upper atmosphere reach the ground. Which theory?",
      "解释高空的高速 μ 子为什么能到达地面，用哪种理论？",
    ),
    k: "relativity",
    reason: t("Time dilation near c: **relativity is needed**.", "接近光速时的时间延缓：**需要相对论**。"),
  },
  {
    q: t("Explaining how electrons behave in a semiconductor chip. Which theory?", "解释电子在半导体芯片中的行为，用哪种理论？"),
    k: "quantum",
    reason: t("Electrons in solids: **quantum mechanics is needed**.", "固体中的电子：**需要量子力学**。"),
  },
  {
    q: t("Launching a satellite into low orbit at 7.9 km/s. Which theory?", "以 7.9 km/s 发射近地卫星，用哪种理论？"),
    k: "newton",
    reason: t("7.9 km/s is tiny compared with c: **Newtonian mechanics is enough**.", "7.9 km/s 远小于光速：**牛顿力学就足够**。"),
  },
  {
    q: t("Calculating the energy of electrons accelerated to 0.95c. Which theory?", "计算被加速到 0.95c 的电子的能量，用哪种理论？"),
    k: "relativity",
    reason: t("Near c: **relativity is needed**.", "接近光速：**需要相对论**。"),
  },
  {
    q: t(
      "Explaining why an electron passed through a crystal makes a diffraction pattern. Which theory?",
      "解释电子穿过晶体产生衍射图样，用哪种理论？",
    ),
    k: "quantum",
    reason: t("Wave behaviour of particles: **quantum mechanics is needed**.", "粒子的波动性：**需要量子力学**。"),
  },
  {
    q: t("Designing a bridge to carry lorries. Which theory?", "设计能通行卡车的桥梁，用哪种理论？"),
    k: "newton",
    reason: t("Large and slow: **Newtonian mechanics is enough**.", "宏观、低速：**牛顿力学就足够**。"),
  },
  {
    q: t("Correcting the clocks of GPS satellites for their motion. Which theory?", "修正 GPS 卫星的钟因运动产生的偏差，用哪种理论？"),
    k: "relativity",
    reason: t("The tiny time effects matter here: **relativity is needed**.", "此处微小的时间效应很重要：**需要相对论**。"),
  },
  {
    q: t("Explaining the photoelectric effect. Which theory?", "解释光电效应，用哪种理论？"),
    k: "quantum",
    reason: t("Light in quanta: **quantum mechanics is needed**.", "光的量子性：**需要量子力学**。"),
  },
];

const lagCases: readonly { what: Text; v: string; time: string; unit: string }[] = [
  { what: t("A satellite in low orbit", "一颗近地卫星"), v: "7.9e3", time: "1", unit: "d" },
  { what: t("The Earth in its orbit round the Sun", "绕太阳公转的地球"), v: "3.0e4", time: "1", unit: "d" },
  { what: t("A jet airliner", "一架喷气客机"), v: "250", time: "10", unit: "h" },
  { what: t("A GPS satellite", "一颗 GPS 卫星"), v: "3.9e3", time: "1", unit: "d" },
  { what: t("A high-speed train", "一列高铁"), v: "100", time: "5", unit: "h" },
  { what: t("A space probe", "一个空间探测器"), v: "1.5e4", time: "30", unit: "d" },
  { what: t("A satellite in low orbit", "一颗近地卫星"), v: "7.9e3", time: "10", unit: "d" },
  { what: t("A rifle bullet", "一颗步枪子弹"), v: "900", time: "1", unit: "h" },
  { what: t("A rocket leaving the Earth", "一枚脱离地球的火箭"), v: "1.12e4", time: "1", unit: "d" },
  { what: t("The Sun in its orbit round the galaxy", "绕银河系中心运动的太阳"), v: "2.3e5", time: "1", unit: "d" },
  { what: t("A jet airliner", "一架喷气客机"), v: "250", time: "1", unit: "d" },
  { what: t("A space station", "一个空间站"), v: "7.7e3", time: "1", unit: "d" },
];

const lagKP: KnowledgePointDef = {
  id: "tiny-relativistic-effects",
  title: t("How small relativity is at everyday speeds", "低速下相对论效应有多小"),
  explanation: t(
    `When $v \\ll c$, the root is nearly 1: $\\dfrac{1}{\\sqrt{1 - v^2/c^2}} \\approx 1 + \\dfrac{v^2}{2c^2}$. So over a time $t$, a clock moving at $v$ falls behind a clock at rest by about

$$\\Delta \\approx \\frac{v^2}{2c^2}\\,t.$$

Even for a satellite at $7.9\\ \\mathrm{km/s}$ this is about 30 microseconds a day: tiny for people, important for satellite navigation.

> **Watch out.** Use seconds for $t$ and metres per second for $v$; one day is $86\\,400\\ \\mathrm{s}$.`,
    `当 $v \\ll c$ 时，根式几乎等于 1：$\\dfrac{1}{\\sqrt{1 - v^2/c^2}} \\approx 1 + \\dfrac{v^2}{2c^2}$。所以在时间 $t$ 内，以速度 $v$ 运动的钟比静止的钟大约慢

$$\\Delta \\approx \\frac{v^2}{2c^2}\\,t。$$

即使是速度为 $7.9\\ \\mathrm{km/s}$ 的卫星，每天也只慢约 30 微秒：对人来说微不足道，对卫星导航却很重要。

> **注意。** $t$ 用秒，$v$ 用米每秒；一天是 $86\\,400\\ \\mathrm{s}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(lagCases);
    const v = n(c.v);
    const secs = n(c.time).mul(n(c.unit === "d" ? 86400 : 3600));
    const lag = v.mul(v).div(n(2).mul(C).mul(C)).mul(secs);
    const span =
      c.unit === "d"
        ? t(`${c.time} day${c.time === "1" ? "" : "s"}`, `${c.time} 天`)
        : t(`${c.time} hour${c.time === "1" ? "" : "s"}`, `${c.time} 小时`);
    return quantityProblem({
      prompt: t(
        `${c.what.en} moves at about $${qty(v, "m/s")}$. By about how much does a clock moving with it fall behind a clock at rest in ${span.en}? Use $\\Delta \\approx \\dfrac{v^2}{2c^2}t$ with $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$.`,
        `${c.what["zh-CN"]}的速度约为 $${qty(v, "m/s")}$。随它运动的钟在 ${span["zh-CN"]}内比静止的钟大约慢多少？用 $\\Delta \\approx \\dfrac{v^2}{2c^2}t$，取 $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$。`,
      ),
      answer: lag,
      unit: "s",
      sigFigs: 2,
      mistakes: [
        { value: v.mul(v).div(C.mul(C)).mul(secs), why: t("Remember the 2 in v²/(2c²).", "别忘了 v²/(2c²) 中的 2。") },
        { value: v.div(n(2).mul(C)).mul(secs), why: t("Square the ratio v/c.", "要把 v/c 平方。") },
      ],
      solution: withCheck(
        t(
          `$t = ${show(secs)}\\ \\mathrm{s}$, $\\dfrac{v^2}{2c^2} = \\dfrac{(${show(v)})^2}{2 \\times (3.0 \\times 10^8)^2} = ${show(v.mul(v).div(n(2).mul(C).mul(C)), 2)}$, so $\\Delta \\approx ${qty(lag, "s", 2)}$.`,
          `$t = ${show(secs)}\\ \\mathrm{s}$，$\\dfrac{v^2}{2c^2} = \\dfrac{(${show(v)})^2}{2 \\times (3.0 \\times 10^8)^2} = ${show(v.mul(v).div(n(2).mul(C).mul(C)), 2)}$，所以 $\\Delta \\approx ${qty(lag, "s", 2)}$。`,
        ),
        t("Far too small to notice in daily life. ✓", "小到日常生活中根本察觉不到。✓"),
      ),
    });
  },
};

const limitsBank: readonly Situation[] = [
  {
    q: t("Newtonian mechanics applies to...", "牛顿力学适用于……"),
    a: t("Large bodies moving slowly compared with light", "宏观、低速运动的物体"),
    wrong: [
      {
        text: t("All bodies at all speeds", "一切物体的一切运动"),
        why: t("It fails near c and for atoms.", "接近光速和原子尺度时不适用。"),
      },
      {
        text: t("Only bodies at rest", "只适用于静止的物体"),
        why: t("It describes motion very well at ordinary speeds.", "它能很好地描述一般速度的运动。"),
      },
    ],
    reason: t("**Large bodies moving slowly compared with light.**", "**宏观、低速运动的物体。**"),
  },
  {
    q: t("Does relativity prove Newtonian mechanics wrong?", "相对论证明牛顿力学是错误的吗？"),
    a: t("No, Newtonian mechanics is the low-speed limit of relativity", "不是，牛顿力学是相对论在低速下的特例"),
    wrong: [
      {
        text: t("Yes, it should no longer be used", "是，不应再使用它"),
        why: t("It works superbly at everyday speeds.", "在日常速度下它非常精确。"),
      },
      {
        text: t("No, the two are unrelated", "不是，二者毫无关系"),
        why: t("Relativity reduces to Newton at low speed.", "低速时相对论退化为牛顿力学。"),
      },
    ],
    reason: t("**No, Newtonian mechanics is the low-speed limit of relativity.**", "**不是，牛顿力学是相对论在低速下的特例。**"),
  },
  {
    q: t("When v ≪ c, the time-dilation formula gives Δt...", "当 v ≪ c 时，时间延缓公式给出的 Δt……"),
    a: t("Almost equal to Δτ, as Newton assumed", "几乎等于 Δτ，与牛顿的假设一致"),
    wrong: [
      { text: t("Much larger than Δτ", "远大于 Δτ"), why: t("The root is nearly 1.", "根式几乎等于 1。") },
      { text: t("Zero", "为零"), why: t("The interval stays about the same.", "时间间隔几乎不变。") },
    ],
    reason: t(
      "$\\sqrt{1 - v^2/c^2} \\approx 1$: **almost equal to Δτ, as Newton assumed**.",
      "$\\sqrt{1 - v^2/c^2} \\approx 1$：**几乎等于 Δτ，与牛顿的假设一致**。",
    ),
  },
  {
    q: t("Which phenomenon could Newtonian mechanics not explain?", "下列哪个现象牛顿力学无法解释？"),
    a: t("The slow turning of Mercury's orbit by an extra 43 arcseconds a century", "水星轨道近日点每世纪多出 43 角秒的进动"),
    wrong: [
      { text: t("The orbit of the Moon round the Earth", "月球绕地球的运动"), why: t("Newton explained it.", "牛顿解释了它。") },
      { text: t("The tides", "潮汐"), why: t("Newton's gravity explains tides.", "牛顿引力能解释潮汐。") },
    ],
    reason: t(
      "General relativity accounts for it: **the slow turning of Mercury's orbit by an extra 43 arcseconds a century**.",
      "广义相对论解释了它：**水星轨道近日点每世纪多出 43 角秒的进动**。",
    ),
  },
  {
    q: t("For electrons inside an atom, Newtonian mechanics...", "对于原子中的电子，牛顿力学……"),
    a: t("Fails: quantum mechanics is needed", "不适用，需要量子力学"),
    wrong: [
      { text: t("Works perfectly", "完全适用"), why: t("Atoms would collapse in a Newtonian picture.", "按牛顿力学原子会塌缩。") },
      { text: t("Works if speeds are low", "速度低就适用"), why: t("The scale, not only the speed, matters.", "关键是尺度，不只是速度。") },
    ],
    reason: t("Microscopic scale: **fails: quantum mechanics is needed**.", "微观尺度：**不适用，需要量子力学**。"),
  },
  {
    q: t(
      "Near very massive bodies such as black holes, which theory replaces Newton's gravity?",
      "在黑洞等质量极大的天体附近，用什么理论代替牛顿引力？",
    ),
    a: t("General relativity", "广义相对论"),
    wrong: [
      { text: t("Special relativity", "狭义相对论"), why: t("Special relativity does not describe gravity.", "狭义相对论不描述引力。") },
      {
        text: t("Quantum mechanics", "量子力学"),
        why: t("Strong gravity is described by general relativity.", "强引力由广义相对论描述。"),
      },
    ],
    reason: t("Strong gravity: **general relativity**.", "强引力场：**广义相对论**。"),
  },
  {
    q: t("Why is Newtonian mechanics still taught and used?", "为什么现在还要学习和使用牛顿力学？"),
    a: t("It is simple and accurate for nearly all everyday and engineering problems", "它简单，并且对几乎所有日常和工程问题都足够精确"),
    wrong: [
      {
        text: t("Because it is exact in all cases", "因为它在任何情况下都精确"),
        why: t("It fails near c and at atomic scales.", "它在接近光速和原子尺度下不适用。"),
      },
      {
        text: t("Only out of tradition", "只是出于传统"),
        why: t("It is genuinely accurate within its range.", "它在适用范围内确实精确。"),
      },
    ],
    reason: t(
      "**It is simple and accurate for nearly all everyday and engineering problems.**",
      "**它简单，并且对几乎所有日常和工程问题都足够精确。**",
    ),
  },
  {
    q: t("A new theory that replaces an old one should...", "取代旧理论的新理论应当……"),
    a: t("Agree with the old theory where the old one worked", "在旧理论适用的范围内与旧理论一致"),
    wrong: [
      {
        text: t("Contradict the old theory everywhere", "处处与旧理论矛盾"),
        why: t("The old theory's successes are real.", "旧理论的成功是真实的。"),
      },
      {
        text: t("Have nothing to do with the old theory", "与旧理论毫无关系"),
        why: t("It must reproduce the old successes.", "它必须重现旧理论的成功。"),
      },
    ],
    reason: t(
      "The correspondence principle: **agree with the old theory where the old one worked**.",
      "对应原理：**在旧理论适用的范围内与旧理论一致**。",
    ),
  },
  {
    q: t("At what speeds does relativity begin to matter noticeably?", "速度达到多大时相对论效应才变得明显？"),
    a: t("A sizeable fraction of c, such as a tenth of it or more", "达到光速的相当一部分，比如十分之一以上"),
    wrong: [
      { text: t("Faster than sound", "超过声速"), why: t("That is still a millionth of c.", "那仍只是光速的百万分之一左右。") },
      {
        text: t("Any speed above walking pace", "超过步行速度"),
        why: t("The effect is then immeasurably small.", "那时效应小得无法测量。"),
      },
    ],
    reason: t(
      "At 0.1c the factor is 1.005: **a sizeable fraction of c, such as a tenth of it or more**.",
      "0.1c 时因子为 1.005：**达到光速的相当一部分，比如十分之一以上**。",
    ),
  },
  {
    q: t("Which statement about Newtonian mechanics is true?", "关于牛顿力学，下列说法正确的是……"),
    a: t("It has a range of validity, as every physical theory has", "它有自己的适用范围，任何物理理论都是如此"),
    wrong: [
      { text: t("It is wrong and has been abandoned", "它是错的，已被抛弃"), why: t("It is still used every day.", "它仍在日常中使用。") },
      {
        text: t("It applies without limit", "它的适用没有限制"),
        why: t("It fails at high speeds and small scales.", "高速和微观时它不适用。"),
      },
    ],
    reason: t("**It has a range of validity, as every physical theory has.**", "**它有自己的适用范围，任何物理理论都是如此。**"),
  },
];

/** limitsOfNewtonianMechanics teaches where Newtonian mechanics holds, and how small relativity is at everyday speeds. */
export const limitsOfNewtonianMechanics: TopicDef = {
  id: "limits-of-newtonian-mechanics",
  title: t("The Limits of Newtonian Mechanics", "牛顿力学的局限性"),
  summary: t(
    "Decide when Newtonian mechanics, relativity or quantum mechanics is needed, estimate how small relativistic effects are at everyday speeds, and explain how relativity contains Newton's mechanics.",
    "判断何时用牛顿力学、相对论或量子力学，估算低速下相对论效应的大小，并理解相对论如何包含牛顿力学。",
  ),
  strand: "modern",
  prerequisites: ["length-contraction"],
  encompasses: [],
  intro: t(
    `Newton's laws took people to the Moon. Yet they fail for protons in a collider and for electrons in an atom. How can a theory be so right and so wrong?

Every theory has a range. Newtonian mechanics is the low-speed, large-scale limit of relativity and quantum mechanics: where speeds are far below $c$ and bodies far larger than atoms, the new theories give Newton's answers to many decimal places.

In this lesson we find where that range ends and how small the corrections are inside it.`,
    `牛顿运动定律把人类送上了月球，但对于对撞机中的质子、原子中的电子却不再适用。一个理论怎么会既如此正确、又如此错误？

每个理论都有自己的适用范围。牛顿力学是相对论和量子力学在低速、宏观条件下的极限：只要速度远小于 $c$、物体远大于原子，新理论给出的答案与牛顿力学在很多位小数上都一致。

这节课找出这个范围的边界，并看看在范围之内修正有多小。`,
  ),
  knowledgePoints: [
    {
      id: "which-theory-applies",
      title: t("Which theory applies", "选用哪种理论"),
      explanation: t(
        `Choose the theory from the **speed** and the **scale**:

| Situation | Theory |
| :-- | :-- |
| large bodies, speeds far below $c$ | Newtonian mechanics |
| speeds near $c$, or very precise timing | relativity |
| atoms, electrons, light in quanta | quantum mechanics |

Strong gravity, near black holes, needs general relativity.

> **Watch out.** Even fast rockets and satellites, at about $10^{-5}c$, are well within Newton's range.`,
        `根据**速度**和**尺度**选择理论：

| 情况 | 理论 |
| :-- | :-- |
| 宏观物体，速度远小于 $c$ | 牛顿力学 |
| 速度接近 $c$，或需要极精确的计时 | 相对论 |
| 原子、电子、光的量子性 | 量子力学 |

黑洞附近的强引力场需要广义相对论。

> **注意。** 即使是高速的火箭和卫星，速度也只有约 $10^{-5}c$，完全在牛顿力学的范围内。`,
      ),
      generate: (rng) =>
        classify(
          rng,
          theoryCategories,
          theoryCases,
          t(
            "Newton for slow and large; relativity near c; quantum for atoms.",
            "低速宏观用牛顿力学；接近光速用相对论；原子尺度用量子力学。",
          ),
        ),
    },
    lagKP,
    bank(
      "range-of-newtonian-mechanics",
      t("The range of Newtonian mechanics", "牛顿力学的适用范围"),
      t(
        `Newtonian mechanics is accurate for **large** bodies moving **slowly** compared with light, in **gravity that is not too strong**. Beyond that:

- near $c$, special relativity is needed;
- at the scale of atoms, quantum mechanics;
- in very strong gravity, general relativity, which also explains the extra turning of Mercury's orbit.

A new theory does not throw away the old one: where the old one worked, the new one agrees with it (the **correspondence principle**). When $v \\ll c$, $\\sqrt{1 - v^2/c^2} \\approx 1$ and relativity gives Newton's results.

> **Watch out.** Newtonian mechanics is not wrong; it is limited.`,
        `牛顿力学适用于**宏观**、**低速**（远小于光速）、**引力不太强**的情况。超出这个范围：

- 接近光速，需要狭义相对论；
- 原子尺度，需要量子力学；
- 极强的引力场，需要广义相对论，它也解释了水星轨道的额外进动。

新理论不是抛弃旧理论：在旧理论适用的地方，新理论与它一致（**对应原理**）。当 $v \\ll c$ 时，$\\sqrt{1 - v^2/c^2} \\approx 1$，相对论给出牛顿力学的结果。

> **注意。** 牛顿力学不是错误的，而是有局限的。`,
      ),
      limitsBank,
      t("Newton holds for slow, large bodies in weak gravity.", "牛顿力学适用于低速、宏观、弱引力的情况。"),
    ),
  ],
};

// Energy conversion efficiency

const motorCases: readonly { what: Text; U: string; I: string; r: string }[] = [
  { what: t("A fan motor", "一台电风扇的电动机"), U: "220", I: "0.5", r: "20" },
  { what: t("A toy car's motor", "玩具车的电动机"), U: "6", I: "0.5", r: "2" },
  { what: t("A water pump's motor", "水泵的电动机"), U: "220", I: "5", r: "4" },
  { what: t("An electric bicycle's motor", "电动自行车的电动机"), U: "48", I: "5", r: "0.8" },
  { what: t("A drill's motor", "电钻的电动机"), U: "12", I: "3", r: "0.5" },
  { what: t("A washing machine's motor", "洗衣机的电动机"), U: "220", I: "2", r: "10" },
  { what: t("A crane's motor", "起重机的电动机"), U: "380", I: "20", r: "2" },
  { what: t("A small hoist's motor", "小型卷扬机的电动机"), U: "110", I: "4", r: "5" },
  { what: t("A hair dryer's fan motor", "吹风机的电动机"), U: "24", I: "1.5", r: "4" },
  { what: t("An electric car's motor", "电动汽车的电动机"), U: "400", I: "50", r: "0.4" },
  { what: t("A lift's motor", "电梯的电动机"), U: "380", I: "10", r: "3" },
  { what: t("A model boat's motor", "船模的电动机"), U: "9", I: "1", r: "1.5" },
];

const motorKP: KnowledgePointDef = {
  id: "efficiency-of-an-electric-motor",
  title: t("The efficiency of an electric motor", "电动机的效率"),
  explanation: t(
    `A motor running at voltage $U$ with current $I$ takes in power $P_{\\text{in}} = UI$. Its coils, of resistance $r$, turn $P_{\\text{heat}} = I^{2}r$ into heat; the rest becomes mechanical power:

$$P_{\\text{out}} = UI - I^{2}r, \\qquad \\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} = \\frac{UI - I^{2}r}{UI}.$$

> **Watch out.** For a turning motor $U \\ne Ir$: the current is not $U/r$, and $I^{2}r$ is only the heating.`,
    `电动机两端电压为 $U$、电流为 $I$ 时，输入功率 $P_{\\text{入}} = UI$。电阻为 $r$ 的线圈把 $P_{\\text{热}} = I^{2}r$ 转化为内能，其余转化为机械功率：

$$P_{\\text{出}} = UI - I^{2}r，\\qquad \\eta = \\frac{P_{\\text{出}}}{P_{\\text{入}}} = \\frac{UI - I^{2}r}{UI}。$$

> **注意。** 转动的电动机 $U \\ne Ir$：电流不等于 $U/r$，$I^{2}r$ 只是发热功率。`,
  ),
  generate(rng) {
    const c = rng.cycle(motorCases);
    const U = n(c.U);
    const I = n(c.I);
    const r = n(c.r);
    const pin = U.mul(I);
    const heat = I.mul(I).mul(r);
    const eta = pin.sub(heat).div(pin).mul(n(100));
    return quantityProblem({
      prompt: t(
        `${c.what.en} runs at $${qty(U, "V")}$ and draws $${qty(I, "A")}$. The resistance of its coils is $${qty(r, "Ω")}$. What is its efficiency?`,
        `${c.what["zh-CN"]}在 $${qty(U, "V")}$ 电压下工作，电流为 $${qty(I, "A")}$，线圈电阻为 $${qty(r, "Ω")}$。它的效率是多少？`,
      ),
      answer: eta,
      unit: "%",
      sigFigs: 3,
      mistakes: [
        {
          value: heat.div(pin).mul(n(100)),
          why: t("That is the share lost as heat; the useful share is the rest.", "这是发热损失的比例，有用的是其余部分。"),
        },
      ],
      solution: withCheck(
        t(
          `$P_{\\text{in}} = UI = ${qty(pin, "W")}$, $I^2r = ${qty(heat, "W")}$, so $\\eta = \\dfrac{${show(pin)} - ${show(heat)}}{${show(pin)}} = ${qty(eta, "%", 3)}$.`,
          `$P_{\\text{入}} = UI = ${qty(pin, "W")}$，$I^2r = ${qty(heat, "W")}$，所以 $\\eta = \\dfrac{${show(pin)} - ${show(heat)}}{${show(pin)}} = ${qty(eta, "%", 3)}$。`,
        ),
        t("Below 100%, as some energy always heats the coils. ✓", "小于 100%，线圈总会发热。✓"),
      ),
    });
  },
};

const liftCases: readonly { m: string; v: string; U: string; I: string }[] = [
  { m: "50", v: "0.4", U: "220", I: "1.2" },
  { m: "500", v: "0.5", U: "380", I: "8" },
  { m: "20", v: "1", U: "110", I: "2.5" },
  { m: "1000", v: "1.5", U: "380", I: "50" },
  { m: "2", v: "0.3", U: "12", I: "0.8" },
  { m: "200", v: "0.2", U: "220", I: "2.5" },
  { m: "800", v: "1", U: "400", I: "25" },
  { m: "5", v: "0.5", U: "24", I: "1.5" },
  { m: "300", v: "0.6", U: "380", I: "6" },
  { m: "100", v: "0.25", U: "220", I: "1.5" },
  { m: "1500", v: "2", U: "500", I: "80" },
  { m: "10", v: "0.8", U: "48", I: "2" },
];

const liftKP: KnowledgePointDef = {
  id: "efficiency-of-a-motor-lifting-a-load",
  title: t("A motor lifting a load", "电动机提升重物的效率"),
  explanation: t(
    `When a motor lifts a load of mass $m$ at steady speed $v$, the useful output is the rate of gaining potential energy, $P_{\\text{out}} = mgv$. With electrical input $UI$,

$$\\eta = \\frac{mgv}{UI}.$$

The rest of the input heats the coils and is lost to friction.

> **Watch out.** At steady speed the pull equals the weight $mg$; the useful power is that force times the speed.`,
    `电动机以恒定速度 $v$ 提升质量为 $m$ 的重物时，有用功率是重力势能增加的快慢，$P_{\\text{出}} = mgv$。输入电功率为 $UI$，所以

$$\\eta = \\frac{mgv}{UI}。$$

其余的输入能量使线圈发热，或因摩擦而损失。

> **注意。** 匀速提升时拉力等于重力 $mg$，有用功率等于这个力乘速度。`,
  ),
  generate(rng) {
    const c = rng.cycle(liftCases);
    const m = n(c.m);
    const v = n(c.v);
    const U = n(c.U);
    const I = n(c.I);
    const out = m.mul(n("9.8")).mul(v);
    const eta = out.div(U.mul(I)).mul(n(100));
    return quantityProblem({
      prompt: t(
        `A motor running at $${qty(U, "V")}$ draws $${qty(I, "A")}$ while it lifts a load of $${qty(m, "kg")}$ at a steady $${qty(v, "m/s")}$. What is the efficiency of the system? Take $g = 9.8\\ \\mathrm{m/s^2}$.`,
        `电动机在 $${qty(U, "V")}$ 电压下工作，电流为 $${qty(I, "A")}$，以 $${qty(v, "m/s")}$ 的速度匀速提升 $${qty(m, "kg")}$ 的重物。这个系统的效率是多少？取 $g = 9.8\\ \\mathrm{m/s^2}$。`,
      ),
      answer: eta,
      unit: "%",
      sigFigs: 3,
      mistakes: [
        { value: m.mul(v).div(U.mul(I)).mul(n(100)), why: t("The useful power is mgv: include g.", "有用功率是 mgv，别漏了 g。") },
      ],
      solution: withCheck(
        t(
          `$P_{\\text{out}} = mgv = ${show(m)} \\times 9.8 \\times ${show(v)} = ${qty(out, "W")}$, $P_{\\text{in}} = UI = ${qty(U.mul(I), "W")}$, so $\\eta = ${qty(eta, "%", 3)}$.`,
          `$P_{\\text{出}} = mgv = ${show(m)} \\times 9.8 \\times ${show(v)} = ${qty(out, "W")}$，$P_{\\text{入}} = UI = ${qty(U.mul(I), "W")}$，所以 $\\eta = ${qty(eta, "%", 3)}$。`,
        ),
        t("Below 100%. ✓", "小于 100%。✓"),
      ),
    });
  },
};

const kettleCases: readonly { what: Text; P: string; m: string; dT: string; time: string }[] = [
  { what: t("An electric kettle", "电热水壶"), P: "2000", m: "1", dT: "80", time: "180" },
  { what: t("An electric kettle", "电热水壶"), P: "1500", m: "1.5", dT: "75", time: "350" },
  { what: t("A water heater", "电热水器"), P: "3000", m: "50", dT: "30", time: "2400" },
  { what: t("An immersion heater", "浸入式加热器"), P: "500", m: "0.5", dT: "60", time: "300" },
  { what: t("An induction hob", "电磁炉"), P: "2100", m: "2", dT: "75", time: "330" },
  { what: t("A travel kettle", "旅行电热壶"), P: "800", m: "0.6", dT: "80", time: "280" },
  { what: t("A water heater", "电热水器"), P: "2000", m: "40", dT: "25", time: "2400" },
  { what: t("An electric kettle", "电热水壶"), P: "1800", m: "1.2", dT: "85", time: "260" },
  { what: t("A rice cooker", "电饭锅"), P: "700", m: "1", dT: "70", time: "500" },
  { what: t("A microwave oven", "微波炉"), P: "1000", m: "0.25", dT: "60", time: "100" },
  { what: t("An immersion heater", "浸入式加热器"), P: "1000", m: "2", dT: "40", time: "400" },
  { what: t("An induction hob", "电磁炉"), P: "1500", m: "3", dT: "50", time: "480" },
];

const kettleKP: KnowledgePointDef = {
  id: "efficiency-of-an-electric-heater",
  title: t("The efficiency of an electric heater", "电热器的效率"),
  explanation: t(
    `An electric heater of power $P$ running for time $t$ supplies $Pt$. The water takes in $Q = cm\\Delta T$, with $c = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot {}^{\\circ}C)}$ for water. So

$$\\eta = \\frac{cm\\Delta T}{Pt}.$$

The rest warms the kettle and escapes to the air.

> **Watch out.** Time in seconds: $Pt$ is in joules only if $t$ is.`,
    `功率为 $P$ 的电热器工作时间 $t$，消耗电能 $Pt$。水吸收的热量 $Q = cm\\Delta T$，水的比热容 $c = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot {}^{\\circ}C)}$。所以

$$\\eta = \\frac{cm\\Delta T}{Pt}。$$

其余的能量使壶体升温或散失到空气中。

> **注意。** 时间用秒，$Pt$ 才是焦耳。`,
  ),
  generate(rng) {
    const c = rng.cycle(kettleCases);
    const P = n(c.P);
    const m = n(c.m);
    const dT = n(c.dT);
    const time = n(c.time);
    const q = n(4200).mul(m).mul(dT);
    const eta = q.div(P.mul(time)).mul(n(100));
    return quantityProblem({
      prompt: t(
        `${c.what.en} rated $${qty(P, "W")}$ warms $${qty(m, "kg")}$ of water by $${qty(dT, "°C")}$ in $${qty(time, "s")}$. What is its efficiency? The specific heat capacity of water is $4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot {}^{\\circ}C)}$.`,
        `额定功率 $${qty(P, "W")}$ 的${c.what["zh-CN"]}用 $${qty(time, "s")}$ 把 $${qty(m, "kg")}$ 水的温度升高 $${qty(dT, "°C")}$。它的效率是多少？水的比热容为 $4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot {}^{\\circ}C)}$。`,
      ),
      answer: eta,
      unit: "%",
      sigFigs: 3,
      mistakes: [{ value: n(100).sub(eta), why: t("That is the share wasted.", "这是浪费的比例。") }],
      solution: withCheck(
        t(
          `$Q = cm\\Delta T = 4.2 \\times 10^3 \\times ${show(m)} \\times ${show(dT)} = ${qty(q, "J")}$, $Pt = ${qty(P.mul(time), "J")}$, so $\\eta = ${qty(eta, "%", 3)}$.`,
          `$Q = cm\\Delta T = 4.2 \\times 10^3 \\times ${show(m)} \\times ${show(dT)} = ${qty(q, "J")}$，$Pt = ${qty(P.mul(time), "J")}$，所以 $\\eta = ${qty(eta, "%", 3)}$。`,
        ),
        t("Below 100%, as some heat escapes. ✓", "小于 100%，部分热量散失了。✓"),
      ),
    });
  },
};

/** energyConversionEfficiency teaches the efficiency of energy conversion in motors and electric heaters. */
export const energyConversionEfficiency: TopicDef = {
  id: "energy-conversion-efficiency",
  title: t("Efficiency of Energy Conversion", "能量转化的效率"),
  summary: t(
    "Find the efficiency of motors from UI and I²r, of a motor lifting a load from mgv/UI, and of electric heaters from cmΔT/(Pt).",
    "由 UI 和 I²r 求电动机的效率，由 mgv/UI 求电动机提升重物的效率，由 cmΔT/(Pt) 求电热器的效率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["heating-effect-and-motors", "efficiency"],
  encompasses: [],
  intro: t(
    `Every appliance converts electrical energy into something we want, such as motion, lift or hot water, and some into something we do not want, mostly heat that slips away.

The **efficiency** is the useful output divided by the input. A large motor may reach 95%; a small toy motor, perhaps half that; a kettle loses some heat to its body and the air.

In this lesson we calculate the efficiency of motors and heaters.`,
    `每一种用电器都把电能转化为我们想要的形式，如运动、提升重物或热水，同时也有一部分转化为我们不想要的形式，主要是散失掉的内能。

**效率**是有用的输出除以输入。大型电动机的效率可达 95%；小玩具的电动机也许只有一半；电热水壶会把一部分热量传给壶体和空气。

这节课计算电动机和电热器的效率。`,
  ),
  knowledgePoints: [motorKP, liftKP, kettleKP],
};

// Energy dissipation and the direction of energy transfer

const dissipationBank: readonly Situation[] = [
  {
    q: t("A swinging pendulum slowly comes to rest. Where has its mechanical energy gone?", "摆动的单摆慢慢停下，它的机械能到哪里去了？"),
    a: t("Into internal energy of the air and the pivot, spread out", "转化为空气和悬点的内能，散失了"),
    wrong: [
      { text: t("It has been destroyed", "被消灭了"), why: t("Energy is conserved.", "能量是守恒的。") },
      { text: t("Into the pendulum's potential energy", "转化为单摆的势能"), why: t("It ends at the lowest point.", "它最后停在最低点。") },
    ],
    reason: t(
      "Energy is conserved but dissipated: **into internal energy of the air and the pivot, spread out**.",
      "能量守恒但耗散了：**转化为空气和悬点的内能，散失了**。",
    ),
  },
  {
    q: t("If energy is conserved, why do we speak of an energy crisis?", "既然能量守恒，为什么还会有能源危机？"),
    a: t("Useful energy is degraded into spread-out heat that is hard to use", "可利用的能量退化为难以利用的分散内能"),
    wrong: [
      { text: t("Energy is used up and disappears", "能量用掉就消失了"), why: t("Energy never disappears.", "能量不会消失。") },
      { text: t("Energy conservation is only approximate", "能量守恒只是近似成立"), why: t("It holds exactly.", "它严格成立。") },
    ],
    reason: t(
      "The quantity stays; the quality falls: **useful energy is degraded into spread-out heat that is hard to use**.",
      "数量不变，品质下降：**可利用的能量退化为难以利用的分散内能**。",
    ),
  },
  {
    q: t("Heat flows by itself...", "热量自发地……"),
    a: t("From a hotter body to a colder one", "从高温物体传向低温物体"),
    wrong: [
      {
        text: t("From a colder body to a hotter one", "从低温物体传向高温物体"),
        why: t("Only with work done, as in a fridge.", "只有外界做功才行，如冰箱。"),
      },
      { text: t("Either way equally", "两个方向都一样"), why: t("Heat transfer has a direction.", "热传递有方向性。") },
    ],
    reason: t(
      "**From a hotter body to a colder one**: energy transfer has a direction.",
      "**从高温物体传向低温物体**：能量传递具有方向性。",
    ),
  },
  {
    q: t(
      "A car brakes to a stop. Could the warmth of its brakes ever, by itself, set the car moving again?",
      "汽车刹车停下。刹车片上的内能能否自发地使汽车重新运动？",
    ),
    a: t("No, the conversion runs only one way by itself", "不能，这种转化自发地只能单向进行"),
    wrong: [
      {
        text: t("Yes, energy is conserved", "能，因为能量守恒"),
        why: t("Conservation allows it, but the second law forbids it.", "能量守恒允许，但热力学第二定律不允许。"),
      },
      {
        text: t("Yes, if the brakes are hot enough", "能，只要刹车片足够热"),
        why: t("Spread-out heat cannot gather back into motion by itself.", "分散的内能不能自发地重新集中成机械能。"),
      },
    ],
    reason: t(
      "Mechanical energy turns fully into heat, but not back: **no, the conversion runs only one way by itself**.",
      "机械能可以全部转化为内能，反过来却不能自发进行：**不能，这种转化自发地只能单向进行**。",
    ),
  },
  {
    q: t("Which form of energy is the most degraded, hardest to use again?", "哪种形式的能量品质最低，最难再利用？"),
    a: t("Internal energy of the surroundings at room temperature", "处于室温的环境的内能"),
    wrong: [
      { text: t("Electrical energy", "电能"), why: t("Electricity converts easily into other forms.", "电能很容易转化为其他形式。") },
      {
        text: t("Gravitational potential energy of water in a dam", "水库中水的重力势能"),
        why: t("It drives turbines easily.", "它很容易推动水轮机。"),
      },
    ],
    reason: t(
      "**Internal energy of the surroundings at room temperature**: spread out, with nothing colder to flow to.",
      "**处于室温的环境的内能**：分散，而且没有更冷的地方可以流去。",
    ),
  },
  {
    q: t("Can a machine have an efficiency of 100%?", "机械的效率能达到 100% 吗？"),
    a: t("No, some energy is always dissipated as heat", "不能，总有一部分能量耗散为内能"),
    wrong: [
      {
        text: t("Yes, with perfect design", "能，只要设计完美"),
        why: t("Friction and resistance can be reduced but never removed.", "摩擦和电阻只能减小，不能消除。"),
      },
      { text: t("Yes, for electric motors", "能，电动机可以"), why: t("Their coils still heat up.", "线圈仍会发热。") },
    ],
    reason: t("**No, some energy is always dissipated as heat.**", "**不能，总有一部分能量耗散为内能。**"),
  },
  {
    q: t("A refrigerator moves heat from its cold inside to the warm kitchen. This...", "冰箱把热量从冷的内部移到温暖的厨房，这……"),
    a: t("Needs electrical work to be done", "需要消耗电能做功"),
    wrong: [
      {
        text: t("Happens by itself", "是自发发生的"),
        why: t("Heat does not flow from cold to hot by itself.", "热量不会自发地从低温流向高温。"),
      },
      { text: t("Breaks the conservation of energy", "违反能量守恒"), why: t("Energy is still conserved.", "能量仍然守恒。") },
    ],
    reason: t("**Needs electrical work to be done**, as the second law requires.", "**需要消耗电能做功**，这是热力学第二定律的要求。"),
  },
  {
    q: t(
      "A drop of ink spreads through a glass of water. Will it ever gather back into a drop by itself?",
      "一滴墨水在一杯水中散开。它会自发地重新聚成一滴吗？",
    ),
    a: t("No, spreading out is the natural direction", "不会，散开是自然的方向"),
    wrong: [
      {
        text: t("Yes, if we wait long enough", "会，只要等足够久"),
        why: t("The chance is vanishingly small.", "这种可能性小到可以忽略。"),
      },
      {
        text: t("Yes, if the water is still", "会，只要水是静止的"),
        why: t("Stillness does not reverse diffusion.", "水静止也不能使扩散逆转。"),
      },
    ],
    reason: t(
      "Natural processes go towards disorder: **no, spreading out is the natural direction**.",
      "自然过程朝无序的方向进行：**不会，散开是自然的方向**。",
    ),
  },
  {
    q: t("Why do power stations waste so much energy as heat?", "发电厂为什么会有大量能量以内能形式浪费？"),
    a: t("A heat engine must give out heat to a cold sink", "热机必须向低温热源放出热量"),
    wrong: [
      {
        text: t("Because they are badly maintained", "因为维护不好"),
        why: t("Even a perfect engine must give out heat.", "即使是理想的热机也必须放热。"),
      },
      {
        text: t("Because electricity is hard to make", "因为电很难产生"),
        why: t("The limit comes from the second law.", "限制来自热力学第二定律。"),
      },
    ],
    reason: t(
      "By the second law, **a heat engine must give out heat to a cold sink**.",
      "由热力学第二定律，**热机必须向低温热源放出热量**。",
    ),
  },
  {
    q: t("Saving energy matters because...", "节约能源之所以重要，是因为……"),
    a: t("Each use degrades energy, and high-quality sources are limited", "每次使用都使能量品质降低，而高品质的能源是有限的"),
    wrong: [
      { text: t("Energy is destroyed when used", "能量用了就被消灭"), why: t("Energy is conserved.", "能量是守恒的。") },
      { text: t("It makes energy conservation hold", "这样才能使能量守恒"), why: t("It holds anyway.", "能量本来就守恒。") },
    ],
    reason: t(
      "**Each use degrades energy, and high-quality sources are limited.**",
      "**每次使用都使能量品质降低，而高品质的能源是有限的。**",
    ),
  },
];

const chainCases: readonly { what: Text; steps: readonly { name: Text; eta: string }[]; input: string }[] = [
  {
    what: t("A coal power station", "燃煤发电厂"),
    steps: [
      { name: t("boiler", "锅炉"), eta: "90" },
      { name: t("turbine", "汽轮机"), eta: "45" },
      { name: t("generator", "发电机"), eta: "95" },
    ],
    input: "1000",
  },
  {
    what: t("A hydroelectric station", "水电站"),
    steps: [
      { name: t("penstock", "压力管道"), eta: "95" },
      { name: t("turbine", "水轮机"), eta: "92" },
      { name: t("generator", "发电机"), eta: "96" },
    ],
    input: "500",
  },
  {
    what: t("A car", "汽车"),
    steps: [
      { name: t("engine", "发动机"), eta: "30" },
      { name: t("gearbox and axles", "变速箱和传动轴"), eta: "85" },
    ],
    input: "200",
  },
  {
    what: t("An electric car charged from the grid", "从电网充电的电动汽车"),
    steps: [
      { name: t("charger", "充电器"), eta: "90" },
      { name: t("battery", "电池"), eta: "95" },
      { name: t("motor", "电动机"), eta: "90" },
    ],
    input: "60",
  },
  {
    what: t("A wind farm", "风电场"),
    steps: [
      { name: t("rotor", "风轮"), eta: "45" },
      { name: t("gearbox", "齿轮箱"), eta: "95" },
      { name: t("generator", "发电机"), eta: "94" },
    ],
    input: "800",
  },
  {
    what: t("A lamp powered by a gas power station", "由燃气电站供电的灯"),
    steps: [
      { name: t("power station", "电站"), eta: "50" },
      { name: t("transmission lines", "输电线路"), eta: "92" },
      { name: t("LED lamp", "LED 灯"), eta: "40" },
    ],
    input: "100",
  },
  {
    what: t("A pumped-storage plant", "抽水蓄能电站"),
    steps: [
      { name: t("pumping", "抽水"), eta: "88" },
      { name: t("generating", "发电"), eta: "90" },
    ],
    input: "1200",
  },
  {
    what: t("A solar-powered water pump", "太阳能水泵"),
    steps: [
      { name: t("solar panel", "太阳能电池板"), eta: "20" },
      { name: t("motor", "电动机"), eta: "80" },
      { name: t("pump", "水泵"), eta: "70" },
    ],
    input: "50",
  },
  {
    what: t("An old incandescent lamp from a coal station", "由燃煤电站供电的老式白炽灯"),
    steps: [
      { name: t("power station", "电站"), eta: "35" },
      { name: t("transmission lines", "输电线路"), eta: "90" },
      { name: t("lamp", "白炽灯"), eta: "5" },
    ],
    input: "400",
  },
  {
    what: t("A nuclear power station", "核电站"),
    steps: [
      { name: t("reactor and steam generator", "反应堆和蒸汽发生器"), eta: "95" },
      { name: t("turbine", "汽轮机"), eta: "36" },
      { name: t("generator", "发电机"), eta: "98" },
    ],
    input: "3000",
  },
  {
    what: t("An electric train", "电力列车"),
    steps: [
      { name: t("substation", "变电站"), eta: "95" },
      { name: t("overhead line", "接触网"), eta: "93" },
      { name: t("traction motors", "牵引电机"), eta: "92" },
    ],
    input: "10",
  },
  {
    what: t("A hybrid car's engine charging its battery", "混合动力车发动机给电池充电"),
    steps: [
      { name: t("engine", "发动机"), eta: "35" },
      { name: t("generator", "发电机"), eta: "90" },
      { name: t("battery", "电池"), eta: "92" },
    ],
    input: "120",
  },
];

const chainKP: KnowledgePointDef = {
  id: "efficiency-of-an-energy-chain",
  title: t("The efficiency of an energy chain", "能量转化链的总效率"),
  explanation: t(
    `When energy passes through several stages, each passes on only its own fraction. The overall efficiency is the **product** of the stages' efficiencies:

$$\\eta = \\eta_1\\eta_2\\eta_3\\cdots$$

A power station of 40% feeding lines of 90% to a lamp of 40% delivers only $0.40 \\times 0.90 \\times 0.40 = 14\\%$ of the fuel's energy as light. At each stage the rest is dissipated, mostly as heat.

> **Watch out.** Multiply the efficiencies; do not add them or average them.`,
    `能量经过几个环节传递时，每一环节只传下自己那一部分。总效率等于各环节效率的**乘积**：

$$\\eta = \\eta_1\\eta_2\\eta_3\\cdots$$

效率为 40% 的电站经效率为 90% 的线路给效率为 40% 的灯供电，燃料的能量只有 $0.40 \\times 0.90 \\times 0.40 = 14\\%$ 变成光。每一环节其余的能量都耗散了，主要成为内能。

> **注意。** 各效率要相乘，不能相加或取平均。`,
  ),
  generate(rng) {
    const c = rng.cycle(chainCases);
    const etas = c.steps.map((s) => n(s.eta).div(n(100)));
    const eta = etas.reduce((a, b) => a.mul(b), n(1));
    const input = n(c.input);
    const out = input.mul(eta);
    const mean = etas.reduce((a, b) => a.add(b), n(0)).div(n(etas.length));
    const list = (lang: "en" | "zh-CN") => c.steps.map((s) => `${s.name[lang]} ${s.eta}%`).join(lang === "en" ? ", " : "，");
    return quantityProblem({
      prompt: t(
        `${c.what.en} takes in $${qty(input, "MW")}$. The efficiencies of its stages are: ${list("en")}. What useful power does it deliver at the end?`,
        `${c.what["zh-CN"]}的输入功率为 $${qty(input, "MW")}$，各环节的效率为：${list("zh-CN")}。最终输出的有用功率是多少？`,
      ),
      answer: out,
      unit: "MW",
      sigFigs: 3,
      mistakes: [
        { value: input.mul(mean), why: t("Multiply the efficiencies; do not average them.", "效率要相乘，不能取平均。") },
        {
          value: input.mul(etas[etas.length - 1] ?? n(1)),
          why: t("Every stage takes its share, not only the last.", "每一环节都有损失，不只是最后一个。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\eta = ${etas.map((e) => show(e)).join(" \\times ")} = ${show(eta, 3)}$, so $P = ${show(input)} \\times ${show(eta, 3)} = ${qty(out, "MW", 3)}$.`,
          `$\\eta = ${etas.map((e) => show(e)).join(" \\times ")} = ${show(eta, 3)}$，所以 $P = ${show(input)} \\times ${show(eta, 3)} = ${qty(out, "MW", 3)}$。`,
        ),
        t("Less than any single stage passes on. ✓", "比任何单个环节的输出比例都小。✓"),
      ),
    });
  },
};

const wasteCases: readonly { what: Text; P: string; eta: string; time: string; unit: string }[] = [
  { what: t("A motor", "一台电动机"), P: "1500", eta: "85", time: "2", unit: "h" },
  { what: t("A car engine", "汽车发动机"), P: "60000", eta: "30", time: "1", unit: "h" },
  { what: t("An LED lamp", "一盏 LED 灯"), P: "10", eta: "40", time: "5", unit: "h" },
  { what: t("A transformer", "一台变压器"), P: "50000", eta: "98", time: "10", unit: "h" },
  { what: t("A filament lamp", "一盏白炽灯"), P: "60", eta: "5", time: "3", unit: "h" },
  { what: t("A diesel generator", "柴油发电机"), P: "20000", eta: "40", time: "4", unit: "h" },
  { what: t("A laptop charger", "笔记本电脑充电器"), P: "65", eta: "88", time: "8", unit: "h" },
  { what: t("A fan", "一台电风扇"), P: "50", eta: "70", time: "6", unit: "h" },
  { what: t("A lift motor", "电梯电动机"), P: "8000", eta: "80", time: "30", unit: "min" },
  { what: t("A fluorescent lamp", "一盏荧光灯"), P: "20", eta: "20", time: "10", unit: "h" },
  { what: t("A water pump", "一台水泵"), P: "750", eta: "65", time: "45", unit: "min" },
  { what: t("An electric drill", "一把电钻"), P: "600", eta: "75", time: "15", unit: "min" },
];

const wasteKP: KnowledgePointDef = {
  id: "energy-dissipated-as-heat",
  title: t("Energy dissipated as heat", "耗散为内能的能量"),
  explanation: t(
    `By conservation of energy, whatever is not useful output is dissipated, mostly as heat:

$$E_{\\text{wasted}} = (1 - \\eta)E_{\\text{in}}, \\qquad E_{\\text{in}} = Pt.$$

A lamp of 5% efficiency is really a heater that also gives a little light.

> **Watch out.** Use $1 - \\eta$ for the wasted share, and seconds for the time if the answer is in joules.`,
    `由能量守恒，没有成为有用输出的能量都耗散了，主要成为内能：

$$E_{\\text{浪费}} = (1 - \\eta)E_{\\text{入}}，\\qquad E_{\\text{入}} = Pt。$$

效率只有 5% 的灯实际上是一个顺便发一点光的加热器。

> **注意。** 浪费的比例是 $1 - \\eta$；答案用焦耳时，时间要用秒。`,
  ),
  generate(rng) {
    const c = rng.cycle(wasteCases);
    const P = n(c.P);
    const eta = n(c.eta).div(n(100));
    const secs = n(c.time).mul(n(c.unit === "h" ? 3600 : 60));
    const ein = P.mul(secs);
    const waste = ein.mul(n(1).sub(eta));
    return quantityProblem({
      prompt: t(
        `${c.what.en} of input power $${qty(P, "W")}$ and efficiency $${c.eta}\\%$ runs for $${qty(n(c.time), c.unit)}$. How much energy does it dissipate as heat?`,
        `输入功率 $${qty(P, "W")}$、效率 $${c.eta}\\%$ 的${c.what["zh-CN"].replace(/^一(台|盏|把)/, "")}工作 $${qty(n(c.time), c.unit)}$。它耗散为内能的能量是多少？`,
      ),
      answer: waste,
      unit: "J",
      sigFigs: 3,
      mistakes: [
        { value: ein.mul(eta), why: t("That is the useful energy; the waste is the rest.", "这是有用的能量，浪费的是其余部分。") },
        { value: P.mul(n(c.time)).mul(n(1).sub(eta)), why: t("Convert the time to seconds.", "时间要换算成秒。") },
      ],
      solution: withCheck(
        t(
          `$E_{\\text{in}} = Pt = ${show(P)} \\times ${show(secs)} = ${qty(ein, "J", 3)}$, so $E_{\\text{wasted}} = (1 - ${show(eta)}) \\times ${show(ein, 3)} = ${qty(waste, "J", 3)}$.`,
          `$E_{\\text{入}} = Pt = ${show(P)} \\times ${show(secs)} = ${qty(ein, "J", 3)}$，所以 $E_{\\text{浪费}} = (1 - ${show(eta)}) \\times ${show(ein, 3)} = ${qty(waste, "J", 3)}$。`,
        ),
        t("Useful plus wasted equals the input. ✓", "有用的加上浪费的等于输入。✓"),
      ),
    });
  },
};

/** energyDissipationAndDirection teaches energy dissipation, the efficiency of energy chains, and the direction of energy transfer. */
export const energyDissipationAndDirection: TopicDef = {
  id: "energy-dissipation-and-direction",
  title: t("Energy Dissipation and Its Direction", "能量的耗散与方向性"),
  summary: t(
    "Find the energy dissipated as heat and the overall efficiency of a chain of conversions, and explain why energy is conserved yet degraded, and why its transfers have a direction.",
    "求耗散为内能的能量和多级转化的总效率，并解释为什么能量守恒却会退化，以及能量转化为什么具有方向性。",
  ),
  strand: "thermal",
  prerequisites: ["energy-conversion-efficiency", "second-law-and-heat-engines"],
  encompasses: [{ topic: "energy-conversion-efficiency", weight: 0.2 }],
  intro: t(
    `Energy is never destroyed, yet we keep needing more. The reason is that every conversion leaves some energy as heat spread through the surroundings, and spread-out heat is hard to use again.

A bouncing ball warms the floor and stops; the floor's warmth never throws the ball back up. Natural processes run in one direction, from concentrated energy to dissipated energy: the quantity stays, but its quality falls.

In this lesson we follow energy along chains of conversion and see why it degrades.`,
    `能量从不会被消灭，我们却总需要更多的能源。原因是每一次转化都有一部分能量变成散布在周围环境中的内能，而分散的内能很难再利用。

弹跳的皮球使地面变暖后停下来；地面的内能却从不会把皮球再弹起来。自然过程沿一个方向进行，从集中的能量变为耗散的能量：数量不变，品质却下降了。

这节课沿着能量转化链追踪能量，并理解它为什么会退化。`,
  ),
  knowledgePoints: [
    {
      id: "energy-is-conserved-but-degraded",
      title: t("Conserved but degraded", "守恒但品质下降"),
      explanation: t(
        `- **Energy is conserved**: in every process the total stays the same.
- **Energy is dissipated**: friction, resistance and heat loss turn useful forms into internal energy of the surroundings, spread out at a low temperature.
- **Energy transfers have a direction**: heat flows by itself only from hot to cold; mechanical energy turns fully into heat, but heat does not turn fully back by itself. This is the second law of thermodynamics.

So the energy crisis is a crisis of **quality**: high-grade sources such as fuels and falling water are limited, and each use degrades them.

> **Watch out.** Energy is never used up; it is used **down**.`,
        `- **能量守恒**：在任何过程中能量的总量保持不变。
- **能量耗散**：摩擦、电阻和散热使有用的能量变成周围环境的内能，分散在较低的温度下。
- **能量转化具有方向性**：热量只能自发地从高温物体传到低温物体；机械能可以全部转化为内能，内能却不能自发地全部转化回来。这就是热力学第二定律。

所以能源危机是能量**品质**的危机：燃料、高处的水等高品质的能源是有限的，每使用一次品质就下降一次。

> **注意。** 能量从不会“用完”，而是品质被“用低”了。`,
      ),
      generate: (rng) =>
        fromBank(rng, dissipationBank, t("Energy is conserved, but each transfer dissipates some.", "能量守恒，但每次转化都有耗散。")),
    },
    chainKP,
    wasteKP,
  ],
};

// Energy sources and sustainability

const pumpedCases: readonly { V: string; h: string; eta: string }[] = [
  { V: "1e6", h: "300", eta: "75" },
  { V: "5e6", h: "400", eta: "78" },
  { V: "2e5", h: "150", eta: "70" },
  { V: "8e6", h: "500", eta: "80" },
  { V: "3e6", h: "250", eta: "76" },
  { V: "1e7", h: "600", eta: "78" },
  { V: "5e5", h: "200", eta: "72" },
  { V: "2e6", h: "350", eta: "75" },
  { V: "4e6", h: "450", eta: "80" },
  { V: "6e5", h: "120", eta: "70" },
  { V: "1.5e7", h: "320", eta: "77" },
  { V: "9e5", h: "280", eta: "74" },
];

const pumpedKP: KnowledgePointDef = {
  id: "pumped-storage",
  title: t("Pumped storage", "抽水蓄能"),
  explanation: t(
    `A **pumped-storage** station stores electrical energy at night by pumping water up into a high reservoir, and releases it when demand peaks. Water of volume $V$ falling a height $h$ loses potential energy $\\rho Vgh$, with $\\rho = 1.0 \\times 10^{3}\\ \\mathrm{kg/m^3}$; the station turns a fraction $\\eta$ of it back into electricity:

$$E = \\eta\\rho Vgh.$$

One kilowatt-hour is $3.6 \\times 10^{6}\\ \\mathrm{J}$.

> **Watch out.** It does not create energy: it takes more in pumping than it gives back. Its value is in moving energy from times of low demand to times of high demand.`,
    `**抽水蓄能电站**在夜间用电低谷时把水抽到高处的水库中储存电能，在用电高峰时放水发电。体积为 $V$ 的水下落高度 $h$，减少的重力势能为 $\\rho Vgh$，$\\rho = 1.0 \\times 10^{3}\\ \\mathrm{kg/m^3}$；电站把其中 $\\eta$ 的比例转化为电能：

$$E = \\eta\\rho Vgh。$$

1 千瓦时等于 $3.6 \\times 10^{6}\\ \\mathrm{J}$。

> **注意。** 它并不产生能量：抽水时消耗的电能比发出的多。它的价值在于把能量从低谷时段转移到高峰时段。`,
  ),
  generate(rng) {
    const c = rng.cycle(pumpedCases);
    const V = n(c.V);
    const h = n(c.h);
    const eta = n(c.eta).div(n(100));
    const pe = n(1000).mul(V).mul(n("9.8")).mul(h);
    const e = pe.mul(eta).div(n("3.6e6"));
    return quantityProblem({
      prompt: t(
        `The upper reservoir of a pumped-storage station holds $${qty(V, "m^3")}$ of water, an average of $${qty(h, "m")}$ above the turbines. Generating converts $${c.eta}\\%$ of the water's potential energy into electricity. How many kilowatt-hours does it deliver when the reservoir is emptied? Take $g = 9.8\\ \\mathrm{m/s^2}$.`,
        `抽水蓄能电站的上水库储水 $${qty(V, "m^3")}$，平均比水轮机高 $${qty(h, "m")}$。发电时水的重力势能有 $${c.eta}\\%$ 转化为电能。把上水库的水放完，能发出多少千瓦时的电？取 $g = 9.8\\ \\mathrm{m/s^2}$。`,
      ),
      answer: e,
      unit: "kW·h",
      sigFigs: 3,
      mistakes: [
        { value: pe.div(n("3.6e6")), why: t("Only a fraction η becomes electricity.", "只有 η 的比例转化为电能。") },
        { value: pe.mul(eta).div(n(1000)), why: t("One kilowatt-hour is 3.6 × 10⁶ J.", "1 千瓦时等于 3.6 × 10⁶ J。") },
      ],
      solution: withCheck(
        t(
          `$\\rho Vgh = 1.0 \\times 10^3 \\times ${show(V)} \\times 9.8 \\times ${show(h)} = ${qty(pe, "J", 3)}$; $E = ${show(eta)} \\times ${show(pe, 3)} \\div (3.6 \\times 10^6) = ${qty(e, "kW·h", 3)}$.`,
          `$\\rho Vgh = 1.0 \\times 10^3 \\times ${show(V)} \\times 9.8 \\times ${show(h)} = ${qty(pe, "J", 3)}$；$E = ${show(eta)} \\times ${show(pe, 3)} \\div (3.6 \\times 10^6) = ${qty(e, "kW·h", 3)}$。`,
        ),
        t("Less than the water's potential energy. ✓", "小于水的重力势能。✓"),
      ),
    });
  },
};

const windCases: readonly { r: string; v: string; eta: string }[] = [
  { r: "40", v: "10", eta: "40" },
  { r: "50", v: "12", eta: "35" },
  { r: "20", v: "8", eta: "40" },
  { r: "60", v: "9", eta: "45" },
  { r: "10", v: "6", eta: "30" },
  { r: "45", v: "11", eta: "38" },
  { r: "30", v: "15", eta: "35" },
  { r: "80", v: "10", eta: "45" },
  { r: "35", v: "7", eta: "40" },
  { r: "55", v: "13", eta: "36" },
  { r: "25", v: "5", eta: "30" },
  { r: "70", v: "8", eta: "42" },
];

const windKP: KnowledgePointDef = {
  id: "wind-turbine-power",
  title: t("The power of a wind turbine", "风力发电机的功率"),
  explanation: t(
    `In time $t$, the air passing through blades of radius $r$ fills a cylinder of volume $\\pi r^{2}vt$, so its mass is $\\rho\\pi r^{2}vt$ and its kinetic energy $\\tfrac12\\rho\\pi r^{2}v^{3}t$. A turbine converting a fraction $\\eta$ gives

$$P = \\tfrac12\\eta\\rho\\pi r^{2}v^{3}, \\qquad \\rho \\approx 1.3\\ \\mathrm{kg/m^3}.$$

The power goes as the **cube** of the wind speed: twice the wind gives eight times the power.

> **Watch out.** Use the area $\\pi r^2$ swept by the blades, with the radius, the length of one blade.`,
    `在时间 $t$ 内，穿过半径为 $r$ 的风轮的空气构成体积为 $\\pi r^{2}vt$ 的圆柱，质量为 $\\rho\\pi r^{2}vt$，动能为 $\\tfrac12\\rho\\pi r^{2}v^{3}t$。风力发电机把其中 $\\eta$ 的比例转化为电能：

$$P = \\tfrac12\\eta\\rho\\pi r^{2}v^{3}，\\qquad \\rho \\approx 1.3\\ \\mathrm{kg/m^3}。$$

功率与风速的**三次方**成正比：风速加倍，功率变为 8 倍。

> **注意。** 面积用叶片扫过的 $\\pi r^2$，$r$ 是一片叶片的长度。`,
  ),
  generate(rng) {
    const c = rng.cycle(windCases);
    const r = n(c.r);
    const v = n(c.v);
    const eta = n(c.eta).div(n(100));
    const P = eta.mul(n("1.3")).mul(decimal(Math.PI)).mul(r.pow(2)).mul(v.pow(3)).div(n(2)).div(n(1000));
    return quantityProblem({
      prompt: t(
        `A wind turbine has blades $${qty(r, "m")}$ long and converts $${c.eta}\\%$ of the wind's kinetic energy into electricity. What is its electrical power, in kilowatts, in a wind of $${qty(v, "m/s")}$? Take the density of air as $1.3\\ \\mathrm{kg/m^3}$.`,
        `风力发电机的叶片长 $${qty(r, "m")}$，能把风的动能的 $${c.eta}\\%$ 转化为电能。风速为 $${qty(v, "m/s")}$ 时，它的电功率是多少千瓦？空气密度取 $1.3\\ \\mathrm{kg/m^3}$。`,
      ),
      answer: P,
      unit: "kW",
      sigFigs: 3,
      mistakes: [
        {
          value: P.div(v),
          why: t("The mass of air per second also grows with v: P goes as v³.", "每秒的空气质量也与 v 成正比：P 与 v³ 成正比。"),
        },
        { value: P.div(eta), why: t("Only a fraction η becomes electricity.", "只有 η 的比例转化为电能。") },
      ],
      solution: withCheck(
        t(
          `$P = \\tfrac12\\eta\\rho\\pi r^2v^3 = \\tfrac12 \\times ${show(eta)} \\times 1.3 \\times \\pi \\times ${show(r)}^2 \\times ${show(v)}^3 = ${qty(P, "kW", 3)}$.`,
          `$P = \\tfrac12\\eta\\rho\\pi r^2v^3 = \\tfrac12 \\times ${show(eta)} \\times 1.3 \\times \\pi \\times ${show(r)}^2 \\times ${show(v)}^3 = ${qty(P, "kW", 3)}$。`,
        ),
        t("Large turbines give hundreds to thousands of kilowatts. ✓", "大型风力发电机的功率为几百到几千千瓦。✓"),
      ),
    });
  },
};

const solarCases: readonly { I: string; A: string; eta: string; hours: string }[] = [
  { I: "1000", A: "20", eta: "20", hours: "5" },
  { I: "800", A: "10", eta: "18", hours: "4" },
  { I: "1000", A: "1.6", eta: "22", hours: "6" },
  { I: "600", A: "30", eta: "15", hours: "3" },
  { I: "900", A: "50", eta: "20", hours: "5" },
  { I: "1000", A: "8", eta: "17", hours: "4.5" },
  { I: "700", A: "15", eta: "21", hours: "5" },
  { I: "1000", A: "100", eta: "19", hours: "6" },
  { I: "500", A: "12", eta: "16", hours: "3" },
  { I: "850", A: "25", eta: "23", hours: "5.5" },
  { I: "950", A: "4", eta: "20", hours: "4" },
  { I: "750", A: "40", eta: "18", hours: "4" },
];

const solarKP: KnowledgePointDef = {
  id: "solar-panel-output",
  title: t("The output of solar panels", "太阳能电池板的输出"),
  explanation: t(
    `Sunlight brings power per unit area, its **intensity** $I$, up to about $1000\\ \\mathrm{W/m^2}$ at the ground. Panels of area $A$ and efficiency $\\eta$ give

$$P = \\eta IA, \\qquad E = Pt.$$

Energy for a day uses the number of hours of full sunshine it is equal to; divide watt-hours by 1000 for kilowatt-hours.

> **Watch out.** Sunshine varies through the day and the year, and stops at night: solar power needs storage.`,
    `阳光照射到单位面积上的功率叫**辐照强度** $I$，在地面最大约为 $1000\\ \\mathrm{W/m^2}$。面积为 $A$、效率为 $\\eta$ 的电池板输出

$$P = \\eta IA，\\qquad E = Pt。$$

一天的电能按相当于满日照的小时数计算；瓦时除以 1000 得千瓦时。

> **注意。** 日照随时刻和季节变化，夜间没有：太阳能发电需要储能。`,
  ),
  generate(rng) {
    const c = rng.cycle(solarCases);
    const I = n(c.I);
    const A = n(c.A);
    const eta = n(c.eta).div(n(100));
    const hours = n(c.hours);
    const e = eta.mul(I).mul(A).mul(hours).div(n(1000));
    return quantityProblem({
      prompt: t(
        `Solar panels with a total area of $${qty(A, "m^2")}$ and an efficiency of $${c.eta}\\%$ receive sunlight of intensity $${qty(I, "W/m^2")}$ for the equivalent of $${qty(hours, "h")}$ a day. How many kilowatt-hours do they produce in a day?`,
        `总面积 $${qty(A, "m^2")}$、效率 $${c.eta}\\%$ 的太阳能电池板，每天接受辐照强度为 $${qty(I, "W/m^2")}$ 的阳光，相当于 $${qty(hours, "h")}$。它们一天发电多少千瓦时？`,
      ),
      answer: e,
      unit: "kW·h",
      sigFigs: 3,
      mistakes: [
        { value: I.mul(A).mul(hours).div(n(1000)), why: t("Only a fraction η becomes electricity.", "只有 η 的比例转化为电能。") },
        { value: eta.mul(I).mul(A).div(n(1000)), why: t("Multiply by the hours of sunshine.", "还要乘日照小时数。") },
      ],
      solution: withCheck(
        t(
          `$P = \\eta IA = ${show(eta)} \\times ${show(I)} \\times ${show(A)} = ${qty(eta.mul(I).mul(A), "W")}$, so $E = Pt = ${qty(e, "kW·h", 3)}$.`,
          `$P = \\eta IA = ${show(eta)} \\times ${show(I)} \\times ${show(A)} = ${qty(eta.mul(I).mul(A), "W")}$，所以 $E = Pt = ${qty(e, "kW·h", 3)}$。`,
        ),
        t("A home uses about 5 to 15 kWh a day. ✓", "一户家庭每天用电约 5 到 15 千瓦时。✓"),
      ),
    });
  },
};

const environmentBank: readonly Situation[] = [
  {
    q: t(
      "Why do wind and solar farms need energy storage, such as pumped storage or batteries?",
      "风电场和光伏电站为什么需要抽水蓄能或电池等储能设施？",
    ),
    a: t("Their output varies with the weather and the time of day", "它们的输出随天气和昼夜变化"),
    wrong: [
      { text: t("Their efficiency is 100%", "它们的效率是 100%"), why: t("It is far lower.", "远低于 100%。") },
      { text: t("They make too much pollution", "它们污染太大"), why: t("They make almost none while running.", "运行时几乎没有污染。") },
    ],
    reason: t(
      "**Their output varies with the weather and the time of day**, but demand does not follow it.",
      "**它们的输出随天气和昼夜变化**，而用电需求并不随之变化。",
    ),
  },
  {
    q: t("Burning fossil fuels harms the environment mainly by...", "燃烧化石燃料对环境的主要危害是……"),
    a: t("Releasing carbon dioxide and pollutants", "排放二氧化碳和污染物"),
    wrong: [
      { text: t("Destroying energy", "消灭能量"), why: t("Energy is conserved.", "能量是守恒的。") },
      { text: t("Cooling the atmosphere", "使大气变冷"), why: t("CO₂ warms it.", "二氧化碳使大气变暖。") },
    ],
    reason: t(
      "**Releasing carbon dioxide and pollutants**, which warm the climate and harm health.",
      "**排放二氧化碳和污染物**，导致气候变暖并危害健康。",
    ),
  },
  {
    q: t("Which is a renewable source of energy?", "下列哪种是可再生能源？"),
    a: t("Wind", "风能"),
    wrong: [
      { text: t("Natural gas", "天然气"), why: t("It took millions of years to form.", "它要几百万年才能形成。") },
      { text: t("Uranium", "铀"), why: t("Its ore is limited.", "铀矿是有限的。") },
    ],
    reason: t("Driven by sunlight without end: **wind**.", "由太阳不断驱动：**风能**。"),
  },
  {
    q: t("A nuclear power station's main environmental advantage is that it...", "核电站在环境方面的主要优点是……"),
    a: t("Emits almost no carbon dioxide while running", "运行时几乎不排放二氧化碳"),
    wrong: [
      { text: t("Produces no waste at all", "完全没有废物"), why: t("Its spent fuel is radioactive.", "它的乏燃料有放射性。") },
      { text: t("Uses a renewable fuel", "使用可再生燃料"), why: t("Uranium is not renewable.", "铀不可再生。") },
    ],
    reason: t(
      "**Emits almost no carbon dioxide while running**, though its waste must be stored safely.",
      "**运行时几乎不排放二氧化碳**，但其废料必须安全储存。",
    ),
  },
  {
    q: t("Almost all our energy sources come in the end from...", "我们几乎所有的能源归根到底来自……"),
    a: t("The Sun", "太阳"),
    wrong: [
      { text: t("The Earth's core", "地心"), why: t("Only geothermal energy does.", "只有地热能来自地球内部。") },
      { text: t("The Moon", "月球"), why: t("Only tidal energy owes much to the Moon.", "只有潮汐能主要与月球有关。") },
    ],
    reason: t(
      "Fossil fuels, wind, water and biomass all store sunlight: **the Sun**.",
      "化石燃料、风能、水能、生物质能都储存着太阳能：**太阳**。",
    ),
  },
  {
    q: t("Why does the wind turbine's power depend so strongly on the site chosen?", "为什么风力发电机的功率与选址关系很大？"),
    a: t("Power goes as the cube of the wind speed", "功率与风速的三次方成正比"),
    wrong: [
      {
        text: t("Power goes as the wind speed", "功率与风速成正比"),
        why: t("The air's mass per second also grows with v.", "每秒的空气质量也随 v 增大。"),
      },
      { text: t("Air density varies greatly", "空气密度变化很大"), why: t("It varies only a little.", "它变化很小。") },
    ],
    reason: t("$P \\propto v^3$: **power goes as the cube of the wind speed**.", "$P \\propto v^3$：**功率与风速的三次方成正比**。"),
  },
  {
    q: t("What is sustainable development in energy?", "能源方面的可持续发展是指什么？"),
    a: t(
      "Meeting today's needs without harming the ability of future generations to meet theirs",
      "既满足当代人的需要，又不损害后代满足其需要的能力",
    ),
    wrong: [
      { text: t("Using as much energy as possible now", "现在尽量多用能源"), why: t("That harms later generations.", "那会损害后代。") },
      { text: t("Using no energy at all", "完全不用能源"), why: t("Society needs energy.", "社会需要能源。") },
    ],
    reason: t(
      "**Meeting today's needs without harming the ability of future generations to meet theirs.**",
      "**既满足当代人的需要，又不损害后代满足其需要的能力。**",
    ),
  },
  {
    q: t("Which change most improves the sustainability of a country's electricity?", "下列哪项最能提高一个国家电力的可持续性？"),
    a: t("Replacing coal stations with renewables plus storage", "用可再生能源加储能取代燃煤电站"),
    wrong: [
      { text: t("Building more coal stations", "多建燃煤电站"), why: t("Coal emits the most CO₂.", "煤炭排放的二氧化碳最多。") },
      {
        text: t("Raising transmission voltages only", "只提高输电电压"),
        why: t("That saves a little but leaves the source unchanged.", "那只能节约一点，能源结构没有变。"),
      },
    ],
    reason: t("**Replacing coal stations with renewables plus storage.**", "**用可再生能源加储能取代燃煤电站。**"),
  },
  {
    q: t("Hydroelectric dams make clean electricity, but they can...", "水电站发电清洁，但可能……"),
    a: t("Flood land and disturb rivers and the life in them", "淹没土地，影响河流和其中的生物"),
    wrong: [
      {
        text: t("Release large amounts of CO₂ while running", "运行时排放大量二氧化碳"),
        why: t("They emit very little while running.", "运行时排放很少。"),
      },
      { text: t("Run out of water for ever", "永远用完水"), why: t("Rain refills them.", "雨水会补充。") },
    ],
    reason: t("**Flood land and disturb rivers and the life in them.**", "**淹没土地，影响河流和其中的生物。**"),
  },
  {
    q: t("Why do engineers raise efficiency even for renewable energy?", "即使是可再生能源，工程师为什么还要提高效率？"),
    a: t("Less equipment, land and material is needed for the same useful output", "产生同样多的有用能量，所需的设备、土地和材料更少"),
    wrong: [
      {
        text: t("Renewable energy will otherwise run out", "否则可再生能源会用完"),
        why: t("Renewable sources do not run out.", "可再生能源不会用完。"),
      },
      { text: t("To make energy conservation hold", "为了使能量守恒"), why: t("It holds anyway.", "能量本来就守恒。") },
    ],
    reason: t(
      "**Less equipment, land and material is needed for the same useful output.**",
      "**产生同样多的有用能量，所需的设备、土地和材料更少。**",
    ),
  },
];

/** energySourcesAndSustainability teaches pumped storage, wind and solar power, and the environmental choices among energy sources. */
export const energySourcesAndSustainability: TopicDef = {
  id: "energy-sources-and-sustainability",
  title: t("Energy Sources and Sustainable Development", "能源与可持续发展"),
  summary: t(
    "Calculate the energy of pumped storage ηρVgh, the power of a wind turbine ½ηρπr²v³ and the output of solar panels ηIA, and weigh energy sources for the environment and for future generations.",
    "计算抽水蓄能的电能 ηρVgh、风力发电机的功率 ½ηρπr²v³ 和太阳能电池板的输出 ηIA，并从环境和后代的角度权衡各种能源。",
  ),
  strand: "thermal",
  prerequisites: ["energy-dissipation-and-direction", "energy-sources-middle"],
  encompasses: [],
  intro: t(
    `Fossil fuels built the modern world, but burning them warms the climate and they will run out. Wind, sunlight and falling water renew themselves, yet they come and go with the weather and need storage.

To choose wisely we need numbers: how much a reservoir can store, how a turbine's power depends on the wind, how much a roof of panels can give in a day.

In this lesson we calculate with energy sources and weigh them for a sustainable future.`,
    `化石燃料造就了现代世界，但燃烧它们使气候变暖，而且终将耗尽。风能、太阳能和水能可以再生，却随天气起伏，需要储能。

要做出明智的选择，就需要数据：一座水库能储存多少能量，风力发电机的功率怎样随风速变化，一个屋顶的电池板一天能发多少电。

这节课对各种能源进行计算，并从可持续发展的角度加以权衡。`,
  ),
  knowledgePoints: [
    pumpedKP,
    windKP,
    solarKP,
    {
      id: "energy-and-the-environment",
      title: t("Energy and the environment", "能源与环境"),
      explanation: t(
        `- **Non-renewable** sources (coal, oil, gas, uranium) are limited; fossil fuels release **carbon dioxide** and pollutants.
- **Renewable** sources (sunlight, wind, water, biomass, tides, geothermal) do not run out, but wind and sunlight **vary**, so they need **storage** such as pumped storage and batteries.
- Every source has costs: dams flood land, nuclear stations leave radioactive waste, wind and solar farms need land and materials.
- **Sustainable development** meets today's needs without harming future generations: save energy, raise efficiency, and shift to clean sources.

> **Watch out.** Renewable does not mean free of any impact; compare sources by their whole effect.`,
        `- **不可再生能源**（煤、石油、天然气、铀）是有限的；化石燃料燃烧会排放**二氧化碳**和污染物。
- **可再生能源**（太阳能、风能、水能、生物质能、潮汐能、地热能）不会用完，但风能和太阳能**不稳定**，需要抽水蓄能、电池等**储能**设施。
- 每种能源都有代价：水坝淹没土地，核电站留下放射性废料，风电场和光伏电站需要土地和材料。
- **可持续发展**既满足当代人的需要，又不损害后代：节约能源、提高效率、转向清洁能源。

> **注意。** 可再生不等于对环境毫无影响；比较能源要看它的全部影响。`,
      ),
      generate: (rng) =>
        fromBank(rng, environmentBank, t("Weigh every source by its whole effect, now and later.", "从现在和将来的全部影响权衡每种能源。")),
    },
  ],
};
