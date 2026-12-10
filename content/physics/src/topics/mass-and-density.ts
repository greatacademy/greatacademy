import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { balance, choiceProblem, measuringCylinder, qty, quantityProblem, show } from "@ga/subject-physics";
import type { Situation } from "./sound.ts";
import { fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
const n = (x: number | string) => Q.parse(String(x));
const grams = (ws: readonly number[]) => ws.map((w) => `${w} g`).join(", ");
const the = (x: Text) => x.en.replace(/^(a|an) /, "the ");
const cap = (s: string) => `${s[0]?.toUpperCase() ?? ""}${s.slice(1)}`;

// Mass and the balance

const massFacts: readonly Situation[] = [
  {
    q: t(
      "An astronaut takes a 2 kg bag of rice to the Moon. What is its mass there?",
      "宇航员把一袋 2 kg 的大米带到月球上，它在月球上的质量是多少？",
    ),
    a: t("2 kg", "2 kg"),
    wrong: [
      {
        text: t("Less than 2 kg, because gravity is weaker", "小于 2 kg，因为引力更小"),
        why: t("Weaker gravity makes it lighter to lift, but the amount of rice is the same.", "引力小使它变轻，但大米的多少没变。"),
      },
      {
        text: t("0 kg, because it floats", "0 kg，因为它会飘起来"),
        why: t("Mass does not depend on where the body is.", "质量与物体所在位置无关。"),
      },
    ],
    reason: t(
      "Mass is the amount of matter and does not change with place: **2 kg**.",
      "质量是物体所含物质的多少，不随位置改变：**2 kg**。",
    ),
  },
  {
    q: t("A block of ice melts into water. How does its mass change?", "一块冰熔化成水，质量怎样变化？"),
    a: t("It stays the same", "不变"),
    wrong: [
      { text: t("It decreases", "变小"), why: t("Only the state changes; no matter is lost.", "只是状态改变，物质并没有减少。") },
      { text: t("It increases", "变大"), why: t("No matter is added.", "并没有增加物质。") },
    ],
    reason: t("Mass does not change with state: **it stays the same**.", "质量不随状态改变：**不变**。"),
  },
  {
    q: t("A lump of plasticine is pressed into a flat sheet. How does its mass change?", "把一块橡皮泥压成薄片，它的质量怎样变化？"),
    a: t("It stays the same", "不变"),
    wrong: [
      {
        text: t("It increases, because it is larger", "变大，因为面积变大了"),
        why: t("Changing the shape adds no matter.", "改变形状并不增加物质。"),
      },
      { text: t("It decreases, because it is thinner", "变小，因为变薄了"), why: t("No plasticine was removed.", "并没有拿走橡皮泥。") },
    ],
    reason: t("Mass does not change with shape: **it stays the same**.", "质量不随形状改变：**不变**。"),
  },
  {
    q: t("Which of these is about 50 g?", "下列物体中，质量约为 50 g 的是哪一个？"),
    a: t("A hen's egg", "一个鸡蛋"),
    wrong: [
      {
        text: t("A middle school student", "一名中学生"),
        why: t("A student is about 50 kg, a thousand times more.", "中学生约 50 kg，是它的一千倍。"),
      },
      { text: t("A grain of rice", "一粒米"), why: t("A grain of rice is about 0.02 g.", "一粒米约 0.02 g。") },
    ],
    reason: t("A typical egg is about 50 to 60 g: **a hen's egg**.", "一个鸡蛋约 50～60 g：**一个鸡蛋**。"),
  },
  {
    q: t("What is the SI unit of mass?", "质量的国际单位是什么？"),
    a: t("The kilogram, kg", "千克（kg）"),
    wrong: [
      {
        text: t("The gram, g", "克（g）"),
        why: t("The gram is a smaller unit; the SI unit is the kilogram.", "克是较小的单位，国际单位是千克。"),
      },
      { text: t("The newton, N", "牛顿（N）"), why: t("The newton is the unit of force.", "牛顿是力的单位。") },
    ],
    reason: t(
      "**The kilogram, kg**; $1\\ \\mathrm{t} = 1000\\ \\mathrm{kg}$, $1\\ \\mathrm{kg} = 1000\\ \\mathrm{g}$, $1\\ \\mathrm{g} = 1000\\ \\mathrm{mg}$.",
      "**千克（kg）**；$1\\ \\mathrm{t} = 1000\\ \\mathrm{kg}$，$1\\ \\mathrm{kg} = 1000\\ \\mathrm{g}$，$1\\ \\mathrm{g} = 1000\\ \\mathrm{mg}$。",
    ),
  },
  {
    q: t("Half of the water in a bottle is drunk. What happens to the mass of the water left?", "一瓶水喝掉一半，剩下的水质量怎样变化？"),
    a: t("It halves", "变为原来的一半"),
    wrong: [
      { text: t("It stays the same", "不变"), why: t("Half the matter is gone, so the mass is halved.", "物质少了一半，质量也减半。") },
      { text: t("It doubles", "变为原来的两倍"), why: t("Less water has less mass.", "水少了，质量就小了。") },
    ],
    reason: t("Mass is the amount of matter; half the water is left: **it halves**.", "质量是物质的多少；剩下一半水：**变为原来的一半**。"),
  },
  {
    q: t("A steel rod is heated until it glows. How does its mass change?", "把一根钢棒加热到发红，它的质量怎样变化？"),
    a: t("It stays the same", "不变"),
    wrong: [
      {
        text: t("It increases, because it expands", "变大，因为它膨胀了"),
        why: t("It takes more space, but the amount of steel is the same.", "它占的空间变大，但钢的多少不变。"),
      },
      {
        text: t("It decreases, because heat is light", "变小，因为热很轻"),
        why: t("Temperature does not change mass.", "温度不改变质量。"),
      },
    ],
    reason: t("Mass does not change with temperature: **it stays the same**.", "质量不随温度改变：**不变**。"),
  },
  {
    q: t("How many grams are in 0.25 kg?", "0.25 kg 等于多少克？"),
    a: t("250 g", "250 g"),
    wrong: [
      { text: t("25 g", "25 g"), why: t("1 kg is 1000 g, so multiply by 1000.", "1 kg = 1000 g，要乘以 1000。") },
      { text: t("2500 g", "2500 g"), why: t("0.25 × 1000 = 250.", "0.25 × 1000 = 250。") },
    ],
    reason: t("$0.25 \\times 1000 = 250$: **250 g**.", "$0.25 \\times 1000 = 250$：**250 g**。"),
  },
  {
    q: t("Which of these is about 2 t?", "下列物体中，质量约为 2 t 的是哪一个？"),
    a: t("A car", "一辆小汽车"),
    wrong: [
      { text: t("A bicycle", "一辆自行车"), why: t("A bicycle is about 15 kg.", "自行车约 15 kg。") },
      { text: t("A school bag", "一个书包"), why: t("A school bag is a few kilograms.", "书包只有几千克。") },
    ],
    reason: t("2 t is 2000 kg, about **a car**.", "2 t 即 2000 kg，约为**一辆小汽车**。"),
  },
  {
    q: t(
      "A sealed bag of crisps swells when carried up a mountain. How does the mass of the air in it change?",
      "密封的薯片袋带到山上会鼓起来。袋内空气的质量怎样变化？",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      {
        text: t("It increases, because the bag is bigger", "变大，因为袋子变大了"),
        why: t("The bag is sealed, so no air entered.", "袋子是密封的，没有空气进入。"),
      },
      {
        text: t("It decreases, because the air is thinner", "变小，因为空气变稀薄了"),
        why: t("The same air takes more space; none left the bag.", "同样多的空气占了更大的空间，并没有跑出去。"),
      },
    ],
    reason: t("No air entered or left; its volume grew, but its mass **stays the same**.", "没有空气进出；体积变大了，但质量**不变**。"),
  },
];

const massProperty: KnowledgePointDef = {
  id: "mass-as-a-property",
  title: t("Mass", "质量"),
  explanation: t(
    `The **mass** of a body is the amount of matter in it. Its SI unit is the **kilogram**, $\\mathrm{kg}$; also used are the tonne, gram and milligram:
$$1\\ \\mathrm{t} = 1000\\ \\mathrm{kg},\\quad 1\\ \\mathrm{kg} = 1000\\ \\mathrm{g},\\quad 1\\ \\mathrm{g} = 1000\\ \\mathrm{mg}.$$

Mass is a property of the body itself: it does **not** change with its shape, its state, its temperature or its place. A bar of chocolate has the same mass melted or solid, at home or on the Moon.

> **Watch out.** Getting bigger is not gaining mass. A heated rod or a swelling sealed bag takes more space, but contains the same matter.`,
    `物体所含物质的多少叫做**质量**。质量的国际单位是**千克**（$\\mathrm{kg}$），常用单位还有吨、克、毫克：
$$1\\ \\mathrm{t} = 1000\\ \\mathrm{kg},\\quad 1\\ \\mathrm{kg} = 1000\\ \\mathrm{g},\\quad 1\\ \\mathrm{g} = 1000\\ \\mathrm{mg}。$$

质量是物体本身的一种属性，它**不**随物体的形状、状态、温度和位置的改变而改变。一块巧克力无论熔化与否、在地球还是在月球上，质量都相同。

> **注意。** 体积变大不等于质量变大。加热的钢棒、鼓起来的密封袋占的空间变大了，但所含物质并没有变。`,
  ),
  generate: (rng) =>
    fromBank(rng, massFacts, t("Mass changes only when matter is added or taken away.", "只有物质增加或减少时，质量才改变。")),
};

/** Weighing is the pieces in the pan of a balance and the reading of its rider. */
interface Weighing {
  readonly weights: readonly number[];
  readonly rider: number;
  readonly what: Text;
}

const weighings: readonly Weighing[] = [
  { weights: [50, 20, 10], rider: 2.4, what: t("a stone", "一块石块") },
  { weights: [20, 5], rider: 1.4, what: t("a metal block", "一个金属块") },
  { weights: [100, 20], rider: 3.2, what: t("an apple", "一个苹果") },
  { weights: [50, 10, 5], rider: 0.6, what: t("a hen's egg", "一个鸡蛋") },
  { weights: [20, 20, 5], rider: 4.2, what: t("a beaker of water", "一个装水的烧杯") },
  { weights: [100, 50, 20, 10], rider: 1.8, what: t("a glass of milk", "一杯牛奶") },
  { weights: [10, 5], rider: 2.6, what: t("a rubber", "一块橡皮") },
  { weights: [50, 20, 20], rider: 3.8, what: t("a small bottle of ink", "一小瓶墨水") },
  { weights: [100, 10], rider: 0.8, what: t("a stack of coins", "一摞硬币") },
  { weights: [20, 10, 5], rider: 4.4, what: t("a copper cylinder", "一个铜圆柱体") },
];

const readingBalance: KnowledgePointDef = {
  id: "reading-a-balance",
  title: t("Reading a balance", "天平的读数"),
  explanation: t(
    `A beam balance compares the object in its **left** pan with known **weights** in its right pan. Small differences are made up with the **rider**, a slider on a scale along the beam: moving it right is like adding a little mass to the right pan. When the beam is level,
$$m_{\\text{object}} = m_{\\text{weights}} + m_{\\text{rider}},$$
where the rider is read at its **left edge**.

If by mistake the object is put in the right pan and the weights in the left, the rider is on the object's side, so $m_{\\text{object}} = m_{\\text{weights}} - m_{\\text{rider}}$.

> **Watch out.** Find the value of one small division of the rider's scale before reading it, and never forget to add the rider.`,
    `天平是把**左盘**中的物体与**右盘**中已知质量的**砝码**相比较。较小的差别用**游码**来补：游码向右移动，相当于在右盘中加了小砝码。横梁平衡时，
$$m_{\\text{物}} = m_{\\text{砝码}} + m_{\\text{游码}}，$$
游码读数以它的**左边缘**所对的刻度为准。

如果误把物体放在右盘、砝码放在左盘，游码就加在了物体一侧，$m_{\\text{物}} = m_{\\text{砝码}} - m_{\\text{游码}}$。

> **注意。** 读游码前先看清标尺的分度值，读数时不要忘记加上游码的示数。`,
  ),
  generate(rng) {
    const w = rng.cycle(weighings);
    const swapped = rng.cycle([false, false, true, false, true]);
    const W = n(sum(w.weights));
    const R = n(w.rider);
    const m = swapped ? W.sub(R) : W.add(R);
    return {
      ...quantityProblem({
        prompt: swapped
          ? t(
              `A student weighs ${w.what.en} but puts it in the **right** pan by mistake, with the weights in the left. The beam balances with the weights and the rider shown. What is the true mass of ${the(w.what)}?`,
              `一位同学测${w.what["zh-CN"]}的质量时，误把它放在**右盘**，砝码放在左盘。天平平衡时砝码和游码如图所示。${w.what["zh-CN"]}的实际质量是多少？`,
            )
          : t(
              `${cap(w.what.en)} is in the left pan of a balance. The beam balances with the weights in the right pan and the rider as shown. What is its mass?`,
              `把${w.what["zh-CN"]}放在天平的左盘，天平平衡时右盘中的砝码和游码的位置如图所示。它的质量是多少？`,
            ),
        answer: m,
        unit: "g",
        mistakes: swapped
          ? [
              {
                value: W.add(R),
                why: t(
                  "With the object in the right pan the rider adds to the object's side: subtract it.",
                  "物体在右盘时，游码相当于加在物体一侧，应减去游码示数。",
                ),
              },
              { value: W, why: t("The rider must be taken into account.", "要考虑游码的示数。") },
            ]
          : [
              { value: W, why: t("Add the reading of the rider to the weights.", "要加上游码的示数。") },
              {
                value: W.sub(R),
                why: t("With the object in the left pan, the rider adds to the weights.", "物体在左盘时，游码示数要加到砝码上。"),
              },
            ],
        solution: withCheck(
          swapped
            ? t(
                `The weights are ${grams(w.weights)}, together $${qty(W, "g")}$; the rider reads $${qty(R, "g")}$. With the object on the right, $m = ${show(W)} - ${show(R)} = ${qty(m, "g")}$.`,
                `砝码为 ${grams(w.weights)}，共 $${qty(W, "g")}$；游码示数为 $${qty(R, "g")}$。物体在右盘，$m = ${show(W)} - ${show(R)} = ${qty(m, "g")}$。`,
              )
            : t(
                `The weights are ${grams(w.weights)}, together $${qty(W, "g")}$; the rider's scale has divisions of $0.2\\ \\mathrm{g}$ and its left edge reads $${qty(R, "g")}$. So $m = ${show(W)} + ${show(R)} = ${qty(m, "g")}$.`,
                `砝码为 ${grams(w.weights)}，共 $${qty(W, "g")}$；标尺分度值为 $0.2\\ \\mathrm{g}$，游码左边缘对应 $${qty(R, "g")}$。所以 $m = ${show(W)} + ${show(R)} = ${qty(m, "g")}$。`,
              ),
          t(
            `The result differs from the weights by less than the $5\\ \\mathrm{g}$ of the rider's scale. ✓`,
            `结果与砝码总质量相差不超过标尺的 $5\\ \\mathrm{g}$。✓`,
          ),
        ),
      }),
      figure: fig(
        balance({ weights: w.weights, rider: w.rider, scale: 5, minor: 0.2 }),
        `Weights of ${grams(w.weights)} lie in a pan, and the rider stands on a scale from 0 to 5 g marked every 0.2 g.`,
        `盘中的砝码为 ${grams(w.weights)}，游码在 0～5 g、分度值 0.2 g 的标尺上。`,
      ),
    };
  },
};

const balanceUse: readonly Situation[] = [
  {
    q: t("Before adjusting a balance, where must the rider be?", "调节天平平衡前，游码应放在哪里？"),
    a: t("At the zero mark on the left of its scale", "标尺左端的零刻度线处"),
    wrong: [
      {
        text: t("In the middle of its scale", "标尺中间"),
        why: t("Otherwise every reading would include the rider's value.", "否则每次读数都多了游码的示数。"),
      },
      {
        text: t("Anywhere, as long as it does not move", "随便放，只要不动就行"),
        why: t("The balance must be zeroed with the rider at 0.", "游码必须在零刻度线处调平。"),
      },
    ],
    reason: t(
      "The balance is zeroed with the rider **at the zero mark on the left of its scale**.",
      "调平前游码要移到**标尺左端的零刻度线处**。",
    ),
  },
  {
    q: t(
      "With the rider at zero, the pointer leans to the left of the centre. Which way should the balancing nuts be turned?",
      "游码归零后，指针偏向分度盘中线左侧。平衡螺母应向哪边调？",
    ),
    a: t("To the right", "向右"),
    wrong: [
      {
        text: t("To the left", "向左"),
        why: t("The left side is heavy; moving the nuts left makes it worse.", "左边偏重，再向左调会更偏。"),
      },
      { text: t("Move the rider instead", "改为移动游码"), why: t("The rider is used only while weighing.", "游码只在称量时使用。") },
    ],
    reason: t(
      "The pointer leans to the heavy side; move the nuts towards the high side: **to the right**.",
      "指针偏向较重的一侧，平衡螺母要向较轻（翘起）的一侧调：**向右**。",
    ),
  },
  {
    q: t(
      "During weighing, the pointer leans a little to the left after the smallest weight is in. What should you do?",
      "称量时，加入最小的砝码后指针仍略偏左，应怎样做？",
    ),
    a: t("Move the rider to the right", "向右移动游码"),
    wrong: [
      {
        text: t("Turn the balancing nuts", "调节平衡螺母"),
        why: t("The nuts must not be touched once weighing has begun.", "称量过程中不能再调节平衡螺母。"),
      },
      {
        text: t("Move the rider to the left", "向左移动游码"),
        why: t("The right side needs a little more mass.", "右边还需要增加一点质量。"),
      },
    ],
    reason: t(
      "The object is a little heavier; add a little mass on the right: **move the rider to the right**.",
      "物体稍重一些，要在右边增加一点质量：**向右移动游码**。",
    ),
  },
  {
    q: t("How should weights be put into the pan?", "应该怎样往盘中加砝码？"),
    a: t("With tweezers, from large to small", "用镊子夹取，按从大到小的顺序"),
    wrong: [
      {
        text: t("By hand, from small to large", "用手拿，从小到大"),
        why: t("Fingers leave sweat that rusts the weights, and starting small wastes time.", "手上的汗会使砝码生锈，从小到大还费时间。"),
      },
      {
        text: t("With tweezers, from small to large", "用镊子夹取，从小到大"),
        why: t("Start with large weights to find the mass quickly.", "先加大砝码，才能较快地测出质量。"),
      },
    ],
    reason: t(
      "Sweat rusts weights and large-first is quickest: **with tweezers, from large to small**.",
      "汗液会腐蚀砝码，先大后小最快：**用镊子夹取，按从大到小的顺序**。",
    ),
  },
  {
    q: t("Which pan does the object go in?", "被测物体应放在哪个盘里？"),
    a: t("The left pan", "左盘"),
    wrong: [
      {
        text: t("The right pan", "右盘"),
        why: t("The rider adds to the right pan, so the weights go there.", "游码相当于加在右盘，所以砝码放右盘。"),
      },
      {
        text: t("Either pan", "哪个盘都行"),
        why: t("Using the wrong pan makes the rider subtract instead of add.", "放错盘，游码示数就要减去而不是加上。"),
      },
    ],
    reason: t('"Object left, weights right": **the left pan**.', '"左物右码"：**左盘**。'),
  },
  {
    q: t("How should a chemical powder be weighed on a balance?", "怎样用天平称量化学药品粉末？"),
    a: t("On a sheet of paper or in a container, never straight in the pan", "放在纸上或容器里，不能直接放在盘中"),
    wrong: [
      { text: t("Straight in the pan", "直接倒在盘中"), why: t("Chemicals can corrode the pan.", "药品会腐蚀托盘。") },
      {
        text: t("In your hand above the pan", "放在手上悬在盘上方"),
        why: t("It must rest on the pan to be weighed.", "必须放在盘中才能称量。"),
      },
    ],
    reason: t(
      "Wet or corrosive things damage the pan: **on a sheet of paper or in a container, never straight in the pan**.",
      "潮湿或有腐蚀性的物品会损坏托盘：**放在纸上或容器里，不能直接放在盘中**。",
    ),
  },
  {
    q: t("Why must the mass of the object not exceed the balance's maximum?", "为什么被测物体的质量不能超过天平的称量？"),
    a: t("It could damage the balance", "会损坏天平"),
    wrong: [
      { text: t("The reading would be too small", "读数会偏小"), why: t("The danger is to the instrument.", "问题在于会损坏仪器。") },
      {
        text: t("There is no reason", "没有原因"),
        why: t("Overloading can bend the beam and blunt the knife edge.", "超载会损坏横梁和刀口。"),
      },
    ],
    reason: t(
      "Overloading bends the beam and blunts the knife edge: **it could damage the balance**.",
      "超载会损坏横梁和刀口：**会损坏天平**。",
    ),
  },
  {
    q: t(
      "A weight is worn and has lost a little mass. Is a mass measured with it too large or too small?",
      "砝码磨损后质量变小了，用它测得的质量偏大还是偏小？",
    ),
    a: t("Too large", "偏大"),
    wrong: [
      {
        text: t("Too small", "偏小"),
        why: t(
          "More worn weights are needed to balance, and they are counted at their marked value.",
          "需要更多的砝码才能平衡，而读数按标称值计算。",
        ),
      },
      {
        text: t("Exactly right", "正好"),
        why: t("The marked value is now larger than the true mass of the weight.", "砝码的标称值比它的实际质量大了。"),
      },
    ],
    reason: t(
      "Each worn weight is counted at more than it really is: **too large**.",
      "每个磨损的砝码都按大于实际的标称值计算：**偏大**。",
    ),
  },
  {
    q: t(
      "Once weighing has begun, the balance tips. A student turns the balancing nuts to level it. What is wrong?",
      "称量过程中天平不平衡，一位同学去调节平衡螺母。这样做错在哪里？",
    ),
    a: t(
      "The nuts are only for zeroing; during weighing use weights and the rider",
      "平衡螺母只在称量前调平用；称量时应加减砝码或移动游码",
    ),
    wrong: [
      {
        text: t("Nothing; this is correct", "没有错，这样做是对的"),
        why: t("Turning the nuts changes the zero, so the reading is wrong.", "调节平衡螺母会改变零点，读数就错了。"),
      },
      {
        text: t("He should have moved the balance instead", "应该移动天平"),
        why: t("Moving the balance requires zeroing again.", "移动天平后还需要重新调平。"),
      },
    ],
    reason: t(
      "**The nuts are only for zeroing; during weighing use weights and the rider.**",
      "**平衡螺母只在称量前调平用；称量时应加减砝码或移动游码。**",
    ),
  },
  {
    q: t("What is the first step in using a beam balance?", "使用托盘天平的第一步是什么？"),
    a: t("Place it on a level table", "把天平放在水平台上"),
    wrong: [
      {
        text: t("Put the object in the left pan", "把物体放在左盘"),
        why: t("The balance must be set up and zeroed first.", "要先放好并调平天平。"),
      },
      { text: t("Add the largest weight", "加最大的砝码"), why: t("Weights come after setting up and zeroing.", "加砝码在调平之后。") },
    ],
    reason: t(
      "Then move the rider to zero and turn the nuts until level: first, **place it on a level table**.",
      "然后游码归零，调节平衡螺母使横梁平衡：第一步是**把天平放在水平台上**。",
    ),
  },
];

const usingBalance: KnowledgePointDef = {
  id: "using-a-balance",
  title: t("Using a balance", "天平的使用"),
  explanation: t(
    `To use a beam balance:

1. put it on a **level** table;
2. move the rider to the **zero** mark;
3. turn the **balancing nuts** until the pointer is at the centre, moving them towards the side that is **high**;
4. put the object in the **left** pan and weights in the **right**, with tweezers, **large to small**, then move the rider until the beam is level;
5. read: weights plus rider.

Once weighing has begun the balancing nuts are never touched. Do not exceed the maximum load, and put powders or liquids in a container.

> **Watch out.** If the pointer leans left, the left is heavy: when zeroing turn the nuts to the right; when weighing add weight or move the rider to the right.`,
    `托盘天平的使用：

1. 把天平放在**水平**台上；
2. 把游码移到标尺左端的**零刻度线**处；
3. 调节**平衡螺母**，使指针指在分度盘中线处，"左偏右调，右偏左调"；
4. 把物体放在**左盘**，用镊子向**右盘**按**从大到小**的顺序加减砝码，再移动游码，直至横梁平衡；
5. 读数：砝码总质量加游码示数。

称量过程中不能再调节平衡螺母。被测质量不能超过天平的称量，粉末和液体要放在容器中称量。

> **注意。** 指针偏左说明左边重：调平时平衡螺母向右调；称量时加砝码或向右移动游码。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      balanceUse,
      t(
        "Level, zero, balance with the nuts; then object left, weights right, nuts untouched.",
        "放平、归零、调平；然后左物右码，不再动平衡螺母。",
      ),
    ),
};

/** massAndBalance teaches mass as a property and weighing with a beam balance. */
export const massAndBalance: TopicDef = {
  id: "mass-and-the-balance",
  title: t("Mass and the Balance", "质量和天平"),
  summary: t(
    "Know that mass does not change with shape, state, temperature or place, and use and read a beam balance with its weights and rider.",
    "知道质量不随形状、状态、温度和位置改变，会使用托盘天平并读出砝码和游码的示数。",
  ),
  strand: "mechanics",
  prerequisites: ["si-units-and-prefixes"],
  encompasses: [],
  intro: t(
    `A bag of flour and a bag of feathers can be the same size, yet one is far heavier to carry. What differs is the amount of matter each contains, its **mass**.

Mass stays with a body wherever it goes: melt it, stretch it, heat it or fly it to the Moon, and its mass is unchanged. In the laboratory it is measured with a **beam balance**, which compares the body with a set of known weights and a sliding rider.

In this lesson we see what mass is, learn to set up and use a balance, and read its weights and rider.`,
    `一袋面粉和一袋羽毛可以一样大，提起来却轻重悬殊。它们的不同在于所含物质的多少，即**质量**。

物体的质量始终跟着它：熔化它、拉长它、加热它，或者把它带到月球上，质量都不变。实验室里用**托盘天平**测量质量，它把物体与一组已知质量的砝码和可以滑动的游码相比较。

这节课了解什么是质量，学习调节和使用天平，并读出砝码和游码的示数。`,
  ),
  knowledgePoints: [massProperty, readingBalance, usingBalance],
};

// Measuring volume

/** Scale is a measuring cylinder's range, its division, its numbered marks and a level of liquid in it. */
interface Scale {
  readonly max: number;
  readonly minor: number;
  readonly every: number;
  readonly level: number;
}

const cylinders: readonly Scale[] = [
  { max: 100, minor: 2, every: 10, level: 64 },
  { max: 50, minor: 1, every: 10, level: 38 },
  { max: 200, minor: 5, every: 50, level: 135 },
  { max: 100, minor: 2, every: 20, level: 46 },
  { max: 50, minor: 1, every: 10, level: 27 },
  { max: 250, minor: 10, every: 50, level: 170 },
  { max: 100, minor: 1, every: 10, level: 73 },
  { max: 200, minor: 5, every: 50, level: 85 },
  { max: 500, minor: 10, every: 100, level: 320 },
  { max: 100, minor: 2, every: 20, level: 58 },
];

const liquidsIn: readonly Text[] = [
  t("water", "水"),
  t("salt water", "盐水"),
  t("cooking oil", "食用油"),
  t("milk", "牛奶"),
  t("alcohol", "酒精"),
];

const readingCylinder: KnowledgePointDef = {
  id: "reading-a-measuring-cylinder",
  title: t("Reading a measuring cylinder", "量筒的读数"),
  explanation: t(
    `A **measuring cylinder** measures the volume of a liquid in **millilitres**, $\\mathrm{mL}$; $1\\ \\mathrm{mL} = 1\\ \\mathrm{cm^{3}}$ and $1\\ \\mathrm{L} = 1000\\ \\mathrm{mL} = 1\\ \\mathrm{dm^{3}}$. To read it:

1. stand it on a level table;
2. find the value of one small division;
3. put your eye **level** with the surface and read at the **bottom** of the curved surface of water, the **meniscus**.

> **Watch out.** Not every cylinder has divisions of $1\\ \\mathrm{mL}$: count how many divisions lie between two numbered marks first.`,
    `**量筒**用来测量液体的体积，单位是**毫升**（$\\mathrm{mL}$）；$1\\ \\mathrm{mL} = 1\\ \\mathrm{cm^{3}}$，$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL} = 1\\ \\mathrm{dm^{3}}$。读数时：

1. 把量筒放在水平桌面上；
2. 看清分度值；
3. 视线与凹液面的**底部**相平。

> **注意。** 并不是所有量筒的分度值都是 $1\\ \\mathrm{mL}$：先数一数两个数字刻度之间有几格。`,
  ),
  generate(rng) {
    const c = rng.cycle(cylinders);
    const liquid = rng.cycle(liquidsIn);
    const below = Math.floor(c.level / c.every) * c.every;
    const k = (c.level - below) / c.minor;
    const wrongs = [
      {
        value: n(below + k),
        why: t(
          `Each small division is $${c.minor}\\ \\mathrm{mL}$ here, not $1\\ \\mathrm{mL}$.`,
          `这里每一小格是 $${c.minor}\\ \\mathrm{mL}$，不是 $1\\ \\mathrm{mL}$。`,
        ),
      },
      {
        value: n(c.level + c.minor),
        why: t("Read at the bottom of the curved surface, not at its edges.", "要读凹液面的底部，而不是边缘。"),
      },
    ].filter((m) => !m.value.eq(n(c.level)));
    return {
      ...quantityProblem({
        prompt: t(
          `A measuring cylinder holds some ${liquid.en}, as in the figure. What is the volume of the ${liquid.en}?`,
          `量筒中装有一些${liquid["zh-CN"]}，如图所示。${liquid["zh-CN"]}的体积是多少？`,
        ),
        answer: n(c.level),
        unit: "mL",
        mistakes: wrongs,
        solution: withCheck(
          t(
            `Between numbered marks $${c.every}\\ \\mathrm{mL}$ apart there are ${c.every / c.minor} divisions, so each is $${c.minor}\\ \\mathrm{mL}$. The bottom of the meniscus is ${k} division${k === 1 ? "" : "s"} above $${below}$: $${below} + ${k} \\times ${c.minor} = ${qty(c.level, "mL")}$.`,
            `相邻数字刻度相差 $${c.every}\\ \\mathrm{mL}$，中间分成 ${c.every / c.minor} 格，分度值为 $${c.minor}\\ \\mathrm{mL}$。凹液面底部在 $${below}$ 上方 ${k} 格处：$${below} + ${k} \\times ${c.minor} = ${qty(c.level, "mL")}$。`,
          ),
          t(`It lies within the cylinder's range of $${c.max}\\ \\mathrm{mL}$. ✓`, `它在量筒的量程 $${c.max}\\ \\mathrm{mL}$ 以内。✓`),
        ),
      }),
      figure: fig(
        measuringCylinder({ min: 0, max: c.max, minor: c.minor, every: c.every, level: c.level }),
        `A measuring cylinder marked from 0 to ${c.max} mL in divisions of ${c.minor} mL, with liquid whose curved surface dips between two numbered marks.`,
        `一个量程 ${c.max} mL、分度值 ${c.minor} mL 的量筒，液体的凹液面在两个数字刻度之间。`,
      ),
    };
  },
};

