import type { Figure, KnowledgePointDef, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q, roundSignificant } from "@ga/subject-math";
import {
  approx,
  blackbodyCurves,
  choiceProblem,
  decayCircles,
  decayTracks,
  energyLevels,
  graph,
  hydrogenLevels,
  photocurrent,
  qty,
  quantityProblem,
  type RayField,
  show,
} from "@ga/subject-physics";

/** ten is a power of ten as an exact Q. */
const ten = (n: number) => Q.of(10).pow(n);
/** sci reads a floating-point result, such as a square root, as an exact Q to ten significant figures. */
function sci(x: number): Q {
  const [m = "0", ex = "0"] = x.toExponential(9).split("e");
  return Q.parse(m).mul(ten(Number(ex)));
}
/** p reads a decimal, perhaps with an exponent such as "2.0e6", as an exact Q. */
const p = (s: string): Q => {
  const [m = "0", ex] = s.split("e");
  return ex === undefined ? Q.parse(s) : Q.parse(m).mul(ten(Number(ex)));
};
/** h is Planck's constant as school problems take it, in J·s. */
const h = p("6.63").mul(ten(-34));
/** e is the elementary charge as school problems take it, in C; it also turns electronvolts into joules. */
const e = p("1.6").mul(ten(-19));
/** c is the speed of light in a vacuum, in m/s. */
const c = Q.of(3).mul(ten(8));
/** me is the mass of an electron, in kg. */
const me = p("9.1").mul(ten(-31));
const nm = ten(-9);
const hTex = "6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}";
const eTex = "1.6 \\times 10^{-19}\\ \\mathrm{C}";
const cTex = "3.0 \\times 10^{8}\\ \\mathrm{m/s}";
/** constants states the values of h, e and c a problem uses. */
const constants = t(` (Take $h = ${hTex}$, $e = ${eTex}$ and $c = ${cTex}$.)`, `（取 $h = ${hTex}$，$e = ${eTex}$，$c = ${cTex}$。）`);

/** Fact is a question with one right answer, its wrong options, why the answer holds, and perhaps a figure. */
interface Fact {
  readonly q: Text;
  readonly a: Text;
  readonly wrong: readonly Text[];
  readonly why: Text;
  readonly figure?: Figure;
}

/** fact builds a Fact from English and Chinese pairs. */
const fact = (
  q: [string, string],
  a: [string, string],
  wrong: readonly [string, string][],
  why: [string, string],
  figure?: Figure,
): Fact => ({
  q: t(...q),
  a: t(...a),
  wrong: wrong.map((w) => t(...w)),
  why: t(...why),
  ...(figure && { figure }),
});

/** factProblem asks one fact as a choice, every wrong option explained by the fact's reason. */
function factProblem(rng: Rng, f: Fact, check: Text) {
  const problem = choiceProblem(rng, {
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
  return f.figure ? { ...problem, figure: f.figure } : problem;
}

// ---------------------------------------------------------------- blackbody radiation and energy quanta

const curves: Figure = {
  svg: blackbodyCurves([1700, 1300, 1000], ["T₁", "T₂", "T₃"]),
  alt: t(
    "Three curves of radiated intensity against wavelength for a black body at temperatures T₁, T₂ and T₃; the T₁ curve is highest and peaks at the shortest wavelength, the T₃ curve lowest and peaks at the longest.",
    "黑体在 T₁、T₂、T₃ 三个温度下辐射强度随波长变化的三条曲线；T₁ 曲线最高，峰值对应的波长最短，T₃ 曲线最低，峰值对应的波长最长。",
  ),
};

const blackbodyFacts: readonly Fact[] = [
  fact(
    [
      "The figure shows a black body's radiation at three temperatures. Which temperature is the highest?",
      "图为黑体在三个温度下的辐射强度曲线。哪个温度最高？",
    ],
    ["T₁", "T₁"],
    [
      ["T₂", "T₂"],
      ["T₃", "T₃"],
      ["They are all the same", "三者相同"],
    ],
    [
      "A hotter body radiates more at every wavelength, and its peak lies at a shorter wavelength: T₁'s curve is highest, its peak farthest left.",
      "温度越高，各波长的辐射强度都越大，峰值向波长较短的方向移动：T₁ 曲线最高，峰值最靠左。",
    ],
    curves,
  ),
  fact(
    ["As a black body gets hotter, how does the peak of its radiation move?", "黑体温度升高时，辐射强度的峰值怎样移动？"],
    ["Towards shorter wavelengths", "向波长较短的方向移动"],
    [
      ["Towards longer wavelengths", "向波长较长的方向移动"],
      ["It does not move", "不移动"],
      ["It disappears", "峰值消失"],
    ],
    [
      "The peak's wavelength falls as the temperature rises, which is why hot bodies glow red, then yellow, then white.",
      "峰值对应的波长随温度升高而变短，所以物体被加热时先发红光，再发黄光、白光。",
    ],
    curves,
  ),
  fact(
    ["What is a black body?", "什么是黑体？"],
    ["A body that absorbs all the radiation falling on it", "能完全吸收照射到它上面的各种电磁波的物体"],
    [
      ["A body painted black", "涂成黑色的物体"],
      ["A body that gives out no radiation", "不辐射电磁波的物体"],
      ["A body at absolute zero", "处于绝对零度的物体"],
    ],
    [
      "A black body reflects nothing; it still radiates, and its radiation depends only on its temperature.",
      "黑体不反射电磁波，但它仍然辐射，其辐射只与温度有关。",
    ],
  ),
  fact(
    ["What does the radiation of a black body depend on?", "黑体辐射的规律与什么有关？"],
    ["Only its temperature", "只与温度有关"],
    [
      ["Its material and shape", "材料和形状"],
      ["Its colour", "颜色"],
      ["Its size only", "只与大小有关"],
    ],
    [
      "Unlike ordinary bodies, whose radiation depends on material and surface too, a black body's spectrum is set by its temperature alone.",
      "一般物体的辐射还与材料、表面状况有关，黑体辐射只由温度决定。",
    ],
  ),
  fact(
    ["Which object is the best model of a black body?", "下列哪个最接近黑体？"],
    ["A small hole in the wall of a closed cavity", "空腔壁上的一个小孔"],
    [
      ["A polished silver mirror", "抛光的银镜"],
      ["A sheet of white paper", "一张白纸"],
      ["A pane of clear glass", "一块透明玻璃"],
    ],
    [
      "Radiation entering the hole is reflected again and again inside and almost never comes out: the hole absorbs nearly everything.",
      "射入小孔的电磁波在空腔内多次反射，几乎不能再出来：小孔几乎吸收全部辐射。",
    ],
  ),
  fact(
    ["What did Planck assume in 1900 to explain blackbody radiation?", "1900 年普朗克为解释黑体辐射提出了什么假设？"],
    ["Energy is given out and absorbed in whole numbers of quanta hν", "能量只能是最小能量值 hν 的整数倍，一份一份地辐射或吸收"],
    [
      ["Light travels faster in hot bodies", "光在热物体中传播得更快"],
      ["Energy can take any value", "能量可以取任意值"],
      ["Black bodies do not radiate", "黑体不辐射"],
    ],
    [
      "Planck's energy quanta, ε = hν, made the theory fit the measured curves, and began quantum physics.",
      "普朗克的能量子 ε = hν 使理论与实验曲线相符，开创了量子物理。",
    ],
  ),
  fact(
    [
      "Classical physics predicted that a black body would radiate without limit at short wavelengths. What was this failure called?",
      "经典物理预言黑体在短波区的辐射会无限增大。这一失败被称为什么？",
    ],
    ["The ultraviolet catastrophe", "紫外灾难"],
    [
      ["The photoelectric effect", "光电效应"],
      ["The red shift", "红移"],
      ["The infrared limit", "红外极限"],
    ],
    [
      "Measured curves fall to zero at short wavelengths; only Planck's quanta explained it.",
      "实验曲线在短波区降为零，只有普朗克的能量子假设能解释。",
    ],
  ),
  fact(
    [
      "As a black body gets hotter, what happens to the total energy it radiates each second?",
      "黑体温度升高时，单位时间辐射的总能量怎样变化？",
    ],
    ["It increases", "增大"],
    [
      ["It decreases", "减小"],
      ["It stays the same", "不变"],
      ["It drops to zero", "变为零"],
    ],
    [
      "The whole curve rises with temperature, so the area under it, the total radiation, grows.",
      "整条曲线随温度升高而升高，曲线下的面积即辐射总能量增大。",
    ],
    curves,
  ),
  fact(
    ["A piece of iron is heated in a furnace. In what order does its glow change?", "一块铁在炉中加热。它发光的颜色依次怎样变化？"],
    ["Dull red, then yellow, then white", "暗红、黄、白"],
    [
      ["White, then yellow, then red", "白、黄、红"],
      ["Blue, then red", "蓝、红"],
      ["It stays red", "一直是红色"],
    ],
    [
      "The peak of its radiation moves to shorter wavelengths as it gets hotter, so more and more of the visible spectrum shines.",
      "温度越高，辐射峰值向短波移动，可见光的成分越来越多。",
    ],
  ),
  fact(
    ["How does the size of an energy quantum ε = hν depend on the frequency?", "能量子 ε = hν 的大小与频率有什么关系？"],
    ["It is proportional to the frequency", "与频率成正比"],
    [
      ["It is inversely proportional to the frequency", "与频率成反比"],
      ["It is the same for every frequency", "与频率无关"],
      ["It is proportional to the square of the frequency", "与频率的平方成正比"],
    ],
    [
      "ε = hν, with h a constant, so a quantum of violet light carries more energy than one of red.",
      "ε = hν，h 为常量，所以紫光的能量子比红光的大。",
    ],
  ),
  fact(
    ["Why do we not notice energy coming in quanta in everyday life?", "为什么日常生活中觉察不到能量是一份一份的？"],
    ["Each quantum is tiny, about 10⁻¹⁹ J for visible light", "每份能量极小，可见光约为 10⁻¹⁹ J"],
    [
      ["Quanta exist only in the laboratory", "能量子只存在于实验室中"],
      ["Everyday energy is not electromagnetic", "日常的能量不是电磁能量"],
      ["Quanta are too slow", "能量子太慢"],
    ],
    [
      "With h = 6.63 × 10⁻³⁴ J·s, a lamp gives out about 10²⁰ quanta a second, so the steps are far too small to see.",
      "h = 6.63 × 10⁻³⁴ J·s，一盏灯每秒发出约 10²⁰ 份能量子，台阶太小，觉察不到。",
    ],
  ),
];

const blackbody: KnowledgePointDef = {
  id: "blackbody-radiation",
  title: t("Blackbody radiation", "黑体辐射"),
  explanation: t(
    `Every body radiates electromagnetic waves, more strongly the hotter it is. A **black body** absorbs all the radiation that falls on it, and its own radiation depends **only on its temperature**. As it gets hotter:

- it radiates more at every wavelength;
- the **peak** of its radiation moves to **shorter wavelengths**.

{{figure 0}}

Classical physics could not explain these curves. In 1900 **Planck** assumed that energy is given out and absorbed only in whole numbers of **quanta**, each $\\varepsilon = h\\nu$, and his formula fitted the measurements exactly.

> **Watch out.** A black body is not simply black-coloured; it is any body that absorbs everything, such as a small hole in a closed box.`,
    `一切物体都在辐射电磁波，温度越高辐射越强。能完全吸收照射到它上面的各种电磁波的物体叫**黑体**，黑体的辐射**只与温度有关**。温度升高时：

- 各种波长的辐射强度都增大；
- 辐射强度的**峰值**向**波长较短**的方向移动。

{{figure 0}}

经典物理无法解释这些曲线。1900 年**普朗克**假设能量只能一份一份地辐射或吸收，每一份是一个**能量子** $\\varepsilon = h\\nu$，他的公式与实验完全相符。

> **注意。** 黑体不只是黑颜色的物体，而是能完全吸收各种辐射的物体，例如封闭空腔上的小孔。`,
  ),
  figures: [curves],
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(blackbodyFacts),
      t("The hotter a black body, the more it radiates and the shorter its peak wavelength.", "黑体温度越高，辐射越强，峰值波长越短。"),
    );
  },
};

/** quantumCases are a wavelength in nanometres and what is asked about its quantum. */
const quantumCases: readonly (readonly [number, "J" | "eV" | "nu"])[] = [
  [663, "J"],
  [500, "eV"],
  [331.5, "nu"],
  [600, "J"],
  [400, "eV"],
  [221, "J"],
  [450, "nu"],
  [1000, "J"],
  [300, "eV"],
  [700, "nu"],
  [250, "J"],
  [552.5, "eV"],
];

const quantumEnergy: KnowledgePointDef = {
  id: "energy-of-a-quantum",
  title: t("The energy of a quantum, ε = hν", "能量子 ε = hν"),
  explanation: t(
    `Light of frequency $\\nu$ comes in quanta, each of energy

$$\\varepsilon = h\\nu = \\frac{hc}{\\lambda},$$

where $h = ${hTex}$ is **Planck's constant**. Energies this small are often given in **electronvolts**: $1\\ \\mathrm{eV} = ${eTex.replace("\\ \\mathrm{C}", "")}\\ \\mathrm{J}$, the energy an electron gains across $1\\ \\mathrm{V}$.

For red light of $\\lambda = 663\\ \\mathrm{nm}$: $\\varepsilon = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{663 \\times 10^{-9}} = 3.0 \\times 10^{-19}\\ \\mathrm{J} \\approx 1.9\\ \\mathrm{eV}$.

> **Watch out.** Put the wavelength in metres, and divide joules by $1.6 \\times 10^{-19}$ to get electronvolts.`,
    `频率为 $\\nu$ 的光的能量是一份一份的，每份能量

$$\\varepsilon = h\\nu = \\frac{hc}{\\lambda},$$

其中 $h = ${hTex}$ 叫**普朗克常量**。这样小的能量常用**电子伏特**表示：$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$，即一个电子经过 $1\\ \\mathrm{V}$ 电压加速获得的能量。

例如 $\\lambda = 663\\ \\mathrm{nm}$ 的红光：$\\varepsilon = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{663 \\times 10^{-9}} = 3.0 \\times 10^{-19}\\ \\mathrm{J} \\approx 1.9\\ \\mathrm{eV}$。

> **注意。** 波长要化为米；焦耳除以 $1.6 \\times 10^{-19}$ 才是电子伏特。`,
  ),
  generate(rng) {
    const [lamNm, ask] = rng.cycle(quantumCases);
    const lam = p(String(lamNm)).mul(nm);
    const nu = c.div(lam);
    const E = h.mul(nu);
    const eV = E.div(e);
    if (ask === "nu")
      return quantityProblem({
        prompt: t(
          `Each quantum of a beam of light carries $${qty(E, "J")}$. What is the frequency of the light?${constants.en}`,
          `一束光每个能量子的能量为 $${qty(E, "J")}$。这束光的频率是多少？${constants["zh-CN"]}`,
        ),
        answer: nu,
        unit: "Hz",
        mistakes: [
          {
            value: E.mul(h),
            why: t(
              "Divide by Planck's constant: $\\nu = \\frac{\\varepsilon}{h}$.",
              "要除以普朗克常量：$\\nu = \\frac{\\varepsilon}{h}$。",
            ),
          },
        ],
        solution: t(
          `From $\\varepsilon = h\\nu$,

$$\\nu = \\frac{\\varepsilon}{h} = \\frac{${show(E)}}{6.63 \\times 10^{-34}} ${approx(nu)} ${qty(nu, "Hz")}.$$

**Check.** The wavelength is $\\frac{c}{\\nu} ${approx(lamNm)} ${lamNm}\\ \\mathrm{nm}$, light near the visible range. ✓`,
          `由 $\\varepsilon = h\\nu$，

$$\\nu = \\frac{\\varepsilon}{h} = \\frac{${show(E)}}{6.63 \\times 10^{-34}} ${approx(nu)} ${qty(nu, "Hz")}.$$

**检验。** 波长 $\\frac{c}{\\nu} ${approx(lamNm)} ${lamNm}\\ \\mathrm{nm}$，在可见光附近。✓`,
        ),
      });
    const inEV = ask === "eV";
    return quantityProblem({
      prompt: t(
        `What is the energy of one quantum of light of wavelength $${lamNm}\\ \\mathrm{nm}$${inEV ? ", in electronvolts" : ""}?${constants.en}`,
        `波长为 $${lamNm}\\ \\mathrm{nm}$ 的光，一个能量子的能量是多少${inEV ? "电子伏特" : ""}？${constants["zh-CN"]}`,
      ),
      answer: inEV ? eV : E,
      unit: inEV ? "eV" : "J",
      mistakes: [
        { value: h.mul(c).div(p(String(lamNm))), unit: "J", why: t("Turn nanometres into metres first.", "先把纳米化为米。") },
        {
          value: h.mul(lam).div(c),
          unit: "J",
          why: t(
            "$\\varepsilon = \\frac{hc}{\\lambda}$: the wavelength goes underneath.",
            "$\\varepsilon = \\frac{hc}{\\lambda}$：波长在分母上。",
          ),
        },
        ...(inEV
          ? [
              {
                value: E.mul(e),
                unit: "J",
                why: t(
                  "Divide by $1.6 \\times 10^{-19}$ to turn joules into electronvolts.",
                  "焦耳除以 $1.6 \\times 10^{-19}$ 才是电子伏特。",
                ),
              },
            ]
          : []),
      ],
      solution: t(
        `$$\\varepsilon = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${lamNm} \\times 10^{-9}} ${approx(E)} ${qty(E, "J")}${inEV ? ` = \\frac{${show(E)}}{1.6 \\times 10^{-19}}\\ \\mathrm{eV} ${approx(eV)} ${qty(eV, "eV")}` : ""}.$$

${lamNm < 400 ? "This is ultraviolet light, of shorter wavelength than violet, so its quanta are larger than those of visible light." : lamNm > 760 ? "This is infrared, of longer wavelength than red, so its quanta are smaller than those of visible light." : "This is visible light, whose quanta carry between about 1.6 and 3.1 eV."}

**Check.** Shorter wavelengths have larger quanta: $\\varepsilon \\propto \\frac{1}{\\lambda}$. ✓`,
        `$$\\varepsilon = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${lamNm} \\times 10^{-9}} ${approx(E)} ${qty(E, "J")}${inEV ? ` = \\frac{${show(E)}}{1.6 \\times 10^{-19}}\\ \\mathrm{eV} ${approx(eV)} ${qty(eV, "eV")}` : ""}.$$

${lamNm < 400 ? "这是紫外线，波长比紫光短，能量子比可见光的大。" : lamNm > 760 ? "这是红外线，波长比红光长，能量子比可见光的小。" : "这是可见光，能量子约在 1.6 eV 到 3.1 eV 之间。"}

**检验。** 波长越短，能量子越大：$\\varepsilon \\propto \\frac{1}{\\lambda}$。✓`,
      ),
    });
  },
};

/** photonCases are a source's power in milliwatts, its wavelength in nanometres, and whether the number of quanta a second is asked. */
const photonCases: readonly (readonly [string, number, boolean])[] = [
  ["1", 663, true],
  ["5", 500, true],
  ["2", 600, false],
  ["3", 400, true],
  ["0.5", 663, false],
  ["10", 1000, true],
  ["4", 450, false],
  ["2", 532, true],
  ["1", 331.5, false],
  ["6", 700, true],
  ["8", 300, false],
  ["1.5", 650, true],
];

const quantaPerSecond: KnowledgePointDef = {
  id: "quanta-given-out-per-second",
  title: t("How many quanta a second", "每秒辐射的能量子数"),
  explanation: t(
    `A source of power $P$ giving out light of one wavelength sends out $P$ joules a second, in quanta of $\\frac{hc}{\\lambda}$ each, so the number of quanta a second is

$$N = \\frac{P}{h\\nu} = \\frac{P\\lambda}{hc}.$$

A $1\\ \\mathrm{mW}$ red laser ($663\\ \\mathrm{nm}$, quanta of $3.0 \\times 10^{-19}\\ \\mathrm{J}$) gives out about $3.3 \\times 10^{15}$ quanta a second: so many that the light seems continuous.

> **Watch out.** Convert milliwatts to watts and nanometres to metres before dividing.`,
    `功率为 $P$、发出单一波长光的光源，每秒发出 $P$ 焦耳的能量，每份能量为 $\\frac{hc}{\\lambda}$，所以每秒发出的能量子数为

$$N = \\frac{P}{h\\nu} = \\frac{P\\lambda}{hc}.$$

$1\\ \\mathrm{mW}$ 的红色激光（$663\\ \\mathrm{nm}$，每份能量 $3.0 \\times 10^{-19}\\ \\mathrm{J}$）每秒约发出 $3.3 \\times 10^{15}$ 个能量子：数目如此之多，光看起来是连续的。

> **注意。** 先把毫瓦化为瓦、纳米化为米，再相除。`,
  ),
  generate(rng) {
    const [mw, lamNm, askN] = rng.cycle(photonCases);
    const P = p(mw).mul(ten(-3));
    const lam = p(String(lamNm)).mul(nm);
    const E = h.mul(c).div(lam);
    const N = P.div(E);
    if (askN)
      return quantityProblem({
        prompt: t(
          `A laser of power $${mw}\\ \\mathrm{mW}$ gives out light of wavelength $${lamNm}\\ \\mathrm{nm}$. How many quanta does it give out each second?${constants.en}`,
          `功率为 $${mw}\\ \\mathrm{mW}$ 的激光器发出波长为 $${lamNm}\\ \\mathrm{nm}$ 的光。它每秒发出多少个能量子？${constants["zh-CN"]}`,
        ),
        answer: N,
        unit: "",
        mistakes: [
          { value: N.mul(ten(3)), why: t("$1\\ \\mathrm{mW} = 10^{-3}\\ \\mathrm{W}$.", "$1\\ \\mathrm{mW} = 10^{-3}\\ \\mathrm{W}$。") },
          { value: P.mul(E), why: t("Divide the energy a second by the energy of one quantum.", "要用每秒的能量除以一个能量子的能量。") },
        ],
        solution: t(
          `Each quantum carries $\\varepsilon = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${lamNm} \\times 10^{-9}} ${approx(E)} ${qty(E, "J")}$.

The laser gives out $${show(P)}\\ \\mathrm{J}$ a second, so $N = \\frac{P}{\\varepsilon} = \\frac{${show(P)}}{${show(E)}} ${approx(N)} ${show(N)}$ quanta a second.

**Check.** $N\\varepsilon ${approx(N.mul(E))} ${show(N.mul(E))}\\ \\mathrm{W}$, the laser's power. ✓`,
          `每个能量子的能量 $\\varepsilon = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${lamNm} \\times 10^{-9}} ${approx(E)} ${qty(E, "J")}$。

激光器每秒发出 $${show(P)}\\ \\mathrm{J}$ 的能量，所以 $N = \\frac{P}{\\varepsilon} = \\frac{${show(P)}}{${show(E)}} ${approx(N)} ${show(N)}$ 个。

**检验。** $N\\varepsilon ${approx(N.mul(E))} ${show(N.mul(E))}\\ \\mathrm{W}$，等于激光器的功率。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A source gives out $${show(N)}$ quanta of light of wavelength $${lamNm}\\ \\mathrm{nm}$ each second. What is its power?${constants.en}`,
        `某光源每秒发出 $${show(N)}$ 个波长为 $${lamNm}\\ \\mathrm{nm}$ 的能量子。它的发光功率是多少？${constants["zh-CN"]}`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        {
          value: N.div(E),
          why: t(
            "Power is the number a second times the energy of each: $P = N\\varepsilon$.",
            "功率等于每秒的个数乘以每个的能量：$P = N\\varepsilon$。",
          ),
        },
      ],
      solution: t(
        `Each quantum carries $\\varepsilon = \\frac{hc}{\\lambda} ${approx(E)} ${qty(E, "J")}$.

So $P = N\\varepsilon = ${show(N)} \\times ${show(E)} ${approx(P)} ${qty(P, "W")}$.

**Check.** That is $${show(P.mul(ten(3)))}\\ \\mathrm{mW}$, the power of a small laser. ✓`,
        `每个能量子的能量 $\\varepsilon = \\frac{hc}{\\lambda} ${approx(E)} ${qty(E, "J")}$。

所以 $P = N\\varepsilon = ${show(N)} \\times ${show(E)} ${approx(P)} ${qty(P, "W")}$。

**检验。** 即 $${show(P.mul(ten(3)))}\\ \\mathrm{mW}$，是小型激光器的功率。✓`,
      ),
    });
  },
};

/** blackbodyRadiation teaches blackbody radiation and Planck's energy quanta. */
export const blackbodyRadiation: TopicDef = {
  id: "blackbody-radiation-and-energy-quanta",
  title: t("Blackbody Radiation and Energy Quanta", "黑体辐射与能量子"),
  summary: t(
    "Describe how a black body's radiation changes with temperature, and use Planck's quanta ε = hν = hc/λ, in joules and electronvolts.",
    "描述黑体辐射随温度的变化，使用普朗克能量子 ε = hν = hc/λ，单位为焦耳和电子伏特。",
  ),
  strand: "modern",
  prerequisites: ["lc-oscillation-and-electromagnetic-waves"],
  encompasses: [],
  intro: t(
    `Heat a poker and it glows dull red, then orange, then white. At the end of the nineteenth century, physics could not explain the colours of glowing bodies: its best theory predicted an infinite blaze of ultraviolet.

In 1900 Max Planck found a way out with a strange assumption: energy comes in tiny packets, quanta, each worth hν. It was the start of quantum physics.

In this lesson we study blackbody radiation and calculate with energy quanta.`,
    `把火钳放进炉火中，它先发暗红光，然后发橙光，最后发白光。十九世纪末，物理学无法解释发光物体的颜色：最好的理论竟然预言会有无穷强的紫外辐射。

1900 年普朗克提出一个奇特的假设：能量是一小份一小份的，每份是 hν。量子物理由此诞生。

这节课学习黑体辐射，并用能量子进行计算。`,
  ),
  knowledgePoints: [blackbody, quantumEnergy, quantaPerSecond],
};

// ---------------------------------------------------------------- the photoelectric effect

/** Metal is a metal by name with its work function in eV, as in the school table. */
interface Metal {
  readonly name: Text;
  readonly w: string;
}
const metals: Readonly<Record<string, Metal>> = {
  tungsten: { name: t("tungsten", "钨"), w: "4.54" },
  calcium: { name: t("calcium", "钙"), w: "3.20" },
  sodium: { name: t("sodium", "钠"), w: "2.29" },
  potassium: { name: t("potassium", "钾"), w: "2.25" },
  rubidium: { name: t("rubidium", "铷"), w: "2.13" },
  zinc: { name: t("zinc", "锌"), w: "3.34" },
};
const metal = (k: string) => metals[k] ?? { name: t("a metal", "某金属"), w: "2.25" };

/** equationCases are a metal, the light (a photon energy in eV, or a frequency in units of 10¹⁵ Hz), and what is asked. */
const equationCases: readonly (readonly [string, "eV" | "Hz", string, "Ek" | "W" | "EkJ"])[] = [
  ["sodium", "eV", "3.0", "Ek"],
  ["calcium", "eV", "4.5", "Ek"],
  ["tungsten", "Hz", "1.5", "Ek"],
  ["potassium", "eV", "2.75", "EkJ"],
  ["zinc", "eV", "5.0", "W"],
  ["rubidium", "Hz", "1.0", "Ek"],
  ["sodium", "Hz", "0.75", "EkJ"],
  ["calcium", "eV", "6.2", "W"],
  ["tungsten", "eV", "6.0", "Ek"],
  ["potassium", "Hz", "1.2", "W"],
  ["zinc", "Hz", "1.25", "Ek"],
  ["rubidium", "eV", "3.5", "EkJ"],
];

const photoelectricEquation: KnowledgePointDef = {
  id: "einsteins-photoelectric-equation",
  title: t("Einstein's photoelectric equation", "爱因斯坦光电效应方程"),
  explanation: t(
    `When light falls on a metal, it can knock out electrons: the **photoelectric effect**. Einstein explained it with **photons**: light is absorbed in whole quanta $h\\nu$, one photon by one electron. The electron spends at least the **work function** $W_0$ of the metal to get out, so the fastest photoelectrons leave with

$$E_k = h\\nu - W_0.$$

With $h\\nu = 3.0\\ \\mathrm{eV}$ on sodium ($W_0 = 2.29\\ \\mathrm{eV}$), $E_k = 0.71\\ \\mathrm{eV}$.

> **Watch out.** $E_k$ is the **maximum** kinetic energy; electrons from deeper inside lose more and come out slower.`,
    `光照射到金属上，能使金属发射电子：这就是**光电效应**。爱因斯坦用**光子**说明它：光的能量是一份一份的，每份 $h\\nu$，一个电子吸收一个光子。电子逸出金属至少要做功 $W_0$，即**逸出功**，所以光电子的最大初动能为

$$E_k = h\\nu - W_0.$$

例如 $h\\nu = 3.0\\ \\mathrm{eV}$ 的光照射钠（$W_0 = 2.29\\ \\mathrm{eV}$），$E_k = 0.71\\ \\mathrm{eV}$。

> **注意。** $E_k$ 是**最大**初动能；来自金属内部较深处的电子损失更多能量，逸出时速度较小。`,
  ),
  generate(rng) {
    const [key, given, value, ask] = rng.cycle(equationCases);
    const m = metal(key);
    const W = p(m.w);
    const photon = given === "eV" ? p(value) : h.mul(p(value).mul(ten(15))).div(e);
    const Ek = photon.sub(W);
    const light =
      given === "eV"
        ? t(`light whose photons carry $${value}\\ \\mathrm{eV}$`, `光子能量为 $${value}\\ \\mathrm{eV}$ 的光`)
        : t(
            `light of frequency $${show(p(value).mul(ten(15)))}\\ \\mathrm{Hz}$`,
            `频率为 $${show(p(value).mul(ten(15)))}\\ \\mathrm{Hz}$ 的光`,
          );
    const photonStep =
      given === "eV"
        ? t(`$h\\nu = ${value}\\ \\mathrm{eV}$`, `$h\\nu = ${value}\\ \\mathrm{eV}$`)
        : t(
            `$h\\nu = \\frac{6.63 \\times 10^{-34} \\times ${show(p(value).mul(ten(15)))}}{1.6 \\times 10^{-19}}\\ \\mathrm{eV} ${approx(photon)} ${show(photon)}\\ \\mathrm{eV}$`,
            `$h\\nu = \\frac{6.63 \\times 10^{-34} \\times ${show(p(value).mul(ten(15)))}}{1.6 \\times 10^{-19}}\\ \\mathrm{eV} ${approx(photon)} ${show(photon)}\\ \\mathrm{eV}$`,
          );
    const note = given === "Hz" ? constants : t("", "");
    if (ask === "W")
      return quantityProblem({
        prompt: t(
          `When ${light.en} falls on a metal, the fastest photoelectrons have a kinetic energy of $${show(Ek)}\\ \\mathrm{eV}$. What is the metal's work function?${note.en}`,
          `用${light["zh-CN"]}照射某金属，光电子的最大初动能为 $${show(Ek)}\\ \\mathrm{eV}$。该金属的逸出功是多少？${note["zh-CN"]}`,
        ),
        answer: W,
        unit: "eV",
        mistakes: [
          {
            value: photon.add(Ek),
            why: t(
              "The electron spends the work function out of the photon's energy: $W_0 = h\\nu - E_k$.",
              "电子吸收光子能量后要克服逸出功：$W_0 = h\\nu - E_k$。",
            ),
          },
        ],
        solution: t(
          `The photon energy is ${photonStep.en}.

From $E_k = h\\nu - W_0$: $W_0 = h\\nu - E_k = ${show(photon)} - ${show(Ek)} ${approx(W)} ${show(W)}\\ \\mathrm{eV}$, the work function of ${m.name.en}.

**Check.** $${show(W)} + ${show(Ek)} = ${show(photon)}\\ \\mathrm{eV}$, the photon's energy. ✓`,
          `光子能量 ${photonStep["zh-CN"]}。

由 $E_k = h\\nu - W_0$：$W_0 = h\\nu - E_k = ${show(photon)} - ${show(Ek)} ${approx(W)} ${show(W)}\\ \\mathrm{eV}$，是${m.name["zh-CN"]}的逸出功。

**检验。** $${show(W)} + ${show(Ek)} = ${show(photon)}\\ \\mathrm{eV}$，等于光子能量。✓`,
        ),
      });
    const inJ = ask === "EkJ";
    const EkJ = Ek.mul(e);
    return quantityProblem({
      prompt: t(
        `The work function of ${m.name.en} is $${m.w}\\ \\mathrm{eV}$. When ${light.en} falls on it, what is the maximum kinetic energy of the photoelectrons${inJ ? ", in joules" : ""}?${inJ && given === "eV" ? " (Take $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$.)" : note.en}`,
        `${m.name["zh-CN"]}的逸出功为 $${m.w}\\ \\mathrm{eV}$。用${light["zh-CN"]}照射它，光电子的最大初动能是多少${inJ ? "焦耳" : ""}？${inJ && given === "eV" ? "（取 $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$。）" : note["zh-CN"]}`,
      ),
      answer: inJ ? EkJ : Ek,
      unit: inJ ? "J" : "eV",
      mistakes: [
        {
          value: photon.add(W),
          unit: "eV",
          why: t("The work function is used up getting out: subtract it.", "逸出功是逸出时消耗的能量：要减去它。"),
        },
        {
          value: photon,
          unit: "eV",
          why: t("Part of the photon's energy, the work function, is spent getting out of the metal.", "光子能量的一部分用于克服逸出功。"),
        },
      ],
      solution: t(
        `The photon energy is ${photonStep.en}.

$$E_k = h\\nu - W_0 = ${show(photon)} - ${m.w} ${approx(Ek)} ${show(Ek)}\\ \\mathrm{eV}${inJ ? ` = ${show(Ek)} \\times 1.6 \\times 10^{-19}\\ \\mathrm{J} ${approx(EkJ)} ${qty(EkJ, "J")}` : ""}.$$

**Check.** $E_k > 0$ because the photon's energy exceeds the work function, so electrons do come out. ✓`,
        `光子能量 ${photonStep["zh-CN"]}。

$$E_k = h\\nu - W_0 = ${show(photon)} - ${m.w} ${approx(Ek)} ${show(Ek)}\\ \\mathrm{eV}${inJ ? ` = ${show(Ek)} \\times 1.6 \\times 10^{-19}\\ \\mathrm{J} ${approx(EkJ)} ${qty(EkJ, "J")}` : ""}.$$

**检验。** 光子能量大于逸出功，$E_k > 0$，确实有光电子逸出。✓`,
      ),
    });
  },
};

/** cutoffCases are a metal and what is asked: the cutoff frequency, the cutoff wavelength, or the work function from a given cutoff frequency. */
const cutoffCases: readonly (readonly [string, "nu" | "lam" | "W"])[] = [
  ["sodium", "nu"],
  ["tungsten", "lam"],
  ["calcium", "W"],
  ["potassium", "nu"],
  ["zinc", "lam"],
  ["rubidium", "W"],
  ["calcium", "nu"],
  ["sodium", "lam"],
  ["tungsten", "W"],
  ["rubidium", "nu"],
  ["potassium", "lam"],
  ["zinc", "W"],
];

