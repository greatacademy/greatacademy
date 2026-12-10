import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { Stroke } from "@ga/subject-physics";
import { approx, choiceProblem, engineStroke, graph, qty, quantityProblem, show } from "@ga/subject-physics";
import type { Case, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));

// Molecular motion

const diffusionBank: readonly Situation[] = [
  {
    q: t(
      "A drop of ink placed gently in still water slowly colours all of it. What does this show?",
      "把一滴墨水轻轻滴入静止的清水中，过一会儿整杯水都变色了。这说明什么？",
    ),
    a: t("Molecules are always moving", "分子在不停地做无规则运动"),
    wrong: [
      { text: t("The ink was stirred", "墨水被搅拌了"), why: t("The water was still; nothing stirred it.", "水是静止的，没有搅拌。") },
      {
        text: t("Ink molecules are larger than water molecules", "墨水分子比水分子大"),
        why: t("Spreading by itself shows motion, not size.", "自发散开说明的是运动，不是大小。"),
      },
    ],
    reason: t("Spreading by itself is diffusion: **molecules are always moving**.", "自发地散开是扩散现象：**分子在不停地做无规则运动**。"),
  },
  {
    q: t("Ink spreads faster in hot water than in cold. What does this show?", "墨水在热水中比在冷水中扩散得快。这说明什么？"),
    a: t("The higher the temperature, the faster molecules move", "温度越高，分子运动越剧烈"),
    wrong: [
      {
        text: t("Hot water has fewer molecules", "热水中分子少"),
        why: t("The difference is in how fast the molecules move.", "区别在于分子运动的快慢。"),
      },
      {
        text: t("Ink dissolves only in hot water", "墨水只溶于热水"),
        why: t("It spreads in cold water too, only more slowly.", "在冷水中也会扩散，只是慢一些。"),
      },
    ],
    reason: t(
      "**The higher the temperature, the faster molecules move**; this random motion is called thermal motion.",
      "**温度越高，分子运动越剧烈**，所以分子的无规则运动叫热运动。",
    ),
  },
  {
    q: t("Which of these is diffusion?", "下列现象中属于扩散的是？"),
    a: t("Smelling flowers from across a garden", "在花园里闻到花香"),
    wrong: [
      {
        text: t("Dust swirling in a sunbeam", "阳光下灰尘飞舞"),
        why: t("Dust specks are visible bodies, moved by air currents.", "灰尘是看得见的颗粒，被气流带动。"),
      },
      { text: t("Snow falling", "雪花飘落"), why: t("Snowflakes are visible bodies, not molecules.", "雪花是看得见的物体，不是分子。") },
    ],
    reason: t(
      "The scent's molecules spread through the air: **smelling flowers from across a garden**.",
      "花香分子在空气中扩散：**在花园里闻到花香**。",
    ),
  },
  {
    q: t("Can diffusion happen between solids?", "固体之间能发生扩散吗？"),
    a: t("Yes, but very slowly", "能，但非常慢"),
    wrong: [
      { text: t("No, only in gases", "不能，只有气体能"), why: t("Liquids and solids diffuse too.", "液体和固体也能扩散。") },
      {
        text: t("No, only in gases and liquids", "不能，只有气体和液体能"),
        why: t("Lead and gold pressed together for years mix at the surface.", "铅块和金块紧压多年，表面会互相渗入。"),
      },
    ],
    reason: t(
      "Lead and gold pressed together for years mix a little: **yes, but very slowly**.",
      "铅块和金块紧压多年后会互相渗入一点：**能，但非常慢**。",
    ),
  },
  {
    q: t(
      "A jar of air sits above a jar of reddish-brown nitrogen dioxide, which is denser, with a glass plate between. Why put the denser gas below?",
      "装空气的瓶子在上，装密度更大的红棕色二氧化氮的瓶子在下，中间用玻璃板隔开。为什么把密度大的气体放在下面？",
    ),
    a: t("So that mixing cannot be blamed on gravity", "排除重力使气体混合的可能"),
    wrong: [
      { text: t("So it mixes faster", "使它混合得更快"), why: t("The point is a fair test, not speed.", "目的是排除干扰，不是加快速度。") },
      {
        text: t("Because it is safer", "因为更安全"),
        why: t("The arrangement is about what causes the mixing.", "这样放是为了确定混合的原因。"),
      },
    ],
    reason: t(
      "If the colour still rises, only molecular motion can explain it: **so that mixing cannot be blamed on gravity**.",
      "若颜色仍向上扩散，就只能是分子运动造成的：**排除重力使气体混合的可能**。",
    ),
  },
  {
    q: t("Why does a room soon smell of smoke when one person smokes?", "一人吸烟，为什么很快整个房间都有烟味？"),
    a: t("Smoke molecules diffuse through the air", "烟分子在空气中扩散"),
    wrong: [
      {
        text: t("Smoke particles are pushed by gravity", "烟尘颗粒受重力作用"),
        why: t("Gravity pulls down; the smell spreads every way.", "重力向下，而烟味向各方向散开。"),
      },
      {
        text: t("The air is pushed by the smoker's breath", "被吸烟者呼出的气吹开"),
        why: t("The smell spreads even into still corners.", "即使在不通风的角落也能闻到。"),
      },
    ],
    reason: t(
      "**Smoke molecules diffuse through the air**: second-hand smoke harms others.",
      "**烟分子在空气中扩散**，所以二手烟会危害他人。",
    ),
  },
  {
    q: t("Vegetables pickled in salt water become salty right through. Why?", "腌菜时，菜整个都变咸了。为什么？"),
    a: t("Salt molecules diffuse into the vegetables", "盐分子扩散进了菜里"),
    wrong: [
      { text: t("The vegetables grow salt", "菜自己长出了盐"), why: t("The salt comes from the water.", "盐来自盐水。") },
      {
        text: t("Salt is pressed in by gravity", "盐被重力压了进去"),
        why: t("Salt reaches every side, not just the bottom.", "菜的各个面都咸，不只是底部。"),
      },
    ],
    reason: t("**Salt molecules diffuse into the vegetables**; warm pickling is quicker.", "**盐分子扩散进了菜里**；温度高时腌得更快。"),
  },
  {
    q: t("What is the size of a molecule, roughly?", "分子的大小大约是多少？"),
    a: t("About 10⁻¹⁰ m", "约 10⁻¹⁰ m"),
    wrong: [
      { text: t("About 1 mm", "约 1 mm"), why: t("We would then see molecules with the naked eye.", "那样肉眼就能看见分子了。") },
      { text: t("About 1 µm", "约 1 µm"), why: t("That is the size of dust specks, still far larger.", "那是灰尘颗粒的大小，仍大得多。") },
    ],
    reason: t("Molecules are far too small to see: **about 10⁻¹⁰ m**.", "分子非常小，看不见：**约 10⁻¹⁰ m**。"),
  },
  {
    q: t("What is all matter made of, as studied here?", "常见的物质是由什么构成的？"),
    a: t("Very many molecules or atoms", "大量的分子、原子"),
    wrong: [
      {
        text: t("Small specks like dust", "像灰尘一样的小颗粒"),
        why: t("Dust specks are themselves made of vast numbers of molecules.", "灰尘颗粒本身也由大量分子构成。"),
      },
      {
        text: t("A continuous substance with no parts", "没有间隙的连续物质"),
        why: t("Mixing alcohol and water shows gaps between molecules.", "酒精和水混合后体积变小，说明分子间有间隙。"),
      },
    ],
    reason: t("**Very many molecules or atoms**, with gaps between them.", "**大量的分子、原子**，分子之间有间隙。"),
  },
  {
    q: t(
      "50 mL of water and 50 mL of alcohol are mixed. The total volume is less than 100 mL. Why?",
      "50 mL 水和 50 mL 酒精混合后，总体积小于 100 mL。为什么？",
    ),
    a: t("There are gaps between molecules", "分子之间有间隙"),
    wrong: [
      {
        text: t("Some liquid evaporated at once", "一部分液体立刻蒸发了"),
        why: t("The loss is too fast and too large for evaporation.", "体积减少得太快太多，不是蒸发。"),
      },
      {
        text: t("Molecules get smaller when mixed", "混合后分子变小了"),
        why: t("The molecules fit into each other's gaps; they do not shrink.", "分子进入彼此的间隙，本身并不变小。"),
      },
    ],
    reason: t(
      "The molecules fill each other's gaps: **there are gaps between molecules**.",
      "分子彼此进入对方的间隙：**分子之间有间隙**。",
    ),
  },
];

const diffusion: KnowledgePointDef = {
  id: "diffusion",
  title: t("Diffusion", "扩散现象"),
  explanation: t(
    `Matter is made of very many **molecules** or atoms, about $10^{-10}\\ \\mathrm{m}$ across, with gaps between them.

When two substances touch, they mix by themselves: ink spreads in still water, the smell of flowers fills a garden. This is **diffusion**. It happens in gases, liquids and even solids, and shows that **molecules are always moving at random**. The higher the temperature, the faster they move, so this motion is called **thermal motion**.

> **Watch out.** Diffusion is the motion of molecules, which we cannot see; dust swirling or snow falling is the motion of visible bodies.`,
    `物质是由大量的**分子**、原子构成的，分子的直径约为 $10^{-10}\\ \\mathrm{m}$，分子之间有间隙。

不同的物质互相接触时，彼此进入对方：墨水在静水中散开，花香充满花园。这种现象叫**扩散**。气体、液体、固体之间都能发生扩散，它说明**分子在不停地做无规则运动**。温度越高，分子运动越剧烈，所以这种运动叫**分子热运动**。

> **注意。** 扩散是看不见的分子的运动；灰尘飞舞、雪花飘落是看得见的物体的运动。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      diffusionBank,
      t("Diffusion shows that molecules move at random, faster when hotter.", "扩散说明分子在做无规则运动，温度越高越剧烈。"),
    ),
};

const motionCats = {
  molecular: {
    name: t("the motion of molecules", "分子的运动"),
    not: t(
      "Ask whether the moving things can be seen: molecules cannot, specks and bodies can.",
      "看运动的东西能不能看见：分子看不见，颗粒和物体看得见。",
    ),
  },
  visible: {
    name: t("the motion of visible bodies", "宏观物体的机械运动"),
    not: t(
      "Ask whether the moving things can be seen: molecules cannot, specks and bodies can.",
      "看运动的东西能不能看见：分子看不见，颗粒和物体看得见。",
    ),
  },
} as const;

const motionCases: readonly Case<keyof typeof motionCats>[] = [
  {
    q: t("You smell perfume from across the room. What motion is this?", "隔着房间闻到香水味。这是什么运动？"),
    k: "molecular",
    reason: t("Scent molecules spread unseen: **the motion of molecules**.", "香味分子看不见地扩散：**分子的运动**。"),
  },
  {
    q: t("Dust swirls in a sunbeam. What motion is this?", "阳光下尘土飞扬。这是什么运动？"),
    k: "visible",
    reason: t("Dust specks can be seen: **the motion of visible bodies**.", "尘土是看得见的颗粒：**宏观物体的机械运动**。"),
  },
  {
    q: t(
      "A lump of sugar sweetens a whole cup of tea without stirring. What motion is this?",
      "一块糖不搅拌也能使整杯茶变甜。这是什么运动？",
    ),
    k: "molecular",
    reason: t("Sugar molecules spread through the tea: **the motion of molecules**.", "糖分子在茶中扩散：**分子的运动**。"),
  },
  {
    q: t("Willow catkins drift on the spring wind. What motion is this?", "春天柳絮飞扬。这是什么运动？"),
    k: "visible",
    reason: t("The catkins can be seen: **the motion of visible bodies**.", "柳絮看得见：**宏观物体的机械运动**。"),
  },
  {
    q: t("Snowflakes fall in winter. What motion is this?", "冬天雪花纷飞。这是什么运动？"),
    k: "visible",
    reason: t("Snowflakes can be seen: **the motion of visible bodies**.", "雪花看得见：**宏观物体的机械运动**。"),
  },
  {
    q: t("The smell of cooking reaches the next room. What motion is this?", "厨房炒菜，隔壁房间也闻到了香味。这是什么运动？"),
    k: "molecular",
    reason: t("Smell molecules diffuse: **the motion of molecules**.", "气味分子扩散：**分子的运动**。"),
  },
  {
    q: t("A sandstorm darkens the sky. What motion is this?", "沙尘暴使天空昏暗。这是什么运动？"),
    k: "visible",
    reason: t("Grains of sand can be seen: **the motion of visible bodies**.", "沙粒看得见：**宏观物体的机械运动**。"),
  },
  {
    q: t(
      "Coal stored against a wall for years leaves the wall black inside. What motion is this?",
      "墙角堆煤多年，墙里面也变黑了。这是什么运动？",
    ),
    k: "molecular",
    reason: t("Diffusion into a solid: **the motion of molecules**.", "固体间的扩散：**分子的运动**。"),
  },
  {
    q: t("Smoke rises from a chimney. What motion is this?", "烟囱冒出的烟向上飘。这是什么运动？"),
    k: "visible",
    reason: t(
      "Visible smoke particles carried by hot air: **the motion of visible bodies**.",
      "看得见的烟尘随热空气上升：**宏观物体的机械运动**。",
    ),
  },
  {
    q: t("A drop of ink spreads through still water. What motion is this?", "一滴墨水在静水中散开。这是什么运动？"),
    k: "molecular",
    reason: t("Ink molecules spread unseen: **the motion of molecules**.", "墨水分子扩散：**分子的运动**。"),
  },
  {
    q: t("Fog drifts across a lake in the morning. What motion is this?", "清晨，雾在湖面上飘动。这是什么运动？"),
    k: "visible",
    reason: t("Fog droplets are visible: **the motion of visible bodies**.", "雾是看得见的小水滴：**宏观物体的机械运动**。"),
  },
  {
    q: t("Osmanthus flowers bloom and the whole street smells sweet. What motion is this?", "桂花开了，满街飘香。这是什么运动？"),
    k: "molecular",
    reason: t("Scent molecules diffuse: **the motion of molecules**.", "香味分子扩散：**分子的运动**。"),
  },
];

const molecularOrVisible: KnowledgePointDef = {
  id: "molecular-or-visible-motion",
  title: t("Molecules or visible bodies?", "分子运动还是机械运动"),
  explanation: t(
    `Molecules are far too small to see. So when you can **see** the moving things, such as dust, smoke, snowflakes or sand, it is the motion of visible bodies, pushed by wind or pulled by gravity.

When something spreads **unseen**, such as a smell, a taste or a colour, it is the motion of molecules: diffusion.

> **Watch out.** Dust and smoke particles are tiny, but each is made of countless molecules; their motion is not molecular motion.`,
    `分子非常小，肉眼看不见。所以，凡是能**看见**的运动的东西，如尘土、烟、雪花、沙粒，都是宏观物体在风或重力作用下的机械运动。

**看不见**地散开的，如气味、味道、颜色，才是分子的运动，即扩散。

> **注意。** 尘土和烟尘颗粒虽然很小，但每一粒都由无数分子构成，它们的运动不是分子运动。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      motionCats,
      motionCases,
      t("Visible things moving are bodies; unseen spreading is molecules.", "看得见的是物体的运动，看不见的散开是分子的运动。"),
    ),
};

const forceBank: readonly Situation[] = [
  {
    q: t(
      "Two lead blocks with clean, flat faces are pressed together and then hold a heavy weight. Why?",
      "两个底面平整干净的铅块紧压后，能吊起很重的物体。为什么？",
    ),
    a: t("Molecules attract each other", "分子间存在引力"),
    wrong: [
      { text: t("Air pressure holds them", "大气压把它们压住"), why: t("The experiment works in a vacuum too.", "在真空中也能做成功。") },
      { text: t("Molecules repel each other", "分子间存在斥力"), why: t("Repulsion would push them apart.", "斥力会把它们推开。") },
    ],
    reason: t("**Molecules attract each other** when very close.", "分子靠得很近时，**分子间存在引力**。"),
  },
  {
    q: t("Solids and liquids are very hard to squash. Why?", "固体和液体很难被压缩。为什么？"),
    a: t("Molecules repel each other when pushed close", "分子靠得很近时存在斥力"),
    wrong: [
      {
        text: t("There are no gaps between their molecules", "分子之间没有间隙"),
        why: t("There are gaps; repulsion keeps them from closing.", "有间隙，是斥力阻止它们靠近。"),
      },
      {
        text: t("Molecules attract each other", "分子间存在引力"),
        why: t("Attraction would help squash them.", "引力会使它们更容易被压缩。"),
      },
    ],
    reason: t("**Molecules repel each other when pushed close.**", "**分子靠得很近时存在斥力。**"),
  },
  {
    q: t("Why is a gas easy to compress?", "为什么气体容易被压缩？"),
    a: t("Its molecules are far apart, with weak forces between them", "分子间距离大，作用力很小"),
    wrong: [
      { text: t("Its molecules are smaller", "它的分子更小"), why: t("What matters is the spacing.", "关键在于分子间的距离。") },
      { text: t("Its molecules do not move", "它的分子不运动"), why: t("Gas molecules move fastest of all.", "气体分子运动得最剧烈。") },
    ],
    reason: t("**Its molecules are far apart, with weak forces between them.**", "**分子间距离大，作用力很小。**"),
  },
  {
    q: t("A broken mirror cannot be pressed back into one piece. Why?", "打碎的镜子，再压在一起也不能复原。为什么？"),
    a: t("Most molecules across the break are too far apart to attract", "断口处大多数分子距离太大，引力几乎为零"),
    wrong: [
      {
        text: t("Glass molecules repel each other", "玻璃分子之间只有斥力"),
        why: t("Glass holds together, so its molecules attract.", "玻璃能连成一体，说明分子间有引力。"),
      },
      { text: t("Glass molecules stop moving", "玻璃分子停止了运动"), why: t("Molecules never stop moving.", "分子永不停息地运动。") },
    ],
    reason: t(
      "Molecular forces act only at very short range: **most molecules across the break are too far apart to attract**.",
      "分子力只在很近时起作用：**断口处大多数分子距离太大，引力几乎为零**。",
    ),
  },
  {
    q: t("Water droplets on a lotus leaf are nearly round. Why?", "荷叶上的水珠几乎是圆的。为什么？"),
    a: t("Water molecules attract each other", "水分子间存在引力"),
    wrong: [
      {
        text: t("Water molecules repel each other", "水分子间存在斥力"),
        why: t("Repulsion would spread the drop out.", "斥力会使水珠散开。"),
      },
      { text: t("Gravity pulls them round", "重力使它们变圆"), why: t("Gravity flattens drops.", "重力会使水珠变扁。") },
    ],
    reason: t("Attraction pulls the drop together: **water molecules attract each other**.", "引力使水珠收拢：**水分子间存在引力**。"),
  },
  {
    q: t(
      "A glass plate hanging from a spring balance touches water. Lifting it, the reading rises. Why?",
      "用弹簧测力计吊着的玻璃板接触水面，向上提时示数变大。为什么？",
    ),
    a: t("Glass and water molecules attract each other", "玻璃分子和水分子间存在引力"),
    wrong: [
      { text: t("The plate got heavier", "玻璃板变重了"), why: t("Its weight is unchanged.", "它的重力没有变。") },
      { text: t("Buoyancy pulls it down", "浮力把它向下拉"), why: t("Buoyancy pushes up, not down.", "浮力向上，不是向下。") },
    ],
    reason: t(
      "**Glass and water molecules attract each other**, so extra force is needed.",
      "**玻璃分子和水分子间存在引力**，所以需要更大的拉力。",
    ),
  },
  {
    q: t("Why do solids keep their shape and volume?", "固体为什么有一定的形状和体积？"),
    a: t("Their molecules are close, with strong forces between them", "分子间距离小，作用力很大"),
    wrong: [
      {
        text: t("Their molecules do not move", "它们的分子不运动"),
        why: t("Molecules in solids vibrate in place.", "固体分子在平衡位置附近振动。"),
      },
      {
        text: t("Their molecules are larger", "它们的分子更大"),
        why: t("It is spacing and force, not size.", "关键是距离和作用力，不是大小。"),
      },
    ],
    reason: t("**Their molecules are close, with strong forces between them.**", "**分子间距离小，作用力很大。**"),
  },
  {
    q: t("Why does a liquid have a fixed volume but no fixed shape?", "液体为什么有一定的体积，却没有一定的形状？"),
    a: t("Its molecules are close but can move about", "分子间距离较小，但分子可以移动"),
    wrong: [
      {
        text: t("Its molecules are far apart", "分子间距离很大"),
        why: t("Then it would fill any container, like a gas.", "那样它会像气体一样充满容器。"),
      },
      {
        text: t("Its molecules are fixed in place", "分子位置固定"),
        why: t("Then it would keep its shape, like a solid.", "那样它会像固体一样保持形状。"),
      },
    ],
    reason: t("**Its molecules are close but can move about.**", "**分子间距离较小，但分子可以移动。**"),
  },
  {
    q: t("Do molecules attract and repel each other at the same time?", "分子间的引力和斥力是同时存在的吗？"),
    a: t("Yes, both always act together", "是的，引力和斥力同时存在"),
    wrong: [
      {
        text: t("No, only attraction acts", "不是，只有引力"),
        why: t("Squashed solids push back, so repulsion acts too.", "固体被压缩时会反抗，说明也有斥力。"),
      },
      {
        text: t("No, they take turns", "不是，它们轮流出现"),
        why: t("Both act at once; which wins depends on the distance.", "二者同时存在，哪个表现出来取决于距离。"),
      },
    ],
    reason: t(
      "**Yes, both always act together**; closer, repulsion wins; a little further, attraction.",
      "**是的，引力和斥力同时存在**：靠得更近时斥力起主要作用，稍远时引力起主要作用。",
    ),
  },
  {
    q: t("Two drops of mercury touching join into one. Why?", "两滴水银靠在一起会合成一滴。为什么？"),
    a: t("Molecules attract each other", "分子间存在引力"),
    wrong: [
      { text: t("Mercury is heavy", "水银很重"), why: t("Weight does not pull drops sideways together.", "重力不会使水滴横向合在一起。") },
      { text: t("Molecules repel each other", "分子间存在斥力"), why: t("Repulsion would keep them apart.", "斥力会使它们分开。") },
    ],
    reason: t("**Molecules attract each other.**", "**分子间存在引力。**"),
  },
];