/** Sinking is an object lowered into a cylinder of water, the water before, and the level after. */
interface Sinking {
  readonly what: Text;
  readonly max: number;
  readonly minor: number;
  readonly every: number;
  readonly v1: number;
  readonly v2: number;
}

const sinkings: readonly Sinking[] = [
  { what: t("a small stone", "一块小石块"), max: 100, minor: 2, every: 10, v1: 40, v2: 58 },
  { what: t("an iron screw", "一颗铁螺钉"), max: 50, minor: 1, every: 10, v1: 20, v2: 26 },
  { what: t("a glass marble", "一颗玻璃弹珠"), max: 50, minor: 1, every: 10, v1: 25, v2: 31 },
  { what: t("a key", "一把钥匙"), max: 50, minor: 1, every: 10, v1: 30, v2: 33 },
  { what: t("a lump of ore", "一块矿石"), max: 200, minor: 5, every: 50, v1: 100, v2: 145 },
  { what: t("a copper block", "一个铜块"), max: 100, minor: 2, every: 10, v1: 50, v2: 70 },
  { what: t("a pebble", "一颗鹅卵石"), max: 100, minor: 2, every: 20, v1: 60, v2: 84 },
  { what: t("an aluminium block", "一个铝块"), max: 100, minor: 1, every: 10, v1: 45, v2: 65 },
  { what: t("a metal ring", "一枚金属环"), max: 50, minor: 1, every: 10, v1: 15, v2: 19 },
  { what: t("a piece of ceramic", "一块瓷片"), max: 200, minor: 5, every: 50, v1: 80, v2: 115 },
];

