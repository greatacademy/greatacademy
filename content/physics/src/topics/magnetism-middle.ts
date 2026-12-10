import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { choiceProblem, qty, quantityProblem, show, solenoid } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));

/** bank makes a knowledge point that asks the situations of a bank. */
const bank = (id: string, title: Text, explanation: Text, items: readonly Situation[], check: Text): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => fromBank(rng, items, check),
});

// Magnets and magnetic fields

const polesBank: readonly Situation[] = [
  {
    q: t("The N pole of one magnet is brought near the N pole of another. What happens?", "一个磁体的 N 极靠近另一个磁体的 N 极，会怎样？"),
    a: t("They repel", "互相排斥"),
    wrong: [
      { text: t("They attract", "互相吸引"), why: t("Like poles repel.", "同名磁极相互排斥。") },
      {
        text: t("Nothing happens", "没有作用"),
        why: t("Magnetic poles act on each other at a distance.", "磁极之间隔着一段距离也有作用。"),
      },
    ],
    reason: t("Like poles repel: **they repel**.", "同名磁极相互排斥：**互相排斥**。"),
  },
  {
    q: t("Which of these is attracted by a magnet?", "下列物体中能被磁体吸引的是？"),
    a: t("An iron nail", "铁钉"),
    wrong: [
      { text: t("A copper coin", "铜币"), why: t("Copper is not magnetic.", "铜不是磁性材料。") },
      { text: t("An aluminium can", "铝罐"), why: t("Aluminium is not magnetic.", "铝不是磁性材料。") },
    ],
    reason: t("Magnets attract iron, cobalt and nickel: **an iron nail**.", "磁体能吸引铁、钴、镍：**铁钉**。"),
  },
  {
    q: t("Where is a bar magnet's magnetism strongest?", "条形磁体哪里的磁性最强？"),
    a: t("At its two ends", "两端"),
    wrong: [
      { text: t("In the middle", "中间"), why: t("The middle hardly attracts iron filings.", "中间几乎吸不住铁屑。") },
      { text: t("The same everywhere", "处处相同"), why: t("Filings gather at the ends.", "铁屑集中在两端。") },
    ],
    reason: t("The poles are at the ends: **at its two ends**.", "磁极在两端：**两端**。"),
  },
  {
    q: t("A bar magnet hung freely by a thread comes to rest pointing...", "用细线悬挂的条形磁体静止时指向……"),
    a: t("North and south", "南北方向"),
    wrong: [
      { text: t("East and west", "东西方向"), why: t("The Earth's field turns it north–south.", "地磁场使它指南北。") },
      { text: t("Any direction", "任意方向"), why: t("It always settles the same way.", "它总是停在同一方向。") },
    ],
    reason: t("Its N pole points north: **north and south**.", "它的 N 极指北：**南北方向**。"),
  },
  {
    q: t("A bar magnet is cut in half across its middle. What does each half have?", "把条形磁体从中间截断，每一段有几个磁极？"),
    a: t("Both an N pole and an S pole", "都有 N 极和 S 极"),
    wrong: [
      { text: t("Only one pole each", "各只有一个磁极"), why: t("A magnet always has two poles.", "磁体总有两个磁极。") },
      { text: t("No poles", "没有磁极"), why: t("Each half is still a magnet.", "每段仍是磁体。") },
    ],
    reason: t("A magnet cannot have a single pole: **both an N pole and an S pole**.", "磁体不可能只有一个磁极：**都有 N 极和 S 极**。"),
  },
  {
    q: t(
      "An iron bar near a magnet attracts iron filings, but stops when the magnet is removed. What is this?",
      "铁棒靠近磁体时能吸引铁屑，移走磁体后就不能了。这是什么现象？",
    ),
    a: t("Temporary magnetization of soft iron", "软铁被暂时磁化"),
    wrong: [
      { text: t("Permanent magnetization", "被永久磁化"), why: t("It lost its magnetism.", "它失去了磁性。") },
      {
        text: t("Charging by friction", "摩擦起电"),
        why: t("Nothing was rubbed, and filings are not attracted by charge here.", "没有摩擦，这是磁现象。"),
      },
    ],
    reason: t(
      "Soft iron is easily magnetized and easily loses it: **temporary magnetization of soft iron**.",
      "软铁容易磁化，也容易退磁：**软铁被暂时磁化**。",
    ),
  },
  {
    q: t("Which is used to make permanent magnets?", "制作永磁体要用？"),
    a: t("Steel", "钢"),
    wrong: [
      { text: t("Soft iron", "软铁"), why: t("Soft iron loses its magnetism easily.", "软铁容易退磁。") },
      { text: t("Copper", "铜"), why: t("Copper cannot be magnetized.", "铜不能被磁化。") },
    ],
    reason: t("Steel keeps its magnetism once magnetized: **steel**.", "钢被磁化后能长期保持磁性：**钢**。"),
  },
  {
    q: t(
      "A steel rod attracts one end of a compass needle and repels the other. What can be said of the rod?",
      "钢棒的一端能吸引小磁针的一极，也能排斥另一极。钢棒怎样？",
    ),
    a: t("It is a magnet", "一定是磁体"),
    wrong: [
      {
        text: t("It is unmagnetized steel", "是未磁化的钢"),
        why: t("Unmagnetized steel attracts both poles.", "未磁化的钢对两极都吸引。"),
      },
      { text: t("It is charged", "带了电"), why: t("Repulsion of a pole shows magnetism.", "排斥磁极说明有磁性。") },
    ],
    reason: t("Only a magnet can repel a pole: **it is a magnet**.", "只有磁体才能排斥磁极：**一定是磁体**。"),
  },
  {
    q: t(
      "Iron filings stick to a magnet's S pole. Bringing the N pole of a second magnet up behind the S pole...",
      "铁屑吸在磁体的 S 极上。把另一磁体的 N 极从后面靠近这个 S 极……",
    ),
    a: t("Weakens the hold, and some filings fall off", "吸力减弱，部分铁屑掉落"),
    wrong: [
      {
        text: t("Holds the filings more strongly", "铁屑被吸得更牢"),
        why: t("Opposite poles side by side cancel each other's effect.", "异名磁极靠在一起会相互削弱。"),
      },
      { text: t("Changes nothing", "没有变化"), why: t("The second pole affects the field there.", "另一磁极改变了那里的磁场。") },
    ],
    reason: t(
      "N and S together partly cancel: **weakens the hold, and some filings fall off**.",
      "N 极和 S 极在一起相互削弱：**吸力减弱，部分铁屑掉落**。",
    ),
  },
  {
    q: t("What is it about a magnet that attracts iron?", "磁体能吸引铁的性质叫？"),
    a: t("Magnetism", "磁性"),
    wrong: [
      { text: t("Electric charge", "电荷"), why: t("Charge attracts light objects of any material.", "电荷吸引的是各种轻小物体。") },
      {
        text: t("Gravity", "重力"),
        why: t("Gravity acts on everything and is tiny between small objects.", "重力作用于一切物体，小物体间很弱。"),
      },
    ],
    reason: t("**Magnetism**.", "**磁性**。"),
  },
];

const fieldBank: readonly Situation[] = [
  {
    q: t("Outside a magnet, which way do field lines run?", "在磁体外部，磁感线的方向是？"),
    a: t("From the N pole to the S pole", "从 N 极出发，回到 S 极"),
    wrong: [
      {
        text: t("From the S pole to the N pole", "从 S 极到 N 极"),
        why: t("Inside the magnet they run S to N.", "磁体内部才是从 S 到 N。"),
      },
      { text: t("From the middle outward", "从中间向外"), why: t("They start and end on the poles.", "它们从磁极出发和终止。") },
    ],
    reason: t("By definition: **from the N pole to the S pole**.", "规定：**从 N 极出发，回到 S 极**。"),
  },
  {
    q: t("The direction of a magnetic field at a point is the direction in which...", "磁场中某点的磁场方向是……"),
    a: t("The N pole of a compass needle there points", "该点小磁针 N 极所指的方向"),
    wrong: [
      { text: t("The S pole of a compass needle there points", "小磁针 S 极所指的方向"), why: t("The N pole is chosen.", "规定用 N 极。") },
      {
        text: t("A piece of iron there moves", "铁块运动的方向"),
        why: t("Iron moves toward stronger fields, not along them.", "铁块向磁场强处运动。"),
      },
    ],
    reason: t("By definition: **the N pole of a compass needle there points**.", "规定：**该点小磁针 N 极所指的方向**。"),
  },
  {
    q: t("Are magnetic field lines real?", "磁感线是真实存在的吗？"),
    a: t("No: they are a model that describes a real field", "不是，它们是描述真实磁场的模型"),
    wrong: [
      {
        text: t("Yes, they are made of iron filings", "是，由铁屑组成"),
        why: t("Filings only show their pattern.", "铁屑只显示了它们的形状。"),
      },
      { text: t("Neither the lines nor the field exist", "磁感线和磁场都不存在"), why: t("The field is real.", "磁场是真实存在的。") },
    ],
    reason: t(
      "The field exists; the lines are drawn to picture it: **no: they are a model that describes a real field**.",
      "磁场真实存在，磁感线是为描述它而画的：**不是，它们是描述真实磁场的模型**。",
    ),
  },
  {
    q: t("Where field lines are closer together, the field is...", "磁感线越密的地方，磁场……"),
    a: t("Stronger", "越强"),
    wrong: [
      { text: t("Weaker", "越弱"), why: t("Crowding shows strength.", "密集表示磁场强。") },
      { text: t("The same as elsewhere", "与别处一样"), why: t("Density shows strength.", "疏密表示强弱。") },
    ],
    reason: t("Density of lines shows strength: **stronger**.", "磁感线疏密表示磁场强弱：**越强**。"),
  },
  {
    q: t("Can two magnetic field lines cross?", "两条磁感线能相交吗？"),
    a: t("No", "不能"),
    wrong: [
      {
        text: t("Yes, near the poles", "能，在磁极附近"),
        why: t("A crossing would give two directions at one point.", "相交意味着一点有两个方向。"),
      },
      { text: t("Yes, anywhere", "能，任何地方"), why: t("The field has one direction at each point.", "每一点磁场只有一个方向。") },
    ],
    reason: t("The field has a single direction at each point: **no**.", "每点磁场方向唯一：**不能**。"),
  },
  {
    q: t("Iron filings sprinkled on a card over a bar magnet show...", "在条形磁体上方的硬纸板上撒铁屑，可以显示……"),
    a: t("The shape of the field", "磁场的分布"),
    wrong: [
      { text: t("The direction of the field", "磁场的方向"), why: t("Filings have no N or S end to show direction.", "铁屑分不出方向。") },
      { text: t("The magnet's mass", "磁体的质量"), why: t("They show the field, not mass.", "它们显示磁场。") },
    ],
    reason: t(
      "Filings line up along the lines but show no direction; compasses do that: **the shape of the field**.",
      "铁屑沿磁感线排列但不能显示方向，方向要用小磁针：**磁场的分布**。",
    ),
  },
  {
    q: t("Between the facing N poles of two bar magnets, the field lines...", "两条形磁体的 N 极相对时，它们之间的磁感线……"),
    a: t("Push away from each other, leaving a gap in the middle", "相互排斥，中间有一处没有磁感线"),
    wrong: [
      {
        text: t("Run straight from one pole to the other", "从一个磁极直接连到另一个"),
        why: t("That happens between N and S.", "那是 N、S 相对的情形。"),
      },
      { text: t("Cross in the middle", "在中间相交"), why: t("Field lines never cross.", "磁感线不相交。") },
    ],
    reason: t(
      "Like poles: lines leave both and bend away: **push away from each other, leaving a gap in the middle**.",
      "同名磁极：磁感线都从磁极出发并相互避开：**相互排斥，中间有一处没有磁感线**。",
    ),
  },
  {
    q: t("Between the facing N and S poles of two magnets, the field lines...", "两磁体的 N 极和 S 极相对时，它们之间的磁感线……"),
    a: t("Run from the N pole across to the S pole", "从 N 极连到 S 极"),
    wrong: [
      { text: t("Leave a gap in the middle", "中间有空白"), why: t("That happens between like poles.", "那是同名磁极相对的情形。") },
      { text: t("Run from S to N", "从 S 极到 N 极"), why: t("Outside a magnet, lines run N to S.", "磁体外部磁感线从 N 到 S。") },
    ],
    reason: t(
      "Opposite poles: lines join them: **run from the N pole across to the S pole**.",
      "异名磁极：磁感线把它们连起来：**从 N 极连到 S 极**。",
    ),
  },
  {
    q: t("What does a magnetic field act on?", "磁场对什么有力的作用？"),
    a: t("Magnets and magnetic materials placed in it", "放入其中的磁体和磁性材料"),
    wrong: [
      { text: t("Any object at all", "任何物体"), why: t("Copper and wood are not affected.", "铜、木头不受作用。") },
      { text: t("Only charged objects", "只有带电体"), why: t("A still charge feels no magnetic force.", "静止的电荷不受磁力。") },
    ],
    reason: t(
      "That is the basic property of a field: **magnets and magnetic materials placed in it**.",
      "这是磁场的基本性质：**放入其中的磁体和磁性材料**。",
    ),
  },
  {
    q: t("Inside a bar magnet, the field lines run...", "在条形磁体内部，磁感线的方向是……"),
    a: t("From the S pole to the N pole", "从 S 极到 N 极"),
    wrong: [
      { text: t("From the N pole to the S pole", "从 N 极到 S 极"), why: t("That is outside the magnet.", "那是磁体外部。") },
      {
        text: t("Nowhere: there is no field inside", "内部没有磁场"),
        why: t("The lines are closed loops through the magnet.", "磁感线是穿过磁体的闭合曲线。"),
      },
    ],
    reason: t("The lines are closed loops: **from the S pole to the N pole**.", "磁感线是闭合曲线：**从 S 极到 N 极**。"),
  },
];