const molecularForces: KnowledgePointDef = {
  id: "forces-between-molecules",
  title: t("Forces between molecules", "分子间的作用力"),
  explanation: t(
    `Molecules both **attract** and **repel** each other, always at once. Pressed very close, repulsion wins: solids and liquids are hard to squash. A little further apart, attraction wins: two clean lead blocks pressed together hold up a weight. Further still, both are nearly zero: a broken mirror will not rejoin.

So in **solids** the molecules are close with strong forces, keeping shape and volume; in **liquids** close but free to move, keeping volume only; in **gases** far apart with weak forces, keeping neither.

> **Watch out.** Molecular forces act only at very short range.`,
    `分子间同时存在**引力**和**斥力**。分子靠得很近时斥力起主要作用：固体和液体很难被压缩。稍远一些时引力起主要作用：两个干净的铅块紧压后能吊起重物。距离再大时，作用力几乎为零：打碎的镜子不能复原。

所以**固体**分子间距离小、作用力大，有一定的形状和体积；**液体**分子间距离较小但能移动，有一定的体积但没有一定的形状；**气体**分子间距离大、作用力很小，既没有一定的形状，也没有一定的体积。

> **注意。** 分子间的作用力只在很近的距离内起作用。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      forceBank,
      t(
        "Molecules attract and repel at once; close, repulsion wins; a little apart, attraction.",
        "分子间引力斥力并存：很近时斥力为主，稍远时引力为主。",
      ),
    ),
};

/** molecularMotionMiddle teaches diffusion, molecular motion against visible motion, and forces between molecules. */
export const molecularMotionMiddle: TopicDef = {
  id: "molecular-motion-middle",
  title: t("Molecular Thermal Motion", "分子热运动"),
  summary: t(
    "Explain diffusion, tell molecular motion from the motion of visible bodies, and use the forces between molecules.",
    "解释扩散现象，区分分子运动与宏观物体的运动，运用分子间的作用力解释现象。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-and-thermometers"],
  encompasses: [],
  intro: t(
    `Open a bottle of perfume in one corner of a room, and soon it can be smelled in the other. Nothing visible crossed the room; tiny **molecules** did, moving all the time at random.

Molecules are about $10^{-10}\\ \\mathrm{m}$ across. They never stop moving, they move faster when hotter, and they pull and push on their neighbours.

In this lesson we explain diffusion, tell molecular motion from the motion of things we can see, and use the forces between molecules.`,
    `在房间一角打开一瓶香水，不久房间另一角就能闻到香味。没有什么看得见的东西穿过房间，穿过房间的是微小的**分子**，它们一直在做无规则运动。

分子的直径约为 $10^{-10}\\ \\mathrm{m}$。它们永不停息地运动，温度越高运动越剧烈，分子之间还存在相互作用力。

这节课解释扩散现象，区分分子运动与看得见的物体的运动，并运用分子间的作用力解释现象。`,
  ),
  knowledgePoints: [diffusion, molecularOrVisible, molecularForces],
};

// Internal energy

const ieBank: readonly Situation[] = [
  {
    q: t("What is the internal energy of a body?", "物体的内能是什么？"),
    a: t("The total of the kinetic and potential energy of all its molecules", "物体内所有分子动能和分子势能的总和"),
    wrong: [
      {
        text: t("Its kinetic energy as a whole", "物体整体运动的动能"),
        why: t("That is mechanical energy, of the body as a whole.", "那是机械能，属于物体整体。"),
      },
      {
        text: t("Its temperature", "物体的温度"),
        why: t("Temperature is a measure of hotness, not an energy.", "温度表示冷热程度，不是能量。"),
      },
    ],
    reason: t("**The total of the kinetic and potential energy of all its molecules.**", "**物体内所有分子动能和分子势能的总和。**"),
  },
  {
    q: t("Does a block of ice at −20 °C have internal energy?", "−20 ℃ 的冰块有内能吗？"),
    a: t("Yes; every body has internal energy", "有，一切物体都有内能"),
    wrong: [
      {
        text: t("No; it is below freezing", "没有，它在冰点以下"),
        why: t("Its molecules still move, however cold.", "无论多冷，分子仍在运动。"),
      },
      {
        text: t("Only when it melts", "熔化时才有"),
        why: t("Molecules always move, so internal energy is always there.", "分子总在运动，所以内能总是存在。"),
      },
    ],
    reason: t("Molecules never stop moving: **yes; every body has internal energy**.", "分子永不停息地运动：**有，一切物体都有内能**。"),
  },
  {
    q: t(
      "The same cup of water is heated from 20 °C to 60 °C. How does its internal energy change?",
      "同一杯水从 20 ℃ 加热到 60 ℃。它的内能怎样变化？",
    ),
    a: t("It increases", "增大"),
    wrong: [
      { text: t("It stays the same", "不变"), why: t("Its molecules move faster.", "分子运动加快了。") },
      { text: t("It decreases", "减小"), why: t("Heating adds energy.", "加热增加了能量。") },
    ],
    reason: t("Same body, higher temperature: its internal energy **increases**.", "同一物体温度升高：内能**增大**。"),
  },
  {
    q: t("A ball is thrown higher and faster. Does its internal energy change because of that?", "把球抛得更高更快。它的内能因此改变吗？"),
    a: t("No; that changes its mechanical energy", "不变，改变的是它的机械能"),
    wrong: [
      {
        text: t("Yes, it increases", "会，内能增大"),
        why: t("The motion of the body as a whole is mechanical energy.", "物体整体的运动属于机械能。"),
      },
      {
        text: t("Yes, it decreases", "会，内能减小"),
        why: t("Internal energy depends on its molecules, not on its height or speed.", "内能取决于分子，与物体的高度和速度无关。"),
      },
    ],
    reason: t(
      "Height and speed of the whole are mechanical: **no; that changes its mechanical energy**.",
      "物体整体的高度和速度属于机械能：**不变，改变的是它的机械能**。",
    ),
  },
  {
    q: t("Which has more internal energy, a kettle of water or a cup of water, both at 80 °C?", "同为 80 ℃ 的一壶水和一杯水，哪个内能大？"),
    a: t("The kettle", "一壶水"),
    wrong: [
      { text: t("The cup", "一杯水"), why: t("More water has more molecules.", "水越多分子越多。") },
      { text: t("They are equal", "相等"), why: t("Equal temperatures, but different numbers of molecules.", "温度相同，但分子数不同。") },
    ],
    reason: t("Same temperature, more molecules: **the kettle**.", "温度相同、分子多：**一壶水**。"),
  },
  {
    q: t("Ice at 0 °C melts into water at 0 °C. How does its internal energy change?", "0 ℃ 的冰熔化成 0 ℃ 的水。它的内能怎样变化？"),
    a: t("It increases", "增大"),
    wrong: [
      {
        text: t("It stays the same, as the temperature does", "不变，因为温度不变"),
        why: t("Melting takes in heat, which goes into internal energy.", "熔化要吸热，热量变成了内能。"),
      },
      { text: t("It decreases", "减小"), why: t("It takes in heat while melting.", "熔化时吸热。") },
    ],
    reason: t("It takes in heat at a fixed temperature: its internal energy **increases**.", "温度不变但吸收热量：内能**增大**。"),
  },
  {
    q: t("What is the unit of internal energy?", "内能的单位是什么？"),
    a: t("The joule", "焦耳"),
    wrong: [
      { text: t("The degree Celsius", "摄氏度"), why: t("That is the unit of temperature.", "那是温度的单位。") },
      { text: t("The watt", "瓦特"), why: t("That is the unit of power.", "那是功率的单位。") },
    ],
    reason: t("Like every energy: **the joule**.", "与所有能量一样：**焦耳**。"),
  },
  {
    q: t("A hot iron is put into cold water. Which way does heat flow?", "把烧红的铁块放入冷水中。热量怎样传递？"),
    a: t("From the iron to the water", "从铁块传给水"),
    wrong: [
      { text: t("From the water to the iron", "从水传给铁块"), why: t("Heat flows from hot to cold.", "热量从高温物体传向低温物体。") },
      {
        text: t("From the body with more internal energy", "从内能大的物体传向内能小的"),
        why: t("The direction depends on temperature, not internal energy.", "方向由温度决定，不由内能决定。"),
      },
    ],
    reason: t(
      "Heat flows from hot to cold: **from the iron to the water**, until they reach the same temperature.",
      "热量从高温物体传向低温物体：**从铁块传给水**，直到温度相同。",
    ),
  },
  {
    q: t("When does heat transfer stop between two bodies in contact?", "两个接触的物体，热传递什么时候停止？"),
    a: t("When their temperatures are equal", "温度相同时"),
    wrong: [
      {
        text: t("When their internal energies are equal", "内能相等时"),
        why: t("Temperature, not internal energy, sets the flow.", "决定热传递的是温度，不是内能。"),
      },
      {
        text: t("When they have equal heat", "热量相等时"),
        why: t("A body does not contain heat; heat is energy passed on.", "物体不含有热量，热量是传递的能量。"),
      },
    ],
    reason: t("**When their temperatures are equal.**", "**温度相同时。**"),
  },
  {
    q: t("Which statement about internal energy is right?", "关于内能，下列说法正确的是？"),
    a: t("A hot body can have less internal energy than a cold one", "温度高的物体内能不一定大"),
    wrong: [
      {
        text: t("A hotter body always has more internal energy", "温度高的物体内能一定大"),
        why: t("A spark is hot but tiny; a lake is cool but huge.", "火星温度很高但很小，湖水温度低但很多。"),
      },
      { text: t("A body at rest has no internal energy", "静止的物体没有内能"), why: t("Its molecules still move.", "它的分子仍在运动。") },
    ],
    reason: t(
      "Internal energy also depends on mass and state: **a hot body can have less internal energy than a cold one**.",
      "内能还与质量、状态有关：**温度高的物体内能不一定大**。",
    ),
  },
];

const whatIsInternalEnergy: KnowledgePointDef = {
  id: "what-internal-energy-is",
  title: t("What internal energy is", "内能"),
  explanation: t(
    `Every molecule moves, so it has kinetic energy; molecules pull on each other, so they have potential energy. The total of these for all the molecules of a body is its **internal energy**, measured in joules.

- **Every body** has internal energy, however cold.
- The same body has more when it is **hotter**, or when it melts or boils.
- More of the same substance at the same temperature has more.

Internal energy is not mechanical energy: throwing a ball higher does not change it.

> **Watch out.** Heat flows from the hotter body to the colder, not from the one with more internal energy.`,
    `分子在运动，具有动能；分子间有相互作用力，具有势能。物体内所有分子动能和分子势能的总和叫做物体的**内能**，单位是焦耳。

- **一切物体**都有内能，无论多冷；
- 同一物体温度**越高**，内能越大；熔化或沸腾时内能也增大；
- 同种物质温度相同时，质量越大内能越大。

内能不同于机械能：把球抛得更高，它的内能不变。

> **注意。** 热量从温度高的物体传向温度低的物体，而不是从内能大的传向内能小的。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      ieBank,
      t("Internal energy is the energy of all the molecules; every body has it.", "内能是所有分子能量的总和，一切物体都有内能。"),
    ),
};

const waysCats = {
  work: {
    name: t("by doing work", "做功"),
    not: t(
      "Ask whether energy is passed from a hotter body, or made by rubbing, squeezing or bending.",
      "看是从高温物体传来的能量，还是通过摩擦、压缩、弯折等做功产生的。",
    ),
  },
  heat: {
    name: t("by heat transfer", "热传递"),
    not: t(
      "Ask whether energy is passed from a hotter body, or made by rubbing, squeezing or bending.",
      "看是从高温物体传来的能量，还是通过摩擦、压缩、弯折等做功产生的。",
    ),
  },
} as const;

const waysCases: readonly Case<keyof typeof waysCats>[] = [
  {
    q: t("You rub your hands together and they get warm. How does their internal energy change?", "搓手时手变暖了。手的内能是怎样改变的？"),
    k: "work",
    reason: t("Friction: **by doing work**.", "摩擦：**做功**。"),
  },
  {
    q: t(
      "You hold a hot-water bottle and your hands get warm. How does their internal energy change?",
      "抱着热水袋，手变暖了。手的内能是怎样改变的？",
    ),
    k: "heat",
    reason: t("Energy flows from the hotter bottle: **by heat transfer**.", "能量从温度高的热水袋传来：**热传递**。"),
  },
  {
    q: t(
      "A wire bent back and forth quickly gets hot at the bend. How does its internal energy change?",
      "铁丝反复弯折，弯折处变热了。它的内能是怎样改变的？",
    ),
    k: "work",
    reason: t("Bending it: **by doing work**.", "弯折：**做功**。"),
  },
  {
    q: t("Soup on a stove gets hot. How does its internal energy change?", "炉子上的汤变热了。汤的内能是怎样改变的？"),
    k: "heat",
    reason: t("From the hotter flame and pot: **by heat transfer**.", "从温度高的火焰和锅传来：**热传递**。"),
  },
  {
    q: t(
      "Air is pumped into a tyre and the pump barrel gets hot. How does the air's internal energy change?",
      "给轮胎打气，打气筒壁变热了。筒内空气的内能是怎样改变的？",
    ),
    k: "work",
    reason: t("Compressing the air: **by doing work**.", "压缩空气：**做功**。"),
  },
  {
    q: t(
      "A drink cools when ice is put in it. How does the drink's internal energy change?",
      "饮料里放了冰块后变凉了。饮料的内能是怎样改变的？",
    ),
    k: "heat",
    reason: t("Energy flows to the colder ice: **by heat transfer**.", "能量传给温度低的冰：**热传递**。"),
  },
  {
    q: t(
      "A meteor glows as it rushes through the air. How does its internal energy change?",
      "流星穿过大气层时发光发热。它的内能是怎样改变的？",
    ),
    k: "work",
    reason: t("Friction with the air: **by doing work**.", "与空气摩擦：**做功**。"),
  },
  {
    q: t("Clothes dry warm in the sun. How does their internal energy change?", "衣服在太阳下晒得暖暖的。它的内能是怎样改变的？"),
    k: "heat",
    reason: t("Energy from the hotter Sun: **by heat transfer**.", "能量来自温度高的太阳：**热传递**。"),
  },
  {
    q: t("A saw blade gets hot cutting wood. How does its internal energy change?", "锯木头时锯条发热。锯条的内能是怎样改变的？"),
    k: "work",
    reason: t("Friction: **by doing work**.", "摩擦：**做功**。"),
  },
  {
    q: t(
      "An egg is cooled in cold water after boiling. How does its internal energy change?",
      "煮熟的鸡蛋放入冷水中变凉。鸡蛋的内能是怎样改变的？",
    ),
    k: "heat",
    reason: t("Energy flows to the colder water: **by heat transfer**.", "能量传给温度低的水：**热传递**。"),
  },
  {
    q: t(
      "Air in a bottle pushes out the cork and a mist forms. How does the air's internal energy change?",
      "瓶内空气把瓶塞冲出，瓶口出现白雾。瓶内空气的内能是怎样改变的？",
    ),
    k: "work",
    reason: t("The air does work pushing the cork, losing internal energy: **by doing work**.", "空气推动瓶塞做功，内能减小：**做功**。"),
  },
  {
    q: t("You warm your hands by a fire. How does their internal energy change?", "在火炉旁烤手，手变暖了。手的内能是怎样改变的？"),
    k: "heat",
    reason: t("Energy from the hotter fire: **by heat transfer**.", "能量来自温度高的火炉：**热传递**。"),
  },
];