const displacement: KnowledgePointDef = {
  id: "volume-by-displacement",
  title: t("Volume by displacement", "排水法测体积"),
  explanation: t(
    `A solid of irregular shape that sinks in water has its volume measured by the rise of the water:

1. pour in **enough** water to cover the solid, but not so much that it overflows, and read $V_1$;
2. lower the solid in on a thread until it is fully under, and read $V_2$;
3. its volume is $V = V_2 - V_1$.

Since $1\\ \\mathrm{mL} = 1\\ \\mathrm{cm^{3}}$, the volume in millilitres is the same number in cubic centimetres.

> **Watch out.** The reading with the solid in is not its volume; subtract the water that was there before.`,
    `形状不规则且沉于水的固体，可以用排水法测体积：

1. 在量筒中倒入**适量**的水（能浸没固体，放入后又不会超过量程），读出 $V_1$；
2. 用细线拴住固体，慢慢放入水中直至浸没，读出 $V_2$；
3. 固体的体积 $V = V_2 - V_1$。

因为 $1\\ \\mathrm{mL} = 1\\ \\mathrm{cm^{3}}$，以毫升为单位的读数与以立方厘米为单位的数值相同。

> **注意。** 放入固体后的读数并不是固体的体积，要减去原来水的体积。`,
  ),
  generate(rng) {
    const s = rng.cycle(sinkings);
    const V = s.v2 - s.v1;
    return {
      ...quantityProblem({
        prompt: t(
          `A measuring cylinder holds $${qty(s.v1, "mL")}$ of water. ${cap(s.what.en)} is lowered in on a thread, and the water rises as in the figure. What is the volume of ${the(s.what)}?`,
          `量筒中原有 $${qty(s.v1, "mL")}$ 的水。用细线把${s.what["zh-CN"]}放入水中，水面升到如图所示的位置。${s.what["zh-CN"]}的体积是多少？`,
        ),
        answer: n(V),
        unit: "cm^3",
        mistakes: [
          {
            value: n(s.v2),
            why: t("That is the water and the solid together; subtract the water.", "这是水和固体的总体积，要减去水的体积。"),
          },
          {
            value: n(s.v2 + s.v1),
            why: t("Subtract the first reading from the second, do not add them.", "应该用后一次读数减去前一次读数，而不是相加。"),
          },
        ],
        solution: withCheck(
          t(
            `The figure reads $V_2 = ${qty(s.v2, "mL")}$, so $V = V_2 - V_1 = ${s.v2} - ${s.v1} = ${qty(V, "mL")} = ${qty(V, "cm^3")}$.`,
            `图中读数 $V_2 = ${qty(s.v2, "mL")}$，所以 $V = V_2 - V_1 = ${s.v2} - ${s.v1} = ${qty(V, "mL")} = ${qty(V, "cm^3")}$。`,
          ),
          t(`$${s.v1} + ${V} = ${s.v2}$. ✓`, `$${s.v1} + ${V} = ${s.v2}$。✓`),
        ),
      }),
      figure: fig(
        measuringCylinder({ min: 0, max: s.max, minor: s.minor, every: s.every, level: s.v2, solid: true }),
        `A measuring cylinder marked from 0 to ${s.max} mL in divisions of ${s.minor} mL, with a solid on a thread under the water.`,
        `一个量程 ${s.max} mL、分度值 ${s.minor} mL 的量筒，一个用细线拴着的固体浸没在水中。`,
      ),
    };
  },
};

