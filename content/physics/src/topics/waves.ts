import type { KnowledgePointDef, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, decimal, type GraphMark, graph, qty, quantityProblem, show } from "@ga/subject-physics";

const twoPi = 2 * Math.PI;

/** Fact is a question with one right answer, its wrong options and why the answer holds. */
interface Fact {
  readonly q: Text;
  readonly a: Text;
  readonly wrong: readonly Text[];
  readonly why: Text;
}

/** factProblem asks one fact as a choice, every wrong option explained by the fact's reason. */
function factProblem(rng: Rng, f: Fact, check: Text) {
  return choiceProblem(rng, {
    prompt: f.q,
    correct: f.a,
    wrong: f.wrong.map((text) => ({ text, why: f.why })),
    solution: t(
      `${f.why.en} So the answer is **${f.a.en}**.

**Check.** ${check.en} ✓`,
      `${f.why["zh-CN"]}所以答案是**${f.a["zh-CN"]}**。

**检验。** ${check["zh-CN"]}✓`,
    ),
  });
}

// ---------------------------------------------------------------- wave properties

/** media are waves and whether the particles of their medium move across or along the direction of travel. */
const media: readonly { en: string; zh: string; transverse: boolean }[] = [
  { en: "a wave sent along a stretched rope by shaking one end up and down", zh: "上下抖动绷紧的绳子一端，沿绳传播的波", transverse: true },
  { en: "sound travelling through air", zh: "在空气中传播的声音", transverse: false },
  {
    en: "a wave on a long spring whose end is pushed and pulled along its length",
    zh: "沿长弹簧的方向来回推拉其一端，在弹簧上形成的波",
    transverse: false,
  },
  { en: "a wave on a long spring whose end is shaken from side to side", zh: "左右抖动长弹簧的一端，在弹簧上形成的波", transverse: true },
  { en: "a wave on a plucked guitar string", zh: "拨动的吉他弦上的波", transverse: true },
  { en: "ultrasound travelling through the body in a scan", zh: "B 超检查时在人体中传播的超声波", transverse: false },
  { en: "the primary (P) waves of an earthquake", zh: "地震的纵波（P 波）", transverse: false },
  { en: "the secondary (S) waves of an earthquake", zh: "地震的横波（S 波）", transverse: true },
  { en: "sound travelling along a steel rail", zh: "沿钢轨传播的声音", transverse: false },
  {
    en: 'a "Mexican wave" around a stadium, each spectator standing up and sitting down',
    zh: "体育场里观众依次起立、坐下形成的人浪",
    transverse: true,
  },
  { en: "sound travelling through water to a diver", zh: "在水中传向潜水员的声音", transverse: false },
];

const transverseOrLongitudinal: KnowledgePointDef = {
  id: "transverse-or-longitudinal",
  title: t("Transverse and longitudinal waves", "横波与纵波"),
  explanation: t(
    `A mechanical wave is a disturbance passed on through a medium: each particle oscillates about its rest position and sets its neighbour oscillating a moment later. There are two kinds:

- in a **transverse** wave the particles oscillate **at right angles** to the direction the wave travels, as on a rope shaken up and down; it has **crests** and **troughs**;
- in a **longitudinal** wave they oscillate **along** that direction, as in sound; it has **compressions**, where the particles crowd together, and **rarefactions**, where they spread apart.

> **Watch out.** In both kinds the particles only oscillate about their rest positions; they do not travel along with the wave. What travels is the pattern, and the energy.`,
    `机械波是在介质中传递的扰动：每个质点在自己的平衡位置附近振动，并带动相邻的质点稍晚一些振动起来。机械波分为两类：

- **横波**中质点的振动方向与波的传播方向**垂直**，如上下抖动的绳子上的波；横波有**波峰**和**波谷**；
- **纵波**中质点的振动方向与波的传播方向**在同一直线上**，如声波；纵波有质点密集的**密部**和质点稀疏的**疏部**。

> **注意。** 两种波中，质点都只在平衡位置附近振动，并不随波迁移。传播出去的是振动的形式和能量。`,
  ),
  generate(rng) {
    const m = rng.cycle(media);
    const across = t("at right angles to it: a transverse wave", "与传播方向垂直：横波");
    const along = t("back and forth along it: a longitudinal wave", "沿传播方向来回振动：纵波");
    const carried = t("they travel along with the wave and do not come back", "随波一起向前移动，不再回来");
    const correct = m.transverse ? across : along;
    const other = m.transverse ? along : across;
    return choiceProblem(rng, {
      prompt: t(
        `In ${m.en}, how do the particles of the medium move compared with the direction the wave travels?`,
        `在${m.zh}中，介质的质点相对于波的传播方向怎样运动？`,
      ),
      correct,
      wrong: [
        {
          text: other,
          why: m.transverse
            ? t("Here the particles are displaced sideways, across the direction of travel.", "这里质点偏离平衡位置的方向与传播方向垂直。")
            : t(
                "Here the particles are pushed together and pulled apart along the direction of travel.",
                "这里质点沿传播方向被挤紧又拉开。",
              ),
        },
        {
          text: carried,
          why: t(
            "The particles of a medium only oscillate about their rest positions; the wave carries energy, not matter.",
            "介质的质点只在平衡位置附近振动；波传递的是能量，而不是物质。",
          ),
        },
      ],
      solution: m.transverse
        ? t(
            `In ${m.en} each part of the medium moves to and fro across the direction the disturbance travels, so the wave is **transverse**.

**Check.** A transverse wave has crests and troughs to the side of the line of travel, as this one does. ✓`,
            `在${m.zh}中，介质的各部分沿垂直于扰动传播方向的方向来回振动，所以是**横波**。

**检验。** 横波在传播方向的两侧形成波峰和波谷，这里的波正是如此。✓`,
          )
        : t(
            `In ${m.en} each part of the medium is pushed forward and pulled back along the line the disturbance travels, so the wave is **longitudinal**.

**Check.** A longitudinal wave is a train of compressions and rarefactions moving along the line of travel, as this one is. ✓`,
            `在${m.zh}中，介质的各部分沿扰动传播的直线被向前推、向后拉，所以是**纵波**。

**检验。** 纵波是沿传播方向移动的一连串密部和疏部，这里的波正是如此。✓`,
          ),
    });
  },
};

const wavelengthFromDistance: KnowledgePointDef = {
  id: "wavelength-from-a-distance",
  title: t("Measuring a wavelength", "测量波长"),
  explanation: t(
    `The **wavelength** $\\lambda$ is the distance between two neighbouring points of a wave that move in step, such as two neighbouring crests, two troughs or two compressions. From a crest to the next trough is half a wavelength.

When several crests are counted, the gaps between them are what count: from the 1st crest to the 5th there are $4$ wavelengths. If that distance is $2\\ \\mathrm{m}$, $\\lambda = \\frac{2}{4} = 0.5\\ \\mathrm{m}$.

> **Watch out.** $n$ crests enclose $n - 1$ wavelengths, not $n$; and a crest to its neighbouring trough is $\\frac{\\lambda}{2}$, not $\\lambda$.`,
    `**波长** $\\lambda$ 是波上振动步调完全一致的两个相邻质点之间的距离，例如两个相邻的波峰、两个相邻的波谷或两个相邻的密部之间的距离。波峰到相邻波谷的距离是半个波长。

数了若干个波峰时，要数的是它们之间的间隔：从第 1 个波峰到第 5 个波峰有 $4$ 个波长。如果这段距离是 $2\\ \\mathrm{m}$，$\\lambda = \\frac{2}{4} = 0.5\\ \\mathrm{m}$。

> **注意。** $n$ 个波峰之间只有 $n - 1$ 个波长，而不是 $n$ 个；波峰到相邻波谷是 $\\frac{\\lambda}{2}$，而不是 $\\lambda$。`,
  ),
  generate(rng) {
    const kind = rng.cycle(["crests", "half", "crests", "compressions", "crests", "half", "compressions"] as const);
    const d = Q.parse(rng.pick(["0.6", "1.2", "1.8", "2.4", "3", "3.6", "4.8"]));
    if (kind === "half") {
      const lambda = d.mul(Q.of(2));
      const what = rng.pick([
        { en: "a wave on a rope", zh: "绳子上的一列波" },
        { en: "water waves in a ripple tank", zh: "水波槽中的水波" },
        { en: "a wave on a stretched string", zh: "绷紧的弦上的一列波" },
      ]);
      return quantityProblem({
        prompt: t(
          `In ${what.en}, a crest is $${qty(d, "m")}$ from the neighbouring trough. What is the wavelength?`,
          `${what.zh}中，一个波峰与相邻波谷相距 $${qty(d, "m")}$。波长是多少？`,
        ),
        answer: lambda,
        unit: "m",
        mistakes: [
          { value: d, why: t("A crest to the next trough is only half a wavelength.", "波峰到相邻波谷只是半个波长。") },
          {
            value: d.div(Q.of(2)),
            why: t(
              "Double the distance, not halve it: $\\lambda$ is twice the crest-to-trough distance.",
              "要把距离乘以 2，而不是除以 2：$\\lambda$ 是波峰到波谷距离的两倍。",
            ),
          },
        ],
        solution: t(
          `From a crest to the neighbouring trough the wave goes through half a cycle, so that distance is $\\frac{\\lambda}{2}$:

$$\\lambda = 2 \\times ${show(d)} = ${qty(lambda, "m")}.$$

**Check.** Two neighbouring crests are $${show(lambda)}\\ \\mathrm{m}$ apart, with the trough halfway, $${show(d)}\\ \\mathrm{m}$ from each. ✓`,
          `从波峰到相邻的波谷，波经历半个周期，这段距离是 $\\frac{\\lambda}{2}$：

$$\\lambda = 2 \\times ${show(d)} = ${qty(lambda, "m")}.$$

**检验。** 两个相邻波峰相距 $${show(lambda)}\\ \\mathrm{m}$，波谷在正中，与每个波峰相距 $${show(d)}\\ \\mathrm{m}$。✓`,
        ),
      });
    }
    const n = rng.pick([3, 4, 5, 6, 7]);
    const lambda = d.div(Q.of(n - 1));
    const [what, part] =
      kind === "crests"
        ? [t("water waves on a lake", "湖面上的水波"), t("crest", "波峰")]
        : [t("a longitudinal wave on a long spring", "长弹簧上的一列纵波"), t("compression", "密部")];
    const ord = (k: number) => (k === 1 ? "1st" : k === 2 ? "2nd" : k === 3 ? "3rd" : `${k}th`);
    return quantityProblem({
      prompt: t(
        `In ${what.en}, the distance from the 1st ${part.en} to the ${ord(n)} ${part.en} is $${qty(d, "m")}$. What is the wavelength?`,
        `${what["zh-CN"]}中，从第 1 个${part["zh-CN"]}到第 ${n} 个${part["zh-CN"]}的距离是 $${qty(d, "m")}$。波长是多少？`,
      ),
      answer: lambda,
      unit: "m",
      mistakes: [
        {
          value: d.div(Q.of(n)),
          why: t(
            `${n} ${part.en}s enclose only ${n - 1} wavelengths: count the gaps between them.`,
            `${n} 个${part["zh-CN"]}之间只有 ${n - 1} 个波长：要数它们之间的间隔。`,
          ),
        },
        {
          value: d,
          why: t("This distance spans several wavelengths; divide by their number.", "这段距离包含好几个波长，要除以波长的个数。"),
        },
      ],
      solution: t(
        `Between the 1st and the ${ord(n)} ${part.en} there are $${n} - 1 = ${n - 1}$ gaps, each one wavelength:

$$\\lambda = \\frac{${show(d)}}{${n - 1}} ${approx(lambda)} ${qty(lambda, "m")}.$$

**Check.** $${n - 1} \\times ${show(lambda)} ${approx(lambda.mul(Q.of(n - 1)))} ${show(lambda.mul(Q.of(n - 1)))}\\ \\mathrm{m}$, the distance measured. ✓`,
        `第 1 个和第 ${n} 个${part["zh-CN"]}之间有 $${n} - 1 = ${n - 1}$ 个间隔，每个间隔是一个波长：

$$\\lambda = \\frac{${show(d)}}{${n - 1}} ${approx(lambda)} ${qty(lambda, "m")}.$$

**检验。** $${n - 1} \\times ${show(lambda)} ${approx(lambda.mul(Q.of(n - 1)))} ${show(lambda.mul(Q.of(n - 1)))}\\ \\mathrm{m}$，正是测得的距离。✓`,
      ),
    });
  },
};

const waveFacts: readonly Fact[] = [
  {
    q: t("What does a mechanical wave carry from place to place?", "机械波把什么从一处传到另一处？"),
    a: t("energy, without carrying the medium along", "能量，而不把介质带走"),
    wrong: [t("the medium itself", "介质本身"), t("the mass of the source", "波源的质量"), t("nothing at all", "什么也不传递")],
    why: t(
      "Each particle only oscillates about its rest position, passing its energy on to the next.",
      "每个质点只在平衡位置附近振动，把能量传给下一个质点。",
    ),
  },
  {
    q: t(
      "A cork floats on a pond as water waves pass under it. What does the cork do?",
      "水波从漂在池塘上的软木塞下经过时，软木塞怎样运动？",
    ),
    a: t("it bobs up and down, staying in roughly the same place", "上下浮动，大致留在原处"),
    wrong: [
      t("it is carried along with the waves", "随波向前漂走"),
      t("it stays perfectly still", "完全静止不动"),
      t("it moves against the waves", "逆着波的方向移动"),
    ],
    why: t(
      "The water at the cork oscillates about its rest position as the wave passes; the wave moves on, the water does not.",
      "波经过时，软木塞处的水在平衡位置附近振动；向前传播的是波，水并不随波前进。",
    ),
  },
  {
    q: t("What sets the frequency of a wave?", "波的频率由什么决定？"),
    a: t("the source that makes it", "产生它的波源"),
    wrong: [
      t("the medium it travels through", "它传播所经过的介质"),
      t("its amplitude", "它的振幅"),
      t("how far it has travelled", "它传播了多远"),
    ],
    why: t(
      "Every particle oscillates at the rate the source drives it, whatever the medium.",
      "每个质点都按波源驱动的快慢振动，与介质无关。",
    ),
  },
  {
    q: t("What sets the speed of a mechanical wave?", "机械波的传播速度由什么决定？"),
    a: t("the medium it travels through", "它传播所经过的介质"),
    wrong: [
      t("the frequency of the source", "波源的频率"),
      t("its amplitude", "它的振幅"),
      t("how hard the source is pushed", "波源被推动得多用力"),
    ],
    why: t(
      "How fast a disturbance passes from particle to particle depends on the medium, such as the tension and mass of a string.",
      "扰动在质点间传递得多快取决于介质，例如弦的张力和质量。",
    ),
  },
  {
    q: t("What is the amplitude of a wave?", "波的振幅是什么？"),
    a: t("the greatest displacement of a particle from its rest position", "质点离开平衡位置的最大位移"),
    wrong: [
      t("the distance from a crest to a trough", "波峰到波谷的距离"),
      t("the distance between two crests", "两个波峰之间的距离"),
      t("the distance the wave travels in a second", "波每秒传播的距离"),
    ],
    why: t(
      "Amplitude is measured from the rest position to a crest; crest to trough is twice it.",
      "振幅是从平衡位置量到波峰的；波峰到波谷是它的两倍。",
    ),
  },
  {
    q: t("What is the wavelength of a wave?", "波长是什么？"),
    a: t(
      "the distance between two neighbouring points moving in step, such as two crests",
      "两个振动步调一致的相邻质点间的距离，如两个相邻波峰之间的距离",
    ),
    wrong: [
      t("the distance from a crest to the next trough", "波峰到相邻波谷的距离"),
      t("the height of a crest", "波峰的高度"),
      t("the distance the wave travels in a second", "波每秒传播的距离"),
    ],
    why: t(
      "One wavelength is one whole cycle of the pattern; a crest to a trough is only half of it.",
      "一个波长是波形完整的一个周期；波峰到波谷只是它的一半。",
    ),
  },
  {
    q: t("What is the period of a wave?", "波的周期是什么？"),
    a: t("the time for a particle to make one complete oscillation", "质点完成一次全振动所用的时间"),
    wrong: [
      t("the number of waves passing a point each second", "每秒经过某点的波的个数"),
      t("the time for the wave to travel one metre", "波传播一米所用的时间"),
      t("the time for the amplitude to halve", "振幅减半所用的时间"),
    ],
    why: t(
      "In one period each particle completes one oscillation and the wave moves on one wavelength; the number per second is the frequency.",
      "在一个周期内，每个质点完成一次全振动，波向前传播一个波长；每秒的次数是频率。",
    ),
  },
  {
    q: t("Can a mechanical wave such as sound travel through a vacuum?", "声波这样的机械波能在真空中传播吗？"),
    a: t("no: it needs a medium", "不能：它需要介质"),
    wrong: [
      t("yes, as fast as light", "能，和光一样快"),
      t("yes, but slowly", "能，但很慢"),
      t("only if it is loud enough", "只要足够响就能"),
    ],
    why: t(
      "A mechanical wave is passed from particle to particle; with no particles there is nothing to pass it on.",
      "机械波是在质点之间传递的；没有质点，就没有东西传递它。",
    ),
  },
  {
    q: t("In a longitudinal wave, what is a compression?", "纵波中的密部是什么？"),
    a: t("a region where the particles are crowded together, at higher pressure", "质点密集、压强较大的区域"),
    wrong: [
      t("a region where the particles are spread apart", "质点稀疏的区域"),
      t("the top of a crest", "波峰的顶端"),
      t("a point where the particles are at rest for ever", "质点永远静止的点"),
    ],
    why: t(
      "A longitudinal wave pushes particles together in compressions and pulls them apart in rarefactions.",
      "纵波使质点在密部挤在一起，在疏部散开。",
    ),
  },
  {
    q: t("A wave passes from one medium into another. Which of these stays the same?", "波从一种介质进入另一种介质，下列哪个量不变？"),
    a: t("its frequency", "频率"),
    wrong: [t("its speed", "波速"), t("its wavelength", "波长"), t("its direction, always", "传播方向，总是不变")],
    why: t(
      "The frequency is set by the source; the speed, and so the wavelength, are set by the medium.",
      "频率由波源决定；波速以及波长由介质决定。",
    ),
  },
];

const aboutWaves: KnowledgePointDef = {
  id: "what-a-wave-carries",
  title: t("What a wave carries", "波传递的是什么"),
  explanation: t(
    `A wave is described by a few quantities:

- the **amplitude** $A$, the greatest displacement of a particle from its rest position;
- the **wavelength** $\\lambda$, the length of one whole cycle of the pattern;
- the **period** $T$, the time of one oscillation of a particle, and the **frequency** $f = \\frac{1}{T}$, the number of oscillations each second.

The **source** sets the frequency; the **medium** sets the speed. What the wave carries is **energy**: the medium itself stays where it is, and a mechanical wave cannot cross a vacuum.

> **Watch out.** A larger amplitude does not make a wave faster, and a wave entering a new medium keeps its frequency but changes its speed and wavelength.`,
    `描述波的物理量有：

- **振幅** $A$，质点离开平衡位置的最大位移；
- **波长** $\\lambda$，波形完整一个周期的长度；
- **周期** $T$，质点完成一次全振动的时间，以及**频率** $f = \\frac{1}{T}$，质点每秒振动的次数。

**波源**决定频率，**介质**决定波速。波传递的是**能量**：介质本身留在原处，机械波也不能在真空中传播。

> **注意。** 振幅大并不使波传得更快；波进入新的介质时，频率不变，波速和波长改变。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(waveFacts),
      t(
        "The source sets the frequency, the medium sets the speed, and the wave carries energy, not matter; the answer agrees.",
        "波源决定频率，介质决定波速，波传递能量而不传递物质；答案与此相符。",
      ),
    );
  },
};

/** waveProperties teaches the two kinds of wave, their wavelength and what they carry. */
export const waveProperties: TopicDef = {
  id: "wave-properties",
  title: t("Describing Waves", "机械波及其描述"),
  summary: t(
    "Tell transverse waves from longitudinal ones, measure wavelengths, and say what a wave carries and what sets its frequency and speed.",
    "区分横波和纵波，测量波长，了解波传递的是什么以及决定频率和波速的因素。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["simple-harmonic-motion"],
  encompasses: [],
  intro: t(
    `Drop a stone in a pond and rings spread out across the water, yet a leaf floating there only bobs up and down. A **wave** is like that: a pattern of oscillation passed on through a medium, each part oscillating about its own rest position and setting the next part going.

Waves on ropes, springs and water, sound in air and the tremors of earthquakes all work this way, some with the medium moving across the direction of travel, some along it. A few quantities, amplitude, wavelength, period and frequency, describe them all.

In this lesson we tell the two kinds of wave apart, measure wavelengths, and see what a wave carries.`,
    `把石子投入池塘，一圈圈水波向外扩展，漂在水面上的树叶却只是上下浮动。**波**就是这样：振动的形式在介质中传递，介质的各部分都在各自的平衡位置附近振动，并带动下一部分振动起来。

绳子、弹簧和水面上的波，空气中的声音，地震时的震动，都是这样传播的，有的介质振动方向与传播方向垂直，有的与之平行。振幅、波长、周期和频率这几个量就能描述所有这些波。

这节课区分两类波，测量波长，并了解波传递的是什么。`,
  ),
  knowledgePoints: [transverseOrLongitudinal, wavelengthFromDistance, aboutWaves],
};

// ---------------------------------------------------------------- the wave equation

const speedFromFAndLambda: KnowledgePointDef = {
  id: "speed-from-frequency-and-wavelength",
  title: t("Wave speed from frequency and wavelength", "由频率和波长求波速"),
  explanation: t(
    `In one period $T$ a particle makes one oscillation and the wave moves on exactly one wavelength. So its speed is

$$v = \\frac{\\lambda}{T} = f\\lambda.$$

A wave of frequency $5\\ \\mathrm{Hz}$ and wavelength $0.4\\ \\mathrm{m}$ travels at $5 \\times 0.4 = 2\\ \\mathrm{m/s}$: five crests pass each second, each $0.4\\ \\mathrm{m}$ behind the last.

> **Watch out.** Multiply frequency by wavelength; do not divide one by the other. The wavelength must be in metres for a speed in metres per second.`,
    `在一个周期 $T$ 内，质点完成一次全振动，波恰好向前传播一个波长。所以波速为

$$v = \\frac{\\lambda}{T} = f\\lambda.$$

频率 $5\\ \\mathrm{Hz}$、波长 $0.4\\ \\mathrm{m}$ 的波，传播速度为 $5 \\times 0.4 = 2\\ \\mathrm{m/s}$：每秒经过 5 个波峰，相邻两个相隔 $0.4\\ \\mathrm{m}$。

> **注意。** 是频率乘以波长，而不是两者相除。波长要用米作单位，求出的波速才是米每秒。`,
  ),
  generate(rng) {
    const f = Q.parse(rng.cycle(["2", "5", "0.5", "4", "10", "1.5", "3", "8", "2.5", "6", "12"]));
    const lambda = Q.parse(rng.pick(["0.2", "0.4", "0.5", "0.8", "1.2", "1.5", "2", "3"]));
    const what = rng.pick([
      { en: "A wave on a rope", zh: "绳子上的一列波" },
      { en: "A water wave in a ripple tank", zh: "水波槽中的一列水波" },
      { en: "A wave on a long spring", zh: "长弹簧上的一列波" },
      { en: "A wave on a stretched string", zh: "绷紧的弦上的一列波" },
    ]);
    const v = f.mul(lambda);
    return quantityProblem({
      prompt: t(
        `${what.en} has a frequency of $${qty(f, "Hz")}$ and a wavelength of $${qty(lambda, "m")}$. How fast does it travel?`,
        `${what.zh}频率为 $${qty(f, "Hz")}$，波长为 $${qty(lambda, "m")}$。它的传播速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: f.div(lambda), why: t("Multiply, don't divide: $v = f\\lambda$.", "要相乘，而不是相除：$v = f\\lambda$。") },
        {
          value: lambda.div(f),
          why: t(
            "$\\frac{\\lambda}{f} = \\lambda T$ is not a speed. Use $v = f\\lambda$.",
            "$\\frac{\\lambda}{f}$ 不是速度。要用 $v = f\\lambda$。",
          ),
        },
      ],
      solution: t(
        `Each second $${show(f)}$ wavelengths of $${show(lambda)}\\ \\mathrm{m}$ pass a point, so the wave moves on

$$v = f\\lambda = ${show(f)} \\times ${show(lambda)} = ${qty(v, "m/s")}.$$

**Check.** In one period, $\\frac{1}{${show(f)}}\\ \\mathrm{s}$, the wave goes $${show(v)} \\times \\frac{1}{${show(f)}} = ${show(lambda)}\\ \\mathrm{m}$, one wavelength. ✓`,
        `每秒有 $${show(f)}$ 个长 $${show(lambda)}\\ \\mathrm{m}$ 的波长经过某点，所以波每秒前进

$$v = f\\lambda = ${show(f)} \\times ${show(lambda)} = ${qty(v, "m/s")}.$$

**检验。** 在一个周期 $\\frac{1}{${show(f)}}\\ \\mathrm{s}$ 内，波前进 $${show(v)} \\times \\frac{1}{${show(f)}} = ${show(lambda)}\\ \\mathrm{m}$，正好一个波长。✓`,
      ),
    });
  },
};

