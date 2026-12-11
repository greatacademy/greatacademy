import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, graph, qty, quantityProblem, ramp, show } from "@ga/subject-physics";
import type { Case, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));
const both = (s: string): Text => t(s, s);
const cap = (s: string) => `${s[0]?.toUpperCase() ?? ""}${s.slice(1)}`;

// Shadows and eclipses

/** shadowSvg draws a lamp on a post, a person standing some way from it, the ray over the person's head and the shadow on the ground. */
const shadowSvg = (() => {
  const line = (x1: number, y1: number, x2: number, y2: number, extra = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${extra}/>`;
  const text = (x: number, y: number, s: string, anchor = "middle") =>
    `<text x="${x}" y="${y}" stroke="none" fill="currentColor" text-anchor="${anchor}" font-style="italic">${s}</text>`;
  const dim = (x1: number, x2: number, label: string) =>
    `<g class="result" stroke-width="1.2">${line(x1, 186, x2, 186)}${line(x1, 181, x1, 191)}${line(x2, 181, x2, 191)}</g>${text((x1 + x2) / 2, 202, label)}`;
  const body = [
    line(20, 170, 330, 170, ' stroke-width="1" stroke-opacity="0.5"'),
    line(40, 170, 40, 40, ' stroke-width="3"'),
    '<circle cx="40" cy="40" r="6" class="accent" fill="currentColor"/>',
    line(40, 40, 251, 170, ' class="accent" stroke-dasharray="5 4" stroke-width="1.2"'),
    line(170, 170, 170, 120, ' class="accent" stroke-width="4" stroke-linecap="round"'),
    line(170, 170, 251, 170, ' class="result" stroke-width="5"'),
    text(28, 110, "H", "end"),
    text(180, 150, "h", "start"),
    dim(40, 170, "d"),
    dim(170, 251, "s"),
  ].join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 210" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
})();

/** shadowFigure is a lamp on a post, a person standing some way from it and the shadow the person casts. */
const shadowFigure = fig(
  shadowSvg,
  "A lamp at height H on a post, a person of height h standing a distance d from the post, and a dashed ray from the lamp over the top of the person's head to the ground, which ends the shadow s.",
  "灯杆顶端的灯高 H，身高 h 的人站在离灯杆 d 处；一条虚线从灯经过人的头顶射到地面，地面上人的影子长 s。",
);

/** lampCases are a lamp's height, a person's height and the person's distance from the lamp post, in m, with who stands there. */
const lampCases = [
  { H: "6", h: "1.5", d: "3", who: t("a student", "一名学生") },
  { H: "4.8", h: "1.6", d: "4", who: t("a teacher", "一位老师") },
  { H: "8", h: "1.6", d: "8", who: t("a boy", "一个男孩") },
  { H: "6", h: "1.8", d: "7", who: t("a basketball player", "一名篮球运动员") },
  { H: "4.5", h: "1.5", d: "5", who: t("a girl", "一个女孩") },
  { H: "7.5", h: "1.5", d: "6", who: t("a cyclist standing by her bike", "推着自行车的人") },
  { H: "9", h: "1.8", d: "12", who: t("a man", "一个男人") },
  { H: "5", h: "1.5", d: "7", who: t("a runner", "一名跑步者") },
  { H: "10", h: "1.6", d: "21", who: t("a guard", "一名保安") },
  { H: "6.4", h: "1.6", d: "9", who: t("a shopper", "一位顾客") },
  { H: "5.4", h: "1.8", d: "4", who: t("a tall student", "一名高个子学生") },
  { H: "3.6", h: "1.2", d: "5", who: t("a child", "一个小孩") },
] as const;

const shadowLength: KnowledgePointDef = {
  id: "shadow-length-from-a-lamp-middle",
  title: t("The length of a shadow under a lamp", "路灯下影子的长度"),
  explanation: t(
    `A street lamp at height $H$ lights a person of height $h$ standing a distance $d$ from the foot of its post. The ray that just grazes the top of the head ends the shadow, of length $s$:

{{figure 0}}

The ray makes two similar right triangles, the large one with the post and the small one with the person:

$$\\frac{h}{H} = \\frac{s}{d + s}, \\qquad s = \\frac{h\\,d}{H - h}.$$

> **Watch out.** The large triangle's base is $d + s$, the whole distance from the post to the tip of the shadow, not $d$ alone.`,
    `路灯高 $H$，身高 $h$ 的人站在离灯杆底部 $d$ 处。恰好擦过头顶的那条光线决定了影子的末端，影长为 $s$：

{{figure 0}}

这条光线构成两个相似直角三角形，大的以灯杆为一边，小的以人为一边：

$$\\frac{h}{H} = \\frac{s}{d + s}, \\qquad s = \\frac{h\\,d}{H - h}.$$

> **注意。** 大三角形的底边是 $d + s$，即从灯杆到影子末端的全部距离，而不只是 $d$。`,
  ),
  figures: [shadowFigure],
  generate(rng) {
    const c = rng.cycle(lampCases);
    const [H, h, d] = [n(c.H), n(c.h), n(c.d)];
    const s = h.mul(d).div(H.sub(h));
    return quantityProblem({
      prompt: t(
        `A street lamp is $${qty(H, "m")}$ above level ground. ${cap(c.who.en)}, $${qty(h, "m")}$ tall, stands $${qty(d, "m")}$ from the foot of the lamp post. How long is the shadow?`,
        `路灯离水平地面 $${qty(H, "m")}$ 高。身高 $${qty(h, "m")}$ 的${c.who["zh-CN"]}站在离灯杆底部 $${qty(d, "m")}$ 处。影子有多长？`,
      ),
      answer: s,
      unit: "m",
      mistakes: [
        {
          value: h.mul(d).div(H),
          why: t(
            "The large triangle's base is $d + s$, not $d$: $s = \\frac{hd}{H - h}$.",
            "大三角形的底边是 $d + s$，不是 $d$：$s = \\frac{hd}{H - h}$。",
          ),
        },
        {
          value: H.sub(h).mul(d).div(h),
          why: t("The ratio is upside down: the shadow grows with the person's height $h$.", "比例颠倒了：人越高，影子越长。"),
        },
        { value: h.mul(d.add(s)).div(H.sub(h)), why: t("Use the distance $d$ from the post to the person.", "要用灯杆到人的距离 $d$。") },
      ],
      solution: withCheck(
        t(
          `Light travels in straight lines, so the ray over the head makes similar triangles: $\\frac{h}{H} = \\frac{s}{d + s}$. Cross-multiplying, $hd + hs = Hs$, so

$$s = \\frac{h\\,d}{H - h} = \\frac{${show(h)} \\times ${show(d)}}{${show(H)} - ${show(h)}} ${approx(s)} ${qty(s, "m")}.$$`,
          `光沿直线传播，经过头顶的光线构成相似三角形：$\\frac{h}{H} = \\frac{s}{d + s}$。交叉相乘得 $hd + hs = Hs$，所以

$$s = \\frac{h\\,d}{H - h} = \\frac{${show(h)} \\times ${show(d)}}{${show(H)} - ${show(h)}} ${approx(s)} ${qty(s, "m")}.$$`,
        ),
        t(
          `$\\frac{s}{d + s} = \\frac{${show(s)}}{${show(d.add(s))}} = ${show(s.div(d.add(s)))}$, the same as $\\frac{h}{H} = ${show(h.div(H))}$. ✓`,
          `$\\frac{s}{d + s} = \\frac{${show(s)}}{${show(d.add(s))}} = ${show(s.div(d.add(s)))}$，与 $\\frac{h}{H} = ${show(h.div(H))}$ 相同。✓`,
        ),
      ),
    });
  },
};

const eclipseCats = {
  solar: {
    name: t("a solar eclipse", "日食"),
    not: t(
      "In a solar eclipse the Moon is between the Sun and the Earth, and its shadow falls on the Earth.",
      "日食时月球在太阳和地球之间，月球的影子落在地球上。",
    ),
  },
  lunar: {
    name: t("a lunar eclipse", "月食"),
    not: t(
      "In a lunar eclipse the Earth is between the Sun and the Moon, and the Moon enters the Earth's shadow.",
      "月食时地球在太阳和月球之间，月球进入地球的影子。",
    ),
  },
} as const;

const eclipseCases: readonly Case<keyof typeof eclipseCats>[] = [
  {
    q: t("The Moon passes between the Sun and the Earth. Which eclipse can this give?", "月球运行到太阳和地球之间。这可能形成哪种现象？"),
    k: "solar",
    reason: t(
      "The Moon blocks the Sun's light from part of the Earth: **a solar eclipse**.",
      "月球挡住了射向地球一部分的太阳光：**日食**。",
    ),
  },
  {
    q: t(
      "The Earth lies between the Sun and the Moon in a straight line. Which eclipse can this give?",
      "地球位于太阳和月球之间，三者在一条直线上。这可能形成哪种现象？",
    ),
    k: "lunar",
    reason: t("The Earth blocks the sunlight that would light the Moon: **a lunar eclipse**.", "地球挡住了照向月球的太阳光：**月食**。"),
  },
  {
    q: t("Which eclipse can happen only at new moon, when the Moon's dark side faces us?", "哪种现象只能发生在新月（朔）时？"),
    k: "solar",
    reason: t(
      "At new moon the Moon is on the Sun's side of the Earth, where it can block the Sun: **a solar eclipse**.",
      "新月时月球在地球朝向太阳的一侧，可能挡住太阳：**日食**。",
    ),
  },
  {
    q: t("Which eclipse can happen only at full moon?", "哪种现象只能发生在满月（望）时？"),
    k: "lunar",
    reason: t(
      "At full moon the Moon is on the far side of the Earth from the Sun, where the Earth's shadow lies: **a lunar eclipse**.",
      "满月时月球在地球背着太阳的一侧，地球的影子正在那里：**月食**。",
    ),
  },
  {
    q: t(
      "The Moon's shadow sweeps across part of the Earth's surface. Which eclipse is seen there?",
      "月球的影子扫过地球表面的一部分。那里看到的是哪种现象？",
    ),
    k: "solar",
    reason: t("People inside the Moon's shadow cannot see the Sun: **a solar eclipse**.", "处在月影中的人看不到太阳：**日食**。"),
  },
  {
    q: t("The Moon moves into the Earth's shadow. Which eclipse is it?", "月球进入地球的影子中。这是哪种现象？"),
    k: "lunar",
    reason: t("The Moon is no longer lit directly by the Sun: **a lunar eclipse**.", "月球不再被太阳直接照亮：**月食**。"),
  },
  {
    q: t(
      "An eclipse can be seen at the same time from the whole night side of the Earth. Which is it?",
      "地球上处于夜晚的一侧都能同时看到的是哪种现象？",
    ),
    k: "lunar",
    reason: t("Everyone who can see the Moon sees it darken: **a lunar eclipse**.", "凡是能看到月球的人都看到它变暗：**月食**。"),
  },
  {
    q: t(
      "An eclipse is seen in daytime, only along a narrow band of the Earth. Which is it?",
      "只能在白天、地球上一条狭窄地带看到的是哪种现象？",
    ),
    k: "solar",
    reason: t(
      "The Moon's small shadow covers only a narrow band: **a solar eclipse**.",
      "月球的影子很小，只覆盖一条狭窄的地带：**日食**。",
    ),
  },
  {
    q: t("The full Moon turns a dull coppery red for an hour. Which eclipse is it?", "满月变成暗铜红色，持续约一小时。这是哪种现象？"),
    k: "lunar",
    reason: t(
      "The Moon sits in the Earth's shadow, lit only by a little reddened light bent through the Earth's air: **a lunar eclipse**.",
      "月球处在地球的影子里，只有经过地球大气折射的少量红光照到它：**月食**。",
    ),
  },
  {
    q: t(
      "A black disc covers the Sun and its pale outer glow shines around it. Which eclipse is it?",
      "一个黑色圆面遮住太阳，周围露出淡淡的日冕。这是哪种现象？",
    ),
    k: "solar",
    reason: t("The black disc is the Moon in front of the Sun: **a solar eclipse**.", "黑色圆面是挡在太阳前面的月球：**日食**。"),
  },
  {
    q: t(
      "Which eclipse must never be watched with the naked eye or through ordinary sunglasses?",
      "观看哪种现象时绝不能用肉眼或普通墨镜直视？",
    ),
    k: "solar",
    reason: t(
      "Watching it means looking towards the Sun, which can burn the eye: **a solar eclipse**.",
      "观看它要朝太阳看，强光会灼伤眼睛：**日食**。",
    ),
  },
  {
    q: t(
      "The order in a line is Sun, Earth, Moon. Which eclipse can this give?",
      "三者在一条直线上的顺序是太阳、地球、月球。这可能形成哪种现象？",
    ),
    k: "lunar",
    reason: t("The Earth in the middle casts its shadow on the Moon: **a lunar eclipse**.", "处在中间的地球把影子投到月球上：**月食**。"),
  },
];

const solarOrLunar: KnowledgePointDef = {
  id: "solar-or-lunar-eclipse-middle",
  title: t("Solar or lunar eclipse", "日食还是月食"),
  explanation: t(
    `Eclipses are shadows on the scale of the solar system. When the Sun, the Earth and the Moon lie in a straight line, the body in the middle blocks the light:

- **solar eclipse**: Sun, Moon, Earth. The Moon's shadow falls on the Earth; it can happen only at new moon, in daytime, and only where the small shadow falls;
- **lunar eclipse**: Sun, Earth, Moon. The Moon passes into the Earth's large shadow; it can happen only at full moon, and the whole night side of the Earth sees it.

> **Watch out.** Name the eclipse after the body that disappears from view: in a solar eclipse we lose the Sun, in a lunar eclipse the Moon. Ask which body is in the middle.`,
    `日食和月食是太阳系尺度上的影子。当太阳、地球和月球在一条直线上时，处在中间的天体挡住了光：

- **日食**：太阳、月球、地球。月球的影子落在地球上；只能发生在新月时、白天，而且只有月影落到的地方才能看到；
- **月食**：太阳、地球、月球。月球进入地球巨大的影子；只能发生在满月时，地球上处于夜晚的一侧都能看到。

> **注意。** 看不见了哪个天体，就是哪个天体的"食"：日食时看不见太阳，月食时看不见月亮。要先判断哪个天体在中间。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      eclipseCats,
      eclipseCases,
      t(
        "Put the three bodies in a line: the Moon in the middle gives a solar eclipse, the Earth in the middle a lunar one.",
        "把三个天体排成一线：月球在中间是日食，地球在中间是月食。",
      ),
    ),
};

const shadowChangeCats = {
  longer: {
    name: t("It gets longer or larger", "变长或变大"),
    not: t(
      "The shadow grows when the edge rays spread more before reaching the ground or wall.",
      "边缘光线到达地面或墙之前散开得越多，影子越大。",
    ),
  },
  shorter: {
    name: t("It gets shorter or smaller", "变短或变小"),
    not: t(
      "The shadow shrinks when the edge rays spread less before reaching the ground or wall.",
      "边缘光线到达地面或墙之前散开得越少，影子越小。",
    ),
  },
  same: {
    name: t("It stays the same", "不变"),
    not: t(
      "Sunlight arrives as parallel rays, so where you stand does not change your shadow at a given moment.",
      "太阳光是平行光，同一时刻站在哪里影子都一样。",
    ),
  },
} as const;

const shadowChangeCases: readonly Case<keyof typeof shadowChangeCats>[] = [
  {
    q: t("At night a boy walks away from a street lamp. How does his shadow change?", "夜晚男孩从路灯下走开。他的影子怎样变化？"),
    k: "longer",
    reason: t("As $d$ grows, $s = \\frac{hd}{H - h}$ grows: **it gets longer**.", "$d$ 增大，$s = \\frac{hd}{H - h}$ 增大：**变长**。"),
  },
  {
    q: t("At night a girl walks towards a street lamp. How does her shadow change?", "夜晚女孩向路灯走去。她的影子怎样变化？"),
    k: "shorter",
    reason: t(
      "As $d$ shrinks, $s = \\frac{hd}{H - h}$ shrinks: **it gets shorter**.",
      "$d$ 减小，$s = \\frac{hd}{H - h}$ 减小：**变短**。",
    ),
  },
  {
    q: t("How does a flagpole's shadow change from morning to noon on a sunny day?", "晴天从早晨到中午，旗杆的影子怎样变化？"),
    k: "shorter",
    reason: t(
      "The Sun climbs higher, so its rays come down more steeply: **it gets shorter**.",
      "太阳升高，光线照射得越来越陡：**变短**。",
    ),
  },
  {
    q: t("How does a tree's shadow change from noon to evening on a sunny day?", "晴天从中午到傍晚，树的影子怎样变化？"),
    k: "longer",
    reason: t("The Sun sinks lower, so its rays strike more slantwise: **it gets longer**.", "太阳降低，光线越来越斜：**变长**。"),
  },
  {
    q: t(
      "A boy stands still under a lamp, and the lamp is raised higher up its post. How does his shadow change?",
      "男孩站在灯下不动，把灯沿灯杆升高。他的影子怎样变化？",
    ),
    k: "shorter",
    reason: t(
      "A larger $H$ makes $s = \\frac{hd}{H - h}$ smaller: **it gets shorter**.",
      "$H$ 增大，$s = \\frac{hd}{H - h}$ 减小：**变短**。",
    ),
  },
  {
    q: t(
      "A girl stands still near a lamp, and the lamp is lowered on its post. How does her shadow change?",
      "女孩站在灯旁不动，把灯沿灯杆降低。她的影子怎样变化？",
    ),
    k: "longer",
    reason: t(
      "A smaller $H$ makes $s = \\frac{hd}{H - h}$ larger: **it gets longer**.",
      "$H$ 减小，$s = \\frac{hd}{H - h}$ 增大：**变长**。",
    ),
  },
  {
    q: t(
      "A hand makes a shadow on a wall in torchlight. The hand moves towards the torch. How does the shadow change?",
      "手在手电筒照射下在墙上形成影子。手向手电筒移近，影子怎样变化？",
    ),
    k: "longer",
    reason: t(
      "Nearer the torch, the rays past the hand's edges spread more before the wall: **it gets larger**.",
      "手离手电筒越近，经过手边缘的光线到达墙之前散开得越多：**变大**。",
    ),
  },
  {
    q: t(
      "A hand makes a shadow on a wall in torchlight. The hand moves towards the wall. How does the shadow change?",
      "手在手电筒照射下在墙上形成影子。手向墙移近，影子怎样变化？",
    ),
    k: "shorter",
    reason: t(
      "Nearer the wall, the rays past the hand's edges have less room to spread: **it gets smaller**.",
      "手离墙越近，经过手边缘的光线散开的距离越短：**变小**。",
    ),
  },
  {
    q: t(
      "At noon in sunshine, a student walks across a level playground. How does his shadow change?",
      "中午在阳光下，学生走过水平的操场。他的影子怎样变化？",
    ),
    k: "same",
    reason: t(
      "The Sun's rays are parallel, so at one moment every place on level ground gives the same shadow: **it stays the same**.",
      "太阳光是平行光，同一时刻水平地面上各处影子一样：**不变**。",
    ),
  },
  {
    q: t(
      "At a given moment on a sunny day, a pole is moved from one spot on a level field to another. How does its shadow change?",
      "晴天的同一时刻，把一根杆从水平场地的一处移到另一处。它的影子怎样变化？",
    ),
    k: "same",
    reason: t(
      "Parallel sunlight strikes everywhere at the same slant: **it stays the same**.",
      "平行的太阳光在各处斜射的角度相同：**不变**。",
    ),
  },
  {
    q: t(
      "In sunshine, a girl walks towards a tree for a few seconds on level ground. How does her own shadow's length change?",
      "在阳光下，女孩在水平地面上向一棵树走了几秒钟。她自己影子的长度怎样变化？",
    ),
    k: "same",
    reason: t(
      "Unlike a lamp, the far-off Sun sends parallel rays, so moving does not change her shadow: **it stays the same**.",
      "与路灯不同，遥远的太阳射来的是平行光，走动不改变影长：**不变**。",
    ),
  },
  {
    q: t(
      "In sunshine, a man carries a stick upright across a car park in half a minute. How does the stick's shadow change?",
      "在阳光下，一个人竖直拿着一根木棍，用半分钟走过停车场。木棍的影子怎样变化？",
    ),
    k: "same",
    reason: t(
      "In half a minute the Sun hardly moves, and its parallel rays give the same shadow everywhere: **it stays the same**.",
      "半分钟内太阳几乎不动，平行光在各处形成的影子一样：**不变**。",
    ),
  },
];

const shadowChanges: KnowledgePointDef = {
  id: "how-a-shadow-changes-middle",
  title: t("How a shadow changes", "影子怎样变化"),
  explanation: t(
    `A shadow is the region the light cannot reach because an opaque body is in the way. Its edges are drawn by the rays that just graze the body.

- From a **nearby lamp** the rays spread out from one point. The nearer the body is to the lamp, or the lower the lamp, the more the edge rays spread and the larger the shadow.
- From the **Sun**, so far away, the rays are parallel. At one moment, every place on level ground gives the same shadow; the shadow changes only as the Sun rises or sinks: shortest at noon, long in the morning and evening.

> **Watch out.** Moving towards a street lamp shortens your shadow, but moving about in sunshine does not change it. Decide first whether the light spreads from a point or arrives parallel.`,
    `影子是光被不透明物体挡住后照不到的区域，它的边缘由恰好擦过物体的光线决定。

- **近处的灯**发出的光线从一点向外散开。物体离灯越近、灯越低，边缘光线散开得越多，影子越大。
- **太阳**离我们极远，光线可看作平行光。同一时刻，水平地面上各处的影子一样；影子只随太阳升降而变化：正午最短，早晚较长。

> **注意。** 走近路灯影子变短，但在阳光下走动影子不变。先判断光是从一点散开还是平行射来。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      shadowChangeCats,
      shadowChangeCases,
      t(
        "Follow the ray that grazes the top or edge of the body to where it meets the ground or wall.",
        "沿着擦过物体顶端或边缘的光线，看它落在地面或墙上的哪里。",
      ),
    ),
};

/** shadowsAndEclipses teaches the size of shadows and the two kinds of eclipse. */
export const shadowsAndEclipses: TopicDef = {
  id: "shadows-and-eclipses-middle",
  title: t("Shadows and Eclipses", "影子与日食、月食"),
  summary: t(
    "Find the length of a shadow under a lamp by similar triangles, tell solar from lunar eclipses, and say how a shadow changes.",
    "用相似三角形求路灯下影子的长度，区分日食和月食，判断影子怎样变化。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["straight-line-propagation"],
  encompasses: [],
  intro: t(
    `Your shadow follows you everywhere, but under a street lamp it stretches as you walk away and shrinks as you come back.

Because light travels in straight lines, a shadow is a piece of geometry: the rays grazing your head draw similar triangles, and their sides give its length.

The same idea, on a far larger scale, explains why the Sun or the Moon sometimes goes dark: eclipses are shadows cast by the Moon and the Earth.`,
    `影子总跟着你，可在路灯下，你走远时它变长，走近时它又变短。

光沿直线传播，所以影子是一个几何问题：擦过头顶的光线构成相似三角形，由它们的边就能求出影长。

同样的道理放大到太阳系，就解释了太阳或月亮有时为什么会变暗：日食和月食是月球和地球投下的影子。`,
  ),
  knowledgePoints: [shadowLength, solarOrLunar, shadowChanges],
};

// Problems with plane mirrors

/** mirrorMoves are a distance from a person to a mirror, a distance the mirror is moved and whether it moves away, in m, and what is asked. */
const mirrorMoves = [
  { a: "2", x: "0.5", away: true, ask: "image" },
  { a: "1.5", x: "1", away: true, ask: "between" },
  { a: "3", x: "1", away: false, ask: "image" },
  { a: "2.5", x: "0.5", away: false, ask: "between" },
  { a: "1", x: "0.3", away: true, ask: "image" },
  { a: "4", x: "1.5", away: false, ask: "between" },
  { a: "1.2", x: "0.4", away: true, ask: "between" },
  { a: "3.5", x: "2", away: false, ask: "image" },
  { a: "0.8", x: "0.2", away: true, ask: "image" },
  { a: "2", x: "0.6", away: false, ask: "between" },
  { a: "5", x: "2", away: true, ask: "between" },
  { a: "1.8", x: "0.5", away: false, ask: "image" },
] as const;

const movingMirror: KnowledgePointDef = {
  id: "moving-the-mirror-middle",
  title: t("Moving the mirror", "移动平面镜"),
  explanation: t(
    `The image in a plane mirror is as far behind the mirror as the object is in front. So if you stand still and the **mirror** moves a distance $x$:

- your distance from the mirror changes by $x$;
- the image, always as far behind as you are in front, moves $2x$;
- the distance between you and your image changes by $2x$.

> **Watch out.** When the mirror moves, the image moves twice as far as the mirror. When you move and the mirror stays, the image moves as far as you do, but the gap between you and it changes twice as fast.`,
    `平面镜所成的像与物体到镜面的距离相等。所以，如果你站着不动，**平面镜**移动了距离 $x$：

- 你到镜面的距离改变 $x$；
- 像到镜面的距离总等于你到镜面的距离，所以像移动了 $2x$；
- 你与像之间的距离改变 $2x$。

> **注意。** 移动镜子时，像移动的距离是镜子的两倍。镜子不动而人移动时，像移动的距离与人相同，但人与像的距离变化是人移动距离的两倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(mirrorMoves);
    const [a, x] = [n(c.a), n(c.x)];
    const a2 = c.away ? a.add(x) : a.sub(x);
    const dirEn = c.away ? "away from her" : "towards her";
    const dirZh = c.away ? "向远离她的方向" : "向靠近她的方向";
    const two = n(2);
    if (c.ask === "image") {
      const ans = two.mul(x);
      return quantityProblem({
        prompt: t(
          `A girl stands still $${qty(a, "m")}$ in front of a plane mirror. The mirror is moved $${qty(x, "m")}$ straight ${dirEn}. How far does her image move?`,
          `女孩站在平面镜前 $${qty(a, "m")}$ 处不动，把平面镜${dirZh}平移 $${qty(x, "m")}$。她的像移动了多远？`,
        ),
        answer: ans,
        unit: "m",
        mistakes: [
          {
            value: x,
            why: t(
              "The image stays as far behind the mirror as she is in front, so it moves twice as far as the mirror.",
              "像到镜面的距离总等于人到镜面的距离，所以像移动的距离是镜子的两倍。",
            ),
          },
          {
            value: two.mul(a2),
            why: t(
              "That is the new distance between her and her image, not how far the image moved.",
              "那是她与像之间的新距离，不是像移动的距离。",
            ),
          },
          { value: a2, why: t("That is her new distance from the mirror.", "那是她到镜面的新距离。") },
        ],
        solution: withCheck(
          t(
            `Before, the image was $${qty(a, "m")}$ behind the mirror, so $${qty(two.mul(a), "m")}$ from her. Now she is $${qty(a2, "m")}$ from the mirror, so the image is $${qty(two.mul(a2), "m")}$ from her. She has not moved, so the image moved $${show(two.mul(a2))} - ${show(two.mul(a))}$ in size: **$${qty(ans, "m")}$**, twice the mirror's move.`,
            `原来像在镜后 $${qty(a, "m")}$，离她 $${qty(two.mul(a), "m")}$。现在她离镜面 $${qty(a2, "m")}$，像离她 $${qty(two.mul(a2), "m")}$。她没有动，所以像移动了 **$${qty(ans, "m")}$**，是镜子移动距离的两倍。`,
          ),
          t(
            `Mirror $${qty(x, "m")}$, image $2 \\times ${show(x)} = ${qty(ans, "m")}$. ✓`,
            `镜子移动 $${qty(x, "m")}$，像移动 $2 \\times ${show(x)} = ${qty(ans, "m")}$。✓`,
          ),
        ),
      });
    }
    const ans = two.mul(a2);
    return quantityProblem({
      prompt: t(
        `A girl stands still $${qty(a, "m")}$ in front of a plane mirror. The mirror is moved $${qty(x, "m")}$ straight ${dirEn}. How far is she now from her image?`,
        `女孩站在平面镜前 $${qty(a, "m")}$ 处不动，把平面镜${dirZh}平移 $${qty(x, "m")}$。现在她与自己的像相距多远？`,
      ),
      answer: ans,
      unit: "m",
      mistakes: [
        {
          value: a2,
          why: t("That is her distance from the mirror; the image is as far again behind it.", "那是她到镜面的距离，像还在镜后同样远处。"),
        },
        { value: two.mul(a), why: t("The mirror has moved, so her distance from it has changed.", "镜子移动了，她到镜面的距离也变了。") },
        {
          value: c.away ? two.mul(a).add(x) : two.mul(a).sub(x),
          why: t(
            "The gap changes by twice the mirror's move, since both her distance and the image's change by $x$.",
            "人与像的距离改变量是镜子移动距离的两倍，因为人到镜面和像到镜面的距离都改变了 $x$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `After the move she is $${show(a)} ${c.away ? "+" : "-"} ${show(x)} = ${qty(a2, "m")}$ from the mirror, and her image is the same distance behind it. So she is $2 \\times ${show(a2)} = ${qty(ans, "m")}$ from her image.`,
          `移动后她离镜面 $${show(a)} ${c.away ? "+" : "-"} ${show(x)} = ${qty(a2, "m")}$，像在镜后同样远处。所以她与像相距 $2 \\times ${show(a2)} = ${qty(ans, "m")}$。`,
        ),
        t(
          `Before, the gap was $${qty(two.mul(a), "m")}$; it changed by $${qty(two.mul(x), "m")}$, twice the mirror's move. ✓`,
          `原来相距 $${qty(two.mul(a), "m")}$，变化了 $${qty(two.mul(x), "m")}$，是镜子移动距离的两倍。✓`,
        ),
      ),
    });
  },
};

/** dressers are a person's height and eye height in m and what is asked about the shortest mirror that shows the whole body. */
const dressers = [
  { H: "1.6", e: "1.5", ask: "length", who: t("a girl", "一个女孩") },
  { H: "1.8", e: "1.68", ask: "bottom", who: t("a man", "一个男人") },
  { H: "1.7", e: "1.58", ask: "length", who: t("a teacher", "一位老师") },
  { H: "1.5", e: "1.4", ask: "bottom", who: t("a boy", "一个男孩") },
  { H: "1.84", e: "1.72", ask: "length", who: t("a tall student", "一名高个子学生") },
  { H: "1.64", e: "1.52", ask: "bottom", who: t("a woman", "一位女士") },
  { H: "1.2", e: "1.1", ask: "length", who: t("a child", "一个小孩") },
  { H: "1.76", e: "1.64", ask: "bottom", who: t("a father", "一位爸爸") },
  { H: "1.9", e: "1.78", ask: "length", who: t("a basketball player", "一名篮球运动员") },
  { H: "1.3", e: "1.2", ask: "bottom", who: t("a young pupil", "一名小学生") },
  { H: "1.56", e: "1.46", ask: "length", who: t("a dancer", "一名舞蹈演员") },
  { H: "1.66", e: "1.54", ask: "bottom", who: t("a shop assistant", "一位店员") },
] as const;

const fullLengthMirror: KnowledgePointDef = {
  id: "full-length-mirror-middle",
  title: t("The shortest full-length mirror", "能照全身的最短平面镜"),
  explanation: t(
    `To see your feet, light from them must reflect off the mirror into your eyes. By the law of reflection the point it reflects from is halfway up between feet and eyes. Light from the top of your head reflects from the point halfway between head and eyes. So a vertical mirror shows your whole body if:

- its length is at least **half your height**, $\\frac{H}{2}$;
- its bottom edge is no higher than **half your eye height**, $\\frac{e}{2}$.

Neither depends on how far you stand from the mirror.

> **Watch out.** The length is half your height, not half your eye height; the bottom edge is half your eye height, not half your height.`,
    `要看到自己的脚，脚发出的光必须经镜面反射进入眼睛。由反射定律，反射点在脚和眼睛高度的正中间。头顶发出的光的反射点在头顶和眼睛的正中间。所以竖直的平面镜要照到全身：

- 镜长至少是**身高的一半** $\\frac{H}{2}$；
- 镜子下边缘离地面不能高于**眼睛高度的一半** $\\frac{e}{2}$。

这两点都与人到镜子的距离无关。

> **注意。** 镜长是身高的一半，不是眼高的一半；下边缘的高度是眼高的一半，不是身高的一半。`,
  ),
  generate(rng) {
    const c = rng.cycle(dressers);
    const [H, e] = [n(c.H), n(c.e)];
    const two = n(2);
    const len = H.div(two);
    const bottom = e.div(two);
    const ans = c.ask === "length" ? len : bottom;
    return quantityProblem({
      prompt:
        c.ask === "length"
          ? t(
              `${cap(c.who.en)} is $${qty(H, "m")}$ tall, with eyes $${qty(e, "m")}$ above the floor. What is the shortest vertical mirror in which she can see her whole body?`,
              `${c.who["zh-CN"]}身高 $${qty(H, "m")}$，眼睛离地面 $${qty(e, "m")}$。要从竖直的平面镜中看到全身，镜子至少多长？`,
            )
          : t(
              `${cap(c.who.en)} is $${qty(H, "m")}$ tall, with eyes $${qty(e, "m")}$ above the floor. To see his feet in a vertical mirror, at most how high above the floor may its bottom edge be?`,
              `${c.who["zh-CN"]}身高 $${qty(H, "m")}$，眼睛离地面 $${qty(e, "m")}$。要从竖直的平面镜中看到自己的脚，镜子下边缘离地面最高多少？`,
            ),
      answer: ans,
      unit: "m",
      mistakes: [
        {
          value: c.ask === "length" ? bottom : len,
          why:
            c.ask === "length"
              ? t("The length is half the whole height, head to feet.", "镜长是从头顶到脚的身高的一半。")
              : t(
                  "The bottom edge is half the eye height: the ray from the feet reflects halfway up to the eyes.",
                  "下边缘是眼高的一半：脚发出的光在脚与眼睛的正中间反射。",
                ),
        },
        {
          value: c.ask === "length" ? H : e,
          why: t(
            "The mirror need not match the body: each reflection point is halfway to the eyes.",
            "镜子不必和人一样大：每个反射点都在到眼睛的一半处。",
          ),
        },
        {
          value: c.ask === "length" ? H.sub(e) : H.sub(e).div(two),
          why: t("That is only the part between the eyes and the top of the head.", "那只是眼睛到头顶的那一部分。"),
        },
      ],
      solution: withCheck(
        c.ask === "length"
          ? t(
              `The ray from her feet reflects at height $\\frac{e}{2} = ${qty(bottom, "m")}$; the ray from the top of her head reflects at $\\frac{H + e}{2} = ${qty(H.add(e).div(two), "m")}$. The mirror must reach between them: $${show(H.add(e).div(two))} - ${show(bottom)} = ${qty(len, "m")}$, which is $\\frac{H}{2}$.`,
              `脚发出的光在高 $\\frac{e}{2} = ${qty(bottom, "m")}$ 处反射；头顶发出的光在高 $\\frac{H + e}{2} = ${qty(H.add(e).div(two), "m")}$ 处反射。镜子要覆盖两者之间：$${show(H.add(e).div(two))} - ${show(bottom)} = ${qty(len, "m")}$，正好是 $\\frac{H}{2}$。`,
            )
          : t(
              `Light from the feet must reflect into the eyes. The angles of incidence and reflection are equal, so it reflects halfway up between floor and eyes: $\\frac{e}{2} = \\frac{${show(e)}}{2} = ${qty(bottom, "m")}$. The bottom edge must be no higher than that.`,
              `脚发出的光要经反射进入眼睛。反射角等于入射角，所以反射点在地面与眼睛的正中间：$\\frac{e}{2} = \\frac{${show(e)}}{2} = ${qty(bottom, "m")}$。镜子下边缘不能高于这里。`,
            ),
        t(
          `The answer does not depend on how far away the person stands, as the halfway points do not. ✓`,
          `答案与人到镜子的距离无关，因为这些中点的位置与距离无关。✓`,
        ),
      ),
    });
  },
};

/** clockTimes are the times a clock without numerals seems to show in a plane mirror, as hours and minutes. */
const clockTimes = [
  [3, 40],
  [2, 15],
  [10, 25],
  [7, 50],
  [1, 35],
  [11, 10],
  [4, 5],
  [5, 20],
  [8, 45],
  [9, 35],
  [2, 55],
  [6, 40],
] as const;

/** clock writes a number of minutes after twelve o'clock as a time on a twelve-hour dial. */
const clock = (m: number) => {
  const total = ((m % 720) + 720) % 720;
  const h = Math.floor(total / 60);
  return both(`${h === 0 ? 12 : h}:${String(total % 60).padStart(2, "0")}`);
};

const clockInMirror: KnowledgePointDef = {
  id: "clock-in-a-mirror-middle",
  title: t("A clock in a mirror", "镜子里的钟"),
  explanation: t(
    `A plane mirror forms an image that is the same size but **reversed left to right**. A clock without numerals seen in a mirror has its hands reflected about the line from 12 to 6. A hand pointing at some angle clockwise from 12 appears at the same angle **anticlockwise** from 12. So

$$\\text{real time} = 12{:}00 - \\text{time seen}.$$

For example, a reflection that reads $2{:}20$ shows a real time of $9{:}40$.

> **Watch out.** Subtract hours and minutes together, borrowing an hour when needed: $12{:}00 - 3{:}40 = 8{:}20$, not $9{:}20$. Another way: look at the clock face from behind the paper.`,
    `平面镜所成的像大小不变，但**左右相反**。从镜子里看没有数字的钟，指针以 12 与 6 的连线为轴对称地翻转：从 12 起顺时针转过某个角度的指针，在像中是从 12 起**逆时针**转过同样的角度。所以

$$\\text{实际时间} = 12{:}00 - \\text{看到的时间}.$$

例如，镜中读数为 $2{:}20$，实际时间是 $9{:}40$。

> **注意。** 时和分要一起相减，不够减时要借一小时：$12{:}00 - 3{:}40 = 8{:}20$，不是 $9{:}20$。另一种方法：从纸的背面看钟面。`,
  ),
  generate(rng) {
    const [h, m] = rng.cycle(clockTimes);
    const seen = h * 60 + m;
    const real = 720 - seen;
    return choiceProblem(rng, {
      prompt: t(
        `A clock with no numerals on its face is seen in a plane mirror, where it seems to read ${clock(seen).en}. What is the real time?`,
        `从平面镜中看一只钟面上没有数字的钟，镜中的读数好像是 ${clock(seen).en}。实际时间是几点？`,
      ),
      correct: clock(real),
      wrong: [
        { text: clock(seen), why: t("The mirror reverses left and right, so the reading changes.", "平面镜使左右相反，读数会改变。") },
        {
          text: clock((12 - h) * 60 + (60 - m)),
          why: t(
            "Borrow an hour when subtracting the minutes: $12{:}00 - h{:}m$ is not $(12 - h){:}(60 - m)$.",
            "相减时分钟不够要借一小时：$12{:}00 - h{:}m$ 不等于 $(12 - h){:}(60 - m)$。",
          ),
        },
        {
          text: clock(seen + 360),
          why: t("That turns the face upside down; a mirror only swaps left and right.", "那是把钟面上下颠倒了，平面镜只使左右相反。"),
        },
        {
          text: clock((12 - h) * 60 + m),
          why: t("The minute hand is reversed too, not just the hour hand.", "分针也左右翻转了，不只是时针。"),
        },
      ],
      solution: withCheck(
        t(
          `The image is reversed left to right about the line from 12 to 6, so the real time is $12{:}00 - ${clock(seen).en} = ${clock(real).en}$.`,
          `像以 12 与 6 的连线为轴左右翻转，所以实际时间是 $12{:}00 - ${clock(seen).en} = ${clock(real).en}$。`,
        ),
        t(
          `${clock(real).en} + ${clock(seen).en} adds up to 12:00, as the two readings mirror each other. ✓`,
          `${clock(real).en} 与 ${clock(seen).en} 相加正好是 12:00，两个读数互为镜像。✓`,
        ),
      ),
    });
  },
};

/** planeMirrorProblems teaches moving mirrors, full-length mirrors and clocks seen in mirrors. */
export const planeMirrorProblems: TopicDef = {
  id: "plane-mirror-problems-middle",
  title: t("Problems with Plane Mirrors", "平面镜成像的应用"),
  summary: t(
    "Find how far an image moves when the mirror moves, the shortest mirror that shows a whole body, and the real time on a clock seen in a mirror.",
    "求平面镜移动时像移动的距离、能照全身的最短镜子，以及镜中钟表的实际时间。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["plane-mirror-images"],
  encompasses: [],
  intro: t(
    `A plane mirror makes an image the same size as the object, as far behind the mirror as the object is in front, and reversed left to right.

These three facts answer some puzzling questions. Why does a shop's dressing mirror not need to be as tall as you? Why does the image jump twice as far when the mirror is moved? Why does a clock in the mirror seem to run at the wrong time?

In this lesson we use the symmetry of the image to answer them.`,
    `平面镜所成的像与物体大小相等，像到镜面的距离等于物体到镜面的距离，而且左右相反。

这三点可以回答一些有趣的问题：商店的穿衣镜为什么不必和人一样高？移动镜子时像为什么移动两倍的距离？镜子里的钟为什么显示错误的时间？

这节课利用像与物的对称来回答这些问题。`,
  ),
  knowledgePoints: [movingMirror, fullLengthMirror, clockInMirror],
};

// Steering light with mirrors

/** sunCases are the Sun's height above the horizon in degrees and where the light is to go. */
const sunCases = [
  [30, "down"],
  [40, "onward"],
  [60, "up"],
  [50, "back"],
  [20, "down"],
  [70, "onward"],
  [30, "up"],
  [36, "back"],
  [64, "down"],
  [24, "onward"],
  [40, "up"],
  [76, "back"],
] as const;

const sunWhere = {
  down: { en: "straight down a dry well", zh: "竖直向下射入枯井", between: (a: number) => 90 + a, mirror: (a: number) => 45 + a / 2 },
  up: {
    en: "straight up the shaft above it",
    zh: "竖直向上射入上方的竖井",
    between: (a: number) => 90 - a,
    mirror: (a: number) => 45 - a / 2,
  },
  onward: {
    en: "horizontally onward into a tunnel, in the direction the light was going",
    zh: "沿光原来前进的方向水平射入隧道",
    between: (a: number) => 180 - a,
    mirror: (a: number) => a / 2,
  },
  back: {
    en: "horizontally back towards the side the Sun is on, into a cave",
    zh: "水平射回太阳所在的一侧，进入山洞",
    between: (a: number) => a,
    mirror: (a: number) => 90 - a / 2,
  },
} as const;

const sunlightMirror: KnowledgePointDef = {
  id: "placing-a-mirror-to-steer-light-middle",
  title: t("Placing a mirror to steer sunlight", "用平面镜改变光的方向"),
  explanation: t(
    `To send light in a chosen direction with a plane mirror, work backwards from the law of reflection:

1. Find the angle $\\theta$ between the incident ray and the reflected ray you want.
2. The normal bisects it, so the angle of incidence is $i = \\frac{\\theta}{2}$.
3. The mirror is perpendicular to the normal, so it makes $90^{\\circ} - i$ with each ray. From that, find its angle with the horizontal.

For sunlight $30^{\\circ}$ above the horizon sent straight down a well: $\\theta = 90^{\\circ} + 30^{\\circ} = 120^{\\circ}$, $i = 60^{\\circ}$, and the mirror makes $60^{\\circ}$ with the horizontal.

> **Watch out.** The angle you are asked for is between the **mirror** and the horizontal, not between the normal and anything. Draw the two rays first, then the normal between them, then the mirror across the normal.`,
    `要用平面镜把光射向指定方向，可以由反射定律倒推：

1. 求入射光线与所需反射光线的夹角 $\\theta$。
2. 法线平分这个夹角，所以入射角 $i = \\frac{\\theta}{2}$。
3. 镜面与法线垂直，所以镜面与每条光线的夹角都是 $90^{\\circ} - i$。由此求出镜面与水平面的夹角。

太阳光与水平面成 $30^{\\circ}$，要竖直射入井底：$\\theta = 90^{\\circ} + 30^{\\circ} = 120^{\\circ}$，$i = 60^{\\circ}$，镜面与水平面成 $60^{\\circ}$。

> **注意。** 题目问的是**镜面**与水平面的夹角，不是法线的。先画出两条光线，再画出它们夹角的平分线（法线），最后画出与法线垂直的镜面。`,
  ),
  generate(rng) {
    const [a, where] = rng.cycle(sunCases);
    const w = sunWhere[where];
    const theta = w.between(a);
    const i = theta / 2;
    const beta = w.mirror(a);
    const deg = (x: number) => qty(n(x), "°");
    return quantityProblem({
      prompt: t(
        `Sunlight arrives at $${deg(a)}$ above the horizontal. A plane mirror is to reflect it ${w.en}. What acute angle must the mirror make with the horizontal?`,
        `太阳光与水平面成 $${deg(a)}$ 射来。要用平面镜把它${w.zh}，镜面与水平面所成的锐角应为多大？`,
      ),
      answer: n(beta),
      unit: "°",
      mistakes: [
        {
          value: n(i),
          why: t(
            "That is the angle of incidence, measured from the normal, not the mirror's angle with the horizontal.",
            "那是入射角，是从法线量起的，不是镜面与水平面的夹角。",
          ),
        },
        { value: n(90 - beta), why: t("That is the angle between the mirror and the vertical.", "那是镜面与竖直方向的夹角。") },
        {
          value: n(a),
          why: t(
            "The mirror must bisect the turn of the light; it is not parallel to the sunlight's slope.",
            "镜面的方向由入射光和反射光共同决定，不等于阳光的倾角。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The incident and reflected rays make $\\theta = ${deg(theta)}$. The normal bisects it, so $i = ${deg(i)}$, and the mirror, perpendicular to the normal, makes $90^{\\circ} - ${deg(i)} = ${deg(90 - i)}$ with each ray. Placing it that way between the two rays, it makes **$${deg(beta)}$** with the horizontal.`,
          `入射光线与反射光线的夹角 $\\theta = ${deg(theta)}$。法线平分它，所以 $i = ${deg(i)}$；镜面与法线垂直，与每条光线的夹角都是 $90^{\\circ} - ${deg(i)} = ${deg(90 - i)}$。这样放在两条光线之间，镜面与水平面成 **$${deg(beta)}$**。`,
        ),
        t(
          `The angles of incidence and reflection are both $${deg(i)}$, as the law of reflection requires. ✓`,
          `入射角和反射角都是 $${deg(i)}$，符合反射定律。✓`,
        ),
      ),
    });
  },
};

/** twoMirrorCases are the angle between two plane mirrors and the angle of incidence on the first, in degrees. */
const twoMirrorCases = [
  [90, 30],
  [90, 55],
  [60, 20],
  [120, 50],
  [100, 40],
  [80, 25],
  [90, 70],
  [70, 15],
  [110, 35],
  [60, 45],
  [120, 75],
  [75, 30],
] as const;

const twoMirrors: KnowledgePointDef = {
  id: "light-between-two-mirrors-middle",
  title: t("Light reflected by two mirrors", "光在两块平面镜间的反射"),
  explanation: t(
    `Two plane mirrors meet at an angle $\\alpha$. A ray strikes the first with angle of incidence $i$, so it leaves making $90^{\\circ} - i$ with that mirror. The two mirrors and the ray between them form a triangle, whose angles add to $180^{\\circ}$. So the ray meets the second mirror at $180^{\\circ} - \\alpha - (90^{\\circ} - i)$, and the angle of incidence there is

$$i_2 = 90^{\\circ} - \\left[180^{\\circ} - \\alpha - (90^{\\circ} - i)\\right] = \\alpha - i.$$

For mirrors at right angles, $i_2 = 90^{\\circ} - i$, and the light comes back parallel to the way it came: the idea of the corner reflectors on bicycles and on the Moon.

> **Watch out.** Angles of incidence are measured from the normal; the triangle uses the angles between the ray and the mirrors. Convert carefully between the two.`,
    `两块平面镜的夹角为 $\\alpha$。光以入射角 $i$ 射到第一块镜子上，反射光与这块镜面成 $90^{\\circ} - i$。两块镜子和它们之间的光线构成一个三角形，内角和为 $180^{\\circ}$。所以光线与第二块镜面成 $180^{\\circ} - \\alpha - (90^{\\circ} - i)$，在那里的入射角为

$$i_2 = 90^{\\circ} - \\left[180^{\\circ} - \\alpha - (90^{\\circ} - i)\\right] = \\alpha - i.$$

两块镜子互相垂直时，$i_2 = 90^{\\circ} - i$，光平行于原来的方向返回：自行车尾灯和放在月球上的角反射器就是这个道理。

> **注意。** 入射角从法线量起，而三角形用的是光线与镜面的夹角。两者要仔细换算。`,
  ),
  generate(rng) {
    const [al, i] = rng.cycle(twoMirrorCases);
    const deg = (x: number) => qty(n(x), "°");
    const i2 = al - i;
    const glance = 180 - al - (90 - i);
    return quantityProblem({
      prompt: t(
        `Two plane mirrors meet at $${deg(al)}$. A ray strikes the first mirror with an angle of incidence of $${deg(i)}$ and, after reflecting, strikes the second. What is the angle of reflection at the second mirror?`,
        `两块平面镜的夹角为 $${deg(al)}$。一条光线以 $${deg(i)}$ 的入射角射到第一块镜子上，反射后射到第二块镜子上。在第二块镜子上的反射角是多大？`,
      ),
      answer: n(i2),
      unit: "°",
      mistakes: [
        {
          value: n(glance),
          why: t(
            "That is the angle between the ray and the second mirror; the angle of reflection is measured from the normal.",
            "那是光线与第二块镜面的夹角，反射角要从法线量起。",
          ),
        },
        {
          value: n(i),
          why: t("The second angle of incidence depends on the angle between the mirrors.", "第二次的入射角与两镜的夹角有关。"),
        },
        ...(al !== 90
          ? [
              {
                value: n(90 - i),
                why: t(
                  "$90^{\\circ} - i$ holds only for mirrors at right angles; here use $\\alpha - i$.",
                  "$90^{\\circ} - i$ 只适用于两镜互相垂直，这里要用 $\\alpha - i$。",
                ),
              },
            ]
          : []),
      ],
      solution: withCheck(
        t(
          `The reflected ray leaves the first mirror at $90^{\\circ} - ${deg(i)} = ${deg(90 - i)}$ to it. In the triangle formed with the two mirrors, the ray meets the second mirror at $180^{\\circ} - ${deg(al)} - ${deg(90 - i)} = ${deg(glance)}$. The angle of incidence there is $90^{\\circ} - ${deg(glance)} = ${deg(i2)}$, and the angle of reflection equals it: **$${deg(i2)}$**.`,
          `反射光与第一块镜面成 $90^{\\circ} - ${deg(i)} = ${deg(90 - i)}$。在由两块镜子和光线构成的三角形中，光线与第二块镜面成 $180^{\\circ} - ${deg(al)} - ${deg(90 - i)} = ${deg(glance)}$。那里的入射角是 $90^{\\circ} - ${deg(glance)} = ${deg(i2)}$，反射角等于入射角：**$${deg(i2)}$**。`,
        ),
        t(
          `By the shortcut, $\\alpha - i = ${al} - ${i} = ${i2}$, the same. ✓`,
          `用简便公式，$\\alpha - i = ${al} - ${i} = ${i2}$，结果相同。✓`,
        ),
      ),
    });
  },
};

/** mirrorAngles are angles between two mirrors, in degrees, that divide 360 an even number of times. */
const mirrorAngles = [90, 60, 45, 36, 30, 180, 20, 18, 15, 12, 10, 22.5] as const;

const imagesInTwoMirrors: KnowledgePointDef = {
  id: "images-in-two-mirrors-middle",
  title: t("Images in two mirrors", "两块平面镜所成像的个数"),
  explanation: t(
    `An object between two plane mirrors that meet at an angle $\\alpha$ forms images in each mirror, and those images form images in the other mirror, and so on. The images all lie on a circle around the line where the mirrors meet. When $\\frac{360^{\\circ}}{\\alpha}$ is an even whole number, the number of images is

$$N = \\frac{360^{\\circ}}{\\alpha} - 1.$$

Mirrors at $90^{\\circ}$ give $3$ images, at $60^{\\circ}$ give $5$: this is how a **kaleidoscope** makes its patterns. Parallel mirrors ($\\alpha$ near $0$) give a long row of images.

> **Watch out.** Do not forget to subtract $1$: the circle of $\\frac{360^{\\circ}}{\\alpha}$ places includes the object itself.`,
    `物体放在夹角为 $\\alpha$ 的两块平面镜之间，在每块镜子里成像，这些像又在另一块镜子里成像，如此继续。所有的像都在以两镜交线为轴的一个圆上。当 $\\frac{360^{\\circ}}{\\alpha}$ 是偶数时，像的个数为

$$N = \\frac{360^{\\circ}}{\\alpha} - 1.$$

两镜成 $90^{\\circ}$ 时成 $3$ 个像，成 $60^{\\circ}$ 时成 $5$ 个像：**万花筒**就是这样形成图案的。两镜平行（$\\alpha$ 接近 $0$）时，会形成一长串像。

> **注意。** 别忘了减 $1$：圆上的 $\\frac{360^{\\circ}}{\\alpha}$ 个位置中包括物体本身。`,
  ),
  generate(rng) {
    const al = rng.cycle(mirrorAngles);
    const places = 360 / al;
    const N = places - 1;
    return quantityProblem({
      prompt: t(
        `A candle stands between two plane mirrors that meet at $${qty(n(al), "°")}$. How many images of the candle are formed?`,
        `一支蜡烛放在夹角为 $${qty(n(al), "°")}$ 的两块平面镜之间。共成几个蜡烛的像？`,
      ),
      answer: n(N),
      unit: "",
      mistakes: [
        {
          value: n(places),
          why: t(
            "The $\\frac{360^{\\circ}}{\\alpha}$ places include the candle itself; subtract $1$.",
            "$\\frac{360^{\\circ}}{\\alpha}$ 个位置包括蜡烛本身，要减 $1$。",
          ),
        },
        {
          value: n(2),
          why: t(
            "Each image is itself reflected in the other mirror, giving more than two.",
            "每个像又会在另一块镜子里成像，所以不止两个。",
          ),
        },
        {
          value: n(180 / al),
          why: t(
            "Use the full circle, $360^{\\circ}$, around the line where the mirrors meet.",
            "要用绕两镜交线的整个圆周 $360^{\\circ}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The candle and its images sit at $\\frac{360^{\\circ}}{${al}^{\\circ}} = ${places}$ places around the line where the mirrors meet. One of them is the candle itself, so there are $${places} - 1 = ${N}$ images.`,
          `蜡烛和它的像分布在绕两镜交线的 $\\frac{360^{\\circ}}{${al}^{\\circ}} = ${places}$ 个位置上。其中一个是蜡烛本身，所以有 $${places} - 1 = ${N}$ 个像。`,
        ),
        t(
          al === 180
            ? "Two mirrors at $180^{\\circ}$ make one flat mirror, which forms one image. ✓"
            : `The smaller the angle, the more images, and $${al}^{\\circ}$ gives $${N}$. ✓`,
          al === 180 ? "两镜成 $180^{\\circ}$ 就是一块平面镜，只成一个像。✓" : `夹角越小，像越多；$${al}^{\\circ}$ 时有 $${N}$ 个。✓`,
        ),
      ),
    });
  },
};

/** steeringLight teaches turning light with one or two plane mirrors. */
export const steeringLight: TopicDef = {
  id: "steering-light-with-mirrors-middle",
  title: t("Steering Light with Mirrors", "用平面镜控制光路"),
  summary: t(
    "Place a mirror to send sunlight where it is wanted, follow a ray between two mirrors, and count the images two mirrors form.",
    "放置平面镜把阳光射向需要的方向，追踪光在两块平面镜之间的路径，并数出两块平面镜所成像的个数。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["plane-mirror-images"],
  encompasses: [],
  intro: t(
    `A mirror can send sunlight down a dark well, round a corner of a periscope or back to where it came from, as the reflectors on a bicycle do.

To make light go where you want, you only need the law of reflection: the normal halves the angle between the incoming and outgoing rays, and the mirror lies across the normal.

With two mirrors, the ray reflects twice and the images multiply, which is the secret of the kaleidoscope.`,
    `平面镜可以把阳光射入幽暗的井底，在潜望镜中拐弯，或者像自行车尾灯那样把光沿原方向送回去。

要让光射向想要的方向，只需用反射定律：法线平分入射光线与反射光线的夹角，镜面与法线垂直。

用两块镜子时，光反射两次，像也成倍增加，这就是万花筒的奥秘。`,
  ),
  knowledgePoints: [sunlightMirror, twoMirrors, imagesInTwoMirrors],
};

// Microscopes and telescopes

const lensImageCats = {
  enlargedReal: {
    name: t("An enlarged, inverted real image", "倒立、放大的实像"),
    not: t(
      "An enlarged real image needs the object between f and 2f, as in a projector.",
      "成倒立放大的实像时，物体在一倍焦距和二倍焦距之间，像投影仪那样。",
    ),
  },
  virtual: {
    name: t("An enlarged, upright virtual image", "正立、放大的虚像"),
    not: t(
      "An upright virtual image needs the object inside the focal length, as in a magnifying glass.",
      "成正立放大的虚像时，物体在一倍焦距以内，像放大镜那样。",
    ),
  },
  reducedReal: {
    name: t("A reduced, inverted real image", "倒立、缩小的实像"),
    not: t("A reduced real image needs the object beyond 2f, as in a camera.", "成倒立缩小的实像时，物体在二倍焦距以外，像照相机那样。"),
  },
} as const;

const lensImageCases: readonly Case<keyof typeof lensImageCats>[] = [
  {
    q: t("What image does the objective of a microscope form of the specimen on the slide?", "显微镜的物镜对载物片上的标本成什么像？"),
    k: "enlargedReal",
    reason: t(
      "The specimen sits just beyond the objective's focus, between f and 2f, like a slide in a projector: **an enlarged, inverted real image**.",
      "标本在物镜焦点稍外，在一倍焦距和二倍焦距之间，像投影仪中的胶片：**倒立、放大的实像**。",
    ),
  },
  {
    q: t("What image does the eyepiece of a microscope form of the objective's image?", "显微镜的目镜对物镜所成的像再成什么像？"),
    k: "virtual",
    reason: t(
      "The first image lies inside the eyepiece's focal length, so the eyepiece acts as a magnifying glass: **an enlarged, upright virtual image**.",
      "物镜的像在目镜焦距以内，目镜相当于放大镜：**正立、放大的虚像**。",
    ),
  },
  {
    q: t("What image does the objective of a telescope form of a distant tower?", "望远镜的物镜对远处的塔成什么像？"),
    k: "reducedReal",
    reason: t(
      "The tower is far beyond 2f, as for a camera: **a reduced, inverted real image**, near the focus.",
      "塔远在二倍焦距以外，像照相机那样：**倒立、缩小的实像**，在焦点附近。",
    ),
  },
  {
    q: t("What image does the eyepiece of a telescope form of the objective's image?", "望远镜的目镜对物镜所成的像再成什么像？"),
    k: "virtual",
    reason: t(
      "The objective's image lies inside the eyepiece's focal length: **an enlarged, upright virtual image**.",
      "物镜的像在目镜焦距以内：**正立、放大的虚像**。",
    ),
  },
  {
    q: t("What image does a camera lens form of a mountain on its sensor?", "照相机镜头在感光元件上对远山成什么像？"),
    k: "reducedReal",
    reason: t("The mountain is far beyond 2f: **a reduced, inverted real image**.", "远山在二倍焦距以外：**倒立、缩小的实像**。"),
  },
  {
    q: t("What image does a slide projector's lens form on the screen?", "幻灯机的镜头在银幕上成什么像？"),
    k: "enlargedReal",
    reason: t(
      "The slide sits between f and 2f: **an enlarged, inverted real image**; that is why slides go in upside down.",
      "幻灯片在一倍焦距和二倍焦距之间：**倒立、放大的实像**，所以幻灯片要倒着插。",
    ),
  },
  {
    q: t("What image of a stamp do you see through a magnifying glass held close to it?", "把放大镜靠近邮票观察，看到邮票的什么像？"),
    k: "virtual",
    reason: t("The stamp is inside the focal length: **an enlarged, upright virtual image**.", "邮票在焦距以内：**正立、放大的虚像**。"),
  },
  {
    q: t("What image does the lens of your eye form of a distant tree on the retina?", "眼睛的晶状体在视网膜上对远处的树成什么像？"),
    k: "reducedReal",
    reason: t("The eye works like a camera: **a reduced, inverted real image**.", "眼睛相当于照相机：**倒立、缩小的实像**。"),
  },
  {
    q: t("What image does a phone camera form of a friend standing across the room?", "手机摄像头对站在房间另一头的朋友成什么像？"),
    k: "reducedReal",
    reason: t(
      "The friend is far beyond 2f of the tiny lens: **a reduced, inverted real image**.",
      "朋友远在小镜头的二倍焦距以外：**倒立、缩小的实像**。",
    ),
  },
  {
    q: t("What image does a cinema projector form on the big screen?", "电影放映机在大银幕上成什么像？"),
    k: "enlargedReal",
    reason: t(
      "The film lies between f and 2f: **an enlarged, inverted real image**.",
      "胶片在一倍焦距和二倍焦距之间：**倒立、放大的实像**。",
    ),
  },
  {
    q: t(
      "A school microscope's lower lens, just above the slide, forms what image of a leaf cell?",
      "学校显微镜下方紧靠载物片的那个镜头，对叶片细胞成什么像？",
    ),
    k: "enlargedReal",
    reason: t(
      "That lens is the objective, with the cell between f and 2f: **an enlarged, inverted real image**.",
      "那个镜头是物镜，细胞在一倍焦距和二倍焦距之间：**倒立、放大的实像**。",
    ),
  },
  {
    q: t(
      "A sailor looks through the lens nearest his eye in a telescope. What image does that lens form?",
      "水手用望远镜观察，靠近眼睛的那个镜头成什么像？",
    ),
    k: "virtual",
    reason: t(
      "That lens is the eyepiece, acting as a magnifying glass: **an enlarged, upright virtual image**.",
      "那个镜头是目镜，相当于放大镜：**正立、放大的虚像**。",
    ),
  },
];

const objectiveAndEyepiece: KnowledgePointDef = {
  id: "objective-and-eyepiece-middle",
  title: t("What each lens does", "物镜和目镜的作用"),
  explanation: t(
    `A **microscope** and a **telescope** each have two convex lenses. The **objective** faces the object; the **eyepiece** is at the eye.

- Microscope: the specimen sits just beyond the objective's focus, which forms an **enlarged, inverted real image**, like a projector. The eyepiece magnifies that image again, like a magnifying glass, giving an **enlarged virtual image**.
- Telescope: the object is far away, so the objective forms a **reduced, inverted real image** near its focus, like a camera. The eyepiece then magnifies it like a magnifying glass. The image is smaller than the object, but much closer to the eye, so it looks larger.

> **Watch out.** A telescope's objective makes a smaller image, not a larger one; the telescope works by bringing a large angle of view, not a larger image. In both instruments, the final image is inverted.`,
    `**显微镜**和**望远镜**都有两组凸透镜。靠近物体的叫**物镜**，靠近眼睛的叫**目镜**。

- 显微镜：标本在物镜焦点稍外，物镜成**倒立、放大的实像**，相当于投影仪；目镜把这个像再放大，相当于放大镜，成**放大的虚像**。
- 望远镜：物体很远，物镜在焦点附近成**倒立、缩小的实像**，相当于照相机；目镜再像放大镜一样把它放大。这个像虽比物体小，但离眼睛近得多，所以看起来更大。

> **注意。** 望远镜的物镜成的是缩小的像，不是放大的像；望远镜靠的是增大视角。两种仪器最后看到的像都是倒立的。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      lensImageCats,
      lensImageCases,
      t(
        "Place the object relative to f and 2f of that lens: beyond 2f, between f and 2f, or inside f.",
        "判断物体在这个透镜的二倍焦距以外、一倍焦距和二倍焦距之间，还是一倍焦距以内。",
      ),
    ),
};

/** scopeCases are an objective's and an eyepiece's magnifications, a specimen's size in mm, and what is asked. */
const scopeCases = [
  { o: 10, e: 10, size: "0.02", ask: "total" },
  { o: 40, e: 10, size: "0.01", ask: "size" },
  { o: 4, e: 15, size: "0.5", ask: "objective" },
  { o: 40, e: 15, size: "0.004", ask: "total" },
  { o: 10, e: 5, size: "0.1", ask: "size" },
  { o: 100, e: 10, size: "0.002", ask: "objective" },
  { o: 4, e: 10, size: "0.3", ask: "total" },
  { o: 10, e: 16, size: "0.05", ask: "size" },
  { o: 40, e: 16, size: "0.006", ask: "objective" },
  { o: 100, e: 15, size: "0.001", ask: "total" },
  { o: 4, e: 5, size: "1.2", ask: "size" },
  { o: 10, e: 12, size: "0.025", ask: "objective" },
] as const;

const microscopeMagnification: KnowledgePointDef = {
  id: "magnification-of-a-microscope-middle",
  title: t("Magnification of a microscope", "显微镜的放大倍数"),
  explanation: t(
    `The objective enlarges the specimen by its magnification, and the eyepiece enlarges that image again by its own. So the **total magnification** is the product:

$$M = M_{\\text{objective}} \\times M_{\\text{eyepiece}}.$$

A $40\\times$ objective with a $10\\times$ eyepiece magnifies $400$ times: a cell $0.01\\ \\mathrm{mm}$ across looks $4\\ \\mathrm{mm}$ across.

> **Watch out.** Multiply the two magnifications; do not add them. A $10\\times$ and a $10\\times$ give $100\\times$, not $20\\times$.`,
    `物镜按它的放大倍数放大标本，目镜再按自己的放大倍数把这个像放大。所以**总放大倍数**是两者的乘积：

$$M = M_{\\text{物}} \\times M_{\\text{目}}.$$

$40$ 倍的物镜配 $10$ 倍的目镜，放大 $400$ 倍：直径 $0.01\\ \\mathrm{mm}$ 的细胞看起来直径有 $4\\ \\mathrm{mm}$。

> **注意。** 两个放大倍数要相乘，不是相加。$10$ 倍和 $10$ 倍得 $100$ 倍，不是 $20$ 倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(scopeCases);
    const M = c.o * c.e;
    const size = n(c.size);
    if (c.ask === "total") {
      return quantityProblem({
        prompt: t(
          `A microscope has a $${c.o}\\times$ objective and a $${c.e}\\times$ eyepiece. What is its total magnification?`,
          `显微镜的物镜是 $${c.o}$ 倍，目镜是 $${c.e}$ 倍。它的总放大倍数是多少？`,
        ),
        answer: n(M),
        unit: "",
        mistakes: [
          {
            value: n(c.o + c.e),
            why: t(
              "Each lens enlarges the image the other gives: multiply, do not add.",
              "每个镜头放大另一个镜头所成的像：要相乘，不是相加。",
            ),
          },
          { value: n(c.o), why: t("The eyepiece magnifies again; include it.", "目镜还要再放大一次，要算上它。") },
        ],
        solution: withCheck(
          t(
            `The objective enlarges $${c.o}$ times and the eyepiece enlarges that image $${c.e}$ times, so $M = ${c.o} \\times ${c.e} = ${M}$.`,
            `物镜放大 $${c.o}$ 倍，目镜再把这个像放大 $${c.e}$ 倍，所以 $M = ${c.o} \\times ${c.e} = ${M}$。`,
          ),
          t(`$${M} \\div ${c.e} = ${c.o}$, the objective. ✓`, `$${M} \\div ${c.e} = ${c.o}$，正是物镜的倍数。✓`),
        ),
      });
    }
    if (c.ask === "objective") {
      return quantityProblem({
        prompt: t(
          `A student wants a total magnification of $${M}\\times$ using a $${c.e}\\times$ eyepiece. What magnification must the objective have?`,
          `学生要用 $${c.e}$ 倍的目镜得到 $${M}$ 倍的总放大倍数。物镜应是多少倍？`,
        ),
        answer: n(c.o),
        unit: "",
        mistakes: [
          {
            value: n(M - c.e),
            why: t(
              "Magnifications multiply, so divide: $M_{\\text{objective}} = \\frac{M}{M_{\\text{eyepiece}}}$.",
              "放大倍数相乘，所以要相除：$M_{\\text{物}} = \\frac{M}{M_{\\text{目}}}$。",
            ),
          },
          {
            value: n(M * c.e),
            why: t("Divide the total by the eyepiece's magnification, do not multiply.", "要用总倍数除以目镜倍数，不是相乘。"),
          },
        ],
        solution: withCheck(
          t(
            `$M = M_{\\text{objective}} \\times M_{\\text{eyepiece}}$, so $M_{\\text{objective}} = \\frac{${M}}{${c.e}} = ${c.o}$.`,
            `$M = M_{\\text{物}} \\times M_{\\text{目}}$，所以 $M_{\\text{物}} = \\frac{${M}}{${c.e}} = ${c.o}$。`,
          ),
          t(`$${c.o} \\times ${c.e} = ${M}$. ✓`, `$${c.o} \\times ${c.e} = ${M}$。✓`),
        ),
      });
    }
    const seen = size.mul(n(M));
    return quantityProblem({
      prompt: t(
        `A cell $${qty(size, "mm")}$ across is viewed through a microscope with a $${c.o}\\times$ objective and a $${c.e}\\times$ eyepiece. How large does it appear?`,
        `用物镜 $${c.o}$ 倍、目镜 $${c.e}$ 倍的显微镜观察直径 $${qty(size, "mm")}$ 的细胞。它看起来有多大？`,
      ),
      answer: seen,
      unit: "mm",
      mistakes: [
        {
          value: size.mul(n(c.o + c.e)),
          why: t("The total magnification is the product of the two, not their sum.", "总放大倍数是两者的乘积，不是和。"),
        },
        { value: size.mul(n(c.o)), why: t("The eyepiece enlarges the image again.", "目镜还要再放大一次。") },
      ],
      solution: withCheck(
        t(
          `The total magnification is $${c.o} \\times ${c.e} = ${M}$, so the cell appears $${show(size)} \\times ${M} = ${qty(seen, "mm")}$ across.`,
          `总放大倍数是 $${c.o} \\times ${c.e} = ${M}$，所以细胞看起来直径为 $${show(size)} \\times ${M} = ${qty(seen, "mm")}$。`,
        ),
        t(
          `$${show(seen)} \\div ${show(size)} = ${M}$, the total magnification. ✓`,
          `$${show(seen)} \\div ${show(size)} = ${M}$，正是总放大倍数。✓`,
        ),
      ),
    });
  },
};

/** telescopeCases are the focal lengths of a telescope's objective and eyepiece, in cm, and what is asked. */
const telescopeCases = [
  { fo: 100, fe: 5, ask: "M" },
  { fo: 90, fe: 3, ask: "L" },
  { fo: 120, fe: 4, ask: "fe" },
  { fo: 60, fe: 2.5, ask: "M" },
  { fo: 80, fe: 2, ask: "L" },
  { fo: 150, fe: 6, ask: "fe" },
  { fo: 45, fe: 1.5, ask: "M" },
  { fo: 200, fe: 8, ask: "L" },
  { fo: 75, fe: 2.5, ask: "fe" },
  { fo: 96, fe: 4, ask: "M" },
  { fo: 50, fe: 2, ask: "L" },
  { fo: 180, fe: 4.5, ask: "fe" },
] as const;

const telescopeFocal: KnowledgePointDef = {
  id: "telescope-focal-lengths-middle",
  title: t("Focal lengths of a telescope", "望远镜的焦距"),
  explanation: t(
    `In a simple astronomical telescope, the objective has a long focal length $f_o$ and the eyepiece a short one $f_e$. Light from a distant star comes to a focus a distance $f_o$ behind the objective; the eyepiece is placed so that this image is at its own focus. So, focused on a distant object:

- the length of the tube is $L = f_o + f_e$;
- the telescope makes the object look $M = \\frac{f_o}{f_e}$ times larger, in angle.

A $100\\ \\mathrm{cm}$ objective with a $5\\ \\mathrm{cm}$ eyepiece gives $M = 20$ in a tube $105\\ \\mathrm{cm}$ long.

> **Watch out.** For a large magnification the objective needs the **long** focal length and the eyepiece the short one, not the other way round.`,
    `简单的天文望远镜中，物镜的焦距 $f_o$ 长，目镜的焦距 $f_e$ 短。远处星星的光会聚在物镜后 $f_o$ 处，目镜放在使这个像正好在它焦点上的位置。所以对远处物体调好焦时：

- 镜筒长 $L = f_o + f_e$；
- 望远镜使物体看起来（视角）放大 $M = \\frac{f_o}{f_e}$ 倍。

$100\\ \\mathrm{cm}$ 的物镜配 $5\\ \\mathrm{cm}$ 的目镜，$M = 20$，镜筒长 $105\\ \\mathrm{cm}$。

> **注意。** 要得到大的放大倍数，物镜的焦距要**长**，目镜的焦距要短，不能反过来。`,
  ),
  generate(rng) {
    const c = rng.cycle(telescopeCases);
    const [fo, fe] = [n(c.fo), n(c.fe)];
    const M = fo.div(fe);
    if (c.ask === "M") {
      return quantityProblem({
        prompt: t(
          `A telescope has an objective of focal length $${qty(fo, "cm")}$ and an eyepiece of focal length $${qty(fe, "cm")}$. What is its magnification?`,
          `望远镜物镜的焦距为 $${qty(fo, "cm")}$，目镜的焦距为 $${qty(fe, "cm")}$。它的放大倍数是多少？`,
        ),
        answer: M,
        unit: "",
        mistakes: [
          {
            value: fe.div(fo),
            why: t(
              "The objective's long focal length goes on top: $M = \\frac{f_o}{f_e}$.",
              "物镜的长焦距在分子上：$M = \\frac{f_o}{f_e}$。",
            ),
          },
          {
            value: fo.mul(fe),
            why: t(
              "Divide the focal lengths; magnifications of lenses multiply, but here it is one ratio.",
              "焦距要相除：$M = \\frac{f_o}{f_e}$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$M = \\frac{f_o}{f_e} = \\frac{${show(fo)}}{${show(fe)}} = ${show(M)}$.`,
            `$M = \\frac{f_o}{f_e} = \\frac{${show(fo)}}{${show(fe)}} = ${show(M)}$。`,
          ),
          t(`The objective's focal length is the longer, so $M > 1$. ✓`, `物镜焦距较长，所以 $M > 1$。✓`),
        ),
      });
    }
    if (c.ask === "L") {
      const L = fo.add(fe);
      return quantityProblem({
        prompt: t(
          `A telescope has an objective of focal length $${qty(fo, "cm")}$ and an eyepiece of focal length $${qty(fe, "cm")}$. Focused on a distant star, about how long is the distance between the two lenses?`,
          `望远镜物镜的焦距为 $${qty(fo, "cm")}$，目镜的焦距为 $${qty(fe, "cm")}$。对遥远的星星调好焦时，两个镜头之间的距离约为多少？`,
        ),
        answer: L,
        unit: "cm",
        mistakes: [
          {
            value: fo,
            why: t(
              "The eyepiece sits a further $f_e$ beyond the image at the objective's focus.",
              "目镜还要在物镜焦点处的像之后再放 $f_e$。",
            ),
          },
          {
            value: fo.sub(fe),
            why: t(
              "The image lies between the lenses, at the focus of both: add the focal lengths.",
              "像在两镜之间，同时在两者的焦点上：焦距要相加。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `The star's image forms $f_o$ behind the objective, and the eyepiece is $f_e$ beyond it, so $L = ${show(fo)} + ${show(fe)} = ${qty(L, "cm")}$.`,
            `星星的像在物镜后 $f_o$ 处，目镜在像后 $f_e$ 处，所以 $L = ${show(fo)} + ${show(fe)} = ${qty(L, "cm")}$。`,
          ),
          t(
            `The tube is a little longer than the objective's focal length, as expected for a long objective. ✓`,
            `镜筒比物镜焦距稍长，符合长焦物镜的特点。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `A telescope's objective has focal length $${qty(fo, "cm")}$. What eyepiece focal length gives a magnification of $${show(M)}$?`,
        `望远镜物镜的焦距为 $${qty(fo, "cm")}$。要得到 $${show(M)}$ 倍的放大倍数，目镜的焦距应是多少？`,
      ),
      answer: fe,
      unit: "cm",
      mistakes: [
        {
          value: fo.mul(M),
          why: t(
            "$M = \\frac{f_o}{f_e}$, so $f_e = \\frac{f_o}{M}$: divide.",
            "$M = \\frac{f_o}{f_e}$，所以 $f_e = \\frac{f_o}{M}$：要相除。",
          ),
        },
        {
          value: fo.sub(M),
          why: t("The focal lengths are in the ratio $M$; they do not differ by $M$.", "两焦距之比为 $M$，不是相差 $M$。"),
        },
      ],
      solution: withCheck(
        t(
          `From $M = \\frac{f_o}{f_e}$, $f_e = \\frac{f_o}{M} = \\frac{${show(fo)}}{${show(M)}} = ${qty(fe, "cm")}$.`,
          `由 $M = \\frac{f_o}{f_e}$，得 $f_e = \\frac{f_o}{M} = \\frac{${show(fo)}}{${show(M)}} = ${qty(fe, "cm")}$。`,
        ),
        t(`$\\frac{${show(fo)}}{${show(fe)}} = ${show(M)}$. ✓`, `$\\frac{${show(fo)}}{${show(fe)}} = ${show(M)}$。✓`),
      ),
    });
  },
};

/** microscopesAndTelescopes teaches how the two lenses of a microscope and of a telescope work together. */
export const microscopesAndTelescopes: TopicDef = {
  id: "microscopes-and-telescopes-middle",
  title: t("Microscopes and Telescopes", "显微镜和望远镜"),
  summary: t(
    "Say what image the objective and the eyepiece each form, find a microscope's magnification, and relate a telescope's magnification and length to its focal lengths.",
    "说出物镜和目镜各成什么像，求显微镜的放大倍数，由焦距求望远镜的放大倍数和镜筒长度。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["cameras-projectors-and-magnifiers"],
  encompasses: [],
  intro: t(
    `One convex lens can act as a camera, a projector or a magnifying glass. Put two of them in a tube and you can see a living cell or the moons of Jupiter.

In a microscope the first lens works like a projector and the second like a magnifier; in a telescope the first works like a camera and the second again like a magnifier.

In this lesson we see what image each lens forms and how the two together decide how much larger things look.`,
    `一个凸透镜可以当照相机、投影仪或放大镜用。把两个凸透镜装进一个镜筒，就能看清活细胞或木星的卫星。

显微镜中，第一个透镜相当于投影仪，第二个相当于放大镜；望远镜中，第一个相当于照相机，第二个同样相当于放大镜。

这节课来看每个透镜各成什么像，以及两者合起来使物体看起来放大多少。`,
  ),
  knowledgePoints: [objectiveAndEyepiece, microscopeMagnification, telescopeFocal],
};

// Inaccurate thermometers

/** faultyTrueCases are what a wrongly marked thermometer reads in ice water and in boiling water, and a reading, in °C. */
const faultyTrueCases = [
  [4, 94, 49],
  [-2, 103, 61],
  [3, 93, 48],
  [-4, 91, 53],
  [2, 82, 22],
  [5, 95, 32],
  [-3, 102, 39],
  [6, 86, 66],
  [1, 96, 77],
  [-5, 90, 33],
  [2, 92, 65],
  [4, 84, 40],
] as const;

/** faultyReadingCases are what a wrongly marked thermometer reads in ice water and in boiling water, and a true temperature, in °C. */
const faultyReadingCases = [
  [2, 97, 60],
  [5, 85, 50],
  [6, 86, 40],
  [2, 82, 35],
  [-3, 92, 20],
  [4, 99, 40],
  [-1, 104, 80],
  [3, 88, 60],
  [-2, 93, 40],
  [1, 91, 30],
  [-4, 101, 60],
  [3, 83, 75],
] as const;

/** faultySameCases are what a wrongly marked thermometer reads in ice water and in boiling water, in °C. */
const faultySameCases = [
  [4, 94],
  [-2, 103],
  [5, 95],
  [2, 97],
  [3, 93],
  [6, 96],
  [2, 92],
  [-3, 102],
  [1, 96],
  [4, 84],
  [-4, 101],
  [8, 88],
] as const;

/** faultySetup states what a wrongly marked thermometer reads at the two fixed points. */
const faultySetup = (a: string, b: string) =>
  t(
    `A thermometer has evenly spaced marks, but they are in the wrong places. In a mixture of ice and water it reads $${a}\\ ^{\\circ}\\mathrm{C}$; in boiling water at standard atmospheric pressure it reads $${b}\\ ^{\\circ}\\mathrm{C}$.`,
    `一支温度计刻度均匀，但标得不准。把它插入冰水混合物中，示数为 $${a}\\ ^{\\circ}\\mathrm{C}$；插入一个标准大气压下的沸水中，示数为 $${b}\\ ^{\\circ}\\mathrm{C}$。`,
  );

const faultyExplanation = t(
  `A thermometer with evenly spaced marks can still be wrong if the marks were put in the wrong places. Suppose it reads $a$ in ice water ($0\\ ^{\\circ}\\mathrm{C}$) and $b$ in boiling water at standard pressure ($100\\ ^{\\circ}\\mathrm{C}$). Then $b - a$ of its divisions stand for $100\\ ^{\\circ}\\mathrm{C}$, so each division is worth $\\frac{100}{b - a}\\ ^{\\circ}\\mathrm{C}$. A reading $x$ is $x - a$ divisions above the ice point:

$$T = \\frac{100\\,(x - a)}{b - a}, \\qquad x = a + \\frac{T\\,(b - a)}{100}.$$

The two scales agree where $x = T$, which gives $T = \\frac{100\\,a}{100 - b + a}$.

> **Watch out.** Count divisions from the ice point $a$, not from $0$, and remember each division is not $1\\ ^{\\circ}\\mathrm{C}$.`,
  `刻度均匀的温度计，如果刻度标的位置不对，示数也不准。设它在冰水混合物（$0\\ ^{\\circ}\\mathrm{C}$）中示数为 $a$，在标准大气压下的沸水（$100\\ ^{\\circ}\\mathrm{C}$）中示数为 $b$。那么它的 $b - a$ 格代表 $100\\ ^{\\circ}\\mathrm{C}$，每格表示 $\\frac{100}{b - a}\\ ^{\\circ}\\mathrm{C}$。示数 $x$ 比冰点高 $x - a$ 格：

$$T = \\frac{100\\,(x - a)}{b - a}, \\qquad x = a + \\frac{T\\,(b - a)}{100}.$$

两种读数相等的地方 $x = T$，解得 $T = \\frac{100\\,a}{100 - b + a}$。

> **注意。** 格数要从冰点示数 $a$ 数起，不是从 $0$ 数起；而且每格并不是 $1\\ ^{\\circ}\\mathrm{C}$。`,
);

const faultyTrue: KnowledgePointDef = {
  id: "true-temperature-from-a-faulty-thermometer-middle",
  title: t("The true temperature from a faulty thermometer", "用不准的温度计求实际温度"),
  explanation: faultyExplanation,
  generate(rng) {
    const [a, b, x] = rng.cycle(faultyTrueCases).map(n) as [Q, Q, Q];
    const T = n(100).mul(x.sub(a)).div(b.sub(a));
    return quantityProblem({
      prompt: t(
        `${faultySetup(show(a), show(b)).en} Placed in warm water, it reads $${show(x)}\\ ^{\\circ}\\mathrm{C}$. What is the true temperature of the water?`,
        `${faultySetup(show(a), show(b))["zh-CN"]}把它放入一杯温水中，示数为 $${show(x)}\\ ^{\\circ}\\mathrm{C}$。水的实际温度是多少？`,
      ),
      answer: T,
      unit: "°C",
      mistakes: [
        {
          value: x.sub(a),
          why: t(
            "Each division is worth $\\frac{100}{b - a}\\ ^{\\circ}\\mathrm{C}$, not $1\\ ^{\\circ}\\mathrm{C}$.",
            "每格表示 $\\frac{100}{b - a}\\ ^{\\circ}\\mathrm{C}$，不是 $1\\ ^{\\circ}\\mathrm{C}$。",
          ),
        },
        {
          value: n(100).mul(x).div(b.sub(a)),
          why: t("Count the divisions from the ice point $a$, not from $0$.", "格数要从冰点示数 $a$ 数起，不是从 $0$ 数起。"),
        },
        {
          value: x,
          why: t("The thermometer is wrongly marked, so its reading is not the true temperature.", "温度计不准，示数不是实际温度。"),
        },
      ],
      solution: withCheck(
        t(
          `$${show(b.sub(a))}$ divisions stand for $100\\ ^{\\circ}\\mathrm{C}$. The reading is $${show(x)} - (${show(a)}) = ${show(x.sub(a))}$ divisions above the ice point, so

$$T = \\frac{100 \\times ${show(x.sub(a))}}{${show(b.sub(a))}} ${approx(T)} ${qty(T, "°C")}.$$`,
          `$${show(b.sub(a))}$ 格代表 $100\\ ^{\\circ}\\mathrm{C}$。示数比冰点高 $${show(x)} - (${show(a)}) = ${show(x.sub(a))}$ 格，所以

$$T = \\frac{100 \\times ${show(x.sub(a))}}{${show(b.sub(a))}} ${approx(T)} ${qty(T, "°C")}.$$`,
        ),
        t(
          `Going back: $${show(a)} + \\frac{${show(T)} \\times ${show(b.sub(a))}}{100} = ${show(x)}$, the reading. ✓`,
          `反过来算：$${show(a)} + \\frac{${show(T)} \\times ${show(b.sub(a))}}{100} = ${show(x)}$，正是示数。✓`,
        ),
      ),
    });
  },
};

const faultyReading: KnowledgePointDef = {
  id: "reading-of-a-faulty-thermometer-middle",
  title: t("What a faulty thermometer reads", "不准的温度计的示数"),
  explanation: faultyExplanation,
  generate(rng) {
    const [a, b, T] = rng.cycle(faultyReadingCases).map(n) as [Q, Q, Q];
    const x = a.add(T.mul(b.sub(a)).div(n(100)));
    return quantityProblem({
      prompt: t(
        `${faultySetup(show(a), show(b)).en} What does it read in water whose true temperature is $${show(T)}\\ ^{\\circ}\\mathrm{C}$?`,
        `${faultySetup(show(a), show(b))["zh-CN"]}把它放入实际温度为 $${show(T)}\\ ^{\\circ}\\mathrm{C}$ 的水中，示数是多少？`,
      ),
      answer: x,
      unit: "°C",
      mistakes: [
        {
          value: T.add(a),
          why: t(
            "Each true degree moves the liquid $\\frac{b - a}{100}$ of a division, not one division.",
            "实际温度每升高 $1\\ ^{\\circ}\\mathrm{C}$，液柱移动 $\\frac{b - a}{100}$ 格，不是一格。",
          ),
        },
        {
          value: T.mul(b.sub(a)).div(n(100)),
          why: t("Start from the reading $a$ at the ice point, not from $0$.", "要从冰点的示数 $a$ 算起，不是从 $0$ 算起。"),
        },
        {
          value: T,
          why: t("The thermometer is wrongly marked, so it does not show the true temperature.", "温度计不准，示数不等于实际温度。"),
        },
      ],
      solution: withCheck(
        t(
          `$100\\ ^{\\circ}\\mathrm{C}$ covers $${show(b.sub(a))}$ divisions, so $${show(T)}\\ ^{\\circ}\\mathrm{C}$ covers $\\frac{${show(T)} \\times ${show(b.sub(a))}}{100} = ${show(x.sub(a))}$ divisions above the ice point, which reads $${show(a)}$. So the reading is

$$x = ${show(a)} + ${show(x.sub(a))} = ${qty(x, "°C")}.$$`,
          `$100\\ ^{\\circ}\\mathrm{C}$ 对应 $${show(b.sub(a))}$ 格，所以 $${show(T)}\\ ^{\\circ}\\mathrm{C}$ 对应冰点以上 $\\frac{${show(T)} \\times ${show(b.sub(a))}}{100} = ${show(x.sub(a))}$ 格，而冰点示数为 $${show(a)}$。所以示数为

$$x = ${show(a)} + ${show(x.sub(a))} = ${qty(x, "°C")}.$$`,
        ),
        t(
          `Going back: $\\frac{100 \\times (${show(x)} - ${show(a)})}{${show(b.sub(a))}} = ${show(T)}$, the true temperature. ✓`,
          `反过来算：$\\frac{100 \\times (${show(x)} - ${show(a)})}{${show(b.sub(a))}} = ${show(T)}$，正是实际温度。✓`,
        ),
      ),
    });
  },
};

const faultySame: KnowledgePointDef = {
  id: "where-a-faulty-thermometer-is-right-middle",
  title: t("Where a faulty thermometer reads correctly", "不准的温度计在何时示数准确"),
  explanation: faultyExplanation,
  generate(rng) {
    const [a, b] = rng.cycle(faultySameCases).map(n) as [Q, Q];
    const T = n(100).mul(a).div(n(100).sub(b).add(a));
    return quantityProblem({
      prompt: t(
        `${faultySetup(show(a), show(b)).en} At what temperature does its reading equal the true temperature?`,
        `${faultySetup(show(a), show(b))["zh-CN"]}在什么温度下，它的示数恰好等于实际温度？`,
      ),
      answer: T,
      unit: "°C",
      mistakes: [
        {
          value: n(50),
          why: t(
            "The scales need not agree halfway; set $x = T$ in $T = \\frac{100(x - a)}{b - a}$ and solve.",
            "两种读数不一定在中点相等；在 $T = \\frac{100(x - a)}{b - a}$ 中令 $x = T$ 再求解。",
          ),
        },
        {
          value: n(100).mul(a).div(b.sub(a)),
          why: t(
            "Setting $x = T$ gives $T(b - a) = 100T - 100a$, so the denominator is $100 - (b - a)$.",
            "令 $x = T$ 得 $T(b - a) = 100T - 100a$，所以分母是 $100 - (b - a)$。",
          ),
        },
        {
          value: a,
          why: t(
            "At the ice point the reading is $a$ but the true temperature is $0$; they are not equal there.",
            "在冰点时示数是 $a$，实际温度是 $0$，两者并不相等。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The true temperature for a reading $x$ is $T = \\frac{100(x - ${show(a)})}{${show(b.sub(a))}}$. Set $x = T$: $${show(b.sub(a))}\\,T = 100\\,T - 100 \\times (${show(a)})$, so

$$T = \\frac{100 \\times (${show(a)})}{100 - ${show(b.sub(a))}} = ${qty(T, "°C")}.$$`,
          `示数为 $x$ 时实际温度 $T = \\frac{100(x - ${show(a)})}{${show(b.sub(a))}}$。令 $x = T$：$${show(b.sub(a))}\\,T = 100\\,T - 100 \\times (${show(a)})$，所以

$$T = \\frac{100 \\times (${show(a)})}{100 - ${show(b.sub(a))}} = ${qty(T, "°C")}.$$`,
        ),
        t(
          `A reading of $${show(T)}$ is $${show(T.sub(a))}$ divisions above the ice point, worth $\\frac{100 \\times ${show(T.sub(a))}}{${show(b.sub(a))}} = ${show(T)}\\ ^{\\circ}\\mathrm{C}$. ✓`,
          `示数 $${show(T)}$ 比冰点高 $${show(T.sub(a))}$ 格，对应 $\\frac{100 \\times ${show(T.sub(a))}}{${show(b.sub(a))}} = ${show(T)}\\ ^{\\circ}\\mathrm{C}$。✓`,
        ),
      ),
    });
  },
};

/** inaccurateThermometers teaches how to correct a thermometer whose marks are evenly spaced but wrongly placed. */
export const inaccurateThermometers: TopicDef = {
  id: "inaccurate-thermometers-middle",
  title: t("Inaccurate Thermometers", "不准确的温度计"),
  summary: t(
    "Use the readings of a wrongly marked thermometer at the ice and steam points to find a true temperature, a reading, and where it reads correctly.",
    "利用不准的温度计在冰点和沸点的示数，求实际温度、示数以及示数准确的温度。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-and-thermometers"],
  encompasses: [],
  intro: t(
    `The Celsius scale is fixed by two points: $0\\ ^{\\circ}\\mathrm{C}$ for ice and water, and $100\\ ^{\\circ}\\mathrm{C}$ for water boiling at standard pressure, with $100$ equal divisions between them.

A cheap thermometer may have even marks that sit in the wrong places. It is still useful: once we know what it reads at the two fixed points, every reading can be corrected.

In this lesson we turn faulty readings into true temperatures and back, and find the one temperature where such a thermometer happens to be right.`,
    `摄氏温度由两个固定点规定：冰水混合物为 $0\\ ^{\\circ}\\mathrm{C}$，标准大气压下沸水为 $100\\ ^{\\circ}\\mathrm{C}$，两者之间分成 $100$ 等份。

一支廉价温度计的刻度可能均匀，但位置不对。它仍然有用：只要知道它在两个固定点的示数，每个读数都能修正。

这节课把不准的示数换算成实际温度，再反过来换算，并找出这种温度计恰好准确的那个温度。`,
  ),
  knowledgePoints: [faultyTrue, faultyReading, faultySame],
};

// The melting experiment

const meltingSetup: readonly Situation[] = [
  {
    q: t(
      "In the melting experiment, why is the test tube of crushed ice heated in a beaker of water rather than straight over the flame?",
      "探究冰熔化的实验中，为什么把装碎冰的试管放在盛水的烧杯中加热，而不直接放在火焰上加热？",
    ),
    a: t("So the ice is heated slowly and evenly, and the temperature can be read as it changes", "使冰受热缓慢、均匀，便于记录温度的变化"),
    wrong: [
      {
        text: t("So the ice reaches a higher temperature", "使冰达到更高的温度"),
        why: t(
          "The water bath limits the temperature; its purpose is slow, even heating.",
          "水浴反而限制了温度，它的作用是使受热缓慢、均匀。",
        ),
      },
      {
        text: t("So no heat reaches the ice", "使冰不吸收热量"),
        why: t("The ice must absorb heat to melt; the water passes it on gently.", "冰必须吸热才能熔化，水只是把热平缓地传给它。"),
      },
      {
        text: t("To stop the ice from evaporating", "防止冰蒸发"),
        why: t("Evaporation is not the concern; even heating is.", "这里关心的不是蒸发，而是受热均匀。"),
      },
    ],
    reason: t(
      "Heating through water spreads the heat evenly and slowly, so the whole solid is at one temperature and there is time to read it: **slow, even heating**.",
      "通过水加热，热量传递均匀而缓慢，整块固体温度一致，也有时间读数：**使受热缓慢、均匀**。",
    ),
  },
  {
    q: t("Why is the ice crushed into small pieces for the melting experiment?", "做冰的熔化实验时，为什么要用碎冰？"),
    a: t("So it is heated evenly and the thermometer bulb is in good contact with it", "使冰受热均匀，并使温度计的玻璃泡与冰充分接触"),
    wrong: [
      {
        text: t("So it melts at a lower temperature", "使冰在更低的温度下熔化"),
        why: t("A crystal melts at its melting point whatever the size of the pieces.", "晶体不论碎块大小，都在熔点熔化。"),
      },
      {
        text: t("So it needs less heat in all", "使冰总共吸收更少的热量"),
        why: t("The same mass needs the same heat to melt.", "同样质量的冰熔化需要同样多的热量。"),
      },
      {
        text: t("So the thermometer reads higher", "使温度计示数偏高"),
        why: t("Good contact makes the reading right, not higher.", "充分接触是为了读数准确，不是偏高。"),
      },
    ],
    reason: t(
      "Small pieces pack round the bulb and warm evenly: **even heating and good contact**.",
      "碎冰能包住玻璃泡，受热也均匀：**受热均匀、接触充分**。",
    ),
  },
  {
    q: t("Where should the bulb of the thermometer be in the melting experiment?", "熔化实验中，温度计的玻璃泡应放在哪里？"),
    a: t("Fully buried in the solid, not touching the bottom or the side of the test tube", "完全插入固体中，不碰到试管底和试管壁"),
    wrong: [
      {
        text: t("Touching the bottom of the test tube, where it is hottest", "碰到试管底，那里最热"),
        why: t("Then it reads the glass, not the solid.", "那样测的是玻璃的温度，不是固体的温度。"),
      },
      {
        text: t("In the water of the beaker", "放在烧杯的水中"),
        why: t("That measures the bath, not the substance that is melting.", "那测的是水浴的温度，不是正在熔化的物质。"),
      },
      {
        text: t("Just above the solid, in the air", "在固体上方的空气中"),
        why: t("The bulb must be in the substance it measures.", "玻璃泡必须浸在被测物质中。"),
      },
    ],
    reason: t(
      "A thermometer reads what surrounds its bulb, so the bulb goes **fully into the solid, clear of the glass**.",
      "温度计测的是玻璃泡周围物质的温度，所以玻璃泡要**完全插入固体中，不碰容器**。",
    ),
  },
  {
    q: t("Why should the solid be stirred during the melting experiment?", "熔化实验中为什么要搅拌固体？"),
    a: t("So the whole solid has the same temperature", "使整个固体的温度一致"),
    wrong: [
      {
        text: t("So it melts at a lower temperature", "使它在更低的温度下熔化"),
        why: t("Stirring does not change the melting point.", "搅拌不改变熔点。"),
      },
      {
        text: t("To produce heat by friction", "通过摩擦产生热量"),
        why: t("Any heat from stirring is tiny; the aim is an even temperature.", "搅拌产生的热极少，目的是使温度均匀。"),
      },
      {
        text: t("To let the vapour escape", "使蒸气散出"),
        why: t("The aim is an even temperature, not letting vapour out.", "目的是使温度均匀，不是让蒸气散出。"),
      },
    ],
    reason: t(
      "Stirring mixes warmer and cooler parts, so the thermometer reads the temperature of the whole: **an even temperature**.",
      "搅拌使冷热部分混合，温度计测到的才是整体的温度：**使温度一致**。",
    ),
  },
  {
    q: t("What should be recorded in the melting experiment?", "熔化实验中应记录什么？"),
    a: t(
      "The temperature at equal intervals of time, together with the state of the substance",
      "每隔相同时间记录一次温度，同时记录物质的状态",
    ),
    wrong: [
      {
        text: t("Only the temperature at the start and at the end", "只记录开始和结束时的温度"),
        why: t("Two readings cannot show the level part of the curve where it melts.", "两次读数看不出熔化时曲线水平的那一段。"),
      },
      {
        text: t("Only the time it takes to melt", "只记录熔化所用的时间"),
        why: t("Without temperatures there is no melting curve.", "没有温度就画不出熔化图像。"),
      },
      {
        text: t("The mass of the solid every minute", "每分钟记录一次固体的质量"),
        why: t("Mass does not change in melting; temperature and state are what change.", "熔化中质量不变，变化的是温度和状态。"),
      },
    ],
    reason: t(
      "A curve of temperature against time, with the state marked, shows when melting begins and ends: **temperature at equal intervals, and the state**.",
      "画出温度随时间变化的图像并标出状态，才能看出熔化何时开始、何时结束：**每隔相同时间记录温度和状态**。",
    ),
  },
  {
    q: t("In what order should the apparatus for the melting experiment be put together?", "安装熔化实验的装置应按什么顺序？"),
    a: t("From the bottom up, starting by fixing the height of the gauze to the flame", "自下而上，先根据火焰的高度固定石棉网"),
    wrong: [
      {
        text: t("From the top down, starting with the thermometer", "自上而下，先固定温度计"),
        why: t("Then the gauze may end up at the wrong height for the flame.", "那样石棉网的高度可能和火焰不配合。"),
      },
      {
        text: t("In any order", "顺序无所谓"),
        why: t("The heights depend on one another, starting from the flame.", "各部分的高度相互依赖，要从火焰开始确定。"),
      },
      {
        text: t("Thermometer first, then the burner under it", "先装温度计，再把酒精灯放在下面"),
        why: t("The burner's flame fixes the height of everything above it.", "酒精灯火焰决定了上方各部分的高度。"),
      },
    ],
    reason: t(
      "The outer flame must heat the gauze, and everything else rests above it: **from the bottom up**.",
      "要用外焰加热石棉网，其他部分都在它上方：**自下而上**。",
    ),
  },
  {
    q: t(
      "Ice in a test tube stands in a beaker of warm water. Why must the ice be below the level of the water?",
      "装冰的试管放在盛温水的烧杯中。为什么冰要低于烧杯中的水面？",
    ),
    a: t("So all of the ice is heated by the water", "使冰全部受到水的加热"),
    wrong: [
      {
        text: t("So the ice does not float", "使冰不浮起来"),
        why: t("The ice is in the tube; the level decides which part is heated.", "冰在试管中，水面高低决定哪部分受热。"),
      },
      {
        text: t("So the water does not boil", "使水不沸腾"),
        why: t("The level does not stop boiling; it decides which part is heated.", "水面高低与沸腾无关，它决定哪部分受热。"),
      },
      {
        text: t("So the ice melts faster than in air", "使冰比在空气中熔化得更快"),
        why: t("The point is that all of it is heated alike.", "关键是让冰全部均匀受热。"),
      },
    ],
    reason: t(
      "Ice above the water would warm only from the air and lag behind: **so all of it is heated by the water**.",
      "露在水面上方的冰只能被空气加热，会落后：**使冰全部受到水的加热**。",
    ),
  },
  {
    q: t(
      "Why is a water bath no use for melting a solid whose melting point is $232\\ ^{\\circ}\\mathrm{C}$?",
      "为什么不能用水浴加热熔点为 $232\\ ^{\\circ}\\mathrm{C}$ 的固体使它熔化？",
    ),
    a: t(
      "Water in an open beaker cannot get hotter than its boiling point, about $100\\ ^{\\circ}\\mathrm{C}$",
      "敞口烧杯中的水温度不会超过沸点，约 $100\\ ^{\\circ}\\mathrm{C}$",
    ),
    wrong: [
      {
        text: t("Water conducts heat too quickly", "水传热太快"),
        why: t("The limit is the boiling point of water, not how fast it passes heat.", "限制在于水的沸点，不在于传热快慢。"),
      },
      {
        text: t("The solid would dissolve in the water", "固体会溶解在水中"),
        why: t("The solid is in a test tube, not in the water.", "固体在试管中，不在水里。"),
      },
      {
        text: t("The thermometer cannot read that high", "温度计测不了那么高"),
        why: t("A suitable thermometer can; the water cannot get that hot.", "合适的温度计可以测，是水达不到那么高的温度。"),
      },
    ],
    reason: t(
      "Once the water boils its temperature stays at its boiling point, so it can never reach $232\\ ^{\\circ}\\mathrm{C}$: **water cannot get hotter than about $100\\ ^{\\circ}\\mathrm{C}$**.",
      "水沸腾后温度保持在沸点，达不到 $232\\ ^{\\circ}\\mathrm{C}$：**水温不会超过约 $100\\ ^{\\circ}\\mathrm{C}$**。",
    ),
  },
  {
    q: t(
      "Half-way through melting, the beaker of hot water is taken away and the ice stops melting. What does this show?",
      "熔化进行到一半时，撤去热水烧杯，冰就停止熔化。这说明了什么？",
    ),
    a: t("Melting needs the substance to keep absorbing heat", "熔化过程需要持续吸热"),
    wrong: [
      {
        text: t("The melting point has gone up", "熔点升高了"),
        why: t("The melting point is fixed; there is just no heat coming in.", "熔点是固定的，只是没有热量传入了。"),
      },
      {
        text: t("Ice is not a crystal", "冰不是晶体"),
        why: t("Ice is a crystal; this shows only that melting needs heat.", "冰是晶体，这只说明熔化需要吸热。"),
      },
      {
        text: t("Melting gives out heat", "熔化放热"),
        why: t("If it gave out heat it would go on without a source.", "如果熔化放热，没有热源也能继续。"),
      },
    ],
    reason: t(
      "With no heat coming in, melting stops: **melting absorbs heat**, even though the temperature stays at the melting point.",
      "没有热量传入，熔化就停止：**熔化需要吸热**，尽管温度保持在熔点不变。",
    ),
  },
  {
    q: t("Why use only a small amount of ice in the melting experiment?", "熔化实验中为什么只用少量的冰？"),
    a: t("So the experiment does not take too long", "使实验时间不至于太长"),
    wrong: [
      {
        text: t("So the melting point is lower", "使熔点更低"),
        why: t("The melting point does not depend on the amount.", "熔点与冰的多少无关。"),
      },
      {
        text: t("So it gives out more heat", "使它放出更多热量"),
        why: t("Melting absorbs heat; less ice needs less.", "熔化吸热，冰少需要的热也少。"),
      },
      {
        text: t("So the temperature rises while it melts", "使熔化时温度升高"),
        why: t("A crystal stays at its melting point while it melts, whatever the amount.", "晶体熔化时温度保持在熔点，与多少无关。"),
      },
    ],
    reason: t(
      "A small amount needs less heat, so melting is over in reasonable time: **to keep the experiment short**.",
      "冰少需要的热量少，熔化能在合适的时间内完成：**缩短实验时间**。",
    ),
  },
  {
    q: t("Why is the state of the substance recorded as well as its temperature?", "实验中为什么除了记录温度，还要记录物质的状态？"),
    a: t(
      "To link the level part of the curve with the time the solid and liquid are both present",
      "把图像中水平的一段与固液共存的时段对应起来",
    ),
    wrong: [
      {
        text: t("To work out the mass of the substance", "为了求出物质的质量"),
        why: t("The state tells when melting happens, not the mass.", "状态说明熔化何时发生，与质量无关。"),
      },
      {
        text: t("Because the thermometer may be faulty", "因为温度计可能不准"),
        why: t("The state is recorded to see when melting starts and ends.", "记录状态是为了看出熔化何时开始和结束。"),
      },
      {
        text: t("To find how fast the burner heats", "为了求酒精灯加热的快慢"),
        why: t("The state shows the stages of melting, not the burner's power.", "状态反映熔化的各个阶段，不是酒精灯的功率。"),
      },
    ],
    reason: t(
      "The state shows that the temperature stays level **while solid and liquid are both present**, that is, while it melts.",
      "记录状态才能看出，**固液共存时**，也就是熔化时，温度保持不变。",
    ),
  },
  {
    q: t("After all the ice has melted and heating goes on, what happens to the temperature?", "冰全部熔化后继续加热，温度怎样变化？"),
    a: t("It rises again, as the liquid water absorbs heat", "温度又开始升高，因为水继续吸热"),
    wrong: [
      {
        text: t("It stays at $0\\ ^{\\circ}\\mathrm{C}$", "保持 $0\\ ^{\\circ}\\mathrm{C}$ 不变"),
        why: t("The temperature stays level only while ice and water are both present.", "只有冰水共存时温度才保持不变。"),
      },
      { text: t("It falls", "温度下降"), why: t("The water is absorbing heat, so it warms.", "水在吸热，所以温度升高。") },
      {
        text: t("It jumps straight to $100\\ ^{\\circ}\\mathrm{C}$", "立即升到 $100\\ ^{\\circ}\\mathrm{C}$"),
        why: t("The water warms gradually as it absorbs heat.", "水吸热后温度是逐渐升高的。"),
      },
    ],
    reason: t(
      "With no more melting to use the heat, the liquid's temperature **rises again**.",
      "不再有熔化消耗热量，水的温度**又开始升高**。",
    ),
  },
];

const meltingApparatus: KnowledgePointDef = {
  id: "melting-experiment-setup-middle",
  title: t("Setting up the melting experiment", "熔化实验的装置和操作"),
  explanation: t(
    `To study melting, put the crushed solid in a test tube with a thermometer in it, and heat the tube in a beaker of water: a **water bath**.

- The water bath and the small pieces heat the solid **slowly and evenly**; stir it as it warms.
- The thermometer bulb is **buried in the solid**, clear of the glass.
- The solid sits **below the water level** of the beaker.
- Assemble the apparatus **from the bottom up**, starting from the height of the flame.
- Record the **temperature at equal intervals** and the **state** each time, then draw the curve of temperature against time.

> **Watch out.** A water bath cannot get hotter than the boiling point of water, so it suits only solids that melt below about $100\\ ^{\\circ}\\mathrm{C}$, such as ice, wax or naphthalene.`,
    `探究固体熔化时，把碎的固体装入试管并插入温度计，再把试管放在盛水的烧杯中加热，这叫**水浴法**。

- 水浴和碎块使固体受热**缓慢、均匀**；加热时要搅拌。
- 温度计的玻璃泡**完全插入固体中**，不碰试管壁和底。
- 试管中的固体要**低于烧杯中的水面**。
- 装置**自下而上**安装，先根据火焰高度确定位置。
- **每隔相同时间**记录一次温度，同时记录**状态**，然后画出温度随时间变化的图像。

> **注意。** 水浴的温度不会超过水的沸点，所以只适合熔点低于约 $100\\ ^{\\circ}\\mathrm{C}$ 的固体，如冰、蜡、海波、萘等。`,
  ),
  generate: (rng) =>
    fromBank(rng, meltingSetup, t("Ask what each step does for an even, readable temperature.", "想一想每一步怎样使温度均匀、便于读数。")),
};

const meltStateCats = {
  solid: { name: t("Solid", "固态"), not: t("A crystal is solid only below its melting point.", "晶体只有在低于熔点时才是固态。") },
  liquid: {
    name: t("Liquid", "液态"),
    not: t(
      "A crystal is liquid only above its melting point (and below its boiling point).",
      "晶体只有在高于熔点（且低于沸点）时才是液态。",
    ),
  },
  any: {
    name: t("Solid, liquid, or both together", "固态、液态或固液共存都有可能"),
    not: t("Only at the melting point itself can it be solid, liquid or both.", "只有正好处于熔点时，才可能是固态、液态或固液共存。"),
  },
} as const;

const meltStateCases: readonly Case<keyof typeof meltStateCats>[] = [
  {
    q: t(
      "Ice melts at $0\\ ^{\\circ}\\mathrm{C}$. In what state is water at $-5\\ ^{\\circ}\\mathrm{C}$?",
      "冰的熔点是 $0\\ ^{\\circ}\\mathrm{C}$。$-5\\ ^{\\circ}\\mathrm{C}$ 的水处于什么状态？",
    ),
    k: "solid",
    reason: t("$-5\\ ^{\\circ}\\mathrm{C}$ is below the melting point: **solid**.", "$-5\\ ^{\\circ}\\mathrm{C}$ 低于熔点：**固态**。"),
  },
  {
    q: t(
      "Ice melts at $0\\ ^{\\circ}\\mathrm{C}$. In what state is water at $0\\ ^{\\circ}\\mathrm{C}$?",
      "冰的熔点是 $0\\ ^{\\circ}\\mathrm{C}$。$0\\ ^{\\circ}\\mathrm{C}$ 的水处于什么状态？",
    ),
    k: "any",
    reason: t(
      "At the melting point it may be all ice, all water or a mixture: **any of the three**.",
      "正好在熔点，可能全是冰、全是水或冰水混合：**三种都有可能**。",
    ),
  },
  {
    q: t(
      "Ice melts at $0\\ ^{\\circ}\\mathrm{C}$. In what state is water at $4\\ ^{\\circ}\\mathrm{C}$?",
      "冰的熔点是 $0\\ ^{\\circ}\\mathrm{C}$。$4\\ ^{\\circ}\\mathrm{C}$ 的水处于什么状态？",
    ),
    k: "liquid",
    reason: t("Above the melting point and below the boiling point: **liquid**.", "高于熔点、低于沸点：**液态**。"),
  },
  {
    q: t(
      "Tin melts at $232\\ ^{\\circ}\\mathrm{C}$. In what state is tin at $232\\ ^{\\circ}\\mathrm{C}$?",
      "锡的熔点是 $232\\ ^{\\circ}\\mathrm{C}$。$232\\ ^{\\circ}\\mathrm{C}$ 的锡处于什么状态？",
    ),
    k: "any",
    reason: t("At its melting point: **solid, liquid or both**.", "正好在熔点：**固态、液态或固液共存**。"),
  },
  {
    q: t(
      "Tin melts at $232\\ ^{\\circ}\\mathrm{C}$. In what state is tin at $250\\ ^{\\circ}\\mathrm{C}$?",
      "锡的熔点是 $232\\ ^{\\circ}\\mathrm{C}$。$250\\ ^{\\circ}\\mathrm{C}$ 的锡处于什么状态？",
    ),
    k: "liquid",
    reason: t("Above its melting point: **liquid**.", "高于熔点：**液态**。"),
  },
  {
    q: t(
      "Mercury melts at $-39\\ ^{\\circ}\\mathrm{C}$. In what state is mercury at $-50\\ ^{\\circ}\\mathrm{C}$?",
      "水银的熔点是 $-39\\ ^{\\circ}\\mathrm{C}$。$-50\\ ^{\\circ}\\mathrm{C}$ 的水银处于什么状态？",
    ),
    k: "solid",
    reason: t("$-50$ is below $-39$: **solid**.", "$-50$ 低于 $-39$：**固态**。"),
  },
  {
    q: t(
      "Mercury melts at $-39\\ ^{\\circ}\\mathrm{C}$. In what state is mercury at $-20\\ ^{\\circ}\\mathrm{C}$?",
      "水银的熔点是 $-39\\ ^{\\circ}\\mathrm{C}$。$-20\\ ^{\\circ}\\mathrm{C}$ 的水银处于什么状态？",
    ),
    k: "liquid",
    reason: t("$-20$ is above $-39$: **liquid**.", "$-20$ 高于 $-39$：**液态**。"),
  },
  {
    q: t(
      "Hypo (sodium thiosulfate) melts at $48\\ ^{\\circ}\\mathrm{C}$. In what state is it at $48\\ ^{\\circ}\\mathrm{C}$?",
      "海波的熔点是 $48\\ ^{\\circ}\\mathrm{C}$。$48\\ ^{\\circ}\\mathrm{C}$ 的海波处于什么状态？",
    ),
    k: "any",
    reason: t("At its melting point: **solid, liquid or both**.", "正好在熔点：**固态、液态或固液共存**。"),
  },
  {
    q: t(
      "Hypo melts at $48\\ ^{\\circ}\\mathrm{C}$. In what state is it at $40\\ ^{\\circ}\\mathrm{C}$?",
      "海波的熔点是 $48\\ ^{\\circ}\\mathrm{C}$。$40\\ ^{\\circ}\\mathrm{C}$ 的海波处于什么状态？",
    ),
    k: "solid",
    reason: t("Below its melting point: **solid**.", "低于熔点：**固态**。"),
  },
  {
    q: t(
      "Lead melts at $328\\ ^{\\circ}\\mathrm{C}$. In what state is lead at $300\\ ^{\\circ}\\mathrm{C}$?",
      "铅的熔点是 $328\\ ^{\\circ}\\mathrm{C}$。$300\\ ^{\\circ}\\mathrm{C}$ 的铅处于什么状态？",
    ),
    k: "solid",
    reason: t("Below its melting point: **solid**.", "低于熔点：**固态**。"),
  },
  {
    q: t(
      "Naphthalene melts at $80\\ ^{\\circ}\\mathrm{C}$. In what state is it at $80\\ ^{\\circ}\\mathrm{C}$?",
      "萘的熔点是 $80\\ ^{\\circ}\\mathrm{C}$。$80\\ ^{\\circ}\\mathrm{C}$ 的萘处于什么状态？",
    ),
    k: "any",
    reason: t("At its melting point: **solid, liquid or both**.", "正好在熔点：**固态、液态或固液共存**。"),
  },
  {
    q: t(
      "Gallium melts at about $30\\ ^{\\circ}\\mathrm{C}$. In what state is it in a palm at $36\\ ^{\\circ}\\mathrm{C}$, once it has warmed up?",
      "镓的熔点约为 $30\\ ^{\\circ}\\mathrm{C}$。放在 $36\\ ^{\\circ}\\mathrm{C}$ 的手心里，温度升高后它处于什么状态？",
    ),
    k: "liquid",
    reason: t("$36$ is above $30$: **liquid**; gallium melts in the hand.", "$36$ 高于 $30$：**液态**，镓会在手心里熔化。"),
  },
];

const meltState: KnowledgePointDef = {
  id: "state-at-a-given-temperature-middle",
  title: t("The state of a crystal at a given temperature", "晶体在某温度下的状态"),
  explanation: t(
    `A crystal has a fixed melting point. At atmospheric pressure, its state follows from its temperature:

- **below** the melting point it is **solid**;
- **above** it (and below the boiling point) it is **liquid**;
- **at** the melting point it may be **solid**, **liquid**, or **both together**, depending on whether it has started or finished melting.

> **Watch out.** "At the melting point" does not mean "melting". Ice at $0\\ ^{\\circ}\\mathrm{C}$ melts only if it can absorb heat; water at $0\\ ^{\\circ}\\mathrm{C}$ freezes only if it can give heat away.`,
    `晶体有固定的熔点。在大气压下，晶体的状态由温度决定：

- 温度**低于**熔点时是**固态**；
- **高于**熔点（且低于沸点）时是**液态**；
- **等于**熔点时可能是**固态**、**液态**或**固液共存**，取决于熔化是否开始或结束。

> **注意。** "达到熔点"不等于"正在熔化"。$0\\ ^{\\circ}\\mathrm{C}$ 的冰只有能继续吸热才会熔化；$0\\ ^{\\circ}\\mathrm{C}$ 的水只有能继续放热才会凝固。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      meltStateCats,
      meltStateCases,
      t("Compare the temperature with the melting point: below, above, or exactly at it.", "把温度和熔点比较：低于、高于，还是正好等于。"),
    ),
};

const iceWaterCats = {
  melts: {
    name: t("Some ice melts", "有一部分冰熔化"),
    not: t("Ice melts only if it can absorb heat from something warmer.", "冰只有能从更热的物体吸热才会熔化。"),
  },
  freezes: {
    name: t("Some water freezes", "有一部分水凝固"),
    not: t(
      "Water at $0\\ ^{\\circ}\\mathrm{C}$ freezes only if it can give heat to something colder.",
      "$0\\ ^{\\circ}\\mathrm{C}$ 的水只有能向更冷的物体放热才会凝固。",
    ),
  },
  neither: {
    name: t("Neither: the amounts of ice and water stay the same", "都不会：冰和水的多少不变"),
    not: t("Without a temperature difference, no heat flows, so nothing melts or freezes.", "没有温差就没有热传递，所以既不熔化也不凝固。"),
  },
} as const;

const iceWaterCases: readonly Case<keyof typeof iceWaterCats>[] = [
  {
    q: t(
      "A beaker of ice and water at $0\\ ^{\\circ}\\mathrm{C}$ is put in a room at $15\\ ^{\\circ}\\mathrm{C}$. What happens?",
      "一杯 $0\\ ^{\\circ}\\mathrm{C}$ 的冰水混合物放在 $15\\ ^{\\circ}\\mathrm{C}$ 的房间里。会发生什么？",
    ),
    k: "melts",
    reason: t("The warmer room gives heat to the mixture: **some ice melts**.", "较热的房间向混合物传热：**有一部分冰熔化**。"),
  },
  {
    q: t(
      "A beaker of ice and water at $0\\ ^{\\circ}\\mathrm{C}$ is put in a freezer at $-18\\ ^{\\circ}\\mathrm{C}$. What happens?",
      "一杯 $0\\ ^{\\circ}\\mathrm{C}$ 的冰水混合物放入 $-18\\ ^{\\circ}\\mathrm{C}$ 的冰柜。会发生什么？",
    ),
    k: "freezes",
    reason: t("The mixture gives heat to the colder freezer: **some water freezes**.", "混合物向更冷的冰柜放热：**有一部分水凝固**。"),
  },
  {
    q: t(
      "A beaker of ice and water at $0\\ ^{\\circ}\\mathrm{C}$ is put in a room kept at exactly $0\\ ^{\\circ}\\mathrm{C}$. What happens?",
      "一杯 $0\\ ^{\\circ}\\mathrm{C}$ 的冰水混合物放在温度保持 $0\\ ^{\\circ}\\mathrm{C}$ 的房间里。会发生什么？",
    ),
    k: "neither",
    reason: t("No temperature difference, no heat flow: **neither**.", "没有温差，没有热传递：**都不会**。"),
  },
  {
    q: t(
      "A cube of ice at $0\\ ^{\\circ}\\mathrm{C}$ is dropped into water at $0\\ ^{\\circ}\\mathrm{C}$ in a perfectly insulated flask. What happens?",
      "把 $0\\ ^{\\circ}\\mathrm{C}$ 的冰块放入绝热良好的保温瓶里 $0\\ ^{\\circ}\\mathrm{C}$ 的水中。会发生什么？",
    ),
    k: "neither",
    reason: t(
      "Both are at $0\\ ^{\\circ}\\mathrm{C}$ and the flask lets no heat in: **neither**.",
      "两者都是 $0\\ ^{\\circ}\\mathrm{C}$，保温瓶又不让热量进出：**都不会**。",
    ),
  },
  {
    q: t(
      "A block of ice at $-10\\ ^{\\circ}\\mathrm{C}$ is dropped into plenty of water at $0\\ ^{\\circ}\\mathrm{C}$ in an insulated flask. What happens?",
      "把 $-10\\ ^{\\circ}\\mathrm{C}$ 的冰块放入保温瓶里大量 $0\\ ^{\\circ}\\mathrm{C}$ 的水中。会发生什么？",
    ),
    k: "freezes",
    reason: t(
      "The colder ice takes heat from the water, which is already at its freezing point: **some water freezes** onto the ice.",
      "更冷的冰从水中吸热，而水已在凝固点：**有一部分水凝固**在冰上。",
    ),
  },
  {
    q: t(
      "A cube of ice at $0\\ ^{\\circ}\\mathrm{C}$ is dropped into a glass of water at $20\\ ^{\\circ}\\mathrm{C}$. What happens?",
      "把 $0\\ ^{\\circ}\\mathrm{C}$ 的冰块放入一杯 $20\\ ^{\\circ}\\mathrm{C}$ 的水中。会发生什么？",
    ),
    k: "melts",
    reason: t("The warmer water gives heat to the ice: **some ice melts**.", "较热的水向冰传热：**冰熔化**。"),
  },
  {
    q: t(
      "A bottle of water at $0\\ ^{\\circ}\\mathrm{C}$ stands in a cellar kept at $0\\ ^{\\circ}\\mathrm{C}$. Does any of it freeze?",
      "一瓶 $0\\ ^{\\circ}\\mathrm{C}$ 的水放在温度保持 $0\\ ^{\\circ}\\mathrm{C}$ 的地窖里。它会结冰吗？",
    ),
    k: "neither",
    reason: t(
      "The water cannot give heat away to surroundings at the same temperature: **neither**.",
      "周围温度相同，水无法放热：**都不会**。",
    ),
  },
  {
    q: t(
      "A block of ice at $-5\\ ^{\\circ}\\mathrm{C}$ is left in a room at $0\\ ^{\\circ}\\mathrm{C}$. Once it has warmed up, does it melt?",
      "一块 $-5\\ ^{\\circ}\\mathrm{C}$ 的冰放在 $0\\ ^{\\circ}\\mathrm{C}$ 的房间里。升温后它会熔化吗？",
    ),
    k: "neither",
    reason: t(
      "It warms to $0\\ ^{\\circ}\\mathrm{C}$, but then it can absorb no more heat: **neither**; no ice melts.",
      "冰升温到 $0\\ ^{\\circ}\\mathrm{C}$ 后就不能再吸热：**都不会**，冰不熔化。",
    ),
  },
  {
    q: t(
      "A test tube of ice and water at $0\\ ^{\\circ}\\mathrm{C}$ is held in a warm hand. What happens?",
      "把装有 $0\\ ^{\\circ}\\mathrm{C}$ 冰水混合物的试管握在温暖的手里。会发生什么？",
    ),
    k: "melts",
    reason: t("The hand is warmer and gives heat: **some ice melts**.", "手更热，向试管传热：**有一部分冰熔化**。"),
  },
  {
    q: t(
      "A test tube of ice and water at $0\\ ^{\\circ}\\mathrm{C}$ is put in a mixture of ice and salt at $-8\\ ^{\\circ}\\mathrm{C}$. What happens?",
      "把装有 $0\\ ^{\\circ}\\mathrm{C}$ 冰水混合物的试管放入 $-8\\ ^{\\circ}\\mathrm{C}$ 的冰盐混合物中。会发生什么？",
    ),
    k: "freezes",
    reason: t("The colder salted ice takes heat away: **some water freezes**.", "更冷的冰盐混合物吸走热量：**有一部分水凝固**。"),
  },
  {
    q: t(
      "Water at $0\\ ^{\\circ}\\mathrm{C}$ is poured over a large block of ice at $-15\\ ^{\\circ}\\mathrm{C}$ in an insulated box. What happens?",
      "在保温箱里，把 $0\\ ^{\\circ}\\mathrm{C}$ 的水浇在一大块 $-15\\ ^{\\circ}\\mathrm{C}$ 的冰上。会发生什么？",
    ),
    k: "freezes",
    reason: t(
      "The colder ice takes heat from the water at its freezing point: **some water freezes**.",
      "更冷的冰从处于凝固点的水中吸热：**有一部分水凝固**。",
    ),
  },
  {
    q: t(
      "A bowl of ice and water at $0\\ ^{\\circ}\\mathrm{C}$ is set on a radiator. What happens?",
      "把一碗 $0\\ ^{\\circ}\\mathrm{C}$ 的冰水混合物放在暖气片上。会发生什么？",
    ),
    k: "melts",
    reason: t(
      "The radiator gives heat: **some ice melts**, while the temperature stays at $0\\ ^{\\circ}\\mathrm{C}$ until all of it has.",
      "暖气片传热：**有一部分冰熔化**，冰全部熔化前温度保持 $0\\ ^{\\circ}\\mathrm{C}$。",
    ),
  },
];

const iceAndWater: KnowledgePointDef = {
  id: "ice-and-water-together-middle",
  title: t("Ice and water together", "冰和水放在一起"),
  explanation: t(
    `Melting and freezing need **two** conditions: the substance must reach its melting point, **and** it must go on absorbing heat (to melt) or giving it out (to freeze). Heat flows only from hotter to colder.

So ice and water at $0\\ ^{\\circ}\\mathrm{C}$:

- in warmer surroundings, absorb heat, and **some ice melts**;
- in colder surroundings, give out heat, and **some water freezes**;
- in surroundings at $0\\ ^{\\circ}\\mathrm{C}$, exchange no heat, and **nothing changes**.

> **Watch out.** Reaching $0\\ ^{\\circ}\\mathrm{C}$ is not enough. Ice warmed to $0\\ ^{\\circ}\\mathrm{C}$ by a room at $0\\ ^{\\circ}\\mathrm{C}$ does not melt, because it can absorb no more heat.`,
    `熔化和凝固都需要**两个**条件：物质要达到熔点，**并且**要继续吸热（熔化）或放热（凝固）。热量只能从高温物体传向低温物体。

所以 $0\\ ^{\\circ}\\mathrm{C}$ 的冰和水：

- 周围更热时，吸热，**有一部分冰熔化**；
- 周围更冷时，放热，**有一部分水凝固**；
- 周围也是 $0\\ ^{\\circ}\\mathrm{C}$ 时，没有热传递，**什么也不变**。

> **注意。** 只达到 $0\\ ^{\\circ}\\mathrm{C}$ 还不够。放在 $0\\ ^{\\circ}\\mathrm{C}$ 房间里的冰升温到 $0\\ ^{\\circ}\\mathrm{C}$ 后不会熔化，因为它无法继续吸热。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      iceWaterCats,
      iceWaterCases,
      t(
        "Compare temperatures: heat flows only from hotter to colder, and melting or freezing needs that flow.",
        "比较温度：热量只从高温传向低温，熔化或凝固都需要这种传热。",
      ),
    ),
};

/** meltingExperiment teaches the melting experiment and when a crystal at its melting point melts or freezes. */
export const meltingExperiment: TopicDef = {
  id: "melting-experiment-middle",
  title: t("The Melting Experiment", "探究固体熔化时温度的变化"),
  summary: t(
    "Set up a water bath to study melting, give the state of a crystal at a temperature, and say whether ice and water together melt, freeze or neither.",
    "用水浴法探究熔化，判断晶体在某温度下的状态，判断冰和水放在一起时是熔化、凝固还是都不发生。",
  ),
  strand: "thermal",
  prerequisites: ["melting-and-solidifying"],
  encompasses: [],
  intro: t(
    `The level part of a melting curve is famous, but how is that curve measured? The ice must be heated gently and evenly, and the thermometer must read the solid itself.

Once we know the melting point, we can say what state a crystal is in at any temperature, except at the melting point itself, where it could be either or both.

And there is a subtle point: reaching the melting point is not enough. Ice at $0\\ ^{\\circ}\\mathrm{C}$ melts only if heat can flow into it.`,
    `熔化图像中那段水平线很有名，可它是怎么测出来的？冰要被缓慢、均匀地加热，温度计要测固体本身的温度。

知道了熔点，就能说出晶体在任何温度下的状态，只有正好在熔点时例外：那时可能是固态、液态或两者共存。

还有一个微妙之处：只达到熔点还不够。$0\\ ^{\\circ}\\mathrm{C}$ 的冰只有能继续吸热才会熔化。`,
  ),
  knowledgePoints: [meltingApparatus, meltState, iceAndWater],
};

// Liquefying gases and refrigerators

const liquefyCats = {
  cooling: {
    name: t("By cooling it", "降低温度"),
    not: t("Here the gas meets something colder and gives out heat.", "这里是气体遇到更冷的物体而放热。"),
  },
  compressing: {
    name: t("By compressing it", "压缩体积"),
    not: t("Here the gas is squeezed into a small space at ordinary temperature.", "这里是在常温下把气体压进小空间。"),
  },
} as const;

const liquefyCases: readonly Case<keyof typeof liquefyCats>[] = [
  {
    q: t(
      "The fuel in a disposable lighter is liquid while it is in the lighter. How was the gas made liquid?",
      "一次性打火机里的燃料在机内是液体。这种气体是怎样液化的？",
    ),
    k: "compressing",
    reason: t(
      "It is held at high pressure in the lighter at room temperature: **by compressing it**.",
      "它在常温下以高压储存在打火机里：**压缩体积**。",
    ),
  },
  {
    q: t(
      "Drops of water form on the outside of a glass of iced drink. How did the water vapour become liquid?",
      "冰饮料杯的外壁出现水珠。水蒸气是怎样液化的？",
    ),
    k: "cooling",
    reason: t("Vapour in the air met the cold glass: **by cooling it**.", "空气中的水蒸气遇到冷的杯壁：**降低温度**。"),
  },
  {
    q: t("Carbon dioxide in a fire extinguisher is liquid at room temperature. How?", "灭火器里的二氧化碳在常温下是液态的。是怎样做到的？"),
    k: "compressing",
    reason: t("It is pumped in at high pressure: **by compressing it**.", "它被高压压入钢瓶：**压缩体积**。"),
  },
  {
    q: t(
      "Steam from a kettle meets a cold window and runs down it as water. How did it become liquid?",
      "水壶冒出的水蒸气遇到冷的窗玻璃，变成水流下来。它是怎样液化的？",
    ),
    k: "cooling",
    reason: t("The window is colder than the steam: **by cooling it**.", "窗玻璃比水蒸气冷：**降低温度**。"),
  },
  {
    q: t(
      "Rockets carry liquid hydrogen at about $-253\\ ^{\\circ}\\mathrm{C}$. How is the hydrogen made liquid?",
      "火箭携带约 $-253\\ ^{\\circ}\\mathrm{C}$ 的液态氢。氢气是怎样液化的？",
    ),
    k: "cooling",
    reason: t(
      "Hydrogen cannot be liquefied by pressure alone at room temperature; it is cooled below its boiling point: **by cooling it**.",
      "常温下光靠加压无法使氢液化，必须冷却到沸点以下：**降低温度**。",
    ),
  },
  {
    q: t("Dew forms on grass on a clear night. How did the water vapour become liquid?", "晴朗的夜晚草上结了露。水蒸气是怎样液化的？"),
    k: "cooling",
    reason: t("The grass cools at night and the vapour meets it: **by cooling it**.", "夜间草叶变冷，水蒸气遇冷：**降低温度**。"),
  },
  {
    q: t(
      "The gas in a camping stove canister sloshes as liquid when shaken. How is it kept liquid?",
      "野营炉的燃气罐摇一摇能听到液体晃动。燃气是怎样保持液态的？",
    ),
    k: "compressing",
    reason: t(
      "It is stored under pressure at the temperature of its surroundings: **by compressing it**.",
      "它在常温下以高压储存：**压缩体积**。",
    ),
  },
  {
    q: t(
      "Liquid nitrogen at $-196\\ ^{\\circ}\\mathrm{C}$ is used to freeze food. How is nitrogen liquefied?",
      "$-196\\ ^{\\circ}\\mathrm{C}$ 的液氮用于速冻食品。氮气是怎样液化的？",
    ),
    k: "cooling",
    reason: t(
      "Nitrogen must be cooled far below room temperature to become liquid: **by cooling it**.",
      "氮气必须冷却到远低于常温才能液化：**降低温度**。",
    ),
  },
  {
    q: t(
      "In a fridge, the compressor squeezes the refrigerant vapour so it turns liquid in the pipes at the back. How?",
      "电冰箱中压缩机压缩制冷剂蒸气，使它在背后的管道中变成液体。这是哪种方法？",
    ),
    k: "compressing",
    reason: t(
      "The compressor raises the pressure: **by compressing it**, while the pipes carry its heat away.",
      "压缩机提高压强：**压缩体积**，同时管道把放出的热散掉。",
    ),
  },
  {
    q: t(
      "Your breath forms a little cloud on a cold winter morning. How did the vapour become liquid?",
      '寒冷的冬天早晨，呼出的气变成一团"白气"。水蒸气是怎样液化的？',
    ),
    k: "cooling",
    reason: t("Warm vapour from your breath meets cold air: **by cooling it**.", "呼出的热水蒸气遇到冷空气：**降低温度**。"),
  },
  {
    q: t(
      "A spray can of air freshener feels liquid inside when shaken. How is the propellant kept liquid?",
      "摇一摇空气清新剂喷雾罐，感觉里面有液体。推进剂是怎样保持液态的？",
    ),
    k: "compressing",
    reason: t("It is sealed in at high pressure: **by compressing it**.", "它在高压下密封在罐内：**压缩体积**。"),
  },
  {
    q: t(
      "Water drips from the pipe of an air conditioner cooling a room in summer. How did the vapour from the room become liquid?",
      "夏天空调制冷时，排水管不断滴水。室内的水蒸气是怎样液化的？",
    ),
    k: "cooling",
    reason: t("Room air passes over the cold coils indoors: **by cooling it**.", "室内空气流过冷的盘管：**降低温度**。"),
  },
];

const coolOrCompress: KnowledgePointDef = {
  id: "cooling-or-compressing-middle",
  title: t("Liquefying by cooling or by compressing", "降温液化还是压缩液化"),
  explanation: t(
    `A gas turns to liquid in two ways:

- **cooling** it, as when water vapour meets a cold surface or when air is chilled to make liquid nitrogen;
- **compressing** it at ordinary temperature, as in a lighter, a gas canister or a fire extinguisher. Liquefied gas takes up far less room, so it is easy to store and carry.

Some gases, such as hydrogen, oxygen and nitrogen, cannot be liquefied at room temperature however hard they are squeezed; they must be cooled first.

> **Watch out.** Ask what changed for the gas. If it met something colder, it was cooled; if it is sealed in a can or a cylinder at room temperature, it was compressed.`,
    `使气体液化有两种方法：

- **降低温度**，如水蒸气遇到冷的物体、把空气冷却制成液氮；
- 在常温下**压缩体积**，如打火机、燃气罐和灭火器。液化后的气体体积大大缩小，便于储存和运输。

有些气体，如氢、氧和氮，在常温下无论怎样压缩都不能液化，必须先降低温度。

> **注意。** 看气体经历了什么变化：遇到更冷的物体是降温；在常温下密封在罐或钢瓶里是压缩体积。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      liquefyCats,
      liquefyCases,
      t(
        "Look for a cold surface (cooling) or a sealed, pressurised container at room temperature (compressing).",
        "找找有没有冷的物体（降温），还是在常温下密封加压的容器（压缩体积）。",
      ),
    ),
};

/** boilingPoints are the boiling points of some gases at standard pressure, in °C. */
const boilingPoints = {
  oxygen: { name: t("oxygen", "氧气"), bp: -183 },
  nitrogen: { name: t("nitrogen", "氮气"), bp: -196 },
  argon: { name: t("argon", "氩气"), bp: -186 },
  hydrogen: { name: t("hydrogen", "氢气"), bp: -253 },
  helium: { name: t("helium", "氦气"), bp: -269 },
  neon: { name: t("neon", "氖气"), bp: -246 },
} as const;

type GasKey = keyof typeof boilingPoints;

/** gasCases are three gases in a mixture and whether the question asks which boils off first or which liquefies first. */
const gasCases: readonly { gases: readonly [GasKey, GasKey, GasKey]; ask: "boil" | "liquefy" }[] = [
  { gases: ["oxygen", "nitrogen", "argon"], ask: "boil" },
  { gases: ["oxygen", "nitrogen", "argon"], ask: "liquefy" },
  { gases: ["nitrogen", "hydrogen", "oxygen"], ask: "boil" },
  { gases: ["helium", "neon", "nitrogen"], ask: "liquefy" },
  { gases: ["argon", "neon", "hydrogen"], ask: "boil" },
  { gases: ["hydrogen", "oxygen", "helium"], ask: "liquefy" },
  { gases: ["neon", "oxygen", "helium"], ask: "boil" },
  { gases: ["argon", "hydrogen", "nitrogen"], ask: "liquefy" },
  { gases: ["helium", "argon", "neon"], ask: "boil" },
  { gases: ["nitrogen", "neon", "argon"], ask: "liquefy" },
  { gases: ["oxygen", "helium", "hydrogen"], ask: "boil" },
  { gases: ["neon", "hydrogen", "helium"], ask: "liquefy" },
];

const separatingGases: KnowledgePointDef = {
  id: "separating-liquid-air-middle",
  title: t("Separating gases by their boiling points", "利用沸点分离气体"),
  explanation: t(
    `Each liquid boils at its own **boiling point**, and the same temperature is where its vapour condenses. Industry uses this to separate the gases of the air:

- **Cooling** a mixture of gases: the gas with the **highest** boiling point liquefies first.
- **Warming** a liquid mixture: the liquid with the **lowest** boiling point boils off first.

Liquid air warmed slowly gives off nitrogen ($-196\\ ^{\\circ}\\mathrm{C}$) first, then argon ($-186\\ ^{\\circ}\\mathrm{C}$), leaving fairly pure oxygen ($-183\\ ^{\\circ}\\mathrm{C}$).

> **Watch out.** With negative numbers, the "highest" boiling point is the one nearest zero: $-183$ is higher than $-196$.`,
    `每种液体都有自己的**沸点**，它的蒸气也在这个温度液化。工业上利用这一点分离空气中的各种气体：

- **冷却**混合气体时，沸点**最高**的气体最先液化；
- **加热**液态混合物时，沸点**最低**的液体最先汽化跑出。

液态空气缓慢升温时，先跑出的是氮（$-196\\ ^{\\circ}\\mathrm{C}$），然后是氩（$-186\\ ^{\\circ}\\mathrm{C}$），剩下较纯的氧（$-183\\ ^{\\circ}\\mathrm{C}$）。

> **注意。** 对于负数，"最高"的沸点是最接近零的那个：$-183$ 高于 $-196$。`,
  ),
  generate(rng) {
    const c = rng.cycle(gasCases);
    const gs = c.gases.map((k) => boilingPoints[k]);
    const sorted = [...gs].sort((x, y) => x.bp - y.bp);
    const [lowest, middle, highest] = sorted;
    if (!lowest || !middle || !highest) throw new Error("separatingGases needs three gases");
    const list = (loc: "en" | "zh-CN") => gs.map((g) => `${g.name[loc]} $${g.bp}\\ ^{\\circ}\\mathrm{C}$`).join(loc === "en" ? ", " : "，");
    const boil = c.ask === "boil";
    const answer = boil ? lowest : highest;
    const opposite = boil ? highest : lowest;
    return choiceProblem(rng, {
      prompt: boil
        ? t(
            `A liquid mixture of three gases is warmed slowly from very cold. Their boiling points are: ${list("en")}. Which boils off first?`,
            `三种气体的液态混合物从很低的温度开始缓慢升温。它们的沸点分别为：${list("zh-CN")}。哪种最先汽化跑出？`,
          )
        : t(
            `A mixture of three gases is cooled slowly from room temperature. Their boiling points are: ${list("en")}. Which liquefies first?`,
            `三种气体的混合物从常温开始缓慢冷却。它们的沸点分别为：${list("zh-CN")}。哪种最先液化？`,
          ),
      correct: answer.name,
      wrong: [
        {
          text: opposite.name,
          why: boil
            ? t("Warming reaches the lowest boiling point first, not the highest.", "升温时最先达到的是最低的沸点，不是最高的。")
            : t("Cooling reaches the highest boiling point first, not the lowest.", "降温时最先达到的是最高的沸点，不是最低的。"),
        },
        {
          text: middle.name,
          why: t("Its boiling point lies between the other two, so it is reached second.", "它的沸点在另两种之间，第二个达到。"),
        },
      ],
      solution: withCheck(
        boil
          ? t(
              `As the temperature rises, it first reaches the lowest boiling point, $${lowest.bp}\\ ^{\\circ}\\mathrm{C}$. So **${lowest.name.en}** boils off first.`,
              `温度升高时，最先达到最低的沸点 $${lowest.bp}\\ ^{\\circ}\\mathrm{C}$，所以**${lowest.name["zh-CN"]}**最先汽化跑出。`,
            )
          : t(
              `As the temperature falls, it first reaches the highest boiling point, $${highest.bp}\\ ^{\\circ}\\mathrm{C}$. So **${highest.name.en}** liquefies first.`,
              `温度降低时，最先达到最高的沸点 $${highest.bp}\\ ^{\\circ}\\mathrm{C}$，所以**${highest.name["zh-CN"]}**最先液化。`,
            ),
        t(
          `In order: $${lowest.bp} < ${middle.bp} < ${highest.bp}$, so the order is ${boil ? `${lowest.name.en}, ${middle.name.en}, ${highest.name.en}` : `${highest.name.en}, ${middle.name.en}, ${lowest.name.en}`}. ✓`,
          `顺序为 $${lowest.bp} < ${middle.bp} < ${highest.bp}$，依次是${boil ? `${lowest.name["zh-CN"]}、${middle.name["zh-CN"]}、${highest.name["zh-CN"]}` : `${highest.name["zh-CN"]}、${middle.name["zh-CN"]}、${lowest.name["zh-CN"]}`}。✓`,
        ),
      ),
    });
  },
};

const fridgeBank: readonly Situation[] = [
  {
    q: t("In a fridge, where does the refrigerant vaporize?", "电冰箱里，制冷剂在哪里汽化？"),
    a: t("In the pipes inside the fridge, where it absorbs heat", "在冰箱内部的管道里，吸收热量"),
    wrong: [
      {
        text: t("In the pipes at the back, where it gives out heat", "在冰箱背后的管道里，放出热量"),
        why: t("At the back it liquefies and gives out heat.", "在背后它液化并放热。"),
      },
      {
        text: t("In the compressor, where it gives out heat", "在压缩机里，放出热量"),
        why: t("The compressor squeezes the vapour; it does not vaporize it.", "压缩机压缩蒸气，并不使它汽化。"),
      },
      {
        text: t("Inside the fridge, where it gives out heat", "在冰箱内部，放出热量"),
        why: t("Vaporizing absorbs heat; that is what cools the inside.", "汽化吸热，正是它使冰箱内部变冷。"),
      },
    ],
    reason: t(
      "Vaporizing absorbs heat, so it is done **inside the fridge**, carrying heat away from the food.",
      "汽化吸热，所以发生在**冰箱内部**，把食物的热量带走。",
    ),
  },
  {
    q: t("In a fridge, where does the refrigerant liquefy?", "电冰箱里，制冷剂在哪里液化？"),
    a: t("In the pipes at the back, outside, where it gives out heat", "在冰箱背后外部的管道里，放出热量"),
    wrong: [
      {
        text: t("In the pipes inside the fridge", "在冰箱内部的管道里"),
        why: t("Liquefying gives out heat, which would warm the food.", "液化放热，在内部会使食物变热。"),
      },
      {
        text: t("In the freezer compartment", "在冷冻室里"),
        why: t("The freezer is where it vaporizes and absorbs heat.", "冷冻室是它汽化吸热的地方。"),
      },
      {
        text: t("Nowhere: it stays a gas", "哪里都不：它一直是气体"),
        why: t("The cycle depends on it changing state twice.", "制冷循环靠它两次改变状态。"),
      },
    ],
    reason: t(
      "Liquefying gives out heat, so it happens **in the pipes at the back**, which pass the heat to the room.",
      "液化放热，所以发生在**背后的管道里**，把热散到房间中。",
    ),
  },
  {
    q: t("Why do the pipes at the back of a working fridge feel warm?", "工作中的电冰箱背后的管道为什么摸起来是热的？"),
    a: t("The refrigerant liquefies there and gives out the heat it took from inside", "制冷剂在那里液化，放出从冰箱内部带出的热量"),
    wrong: [
      {
        text: t("The motor heats them through the wires", "电动机通过电线给它们加热"),
        why: t("They are warm because the refrigerant gives out heat as it liquefies.", "它们热是因为制冷剂液化放热。"),
      },
      {
        text: t("The refrigerant vaporizes there", "制冷剂在那里汽化"),
        why: t("Vaporizing would cool them, not warm them.", "汽化会使它们变冷，而不是变热。"),
      },
      {
        text: t("Warm air from the room gathers behind the fridge", "房间里的热空气聚集在冰箱后面"),
        why: t("The heat comes from the refrigerant inside the pipes.", "热量来自管道内的制冷剂。"),
      },
    ],
    reason: t(
      "The heat taken from the food is released where the vapour **liquefies, at the back**.",
      "从食物中带走的热量在背后**液化时放出**。",
    ),
  },
  {
    q: t("What does the compressor of a fridge do?", "电冰箱的压缩机起什么作用？"),
    a: t("It compresses the refrigerant vapour so that it can liquefy in the pipes at the back", "压缩制冷剂蒸气，使它在背后的管道中液化"),
    wrong: [
      {
        text: t("It makes cold air", "产生冷空气"),
        why: t("The cold comes from the refrigerant vaporizing inside.", "冷来自制冷剂在内部汽化。"),
      },
      {
        text: t("It melts the frost in the freezer", "融化冷冻室里的霜"),
        why: t("Its job is compressing the vapour.", "它的作用是压缩蒸气。"),
      },
      {
        text: t("It boils the refrigerant", "使制冷剂沸腾"),
        why: t("The refrigerant vaporizes inside the fridge, not in the compressor.", "制冷剂在冰箱内部汽化，不在压缩机里。"),
      },
    ],
    reason: t(
      "Compressing is one of the two ways to liquefy a gas: the compressor **squeezes the vapour so it liquefies at the back**.",
      "压缩体积是使气体液化的方法之一：压缩机**压缩蒸气，使它在背后液化**。",
    ),
  },
  {
    q: t("Why must a refrigerant be a substance that vaporizes easily?", "为什么制冷剂必须是容易汽化的物质？"),
    a: t("It must vaporize at the low temperature inside the fridge to absorb heat there", "它要在冰箱内部的低温下汽化，才能在那里吸热"),
    wrong: [
      {
        text: t("So it does not freeze in the pipes", "使它不会在管道里凝固"),
        why: t("The point is vaporizing at a low temperature to absorb heat.", "关键是在低温下汽化吸热。"),
      },
      {
        text: t("So it gives out heat inside the fridge", "使它在冰箱内部放热"),
        why: t("Inside, it must absorb heat, not give it out.", "在内部它必须吸热，而不是放热。"),
      },
      {
        text: t("So it is cheap to buy", "使它价格便宜"),
        why: t("The physics needs it to vaporize at a low temperature.", "从物理上说，要它在低温下能汽化。"),
      },
    ],
    reason: t(
      "Only a substance with a low boiling point can **vaporize, and so absorb heat, inside a cold fridge**.",
      "只有沸点低的物质才能**在很冷的冰箱内部汽化吸热**。",
    ),
  },
  {
    q: t("Can a fridge with its door left open cool a closed kitchen?", "把电冰箱门打开，能使关闭的厨房变凉吗？"),
    a: t(
      "No: the heat taken from the front is given out at the back into the same room, plus the motor's",
      "不能：从前面吸走的热量又在背后放回同一房间，还加上电动机的发热",
    ),
    wrong: [
      {
        text: t("Yes, the cold air spreads through the kitchen", "能，冷气会散满厨房"),
        why: t("The heat removed in front is released behind, into the same kitchen.", "前面吸走的热又在后面放回厨房。"),
      },
      {
        text: t("Yes, but only slowly", "能，只是慢一些"),
        why: t("The heat goes round in the room; overall the room warms.", "热量只在房间里转一圈，总体上房间反而变热。"),
      },
      {
        text: t("Yes, if the compressor runs faster", "能，只要压缩机转得更快"),
        why: t("A faster compressor moves heat in a circle faster and adds more of its own.", "压缩机越快，热量循环越快，自身发热也越多。"),
      },
    ],
    reason: t(
      "A fridge only moves heat from inside to the pipes at the back. With the door open both are in the kitchen, so **the room does not cool**; the motor even warms it.",
      "冰箱只是把热从内部搬到背后的管道。门开着时两者都在厨房里，所以**房间不会变凉**，电动机反而使它变热。",
    ),
  },
  {
    q: t("An air conditioner cools a room in summer. Where does its refrigerant vaporize?", "夏天空调给房间制冷。它的制冷剂在哪里汽化？"),
    a: t("In the indoor unit", "在室内机里"),
    wrong: [
      { text: t("In the outdoor unit", "在室外机里"), why: t("Outdoors, it liquefies and gives out heat.", "在室外它液化放热。") },
      {
        text: t("In the pipe that carries water away", "在排水管里"),
        why: t("That pipe carries water condensed from the room air.", "排水管排出的是室内空气中液化出来的水。"),
      },
      {
        text: t("In the window glass", "在窗玻璃里"),
        why: t("The refrigerant flows only in the unit and its pipes.", "制冷剂只在空调及其管道中流动。"),
      },
    ],
    reason: t("Vaporizing absorbs heat from the room, so it happens **in the indoor unit**.", "汽化从房间吸热，所以发生在**室内机里**。"),
  },
  {
    q: t(
      "An air conditioner cools a room in summer. Why does its outdoor unit blow out hot air?",
      "夏天空调制冷时，室外机为什么吹出热风？",
    ),
    a: t("The refrigerant liquefies there, giving out the heat taken from the room", "制冷剂在那里液化，放出从室内带出的热量"),
    wrong: [
      {
        text: t("The refrigerant vaporizes there", "制冷剂在那里汽化"),
        why: t("Vaporizing absorbs heat; it would cool the air.", "汽化吸热，会使空气变冷。"),
      },
      {
        text: t("Sunlight heats the unit", "阳光晒热了室外机"),
        why: t("The hot air comes from heat released as the refrigerant liquefies.", "热风来自制冷剂液化放出的热。"),
      },
      {
        text: t("The fan heats the air by friction", "风扇摩擦使空气变热"),
        why: t("The fan only blows; the heat comes from liquefying.", "风扇只是吹风，热来自液化。"),
      },
    ],
    reason: t(
      "Heat taken from the room is released **as the refrigerant liquefies outdoors**.",
      "从室内带出的热量在**制冷剂于室外液化时放出**。",
    ),
  },
  {
    q: t(
      "In a fridge, which two changes of state does the refrigerant go through in each cycle?",
      "电冰箱中，制冷剂每循环一次经历哪两种物态变化？",
    ),
    a: t("Vaporizing inside, liquefying at the back", "在内部汽化，在背后液化"),
    wrong: [
      {
        text: t("Melting inside, freezing at the back", "在内部熔化，在背后凝固"),
        why: t("The refrigerant changes between liquid and gas, not solid and liquid.", "制冷剂在液态和气态之间变化，不是固态和液态。"),
      },
      {
        text: t("Liquefying inside, vaporizing at the back", "在内部液化，在背后汽化"),
        why: t("That would warm the inside and cool the back.", "那样会使内部变热、背后变冷。"),
      },
      {
        text: t("Sublimation inside, deposition at the back", "在内部升华，在背后凝华"),
        why: t("No solid is involved; it changes between liquid and gas.", "不涉及固态，它在液态和气态之间变化。"),
      },
    ],
    reason: t(
      "It absorbs heat by **vaporizing inside** and gives it out by **liquefying at the back**.",
      "它**在内部汽化**吸热，**在背后液化**放热。",
    ),
  },
  {
    q: t(
      "A fridge's motor stops but the door stays shut. Why does the inside slowly warm up?",
      "电冰箱的电动机停止工作，门一直关着。冰箱内为什么会慢慢变暖？",
    ),
    a: t(
      "No refrigerant is vaporizing to carry heat away, while heat leaks in from the room",
      "没有制冷剂汽化把热带走，而房间的热又不断渗入",
    ),
    wrong: [
      {
        text: t("The refrigerant starts giving out heat inside", "制冷剂开始在内部放热"),
        why: t("With no pumping, the refrigerant simply stops moving heat.", "没有压缩机工作，制冷剂只是不再搬运热量。"),
      },
      {
        text: t("The walls produce heat", "冰箱壁会产生热"),
        why: t("Heat leaks in from the warmer room.", "热量是从更热的房间渗进来的。"),
      },
      {
        text: t("The cold leaks out of the door seal", "冷气从门缝漏出"),
        why: t("Heat flows in from the room; cold is not a thing that flows.", "是热量从房间流进来；冷并不是一种会流动的东西。"),
      },
    ],
    reason: t(
      "The cooling comes only from vaporizing refrigerant. Without it, **heat leaks in from the warmer room**.",
      "冷却只靠制冷剂汽化。没有它，**热量就从更热的房间渗入**。",
    ),
  },
  {
    q: t("Why is the refrigerant liquid when it reaches the pipes inside the fridge?", "制冷剂进入冰箱内部的管道时为什么是液态的？"),
    a: t("So that it can vaporize there and absorb heat", "这样它才能在那里汽化吸热"),
    wrong: [
      {
        text: t("So that it can freeze there", "这样它才能在那里凝固"),
        why: t("It vaporizes inside; it does not freeze.", "它在内部汽化，不是凝固。"),
      },
      { text: t("So that it gives out heat inside", "这样它在内部放热"), why: t("Inside, it absorbs heat.", "在内部它是吸热。") },
      {
        text: t("Because liquids are colder than gases", "因为液体总比气体冷"),
        why: t("What matters is the change of state, which absorbs heat.", "关键在于物态变化吸热。"),
      },
    ],
    reason: t("Only a liquid can **vaporize, absorbing heat**, inside the fridge.", "只有液体才能在冰箱内部**汽化吸热**。"),
  },
  {
    q: t("A fridge cools food by the same physics as which of these?", "电冰箱冷却食物所用的物理道理与下列哪个相同？"),
    a: t("Sweat cooling the skin as it evaporates", "汗水蒸发使皮肤变凉"),
    wrong: [
      {
        text: t("Frost forming on a window", "窗户上结霜"),
        why: t("Frost forms by deposition, which gives out heat.", "结霜是凝华，放热。"),
      },
      { text: t("Dew forming on grass", "草上结露"), why: t("Dew forms by liquefying, which gives out heat.", "结露是液化，放热。") },
      { text: t("Molten iron setting in a mould", "铁水在模具中凝固"), why: t("Solidifying gives out heat.", "凝固放热。") },
    ],
    reason: t("Both cool by **vaporization absorbing heat**.", "两者都靠**汽化吸热**来降温。"),
  },
];

const howFridgeWorks: KnowledgePointDef = {
  id: "how-a-refrigerator-works-middle",
  title: t("How a refrigerator works", "电冰箱的工作原理"),
  explanation: t(
    `A fridge moves heat from inside to the room, using a **refrigerant** that vaporizes easily:

1. Inside the fridge, the liquid refrigerant **vaporizes** in the pipes and **absorbs heat** from the food.
2. The **compressor** squeezes the vapour and pumps it to the pipes at the back.
3. There, compressed, it **liquefies** and **gives out heat** to the room.
4. The liquid flows back inside, and the cycle repeats.

An air conditioner works the same way, with the indoor unit as the inside of the fridge and the outdoor unit as its back.

> **Watch out.** A fridge does not make cold; it moves heat. The pipes at the back are warm because they give out the heat taken from inside.`,
    `电冰箱利用容易汽化的**制冷剂**，把热量从冰箱内部搬到房间里：

1. 在冰箱内部的管道里，液态制冷剂**汽化**，从食物中**吸热**；
2. **压缩机**压缩蒸气，把它送到冰箱背后的管道；
3. 在那里，被压缩的蒸气**液化**，向房间**放热**；
4. 液体流回冰箱内部，如此循环。

空调的原理相同：室内机相当于冰箱内部，室外机相当于冰箱背后。

> **注意。** 冰箱并不"制造冷"，而是搬运热量。背后的管道发热，正是因为它放出了从内部带出的热量。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      fridgeBank,
      t(
        "Vaporizing absorbs heat where it is cold; liquefying gives it out where it is warm.",
        "汽化在需要变冷的地方吸热，液化在变热的地方放热。",
      ),
    ),
};

/** liquefyingGases teaches the two ways to liquefy a gas, separating gases by boiling point, and the refrigerator. */
export const liquefyingGases: TopicDef = {
  id: "liquefying-gases-middle",
  title: t("Liquefying Gases and Refrigerators", "气体的液化与电冰箱"),
  summary: t(
    "Tell whether a gas was liquefied by cooling or by compressing, separate gases by their boiling points, and explain how a fridge moves heat.",
    "判断气体是降温液化还是压缩液化，利用沸点分离气体，说明电冰箱怎样搬运热量。",
  ),
  strand: "thermal",
  prerequisites: ["condensation"],
  encompasses: [],
  intro: t(
    `The gas in a lighter is liquid, and so is the nitrogen used to freeze food, but they were made liquid in different ways: one squeezed, the other chilled far below zero.

Each gas condenses at its own boiling point, which lets factories separate the oxygen, nitrogen and argon of the air.

And a fridge puts both changes, vaporizing and liquefying, to work: one absorbs heat inside, the other gives it out at the back.`,
    `打火机里的燃气是液态的，速冻食品用的氮也是液态的，但它们是用不同方法液化的：一个靠压缩，一个靠冷却到远低于零度。

每种气体都在自己的沸点液化，工厂就利用这一点把空气中的氧、氮和氩分离开。

电冰箱则把汽化和液化都用上了：一个在内部吸热，一个在背后放热。`,
  ),
  knowledgePoints: [coolOrCompress, separatingGases, howFridgeWorks],
};

// Observing water boil

const boilStageCats = {
  before: {
    name: t("Before boiling", "沸腾前"),
    not: t("Before boiling, the temperature is still rising and bubbles shrink as they rise.", "沸腾前温度还在升高，气泡上升时变小。"),
  },
  during: {
    name: t("While boiling", "沸腾时"),
    not: t(
      "While boiling, the temperature stays at the boiling point and bubbles grow as they rise.",
      "沸腾时温度保持在沸点不变，气泡上升时变大。",
    ),
  },
  after: {
    name: t("After the flame is removed", "撤去酒精灯后"),
    not: t("Once heating stops, boiling soon stops and the water cools.", "停止加热后，沸腾很快停止，水温下降。"),
  },
} as const;

const boilStageCases: readonly Case<keyof typeof boilStageCats>[] = [
  {
    q: t("Bubbles rise from the bottom and get smaller as they go up. When is this?", "气泡从杯底上升，越往上越小。这是什么时候？"),
    k: "before",
    reason: t(
      "The upper water is cooler, so vapour in the bubbles condenses: **before boiling**.",
      "上层水温较低，气泡中的水蒸气液化：**沸腾前**。",
    ),
  },
  {
    q: t(
      "Large bubbles rise, growing as they go, and burst at the surface. When is this?",
      "大量气泡上升，越来越大，到水面破裂。这是什么时候？",
    ),
    k: "during",
    reason: t(
      "All the water is at the boiling point, so more water vaporizes into the bubbles: **while boiling**.",
      "整杯水都达到沸点，更多的水汽化进入气泡：**沸腾时**。",
    ),
  },
  {
    q: t(
      "The thermometer stays at $98\\ ^{\\circ}\\mathrm{C}$ while the burner keeps heating. When is this?",
      "酒精灯继续加热，温度计示数保持 $98\\ ^{\\circ}\\mathrm{C}$ 不变。这是什么时候？",
    ),
    k: "during",
    reason: t("A steady temperature while heat goes in: **while boiling**.", "持续吸热但温度不变：**沸腾时**。"),
  },
  {
    q: t(
      "The thermometer climbs from $70\\ ^{\\circ}\\mathrm{C}$ to $90\\ ^{\\circ}\\mathrm{C}$ over three minutes. When is this?",
      "三分钟内温度计示数从 $70\\ ^{\\circ}\\mathrm{C}$ 升到 $90\\ ^{\\circ}\\mathrm{C}$。这是什么时候？",
    ),
    k: "before",
    reason: t("The temperature is still rising: **before boiling**.", "温度还在升高：**沸腾前**。"),
  },
  {
    q: t(
      "The bubbling dies away within seconds and the reading starts to fall. When is this?",
      "几秒钟内气泡就消失了，温度计示数开始下降。这是什么时候？",
    ),
    k: "after",
    reason: t("Boiling needs a steady supply of heat: **after the flame is removed**.", "沸腾需要持续吸热：**撤去酒精灯后**。"),
  },
  {
    q: t(
      "A few small bubbles cling to the bottom and sides of the beaker, and the water makes a loud singing noise. When is this?",
      '杯底和杯壁附着少量小气泡，水发出较响的"吱吱"声。这是什么时候？',
    ),
    k: "before",
    reason: t(
      'Bubbles collapsing in cooler water make the noise: **before boiling**; "loud water does not boil".',
      '气泡在较冷的水中破裂发出响声：**沸腾前**，所谓"响水不开"。',
    ),
  },
  {
    q: t(
      "Water churns violently, and a lot of white mist rises above the beaker. When is this?",
      '水剧烈翻腾，烧杯上方冒出大量"白气"。这是什么时候？',
    ),
    k: "during",
    reason: t("Vaporizing throughout the liquid gives violent bubbling: **while boiling**.", "液体内部和表面同时剧烈汽化：**沸腾时**。"),
  },
  {
    q: t(
      "The water is quiet, its temperature well below the boiling point, and slowly falling. When is this?",
      "水面平静，温度远低于沸点，而且在慢慢下降。这是什么时候？",
    ),
    k: "after",
    reason: t("With no heat coming in, the water cools: **after the flame is removed**.", "没有热量传入，水在冷却：**撤去酒精灯后**。"),
  },
  {
    q: t(
      "The water vaporizes both at its surface and inside, in bubbles, at a steady temperature. When is this?",
      "水在表面和内部同时汽化，温度保持不变。这是什么时候？",
    ),
    k: "during",
    reason: t(
      "Vaporizing inside the liquid at a fixed temperature is boiling: **while boiling**.",
      "在一定温度下液体内部也发生汽化，就是沸腾：**沸腾时**。",
    ),
  },
  {
    q: t(
      "The water only evaporates from its surface, and its temperature rises each minute. When is this?",
      "水只从表面蒸发，温度每分钟都在升高。这是什么时候？",
    ),
    k: "before",
    reason: t("No bubbles of vapour inside and a rising temperature: **before boiling**.", "内部没有汽化，温度还在升高：**沸腾前**。"),
  },
  {
    q: t(
      "The burner is taken away, yet for a moment the water still bubbles, then stops. When is this?",
      "移走酒精灯，水还冒了一会儿气泡，随后停止。这是什么时候？",
    ),
    k: "after",
    reason: t(
      "The hot beaker and gauze give a little heat, then boiling stops: **after the flame is removed**.",
      "烧杯和石棉网余热还能提供一点热量，随后沸腾停止：**撤去酒精灯后**。",
    ),
  },
  {
    q: t("The reading stays level although the flame is turned up higher. When is this?", "把火焰调大，温度计示数仍然不变。这是什么时候？"),
    k: "during",
    reason: t(
      "More heat only makes it boil faster; the temperature stays at the boiling point: **while boiling**.",
      "加大火焰只使沸腾更剧烈，温度仍保持在沸点：**沸腾时**。",
    ),
  },
];

const boilStages: KnowledgePointDef = {
  id: "before-during-after-boiling-middle",
  title: t("Before, during and after boiling", "沸腾前、沸腾时和停止加热后"),
  explanation: t(
    `Watching water heated in a beaker, three stages can be told apart:

- **Before boiling**: the temperature rises. A few bubbles form at the bottom and **shrink** as they rise into the cooler water above, and the water may sing loudly.
- **While boiling**: the temperature stays at the **boiling point**, though heat goes in. Many bubbles form throughout the water and **grow** as they rise, bursting at the surface.
- **After the flame is removed**: boiling soon stops, because boiling needs a steady supply of heat, and the water cools.

> **Watch out.** Bubbles shrinking means the water is not yet boiling; bubbles growing means it is. Turning the flame up during boiling does not raise the temperature.`,
    `观察烧杯中水的加热过程，可以分出三个阶段：

- **沸腾前**：温度升高。杯底产生少量气泡，上升到较冷的上层水中时**变小**，水可能发出较响的声音。
- **沸腾时**：虽然继续吸热，温度保持在**沸点**不变。水中各处产生大量气泡，上升时**变大**，到水面破裂。
- **撤去酒精灯后**：沸腾很快停止，因为沸腾需要持续吸热，水温随后下降。

> **注意。** 气泡上升变小说明还没沸腾；上升变大说明正在沸腾。沸腾时把火调大，温度也不会升高。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      boilStageCats,
      boilStageCases,
      t(
        "Look at the temperature (rising, level or falling) and the bubbles (shrinking or growing).",
        "看温度（升高、不变还是下降）和气泡（变小还是变大）。",
      ),
    ),
};

/** boilRuns are the starting temperature, the rise per minute, the boiling point, all in °C, and the minute of a misread reading, if any. */
const boilRuns = [
  [90, 2, 98, 0],
  [88, 3, 97, 7],
  [91, 2, 99, 0],
  [86, 4, 98, 6],
  [85, 3, 97, 0],
  [90, 3, 96, 7],
  [84, 4, 96, 0],
  [92, 2, 98, 6],
  [89, 3, 98, 0],
  [93, 1, 97, 7],
  [87, 3, 99, 0],
  [88, 2, 96, 7],
] as const;

const boilingFromData: KnowledgePointDef = {
  id: "boiling-point-from-data-middle",
  title: t("The boiling point from a table of readings", "从实验数据求沸点"),
  explanation: t(
    `In the boiling experiment, the temperature is read every minute. It rises, then stays at one value while the water boils: that value is the **boiling point** under the conditions of the experiment.

- A single reading that breaks the steady run, while the water is clearly still boiling, is a **misreading**; leave it out.
- A boiling point below $100\\ ^{\\circ}\\mathrm{C}$ means the air pressure was **below** standard atmospheric pressure (or the thermometer is off).

> **Watch out.** The boiling point is the level value while boiling, not the last reading before it levels off and not the textbook $100\\ ^{\\circ}\\mathrm{C}$.`,
    `在探究水沸腾的实验中，每分钟读一次温度。温度先升高，水沸腾后保持在一个值不变：这个值就是实验条件下水的**沸点**。

- 水明显仍在沸腾，却有一个读数偏离了不变的那些读数，这是**读数错误**，应该去掉。
- 沸点低于 $100\\ ^{\\circ}\\mathrm{C}$，说明当时气压**低于**一个标准大气压（或者温度计不准）。

> **注意。** 沸点是沸腾时保持不变的那个温度，不是温度刚要稳定前的最后一个读数，也不是书上的 $100\\ ^{\\circ}\\mathrm{C}$。`,
  ),
  generate(rng) {
    const [T0, r, B, bad] = rng.cycle(boilRuns);
    const temps = Array.from({ length: 9 }, (_, k) => Math.min(T0 + r * k, B));
    if (bad) temps[bad] = B - 5;
    const first = temps.indexOf(B);
    const before = temps[first - 1] ?? T0;
    const row = temps.join(", ");
    const rowZh = temps.join("，");
    return quantityProblem({
      prompt: t(
        `In an experiment on boiling, a student reads the temperature of the water once a minute from $0$ to $8$ minutes and gets (in $^{\\circ}\\mathrm{C}$): ${row}. The water boils from minute ${first} on. What is the boiling point of the water?`,
        `在探究水沸腾的实验中，学生从第 $0$ 分钟到第 $8$ 分钟每分钟记录一次水温，得到（单位 $^{\\circ}\\mathrm{C}$）：${rowZh}。水从第 ${first} 分钟开始沸腾。水的沸点是多少？`,
      ),
      answer: n(B),
      unit: "°C",
      mistakes: [
        {
          value: n(100),
          why: t(
            "$100\\ ^{\\circ}\\mathrm{C}$ is the boiling point only at standard pressure; use the measured level value.",
            "$100\\ ^{\\circ}\\mathrm{C}$ 只是标准大气压下的沸点，要用实验测得的不变的温度。",
          ),
        },
        {
          value: n(before),
          why: t("That reading was taken before the water boiled; the temperature was still rising.", "那是沸腾前的读数，温度还在升高。"),
        },
        ...(bad
          ? [
              {
                value: n(B - 5),
                why: t(
                  "That single reading breaks the steady run while the water boils: a misreading.",
                  "水沸腾时只有这一个读数偏离，是读数错误。",
                ),
              },
            ]
          : []),
      ],
      solution: withCheck(
        t(
          `The readings rise until minute ${first}, then stay at $${B}\\ ^{\\circ}\\mathrm{C}$ while the water boils${bad ? `, apart from the reading at minute ${bad}, which is a misreading` : ""}. So the boiling point is $${B}\\ ^{\\circ}\\mathrm{C}$. It is below $100\\ ^{\\circ}\\mathrm{C}$, so the air pressure was below standard.`,
          `读数一直升高到第 ${first} 分钟，水沸腾后保持 $${B}\\ ^{\\circ}\\mathrm{C}$ 不变${bad ? `，第 ${bad} 分钟的读数除外，那是读数错误` : ""}。所以水的沸点是 $${B}\\ ^{\\circ}\\mathrm{C}$。它低于 $100\\ ^{\\circ}\\mathrm{C}$，说明当时气压低于一个标准大气压。`,
        ),
        t(
          `While boiling, heat goes in but the temperature stays the same, as the steady readings show. ✓`,
          `沸腾时继续吸热而温度不变，与这些不变的读数相符。✓`,
        ),
      ),
    });
  },
};

const boilTimeCats = {
  time: {
    name: t("It shortens the time to reach boiling only", "只缩短加热到沸腾的时间"),
    not: t(
      "This changes how fast the water heats up or how much heat it needs, not the boiling point.",
      "这只改变水升温的快慢或所需的热量，不改变沸点。",
    ),
  },
  point: {
    name: t("It changes the boiling point", "改变沸点"),
    not: t("The boiling point changes only with the pressure above the water.", "沸点只随水面上方的气压改变。"),
  },
  neither: {
    name: t("It changes neither", "两者都不改变"),
    not: t("This affects neither the heating time before boiling nor the boiling point.", "这既不影响沸腾前的加热时间，也不影响沸点。"),
  },
} as const;

const boilTimeCases: readonly Case<keyof typeof boilTimeCats>[] = [
  {
    q: t("Using less water in the beaker. What does it change?", "减少烧杯中水的质量。它改变什么？"),
    k: "time",
    reason: t("Less water needs less heat to warm: **it shortens the time only**.", "水少，升温需要的热量少：**只缩短时间**。"),
  },
  {
    q: t("Starting with warm water instead of cold. What does it change?", "用温水代替冷水开始加热。它改变什么？"),
    k: "time",
    reason: t("The water has less to warm up: **it shortens the time only**.", "水需要升高的温度少：**只缩短时间**。"),
  },
  {
    q: t(
      "Covering the beaker with a card that has a small hole for the thermometer. What does it change?",
      "用中间留小孔插温度计的硬纸板盖住烧杯。它改变什么？",
    ),
    k: "time",
    reason: t(
      "It cuts heat lost to the air: **it shortens the time only**; the hole keeps the pressure normal.",
      "它减少了向空气散失的热量：**只缩短时间**；小孔使杯内气压保持正常。",
    ),
  },
  {
    q: t("Heating with the hotter outer flame of the burner. What does it change?", "用酒精灯的外焰加热。它改变什么？"),
    k: "time",
    reason: t("More heat each minute: **it shortens the time only**.", "每分钟供热更多：**只缩短时间**。"),
  },
  {
    q: t("Doing the experiment on a high mountain. What does it change?", "在高山上做这个实验。它改变什么？"),
    k: "point",
    reason: t(
      "The air pressure is lower, so water boils at a lower temperature: **it changes the boiling point**.",
      "高山上气压低，水的沸点降低：**改变沸点**。",
    ),
  },
  {
    q: t("Heating the water in a sealed pressure cooker. What does it change?", "在密封的高压锅中加热水。它改变什么？"),
    k: "point",
    reason: t(
      "The pressure inside rises, so the boiling point rises: **it changes the boiling point**.",
      "锅内气压升高，沸点升高：**改变沸点**。",
    ),
  },
  {
    q: t("Pumping some air out of a closed flask above the water. What does it change?", "从密闭烧瓶中水面上方抽出一些空气。它改变什么？"),
    k: "point",
    reason: t(
      "Lower pressure above the water lowers the boiling point: **it changes the boiling point**.",
      "水面上方气压降低，沸点降低：**改变沸点**。",
    ),
  },
  {
    q: t(
      "Doing the experiment at the bottom of a deep mine, where the air pressure is higher. What does it change?",
      "在气压较高的深矿井底部做这个实验。它改变什么？",
    ),
    k: "point",
    reason: t("Higher pressure raises the boiling point: **it changes the boiling point**.", "气压升高，沸点升高：**改变沸点**。"),
  },
  {
    q: t("Turning the flame up after the water is already boiling. What does it change?", "水已经沸腾后，把火焰调大。它改变什么？"),
    k: "neither",
    reason: t(
      "The water is already boiling, and the boiling point does not depend on the flame: **neither**.",
      "水已经沸腾，沸点与火焰大小无关：**两者都不改变**。",
    ),
  },
  {
    q: t("Going on heating for five more minutes after the water boils. What does it change?", "水沸腾后再继续加热五分钟。它改变什么？"),
    k: "neither",
    reason: t(
      "The water has already boiled, and its temperature stays at the boiling point: **neither**.",
      "水已经沸腾，温度保持在沸点：**两者都不改变**。",
    ),
  },
  {
    q: t(
      "Reading the thermometer with a different, accurate thermometer. What does it change?",
      "换用另一支准确的温度计读数。它改变什么？",
    ),
    k: "neither",
    reason: t(
      "The thermometer only measures; it changes neither the heating nor the boiling point: **neither**.",
      "温度计只是测量工具，既不改变加热也不改变沸点：**两者都不改变**。",
    ),
  },
  {
    q: t(
      "Moving the thermometer bulb a little higher, still in the middle of the water. What does it change?",
      "把温度计玻璃泡稍稍上移，仍在水的中部。它改变什么？",
    ),
    k: "neither",
    reason: t("The bulb still reads the boiling water: **neither**.", "玻璃泡仍测的是沸腾的水：**两者都不改变**。"),
  },
];

const boilTimeOrPoint: KnowledgePointDef = {
  id: "heating-time-or-boiling-point-middle",
  title: t("Heating time or boiling point", "改变加热时间还是改变沸点"),
  explanation: t(
    `Two different things can change in the boiling experiment:

- the **time** it takes to reach boiling, which is shortened by using **less** water, **warmer** water at the start, a **cover** that keeps heat in, or a **hotter flame**;
- the **boiling point** itself, which depends only on the **pressure** above the water: lower on a high mountain or when air is pumped out, higher in a pressure cooker or a deep mine.

Once water boils, more heat makes it boil faster but no hotter.

> **Watch out.** A cover with a small hole only keeps heat in; it does not change the boiling point. Only a sealed lid, as in a pressure cooker, raises the pressure enough to matter.`,
    `沸腾实验中有两种不同的东西可以改变：

- 加热到沸腾所用的**时间**：用**更少**的水、初温**更高**的水、加**盖**减少散热、或用**更旺**的火焰，都能缩短；
- **沸点**本身，只与水面上方的**气压**有关：在高山上或抽出空气时降低，在高压锅中或深矿井底部升高。

水一旦沸腾，再多加热只会使沸腾更剧烈，温度不会更高。

> **注意。** 留有小孔的盖子只是减少散热，不改变沸点。只有密封的盖子，如高压锅，才能使气压明显升高。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      boilTimeCats,
      boilTimeCases,
      t(
        "Ask whether the change alters the heat needed or supplied (time), or the pressure above the water (boiling point).",
        "看这个改变影响的是所需或所供的热量（时间），还是水面上方的气压（沸点）。",
      ),
    ),
};

/** observingBoiling teaches the stages of boiling, the boiling point from data, and what changes the heating time or the boiling point. */
export const observingBoiling: TopicDef = {
  id: "observing-water-boil-middle",
  title: t("Observing Water Boil", "探究水沸腾时温度变化的特点"),
  summary: t(
    "Tell the stages of the boiling experiment from bubbles and readings, find the boiling point from data, and separate what shortens heating from what changes the boiling point.",
    "由气泡和读数判断沸腾实验的各阶段，从数据求沸点，区分缩短加热时间和改变沸点的因素。",
  ),
  strand: "thermal",
  prerequisites: ["evaporation-and-boiling"],
  encompasses: [],
  intro: t(
    `Heat a beaker of water and watch closely. Small bubbles appear and vanish; the water sings; then suddenly large bubbles rise and burst, and the thermometer stops climbing.

The boiling experiment teaches us to read these signs, to take the boiling point from a table of readings, and to see why it is often a little under $100\\ ^{\\circ}\\mathrm{C}$.

We also sort out a common confusion: some changes make the water boil sooner, while only a change of pressure makes it boil at a different temperature.`,
    `加热一杯水，仔细观察：小气泡出现又消失，水发出响声；然后突然大量气泡上升、破裂，温度计也不再升高。

沸腾实验教我们读懂这些现象，从数据中读出沸点，并明白它为什么常常略低于 $100\\ ^{\\circ}\\mathrm{C}$。

我们还要澄清一个常见的混淆：有些做法使水更快沸腾，而只有改变气压才能使水在不同的温度沸腾。`,
  ),
  knowledgePoints: [boilStages, boilingFromData, boilTimeOrPoint],
};

// Density of mixtures and alloys

/** metals are some metals with their densities in g/cm³. */
const metals = {
  gold: { name: t("gold", "金"), rho: "19.3" },
  silver: { name: t("silver", "银"), rho: "10.5" },
  copper: { name: t("copper", "铜"), rho: "8.9" },
  iron: { name: t("iron", "铁"), rho: "7.9" },
  aluminium: { name: t("aluminium", "铝"), rho: "2.7" },
  lead: { name: t("lead", "铅"), rho: "11.3" },
  zinc: { name: t("zinc", "锌"), rho: "7.1" },
  tin: { name: t("tin", "锡"), rho: "7.3" },
} as const;

type MetalKey = keyof typeof metals;

/** alloyCases are two metals and the mass of each, in g, melted together into an alloy. */
const alloyCases: readonly [MetalKey, number, MetalKey, number][] = [
  ["gold", 193, "silver", 105],
  ["copper", 178, "zinc", 71],
  ["copper", 89, "tin", 73],
  ["lead", 113, "tin", 146],
  ["aluminium", 54, "copper", 89],
  ["gold", 386, "copper", 89],
  ["iron", 158, "aluminium", 27],
  ["silver", 210, "copper", 178],
  ["copper", 267, "zinc", 142],
  ["gold", 579, "silver", 210],
  ["lead", 226, "zinc", 71],
  ["aluminium", 81, "zinc", 142],
];

const alloyDensity: KnowledgePointDef = {
  id: "density-of-an-alloy-middle",
  title: t("Density of an alloy", "合金的密度"),
  explanation: t(
    `When two metals are melted together, the alloy's mass is the sum of the masses, and (taking the volumes as unchanged) its volume is the sum of the volumes. So its density is

$$\\rho = \\frac{m_1 + m_2}{V_1 + V_2} = \\frac{m_1 + m_2}{\\frac{m_1}{\\rho_1} + \\frac{m_2}{\\rho_2}}.$$

The alloy's density always lies between the two metals' densities, nearer the one that fills more of the volume.

> **Watch out.** Do not average the densities. $\\frac{\\rho_1 + \\rho_2}{2}$ is right only when the **volumes** are equal; find each volume first.`,
    `把两种金属熔合在一起，合金的质量等于两者质量之和；（认为体积不变时）体积等于两者体积之和。所以合金的密度为

$$\\rho = \\frac{m_1 + m_2}{V_1 + V_2} = \\frac{m_1 + m_2}{\\frac{m_1}{\\rho_1} + \\frac{m_2}{\\rho_2}}.$$

合金的密度总在两种金属的密度之间，更接近体积占得多的那一种。

> **注意。** 不能直接把两个密度取平均。只有两者**体积**相等时，才有 $\\frac{\\rho_1 + \\rho_2}{2}$；要先求出各自的体积。`,
  ),
  generate(rng) {
    const [k1, m1n, k2, m2n] = rng.cycle(alloyCases);
    const [A, B] = [metals[k1], metals[k2]];
    const [m1, m2, r1, r2] = [n(m1n), n(m2n), n(A.rho), n(B.rho)];
    const [V1, V2] = [m1.div(r1), m2.div(r2)];
    const rho = m1.add(m2).div(V1.add(V2));
    return quantityProblem({
      prompt: t(
        `$${qty(m1, "g")}$ of ${A.name.en} ($${qty(r1, "g/cm^3")}$) and $${qty(m2, "g")}$ of ${B.name.en} ($${qty(r2, "g/cm^3")}$) are melted together into an alloy. Taking the total volume as unchanged, what is the alloy's density?`,
        `把 $${qty(m1, "g")}$ ${A.name["zh-CN"]}（$${qty(r1, "g/cm^3")}$）和 $${qty(m2, "g")}$ ${B.name["zh-CN"]}（$${qty(r2, "g/cm^3")}$）熔合成合金。认为总体积不变，合金的密度是多少？`,
      ),
      answer: rho,
      unit: "g/cm^3",
      sigFigs: 3,
      mistakes: [
        {
          value: r1.add(r2).div(n(2)),
          why: t(
            "Averaging the densities assumes equal volumes; divide the total mass by the total volume.",
            "直接取平均是假设两者体积相等；要用总质量除以总体积。",
          ),
        },
        {
          value: m1.mul(r1).add(m2.mul(r2)).div(m1.add(m2)),
          why: t("Weighting the densities by mass is not right; add the volumes instead.", "按质量加权平均密度是错的，要把体积相加。"),
        },
      ],
      solution: withCheck(
        t(
          `Volumes: $V_1 = \\frac{${show(m1)}}{${show(r1)}} = ${qty(V1, "cm^3")}$ and $V_2 = \\frac{${show(m2)}}{${show(r2)}} = ${qty(V2, "cm^3")}$. So

$$\\rho = \\frac{${show(m1)} + ${show(m2)}}{${show(V1)} + ${show(V2)}} = \\frac{${show(m1.add(m2))}}{${show(V1.add(V2))}} ${approx(rho, 3)} ${qty(rho, "g/cm^3", 3)}.$$`,
          `体积：$V_1 = \\frac{${show(m1)}}{${show(r1)}} = ${qty(V1, "cm^3")}$，$V_2 = \\frac{${show(m2)}}{${show(r2)}} = ${qty(V2, "cm^3")}$。所以

$$\\rho = \\frac{${show(m1)} + ${show(m2)}}{${show(V1)} + ${show(V2)}} = \\frac{${show(m1.add(m2))}}{${show(V1.add(V2))}} ${approx(rho, 3)} ${qty(rho, "g/cm^3", 3)}.$$`,
        ),
        t(
          `The answer lies between $${show(r2.cmp(r1) < 0 ? r2 : r1)}$ and $${show(r2.cmp(r1) < 0 ? r1 : r2)}\\ \\mathrm{g/cm^{3}}$, as an alloy's density must. ✓`,
          `结果在 $${show(r2.cmp(r1) < 0 ? r2 : r1)}$ 和 $${show(r2.cmp(r1) < 0 ? r1 : r2)}\\ \\mathrm{g/cm^{3}}$ 之间，合金的密度理应如此。✓`,
        ),
      ),
    });
  },
};

/** liquids are some liquids with their densities in g/cm³. */
const liquidsForMixing = {
  water: { name: t("water", "水"), rho: "1" },
  alcohol: { name: t("alcohol", "酒精"), rho: "0.8" },
  brine: { name: t("salt water", "盐水"), rho: "1.2" },
  glycerine: { name: t("glycerine", "甘油"), rho: "1.25" },
  oil: { name: t("an oil", "一种油"), rho: "0.9" },
  syrup: { name: t("a syrup", "一种糖浆"), rho: "1.4" },
} as const;

type LiquidKey = keyof typeof liquidsForMixing;

/** mixCases are two liquids mixed and whether equal volumes or equal masses of them are taken. */
const mixCases: readonly [LiquidKey, LiquidKey, "volume" | "mass"][] = [
  ["water", "alcohol", "volume"],
  ["water", "alcohol", "mass"],
  ["brine", "water", "volume"],
  ["brine", "water", "mass"],
  ["glycerine", "water", "volume"],
  ["syrup", "water", "mass"],
  ["oil", "alcohol", "volume"],
  ["glycerine", "alcohol", "mass"],
  ["syrup", "alcohol", "volume"],
  ["brine", "alcohol", "mass"],
  ["syrup", "oil", "volume"],
  ["glycerine", "oil", "mass"],
];

const equalParts: KnowledgePointDef = {
  id: "equal-volumes-or-equal-masses-middle",
  title: t("Mixing equal volumes or equal masses", "等体积混合与等质量混合"),
  explanation: t(
    `Mix two liquids of densities $\\rho_1$ and $\\rho_2$, taking the volumes to add:

- **equal volumes** $V$: mass $\\rho_1 V + \\rho_2 V$ in volume $2V$, so $\\rho = \\frac{\\rho_1 + \\rho_2}{2}$;
- **equal masses** $m$: volume $\\frac{m}{\\rho_1} + \\frac{m}{\\rho_2}$ for mass $2m$, so $\\rho = \\frac{2\\rho_1\\rho_2}{\\rho_1 + \\rho_2}$.

The equal-mass mixture is a little less dense: with equal masses, the lighter liquid takes up more of the volume.

> **Watch out.** Only equal **volumes** give the plain average. In real life, mixing water and alcohol shrinks the volume slightly; here we take the volumes to add.`,
    `把密度分别为 $\\rho_1$、$\\rho_2$ 的两种液体混合，认为体积可以相加：

- **等体积** $V$ 混合：质量 $\\rho_1 V + \\rho_2 V$，体积 $2V$，所以 $\\rho = \\frac{\\rho_1 + \\rho_2}{2}$；
- **等质量** $m$ 混合：质量 $2m$，体积 $\\frac{m}{\\rho_1} + \\frac{m}{\\rho_2}$，所以 $\\rho = \\frac{2\\rho_1\\rho_2}{\\rho_1 + \\rho_2}$。

等质量混合的密度稍小一些：质量相等时，密度小的液体占的体积多。

> **注意。** 只有**等体积**混合，密度才是简单平均。实际上水和酒精混合后总体积会略微减小；这里认为体积可以相加。`,
  ),
  generate(rng) {
    const [k1, k2, how] = rng.cycle(mixCases);
    const [A, B] = [liquidsForMixing[k1], liquidsForMixing[k2]];
    const [r1, r2] = [n(A.rho), n(B.rho)];
    const avg = r1.add(r2).div(n(2));
    const harm = n(2).mul(r1).mul(r2).div(r1.add(r2));
    const vol = how === "volume";
    const ans = vol ? avg : harm;
    return quantityProblem({
      prompt: t(
        `Equal ${vol ? "volumes" : "masses"} of ${A.name.en} ($${qty(r1, "g/cm^3")}$) and ${B.name.en} ($${qty(r2, "g/cm^3")}$) are mixed. Taking the volumes to add, what is the density of the mixture?`,
        `把${vol ? "体积" : "质量"}相等的${A.name["zh-CN"]}（$${qty(r1, "g/cm^3")}$）和${B.name["zh-CN"]}（$${qty(r2, "g/cm^3")}$）混合。认为体积可以相加，混合液的密度是多少？`,
      ),
      answer: ans,
      unit: "g/cm^3",
      sigFigs: 3,
      mistakes: [
        {
          value: vol ? harm : avg,
          why: vol
            ? t(
                "With equal volumes, the masses add as $\\rho_1 V + \\rho_2 V$, giving the plain average.",
                "体积相等时质量为 $\\rho_1 V + \\rho_2 V$，结果是简单平均。",
              )
            : t(
                "The plain average holds only for equal volumes; with equal masses, add the volumes.",
                "简单平均只适用于等体积；等质量时要把体积相加。",
              ),
        },
        {
          value: r1.add(r2),
          why: t("The mixture has twice the volume, so divide the total mass by it.", "混合后体积加倍，要用总质量除以总体积。"),
        },
      ],
      solution: withCheck(
        vol
          ? t(
              `Take $V$ of each. The mass is $${show(r1)}V + ${show(r2)}V = ${show(r1.add(r2))}V$ in a volume $2V$, so

$$\\rho = \\frac{${show(r1.add(r2))}V}{2V} = ${qty(avg, "g/cm^3", 3)}.$$`,
              `各取体积 $V$。质量为 $${show(r1)}V + ${show(r2)}V = ${show(r1.add(r2))}V$，体积为 $2V$，所以

$$\\rho = \\frac{${show(r1.add(r2))}V}{2V} = ${qty(avg, "g/cm^3", 3)}.$$`,
            )
          : t(
              `Take $m$ of each. The volume is $\\frac{m}{${show(r1)}} + \\frac{m}{${show(r2)}}$ for a mass $2m$, so

$$\\rho = \\frac{2 \\times ${show(r1)} \\times ${show(r2)}}{${show(r1)} + ${show(r2)}} ${approx(harm, 3)} ${qty(harm, "g/cm^3", 3)}.$$`,
              `各取质量 $m$。体积为 $\\frac{m}{${show(r1)}} + \\frac{m}{${show(r2)}}$，质量为 $2m$，所以

$$\\rho = \\frac{2 \\times ${show(r1)} \\times ${show(r2)}}{${show(r1)} + ${show(r2)}} ${approx(harm, 3)} ${qty(harm, "g/cm^3", 3)}.$$`,
            ),
        t(
          `The result lies between the two densities${vol ? "" : `, and below their average $${show(avg)}$, since the lighter liquid fills more of the volume`}. ✓`,
          `结果在两种密度之间${vol ? "" : `，并小于它们的平均值 $${show(avg)}$，因为密度小的液体占的体积多`}。✓`,
        ),
      ),
    });
  },
};

/** crownCases are two metals in an alloy, its total mass in g and its volume in cm³; the first metal's mass is asked. */
const crownCases: readonly [MetalKey, MetalKey, number, number][] = [
  ["gold", "silver", 298, 20],
  ["copper", "zinc", 249, 30],
  ["gold", "copper", 475, 30],
  ["lead", "tin", 259, 30],
  ["silver", "copper", 388, 40],
  ["copper", "aluminium", 143, 30],
  ["gold", "silver", 789, 50],
  ["copper", "tin", 162, 20],
  ["iron", "aluminium", 185, 30],
  ["lead", "zinc", 297, 30],
  ["copper", "zinc", 409, 50],
  ["zinc", "aluminium", 223, 50],
];

const massOfEach: KnowledgePointDef = {
  id: "mass-of-each-metal-middle",
  title: t("How much of each metal", "合金中各种金属的质量"),
  explanation: t(
    `An alloy of two known metals has total mass $m$ and volume $V$. To find how much of each it contains, write two facts, for the masses and for the volumes:

$$m_1 + m_2 = m, \\qquad \\frac{m_1}{\\rho_1} + \\frac{m_2}{\\rho_2} = V.$$

Put $m_2 = m - m_1$ into the second and solve for $m_1$:

$$m_1 = \\frac{\\rho_1\\,(m - \\rho_2 V)}{\\rho_1 - \\rho_2}.$$

This is how Archimedes could have found how much silver was hidden in the king's gold crown.

> **Watch out.** Both equations are needed: mass alone or volume alone cannot tell you the share. Keep the units consistent, g with cm³.`,
    `由两种已知金属组成的合金，总质量为 $m$，体积为 $V$。要求各含多少，就列出质量和体积两个关系：

$$m_1 + m_2 = m, \\qquad \\frac{m_1}{\\rho_1} + \\frac{m_2}{\\rho_2} = V.$$

把 $m_2 = m - m_1$ 代入第二式，解出 $m_1$：

$$m_1 = \\frac{\\rho_1\\,(m - \\rho_2 V)}{\\rho_1 - \\rho_2}.$$

阿基米德就可以这样算出国王的金冠里掺了多少银。

> **注意。** 两个方程缺一不可：只知道质量或只知道体积都求不出比例。单位要统一：g 配 cm³。`,
  ),
  generate(rng) {
    const [k1, k2, mt, Vt] = rng.cycle(crownCases);
    const [A, B] = [metals[k1], metals[k2]];
    const [m, V, r1, r2] = [n(mt), n(Vt), n(A.rho), n(B.rho)];
    const m1 = r1.mul(m.sub(r2.mul(V))).div(r1.sub(r2));
    const m2 = m.sub(m1);
    return quantityProblem({
      prompt: t(
        `An alloy of ${A.name.en} ($${qty(r1, "g/cm^3")}$) and ${B.name.en} ($${qty(r2, "g/cm^3")}$) has a mass of $${qty(m, "g")}$ and a volume of $${qty(V, "cm^3")}$. Taking the volumes to add, what mass of ${A.name.en} does it contain?`,
        `一块由${A.name["zh-CN"]}（$${qty(r1, "g/cm^3")}$）和${B.name["zh-CN"]}（$${qty(r2, "g/cm^3")}$）组成的合金，质量为 $${qty(m, "g")}$，体积为 $${qty(V, "cm^3")}$。认为体积可以相加，其中${A.name["zh-CN"]}的质量是多少？`,
      ),
      answer: m1,
      unit: "g",
      sigFigs: 3,
      mistakes: [
        { value: m2, why: t("That is the mass of the other metal.", "那是另一种金属的质量。") },
        {
          value: m.div(n(2)),
          why: t(
            "The metals need not be in equal amounts; use both the mass and the volume.",
            "两种金属不一定各占一半；要同时用质量和体积。",
          ),
        },
        { value: r1.mul(V), why: t("That would be the mass if the whole volume were this metal.", "那是整块都是这种金属时的质量。") },
      ],
      solution: withCheck(
        t(
          `$m_1 + m_2 = ${show(m)}$ and $\\frac{m_1}{${show(r1)}} + \\frac{m_2}{${show(r2)}} = ${show(V)}$. Putting $m_2 = ${show(m)} - m_1$ in the second:

$$m_1 = \\frac{${show(r1)} \\times (${show(m)} - ${show(r2)} \\times ${show(V)})}{${show(r1)} - ${show(r2)}} ${approx(m1, 3)} ${qty(m1, "g", 3)}.$$`,
          `$m_1 + m_2 = ${show(m)}$，$\\frac{m_1}{${show(r1)}} + \\frac{m_2}{${show(r2)}} = ${show(V)}$。把 $m_2 = ${show(m)} - m_1$ 代入第二式：

$$m_1 = \\frac{${show(r1)} \\times (${show(m)} - ${show(r2)} \\times ${show(V)})}{${show(r1)} - ${show(r2)}} ${approx(m1, 3)} ${qty(m1, "g", 3)}.$$`,
        ),
        t(
          `Then $m_2 ${approx(m2, 3)} ${qty(m2, "g", 3)}$, and the volumes $\\frac{${show(m1, 3)}}{${show(r1)}} + \\frac{${show(m2, 3)}}{${show(r2)}} \\approx ${show(m1.div(r1).add(m2.div(r2)), 3)}\\ \\mathrm{cm^{3}}$ add up to $V$. ✓`,
          `于是 $m_2 ${approx(m2, 3)} ${qty(m2, "g", 3)}$，体积 $\\frac{${show(m1, 3)}}{${show(r1)}} + \\frac{${show(m2, 3)}}{${show(r2)}} \\approx ${show(m1.div(r1).add(m2.div(r2)), 3)}\\ \\mathrm{cm^{3}}$ 之和等于 $V$。✓`,
        ),
      ),
    });
  },
};

/** densityOfMixtures teaches the density of alloys and mixtures and how much of each part they hold. */
export const densityOfMixtures: TopicDef = {
  id: "density-of-mixtures-middle",
  title: t("Density of Mixtures and Alloys", "混合物和合金的密度"),
  summary: t(
    "Find the density of an alloy, of equal volumes and equal masses mixed, and the mass of each metal in an alloy.",
    "求合金的密度、等体积和等质量混合物的密度，以及合金中各种金属的质量。",
  ),
  strand: "mechanics",
  prerequisites: ["density"],
  encompasses: [],
  intro: t(
    `Bronze is copper and tin; brass is copper and zinc; jewellery gold is gold and silver or copper. Each alloy has a density of its own, somewhere between those of its parts.

The rule is simple: the mixture's density is its total mass over its total volume. But averaging the densities, the tempting shortcut, is usually wrong.

In this lesson we find the density of mixtures and alloys, and, turning the question round, find how much of each metal an alloy contains, as Archimedes did for the king's crown.`,
    `青铜是铜和锡，黄铜是铜和锌，首饰金是金和银或铜。每种合金都有自己的密度，介于各组成部分的密度之间。

规律很简单：混合物的密度等于总质量除以总体积。但直接把密度取平均这个诱人的捷径，通常是错的。

这节课求混合物和合金的密度；再把问题反过来，求合金中各种金属的质量，就像阿基米德检验国王的金冠那样。`,
  ),
  knowledgePoints: [alloyDensity, equalParts, massOfEach],
};

// Density from graphs

/** mvFigure draws a graph of mass against volume with straight lines through the origin, each labelled. */
const mvFigure = (
  view: { xMax: number; xStep: number; yMax: number; yStep: number },
  lines: readonly { to: readonly [number, number]; label: string; mark?: boolean }[],
  intercept = 0,
) =>
  graph({ ...view, yMin: 0, xName: "V/cm³", yName: "m/g" }, [
    ...lines.map((l) => ({ kind: "line" as const, points: [[0, intercept], l.to] as [number, number][], accent: true })),
    ...lines
      .filter((l) => l.label)
      .map((l) => ({ kind: "label" as const, at: l.to as [number, number], text: l.label, dir: "e" as const })),
    ...lines.filter((l) => l.mark).map((l) => ({ kind: "guide" as const, at: l.to as [number, number] })),
    ...lines.filter((l) => l.mark).map((l) => ({ kind: "point" as const, at: l.to as [number, number] })),
  ]);

/** mvReadings are a volume in cm³ and a mass in g read off a straight m–V graph, with the graph's range. */
const mvReadings = [
  { V: 20, m: 54, xMax: 30, xStep: 5, yMax: 80, yStep: 10 },
  { V: 10, m: 79, xMax: 15, xStep: 5, yMax: 120, yStep: 20 },
  { V: 40, m: 32, xMax: 50, xStep: 10, yMax: 40, yStep: 10 },
  { V: 30, m: 27, xMax: 40, xStep: 10, yMax: 40, yStep: 10 },
  { V: 20, m: 178, xMax: 25, xStep: 5, yMax: 200, yStep: 50 },
  { V: 50, m: 60, xMax: 60, xStep: 10, yMax: 80, yStep: 20 },
  { V: 25, m: 25, xMax: 30, xStep: 5, yMax: 30, yStep: 5 },
  { V: 40, m: 104, xMax: 50, xStep: 10, yMax: 140, yStep: 20 },
  { V: 15, m: 42, xMax: 20, xStep: 5, yMax: 50, yStep: 10 },
  { V: 30, m: 57, xMax: 40, xStep: 10, yMax: 80, yStep: 20 },
  { V: 20, m: 22, xMax: 25, xStep: 5, yMax: 30, yStep: 5 },
  { V: 10, m: 113, xMax: 15, xStep: 5, yMax: 150, yStep: 50 },
] as const;

const densityFromGraph: KnowledgePointDef = {
  id: "density-from-an-m-v-graph-middle",
  title: t("Density from an m–V graph", "由 m–V 图像求密度"),
  explanation: t(
    `For one substance, mass is proportional to volume, so its graph of mass $m$ against volume $V$ is a **straight line through the origin**. Pick any point on it, read $m$ and $V$, and

$$\\rho = \\frac{m}{V}.$$

The density is the slope of the line: the steeper the line, the denser the substance.

> **Watch out.** Read a point where the line crosses grid lines exactly, and check the units on the axes: g and cm³ give $\\mathrm{g/cm^{3}}$.`,
    `同一种物质，质量与体积成正比，所以它的质量 $m$ 随体积 $V$ 变化的图像是一条**过原点的直线**。在直线上任取一点，读出 $m$ 和 $V$，则

$$\\rho = \\frac{m}{V}.$$

密度就是直线的斜率：直线越陡，物质的密度越大。

> **注意。** 选直线恰好经过格点的点来读数，并看清坐标轴的单位：g 和 cm³ 得到 $\\mathrm{g/cm^{3}}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(mvReadings);
    const [V, m] = [n(c.V), n(c.m)];
    const rho = m.div(V);
    return {
      ...quantityProblem({
        prompt: t(
          "The graph shows the mass of samples of a substance against their volume. What is the density of the substance?",
          "图像表示某种物质的质量随体积变化的关系。这种物质的密度是多少？",
        ),
        answer: rho,
        unit: "g/cm^3",
        mistakes: [
          {
            value: V.div(m),
            why: t(
              "Density is mass over volume, $\\frac{m}{V}$, not the other way round.",
              "密度是质量除以体积 $\\frac{m}{V}$，不能颠倒。",
            ),
          },
          { value: m.mul(V), why: t("Divide the mass by the volume; do not multiply.", "要用质量除以体积，不是相乘。") },
        ],
        solution: withCheck(
          t(
            `The line passes through the origin and the point $V = ${c.V}\\ \\mathrm{cm^{3}}$, $m = ${c.m}\\ \\mathrm{g}$. So

$$\\rho = \\frac{m}{V} = \\frac{${c.m}}{${c.V}} ${approx(rho)} ${qty(rho, "g/cm^3")}.$$`,
            `直线过原点和点 $V = ${c.V}\\ \\mathrm{cm^{3}}$，$m = ${c.m}\\ \\mathrm{g}$。所以

$$\\rho = \\frac{m}{V} = \\frac{${c.m}}{${c.V}} ${approx(rho)} ${qty(rho, "g/cm^3")}.$$`,
          ),
          t(
            `Half the volume, $${c.V / 2}\\ \\mathrm{cm^{3}}$, lies on the line at half the mass, $${c.m / 2}\\ \\mathrm{g}$, giving the same ratio. ✓`,
            `体积减半为 $${c.V / 2}\\ \\mathrm{cm^{3}}$ 时，直线上质量也减半为 $${c.m / 2}\\ \\mathrm{g}$，比值不变。✓`,
          ),
        ),
      }),
      figure: fig(
        mvFigure(c, [{ to: [c.V, c.m], label: "", mark: true }]),
        `A straight line through the origin on a graph of mass in g against volume in cubic centimetres, passing through the point V = ${c.V}, m = ${c.m}, marked with dashed guides to both axes.`,
        `质量（g）随体积（cm³）变化的图像：一条过原点的直线，经过点 V = ${c.V}、m = ${c.m}，并用虚线标出到两坐标轴的位置。`,
      ),
    };
  },
};

/** pairCases are the masses in g of two substances a and b at one volume in cm³, read off two lines of an m–V graph, and what is asked. */
const pairCases = [
  { V: 20, ma: 60, mb: 20, ask: "ratio" },
  { V: 10, ma: 40, mb: 10, ask: "volume" },
  { V: 20, ma: 50, mb: 20, ask: "ratio" },
  { V: 30, ma: 60, mb: 30, ask: "mass" },
  { V: 10, ma: 30, mb: 5, ask: "ratio" },
  { V: 20, ma: 40, mb: 10, ask: "volume" },
  { V: 40, ma: 60, mb: 20, ask: "mass" },
  { V: 20, ma: 80, mb: 30, ask: "ratio" },
  { V: 30, ma: 90, mb: 20, ask: "volume" },
  { V: 10, ma: 25, mb: 10, ask: "mass" },
  { V: 40, ma: 140, mb: 40, ask: "ratio" },
  { V: 20, ma: 70, mb: 20, ask: "mass" },
] as const;

const comparingOnGraph: KnowledgePointDef = {
  id: "comparing-densities-on-a-graph-middle",
  title: t("Comparing densities on one graph", "在同一图像中比较密度"),
  explanation: t(
    `Two substances a and b drawn on the same $m$–$V$ graph give two lines through the origin. The steeper line has the larger density. To compare them:

- at the **same volume**, the masses are in the ratio of the densities: $\\frac{\\rho_a}{\\rho_b} = \\frac{m_a}{m_b}$;
- at the **same mass**, the volumes are in the inverse ratio: $\\frac{V_a}{V_b} = \\frac{\\rho_b}{\\rho_a}$.

> **Watch out.** For equal masses the denser substance has the **smaller** volume; the ratio turns upside down.`,
    `把物质 a、b 画在同一个 $m$–$V$ 图像中，得到两条过原点的直线，较陡的那条密度大。比较它们时：

- **体积相同**时，质量之比等于密度之比：$\\frac{\\rho_a}{\\rho_b} = \\frac{m_a}{m_b}$；
- **质量相同**时，体积之比等于密度的反比：$\\frac{V_a}{V_b} = \\frac{\\rho_b}{\\rho_a}$。

> **注意。** 质量相同时，密度大的物质体积**小**，比值要倒过来。`,
  ),
  generate(rng) {
    const c = rng.cycle(pairCases);
    const [V, ma, mb] = [n(c.V), n(c.ma), n(c.mb)];
    const ratio = ma.div(mb);
    const xMax = c.V * 1.25;
    const yStep = c.ma * 1.15 > 80 ? 20 : 10;
    const yMax = Math.ceil((c.ma * 1.15) / yStep) * yStep;
    const figure = fig(
      mvFigure({ xMax, xStep: c.V / 4, yMax, yStep }, [
        { to: [c.V, c.ma], label: "a", mark: true },
        { to: [c.V, c.mb], label: "b", mark: true },
      ]),
      `A graph of mass in g against volume in cubic centimetres with two straight lines through the origin: line a reaches m = ${c.ma} and line b reaches m = ${c.mb}, both at V = ${c.V}.`,
      `质量（g）随体积（cm³）变化的图像中有两条过原点的直线：在 V = ${c.V} 处，直线 a 的 m = ${c.ma}，直线 b 的 m = ${c.mb}。`,
    );
    if (c.ask === "ratio") {
      return {
        ...quantityProblem({
          prompt: t(
            "The graph shows mass against volume for two substances, a and b. What is the ratio of their densities, $\\rho_a : \\rho_b$? Give $\\frac{\\rho_a}{\\rho_b}$.",
            "图像表示 a、b 两种物质的质量随体积变化的关系。它们的密度之比 $\\rho_a : \\rho_b$ 是多少？写出 $\\frac{\\rho_a}{\\rho_b}$ 的值。",
          ),
          answer: ratio,
          unit: "",
          mistakes: [
            {
              value: mb.div(ma),
              why: t("Line a is steeper, so a is denser; the ratio is more than 1.", "直线 a 更陡，a 的密度大，比值大于 1。"),
            },
          ],
          solution: withCheck(
            t(
              `At $V = ${c.V}\\ \\mathrm{cm^{3}}$, $m_a = ${c.ma}\\ \\mathrm{g}$ and $m_b = ${c.mb}\\ \\mathrm{g}$. At the same volume, the densities are in the ratio of the masses: $\\frac{\\rho_a}{\\rho_b} = \\frac{${c.ma}}{${c.mb}} = ${show(ratio)}$.`,
              `在 $V = ${c.V}\\ \\mathrm{cm^{3}}$ 处，$m_a = ${c.ma}\\ \\mathrm{g}$，$m_b = ${c.mb}\\ \\mathrm{g}$。体积相同时，密度之比等于质量之比：$\\frac{\\rho_a}{\\rho_b} = \\frac{${c.ma}}{${c.mb}} = ${show(ratio)}$。`,
            ),
            t(
              `$\\rho_a = \\frac{${c.ma}}{${c.V}} = ${show(ma.div(V))}$ and $\\rho_b = \\frac{${c.mb}}{${c.V}} = ${show(mb.div(V))}\\ \\mathrm{g/cm^{3}}$, whose ratio is $${show(ratio)}$. ✓`,
              `$\\rho_a = \\frac{${c.ma}}{${c.V}} = ${show(ma.div(V))}$，$\\rho_b = \\frac{${c.mb}}{${c.V}} = ${show(mb.div(V))}\\ \\mathrm{g/cm^{3}}$，比值为 $${show(ratio)}$。✓`,
            ),
          ),
        }),
        figure,
      };
    }
    if (c.ask === "volume") {
      const M = n(c.mb * 4);
      const Va = M.div(ma.div(V));
      return {
        ...quantityProblem({
          prompt: t(
            `The graph shows mass against volume for two substances, a and b. What volume of substance a has a mass of $${qty(M, "g")}$?`,
            `图像表示 a、b 两种物质的质量随体积变化的关系。质量为 $${qty(M, "g")}$ 的物质 a 体积是多少？`,
          ),
          answer: Va,
          unit: "cm^3",
          mistakes: [
            { value: M.div(mb.div(V)), why: t("That uses line b; read the density from line a.", "那用的是直线 b，要用直线 a 的密度。") },
            {
              value: M.mul(ma.div(V)),
              why: t("Volume is mass over density: $V = \\frac{m}{\\rho}$.", "体积等于质量除以密度：$V = \\frac{m}{\\rho}$。"),
            },
          ],
          solution: withCheck(
            t(
              `From line a, $\\rho_a = \\frac{${c.ma}}{${c.V}} = ${qty(ma.div(V), "g/cm^3")}$. So $V = \\frac{m}{\\rho_a} = \\frac{${show(M)}}{${show(ma.div(V))}} ${approx(Va)} ${qty(Va, "cm^3")}$.`,
              `由直线 a，$\\rho_a = \\frac{${c.ma}}{${c.V}} = ${qty(ma.div(V), "g/cm^3")}$。所以 $V = \\frac{m}{\\rho_a} = \\frac{${show(M)}}{${show(ma.div(V))}} ${approx(Va)} ${qty(Va, "cm^3")}$。`,
            ),
            t(
              `$${show(ma.div(V))} \\times ${show(Va)} ${approx(ma.div(V).mul(Va))} ${show(M)}\\ \\mathrm{g}$. ✓`,
              `$${show(ma.div(V))} \\times ${show(Va)} ${approx(ma.div(V).mul(Va))} ${show(M)}\\ \\mathrm{g}$。✓`,
            ),
          ),
        }),
        figure,
      };
    }
    const vol = n(c.V * 5);
    const mB = mb.div(V).mul(vol);
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows mass against volume for two substances, a and b. What is the mass of $${qty(vol, "cm^3")}$ of substance b?`,
          `图像表示 a、b 两种物质的质量随体积变化的关系。$${qty(vol, "cm^3")}$ 物质 b 的质量是多少？`,
        ),
        answer: mB,
        unit: "g",
        mistakes: [
          { value: ma.div(V).mul(vol), why: t("That uses line a; read the density from line b.", "那用的是直线 a，要用直线 b 的密度。") },
          { value: vol.div(mb.div(V)), why: t("Mass is density times volume: $m = \\rho V$.", "质量等于密度乘体积：$m = \\rho V$。") },
        ],
        solution: withCheck(
          t(
            `From line b, $\\rho_b = \\frac{${c.mb}}{${c.V}} = ${qty(mb.div(V), "g/cm^3")}$. So $m = \\rho_b V = ${show(mb.div(V))} \\times ${show(vol)} = ${qty(mB, "g")}$.`,
            `由直线 b，$\\rho_b = \\frac{${c.mb}}{${c.V}} = ${qty(mb.div(V), "g/cm^3")}$。所以 $m = \\rho_b V = ${show(mb.div(V))} \\times ${show(vol)} = ${qty(mB, "g")}$。`,
          ),
          t(
            `Five times the volume on the graph, $${c.V}\\ \\mathrm{cm^{3}}$, gives five times its mass, $5 \\times ${c.mb} = ${show(mB)}\\ \\mathrm{g}$. ✓`,
            `体积是图中 $${c.V}\\ \\mathrm{cm^{3}}$ 的 5 倍，质量也是 5 倍：$5 \\times ${c.mb} = ${show(mB)}\\ \\mathrm{g}$。✓`,
          ),
        ),
      }),
      figure,
    };
  },
};

/** jarCases are a container's mass and a liquid's density, read off a graph of total mass against liquid volume, with what is asked. */
const jarCases = [
  { m0: 20, rho: "1", V: 40, ask: "rho" },
  { m0: 40, rho: "0.8", V: 50, ask: "m0" },
  { m0: 30, rho: "1.2", V: 50, ask: "rho" },
  { m0: 25, rho: "0.9", V: 50, ask: "m0" },
  { m0: 50, rho: "1.1", V: 40, ask: "rho" },
  { m0: 20, rho: "0.8", V: 60, ask: "m0" },
  { m0: 40, rho: "1.3", V: 40, ask: "rho" },
  { m0: 30, rho: "1", V: 60, ask: "m0" },
  { m0: 10, rho: "0.9", V: 60, ask: "rho" },
  { m0: 60, rho: "1.2", V: 40, ask: "m0" },
  { m0: 35, rho: "0.8", V: 50, ask: "rho" },
  { m0: 15, rho: "1.1", V: 50, ask: "m0" },
] as const;

const containerGraph: KnowledgePointDef = {
  id: "container-and-liquid-graph-middle",
  title: t("A graph of a container and its liquid", "容器和液体的总质量图像"),
  explanation: t(
    `A student pours more and more of a liquid into a container and weighs the whole each time. The graph of **total mass** $m$ against the **volume of liquid** $V$ is a straight line, but it does **not** pass through the origin:

- where it meets the mass axis ($V = 0$) is the **mass of the empty container** $m_0$;
- the rise in mass for a rise in volume is the **liquid's density**: $\\rho = \\frac{m - m_0}{V}$.

> **Watch out.** Do not divide the total mass by the volume: that counts the container as liquid. Subtract $m_0$ first.`,
    `学生向容器中逐次加入液体，每次称出总质量。**总质量** $m$ 随**液体体积** $V$ 变化的图像是一条直线，但它**不过原点**：

- 它与质量轴的交点（$V = 0$）是**空容器的质量** $m_0$；
- 质量的增加量与体积的增加量之比是**液体的密度**：$\\rho = \\frac{m - m_0}{V}$。

> **注意。** 不能用总质量直接除以体积，那样把容器也当成液体了。要先减去 $m_0$。`,
  ),
  generate(rng) {
    const c = rng.cycle(jarCases);
    const [m0, rho, V] = [n(c.m0), n(c.rho), n(c.V)];
    const m = m0.add(rho.mul(V));
    const mNum = m.toNumber();
    const yMax = Math.ceil((mNum * 1.2) / 20) * 20;
    const figure = fig(
      graph({ xMax: c.V * 1.25, xStep: c.V / 4, yMin: 0, yMax, yStep: 20, xName: "V/cm³", yName: "m/g" }, [
        {
          kind: "line",
          points: [
            [0, c.m0],
            [c.V, mNum],
          ],
          accent: true,
        },
        { kind: "point", at: [0, c.m0] },
        { kind: "point", at: [c.V, mNum] },
        { kind: "guide", at: [c.V, mNum] },
      ]),
      `A graph of total mass in g against volume of liquid in cubic centimetres: a straight line from m = ${c.m0} on the mass axis to the point V = ${c.V}, m = ${show(m)}.`,
      `总质量（g）随液体体积（cm³）变化的图像：一条直线从质量轴上 m = ${c.m0} 处出发，经过点 V = ${c.V}、m = ${show(m)}。`,
    );
    if (c.ask === "rho") {
      return {
        ...quantityProblem({
          prompt: t(
            "A liquid is poured into a beaker, and the beaker and liquid are weighed together each time. The graph shows the total mass against the volume of liquid. What is the density of the liquid?",
            "向烧杯中倒入液体，每次称出烧杯和液体的总质量。图像表示总质量随液体体积变化的关系。液体的密度是多少？",
          ),
          answer: rho,
          unit: "g/cm^3",
          mistakes: [
            {
              value: m.div(V),
              why: t("That includes the beaker's mass; subtract the intercept first.", "那包括了烧杯的质量，要先减去截距。"),
            },
            {
              value: m0.div(V),
              why: t(
                "The intercept is the empty beaker; the liquid's mass is the rise above it.",
                "截距是空烧杯的质量，液体的质量是在它之上增加的部分。",
              ),
            },
          ],
          solution: withCheck(
            t(
              `At $V = 0$ the line meets the mass axis at $m_0 = ${c.m0}\\ \\mathrm{g}$, the empty beaker. At $V = ${c.V}\\ \\mathrm{cm^{3}}$, $m = ${show(m)}\\ \\mathrm{g}$, so the liquid has mass $${show(m)} - ${c.m0} = ${show(m.sub(m0))}\\ \\mathrm{g}$ and

$$\\rho = \\frac{${show(m.sub(m0))}}{${c.V}} = ${qty(rho, "g/cm^3")}.$$`,
              `$V = 0$ 时直线与质量轴交于 $m_0 = ${c.m0}\\ \\mathrm{g}$，这是空烧杯的质量。$V = ${c.V}\\ \\mathrm{cm^{3}}$ 时 $m = ${show(m)}\\ \\mathrm{g}$，所以液体质量为 $${show(m)} - ${c.m0} = ${show(m.sub(m0))}\\ \\mathrm{g}$，

$$\\rho = \\frac{${show(m.sub(m0))}}{${c.V}} = ${qty(rho, "g/cm^3")}.$$`,
            ),
            t(
              `$${c.m0} + ${show(rho)} \\times ${c.V} = ${show(m)}\\ \\mathrm{g}$, the point on the graph. ✓`,
              `$${c.m0} + ${show(rho)} \\times ${c.V} = ${show(m)}\\ \\mathrm{g}$，正是图像上的点。✓`,
            ),
          ),
        }),
        figure,
      };
    }
    return {
      ...quantityProblem({
        prompt: t(
          "A liquid is poured into a jar, and the jar and liquid are weighed together each time. The graph shows the total mass against the volume of liquid. What is the mass of the empty jar?",
          "向瓶中倒入液体，每次称出瓶和液体的总质量。图像表示总质量随液体体积变化的关系。空瓶的质量是多少？",
        ),
        answer: m0,
        unit: "g",
        mistakes: [
          {
            value: m,
            why: t("That is the total at the marked point; the empty jar is where $V = 0$.", "那是标出的点的总质量，空瓶对应 $V = 0$。"),
          },
          { value: m.sub(m0), why: t("That is the mass of the liquid at the marked point.", "那是标出的点处液体的质量。") },
        ],
        solution: withCheck(
          t(
            `With no liquid, $V = 0$, the scale shows only the jar. The line meets the mass axis at $${qty(m0, "g")}$, so the empty jar has mass **$${qty(m0, "g")}$**.`,
            `没有液体时 $V = 0$，称的只是瓶子。直线与质量轴交于 $${qty(m0, "g")}$，所以空瓶的质量为 **$${qty(m0, "g")}$**。`,
          ),
          t(
            `The liquid then has density $\\frac{${show(m)} - ${c.m0}}{${c.V}} = ${qty(rho, "g/cm^3")}$, a sensible value for a liquid. ✓`,
            `液体的密度则为 $\\frac{${show(m)} - ${c.m0}}{${c.V}} = ${qty(rho, "g/cm^3")}$，对液体来说是合理的。✓`,
          ),
        ),
      }),
      figure,
    };
  },
};

/** densityFromGraphs teaches reading density from graphs of mass against volume. */
export const densityFromGraphs: TopicDef = {
  id: "density-from-graphs-middle",
  title: t("Density from Graphs", "密度的图像"),
  summary: t(
    "Read a density from an m–V graph, compare two substances on one graph, and find a container's mass and a liquid's density from a graph of total mass.",
    "由 m–V 图像求密度，在同一图像中比较两种物质，从总质量图像求容器的质量和液体的密度。",
  ),
  strand: "mechanics",
  prerequisites: ["density"],
  encompasses: [],
  intro: t(
    `Measure the mass and volume of several pieces of one material and plot them: the points fall on a straight line through the origin. That line is a picture of the density.

A graph lets us compare materials at a glance (the steeper line is the denser one) and read off any mass or volume we need.

But not every straight line passes through the origin: weigh a liquid in its container, and the line starts at the container's mass.`,
    `测出同一种材料几块样品的质量和体积并描点，这些点落在一条过原点的直线上。这条直线就是密度的图像。

借助图像，可以一眼比较不同材料（直线越陡，密度越大），还能读出需要的质量或体积。

但并不是每条直线都过原点：连同容器一起称液体，直线就从容器的质量开始。`,
  ),
  knowledgePoints: [densityFromGraph, comparingOnGraph, containerGraph],
};

// Density and temperature

const waterAnomaly: readonly Situation[] = [
  {
    q: t("At what temperature is water densest?", "水在什么温度时密度最大？"),
    a: t("$4\\ ^{\\circ}\\mathrm{C}$", "$4\\ ^{\\circ}\\mathrm{C}$"),
    wrong: [
      {
        text: t("$0\\ ^{\\circ}\\mathrm{C}$", "$0\\ ^{\\circ}\\mathrm{C}$"),
        why: t(
          "Between $0$ and $4\\ ^{\\circ}\\mathrm{C}$ water shrinks as it warms, so it is denser at $4$.",
          "水在 $0$ 到 $4\\ ^{\\circ}\\mathrm{C}$ 之间受热收缩，所以 $4\\ ^{\\circ}\\mathrm{C}$ 时更密。",
        ),
      },
      {
        text: t("$100\\ ^{\\circ}\\mathrm{C}$", "$100\\ ^{\\circ}\\mathrm{C}$"),
        why: t("Hot water has expanded and is less dense.", "热水膨胀了，密度更小。"),
      },
      {
        text: t("$20\\ ^{\\circ}\\mathrm{C}$", "$20\\ ^{\\circ}\\mathrm{C}$"),
        why: t("Above $4\\ ^{\\circ}\\mathrm{C}$ water expands as it warms.", "高于 $4\\ ^{\\circ}\\mathrm{C}$ 时水受热膨胀。"),
      },
    ],
    reason: t(
      "Water is densest at **$4\\ ^{\\circ}\\mathrm{C}$**, where its volume is least.",
      "水在 **$4\\ ^{\\circ}\\mathrm{C}$** 时体积最小，密度最大。",
    ),
  },
  {
    q: t(
      "Water at $0\\ ^{\\circ}\\mathrm{C}$ is warmed to $4\\ ^{\\circ}\\mathrm{C}$. What happens to its volume?",
      "把 $0\\ ^{\\circ}\\mathrm{C}$ 的水加热到 $4\\ ^{\\circ}\\mathrm{C}$，它的体积怎样变化？",
    ),
    a: t("It shrinks", "变小"),
    wrong: [
      {
        text: t("It grows", "变大"),
        why: t(
          "Water is unusual: from $0$ to $4\\ ^{\\circ}\\mathrm{C}$ it contracts as it warms.",
          "水很特殊：从 $0$ 到 $4\\ ^{\\circ}\\mathrm{C}$ 受热反而收缩。",
        ),
      },
      {
        text: t("It stays the same", "不变"),
        why: t(
          "Its density rises to its greatest at $4\\ ^{\\circ}\\mathrm{C}$, so its volume falls.",
          "它的密度升到 $4\\ ^{\\circ}\\mathrm{C}$ 时的最大值，所以体积变小。",
        ),
      },
      { text: t("It turns to ice", "变成冰"), why: t("Warming water does not freeze it.", "加热不会使水结冰。") },
    ],
    reason: t(
      "Between $0$ and $4\\ ^{\\circ}\\mathrm{C}$ water **shrinks** as it warms: its anomalous expansion.",
      "在 $0$ 到 $4\\ ^{\\circ}\\mathrm{C}$ 之间水受热**收缩**，这就是水的反常膨胀。",
    ),
  },
  {
    q: t(
      "In winter a lake freezes over. What is the temperature of the water at the bottom of the deep part?",
      "冬天湖面结了冰。湖较深处底部的水温约是多少？",
    ),
    a: t("About $4\\ ^{\\circ}\\mathrm{C}$", "约 $4\\ ^{\\circ}\\mathrm{C}$"),
    wrong: [
      {
        text: t("$0\\ ^{\\circ}\\mathrm{C}$, the same as the ice", "$0\\ ^{\\circ}\\mathrm{C}$，与冰相同"),
        why: t("Only the water touching the ice is at $0\\ ^{\\circ}\\mathrm{C}$.", "只有与冰接触的水才是 $0\\ ^{\\circ}\\mathrm{C}$。"),
      },
      {
        text: t("Below $0\\ ^{\\circ}\\mathrm{C}$", "低于 $0\\ ^{\\circ}\\mathrm{C}$"),
        why: t("Liquid water under the ice is not below its freezing point.", "冰下的液态水不会低于凝固点。"),
      },
      {
        text: t("The same as the air above the ice", "与冰面上方的空气相同"),
        why: t("The ice and water above shield the bottom from the cold air.", "冰层和上层水把底部与冷空气隔开。"),
      },
    ],
    reason: t(
      "The densest water, at $4\\ ^{\\circ}\\mathrm{C}$, sinks to the bottom and stays there: **about $4\\ ^{\\circ}\\mathrm{C}$**.",
      "密度最大的 $4\\ ^{\\circ}\\mathrm{C}$ 的水沉到底部并留在那里：**约 $4\\ ^{\\circ}\\mathrm{C}$**。",
    ),
  },
  {
    q: t("Why does a lake freeze from the top down, not from the bottom up?", "为什么湖水从上往下结冰，而不是从下往上？"),
    a: t(
      "Water colder than $4\\ ^{\\circ}\\mathrm{C}$ is less dense and stays at the top, and ice floats",
      "低于 $4\\ ^{\\circ}\\mathrm{C}$ 的水密度较小，停留在上层，而冰浮在水面",
    ),
    wrong: [
      {
        text: t("The bottom is heated by the Sun", "湖底被太阳晒热"),
        why: t("In winter little sunlight reaches the bottom; density decides it.", "冬天湖底几乎晒不到太阳，起决定作用的是密度。"),
      },
      {
        text: t("Cold water always sinks", "冷水总是下沉"),
        why: t(
          "Below $4\\ ^{\\circ}\\mathrm{C}$, colder water is lighter and rises.",
          "低于 $4\\ ^{\\circ}\\mathrm{C}$ 时，越冷的水越轻，会上浮。",
        ),
      },
      {
        text: t("Ice is denser than water", "冰的密度比水大"),
        why: t("Ice is less dense, which is why it floats.", "冰的密度比水小，所以它浮在水面。"),
      },
    ],
    reason: t(
      "Once the lake cools below $4\\ ^{\\circ}\\mathrm{C}$, the coldest, least dense water stays on top and freezes there, and the ice floats: **from the top down**.",
      "湖水降到 $4\\ ^{\\circ}\\mathrm{C}$ 以下后，最冷、密度最小的水留在上层并在那里结冰，冰又浮在水面：**从上往下结冰**。",
    ),
  },
  {
    q: t("How do fish survive a winter when the lake is frozen over?", "湖面封冻的冬天，鱼为什么能活下来？"),
    a: t(
      "The ice on top shields the water below, which stays liquid at up to $4\\ ^{\\circ}\\mathrm{C}$",
      "上层的冰把下面的水与冷空气隔开，下面的水保持液态，温度可达 $4\\ ^{\\circ}\\mathrm{C}$",
    ),
    wrong: [
      {
        text: t("The fish keep the water warm", "鱼使水保持温暖"),
        why: t("Fish give out very little heat; the floating ice is what protects them.", "鱼放出的热极少，保护它们的是浮在上面的冰。"),
      },
      {
        text: t("The whole lake freezes but the fish are frozen too and thaw later", "整个湖都冻住了，鱼也冻住了，以后再解冻"),
        why: t("Deep lakes do not freeze to the bottom, thanks to water's anomaly.", "由于水的反常膨胀，深湖不会冻到底。"),
      },
      {
        text: t("Ice is a good conductor of heat", "冰是热的良导体"),
        why: t("Ice and snow are poor conductors and insulate the water.", "冰雪是热的不良导体，起保温作用。"),
      },
    ],
    reason: t(
      "Because ice floats and the densest water is at $4\\ ^{\\circ}\\mathrm{C}$, **liquid water stays under the ice**.",
      "由于冰浮在水面、密度最大的水是 $4\\ ^{\\circ}\\mathrm{C}$，**冰下的水保持液态**。",
    ),
  },
  {
    q: t(
      "A glass bottle filled to the top with water and sealed is left outside on a freezing night. What happens?",
      "装满水并密封的玻璃瓶，在严寒的夜晚放在室外。会发生什么？",
    ),
    a: t("It may crack, because water expands as it freezes", "可能会破裂，因为水结冰时体积变大"),
    wrong: [
      {
        text: t("Nothing: ice takes less room than water", "没什么：冰比水占的空间小"),
        why: t("Ice is less dense, so the same mass takes more room.", "冰的密度较小，同样质量占的空间更大。"),
      },
      {
        text: t("The water shrinks and leaves a gap", "水收缩，留出空隙"),
        why: t("Freezing water expands by about a tenth.", "水结冰时体积约增大十分之一。"),
      },
      {
        text: t("The bottle shrinks round the ice", "瓶子收缩，紧紧包住冰"),
        why: t("The ice pushes outwards on the glass.", "冰向外挤压玻璃。"),
      },
    ],
    reason: t(
      "Mass stays the same and density falls from $1.0$ to $0.9\\ \\mathrm{g/cm^{3}}$, so the volume grows and **the bottle may crack**.",
      "质量不变，密度从 $1.0$ 降为 $0.9\\ \\mathrm{g/cm^{3}}$，体积变大，**瓶子可能破裂**。",
    ),
  },
  {
    q: t(
      "Why would water make a poor liquid for a thermometer near $0\\ ^{\\circ}\\mathrm{C}$?",
      "为什么在 $0\\ ^{\\circ}\\mathrm{C}$ 附近，水不适合用作温度计的测温液体？",
    ),
    a: t(
      "Between $0$ and $4\\ ^{\\circ}\\mathrm{C}$ it shrinks as it warms, so one level can mean two temperatures",
      "在 $0$ 到 $4\\ ^{\\circ}\\mathrm{C}$ 之间它受热收缩，同一液面可能对应两个温度",
    ),
    wrong: [
      {
        text: t("Water is too dense", "水的密度太大"),
        why: t("The problem is that its volume does not change steadily with temperature.", "问题在于它的体积不随温度单调变化。"),
      },
      {
        text: t("Water does not expand at all", "水根本不膨胀"),
        why: t(
          "It expands above $4\\ ^{\\circ}\\mathrm{C}$; the trouble is below that.",
          "高于 $4\\ ^{\\circ}\\mathrm{C}$ 时它会膨胀，问题出在低于这个温度时。",
        ),
      },
      {
        text: t("Water boils too easily", "水太容易沸腾"),
        why: t(
          "Near $0\\ ^{\\circ}\\mathrm{C}$ the trouble is its odd expansion, not boiling.",
          "在 $0\\ ^{\\circ}\\mathrm{C}$ 附近问题在于反常膨胀，不是沸腾。",
        ),
      },
    ],
    reason: t(
      "A thermometer needs the volume to rise steadily with temperature; water's **shrinks from $0$ to $4\\ ^{\\circ}\\mathrm{C}$**, so the same level appears twice.",
      "温度计要求体积随温度单调增大；水**在 $0$ 到 $4\\ ^{\\circ}\\mathrm{C}$ 之间收缩**，同一液面会出现两次。",
    ),
  },
  {
    q: t(
      "Water at $4\\ ^{\\circ}\\mathrm{C}$ is cooled to $0\\ ^{\\circ}\\mathrm{C}$ without freezing. What happens to its density?",
      "把 $4\\ ^{\\circ}\\mathrm{C}$ 的水冷却到 $0\\ ^{\\circ}\\mathrm{C}$（未结冰），它的密度怎样变化？",
    ),
    a: t("It decreases", "变小"),
    wrong: [
      {
        text: t("It increases", "变大"),
        why: t(
          "Water is densest at $4\\ ^{\\circ}\\mathrm{C}$; cooling below it lowers the density.",
          "水在 $4\\ ^{\\circ}\\mathrm{C}$ 时密度最大，冷却到更低温度密度变小。",
        ),
      },
      {
        text: t("It stays the same", "不变"),
        why: t("Its volume grows as it cools below $4\\ ^{\\circ}\\mathrm{C}$.", "降到 $4\\ ^{\\circ}\\mathrm{C}$ 以下时它的体积变大。"),
      },
      {
        text: t("It first rises, then falls", "先变大后变小"),
        why: t(
          "It is already at its densest at $4\\ ^{\\circ}\\mathrm{C}$; from there it only falls.",
          "它在 $4\\ ^{\\circ}\\mathrm{C}$ 时已经最密，此后只会变小。",
        ),
      },
    ],
    reason: t(
      "Below $4\\ ^{\\circ}\\mathrm{C}$ water expands as it cools, so its density **decreases**.",
      "低于 $4\\ ^{\\circ}\\mathrm{C}$ 时水遇冷膨胀，密度**变小**。",
    ),
  },
  {
    q: t(
      "Water is warmed from $0\\ ^{\\circ}\\mathrm{C}$ to $10\\ ^{\\circ}\\mathrm{C}$. How does its density change?",
      "把水从 $0\\ ^{\\circ}\\mathrm{C}$ 加热到 $10\\ ^{\\circ}\\mathrm{C}$，它的密度怎样变化？",
    ),
    a: t("It first rises, then falls", "先变大后变小"),
    wrong: [
      {
        text: t("It rises all the way", "一直变大"),
        why: t(
          "Above $4\\ ^{\\circ}\\mathrm{C}$ water expands, so its density falls.",
          "高于 $4\\ ^{\\circ}\\mathrm{C}$ 时水膨胀，密度变小。",
        ),
      },
      {
        text: t("It falls all the way", "一直变小"),
        why: t(
          "From $0$ to $4\\ ^{\\circ}\\mathrm{C}$ water shrinks, so its density rises.",
          "从 $0$ 到 $4\\ ^{\\circ}\\mathrm{C}$ 水收缩，密度变大。",
        ),
      },
      {
        text: t("It stays the same", "不变"),
        why: t("Water's volume, and so its density, changes with temperature.", "水的体积随温度变化，密度也随之变化。"),
      },
    ],
    reason: t(
      "It peaks at $4\\ ^{\\circ}\\mathrm{C}$: **first rises, then falls**.",
      "它在 $4\\ ^{\\circ}\\mathrm{C}$ 时最大：**先变大后变小**。",
    ),
  },
  {
    q: t(
      "In a pond in late autumn, the surface water cools to $6\\ ^{\\circ}\\mathrm{C}$ while the water below is at $8\\ ^{\\circ}\\mathrm{C}$. What does the surface water do?",
      "深秋池塘表面的水冷却到 $6\\ ^{\\circ}\\mathrm{C}$，下面的水是 $8\\ ^{\\circ}\\mathrm{C}$。表面的水会怎样？",
    ),
    a: t("It sinks, because it is denser than the water below", "下沉，因为它比下面的水密度大"),
    wrong: [
      {
        text: t("It stays on top", "留在上层"),
        why: t(
          "Above $4\\ ^{\\circ}\\mathrm{C}$, colder water is denser and sinks.",
          "高于 $4\\ ^{\\circ}\\mathrm{C}$ 时，越冷的水越密，会下沉。",
        ),
      },
      {
        text: t("It freezes at once", "立刻结冰"),
        why: t("At $6\\ ^{\\circ}\\mathrm{C}$ it is far from freezing.", "$6\\ ^{\\circ}\\mathrm{C}$ 离结冰还远。"),
      },
      {
        text: t("It evaporates", "蒸发掉"),
        why: t("The question is whether it rises or sinks; it sinks.", "问题是它上浮还是下沉：它下沉。"),
      },
    ],
    reason: t(
      "Above $4\\ ^{\\circ}\\mathrm{C}$ water behaves normally: the colder water is denser and **sinks**, mixing the pond until it reaches $4\\ ^{\\circ}\\mathrm{C}$.",
      "高于 $4\\ ^{\\circ}\\mathrm{C}$ 时水的表现正常：较冷的水密度大而**下沉**，池水不断对流，直到全部达到 $4\\ ^{\\circ}\\mathrm{C}$。",
    ),
  },
  {
    q: t(
      "In a pond in winter, the surface water cools to $2\\ ^{\\circ}\\mathrm{C}$ while the water below is at $4\\ ^{\\circ}\\mathrm{C}$. What does the surface water do?",
      "冬天池塘表面的水冷却到 $2\\ ^{\\circ}\\mathrm{C}$，下面的水是 $4\\ ^{\\circ}\\mathrm{C}$。表面的水会怎样？",
    ),
    a: t("It stays on top, because it is less dense than the water below", "留在上层，因为它比下面的水密度小"),
    wrong: [
      {
        text: t("It sinks to the bottom", "沉到底部"),
        why: t("Below $4\\ ^{\\circ}\\mathrm{C}$, colder water is less dense.", "低于 $4\\ ^{\\circ}\\mathrm{C}$ 时，越冷的水密度越小。"),
      },
      {
        text: t("It mixes evenly with the water below", "与下面的水均匀混合"),
        why: t("Being lighter, it stays on top; the mixing stops.", "它较轻，留在上层，对流停止。"),
      },
      { text: t("It boils", "沸腾"), why: t("It is cold; the question is whether it sinks or floats.", "它是冷水，问题是下沉还是上浮。") },
    ],
    reason: t(
      "Below $4\\ ^{\\circ}\\mathrm{C}$ colder water is less dense, so it **stays on top**, where it will freeze.",
      "低于 $4\\ ^{\\circ}\\mathrm{C}$ 时越冷的水密度越小，所以它**留在上层**，将在那里结冰。",
    ),
  },
  {
    q: t("Why are water pipes outdoors wrapped in insulation in cold places?", "寒冷地区为什么要给室外的水管包上保温材料？"),
    a: t("To stop the water freezing, expanding and bursting the pipe", "防止水结冰膨胀把水管胀裂"),
    wrong: [
      {
        text: t("To stop the water shrinking as it cools", "防止水遇冷收缩"),
        why: t("The danger is expansion on freezing.", "危险在于结冰时膨胀。"),
      },
      {
        text: t("To keep the pipes clean", "保持水管清洁"),
        why: t("The insulation keeps the water from freezing.", "保温材料是为了防止水结冰。"),
      },
      {
        text: t("To make the water denser", "使水的密度变大"),
        why: t("The aim is to keep it liquid, not to change its density.", "目的是使水保持液态，不是改变密度。"),
      },
    ],
    reason: t(
      "Water expands by about a tenth on freezing, which can **burst the pipe**; insulation keeps it from freezing.",
      "水结冰时体积约增大十分之一，会**胀裂水管**；保温材料防止它结冰。",
    ),
  },
];

const waterDensity: KnowledgePointDef = {
  id: "water-density-and-temperature-middle",
  title: t("Water's density and temperature", "水的密度与温度"),
  explanation: t(
    `Most substances expand when heated and contract when cooled, so their density falls as they warm. Water is an exception between $0$ and $4\\ ^{\\circ}\\mathrm{C}$:

- from $0$ to $4\\ ^{\\circ}\\mathrm{C}$, water **contracts** as it warms;
- above $4\\ ^{\\circ}\\mathrm{C}$, it expands as usual;
- so water is **densest at $4\\ ^{\\circ}\\mathrm{C}$**, about $1.000\\ \\mathrm{g/cm^{3}}$;
- when it freezes, it expands by about a tenth: ice is $0.9\\ \\mathrm{g/cm^{3}}$ and floats.

In winter a lake cools until it is $4\\ ^{\\circ}\\mathrm{C}$ throughout; colder water then stays on top and freezes there, leaving liquid water below for fish.

> **Watch out.** Below $4\\ ^{\\circ}\\mathrm{C}$, colder water is **lighter**, not heavier, the reverse of the usual rule.`,
    `大多数物质受热膨胀、遇冷收缩，所以温度升高时密度变小。水在 $0$ 到 $4\\ ^{\\circ}\\mathrm{C}$ 之间是个例外：

- 从 $0$ 到 $4\\ ^{\\circ}\\mathrm{C}$，水受热**收缩**；
- 高于 $4\\ ^{\\circ}\\mathrm{C}$，水照常受热膨胀；
- 所以水在 **$4\\ ^{\\circ}\\mathrm{C}$ 时密度最大**，约为 $1.000\\ \\mathrm{g/cm^{3}}$；
- 水结冰时体积约增大十分之一：冰的密度为 $0.9\\ \\mathrm{g/cm^{3}}$，浮在水面。

冬天湖水冷却，直到上下都是 $4\\ ^{\\circ}\\mathrm{C}$；之后更冷的水留在上层并在那里结冰，下面的水保持液态，鱼得以过冬。

> **注意。** 低于 $4\\ ^{\\circ}\\mathrm{C}$ 时，越冷的水越**轻**，与通常的规律相反。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      waterAnomaly,
      t(
        "Remember the peak: water is densest at $4\\ ^{\\circ}\\mathrm{C}$, and ice is less dense than water.",
        "记住峰值：水在 $4\\ ^{\\circ}\\mathrm{C}$ 时密度最大，冰的密度比水小。",
      ),
    ),
};

const densityChangeCats = {
  up: {
    name: t("It increases", "变大"),
    not: t("Density rises when the same mass is squeezed into less volume.", "同样的质量占的体积变小时，密度才变大。"),
  },
  down: {
    name: t("It decreases", "变小"),
    not: t(
      "Density falls when the same mass spreads into more volume, or mass is lost from a fixed volume.",
      "同样的质量占的体积变大，或固定体积中的质量减少时，密度才变小。",
    ),
  },
  same: {
    name: t("It stays the same", "不变"),
    not: t("Density stays the same only if neither the mass nor the volume changes.", "只有质量和体积都不变时，密度才不变。"),
  },
} as const;

const densityChangeCases: readonly Case<keyof typeof densityChangeCats>[] = [
  {
    q: t("The air inside a hot-air balloon is heated. What happens to its density?", "热气球内的空气被加热。它的密度怎样变化？"),
    k: "down",
    reason: t(
      "Heated air expands and some is pushed out of the opening: **it decreases**, which is why the balloon rises.",
      "受热的空气膨胀，一部分从开口被挤出：**变小**，所以气球上升。",
    ),
  },
  {
    q: t(
      "An iron rod is cooled from $50\\ ^{\\circ}\\mathrm{C}$ to $10\\ ^{\\circ}\\mathrm{C}$. What happens to its density?",
      "把铁棒从 $50\\ ^{\\circ}\\mathrm{C}$ 冷却到 $10\\ ^{\\circ}\\mathrm{C}$。它的密度怎样变化？",
    ),
    k: "up",
    reason: t("It contracts with the same mass: **it increases** slightly.", "质量不变，体积收缩：**变大**（略微）。"),
  },
  {
    q: t(
      "Water is warmed from $1\\ ^{\\circ}\\mathrm{C}$ to $3\\ ^{\\circ}\\mathrm{C}$. What happens to its density?",
      "把水从 $1\\ ^{\\circ}\\mathrm{C}$ 加热到 $3\\ ^{\\circ}\\mathrm{C}$。它的密度怎样变化？",
    ),
    k: "up",
    reason: t(
      "Below $4\\ ^{\\circ}\\mathrm{C}$ water shrinks as it warms: **it increases**.",
      "低于 $4\\ ^{\\circ}\\mathrm{C}$ 时水受热收缩：**变大**。",
    ),
  },
  {
    q: t(
      "Water is warmed from $20\\ ^{\\circ}\\mathrm{C}$ to $60\\ ^{\\circ}\\mathrm{C}$. What happens to its density?",
      "把水从 $20\\ ^{\\circ}\\mathrm{C}$ 加热到 $60\\ ^{\\circ}\\mathrm{C}$。它的密度怎样变化？",
    ),
    k: "down",
    reason: t(
      "Above $4\\ ^{\\circ}\\mathrm{C}$ water expands as it warms: **it decreases**.",
      "高于 $4\\ ^{\\circ}\\mathrm{C}$ 时水受热膨胀：**变小**。",
    ),
  },
  {
    q: t(
      "A steel cylinder of gas, closed tight, is warmed in the sun. What happens to the density of the gas?",
      "密封的钢瓶中的气体在阳光下被晒热。气体的密度怎样变化？",
    ),
    k: "same",
    reason: t(
      "The gas still fills the same rigid cylinder with the same mass: **it stays the same**; only its pressure rises.",
      "气体质量不变，仍充满同样大小的钢瓶：**不变**，只是压强变大。",
    ),
  },
  {
    q: t("Ice melts into water. What happens to the density?", "冰熔化成水。密度怎样变化？"),
    k: "up",
    reason: t(
      "From $0.9$ to $1.0\\ \\mathrm{g/cm^{3}}$, with the same mass in less volume: **it increases**.",
      "从 $0.9$ 变为 $1.0\\ \\mathrm{g/cm^{3}}$，质量不变、体积变小：**变大**。",
    ),
  },
  {
    q: t("Water freezes into ice. What happens to the density?", "水结成冰。密度怎样变化？"),
    k: "down",
    reason: t(
      "From $1.0$ to $0.9\\ \\mathrm{g/cm^{3}}$, as the same mass takes more room: **it decreases**.",
      "从 $1.0$ 变为 $0.9\\ \\mathrm{g/cm^{3}}$，同样的质量占更大的体积：**变小**。",
    ),
  },
  {
    q: t(
      "The air in a sealed syringe is pushed into half the volume. What happens to its density?",
      "把密封注射器中的空气压缩到原来体积的一半。它的密度怎样变化？",
    ),
    k: "up",
    reason: t(
      "The same mass in half the volume: **it increases**, to twice as much.",
      "同样的质量占一半的体积：**变大**，变为原来的两倍。",
    ),
  },
  {
    q: t(
      "Some of the oxygen in a hospital cylinder is used. What happens to the density of the oxygen left?",
      "医院氧气瓶里的氧气用掉了一些。瓶内剩余氧气的密度怎样变化？",
    ),
    k: "down",
    reason: t("Less mass still fills the whole cylinder: **it decreases**.", "质量减少，但仍充满整个氧气瓶：**变小**。"),
  },
  {
    q: t(
      "A balloon tied shut is carried from a cold room into a warm one. What happens to the density of the air inside?",
      "扎紧口的气球从冷房间拿到暖房间。球内空气的密度怎样变化？",
    ),
    k: "down",
    reason: t("The warm air expands the balloon with the same mass: **it decreases**.", "空气受热使气球膨胀，质量不变：**变小**。"),
  },
  {
    q: t("Solid candle wax is melted in a pan. What happens to its density?", "把固态的蜡放在锅里熔化。它的密度怎样变化？"),
    k: "down",
    reason: t(
      "Like most substances (unlike water), wax expands on melting: **it decreases**.",
      "与大多数物质一样（不同于水），蜡熔化时体积变大：**变小**。",
    ),
  },
  {
    q: t(
      "Half of a block of copper is cut off. What happens to the density of the piece left?",
      "把一块铜切去一半。剩下那块的密度怎样变化？",
    ),
    k: "same",
    reason: t("Mass and volume both halve, and the material is the same: **it stays the same**.", "质量和体积都减半，材料不变：**不变**。"),
  },
];

const densityChanges: KnowledgePointDef = {
  id: "how-density-changes-middle",
  title: t("When density changes", "密度什么时候改变"),
  explanation: t(
    `Density is a property of a material, but it is not fixed for ever: it changes whenever the **same mass** comes to take a **different volume**, or the mass in a fixed volume changes.

- **Temperature**: most substances expand when heated, so their density falls; gases change most. (Water between $0$ and $4\\ ^{\\circ}\\mathrm{C}$ is the exception.)
- **State**: most substances expand on melting; water expands on freezing.
- **Compressing** a gas raises its density; letting some gas out of a rigid cylinder lowers it.

Cutting a piece off a solid does not change its density: mass and volume shrink together.

> **Watch out.** A gas always fills its container. If a gas is used from a closed cylinder, its volume stays the same while its mass falls, so its density falls.`,
    `密度是物质的一种特性，但并非永远不变：只要**同样的质量**占了**不同的体积**，或者固定体积中的质量改变，密度就会改变。

- **温度**：大多数物质受热膨胀，密度变小；气体变化最明显。（水在 $0$ 到 $4\\ ^{\\circ}\\mathrm{C}$ 之间例外。）
- **状态**：大多数物质熔化时体积变大；水结冰时体积变大。
- **压缩**气体，密度变大；从钢瓶中放出一些气体，剩余气体的密度变小。

把固体切去一块，密度不变：质量和体积一起变小。

> **注意。** 气体总是充满整个容器。从密闭钢瓶中用掉一些气体，体积不变而质量减小，所以密度变小。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      densityChangeCats,
      densityChangeCases,
      t("Ask what happens to the mass and to the volume; density is their ratio.", "看质量和体积各怎样变化；密度是它们的比值。"),
    ),
};

/** cylinderCases are a cylinder's volume in L, the gas's density in kg/m³, and the gas used: a mass in g or a fraction. */
const cylinderCases = [
  { V: 10, rho: 8, used: "20g" },
  { V: 20, rho: 5, used: "1/4" },
  { V: 10, rho: 6, used: "30g" },
  { V: 40, rho: "2.5", used: "1/5" },
  { V: 5, rho: 8, used: "10g" },
  { V: 25, rho: 4, used: "1/2" },
  { V: 20, rho: 6, used: "60g" },
  { V: 10, rho: 9, used: "1/3" },
  { V: 50, rho: 3, used: "50g" },
  { V: 8, rho: 10, used: "1/4" },
  { V: 16, rho: 5, used: "40g" },
  { V: 30, rho: 4, used: "2/5" },
] as const;

const gasCylinder: KnowledgePointDef = {
  id: "gas-cylinder-density-middle",
  title: t("Density of the gas left in a cylinder", "钢瓶中剩余气体的密度"),
  explanation: t(
    `A gas spreads to fill whatever holds it. When gas is used from a rigid cylinder, the gas left still fills the **whole cylinder**: its volume stays $V$ while its mass falls. So

$$\\rho' = \\frac{m - \\Delta m}{V}.$$

If a fraction of the gas is used, the density falls by the same fraction: use a quarter, and $\\frac{3}{4}$ of the density is left.

Mind the units: $1\\ \\mathrm{L} = 1\\ \\mathrm{dm^{3}} = 10^{-3}\\ \\mathrm{m^{3}}$, and $1\\ \\mathrm{kg/m^{3}} = 1\\ \\mathrm{g/L}$.

> **Watch out.** For a solid or a liquid, taking some away leaves the density the same, but for a gas in a closed cylinder it does not: the gas left expands to fill the space.`,
    `气体会充满容纳它的整个空间。从坚固的钢瓶中用掉一些气体后，剩余的气体仍充满**整个钢瓶**：体积仍为 $V$，而质量减小。所以

$$\\rho' = \\frac{m - \\Delta m}{V}.$$

如果用掉一定比例的气体，密度也减小同样的比例：用掉四分之一，密度剩下 $\\frac{3}{4}$。

注意单位：$1\\ \\mathrm{L} = 1\\ \\mathrm{dm^{3}} = 10^{-3}\\ \\mathrm{m^{3}}$，$1\\ \\mathrm{kg/m^{3}} = 1\\ \\mathrm{g/L}$。

> **注意。** 固体或液体取走一部分后密度不变，但密闭钢瓶中的气体不同：剩余的气体会膨胀充满整个空间。`,
  ),
  generate(rng) {
    const c = rng.cycle(cylinderCases);
    const [V, rho] = [n(c.V), n(c.rho)];
    const m = rho.mul(V);
    const byMass = c.used.endsWith("g");
    const dm = byMass ? n(c.used.slice(0, -1)) : m.mul(Q.parse(c.used));
    const rho2 = m.sub(dm).div(V);
    const fracZh: Record<string, string> = { "1/4": "四分之一", "1/5": "五分之一", "1/2": "一半", "1/3": "三分之一", "2/5": "五分之二" };
    const fracEn: Record<string, string> = { "1/4": "a quarter", "1/5": "a fifth", "1/2": "half", "1/3": "a third", "2/5": "two fifths" };
    return quantityProblem({
      prompt: byMass
        ? t(
            `A steel cylinder of volume $${qty(V, "L")}$ holds oxygen of density $${qty(rho, "kg/m^3")}$. After $${qty(dm, "g")}$ of oxygen is used, what is the density of the oxygen left?`,
            `容积为 $${qty(V, "L")}$ 的钢瓶内装有密度为 $${qty(rho, "kg/m^3")}$ 的氧气。用去 $${qty(dm, "g")}$ 氧气后，瓶内剩余氧气的密度是多少？`,
          )
        : t(
            `A steel cylinder of volume $${qty(V, "L")}$ holds oxygen of density $${qty(rho, "kg/m^3")}$. After ${fracEn[c.used]} of the oxygen is used, what is the density of the oxygen left?`,
            `容积为 $${qty(V, "L")}$ 的钢瓶内装有密度为 $${qty(rho, "kg/m^3")}$ 的氧气。用去其中的${fracZh[c.used]}后，瓶内剩余氧气的密度是多少？`,
          ),
      answer: rho2,
      unit: "kg/m^3",
      sigFigs: 3,
      mistakes: [
        {
          value: rho,
          why: t(
            "The gas left still fills the whole cylinder, with less mass, so its density falls.",
            "剩余气体仍充满整个钢瓶，质量减小，所以密度变小。",
          ),
        },
        { value: dm.div(V), why: t("That is the density of the gas used, not of the gas left.", "那是用掉的气体的密度，不是剩余气体的。") },
      ],
      solution: withCheck(
        t(
          `At first the oxygen has mass $m = \\rho V = ${show(rho)} \\times ${show(V)} \\times 10^{-3} = ${show(m.div(n(1000)))}\\ \\mathrm{kg} = ${qty(m, "g")}$. ${byMass ? `After using $${qty(dm, "g")}$` : `Using ${fracEn[c.used]}, $${qty(dm, "g")}$`}, $${qty(m.sub(dm), "g")}$ is left, still filling $${qty(V, "L")}$:

$$\\rho' = \\frac{${show(m.sub(dm))}\\ \\mathrm{g}}{${show(V)}\\ \\mathrm{L}} ${approx(rho2, 3)} ${qty(rho2, "kg/m^3", 3)}.$$`,
          `原来氧气的质量 $m = \\rho V = ${show(rho)} \\times ${show(V)} \\times 10^{-3} = ${show(m.div(n(1000)))}\\ \\mathrm{kg} = ${qty(m, "g")}$。${byMass ? `用去 $${qty(dm, "g")}$ 后` : `用去${fracZh[c.used]}即 $${qty(dm, "g")}$ 后`}，剩余 $${qty(m.sub(dm), "g")}$，仍充满 $${qty(V, "L")}$：

$$\\rho' = \\frac{${show(m.sub(dm))}\\ \\mathrm{g}}{${show(V)}\\ \\mathrm{L}} ${approx(rho2, 3)} ${qty(rho2, "kg/m^3", 3)}.$$`,
        ),
        t(
          `The density fell in the same proportion as the mass: $\\frac{${show(rho2, 3)}}{${show(rho)}} \\approx \\frac{${show(m.sub(dm))}}{${show(m)}}$. ✓`,
          `密度与质量按同样的比例减小：$\\frac{${show(rho2, 3)}}{${show(rho)}} \\approx \\frac{${show(m.sub(dm))}}{${show(m)}}$。✓`,
        ),
      ),
    });
  },
};

/** densityAndTemperature teaches how density changes with temperature, state and compression, with water's anomaly. */
export const densityAndTemperature: TopicDef = {
  id: "density-and-temperature-middle",
  title: t("Density and Temperature", "密度与温度"),
  summary: t(
    "Use water's greatest density at 4 °C, say when a density rises, falls or stays the same, and find the density of the gas left in a cylinder.",
    "利用水在 4 °C 时密度最大的特点，判断密度变大、变小还是不变，求钢瓶中剩余气体的密度。",
  ),
  strand: "mechanics",
  prerequisites: ["density"],
  encompasses: [],
  intro: t(
    `We call density a property of a material, yet warm air rises, ice floats, and a half-empty oxygen cylinder holds thinner gas than a full one.

Density stays fixed only while the same mass keeps the same volume. Heating, melting and squeezing all change the volume, and a gas always spreads to fill its container.

Water adds a twist: it is densest not when coldest but at $4\\ ^{\\circ}\\mathrm{C}$, which is why lakes freeze from the top and fish survive the winter.`,
    `我们说密度是物质的特性，可热空气会上升，冰会浮在水面，用掉一半的氧气瓶里的气体比满瓶时稀薄。

只有同样的质量保持同样的体积时，密度才不变。加热、熔化和压缩都会改变体积，而气体总会充满容器。

水还有一个特别之处：它不是在最冷时、而是在 $4\\ ^{\\circ}\\mathrm{C}$ 时密度最大，所以湖水从上往下结冰，鱼能安然过冬。`,
  ),
  knowledgePoints: [waterDensity, densityChanges, gasCylinder],
};

// Density by equal volumes

/** bottleCases are an empty bottle's mass and the mass of water it holds, in g, and the density of another liquid in g/cm³. */
const bottleCases = [
  [20, 100, "0.8"],
  [30, 200, "1.2"],
  [50, 250, "0.9"],
  [25, 150, "1.1"],
  [40, 300, "0.8"],
  [60, 500, "1.04"],
  [15, 80, "1.25"],
  [35, 250, "0.92"],
  [45, 200, "1.3"],
  [28, 120, "0.85"],
  [55, 400, "1.03"],
  [32, 160, "0.95"],
] as const;

const bottleDensity: KnowledgePointDef = {
  id: "density-with-a-bottle-middle",
  title: t("Density with a bottle and water", "用瓶子和水测液体的密度"),
  explanation: t(
    `Without a measuring cylinder, a liquid's density can be found with a balance, a bottle and water, using **equal volumes**:

1. Weigh the empty bottle: $m_0$.
2. Fill it with water and weigh: $m_1$. The water's mass is $m_1 - m_0$, so the bottle's volume is $V = \\frac{m_1 - m_0}{\\rho_{\\text{water}}}$.
3. Empty it, fill it with the liquid and weigh: $m_2$. The same volume of liquid has mass $m_2 - m_0$.

$$\\rho = \\frac{m_2 - m_0}{m_1 - m_0}\\,\\rho_{\\text{water}}.$$

> **Watch out.** Subtract the bottle each time: the ratio is of the liquids' masses, not of the full bottles'.`,
    `没有量筒时，可以用天平、瓶子和水，利用**体积相等**来测液体的密度：

1. 称出空瓶的质量 $m_0$；
2. 装满水，称出总质量 $m_1$。水的质量为 $m_1 - m_0$，所以瓶的容积为 $V = \\frac{m_1 - m_0}{\\rho_{\\text{水}}}$；
3. 倒出水，装满待测液体，称出总质量 $m_2$。同样体积的液体质量为 $m_2 - m_0$。

$$\\rho = \\frac{m_2 - m_0}{m_1 - m_0}\\,\\rho_{\\text{水}}.$$

> **注意。** 每次都要减去瓶的质量：比较的是两种液体的质量，不是装满液体后整瓶的质量。`,
  ),
  generate(rng) {
    const [m0n, mwn, rhon] = rng.cycle(bottleCases);
    const [m0, mw, rho] = [n(m0n), n(mwn), n(rhon)];
    const m1 = m0.add(mw);
    const m2 = m0.add(rho.mul(mw));
    return quantityProblem({
      prompt: t(
        `An empty bottle has a mass of $${qty(m0, "g")}$. Filled with water it has a mass of $${qty(m1, "g")}$; filled with a juice instead, $${qty(m2, "g")}$. What is the density of the juice? (Water: $1.0\\ \\mathrm{g/cm^{3}}$.)`,
        `空瓶的质量为 $${qty(m0, "g")}$，装满水后总质量为 $${qty(m1, "g")}$，改装满某种果汁后总质量为 $${qty(m2, "g")}$。果汁的密度是多少？（水的密度为 $1.0\\ \\mathrm{g/cm^{3}}$。）`,
      ),
      answer: rho,
      unit: "g/cm^3",
      sigFigs: 3,
      mistakes: [
        { value: m2.div(m1), why: t("Subtract the bottle's mass from both before dividing.", "相除之前要先从两者中减去瓶的质量。") },
        {
          value: m1.sub(m0).div(m2.sub(m0)),
          why: t("The ratio is upside down: the juice's mass goes on top.", "比值颠倒了：果汁的质量在分子上。"),
        },
      ],
      solution: withCheck(
        t(
          `The water has mass $${show(m1)} - ${show(m0)} = ${qty(mw, "g")}$, so the bottle holds $${qty(mw, "cm^3")}$. The same volume of juice has mass $${show(m2)} - ${show(m0)} = ${qty(m2.sub(m0), "g")}$. So

$$\\rho = \\frac{${show(m2.sub(m0))}}{${show(mw)}} \\times 1.0 = ${qty(rho, "g/cm^3", 3)}.$$`,
          `水的质量为 $${show(m1)} - ${show(m0)} = ${qty(mw, "g")}$，所以瓶的容积为 $${qty(mw, "cm^3")}$。同样体积的果汁质量为 $${show(m2)} - ${show(m0)} = ${qty(m2.sub(m0), "g")}$。所以

$$\\rho = \\frac{${show(m2.sub(m0))}}{${show(mw)}} \\times 1.0 = ${qty(rho, "g/cm^3", 3)}.$$`,
        ),
        t(
          `$${show(rho)} \\times ${show(mw)} = ${show(m2.sub(m0))}\\ \\mathrm{g}$ of juice plus the $${show(m0)}\\ \\mathrm{g}$ bottle makes $${show(m2)}\\ \\mathrm{g}$. ✓`,
          `$${show(rho)} \\times ${show(mw)} = ${show(m2.sub(m0))}\\ \\mathrm{g}$ 果汁加上 $${show(m0)}\\ \\mathrm{g}$ 的瓶子，共 $${show(m2)}\\ \\mathrm{g}$。✓`,
        ),
      ),
    });
  },
};

/** overflowCases are a stone's mass in g, the mass of a cup filled to the brim with water in g, and the stone's density in g/cm³. */
const overflowCases = [
  [50, 200, "2.5"],
  [78, 250, "2.6"],
  [90, 300, "3"],
  [158, 220, "7.9"],
  [178, 260, "8.9"],
  [54, 180, "2.7"],
  [226, 300, "11.3"],
  [60, 240, "2"],
  [120, 280, "4"],
  [150, 320, "5"],
  [72, 210, "2.4"],
  [96, 230, "3.2"],
] as const;

const overflowDensity: KnowledgePointDef = {
  id: "density-by-overflow-middle",
  title: t("Density by the water that overflows", "用溢出的水测固体的密度"),
  explanation: t(
    `A solid too large for a measuring cylinder can be measured with a cup filled to the brim with water. Lowered in, it pushes out its own volume of water.

1. Weigh the solid: $m$.
2. Weigh the cup filled to the brim: $m_1$.
3. Put the solid in, let the water overflow, wipe the cup dry outside and weigh it with the solid inside: $m_2$.

The water that overflowed has mass $m_1 + m - m_2$, so the solid's volume is $V = \\frac{m_1 + m - m_2}{\\rho_{\\text{water}}}$, and $\\rho = \\frac{m}{V}$.

> **Watch out.** The overflow is not $m_2 - m_1$: that leaves out the mass of the solid now in the cup. Add $m$ before subtracting $m_2$.`,
    `固体太大放不进量筒时，可以用装满水的杯子来测：固体浸没后，排出与自身体积相等的水。

1. 称出固体的质量 $m$；
2. 称出装满水的杯子的总质量 $m_1$；
3. 把固体放入杯中，让水溢出，擦干杯子外壁，称出杯、剩余的水和固体的总质量 $m_2$。

溢出的水的质量为 $m_1 + m - m_2$，所以固体的体积为 $V = \\frac{m_1 + m - m_2}{\\rho_{\\text{水}}}$，密度 $\\rho = \\frac{m}{V}$。

> **注意。** 溢出的水不是 $m_2 - m_1$，那样漏掉了放进杯中的固体的质量。要先加上 $m$，再减去 $m_2$。`,
  ),
  generate(rng) {
    const [mn, m1n, rhon] = rng.cycle(overflowCases);
    const [m, m1, rho] = [n(mn), n(m1n), n(rhon)];
    const spill = m.div(rho);
    const m2 = m1.add(m).sub(spill);
    return quantityProblem({
      prompt: t(
        `A stone has a mass of $${qty(m, "g")}$. A cup filled to the brim with water has a mass of $${qty(m1, "g")}$. The stone is lowered into the cup, water overflows, and the cup (dried outside) with the stone in it now has a mass of $${qty(m2, "g")}$. What is the stone's density? (Water: $1.0\\ \\mathrm{g/cm^{3}}$.)`,
        `一块石头的质量为 $${qty(m, "g")}$，装满水的杯子总质量为 $${qty(m1, "g")}$。把石头放入杯中，水溢出后擦干杯外，杯、水和石头的总质量为 $${qty(m2, "g")}$。石头的密度是多少？（水的密度为 $1.0\\ \\mathrm{g/cm^{3}}$。）`,
      ),
      answer: rho,
      unit: "g/cm^3",
      sigFigs: 3,
      mistakes: [
        {
          value: m.div(m2.sub(m1)),
          why: t(
            "$m_2 - m_1$ is not the overflow; the overflow is $m_1 + m - m_2$.",
            "$m_2 - m_1$ 不是溢出的水，溢出的水是 $m_1 + m - m_2$。",
          ),
        },
        {
          value: m.div(m1),
          why: t(
            "The stone's volume is that of the overflowing water, not of the whole cup.",
            "石头的体积等于溢出的水的体积，不是整杯水的体积。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Water that overflowed: $${show(m1)} + ${show(m)} - ${show(m2)} = ${qty(spill, "g")}$, so the stone's volume is $${qty(spill, "cm^3")}$. Then

$$\\rho = \\frac{m}{V} = \\frac{${show(m)}}{${show(spill)}} = ${qty(rho, "g/cm^3", 3)}.$$`,
          `溢出的水：$${show(m1)} + ${show(m)} - ${show(m2)} = ${qty(spill, "g")}$，所以石头的体积为 $${qty(spill, "cm^3")}$。于是

$$\\rho = \\frac{m}{V} = \\frac{${show(m)}}{${show(spill)}} = ${qty(rho, "g/cm^3", 3)}.$$`,
        ),
        t(
          `The cup lost $${show(spill)}\\ \\mathrm{g}$ of water and gained the $${show(m)}\\ \\mathrm{g}$ stone: $${show(m1)} - ${show(spill)} + ${show(m)} = ${show(m2)}$. ✓`,
          `杯中少了 $${show(spill)}\\ \\mathrm{g}$ 水，多了 $${show(m)}\\ \\mathrm{g}$ 的石头：$${show(m1)} - ${show(spill)} + ${show(m)} = ${show(m2)}$。✓`,
        ),
      ),
    });
  },
};

/** blocks are regular solids with their measured sides in cm (one side for a cube) and mass in g. */
const blocks = [
  { what: t("a wooden block", "一块木块"), sides: [10, 5, 4], m: 120 },
  { what: t("an aluminium cube", "一个铝块（正方体）"), sides: [3], m: "72.9" },
  { what: t("a brick", "一块砖"), sides: [24, 12, 5], m: 2592 },
  { what: t("a cube of iron", "一个铁块（正方体）"), sides: [2], m: "63.2" },
  { what: t("a block of soap", "一块肥皂"), sides: [8, 5, 3], m: 108 },
  { what: t("a glass slab", "一块玻璃砖"), sides: [10, 6, 2], m: 300 },
  { what: t("a cube of wax", "一个蜡块（正方体）"), sides: [5], m: "112.5" },
  { what: t("a plastic ruler blank", "一块塑料板"), sides: [20, 4, "0.5"], m: 48 },
  { what: t("a marble tile", "一块大理石砖"), sides: [10, 10, 2], m: 540 },
  { what: t("a copper cube", "一个铜块（正方体）"), sides: [2], m: "71.2" },
  { what: t("a cork block", "一块软木块"), sides: [10, 5, 2], m: 25 },
  { what: t("a block of ice", "一块冰"), sides: [10, 10, 5], m: 450 },
] as const;

const regularSolid: KnowledgePointDef = {
  id: "density-of-a-regular-solid-middle",
  title: t("Density of a regular solid", "规则固体的密度"),
  explanation: t(
    `A solid with a regular shape needs no water at all: measure its sides with a ruler and work out the volume.

- Cuboid: $V = a\\,b\\,c$.
- Cube: $V = a^{3}$.

Weigh it on a balance, and $\\rho = \\frac{m}{V}$. This suits solids that float, dissolve or soak up water, as long as their shape is regular.

> **Watch out.** For a cube, cube the side: a cube of side $3\\ \\mathrm{cm}$ has volume $27\\ \\mathrm{cm^{3}}$, not $9$ or $3$. Keep all sides in the same unit.`,
    `形状规则的固体不需要用水：用刻度尺量出各边长，算出体积即可。

- 长方体：$V = a\\,b\\,c$；
- 正方体：$V = a^{3}$。

再用天平称出质量，$\\rho = \\frac{m}{V}$。只要形状规则，漂浮、溶于水或吸水的固体也能这样测。

> **注意。** 正方体要把边长立方：边长 $3\\ \\mathrm{cm}$ 的正方体体积为 $27\\ \\mathrm{cm^{3}}$，不是 $9$ 或 $3$。各边长的单位要统一。`,
  ),
  generate(rng) {
    const b = rng.cycle(blocks);
    const sides = b.sides.map((s) => n(s));
    const cube = sides.length === 1;
    const a = sides[0] ?? n(1);
    const V = cube ? a.mul(a).mul(a) : sides.reduce((x, y) => x.mul(y), n(1));
    const m = n(b.m);
    const rho = m.div(V);
    const dims = cube ? `$${qty(a, "cm")}$` : sides.map((s) => `$${qty(s, "cm")}$`).join(" × ");
    return quantityProblem({
      prompt: cube
        ? t(
            `${cap(b.what.en)} has sides of ${dims} and a mass of $${qty(m, "g")}$. What is its density?`,
            `${b.what["zh-CN"]}的边长为 ${dims}，质量为 $${qty(m, "g")}$。它的密度是多少？`,
          )
        : t(
            `${cap(b.what.en)} measures ${dims} and has a mass of $${qty(m, "g")}$. What is its density?`,
            `${b.what["zh-CN"]}的长、宽、高分别为 ${dims.replaceAll(" × ", "、")}，质量为 $${qty(m, "g")}$。它的密度是多少？`,
          ),
      answer: rho,
      unit: "g/cm^3",
      sigFigs: 3,
      mistakes: cube
        ? [
            {
              value: m.div(a.mul(a)),
              why: t("That uses the area of one face; the volume is $a^{3}$.", "那用的是一个面的面积，体积是 $a^{3}$。"),
            },
            { value: m.div(a), why: t("Divide by the volume $a^{3}$, not by the side.", "要除以体积 $a^{3}$，不是边长。") },
          ]
        : [
            {
              value: m.div(sides.reduce((x, y) => x.add(y), n(0))),
              why: t("Multiply the three sides for the volume; do not add them.", "体积是三条边相乘，不是相加。"),
            },
            { value: V.div(m), why: t("Density is mass over volume.", "密度是质量除以体积。") },
          ],
      solution: withCheck(
        t(
          `${cube ? `$V = a^{3} = ${show(a)}^{3}` : `$V = ${sides.map((s) => show(s)).join(" \\times ")}`} = ${qty(V, "cm^3")}$, so

$$\\rho = \\frac{m}{V} = \\frac{${show(m)}}{${show(V)}} ${approx(rho, 3)} ${qty(rho, "g/cm^3", 3)}.$$`,
          `${cube ? `$V = a^{3} = ${show(a)}^{3}` : `$V = ${sides.map((s) => show(s)).join(" \\times ")}`} = ${qty(V, "cm^3")}$，所以

$$\\rho = \\frac{m}{V} = \\frac{${show(m)}}{${show(V)}} ${approx(rho, 3)} ${qty(rho, "g/cm^3", 3)}.$$`,
        ),
        t(
          `$${show(rho, 3)} \\times ${show(V)} \\approx ${show(rho.mul(V), 4)}\\ \\mathrm{g}$, the measured mass. ✓`,
          `$${show(rho, 3)} \\times ${show(V)} \\approx ${show(rho.mul(V), 4)}\\ \\mathrm{g}$，正是测得的质量。✓`,
        ),
      ),
    });
  },
};

/** densityByEqualVolumes teaches measuring density with a bottle of water, an overflow cup and a ruler. */
export const densityByEqualVolumes: TopicDef = {
  id: "density-by-equal-volumes-middle",
  title: t("Measuring Density Without a Measuring Cylinder", "没有量筒时测密度"),
  summary: t(
    "Find a liquid's density with a bottle and water, a solid's from the water it makes overflow, and a regular solid's from its sides.",
    "用瓶子和水测液体的密度，用溢出的水测固体的密度，由边长测规则固体的密度。",
  ),
  strand: "mechanics",
  prerequisites: ["measuring-density"],
  encompasses: [],
  intro: t(
    `The usual way to find a density needs a balance and a measuring cylinder. But what if there is no measuring cylinder, or the solid will not fit in one?

Water comes to the rescue. Its density is known, so a mass of water tells us a volume: the water that fills a bottle gives the bottle's volume, and the water a stone pushes out of a full cup gives the stone's.

And for a block with a regular shape, a ruler does the job of the measuring cylinder.`,
    `测密度的常规方法需要天平和量筒。可是如果没有量筒，或者固体放不进量筒，怎么办？

水可以帮忙。水的密度已知，知道水的质量就知道它的体积：装满瓶子的水给出瓶的容积，石头从满杯中排出的水给出石头的体积。

对于形状规则的物块，刻度尺就能代替量筒。`,
  ),
  knowledgePoints: [bottleDensity, overflowDensity, regularSolid],
};

// Inclined planes

/** smoothSlopes are a load's weight in N, a slope's length and height in m, and what is asked. */
const smoothSlopes = [
  { G: 600, s: 3, h: 1, ask: "F" },
  { G: 1000, s: 5, h: 1, ask: "s" },
  { G: 500, s: 4, h: "1.2", ask: "F" },
  { G: 800, s: 4, h: 1, ask: "h" },
  { G: 1200, s: 6, h: "1.5", ask: "F" },
  { G: 400, s: "2.5", h: 1, ask: "s" },
  { G: 900, s: 6, h: 2, ask: "F" },
  { G: 1500, s: 10, h: 2, ask: "h" },
  { G: 750, s: 5, h: "1.6", ask: "F" },
  { G: 2000, s: 8, h: "1.2", ask: "s" },
  { G: 360, s: 3, h: "0.5", ask: "F" },
  { G: 1600, s: 4, h: "0.8", ask: "h" },
] as const;

const smoothSlope: KnowledgePointDef = {
  id: "force-on-a-smooth-slope-middle",
  title: t("The pull up a smooth slope", "沿光滑斜面的拉力"),
  explanation: t(
    `No machine saves work. Raising a load of weight $G$ through a height $h$ takes work $Gh$ however it is done. Pulling it up a **smooth** slope of length $s$ with a force $F$ along the slope takes work $Fs$, and with no friction the two are equal:

$$F s = G h, \\qquad F = \\frac{G h}{s}.$$

The longer and gentler the slope, the smaller the pull, but the farther you pull.

> **Watch out.** $s$ is the length along the slope and $h$ the vertical height; the force is less than the weight by the ratio $\\frac{h}{s}$, not $\\frac{s}{h}$.`,
    `使用任何机械都不省功。把重为 $G$ 的物体提升高度 $h$，无论怎样做都要做功 $Gh$。沿长为 $s$ 的**光滑**斜面用平行于斜面的力 $F$ 把它拉上去，做功 $Fs$；没有摩擦时两者相等：

$$F s = G h, \\qquad F = \\frac{G h}{s}.$$

斜面越长、越平缓，拉力越小，但拉的距离越长。

> **注意。** $s$ 是沿斜面的长度，$h$ 是竖直高度；拉力比重力小的比例是 $\\frac{h}{s}$，不是 $\\frac{s}{h}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(smoothSlopes);
    const [G, s, h] = [n(c.G), n(c.s), n(c.h)];
    const F = G.mul(h).div(s);
    const figure = fig(
      ramp({
        length: c.ask === "s" ? "s = ?" : `s = ${show(s)} m`,
        height: c.ask === "h" ? "h = ?" : `h = ${show(h)} m`,
        force: c.ask === "F" ? "F = ?" : `F = ${show(F)} N`,
        rise: h.toNumber() / s.toNumber(),
      }),
      `A block pulled up a slope by a force along it; the slope's length and height are marked.`,
      `沿斜面用平行于斜面的力拉物体上升；图中标出了斜面的长度和高度。`,
    );
    if (c.ask === "F") {
      return {
        ...quantityProblem({
          prompt: t(
            `A load of weight $${qty(G, "N")}$ is pulled at steady speed up a smooth slope $${qty(s, "m")}$ long and $${qty(h, "m")}$ high, by a force along the slope. Ignoring friction, how large is the force?`,
            `沿长 $${qty(s, "m")}$、高 $${qty(h, "m")}$ 的光滑斜面，用平行于斜面的力把重 $${qty(G, "N")}$ 的物体匀速拉上去。不计摩擦，拉力多大？`,
          ),
          answer: F,
          unit: "N",
          mistakes: [
            {
              value: G.mul(s).div(h),
              why: t("The ratio is upside down; a slope makes the pull smaller than the weight.", "比例颠倒了，斜面使拉力小于重力。"),
            },
            { value: G, why: t("A slope saves force: $F = \\frac{Gh}{s}$, less than $G$.", "斜面省力：$F = \\frac{Gh}{s}$，小于 $G$。") },
          ],
          solution: withCheck(
            t(
              `With no friction, $Fs = Gh$, so $F = \\frac{Gh}{s} = \\frac{${show(G)} \\times ${show(h)}}{${show(s)}} ${approx(F)} ${qty(F, "N")}$.`,
              `不计摩擦，$Fs = Gh$，所以 $F = \\frac{Gh}{s} = \\frac{${show(G)} \\times ${show(h)}}{${show(s)}} ${approx(F)} ${qty(F, "N")}$。`,
            ),
            t(
              `Work along the slope $${show(F)} \\times ${show(s)} ${approx(F.mul(s))} ${show(G.mul(h))}\\ \\mathrm{J}$, the same as lifting straight up, $${show(G)} \\times ${show(h)}$. ✓`,
              `沿斜面做功 $${show(F)} \\times ${show(s)} ${approx(F.mul(s))} ${show(G.mul(h))}\\ \\mathrm{J}$，与直接提升做功 $${show(G)} \\times ${show(h)}$ 相同。✓`,
            ),
          ),
        }),
        figure,
      };
    }
    if (c.ask === "s") {
      return {
        ...quantityProblem({
          prompt: t(
            `A worker can pull with a force of $${qty(F, "N")}$ along a smooth ramp. How long must the ramp be to raise a load of $${qty(G, "N")}$ onto a platform $${qty(h, "m")}$ high?`,
            `工人沿光滑斜面的拉力最大为 $${qty(F, "N")}$。要把重 $${qty(G, "N")}$ 的货物拉上 $${qty(h, "m")}$ 高的平台，斜面至少要多长？`,
          ),
          answer: s,
          unit: "m",
          mistakes: [
            {
              value: F.mul(h).div(G),
              why: t("A smaller force needs a longer slope: $s = \\frac{Gh}{F}$.", "拉力越小，斜面越长：$s = \\frac{Gh}{F}$。"),
            },
            { value: G.div(F), why: t("Include the height: $s = \\frac{Gh}{F}$.", "要乘以高度：$s = \\frac{Gh}{F}$。") },
          ],
          solution: withCheck(
            t(
              `$Fs = Gh$, so $s = \\frac{Gh}{F} = \\frac{${show(G)} \\times ${show(h)}}{${show(F)}} = ${qty(s, "m")}$.`,
              `$Fs = Gh$，所以 $s = \\frac{Gh}{F} = \\frac{${show(G)} \\times ${show(h)}}{${show(F)}} = ${qty(s, "m")}$。`,
            ),
            t(
              `$${show(F)} \\times ${show(s)} = ${show(G.mul(h))}\\ \\mathrm{J} = ${show(G)} \\times ${show(h)}$. ✓`,
              `$${show(F)} \\times ${show(s)} = ${show(G.mul(h))}\\ \\mathrm{J} = ${show(G)} \\times ${show(h)}$。✓`,
            ),
          ),
        }),
        figure,
      };
    }
    return {
      ...quantityProblem({
        prompt: t(
          `A force of $${qty(F, "N")}$ along a smooth slope $${qty(s, "m")}$ long pulls a load of $${qty(G, "N")}$ up it at steady speed. How high is the top of the slope?`,
          `用 $${qty(F, "N")}$ 的力沿长 $${qty(s, "m")}$ 的光滑斜面把重 $${qty(G, "N")}$ 的物体匀速拉上去。斜面有多高？`,
        ),
        answer: h,
        unit: "m",
        mistakes: [
          {
            value: G.mul(s).div(F),
            why: t("$h = \\frac{Fs}{G}$, and the height is less than the length.", "$h = \\frac{Fs}{G}$，高度小于斜面长度。"),
          },
          { value: F.div(G), why: t("Multiply by the length: $h = \\frac{Fs}{G}$.", "要乘以斜面长度：$h = \\frac{Fs}{G}$。") },
        ],
        solution: withCheck(
          t(
            `$Fs = Gh$, so $h = \\frac{Fs}{G} = \\frac{${show(F)} \\times ${show(s)}}{${show(G)}} = ${qty(h, "m")}$.`,
            `$Fs = Gh$，所以 $h = \\frac{Fs}{G} = \\frac{${show(F)} \\times ${show(s)}}{${show(G)}} = ${qty(h, "m")}$。`,
          ),
          t(
            `The height $${show(h)}\\ \\mathrm{m}$ is less than the length $${show(s)}\\ \\mathrm{m}$, as it must be. ✓`,
            `高度 $${show(h)}\\ \\mathrm{m}$ 小于斜面长 $${show(s)}\\ \\mathrm{m}$，符合实际。✓`,
          ),
        ),
      }),
      figure,
    };
  },
};

/** roughSlopes are a load's weight, the pull along a slope in N, and the slope's length and height in m. */
const roughSlopes = [
  [600, 250, 3, 1],
  [1000, 240, 5, 1],
  [500, 200, 4, "1.2"],
  [800, 260, 4, 1],
  [1200, 400, 6, "1.5"],
  [400, 200, "2.5", 1],
  [900, 350, 6, 2],
  [1500, 360, 10, 2],
  [750, 300, 5, "1.6"],
  [2000, 360, 8, "1.2"],
  [360, 80, 3, "0.5"],
  [1600, 400, 4, "0.8"],
] as const;

const frictionOnSlope: KnowledgePointDef = {
  id: "friction-on-a-slope-middle",
  title: t("Friction on a slope", "斜面上的摩擦力"),
  explanation: t(
    `On a real slope, the pull $F$ does more work than lifting the load needs. The difference, the **extra work**, is done against friction $f$ along the length $s$:

$$W_{\\text{extra}} = F s - G h = f s, \\qquad f = \\frac{F s - G h}{s} = F - \\frac{G h}{s}.$$

> **Watch out.** When a load is pulled steadily up a slope, the friction is **not** equal to the pull: part of the pull balances the slope of gravity. Only the extra work gives the friction.`,
    `在实际的斜面上，拉力 $F$ 做的功比提升物体所需的功多。多出的部分，即**额外功**，是沿长度 $s$ 克服摩擦力 $f$ 做的功：

$$W_{\\text{额}} = F s - G h = f s, \\qquad f = \\frac{F s - G h}{s} = F - \\frac{G h}{s}.$$

> **注意。** 沿斜面匀速拉物体时，摩擦力**不**等于拉力：拉力的一部分要平衡重力沿斜面向下的作用。只能由额外功求摩擦力。`,
  ),
  generate(rng) {
    const [Gn, Fn, sn, hn] = rng.cycle(roughSlopes);
    const [G, F, s, h] = [n(Gn), n(Fn), n(sn), n(hn)];
    const extra = F.mul(s).sub(G.mul(h));
    const f = extra.div(s);
    return {
      ...quantityProblem({
        prompt: t(
          `A load of weight $${qty(G, "N")}$ is pulled at steady speed up a slope $${qty(s, "m")}$ long and $${qty(h, "m")}$ high by a force of $${qty(F, "N")}$ along the slope. How large is the friction on the load?`,
          `用 $${qty(F, "N")}$ 的力沿长 $${qty(s, "m")}$、高 $${qty(h, "m")}$ 的斜面把重 $${qty(G, "N")}$ 的物体匀速拉上去。物体受到的摩擦力多大？`,
        ),
        answer: f,
        unit: "N",
        mistakes: [
          {
            value: F,
            why: t(
              "On a slope, the pull also balances part of the weight; friction is less than the pull.",
              "在斜面上，拉力还要平衡一部分重力，摩擦力小于拉力。",
            ),
          },
          {
            value: extra,
            why: t(
              "That is the extra work in joules; divide by the length for the force.",
              "那是额外功（单位 J），要除以斜面长度才得到力。",
            ),
          },
          {
            value: extra.div(h),
            why: t(
              "Friction acts along the slope, so divide the extra work by the length $s$, not the height.",
              "摩擦力沿斜面作用，额外功要除以斜面长 $s$，不是高度。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `Total work $Fs = ${show(F)} \\times ${show(s)} = ${qty(F.mul(s), "J")}$; useful work $Gh = ${show(G)} \\times ${show(h)} = ${qty(G.mul(h), "J")}$. The extra work, $${qty(extra, "J")}$, is done against friction over $${qty(s, "m")}$:

$$f = \\frac{${show(extra)}}{${show(s)}} ${approx(f)} ${qty(f, "N")}.$$`,
            `总功 $Fs = ${show(F)} \\times ${show(s)} = ${qty(F.mul(s), "J")}$；有用功 $Gh = ${show(G)} \\times ${show(h)} = ${qty(G.mul(h), "J")}$。额外功 $${qty(extra, "J")}$ 是在 $${qty(s, "m")}$ 内克服摩擦力做的：

$$f = \\frac{${show(extra)}}{${show(s)}} ${approx(f)} ${qty(f, "N")}.$$`,
          ),
          t(
            `On a smooth slope the pull would be $\\frac{Gh}{s} ${approx(G.mul(h).div(s))} ${show(G.mul(h).div(s))}\\ \\mathrm{N}$; adding the friction gives $${show(F)}\\ \\mathrm{N}$. ✓`,
            `光滑时拉力为 $\\frac{Gh}{s} ${approx(G.mul(h).div(s))} ${show(G.mul(h).div(s))}\\ \\mathrm{N}$，加上摩擦力正好是 $${show(F)}\\ \\mathrm{N}$。✓`,
          ),
        ),
      }),
      figure: fig(
        ramp({ length: `s = ${show(s)} m`, height: `h = ${show(h)} m`, force: `F = ${show(F)} N`, rise: h.toNumber() / s.toNumber() }),
        "A block pulled up a slope by a force along it; the slope's length and height and the force are marked.",
        "沿斜面用平行于斜面的力拉物体上升；图中标出了斜面长、高和拉力。",
      ),
    };
  },
};

const slopeUses: readonly Situation[] = [
  {
    q: t("Why do mountain roads wind back and forth instead of going straight up?", "盘山公路为什么要修得弯弯曲曲，而不是直通山顶？"),
    a: t("A longer, gentler road is a longer inclined plane, which needs a smaller force", "更长、更平缓的路相当于更长的斜面，可以省力"),
    wrong: [
      {
        text: t("To save work", "为了省功"),
        why: t("No machine saves work; the longer road saves force.", "任何机械都不省功，长路是为了省力。"),
      },
      {
        text: t("To shorten the distance travelled", "为了缩短行驶的路程"),
        why: t("The winding road is longer, not shorter.", "盘山路更长，而不是更短。"),
      },
      {
        text: t("To make the climb faster", "为了爬得更快"),
        why: t("It takes longer; the gain is a smaller force.", "要走得更久，好处是省力。"),
      },
    ],
    reason: t(
      "For the same height, the longer slope needs a **smaller force**, at the cost of distance.",
      "高度相同时，斜面越长越**省力**，代价是费距离。",
    ),
  },
  {
    q: t("The thread of a screw is a kind of which simple machine?", "螺丝钉的螺纹属于哪种简单机械？"),
    a: t("An inclined plane wrapped around a cylinder", "绕在圆柱上的斜面"),
    wrong: [
      {
        text: t("A pulley", "滑轮"),
        why: t("A thread is a slope winding round, not a wheel turning with a rope.", "螺纹是盘绕的斜面，不是绕绳的轮子。"),
      },
      { text: t("A lever", "杠杆"), why: t("The thread climbs like a slope; there is no pivot.", "螺纹像斜面一样上升，没有支点。") },
      {
        text: t("A wheel and axle", "轮轴"),
        why: t("A screwdriver is a wheel and axle; the thread itself is a slope.", "螺丝刀是轮轴，螺纹本身是斜面。"),
      },
    ],
    reason: t(
      "Unroll the thread and it is a long, gentle slope: **an inclined plane wrapped round a cylinder**.",
      "把螺纹展开，它是一个又长又缓的斜面：**绕在圆柱上的斜面**。",
    ),
  },
  {
    q: t(
      "Two ramps lead to the same loading platform, one $3\\ \\mathrm{m}$ long and one $6\\ \\mathrm{m}$ long. Ignoring friction, how do the forces needed to pull the same box up them compare?",
      "两个斜面通向同一个装货平台，一个长 $3\\ \\mathrm{m}$，一个长 $6\\ \\mathrm{m}$。不计摩擦，把同一个箱子拉上去所需的力怎样比较？",
    ),
    a: t("The longer ramp needs half the force", "长斜面所需的力是短斜面的一半"),
    wrong: [
      {
        text: t("The longer ramp needs twice the force", "长斜面所需的力是短斜面的两倍"),
        why: t("$F = \\frac{Gh}{s}$: a longer slope needs less force.", "$F = \\frac{Gh}{s}$：斜面越长，力越小。"),
      },
      {
        text: t("They need the same force", "两者所需的力相同"),
        why: t("The work is the same, but it is spread over different lengths.", "做的功相同，但分摊到的长度不同。"),
      },
      {
        text: t("The longer ramp needs a quarter of the force", "长斜面所需的力是短斜面的四分之一"),
        why: t("Force is inversely proportional to length, not to its square.", "力与长度成反比，不是与长度的平方成反比。"),
      },
    ],
    reason: t("$Fs = Gh$ with the same $Gh$, so doubling $s$ **halves the force**.", "$Fs = Gh$，$Gh$ 相同，$s$ 加倍，**力减半**。"),
  },
  {
    q: t(
      "In the same two ramps, how does the work done pulling the box up compare, ignoring friction?",
      "仍是这两个斜面，不计摩擦，把箱子拉上去做的功怎样比较？",
    ),
    a: t("It is the same on both", "两者相同"),
    wrong: [
      {
        text: t("Less on the longer ramp", "长斜面做功少"),
        why: t("No machine saves work; both equal $Gh$.", "任何机械都不省功，两者都等于 $Gh$。"),
      },
      {
        text: t("More on the longer ramp", "长斜面做功多"),
        why: t(
          "Without friction, the smaller force over the longer distance gives the same work.",
          "不计摩擦时，较小的力乘以较长的距离，功相同。",
        ),
      },
      {
        text: t("Twice as much on the shorter ramp", "短斜面做功是长斜面的两倍"),
        why: t("Both raise the same box to the same height: the same work.", "两者把同一个箱子提升到同一高度，做功相同。"),
      },
    ],
    reason: t("Ignoring friction, both need $Gh$: **the same work**.", "不计摩擦，两者都等于 $Gh$：**做功相同**。"),
  },
  {
    q: t(
      "Why does an axe blade or a wedge split wood with less force than you put on it would suggest?",
      "斧刃或楔子为什么能用较小的力劈开木头？",
    ),
    a: t(
      "A wedge is a double inclined plane: a long thin wedge pushes the wood apart a little for a long push",
      "楔子是两个斜面合成的：又长又薄的楔子推进很长一段，才把木头撑开一点",
    ),
    wrong: [
      { text: t("It saves work", "它省功"), why: t("No machine saves work; it saves force.", "任何机械都不省功，它省的是力。") },
      { text: t("It is a lever", "它是杠杆"), why: t("The blade works by its sloping faces, an inclined plane.", "刃口靠斜面起作用。") },
      { text: t("It makes the wood lighter", "它使木头变轻"), why: t("The weight of the wood is unchanged.", "木头的重力不变。") },
    ],
    reason: t(
      "A thin wedge is a pair of long, gentle slopes: **a long push for a small sideways spread**, saving force.",
      "薄楔子相当于两个长而缓的斜面：**推进很长才撑开一点**，所以省力。",
    ),
  },
  {
    q: t(
      "A wheelchair ramp at a building entrance is made longer and less steep. What does this do?",
      "楼门口的轮椅坡道修得长而平缓。这样做有什么作用？",
    ),
    a: t("It reduces the force needed to push the wheelchair up", "减小推轮椅上坡所需的力"),
    wrong: [
      {
        text: t("It reduces the work done", "减少做的功"),
        why: t("The work to raise the chair is the same; the force is smaller.", "提升轮椅的功不变，力变小了。"),
      },
      {
        text: t("It shortens the distance pushed", "缩短推行的距离"),
        why: t("A longer ramp means a longer push.", "坡道越长，推的距离越长。"),
      },
      {
        text: t("It raises the efficiency to 100%", "使机械效率达到 100%"),
        why: t("Friction remains; no ramp is 100% efficient.", "仍有摩擦，任何斜面效率都达不到 100%。"),
      },
    ],
    reason: t("A gentler slope **needs less force**, at the cost of a longer push.", "坡道越缓**越省力**，代价是推的距离更长。"),
  },
  {
    q: t(
      "Which slope gives the greatest saving of force for raising a load to $1\\ \\mathrm{m}$?",
      "把物体提升 $1\\ \\mathrm{m}$，哪个斜面最省力？",
    ),
    a: t("The longest slope, $5\\ \\mathrm{m}$", "最长的斜面，$5\\ \\mathrm{m}$"),
    wrong: [
      {
        text: t("The shortest slope, $2\\ \\mathrm{m}$", "最短的斜面，$2\\ \\mathrm{m}$"),
        why: t("A short slope is steep and needs more force.", "短斜面陡，需要的力大。"),
      },
      {
        text: t("The $3\\ \\mathrm{m}$ slope", "$3\\ \\mathrm{m}$ 的斜面"),
        why: t("For the same height, the longer slope saves more force.", "高度相同时，斜面越长越省力。"),
      },
      {
        text: t("All save the same force", "都同样省力"),
        why: t("$F = \\frac{Gh}{s}$ depends on the length.", "$F = \\frac{Gh}{s}$ 与斜面长度有关。"),
      },
    ],
    reason: t(
      "$F = \\frac{Gh}{s}$: for a fixed height, **the longest slope** needs the least force.",
      "$F = \\frac{Gh}{s}$：高度一定时，**斜面越长**越省力。",
    ),
  },
  {
    q: t("Pushing a box up a ramp, which part of the work is useful work?", "沿斜面把箱子推上去，哪部分功是有用功？"),
    a: t("The work done raising the box, $Gh$", "提升箱子做的功 $Gh$"),
    wrong: [
      {
        text: t("The work done by the push, $Fs$", "推力做的功 $Fs$"),
        why: t("That is the total work, including the work against friction.", "那是总功，包括克服摩擦做的功。"),
      },
      {
        text: t("The work done against friction", "克服摩擦做的功"),
        why: t("That is the extra work, wasted as heat.", "那是额外功，变成了内能。"),
      },
      {
        text: t("There is no useful work on a ramp", "斜面上没有有用功"),
        why: t("Raising the box is the purpose, so that work is useful.", "目的是提升箱子，这部分功就是有用功。"),
      },
    ],
    reason: t("The aim is to raise the box, so the useful work is **$Gh$**.", "目的是提升箱子，所以有用功是 **$Gh$**。"),
  },
  {
    q: t(
      "Why are the steps of a long staircase in a stadium sometimes replaced by a sloping ramp for carts?",
      "体育场里推车的通道为什么常修成坡道，而不是台阶？",
    ),
    a: t(
      "A ramp is an inclined plane: the cart can be pushed up with a force much less than its weight",
      "坡道是斜面：用比车重小得多的力就能把车推上去",
    ),
    wrong: [
      { text: t("A ramp saves work", "坡道省功"), why: t("No machine saves work.", "任何机械都不省功。") },
      {
        text: t("A ramp is shorter than the stairs", "坡道比台阶短"),
        why: t("A ramp to the same height is usually longer.", "通到同样高度的坡道通常更长。"),
      },
      {
        text: t("A ramp has no friction", "坡道没有摩擦"),
        why: t("Friction is still there; the slope is what saves force.", "摩擦仍然存在，省力是因为斜面。"),
      },
    ],
    reason: t(
      "Rolling up a slope needs only a force of about $\\frac{Gh}{s}$: **much less than the weight**.",
      "沿斜面推车只需约 $\\frac{Gh}{s}$ 的力：**远小于车重**。",
    ),
  },
  {
    q: t(
      "Why does a screw with closely spaced threads take less force to turn into wood than one with widely spaced threads?",
      "螺纹密的螺丝钉为什么比螺纹疏的更容易拧进木头？",
    ),
    a: t("Its thread is a longer, gentler slope", "它的螺纹相当于更长、更平缓的斜面"),
    wrong: [
      {
        text: t("It is shorter", "它更短"),
        why: t("The spacing of the thread, not the length of the screw, sets the slope.", "决定斜面坡度的是螺纹的疏密，不是螺丝钉的长短。"),
      },
      { text: t("It saves work", "它省功"), why: t("It saves force, at the cost of more turns.", "它省力，代价是要多拧几圈。") },
      { text: t("It is a pulley", "它是滑轮"), why: t("The thread is an inclined plane.", "螺纹是斜面。") },
    ],
    reason: t(
      "Close threads climb slowly: **a longer, gentler slope**, so less force but more turns.",
      "螺纹密，上升得慢：**更长、更缓的斜面**，所以省力但要多转几圈。",
    ),
  },
  {
    q: t(
      "A heavy barrel is rolled up a plank into a truck instead of being lifted. Ignoring friction, what is gained?",
      "把重油桶沿木板滚上卡车，而不是直接抬上去。不计摩擦，好处是什么？",
    ),
    a: t("A smaller force, though it must be moved farther", "用力较小，但要移动更长的距离"),
    wrong: [
      { text: t("Less work", "做功更少"), why: t("The work is $Gh$ either way.", "两种方法做功都是 $Gh$。") },
      {
        text: t("A smaller force and a shorter distance", "用力小，距离也短"),
        why: t("Saving force always costs distance.", "省力必然费距离。"),
      },
      { text: t("Nothing at all", "没有任何好处"), why: t("The force needed is smaller.", "需要的力变小了。") },
    ],
    reason: t(
      "$Fs = Gh$: **less force over a longer distance**, for the same work.",
      "$Fs = Gh$：**用较小的力移动较长的距离**，做功相同。",
    ),
  },
  {
    q: t("How can the efficiency of an inclined plane be raised?", "怎样提高斜面的机械效率？"),
    a: t("Make its surface smoother, to reduce friction", "使斜面更光滑，减小摩擦"),
    wrong: [
      {
        text: t("Make it longer, with the same height", "高度不变，把斜面加长"),
        why: t(
          "A longer slope means more distance of friction, which lowers the efficiency.",
          "斜面越长，克服摩擦的距离越长，效率反而降低。",
        ),
      },
      { text: t("Pull faster", "拉得更快"), why: t("Speed does not change the share of useful work.", "速度不改变有用功所占的比例。") },
      {
        text: t("Use a lighter load", "换用更轻的物体"),
        why: t("A lighter load makes the useful share smaller, not larger.", "物体越轻，有用功所占比例越小。"),
      },
    ],
    reason: t(
      "Less friction means less extra work: **a smoother surface** raises the efficiency.",
      "摩擦越小，额外功越少：**使斜面更光滑**能提高机械效率。",
    ),
  },
];

const usesOfSlopes: KnowledgePointDef = {
  id: "uses-of-inclined-planes-middle",
  title: t("Inclined planes around us", "生活中的斜面"),
  explanation: t(
    `An **inclined plane** saves force at the cost of distance: for the same height, the longer and gentler the slope, the smaller the force, but no slope saves work. It appears in many disguises:

- ramps, gangways and winding mountain roads;
- the **thread of a screw**, a slope wrapped round a cylinder; finer threads are gentler slopes;
- the **wedge**, such as an axe blade or a knife, a pair of slopes back to back.

On a real slope friction does extra work; a smoother surface raises the efficiency, while a longer slope, though it saves force, lowers it.

> **Watch out.** Saving force and saving work are different things. Every simple machine can save force or distance, never work.`,
    `**斜面**以费距离为代价来省力：高度相同时，斜面越长越缓，用力越小，但任何斜面都不省功。斜面有很多变形：

- 坡道、跳板和盘山公路；
- **螺丝钉的螺纹**，是绕在圆柱上的斜面，螺纹越密，斜面越缓；
- **劈**，如斧刃和刀刃，是两个背靠背的斜面。

实际的斜面上摩擦要做额外功；使斜面更光滑能提高机械效率，而加长斜面虽然省力，却会降低效率。

> **注意。** 省力和省功是两回事。任何简单机械都可以省力或省距离，但都不能省功。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      slopeUses,
      t(
        "Remember $Fs = Gh$ without friction: the same work, so a longer slope means a smaller force.",
        "记住不计摩擦时 $Fs = Gh$：功相同，斜面越长，力越小。",
      ),
    ),
};

/** inclinedPlanes teaches the inclined plane: the pull on a smooth slope, friction on a real one, and its uses. */
export const inclinedPlanes: TopicDef = {
  id: "inclined-planes-middle",
  title: t("Inclined Planes", "斜面"),
  summary: t(
    "Use the principle of work to find the pull up a smooth slope, find the friction on a real slope from the extra work, and recognize slopes in roads, screws and wedges.",
    "利用功的原理求光滑斜面上的拉力，由额外功求实际斜面上的摩擦力，认识盘山公路、螺丝钉和劈中的斜面。",
  ),
  strand: "mechanics",
  prerequisites: ["mechanical-efficiency-middle"],
  encompasses: [],
  intro: t(
    `The builders of ancient monuments had no cranes, but they had ramps. Pushing a block up a long slope needs far less force than lifting it.

Yet no machine is free. The **principle of work** says that, without friction, the work done with a machine equals the work done without it. On a slope, a smaller force is paid for by a longer distance: $Fs = Gh$.

In this lesson we use that principle on smooth slopes, find the friction on real ones, and spot slopes hidden in screws, wedges and mountain roads.`,
    `古代建筑的建造者没有起重机，但他们有斜坡。沿长斜坡推石块，比直接抬起来省力得多。

但任何机械都不是白给的。**功的原理**告诉我们：不计摩擦时，使用机械做的功等于不用机械直接做的功。在斜面上，用力小要以移动距离长为代价：$Fs = Gh$。

这节课用这个原理分析光滑斜面，求实际斜面上的摩擦力，并找出藏在螺丝钉、劈和盘山公路中的斜面。`,
  ),
  knowledgePoints: [smoothSlope, frictionOnSlope, usesOfSlopes],
};

// Wheel and axle

/** windlasses are a device, the radius of its wheel and of its axle in cm, the load on the axle in N, and what is asked. */
const windlasses = [
  { what: t("a well windlass", "井上的辘轳"), R: 50, r: 10, G: 200, ask: "F" },
  { what: t("a doorknob", "门把手"), R: 3, r: "0.6", G: 20, ask: "F" },
  { what: t("a capstan on a ship", "船上的绞盘"), R: 100, r: 20, G: 1500, ask: "G" },
  { what: t("a screwdriver", "螺丝刀"), R: 2, r: "0.4", G: 30, ask: "F" },
  { what: t("a steering wheel", "汽车方向盘"), R: 20, r: 4, G: 150, ask: "G" },
  { what: t("a winch", "绞车"), R: 40, r: 8, G: 500, ask: "F" },
  { what: t("a tap handle", "水龙头的手柄"), R: 4, r: 1, G: 12, ask: "G" },
  { what: t("a well windlass", "井上的辘轳"), R: 60, r: 15, G: 240, ask: "r" },
  { what: t("a crank on a hand drill", "手摇钻的曲柄"), R: 12, r: 3, G: 80, ask: "F" },
  { what: t("a winch", "绞车"), R: 30, r: 5, G: 600, ask: "r" },
  { what: t("a capstan on a ship", "船上的绞盘"), R: 120, r: 15, G: 2400, ask: "F" },
  { what: t("a pencil sharpener crank", "卷笔刀的摇柄"), R: 5, r: 1, G: 25, ask: "G" },
] as const;

const wheelAxleForce: KnowledgePointDef = {
  id: "force-on-a-wheel-and-axle-middle",
  title: t("The forces on a wheel and axle", "轮轴的力"),
  explanation: t(
    `A **wheel and axle** is a large wheel fixed to a small axle that turn together. It is a lever that keeps turning: the pivot is the shared centre, the wheel's radius $R$ and the axle's radius $r$ are the two moment arms. Ignoring friction,

$$F_1 R = F_2 r,$$

where $F_1$ acts on the rim of the wheel and $F_2$ on the axle. A force on the wheel lifts a load on the axle $\\frac{R}{r}$ times as large.

> **Watch out.** Use **radii**, not diameters, or both diameters: the ratio is the same, but do not mix one with the other.`,
    `**轮轴**由一个大轮和一个小轴固定在一起、绕同一轴线转动构成。它是一种可以连续转动的杠杆：支点在共同的中心，轮半径 $R$ 和轴半径 $r$ 是两个力臂。不计摩擦，

$$F_1 R = F_2 r,$$

其中 $F_1$ 作用在轮缘上，$F_2$ 作用在轴上。作用在轮上的力能拉起轴上 $\\frac{R}{r}$ 倍的重物。

> **注意。** 要用**半径**，或者都用直径：比值相同，但不能一个用半径一个用直径。`,
  ),
  generate(rng) {
    const c = rng.cycle(windlasses);
    const [R, r, G] = [n(c.R), n(c.r), n(c.G)];
    const F = G.mul(r).div(R);
    const head = (en: string, zh: string) =>
      t(
        `${cap(c.what.en)} has a wheel (or handle) of radius $${qty(R, "cm")}$ ${en}`,
        `${c.what["zh-CN"]}的轮（或手柄）半径为 $${qty(R, "cm")}$，${zh}`,
      );
    if (c.ask === "F") {
      const h = head(`and an axle of radius $${qty(r, "cm")}$.`, `轴半径为 $${qty(r, "cm")}$。`);
      return quantityProblem({
        prompt: t(
          `${h.en} A load on the axle exerts a force of $${qty(G, "N")}$. Ignoring friction, what force on the rim of the wheel balances it?`,
          `${h["zh-CN"]}轴上的阻力为 $${qty(G, "N")}$。不计摩擦，作用在轮缘上多大的力能与它平衡？`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          {
            value: G.mul(R).div(r),
            why: t(
              "A force on the large wheel is the smaller one: $F_1 = \\frac{F_2 r}{R}$.",
              "作用在大轮上的力是较小的那个：$F_1 = \\frac{F_2 r}{R}$。",
            ),
          },
          { value: G, why: t("The wheel and axle is a lever; with $R > r$ it saves force.", "轮轴是杠杆，$R > r$ 时省力。") },
        ],
        solution: withCheck(
          t(
            `$F_1 R = F_2 r$, so $F_1 = \\frac{F_2 r}{R} = \\frac{${show(G)} \\times ${show(r)}}{${show(R)}} ${approx(F)} ${qty(F, "N")}$.`,
            `$F_1 R = F_2 r$，所以 $F_1 = \\frac{F_2 r}{R} = \\frac{${show(G)} \\times ${show(r)}}{${show(R)}} ${approx(F)} ${qty(F, "N")}$。`,
          ),
          t(
            `The force is $\\frac{r}{R} = \\frac{1}{${show(R.div(r))}}$ of the load, as a wheel ${show(R.div(r))} times the axle gives. ✓`,
            `力是阻力的 $\\frac{r}{R} = \\frac{1}{${show(R.div(r))}}$，与轮半径是轴半径的 ${show(R.div(r))} 倍相符。✓`,
          ),
        ),
      });
    }
    if (c.ask === "G") {
      const h = head(`and an axle of radius $${qty(r, "cm")}$.`, `轴半径为 $${qty(r, "cm")}$。`);
      return quantityProblem({
        prompt: t(
          `${h.en} A force of $${qty(F, "N")}$ is applied to the rim of the wheel. Ignoring friction, what force can it overcome at the axle?`,
          `${h["zh-CN"]}在轮缘上施加 $${qty(F, "N")}$ 的力。不计摩擦，它能在轴上克服多大的阻力？`,
        ),
        answer: G,
        unit: "N",
        mistakes: [
          {
            value: F.mul(r).div(R),
            why: t("The axle's force is the larger one: $F_2 = \\frac{F_1 R}{r}$.", "轴上的力是较大的那个：$F_2 = \\frac{F_1 R}{r}$。"),
          },
          {
            value: F.mul(R).div(r).mul(R).div(r),
            why: t("The forces are in the ratio of the radii, not of their squares.", "力之比等于半径之比，不是半径平方之比。"),
          },
        ],
        solution: withCheck(
          t(
            `$F_1 R = F_2 r$, so $F_2 = \\frac{F_1 R}{r} = \\frac{${show(F)} \\times ${show(R)}}{${show(r)}} = ${qty(G, "N")}$.`,
            `$F_1 R = F_2 r$，所以 $F_2 = \\frac{F_1 R}{r} = \\frac{${show(F)} \\times ${show(R)}}{${show(r)}} = ${qty(G, "N")}$。`,
          ),
          t(
            `Moments: $${show(F)} \\times ${show(R)} = ${show(G)} \\times ${show(r)} = ${show(F.mul(R))}$. ✓`,
            `力矩：$${show(F)} \\times ${show(R)} = ${show(G)} \\times ${show(r)} = ${show(F.mul(R))}$。✓`,
          ),
        ),
      });
    }
    const h = head(`and a rope wound round its axle.`, `绳子绕在它的轴上。`);
    return quantityProblem({
      prompt: t(
        `${h.en} A force of $${qty(F, "N")}$ on the rim balances a load of $${qty(G, "N")}$ on the rope. Ignoring friction, what is the radius of the axle?`,
        `${h["zh-CN"]}在轮缘上用 $${qty(F, "N")}$ 的力，恰好拉住绳上 $${qty(G, "N")}$ 的重物。不计摩擦，轴的半径是多少？`,
      ),
      answer: r,
      unit: "cm",
      mistakes: [
        {
          value: G.mul(R).div(F),
          why: t("The axle is the smaller radius: $r = \\frac{F_1 R}{F_2}$.", "轴是较小的半径：$r = \\frac{F_1 R}{F_2}$。"),
        },
        { value: R.div(n(2)), why: t("Use the balance of moments, $F_1 R = F_2 r$.", "要用力矩平衡 $F_1 R = F_2 r$。") },
      ],
      solution: withCheck(
        t(
          `$F_1 R = F_2 r$, so $r = \\frac{F_1 R}{F_2} = \\frac{${show(F)} \\times ${show(R)}}{${show(G)}} = ${qty(r, "cm")}$.`,
          `$F_1 R = F_2 r$，所以 $r = \\frac{F_1 R}{F_2} = \\frac{${show(F)} \\times ${show(R)}}{${show(G)}} = ${qty(r, "cm")}$。`,
        ),
        t(
          `$${show(G)} \\times ${show(r)} = ${show(F)} \\times ${show(R)}$, and the axle is smaller than the wheel. ✓`,
          `$${show(G)} \\times ${show(r)} = ${show(F)} \\times ${show(R)}$，轴比轮小。✓`,
        ),
      ),
    });
  },
};

const wheelOrAxleCats = {
  wheel: {
    name: t("The force acts on the wheel: it saves force", "动力作用在轮上：省力"),
    not: t(
      "Here the driving force acts on the small axle, and the large wheel moves faster and farther.",
      "这里动力作用在小轴上，大轮转得更快、走得更远。",
    ),
  },
  axle: {
    name: t("The force acts on the axle: it saves distance", "动力作用在轴上：省距离"),
    not: t(
      "Here the hand turns the large wheel or handle, to turn a stiff axle with less force.",
      "这里是手转动大轮或手柄，用较小的力转动较紧的轴。",
    ),
  },
} as const;

const wheelOrAxleCases: readonly Case<keyof typeof wheelOrAxleCats>[] = [
  {
    q: t(
      "A doorknob is turned by hand to draw back the latch. Where does the driving force act, and what is gained?",
      "用手转动门把手打开门锁。动力作用在哪里，有什么好处？",
    ),
    k: "wheel",
    reason: t(
      "The hand turns the large knob (the wheel), which turns the thin spindle: **force on the wheel, saving force**.",
      "手转动粗大的把手（轮），带动细的转轴：**动力作用在轮上，省力**。",
    ),
  },
  {
    q: t(
      "A screwdriver turns a tight screw. Where does the driving force act, and what is gained?",
      "用螺丝刀拧紧螺丝。动力作用在哪里，有什么好处？",
    ),
    k: "wheel",
    reason: t(
      "The thick handle is the wheel and the thin blade the axle: **force on the wheel, saving force**.",
      "粗的手柄是轮，细的刀杆是轴：**动力作用在轮上，省力**。",
    ),
  },
  {
    q: t(
      "A driver turns a car's steering wheel. Where does the driving force act, and what is gained?",
      "司机转动汽车方向盘。动力作用在哪里，有什么好处？",
    ),
    k: "wheel",
    reason: t(
      "The hands turn the large wheel, which turns the steering shaft: **force on the wheel, saving force**.",
      "双手转动大方向盘，带动转向轴：**动力作用在轮上，省力**。",
    ),
  },
  {
    q: t(
      "A tap is opened by turning its handle. Where does the driving force act, and what is gained?",
      "转动手柄打开水龙头。动力作用在哪里，有什么好处？",
    ),
    k: "wheel",
    reason: t(
      "The handle sweeps a large circle round the thin valve stem: **force on the wheel, saving force**.",
      "手柄绕细阀杆转一个大圈：**动力作用在轮上，省力**。",
    ),
  },
  {
    q: t(
      "A bucket is raised from a well by turning the crank of a windlass. Where does the driving force act, and what is gained?",
      "转动辘轳的摇把从井里提水。动力作用在哪里，有什么好处？",
    ),
    k: "wheel",
    reason: t(
      "The crank sweeps a large circle; the rope winds on the thin drum: **force on the wheel, saving force**.",
      "摇把转大圈，绳子绕在细辘轳上：**动力作用在轮上，省力**。",
    ),
  },
  {
    q: t(
      "A pencil sharpener is worked by turning its crank. Where does the driving force act, and what is gained?",
      "转动卷笔刀的摇柄削铅笔。动力作用在哪里，有什么好处？",
    ),
    k: "wheel",
    reason: t(
      "The crank is the wheel, turning the cutter on its axle: **force on the wheel, saving force**.",
      "摇柄是轮，带动轴上的刀具：**动力作用在轮上，省力**。",
    ),
  },
  {
    q: t(
      "The chain of a bicycle turns a small sprocket fixed to the hub of the back wheel. Where does the driving force act, and what is gained?",
      "自行车链条带动固定在后轮轴上的小齿轮。动力作用在哪里，有什么好处？",
    ),
    k: "axle",
    reason: t(
      "The chain pulls at the small radius of the hub, and the rim moves far and fast: **force on the axle, saving distance**.",
      "链条在半径小的轮轴处用力，车轮边缘转得又快又远：**动力作用在轴上，省距离**。",
    ),
  },
  {
    q: t(
      "An electric fan's motor turns the shaft at the centre of the blades. Where does the driving force act, and what is gained?",
      "电风扇的电动机带动扇叶中心的转轴。动力作用在哪里，有什么好处？",
    ),
    k: "axle",
    reason: t(
      "The motor drives the axle and the blade tips sweep a large circle fast: **force on the axle, saving distance**.",
      "电动机驱动轴，扇叶尖端快速扫过大圆：**动力作用在轴上，省距离**。",
    ),
  },
  {
    q: t(
      "A car's engine turns the axle, which turns the road wheels. Where does the driving force act, and what is gained?",
      "汽车发动机带动车轴，车轴带动车轮。动力作用在哪里，有什么好处？",
    ),
    k: "axle",
    reason: t(
      "The engine drives the axle; the large wheels cover more ground each turn: **force on the axle, saving distance**.",
      "发动机驱动车轴，大车轮每转一圈前进得更远：**动力作用在轴上，省距离**。",
    ),
  },
  {
    q: t(
      "A potter turns a heavy wheel by pushing a small pedal crank near its shaft. Where does the driving force act, and what is gained?",
      "陶工踩动转轴附近的小曲柄，带动沉重的陶轮旋转。动力作用在哪里，有什么好处？",
    ),
    k: "axle",
    reason: t(
      "The foot drives near the shaft and the rim of the wheel moves far: **force on the axle, saving distance**.",
      "脚在靠近转轴处用力，陶轮边缘转得很远：**动力作用在轴上，省距离**。",
    ),
  },
  {
    q: t(
      "In a food mixer, a motor turns a thin shaft and the beaters at its end whirl in wide circles. Where does the driving force act, and what is gained?",
      "搅拌机中，电动机带动细轴，轴端的搅拌头转出大圈。动力作用在哪里，有什么好处？",
    ),
    k: "axle",
    reason: t(
      "The motor drives the thin axle; the beaters' tips move fast: **force on the axle, saving distance**.",
      "电动机驱动细轴，搅拌头边缘转得快：**动力作用在轴上，省距离**。",
    ),
  },
  {
    q: t(
      "A sailor heaves an anchor by pushing the long bars of a capstan round. Where does the driving force act, and what is gained?",
      "水手推动绞盘的长杆收起船锚。动力作用在哪里，有什么好处？",
    ),
    k: "wheel",
    reason: t(
      "The long bars are the wheel; the cable winds on the drum: **force on the wheel, saving force**.",
      "长杆相当于轮，缆绳绕在鼓轮上：**动力作用在轮上，省力**。",
    ),
  },
];

const wheelOrAxle: KnowledgePointDef = {
  id: "wheel-or-axle-middle",
  title: t("Force on the wheel or on the axle", "动力作用在轮上还是轴上"),
  explanation: t(
    `A wheel and axle can be used two ways:

- **driving force on the wheel**, load on the axle: since $R > r$, it **saves force** but costs distance. Doorknobs, screwdrivers, steering wheels, taps and windlasses work this way.
- **driving force on the axle**, load on the wheel: it **costs force** but saves distance, so the rim moves far and fast. The back wheel of a bicycle, a fan and a car's wheels work this way.

> **Watch out.** Find which part the **driving force** turns. Your hand on the large part saves force; a motor or chain on the small part gains speed.`,
    `轮轴有两种用法：

- **动力作用在轮上**，阻力在轴上：因为 $R > r$，**省力**但费距离。门把手、螺丝刀、方向盘、水龙头和辘轳都是这样。
- **动力作用在轴上**，阻力在轮上：**费力**但省距离，轮缘转得又远又快。自行车后轮、电风扇和汽车车轮都是这样。

> **注意。** 先找出**动力**转动的是哪一部分。手作用在大的部分上是省力；电动机或链条作用在小的部分上是为了得到速度。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      wheelOrAxleCats,
      wheelOrAxleCases,
      t(
        "Find the part the driving force turns: the large wheel (saves force) or the small axle (saves distance).",
        "找出动力转动的部分：大轮（省力）还是小轴（省距离）。",
      ),
    ),
};

/** cranks are the radius of a crank and of an axle in cm, a number of turns or a rope length, and what is asked. */
const cranks = [
  { R: 50, r: 10, x: 2, ask: "rope" },
  { R: 40, r: 8, x: 3, ask: "hand" },
  { R: 60, r: 12, x: 5, ask: "rope" },
  { R: 30, r: 6, x: "1.5", ask: "hand" },
  { R: 45, r: 9, x: 4, ask: "rope" },
  { R: 50, r: 10, x: "2.5", ask: "hand" },
  { R: 36, r: 12, x: 6, ask: "rope" },
  { R: 80, r: 16, x: 2, ask: "hand" },
  { R: 48, r: 8, x: 3, ask: "rope" },
  { R: 60, r: 15, x: 4, ask: "hand" },
  { R: 35, r: 7, x: 10, ask: "rope" },
  { R: 40, r: 10, x: 5, ask: "hand" },
] as const;

const wheelAxleDistance: KnowledgePointDef = {
  id: "distance-on-a-wheel-and-axle-middle",
  title: t("Distances on a wheel and axle", "轮轴上移动的距离"),
  explanation: t(
    `The wheel and the axle turn together, so in each turn the rim of the wheel moves $2\\pi R$ and a rope on the axle winds in $2\\pi r$. The distances are in the ratio of the radii:

$$\\frac{s_{\\text{wheel}}}{s_{\\text{axle}}} = \\frac{R}{r}.$$

Ignoring friction, $F_1 s_{\\text{wheel}} = F_2 s_{\\text{axle}}$: the force saved on the wheel is paid for in distance, and the work is the same.

> **Watch out.** The ratio of the **distances** is $\\frac{R}{r}$, the inverse of the ratio of the forces. The wheel's rim moves the farther.`,
    `轮和轴一起转动，每转一圈，轮缘移动 $2\\pi R$，绕在轴上的绳子收进 $2\\pi r$。移动距离之比等于半径之比：

$$\\frac{s_{\\text{轮}}}{s_{\\text{轴}}} = \\frac{R}{r}.$$

不计摩擦，$F_1 s_{\\text{轮}} = F_2 s_{\\text{轴}}$：在轮上省的力要用距离来补偿，做的功相同。

> **注意。** **距离**之比是 $\\frac{R}{r}$，正好是力之比的倒数。轮缘移动的距离更长。`,
  ),
  generate(rng) {
    const c = rng.cycle(cranks);
    const [R, r, x] = [n(c.R), n(c.r), n(c.x)];
    const k = R.div(r);
    if (c.ask === "rope") {
      const handM = x;
      const rope = handM.mul(r).div(R);
      return quantityProblem({
        prompt: t(
          `A windlass has a crank of radius $${qty(R, "cm")}$ and a drum of radius $${qty(r, "cm")}$ on which the rope winds. The hand on the crank moves $${qty(handM, "m")}$ around its circle. How far does the bucket rise?`,
          `辘轳的摇把半径为 $${qty(R, "cm")}$，绕绳的轴半径为 $${qty(r, "cm")}$。手握摇把转动，沿圆周移动了 $${qty(handM, "m")}$。水桶上升了多少？`,
        ),
        answer: rope,
        unit: "m",
        mistakes: [
          {
            value: handM.mul(R).div(r),
            why: t("The rope on the small drum moves less than the hand, not more.", "小轴上的绳子移动得比手少，而不是多。"),
          },
          {
            value: handM,
            why: t("The drum is smaller than the crank, so the rope moves less than the hand.", "轴比摇把小，绳子移动的距离比手少。"),
          },
        ],
        solution: withCheck(
          t(
            `The hand and the rope turn through the same angle, so their distances are in the ratio of the radii: $h = s\\,\\frac{r}{R} = ${show(handM)} \\times \\frac{${show(r)}}{${show(R)}} ${approx(rope)} ${qty(rope, "m")}$.`,
            `手和绳子转过同样的角度，移动距离之比等于半径之比：$h = s\\,\\frac{r}{R} = ${show(handM)} \\times \\frac{${show(r)}}{${show(R)}} ${approx(rope)} ${qty(rope, "m")}$。`,
          ),
          t(
            `The hand moves $${show(k)}$ times as far as the bucket, the ratio $\\frac{R}{r}$. ✓`,
            `手移动的距离是水桶的 $${show(k)}$ 倍，正是 $\\frac{R}{r}$。✓`,
          ),
        ),
      });
    }
    const hand = x.mul(k);
    return quantityProblem({
      prompt: t(
        `A winch has a handle of radius $${qty(R, "cm")}$ and a drum of radius $${qty(r, "cm")}$. To raise a load $${qty(x, "m")}$, how far must the hand on the handle move around its circle?`,
        `绞车手柄的半径为 $${qty(R, "cm")}$，卷筒的半径为 $${qty(r, "cm")}$。要把重物提升 $${qty(x, "m")}$，手握手柄沿圆周要移动多远？`,
      ),
      answer: hand,
      unit: "m",
      mistakes: [
        {
          value: x.mul(r).div(R),
          why: t("The hand on the large handle moves farther than the load, not less.", "手在大手柄上移动的距离比重物多，而不是少。"),
        },
        {
          value: x,
          why: t(
            "Saving force on the handle costs distance: the hand moves $\\frac{R}{r}$ times as far.",
            "在手柄上省力要费距离：手移动的距离是重物的 $\\frac{R}{r}$ 倍。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The distances are in the ratio of the radii: $s = h\\,\\frac{R}{r} = ${show(x)} \\times \\frac{${show(R)}}{${show(r)}} = ${qty(hand, "m")}$.`,
          `移动距离之比等于半径之比：$s = h\\,\\frac{R}{r} = ${show(x)} \\times \\frac{${show(R)}}{${show(r)}} = ${qty(hand, "m")}$。`,
        ),
        t(
          `The force on the handle is $\\frac{1}{${show(k)}}$ of the load and the distance $${show(k)}$ times, so the work is unchanged. ✓`,
          `手柄上的力是重物的 $\\frac{1}{${show(k)}}$，距离是 $${show(k)}$ 倍，所以做功不变。✓`,
        ),
      ),
    });
  },
};

/** wheelAndAxle teaches the wheel and axle: its forces, its two uses, and its distances. */
export const wheelAndAxle: TopicDef = {
  id: "wheel-and-axle-middle",
  title: t("Wheel and Axle", "轮轴"),
  summary: t(
    "Balance the forces on a wheel and axle by its radii, tell whether the driving force acts on the wheel or the axle, and relate the distances moved.",
    "由半径求轮轴上的平衡力，判断动力作用在轮上还是轴上，求轮和轴移动距离的关系。",
  ),
  strand: "mechanics",
  prerequisites: ["levers-middle"],
  encompasses: [],
  intro: t(
    `A doorknob, a screwdriver, a steering wheel and the old windlass over a well all hide the same machine: a large wheel fixed to a small axle.

It is a lever that can turn round and round. The pivot is the common centre and the two radii are the moment arms, so a small force on the wheel can turn a stiff axle.

Turn the idea round, drive the axle and let the wheel run free, and you gain speed instead of force, as on a bicycle.`,
    `门把手、螺丝刀、方向盘和井上的辘轳都藏着同一种机械：一个大轮固定在一根小轴上。

它是一种可以连续转动的杠杆：支点在共同的中心，两个半径就是力臂，所以作用在轮上的小力能转动很紧的轴。

反过来，驱动轴而让轮自由转动，得到的就是速度而不是力，自行车就是这样。`,
  ),
  knowledgePoints: [wheelAxleForce, wheelOrAxle, wheelAxleDistance],
};

// Pulley blocks pulling along the ground

/** groundPulls are the number of strands on the moving pulley, the friction on the load in N, and what is asked. */
const groundPulls = [
  { n: 2, f: 300, ask: "F" },
  { n: 3, f: 450, ask: "f" },
  { n: 2, f: 240, ask: "f" },
  { n: 3, f: 600, ask: "F" },
  { n: 4, f: 800, ask: "f" },
  { n: 2, f: 500, ask: "F" },
  { n: 3, f: 360, ask: "f" },
  { n: 4, f: 1200, ask: "F" },
  { n: 2, f: 180, ask: "f" },
  { n: 3, f: 900, ask: "F" },
  { n: 4, f: 640, ask: "f" },
  { n: 5, f: 1000, ask: "F" },
] as const;

const strandsEn = (k: number) => `${k} strands of the rope pull on the moving pulley attached to the load`;
const strandsZh = (k: number) => `与物体相连的动滑轮上有 ${k} 段绳子`;

const groundPull: KnowledgePointDef = {
  id: "pulling-along-the-ground-middle",
  title: t("A pulley block pulling a load along the ground", "用滑轮组水平拉物体"),
  explanation: t(
    `A pulley block can drag a load **sideways** along the ground. Then the rope does not hold up the load's weight; it overcomes the **friction** $f$ between the load and the ground. When the load moves steadily, the $n$ strands on the moving pulley share the friction:

$$F = \\frac{f}{n}\\quad(\\text{ignoring the pulleys' friction}).$$

The free end moves $n$ times as far as the load: $s = n\\,s_{\\text{load}}$.

> **Watch out.** For a horizontal pull, the load's **weight does not enter**: the useful force is the friction, not $G$.`,
    `滑轮组也可以沿地面**水平**拖动物体。这时绳子不承担物体的重力，而是克服物体与地面间的**摩擦力** $f$。物体匀速运动时，动滑轮上的 $n$ 段绳子共同承担摩擦力：

$$F = \\frac{f}{n}\\quad(\\text{不计滑轮的摩擦}).$$

绳子自由端移动的距离是物体的 $n$ 倍：$s = n\\,s_{\\text{物}}$。

> **注意。** 水平拉动时，物体的**重力不参与计算**：有用的力是摩擦力，不是 $G$。`,
  ),
  generate(rng) {
    const c = rng.cycle(groundPulls);
    const [k, f] = [n(c.n), n(c.f)];
    const F = f.div(k);
    const G = f.mul(n(5));
    if (c.ask === "F") {
      return quantityProblem({
        prompt: t(
          `A pulley block drags a crate of weight $${qty(G, "N")}$ at steady speed along level ground; ${strandsEn(c.n)}. The friction on the crate is $${qty(f, "N")}$. Ignoring the pulleys' weight and friction, what is the pull on the free end?`,
          `用滑轮组沿水平地面匀速拖动重 $${qty(G, "N")}$ 的木箱，${strandsZh(c.n)}。木箱受到的摩擦力为 $${qty(f, "N")}$。不计滑轮重和摩擦，绳子自由端的拉力多大？`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          {
            value: G.div(k),
            why: t(
              "The rope overcomes friction, not the weight, when the load moves along the ground.",
              "物体沿地面移动时，绳子克服的是摩擦力，不是重力。",
            ),
          },
          { value: f, why: t("The $n$ strands share the friction: divide by $n$.", "$n$ 段绳子共同承担摩擦力，要除以 $n$。") },
          {
            value: f.mul(k),
            why: t("A pulley block saves force: the pull is $\\frac{f}{n}$, not $nf$.", "滑轮组省力：拉力是 $\\frac{f}{n}$，不是 $nf$。"),
          },
        ],
        solution: withCheck(
          t(
            `The crate moves steadily, so the rope pulls it with $f = ${qty(f, "N")}$, shared by $${c.n}$ strands: $F = \\frac{f}{n} = \\frac{${show(f)}}{${c.n}} ${approx(F)} ${qty(F, "N")}$. The weight is balanced by the ground and plays no part.`,
            `木箱匀速运动，绳子对它的拉力等于 $f = ${qty(f, "N")}$，由 $${c.n}$ 段绳子承担：$F = \\frac{f}{n} = \\frac{${show(f)}}{${c.n}} ${approx(F)} ${qty(F, "N")}$。重力由地面支持，不参与计算。`,
          ),
          t(
            `$${c.n} \\times ${show(F)} ${approx(F.mul(k))} ${show(f)}\\ \\mathrm{N}$, the friction. ✓`,
            `$${c.n} \\times ${show(F)} ${approx(F.mul(k))} ${show(f)}\\ \\mathrm{N}$，正是摩擦力。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `A pulley block drags a load at steady speed along level ground; ${strandsEn(c.n)}. The pull on the free end is $${qty(F, "N")}$. Ignoring the pulleys' weight and friction, how large is the friction between the load and the ground?`,
        `用滑轮组沿水平地面匀速拖动物体，${strandsZh(c.n)}，绳子自由端的拉力为 $${qty(F, "N")}$。不计滑轮重和摩擦，物体与地面间的摩擦力多大？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        {
          value: F,
          why: t(
            "Each of the $n$ strands pulls with $F$, so the load is pulled with $nF$.",
            "$n$ 段绳子各以 $F$ 拉动，物体受到的拉力为 $nF$。",
          ),
        },
        { value: F.div(k), why: t("Multiply by $n$: the strands add up on the load.", "要乘以 $n$：各段绳子的拉力叠加在物体上。") },
      ],
      solution: withCheck(
        t(
          `Steady motion means the strands' total pull balances the friction: $f = nF = ${c.n} \\times ${show(F)} = ${qty(f, "N")}$.`,
          `匀速运动说明各段绳子的总拉力与摩擦力平衡：$f = nF = ${c.n} \\times ${show(F)} = ${qty(f, "N")}$。`,
        ),
        t(
          `$\\frac{${show(f)}}{${c.n}} = ${show(F)}\\ \\mathrm{N}$, the pull on the free end. ✓`,
          `$\\frac{${show(f)}}{${c.n}} = ${show(F)}\\ \\mathrm{N}$，正是自由端的拉力。✓`,
        ),
      ),
    });
  },
};

/** groundEffs are strands, friction on the load in N, pull on the free end in N, and what is asked. */
const groundEffs = [
  { n: 2, f: 320, F: 200, ask: "eta" },
  { n: 3, f: 540, F: 225, ask: "eta" },
  { n: 2, f: 480, F: 300, ask: "F" },
  { n: 3, f: 720, F: 300, ask: "eta" },
  { n: 4, f: 960, F: 300, ask: "F" },
  { n: 2, f: 270, F: 180, ask: "eta" },
  { n: 3, f: 420, F: 175, ask: "F" },
  { n: 4, f: 600, F: 200, ask: "eta" },
  { n: 2, f: 340, F: 200, ask: "F" },
  { n: 3, f: 810, F: 300, ask: "eta" },
  { n: 4, f: 1120, F: 350, ask: "F" },
  { n: 3, f: 630, F: 250, ask: "eta" },
] as const;

const groundEff: KnowledgePointDef = {
  id: "efficiency-of-a-horizontal-pull-middle",
  title: t("Efficiency of a horizontal pull", "水平拉动时的机械效率"),
  explanation: t(
    `When a pulley block drags a load a distance $s_{\\text{load}}$ along the ground:

- the **useful work** is done against the friction: $W_{\\text{useful}} = f\\,s_{\\text{load}}$;
- the **total work** is done by the pull: $W_{\\text{total}} = F\\,s = F\\,n\\,s_{\\text{load}}$.

So

$$\\eta = \\frac{f\\,s_{\\text{load}}}{F\\,n\\,s_{\\text{load}}} = \\frac{f}{nF}.$$

> **Watch out.** The useful work here is $f s_{\\text{load}}$, not $G h$: the load is not raised at all.`,
    `用滑轮组沿地面把物体拖动 $s_{\\text{物}}$ 时：

- **有用功**是克服摩擦力做的功：$W_{\\text{有}} = f\\,s_{\\text{物}}$；
- **总功**是拉力做的功：$W_{\\text{总}} = F\\,s = F\\,n\\,s_{\\text{物}}$。

所以

$$\\eta = \\frac{f\\,s_{\\text{物}}}{F\\,n\\,s_{\\text{物}}} = \\frac{f}{nF}.$$

> **注意。** 这里的有用功是 $f s_{\\text{物}}$，不是 $G h$：物体根本没有被提高。`,
  ),
  generate(rng) {
    const c = rng.cycle(groundEffs);
    const [k, f, F] = [n(c.n), n(c.f), n(c.F)];
    const eta = f.div(k.mul(F));
    const pct = eta.mul(n(100));
    if (c.ask === "eta") {
      return quantityProblem({
        prompt: t(
          `A pulley block drags a load at steady speed along level ground; ${strandsEn(c.n)}. The friction on the load is $${qty(f, "N")}$ and the pull on the free end is $${qty(F, "N")}$. What is the efficiency of the pulley block, in percent?`,
          `用滑轮组沿水平地面匀速拖动物体，${strandsZh(c.n)}。物体受到的摩擦力为 $${qty(f, "N")}$，绳子自由端的拉力为 $${qty(F, "N")}$。滑轮组的机械效率是百分之多少？`,
        ),
        answer: pct,
        unit: "%",
        sigFigs: 3,
        mistakes: [
          {
            value: F.mul(k).div(f).mul(n(100)),
            why: t("Upside down: useful work over total work, $\\frac{f}{nF}$.", "颠倒了：有用功除以总功，$\\frac{f}{nF}$。"),
          },
          {
            value: f.div(F).mul(n(100)),
            why: t(
              "The free end moves $n$ times as far, so the total work is $nF\\,s_{\\text{load}}$.",
              "自由端移动的距离是物体的 $n$ 倍，总功为 $nF\\,s_{\\text{物}}$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `Useful work per metre of the load: $${show(f)}\\ \\mathrm{J}$; total work: $${c.n} \\times ${show(F)} = ${show(k.mul(F))}\\ \\mathrm{J}$. So $\\eta = \\frac{f}{nF} = \\frac{${show(f)}}{${show(k.mul(F))}} ${approx(pct, 3)} ${show(pct, 3)}\\%$.`,
            `物体每移动 1 m，有用功为 $${show(f)}\\ \\mathrm{J}$，总功为 $${c.n} \\times ${show(F)} = ${show(k.mul(F))}\\ \\mathrm{J}$。所以 $\\eta = \\frac{f}{nF} = \\frac{${show(f)}}{${show(k.mul(F))}} ${approx(pct, 3)} ${show(pct, 3)}\\%$。`,
          ),
          t(
            `It is below $100\\%$, and without the pulleys' friction the pull would be $\\frac{${show(f)}}{${c.n}} ${approx(f.div(k))} ${show(f.div(k))}\\ \\mathrm{N}$, less than $${show(F)}\\ \\mathrm{N}$. ✓`,
            `结果小于 $100\\%$；若无滑轮摩擦，拉力应为 $\\frac{${show(f)}}{${c.n}} ${approx(f.div(k))} ${show(f.div(k))}\\ \\mathrm{N}$，小于 $${show(F)}\\ \\mathrm{N}$。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `A pulley block of efficiency $${show(pct, 3)}\\%$ drags a load at steady speed along level ground; ${strandsEn(c.n)}. The friction on the load is $${qty(f, "N")}$. What pull on the free end is needed?`,
        `机械效率为 $${show(pct, 3)}\\%$ 的滑轮组沿水平地面匀速拖动物体，${strandsZh(c.n)}。物体受到的摩擦力为 $${qty(f, "N")}$。绳子自由端需要多大的拉力？`,
      ),
      answer: F,
      unit: "N",
      sigFigs: 3,
      mistakes: [
        {
          value: f.div(k),
          why: t(
            "That ignores the losses; divide by the efficiency too: $F = \\frac{f}{n\\eta}$.",
            "那没有考虑损耗，还要除以效率：$F = \\frac{f}{n\\eta}$。",
          ),
        },
        {
          value: f.mul(eta).div(k),
          why: t("A real block needs more pull, not less: divide by $\\eta$.", "实际滑轮组需要的拉力更大，不是更小：要除以 $\\eta$。"),
        },
      ],
      solution: withCheck(
        t(
          `From $\\eta = \\frac{f}{nF}$, $F = \\frac{f}{n\\eta} = \\frac{${show(f)}}{${c.n} \\times ${show(eta, 3)}} ${approx(F, 3)} ${qty(F, "N", 3)}$.`,
          `由 $\\eta = \\frac{f}{nF}$ 得 $F = \\frac{f}{n\\eta} = \\frac{${show(f)}}{${c.n} \\times ${show(eta, 3)}} ${approx(F, 3)} ${qty(F, "N", 3)}$。`,
        ),
        t(
          `$\\frac{${show(f)}}{${c.n} \\times ${show(F)}} ${approx(pct, 3)} ${show(pct, 3)}\\%$, the efficiency given. ✓`,
          `$\\frac{${show(f)}}{${c.n} \\times ${show(F)}} ${approx(pct, 3)} ${show(pct, 3)}\\%$，正是给出的效率。✓`,
        ),
      ),
    });
  },
};

/** ropeSpeeds are strands, the pull on the free end in N, the load's speed in m/s, and what is asked. */
const ropeSpeeds = [
  { n: 2, F: 150, v: "0.5", ask: "v" },
  { n: 3, F: 200, v: "0.2", ask: "P" },
  { n: 2, F: 250, v: "0.4", ask: "P" },
  { n: 3, F: 120, v: "0.5", ask: "v" },
  { n: 4, F: 100, v: "0.3", ask: "P" },
  { n: 2, F: 300, v: "0.1", ask: "v" },
  { n: 3, F: 400, v: "0.1", ask: "P" },
  { n: 4, F: 50, v: "0.25", ask: "v" },
  { n: 2, F: 180, v: "0.6", ask: "P" },
  { n: 3, F: 160, v: "0.4", ask: "v" },
  { n: 4, F: 250, v: "0.2", ask: "P" },
  { n: 5, F: 80, v: "0.2", ask: "v" },
] as const;

const ropeSpeed: KnowledgePointDef = {
  id: "rope-speed-and-power-middle",
  title: t("Rope speed and power of a pulley block", "滑轮组的绳速与功率"),
  explanation: t(
    `In the same time, the free end of the rope moves $n$ times as far as the load, so it also moves $n$ times as fast:

$$v_{\\text{rope}} = n\\,v_{\\text{load}}.$$

The power of the pull is the force times the speed of **its own** point of action, the free end:

$$P = F\\,v_{\\text{rope}} = F\\,n\\,v_{\\text{load}}.$$

> **Watch out.** Multiply the pull $F$ by the **rope's** speed, not the load's: $F v_{\\text{load}}$ gives only a fraction of the power.`,
    `同一时间内，绳子自由端移动的距离是物体的 $n$ 倍，所以速度也是 $n$ 倍：

$$v_{\\text{绳}} = n\\,v_{\\text{物}}.$$

拉力的功率等于拉力乘以**它自己**的作用点，即自由端的速度：

$$P = F\\,v_{\\text{绳}} = F\\,n\\,v_{\\text{物}}.$$

> **注意。** 拉力 $F$ 要乘以**绳子**的速度，不是物体的速度：$F v_{\\text{物}}$ 只得到功率的一部分。`,
  ),
  generate(rng) {
    const c = rng.cycle(ropeSpeeds);
    const [k, F, v] = [n(c.n), n(c.F), n(c.v)];
    const vr = k.mul(v);
    const P = F.mul(vr);
    if (c.ask === "v") {
      return quantityProblem({
        prompt: t(
          `A pulley block drags a load at $${qty(v, "m/s")}$ along level ground; ${strandsEn(c.n)}. How fast does the free end of the rope move?`,
          `用滑轮组沿水平地面以 $${qty(v, "m/s")}$ 的速度拖动物体，${strandsZh(c.n)}。绳子自由端移动的速度是多少？`,
        ),
        answer: vr,
        unit: "m/s",
        mistakes: [
          { value: v, why: t("The free end moves $n$ times as far in the same time.", "同一时间内自由端移动的距离是物体的 $n$ 倍。") },
          { value: v.div(k), why: t("The free end moves faster than the load, not slower.", "自由端比物体移动得快，而不是慢。") },
        ],
        solution: withCheck(
          t(
            `$v_{\\text{rope}} = n\\,v_{\\text{load}} = ${c.n} \\times ${show(v)} = ${qty(vr, "m/s")}$.`,
            `$v_{\\text{绳}} = n\\,v_{\\text{物}} = ${c.n} \\times ${show(v)} = ${qty(vr, "m/s")}$。`,
          ),
          t(
            `In $1\\ \\mathrm{s}$ the load moves $${show(v)}\\ \\mathrm{m}$ and each of $${c.n}$ strands shortens by that much, so $${show(vr)}\\ \\mathrm{m}$ of rope is pulled in. ✓`,
            `$1\\ \\mathrm{s}$ 内物体移动 $${show(v)}\\ \\mathrm{m}$，$${c.n}$ 段绳子各缩短这么多，共收进 $${show(vr)}\\ \\mathrm{m}$ 绳子。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `A pulley block drags a load at $${qty(v, "m/s")}$ along level ground; ${strandsEn(c.n)}. The pull on the free end is $${qty(F, "N")}$. What is the power of the pull?`,
        `用滑轮组沿水平地面以 $${qty(v, "m/s")}$ 的速度拖动物体，${strandsZh(c.n)}，绳子自由端的拉力为 $${qty(F, "N")}$。拉力的功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        {
          value: F.mul(v),
          why: t("Use the rope's speed, $n v_{\\text{load}}$, with the pull on the rope.", "拉力要乘以绳子的速度 $n v_{\\text{物}}$。"),
        },
        { value: F.mul(v).div(k), why: t("The rope moves faster than the load; multiply by $n$.", "绳子比物体快，要乘以 $n$。") },
      ],
      solution: withCheck(
        t(
          `The rope moves at $${c.n} \\times ${show(v)} = ${qty(vr, "m/s")}$, so $P = F v_{\\text{rope}} = ${show(F)} \\times ${show(vr)} = ${qty(P, "W")}$.`,
          `绳子的速度为 $${c.n} \\times ${show(v)} = ${qty(vr, "m/s")}$，所以 $P = F v_{\\text{绳}} = ${show(F)} \\times ${show(vr)} = ${qty(P, "W")}$。`,
        ),
        t(
          `In $1\\ \\mathrm{s}$ the pull does $${show(F)} \\times ${show(vr)} = ${show(P)}\\ \\mathrm{J}$ of work. ✓`,
          `$1\\ \\mathrm{s}$ 内拉力做功 $${show(F)} \\times ${show(vr)} = ${show(P)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    });
  },
};

/** horizontalPulleyBlocks teaches pulley blocks that drag loads along the ground: the pull, the efficiency, and the rope's speed and power. */
export const horizontalPulleyBlocks: TopicDef = {
  id: "horizontal-pulley-blocks-middle",
  title: t("Pulley Blocks Pulling Sideways", "水平使用的滑轮组"),
  summary: t(
    "Find the pull of a pulley block that drags a load along the ground from the friction, its efficiency from f/(nF), and the rope's speed and the power of the pull.",
    "由摩擦力求水平拖动物体时滑轮组的拉力，用 f/(nF) 求机械效率，求绳子的速度和拉力的功率。",
  ),
  strand: "mechanics",
  prerequisites: ["mechanical-efficiency-middle"],
  encompasses: [],
  intro: t(
    `A tow truck winching a car out of a ditch, or a worker dragging a crate across a yard, often uses a pulley block lying on its side.

Nothing is lifted, so the weight is not what the rope fights. The rope fights **friction** with the ground, and the strands on the moving pulley share it just as they share a weight when lifting.

The same rules of distance, work and efficiency apply, with friction taking the place of weight.`,
    `拖车把陷进沟里的汽车拉出来，工人在院子里拖动木箱，常常把滑轮组横过来用。

物体没有被提起，所以绳子对抗的不是重力，而是与地面间的**摩擦力**。动滑轮上的几段绳子共同承担摩擦力，就像提升物体时共同承担重力一样。

距离、功和机械效率的规律照样适用，只是用摩擦力代替了重力。`,
  ),
  knowledgePoints: [groundPull, groundEff, ropeSpeed],
};

// Power of people and machines

/** climbers are a person's mass in kg, the floor reached, the time in s, and the floor height in m. */
const climbers = [
  { who: t("A student", "一名学生"), m: 50, floor: 4, t: 30, fh: 3 },
  { who: t("A teacher", "一位老师"), m: 60, floor: 5, t: 48, fh: 3 },
  { who: t("A delivery worker", "一名快递员"), m: 70, floor: 6, t: 70, fh: 3 },
  { who: t("A girl", "一个女孩"), m: 40, floor: 3, t: 20, fh: 3 },
  { who: t("A firefighter in full gear", "一名全副装备的消防员"), m: 90, floor: 7, t: 90, fh: 3 },
  { who: t("A boy", "一个男孩"), m: 45, floor: 5, t: 36, fh: 3 },
  { who: t("A runner", "一名运动员"), m: 60, floor: 11, t: 100, fh: 3 },
  { who: t("A student", "一名学生"), m: 55, floor: 4, t: 33, fh: "3.2" },
  { who: t("A grandfather", "一位爷爷"), m: 65, floor: 3, t: 52, fh: 3 },
  { who: t("A girl", "一个女孩"), m: 48, floor: 6, t: 60, fh: "2.8" },
  { who: t("A teacher", "一位老师"), m: 75, floor: 4, t: 45, fh: 3 },
  { who: t("A boy", "一个男孩"), m: 52, floor: 9, t: 96, fh: 3 },
] as const;

const climbingFloors: KnowledgePointDef = {
  id: "power-climbing-floors-middle",
  title: t("Power climbing to a floor", "爬楼的功率"),
  explanation: t(
    `To measure your power climbing stairs you need three things: your mass $m$ (a scale), the height climbed $h$, and the time $t$ (a stopwatch). Then

$$P = \\frac{W}{t} = \\frac{m g h}{t}.$$

The height is often given in floors. From the **ground floor** to floor $k$ you climb $k - 1$ storeys, so $h = (k - 1)\\,h_{\\text{floor}}$.

> **Watch out.** Climbing to the 4th floor from the ground floor is 3 storeys, not 4: the ground floor itself is the 1st floor.`,
    `测量爬楼梯的功率需要三个量：用体重秤测质量 $m$，测出上升的高度 $h$，用秒表测时间 $t$。于是

$$P = \\frac{W}{t} = \\frac{m g h}{t}.$$

高度常用楼层表示。从 **1 楼**爬到 $k$ 楼，上升了 $k - 1$ 层，所以 $h = (k - 1)\\,h_{\\text{层}}$。

> **注意。** 从 1 楼爬到 4 楼是 3 层，不是 4 层：所在的 1 楼本身不算。`,
  ),
  generate(rng) {
    const c = rng.cycle(climbers);
    const [m, tt, fh] = [n(c.m), n(c.t), n(c.fh)];
    const g = n(10);
    const h = fh.mul(n(c.floor - 1));
    const P = m.mul(g).mul(h).div(tt);
    return quantityProblem({
      prompt: t(
        `${c.who.en} of mass $${qty(m, "kg")}$ climbs the stairs from the ground floor to floor ${c.floor} in $${qty(tt, "s")}$. Each storey is $${qty(fh, "m")}$ high. What is the average power of the climb against gravity? Take $g = 10\\ \\mathrm{N/kg}$.`,
        `质量为 $${qty(m, "kg")}$ 的${c.who["zh-CN"].replace(/^一(名|位|个)/, "")}用 $${qty(tt, "s")}$ 从 1 楼爬到 ${c.floor} 楼，每层楼高 $${qty(fh, "m")}$。克服重力做功的平均功率是多少？$g$ 取 $10\\ \\mathrm{N/kg}$。`,
      ),
      answer: P,
      unit: "W",
      sigFigs: 3,
      mistakes: [
        {
          value: m
            .mul(g)
            .mul(fh.mul(n(c.floor)))
            .div(tt),
          why: t("From the ground floor to floor $k$ is $k - 1$ storeys.", "从 1 楼到 $k$ 楼是 $k - 1$ 层。"),
        },
        { value: m.mul(h).div(tt), why: t("Use the weight $mg$, not the mass.", "要用重力 $mg$，不是质量。") },
        { value: m.mul(g).mul(h), why: t("That is the work; divide by the time for the power.", "那是功，除以时间才是功率。") },
      ],
      solution: withCheck(
        t(
          `Height: $(${c.floor} - 1) \\times ${show(fh)} = ${qty(h, "m")}$. Work against gravity: $W = mgh = ${show(m)} \\times 10 \\times ${show(h)} = ${qty(m.mul(g).mul(h), "J")}$. So

$$P = \\frac{W}{t} = \\frac{${show(m.mul(g).mul(h))}}{${show(tt)}} ${approx(P, 3)} ${qty(P, "W", 3)}.$$`,
          `高度：$(${c.floor} - 1) \\times ${show(fh)} = ${qty(h, "m")}$。克服重力做功：$W = mgh = ${show(m)} \\times 10 \\times ${show(h)} = ${qty(m.mul(g).mul(h), "J")}$。所以

$$P = \\frac{W}{t} = \\frac{${show(m.mul(g).mul(h))}}{${show(tt)}} ${approx(P, 3)} ${qty(P, "W", 3)}.$$`,
        ),
        t(`A few hundred watts is typical for a person running up stairs. ✓`, `几百瓦正是人快速爬楼时的典型功率。✓`),
      ),
    });
  },
};

const powerEstimates: readonly Situation[] = [
  {
    q: t("About how much power does a middle-school student develop walking briskly up stairs?", "中学生快步走上楼梯时的功率大约是多少？"),
    a: t("About $150\\ \\mathrm{W}$", "约 $150\\ \\mathrm{W}$"),
    wrong: [
      {
        text: t("About $1.5\\ \\mathrm{W}$", "约 $1.5\\ \\mathrm{W}$"),
        why: t(
          "$500\\ \\mathrm{N}$ raised $3\\ \\mathrm{m}$ in $10\\ \\mathrm{s}$ is already $150\\ \\mathrm{W}$.",
          "$500\\ \\mathrm{N}$ 在 $10\\ \\mathrm{s}$ 内升高 $3\\ \\mathrm{m}$ 就有 $150\\ \\mathrm{W}$。",
        ),
      },
      {
        text: t("About $15\\ \\mathrm{kW}$", "约 $15\\ \\mathrm{kW}$"),
        why: t("That is the power of a small car's engine.", "那是小汽车发动机的功率。"),
      },
      {
        text: t("About $1500\\ \\mathrm{W}$", "约 $1500\\ \\mathrm{W}$"),
        why: t("That would mean climbing a storey in a third of a second.", "那相当于三分之一秒爬一层楼。"),
      },
    ],
    reason: t(
      "$mgh/t \\approx 500 \\times 3 / 10$: **about $150\\ \\mathrm{W}$**.",
      "$mgh/t \\approx 500 \\times 3 / 10$：**约 $150\\ \\mathrm{W}$**。",
    ),
  },
  {
    q: t("About how much power can a family car's engine deliver?", "家用小汽车发动机的功率大约是多少？"),
    a: t("Tens of kilowatts, around $80\\ \\mathrm{kW}$", "几十千瓦，约 $80\\ \\mathrm{kW}$"),
    wrong: [
      {
        text: t("About $80\\ \\mathrm{W}$", "约 $80\\ \\mathrm{W}$"),
        why: t("That is less than a person running upstairs.", "那比人跑上楼的功率还小。"),
      },
      {
        text: t("About $80\\ \\mathrm{MW}$", "约 $80\\ \\mathrm{MW}$"),
        why: t("That is the scale of a power station's generator.", "那是发电站发电机的量级。"),
      },
      {
        text: t("About $800\\ \\mathrm{W}$", "约 $800\\ \\mathrm{W}$"),
        why: t("That is closer to an electric bicycle.", "那更接近电动自行车。"),
      },
    ],
    reason: t(
      "Car engines deliver **tens of kilowatts**, roughly $50$ to $150\\ \\mathrm{kW}$.",
      "小汽车发动机的功率为**几十千瓦**，大约 $50$ 到 $150\\ \\mathrm{kW}$。",
    ),
  },
  {
    q: t(
      "A person and a horse both pull a cart up the same hill. The horse does it in a quarter of the time. How do their powers compare?",
      "人和马把同一辆车拉上同一个坡，马用的时间是人的四分之一。它们的功率怎样比较？",
    ),
    a: t("The horse's power is $4$ times the person's", "马的功率是人的 $4$ 倍"),
    wrong: [
      {
        text: t("They are equal, as the work is the same", "相等，因为做的功相同"),
        why: t("Same work in less time means more power.", "做功相同而用时少，功率大。"),
      },
      {
        text: t("The person's is $4$ times the horse's", "人的功率是马的 $4$ 倍"),
        why: t("Less time for the same work means more power, not less.", "做同样的功用时越少，功率越大。"),
      },
      {
        text: t("The horse's is $16$ times the person's", "马的功率是人的 $16$ 倍"),
        why: t("Power is inversely proportional to the time, not its square.", "功率与时间成反比，不是与时间的平方成反比。"),
      },
    ],
    reason: t(
      "$P = \\frac{W}{t}$ with equal $W$: a quarter of the time is **$4$ times the power**.",
      "$P = \\frac{W}{t}$，$W$ 相同：时间是四分之一，**功率是 $4$ 倍**。",
    ),
  },
  {
    q: t("Which has the greatest power?", "下列哪个的功率最大？"),
    a: t("A high-speed train", "高速列车"),
    wrong: [
      {
        text: t("A family car", "家用小汽车"),
        why: t("A car is tens of kilowatts; a high-speed train is thousands.", "小汽车几十千瓦，高速列车上万千瓦。"),
      },
      { text: t("A person running", "奔跑的人"), why: t("A person manages hundreds of watts.", "人只有几百瓦。") },
      { text: t("An electric fan", "电风扇"), why: t("A fan uses tens of watts.", "电风扇只有几十瓦。") },
    ],
    reason: t(
      "A high-speed train delivers **about $10^{4}\\ \\mathrm{kW}$**, far more than the others.",
      "高速列车的功率**约 $10^{4}\\ \\mathrm{kW}$**，远大于其他几个。",
    ),
  },
  {
    q: t(
      "A crane lifts a load quickly and a person lifts the same load slowly to the same height. Which statement is right?",
      "起重机快速把货物吊起，人把同样的货物缓慢地提到同样高度。下列说法正确的是哪一个？",
    ),
    a: t("They do the same work, but the crane has more power", "做的功相同，但起重机的功率大"),
    wrong: [
      {
        text: t("The crane does more work", "起重机做的功多"),
        why: t("Same weight, same height: the same work.", "重力相同、高度相同，做功相同。"),
      },
      {
        text: t("The person has more power, working longer", "人工作时间长，功率大"),
        why: t("A longer time means less power.", "用时越长，功率越小。"),
      },
      {
        text: t("They have the same power", "两者功率相同"),
        why: t("Power depends on how fast the work is done.", "功率取决于做功的快慢。"),
      },
    ],
    reason: t(
      "Work $= Gh$ is the same; the crane does it faster, so **it has more power**.",
      "功 $= Gh$ 相同；起重机做得快，所以**功率大**。",
    ),
  },
  {
    q: t("What does it mean that a machine's power is $5\\ \\mathrm{kW}$?", "某机器的功率是 $5\\ \\mathrm{kW}$，它表示什么？"),
    a: t("It does $5000\\ \\mathrm{J}$ of work each second", "每秒做功 $5000\\ \\mathrm{J}$"),
    wrong: [
      {
        text: t("It does $5000\\ \\mathrm{J}$ of work in all", "一共做功 $5000\\ \\mathrm{J}$"),
        why: t("Power is work per second, not the total work.", "功率是每秒做的功，不是总功。"),
      },
      {
        text: t("It can exert a force of $5000\\ \\mathrm{N}$", "能施加 $5000\\ \\mathrm{N}$ 的力"),
        why: t("Watts measure work per time, not force.", "瓦是功与时间之比的单位，不是力的单位。"),
      },
      {
        text: t("It does $5\\ \\mathrm{J}$ of work each second", "每秒做功 $5\\ \\mathrm{J}$"),
        why: t("$1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}$.", "$1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}$。"),
      },
    ],
    reason: t(
      "$5\\ \\mathrm{kW} = 5000\\ \\mathrm{J/s}$: **$5000\\ \\mathrm{J}$ each second**.",
      "$5\\ \\mathrm{kW} = 5000\\ \\mathrm{J/s}$：**每秒做功 $5000\\ \\mathrm{J}$**。",
    ),
  },
  {
    q: t("Why does a truck shift to a low gear and slow down to climb a steep hill?", "卡车爬陡坡时为什么要换低挡、减慢速度？"),
    a: t(
      "With its power fixed, $F = \\frac{P}{v}$: a lower speed gives a larger pulling force",
      "功率一定时 $F = \\frac{P}{v}$：速度越小，牵引力越大",
    ),
    wrong: [
      { text: t("To save work", "为了省功"), why: t("The work to climb the hill is the same.", "爬坡要做的功不变。") },
      {
        text: t("To increase its power", "为了增大功率"),
        why: t("The engine's power is about the same; the force goes up.", "发动机功率基本不变，增大的是牵引力。"),
      },
      {
        text: t("To reduce friction", "为了减小摩擦"),
        why: t("Speed has little effect on the friction; it is about the pulling force.", "速度对摩擦力影响不大，关键是牵引力。"),
      },
    ],
    reason: t(
      "$P = Fv$: at the same power, **a lower speed gives a larger force** for the climb.",
      "$P = Fv$：功率相同时，**速度越小牵引力越大**，便于爬坡。",
    ),
  },
  {
    q: t(
      "Two students climb the same stairs. Which quantity must be measured to compare their powers?",
      "两名同学爬同一段楼梯。要比较他们的功率，需要测哪些量？",
    ),
    a: t("Each one's mass and time", "各自的质量和所用时间"),
    wrong: [
      {
        text: t("Only each one's time", "只测各自的时间"),
        why: t("A heavier student does more work on the same stairs.", "同样的楼梯，体重大的同学做功多。"),
      },
      {
        text: t("Only each one's mass", "只测各自的质量"),
        why: t("Power also depends on how quickly the work is done.", "功率还取决于做功的快慢。"),
      },
      {
        text: t("The length of the stairs", "楼梯的长度"),
        why: t("Only the vertical height matters, and it is the same for both.", "只有竖直高度有关，而两人相同。"),
      },
    ],
    reason: t(
      "$P = \\frac{mgh}{t}$ with the same $h$: compare **$\\frac{m}{t}$**, so measure each one's mass and time.",
      "$P = \\frac{mgh}{t}$，$h$ 相同：比较 **$\\frac{m}{t}$**，所以要测各自的质量和时间。",
    ),
  },
  {
    q: t("About how much power does a person develop doing pull-ups at a steady pace?", "一个人匀速做引体向上时的功率大约是多少？"),
    a: t("About $100\\ \\mathrm{W}$", "约 $100\\ \\mathrm{W}$"),
    wrong: [
      {
        text: t("About $1\\ \\mathrm{W}$", "约 $1\\ \\mathrm{W}$"),
        why: t(
          "$600\\ \\mathrm{N}$ raised $0.5\\ \\mathrm{m}$ every $3\\ \\mathrm{s}$ is $100\\ \\mathrm{W}$.",
          "$600\\ \\mathrm{N}$ 每 $3\\ \\mathrm{s}$ 升高 $0.5\\ \\mathrm{m}$ 就是 $100\\ \\mathrm{W}$。",
        ),
      },
      {
        text: t("About $10\\ \\mathrm{kW}$", "约 $10\\ \\mathrm{kW}$"),
        why: t("That is far beyond human muscles.", "那远超人的肌肉能力。"),
      },
      {
        text: t("About $1000\\ \\mathrm{W}$", "约 $1000\\ \\mathrm{W}$"),
        why: t("That would need several pull-ups a second.", "那需要每秒做好几个。"),
      },
    ],
    reason: t("$600 \\times 0.5 / 3$: **about $100\\ \\mathrm{W}$**.", "$600 \\times 0.5 / 3$：**约 $100\\ \\mathrm{W}$**。"),
  },
  {
    q: t("Machine A has a larger power than machine B. Which must be true?", "机器甲的功率比机器乙大。下列说法一定正确的是哪一个？"),
    a: t("A does work faster than B", "甲做功比乙快"),
    wrong: [
      {
        text: t("A does more work than B", "甲做的功比乙多"),
        why: t("The work also depends on how long each runs.", "做功多少还与工作时间有关。"),
      },
      {
        text: t("A is more efficient than B", "甲的机械效率比乙高"),
        why: t("Power and efficiency are different quantities.", "功率和机械效率是不同的物理量。"),
      },
      {
        text: t("A exerts a larger force than B", "甲施加的力比乙大"),
        why: t("Power is not force; it is work per second.", "功率不是力，而是每秒做的功。"),
      },
    ],
    reason: t("Power measures **how fast work is done**, nothing more.", "功率表示**做功的快慢**，仅此而已。"),
  },
  {
    q: t(
      "A tractor ploughs at a lower speed than it drives on the road, with the engine at full power. Why?",
      "拖拉机耕地时比在路上行驶时速度慢，发动机都是满功率工作。为什么？",
    ),
    a: t("Ploughing needs a large force, and at fixed power a large force means a low speed", "耕地需要很大的力，功率一定时力大则速度小"),
    wrong: [
      {
        text: t("Ploughing needs less power", "耕地需要的功率小"),
        why: t("The engine is at full power in both.", "两种情况发动机都是满功率。"),
      },
      {
        text: t("To save work", "为了省功"),
        why: t("Speed does not change the work needed to plough the field.", "速度不改变耕完这块地所需的功。"),
      },
      {
        text: t("A slow speed is more efficient", "速度慢效率高"),
        why: t("It is about the force: $F = \\frac{P}{v}$.", "关键是牵引力：$F = \\frac{P}{v}$。"),
      },
    ],
    reason: t(
      "$P = Fv$ at full power: the large force of ploughing **needs a low speed**.",
      "满功率时 $P = Fv$：耕地需要大的牵引力，**速度就小**。",
    ),
  },
  {
    q: t(
      "About how much power does an adult develop walking on level ground at a normal pace (against gravity, lifting the body a little each step)?",
      "成年人在平地上正常步行时（每步把身体稍微抬高，克服重力）的功率大约是多少？",
    ),
    a: t("Tens of watts", "几十瓦"),
    wrong: [
      {
        text: t("A fraction of a watt", "零点几瓦"),
        why: t(
          "Lifting $600\\ \\mathrm{N}$ by $5\\ \\mathrm{cm}$ twice a second is $60\\ \\mathrm{W}$.",
          "每秒两次把 $600\\ \\mathrm{N}$ 抬高 $5\\ \\mathrm{cm}$ 就是 $60\\ \\mathrm{W}$。",
        ),
      },
      {
        text: t("Several kilowatts", "几千瓦"),
        why: t("Even a sprinter manages only about a kilowatt for a moment.", "就连短跑运动员也只能短时达到约一千瓦。"),
      },
      {
        text: t("Zero, since the ground is level", "零，因为地面是平的"),
        why: t("The body rises and falls with each step.", "每走一步身体都会起伏。"),
      },
    ],
    reason: t("$600 \\times 0.05 \\times 2$ per second: **tens of watts**.", "每秒 $600 \\times 0.05 \\times 2$：**几十瓦**。"),
  },
];

const estimatingPower: KnowledgePointDef = {
  id: "estimating-power-middle",
  title: t("Estimating power", "估测功率"),
  explanation: t(
    `Power is work per second, $P = \\frac{W}{t}$, and for a machine moving at speed $v$ with a force $F$, $P = Fv$. Some values to keep in mind:

| | Power |
| :--- | :--- |
| a person walking upstairs | about $100$–$200\\ \\mathrm{W}$ |
| a sprinter for a moment | about $1\\ \\mathrm{kW}$ |
| a horse working steadily | about $500\\ \\mathrm{W}$ |
| a family car | tens of $\\mathrm{kW}$ |
| a high-speed train | about $10^{4}\\ \\mathrm{kW}$ |

At a fixed power, $F = \\frac{P}{v}$: vehicles slow down to pull harder, as on hills or in a field.

> **Watch out.** Power says how **fast** work is done, not how much: a larger power does not mean more work, more force or a higher efficiency.`,
    `功率是每秒做的功，$P = \\frac{W}{t}$；以速度 $v$、牵引力 $F$ 运动的机器，$P = Fv$。可以记住一些数值：

| | 功率 |
| :--- | :--- |
| 人走上楼梯 | 约 $100$–$200\\ \\mathrm{W}$ |
| 短跑运动员短时 | 约 $1\\ \\mathrm{kW}$ |
| 马长时间工作 | 约 $500\\ \\mathrm{W}$ |
| 家用小汽车 | 几十 $\\mathrm{kW}$ |
| 高速列车 | 约 $10^{4}\\ \\mathrm{kW}$ |

功率一定时 $F = \\frac{P}{v}$：车辆减速才能得到更大的牵引力，比如爬坡或耕地。

> **注意。** 功率表示做功的**快慢**，不表示做功的多少：功率大不等于做功多、力大或效率高。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      powerEstimates,
      t(
        "Estimate with $P = \\frac{mgh}{t}$ or $P = Fv$ and round numbers, and keep power apart from work, force and efficiency.",
        "用 $P = \\frac{mgh}{t}$ 或 $P = Fv$ 和整数估算，并把功率与功、力和效率区分开。",
      ),
    ),
};

/** pumps are the volume of water in m³, the height in m, the pump's power in kW and its efficiency in percent. */
const pumps = [
  [36, 10, 5, 72],
  [18, 20, 3, 60],
  [30, 12, 4, 75],
  [54, 10, 6, 75],
  [24, 15, 5, 80],
  [40, 9, 3, 60],
  [72, 5, 4, 75],
  [60, 6, 5, 80],
  [45, 8, 2, 75],
  [20, 18, 4, 75],
  [90, 4, 3, 80],
  [48, 10, 8, 60],
] as const;

const pumpTime: KnowledgePointDef = {
  id: "pump-time-from-power-middle",
  title: t("How long a pump takes", "水泵工作的时间"),
  explanation: t(
    `A pump raises water of volume $V$ through a height $h$. The useful work is lifting the water:

$$W_{\\text{useful}} = m g h = \\rho V g h.$$

Of the work the motor does, $W = P t$, only the fraction $\\eta$ is useful: $\\eta P t = \\rho V g h$. So

$$t = \\frac{\\rho V g h}{\\eta P}.$$

> **Watch out.** Losses make the pump **slower**: divide by $\\eta$. Multiplying by $\\eta$ would make a real pump faster than a perfect one.`,
    `水泵把体积为 $V$ 的水提升高度 $h$。有用功是提升水所做的功：

$$W_{\\text{有}} = m g h = \\rho V g h.$$

电动机做的功 $W = P t$ 中只有 $\\eta$ 是有用的：$\\eta P t = \\rho V g h$。所以

$$t = \\frac{\\rho V g h}{\\eta P}.$$

> **注意。** 损耗使水泵**更慢**：要除以 $\\eta$。乘以 $\\eta$ 就成了实际水泵比理想水泵还快。`,
  ),
  generate(rng) {
    const [Vn, hn, Pn, en] = rng.cycle(pumps);
    const [V, h, P, eta] = [n(Vn), n(hn), n(Pn).mul(n(1000)), n(en).div(n(100))];
    const W = n(1000).mul(V).mul(n(10)).mul(h);
    const tt = W.div(eta.mul(P));
    return quantityProblem({
      prompt: t(
        `A pump of power $${qty(n(Pn), "kW")}$ and efficiency $${en}\\%$ fills a water tower, raising $${qty(V, "m^3")}$ of water through $${qty(h, "m")}$. How long does it take? Take $g = 10\\ \\mathrm{N/kg}$.`,
        `功率为 $${qty(n(Pn), "kW")}$、机械效率为 $${en}\\%$ 的水泵，把 $${qty(V, "m^3")}$ 的水抽到 $${qty(h, "m")}$ 高的水塔中。需要多长时间？$g$ 取 $10\\ \\mathrm{N/kg}$。`,
      ),
      answer: tt,
      unit: "s",
      sigFigs: 3,
      mistakes: [
        {
          value: W.div(P),
          why: t(
            "Only a fraction $\\eta$ of the work is useful; divide by $\\eta$ as well.",
            "只有 $\\eta$ 的功是有用的，还要除以 $\\eta$。",
          ),
        },
        {
          value: W.mul(eta).div(P),
          why: t("Losses make the pump slower: divide by $\\eta$, do not multiply.", "损耗使水泵更慢：要除以 $\\eta$，不是乘以。"),
        },
        {
          value: W.div(eta.mul(n(Pn))),
          why: t(
            "Convert the power to watts: $1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}$.",
            "功率要换成瓦：$1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Mass of water: $\\rho V = 1.0 \\times 10^{3} \\times ${show(V)} = ${show(V.mul(n(1000)))}\\ \\mathrm{kg}$. Useful work: $mgh = ${show(V.mul(n(1000)))} \\times 10 \\times ${show(h)} = ${show(W)}\\ \\mathrm{J}$. Then

$$t = \\frac{W_{\\text{useful}}}{\\eta P} = \\frac{${show(W)}}{${show(eta)} \\times ${show(P)}} ${approx(tt, 3)} ${qty(tt, "s", 3)}.$$`,
          `水的质量：$\\rho V = 1.0 \\times 10^{3} \\times ${show(V)} = ${show(V.mul(n(1000)))}\\ \\mathrm{kg}$。有用功：$mgh = ${show(V.mul(n(1000)))} \\times 10 \\times ${show(h)} = ${show(W)}\\ \\mathrm{J}$。于是

$$t = \\frac{W_{\\text{有}}}{\\eta P} = \\frac{${show(W)}}{${show(eta)} \\times ${show(P)}} ${approx(tt, 3)} ${qty(tt, "s", 3)}.$$`,
        ),
        t(
          `In that time the motor does $${show(P)} \\times ${show(tt, 3)} \\approx ${show(P.mul(tt), 3)}\\ \\mathrm{J}$, of which $${en}\\%$ is $${show(W)}\\ \\mathrm{J}$. ✓`,
          `这段时间电动机做功 $${show(P)} \\times ${show(tt, 3)} \\approx ${show(P.mul(tt), 3)}\\ \\mathrm{J}$，其中 $${en}\\%$ 为 $${show(W)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    });
  },
};

/** powerOfPeopleAndMachines teaches measuring and estimating power, and the time a pump needs. */
export const powerOfPeopleAndMachines: TopicDef = {
  id: "power-of-people-and-machines-middle",
  title: t("Power of People and Machines", "人和机器的功率"),
  summary: t(
    "Measure the power of climbing to a floor, estimate the power of people, animals and vehicles, and find how long a pump of given power and efficiency takes.",
    "测量爬楼的功率，估测人、动物和车辆的功率，求已知功率和效率的水泵所需的时间。",
  ),
  strand: "mechanics",
  prerequisites: ["power-middle"],
  encompasses: [],
  intro: t(
    `How powerful are you? With a bathroom scale, a stopwatch and a staircase you can find out: a student running upstairs develops a few hundred watts.

Compared with a car engine of tens of kilowatts or a high-speed train of ten thousand, that is small, which is why we use machines.

In this lesson we measure our own power, learn the sizes of everyday powers, and see how power and efficiency set how long a machine takes to do a job.`,
    `你的功率有多大？用体重秤、秒表和一段楼梯就能测出来：学生跑上楼时的功率有几百瓦。

和几十千瓦的汽车发动机、上万千瓦的高速列车相比，这实在很小，所以我们要用机器。

这节课测量自己的功率，了解常见功率的大小，并看功率和效率怎样决定机器完成一项工作所需的时间。`,
  ),
  knowledgePoints: [climbingFloors, estimatingPower, pumpTime],
};