const cylinderErrors: readonly Situation[] = [
  {
    q: t(
      "A student reads a measuring cylinder looking down from above the surface. Is the reading too large or too small?",
      "读量筒时从上方俯视液面，读数偏大还是偏小？",
    ),
    a: t("Too large", "偏大"),
    wrong: [
      {
        text: t("Too small", "偏小"),
        why: t("Looking from above, the line of sight meets the scale above the surface.", "俯视时视线与刻度的交点在液面上方。"),
      },
      { text: t("Exactly right", "准确"), why: t("Only a level line of sight is right.", "只有平视才准确。") },
    ],
    reason: t("The line of sight hits the scale above the true level: **too large**.", "视线与刻度的交点高于液面：**偏大**。"),
  },
  {
    q: t(
      "A student reads a measuring cylinder looking up from below the surface. Is the reading too large or too small?",
      "读量筒时从下方仰视液面，读数偏大还是偏小？",
    ),
    a: t("Too small", "偏小"),
    wrong: [
      {
        text: t("Too large", "偏大"),
        why: t("Looking from below, the line of sight meets the scale below the surface.", "仰视时视线与刻度的交点在液面下方。"),
      },
      { text: t("Exactly right", "准确"), why: t("Only a level line of sight is right.", "只有平视才准确。") },
    ],
    reason: t("The line of sight hits the scale below the true level: **too small**.", "视线与刻度的交点低于液面：**偏小**。"),
  },
  {
    q: t("How many cubic centimetres is 1 mL?", "1 mL 等于多少立方厘米？"),
    a: t("1 cm³", "1 cm³"),
    wrong: [
      { text: t("1000 cm³", "1000 cm³"), why: t("1000 cm³ is 1 L.", "1000 cm³ 是 1 L。") },
      { text: t("10 cm³", "10 cm³"), why: t("A millilitre is exactly one cubic centimetre.", "1 毫升正好等于 1 立方厘米。") },
    ],
    reason: t(
      "A millilitre is a thousandth of a litre, and a litre is $1000\\ \\mathrm{cm^{3}}$: **1 cm³**.",
      "1 毫升是千分之一升，1 升是 $1000\\ \\mathrm{cm^{3}}$：**1 cm³**。",
    ),
  },
  {
    q: t(
      "To measure about 40 mL of water as accurately as possible, which cylinder is best?",
      "要尽可能准确地量取约 40 mL 的水，应选哪个量筒？",
    ),
    a: t("Range 50 mL, divisions of 1 mL", "量程 50 mL，分度值 1 mL"),
    wrong: [
      {
        text: t("Range 500 mL, divisions of 10 mL", "量程 500 mL，分度值 10 mL"),
        why: t("Its divisions are too coarse for 40 mL.", "分度值太大，测 40 mL 不准确。"),
      },
      {
        text: t("Range 25 mL, divisions of 0.5 mL", "量程 25 mL，分度值 0.5 mL"),
        why: t("40 mL is beyond its range.", "40 mL 超出了它的量程。"),
      },
    ],
    reason: t(
      "Choose the smallest range that holds it, with the finest divisions: **range 50 mL, divisions of 1 mL**.",
      "选能装下且分度值最小的量筒：**量程 50 mL，分度值 1 mL**。",
    ),
  },
  {
    q: t("Where should you read a measuring cylinder holding water?", "读装水量筒的示数时，应读哪个位置？"),
    a: t("At the bottom of the curved surface", "凹液面的底部"),
    wrong: [
      {
        text: t("At the edges where the water climbs the glass", "水沿玻璃壁上升的边缘"),
        why: t("The edges are higher than the level of the water.", "边缘比水面高。"),
      },
      { text: t("At the top of the cylinder", "量筒的顶端"), why: t("The top is the range, not the reading.", "顶端是量程，不是读数。") },
    ],
    reason: t(
      "Water's surface curves down in the middle; read **at the bottom of the curved surface**.",
      "水面中间下凹，应读**凹液面的底部**。",
    ),
  },
  {
    q: t(
      'Why must "enough" water be used when measuring a stone\'s volume by displacement?',
      '用排水法测石块体积时，为什么量筒中要倒入"适量"的水？',
    ),
    a: t("It must cover the stone without rising past the top mark", "水要能浸没石块，放入石块后又不超过量程"),
    wrong: [
      { text: t("So the stone floats", "使石块漂浮"), why: t("The stone must be fully under the water.", "石块必须完全浸没。") },
      {
        text: t("More water always gives a more accurate result", "水越多结果越准确"),
        why: t("Too much water overflows past the scale.", "水太多会超过量程。"),
      },
    ],
    reason: t(
      "Too little leaves part of the stone out; too much passes the scale: **it must cover the stone without rising past the top mark**.",
      "太少不能浸没石块，太多会超过量程：**水要能浸没石块，放入石块后又不超过量程**。",
    ),
  },
  {
    q: t("Why is a stone lowered into the cylinder on a thread, not dropped in?", "为什么用细线把石块慢慢放入量筒，而不是直接丢进去？"),
    a: t("To avoid splashing water out and cracking the glass", "防止水溅出和打破量筒"),
    wrong: [
      {
        text: t("So the thread adds to the volume", "让细线也计入体积"),
        why: t("A thin thread is chosen so its volume can be neglected.", "选用细线正是为了忽略它的体积。"),
      },
      { text: t("To make the stone lighter", "使石块变轻"), why: t("The thread does not change the stone.", "细线不改变石块。") },
    ],
    reason: t(
      "A dropped stone splashes water out, making $V_2$ too small, and may break the glass: **to avoid splashing water out and cracking the glass**.",
      "直接丢入会溅出水，使 $V_2$ 偏小，还可能打破量筒：**防止水溅出和打破量筒**。",
    ),
  },
  {
    q: t("How many millilitres are in a 1.5 L bottle?", "一个 1.5 L 的瓶子能装多少毫升？"),
    a: t("1500 mL", "1500 mL"),
    wrong: [
      { text: t("150 mL", "150 mL"), why: t("1 L is 1000 mL.", "1 L = 1000 mL。") },
      { text: t("15 mL", "15 mL"), why: t("Multiply by 1000.", "要乘以 1000。") },
    ],
    reason: t("$1.5 \\times 1000 = 1500$: **1500 mL**.", "$1.5 \\times 1000 = 1500$：**1500 mL**。"),
  },
  {
    q: t("How is the volume of a cork, which floats, measured in a cylinder of water?", "软木塞浮在水面上，怎样用量筒测它的体积？"),
    a: t("Push it under with a thin needle, or tie a sinker to it", "用细针把它压入水中，或拴一个重物使它沉没"),
    wrong: [
      {
        text: t("Let it float and read the rise", "让它漂浮，读出水面上升的体积"),
        why: t("Floating, only part of it is under water.", "漂浮时只有一部分浸在水中。"),
      },
      { text: t("It cannot be measured", "无法测量"), why: t("It can, if it is kept fully under water.", "只要使它完全浸没就能测。") },
    ],
    reason: t(
      "The cork must be fully under: **push it under with a thin needle, or tie a sinker to it** and subtract the sinker's volume.",
      "软木塞必须完全浸没：**用细针把它压入水中，或拴一个重物使它沉没**，再减去重物的体积。",
    ),
  },
  {
    q: t("What is the volume of a cube with sides of 2 cm?", "棱长为 2 cm 的正方体，体积是多少？"),
    a: t("8 cm³", "8 cm³"),
    wrong: [
      { text: t("6 cm³", "6 cm³"), why: t("Volume is side × side × side, not 3 × side.", "体积是棱长的三次方，不是 3 倍棱长。") },
      { text: t("4 cm³", "4 cm³"), why: t("That is the area of one face.", "那是一个面的面积。") },
    ],
    reason: t(
      "A regular solid's volume comes from a ruler: $2 \\times 2 \\times 2 = 8$, **8 cm³**.",
      "规则物体的体积可以用刻度尺测量后计算：$2 \\times 2 \\times 2 = 8$，**8 cm³**。",
    ),
  },
];

const cylinderUse: KnowledgePointDef = {
  id: "measuring-cylinder-errors",
  title: t("Using a measuring cylinder well", "量筒的正确使用"),
  explanation: t(
    `Choose a cylinder whose range holds the liquid and whose divisions are as fine as possible. Read with the eye **level** with the bottom of the meniscus: looking **down** from above gives a reading too **large**, looking **up** from below a reading too **small**. Lower solids in gently on a thin thread, and push floating ones under with a thin needle.

> **Watch out.** "Looking down, too large; looking up, too small" is for reading the level. If you are pouring out a set amount instead, looking down means you pour too little.`,
    `选择量筒时，量程要能装下液体，分度值尽可能小。读数时视线与凹液面的底部**相平**：**俯视**读数偏**大**，**仰视**读数偏**小**。用细线把固体轻轻放入量筒，漂浮的物体用细针压入水中。

> **注意。** "俯大仰小"是指读数。如果是按读数去量取一定量的液体，俯视会使实际量取的液体偏少。`,
  ),
  generate: (rng) =>
    fromBank(rng, cylinderErrors, t("Eye level with the bottom of the meniscus; 1 mL = 1 cm³.", "视线与凹液面底部相平；1 mL = 1 cm³。")),
};