const cutoffFrequency: KnowledgePointDef = {
  id: "cutoff-frequency",
  title: t("The cutoff frequency", "截止频率"),
  explanation: t(
    `A photon must bring at least the work function to free an electron, so light below the **cutoff frequency**

$$\\nu_c = \\frac{W_0}{h}$$

frees no electrons at all, however bright it is. The matching **cutoff wavelength** is $\\lambda_c = \\frac{c}{\\nu_c} = \\frac{hc}{W_0}$: only light of shorter wavelength works.

For sodium, $W_0 = 2.29\\ \\mathrm{eV} = 3.66 \\times 10^{-19}\\ \\mathrm{J}$, so $\\nu_c \\approx 5.5 \\times 10^{14}\\ \\mathrm{Hz}$, green light.

> **Watch out.** Turn the work function into joules before dividing by $h$.`,
    `光子能量至少等于逸出功才能使电子逸出，所以频率低于**截止频率**

$$\\nu_c = \\frac{W_0}{h}$$

的光，无论多强都不能产生光电效应。对应的**截止波长** $\\lambda_c = \\frac{c}{\\nu_c} = \\frac{hc}{W_0}$：只有波长比它短的光才能产生光电效应。

例如钠 $W_0 = 2.29\\ \\mathrm{eV} = 3.66 \\times 10^{-19}\\ \\mathrm{J}$，$\\nu_c \\approx 5.5 \\times 10^{14}\\ \\mathrm{Hz}$，是绿光。

> **注意。** 先把逸出功化为焦耳，再除以 $h$。`,
  ),
  generate(rng) {
    const [key, ask] = rng.cycle(cutoffCases);
    const m = metal(key);
    const W = p(m.w);
    const WJ = W.mul(e);
    const nuc = WJ.div(h);
    const lamc = c.div(nuc);
    const nuc3 = roundSignificant(nuc, 3);
    const toJ = `W_0 = ${m.w} \\times 1.6 \\times 10^{-19}\\ \\mathrm{J} ${approx(WJ)} ${qty(WJ, "J")}`;
    if (ask === "W")
      return quantityProblem({
        prompt: t(
          `Light of frequencies below $${show(nuc, 3)}\\ \\mathrm{Hz}$ frees no electrons from a metal surface. What is the metal's work function, in electronvolts?${constants.en}`,
          `频率低于 $${show(nuc, 3)}\\ \\mathrm{Hz}$ 的光不能使某金属发射光电子。该金属的逸出功是多少电子伏特？${constants["zh-CN"]}`,
        ),
        answer: nuc3.mul(h).div(e),
        unit: "eV",
        mistakes: [
          {
            value: nuc3.mul(h),
            unit: "eV",
            why: t(
              "$h\\nu_c$ is in joules; divide by $1.6 \\times 10^{-19}$ for electronvolts.",
              "$h\\nu_c$ 的单位是焦耳；除以 $1.6 \\times 10^{-19}$ 才是电子伏特。",
            ),
          },
        ],
        solution: t(
          `The frequency given is the cutoff frequency, where a photon brings just the work function:

$$W_0 = h\\nu_c = \\frac{6.63 \\times 10^{-34} \\times ${show(nuc, 3)}}{1.6 \\times 10^{-19}}\\ \\mathrm{eV} \\approx ${m.w}\\ \\mathrm{eV},$$

the work function of ${m.name.en}.

**Check.** Work functions of metals lie between about 2 and 5 eV. ✓`,
          `给出的频率就是截止频率，此时光子能量恰好等于逸出功：

$$W_0 = h\\nu_c = \\frac{6.63 \\times 10^{-34} \\times ${show(nuc, 3)}}{1.6 \\times 10^{-19}}\\ \\mathrm{eV} \\approx ${m.w}\\ \\mathrm{eV},$$

是${m.name["zh-CN"]}的逸出功。

**检验。** 金属的逸出功一般在 2～5 eV 之间。✓`,
        ),
      });
    if (ask === "nu")
      return quantityProblem({
        prompt: t(
          `The work function of ${m.name.en} is $${m.w}\\ \\mathrm{eV}$. What is its cutoff frequency?${constants.en}`,
          `${m.name["zh-CN"]}的逸出功为 $${m.w}\\ \\mathrm{eV}$。它的截止频率是多少？${constants["zh-CN"]}`,
        ),
        answer: nuc,
        unit: "Hz",
        mistakes: [
          { value: W.div(h), why: t("Turn electronvolts into joules first.", "先把电子伏特化为焦耳。") },
          { value: WJ.mul(h), why: t("$\\nu_c = \\frac{W_0}{h}$: divide by $h$.", "$\\nu_c = \\frac{W_0}{h}$：要除以 $h$。") },
        ],
        solution: t(
          `In joules, $${toJ}$.

$$\\nu_c = \\frac{W_0}{h} = \\frac{${show(WJ)}}{6.63 \\times 10^{-34}} ${approx(nuc)} ${qty(nuc, "Hz")}.$$

**Check.** Light of this frequency has wavelength $\\frac{c}{\\nu_c} ${approx(lamc.div(nm), 3)} ${show(lamc.div(nm), 3)}\\ \\mathrm{nm}$. ✓`,
          `化为焦耳：$${toJ}$。

$$\\nu_c = \\frac{W_0}{h} = \\frac{${show(WJ)}}{6.63 \\times 10^{-34}} ${approx(nuc)} ${qty(nuc, "Hz")}.$$

**检验。** 这个频率的光波长为 $\\frac{c}{\\nu_c} ${approx(lamc.div(nm), 3)} ${show(lamc.div(nm), 3)}\\ \\mathrm{nm}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `The work function of ${m.name.en} is $${m.w}\\ \\mathrm{eV}$. What is the longest wavelength of light that can free electrons from it?${constants.en}`,
        `${m.name["zh-CN"]}的逸出功为 $${m.w}\\ \\mathrm{eV}$。能使它发射光电子的光的最大波长是多少？${constants["zh-CN"]}`,
      ),
      answer: lamc,
      unit: "m",
      mistakes: [{ value: lamc.mul(e), why: t("Turn electronvolts into joules first.", "先把电子伏特化为焦耳。") }],
      solution: t(
        `In joules, $${toJ}$. The photon must bring at least $W_0$, so $\\frac{hc}{\\lambda} \\ge W_0$:

$$\\lambda_c = \\frac{hc}{W_0} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${show(WJ)}} ${approx(lamc)} ${qty(lamc, "m")} \\approx ${show(lamc.div(nm), 3)}\\ \\mathrm{nm}.$$

**Check.** Longer wavelengths have smaller quanta, below the work function, and free no electrons. ✓`,
        `化为焦耳：$${toJ}$。光子能量至少为 $W_0$，即 $\\frac{hc}{\\lambda} \\ge W_0$：

$$\\lambda_c = \\frac{hc}{W_0} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${show(WJ)}} ${approx(lamc)} ${qty(lamc, "m")} \\approx ${show(lamc.div(nm), 3)}\\ \\mathrm{nm}.$$

**检验。** 波长更长的光，光子能量小于逸出功，不能使电子逸出。✓`,
      ),
    });
  },
};

const photoelectricFacts: readonly Fact[] = [
  fact(
    ["Light below a metal's cutoff frequency is made much brighter. What happens?", "频率低于某金属截止频率的光，强度大大增加。会怎样？"],
    ["Still no electrons are freed", "仍然没有光电子逸出"],
    [
      ["Electrons are freed after a while", "过一会儿就有电子逸出"],
      ["Electrons are freed at once", "立即有电子逸出"],
      ["Fewer electrons are freed", "逸出的电子变少"],
    ],
    [
      "Each electron absorbs one photon, and a photon below the cutoff frequency has less than the work function, however many there are.",
      "每个电子只吸收一个光子，频率低于截止频率时光子能量小于逸出功，光子再多也没用。",
    ],
  ),
  fact(
    [
      "Light above the cutoff frequency is made brighter, keeping its frequency. What changes?",
      "保持频率不变（高于截止频率），使光变强。什么改变？",
    ],
    ["More photoelectrons are freed each second", "每秒逸出的光电子数增多"],
    [
      ["The photoelectrons are faster", "光电子速度变大"],
      ["The work function falls", "逸出功减小"],
      ["The cutoff frequency rises", "截止频率升高"],
    ],
    [
      "Brighter light has more photons a second, each with the same energy hν: more electrons, but the same maximum kinetic energy.",
      "光越强，每秒光子数越多，每个光子能量 hν 不变：光电子数增多，最大初动能不变。",
    ],
  ),
  fact(
    [
      "How does the maximum kinetic energy of photoelectrons depend on the light's frequency?",
      "光电子的最大初动能与入射光频率有什么关系？",
    ],
    ["It increases linearly with frequency, but is not proportional to it", "随频率线性增大，但不与频率成正比"],
    [
      ["It is proportional to the frequency", "与频率成正比"],
      ["It does not depend on frequency", "与频率无关"],
      ["It decreases as frequency rises", "随频率增大而减小"],
    ],
    [
      "E_k = hν − W₀ is a straight line in ν with a negative intercept, so doubling ν does not double E_k.",
      "E_k = hν − W₀ 是 ν 的一次函数，截距为负，ν 加倍，E_k 并不加倍。",
    ],
  ),
  fact(
    ["How long after light of high enough frequency arrives do photoelectrons appear?", "足够高频率的光照射后，经过多长时间产生光电子？"],
    ["Almost at once, within about 10⁻⁹ s", "几乎是瞬时的，不超过 10⁻⁹ s"],
    [
      ["After the metal warms up", "等金属变热以后"],
      ["After several seconds of dim light", "弱光要照射几秒钟以后"],
      ["Only after the light is switched off", "关闭光源以后"],
    ],
    [
      "One photon gives its whole energy to one electron at once; there is no need to gather energy over time, as the wave picture predicted.",
      "一个电子一次吸收一个光子的全部能量，不需要像波动理论预言的那样积累能量。",
    ],
  ),
  fact(
    [
      "Which feature of the photoelectric effect could the wave theory of light NOT explain?",
      "光电效应的哪个特点是光的波动理论无法解释的？",
    ],
    ["The existence of a cutoff frequency", "存在截止频率"],
    [
      ["That light carries energy", "光具有能量"],
      ["That metals contain electrons", "金属中有电子"],
      ["That brighter light gives more current", "光越强，电流越大"],
    ],
    [
      "In the wave picture any light, given time and brightness, should free electrons; in fact frequency decides, as photons explain.",
      "按照波动理论，任何光只要足够强、照射足够久都能使电子逸出；实际上起决定作用的是频率，光子说才能解释。",
    ],
  ),
  fact(
    ["What is the work function of a metal?", "金属的逸出功是什么？"],
    ["The least energy needed to free an electron from its surface", "使电子脱离金属表面所需做功的最小值"],
    [
      ["The energy of the photon", "光子的能量"],
      ["The kinetic energy of the fastest electron", "最快的电子的动能"],
      ["The energy needed to melt the metal", "熔化金属所需的能量"],
    ],
    [
      "Electrons are held in the metal; W₀ is the work done against that hold by the most loosely bound ones, and it differs from metal to metal.",
      "电子被金属束缚，W₀ 是束缚最弱的电子逸出所做的功，不同金属的逸出功不同。",
    ],
  ),
  fact(
    ["Does the cutoff frequency depend on the metal, the light, or both?", "截止频率与金属有关，与光有关，还是都有关？"],
    ["Only on the metal", "只与金属有关"],
    [
      ["Only on the light's brightness", "只与光的强弱有关"],
      ["On both", "都有关"],
      ["On neither", "都无关"],
    ],
    ["ν_c = W₀/h, and the work function belongs to the metal.", "ν_c = W₀/h，逸出功由金属决定。"],
  ),
  fact(
    ["Who explained the photoelectric effect with photons, in 1905?", "1905 年谁用光子说解释了光电效应？"],
    ["Einstein", "爱因斯坦"],
    [
      ["Planck", "普朗克"],
      ["Newton", "牛顿"],
      ["Bohr", "玻尔"],
    ],
    [
      "Planck quantized the energy of radiators; Einstein went further and said light itself travels as quanta, photons.",
      "普朗克认为辐射体的能量是量子化的；爱因斯坦进一步提出光本身就是由光子组成的。",
    ],
  ),
  fact(
    [
      "Ultraviolet light frees electrons from zinc, but red light, however bright, does not. Why?",
      "紫外线能使锌发射电子，而红光再强也不能。为什么？",
    ],
    ["Red photons have less energy than zinc's work function", "红光光子的能量小于锌的逸出功"],
    [
      ["Red light is not electromagnetic", "红光不是电磁波"],
      ["Red light is too dim", "红光太弱"],
      ["Zinc reflects red light completely", "锌把红光全部反射"],
    ],
    [
      "Ultraviolet photons carry more than 3.34 eV; red ones, below 2 eV, cannot free an electron alone.",
      "紫外线光子能量大于 3.34 eV；红光光子能量小于 2 eV，不能单独使电子逸出。",
    ],
  ),
  fact(
    ["What does the photoelectric effect show about light?", "光电效应说明光具有什么性质？"],
    ["It behaves as particles, photons", "粒子性（光子）"],
    [
      ["It is only a wave", "只是波"],
      ["It has no energy", "没有能量"],
      ["It is longitudinal", "是纵波"],
    ],
    [
      "Interference shows light's wave nature; the photoelectric effect shows its particle nature: light has both.",
      "干涉说明光的波动性；光电效应说明光的粒子性：光具有波粒二象性。",
    ],
  ),
  fact(
    [
      "Light of one frequency falls on two metals. Which gives the faster photoelectrons?",
      "同一频率的光照射两种金属。哪种金属逸出的光电子更快？",
    ],
    ["The one with the smaller work function", "逸出功较小的"],
    [
      ["The one with the larger work function", "逸出功较大的"],
      ["Both the same", "一样快"],
      ["The denser one", "密度较大的"],
    ],
    [
      "E_k = hν − W₀: the same photon energy minus a smaller work function leaves more kinetic energy.",
      "E_k = hν − W₀：光子能量相同，逸出功越小，剩下的动能越大。",
    ],
  ),
];

const photoelectricLaws: KnowledgePointDef = {
  id: "laws-of-the-photoelectric-effect",
  title: t("The laws of the photoelectric effect", "光电效应的规律"),
  explanation: t(
    `Experiments show:

- below the **cutoff frequency** no electrons come out, however bright the light;
- above it, the **maximum kinetic energy** grows with the **frequency**, not with the brightness;
- **brighter** light frees **more** electrons a second;
- electrons come out **at once**, within $10^{-9}\\ \\mathrm{s}$.

The wave theory explains none of the first, second and fourth. Photons explain all four: one photon of energy $h\\nu$ is absorbed whole by one electron, and brighter light means more photons.

> **Watch out.** Brightness controls the number of photoelectrons; frequency controls their energy.`,
    `实验表明：

- 入射光频率低于**截止频率**时，无论光多强都不产生光电子；
- 高于截止频率时，光电子的**最大初动能**随入射光**频率**增大而增大，与光强无关；
- 光越**强**，单位时间逸出的光电子**越多**；
- 光电子的发射几乎是**瞬时**的，不超过 $10^{-9}\\ \\mathrm{s}$。

波动理论无法解释第一、二、四条。光子说能解释全部：一个电子一次吸收一个能量为 $h\\nu$ 的光子，光越强，光子越多。

> **注意。** 光强决定光电子的多少；频率决定光电子的能量。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(photoelectricFacts),
      t(
        "One photon gives hν to one electron: frequency sets the energy, brightness the number.",
        "一个电子吸收一个光子的能量 hν：频率决定能量，光强决定数目。",
      ),
    );
  },
};

/** photoelectricEffect teaches Einstein's equation, the cutoff frequency and the laws of the photoelectric effect. */
export const photoelectricEffect: TopicDef = {
  id: "photoelectric-effect",
  title: t("The Photoelectric Effect", "光电效应"),
  summary: t(
    "Use Einstein's equation Ek = hν − W₀ and the cutoff frequency ν_c = W₀/h, and explain the laws of the photoelectric effect with photons.",
    "使用爱因斯坦光电效应方程 Ek = hν − W₀ 和截止频率 ν_c = W₀/h，用光子说解释光电效应的规律。",
  ),
  strand: "modern",
  prerequisites: ["blackbody-radiation-and-energy-quanta", "kinetic-energy"],
  encompasses: [],
  intro: t(
    `Shine ultraviolet light on a clean zinc plate and it loses electrons at once. Shine the brightest red light you like, and nothing happens at all.

No wave theory could explain this. In 1905 Einstein did, by treating light as a stream of particles, photons, each carrying hν. It won him the Nobel Prize.

In this lesson we use Einstein's photoelectric equation.`,
    `用紫外线照射一块干净的锌板，锌板立即失去电子。用再强的红光照射，却什么也不发生。

任何波动理论都无法解释这一点。1905 年爱因斯坦把光看作一个个粒子，即光子，每个光子的能量为 hν，从而解释了它，并因此获得诺贝尔奖。

这节课使用爱因斯坦光电效应方程。`,
  ),
  knowledgePoints: [photoelectricEquation, cutoffFrequency, photoelectricLaws],
};

// ---------------------------------------------------------------- stopping voltage and the graphs of the photoelectric effect

/** stopCases are a photon energy in eV, a work function in eV, and what is asked. */
const stopCases: readonly (readonly [string, string, "U" | "Ek" | "W" | "v"])[] = [
  ["3.0", "2.29", "U"],
  ["4.5", "3.20", "Ek"],
  ["6.0", "4.54", "W"],
  ["2.75", "2.25", "v"],
  ["5.0", "3.34", "U"],
  ["3.5", "2.13", "Ek"],
  ["4.0", "2.29", "W"],
  ["4.0", "3.20", "v"],
  ["6.2", "4.54", "U"],
  ["3.0", "2.25", "Ek"],
  ["5.5", "3.34", "W"],
  ["3.4", "2.13", "U"],
];

const stoppingVoltage: KnowledgePointDef = {
  id: "stopping-voltage",
  title: t("The stopping voltage, eU_c = E_k", "遏止电压 eU_c = E_k"),
  explanation: t(
    `In a photocell, light frees electrons from the cathode K and they travel to the anode A. Reverse the voltage, making A negative, and the field slows them down. At the **stopping voltage** $U_c$ even the fastest electrons just fail to arrive, and the current stops:

$$eU_c = E_k = h\\nu - W_0.$$

Measured in volts, $U_c$ equals the maximum kinetic energy in electronvolts: $E_k = 1.5\\ \\mathrm{eV}$ needs $U_c = 1.5\\ \\mathrm{V}$.

> **Watch out.** The stopping voltage depends on the frequency and the metal, not on how bright the light is.`,
    `在光电管中，光照射阴极 K 使电子逸出，电子飞向阳极 A。加反向电压（A 接负极）时，电场使电子减速。当反向电压达到**遏止电压** $U_c$ 时，最快的电子也恰好不能到达阳极，电流为零：

$$eU_c = E_k = h\\nu - W_0.$$

以伏为单位的 $U_c$ 在数值上等于以电子伏为单位的最大初动能：$E_k = 1.5\\ \\mathrm{eV}$ 需要 $U_c = 1.5\\ \\mathrm{V}$。

> **注意。** 遏止电压由入射光频率和金属决定，与光的强弱无关。`,
  ),
  generate(rng) {
    const [ph, w, ask] = rng.cycle(stopCases);
    const photon = p(ph);
    const W = p(w);
    const Ek = photon.sub(W);
    if (ask === "Ek")
      return quantityProblem({
        prompt: t(
          `Light falls on the cathode of a photocell, and the photocurrent stops when the reverse voltage reaches $${show(Ek)}\\ \\mathrm{V}$. What is the maximum kinetic energy of the photoelectrons, in joules? (Take $e = ${eTex}$.)`,
          `光照射光电管的阴极，反向电压达到 $${show(Ek)}\\ \\mathrm{V}$ 时光电流恰好为零。光电子的最大初动能是多少焦耳？（取 $e = ${eTex}$。）`,
        ),
        answer: Ek.mul(e),
        unit: "J",
        mistakes: [{ value: Ek.div(e), why: t("$E_k = eU_c$: multiply by the charge.", "$E_k = eU_c$：要乘以电荷量。") }],
        solution: t(
          `At the stopping voltage the field takes all the kinetic energy of the fastest electrons:

$$E_k = eU_c = 1.6 \\times 10^{-19} \\times ${show(Ek)} ${approx(Ek.mul(e))} ${qty(Ek.mul(e), "J")},$$

that is, $${show(Ek)}\\ \\mathrm{eV}$.

**Check.** A stopping voltage of a few volts means a few electronvolts of energy. ✓`,
          `遏止电压下，电场恰好使最快的电子失去全部动能：

$$E_k = eU_c = 1.6 \\times 10^{-19} \\times ${show(Ek)} ${approx(Ek.mul(e))} ${qty(Ek.mul(e), "J")},$$

即 $${show(Ek)}\\ \\mathrm{eV}$。

**检验。** 遏止电压为几伏，对应几电子伏的能量。✓`,
        ),
      });
    if (ask === "W")
      return quantityProblem({
        prompt: t(
          `Photons of $${ph}\\ \\mathrm{eV}$ fall on the cathode of a photocell, and the stopping voltage is $${show(Ek)}\\ \\mathrm{V}$. What is the work function of the cathode?`,
          `能量为 $${ph}\\ \\mathrm{eV}$ 的光子照射光电管的阴极，遏止电压为 $${show(Ek)}\\ \\mathrm{V}$。阴极材料的逸出功是多少？`,
        ),
        answer: W,
        unit: "eV",
        mistakes: [{ value: photon.add(Ek), why: t("$W_0 = h\\nu - eU_c$: subtract.", "$W_0 = h\\nu - eU_c$：要相减。") }],
        solution: t(
          `The fastest electrons have $E_k = eU_c = ${show(Ek)}\\ \\mathrm{eV}$.

From $E_k = h\\nu - W_0$: $W_0 = h\\nu - eU_c = ${ph} - ${show(Ek)} = ${show(W)}\\ \\mathrm{eV}$.

**Check.** $${show(W)} + ${show(Ek)} = ${ph}$, the photon's energy. ✓`,
          `最快的电子 $E_k = eU_c = ${show(Ek)}\\ \\mathrm{eV}$。

由 $E_k = h\\nu - W_0$：$W_0 = h\\nu - eU_c = ${ph} - ${show(Ek)} = ${show(W)}\\ \\mathrm{eV}$。

**检验。** $${show(W)} + ${show(Ek)} = ${ph}$，等于光子能量。✓`,
        ),
      });
    if (ask === "v") {
      const v = sci(Math.sqrt(Ek.mul(e).mul(Q.of(2)).div(me).toNumber()));
      return quantityProblem({
        prompt: t(
          `Photons of $${ph}\\ \\mathrm{eV}$ fall on a metal of work function $${w}\\ \\mathrm{eV}$. What is the greatest speed of the photoelectrons? (Take $e = ${eTex}$ and $m_e = 9.1 \\times 10^{-31}\\ \\mathrm{kg}$.)`,
          `能量为 $${ph}\\ \\mathrm{eV}$ 的光子照射逸出功为 $${w}\\ \\mathrm{eV}$ 的金属。光电子的最大速度是多少？（取 $e = ${eTex}$，$m_e = 9.1 \\times 10^{-31}\\ \\mathrm{kg}$。）`,
        ),
        answer: v,
        unit: "m/s",
        sigFigs: 2,
        tolerance: "0.03",
        mistakes: [
          {
            value: sci(Math.sqrt(photon.mul(e).mul(Q.of(2)).div(me).toNumber())),
            why: t(
              "Subtract the work function first: only $h\\nu - W_0$ is left as kinetic energy.",
              "先减去逸出功：只有 $h\\nu - W_0$ 变为动能。",
            ),
          },
        ],
        solution: t(
          `$E_k = h\\nu - W_0 = ${ph} - ${w} = ${show(Ek)}\\ \\mathrm{eV} = ${qty(Ek.mul(e), "J")}$.

From $E_k = \\frac{1}{2}m_e v^2$: $v = \\sqrt{\\frac{2E_k}{m_e}} = \\sqrt{\\frac{2 \\times ${show(Ek.mul(e))}}{9.1 \\times 10^{-31}}} \\approx ${qty(v, "m/s", 2)}$.

**Check.** It is far below the speed of light, so $\\frac{1}{2}mv^2$ holds. ✓`,
          `$E_k = h\\nu - W_0 = ${ph} - ${w} = ${show(Ek)}\\ \\mathrm{eV} = ${qty(Ek.mul(e), "J")}$。

由 $E_k = \\frac{1}{2}m_e v^2$：$v = \\sqrt{\\frac{2E_k}{m_e}} = \\sqrt{\\frac{2 \\times ${show(Ek.mul(e))}}{9.1 \\times 10^{-31}}} \\approx ${qty(v, "m/s", 2)}$。

**检验。** 远小于光速，可以用 $\\frac{1}{2}mv^2$。✓`,
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `Photons of $${ph}\\ \\mathrm{eV}$ fall on the cathode of a photocell, whose work function is $${w}\\ \\mathrm{eV}$. What is the stopping voltage?`,
        `能量为 $${ph}\\ \\mathrm{eV}$ 的光子照射光电管的阴极，阴极材料的逸出功为 $${w}\\ \\mathrm{eV}$。遏止电压是多少？`,
      ),
      answer: Ek,
      unit: "V",
      mistakes: [
        {
          value: photon,
          why: t(
            "Only the energy left after the work function, $h\\nu - W_0$, must be stopped.",
            "需要被遏止的只是克服逸出功后剩下的能量 $h\\nu - W_0$。",
          ),
        },
        { value: photon.add(W), why: t("$eU_c = h\\nu - W_0$: subtract the work function.", "$eU_c = h\\nu - W_0$：要减去逸出功。") },
      ],
      solution: t(
        `The fastest photoelectrons have $E_k = h\\nu - W_0 = ${ph} - ${w} = ${show(Ek)}\\ \\mathrm{eV}$.

They are just stopped when $eU_c = E_k$, so $U_c = ${show(Ek)}\\ \\mathrm{V}$.

**Check.** An electron crossing $${show(Ek)}\\ \\mathrm{V}$ against the field loses $${show(Ek)}\\ \\mathrm{eV}$. ✓`,
        `最快的光电子 $E_k = h\\nu - W_0 = ${ph} - ${w} = ${show(Ek)}\\ \\mathrm{eV}$。

$eU_c = E_k$ 时恰好被遏止，所以 $U_c = ${show(Ek)}\\ \\mathrm{V}$。

**检验。** 电子逆着电场经过 $${show(Ek)}\\ \\mathrm{V}$ 的电压，失去 $${show(Ek)}\\ \\mathrm{eV}$ 的能量。✓`,
      ),
    });
  },
};

/** ekGraph draws Ek against ν for a metal of cutoff frequency nuc (in 10¹⁴ Hz), through the point (nu1, ek1), marking that point. */
function ekGraph(nuc: number, nu1: number, ek1: Q): Figure {
  const slope = ek1.toNumber() / (nu1 - nuc);
  const W = slope * nuc;
  const xMax = 14;
  return {
    svg: graph({ xMax, xStep: 2, yMin: -4, yMax: 4, yStep: 1, xName: "ν/(10¹⁴ Hz)", yName: "Eₖ/eV" }, [
      {
        kind: "line",
        points: [
          [0, -W],
          [nuc, 0],
        ],
        dashed: true,
      },
      {
        kind: "line",
        points: [
          [nuc, 0],
          [xMax, slope * (xMax - nuc)],
        ],
        accent: true,
      },
      { kind: "guide", at: [nu1, ek1.toNumber()] },
      { kind: "point", at: [nu1, ek1.toNumber()], label: `(${nu1}, ${show(ek1)})`, dir: "se" },
      { kind: "point", at: [nuc, 0], label: String(nuc), dir: "se" },
    ]),
    alt: t(
      `A straight line of Ek against frequency crossing the frequency axis at ${nuc} × 10¹⁴ Hz and passing through (${nu1} × 10¹⁴ Hz, ${show(ek1)} eV); its dashed extension meets the Ek axis below zero.`,
      `Ek 随频率变化的直线，与频率轴交于 ${nuc} × 10¹⁴ Hz，经过点（${nu1} × 10¹⁴ Hz，${show(ek1)} eV）；虚线延长后与 Ek 轴交于零以下。`,
    ),
  };
}

/** graphCases are a cutoff frequency and a point of the line, frequencies in 10¹⁴ Hz and energies in eV, and what is asked. */
const graphCases: readonly (readonly [number, number, string, "h" | "W" | "Ek"])[] = [
  [5, 10, "2.07", "h"],
  [6, 11, "2.07", "W"],
  [4, 10, "2.48", "Ek"],
  [5.5, 12, "2.69", "W"],
  [5, 12, "2.90", "Ek"],
  [6, 10, "1.66", "h"],
  [4, 9, "2.07", "W"],
  [5.5, 10, "1.86", "Ek"],
  [8, 13, "2.07", "h"],
  [5, 10, "2.07", "W"],
  [6, 11, "2.07", "Ek"],
  [4, 10, "2.48", "h"],
];

const ekFrequencyGraph: KnowledgePointDef = {
  id: "kinetic-energy-frequency-graph",
  title: t("The graph of E_k against ν", "E_k–ν 图像"),
  explanation: t(
    `Plotting $E_k = h\\nu - W_0$ against the frequency gives a **straight line**:

- it crosses the $\\nu$ axis at the **cutoff frequency** $\\nu_c$;
- its **slope** is Planck's constant $h$, the same for every metal;
- extended back, it meets the $E_k$ axis at $-W_0$.

{{figure 0}}

With $E_k$ in eV, the slope is $\\frac{h}{e}$: multiply by $e$ to get $h$ in J·s.

> **Watch out.** Lines for different metals are **parallel**: same slope $h$, different cutoff frequencies.`,
    `把 $E_k = h\\nu - W_0$ 画成随频率变化的图像，得到一条**直线**：

- 与 $\\nu$ 轴的交点是**截止频率** $\\nu_c$；
- **斜率**是普朗克常量 $h$，对所有金属都相同；
- 反向延长线与 $E_k$ 轴交于 $-W_0$。

{{figure 0}}

$E_k$ 以 eV 为单位时，斜率为 $\\frac{h}{e}$：乘以 $e$ 才是以 J·s 为单位的 $h$。

> **注意。** 不同金属的图线相互**平行**：斜率都是 $h$，截止频率不同。`,
  ),
  figures: [ekGraph(5, 10, p("2.07"))],
  generate(rng) {
    const [nuc, nu1, ek, ask] = rng.cycle(graphCases);
    const ek1 = p(ek);
    const dnu = p(String(nu1 - nuc)).mul(ten(14));
    const slopeEV = ek1.div(dnu);
    const hFound = slopeEV.mul(e);
    const W = slopeEV.mul(p(String(nuc)).mul(ten(14)));
    const setup = t(
      `The graph shows the maximum kinetic energy of photoelectrons from a metal against the frequency of the light: the line crosses the frequency axis at $${nuc} \\times 10^{14}\\ \\mathrm{Hz}$ and passes through $(${nu1} \\times 10^{14}\\ \\mathrm{Hz},\\ ${ek}\\ \\mathrm{eV})$.`,
      `图为某金属光电子的最大初动能随入射光频率变化的图像：直线与频率轴交于 $${nuc} \\times 10^{14}\\ \\mathrm{Hz}$，并经过点 $(${nu1} \\times 10^{14}\\ \\mathrm{Hz},\\ ${ek}\\ \\mathrm{eV})$。`,
    );
    const slopeStep = t(
      `The slope is $\\frac{${ek}\\ \\mathrm{eV}}{(${nu1} - ${nuc}) \\times 10^{14}\\ \\mathrm{Hz}} ${approx(slopeEV)} ${show(slopeEV)}\\ \\mathrm{eV/Hz}$.`,
      `斜率为 $\\frac{${ek}\\ \\mathrm{eV}}{(${nu1} - ${nuc}) \\times 10^{14}\\ \\mathrm{Hz}} ${approx(slopeEV)} ${show(slopeEV)}\\ \\mathrm{eV/Hz}$。`,
    );
    const figure = ekGraph(nuc, nu1, ek1);
    if (ask === "h")
      return {
        ...quantityProblem({
          prompt: t(
            `${setup.en} What value of Planck's constant does it give? (Take $e = ${eTex}$.)`,
            `${setup["zh-CN"]}由此求得的普朗克常量是多少？（取 $e = ${eTex}$。）`,
          ),
          answer: hFound,
          unit: "J·s",
          mistakes: [
            {
              value: slopeEV,
              why: t("The slope in eV/Hz is $\\frac{h}{e}$; multiply by $e$.", "以 eV/Hz 为单位的斜率是 $\\frac{h}{e}$，要乘以 $e$。"),
            },
          ],
          solution: t(
            `${slopeStep.en} Since $E_k = h\\nu - W_0$, the slope is $h$, here in eV per hertz.

In joules, $h = ${show(slopeEV)} \\times 1.6 \\times 10^{-19} ${approx(hFound)} ${qty(hFound, "J·s")}$.

**Check.** It agrees with $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$ to within the reading. ✓`,
            `${slopeStep["zh-CN"]}由 $E_k = h\\nu - W_0$，斜率就是 $h$，这里以 eV/Hz 为单位。

化为焦耳：$h = ${show(slopeEV)} \\times 1.6 \\times 10^{-19} ${approx(hFound)} ${qty(hFound, "J·s")}$。

**检验。** 在读数误差范围内与 $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$ 一致。✓`,
          ),
        }),
        figure,
      };
    if (ask === "W")
      return {
        ...quantityProblem({
          prompt: t(`${setup.en} What is the metal's work function?`, `${setup["zh-CN"]}该金属的逸出功是多少？`),
          answer: W,
          unit: "eV",
          mistakes: [
            {
              value: ek1,
              why: t(
                "The work function is where the line, extended back, meets the $E_k$ axis, not the energy at the marked point.",
                "逸出功是直线反向延长后在 $E_k$ 轴上截距的绝对值，不是所标点的能量。",
              ),
            },
          ],
          solution: t(
            `${slopeStep.en}

At the cutoff frequency $E_k = 0$, so $W_0 = h\\nu_c = ${show(slopeEV)} \\times ${nuc} \\times 10^{14} ${approx(W)} ${show(W)}\\ \\mathrm{eV}$, which is where the dashed line meets the $E_k$ axis, at $-${show(W)}\\ \\mathrm{eV}$.

**Check.** $E_k = ${show(slopeEV)} \\times ${nu1} \\times 10^{14} - ${show(W)} ${approx(ek1)} ${ek}\\ \\mathrm{eV}$ at the marked point. ✓`,
            `${slopeStep["zh-CN"]}

截止频率处 $E_k = 0$，所以 $W_0 = h\\nu_c = ${show(slopeEV)} \\times ${nuc} \\times 10^{14} ${approx(W)} ${show(W)}\\ \\mathrm{eV}$，即虚线与 $E_k$ 轴交于 $-${show(W)}\\ \\mathrm{eV}$。

**检验。** 在所标点处 $E_k = ${show(slopeEV)} \\times ${nu1} \\times 10^{14} - ${show(W)} ${approx(ek1)} ${ek}\\ \\mathrm{eV}$。✓`,
          ),
        }),
        figure,
      };
    const nu2 = nu1 + 2;
    const ek2 = slopeEV.mul(p(String(nu2 - nuc)).mul(ten(14)));
    return {
      ...quantityProblem({
        prompt: t(
          `${setup.en} What is the maximum kinetic energy of the photoelectrons when light of $${nu2} \\times 10^{14}\\ \\mathrm{Hz}$ is used?`,
          `${setup["zh-CN"]}用频率为 $${nu2} \\times 10^{14}\\ \\mathrm{Hz}$ 的光照射时，光电子的最大初动能是多少？`,
        ),
        answer: ek2,
        unit: "eV",
        mistakes: [
          {
            value: ek1.mul(Q.of(nu2, nu1)),
            why: t(
              "$E_k$ is not proportional to $\\nu$; it is zero at the cutoff frequency, not at zero.",
              "$E_k$ 与 $\\nu$ 不成正比；在截止频率处才为零，而不是在原点。",
            ),
          },
        ],
        solution: t(
          `${slopeStep.en}

So $E_k = \\frac{h}{e}(\\nu - \\nu_c) = ${show(slopeEV)} \\times (${nu2} - ${nuc}) \\times 10^{14} ${approx(ek2)} ${show(ek2)}\\ \\mathrm{eV}$.

**Check.** Two steps of $10^{14}\\ \\mathrm{Hz}$ more than the marked point add $2 \\times ${show(slopeEV.mul(ten(14)))} ${approx(ek2.sub(ek1))} ${show(ek2.sub(ek1))}\\ \\mathrm{eV}$. ✓`,
          `${slopeStep["zh-CN"]}

所以 $E_k = \\frac{h}{e}(\\nu - \\nu_c) = ${show(slopeEV)} \\times (${nu2} - ${nuc}) \\times 10^{14} ${approx(ek2)} ${show(ek2)}\\ \\mathrm{eV}$。

**检验。** 频率比所标点高 $2 \\times 10^{14}\\ \\mathrm{Hz}$，能量增加 $2 \\times ${show(slopeEV.mul(ten(14)))} ${approx(ek2.sub(ek1))} ${show(ek2.sub(ek1))}\\ \\mathrm{eV}$。✓`,
        ),
      }),
      figure,
    };
  },
};

const twoCurves: Figure = {
  svg: photocurrent(
    [
      { stop: 2, saturation: 3, label: "a" },
      { stop: 2, saturation: 1.6, label: "b" },
    ],
    { stops: ["−U_c", ""] },
  ),
  alt: t(
    "Photocurrent against voltage for two lights a and b: both curves start from the same reverse voltage −U_c, and a levels off at a higher saturation current than b.",
    "两束光 a、b 的光电流随电压变化的曲线：两条曲线从同一反向电压 −U_c 开始，a 的饱和电流比 b 大。",
  ),
};
const stopCurves: Figure = {
  svg: photocurrent(
    [
      { stop: 2, saturation: 2.4, label: "a" },
      { stop: 1, saturation: 2.4, label: "b" },
    ],
    { stops: ["−U_a", "−U_b"] },
  ),
  alt: t(
    "Photocurrent against voltage for two lights a and b with the same saturation current: a's curve starts at a larger reverse voltage −U_a than b's −U_b.",
    "两束光 a、b 的光电流随电压变化的曲线，饱和电流相同：a 的曲线从较大的反向电压 −U_a 开始，b 从 −U_b 开始。",
  ),
};
const threeCurves: Figure = {
  svg: photocurrent(
    [
      { stop: 2, saturation: 3, label: "a" },
      { stop: 2, saturation: 2, label: "b" },
      { stop: 1, saturation: 1.5, label: "c" },
    ],
    { stops: ["−U₁", "", "−U₂"] },
  ),
  alt: t(
    "Photocurrent against voltage for three lights: a and b start from the same reverse voltage −U₁, with a saturating higher; c starts from a smaller reverse voltage −U₂ and saturates lowest.",
    "三束光的光电流随电压变化的曲线：a、b 从同一反向电压 −U₁ 开始，a 的饱和电流较大；c 从较小的反向电压 −U₂ 开始，饱和电流最小。",
  ),
};

const curveFacts: readonly Fact[] = [
  fact(
    [
      "Two lights a and b fall on the same photocell, giving the curves shown. How do they compare?",
      "两束光 a、b 照射同一光电管，得到图示曲线。它们相比如何？",
    ],
    ["Same frequency; a is more intense", "频率相同，a 光更强"],
    [
      ["a has the higher frequency", "a 的频率较高"],
      ["Same intensity; b has the higher frequency", "强度相同，b 的频率较高"],
      ["b is more intense", "b 光更强"],
    ],
    [
      "The same stopping voltage means the same maximum kinetic energy, so the same frequency; a's larger saturation current means more photons a second.",
      "遏止电压相同，最大初动能相同，所以频率相同；a 的饱和电流较大，说明每秒光子数较多。",
    ],
    twoCurves,
  ),
  fact(
    [
      "Two lights a and b fall on the same photocell, giving the curves shown. Which has the higher frequency?",
      "两束光 a、b 照射同一光电管，得到图示曲线。哪束光的频率较高？",
    ],
    ["a", "a"],
    [
      ["b", "b"],
      ["They are the same", "相同"],
      ["It cannot be told", "无法判断"],
    ],
    [
      "a needs the larger stopping voltage, so its photoelectrons are faster: eU_c = hν − W₀ grows with ν.",
      "a 的遏止电压较大，光电子较快：eU_c = hν − W₀ 随 ν 增大。",
    ],
    stopCurves,
  ),
  fact(
    [
      "Two lights a and b fall on the same photocell, giving the curves shown. Which gives photoelectrons the larger maximum kinetic energy?",
      "两束光 a、b 照射同一光电管，得到图示曲线。哪束光产生的光电子最大初动能较大？",
    ],
    ["a", "a"],
    [
      ["b", "b"],
      ["They are the same", "相同"],
      ["The one with the larger saturation current", "饱和电流较大的"],
    ],
    ["The maximum kinetic energy is eU_c, and a's stopping voltage is larger.", "最大初动能为 eU_c，a 的遏止电压较大。"],
    stopCurves,
  ),
  fact(
    [
      "Three lights fall on the same photocell, giving the curves shown. Which two have the same frequency?",
      "三束光照射同一光电管，得到图示曲线。哪两束光的频率相同？",
    ],
    ["a and b", "a 和 b"],
    [
      ["a and c", "a 和 c"],
      ["b and c", "b 和 c"],
      ["None of them", "都不相同"],
    ],
    ["Equal stopping voltages mean equal frequencies; a and b start from the same −U₁.", "遏止电压相同则频率相同；a、b 都从 −U₁ 开始。"],
    threeCurves,
  ),
  fact(
    [
      "Three lights fall on the same photocell, giving the curves shown. Which has the lowest frequency?",
      "三束光照射同一光电管，得到图示曲线。哪束光的频率最低？",
    ],
    ["c", "c"],
    [
      ["a", "a"],
      ["b", "b"],
      ["a and b equally", "a 和 b 一样低"],
    ],
    [
      "c has the smallest stopping voltage, so the slowest photoelectrons and the lowest frequency.",
      "c 的遏止电压最小，光电子最慢，频率最低。",
    ],
    threeCurves,
  ),
  fact(
    ["Why is there a photocurrent even when the voltage across the photocell is zero?", "光电管两端电压为零时，为什么仍有光电流？"],
    ["The photoelectrons leave the cathode with kinetic energy, and some reach the anode", "光电子逸出时有初动能，有一部分能到达阳极"],
    [
      ["The battery still drives a current", "电池仍在驱动电流"],
      ["Light carries charge", "光带有电荷"],
      ["The anode gives out electrons", "阳极发射电子"],
    ],
    [
      "Photoelectrons are not at rest when they leave; those heading for the anode get there without help.",
      "光电子逸出时不是静止的，飞向阳极的电子不需要加速也能到达。",
    ],
  ),
  fact(
    [
      "Why does the photocurrent level off at a saturation value as the forward voltage rises?",
      "正向电压增大时，光电流为什么达到饱和值后不再增大？",
    ],
    ["All the electrons freed each second already reach the anode", "每秒逸出的光电子已全部到达阳极"],
    [
      ["The cathode runs out of electrons", "阴极的电子用完了"],
      ["The light gets weaker", "光变弱了"],
      ["The work function rises", "逸出功增大"],
    ],
    [
      "Raising the voltage cannot collect more electrons than the light frees; only more light raises the saturation current.",
      "电压再高，收集到的电子也不会超过光照射产生的；只有增强光照才能增大饱和电流。",
    ],
  ),
  fact(
    [
      "The light on a photocell is made twice as intense, keeping its frequency. How does the I–U curve change?",
      "使照射光电管的光强加倍，频率不变。I–U 曲线怎样变化？",
    ],
    ["The saturation current doubles; the stopping voltage stays the same", "饱和电流加倍，遏止电压不变"],
    [
      ["The stopping voltage doubles", "遏止电压加倍"],
      ["Both double", "两者都加倍"],
      ["Neither changes", "都不变"],
    ],
    [
      "Twice the photons free twice the electrons, each with the same maximum kinetic energy.",
      "光子数加倍，逸出的电子数加倍，最大初动能不变。",
    ],
  ),
  fact(
    [
      "The light on a photocell is changed to a higher frequency. How does the stopping voltage change?",
      "照射光电管的光换成频率更高的光。遏止电压怎样变化？",
    ],
    ["It increases", "增大"],
    [
      ["It decreases", "减小"],
      ["It stays the same", "不变"],
      ["It becomes zero", "变为零"],
    ],
    ["eU_c = hν − W₀, so a higher frequency needs a larger stopping voltage.", "eU_c = hν − W₀，频率越高，遏止电压越大。"],
  ),
  fact(
    ["What is the reverse voltage at which the photocurrent just becomes zero called?", "光电流恰好为零时的反向电压叫什么？"],
    ["The stopping voltage", "遏止电压"],
    [
      ["The saturation voltage", "饱和电压"],
      ["The work function", "逸出功"],
      ["The cutoff voltage of the metal", "金属的截止电压"],
    ],
    [
      "At the stopping voltage U_c even the fastest photoelectrons are turned back: eU_c = E_k.",
      "遏止电压 U_c 下，最快的光电子也被阻挡：eU_c = E_k。",
    ],
    twoCurves,
  ),
  fact(
    [
      "Two lights a and b fall on the same photocell, giving the curves shown. Which sends more photons a second?",
      "两束光 a、b 照射同一光电管，得到图示曲线。哪束光每秒的光子数较多？",
    ],
    ["a", "a"],
    [
      ["b", "b"],
      ["They are the same", "相同"],
      ["It cannot be told", "无法判断"],
    ],
    [
      "With the same frequency, the saturation current is proportional to the number of photons a second; a's is larger.",
      "频率相同时，饱和电流与每秒光子数成正比；a 的较大。",
    ],
    twoCurves,
  ),
];

const photocurrentCurves: KnowledgePointDef = {
  id: "reading-photocurrent-curves",
  title: t("Reading the I–U curves of a photocell", "光电管的 I–U 图像"),
  explanation: t(
    `The current through a photocell against the voltage across it:

- at reverse voltages the current falls, reaching zero at $-U_c$, the **stopping voltage**: it shows the **frequency**, since $eU_c = h\\nu - W_0$;
- at zero voltage some current already flows, since photoelectrons leave with kinetic energy;
- at high forward voltage the current levels off at the **saturation current**: every freed electron is collected, so it shows the **intensity**.

{{figure 0}}

> **Watch out.** Same stopping voltage means same frequency, whatever the saturation currents.`,
    `光电管中电流随电压变化的图像：

- 加反向电压时电流减小，在 $-U_c$ 处为零，$U_c$ 是**遏止电压**，反映入射光的**频率**：$eU_c = h\\nu - W_0$；
- 电压为零时已有电流，因为光电子逸出时具有初动能；
- 正向电压足够大时电流达到**饱和电流**：逸出的电子全部被收集，反映入射光的**强弱**。

{{figure 0}}

> **注意。** 遏止电压相同就是频率相同，与饱和电流大小无关。`,
  ),
  figures: [threeCurves],
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(curveFacts),
      t("Stopping voltage shows frequency; saturation current shows intensity.", "遏止电压反映频率；饱和电流反映光强。"),
    );
  },
};