const earthBank: readonly Situation[] = [
  {
    q: t("The Earth's geographic North Pole is near which magnetic pole?", "地理北极附近是地磁的什么极？"),
    a: t("The Earth's magnetic S pole", "地磁 S 极"),
    wrong: [
      {
        text: t("The Earth's magnetic N pole", "地磁 N 极"),
        why: t("A compass's N pole is attracted there, so it must be an S pole.", "小磁针 N 极被吸向那里，那里应是 S 极。"),
      },
      { text: t("Neither", "都不是"), why: t("The magnetic poles lie near the geographic ones.", "地磁两极在地理两极附近。") },
    ],
    reason: t(
      "Unlike poles attract a compass's N pole northward: **the Earth's magnetic S pole**.",
      "异名磁极相互吸引，小磁针 N 极指北：**地磁 S 极**。",
    ),
  },
  {
    q: t(
      "Who first recorded that the Earth's magnetic poles do not exactly match its geographic poles?",
      "最早记述地磁两极与地理两极不完全重合的是？",
    ),
    a: t("Shen Kuo, in the Song dynasty", "宋代的沈括"),
    wrong: [
      { text: t("Oersted", "奥斯特"), why: t("He discovered that currents make magnetic fields.", "他发现了电流的磁效应。") },
      { text: t("Faraday", "法拉第"), why: t("He discovered electromagnetic induction.", "他发现了电磁感应。") },
    ],
    reason: t("Recorded in his *Dream Pool Essays*: **Shen Kuo, in the Song dynasty**.", "记载于《梦溪笔谈》：**宋代的沈括**。"),
  },
  {
    q: t("Why does a compass point north?", "指南针为什么能指南北？"),
    a: t("The Earth's magnetic field turns it", "受地磁场的作用"),
    wrong: [
      { text: t("Gravity pulls one end", "受重力作用"), why: t("Gravity pulls downward, not north.", "重力竖直向下。") },
      { text: t("The Sun attracts it", "受太阳吸引"), why: t("It works at night too.", "夜间它也能指南北。") },
    ],
    reason: t("The Earth is a giant magnet: **the Earth's magnetic field turns it**.", "地球是一个巨大的磁体：**受地磁场的作用**。"),
  },
  {
    q: t("Which ancient Chinese device used a magnet to show direction?", "我国古代利用磁体指示方向的器具是？"),
    a: t("The sinan (south-pointing spoon)", "司南"),
    wrong: [
      { text: t("The armillary sphere", "浑天仪"), why: t("That shows the heavens.", "它用来观测天象。") },
      { text: t("The seismoscope", "地动仪"), why: t("That detects earthquakes.", "它用来检测地震。") },
    ],
    reason: t(
      "A lodestone spoon whose handle points south: **the sinan (south-pointing spoon)**.",
      "用天然磁石做成的勺，勺柄指南：**司南**。",
    ),
  },
  {
    q: t("The sinan's handle points south. Which pole is its handle?", "司南的勺柄指南，勺柄是什么极？"),
    a: t("Its S pole", "S 极"),
    wrong: [
      { text: t("Its N pole", "N 极"), why: t("The N pole points north.", "N 极指北。") },
      { text: t("It has no pole", "不是磁极"), why: t("It is the end that points.", "指向的一端就是磁极。") },
    ],
    reason: t("The end that points south is the S pole: **its S pole**.", "指南的一端是 S 极：**S 极**。"),
  },
  {
    q: t("Outside the Earth, its magnetic field lines run...", "在地球外部，地磁场的磁感线大致……"),
    a: t("From near the geographic South Pole to near the geographic North Pole", "从地理南极附近出发，到地理北极附近"),
    wrong: [
      {
        text: t("From the geographic North Pole to the South Pole", "从地理北极到地理南极"),
        why: t("The magnetic N pole is near the geographic South Pole.", "地磁 N 极在地理南极附近。"),
      },
      { text: t("From east to west", "从东到西"), why: t("They run roughly north–south.", "它们大致沿南北方向。") },
    ],
    reason: t(
      "Lines leave the magnetic N pole, which lies near the geographic South Pole: **from near the geographic South Pole to near the geographic North Pole**.",
      "磁感线从地磁 N 极（在地理南极附近）出发：**从地理南极附近出发，到地理北极附近**。",
    ),
  },
  {
    q: t("Some birds and pigeons find their way partly by...", "有些鸟类（如信鸽）辨别方向部分依靠……"),
    a: t("Sensing the Earth's magnetic field", "感知地磁场"),
    wrong: [
      { text: t("Following electric wires", "沿电线飞行"), why: t("They cross oceans with no wires.", "它们能飞越没有电线的海洋。") },
      { text: t("Sound echoes", "回声"), why: t("That is bats and dolphins.", "那是蝙蝠和海豚的本领。") },
    ],
    reason: t(
      "Experiments with magnets on pigeons disturb their homing: **sensing the Earth's magnetic field**.",
      "在信鸽身上绑磁体会干扰它们归巢：**感知地磁场**。",
    ),
  },
  {
    q: t("Near a large iron object, a compass...", "在大铁块附近，指南针……"),
    a: t("May point wrongly", "可能指示不准"),
    wrong: [
      { text: t("Works perfectly", "完全不受影响"), why: t("Iron changes the field near it.", "铁会改变附近的磁场。") },
      { text: t("Points east", "指向东方"), why: t("It points toward the iron, wherever it is.", "它偏向铁块，不一定是东。") },
    ],
    reason: t("Iron is magnetized and disturbs the field: **may point wrongly**.", "铁被磁化后会干扰磁场：**可能指示不准**。"),
  },
  {
    q: t("Is the Earth's magnetic field the same everywhere?", "地磁场各处都一样吗？"),
    a: t("No: its strength and direction vary from place to place", "不一样，各处的强弱和方向不同"),
    wrong: [
      { text: t("Yes, exactly the same", "完全一样"), why: t("Like any magnet's field it varies.", "和任何磁场一样，它各处不同。") },
      {
        text: t("There is no field near the equator", "赤道附近没有磁场"),
        why: t("Compasses work at the equator.", "赤道上指南针照样能用。"),
      },
    ],
    reason: t(
      "Like a bar magnet's: **no: its strength and direction vary from place to place**.",
      "与条形磁体的磁场相似：**不一样，各处的强弱和方向不同**。",
    ),
  },
  {
    q: t("A compass needle at rest, far from other magnets, points with its N pole toward...", "远离其他磁体的小磁针静止时，N 极指向……"),
    a: t("Geographic north", "地理北方"),
    wrong: [
      { text: t("Geographic south", "地理南方"), why: t("That is where its S pole points.", "那是 S 极所指。") },
      {
        text: t("The Earth's magnetic N pole", "地磁 N 极"),
        why: t("The Earth's magnetic N pole is in the south.", "地磁 N 极在地理南极附近。"),
      },
    ],
    reason: t("It points to the Earth's magnetic S pole, in the north: **geographic north**.", "它指向位于北方的地磁 S 极：**地理北方**。"),
  },
];

/** magnetsMiddle teaches magnets and their poles, magnetic fields and field lines, and the Earth's field. */
export const magnetsMiddle: TopicDef = {
  id: "magnets-middle",
  title: t("Magnets and Magnetic Fields", "磁现象 磁场"),
  summary: t(
    "Describe magnets, their poles and magnetization, describe a magnetic field with field lines, and explain the Earth's field and the compass.",
    "认识磁体、磁极和磁化，用磁感线描述磁场，解释地磁场和指南针。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: [],
  encompasses: [],
  intro: t(
    `Over two thousand years ago people in China noticed that lodestone pulls iron, and that a spoon carved from it turns to point south. The compass that grew from this guided sailors across oceans.

A magnet acts on iron and on other magnets across empty space, through its **magnetic field**. We cannot see the field, but iron filings and small compasses show its shape and direction.

In this lesson we study magnetic poles, picture magnetic fields with field lines, and explain why a compass points north.`,
    `两千多年前，我国古人就发现磁石能吸铁，用磁石做成的勺子能指南。由此发展出的指南针曾引导航海者穿越大洋。

磁体隔着空间就能对铁和其他磁体产生作用，靠的是**磁场**。磁场看不见，但铁屑和小磁针能显示它的形状和方向。

这节课认识磁极，用磁感线描述磁场，并解释指南针为什么指南北。`,
  ),
  knowledgePoints: [
    bank(
      "magnetic-poles",
      t("Magnetic poles", "磁极"),
      t(
        `A **magnet** attracts iron, cobalt and nickel. Its magnetism is strongest at its two **poles**: the one that points north when it hangs freely is the **N pole**, the other the **S pole**.

**Like poles repel, unlike poles attract.** Every magnet has both poles; cutting it gives two smaller magnets.

Iron or steel near a magnet becomes a magnet itself: it is **magnetized**. Soft iron loses this at once; steel keeps it, making permanent magnets.

> **Watch out.** Only a magnet can **repel** a pole; attraction alone does not prove an object is a magnet.`,
        `**磁体**能吸引铁、钴、镍等物质。磁性最强的两端叫**磁极**：自由悬挂时指北的是 **N 极**，另一端是 **S 极**。

**同名磁极相互排斥，异名磁极相互吸引。** 每个磁体都有两个磁极，把它截断得到两个小磁体。

铁或钢靠近磁体会变成磁体，这叫**磁化**。软铁的磁性很快消失；钢能长期保持，用来做永磁体。

> **注意。** 只有磁体能**排斥**磁极；只看到吸引，不能断定物体是磁体。`,
      ),
      polesBank,
      t("Like poles repel, unlike attract; only a magnet repels.", "同名相斥，异名相吸；只有磁体能排斥磁极。"),
    ),
    bank(
      "field-lines-of-magnets",
      t("Magnetic fields and field lines", "磁场和磁感线"),
      t(
        `Around a magnet is a **magnetic field**, which acts on magnets and magnetic materials placed in it. Its direction at a point is the way a compass needle's **N pole** points there.

**Field lines** picture the field: outside a magnet they run from **N to S**, inside from S to N, making closed loops. Where they crowd together the field is **stronger**. They never cross.

Iron filings show the field's pattern; small compasses show its direction.

> **Watch out.** The field is real; the lines are a model drawn to describe it.`,
        `磁体周围存在**磁场**，它对放入其中的磁体和磁性材料有力的作用。某点磁场的方向就是小磁针在该点 **N 极**所指的方向。

**磁感线**用来描述磁场：在磁体外部从 **N 极到 S 极**，内部从 S 极到 N 极，形成闭合曲线。磁感线越密，磁场越**强**。磁感线不相交。

铁屑可以显示磁场的分布，小磁针可以显示磁场的方向。

> **注意。** 磁场是真实存在的，磁感线是为描述磁场而画的模型。`,
      ),
      fieldBank,
      t("Outside a magnet, lines run N to S; denser means stronger.", "磁体外部磁感线从 N 到 S；越密越强。"),
    ),
    bank(
      "earths-magnetic-field",
      t("The Earth's magnetic field", "地磁场"),
      t(
        `The Earth acts as a giant magnet. Its magnetic **S pole** lies near the **geographic North Pole** and its magnetic N pole near the geographic South Pole, which is why a compass's N pole points north.

The magnetic and geographic poles do not quite coincide; the Song-dynasty scholar **Shen Kuo** was the first to record this. The **sinan**, a lodestone spoon whose handle points south, was an early Chinese compass.

> **Watch out.** "The north magnetic pole" in the Arctic is, as a magnet, an **S** pole: that is why it attracts a compass's N pole.`,
        `地球是一个巨大的磁体。地磁 **S 极**在**地理北极**附近，地磁 N 极在地理南极附近，所以小磁针的 N 极指北。

地磁两极与地理两极并不完全重合，宋代学者**沈括**最早记述了这一现象。**司南**是用磁石做成的勺，勺柄指南，是我国早期的指南工具。

> **注意。** 北极附近的地磁极从磁体角度看是 **S 极**，所以它能吸引小磁针的 N 极。`,
      ),
      earthBank,
      t("The Earth's magnetic S pole is near the geographic North Pole.", "地磁 S 极在地理北极附近。"),
    ),
  ],
};

// Magnetism from electricity

const oerstedBank: readonly Situation[] = [
  {
    q: t("Who first showed that an electric current produces a magnetic field?", "最早发现电流周围存在磁场的科学家是？"),
    a: t("Oersted", "奥斯特"),
    wrong: [
      { text: t("Faraday", "法拉第"), why: t("He found the reverse: magnetism making current.", "他发现的是磁生电。") },
      { text: t("Ohm", "欧姆"), why: t("He found the law of current, voltage and resistance.", "他发现了欧姆定律。") },
    ],
    reason: t("In 1820: **Oersted**.", "1820 年：**奥斯特**。"),
  },
  {
    q: t(
      "A wire runs above a compass needle, along it. What happens when a current flows?",
      "导线在小磁针上方与它平行放置。通电时会怎样？",
    ),
    a: t("The needle turns", "小磁针发生偏转"),
    wrong: [
      { text: t("Nothing", "没有变化"), why: t("The current's field acts on the needle.", "电流的磁场作用于小磁针。") },
      { text: t("The wire is pulled down to the needle", "导线被吸到小磁针上"), why: t("The needle is what turns.", "偏转的是小磁针。") },
    ],
    reason: t("The current makes a magnetic field: **the needle turns**.", "电流周围有磁场：**小磁针发生偏转**。"),
  },
  {
    q: t("In Oersted's experiment, the current is reversed. What happens to the needle?", "奥斯特实验中，改变电流方向，小磁针怎样？"),
    a: t("It turns the opposite way", "向相反方向偏转"),
    wrong: [
      { text: t("It turns the same way", "向相同方向偏转"), why: t("The field reverses with the current.", "磁场方向随电流方向改变。") },
      { text: t("It stops turning", "不再偏转"), why: t("There is still a current.", "仍然有电流。") },
    ],
    reason: t(
      "The field's direction depends on the current's: **it turns the opposite way**.",
      "磁场方向与电流方向有关：**向相反方向偏转**。",
    ),
  },
  {
    q: t("When the current in Oersted's experiment is switched off, the needle...", "奥斯特实验中断开电流后，小磁针……"),
    a: t("Turns back to point north–south", "回到南北指向"),
    wrong: [
      { text: t("Stays turned", "保持偏转"), why: t("With no current there is no extra field.", "没有电流就没有电流的磁场。") },
      { text: t("Spins round and round", "不停转动"), why: t("The Earth's field brings it back to rest.", "地磁场使它回到原位静止。") },
    ],
    reason: t("Only the Earth's field remains: **turns back to point north–south**.", "只剩地磁场：**回到南北指向**。"),
  },
  {
    q: t("For Oersted's experiment to work best, the wire should be laid...", "做奥斯特实验时，导线最好……"),
    a: t("North–south, above the needle", "沿南北方向放在小磁针上方"),
    wrong: [
      {
        text: t("East–west, above the needle", "沿东西方向放在小磁针上方"),
        why: t("Its field there points along the needle already.", "那时电流磁场的方向与小磁针原指向相同或相反。"),
      },
      { text: t("Far from the needle", "远离小磁针"), why: t("The field weakens with distance.", "离得越远磁场越弱。") },
    ],
    reason: t(
      "Then the current's field is east–west, across the needle: **north–south, above the needle**.",
      "这时电流的磁场沿东西方向，与小磁针垂直：**沿南北方向放在小磁针上方**。",
    ),
  },
  {
    q: t("What did Oersted's experiment show?", "奥斯特实验说明了什么？"),
    a: t(
      "There is a magnetic field around a current, whose direction depends on the current's",
      "通电导线周围存在磁场，磁场方向与电流方向有关",
    ),
    wrong: [
      { text: t("A magnet can produce a current", "磁体能产生电流"), why: t("That is electromagnetic induction.", "那是电磁感应。") },
      {
        text: t("A current is pushed by a magnet", "磁体对电流有力的作用"),
        why: t("That came later, the motor effect.", "那是后来发现的通电导体在磁场中受力。"),
      },
    ],
    reason: t(
      "**There is a magnetic field around a current, whose direction depends on the current's**.",
      "**通电导线周围存在磁场，磁场方向与电流方向有关**。",
    ),
  },
  {
    q: t("Winding a wire into a coil and passing a current makes...", "把导线绕成螺线管并通电，会……"),
    a: t("A field like a bar magnet's", "产生与条形磁体相似的磁场"),
    wrong: [
      {
        text: t("No field, as the turns cancel", "各匝相互抵消，没有磁场"),
        why: t("The turns' fields add along the axis.", "各匝的磁场沿轴线相互加强。"),
      },
      { text: t("A field only at its middle", "只在中间有磁场"), why: t("Its ends act as poles.", "两端相当于磁极。") },
    ],
    reason: t(
      "A solenoid behaves like a bar magnet with N and S ends: **a field like a bar magnet's**.",
      "螺线管相当于两端有 N、S 极的条形磁体：**产生与条形磁体相似的磁场**。",
    ),
  },
  {
    q: t("What decides which end of a current-carrying solenoid is its N pole?", "通电螺线管哪端是 N 极由什么决定？"),
    a: t("The direction of the current in its turns", "线圈中电流的方向"),
    wrong: [
      { text: t("The size of the current", "电流的大小"), why: t("That changes the strength, not the poles.", "那只影响磁性强弱。") },
      { text: t("The number of turns", "线圈匝数"), why: t("That changes the strength, not the poles.", "那只影响磁性强弱。") },
    ],
    reason: t(
      "Found by the right-hand grip rule: **the direction of the current in its turns**.",
      "由安培定则判断：**线圈中电流的方向**。",
    ),
  },
  {
    q: t("The field around a long straight wire carrying a current forms...", "通电长直导线周围的磁感线是……"),
    a: t("Circles around the wire", "以导线为中心的同心圆"),
    wrong: [
      {
        text: t("Straight lines along the wire", "沿导线的直线"),
        why: t("Compasses around it point in a ring.", "周围的小磁针排成一圈。"),
      },
      { text: t("Lines from one end to the other", "从一端到另一端"), why: t("A straight wire has no poles.", "直导线没有磁极。") },
    ],
    reason: t(
      "Compasses placed around it point round in a circle: **circles around the wire**.",
      "周围的小磁针沿圆周排列：**以导线为中心的同心圆**。",
    ),
  },
  {
    q: t("Oersted's discovery was important because it first showed...", "奥斯特的发现之所以重要，是因为它首次揭示了……"),
    a: t("A link between electricity and magnetism", "电与磁之间的联系"),
    wrong: [
      { text: t("That magnets attract iron", "磁体能吸铁"), why: t("That was known for thousands of years.", "那是几千年前就知道的。") },
      {
        text: t("That current is made of electrons", "电流由电子组成"),
        why: t("Electrons were found much later.", "电子很久以后才被发现。"),
      },
    ],
    reason: t(
      "Before him they seemed separate: **a link between electricity and magnetism**.",
      "在他以前人们认为电和磁互不相关：**电与磁之间的联系**。",
    ),
  },
];

const solenoidCases = [
  { ends: ["A", "B"], current: "up", ask: "pole" },
  { ends: ["C", "D"], current: "down", ask: "pole" },
  { ends: ["a", "b"], current: "up", ask: "current" },
  { ends: ["E", "F"], current: "down", ask: "current" },
  { ends: ["P", "Q"], current: "down", ask: "pole" },
  { ends: ["M", "K"], current: "up", ask: "pole" },
  { ends: ["c", "d"], current: "down", ask: "current" },
  { ends: ["X", "Y"], current: "up", ask: "current" },
  { ends: ["G", "H"], current: "up", ask: "pole" },
  { ends: ["e", "f"], current: "down", ask: "pole" },
  { ends: ["R", "T"], current: "up", ask: "current" },
  { ends: ["U", "V"], current: "down", ask: "current" },
] as const;

const solenoidPoles: KnowledgePointDef = {
  id: "poles-of-a-solenoid",
  title: t("Poles of a solenoid", "通电螺线管的极性"),
  explanation: t(
    `The **right-hand grip rule** (Ampère's rule): grip the solenoid with the right hand so that the **fingers curl the way the current runs** in the turns; the **thumb** points to its **N pole**.

It works backwards too: knowing the N pole, point the thumb at it, and the fingers show the current's direction.

In a drawing, look at the turns on the **front** of the coil (solid lines): the current in them is the way the fingers on the front of the hand point.

> **Watch out.** Use the **right** hand, and follow the current in the front turns, not the back ones.`,
    `**安培定则**：用右手握住螺线管，让**四指指向螺线管中电流的方向**，则**大拇指**所指的那端就是螺线管的 **N 极**。

反过来也能用：已知 N 极，大拇指指向 N 极，四指的方向就是电流方向。

看图时，看线圈**前面**的导线（实线）：其中电流的方向就是手掌前面四指所指的方向。

> **注意。** 用**右**手；看前面导线中的电流方向，不要看后面的。`,
  ),
  generate(rng) {
    const c = rng.cycle(solenoidCases);
    const [l, r] = c.ends;
    const nEnd = c.current === "up" ? l : r;
    const sEnd = c.current === "up" ? r : l;
    if (c.ask === "pole") {
      const endL = t(`End ${l}`, `${l} 端`);
      const endR = t(`End ${r}`, `${r} 端`);
      const correct = nEnd === l ? endL : endR;
      return {
        ...choiceProblem(rng, {
          prompt: t(
            `The arrows show the current in the front turns of solenoid ${l}${r}. Which end is its N pole?`,
            `箭头表示螺线管 ${l}${r} 前面导线中的电流方向。哪一端是 N 极？`,
          ),
          correct,
          wrong: [
            {
              text: nEnd === l ? endR : endL,
              why: t("Curl the right hand's fingers with the current; the thumb gives N.", "右手四指顺着电流方向，大拇指指向 N 极。"),
            },
          ],
          order: [endL, endR],
          solution: withCheck(
            t(
              `In the front turns the current runs ${c.current}ward. Gripping with the right hand, fingers ${c.current}ward on the front, the thumb points to end ${nEnd}: **end ${nEnd}** is the N pole.`,
              `前面导线中电流向${c.current === "up" ? "上" : "下"}。用右手握住螺线管，四指在前面向${c.current === "up" ? "上" : "下"}，大拇指指向 ${nEnd} 端：**${nEnd} 端**是 N 极。`,
            ),
            t(
              `Then end ${sEnd} is the S pole, and field lines leave the coil at ${nEnd}. ✓`,
              `那么 ${sEnd} 端是 S 极，磁感线从 ${nEnd} 端出来。✓`,
            ),
          ),
        }),
        figure: fig(
          solenoid({ ends: [l, r], current: c.current }),
          `A solenoid with ends ${l} (left) and ${r} (right); arrows on the front turns point ${c.current}.`,
          `螺线管左端为 ${l}，右端为 ${r}；前面导线上的箭头向${c.current === "up" ? "上" : "下"}。`,
        ),
      };
    }
    const up = t("Upward", "向上");
    const down = t("Downward", "向下");
    const correct = c.current === "up" ? up : down;
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `End ${nEnd} of solenoid ${l}${r} is its N pole. Which way does the current run in the front turns?`,
          `螺线管 ${l}${r} 的 ${nEnd} 端是 N 极。前面导线中的电流方向是？`,
        ),
        correct,
        wrong: [
          {
            text: c.current === "up" ? down : up,
            why: t(
              "Point the right thumb at N; the fingers on the front give the current.",
              "右手大拇指指向 N 极，前面四指的方向就是电流方向。",
            ),
          },
        ],
        order: [up, down],
        solution: withCheck(
          t(
            `Point the right thumb at end ${nEnd}. The fingers curl over the front of the coil ${c.current}ward: **${correct.en.toLowerCase()}**.`,
            `右手大拇指指向 ${nEnd} 端，四指在螺线管前面${c.current === "up" ? "向上" : "向下"}弯曲：**${correct["zh-CN"]}**。`,
          ),
          t(
            `Gripping with the fingers ${c.current}ward on the front brings the thumb back to end ${nEnd}. ✓`,
            `反过来，四指在前面${c.current === "up" ? "向上" : "向下"}握住，大拇指正指向 ${nEnd} 端。✓`,
          ),
        ),
      }),
      figure: fig(
        solenoid({ ends: [l, r] }),
        `A solenoid with ends ${l} (left) and ${r} (right), the front turns drawn solid and the back turns dashed.`,
        `螺线管左端为 ${l}，右端为 ${r}；前面的导线画实线，后面的画虚线。`,
      ),
    };
  },
};