/** measuringVolume teaches reading a measuring cylinder and measuring volume by displacement. */
export const measuringVolume: TopicDef = {
  id: "measuring-volume",
  title: t("Measuring Volume", "量筒和体积的测量"),
  summary: t(
    "Read a measuring cylinder at the meniscus, measure the volume of a solid by displacement, and avoid errors of reading.",
    "在凹液面底部读量筒示数，用排水法测固体体积，并避免读数误差。",
  ),
  strand: "mechanics",
  prerequisites: ["si-units-and-prefixes"],
  encompasses: [],
  intro: t(
    `How much space does a pebble take up? A ruler cannot tell you, for it has no regular shape. But drop it into water and the water rises by exactly the pebble's own volume.

The **measuring cylinder** is the tool for this. It is marked in millilitres, and one millilitre is one cubic centimetre, so it measures liquids and, by the rise of water, solids as well.

In this lesson we read measuring cylinders correctly, find the volumes of solids by displacement, and avoid the common errors.`,
    `一颗鹅卵石占多大空间？刻度尺测不出来，因为它的形状不规则。但把它放进水里，水面上升的体积恰好等于它自身的体积。

**量筒**就是测量体积的工具。它以毫升为单位，1 毫升等于 1 立方厘米，所以它既能测液体的体积，也能借助水面的上升测固体的体积。

这节课学习正确读量筒、用排水法测固体的体积，并避免常见的错误。`,
  ),
  knowledgePoints: [readingCylinder, displacement, cylinderUse],
};

// Measuring density

/** SolidSample is a solid weighed on a balance and sunk in a cylinder of water. */
interface SolidSample {
  readonly what: Text;
  readonly weights: readonly number[];
  readonly rider: number;
  readonly v1: number;
  readonly v2: number;
}

const solidSamples: readonly SolidSample[] = [
  { what: t("a small metal block", "一个小金属块"), weights: [20, 5], rider: 2, v1: 50, v2: 60 },
  { what: t("a stone", "一块石块"), weights: [50], rider: 2, v1: 20, v2: 40 },
  { what: t("a metal cylinder", "一个金属圆柱体"), weights: [50, 20, 5], rider: 4, v1: 20, v2: 30 },
  { what: t("a metal nut", "一个金属螺母"), weights: [50, 20, 10, 5], rider: 4, v1: 30, v2: 40 },
  { what: t("a pebble", "一颗鹅卵石"), weights: [50, 10, 5], rider: 2.2, v1: 50, v2: 74 },
  { what: t("a piece of ore", "一块矿石"), weights: [20, 5], rider: 1, v1: 30, v2: 40 },
  { what: t("a copper weight", "一个铜块"), weights: [20, 10, 5], rider: 0.6, v1: 40, v2: 44 },
  { what: t("an iron bolt", "一颗铁螺栓"), weights: [10, 5], rider: 0.8, v1: 20, v2: 22 },
  { what: t("an aluminium block", "一个铝块"), weights: [50, 20, 10], rider: 1, v1: 60, v2: 90 },
  { what: t("a lead sinker", "一个铅坠"), weights: [100, 10], rider: 3, v1: 50, v2: 60 },
];

const solidDensity: KnowledgePointDef = {
  id: "density-of-a-solid",
  title: t("Measuring the density of a solid", "测固体的密度"),
  explanation: t(
    `To measure the density of a solid that sinks:

1. measure its **mass** $m$ with a balance;
2. pour some water into a measuring cylinder and read $V_1$;
3. lower the solid in on a thread and read $V_2$;
4. $\\rho = \\dfrac{m}{V_2 - V_1}$.

The mass is measured **first**, while the solid is dry. With $m$ in $\\mathrm{g}$ and $V$ in $\\mathrm{cm^{3}}$ the density comes out in $\\mathrm{g/cm^{3}}$; multiply by $1000$ for $\\mathrm{kg/m^{3}}$.

> **Watch out.** Divide by the volume of the solid, $V_2 - V_1$, not by the reading $V_2$.`,
    `测量沉于水的固体的密度：

1. 用天平测出它的**质量** $m$；
2. 在量筒中倒入适量的水，读出 $V_1$；
3. 用细线把固体放入水中，读出 $V_2$；
4. $\\rho = \\dfrac{m}{V_2 - V_1}$。

要**先**测质量，这时固体是干的。$m$ 以 $\\mathrm{g}$、$V$ 以 $\\mathrm{cm^{3}}$ 为单位时，密度的单位是 $\\mathrm{g/cm^{3}}$；乘以 $1000$ 就是以 $\\mathrm{kg/m^{3}}$ 为单位的值。

> **注意。** 要除以固体的体积 $V_2 - V_1$，而不是读数 $V_2$。`,
  ),
  generate(rng) {
    const s = rng.cycle(solidSamples);
    const kg = rng.cycle([false, true, false]);
    const m = n(sum(s.weights)).add(n(s.rider));
    const V = n(s.v2 - s.v1);
    const rho = m.div(V);
    const unit = kg ? "kg/m^3" : "g/cm^3";
    const scale = (q: Q) => (kg ? q.mul(n(1000)) : q);
    return {
      ...quantityProblem({
        prompt: t(
          `To find the density of ${s.what.en}, a student weighs it on a balance, which balances as in the figure. Then the water in a measuring cylinder rises from $${qty(s.v1, "mL")}$ to $${qty(s.v2, "mL")}$ when it is lowered in. What is its density, in $${kg ? "\\mathrm{kg/m^{3}}" : "\\mathrm{g/cm^{3}}"}$?`,
          `为测${s.what["zh-CN"]}的密度，一位同学用天平称它的质量，天平平衡时如图所示；再把它放入量筒，水面从 $${qty(s.v1, "mL")}$ 升到 $${qty(s.v2, "mL")}$。它的密度是多少？（单位用 $${kg ? "\\mathrm{kg/m^{3}}" : "\\mathrm{g/cm^{3}}"}$）`,
        ),
        answer: scale(rho),
        unit,
        mistakes: [
          {
            value: scale(m.div(n(s.v2))),
            why: t("Divide by the volume of the solid, $V_2 - V_1$, not by $V_2$.", "要除以固体的体积 $V_2 - V_1$，而不是 $V_2$。"),
          },
          { value: scale(n(sum(s.weights)).div(V)), why: t("The mass includes the reading of the rider.", "质量要加上游码的示数。") },
          ...(kg
            ? [
                {
                  value: rho,
                  why: t(
                    "Convert: $1\\ \\mathrm{g/cm^{3}} = 1000\\ \\mathrm{kg/m^{3}}$.",
                    "换算：$1\\ \\mathrm{g/cm^{3}} = 1000\\ \\mathrm{kg/m^{3}}$。",
                  ),
                },
              ]
            : []),
        ],
        solution: withCheck(
          t(
            `From the balance, $m = ${show(sum(s.weights))} + ${show(s.rider)} = ${qty(m, "g")}$. The volume is $V = ${s.v2} - ${s.v1} = ${qty(V, "cm^3")}$. So $\\rho = \\dfrac{${show(m)}}{${show(V)}} = ${qty(rho, "g/cm^3")}${kg ? ` = ${qty(scale(rho), "kg/m^3")}` : ""}$.`,
            `由天平，$m = ${show(sum(s.weights))} + ${show(s.rider)} = ${qty(m, "g")}$。体积 $V = ${s.v2} - ${s.v1} = ${qty(V, "cm^3")}$。所以 $\\rho = \\dfrac{${show(m)}}{${show(V)}} = ${qty(rho, "g/cm^3")}${kg ? ` = ${qty(scale(rho), "kg/m^3")}` : ""}$。`,
          ),
          t(`$${show(rho)} \\times ${show(V)} = ${show(m)}$, the mass. ✓`, `$${show(rho)} \\times ${show(V)} = ${show(m)}$，等于质量。✓`),
        ),
      }),
      figure: fig(
        balance({ weights: s.weights, rider: s.rider, scale: 5, minor: 0.2 }),
        `Weights of ${grams(s.weights)} lie in a pan, and the rider stands on a scale from 0 to 5 g marked every 0.2 g.`,
        `盘中的砝码为 ${grams(s.weights)}，游码在 0～5 g、分度值 0.2 g 的标尺上。`,
      ),
    };
  },
};

/** LiquidSample is a beaker of liquid weighed before and after pouring some of it into a measuring cylinder. */
interface LiquidSample {
  readonly what: Text;
  readonly m1: string;
  readonly m2: string;
  readonly v: number;
}

const liquidSamples: readonly LiquidSample[] = [
  { what: t("alcohol", "酒精"), m1: "122", m2: "82", v: 50 },
  { what: t("cooking oil", "食用油"), m1: "150.4", m2: "104.4", v: 50 },
  { what: t("milk", "牛奶"), m1: "186.5", m2: "124.7", v: 60 },
  { what: t("tap water", "自来水"), m1: "140", m2: "100", v: 40 },
  { what: t("sea water", "海水"), m1: "171.8", m2: "110", v: 60 },
  { what: t("honey", "蜂蜜"), m1: "164", m2: "108", v: 40 },
  { what: t("salt water", "盐水"), m1: "158", m2: "114", v: 40 },
  { what: t("fruit juice", "果汁"), m1: "175", m2: "115", v: 50 },
  { what: t("soy sauce", "酱油"), m1: "133.6", m2: "85.6", v: 40 },
  { what: t("vinegar", "醋"), m1: "96.8", m2: "54.8", v: 40 },
];