/** photoelectricGraphs teaches the stopping voltage, the Ek–ν graph and the I–U curves of a photocell. */
export const photoelectricGraphs: TopicDef = {
  id: "stopping-voltage-and-photoelectric-graphs",
  title: t("Stopping Voltage and the Graphs of the Photoelectric Effect", "遏止电压与光电效应的图像"),
  summary: t(
    "Use eU_c = hν − W₀, read h, W₀ and ν_c from the Ek–ν line, and read frequency and intensity from the I–U curves of a photocell.",
    "使用 eU_c = hν − W₀，从 Ek–ν 图像读出 h、W₀ 和 ν_c，从光电管的 I–U 图像判断频率和光强。",
  ),
  strand: "modern",
  prerequisites: ["photoelectric-effect", "motion-of-charged-particles"],
  encompasses: [{ topic: "photoelectric-effect", weight: 0.3 }],
  intro: t(
    `How fast are photoelectrons? You cannot time them, but you can stop them: make the anode negative and raise the voltage until the current dies. That voltage measures their energy.

In 1916 Millikan, who doubted Einstein, did exactly this for many frequencies. His points fell on a straight line whose slope was Planck's constant, and he had proved Einstein right.

In this lesson we use the stopping voltage and read the graphs of the photoelectric effect.`,
    `光电子有多快？无法直接计时，但可以把它们拦住：让阳极带负电，逐渐增大电压，直到电流消失。这个电压就量出了它们的能量。

1916 年，怀疑爱因斯坦的密立根正是这样测量了许多频率。他的数据点落在一条直线上，斜率正是普朗克常量，他反而证实了爱因斯坦是对的。

这节课使用遏止电压，读光电效应的图像。`,
  ),
  knowledgePoints: [stoppingVoltage, ekFrequencyGraph, photocurrentCurves],
};

// ---------------------------------------------------------------- photons and their momentum

/** momentumCases are a wavelength in nanometres and whether the momentum is asked (else the wavelength from the momentum). */
const momentumCases: readonly (readonly [number, boolean])[] = [
  [663, true],
  [500, true],
  [0.1, false],
  [400, true],
  [663, false],
  [221, true],
  [0.0663, true],
  [600, false],
  [1000, true],
  [331.5, false],
  [0.05, true],
  [250, false],
];

const photonMomentum: KnowledgePointDef = {
  id: "momentum-of-a-photon",
  title: t("The momentum of a photon, p = h/λ", "光子的动量 p = h/λ"),
  explanation: t(
    `A photon has no mass, yet it carries **momentum**:

$$p = \\frac{h}{\\lambda} = \\frac{h\\nu}{c} = \\frac{\\varepsilon}{c}.$$

A photon of red light, $\\lambda = 663\\ \\mathrm{nm}$, has $p = \\frac{6.63 \\times 10^{-34}}{663 \\times 10^{-9}} = 1.0 \\times 10^{-27}\\ \\mathrm{kg \\cdot m/s}$. Shorter wavelengths, such as X-rays, carry far more.

> **Watch out.** Do not use $p = mv$ for a photon: it has no rest mass and always moves at $c$.`,
    `光子没有静止质量，却具有**动量**：

$$p = \\frac{h}{\\lambda} = \\frac{h\\nu}{c} = \\frac{\\varepsilon}{c}.$$

例如 $\\lambda = 663\\ \\mathrm{nm}$ 的红光光子，$p = \\frac{6.63 \\times 10^{-34}}{663 \\times 10^{-9}} = 1.0 \\times 10^{-27}\\ \\mathrm{kg \\cdot m/s}$。波长更短的光子，例如 X 射线，动量大得多。

> **注意。** 光子不能用 $p = mv$：它没有静止质量，总以速度 $c$ 运动。`,
  ),
  generate(rng) {
    const [lamNm, askP] = rng.cycle(momentumCases);
    const lam = p(String(lamNm)).mul(nm);
    const mom = h.div(lam);
    const kind = lamNm < 10 ? t("X-ray photon", "X 射线光子") : t("photon", "光子");
    if (askP)
      return quantityProblem({
        prompt: t(
          `What is the momentum of a ${kind.en} of wavelength $${lamNm}\\ \\mathrm{nm}$? (Take $h = ${hTex}$.)`,
          `波长为 $${lamNm}\\ \\mathrm{nm}$ 的${kind["zh-CN"]}，动量是多少？（取 $h = ${hTex}$。）`,
        ),
        answer: mom,
        unit: "kg·m/s",
        mistakes: [
          { value: h.div(p(String(lamNm))), why: t("Turn nanometres into metres first.", "先把纳米化为米。") },
          { value: h.mul(lam), why: t("$p = \\frac{h}{\\lambda}$: divide by the wavelength.", "$p = \\frac{h}{\\lambda}$：要除以波长。") },
        ],
        solution: t(
          `A photon's momentum depends only on its wavelength:

$$p = \\frac{h}{\\lambda} = \\frac{6.63 \\times 10^{-34}}{${lamNm} \\times 10^{-9}} ${approx(mom)} ${qty(mom, "kg·m/s")}.$$

**Check.** $p\\lambda = h$: $${show(mom)} \\times ${show(lam)} ${approx(mom.mul(lam))} 6.63 \\times 10^{-34}$. ✓`,
          `光子的动量只由波长决定：

$$p = \\frac{h}{\\lambda} = \\frac{6.63 \\times 10^{-34}}{${lamNm} \\times 10^{-9}} ${approx(mom)} ${qty(mom, "kg·m/s")}.$$

**检验。** $p\\lambda = h$：$${show(mom)} \\times ${show(lam)} ${approx(mom.mul(lam))} 6.63 \\times 10^{-34}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A ${kind.en} has a momentum of $${qty(mom, "kg·m/s")}$. What is its wavelength? (Take $h = ${hTex}$.)`,
        `某${kind["zh-CN"]}的动量为 $${qty(mom, "kg·m/s")}$。它的波长是多少？（取 $h = ${hTex}$。）`,
      ),
      answer: lam,
      unit: "m",
      mistakes: [
        {
          value: mom.div(h),
          why: t("$\\lambda = \\frac{h}{p}$: Planck's constant goes on top.", "$\\lambda = \\frac{h}{p}$：普朗克常量在分子上。"),
        },
      ],
      solution: t(
        `From $p = \\frac{h}{\\lambda}$,

$$\\lambda = \\frac{h}{p} = \\frac{6.63 \\times 10^{-34}}{${show(mom)}} ${approx(lam)} ${qty(lam, "m")} = ${lamNm}\\ \\mathrm{nm}.$$

**Check.** The larger the momentum, the shorter the wavelength. ✓`,
        `由 $p = \\frac{h}{\\lambda}$，

$$\\lambda = \\frac{h}{p} = \\frac{6.63 \\times 10^{-34}}{${show(mom)}} ${approx(lam)} ${qty(lam, "m")} = ${lamNm}\\ \\mathrm{nm}.$$

**检验。** 动量越大，波长越短。✓`,
      ),
    });
  },
};

/** pressureCases are the power of a beam in watts, whether a mirror reflects it straight back (else a black surface absorbs it), and whether the force is asked (else the momentum delivered in a time). */
const pressureCases: readonly (readonly [string, boolean, boolean])[] = [
  ["3", false, true],
  ["3", true, true],
  ["6", false, true],
  ["1.5", true, true],
  ["30", false, false],
  ["12", true, false],
  ["0.9", false, true],
  ["9", true, true],
  ["60", true, false],
  ["15", false, false],
  ["4.5", true, true],
  ["45", false, true],
];

const lightPressure: KnowledgePointDef = {
  id: "force-of-light",
  title: t("The force of light on a surface", "光对物体的作用力"),
  explanation: t(
    `A beam of power $P$ carries energy $P$ and momentum $\\frac{P}{c}$ each second, since each photon has $p = \\frac{\\varepsilon}{c}$. When the light stops on a surface, the surface takes that momentum, and by $F = \\frac{\\Delta p}{\\Delta t}$ it feels a force:

- a black surface **absorbs** the light: $F = \\frac{P}{c}$;
- a mirror **reflects** it straight back, reversing the photons' momentum: $F = \\frac{2P}{c}$.

A $3\\ \\mathrm{W}$ beam on a black card pushes with $F = \\frac{3}{3.0 \\times 10^{8}} = 1.0 \\times 10^{-8}\\ \\mathrm{N}$: tiny, but solar sails use it.

> **Watch out.** Reflection doubles the change of momentum, as for a ball that bounces back.`,
    `功率为 $P$ 的光束每秒携带能量 $P$，因为每个光子 $p = \\frac{\\varepsilon}{c}$，每秒携带的动量为 $\\frac{P}{c}$。光照射到物体上，物体获得这些动量，由 $F = \\frac{\\Delta p}{\\Delta t}$ 受到作用力：

- 黑色表面**吸收**光：$F = \\frac{P}{c}$；
- 平面镜把光**原路反射**，光子动量反向：$F = \\frac{2P}{c}$。

$3\\ \\mathrm{W}$ 的光束照射黑色卡片，作用力 $F = \\frac{3}{3.0 \\times 10^{8}} = 1.0 \\times 10^{-8}\\ \\mathrm{N}$：很小，但太阳帆正是利用它。

> **注意。** 反射时动量的变化加倍，就像小球被原速弹回。`,
  ),
  generate(rng) {
    const [pw, reflect, askF] = rng.cycle(pressureCases);
    const P = p(pw);
    const k = reflect ? Q.of(2) : Q.of(1);
    const F = k.mul(P).div(c);
    const surface = reflect
      ? t("a mirror that reflects it straight back", "平面镜上，被原路反射")
      : t("a black surface that absorbs it all", "黑色表面上，被全部吸收");
    const two = reflect ? "2" : "";
    if (askF)
      return quantityProblem({
        prompt: t(
          `A beam of light of power $${pw}\\ \\mathrm{W}$ falls at right angles on ${surface.en}. What force does the light exert? (Take $c = ${cTex}$.)`,
          `功率为 $${pw}\\ \\mathrm{W}$ 的光束垂直照射在${surface["zh-CN"]}。光对它的作用力是多少？（取 $c = ${cTex}$。）`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          reflect
            ? {
                value: P.div(c),
                why: t(
                  "Reflection reverses the momentum: the change is twice $\\frac{P}{c}$.",
                  "反射时动量反向，变化量是 $\\frac{P}{c}$ 的两倍。",
                ),
              }
            : {
                value: P.mul(Q.of(2)).div(c),
                why: t(
                  "Absorbed light only stops: the change is $\\frac{P}{c}$, not twice it.",
                  "被吸收的光只是停下，动量变化为 $\\frac{P}{c}$，不是两倍。",
                ),
              },
          {
            value: P.mul(c),
            why: t("Divide the power by $c$: $\\frac{P}{c}$ is the momentum a second.", "功率除以 $c$：$\\frac{P}{c}$ 才是每秒的动量。"),
          },
        ],
        solution: t(
          `Each second the beam brings momentum $\\frac{P}{c} = \\frac{${pw}}{3.0 \\times 10^{8}} ${approx(P.div(c))} ${qty(P.div(c), "kg·m/s")}$.

${reflect ? "The mirror sends it back with the same momentum the other way, so the change each second is twice that" : "The black surface absorbs it, so the change each second is just that"}: $F = \\frac{${two}P}{c} ${approx(F)} ${qty(F, "N")}$.

**Check.** A ${reflect ? "mirror" : "black surface"} ${reflect ? "feels twice the force a black surface would" : "feels half the force a mirror would"}. ✓`,
          `光束每秒携带动量 $\\frac{P}{c} = \\frac{${pw}}{3.0 \\times 10^{8}} ${approx(P.div(c))} ${qty(P.div(c), "kg·m/s")}$。

${reflect ? "平面镜把光原路反射，动量大小不变、方向相反，每秒动量变化是它的两倍" : "黑色表面全部吸收，每秒动量变化就是它"}：$F = \\frac{${two}P}{c} ${approx(F)} ${qty(F, "N")}$。

**检验。** ${reflect ? "平面镜受到的力是黑色表面的两倍" : "黑色表面受到的力是平面镜的一半"}。✓`,
        ),
      });
    const time = 10;
    const dp = F.mul(Q.of(time));
    return quantityProblem({
      prompt: t(
        `A beam of light of power $${pw}\\ \\mathrm{W}$ falls at right angles on ${surface.en}. How much momentum does the light give it in $${time}\\ \\mathrm{s}$? (Take $c = ${cTex}$.)`,
        `功率为 $${pw}\\ \\mathrm{W}$ 的光束垂直照射在${surface["zh-CN"]}。$${time}\\ \\mathrm{s}$ 内光传给它的动量是多少？（取 $c = ${cTex}$。）`,
      ),
      answer: dp,
      unit: "kg·m/s",
      mistakes: [
        reflect
          ? { value: dp.div(Q.of(2)), why: t("Reflection reverses the momentum, doubling the change.", "反射时动量反向，变化量加倍。") }
          : { value: dp.mul(Q.of(2)), why: t("Absorbed light only stops: no doubling.", "被吸收的光只是停下，不加倍。") },
        { value: F, why: t("That is the momentum each second; multiply by the time.", "这是每秒的动量，还要乘以时间。") },
      ],
      solution: t(
        `In $${time}\\ \\mathrm{s}$ the beam brings energy $Pt = ${show(P.mul(Q.of(time)))}\\ \\mathrm{J}$ and momentum $\\frac{Pt}{c} ${approx(dp.div(k))} ${qty(dp.div(k), "kg·m/s")}$.

${reflect ? "Reflected straight back, the light's momentum is reversed, so the mirror gains twice that" : "Absorbed, the light gives all of it"}: $\\Delta p = \\frac{${two}Pt}{c} ${approx(dp)} ${qty(dp, "kg·m/s")}$.

**Check.** $\\frac{\\Delta p}{t} = ${show(F)}\\ \\mathrm{N}$, the force of the light. ✓`,
        `$${time}\\ \\mathrm{s}$ 内光束携带能量 $Pt = ${show(P.mul(Q.of(time)))}\\ \\mathrm{J}$，动量 $\\frac{Pt}{c} ${approx(dp.div(k))} ${qty(dp.div(k), "kg·m/s")}$。

${reflect ? "原路反射时光的动量反向，平面镜获得两倍的动量" : "全部吸收时光把动量全部传给表面"}：$\\Delta p = \\frac{${two}Pt}{c} ${approx(dp)} ${qty(dp, "kg·m/s")}$。

**检验。** $\\frac{\\Delta p}{t} = ${show(F)}\\ \\mathrm{N}$，就是光的作用力。✓`,
      ),
    });
  },
};

const comptonFacts: readonly Fact[] = [
  fact(
    [
      "X-rays are scattered by the electrons in graphite. How does the wavelength of the scattered X-rays compare with the incident?",
      "X 射线被石墨中的电子散射。散射的 X 射线波长与入射的相比如何？",
    ],
    ["Some of it is longer", "有一部分变长"],
    [
      ["All of it is shorter", "全部变短"],
      ["It is always unchanged", "始终不变"],
      ["It becomes visible light", "变为可见光"],
    ],
    [
      "In the Compton effect a photon hands part of its energy and momentum to an electron, so it leaves with less energy and a longer wavelength.",
      "康普顿效应中，光子把一部分能量和动量交给电子，散射后能量减小，波长变长。",
    ],
  ),
  fact(
    ["What did the Compton effect show about photons?", "康普顿效应说明光子具有什么？"],
    ["They have momentum as well as energy", "光子不仅有能量，还有动量"],
    [
      ["They have mass like electrons", "像电子一样有静止质量"],
      ["They carry charge", "带电荷"],
      ["They travel slower than light", "传播速度小于光速"],
    ],
    [
      "The scattering obeys conservation of momentum, with p = h/λ for the photon, like a collision of two balls.",
      "散射遵从动量守恒，光子的动量 p = h/λ，就像两个小球碰撞。",
    ],
  ),
  fact(
    [
      "A photon collides with an electron at rest and is scattered. What happens to the photon's frequency?",
      "光子与静止电子碰撞后被散射。光子的频率怎样变化？",
    ],
    ["It decreases", "减小"],
    [
      ["It increases", "增大"],
      ["It stays the same", "不变"],
      ["It becomes zero", "变为零"],
    ],
    [
      "The electron recoils and takes energy, so the photon has less: hν falls, ν falls.",
      "电子被反冲获得能量，光子能量 hν 减小，频率减小。",
    ],
  ),
  fact(
    [
      "In the Compton effect, which quantities are conserved in the collision of a photon and an electron?",
      "康普顿效应中，光子与电子碰撞时哪些量守恒？",
    ],
    ["Both energy and momentum", "能量和动量都守恒"],
    [
      ["Energy only", "只有能量守恒"],
      ["Momentum only", "只有动量守恒"],
      ["Neither", "都不守恒"],
    ],
    [
      "The photon behaves as a particle in an elastic collision: total energy and total momentum are the same before and after.",
      "光子像粒子一样发生弹性碰撞：碰撞前后总能量、总动量都不变。",
    ],
  ),
  fact(
    ["Which phenomena show the particle nature of light?", "哪些现象说明光具有粒子性？"],
    ["The photoelectric effect and the Compton effect", "光电效应和康普顿效应"],
    [
      ["Interference and diffraction", "干涉和衍射"],
      ["Polarization", "偏振"],
      ["Refraction", "折射"],
    ],
    [
      "The photoelectric effect shows photons' energy; the Compton effect shows their momentum. Interference, diffraction and polarization show light as a wave.",
      "光电效应表明光子具有能量，康普顿效应表明光子具有动量；干涉、衍射和偏振说明光是波。",
    ],
  ),
  fact(
    ["How does the momentum of a photon depend on its wavelength?", "光子的动量与波长有什么关系？"],
    ["It is inversely proportional to the wavelength", "与波长成反比"],
    [
      ["It is proportional to the wavelength", "与波长成正比"],
      ["It does not depend on it", "与波长无关"],
      ["It depends on the photon's mass", "由光子的质量决定"],
    ],
    ["p = h/λ: a shorter wavelength means a larger momentum.", "p = h/λ：波长越短，动量越大。"],
  ),
  fact(
    ["After a photon is scattered by an electron, how does its speed compare with before?", "光子被电子散射后，速度与散射前相比如何？"],
    ["It is still the speed of light", "仍是光速"],
    [
      ["It is smaller", "变小"],
      ["It is larger", "变大"],
      ["It is zero", "为零"],
    ],
    [
      "A photon always moves at c; losing energy shows up as a lower frequency and longer wavelength, not a lower speed.",
      "光子总以速度 c 运动；能量减小表现为频率降低、波长变长，而不是速度变小。",
    ],
  ),
  fact(
    [
      "Two photons have wavelengths 400 nm and 800 nm. How do their momenta compare?",
      "两个光子的波长分别为 400 nm 和 800 nm。它们的动量之比是多少？",
    ],
    ["2 : 1", "2 : 1"],
    [
      ["1 : 2", "1 : 2"],
      ["4 : 1", "4 : 1"],
      ["1 : 1", "1 : 1"],
    ],
    ["p = h/λ, so halving the wavelength doubles the momentum.", "p = h/λ，波长减半，动量加倍。"],
  ),
  fact(
    ["Why does a comet's tail point away from the Sun?", "为什么彗尾总是背离太阳？"],
    ["Sunlight pushes the dust: photons carry momentum", "阳光推动尘埃：光子具有动量"],
    [
      ["The Sun's gravity repels it", "太阳引力排斥它"],
      ["The comet moves backwards", "彗星向后运动"],
      ["Magnetism pulls it", "磁力吸引它"],
    ],
    [
      "Light pressure from the Sun, F = P/c, is enough to push fine dust outward, away from the Sun.",
      "太阳光的光压 F = P/c 足以把细小的尘埃推向背离太阳的方向。",
    ],
  ),
  fact(
    [
      "Light falls on a mirror and on a black card, with the same power. Which feels the larger force?",
      "同样功率的光分别照射平面镜和黑色卡片。哪个受力较大？",
    ],
    ["The mirror, twice as large", "平面镜，是黑卡的两倍"],
    [
      ["The black card", "黑色卡片"],
      ["Both the same", "一样大"],
      ["Neither feels a force", "都不受力"],
    ],
    [
      "Reflection reverses each photon's momentum, a change of 2p; absorption only stops it, a change of p.",
      "反射时光子动量反向，变化 2p；吸收时只是停下，变化 p。",
    ],
  ),
];

const compton: KnowledgePointDef = {
  id: "compton-effect",
  title: t("The Compton effect", "康普顿效应"),
  explanation: t(
    `In 1923 Compton scattered X-rays from the electrons in graphite and found that some of the scattered X-rays had a **longer wavelength** than the incident ones.

He explained it with photons that have **momentum** $p = \\frac{h}{\\lambda}$: a photon collides with an electron like a ball with another ball, **conserving energy and momentum**. The electron recoils and takes part of the photon's energy, so the photon leaves with a lower frequency and a longer wavelength.

The photoelectric effect shows that photons have energy; the Compton effect shows that they have momentum too.

> **Watch out.** The scattered photon is not slower; it still moves at $c$, with less energy.`,
    `1923 年康普顿用 X 射线照射石墨，发现散射的 X 射线中有一部分**波长变长**。

他用具有**动量** $p = \\frac{h}{\\lambda}$ 的光子解释：光子与电子碰撞，就像两个小球碰撞，**能量和动量都守恒**。电子被反冲，获得光子的一部分能量，光子散射后频率变低，波长变长。

光电效应表明光子具有能量，康普顿效应表明光子还具有动量。

> **注意。** 散射后的光子并没有变慢，仍以速度 $c$ 运动，只是能量变小了。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(comptonFacts),
      t("A photon carries energy hν and momentum h/λ, both conserved when it collides.", "光子具有能量 hν 和动量 h/λ，碰撞时二者都守恒。"),
    );
  },
};

/** photonMomentumTopic teaches the momentum of a photon, the force of light and the Compton effect. */
export const photonMomentumTopic: TopicDef = {
  id: "photon-momentum",
  title: t("The Momentum of Photons", "光子的动量"),
  summary: t(
    "Use p = h/λ for a photon, find the force of light on absorbing and reflecting surfaces, and explain the Compton effect.",
    "使用光子动量 p = h/λ，求光对吸收面和反射面的作用力，解释康普顿效应。",
  ),
  strand: "modern",
  prerequisites: ["photoelectric-effect", "momentum"],
  encompasses: [],
  intro: t(
    `A light sail, a sheet of thin mirror, can be pushed across space by sunlight alone. Light pushes because its photons carry momentum.

Compton proved it in 1923: X-rays bounced off electrons like billiard balls, coming away with less energy and longer wavelengths.

In this lesson we calculate the momentum of photons and the force light exerts.`,
    `光帆是一张薄薄的反光膜，仅凭阳光就能推动它在太空中航行。光能推动物体，是因为光子具有动量。

1923 年康普顿证明了这一点：X 射线与电子碰撞，像台球一样弹开，能量变小，波长变长。

这节课计算光子的动量和光对物体的作用力。`,
  ),
  knowledgePoints: [photonMomentum, lightPressure, compton],
};

// ---------------------------------------------------------------- matter waves

/** Body is a moving body: its name, mass in kilograms and speed in m/s. */
interface Body {
  readonly name: Text;
  readonly m: Q;
  readonly v: string;
}
const electron = (v: string): Body => ({ name: t("an electron", "电子"), m: me, v });
const proton = (v: string): Body => ({ name: t("a proton", "质子"), m: p("1.67").mul(ten(-27)), v });
/** bodyCases are a body and whether its wavelength is asked (else its speed from its wavelength). */
const bodyCases: readonly (readonly [Body, boolean])[] = [
  [electron("2.0e6"), true],
  [electron("1.0e7"), true],
  [proton("1.0e5"), true],
  [{ name: t("a ball of 0.1 kg", "0.1 kg 的小球"), m: p("0.1"), v: "10" }, true],
  [electron("3.0e6"), false],
  [proton("3.97e4"), false],
  [electron("7.28e5"), true],
  [{ name: t("a bullet of 10 g", "10 g 的子弹"), m: p("0.01"), v: "500" }, true],
  [electron("5.0e6"), false],
  [proton("2.0e6"), true],
  [electron("1.46e6"), false],
  [proton("5.0e5"), false],
];

const deBroglie: KnowledgePointDef = {
  id: "de-broglie-wavelength",
  title: t("The de Broglie wavelength, λ = h/p", "德布罗意波长 λ = h/p"),
  explanation: t(
    `In 1924 de Broglie proposed that if waves of light behave as particles, particles should behave as waves. A body of momentum $p = mv$ has a **matter wave** of wavelength

$$\\lambda = \\frac{h}{p} = \\frac{h}{mv}.$$

An electron at $2.0 \\times 10^{6}\\ \\mathrm{m/s}$ has $\\lambda = \\frac{6.63 \\times 10^{-34}}{9.1 \\times 10^{-31} \\times 2.0 \\times 10^{6}} \\approx 3.6 \\times 10^{-10}\\ \\mathrm{m}$, the size of an atom. A thrown ball's wavelength is about $10^{-34}\\ \\mathrm{m}$, far too small ever to notice.

> **Watch out.** The wavelength belongs to the momentum: a heavier or faster body has a shorter wavelength.`,
    `1924 年德布罗意提出：既然光波具有粒子性，实物粒子也应具有波动性。动量为 $p = mv$ 的粒子对应的**物质波**波长为

$$\\lambda = \\frac{h}{p} = \\frac{h}{mv}.$$

速度为 $2.0 \\times 10^{6}\\ \\mathrm{m/s}$ 的电子，$\\lambda = \\frac{6.63 \\times 10^{-34}}{9.1 \\times 10^{-31} \\times 2.0 \\times 10^{6}} \\approx 3.6 \\times 10^{-10}\\ \\mathrm{m}$，与原子大小相当。抛出的小球波长约为 $10^{-34}\\ \\mathrm{m}$，小到永远无法察觉。

> **注意。** 波长由动量决定：质量越大或速度越大，波长越短。`,
  ),
  generate(rng) {
    const [body, askLam] = rng.cycle(bodyCases);
    const v = p(body.v);
    const lam = h.div(body.m.mul(v));
    const mTex = show(body.m);
    const massTex = body.m.eq(me)
      ? "m_e = 9.1 \\times 10^{-31}\\ \\mathrm{kg}"
      : body.m.toNumber() < 1e-20
        ? "m_p = 1.67 \\times 10^{-27}\\ \\mathrm{kg}"
        : "";
    if (askLam)
      return quantityProblem({
        prompt: t(
          `What is the de Broglie wavelength of ${body.name.en} moving at $${qty(v, "m/s")}$? (Take ${massTex ? `$${massTex}$ and ` : ""}$h = ${hTex}$.)`,
          `以 $${qty(v, "m/s")}$ 运动的${body.name["zh-CN"]}，德布罗意波长是多少？（取 ${massTex ? `$${massTex}$，` : ""}$h = ${hTex}$。）`,
        ),
        answer: lam,
        unit: "m",
        mistakes: [
          {
            value: h.mul(body.m).mul(v),
            why: t("$\\lambda = \\frac{h}{mv}$: divide by the momentum.", "$\\lambda = \\frac{h}{mv}$：要除以动量。"),
          },
          { value: h.div(v), why: t("Use the momentum $mv$, not the speed alone.", "要用动量 $mv$，不能只用速度。") },
        ],
        solution: t(
          `The momentum is $p = mv = ${mTex} \\times ${show(v)} ${approx(body.m.mul(v))} ${qty(body.m.mul(v), "kg·m/s")}$.

$$\\lambda = \\frac{h}{p} = \\frac{6.63 \\times 10^{-34}}{${show(body.m.mul(v))}} ${approx(lam)} ${qty(lam, "m")}.$$

${lam.toNumber() > 1e-14 ? "This is comparable with atoms or nuclei, so diffraction by crystals can show the wave." : "This is far smaller than any slit or atom, so the wave can never be seen."}

**Check.** $p\\lambda = h$. ✓`,
          `动量 $p = mv = ${mTex} \\times ${show(v)} ${approx(body.m.mul(v))} ${qty(body.m.mul(v), "kg·m/s")}$。

$$\\lambda = \\frac{h}{p} = \\frac{6.63 \\times 10^{-34}}{${show(body.m.mul(v))}} ${approx(lam)} ${qty(lam, "m")}.$$

${lam.toNumber() > 1e-14 ? "与原子或原子核的尺度相当，用晶体衍射能显示它的波动性。" : "比任何狭缝或原子都小得多，波动性永远无法观察到。"}

**检验。** $p\\lambda = h$。✓`,
        ),
      });
    const lamR = roundSignificant(lam, 3);
    const vR = h.div(body.m.mul(lamR));
    return quantityProblem({
      prompt: t(
        `The de Broglie wavelength of ${body.name.en} is $${qty(lamR, "m")}$. How fast is it moving? (Take ${body.m.eq(me) ? "$m_e = 9.1 \\times 10^{-31}\\ \\mathrm{kg}$" : "$m_p = 1.67 \\times 10^{-27}\\ \\mathrm{kg}$"} and $h = ${hTex}$.)`,
        `${body.name["zh-CN"]}的德布罗意波长为 $${qty(lamR, "m")}$。它的速度是多少？（取 ${body.m.eq(me) ? "$m_e = 9.1 \\times 10^{-31}\\ \\mathrm{kg}$" : "$m_p = 1.67 \\times 10^{-27}\\ \\mathrm{kg}$"}，$h = ${hTex}$。）`,
      ),
      answer: vR,
      unit: "m/s",
      mistakes: [
        {
          value: h.div(lamR),
          why: t(
            "$\\frac{h}{\\lambda}$ is the momentum; divide by the mass for the speed.",
            "$\\frac{h}{\\lambda}$ 是动量，再除以质量才是速度。",
          ),
        },
      ],
      solution: t(
        `From $\\lambda = \\frac{h}{mv}$, the momentum is $p = \\frac{h}{\\lambda} = \\frac{6.63 \\times 10^{-34}}{${show(lamR)}} ${approx(h.div(lamR))} ${qty(h.div(lamR), "kg·m/s")}$.

So $v = \\frac{p}{m} = \\frac{${show(h.div(lamR))}}{${mTex}} ${approx(vR)} ${qty(vR, "m/s")}$.

**Check.** It is well below the speed of light, so $p = mv$ holds. ✓`,
        `由 $\\lambda = \\frac{h}{mv}$，动量 $p = \\frac{h}{\\lambda} = \\frac{6.63 \\times 10^{-34}}{${show(lamR)}} ${approx(h.div(lamR))} ${qty(h.div(lamR), "kg·m/s")}$。

所以 $v = \\frac{p}{m} = \\frac{${show(h.div(lamR))}}{${mTex}} ${approx(vR)} ${qty(vR, "m/s")}$。

**检验。** 远小于光速，$p = mv$ 适用。✓`,
      ),
    });
  },
};

/** voltageCases are an accelerating voltage in volts and what is asked: the wavelength, the momentum, or the kinetic energy in joules. */
const voltageCases: readonly (readonly [number, "lam" | "p" | "Ek"])[] = [
  [100, "lam"],
  [150, "lam"],
  [54, "p"],
  [200, "lam"],
  [1000, "Ek"],
  [400, "lam"],
  [600, "p"],
  [50, "lam"],
  [2500, "lam"],
  [300, "p"],
  [10000, "lam"],
  [800, "lam"],
];

const acceleratedElectrons: KnowledgePointDef = {
  id: "wavelength-of-accelerated-electrons",
  title: t("The wavelength of an accelerated electron", "加速电子的德布罗意波长"),
  explanation: t(
    `An electron accelerated from rest through a voltage $U$ gains $E_k = eU$. Since $E_k = \\frac{p^2}{2m}$, its momentum is $p = \\sqrt{2m_e eU}$, and its wavelength

$$\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2m_e eU}}.$$

Through $100\\ \\mathrm{V}$: $p = \\sqrt{2 \\times 9.1 \\times 10^{-31} \\times 1.6 \\times 10^{-19} \\times 100} \\approx 5.4 \\times 10^{-24}\\ \\mathrm{kg \\cdot m/s}$, so $\\lambda \\approx 1.2 \\times 10^{-10}\\ \\mathrm{m}$, near the spacing of atoms in a crystal. That is why crystals diffract electrons.