const workOrHeat: KnowledgePointDef = {
  id: "work-or-heat-transfer",
  title: t("By work or by heat transfer", "做功和热传递"),
  explanation: t(
    `There are two ways to change a body's internal energy:

- **Heat transfer**: energy passes from a hotter body to a colder one, as on a stove or in sunshine. The energy passed is called **heat**, $Q$.
- **Doing work**: rubbing, squeezing, bending or hammering. Work done **on** a body raises its internal energy (rubbing hands, pumping a tyre); work done **by** a body lowers it (compressed air pushing out a cork, then cooling into mist).

The two are equivalent: either can produce the same change.

> **Watch out.** Look for a hotter body passing energy on: if there is one, it is heat transfer; if the warmth comes from rubbing, squeezing or bending, it is work.`,
    `改变物体内能有两种方式：

- **热传递**：能量从高温物体传给低温物体，如用炉子加热、晒太阳。传递的能量叫**热量** $Q$；
- **做功**：摩擦、压缩、弯折、锤打等。对物体做功，物体内能增大（搓手、给轮胎打气）；物体对外做功，内能减小（压缩空气冲出瓶塞，温度降低出现白雾）。

做功和热传递在改变内能上是等效的。

> **注意。** 看有没有温度更高的物体把能量传过来：有，就是热传递；如果是摩擦、压缩、弯折产生的热，就是做功。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      waysCats,
      waysCases,
      t(
        "Energy from a hotter body is heat transfer; rubbing, squeezing or bending is work.",
        "从高温物体传来的是热传递，摩擦、压缩、弯折是做功。",
      ),
    ),
};

const htiBank: readonly Situation[] = [
  {
    q: t('Which is right: a body "contains" heat, or a body "absorbs" heat?', '说物体"含有"热量，还是说物体"吸收"热量？'),
    a: t("A body absorbs or gives out heat; it does not contain it", "物体吸收或放出热量，不能说含有热量"),
    wrong: [
      {
        text: t("A hot body contains much heat", "温度高的物体含有的热量多"),
        why: t("Heat is energy on the move; a body contains internal energy.", "热量是传递过程中的能量；物体具有的是内能。"),
      },
      {
        text: t("Both are right", "都对"),
        why: t("Heat describes a transfer, not something stored.", "热量描述的是传递，不是储存的东西。"),
      },
    ],
    reason: t(
      "Heat is energy in transfer: **a body absorbs or gives out heat; it does not contain it**.",
      "热量是传递的能量：**物体吸收或放出热量，不能说含有热量**。",
    ),
  },
  {
    q: t("A body absorbs heat. Must its temperature rise?", "物体吸收了热量，温度一定升高吗？"),
    a: t("Not necessarily, as when ice melts", "不一定，比如冰熔化时"),
    wrong: [
      { text: t("Yes, always", "一定升高"), why: t("Melting ice takes in heat at a steady 0 °C.", "冰熔化时吸热，温度保持 0 ℃。") },
      { text: t("No, never", "一定不升高"), why: t("Usually it does rise.", "通常温度会升高。") },
    ],
    reason: t("**Not necessarily, as when ice melts**, or water boils.", "**不一定，比如冰熔化时**、水沸腾时。"),
  },
  {
    q: t("A body's temperature rises. Must it have absorbed heat?", "物体温度升高，一定是吸收了热量吗？"),
    a: t("Not necessarily; work may have been done on it", "不一定，也可能是外界对它做了功"),
    wrong: [
      {
        text: t("Yes, always", "一定是"),
        why: t("Rubbing your hands warms them with no hotter body.", "搓手使手变暖，并没有从高温物体吸热。"),
      },
      { text: t("No, never", "一定不是"), why: t("Heating is one way it can happen.", "吸热也是一种方式。") },
    ],
    reason: t(
      "Work or heat transfer can do it: **not necessarily; work may have been done on it**.",
      "做功和热传递都可以：**不一定，也可能是外界对它做了功**。",
    ),
  },
  {
    q: t("A body's temperature rises. Must its internal energy increase?", "同一物体温度升高，内能一定增大吗？"),
    a: t("Yes", "一定增大"),
    wrong: [
      {
        text: t("Not necessarily", "不一定"),
        why: t("For the same body, a higher temperature means faster molecules.", "对同一物体，温度升高，分子运动加快。"),
      },
      { text: t("No, it decreases", "不，减小"), why: t("Faster molecules have more energy.", "分子运动越快，能量越大。") },
    ],
    reason: t("Same body, faster molecules: **yes**.", "同一物体，分子运动加快：**一定增大**。"),
  },
  {
    q: t("A body's internal energy increases. Must its temperature rise?", "物体内能增大，温度一定升高吗？"),
    a: t("Not necessarily, as when it melts or boils", "不一定，比如熔化或沸腾时"),
    wrong: [
      {
        text: t("Yes, always", "一定升高"),
        why: t("Melting and boiling add internal energy at a fixed temperature.", "熔化和沸腾时内能增大，但温度不变。"),
      },
      { text: t("No, it must fall", "一定降低"), why: t("Usually the temperature does rise.", "通常温度会升高。") },
    ],
    reason: t("**Not necessarily, as when it melts or boils.**", "**不一定，比如熔化或沸腾时。**"),
  },
  {
    q: t("What is temperature a measure of, at the level of molecules?", "从分子的角度看，温度反映的是什么？"),
    a: t("How fast the molecules move", "分子运动的剧烈程度"),
    wrong: [
      {
        text: t("How many molecules there are", "分子的多少"),
        why: t("A drop and a lake can be at the same temperature.", "一滴水和一湖水可以温度相同。"),
      },
      { text: t("How much heat the body contains", "物体含有热量的多少"), why: t("A body does not contain heat.", "物体不含有热量。") },
    ],
    reason: t("**How fast the molecules move.**", "**分子运动的剧烈程度。**"),
  },
  {
    q: t('Which of these is described by "heat"?', '下列说法中，"热"指热量的是？'),
    a: t("Melting ice absorbs heat", "冰熔化要吸热"),
    wrong: [
      { text: t("Today is very hot", "今天天气很热"), why: t('That "hot" means temperature.', '这个"热"指温度。') },
      { text: t("Rubbing makes things hot", "摩擦生热"), why: t('That "heat" means internal energy.', '这个"热"指内能。') },
    ],
    reason: t("Energy taken in: **melting ice absorbs heat**.", "吸收的能量：**冰熔化要吸热**。"),
  },
  {
    q: t("Two bodies with the same internal energy touch. Can heat flow between them?", "内能相同的两个物体接触。它们之间会发生热传递吗？"),
    a: t("Yes, if their temperatures differ", "温度不同就会发生"),
    wrong: [
      {
        text: t("No, never", "一定不会"),
        why: t("Heat flow depends on temperature difference, not internal energy.", "热传递取决于温度差，不取决于内能。"),
      },
      {
        text: t("Only if one is larger", "只有一个更大时才会"),
        why: t("Size does not decide it; temperature does.", "决定的是温度，不是大小。"),
      },
    ],
    reason: t("**Yes, if their temperatures differ.**", "**温度不同就会发生。**"),
  },
  {
    q: t("In what unit is heat measured?", "热量的单位是什么？"),
    a: t("The joule", "焦耳"),
    wrong: [
      { text: t("The degree Celsius", "摄氏度"), why: t("That is temperature.", "那是温度的单位。") },
      { text: t("The kilogram", "千克"), why: t("That is mass.", "那是质量的单位。") },
    ],
    reason: t("Heat is energy: **the joule**.", "热量是能量：**焦耳**。"),
  },
  {
    q: t(
      "Water boils at 100 °C while the stove keeps heating it. What happens to its temperature and internal energy?",
      "水在 100 ℃ 沸腾，炉子继续加热。它的温度和内能怎样变化？",
    ),
    a: t("Temperature stays the same; internal energy increases", "温度不变，内能增大"),
    wrong: [
      { text: t("Both stay the same", "都不变"), why: t("It takes in heat, which raises its internal energy.", "它在吸热，内能增大。") },
      { text: t("Both increase", "都增大"), why: t("A boiling liquid stays at its boiling point.", "沸腾时液体温度保持在沸点。") },
    ],
    reason: t("**Temperature stays the same; internal energy increases.**", "**温度不变，内能增大。**"),
  },
];

const heatTempIe: KnowledgePointDef = {
  id: "heat-temperature-and-internal-energy",
  title: t("Heat, temperature and internal energy", "温度、热量和内能"),
  explanation: t(
    `Three ideas that are easy to mix up:

- **Temperature** says how hot a body is: how fast its molecules move.
- **Internal energy** is the energy a body **has**, of all its molecules.
- **Heat** is the energy **passed** from hot to cold. A body absorbs or gives out heat; it does not "contain" heat.

For the same body, a temperature rise always means more internal energy. But absorbing heat need not raise the temperature (melting, boiling), and a temperature rise need not come from heat (work can do it).

> **Watch out.** Say "absorbs heat" or "gives out heat", never "contains heat".`,
    `三个容易混淆的概念：

- **温度**表示物体的冷热程度，反映分子运动的剧烈程度；
- **内能**是物体**具有**的能量，是所有分子能量的总和；
- **热量**是热传递过程中**传递**的能量。物体吸收或放出热量，不能说物体"含有"热量。

对同一物体，温度升高内能一定增大。但吸收热量温度不一定升高（熔化、沸腾），温度升高也不一定是吸收了热量（也可能是做功）。

> **注意。** 只能说"吸收热量"或"放出热量"，不能说"含有热量"。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      htiBank,
      t("Temperature is a state, internal energy is possessed, heat is transferred.", "温度是状态，内能是具有的，热量是传递的。"),
    ),
};

/** internalEnergyMiddle teaches internal energy, the two ways to change it, and heat against temperature. */
export const internalEnergyMiddle: TopicDef = {
  id: "internal-energy-middle",
  title: t("Internal Energy", "内能"),
  summary: t(
    "Say what internal energy is, tell changes by work from those by heat transfer, and keep heat, temperature and internal energy apart.",
    "说出内能的含义，区分做功和热传递改变内能，辨析温度、热量和内能。",
  ),
  strand: "thermal",
  prerequisites: ["molecular-motion-middle"],
  encompasses: [{ topic: "molecular-motion-middle", weight: 0.2 }],
  intro: t(
    `On a cold day you can warm your hands in two ways: hold them near a fire, or rub them together. Both make the molecules in your skin move faster, raising their **internal energy**.

Every body, however cold, has internal energy: the energy of all its moving, jostling molecules. Heat transfer and doing work are the two ways to change it.

In this lesson we meet internal energy, tell the two ways apart, and untangle heat, temperature and internal energy.`,
    `冷天里暖手有两种办法：在火边烤，或者双手互相搓。两种办法都使皮肤里的分子运动加快，**内能**增大。

一切物体，无论多冷，都有内能：所有在运动、相互作用的分子的能量。热传递和做功是改变内能的两种方式。

这节课认识内能，区分两种改变方式，并辨析温度、热量和内能。`,
  ),
  knowledgePoints: [whatIsInternalEnergy, workOrHeat, heatTempIe],
};

// Specific heat capacity

const shCases = [
  { en: "water", zh: "水", c: 4200, m: "2", g: false, t1: 20, t2: 70, ask: "Q" },
  { en: "aluminium", zh: "铝", c: 880, m: "500", g: true, t1: 20, t2: 120, ask: "Q" },
  { en: "water", zh: "水", c: 4200, m: "0.5", g: false, t1: 25, t2: 85, ask: "dt" },
  { en: "iron", zh: "铁", c: 460, m: "3", g: false, t1: 30, t2: 230, ask: "Q" },
  { en: "copper", zh: "铜", c: 390, m: "200", g: true, t1: 15, t2: 115, ask: "Q" },
  { en: "kerosene", zh: "煤油", c: 2100, m: "4", g: false, t1: 10, t2: 40, ask: "dt" },
  { en: "water", zh: "水", c: 4200, m: "5", g: false, t1: 20, t2: 100, ask: "Q" },
  { en: "sand", zh: "砂石", c: 920, m: "10", g: false, t1: 18, t2: 43, ask: "dt" },
  { en: "water", zh: "水", c: 4200, m: "800", g: true, t1: 10, t2: 35, ask: "Q" },
  { en: "iron", zh: "铁", c: 460, m: "2", g: false, t1: 25, t2: 75, ask: "dt" },
  { en: "alcohol", zh: "酒精", c: 2400, m: "1.5", g: false, t1: 20, t2: 50, ask: "Q" },
  { en: "water", zh: "水", c: 4200, m: "50", g: false, t1: 15, t2: 55, ask: "dt" },
] as const;