const liquidDensity: KnowledgePointDef = {
  id: "density-of-a-liquid",
  title: t("Measuring the density of a liquid", "测液体的密度"),
  explanation: t(
    `To measure the density of a liquid without losing any of it on the glass:

1. weigh the beaker **with** the liquid: $m_1$;
2. pour **part** of the liquid into a measuring cylinder and read its volume $V$;
3. weigh the beaker with the liquid that is **left**: $m_2$;
4. the liquid in the cylinder has mass $m_1 - m_2$, so $\\rho = \\dfrac{m_1 - m_2}{V}$.

Whatever sticks to the beaker is weighed both times, so it does not spoil the result.

> **Watch out.** $m_1$ includes the beaker; only the difference $m_1 - m_2$ is the mass of the liquid poured out.`,
    `为了不让沾在玻璃壁上的液体影响结果，测液体密度的步骤是：

1. 用天平测出烧杯和液体的总质量 $m_1$；
2. 把烧杯中的**一部分**液体倒入量筒，读出体积 $V$；
3. 测出烧杯和**剩余**液体的质量 $m_2$；
4. 量筒中液体的质量为 $m_1 - m_2$，所以 $\\rho = \\dfrac{m_1 - m_2}{V}$。

沾在烧杯上的液体两次都被称了进去，所以不影响结果。

> **注意。** $m_1$ 包含烧杯的质量；只有差值 $m_1 - m_2$ 才是倒出的液体的质量。`,
  ),
  generate(rng) {
    const s = rng.cycle(liquidSamples);
    const kg = rng.cycle([false, true, false, true, false]);
    const M = n(s.m1).sub(n(s.m2));
    const rho = M.div(n(s.v));
    const scale = (q: Q) => (kg ? q.mul(n(1000)) : q);
    const unitTex = kg ? "\\mathrm{kg/m^{3}}" : "\\mathrm{g/cm^{3}}";
    return quantityProblem({
      prompt: t(
        `To measure the density of ${s.what.en}, a beaker of it is weighed at $${qty(n(s.m1), "g")}$. Some is poured into a measuring cylinder, reading $${qty(s.v, "mL")}$, and the beaker with the rest then weighs $${qty(n(s.m2), "g")}$. What is the density of the ${s.what.en}, in $${unitTex}$?`,
        `测${s.what["zh-CN"]}的密度：烧杯和${s.what["zh-CN"]}的总质量为 $${qty(n(s.m1), "g")}$；把一部分倒入量筒，读数为 $${qty(s.v, "mL")}$；再测出烧杯和剩余${s.what["zh-CN"]}的质量为 $${qty(n(s.m2), "g")}$。${s.what["zh-CN"]}的密度是多少？（单位用 $${unitTex}$）`,
      ),
      answer: scale(rho),
      unit: kg ? "kg/m^3" : "g/cm^3",
      mistakes: [
        {
          value: scale(n(s.m1).div(n(s.v))),
          why: t("$m_1$ includes the beaker and the liquid left in it; use $m_1 - m_2$.", "$m_1$ 包括烧杯和剩余的液体；要用 $m_1 - m_2$。"),
        },
        {
          value: scale(n(s.m2).div(n(s.v))),
          why: t(
            "$m_2$ is the beaker and the liquid left; the liquid in the cylinder is $m_1 - m_2$.",
            "$m_2$ 是烧杯和剩余液体的质量；量筒中液体的质量是 $m_1 - m_2$。",
          ),
        },
        ...(kg
          ? [
              {
                value: rho,
                why: t(
                  "Convert: $1\\ \\mathrm{g/cm^{3}} = 1000\\ \\mathrm{kg/m^{3}}$.",
                  "换算：$1\\ \\mathrm{g/cm^{3}} = 1000\\ \\mathrm{kg/m^{3}}$。",
                ),
              },
            ]
          : []),
      ],
      solution: withCheck(
        t(
          `The liquid poured out has mass $m = ${s.m1} - ${s.m2} = ${qty(M, "g")}$ and volume $${qty(s.v, "cm^3")}$, so $\\rho = \\dfrac{${show(M)}}{${s.v}} = ${qty(rho, "g/cm^3")}${kg ? ` = ${qty(scale(rho), "kg/m^3")}` : ""}$.`,
          `倒出的液体质量 $m = ${s.m1} - ${s.m2} = ${qty(M, "g")}$，体积 $${qty(s.v, "cm^3")}$，所以 $\\rho = \\dfrac{${show(M)}}{${s.v}} = ${qty(rho, "g/cm^3")}${kg ? ` = ${qty(scale(rho), "kg/m^3")}` : ""}$。`,
        ),
        t(
          "Liquids we drink and cook with have densities close to that of water, $1\\ \\mathrm{g/cm^{3}}$. ✓",
          "日常液体的密度都与水的密度 $1\\ \\mathrm{g/cm^{3}}$ 相差不大。✓",
        ),
      ),
    });
  },
};

const densityErrors: readonly Situation[] = [
  {
    q: t(
      "A student measures a stone's volume first by displacement, then takes it out and weighs it. Is the density found too large or too small?",
      "一位同学先用排水法测石块的体积，再把石块取出来称质量。测得的密度偏大还是偏小？",
    ),
    a: t("Too large", "偏大"),
    wrong: [
      {
        text: t("Too small", "偏小"),
        why: t("Water clinging to the stone adds to its mass, not its volume.", "石块上沾的水使质量偏大，而不是体积。"),
      },
      { text: t("Exactly right", "准确"), why: t("The wet stone weighs more than the dry one.", "湿石块比干石块重。") },
    ],
    reason: t(
      "The wet stone carries water onto the balance, so $m$ is too large and $\\rho = m/V$ is **too large**.",
      "湿石块带着水被称量，$m$ 偏大，$\\rho = m/V$ **偏大**。",
    ),
  },
  {
    q: t(
      "To measure a liquid, a student weighs an empty beaker, fills it and weighs it, then pours all the liquid into a cylinder. Is the density too large or too small?",
      "测液体密度时，一位同学先称空烧杯，再称装了液体的烧杯，然后把液体全部倒入量筒。测得的密度偏大还是偏小？",
    ),
    a: t("Too large", "偏大"),
    wrong: [
      {
        text: t("Too small", "偏小"),
        why: t("Some liquid stays in the beaker, so the volume measured is too small.", "有液体留在烧杯中，测得的体积偏小。"),
      },
      {
        text: t("Exactly right", "准确"),
        why: t("Liquid left on the glass is weighed but not measured.", "残留的液体被称了质量，却没有量到体积。"),
      },
    ],
    reason: t(
      "Liquid left on the beaker is in $m$ but not in $V$, so $V$ is too small and $\\rho$ is **too large**.",
      "残留在烧杯中的液体计入了质量，却没计入体积，$V$ 偏小，$\\rho$ **偏大**。",
    ),
  },
  {
    q: t(
      "A stone soaks up some water when lowered into the cylinder. Is its density found too large or too small (weighed dry first)?",
      "石块放入量筒后会吸水（先称干石块的质量）。测得的密度偏大还是偏小？",
    ),
    a: t("Too large", "偏大"),
    wrong: [
      {
        text: t("Too small", "偏小"),
        why: t("Absorbed water makes the level rise less, so $V$ is too small.", "吸水使水面上升得少，$V$ 偏小。"),
      },
      { text: t("Exactly right", "准确"), why: t("The water it soaks up is lost from the reading.", "被吸进去的水使读数变小了。") },
    ],
    reason: t(
      "Water soaked up leaves the level lower, so $V$ is too small and $\\rho$ **too large**.",
      "吸进去的水使水面偏低，$V$ 偏小，$\\rho$ **偏大**。",
    ),
  },
  {
    q: t("When measuring a stone's density, why is its mass measured before its volume?", "测石块密度时，为什么先测质量后测体积？"),
    a: t("After the volume is measured the stone is wet, which would add to its mass", "测完体积后石块是湿的，会使质量偏大"),
    wrong: [
      {
        text: t("The balance must be used first", "天平必须先用"),
        why: t("The order matters because of the water.", "顺序重要是因为水的缘故。"),
      },
      {
        text: t("The order makes no difference", "先后顺序没有影响"),
        why: t("Water on the stone would make the mass too large.", "石块上的水会使质量偏大。"),
      },
    ],
    reason: t(
      "**After the volume is measured the stone is wet, which would add to its mass.**",
      "**测完体积后石块是湿的，会使质量偏大。**",
    ),
  },
  {
    q: t(
      "What is the formula for the density of a liquid measured with the beaker weighed before and after pouring?",
      '用"剩余法"测液体密度时，密度的表达式是什么？',
    ),
    a: t("ρ = (m₁ − m₂) / V", "ρ = (m₁ − m₂) / V"),
    wrong: [
      { text: t("ρ = m₁ / V", "ρ = m₁ / V"), why: t("m₁ includes the beaker.", "m₁ 包括烧杯。") },
      { text: t("ρ = V / (m₁ − m₂)", "ρ = V / (m₁ − m₂)"), why: t("Density is mass over volume.", "密度是质量除以体积。") },
    ],
    reason: t(
      "The liquid in the cylinder has mass $m_1 - m_2$ and volume $V$: **ρ = (m₁ − m₂) / V**.",
      "量筒中液体的质量为 $m_1 - m_2$，体积为 $V$：**ρ = (m₁ − m₂) / V**。",
    ),
  },
  {
    q: t(
      "Weighing a stone, a student uses a weight that is worn. Is the density found too large or too small?",
      "称石块质量时用了磨损的砝码，测得的密度偏大还是偏小？",
    ),
    a: t("Too large", "偏大"),
    wrong: [
      { text: t("Too small", "偏小"), why: t("Worn weights are counted at more than they are.", "磨损的砝码按大于实际的标称值计算。") },
      { text: t("Exactly right", "准确"), why: t("The mass is overstated.", "质量被多算了。") },
    ],
    reason: t("A worn weight makes $m$ too large, so $\\rho$ is **too large**.", "磨损的砝码使 $m$ 偏大，所以 $\\rho$ **偏大**。"),
  },
  {
    q: t(
      "Reading the water level after lowering in a stone, a student looks down from above. Is the density found too large or too small?",
      "放入石块后读量筒时俯视，测得的密度偏大还是偏小？",
    ),
    a: t("Too small", "偏小"),
    wrong: [
      { text: t("Too large", "偏大"), why: t("Looking down makes $V_2$ too large, so $V$ is too large.", "俯视使 $V_2$ 偏大，$V$ 偏大。") },
      { text: t("Exactly right", "准确"), why: t("The reading is off, so the result is off.", "读数有误，结果也有误。") },
    ],
    reason: t(
      "Looking down reads $V_2$ too large, so $V$ is too large and $\\rho$ **too small**.",
      "俯视使 $V_2$ 偏大，$V$ 偏大，$\\rho$ **偏小**。",
    ),
  },
  {
    q: t(
      "A student uses a thick rope instead of a thin thread to lower a stone into the cylinder. Is the density found too large or too small?",
      "用粗绳代替细线把石块放入量筒，测得的密度偏大还是偏小？",
    ),
    a: t("Too small", "偏小"),
    wrong: [
      { text: t("Too large", "偏大"), why: t("The rope's own volume adds to the rise.", "粗绳自身的体积也使水面上升。") },
      { text: t("Exactly right", "准确"), why: t("A thick rope's volume cannot be neglected.", "粗绳的体积不能忽略。") },
    ],
    reason: t("The rope in the water adds to $V$, so $\\rho$ is **too small**.", "浸入水中的粗绳使 $V$ 偏大，所以 $\\rho$ **偏小**。"),
  },
  {
    q: t("Which instruments are needed to measure the density of a stone?", "测石块的密度需要哪些测量工具？"),
    a: t("A balance and a measuring cylinder", "天平和量筒"),
    wrong: [
      { text: t("A ruler and a stopwatch", "刻度尺和停表"), why: t("Those measure length and time.", "它们测量长度和时间。") },
      {
        text: t("A thermometer and a balance", "温度计和天平"),
        why: t("Temperature is not needed; volume is.", "不需要温度，需要的是体积。"),
      },
    ],
    reason: t(
      "$\\rho = m/V$ needs a mass and a volume: **a balance and a measuring cylinder**.",
      "$\\rho = m/V$ 需要质量和体积：**天平和量筒**。",
    ),
  },
  {
    q: t(
      "The balance was zeroed with the rider at 0.4 g instead of 0. Is the mass found too large or too small?",
      "调节天平平衡时游码没有归零，停在 0.4 g 处。测得的质量偏大还是偏小？",
    ),
    a: t("Too large", "偏大"),
    wrong: [
      {
        text: t("Too small", "偏小"),
        why: t("The reading counts the rider from 0, so 0.4 g is added falsely.", "读数从 0 算起游码示数，多算了 0.4 g。"),
      },
      { text: t("Exactly right", "准确"), why: t("The starting 0.4 g is included in every reading.", "起始的 0.4 g 被算进了每次读数。") },
    ],
    reason: t("The 0.4 g it started at is wrongly counted: **too large**.", "起始的 0.4 g 被错误地计入：**偏大**。"),
  },
];