> **Watch out.** Four times the voltage halves the wavelength: $\\lambda \\propto \\frac{1}{\\sqrt{U}}$.`,
    `电子从静止经电压 $U$ 加速，获得动能 $E_k = eU$。由 $E_k = \\frac{p^2}{2m}$，动量 $p = \\sqrt{2m_e eU}$，波长

$$\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2m_e eU}}.$$

经 $100\\ \\mathrm{V}$ 加速：$p = \\sqrt{2 \\times 9.1 \\times 10^{-31} \\times 1.6 \\times 10^{-19} \\times 100} \\approx 5.4 \\times 10^{-24}\\ \\mathrm{kg \\cdot m/s}$，$\\lambda \\approx 1.2 \\times 10^{-10}\\ \\mathrm{m}$，与晶体中原子的间距相当。所以晶体能使电子发生衍射。

> **注意。** 电压变为 4 倍，波长减半：$\\lambda \\propto \\frac{1}{\\sqrt{U}}$。`,
  ),
  generate(rng) {
    const [U, ask] = rng.cycle(voltageCases);
    const Ek = e.mul(Q.of(U));
    const mom = sci(Math.sqrt(Q.of(2).mul(me).mul(Ek).toNumber()));
    const lam = sci(h.toNumber() / mom.toNumber());
    const given = ` (Take $m_e = 9.1 \\times 10^{-31}\\ \\mathrm{kg}$, $e = ${eTex}$ and $h = ${hTex}$.)`;
    const givenZh = `（取 $m_e = 9.1 \\times 10^{-31}\\ \\mathrm{kg}$，$e = ${eTex}$，$h = ${hTex}$。）`;
    const ekStep = `E_k = eU = 1.6 \\times 10^{-19} \\times ${U} ${approx(Ek)} ${qty(Ek, "J")}`;
    const pStep = `p = \\sqrt{2m_e E_k} = \\sqrt{2 \\times 9.1 \\times 10^{-31} \\times ${show(Ek)}} \\approx ${qty(mom, "kg·m/s", 3)}`;
    if (ask === "Ek")
      return quantityProblem({
        prompt: t(
          `An electron is accelerated from rest through $${U}\\ \\mathrm{V}$. What kinetic energy does it gain, in joules?${given}`,
          `电子从静止经 $${U}\\ \\mathrm{V}$ 电压加速。它获得的动能是多少焦耳？${givenZh}`,
        ),
        answer: Ek,
        unit: "J",
        mistakes: [{ value: Q.of(U), why: t("$E_k = eU$: in joules, multiply by the charge.", "$E_k = eU$：以焦耳为单位要乘以电荷量。") }],
        solution: t(
          `The field does work $eU$ on the electron, all of which becomes kinetic energy:

$$${ekStep},$$

that is, $${U}\\ \\mathrm{eV}$.

**Check.** Its wavelength would then be $\\frac{h}{\\sqrt{2m_eE_k}} \\approx ${qty(lam, "m", 2)}$, the scale of atoms. ✓`,
          `电场对电子做功 $eU$，全部转化为动能：

$$${ekStep},$$

即 $${U}\\ \\mathrm{eV}$。

**检验。** 对应的波长 $\\frac{h}{\\sqrt{2m_eE_k}} \\approx ${qty(lam, "m", 2)}$，与原子尺度相当。✓`,
        ),
      });
    if (ask === "p")
      return quantityProblem({
        prompt: t(
          `An electron is accelerated from rest through $${U}\\ \\mathrm{V}$. What is its momentum?${given}`,
          `电子从静止经 $${U}\\ \\mathrm{V}$ 电压加速。它的动量是多少？${givenZh}`,
        ),
        answer: mom,
        unit: "kg·m/s",
        sigFigs: 2,
        tolerance: "0.03",
        mistakes: [
          {
            value: sci(Math.sqrt(me.mul(Ek).toNumber())),
            why: t(
              "$E_k = \\frac{p^2}{2m}$, so $p = \\sqrt{2mE_k}$: keep the 2.",
              "$E_k = \\frac{p^2}{2m}$，所以 $p = \\sqrt{2mE_k}$：不要漏掉 2。",
            ),
          },
        ],
        solution: t(
          `The electron gains $${ekStep}$.

Since $E_k = \\frac{p^2}{2m_e}$: $${pStep}$.

**Check.** Its speed $\\frac{p}{m_e} \\approx ${qty(sci(mom.toNumber() / me.toNumber()), "m/s", 2)}$ is well below $c$. ✓`,
          `电子获得动能 $${ekStep}$。

由 $E_k = \\frac{p^2}{2m_e}$：$${pStep}$。

**检验。** 速度 $\\frac{p}{m_e} \\approx ${qty(sci(mom.toNumber() / me.toNumber()), "m/s", 2)}$，远小于 $c$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `An electron is accelerated from rest through $${U}\\ \\mathrm{V}$. What is its de Broglie wavelength?${given}`,
        `电子从静止经 $${U}\\ \\mathrm{V}$ 电压加速。它的德布罗意波长是多少？${givenZh}`,
      ),
      answer: lam,
      unit: "m",
      sigFigs: 2,
      tolerance: "0.03",
      mistakes: [
        {
          value: sci(h.toNumber() / Math.sqrt(me.mul(Ek).toNumber())),
          why: t("$p = \\sqrt{2mE_k}$: keep the 2.", "$p = \\sqrt{2mE_k}$：不要漏掉 2。"),
        },
        { value: sci(h.toNumber() / Ek.toNumber()), why: t("Divide $h$ by the momentum, not the energy.", "$h$ 要除以动量，而不是能量。") },
      ],
      solution: t(
        `The electron gains $${ekStep}$, so its momentum is $${pStep}$.

$$\\lambda = \\frac{h}{p} = \\frac{6.63 \\times 10^{-34}}{${show(mom, 3)}} \\approx ${qty(lam, "m", 2)}.$$

**Check.** $\\lambda \\propto \\frac{1}{\\sqrt{U}}$: at $100\\ \\mathrm{V}$ it is $1.2 \\times 10^{-10}\\ \\mathrm{m}$, and $1.2 \\times 10^{-10} \\times \\sqrt{\\frac{100}{${U}}} \\approx ${show(sci(1.228e-10 * Math.sqrt(100 / U)), 2)}\\ \\mathrm{m}$. ✓`,
        `电子获得动能 $${ekStep}$，动量 $${pStep}$。

$$\\lambda = \\frac{h}{p} = \\frac{6.63 \\times 10^{-34}}{${show(mom, 3)}} \\approx ${qty(lam, "m", 2)}.$$

**检验。** $\\lambda \\propto \\frac{1}{\\sqrt{U}}$：$100\\ \\mathrm{V}$ 时为 $1.2 \\times 10^{-10}\\ \\mathrm{m}$，$1.2 \\times 10^{-10} \\times \\sqrt{\\frac{100}{${U}}} \\approx ${show(sci(1.228e-10 * Math.sqrt(100 / U)), 2)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

const dualityFacts: readonly Fact[] = [
  fact(
    ["Which experiment confirmed that electrons behave as waves?", "哪个实验证实了电子具有波动性？"],
    ["Diffraction of electrons by a crystal", "电子束通过晶体的衍射实验"],
    [
      ["The photoelectric effect", "光电效应"],
      ["Rutherford's α scattering", "卢瑟福 α 粒子散射"],
      ["The Compton effect", "康普顿效应"],
    ],
    [
      "In 1927 Davisson and Germer, and G. P. Thomson, saw diffraction patterns of electrons from crystals, just as for X-rays.",
      "1927 年戴维森、革末和汤姆孙用晶体观察到电子的衍射图样，与 X 射线的衍射相似。",
    ],
  ),
  fact(
    ["Why can we not see the wave nature of a moving football?", "为什么看不到运动的足球的波动性？"],
    ["Its wavelength is far too small", "它的波长太小"],
    [
      ["It has no wavelength", "它没有波长"],
      ["Its wavelength is too large", "它的波长太大"],
      ["It moves too slowly to have a wave", "运动太慢，没有波"],
    ],
    [
      "λ = h/(mv) with a mass of about 0.4 kg gives about 10⁻³⁴ m, far smaller than any slit.",
      "λ = h/(mv)，质量约 0.4 kg，波长约 10⁻³⁴ m，远小于任何狭缝。",
    ],
  ),
  fact(
    [
      "An electron and a proton have the same speed. Which has the longer de Broglie wavelength?",
      "电子和质子速度相同。谁的德布罗意波长较长？",
    ],
    ["The electron", "电子"],
    [
      ["The proton", "质子"],
      ["They are equal", "相等"],
      ["It depends on their charge", "取决于电荷"],
    ],
    [
      "λ = h/(mv): the electron's much smaller mass gives a smaller momentum and a longer wavelength.",
      "λ = h/(mv)：电子质量小得多，动量小，波长长。",
    ],
  ),
  fact(
    ["An electron and a proton have the same momentum. How do their wavelengths compare?", "电子和质子动量相同。它们的波长相比如何？"],
    ["They are equal", "相等"],
    [
      ["The electron's is longer", "电子的较长"],
      ["The proton's is longer", "质子的较长"],
      ["It depends on their speeds", "取决于速度"],
    ],
    ["λ = h/p depends on the momentum alone.", "λ = h/p 只由动量决定。"],
  ),
  fact(
    ["The speed of an electron is doubled. What happens to its de Broglie wavelength?", "电子速度加倍。它的德布罗意波长怎样变化？"],
    ["It halves", "变为原来的一半"],
    [
      ["It doubles", "变为原来的两倍"],
      ["It is unchanged", "不变"],
      ["It becomes a quarter", "变为原来的四分之一"],
    ],
    ["Doubling the speed doubles the momentum, and λ = h/p halves.", "速度加倍，动量加倍，λ = h/p 减半。"],
  ),
  fact(
    ["Why can an electron microscope show finer detail than a light microscope?", "为什么电子显微镜的分辨本领比光学显微镜高？"],
    ["Electrons' wavelengths are much shorter than light's", "电子的波长比光的短得多"],
    [
      ["Electrons are brighter", "电子更亮"],
      ["Electrons carry charge", "电子带电"],
      ["Electrons travel faster than light", "电子比光快"],
    ],
    [
      "Diffraction blurs details smaller than the wavelength; fast electrons have wavelengths around 10⁻¹¹ m, far below 500 nm.",
      "衍射会使比波长小的细节模糊；高速电子的波长约 10⁻¹¹ m，远小于 500 nm。",
    ],
  ),
  fact(
    ["What does wave–particle duality mean?", "波粒二象性指什么？"],
    ["Light and matter both behave as waves and as particles", "光和实物粒子都既有波动性又有粒子性"],
    [
      ["Light is a wave and matter is particles", "光是波，物质是粒子"],
      ["Particles turn into waves when fast", "粒子运动快时变为波"],
      ["Only light is both", "只有光才兼有两者"],
    ],
    [
      "Light shows interference and the photoelectric effect; electrons show both tracks and diffraction.",
      "光既有干涉又有光电效应；电子既有径迹又有衍射。",
    ],
  ),
  fact(
    [
      "Electrons are sent one at a time through a double slit. After a long time, what appears on the screen?",
      "让电子一个一个地通过双缝。很长时间后，屏上出现什么？",
    ],
    ["An interference pattern of bright and dark fringes", "明暗相间的干涉条纹"],
    [
      ["Two bright lines only", "只有两条亮线"],
      ["An even spread", "均匀分布的亮斑"],
      ["Nothing at all", "什么都没有"],
    ],
    [
      "Each electron lands at one point, but where it lands follows a wave pattern of probability: the fringes build up dot by dot.",
      "每个电子落在一个点上，但落点遵从波的概率规律：条纹由一个个点逐渐积累而成。",
    ],
  ),
  fact(
    ["What do matter waves tell us about where a particle will be found?", "物质波说明粒子出现的位置有什么规律？"],
    ["Only the probability, which is large where the wave is strong", "只能确定概率，波强的地方概率大"],
    [
      ["Exactly where it will be", "能准确确定位置"],
      ["Nothing at all", "没有任何规律"],
      ["It is always at the centre", "总在中央"],
    ],
    [
      "Matter waves are probability waves: bright fringes are where particles are most likely to arrive.",
      "物质波是概率波：亮纹处是粒子到达概率最大的地方。",
    ],
  ),
  fact(
    ["Who proposed that all particles have a wavelength λ = h/p?", "谁提出一切实物粒子都具有波长 λ = h/p？"],
    ["de Broglie", "德布罗意"],
    [
      ["Einstein", "爱因斯坦"],
      ["Compton", "康普顿"],
      ["Rutherford", "卢瑟福"],
    ],
    [
      "de Broglie made the bold proposal in 1924; electron diffraction confirmed it three years later.",
      "德布罗意于 1924 年大胆提出，三年后电子衍射证实了它。",
    ],
  ),
  fact(
    [
      "A proton and an α particle are accelerated from rest through the same voltage. Which has the longer wavelength?",
      "质子和 α 粒子从静止经同一电压加速。谁的波长较长？",
    ],
    ["The proton", "质子"],
    [
      ["The α particle", "α 粒子"],
      ["They are equal", "相等"],
      ["It cannot be told", "无法判断"],
    ],
    [
      "p = √(2mqU): the α particle has 4 times the mass and 2 times the charge, so 8 times mqU and the larger momentum.",
      "p = √(2mqU)：α 粒子质量是 4 倍、电荷是 2 倍，mqU 是 8 倍，动量较大，波长较短。",
    ],
  ),
];

const waveParticleDuality: KnowledgePointDef = {
  id: "wave-particle-duality",
  title: t("Electron diffraction and wave–particle duality", "电子衍射与波粒二象性"),
  explanation: t(
    `In 1927 electrons sent through crystals made **diffraction patterns**, just as X-rays do: matter waves are real. Today **electron microscopes** use the short wavelengths of fast electrons to see detail far finer than light can.

Light and matter both have **wave–particle duality**: they travel as waves, which interfere and diffract, and arrive as particles, one at a point. Sent one at a time through a double slit, electrons land at single points, yet many of them build up interference fringes: the wave tells the **probability** of where each one lands.

> **Watch out.** Wave behaviour shows only when the wavelength is not much smaller than the slit or the obstacle.`,
    `1927 年，电子束通过晶体时出现了**衍射图样**，就像 X 射线一样：物质波是真实存在的。今天的**电子显微镜**利用高速电子极短的波长，看到比光学显微镜精细得多的细节。

光和实物粒子都具有**波粒二象性**：它们像波一样传播，会干涉、衍射；又像粒子一样一个个地落在某一点。让电子一个一个地通过双缝，每个电子落在一个点上，大量电子却积累成干涉条纹：波决定了电子落在各处的**概率**。

> **注意。** 只有当波长与狭缝或障碍物的尺寸相差不多时，波动性才明显。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(dualityFacts),
      t(
        "λ = h/p: matter shows its wave nature when the wavelength is comparable with the obstacle.",
        "λ = h/p：波长与障碍物尺寸相当时，物质才显示出波动性。",
      ),
    );
  },
};

/** matterWaves teaches the de Broglie wavelength, accelerated electrons and wave–particle duality. */
export const matterWaves: TopicDef = {
  id: "matter-waves",
  title: t("Matter Waves", "物质波"),
  summary: t(
    "Use λ = h/p for moving bodies and for electrons accelerated through a voltage, and describe electron diffraction and wave–particle duality.",
    "对运动物体和经电压加速的电子使用 λ = h/p，描述电子衍射和波粒二象性。",
  ),
  strand: "modern",
  prerequisites: ["photon-momentum", "diffraction-of-light", "motion-of-charged-particles"],
  encompasses: [],
  intro: t(
    `If light, a wave, can behave as particles, can particles behave as waves? A young French prince, Louis de Broglie, said yes, in his doctoral thesis of 1924.

Three years later electrons fired at a nickel crystal came off in a diffraction pattern. Today electron microscopes use those waves to photograph viruses and atoms.

In this lesson we calculate the wavelengths of matter.`,
    `光是波，却能表现得像粒子；那么粒子能不能表现得像波？1924 年，法国青年德布罗意在博士论文中给出了肯定的回答。

三年后，射向镍晶体的电子形成了衍射图样。今天，电子显微镜正是利用这种波来拍摄病毒和原子。

这节课计算物质波的波长。`,
  ),
  knowledgePoints: [deBroglie, acceleratedElectrons, waveParticleDuality],
};

// ---------------------------------------------------------------- models of the atom

const electronFacts: readonly Fact[] = [
  fact(
    ["Who discovered the electron, by measuring the charge-to-mass ratio of cathode rays?", "谁通过测量阴极射线的比荷发现了电子？"],
    ["J. J. Thomson", "汤姆孙"],
    [
      ["Rutherford", "卢瑟福"],
      ["Bohr", "玻尔"],
      ["Millikan", "密立根"],
    ],
    [
      "In 1897 Thomson bent cathode rays in electric and magnetic fields and found they were particles far lighter than atoms.",
      "1897 年汤姆孙用电场和磁场使阴极射线偏转，发现它是比原子轻得多的粒子。",
    ],
  ),
  fact(
    ["What did the discovery of the electron show about atoms?", "电子的发现说明原子怎样？"],
    ["Atoms have an inner structure and can be divided", "原子是有内部结构、可以再分的"],
    [
      ["Atoms cannot be divided", "原子不可再分"],
      ["Atoms are all charged", "原子都带电"],
      ["Atoms are made only of electrons", "原子只由电子组成"],
    ],
    [
      "Electrons come out of every kind of atom, so atoms are built from smaller parts.",
      "各种原子中都能发出电子，说明原子由更小的部分构成。",
    ],
  ),
  fact(
    ["Who first measured the charge of the electron, by the oil-drop experiment?", "谁用油滴实验首先测出了电子的电荷量？"],
    ["Millikan", "密立根"],
    [
      ["Thomson", "汤姆孙"],
      ["Faraday", "法拉第"],
      ["Coulomb", "库仑"],
    ],
    [
      "Millikan found that charges on oil drops were always whole multiples of e ≈ 1.6 × 10⁻¹⁹ C.",
      "密立根发现油滴所带电荷总是 e ≈ 1.6 × 10⁻¹⁹ C 的整数倍。",
    ],
  ),
  fact(
    ["In Thomson's model of the atom, how is the positive charge arranged?", "在汤姆孙的原子模型中，正电荷怎样分布？"],
    ["Spread evenly through a sphere, with electrons embedded in it", "均匀分布在整个球体内，电子镶嵌其中"],
    [
      ["Packed into a tiny nucleus", "集中在很小的核内"],
      ["In shells around the electrons", "在电子外面的壳层中"],
      ["There is no positive charge", "没有正电荷"],
    ],
    [
      "Thomson's 'plum pudding' spread the positive charge through the whole atom; Rutherford's experiment overturned it.",
      "汤姆孙的“枣糕模型”中正电荷弥漫在整个原子内；卢瑟福的实验推翻了它。",
    ],
  ),
  fact(
    ["What are cathode rays?", "阴极射线是什么？"],
    ["Streams of electrons", "电子流"],
    [
      ["Light from the cathode", "阴极发出的光"],
      ["Streams of protons", "质子流"],
      ["X-rays", "X 射线"],
    ],
    [
      "They are bent by electric and magnetic fields as negative particles are; their charge-to-mass ratio is that of the electron.",
      "它们在电场和磁场中像负电粒子一样偏转，比荷就是电子的比荷。",
    ],
  ),
  fact(
    ["How does the charge-to-mass ratio of the electron compare with that of a hydrogen ion?", "电子的比荷与氢离子的比荷相比如何？"],
    ["About 1800 times larger", "约大 1800 倍"],
    [
      ["About the same", "差不多"],
      ["About 1800 times smaller", "约小 1800 倍"],
      ["Exactly twice", "恰好是两倍"],
    ],
    [
      "The charges are equal in size but the electron is about 1836 times lighter than a proton.",
      "二者电荷量大小相等，但电子质量约为质子的 1/1836。",
    ],
  ),
  fact(
    ["An atom is neutral, yet contains electrons. What follows?", "原子呈电中性，却含有电子。由此可知什么？"],
    ["It must contain an equal amount of positive charge", "原子中必定有等量的正电荷"],
    [
      ["The electrons are neutral", "电子不带电"],
      ["Atoms are slightly negative", "原子略带负电"],
      ["The electrons are outside the atom", "电子在原子外"],
    ],
    [
      "Neutral means the total charge is zero, so positive charge balances the electrons'.",
      "电中性说明总电荷为零，正电荷与电子的负电荷相抵。",
    ],
  ),
  fact(
    [
      "Which part of the atom has almost all of its mass, according to Rutherford's model?",
      "按照卢瑟福的模型，原子的质量几乎全部集中在哪里？",
    ],
    ["The nucleus", "原子核"],
    [
      ["The electrons", "电子"],
      ["The empty space", "空间"],
      ["Spread evenly", "均匀分布"],
    ],
    [
      "Electrons are very light; the positive charge and nearly all the mass sit in a tiny nucleus.",
      "电子很轻；正电荷和几乎全部质量都集中在很小的原子核里。",
    ],
  ),
  fact(
    [
      "In Rutherford's nuclear model, what keeps electrons in orbit around the nucleus?",
      "在卢瑟福的核式结构模型中，什么力使电子绕核运动？",
    ],
    ["The Coulomb attraction of the nucleus", "原子核的库仑引力"],
    [
      ["Gravity", "万有引力"],
      ["The nuclear force", "核力"],
      ["Magnetic force", "磁场力"],
    ],
    [
      "The positive nucleus attracts the negative electrons; that electric force provides the centripetal force.",
      "带正电的原子核吸引带负电的电子，库仑力提供向心力。",
    ],
  ),
  fact(
    ["What was a difficulty of Rutherford's model, by classical physics?", "按照经典物理，卢瑟福模型遇到了什么困难？"],
    [
      "Orbiting electrons should radiate, spiral in, and give continuous spectra",
      "绕核运动的电子应辐射电磁波，最终落入原子核，并产生连续光谱",
    ],
    [
      ["The nucleus is too large", "原子核太大"],
      ["Electrons are too heavy", "电子太重"],
      ["It could not explain α scattering", "不能解释 α 粒子散射"],
    ],
    [
      "Accelerating charges radiate in classical theory, yet atoms are stable and give line spectra: Bohr's model answered this.",
      "经典理论认为加速运动的电荷会辐射，而原子是稳定的，且光谱是线状谱：玻尔模型回答了这一问题。",
    ],
  ),
];

const electronDiscovery: KnowledgePointDef = {
  id: "discovery-of-the-electron",
  title: t("The electron and Thomson's model", "电子的发现与汤姆孙模型"),
  explanation: t(
    `In 1897 **J. J. Thomson** bent cathode rays with electric and magnetic fields and found that they were streams of negative particles, **electrons**, whose charge-to-mass ratio was about 1800 times that of a hydrogen ion. Electrons come out of every kind of atom: **atoms can be divided**. Later **Millikan**'s oil-drop experiment measured their charge, $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.

Since atoms are neutral, they must hold positive charge too. Thomson pictured the positive charge **spread evenly** through the atom, with electrons embedded in it like plums in a pudding.

> **Watch out.** Thomson's model was a reasonable guess, later overturned by Rutherford's experiment.`,
    `1897 年，**汤姆孙**用电场和磁场使阴极射线偏转，发现它是带负电的粒子流，即**电子**，其比荷约为氢离子的 1800 倍。各种原子中都能发出电子：**原子是可以再分的**。后来**密立根**用油滴实验测出了电子的电荷量 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。

原子呈电中性，所以原子中还有正电荷。汤姆孙设想正电荷**均匀分布**在整个原子内，电子像枣糕里的枣子一样镶嵌其中。

> **注意。** 汤姆孙模型是合理的猜想，后来被卢瑟福的实验推翻。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(electronFacts),
      t("Atoms contain light negative electrons and an equal positive charge.", "原子中有很轻的带负电的电子和等量的正电荷。"),
    );
  },
};

const scatteringFacts: readonly Fact[] = [
  fact(
    [
      "In Rutherford's experiment, α particles were fired at thin gold foil. What did most of them do?",
      "卢瑟福实验中，α 粒子射向金箔。绝大多数 α 粒子怎样？",
    ],
    ["Passed straight through, or nearly so", "基本上沿原方向前进"],
    [
      ["Bounced straight back", "被原路弹回"],
      ["Were all deflected by large angles", "都发生大角度偏转"],
      ["Were absorbed", "被吸收"],
    ],
    [
      "Most of the atom is empty space, so most α particles meet nothing that can deflect them.",
      "原子内部绝大部分是空的，大多数 α 粒子遇不到能使它偏转的东西。",
    ],
  ),
  fact(
    ["In the α scattering experiment, what did a very few α particles do?", "α 粒子散射实验中，极少数 α 粒子怎样？"],
    ["Were deflected by more than 90°, some almost straight back", "偏转角超过 90°，有的几乎被原路弹回"],
    [
      ["Passed straight through", "直线穿过"],
      ["Stopped in the foil", "停在金箔中"],
      ["Turned into electrons", "变成电子"],
    ],
    [
      "Only a tiny, heavy, concentrated positive charge can turn back a fast α particle: the nucleus.",
      "只有集中在很小范围内的大质量正电荷，即原子核，才能使高速 α 粒子反弹回来。",
    ],
  ),
  fact(
    ["What conclusion did Rutherford draw from α scattering?", "卢瑟福由 α 粒子散射实验得出什么结论？"],
    ["The positive charge and almost all the mass are in a tiny nucleus", "原子的正电荷和几乎全部质量集中在很小的原子核内"],
    [
      ["Atoms are solid spheres of positive charge", "原子是实心的正电荷球"],
      ["Electrons move in fixed orbits", "电子在固定轨道上运动"],
      ["Atoms cannot be divided", "原子不可再分"],
    ],
    [
      "This is the nuclear model of the atom; Thomson's evenly spread charge could never turn an α particle back.",
      "这就是原子的核式结构模型；均匀分布的正电荷不可能把 α 粒子弹回。",
    ],
  ),
  fact(
    ["Why did electrons in the gold atoms not deflect the α particles much?", "为什么金原子中的电子不能使 α 粒子明显偏转？"],
    ["An electron's mass is about 1/7300 of an α particle's", "电子质量约为 α 粒子的 1/7300"],
    [
      ["Electrons have no charge", "电子不带电"],
      ["Electrons attract α particles too strongly", "电子对 α 粒子吸引太强"],
      ["Electrons are inside the nucleus", "电子在原子核内"],
    ],
    [
      "Like a bullet hitting dust, the heavy α particle pushes the light electrons aside and barely changes course.",
      "就像子弹撞上尘埃，质量大的 α 粒子把电子推开，自身方向几乎不变。",
    ],
  ),
  fact(
    ["What force deflects the α particles in Rutherford scattering?", "卢瑟福散射中，使 α 粒子偏转的是什么力？"],
    ["The Coulomb repulsion of the nucleus", "原子核的库仑斥力"],
    [
      ["The nuclear force", "核力"],
      ["Gravity", "万有引力"],
      ["Friction in the foil", "金箔的摩擦力"],
    ],
    [
      "Both the α particle and the nucleus are positive; the electric repulsion grows sharply close to the nucleus.",
      "α 粒子与原子核都带正电，靠近原子核时库仑斥力急剧增大。",
    ],
  ),
  fact(
    [
      "An α particle passes close to a gold nucleus. While it approaches, what happens to the electric potential energy of the system?",
      "α 粒子从远处靠近金原子核。靠近过程中系统的电势能怎样变化？",
    ],
    ["It increases", "增大"],
    [
      ["It decreases", "减小"],
      ["It stays the same", "不变"],
      ["It is zero throughout", "始终为零"],
    ],
    [
      "The repulsion does negative work as they approach: kinetic energy turns into electric potential energy.",
      "靠近时斥力做负功，动能转化为电势能。",
    ],
  ),
  fact(
    ["About how large is a nucleus compared with its atom?", "原子核的大小与原子相比约为多少？"],
    ["About 1/100 000 of the atom's diameter", "约为原子直径的十万分之一"],
    [
      ["About half", "约一半"],
      ["About 1/10", "约十分之一"],
      ["About the same", "差不多"],
    ],
    [
      "Atoms are about 10⁻¹⁰ m across, nuclei about 10⁻¹⁵ m: a pea in a stadium.",
      "原子直径约 10⁻¹⁰ m，原子核约 10⁻¹⁵ m：好比体育场中的一粒豌豆。",
    ],
  ),
  fact(
    ["Why was very thin gold foil used in the α scattering experiment?", "α 粒子散射实验为什么用很薄的金箔？"],
    [
      "So that each α particle passes through few atoms, and gold can be beaten very thin",
      "使 α 粒子只穿过很少的原子层，而金的延展性好，可以做得很薄",
    ],
    [
      ["Gold is not charged", "金不带电"],
      ["Gold is light", "金很轻"],
      ["Gold absorbs α particles", "金能吸收 α 粒子"],
    ],
    [
      "A thin foil lets most α particles through after at most one close encounter, so the pattern shows single scatterings.",
      "薄金箔使大多数 α 粒子至多与一个原子核近距离作用，散射图样反映的是单次散射。",
    ],
  ),
  fact(
    ["Which model did the α scattering experiment overturn?", "α 粒子散射实验否定了哪个模型？"],
    ["Thomson's plum-pudding model", "汤姆孙的枣糕模型"],
    [
      ["Rutherford's nuclear model", "卢瑟福的核式结构模型"],
      ["Bohr's model", "玻尔模型"],
      ["The wave model of light", "光的波动模型"],
    ],
    [
      "Evenly spread charge gives only small deflections; large-angle scattering needs a concentrated nucleus.",
      "均匀分布的电荷只会造成很小的偏转；大角度散射需要集中的原子核。",
    ],
  ),
  fact(
    [
      "As the α particle moves away from the nucleus after its closest approach, what happens to its speed?",
      "α 粒子经过离原子核最近点后远离原子核，它的速度怎样变化？",
    ],
    ["It increases again", "又逐渐增大"],
    [
      ["It keeps decreasing", "继续减小"],
      ["It stays at its lowest", "保持最小"],
      ["It drops to zero", "减为零"],
    ],
    ["The repulsion now does positive work, turning potential energy back into kinetic energy.", "这时斥力做正功，电势能又转化为动能。"],
  ),
];

const alphaScattering: KnowledgePointDef = {
  id: "alpha-particle-scattering",
  title: t("Rutherford's α scattering and the nuclear atom", "α 粒子散射与原子核式结构"),
  explanation: t(
    `In 1909 Rutherford's team fired α particles at thin gold foil and counted where they went:

- **most** passed straight through, or nearly so;
- **a few** were deflected by large angles;
- **a very few**, about 1 in 8000, came back by more than $90°$.

Thomson's spread-out charge could never turn back an α particle. Rutherford concluded that an atom has a **tiny nucleus** holding all its positive charge and almost all its mass, about $10^{-15}\\ \\mathrm{m}$ across in an atom of $10^{-10}\\ \\mathrm{m}$, with electrons moving around it, held by the Coulomb force: the **nuclear model** of the atom.

> **Watch out.** The deflections come from the Coulomb repulsion of the nucleus, not from collisions with electrons.`,
    `1909 年，卢瑟福的团队用 α 粒子轰击很薄的金箔，统计 α 粒子的去向：

- **绝大多数**基本上沿原方向前进；
- **少数**发生了大角度偏转；
- **极少数**（约八千分之一）偏转角超过 $90°$，有的几乎被原路弹回。

均匀分布的正电荷不可能把 α 粒子弹回。卢瑟福得出：原子中心有一个**很小的核**，叫原子核，原子的全部正电荷和几乎全部质量都集中在原子核里，原子核直径约 $10^{-15}\\ \\mathrm{m}$，原子直径约 $10^{-10}\\ \\mathrm{m}$，带负电的电子在库仑力作用下绕核运动：这就是原子的**核式结构模型**。

> **注意。** α 粒子的偏转是原子核的库仑斥力造成的，不是与电子碰撞造成的。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(scatteringFacts),
      t("Large-angle scattering needs a tiny, heavy, positive nucleus.", "大角度散射需要很小的、质量大的、带正电的原子核。"),
    );
  },
};

/** approachCases are the target nucleus, its charge number, an α particle's kinetic energy in MeV, and whether the closest approach is asked (else the energy that reaches a given distance). */
const approachCases: readonly (readonly [Text, number, string, boolean])[] = [
  [t("gold", "金"), 79, "5", true],
  [t("gold", "金"), 79, "7.7", true],
  [t("silver", "银"), 47, "5", true],
  [t("copper", "铜"), 29, "4", true],
  [t("aluminium", "铝"), 13, "5", true],
  [t("gold", "金"), 79, "4", false],
  [t("silver", "银"), 47, "6", false],
  [t("platinum", "铂"), 78, "5.5", true],
  [t("copper", "铜"), 29, "6", false],
  [t("lead", "铅"), 82, "8", true],
  [t("aluminium", "铝"), 13, "2", false],
  [t("tin", "锡"), 50, "4.5", true],
];

const closestApproach: KnowledgePointDef = {
  id: "closest-approach-of-an-alpha-particle",
  title: t("How close an α particle comes to a nucleus", "α 粒子与原子核的最近距离"),
  explanation: t(
    `An α particle (charge $2e$) heading straight at a nucleus of charge $Ze$ slows down as the repulsion works against it. At its **closest approach** it stops for an instant, and all its kinetic energy has become electric potential energy:

$$E_k = k\\frac{(2e)(Ze)}{r} \\quad\\Rightarrow\\quad r = \\frac{2kZe^2}{E_k}.$$

A $5\\ \\mathrm{MeV}$ α particle reaches about $4.5 \\times 10^{-14}\\ \\mathrm{m}$ from a gold nucleus ($Z = 79$): the nucleus must be smaller than that, while the atom is $10^{-10}\\ \\mathrm{m}$ across.

> **Watch out.** Turn MeV into joules: $1\\ \\mathrm{MeV} = 1.6 \\times 10^{-13}\\ \\mathrm{J}$.`,
    `α 粒子（电荷量 $2e$）正对着电荷量为 $Ze$ 的原子核运动，斥力做负功使它减速。到达**最近点**时速度瞬间为零，动能全部转化为电势能：

$$E_k = k\\frac{(2e)(Ze)}{r} \\quad\\Rightarrow\\quad r = \\frac{2kZe^2}{E_k}.$$

$5\\ \\mathrm{MeV}$ 的 α 粒子与金原子核（$Z = 79$）的最近距离约为 $4.5 \\times 10^{-14}\\ \\mathrm{m}$：原子核比这还小，而原子直径约 $10^{-10}\\ \\mathrm{m}$。

> **注意。** 要把 MeV 化为焦耳：$1\\ \\mathrm{MeV} = 1.6 \\times 10^{-13}\\ \\mathrm{J}$。`,
  ),
  generate(rng) {
    const [name, Z, mev, askR] = rng.cycle(approachCases);
    const k = Q.of(9).mul(ten(9));
    const Ek = p(mev).mul(e).mul(ten(6));
    const U = k
      .mul(Q.of(2 * Z))
      .mul(e)
      .mul(e);
    const r = U.div(Ek);
    const given = t(
      ` (Take $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$ and $e = ${eTex}$.)`,
      `（取 $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$，$e = ${eTex}$。）`,
    );
    if (askR)
      return quantityProblem({
        prompt: t(
          `An α particle of kinetic energy $${mev}\\ \\mathrm{MeV}$ heads straight at a ${name.en} nucleus ($Z = ${Z}$). How close does it come to the centre of the nucleus? Treat the nucleus as fixed.${given.en}`,
          `动能为 $${mev}\\ \\mathrm{MeV}$ 的 α 粒子正对着${name["zh-CN"]}原子核（$Z = ${Z}$）运动。它离原子核中心最近为多少？原子核可视为不动。${given["zh-CN"]}`,
        ),
        answer: r,
        unit: "m",
        mistakes: [
          { value: r.div(Q.of(2)), why: t("An α particle carries $2e$, not $e$.", "α 粒子带电荷量 $2e$，不是 $e$。") },
          {
            value: r.mul(ten(6)),
            why: t("Turn MeV into joules: multiply by $1.6 \\times 10^{-13}$.", "MeV 化为焦耳要乘以 $1.6 \\times 10^{-13}$。"),
          },
        ],
        solution: t(
          `At the closest approach the α particle is momentarily at rest, so $E_k = k\\frac{2Ze^2}{r}$, with $E_k = ${mev} \\times 1.6 \\times 10^{-13} ${approx(Ek)} ${qty(Ek, "J")}$.

$$r = \\frac{2kZe^2}{E_k} = \\frac{2 \\times 9.0 \\times 10^{9} \\times ${Z} \\times (1.6 \\times 10^{-19})^2}{${show(Ek)}} ${approx(r)} ${qty(r, "m")}.$$

**Check.** That is about $10^{-14}\\ \\mathrm{m}$, ten thousand times smaller than the atom: the nucleus is tiny. ✓`,
          `到达最近点时 α 粒子瞬间静止，$E_k = k\\frac{2Ze^2}{r}$，其中 $E_k = ${mev} \\times 1.6 \\times 10^{-13} ${approx(Ek)} ${qty(Ek, "J")}$。

$$r = \\frac{2kZe^2}{E_k} = \\frac{2 \\times 9.0 \\times 10^{9} \\times ${Z} \\times (1.6 \\times 10^{-19})^2}{${show(Ek)}} ${approx(r)} ${qty(r, "m")}.$$

**检验。** 约为 $10^{-14}\\ \\mathrm{m}$，比原子小上万倍：原子核很小。✓`,
        ),
      });
    const rR = roundSignificant(r, 2);
    const EkR = U.div(rR).div(e).div(ten(6));
    return quantityProblem({
      prompt: t(
        `An α particle heading straight at a ${name.en} nucleus ($Z = ${Z}$) comes no closer than $${qty(rR, "m")}$ to its centre. What was its kinetic energy, in MeV? Treat the nucleus as fixed.${given.en}`,
        `α 粒子正对着${name["zh-CN"]}原子核（$Z = ${Z}$）运动，离原子核中心最近为 $${qty(rR, "m")}$。α 粒子原来的动能是多少 MeV？原子核可视为不动。${given["zh-CN"]}`,
      ),
      answer: EkR,
      unit: "MeV",
      mistakes: [
        { value: EkR.div(Q.of(2)), why: t("An α particle carries $2e$, not $e$.", "α 粒子带电荷量 $2e$，不是 $e$。") },
        {
          value: EkR.mul(e).mul(ten(6)),
          unit: "MeV",
          why: t("That is in joules; divide by $1.6 \\times 10^{-13}$ for MeV.", "这是焦耳，除以 $1.6 \\times 10^{-13}$ 才是 MeV。"),
        },
      ],
      solution: t(
        `All the kinetic energy has become potential energy at the closest approach:

$$E_k = k\\frac{2Ze^2}{r} = \\frac{9.0 \\times 10^{9} \\times 2 \\times ${Z} \\times (1.6 \\times 10^{-19})^2}{${show(rR)}} ${approx(EkR.mul(e).mul(ten(6)))} ${qty(EkR.mul(e).mul(ten(6)), "J")}.$$

In MeV: $\\frac{${show(EkR.mul(e).mul(ten(6)))}}{1.6 \\times 10^{-13}} ${approx(EkR)} ${show(EkR)}\\ \\mathrm{MeV}$.

**Check.** α particles from radioactive sources have a few MeV. ✓`,
        `到达最近点时动能全部转化为电势能：

$$E_k = k\\frac{2Ze^2}{r} = \\frac{9.0 \\times 10^{9} \\times 2 \\times ${Z} \\times (1.6 \\times 10^{-19})^2}{${show(rR)}} ${approx(EkR.mul(e).mul(ten(6)))} ${qty(EkR.mul(e).mul(ten(6)), "J")}.$$

化为 MeV：$\\frac{${show(EkR.mul(e).mul(ten(6)))}}{1.6 \\times 10^{-13}} ${approx(EkR)} ${show(EkR)}\\ \\mathrm{MeV}$。

**检验。** 放射源发出的 α 粒子能量为几 MeV。✓`,
      ),
    });
  },
};

