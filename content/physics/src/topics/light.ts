import type { KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, convexLens, planeMirror, qty, quantityProblem, reflection, show } from "@ga/subject-physics";
import type { Case, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const c = Q.of(300_000_000);
const two = Q.of(2);
const deg = (x: Q) => `${show(x)}^{\\circ}`;
const cap = (s: string) => `${s[0]?.toUpperCase() ?? ""}${s.slice(1)}`;

// Straight-line propagation

const sourceCats = {
  source: { name: t("a light source", "是光源"), not: t("A light source gives out light of its own.", "光源是自身能够发光的物体。") },
  not: {
    name: t("not a light source", "不是光源"),
    not: t("Anything that only reflects light from elsewhere is not a light source.", "只是反射别处来的光的物体，不是光源。"),
  },
} as const;

const sourceCases: readonly Case<keyof typeof sourceCats>[] = [
  {
    q: t("Is the Sun a light source?", "太阳是光源吗？"),
    k: "source",
    reason: t("The Sun gives out its own light: **a light source**.", "太阳自身发光：**是光源**。"),
  },
  {
    q: t("Is the Moon a light source?", "月亮是光源吗？"),
    k: "not",
    reason: t("The Moon shines only by reflecting sunlight: **not a light source**.", "月亮只是反射太阳光：**不是光源**。"),
  },
  {
    q: t("Is a lit candle flame a light source?", "点燃的烛焰是光源吗？"),
    k: "source",
    reason: t("The flame gives out its own light: **a light source**.", "烛焰自身发光：**是光源**。"),
  },
  {
    q: t("Is a brightly polished mirror in sunlight a light source?", "阳光下锃亮的镜子是光源吗？"),
    k: "not",
    reason: t("It looks bright only because it reflects sunlight: **not a light source**.", "它只是反射太阳光才显得亮：**不是光源**。"),
  },
  {
    q: t("Is a firefly glowing at night a light source?", "夜晚发光的萤火虫是光源吗？"),
    k: "source",
    reason: t("The firefly makes its own light: **a light source**.", "萤火虫自身发光：**是光源**。"),
  },
  {
    q: t("Is a dazzling diamond on a ring a light source?", "戒指上闪闪发亮的钻石是光源吗？"),
    k: "not",
    reason: t(
      "A diamond sparkles by reflecting and refracting light: **not a light source**.",
      "钻石是靠反射和折射光而闪亮：**不是光源**。",
    ),
  },
  {
    q: t("Is a switched-on phone screen a light source?", "点亮的手机屏幕是光源吗？"),
    k: "source",
    reason: t("The screen gives out its own light: **a light source**.", "屏幕自身发光：**是光源**。"),
  },
  {
    q: t("Is a white cinema screen during a film a light source?", "放映电影时的白色银幕是光源吗？"),
    k: "not",
    reason: t("The screen reflects the projector's light: **not a light source**.", "银幕只是反射放映机射来的光：**不是光源**。"),
  },
  {
    q: t("Is a glowing jellyfish deep in the sea a light source?", "深海中发光的水母是光源吗？"),
    k: "source",
    reason: t("It makes its own light: **a light source**.", "它自身发光：**是光源**。"),
  },
  {
    q: t("Is a road sign shining in a car's headlights a light source?", "被汽车车灯照亮的路牌是光源吗？"),
    k: "not",
    reason: t("It reflects the headlights' light: **not a light source**.", "它反射的是车灯的光：**不是光源**。"),
  },
  {
    q: t("Is a lit electric lamp a light source?", "点亮的电灯是光源吗？"),
    k: "source",
    reason: t("It gives out its own light: **a light source**.", "它自身发光：**是光源**。"),
  },
  {
    q: t("Is a bright planet such as Venus in the night sky a light source?", "夜空中明亮的金星是光源吗？"),
    k: "not",
    reason: t("Planets shine by reflected sunlight: **not a light source**.", "行星是反射太阳光而发亮：**不是光源**。"),
  },
];

const lightSources: KnowledgePointDef = {
  id: "light-sources",
  title: t("Light sources", "光源"),
  explanation: t(
    `A body that gives out light of its own is a **light source**: the Sun, a candle flame, a lamp, a firefly. Most things we see are not light sources: they only reflect light that falls on them.

> **Watch out.** Looking bright is not enough. The Moon, a mirror in sunlight and a diamond look bright, but only because they reflect light from a source.`,
    `自身能够发光的物体叫做**光源**：太阳、烛焰、电灯、萤火虫。我们看到的大多数物体都不是光源，它们只是反射照到它们上面的光。

> **注意。** 看起来明亮并不等于是光源。月亮、阳光下的镜子、钻石看起来很亮，只是因为它们反射了光源的光。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      sourceCats,
      sourceCases,
      t("Ask whether the body would still shine in a completely dark room.", "想一想：把它放在完全黑暗的房间里，它还会发光吗？"),
    ),
};

const straightCats = {
  straight: {
    name: t("light travels in straight lines", "光沿直线传播"),
    not: t(
      "Shadows, eclipses and pinhole images come from light travelling in straight lines.",
      "影子、日月食和小孔成像都是光沿直线传播形成的。",
    ),
  },
  reflection: {
    name: t("reflection of light", "光的反射"),
    not: t(
      "Reflection is light bouncing back from a surface, as in a mirror or still water.",
      "光的反射是光在物体表面返回，比如镜子和平静的水面。",
    ),
  },
  refraction: {
    name: t("refraction of light", "光的折射"),
    not: t("Refraction is light bending as it passes from one material into another.", "光的折射是光从一种物质进入另一种物质时发生偏折。"),
  },
} as const;

const straightCases: readonly Case<keyof typeof straightCats>[] = [
  {
    q: t("A tree casts a shadow on the ground. Which explains it?", "树在地上投下影子。这是什么现象？"),
    k: "straight",
    reason: t("Light cannot bend round the tree: **light travels in straight lines**.", "光不能绕过树：**光沿直线传播**。"),
  },
  {
    q: t("A pagoda is seen upside down in a calm lake. Which explains it?", "平静的湖面上映出宝塔的倒影。这是什么现象？"),
    k: "reflection",
    reason: t("The water surface acts as a mirror: **reflection of light**.", "水面相当于平面镜：**光的反射**。"),
  },
  {
    q: t(
      "A pencil in a glass of water seems broken at the surface. Which explains it?",
      "插入水中的铅笔在水面处好像折断了。这是什么现象？",
    ),
    k: "refraction",
    reason: t(
      "Light from the pencil bends as it leaves the water: **refraction of light**.",
      "铅笔的光从水中射入空气时发生偏折：**光的折射**。",
    ),
  },
  {
    q: t("During a solar eclipse the Moon blocks the Sun. Which explains it?", "日食时月球挡住了太阳。这是什么现象？"),
    k: "straight",
    reason: t(
      "The Moon lies on the straight line from the Sun to us: **light travels in straight lines**.",
      "月球位于太阳到地球的直线上：**光沿直线传播**。",
    ),
  },
  {
    q: t("You see your face in a mirror. Which explains it?", "你在镜子里看到自己的脸。这是什么现象？"),
    k: "reflection",
    reason: t("A plane mirror forms an image by **reflection of light**.", "平面镜成像是**光的反射**。"),
  },
  {
    q: t("A pool looks shallower than it really is. Which explains it?", "池水看起来比实际的浅。这是什么现象？"),
    k: "refraction",
    reason: t("Light from the bottom bends at the surface: **refraction of light**.", "池底的光在水面发生偏折：**光的折射**。"),
  },
  {
    q: t(
      "Round spots of light appear on the ground under a leafy tree. Which explains it?",
      "树荫下的地面上有许多圆形光斑。这是什么现象？",
    ),
    k: "straight",
    reason: t(
      "The gaps between the leaves act as pinholes, giving images of the Sun: **light travels in straight lines**.",
      "树叶间的缝隙相当于小孔，形成太阳的像：**光沿直线传播**。",
    ),
  },
  {
    q: t(
      "A periscope lets a submarine crew see above the water. Which explains it?",
      "潜望镜使潜艇里的人能看到水面上的景物。这是什么现象？",
    ),
    k: "reflection",
    reason: t("Two mirrors turn the light: **reflection of light**.", "两块平面镜改变了光的方向：**光的反射**。"),
  },
  {
    q: t("A mirage of a city appears over the sea. Which explains it?", "海面上出现了城市的海市蜃楼。这是什么现象？"),
    k: "refraction",
    reason: t(
      "Light bends through layers of air of different density: **refraction of light**.",
      "光在密度不均匀的空气中发生偏折：**光的折射**。",
    ),
  },
  {
    q: t(
      "A laser beam is used to line up a row of trees as they are planted. Which explains it?",
      "植树时用激光使一排树对齐。这利用了什么？",
    ),
    k: "straight",
    reason: t("The beam marks a straight line: **light travels in straight lines**.", "激光束标出一条直线：**光沿直线传播**。"),
  },
  {
    q: t("A fish in a pond looks nearer the surface than it is. Which explains it?", "池塘里的鱼看起来比实际位置浅。这是什么现象？"),
    k: "refraction",
    reason: t("Light from the fish bends as it leaves the water: **refraction of light**.", "鱼的光离开水面时发生偏折：**光的折射**。"),
  },
  {
    q: t("A driver checks the road behind in the rear-view mirror. Which explains it?", "司机通过后视镜观察车后的路况。这是什么现象？"),
    k: "reflection",
    reason: t("The mirror sends light from behind into the eyes: **reflection of light**.", "后视镜把后方的光反射到眼中：**光的反射**。"),
  },
];

const whichPhenomenon: KnowledgePointDef = {
  id: "straight-reflection-or-refraction",
  title: t("Straight lines, reflection or refraction", "直线传播、反射还是折射"),
  explanation: t(
    `In one material of the same kind throughout, light travels in **straight lines**: this explains shadows, eclipses and the image in a pinhole camera. Light that meets a surface and bounces back is **reflected**: mirrors, images in still water. Light that passes from one material into another and bends is **refracted**: a straw looks bent in water, a pool looks shallow.

> **Watch out.** An "image in water" may be either. A tree upside down *on* a calm lake is reflection; a fish seen *in* the water is refraction.`,
    `光在同种均匀介质中沿**直线**传播：影子、日月食、小孔成像都由此形成。光遇到物体表面返回，叫做光的**反射**：镜子成像、水中倒影。光从一种物质斜射入另一种物质时发生偏折，叫做光的**折射**：水中的筷子看起来弯折，池水看起来变浅。

> **注意。** "水中的像"有两种情况：平静湖面上的倒影是反射；看水中的鱼是折射。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      straightCats,
      straightCases,
      t(
        "Ask whether the light was blocked, bounced back from a surface, or bent passing from one material to another.",
        "想一想：光是被挡住了，在表面返回了，还是从一种物质进入另一种物质时偏折了。",
      ),
    ),
};

const pinholeImage: KnowledgePointDef = {
  id: "pinhole-image-size",
  title: t("The image in a pinhole camera", "小孔成像"),
  explanation: t(
    `In a **pinhole camera**, light from each point of an object goes in a straight line through a small hole and lands on a screen behind it. The result is a real, **inverted** image whose shape does not depend on the shape of the hole. Because the rays cross at the hole, the object and its image make similar triangles:

$$\\frac{h}{H} = \\frac{d}{D},$$

where $H$ is the object's height, $D$ its distance from the hole, $d$ the distance of the screen and $h$ the image's height.

> **Watch out.** The image is larger when the screen is farther from the hole, smaller when the object is farther away. Keep the heights and distances in the same units.`,
    `**小孔成像**时，物体上每一点发出的光沿直线穿过小孔，落在后面的光屏上，形成倒立的实像，像的形状与小孔的形状无关。由于光线在小孔处交叉，物体与像构成相似三角形：

$$\\frac{h}{H} = \\frac{d}{D},$$

其中 $H$ 是物体的高度，$D$ 是物体到小孔的距离，$d$ 是光屏到小孔的距离，$h$ 是像的高度。

> **注意。** 光屏离小孔越远，像越大；物体离小孔越远，像越小。高度和距离的单位要统一。`,
  ),
  generate(rng) {
    const [H, D, d] = rng.cycle([
      [Q.of(40), Q.of(200), Q.of(10)],
      [Q.of(30), Q.of(60), Q.of(12)],
      [Q.of(20), Q.of(50), Q.of(15)],
      [Q.of(60), Q.of(300), Q.of(20)],
      [Q.of(25), Q.of(100), Q.of(16)],
      [Q.of(50), Q.of(150), Q.of(9)],
      [Q.of(18), Q.of(45), Q.of(20)],
      [Q.of(36), Q.of(120), Q.of(25)],
      [Q.of(80), Q.of(400), Q.of(30)],
      [Q.of(15), Q.of(30), Q.of(24)],
    ] as const);
    const h = H.mul(d).div(D);
    const thing = rng.cycle([t("candle", "蜡烛"), t("lamp", "台灯"), t("vase of flowers", "花瓶"), t("toy robot", "玩具机器人")]);
    return quantityProblem({
      prompt: t(
        `A ${thing.en} $${qty(H, "cm")}$ tall stands $${qty(D, "cm")}$ in front of the hole of a pinhole camera, and the screen is $${qty(d, "cm")}$ behind the hole. How tall is the image?`,
        `一个高 $${qty(H, "cm")}$ 的${thing["zh-CN"]}放在小孔前 $${qty(D, "cm")}$ 处，光屏在小孔后 $${qty(d, "cm")}$ 处。像有多高？`,
      ),
      answer: h,
      unit: "cm",
      mistakes: [
        {
          value: H.mul(D).div(d),
          why: t(
            "The ratio is upside down: $\\frac{h}{H} = \\frac{d}{D}$, image distance over object distance.",
            "比例颠倒了：$\\frac{h}{H} = \\frac{d}{D}$，是像距比物距。",
          ),
        },
        {
          value: H,
          why: t(
            "The image is the same size only when the screen is as far from the hole as the object is.",
            "只有光屏与物体到小孔的距离相等时，像才与物体一样大。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Rays through the hole make similar triangles, so the heights are in the ratio of the distances:

$$h = H\\cdot\\frac{d}{D} = ${show(H)} \\times \\frac{${show(d)}}{${show(D)}} ${approx(h)} ${qty(h, "cm")}.$$

The image is inverted.`,
          `穿过小孔的光线构成相似三角形，高度之比等于距离之比：

$$h = H\\cdot\\frac{d}{D} = ${show(H)} \\times \\frac{${show(d)}}{${show(D)}} ${approx(h)} ${qty(h, "cm")}.$$

像是倒立的。`,
        ),
        t(
          `The screen is ${d.cmp(D) < 0 ? "nearer the hole than the object, so the image is smaller" : "farther from the hole than the object, so the image is larger"}, as found. ✓`,
          `光屏${d.cmp(D) < 0 ? "比物体离小孔近，所以像比物体小" : "比物体离小孔远，所以像比物体大"}，与结果一致。✓`,
        ),
      ),
    });
  },
};

/** straightLine teaches light sources and light travelling in straight lines. */
export const straightLinePropagation: TopicDef = {
  id: "straight-line-propagation",
  title: t("Light Travels in Straight Lines", "光的直线传播"),
  summary: t(
    "Tell light sources from bodies that reflect light, tell straight-line propagation, reflection and refraction apart, and find the size of a pinhole image.",
    "区分光源与反射光的物体，区分光的直线传播、反射和折射现象，并求小孔所成像的大小。",
  ),
  strand: "waves-and-optics",
  prerequisites: [],
  encompasses: [],
  intro: t(
    `We see things because light from them enters our eyes. Some bodies, the **light sources**, make their own light; everything else is seen by the light it reflects.

In air, water or glass of the same kind throughout, light travels in **straight lines**. This is why objects cast sharp shadows, why the Moon can hide the Sun, and why a small hole in a box makes an upside-down picture of the world outside.

In this lesson we pick out light sources, tell the straight travel of light from its reflection and refraction, and work out the size of a pinhole image.`,
    `我们能看见物体，是因为物体发出或反射的光进入了眼睛。有些物体自身发光，叫做**光源**；其他物体靠反射光被我们看见。

光在同种均匀的空气、水或玻璃中沿**直线**传播。所以物体有清晰的影子，月球能遮住太阳，盒子上的小孔能在里面形成外面景物倒立的像。

这节课辨认光源，区分光的直线传播与反射、折射，并计算小孔所成像的大小。`,
  ),
  knowledgePoints: [lightSources, whichPhenomenon, pinholeImage],
};

// The speed of light

const lightTime: KnowledgePointDef = {
  id: "time-for-light-to-travel",
  title: t("Time for light to travel", "光传播的时间"),
  explanation: t(
    `Light travels fastest in a vacuum, at

$$c = 3 \\times 10^{8}\\ \\mathrm{m/s},$$

nearly the same in air, and more slowly in water and glass. Even so it takes time to cross great distances: about $500\\ \\mathrm{s}$ from the Sun to the Earth. As for any steady motion, $t = \\frac{s}{c}$.

> **Watch out.** Distances in astronomy are huge: write them in powers of ten and keep metres with metres per second.`,
    `光在真空中传播得最快，速度为

$$c = 3 \\times 10^{8}\\ \\mathrm{m/s},$$

在空气中几乎一样，在水和玻璃中慢一些。即使这样快，光跨越遥远的距离也需要时间：从太阳到地球约 $500\\ \\mathrm{s}$。与任何匀速运动一样，$t = \\frac{s}{c}$。

> **注意。** 天文距离很大，要用 10 的乘方表示；米与米每秒配套使用。`,
  ),
  generate(rng) {
    const [what, s] = rng.cycle([
      [t("the Sun to the Earth", "太阳到地球"), Q.of(150_000_000_000)],
      [t("the Moon to the Earth", "月球到地球"), Q.of(384_000_000)],
      [t("a satellite to the ground", "卫星到地面"), Q.of(36_000_000)],
      [t("Mars to the Earth, when they are closest", "火星最接近地球时到地球"), Q.of(57_000_000_000)],
      [t("Venus to the Earth, when they are closest", "金星最接近地球时到地球"), Q.of(42_000_000_000)],
      [t("Jupiter to the Earth, at one time", "某时木星到地球"), Q.of(630_000_000_000)],
      [t("Beijing to Shanghai, along a fibre 1200 km long", "北京到上海的一条 1200 km 长的光纤"), Q.of(1_200_000)],
      [t("one side of the Earth to the other, about 12 750 km", "地球一侧到另一侧，约 12750 km"), Q.of(12_750_000)],
      [t("the Sun to Saturn", "太阳到土星"), Q.of(1_430_000_000_000)],
      [t("a space probe 3 × 10¹² m away to the Earth", "距地球 3 × 10¹² m 的探测器到地球"), Q.of(3_000_000_000_000)],
    ] as const);
    const time = s.div(c);
    return quantityProblem({
      prompt: t(
        `How long does light take to travel from ${what.en}, a distance of $${qty(s, "m")}$? Take $c = ${qty(c, "m/s")}$.`,
        `光从${what["zh-CN"]}，传播 $${qty(s, "m")}$ 需要多长时间？取 $c = ${qty(c, "m/s")}$。`,
      ),
      answer: time,
      unit: "s",
      mistakes: [
        { value: s.mul(c), why: t("Time is distance divided by speed.", "时间等于路程除以速度。") },
        {
          value: s.div(Q.of(340)),
          why: t(
            "That uses the speed of sound; light travels at $3 \\times 10^{8}\\ \\mathrm{m/s}$.",
            "这用的是声速，光速是 $3 \\times 10^{8}\\ \\mathrm{m/s}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Light travels at a steady $${qty(c, "m/s")}$, so

$$t = \\frac{s}{c} = \\frac{${show(s)}}{${show(c)}} ${approx(time)} ${qty(time, "s")}.$$`,
          `光以 $${qty(c, "m/s")}$ 匀速传播，所以

$$t = \\frac{s}{c} = \\frac{${show(s)}}{${show(c)}} ${approx(time)} ${qty(time, "s")}.$$`,
        ),
        t(
          `$${show(c)} \\times ${show(time)} ${approx(time.mul(c))} ${show(time.mul(c))}\\ \\mathrm{m}$, the distance given. ✓`,
          `$${show(c)} \\times ${show(time)} ${approx(time.mul(c))} ${show(time.mul(c))}\\ \\mathrm{m}$，正是题中的距离。✓`,
        ),
      ),
    });
  },
};

const lightYearM = Q.parse("9460000000000000");

const lightYear: KnowledgePointDef = {
  id: "the-light-year",
  title: t("The light-year", "光年"),
  explanation: t(
    `The distances to the stars are so great that astronomers measure them in **light-years**: the distance light travels in a vacuum in one year,

$$1\\ \\text{light-year} = 3 \\times 10^{8}\\ \\mathrm{m/s} \\times 365 \\times 24 \\times 3600\\ \\mathrm{s} \\approx 9.46 \\times 10^{15}\\ \\mathrm{m}.$$

> **Watch out.** A light-year is a unit of **length**, not of time, despite its name.`,
    `恒星离我们非常遥远，天文学上用**光年**来表示距离：光在真空中一年内传播的距离，

$$1\\ \\text{光年} = 3 \\times 10^{8}\\ \\mathrm{m/s} \\times 365 \\times 24 \\times 3600\\ \\mathrm{s} \\approx 9.46 \\times 10^{15}\\ \\mathrm{m}.$$

> **注意。** 光年虽然带一个"年"字，却是**长度**单位，不是时间单位。`,
  ),
  generate(rng) {
    const [star, n] = rng.cycle([
      [t("Proxima Centauri, the nearest star", "离太阳最近的恒星比邻星"), Q.parse("4.2")],
      [t("Sirius", "天狼星"), Q.parse("8.6")],
      [t("Vega", "织女星"), Q.of(25)],
      [t("Altair", "牛郎星"), Q.of(16)],
      [t("a star", "某颗恒星"), Q.of(10)],
      [t("Barnard's Star", "巴纳德星"), Q.parse("6")],
      [t("Procyon", "南河三"), Q.parse("11.4")],
      [t("Arcturus", "大角星"), Q.of(37)],
      [t("Pollux", "北河三"), Q.of(34)],
      [t("Fomalhaut", "北落师门"), Q.of(25)],
      [t("Aldebaran", "毕宿五"), Q.of(65)],
    ] as const);
    const d = n.mul(lightYearM);
    return quantityProblem({
      prompt: t(
        `${cap(star.en)} is about $${show(n)}$ light-years away. Taking $1$ light-year as $9.46 \\times 10^{15}\\ \\mathrm{m}$, how far away is it in metres?`,
        `${star["zh-CN"]}离我们约 $${show(n)}$ 光年。$1$ 光年取 $9.46 \\times 10^{15}\\ \\mathrm{m}$，它离我们多少米？`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        {
          value: n.mul(c),
          why: t(
            "That is how far light goes in one second; a light-year is the distance in a whole year.",
            "这是光一秒内传播的距离，光年是光一整年内传播的距离。",
          ),
        },
        {
          value: n.mul(c).mul(Q.of(365 * 24)),
          why: t(
            "Change the year into seconds: $365 \\times 24 \\times 3600$, not hours.",
            "要把一年化成秒：$365 \\times 24 \\times 3600$，而不是小时。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Each light-year is $9.46 \\times 10^{15}\\ \\mathrm{m}$, so

$$d = ${show(n)} \\times 9.46 \\times 10^{15}\\ \\mathrm{m} ${approx(d)} ${qty(d, "m")}.$$`,
          `每光年是 $9.46 \\times 10^{15}\\ \\mathrm{m}$，所以

$$d = ${show(n)} \\times 9.46 \\times 10^{15}\\ \\mathrm{m} ${approx(d)} ${qty(d, "m")}.$$`,
        ),
        t(
          `Light needs $${show(n)}$ years to cover it, far longer than the 500 s from the Sun: stars are much farther than the Sun. ✓`,
          `光要走 $${show(n)}$ 年，远远超过从太阳来的 500 s：恒星比太阳远得多。✓`,
        ),
      ),
    });
  },
};

const laserRanging: KnowledgePointDef = {
  id: "laser-ranging",
  title: t("Measuring distance with light", "用激光测距"),
  explanation: t(
    `Astronauts left mirrors on the Moon. A laser pulse sent from the Earth is reflected back by them, and the time $t$ for the round trip gives the distance:

$$d = \\frac{ct}{2}.$$

A round trip of $2.56\\ \\mathrm{s}$ means the Moon is $\\frac{3 \\times 10^{8} \\times 2.56}{2} = 3.84 \\times 10^{8}\\ \\mathrm{m}$ away. Sound could not do this, because it cannot travel through the vacuum of space.

> **Watch out.** The light goes there and back: halve the distance it travels.`,
    `航天员在月球上放置了反射器。从地球发出的激光脉冲被它反射回来，根据往返的时间 $t$ 就能算出距离：

$$d = \\frac{ct}{2}.$$

往返用时 $2.56\\ \\mathrm{s}$，月球离地球 $\\frac{3 \\times 10^{8} \\times 2.56}{2} = 3.84 \\times 10^{8}\\ \\mathrm{m}$。声音做不到这一点，因为它不能在真空中传播。

> **注意。** 光走了一个来回：传播的路程要除以 2。`,
  ),
  generate(rng) {
    const [what, tt] = rng.cycle([
      [t("the Moon", "月球"), Q.parse("2.56")],
      [t("the Moon", "月球"), Q.parse("2.5")],
      [t("the Moon", "月球"), Q.parse("2.6")],
      [t("a satellite", "一颗卫星"), Q.parse("0.24")],
      [t("a satellite", "一颗卫星"), Q.parse("0.004")],
      [t("a mountain top", "一座山顶"), Q.parse("0.00004")],
      [t("a far building", "远处的一座大楼"), Q.parse("0.00001")],
      [t("a satellite", "一颗卫星"), Q.parse("0.012")],
      [t("a satellite", "一颗卫星"), Q.parse("0.08")],
      [t("a reflector on a high tower", "高塔上的反射器"), Q.parse("0.000002")],
    ] as const);
    const d = c.mul(tt).div(two);
    return quantityProblem({
      prompt: t(
        `A laser pulse is sent to a reflector on ${what.en} and returns $${qty(tt, "s")}$ after it was sent. Taking $c = ${qty(c, "m/s")}$, how far away is the reflector?`,
        `向${what["zh-CN"]}上的反射器发射一束激光脉冲，发射后 $${qty(tt, "s")}$ 收到反射回来的光。取 $c = ${qty(c, "m/s")}$，${what["zh-CN"]}离发射处多远？`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        { value: c.mul(tt), why: t("The pulse travels there and back: halve the distance.", "激光往返一趟：路程要除以 2。") },
        { value: c.div(tt).div(two), why: t("Distance is speed times time.", "路程等于速度乘以时间。") },
      ],
      solution: withCheck(
        t(
          `The pulse goes to ${what.en} and back in $${qty(tt, "s")}$, so the distance is half of $ct$:

$$d = \\frac{ct}{2} = \\frac{${show(c)} \\times ${show(tt)}}{2} ${approx(d)} ${qty(d, "m")}.$$`,
          `激光在 $${qty(tt, "s")}$ 内到${what["zh-CN"]}再返回，距离是 $ct$ 的一半：

$$d = \\frac{ct}{2} = \\frac{${show(c)} \\times ${show(tt)}}{2} ${approx(d)} ${qty(d, "m")}.$$`,
        ),
        t(
          `There and back, $2 \\times ${show(d)}\\ \\mathrm{m}$ at $${show(c)}\\ \\mathrm{m/s}$ takes $${show(tt)}\\ \\mathrm{s}$. ✓`,
          `往返 $2 \\times ${show(d)}\\ \\mathrm{m}$，以 $${show(c)}\\ \\mathrm{m/s}$ 传播需 $${show(tt)}\\ \\mathrm{s}$。✓`,
        ),
      ),
    });
  },
};

/** speedOfLight teaches the speed of light, the light-year and ranging with light. */
export const speedOfLight: TopicDef = {
  id: "speed-of-light",
  title: t("The Speed of Light", "光速"),
  summary: t(
    "Use the speed of light to find travel times, convert light-years to metres, and find distances by laser ranging.",
    "用光速求传播时间，把光年换算成米，并用激光测距求距离。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["straight-line-propagation", "average-speed"],
  encompasses: [],
  intro: t(
    `Light is the fastest thing there is: $3 \\times 10^{8}\\ \\mathrm{m}$ each second in a vacuum, almost a million times the speed of sound. That is why we see lightning before we hear thunder.

Yet the universe is so large that even light takes time to cross it: eight minutes from the Sun, years from the nearest stars. Astronomers measure star distances in **light-years**.

In this lesson we calculate travel times of light, convert light-years, and measure distances with laser pulses.`,
    `光是最快的：在真空中每秒传播 $3 \\times 10^{8}\\ \\mathrm{m}$，几乎是声速的一百万倍。所以我们先看到闪电，后听到雷声。

然而宇宙如此辽阔，光穿越它也需要时间：从太阳来要八分多钟，从最近的恒星来要好几年。天文学家用**光年**表示恒星的距离。

这节课计算光传播的时间，换算光年，并用激光脉冲测量距离。`,
  ),
  knowledgePoints: [lightTime, lightYear, laserRanging],
};

// The law of reflection

const reflectionAngle: KnowledgePointDef = {
  id: "angle-of-reflection",
  title: t("The angle of reflection", "反射角"),
  explanation: t(
    `When light is reflected, the line at right angles to the surface at the point of incidence is the **normal**. The **angle of incidence** $i$ is between the incident ray and the normal; the **angle of reflection** $r$ between the reflected ray and the normal. The **law of reflection** says:

- the reflected ray, the incident ray and the normal lie in one plane;
- the reflected ray and the incident ray are on opposite sides of the normal;
- the angle of reflection equals the angle of incidence, $r = i$.

> **Watch out.** Angles are measured from the **normal**, not from the mirror. If you are given the angle between the ray and the mirror, the angle of incidence is $90^{\\circ}$ minus it.`,
    `光发生反射时，过入射点垂直于反射面的直线叫做**法线**。入射光线与法线的夹角叫做**入射角** $i$，反射光线与法线的夹角叫做**反射角** $r$。**光的反射定律**：

- 反射光线、入射光线和法线在同一平面内；
- 反射光线、入射光线分别位于法线两侧；
- 反射角等于入射角，$r = i$。

> **注意。** 角是从**法线**量起的，不是从镜面量起。如果已知光线与镜面的夹角，入射角等于 $90^{\\circ}$ 减去它。`,
  ),
  generate(rng) {
    const i = rng.cycle([20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 45, 15]);
    const glancing = rng.cycle([false, true, false, true, true]);
    const I = Q.of(i);
    const G = Q.of(90 - i);
    const shown = glancing ? G : I;
    return {
      ...quantityProblem({
        prompt: glancing
          ? t(
              `A ray of light strikes a plane mirror at $${deg(G)}$ to the surface of the mirror. What is the angle of reflection?`,
              `一束光射到平面镜上，与镜面的夹角为 $${deg(G)}$。反射角是多少？`,
            )
          : t(
              `A ray of light strikes a plane mirror with an angle of incidence of $${deg(I)}$. What is the angle of reflection?`,
              `一束光射到平面镜上，入射角为 $${deg(I)}$。反射角是多少？`,
            ),
        answer: I,
        unit: "°",
        mistakes: glancing
          ? [
              {
                value: G,
                why: t(
                  "That is the angle with the mirror; angles of incidence and reflection are measured from the normal.",
                  "这是与镜面的夹角；入射角和反射角都是从法线量起的。",
                ),
              },
            ]
          : [
              {
                value: G,
                why: t(
                  "The angle of reflection is measured from the normal, not from the mirror.",
                  "反射角是从法线量起的，不是从镜面量起。",
                ),
              },
            ],
        solution: withCheck(
          glancing
            ? t(
                `The normal is at right angles to the mirror, so the angle of incidence is $90^{\\circ} - ${deg(G)} = ${deg(I)}$. By the law of reflection the angle of reflection equals it: $r = ${deg(I)}$.`,
                `法线与镜面垂直，所以入射角为 $90^{\\circ} - ${deg(G)} = ${deg(I)}$。由反射定律，反射角等于入射角：$r = ${deg(I)}$。`,
              )
            : t(
                `By the law of reflection the angle of reflection equals the angle of incidence: $r = i = ${deg(I)}$.`,
                `由反射定律，反射角等于入射角：$r = i = ${deg(I)}$。`,
              ),
          t(
            `The reflected ray makes $${deg(G)}$ with the mirror on the other side, mirroring the incident ray. ✓`,
            `反射光线在法线另一侧，与镜面也成 $${deg(G)}$，与入射光线对称。✓`,
          ),
        ),
      }),
      figure: {
        svg: reflection(
          i,
          glancing ? { glancing: deg(shown).replace("^{\\circ}", "°"), hideReflected: true } : { incident: `${i}°`, hideReflected: true },
        ),
        alt: glancing
          ? t(
              `A ray strikes a plane mirror at ${90 - i}° to its surface; the dashed normal stands at the point of incidence.`,
              `一束光射到平面镜上，与镜面成 ${90 - i}°；入射点处画有虚线法线。`,
            )
          : t(`A ray strikes a plane mirror at ${i}° to the dashed normal.`, `一束光射到平面镜上，与虚线法线成 ${i}°。`),
      },
      solutionFigure: {
        svg: reflection(i, { incident: `${i}°`, reflected: `${i}°` }),
        alt: t(
          `The incident and reflected rays each make ${i}° with the normal, on opposite sides.`,
          `入射光线和反射光线分别在法线两侧，与法线都成 ${i}°。`,
        ),
      },
    };
  },
};

const betweenRays: KnowledgePointDef = {
  id: "angle-between-the-rays",
  title: t("The angle between the rays", "入射光线与反射光线的夹角"),
  explanation: t(
    `Since the angles of incidence and reflection are equal and lie on either side of the normal, the angle between the incident and reflected rays is

$$\\theta = i + r = 2i.$$

If the angle of incidence grows by some amount, the angle between the rays grows by twice that amount. Light striking a mirror along the normal ($i = 0$) is reflected straight back.

> **Watch out.** Halve the angle between the rays to get the angle of incidence; do not take it for the angle of incidence itself.`,
    `反射角等于入射角，并分别位于法线两侧，所以入射光线与反射光线的夹角为

$$\\theta = i + r = 2i.$$

入射角增大多少，两光线的夹角就增大它的两倍。光沿法线射到镜面上（$i = 0$）时，会原路返回。

> **注意。** 两光线夹角的一半才是入射角，不要把夹角当成入射角。`,
  ),
  generate(rng) {
    const mode = rng.cycle(["between", "incidence", "glancing", "change", "between", "incidence"] as const);
    const i = rng.cycle([15, 20, 25, 30, 35, 40, 50, 55, 60, 70]);
    const I = Q.of(i);
    if (mode === "change") {
      const dx = rng.cycle([5, 10, 15]);
      const D = Q.of(dx);
      return quantityProblem({
        prompt: t(
          `A ray strikes a plane mirror with an angle of incidence of $${deg(I)}$. The ray is turned so that the angle of incidence grows by $${deg(D)}$. By how much does the angle between the incident and reflected rays grow?`,
          `一束光射到平面镜上，入射角为 $${deg(I)}$。转动光线使入射角增大 $${deg(D)}$，入射光线与反射光线的夹角增大多少？`,
        ),
        answer: D.mul(two),
        unit: "°",
        mistakes: [
          {
            value: D,
            why: t(
              "The angle of reflection grows by the same amount too: the angle between the rays grows by twice as much.",
              "反射角也增大同样多：两光线的夹角增大两倍。",
            ),
          },
          {
            value: I.add(D).mul(two),
            why: t("That is the new angle between the rays; the question asks how much it grows.", "这是新的夹角，题目问的是增大了多少。"),
          },
        ],
        solution: withCheck(
          t(
            `Before: $2 \\times ${deg(I)} = ${deg(I.mul(two))}$. After: $2 \\times ${deg(I.add(D))} = ${deg(I.add(D).mul(two))}$. The angle between the rays grows by **$${deg(D.mul(two))}$**.`,
            `原来：$2 \\times ${deg(I)} = ${deg(I.mul(two))}$；后来：$2 \\times ${deg(I.add(D))} = ${deg(I.add(D).mul(two))}$。两光线的夹角增大了 **$${deg(D.mul(two))}$**。`,
          ),
          t(
            "Both the angle of incidence and the angle of reflection grew, each by the same amount. ✓",
            "入射角和反射角都增大了，各增大同样多。✓",
          ),
        ),
      });
    }
    if (mode === "incidence") {
      const theta = I.mul(two);
      return quantityProblem({
        prompt: t(
          `The angle between the incident and reflected rays at a plane mirror is $${deg(theta)}$. What is the angle of incidence?`,
          `光射到平面镜上，入射光线与反射光线的夹角为 $${deg(theta)}$。入射角是多少？`,
        ),
        answer: I,
        unit: "°",
        mistakes: [
          {
            value: theta,
            why: t(
              "That is the angle between the rays, the sum of the angles of incidence and reflection.",
              "这是两光线的夹角，是入射角与反射角之和。",
            ),
          },
          {
            value: Q.of(90).sub(I),
            why: t(
              "That is the angle with the mirror; the angle of incidence is measured from the normal.",
              "这是与镜面的夹角，入射角是从法线量起的。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `The normal bisects the angle between the rays, since $r = i$. So $i = \\frac{${deg(theta)}}{2} = ${deg(I)}$.`,
            `因为 $r = i$，法线平分两光线的夹角。所以 $i = \\frac{${deg(theta)}}{2} = ${deg(I)}$。`,
          ),
          t(`$${deg(I)} + ${deg(I)} = ${deg(theta)}$. ✓`, `$${deg(I)} + ${deg(I)} = ${deg(theta)}$。✓`),
        ),
      });
    }
    const glancing = mode === "glancing";
    const G = Q.of(90 - i);
    const theta = I.mul(two);
    return {
      ...quantityProblem({
        prompt: glancing
          ? t(
              `A ray strikes a plane mirror at $${deg(G)}$ to the mirror's surface. What is the angle between the incident and reflected rays?`,
              `一束光射到平面镜上，与镜面的夹角为 $${deg(G)}$。入射光线与反射光线的夹角是多少？`,
            )
          : t(
              `A ray strikes a plane mirror with an angle of incidence of $${deg(I)}$. What is the angle between the incident and reflected rays?`,
              `一束光射到平面镜上，入射角为 $${deg(I)}$。入射光线与反射光线的夹角是多少？`,
            ),
        answer: theta,
        unit: "°",
        mistakes: glancing
          ? [
              {
                value: G.mul(two),
                why: t(
                  "Find the angle of incidence from the normal first: $90^{\\circ}$ minus the angle with the mirror.",
                  "先求入射角：$90^{\\circ}$ 减去与镜面的夹角。",
                ),
              },
              {
                value: I,
                why: t("That is only the angle of incidence; add the equal angle of reflection.", "这只是入射角，还要加上相等的反射角。"),
              },
            ]
          : [
              {
                value: I,
                why: t("That is only the angle of incidence; add the equal angle of reflection.", "这只是入射角，还要加上相等的反射角。"),
              },
            ],
        solution: withCheck(
          t(
            `${glancing ? `The angle of incidence is $90^{\\circ} - ${deg(G)} = ${deg(I)}$. ` : ""}The angle of reflection equals it, so the angle between the rays is $${deg(I)} + ${deg(I)} = ${deg(theta)}$.`,
            `${glancing ? `入射角为 $90^{\\circ} - ${deg(G)} = ${deg(I)}$。` : ""}反射角等于入射角，所以两光线的夹角为 $${deg(I)} + ${deg(I)} = ${deg(theta)}$。`,
          ),
          t(
            `Half of $${deg(theta)}$ is $${deg(I)}$, the angle each ray makes with the normal. ✓`,
            `$${deg(theta)}$ 的一半是 $${deg(I)}$，正是每条光线与法线的夹角。✓`,
          ),
        ),
      }),
      solutionFigure: {
        svg: reflection(i, { incident: `${i}°`, reflected: `${i}°` }),
        alt: t(
          `The incident and reflected rays each make ${i}° with the normal, ${2 * i}° between them.`,
          `入射光线和反射光线与法线都成 ${i}°，两者夹角为 ${2 * i}°。`,
        ),
      },
    };
  },
};

/** lawOfReflection teaches the law of reflection. */
export const lawOfReflection: TopicDef = {
  id: "law-of-reflection",
  title: t("The Law of Reflection", "光的反射定律"),
  summary: t(
    "Find angles of reflection from the normal, and the angle between the incident and reflected rays.",
    "从法线出发求反射角，以及入射光线与反射光线的夹角。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["straight-line-propagation"],
  encompasses: [],
  intro: t(
    `Shine a torch at a mirror and the beam bounces off at a definite angle. Measured from the **normal**, the line at right angles to the mirror, the angle at which light leaves equals the angle at which it arrives: the **law of reflection**.

This one rule explains how mirrors form images, why a bicycle reflector shines back at a car and how a periscope works.

In this lesson we use the law of reflection to find the angles of reflected rays.`,
    `用手电筒照镜子，光会以确定的角度反射出去。从**法线**，即垂直于镜面的直线量起，光离开的角度等于射来的角度：这就是**光的反射定律**。

这一条规律解释了平面镜如何成像、自行车尾灯为什么能把车灯的光反射回去、潜望镜如何工作。

这节课用光的反射定律求反射光线的角度。`,
  ),
  knowledgePoints: [reflectionAngle, betweenRays],
};

// Specular and diffuse reflection

const kindCats = {
  specular: {
    name: t("specular reflection", "镜面反射"),
    not: t(
      "Specular reflection is from a smooth surface, sending parallel light off in one direction.",
      "镜面反射发生在光滑表面，平行光反射后仍沿同一方向。",
    ),
  },
  diffuse: {
    name: t("diffuse reflection", "漫反射"),
    not: t(
      "Diffuse reflection is from a rough surface, sending light off in all directions.",
      "漫反射发生在粗糙表面，光被反射向各个方向。",
    ),
  },
} as const;

const kindCases: readonly Case<keyof typeof kindCats>[] = [
  {
    q: t(
      'From some seats the shiny blackboard "glares" and the writing cannot be read. Which kind of reflection is it?',
      '坐在某些位置上，黑板"反光"看不清字。这是哪种反射？',
    ),
    k: "specular",
    reason: t(
      "A smooth patch sends the light in one direction, into those eyes: **specular reflection**.",
      "光滑的部分把光反射到同一方向，正好射入这些人眼中：**镜面反射**。",
    ),
  },
  {
    q: t(
      "Everyone in a cinema can see the picture on the screen, wherever they sit. Which kind of reflection is it?",
      "电影院里，坐在各个位置的观众都能看到银幕上的画面。这是哪种反射？",
    ),
    k: "diffuse",
    reason: t("The rough screen sends light in all directions: **diffuse reflection**.", "粗糙的银幕把光反射向各个方向：**漫反射**。"),
  },
  {
    q: t("A calm lake shows a clear image of the hills. Which kind of reflection is it?", "平静的湖面清晰地映出远山。这是哪种反射？"),
    k: "specular",
    reason: t("The smooth water acts as a mirror: **specular reflection**.", "平静的水面相当于镜子：**镜面反射**。"),
  },
  {
    q: t("You can read a page of a book from any direction. Which kind of reflection is it?", "从各个方向都能看清书上的字。这是哪种反射？"),
    k: "diffuse",
    reason: t("The paper is rough on a small scale: **diffuse reflection**.", "纸面实际上凹凸不平：**漫反射**。"),
  },
  {
    q: t(
      "The glass wall of a tall building dazzles people in the street: light pollution. Which kind of reflection is it?",
      "高楼的玻璃幕墙使路人感到刺眼，造成光污染。这是哪种反射？",
    ),
    k: "specular",
    reason: t(
      "The smooth glass sends sunlight in one direction: **specular reflection**.",
      "光滑的玻璃把阳光反射到同一方向：**镜面反射**。",
    ),
  },
  {
    q: t(
      "A classroom wall is painted with rough matt paint, so it can be seen from everywhere without glare. Which kind of reflection is it?",
      "教室的墙壁刷成粗糙的亚光漆，从各处看都不刺眼。这是哪种反射？",
    ),
    k: "diffuse",
    reason: t("The rough surface sends light in all directions: **diffuse reflection**.", "粗糙的表面把光反射向各个方向：**漫反射**。"),
  },
  {
    q: t(
      "Walking towards the Moon at night after rain, you see bright patches on the road: puddles. Which kind of reflection is it?",
      "雨后的夜晚迎着月光走，地上发亮的地方是积水。这是哪种反射？",
    ),
    k: "specular",
    reason: t(
      "The smooth water sends moonlight straight into your eyes: **specular reflection**.",
      "平静的水面把月光直接反射到眼中：**镜面反射**。",
    ),
  },
  {
    q: t("We can see a tree from all around it. Which kind of reflection is it?", "我们从四面八方都能看到一棵树。这是哪种反射？"),
    k: "diffuse",
    reason: t("The leaves and bark send light in all directions: **diffuse reflection**.", "树叶和树皮把光反射向各个方向：**漫反射**。"),
  },
  {
    q: t(
      "A polished car shows a sharp image of the street lamp. Which kind of reflection is it?",
      "擦亮的汽车车身上能清楚地映出路灯。这是哪种反射？",
    ),
    k: "specular",
    reason: t("The smooth paint acts as a mirror: **specular reflection**.", "光滑的车漆相当于镜子：**镜面反射**。"),
  },
  {
    q: t(
      "Dust in the air of a room lets you see the beam of sunlight from a window from the side. Which kind of reflection is it?",
      "室内空气中的灰尘使我们能从侧面看到窗口射入的光束。这是哪种反射？",
    ),
    k: "diffuse",
    reason: t("The specks send light off in all directions: **diffuse reflection**.", "微小的灰尘把光反射向各个方向：**漫反射**。"),
  },
  {
    q: t("A still bathroom mirror shows your face sharply. Which kind of reflection is it?", "浴室的镜子清楚地映出你的脸。这是哪种反射？"),
    k: "specular",
    reason: t("A mirror is smooth: **specular reflection**.", "镜子表面光滑：**镜面反射**。"),
  },
  {
    q: t(
      "A sheet of white paper does not form an image of a lamp, though it reflects much light. Which kind of reflection is it?",
      "白纸反射了很多光，却映不出台灯的像。这是哪种反射？",
    ),
    k: "diffuse",
    reason: t("Rough paper scatters the light in all directions: **diffuse reflection**.", "粗糙的纸面把光反射向各个方向：**漫反射**。"),
  },
];

const whichKind: KnowledgePointDef = {
  id: "specular-or-diffuse",
  title: t("Specular or diffuse", "镜面反射还是漫反射"),
  explanation: t(
    `A smooth surface such as a mirror or still water sends parallel light off in one direction: **specular reflection**. It forms images and can dazzle, but only from one direction. A rough surface such as paper, cloth or a wall sends parallel light off in all directions: **diffuse reflection**. It lets us see non-luminous objects from every side.

> **Watch out.** Both kinds obey the law of reflection at every point. In diffuse reflection the normals point in different directions at different points, so the reflected rays spread out.`,
    `光滑的表面，如镜子、平静的水面，把平行光反射到同一方向：**镜面反射**。它能成像，也会刺眼，但只在某一方向上。粗糙的表面，如纸、布、墙壁，把平行光反射向各个方向：**漫反射**。正是漫反射使我们能从各个方向看到不发光的物体。

> **注意。** 两种反射在每一点上都遵循光的反射定律。漫反射时，各点的法线方向不同，所以反射光线射向四面八方。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      kindCats,
      kindCases,
      t(
        "Ask whether the surface is smooth, giving one direction, or rough, giving every direction.",
        "想一想：表面是光滑的，把光反射到一个方向；还是粗糙的，把光反射向各个方向。",
      ),
    ),
};

const reflectionFacts: readonly Situation[] = [
  {
    q: t("Does diffuse reflection obey the law of reflection?", "漫反射遵循光的反射定律吗？"),
    a: t("Yes, at every point", "遵循，每一点都遵循"),
    wrong: [
      {
        text: t("No, the light is scattered at random", "不遵循，光是随机散开的"),
        why: t("At each point the angle of reflection still equals the angle of incidence.", "在每一点上，反射角仍然等于入射角。"),
      },
      { text: t("Only for white surfaces", "只有白色表面才遵循"), why: t("Colour has nothing to do with it.", "这与颜色无关。") },
    ],
    reason: t(
      "Each tiny part of a rough surface reflects by the law of reflection; the normals differ from point to point, so the rays spread out. **Yes, at every point.**",
      "粗糙表面的每一小部分都遵循反射定律，只是各点的法线方向不同，反射光线才射向各处。**遵循，每一点都遵循。**",
    ),
  },
  {
    q: t("Why can we see a book on a table, though it gives out no light?", "书本身不发光，我们为什么能看到桌上的书？"),
    a: t("It reflects light into our eyes", "它反射的光进入了我们的眼睛"),
    wrong: [
      {
        text: t("Our eyes send out light that reaches it", "我们的眼睛发出的光照到了它"),
        why: t("Eyes receive light; they do not send it out.", "眼睛接收光，并不发出光。"),
      },
      { text: t("It is a weak light source", "它是一个微弱的光源"), why: t("A book makes no light of its own.", "书自身不发光。") },
    ],
    reason: t(
      "We see a non-luminous object when light it reflects, here by diffuse reflection, **enters our eyes**.",
      "不发光的物体反射的光（这里是漫反射）**进入我们的眼睛**，我们就看见了它。",
    ),
  },
  {
    q: t(
      "At night, walking with the Moon behind you after rain, which parts of the ground look darker?",
      "雨后的夜晚背着月光走，地上哪里看起来更暗？",
    ),
    a: t("The puddles", "积水处"),
    wrong: [
      {
        text: t("The dry ground", "干燥的地面"),
        why: t("Dry ground reflects diffusely and sends some light back to you.", "干燥地面发生漫反射，有一部分光反射到你眼中。"),
      },
      {
        text: t("Both look equally bright", "两者一样亮"),
        why: t("The puddles reflect specularly, sending the moonlight away from you.", "积水发生镜面反射，把月光反射到了远离你的方向。"),
      },
    ],
    reason: t(
      "With the Moon behind you, the smooth puddles reflect the moonlight forward, away from your eyes, while the rough ground sends some back: **the puddles** look darker.",
      "背着月光走，平静的积水把月光向前反射，没有进入你的眼睛，粗糙的地面则有一部分光反射回来：**积水处**更暗。",
    ),
  },
  {
    q: t(
      "At night, walking towards the Moon after rain, which parts of the ground look brighter?",
      "雨后的夜晚迎着月光走，地上哪里看起来更亮？",
    ),
    a: t("The puddles", "积水处"),
    wrong: [
      {
        text: t("The dry ground", "干燥的地面"),
        why: t(
          "The dry ground scatters light in all directions, so only a little reaches you.",
          "干燥地面把光反射向各个方向，射入眼中的较少。",
        ),
      },
      {
        text: t("Both look equally bright", "两者一样亮"),
        why: t("The puddles send the moonlight in one direction, straight towards you.", "积水把月光反射到一个方向，正好射向你。"),
      },
    ],
    reason: t(
      "Facing the Moon, the smooth puddles reflect the moonlight straight into your eyes: **the puddles** look brighter.",
      "迎着月光走，平静的积水把月光直接反射到眼中：**积水处**更亮。",
    ),
  },
  {
    q: t("Why is a cinema screen made of rough white cloth rather than smooth glass?", "电影银幕为什么用粗糙的白布，而不用光滑的玻璃？"),
    a: t("So that light is reflected in all directions, to every seat", "使光反射向各个方向，各个座位都能看到"),
    wrong: [
      { text: t("So that it gives out its own light", "使它自身能发光"), why: t("A screen is not a light source.", "银幕不是光源。") },
      {
        text: t("So that the image is reflected in one direction only", "使像只反射到一个方向"),
        why: t("That would show the film to only a few seats.", "那样只有少数座位能看到。"),
      },
    ],
    reason: t(
      "The rough cloth reflects diffusely, **so light reaches every seat**; white reflects light of every colour.",
      "粗糙的白布发生漫反射，**使光反射到每个座位**；白色能反射各种色光。",
    ),
  },
  {
    q: t("A ray strikes a mirror along the normal. Where does it go?", "一条光线沿法线射到镜面上，它将怎样传播？"),
    a: t("Straight back along its path", "沿原路返回"),
    wrong: [
      {
        text: t("Straight on through the mirror", "穿过镜子继续向前"),
        why: t("A mirror reflects light; it does not let it through.", "镜子反射光，不让光透过。"),
      },
      {
        text: t("Along the mirror's surface", "沿镜面传播"),
        why: t("The angle of reflection is $0^{\\circ}$, along the normal.", "反射角为 $0^{\\circ}$，沿法线。"),
      },
    ],
    reason: t(
      "The angle of incidence is $0^{\\circ}$, so the angle of reflection is $0^{\\circ}$ too: the ray goes **straight back along its path**.",
      "入射角为 $0^{\\circ}$，反射角也为 $0^{\\circ}$：光线**沿原路返回**。",
    ),
  },
  {
    q: t(
      "If a reflected ray is sent back along its path towards the mirror, where does it go after reflection?",
      "如果让光逆着反射光线的方向射到镜面上，它反射后沿什么方向射出？",
    ),
    a: t("Back along the original incident ray", "逆着原来的入射光线射出"),
    wrong: [
      {
        text: t("Along the normal", "沿法线射出"),
        why: t("Only a ray along the normal comes back along the normal.", "只有沿法线入射的光才沿法线返回。"),
      },
      {
        text: t("Somewhere unpredictable", "方向无法确定"),
        why: t("Light paths are reversible: the direction is fixed.", "光路是可逆的，方向是确定的。"),
      },
    ],
    reason: t(
      "In reflection the path of light is **reversible**: the ray goes **back along the original incident ray**.",
      "在反射现象中，光路是**可逆**的：光**逆着原来的入射光线射出**。",
    ),
  },
  {
    q: t("Why does a mirror in a dark room not let you see yourself?", "在黑暗的房间里，为什么照镜子看不到自己？"),
    a: t("No light falls on you to be reflected", "没有光照到你身上再被反射"),
    wrong: [
      {
        text: t("Mirrors only work in daylight", "镜子只在白天起作用"),
        why: t("Mirrors reflect any light; there just is none here.", "镜子能反射任何光，只是这里没有光。"),
      },
      {
        text: t("Your eyes need sound to see", "眼睛需要声音才能看见"),
        why: t("Seeing needs light, not sound.", "看见需要光，而不是声音。"),
      },
    ],
    reason: t(
      "To see yourself, light must fall on you, reach the mirror and be reflected into your eyes. In the dark **no light falls on you to be reflected**.",
      "要看到自己，必须有光照到你身上，再射到镜子上反射进你的眼睛。黑暗中**没有光照到你身上再被反射**。",
    ),
  },
  {
    q: t("Why do we see a red flower from every direction in a garden?", "为什么在花园的各个方向都能看到一朵红花？"),
    a: t("Its petals reflect light diffusely", "花瓣对光发生了漫反射"),
    wrong: [
      {
        text: t("Its petals reflect light specularly", "花瓣对光发生了镜面反射"),
        why: t("Specular reflection would send the light one way only.", "镜面反射只会把光反射到一个方向。"),
      },
      { text: t("The flower gives out red light of its own", "花自身发出红光"), why: t("A flower is not a light source.", "花不是光源。") },
    ],
    reason: t(
      "The petals are rough, so **they reflect light diffusely**, sending it in all directions.",
      "花瓣表面粗糙，**发生漫反射**，把光反射向各个方向。",
    ),
  },
  {
    q: t(
      "Why does a newly polished floor show reflections of the lights, while an old scratched one does not?",
      "为什么新打磨的地板能映出灯的影像，而划痕累累的旧地板不能？",
    ),
    a: t("The polished floor is smooth and reflects specularly", "打磨后的地板光滑，发生镜面反射"),
    wrong: [
      {
        text: t("The old floor absorbs all light", "旧地板吸收了所有的光"),
        why: t(
          "We can still see the old floor, so it reflects light, but diffusely.",
          "我们仍能看到旧地板，说明它反射光，只是发生漫反射。",
        ),
      },
      {
        text: t("The polished floor is a light source", "打磨后的地板是光源"),
        why: t("Polishing does not make a floor shine with its own light.", "打磨不会使地板自身发光。"),
      },
    ],
    reason: t(
      "**The polished floor is smooth and reflects specularly**, forming images; the scratched floor is rough and reflects diffusely.",
      "**打磨后的地板光滑，发生镜面反射**，能成像；划痕累累的地板粗糙，发生漫反射。",
    ),
  },
];

const seeingObjects: KnowledgePointDef = {
  id: "seeing-by-reflected-light",
  title: t("Seeing by reflected light", "靠反射光看见物体"),
  explanation: t(
    `We see a body that is not a light source because light falls on it and some of the reflected light enters our eyes. Most surfaces reflect diffusely, so they can be seen from every side. Smooth surfaces such as water reflect specularly: they look very bright from one direction and dark from others. In every reflection the path of light is **reversible**.

> **Watch out.** Our eyes do not send out light; they receive it. With no light falling on a body, we cannot see it.`,
    `我们能看见不发光的物体，是因为光照到它上面，它反射的光有一部分进入了我们的眼睛。大多数物体表面发生漫反射，所以从各个方向都能看到。水面等光滑的表面发生镜面反射：从某一方向看很亮，从其他方向看很暗。在反射现象中，光路是**可逆**的。

> **注意。** 眼睛不发出光，而是接收光。没有光照到物体上，我们就看不见它。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      reflectionFacts,
      t("Follow the light from its source to the surface and then to the eye.", "沿着光从光源到物体表面、再到眼睛的路径想一想。"),
    ),
};

/** specularAndDiffuse teaches specular and diffuse reflection. */
export const specularAndDiffuse: TopicDef = {
  id: "specular-and-diffuse-reflection",
  title: t("Specular and Diffuse Reflection", "镜面反射和漫反射"),
  summary: t(
    "Tell specular from diffuse reflection, and explain how we see bodies by reflected light.",
    "区分镜面反射和漫反射，并解释我们怎样靠反射光看见物体。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["law-of-reflection"],
  encompasses: [{ topic: "law-of-reflection", weight: 0.2 }],
  intro: t(
    `A mirror shows your face, but a sheet of white paper does not, though it reflects just as much light. The difference is the surface: a smooth one gives **specular reflection**, sending light off in one direction, and a rough one gives **diffuse reflection**, sending it every way.

Diffuse reflection is what lets us see the world: the book, the tree and the wall all send some of the light that falls on them into our eyes, wherever we stand.

In this lesson we tell the two kinds apart and explain everyday sights by them.`,
    `镜子能映出你的脸，白纸却不能，尽管它反射的光一样多。区别在于表面：光滑的表面发生**镜面反射**，把光反射到一个方向；粗糙的表面发生**漫反射**，把光反射向各个方向。

正是漫反射使我们看到了世界：书、树和墙，都把照到它们上面的光反射一部分到我们眼中，不论我们站在哪里。

这节课区分两种反射，并用它们解释日常现象。`,
  ),
  knowledgePoints: [whichKind, seeingObjects],
};

// Plane mirror images

const mirrorDistance: KnowledgePointDef = {
  id: "image-distance-in-a-plane-mirror",
  title: t("Where the image is", "像的位置"),
  explanation: t(
    `A plane mirror forms an image of an object with these properties:

- the image is **as far behind** the mirror as the object is in front of it;
- the image is the **same size** as the object;
- the line joining the object and its image is at right angles to the mirror: object and image are **symmetric** about the mirror;
- the image is **virtual**: no light actually comes from behind the mirror, and it cannot be caught on a screen.

So a person $d$ in front of a mirror sees their image $2d$ away from themselves.

> **Watch out.** Read the question: the distance of the image *from the mirror* is $d$, its distance *from the person* is $2d$.`,
    `平面镜所成像的特点：

- 像到平面镜的距离与物体到平面镜的距离**相等**；
- 像与物体的**大小相等**；
- 像和物体的连线与镜面垂直：像与物体关于镜面**对称**；
- 像是**虚像**：镜子后面并没有光射出，光屏接收不到它。

所以站在镜前 $d$ 处的人，看到自己的像离自己 $2d$。

> **注意。** 看清题目问的是什么：像到*镜面*的距离是 $d$，像到*人*的距离是 $2d$。`,
  ),
  generate(rng) {
    const d = Q.parse(rng.cycle(["1.5", "2", "0.5", "3", "1.2", "0.8", "2.5", "1", "0.6", "4"]));
    const toPerson = rng.cycle([false, true, true, false, true]);
    const answer = toPerson ? d.mul(two) : d;
    return {
      ...quantityProblem({
        prompt: toPerson
          ? t(
              `A student stands $${qty(d, "m")}$ in front of a plane mirror. How far is the student from their image?`,
              `某同学站在平面镜前 $${qty(d, "m")}$ 处。他与自己的像相距多远？`,
            )
          : t(
              `A student stands $${qty(d, "m")}$ in front of a plane mirror. How far behind the mirror is the image?`,
              `某同学站在平面镜前 $${qty(d, "m")}$ 处。他的像在镜后多远处？`,
            ),
        answer,
        unit: "m",
        mistakes: toPerson
          ? [
              {
                value: d,
                why: t(
                  "That is the image's distance from the mirror; the student is as far again on the other side.",
                  "这是像到镜面的距离，人在镜面另一侧还有同样远。",
                ),
              },
            ]
          : [
              {
                value: d.mul(two),
                why: t(
                  "That is the distance between the student and the image; the image is only as far behind the mirror as the student is in front.",
                  "这是人与像之间的距离；像到镜面的距离只等于人到镜面的距离。",
                ),
              },
            ],
        solution: withCheck(
          toPerson
            ? t(
                `The image is as far behind the mirror as the student is in front: $${qty(d, "m")}$. So the student and the image are $${show(d)} + ${show(d)} = ${qty(answer, "m")}$ apart.`,
                `像到镜面的距离等于人到镜面的距离：$${qty(d, "m")}$。所以人与像相距 $${show(d)} + ${show(d)} = ${qty(answer, "m")}$。`,
              )
            : t(
                `The image is as far behind the mirror as the object is in front: $${qty(d, "m")}$.`,
                `像到镜面的距离等于物体到镜面的距离：$${qty(d, "m")}$。`,
              ),
          t("Object and image are symmetric about the mirror. ✓", "物与像关于镜面对称。✓"),
        ),
      }),
      figure: {
        svg: planeMirror({ object: `${show(d)} m`, image: "?" }),
        alt: t(
          `An object ${show(d)} m in front of a plane mirror, and its dashed image behind the mirror at an unknown distance.`,
          `物体在平面镜前 ${show(d)} m 处，镜后的虚线像距离未知。`,
        ),
      },
    };
  },
};

const walking: KnowledgePointDef = {
  id: "walking-towards-a-mirror",
  title: t("Walking towards a mirror", "走向平面镜"),
  explanation: t(
    `As a person walks towards a mirror, the image comes towards the mirror from behind at the same speed, so the person and the image approach each other at **twice** the walking speed. The image does **not** grow: it stays the same size as the person, though it looks bigger because it is nearer.

> **Watch out.** Find the new distance to the mirror first, then double it for the distance to the image.`,
    `人走向平面镜时，像也以同样的速度从镜后走向镜面，所以人与像以**两倍**于步行的速度互相靠近。像的大小**不变**，始终与人一样大；看起来变大，只是因为离得近了。

> **注意。** 先求出人到镜面的新距离，再乘以 2 得到人与像的距离。`,
  ),
  generate(rng) {
    const [d, v, tt] = rng.cycle([
      [Q.of(5), Q.parse("0.5"), Q.of(4)],
      [Q.of(3), Q.parse("0.5"), Q.of(2)],
      [Q.of(6), Q.of(1), Q.of(3)],
      [Q.of(4), Q.parse("0.4"), Q.of(5)],
      [Q.of(10), Q.of(2), Q.of(3)],
      [Q.of(8), Q.parse("1.5"), Q.of(4)],
      [Q.parse("2.5"), Q.parse("0.5"), Q.of(3)],
      [Q.of(7), Q.of(1), Q.of(5)],
      [Q.of(5), Q.parse("0.8"), Q.of(5)],
      [Q.of(9), Q.parse("1.2"), Q.of(5)],
    ] as const);
    const now = d.sub(v.mul(tt));
    const apart = now.mul(two);
    return quantityProblem({
      prompt: t(
        `A child stands $${qty(d, "m")}$ in front of a plane mirror and walks straight towards it at $${qty(v, "m/s")}$. How far apart are the child and the image after $${qty(tt, "s")}$?`,
        `小孩站在平面镜前 $${qty(d, "m")}$ 处，以 $${qty(v, "m/s")}$ 的速度正对镜面走去。$${qty(tt, "s")}$ 后，小孩与像相距多远？`,
      ),
      answer: apart,
      unit: "m",
      mistakes: [
        {
          value: now,
          why: t(
            "That is the child's distance from the mirror; the image is as far again behind it.",
            "这是小孩到镜面的距离，像在镜后还有同样远。",
          ),
        },
        {
          value: d.mul(two).sub(v.mul(tt)),
          why: t("The image moves too: the gap closes at twice the walking speed.", "像也在移动：两者的距离以两倍步行速度减小。"),
        },
      ],
      solution: withCheck(
        t(
          `In $${qty(tt, "s")}$ the child walks $${show(v)} \\times ${show(tt)} = ${show(v.mul(tt))}\\ \\mathrm{m}$, so is now $${show(d)} - ${show(v.mul(tt))} = ${qty(now, "m")}$ from the mirror. The image is as far behind it, so they are

$$2 \\times ${show(now)} = ${qty(apart, "m")}$$

apart.`,
          `$${qty(tt, "s")}$ 内小孩走了 $${show(v)} \\times ${show(tt)} = ${show(v.mul(tt))}\\ \\mathrm{m}$，此时离镜面 $${show(d)} - ${show(v.mul(tt))} = ${qty(now, "m")}$。像在镜后同样远，所以两者相距

$$2 \\times ${show(now)} = ${qty(apart, "m")}.$$`,
        ),
        t(
          `At first they were $${show(d.mul(two))}\\ \\mathrm{m}$ apart; closing at $2 \\times ${show(v)} = ${show(v.mul(two))}\\ \\mathrm{m/s}$ for $${show(tt)}\\ \\mathrm{s}$ leaves $${show(apart)}\\ \\mathrm{m}$. ✓`,
          `开始时相距 $${show(d.mul(two))}\\ \\mathrm{m}$，以 $2 \\times ${show(v)} = ${show(v.mul(two))}\\ \\mathrm{m/s}$ 靠近 $${show(tt)}\\ \\mathrm{s}$，剩下 $${show(apart)}\\ \\mathrm{m}$。✓`,
        ),
      ),
    });
  },
};

const mirrorFacts: readonly Situation[] = [
  {
    q: t("A girl walks towards a full-length mirror. What happens to the size of her image?", "女孩走向穿衣镜，她的像的大小如何变化？"),
    a: t("It stays the same", "不变"),
    wrong: [
      {
        text: t("It grows", "变大"),
        why: t("It only looks bigger because it is nearer; its size equals hers.", "只是离得近看起来大，像的大小始终与人相等。"),
      },
      {
        text: t("It shrinks", "变小"),
        why: t("The image of a plane mirror is always the same size as the object.", "平面镜所成的像总与物体大小相等。"),
      },
    ],
    reason: t(
      "A plane mirror's image is always the same size as the object, so it **stays the same**.",
      "平面镜所成的像始终与物体大小相等，所以**不变**。",
    ),
  },
  {
    q: t("Can the image in a plane mirror be caught on a screen placed behind the mirror?", "平面镜所成的像能用放在镜后的光屏接收到吗？"),
    a: t("No, it is a virtual image", "不能，它是虚像"),
    wrong: [
      {
        text: t("Yes, it is a real image", "能，它是实像"),
        why: t(
          "No light passes behind the mirror; the rays only seem to come from there.",
          "并没有光射到镜子后面，只是反射光的延长线交于那里。",
        ),
      },
      {
        text: t("Only in a dark room", "只有在暗室中才能"),
        why: t("No light reaches the screen in any light.", "无论明暗，都没有光射到光屏上。"),
      },
    ],
    reason: t(
      "The reflected rays only seem to come from behind the mirror; their extensions meet there. **No, it is a virtual image.**",
      "反射光线的反向延长线在镜后相交，并没有光真正到达那里。**不能，它是虚像。**",
    ),
  },
  {
    q: t("You raise your right hand in front of a mirror. Which hand does your image raise?", "你在镜子前举起右手，像举起的是哪只手？"),
    a: t("Its left hand", "左手"),
    wrong: [
      {
        text: t("Its right hand", "右手"),
        why: t("Object and image are symmetric about the mirror, so left and right swap.", "物与像关于镜面对称，左右互换。"),
      },
      {
        text: t("Both hands", "双手"),
        why: t("Only one hand is raised; the mirror just swaps sides.", "只举起一只手，镜子只是左右颠倒。"),
      },
    ],
    reason: t(
      "Object and image are symmetric about the mirror, so the image raises **its left hand**.",
      "物与像关于镜面对称，所以像举起的是**左手**。",
    ),
  },
  {
    q: t(
      "In an experiment on plane mirror images, why is a sheet of glass used instead of a mirror?",
      "探究平面镜成像特点时，为什么用玻璃板代替平面镜？",
    ),
    a: t(
      "So that the image and the candle behind can both be seen, to mark where the image is",
      "既能看到像，又能看到后面的蜡烛，便于确定像的位置",
    ),
    wrong: [
      {
        text: t("Because glass makes a brighter image", "因为玻璃板成的像更亮"),
        why: t("A glass sheet gives a fainter image than a mirror.", "玻璃板成的像比平面镜成的像暗。"),
      },
      {
        text: t("Because glass makes a real image", "因为玻璃板成实像"),
        why: t("The image in glass is virtual too.", "玻璃板成的也是虚像。"),
      },
    ],
    reason: t(
      "Glass both reflects and lets light through, **so the image and the candle behind can both be seen**, and the candle can be moved to where the image is.",
      "玻璃板既能反射光，又能透光，**既能看到像，又能看到后面的蜡烛**，便于移动蜡烛找到像的位置。",
    ),
  },
  {
    q: t(
      "In the experiment, a second, unlit candle exactly matches the image of the lit one. What does this show?",
      "实验中，另一支未点燃的蜡烛与点燃蜡烛的像完全重合。这说明了什么？",
    ),
    a: t("The image is the same size as the object", "像与物体大小相等"),
    wrong: [
      {
        text: t("The image is real", "像是实像"),
        why: t("Matching sizes says nothing about whether the image is real.", "大小重合不能说明像的虚实。"),
      },
      { text: t("The image is upside down", "像是倒立的"), why: t("A plane mirror's image is upright.", "平面镜所成的像是正立的。") },
    ],
    reason: t(
      "The identical candle fits the image exactly, so **the image is the same size as the object**.",
      "完全相同的蜡烛与像重合，说明**像与物体大小相等**。",
    ),
  },
  {
    q: t(
      "A lamp on the far bank of a still river is 3 m above the water. Where is its image?",
      "平静的河对岸有一盏灯，离水面 3 m。它的像在哪里？",
    ),
    a: t("3 m below the water surface", "在水面下 3 m 处"),
    wrong: [
      {
        text: t("At the bottom of the river", "在河底"),
        why: t("The depth of the water does not matter; the surface is the mirror.", "像的位置与水深无关，水面是镜面。"),
      },
      {
        text: t("6 m below the water surface", "在水面下 6 m 处"),
        why: t("The image is as far below the surface as the lamp is above it.", "像到水面的距离等于灯到水面的距离。"),
      },
    ],
    reason: t(
      "The water surface acts as a plane mirror, so the image is as far below it as the lamp is above: **3 m below the water surface**.",
      "水面相当于平面镜，像到水面的距离等于灯到水面的距离：**在水面下 3 m 处**。",
    ),
  },
  {
    q: t("A swallow flies down towards a still lake. What happens to its image?", "一只燕子向平静的湖面俯冲，它的像怎样变化？"),
    a: t("It comes nearer the surface and stays the same size", "离水面越来越近，大小不变"),
    wrong: [
      {
        text: t("It comes nearer the surface and grows", "离水面越来越近，越来越大"),
        why: t("The image is always the same size as the swallow.", "像始终与燕子一样大。"),
      },
      {
        text: t("It moves away from the surface", "离水面越来越远"),
        why: t(
          "The image is as far below as the bird is above, so it comes nearer too.",
          "像到水面的距离等于燕子到水面的距离，也越来越近。",
        ),
      },
    ],
    reason: t(
      "Image and bird are symmetric about the surface: **it comes nearer the surface and stays the same size**.",
      "像与燕子关于水面对称：**离水面越来越近，大小不变**。",
    ),
  },
  {
    q: t("Why does an ambulance have the word AMBULANCE written backwards on its front?", '为什么救护车车头上的"AMBULANCE"字样是反写的？'),
    a: t("So that drivers ahead read it the right way in their mirrors", "使前面的司机在后视镜中看到正的字"),
    wrong: [
      {
        text: t("To make it look bigger in mirrors", "使它在镜中看起来更大"),
        why: t("A plane mirror does not change size.", "平面镜不改变大小。"),
      },
      {
        text: t("Because mirrors turn writing upside down", "因为镜子会把字上下颠倒"),
        why: t("A plane mirror swaps left and right, not top and bottom.", "平面镜使左右颠倒，而不是上下颠倒。"),
      },
    ],
    reason: t(
      "A plane mirror swaps left and right, so reversed letters look correct in a mirror: **drivers ahead read it the right way**.",
      "平面镜使左右颠倒，反写的字在镜中就变正了：**前面的司机在后视镜中看到正的字**。",
    ),
  },
  {
    q: t(
      "A mirror is moved 1 m farther away from a vase standing still. How far does the image move?",
      "花瓶不动，把平面镜向远离花瓶的方向移动 1 m，像移动多远？",
    ),
    a: t("2 m", "2 m"),
    wrong: [
      {
        text: t("1 m", "1 m"),
        why: t(
          "The vase is now 1 m farther from the mirror, and the image another 1 m beyond the mirror's move.",
          "花瓶到镜面远了 1 m，像到镜面也远了 1 m，加上镜子移动的 1 m。",
        ),
      },
      {
        text: t("0 m", "0 m"),
        why: t(
          "The image stays symmetric about the mirror, so it moves when the mirror does.",
          "像始终与物体关于镜面对称，镜子移动，像也移动。",
        ),
      },
    ],
    reason: t(
      "If the vase was $d$ from the mirror, the image was $2d$ from the vase. Now the vase is $d + 1$ away and the image $2d + 2$: it has moved **2 m**.",
      "设花瓶原来离镜面 $d$，像离花瓶 $2d$。现在花瓶离镜面 $d + 1$，像离花瓶 $2d + 2$：像移动了 **2 m**。",
    ),
  },
  {
    q: t("Is the image in a plane mirror upright or inverted?", "平面镜所成的像是正立的还是倒立的？"),
    a: t("Upright", "正立的"),
    wrong: [
      {
        text: t("Inverted", "倒立的"),
        why: t("A plane mirror swaps left and right only; top stays top.", "平面镜只是左右颠倒，上面仍在上面。"),
      },
      {
        text: t("It depends on the distance", "取决于距离"),
        why: t("At every distance the image of a plane mirror is upright.", "无论距离多远，平面镜所成的像都是正立的。"),
      },
    ],
    reason: t("A plane mirror gives an **upright** virtual image of the same size.", "平面镜成**正立**、等大的虚像。"),
  },
];

const mirrorImageFacts: KnowledgePointDef = {
  id: "properties-of-a-plane-mirror-image",
  title: t("Properties of the image", "平面镜成像的特点"),
  explanation: t(
    `The image in a plane mirror is **upright**, **virtual** and the **same size** as the object, and object and image are **symmetric** about the mirror: left and right are swapped, top and bottom are not. A still water surface is a plane mirror too, which is how reflections in a lake form.

In the classroom experiment a sheet of glass stands in for the mirror, so that a second, identical candle behind it can be moved until it matches the image.

> **Watch out.** "Looks smaller when farther away" is a trick of the eye: the image itself stays the same size.`,
    `平面镜所成的像是**正立**、**等大**的**虚像**，物与像关于镜面**对称**：左右颠倒，上下不颠倒。平静的水面也是平面镜，湖中的倒影就是这样形成的。

课堂实验中用玻璃板代替平面镜，这样能移动后面一支完全相同的蜡烛，使它与像重合。

> **注意。** "离得远看起来小"是眼睛的错觉，像本身的大小不变。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      mirrorFacts,
      t(
        "Object and image are symmetric about the mirror: same size, same distance, upright, virtual.",
        "物与像关于镜面对称：等大、等距、正立、虚像。",
      ),
    ),
};

/** planeMirrorImages teaches the image in a plane mirror. */
export const planeMirrorImages: TopicDef = {
  id: "plane-mirror-images",
  title: t("Images in a Plane Mirror", "平面镜成像"),
  summary: t(
    "Locate the image in a plane mirror, follow it as the object moves, and use its properties: upright, virtual, the same size and symmetric.",
    "确定平面镜所成像的位置，跟踪物体移动时像的变化，并运用像的特点：正立、虚像、等大、对称。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["law-of-reflection"],
  encompasses: [],
  intro: t(
    `Look into a mirror and there you are, as far behind the glass as you stand in front of it, the same size, but with left and right swapped. The light does not really come from behind the mirror: the reflected rays only seem to, so the image is **virtual**.

These properties follow from the law of reflection and explain reflections in lakes, the mirrors in cars and the reversed lettering on an ambulance.

In this lesson we find where the image is and how it moves, and use its properties.`,
    `照镜子时，你看到镜子后面有一个自己，离镜面和你一样远，和你一样大，只是左右颠倒了。光并不是真正从镜子后面射来的，只是反射光看起来像从那里射来，所以这个像是**虚像**。

这些特点由光的反射定律得出，可以解释湖中的倒影、汽车的后视镜以及救护车上反写的字。

这节课确定像的位置和运动，并运用平面镜成像的特点。`,
  ),
  knowledgePoints: [mirrorDistance, walking, mirrorImageFacts],
};

// Refraction

const bendCats = {
  smaller: {
    name: t("smaller than the angle of incidence", "小于入射角"),
    not: t(
      "Light going into water or glass from air bends towards the normal; leaving them, it bends away.",
      "光从空气斜射入水或玻璃时偏向法线；从水或玻璃斜射入空气时偏离法线。",
    ),
  },
  equal: {
    name: t("equal to it: the ray goes straight on", "等于入射角：光线方向不变"),
    not: t("Only light meeting the surface along the normal goes straight on.", "只有垂直射到界面上的光，传播方向才不变。"),
  },
  greater: {
    name: t("greater than the angle of incidence", "大于入射角"),
    not: t(
      "Light going into water or glass from air bends towards the normal; leaving them, it bends away.",
      "光从空气斜射入水或玻璃时偏向法线；从水或玻璃斜射入空气时偏离法线。",
    ),
  },
} as const;

const media = [
  { from: t("air", "空气"), to: t("water", "水"), k: "smaller", angles: [30, 40, 45, 50, 60] },
  { from: t("water", "水"), to: t("air", "空气"), k: "greater", angles: [20, 25, 30, 35] },
  { from: t("air", "空气"), to: t("glass", "玻璃"), k: "smaller", angles: [30, 45, 55, 60] },
  { from: t("glass", "玻璃"), to: t("air", "空气"), k: "greater", angles: [15, 20, 25, 30] },
] as const;

const bendCases: readonly Case<keyof typeof bendCats>[] = [
  ...media.flatMap((m) =>
    m.angles.map((a) => ({
      q: t(
        `A ray passes from ${m.from.en} into ${m.to.en} with an angle of incidence of $${a}^{\\circ}$. How does the angle of refraction compare?`,
        `一束光从${m.from["zh-CN"]}斜射入${m.to["zh-CN"]}，入射角为 $${a}^{\\circ}$。折射角与入射角相比如何？`,
      ),
      k: m.k,
      reason:
        m.k === "smaller"
          ? t(
              `Going from air into ${m.to.en} the ray bends towards the normal: the angle of refraction is **smaller than the angle of incidence**.`,
              `光从空气斜射入${m.to["zh-CN"]}时偏向法线：折射角**小于入射角**。`,
            )
          : t(
              `Going from ${m.from.en} into air the ray bends away from the normal: the angle of refraction is **greater than the angle of incidence**.`,
              `光从${m.from["zh-CN"]}斜射入空气时偏离法线：折射角**大于入射角**。`,
            ),
    })),
  ),
  {
    q: t(
      "A ray passes from air into water along the normal, at right angles to the surface. How does the angle of refraction compare?",
      "一束光从空气垂直射入水中。折射角与入射角相比如何？",
    ),
    k: "equal",
    reason: t(
      "Light meeting the surface along the normal goes straight on: both angles are $0^{\\circ}$, **equal**.",
      "光垂直射到界面上时传播方向不变：两个角都是 $0^{\\circ}$，**相等**。",
    ),
  },
  {
    q: t(
      "A ray passes out of a glass block into air at right angles to its face. How does the angle of refraction compare?",
      "一束光从玻璃砖垂直射入空气。折射角与入射角相比如何？",
    ),
    k: "equal",
    reason: t(
      "Along the normal the ray goes straight on: **equal**, both $0^{\\circ}$.",
      "沿法线入射，光线方向不变：**相等**，都是 $0^{\\circ}$。",
    ),
  },
];

const bending: KnowledgePointDef = {
  id: "which-way-light-bends",
  title: t("Which way light bends", "光偏折的方向"),
  explanation: t(
    `When light passes at a slant from one material into another, its direction changes at the boundary: **refraction**. Angles are again measured from the normal.

- From air into water or glass, the ray bends **towards** the normal: the angle of refraction is smaller than the angle of incidence.
- From water or glass into air, it bends **away** from the normal: the angle of refraction is larger.
- Along the normal, it goes straight on.

The angle of refraction grows as the angle of incidence grows, and the path of light is reversible.

> **Watch out.** In air the angle with the normal is always the larger one, whichever way the light is going.`,
    `光从一种物质斜射入另一种物质时，传播方向在界面处发生偏折，这就是**光的折射**。角仍然从法线量起。

- 光从空气斜射入水或玻璃中，折射光线**偏向**法线，折射角小于入射角。
- 光从水或玻璃斜射入空气中，折射光线**偏离**法线，折射角大于入射角。
- 光垂直射到界面上时，传播方向不变。

入射角增大时折射角也增大；在折射中光路也是可逆的。

> **注意。** 不论光朝哪个方向传播，空气中的那个角总是较大的。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      bendCats,
      bendCases,
      t("The angle in air is the larger one; only along the normal are they equal.", "空气中的角总是较大的；只有沿法线入射时两角才相等。"),
    ),
};

const refractionSights: readonly Situation[] = [
  {
    q: t("A fish is seen in a clear pond. Where is the fish really?", "在清澈的池塘里看到一条鱼。鱼的实际位置在哪里？"),
    a: t("Deeper than it appears", "比看到的位置深"),
    wrong: [
      {
        text: t("Higher than it appears", "比看到的位置浅"),
        why: t(
          "Light from the fish bends away from the normal as it leaves the water, so we see it higher than it is.",
          "鱼的光离开水面时偏离法线，所以看到的像比实际位置高。",
        ),
      },
      {
        text: t("Exactly where it appears", "就在看到的位置"),
        why: t("Light bends at the surface, so the image is moved.", "光在水面发生了偏折，像的位置变了。"),
      },
    ],
    reason: t(
      "Light from the fish bends away from the normal as it enters the air; our eyes trace it back in a straight line to a point above the fish. The fish is really **deeper than it appears**.",
      "鱼反射的光射入空气时偏离法线，眼睛沿直线逆着光看去，看到的是鱼上方的虚像。鱼实际**比看到的位置深**。",
    ),
  },
  {
    q: t("To spear a fish he sees in the water, where should a fisherman aim?", "渔民要叉到看见的鱼，应该对准哪里？"),
    a: t("Below the fish he sees", "看到的鱼的下方"),
    wrong: [
      {
        text: t("Above the fish he sees", "看到的鱼的上方"),
        why: t("The image is higher than the fish, so the fish is below it.", "像比鱼的实际位置高，鱼在像的下方。"),
      },
      {
        text: t("Straight at the fish he sees", "正对看到的鱼"),
        why: t("He sees a raised image; the fish is lower.", "他看到的是升高了的虚像，鱼在更低处。"),
      },
    ],
    reason: t(
      "By refraction he sees a virtual image above the real fish, so he must aim **below the fish he sees**.",
      "由于折射，他看到的是鱼上方的虚像，所以要对准**看到的鱼的下方**。",
    ),
  },
  {
    q: t("A swimming pool looks shallower than it is. Why is this dangerous?", "游泳池看起来比实际浅。这为什么危险？"),
    a: t("People may jump into water deeper than they think", "人可能跳入比想象中深的水里"),
    wrong: [
      {
        text: t("People may hit the bottom, which is nearer than it looks", "人可能撞到池底，池底比看起来近"),
        why: t("The bottom is farther than it looks, not nearer.", "池底比看起来远，而不是近。"),
      },
      {
        text: t("It is not dangerous: the depth is as it looks", "不危险，深度就是看起来的那样"),
        why: t("Refraction makes the bottom look raised.", "折射使池底看起来升高了。"),
      },
    ],
    reason: t(
      "Refraction raises the image of the bottom, so the pool is deeper than it looks and **people may jump into water deeper than they think**.",
      "折射使池底的像升高，池水比看起来深，所以**人可能跳入比想象中深的水里**。",
    ),
  },
  {
    q: t(
      "A coin at the bottom of an empty cup is just hidden by the rim. Water is poured in, and the coin comes into view. Why?",
      "空杯底的硬币刚好被杯沿挡住，往杯中倒水后又看到了硬币。这是为什么？",
    ),
    a: t("Light from the coin bends at the water surface towards the eye", "硬币的光在水面发生折射，偏折后射入眼睛"),
    wrong: [
      {
        text: t("The water lifts the coin up", "水把硬币浮了起来"),
        why: t("A coin sinks; it is its image that is raised.", "硬币会沉底，升高的是它的像。"),
      },
      {
        text: t("The water reflects the coin into the eye", "水面把硬币的光反射到眼中"),
        why: t("The light passes out through the surface: that is refraction.", "光是穿过水面射出的，这是折射。"),
      },
    ],
    reason: t(
      "Light from the coin bends away from the normal leaving the water, over the rim and into the eye: **refraction** raises its image into view.",
      "硬币的光从水中射入空气时偏离法线，越过杯沿射入眼睛：**折射**使它的像升高而被看到。",
    ),
  },
  {
    q: t(
      "A straight chopstick in a bowl of water looks bent at the surface. Which way does the part under water seem bent?",
      "筷子斜插入水中，在水面处看起来弯折了。水下部分看起来向哪个方向弯折？",
    ),
    a: t("Upwards, towards the surface", "向上弯折，靠近水面"),
    wrong: [
      {
        text: t("Downwards, away from the surface", "向下弯折，远离水面"),
        why: t("Each point under water looks higher than it is, so the part bends up.", "水下每一点看起来都比实际高，所以向上弯折。"),
      },
      {
        text: t("It does not seem bent", "看起来没有弯折"),
        why: t("Refraction at the surface makes it look bent.", "水面处的折射使它看起来弯折。"),
      },
    ],
    reason: t(
      "Every point under water appears raised by refraction, so the hidden part seems bent **upwards, towards the surface**.",
      "由于折射，水下每一点都看起来升高了，所以水下部分**向上弯折**。",
    ),
  },
  {
    q: t("At sunset, is the Sun we see above or below where it really is?", "日落时，我们看到的太阳比它的实际位置高还是低？"),
    a: t("Above: the real Sun is a little lower", "高：太阳实际位置略低一些"),
    wrong: [
      {
        text: t("Below: the real Sun is a little higher", "低：太阳实际位置略高一些"),
        why: t("Air bends the light down towards us, so the Sun looks raised.", "大气使光向下偏折射向我们，太阳看起来升高了。"),
      },
      { text: t("Exactly where it is", "就在实际位置"), why: t("Light bends passing through the atmosphere.", "光穿过大气层时会偏折。") },
    ],
    reason: t(
      "Sunlight bends as it passes into the denser air near the ground, so we see the Sun **above** where it really is; we can still see it after it has set.",
      "阳光进入下层较密的空气时发生偏折，所以看到的太阳比实际位置**高**；太阳落到地平线以下后我们还能看到它。",
    ),
  },
  {
    q: t(
      "Looking down at a word through a thick glass block lying on it, does the word look nearer or farther than without the block?",
      "透过压在字上的厚玻璃砖向下看，字看起来比不放玻璃砖时近还是远？",
    ),
    a: t("Nearer: it looks raised", "近：字看起来升高了"),
    wrong: [
      {
        text: t("Farther: it looks lower", "远：字看起来降低了"),
        why: t("Light leaving glass bends away from the normal, raising the image.", "光从玻璃射入空气时偏离法线，像升高了。"),
      },
      {
        text: t("Exactly the same", "完全一样"),
        why: t("Refraction at the top face moves the image.", "玻璃上表面的折射使像的位置改变。"),
      },
    ],
    reason: t(
      "As with a pool, light leaving the glass bends away from the normal, so the word looks **nearer: it looks raised**.",
      "与池水一样，光从玻璃射入空气时偏离法线，所以字看起来**升高了**。",
    ),
  },
  {
    q: t(
      "When a ray passes from air into water, what happens to the angle of refraction if the angle of incidence increases?",
      "光从空气斜射入水中时，如果入射角增大，折射角会怎样？",
    ),
    a: t("It increases too, staying smaller than the angle of incidence", "也增大，但仍小于入射角"),
    wrong: [
      {
        text: t("It decreases", "减小"),
        why: t("The angle of refraction rises with the angle of incidence.", "折射角随入射角增大而增大。"),
      },
      {
        text: t("It stays the same", "不变"),
        why: t("Changing the angle of incidence changes the angle of refraction.", "入射角改变，折射角也改变。"),
      },
    ],
    reason: t(
      "The angle of refraction grows with the angle of incidence, so **it increases too, staying smaller than the angle of incidence** for light going into water.",
      "折射角随入射角增大而增大，光从空气射入水中时折射角仍**小于入射角**。",
    ),
  },
  {
    q: t(
      "A ray goes from air into water. If a ray is sent back along the refracted ray from the water, where does it go in the air?",
      "光从空气射入水中。如果让光逆着折射光线从水中射向空气，它在空气中沿什么方向传播？",
    ),
    a: t("Back along the original incident ray", "逆着原来的入射光线射出"),
    wrong: [
      { text: t("Along the normal", "沿法线"), why: t("Only a ray along the normal comes out along it.", "只有沿法线的光才沿法线射出。") },
      {
        text: t("Back down into the water", "重新射回水中"),
        why: t("The light passes out into the air, along the old path.", "光会射出到空气中，沿原来的路径。"),
      },
    ],
    reason: t(
      "In refraction too the path of light is reversible: it comes out **back along the original incident ray**.",
      "在折射中光路也是可逆的：光**逆着原来的入射光线射出**。",
    ),
  },
  {
    q: t(
      "A distant road on a hot day seems to have water on it, which vanishes as you come closer. Which effect causes it?",
      "炎热的夏天，远处的路面好像有水，走近了又消失了。这是什么原因？",
    ),
    a: t("Refraction of light through air of uneven temperature", "光在温度不均匀的空气中发生折射"),
    wrong: [
      {
        text: t("Reflection from real water on the road", "路面上真的有水，发生了反射"),
        why: t("The water vanishes as you approach: there is none.", '走近时"水"消失了，说明根本没有水。'),
      },
      {
        text: t("Light travelling in straight lines", "光沿直线传播"),
        why: t("The light bends through hot air; it does not travel straight.", "光在热空气中发生了偏折，并没有沿直线传播。"),
      },
    ],
    reason: t(
      "Air near the hot road is less dense, so skylight bends up towards the eye and seems to come from the road: **refraction of light through air of uneven temperature**.",
      "路面附近的空气受热变稀，天空的光在其中偏折后射入眼睛，好像来自路面：**光在温度不均匀的空气中发生折射**。",
    ),
  },
];

const refractionSightsKp: KnowledgePointDef = {
  id: "things-raised-by-refraction",
  title: t("Things raised by refraction", "折射使物体看起来升高"),
  explanation: t(
    `Light from a body under water bends away from the normal as it passes into the air. Our eyes trace the light back in straight lines, so we see a **virtual image** above where the body really is. That is why a pool looks shallower, a fish higher and a chopstick bent at the surface. The same bending in the atmosphere lifts the setting Sun and makes mirages.

> **Watch out.** The body is really **lower** than it looks; to hit a fish, aim below it.`,
    `水中物体反射的光射入空气时偏离法线。眼睛逆着光沿直线看去，看到的是物体实际位置上方的**虚像**。所以池水看起来变浅，鱼看起来变高，水中的筷子在水面处看起来弯折。大气中同样的偏折使落日看起来升高，也形成海市蜃楼。

> **注意。** 物体的实际位置比看到的**低**：要叉到鱼，应该对准它的下方。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      refractionSights,
      t(
        "Light leaving water or glass bends away from the normal, so what is under it looks raised.",
        "光从水或玻璃射入空气时偏离法线，所以下面的物体看起来升高了。",
      ),
    ),
};

/** refraction teaches the refraction of light. */
export const refractionOfLight: TopicDef = {
  id: "refraction",
  title: t("Refraction of Light", "光的折射"),
  summary: t(
    "Say which way light bends between air, water and glass, and explain the raised images and bent sticks it causes.",
    "说出光在空气、水和玻璃之间偏折的方向，并解释折射造成的物体升高、筷子弯折等现象。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["law-of-reflection"],
  encompasses: [],
  intro: t(
    `Put a straw in a glass of water and it seems to break at the surface. Look into a clear pool and the bottom seems close enough to touch. In both, light changes direction as it passes from water into air: it is **refracted**.

From air into water or glass, light bends towards the normal; out of them, away from it. Our eyes assume light travels straight, so we see objects under water raised up.

In this lesson we find which way light bends, and explain what refraction does to what we see.`,
    `把吸管插进一杯水里，它好像在水面处折断了。看清澈的池底，好像伸手就能碰到。在这两种情况中，光从水中射入空气时改变了传播方向：发生了**折射**。

光从空气斜射入水或玻璃时偏向法线，从水或玻璃斜射入空气时偏离法线。眼睛总以为光沿直线传播，所以水下的物体看起来升高了。

这节课判断光偏折的方向，并解释折射如何影响我们看到的景象。`,
  ),
  knowledgePoints: [bending, refractionSightsKp],
};

// Convex and concave lenses

const lensCats = {
  convex: {
    name: t("a convex lens, which converges light", "凸透镜，对光有会聚作用"),
    not: t("A convex lens is thicker in the middle and converges light.", "凸透镜中间厚、边缘薄，对光有会聚作用。"),
  },
  concave: {
    name: t("a concave lens, which diverges light", "凹透镜，对光有发散作用"),
    not: t("A concave lens is thinner in the middle and diverges light.", "凹透镜中间薄、边缘厚，对光有发散作用。"),
  },
} as const;

const lensCases: readonly Case<keyof typeof lensCats>[] = [
  {
    q: t("A lens is thicker in the middle than at its edges. Which kind is it?", "一个透镜中间厚、边缘薄。它是哪种透镜？"),
    k: "convex",
    reason: t("Thicker in the middle: **a convex lens, which converges light**.", "中间厚、边缘薄：**凸透镜，对光有会聚作用**。"),
  },
  {
    q: t("A lens is thinner in the middle than at its edges. Which kind is it?", "一个透镜中间薄、边缘厚。它是哪种透镜？"),
    k: "concave",
    reason: t("Thinner in the middle: **a concave lens, which diverges light**.", "中间薄、边缘厚：**凹透镜，对光有发散作用**。"),
  },
  {
    q: t(
      "A lens held in sunlight makes a small bright spot on paper. Which kind is it?",
      "把透镜正对着太阳光，在纸上得到一个很小很亮的光斑。它是哪种透镜？",
    ),
    k: "convex",
    reason: t(
      "It brings the parallel sunlight together: **a convex lens, which converges light**.",
      "它把平行的太阳光会聚起来：**凸透镜，对光有会聚作用**。",
    ),
  },
  {
    q: t(
      "A lens held in sunlight leaves a shadowy patch, darker than its surroundings, on the paper below. Which kind is it?",
      "把透镜正对着太阳光，纸上出现比周围暗的区域。它是哪种透镜？",
    ),
    k: "concave",
    reason: t("It spreads the light out: **a concave lens, which diverges light**.", "它把光发散开了：**凹透镜，对光有发散作用**。"),
  },
  {
    q: t("Looking through a lens, small print looks larger. Which kind is it?", "透过一个透镜看小字，字变大了。它是哪种透镜？"),
    k: "convex",
    reason: t("A magnifying glass: **a convex lens, which converges light**.", "这是放大镜：**凸透镜，对光有会聚作用**。"),
  },
  {
    q: t(
      "Looking through a lens, print always looks smaller and upright. Which kind is it?",
      "透过一个透镜看字，字总是变小、正立的。它是哪种透镜？",
    ),
    k: "concave",
    reason: t(
      "Only a concave lens always gives a smaller upright image: **a concave lens, which diverges light**.",
      "只有凹透镜总是成缩小、正立的像：**凹透镜，对光有发散作用**。",
    ),
  },
  {
    q: t(
      "A drop of water on a leaf makes the vein beneath look bigger. Which kind of lens does the drop act as?",
      "树叶上的水珠使下面的叶脉看起来变大了。水珠相当于哪种透镜？",
    ),
    k: "convex",
    reason: t(
      "The drop bulges in the middle: **a convex lens, which converges light**.",
      "水珠中间厚、边缘薄：**凸透镜，对光有会聚作用**。",
    ),
  },
  {
    q: t("The lenses in glasses for short-sighted eyes: which kind are they?", "近视眼镜的镜片是哪种透镜？"),
    k: "concave",
    reason: t("Short sight is corrected with **a concave lens, which diverges light**.", "近视眼用**凹透镜**矫正，它对光有发散作用。"),
  },
  {
    q: t("The lens of a camera: which kind is it?", "照相机的镜头相当于哪种透镜？"),
    k: "convex",
    reason: t("A camera forms a real image: **a convex lens, which converges light**.", "照相机成实像：**凸透镜，对光有会聚作用**。"),
  },
  {
    q: t("The lenses in reading glasses for long-sighted older people: which kind are they?", "老花镜的镜片是哪种透镜？"),
    k: "convex",
    reason: t("Long sight is corrected with **a convex lens, which converges light**.", "远视眼用**凸透镜**矫正，它对光有会聚作用。"),
  },
  {
    q: t(
      "A parallel beam of light passes through a lens and spreads out as if from a point in front of it. Which kind is it?",
      "一束平行光通过透镜后散开，好像是从透镜前方的一点发出的。它是哪种透镜？",
    ),
    k: "concave",
    reason: t("It spreads the beam: **a concave lens, which diverges light**.", "它使光束散开：**凹透镜，对光有发散作用**。"),
  },
  {
    q: t(
      "A clear glass ball full of water brings sunlight to a hot spot. Which kind of lens does it act as?",
      "装满水的透明玻璃球能把阳光会聚成一个很热的光点。它相当于哪种透镜？",
    ),
    k: "convex",
    reason: t("It converges the light: **a convex lens, which converges light**.", "它把光会聚起来：**凸透镜，对光有会聚作用**。"),
  },
];

const lensKind: KnowledgePointDef = {
  id: "converging-or-diverging",
  title: t("Converging or diverging", "会聚还是发散"),
  explanation: t(
    `A lens that is thicker in the middle than at the edges is a **convex lens**; it **converges** light, bending it towards the principal axis. A lens thinner in the middle is a **concave lens**; it **diverges** light, spreading it out. A convex lens can bring sunlight to a bright spot and can magnify; a concave lens always shows things smaller.

> **Watch out.** "Converges" means the light is bent more towards the axis than before; it need not meet at a point.`,
    `中间厚、边缘薄的透镜叫做**凸透镜**，它对光有**会聚**作用，使光偏向主光轴。中间薄、边缘厚的透镜叫做**凹透镜**，它对光有**发散**作用，使光散开。凸透镜能把阳光会聚成亮点，也能放大物体；凹透镜看物体总是缩小的。

> **注意。** "会聚"是指光比原来更靠近主光轴，并不一定会聚到一点。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      lensCats,
      lensCases,
      t("Thicker in the middle converges, thinner in the middle diverges.", "中间厚的会聚光，中间薄的发散光。"),
    ),
};

const focusFromSun: KnowledgePointDef = {
  id: "focal-length-from-the-sun",
  title: t("Finding the focal length", "测量焦距"),
  explanation: t(
    `Light parallel to the principal axis of a convex lens is brought together at a point on the axis, the **focus** $F$. Its distance from the optical centre $O$ is the **focal length** $f$. To measure it, hold the lens facing the Sun, move a sheet of paper until the spot of light is smallest and brightest, and measure the distance from the lens to the paper: that is $f$. A lens with a shorter focal length converges light more strongly.

> **Watch out.** The lens must face the Sun squarely, so that the light is parallel to the axis, and the spot must be the smallest, not just any spot.`,
    `平行于主光轴的光经凸透镜后会聚于主光轴上的一点，叫做**焦点** $F$。焦点到光心 $O$ 的距离叫做**焦距** $f$。测量焦距时，让凸透镜正对太阳光，移动白纸直到纸上的光斑最小、最亮，量出透镜到纸的距离，就是焦距 $f$。焦距越短，凸透镜对光的会聚作用越强。

> **注意。** 透镜要正对太阳，使光平行于主光轴；光斑要最小最亮，而不是随便一个光斑。`,
  ),
  generate(rng) {
    const f = Q.of(rng.cycle([10, 15, 8, 12, 20, 5, 25, 6, 18, 30]));
    // The paper lies on a box below the lens, so the prompt gives heights and never the focal length itself.
    const box = Q.of(rng.pick([3, 4, 7, 9, 11]));
    const height = f.add(box);
    const lens = rng.cycle([
      t("a magnifying glass", "一个放大镜"),
      t("a convex lens", "一个凸透镜"),
      t("a reading-glass lens", "一片老花镜片"),
    ]);
    return quantityProblem({
      prompt: t(
        `${cap(lens.en)} is held facing the Sun squarely, $${qty(height, "cm")}$ above a desk. The spot of light on a sheet of paper is smallest and brightest when the paper lies on a box $${qty(box, "cm")}$ tall standing on the desk. What is the focal length of the lens?`,
        `把${lens["zh-CN"]}正对着太阳光，放在桌面上方 $${qty(height, "cm")}$ 处。把白纸放在桌上一个高 $${qty(box, "cm")}$ 的盒子上时，纸上的光斑最小、最亮。透镜的焦距是多少？`,
      ),
      answer: f,
      unit: "cm",
      mistakes: [
        {
          value: height,
          why: t(
            "The smallest spot is on the paper, so measure from the lens to the paper, not to the desk.",
            "最小的光斑在白纸上，所以要量透镜到白纸的距离，而不是到桌面的距离。",
          ),
        },
        {
          value: height.add(box),
          why: t("The box lifts the paper towards the lens, so take its height away.", "盒子把白纸垫高、靠近透镜，所以要减去盒子的高度。"),
        },
        {
          value: f.mul(two),
          why: t(
            "The smallest spot is at the focus itself: the distance is the focal length, not twice it.",
            "最小的光斑就在焦点处：这个距离就是焦距，而不是焦距的两倍。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Sunlight is parallel to the axis, and a convex lens brings parallel light together at its focus. The smallest, brightest spot is at the focus, so the focal length is the distance from the lens to the paper:

$$f = ${show(height)} - ${show(box)} = ${qty(f, "cm")}.$$`,
          `太阳光平行于主光轴，凸透镜把平行光会聚于焦点。最小最亮的光斑就在焦点处，所以焦距就是透镜到白纸的距离：

$$f = ${show(height)} - ${show(box)} = ${qty(f, "cm")}.$$`,
        ),
        t(
          "Moving the paper either way from there makes the spot larger, as it should beyond or before the focus. ✓",
          "纸向任一方向移动，光斑都会变大，符合焦点前后的情况。✓",
        ),
      ),
    });
  },
};

const specialRays: readonly Situation[] = [
  {
    q: t(
      "A ray parallel to the principal axis passes through a convex lens. Where does it go?",
      "平行于主光轴的光线经过凸透镜后，怎样传播？",
    ),
    a: t("Through the focus on the far side", "经过另一侧的焦点"),
    wrong: [
      {
        text: t("Straight on, parallel to the axis", "沿原方向平行于主光轴传播"),
        why: t("A convex lens bends it towards the axis.", "凸透镜使它偏向主光轴。"),
      },
      {
        text: t("Spreading out as if from the near focus", "散开，好像从同侧焦点发出"),
        why: t("That is what a concave lens does.", "那是凹透镜的作用。"),
      },
    ],
    reason: t(
      "A convex lens converges parallel light to its focus: the ray goes **through the focus on the far side**.",
      "凸透镜把平行光会聚于焦点：光线**经过另一侧的焦点**。",
    ),
  },
  {
    q: t(
      "A ray passes through the focus of a convex lens before reaching the lens. Where does it go after the lens?",
      "光线经过凸透镜的焦点后射到透镜上，经透镜后怎样传播？",
    ),
    a: t("Parallel to the principal axis", "平行于主光轴"),
    wrong: [
      {
        text: t("Through the other focus", "经过另一侧的焦点"),
        why: t("That is for a ray arriving parallel to the axis.", "那是平行于主光轴入射的光线。"),
      },
      {
        text: t("Straight on without bending", "方向不变"),
        why: t("Only a ray through the optical centre goes straight on.", "只有经过光心的光线方向不变。"),
      },
    ],
    reason: t(
      "By the reversibility of light paths, a ray through the focus leaves **parallel to the principal axis**.",
      "由光路可逆，经过焦点的光线经凸透镜后**平行于主光轴**射出。",
    ),
  },
  {
    q: t("A ray passes through the optical centre of a lens. Where does it go?", "经过透镜光心的光线怎样传播？"),
    a: t("Straight on, its direction unchanged", "传播方向不变"),
    wrong: [
      {
        text: t("Through the focus", "经过焦点"),
        why: t("Only rays parallel to the axis go through the focus.", "只有平行于主光轴的光线才经过焦点。"),
      },
      { text: t("Parallel to the principal axis", "平行于主光轴"), why: t("That is for a ray through the focus.", "那是经过焦点的光线。") },
    ],
    reason: t(
      "At the optical centre the two faces are parallel, so the ray goes **straight on, its direction unchanged**.",
      "在光心处透镜两面平行，所以光线**传播方向不变**。",
    ),
  },
  {
    q: t(
      "A ray parallel to the principal axis passes through a concave lens. Where does it go?",
      "平行于主光轴的光线经过凹透镜后，怎样传播？",
    ),
    a: t("It spreads out as if it came from the focus on the incoming side", "发散，其反向延长线经过入射一侧的焦点"),
    wrong: [
      {
        text: t("Through the focus on the far side", "经过另一侧的焦点"),
        why: t("That is a convex lens; a concave lens spreads light out.", "那是凸透镜；凹透镜使光发散。"),
      },
      {
        text: t("Straight on, parallel to the axis", "沿原方向平行于主光轴传播"),
        why: t("A concave lens bends it away from the axis.", "凹透镜使它偏离主光轴。"),
      },
    ],
    reason: t(
      "A concave lens diverges light: the ray **spreads out as if it came from the focus on the incoming side**.",
      "凹透镜对光有发散作用：光线**发散，其反向延长线经过入射一侧的焦点**。",
    ),
  },
  {
    q: t("Why is the point where sunlight meets behind a convex lens called a real focus?", "凸透镜后阳光会聚的点为什么叫做实焦点？"),
    a: t("The light really meets there", "光真的会聚在那里"),
    wrong: [
      {
        text: t("It can be seen in the lens", "能在透镜中看到它"),
        why: t("Real means the light actually passes through it.", '"实"是指光确实经过那一点。'),
      },
      {
        text: t("It is always 10 cm from the lens", "它总是离透镜 10 cm"),
        why: t("The focal length depends on the lens.", "焦距随透镜而不同。"),
      },
    ],
    reason: t(
      "Behind a convex lens **the light really meets there**, so the focus is real and can burn paper; a concave lens's focus is only where the spreading rays seem to come from.",
      "凸透镜后**光真的会聚在那里**，所以是实焦点，能点燃纸片；凹透镜的焦点只是发散光线的反向延长线的交点。",
    ),
  },
  {
    q: t(
      "A small bulb is put at the focus of a convex lens. What kind of beam comes out on the other side?",
      "把小灯泡放在凸透镜的焦点上，透镜另一侧射出的是什么样的光？",
    ),
    a: t("A parallel beam", "平行光"),
    wrong: [
      {
        text: t("A beam meeting at the other focus", "会聚于另一侧焦点的光"),
        why: t("Light from the focus leaves parallel.", "从焦点发出的光经凸透镜后平行射出。"),
      },
      {
        text: t("A spreading beam", "发散的光"),
        why: t("The lens bends each ray from the focus to parallel.", "透镜把焦点发出的每条光线都折射成平行光。"),
      },
    ],
    reason: t(
      "Every ray through the focus leaves parallel to the axis, so a bulb at the focus gives **a parallel beam**: this is how a torch works.",
      "经过焦点的光线经凸透镜后都平行于主光轴，所以放在焦点的灯泡发出**平行光**：手电筒就是这样工作的。",
    ),
  },
  {
    q: t(
      "Two convex lenses have focal lengths of 5 cm and 20 cm. Which converges light more strongly?",
      "两个凸透镜的焦距分别为 5 cm 和 20 cm。哪个对光的会聚作用更强？",
    ),
    a: t("The one of 5 cm", "焦距为 5 cm 的"),
    wrong: [
      { text: t("The one of 20 cm", "焦距为 20 cm 的"), why: t("A longer focal length means gentler bending.", "焦距越长，偏折得越少。") },
      {
        text: t("They converge equally", "一样强"),
        why: t("Different focal lengths mean different strengths.", "焦距不同，会聚作用也不同。"),
      },
    ],
    reason: t(
      "The shorter the focal length, the more sharply the lens bends light to the focus: **the one of 5 cm**.",
      "焦距越短，透镜把光会聚到焦点的偏折越大：**焦距为 5 cm 的**。",
    ),
  },
  {
    q: t(
      "A ray heading for the focus on the far side of a concave lens meets the lens. Where does it go after the lens?",
      "射向凹透镜另一侧焦点的光线经凹透镜后怎样传播？",
    ),
    a: t("Parallel to the principal axis", "平行于主光轴"),
    wrong: [
      {
        text: t("Through that focus", "经过那个焦点"),
        why: t("The concave lens bends it away from the axis before it gets there.", "凹透镜在它到达之前就使它偏离了主光轴。"),
      },
      {
        text: t("Straight on", "方向不变"),
        why: t("Only a ray through the optical centre goes straight on.", "只有经过光心的光线方向不变。"),
      },
    ],
    reason: t(
      "By reversibility of the concave lens's parallel ray, a ray aimed at the far focus leaves **parallel to the principal axis**.",
      "由凹透镜的光路可逆，射向另一侧焦点的光线经透镜后**平行于主光轴**射出。",
    ),
  },
  {
    q: t("How many foci does a convex lens have?", "凸透镜有几个焦点？"),
    a: t("Two, one on each side, at equal distances", "两个，两侧各一个，到光心距离相等"),
    wrong: [
      {
        text: t("One, on the far side", "一个，在另一侧"),
        why: t("Light can come from either side, so there is a focus on each.", "光可以从任一侧射来，所以两侧各有一个焦点。"),
      },
      {
        text: t("None: only concave lenses have foci", "没有，只有凹透镜有焦点"),
        why: t("Both kinds of lens have foci.", "两种透镜都有焦点。"),
      },
    ],
    reason: t(
      "Parallel light from either side meets at a focus on the other: **two, one on each side, at equal distances**.",
      "从任一侧射来的平行光都会聚到另一侧的焦点：**两个，两侧各一个，到光心距离相等**。",
    ),
  },
  {
    q: t("Why must you not leave a clear plastic bottle of water in a dry forest?", "为什么不能把装水的透明塑料瓶丢在干燥的树林里？"),
    a: t("It acts as a convex lens and can focus sunlight to start a fire", "它相当于凸透镜，会聚阳光可能引起火灾"),
    wrong: [
      {
        text: t("It acts as a concave lens and blocks sunlight", "它相当于凹透镜，会挡住阳光"),
        why: t("A round bottle of water bulges like a convex lens.", "装水的圆瓶像凸透镜一样中间厚。"),
      },
      {
        text: t("It reflects sunlight into animals' eyes", "它会把阳光反射到动物眼中"),
        why: t("The danger is the focused heat.", "危险在于会聚后的热量。"),
      },
    ],
    reason: t(
      "The water-filled bottle is thicker in the middle, so **it acts as a convex lens and can focus sunlight to start a fire**.",
      "装水的瓶子中间厚、边缘薄，**相当于凸透镜，会聚阳光可能引起火灾**。",
    ),
  },
];

const threeRays: KnowledgePointDef = {
  id: "three-special-rays",
  title: t("Three special rays", "三条特殊光线"),
  explanation: t(
    `Three rays are easy to follow through a thin lens:

- a ray **parallel to the principal axis** goes through the focus (convex lens), or spreads as if from the focus on its own side (concave lens);
- a ray **through the focus** of a convex lens leaves parallel to the axis;
- a ray **through the optical centre** goes straight on.

A lens has a focus on each side, at the same distance $f$.

> **Watch out.** The path of light is reversible here too: swap the incoming and outgoing rays and the rule still holds.`,
    `三条光线经过薄透镜后的路径很容易确定：

- **平行于主光轴**的光线，经凸透镜后经过焦点；经凹透镜后发散，其反向延长线经过同侧焦点；
- **经过凸透镜焦点**的光线，经透镜后平行于主光轴；
- **经过光心**的光线，传播方向不变。

透镜两侧各有一个焦点，到光心的距离都是 $f$。

> **注意。** 这里光路同样是可逆的：入射光线和出射光线互换，规律仍然成立。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      specialRays,
      t("Parallel ↔ through the focus, and through the centre goes straight.", "平行于主光轴与经过焦点互为可逆，经过光心的方向不变。"),
    ),
};

/** lenses teaches convex and concave lenses. */
export const convexAndConcaveLenses: TopicDef = {
  id: "convex-and-concave-lenses",
  title: t("Convex and Concave Lenses", "透镜"),
  summary: t(
    "Tell convex lenses from concave ones, measure a focal length with the Sun, and follow the three special rays.",
    "区分凸透镜和凹透镜，用太阳光测焦距，并画出三条特殊光线。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["refraction"],
  encompasses: [],
  intro: t(
    `A magnifying glass, a camera lens and a pair of glasses all bend light by refraction, through curved pieces of glass called **lenses**. A lens thicker in the middle, a **convex lens**, brings light together; one thinner in the middle, a **concave lens**, spreads it out.

Parallel light through a convex lens meets at the **focus**, and the distance to it, the **focal length**, says how strong the lens is.

In this lesson we tell the two kinds of lens apart, measure a focal length, and follow three special rays.`,
    `放大镜、照相机镜头和眼镜，都是用叫做**透镜**的弯曲玻璃片通过折射来改变光的方向。中间厚、边缘薄的**凸透镜**使光会聚；中间薄、边缘厚的**凹透镜**使光发散。

平行光经凸透镜后会聚于**焦点**，焦点到透镜光心的距离叫**焦距**，它表示透镜会聚作用的强弱。

这节课区分两种透镜，测量焦距，并画出三条特殊光线。`,
  ),
  knowledgePoints: [lensKind, focusFromSun, threeRays],
};

// Images formed by a convex lens

const natures = {
  small: t("inverted, diminished and real", "倒立、缩小的实像"),
  equal: t("inverted, the same size and real", "倒立、等大的实像"),
  large: t("inverted, magnified and real", "倒立、放大的实像"),
  none: t("no image is formed", "不成像"),
  virtual: t("upright, magnified and virtual", "正立、放大的虚像"),
} as const;

type Nature = keyof typeof natures;

const natureOf = (u: Q, f: Q): Nature => {
  const k = u.cmp(f.mul(two));
  if (k > 0) return "small";
  if (k === 0) return "equal";
  const j = u.cmp(f);
  return j > 0 ? "large" : j === 0 ? "none" : "virtual";
};

const rule = (n: Nature) =>
  ({
    small: t("$u > 2f$", "$u > 2f$"),
    equal: t("$u = 2f$", "$u = 2f$"),
    large: t("$f < u < 2f$", "$f < u < 2f$"),
    none: t("$u = f$", "$u = f$"),
    virtual: t("$u < f$", "$u < f$"),
  })[n];

const lensCasesUF: readonly (readonly [number, number])[] = [
  [30, 10],
  [20, 10],
  [15, 10],
  [5, 10],
  [36, 12],
  [24, 12],
  [8, 12],
  [12, 12],
  [45, 15],
  [24, 15],
  [30, 15],
  [6, 10],
  [50, 20],
  [32, 20],
  [12, 20],
];

const imageNature: KnowledgePointDef = {
  id: "nature-of-the-image",
  title: t("What image a convex lens forms", "凸透镜成像的规律"),
  explanation: t(
    `The image a convex lens forms depends on the **object distance** $u$, from the object to the lens, compared with the focal length $f$:

| Object distance | Image |
| --- | --- |
| $u > 2f$ | inverted, diminished, real, with $f < v < 2f$ |
| $u = 2f$ | inverted, the same size, real, with $v = 2f$ |
| $f < u < 2f$ | inverted, magnified, real, with $v > 2f$ |
| $u = f$ | no image |
| $u < f$ | upright, magnified, virtual, on the object's side |

The focus divides real images from virtual ones, and $2f$ divides diminished images from magnified ones. A real image can be caught on a screen; a virtual one can only be seen through the lens.

> **Watch out.** Compare the object distance with both $f$ and $2f$ before deciding. Real images are always inverted; the virtual image is upright.`,
    `凸透镜所成的像与**物距** $u$（物体到透镜的距离）和焦距 $f$ 的关系有关：

| 物距 | 像的性质 |
| --- | --- |
| $u > 2f$ | 倒立、缩小的实像，$f < v < 2f$ |
| $u = 2f$ | 倒立、等大的实像，$v = 2f$ |
| $f < u < 2f$ | 倒立、放大的实像，$v > 2f$ |
| $u = f$ | 不成像 |
| $u < f$ | 正立、放大的虚像，与物体同侧 |

焦点是实像与虚像的分界点，二倍焦距处是放大与缩小的分界点。实像能用光屏承接，虚像只能透过透镜看到。

> **注意。** 先把物距与 $f$ 和 $2f$ 都比较一下再判断。实像都是倒立的，虚像是正立的。`,
  ),
  generate(rng) {
    const [uu, ff] = rng.cycle(lensCasesUF);
    const u = Q.of(uu);
    const f = Q.of(ff);
    const n = natureOf(u, f);
    const keys = ["small", "equal", "large", "none", "virtual"] as const;
    const ratio = uu / ff;
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `A candle stands $${qty(u, "cm")}$ from a convex lens of focal length $${qty(f, "cm")}$. What image does the lens form?`,
          `蜡烛放在焦距为 $${qty(f, "cm")}$ 的凸透镜前 $${qty(u, "cm")}$ 处。凸透镜成什么样的像？`,
        ),
        correct: natures[n],
        wrong: keys
          .filter((k) => k !== n)
          .map((k) => ({
            text: natures[k],
            why: t(
              `That happens when ${rule(k).en}; here $u = ${show(u)}\\ \\mathrm{cm}$ and $f = ${show(f)}\\ \\mathrm{cm}$.`,
              `那是 ${rule(k)["zh-CN"]} 时的情况；这里 $u = ${show(u)}\\ \\mathrm{cm}$，$f = ${show(f)}\\ \\mathrm{cm}$。`,
            ),
          })),
        order: keys.map((k) => natures[k]),
        solution: withCheck(
          t(
            `Here $f = ${show(f)}\\ \\mathrm{cm}$ and $2f = ${show(f.mul(two))}\\ \\mathrm{cm}$, and the object distance $u = ${show(u)}\\ \\mathrm{cm}$ gives ${rule(n).en}.

So the image is **${natures[n].en}**.`,
            `这里 $f = ${show(f)}\\ \\mathrm{cm}$，$2f = ${show(f.mul(two))}\\ \\mathrm{cm}$，物距 $u = ${show(u)}\\ \\mathrm{cm}$，满足 ${rule(n)["zh-CN"]}。

所以成**${natures[n]["zh-CN"]}**。`,
          ),
          n === "none"
            ? t(
                "Light from the object at the focus leaves the lens parallel, so it never meets: no image. ✓",
                "从焦点处发出的光经透镜后平行射出，不会相交：不成像。✓",
              )
            : t(
                "Drawing the parallel ray and the ray through the centre confirms where they meet. ✓",
                "画出平行于主光轴的光线和经过光心的光线，它们的交点证实了这一点。✓",
              ),
        ),
      }),
      figure: {
        svg: convexLens(ratio, 1),
        alt: t(
          `A candle, drawn as an arrow, ${uu} cm from a convex lens with focal length ${ff} cm; F and 2F marked on both sides.`,
          `用箭头表示的蜡烛位于焦距为 ${ff} cm 的凸透镜前 ${uu} cm 处，两侧标有 F 和 2F。`,
        ),
      },
      ...(n === "none"
        ? {}
        : {
            solutionFigure: {
              svg: convexLens(ratio, 1, { rays: true }),
              alt: t(
                `The ray parallel to the axis and the ray through the centre, meeting to form an image that is ${natures[n].en}.`,
                `平行于主光轴的光线与经过光心的光线相交，形成${natures[n]["zh-CN"]}。`,
              ),
            },
          }),
    };
  },
};

const ranges = {
  beyond: t("farther than 2f from the lens", "大于 2f"),
  at: t("exactly 2f from the lens", "等于 2f"),
  between: t("between f and 2f from the lens", "在 f 和 2f 之间"),
  same: t("on the same side as the object: no real image", "与物体同侧：不成实像"),
} as const;

const imageDistance: KnowledgePointDef = {
  id: "where-the-real-image-forms",
  title: t("Where the real image forms", "实像的位置"),
  explanation: t(
    `For a real image, the object distance $u$ and the **image distance** $v$ go opposite ways: the nearer the object to the focus, the farther away and larger the image. In short, *object nearer, image farther, image larger*.

- $u > 2f$: the image forms between $f$ and $2f$ on the other side;
- $u = 2f$: at $2f$;
- $f < u < 2f$: beyond $2f$.

> **Watch out.** For the image on the screen to be sharp, the screen must be in the image's range; moving the object toward the lens means moving the screen away.`,
    `成实像时，物距 $u$ 与**像距** $v$ 的变化相反：物体越靠近焦点，像离透镜越远，像也越大。简言之，*物近像远像变大*。

- $u > 2f$：像在另一侧 $f$ 与 $2f$ 之间；
- $u = 2f$：像在 $2f$ 处；
- $f < u < 2f$：像在 $2f$ 以外。

> **注意。** 光屏要放在像所在的范围内，像才清晰；物体向透镜靠近时，光屏要远离透镜。`,
  ),
  generate(rng) {
    const [uu, ff] = rng.cycle([
      [40, 10],
      [25, 10],
      [20, 10],
      [15, 10],
      [6, 10],
      [50, 15],
      [30, 15],
      [20, 15],
      [10, 15],
      [60, 20],
      [40, 20],
      [30, 20],
    ] as const);
    const u = Q.of(uu);
    const f = Q.of(ff);
    const n = natureOf(u, f);
    const key = n === "small" ? "beyond" : n === "equal" ? "at" : n === "large" ? "between" : "same";
    const answer = { beyond: "between", at: "at", between: "beyond", same: "same" }[key] as keyof typeof ranges;
    const keys = ["between", "at", "beyond", "same"] as const;
    return choiceProblem(rng, {
      prompt: t(
        `An object is $${qty(u, "cm")}$ from a convex lens of focal length $${qty(f, "cm")}$. Where must a screen be placed on the other side to catch a sharp image?`,
        `物体放在焦距为 $${qty(f, "cm")}$ 的凸透镜前 $${qty(u, "cm")}$ 处。光屏应放在透镜另一侧的什么位置，才能承接到清晰的像？`,
      ),
      correct: ranges[answer],
      wrong: keys
        .filter((k) => k !== answer)
        .map((k) => ({
          text: ranges[k],
          why:
            k === key && key !== "same"
              ? t(
                  "That is where the object is, compared with f and 2f; the image is in the matching range on the other side.",
                  "这是物体所在的范围；像在另一侧与之对应的范围内。",
                )
              : t(
                  "Compare the object distance with f and 2f, then use the rule for the image distance.",
                  "把物距与 f、2f 比较，再根据成像规律判断像距。",
                ),
        })),
      order: keys.map((k) => ranges[k]),
      solution: withCheck(
        t(
          `$f = ${show(f)}\\ \\mathrm{cm}$, $2f = ${show(f.mul(two))}\\ \\mathrm{cm}$, and $u = ${show(u)}\\ \\mathrm{cm}$, so ${rule(n).en}. ${n === "virtual" ? "The image is virtual, on the object's side, and cannot be caught on a screen" : `The image forms ${ranges[answer].en}`}: **${ranges[answer].en}**.`,
          `$f = ${show(f)}\\ \\mathrm{cm}$，$2f = ${show(f.mul(two))}\\ \\mathrm{cm}$，$u = ${show(u)}\\ \\mathrm{cm}$，满足 ${rule(n)["zh-CN"]}。${n === "virtual" ? "成虚像，与物体同侧，光屏承接不到" : `像距${ranges[answer]["zh-CN"]}`}：**${ranges[answer]["zh-CN"]}**。`,
        ),
        n === "virtual"
          ? t(
              "An object inside the focal length gives a magnifier's image, seen only through the lens. ✓",
              "物体在一倍焦距以内时成放大镜的像，只能透过透镜看到。✓",
            )
          : t(
              "The object and image ranges swap: an object beyond 2f gives an image between f and 2f, and the reverse. ✓",
              "物距与像距的范围互换：物体在 2f 以外，像在 f 与 2f 之间，反之亦然。✓",
            ),
      ),
    });
  },
};

const focalFromEqual: KnowledgePointDef = {
  id: "focal-length-from-an-equal-image",
  title: t("Focal length from a same-size image", "由等大实像求焦距"),
  explanation: t(
    `When an object is exactly $2f$ from a convex lens, the image is real, inverted and the **same size**, and it too is $2f$ from the lens. So if a sharp same-size image is found with the object $u$ from the lens,

$$f = \\frac{u}{2},$$

and the object and its image are $4f$ apart.

> **Watch out.** The same-size image is at $2f$, not at $f$: halve the object distance, and quarter the distance between object and image.`,
    `物体放在凸透镜前 $2f$ 处时，成倒立、**等大**的实像，像也在透镜另一侧 $2f$ 处。所以如果物距为 $u$ 时得到清晰的等大实像，那么

$$f = \\frac{u}{2},$$

物体与像相距 $4f$。

> **注意。** 等大的像在 $2f$ 处，而不是 $f$ 处：焦距是物距的一半，是物像间距离的四分之一。`,
  ),
  generate(rng) {
    const askGap = rng.cycle([false, true, false, true, false]);
    const f = Q.of(rng.cycle([10, 15, 8, 12, 20, 5, 25, 6, 18, 7]));
    const u = f.mul(two);
    const gap = f.mul(Q.of(4));
    return quantityProblem({
      prompt: askGap
        ? t(
            `A candle and a screen are moved until a sharp, inverted image of the same size as the candle appears on the screen. The candle and the screen are then $${qty(gap, "cm")}$ apart, with the convex lens between them. What is the focal length of the lens?`,
            `移动蜡烛和光屏，直到光屏上出现与蜡烛等大的倒立清晰的像，此时蜡烛与光屏相距 $${qty(gap, "cm")}$，凸透镜在两者之间。透镜的焦距是多少？`,
          )
        : t(
            `A candle $${qty(u, "cm")}$ from a convex lens forms a sharp, inverted image of the same size on a screen. What is the focal length of the lens?`,
            `蜡烛放在凸透镜前 $${qty(u, "cm")}$ 处，光屏上得到与蜡烛等大的倒立清晰的像。透镜的焦距是多少？`,
          ),
      answer: f,
      unit: "cm",
      mistakes: askGap
        ? [
            {
              value: gap.div(two),
              why: t(
                "Half the gap is the object distance, $2f$; the focal length is half of that again.",
                "间距的一半是物距 $2f$，焦距还要再取一半。",
              ),
            },
            { value: gap, why: t("The gap is $4f$: divide it by four.", "间距是 $4f$：要除以 4。") },
          ]
        : [
            {
              value: u,
              why: t("A same-size image forms with the object at $2f$, not at $f$.", "物体在 $2f$ 处才成等大的像，而不是在 $f$ 处。"),
            },
            {
              value: u.mul(two),
              why: t("The object distance is twice the focal length, so halve it.", "物距是焦距的两倍，所以要除以 2。"),
            },
          ],
      solution: withCheck(
        askGap
          ? t(
              `A same-size real image means the candle and image are both $2f$ from the lens, $4f$ apart:

$$4f = ${show(gap)}\\ \\mathrm{cm}, \\qquad f = ${qty(f, "cm")}.$$`,
              `成等大的实像时，蜡烛和像到透镜的距离都是 $2f$，两者相距 $4f$：

$$4f = ${show(gap)}\\ \\mathrm{cm}, \\qquad f = ${qty(f, "cm")}.$$`,
            )
          : t(
              `A same-size real image forms when the object is at $2f$:

$$2f = ${show(u)}\\ \\mathrm{cm}, \\qquad f = ${qty(f, "cm")}.$$`,
              `物体在 $2f$ 处时成等大的实像：

$$2f = ${show(u)}\\ \\mathrm{cm}, \\qquad f = ${qty(f, "cm")}.$$`,
            ),
        t(
          `With $f = ${show(f)}\\ \\mathrm{cm}$, the object is at $${show(u)}\\ \\mathrm{cm} = 2f$, which gives a same-size image. ✓`,
          `$f = ${show(f)}\\ \\mathrm{cm}$ 时，物距 $${show(u)}\\ \\mathrm{cm} = 2f$，正好成等大的像。✓`,
        ),
      ),
    });
  },
};

/** convexLensImages teaches the images formed by a convex lens. */
export const convexLensImages: TopicDef = {
  id: "images-by-a-convex-lens",
  title: t("Images Formed by a Convex Lens", "凸透镜成像的规律"),
  summary: t(
    "Decide the image a convex lens forms from the object distance, where the screen must go, and find a focal length from a same-size image.",
    "由物距判断凸透镜所成的像和光屏的位置，并由等大实像求焦距。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["convex-and-concave-lenses"],
  encompasses: [{ topic: "convex-and-concave-lenses", weight: 0.3 }],
  intro: t(
    `Move a candle slowly towards a convex lens and watch the screen behind: a small upside-down flame appears, grows to full size, then grows larger still, until near the focus it vanishes. Inside the focal length, there is no picture on the screen at all, but looking through the lens you see an upright, magnified flame.

All of this follows from where the object stands compared with $f$ and $2f$. The two special rays, one parallel to the axis and one through the centre, show where each image forms.

In this lesson we learn the rules of the images a convex lens forms.`,
    `把蜡烛慢慢移向凸透镜，观察后面的光屏：先出现一个小小的倒立的烛焰，逐渐变得和蜡烛一样大，再变得更大，到焦点附近就消失了。在一倍焦距以内，光屏上没有像，但透过透镜能看到一个正立、放大的烛焰。

这一切都取决于物体相对于 $f$ 和 $2f$ 的位置。两条特殊光线，一条平行于主光轴，一条经过光心，就能确定像的位置。

这节课学习凸透镜成像的规律。`,
  ),
  knowledgePoints: [imageNature, imageDistance, focalFromEqual],
};

// Cameras, projectors and magnifiers

const devices = {
  camera: {
    name: t("a camera: inverted, diminished, real; u > 2f", "照相机：倒立、缩小的实像，u > 2f"),
    not: t("A camera gives a smaller real image, with the object beyond 2f.", "照相机成缩小的实像，物体在 2f 以外。"),
  },
  projector: {
    name: t("a projector: inverted, magnified, real; f < u < 2f", "投影仪：倒立、放大的实像，f < u < 2f"),
    not: t(
      "A projector gives a larger real image on a screen, with the object between f and 2f.",
      "投影仪在屏幕上成放大的实像，物体在 f 与 2f 之间。",
    ),
  },
  magnifier: {
    name: t("a magnifier: upright, magnified, virtual; u < f", "放大镜：正立、放大的虚像，u < f"),
    not: t(
      "A magnifier gives an upright, larger virtual image, with the object inside the focal length.",
      "放大镜成正立、放大的虚像，物体在一倍焦距以内。",
    ),
  },
} as const;

const deviceCases: readonly Case<keyof typeof devices>[] = [
  {
    q: t(
      "A phone's camera takes a picture of a building. Which use of a convex lens is this?",
      "用手机摄像头给一栋楼拍照。这是凸透镜的哪种应用？",
    ),
    k: "camera",
    reason: t("A large building gives a small image on the sensor: **a camera**.", "高大的楼在感光元件上成小的像：**照相机**。"),
  },
  {
    q: t("A slide is shown enlarged on a wall. Which use of a convex lens is this?", "把幻灯片放大投在墙上。这是凸透镜的哪种应用？"),
    k: "projector",
    reason: t("A small slide gives a large image on a screen: **a projector**.", "小幻灯片在屏幕上成大的像：**投影仪**。"),
  },
  {
    q: t(
      "A watchmaker looks at tiny gears through a lens held close to them. Which use of a convex lens is this?",
      "钟表匠把透镜靠近细小的齿轮观察。这是凸透镜的哪种应用？",
    ),
    k: "magnifier",
    reason: t("The gears look upright and larger through the lens: **a magnifier**.", "透过透镜看到正立放大的齿轮：**放大镜**。"),
  },
  {
    q: t(
      "A security camera records the people entering a shop. Which use of a convex lens is this?",
      "监控摄像头记录进店的顾客。这是凸透镜的哪种应用？",
    ),
    k: "camera",
    reason: t("The people are far away and imaged smaller: **a camera**.", "人离镜头远，成缩小的像：**照相机**。"),
  },
  {
    q: t(
      "A cinema shows a film on a huge screen. Which use of a convex lens is this?",
      "电影院把影片放映到巨大的银幕上。这是凸透镜的哪种应用？",
    ),
    k: "projector",
    reason: t("Small film frames become a large real image: **a projector**.", "小小的胶片画面成很大的实像：**投影仪**。"),
  },
  {
    q: t(
      "A grandmother reads small print through a hand lens. Which use of a convex lens is this?",
      "奶奶用手持透镜看小字。这是凸透镜的哪种应用？",
    ),
    k: "magnifier",
    reason: t("The print looks upright and larger: **a magnifier**.", "看到正立放大的字：**放大镜**。"),
  },
  {
    q: t(
      "To show a slide the right way up, it must be put into the machine upside down. Which device is this?",
      "为了使画面正立，幻灯片要倒着插入机器。这是哪种装置？",
    ),
    k: "projector",
    reason: t(
      "The real image is inverted, so the slide goes in upside down: **a projector**.",
      "实像是倒立的，所以幻灯片要倒插：**投影仪**。",
    ),
  },
  {
    q: t(
      "A student studies the veins of a leaf through a lens held a few centimetres away. Which use of a convex lens is this?",
      "学生把透镜放在叶片上方几厘米处观察叶脉。这是凸透镜的哪种应用？",
    ),
    k: "magnifier",
    reason: t("The leaf is inside the focal length: **a magnifier**.", "叶片在一倍焦距以内：**放大镜**。"),
  },
  {
    q: t(
      "A satellite photographs a city from far above. Which use of a convex lens is this?",
      "卫星在高空给城市拍照。这是凸透镜的哪种应用？",
    ),
    k: "camera",
    reason: t("A distant city gives a small real image: **a camera**.", "遥远的城市成缩小的实像：**照相机**。"),
  },
  {
    q: t(
      "A teacher puts a page on a document projector and its enlarged image appears on the screen. Which use of a convex lens is this?",
      "老师把书页放在投影仪上，屏幕上出现放大的画面。这是凸透镜的哪种应用？",
    ),
    k: "projector",
    reason: t("A small page gives a large real image: **a projector**.", "小书页成放大的实像：**投影仪**。"),
  },
  {
    q: t(
      "A scanner at a shop's checkout reads a barcode with a lens that forms a small image on its sensor. Which use of a convex lens is this?",
      "超市收银台的扫码器用透镜在感光元件上形成条形码的缩小像。这是凸透镜的哪种应用？",
    ),
    k: "camera",
    reason: t("A smaller real image on a sensor: **a camera**.", "在感光元件上成缩小的实像：**照相机**。"),
  },
  {
    q: t(
      "A stamp collector looks at the fine printing of a stamp through a lens. Which use of a convex lens is this?",
      "集邮者用透镜观察邮票上的细微图案。这是凸透镜的哪种应用？",
    ),
    k: "magnifier",
    reason: t("The stamp looks upright and larger: **a magnifier**.", "看到正立放大的邮票：**放大镜**。"),
  },
];

const whichDevice: KnowledgePointDef = {
  id: "camera-projector-or-magnifier",
  title: t("Camera, projector or magnifier", "照相机、投影仪还是放大镜"),
  explanation: t(
    `Three everyday devices use the three kinds of image a convex lens forms:

- a **camera** keeps the object beyond $2f$, giving an inverted, diminished, real image on the film or sensor;
- a **projector** puts the slide between $f$ and $2f$, giving an inverted, magnified, real image on a screen;
- a **magnifier** is held so that the object is inside $f$, giving an upright, magnified, virtual image seen through it.

> **Watch out.** A projector's image is inverted, which is why slides go in upside down. Only the magnifier's image is upright, and it cannot be caught on a screen.`,
    `三种常见装置分别利用了凸透镜所成的三种像：

- **照相机**：物体在 $2f$ 以外，在胶片或感光元件上成倒立、缩小的实像；
- **投影仪**：幻灯片在 $f$ 与 $2f$ 之间，在屏幕上成倒立、放大的实像；
- **放大镜**：物体在 $f$ 以内，透过透镜看到正立、放大的虚像。

> **注意。** 投影仪成的是倒立的像，所以幻灯片要倒插。只有放大镜的像是正立的，而且不能用光屏承接。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      devices,
      deviceCases,
      t(
        "Ask whether the image is smaller on a sensor, larger on a screen, or seen upright through the lens.",
        "想一想：像是缩小在感光元件上，放大在屏幕上，还是透过透镜看到正立的像。",
      ),
    ),
};

const adjusting: readonly Situation[] = [
  {
    q: t(
      "Taking a class photo, some pupils at the ends are outside the picture. What should the photographer do?",
      "拍集体照时，两边有同学没进入画面。摄影师应该怎样调整？",
    ),
    a: t("Move farther from the pupils and shorten the distance from lens to film", "远离同学，同时缩短镜头到底片的距离"),
    wrong: [
      {
        text: t("Move closer to the pupils and lengthen the lens distance", "靠近同学，同时增大镜头到底片的距离"),
        why: t("That makes the image larger, cutting off even more.", "那样像会更大，进入画面的人更少。"),
      },
      {
        text: t("Move farther away and lengthen the lens distance", "远离同学，同时增大镜头到底片的距离"),
        why: t("A farther object gives a nearer image: the lens must come closer to the film.", "物远像近：镜头要靠近底片。"),
      },
    ],
    reason: t(
      "To make the image smaller, the object must be farther (object farther, image nearer, image smaller): **move farther from the pupils and shorten the distance from lens to film**.",
      "要使像变小，物距要增大（物远像近像变小）：**远离同学，同时缩短镜头到底片的距离**。",
    ),
  },
  {
    q: t("A projected picture is too small for the screen. What should be done?", "投影仪在屏幕上的画面太小了。应该怎样调整？"),
    a: t("Move the projector away from the screen and the lens a little closer to the slide", "使投影仪远离屏幕，同时镜头略靠近幻灯片"),
    wrong: [
      {
        text: t("Move the projector towards the screen and the lens away from the slide", "使投影仪靠近屏幕，同时镜头远离幻灯片"),
        why: t("That makes the image smaller still.", "那样画面会更小。"),
      },
      {
        text: t("Move the projector away from the screen only", "只使投影仪远离屏幕"),
        why: t("The image would be blurred: the slide must also come closer to the lens.", "像会模糊：幻灯片也要靠近镜头。"),
      },
    ],
    reason: t(
      "A larger image needs a smaller object distance and a larger image distance: **move the projector away from the screen and the lens a little closer to the slide**.",
      "要使像变大，物距要减小、像距要增大：**投影仪远离屏幕，同时镜头略靠近幻灯片**。",
    ),
  },
  {
    q: t(
      "To see an insect bigger through a magnifying glass, how should the lens be moved, keeping the insect inside the focal length?",
      "用放大镜观察昆虫，要使看到的像更大，在一倍焦距内应怎样移动放大镜？",
    ),
    a: t("A little farther from the insect", "稍微远离昆虫"),
    wrong: [
      {
        text: t("Closer to the insect", "靠近昆虫"),
        why: t("Inside the focal length, the image grows as the object nears the focus.", "在一倍焦距内，物体越靠近焦点，像越大。"),
      },
      {
        text: t("Beyond the focal length", "移到一倍焦距以外"),
        why: t("Then the image becomes real and inverted, not a magnifier's image.", "那样成倒立的实像，不再是放大镜的像。"),
      },
    ],
    reason: t(
      "Inside $f$, the nearer the object is to the focus, the larger the virtual image: move the lens **a little farther from the insect**.",
      "在 $f$ 以内，物体越靠近焦点，虚像越大：放大镜要**稍微远离昆虫**。",
    ),
  },
  {
    q: t(
      "For a close-up of a flower, how should a camera be adjusted after moving it closer?",
      "给花朵拍特写，相机靠近花朵后，镜头应怎样调节？",
    ),
    a: t("Move the lens away from the sensor", "使镜头远离感光元件"),
    wrong: [
      { text: t("Move the lens towards the sensor", "使镜头靠近感光元件"), why: t("A nearer object gives a farther image.", "物近像远。") },
      {
        text: t("Leave the lens where it is", "镜头不动"),
        why: t("The image moves back, so the picture would be blurred.", "像会后移，照片会模糊。"),
      },
    ],
    reason: t(
      "Object nearer, image farther: **move the lens away from the sensor**, lengthening the image distance.",
      "物近像远：**镜头远离感光元件**，增大像距。",
    ),
  },
  {
    q: t(
      "In an experiment, the candle is moved from beyond 2f towards f. How does the image on the screen change?",
      "实验中把蜡烛从 2f 以外逐渐移向 f。光屏上的像怎样变化？",
    ),
    a: t("It moves away from the lens and grows larger", "像远离透镜，逐渐变大"),
    wrong: [
      {
        text: t("It moves towards the lens and grows smaller", "像靠近透镜，逐渐变小"),
        why: t("Object nearer, image farther and larger.", "物近像远像变大。"),
      },
      {
        text: t("It stays the same size", "像的大小不变"),
        why: t("A real image changes size as the object moves.", "物体移动时实像的大小会变。"),
      },
    ],
    reason: t(
      "Object nearer, image farther, image larger: **it moves away from the lens and grows larger**.",
      "物近像远像变大：**像远离透镜，逐渐变大**。",
    ),
  },
  {
    q: t(
      "During an experiment the candle burns down and grows shorter. Which way does its image on the screen move?",
      "实验中蜡烛燃烧变短，光屏上的像向哪个方向移动？",
    ),
    a: t("Upwards", "向上"),
    wrong: [
      {
        text: t("Downwards", "向下"),
        why: t("The image is inverted: as the flame drops, its image rises.", "像是倒立的：烛焰下降，像就上升。"),
      },
      {
        text: t("It does not move", "不移动"),
        why: t("The ray through the optical centre shows the image moves.", "经过光心的光线表明像会移动。"),
      },
    ],
    reason: t(
      "The ray from the flame through the optical centre goes straight on; as the flame drops, the ray tilts and the image moves **upwards**.",
      "从烛焰经过光心的光线方向不变；烛焰下降时光线倾斜，像**向上**移动。",
    ),
  },
  {
    q: t(
      "Half of a convex lens is covered with black card. What happens to the image on the screen?",
      "用黑纸遮住凸透镜的一半，光屏上的像会怎样？",
    ),
    a: t("It is still complete but dimmer", "像仍然完整，但变暗"),
    wrong: [
      {
        text: t("Half of the image disappears", "像少了一半"),
        why: t("Every point of the object still sends light through the other half.", "物体上每一点仍有光通过另一半透镜。"),
      },
      { text: t("No image forms", "不能成像"), why: t("The uncovered half still forms an image.", "未遮住的一半仍能成像。") },
    ],
    reason: t(
      "Light from every point of the object still passes through the uncovered half, so the image **is still complete but dimmer**, with less light.",
      "物体每一点发出的光仍有一部分通过未遮住的部分，所以像**仍然完整，但变暗**，因为光变少了。",
    ),
  },
  {
    q: t(
      "Why must the candle flame, the lens centre and the screen centre be at the same height in the experiment?",
      "实验中为什么要使烛焰、透镜和光屏的中心大致在同一高度？",
    ),
    a: t("So that the image falls on the middle of the screen", "使像成在光屏中央"),
    wrong: [
      {
        text: t("So that the image is magnified", "使像变大"),
        why: t("Height has nothing to do with the image's size.", "高度与像的大小无关。"),
      },
      {
        text: t("So that the image is upright", "使像正立"),
        why: t("A real image is inverted whatever the heights.", "无论高度如何，实像都是倒立的。"),
      },
    ],
    reason: t(
      "With all three centres level, the image forms **in the middle of the screen**, where it can be seen and measured.",
      "三者中心在同一高度，像才能成在**光屏中央**，便于观察和测量。",
    ),
  },
  {
    q: t(
      "A photo of a distant mountain is taken, then one of a nearby friend. How must the distance from lens to sensor change?",
      "先拍远处的山，再拍近处的朋友。镜头到感光元件的距离应怎样变化？",
    ),
    a: t("It must increase", "增大"),
    wrong: [
      { text: t("It must decrease", "减小"), why: t("A nearer object gives a farther image.", "物近像远。") },
      { text: t("It stays the same", "不变"), why: t("The image distance changes with the object distance.", "像距随物距变化。") },
    ],
    reason: t(
      "Object nearer, image farther: the distance from lens to sensor **must increase**.",
      "物近像远：镜头到感光元件的距离**增大**。",
    ),
  },
  {
    q: t(
      "A screen shows a sharp image. The candle and the screen are swapped. What is seen now?",
      "光屏上有清晰的像，把蜡烛和光屏的位置对调，会怎样？",
    ),
    a: t("A sharp image again, of the opposite size", "仍能成清晰的像，大小与原来相反"),
    wrong: [
      { text: t("No image at all", "不成像"), why: t("Light paths are reversible, so an image still forms.", "光路可逆，仍能成像。") },
      {
        text: t("A blurred image of the same size", "模糊的、大小不变的像"),
        why: t(
          "Swapping object and image distances gives a sharp image, enlarged if it was reduced.",
          "物距与像距互换，像是清晰的，原来缩小的变为放大。",
        ),
      },
    ],
    reason: t(
      "Light paths are reversible: swapping object and image distances gives **a sharp image again, of the opposite size**.",
      "光路可逆：物距与像距互换后，**仍能成清晰的像，大小与原来相反**。",
    ),
  },
];

const adjustingKp: KnowledgePointDef = {
  id: "making-the-image-larger-or-smaller",
  title: t("Making the image larger or smaller", "调节像的大小"),
  explanation: t(
    `For a real image, *object nearer, image farther, image larger*: to make the picture bigger, move the object towards the lens (staying beyond $f$) and the screen or sensor farther away. For the virtual image of a magnifier, the image grows as the object moves out towards the focus. The path of light is reversible, so swapping the object and the screen still gives a sharp image.

> **Watch out.** Adjust both distances together: changing only the object distance blurs the image.`,
    `成实像时，*物近像远像变大*：要使像变大，物体应靠近透镜（仍在 $f$ 以外），光屏或感光元件应远离透镜。放大镜成虚像时，物体越靠近焦点，像越大。光路可逆，所以对调物体和光屏，仍能得到清晰的像。

> **注意。** 两个距离要同时调节：只改变物距，像会变模糊。`,
  ),
  generate: (rng) =>
    fromBank(rng, adjusting, t("Object nearer, image farther, image larger: for real images.", "成实像时：物近像远像变大。")),
};

/** lensDevices teaches cameras, projectors and magnifiers. */
export const lensDevices: TopicDef = {
  id: "cameras-projectors-and-magnifiers",
  title: t("Cameras, Projectors and Magnifiers", "生活中的透镜"),
  summary: t(
    "Match cameras, projectors and magnifiers to the images of a convex lens, and adjust them to make an image larger or smaller.",
    "把照相机、投影仪和放大镜与凸透镜所成的像对应起来，并调节它们使像变大或变小。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["images-by-a-convex-lens"],
  encompasses: [{ topic: "images-by-a-convex-lens", weight: 0.3 }],
  intro: t(
    `A camera, a projector and a magnifying glass each contain a convex lens, and each uses one of its images: a camera shrinks the world onto a sensor, a projector enlarges a slide onto a screen, and a magnifier shows small things larger.

Using them well means knowing which way to move the lens: to fit everyone in a photo, or to fill the screen with a picture.

In this lesson we match each device to its image and adjust them to make images larger or smaller.`,
    `照相机、投影仪和放大镜里都有凸透镜，它们各利用了一种像：照相机把景物缩小在感光元件上，投影仪把幻灯片放大在屏幕上，放大镜让小东西看起来更大。

用好它们就要知道怎样移动透镜：让所有人都进入照片，或者让画面布满屏幕。

这节课把各种装置与它们所成的像对应起来，并调节像的大小。`,
  ),
  knowledgePoints: [whichDevice, adjustingKp],
};

// The eye and correcting sight

const eyeFacts: readonly Situation[] = [
  {
    q: t("Which part of the eye acts like the lens of a camera?", "眼睛的哪一部分相当于照相机的镜头？"),
    a: t("The crystalline lens, with the cornea", "晶状体和角膜"),
    wrong: [
      {
        text: t("The retina", "视网膜"),
        why: t("The retina is where the image forms, like the film.", "视网膜是成像的地方，相当于底片。"),
      },
      { text: t("The pupil", "瞳孔"), why: t("The pupil lets light in, like the aperture.", "瞳孔让光进入，相当于光圈。") },
    ],
    reason: t(
      "**The crystalline lens, with the cornea**, acts as a convex lens forming the image.",
      "**晶状体和角膜**共同相当于一个凸透镜，使物体成像。",
    ),
  },
  {
    q: t("What kind of image forms on the retina?", "物体在视网膜上成什么样的像？"),
    a: t("Inverted, diminished and real", "倒立、缩小的实像"),
    wrong: [
      {
        text: t("Upright, diminished and real", "正立、缩小的实像"),
        why: t(
          "A real image formed by a convex lens is inverted; the brain turns it round.",
          '凸透镜所成的实像是倒立的，是大脑把它"翻转"过来的。',
        ),
      },
      {
        text: t("Upright, magnified and virtual", "正立、放大的虚像"),
        why: t("That is a magnifier's image; the eye forms a real one, like a camera.", "那是放大镜的像，眼睛像照相机一样成实像。"),
      },
    ],
    reason: t(
      "The eye works like a camera: objects are far beyond $2f$, giving an **inverted, diminished, real** image on the retina.",
      "眼睛像照相机：物体在 $2f$ 以外，在视网膜上成**倒立、缩小的实像**。",
    ),
  },
  {
    q: t("Which part of the eye acts like the film or sensor of a camera?", "眼睛的哪一部分相当于照相机的底片？"),
    a: t("The retina", "视网膜"),
    wrong: [
      {
        text: t("The crystalline lens", "晶状体"),
        why: t("The lens forms the image; it does not receive it.", "晶状体使物体成像，而不是承接像。"),
      },
      { text: t("The iris", "虹膜"), why: t("The iris controls how much light gets in.", "虹膜控制进入眼睛的光的多少。") },
    ],
    reason: t(
      "The image forms on **the retina**, whose cells send signals to the brain.",
      "像成在**视网膜**上，视网膜上的细胞把信息传给大脑。",
    ),
  },
  {
    q: t(
      "When you look from a distant tree to a book in your hands, what does the eye's lens do?",
      "从看远处的树转为看手中的书，晶状体怎样变化？",
    ),
    a: t("It becomes thicker, converging light more", "变厚，会聚作用变强"),
    wrong: [
      { text: t("It becomes thinner", "变薄"), why: t("Nearer objects need stronger converging.", "看近处物体需要更强的会聚作用。") },
      {
        text: t("It moves away from the retina", "远离视网膜"),
        why: t("The eye changes the shape of its lens, not its position.", "眼睛是改变晶状体的形状，而不是位置。"),
      },
    ],
    reason: t(
      "A nearer object's image would fall behind the retina, so the lens **becomes thicker, converging light more**, to bring it back on.",
      "近处物体的像会落到视网膜后方，所以晶状体**变厚，会聚作用变强**，使像回到视网膜上。",
    ),
  },
  {
    q: t(
      "How does the eye see both near and far objects sharply, when a camera must move its lens?",
      "照相机要移动镜头才能把远近物体都拍清楚，眼睛是怎样做到的？",
    ),
    a: t("It changes the thickness of its lens, and so its focal length", "改变晶状体的厚薄，从而改变焦距"),
    wrong: [
      {
        text: t("It moves the retina back and forth", "前后移动视网膜"),
        why: t("The retina stays put; the lens changes shape.", "视网膜不动，是晶状体改变形状。"),
      },
      {
        text: t("It changes the size of the pupil only", "只改变瞳孔的大小"),
        why: t("The pupil controls brightness, not focus.", "瞳孔控制亮度，不控制对焦。"),
      },
    ],
    reason: t(
      "The image distance is fixed, so the eye **changes the thickness of its lens, and so its focal length**.",
      "像距不能改变，所以眼睛**改变晶状体的厚薄，从而改变焦距**。",
    ),
  },
  {
    q: t("In bright sunlight, what does the pupil of the eye do?", "在强烈的阳光下，瞳孔会怎样？"),
    a: t("It becomes smaller, letting in less light", "变小，进入的光变少"),
    wrong: [
      {
        text: t("It becomes larger", "变大"),
        why: t("A larger pupil would let in more light, too much in sunshine.", "瞳孔变大会进入更多的光，在阳光下太刺眼。"),
      },
      {
        text: t("It changes the image to upright", "使像变成正立的"),
        why: t("The pupil controls only the amount of light.", "瞳孔只控制进光的多少。"),
      },
    ],
    reason: t(
      "Like a camera's aperture, the pupil **becomes smaller, letting in less light**.",
      "瞳孔像照相机的光圈，**变小，进入的光变少**。",
    ),
  },
  {
    q: t("What is the distance of clearest seeing for a normal eye?", "正常眼睛的明视距离约为多少？"),
    a: t("About 25 cm", "约 25 cm"),
    wrong: [
      { text: t("About 2.5 cm", "约 2.5 cm"), why: t("That is far too close to see anything comfortably.", "这太近了，根本看不舒服。") },
      { text: t("About 2.5 m", "约 2.5 m"), why: t("That is too far for reading.", "这对于阅读来说太远了。") },
    ],
    reason: t(
      "A normal eye reads most comfortably at **about 25 cm**, the distance of clearest seeing.",
      "正常眼睛看近处物体最清晰而又不易疲劳的距离**约为 25 cm**，叫做明视距离。",
    ),
  },
  {
    q: t(
      "Why do we not see the world upside down, though the image on the retina is inverted?",
      "视网膜上的像是倒立的，为什么我们看到的世界不是颠倒的？",
    ),
    a: t("The brain interprets the image the right way up", "大脑把它理解为正立的"),
    wrong: [
      {
        text: t("The lens forms an upright image", "晶状体成正立的像"),
        why: t("A convex lens forms an inverted real image.", "凸透镜成倒立的实像。"),
      },
      {
        text: t("A second lens turns it round", "还有一个透镜把它翻转过来"),
        why: t("There is no second lens; the brain does it.", "并没有第二个透镜，是大脑完成的。"),
      },
    ],
    reason: t(
      "The retina sends signals to the brain, and **the brain interprets the image the right way up**.",
      "视网膜把信号传给大脑，**大脑把它理解为正立的**。",
    ),
  },
  {
    q: t("In the eye-camera comparison, what corresponds to the camera's aperture?", "把眼睛与照相机比较，照相机的光圈相当于眼睛的什么？"),
    a: t("The pupil", "瞳孔"),
    wrong: [
      { text: t("The retina", "视网膜"), why: t("The retina is the film.", "视网膜相当于底片。") },
      { text: t("The crystalline lens", "晶状体"), why: t("The crystalline lens is the camera lens.", "晶状体相当于镜头。") },
    ],
    reason: t("**The pupil** opens and closes to control the light, as an aperture does.", "**瞳孔**像光圈一样开大缩小，控制进光量。"),
  },
  {
    q: t("What do the eye and a camera have in common?", "眼睛和照相机的共同点是什么？"),
    a: t("Both form an inverted, diminished, real image with a convex lens", "都用凸透镜成倒立、缩小的实像"),
    wrong: [
      {
        text: t("Both form an upright, virtual image", "都成正立的虚像"),
        why: t("Images on a retina or a sensor are real and inverted.", "成在视网膜或感光元件上的是倒立的实像。"),
      },
      {
        text: t("Both focus by moving the lens", "都靠移动镜头对焦"),
        why: t("The eye changes the shape of its lens instead.", "眼睛是改变晶状体的形状。"),
      },
    ],
    reason: t(
      "**Both form an inverted, diminished, real image with a convex lens**, the eye on its retina, the camera on its sensor.",
      "**两者都用凸透镜成倒立、缩小的实像**，眼睛成在视网膜上，照相机成在感光元件上。",
    ),
  },
];

const eyeAsCamera: KnowledgePointDef = {
  id: "the-eye-as-a-camera",
  title: t("The eye as a camera", "眼睛像照相机"),
  explanation: t(
    `The eye works like a camera. The **cornea** and **crystalline lens** act together as a convex lens; the **retina** acts as the film, receiving an inverted, diminished, real image; the **pupil** acts as the aperture, letting in more or less light. Unlike a camera, the eye focuses by changing the **thickness** of its lens: thicker for near objects, thinner for far ones. A normal eye reads most comfortably at about $25\\ \\mathrm{cm}$.

> **Watch out.** The image on the retina is inverted; the brain turns it the right way up.`,
    `眼睛像一架照相机。**角膜**和**晶状体**共同相当于凸透镜；**视网膜**相当于底片，上面成倒立、缩小的实像；**瞳孔**相当于光圈，控制进入眼睛的光的多少。与照相机不同，眼睛靠改变晶状体的**厚薄**来对焦：看近处时变厚，看远处时变薄。正常眼睛的明视距离约为 $25\\ \\mathrm{cm}$。

> **注意。** 视网膜上的像是倒立的，是大脑把它理解为正立的。`,
  ),
  generate: (rng) =>
    fromBank(rng, eyeFacts, t("Lens ↔ crystalline lens, film ↔ retina, aperture ↔ pupil.", "镜头↔晶状体，底片↔视网膜，光圈↔瞳孔。")),
};

const sightCats = {
  short: {
    name: t("short sight, corrected with a concave lens", "近视眼，用凹透镜矫正"),
    not: t(
      "Short sight: the lens is too strong, and images of distant objects fall in front of the retina.",
      "近视眼：晶状体太厚、会聚作用太强，远处物体的像落在视网膜前方。",
    ),
  },
  long: {
    name: t("long sight, corrected with a convex lens", "远视眼，用凸透镜矫正"),
    not: t(
      "Long sight: the lens is too weak, and images of near objects fall behind the retina.",
      "远视眼：晶状体太薄、会聚作用太弱，近处物体的像落在视网膜后方。",
    ),
  },
} as const;

const sightCases: readonly Case<keyof typeof sightCats>[] = [
  {
    q: t(
      "The image of a distant object falls in front of the retina. Which eye problem is it?",
      "远处物体的像落在视网膜前方。这是哪种眼睛？",
    ),
    k: "short",
    reason: t(
      "The eye converges too strongly: **short sight, corrected with a concave lens**.",
      "眼睛会聚作用太强：**近视眼，用凹透镜矫正**。",
    ),
  },
  {
    q: t("The image of a near object falls behind the retina. Which eye problem is it?", "近处物体的像落在视网膜后方。这是哪种眼睛？"),
    k: "long",
    reason: t(
      "The eye converges too weakly: **long sight, corrected with a convex lens**.",
      "眼睛会聚作用太弱：**远视眼，用凸透镜矫正**。",
    ),
  },
  {
    q: t(
      "A student cannot read the board from the back of the class but reads a book easily. Which eye problem is it?",
      "某同学坐在后排看不清黑板，看书却很清楚。这是哪种眼睛？",
    ),
    k: "short",
    reason: t("Distant things are blurred: **short sight, corrected with a concave lens**.", "看不清远处：**近视眼，用凹透镜矫正**。"),
  },
  {
    q: t(
      "A grandfather holds the newspaper at arm's length to read it. Which eye problem is it?",
      "爷爷把报纸拿得很远才能看清。这是哪种眼睛？",
    ),
    k: "long",
    reason: t("Near things are blurred: **long sight, corrected with a convex lens**.", "看不清近处：**远视眼，用凸透镜矫正**。"),
  },
  {
    q: t(
      "The crystalline lens has become too thick and cannot relax. Which eye problem results?",
      "晶状体变得太厚，不能调节变薄。会造成哪种眼睛？",
    ),
    k: "short",
    reason: t(
      "Too thick a lens converges too strongly: **short sight, corrected with a concave lens**.",
      "晶状体太厚，会聚作用太强：**近视眼，用凹透镜矫正**。",
    ),
  },
  {
    q: t(
      "The crystalline lens has become too thin and cannot thicken enough. Which eye problem results?",
      "晶状体太薄，不能调节变厚。会造成哪种眼睛？",
    ),
    k: "long",
    reason: t(
      "Too thin a lens converges too weakly: **long sight, corrected with a convex lens**.",
      "晶状体太薄，会聚作用太弱：**远视眼，用凸透镜矫正**。",
    ),
  },
  {
    q: t("A pair of glasses makes print look smaller. Whose eyes are they for?", "透过一副眼镜看字，字变小了。这副眼镜是给哪种眼睛配的？"),
    k: "short",
    reason: t(
      "Print looks smaller through a concave lens: **short sight, corrected with a concave lens**.",
      "透过凹透镜看字会变小：**近视眼，用凹透镜矫正**。",
    ),
  },
  {
    q: t(
      "A pair of glasses can focus sunlight to a bright spot. Whose eyes are they for?",
      "一副眼镜的镜片能把阳光会聚成亮点。这副眼镜是给哪种眼睛配的？",
    ),
    k: "long",
    reason: t("Converging lenses: **long sight, corrected with a convex lens**.", "会聚光的是凸透镜：**远视眼，用凸透镜矫正**。"),
  },
  {
    q: t("Long hours reading too close and playing on a phone can cause which eye problem?", "长时间近距离看书、玩手机容易造成哪种眼睛？"),
    k: "short",
    reason: t(
      "The lens stays thick and loses the ability to relax: **short sight, corrected with a concave lens**.",
      "晶状体长期处于变厚状态，难以恢复：**近视眼，用凹透镜矫正**。",
    ),
  },
  {
    q: t(
      "As people grow old, the lens hardens and they struggle to see things close up. Which eye problem is it?",
      "人老了晶状体变硬，看近处的东西很吃力。这是哪种眼睛？",
    ),
    k: "long",
    reason: t(
      "Near objects' images fall behind the retina: **long sight, corrected with a convex lens**, as in reading glasses.",
      "近处物体的像落在视网膜后方：**远视眼，用凸透镜矫正**，也就是老花镜。",
    ),
  },
  {
    q: t(
      "A lens is placed in front of an eye so that light spreads a little before entering, moving the image back onto the retina. Which eye problem does it correct?",
      "在眼睛前放一个透镜，使光进入眼睛前先略微发散，把像移回视网膜上。它矫正的是哪种眼睛？",
    ),
    k: "short",
    reason: t(
      "Diverging the light corrects too strong an eye: **short sight, corrected with a concave lens**.",
      "发散光可以矫正会聚太强的眼睛：**近视眼，用凹透镜矫正**。",
    ),
  },
  {
    q: t(
      "A lens is placed in front of an eye so that light converges a little before entering, moving the image forward onto the retina. Which eye problem does it correct?",
      "在眼睛前放一个透镜，使光进入眼睛前先略微会聚，把像前移到视网膜上。它矫正的是哪种眼睛？",
    ),
    k: "long",
    reason: t(
      "Converging the light helps too weak an eye: **long sight, corrected with a convex lens**.",
      "会聚光可以帮助会聚太弱的眼睛：**远视眼，用凸透镜矫正**。",
    ),
  },
];

const sightProblems: KnowledgePointDef = {
  id: "short-and-long-sight",
  title: t("Short and long sight", "近视眼和远视眼"),
  explanation: t(
    `In **short sight** (myopia) the eye's lens is too thick, converging light too strongly, so images of distant objects fall **in front of** the retina and look blurred. It is corrected with a **concave** lens, which spreads the light a little first.

In **long sight** (hyperopia) the lens is too thin, converging too weakly, so images of near objects fall **behind** the retina. It is corrected with a **convex** lens, which converges the light a little first.

> **Watch out.** Short-sighted people see near things well and far things poorly; long-sighted the reverse. Reading too close for too long is a common cause of short sight in young people.`,
    `**近视眼**的晶状体太厚，折光能力太强，远处物体的像落在视网膜**前方**，看起来模糊。用**凹透镜**矫正，使光先略微发散。

**远视眼**的晶状体太薄，折光能力太弱，近处物体的像落在视网膜**后方**。用**凸透镜**矫正，使光先略微会聚。

> **注意。** 近视眼看得清近处、看不清远处；远视眼正好相反。长时间近距离用眼是青少年近视的常见原因。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      sightCats,
      sightCases,
      t(
        "Too strong an eye, image in front, needs diverging; too weak, image behind, needs converging.",
        "会聚太强、像在前，用发散透镜；会聚太弱、像在后，用会聚透镜。",
      ),
    ),
};

/** eyeAndSight teaches the eye and correcting sight. */
export const eyeAndSight: TopicDef = {
  id: "the-eye-and-correcting-sight",
  title: t("The Eye and Correcting Sight", "眼睛和眼镜"),
  summary: t(
    "Compare the eye with a camera, and tell short sight from long sight and the lenses that correct them.",
    "把眼睛与照相机比较，区分近视眼和远视眼以及矫正它们的透镜。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["cameras-projectors-and-magnifiers"],
  encompasses: [],
  intro: t(
    `Your eye is a living camera: a convex lens in front, a screen of light-sensitive cells at the back, and a pupil that opens and closes with the light. Unlike a camera, it focuses by changing the shape of its lens.

When the lens converges light too strongly or too weakly, the image misses the retina and the world goes blurred. Glasses fix this with a lens of the opposite kind.

In this lesson we compare the eye with a camera and see how short and long sight are corrected.`,
    `眼睛是一架活的照相机：前面有一个凸透镜，后面有一层感光的细胞，瞳孔随光线的强弱开大缩小。与照相机不同，眼睛靠改变晶状体的形状来对焦。

当晶状体的会聚作用太强或太弱时，像就落不到视网膜上，看东西就模糊了。眼镜用一个相反作用的透镜来矫正。

这节课把眼睛与照相机比较，并了解怎样矫正近视眼和远视眼。`,
  ),
  knowledgePoints: [eyeAsCamera, sightProblems],
};

// Dispersion and colour

const colourFacts: readonly Situation[] = [
  {
    q: t(
      "Sunlight passes through a prism and spreads into a band of colours. What does this show?",
      "太阳光经过三棱镜后分解成一条彩色光带。这说明了什么？",
    ),
    a: t("White light is a mixture of many colours", "白光是由各种色光混合而成的"),
    wrong: [
      {
        text: t("The prism adds colour to the light", "三棱镜给光染上了颜色"),
        why: t("The colours were in the sunlight already; the prism separates them.", "颜色本来就在阳光里，三棱镜只是把它们分开。"),
      },
      {
        text: t("Sunlight is a single colour", "太阳光是单一颜色的光"),
        why: t("It splits into many colours, so it is a mixture.", "它能分解成多种色光，说明是混合光。"),
      },
    ],
    reason: t(
      "The prism bends each colour by a different amount and separates them: this is **dispersion**, and it shows that **white light is a mixture of many colours**.",
      "三棱镜对各种色光的偏折程度不同，把它们分开，这就是**光的色散**，说明**白光是由各种色光混合而成的**。",
    ),
  },
  {
    q: t("In what order do the colours of the spectrum appear?", "光谱中各种色光的排列顺序是什么？"),
    a: t("Red, orange, yellow, green, blue, indigo, violet", "红、橙、黄、绿、蓝、靛、紫"),
    wrong: [
      {
        text: t("Red, yellow, orange, green, violet, blue, indigo", "红、黄、橙、绿、紫、蓝、靛"),
        why: t("Orange lies between red and yellow, and violet is at the far end.", "橙在红与黄之间，紫在最末端。"),
      },
      {
        text: t("Red, green, blue, and nothing between", "只有红、绿、蓝，中间没有其他颜色"),
        why: t("The spectrum is a continuous band of colours.", "光谱是连续的彩色光带。"),
      },
    ],
    reason: t("The spectrum runs **red, orange, yellow, green, blue, indigo, violet**.", "光谱依次是**红、橙、黄、绿、蓝、靛、紫**。"),
  },
  {
    q: t("Which colour is bent most by a prism?", "经过三棱镜时，哪种色光偏折最大？"),
    a: t("Violet", "紫光"),
    wrong: [
      { text: t("Red", "红光"), why: t("Red is bent least, at the top of the spectrum.", "红光偏折最小，在光谱的一端。") },
      { text: t("Green", "绿光"), why: t("Green is in the middle.", "绿光在中间。") },
    ],
    reason: t(
      "Red light is bent least and **violet** most, which is why they lie at opposite ends of the spectrum.",
      "红光偏折最小，**紫光**偏折最大，所以它们位于光谱的两端。",
    ),
  },
  {
    q: t("What are the three primary colours of light?", "色光的三原色是什么？"),
    a: t("Red, green and blue", "红、绿、蓝"),
    wrong: [
      {
        text: t("Red, yellow and blue", "红、黄、蓝"),
        why: t("Those are the primary colours of paints, not of light.", "那是颜料的三原色，不是色光的三原色。"),
      },
      {
        text: t("Red, orange and yellow", "红、橙、黄"),
        why: t("These cannot be mixed to give green, blue or white.", "这几种光混合不出绿、蓝和白光。"),
      },
    ],
    reason: t(
      "**Red, green and blue** light mixed in different amounts give every other colour, and white when equal.",
      "**红、绿、蓝**三种色光按不同比例混合能产生各种颜色，等量混合得到白光。",
    ),
  },
  {
    q: t(
      "Red and green light shine on the same patch of a white wall. What colour does the patch look?",
      "红光和绿光照在白墙的同一块地方，那里看起来是什么颜色？",
    ),
    a: t("Yellow", "黄色"),
    wrong: [
      {
        text: t("Brown", "褐色"),
        why: t("Mixing paints can give brown; mixing light gives yellow.", "颜料混合可能得到褐色，色光混合得到黄色。"),
      },
      { text: t("Black", "黑色"), why: t("Adding light makes the patch brighter, not darker.", "光叠加只会更亮，不会变黑。") },
    ],
    reason: t("Mixing red and green light gives **yellow**.", "红光和绿光混合得到**黄光**。"),
  },
  {
    q: t(
      "Red, green and blue light shine equally on the same spot. What colour results?",
      "红、绿、蓝三种色光等量照在同一处，得到什么颜色？",
    ),
    a: t("White", "白色"),
    wrong: [
      { text: t("Black", "黑色"), why: t("Black is the absence of light; here light is added.", "黑色是没有光；这里是光的叠加。") },
      { text: t("Brown", "褐色"), why: t("Mixing light is not like mixing paint.", "色光混合与颜料混合不同。") },
    ],
    reason: t("Equal red, green and blue light combine to **white**.", "等量的红、绿、蓝光混合成**白光**。"),
  },
  {
    q: t("A rainbow appears after rain when the Sun is behind you. What causes it?", "雨后背对太阳时会看到彩虹。它是怎样形成的？"),
    a: t("Sunlight is dispersed by water droplets", "太阳光被小水滴色散"),
    wrong: [
      { text: t("The rain gives off coloured light", "雨滴自身发出彩色光"), why: t("Raindrops are not light sources.", "雨滴不是光源。") },
      {
        text: t("Sunlight travels in straight lines past the clouds", "阳光沿直线穿过云层"),
        why: t("Straight-line travel cannot separate colours.", "直线传播不能把颜色分开。"),
      },
    ],
    reason: t(
      "Each droplet acts as a small prism: **sunlight is dispersed by water droplets** into its colours.",
      "每个小水滴相当于一个小三棱镜：**太阳光被小水滴色散**成各种色光。",
    ),
  },
  {
    q: t(
      "Looking closely at a television screen with a magnifier, you see tiny dots of which colours?",
      "用放大镜仔细观察彩色电视机屏幕，会看到哪几种颜色的小点？",
    ),
    a: t("Red, green and blue", "红、绿、蓝"),
    wrong: [
      {
        text: t("Red, yellow and blue", "红、黄、蓝"),
        why: t("A screen mixes light, so it uses the primaries of light.", "屏幕混合的是色光，用的是色光三原色。"),
      },
      {
        text: t("All seven colours of the rainbow", "彩虹的七种颜色"),
        why: t("Three primaries are enough to make every colour.", "三原色就能混合出各种颜色。"),
      },
    ],
    reason: t(
      "A colour screen builds every colour from tiny dots of the light primaries, **red, green and blue**.",
      "彩色屏幕用色光三原色**红、绿、蓝**的小点组合出各种颜色。",
    ),
  },
  {
    q: t(
      "Who first split sunlight with a prism and showed it is a mixture of colours?",
      "谁最早用三棱镜分解太阳光，证明它是由各种色光组成的？",
    ),
    a: t("Isaac Newton", "牛顿"),
    wrong: [
      {
        text: t("Galileo Galilei", "伽利略"),
        why: t("Galileo is known for the telescope and motion, not for dispersion.", "伽利略以望远镜和运动研究著称，而不是色散。"),
      },
      { text: t("Albert Einstein", "爱因斯坦"), why: t("Einstein lived two centuries later.", "爱因斯坦生活在两百年以后。") },
    ],
    reason: t(
      "In 1666 **Isaac Newton** split sunlight with a prism and recombined the colours into white.",
      "1666 年，**牛顿**用三棱镜分解了太阳光，又把各种色光合成为白光。",
    ),
  },
  {
    q: t(
      "The spectrum from a prism is caught on a screen and passed through a second, upturned prism. What comes out?",
      "把三棱镜得到的彩色光带再通过一个倒置的三棱镜，会得到什么？",
    ),
    a: t("White light again", "又得到白光"),
    wrong: [
      {
        text: t("An even wider band of colours", "更宽的彩色光带"),
        why: t("The second prism bends the colours back together.", "第二个三棱镜把各色光重新偏折到一起。"),
      },
      { text: t("No light at all", "没有光"), why: t("The prism lets the light through.", "三棱镜让光透过。") },
    ],
    reason: t(
      "The upturned prism bends each colour back by the same amount, so they recombine into **white light again**.",
      "倒置的三棱镜把各色光以同样的程度偏折回来，重新合成**白光**。",
    ),
  },
];

const dispersionKp: KnowledgePointDef = {
  id: "dispersion-and-primary-colours",
  title: t("Dispersion and the primary colours", "光的色散和色光的三原色"),
  explanation: t(
    `White sunlight passing through a prism spreads into a band of colours, the **spectrum**: red, orange, yellow, green, blue, indigo, violet. This is **dispersion**: the prism bends each colour by a different amount, red least and violet most. So white light is a mixture of colours, as Newton showed.

The **primary colours of light** are **red, green and blue**: mixed in different amounts they give every colour, and together white. A colour screen is made of tiny red, green and blue dots.

> **Watch out.** The primaries of light are red, green, blue; those of paint are different. Mixing light adds brightness, so red and green light make yellow.`,
    `白色的太阳光通过三棱镜后，分解成红、橙、黄、绿、蓝、靛、紫的彩色光带，叫做**光谱**。这就是**光的色散**：三棱镜对各种色光的偏折程度不同，红光最小，紫光最大。所以白光是由各种色光混合而成的，这是牛顿发现的。

**色光的三原色**是**红、绿、蓝**：按不同比例混合，能产生各种颜色的光，等量混合得到白光。彩色电视机屏幕就是由红、绿、蓝三种颜色的小点组成的。

> **注意。** 色光的三原色是红、绿、蓝，颜料的三原色与此不同。色光混合是光的叠加，所以红光和绿光混合成黄光。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      colourFacts,
      t("White light is a mixture; the primaries of light are red, green and blue.", "白光是复色光；色光的三原色是红、绿、蓝。"),
    ),
};

type Hue = "white" | "red" | "green" | "blue" | "black";

const hueText: Record<Hue, Text> = {
  white: t("white", "白色"),
  red: t("red", "红色"),
  green: t("green", "绿色"),
  blue: t("blue", "蓝色"),
  black: t("black", "黑色"),
};

const objects: readonly { what: Text; hue: Hue }[] = [
  { what: t("a white shirt", "白衬衫"), hue: "white" },
  { what: t("a red apple", "红苹果"), hue: "red" },
  { what: t("a green leaf", "绿叶"), hue: "green" },
  { what: t("a blue cap", "蓝帽子"), hue: "blue" },
  { what: t("a red flag", "红旗"), hue: "red" },
  { what: t("a sheet of white paper", "一张白纸"), hue: "white" },
  { what: t("a black umbrella", "黑雨伞"), hue: "black" },
  { what: t("a blue skirt", "蓝裙子"), hue: "blue" },
];

const lights: readonly Exclude<Hue, "black">[] = ["red", "green", "blue", "white"];

const seen = (obj: Hue, light: Exclude<Hue, "black">): Hue => {
  if (obj === "black") return "black";
  if (obj === "white") return light;
  if (light === "white") return obj;
  return obj === light ? obj : "black";
};

const objectColour: KnowledgePointDef = {
  id: "colour-of-an-object-in-coloured-light",
  title: t("Colours of objects", "物体的颜色"),
  explanation: t(
    `An opaque object's colour is the colour of light it **reflects**; it absorbs the rest. A red apple reflects red light and absorbs the others; a white object reflects all colours; a black object absorbs them all. So in coloured light:

- a white object looks the colour of the light;
- a coloured object looks its own colour in light of that colour, or in white light;
- in light of another colour it has nothing to reflect and looks **black**.

A transparent object's colour is the colour of light it lets through.

> **Watch out.** An object cannot reflect a colour that is not in the light falling on it: a red shirt on a stage lit green looks black, not red.`,
    `不透明物体的颜色是由它**反射**的色光决定的，其余的色光被吸收。红苹果反射红光，吸收其他色光；白色物体反射所有色光；黑色物体吸收所有色光。所以在色光下：

- 白色物体呈现照射光的颜色；
- 有色物体在同色光或白光下呈现自身的颜色；
- 在其他颜色的光下，它没有可反射的光，看起来是**黑色**。

透明物体的颜色是由它透过的色光决定的。

> **注意。** 物体不能反射照射光中没有的颜色：舞台上用绿光照射红衣服，衣服看起来是黑色，而不是红色。`,
  ),
  generate(rng) {
    const [o, light] = rng.cycle(objects.flatMap((ob) => lights.map((l) => [ob, l] as const)).filter((_, i) => i % 3 !== 2));
    const answer = seen(o.hue, light);
    const keys: Hue[] = ["white", "red", "green", "blue", "black"];
    return choiceProblem(rng, {
      prompt: t(
        `In a dark room, ${o.what.en} is lit only by ${light === "white" ? "white" : `${light}`} light. What colour does it look?`,
        `在暗室里，只用${hueText[light]["zh-CN"]}光照射${o.what["zh-CN"]}，它看起来是什么颜色？`,
      ),
      correct: hueText[answer],
      wrong: keys
        .filter((k) => k !== answer)
        .map((k) => ({
          text: hueText[k],
          why:
            k === o.hue
              ? t(
                  `It looks ${o.hue} only when ${o.hue === "white" ? "white" : o.hue} light falls on it; here the light is ${light}.`,
                  `只有${o.hue === "white" ? "白" : hueText[o.hue]["zh-CN"].replace("色", "")}光照射时它才呈现${hueText[o.hue]["zh-CN"]}，这里是${hueText[light]["zh-CN"].replace("色", "")}光。`,
                )
              : t(
                  `It reflects only ${o.hue === "white" ? "every colour of light" : o.hue === "black" ? "no light" : `${o.hue} light`}, and the light falling on it is ${light}.`,
                  `它只反射${o.hue === "white" ? "各种色光" : o.hue === "black" ? "（不反射任何色光）" : `${hueText[o.hue]["zh-CN"].replace("色", "")}光`}，而照射它的是${hueText[light]["zh-CN"].replace("色", "")}光。`,
                ),
        })),
      order: keys.map((k) => hueText[k]),
      solution: withCheck(
        t(
          `${cap(o.what.en)} ${o.hue === "white" ? "reflects light of every colour" : o.hue === "black" ? "absorbs light of every colour" : `reflects only ${o.hue} light and absorbs the rest`}. The light falling on it is ${light}, so it ${answer === "black" ? "reflects nothing and looks **black**" : `reflects ${answer === "white" ? "all of it" : `${answer} light`} and looks **${answer}**`}.`,
          `${o.what["zh-CN"]}${o.hue === "white" ? "反射各种色光" : o.hue === "black" ? "吸收各种色光" : `只反射${hueText[o.hue]["zh-CN"].replace("色", "")}光，吸收其他色光`}。照射它的是${hueText[light]["zh-CN"].replace("色", "")}光，所以它${answer === "black" ? "没有光可以反射，看起来是**黑色**" : `反射${answer === "white" ? "全部的光" : `${hueText[answer]["zh-CN"].replace("色", "")}光`}，看起来是**${hueText[answer]["zh-CN"]}**`}。`,
        ),
        t("An object can only send back colours that are in the light falling on it. ✓", "物体只能反射照射光中含有的颜色。✓"),
      ),
    });
  },
};

/** dispersionAndColour teaches dispersion, the primary colours of light and the colours of objects. */
export const dispersionAndColour: TopicDef = {
  id: "dispersion-and-colour",
  title: t("Dispersion and Colour", "光的色散"),
  summary: t(
    "Explain dispersion and the spectrum, mix the primary colours of light, and find the colour of an object in coloured light.",
    "解释光的色散和光谱，混合色光的三原色，并判断物体在色光下的颜色。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["refraction"],
  encompasses: [],
  intro: t(
    `Shine sunlight through a glass prism and a rainbow of colours spreads across the wall. Newton showed that the prism adds nothing: white light is itself a mixture of colours, and the prism separates them by bending each a different amount.

Three colours of light, red, green and blue, can be mixed to make all the others. And the colour of an object is simply the light it reflects, which is why a red shirt looks black under green stage lights.

In this lesson we explain dispersion, mix colours of light, and work out the colours of objects.`,
    `让太阳光穿过玻璃三棱镜，墙上会出现一条彩色光带。牛顿证明了三棱镜并没有添加任何东西：白光本身就是各种色光的混合，三棱镜对各种色光的偏折程度不同，把它们分开了。

红、绿、蓝三种色光可以混合出其他各种颜色。物体的颜色就是它反射的光的颜色，所以在绿色舞台灯下，红衣服看起来是黑色的。

这节课解释光的色散，混合色光，并判断物体的颜色。`,
  ),
  knowledgePoints: [dispersionKp, objectColour],
};

// Invisible light

const invisibleCats = {
  infrared: {
    name: t("infrared", "红外线"),
    not: t(
      "Infrared lies beyond red: it is given off by warm bodies and has a strong heating effect.",
      "红外线在红光之外：一切物体都在辐射，热效应强。",
    ),
  },
  ultraviolet: {
    name: t("ultraviolet", "紫外线"),
    not: t(
      "Ultraviolet lies beyond violet: it makes some substances glow, kills germs and tans the skin.",
      "紫外线在紫光之外：能使荧光物质发光、杀菌、使皮肤变黑。",
    ),
  },
} as const;

const invisibleCases: readonly Case<keyof typeof invisibleCats>[] = [
  {
    q: t(
      "A TV remote control sends signals to the television. Which invisible light does it use?",
      "电视机遥控器向电视机发出信号。它利用的是哪种不可见光？",
    ),
    k: "infrared",
    reason: t("The remote flashes **infrared**.", "遥控器发出的是**红外线**。"),
  },
  {
    q: t(
      "Hospitals sterilise rooms with special lamps that kill germs. Which invisible light do they use?",
      "医院用能杀菌的特殊灯给病房消毒。它利用的是哪种不可见光？",
    ),
    k: "ultraviolet",
    reason: t("Germ-killing lamps use **ultraviolet**.", "杀菌灯利用的是**紫外线**。"),
  },
  {
    q: t(
      "Night-vision cameras see people in the dark by the warmth of their bodies. Which invisible light do they detect?",
      "夜视仪靠人体的温热在黑暗中发现人。它探测的是哪种不可见光？",
    ),
    k: "infrared",
    reason: t("Warm bodies give off **infrared**.", "温暖的物体辐射**红外线**。"),
  },
  {
    q: t(
      "A shop checks banknotes under a lamp that makes hidden marks glow. Which invisible light does it use?",
      "商店用能使隐藏标记发光的灯验钞。它利用的是哪种不可见光？",
    ),
    k: "ultraviolet",
    reason: t("Ultraviolet makes fluorescent ink glow: **ultraviolet**.", "紫外线能使荧光物质发光：**紫外线**。"),
  },
  {
    q: t(
      "An ear thermometer reads body temperature in a second without touching the skin deeply. Which invisible light does it detect?",
      "耳温枪一秒钟就能测出体温。它探测的是哪种不可见光？",
    ),
    k: "infrared",
    reason: t("It measures the **infrared** the body gives off.", "它测量人体辐射的**红外线**。"),
  },
  {
    q: t(
      "Sunlight helps the skin make vitamin D, which helps absorb calcium. Which invisible light does this?",
      "阳光能促使人体合成维生素 D，帮助吸收钙。起作用的是哪种不可见光？",
    ),
    k: "ultraviolet",
    reason: t("A little **ultraviolet** helps the body make vitamin D.", "适量的**紫外线**能促使人体合成维生素 D。"),
  },
  {
    q: t(
      "A heater lamp in a bathroom warms you without heating the air much. Which invisible light does it mainly give out?",
      "浴室里的取暖灯不怎么加热空气就能使人感到暖和。它主要发出的是哪种不可见光？",
    ),
    k: "infrared",
    reason: t("Its heating effect comes from **infrared**.", "它的热效应来自**红外线**。"),
  },
  {
    q: t(
      "Too much sunshine causes sunburn and can lead to skin cancer. Which invisible light is to blame?",
      "过度日晒会晒伤皮肤，甚至引起皮肤癌。罪魁祸首是哪种不可见光？",
    ),
    k: "ultraviolet",
    reason: t("Too much **ultraviolet** harms the skin.", "过量的**紫外线**会伤害皮肤。"),
  },
  {
    q: t(
      "The ozone layer high in the atmosphere protects life on the Earth by absorbing which invisible light from the Sun?",
      "高空的臭氧层吸收太阳的哪种不可见光，从而保护地球上的生命？",
    ),
    k: "ultraviolet",
    reason: t("Ozone absorbs most of the Sun's **ultraviolet**.", "臭氧层吸收了太阳的大部分**紫外线**。"),
  },
  {
    q: t(
      "Satellites map forest fires and the warmth of crops from space. Which invisible light do their sensors detect?",
      "卫星从太空监测森林火灾和农作物的温度。它们的传感器探测的是哪种不可见光？",
    ),
    k: "infrared",
    reason: t("Hotter regions give off more **infrared**.", "温度越高的地方辐射的**红外线**越多。"),
  },
  {
    q: t(
      "A thermometer placed just beyond the red end of the spectrum from a prism warms up fastest. Which invisible light reaches it?",
      "温度计放在三棱镜光谱的红光外侧，示数升高得最快。照到它的是哪种不可见光？",
    ),
    k: "infrared",
    reason: t("Beyond red lies **infrared**, with a strong heating effect.", "红光外侧是**红外线**，热效应强。"),
  },
  {
    q: t(
      "A fluorescent card placed just beyond the violet end of the spectrum begins to glow. Which invisible light reaches it?",
      "荧光纸放在光谱的紫光外侧开始发光。照到它的是哪种不可见光？",
    ),
    k: "ultraviolet",
    reason: t("Beyond violet lies **ultraviolet**, which makes fluorescent substances glow.", "紫光外侧是**紫外线**，能使荧光物质发光。"),
  },
];

const infraredOrUltraviolet: KnowledgePointDef = {
  id: "infrared-or-ultraviolet",
  title: t("Infrared or ultraviolet", "红外线还是紫外线"),
  explanation: t(
    `Beyond the two ends of the visible spectrum lie kinds of light our eyes cannot see.

- **Infrared**, beyond red, is given off by every body, more strongly the hotter it is, and has a strong **heating effect**. It is used in remote controls, night-vision cameras, ear thermometers, heaters and satellite sensing.
- **Ultraviolet**, beyond violet, makes **fluorescent** substances glow, **kills germs**, and helps the body make vitamin D; too much harms the skin and eyes. The ozone layer absorbs most of the Sun's ultraviolet.

> **Watch out.** Neither can be seen: the red glow of a heater or the violet of a germ lamp is visible light given off alongside.`,
    `在可见光谱两端之外，还有人眼看不见的光。

- **红外线**在红光之外，一切物体都在辐射红外线，温度越高辐射越强，它的**热效应**很强。遥控器、夜视仪、耳温枪、取暖器和卫星遥感都利用红外线。
- **紫外线**在紫光之外，能使**荧光物质**发光，能**杀菌**，适量照射能促使人体合成维生素 D；过量照射会伤害皮肤和眼睛。臭氧层吸收了太阳的大部分紫外线。

> **注意。** 两者都看不见：取暖灯的红光、杀菌灯的紫光，是同时发出的可见光。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      invisibleCats,
      invisibleCases,
      t(
        "Heat and warmth point to infrared; glowing, germ-killing and sunburn point to ultraviolet.",
        "热和温度对应红外线；荧光、杀菌和晒伤对应紫外线。",
      ),
    ),
};

const invisibleFacts: readonly Situation[] = [
  {
    q: t("Which bodies give off infrared?", "哪些物体在辐射红外线？"),
    a: t("All bodies, more strongly the hotter they are", "一切物体，温度越高辐射越强"),
    wrong: [
      {
        text: t("Only very hot bodies such as fires", "只有火焰等很热的物体"),
        why: t("Even ice gives off some infrared.", "即使是冰，也在辐射红外线。"),
      },
      { text: t("Only the Sun", "只有太阳"), why: t("People, animals and buildings give it off too.", "人、动物和建筑物也在辐射红外线。") },
    ],
    reason: t(
      "**All bodies give off infrared, more strongly the hotter they are**; that is how thermal cameras find people.",
      "**一切物体都在辐射红外线，温度越高辐射越强**；红外热像仪就是这样发现人的。",
    ),
  },
  {
    q: t("Why do welders wear dark masks?", "为什么电焊工人要戴面罩？"),
    a: t("To protect their eyes and skin from strong ultraviolet", "防止强烈的紫外线伤害眼睛和皮肤"),
    wrong: [
      {
        text: t("To keep warm", "为了保暖"),
        why: t("The arc is hot enough; the danger is ultraviolet.", "电弧已经够热了，危险来自紫外线。"),
      },
      {
        text: t("To see infrared", "为了看到红外线"),
        why: t("The mask blocks harmful light; it does not make infrared visible.", "面罩是阻挡有害的光，并不能使人看到红外线。"),
      },
    ],
    reason: t(
      "A welding arc gives off strong ultraviolet: the mask is worn **to protect their eyes and skin from strong ultraviolet**.",
      "电焊的电弧发出强烈的紫外线：戴面罩是**防止强烈的紫外线伤害眼睛和皮肤**。",
    ),
  },
  {
    q: t("Where in the spectrum from a prism was infrared discovered?", "红外线是在三棱镜光谱的什么位置被发现的？"),
    a: t("Just beyond the red end, where a thermometer rose fastest", "红光外侧，温度计示数升高最快的地方"),
    wrong: [
      { text: t("Just beyond the violet end", "紫光外侧"), why: t("That is where ultraviolet lies.", "紫光外侧是紫外线。") },
      { text: t("In the middle, at green", "中间的绿光处"), why: t("Green light is visible.", "绿光是可见光。") },
    ],
    reason: t(
      "Herschel found a thermometer warmed most **just beyond the red end, where a thermometer rose fastest**, where no light could be seen.",
      "赫歇尔发现，在看不见光的**红光外侧，温度计示数升高最快**。",
    ),
  },
  {
    q: t(
      "Why should people not stay out in strong sunshine for a long time without protection?",
      "为什么人们不宜在强烈的阳光下长时间暴晒？",
    ),
    a: t("Too much ultraviolet can burn the skin", "过量的紫外线会晒伤皮肤"),
    wrong: [
      {
        text: t("Infrared turns the skin blue", "红外线会使皮肤变蓝"),
        why: t("Infrared warms; the harm to the skin is from ultraviolet.", "红外线使人感到热，伤害皮肤的是紫外线。"),
      },
      {
        text: t("Visible light damages the bones", "可见光会损伤骨骼"),
        why: t("Sunlight in moderation helps the bones through vitamin D.", "适量的阳光通过维生素 D 有益骨骼。"),
      },
    ],
    reason: t(
      "A little ultraviolet is healthy, but **too much ultraviolet can burn the skin** and harm the eyes.",
      "适量的紫外线有益健康，但**过量的紫外线会晒伤皮肤**，伤害眼睛。",
    ),
  },
  {
    q: t("A remote control still works when pointed at a wall rather than the TV. Why?", "遥控器对着墙按，也能控制电视机。这是为什么？"),
    a: t("Infrared is reflected by the wall, like visible light", "红外线被墙壁反射，与可见光一样"),
    wrong: [
      {
        text: t("Infrared passes through walls", "红外线能穿过墙壁"),
        why: t("The signal reaches the TV from the wall, by reflection.", "信号是被墙壁反射到电视机的。"),
      },
      { text: t("The remote uses sound", "遥控器用的是声音"), why: t("A TV remote uses infrared.", "电视遥控器用的是红外线。") },
    ],
    reason: t(
      "Invisible light obeys the same laws as visible light: **infrared is reflected by the wall, like visible light**.",
      "不可见光与可见光遵循同样的规律：**红外线被墙壁反射，与可见光一样**。",
    ),
  },
  {
    q: t(
      'Why do clothes washed with some detergents glow under a disco\'s "black light"?',
      '为什么用某些洗衣粉洗过的衣服在舞厅的"紫光灯"下会发光？',
    ),
    a: t("Ultraviolet makes fluorescent substances in them glow", "紫外线使其中的荧光物质发光"),
    wrong: [
      {
        text: t("Infrared heats the clothes until they glow", "红外线把衣服加热到发光"),
        why: t("The clothes stay cool; this is fluorescence.", "衣服并不热，这是荧光现象。"),
      },
      { text: t("The clothes are light sources", "衣服本身是光源"), why: t("They glow only under the lamp.", "它们只在灯下才发光。") },
    ],
    reason: t(
      "The lamp gives off ultraviolet, and **ultraviolet makes fluorescent substances in them glow**.",
      "灯发出紫外线，**紫外线使其中的荧光物质发光**。",
    ),
  },
  {
    q: t("Can infrared and ultraviolet travel through a vacuum?", "红外线和紫外线能在真空中传播吗？"),
    a: t("Yes, like visible light", "能，与可见光一样"),
    wrong: [
      {
        text: t("No, they need air", "不能，它们需要空气"),
        why: t("Both reach us from the Sun across space.", "两者都从太阳穿过太空到达我们这里。"),
      },
      { text: t("Only infrared can", "只有红外线能"), why: t("Ultraviolet from the Sun crosses space too.", "太阳的紫外线也穿过了太空。") },
    ],
    reason: t(
      "Both are kinds of light and reach us from the Sun: **yes, like visible light**.",
      "两者都是光，都从太阳传到地球：**能，与可见光一样**。",
    ),
  },
  {
    q: t(
      "Why do security cameras at night use infrared lamps rather than bright white ones?",
      "为什么夜间监控摄像头用红外灯照明，而不用明亮的白灯？",
    ),
    a: t("Infrared lights up the scene without dazzling people", "红外线能照亮场景又不会使人感到刺眼"),
    wrong: [
      {
        text: t("Infrared travels faster than white light", "红外线比白光传播得快"),
        why: t("All light travels at the same speed in a vacuum.", "在真空中各种光的速度相同。"),
      },
      {
        text: t("Infrared kills germs on the lens", "红外线能杀死镜头上的细菌"),
        why: t("Germ-killing is ultraviolet's job.", "杀菌是紫外线的作用。"),
      },
    ],
    reason: t(
      "The camera can detect infrared that our eyes cannot: **infrared lights up the scene without dazzling people**.",
      "摄像头能感知人眼看不见的红外线：**红外线能照亮场景又不会使人感到刺眼**。",
    ),
  },
  {
    q: t("Where in the spectrum from a prism does ultraviolet lie?", "紫外线在三棱镜光谱的什么位置？"),
    a: t("Just beyond the violet end", "紫光外侧"),
    wrong: [
      { text: t("Just beyond the red end", "红光外侧"), why: t("That is infrared.", "那是红外线。") },
      { text: t("Between blue and violet", "蓝光和紫光之间"), why: t("That is indigo, visible light.", "那是靛光，是可见光。") },
    ],
    reason: t('"Ultra" means beyond: ultraviolet lies **just beyond the violet end**.', '"紫外"即紫光之外：紫外线在**紫光外侧**。'),
  },
  {
    q: t("Why is snow on high mountains especially dangerous for the eyes?", "为什么高山上的积雪对眼睛特别危险？"),
    a: t("Strong ultraviolet is reflected from the snow", "积雪反射强烈的紫外线"),
    wrong: [
      {
        text: t("Snow gives off infrared that freezes the eyes", "积雪辐射的红外线会冻伤眼睛"),
        why: t("Infrared does not freeze anything; the harm is ultraviolet.", "红外线不会冻伤眼睛，伤害来自紫外线。"),
      },
      { text: t("Snow is a light source", "积雪是光源"), why: t("Snow only reflects sunlight.", "积雪只是反射阳光。") },
    ],
    reason: t(
      "High up, less ultraviolet is absorbed by the air, and **strong ultraviolet is reflected from the snow** into the eyes, causing snow blindness.",
      "高山上空气吸收的紫外线较少，**积雪反射强烈的紫外线**进入眼睛，可能造成雪盲。",
    ),
  },
];

const invisibleFactsKp: KnowledgePointDef = {
  id: "properties-of-invisible-light",
  title: t("Properties of invisible light", "不可见光的特点"),
  explanation: t(
    `Infrared and ultraviolet are light, though invisible: they travel through a vacuum, in straight lines, and are reflected and refracted like visible light. Infrared was found by Herschel just beyond the red end of the spectrum, where a thermometer warmed fastest; ultraviolet lies beyond the violet end and makes fluorescent substances glow.

> **Watch out.** Moderate ultraviolet is healthy, but strong ultraviolet, from the high-mountain Sun, snow or a welding arc, harms the eyes and skin.`,
    `红外线和紫外线虽然看不见，但它们也是光：能在真空中传播，沿直线传播，也能发生反射和折射。赫歇尔在光谱红光外侧发现温度计示数升高最快，由此发现了红外线；紫外线在紫光外侧，能使荧光物质发光。

> **注意。** 适量的紫外线有益健康，但高山上的阳光、积雪的反射、电焊弧光中强烈的紫外线会伤害眼睛和皮肤。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      invisibleFacts,
      t(
        "Infrared and ultraviolet behave as light: they travel, reflect and refract like it.",
        "红外线和紫外线遵循光的规律：能传播、反射和折射。",
      ),
    ),
};

/** invisibleLight teaches infrared and ultraviolet. */
export const invisibleLight: TopicDef = {
  id: "invisible-light",
  title: t("Invisible Light", "看不见的光"),
  summary: t(
    "Tell the uses and effects of infrared from those of ultraviolet, and explain how both behave as light.",
    "区分红外线和紫外线的应用和作用，并解释它们都遵循光的规律。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["dispersion-and-colour"],
  encompasses: [],
  intro: t(
    `The rainbow of a prism does not end where our eyes stop seeing. Beyond the red lies **infrared**, which warms whatever it falls on; beyond the violet lies **ultraviolet**, which makes some substances glow and can kill germs.

We use both every day: infrared in remote controls and night-vision cameras, ultraviolet to check banknotes and sterilise hospital rooms. Too much ultraviolet, though, burns the skin.

In this lesson we tell infrared from ultraviolet by their effects and uses.`,
    `三棱镜分出的彩色光带，并不在我们眼睛看不见的地方结束。红光之外是**红外线**，它能使照到的物体变热；紫光之外是**紫外线**，它能使某些物质发光，还能杀菌。

我们每天都在使用它们：遥控器和夜视仪用红外线，验钞和医院消毒用紫外线。不过，过量的紫外线会晒伤皮肤。

这节课根据作用和应用区分红外线和紫外线。`,
  ),
  knowledgePoints: [infraredOrUltraviolet, invisibleFactsKp],
};