/** soundMedia are media with the speed of sound in them. */
const soundMedia = [
  { en: "air", zh: "空气", v: 340 },
  { en: "water", zh: "水", v: 1500 },
  { en: "steel", zh: "钢", v: 5000 },
] as const;

const lambdaFromVAndF: KnowledgePointDef = {
  id: "wavelength-from-speed-and-frequency",
  title: t("Wavelength from speed and frequency", "由波速和频率求波长"),
  explanation: t(
    `Rearranged, $v = f\\lambda$ gives the wavelength of a wave of known speed and frequency:

$$\\lambda = \\frac{v}{f}.$$

Sound travels at about $340\\ \\mathrm{m/s}$ in air, so a note of $440\\ \\mathrm{Hz}$ has $\\lambda = \\frac{340}{440} \\approx 0.77\\ \\mathrm{m}$. The same note in water, where sound travels at about $1500\\ \\mathrm{m/s}$, has a wavelength over four times as long: the frequency is the source's, the speed the medium's.

> **Watch out.** A higher frequency means a **shorter** wavelength in the same medium: $\\lambda = \\frac{v}{f}$, not $v \\times f$.`,
    `把 $v = f\\lambda$ 变形，可以由已知的波速和频率求波长：

$$\\lambda = \\frac{v}{f}.$$

声音在空气中的传播速度约为 $340\\ \\mathrm{m/s}$，所以 $440\\ \\mathrm{Hz}$ 的音的波长为 $\\lambda = \\frac{340}{440} \\approx 0.77\\ \\mathrm{m}$。同一个音在水中，声速约 $1500\\ \\mathrm{m/s}$，波长是在空气中的四倍多：频率由声源决定，波速由介质决定。

> **注意。** 在同一介质中，频率越高，波长越**短**：$\\lambda = \\frac{v}{f}$，而不是 $v \\times f$。`,
  ),
  generate(rng) {
    const f = Q.of(rng.cycle([170, 256, 340, 440, 512, 680, 1000, 2000, 50, 85, 125]));
    const m = rng.pick(soundMedia);
    const v = Q.of(m.v);
    const lambda = v.div(f);
    return quantityProblem({
      prompt: t(
        `Sound travels at $${qty(v, "m/s")}$ in ${m.en}. What is the wavelength in ${m.en} of a sound of frequency $${qty(f, "Hz")}$?`,
        `声音在${m.zh}中的传播速度为 $${qty(v, "m/s")}$。频率为 $${qty(f, "Hz")}$ 的声音在${m.zh}中的波长是多少？`,
      ),
      answer: lambda,
      unit: "m",
      mistakes: [
        {
          value: v.mul(f),
          why: t("Divide the speed by the frequency: $\\lambda = \\frac{v}{f}$.", "要用波速除以频率：$\\lambda = \\frac{v}{f}$。"),
        },
        { value: f.div(v), why: t("Turn the fraction over: $\\lambda = \\frac{v}{f}$.", "分数倒过来了：$\\lambda = \\frac{v}{f}$。") },
      ],
      solution: t(
        `From $v = f\\lambda$,

$$\\lambda = \\frac{v}{f} = \\frac{${show(v)}}{${show(f)}} ${approx(lambda)} ${qty(lambda, "m")}.$$

**Check.** $${show(f)} \\times ${show(lambda)} ${approx(f.mul(lambda))} ${show(v)}\\ \\mathrm{m/s}$, the speed of sound in ${m.en}. ✓`,
        `由 $v = f\\lambda$，

$$\\lambda = \\frac{v}{f} = \\frac{${show(v)}}{${show(f)}} ${approx(lambda)} ${qty(lambda, "m")}.$$

**检验。** $${show(f)} \\times ${show(lambda)} ${approx(f.mul(lambda))} ${show(v)}\\ \\mathrm{m/s}$，正是声音在${m.zh}中的速度。✓`,
      ),
    });
  },
};

const lambdaFromCount: KnowledgePointDef = {
  id: "wavelength-from-a-count-of-oscillations",
  title: t("Wavelength from a count of oscillations", "由振动次数求波长"),
  explanation: t(
    `A float that bobs up and down $n$ times in a time $t$ oscillates with frequency $f = \\frac{n}{t}$ and period $T = \\frac{t}{n}$. With the speed of the waves, the wavelength follows:

$$\\lambda = vT = \\frac{v}{f}.$$

A float that bobs $10$ times in $20\\ \\mathrm{s}$ on waves moving at $1.5\\ \\mathrm{m/s}$ has $T = 2\\ \\mathrm{s}$, so $\\lambda = 1.5 \\times 2 = 3\\ \\mathrm{m}$.

> **Watch out.** $\\frac{n}{t}$ is the frequency and $\\frac{t}{n}$ the period: multiply the speed by the period, or divide it by the frequency.`,
    `浮标在时间 $t$ 内上下振动 $n$ 次，振动的频率为 $f = \\frac{n}{t}$，周期为 $T = \\frac{t}{n}$。已知波速，就可以求出波长：

$$\\lambda = vT = \\frac{v}{f}.$$

在以 $1.5\\ \\mathrm{m/s}$ 传播的水波上，浮标 $20\\ \\mathrm{s}$ 内上下振动 $10$ 次，$T = 2\\ \\mathrm{s}$，所以 $\\lambda = 1.5 \\times 2 = 3\\ \\mathrm{m}$。

> **注意。** $\\frac{n}{t}$ 是频率，$\\frac{t}{n}$ 是周期：波速要乘以周期，或除以频率。`,
  ),
  generate(rng) {
    const n = rng.cycle([10, 12, 15, 20, 8, 24, 30]);
    const time = Q.of(rng.pick([20, 30, 40, 60]));
    const v = Q.parse(rng.pick(["0.8", "1.2", "1.5", "2", "2.4", "3"]));
    const T = time.div(Q.of(n));
    const lambda = v.mul(T);
    const what = rng.pick([
      { en: "A fishing float", zh: "一个鱼漂" },
      { en: "A small boat at anchor", zh: "一只抛锚的小船" },
      { en: "A buoy", zh: "一个浮标" },
    ]);
    return quantityProblem({
      prompt: t(
        `${what.en} bobs up and down $${n}$ times in $${qty(time, "s")}$ as waves pass it at $${qty(v, "m/s")}$. What is the wavelength of the waves?`,
        `水波以 $${qty(v, "m/s")}$ 的速度经过${what.zh}，它在 $${qty(time, "s")}$ 内上下振动了 $${n}$ 次。水波的波长是多少？`,
      ),
      answer: lambda,
      unit: "m",
      mistakes: [
        {
          value: v.mul(Q.of(n)).div(time),
          why: t(
            "$\\frac{n}{t}$ is the frequency: divide the speed by it, or multiply by the period $\\frac{t}{n}$.",
            "$\\frac{n}{t}$ 是频率：波速要除以它，或乘以周期 $\\frac{t}{n}$。",
          ),
        },
        {
          value: v.mul(time),
          why: t(
            "This is how far the wave travels in the whole time, across many wavelengths. Divide by the number of oscillations.",
            "这是波在整段时间内传播的距离，包含许多个波长。还要除以振动次数。",
          ),
        },
      ],
      solution: t(
        `The period of the oscillation is $T = \\frac{${show(time)}}{${n}} ${approx(T)} ${qty(T, "s")}$. In one period the wave moves on one wavelength:

$$\\lambda = vT = ${show(v)} \\times ${show(T)} ${approx(lambda)} ${qty(lambda, "m")}.$$

**Check.** In $${show(time)}\\ \\mathrm{s}$ the waves travel $${show(v.mul(time))}\\ \\mathrm{m}$, which is $${n}$ wavelengths of $${show(lambda)}\\ \\mathrm{m}$, one for each oscillation. ✓`,
        `振动的周期为 $T = \\frac{${show(time)}}{${n}} ${approx(T)} ${qty(T, "s")}$。一个周期内波前进一个波长：

$$\\lambda = vT = ${show(v)} \\times ${show(T)} ${approx(lambda)} ${qty(lambda, "m")}.$$

**检验。** $${show(time)}\\ \\mathrm{s}$ 内水波传播 $${show(v.mul(time))}\\ \\mathrm{m}$，等于 $${n}$ 个 $${show(lambda)}\\ \\mathrm{m}$ 的波长，每次振动对应一个。✓`,
      ),
    });
  },
};

/** waveEquation teaches v = fλ and its uses. */
export const waveEquation: TopicDef = {
  id: "the-wave-equation",
  title: t("The Wave Equation", "波速、波长和频率的关系"),
  summary: t("Use $v = f\\lambda$ to find the speed, wavelength or frequency of a wave.", "用 $v = f\\lambda$ 求波速、波长或频率。"),
  strand: "waves-and-optics",
  prerequisites: ["wave-properties"],
  encompasses: [{ topic: "wave-properties", weight: 0.2 }],
  intro: t(
    `Watch a single crest of a wave on a rope: in the time one point of the rope makes one full oscillation, the crest moves forward exactly one wavelength. That simple fact ties together the speed of a wave, how often it oscillates and how long its waves are:

$$v = f\\lambda.$$

It holds for every wave, ripples and sound, earthquakes and, as you will see later, light.

In this lesson we use it to find speeds, wavelengths and frequencies.`,
    `盯住绳子上波的一个波峰：在绳上一点完成一次全振动的时间里，这个波峰恰好向前移动一个波长。这个简单的事实把波速、振动的快慢和波长联系起来：

$$v = f\\lambda.$$

它对所有的波都成立：水波和声波，地震波，以及以后会学到的光。

这节课用它求波速、波长和频率。`,
  ),
  knowledgePoints: [speedFromFAndLambda, lambdaFromVAndF, lambdaFromCount],
};

// ---------------------------------------------------------------- wave graphs

/** snapshot draws the shape y = A sin(2πx/λ) of a wave over two and a quarter wavelengths, in centimetres against metres. */
function snapshot(A: number, lambda: number, marks: readonly GraphMark[] = []) {
  const points = Array.from({ length: 91 }, (_, i): [number, number] => {
    const x = (2.25 * lambda * i) / 90;
    return [x, A * Math.sin((twoPi * x) / lambda)];
  });
  const yStep = A > 4 ? 2 : 1;
  const yMax = Math.ceil(A / yStep) * yStep + yStep;
  return {
    svg: graph({ xMax: 2.25 * lambda, xStep: lambda / 4, yMin: -yMax, yMax, yStep, xName: "x/m", yName: "y/cm", xLabelEvery: 2 }, [
      { kind: "line", points, accent: true },
      ...marks,
    ]),
    alt: t(
      `The shape of a wave at one instant: displacement y in centimetres against position x in metres, a sine curve of amplitude ${A} cm and wavelength ${lambda} m${marks.length > 0 ? ", with a particle P marked on it" : ""}.`,
      `某一时刻的波形图：位移 y（厘米）对位置 x（米），振幅 ${A} cm、波长 ${lambda} m 的正弦曲线${marks.length > 0 ? "，曲线上标出了质点 P" : ""}。`,
    ),
  };
}

const waveAmplitudes = [2, 3, 4, 5, 6] as const;
const waveLengths = ["0.4", "0.8", "1.2", "1.6", "2", "4"] as const;

const readWaveGraph: KnowledgePointDef = {
  id: "reading-a-wave-graph",
  title: t("Reading a graph of a wave's shape", "读波形图"),
  explanation: t(
    `A **wave graph** is a snapshot: the displacement $y$ of every particle against its position $x$, at one instant. On it

- the **amplitude** is the height of a crest above the axis;
- the **wavelength** is the distance along $x$ between two neighbouring crests, or between alternate crossings of the axis.

{{figure 0}}

Here the crests are $4\\ \\mathrm{cm}$ high and repeat every $1.6\\ \\mathrm{m}$, so $A = 4\\ \\mathrm{cm}$ and $\\lambda = 1.6\\ \\mathrm{m}$.

> **Watch out.** A wave graph has position on its horizontal axis and gives the wavelength; a displacement–time graph of one particle has time there and gives the period. Read the axis before reading the graph.`,
    `**波形图**是某一时刻的"快照"：横轴是各质点的位置 $x$，纵轴是它们的位移 $y$。从波形图上

- **振幅**是波峰到横轴的高度；
- **波长**是两个相邻波峰之间沿 $x$ 方向的距离，或相隔一个的两个与横轴交点之间的距离。

{{figure 0}}

图中波峰高 $4\\ \\mathrm{cm}$，每隔 $1.6\\ \\mathrm{m}$ 重复一次，所以 $A = 4\\ \\mathrm{cm}$，$\\lambda = 1.6\\ \\mathrm{m}$。

> **注意。** 波形图的横轴是位置，读出的是波长；某个质点的振动图像（位移—时间图像）横轴是时间，读出的是周期。读图前先看清横轴。`,
  ),
  figures: [snapshot(4, 1.6)],
  generate(rng) {
    const A = rng.cycle(waveAmplitudes);
    const lambda = Q.parse(rng.cycle(waveLengths));
    const askLambda = rng.pick([true, false]);
    const figure = snapshot(A, lambda.toNumber());
    const problem = askLambda
      ? quantityProblem({
          prompt: t(
            "The graph shows the shape of a wave on a rope at one instant: the displacement $y$ of each point against its position $x$ along the rope. What is the wavelength?",
            "图像表示某一时刻绳上的波形：绳上各点的位移 $y$ 与其位置 $x$ 的关系。波长是多少？",
          ),
          answer: lambda,
          unit: "m",
          mistakes: [
            {
              value: lambda.div(Q.of(2)),
              why: t(
                "That is from a crest to the next trough, half a wavelength. Go from crest to crest.",
                "那是波峰到相邻波谷的距离，即半个波长。要从波峰量到波峰。",
              ),
            },
            {
              value: Q.of(A),
              unit: "cm",
              why: t(
                "That is the amplitude, read on the $y$ axis; the wavelength is read along $x$.",
                "那是在 $y$ 轴上读出的振幅；波长要沿 $x$ 轴读。",
              ),
            },
          ],
          solution: t(
            `Neighbouring crests are at $x = ${show(lambda.div(Q.of(4)))}\\ \\mathrm{m}$ and $x = ${show(lambda.mul(Q.parse("1.25")))}\\ \\mathrm{m}$, so

$$\\lambda = ${show(lambda.mul(Q.parse("1.25")))} - ${show(lambda.div(Q.of(4)))} = ${qty(lambda, "m")}.$$

**Check.** The curve crosses the axis going down at $x = ${show(lambda.div(Q.of(2)))}\\ \\mathrm{m}$ and again at $${show(lambda.mul(Q.parse("1.5")))}\\ \\mathrm{m}$, also $${show(lambda)}\\ \\mathrm{m}$ apart. ✓`,
            `相邻两个波峰在 $x = ${show(lambda.div(Q.of(4)))}\\ \\mathrm{m}$ 和 $x = ${show(lambda.mul(Q.parse("1.25")))}\\ \\mathrm{m}$ 处，所以

$$\\lambda = ${show(lambda.mul(Q.parse("1.25")))} - ${show(lambda.div(Q.of(4)))} = ${qty(lambda, "m")}.$$

**检验。** 曲线在 $x = ${show(lambda.div(Q.of(2)))}\\ \\mathrm{m}$ 和 $${show(lambda.mul(Q.parse("1.5")))}\\ \\mathrm{m}$ 处向下穿过横轴，两处也相距 $${show(lambda)}\\ \\mathrm{m}$。✓`,
          ),
        })
      : quantityProblem({
          prompt: t(
            "The graph shows the shape of a wave on a rope at one instant: the displacement $y$ of each point against its position $x$ along the rope. What is the amplitude?",
            "图像表示某一时刻绳上的波形：绳上各点的位移 $y$ 与其位置 $x$ 的关系。振幅是多少？",
          ),
          answer: Q.of(A),
          unit: "cm",
          mistakes: [
            {
              value: Q.of(2 * A),
              why: t("Measure from the axis to a crest, not from a trough to a crest.", "要从横轴量到波峰，而不是从波谷量到波峰。"),
            },
            {
              value: lambda,
              unit: "m",
              why: t(
                "That is the wavelength, read along $x$; the amplitude is read on the $y$ axis.",
                "那是沿 $x$ 轴读出的波长；振幅要在 $y$ 轴上读。",
              ),
            },
          ],
          solution: t(
            `The crests reach $y = ${A}\\ \\mathrm{cm}$ and the troughs $y = -${A}\\ \\mathrm{cm}$, either side of the rest position $y = 0$. The amplitude is the height of a crest:

$$A = ${qty(Q.of(A), "cm")}.$$

**Check.** From a trough to a crest is $${2 * A}\\ \\mathrm{cm}$, twice the amplitude. ✓`,
            `波峰到达 $y = ${A}\\ \\mathrm{cm}$，波谷到达 $y = -${A}\\ \\mathrm{cm}$，分居平衡位置 $y = 0$ 两侧。振幅是波峰的高度：

$$A = ${qty(Q.of(A), "cm")}.$$

**检验。** 从波谷到波峰是 $${2 * A}\\ \\mathrm{cm}$，是振幅的两倍。✓`,
          ),
        });
    return { ...problem, figure };
  },
};