/** modelsOfTheAtom teaches the electron, Thomson's model and Rutherford's nuclear atom. */
export const modelsOfTheAtom: TopicDef = {
  id: "models-of-the-atom",
  title: t("Models of the Atom", "原子结构模型"),
  summary: t(
    "Describe the discovery of the electron and Thomson's model, explain Rutherford's α scattering and the nuclear atom, and find how close an α particle comes to a nucleus.",
    "描述电子的发现和汤姆孙模型，解释卢瑟福 α 粒子散射实验和原子核式结构，求 α 粒子与原子核的最近距离。",
  ),
  strand: "modern",
  prerequisites: ["electric-potential"],
  encompasses: [],
  intro: t(
    `"It was quite the most incredible event that has ever happened to me in my life," Rutherford said. "It was almost as incredible as if you fired a 15-inch shell at a piece of tissue paper and it came back and hit you."

A few α particles had bounced back from a gold foil. From that surprise came the picture of the atom we still use: a tiny, heavy nucleus with electrons around it.

In this lesson we follow the models of the atom from Thomson to Rutherford.`,
    `卢瑟福说：“这是我一生中遇到的最不可思议的事。就好像你用一枚 15 英寸的炮弹轰击一张薄纸，炮弹却被弹回来打中了你。”

有少数 α 粒子竟从金箔上被弹了回来。由此诞生了我们至今使用的原子图景：一个很小、很重的原子核，周围是电子。

这节课学习从汤姆孙到卢瑟福的原子模型。`,
  ),
  knowledgePoints: [electronDiscovery, alphaScattering, closestApproach],
};

// ---------------------------------------------------------------- the Bohr model and line spectra

/** levelE is the energy of hydrogen's level n, in eV. */
const levelE = (n: number) => p("-13.6").div(Q.of(n * n));
/** r1 is the radius of hydrogen's smallest orbit, in m. */
const r1 = p("0.53").mul(ten(-10));

/** levelCases are a level and what is asked: its energy, the energy to ionize from it, the radius of its orbit, or which level has a given energy. */
const levelCases: readonly (readonly [number, "E" | "ion" | "r" | "n"])[] = [
  [2, "E"],
  [3, "ion"],
  [4, "r"],
  [3, "n"],
  [5, "E"],
  [2, "ion"],
  [3, "r"],
  [4, "n"],
  [6, "E"],
  [1, "ion"],
  [2, "r"],
  [5, "n"],
];

const energyLevelsKp: KnowledgePointDef = {
  id: "energy-levels-of-hydrogen",
  title: t("The energy levels of hydrogen, E_n = E₁/n²", "氢原子的能级 E_n = E₁/n²"),
  explanation: t(
    `**Bohr** (1913) proposed that the electron in a hydrogen atom can move only in certain orbits, its **stationary states**, where it does not radiate. Each has a definite energy, an **energy level**:

$$E_n = \\frac{E_1}{n^2}, \\qquad r_n = n^2 r_1, \\qquad n = 1, 2, 3, \\ldots$$

with $E_1 = -13.6\\ \\mathrm{eV}$ and $r_1 = 0.53 \\times 10^{-10}\\ \\mathrm{m}$. The lowest level, $n = 1$, is the **ground state**; the others are **excited states**. Energies are negative because an electron far away at rest has zero energy: to free it from level $n$, **ionizing** the atom, takes $0 - E_n = \\frac{13.6}{n^2}\\ \\mathrm{eV}$.

So $E_2 = -3.4\\ \\mathrm{eV}$, $E_3 = -1.51\\ \\mathrm{eV}$, and ionizing from $n = 2$ takes $3.4\\ \\mathrm{eV}$.

> **Watch out.** Higher levels have **higher** (less negative) energy, though larger $n$ gives smaller $|E_n|$.`,
    `**玻尔**（1913 年）提出：氢原子中的电子只能在某些特定的轨道上运动，这些状态叫**定态**，电子在定态中不辐射能量。每个定态有确定的能量，叫**能级**：

$$E_n = \\frac{E_1}{n^2}, \\qquad r_n = n^2 r_1, \\qquad n = 1, 2, 3, \\ldots$$

其中 $E_1 = -13.6\\ \\mathrm{eV}$，$r_1 = 0.53 \\times 10^{-10}\\ \\mathrm{m}$。$n = 1$ 的最低能级叫**基态**，其他叫**激发态**。能量为负，是因为规定电子离核无穷远且静止时能量为零：使处于能级 $n$ 的原子**电离**，需要 $0 - E_n = \\frac{13.6}{n^2}\\ \\mathrm{eV}$。

所以 $E_2 = -3.4\\ \\mathrm{eV}$，$E_3 = -1.51\\ \\mathrm{eV}$，从 $n = 2$ 电离需要 $3.4\\ \\mathrm{eV}$。

> **注意。** $n$ 越大，$|E_n|$ 越小，但能量越**高**（负得越少）。`,
  ),
  generate(rng) {
    const [n, ask] = rng.cycle(levelCases);
    const En = levelE(n);
    const given = t(" (Take $E_1 = -13.6\\ \\mathrm{eV}$.)", "（取 $E_1 = -13.6\\ \\mathrm{eV}$。）");
    if (ask === "r") {
      const r = r1.mul(Q.of(n * n));
      return quantityProblem({
        prompt: t(
          `The radius of the smallest orbit of hydrogen is $0.53 \\times 10^{-10}\\ \\mathrm{m}$. What is the radius of the orbit with $n = ${n}$?`,
          `氢原子最小轨道半径为 $0.53 \\times 10^{-10}\\ \\mathrm{m}$。$n = ${n}$ 的轨道半径是多少？`,
        ),
        answer: r,
        unit: "m",
        mistakes: [{ value: r1.mul(Q.of(n)), why: t("Radii grow as $n^2$, not $n$.", "半径与 $n^2$ 成正比，不是与 $n$ 成正比。") }],
        solution: t(
          `In Bohr's model $r_n = n^2 r_1$.

$$r_${n} = ${n}^2 \\times 0.53 \\times 10^{-10} = ${qty(r, "m")}.$$

**Check.** Higher levels have larger orbits, $${n * n}$ times the smallest. ✓`,
          `玻尔模型中 $r_n = n^2 r_1$。

$$r_${n} = ${n}^2 \\times 0.53 \\times 10^{-10} = ${qty(r, "m")}.$$

**检验。** 能级越高，轨道越大，是最小轨道的 $${n * n}$ 倍。✓`,
        ),
      });
    }
    if (ask === "n")
      return quantityProblem({
        prompt: t(
          `A hydrogen atom has energy $${show(En, 3)}\\ \\mathrm{eV}$. What is its quantum number $n$?${given.en}`,
          `某氢原子的能量为 $${show(En, 3)}\\ \\mathrm{eV}$。它处于量子数 $n$ 为多少的能级？${given["zh-CN"]}`,
        ),
        answer: Q.of(n),
        unit: "",
        mistakes: [
          { value: Q.of(n * n), why: t("$\\frac{E_1}{E_n} = n^2$: take the square root.", "$\\frac{E_1}{E_n} = n^2$：还要开平方。") },
        ],
        solution: t(
          `From $E_n = \\frac{E_1}{n^2}$: $n^2 = \\frac{E_1}{E_n} = \\frac{-13.6}{${show(En, 3)}} \\approx ${n * n}$.

So $n = ${n}$.

**Check.** $\\frac{-13.6}{${n * n}} ${approx(En, 3)} ${show(En, 3)}\\ \\mathrm{eV}$. ✓`,
          `由 $E_n = \\frac{E_1}{n^2}$：$n^2 = \\frac{E_1}{E_n} = \\frac{-13.6}{${show(En, 3)}} \\approx ${n * n}$。

所以 $n = ${n}$。

**检验。** $\\frac{-13.6}{${n * n}} ${approx(En, 3)} ${show(En, 3)}\\ \\mathrm{eV}$。✓`,
        ),
      });
    if (ask === "ion")
      return quantityProblem({
        prompt: t(
          `How much energy is needed to ionize a hydrogen atom in the level $n = ${n}$?${given.en}`,
          `使处于 $n = ${n}$ 能级的氢原子电离，至少需要多少能量？${given["zh-CN"]}`,
        ),
        answer: En.neg(),
        unit: "eV",
        mistakes: [
          ...(n > 1
            ? [{ value: p("13.6"), why: t("The atom starts from level $n$, not the ground state.", "原子从能级 $n$ 出发，而不是基态。") }]
            : []),
          ...(n > 1
            ? [
                {
                  value: p("13.6").sub(En.neg()),
                  why: t("Ionizing means reaching $E = 0$, not the ground state.", "电离是到达 $E = 0$，不是到基态。"),
                },
              ]
            : []),
        ],
        solution: t(
          `The level's energy is $E_${n} = \\frac{-13.6}{${n * n}} ${approx(En, 3)} ${show(En, 3)}\\ \\mathrm{eV}$.

Ionizing frees the electron, raising its energy to $0$: it takes $0 - E_${n} ${approx(En.neg(), 3)} ${show(En.neg(), 3)}\\ \\mathrm{eV}$.

**Check.** ${n === 1 ? "From the ground state it takes the most energy, 13.6 eV." : "From an excited state it takes less than the 13.6 eV needed from the ground state."} ✓`,
          `该能级的能量 $E_${n} = \\frac{-13.6}{${n * n}} ${approx(En, 3)} ${show(En, 3)}\\ \\mathrm{eV}$。

电离就是使电子能量升到 $0$：需要 $0 - E_${n} ${approx(En.neg(), 3)} ${show(En.neg(), 3)}\\ \\mathrm{eV}$。

**检验。** ${n === 1 ? "从基态电离所需能量最大，为 13.6 eV。" : "从激发态电离所需能量小于从基态电离的 13.6 eV。"}✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `What is the energy of a hydrogen atom in the level $n = ${n}$?${given.en}`,
        `氢原子处于 $n = ${n}$ 的能级时，能量是多少？${given["zh-CN"]}`,
      ),
      answer: En,
      unit: "eV",
      mistakes: [
        { value: p("-13.6").div(Q.of(n)), why: t("Divide by $n^2$, not $n$.", "要除以 $n^2$，不是 $n$。") },
        { value: En.neg(), why: t("The energies of bound states are negative.", "束缚态的能量为负。") },
      ],
      solution: t(
        `$$E_${n} = \\frac{E_1}{n^2} = \\frac{-13.6}{${n}^2} ${approx(En, 3)} ${show(En, 3)}\\ \\mathrm{eV}.$$

It is negative, but higher than $E_1$: the atom is in an excited state.

**Check.** $${show(En, 3)} \\times ${n * n} \\approx -13.6$. ✓`,
        `$$E_${n} = \\frac{E_1}{n^2} = \\frac{-13.6}{${n}^2} ${approx(En, 3)} ${show(En, 3)}\\ \\mathrm{eV}.$$

能量为负，但比 $E_1$ 高：原子处于激发态。

**检验。** $${show(En, 3)} \\times ${n * n} \\approx -13.6$。✓`,
      ),
    });
  },
};

/** levelFigure draws hydrogen's levels up to n = 5 with one transition from m down to n. */
function levelFigure(m: number, n: number): Figure {
  return {
    svg: energyLevels(hydrogenLevels(5), [{ from: m, to: n }]),
    alt: t(
      `The energy levels of hydrogen from n = 1 (−13.6 eV) to n = 5 (−0.54 eV) and n = ∞ (0), with an arrow for a jump from n = ${m} down to n = ${n}.`,
      `氢原子能级图：n = 1（−13.6 eV）到 n = 5（−0.54 eV）以及 n = ∞（0），箭头表示从 n = ${m} 跃迁到 n = ${n}。`,
    ),
  };
}

/** transitionCases are a jump down from level m to n and what is asked about the photon: its energy, frequency or wavelength. */
const transitionCases: readonly (readonly [number, number, "E" | "nu" | "lam"])[] = [
  [2, 1, "E"],
  [3, 2, "lam"],
  [3, 1, "E"],
  [4, 2, "lam"],
  [4, 1, "nu"],
  [5, 2, "lam"],
  [3, 2, "E"],
  [4, 3, "nu"],
  [2, 1, "lam"],
  [5, 3, "E"],
  [4, 2, "nu"],
  [5, 1, "E"],
];

const transitions: KnowledgePointDef = {
  id: "photons-from-transitions",
  title: t("Photons from transitions, hν = E_m − E_n", "跃迁辐射的光子 hν = E_m − E_n"),
  explanation: t(
    `An atom changes state only by **jumping** between levels. Jumping down from $E_m$ to a lower $E_n$, it gives out one photon carrying the difference:

$$h\\nu = E_m - E_n.$$

To jump up it must absorb a photon of **exactly** that energy. From $n = 3$ to $n = 2$: $h\\nu = -1.51 - (-3.4) = 1.89\\ \\mathrm{eV}$, $\\lambda = \\frac{hc}{h\\nu} \\approx 658\\ \\mathrm{nm}$, the red line of hydrogen.

{{figure 0}}

Because the levels are fixed, the photons have only certain energies: atoms give **line spectra**, a fingerprint of each element.

> **Watch out.** Subtract the energies with their signs: $E_m - E_n$ is positive for a jump down.`,
    `原子只能在能级之间**跃迁**。从高能级 $E_m$ 跃迁到低能级 $E_n$ 时，辐射一个光子，能量等于两能级之差：

$$h\\nu = E_m - E_n.$$

向上跃迁则必须吸收能量**恰好**等于能级差的光子。例如从 $n = 3$ 到 $n = 2$：$h\\nu = -1.51 - (-3.4) = 1.89\\ \\mathrm{eV}$，$\\lambda = \\frac{hc}{h\\nu} \\approx 658\\ \\mathrm{nm}$，是氢的红色谱线。

{{figure 0}}

能级是确定的，光子能量只能取某些值：原子光谱是**线状谱**，是每种元素的“指纹”。

> **注意。** 能量相减时要带符号：向下跃迁时 $E_m - E_n$ 为正。`,
  ),
  figures: [levelFigure(3, 2)],
  generate(rng) {
    const [m, n, ask] = rng.cycle(transitionCases);
    const dE = levelE(m).sub(levelE(n));
    const dEJ = dE.mul(e);
    const nu = dEJ.div(h);
    const lam = c.div(nu);
    const figure = levelFigure(m, n);
    const setup = t(
      `The figure shows the energy levels of hydrogen. An atom jumps from $n = ${m}$ to $n = ${n}$.`,
      `图为氢原子的能级图。氢原子从 $n = ${m}$ 跃迁到 $n = ${n}$。`,
    );
    const step = t(
      `The photon carries the difference of the levels: $h\\nu = E_${m} - E_${n} = (${show(levelE(m), 3)}) - (${show(levelE(n), 3)}) ${approx(dE, 3)} ${show(dE, 3)}\\ \\mathrm{eV}$.`,
      `光子能量等于两能级之差：$h\\nu = E_${m} - E_${n} = (${show(levelE(m), 3)}) - (${show(levelE(n), 3)}) ${approx(dE, 3)} ${show(dE, 3)}\\ \\mathrm{eV}$。`,
    );
    const wrongSum = {
      value: levelE(m).add(levelE(n)).neg(),
      unit: "eV",
      why: t("Subtract the levels' energies, keeping their signs.", "两能级能量要带符号相减。"),
    };
    if (ask === "E")
      return {
        ...quantityProblem({
          prompt: t(`${setup.en} What is the energy of the photon it gives out?`, `${setup["zh-CN"]}辐射的光子能量是多少？`),
          answer: dE,
          unit: "eV",
          mistakes: [
            wrongSum,
            {
              value: levelE(m).neg(),
              why: t(`The atom stops at $n = ${n}$, not at zero energy.`, `原子跃迁到 $n = ${n}$，而不是能量为零。`),
            },
          ],
          solution: t(
            `${step.en}

The atom loses $${show(dE, 3)}\\ \\mathrm{eV}$ and the photon takes it away.

**Check.** It is less than the $13.6\\ \\mathrm{eV}$ between the ground state and ionization. ✓`,
            `${step["zh-CN"]}

原子能量减少 $${show(dE, 3)}\\ \\mathrm{eV}$，由光子带走。

**检验。** 小于基态到电离的 $13.6\\ \\mathrm{eV}$。✓`,
          ),
        }),
        figure,
      };
    if (ask === "nu")
      return {
        ...quantityProblem({
          prompt: t(
            `${setup.en} What is the frequency of the photon it gives out?${constants.en}`,
            `${setup["zh-CN"]}辐射的光子频率是多少？${constants["zh-CN"]}`,
          ),
          answer: nu,
          unit: "Hz",
          mistakes: [
            { value: dE.div(h), why: t("Turn electronvolts into joules before dividing by $h$.", "先把电子伏特化为焦耳，再除以 $h$。") },
          ],
          solution: t(
            `${step.en}

In joules that is $${show(dE, 3)} \\times 1.6 \\times 10^{-19} ${approx(dEJ)} ${qty(dEJ, "J")}$, so $\\nu = \\frac{E}{h} = \\frac{${show(dEJ)}}{6.63 \\times 10^{-34}} ${approx(nu)} ${qty(nu, "Hz")}$.

**Check.** Its wavelength $\\frac{c}{\\nu} \\approx ${show(lam.div(nm), 3)}\\ \\mathrm{nm}$. ✓`,
            `${step["zh-CN"]}

化为焦耳：$${show(dE, 3)} \\times 1.6 \\times 10^{-19} ${approx(dEJ)} ${qty(dEJ, "J")}$，所以 $\\nu = \\frac{E}{h} = \\frac{${show(dEJ)}}{6.63 \\times 10^{-34}} ${approx(nu)} ${qty(nu, "Hz")}$。

**检验。** 波长 $\\frac{c}{\\nu} \\approx ${show(lam.div(nm), 3)}\\ \\mathrm{nm}$。✓`,
          ),
        }),
        figure,
      };
    const region =
      lam.toNumber() < 4e-7 ? t("ultraviolet", "紫外线") : lam.toNumber() > 7.6e-7 ? t("infrared", "红外线") : t("visible light", "可见光");
    return {
      ...quantityProblem({
        prompt: t(
          `${setup.en} What is the wavelength of the photon it gives out?${constants.en}`,
          `${setup["zh-CN"]}辐射的光子波长是多少？${constants["zh-CN"]}`,
        ),
        answer: lam,
        unit: "m",
        mistakes: [{ value: lam.div(e), why: t("Turn electronvolts into joules first.", "先把电子伏特化为焦耳。") }],
        solution: t(
          `${step.en}

In joules $E ${approx(dEJ)} ${qty(dEJ, "J")}$, and $\\lambda = \\frac{hc}{E} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${show(dEJ)}} ${approx(lam)} ${qty(lam, "m")}$, about $${show(lam.div(nm), 3)}\\ \\mathrm{nm}$: ${region.en}.

**Check.** Larger jumps give shorter wavelengths. ✓`,
          `${step["zh-CN"]}

化为焦耳 $E ${approx(dEJ)} ${qty(dEJ, "J")}$，$\\lambda = \\frac{hc}{E} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${show(dEJ)}} ${approx(lam)} ${qty(lam, "m")}$，约 $${show(lam.div(nm), 3)}\\ \\mathrm{nm}$：属于${region["zh-CN"]}。

**检验。** 能级差越大，波长越短。✓`,
        ),
      }),
      figure,
    };
  },
};

/** lineCases are how hydrogen atoms get excited and what is counted: atoms in a level n, many or one, or ground-state atoms absorbing photons of an energy in eV. */
const lineCases: readonly (readonly ["many" | "one", number] | readonly ["absorb", string])[] = [
  ["many", 3],
  ["many", 4],
  ["one", 4],
  ["absorb", "12.09"],
  ["many", 5],
  ["absorb", "12.75"],
  ["one", 3],
  ["many", 6],
  ["absorb", "13.06"],
  ["one", 5],
  ["absorb", "10.2"],
  ["many", 2],
];

const spectralLines: KnowledgePointDef = {
  id: "counting-spectral-lines",
  title: t("Counting spectral lines", "谱线条数"),
  explanation: t(
    `Atoms in level $n$ can jump down to every lower level, directly or step by step. **Many** atoms together take every route, giving every pair of levels from $1$ to $n$ once:

$$N = C_n^2 = \\frac{n(n-1)}{2}.$$

**One** atom follows one route, giving at most $n - 1$ photons, one for each step down.

A ground-state atom absorbs a photon only if its energy matches a jump exactly: $12.09\\ \\mathrm{eV} = E_3 - E_1$ lifts it to $n = 3$, from where many atoms give $C_3^2 = 3$ lines.

{{figure 0}}

> **Watch out.** A photon that matches no jump is not absorbed at all, unless it has enough energy, $13.6\\ \\mathrm{eV}$ or more, to ionize.`,
    `处于能级 $n$ 的原子可以直接或逐级跃迁到任何较低能级。**一群**原子会经历所有可能的跃迁，$1$ 到 $n$ 之间每两个能级各对应一条谱线：

$$N = C_n^2 = \\frac{n(n-1)}{2}.$$

**一个**原子只走一条路径，最多辐射 $n - 1$ 个光子，每次向下跃迁一级。

基态原子只吸收能量恰好等于某两能级之差的光子：$12.09\\ \\mathrm{eV} = E_3 - E_1$ 使它跃迁到 $n = 3$，一群这样的原子可辐射 $C_3^2 = 3$ 条谱线。

{{figure 0}}

> **注意。** 能量与任何能级差都不相等的光子不会被吸收，除非它的能量达到 $13.6\\ \\mathrm{eV}$ 以上，能使原子电离。`,
  ),
  figures: [
    {
      svg: energyLevels(hydrogenLevels(5), [
        { from: 3, to: 2 },
        { from: 3, to: 1 },
        { from: 2, to: 1 },
      ]),
      alt: t(
        "The energy levels of hydrogen with the three jumps from n = 3: to n = 2, to n = 1, and from n = 2 to n = 1.",
        "氢原子能级图，标出从 n = 3 出发的三种跃迁：3 → 2、3 → 1、2 → 1。",
      ),
    },
  ],
  generate(rng) {
    const kase = rng.cycle(lineCases);
    const absorbLevels: Readonly<Record<string, number>> = { "10.2": 2, "12.09": 3, "12.75": 4, "13.06": 5 };
    const n = kase[0] === "absorb" ? (absorbLevels[kase[1]] ?? 3) : kase[1];
    const many = (n * (n - 1)) / 2;
    if (kase[0] === "one")
      return quantityProblem({
        prompt: t(
          `A single hydrogen atom is in the level $n = ${n}$. At most how many different photons can it give out as it returns to the ground state?`,
          `一个氢原子处于 $n = ${n}$ 的能级。它回到基态的过程中，最多能辐射几种不同频率的光子？`,
        ),
        answer: Q.of(n - 1),
        unit: "",
        mistakes: [
          {
            value: Q.of(many),
            why: t(
              "$C_n^2$ counts all the routes of many atoms; one atom follows one route.",
              "$C_n^2$ 是一群原子所有跃迁的数目；一个原子只走一条路径。",
            ),
          },
        ],
        solution: t(
          `One atom takes a single route down. It gives the most photons by stepping down one level at a time: $${Array.from({ length: n }, (_, i) => n - i).join(" \\to ")}$.

That is $${n - 1}$ jumps, so at most $${n - 1}$ photons.

**Check.** Many atoms in $n = ${n}$ together would give $C_${n}^2 = ${many}$ lines. ✓`,
          `一个原子只走一条路径。逐级向下跃迁时辐射的光子最多：$${Array.from({ length: n }, (_, i) => n - i).join(" \\to ")}$。

共 $${n - 1}$ 次跃迁，最多 $${n - 1}$ 种光子。

**检验。** 一群处于 $n = ${n}$ 的原子共可辐射 $C_${n}^2 = ${many}$ 条谱线。✓`,
        ),
      });
    if (kase[0] === "absorb")
      return quantityProblem({
        prompt: t(
          `Hydrogen atoms in the ground state are lit by photons of $${kase[1]}\\ \\mathrm{eV}$. How many different spectral lines can the gas then give out? (The levels are $E_n = \\frac{-13.6\\ \\mathrm{eV}}{n^2}$.)`,
          `用能量为 $${kase[1]}\\ \\mathrm{eV}$ 的光子照射一群处于基态的氢原子。这群氢原子能辐射几种不同频率的光？（能级 $E_n = \\frac{-13.6\\ \\mathrm{eV}}{n^2}$。）`,
        ),
        answer: Q.of(many),
        unit: "",
        mistakes: [
          { value: Q.of(n - 1), why: t("Many atoms take every route, not just one.", "一群原子会经历所有可能的跃迁，不只一条路径。") },
          { value: Q.of(n), why: t("Count the pairs of levels, $C_n^2$.", "要数能级两两组合的数目 $C_n^2$。") },
        ],
        solution: t(
          `The photon is absorbed only if it matches a jump: $E_1 + ${kase[1]} = -13.6 + ${kase[1]} ${approx(p("-13.6").add(p(kase[1])), 3)} ${show(p("-13.6").add(p(kase[1])), 3)}\\ \\mathrm{eV} \\approx E_${n}$, so the atoms reach $n = ${n}$.

From there many atoms give $C_${n}^2 = \\frac{${n} \\times ${n - 1}}{2} = ${many}$ lines.

**Check.** Each pair of the levels $1$ to $${n}$ gives one line. ✓`,
          `光子能量必须恰好等于能级差才能被吸收：$E_1 + ${kase[1]} = -13.6 + ${kase[1]} ${approx(p("-13.6").add(p(kase[1])), 3)} ${show(p("-13.6").add(p(kase[1])), 3)}\\ \\mathrm{eV} \\approx E_${n}$，原子跃迁到 $n = ${n}$。

一群这样的原子可辐射 $C_${n}^2 = \\frac{${n} \\times ${n - 1}}{2} = ${many}$ 种光。

**检验。** 能级 $1$ 到 $${n}$ 中每两个能级对应一条谱线。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A gas of hydrogen atoms is in the level $n = ${n}$. How many different spectral lines can it give out as the atoms return to the ground state?`,
        `一群氢原子处于 $n = ${n}$ 的能级。它们回到基态的过程中，能辐射几种不同频率的光？`,
      ),
      answer: Q.of(many),
      unit: "",
      mistakes: [
        ...(n > 2
          ? [
              {
                value: Q.of(n - 1),
                why: t("That is for one atom; many atoms take every route.", "那是一个原子的情况；一群原子会经历所有跃迁。"),
              },
            ]
          : []),
        { value: Q.of(n * (n - 1)), why: t("Each pair of levels gives one line: divide by 2.", "每两个能级只对应一条谱线：要除以 2。") },
      ],
      solution: t(
        `Many atoms take every possible route down, so each pair of the levels $1, \\ldots, ${n}$ gives one line.

$$N = C_${n}^2 = \\frac{${n} \\times ${n - 1}}{2} = ${many}.$$

**Check.** From $n = 3$ the lines are $3 \\to 2$, $3 \\to 1$ and $2 \\to 1$: $C_3^2 = 3$. ✓`,
        `一群原子会经历所有可能的跃迁，能级 $1, \\ldots, ${n}$ 中每两个能级对应一条谱线。

$$N = C_${n}^2 = \\frac{${n} \\times ${n - 1}}{2} = ${many}.$$

**检验。** 从 $n = 3$ 出发的谱线是 $3 \\to 2$、$3 \\to 1$、$2 \\to 1$：$C_3^2 = 3$。✓`,
      ),
    });
  },
};

/** bohrModel teaches hydrogen's energy levels, photons from transitions and counting spectral lines. */
export const bohrModel: TopicDef = {
  id: "bohr-model",
  title: t("Line Spectra and the Bohr Model", "原子光谱与玻尔模型"),
  summary: t(
    "Use E_n = E₁/n² for hydrogen, find the photon of a transition from hν = E_m − E_n, and count the spectral lines of excited atoms.",
    "使用氢原子能级 E_n = E₁/n²，由 hν = E_m − E_n 求跃迁辐射的光子，计算受激原子的谱线条数。",
  ),
  strand: "modern",
  prerequisites: ["models-of-the-atom", "blackbody-radiation-and-energy-quanta"],
  encompasses: [],
  intro: t(
    `Pass the light of glowing hydrogen through a prism and you see not a rainbow but four thin coloured lines. Every element has its own lines, which is how we know what distant stars are made of.

In 1913 Niels Bohr explained hydrogen's lines: its electron may only sit on certain levels, and each line is a jump between two of them.

In this lesson we use hydrogen's energy levels.`,
    `让炽热的氢气发出的光通过棱镜，看到的不是彩虹，而是四条细细的彩色亮线。每种元素都有自己的谱线，我们正是这样知道遥远恒星的成分的。

1913 年玻尔解释了氢的谱线：电子只能处在某些能级上，每条谱线对应两个能级之间的一次跃迁。

这节课使用氢原子的能级。`,
  ),
  knowledgePoints: [energyLevelsKp, transitions, spectralLines],
};

// ---------------------------------------------------------------- radioactivity

/** nuc writes a nuclide as LaTeX, such as ²³⁸₉₂U. */
const nuc = (A: number, Z: number, X: string) => `{}^{${A}}_{${Z}}\\mathrm{${X}}`;
/** he is an α particle, and el an electron, as LaTeX. */
const he = nuc(4, 2, "He");
const el = "{}^{0}_{-1}\\mathrm{e}";

const rayFacts: readonly Fact[] = [
  fact(
    ["What are α rays?", "α 射线是什么？"],
    ["Streams of helium nuclei", "氦原子核流"],
    [
      ["Streams of electrons", "电子流"],
      ["Electromagnetic waves", "电磁波"],
      ["Streams of neutrons", "中子流"],
    ],
    ["An α particle is ⁴₂He, two protons and two neutrons, with charge +2e.", "α 粒子就是 ⁴₂He，由两个质子和两个中子组成，带电荷量 +2e。"],
  ),
  fact(
    ["What are β rays?", "β 射线是什么？"],
    ["Streams of fast electrons", "高速电子流"],
    [
      ["Streams of helium nuclei", "氦原子核流"],
      ["Electromagnetic waves", "电磁波"],
      ["Streams of protons", "质子流"],
    ],
    [
      "β particles are electrons, ⁰₋₁e, made when a neutron in the nucleus turns into a proton; they move at up to 0.99c.",
      "β 粒子是电子 ⁰₋₁e，由原子核中的中子转变为质子时产生，速度可达 0.99c。",
    ],
  ),
  fact(
    ["What are γ rays?", "γ 射线是什么？"],
    ["Electromagnetic waves of very short wavelength", "波长很短的电磁波"],
    [
      ["Streams of electrons", "电子流"],
      ["Streams of helium nuclei", "氦原子核流"],
      ["Streams of neutrons", "中子流"],
    ],
    [
      "γ rays are high-energy photons, given out when a nucleus drops from an excited state; they carry no charge.",
      "γ 射线是高能光子，原子核从激发态跃迁时放出，不带电。",
    ],
  ),
  fact(
    ["Which of the three rays is the most strongly ionizing?", "三种射线中，哪种电离作用最强？"],
    ["α rays", "α 射线"],
    [
      ["β rays", "β 射线"],
      ["γ rays", "γ 射线"],
      ["All are the same", "一样强"],
    ],
    [
      "α particles are heavy and doubly charged, so they knock electrons out of many atoms along a short path.",
      "α 粒子质量大、电荷多，在很短的路径上就能使大量原子电离。",
    ],
  ),
  fact(
    ["Which of the three rays is the most penetrating?", "三种射线中，哪种穿透本领最强？"],
    ["γ rays", "γ 射线"],
    [
      ["α rays", "α 射线"],
      ["β rays", "β 射线"],
      ["All are the same", "一样强"],
    ],
    [
      "γ rays pass through several centimetres of lead; β rays are stopped by a few millimetres of aluminium; α rays by a sheet of paper.",
      "γ 射线能穿透几厘米厚的铅板；β 射线能被几毫米厚的铝板挡住；α 射线一张纸就能挡住。",
    ],
  ),
  fact(
    ["Which ray can be stopped by a sheet of paper?", "哪种射线用一张纸就能挡住？"],
    ["α rays", "α 射线"],
    [
      ["β rays", "β 射线"],
      ["γ rays", "γ 射线"],
      ["None of them", "都不能"],
    ],
    [
      "α particles lose their energy quickly by ionizing; their range in air is only a few centimetres.",
      "α 粒子电离作用强，能量损失快，在空气中只能前进几厘米。",
    ],
  ),
  fact(
    ["Which ray is not deflected by electric or magnetic fields?", "哪种射线在电场和磁场中都不偏转？"],
    ["γ rays", "γ 射线"],
    [
      ["α rays", "α 射线"],
      ["β rays", "β 射线"],
      ["All are deflected", "都会偏转"],
    ],
    ["γ rays are uncharged photons, so neither field exerts a force on them.", "γ 射线是不带电的光子，电场和磁场对它都没有作用力。"],
  ),
  fact(
    ["Who discovered natural radioactivity, in uranium salts?", "谁在铀盐中发现了天然放射现象？"],
    ["Becquerel", "贝克勒尔"],
    [
      ["Marie Curie", "居里夫人"],
      ["Rutherford", "卢瑟福"],
      ["Röntgen", "伦琴"],
    ],
    [
      "In 1896 Becquerel found that uranium salts fogged photographic plates in the dark; the Curies then discovered polonium and radium.",
      "1896 年贝克勒尔发现铀盐能在黑暗中使照相底片感光；居里夫妇随后发现了钋和镭。",
    ],
  ),
  fact(
    ["What did the discovery of radioactivity show about the nucleus?", "天然放射现象说明原子核怎样？"],
    ["It has an inner structure", "原子核具有复杂的内部结构"],
    [
      ["It cannot change", "原子核不能变化"],
      ["It is made of electrons", "原子核由电子组成"],
      ["It is empty", "原子核是空的"],
    ],
    [
      "Rays come out of the nucleus itself, and the element changes: the nucleus is built of smaller parts.",
      "射线从原子核内部放出，元素也随之改变：原子核由更小的部分组成。",
    ],
  ),
  fact(
    [
      "Heating a radioactive substance or combining it into a compound changes its radiation how?",
      "加热放射性物质或把它变成化合物，其放射性怎样变化？",
    ],
    ["Not at all", "不变"],
    [
      ["It increases", "增强"],
      ["It decreases", "减弱"],
      ["It stops", "消失"],
    ],
    [
      "Radioactivity comes from the nucleus, which heat and chemistry, acting on the electrons, do not reach.",
      "放射性来自原子核，加热和化学变化只影响核外电子，影响不到原子核。",
    ],
  ),
  fact(
    ["Which ray is the fastest?", "哪种射线的速度最大？"],
    ["γ rays, at the speed of light", "γ 射线，速度为光速"],
    [
      ["α rays", "α 射线"],
      ["β rays", "β 射线"],
      ["All move at the same speed", "速度相同"],
    ],
    [
      "α particles move at about 0.1c, β particles up to 0.99c, and γ rays, being light, at c.",
      "α 粒子速度约 0.1c，β 粒子可达 0.99c，γ 射线是光，速度为 c。",
    ],
  ),
];

const threeRays: KnowledgePointDef = {
  id: "alpha-beta-and-gamma-rays",
  title: t("α, β and γ rays", "α、β、γ 三种射线"),
  explanation: t(
    `In 1896 **Becquerel** found that uranium gives out invisible rays all by itself: **radioactivity**. The rays come from the **nucleus**, so heat and chemistry do not change them. There are three kinds:

| ray | what it is | charge | speed | ionizing | penetrating |
| :--- | :--- | :--- | :--- | :--- | :--- |
| α | helium nuclei $${he}$ | $+2e$ | about $0.1c$ | strongest | weakest: stopped by paper |
| β | electrons $${el}$ | $-e$ | up to $0.99c$ | medium | a few mm of aluminium |
| γ | photons | $0$ | $c$ | weakest | strongest: cm of lead |

> **Watch out.** The more strongly a ray ionizes, the faster it loses energy, and the less it penetrates.`,
    `1896 年，**贝克勒尔**发现铀能自发地放出看不见的射线：这就是**放射性**。射线来自**原子核**，所以加热和化学变化都不能改变它。射线有三种：

| 射线 | 本质 | 电荷 | 速度 | 电离作用 | 穿透本领 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| α | 氦原子核 $${he}$ | $+2e$ | 约 $0.1c$ | 最强 | 最弱：一张纸可挡住 |
| β | 电子 $${el}$ | $-e$ | 可达 $0.99c$ | 较弱 | 几毫米厚的铝板 |
| γ | 光子 | $0$ | $c$ | 最弱 | 最强：几厘米厚的铅板 |

> **注意。** 电离作用越强，能量损失越快，穿透本领越弱。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(rayFacts),
      t("α: helium nuclei, ionize most; β: electrons; γ: photons, penetrate most.", "α：氦核，电离最强；β：电子；γ：光子，穿透最强。"),
    );
  },
};

/** rayFieldCases are a field and the ray asked about; the numbering of the tracks changes with each case. */
const rayFieldCases: readonly (readonly [RayField, 0 | 1 | 2])[] = [
  ["in", 0],
  ["right", 1],
  ["out", 2],
  ["left", 0],
  ["in", 1],
  ["right", 2],
  ["out", 0],
  ["left", 1],
  ["in", 2],
  ["right", 0],
  ["out", 1],
  ["left", 2],
];
/** numberings are the six ways to number the α, β and γ tracks. */
const numberings: readonly (readonly [string, string, string])[] = [
  ["1", "2", "3"],
  ["2", "3", "1"],
  ["3", "1", "2"],
  ["1", "3", "2"],
  ["3", "2", "1"],
  ["2", "1", "3"],
];

const raysInFields: KnowledgePointDef = {
  id: "rays-in-fields",
  title: t("The three rays in electric and magnetic fields", "三种射线在电场和磁场中的偏转"),
  explanation: t(
    `Rays from a source pass through a field:

- **γ** rays carry no charge and go straight on;
- **α** (positive) and **β** (negative) bend **opposite ways**;
- **β** bends **more**: it is about 7300 times lighter than α, which outweighs its higher speed and smaller charge.

In a magnetic field, find the force on the positive α particle by the left-hand rule (or $\\vec F = q\\vec v \\times \\vec B$); in an electric field, α is pushed along the field and β against it.

{{figure 0}}

Here the field points into the page and the rays move up: the force on α points left.

> **Watch out.** β particles are negative, so the left-hand rule gives the opposite of their force.`,
    `放射源的射线进入电场或磁场：

- **γ** 射线不带电，不偏转；
- **α**（带正电）和 **β**（带负电）向**相反**方向偏转；
- **β** 偏转**更明显**：它的质量约为 α 的 1/7300，这比它速度大、电荷少的影响大得多。

在磁场中，用左手定则（或 $\\vec F = q\\vec v \\times \\vec B$）判断带正电的 α 粒子的受力；在电场中，α 粒子顺着电场方向受力，β 粒子逆着电场方向受力。

{{figure 0}}

图中磁场垂直纸面向里，射线向上运动：α 粒子受力向左。

> **注意。** β 粒子带负电，用左手定则判断后要取相反方向。`,
  ),
  figures: [
    {
      svg: decayTracks("in"),
      alt: t(
        "A source in a lead block sends rays upward into a magnetic field pointing into the page: α bends gently left, β bends sharply right, γ goes straight.",
        "铅盒中的放射源向上射出射线，进入垂直纸面向里的磁场：α 向左轻微偏转，β 向右明显偏转，γ 不偏转。",
      ),
    },
  ],
  generate(rng) {
    const kase = rng.cycle(rayFieldCases);
    const [field, ask] = kase;
    const names = numberings[rayFieldCases.indexOf(kase) % numberings.length] ?? ["1", "2", "3"];
    const ray = (["α", "β", "γ"] as const)[ask];
    const fieldText: Record<RayField, Text> = {
      in: t("a magnetic field pointing into the page", "垂直纸面向里的磁场"),
      out: t("a magnetic field pointing out of the page", "垂直纸面向外的磁场"),
      right: t("an electric field pointing to the right", "水平向右的电场"),
      left: t("an electric field pointing to the left", "水平向左的电场"),
    };
    const alphaLeft = field === "in" || field === "left";
    const magnetic = field === "in" || field === "out";
    const reason = magnetic
      ? t(
          `By the left-hand rule, with the field ${field === "in" ? "into" : "out of"} the page and the rays moving up, the force on the positive α particles points ${alphaLeft ? "left" : "right"}; the negative β particles are pushed ${alphaLeft ? "right" : "left"}.`,
          `由左手定则，磁场${field === "in" ? "向里" : "向外"}、射线向上运动，带正电的 α 粒子受力向${alphaLeft ? "左" : "右"}；带负电的 β 粒子受力向${alphaLeft ? "右" : "左"}。`,
        )
      : t(
          `The positive α particles are pushed along the field, to the ${alphaLeft ? "left" : "right"}; the negative β particles against it, to the ${alphaLeft ? "right" : "left"}.`,
          `带正电的 α 粒子顺着电场方向受力，向${alphaLeft ? "左" : "右"}；带负电的 β 粒子逆着电场方向受力，向${alphaLeft ? "右" : "左"}。`,
        );
    const label = (k: number) => names[k] ?? "";
    const tracks = [0, 1, 2].map((k) => t(`Track ${label(k)}`, `径迹 ${label(k)}`));
    const problem = choiceProblem(rng, {
      prompt: t(
        `Rays from a radioactive source pass through ${fieldText[field].en}, making the three tracks numbered in the figure. Which track is the ${ray} ray?`,
        `放射源放出的射线通过${fieldText[field]["zh-CN"]}，形成图中编号的三条径迹。哪条是 ${ray} 射线？`,
      ),
      correct: tracks[ask] ?? t("", ""),
      wrong: [0, 1, 2]
        .filter((k) => k !== ask)
        .map((k) => ({
          text: tracks[k] ?? t("", ""),
          why: t(
            `Track ${label(k)} is the ${["α", "β", "γ"][k]} ray: ${k === 2 ? "it goes straight, uncharged" : k === 1 ? "it bends most" : "it bends gently"}.`,
            `径迹 ${label(k)} 是 ${["α", "β", "γ"][k]} 射线：${k === 2 ? "不带电，不偏转" : k === 1 ? "偏转最明显" : "偏转较小"}。`,
          ),
        })),
      order: [...tracks].sort((a, b) => a.en.localeCompare(b.en)),
      solution: t(
        `${reason.en} The γ rays, uncharged, go straight on, and β bends far more than α.

So track ${label(0)} is α, track ${label(1)} is β and track ${label(2)} is γ: the answer is **track ${label(ask)}**.

**Check.** The track that bends most must be β, and it curves the opposite way to α. ✓`,
        `${reason["zh-CN"]}γ 射线不带电，不偏转；β 偏转比 α 明显得多。

所以径迹 ${label(0)} 是 α，径迹 ${label(1)} 是 β，径迹 ${label(2)} 是 γ：答案是**径迹 ${label(ask)}**。

**检验。** 偏转最明显的一定是 β，且与 α 的偏转方向相反。✓`,
      ),
    });
    return {
      ...problem,
      figure: {
        svg: decayTracks(field, names),
        alt: t(
          `Three tracks numbered ${names.join(", ")} from a source in ${fieldText[field].en}: one goes straight, one bends gently to one side, one bends sharply to the other.`,
          `放射源在${fieldText[field]["zh-CN"]}中的三条径迹，编号为 ${names.join("、")}：一条不偏转，一条向一侧轻微偏转，一条向另一侧明显偏转。`,
        ),
      },
    };
  },
};

/** Nuclide is a nucleus by symbol, mass number and charge number, with its name. */
interface Nuclide {
  readonly X: string;
  readonly A: number;
  readonly Z: number;
  readonly name: Text;
}
const nuclide = (X: string, A: number, Z: number, en: string, zh: string): Nuclide => ({ X, A, Z, name: t(en, zh) });

/** compositionCases are a nuclide and what is asked: protons, neutrons, nucleons, or the charge of the nucleus. */
const compositionCases: readonly (readonly [Nuclide, "p" | "n" | "A" | "q"])[] = [
  [nuclide("U", 238, 92, "uranium-238", "铀 238"), "n"],
  [nuclide("C", 14, 6, "carbon-14", "碳 14"), "n"],
  [nuclide("Ra", 226, 88, "radium-226", "镭 226"), "p"],
  [nuclide("Co", 60, 27, "cobalt-60", "钴 60"), "A"],
  [nuclide("U", 235, 92, "uranium-235", "铀 235"), "n"],
  [nuclide("Pb", 206, 82, "lead-206", "铅 206"), "n"],
  [nuclide("I", 131, 53, "iodine-131", "碘 131"), "q"],
  [nuclide("Th", 234, 90, "thorium-234", "钍 234"), "n"],
  [nuclide("Sr", 90, 38, "strontium-90", "锶 90"), "p"],
  [nuclide("Po", 210, 84, "polonium-210", "钋 210"), "n"],
  [nuclide("Rn", 222, 86, "radon-222", "氡 222"), "A"],
  [nuclide("Cs", 137, 55, "caesium-137", "铯 137"), "n"],
];

const nuclearComposition: KnowledgePointDef = {
  id: "composition-of-a-nucleus",
  title: t("Protons and neutrons in a nucleus", "原子核的组成"),
  explanation: t(
    `A nucleus is made of **protons** (charge $+e$) and **neutrons** (no charge), together called **nucleons**. Rutherford found the proton in 1919, Chadwick the neutron in 1932. A nucleus is written $${"{}^{A}_{Z}\\mathrm{X}"}$:

- the **charge number** $Z$ is the number of protons, which fixes the element; the nucleus's charge is $Ze$;
- the **mass number** $A$ is the number of nucleons;
- the number of neutrons is $N = A - Z$.

So $${nuc(238, 92, "U")}$ has 92 protons and $238 - 92 = 146$ neutrons. **Isotopes** have the same $Z$ but different $A$, such as $${nuc(235, 92, "U")}$ and $${nuc(238, 92, "U")}$.

> **Watch out.** The top number counts all the nucleons, not just the neutrons.`,
    `原子核由**质子**（电荷量 $+e$）和**中子**（不带电）组成，二者统称**核子**。卢瑟福于 1919 年发现质子，查德威克于 1932 年发现中子。原子核记作 $${"{}^{A}_{Z}\\mathrm{X}"}$：

- **电荷数** $Z$ 等于质子数，决定元素种类，原子核的电荷量为 $Ze$；
- **质量数** $A$ 等于核子数；
- 中子数 $N = A - Z$。

所以 $${nuc(238, 92, "U")}$ 有 92 个质子，$238 - 92 = 146$ 个中子。质子数相同而中子数不同的原子核互称**同位素**，例如 $${nuc(235, 92, "U")}$ 和 $${nuc(238, 92, "U")}$。

> **注意。** 左上角的数是核子总数，不只是中子数。`,
  ),
  generate(rng) {
    const [x, ask] = rng.cycle(compositionCases);
    const sym = nuc(x.A, x.Z, x.X);
    const N = x.A - x.Z;
    if (ask === "q") {
      const q = e.mul(Q.of(x.Z));
      return quantityProblem({
        prompt: t(
          `What is the charge of the nucleus $${sym}$ of ${x.name.en}? (Take $e = ${eTex}$.)`,
          `${x.name["zh-CN"]}的原子核 $${sym}$ 带电荷量是多少？（取 $e = ${eTex}$。）`,
        ),
        answer: q,
        unit: "C",
        mistakes: [
          { value: e.mul(Q.of(x.A)), why: t("Only the protons are charged: use $Z$, not $A$.", "只有质子带电：用 $Z$，不是 $A$。") },
        ],
        solution: t(
          `The nucleus has $Z = ${x.Z}$ protons, each of charge $e$; neutrons carry none.

$$q = Ze = ${x.Z} \\times 1.6 \\times 10^{-19} ${approx(q)} ${qty(q, "C")}.$$

**Check.** The atom's ${x.Z} electrons carry the same charge, negative, so the atom is neutral. ✓`,
          `原子核有 $Z = ${x.Z}$ 个质子，每个带电荷量 $e$；中子不带电。

$$q = Ze = ${x.Z} \\times 1.6 \\times 10^{-19} ${approx(q)} ${qty(q, "C")}.$$

**检验。** 原子的 ${x.Z} 个电子带等量负电，原子呈电中性。✓`,
        ),
      });
    }
    const what: Record<"p" | "n" | "A", [Text, number]> = {
      p: [t("protons", "质子"), x.Z],
      n: [t("neutrons", "中子"), N],
      A: [t("nucleons", "核子"), x.A],
    };
    const [label, value] = what[ask];
    return quantityProblem({
      prompt: t(
        `How many ${label.en} are there in the nucleus $${sym}$ of ${x.name.en}?`,
        `${x.name["zh-CN"]}的原子核 $${sym}$ 中有多少个${label["zh-CN"]}？`,
      ),
      answer: Q.of(value),
      unit: "",
      mistakes: [
        ...(ask !== "A"
          ? [{ value: Q.of(x.A), why: t("$A$ counts all the nucleons, protons and neutrons together.", "$A$ 是质子和中子的总数。") }]
          : []),
        ...(ask === "n"
          ? [{ value: Q.of(x.Z), why: t("$Z$ is the number of protons; neutrons are $A - Z$.", "$Z$ 是质子数；中子数是 $A - Z$。") }]
          : []),
        ...(ask === "p" ? [{ value: Q.of(N), why: t("That is the neutrons; protons are $Z$.", "这是中子数；质子数是 $Z$。") }] : []),
        ...(ask === "A"
          ? [{ value: Q.of(N), why: t("Nucleons are protons and neutrons together: $A$.", "核子包括质子和中子：$A$。") }]
          : []),
      ],
      solution: t(
        `In $${sym}$ the charge number is $Z = ${x.Z}$, the number of protons, and the mass number is $A = ${x.A}$, the number of nucleons.

${ask === "n" ? `Neutrons: $N = A - Z = ${x.A} - ${x.Z} = ${N}$.` : ask === "p" ? `Protons: $Z = ${x.Z}$.` : `Nucleons: $A = ${x.A}$.`}

**Check.** $${x.Z}$ protons $+ ${N}$ neutrons $= ${x.A}$ nucleons. ✓`,
        `在 $${sym}$ 中，电荷数 $Z = ${x.Z}$ 即质子数，质量数 $A = ${x.A}$ 即核子数。

${ask === "n" ? `中子数 $N = A - Z = ${x.A} - ${x.Z} = ${N}$。` : ask === "p" ? `质子数 $Z = ${x.Z}$。` : `核子数 $A = ${x.A}$。`}

**检验。** $${x.Z}$ 个质子 $+ ${N}$ 个中子 $= ${x.A}$ 个核子。✓`,
      ),
    });
  },
};