const electromagnetBank: readonly Situation[] = [
  {
    q: t("What is inside the coil of an electromagnet?", "电磁铁的线圈中插入的是？"),
    a: t("A soft iron core", "软铁芯"),
    wrong: [
      { text: t("A steel core", "钢芯"), why: t("Steel would stay magnetized when the current stops.", "钢在断电后仍有磁性。") },
      { text: t("A copper core", "铜芯"), why: t("Copper is not magnetic.", "铜不是磁性材料。") },
    ],
    reason: t(
      "Soft iron strengthens the field and loses it when switched off: **a soft iron core**.",
      "软铁芯能大大增强磁性，断电后磁性消失：**软铁芯**。",
    ),
  },
  {
    q: t("Which of these makes an electromagnet stronger?", "下列哪种做法能增强电磁铁的磁性？"),
    a: t("More turns of wire", "增加线圈匝数"),
    wrong: [
      { text: t("Reversing the current", "改变电流方向"), why: t("That swaps the poles only.", "那只改变磁极。") },
      { text: t("Taking out the iron core", "抽出铁芯"), why: t("The core strengthens it.", "铁芯能增强磁性。") },
    ],
    reason: t(
      "Strength grows with current and turns, and with an iron core: **more turns of wire**.",
      "磁性随电流增大、匝数增多而增强，有铁芯更强：**增加线圈匝数**。",
    ),
  },
  {
    q: t("Moving a rheostat's slider to increase the current in an electromagnet...", "移动滑片使电磁铁中电流增大，会……"),
    a: t("Picks up more paper clips", "吸起更多回形针"),
    wrong: [
      { text: t("Picks up fewer", "吸起更少回形针"), why: t("More current, stronger magnet.", "电流越大磁性越强。") },
      { text: t("Swaps its poles", "交换磁极"), why: t("Only reversing the current does that.", "只有改变电流方向才会。") },
    ],
    reason: t("More current, stronger magnetism: **picks up more paper clips**.", "电流越大磁性越强：**吸起更多回形针**。"),
  },
  {
    q: t("In the experiment, how is an electromagnet's strength shown?", "实验中怎样显示电磁铁磁性的强弱？"),
    a: t("By how many paper clips it picks up", "看它吸起回形针的数目"),
    wrong: [
      {
        text: t("By the ammeter's reading", "看电流表示数"),
        why: t("That shows the current, a cause, not the strength.", "那显示的是电流。"),
      },
      { text: t("By the colour of the wire", "看导线颜色"), why: t("Colour says nothing about magnetism.", "颜色与磁性无关。") },
    ],
    reason: t(
      "A hidden quantity shown by an effect: **by how many paper clips it picks up**.",
      "用效果显示不易观察的量（转换法）：**看它吸起回形针的数目**。",
    ),
  },
  {
    q: t("What advantage has an electromagnet over a permanent magnet?", "电磁铁比永磁体好在哪里？"),
    a: t("It can be switched on and off and its strength changed", "磁性有无、强弱可以控制"),
    wrong: [
      { text: t("It never needs electricity", "不需要电"), why: t("It works only with a current.", "它只有通电才有磁性。") },
      { text: t("It has no poles", "没有磁极"), why: t("It has N and S poles like any magnet.", "它和其他磁体一样有 N、S 极。") },
    ],
    reason: t(
      "Controlled by the current: **it can be switched on and off and its strength changed**.",
      "由电流控制：**磁性有无、强弱可以控制**。",
    ),
  },
  {
    q: t("What is a relay?", "电磁继电器是什么？"),
    a: t("A switch worked by an electromagnet", "利用电磁铁控制的开关"),
    wrong: [
      { text: t("A kind of battery", "一种电池"), why: t("It supplies no energy.", "它不提供电能。") },
      { text: t("A meter for current", "一种电流表"), why: t("It switches, it does not measure.", "它是开关，不是测量仪器。") },
    ],
    reason: t(
      "A small current in its coil pulls a contact over: **a switch worked by an electromagnet**.",
      "线圈中的小电流吸动触点：**利用电磁铁控制的开关**。",
    ),
  },
  {
    q: t("Why use a relay?", "为什么要用电磁继电器？"),
    a: t(
      "So a low-voltage, small-current circuit can control a high-voltage, large-current one",
      "用低电压、弱电流电路控制高电压、强电流电路",
    ),
    wrong: [
      { text: t("To raise the voltage", "升高电压"), why: t("It does not change voltages.", "它不改变电压。") },
      { text: t("To measure power", "测量功率"), why: t("It switches only.", "它只起开关作用。") },
    ],
    reason: t(
      "It keeps people and controls away from the dangerous circuit: **so a low-voltage, small-current circuit can control a high-voltage, large-current one**.",
      "使人和控制电路远离危险电路：**用低电压、弱电流电路控制高电压、强电流电路**。",
    ),
  },
  {
    q: t("In an electric bell, what keeps the hammer striking again and again?", "电铃中，是什么使小锤不停地敲击铃碗？"),
    a: t(
      "Each strike breaks the circuit, the magnet lets go, and the spring closes it again",
      "每次敲击断开电路，电磁铁失去磁性，弹簧使电路重新接通",
    ),
    wrong: [
      { text: t("An alternating current", "交流电"), why: t("A bell works on a battery too.", "电铃用电池也能工作。") },
      { text: t("A permanent magnet", "永磁体"), why: t("It could not let go of the armature.", "它无法放开衔铁。") },
    ],
    reason: t(
      "The armature makes and breaks its own circuit: **each strike breaks the circuit, the magnet lets go, and the spring closes it again**.",
      "衔铁自己不断地接通和断开电路：**每次敲击断开电路，电磁铁失去磁性，弹簧使电路重新接通**。",
    ),
  },
  {
    q: t("Which of these uses an electromagnet?", "下列设备中用到电磁铁的是？"),
    a: t("A maglev train", "磁悬浮列车"),
    wrong: [
      { text: t("A compass", "指南针"), why: t("It uses a permanent magnet.", "它用的是永磁体。") },
      { text: t("An electric kettle", "电水壶"), why: t("It uses the heating effect.", "它利用电流的热效应。") },
    ],
    reason: t(
      "Its strong, controllable magnets lift and drive it: **a maglev train**.",
      "它用可控的强磁场使列车悬浮和前进：**磁悬浮列车**。",
    ),
  },
  {
    q: t(
      "Two electromagnets with the same current, one of 50 turns and one of 100, pick up different numbers of clips. What is being tested?",
      "两个电磁铁电流相同，一个 50 匝、一个 100 匝，吸起的回形针数目不同。这在探究什么？",
    ),
    a: t("How strength depends on the number of turns", "磁性强弱与线圈匝数的关系"),
    wrong: [
      { text: t("How strength depends on the current", "磁性强弱与电流大小的关系"), why: t("The current is the same.", "电流相同。") },
      {
        text: t("How poles depend on the current's direction", "磁极与电流方向的关系"),
        why: t("Only the turns differ.", "只有匝数不同。"),
      },
    ],
    reason: t(
      "Only the turns are changed, with the current held fixed (they are usually in series): **how strength depends on the number of turns**.",
      "只改变匝数，电流相同（通常串联）：**磁性强弱与线圈匝数的关系**。",
    ),
  },
];

