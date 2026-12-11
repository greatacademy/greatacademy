import type { KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import {
  type FreeBodyDistractor,
  type FreeBodyForce,
  freeBodyProblem,
  type Scene,
  slopeScene,
  stringsScene,
  tableScene,
} from "@ga/subject-physics";

/** label names a force in both locales, for the list a learner names arrows from. */
const label = (symbol: string, en: string, zh: string) => ({ symbol, name: t(en, zh) });

const W = label("W", "weight", "重力");
const N = label("N", "normal force", "支持力");
const f = label("f", "friction", "摩擦力");
const P = label("P", "push", "推力");
const T = label("T", "tension in the rope", "绳的拉力");
const F = label("F", "force of motion", "运动的力");

const why = {
  motion: t(
    "There is no force of motion: a moving body keeps moving by itself, and a force changes its motion rather than keeping it up.",
    "并不存在“运动的力”：运动的物体靠惯性继续运动，力改变物体的运动，而不是维持运动。",
  ),
  smooth: t("The surface is smooth, so no friction acts on the body.", "接触面光滑，物体不受摩擦力。"),
  noSideways: t(
    "Nothing pushes or pulls the body sideways and it is not sliding, so no friction acts on it.",
    "没有力沿水平方向推或拉物体，物体也没有滑动，所以它不受摩擦力。",
  ),
  ceiling: t(
    "The ceiling pulls on the strings, not on the block: the block feels only the pulls of the strings tied to it and its weight.",
    "天花板拉的是绳，而不是木块：木块只受系在它上面的绳的拉力和自身的重力。",
  ),
  below: t("Nothing touches the block from below, so there is no normal force on it.", "木块下面没有东西和它接触，所以它不受支持力。"),
} satisfies Record<string, Text>;

/** howTo is what every problem asks of the drawing. */
const howTo = t(
  "Draw each force on it as an arrow from the dot and name it from the list; draw only the forces that act on it, and make the arrows of equal forces the same length and of a larger force longer.",
  "从圆点画出它受到的每个力的箭头，并从列表中给它命名；只画作用在它上面的力，相等的力箭头一样长，较大的力箭头更长。",
);

/** Case is one situation of a knowledge point: what happens, its scene, its forces, its distractors and why the forces are so. */
interface Case {
  readonly en: string;
  readonly zh: string;
  readonly scene: Scene;
  readonly alt: Text;
  readonly forces: readonly FreeBodyForce[];
  readonly distractors: readonly FreeBodyDistractor[];
  readonly equal?: readonly (readonly [string, string])[];
  readonly longer?: readonly (readonly [string, string])[];
  readonly solution: Text;
  /** surface is what the body rests on, in both locales, such as the floor; none for a hanging body. */
  readonly surface?: readonly [string, string];
}

/** sources are what exerts each force, in both locales, the forces of a surface aside. */
const sources: Readonly<Record<string, readonly [string, string]>> = {
  W: ["the Earth", "地球"],
  P: ["the hand", "手"],
  T: ["the rope", "绳"],
  "T₁": ["the left string", "左边的绳"],
  "T₂": ["the right string", "右边的绳"],
};

/** checkOf checks a diagram by what exerts each force: every force has a source, and nothing else touches the body. */
function checkOf(c: Case): Text {
  const from = (symbol: string): readonly [string, string] => sources[symbol] ?? c.surface ?? ["the surface", "接触面"];
  const tex = (symbol: string) => `$${symbol.replace("₁", "_1").replace("₂", "_2")}$`;
  const en = c.forces.map((x) => `${tex(x.symbol)} from ${from(x.symbol)[0]}`).join(", ");
  const zh = c.forces.map((x) => `${tex(x.symbol)} 来自${from(x.symbol)[1]}`).join("，");
  return t(
    `**Check.** Each force has something that exerts it: ${en}; and nothing else touches the body.`,
    `**检验。** 每个力都有施力物体：${zh}；没有别的东西与物体接触。`,
  );
}

/** problemOf builds the problem of a case. */
const problemOf = (c: Case) => {
  const check = checkOf(c);
  return freeBodyProblem({
    prompt: t(`${c.en} ${howTo.en}`, `${c.zh}${howTo["zh-CN"]}`),
    scene: c.scene,
    alt: c.alt,
    forces: c.forces,
    distractors: c.distractors,
    ...(c.equal && { equal: c.equal }),
    ...(c.longer && { longer: c.longer }),
    solution: t(`${c.solution.en}\n\n${check.en}`, `${c.solution["zh-CN"]}\n\n${check["zh-CN"]}`),
  });
};

const rad = (a: number) => (a * Math.PI) / 180;

// ── A block on a level table ──────────────────────────────────────────────────────────────────────────────────────────

const onTable = (
  en: string,
  zh: string,
  moving?: "right" | "left",
  rope?: number,
): { scene: Scene; alt: Text; surface: readonly [string, string] } => ({
  surface: en.includes("ice") ? ["the ice", "冰面"] : ["the floor", "地面"],
  scene: tableScene("m", { ...(moving && { moving }), ...(rope !== undefined && { rope }) }),
  alt: t(
    `A box m on a level floor${rope !== undefined ? ", a rope tied to it" : ""}${moving ? `, moving to the ${moving}` : ""}: ${en}`,
    `水平地面上的箱子 m${rope !== undefined ? "，系着一根绳" : ""}${moving ? `，向${moving === "right" ? "右" : "左"}运动` : ""}：${zh}`,
  ),
});

const weightAndNormal = t(
  "The Earth pulls the box down with its weight $W$; the floor pushes it up with the normal force $N$, at right angles to the floor.",
  "地球以重力 $W$ 把箱子向下拉；地面以支持力 $N$ 把它向上推，方向垂直于地面。",
);

const tableCases: readonly Case[] = [
  {
    en: "A box rests on a level floor.",
    zh: "一只箱子静止在水平地面上。",
    ...onTable("at rest", "静止"),
    forces: [
      { ...W, angle: 270 },
      { ...N, angle: 90, turned: 270 },
    ],
    distractors: [
      { ...f, angle: 180, why: why.noSideways },
      { ...P, angle: 0 },
    ],
    equal: [["N", "W"]],
    solution: t(
      `${weightAndNormal.en} Nothing pushes it sideways, so no friction acts. It stays at rest, so the forces balance: $N = W$, and their arrows are the same length.`,
      `${weightAndNormal["zh-CN"]}没有力沿水平方向推它，所以没有摩擦力。它保持静止，所以受力平衡：$N = W$，两个箭头一样长。`,
    ),
  },
  {
    en: "A box is pushed to the right across a rough floor at a steady speed.",
    zh: "一只箱子被水平向右推着，在粗糙地面上匀速运动。",
    ...onTable("pushed to the right at a steady speed", "被向右推着匀速运动", "right"),
    forces: [
      { ...W, angle: 270 },
      { ...N, angle: 90 },
      { ...P, angle: 0, size: 0.7 },
      { ...f, angle: 180, size: 0.7, reversed: true },
    ],
    distractors: [{ ...F, angle: 0, why: why.motion }],
    equal: [
      ["N", "W"],
      ["P", "f"],
    ],
    solution: t(
      `${weightAndNormal.en} The push $P$ acts to the right; friction $f$ opposes the sliding, so it acts to the left. The speed is steady, so the forces balance: $P = f$ and $N = W$.`,
      `${weightAndNormal["zh-CN"]}推力 $P$ 向右；摩擦力 $f$ 阻碍滑动，方向向左。箱子匀速运动，受力平衡：$P = f$，$N = W$。`,
    ),
  },
  {
    en: "A box is pushed to the left across a rough floor at a steady speed.",
    zh: "一只箱子被水平向左推着，在粗糙地面上匀速运动。",
    ...onTable("pushed to the left at a steady speed", "被向左推着匀速运动", "left"),
    forces: [
      { ...W, angle: 270 },
      { ...N, angle: 90 },
      { ...P, angle: 180, size: 0.6 },
      { ...f, angle: 0, size: 0.6, reversed: true },
    ],
    distractors: [{ ...F, angle: 180, why: why.motion }],
    equal: [
      ["N", "W"],
      ["P", "f"],
    ],
    solution: t(
      `${weightAndNormal.en} The push $P$ acts to the left; friction $f$ opposes the sliding, so it acts to the right. The speed is steady, so $P = f$ and $N = W$.`,
      `${weightAndNormal["zh-CN"]}推力 $P$ 向左；摩擦力 $f$ 阻碍滑动，方向向右。箱子匀速运动，所以 $P = f$，$N = W$。`,
    ),
  },
  {
    en: "A box is pushed to the right across a rough floor and is speeding up.",
    zh: "一只箱子被水平向右推着，在粗糙地面上加速运动。",
    ...onTable("pushed to the right, speeding up", "被向右推着加速运动", "right"),
    forces: [
      { ...W, angle: 270 },
      { ...N, angle: 90 },
      { ...P, angle: 0, size: 0.9 },
      { ...f, angle: 180, size: 0.5, reversed: true },
    ],
    distractors: [{ ...F, angle: 0, why: why.motion }],
    equal: [["N", "W"]],
    longer: [["P", "f"]],
    solution: t(
      `${weightAndNormal.en} The push $P$ acts to the right and friction $f$ to the left, against the sliding. The box speeds up to the right, so the resultant points right: $P$ is larger than $f$. Vertically it does not accelerate, so $N = W$.`,
      `${weightAndNormal["zh-CN"]}推力 $P$ 向右，摩擦力 $f$ 阻碍滑动，向左。箱子向右加速，合力向右：$P$ 大于 $f$。竖直方向没有加速度，所以 $N = W$。`,
    ),
  },
  {
    en: "A box was given a push to the right and is now sliding across a rough floor, slowing down; nothing pushes it any more.",
    zh: "一只箱子被向右推了一下，离手后在粗糙地面上向右滑行，越来越慢；已经没有东西推它了。",
    ...onTable("sliding to the right, slowing down", "向右滑行并减速", "right"),
    forces: [
      { ...W, angle: 270 },
      { ...N, angle: 90 },
      { ...f, angle: 180, size: 0.5, reversed: true },
    ],
    distractors: [
      { ...F, angle: 0, why: why.motion },
      { ...P, angle: 0, why: t("Nothing pushes the box once it has left the hand.", "箱子离手后就没有东西推它了。") },
    ],
    equal: [["N", "W"]],
    solution: t(
      `${weightAndNormal.en} Friction $f$ opposes the sliding, so it acts to the left, and it is the only horizontal force: that is why the box slows down. No force pushes it along; it keeps moving by itself.`,
      `${weightAndNormal["zh-CN"]}摩擦力 $f$ 阻碍滑动，方向向左，而且是唯一的水平方向的力：所以箱子越来越慢。没有力推着它前进，它是靠惯性继续运动的。`,
    ),
  },
  {
    en: "A box slides to the left across a rough floor after a kick, slowing down.",
    zh: "一只箱子被踢了一脚后，在粗糙地面上向左滑行，越来越慢。",
    ...onTable("sliding to the left, slowing down", "向左滑行并减速", "left"),
    forces: [
      { ...W, angle: 270 },
      { ...N, angle: 90 },
      { ...f, angle: 0, size: 0.45, reversed: true },
    ],
    distractors: [{ ...F, angle: 180, why: why.motion }],
    equal: [["N", "W"]],
    solution: t(
      `${weightAndNormal.en} Friction $f$ opposes the sliding to the left, so it acts to the right and slows the box down. The kick is over, and no force pushes it along.`,
      `${weightAndNormal["zh-CN"]}箱子向左滑动，摩擦力 $f$ 阻碍滑动，方向向右，使箱子减速。踢的力已经结束，没有力推着它前进。`,
    ),
  },
  {
    en: "A puck slides to the right across smooth ice at a steady speed.",
    zh: "一个冰球在光滑的冰面上向右匀速滑行。",
    ...onTable("a puck sliding to the right on smooth ice", "冰球在光滑冰面上向右滑行", "right"),
    forces: [
      { ...W, angle: 270 },
      { ...N, angle: 90 },
    ],
    distractors: [
      { ...F, angle: 0, why: why.motion },
      { ...f, angle: 180, why: why.smooth },
    ],
    equal: [["N", "W"]],
    solution: t(
      `Only two forces act: the weight $W$ down and the normal force $N$ of the ice up, equal. The ice is smooth, so there is no friction, and no force is needed to keep the puck moving: with no resultant it goes on at a steady speed.`,
      `只有两个力：向下的重力 $W$ 和冰面向上的支持力 $N$，二者相等。冰面光滑，没有摩擦力；冰球继续运动也不需要力：合力为零，它就保持匀速运动。`,
    ),
  },
  {
    en: "A box is pulled to the right across a rough floor at a steady speed by a horizontal rope.",
    zh: "一只箱子被一根水平的绳向右拉着，在粗糙地面上匀速运动。",
    ...onTable("pulled to the right by a horizontal rope at a steady speed", "被水平的绳向右拉着匀速运动", "right", 0),
    forces: [
      { ...W, angle: 270 },
      { ...N, angle: 90 },
      { ...T, angle: 0, size: 0.6 },
      { ...f, angle: 180, size: 0.6, reversed: true },
    ],
    distractors: [{ ...P, angle: 0 }],
    equal: [
      ["N", "W"],
      ["T", "f"],
    ],
    solution: t(
      `${weightAndNormal.en} The rope pulls along itself, to the right, with tension $T$; friction $f$ acts to the left, against the sliding. The speed is steady, so $T = f$ and $N = W$.`,
      `${weightAndNormal["zh-CN"]}绳沿着自身方向向右拉箱子，拉力为 $T$；摩擦力 $f$ 阻碍滑动，向左。箱子匀速运动，所以 $T = f$，$N = W$。`,
    ),
  },
  {
    en: "A rope pulls a heavy box at $30^{\\circ}$ above the horizontal to the right, but the box does not move on the rough floor.",
    zh: "一根绳斜向右上方、与水平方向成 $30^{\\circ}$ 角拉一只很重的箱子，但箱子在粗糙地面上没有动。",
    ...onTable("pulled by a rope at 30° above the horizontal, not moving", "被与水平成 30° 的绳拉着，没有动", undefined, 30),
    forces: [
      { ...W, angle: 270, size: 1.2 },
      { ...N, angle: 90, size: 1.2 - 0.8 * Math.sin(rad(30)) },
      { ...T, angle: 30, size: 0.8, turned: 0 },
      { ...f, angle: 180, size: 0.8 * Math.cos(rad(30)), reversed: true },
    ],
    distractors: [
      {
        ...F,
        angle: 0,
        why: t("The box does not move, and there is no force of motion anyway.", "箱子没有动；而且本来就不存在“运动的力”。"),
      },
    ],
    longer: [["W", "N"]],
    solution: t(
      `The weight $W$ acts down and the normal force $N$ up; the rope pulls along itself, $30^{\\circ}$ above the horizontal, with tension $T$. Its horizontal part would slide the box to the right, so static friction $f$ acts to the left and balances it. Its upward part takes some of the weight, so the floor pushes up less: $N$ is smaller than $W$.`,
      `重力 $W$ 向下，支持力 $N$ 向上；绳沿着自身方向、与水平成 $30^{\\circ}$ 角拉箱子，拉力为 $T$。它的水平分力有使箱子向右滑动的趋势，所以静摩擦力 $f$ 向左，与之平衡。它的竖直分力向上分担了一部分重力，所以地面的支持力较小：$N$ 小于 $W$。`,
    ),
  },
  {
    en: "A rope pulls a box at $40^{\\circ}$ above the horizontal to the left, and the box slides to the left across a rough floor at a steady speed.",
    zh: "一根绳斜向左上方、与水平方向成 $40^{\\circ}$ 角拉一只箱子，箱子在粗糙地面上向左匀速滑动。",
    ...onTable(
      "pulled to the left by a rope at 40° above the horizontal at a steady speed",
      "被与水平成 40° 的绳向左拉着匀速运动",
      "left",
      140,
    ),
    forces: [
      { ...W, angle: 270, size: 1.2 },
      { ...N, angle: 90, size: 1.2 - 0.7 * Math.sin(rad(40)) },
      { ...T, angle: 140, size: 0.7, turned: 180 },
      { ...f, angle: 0, size: 0.7 * Math.cos(rad(40)), reversed: true },
    ],
    distractors: [{ ...F, angle: 180, why: why.motion }],
    longer: [["W", "N"]],
    solution: t(
      `The weight $W$ acts down and the normal force $N$ up; the rope pulls along itself, up and to the left, with tension $T$. Friction $f$ opposes the sliding to the left, so it acts to the right. The rope's upward pull takes part of the weight, so $N$ is smaller than $W$.`,
      `重力 $W$ 向下，支持力 $N$ 向上；绳沿着自身方向向左上方拉箱子，拉力为 $T$。箱子向左滑动，摩擦力 $f$ 阻碍滑动，方向向右。绳向上的分力分担了一部分重力，所以 $N$ 小于 $W$。`,
    ),
  },
  {
    en: "A girl pushes a heavy box to the right with her hands, but the box does not move on the rough floor.",
    zh: "一个女孩用手向右推一只很重的箱子，但箱子在粗糙地面上没有动。",
    ...onTable("pushed to the right, not moving", "被向右推着，没有动"),
    forces: [
      { ...W, angle: 270 },
      { ...N, angle: 90 },
      { ...P, angle: 0, size: 0.5 },
      { ...f, angle: 180, size: 0.5, reversed: true },
    ],
    distractors: [{ ...T, angle: 0 }],
    equal: [
      ["N", "W"],
      ["P", "f"],
    ],
    solution: t(
      `${weightAndNormal.en} The push $P$ acts to the right. The box does not slide, but it would slide to the right without friction, so static friction $f$ acts to the left, as large as the push: $f = P$.`,
      `${weightAndNormal["zh-CN"]}推力 $P$ 向右。箱子没有滑动，但如果没有摩擦，它会向右滑动，所以静摩擦力 $f$ 向左，与推力一样大：$f = P$。`,
    ),
  },
  {
    en: "A sledge is pushed to the right across smooth ice and is speeding up.",
    zh: "一架雪橇被向右推着，在光滑的冰面上加速运动。",
    ...onTable("a sledge pushed to the right on smooth ice, speeding up", "雪橇在光滑冰面上被向右推着加速运动", "right"),
    forces: [
      { ...W, angle: 270 },
      { ...N, angle: 90 },
      { ...P, angle: 0, size: 0.6 },
    ],
    distractors: [
      { ...f, angle: 180, why: why.smooth },
      { ...F, angle: 0, why: why.motion },
    ],
    equal: [["N", "W"]],
    solution: t(
      `The Earth pulls the sledge down with its weight $W$; the ice pushes it up with the normal force $N$, at right angles to the ice. The push $P$ acts to the right, and the ice is smooth, so there is no friction: the push is the resultant, and it speeds the sledge up.`,
      `地球以重力 $W$ 把雪橇向下拉；冰面以支持力 $N$ 把它向上推，方向垂直于冰面。推力 $P$ 向右；冰面光滑，没有摩擦力：推力就是合力，使雪橇加速。`,
    ),
  },
];

const onATable: KnowledgePointDef = {
  id: "free-body-diagram-on-a-level-surface",
  title: t("Forces on a body on a level surface", "水平面上物体的受力"),
  explanation: t(
    `A **free-body diagram** shows one body alone, with every force on it drawn as an arrow from the body, pointing the way the force acts, and named. To draw one, go round what touches the body:

1. **Weight** $W$: always, straight down.
2. **Normal force** $N$: from each surface it rests on, at right angles to the surface, pushing away from it.
3. **Friction** $f$: from a rough surface along which it slides, or would slide, along the surface and against the sliding.
4. **Tension** $T$ along each rope or string tied to it, pulling away from the body; a **push** $P$ from each hand on it.

Nothing else acts. In particular there is no "force of motion": a moving body keeps moving by itself, and a force is needed only to change its motion. Then compare sizes: when the body does not accelerate, the forces balance in each direction, so opposite forces are equal and their arrows are the same length.

For a box pushed to the right at a steady speed, $W$ points down and $N$ up, equal; the push $P$ points right and friction $f$ left, equal, since the speed does not change.

> **Watch out.** Friction opposes the sliding, not the push: a box sliding to the right after a push feels friction to the left and nothing to the right.`,
    `**受力分析图**（示力图）只画一个物体，把它受到的每个力画成从物体出发、指向力的方向的箭头，并标出名称。画图时，按顺序找与物体接触的东西：

1. **重力** $W$：总是存在，竖直向下。
2. **支持力** $N$：来自它所放置的每个面，垂直于接触面，指向离开接触面的方向。
3. **摩擦力** $f$：来自它沿之滑动或有滑动趋势的粗糙面，沿接触面，与相对滑动（或滑动趋势）的方向相反。
4. **拉力** $T$：沿系在它上面的每根绳，背离物体；**推力** $P$：来自推它的手。

除此之外没有别的力。特别是，并不存在“运动的力”：运动的物体靠惯性继续运动，只有改变它的运动才需要力。然后比较大小：物体没有加速度时，各个方向上受力平衡，相反方向的力相等，箭头一样长。

一只箱子被向右推着匀速运动，$W$ 向下、$N$ 向上，二者相等；推力 $P$ 向右、摩擦力 $f$ 向左，因为速度不变，二者也相等。

> **注意。** 摩擦力阻碍的是相对滑动，而不是推力：箱子被推一下后向右滑行，只受向左的摩擦力，没有向右的力。`,
  ),
  generate: (rng) => problemOf(rng.cycle(tableCases)),
};

// ── A block on a slope with friction ──────────────────────────────────────────────────────────────────────────────────

/** SlopeKind is what the block on a slope does. */
type SlopeKind = "rest" | "steady" | "faster" | "pushed" | "thrown" | "pulled";

const slopeCase = (kind: SlopeKind, angle: number): Case => {
  const up = angle;
  const down = 180 + angle;
  const cos = Math.cos(rad(angle));
  const sin = Math.sin(rad(angle));
  const base = [
    { ...W, angle: 270 },
    { ...N, angle: 90 + angle, size: cos, turned: 90 },
  ];
  const story: Record<SlopeKind, { en: string; zh: string; alt: [string, string] }> = {
    rest: { en: "A block rests on a rough slope.", zh: "一个木块静止在粗糙的斜面上。", alt: ["at rest", "静止"] },
    steady: {
      en: "A block slides down a rough slope at a steady speed.",
      zh: "一个木块沿粗糙的斜面匀速下滑。",
      alt: ["sliding down at a steady speed", "匀速下滑"],
    },
    faster: {
      en: "A block slides down a rough slope, speeding up.",
      zh: "一个木块沿粗糙的斜面加速下滑。",
      alt: ["sliding down, speeding up", "加速下滑"],
    },
    pushed: {
      en: "A block is pushed up a rough slope at a steady speed by a force along the slope.",
      zh: "一个木块受到沿斜面向上的推力，沿粗糙的斜面匀速上滑。",
      alt: ["pushed up at a steady speed", "被推着匀速上滑"],
    },
    thrown: {
      en: "A block was flicked up a rough slope and is still sliding up it, slowing down; nothing pushes it any more.",
      zh: "一个木块被弹了一下，沿粗糙的斜面向上滑，越来越慢；已经没有东西推它了。",
      alt: ["sliding up, slowing down", "向上滑行并减速"],
    },
    pulled: {
      en: "A block is pulled up a rough slope by a rope along the slope, speeding up.",
      zh: "一个木块被沿斜面的绳拉着，沿粗糙的斜面加速上滑。",
      alt: ["pulled up by a rope, speeding up", "被绳拉着加速上滑"],
    },
  };
  const s = story[kind];
  const goesDown = kind === "rest" || kind === "steady" || kind === "faster";
  const friction = { ...f, angle: goesDown ? up : down, size: kind === "faster" ? sin * 0.5 : goesDown ? sin : 0.3, reversed: true };
  const driving =
    kind === "pushed" ? [{ ...P, angle: up, size: sin + 0.3 }] : kind === "pulled" ? [{ ...T, angle: up, size: sin + 0.5 }] : [];
  const motion = kind === "thrown" || kind === "pushed" || kind === "pulled" ? up : down;
  const distractors: FreeBodyDistractor[] = [
    { ...F, angle: motion, why: why.motion },
    ...(kind === "thrown"
      ? [{ ...P, angle: up, why: t("Nothing pushes the block once the flick is over.", "弹的力结束后，就没有东西推木块了。") }]
      : kind === "pushed" || kind === "pulled"
        ? []
        : [{ ...P, angle: up }]),
  ];
  const frictionWhy = goesDown
    ? kind === "rest"
      ? t(
          "Without friction the block would slide down, so static friction acts up the slope and holds it.",
          "如果没有摩擦，木块会下滑，所以静摩擦力沿斜面向上，使它保持静止。",
        )
      : t("The block slides down, so friction acts up the slope, against the sliding.", "木块向下滑，所以摩擦力沿斜面向上，阻碍滑动。")
    : t("The block slides up, so friction acts down the slope, against the sliding.", "木块向上滑，所以摩擦力沿斜面向下，阻碍滑动。");
  const drivingWhy =
    kind === "pushed"
      ? t(" The push $P$ acts up the slope.", "推力 $P$ 沿斜面向上。")
      : kind === "pulled"
        ? t(" The rope pulls up the slope with tension $T$.", "绳沿斜面向上拉木块，拉力为 $T$。")
        : kind === "thrown"
          ? t(" Nothing pushes it up the slope any more: it slows down.", "已经没有力把它沿斜面往上推了：所以它越来越慢。")
          : t("", "");
  return {
    en: s.en,
    zh: s.zh,
    scene: slopeScene(angle, `${angle}°`, "m"),
    surface: ["the slope", "斜面"],
    alt: t(`A block m on a rough slope of ${angle}°, ${s.alt[0]}.`, `倾角为 ${angle}° 的粗糙斜面上的木块 m，${s.alt[1]}。`),
    forces: [...base, ...driving, friction],
    distractors,
    longer: [["W", "N"]],
    solution: t(
      `The weight $W$ acts straight down, not at right angles to the slope. The slope pushes on the block at right angles to its surface with the normal force $N$; it balances only the part of the weight across the slope, $W\\cos ${angle}^{\\circ}$, so $N$ is shorter than $W$. ${frictionWhy.en}${drivingWhy.en}`,
      `重力 $W$ 竖直向下，而不是垂直于斜面。斜面以支持力 $N$ 垂直于斜面推木块；它只平衡重力垂直于斜面的分力 $W\\cos ${angle}^{\\circ}$，所以 $N$ 比 $W$ 短。${frictionWhy["zh-CN"]}${drivingWhy["zh-CN"]}`,
    ),
  };
};

const slopeCases: readonly Case[] = [
  slopeCase("rest", 30),
  slopeCase("steady", 35),
  slopeCase("faster", 40),
  slopeCase("pushed", 25),
  slopeCase("thrown", 30),
  slopeCase("pulled", 35),
  slopeCase("rest", 40),
  slopeCase("steady", 25),
  slopeCase("faster", 30),
  slopeCase("pushed", 35),
  slopeCase("thrown", 40),
  slopeCase("pulled", 25),
];

const onASlope: KnowledgePointDef = {
  id: "free-body-diagram-on-a-slope",
  title: t("Forces on a body on a slope", "斜面上物体的受力"),
  explanation: t(
    `On a slope the forces keep their own directions:

- the **weight** $W$ still points straight down, not into the slope;
- the **normal force** $N$ is at right angles to the slope, pushing the block out of it, so it leans away from the vertical by the angle of the slope;
- **friction** $f$ acts along the slope, against the way the block slides, or would slide.

$N$ balances only the part of the weight across the slope, $W\\cos\\theta$, so on any slope its arrow is shorter than the weight's.

Friction depends on the motion, not on the slope. A block at rest would slide down, so static friction points up the slope; a block sliding down feels friction up the slope; a block sliding up, pushed, pulled or coasting, feels friction down the slope.

> **Watch out.** A block coasting up a slope has no force pushing it up: weight and friction both pull it back, which is why it slows down.`,
    `在斜面上，各个力的方向各有其规律：

- **重力** $W$ 仍然竖直向下，而不是垂直于斜面；
- **支持力** $N$ 垂直于斜面，把木块推离斜面，所以它偏离竖直方向的角度等于斜面的倾角；
- **摩擦力** $f$ 沿斜面，与木块相对滑动（或滑动趋势）的方向相反。

$N$ 只平衡重力垂直于斜面的分力 $W\\cos\\theta$，所以在任何斜面上，它的箭头都比重力的短。

摩擦力的方向取决于运动，而不是斜面。静止的木块有下滑的趋势，所以静摩擦力沿斜面向上；下滑的木块受到沿斜面向上的摩擦力；上滑的木块，不论是被推、被拉还是靠惯性滑行，都受到沿斜面向下的摩擦力。

> **注意。** 靠惯性沿斜面上滑的木块没有受到向上推的力：重力和摩擦力都把它往回拉，所以它越来越慢。`,
  ),
  generate: (rng) => problemOf(rng.cycle(slopeCases)),
};

// ── A block hanging from two strings ──────────────────────────────────────────────────────────────────────────────────

const T1 = label("T₁", "tension in the left string", "左边绳的拉力");
const T2 = label("T₂", "tension in the right string", "右边绳的拉力");
const R = label("R", "pull of the ceiling", "天花板的拉力");

const stringsCase = (left: number, right: number): Case => {
  // Balancing the forces: T₁ sin(left) = T₂ sin(right), T₁ cos(left) + T₂ cos(right) = W.
  const sum = Math.sin(rad(left + right));
  const t1 = Math.sin(rad(right)) / sum;
  const t2 = Math.sin(rad(left)) / sum;
  const scale = Math.min(1, 1.3 / Math.max(t1, t2, 1));
  const order: Pick<Case, "equal" | "longer"> =
    left === right ? { equal: [["T₁", "T₂"]] } : left < right ? { longer: [["T₁", "T₂"]] } : { longer: [["T₂", "T₁"]] };
  const compare =
    left === right
      ? t("The strings make equal angles with the vertical, so their tensions are equal.", "两根绳与竖直方向的夹角相等，所以拉力相等。")
      : t(
          `The ${left < right ? "left" : "right"} string is nearer the vertical, so it holds up more of the weight: its tension is the larger.`,
          `${left < right ? "左" : "右"}边的绳更接近竖直，承担了更多的重量：它的拉力更大。`,
        );
  return {
    en: `A block hangs at rest from a ceiling by two strings, the left one at $${left}^{\\circ}$ and the right one at $${right}^{\\circ}$ to the vertical.`,
    zh: `一个木块用两根绳挂在天花板下，保持静止；左边的绳与竖直方向成 $${left}^{\\circ}$ 角，右边的绳成 $${right}^{\\circ}$ 角。`,
    scene: stringsScene(left, right, "m"),
    alt: t(
      `A block m hanging from a ceiling by two strings, at ${left}° and ${right}° to the vertical.`,
      `木块 m 用两根绳挂在天花板下，两根绳与竖直方向分别成 ${left}° 和 ${right}° 角。`,
    ),
    forces: [
      { ...W, angle: 270, size: scale },
      { ...T1, angle: 90 + left, size: t1 * scale, turned: 90 },
      { ...T2, angle: 90 - right, size: t2 * scale, turned: 90 },
    ],
    distractors: [
      { ...N, angle: 90, why: why.below },
      { ...R, angle: 90, why: why.ceiling },
    ],
    ...order,
    solution: t(
      `The weight $W$ acts straight down. Each string pulls the block along itself, away from the block: $T_1$ up and to the left at $${left}^{\\circ}$ to the vertical, $T_2$ up and to the right at $${right}^{\\circ}$. Nothing else touches the block. ${compare.en}`,
      `重力 $W$ 竖直向下。每根绳都沿着自身方向、背离木块拉它：$T_1$ 向左上方，与竖直方向成 $${left}^{\\circ}$ 角；$T_2$ 向右上方，与竖直方向成 $${right}^{\\circ}$ 角。没有别的东西与木块接触。${compare["zh-CN"]}`,
    ),
  };
};

const stringsCases: readonly Case[] = [
  stringsCase(30, 30),
  stringsCase(20, 45),
  stringsCase(45, 20),
  stringsCase(40, 40),
  stringsCase(25, 55),
  stringsCase(55, 25),
  stringsCase(50, 50),
  stringsCase(30, 50),
  stringsCase(50, 30),
  stringsCase(35, 35),
  stringsCase(20, 60),
  stringsCase(60, 20),
];

const hanging: KnowledgePointDef = {
  id: "free-body-diagram-of-a-hanging-body",
  title: t("Forces on a body hanging from strings", "用绳悬挂的物体的受力"),
  explanation: t(
    `A string can only pull, and it pulls along itself: the **tension** on a body points along the string, away from the body. A body hanging from two strings therefore feels three forces: its weight $W$ straight down, and the two tensions $T_1$ and $T_2$ along the strings.

Only what touches the body acts on it. The ceiling pulls on the strings, not on the block, and nothing pushes the block from below, so there is no normal force.

The block is at rest, so the forces balance: the two tensions together hold up the weight, and their sideways pulls cancel. The string nearer the vertical holds up more of the weight, so its tension is the larger; strings at equal angles pull equally.

> **Watch out.** Draw each tension along its own string, not straight up: a string at $30^{\\circ}$ to the vertical pulls at $30^{\\circ}$ to the vertical.`,
    `绳只能拉，而且沿着绳的方向拉：绳对物体的**拉力**沿着绳，背离物体。所以用两根绳悬挂的物体受三个力：竖直向下的重力 $W$，以及沿着两根绳的拉力 $T_1$ 和 $T_2$。

只有与物体接触的东西才对它施力。天花板拉的是绳，而不是木块；也没有东西从下面推木块，所以没有支持力。

木块静止，受力平衡：两个拉力共同承担重力，它们沿水平方向的分力互相抵消。越接近竖直的绳承担的重量越多，拉力越大；与竖直方向夹角相等的两根绳拉力相等。

> **注意。** 每个拉力都要沿着各自的绳画，而不是竖直向上：与竖直方向成 $30^{\\circ}$ 角的绳，拉力也与竖直方向成 $30^{\\circ}$ 角。`,
  ),
  generate: (rng) => problemOf(rng.cycle(stringsCases)),
};

/** freeBodyDiagrams teaches drawing the forces on one body: on a level surface, on a rough slope, and hanging from two strings. */
export const freeBodyDiagrams: TopicDef = {
  id: "free-body-diagrams",
  title: t("Free-Body Diagrams", "受力分析图"),
  summary: t(
    "Draw every force on a body as a named arrow in its direction: on a level surface, on a rough slope, and hanging from two strings.",
    "把物体受到的每个力画成标有名称、指向力的方向的箭头：水平面上、粗糙斜面上，以及用两根绳悬挂的物体。",
  ),
  strand: "mechanics",
  prerequisites: ["slopes-with-friction"],
  encompasses: [
    { topic: "friction", weight: 0.3 },
    { topic: "equilibrium-of-forces", weight: 0.3 },
  ],
  intro: t(
    `Every problem of forces starts with the same picture: one body on its own, with each force on it drawn as an arrow from the body in the direction the force acts. This **free-body diagram** is where most mistakes are made, by a force left out, a force that does not exist, or friction the wrong way, so it is worth drawing with care.

In this lesson you draw them yourself: draw each arrow from the dot on the body, name it from the list, and set its direction and length. The diagram is judged as a whole, every force by its name and direction, and equal forces by the lengths of their arrows.`,
    `所有关于力的问题都从同一幅图开始：把一个物体单独画出来，把它受到的每个力画成从物体出发、指向力的方向的箭头。大多数错误出在这幅**受力分析图**上：漏画了力、画了不存在的力，或者把摩擦力画反了，所以值得仔细画好。

在这节课里，你要亲手画：从物体上的圆点画出每个箭头，从列表中给它命名，并定好它的方向和长度。整幅图一起评判：每个力的名称和方向，以及相等的力的箭头长度。`,
  ),
  knowledgePoints: [onATable, onASlope, hanging],
};