const heatFromC: KnowledgePointDef = {
  id: "heat-from-specific-heat",
  title: t("Heat from specific heat capacity", "用比热容计算热量"),
  explanation: t(
    `The **specific heat capacity** $c$ of a substance is the heat that warms $1\\ \\mathrm{kg}$ of it by $1\\ ^{\\circ}\\mathrm{C}$. Water's is $4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$, among the largest of common substances. So the heat absorbed or given out is
$$Q = c m \\Delta t,$$
with $\\Delta t$ the **change** in temperature. Warming $2\\ \\mathrm{kg}$ of water from $20\\ ^{\\circ}\\mathrm{C}$ to $70\\ ^{\\circ}\\mathrm{C}$ takes $4.2 \\times 10^{3} \\times 2 \\times 50 = 4.2 \\times 10^{5}\\ \\mathrm{J}$.

> **Watch out.** Use the mass in kilograms and the temperature change, not the final temperature. "Rises **by**" gives $\\Delta t$; "rises **to**" gives the final temperature.`,
    `一定质量的某种物质，温度升高时吸收的热量与它的质量和升高的温度乘积之比，叫做这种物质的**比热容** $c$，在数值上等于 $1\\ \\mathrm{kg}$ 该物质温度升高 $1\\ ^{\\circ}\\mathrm{C}$ 吸收的热量。水的比热容是 $4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$，在常见物质中很大。吸收或放出的热量为
$$Q = c m \\Delta t，$$
$\\Delta t$ 是温度的**变化量**。把 $2\\ \\mathrm{kg}$ 水从 $20\\ ^{\\circ}\\mathrm{C}$ 加热到 $70\\ ^{\\circ}\\mathrm{C}$，吸热 $4.2 \\times 10^{3} \\times 2 \\times 50 = 4.2 \\times 10^{5}\\ \\mathrm{J}$。

> **注意。** 质量要用千克，用温度的变化量，而不是末温。"升高了"给的是 $\\Delta t$，"升高到"给的是末温。`,
  ),
  generate(rng) {
    const c = rng.cycle(shCases);
    const mKg = c.g ? n(c.m).div(n(1000)) : n(c.m);
    const mText = c.g ? `${c.m}\\ \\mathrm{g}` : `${c.m}\\ \\mathrm{kg}`;
    const dt = c.t2 - c.t1;
    const Qh = n(c.c).mul(mKg).mul(n(dt));
    const cText = qty(n(c.c), "J/(kg·°C)");
    if (c.ask === "Q")
      return quantityProblem({
        prompt: t(
          `$${mText}$ of ${c.en}, of specific heat capacity $${cText}$, is heated from $${c.t1}\\ {}^{\\circ}\\mathrm{C}$ to $${c.t2}\\ {}^{\\circ}\\mathrm{C}$. How much heat does it absorb?`,
          `质量为 $${mText}$ 的${c.zh}，比热容为 $${cText}$，从 $${c.t1}\\ {}^{\\circ}\\mathrm{C}$ 加热到 $${c.t2}\\ {}^{\\circ}\\mathrm{C}$。它吸收了多少热量？`,
        ),
        answer: Qh,
        unit: "J",
        mistakes: [
          {
            value: n(c.c).mul(mKg).mul(n(c.t2)),
            why: t("Use the temperature change, not the final temperature.", "要用温度的变化量，而不是末温。"),
          },
          ...(c.g ? [{ value: n(c.c).mul(n(c.m)).mul(n(dt)), why: t("Turn grams into kilograms first.", "先把克化成千克。") }] : []),
        ],
        solution: withCheck(
          t(
            `$\\Delta t = ${c.t2} - ${c.t1} = ${dt}\\ {}^{\\circ}\\mathrm{C}$, $m = ${show(mKg)}\\ \\mathrm{kg}$; $Q = c m \\Delta t = ${c.c} \\times ${show(mKg)} \\times ${dt} = ${qty(Qh, "J")}$.`,
            `$\\Delta t = ${c.t2} - ${c.t1} = ${dt}\\ {}^{\\circ}\\mathrm{C}$，$m = ${show(mKg)}\\ \\mathrm{kg}$；$Q = c m \\Delta t = ${c.c} \\times ${show(mKg)} \\times ${dt} = ${qty(Qh, "J")}$。`,
          ),
          t(
            `$\\dfrac{Q}{c m} = \\dfrac{${show(Qh)}}{${c.c} \\times ${show(mKg)}} = ${dt}\\ {}^{\\circ}\\mathrm{C}$, the rise. ✓`,
            `$\\dfrac{Q}{c m} = \\dfrac{${show(Qh)}}{${c.c} \\times ${show(mKg)}} = ${dt}\\ {}^{\\circ}\\mathrm{C}$，正是升高的温度。✓`,
          ),
        ),
      });
    return quantityProblem({
      prompt: t(
        `$${mText}$ of ${c.en}, of specific heat capacity $${cText}$, starts at $${c.t1}\\ {}^{\\circ}\\mathrm{C}$ and absorbs $${qty(Qh, "J")}$ of heat. By how much does its temperature rise?`,
        `质量为 $${mText}$、初温为 $${c.t1}\\ {}^{\\circ}\\mathrm{C}$ 的${c.zh}，比热容为 $${cText}$，吸收了 $${qty(Qh, "J")}$ 的热量。它的温度升高了多少？`,
      ),
      answer: n(dt),
      unit: "°C",
      mistakes: [
        { value: n(c.t2), why: t("The question asks for the rise, not the final temperature.", "问的是升高了多少，不是升高到多少。") },
      ],
      solution: withCheck(
        t(
          `$\\Delta t = \\dfrac{Q}{c m} = \\dfrac{${show(Qh)}}{${c.c} \\times ${show(mKg)}} = ${dt}\\ {}^{\\circ}\\mathrm{C}$; it rises to $${c.t2}\\ {}^{\\circ}\\mathrm{C}$.`,
          `$\\Delta t = \\dfrac{Q}{c m} = \\dfrac{${show(Qh)}}{${c.c} \\times ${show(mKg)}} = ${dt}\\ {}^{\\circ}\\mathrm{C}$，末温为 $${c.t2}\\ {}^{\\circ}\\mathrm{C}$。`,
        ),
        t(
          `$${c.c} \\times ${show(mKg)} \\times ${dt} = ${show(Qh)}\\ \\mathrm{J}$. ✓`,
          `$${c.c} \\times ${show(mKg)} \\times ${dt} = ${show(Qh)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    });
  },
};

const curveCases = [
  { m: 100, a: 40, b: 20, mode: "c" },
  { m: 200, a: 15, b: 45, mode: "fast" },
  { m: 150, a: 50, b: 25, mode: "water" },
  { m: 300, a: 20, b: 50, mode: "c" },
  { m: 250, a: 60, b: 30, mode: "fast" },
  { m: 120, a: 15, b: 45, mode: "water" },
  { m: 400, a: 35, b: 55, mode: "c" },
  { m: 500, a: 60, b: 30, mode: "fast" },
  { m: 80, a: 20, b: 40, mode: "water" },
  { m: 350, a: 50, b: 30, mode: "c" },
  { m: 180, a: 25, b: 50, mode: "fast" },
  { m: 220, a: 55, b: 35, mode: "water" },
] as const;

const heatingCurves: KnowledgePointDef = {
  id: "comparing-heating-curves",
  title: t("Comparing heating curves", "比较加热图像"),
  explanation: t(
    `Heat equal masses of two liquids with identical heaters, so that in equal times they absorb **equal heat**, and plot temperature against time.

From $Q = c m \\Delta t$, with $Q$ and $m$ equal, the liquid whose temperature rises **less** has the **larger** specific heat capacity. On the graph its line is **less steep**.

So water, with its large $c$, warms more slowly than oil, and is better for carrying heat away as a coolant.

> **Watch out.** The steeper line heats faster and has the smaller specific heat capacity.`,
    `用相同的加热器给质量相等的两种液体加热，相同时间内它们**吸收的热量相同**，画出温度随时间变化的图像。

由 $Q = c m \\Delta t$，$Q$ 和 $m$ 相同时，温度升高得**少**的液体比热容**大**，在图像上它的线**较平缓**。

所以比热容大的水比油升温慢，更适合用作冷却剂。

> **注意。** 线越陡，升温越快，比热容越小。`,
  ),
  generate(rng) {
    const c = rng.cycle(curveCases);
    const slower = c.a < c.b ? "A" : "B";
    const faster = slower === "A" ? "B" : "A";
    const answer = c.mode === "fast" ? faster : slower;
    const svg = graph({ xMax: 10, xStep: 1, yMin: 0, yMax: 80, yStep: 10, xName: "t/min", yName: "θ/°C", xLabelEvery: 2, yLabelEvery: 2 }, [
      {
        kind: "line",
        points: [
          [0, 20],
          [8, 20 + c.a],
        ],
        accent: true,
      },
      { kind: "label", at: [8, 20 + c.a], text: "A", dir: "e" },
      {
        kind: "line",
        points: [
          [0, 20],
          [8, 20 + c.b],
        ],
      },
      { kind: "label", at: [8, 20 + c.b], text: "B", dir: "e" },
    ]);
    const ask = {
      c: t(`Which liquid has the larger specific heat capacity?`, "哪种液体的比热容大？"),
      fast: t(`Which liquid warms up faster?`, "哪种液体升温快？"),
      water: t(`One liquid is water and the other is cooking oil. Which is water?`, "其中一种是水，另一种是食用油。哪种是水？"),
    }[c.mode];
    const opts = { A: t("Liquid A", "液体 A"), B: t("Liquid B", "液体 B"), same: t("They are the same", "一样") };
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `Liquids A and B, ${c.m} g of each, start at 20 °C and are heated by identical heaters. The graph shows their temperatures. ${ask.en}`,
          `质量都是 ${c.m} g 的液体 A 和 B，初温都是 20 ℃，用相同的加热器加热，图像是它们的温度随时间的变化。${ask["zh-CN"]}`,
        ),
        correct: opts[answer],
        wrong: [
          {
            text: opts[answer === "A" ? "B" : "A"],
            why: t(
              "In equal times they absorb equal heat; the one that warms less has the larger c.",
              "相同时间吸热相同；升温少的比热容大。",
            ),
          },
          { text: opts.same, why: t("Their temperatures rise by different amounts in the same time.", "相同时间内它们升高的温度不同。") },
        ],
        order: [opts.A, opts.B, opts.same],
        solution: withCheck(
          t(
            `In 8 min both absorb the same heat; A rises ${c.a} °C and B ${c.b} °C. With $Q$ and $m$ equal, the smaller rise, liquid ${slower}, has the larger $c$${c.mode === "water" ? ", so it is water" : ""}; liquid ${faster} warms faster. So the answer is **liquid ${answer}**.`,
            `8 min 内两者吸热相同，A 升高 ${c.a} ℃，B 升高 ${c.b} ℃。$Q$、$m$ 相同时，升温少的液体 ${slower} 比热容大${c.mode === "water" ? "，所以它是水" : ""}；液体 ${faster} 升温快。所以答案是**液体 ${answer}**。`,
          ),
          t(
            `$c = \\dfrac{Q}{m \\Delta t}$: the smaller $\\Delta t$, the larger $c$. ✓`,
            `$c = \\dfrac{Q}{m \\Delta t}$：$\\Delta t$ 越小，$c$ 越大。✓`,
          ),
        ),
      }),
      figure: fig(
        svg,
        `Temperature against time for liquids A and B, both from 20 °C: after 8 min A has risen ${c.a} °C and B ${c.b} °C.`,
        `液体 A 和 B 的温度随时间变化图像，初温都是 20 ℃：8 min 后 A 升高了 ${c.a} ℃，B 升高了 ${c.b} ℃。`,
      ),
    };
  },
};

const usesBank: readonly Situation[] = [
  {
    q: t("Why is water used to cool car engines?", "汽车发动机为什么用水来冷却？"),
    a: t("Its large specific heat capacity lets it absorb much heat for a small rise", "水的比热容大，升高相同温度能吸收更多热量"),
    wrong: [
      {
        text: t("Water boils easily", "水容易沸腾"),
        why: t("Boiling is not the point; absorbing heat is.", "关键是能吸收热量，不是沸腾。"),
      },
      {
        text: t("Water is a good conductor of heat", "水的导热性好"),
        why: t("The reason is its large specific heat capacity.", "原因是比热容大。"),
      },
    ],
    reason: t(
      "**Its large specific heat capacity lets it absorb much heat for a small rise.**",
      "**水的比热容大，升高相同温度能吸收更多热量。**",
    ),
  },
  {
    q: t("Why do coastal places have milder temperatures than inland deserts?", "为什么沿海地区昼夜温差比内陆沙漠小？"),
    a: t("Water's large specific heat capacity changes its temperature little", "水的比热容大，温度变化小"),
    wrong: [
      {
        text: t("The sea is always cold", "海水总是冷的"),
        why: t("The sea warms and cools, only slowly.", "海水也会冷热变化，只是很慢。"),
      },
      {
        text: t("Sand has a large specific heat capacity", "砂石的比热容大"),
        why: t("Sand's is small, so it heats and cools fast.", "砂石的比热容小，所以冷热变化快。"),
      },
    ],
    reason: t("**Water's large specific heat capacity changes its temperature little.**", "**水的比热容大，温度变化小。**"),
  },
  {
    q: t("Why do hot-water bottles and radiators use water?", "暖水袋和暖气为什么用水作为介质？"),
    a: t("Water gives out much heat as it cools a little", "水的比热容大，降低相同温度放出的热量多"),
    wrong: [
      {
        text: t("Water is easy to heat quickly", "水容易很快变热"),
        why: t("Water heats slowly; it holds much heat.", "水升温慢，但能储存很多热量。"),
      },
      {
        text: t("Water does not conduct heat", "水不导热"),
        why: t("It must pass its heat on to warm you.", "它必须把热量传出来才能取暖。"),
      },
    ],
    reason: t("**Water gives out much heat as it cools a little.**", "**水的比热容大，降低相同温度放出的热量多。**"),
  },
  {
    q: t("At the beach on a sunny day, why is the sand hot but the sea cool?", "晴天的海边，为什么沙子烫脚而海水凉？"),
    a: t("Sand has a smaller specific heat capacity than water", "沙子的比热容比水小"),
    wrong: [
      {
        text: t("Sand absorbs more heat", "沙子吸收的热量多"),
        why: t("Both absorb sunlight; sand's temperature rises more for the same heat.", "都吸收阳光，同样的热量使沙子升温更多。"),
      },
      {
        text: t("The sea reflects all sunlight", "海水把阳光全部反射了"),
        why: t("The sea absorbs plenty of sunlight.", "海水也吸收大量阳光。"),
      },
    ],
    reason: t("**Sand has a smaller specific heat capacity than water**, so it warms more.", "**沙子的比热容比水小**，所以升温更多。"),
  },
  {
    q: t("Rice farmers flood seedling fields on cold nights. Why?", "春季育秧时，农民傍晚往秧田里灌水。为什么？"),
    a: t("Water cools slowly, protecting the seedlings from frost", "水的比热容大，放热时降温慢，能防冻"),
    wrong: [
      { text: t("Seedlings need water only at night", "秧苗只在夜里需要水"), why: t("The point is keeping them warm.", "目的是保温。") },
      {
        text: t("Water warms the air by evaporating", "水蒸发使空气变暖"),
        why: t("Evaporation cools; the point is water's large c.", "蒸发吸热致冷；关键是水的比热容大。"),
      },
    ],
    reason: t("**Water cools slowly, protecting the seedlings from frost.**", "**水的比热容大，放热时降温慢，能防冻。**"),
  },
  {
    q: t(
      "Half a bucket of water is poured away. What happens to the specific heat capacity of what is left?",
      "一桶水倒掉一半，剩下的水的比热容怎样变化？",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      { text: t("It halves", "变为一半"), why: t("It belongs to the substance, not the amount.", "比热容是物质的特性，与质量无关。") },
      { text: t("It doubles", "变为 2 倍"), why: t("The substance is unchanged.", "物质没有变。") },
    ],
    reason: t("A property of the substance: **it stays the same**.", "物质的特性：**不变**。"),
  },
  {
    q: t("Water freezes into ice. What happens to the specific heat capacity?", "水结成冰，比热容怎样变化？"),
    a: t("It changes, as the state changes", "改变，因为状态变了"),
    wrong: [
      {
        text: t("It stays the same, as it is the same substance", "不变，因为是同种物质"),
        why: t("Ice's is about half of water's.", "冰的比热容约为水的一半。"),
      },
      { text: t("It becomes zero", "变为零"), why: t("Ice still takes heat to warm.", "冰升温仍要吸热。") },
    ],
    reason: t(
      "Specific heat capacity depends on the state: **it changes, as the state changes**.",
      "比热容与物态有关：**改变，因为状态变了**。",
    ),
  },
  {
    q: t(
      "What is the meaning of water's specific heat capacity, 4.2×10³ J/(kg·°C)?",
      "水的比热容是 4.2×10³ J/(kg·℃)，它的物理意义是什么？",
    ),
    a: t("1 kg of water absorbs 4.2×10³ J when warmed by 1 °C", "1 kg 水温度升高 1 ℃ 吸收的热量是 4.2×10³ J"),
    wrong: [
      {
        text: t("1 kg of water contains 4.2×10³ J of heat", "1 kg 水含有 4.2×10³ J 的热量"),
        why: t("A body does not contain heat.", "物体不含有热量。"),
      },
      {
        text: t("Water boils after absorbing 4.2×10³ J", "水吸收 4.2×10³ J 后沸腾"),
        why: t("It is per kilogram per degree.", "它是每千克每升高 1 ℃ 的热量。"),
      },
    ],
    reason: t("**1 kg of water absorbs 4.2×10³ J when warmed by 1 °C.**", "**1 kg 水温度升高 1 ℃ 吸收的热量是 4.2×10³ J。**"),
  },
  {
    q: t(
      "Equal masses of copper and aluminium absorb equal heat. Copper's c is smaller. Which warms more?",
      "质量相等的铜和铝吸收相同的热量，铜的比热容小。哪个升温多？",
    ),
    a: t("Copper", "铜"),
    wrong: [
      { text: t("Aluminium", "铝"), why: t("A larger c means a smaller rise for the same heat.", "比热容大，吸收相同热量升温少。") },
      { text: t("They warm equally", "升温相同"), why: t("Different c, different rises.", "比热容不同，升温不同。") },
    ],
    reason: t("$\\Delta t = \\frac{Q}{c m}$, smaller $c$: **copper**.", "$\\Delta t = \\frac{Q}{c m}$，比热容小：**铜**。"),
  },
  {
    q: t("In the experiment comparing water and sand, why use identical heaters?", "比较水和沙子吸热能力的实验中，为什么用相同的加热器？"),
    a: t("So that equal heating times mean equal heat absorbed", "使加热时间相同时吸收的热量相同"),
    wrong: [
      {
        text: t("So both reach the same temperature", "使它们达到相同的温度"),
        why: t("Their temperatures are what we compare.", "温度正是要比较的量。"),
      },
      { text: t("So both have the same mass", "使它们质量相同"), why: t("Mass is controlled by weighing.", "质量是用天平控制的。") },
    ],
    reason: t(
      "Time stands for heat: **so that equal heating times mean equal heat absorbed**.",
      "用加热时间表示吸热多少：**使加热时间相同时吸收的热量相同**。",
    ),
  },
];

const usesOfC: KnowledgePointDef = {
  id: "uses-of-specific-heat",
  title: t("Water's large specific heat capacity", "水的比热容大的应用"),
  explanation: t(
    `Specific heat capacity is a **property of the substance**, the same however much there is, but different in another state (ice's is about half of water's).

Water's is large, so for a given heat its temperature changes **little**, and for a given change it takes in or gives out **much** heat. So:

- water cools engines and carries heat in radiators;
- coastal places and lakesides have milder days and nights than deserts;
- flooding seedling fields on cold nights keeps them from frost.

> **Watch out.** Large $c$ means slow to warm and slow to cool, not hard to heat at all.`,
    `比热容是**物质的一种特性**，与质量无关，但与物态有关（冰的比热容约为水的一半）。

水的比热容大：吸收或放出相同热量时，温度变化**小**；升高或降低相同温度时，吸收或放出的热量**多**。所以：

- 用水冷却发动机、用水做暖气的介质；
- 沿海、湖边地区昼夜温差比沙漠小；
- 傍晚往秧田里灌水可以防冻。

> **注意。** 比热容大是升温慢、降温也慢，并不是不能加热。`,
  ),
  generate: (rng) => fromBank(rng, usesBank, t("Large c: much heat for a small temperature change.", "比热容大：温度变化小，吸放热多。")),
};

/** specificHeatMiddle teaches Q = cmΔt, heating curves and the uses of water's large specific heat capacity. */
export const specificHeatMiddle: TopicDef = {
  id: "specific-heat-middle",
  title: t("Specific Heat Capacity", "比热容"),
  summary: t(
    "Use Q = cmΔt, compare substances from heating curves, and explain the uses of water's large specific heat capacity.",
    "运用 Q = cmΔt 计算，由加热图像比较物质的吸热能力，解释水的比热容大的应用。",
  ),
  strand: "thermal",
  prerequisites: ["internal-energy-middle"],
  encompasses: [],
  intro: t(
    `On a sunny beach, the sand burns your feet while the sea stays cool, though both have had the same sunshine. Water and sand differ in how much heat it takes to warm them: their **specific heat capacity**.

Water's is unusually large, which is why it cools engines, warms radiators and keeps coastal towns mild.

In this lesson we compute heat with $Q = c m \\Delta t$, compare substances from their heating curves, and explain the uses of water.`,
    `晴天的海滩上，沙子烫脚，海水却凉凉的，虽然它们晒的是同样的太阳。水和沙子升温所需的热量不同，这就是**比热容**的区别。

水的比热容特别大，所以能用来冷却发动机、做暖气的介质，也使沿海城市气候温和。

这节课用 $Q = c m \\Delta t$ 计算热量，由加热图像比较物质，并解释水的应用。`,
  ),
  knowledgePoints: [heatFromC, heatingCurves, usesOfC],
};

// Heat engines

const strokeNames: Record<Stroke, Text> = {
  intake: t("the intake stroke", "吸气冲程"),
  compression: t("the compression stroke", "压缩冲程"),
  power: t("the power stroke", "做功冲程"),
  exhaust: t("the exhaust stroke", "排气冲程"),
};

const strokeWhy: Record<Stroke, Text> = {
  intake: t(
    "the intake valve is open, the exhaust valve closed, and the piston moves down, drawing in fuel and air",
    "进气门打开、排气门关闭，活塞向下运动，吸入燃料和空气的混合物",
  ),
  compression: t("both valves are closed and the piston moves up, squeezing the mixture", "两个气门都关闭，活塞向上运动，压缩混合物"),
  power: t(
    "both valves are closed, the spark plug fires, and the hot gas drives the piston down",
    "两个气门都关闭，火花塞点火，高温燃气推动活塞向下运动",
  ),
  exhaust: t(
    "the exhaust valve is open, the intake valve closed, and the piston moves up, pushing out the burnt gas",
    "排气门打开、进气门关闭，活塞向上运动，排出废气",
  ),
};

const engines = [
  t("a car's petrol engine", "汽车的汽油机"),
  t("a motorcycle's engine", "摩托车的发动机"),
  t("a lawnmower's engine", "割草机的发动机"),
  t("a small generator's engine", "小型发电机的汽油机"),
  t("a speedboat's engine", "快艇的汽油机"),
  t("a chainsaw's engine", "油锯的汽油机"),
  t("a go-kart's engine", "卡丁车的发动机"),
  t("a moped's engine", "助力车的发动机"),
  t("a water pump's petrol engine", "抽水机的汽油机"),
  t("a model aircraft's engine", "航模飞机的发动机"),
];

const whichStroke: KnowledgePointDef = {
  id: "which-stroke",
  title: t("Which stroke?", "判断冲程"),
  explanation: t(
    `A **four-stroke** petrol engine works in a cycle of four strokes:

1. **intake**: intake valve open, piston down, drawing in fuel and air;
2. **compression**: both valves closed, piston up, squeezing the mixture;
3. **power**: both valves closed, the spark plug fires, hot gas drives the piston down;
4. **exhaust**: exhaust valve open, piston up, pushing out burnt gas.

To tell them apart, look at the **valves** and the **piston's direction**; a spark marks the power stroke.

> **Watch out.** Compression and power both have closed valves: the piston moves up in compression and down in power.`,
    `**四冲程**汽油机的一个工作循环由四个冲程组成：

1. **吸气冲程**：进气门打开，活塞向下运动，吸入燃料和空气的混合物；
2. **压缩冲程**：两个气门都关闭，活塞向上运动，压缩混合物；
3. **做功冲程**：两个气门都关闭，火花塞点火，高温高压的燃气推动活塞向下运动；
4. **排气冲程**：排气门打开，活塞向上运动，排出废气。

判断冲程，看**气门**的开闭和**活塞**的运动方向；火花塞点火是做功冲程。

> **注意。** 压缩冲程和做功冲程气门都关闭：压缩冲程活塞向上，做功冲程活塞向下。`,
  ),
  generate(rng) {
    const stroke = rng.cycle(["intake", "compression", "power", "exhaust"] as const);
    const engine = rng.pick(engines);
    const all = (["intake", "compression", "power", "exhaust"] as const).map((s) => strokeNames[s]);
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `The figure shows one stroke of ${engine.en}, a four-stroke engine; the arrow beside the cylinder shows the piston's motion. Which stroke is it?`,
          `图中是${engine["zh-CN"]}（四冲程）的一个冲程，气缸旁的箭头表示活塞的运动方向。这是哪个冲程？`,
        ),
        correct: strokeNames[stroke],
        wrong: (["intake", "compression", "power", "exhaust"] as const)
          .filter((s) => s !== stroke)
          .map((s) => ({
            text: strokeNames[s],
            why: t(`In ${strokeNames[s].en}, ${strokeWhy[s].en}.`, `${strokeNames[s]["zh-CN"]}中，${strokeWhy[s]["zh-CN"]}。`),
          })),
        order: all,
        solution: withCheck(
          t(
            `In the figure ${strokeWhy[stroke].en}: **${strokeNames[stroke].en}**.`,
            `图中${strokeWhy[stroke]["zh-CN"]}：**${strokeNames[stroke]["zh-CN"]}**。`,
          ),
          t("Valves and piston direction together pick out exactly one stroke. ✓", "气门开闭和活塞方向合起来只对应一个冲程。✓"),
        ),
      }),
      figure: fig(
        engineStroke(stroke),
        `A cylinder of a four-stroke engine: ${strokeWhy[stroke].en}.`,
        `四冲程汽油机的气缸：${strokeWhy[stroke]["zh-CN"]}。`,
      ),
    };
  },
};