const speedFromGraph: KnowledgePointDef = {
  id: "speed-from-a-wave-graph",
  title: t("Wave speed from a wave graph", "由波形图求波速"),
  explanation: t(
    `A wave graph gives the wavelength; the frequency or period comes from the source or from watching one particle. Together they give the speed:

$$v = f\\lambda = \\frac{\\lambda}{T}.$$

A wave whose graph repeats every $1.2\\ \\mathrm{m}$, made by a source of $2.5\\ \\mathrm{Hz}$, travels at $2.5 \\times 1.2 = 3\\ \\mathrm{m/s}$.

> **Watch out.** Take the whole wavelength from the graph, crest to crest, not the distance from a crest to the next trough.`,
    `从波形图上读出波长，从波源或某个质点的振动得到频率或周期，两者结合就得到波速：

$$v = f\\lambda = \\frac{\\lambda}{T}.$$

波形每隔 $1.2\\ \\mathrm{m}$ 重复一次、由 $2.5\\ \\mathrm{Hz}$ 的波源产生的波，传播速度为 $2.5 \\times 1.2 = 3\\ \\mathrm{m/s}$。

> **注意。** 从图上要读出完整的波长，即波峰到波峰的距离，而不是波峰到相邻波谷的距离。`,
  ),
  generate(rng) {
    const lambda = Q.parse(rng.cycle(waveLengths));
    const A = rng.pick(waveAmplitudes);
    const byPeriod = rng.cycle([false, true, false, true, true, false, false]);
    const figure = snapshot(A, lambda.toNumber());
    if (byPeriod) {
      const T = Q.parse(rng.pick(["0.2", "0.4", "0.5", "0.8", "1", "2"]));
      const v = lambda.div(T);
      return {
        ...quantityProblem({
          prompt: t(
            `The graph shows the shape of a wave at one instant. Each point of the medium makes one complete oscillation in $${qty(T, "s")}$. How fast does the wave travel?`,
            `图像表示某一时刻的波形。介质中每个质点完成一次全振动用时 $${qty(T, "s")}$。波的传播速度是多少？`,
          ),
          answer: v,
          unit: "m/s",
          mistakes: [
            {
              value: lambda.mul(T),
              why: t(
                "Divide the wavelength by the period: the wave moves one wavelength in one period.",
                "要用波长除以周期：一个周期内波前进一个波长。",
              ),
            },
            {
              value: lambda.div(Q.of(2)).div(T),
              why: t("Read the whole wavelength, crest to crest, from the graph.", "要从图上读出完整的波长，即波峰到波峰。"),
            },
          ],
          solution: t(
            `From the graph, neighbouring crests are $\\lambda = ${qty(lambda, "m")}$ apart. In one period, $${show(T)}\\ \\mathrm{s}$, the wave moves on one wavelength:

$$v = \\frac{\\lambda}{T} = \\frac{${show(lambda)}}{${show(T)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $v = f\\lambda$ with $f = \\frac{1}{${show(T)}} = ${show(Q.of(1).div(T))}\\ \\mathrm{Hz}$ gives $${show(Q.of(1).div(T))} \\times ${show(lambda)} ${approx(v)} ${show(v)}\\ \\mathrm{m/s}$ as well. ✓`,
            `由图，相邻波峰相距 $\\lambda = ${qty(lambda, "m")}$。在一个周期 $${show(T)}\\ \\mathrm{s}$ 内，波前进一个波长：

$$v = \\frac{\\lambda}{T} = \\frac{${show(lambda)}}{${show(T)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 用 $v = f\\lambda$，$f = \\frac{1}{${show(T)}} = ${show(Q.of(1).div(T))}\\ \\mathrm{Hz}$，也得到 $${show(Q.of(1).div(T))} \\times ${show(lambda)} ${approx(v)} ${show(v)}\\ \\mathrm{m/s}$。✓`,
          ),
        }),
        figure,
      };
    }
    const f = Q.parse(rng.pick(["0.5", "1.5", "2", "2.5", "4", "5"]));
    const v = f.mul(lambda);
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows the shape of a wave at one instant. Its source vibrates at $${qty(f, "Hz")}$. How fast does the wave travel?`,
          `图像表示某一时刻的波形。波源的振动频率为 $${qty(f, "Hz")}$。波的传播速度是多少？`,
        ),
        answer: v,
        unit: "m/s",
        mistakes: [
          {
            value: f.div(lambda),
            why: t("Multiply the frequency by the wavelength: $v = f\\lambda$.", "频率要乘以波长：$v = f\\lambda$。"),
          },
          {
            value: f.mul(lambda).div(Q.of(2)),
            why: t("Read the whole wavelength, crest to crest, from the graph.", "要从图上读出完整的波长，即波峰到波峰。"),
          },
        ],
        solution: t(
          `From the graph, neighbouring crests are $\\lambda = ${qty(lambda, "m")}$ apart, and every point oscillates at the source's frequency:

$$v = f\\lambda = ${show(f)} \\times ${show(lambda)} = ${qty(v, "m/s")}.$$

**Check.** In one period, $\\frac{1}{${show(f)}}\\ \\mathrm{s}$, the wave moves $${show(v)} \\times \\frac{1}{${show(f)}} = ${show(lambda)}\\ \\mathrm{m}$, one wavelength. ✓`,
          `由图，相邻波峰相距 $\\lambda = ${qty(lambda, "m")}$，每个质点都以波源的频率振动：

$$v = f\\lambda = ${show(f)} \\times ${show(lambda)} = ${qty(v, "m/s")}.$$

**检验。** 在一个周期 $\\frac{1}{${show(f)}}\\ \\mathrm{s}$ 内，波前进 $${show(v)} \\times \\frac{1}{${show(f)}} = ${show(lambda)}\\ \\mathrm{m}$，正好一个波长。✓`,
        ),
      }),
      figure,
    };
  },
};

/** pFractions are positions of the particle P, in wavelengths, chosen where it is moving: on a slope, not at a crest or trough. */
const pFractions = [0.5, 0.125, 0.375, 1, 0.625, 0.875, 1.5, 1.125, 1.375, 2, 1.625, 1.875] as const;

const particleDirection: KnowledgePointDef = {
  id: "direction-of-particle-motion",
  title: t("Which way a particle moves", "判断质点的振动方向"),
  explanation: t(
    `As a wave moves on, each particle takes the displacement that the particle just behind it, on the side the wave comes from, has now. So to find which way a particle is moving, look at its neighbour **upstream**: if that neighbour is higher, the particle is moving up; if lower, down.

For a wave travelling in the $+x$ direction, a particle on a slope that rises to the right (the next crest is ahead of it) moves **down**; on a slope that falls to the right it moves **up**. At a crest or a trough a particle is momentarily at rest.

> **Watch out.** Particles move up and down, never along the wave. And reversing the direction of the wave reverses every answer.`,
    `波向前传播时，每个质点都将重复它"上游"（波传来的一侧）相邻质点此刻的位移。所以要判断某质点的振动方向，就看它上游的相邻质点：那个质点比它高，它就向上运动；比它低，就向下运动。

对于沿 $+x$ 方向传播的波，处在向右上升的斜坡上的质点（下一个波峰在它前方）向**下**运动；处在向右下降的斜坡上的质点向**上**运动。处在波峰或波谷的质点这一刻速度为零。

> **注意。** 质点只上下振动，从不沿传播方向移动。波的传播方向反过来，每个结论也都反过来。`,
  ),
  generate(rng) {
    const frac = rng.cycle(pFractions);
    const lambda = Q.parse(rng.pick(waveLengths));
    const A = rng.pick(waveAmplitudes);
    const forward = rng.cycle([true, false, false, true, true]);
    const x = lambda.toNumber() * frac;
    const y = A * Math.sin(twoPi * frac);
    // y(x, t) = A sin(2π(x ∓ vt)/λ): moving +x, the velocity is −cos(2πx/λ) times a positive factor.
    const cos = Math.cos(twoPi * frac);
    const up = forward ? cos < 0 : cos > 0;
    const figure = snapshot(A, lambda.toNumber(), [{ kind: "point", at: [x, y], label: "P", dir: y >= 0 ? "ne" : "se" }]);
    const upward = t("upwards", "向上");
    const downward = t("downwards", "向下");
    const along = t(`along the $x$ axis, in the direction the wave travels`, "沿 $x$ 轴，向波的传播方向");
    const rest = t("it is at rest at this instant", "这一刻静止");
    const dirEn = forward ? "$+x$" : "$-x$";
    const ahead = forward ? t("to its left", "它的左侧") : t("to its right", "它的右侧");
    const correct = up ? upward : downward;
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `The graph shows the shape of a wave travelling in the ${dirEn} direction at one instant. At this instant, which way is the particle P of the medium moving?`,
          `图像表示沿 ${dirEn} 方向传播的一列波在某一时刻的波形。这一时刻，介质中的质点 P 向哪个方向运动？`,
        ),
        correct,
        wrong: [
          {
            text: up ? downward : upward,
            why: t(
              "Look at the neighbour upstream, on the side the wave comes from: P is about to take its displacement.",
              "看上游（波传来的一侧）的相邻质点：P 即将重复它的位移。",
            ),
          },
          {
            text: along,
            why: t(
              "The particles of the medium oscillate up and down; only the pattern moves along $x$.",
              "介质的质点上下振动，只有波形沿 $x$ 方向移动。",
            ),
          },
          {
            text: rest,
            why: t("P is on a slope, not at a crest or trough, so it is moving.", "P 在斜坡上，不在波峰或波谷，所以正在运动。"),
          },
        ],
        solution: t(
          `The wave comes from the ${forward ? "left" : "right"}, so P is about to take the displacement its neighbour ${ahead.en} has now. That neighbour is ${up ? "higher" : "lower"} than P, so P is moving **${up ? "upwards" : "downwards"}**.

**Check.** Shift the curve a little in the ${dirEn} direction: at P's position it ${up ? "rises" : "falls"}. ✓`,
          `波从${forward ? "左" : "右"}方传来，P 即将重复${ahead["zh-CN"]}相邻质点此刻的位移。那个质点比 P ${up ? "高" : "低"}，所以 P **${up ? "向上" : "向下"}**运动。

**检验。** 把波形沿 ${dirEn} 方向稍稍平移，P 所在位置的曲线${up ? "升高" : "降低"}了。✓`,
        ),
      }),
      figure,
    };
  },
};

/** waveGraphs teaches reading a wave graph and the motion of the particles on it. */
export const waveGraphs: TopicDef = {
  id: "wave-graphs",
  title: t("Wave Graphs", "波的图像"),
  summary: t(
    "Read the amplitude and wavelength from a graph of a wave's shape, find its speed, and say which way a particle on it is moving.",
    "从波形图读出振幅和波长，求波速，并判断质点的振动方向。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["the-wave-equation", "displacement-time-graphs-of-shm"],
  encompasses: [{ topic: "the-wave-equation", weight: 0.3 }],
  intro: t(
    `A photograph of a rope carrying a wave freezes its shape: crests and troughs, one wavelength apart. The graph of that shape, displacement against position, is the **wave graph**, and it looks just like the displacement–time graph of one oscillating particle. The difference lies in the horizontal axis: one is a picture of all the particles at one moment, the other a record of one particle over time.

From a wave graph we read the amplitude and wavelength, and, knowing which way the wave travels, the direction each particle is moving.

In this lesson we read wave graphs.`,
    `给传播着波的绳子拍一张照片，就把它的形状定格了：波峰和波谷，相隔一个波长。这个形状的图像，位移对位置，就是**波形图**，它看起来和一个质点的振动图像（位移—时间图像）一模一样。区别在于横轴：一个是所有质点在同一时刻的"照片"，一个是同一质点在不同时刻的"录像"。

从波形图上可以读出振幅和波长；知道了波的传播方向，还能判断各质点的振动方向。

这节课学习读波的图像。`,
  ),
  knowledgePoints: [readWaveGraph, speedFromGraph, particleDirection],
};

// ---------------------------------------------------------------- the speed of a wave on a string

const stringT = [20, 40, 50, 80, 100, 120, 160, 200] as const;
const stringMu = ["0.002", "0.005", "0.008", "0.01", "0.02", "0.025", "0.05"] as const;

const speedFromTension: KnowledgePointDef = {
  id: "speed-from-tension-and-linear-density",
  title: t("Speed from tension and mass per length", "由张力和线密度求波速"),
  explanation: t(
    `The speed of a transverse wave on a stretched string depends on how hard it is pulled, the tension $F_{\\mathrm{T}}$, and how heavy it is, its mass per unit length $\\mu$:

$$v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}}.$$

A tighter string pulls each part back faster; a heavier one responds more slowly. A string of $\\mu = 0.01\\ \\mathrm{kg/m}$ under $100\\ \\mathrm{N}$ carries waves at $\\sqrt{\\frac{100}{0.01}} = 100\\ \\mathrm{m/s}$.

> **Watch out.** Take the square root; and the tension is on top: a tighter string is faster.`,
    `绷紧的弦上横波的传播速度取决于弦被拉得多紧，即张力 $F_{\\mathrm{T}}$，以及弦有多重，即单位长度的质量（线密度）$\\mu$：

$$v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}}.$$

弦越紧，每一部分被拉回得越快；弦越重，响应越慢。线密度 $\\mu = 0.01\\ \\mathrm{kg/m}$、张力 $100\\ \\mathrm{N}$ 的弦上，波速为 $\\sqrt{\\frac{100}{0.01}} = 100\\ \\mathrm{m/s}$。

> **注意。** 要开平方；张力在分子上：弦越紧，波越快。`,
  ),
  generate(rng) {
    const F = Q.of(rng.cycle(stringT));
    const mu = Q.parse(rng.pick(stringMu));
    const v = decimal(Math.sqrt(F.div(mu).toNumber()));
    return quantityProblem({
      prompt: t(
        `A string with a mass per unit length of $${qty(mu, "kg/m")}$ is stretched to a tension of $${qty(F, "N")}$. How fast do transverse waves travel along it?`,
        `线密度为 $${qty(mu, "kg/m")}$ 的弦被拉紧，张力为 $${qty(F, "N")}$。横波沿弦传播的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: F.div(mu), why: t("This is $v^{2}$: take its square root.", "这是 $v^{2}$：还要开平方。") },
        {
          value: decimal(Math.sqrt(mu.div(F).toNumber())),
          why: t(
            "The tension goes on top: $v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}}$.",
            "张力在分子上：$v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}}$。",
          ),
        },
        {
          value: decimal(Math.sqrt(F.mul(mu).toNumber())),
          why: t("Divide the tension by the mass per length, don't multiply.", "张力要除以线密度，而不是相乘。"),
        },
      ],
      solution: t(
        `The speed depends on the tension and the mass per unit length:

$$v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}} = \\sqrt{\\frac{${show(F)}}{${show(mu)}}} = \\sqrt{${show(F.div(mu))}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $\\mu v^{2} = ${show(mu)} \\times ${show(v)}^{2} \\approx ${show(mu.mul(v.pow(2)), 3)}\\ \\mathrm{N}$, the tension. ✓`,
        `波速取决于张力和线密度：

$$v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}} = \\sqrt{\\frac{${show(F)}}{${show(mu)}}} = \\sqrt{${show(F.div(mu))}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $\\mu v^{2} = ${show(mu)} \\times ${show(v)}^{2} \\approx ${show(mu.mul(v.pow(2)), 3)}\\ \\mathrm{N}$，正是张力。✓`,
      ),
    });
  },
};

const tensionForSpeed: KnowledgePointDef = {
  id: "tension-for-a-wave-speed",
  title: t("The tension for a wave speed", "达到某一波速所需的张力"),
  explanation: t(
    `Squaring $v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}}$ gives the tension a string needs for its waves to travel at a speed $v$:

$$F_{\\mathrm{T}} = \\mu v^{2}.$$

This is how a string instrument is tuned: tightening a string raises the speed of its waves, and with it the pitch. For $v = 200\\ \\mathrm{m/s}$ on a string of $\\mu = 0.005\\ \\mathrm{kg/m}$, $F_{\\mathrm{T}} = 0.005 \\times 200^{2} = 200\\ \\mathrm{N}$.

> **Watch out.** Square the speed. Doubling the speed needs four times the tension.`,
    `把 $v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}}$ 两边平方，得到使弦上波速为 $v$ 所需的张力：

$$F_{\\mathrm{T}} = \\mu v^{2}.$$

弦乐器就是这样调音的：把弦拧紧，弦上的波速增大，音调随之升高。要在 $\\mu = 0.005\\ \\mathrm{kg/m}$ 的弦上得到 $v = 200\\ \\mathrm{m/s}$，需要 $F_{\\mathrm{T}} = 0.005 \\times 200^{2} = 200\\ \\mathrm{N}$。

> **注意。** 速度要平方。速度加倍，张力要变为四倍。`,
  ),
  generate(rng) {
    const v = Q.of(rng.cycle([50, 80, 100, 120, 150, 200, 250, 300, 60, 90, 180]));
    const mu = Q.parse(rng.pick(stringMu));
    const F = mu.mul(v.pow(2));
    return quantityProblem({
      prompt: t(
        `A string has a mass per unit length of $${qty(mu, "kg/m")}$. To what tension must it be stretched for transverse waves to travel along it at $${qty(v, "m/s")}$?`,
        `一根弦的线密度为 $${qty(mu, "kg/m")}$。要使横波沿它以 $${qty(v, "m/s")}$ 传播，弦的张力应为多大？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        { value: mu.mul(v), why: t("Square the speed: $F_{\\mathrm{T}} = \\mu v^{2}$.", "速度要平方：$F_{\\mathrm{T}} = \\mu v^{2}$。") },
        {
          value: v.pow(2).div(mu),
          why: t("Multiply by the mass per length: $F_{\\mathrm{T}} = \\mu v^{2}$.", "要乘以线密度：$F_{\\mathrm{T}} = \\mu v^{2}$。"),
        },
      ],
      solution: t(
        `Squaring $v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}}$ gives $F_{\\mathrm{T}} = \\mu v^{2}$:

$$F_{\\mathrm{T}} = ${show(mu)} \\times ${show(v)}^{2} = ${qty(F, "N")}.$$

**Check.** $\\sqrt{\\frac{${show(F)}}{${show(mu)}}} = \\sqrt{${show(v.pow(2))}} = ${show(v)}\\ \\mathrm{m/s}$. ✓`,
        `把 $v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}}$ 平方，得 $F_{\\mathrm{T}} = \\mu v^{2}$：

$$F_{\\mathrm{T}} = ${show(mu)} \\times ${show(v)}^{2} = ${qty(F, "N")}.$$

**检验。** $\\sqrt{\\frac{${show(F)}}{${show(mu)}}} = \\sqrt{${show(v.pow(2))}} = ${show(v)}\\ \\mathrm{m/s}$。✓`,
      ),
    });
  },
};

const speedFromMassAndLength: KnowledgePointDef = {
  id: "speed-from-mass-and-length-of-a-string",
  title: t("Speed on a string of given mass and length", "已知弦的质量和长度求波速"),
  explanation: t(
    `The mass per unit length of a string is its mass divided by its length, in kilograms per metre:

$$\\mu = \\frac{m}{L}, \\qquad v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}} = \\sqrt{\\frac{F_{\\mathrm{T}}L}{m}}.$$

A string $2\\ \\mathrm{m}$ long with a mass of $10\\ \\mathrm{g}$ has $\\mu = \\frac{0.01}{2} = 0.005\\ \\mathrm{kg/m}$; under $45\\ \\mathrm{N}$ its waves travel at $\\sqrt{\\frac{45}{0.005}} \\approx 94.9\\ \\mathrm{m/s}$.

> **Watch out.** Convert grams to kilograms first, and use the mass per length, not the whole mass.`,
    `弦的线密度等于它的质量除以长度，单位是千克每米：

$$\\mu = \\frac{m}{L}, \\qquad v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}} = \\sqrt{\\frac{F_{\\mathrm{T}}L}{m}}.$$

长 $2\\ \\mathrm{m}$、质量 $10\\ \\mathrm{g}$ 的弦，$\\mu = \\frac{0.01}{2} = 0.005\\ \\mathrm{kg/m}$；在 $45\\ \\mathrm{N}$ 的张力下，波速为 $\\sqrt{\\frac{45}{0.005}} \\approx 94.9\\ \\mathrm{m/s}$。

> **注意。** 先把克化成千克；要用线密度，而不是整根弦的质量。`,
  ),
  generate(rng) {
    const grams = Q.of(rng.cycle([5, 8, 10, 12, 15, 20, 25, 4, 6]));
    const L = Q.parse(rng.pick(["0.5", "0.8", "1", "1.2", "1.5", "2", "2.5"]));
    const F = Q.of(rng.pick([20, 36, 45, 60, 80, 100]));
    const m = grams.div(Q.of(1000));
    const mu = m.div(L);
    const v = decimal(Math.sqrt(F.div(mu).toNumber()));
    return quantityProblem({
      prompt: t(
        `A string $${qty(L, "m")}$ long has a mass of $${qty(grams, "g")}$ and is stretched to a tension of $${qty(F, "N")}$. How fast do transverse waves travel along it?`,
        `一根长 $${qty(L, "m")}$、质量 $${qty(grams, "g")}$ 的弦被拉紧，张力为 $${qty(F, "N")}$。横波沿弦传播的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: decimal(Math.sqrt(F.div(grams.div(L)).toNumber())),
          why: t("Convert the mass to kilograms before dividing.", "相除之前，先把质量化成千克。"),
        },
        {
          value: decimal(Math.sqrt(F.div(m).toNumber())),
          why: t(
            "Use the mass per unit length, $\\mu = \\frac{m}{L}$, not the whole mass.",
            "要用线密度 $\\mu = \\frac{m}{L}$，而不是整根弦的质量。",
          ),
        },
        {
          value: decimal(Math.sqrt(F.div(m.mul(L)).toNumber())),
          why: t("Divide the mass by the length: $\\mu = \\frac{m}{L}$.", "要用质量除以长度：$\\mu = \\frac{m}{L}$。"),
        },
      ],
      solution: t(
        `The mass per unit length is

$$\\mu = \\frac{m}{L} = \\frac{${show(m)}}{${show(L)}} ${approx(mu)} ${qty(mu, "kg/m")},$$

so the speed is $v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}} = \\sqrt{\\frac{${show(F)}}{${show(mu)}}} ${approx(v)} ${qty(v, "m/s")}$.

**Check.** $\\sqrt{\\frac{F_{\\mathrm{T}}L}{m}} = \\sqrt{\\frac{${show(F)} \\times ${show(L)}}{${show(m)}}}$ gives the same, $${show(v)}\\ \\mathrm{m/s}$. ✓`,
        `线密度为

$$\\mu = \\frac{m}{L} = \\frac{${show(m)}}{${show(L)}} ${approx(mu)} ${qty(mu, "kg/m")},$$

所以波速 $v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}} = \\sqrt{\\frac{${show(F)}}{${show(mu)}}} ${approx(v)} ${qty(v, "m/s")}$。

**检验。** 用 $\\sqrt{\\frac{F_{\\mathrm{T}}L}{m}} = \\sqrt{\\frac{${show(F)} \\times ${show(L)}}{${show(m)}}}$ 计算，结果相同，为 $${show(v)}\\ \\mathrm{m/s}$。✓`,
      ),
    });
  },
};

/** waveSpeedOnAString teaches v = √(T/μ). */
export const waveSpeedOnAString: TopicDef = {
  id: "wave-speed-on-a-string",
  title: t("The Speed of a Wave on a String", "弦上的波速"),
  summary: t(
    "Find the speed of waves on a stretched string from its tension and mass per unit length, and the tension for a given speed.",
    "由张力和线密度求弦上的波速，以及达到某一波速所需的张力。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["the-wave-equation"],
  encompasses: [],
  intro: t(
    `Why does a guitarist turn a peg to tune a string, and why are the low strings thick? Both change how fast waves travel along the string, which sets the note it plays.

The speed of a wave on a string depends only on the string: on the tension pulling each piece back into line, and on the mass per unit length that resists being moved. Neither the amplitude nor the frequency of the wave matters:

$$v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}}.$$

In this lesson we find wave speeds on strings and the tensions they need.`,
    `吉他手为什么要拧弦钮来调音？低音弦为什么粗？两者改变的都是波沿弦传播的速度，而它决定了弦发出的音。

弦上的波速只取决于弦本身：取决于把每一小段拉回原位的张力，以及阻碍它运动的线密度。波的振幅和频率都没有影响：

$$v = \\sqrt{\\frac{F_{\\mathrm{T}}}{\\mu}}.$$

这节课求弦上的波速以及所需的张力。`,
  ),
  knowledgePoints: [speedFromTension, tensionForSpeed, speedFromMassAndLength],
};

// ---------------------------------------------------------------- superposition and interference

/** pulses are pairs of pulse heights in centimetres, the second on the same side or the opposite side. */
const pulses = [
  [3, 2],
  [4, 1],
  [5, 3],
  [2, 2],
  [6, 4],
  [3, 1],
  [5, 2],
  [4, 3],
  [6, 1],
  [7, 3],
  [5, 4],
] as const;

const overlappingPulses: KnowledgePointDef = {
  id: "overlapping-pulses",
  title: t("Pulses that overlap", "相遇的脉冲"),
  explanation: t(
    `When two waves meet in a medium, each particle's displacement is the **sum** of the displacements the two waves would give it alone: the **principle of superposition**. Displacements on opposite sides of the rest position count with opposite signs.

Two pulses $3\\ \\mathrm{cm}$ and $2\\ \\mathrm{cm}$ high on the same side give a peak of $5\\ \\mathrm{cm}$ as they overlap; on opposite sides, $3 - 2 = 1\\ \\mathrm{cm}$. Afterwards each pulse goes on unchanged, as if the other had never been there.

> **Watch out.** Add the displacements with their signs; the pulses do not bounce off each other or lose their shape for good.`,
    `两列波在介质中相遇时，每个质点的位移等于两列波单独传播时引起的位移的**矢量和**，这就是**波的叠加原理**。在平衡位置两侧的位移，符号相反。