/** radioactivity teaches the three rays, their paths in fields, and the make-up of a nucleus. */
export const radioactivity: TopicDef = {
  id: "radioactivity",
  title: t("Radioactivity and the Nucleus", "天然放射现象与原子核的组成"),
  summary: t(
    "Describe α, β and γ rays, tell them apart by their paths in electric and magnetic fields, and count the protons and neutrons of a nucleus.",
    "描述 α、β、γ 三种射线，根据在电场和磁场中的偏转区分它们，计算原子核中的质子数和中子数。",
  ),
  strand: "modern",
  prerequisites: ["models-of-the-atom", "lorentz-force"],
  encompasses: [],
  intro: t(
    `In 1896 Henri Becquerel left uranium salts on a wrapped photographic plate in a drawer. When he developed it, the plate was fogged: uranium gives out rays all by itself.

Marie and Pierre Curie went on to find radium, a million times more active. Rutherford sorted the rays into three kinds by how they bend in a magnet.

In this lesson we meet α, β and γ rays, and the protons and neutrons of the nucleus.`,
    `1896 年，贝克勒尔把铀盐和包好的照相底片一起放在抽屉里。冲洗底片时，他发现底片感光了：铀能自发地放出射线。

居里夫妇随后发现了放射性强百万倍的镭。卢瑟福根据射线在磁场中的偏转，把它们分成三种。

这节课认识 α、β、γ 射线，以及组成原子核的质子和中子。`,
  ),
  knowledgePoints: [threeRays, raysInFields, nuclearComposition],
};

// ---------------------------------------------------------------- nuclear decay

/** Decay is a decay by kind, from a parent to a daughter. */
interface Decay {
  readonly kind: "alpha" | "beta";
  readonly from: readonly [number, number, string];
  readonly to: readonly [number, number, string];
}
const alpha = (A: number, Z: number, X: string, Y: string): Decay => ({ kind: "alpha", from: [A, Z, X], to: [A - 4, Z - 2, Y] });
const beta = (A: number, Z: number, X: string, Y: string): Decay => ({ kind: "beta", from: [A, Z, X], to: [A, Z + 1, Y] });

/** equationCases are a decay and whether the mass number of the daughter is asked (else its charge number). */
const decayEquationCases: readonly (readonly [Decay, boolean])[] = [
  [alpha(238, 92, "U", "Th"), true],
  [beta(234, 90, "Th", "Pa"), false],
  [alpha(226, 88, "Ra", "Rn"), false],
  [beta(14, 6, "C", "N"), false],
  [alpha(210, 84, "Po", "Pb"), true],
  [beta(210, 83, "Bi", "Po"), true],
  [beta(60, 27, "Co", "Ni"), false],
  [alpha(222, 86, "Rn", "Po"), true],
  [alpha(239, 94, "Pu", "U"), false],
  [beta(90, 38, "Sr", "Y"), true],
  [alpha(241, 95, "Am", "Np"), true],
  [beta(131, 53, "I", "Xe"), false],
];

const decayEquations: KnowledgePointDef = {
  id: "decay-equations",
  title: t("Writing decay equations", "衰变方程"),
  explanation: t(
    `A nucleus that gives out an α or β particle becomes a new nucleus: it **decays**. In every decay the **mass number** and the **charge number** are conserved: their totals are the same on both sides.

- **α decay** takes away $${he}$: $A$ falls by 4, $Z$ by 2, e.g. $${nuc(238, 92, "U")} \\to ${nuc(234, 90, "Th")} + ${he}$;
- **β decay** gives out $${el}$, as a neutron turns into a proton: $A$ is unchanged, $Z$ rises by 1, e.g. $${nuc(234, 90, "Th")} \\to ${nuc(234, 91, "Pa")} + ${el}$;
- **γ rays** go with either, changing neither number.

> **Watch out.** Decay equations use an arrow, not an equals sign, and both conservation laws must hold.`,
    `原子核放出 α 粒子或 β 粒子后变成新的原子核，这叫**衰变**。衰变中**质量数**和**电荷数**都守恒：方程两边的总数相等。

- **α 衰变**放出 $${he}$：$A$ 减少 4，$Z$ 减少 2，例如 $${nuc(238, 92, "U")} \\to ${nuc(234, 90, "Th")} + ${he}$；
- **β 衰变**放出 $${el}$，是核内一个中子转变为质子：$A$ 不变，$Z$ 增加 1，例如 $${nuc(234, 90, "Th")} \\to ${nuc(234, 91, "Pa")} + ${el}$；
- **γ 射线**伴随 α 或 β 衰变放出，不改变 $A$ 和 $Z$。

> **注意。** 衰变方程用箭头，不用等号；质量数和电荷数都要守恒。`,
  ),
  generate(rng) {
    const [d, askA] = rng.cycle(decayEquationCases);
    const [A1, Z1, X] = d.from;
    const [A2, Z2, Y] = d.to;
    const isAlpha = d.kind === "alpha";
    const out = isAlpha ? he : el;
    const blank = askA ? `{}^{a}_{${Z2}}\\mathrm{${Y}}` : `{}^{${A2}}_{b}\\mathrm{${Y}}`;
    const letter = askA ? "a" : "b";
    const value = askA ? A2 : Z2;
    const kindText = isAlpha ? t("α decay", "α 衰变") : t("β decay", "β 衰变");
    return quantityProblem({
      prompt: t(
        `Complete the ${kindText.en}: $${nuc(A1, Z1, X)} \\to ${blank} + ${out}$. What is $${letter}$?`,
        `补全${kindText["zh-CN"]}方程：$${nuc(A1, Z1, X)} \\to ${blank} + ${out}$。$${letter}$ 等于多少？`,
      ),
      answer: Q.of(value),
      unit: "",
      mistakes: askA
        ? [
            isAlpha
              ? { value: Q.of(A1 - 2), why: t("An α particle takes away 4 nucleons, not 2.", "α 粒子带走 4 个核子，不是 2 个。") }
              : { value: Q.of(A1 - 1), why: t("An electron has mass number 0: $A$ does not change.", "电子的质量数为 0：$A$ 不变。") },
            { value: Q.of(A1), why: t("Subtract the α particle's 4.", "要减去 α 粒子的 4。") },
          ].filter((m) => !m.value.eq(Q.of(value)))
        : [
            isAlpha
              ? { value: Q.of(Z1 - 4), why: t("An α particle has charge number 2.", "α 粒子的电荷数是 2。") }
              : {
                  value: Q.of(Z1 - 1),
                  why: t(
                    "The electron has charge number −1, so the daughter has one more: $Z_1 = Z_2 + (-1)$.",
                    "电子的电荷数为 −1，子核的电荷数要多 1：$Z_1 = Z_2 + (-1)$。",
                  ),
                },
            { value: Q.of(Z1), why: t("The charge number changes in this decay.", "这种衰变中电荷数会改变。") },
          ],
      solution: t(
        `Mass number and charge number are both conserved. ${askA ? `Mass numbers: $${A1} = a + ${isAlpha ? 4 : 0}$, so $a = ${A2}$.` : `Charge numbers: $${Z1} = b + (${isAlpha ? 2 : -1})$, so $b = ${Z2}$.`}

The equation is $${nuc(A1, Z1, X)} \\to ${nuc(A2, Z2, Y)} + ${out}$.

**Check.** ${askA ? `Charge numbers: $${Z1} = ${Z2} + (${isAlpha ? 2 : -1})$ ✓` : `Mass numbers: $${A1} = ${A2} + ${isAlpha ? 4 : 0}$ ✓`}`,
        `质量数和电荷数都守恒。${askA ? `质量数：$${A1} = a + ${isAlpha ? 4 : 0}$，所以 $a = ${A2}$。` : `电荷数：$${Z1} = b + (${isAlpha ? 2 : -1})$，所以 $b = ${Z2}$。`}

衰变方程为 $${nuc(A1, Z1, X)} \\to ${nuc(A2, Z2, Y)} + ${out}$。

**检验。** ${askA ? `电荷数：$${Z1} = ${Z2} + (${isAlpha ? 2 : -1})$ ✓` : `质量数：$${A1} = ${A2} + ${isAlpha ? 4 : 0}$ ✓`}`,
      ),
    });
  },
};

/** chainCases are a chain of decays, from one nuclide to another, and whether the α decays are counted (else the β decays). */
const chainCases: readonly (readonly [readonly [number, number, string], readonly [number, number, string], boolean])[] = [
  [[238, 92, "U"], [206, 82, "Pb"], true],
  [[232, 90, "Th"], [208, 82, "Pb"], false],
  [[235, 92, "U"], [207, 82, "Pb"], true],
  [[226, 88, "Ra"], [206, 82, "Pb"], false],
  [[237, 93, "Np"], [209, 83, "Bi"], true],
  [[222, 86, "Rn"], [210, 82, "Pb"], false],
  [[238, 92, "U"], [206, 82, "Pb"], false],
  [[234, 92, "U"], [206, 82, "Pb"], true],
  [[239, 94, "Pu"], [207, 82, "Pb"], false],
  [[232, 90, "Th"], [208, 82, "Pb"], true],
  [[226, 88, "Ra"], [206, 82, "Pb"], true],
  [[235, 92, "U"], [207, 82, "Pb"], false],
];

const countingDecays: KnowledgePointDef = {
  id: "counting-alpha-and-beta-decays",
  title: t("Counting the α and β decays of a chain", "确定 α 衰变和 β 衰变的次数"),
  explanation: t(
    `A heavy nucleus often decays many times, through a **chain**, to a stable one. To count the decays:

1. Only α decays change the mass number, each by 4: $n_\\alpha = \\frac{A_1 - A_2}{4}$.
2. The α decays lower $Z$ by $2n_\\alpha$; each β decay raises it by 1: $Z_2 = Z_1 - 2n_\\alpha + n_\\beta$, so $n_\\beta = Z_2 - Z_1 + 2n_\\alpha$.

From $${nuc(238, 92, "U")}$ to $${nuc(206, 82, "Pb")}$: $n_\\alpha = \\frac{238 - 206}{4} = 8$, and $n_\\beta = 82 - 92 + 16 = 6$.

> **Watch out.** Count the α decays first: they fix both $A$ and part of the change in $Z$.`,
    `重核往往经过一系列衰变，形成**衰变链**，最后变成稳定的核。确定衰变次数的方法：

1. 只有 α 衰变改变质量数，每次减少 4：$n_\\alpha = \\frac{A_1 - A_2}{4}$。
2. α 衰变使 $Z$ 减少 $2n_\\alpha$；每次 β 衰变使 $Z$ 增加 1：$Z_2 = Z_1 - 2n_\\alpha + n_\\beta$，所以 $n_\\beta = Z_2 - Z_1 + 2n_\\alpha$。

从 $${nuc(238, 92, "U")}$ 到 $${nuc(206, 82, "Pb")}$：$n_\\alpha = \\frac{238 - 206}{4} = 8$，$n_\\beta = 82 - 92 + 16 = 6$。

> **注意。** 先算 α 衰变次数：它决定质量数的变化，也决定电荷数变化的一部分。`,
  ),
  generate(rng) {
    const [[A1, Z1, X], [A2, Z2, Y], askAlpha] = rng.cycle(chainCases);
    const na = (A1 - A2) / 4;
    const nb = Z2 - Z1 + 2 * na;
    const [what, value] = askAlpha ? [t("α", "α"), na] : [t("β", "β"), nb];
    return quantityProblem({
      prompt: t(
        `$${nuc(A1, Z1, X)}$ decays through a chain of α and β decays to $${nuc(A2, Z2, Y)}$. How many ${what.en} decays are there?`,
        `$${nuc(A1, Z1, X)}$ 经过一系列 α 衰变和 β 衰变变成 $${nuc(A2, Z2, Y)}$。共经过几次 ${what["zh-CN"]} 衰变？`,
      ),
      answer: Q.of(value),
      unit: "",
      mistakes: askAlpha
        ? [{ value: Q.of(A1 - A2), why: t("Each α decay removes 4 nucleons: divide by 4.", "每次 α 衰变减少 4 个核子：要除以 4。") }]
        : [
            {
              value: Q.of(Z1 - Z2),
              why: t(
                "The α decays lower $Z$ by $2n_\\alpha$; the β decays make up the rest.",
                "α 衰变使 $Z$ 减少 $2n_\\alpha$；其余由 β 衰变补回。",
              ),
            },
            { value: Q.of(2 * na - (Z2 - Z1) + 2 * (Z2 - Z1)), why: t("Each β decay raises $Z$ by 1.", "每次 β 衰变使 $Z$ 增加 1。") },
          ].filter((m) => !m.value.eq(Q.of(nb))),
      solution: t(
        `Only α decays change the mass number: $n_\\alpha = \\frac{${A1} - ${A2}}{4} = ${na}$.

These lower the charge number by $2 \\times ${na} = ${2 * na}$, to $${Z1 - 2 * na}$; β decays raise it to $${Z2}$: $n_\\beta = ${Z2} - ${Z1 - 2 * na} = ${nb}$.

So there are ${askAlpha ? `**${na}** α decays (and ${nb} β decays)` : `**${nb}** β decays (and ${na} α decays)`}.

**Check.** $A$: $${A1} - 4 \\times ${na} = ${A2}$; $Z$: $${Z1} - 2 \\times ${na} + ${nb} = ${Z2}$. ✓`,
        `只有 α 衰变改变质量数：$n_\\alpha = \\frac{${A1} - ${A2}}{4} = ${na}$。

α 衰变使电荷数减少 $2 \\times ${na} = ${2 * na}$，变为 $${Z1 - 2 * na}$；β 衰变使它增加到 $${Z2}$：$n_\\beta = ${Z2} - ${Z1 - 2 * na} = ${nb}$。

所以共经过 ${askAlpha ? `**${na}** 次 α 衰变（以及 ${nb} 次 β 衰变）` : `**${nb}** 次 β 衰变（以及 ${na} 次 α 衰变）`}。

**检验。** 质量数：$${A1} - 4 \\times ${na} = ${A2}$；电荷数：$${Z1} - 2 \\times ${na} + ${nb} = ${Z2}$。✓`,
      ),
    });
  },
};

/** circleCases are a nucleus at rest that decays in a magnetic field, the ratio of the radii of the two tracks, and whether the parent's charge number is asked (else the daughter's). */
const circleCases: readonly (readonly ["alpha" | "beta", number, "in" | "out", boolean])[] = [
  ["alpha", 45, "in", true],
  ["beta", 7, "out", true],
  ["alpha", 43, "out", false],
  ["beta", 16, "in", true],
  ["alpha", 41, "in", true],
  ["beta", 28, "out", false],
  ["beta", 39, "in", true],
  ["alpha", 45, "out", false],
  ["beta", 7, "in", false],
  ["alpha", 43, "in", true],
  ["beta", 16, "out", false],
  ["alpha", 41, "out", false],
];

const decayInAField: KnowledgePointDef = {
  id: "decay-in-a-magnetic-field",
  title: t("A decay at rest in a magnetic field", "静止原子核在磁场中衰变"),
  explanation: t(
    `A nucleus at rest decays in a uniform magnetic field. By **conservation of momentum**, the particle and the new nucleus fly apart with **equal and opposite momenta**, so their circles touch at the point of the decay. Since $r = \\frac{mv}{qB} = \\frac{p}{qB}$ with the same $p$:

$$\\frac{r_1}{r_2} = \\frac{q_2}{q_1}:$$

the **small** circle belongs to the **new nucleus**, whose charge is large.

- **α decay**: both are positive and move opposite ways, so they bend opposite ways: two circles **touching from outside**.
- **β decay**: the electron is negative, so it bends the same way as the nucleus: one circle **inside** the other.

{{figure 0}}

With radii in the ratio $45 : 1$ in an α decay, the new nucleus has charge $45 \\times 2e = 90e$, and the parent had $Z = 92$.

> **Watch out.** The ratio of the radii gives the **new** nucleus's charge; add back the particle's charge for the parent.`,
    `静止的原子核在匀强磁场中衰变。由**动量守恒**，放出的粒子与新核的动量**大小相等、方向相反**，两条径迹圆在衰变处相切。由 $r = \\frac{mv}{qB} = \\frac{p}{qB}$，$p$ 相同：

$$\\frac{r_1}{r_2} = \\frac{q_2}{q_1}$$

**小圆**是电荷量大的**新核**的径迹。

- **α 衰变**：两者都带正电，运动方向相反，偏转方向相反：两圆**外切**。
- **β 衰变**：电子带负电，偏转方向与新核相同：两圆**内切**。

{{figure 0}}

α 衰变中两圆半径之比为 $45 : 1$，新核电荷量为 $45 \\times 2e = 90e$，原来的核 $Z = 92$。

> **注意。** 半径之比给出的是**新核**的电荷数，原来的核还要加上放出粒子的电荷数。`,
  ),
  figures: [
    {
      svg: decayCircles({ kind: "alpha", field: "in", ratio: 45 }),
      alt: t(
        "Two circular tracks touching from outside at the point P where a nucleus decayed: a large circle 1 and a small circle 2, in a magnetic field into the page.",
        "静止原子核在 P 点衰变后的两条径迹，两圆外切：大圆 1 和小圆 2，磁场垂直纸面向里。",
      ),
    },
  ],
  generate(rng) {
    const [kind, ratio, field, askParent] = rng.cycle(circleCases);
    const isAlpha = kind === "alpha";
    const Zd = isAlpha ? 2 * ratio : ratio;
    const Zp = isAlpha ? Zd + 2 : Zd - 1;
    const value = askParent ? Zp : Zd;
    const circles = isAlpha ? t("touching from outside", "外切") : t("one inside the other", "内切");
    return {
      ...quantityProblem({
        prompt: t(
          `A nucleus at rest in a uniform magnetic field decays, giving the two tracks in the figure, ${circles.en}, with radii in the ratio $${ratio} : 1$. What is the charge number of the ${askParent ? "nucleus before the decay" : "new nucleus"}?`,
          `静止在匀强磁场中的原子核发生衰变，得到图示的两条径迹，两圆${circles["zh-CN"]}，半径之比为 $${ratio} : 1$。${askParent ? "衰变前原子核" : "新核"}的电荷数是多少？`,
        ),
        answer: Q.of(value),
        unit: "",
        mistakes: [
          askParent
            ? {
                value: Q.of(Zd),
                why: t("That is the new nucleus; add back the particle's charge number.", "这是新核的电荷数；还要加上放出粒子的电荷数。"),
              }
            : { value: Q.of(Zp), why: t("That is the nucleus before the decay.", "这是衰变前原子核的电荷数。") },
          ...(isAlpha
            ? [
                {
                  value: Q.of(ratio + (askParent ? 2 : 0)),
                  why: t("The α particle carries charge $2e$: multiply the ratio by 2.", "α 粒子带电荷量 $2e$：半径之比要乘以 2。"),
                },
              ]
            : []),
          ...(!isAlpha && askParent
            ? [
                {
                  value: Q.of(ratio + 1),
                  why: t("β decay raises the charge number by 1, so the parent had one less.", "β 衰变使电荷数增加 1，原来的核要少 1。"),
                },
              ]
            : []),
        ].filter((m) => !m.value.eq(Q.of(value))),
        solution: t(
          `The circles are ${circles.en}, so this is ${isAlpha ? "an α decay: both products are positive and bend opposite ways" : "a β decay: the electron is negative and bends the same way as the nucleus"}. Momentum is conserved from rest, so the two products have equal momenta, and $r = \\frac{p}{qB}$ gives $\\frac{r_\\text{large}}{r_\\text{small}} = \\frac{q_\\text{nucleus}}{q_\\text{particle}}$.

The new nucleus has the small circle: its charge number is $${ratio} \\times ${isAlpha ? 2 : 1} = ${Zd}$. ${askParent ? `Before the decay: $${Zd} ${isAlpha ? "+ 2" : "- 1"} = ${Zp}$.` : ""}

**Check.** Charge number is conserved: $${Zp} = ${Zd} + (${isAlpha ? 2 : -1})$. ✓`,
          `两圆${circles["zh-CN"]}，${isAlpha ? "是 α 衰变：两个产物都带正电，偏转方向相反" : "是 β 衰变：电子带负电，偏转方向与新核相同"}。原子核原来静止，动量守恒，两产物动量大小相等，由 $r = \\frac{p}{qB}$，$\\frac{r_\\text{大}}{r_\\text{小}} = \\frac{q_\\text{新核}}{q_\\text{粒子}}$。

新核对应小圆：它的电荷数为 $${ratio} \\times ${isAlpha ? 2 : 1} = ${Zd}$。${askParent ? `衰变前：$${Zd} ${isAlpha ? "+ 2" : "- 1"} = ${Zp}$。` : ""}

**检验。** 电荷数守恒：$${Zp} = ${Zd} + (${isAlpha ? 2 : -1})$。✓`,
        ),
      }),
      figure: {
        svg: decayCircles({ kind, field, ratio }),
        alt: t(
          `Two circular tracks ${circles.en} at the point P of a decay, a large circle 1 and a small circle 2, in a magnetic field ${field === "in" ? "into" : "out of"} the page.`,
          `衰变点 P 处${circles["zh-CN"]}的两条圆形径迹，大圆 1 和小圆 2，磁场垂直纸面${field === "in" ? "向里" : "向外"}。`,
        ),
      },
    };
  },
};

/** nuclearDecay teaches decay equations, counting decays in a chain, and decays in a magnetic field. */
export const nuclearDecay: TopicDef = {
  id: "nuclear-decay",
  title: t("Nuclear Decay", "原子核的衰变"),
  summary: t(
    "Write α and β decay equations by conserving mass number and charge number, count the decays of a chain, and read the tracks of a decay in a magnetic field.",
    "根据质量数和电荷数守恒写 α、β 衰变方程，确定衰变链中的衰变次数，分析磁场中衰变的径迹。",
  ),
  strand: "modern",
  prerequisites: ["radioactivity", "circular-motion-in-a-magnetic-field", "explosions-and-recoil"],
  encompasses: [],
  intro: t(
    `The alchemists dreamt of turning one element into another. Nature does it every second: a uranium nucleus throws out an α particle and becomes thorium.

Rutherford and Soddy found this in 1902, and found the rule that governs it: the mass numbers and charge numbers always balance.

In this lesson we write decay equations and follow chains of decays.`,
    `炼金术士梦想把一种元素变成另一种元素。大自然每时每刻都在这样做：铀核放出一个 α 粒子，就变成了钍核。

1902 年卢瑟福和索迪发现了这一点，也发现了它遵从的规律：质量数和电荷数总是守恒。

这节课写衰变方程，分析衰变链。`,
  ),
  knowledgePoints: [decayEquations, countingDecays, decayInAField],
};

// ---------------------------------------------------------------- half-life

/** remainCases are a starting mass in grams, a half-life and a time in one unit, and what is asked: the mass left, the mass decayed, or the fraction left. */
const remainCases: readonly (readonly [number, number, number, Text, "left" | "gone" | "frac"])[] = [
  [64, 8, 24, t("days", "天"), "left"],
  [100, 5, 15, t("years", "年"), "gone"],
  [80, 2, 8, t("hours", "小时"), "left"],
  [40, 3.8, 11.4, t("days", "天"), "frac"],
  [12, 30, 90, t("years", "年"), "left"],
  [96, 6, 24, t("hours", "小时"), "gone"],
  [200, 1600, 3200, t("years", "年"), "left"],
  [50, 14, 70, t("days", "天"), "frac"],
  [160, 8, 32, t("days", "天"), "gone"],
  [32, 5730, 11460, t("years", "年"), "left"],
  [256, 3, 12, t("minutes", "分钟"), "frac"],
  [48, 12, 36, t("hours", "小时"), "gone"],
];