const strokeBank: readonly Situation[] = [
  {
    q: t("In which stroke is internal energy turned into mechanical energy?", "哪个冲程把内能转化为机械能？"),
    a: t("The power stroke", "做功冲程"),
    wrong: [
      {
        text: t("The compression stroke", "压缩冲程"),
        why: t("There mechanical energy becomes internal energy.", "压缩冲程是机械能转化为内能。"),
      },
      { text: t("The exhaust stroke", "排气冲程"), why: t("It only pushes out the burnt gas.", "它只是排出废气。") },
    ],
    reason: t("Hot gas drives the piston: **the power stroke**.", "高温燃气推动活塞：**做功冲程**。"),
  },
  {
    q: t("In which stroke is mechanical energy turned into internal energy?", "哪个冲程把机械能转化为内能？"),
    a: t("The compression stroke", "压缩冲程"),
    wrong: [
      {
        text: t("The power stroke", "做功冲程"),
        why: t("There internal energy becomes mechanical energy.", "做功冲程是内能转化为机械能。"),
      },
      { text: t("The intake stroke", "吸气冲程"), why: t("It only draws in the mixture.", "它只是吸入混合物。") },
    ],
    reason: t("The piston squeezes the mixture, heating it: **the compression stroke**.", "活塞压缩混合物，使它温度升高：**压缩冲程**。"),
  },
  {
    q: t(
      "Which stroke drives the engine, while the others rely on the flywheel's inertia?",
      "哪个冲程是靠燃气推动的，其余冲程靠飞轮的惯性完成？",
    ),
    a: t("The power stroke", "做功冲程"),
    wrong: [
      { text: t("The intake stroke", "吸气冲程"), why: t("Intake relies on the flywheel.", "吸气冲程靠飞轮惯性。") },
      { text: t("All four", "四个冲程都是"), why: t("Only one stroke in four does work.", "四个冲程中只有一个对外做功。") },
    ],
    reason: t("**The power stroke**; the flywheel's inertia carries the other three.", "**做功冲程**；其余三个冲程靠飞轮的惯性完成。"),
  },
  {
    q: t(
      "How many times does the crankshaft turn in one working cycle of a four-stroke engine?",
      "四冲程汽油机一个工作循环中，曲轴转几圈？",
    ),
    a: t("2", "2 圈"),
    wrong: [
      { text: t("4", "4 圈"), why: t("Each stroke is half a turn.", "每个冲程曲轴转半圈。") },
      { text: t("1", "1 圈"), why: t("Four strokes of half a turn each make two turns.", "四个冲程各转半圈，共 2 圈。") },
    ],
    reason: t("Four strokes of half a turn: **2**.", "四个冲程各转半圈：**2 圈**。"),
  },
  {
    q: t("How does a diesel engine ignite its fuel?", "柴油机怎样点燃燃料？"),
    a: t("By squeezing air so hot that injected diesel catches fire", "压缩空气使温度很高，喷入的柴油自行燃烧"),
    wrong: [
      {
        text: t("With a spark plug", "用火花塞点火"),
        why: t("Petrol engines use spark plugs; diesels have a fuel injector instead.", "汽油机用火花塞；柴油机顶部是喷油嘴。"),
      },
      { text: t("With a match", "用火柴点燃"), why: t("Compression heats the air enough.", "压缩使空气温度足够高。") },
    ],
    reason: t(
      "Compression ignition: **by squeezing air so hot that injected diesel catches fire**.",
      "压燃式：**压缩空气使温度很高，喷入的柴油自行燃烧**。",
    ),
  },
  {
    q: t("What does a diesel engine draw in during its intake stroke?", "柴油机在吸气冲程吸入的是什么？"),
    a: t("Air only", "只有空气"),
    wrong: [
      {
        text: t("A mixture of diesel and air", "柴油和空气的混合物"),
        why: t("Diesel is sprayed in at the end of compression.", "柴油在压缩冲程末才喷入。"),
      },
      { text: t("Diesel only", "只有柴油"), why: t("It needs air to burn.", "燃烧需要空气。") },
    ],
    reason: t("**Air only**; the diesel is injected later.", "**只有空气**，柴油在后面才喷入。"),
  },
  {
    q: t("What is a heat engine?", "什么是热机？"),
    a: t("A machine that turns internal energy into mechanical energy", "把内能转化为机械能的机器"),
    wrong: [
      {
        text: t("A machine that turns mechanical energy into internal energy", "把机械能转化为内能的机器"),
        why: t("That is the reverse.", "方向反了。"),
      },
      { text: t("Any machine that gets hot", "任何会发热的机器"), why: t("It must turn heat into work.", "它必须把内能转化为机械能。") },
    ],
    reason: t(
      "**A machine that turns internal energy into mechanical energy**: steam engines, petrol and diesel engines, jet engines.",
      "**把内能转化为机械能的机器**，如蒸汽机、汽油机、柴油机、喷气发动机。",
    ),
  },
  {
    q: t("Steam pushes the lid off a boiling kettle. This is like which stroke?", "水烧开时，水蒸气把壶盖顶起。这与哪个冲程相似？"),
    a: t("The power stroke", "做功冲程"),
    wrong: [
      {
        text: t("The compression stroke", "压缩冲程"),
        why: t("Here hot gas does work, not work on gas.", "这里是气体对外做功，不是对气体做功。"),
      },
      { text: t("The intake stroke", "吸气冲程"), why: t("Nothing is drawn in.", "没有吸入什么。") },
    ],
    reason: t("Internal energy of steam becomes mechanical energy: **the power stroke**.", "水蒸气的内能转化为机械能：**做功冲程**。"),
  },
  {
    q: t(
      "Air in a tube is squeezed quickly and cotton inside catches fire. This is like which stroke?",
      "迅速压下活塞，筒内的棉花燃烧起来。这与哪个冲程相似？",
    ),
    a: t("The compression stroke", "压缩冲程"),
    wrong: [
      { text: t("The power stroke", "做功冲程"), why: t("Work is done on the air, not by it.", "这里是对空气做功，不是空气对外做功。") },
      { text: t("The exhaust stroke", "排气冲程"), why: t("Nothing is pushed out.", "没有排出什么。") },
    ],
    reason: t("Mechanical energy becomes internal energy: **the compression stroke**.", "机械能转化为内能：**压缩冲程**。"),
  },
  {
    q: t("What is the job of the flywheel in a single-cylinder engine?", "单缸汽油机上飞轮的作用是什么？"),
    a: t("Its inertia carries the engine through the three strokes that do no work", "靠惯性完成不做功的三个冲程"),
    wrong: [
      { text: t("It burns the fuel", "燃烧燃料"), why: t("Fuel burns in the cylinder.", "燃料在气缸内燃烧。") },
      { text: t("It cools the engine", "冷却发动机"), why: t("Water does the cooling.", "冷却靠水。") },
    ],
    reason: t("**Its inertia carries the engine through the three strokes that do no work.**", "**靠惯性完成不做功的三个冲程。**"),
  },
];

const strokeEnergy: KnowledgePointDef = {
  id: "energy-in-the-strokes",
  title: t("Energy in the strokes", "冲程中的能量转化"),
  explanation: t(
    `A **heat engine** turns internal energy into mechanical energy. In a four-stroke engine:

- **compression**: the piston does work on the mixture, mechanical → internal;
- **power**: the burning gas does work on the piston, internal → mechanical; the only stroke that drives the engine;
- intake and exhaust: no conversion; the **flywheel's inertia** carries the engine through them and through compression.

One cycle is four strokes, two turns of the crankshaft, and one power stroke. A **diesel engine** draws in air only and ignites by compression, with an injector instead of a spark plug.

> **Watch out.** Compression turns mechanical into internal energy; power turns internal into mechanical.`,
    `**热机**是把内能转化为机械能的机器。四冲程汽油机中：

- **压缩冲程**：活塞对混合物做功，机械能转化为内能；
- **做功冲程**：燃气对活塞做功，内能转化为机械能，是唯一对外做功的冲程；
- 吸气、排气冲程没有能量转化；吸气、压缩、排气三个冲程靠**飞轮的惯性**完成。

一个工作循环有四个冲程，曲轴转 2 圈，对外做功 1 次。**柴油机**吸气冲程只吸入空气，顶部是喷油嘴，靠压燃点火。

> **注意。** 压缩冲程机械能转化为内能，做功冲程内能转化为机械能。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      strokeBank,
      t("Compression: mechanical to internal; power: internal to mechanical.", "压缩冲程：机械能转化为内能；做功冲程：内能转化为机械能。"),
    ),
};

const flywheels = [
  { rpm: 1200, ask: "power" },
  { rpm: 1800, ask: "strokes" },
  { rpm: 2400, ask: "cycles" },
  { rpm: 3000, ask: "power" },
  { rpm: 3600, ask: "strokes" },
  { rpm: 600, ask: "cycles" },
  { rpm: 4800, ask: "power" },
  { rpm: 1440, ask: "strokes" },
  { rpm: 2640, ask: "power" },
  { rpm: 960, ask: "cycles" },
  { rpm: 2160, ask: "strokes" },
  { rpm: 3840, ask: "power" },
] as const;

const flywheelTurns: KnowledgePointDef = {
  id: "strokes-and-flywheel-turns",
  title: t("Strokes and flywheel turns", "飞轮转速与冲程数"),
  explanation: t(
    `In a four-stroke engine, each working cycle has **4 strokes**, the flywheel turns **2 times**, and the gas does work **once**:
$$\\text{1 cycle} = 4 \\text{ strokes} = 2 \\text{ turns} = 1 \\text{ power stroke}.$$
A flywheel at $1800\\ \\mathrm{r/min}$ turns $30$ times a second, so each second there are $15$ cycles, $60$ strokes and $15$ power strokes.

> **Watch out.** First turn r/min into turns per second by dividing by $60$.`,
    `四冲程汽油机每个工作循环有 **4 个冲程**，飞轮转 **2 圈**，对外做功 **1 次**：
$$1 \\text{ 个工作循环} = 4 \\text{ 个冲程} = 2 \\text{ 圈} = 1 \\text{ 次做功}。$$
飞轮转速为 $1800\\ \\mathrm{r/min}$ 时，每秒转 $30$ 圈，所以每秒完成 $15$ 个工作循环、$60$ 个冲程，对外做功 $15$ 次。

> **注意。** 先把 r/min 除以 $60$，化成每秒转的圈数。`,
  ),
  generate(rng) {
    const c = rng.cycle(flywheels);
    const turns = c.rpm / 60;
    const value = c.ask === "strokes" ? turns * 2 : turns / 2;
    const what = {
      power: t("How many times does the gas do work on the piston each second?", "每秒对外做功多少次？"),
      strokes: t("How many strokes does it complete each second?", "每秒完成多少个冲程？"),
      cycles: t("How many working cycles does it complete each second?", "每秒完成多少个工作循环？"),
    }[c.ask];
    return quantityProblem({
      prompt: t(
        `The flywheel of a four-stroke petrol engine turns at ${c.rpm} r/min. ${what.en}`,
        `某四冲程汽油机飞轮的转速是 ${c.rpm} r/min。${what["zh-CN"]}`,
      ),
      answer: n(value),
      unit: "",
      mistakes: [
        {
          value: n(turns),
          why: t(
            "That is the turns per second; one cycle takes two turns and has four strokes.",
            "这是每秒转的圈数；一个工作循环转 2 圈、有 4 个冲程。",
          ),
        },
        ...(c.ask === "strokes"
          ? [{ value: n(turns / 2), why: t("Each turn has two strokes: multiply the turns by 2.", "每圈有 2 个冲程：圈数乘 2。") }]
          : [{ value: n(turns * 2), why: t("Each cycle takes two turns: divide the turns by 2.", "每个工作循环转 2 圈：圈数除以 2。") }]),
        { value: n(c.rpm), why: t("Turn r/min into turns per second first.", "先把每分钟的转数化成每秒的转数。") },
      ],
      solution: withCheck(
        t(
          `$${c.rpm}\\ \\mathrm{r/min} = ${turns}$ turns a second; each cycle is 2 turns, 4 strokes and 1 power stroke, so there are $${turns / 2}$ cycles, $${turns * 2}$ strokes and $${turns / 2}$ power strokes each second. The answer is $${value}$.`,
          `$${c.rpm}\\ \\mathrm{r/min}$ 即每秒 $${turns}$ 圈；每个工作循环转 2 圈、有 4 个冲程、做功 1 次，所以每秒 $${turns / 2}$ 个工作循环、$${turns * 2}$ 个冲程、做功 $${turns / 2}$ 次。答案是 $${value}$。`,
        ),
        t(`$${turns / 2}$ cycles × 2 turns $= ${turns}$ turns a second. ✓`, `$${turns / 2}$ 个循环 × 2 圈 $= ${turns}$ 圈每秒。✓`),
      ),
    });
  },
};

/** heatEnginesMiddle teaches the four strokes, their energy changes and the counting of strokes and turns. */
export const heatEnginesMiddle: TopicDef = {
  id: "heat-engines-middle",
  title: t("Heat Engines", "热机"),
  summary: t(
    "Name the stroke of a four-stroke engine from a figure, say how energy changes in each, and count strokes from the flywheel's speed.",
    "由图判断四冲程汽油机的冲程，说出各冲程的能量转化，由飞轮转速计算冲程数和做功次数。",
  ),
  strand: "thermal",
  prerequisites: ["internal-energy-middle"],
  encompasses: [{ topic: "internal-energy-middle", weight: 0.2 }],
  intro: t(
    `Steam lifting the lid of a boiling kettle shows that internal energy can do work. A **heat engine** does this over and over: cars, motorcycles, ships and aircraft all run on burning fuel.

A four-stroke petrol engine repeats four strokes, intake, compression, power and exhaust, in which a piston slides up and down a cylinder while valves open and close.

In this lesson we name the strokes from a figure, follow the energy through them, and count strokes from the flywheel's speed.`,
    `水烧开时，水蒸气把壶盖顶起，说明内能可以做功。**热机**就是不断地这样做功的机器：汽车、摩托车、轮船、飞机都靠燃烧燃料获得动力。

四冲程汽油机不断重复吸气、压缩、做功、排气四个冲程，活塞在气缸里上下运动，气门不断开闭。

这节课由图判断冲程，分析各冲程的能量转化，并由飞轮转速计算冲程数。`,
  ),
  knowledgePoints: [whichStroke, strokeEnergy, flywheelTurns],
};

// Heat value

const fuels = [
  { en: "petrol", zh: "汽油", q: 46000000, unit: "kg", amt: "0.5", g: false },
  { en: "dry wood", zh: "干木柴", q: 12000000, unit: "kg", amt: "5", g: false },
  { en: "natural gas", zh: "天然气", q: 42000000, unit: "m^3", amt: "0.2", g: false },
  { en: "alcohol", zh: "酒精", q: 30000000, unit: "kg", amt: "20", g: true },
  { en: "coal", zh: "无烟煤", q: 34000000, unit: "kg", amt: "2", g: false },
  { en: "hydrogen", zh: "氢气", q: 140000000, unit: "kg", amt: "0.3", g: false },
  { en: "diesel", zh: "柴油", q: 43000000, unit: "kg", amt: "4", g: false },
  { en: "coal gas", zh: "煤气", q: 39000000, unit: "m^3", amt: "0.5", g: false },
  { en: "kerosene", zh: "煤油", q: 46000000, unit: "kg", amt: "300", g: true },
  { en: "charcoal", zh: "木炭", q: 34000000, unit: "kg", amt: "1.5", g: false },
  { en: "petrol", zh: "汽油", q: 46000000, unit: "kg", amt: "50", g: true },
  { en: "natural gas", zh: "天然气", q: 42000000, unit: "m^3", amt: "1.5", g: false },
] as const;

const heatFromFuel: KnowledgePointDef = {
  id: "heat-from-burning-fuel",
  title: t("Heat from burning fuel", "燃料完全燃烧放出的热量"),
  explanation: t(
    `The **heat value** $q$ of a fuel is the heat given out when $1\\ \\mathrm{kg}$ of it (or $1\\ \\mathrm{m^3}$, for a gas) burns **completely**. So
$$Q = m q \\quad \\text{or} \\quad Q = V q.$$
Petrol's is $4.6 \\times 10^{7}\\ \\mathrm{J/kg}$: burning $0.5\\ \\mathrm{kg}$ completely gives $0.5 \\times 4.6 \\times 10^{7} = 2.3 \\times 10^{7}\\ \\mathrm{J}$.

> **Watch out.** Turn grams into kilograms; for gases the unit is $\\mathrm{J/m^3}$, so use the volume.`,
    `某种燃料**完全燃烧**放出的热量与其质量之比，叫做这种燃料的**热值** $q$，数值上等于 $1\\ \\mathrm{kg}$（气体为 $1\\ \\mathrm{m^3}$）燃料完全燃烧放出的热量。所以
$$Q = m q \\quad \\text{或} \\quad Q = V q。$$
汽油的热值是 $4.6 \\times 10^{7}\\ \\mathrm{J/kg}$：$0.5\\ \\mathrm{kg}$ 汽油完全燃烧放出 $0.5 \\times 4.6 \\times 10^{7} = 2.3 \\times 10^{7}\\ \\mathrm{J}$。

> **注意。** 克要化成千克；气体燃料热值的单位是 $\\mathrm{J/m^3}$，要用体积。`,
  ),
  generate(rng) {
    const c = rng.cycle(fuels);
    const amt = c.g ? n(c.amt).div(n(1000)) : n(c.amt);
    const Qh = amt.mul(n(c.q));
    const amtText = c.g ? `${c.amt}\\ \\mathrm{g}` : c.unit === "m^3" ? `${c.amt}\\ \\mathrm{m^3}` : `${c.amt}\\ \\mathrm{kg}`;
    const qUnit = c.unit === "m^3" ? "J/m^3" : "J/kg";
    return quantityProblem({
      prompt: t(
        `The heat value of ${c.en} is $${qty(n(c.q), qUnit)}$. How much heat does $${amtText}$ of it give out when it burns completely?`,
        `${c.zh}的热值是 $${qty(n(c.q), qUnit)}$。$${amtText}$ ${c.zh}完全燃烧放出多少热量？`,
      ),
      answer: Qh,
      unit: "J",
      mistakes: [
        ...(c.g ? [{ value: n(c.amt).mul(n(c.q)), why: t("Turn grams into kilograms first.", "先把克化成千克。") }] : []),
        { value: n(c.q).div(amt), why: t("Multiply the amount by the heat value, do not divide.", "用质量（体积）乘热值，不是相除。") },
      ],
      solution: withCheck(
        t(
          `$Q = ${c.unit === "m^3" ? "V" : "m"} q = ${show(amt)} \\times ${show(n(c.q))} = ${qty(Qh, "J")}$.`,
          `$Q = ${c.unit === "m^3" ? "V" : "m"} q = ${show(amt)} \\times ${show(n(c.q))} = ${qty(Qh, "J")}$。`,
        ),
        t(
          `$\\dfrac{${show(Qh)}}{${show(amt)}} = ${show(n(c.q))}$, the heat value. ✓`,
          `$\\dfrac{${show(Qh)}}{${show(amt)}} = ${show(n(c.q))}$，正是热值。✓`,
        ),
      ),
    });
  },
};