const densityErrorsKp: KnowledgePointDef = {
  id: "errors-in-measuring-density",
  title: t("Errors in measuring density", "测密度的误差分析"),
  explanation: t(
    `To judge whether a measured density $\\rho = \\dfrac{m}{V}$ is too large or too small, ask which of $m$ and $V$ the mistake changes and which way:

- $m$ too large, or $V$ too small, makes $\\rho$ **too large**;
- $m$ too small, or $V$ too large, makes $\\rho$ **too small**.

Common causes: a solid weighed wet after its volume was measured ($m$ too large); liquid left in a beaker that was weighed full ($V$ too small); a solid that soaks up water ($V$ too small); a thick thread ($V$ too large).

> **Watch out.** Find which quantity is wrong first; only then decide the direction of $\\rho$.`,
    `判断测得的密度 $\\rho = \\dfrac{m}{V}$ 偏大还是偏小，先看错误影响了 $m$ 还是 $V$，以及向哪个方向影响：

- $m$ 偏大或 $V$ 偏小，$\\rho$ **偏大**；
- $m$ 偏小或 $V$ 偏大，$\\rho$ **偏小**。

常见原因：先测体积后称质量，固体沾水（$m$ 偏大）；把烧杯中的液体全部倒入量筒，有残留（$V$ 偏小）；固体吸水（$V$ 偏小）；用粗绳（$V$ 偏大）。

> **注意。** 先找出是哪个量有误差，再判断 $\\rho$ 的偏差方向。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      densityErrors,
      t(
        "Decide which of m and V the mistake changes, then the direction of ρ = m/V.",
        "先判断错误影响的是 m 还是 V，再判断 ρ = m/V 的偏差方向。",
      ),
    ),
};

/** measuringDensity teaches measuring the density of solids and liquids with a balance and a measuring cylinder. */
export const measuringDensity: TopicDef = {
  id: "measuring-density",
  title: t("Measuring Density", "测量物质的密度"),
  summary: t(
    "Measure the density of a solid and of a liquid with a balance and a measuring cylinder, and judge the direction of errors.",
    "用天平和量筒测固体和液体的密度，并分析误差的方向。",
  ),
  strand: "mechanics",
  prerequisites: ["density", "mass-and-the-balance", "measuring-volume"],
  encompasses: [
    { topic: "density", weight: 0.3 },
    { topic: "mass-and-the-balance", weight: 0.3 },
    { topic: "measuring-volume", weight: 0.3 },
  ],
  intro: t(
    `Is this stone granite or marble? Is this ring silver? Is this milk watered down? Each question is answered by a density, and a density is found from a mass and a volume: $\\rho = m/V$.

With a balance and a measuring cylinder you can measure both. The order of the steps matters: done carelessly, water clinging to a stone or milk left in a beaker makes the answer too large or too small.

In this lesson we measure the densities of solids and liquids and work out which way each mistake pushes the result.`,
    `这块石头是花岗岩还是大理石？这枚戒指是银的吗？这瓶牛奶掺水了吗？这些问题都可以用密度来回答，而密度由质量和体积求出：$\\rho = m/V$。

用天平和量筒就能测出质量和体积。步骤的先后很重要：如果不仔细，石块上沾的水、烧杯里剩下的牛奶都会使结果偏大或偏小。

这节课测量固体和液体的密度，并分析每种错误使结果偏向哪一边。`,
  ),
  knowledgePoints: [solidDensity, liquidDensity, densityErrorsKp],
};

// Uses of density

/** Material is a substance in the density table, in grams per cubic centimetre. */
interface Material {
  readonly name: Text;
  readonly rho: string;
}

const table: readonly Material[] = [
  { name: t("oak", "橡木"), rho: "0.7" },
  { name: t("ice", "冰"), rho: "0.9" },
  { name: t("glass", "玻璃"), rho: "2.5" },
  { name: t("aluminium", "铝"), rho: "2.7" },
  { name: t("iron", "铁"), rho: "7.9" },
  { name: t("copper", "铜"), rho: "8.9" },
  { name: t("silver", "银"), rho: "10.5" },
  { name: t("lead", "铅"), rho: "11.3" },
  { name: t("gold", "金"), rho: "19.3" },
];

const tableText = (en: boolean) => table.map((m) => `${en ? m.name.en : m.name["zh-CN"]} ${m.rho}`).join(en ? ", " : "，");

const identifyCases: readonly [number, number][] = [
  [4, 20],
  [6, 10],
  [3, 5],
  [7, 4],
  [5, 2],
  [2, 30],
  [8, 6],
  [0, 50],
  [1, 40],
  [4, 15],
  [5, 8],
  [3, 12],
];

const identify: KnowledgePointDef = {
  id: "identify-the-substance",
  title: t("Identifying a substance", "鉴别物质"),
  explanation: t(
    `Different substances usually have different densities, so a measured density, compared with a table, tells what a body is made of. Some densities in $\\mathrm{g/cm^{3}}$:

| oak | ice | glass | aluminium | iron | copper | silver | lead | gold |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0.7 | 0.9 | 2.5 | 2.7 | 7.9 | 8.9 | 10.5 | 11.3 | 19.3 |

> **Watch out.** Compare in the same unit: $7900\\ \\mathrm{kg/m^{3}}$ is $7.9\\ \\mathrm{g/cm^{3}}$, iron.`,
    `不同物质的密度一般不同，所以测出密度后与密度表对照，就可以知道物体是由什么物质组成的。几种物质的密度（$\\mathrm{g/cm^{3}}$）：

| 橡木 | 冰 | 玻璃 | 铝 | 铁 | 铜 | 银 | 铅 | 金 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0.7 | 0.9 | 2.5 | 2.7 | 7.9 | 8.9 | 10.5 | 11.3 | 19.3 |

> **注意。** 要用相同的单位比较：$7900\\ \\mathrm{kg/m^{3}}$ 就是 $7.9\\ \\mathrm{g/cm^{3}}$，是铁。`,
  ),
  generate(rng) {
    const [i, V] = rng.cycle(identifyCases);
    const mat = table[i] as Material;
    const m = n(mat.rho).mul(n(V));
    const near = [i - 1, i + 1, i + 2, i - 2].filter((j) => j >= 0 && j < table.length).slice(0, 3);
    const rho = n(mat.rho);
    return choiceProblem(rng, {
      prompt: t(
        `A solid block has a mass of $${qty(m, "g")}$ and a volume of $${qty(V, "cm^3")}$. Using the densities (in g/cm³) ${tableText(true)}, what is it most likely made of?`,
        `一个实心块的质量为 $${qty(m, "g")}$，体积为 $${qty(V, "cm^3")}$。根据密度表（单位 g/cm³）${tableText(false)}，它最可能是由什么物质制成的？`,
      ),
      correct: mat.name,
      wrong: near.map((j) => {
        const o = table[j] as Material;
        return {
          text: o.name,
          why: t(
            `${cap(o.name.en)} has a density of $${o.rho}\\ \\mathrm{g/cm^{3}}$, but $\\frac{m}{V}$ here is $${show(rho)}$.`,
            `${o.name["zh-CN"]}的密度是 $${o.rho}\\ \\mathrm{g/cm^{3}}$，而这里 $\\frac{m}{V}$ 是 $${show(rho)}$。`,
          ),
        };
      }),
      solution: withCheck(
        t(
          `$\\rho = \\dfrac{m}{V} = \\dfrac{${show(m)}}{${V}} = ${qty(rho, "g/cm^3")}$, the density of **${mat.name.en}**.`,
          `$\\rho = \\dfrac{m}{V} = \\dfrac{${show(m)}}{${V}} = ${qty(rho, "g/cm^3")}$，是**${mat.name["zh-CN"]}**的密度。`,
        ),
        t(`$${mat.rho} \\times ${V} = ${show(m)}$. ✓`, `$${mat.rho} \\times ${V} = ${show(m)}$。✓`),
      ),
    });
  },
};

/** Ball is a metal ball of a given mass and outer volume, possibly hollow. */
interface Ball {
  readonly metal: number;
  readonly m: string;
  readonly v: number;
}

const balls: readonly Ball[] = [
  { metal: 5, m: "89", v: 20 },
  { metal: 4, m: "158", v: 30 },
  { metal: 3, m: "54", v: 30 },
  { metal: 5, m: "178", v: 25 },
  { metal: 4, m: "237", v: 40 },
  { metal: 3, m: "135", v: 60 },
  { metal: 4, m: "79", v: 15 },
  { metal: 3, m: "81", v: 36 },
  { metal: 5, m: "267", v: 40 },
  { metal: 7, m: "113", v: 15 },
  { metal: 4, m: "395", v: 60 },
];

const hollowBall: KnowledgePointDef = {
  id: "hollow-ball",
  title: t("Is the ball hollow?", "空心球问题"),
  explanation: t(
    `A metal ball of mass $m$ and outer volume $V$ may be hollow inside. The metal itself takes up only
$$V_{\\text{metal}} = \\frac{m}{\\rho_{\\text{metal}}},$$
so if $V_{\\text{metal}} < V$ the ball is hollow, and the hollow part has volume
$$V_{\\text{hollow}} = V - \\frac{m}{\\rho_{\\text{metal}}}.$$

The same comparison can be made with densities ($\\frac{m}{V} < \\rho_{\\text{metal}}$ means hollow) or masses ($\\rho_{\\text{metal}} V > m$ means hollow), but only the volumes give the size of the hollow directly.

> **Watch out.** $\\frac{m}{\\rho}$ is the volume of the metal, not of the hollow; subtract it from the outer volume.`,
    `一个质量为 $m$、外部体积为 $V$ 的金属球，内部可能是空心的。金属本身所占的体积只有
$$V_{\\text{金属}} = \\frac{m}{\\rho_{\\text{金属}}}，$$
若 $V_{\\text{金属}} < V$，球是空心的，空心部分的体积为
$$V_{\\text{空}} = V - \\frac{m}{\\rho_{\\text{金属}}}。$$

也可以比较密度（$\\frac{m}{V} < \\rho_{\\text{金属}}$ 则为空心）或质量（$\\rho_{\\text{金属}} V > m$ 则为空心），但只有比较体积才能直接求出空心部分的大小。

> **注意。** $\\frac{m}{\\rho}$ 是金属的体积，不是空心部分的体积；要用外部体积减去它。`,
  ),
  generate(rng) {
    const b = rng.cycle(balls);
    const mat = table[b.metal] as Material;
    const rho = n(mat.rho);
    const metalV = n(b.m).div(rho);
    const hollow = n(b.v).sub(metalV);
    return quantityProblem({
      prompt: t(
        `${/^[aeiou]/.test(mat.name.en) ? "An" : "A"} ${mat.name.en} ball has a mass of $${qty(n(b.m), "g")}$ and a volume of $${qty(b.v, "cm^3")}$. The density of ${mat.name.en} is $${qty(rho, "g/cm^3")}$. What is the volume of the hollow inside it?`,
        `一个${mat.name["zh-CN"]}球的质量为 $${qty(n(b.m), "g")}$，体积为 $${qty(b.v, "cm^3")}$，${mat.name["zh-CN"]}的密度为 $${qty(rho, "g/cm^3")}$。它空心部分的体积是多少？`,
      ),
      answer: hollow,
      unit: "cm^3",
      mistakes: [
        {
          value: metalV,
          why: t(
            "$\\frac{m}{\\rho}$ is the volume of the metal; the hollow is what remains of the outer volume.",
            "$\\frac{m}{\\rho}$ 是金属的体积；空心部分是外部体积剩下的部分。",
          ),
        },
        { value: n(b.v), why: t("That is the whole ball; subtract the metal.", "这是整个球的体积，要减去金属的体积。") },
      ],
      solution: withCheck(
        t(
          `The metal takes up $V_{\\text{metal}} = \\dfrac{${b.m}}{${mat.rho}} = ${qty(metalV, "cm^3")}$, less than $${qty(b.v, "cm^3")}$, so the ball is hollow: $V_{\\text{hollow}} = ${b.v} - ${show(metalV)} = ${qty(hollow, "cm^3")}$.`,
          `金属的体积 $V_{\\text{金属}} = \\dfrac{${b.m}}{${mat.rho}} = ${qty(metalV, "cm^3")}$，小于 $${qty(b.v, "cm^3")}$，所以球是空心的：$V_{\\text{空}} = ${b.v} - ${show(metalV)} = ${qty(hollow, "cm^3")}$。`,
        ),
        t(`$${mat.rho} \\times ${show(metalV)} = ${b.m}$, the mass. ✓`, `$${mat.rho} \\times ${show(metalV)} = ${b.m}$，等于质量。✓`),
      ),
    });
  },
};

/** Conversion is a use of density to find a mass or a volume that cannot be measured directly. */
type Conversion = (rng: Rng) => Problem;

const iceToWater: Conversion = (rng) => {
  const V = rng.cycle([100, 50, 200, 500, 30, 250]);
  const water = n(V).mul(n("0.9"));
  return quantityProblem({
    prompt: t(
      `A block of ice of volume $${qty(V, "cm^3")}$ melts completely. What volume of water does it make? (Ice $0.9\\ \\mathrm{g/cm^{3}}$, water $1\\ \\mathrm{g/cm^{3}}$.)`,
      `体积为 $${qty(V, "cm^3")}$ 的冰全部熔化成水，水的体积是多少？（冰的密度 $0.9\\ \\mathrm{g/cm^{3}}$，水的密度 $1\\ \\mathrm{g/cm^{3}}$）`,
    ),
    answer: water,
    unit: "cm^3",
    mistakes: [
      {
        value: n(V),
        why: t("The mass stays the same, not the volume; water is denser than ice.", "熔化前后质量不变，体积会变；水的密度比冰大。"),
      },
      {
        value: n(V).div(n("0.9")),
        why: t("Water is denser, so the same mass takes less volume, not more.", "水的密度大，同样质量的水体积更小，而不是更大。"),
      },
    ],
    solution: withCheck(
      t(
        `The mass does not change: $m = 0.9 \\times ${V} = ${qty(water, "g")}$. As water, $V = \\dfrac{${show(water)}}{1} = ${qty(water, "cm^3")}$.`,
        `熔化前后质量不变：$m = 0.9 \\times ${V} = ${qty(water, "g")}$。变成水后，$V = \\dfrac{${show(water)}}{1} = ${qty(water, "cm^3")}$。`,
      ),
      t("Water is denser than ice, so the volume shrinks. ✓", "水的密度比冰大，所以体积变小。✓"),
    ),
  });
};

const bigRock: Conversion = (rng) => {
  const [m, v, big] = rng.cycle([
    [52, 20, 30],
    [27, 10, 20],
    [56, 20, 15],
    [78, 30, 40],
    [25, 10, 12],
  ] as const);
  const rho = n(m).div(n(v)).mul(n(1000));
  const M = rho.mul(n(big));
  return quantityProblem({
    prompt: t(
      `A sample chipped from a large stone monument has a mass of $${qty(m, "g")}$ and a volume of $${qty(v, "cm^3")}$. The monument's volume is $${qty(big, "m^3")}$. What is its mass?`,
      `从一块大石碑上取下的样品质量为 $${qty(m, "g")}$，体积为 $${qty(v, "cm^3")}$。石碑的体积为 $${qty(big, "m^3")}$，它的质量是多少？`,
    ),
    answer: M,
    unit: "kg",
    mistakes: [
      {
        value: n(m).div(n(v)).mul(n(big)),
        why: t(
          "Convert the density to $\\mathrm{kg/m^{3}}$ before multiplying by a volume in $\\mathrm{m^{3}}$.",
          "密度要换算成 $\\mathrm{kg/m^{3}}$，再乘以以 $\\mathrm{m^{3}}$ 为单位的体积。",
        ),
      },
    ],
    solution: withCheck(
      t(
        `The sample gives $\\rho = \\dfrac{${m}}{${v}} = ${show(n(m).div(n(v)))}\\ \\mathrm{g/cm^{3}} = ${qty(rho, "kg/m^3")}$. The monument is the same stone: $m = \\rho V = ${show(rho)} \\times ${big} = ${qty(M, "kg")}$.`,
        `由样品得 $\\rho = \\dfrac{${m}}{${v}} = ${show(n(m).div(n(v)))}\\ \\mathrm{g/cm^{3}} = ${qty(rho, "kg/m^3")}$。石碑是同种石料：$m = \\rho V = ${show(rho)} \\times ${big} = ${qty(M, "kg")}$。`,
      ),
      t("The density of a substance does not depend on the size of the piece. ✓", "物质的密度与样品的大小无关。✓"),
    ),
  });
};