/** currentMagnetismMiddle teaches Oersted's experiment, the poles of a solenoid, and electromagnets and relays. */
export const currentMagnetismMiddle: TopicDef = {
  id: "current-and-magnetism-middle",
  title: t("Magnetism from Electricity", "电生磁"),
  summary: t(
    "Describe Oersted's experiment, find a solenoid's poles with the right-hand grip rule, and explain electromagnets, relays and electric bells.",
    "描述奥斯特实验，用安培定则判断通电螺线管的极性，解释电磁铁、电磁继电器和电铃。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["magnets-middle", "electric-circuits-middle"],
  encompasses: [{ topic: "magnets-middle", weight: 0.2 }],
  intro: t(
    `In 1820 Hans Christian Oersted noticed a compass needle twitch beside a wire whenever a current flowed. It was the first sign that electricity and magnetism are linked.

Wind the wire into a coil and the field gathers into one like a bar magnet's; put iron inside and it becomes an **electromagnet**, a magnet we can switch on and off.

In this lesson we follow Oersted's experiment, find the poles of a coil, and see how electromagnets work in relays and bells.`,
    `1820 年，丹麦物理学家奥斯特发现，导线通电时旁边的小磁针会偏转。这是人们第一次发现电和磁之间的联系。

把导线绕成螺线管，磁场就像条形磁体的磁场；再插入铁芯，就成了**电磁铁**，一种可以随时通断的磁体。

这节课学习奥斯特实验，判断螺线管的磁极，了解电磁铁在电磁继电器和电铃中的应用。`,
  ),
  knowledgePoints: [
    bank(
      "oersted-experiment",
      t("Oersted's experiment", "奥斯特实验"),
      t(
        `**Oersted's experiment** (1820): a wire laid north–south above a compass needle; when a current flows, the needle **turns**; reverse the current and it turns the **other way**.

So **a current has a magnetic field around it**, whose direction depends on the current's. Around a straight wire the field lines are **circles**. Wound into a **solenoid**, the wire makes a field like a **bar magnet's**, with N and S ends.

> **Watch out.** Lay the wire north–south, along the needle: an east–west wire's field would only push the needle along the way it already points.`,
        `**奥斯特实验**（1820 年）：把导线沿南北方向放在小磁针上方，通电时小磁针**偏转**；改变电流方向，小磁针向**相反方向**偏转。

说明**通电导线周围存在磁场**，磁场方向与电流方向有关。直导线周围的磁感线是**同心圆**。绕成**螺线管**后，磁场与**条形磁体**的相似，两端有 N、S 极。

> **注意。** 导线要沿南北方向放置，与小磁针平行；东西方向的导线产生的磁场与小磁针原指向一致，看不出偏转。`,
      ),
      oerstedBank,
      t("A current has a magnetic field whose direction follows the current.", "电流周围有磁场，方向随电流方向而定。"),
    ),
    solenoidPoles,
    bank(
      "electromagnets-and-relays",
      t("Electromagnets and relays", "电磁铁和电磁继电器"),
      t(
        `An **electromagnet** is a solenoid with a **soft iron core**. Its magnetism

- is there only while the current flows;
- grows **stronger** with **more current** and **more turns**;
- has poles that swap when the current reverses.

A **relay** is a switch worked by an electromagnet: a small current in a low-voltage control circuit pulls an armature that closes a high-voltage, large-current working circuit. Electric bells, maglev trains and scrap-iron cranes use electromagnets too.

> **Watch out.** The core must be **soft iron**: steel would stay magnetized after switching off.`,
        `**电磁铁**是插有**软铁芯**的螺线管。它的磁性

- 通电时有，断电时无；
- **电流越大**、**匝数越多**，磁性越**强**；
- 磁极随电流方向改变。

**电磁继电器**是用电磁铁控制的开关：低电压控制电路中的弱电流吸下衔铁，接通高电压、强电流的工作电路。电铃、磁悬浮列车、电磁起重机也都用到电磁铁。

> **注意。** 铁芯必须用**软铁**：钢在断电后仍保留磁性。`,
      ),
      electromagnetBank,
      t("Strength grows with current and turns; soft iron loses its magnetism when off.", "电流越大、匝数越多，磁性越强；软铁断电即失磁。"),
    ),
  ],
};

// Electric motors

const forceBank: readonly Situation[] = [
  {
    q: t(
      "A straight wire hangs between the poles of a U-shaped magnet. When a current flows through it, the wire...",
      "把一根直导线放在蹄形磁体的两极之间。导线通电后会……",
    ),
    a: t("Moves, pushed by the magnetic field", "运动起来，受到磁场的作用力"),
    wrong: [
      { text: t("Stays still", "保持静止"), why: t("A field pushes on a current across it.", "磁场对通电导体有力的作用。") },
      { text: t("Becomes a permanent magnet", "变成永磁体"), why: t("A copper wire cannot be magnetized.", "铜导线不能被磁化。") },
    ],
    reason: t(
      "A magnetic field exerts a force on a current: **moves, pushed by the magnetic field**.",
      "磁场对通电导体有力的作用：**运动起来，受到磁场的作用力**。",
    ),
  },
  {
    q: t("In that experiment, the current is reversed. Which way does the wire move?", "在该实验中，改变电流方向，导线怎样运动？"),
    a: t("The opposite way", "向相反方向运动"),
    wrong: [
      { text: t("The same way", "向相同方向运动"), why: t("The force reverses with the current.", "力的方向随电流方向改变。") },
      { text: t("It stops", "不动"), why: t("A current still flows.", "仍有电流。") },
    ],
    reason: t("The force depends on the current's direction: **the opposite way**.", "受力方向与电流方向有关：**向相反方向运动**。"),
  },
  {
    q: t(
      "In that experiment, the magnet is turned over, swapping its poles. Which way does the wire move?",
      "在该实验中，把磁体两极对调，导线怎样运动？",
    ),
    a: t("The opposite way", "向相反方向运动"),
    wrong: [
      { text: t("The same way", "向相同方向运动"), why: t("The force reverses with the field.", "力的方向随磁场方向改变。") },
      { text: t("It stops", "不动"), why: t("There is still a field and a current.", "仍有磁场和电流。") },
    ],
    reason: t("The force depends on the field's direction: **the opposite way**.", "受力方向与磁场方向有关：**向相反方向运动**。"),
  },
  {
    q: t(
      "Both the current and the magnet's poles are reversed together. Which way does the wire move?",
      "同时改变电流方向和磁场方向，导线怎样运动？",
    ),
    a: t("The same way as before", "与原来方向相同"),
    wrong: [
      { text: t("The opposite way", "与原来方向相反"), why: t("Two reversals cancel.", "两次反向相互抵消。") },
      { text: t("It stops", "不动"), why: t("There is still a force.", "仍然受力。") },
    ],
    reason: t(
      "Each reversal flips the force; two flip it back: **the same way as before**.",
      "每改变一个，力就反向一次；改变两个又回到原方向：**与原来方向相同**。",
    ),
  },
  {
    q: t("What is the energy change when a current-carrying wire moves in a magnetic field?", "通电导体在磁场中运动时，能量怎样转化？"),
    a: t("Electrical energy to mechanical energy", "电能转化为机械能"),
    wrong: [
      { text: t("Mechanical energy to electrical energy", "机械能转化为电能"), why: t("That is a generator.", "那是发电机。") },
      { text: t("Chemical energy to electrical energy", "化学能转化为电能"), why: t("That is a battery.", "那是电池。") },
    ],
    reason: t("The current makes it move: **electrical energy to mechanical energy**.", "电流使它运动：**电能转化为机械能**。"),
  },
  {
    q: t("Which of these works by the force of a magnetic field on a current?", "下列设备中，利用磁场对通电导体有力的作用工作的是？"),
    a: t("A loudspeaker", "扬声器"),
    wrong: [
      { text: t("A microphone (moving-coil)", "动圈式话筒"), why: t("It works by electromagnetic induction.", "它利用电磁感应。") },
      { text: t("An electric bell", "电铃"), why: t("It works by an electromagnet.", "它利用电磁铁。") },
    ],
    reason: t(
      "Its coil, carrying the signal current, is pushed back and forth by a magnet: **a loudspeaker**.",
      "带着信号电流的线圈在磁场中受力振动：**扬声器**。",
    ),
  },
  {
    q: t("When is there no force on a current-carrying wire in a magnetic field?", "通电导线在磁场中什么情况下不受力？"),
    a: t("When the wire runs along the field lines", "导线与磁感线平行时"),
    wrong: [
      {
        text: t("When the wire runs across the field lines", "导线与磁感线垂直时"),
        why: t("Then the force is largest.", "那时受力最大。"),
      },
      { text: t("Never", "任何情况都受力"), why: t("A wire along the field feels none.", "与磁场平行时不受力。") },
    ],
    reason: t(
      "The force needs the current to cut across the field: **when the wire runs along the field lines**.",
      "电流要与磁场方向相交才受力：**导线与磁感线平行时**。",
    ),
  },
  {
    q: t(
      "What two things decide the direction of the force on a current in a magnetic field?",
      "通电导体在磁场中受力方向与哪两个因素有关？",
    ),
    a: t("The direction of the current and the direction of the field", "电流方向和磁场方向"),
    wrong: [
      {
        text: t("The size of the current and of the field", "电流大小和磁场强弱"),
        why: t("Those change how large the force is.", "那些影响力的大小。"),
      },
      { text: t("The wire's length and material", "导线的长度和材料"), why: t("Those do not set the direction.", "它们不决定方向。") },
    ],
    reason: t("**The direction of the current and the direction of the field**.", "**电流方向和磁场方向**。"),
  },
  {
    q: t("A larger current flows through the wire between the magnet's poles. What changes?", "增大磁体两极间导线中的电流，会有什么变化？"),
    a: t("The force on it is larger", "导线受力变大"),
    wrong: [
      { text: t("The force reverses", "受力方向改变"), why: t("Only the current's direction reverses it.", "只有改变电流方向才会。") },
      { text: t("Nothing", "没有变化"), why: t("The force grows with the current.", "力随电流增大。") },
    ],
    reason: t("A larger current, a larger force: **the force on it is larger**.", "电流越大，受力越大：**导线受力变大**。"),
  },
  {
    q: t("Studying the force on currents in magnetic fields led to which machine?", "研究通电导体在磁场中受力，导致了哪种机器的发明？"),
    a: t("The electric motor", "电动机"),
    wrong: [
      { text: t("The steam engine", "蒸汽机"), why: t("That runs on heat.", "那靠热机原理。") },
      { text: t("The generator", "发电机"), why: t("That came from electromagnetic induction.", "那来自电磁感应。") },
    ],
    reason: t("A coil turned by the force on its current: **the electric motor**.", "利用线圈受力转动：**电动机**。"),
  },
];

const motorBank: readonly Situation[] = [
  {
    q: t("In a DC motor, what does the commutator do?", "直流电动机中换向器的作用是？"),
    a: t("It reverses the current in the coil every half turn, keeping it turning one way", "每转半周改变线圈中的电流方向，使线圈持续转动"),
    wrong: [
      { text: t("It makes the current larger", "增大电流"), why: t("It changes only the current's direction.", "它只改变电流方向。") },
      {
        text: t("It stops the coil at the balance position", "使线圈停在平衡位置"),
        why: t("It carries the coil past it.", "它使线圈越过平衡位置。"),
      },
    ],
    reason: t(
      "Without it the coil would swing back and settle: **it reverses the current in the coil every half turn, keeping it turning one way**.",
      "没有它线圈会来回摆动后停下：**每转半周改变线圈中的电流方向，使线圈持续转动**。",
    ),
  },
  {
    q: t("What energy change takes place in an electric motor?", "电动机工作时的能量转化是？"),
    a: t("Electrical energy mainly to mechanical energy", "电能主要转化为机械能"),
    wrong: [
      { text: t("Mechanical energy to electrical energy", "机械能转化为电能"), why: t("That is a generator.", "那是发电机。") },
      {
        text: t("Electrical energy entirely to heat", "电能全部转化为内能"),
        why: t("Only a small part becomes heat.", "只有一小部分转化为内能。"),
      },
    ],
    reason: t(
      "**Electrical energy mainly to mechanical energy**, with a little lost as heat.",
      "**电能主要转化为机械能**，少部分转化为内能。",
    ),
  },
  {
    q: t("How can a DC motor be made to turn the other way?", "怎样使直流电动机反转？"),
    a: t("Reverse the current, or swap the magnet's poles", "改变电流方向或对调磁极"),
    wrong: [
      { text: t("Increase the current", "增大电流"), why: t("That makes it faster, not reversed.", "那只会转得更快。") },
      {
        text: t("Reverse both the current and the poles", "同时改变电流方向和磁极"),
        why: t("Two reversals cancel.", "两者都改变，转向不变。"),
      },
    ],
    reason: t(
      "Either reversal flips the force: **reverse the current, or swap the magnet's poles**.",
      "改变其中一个，受力方向就反向：**改变电流方向或对调磁极**。",
    ),
  },
  {
    q: t("How can a motor be made to turn faster?", "怎样使电动机转得更快？"),
    a: t("Increase the current or use a stronger magnet", "增大电流或换用磁性更强的磁体"),
    wrong: [
      { text: t("Reverse the current", "改变电流方向"), why: t("That reverses it.", "那会使它反转。") },
      { text: t("Use a weaker magnet", "换用磁性更弱的磁体"), why: t("That weakens the force.", "那会减小受力。") },
    ],
    reason: t(
      "A larger force turns it faster: **increase the current or use a stronger magnet**.",
      "受力越大转得越快：**增大电流或换用磁性更强的磁体**。",
    ),
  },
  {
    q: t("A model motor will not start, but turns when given a push. Why?", "一个模型电动机通电后不转，用手拨一下就转了。原因是？"),
    a: t("The coil was resting at the balance position", "线圈恰好处于平衡位置"),
    wrong: [
      { text: t("The current was too large", "电流太大"), why: t("A large current would turn it more easily.", "电流大更容易转。") },
      {
        text: t("The magnet had no poles", "磁体没有磁极"),
        why: t("Then a push would not keep it turning.", "那样拨动后也不会持续转动。"),
      },
    ],
    reason: t(
      "At the balance position the forces on the coil do not turn it: **the coil was resting at the balance position**.",
      "在平衡位置线圈受力不能使它转动：**线圈恰好处于平衡位置**。",
    ),
  },
  {
    q: t("What are the two main parts of an electric motor?", "电动机由哪两个主要部分组成？"),
    a: t("A rotor, which turns, and a stator, which stays still", "能转动的转子和固定不动的定子"),
    wrong: [
      { text: t("A battery and a switch", "电池和开关"), why: t("Those are parts of the circuit, not the motor.", "那是电路的部分。") },
      { text: t("A fuse and a meter", "保险丝和电表"), why: t("Those are parts of household wiring.", "那是家庭电路的部分。") },
    ],
    reason: t("**A rotor, which turns, and a stator, which stays still**.", "**能转动的转子和固定不动的定子**。"),
  },
  {
    q: t("Which of these uses an electric motor?", "下列用电器中装有电动机的是？"),
    a: t("A washing machine", "洗衣机"),
    wrong: [
      { text: t("An electric iron", "电熨斗"), why: t("It only heats.", "它只发热。") },
      { text: t("A light bulb", "电灯"), why: t("It gives light.", "它发光。") },
    ],
    reason: t("Its drum is turned: **a washing machine**.", "它的滚筒需要转动：**洗衣机**。"),
  },
  {
    q: t("Why does a motor that is jammed and cannot turn soon overheat?", "电动机被卡住不能转动时，为什么容易烧坏？"),
    a: t("Its current becomes very large, and all the energy becomes heat", "电流变得很大，电能全部转化为内能"),
    wrong: [
      {
        text: t("Its current becomes zero", "电流变为零"),
        why: t("The coil's small resistance lets a large current through.", "线圈电阻很小，电流很大。"),
      },
      { text: t("Its voltage rises", "电压升高"), why: t("The supply is unchanged.", "电源电压不变。") },
    ],
    reason: t(
      "Turning, it pushes back against the supply; stuck, only the coil's small resistance limits the current: **its current becomes very large, and all the energy becomes heat**.",
      "转动时它会反抗电流；卡住后只有很小的线圈电阻限制电流：**电流变得很大，电能全部转化为内能**。",
    ),
  },
  {
    q: t("Compared with a heat engine, an electric motor...", "与热机相比，电动机……"),
    a: t("Is more efficient and gives off no exhaust", "效率高，不排放废气"),
    wrong: [
      { text: t("Is less efficient", "效率低"), why: t("Motors often exceed 80%.", "电动机效率常超过 80%。") },
      { text: t("Burns fuel inside it", "内部燃烧燃料"), why: t("It burns nothing.", "它不燃烧任何东西。") },
    ],
    reason: t("**Is more efficient and gives off no exhaust**.", "**效率高，不排放废气**。"),
  },
  {
    q: t("Is a motor's coil a fixed resistor obeying I = U/R while it turns?", "电动机转动时，能用 I = U/R 计算线圈中的电流吗？"),
    a: t("No: most of the energy becomes mechanical, not heat", "不能，大部分电能转化为机械能而不是内能"),
    wrong: [
      { text: t("Yes, always", "能，总是可以"), why: t("Only when it is stuck, or for a pure resistor.", "只有卡住不转或纯电阻时才行。") },
      { text: t("Yes, if the current is small", "电流小时可以"), why: t("The current's size is not the point.", "与电流大小无关。") },
    ],
    reason: t(
      "$UI > I^2R$ for a turning motor: **no: most of the energy becomes mechanical, not heat**.",
      "转动的电动机 $UI > I^2R$：**不能，大部分电能转化为机械能而不是内能**。",
    ),
  },
];

const motorPowerCases = [
  { U: 12, I: 2, R: 0.5, ask: "mech" },
  { U: 220, I: 5, R: 2, ask: "heat" },
  { U: 6, I: 1, R: 1, ask: "eff" },
  { U: 36, I: 2, R: 1, ask: "mech" },
  { U: 220, I: 10, R: 2, ask: "eff" },
  { U: 24, I: 3, R: 0.4, ask: "heat" },
  { U: 3, I: 0.5, R: 1.2, ask: "mech" },
  { U: 12, I: 1, R: 2.4, ask: "eff" },
  { U: 220, I: 4, R: 5, ask: "heat" },
  { U: 48, I: 5, R: 0.8, ask: "mech" },
  { U: 9, I: 1.5, R: 1.2, ask: "eff" },
  { U: 380, I: 10, R: 1.9, ask: "heat" },
] as const;

const motorPower: KnowledgePointDef = {
  id: "power-of-a-motor",
  title: t("Power and heat in a motor", "电动机的功率和发热"),
  explanation: t(
    `A turning motor is not a pure resistor. Its electrical power splits in two:

- input: $P = UI$;
- heat in the coil: $P_\\text{heat} = I^2 R$;
- mechanical output: $P_\\text{mech} = UI - I^2 R$.

Its efficiency is $\\eta = \\dfrac{P_\\text{mech}}{UI}$. A 12 V motor drawing 2 A with a $0.5\\ \\Omega$ coil: input 24 W, heat $2^2 \\times 0.5 = 2$ W, output 22 W.

> **Watch out.** Do not use $U^2/R$ for a turning motor: $U/R$ is not its current.`,
    `转动的电动机不是纯电阻，它的电功率分成两部分：

- 输入功率：$P = UI$；
- 线圈发热功率：$P_\\text{热} = I^2 R$；
- 输出的机械功率：$P_\\text{机} = UI - I^2 R$。

效率 $\\eta = \\dfrac{P_\\text{机}}{UI}$。12 V 电动机电流 2 A，线圈电阻 $0.5\\ \\Omega$：输入 24 W，发热 $2^2 \\times 0.5 = 2$ W，输出 22 W。

> **注意。** 转动的电动机不能用 $U^2/R$，$U/R$ 也不是它的电流。`,
  ),
  generate(rng) {
    const c = rng.cycle(motorPowerCases);
    const Pin = n(c.U).mul(n(c.I));
    const Ph = n(c.I).mul(n(c.I)).mul(n(c.R));
    const Pm = Pin.sub(Ph);
    const given = t(
      `A motor on $${qty(n(c.U), "V")}$ draws $${qty(n(c.I), "A")}$ while turning normally; its coil's resistance is $${qty(n(c.R), "Ω")}$.`,
      `一台电动机接在 $${qty(n(c.U), "V")}$ 的电源上正常转动，电流为 $${qty(n(c.I), "A")}$，线圈电阻为 $${qty(n(c.R), "Ω")}$。`,
    );
    const steps = t(
      `Input $P = UI = ${c.U} \\times ${show(n(c.I))} = ${show(Pin)}\\ \\mathrm{W}$; heat $I^2R = ${show(n(c.I))}^2 \\times ${show(n(c.R))} = ${show(Ph)}\\ \\mathrm{W}$; output $${show(Pin)} - ${show(Ph)} = ${show(Pm)}\\ \\mathrm{W}$.`,
      `输入功率 $P = UI = ${c.U} \\times ${show(n(c.I))} = ${show(Pin)}\\ \\mathrm{W}$；发热功率 $I^2R = ${show(n(c.I))}^2 \\times ${show(n(c.R))} = ${show(Ph)}\\ \\mathrm{W}$；输出功率 $${show(Pin)} - ${show(Ph)} = ${show(Pm)}\\ \\mathrm{W}$。`,
    );
    const check = t(
      `Heat plus output: $${show(Ph)} + ${show(Pm)} = ${show(Pin)}\\ \\mathrm{W}$, the input. ✓`,
      `发热功率与输出功率之和 $${show(Ph)} + ${show(Pm)} = ${show(Pin)}\\ \\mathrm{W}$，等于输入功率。✓`,
    );
    if (c.ask === "heat")
      return quantityProblem({
        prompt: t(`${given.en} What power is turned into heat in the coil?`, `${given["zh-CN"]}线圈的发热功率是多少？`),
        answer: Ph,
        unit: "W",
        mistakes: [
          {
            value: n(c.U).mul(n(c.U)).div(n(c.R)),
            why: t("U²/R does not apply to a turning motor; use I²R.", "转动的电动机不能用 U²/R，要用 I²R。"),
          },
          { value: Pin, why: t("That is the whole input; only part becomes heat.", "那是总输入功率，只有一部分发热。") },
        ],
        solution: withCheck(
          t(
            `$P_\\text{heat} = I^2R = ${show(n(c.I))}^2 \\times ${show(n(c.R))} = ${qty(Ph, "W")}$.`,
            `$P_\\text{热} = I^2R = ${show(n(c.I))}^2 \\times ${show(n(c.R))} = ${qty(Ph, "W")}$。`,
          ),
          t(`${steps.en} ${check.en}`, `${steps["zh-CN"]}${check["zh-CN"]}`),
        ),
      });
    if (c.ask === "mech")
      return quantityProblem({
        prompt: t(`${given.en} What mechanical power does it give out?`, `${given["zh-CN"]}它输出的机械功率是多少？`),
        answer: Pm,
        unit: "W",
        mistakes: [
          { value: Pin, why: t("Subtract the heat in the coil.", "要减去线圈的发热功率。") },
          { value: Ph, why: t("That is the heat, not the output.", "那是发热功率。") },
        ],
        solution: withCheck(steps, check),
      });
    const eff = Pm.div(Pin).mul(n(100));
    return quantityProblem({
      prompt: t(`${given.en} What is its efficiency?`, `${given["zh-CN"]}它的效率是多少？`),
      answer: eff,
      unit: "%",
      sigFigs: 3,
      mistakes: [
        {
          value: Ph.div(Pin).mul(n(100)),
          why: t("Efficiency is the useful output over the input.", "效率是有用的输出功率与输入功率之比。"),
        },
      ],
      solution: withCheck(
        t(
          `${steps.en} So $\\eta = \\dfrac{${show(Pm)}}{${show(Pin)}} \\approx ${qty(eff, "%")}$.`,
          `${steps["zh-CN"]}所以 $\\eta = \\dfrac{${show(Pm)}}{${show(Pin)}} \\approx ${qty(eff, "%")}$。`,
        ),
        check,
      ),
    });
  },
};

/** electricMotorsMiddle teaches the force on a current in a magnetic field, the electric motor and a motor's power. */
export const electricMotorsMiddle: TopicDef = {
  id: "electric-motors-middle",
  title: t("Electric Motors", "电动机"),
  summary: t(
    "Describe the force of a magnetic field on a current and what decides its direction, explain how a DC motor turns, and split a motor's power into heat and output.",
    "描述磁场对通电导体的作用及其方向的决定因素，解释直流电动机的转动，把电动机的功率分为发热和输出两部分。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["current-and-magnetism-middle", "joules-law-middle"],
  encompasses: [],
  intro: t(
    `If a current makes a magnetic field, then a magnet should push on a current. It does: a wire carrying a current between the poles of a magnet leaps sideways.

Bend the wire into a coil on an axle, reverse its current every half turn, and the pushes keep it spinning: an **electric motor**, found in fans, washing machines and electric cars.

In this lesson we study the force on a current in a field, how a motor turns, and where its electrical power goes.`,
    `既然电流能产生磁场，磁体也应该能对电流施力。确实如此：放在磁体两极间的通电导线会向一侧运动。

把导线绕成能绕轴转动的线圈，每转半周改变一次电流方向，线圈就能持续转动，这就是**电动机**。电风扇、洗衣机、电动汽车里都有它。

这节课学习磁场对电流的作用、电动机的转动原理，以及它的电功率分配。`,
  ),
  knowledgePoints: [
    bank(
      "force-on-a-current-in-a-field",
      t("The force on a current in a magnetic field", "磁场对通电导体的作用"),
      t(
        `A current-carrying conductor in a magnetic field feels a **force**. Its direction depends on both the **direction of the current** and the **direction of the field**: reversing either reverses the force; reversing both leaves it unchanged.

A larger current or a stronger field gives a larger force. A wire running **along** the field lines feels no force.

The energy change is **electrical to mechanical**. Motors and loudspeakers work this way.

> **Watch out.** Reversing the current **and** the field together does **not** reverse the force.`,
        `通电导体在磁场中会受到**力**的作用。力的方向与**电流方向**和**磁场方向**都有关：改变其中一个，力的方向反向；两个同时改变，力的方向不变。

电流越大、磁场越强，受力越大。导线与磁感线**平行**时不受力。

能量转化：**电能转化为机械能**。电动机、扬声器都利用这一原理。

> **注意。** 同时改变电流方向**和**磁场方向，受力方向**不变**。`,
      ),
      forceBank,
      t("Reverse one, the force reverses; reverse both, it does not.", "改变一个，力反向；两个都改变，力不变。"),
    ),
    bank(
      "how-a-motor-works",
      t("How a DC motor works", "直流电动机的工作原理"),
      t(
        `A **DC motor** is a coil (the **rotor**) that can turn between the poles of a magnet (the **stator**). The forces on its two sides turn it.

At the **balance position**, where the coil faces the poles squarely, the forces no longer turn it. The **commutator**, a split ring with brushes, reverses the current in the coil every half turn, so the coil is carried on round in the same direction.

To reverse a motor, reverse the current **or** the field; to speed it up, increase the current or use a stronger magnet.

> **Watch out.** A motor left at its balance position will not start by itself; a push sets it going.`,
        `**直流电动机**由能转动的线圈（**转子**）和固定的磁体（**定子**）组成。线圈两边受力使它转动。

在线圈平面与磁感线垂直的**平衡位置**，受力不能使它继续转动。**换向器**（两个半环和电刷）每转半周就改变一次线圈中的电流方向，使线圈沿同一方向持续转动。

改变电流方向**或**磁场方向能使电动机反转；增大电流或换用更强的磁体能使它转得更快。

> **注意。** 停在平衡位置的电动机不能自行启动，拨一下就能转起来。`,
      ),
      motorBank,
      t("The commutator reverses the current every half turn.", "换向器每半周改变一次线圈中的电流方向。"),
    ),
    motorPower,
  ],
};

// Electromagnetic induction

const inducedCases: readonly Case<"yes" | "no">[] = [
  {
    q: t(
      "A closed circuit's straight wire is moved up and down between the poles of a U-shaped magnet whose field runs left to right. Is a current induced?",
      "闭合电路的一段直导线在左右方向磁场的蹄形磁体两极间上下运动。会产生感应电流吗？",
    ),
    k: "yes",
    reason: t("The wire cuts across the field lines in a closed circuit: **yes**.", "闭合电路的一部分导体切割磁感线：**会**。"),
  },
  {
    q: t(
      "The same wire is moved left and right, along the field lines. Is a current induced?",
      "同一导线沿磁感线方向左右运动。会产生感应电流吗？",
    ),
    k: "no",
    reason: t("Moving along the field lines it cuts none: **no**.", "沿磁感线运动不切割磁感线：**不会**。"),
  },
  {
    q: t(
      "The wire cuts across the field, but the circuit has a gap in it. Is a current induced?",
      "导线切割磁感线，但电路是断开的。会产生感应电流吗？",
    ),
    k: "no",
    reason: t("There is no closed circuit for a current: **no**.", "电路不闭合，不能形成电流：**不会**。"),
  },
  {
    q: t(
      "A bar magnet is pushed into a coil joined to a galvanometer. Is a current induced?",
      "把条形磁体插入与灵敏电流计相连的线圈中。会产生感应电流吗？",
    ),
    k: "yes",
    reason: t("The coil's turns cut the magnet's field lines: **yes**.", "线圈切割磁体的磁感线：**会**。"),
  },
  {
    q: t(
      "A bar magnet rests inside a coil joined to a galvanometer. Is a current induced?",
      "条形磁体静止在与灵敏电流计相连的线圈中。会产生感应电流吗？",
    ),
    k: "no",
    reason: t("Nothing moves, so nothing is cut: **no**.", "没有相对运动，不切割磁感线：**不会**。"),
  },
  {
    q: t(
      "A bar magnet is pulled out of a coil joined to a galvanometer. Is a current induced?",
      "把条形磁体从与灵敏电流计相连的线圈中拔出。会产生感应电流吗？",
    ),
    k: "yes",
    reason: t("Pulling it out cuts the lines too, with the current the other way: **yes**.", "拔出时也切割磁感线，电流方向相反：**会**。"),
  },
  {
    q: t(
      "The magnet is held still and the coil, in a closed circuit, is moved down over it. Is a current induced?",
      "磁体不动，把闭合电路中的线圈向下套在磁体上。会产生感应电流吗？",
    ),
    k: "yes",
    reason: t("Only relative motion matters: **yes**.", "只要有相对运动切割磁感线：**会**。"),
  },
  {
    q: t(
      "The magnet and the closed coil move together at the same speed. Is a current induced?",
      "磁体和闭合线圈以相同速度一起运动。会产生感应电流吗？",
    ),
    k: "no",
    reason: t("No relative motion, nothing cut: **no**.", "没有相对运动，不切割磁感线：**不会**。"),
  },
  {
    q: t(
      "A closed circuit's wire lies still between a magnet's poles, and a large current is sent through it from a battery. Is a current induced?",
      "闭合电路的导线静止在磁体两极间，用电池给它通以大电流。会产生感应电流吗？",
    ),
    k: "no",
    reason: t(
      "The wire does not cut the field lines; the current comes from the battery: **no**.",
      "导线没有切割磁感线，电流来自电池：**不会**。",
    ),
  },
  {
    q: t(
      "A closed coil turns between a magnet's poles, as in a generator. Is a current induced?",
      "闭合线圈在磁体两极间转动，就像发电机那样。会产生感应电流吗？",
    ),
    k: "yes",
    reason: t("Its sides cut the field lines as it turns: **yes**.", "转动时线圈两边切割磁感线：**会**。"),
  },
  {
    q: t(
      "A copper wire in a closed circuit is moved in a room far from any magnet. Is a current induced (ignore the Earth's field)?",
      "在远离磁体的房间里移动闭合电路的铜导线（不计地磁场）。会产生感应电流吗？",
    ),
    k: "no",
    reason: t("There is no field to cut: **no**.", "没有磁场可切割：**不会**。"),
  },
  {
    q: t(
      "A closed wire is swung across the gap of a U-shaped magnet, cutting its field lines at a slant. Is a current induced?",
      "闭合电路的导线斜着穿过蹄形磁体两极间，切割了磁感线。会产生感应电流吗？",
    ),
    k: "yes",
    reason: t("Any motion that cuts field lines will do: **yes**.", "只要切割磁感线就行：**会**。"),
  },
];

const inducedCategories: Record<"yes" | "no", Category> = {
  yes: {
    name: t("Yes, a current is induced", "会产生感应电流"),
    not: t("A closed circuit and cutting of field lines are both needed.", "需要电路闭合并且切割磁感线。"),
  },
  no: {
    name: t("No current is induced", "不会产生感应电流"),
    not: t("Here part of a closed circuit cuts field lines.", "这里闭合电路的一部分导体切割了磁感线。"),
  },
};

const generatorBank: readonly Situation[] = [
  {
    q: t("Who discovered electromagnetic induction?", "发现电磁感应现象的科学家是？"),
    a: t("Faraday", "法拉第"),
    wrong: [
      { text: t("Oersted", "奥斯特"), why: t("He discovered the magnetic field of a current.", "他发现了电流的磁效应。") },
      { text: t("Joule", "焦耳"), why: t("He found the law of heat from current.", "他发现了焦耳定律。") },
    ],
    reason: t("In 1831: **Faraday**.", "1831 年：**法拉第**。"),
  },
  {
    q: t("What energy change takes place in a generator?", "发电机工作时的能量转化是？"),
    a: t("Mechanical energy to electrical energy", "机械能转化为电能"),
    wrong: [
      { text: t("Electrical energy to mechanical energy", "电能转化为机械能"), why: t("That is a motor.", "那是电动机。") },
      { text: t("Chemical energy to electrical energy", "化学能转化为电能"), why: t("That is a battery.", "那是电池。") },
    ],
    reason: t("Turning its coil makes a current: **mechanical energy to electrical energy**.", "转动线圈产生电流：**机械能转化为电能**。"),
  },
  {
    q: t(
      "The mains supply in China is 50 Hz alternating current. How many times does the current change direction each second?",
      "我国电网的交流电频率为 50 Hz，电流每秒改变方向多少次？",
    ),
    a: t("100", "100 次"),
    wrong: [
      { text: t("50", "50 次"), why: t("Each cycle reverses it twice.", "每个周期方向改变两次。") },
      { text: t("25", "25 次"), why: t("Each cycle reverses it twice, not half a time.", "每个周期改变两次。") },
    ],
    reason: t("50 cycles a second, two reversals each: **100**.", "每秒 50 个周期，每周期改变两次：**100 次**。"),
  },
  {
    q: t("What is the period of 50 Hz alternating current?", "频率为 50 Hz 的交流电，周期是多少？"),
    a: t("0.02 s", "0.02 s"),
    wrong: [
      { text: t("0.05 s", "0.05 s"), why: t("T = 1/f = 1/50.", "T = 1/f = 1/50。") },
      { text: t("50 s", "50 s"), why: t("The period is the reciprocal of the frequency.", "周期是频率的倒数。") },
    ],
    reason: t("$T = 1/f = 1/50$: **0.02 s**.", "$T = 1/f = 1/50$：**0.02 s**。"),
  },
  {
    q: t("What decides the direction of an induced current?", "感应电流的方向与什么有关？"),
    a: t("The direction of the field and of the conductor's motion", "磁场方向和导体运动方向"),
    wrong: [
      {
        text: t("The speed of motion only", "只与运动快慢有关"),
        why: t("Speed changes the size, not the direction.", "快慢影响大小，不影响方向。"),
      },
      { text: t("The wire's material", "导线的材料"), why: t("Any conductor gives the same direction.", "与材料无关。") },
    ],
    reason: t(
      "Reversing either reverses the current: **the direction of the field and of the conductor's motion**.",
      "改变其中一个，电流方向就改变：**磁场方向和导体运动方向**。",
    ),
  },
  {
    q: t("How can a larger induced current be obtained?", "怎样使感应电流变大？"),
    a: t("Move the conductor faster, or use a stronger magnet", "使导体运动得更快，或换用磁性更强的磁体"),
    wrong: [
      { text: t("Move it along the field lines", "沿磁感线方向运动"), why: t("That cuts no lines at all.", "那样根本不切割磁感线。") },
      { text: t("Open the circuit", "断开电路"), why: t("Then no current flows.", "那样没有电流。") },
    ],
    reason: t(
      "Cutting lines faster, or more of them: **move the conductor faster, or use a stronger magnet**.",
      "更快或切割更多磁感线：**使导体运动得更快，或换用磁性更强的磁体**。",
    ),
  },
  {
    q: t("Which device works by electromagnetic induction?", "下列设备中，利用电磁感应原理工作的是？"),
    a: t("A moving-coil microphone", "动圈式话筒"),
    wrong: [
      { text: t("A loudspeaker", "扬声器"), why: t("It works by the force on a current.", "它利用磁场对电流的作用。") },
      { text: t("An electromagnet", "电磁铁"), why: t("It works by the magnetic field of a current.", "它利用电流的磁效应。") },
    ],
    reason: t(
      "Sound moves its coil in a magnet's field, inducing a current: **a moving-coil microphone**.",
      "声音使线圈在磁场中振动产生感应电流：**动圈式话筒**。",
    ),
  },
  {
    q: t("In a power station's generator, what usually turns and what stays still?", "发电站的大型发电机中，通常什么转动、什么不动？"),
    a: t("The magnet turns and the coils stay still", "磁体转动，线圈不动"),
    wrong: [
      { text: t("Both stay still", "都不动"), why: t("Then nothing would be cut.", "那样不会切割磁感线。") },
      {
        text: t("Only the coils turn, always", "总是线圈转动"),
        why: t("Large generators usually turn the magnet.", "大型发电机通常是磁极转动。"),
      },
    ],
    reason: t(
      "Large generators spin an electromagnet inside fixed coils: **the magnet turns and the coils stay still**.",
      "大型发电机让电磁铁在固定线圈中转动：**磁体转动，线圈不动**。",
    ),
  },
  {
    q: t("What is alternating current?", "什么是交流电？"),
    a: t("Current whose direction reverses periodically", "方向周期性改变的电流"),
    wrong: [
      { text: t("Current that always flows one way", "方向不变的电流"), why: t("That is direct current.", "那是直流电。") },
      { text: t("Current that is switched on and off", "时通时断的电流"), why: t("It reverses, not stops.", "它是改变方向，不是断开。") },
    ],
    reason: t(
      "**Current whose direction reverses periodically**, as a turning coil gives.",
      "**方向周期性改变的电流**，转动的线圈产生的就是这种电流。",
    ),
  },
  {
    q: t("Which supply is direct current?", "下列电源中提供直流电的是？"),
    a: t("A dry cell", "干电池"),
    wrong: [
      { text: t("A household socket", "家庭插座"), why: t("Mains is 50 Hz AC.", "家庭电路是 50 Hz 交流电。") },
      { text: t("A power station's generator", "发电站的发电机"), why: t("It makes alternating current.", "它产生交流电。") },
    ],
    reason: t("Its current always flows from + to − outside: **a dry cell**.", "它的电流在外电路始终从正极流向负极：**干电池**。"),
  },
];

const principleCases: readonly Case<"field" | "force" | "induction">[] = [
  {
    q: t("Which principle does an electric bell work by?", "电铃利用的是什么原理？"),
    k: "field",
    reason: t("An electromagnet pulls the hammer: **the magnetic field of a current**.", "电磁铁吸引衔铁：**电流的磁效应**。"),
  },
  {
    q: t("Which principle does an electric motor work by?", "电动机利用的是什么原理？"),
    k: "force",
    reason: t(
      "Its coil is turned by the field's force on its current: **the force on a current in a field**.",
      "线圈受磁场力转动：**磁场对电流的作用**。",
    ),
  },
  {
    q: t("Which principle does a generator work by?", "发电机利用的是什么原理？"),
    k: "induction",
    reason: t("Turning a coil in a field induces current: **electromagnetic induction**.", "线圈在磁场中转动产生感应电流：**电磁感应**。"),
  },
  {
    q: t("Which principle does a relay work by?", "电磁继电器利用的是什么原理？"),
    k: "field",
    reason: t("An electromagnet works the switch: **the magnetic field of a current**.", "电磁铁控制开关：**电流的磁效应**。"),
  },
  {
    q: t("Which principle does a loudspeaker work by?", "扬声器利用的是什么原理？"),
    k: "force",
    reason: t("Its coil is pushed by the magnet: **the force on a current in a field**.", "线圈受磁体作用而振动：**磁场对电流的作用**。"),
  },
  {
    q: t("Which principle does a moving-coil microphone work by?", "动圈式话筒利用的是什么原理？"),
    k: "induction",
    reason: t("Sound moves its coil, inducing a current: **electromagnetic induction**.", "声音使线圈运动产生电流：**电磁感应**。"),
  },
  {
    q: t("Which principle does a scrap-iron crane's lifting magnet work by?", "电磁起重机利用的是什么原理？"),
    k: "field",
    reason: t("A large electromagnet: **the magnetic field of a current**.", "大型电磁铁：**电流的磁效应**。"),
  },
  {
    q: t("Which principle does a moving-coil ammeter work by?", "磁电式电流表利用的是什么原理？"),
    k: "force",
    reason: t(
      "Its coil is turned by the current in a magnet's field: **the force on a current in a field**.",
      "线圈中的电流在磁场中受力偏转：**磁场对电流的作用**。",
    ),
  },
  {
    q: t("Which principle does a bicycle dynamo that lights a lamp work by?", "给自行车灯供电的小发电机利用的是什么原理？"),
    k: "induction",
    reason: t("The wheel turns a magnet near a coil: **electromagnetic induction**.", "车轮带动磁体在线圈旁转动：**电磁感应**。"),
  },
  {
    q: t("Which principle does a maglev train's lifting magnets work by?", "磁悬浮列车的悬浮磁体利用的是什么原理？"),
    k: "field",
    reason: t("Strong electromagnets: **the magnetic field of a current**.", "强大的电磁铁：**电流的磁效应**。"),
  },
  {
    q: t("Which principle does an electric car's drive work by?", "电动汽车的驱动装置利用的是什么原理？"),
    k: "force",
    reason: t("It is a motor: **the force on a current in a field**.", "它就是电动机：**磁场对电流的作用**。"),
  },
  {
    q: t("Which principle does a card reader swiping a magnetic stripe work by?", "刷卡机读取磁条信息利用的是什么原理？"),
    k: "induction",
    reason: t(
      "The moving stripe's field induces a current in the reading head: **electromagnetic induction**.",
      "运动的磁条使读头线圈产生感应电流：**电磁感应**。",
    ),
  },
];

const principleCategories: Record<"field" | "force" | "induction", Category> = {
  field: {
    name: t("The magnetic field of a current", "电流的磁效应"),
    not: t("Nothing here is an electromagnet doing the work.", "这里起作用的不是电磁铁。"),
  },
  force: {
    name: t("The force on a current in a field", "磁场对电流的作用"),
    not: t("Here no current is pushed by a magnet to move.", "这里不是通电导体在磁场中受力运动。"),
  },
  induction: {
    name: t("Electromagnetic induction", "电磁感应"),
    not: t("Here no current is made by motion in a field.", "这里不是运动产生电流。"),
  },
};

/** electromagneticInductionMiddle teaches when a current is induced, the generator and alternating current, and which principle a device uses. */
export const electromagneticInductionMiddle: TopicDef = {
  id: "electromagnetic-induction-middle",
  title: t("Electromagnetic Induction", "磁生电"),
  summary: t(
    "Decide when a current is induced, describe the generator and alternating current, and say which electromagnetic principle a device uses.",
    "判断是否产生感应电流，了解发电机和交流电，判断设备利用的电磁原理。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-motors-middle"],
  encompasses: [{ topic: "electric-motors-middle", weight: 0.2 }],
  intro: t(
    `After Oersted showed that electricity makes magnetism, Michael Faraday spent ten years looking for the reverse. In 1831 he found it: moving a wire across a magnet's field drives a current.

This **electromagnetic induction** is how almost all our electricity is made: in every power station, coils and magnets turn past each other.

In this lesson we find when a current is induced, see how a generator makes alternating current, and sort devices by the principle they use.`,
    `奥斯特发现电能生磁之后，法拉第花了十年时间寻找"磁生电"的方法。1831 年他终于发现：闭合电路的导体在磁场中切割磁感线时会产生电流。

这种**电磁感应**现象是现代发电的基础：每个发电站里，线圈和磁体都在相对转动。

这节课判断什么时候产生感应电流，了解发电机怎样产生交流电，并按原理把设备分类。`,
  ),
  knowledgePoints: [
    {
      id: "when-is-a-current-induced",
      title: t("When is a current induced?", "产生感应电流的条件"),
      explanation: t(
        `A current is **induced** when **part of a closed circuit** moves so as to **cut magnetic field lines**. Both are needed:

- the circuit must be **closed**;
- the conductor must **cut** field lines: moving across them, not along them, with **relative motion** between conductor and magnet.

Pushing a magnet into a coil, or pulling it out, induces a current; holding it still inside does not.

> **Watch out.** A wire moving **along** the field lines cuts none, and induces nothing.`,
        `**闭合电路**的**一部分导体**在磁场中做**切割磁感线**运动时，导体中就会产生**感应电流**。两个条件缺一不可：

- 电路必须**闭合**；
- 导体必须**切割**磁感线：垂直或斜着穿过磁感线运动，而不是沿磁感线运动；导体与磁体之间要有**相对运动**。

把磁体插入或拔出线圈会产生感应电流；磁体静止在线圈中则不会。

> **注意。** 导线**沿**磁感线方向运动，不切割磁感线，不产生感应电流。`,
      ),
      generate: (rng) =>
        classify(
          rng,
          inducedCategories,
          inducedCases,
          t("A closed circuit and cutting of field lines, both.", "电路闭合、切割磁感线，两者都要满足。"),
        ),
    },
    bank(
      "the-generator",
      t("Generators and alternating current", "发电机和交流电"),
      t(
        `A **generator** turns a coil in a magnetic field (or a magnet inside coils), changing **mechanical** energy into **electrical** energy by induction.

The induced current's direction depends on the direction of the **field** and of the **motion**; its size grows with the **speed** and the **strength** of the field.

As the coil turns, the current reverses every half turn: **alternating current** (AC). China's mains is **50 Hz**: 50 cycles a second, period $0.02\\ \\mathrm{s}$, reversing **100** times a second. A battery gives **direct current** (DC).

> **Watch out.** A generator and a motor look alike; the generator turns motion into current, the motor current into motion.`,
        `**发电机**让线圈在磁场中转动（或让磁体在线圈中转动），利用电磁感应把**机械能**转化为**电能**。

感应电流的方向与**磁场方向**和**导体运动方向**有关；运动越快、磁场越强，电流越大。

线圈转动时，每转半周电流方向改变一次，这种电流叫**交流电**。我国电网的交流电频率为 **50 Hz**：每秒 50 个周期，周期 $0.02\\ \\mathrm{s}$，每秒电流方向改变 **100** 次。电池提供的是**直流电**。

> **注意。** 发电机和电动机结构相似：发电机把运动变成电流，电动机把电流变成运动。`,
      ),
      generatorBank,
      t(
        "A generator turns mechanical energy into electrical; 50 Hz reverses 100 times a second.",
        "发电机把机械能转化为电能；50 Hz 交流电每秒改变方向 100 次。",
      ),
    ),
    {
      id: "which-electromagnetic-principle",
      title: t("Which principle does it use?", "电磁设备的原理"),
      explanation: t(
        `Electromagnetic devices rest on three discoveries:

- **the magnetic field of a current** (Oersted): electromagnets, relays, bells, maglev trains;
- **the force on a current in a field**: motors, loudspeakers, moving-coil meters; electrical energy becomes motion;
- **electromagnetic induction** (Faraday): generators, microphones, card readers; motion becomes electrical energy.

Ask: is there a power supply driving a current that then moves (force)? Is motion making a current (induction)? Or is a current simply making a magnet (field)?

> **Watch out.** A loudspeaker and a microphone look alike, but work in opposite directions: force for the speaker, induction for the microphone.`,
        `电磁设备基于三个发现：

- **电流的磁效应**（奥斯特）：电磁铁、电磁继电器、电铃、磁悬浮列车；
- **磁场对电流的作用**：电动机、扬声器、磁电式电表，电能转化为机械能；
- **电磁感应**（法拉第）：发电机、动圈式话筒、刷卡机，机械能转化为电能。

判断方法：有电源供电、通电后运动的是"磁场对电流的作用"；运动后产生电流的是"电磁感应"；通电产生磁性的是"电流的磁效应"。

> **注意。** 扬声器和动圈式话筒结构相似但原理相反：扬声器是磁场对电流的作用，话筒是电磁感应。`,
      ),
      generate: (rng) =>
        classify(
          rng,
          principleCategories,
          principleCases,
          t(
            "Supply then motion: force; motion then current: induction; current then magnet: field.",
            "通电后运动：磁场对电流的作用；运动产生电流：电磁感应；通电产生磁性：电流的磁效应。",
          ),
        ),
    },
  ],
};

// Electromagnetic waves and communication

const waveCases = [
  { what: t("An FM radio station", "某调频广播电台"), f: 100, unit: "MHz", ask: "λ" },
  { what: t("A mobile phone signal", "某手机信号"), f: 900, unit: "MHz", ask: "λ" },
  { what: t("A microwave oven", "微波炉"), f: 2450, unit: "MHz", ask: "λ" },
  { what: t("An AM radio station", "某调幅广播电台"), f: 600, unit: "kHz", ask: "λ" },
  { what: t("A radio station", "某广播电台"), lambda: 3, ask: "f" },
  { what: t("A radar", "某雷达"), lambda: 0.1, ask: "f" },
  { what: t("A walkie-talkie", "某对讲机"), f: 400, unit: "MHz", ask: "λ" },
  { what: t("A long-wave station", "某长波电台"), lambda: 1500, ask: "f" },
  { what: t("A television channel", "某电视频道"), f: 200, unit: "MHz", ask: "λ" },
  { what: t("A navigation beacon", "某导航信标"), lambda: 300, ask: "f" },
  { what: t("A Wi-Fi router", "某无线路由器"), f: 5000, unit: "MHz", ask: "λ" },
  { what: t("A shortwave station", "某短波电台"), lambda: 30, ask: "f" },
] as const;

const wavelengthKP: KnowledgePointDef = {
  id: "wavelength-and-frequency",
  title: t("Wavelength and frequency", "波长和频率"),
  explanation: t(
    `All **electromagnetic waves** travel through a vacuum (and nearly so through air) at the **speed of light**, $c = 3 \\times 10^8\\ \\mathrm{m/s}$. Their speed, wavelength $\\lambda$ and frequency $f$ are linked by

$$c = \\lambda f.$$

So the higher the frequency, the shorter the wavelength. A 100 MHz FM station: $\\lambda = \\dfrac{3 \\times 10^8}{1.00 \\times 10^8} = 3\\ \\mathrm{m}$.

$1\\ \\mathrm{kHz} = 10^3\\ \\mathrm{Hz}$, $1\\ \\mathrm{MHz} = 10^6\\ \\mathrm{Hz}$.

> **Watch out.** Change kHz and MHz to Hz before dividing.`,
    `**电磁波**在真空中（空气中也近似）的传播速度等于**光速**，$c = 3 \\times 10^8\\ \\mathrm{m/s}$。波速、波长 $\\lambda$ 和频率 $f$ 的关系是

$$c = \\lambda f。$$

频率越高，波长越短。100 MHz 的调频台：$\\lambda = \\dfrac{3 \\times 10^8}{1.00 \\times 10^8} = 3\\ \\mathrm{m}$。

$1\\ \\mathrm{kHz} = 10^3\\ \\mathrm{Hz}$，$1\\ \\mathrm{MHz} = 10^6\\ \\mathrm{Hz}$。

> **注意。** 先把 kHz、MHz 化成 Hz 再相除。`,
  ),
  generate(rng) {
    const c = rng.cycle(waveCases);
    const C = n("300000000");
    if (c.ask === "λ") {
      const scale = c.unit === "MHz" ? 1e6 : 1e3;
      const fHz = n(c.f).mul(n(scale));
      const L = C.div(fHz);
      return quantityProblem({
        prompt: t(
          `${c.what.en} uses electromagnetic waves of frequency ${c.f} ${c.unit}. What is their wavelength?`,
          `${c.what["zh-CN"]}使用的电磁波频率为 ${c.f} ${c.unit}。它的波长是多少？`,
        ),
        answer: L,
        unit: "m",
        sigFigs: 3,
        mistakes: [{ value: C.div(n(c.f)), why: t(`Change ${c.unit} to Hz first.`, `先把 ${c.unit} 化成 Hz。`) }],
        solution: withCheck(
          t(
            `$f = ${c.f}\\ \\mathrm{${c.unit}} = ${show(fHz)}\\ \\mathrm{Hz}$, so $\\lambda = \\dfrac{c}{f} = \\dfrac{3 \\times 10^8}{${show(fHz)}} = ${qty(L, "m")}$.`,
            `$f = ${c.f}\\ \\mathrm{${c.unit}} = ${show(fHz)}\\ \\mathrm{Hz}$，所以 $\\lambda = \\dfrac{c}{f} = \\dfrac{3 \\times 10^8}{${show(fHz)}} = ${qty(L, "m")}$。`,
          ),
          t(
            `$\\lambda f = ${show(L)} \\times ${show(fHz)} \\approx 3 \\times 10^8\\ \\mathrm{m/s}$. ✓`,
            `$\\lambda f = ${show(L)} \\times ${show(fHz)} \\approx 3 \\times 10^8\\ \\mathrm{m/s}$。✓`,
          ),
        ),
      });
    }
    const f = C.div(n(c.lambda));
    return quantityProblem({
      prompt: t(
        `${c.what.en} sends electromagnetic waves of wavelength $${qty(n(c.lambda), "m")}$. What is their frequency?`,
        `${c.what["zh-CN"]}发射的电磁波波长为 $${qty(n(c.lambda), "m")}$。它的频率是多少？`,
      ),
      answer: f,
      unit: "Hz",
      sigFigs: 3,
      mistakes: [{ value: C.mul(n(c.lambda)), why: t("f = c/λ: divide.", "f = c/λ，要除。") }],
      solution: withCheck(
        t(
          `$f = \\dfrac{c}{\\lambda} = \\dfrac{3 \\times 10^8}{${show(n(c.lambda))}} = ${qty(f, "Hz")}$.`,
          `$f = \\dfrac{c}{\\lambda} = \\dfrac{3 \\times 10^8}{${show(n(c.lambda))}} = ${qty(f, "Hz")}$。`,
        ),
        t(
          `$\\lambda f = ${show(n(c.lambda))} \\times ${show(f)} = 3 \\times 10^8\\ \\mathrm{m/s}$. ✓`,
          `$\\lambda f = ${show(n(c.lambda))} \\times ${show(f)} = 3 \\times 10^8\\ \\mathrm{m/s}$。✓`,
        ),
      ),
    });
  },
};

const emBank: readonly Situation[] = [
  {
    q: t("Can electromagnetic waves travel through a vacuum?", "电磁波能在真空中传播吗？"),
    a: t("Yes", "能"),
    wrong: [
      {
        text: t("No, like sound they need a medium", "不能，和声音一样需要介质"),
        why: t("Light from the Sun crosses empty space.", "太阳光穿过真空到达地球。"),
      },
      {
        text: t("Only light can", "只有光能"),
        why: t("Light is one kind of electromagnetic wave; all can.", "光是电磁波的一种，所有电磁波都能。"),
      },
    ],
    reason: t("Unlike sound, they need no medium: **yes**.", "与声音不同，它们不需要介质：**能**。"),
  },
  {
    q: t("What is the speed of electromagnetic waves in a vacuum?", "电磁波在真空中的传播速度是？"),
    a: t("$3 \\times 10^8\\ \\mathrm{m/s}$", "$3 \\times 10^8\\ \\mathrm{m/s}$"),
    wrong: [
      { text: t("$340\\ \\mathrm{m/s}$", "$340\\ \\mathrm{m/s}$"), why: t("That is sound in air.", "那是声音在空气中的速度。") },
      {
        text: t("$3 \\times 10^5\\ \\mathrm{m/s}$", "$3 \\times 10^5\\ \\mathrm{m/s}$"),
        why: t("That is the speed of light in km/s, not m/s.", "那是以 km/s 为单位时的数值。"),
      },
    ],
    reason: t("The speed of light: **$3 \\times 10^8\\ \\mathrm{m/s}$**.", "等于光速：**$3 \\times 10^8\\ \\mathrm{m/s}$**。"),
  },
  {
    q: t("Which of these is not an electromagnetic wave?", "下列不是电磁波的是？"),
    a: t("Ultrasound", "超声波"),
    wrong: [
      { text: t("Visible light", "可见光"), why: t("Light is an electromagnetic wave.", "光是电磁波。") },
      { text: t("Microwaves", "微波"), why: t("Microwaves are electromagnetic.", "微波是电磁波。") },
    ],
    reason: t("Ultrasound is sound, a vibration of matter: **ultrasound**.", "超声波是声波，是物质的振动：**超声波**。"),
  },
  {
    q: t("What produces electromagnetic waves?", "电磁波是怎样产生的？"),
    a: t("A rapidly changing current", "迅速变化的电流"),
    wrong: [
      { text: t("A steady current", "恒定的电流"), why: t("A steady current makes only a steady field.", "恒定电流只产生稳定的磁场。") },
      { text: t("A still magnet", "静止的磁体"), why: t("Its field does not change.", "它的磁场不变。") },
    ],
    reason: t(
      "Switching a circuit on and off crackles in a nearby radio: **a rapidly changing current**.",
      "开关电路时附近收音机会发出咔咔声：**迅速变化的电流**。",
    ),
  },
  {
    q: t(
      "Two electromagnetic waves travel in air; one has twice the frequency of the other. Its wavelength is...",
      "两列电磁波在空气中传播，一列的频率是另一列的 2 倍。它的波长是另一列的……",
    ),
    a: t("Half as long", "一半"),
    wrong: [
      { text: t("Twice as long", "2 倍"), why: t("With c fixed, λ = c/f falls as f rises.", "c 一定，f 越大 λ = c/f 越小。") },
      {
        text: t("The same", "相同"),
        why: t("Same speed, different frequencies, different wavelengths.", "速度相同，频率不同，波长就不同。"),
      },
    ],
    reason: t("$\\lambda = c/f$ with $c$ the same: **half as long**.", "$c$ 相同时 $\\lambda = c/f$：**一半**。"),
  },
  {
    q: t(
      "Two electromagnetic waves in air have different frequencies. How do their speeds compare?",
      "两列频率不同的电磁波在空气中传播，它们的速度怎样？",
    ),
    a: t("They are the same", "相同"),
    wrong: [
      { text: t("The higher frequency is faster", "频率高的快"), why: t("All travel at the speed of light.", "都以光速传播。") },
      { text: t("The longer wavelength is faster", "波长长的快"), why: t("All travel at the speed of light.", "都以光速传播。") },
    ],
    reason: t("All electromagnetic waves travel at $c$: **they are the same**.", "所有电磁波都以 $c$ 传播：**相同**。"),
  },
  {
    q: t("Why can a phone call reach someone inside a closed metal lift only poorly, if at all?", "为什么在封闭的金属电梯里手机信号很差？"),
    a: t("A metal enclosure blocks electromagnetic waves", "金属外壳能屏蔽电磁波"),
    wrong: [
      {
        text: t("Electromagnetic waves need air to travel", "电磁波需要空气传播"),
        why: t("They travel through a vacuum.", "它们能在真空中传播。"),
      },
      { text: t("The lift moves too fast", "电梯运动太快"), why: t("It does the same when standing.", "静止时也一样。") },
    ],
    reason: t("**A metal enclosure blocks electromagnetic waves**.", "**金属外壳能屏蔽电磁波**。"),
  },
  {
    q: t("Which of these uses electromagnetic waves?", "下列利用电磁波工作的是？"),
    a: t("Satellite navigation (BeiDou)", "北斗卫星导航"),
    wrong: [
      { text: t("A doctor's stethoscope", "医生的听诊器"), why: t("It carries sound.", "它传递的是声音。") },
      { text: t("Sonar", "声呐"), why: t("Sonar uses ultrasound.", "声呐利用超声波。") },
    ],
    reason: t("Signals from satellites cross space: **satellite navigation (BeiDou)**.", "卫星信号要穿过太空：**北斗卫星导航**。"),
  },
  {
    q: t("Who first showed experimentally that electromagnetic waves exist?", "首先用实验证实电磁波存在的科学家是？"),
    a: t("Hertz", "赫兹"),
    wrong: [
      { text: t("Faraday", "法拉第"), why: t("He discovered induction.", "他发现了电磁感应。") },
      { text: t("Newton", "牛顿"), why: t("He studied light and motion before electromagnetism.", "他的时代还没有电磁学。") },
    ],
    reason: t(
      "In 1887, after Maxwell predicted them: **Hertz**; the unit of frequency bears his name.",
      "1887 年，在麦克斯韦预言之后：**赫兹**，频率的单位就以他命名。",
    ),
  },
  {
    q: t("In order of increasing frequency, which list is right?", "按频率由低到高排列，正确的是？"),
    a: t("Radio waves, microwaves, visible light", "无线电波、微波、可见光"),
    wrong: [
      {
        text: t("Visible light, microwaves, radio waves", "可见光、微波、无线电波"),
        why: t("That is decreasing frequency.", "那是由高到低。"),
      },
      {
        text: t("Microwaves, radio waves, visible light", "微波、无线电波、可见光"),
        why: t("Radio waves have the lowest frequency.", "无线电波频率最低。"),
      },
    ],
    reason: t(
      "Wavelength shrinks from radio to light, so frequency grows: **radio waves, microwaves, visible light**.",
      "从无线电波到可见光波长变短，频率变高：**无线电波、微波、可见光**。",
    ),
  },
];

const infoBank: readonly Situation[] = [
  {
    q: t("In a landline telephone, the microphone turns sound into...", "固定电话的话筒把声音转化为……"),
    a: t("A changing electric current", "变化的电流"),
    wrong: [
      { text: t("Light", "光"), why: t("An ordinary phone line carries current.", "普通电话线传输的是电流。") },
      { text: t("A steady current", "恒定的电流"), why: t("The current must vary with the sound.", "电流要随声音变化。") },
    ],
    reason: t("The current varies as the sound does: **a changing electric current**.", "电流随声音变化：**变化的电流**。"),
  },
  {
    q: t("What carries signals in an optical fibre?", "光纤中传递信号的是？"),
    a: t("Laser light, reflected along the fibre", "激光，在光纤内不断反射"),
    wrong: [
      { text: t("Electric current", "电流"), why: t("Glass does not conduct.", "玻璃不导电。") },
      { text: t("Sound", "声音"), why: t("Sound would fade quickly.", "声音会很快衰减。") },
    ],
    reason: t(
      "Light bounces along the glass core: **laser light, reflected along the fibre**.",
      "光在玻璃芯中不断反射前进：**激光，在光纤内不断反射**。",
    ),
  },
  {
    q: t("Why are communications satellites used for signals across oceans?", "为什么跨洋通信要用通信卫星？"),
    a: t("Microwaves travel in straight lines, and the Earth curves away", "微波沿直线传播，而地球表面是弯曲的"),
    wrong: [
      {
        text: t("Microwaves bend round the Earth", "微波能绕过地球"),
        why: t("They travel in nearly straight lines.", "它们近似沿直线传播。"),
      },
      { text: t("Satellites are cheaper than wires", "卫星比电线便宜"), why: t("The reason is the straight path.", "原因是直线传播。") },
    ],
    reason: t(
      "A satellite high above relays them over the horizon: **microwaves travel in straight lines, and the Earth curves away**.",
      "高空的卫星作为中继站：**微波沿直线传播，而地球表面是弯曲的**。",
    ),
  },
  {
    q: t("How many geostationary satellites are enough to cover almost the whole Earth?", "大约用几颗地球同步卫星就可以实现全球通信？"),
    a: t("Three", "3 颗"),
    wrong: [
      { text: t("One", "1 颗"), why: t("One sees only about a third of the Earth.", "一颗只能覆盖约三分之一。") },
      { text: t("Thirty", "30 颗"), why: t("Three evenly spaced are enough.", "均匀分布的 3 颗就够了。") },
    ],
    reason: t("Each covers about a third: **three**.", "每颗覆盖约三分之一：**3 颗**。"),
  },
  {
    q: t("What does a mobile phone use to send and receive?", "手机靠什么发送和接收信息？"),
    a: t("Electromagnetic waves", "电磁波"),
    wrong: [
      { text: t("Ultrasound", "超声波"), why: t("Ultrasound cannot travel through space or far through air.", "超声波不能在真空中传播。") },
      { text: t("Wires inside the walls", "墙内的电线"), why: t("A phone has no wire.", "手机没有连线。") },
    ],
    reason: t("A phone is both a radio transmitter and a receiver: **electromagnetic waves**.", "手机既是发射台又是接收台：**电磁波**。"),
  },
  {
    q: t("Compared with analog signals, digital signals...", "与模拟信号相比，数字信号……"),
    a: t("Resist interference better and are easily processed by computers", "抗干扰能力强，便于计算机处理"),
    wrong: [
      {
        text: t("Are more easily distorted", "更容易失真"),
        why: t("Noise does not change a clear 0 or 1.", "噪声不易改变清晰的 0 和 1。"),
      },
      {
        text: t("Cannot be sent by electromagnetic waves", "不能用电磁波传递"),
        why: t("Phones and Wi-Fi send them so.", "手机和无线网络就是用电磁波传递数字信号。"),
      },
    ],
    reason: t(
      "They use only two values: **resist interference better and are easily processed by computers**.",
      "只用两种状态：**抗干扰能力强，便于计算机处理**。",
    ),
  },
  {
    q: t("What advantage does optical fibre have?", "光纤通信的优点是？"),
    a: t("It carries a great deal of information with little loss", "容量大，损耗小"),
    wrong: [
      { text: t("It needs no light", "不需要光"), why: t("It carries light.", "它传递的就是光。") },
      { text: t("It conducts electricity well", "导电性好"), why: t("Glass is an insulator.", "玻璃是绝缘体。") },
    ],
    reason: t(
      "Light's high frequency carries much information: **it carries a great deal of information with little loss**.",
      "光的频率高，能携带大量信息：**容量大，损耗小**。",
    ),
  },
  {
    q: t("In radio broadcasting, what carries the sound signal through the air?", "无线电广播中，是什么把声音信号带到远方的？"),
    a: t("A high-frequency electromagnetic wave, the carrier", "高频电磁波，即载波"),
    wrong: [
      { text: t("The sound itself", "声音本身"), why: t("Sound would fade over a short distance.", "声音传不远。") },
      { text: t("A steady current in the air", "空气中的恒定电流"), why: t("Air carries no such current.", "空气中没有这样的电流。") },
    ],
    reason: t(
      "The sound's electric signal rides on a carrier wave: **a high-frequency electromagnetic wave, the carrier**.",
      "声音的电信号加载到载波上：**高频电磁波，即载波**。",
    ),
  },
  {
    q: t("Which part of a radio picks out one station from all the others?", "收音机中选出某个电台的过程叫？"),
    a: t("Tuning", "调谐"),
    wrong: [
      { text: t("Amplifying", "放大"), why: t("That makes it louder, not chosen.", "放大只是增强。") },
      { text: t("Switching on", "打开开关"), why: t("That powers it.", "那只是接通电源。") },
    ],
    reason: t("The tuner matches the receiver to one station's frequency: **tuning**.", "调谐使接收电路与某电台频率一致：**调谐**。"),
  },
  {
    q: t("Which is a form of wireless communication?", "下列属于无线通信的是？"),
    a: t("Bluetooth earphones", "蓝牙耳机"),
    wrong: [
      { text: t("Optical fibre", "光纤通信"), why: t("Fibre is a cable.", "光纤是线缆。") },
      { text: t("A landline telephone", "固定电话"), why: t("It uses wires.", "它用电线。") },
    ],
    reason: t("Bluetooth uses short-range radio waves: **Bluetooth earphones**.", "蓝牙利用短距离无线电波：**蓝牙耳机**。"),
  },
];

/** electromagneticWavesMiddle teaches electromagnetic waves, c = λf, and modern communication. */
export const electromagneticWavesMiddle: TopicDef = {
  id: "electromagnetic-waves-middle",
  title: t("Electromagnetic Waves and Communication", "信息的传递"),
  summary: t(
    "Use c = λf for electromagnetic waves, describe their properties and uses, and explain telephones, radio, satellites and optical fibre.",
    "用 c = λf 计算电磁波的波长和频率，了解电磁波的性质和应用，认识电话、广播、卫星和光纤通信。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electromagnetic-induction-middle", "pitch-and-frequency"],
  encompasses: [],
  intro: t(
    `A phone call crosses the world in a fraction of a second. It travels as **electromagnetic waves**, ripples of electric and magnetic fields that need no medium and move at the speed of light.

Radio, television, Wi-Fi, satellite navigation and the light in optical fibres are all electromagnetic waves, differing only in frequency.

In this lesson we work with $c = \\lambda f$, learn the properties of electromagnetic waves, and see how information is carried from place to place.`,
    `一通电话转眼就能传遍全球，靠的是**电磁波**：电场和磁场的波动，不需要介质，以光速传播。

广播、电视、无线网络、卫星导航和光纤中的光都是电磁波，区别只在于频率不同。

这节课运用 $c = \\lambda f$，了解电磁波的性质，认识信息是怎样传递的。`,
  ),
  knowledgePoints: [
    wavelengthKP,
    bank(
      "electromagnetic-wave-facts",
      t("Properties of electromagnetic waves", "电磁波的性质"),
      t(
        `A rapidly **changing current** gives out **electromagnetic waves**. Maxwell predicted them and **Hertz** first made and detected them.

- They travel through a **vacuum**, at $c = 3 \\times 10^8\\ \\mathrm{m/s}$, the same for every frequency.
- In order of rising frequency (falling wavelength): radio waves, microwaves, infrared, **visible light**, ultraviolet, X-rays, gamma rays.
- A metal enclosure blocks them.

> **Watch out.** Ultrasound and infrasound are **sound**, not electromagnetic waves: they need a medium.`,
        `迅速**变化的电流**会向周围空间发射**电磁波**。麦克斯韦预言了电磁波，**赫兹**首先用实验证实了它。

- 电磁波能在**真空**中传播，速度 $c = 3 \\times 10^8\\ \\mathrm{m/s}$，与频率无关。
- 按频率由低到高（波长由长到短）：无线电波、微波、红外线、**可见光**、紫外线、X 射线、γ 射线。
- 金属外壳能屏蔽电磁波。

> **注意。** 超声波、次声波是**声波**，不是电磁波，它们需要介质。`,
      ),
      emBank,
      t("All electromagnetic waves travel at 3 × 10⁸ m/s, even in a vacuum.", "所有电磁波都以 3 × 10⁸ m/s 传播，能在真空中传播。"),
    ),
    bank(
      "sending-information",
      t("How information is sent", "信息的传递方式"),
      t(
        `- A **telephone**'s microphone turns sound into a changing current; the earpiece turns it back.
- **Radio and television** put the signal on a high-frequency **carrier wave**; the receiver is **tuned** to pick one station.
- **Mobile phones** both send and receive radio waves.
- **Microwaves** travel in straight lines, so relay stations and **satellites** carry them over the horizon; three geostationary satellites cover almost the whole Earth.
- **Optical fibres** carry laser light, bouncing along glass, with great capacity and little loss.

**Digital** signals, using only 0 and 1, resist interference better than **analog** ones.

> **Watch out.** Optical fibre carries light, not current: glass is an insulator.`,
        `- **电话**的话筒把声音变成变化的电流，听筒再把电流变成声音。
- **广播、电视**把信号加载到高频**载波**上发射，接收机通过**调谐**选出某个电台。
- **手机**既能发射也能接收电磁波。
- **微波**沿直线传播，要用中继站和**通信卫星**跨越地平线；3 颗同步卫星就能覆盖几乎整个地球。
- **光纤**中传播的是激光，在玻璃中不断反射前进，容量大、损耗小。

只用 0 和 1 的**数字信号**比**模拟信号**抗干扰能力强。

> **注意。** 光纤传递的是光，不是电流：玻璃是绝缘体。`,
      ),
      infoBank,
      t("Wires carry current, fibres carry light, the air carries electromagnetic waves.", "电线传电流，光纤传光，空中传电磁波。"),
    ),
  ],
};

// Energy and sustainable development

type Renew = "renewable" | "non";
const renewCases: readonly Case<Renew>[] = [
  {
    q: t("Is coal renewable?", "煤是可再生能源吗？"),
    k: "non",
    reason: t("Coal formed over hundreds of millions of years: **non-renewable**.", "煤经过亿万年才形成：**不可再生能源**。"),
  },
  {
    q: t("Is solar energy renewable?", "太阳能是可再生能源吗？"),
    k: "renewable",
    reason: t("The Sun shines day after day: **renewable**.", "太阳每天都照耀：**可再生能源**。"),
  },
  {
    q: t("Is oil renewable?", "石油是可再生能源吗？"),
    k: "non",
    reason: t("It cannot be replaced in a human lifetime: **non-renewable**.", "短期内无法再生：**不可再生能源**。"),
  },
  {
    q: t("Is wind energy renewable?", "风能是可再生能源吗？"),
    k: "renewable",
    reason: t("Winds keep blowing: **renewable**.", "风源源不断：**可再生能源**。"),
  },
  {
    q: t("Is natural gas renewable?", "天然气是可再生能源吗？"),
    k: "non",
    reason: t("A fossil fuel: **non-renewable**.", "化石能源：**不可再生能源**。"),
  },
  {
    q: t("Is the energy of falling water (hydropower) renewable?", "水能是可再生能源吗？"),
    k: "renewable",
    reason: t("Rain refills the rivers: **renewable**.", "降雨不断补充河水：**可再生能源**。"),
  },
  {
    q: t("Is uranium for nuclear power renewable?", "核电站使用的铀是可再生能源吗？"),
    k: "non",
    reason: t("Its ore is limited: **non-renewable**.", "铀矿储量有限：**不可再生能源**。"),
  },
  {
    q: t("Is biomass (wood and crop waste) renewable?", "生物质能（木材、秸秆）是可再生能源吗？"),
    k: "renewable",
    reason: t("Plants regrow: **renewable**.", "植物可以再生长：**可再生能源**。"),
  },
  {
    q: t("Is geothermal energy renewable?", "地热能是可再生能源吗？"),
    k: "renewable",
    reason: t("The Earth's heat lasts for ages: **renewable**.", "地球内部的热长期存在：**可再生能源**。"),
  },
  {
    q: t("Is shale gas renewable?", "页岩气是可再生能源吗？"),
    k: "non",
    reason: t("A fossil fuel: **non-renewable**.", "化石能源：**不可再生能源**。"),
  },
  {
    q: t("Is tidal energy renewable?", "潮汐能是可再生能源吗？"),
    k: "renewable",
    reason: t("The tides come twice a day: **renewable**.", "潮汐每天都有：**可再生能源**。"),
  },
  {
    q: t("Is peat, a young form of coal, renewable?", "泥炭（煤的初级形态）是可再生能源吗？"),
    k: "non",
    reason: t("It forms far too slowly to replace: **non-renewable**.", "形成太慢，无法及时补充：**不可再生能源**。"),
  },
];

const renewCategories: Record<Renew, Category> = {
  renewable: { name: t("Renewable", "可再生能源"), not: t("It cannot be replaced soon once used.", "用完后短期内不能再生。") },
  non: { name: t("Non-renewable", "不可再生能源"), not: t("Nature keeps supplying it.", "自然界能源源不断地补充。") },
};

type Source = "primary" | "secondary";
const sourceCases: readonly Case<Source>[] = [
  {
    q: t("Is electricity a primary or a secondary energy source?", "电能是一次能源还是二次能源？"),
    k: "secondary",
    reason: t("It is made from other sources: **secondary**.", "它由其他能源转化而来：**二次能源**。"),
  },
  {
    q: t("Is coal a primary or a secondary energy source?", "煤是一次能源还是二次能源？"),
    k: "primary",
    reason: t("Taken straight from nature: **primary**.", "直接从自然界获得：**一次能源**。"),
  },
  {
    q: t("Is petrol a primary or a secondary energy source?", "汽油是一次能源还是二次能源？"),
    k: "secondary",
    reason: t("Refined from crude oil: **secondary**.", "由石油提炼而来：**二次能源**。"),
  },
  {
    q: t("Is solar energy a primary or a secondary energy source?", "太阳能是一次能源还是二次能源？"),
    k: "primary",
    reason: t("Used directly as nature supplies it: **primary**.", "直接利用自然界的能量：**一次能源**。"),
  },
  {
    q: t("Is coal gas (made from coal) a primary or a secondary energy source?", "煤气（由煤制得）是一次能源还是二次能源？"),
    k: "secondary",
    reason: t("Made by processing coal: **secondary**.", "由煤加工而成：**二次能源**。"),
  },
  {
    q: t("Is wind energy a primary or a secondary energy source?", "风能是一次能源还是二次能源？"),
    k: "primary",
    reason: t("Taken straight from nature: **primary**.", "直接从自然界获得：**一次能源**。"),
  },
  {
    q: t("Is diesel a primary or a secondary energy source?", "柴油是一次能源还是二次能源？"),
    k: "secondary",
    reason: t("Refined from crude oil: **secondary**.", "由石油提炼而来：**二次能源**。"),
  },
  {
    q: t("Is natural gas a primary or a secondary energy source?", "天然气是一次能源还是二次能源？"),
    k: "primary",
    reason: t("Piped straight from the ground: **primary**.", "直接从地下开采：**一次能源**。"),
  },
  {
    q: t("Is hydrogen made by splitting water a primary or a secondary energy source?", "电解水制得的氢气是一次能源还是二次能源？"),
    k: "secondary",
    reason: t("Made using other energy: **secondary**.", "消耗其他能源制得：**二次能源**。"),
  },
  {
    q: t("Is geothermal energy a primary or a secondary energy source?", "地热能是一次能源还是二次能源？"),
    k: "primary",
    reason: t("Taken straight from nature: **primary**.", "直接从自然界获得：**一次能源**。"),
  },
  {
    q: t("Is coke (made by heating coal) a primary or a secondary energy source?", "焦炭（由煤加热制得）是一次能源还是二次能源？"),
    k: "secondary",
    reason: t("Made by processing coal: **secondary**.", "由煤加工而成：**二次能源**。"),
  },
  {
    q: t("Is crude oil a primary or a secondary energy source?", "原油是一次能源还是二次能源？"),
    k: "primary",
    reason: t("Taken straight from the ground: **primary**.", "直接从地下开采：**一次能源**。"),
  },
];

const sourceCategories: Record<Source, Category> = {
  primary: { name: t("Primary", "一次能源"), not: t("It has to be made from another source.", "它要由其他能源转化而来。") },
  secondary: { name: t("Secondary", "二次能源"), not: t("It is taken directly from nature.", "它直接取自自然界。") },
};

const nuclearBank: readonly Situation[] = [
  {
    q: t("How do today's nuclear power stations release energy?", "目前的核电站是怎样获得核能的？"),
    a: t("By controlled nuclear fission", "可控的核裂变"),
    wrong: [
      { text: t("By nuclear fusion", "核聚变"), why: t("Controlled fusion is not yet in use for power.", "可控核聚变尚未用于发电。") },
      { text: t("By burning uranium", "燃烧铀"), why: t("Nothing burns; nuclei split.", "不是燃烧，而是原子核裂变。") },
    ],
    reason: t(
      "Heavy nuclei such as uranium split in a chain reaction kept under control: **by controlled nuclear fission**.",
      "铀等重核在受控的链式反应中裂变：**可控的核裂变**。",
    ),
  },
  {
    q: t("Where does the Sun's energy come from?", "太阳的能量来自？"),
    a: t("Nuclear fusion in its core", "内部的核聚变"),
    wrong: [
      { text: t("Burning coal and gas", "燃烧煤和气体"), why: t("It would have burned out long ago.", "那样它早就烧完了。") },
      { text: t("Nuclear fission", "核裂变"), why: t("The Sun fuses light hydrogen nuclei.", "太阳中是轻核聚变。") },
    ],
    reason: t("Hydrogen nuclei fuse into helium: **nuclear fusion in its core**.", "氢核聚变成氦核：**内部的核聚变**。"),
  },
  {
    q: t("What is the energy change in a solar cell?", "太阳能电池的能量转化是？"),
    a: t("Light energy to electrical energy", "光能转化为电能"),
    wrong: [
      { text: t("Light energy to internal energy", "光能转化为内能"), why: t("That is a solar water heater.", "那是太阳能热水器。") },
      { text: t("Electrical energy to light", "电能转化为光能"), why: t("That is a lamp.", "那是电灯。") },
    ],
    reason: t("**Light energy to electrical energy**.", "**光能转化为电能**。"),
  },
  {
    q: t("What is the energy change in a solar water heater?", "太阳能热水器的能量转化是？"),
    a: t("Light energy to internal energy", "光能转化为内能"),
    wrong: [
      { text: t("Light energy to electrical energy", "光能转化为电能"), why: t("That is a solar cell.", "那是太阳能电池。") },
      { text: t("Chemical energy to internal energy", "化学能转化为内能"), why: t("Nothing burns.", "没有燃烧。") },
    ],
    reason: t("It warms the water directly: **light energy to internal energy**.", "直接加热水：**光能转化为内能**。"),
  },
  {
    q: t(
      "Most energy sources on Earth, coal and wind and food included, come ultimately from...",
      "地球上的大部分能源，包括煤、风能和食物中的能量，最终都来自……",
    ),
    a: t("The Sun", "太阳"),
    wrong: [
      { text: t("The Earth's core", "地球内部"), why: t("Only geothermal energy does.", "只有地热能来自那里。") },
      { text: t("The Moon", "月球"), why: t("Only tides owe much to the Moon.", "只有潮汐能主要与月球有关。") },
    ],
    reason: t("Plants store sunlight; the Sun drives winds and rain: **the Sun**.", "植物储存太阳能，太阳驱动风和降雨：**太阳**。"),
  },
  {
    q: t("What is a main danger of nuclear power?", "核能利用的主要危险是？"),
    a: t("Radioactive leaks and waste", "核泄漏和核废料的放射性"),
    wrong: [
      {
        text: t("Large amounts of carbon dioxide", "排放大量二氧化碳"),
        why: t("Nuclear power gives off almost none.", "核电几乎不排放二氧化碳。"),
      },
      {
        text: t("It needs huge amounts of fuel", "需要大量燃料"),
        why: t("A little fuel gives much energy.", "少量燃料就能释放大量能量。"),
      },
    ],
    reason: t("Radiation harms living things: **radioactive leaks and waste**.", "放射性危害生物：**核泄漏和核废料的放射性**。"),
  },
  {
    q: t("Burning fossil fuels mainly harms the environment by...", "大量燃烧化石燃料对环境的主要危害是？"),
    a: t("Releasing carbon dioxide and air pollutants", "排放二氧化碳和大气污染物"),
    wrong: [
      { text: t("Making noise only", "只产生噪声"), why: t("The worse harms are to the air and climate.", "主要危害是空气和气候。") },
      { text: t("Releasing radiation", "释放放射性"), why: t("That is the risk of nuclear power.", "那是核能的风险。") },
    ],
    reason: t(
      "They warm the climate and dirty the air: **releasing carbon dioxide and air pollutants**.",
      "使气候变暖、空气污染：**排放二氧化碳和大气污染物**。",
    ),
  },
  {
    q: t("Energy is conserved, so why must we save energy?", "能量是守恒的，为什么还要节约能源？"),
    a: t(
      "Energy changes have a direction: useful energy spreads into heat we cannot reuse",
      "能量的转化有方向性，可利用的能量会变成难以再利用的内能",
    ),
    wrong: [
      { text: t("Energy is destroyed when used", "能量用后就消失了"), why: t("Energy is conserved.", "能量是守恒的。") },
      { text: t("There is no need to", "不需要节约"), why: t("Usable energy sources run out.", "可利用的能源会耗尽。") },
    ],
    reason: t(
      "Heat spread into the surroundings cannot run our machines again: **energy changes have a direction: useful energy spreads into heat we cannot reuse**.",
      "散失到周围的内能不能再自动利用：**能量的转化有方向性，可利用的能量会变成难以再利用的内能**。",
    ),
  },
  {
    q: t("Which is the best description of an ideal future energy source?", "理想的未来能源应该是？"),
    a: t("Plentiful, cheap, safe and clean", "储量丰富、价格便宜、安全清洁"),
    wrong: [
      {
        text: t("Whatever burns hottest", "燃烧温度最高的"),
        why: t("Heat alone says nothing of supply or harm.", "温度高不代表储量和安全。"),
      },
      { text: t("Only fossil fuels", "只用化石燃料"), why: t("They are limited and polluting.", "它们有限且污染环境。") },
    ],
    reason: t(
      "**Plentiful, cheap, safe and clean**, such as solar and, one day, fusion.",
      "**储量丰富、价格便宜、安全清洁**，如太阳能和将来的核聚变。",
    ),
  },
  {
    q: t("What is the energy change in a hydroelectric power station?", "水力发电站的能量转化是？"),
    a: t("Mechanical energy of water to electrical energy", "水的机械能转化为电能"),
    wrong: [
      { text: t("Chemical energy to electrical energy", "化学能转化为电能"), why: t("Nothing burns.", "没有燃烧。") },
      { text: t("Nuclear energy to electrical energy", "核能转化为电能"), why: t("That is a nuclear station.", "那是核电站。") },
    ],
    reason: t(
      "Falling water turns the turbines: **mechanical energy of water to electrical energy**.",
      "下落的水推动水轮机：**水的机械能转化为电能**。",
    ),
  },
];

/** energySourcesMiddle teaches kinds of energy sources, nuclear and solar energy, and sustainable development. */
export const energySourcesMiddle: TopicDef = {
  id: "energy-sources-middle",
  title: t("Energy Sources and Sustainable Development", "能源与可持续发展"),
  summary: t(
    "Sort energy sources into renewable and non-renewable, primary and secondary, and describe nuclear and solar energy and why energy must be saved.",
    "把能源分为可再生与不可再生、一次与二次能源，了解核能和太阳能，理解为什么要节约能源。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electromagnetic-induction-middle"],
  encompasses: [],
  intro: t(
    `Every light we switch on draws on some source of energy: coal burned in a power station, water falling through a dam, sunlight on a solar panel or uranium splitting in a reactor.

Some of these sources will run out; some harm the air and the climate. Choosing among them, and using energy carefully, is one of the great tasks of our time.

In this lesson we sort energy sources, look at nuclear and solar energy, and see why energy must be saved even though it is conserved.`,
    `我们打开的每一盏灯都离不开能源：电站里燃烧的煤、大坝中落下的水、照在太阳能电池板上的阳光，或反应堆中裂变的铀。

有些能源会用完，有些会污染空气、改变气候。合理选择能源并节约使用，是我们这个时代的重要任务。

这节课给能源分类，了解核能和太阳能，并理解为什么能量守恒还要节约能源。`,
  ),
  knowledgePoints: [
    {
      id: "renewable-or-not",
      title: t("Renewable or non-renewable?", "可再生能源和不可再生能源"),
      explanation: t(
        `A **renewable** energy source is one nature keeps supplying: solar, wind, water, biomass, tides, geothermal.

A **non-renewable** source cannot be replaced in any time that matters to us once used: the **fossil fuels** (coal, oil, natural gas) and **nuclear fuel** such as uranium.

> **Watch out.** Nuclear power gives off little carbon dioxide, but uranium is still **non-renewable**.`,
        `能从自然界源源不断地得到补充的能源叫**可再生能源**：太阳能、风能、水能、生物质能、潮汐能、地热能。

用完后短期内不能再生的叫**不可再生能源**：煤、石油、天然气等**化石能源**和铀等**核燃料**。

> **注意。** 核电几乎不排放二氧化碳，但铀仍是**不可再生能源**。`,
      ),
      generate: (rng) =>
        classify(
          rng,
          renewCategories,
          renewCases,
          t("Nature keeps supplying renewables; fossil and nuclear fuels run out.", "可再生能源由自然界不断补充；化石燃料和核燃料会用完。"),
        ),
    },
    {
      id: "primary-or-secondary-source",
      title: t("Primary or secondary source?", "一次能源和二次能源"),
      explanation: t(
        `A **primary** energy source is taken directly from nature: coal, crude oil, natural gas, sunlight, wind, water, uranium.

A **secondary** source is made from a primary one, using energy: **electricity**, petrol and diesel (refined from oil), coal gas and coke (from coal), hydrogen made by electrolysis.

> **Watch out.** Electricity is **secondary**: it is always made from something else.`,
        `可以直接从自然界获得的能源叫**一次能源**：煤、原油、天然气、太阳能、风能、水能、铀等。

由一次能源经过加工转换得到的叫**二次能源**：**电能**、汽油和柴油（由石油提炼）、煤气和焦炭（由煤加工）、电解水得到的氢气等。

> **注意。** 电能是**二次能源**，它总是由其他能源转化而来。`,
      ),
      generate: (rng) =>
        classify(
          rng,
          sourceCategories,
          sourceCases,
          t("Primary comes straight from nature; secondary is made from it.", "一次能源直接取自自然界；二次能源由它转化而来。"),
        ),
    },
    bank(
      "nuclear-and-solar-energy",
      t("Nuclear and solar energy", "核能和太阳能"),
      t(
        `**Nuclear energy** is released when atomic nuclei change:

- **fission**: a heavy nucleus such as uranium splits; nuclear power stations and atomic bombs use it, the stations under control;
- **fusion**: light nuclei join; it powers the **Sun** and hydrogen bombs, and is not yet controlled for power.

**Solar energy** comes from fusion in the Sun. We use it through solar **cells** (light to electricity) and solar **water heaters** (light to internal energy). Most energy on Earth, fossil fuels and wind included, came first from the Sun.

Energy is conserved, but its changes have a **direction**: usable energy ends as spread-out heat. That is why energy must be **saved**.

> **Watch out.** Nuclear stations use **fission**; the Sun uses **fusion**.`,
        `原子核发生变化时会释放**核能**：

- **裂变**：铀等重核分裂，核电站和原子弹利用它，核电站中的裂变是可控的；
- **聚变**：轻核结合，**太阳**和氢弹利用它，目前还不能可控地用于发电。

**太阳能**来自太阳内部的核聚变。可以用太阳能**电池**（光能转化为电能）和太阳能**热水器**（光能转化为内能）利用它。地球上的大部分能源，包括化石燃料和风能，最初都来自太阳。

能量守恒，但能量的转化有**方向性**：可利用的能量最终变成散失的内能。所以要**节约**能源。

> **注意。** 核电站利用**裂变**，太阳内部是**聚变**。`,
      ),
      nuclearBank,
      t("Fission in power stations, fusion in the Sun; energy changes have a direction.", "核电站是裂变，太阳是聚变；能量转化有方向性。"),
    ),
  ],
};