const qBank: readonly Situation[] = [
  {
    q: t("The heat value of coal is 3.4×10⁷ J/kg. What does that mean?", "无烟煤的热值是 3.4×10⁷ J/kg，它表示什么？"),
    a: t("1 kg of coal burning completely gives out 3.4×10⁷ J", "1 kg 无烟煤完全燃烧放出的热量是 3.4×10⁷ J"),
    wrong: [
      {
        text: t("1 kg of coal contains 3.4×10⁷ J of heat", "1 kg 无烟煤含有 3.4×10⁷ J 的热量"),
        why: t("Fuel does not contain heat; heat is given out when it burns.", "燃料不含有热量，燃烧时才放出热量。"),
      },
      {
        text: t("1 kg of coal burning in any way gives out 3.4×10⁷ J", "1 kg 无烟煤燃烧就放出 3.4×10⁷ J"),
        why: t("Only complete burning gives the full amount.", "只有完全燃烧才放出这么多。"),
      },
    ],
    reason: t("**1 kg of coal burning completely gives out 3.4×10⁷ J.**", "**1 kg 无烟煤完全燃烧放出的热量是 3.4×10⁷ J。**"),
  },
  {
    q: t("Half a bottle of alcohol is burned. What is the heat value of the rest?", "一瓶酒精烧掉一半，剩下酒精的热值怎样？"),
    a: t("Unchanged", "不变"),
    wrong: [
      { text: t("Halved", "变为一半"), why: t("Heat value belongs to the fuel, not the amount.", "热值是燃料的特性，与质量无关。") },
      { text: t("Doubled", "变为 2 倍"), why: t("The fuel is the same.", "燃料种类没变。") },
    ],
    reason: t("A property of the fuel: **unchanged**.", "燃料的特性：**不变**。"),
  },
  {
    q: t("Does burning fuel more completely raise its heat value?", "燃料燃烧得更充分，它的热值会变大吗？"),
    a: t("No; it raises the heat actually obtained", "不会，增大的是实际放出的热量"),
    wrong: [
      { text: t("Yes", "会"), why: t("Heat value is defined for complete burning; it is fixed.", "热值按完全燃烧定义，是固定的。") },
      { text: t("It lowers the heat value", "热值会变小"), why: t("The heat value does not change.", "热值不变。") },
    ],
    reason: t("**No; it raises the heat actually obtained.**", "**不会，增大的是实际放出的热量。**"),
  },
  {
    q: t("Why is liquid hydrogen used as rocket fuel?", "火箭为什么用液态氢作燃料？"),
    a: t("Its heat value is very large", "它的热值很大"),
    wrong: [
      {
        text: t("Its specific heat capacity is large", "它的比热容大"),
        why: t("Specific heat is about warming, not burning.", "比热容与升温有关，与燃烧放热无关。"),
      },
      {
        text: t("It is very heavy", "它很重"),
        why: t("Hydrogen is very light; the point is energy per kilogram.", "氢很轻；关键是每千克放热多。"),
      },
    ],
    reason: t("Much heat per kilogram: **its heat value is very large**.", "每千克放热多：**它的热值很大**。"),
  },
  {
    q: t("What does the heat value of a fuel depend on?", "燃料的热值与什么有关？"),
    a: t("Only the kind of fuel", "只与燃料的种类有关"),
    wrong: [
      {
        text: t("Its mass", "燃料的质量"),
        why: t("More fuel gives more heat, but the heat value is per kilogram.", "燃料多放热多，但热值是每千克的放热。"),
      },
      {
        text: t("How completely it burns", "燃烧是否充分"),
        why: t("That changes the heat obtained, not the heat value.", "那影响实际放热，不影响热值。"),
      },
    ],
    reason: t("**Only the kind of fuel.**", "**只与燃料的种类有关。**"),
  },
  {
    q: t("What energy change happens when fuel burns?", "燃料燃烧时发生了什么能量转化？"),
    a: t("Chemical energy turns into internal energy", "化学能转化为内能"),
    wrong: [
      { text: t("Internal energy turns into chemical energy", "内能转化为化学能"), why: t("That is the reverse.", "方向反了。") },
      {
        text: t("Mechanical energy turns into internal energy", "机械能转化为内能"),
        why: t("The energy comes from the fuel's chemistry.", "能量来自燃料的化学能。"),
      },
    ],
    reason: t("**Chemical energy turns into internal energy.**", "**化学能转化为内能。**"),
  },
  {
    q: t("Why is coal often crushed into powder in power stations?", "发电厂为什么常把煤磨成煤粉再燃烧？"),
    a: t("So it burns more completely", "使燃料燃烧更充分"),
    wrong: [
      { text: t("To raise its heat value", "提高煤的热值"), why: t("The heat value is fixed.", "热值不变。") },
      { text: t("To make it heavier", "使煤变重"), why: t("Crushing does not change its mass.", "磨碎不改变质量。") },
    ],
    reason: t("More surface in contact with air: **so it burns more completely**.", "与空气接触面积大：**使燃料燃烧更充分**。"),
  },
  {
    q: t("Equal masses of petrol and dry wood burn completely. Which gives out more heat?", "质量相等的汽油和干木柴完全燃烧，哪个放热多？"),
    a: t("Petrol, whose heat value is larger", "汽油，它的热值大"),
    wrong: [
      { text: t("Dry wood", "干木柴"), why: t("Wood's heat value is smaller.", "木柴的热值较小。") },
      { text: t("They give equal heat", "放热相同"), why: t("Their heat values differ.", "它们的热值不同。") },
    ],
    reason: t("$Q = m q$, equal $m$: **petrol, whose heat value is larger**.", "$Q = m q$，质量相同：**汽油，它的热值大**。"),
  },
  {
    q: t("What is the unit of heat value for a gas fuel like natural gas?", "天然气等气体燃料热值的单位是什么？"),
    a: t("J/m³", "J/m³"),
    wrong: [
      { text: t("J/kg", "J/kg"), why: t("Gases are usually measured by volume.", "气体燃料通常按体积计量。") },
      { text: t("J/(kg·°C)", "J/(kg·℃)"), why: t("That is the unit of specific heat capacity.", "那是比热容的单位。") },
    ],
    reason: t("Heat per cubic metre: **J/m³**.", "每立方米放出的热量：**J/m³**。"),
  },
  {
    q: t("A fuel burns incompletely. Compared with Q = mq, the heat given out is…", "燃料燃烧不充分时，放出的热量与 Q = mq 相比……"),
    a: t("less", "偏少"),
    wrong: [
      { text: t("more", "偏多"), why: t("mq is the most it can give.", "mq 是它能放出的最多热量。") },
      { text: t("the same", "相同"), why: t("Some of the fuel is left unburnt.", "有一部分燃料没有烧完。") },
    ],
    reason: t("Q = mq is for complete burning: **less**.", "Q = mq 是完全燃烧的放热：**偏少**。"),
  },
];