高 $3\\ \\mathrm{cm}$ 和 $2\\ \\mathrm{cm}$ 的两个脉冲在同侧时，重叠处的峰高为 $5\\ \\mathrm{cm}$；在两侧时，为 $3 - 2 = 1\\ \\mathrm{cm}$。相遇之后，两个脉冲各自保持原状继续传播，好像没有遇到过对方一样。

> **注意。** 位移要带符号相加；脉冲不会相互弹开，也不会永久改变形状。`,
  ),
  generate(rng) {
    const [a, b] = rng.cycle(pulses);
    const same = rng.cycle([true, false, false, true, false, true, true]);
    if (!same && a === b) {
      // Two equal pulses on opposite sides cancel; ask instead for the height after they have passed.
      return quantityProblem({
        prompt: t(
          `Two pulses travel towards each other along a rope, one $${a}\\ \\mathrm{cm}$ above the rope and one $${b}\\ \\mathrm{cm}$ below it, of the same shape. They overlap exactly, and then pass. How high is the upward pulse after they have passed each other?`,
          `两个形状相同的脉冲沿绳相向传播，一个在绳上方高 $${a}\\ \\mathrm{cm}$，一个在绳下方深 $${b}\\ \\mathrm{cm}$。它们恰好完全重叠，然后彼此穿过。穿过之后，向上的脉冲有多高？`,
        ),
        answer: Q.of(a),
        unit: "cm",
        mistakes: [
          {
            value: Q.of(a + b),
            why: t("The pulses add only while they overlap; afterwards each goes on unchanged.", "脉冲只在重叠时叠加；之后各自保持原状。"),
          },
        ],
        solution: t(
          `While they overlap exactly, the displacements $+${a}$ and $-${b}$ cancel and the rope is momentarily flat. But each pulse still carries its own energy and motion, and after they pass each continues unchanged:

$$\\text{height} = ${qty(Q.of(a), "cm")}.$$

**Check.** Superposition adds displacements only where waves overlap; it does not change either wave, so the pulse keeps its $${a}\\ \\mathrm{cm}$. ✓`,
          `恰好完全重叠时，位移 $+${a}$ 和 $-${b}$ 抵消，绳子这一刻是平直的。但每个脉冲仍带着自己的能量和运动，穿过之后各自保持原状继续传播：

$$\\text{高度} = ${qty(Q.of(a), "cm")}.$$

**检验。** 叠加只发生在两列波重叠的地方，并不改变任何一列波，所以脉冲仍高 $${a}\\ \\mathrm{cm}$。✓`,
        ),
      });
    }
    const y = same ? a + b : a - b;
    return quantityProblem({
      prompt: same
        ? t(
            `Two pulses of the same shape travel towards each other along a rope, both above it, one $${a}\\ \\mathrm{cm}$ high and one $${b}\\ \\mathrm{cm}$ high. What is the greatest displacement of the rope at the moment they overlap exactly?`,
            `两个形状相同的脉冲沿绳相向传播，都在绳的上方，一个高 $${a}\\ \\mathrm{cm}$，一个高 $${b}\\ \\mathrm{cm}$。它们恰好完全重叠时，绳的最大位移是多少？`,
          )
        : t(
            `Two pulses of the same shape travel towards each other along a rope, one $${a}\\ \\mathrm{cm}$ above it and one $${b}\\ \\mathrm{cm}$ below it. What is the greatest displacement of the rope at the moment they overlap exactly?`,
            `两个形状相同的脉冲沿绳相向传播，一个在绳上方高 $${a}\\ \\mathrm{cm}$，一个在绳下方深 $${b}\\ \\mathrm{cm}$。它们恰好完全重叠时，绳的最大位移是多少？`,
          ),
      answer: Q.of(y),
      unit: "cm",
      mistakes: same
        ? [
            { value: Q.of(a - b), why: t("Both pulses are on the same side: their displacements add.", "两个脉冲在同一侧：位移相加。") },
            { value: Q.of(a), why: t("Where they overlap, the displacements of both pulses add.", "在重叠处，两个脉冲的位移相加。") },
          ]
        : [
            {
              value: Q.of(a + b),
              why: t(
                "The pulses are on opposite sides: one displacement is negative, so they partly cancel.",
                "两个脉冲在两侧：一个位移为负，它们部分抵消。",
              ),
            },
            {
              value: Q.of(a),
              why: t("Where they overlap, the displacements of both pulses add, with their signs.", "在重叠处，两个脉冲的位移带符号相加。"),
            },
          ],
      solution: t(
        `By the principle of superposition the displacement where the pulses overlap is the sum of theirs, taking up as positive:

$$y = ${a} + ${same ? b : `(-${b})`} = ${qty(Q.of(y), "cm")}.$$

**Check.** ${same ? "Two pulses on the same side reinforce each other: the result is higher than either." : "Pulses on opposite sides partly cancel: the result is less than the larger one, on its side."} ✓`,
        `由叠加原理，重叠处的位移等于两个脉冲位移之和，取向上为正：

$$y = ${a} + ${same ? b : `(-${b})`} = ${qty(Q.of(y), "cm")}.$$

**检验。** ${same ? "同侧的两个脉冲相互加强：结果比任何一个都高。" : "两侧的脉冲部分抵消：结果比大的那个小，且在它的一侧。"}✓`,
      ),
    });
  },
};

/** paths are listener positions as (distance to one speaker, distance to the other) in metres, with a wavelength. */
const paths = [
  { r1: "3", r2: "4", lambda: "0.5" },
  { r1: "5", r2: "5.75", lambda: "0.5" },
  { r1: "4", r2: "4.6", lambda: "0.8" },
  { r1: "2", r2: "3.6", lambda: "0.8" },
  { r1: "6", r2: "6.5", lambda: "1" },
  { r1: "3.5", r2: "5", lambda: "1" },
  { r1: "4", r2: "4.3", lambda: "1.2" },
  { r1: "2.5", r2: "4.9", lambda: "1.2" },
  { r1: "5", r2: "6.4", lambda: "0.4" },
  { r1: "3", r2: "3.2", lambda: "0.4" },
  { r1: "7", r2: "8.5", lambda: "2" },
  { r1: "4.2", r2: "5.6", lambda: "0.56" },
] as const;

const constructiveOrDestructive: KnowledgePointDef = {
  id: "constructive-or-destructive",
  title: t("Path difference and interference", "波程差与干涉"),
  explanation: t(
    `Two sources that vibrate in step, with the same frequency, are **coherent**. Where their waves meet, what happens depends on the **path difference** $\\Delta r = |r_1 - r_2|$, how much farther one wave has come:

- $\\Delta r = n\\lambda$ (a whole number of wavelengths): crest meets crest, **constructive** interference, the largest amplitude;
- $\\Delta r = \\left(n + \\frac{1}{2}\\right)\\lambda$: crest meets trough, **destructive** interference, the smallest amplitude.

Between two loudspeakers playing one note, a listener walking across hears it loud and quiet by turns.

> **Watch out.** Divide the path difference by the wavelength, and look at what is left over: a whole number is loud, a half is quiet, anything else is in between.`,
    `两个频率相同、振动步调一致的波源叫做**相干波源**。它们的波相遇时，结果取决于**波程差** $\\Delta r = |r_1 - r_2|$，即一列波比另一列多走的路程：

- $\\Delta r = n\\lambda$（波长的整数倍）：波峰与波峰相遇，**振动加强**，振幅最大；
- $\\Delta r = \\left(n + \\frac{1}{2}\\right)\\lambda$：波峰与波谷相遇，**振动减弱**，振幅最小。

两个播放同一个音的扬声器之间，走动的听者会听到声音时强时弱。

> **注意。** 用波程差除以波长，看余下的部分：整数倍是加强，多半个波长是减弱，其他情况介于两者之间。`,
  ),
  generate(rng) {
    const p = rng.cycle(paths);
    const r1 = Q.parse(p.r1);
    const r2 = Q.parse(p.r2);
    const lambda = Q.parse(p.lambda);
    const d = r2.sub(r1);
    const ratio = d.div(lambda);
    const frac = ratio.toNumber() - Math.floor(ratio.toNumber());
    const kind = Math.abs(frac) < 1e-9 ? "loud" : Math.abs(frac - 0.5) < 1e-9 ? "quiet" : "between";
    const loud = t("a loud sound: constructive interference", "响亮的声音：振动加强");
    const quiet = t("a very quiet sound: destructive interference", "很弱的声音：振动减弱");
    const between = t("neither the loudest nor the quietest sound", "既不是最响也不是最弱的声音");
    const none = t("the same sound as from either speaker alone: sounds do not interfere", "与单个扬声器一样的声音：声波不会干涉");
    const correct = kind === "loud" ? loud : kind === "quiet" ? quiet : between;
    return choiceProblem(rng, {
      prompt: t(
        `Two loudspeakers, driven in step by the same signal, give out sound of wavelength $${qty(lambda, "m")}$. A listener stands $${qty(r1, "m")}$ from one and $${qty(r2, "m")}$ from the other. What does the listener hear?`,
        `两个扬声器由同一信号同步驱动，发出波长为 $${qty(lambda, "m")}$ 的声音。听者与一个扬声器相距 $${qty(r1, "m")}$，与另一个相距 $${qty(r2, "m")}$。听者听到的是什么？`,
      ),
      correct,
      wrong: [loud, quiet, between, none]
        .filter((x) => x !== correct)
        .map((text) => ({
          text,
          why:
            text === none
              ? t(
                  "Sound from two coherent sources does interfere: the waves add where they meet.",
                  "两个相干声源发出的声波会干涉：它们在相遇处叠加。",
                )
              : t(
                  "Work out the path difference in wavelengths: whole numbers give loud, halves give quiet.",
                  "把波程差换算成波长的倍数：整数倍加强，多半个波长减弱。",
                ),
        })),
      solution: t(
        `The path difference is $\\Delta r = ${show(r2)} - ${show(r1)} = ${show(d)}\\ \\mathrm{m}$, which is $\\frac{${show(d)}}{${show(lambda)}} ${approx(ratio)} ${show(ratio)}$ wavelengths. ${kind === "loud" ? "A whole number: the waves arrive in step and the listener hears **a loud sound**." : kind === "quiet" ? "A whole number and a half: crest meets trough and the listener hears **a very quiet sound**." : "Neither a whole number nor a half: the waves are partly out of step, so the sound is **neither the loudest nor the quietest**."}

**Check.** ${kind === "loud" ? `$${show(ratio)} \\times ${show(lambda)} = ${show(d)}$: a whole number of wavelengths.` : kind === "quiet" ? `$${show(ratio)} \\times ${show(lambda)} = ${show(d)}$: half a wavelength over a whole number.` : `Loud needs a whole number of wavelengths and quiet a whole number and a half; $${show(ratio)}$ is neither.`} ✓`,
        `波程差 $\\Delta r = ${show(r2)} - ${show(r1)} = ${show(d)}\\ \\mathrm{m}$，是 $\\frac{${show(d)}}{${show(lambda)}} ${approx(ratio)} ${show(ratio)}$ 个波长。${kind === "loud" ? "是整数：两列波步调一致地到达，听者听到**响亮的声音**。" : kind === "quiet" ? "是整数加半个：波峰与波谷相遇，听者听到**很弱的声音**。" : "既不是整数，也不是整数加半个：两列波部分错开，声音**既不是最响也不是最弱**。"}

**检验。** ${kind === "loud" ? `$${show(ratio)} \\times ${show(lambda)} = ${show(d)}$：波长的整数倍。` : kind === "quiet" ? `$${show(ratio)} \\times ${show(lambda)} = ${show(d)}$：整数倍再多半个波长。` : `加强需要波长的整数倍，减弱需要再多半个；$${show(ratio)}$ 两者都不是。`}✓`,
      ),
    });
  },
};

const cancellationFrequency: KnowledgePointDef = {
  id: "frequency-for-interference",
  title: t("The frequency for loud or quiet", "加强或减弱的频率"),
  explanation: t(
    `At a point with path difference $\\Delta r$ from two speakers in step, the lowest frequency heard loud is the one whose wavelength fits once, $\\lambda = \\Delta r$; the lowest heard quiet has half a wavelength over, $\\lambda = 2\\Delta r$:

$$f_{\\text{loud}} = \\frac{v}{\\Delta r}, \\qquad f_{\\text{quiet}} = \\frac{v}{2\\Delta r}.$$

With $\\Delta r = 0.5\\ \\mathrm{m}$ and sound at $340\\ \\mathrm{m/s}$, the lowest note cancelled there is $\\frac{340}{1} = 340\\ \\mathrm{Hz}$.

> **Watch out.** For cancellation the path difference is **half** a wavelength, so the wavelength is twice the path difference.`,
    `在与两个同步扬声器的波程差为 $\\Delta r$ 的点，听起来加强的最低频率，其波长恰好等于波程差，$\\lambda = \\Delta r$；听起来减弱的最低频率，波程差是半个波长，$\\lambda = 2\\Delta r$：

$$f_{\\text{加强}} = \\frac{v}{\\Delta r}, \\qquad f_{\\text{减弱}} = \\frac{v}{2\\Delta r}.$$

$\\Delta r = 0.5\\ \\mathrm{m}$、声速 $340\\ \\mathrm{m/s}$ 时，在那里被抵消的最低音为 $\\frac{340}{1} = 340\\ \\mathrm{Hz}$。

> **注意。** 减弱时波程差是**半个**波长，所以波长是波程差的两倍。`,
  ),
  generate(rng) {
    const d = Q.parse(rng.cycle(["0.5", "0.4", "0.85", "1", "0.25", "0.2", "0.68", "1.7", "0.34", "0.1", "0.8"]));
    const quiet = rng.pick([true, false]);
    const v = Q.of(340);
    const f = quiet ? v.div(d.mul(Q.of(2))) : v.div(d);
    return quantityProblem({
      prompt: quiet
        ? t(
            `Two loudspeakers are driven in step by one signal. At a point $${qty(d, "m")}$ farther from one speaker than from the other, what is the lowest frequency of sound that is cancelled? Take the speed of sound as $${qty(v, "m/s")}$.`,
            `两个扬声器由同一信号同步驱动。在与一个扬声器的距离比与另一个远 $${qty(d, "m")}$ 的点，被抵消的声音的最低频率是多少？取声速为 $${qty(v, "m/s")}$。`,
          )
        : t(
            `Two loudspeakers are driven in step by one signal. At a point $${qty(d, "m")}$ farther from one speaker than from the other, what is the lowest frequency of sound that is heard loudest? Take the speed of sound as $${qty(v, "m/s")}$.`,
            `两个扬声器由同一信号同步驱动。在与一个扬声器的距离比与另一个远 $${qty(d, "m")}$ 的点，听起来最响的声音的最低频率是多少？取声速为 $${qty(v, "m/s")}$。`,
          ),
      answer: f,
      unit: "Hz",
      mistakes: quiet
        ? [
            {
              value: v.div(d),
              why: t(
                "For cancellation the path difference is half a wavelength: $\\lambda = 2\\Delta r$.",
                "减弱时波程差是半个波长：$\\lambda = 2\\Delta r$。",
              ),
            },
            {
              value: v.mul(d.mul(Q.of(2))),
              why: t("Divide the speed by the wavelength: $f = \\frac{v}{\\lambda}$.", "要用波速除以波长：$f = \\frac{v}{\\lambda}$。"),
            },
          ]
        : [
            {
              value: v.div(d.mul(Q.of(2))),
              why: t(
                "That frequency is cancelled. Loudest needs a whole wavelength: $\\lambda = \\Delta r$.",
                "那个频率被抵消了。最响需要整数个波长：$\\lambda = \\Delta r$。",
              ),
            },
            {
              value: v.mul(d),
              why: t("Divide the speed by the wavelength: $f = \\frac{v}{\\lambda}$.", "要用波速除以波长：$f = \\frac{v}{\\lambda}$。"),
            },
          ],
      solution: quiet
        ? t(
            `The longest wavelength cancelled has the path difference equal to half of it: $\\lambda = 2\\Delta r = ${show(d.mul(Q.of(2)))}\\ \\mathrm{m}$. The lowest frequency belongs to the longest wavelength:

$$f = \\frac{v}{\\lambda} = \\frac{${show(v)}}{${show(d.mul(Q.of(2)))}} ${approx(f)} ${qty(f, "Hz")}.$$

**Check.** At $${show(f)}\\ \\mathrm{Hz}$ the path difference $${show(d)}\\ \\mathrm{m}$ is $\\frac{1}{2}$ wavelength: crest meets trough. ✓`,
            `被抵消的最长波长，其一半等于波程差：$\\lambda = 2\\Delta r = ${show(d.mul(Q.of(2)))}\\ \\mathrm{m}$。最低的频率对应最长的波长：

$$f = \\frac{v}{\\lambda} = \\frac{${show(v)}}{${show(d.mul(Q.of(2)))}} ${approx(f)} ${qty(f, "Hz")}.$$

**检验。** 在 $${show(f)}\\ \\mathrm{Hz}$ 时，波程差 $${show(d)}\\ \\mathrm{m}$ 是 $\\frac{1}{2}$ 个波长：波峰与波谷相遇。✓`,
          )
        : t(
            `The longest wavelength heard loudest fits the path difference exactly once: $\\lambda = \\Delta r = ${show(d)}\\ \\mathrm{m}$. The lowest frequency belongs to the longest wavelength:

$$f = \\frac{v}{\\lambda} = \\frac{${show(v)}}{${show(d)}} ${approx(f)} ${qty(f, "Hz")}.$$

**Check.** At $${show(f)}\\ \\mathrm{Hz}$ the path difference is exactly one wavelength: crest meets crest. ✓`,
            `听起来最响的最长波长恰好等于波程差：$\\lambda = \\Delta r = ${show(d)}\\ \\mathrm{m}$。最低的频率对应最长的波长：

$$f = \\frac{v}{\\lambda} = \\frac{${show(v)}}{${show(d)}} ${approx(f)} ${qty(f, "Hz")}.$$

**检验。** 在 $${show(f)}\\ \\mathrm{Hz}$ 时，波程差恰好是一个波长：波峰与波峰相遇。✓`,
          ),
    });
  },
};

/** superpositionAndInterference teaches adding waves and the interference of two coherent sources. */
export const superpositionAndInterference: TopicDef = {
  id: "superposition-and-interference",
  title: t("Superposition and Interference", "波的叠加与干涉"),
  summary: t(
    "Add the displacements of overlapping waves, and tell from the path difference where two coherent sources interfere constructively or destructively.",
    "求重叠的波的合位移，并由波程差判断两个相干波源在何处振动加强或减弱。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["wave-graphs"],
  encompasses: [],
  intro: t(
    `Two people can talk across a room at once, and each voice reaches the other side unharmed. Waves pass through each other: where they overlap the medium does both things at once, its displacement the sum of the two, and afterwards each wave goes on as before.

When two sources vibrate in step, this adding builds a fixed pattern: places where crest always meets crest and the waves reinforce each other, and places where crest meets trough and they cancel. That is **interference**, and noise-cancelling headphones use it to silence sound with sound.

In this lesson we add overlapping waves and find where two sources interfere.`,
    `两个人可以同时隔着房间说话，每个人的声音都完好地传到对面。波可以彼此穿过：在重叠的地方，介质同时参与两个振动，位移是两者之和；相遇之后，每列波都照旧传播。

两个波源步调一致地振动时，这种叠加形成稳定的图样：有些地方总是波峰与波峰相遇，振动加强；有些地方总是波峰与波谷相遇，振动减弱。这就是**干涉**，降噪耳机正是用声音来消除声音。

这节课求重叠的波的合位移，并判断两个波源在何处加强或减弱。`,
  ),
  knowledgePoints: [overlappingPulses, constructiveOrDestructive, cancellationFrequency],
};

// ---------------------------------------------------------------- standing waves on strings

/** standingString draws the nth harmonic of a string of length L fixed at both ends, as its two extreme shapes. */
function standingString(n: number, L: number, A: number) {
  const points = (sign: number) =>
    Array.from({ length: 121 }, (_, i): [number, number] => {
      const x = (L * i) / 120;
      return [x, sign * A * Math.sin((n * Math.PI * x) / L)];
    });
  const marks: GraphMark[] = [
    { kind: "line", points: points(1), accent: true },
    { kind: "line", points: points(-1), accent: true, dashed: true },
  ];
  return {
    svg: graph(
      { xMax: L * 1.1, xStep: L / (2 * n), yMin: -A - 1, yMax: A + 1, yStep: 1, xName: "x/m", yName: "y/cm", xLabelEvery: 2 },
      marks,
    ),
    alt: t(
      `A standing wave on a string ${L} m long fixed at both ends: the string's two extreme shapes, ${n} loops between ${n + 1} nodes, with amplitude ${A} cm at the antinodes.`,
      `两端固定、长 ${L} m 的弦上的驻波：画出弦的两个极端形状，${n + 1} 个波节之间有 ${n} 个波腹段，波腹处振幅 ${A} cm。`,
    ),
  };
}