const remainingMass: KnowledgePointDef = {
  id: "mass-left-after-decay",
  title: t("What is left after some half-lives", "经过若干个半衰期剩余的质量"),
  explanation: t(
    `The **half-life** $T$ of a radioactive nuclide is the time in which half of its nuclei decay. After each half-life, half of what is left remains:

$$m = m_0\\left(\\frac{1}{2}\\right)^{t/T}, \\qquad N = N_0\\left(\\frac{1}{2}\\right)^{t/T}.$$

Iodine-131 has $T = 8$ days: of $64\\ \\mathrm{g}$, after 24 days ($3$ half-lives) $64 \\times \\frac{1}{8} = 8\\ \\mathrm{g}$ is left, and $56\\ \\mathrm{g}$ has decayed.

> **Watch out.** It does not all decay in two half-lives: each half-life halves what is **left**.`,
    `放射性原子核有半数发生衰变所需的时间叫**半衰期** $T$。每经过一个半衰期，剩下的原子核再减少一半：

$$m = m_0\\left(\\frac{1}{2}\\right)^{t/T}, \\qquad N = N_0\\left(\\frac{1}{2}\\right)^{t/T}.$$

碘 131 的半衰期 $T = 8$ 天：$64\\ \\mathrm{g}$ 碘 131 经过 24 天（3 个半衰期）剩下 $64 \\times \\frac{1}{8} = 8\\ \\mathrm{g}$，已衰变 $56\\ \\mathrm{g}$。

> **注意。** 两个半衰期后并没有全部衰变：每个半衰期是使**剩下的**减半。`,
  ),
  generate(rng) {
    const [m0, T, time, unit, ask] = rng.cycle(remainCases);
    const k = Math.round(time / T);
    const frac = Q.of(1, 2 ** k);
    const left = Q.of(m0).mul(frac);
    const gone = Q.of(m0).sub(left);
    const setup = t(
      `A radioactive sample of $${m0}\\ \\mathrm{g}$ has a half-life of ${T} ${unit.en}.`,
      `$${m0}\\ \\mathrm{g}$ 某放射性元素，半衰期为 ${T} ${unit["zh-CN"]}。`,
    );
    const step = t(
      `$\\frac{t}{T} = \\frac{${time}}{${T}} = ${k}$ half-lives, so the fraction left is $\\left(\\frac{1}{2}\\right)^{${k}} = \\frac{1}{${2 ** k}}$.`,
      `$\\frac{t}{T} = \\frac{${time}}{${T}} = ${k}$ 个半衰期，剩余的比例为 $\\left(\\frac{1}{2}\\right)^{${k}} = \\frac{1}{${2 ** k}}$。`,
    );
    if (ask === "frac")
      return quantityProblem({
        prompt: t(
          `${setup.en} What fraction of it is left after ${time} ${unit.en}? Give a fraction or a decimal.`,
          `${setup["zh-CN"]}经过 ${time} ${unit["zh-CN"]}后，剩下原来的几分之几？用分数或小数作答。`,
        ),
        answer: frac,
        unit: "",
        mistakes: [
          { value: Q.of(1).sub(frac), why: t("That is the fraction that has decayed.", "这是已衰变的比例。") },
          {
            value: Q.of(1, 2 * k),
            why: t(
              "Each half-life halves what is left: $\\left(\\frac{1}{2}\\right)^n$, not $\\frac{1}{2n}$.",
              "每个半衰期使剩下的减半：$\\left(\\frac{1}{2}\\right)^n$，不是 $\\frac{1}{2n}$。",
            ),
          },
        ].filter((m) => !m.value.eq(frac)),
        solution: t(
          `${step.en}

So $\\frac{1}{${2 ** k}}$ of the sample, $${show(left)}\\ \\mathrm{g}$, is left.

**Check.** ${Array.from({ length: k + 1 }, (_, i) => show(Q.of(m0, 2 ** i))).join(" → ")} g, halving ${k} times. ✓`,
          `${step["zh-CN"]}

所以剩下原来的 $\\frac{1}{${2 ** k}}$，即 $${show(left)}\\ \\mathrm{g}$。

**检验。** ${Array.from({ length: k + 1 }, (_, i) => show(Q.of(m0, 2 ** i))).join(" → ")} g，减半 ${k} 次。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `${setup.en} How much of it ${ask === "left" ? "is left" : "has decayed"} after ${time} ${unit.en}?`,
        `${setup["zh-CN"]}经过 ${time} ${unit["zh-CN"]}后，${ask === "left" ? "还剩多少" : "已衰变多少"}？`,
      ),
      answer: ask === "left" ? left : gone,
      unit: "g",
      mistakes: [
        ask === "left"
          ? {
              value: gone,
              why: t("That is the mass that has decayed; the question asks what is left.", "这是已衰变的质量；问的是剩余的质量。"),
            }
          : { value: left, why: t("That is the mass left; subtract it from the start.", "这是剩余的质量；要用原来的质量减去它。") },
        {
          value: Q.of(m0).div(Q.of(2 * k)),
          why: t(
            "Each half-life halves what is left: multiply by $\\frac{1}{2}$ $n$ times.",
            "每个半衰期使剩下的减半：要连乘 $n$ 个 $\\frac{1}{2}$。",
          ),
        },
      ].filter((m) => !m.value.eq(ask === "left" ? left : gone)),
      solution: t(
        `${step.en}

$m = ${m0} \\times \\frac{1}{${2 ** k}} = ${show(left)}\\ \\mathrm{g}$ is left${ask === "gone" ? `, so $${m0} - ${show(left)} = ${show(gone)}\\ \\mathrm{g}$ has decayed` : ""}.

**Check.** ${Array.from({ length: k + 1 }, (_, i) => show(Q.of(m0, 2 ** i))).join(" → ")} g, halving once each ${T} ${unit.en}. ✓`,
        `${step["zh-CN"]}

剩余 $m = ${m0} \\times \\frac{1}{${2 ** k}} = ${show(left)}\\ \\mathrm{g}$${ask === "gone" ? `，所以已衰变 $${m0} - ${show(left)} = ${show(gone)}\\ \\mathrm{g}$` : ""}。

**检验。** ${Array.from({ length: k + 1 }, (_, i) => show(Q.of(m0, 2 ** i))).join(" → ")} g，每 ${T} ${unit["zh-CN"]}减半一次。✓`,
      ),
    });
  },
};

/** halfLifeCases are a fraction left as 1/2ᵏ, a time, its unit (in English, Chinese and as a unit of the checker, or none), and whether the half-life is asked (else the time). */
const halfLifeCases: readonly (readonly [number, number, Text, string, boolean])[] = [
  [3, 24, t("days", "天"), "", true],
  [2, 10, t("hours", "小时"), "h", true],
  [4, 20, t("minutes", "分钟"), "min", true],
  [3, 5730, t("years", "年"), "", false],
  [2, 3.8, t("days", "天"), "", false],
  [5, 50, t("minutes", "分钟"), "min", true],
  [2, 5730, t("years", "年"), "", false],
  [3, 15, t("hours", "小时"), "h", false],
  [4, 32, t("days", "天"), "", true],
  [1, 5730, t("years", "年"), "", false],
  [3, 2, t("minutes", "分钟"), "min", false],
  [2, 60, t("years", "年"), "", true],
];

const findingHalfLife: KnowledgePointDef = {
  id: "half-life-and-dating",
  title: t("Finding a half-life or an age", "求半衰期或经过的时间"),
  explanation: t(
    `If a fraction $\\frac{1}{2^n}$ of a nuclide is left, exactly $n$ half-lives have passed: $t = nT$.

- If $\\frac{1}{8}$ is left after 24 days, then $n = 3$ and $T = \\frac{24}{3} = 8$ days.
- **Carbon dating**: living things keep the share of carbon-14 in their carbon steady; after death it decays with $T = 5730$ years. A bone with $\\frac{1}{4}$ of the living share is $2 \\times 5730 = 11460$ years old.

> **Watch out.** Find $n$ from the fraction **left**: $\\frac{7}{8}$ decayed means $\\frac{1}{8}$ left, three half-lives.`,
    `剩下原来的 $\\frac{1}{2^n}$，说明恰好经过了 $n$ 个半衰期：$t = nT$。

- 24 天后剩下 $\\frac{1}{8}$，则 $n = 3$，$T = \\frac{24}{3} = 8$ 天。
- **碳 14 测年**：生物活着时体内碳 14 的比例保持不变；死后碳 14 衰变，$T = 5730$ 年。某骨头中碳 14 的比例是活体的 $\\frac{1}{4}$，距今约 $2 \\times 5730 = 11460$ 年。

> **注意。** 要用**剩余**的比例求 $n$：已衰变 $\\frac{7}{8}$，说明剩下 $\\frac{1}{8}$，经过 3 个半衰期。`,
  ),
  generate(rng) {
    const [n, value, unit, checkerUnit, askT] = rng.cycle(halfLifeCases);
    const left = `\\frac{1}{${2 ** n}}`;
    const unitSuffix = checkerUnit === "" ? t(`, in ${unit.en}`, `（以${unit["zh-CN"]}为单位）`) : t("", "");
    const carbon = value === 5730;
    if (askT) {
      const T = p(String(value)).div(Q.of(n));
      return quantityProblem({
        prompt: t(
          `After ${value} ${unit.en}, $${left}$ of a radioactive sample is left. What is its half-life${unitSuffix.en}?`,
          `经过 ${value} ${unit["zh-CN"]}，某放射性样品剩下原来的 $${left}$。它的半衰期是多少${unitSuffix["zh-CN"]}？`,
        ),
        answer: T,
        unit: checkerUnit,
        mistakes: [
          {
            value: p(String(value)).div(Q.of(2 ** n)),
            why: t("Divide the time by the number of half-lives $n$, not by $2^n$.", "时间要除以半衰期的个数 $n$，不是 $2^n$。"),
          },
        ].filter((m) => !m.value.eq(T)),
        solution: t(
          `$${left} = \\left(\\frac{1}{2}\\right)^{${n}}$, so ${n} half-lives have passed.

$T = \\frac{t}{n} = \\frac{${value}}{${n}} = ${show(T)}$ ${unit.en}.

**Check.** Halving ${n} times in ${value} ${unit.en} leaves $${left}$. ✓`,
          `$${left} = \\left(\\frac{1}{2}\\right)^{${n}}$，经过了 ${n} 个半衰期。

$T = \\frac{t}{n} = \\frac{${value}}{${n}} = ${show(T)}$ ${unit["zh-CN"]}。

**检验。** ${value} ${unit["zh-CN"]}内减半 ${n} 次，剩下 $${left}$。✓`,
        ),
      });
    }
    const time = p(String(value)).mul(Q.of(n));
    const decayed = n > 1 ? `\\frac{${2 ** n - 1}}{${2 ** n}}` : "";
    const prompt = carbon
      ? t(
          `The share of carbon-14 in an ancient piece of wood is $${left}$ of that in living trees. The half-life of carbon-14 is 5730 years. How old is the wood, in years?`,
          `某古木中碳 14 的比例是活树的 $${left}$。碳 14 的半衰期为 5730 年。这块古木距今多少年？`,
        )
      : n > 1
        ? t(
            `A radioactive sample has a half-life of ${value} ${unit.en}. How long does it take for $${decayed}$ of it to decay${unitSuffix.en}?`,
            `某放射性样品的半衰期为 ${value} ${unit["zh-CN"]}。经过多长时间它有 $${decayed}$ 发生衰变${unitSuffix["zh-CN"]}？`,
          )
        : t(
            `A radioactive sample has a half-life of ${value} ${unit.en}. How long does it take for half of it to decay${unitSuffix.en}?`,
            `某放射性样品的半衰期为 ${value} ${unit["zh-CN"]}。经过多长时间它有一半发生衰变${unitSuffix["zh-CN"]}？`,
          );
    return quantityProblem({
      prompt,
      answer: time,
      unit: checkerUnit,
      mistakes: [
        {
          value: p(String(value)).mul(Q.of(2 ** n)),
          why: t("Multiply the half-life by the number of half-lives $n$, not by $2^n$.", "半衰期乘以半衰期的个数 $n$，不是 $2^n$。"),
        },
        ...(n > 1 && !carbon
          ? [
              {
                value: p(String(value)).mul(Q.of(2 ** n - 1)),
                why: t("Find $n$ from the fraction left, $1 - $ the fraction decayed.", "要用剩余的比例（1 减去已衰变的比例）求 $n$。"),
              },
            ]
          : []),
      ].filter((m) => !m.value.eq(time)),
      solution: t(
        `${carbon || n === 1 ? "" : `If $${decayed}$ has decayed, $${left}$ is left. `}$${left} = \\left(\\frac{1}{2}\\right)^{${n}}$, so ${n} half-life${n > 1 ? "s have" : " has"} passed.

$t = nT = ${n} \\times ${value} = ${show(time)}$ ${unit.en}.

**Check.** After $${show(time)}$ ${unit.en}, $\\left(\\frac{1}{2}\\right)^{${show(time)}/${value}} = ${left}$ is left. ✓`,
        `${carbon || n === 1 ? "" : `已衰变 $${decayed}$，剩下 $${left}$。`}$${left} = \\left(\\frac{1}{2}\\right)^{${n}}$，经过了 ${n} 个半衰期。

$t = nT = ${n} \\times ${value} = ${show(time)}$ ${unit["zh-CN"]}。

**检验。** 经过 $${show(time)}$ ${unit["zh-CN"]}，剩下 $\\left(\\frac{1}{2}\\right)^{${show(time)}/${value}} = ${left}$。✓`,
      ),
    });
  },
};

const halfLifeFacts: readonly Fact[] = [
  fact(
    ["A radioactive sample is heated strongly. What happens to its half-life?", "对放射性样品强烈加热。它的半衰期怎样变化？"],
    ["It stays the same", "不变"],
    [
      ["It becomes shorter", "变短"],
      ["It becomes longer", "变长"],
      ["It becomes zero", "变为零"],
    ],
    [
      "The half-life is set by the nucleus itself; temperature, pressure and chemical state do not change it.",
      "半衰期由原子核内部决定，与温度、压强、化学状态都无关。",
    ],
  ),
  fact(
    ["A radioactive element is made into a compound. What happens to its half-life?", "把放射性元素制成化合物。它的半衰期怎样变化？"],
    ["It stays the same", "不变"],
    [
      ["It becomes shorter", "变短"],
      ["It becomes longer", "变长"],
      ["It depends on the compound", "取决于化合物"],
    ],
    ["Chemical bonds involve only the outer electrons; the nucleus is unaffected.", "化学键只涉及核外电子，影响不到原子核。"],
  ),
  fact(
    [
      "There are 4 nuclei of a nuclide with a half-life of 1 day. How many will be left after 1 day?",
      "某种原子核有 4 个，半衰期为 1 天。1 天后剩下几个？",
    ],
    ["It cannot be said", "无法确定"],
    [
      ["Exactly 2", "一定是 2 个"],
      ["Exactly 1", "一定是 1 个"],
      ["None", "0 个"],
    ],
    [
      "Half-life is a statistical law for very many nuclei; for a few, when each one decays is a matter of chance.",
      "半衰期是大量原子核衰变的统计规律；对少数原子核，每个何时衰变是偶然的。",
    ],
  ),
  fact(
    ["What does the half-life of a nuclide describe?", "半衰期描述的是什么？"],
    ["The time for half of a large number of its nuclei to decay", "大量原子核中有半数发生衰变所需的时间"],
    [
      ["Half the time for all of it to decay", "全部衰变所需时间的一半"],
      ["The time for one nucleus to decay", "一个原子核衰变所需的时间"],
      ["Half of its mass number", "质量数的一半"],
    ],
    [
      "Each half-life halves the number left; the sample never decays completely in a fixed time.",
      "每经过一个半衰期，剩下的减少一半；样品不会在某个确定的时间全部衰变。",
    ],
  ),
  fact(
    ["Which isotope is used to date ancient wood and bones?", "测定古木、骨骼的年代常用哪种同位素？"],
    ["Carbon-14", "碳 14"],
    [
      ["Uranium-238", "铀 238"],
      ["Carbon-12", "碳 12"],
      ["Cobalt-60", "钴 60"],
    ],
    [
      "Living things take in carbon-14 from the air; after death it decays with a half-life of 5730 years, suitable for thousands of years.",
      "生物从空气中吸收碳 14，死后碳 14 衰变，半衰期 5730 年，适合测定几千到几万年的年代。",
    ],
  ),
  fact(
    [
      "Two samples of the same nuclide, of 1 g and 10 g. How do their half-lives compare?",
      "同一种放射性元素的两个样品，分别为 1 g 和 10 g。它们的半衰期相比如何？",
    ],
    ["They are equal", "相等"],
    [
      ["The 10 g sample's is longer", "10 g 的较长"],
      ["The 1 g sample's is longer", "1 g 的较长"],
      ["The 10 g sample's is 10 times longer", "10 g 的是 1 g 的 10 倍"],
    ],
    ["The half-life belongs to the nuclide, not to the amount.", "半衰期由核素决定，与样品多少无关。"],
  ),
  fact(
    ["Which nuclide would be best as a medical tracer injected into a patient?", "注射到病人体内作示踪剂，哪种放射性核素最合适？"],
    ["One with a short half-life, a few hours", "半衰期短（几小时）的"],
    [
      ["One with a half-life of thousands of years", "半衰期为几千年的"],
      ["One that does not decay", "不衰变的"],
      ["One with the longest half-life", "半衰期最长的"],
    ],
    [
      "A short half-life gives enough radiation to trace for the test, then soon dies away, limiting the dose.",
      "半衰期短，检查时射线足够，之后很快衰减，受到的辐射少。",
    ],
  ),
  fact(
    ["After two half-lives, what fraction of a radioactive sample has decayed?", "经过两个半衰期，放射性样品有多少已经衰变？"],
    ["Three quarters", "四分之三"],
    [
      ["All of it", "全部"],
      ["Half", "一半"],
      ["One quarter", "四分之一"],
    ],
    ["One quarter is left, (1/2)², so three quarters has decayed.", "剩下 (1/2)² 即四分之一，已衰变四分之三。"],
  ),
  fact(
    [
      "A radioactive sample's activity, the number of decays a second, falls to 1/4 in 10 days. What is its half-life?",
      "某放射性样品每秒衰变的次数在 10 天内降为原来的 1/4。它的半衰期是多少？",
    ],
    ["5 days", "5 天"],
    [
      ["2.5 days", "2.5 天"],
      ["10 days", "10 天"],
      ["40 days", "40 天"],
    ],
    [
      "Activity is proportional to the number of nuclei left; 1/4 is two half-lives, so T = 10/2 = 5 days.",
      "每秒衰变次数与剩余原子核数成正比；1/4 是两个半衰期，T = 10/2 = 5 天。",
    ],
  ),
  fact(
    ["Which method of dating uses the uranium–lead ratio in rocks?", "用岩石中铀与铅的比例可以测定什么？"],
    ["The age of the rocks, billions of years", "岩石的年龄，可达几十亿年"],
    [
      ["The age of wood", "木头的年代"],
      ["The temperature of the rocks", "岩石的温度"],
      ["The mass of the rocks", "岩石的质量"],
    ],
    [
      "Uranium-238, with a half-life of 4.5 billion years, decays to lead; its share tells the age of the Earth's oldest rocks.",
      "铀 238 的半衰期为 45 亿年，最终衰变为铅；由二者的比例可测定地球上最古老岩石的年龄。",
    ],
  ),
];

const halfLifeLaws: KnowledgePointDef = {
  id: "nature-of-half-life",
  title: t("What a half-life is, and what it is not", "半衰期的意义"),
  explanation: t(
    `The half-life is fixed by the **nucleus itself**. Temperature, pressure and chemical state, which act on electrons, cannot change it: heating radium does not make it decay faster.

It is a **statistical** law, true for very large numbers of nuclei. Which nucleus decays next, and when, is a matter of chance: for 4 nuclei, nobody can say how many will be left after one half-life.

Half-lives range from fractions of a second to billions of years, which suits different uses: carbon-14 (5730 years) dates wood and bones; uranium-238 (4.5 billion years) dates rocks; short-lived tracers serve medicine.

> **Watch out.** Two half-lives do not finish the job: $\\frac{1}{4}$ is still left.`,
    `半衰期由**原子核内部**决定。温度、压强、化学状态只影响核外电子，不能改变半衰期：加热镭不会使它衰变得更快。

半衰期是**统计规律**，只对大量原子核成立。下一个是哪个原子核衰变、何时衰变，是偶然的：对 4 个原子核，无法确定一个半衰期后还剩几个。

半衰期从不到一秒到几十亿年不等，适合不同的用途：碳 14（5730 年）测定木头和骨骼的年代；铀 238（45 亿年）测定岩石的年龄；半衰期短的示踪剂用于医疗。

> **注意。** 两个半衰期后并没有全部衰变，还剩 $\\frac{1}{4}$。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(halfLifeFacts),
      t(
        "A half-life belongs to the nuclide, is untouched by heat or chemistry, and is a law of large numbers.",
        "半衰期由核素决定，不受温度和化学状态影响，是大量原子核的统计规律。",
      ),
    );
  },
};

/** halfLife teaches the decay of a sample over half-lives, finding a half-life or an age, and what a half-life means. */
export const halfLife: TopicDef = {
  id: "half-life",
  title: t("Half-Life", "半衰期"),
  summary: t(
    "Use m = m₀(1/2)^(t/T) to find what is left, find a half-life or an age, including carbon dating, and explain what a half-life means.",
    "用 m = m₀(1/2)^(t/T) 求剩余的质量，求半衰期或经过的时间（含碳 14 测年），理解半衰期的意义。",
  ),
  strand: "modern",
  prerequisites: ["nuclear-decay"],
  encompasses: [],
  intro: t(
    `How old is a mummy, a wooden boat, a mammoth's bone? The answer is written in their carbon-14, which has been halving every 5730 years since they died.

No one can say when a single nucleus will decay. Yet a large number of them keep a perfect timetable: half gone in each half-life.

In this lesson we calculate with half-lives.`,
    `一具木乃伊、一艘木船、一块猛犸象骨头有多少年了？答案写在它们的碳 14 里：自从生物死亡，碳 14 每 5730 年减少一半。

谁也无法预言单个原子核何时衰变。但大量原子核却严格遵守时间表：每个半衰期减少一半。

这节课用半衰期进行计算。`,
  ),
  knowledgePoints: [remainingMass, findingHalfLife, halfLifeLaws],
};

// ---------------------------------------------------------------- nuclear binding energy

/** mH and mn are the masses of a hydrogen atom and a neutron, in u. */
const mH = p("1.007825");
const mn = p("1.008665");
/** uMeV is the energy of one atomic mass unit, in MeV. */
const uMeV = p("931.5");

/** Atom is a nuclide with its atomic mass in u. */
interface Atom {
  readonly nuclide: Nuclide;
  readonly mass: string;
}
const atom = (X: string, A: number, Z: number, en: string, zh: string, mass: string): Atom => ({ nuclide: nuclide(X, A, Z, en, zh), mass });
const atoms: Readonly<Record<string, Atom>> = {
  H2: atom("H", 2, 1, "deuterium", "氘", "2.014102"),
  H3: atom("H", 3, 1, "tritium", "氚", "3.016049"),
  He3: atom("He", 3, 2, "helium-3", "氦 3", "3.016029"),
  He4: atom("He", 4, 2, "helium-4", "氦 4", "4.002603"),
  Li6: atom("Li", 6, 3, "lithium-6", "锂 6", "6.015123"),
  Li7: atom("Li", 7, 3, "lithium-7", "锂 7", "7.016003"),
  Be9: atom("Be", 9, 4, "beryllium-9", "铍 9", "9.012183"),
  C12: atom("C", 12, 6, "carbon-12", "碳 12", "12.000000"),
  N14: atom("N", 14, 7, "nitrogen-14", "氮 14", "14.003074"),
  O16: atom("O", 16, 8, "oxygen-16", "氧 16", "15.994915"),
};

/** bindingCases are a nuclide and what is asked: the mass defect in u, the binding energy, or the binding energy per nucleon. */
const bindingCases: readonly (readonly [string, "dm" | "B" | "per"])[] = [
  ["He4", "B"],
  ["H2", "dm"],
  ["C12", "per"],
  ["Li7", "B"],
  ["H3", "B"],
  ["O16", "per"],
  ["He3", "dm"],
  ["N14", "B"],
  ["Li6", "per"],
  ["Be9", "dm"],
  ["He4", "per"],
  ["C12", "B"],
];

const bindingEnergy: KnowledgePointDef = {
  id: "mass-defect-and-binding-energy",
  title: t("Mass defect and binding energy", "质量亏损与结合能"),
  explanation: t(
    `A nucleus weighs **less** than the protons and neutrons that make it. The difference is the **mass defect** $\\Delta m$, and by Einstein's $E = mc^2$ it matches the **binding energy**, the energy needed to pull the nucleus apart into separate nucleons:

$$\\Delta E = \\Delta m c^2, \\qquad 1\\ \\mathrm{u} \\leftrightarrow 931.5\\ \\mathrm{MeV}.$$

Using atomic masses, the electrons cancel if we count hydrogen atoms for the protons ($m_\\mathrm{H} = 1.007825\\ \\mathrm{u}$, $m_n = 1.008665\\ \\mathrm{u}$). For helium-4 ($4.002603\\ \\mathrm{u}$):

$$\\Delta m = 2 \\times 1.007825 + 2 \\times 1.008665 - 4.002603 = 0.030377\\ \\mathrm{u},$$

so $\\Delta E = 0.030377 \\times 931.5 \\approx 28.3\\ \\mathrm{MeV}$, about $7.07\\ \\mathrm{MeV}$ per nucleon.

> **Watch out.** Use $Z$ hydrogen masses and $A - Z$ neutron masses, and subtract the nucleus.`,
    `原子核的质量**小于**组成它的质子和中子的质量之和，差值叫**质量亏损** $\\Delta m$。由爱因斯坦质能方程 $E = mc^2$，它对应原子核的**结合能**，即把原子核分成单个核子所需的能量：

$$\\Delta E = \\Delta m c^2, \\qquad 1\\ \\mathrm{u}\\ \\text{相当于}\\ 931.5\\ \\mathrm{MeV}.$$

用原子质量计算时，质子用氢原子的质量（$m_\\mathrm{H} = 1.007825\\ \\mathrm{u}$，$m_n = 1.008665\\ \\mathrm{u}$），电子的质量正好抵消。例如氦 4（$4.002603\\ \\mathrm{u}$）：

$$\\Delta m = 2 \\times 1.007825 + 2 \\times 1.008665 - 4.002603 = 0.030377\\ \\mathrm{u},$$

所以 $\\Delta E = 0.030377 \\times 931.5 \\approx 28.3\\ \\mathrm{MeV}$，平均每个核子约 $7.07\\ \\mathrm{MeV}$。

> **注意。** 用 $Z$ 个氢原子质量和 $A - Z$ 个中子质量，再减去该原子的质量。`,
  ),
  generate(rng) {
    const [key, ask] = rng.cycle(bindingCases);
    const a = atoms[key] ?? atoms.He4;
    if (!a) throw new Error("missing atom");
    const { A, Z, X } = a.nuclide;
    const N = A - Z;
    const M = p(a.mass);
    const parts = mH.mul(Q.of(Z)).add(mn.mul(Q.of(N)));
    const dm = parts.sub(M);
    const B = dm.mul(uMeV);
    const per = B.div(Q.of(A));
    const sym = nuc(A, Z, X);
    const data = t(
      ` The atomic mass of $${sym}$ is $${a.mass}\\ \\mathrm{u}$; take $m_\\mathrm{H} = 1.007825\\ \\mathrm{u}$, $m_n = 1.008665\\ \\mathrm{u}$ and $1\\ \\mathrm{u} = 931.5\\ \\mathrm{MeV}$.`,
      `$${sym}$ 的原子质量为 $${a.mass}\\ \\mathrm{u}$；取 $m_\\mathrm{H} = 1.007825\\ \\mathrm{u}$，$m_n = 1.008665\\ \\mathrm{u}$，$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$。`,
    );
    const dmStep = `\\Delta m = ${Z} \\times 1.007825 + ${N} \\times 1.008665 - ${a.mass} = ${show(dm, 6)}\\ \\mathrm{u}`;
    const asks = {
      dm: [t("mass defect, in u", "质量亏损是多少 u"), dm, ""],
      B: [t("binding energy", "结合能是多少"), B, "MeV"],
      per: [t("binding energy per nucleon", "比结合能是多少"), per, "MeV"],
    } as const;
    const [what, answer, unit] = asks[ask];
    return quantityProblem({
      prompt: t(
        `What is the ${what.en} of $${sym}$ (${a.nuclide.name.en})?${data.en}`,
        `$${sym}$（${a.nuclide.name["zh-CN"]}）的${what["zh-CN"]}？${data["zh-CN"]}`,
      ),
      answer,
      unit,
      sigFigs: ask === "dm" ? 3 : undefined,
      mistakes: [
        ...(ask === "dm"
          ? [
              {
                value: mH.mul(Q.of(A)).sub(M),
                why: t(
                  `Count $${N}$ neutrons and $${Z}$ protons, not $${A}$ protons.`,
                  `要算 $${N}$ 个中子和 $${Z}$ 个质子，不是 $${A}$ 个质子。`,
                ),
              },
            ]
          : []),
        ...(ask === "B"
          ? [
              {
                value: per,
                why: t("That is per nucleon; multiply by $A$ for the whole nucleus.", "这是比结合能；乘以 $A$ 才是整个核的结合能。"),
              },
              { value: dm, why: t("Turn the mass defect into energy: multiply by 931.5 MeV/u.", "质量亏损要乘以 931.5 MeV/u 化为能量。") },
            ]
          : []),
        ...(ask === "per"
          ? [
              { value: B, why: t("Divide by the number of nucleons $A$.", "还要除以核子数 $A$。") },
              { value: B.div(Q.of(Z)), why: t("Divide by all the nucleons, $A$, not just the protons.", "要除以核子数 $A$，不是质子数。") },
            ]
          : []),
      ].filter((m) => !m.value.eq(answer)),
      solution: t(
        `$${sym}$ has $${Z}$ protons and $${N}$ neutrons. Counting hydrogen atoms for the protons, so that the electrons cancel:

$$${dmStep}.$$

${ask === "dm" ? `The nucleus is lighter than its parts by $${show(dm, 6)}\\ \\mathrm{u}$.` : `The binding energy is $\\Delta E = ${show(dm, 6)} \\times 931.5 ${approx(B)} ${show(B)}\\ \\mathrm{MeV}$${ask === "per" ? `, and per nucleon $\\frac{${show(B)}}{${A}} ${approx(per)} ${show(per)}\\ \\mathrm{MeV}$` : ""}.`}

**Check.** Binding energies per nucleon of light nuclei lie between about 1 and 8 MeV: here $${show(per, 3)}\\ \\mathrm{MeV}$. ✓`,
        `$${sym}$ 有 $${Z}$ 个质子和 $${N}$ 个中子。质子用氢原子的质量，使电子的质量抵消：

$$${dmStep}.$$

${ask === "dm" ? `原子核比组成它的核子轻 $${show(dm, 6)}\\ \\mathrm{u}$。` : `结合能 $\\Delta E = ${show(dm, 6)} \\times 931.5 ${approx(B)} ${show(B)}\\ \\mathrm{MeV}$${ask === "per" ? `，比结合能 $\\frac{${show(B)}}{${A}} ${approx(per)} ${show(per)}\\ \\mathrm{MeV}$` : ""}。`}

**检验。** 轻核的比结合能约在 1～8 MeV 之间：这里为 $${show(per, 3)}\\ \\mathrm{MeV}$。✓`,
      ),
    });
  },
};

/** massEnergyCases are a mass and what is asked: the energy in joules of a mass in kg, the energy in MeV of a mass in u, or the mass in u of an energy in MeV. */
const massEnergyCases: readonly (readonly ["kgJ" | "uMeV" | "MeVu", string])[] = [
  ["kgJ", "1"],
  ["uMeV", "0.0304"],
  ["MeVu", "17.6"],
  ["kgJ", "0.001"],
  ["uMeV", "0.186"],
  ["MeVu", "200"],
  ["kgJ", "2e-30"],
  ["uMeV", "0.0189"],
  ["MeVu", "4.03"],
  ["kgJ", "1e-28"],
  ["uMeV", "1"],
  ["MeVu", "28.3"],
];

const massEnergy: KnowledgePointDef = {
  id: "mass-energy-equivalence",
  title: t("Mass and energy, ΔE = Δmc²", "质能方程 ΔE = Δmc²"),
  explanation: t(
    `Einstein's **mass–energy equation** links a change of mass with a change of energy:

$$\\Delta E = \\Delta m c^2.$$

In SI units, $1\\ \\mathrm{kg}$ corresponds to $1 \\times (3.0 \\times 10^{8})^2 = 9.0 \\times 10^{16}\\ \\mathrm{J}$. For nuclei, the **atomic mass unit** is handier: $1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$ corresponds to $931.5\\ \\mathrm{MeV}$. So a mass loss of $0.0189\\ \\mathrm{u}$ releases $0.0189 \\times 931.5 \\approx 17.6\\ \\mathrm{MeV}$.

> **Watch out.** Mass is not "turned into" nothing: the energy released carries the missing mass away.`,
    `爱因斯坦的**质能方程**把质量的变化与能量的变化联系起来：

$$\\Delta E = \\Delta m c^2.$$

用国际单位，$1\\ \\mathrm{kg}$ 对应 $1 \\times (3.0 \\times 10^{8})^2 = 9.0 \\times 10^{16}\\ \\mathrm{J}$。对原子核，用**原子质量单位**更方便：$1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$，相当于 $931.5\\ \\mathrm{MeV}$。所以质量减少 $0.0189\\ \\mathrm{u}$，释放 $0.0189 \\times 931.5 \\approx 17.6\\ \\mathrm{MeV}$ 的能量。

> **注意。** 质量并不是“消失”了：释放的能量带走了减少的质量。`,
  ),
  generate(rng) {
    const [ask, value] = rng.cycle(massEnergyCases);
    const vq = value.includes("e") ? Q.parse(value.split("e")[0] ?? "1").mul(ten(Number(value.split("e")[1]))) : p(value);
    if (ask === "kgJ") {
      const E = vq.mul(c).mul(c);
      return quantityProblem({
        prompt: t(
          `How much energy corresponds to a mass of $${qty(vq, "kg")}$? (Take $c = ${cTex}$.)`,
          `质量 $${qty(vq, "kg")}$ 对应的能量是多少？（取 $c = ${cTex}$。）`,
        ),
        answer: E,
        unit: "J",
        mistakes: [{ value: vq.mul(c), why: t("Multiply by $c^2$, not $c$.", "要乘以 $c^2$，不是 $c$。") }],
        solution: t(
          `By the mass–energy equation,

$$E = mc^2 = ${show(vq)} \\times (3.0 \\times 10^{8})^2 ${approx(E)} ${qty(E, "J")}.$$

**Check.** Every kilogram corresponds to $9.0 \\times 10^{16}\\ \\mathrm{J}$. ✓`,
          `由质能方程，

$$E = mc^2 = ${show(vq)} \\times (3.0 \\times 10^{8})^2 ${approx(E)} ${qty(E, "J")}.$$

**检验。** 每千克对应 $9.0 \\times 10^{16}\\ \\mathrm{J}$。✓`,
        ),
      });
    }
    if (ask === "uMeV") {
      const E = vq.mul(uMeV);
      return quantityProblem({
        prompt: t(
          `In a nuclear reaction the total mass falls by $${value}\\ \\mathrm{u}$. How much energy is released? (Take $1\\ \\mathrm{u} = 931.5\\ \\mathrm{MeV}$.)`,
          `某核反应中总质量减少 $${value}\\ \\mathrm{u}$。释放的能量是多少？（$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$。）`,
        ),
        answer: E,
        unit: "MeV",
        mistakes: [{ value: vq.div(uMeV), why: t("Multiply by 931.5 to turn u into MeV.", "u 化为 MeV 要乘以 931.5。") }],
        solution: t(
          `Each $1\\ \\mathrm{u}$ of mass lost releases $931.5\\ \\mathrm{MeV}$:

$$\\Delta E = ${value} \\times 931.5 ${approx(E)} ${show(E)}\\ \\mathrm{MeV}.$$

**Check.** $\\frac{${show(E)}}{931.5} ${approx(E.div(uMeV))} ${show(E.div(uMeV))}\\ \\mathrm{u}$. ✓`,
          `每减少 $1\\ \\mathrm{u}$ 的质量，释放 $931.5\\ \\mathrm{MeV}$ 的能量：

$$\\Delta E = ${value} \\times 931.5 ${approx(E)} ${show(E)}\\ \\mathrm{MeV}.$$

**检验。** $\\frac{${show(E)}}{931.5} ${approx(E.div(uMeV))} ${show(E.div(uMeV))}\\ \\mathrm{u}$。✓`,
        ),
      });
    }
    const dm = vq.div(uMeV);
    return quantityProblem({
      prompt: t(
        `A nuclear reaction releases $${value}\\ \\mathrm{MeV}$. By how much, in u, does the total mass fall? (Take $1\\ \\mathrm{u} = 931.5\\ \\mathrm{MeV}$.)`,
        `某核反应释放 $${value}\\ \\mathrm{MeV}$ 的能量。总质量减少多少 u？（$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$。）`,
      ),
      answer: dm,
      unit: "",
      mistakes: [{ value: vq.mul(uMeV), why: t("Divide by 931.5 to turn MeV into u.", "MeV 化为 u 要除以 931.5。") }],
      solution: t(
        `From $\\Delta E = \\Delta m c^2$, with $1\\ \\mathrm{u}$ worth $931.5\\ \\mathrm{MeV}$:

$$\\Delta m = \\frac{${value}}{931.5} ${approx(dm)} ${show(dm)}\\ \\mathrm{u}.$$

**Check.** $${show(dm)} \\times 931.5 \\approx ${value}\\ \\mathrm{MeV}$. ✓`,
        `由 $\\Delta E = \\Delta m c^2$，$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$：

$$\\Delta m = \\frac{${value}}{931.5} ${approx(dm)} ${show(dm)}\\ \\mathrm{u}.$$

**检验。** $${show(dm)} \\times 931.5 \\approx ${value}\\ \\mathrm{MeV}$。✓`,
      ),
    });
  },
};

/** curve is the binding energy per nucleon against mass number, marking some nuclei. */
const curve: Figure = {
  svg: graph({ xMax: 240, xStep: 40, yMin: 0, yMax: 10, yStep: 2, xName: "A", yName: "E/MeV" }, [
    {
      kind: "line",
      points: [
        [2, 1.1],
        [3, 2.8],
        [4, 7.07],
        [6, 5.3],
        [7, 5.6],
        [12, 7.68],
        [16, 7.98],
        [20, 8.03],
        [40, 8.55],
        [56, 8.79],
        [100, 8.6],
        [150, 8.3],
        [200, 7.9],
        [238, 7.57],
      ],
      accent: true,
    },
    // The curve climbs steeply on both sides of the spike, so its label stands a little to the right, below the curve.
    { kind: "point", at: [4, 7.07] },
    { kind: "label", at: [14, 6.2], text: "⁴He", dir: "e" },
    { kind: "point", at: [56, 8.79], label: "⁵⁶Fe", dir: "n" },
    { kind: "point", at: [238, 7.57], label: "²³⁸U", dir: "sw" },
    { kind: "point", at: [2, 1.1], label: "²H", dir: "e" },
  ]),
  alt: t(
    "Binding energy per nucleon against mass number: it rises steeply from ²H at 1.1 MeV, with a spike at ⁴He (7.07 MeV), peaks near ⁵⁶Fe at 8.79 MeV, and falls slowly to 7.57 MeV at ²³⁸U.",
    "比结合能随质量数变化的曲线：从 ²H 的 1.1 MeV 急剧上升，⁴He（7.07 MeV）处有一个尖峰，在 ⁵⁶Fe 附近达到最大值 8.79 MeV，然后缓慢下降到 ²³⁸U 的 7.57 MeV。",
  ),
};

const bindingFacts: readonly Fact[] = [
  fact(
    ["The figure shows the binding energy per nucleon. Which nuclei are the most stable?", "图为比结合能曲线。哪些原子核最稳定？"],
    ["Those of medium size, near iron", "中等大小的核，铁附近"],
    [
      ["The lightest", "最轻的核"],
      ["The heaviest", "最重的核"],
      ["All are equally stable", "都一样稳定"],
    ],
    [
      "The larger the binding energy per nucleon, the more tightly the nucleus is held; the curve peaks near ⁵⁶Fe.",
      "比结合能越大，原子核越牢固；曲线在 ⁵⁶Fe 附近最高。",
    ],
    curve,
  ),
  fact(
    ["According to the curve, how can energy be released from heavy nuclei?", "根据曲线，怎样从重核中释放能量？"],
    ["By splitting them into medium nuclei: fission", "把它们分裂为中等质量的核：裂变"],
    [
      ["By joining them into heavier nuclei", "把它们聚合为更重的核"],
      ["By heating them", "加热"],
      ["It cannot be released", "无法释放"],
    ],
    [
      "Medium nuclei have a larger binding energy per nucleon than heavy ones, so splitting a heavy nucleus releases the difference.",
      "中等核的比结合能比重核大，重核分裂时释放出差值对应的能量。",
    ],
    curve,
  ),
  fact(
    ["According to the curve, how can energy be released from the lightest nuclei?", "根据曲线，怎样从最轻的核中释放能量？"],
    ["By joining them into heavier nuclei: fusion", "把它们聚合为较重的核：聚变"],
    [
      ["By splitting them", "把它们分裂"],
      ["By cooling them", "冷却"],
      ["It cannot be released", "无法释放"],
    ],
    [
      "The curve rises steeply for light nuclei: forming helium from hydrogen isotopes raises the binding energy per nucleon a lot.",
      "轻核部分曲线上升很陡：由氢的同位素聚合成氦，比结合能大大增加。",
    ],
    curve,
  ),
  fact(
    ["What does the binding energy per nucleon of a nucleus tell?", "比结合能反映了原子核的什么？"],
    ["How stable it is: larger means more tightly bound", "稳定程度：越大越稳定"],
    [
      ["How large it is", "大小"],
      ["How fast it decays", "衰变快慢"],
      ["How many electrons it has", "核外电子数"],
    ],
    [
      "It is the average energy needed to remove one nucleon; the bigger it is, the harder the nucleus is to break.",
      "它是平均每个核子的结合能；越大，原子核越难被拆开。",
    ],
  ),
  fact(
    ["Which force holds the nucleons of a nucleus together?", "是什么力把核子结合在一起？"],
    ["The nuclear (strong) force", "核力（强相互作用）"],
    [
      ["The Coulomb force", "库仑力"],
      ["Gravity", "万有引力"],
      ["The magnetic force", "磁场力"],
    ],
    [
      "Protons repel each other electrically; only the much stronger nuclear force between nucleons can hold them together.",
      "质子之间存在库仑斥力；只有比它强得多的核力才能把核子结合在一起。",
    ],
  ),
  fact(
    ["Over what distance does the nuclear force act?", "核力的作用范围有多大？"],
    ["Only about 10⁻¹⁵ m, between neighbouring nucleons", "只有约 10⁻¹⁵ m，只在相邻核子之间"],
    [
      ["Without limit, like gravity", "无限远，像万有引力"],
      ["About the size of an atom", "原子那么大"],
      ["About 1 m", "约 1 m"],
    ],
    [
      "The nuclear force is short-range: each nucleon is held only by its neighbours, which is why very large nuclei become less stable.",
      "核力是短程力：每个核子只与相邻的核子作用，所以很大的核反而不够稳定。",
    ],
  ),
  fact(
    ["Between which particles does the nuclear force act?", "核力存在于哪些粒子之间？"],
    ["Between any two nucleons: proton–proton, proton–neutron and neutron–neutron", "任意两个核子之间：质子与质子、质子与中子、中子与中子"],
    [
      ["Only between protons", "只在质子之间"],
      ["Only between neutrons and electrons", "只在中子与电子之间"],
      ["Only between charged particles", "只在带电粒子之间"],
    ],
    ["The nuclear force does not depend on charge; it binds neutrons as strongly as protons.", "核力与电荷无关，对中子和质子一样强。"],
  ),
  fact(
    ["Which nucleus has the largest binding energy per nucleon?", "哪种原子核的比结合能最大？"],
    ["⁵⁶Fe", "⁵⁶Fe"],
    [
      ["²³⁸U", "²³⁸U"],
      ["⁴He", "⁴He"],
      ["²H", "²H"],
    ],
    ["The curve peaks near iron-56, at about 8.8 MeV per nucleon.", "曲线在铁 56 附近最高，比结合能约为 8.8 MeV。"],
    curve,
  ),
  fact(
    ["How does the total binding energy of uranium-238 compare with that of helium-4?", "铀 238 的结合能与氦 4 的结合能相比如何？"],
    ["Much larger, though its binding energy per nucleon is not much larger", "大得多，但比结合能相差不多"],
    [
      ["Smaller", "较小"],
      ["The same", "相同"],
      ["Exactly 238 times larger", "恰好是 238 倍"],
    ],
    [
      "Binding energy is the per-nucleon value times A: about 7.6 × 238 ≈ 1800 MeV against 7.07 × 4 ≈ 28 MeV.",
      "结合能等于比结合能乘以 A：约 7.6 × 238 ≈ 1800 MeV，而氦 4 约 7.07 × 4 ≈ 28 MeV。",
    ],
    curve,
  ),
  fact(
    [
      "Two nuclei combine into one with a larger binding energy per nucleon. What happens?",
      "两个原子核结合成比结合能更大的原子核。会怎样？",
    ],
    ["Energy is released and the total mass falls", "释放能量，总质量减少"],
    [
      ["Energy is absorbed and the mass rises", "吸收能量，质量增加"],
      ["Nothing changes", "没有变化"],
      ["The mass rises and energy is released", "质量增加，释放能量"],
    ],
    [
      "A more tightly bound product has a larger mass defect; the extra binding energy is released, carrying away mass Δm = ΔE/c².",
      "生成更牢固的核，质量亏损更大，多出的结合能被释放，带走质量 Δm = ΔE/c²。",
    ],
  ),
];

const bindingCurve: KnowledgePointDef = {
  id: "binding-energy-per-nucleon-curve",
  title: t("The nuclear force and the binding energy curve", "核力与比结合能曲线"),
  explanation: t(
    `The **nuclear force** holds the nucleons together against the protons' repulsion. It is very strong, acts between any two nucleons, and has a **short range**, about $10^{-15}\\ \\mathrm{m}$.

The binding energy divided by the number of nucleons, the **binding energy per nucleon**, tells how tightly a nucleus is held:

{{figure 0}}

- it rises steeply for light nuclei, with a peak at $${"{}^{4}\\mathrm{He}"}$;
- it is largest, about $8.8\\ \\mathrm{MeV}$, near $${"{}^{56}\\mathrm{Fe}"}$: medium nuclei are the most stable;
- it falls slowly for heavy nuclei.

So energy is released by splitting heavy nuclei (**fission**) or joining light ones (**fusion**): both move towards the top of the curve.

> **Watch out.** To judge stability, compare binding energies **per nucleon**, not total binding energies.`,
    `**核力**克服质子之间的库仑斥力，把核子结合在一起。核力很强，存在于任意两个核子之间，是**短程力**，作用范围约 $10^{-15}\\ \\mathrm{m}$。

结合能除以核子数叫**比结合能**，它反映原子核结合的牢固程度：

{{figure 0}}

- 轻核的比结合能随质量数增大而急剧增大，$${"{}^{4}\\mathrm{He}"}$ 处有一个尖峰；
- $${"{}^{56}\\mathrm{Fe}"}$ 附近最大，约 $8.8\\ \\mathrm{MeV}$：中等大小的核最稳定；
- 重核的比结合能缓慢减小。

所以重核分裂（**裂变**）或轻核结合（**聚变**）都能释放能量：两者都向曲线的顶部移动。

> **注意。** 判断原子核是否稳定要比较**比结合能**，而不是结合能。`,
  ),
  figures: [curve],
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(bindingFacts),
      t(
        "Nuclei near iron have the most binding energy per nucleon; moving towards them releases energy.",
        "铁附近的核比结合能最大；向它靠拢的核反应释放能量。",
      ),
    );
  },
};