const meaningOfQ: KnowledgePointDef = {
  id: "meaning-of-heat-value",
  title: t("What heat value means", "热值的意义"),
  explanation: t(
    `Burning turns a fuel's **chemical energy** into **internal energy**. The heat value $q$ says how much heat $1\\ \\mathrm{kg}$ (or $1\\ \\mathrm{m^3}$) gives when burning **completely**.

It depends **only on the kind of fuel**: not on how much there is, nor on how well it burns. Burning more completely (crushing coal, letting in air) gets more of the heat out, but does not change $q$.

Hydrogen's heat value, about $1.4 \\times 10^{8}\\ \\mathrm{J/kg}$, is among the largest, which is why rockets burn it.

> **Watch out.** A fuel does not "contain" heat; it gives out heat when it burns.`,
    `燃料燃烧时，**化学能**转化为**内能**。热值 $q$ 表示 $1\\ \\mathrm{kg}$（或 $1\\ \\mathrm{m^3}$）燃料**完全燃烧**放出的热量。

热值**只与燃料的种类有关**，与质量、是否充分燃烧都无关。使燃料燃烧更充分（如把煤磨成粉、通入足够的空气）能放出更多热量，但不改变热值。

氢的热值约为 $1.4 \\times 10^{8}\\ \\mathrm{J/kg}$，是最大的之一，所以火箭用它作燃料。

> **注意。** 燃料不"含有"热量，燃烧时才放出热量。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      qBank,
      t("Heat value depends only on the kind of fuel and assumes complete burning.", "热值只与燃料种类有关，按完全燃烧计算。"),
    ),
};

const needs = [
  { en: "coal", zh: "无烟煤", q: 34000000, Q: 6800000, gas: false },
  { en: "petrol", zh: "汽油", q: 46000000, Q: 9200000, gas: false },
  { en: "natural gas", zh: "天然气", q: 42000000, Q: 8400000, gas: true },
  { en: "dry wood", zh: "干木柴", q: 12000000, Q: 36000000, gas: false },
  { en: "alcohol", zh: "酒精", q: 30000000, Q: 1500000, gas: false },
  { en: "hydrogen", zh: "氢气", q: 140000000, Q: 70000000, gas: false },
  { en: "diesel", zh: "柴油", q: 43000000, Q: 21500000, gas: false },
  { en: "coal gas", zh: "煤气", q: 39000000, Q: 7800000, gas: true },
  { en: "charcoal", zh: "木炭", q: 34000000, Q: 17000000, gas: false },
  { en: "natural gas", zh: "天然气", q: 42000000, Q: 2100000, gas: true },
  { en: "kerosene", zh: "煤油", q: 46000000, Q: 2300000, gas: false },
  { en: "coal", zh: "无烟煤", q: 34000000, Q: 102000000, gas: false },
] as const;

const fuelNeeded: KnowledgePointDef = {
  id: "fuel-needed-for-heat",
  title: t("Fuel needed for a given heat", "求需要燃烧的燃料"),
  explanation: t(
    `Turning $Q = m q$ round, the mass of fuel that must burn completely to give a heat $Q$ is
$$m = \\frac{Q}{q}, \\quad \\text{or for a gas} \\quad V = \\frac{Q}{q}.$$
To give $6.8 \\times 10^{6}\\ \\mathrm{J}$ with coal of $q = 3.4 \\times 10^{7}\\ \\mathrm{J/kg}$ takes $m = \\frac{6.8 \\times 10^{6}}{3.4 \\times 10^{7}} = 0.2\\ \\mathrm{kg}$.

> **Watch out.** Divide the heat by the heat value, not the other way round.`,
    `由 $Q = m q$ 变形，要完全燃烧放出热量 $Q$ 所需燃料的质量为
$$m = \\frac{Q}{q}，\\quad \\text{气体为} \\quad V = \\frac{Q}{q}。$$
用热值 $q = 3.4 \\times 10^{7}\\ \\mathrm{J/kg}$ 的无烟煤放出 $6.8 \\times 10^{6}\\ \\mathrm{J}$ 的热量，需要 $m = \\frac{6.8 \\times 10^{6}}{3.4 \\times 10^{7}} = 0.2\\ \\mathrm{kg}$。

> **注意。** 用热量除以热值，不要颠倒。`,
  ),
  generate(rng) {
    const c = rng.cycle(needs);
    const m = n(c.Q).div(n(c.q));
    const unit = c.gas ? "m^3" : "kg";
    return quantityProblem({
      prompt: t(
        `How much ${c.en} must burn completely to give out $${qty(n(c.Q), "J")}$ of heat? Its heat value is $${qty(n(c.q), c.gas ? "J/m^3" : "J/kg")}$.`,
        `要得到 $${qty(n(c.Q), "J")}$ 的热量，需要完全燃烧多少${c.zh}？${c.zh}的热值是 $${qty(n(c.q), c.gas ? "J/m^3" : "J/kg")}$。`,
      ),
      answer: m,
      unit,
      mistakes: [{ value: n(c.q).div(n(c.Q)), why: t("Divide the heat by the heat value: m = Q / q.", "用热量除以热值：m = Q/q。") }],
      solution: withCheck(
        t(
          `$${c.gas ? "V" : "m"} = \\dfrac{Q}{q} = \\dfrac{${show(n(c.Q))}}{${show(n(c.q))}} = ${qty(m, unit)}$.`,
          `$${c.gas ? "V" : "m"} = \\dfrac{Q}{q} = \\dfrac{${show(n(c.Q))}}{${show(n(c.q))}} = ${qty(m, unit)}$。`,
        ),
        t(
          `$${show(m)} \\times ${show(n(c.q))} = ${show(n(c.Q))}\\ \\mathrm{J}$. ✓`,
          `$${show(m)} \\times ${show(n(c.q))} = ${show(n(c.Q))}\\ \\mathrm{J}$。✓`,
        ),
      ),
    });
  },
};

/** heatValueMiddle teaches Q = mq, the meaning of heat value, and the fuel needed for a given heat. */
export const heatValueMiddle: TopicDef = {
  id: "heat-value-middle",
  title: t("Heat Value of Fuels", "热值"),
  summary: t(
    "Compute the heat from burning fuel with Q = mq or Vq, say what heat value means, and find the fuel needed for a given heat.",
    "用 Q = mq 或 Vq 计算燃料燃烧放出的热量，说出热值的意义，求放出一定热量所需的燃料。",
  ),
  strand: "thermal",
  prerequisites: ["specific-heat-middle"],
  encompasses: [],
  intro: t(
    `A kilogram of dry wood and a kilogram of petrol both burn, but the petrol gives out nearly four times as much heat. Fuels differ in their **heat value**, the heat from burning a kilogram completely.

That is why rockets burn hydrogen, cars petrol, and stoves gas: the more heat per kilogram, the less fuel to carry.

In this lesson we compute the heat from burning fuel, see what the heat value means, and find how much fuel a job needs.`,
    `1 kg 干木柴和 1 kg 汽油都能燃烧，但汽油放出的热量差不多是木柴的 4 倍。不同燃料的**热值**不同，即 1 kg 完全燃烧放出的热量不同。

所以火箭用氢，汽车用汽油，灶具用天然气：每千克放热越多，需要携带的燃料越少。

这节课计算燃料燃烧放出的热量，理解热值的意义，并求完成一项工作需要多少燃料。`,
  ),
  knowledgePoints: [heatFromFuel, meaningOfQ, fuelNeeded],
};

// Efficiency of heat engines

const stoves = [
  { en: "a gas stove", zh: "燃气灶", fuel: "natural gas", fuelZh: "天然气", q: 42000000, amt: "0.05", gas: true, m: "2", t1: 20, t2: 70 },
  { en: "a coal stove", zh: "煤炉", fuel: "coal", fuelZh: "无烟煤", q: 34000000, amt: "0.5", gas: false, m: "20", t1: 20, t2: 80 },
  {
    en: "an alcohol burner",
    zh: "酒精灯",
    fuel: "alcohol",
    fuelZh: "酒精",
    q: 30000000,
    amt: "0.007",
    gas: false,
    m: "0.5",
    t1: 20,
    t2: 50,
  },
  { en: "a wood fire", zh: "柴火灶", fuel: "dry wood", fuelZh: "干木柴", q: 12000000, amt: "2", gas: false, m: "10", t1: 20, t2: 100 },
  {
    en: "a gas water heater",
    zh: "燃气热水器",
    fuel: "natural gas",
    fuelZh: "天然气",
    q: 42000000,
    amt: "0.2",
    gas: true,
    m: "40",
    t1: 15,
    t2: 55,
  },
  { en: "a coal boiler", zh: "锅炉", fuel: "coal", fuelZh: "无烟煤", q: 34000000, amt: "6", gas: false, m: "200", t1: 25, t2: 100 },
  { en: "a camping stove", zh: "野营炉", fuel: "kerosene", fuelZh: "煤油", q: 46000000, amt: "0.02", gas: false, m: "1.5", t1: 10, t2: 80 },
  { en: "a gas stove", zh: "燃气灶", fuel: "coal gas", fuelZh: "煤气", q: 39000000, amt: "0.04", gas: true, m: "3", t1: 20, t2: 70 },
  { en: "a charcoal brazier", zh: "炭火炉", fuel: "charcoal", fuelZh: "木炭", q: 34000000, amt: "0.1", gas: false, m: "3", t1: 20, t2: 90 },
  {
    en: "a gas water heater",
    zh: "燃气热水器",
    fuel: "natural gas",
    fuelZh: "天然气",
    q: 42000000,
    amt: "0.15",
    gas: true,
    m: "30",
    t1: 20,
    t2: 60,
  },
  { en: "a coal stove", zh: "煤炉", fuel: "coal", fuelZh: "无烟煤", q: 34000000, amt: "1", gas: false, m: "50", t1: 20, t2: 60 },
  {
    en: "an alcohol burner",
    zh: "酒精灯",
    fuel: "alcohol",
    fuelZh: "酒精",
    q: 30000000,
    amt: "0.01",
    gas: false,
    m: "0.4",
    t1: 20,
    t2: 90,
  },
] as const;

const heatingWater: KnowledgePointDef = {
  id: "efficiency-of-heating-water",
  title: t("Efficiency of heating water", "燃料加热水的效率"),
  explanation: t(
    `When a stove heats water, the useful heat is what the water absorbs, $Q_{\\text{absorbed}} = c m \\Delta t$; the fuel gives out $Q_{\\text{released}} = m' q$ (or $V q$). The efficiency is
$$\\eta = \\frac{Q_{\\text{absorbed}}}{Q_{\\text{released}}} \\times 100\\% = \\frac{c m \\Delta t}{m' q} \\times 100\\%.$$
The rest heats the pot, the air and the surroundings, or is lost when the fuel burns incompletely.

> **Watch out.** The water's mass goes in $c m \\Delta t$ and the fuel's in $m' q$; keep them apart.`,
    `用炉子烧水时，有用的热量是水吸收的热量 $Q_{\\text{吸}} = c m \\Delta t$，燃料完全燃烧放出 $Q_{\\text{放}} = m' q$（或 $V q$）。效率为
$$\\eta = \\frac{Q_{\\text{吸}}}{Q_{\\text{放}}} \\times 100\\% = \\frac{c m \\Delta t}{m' q} \\times 100\\%。$$
其余热量被锅、空气和周围物体吸收，或因燃料燃烧不充分而损失。

> **注意。** 水的质量用在 $c m \\Delta t$ 中，燃料的质量用在 $m' q$ 中，不要混淆。`,
  ),
  generate(rng) {
    const c = rng.cycle(stoves);
    const absorbed = n(4200)
      .mul(n(c.m))
      .mul(n(c.t2 - c.t1));
    const released = n(c.amt).mul(n(c.q));
    const eta = absorbed.div(released).mul(n(100));
    const amtText = c.gas ? `${c.amt}\\ \\mathrm{m^3}` : `${c.amt}\\ \\mathrm{kg}`;
    return quantityProblem({
      prompt: t(
        `${c.en[0]?.toUpperCase()}${c.en.slice(1)} heats $${c.m}\\ \\mathrm{kg}$ of water from $${c.t1}\\ {}^{\\circ}\\mathrm{C}$ to $${c.t2}\\ {}^{\\circ}\\mathrm{C}$, burning $${amtText}$ of ${c.fuel} completely. The heat value of ${c.fuel} is $${qty(n(c.q), c.gas ? "J/m^3" : "J/kg")}$, and water's specific heat capacity is $${qty(n(4200), "J/(kg·°C)")}$. What is the efficiency, as a percentage?`,
        `用${c.zh}把 $${c.m}\\ \\mathrm{kg}$ 水从 $${c.t1}\\ {}^{\\circ}\\mathrm{C}$ 加热到 $${c.t2}\\ {}^{\\circ}\\mathrm{C}$，完全燃烧了 $${amtText}$ ${c.fuelZh}。${c.fuelZh}的热值是 $${qty(n(c.q), c.gas ? "J/m^3" : "J/kg")}$，水的比热容是 $${qty(n(4200), "J/(kg·°C)")}$。加热效率是百分之几？`,
      ),
      answer: eta,
      unit: "%",
      sigFigs: 3,
      mistakes: [
        {
          value: released.div(absorbed).mul(n(100)),
          why: t("The water's heat goes on top: η = Q absorbed / Q released.", "水吸收的热量在分子上：η = Q吸/Q放。"),
        },
        {
          value: n(4200).mul(n(c.m)).mul(n(c.t2)).div(released).mul(n(100)),
          why: t("Use the temperature change, not the final temperature.", "要用温度变化量，不是末温。"),
        },
      ],
      solution: withCheck(
        t(
          `$Q_{\\text{absorbed}} = c m \\Delta t = 4200 \\times ${c.m} \\times ${c.t2 - c.t1} = ${qty(absorbed, "J")}$; $Q_{\\text{released}} = ${show(n(c.amt))} \\times ${show(n(c.q))} = ${qty(released, "J")}$; $\\eta = \\dfrac{${show(absorbed)}}{${show(released)}} ${approx(eta, 3)} ${qty(eta, "%", 3)}$.`,
          `$Q_{\\text{吸}} = c m \\Delta t = 4200 \\times ${c.m} \\times ${c.t2 - c.t1} = ${qty(absorbed, "J")}$；$Q_{\\text{放}} = ${show(n(c.amt))} \\times ${show(n(c.q))} = ${qty(released, "J")}$；$\\eta = \\dfrac{${show(absorbed)}}{${show(released)}} ${approx(eta, 3)} ${qty(eta, "%", 3)}$。`,
        ),
        t("Below 100%, since the pot and the air take some heat. ✓", "小于 100%，因为锅和空气也吸收了热量。✓"),
      ),
    });
  },
};

const runs = [
  { en: "A car's engine", zh: "汽车发动机", kind: "P", P: 23000, time: 600, fuel: "petrol", fuelZh: "汽油", q: 46000000, m: "1.2" },
  { en: "A lorry's diesel engine", zh: "卡车柴油机", kind: "F", F: 4300, s: 10000, fuel: "diesel", fuelZh: "柴油", q: 43000000, m: "3" },
  {
    en: "A motorcycle's engine",
    zh: "摩托车发动机",
    kind: "P",
    P: 6900,
    time: 1000,
    fuel: "petrol",
    fuelZh: "汽油",
    q: 46000000,
    m: "0.6",
  },
  {
    en: "A tractor's diesel engine",
    zh: "拖拉机柴油机",
    kind: "P",
    P: 21500,
    time: 3600,
    fuel: "diesel",
    fuelZh: "柴油",
    q: 43000000,
    m: "5",
  },
  { en: "A car's engine", zh: "汽车发动机", kind: "F", F: 1150, s: 20000, fuel: "petrol", fuelZh: "汽油", q: 46000000, m: "2" },
  { en: "A boat's diesel engine", zh: "船用柴油机", kind: "P", P: 86000, time: 1800, fuel: "diesel", fuelZh: "柴油", q: 43000000, m: "10" },
  {
    en: "A lawnmower's engine",
    zh: "割草机的汽油机",
    kind: "P",
    P: 2300,
    time: 1200,
    fuel: "petrol",
    fuelZh: "汽油",
    q: 46000000,
    m: "0.25",
  },
  { en: "A bus's diesel engine", zh: "公交车柴油机", kind: "F", F: 3440, s: 15000, fuel: "diesel", fuelZh: "柴油", q: 43000000, m: "4" },
  {
    en: "A generator's engine",
    zh: "发电机的汽油机",
    kind: "P",
    P: 4600,
    time: 3000,
    fuel: "petrol",
    fuelZh: "汽油",
    q: 46000000,
    m: "1.5",
  },
  { en: "A van's engine", zh: "货车发动机", kind: "F", F: 2070, s: 30000, fuel: "petrol", fuelZh: "汽油", q: 46000000, m: "5" },
  {
    en: "A water pump's diesel engine",
    zh: "抽水机柴油机",
    kind: "P",
    P: 8600,
    time: 2000,
    fuel: "diesel",
    fuelZh: "柴油",
    q: 43000000,
    m: "1.6",
  },
  { en: "A car's engine", zh: "汽车发动机", kind: "F", F: 920, s: 50000, fuel: "petrol", fuelZh: "汽油", q: 46000000, m: "4" },
] as const;

const engineEff: KnowledgePointDef = {
  id: "efficiency-of-an-engine",
  title: t("Efficiency of an engine", "热机的效率"),
  explanation: t(
    `A heat engine's **efficiency** is the share of the fuel's heat that becomes useful work:
$$\\eta = \\frac{W}{Q} = \\frac{W}{m q} \\times 100\\%.$$
The useful work is $W = P t$ from the power and time, or $W = F s$ from the driving force and distance. An engine of $23\\ \\mathrm{kW}$ running $600\\ \\mathrm{s}$ does $1.38 \\times 10^{7}\\ \\mathrm{J}$; if it burns $1.2\\ \\mathrm{kg}$ of petrol, $Q = 5.52 \\times 10^{7}\\ \\mathrm{J}$ and $\\eta = 25\\%$.

Petrol engines reach about 20–30%, diesels 30–45%. Most of the energy leaves in hot exhaust gas.

> **Watch out.** Time in seconds and power in watts, so that $P t$ comes out in joules.`,
    `热机用来做有用功的那部分能量与燃料完全燃烧放出的能量之比，叫做热机的**效率**：
$$\\eta = \\frac{W}{Q} = \\frac{W}{m q} \\times 100\\%。$$
有用功可由功率和时间求 $W = P t$，或由牵引力和距离求 $W = F s$。功率 $23\\ \\mathrm{kW}$ 的发动机工作 $600\\ \\mathrm{s}$ 做功 $1.38 \\times 10^{7}\\ \\mathrm{J}$；若消耗汽油 $1.2\\ \\mathrm{kg}$，$Q = 5.52 \\times 10^{7}\\ \\mathrm{J}$，$\\eta = 25\\%$。

汽油机的效率约为 20%～30%，柴油机约为 30%～45%。大部分能量被高温废气带走。

> **注意。** 时间用秒、功率用瓦，$P t$ 才是焦耳。`,
  ),
  generate(rng) {
    const c = rng.cycle(runs);
    const W = c.kind === "P" ? n(c.P).mul(n(c.time)) : n(c.F).mul(n(c.s));
    const Qh = n(c.m).mul(n(c.q));
    const eta = W.div(Qh).mul(n(100));
    const given =
      c.kind === "P"
        ? t(`works at $${qty(n(c.P), "W")}$ for $${c.time}\\ \\mathrm{s}$`, `以 $${qty(n(c.P), "W")}$ 的功率工作 $${c.time}\\ \\mathrm{s}$`)
        : t(
            `drives its vehicle $${qty(n(c.s), "m")}$ with a steady driving force of $${c.F}\\ \\mathrm{N}$`,
            `以 $${c.F}\\ \\mathrm{N}$ 的牵引力使车匀速行驶 $${qty(n(c.s), "m")}$`,
          );
    const wLatex = c.kind === "P" ? `W = P t = ${show(n(c.P))} \\times ${c.time}` : `W = F s = ${c.F} \\times ${show(n(c.s))}`;
    return quantityProblem({
      prompt: t(
        `${c.en} ${given.en}, burning $${c.m}\\ \\mathrm{kg}$ of ${c.fuel} completely, of heat value $${qty(n(c.q), "J/kg")}$. What is its efficiency, as a percentage?`,
        `${c.zh}${given["zh-CN"]}，完全燃烧了 $${c.m}\\ \\mathrm{kg}$ ${c.fuelZh}，${c.fuelZh}的热值是 $${qty(n(c.q), "J/kg")}$。它的效率是百分之几？`,
      ),
      answer: eta,
      unit: "%",
      sigFigs: 3,
      mistakes: [{ value: Qh.div(W).mul(n(100)), why: t("Useful work goes on top: η = W / Q.", "有用功在分子上：η = W/Q。") }],
      solution: withCheck(
        t(
          `$${wLatex} = ${qty(W, "J")}$; $Q = m q = ${c.m} \\times ${show(n(c.q))} = ${qty(Qh, "J")}$; $\\eta = \\dfrac{W}{Q} = \\dfrac{${show(W)}}{${show(Qh)}} ${approx(eta, 3)} ${qty(eta, "%", 3)}$.`,
          `$${wLatex} = ${qty(W, "J")}$；$Q = m q = ${c.m} \\times ${show(n(c.q))} = ${qty(Qh, "J")}$；$\\eta = \\dfrac{W}{Q} = \\dfrac{${show(W)}}{${show(Qh)}} ${approx(eta, 3)} ${qty(eta, "%", 3)}$。`,
        ),
        t("A figure between 20% and 45%, as for real engines. ✓", "结果在 20%～45% 之间，与实际热机相符。✓"),
      ),
    });
  },
};

const engineBank: readonly Situation[] = [
  {
    q: t("Where does most of the energy lost by a car engine go?", "汽车发动机损失的能量大部分到哪里去了？"),
    a: t("Carried away by the hot exhaust gas", "被高温废气带走"),
    wrong: [
      { text: t("It is destroyed", "被消灭了"), why: t("Energy is never destroyed.", "能量不会消灭。") },
      {
        text: t("It turns into the fuel's chemical energy", "转化为燃料的化学能"),
        why: t("Burnt fuel does not reform.", "燃烧后的燃料不会复原。"),
      },
    ],
    reason: t(
      "**Carried away by the hot exhaust gas**, with some lost through cooling and friction.",
      "**被高温废气带走**，还有一部分因散热和摩擦而损失。",
    ),
  },
  {
    q: t("Can a heat engine's efficiency reach 100%?", "热机的效率能达到 100% 吗？"),
    a: t("No; some energy is always lost", "不能，总有能量损失"),
    wrong: [
      {
        text: t("Yes, with good enough engineering", "能，只要技术足够好"),
        why: t("Exhaust heat and friction can never be removed entirely.", "废气带走的热和摩擦永远无法完全消除。"),
      },
      {
        text: t("Yes, diesel engines already do", "能，柴油机已经做到了"),
        why: t("Diesels reach about 45% at most.", "柴油机最多约 45%。"),
      },
    ],
    reason: t("**No; some energy is always lost.**", "**不能，总有能量损失。**"),
  },
  {
    q: t("Which raises a heat engine's efficiency?", "下列哪种做法能提高热机效率？"),
    a: t("Burning the fuel more completely and reducing friction", "使燃料充分燃烧、减小摩擦"),
    wrong: [
      {
        text: t("Using a fuel of higher heat value", "换用热值更大的燃料"),
        why: t("Heat value changes the heat available, not the share used.", "热值改变的是可用热量，不是利用的比例。"),
      },
      {
        text: t("Running the engine for longer", "让发动机工作更长时间"),
        why: t("Time changes the total work, not the share.", "时间改变的是总功，不是比例。"),
      },
    ],
    reason: t(
      "More heat released and less lost: **burning the fuel more completely and reducing friction**.",
      "放出更多热量、损失更少：**使燃料充分燃烧、减小摩擦**。",
    ),
  },
  {
    q: t("Engine A is more efficient than engine B. Which must be true?", "热机甲的效率比乙高。下列说法一定正确的是？"),
    a: t("For the same work, A burns less fuel", "做相同的有用功，甲消耗的燃料少"),
    wrong: [
      { text: t("A has more power", "甲的功率大"), why: t("Efficiency and power are different.", "效率和功率是两回事。") },
      { text: t("A does more work", "甲做的功多"), why: t("That also depends on how much fuel it burns.", "这还取决于它烧了多少燃料。") },
    ],
    reason: t(
      "A larger share of the fuel's heat is useful: **for the same work, A burns less fuel**.",
      "燃料放出的热量中有用的比例大：**做相同的有用功，甲消耗的燃料少**。",
    ),
  },
  {
    q: t("Why are diesel engines usually more efficient than petrol engines?", "柴油机的效率为什么通常比汽油机高？"),
    a: t("They compress more, so the gas is hotter and does more work", "压缩程度更大，燃气温度更高，做功更多"),
    wrong: [
      {
        text: t("Diesel has a much higher heat value", "柴油的热值大得多"),
        why: t("Their heat values are close; efficiency is about the share used.", "两者热值相近；效率是利用的比例。"),
      },
      { text: t("They have no exhaust", "柴油机没有废气"), why: t("They have exhaust too.", "柴油机也有废气。") },
    ],
    reason: t("**They compress more, so the gas is hotter and does more work.**", "**压缩程度更大，燃气温度更高，做功更多。**"),
  },
  {
    q: t(
      "Some power stations use exhaust heat to warm nearby homes. What does this do?",
      "有的电厂用废气余热给附近居民供暖。这样做有什么作用？",
    ),
    a: t("It raises the share of the fuel's energy that is used", "提高了燃料能量的利用率"),
    wrong: [
      {
        text: t("It raises the fuel's heat value", "提高了燃料的热值"),
        why: t("Heat value is fixed by the fuel.", "热值由燃料决定，不变。"),
      },
      {
        text: t("It creates more energy", "创造了更多能量"),
        why: t("It uses energy that would be wasted.", "它利用的是本来会浪费的能量。"),
      },
    ],
    reason: t(
      "Using the waste heat: **it raises the share of the fuel's energy that is used**.",
      "利用了余热：**提高了燃料能量的利用率**。",
    ),
  },
  {
    q: t("What harm do heat engines do to the environment?", "热机对环境有什么危害？"),
    a: t("Exhaust gases pollute the air, and engines make noise", "废气污染大气，还产生噪声"),
    wrong: [
      { text: t("None at all", "没有危害"), why: t("Exhaust and noise are well-known harms.", "废气和噪声都是公认的危害。") },
      { text: t("They cool the air", "使空气变冷"), why: t("They give out heat, warming the air.", "它们放出热量，使空气变热。") },
    ],
    reason: t("**Exhaust gases pollute the air, and engines make noise.**", "**废气污染大气，还产生噪声。**"),
  },
  {
    q: t("Lubricating oil is added to an engine. How does this help its efficiency?", "给发动机加润滑油，对效率有什么影响？"),
    a: t("Less friction loss, so efficiency rises", "减小摩擦损失，效率提高"),
    wrong: [
      {
        text: t("Oil burns and adds heat", "润滑油燃烧增加热量"),
        why: t("It lubricates; it is not meant to burn.", "它起润滑作用，不是用来燃烧的。"),
      },
      { text: t("It makes no difference", "没有影响"), why: t("Friction losses fall.", "摩擦损失减少了。") },
    ],
    reason: t("**Less friction loss, so efficiency rises.**", "**减小摩擦损失，效率提高。**"),
  },
  {
    q: t("A car's efficiency is 25%. What does that mean?", "某汽车发动机的效率是 25%，表示什么？"),
    a: t("A quarter of the fuel's heat becomes useful work", "燃料完全燃烧放出的热量中有四分之一转化为有用功"),
    wrong: [
      {
        text: t("It uses a quarter of its fuel", "它只用了四分之一的燃料"),
        why: t("It burns all its fuel; only a share becomes work.", "燃料都烧了，只有一部分转化为有用功。"),
      },
      {
        text: t("It runs a quarter of the time", "它四分之一的时间在工作"),
        why: t("Efficiency is a share of energy, not time.", "效率是能量的比例，不是时间的比例。"),
      },
    ],
    reason: t("**A quarter of the fuel's heat becomes useful work.**", "**燃料完全燃烧放出的热量中有四分之一转化为有用功。**"),
  },
  {
    q: t(
      "Using the same engine, doing more work with more fuel. Does its efficiency necessarily rise?",
      "同一台热机，烧更多的燃料做了更多的功，效率一定提高吗？",
    ),
    a: t("Not necessarily; it is the ratio that counts", "不一定，要看两者的比值"),
    wrong: [
      {
        text: t("Yes, more work means higher efficiency", "一定提高，做功多效率高"),
        why: t("More fuel was burned too.", "燃料也烧得更多。"),
      },
      { text: t("No, it must fall", "一定降低"), why: t("Only the ratio decides.", "只看比值。") },
    ],
    reason: t(
      "$\\eta = \\frac{W}{Q}$: **not necessarily; it is the ratio that counts**.",
      "$\\eta = \\frac{W}{Q}$：**不一定，要看两者的比值**。",
    ),
  },
];

const raiseEngineEff: KnowledgePointDef = {
  id: "raising-engine-efficiency",
  title: t("Raising engine efficiency", "提高热机效率"),
  explanation: t(
    `In a heat engine, much of the fuel's energy is lost: in **hot exhaust gas** (the most), in cooling, in **friction**, and in fuel that does not burn completely. To raise the efficiency:

- burn the fuel **completely**;
- reduce **friction** with lubrication;
- make use of the **waste heat**, such as warming homes with a power station's exhaust.

A fuel's heat value, the time the engine runs or the total work do not set the efficiency; only the share of the heat that becomes useful work does. Heat engines also pollute the air and make noise.

> **Watch out.** Efficiency is a share, not an amount: it is never 100%.`,
    `热机工作时，燃料的能量大量损失：**废气带走**（最多）、散热、**摩擦**、燃料未完全燃烧。提高热机效率的办法：

- 使燃料**充分燃烧**；
- 用润滑减小**摩擦**；
- 利用**废气的余热**，如用电厂的余热供暖。

燃料的热值、工作时间、做功多少都不决定效率；只有转化为有用功的比例才决定效率。热机还会污染大气、产生噪声。

> **注意。** 效率是比例，不是数量；它永远达不到 100%。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      engineBank,
      t(
        "Efficiency rises by losing less: complete burning, less friction, using waste heat.",
        "减少损失提高效率：充分燃烧、减小摩擦、利用余热。",
      ),
    ),
};

/** engineEfficiencyMiddle teaches the efficiency of stoves and engines and how to raise it. */
export const engineEfficiencyMiddle: TopicDef = {
  id: "engine-efficiency-middle",
  title: t("Efficiency of Heat Engines", "热机的效率"),
  summary: t(
    "Find the efficiency of heating water with fuel and of an engine, and say where energy is lost and how to raise efficiency.",
    "求燃料加热水的效率和热机的效率，说出能量损失的去向和提高效率的方法。",
  ),
  strand: "thermal",
  prerequisites: ["heat-value-middle", "heat-engines-middle"],
  encompasses: [{ topic: "heat-value-middle", weight: 0.3 }],
  intro: t(
    `A car burns a tank of petrol, but only about a quarter of its energy turns the wheels. The rest leaves in hot exhaust, warms the radiator, and goes into friction. The useful share is the engine's **efficiency**.

The same idea applies to a gas stove heating water: only part of the gas's heat warms the water.

In this lesson we compute the efficiency of stoves and engines, see where the energy goes, and how efficiency can be raised.`,
    `汽车烧完一箱汽油，但只有大约四分之一的能量用来驱动车轮，其余的被高温废气带走、使水箱变热、克服摩擦。有用的那一部分所占的比例就是热机的**效率**。

燃气灶烧水也是一样：天然气放出的热量只有一部分被水吸收。

这节课计算炉子和热机的效率，看看能量到哪里去了，以及怎样提高效率。`,
  ),
  knowledgePoints: [heatingWater, engineEff, raiseEngineEff],
};

// Conservation of energy

const convertCats = {
  chem: {
    name: t("chemical → internal", "化学能转化为内能"),
    not: t("Name the energy that is used up first, then the energy that appears.", "先找消耗的能量，再找得到的能量。"),
  },
  elecMech: {
    name: t("electrical → mechanical", "电能转化为机械能"),
    not: t("Name the energy that is used up first, then the energy that appears.", "先找消耗的能量，再找得到的能量。"),
  },
  mechElec: {
    name: t("mechanical → electrical", "机械能转化为电能"),
    not: t("Name the energy that is used up first, then the energy that appears.", "先找消耗的能量，再找得到的能量。"),
  },
  lightElec: {
    name: t("light → electrical", "光能转化为电能"),
    not: t("Name the energy that is used up first, then the energy that appears.", "先找消耗的能量，再找得到的能量。"),
  },
} as const;

const convertCases: readonly Case<keyof typeof convertCats>[] = [
  {
    q: t("Coal burns in a stove. What is the main energy change?", "煤在炉中燃烧。主要的能量转化是什么？"),
    k: "chem",
    reason: t("Fuel burning: **chemical → internal**.", "燃料燃烧：**化学能转化为内能**。"),
  },
  {
    q: t("An electric fan turns. What is the main energy change?", "电风扇转动。主要的能量转化是什么？"),
    k: "elecMech",
    reason: t("A motor: **electrical → mechanical**.", "电动机：**电能转化为机械能**。"),
  },
  {
    q: t("A hydroelectric generator runs. What is the main energy change?", "水力发电机发电。主要的能量转化是什么？"),
    k: "mechElec",
    reason: t("Falling water turns the generator: **mechanical → electrical**.", "水流带动发电机：**机械能转化为电能**。"),
  },
  {
    q: t(
      "A solar panel charges a battery. What is the main energy change in the panel?",
      "太阳能电池板给电池充电。电池板中主要的能量转化是什么？",
    ),
    k: "lightElec",
    reason: t("**light → electrical**.", "**光能转化为电能**。"),
  },
  {
    q: t("Natural gas burns on a cooker. What is the main energy change?", "天然气在灶上燃烧。主要的能量转化是什么？"),
    k: "chem",
    reason: t("Fuel burning: **chemical → internal**.", "燃料燃烧：**化学能转化为内能**。"),
  },
  {
    q: t("A wind turbine makes electricity. What is the main energy change?", "风力发电机发电。主要的能量转化是什么？"),
    k: "mechElec",
    reason: t("Moving air turns the blades: **mechanical → electrical**.", "风带动叶片转动：**机械能转化为电能**。"),
  },
  {
    q: t(
      "An electric car's motor drives it forward. What is the main energy change?",
      "电动汽车的电动机驱动汽车前进。主要的能量转化是什么？",
    ),
    k: "elecMech",
    reason: t("**electrical → mechanical**.", "**电能转化为机械能**。"),
  },
  {
    q: t(
      "A solar-powered calculator works in the light. What is the main energy change in its cell?",
      "太阳能计算器在光下工作。电池中主要的能量转化是什么？",
    ),
    k: "lightElec",
    reason: t("**light → electrical**.", "**光能转化为电能**。"),
  },
  {
    q: t("A candle burns. What is the main energy change?", "蜡烛燃烧。主要的能量转化是什么？"),
    k: "chem",
    reason: t("Wax burning: **chemical → internal**.", "蜡燃烧：**化学能转化为内能**。"),
  },
  {
    q: t(
      "A bicycle dynamo lights a lamp as the wheel turns. What is the main energy change in the dynamo?",
      "自行车车轮转动带动发电机点亮车灯。发电机中主要的能量转化是什么？",
    ),
    k: "mechElec",
    reason: t("**mechanical → electrical**.", "**机械能转化为电能**。"),
  },
  {
    q: t("An electric drill turns its bit. What is the main energy change?", "电钻带动钻头转动。主要的能量转化是什么？"),
    k: "elecMech",
    reason: t("**electrical → mechanical**.", "**电能转化为机械能**。"),
  },
  {
    q: t("A photovoltaic power station feeds the grid. What is the main energy change?", "光伏电站向电网供电。主要的能量转化是什么？"),
    k: "lightElec",
    reason: t("**light → electrical**.", "**光能转化为电能**。"),
  },
];

const conversions: KnowledgePointDef = {
  id: "energy-conversions",
  title: t("Energy conversions", "能量的转化"),
  explanation: t(
    `Energy takes many forms: mechanical, internal, chemical, electrical, light, nuclear. Devices turn one into another:

- burning fuel: chemical → internal;
- motors: electrical → mechanical;
- generators: mechanical → electrical;
- solar cells: light → electrical.

To name a conversion, find the energy that is **used up** and the energy that **appears**.

> **Watch out.** Name them in order: the energy consumed turns into the energy obtained.`,
    `能量有多种形式：机械能、内能、化学能、电能、光能、核能等。各种装置把一种能量转化为另一种：

- 燃料燃烧：化学能转化为内能；
- 电动机：电能转化为机械能；
- 发电机：机械能转化为电能；
- 太阳能电池：光能转化为电能。

判断能量转化，先找**消耗**的能量，再找**得到**的能量。

> **注意。** 顺序不能颠倒：是消耗的能量转化为得到的能量。`,
  ),
  generate: (rng) =>
    classify(rng, convertCats, convertCases, t("The energy used up turns into the energy that appears.", "消耗的能量转化为得到的能量。")),
};

const consBank: readonly Situation[] = [
  {
    q: t("What does the law of conservation of energy say?", "能量守恒定律的内容是什么？"),
    a: t(
      "Energy is neither created nor destroyed; it only changes form or moves, and the total stays the same",
      "能量既不会凭空产生，也不会凭空消失，只会转化或转移，总量保持不变",
    ),
    wrong: [
      {
        text: t("Mechanical energy is always conserved", "机械能总是守恒的"),
        why: t("Friction turns mechanical energy into internal energy.", "摩擦会使机械能转化为内能。"),
      },
      {
        text: t("Energy can be used up and disappear", "能量用完就消失了"),
        why: t("It changes form; the total is unchanged.", "它只是转化了形式，总量不变。"),
      },
    ],
    reason: t(
      "**Energy is neither created nor destroyed; it only changes form or moves, and the total stays the same.**",
      "**能量既不会凭空产生，也不会凭空消失，只会转化或转移，总量保持不变。**",
    ),
  },
  {
    q: t("Why can no perpetual motion machine work?", "为什么永动机不可能制成？"),
    a: t("It would create energy from nothing, against conservation of energy", "它违背能量守恒定律，要凭空产生能量"),
    wrong: [
      { text: t("No one has tried hard enough", "人们还没有足够努力"), why: t("It is impossible in principle.", "原理上就不可能。") },
      {
        text: t("Materials are not strong enough", "材料不够结实"),
        why: t("Better materials cannot create energy.", "更好的材料也不能凭空产生能量。"),
      },
    ],
    reason: t("**It would create energy from nothing, against conservation of energy.**", "**它违背能量守恒定律，要凭空产生能量。**"),
  },
  {
    q: t("If energy is conserved, why must we save energy?", "既然能量守恒，为什么还要节约能源？"),
    a: t("Energy spreads out into forms we cannot easily use again", "能量转化后变成难以再利用的形式"),
    wrong: [
      { text: t("Because energy disappears", "因为能量会消失"), why: t("Energy is never destroyed.", "能量不会消失。") },
      { text: t("We need not save energy", "不需要节约能源"), why: t("Usable energy does run short.", "可利用的能源会越来越少。") },
    ],
    reason: t(
      "Energy transfer has a direction: **energy spreads out into forms we cannot easily use again**.",
      "能量的转化和转移有方向性：**能量转化后变成难以再利用的形式**。",
    ),
  },
  {
    q: t("A ball rolls on a carpet and stops. Where did its kinetic energy go?", "小球在地毯上滚动后停下。它的动能到哪里去了？"),
    a: t("It became internal energy of the ball, carpet and air", "转化为球、地毯和空气的内能"),
    wrong: [
      { text: t("It disappeared", "消失了"), why: t("Energy is never destroyed.", "能量不会消失。") },
      { text: t("It became potential energy", "转化为势能"), why: t("The ball did not rise.", "小球并没有升高。") },
    ],
    reason: t("Friction: **it became internal energy of the ball, carpet and air**.", "摩擦：**转化为球、地毯和空气的内能**。"),
  },
  {
    q: t("Can heat flow by itself from a cold body to a hot one?", "热量能自发地从低温物体传给高温物体吗？"),
    a: t("No; by itself it flows only from hot to cold", "不能，热量只能自发地从高温物体传给低温物体"),
    wrong: [
      {
        text: t("Yes, whenever they touch", "能，只要接触就行"),
        why: t("Heat flows by itself only from hot to cold.", "热量只会自发地从高温传向低温。"),
      },
      {
        text: t("Yes, if the cold body is larger", "能，只要低温物体更大"),
        why: t("Size does not reverse the direction.", "大小不能改变方向。"),
      },
    ],
    reason: t(
      "Energy transfer has a direction: **no; by itself it flows only from hot to cold**.",
      "能量的转移有方向性：**不能，热量只能自发地从高温物体传给低温物体**。",
    ),
  },
  {
    q: t(
      "An electric kettle takes in 2×10⁵ J of electrical energy, and the water absorbs 1.6×10⁵ J. Where is the rest?",
      "电水壶消耗了 2×10⁵ J 电能，水吸收了 1.6×10⁵ J。其余的能量去了哪里？",
    ),
    a: t("It warmed the kettle and the air", "使水壶和空气变热了"),
    wrong: [
      { text: t("It was destroyed", "被消灭了"), why: t("Energy is not destroyed.", "能量不会消灭。") },
      {
        text: t("It went back into the socket", "流回了插座"),
        why: t("It was turned into internal energy here.", "它在这里转化成了内能。"),
      },
    ],
    reason: t("The total is conserved: **it warmed the kettle and the air**.", "能量总量守恒：**使水壶和空气变热了**。"),
  },
  {
    q: t("Which statement about energy is right?", "关于能量，下列说法正确的是？"),
    a: t("A machine can never put out more energy than it takes in", "机器输出的能量不可能大于输入的能量"),
    wrong: [
      {
        text: t("A good machine can create energy", "好的机器能创造能量"),
        why: t("No machine creates energy.", "任何机器都不能创造能量。"),
      },
      { text: t("Energy is lost forever in friction", "摩擦使能量永远消失"), why: t("It becomes internal energy.", "它变成了内能。") },
    ],
    reason: t("**A machine can never put out more energy than it takes in.**", "**机器输出的能量不可能大于输入的能量。**"),
  },
  {
    q: t(
      "A swing slowly comes to rest if no one pushes it. Does this break conservation of energy?",
      "秋千没人推会慢慢停下。这违背能量守恒定律吗？",
    ),
    a: t("No; its mechanical energy turns into internal energy", "不违背，机械能转化成了内能"),
    wrong: [
      {
        text: t("Yes, energy is lost", "违背，能量减少了"),
        why: t("The total, internal energy included, is unchanged.", "包括内能在内的总量不变。"),
      },
      { text: t("Yes, energy is created", "违背，产生了能量"), why: t("Nothing is created.", "没有产生能量。") },
    ],
    reason: t("**No; its mechanical energy turns into internal energy.**", "**不违背，机械能转化成了内能。**"),
  },
  {
    q: t("Where does the energy of fossil fuels like coal and oil come from originally?", "煤、石油等化石燃料的能量最初来自哪里？"),
    a: t("The Sun", "太阳"),
    wrong: [
      {
        text: t("The Earth's core", "地心"),
        why: t("Ancient plants stored sunlight as chemical energy.", "远古植物把太阳能储存为化学能。"),
      },
      { text: t("The Moon", "月球"), why: t("The Moon gives no such energy.", "月球不提供这种能量。") },
    ],
    reason: t("Ancient plants stored sunlight: **the Sun**.", "远古植物储存了太阳能：**太阳**。"),
  },
  {
    q: t(
      "A claimed engine puts out 120 J of work for each 100 J of fuel energy. What do you conclude?",
      "有人声称某发动机每消耗 100 J 燃料能量就输出 120 J 的功。你怎么看？",
    ),
    a: t("It is impossible; it would create energy", "不可能，这要凭空产生能量"),
    wrong: [
      {
        text: t("It is very efficient", "它效率很高"),
        why: t("Efficiency above 100% breaks conservation of energy.", "效率超过 100% 违背能量守恒。"),
      },
      { text: t("It is possible with a good design", "设计得好就有可能"), why: t("No design creates energy.", "任何设计都不能产生能量。") },
    ],
    reason: t("**It is impossible; it would create energy.**", "**不可能，这要凭空产生能量。**"),
  },
];

const conservation: KnowledgePointDef = {
  id: "conservation-of-energy",
  title: t("The law of conservation of energy", "能量守恒定律"),
  explanation: t(
    `**Energy is neither created nor destroyed.** It only changes from one form to another, or moves from one body to another, and the total stays the same.

So no machine can put out more energy than it takes in, and a **perpetual motion machine** is impossible. When a swing stops, its mechanical energy has not vanished; it has become internal energy.

Yet energy changes have a **direction**: heat flows by itself only from hot to cold, and energy spread out as warmth is hard to use again. That is why we must still save energy.

> **Watch out.** Mechanical energy can decrease; total energy never does.`,
    `**能量既不会凭空产生，也不会凭空消失**，它只会从一种形式转化为其他形式，或者从一个物体转移到其他物体，而在转化和转移的过程中，能量的总量保持不变。

所以任何机器输出的能量都不会多于输入的能量，**永动机**不可能制成。秋千停下时，机械能没有消失，而是转化成了内能。

但能量的转化和转移是有**方向性**的：热量只能自发地从高温物体传给低温物体，散失到周围的内能很难再利用。所以我们仍然要节约能源。

> **注意。** 机械能可以减少，但能量的总量不会减少。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      consBank,
      t("Energy is conserved: it changes form or moves, but the total stays the same.", "能量守恒：只会转化或转移，总量不变。"),
    ),
};

const tcCats = {
  transfer: {
    name: t("a transfer: the same form moves", "能量的转移：同种能量从一处到另一处"),
    not: t("Ask whether the energy changes its form on the way.", "看能量的形式是否改变。"),
  },
  conversion: {
    name: t("a conversion: the form changes", "能量的转化：能量的形式改变"),
    not: t("Ask whether the energy changes its form on the way.", "看能量的形式是否改变。"),
  },
} as const;

const tcCases: readonly Case<keyof typeof tcCats>[] = [
  {
    q: t("A hot-water bottle warms your hands. Is this a transfer or a conversion of energy?", "热水袋暖手。这是能量的转移还是转化？"),
    k: "transfer",
    reason: t("Internal energy moves from bottle to hands: **a transfer**.", "内能从热水袋到手：**能量的转移**。"),
  },
  {
    q: t("Rubbing your hands warms them. Is this a transfer or a conversion of energy?", "搓手取暖。这是能量的转移还是转化？"),
    k: "conversion",
    reason: t("Mechanical becomes internal: **a conversion**.", "机械能变为内能：**能量的转化**。"),
  },
  {
    q: t(
      "A moving cue ball hits another ball, which moves off. Is this a transfer or a conversion?",
      "运动的母球撞击另一个球，使它运动。这是能量的转移还是转化？",
    ),
    k: "transfer",
    reason: t("Kinetic energy moves from ball to ball: **a transfer**.", "动能从一个球到另一个球：**能量的转移**。"),
  },
  {
    q: t("A light bulb glows. Is this a transfer or a conversion of energy?", "电灯发光。这是能量的转移还是转化？"),
    k: "conversion",
    reason: t("Electrical becomes light and internal: **a conversion**.", "电能变为光能和内能：**能量的转化**。"),
  },
  {
    q: t("A spoon in hot soup gets hot. Is this a transfer or a conversion?", "汤勺放在热汤里变热。这是能量的转移还是转化？"),
    k: "transfer",
    reason: t("Internal energy moves from soup to spoon: **a transfer**.", "内能从汤到汤勺：**能量的转移**。"),
  },
  {
    q: t("A falling apple speeds up. Is this a transfer or a conversion?", "下落的苹果越来越快。这是能量的转移还是转化？"),
    k: "conversion",
    reason: t("Potential becomes kinetic: **a conversion**.", "势能变为动能：**能量的转化**。"),
  },
  {
    q: t(
      "Ice in a drink melts as the drink cools. Is this a transfer or a conversion?",
      "饮料中的冰块熔化，饮料变凉。这是能量的转移还是转化？",
    ),
    k: "transfer",
    reason: t("Internal energy moves from drink to ice: **a transfer**.", "内能从饮料到冰块：**能量的转移**。"),
  },
  {
    q: t("A battery lights a torch. Is this a transfer or a conversion?", "电池使手电筒发光。这是能量的转移还是转化？"),
    k: "conversion",
    reason: t("Chemical becomes electrical, then light: **a conversion**.", "化学能变为电能，再变为光能：**能量的转化**。"),
  },
  {
    q: t("Wind blows a sailing boat along. Is this a transfer or a conversion?", "风吹动帆船前进。这是能量的转移还是转化？"),
    k: "transfer",
    reason: t("Kinetic energy passes from air to boat: **a transfer**.", "动能从空气到船：**能量的转移**。"),
  },
  {
    q: t("Fuel burns in a rocket. Is this a transfer or a conversion?", "燃料在火箭中燃烧。这是能量的转移还是转化？"),
    k: "conversion",
    reason: t("Chemical becomes internal: **a conversion**.", "化学能变为内能：**能量的转化**。"),
  },
  {
    q: t(
      "Sunshine warms a stone. Is this a transfer or a conversion, taking the Sun's heat as internal energy?",
      "阳光把石头晒热（把太阳的热看作内能）。这是能量的转移还是转化？",
    ),
    k: "transfer",
    reason: t("Heat passes from the hot Sun to the stone: **a transfer**.", "热从高温的太阳传给石头：**能量的转移**。"),
  },
  {
    q: t(
      "A brake pad gets hot as a bicycle slows. Is this a transfer or a conversion?",
      "自行车刹车时刹车片变热。这是能量的转移还是转化？",
    ),
    k: "conversion",
    reason: t("Kinetic becomes internal: **a conversion**.", "动能变为内能：**能量的转化**。"),
  },
];

const transferOrConversion: KnowledgePointDef = {
  id: "transfer-or-conversion",
  title: t("Transfer or conversion?", "能量的转移和转化"),
  explanation: t(
    `Energy can change in two ways:

- **transfer**: the same form moves from one body to another, as heat from soup to a spoon, or motion from one ball to another;
- **conversion**: it changes form, as chemical to internal in a flame, or kinetic to internal in brakes.

Both obey conservation: the total stays the same.

> **Watch out.** Heat transfer is a transfer of internal energy; doing work usually converts energy.`,
    `能量的变化有两种情况：

- **转移**：同种形式的能量从一个物体到另一个物体，如热从汤传到汤勺、运动从一个球传给另一个球；
- **转化**：能量的形式改变，如燃烧时化学能转化为内能，刹车时动能转化为内能。

两者都遵守能量守恒：总量不变。

> **注意。** 热传递是内能的转移；做功通常是能量的转化。`,
  ),
  generate: (rng) =>
    classify(rng, tcCats, tcCases, t("Same form moving: transfer; form changing: conversion.", "形式不变是转移，形式改变是转化。")),
};

/** conservationOfEnergyMiddle teaches energy conversions, transfer against conversion, and the conservation of energy. */
export const conservationOfEnergyMiddle: TopicDef = {
  id: "conservation-of-energy-middle",
  title: t("Conversion and Conservation of Energy", "能量的转化和守恒"),
  summary: t(
    "Name energy conversions, tell transfer from conversion, and use the law of conservation of energy.",
    "说出能量的转化，区分能量的转移和转化，运用能量守恒定律。",
  ),
  strand: "thermal",
  prerequisites: ["engine-efficiency-middle", "mechanical-energy-middle"],
  encompasses: [],
  intro: t(
    `Sunlight grows plants; plants become coal; coal burns in a power station; electricity drives a train; the train's brakes warm the rails. At every step energy changes form or moves, but none is ever made or lost.

This is the **law of conservation of energy**, one of the deepest laws of physics, and the reason a perpetual motion machine can never work.

In this lesson we name energy conversions, tell them from transfers, and use the law of conservation.`,
    `阳光使植物生长，植物变成煤，煤在电厂燃烧，电能驱动列车，列车刹车使铁轨变热。每一步能量都在转化或转移，但从未凭空产生或消失。

这就是**能量守恒定律**，是物理学中最基本的定律之一，也是永动机不可能制成的原因。

这节课说出能量的转化，区分转化和转移，并运用能量守恒定律。`,
  ),
  knowledgePoints: [conversions, transferOrConversion, conservation],
};