const harmonicWavelength: KnowledgePointDef = {
  id: "wavelength-of-a-harmonic",
  title: t("The wavelength of a standing wave", "驻波的波长"),
  explanation: t(
    `Waves travelling both ways along a string fixed at both ends, reflected at each end, superpose into a **standing wave**: a pattern that does not move along, with **nodes** that never move and **antinodes** between them that swing the most. The ends are nodes, so the string holds a whole number $n$ of loops, each half a wavelength long:

$$L = n\\frac{\\lambda}{2}, \\qquad \\lambda_n = \\frac{2L}{n}.$$

{{figure 0}}

Here a string of $1.2\\ \\mathrm{m}$ vibrates in $3$ loops, so $\\lambda = \\frac{2 \\times 1.2}{3} = 0.8\\ \\mathrm{m}$.

> **Watch out.** Each loop is **half** a wavelength: one loop means $\\lambda = 2L$, not $L$.`,
    `两端固定的弦上，向两个方向传播并在两端反射的波叠加成**驻波**：波形不向前移动，有始终不动的**波节**，波节之间振动最强的是**波腹**。两端是波节，所以弦上有整数 $n$ 个"段"，每段长半个波长：

$$L = n\\frac{\\lambda}{2}, \\qquad \\lambda_n = \\frac{2L}{n}.$$

{{figure 0}}

图中长 $1.2\\ \\mathrm{m}$ 的弦振动成 $3$ 段，所以 $\\lambda = \\frac{2 \\times 1.2}{3} = 0.8\\ \\mathrm{m}$。

> **注意。** 每一段是**半个**波长：只有一段时 $\\lambda = 2L$，而不是 $L$。`,
  ),
  figures: [standingString(3, 1.2, 3)],
  generate(rng) {
    const n = rng.cycle([1, 2, 3, 4, 5, 6, 3, 2, 4]);
    const L = Q.parse(rng.pick(["0.6", "0.65", "0.8", "1", "1.2", "1.5", "2"]));
    const lambda = L.mul(Q.of(2)).div(Q.of(n));
    const what = rng.pick([
      { en: "A guitar string", zh: "一根吉他弦" },
      { en: "A stretched rope fixed at both ends", zh: "两端固定的一根绷紧的绳子" },
      { en: "A wire held between two clamps", zh: "两个夹子之间夹紧的一根金属丝" },
    ]);
    const loops = n === 1 ? t("a single loop", "1 段") : t(`${n} loops`, `${n} 段`);
    return quantityProblem({
      prompt: t(
        `${what.en}, $${qty(L, "m")}$ long between its fixed ends, vibrates as a standing wave of ${loops.en}. What is the wavelength?`,
        `${what.zh}，两个固定端之间长 $${qty(L, "m")}$，振动形成驻波，分为 ${loops["zh-CN"]}。波长是多少？`,
      ),
      answer: lambda,
      unit: "m",
      mistakes: [
        {
          value: L.div(Q.of(n)),
          why: t(
            "Each loop is half a wavelength, not a whole one: $\\lambda = \\frac{2L}{n}$.",
            "每段是半个波长，而不是一个：$\\lambda = \\frac{2L}{n}$。",
          ),
        },
        {
          value: L.mul(Q.of(2 * n)),
          why: t("Divide by the number of loops: more loops mean shorter waves.", "要除以段数：段数越多，波长越短。"),
        },
      ],
      solution: t(
        `The ends are nodes and each loop between neighbouring nodes is half a wavelength, so $${n}$ loops fill the string: $L = ${n} \\times \\frac{\\lambda}{2}$. Hence

$$\\lambda = \\frac{2L}{n} = \\frac{2 \\times ${show(L)}}{${n}} ${approx(lambda)} ${qty(lambda, "m")}.$$

**Check.** $${n}$ half-wavelengths of $${show(lambda.div(Q.of(2)))}\\ \\mathrm{m}$ make $${show(L)}\\ \\mathrm{m}$, the length of the string. ✓`,
        `两端是波节，相邻波节之间的每一段长半个波长，$${n}$ 段占满整根弦：$L = ${n} \\times \\frac{\\lambda}{2}$。所以

$$\\lambda = \\frac{2L}{n} = \\frac{2 \\times ${show(L)}}{${n}} ${approx(lambda)} ${qty(lambda, "m")}.$$

**检验。** $${n}$ 个 $${show(lambda.div(Q.of(2)))}\\ \\mathrm{m}$ 的半波长合起来是 $${show(L)}\\ \\mathrm{m}$，正是弦长。✓`,
      ),
    });
  },
};

const harmonicFrequency: KnowledgePointDef = {
  id: "frequency-of-a-harmonic",
  title: t("The frequencies of a string", "弦的固有频率"),
  explanation: t(
    `With $\\lambda_n = \\frac{2L}{n}$ and $v = f\\lambda$, a string can vibrate only at the frequencies

$$f_n = \\frac{nv}{2L} = nf_1, \\qquad f_1 = \\frac{v}{2L}.$$

The lowest, $f_1$, is the **fundamental**; the others, whole multiples of it, are the **harmonics**. A string $0.65\\ \\mathrm{m}$ long whose waves travel at $286\\ \\mathrm{m/s}$ has $f_1 = \\frac{286}{1.3} = 220\\ \\mathrm{Hz}$, and its third harmonic is $660\\ \\mathrm{Hz}$.

> **Watch out.** The $n$th harmonic has $n$ loops and $n$ times the fundamental frequency; its wavelength is $\\frac{2L}{n}$, not $2L$.`,
    `由 $\\lambda_n = \\frac{2L}{n}$ 和 $v = f\\lambda$，弦只能以下列频率振动：

$$f_n = \\frac{nv}{2L} = nf_1, \\qquad f_1 = \\frac{v}{2L}.$$

最低的 $f_1$ 叫做**基频**；其余的是它的整数倍，叫做**谐频**（第 $n$ 次谐波）。长 $0.65\\ \\mathrm{m}$、波速 $286\\ \\mathrm{m/s}$ 的弦，$f_1 = \\frac{286}{1.3} = 220\\ \\mathrm{Hz}$，第三次谐波为 $660\\ \\mathrm{Hz}$。

> **注意。** 第 $n$ 次谐波有 $n$ 段，频率是基频的 $n$ 倍；它的波长是 $\\frac{2L}{n}$，而不是 $2L$。`,
  ),
  generate(rng) {
    const fromSpeed = rng.cycle([true, false, true]);
    const n = rng.cycle([1, 2, 3, 4, 5]);
    if (fromSpeed) {
      const v = Q.of(rng.pick([120, 180, 240, 286, 300, 360, 400]));
      const L = Q.parse(rng.pick(["0.6", "0.65", "0.75", "0.8", "1", "1.2"]));
      const f = v.mul(Q.of(n)).div(L.mul(Q.of(2)));
      const which =
        n === 1
          ? t("its fundamental", "它的基频")
          : t(
              `the frequency of its ${n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`} harmonic, with ${n} loops`,
              `它分为 ${n} 段时的频率（第 ${n} 次谐波）`,
            );
      return quantityProblem({
        prompt: t(
          `Waves travel at $${qty(v, "m/s")}$ along a string $${qty(L, "m")}$ long, fixed at both ends. What is ${which.en}?`,
          `两端固定、长 $${qty(L, "m")}$ 的弦上，波速为 $${qty(v, "m/s")}$。${which["zh-CN"]}是多少？`,
        ),
        answer: f,
        unit: "Hz",
        mistakes: [
          {
            value: v.mul(Q.of(n)).div(L),
            why: t("The wavelength is $\\frac{2L}{n}$: each loop is half a wavelength.", "波长是 $\\frac{2L}{n}$：每段是半个波长。"),
          },
          ...(n > 1
            ? [
                {
                  value: v.div(L.mul(Q.of(2))),
                  why: t(
                    `That is the fundamental. With ${n} loops the frequency is ${n} times it.`,
                    `那是基频。分为 ${n} 段时，频率是它的 ${n} 倍。`,
                  ),
                },
              ]
            : []),
          {
            value: v.mul(L.mul(Q.of(2))).div(Q.of(n)),
            why: t("Divide the speed by the wavelength: $f = \\frac{v}{\\lambda}$.", "要用波速除以波长：$f = \\frac{v}{\\lambda}$。"),
          },
        ],
        solution: t(
          `With $${n}$ loop${n === 1 ? "" : "s"} the wavelength is $\\lambda = \\frac{2L}{${n}} ${approx(L.mul(Q.of(2)).div(Q.of(n)))} ${show(L.mul(Q.of(2)).div(Q.of(n)))}\\ \\mathrm{m}$, so

$$f = \\frac{v}{\\lambda} = \\frac{${n} \\times ${show(v)}}{2 \\times ${show(L)}} ${approx(f)} ${qty(f, "Hz")}.$$

**Check.** The fundamental is $\\frac{${show(v)}}{${show(L.mul(Q.of(2)))}} ${approx(f.div(Q.of(n)))} ${show(f.div(Q.of(n)))}\\ \\mathrm{Hz}$, and $${n}$ times it is $${show(f)}\\ \\mathrm{Hz}$. ✓`,
          `分为 $${n}$ 段时，波长 $\\lambda = \\frac{2L}{${n}} ${approx(L.mul(Q.of(2)).div(Q.of(n)))} ${show(L.mul(Q.of(2)).div(Q.of(n)))}\\ \\mathrm{m}$，所以

$$f = \\frac{v}{\\lambda} = \\frac{${n} \\times ${show(v)}}{2 \\times ${show(L)}} ${approx(f)} ${qty(f, "Hz")}.$$

**检验。** 基频为 $\\frac{${show(v)}}{${show(L.mul(Q.of(2)))}} ${approx(f.div(Q.of(n)))} ${show(f.div(Q.of(n)))}\\ \\mathrm{Hz}$，它的 $${n}$ 倍是 $${show(f)}\\ \\mathrm{Hz}$。✓`,
        ),
      });
    }
    const f1 = Q.of(rng.pick([110, 131, 147, 196, 220, 262, 330]));
    const m = n + 1;
    const f = f1.mul(Q.of(m));
    return quantityProblem({
      prompt: t(
        `A string fixed at both ends has a fundamental frequency of $${qty(f1, "Hz")}$. What is its frequency when it vibrates in $${m}$ loops?`,
        `两端固定的弦，基频为 $${qty(f1, "Hz")}$。它振动成 $${m}$ 段时的频率是多少？`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: [
        {
          value: f1.div(Q.of(m)),
          why: t(
            "More loops mean shorter waves and a higher frequency: multiply by the number of loops.",
            "段数越多，波长越短，频率越高：要乘以段数。",
          ),
        },
        {
          value: f1.mul(Q.of(m + 1)),
          why: t(`${m} loops is the ${m}th harmonic, $f_{${m}} = ${m}f_1$.`, `${m} 段是第 ${m} 次谐波，$f_{${m}} = ${m}f_1$。`),
        },
      ],
      solution: t(
        `With $${m}$ loops the wavelength is $\\frac{1}{${m}}$ of the fundamental's, $\\frac{2L}{${m}}$ instead of $2L$, and the speed on the string is the same. So the frequency is $${m}$ times as high:

$$f_{${m}} = ${m}f_1 = ${m} \\times ${show(f1)} = ${qty(f, "Hz")}.$$

**Check.** $f\\lambda$ is unchanged: $${show(f)} \\times \\frac{2L}{${m}} = ${show(f1)} \\times 2L$. ✓`,
        `振动成 $${m}$ 段时，波长是基频时的 $\\frac{1}{${m}}$，即 $\\frac{2L}{${m}}$ 而不是 $2L$，而弦上的波速不变。所以频率是基频的 $${m}$ 倍：

$$f_{${m}} = ${m}f_1 = ${m} \\times ${show(f1)} = ${qty(f, "Hz")}.$$

**检验。** $f\\lambda$ 不变：$${show(f)} \\times \\frac{2L}{${m}} = ${show(f1)} \\times 2L$。✓`,
      ),
    });
  },
};

const nodesAndAntinodes: KnowledgePointDef = {
  id: "nodes-and-antinodes",
  title: t("Counting nodes and antinodes", "波节和波腹"),
  explanation: t(
    `A string vibrating in $n$ loops has

- $n + 1$ **nodes**, counting the two fixed ends, where it never moves;
- $n$ **antinodes**, one in the middle of each loop, where it swings the most;
- neighbouring nodes $\\frac{\\lambda}{2} = \\frac{L}{n}$ apart, with each antinode halfway, $\\frac{\\lambda}{4}$ from them.

A string in $4$ loops has $5$ nodes and $4$ antinodes.

> **Watch out.** Count the ends as nodes. Neighbouring nodes are half a wavelength apart, not a whole one.`,
    `振动成 $n$ 段的弦有

- $n + 1$ 个**波节**（包括两个固定端），那里始终不动；
- $n$ 个**波腹**，每段中间一个，那里振动最强；
- 相邻波节相距 $\\frac{\\lambda}{2} = \\frac{L}{n}$，波腹在两个波节正中，与它们相距 $\\frac{\\lambda}{4}$。

振动成 $4$ 段的弦有 $5$ 个波节和 $4$ 个波腹。

> **注意。** 两端也是波节。相邻波节相距半个波长，而不是一个波长。`,
  ),
  generate(rng) {
    const n = rng.cycle([2, 3, 4, 5, 6, 7]);
    const ask = rng.cycle(["nodes", "antinodes", "gap", "nodes", "gap"] as const);
    const L = Q.parse(rng.pick(["0.6", "0.9", "1.2", "1.5", "1.8", "2.4"]));
    const lambda = L.mul(Q.of(2)).div(Q.of(n));
    const prompt = t(
      `A string $${qty(L, "m")}$ long, fixed at both ends, vibrates as a standing wave of wavelength $${qty(lambda, "m")}$.`,
      `两端固定、长 $${qty(L, "m")}$ 的弦振动形成驻波，波长为 $${qty(lambda, "m")}$。`,
    );
    const loops = t(
      `The string holds $\\frac{L}{\\lambda/2} = \\frac{${show(L)}}{${show(lambda.div(Q.of(2)))}} = ${n}$ loops, each half a wavelength long.`,
      `弦上有 $\\frac{L}{\\lambda/2} = \\frac{${show(L)}}{${show(lambda.div(Q.of(2)))}} = ${n}$ 段，每段长半个波长。`,
    );
    if (ask === "gap") {
      const gap = lambda.div(Q.of(2));
      return quantityProblem({
        prompt: t(`${prompt.en} How far apart are neighbouring nodes?`, `${prompt["zh-CN"]}相邻两个波节相距多远？`),
        answer: gap,
        unit: "m",
        mistakes: [
          { value: lambda, why: t("Neighbouring nodes are half a wavelength apart.", "相邻波节相距半个波长。") },
          {
            value: lambda.div(Q.of(4)),
            why: t(
              "That is from a node to the next antinode; nodes are twice as far apart.",
              "那是波节到相邻波腹的距离；相邻波节的距离是它的两倍。",
            ),
          },
        ],
        solution: t(
          `${loops.en} Neighbouring nodes bound one loop:

$$\\frac{\\lambda}{2} = \\frac{${show(lambda)}}{2} ${approx(gap)} ${qty(gap, "m")}.$$

**Check.** $${n}$ gaps of $${show(gap)}\\ \\mathrm{m}$ fill the $${show(L)}\\ \\mathrm{m}$ string. ✓`,
          `${loops["zh-CN"]}相邻两个波节之间正好是一段：

$$\\frac{\\lambda}{2} = \\frac{${show(lambda)}}{2} ${approx(gap)} ${qty(gap, "m")}.$$

**检验。** $${n}$ 个 $${show(gap)}\\ \\mathrm{m}$ 的间隔占满 $${show(L)}\\ \\mathrm{m}$ 的弦。✓`,
        ),
      });
    }
    const nodes = ask === "nodes";
    const count = nodes ? n + 1 : n;
    return quantityProblem({
      prompt: nodes
        ? t(`${prompt.en} How many nodes does it have, counting the fixed ends?`, `${prompt["zh-CN"]}弦上有几个波节（包括两个固定端）？`)
        : t(`${prompt.en} How many antinodes does it have?`, `${prompt["zh-CN"]}弦上有几个波腹？`),
      answer: Q.of(count),
      unit: "",
      mistakes: nodes
        ? [
            {
              value: Q.of(n),
              why: t("Count the fixed ends too: $n$ loops lie between $n + 1$ nodes.", "两端也要算：$n$ 段之间有 $n + 1$ 个波节。"),
            },
            { value: Q.of(n - 1), why: t("The fixed ends are nodes as well.", "两个固定端也是波节。") },
          ]
        : [
            {
              value: Q.of(n + 1),
              why: t("That is the number of nodes. There is one antinode in each loop.", "那是波节数。每段中间有一个波腹。"),
            },
            { value: Q.of(2 * n), why: t("Each loop has one antinode, in its middle.", "每段只在中间有一个波腹。") },
          ],
      solution: nodes
        ? t(
            `${loops.en} Nodes lie at both ends and between neighbouring loops, so there are

$$${n} + 1 = ${count}\\ \\text{nodes}.$$

**Check.** $${count}$ nodes mark off $${n}$ gaps, one for each loop. ✓`,
            `${loops["zh-CN"]}两端和相邻两段之间都是波节，所以共有

$$${n} + 1 = ${count}\\ \\text{个波节}.$$

**检验。** $${count}$ 个波节隔出 $${n}$ 个间隔，每段一个。✓`,
          )
        : t(
            `${loops.en} Each loop has one antinode in its middle, so there are

$$${count}\\ \\text{antinodes}.$$

**Check.** Antinodes and nodes alternate along the string: $${n + 1}$ nodes with $${n}$ antinodes between them. ✓`,
            `${loops["zh-CN"]}每段中间有一个波腹，所以共有

$$${count}\\ \\text{个波腹}.$$

**检验。** 沿弦波节和波腹交替排列：$${n + 1}$ 个波节之间夹着 $${n}$ 个波腹。✓`,
          ),
    });
  },
};

/** standingWaves teaches standing waves on strings fixed at both ends. */
export const standingWaves: TopicDef = {
  id: "standing-waves",
  title: t("Standing Waves on Strings", "弦上的驻波"),
  summary: t(
    "Find the wavelengths and frequencies of standing waves on a string fixed at both ends, and count their nodes and antinodes.",
    "求两端固定的弦上驻波的波长和频率，并数出波节和波腹。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["superposition-and-interference", "wave-speed-on-a-string"],
  encompasses: [{ topic: "superposition-and-interference", weight: 0.2 }],
  intro: t(
    `Pluck a guitar string and it does not send a wave off along its length: it shimmers in place, still at the ends, blurred in the middle. Waves running back and forth between the fixed ends superpose into a **standing wave**, a pattern that stays where it is.

Only certain patterns fit, those with a whole number of half-wavelengths between the ends. So a string has a set of frequencies of its own, the fundamental and its harmonics, which give each instrument its notes.

In this lesson we find the wavelengths and frequencies of standing waves on strings.`,
    `拨动吉他弦，弦上并没有一列波沿弦跑开，而是在原地振动：两端不动，中间一片模糊。在两个固定端之间来回传播的波叠加成**驻波**，一种停在原处的波形。

只有某些波形能"装进"弦里：两端之间恰好是半波长的整数倍。所以弦有一组自己的频率，即基频和各次谐频，它们决定了乐器发出的音。

这节课求弦上驻波的波长和频率。`,
  ),
  knowledgePoints: [harmonicWavelength, harmonicFrequency, nodesAndAntinodes],
};

// ---------------------------------------------------------------- standing waves in pipes

const pipeLengths = ["0.17", "0.25", "0.34", "0.4", "0.5", "0.6", "0.68", "0.85", "1", "1.2", "1.7"] as const;

const openPipe: KnowledgePointDef = {
  id: "fundamental-of-an-open-pipe",
  title: t("A pipe open at both ends", "两端开口的管"),
  explanation: t(
    `In a pipe the air vibrates as a standing sound wave. At an **open** end the air moves freely, so there is an **antinode**. A pipe open at both ends has antinodes at both, and in its fundamental half a wavelength fits between them:

$$L = \\frac{\\lambda}{2}, \\qquad f_1 = \\frac{v}{2L},$$

with harmonics at every whole multiple, $f_n = nf_1$, as on a string. A flute $0.6\\ \\mathrm{m}$ long has $f_1 = \\frac{340}{1.2} \\approx 283\\ \\mathrm{Hz}$.

> **Watch out.** Here $v$ is the speed of sound in the air of the pipe, not on any string, and the open ends are antinodes, not nodes.`,
    `管中的空气振动形成驻声波。**开口**端的空气可以自由振动，是**波腹**。两端开口的管两端都是波腹，基频时两端之间恰好是半个波长：

$$L = \\frac{\\lambda}{2}, \\qquad f_1 = \\frac{v}{2L},$$

和弦一样，它的谐频是基频的各个整数倍，$f_n = nf_1$。长 $0.6\\ \\mathrm{m}$ 的长笛，$f_1 = \\frac{340}{1.2} \\approx 283\\ \\mathrm{Hz}$。

> **注意。** 这里的 $v$ 是管内空气中的声速，与弦无关；开口端是波腹，不是波节。`,
  ),
  generate(rng) {
    const L = Q.parse(rng.cycle(pipeLengths));
    const v = Q.of(rng.pick([340, 343, 330]));
    const f = v.div(L.mul(Q.of(2)));
    return quantityProblem({
      prompt: t(
        `A pipe $${qty(L, "m")}$ long is open at both ends. Taking the speed of sound in air as $${qty(v, "m/s")}$, what is its fundamental frequency?`,
        `一根长 $${qty(L, "m")}$ 的管两端开口。取空气中的声速为 $${qty(v, "m/s")}$，它的基频是多少？`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: [
        {
          value: v.div(L.mul(Q.of(4))),
          why: t(
            "That is for a pipe closed at one end. Open at both ends, half a wavelength fits: $f_1 = \\frac{v}{2L}$.",
            "那是一端封闭的管。两端开口时，管长是半个波长：$f_1 = \\frac{v}{2L}$。",
          ),
        },
        {
          value: v.div(L),
          why: t("The pipe holds half a wavelength, not a whole one: $\\lambda = 2L$.", "管长是半个波长，而不是一个：$\\lambda = 2L$。"),
        },
      ],
      solution: t(
        `Both open ends are antinodes, so in the fundamental the pipe holds half a wavelength: $\\lambda = 2L = ${show(L.mul(Q.of(2)))}\\ \\mathrm{m}$. Then

$$f_1 = \\frac{v}{\\lambda} = \\frac{${show(v)}}{${show(L.mul(Q.of(2)))}} ${approx(f)} ${qty(f, "Hz")}.$$

**Check.** $f_1\\lambda ${approx(f.mul(L.mul(Q.of(2))))} ${show(v)}\\ \\mathrm{m/s}$, the speed of sound. ✓`,
        `两个开口端都是波腹，所以基频时管长是半个波长：$\\lambda = 2L = ${show(L.mul(Q.of(2)))}\\ \\mathrm{m}$。于是

$$f_1 = \\frac{v}{\\lambda} = \\frac{${show(v)}}{${show(L.mul(Q.of(2)))}} ${approx(f)} ${qty(f, "Hz")}.$$

**检验。** $f_1\\lambda ${approx(f.mul(L.mul(Q.of(2))))} ${show(v)}\\ \\mathrm{m/s}$，正是声速。✓`,
      ),
    });
  },
};

const closedPipe: KnowledgePointDef = {
  id: "fundamental-of-a-closed-pipe",
  title: t("A pipe closed at one end", "一端封闭的管"),
  explanation: t(
    `At a **closed** end the air cannot move, so there is a **node**. A pipe closed at one end and open at the other has a node at one end and an antinode at the other, and in its fundamental only a quarter of a wavelength fits:

$$L = \\frac{\\lambda}{4}, \\qquad f_1 = \\frac{v}{4L}.$$

A closed pipe sounds an octave lower than an open pipe of the same length. A bottle whose air column is $0.17\\ \\mathrm{m}$ deep hums at $\\frac{340}{0.68} = 500\\ \\mathrm{Hz}$ when you blow across it.

> **Watch out.** From a node to the next antinode is a **quarter** wavelength: $\\lambda = 4L$, not $2L$.`,
    `**封闭**端的空气不能振动，是**波节**。一端封闭、一端开口的管，一端是波节、一端是波腹，基频时管长只是四分之一个波长：

$$L = \\frac{\\lambda}{4}, \\qquad f_1 = \\frac{v}{4L}.$$

一端封闭的管比同样长的两端开口的管低一个八度。空气柱深 $0.17\\ \\mathrm{m}$ 的瓶子，对着瓶口吹气时发出 $\\frac{340}{0.68} = 500\\ \\mathrm{Hz}$ 的声音。

> **注意。** 从波节到相邻波腹是**四分之一**个波长：$\\lambda = 4L$，而不是 $2L$。`,
  ),
  generate(rng) {
    const L = Q.parse(rng.cycle(pipeLengths));
    const v = Q.of(rng.pick([340, 343, 330]));
    const f = v.div(L.mul(Q.of(4)));
    const what = rng.pick([
      { en: "A pipe closed at one end", zh: "一根一端封闭的管" },
      { en: "A test tube", zh: "一支试管中的空气柱" },
      { en: "An organ pipe stopped at its top", zh: "一根顶端封闭的风琴管" },
    ]);
    return quantityProblem({
      prompt: t(
        `${what.en} holds a column of air $${qty(L, "m")}$ long, closed at one end and open at the other. Taking the speed of sound in air as $${qty(v, "m/s")}$, what is its fundamental frequency?`,
        `${what.zh}，空气柱长 $${qty(L, "m")}$，一端封闭、一端开口。取空气中的声速为 $${qty(v, "m/s")}$，它的基频是多少？`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: [
        {
          value: v.div(L.mul(Q.of(2))),
          why: t(
            "That is for a pipe open at both ends. With one end closed only a quarter wavelength fits: $f_1 = \\frac{v}{4L}$.",
            "那是两端开口的管。一端封闭时管长只是四分之一个波长：$f_1 = \\frac{v}{4L}$。",
          ),
        },
        {
          value: v.div(L),
          why: t("The pipe holds a quarter of a wavelength: $\\lambda = 4L$.", "管长是四分之一个波长：$\\lambda = 4L$。"),
        },
      ],
      solution: t(
        `The closed end is a node and the open end an antinode, so in the fundamental the pipe holds a quarter of a wavelength: $\\lambda = 4L = ${show(L.mul(Q.of(4)))}\\ \\mathrm{m}$. Then

$$f_1 = \\frac{v}{\\lambda} = \\frac{${show(v)}}{${show(L.mul(Q.of(4)))}} ${approx(f)} ${qty(f, "Hz")}.$$

**Check.** This is half the fundamental of an open pipe of the same length, $${show(v.div(L.mul(Q.of(2))))}\\ \\mathrm{Hz}$: an octave lower. ✓`,
        `封闭端是波节，开口端是波腹，所以基频时管长是四分之一个波长：$\\lambda = 4L = ${show(L.mul(Q.of(4)))}\\ \\mathrm{m}$。于是

$$f_1 = \\frac{v}{\\lambda} = \\frac{${show(v)}}{${show(L.mul(Q.of(4)))}} ${approx(f)} ${qty(f, "Hz")}.$$

**检验。** 这是同样长的两端开口管的基频 $${show(v.div(L.mul(Q.of(2))))}\\ \\mathrm{Hz}$ 的一半：低一个八度。✓`,
      ),
    });
  },
};

const pipeHarmonics: KnowledgePointDef = {
  id: "harmonics-of-pipes",
  title: t("The harmonics of pipes", "管的谐频"),
  explanation: t(
    `A pipe **open at both ends**, like a string, has every harmonic: $f_1, 2f_1, 3f_1, \\dots$

A pipe **closed at one end** must keep a node at the closed end and an antinode at the open one, so it holds an **odd** number of quarter-wavelengths, $L = \\frac{\\lambda}{4}, \\frac{3\\lambda}{4}, \\frac{5\\lambda}{4}, \\dots$ It has only the odd harmonics:

$$f = f_1, 3f_1, 5f_1, \\dots$$

A closed pipe with $f_1 = 200\\ \\mathrm{Hz}$ resonates next at $600\\ \\mathrm{Hz}$, not $400\\ \\mathrm{Hz}$.

> **Watch out.** The next resonance above the fundamental is $2f_1$ for an open pipe but $3f_1$ for a closed one.`,
    `**两端开口**的管和弦一样，具有所有的谐频：$f_1, 2f_1, 3f_1, \\dots$

**一端封闭**的管，封闭端必须是波节，开口端必须是波腹，所以管长只能是**奇数**个四分之一波长，$L = \\frac{\\lambda}{4}, \\frac{3\\lambda}{4}, \\frac{5\\lambda}{4}, \\dots$ 它只有奇次谐频：

$$f = f_1, 3f_1, 5f_1, \\dots$$

基频 $f_1 = 200\\ \\mathrm{Hz}$ 的一端封闭的管，下一个共鸣频率是 $600\\ \\mathrm{Hz}$，而不是 $400\\ \\mathrm{Hz}$。

> **注意。** 比基频高的下一个共鸣频率，两端开口的管是 $2f_1$，一端封闭的管是 $3f_1$。`,
  ),
  generate(rng) {
    const closed = rng.cycle([true, false, true, false, false, true, true]);
    const which = rng.cycle([1, 2, 1, 2, 1]);
    const f1 = Q.of(rng.pick([100, 120, 150, 180, 200, 250, 300]));
    const factor = closed ? 2 * which + 1 : which + 1;
    const f = f1.mul(Q.of(factor));
    const pipe = closed ? t("closed at one end", "一端封闭") : t("open at both ends", "两端开口");
    const nth =
      which === 1
        ? t("the lowest resonant frequency above the fundamental", "比基频高的最低共鸣频率")
        : t("the second resonant frequency above the fundamental", "比基频高的第二个共鸣频率");
    return quantityProblem({
      prompt: t(
        `A pipe ${pipe.en} has a fundamental frequency of $${qty(f1, "Hz")}$. What is ${nth.en}?`,
        `一根${pipe["zh-CN"]}的管，基频为 $${qty(f1, "Hz")}$。${nth["zh-CN"]}是多少？`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: closed
        ? [
            {
              value: f1.mul(Q.of(which + 1)),
              why: t(
                "A pipe closed at one end has only the odd harmonics: $f_1, 3f_1, 5f_1, \\dots$",
                "一端封闭的管只有奇次谐频：$f_1, 3f_1, 5f_1, \\dots$",
              ),
            },
          ]
        : [
            {
              value: f1.mul(Q.of(2 * which + 1)),
              why: t(
                "A pipe open at both ends has every harmonic: $f_1, 2f_1, 3f_1, \\dots$",
                "两端开口的管具有所有的谐频：$f_1, 2f_1, 3f_1, \\dots$",
              ),
            },
          ],
      solution: closed
        ? t(
            `Closed at one end, the pipe has a node there and an antinode at the open end, so it holds an odd number of quarter-wavelengths and resonates only at $f_1, 3f_1, 5f_1, \\dots$ The ${which === 1 ? "next" : "second"} above the fundamental is

$$${factor}f_1 = ${factor} \\times ${show(f1)} = ${qty(f, "Hz")}.$$

**Check.** $${factor}$ is odd, and the even multiples are missing: $${show(f1.mul(Q.of(2)))}\\ \\mathrm{Hz}$ would need an antinode at the closed end. ✓`,
            `一端封闭时，封闭端是波节、开口端是波腹，管长只能是奇数个四分之一波长，所以只在 $f_1, 3f_1, 5f_1, \\dots$ 共鸣。比基频高的第${which === 1 ? "一" : "二"}个是

$$${factor}f_1 = ${factor} \\times ${show(f1)} = ${qty(f, "Hz")}.$$

**检验。** $${factor}$ 是奇数，偶数倍不存在：$${show(f1.mul(Q.of(2)))}\\ \\mathrm{Hz}$ 需要封闭端是波腹。✓`,
          )
        : t(
            `Open at both ends, the pipe has antinodes at both, and any whole number of half-wavelengths fits, as on a string: it resonates at $f_1, 2f_1, 3f_1, \\dots$ The ${which === 1 ? "next" : "second"} above the fundamental is

$$${factor}f_1 = ${factor} \\times ${show(f1)} = ${qty(f, "Hz")}.$$

**Check.** With $${factor}$ half-wavelengths in the pipe the wavelength is $\\frac{1}{${factor}}$ of the fundamental's, so the frequency is $${factor}$ times it. ✓`,
            `两端开口时两端都是波腹，和弦一样，管长可以是任意整数个半波长：在 $f_1, 2f_1, 3f_1, \\dots$ 共鸣。比基频高的第${which === 1 ? "一" : "二"}个是

$$${factor}f_1 = ${factor} \\times ${show(f1)} = ${qty(f, "Hz")}.$$

**检验。** 管中有 $${factor}$ 个半波长时，波长是基频时的 $\\frac{1}{${factor}}$，所以频率是它的 $${factor}$ 倍。✓`,
          ),
    });
  },
};