/** nuclearBindingEnergy teaches mass defect, the mass–energy equation and the binding energy curve. */
export const nuclearBindingEnergy: TopicDef = {
  id: "nuclear-binding-energy",
  title: t("Nuclear Forces and Binding Energy", "核力与结合能"),
  summary: t(
    "Find the mass defect and binding energy of a nucleus with ΔE = Δmc² and 1 u = 931.5 MeV, and read the binding energy per nucleon curve.",
    "用 ΔE = Δmc² 和 1 u 相当于 931.5 MeV 求原子核的质量亏损和结合能，读比结合能曲线。",
  ),
  strand: "modern",
  prerequisites: ["radioactivity"],
  encompasses: [],
  intro: t(
    `Weigh a helium nucleus, then weigh two protons and two neutrons. The helium is lighter, by almost one percent of a proton.

That missing mass is the energy that binds the nucleus, by Einstein's E = mc². It is the source of the Sun's light and of nuclear power.

In this lesson we calculate binding energies and read the curve that explains fission and fusion.`,
    `称一个氦核，再称两个质子和两个中子。氦核竟然更轻，差不多轻了一个质子质量的百分之一。

由爱因斯坦的 E = mc²，减少的质量就是把原子核结合在一起的能量。它是太阳光和核能的来源。

这节课计算结合能，读能够解释裂变和聚变的比结合能曲线。`,
  ),
  knowledgePoints: [bindingEnergy, massEnergy, bindingCurve],
};

// ---------------------------------------------------------------- fission and fusion

/** Reaction is a nuclear reaction by its LaTeX, its reactants' and products' masses in u, and its kind. */
interface Reaction {
  readonly tex: string;
  readonly before: readonly string[];
  readonly after: readonly string[];
  readonly kind: Text;
}
const D = "2.014102";
const T3 = "3.016049";
const He3 = "3.016029";
const He4 = "4.002603";
const n1 = "1.008665";
const H1 = "1.007825";
const nn = "{}^{1}_{0}\\mathrm{n}";
const pp = "{}^{1}_{1}\\mathrm{H}";
const fusion = t("fusion", "聚变");
const reactions: readonly Reaction[] = [
  { tex: `${nuc(2, 1, "H")} + ${nuc(3, 1, "H")} \\to ${nuc(4, 2, "He")} + ${nn}`, before: [D, T3], after: [He4, n1], kind: fusion },
  { tex: `${nuc(2, 1, "H")} + ${nuc(2, 1, "H")} \\to ${nuc(3, 2, "He")} + ${nn}`, before: [D, D], after: [He3, n1], kind: fusion },
  { tex: `${nuc(2, 1, "H")} + ${nuc(2, 1, "H")} \\to ${nuc(3, 1, "H")} + ${pp}`, before: [D, D], after: [T3, H1], kind: fusion },
  {
    tex: `${nuc(6, 3, "Li")} + ${nn} \\to ${nuc(4, 2, "He")} + ${nuc(3, 1, "H")}`,
    before: ["6.015123", n1],
    after: [He4, T3],
    kind: t("nuclear reaction", "核反应"),
  },
  {
    tex: `${pp} + ${nuc(7, 3, "Li")} \\to 2${nuc(4, 2, "He")}`,
    before: [H1, "7.016003"],
    after: [He4, He4],
    kind: t("nuclear reaction", "核反应"),
  },
  { tex: `${nuc(3, 2, "He")} + ${nuc(2, 1, "H")} \\to ${nuc(4, 2, "He")} + ${pp}`, before: [He3, D], after: [He4, H1], kind: fusion },
  {
    tex: `${nuc(235, 92, "U")} + ${nn} \\to ${nuc(141, 56, "Ba")} + ${nuc(92, 36, "Kr")} + 3${nn}`,
    before: ["235.043930", n1],
    after: ["140.914411", "91.926156", n1, n1, n1],
    kind: t("fission", "裂变"),
  },
];
const sum = (ms: readonly string[]) => ms.reduce((a, m) => a.add(p(m)), Q.of(0));

/** releaseCases are a reaction by index and whether the energy is asked (else the mass defect). */
const releaseCases: readonly (readonly [number, boolean])[] = [
  [0, true],
  [1, true],
  [6, true],
  [2, false],
  [3, true],
  [4, true],
  [5, false],
  [0, false],
  [2, true],
  [6, false],
  [5, true],
  [3, false],
];

const energyReleased: KnowledgePointDef = {
  id: "energy-released-in-a-nuclear-reaction",
  title: t("Energy released in a nuclear reaction", "核反应释放的能量"),
  explanation: t(
    `Add up the masses before and after a reaction. If the products are lighter, the difference $\\Delta m$ is released as energy:

$$\\Delta E = \\Delta m \\times 931.5\\ \\mathrm{MeV/u}.$$

For the fusion of deuterium and tritium, $${nuc(2, 1, "H")} + ${nuc(3, 1, "H")} \\to ${nuc(4, 2, "He")} + ${nn}$:

$$\\Delta m = (2.014102 + 3.016049) - (4.002603 + 1.008665) = 0.018883\\ \\mathrm{u},$$

so $\\Delta E = 0.018883 \\times 931.5 \\approx 17.6\\ \\mathrm{MeV}$. The fission of one uranium-235 nucleus releases about $200\\ \\mathrm{MeV}$, millions of times more than any chemical reaction of one molecule.

> **Watch out.** Count every product, such as all three neutrons in fission, and subtract the masses after from the masses before.`,
    `把核反应前后的质量分别相加。若生成物较轻，差值 $\\Delta m$ 对应释放的能量：

$$\\Delta E = \\Delta m \\times 931.5\\ \\mathrm{MeV/u}.$$

例如氘氚聚变 $${nuc(2, 1, "H")} + ${nuc(3, 1, "H")} \\to ${nuc(4, 2, "He")} + ${nn}$：

$$\\Delta m = (2.014102 + 3.016049) - (4.002603 + 1.008665) = 0.018883\\ \\mathrm{u},$$

所以 $\\Delta E = 0.018883 \\times 931.5 \\approx 17.6\\ \\mathrm{MeV}$。一个铀 235 核裂变约释放 $200\\ \\mathrm{MeV}$，是一个分子化学反应的几百万倍。

> **注意。** 每个生成物都要算上，例如裂变中的三个中子；用**反应前减反应后**。`,
  ),
  generate(rng) {
    const [i, askE] = rng.cycle(releaseCases);
    const r = reactions[i] ?? reactions[0];
    if (!r) throw new Error("missing reaction");
    const mb = sum(r.before);
    const ma = sum(r.after);
    const dm = mb.sub(ma);
    const E = dm.mul(uMeV);
    const masses = t(
      `The masses before are $${r.before.join(" + ")} = ${show(mb, 9)}\\ \\mathrm{u}$, and after $${r.after.join(" + ")} = ${show(ma, 9)}\\ \\mathrm{u}$.`,
      `反应前质量 $${r.before.join(" + ")} = ${show(mb, 9)}\\ \\mathrm{u}$，反应后质量 $${r.after.join(" + ")} = ${show(ma, 9)}\\ \\mathrm{u}$。`,
    );
    const given = t(
      ` The masses of the particles, in order, are ${[...r.before, ...r.after].map((m) => `$${m}\\ \\mathrm{u}$`).join(", ")}; take $1\\ \\mathrm{u} = 931.5\\ \\mathrm{MeV}$.`,
      `各粒子的质量依次为 ${[...r.before, ...r.after].map((m) => `$${m}\\ \\mathrm{u}$`).join("、")}；$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$。`,
    );
    const lastLost = p(r.after[r.after.length - 1] ?? "0");
    return quantityProblem({
      prompt: t(
        `In the ${r.kind.en} $${r.tex}$, ${askE ? "how much energy is released" : "by how much, in u, does the total mass fall"}?${given.en}`,
        `${r.kind["zh-CN"]} $${r.tex}$ 中，${askE ? "释放的能量是多少" : "总质量减少多少 u"}？${given["zh-CN"]}`,
      ),
      answer: askE ? E : dm,
      unit: askE ? "MeV" : "",
      sigFigs: askE ? undefined : 3,
      mistakes: [
        ...(r.after.length > 2
          ? [
              {
                value: askE ? dm.add(lastLost.mul(Q.of(2))).mul(uMeV) : dm.add(lastLost.mul(Q.of(2))),
                why: t("Count all three neutrons among the products.", "生成物中的三个中子都要算上。"),
              },
            ]
          : [
              {
                value: askE ? dm.add(lastLost).mul(uMeV) : dm.add(lastLost),
                why: t("Count every product, including the light particle.", "每个生成物都要算上，包括轻粒子。"),
              },
            ]),
        ...(askE ? [{ value: dm, why: t("Multiply the mass defect by 931.5 MeV/u.", "质量亏损要乘以 931.5 MeV/u。") }] : []),
      ],
      solution: t(
        `${masses.en}

The mass defect is $\\Delta m = ${show(mb, 9)} - ${show(ma, 9)} = ${show(dm, 6)}\\ \\mathrm{u}$${askE ? `, so $\\Delta E = ${show(dm, 6)} \\times 931.5 ${approx(E)} ${show(E)}\\ \\mathrm{MeV}$` : ""}.

**Check.** The products are lighter, so energy is released: ${r.after.length > 2 ? "about 200 MeV for fission" : "tens of MeV at most for light nuclei"}. ✓`,
        `${masses["zh-CN"]}

质量亏损 $\\Delta m = ${show(mb, 9)} - ${show(ma, 9)} = ${show(dm, 6)}\\ \\mathrm{u}$${askE ? `，所以 $\\Delta E = ${show(dm, 6)} \\times 931.5 ${approx(E)} ${show(E)}\\ \\mathrm{MeV}$` : ""}。

**检验。** 生成物较轻，释放能量：${r.after.length > 2 ? "裂变约释放 200 MeV" : "轻核反应最多释放几十 MeV"}。✓`,
      ),
    });
  },
};

/** Particle is a light particle as it appears in a nuclear equation, with its name. */
type ParticleKey = "n" | "p" | "e" | "pos" | "a" | "d";
const particles: Readonly<Record<ParticleKey, Text>> = {
  n: t(`neutron $${nn}$`, `中子 $${nn}$`),
  p: t(`proton $${pp}$`, `质子 $${pp}$`),
  e: t(`electron $${el}$`, `电子 $${el}$`),
  pos: t(`positron $${"{}^{0}_{1}\\mathrm{e}"}$`, `正电子 $${"{}^{0}_{1}\\mathrm{e}"}$`),
  a: t(`α particle $${nuc(4, 2, "He")}$`, `α 粒子 $${nuc(4, 2, "He")}$`),
  d: t(`deuteron $${nuc(2, 1, "H")}$`, `氘核 $${nuc(2, 1, "H")}$`),
};

/** unknownCases are a reaction with X in it, what X is, and who first carried it out, if anyone famous did. */
const unknownCases: readonly (readonly [string, ParticleKey, string])[] = [
  [`${nuc(14, 7, "N")} + ${nuc(4, 2, "He")} \\to ${nuc(17, 8, "O")} + \\mathrm{X}`, "p", "Rutherford, 1919"],
  [`${nuc(9, 4, "Be")} + ${nuc(4, 2, "He")} \\to ${nuc(12, 6, "C")} + \\mathrm{X}`, "n", "Chadwick, 1932"],
  [`${nuc(2, 1, "H")} + ${nuc(3, 1, "H")} \\to ${nuc(4, 2, "He")} + \\mathrm{X}`, "n", ""],
  [`${nuc(235, 92, "U")} + ${nn} \\to ${nuc(144, 56, "Ba")} + ${nuc(89, 36, "Kr")} + 3\\mathrm{X}`, "n", ""],
  [`${nuc(27, 13, "Al")} + ${nuc(4, 2, "He")} \\to ${nuc(30, 15, "P")} + \\mathrm{X}`, "n", "the Joliot-Curies, 1934"],
  [`${nuc(30, 15, "P")} \\to ${nuc(30, 14, "Si")} + \\mathrm{X}`, "pos", ""],
  [`${nuc(14, 6, "C")} \\to ${nuc(14, 7, "N")} + \\mathrm{X}`, "e", ""],
  [`${nuc(6, 3, "Li")} + ${nn} \\to ${nuc(3, 1, "H")} + \\mathrm{X}`, "a", ""],
  [`${nuc(14, 7, "N")} + ${nn} \\to ${nuc(14, 6, "C")} + \\mathrm{X}`, "p", ""],
  [`${nuc(3, 2, "He")} + \\mathrm{X} \\to ${nuc(4, 2, "He")} + ${pp}`, "d", ""],
  [`${nuc(10, 5, "B")} + ${nn} \\to ${nuc(7, 3, "Li")} + \\mathrm{X}`, "a", ""],
  [`${nuc(7, 3, "Li")} + \\mathrm{X} \\to 2${nuc(4, 2, "He")}`, "p", ""],
];

/** numbersOf are the mass and charge numbers of each light particle. */
const numbersOf: Readonly<Record<ParticleKey, readonly [number, number]>> = {
  n: [1, 0],
  p: [1, 1],
  e: [0, -1],
  pos: [0, 1],
  a: [4, 2],
  d: [2, 1],
};

const identifyingParticles: KnowledgePointDef = {
  id: "identifying-the-particle-in-a-reaction",
  title: t("Finding the unknown particle in a nuclear reaction", "确定核反应中的未知粒子"),
  explanation: t(
    `Every nuclear reaction, like every decay, conserves **mass number** and **charge number**. To find an unknown particle X, balance both:

| particle | symbol | $A$ | $Z$ |
| :--- | :--- | :--- | :--- |
| neutron | $${nn}$ | 1 | 0 |
| proton | $${pp}$ | 1 | 1 |
| electron | $${"{}^{0}_{-1}\\mathrm{e}"}$ | 0 | −1 |
| positron | $${"{}^{0}_{1}\\mathrm{e}"}$ | 0 | 1 |
| α particle | $${nuc(4, 2, "He")}$ | 4 | 2 |

In $${nuc(14, 7, "N")} + ${nuc(4, 2, "He")} \\to ${nuc(17, 8, "O")} + \\mathrm{X}$, X has $A = 18 - 17 = 1$ and $Z = 9 - 8 = 1$: a **proton**, found this way by Rutherford in 1919.

> **Watch out.** A particle that appears several times, such as $3\\mathrm{X}$, shares the difference: divide by 3.`,
    `与衰变一样，核反应中**质量数**和**电荷数**都守恒。求未知粒子 X 时，两者都要配平：

| 粒子 | 符号 | $A$ | $Z$ |
| :--- | :--- | :--- | :--- |
| 中子 | $${nn}$ | 1 | 0 |
| 质子 | $${pp}$ | 1 | 1 |
| 电子 | $${"{}^{0}_{-1}\\mathrm{e}"}$ | 0 | −1 |
| 正电子 | $${"{}^{0}_{1}\\mathrm{e}"}$ | 0 | 1 |
| α 粒子 | $${nuc(4, 2, "He")}$ | 4 | 2 |

在 $${nuc(14, 7, "N")} + ${nuc(4, 2, "He")} \\to ${nuc(17, 8, "O")} + \\mathrm{X}$ 中，X 的 $A = 18 - 17 = 1$，$Z = 9 - 8 = 1$：是**质子**，卢瑟福于 1919 年用这个反应发现了质子。

> **注意。** 粒子出现多次时，例如 $3\\mathrm{X}$，差值要平均分给它们：除以 3。`,
  ),
  generate(rng) {
    const [tex, answer, who] = rng.cycle(unknownCases);
    const [A, Z] = numbersOf[answer];
    const others = (Object.keys(particles) as ParticleKey[]).filter((k) => k !== answer && k !== "d");
    const wrongKeys =
      answer === "d" ? others.slice(0, 3) : [others[0], others[1], others[2]].filter((k): k is ParticleKey => k !== undefined);
    const famous = who
      ? t(
          ` This reaction was first carried out by ${who}.`,
          `这个反应最早由${who.replace("Rutherford, 1919", "卢瑟福于 1919 年").replace("Chadwick, 1932", "查德威克于 1932 年").replace("the Joliot-Curies, 1934", "约里奥-居里夫妇于 1934 年")}完成。`,
        )
      : t("", "");
    return choiceProblem(rng, {
      prompt: t(`What is the particle X in $${tex}$?`, `$${tex}$ 中的粒子 X 是什么？`),
      correct: particles[answer],
      wrong: wrongKeys.map((k) => {
        const [a, z] = numbersOf[k];
        return {
          text: particles[k],
          why: t(
            `That has $A = ${a}$, $Z = ${z}$; X needs $A = ${A}$, $Z = ${Z}$.`,
            `它的 $A = ${a}$，$Z = ${z}$；X 需要 $A = ${A}$，$Z = ${Z}$。`,
          ),
        };
      }),
      solution: t(
        `Balance the mass numbers and the charge numbers on both sides of $${tex}$: X must have $A = ${A}$ and $Z = ${Z}$.

That is the **${particles[answer].en}**.${famous.en}

**Check.** With X put in, the totals of $A$ and of $Z$ are the same on both sides. ✓`,
        `方程 $${tex}$ 两边的质量数和电荷数分别守恒：X 的 $A = ${A}$，$Z = ${Z}$。

所以 X 是**${particles[answer]["zh-CN"]}**。${famous["zh-CN"]}

**检验。** 代入 X 后，两边质量数之和、电荷数之和都相等。✓`,
      ),
    });
  },
};

const reactorFacts: readonly Fact[] = [
  fact(
    ["What keeps the fission of uranium-235 going in a chain reaction?", "铀 235 的链式反应靠什么维持？"],
    ["Each fission releases 2 or 3 neutrons that cause further fissions", "每次裂变放出 2～3 个中子，引起新的裂变"],
    [
      ["Heat from the reactor", "反应堆的热量"],
      ["Electrons from the uranium", "铀放出的电子"],
      ["γ rays", "γ 射线"],
    ],
    [
      "If at least one neutron from each fission splits another nucleus, the reaction keeps itself going.",
      "只要每次裂变放出的中子中至少有一个引起新的裂变，反应就能自行维持。",
    ],
  ),
  fact(
    ["What is the critical mass of uranium?", "铀的临界体积指什么？"],
    ["The least amount in which a chain reaction can keep going", "能够发生链式反应的铀块的最小体积"],
    [
      ["The mass at which uranium melts", "铀熔化时的质量"],
      ["The mass of one uranium atom", "一个铀原子的质量"],
      ["The mass lost in fission", "裂变中亏损的质量"],
    ],
    [
      "In a small piece too many neutrons escape through the surface before causing fissions.",
      "铀块太小，太多的中子从表面逸出，来不及引起裂变。",
    ],
  ),
  fact(
    ["What do the control rods of a reactor do?", "核反应堆中控制棒的作用是什么？"],
    ["Absorb neutrons to control the rate of fission", "吸收中子，控制反应速度"],
    [
      ["Slow the neutrons down", "使中子减速"],
      ["Carry the heat away", "带走热量"],
      ["Block the radiation", "屏蔽射线"],
    ],
    [
      "Control rods of cadmium or boron absorb neutrons; pushing them in slows the chain reaction.",
      "控制棒用镉或硼制成，能吸收中子；插入越深，链式反应越慢。",
    ],
  ),
  fact(
    ["What does the moderator of a reactor do?", "核反应堆中慢化剂的作用是什么？"],
    ["Slows fast neutrons so that uranium-235 captures them more easily", "使快中子减速，更容易被铀 235 俘获"],
    [
      ["Absorbs all the neutrons", "吸收全部中子"],
      ["Speeds the neutrons up", "使中子加速"],
      ["Cools the reactor", "冷却反应堆"],
    ],
    [
      "Water, heavy water or graphite slows neutrons by collisions; slow neutrons cause fission of uranium-235 far more readily.",
      "水、重水或石墨通过碰撞使中子减速；慢中子更容易使铀 235 裂变。",
    ],
  ),
  fact(
    ["Why does fusion need temperatures of millions of kelvin?", "为什么聚变需要几百万开尔文的高温？"],
    ["So that the nuclei move fast enough to overcome their Coulomb repulsion", "使原子核有足够的动能克服库仑斥力"],
    [
      ["To melt the fuel", "使燃料熔化"],
      ["To give out neutrons", "放出中子"],
      ["To ionize the electrons only", "只是为了使电子电离"],
    ],
    [
      "The nuclear force acts only at 10⁻¹⁵ m; to get that close, the positive nuclei must collide very fast. Fusion is therefore called a thermonuclear reaction.",
      "核力只在 10⁻¹⁵ m 内起作用；带正电的原子核必须高速碰撞才能靠得这么近。所以聚变又叫热核反应。",
    ],
  ),
  fact(
    ["What is the source of the Sun's energy?", "太阳能量的来源是什么？"],
    ["Fusion of hydrogen into helium", "氢聚变成氦"],
    [
      ["Fission of uranium", "铀的裂变"],
      ["Burning of hydrogen in oxygen", "氢在氧气中燃烧"],
      ["Radioactive decay of radium", "镭的衰变"],
    ],
    [
      "In the Sun's hot core, four protons in effect fuse into one helium-4 nucleus, releasing about 26.7 MeV.",
      "在太阳高温的核心，四个质子相当于聚变为一个氦 4 核，释放约 26.7 MeV 的能量。",
    ],
  ),
  fact(
    ["Which kind of nuclear reaction do today's nuclear power stations use?", "现在的核电站利用哪种核反应？"],
    ["Fission of heavy nuclei", "重核裂变"],
    [
      ["Fusion of light nuclei", "轻核聚变"],
      ["α decay", "α 衰变"],
      ["Chemical combustion", "化学燃烧"],
    ],
    [
      "Controlled fusion is still being developed; power stations run controlled chain reactions of uranium fission.",
      "可控聚变仍在研究中；核电站利用可控的铀核裂变链式反应。",
    ],
  ),
  fact(
    [
      "Per nucleon of fuel, which releases more energy: fusion of hydrogen isotopes or fission of uranium?",
      "按每个核子计算，氢的同位素聚变与铀核裂变哪个释放能量多？",
    ],
    ["Fusion, several times more", "聚变，多好几倍"],
    [
      ["Fission", "裂变"],
      ["They are equal", "相等"],
      ["Neither releases energy", "都不释放能量"],
    ],
    [
      "D–T fusion releases 17.6 MeV for 5 nucleons, about 3.5 MeV each; uranium fission about 200 MeV for 236, under 1 MeV each.",
      "氘氚聚变 5 个核子释放 17.6 MeV，每个约 3.5 MeV；铀裂变 236 个核子约 200 MeV，每个不到 1 MeV。",
    ],
  ),
  fact(
    ["Why is controlled fusion attractive as a source of energy?", "可控聚变作为能源有什么优点？"],
    ["Its fuel is plentiful in seawater and it leaves little radioactive waste", "燃料（海水中的氘）储量丰富，放射性废料少"],
    [
      ["It works at room temperature", "在室温下就能进行"],
      ["It needs no fuel", "不需要燃料"],
      ["It is already in every power station", "已用于所有电站"],
    ],
    [
      "Deuterium is abundant in water, and fusion's main product, helium, is not radioactive.",
      "氘在水中储量丰富，聚变的主要产物氦没有放射性。",
    ],
  ),
  fact(
    ["What device confines a hot plasma with magnetic fields for fusion research?", "用磁场约束高温等离子体进行聚变研究的装置叫什么？"],
    ["A tokamak", "托卡马克"],
    [
      ["A cyclotron", "回旋加速器"],
      ["A mass spectrometer", "质谱仪"],
      ["A cloud chamber", "云室"],
    ],
    [
      "No material wall survives millions of kelvin; a tokamak holds the charged plasma in a ring-shaped magnetic field.",
      "任何材料都承受不了上亿开尔文的高温；托卡马克用环形磁场约束带电的等离子体。",
    ],
  ),
  fact(
    ["Who discovered the fission of uranium, in 1938?", "1938 年谁发现了铀核裂变？"],
    ["Hahn and Strassmann", "哈恩和斯特拉斯曼"],
    [
      ["Einstein", "爱因斯坦"],
      ["Rutherford", "卢瑟福"],
      ["Bohr", "玻尔"],
    ],
    [
      "They found barium among the products of uranium struck by neutrons; Meitner and Frisch explained it as the nucleus splitting.",
      "他们在用中子轰击铀的产物中发现了钡；迈特纳和弗里施解释为铀核发生了分裂。",
    ],
  ),
];

const reactors: KnowledgePointDef = {
  id: "reactors-and-fusion",
  title: t("Chain reactions, reactors and fusion", "链式反应、核反应堆与聚变"),
  explanation: t(
    `**Fission.** A slow neutron splits a uranium-235 nucleus into two medium nuclei, releasing about $200\\ \\mathrm{MeV}$ and **2 or 3 neutrons**, which can split more nuclei: a **chain reaction**. It runs only in a piece larger than the **critical mass**. In a **reactor**:

- the **moderator** (water, heavy water or graphite) slows the neutrons;
- **control rods** (cadmium, boron) absorb neutrons to set the rate;
- the **coolant** carries the heat to make steam; thick **shielding** stops the radiation.

**Fusion.** Light nuclei join, such as $${nuc(2, 1, "H")} + ${nuc(3, 1, "H")} \\to ${nuc(4, 2, "He")} + ${nn}$. They must collide fast enough to overcome their repulsion, which needs millions of kelvin: a **thermonuclear** reaction. It powers the Sun; on Earth, **tokamaks** try to confine the hot plasma with magnetic fields.

> **Watch out.** Control rods absorb neutrons; the moderator only slows them.`,
    `**裂变。** 慢中子使铀 235 核分裂为两个中等质量的核，释放约 $200\\ \\mathrm{MeV}$ 的能量，并放出 **2～3 个中子**，它们又能引起新的裂变：这就是**链式反应**。铀块的体积大于**临界体积**时才能发生链式反应。在**核反应堆**中：

- **慢化剂**（水、重水或石墨）使中子减速；
- **控制棒**（镉、硼）吸收中子，控制反应速度；
- **冷却剂**把热量带出，产生蒸汽；厚厚的**屏蔽层**挡住射线。

**聚变。** 轻核结合成较重的核，例如 $${nuc(2, 1, "H")} + ${nuc(3, 1, "H")} \\to ${nuc(4, 2, "He")} + ${nn}$。原子核必须高速碰撞才能克服库仑斥力，需要几百万开尔文的高温，所以聚变又叫**热核反应**。太阳靠聚变发光；在地球上，**托卡马克**尝试用磁场约束高温等离子体。

> **注意。** 控制棒吸收中子；慢化剂只是使中子减速。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(reactorFacts),
      t(
        "Fission chains are set by neutrons; fusion needs great heat to overcome the repulsion.",
        "裂变链式反应由中子维持；聚变需要高温来克服库仑斥力。",
      ),
    );
  },
};

/** fissionAndFusion teaches the energy of nuclear reactions, balancing them, and reactors and fusion. */
export const fissionAndFusion: TopicDef = {
  id: "fission-and-fusion",
  title: t("Fission and Fusion", "核裂变与核聚变"),
  summary: t(
    "Find the energy released in a nuclear reaction from its masses, identify unknown particles by conserving mass and charge numbers, and describe reactors and fusion.",
    "由质量求核反应释放的能量，根据质量数和电荷数守恒确定未知粒子，描述核反应堆和聚变。",
  ),
  strand: "modern",
  prerequisites: ["nuclear-binding-energy", "nuclear-decay"],
  encompasses: [],
  intro: t(
    `One kilogram of uranium-235, fully split, gives as much energy as burning about 2700 tonnes of coal. The Sun, fusing hydrogen, loses four million tonnes of mass every second and will keep shining for billions of years.

Both draw on the same source: the binding energy of nuclei, released by moving towards the most stable nuclei, near iron.

In this lesson we calculate the energy of nuclear reactions and see how reactors and fusion work.`,
    `1 kg 铀 235 全部裂变，释放的能量相当于燃烧约 2700 吨煤。太阳通过氢的聚变，每秒减少四百万吨质量，还能再照耀几十亿年。

两者的能量来源相同：原子核的结合能，在向最稳定的铁附近的核转变时释放出来。

这节课计算核反应释放的能量，了解核反应堆和聚变。`,
  ),
  knowledgePoints: [energyReleased, identifyingParticles, reactors],
};