const bottle: Conversion = (rng) => {
  const [liquid, rho, L] = rng.cycle([
    [t("cooking oil", "食用油"), "0.92", 5],
    [t("alcohol", "酒精"), "0.8", 2],
    [t("soy sauce", "酱油"), "1.2", 0.5],
    [t("honey", "蜂蜜"), "1.4", 1],
    [t("milk", "牛奶"), "1.03", 2],
  ] as const);
  const mass = n(rho).mul(n(L));
  return quantityProblem({
    prompt: t(
      `A bottle holds $${qty(n(L), "L")}$ of ${liquid.en}, whose density is $${qty(n(rho), "g/cm^3")}$. What is the mass of the ${liquid.en}?`,
      `一个瓶子装有 $${qty(n(L), "L")}$ ${liquid["zh-CN"]}，${liquid["zh-CN"]}的密度为 $${qty(n(rho), "g/cm^3")}$。${liquid["zh-CN"]}的质量是多少？`,
    ),
    answer: mass,
    unit: "kg",
    mistakes: [
      {
        value: n(L),
        why: t("Only water has a mass of 1 kg per litre; use this liquid's density.", "只有水是每升 1 kg；要用这种液体的密度。"),
      },
    ].filter((x) => !x.value.eq(mass)),
    solution: withCheck(
      t(
        `$${show(n(L))}\\ \\mathrm{L} = ${show(n(L).mul(n(1000)))}\\ \\mathrm{cm^{3}}$, so $m = \\rho V = ${rho} \\times ${show(n(L).mul(n(1000)))} = ${qty(mass.mul(n(1000)), "g")} = ${qty(mass, "kg")}$.`,
        `$${show(n(L))}\\ \\mathrm{L} = ${show(n(L).mul(n(1000)))}\\ \\mathrm{cm^{3}}$，所以 $m = \\rho V = ${rho} \\times ${show(n(L).mul(n(1000)))} = ${qty(mass.mul(n(1000)), "g")} = ${qty(mass, "kg")}$。`,
      ),
      t(`A litre of it is $${rho}\\ \\mathrm{kg}$, close to a litre of water. ✓`, `每升约 $${rho}\\ \\mathrm{kg}$，与 1 升水相近。✓`),
    ),
  });
};

const indirect: KnowledgePointDef = {
  id: "mass-or-volume-by-density",
  title: t("Finding mass or volume by density", "利用密度求质量或体积"),
  explanation: t(
    `Density lets us find what cannot be weighed or measured directly:

- the mass of a huge body from its volume, $m = \\rho V$, with $\\rho$ found from a small sample of the same material;
- the volume of something from its mass, $V = \\dfrac{m}{\\rho}$;
- what happens when the state changes: mass stays the same, so when ice ($0.9\\ \\mathrm{g/cm^{3}}$) melts, its volume shrinks to $0.9$ of what it was, and when water freezes it expands, which is why frozen pipes burst.

> **Watch out.** Keep units consistent: $\\mathrm{g}$ with $\\mathrm{cm^{3}}$ and $\\mathrm{g/cm^{3}}$, or $\\mathrm{kg}$ with $\\mathrm{m^{3}}$ and $\\mathrm{kg/m^{3}}$; $1\\ \\mathrm{L} = 1000\\ \\mathrm{cm^{3}}$.`,
    `利用密度可以求出不便直接测量的量：

- 由体积求庞大物体的质量 $m = \\rho V$，$\\rho$ 可以由同种材料的小样品测出；
- 由质量求体积 $V = \\dfrac{m}{\\rho}$；
- 物态变化时质量不变：冰（$0.9\\ \\mathrm{g/cm^{3}}$）熔化成水，体积变为原来的 $0.9$；水结成冰，体积变大，所以冬天水管会被冻裂。

> **注意。** 单位要统一：$\\mathrm{g}$、$\\mathrm{cm^{3}}$ 配 $\\mathrm{g/cm^{3}}$，$\\mathrm{kg}$、$\\mathrm{m^{3}}$ 配 $\\mathrm{kg/m^{3}}$；$1\\ \\mathrm{L} = 1000\\ \\mathrm{cm^{3}}$。`,
  ),
  generate: (rng) => rng.cycle([iceToWater, bigRock, bottle])(rng),
};

/** usesOfDensity teaches identifying substances, hollow balls, and finding masses and volumes by density. */
export const usesOfDensity: TopicDef = {
  id: "uses-of-density",
  title: t("Uses of Density", "密度的应用"),
  summary: t(
    "Identify a substance by its density, find the hollow in a metal ball, and find masses and volumes that cannot be measured directly.",
    "用密度鉴别物质，求金属球空心部分的体积，并求不便直接测量的质量和体积。",
  ),
  strand: "mechanics",
  prerequisites: ["density"],
  encompasses: [{ topic: "density", weight: 0.4 }],
  intro: t(
    `A jeweller tests a ring; an engineer needs the mass of a stone monument too big for any scale; a plumber knows that water pipes burst in a hard frost. All of them are using **density**.

Because each substance has its own density, a mass and a volume tell what a thing is made of, or whether a metal ball is hollow inside. And knowing the density, one can find a mass from a volume or a volume from a mass.

In this lesson we put $\\rho = m/V$ to work.`,
    `珠宝商鉴定戒指，工程师要知道一块大到没有秤能称的石碑的质量，水管工知道严冬里水管会冻裂。他们用到的都是**密度**。

每种物质都有自己的密度，所以由质量和体积就能知道物体是由什么物质制成的，或者金属球里面是不是空心的。知道了密度，还能由体积求质量、由质量求体积。

这节课运用 $\\rho = m/V$ 解决实际问题。`,
  ),
  knowledgePoints: [identify, hollowBall, indirect],
};