/** standingWavesInPipes teaches the resonances of pipes open at both ends and closed at one. */
export const standingWavesInPipes: TopicDef = {
  id: "standing-waves-in-pipes",
  title: t("Standing Waves in Pipes", "管中的驻波"),
  summary: t(
    "Find the fundamental frequencies of pipes open at both ends and closed at one, and which harmonics each can sound.",
    "求两端开口和一端封闭的管的基频，以及它们各能发出哪些谐频。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["standing-waves"],
  encompasses: [{ topic: "standing-waves", weight: 0.2 }],
  intro: t(
    `Blow across the top of a bottle and it hums; pour in some water and the hum rises. The air inside is vibrating as a standing sound wave, just as a string does, with its length setting the note.

The ends make the difference. Air at an open end moves freely, an antinode; air at a closed end cannot move, a node. A flute, open at both ends, sounds every harmonic; a clarinet, closed at one, only the odd ones, which is part of why the two sound so different.

In this lesson we find the frequencies of open and closed pipes.`,
    `对着瓶口吹气，瓶子会发出嗡嗡声；往瓶里倒些水，声音就变高了。瓶内的空气像弦一样振动形成驻声波，空气柱的长度决定了音高。

区别在于两端。开口端的空气可以自由振动，是波腹；封闭端的空气不能振动，是波节。两端开口的长笛能发出所有的谐频，一端封闭的单簧管只能发出奇次谐频，这正是两者音色差别很大的原因之一。

这节课求开口管和闭口管的频率。`,
  ),
  knowledgePoints: [openPipe, closedPipe, pipeHarmonics],
};

// ---------------------------------------------------------------- reflection, refraction and diffraction

/** boundaries are waves crossing from one medium, or depth of water, into another, with their speeds in metres per second. */
const boundaries = [
  { en: "Water waves pass from deep water into shallow water", zh: "水波从深水区进入浅水区", v1: "0.4", v2: "0.3" },
  { en: "Water waves pass from shallow water into deep water", zh: "水波从浅水区进入深水区", v1: "0.2", v2: "0.36" },
  { en: "Sound passes from air into water", zh: "声音从空气进入水中", v1: "340", v2: "1500" },
  { en: "Sound passes from water into air", zh: "声音从水中进入空气", v1: "1500", v2: "340" },
  { en: "A wave passes from a light rope into a heavy rope tied to it", zh: "波从一根轻绳传入与它相连的重绳", v1: "12", v2: "6" },
  { en: "Sound passes from air into a steel rail", zh: "声音从空气进入钢轨", v1: "340", v2: "5000" },
  { en: "A wave passes from a heavy spring into a light spring joined to it", zh: "波从一根重弹簧传入与它相连的轻弹簧", v1: "2", v2: "5" },
] as const;

const refractionWavelength: KnowledgePointDef = {
  id: "wavelength-after-refraction",
  title: t("The wavelength in a new medium", "进入新介质后的波长"),
  explanation: t(
    `When a wave crosses into a new medium its **frequency stays the same**, because each particle at the boundary is driven by the one before it. Its **speed** changes, to the new medium's, so its **wavelength** changes in proportion:

$$\\lambda = \\frac{v}{f}, \\qquad \\frac{\\lambda_2}{\\lambda_1} = \\frac{v_2}{v_1}.$$

Water waves slow down as they reach shallow water, so their crests crowd closer together; if they arrive at an angle, they also turn. That change of direction is **refraction**.

> **Watch out.** The frequency is the one thing that does not change; a slower wave has a shorter wavelength, not a lower frequency.`,
    `波进入新的介质时，**频率不变**，因为分界面上的每个质点都是由前面的质点带动的。**波速**变为新介质中的波速，所以**波长**按比例改变：

$$\\lambda = \\frac{v}{f}, \\qquad \\frac{\\lambda_2}{\\lambda_1} = \\frac{v_2}{v_1}.$$

水波到达浅水区时变慢，波峰挤得更近；如果斜着进入，传播方向还会偏折。这种方向的改变就是**波的折射**。

> **注意。** 只有频率不变；波变慢了，变短的是波长，而不是频率。`,
  ),
  generate(rng) {
    const b = rng.cycle(boundaries);
    const v1 = Q.parse(b.v1);
    const v2 = Q.parse(b.v2);
    const l1 = Q.parse(rng.pick(["0.02", "0.05", "0.1", "0.4", "0.8", "1.2", "2"]));
    const l2 = l1.mul(v2).div(v1);
    return quantityProblem({
      prompt: t(
        `${b.en}. The speed changes from $${qty(v1, "m/s")}$ to $${qty(v2, "m/s")}$. If the wavelength was $${qty(l1, "m")}$ before the boundary, what is it after?`,
        `${b.zh}，波速由 $${qty(v1, "m/s")}$ 变为 $${qty(v2, "m/s")}$。如果进入前波长为 $${qty(l1, "m")}$，进入后的波长是多少？`,
      ),
      answer: l2,
      unit: "m",
      mistakes: [
        {
          value: l1.mul(v1).div(v2),
          why: t(
            "The wavelength changes in the same proportion as the speed: $\\lambda_2 = \\lambda_1 \\frac{v_2}{v_1}$.",
            "波长与波速成同样的比例变化：$\\lambda_2 = \\lambda_1 \\frac{v_2}{v_1}$。",
          ),
        },
        {
          value: l1,
          why: t("The frequency stays the same, so a change of speed changes the wavelength.", "频率不变，所以波速改变时波长也改变。"),
        },
      ],
      solution: t(
        `The frequency is unchanged at the boundary: $f = \\frac{v_1}{\\lambda_1} = \\frac{${show(v1)}}{${show(l1)}} ${approx(v1.div(l1))} ${show(v1.div(l1))}\\ \\mathrm{Hz}$. In the new medium

$$\\lambda_2 = \\frac{v_2}{f} = \\lambda_1 \\frac{v_2}{v_1} = ${show(l1)} \\times \\frac{${show(v2)}}{${show(v1)}} ${approx(l2)} ${qty(l2, "m")}.$$

**Check.** The wave ${v2.cmp(v1) < 0 ? "slows down, so its wavelength shortens" : "speeds up, so its wavelength lengthens"}: $${show(l2)}\\ \\mathrm{m}$ is ${v2.cmp(v1) < 0 ? "shorter" : "longer"} than $${show(l1)}\\ \\mathrm{m}$. ✓`,
        `在分界面处频率不变：$f = \\frac{v_1}{\\lambda_1} = \\frac{${show(v1)}}{${show(l1)}} ${approx(v1.div(l1))} ${show(v1.div(l1))}\\ \\mathrm{Hz}$。在新介质中

$$\\lambda_2 = \\frac{v_2}{f} = \\lambda_1 \\frac{v_2}{v_1} = ${show(l1)} \\times \\frac{${show(v2)}}{${show(v1)}} ${approx(l2)} ${qty(l2, "m")}.$$

**检验。** 波${v2.cmp(v1) < 0 ? "变慢，所以波长变短" : "变快，所以波长变长"}：$${show(l2)}\\ \\mathrm{m}$ 比 $${show(l1)}\\ \\mathrm{m}$ ${v2.cmp(v1) < 0 ? "短" : "长"}。✓`,
      ),
    });
  },
};

/** gaps are a wavelength and the width of a gap or obstacle, in metres, with what is waving. */
const gaps = [
  { en: "Water waves of wavelength", zh: "波长为", what: "water", lambda: "0.02", width: "0.02" },
  { en: "Water waves of wavelength", zh: "波长为", what: "water", lambda: "0.01", width: "0.5" },
  { en: "Sound of wavelength", zh: "波长为", what: "sound", lambda: "0.68", width: "0.9" },
  { en: "Ultrasound of wavelength", zh: "波长为", what: "sound", lambda: "0.002", width: "0.9" },
  { en: "Water waves of wavelength", zh: "波长为", what: "water", lambda: "0.05", width: "0.04" },
  { en: "Sound of wavelength", zh: "波长为", what: "sound", lambda: "1.7", width: "1" },
  { en: "Water waves of wavelength", zh: "波长为", what: "water", lambda: "0.03", width: "1.2" },
  { en: "Sound of wavelength", zh: "波长为", what: "sound", lambda: "0.017", width: "2" },
  { en: "Water waves of wavelength", zh: "波长为", what: "water", lambda: "2", width: "3" },
  { en: "Ultrasound of wavelength", zh: "波长为", what: "sound", lambda: "0.0005", width: "0.1" },
] as const;

const diffractionGap: KnowledgePointDef = {
  id: "diffraction-through-a-gap",
  title: t("When waves spread through a gap", "波通过缝隙时的衍射"),
  explanation: t(
    `Waves passing through a gap, or around an obstacle, spread into the region behind it: **diffraction**. How much they spread depends on the size of the gap compared with the wavelength:

- a gap about as wide as the wavelength, or narrower, gives **obvious** diffraction: the waves spread out almost in semicircles;
- a gap much wider than the wavelength lets the waves through in a straight beam, spreading only a little at its edges.

That is why you hear a voice through a doorway around a corner, sound being about a metre long, but cannot see round it, light waves being far shorter than the door.

> **Watch out.** Diffraction does not change the wavelength or the frequency, only the direction the waves spread; and it is the width **compared with the wavelength** that counts, not the width alone.`,
    `波通过缝隙或绕过障碍物时，会传到它后面的区域里去，这就是**波的衍射**。衍射的程度取决于缝隙的尺寸与波长的比较：

- 缝宽与波长差不多或比波长更小时，**衍射明显**：波几乎以半圆形向外扩展；
- 缝宽比波长大得多时，波基本沿直线通过，只在边缘稍有扩展。

所以隔着门口能听到拐角那边的说话声（声波的波长约一米），却看不到拐角那边（光波比门窄得多）。

> **注意。** 衍射不改变波长和频率，只改变波扩展的方向；起作用的是缝宽**与波长的比较**，而不是缝宽本身。`,
  ),
  generate(rng) {
    const g = rng.cycle(gaps);
    const lambda = Q.parse(g.lambda);
    const width = Q.parse(g.width);
    const ratio = width.div(lambda).toNumber();
    const obvious = ratio <= 2;
    const spread = t("they spread out widely beyond the gap: obvious diffraction", "通过后向两侧广泛扩展：衍射明显");
    const straight = t("they go on almost in a straight beam, spreading only a little", "基本沿直线通过，只稍有扩展");
    const stopped = t("they cannot pass through the gap at all", "完全不能通过缝隙");
    const shorter = t("their wavelength becomes shorter as they pass through", "通过时波长变短");
    const correct = obvious ? spread : straight;
    return choiceProblem(rng, {
      prompt: t(
        `${g.en} $${qty(lambda, "m")}$ pass through a gap $${qty(width, "m")}$ wide. What happens to the waves beyond the gap?`,
        `${g.zh} $${qty(lambda, "m")}$ 的${g.what === "water" ? "水波" : g.en.startsWith("Ultra") ? "超声波" : "声波"}通过宽 $${qty(width, "m")}$ 的缝隙。缝隙后面的波怎样？`,
      ),
      correct,
      wrong: [
        {
          text: obvious ? straight : spread,
          why: t(
            "Compare the gap with the wavelength: about the same or smaller gives obvious diffraction; much wider gives little.",
            "把缝宽与波长比较：差不多或更小时衍射明显；大得多时衍射不明显。",
          ),
        },
        {
          text: stopped,
          why: t(
            "Waves pass through gaps of any width; the gap only decides how much they spread.",
            "任何宽度的缝隙波都能通过；缝宽只决定扩展的程度。",
          ),
        },
        {
          text: shorter,
          why: t("Diffraction changes the direction of the waves, not their wavelength.", "衍射改变波的方向，而不改变波长。"),
        },
      ],
      solution: t(
        `The gap is $\\frac{${show(width)}}{${show(lambda)}} ${approx(width.div(lambda))} ${show(width.div(lambda), 3)}$ wavelengths wide. ${obvious ? "That is about the wavelength or less, so the waves **spread out widely: obvious diffraction**." : "That is many wavelengths, so the waves **go on almost in a straight beam**, spreading only at the edges."}

**Check.** ${obvious ? "A narrower gap, compared with the wavelength, spreads the waves more; this one is narrow." : "Diffraction is obvious only when the gap is no wider than about a wavelength; this one is far wider."} ✓`,
        `缝宽是波长的 $\\frac{${show(width)}}{${show(lambda)}} ${approx(width.div(lambda))} ${show(width.div(lambda), 3)}$ 倍。${obvious ? "与波长差不多或更小，所以波**通过后广泛扩展：衍射明显**。" : "是波长的许多倍，所以波**基本沿直线通过**，只在边缘稍有扩展。"}

**检验。** ${obvious ? "缝隙相对波长越窄，波扩展得越多；这个缝隙是窄的。" : "只有缝宽不比波长大多少时衍射才明显；这个缝隙宽得多。"}✓`,
      ),
    });
  },
};

const boundaryFacts: readonly Fact[] = [
  {
    q: t("A wave passes from one medium into another. What happens to its frequency?", "波从一种介质进入另一种介质，频率怎样变化？"),
    a: t("it stays the same", "不变"),
    wrong: [
      t("it increases if the wave slows down", "波变慢时频率增大"),
      t("it decreases if the wave slows down", "波变慢时频率减小"),
      t("it changes in proportion to the speed", "与波速成比例变化"),
    ],
    why: t(
      "Each particle at the boundary is driven by the one before it, so it oscillates at the same rate.",
      "分界面上的每个质点都由前面的质点带动，所以振动快慢相同。",
    ),
  },
  {
    q: t(
      "A pulse on a rope reaches an end tied firmly to a wall. How does it come back?",
      "绳上的脉冲到达牢牢系在墙上的一端，它怎样返回？",
    ),
    a: t("inverted: a crest returns as a trough", "倒过来：波峰返回时变成波谷"),
    wrong: [t("the same way up", "保持原样"), t("it does not come back", "不返回"), t("with twice its height", "高度变为两倍")],
    why: t(
      "The fixed end pulls the rope back the other way, so the reflected pulse is upside down.",
      "固定端把绳子反向拉回，所以反射的脉冲倒过来了。",
    ),
  },
  {
    q: t(
      "A pulse on a rope reaches an end that is free to slide up and down a pole. How does it come back?",
      "绳上的脉冲到达可沿竖杆上下自由滑动的一端，它怎样返回？",
    ),
    a: t("the same way up", "保持原样（不倒过来）"),
    wrong: [
      t("inverted: a crest returns as a trough", "倒过来：波峰返回时变成波谷"),
      t("it does not come back", "不返回"),
      t("flattened out completely", "完全变平"),
    ],
    why: t(
      "A free end overshoots and pulls the rope after it, so the reflected pulse keeps its side.",
      "自由端会冲过头并带动绳子，所以反射的脉冲保持原来的一侧。",
    ),
  },
  {
    q: t("When a wave reflects from a flat barrier, how do the angles compare?", "波在平直的障碍物上反射时，角度有什么关系？"),
    a: t("the angle of reflection equals the angle of incidence", "反射角等于入射角"),
    wrong: [
      t("the angle of reflection is always 90°", "反射角总是 90°"),
      t("the angle of reflection is twice the angle of incidence", "反射角是入射角的两倍"),
      t("the angles add up to 180°", "两角之和为 180°"),
    ],
    why: t(
      "Waves obey the law of reflection, with both angles measured from the normal to the barrier.",
      "波遵守反射定律，两个角都从障碍物的法线量起。",
    ),
  },
  {
    q: t(
      "Water waves pass from deep water into shallow water. What happens to their wavelength?",
      "水波从深水区进入浅水区，波长怎样变化？",
    ),
    a: t("it becomes shorter, because they slow down", "变短，因为波速变小"),
    wrong: [
      t("it becomes longer", "变长"),
      t("it stays the same", "不变"),
      t("it becomes shorter because their frequency rises", "变短，因为频率升高"),
    ],
    why: t(
      "Waves travel more slowly in shallow water; with the frequency fixed, $\\lambda = \\frac{v}{f}$ shrinks.",
      "水波在浅水中传播得慢；频率不变，$\\lambda = \\frac{v}{f}$ 变小。",
    ),
  },
  {
    q: t("What is refraction of a wave?", "什么是波的折射？"),
    a: t("a change of direction as the wave crosses into a medium where its speed differs", "波进入速度不同的介质时传播方向的改变"),
    wrong: [
      t("the wave bouncing back from a barrier", "波从障碍物上弹回"),
      t("the wave spreading out through a gap", "波通过缝隙后向外扩展"),
      t("two waves adding together", "两列波相加"),
    ],
    why: t(
      "Arriving at an angle, one side of each wavefront changes speed first, and the wavefront turns.",
      "斜着到达时，每个波面的一侧先改变速度，波面就转向了。",
    ),
  },
  {
    q: t(
      "Why can you hear people talking in the next room through an open door, though you cannot see them?",
      "为什么透过开着的门能听到隔壁房间的人说话，却看不到他们？",
    ),
    a: t(
      "sound waves, about as long as the doorway is wide, diffract widely; light waves are far too short to",
      "声波的波长与门宽相近，衍射明显；光波的波长太短，衍射不明显",
    ),
    wrong: [
      t("sound travels faster than light", "声音比光传播得快"),
      t("light cannot pass through a doorway", "光不能通过门口"),
      t("sound reflects but light does not", "声音能反射而光不能"),
    ],
    why: t(
      "Diffraction is obvious when the gap is about the wavelength; sound is metres long, light under a millionth of a metre.",
      "缝宽与波长相近时衍射明显；声波长达数米，光波不到百万分之一米。",
    ),
  },
  {
    q: t(
      "Waves diffract through a gap. To make them spread out more, what should be changed?",
      "波通过缝隙发生衍射。要使它们扩展得更多，应该怎样改变？",
    ),
    a: t("make the gap narrower, or the wavelength longer", "使缝隙更窄，或使波长更长"),
    wrong: [
      t("make the gap wider", "使缝隙更宽"),
      t("make the waves taller", "使波的振幅更大"),
      t("make the wavelength shorter", "使波长更短"),
    ],
    why: t(
      "The spreading depends on the gap compared with the wavelength: the smaller that ratio, the more they spread.",
      "扩展的程度取决于缝宽与波长之比：比值越小，扩展越多。",
    ),
  },
  {
    q: t(
      "Long radio waves are heard behind a hill where short radio waves are not. Why?",
      "长波无线电在山后能收到，短波却收不到。为什么？",
    ),
    a: t("the long waves diffract around the hill more", "长波绕过山的衍射更明显"),
    wrong: [
      t("the long waves travel faster", "长波传播得更快"),
      t("the short waves are absorbed by the air", "短波被空气吸收"),
      t("the long waves carry more energy", "长波携带的能量更多"),
    ],
    why: t(
      "A wave bends round an obstacle more when its wavelength is closer to the obstacle's size.",
      "波长与障碍物的尺寸越接近，波绕过障碍物越明显。",
    ),
  },
  {
    q: t("When a wave diffracts through a gap, what happens to its wavelength?", "波通过缝隙发生衍射时，波长怎样变化？"),
    a: t("it stays the same", "不变"),
    wrong: [t("it becomes shorter", "变短"), t("it becomes longer", "变长"), t("it becomes equal to the gap width", "变得等于缝宽")],
    why: t(
      "Diffraction changes only the direction the waves spread; the medium, speed and frequency are unchanged.",
      "衍射只改变波扩展的方向；介质、波速和频率都不变。",
    ),
  },
];

const atBoundaries: KnowledgePointDef = {
  id: "what-changes-at-a-boundary",
  title: t("Reflection, refraction and diffraction", "波的反射、折射和衍射"),
  explanation: t(
    `At a boundary or an obstacle a wave can be

- **reflected**, coming back with the angle of reflection equal to the angle of incidence; on a rope, a pulse reflected from a **fixed** end comes back **inverted**, one reflected from a **free** end the same way up;
- **refracted**, turning as it crosses into a medium where its speed is different;
- **diffracted**, spreading round an obstacle or through a gap, most when the gap is no wider than about a wavelength.

In all three the **frequency** stays the same; in refraction the speed and wavelength change.

> **Watch out.** Diffraction does not shorten or lengthen waves; and only refraction changes their speed.`,
    `在分界面或障碍物处，波可以

- **反射**，返回时反射角等于入射角；在绳上，从**固定端**反射的脉冲**倒过来**返回，从**自由端**反射的脉冲保持原样；
- **折射**，进入速度不同的介质时改变方向；
- **衍射**，绕过障碍物或通过缝隙后向外扩展，缝宽不比波长大多少时最明显。

三种情况下**频率**都不变；折射时波速和波长改变。

> **注意。** 衍射不会使波变短或变长；只有折射改变波速。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(boundaryFacts),
      t(
        "Reflection, refraction and diffraction all keep the frequency; only refraction changes the speed and wavelength. The answer agrees.",
        "反射、折射和衍射都不改变频率；只有折射改变波速和波长。答案与此相符。",
      ),
    );
  },
};

/** reflectionRefractionAndDiffraction teaches what waves do at boundaries and gaps. */
export const reflectionRefractionAndDiffraction: TopicDef = {
  id: "reflection-refraction-and-diffraction-of-waves",
  title: t("Reflection, Refraction and Diffraction of Waves", "波的反射、折射和衍射"),
  summary: t(
    "Find the wavelength of a wave in a new medium, tell when waves diffract widely through a gap, and say what changes at a boundary.",
    "求波进入新介质后的波长，判断波通过缝隙时衍射是否明显，并说出波在分界面上发生了什么变化。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["the-wave-equation"],
  encompasses: [],
  intro: t(
    `Ocean waves arriving at a beach at an angle swing round to meet it almost head on; waves reaching a harbour wall bounce back; waves passing the gap in a breakwater spread out into the harbour beyond. These three, **reflection**, **refraction** and **diffraction**, are what every kind of wave does at boundaries and edges.

Through them all one thing stays the same: the frequency, set by the source. The speed is the medium's, and the wavelength follows from the two.

In this lesson we see how waves reflect, refract and diffract.`,
    `海浪斜着涌向海滩，会逐渐转向，几乎正对着岸边；波遇到港口的堤坝会弹回；波穿过防波堤的缺口，会在港内扩展开来。**反射**、**折射**和**衍射**，这三种现象是所有的波在分界面和边缘处都会发生的。

在这些现象中，有一个量始终不变：由波源决定的频率。波速由介质决定，波长则由两者决定。

这节课了解波的反射、折射和衍射。`,
  ),
  knowledgePoints: [refractionWavelength, diffractionGap, atBoundaries],
};

// ---------------------------------------------------------------- the Doppler effect

const sirenFrequencies = [400, 500, 600, 680, 720, 800, 900, 1000, 1200] as const;
const sourceSpeeds = [10, 17, 20, 25, 30, 34, 40] as const;

const movingSource: KnowledgePointDef = {
  id: "frequency-from-a-moving-source",
  title: t("A moving source", "运动的波源"),
  explanation: t(
    `A source moving towards a listener catches up a little on each wave it has sent, so the waves ahead of it are bunched together and the listener hears a **higher** frequency; behind it they are stretched out and the frequency is **lower**. For sound of speed $v$ from a source of frequency $f$ moving at $v_{\\mathrm{s}}$:

$$f' = f\\,\\frac{v}{v - v_{\\mathrm{s}}}\\ \\text{(approaching)}, \\qquad f' = f\\,\\frac{v}{v + v_{\\mathrm{s}}}\\ \\text{(receding)}.$$

This is the **Doppler effect**: the rise and fall of a siren as an ambulance passes.

> **Watch out.** Approaching means a smaller denominator, $v - v_{\\mathrm{s}}$, and a higher pitch. The source's own frequency does not change; only what the listener hears.`,
    `波源向听者运动时，每发出一个波都会追上前一个波一点儿，所以它前方的波被挤紧，听者听到的频率**升高**；它后方的波被拉开，频率**降低**。声速为 $v$，频率为 $f$ 的声源以 $v_{\\mathrm{s}}$ 运动时：

$$f' = f\\,\\frac{v}{v - v_{\\mathrm{s}}}\\ \\text{（靠近）}, \\qquad f' = f\\,\\frac{v}{v + v_{\\mathrm{s}}}\\ \\text{（远离）}.$$

这就是**多普勒效应**：救护车驶过时警笛声由高变低。

> **注意。** 靠近时分母 $v - v_{\\mathrm{s}}$ 较小，音调较高。声源本身的频率不变，变的只是听者听到的频率。`,
  ),
  generate(rng) {
    const f = Q.of(rng.cycle(sirenFrequencies));
    const vs = Q.of(rng.pick(sourceSpeeds));
    const towards = rng.cycle([true, false, true, true, false]);
    const v = Q.of(340);
    const heard = towards ? f.mul(v).div(v.sub(vs)) : f.mul(v).div(v.add(vs));
    const other = towards ? f.mul(v).div(v.add(vs)) : f.mul(v).div(v.sub(vs));
    const what = rng.pick([
      { en: "An ambulance sounds its siren at", zh: "救护车的警笛频率为" },
      { en: "A train sounds its horn at", zh: "火车的鸣笛频率为" },
      { en: "A police car sounds its siren at", zh: "警车的警笛频率为" },
    ]);
    return quantityProblem({
      prompt: t(
        `${what.en} $${qty(f, "Hz")}$ while moving at $${qty(vs, "m/s")}$ ${towards ? "towards" : "away from"} a listener standing still. What frequency does the listener hear? Take the speed of sound as $${qty(v, "m/s")}$.`,
        `${what.zh} $${qty(f, "Hz")}$，它以 $${qty(vs, "m/s")}$ 的速度${towards ? "驶向" : "驶离"}一位静止的听者。听者听到的频率是多少？取声速为 $${qty(v, "m/s")}$。`,
      ),
      answer: heard,
      unit: "Hz",
      mistakes: [
        {
          value: other,
          why: towards
            ? t(
                "An approaching source raises the pitch: divide by $v - v_{\\mathrm{s}}$.",
                "靠近的声源使音调升高：要除以 $v - v_{\\mathrm{s}}$。",
              )
            : t(
                "A receding source lowers the pitch: divide by $v + v_{\\mathrm{s}}$.",
                "远离的声源使音调降低：要除以 $v + v_{\\mathrm{s}}$。",
              ),
        },
        { value: f, why: t("The motion of the source changes the frequency the listener hears.", "声源的运动改变了听者听到的频率。") },
        {
          value: towards ? f.mul(v.add(vs)).div(v) : f.mul(v.sub(vs)).div(v),
          why: t(
            "That formula is for a moving listener. For a moving source the speed goes in the denominator: $f' = f\\frac{v}{v \\mp v_{\\mathrm{s}}}$.",
            "那是听者运动的公式。声源运动时，速度在分母上：$f' = f\\frac{v}{v \\mp v_{\\mathrm{s}}}$。",
          ),
        },
      ],
      solution: t(
        `The source moves ${towards ? "towards" : "away from"} the listener, so the waves reaching the listener are ${towards ? "bunched up" : "stretched out"}:

$$f' = f\\,\\frac{v}{v ${towards ? "-" : "+"} v_{\\mathrm{s}}} = ${show(f)} \\times \\frac{${show(v)}}{${show(v)} ${towards ? "-" : "+"} ${show(vs)}} ${approx(heard)} ${qty(heard, "Hz")}.$$

**Check.** The heard frequency is ${towards ? "higher" : "lower"} than the source's $${show(f)}\\ \\mathrm{Hz}$, as it should be for a source ${towards ? "approaching" : "receding"}. ✓`,
        `声源${towards ? "驶向" : "驶离"}听者，到达听者的波被${towards ? "挤紧" : "拉开"}：

$$f' = f\\,\\frac{v}{v ${towards ? "-" : "+"} v_{\\mathrm{s}}} = ${show(f)} \\times \\frac{${show(v)}}{${show(v)} ${towards ? "-" : "+"} ${show(vs)}} ${approx(heard)} ${qty(heard, "Hz")}.$$

**检验。** 听到的频率比声源的 $${show(f)}\\ \\mathrm{Hz}$ ${towards ? "高" : "低"}，与声源${towards ? "靠近" : "远离"}相符。✓`,
      ),
    });
  },
};

const movingListener: KnowledgePointDef = {
  id: "frequency-heard-by-a-moving-listener",
  title: t("A moving listener", "运动的观察者"),
  explanation: t(
    `A listener moving towards a source at rest meets the waves faster than they would arrive anyway: the waves pass at $v + v_{\\mathrm{o}}$ relative to the listener, but the wavelength is unchanged. So the frequency heard is

$$f' = f\\,\\frac{v + v_{\\mathrm{o}}}{v}\\ \\text{(towards)}, \\qquad f' = f\\,\\frac{v - v_{\\mathrm{o}}}{v}\\ \\text{(away)}.$$

A cyclist riding at $17\\ \\mathrm{m/s}$ towards a $680\\ \\mathrm{Hz}$ alarm hears $680 \\times \\frac{357}{340} = 714\\ \\mathrm{Hz}$.

> **Watch out.** For a moving listener the speed goes in the **numerator**; for a moving source it goes in the denominator. The two are not the same.`,
    `观察者向静止的声源运动时，迎着波前进，遇到波比静止时更快：波相对于观察者以 $v + v_{\\mathrm{o}}$ 经过，而波长不变。所以听到的频率为

$$f' = f\\,\\frac{v + v_{\\mathrm{o}}}{v}\\ \\text{（靠近）}, \\qquad f' = f\\,\\frac{v - v_{\\mathrm{o}}}{v}\\ \\text{（远离）}.$$

骑车人以 $17\\ \\mathrm{m/s}$ 驶向频率为 $680\\ \\mathrm{Hz}$ 的警报器，听到 $680 \\times \\frac{357}{340} = 714\\ \\mathrm{Hz}$。

> **注意。** 观察者运动时，速度在**分子**上；声源运动时，速度在分母上。两者不一样。`,
  ),
  generate(rng) {
    const f = Q.of(rng.cycle(sirenFrequencies));
    const vo = Q.of(rng.pick(sourceSpeeds));
    const towards = rng.cycle([false, true, true, false, true]);
    const v = Q.of(340);
    const heard = towards ? f.mul(v.add(vo)).div(v) : f.mul(v.sub(vo)).div(v);
    const who = rng.pick([
      { en: "A cyclist rides", zh: "骑车人" },
      { en: "A car drives", zh: "一辆汽车" },
      { en: "A train carries a passenger", zh: "火车载着乘客" },
    ]);
    return quantityProblem({
      prompt: t(
        `${who.en} at $${qty(vo, "m/s")}$ ${towards ? "towards" : "away from"} an alarm at rest that sounds at $${qty(f, "Hz")}$. What frequency is heard on board? Take the speed of sound as $${qty(v, "m/s")}$.`,
        `${who.zh}以 $${qty(vo, "m/s")}$ 的速度${towards ? "驶向" : "驶离"}一个静止的警报器，警报器的频率为 $${qty(f, "Hz")}$。车上的人听到的频率是多少？取声速为 $${qty(v, "m/s")}$。`,
      ),
      answer: heard,
      unit: "Hz",
      mistakes: [
        {
          value: towards ? f.mul(v.sub(vo)).div(v) : f.mul(v.add(vo)).div(v),
          why: towards
            ? t(
                "Moving towards the source, the listener meets the waves faster: $v + v_{\\mathrm{o}}$.",
                "向声源运动，观察者遇到波更快：$v + v_{\\mathrm{o}}$。",
              )
            : t(
                "Moving away, the listener meets the waves more slowly: $v - v_{\\mathrm{o}}$.",
                "远离声源，观察者遇到波更慢：$v - v_{\\mathrm{o}}$。",
              ),
        },
        {
          value: towards ? f.mul(v).div(v.sub(vo)) : f.mul(v).div(v.add(vo)),
          why: t(
            "That formula is for a moving source. For a moving listener the speed goes in the numerator.",
            "那是声源运动的公式。观察者运动时，速度在分子上。",
          ),
        },
        { value: f, why: t("The listener's motion changes how often the waves arrive.", "观察者的运动改变了波到达的快慢。") },
      ],
      solution: t(
        `The source is at rest, so the wavelength is $\\frac{v}{f}$; the listener ${towards ? "meets the waves head on" : "runs ahead of the waves"}, which pass at $v ${towards ? "+" : "-"} v_{\\mathrm{o}}$ relative to the listener:

$$f' = f\\,\\frac{v ${towards ? "+" : "-"} v_{\\mathrm{o}}}{v} = ${show(f)} \\times \\frac{${show(v)} ${towards ? "+" : "-"} ${show(vo)}}{${show(v)}} ${approx(heard)} ${qty(heard, "Hz")}.$$

**Check.** The frequency heard is ${towards ? "higher" : "lower"} than $${show(f)}\\ \\mathrm{Hz}$, as it should be when ${towards ? "approaching" : "moving away"}. ✓`,
        `声源静止，波长为 $\\frac{v}{f}$；观察者${towards ? "迎着波前进" : "顺着波前进"}，波相对于观察者以 $v ${towards ? "+" : "-"} v_{\\mathrm{o}}$ 经过：

$$f' = f\\,\\frac{v ${towards ? "+" : "-"} v_{\\mathrm{o}}}{v} = ${show(f)} \\times \\frac{${show(v)} ${towards ? "+" : "-"} ${show(vo)}}{${show(v)}} ${approx(heard)} ${qty(heard, "Hz")}.$$

**检验。** 听到的频率比 $${show(f)}\\ \\mathrm{Hz}$ ${towards ? "高" : "低"}，与${towards ? "靠近" : "远离"}相符。✓`,
      ),
    });
  },
};

const dopplerFacts: readonly Fact[] = [
  {
    q: t(
      "An ambulance passes you with its siren on. How does the pitch you hear change?",
      "救护车鸣着警笛从你身旁驶过。你听到的音调怎样变化？",
    ),
    a: t("it is higher as it approaches and drops as it passes", "靠近时较高，驶过后降低"),
    wrong: [
      t("it is lower as it approaches and rises as it passes", "靠近时较低，驶过后升高"),
      t("it stays the same; only the loudness changes", "不变，只是响度改变"),
      t("it rises steadily the whole time", "一直不断升高"),
    ],
    why: t(
      "Ahead of a moving source the waves are bunched up; behind it they are stretched out.",
      "运动的声源前方的波被挤紧，后方的波被拉开。",
    ),
  },
  {
    q: t(
      "When a source of sound moves towards you, what happens to the frequency it gives out?",
      "声源向你运动时，它自身发出的频率怎样变化？",
    ),
    a: t("nothing: only the frequency you receive changes", "不变：变的只是你接收到的频率"),
    wrong: [t("it increases", "升高"), t("it decreases", "降低"), t("it doubles", "加倍")],
    why: t(
      "The Doppler effect is about the waves received; the source vibrates as it always does.",
      "多普勒效应说的是接收到的波；声源本身照常振动。",
    ),
  },
  {
    q: t(
      "A source of sound moves towards a listener. What happens to the wavelength of the sound between them?",
      "声源向听者运动。两者之间声波的波长怎样变化？",
    ),
    a: t("it becomes shorter", "变短"),
    wrong: [t("it becomes longer", "变长"), t("it stays the same", "不变"), t("it becomes zero", "变为零")],
    why: t(
      "The source moves on between sending one crest and the next, so the crests ahead of it are closer together.",
      "声源在发出相邻两个波峰之间向前移动，所以它前方的波峰靠得更近。",
    ),
  },
  {
    q: t(
      "A listener moves towards a source of sound at rest. What happens to the wavelength of the sound?",
      "听者向静止的声源运动。声波的波长怎样变化？",
    ),
    a: t("it stays the same; the listener just meets the waves more often", "不变；听者只是更频繁地遇到波"),
    wrong: [t("it becomes shorter", "变短"), t("it becomes longer", "变长"), t("it becomes zero", "变为零")],
    why: t(
      "With the source at rest the waves in the air are unchanged; the listener's motion changes only how often they arrive.",
      "声源静止时空气中的波不变；听者的运动只改变波到达的频率。",
    ),
  },
  {
    q: t("How does a traffic radar gun tell the speed of a car?", "交通测速雷达怎样测出汽车的速度？"),
    a: t("from the change in frequency of the waves reflected by the moving car", "根据被运动的汽车反射的波的频率变化"),
    wrong: [
      t("from how loud the reflected waves are", "根据反射波的强弱"),
      t("from how long the waves take to come back, once", "根据一次往返所用的时间"),
      t("from the colour of the car", "根据汽车的颜色"),
    ],
    why: t("The Doppler shift of the reflected waves is larger the faster the car moves.", "汽车运动得越快，反射波的多普勒频移越大。"),
  },
  {
    q: t(
      "Light from a distant galaxy is shifted to lower frequencies, towards the red. What does this tell us?",
      "遥远星系的光频率变低，向红端移动。这说明了什么？",
    ),
    a: t("the galaxy is moving away from us", "星系正在远离我们"),
    wrong: [
      t("the galaxy is moving towards us", "星系正在靠近我们"),
      t("the galaxy is very hot", "星系温度很高"),
      t("the galaxy is at rest", "星系静止不动"),
    ],
    why: t(
      "A source moving away gives lower received frequencies; for light this is the red shift.",
      "远离的波源使接收到的频率降低；对光而言就是红移。",
    ),
  },
  {
    q: t(
      "A doctor measures blood flow with ultrasound. What does the Doppler shift of the echo show?",
      "医生用超声波测量血流。回声的多普勒频移说明什么？",
    ),
    a: t("how fast, and which way, the blood is moving", "血液流动的快慢和方向"),
    wrong: [
      t("how much blood there is", "血液有多少"),
      t("the temperature of the blood", "血液的温度"),
      t("the colour of the blood", "血液的颜色"),
    ],
    why: t(
      "Blood moving towards the probe raises the echo's frequency, blood moving away lowers it, more for faster flow.",
      "流向探头的血液使回声频率升高，远离的使之降低，流速越大变化越大。",
    ),
  },
  {
    q: t(
      "A car with its horn sounding drives in a circle around you at a steady speed. What pitch do you hear?",
      "一辆鸣着喇叭的汽车以不变的速率绕你做圆周运动。你听到的音调怎样？",
    ),
    a: t("the horn's own pitch: the car is neither approaching nor receding", "喇叭本身的音调：汽车既不靠近也不远离"),
    wrong: [
      t("a higher pitch", "较高的音调"),
      t("a lower pitch", "较低的音调"),
      t("a pitch rising and falling once each lap", "每圈升高降低一次的音调"),
    ],
    why: t(
      "Only motion along the line to the listener shifts the frequency; on a circle round you the car's distance never changes.",
      "只有沿着与听者连线方向的运动才会使频率改变；绕你做圆周运动时，车与你的距离始终不变。",
    ),
  },
  {
    q: t("Which of these makes the Doppler shift of a siren larger?", "下列哪种情况使警笛的多普勒频移更大？"),
    a: t("the siren moving faster", "警笛运动得更快"),
    wrong: [
      t("the siren being louder", "警笛更响"),
      t("the listener standing farther away", "听者站得更远"),
      t("the siren being nearer to the listener", "警笛离听者更近"),
    ],
    why: t(
      "The shift depends on the speeds of the source and the listener along the line between them, not on loudness or distance.",
      "频移取决于声源和听者沿两者连线方向的速度，而与响度或距离无关。",
    ),
  },
  {
    q: t(
      "Both a source and a listener move in the same direction at the same speed. What frequency does the listener hear?",
      "声源和听者以相同的速度沿同一方向运动。听者听到的频率怎样？",
    ),
    a: t("the source's own frequency", "声源本身的频率"),
    wrong: [t("a higher frequency", "较高的频率"), t("a lower frequency", "较低的频率"), t("no sound at all", "听不到声音")],
    why: t(
      "The distance between them does not change, so the waves arrive as often as they are sent.",
      "两者的距离不变，所以波到达的快慢与发出的快慢相同。",
    ),
  },
];

const aboutDoppler: KnowledgePointDef = {
  id: "doppler-facts",
  title: t("The Doppler effect in the world", "生活中的多普勒效应"),
  explanation: t(
    `Whenever a source and an observer move closer together, the observed frequency is **higher**; whenever they move apart, it is **lower**. Only motion along the line between them counts.

The effect is used widely: radar guns time cars by the shift of reflected waves; doctors measure blood flow with the shift of ultrasound echoes; astronomers find that distant galaxies are moving away from us by the **red shift** of their light.

> **Watch out.** The source's own frequency never changes; it is the frequency **received** that shifts. And a louder or nearer source is not shifted more: only speed matters.`,
    `只要波源和观察者相互靠近，观察到的频率就**升高**；相互远离，频率就**降低**。只有沿两者连线方向的运动才起作用。

多普勒效应用途很广：测速雷达根据反射波的频移测出车速；医生根据超声回波的频移测量血流速度；天文学家根据遥远星系的光的**红移**，发现它们正在远离我们。

> **注意。** 波源本身的频率从不改变，改变的是**接收到**的频率。波源更响或更近，频移并不更大：只有速度起作用。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(dopplerFacts),
      t(
        "Moving closer raises the received frequency, moving apart lowers it, and the source's own frequency never changes; the answer agrees.",
        "相互靠近时接收频率升高，相互远离时降低，波源本身的频率不变；答案与此相符。",
      ),
    );
  },
};

/** dopplerEffect teaches the change in frequency heard from moving sources and by moving listeners. */
export const dopplerEffect: TopicDef = {
  id: "doppler-effect",
  title: t("The Doppler Effect", "多普勒效应"),
  summary: t(
    "Find the frequency heard from a moving source or by a moving listener, and explain uses of the Doppler effect.",
    "求运动的声源发出的、或运动的观察者听到的频率，并解释多普勒效应的应用。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["the-wave-equation"],
  encompasses: [],
  intro: t(
    `Stand by a road as a racing car screams past: its note drops sharply the moment it goes by. Nothing about the engine changed; what changed is how the car was moving relative to you.

A source moving towards you crowds its waves together, so more arrive each second; moving away it spreads them out. The same happens if you move instead. This is the **Doppler effect**, and it lets radar measure speeds, doctors watch blood flow, and astronomers tell that the universe is expanding.

In this lesson we work out the frequencies heard when a source or a listener moves.`,
    `站在路边，赛车呼啸而过：它驶过的那一刻，声音的音调骤然降低。发动机并没有变化，变的是赛车相对于你的运动。

波源向你运动时把波挤紧，每秒到达的波更多；远离时把波拉开。你自己运动时也是这样。这就是**多普勒效应**，雷达用它测速，医生用它观察血流，天文学家用它发现宇宙正在膨胀。

这节课计算波源或观察者运动时听到的频率。`,
  ),
  knowledgePoints: [movingSource, movingListener, aboutDoppler],
};

// ---------------------------------------------------------------- intensity

const intensityFromPower: KnowledgePointDef = {
  id: "intensity-from-power-and-distance",
  title: t("Intensity from power and distance", "由功率和距离求强度"),
  explanation: t(
    `The **intensity** of a wave is the power it carries through each square metre facing it, in watts per square metre:

$$I = \\frac{P}{A}.$$

A small source sending power $P$ equally in all directions spreads it over spheres; at a distance $r$ the sphere's area is $4\\pi r^{2}$, so

$$I = \\frac{P}{4\\pi r^{2}}.$$

A loudspeaker giving out $2\\ \\mathrm{W}$ of sound has, $5\\ \\mathrm{m}$ away, $I = \\frac{2}{4\\pi \\times 25} \\approx 6.37 \\times 10^{-3}\\ \\mathrm{W/m^{2}}$.

> **Watch out.** Square the distance, and use the area of the whole sphere, $4\\pi r^{2}$, not of a circle, $\\pi r^{2}$.`,
    `波的**强度**是单位时间内通过垂直于传播方向的单位面积的能量，即每平方米的功率，单位是瓦每平方米：

$$I = \\frac{P}{A}.$$

向四面八方均匀发出功率 $P$ 的小波源，能量分布在一个个球面上；距离为 $r$ 处球面面积为 $4\\pi r^{2}$，所以

$$I = \\frac{P}{4\\pi r^{2}}.$$

发出 $2\\ \\mathrm{W}$ 声功率的扬声器，在 $5\\ \\mathrm{m}$ 处 $I = \\frac{2}{4\\pi \\times 25} \\approx 6.37 \\times 10^{-3}\\ \\mathrm{W/m^{2}}$。

> **注意。** 距离要平方；要用整个球面的面积 $4\\pi r^{2}$，而不是圆的面积 $\\pi r^{2}$。`,
  ),
  generate(rng) {
    const P = Q.parse(rng.cycle(["0.5", "1", "2", "5", "10", "20", "40", "100", "0.2", "60"]));
    const r = Q.of(rng.pick([2, 3, 4, 5, 8, 10, 20]));
    const I = decimal(P.toNumber() / (4 * Math.PI * r.toNumber() ** 2));
    const what = rng.pick([
      { en: "A small loudspeaker", zh: "一个小扬声器" },
      { en: "A siren", zh: "一个警报器" },
      { en: "A small source", zh: "一个小声源" },
    ]);
    return quantityProblem({
      prompt: t(
        `${what.en} gives out $${qty(P, "W")}$ of sound equally in all directions. What is the intensity of the sound $${qty(r, "m")}$ away?`,
        `${what.zh}向四面八方均匀发出 $${qty(P, "W")}$ 的声功率。距它 $${qty(r, "m")}$ 处声音的强度是多少？`,
      ),
      answer: I,
      unit: "W/m^2",
      mistakes: [
        {
          value: decimal(P.toNumber() / (Math.PI * r.toNumber() ** 2)),
          why: t(
            "Spread the power over the whole sphere, $4\\pi r^{2}$, not a circle.",
            "要把功率分布在整个球面 $4\\pi r^{2}$ 上，而不是一个圆上。",
          ),
        },
        {
          value: decimal(P.toNumber() / (4 * Math.PI * r.toNumber())),
          why: t("Square the distance: the area of a sphere is $4\\pi r^{2}$.", "距离要平方：球面面积是 $4\\pi r^{2}$。"),
        },
        {
          value: P.div(r.pow(2)),
          why: t("The area of the sphere is $4\\pi r^{2}$: include the $4\\pi$.", "球面面积是 $4\\pi r^{2}$：别漏了 $4\\pi$。"),
        },
      ],
      solution: t(
        `At $${show(r)}\\ \\mathrm{m}$ the power is spread over a sphere of area $4\\pi r^{2} = 4\\pi \\times ${show(r)}^{2} \\approx ${show(decimal(4 * Math.PI * r.toNumber() ** 2))}\\ \\mathrm{m^{2}}$, so

$$I = \\frac{P}{4\\pi r^{2}} = \\frac{${show(P)}}{${show(decimal(4 * Math.PI * r.toNumber() ** 2))}} \\approx ${qty(I, "W/m^2")}.$$

**Check.** $I \\times 4\\pi r^{2} \\approx ${show(decimal(I.toNumber() * 4 * Math.PI * r.toNumber() ** 2), 3)}\\ \\mathrm{W}$, the power of the source. ✓`,
        `在 $${show(r)}\\ \\mathrm{m}$ 处，功率分布在面积为 $4\\pi r^{2} = 4\\pi \\times ${show(r)}^{2} \\approx ${show(decimal(4 * Math.PI * r.toNumber() ** 2))}\\ \\mathrm{m^{2}}$ 的球面上，所以

$$I = \\frac{P}{4\\pi r^{2}} = \\frac{${show(P)}}{${show(decimal(4 * Math.PI * r.toNumber() ** 2))}} \\approx ${qty(I, "W/m^2")}.$$

**检验。** $I \\times 4\\pi r^{2} \\approx ${show(decimal(I.toNumber() * 4 * Math.PI * r.toNumber() ** 2), 3)}\\ \\mathrm{W}$，正是声源的功率。✓`,
      ),
    });
  },
};

const intensityAtDistance: KnowledgePointDef = {
  id: "intensity-at-another-distance",
  title: t("The inverse square law", "强度与距离的平方成反比"),
  explanation: t(
    `Since $I = \\frac{P}{4\\pi r^{2}}$, the intensity from a small source falls as the **square** of the distance grows: the **inverse square law**.

$$\\frac{I_2}{I_1} = \\left(\\frac{r_1}{r_2}\\right)^{2}.$$

Twice as far, the same power is spread over four times the area, so the intensity is a quarter; three times as far, a ninth.

> **Watch out.** Doubling the distance quarters the intensity, it does not halve it; and moving closer raises the intensity.`,
    `由于 $I = \\frac{P}{4\\pi r^{2}}$，小波源产生的强度随距离的**平方**增大而减小，这就是**平方反比定律**：

$$\\frac{I_2}{I_1} = \\left(\\frac{r_1}{r_2}\\right)^{2}.$$

距离变为两倍，同样的功率分布在四倍的面积上，强度变为四分之一；距离变为三倍，强度变为九分之一。

> **注意。** 距离加倍，强度变为四分之一，而不是一半；距离变近，强度增大。`,
  ),
  generate(rng) {
    const pair = rng.cycle([
      [2, 4],
      [3, 6],
      [2, 6],
      [4, 2],
      [5, 10],
      [10, 5],
      [3, 9],
      [6, 3],
      [4, 8],
      [2, 10],
      [5, 15],
    ] as const);
    const [r1, r2] = pair;
    const I1 = Q.parse(rng.pick(["0.08", "0.4", "1.2", "3.6", "0.9", "2"]));
    const I2 = I1.mul(Q.of(r1 * r1)).div(Q.of(r2 * r2));
    return quantityProblem({
      prompt: t(
        `The intensity of sound from a small source is $${qty(I1, "W/m^2")}$ at $${qty(Q.of(r1), "m")}$ from it. What is the intensity at $${qty(Q.of(r2), "m")}$ from it?`,
        `距一个小声源 $${qty(Q.of(r1), "m")}$ 处声音的强度为 $${qty(I1, "W/m^2")}$。距它 $${qty(Q.of(r2), "m")}$ 处的强度是多少？`,
      ),
      answer: I2,
      unit: "W/m^2",
      mistakes: [
        {
          value: I1.mul(Q.of(r1)).div(Q.of(r2)),
          why: t("Intensity falls as the square of the distance: square the ratio.", "强度与距离的平方成反比：比值要平方。"),
        },
        {
          value: I1.mul(Q.of(r2 * r2)).div(Q.of(r1 * r1)),
          why: t(
            `Turn the ratio over: ${r2 > r1 ? "farther away" : "nearer"} the intensity is ${r2 > r1 ? "smaller" : "larger"}.`,
            `比值倒过来了：${r2 > r1 ? "越远" : "越近"}强度越${r2 > r1 ? "小" : "大"}。`,
          ),
        },
      ],
      solution: t(
        `By the inverse square law,

$$I_2 = I_1\\left(\\frac{r_1}{r_2}\\right)^{2} = ${show(I1)} \\times \\left(\\frac{${r1}}{${r2}}\\right)^{2} ${approx(I2)} ${qty(I2, "W/m^2")}.$$

**Check.** The distance is $\\frac{${r2}}{${r1}} ${approx(Q.of(r2).div(Q.of(r1)))} ${show(Q.of(r2).div(Q.of(r1)))}$ times as large, so the intensity is $${show(Q.of(r1 * r1).div(Q.of(r2 * r2)))}$ times as large: $${show(I1)} \\times ${show(Q.of(r1 * r1).div(Q.of(r2 * r2)))} ${approx(I2)} ${show(I2)}$. ✓`,
        `由平方反比定律，

$$I_2 = I_1\\left(\\frac{r_1}{r_2}\\right)^{2} = ${show(I1)} \\times \\left(\\frac{${r1}}{${r2}}\\right)^{2} ${approx(I2)} ${qty(I2, "W/m^2")}.$$

**检验。** 距离是原来的 $\\frac{${r2}}{${r1}} ${approx(Q.of(r2).div(Q.of(r1)))} ${show(Q.of(r2).div(Q.of(r1)))}$ 倍，强度是原来的 $${show(Q.of(r1 * r1).div(Q.of(r2 * r2)))}$ 倍：$${show(I1)} \\times ${show(Q.of(r1 * r1).div(Q.of(r2 * r2)))} ${approx(I2)} ${show(I2)}$。✓`,
      ),
    });
  },
};

const intensityAmplitude: KnowledgePointDef = {
  id: "intensity-and-amplitude",
  title: t("Intensity and amplitude", "强度与振幅"),
  explanation: t(
    `The energy of an oscillating particle is proportional to the square of its amplitude, as for any simple harmonic motion. So the intensity of a wave is proportional to the **square of its amplitude**:

$$I \\propto A^{2}, \\qquad \\frac{I_2}{I_1} = \\left(\\frac{A_2}{A_1}\\right)^{2}.$$

Doubling the amplitude of a wave carries four times the power through each square metre.

> **Watch out.** Square the ratio of amplitudes. And the other way round, a quarter of the intensity means half the amplitude, not a quarter.`,
    `和所有简谐运动一样，振动质点的能量与振幅的平方成正比。所以波的强度与**振幅的平方**成正比：

$$I \\propto A^{2}, \\qquad \\frac{I_2}{I_1} = \\left(\\frac{A_2}{A_1}\\right)^{2}.$$

振幅加倍，每平方米通过的功率变为四倍。

> **注意。** 振幅之比要平方。反过来，强度变为四分之一，振幅变为一半，而不是四分之一。`,
  ),
  generate(rng) {
    const askIntensity = rng.cycle([true, false, true]);
    const k = rng.cycle([2, 3, 4, 0.5, 1.5, 5, 0.25]);
    if (askIntensity) {
      const I1 = Q.parse(rng.pick(["0.01", "0.02", "0.05", "0.2", "0.4", "1.6"]));
      const kq = Q.parse(String(k));
      const I2 = I1.mul(kq.pow(2));
      return quantityProblem({
        prompt: t(
          `A wave has an intensity of $${qty(I1, "W/m^2")}$. Its amplitude is changed to $${show(kq)}$ times as large, with the frequency the same. What is its new intensity?`,
          `一列波的强度为 $${qty(I1, "W/m^2")}$。频率不变，振幅变为原来的 $${show(kq)}$ 倍。新的强度是多少？`,
        ),
        answer: I2,
        unit: "W/m^2",
        mistakes: [
          {
            value: I1.mul(kq),
            why: t("Intensity is proportional to the square of the amplitude: square the factor.", "强度与振幅的平方成正比：倍数要平方。"),
          },
          {
            value: I1.div(kq.pow(2)),
            why: t(
              `${k > 1 ? "A larger" : "A smaller"} amplitude means ${k > 1 ? "more" : "less"} intensity: multiply by the square of the factor.`,
              `振幅${k > 1 ? "变大" : "变小"}，强度${k > 1 ? "变大" : "变小"}：要乘以倍数的平方。`,
            ),
          },
        ],
        solution: t(
          `Since $I \\propto A^{2}$, multiplying the amplitude by $${show(kq)}$ multiplies the intensity by $${show(kq)}^{2} = ${show(kq.pow(2))}$:

$$I_2 = ${show(I1)} \\times ${show(kq.pow(2))} ${approx(I2)} ${qty(I2, "W/m^2")}.$$

**Check.** $\\sqrt{\\frac{${show(I2)}}{${show(I1)}}} = ${show(kq)}$, the factor by which the amplitude changed. ✓`,
          `因为 $I \\propto A^{2}$，振幅乘以 $${show(kq)}$，强度乘以 $${show(kq)}^{2} = ${show(kq.pow(2))}$：

$$I_2 = ${show(I1)} \\times ${show(kq.pow(2))} ${approx(I2)} ${qty(I2, "W/m^2")}.$$

**检验。** $\\sqrt{\\frac{${show(I2)}}{${show(I1)}}} = ${show(kq)}$，正是振幅变化的倍数。✓`,
        ),
      });
    }
    const m = rng.pick([4, 9, 16, 25, 0.25, 100]);
    const A1 = Q.parse(rng.pick(["0.2", "0.5", "1", "2", "3", "4"]));
    const mq = Q.parse(String(m));
    const A2 = decimal(A1.toNumber() * Math.sqrt(m));
    return quantityProblem({
      prompt: t(
        `A wave of amplitude $${qty(A1, "cm")}$ has its intensity changed to $${show(mq)}$ times as large, with the frequency the same. What is its new amplitude?`,
        `振幅为 $${qty(A1, "cm")}$ 的一列波，频率不变，强度变为原来的 $${show(mq)}$ 倍。新的振幅是多少？`,
      ),
      answer: A2,
      unit: "cm",
      mistakes: [
        {
          value: A1.mul(mq),
          why: t(
            "The amplitude changes by the square root of the factor: $A \\propto \\sqrt{I}$.",
            "振幅按倍数的平方根变化：$A \\propto \\sqrt{I}$。",
          ),
        },
        {
          value: A1.mul(mq.pow(2)),
          why: t(
            "Take the square root of the factor, don't square it: $I \\propto A^{2}$.",
            "倍数要开平方，而不是平方：$I \\propto A^{2}$。",
          ),
        },
      ],
      solution: t(
        `Since $I \\propto A^{2}$, the amplitude is proportional to $\\sqrt{I}$; the intensity grows by a factor of $${show(mq)}$, so the amplitude grows by $\\sqrt{${show(mq)}} = ${show(decimal(Math.sqrt(m)))}$:

$$A_2 = ${show(A1)} \\times ${show(decimal(Math.sqrt(m)))} = ${qty(A2, "cm")}.$$

**Check.** $\\left(\\frac{${show(A2)}}{${show(A1)}}\\right)^{2} = ${show(mq)}$, the factor of the intensity. ✓`,
        `因为 $I \\propto A^{2}$，振幅与 $\\sqrt{I}$ 成正比；强度变为 $${show(mq)}$ 倍，振幅变为 $\\sqrt{${show(mq)}} = ${show(decimal(Math.sqrt(m)))}$ 倍：

$$A_2 = ${show(A1)} \\times ${show(decimal(Math.sqrt(m)))} = ${qty(A2, "cm")}.$$

**检验。** $\\left(\\frac{${show(A2)}}{${show(A1)}}\\right)^{2} = ${show(mq)}$，正是强度变化的倍数。✓`,
      ),
    });
  },
};

/** intensityOfAWave teaches the intensity of waves, the inverse square law and its link with amplitude. */
export const intensityOfAWave: TopicDef = {
  id: "intensity-of-a-wave",
  title: t("The Intensity of a Wave", "波的强度"),
  summary: t(
    "Find the intensity of a wave from its power and distance, use the inverse square law, and relate intensity to amplitude.",
    "由功率和距离求波的强度，运用平方反比定律，并把强度与振幅联系起来。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["wave-properties", "power"],
  encompasses: [],
  intro: t(
    `Walk away from a loudspeaker and the music fades fast: step back from one metre to two and it is not half as loud but a quarter as intense. The power of the speaker is spreading over ever larger spheres, and each square metre gets a smaller share.

That share, the power per square metre, is the **intensity** of a wave. It falls as the square of the distance from a small source, and it grows as the square of the wave's amplitude.

In this lesson we find intensities and how they change with distance and amplitude.`,
    `离开扬声器，音乐声很快变弱：从一米退到两米，强度不是变为一半，而是变为四分之一。扬声器的功率分布在越来越大的球面上，每平方米分到的越来越少。

这一份，即每平方米的功率，就是波的**强度**。小波源产生的强度与距离的平方成反比，与波的振幅的平方成正比。

这节课求波的强度，以及它随距离和振幅的变化。`,
  ),
  knowledgePoints: [intensityFromPower, intensityAtDistance, intensityAmplitude],
};
