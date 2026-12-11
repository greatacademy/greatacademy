import type { Figure, KnowledgePointDef, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import {
  approx,
  choiceProblem,
  concaveLens,
  convexLens,
  doubleSlit,
  fringes,
  prism,
  qty,
  quantityProblem,
  refraction,
  semicircularBlock,
  show,
} from "@ga/subject-physics";

/** ten is a power of ten as an exact Q. */
const ten = (n: number) => Q.of(10).pow(n);
/** sci reads a floating-point result, such as one with a square root in it, as an exact Q to ten significant figures. */
function sci(x: number): Q {
  const [m = "0", ex = "0"] = x.toExponential(9).split("e");
  return Q.parse(m).mul(ten(Number(ex)));
}
const p = (s: string) => Q.parse(s);
/** c is the speed of light in a vacuum the problems use, in m/s. */
const c = Q.of(3).mul(ten(8));
const nm = ten(-9);
const mm = ten(-3);

/** Index is a refractive index: its exact value, as LaTeX, and as a figure writes it. */
interface Index {
  readonly v: Q;
  readonly tex: string;
  readonly fig: string;
}
const idx = (s: string): Index => ({ v: p(s), tex: s, fig: s });
const root = (k: number): Index => ({ v: sci(Math.sqrt(k)), tex: `\\sqrt{${k}}`, fig: `√${k}` });
const frac = (a: number, b: number): Index => ({ v: Q.of(a, b), tex: `\\frac{${a}}{${b}}`, fig: `${a}/${b}` });
/** root6half is √6/2 ≈ 1.225, the index that turns 45° into 60°. */
const root6half: Index = { v: sci(Math.sqrt(6) / 2), tex: "\\frac{\\sqrt{6}}{2}", fig: "√6/2" };

/** sines are the sines of the angles problems use, exact where they can be, with the school convention sin 37° = 0.6. */
const sines: Readonly<Record<number, { readonly v: Q; readonly tex: string }>> = {
  0: { v: Q.of(0), tex: "0" },
  30: { v: p("0.5"), tex: "\\frac{1}{2}" },
  37: { v: p("0.6"), tex: "0.6" },
  45: { v: sci(Math.SQRT1_2), tex: "\\frac{\\sqrt{2}}{2}" },
  53: { v: p("0.8"), tex: "0.8" },
  60: { v: sci(Math.sqrt(3) / 2), tex: "\\frac{\\sqrt{3}}{2}" },
  90: { v: Q.one, tex: "1" },
};
const sinQ = (d: number) => sines[d]?.v ?? sci(Math.sin((d * Math.PI) / 180));
const sinTex = (d: number) => sines[d]?.tex ?? approx(sinQ(d), 3);
/** trigNote states the school values of sin 37° and sin 53° when a problem uses them. */
const trigNote = (...degrees: readonly number[]) =>
  degrees.some((d) => d === 37 || d === 53)
    ? t(" (Take $\\sin 37^{\\circ} = 0.6$ and $\\sin 53^{\\circ} = 0.8$.)", "（取 $\\sin 37^{\\circ} = 0.6$，$\\sin 53^{\\circ} = 0.8$。）")
    : t("", "");
const deg = (d: number | string) => `${d}^{\\circ}`;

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

/** outcomeProblem asks which of a few labelled outcomes happens, the wrong ones explained by `reason`. */
function outcomeProblem<K extends string>(rng: Rng, prompt: Text, answer: K, labels: Readonly<Record<K, Text>>, reason: Text, check: Text) {
  const keys = Object.keys(labels) as K[];
  return choiceProblem(rng, {
    prompt,
    correct: labels[answer],
    wrong: keys.filter((k) => k !== answer).map((k) => ({ text: labels[k], why: reason })),
    solution: t(
      `${reason.en}

So the answer is **${labels[answer].en}**.

**Check.** ${check.en} ✓`,
      `${reason["zh-CN"]}

所以答案是**${labels[answer]["zh-CN"]}**。

**检验。** ${check["zh-CN"]}✓`,
    ),
  });
}

// ---------------------------------------------------------------- Snell's law

const indexCases: readonly (readonly [number, number])[] = [
  [60, 30],
  [45, 30],
  [53, 37],
  [60, 45],
  [53, 30],
  [37, 30],
  [60, 37],
  [45, 37],
  [53, 45],
  [60, 53],
];

const indexFromAngles: KnowledgePointDef = {
  id: "refractive-index-from-angles",
  title: t("The refractive index from the angles", "由入射角和折射角求折射率"),
  explanation: t(
    `When light passes from air (or a vacuum) into a material, the sines of the angle of incidence $i$ and the angle of refraction $r$, both measured from the **normal**, are in a fixed ratio, the material's **refractive index**:

$$n = \\frac{\\sin i}{\\sin r}.$$

This is **Snell's law**. For water $n \\approx 1.33$, for glass about $1.5$, for diamond $2.42$. Since light bends towards the normal on entering a material, $r < i$ and $n > 1$.

More generally, between any two media $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$, with air counted as $n = 1$.

> **Watch out.** It is the ratio of the sines, not of the angles: $\\frac{60^{\\circ}}{30^{\\circ}} = 2$, but $\\frac{\\sin 60^{\\circ}}{\\sin 30^{\\circ}} = \\sqrt{3} \\approx 1.73$.`,
    `光从空气（或真空）射入某种介质时，入射角 $i$ 与折射角 $r$（都从**法线**量起）的正弦之比是一个常数，叫作这种介质的**折射率**：

$$n = \\frac{\\sin i}{\\sin r}.$$

这就是**折射定律**（斯涅耳定律）。水的折射率约为 $1.33$，玻璃约为 $1.5$，金刚石为 $2.42$。光射入介质时向法线偏折，$r < i$，所以 $n > 1$。

一般地，在任意两种介质之间有 $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$，空气的折射率取 $1$。

> **注意。** 是正弦之比，不是角度之比：$\\frac{60^{\\circ}}{30^{\\circ}} = 2$，而 $\\frac{\\sin 60^{\\circ}}{\\sin 30^{\\circ}} = \\sqrt{3} \\approx 1.73$。`,
  ),
  generate(rng) {
    const [i, r] = rng.cycle(indexCases);
    const n = sinQ(i).div(sinQ(r));
    const note = trigNote(i, r);
    const problem = quantityProblem({
      prompt: t(
        `A ray of light passes from air into a transparent plastic, as shown. The angle of incidence is $${deg(i)}$ and the angle of refraction is $${deg(r)}$. What is the refractive index of the plastic?${note.en}`,
        `一束光从空气射入某种透明塑料，如图所示。入射角为 $${deg(i)}$，折射角为 $${deg(r)}$。这种塑料的折射率是多少？${note["zh-CN"]}`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        { value: Q.of(i, r), why: t("Snell's law uses the sines of the angles, not the angles.", "折射定律用的是角的正弦，不是角本身。") },
        {
          value: sinQ(r).div(sinQ(i)),
          why: t(
            "The angle in air goes on top: $n = \\frac{\\sin i}{\\sin r}$, which is more than 1.",
            "空气中的角在分子上：$n = \\frac{\\sin i}{\\sin r}$，大于 1。",
          ),
        },
      ],
      solution: t(
        `Both angles are measured from the normal, and the light goes from air into the plastic, so by Snell's law

$$n = \\frac{\\sin i}{\\sin r} = \\frac{${sinTex(i)}}{${sinTex(r)}} \\approx ${approx(n, 3)}.$$

**Check.** The light bends towards the normal on entering the plastic, so $n$ should be more than 1: $${approx(n, 3)} > 1$. ✓`,
        `两个角都从法线量起，光从空气射入塑料，由折射定律

$$n = \\frac{\\sin i}{\\sin r} = \\frac{${sinTex(i)}}{${sinTex(r)}} \\approx ${approx(n, 3)}.$$

**检验。** 光射入塑料时向法线偏折，$n$ 应大于 1：$${approx(n, 3)} > 1$。✓`,
      ),
    });
    return {
      ...problem,
      figure: {
        svg: refraction({
          incidence: i,
          refraction: r,
          upper: "n = 1",
          lower: "n = ?",
          denser: "lower",
          labels: { incident: `${i}°`, refracted: `${r}°` },
        }),
        alt: t(
          `A ray in air meets a flat plastic surface at ${i}° to the dashed normal and goes on in the plastic at ${r}° to it.`,
          `空气中的一束光射到塑料的平面上，与虚线法线成 ${i}°，进入塑料后与法线成 ${r}°。`,
        ),
      },
    };
  },
};

/** RefractionCase is a refractive index, the angle of incidence, the angle of refraction, and whether the light goes from air into the material (or out of it into air). */
const angleCases: readonly (readonly [Index, number, number, boolean])[] = [
  [root(3), 60, 30, true],
  [root(3), 30, 60, false],
  [root(2), 45, 30, true],
  [root(2), 30, 45, false],
  [frac(4, 3), 53, 37, true],
  [frac(4, 3), 37, 53, false],
  [idx("1.6"), 53, 30, true],
  [idx("1.6"), 30, 53, false],
  [idx("1.2"), 37, 30, true],
  [idx("1.2"), 30, 37, false],
  [root6half, 60, 45, true],
  [root6half, 45, 60, false],
];

const angleOfRefraction: KnowledgePointDef = {
  id: "angle-of-refraction",
  title: t("Finding the angle of refraction", "求折射角"),
  explanation: t(
    `Snell's law between air ($n = 1$) and a material of index $n$ reads

$$\\sin\\theta_{\\text{air}} = n \\sin\\theta_{\\text{material}},$$

whichever way the light goes: light paths are **reversible**. So:

- **into** the material, $\\sin r = \\frac{\\sin i}{n}$, and the ray bends towards the normal;
- **out of** the material into air, $\\sin r = n \\sin i$, and the ray bends away from the normal.

For example, light leaving glass of $n = \\sqrt{3}$ at $i = 30^{\\circ}$ has $\\sin r = \\sqrt{3} \\times \\frac{1}{2} = \\frac{\\sqrt{3}}{2}$, so $r = 60^{\\circ}$.

> **Watch out.** The angle in air is always the larger one; check which side of the boundary each angle is on before you divide or multiply by $n$.`,
    `空气（$n = 1$）与折射率为 $n$ 的介质之间，折射定律可写成

$$\\sin\\theta_{\\text{空气}} = n \\sin\\theta_{\\text{介质}},$$

不论光从哪一侧射来都成立：光路是**可逆**的。所以：

- 光**射入**介质时，$\\sin r = \\frac{\\sin i}{n}$，光线向法线偏折；
- 光从介质**射出**到空气中时，$\\sin r = n \\sin i$，光线偏离法线。

例如，光从 $n = \\sqrt{3}$ 的玻璃中以 $i = 30^{\\circ}$ 射出，$\\sin r = \\sqrt{3} \\times \\frac{1}{2} = \\frac{\\sqrt{3}}{2}$，所以 $r = 60^{\\circ}$。

> **注意。** 空气中的角总是较大的那个；先弄清每个角在界面哪一侧，再决定除以还是乘以 $n$。`,
  ),
  generate(rng) {
    const [n, i, r, into] = rng.cycle(angleCases);
    const note = trigNote(i, r);
    const problem = quantityProblem({
      prompt: into
        ? t(
            `Light in air meets the flat surface of a material of refractive index $${n.tex}$ at an angle of incidence of $${deg(i)}$, as shown. What is the angle of refraction?${note.en}`,
            `空气中的光以 $${deg(i)}$ 的入射角射到折射率为 $${n.tex}$ 的介质平面上，如图所示。折射角是多少？${note["zh-CN"]}`,
          )
        : t(
            `Light inside a material of refractive index $${n.tex}$ meets its flat surface with air at an angle of incidence of $${deg(i)}$, as shown. At what angle to the normal does it leave into the air?${note.en}`,
            `折射率为 $${n.tex}$ 的介质中的光以 $${deg(i)}$ 的入射角射到它与空气的平面分界面上，如图所示。光射入空气后与法线的夹角是多少？${note["zh-CN"]}`,
          ),
      answer: Q.of(r),
      unit: "°",
      mistakes: [
        {
          value: Q.of(i),
          why: t("The ray bends at the boundary unless it meets it along the normal.", "除非沿法线入射，光在分界面上要发生偏折。"),
        },
        {
          value: Q.of(90 - r),
          why: t("Angles of refraction are measured from the normal, not from the surface.", "折射角从法线量起，不是从界面量起。"),
        },
      ],
      solution: into
        ? t(
            `Going into the material, $\\sin i = n \\sin r$, so

$$\\sin r = \\frac{\\sin i}{n} = \\frac{${sinTex(i)}}{${n.tex}} = ${sinTex(r)}, \\qquad r = ${deg(r)}.$$

**Check.** The ray bends towards the normal on entering the denser material: $${deg(r)} < ${deg(i)}$. ✓`,
            `光射入介质，$\\sin i = n \\sin r$，所以

$$\\sin r = \\frac{\\sin i}{n} = \\frac{${sinTex(i)}}{${n.tex}} = ${sinTex(r)}, \\qquad r = ${deg(r)}.$$

**检验。** 光射入光密介质时向法线偏折：$${deg(r)} < ${deg(i)}$。✓`,
          )
        : t(
            `Leaving the material into air, the angle in air is the larger: $\\sin r = n \\sin i$, so

$$\\sin r = ${n.tex} \\times ${sinTex(i)} = ${sinTex(r)}, \\qquad r = ${deg(r)}.$$

**Check.** The ray bends away from the normal on leaving the denser material: $${deg(r)} > ${deg(i)}$. ✓`,
            `光从介质射入空气，空气中的角较大：$\\sin r = n \\sin i$，所以

$$\\sin r = ${n.tex} \\times ${sinTex(i)} = ${sinTex(r)}, \\qquad r = ${deg(r)}.$$

**检验。** 光从光密介质射出时偏离法线：$${deg(r)} > ${deg(i)}$。✓`,
          ),
    });
    return {
      ...problem,
      figure: {
        svg: refraction({
          incidence: i,
          refraction: r,
          upper: into ? "n = 1" : `n = ${n.fig}`,
          lower: into ? `n = ${n.fig}` : "n = 1",
          denser: into ? "lower" : "upper",
          labels: { incident: `${i}°`, refracted: "?" },
        }),
        alt: t(
          `A ray meets a flat boundary at ${i}° to the dashed normal and goes on into the other medium at an unknown angle.`,
          `一束光以与虚线法线成 ${i}° 的角射到平面分界面上，进入另一种介质，折射角未知。`,
        ),
      },
    };
  },
};

/** media are materials with their refractive indices, for questions on which way light bends. */
const media = {
  air: { name: t("air", "空气"), n: 1 },
  water: { name: t("water", "水"), n: 1.33 },
  glass: { name: t("glass", "玻璃"), n: 1.5 },
  diamond: { name: t("diamond", "金刚石"), n: 2.42 },
  ice: { name: t("ice", "冰"), n: 1.31 },
} as const;
type Medium = keyof typeof media;

const bendCases: readonly (readonly [Medium, Medium, boolean])[] = [
  ["air", "water", false],
  ["water", "air", false],
  ["glass", "water", false],
  ["water", "glass", false],
  ["air", "glass", true],
  ["diamond", "glass", false],
  ["glass", "diamond", false],
  ["ice", "air", false],
  ["air", "diamond", false],
  ["glass", "air", false],
  ["glass", "water", true],
  ["water", "ice", false],
];

const whichWayItBends: KnowledgePointDef = {
  id: "towards-or-away-from-the-normal",
  title: t("Towards or away from the normal", "靠近还是偏离法线"),
  explanation: t(
    `Of two media, the one with the larger refractive index is **optically denser**. By $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$, the angle is smaller in the denser medium:

- light going into an optically **denser** medium bends **towards** the normal;
- light going into an optically **less dense** medium bends **away from** the normal;
- light meeting the boundary **along the normal** ($i = 0$) goes straight on, whatever the media.

Optical density is about the refractive index, not the mass density: oil floats on water, yet has the larger index.

> **Watch out.** Compare the two indices; it is not "into a solid" or "into water" that decides it.`,
    `两种介质中，折射率较大的叫**光密介质**，较小的叫**光疏介质**。由 $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$，光密介质中的角较小：

- 光射入**光密**介质时，**靠近**法线偏折；
- 光射入**光疏**介质时，**偏离**法线偏折；
- 光**沿法线**射到分界面（$i = 0$）时，不论什么介质都不偏折。

光密光疏只看折射率，与密度无关：油浮在水面上，折射率却比水大。

> **注意。** 要比较两种介质的折射率，而不是看它是不是"射入固体"或"射入水中"。`,
  ),
  generate(rng) {
    const [from, to, square] = rng.cycle(bendCases);
    const [a, b] = [media[from], media[to]];
    const answer = square ? "none" : b.n > a.n ? "towards" : "away";
    return outcomeProblem(
      rng,
      t(
        `Light passes from ${a.name.en} ($n = ${a.n}$) into ${b.name.en} ($n = ${b.n}$)${square ? ", meeting the boundary along the normal" : " at an angle of incidence of $40^{\\circ}$"}. Which way does it bend?`,
        `光从${a.name["zh-CN"]}（$n = ${a.n}$）射入${b.name["zh-CN"]}（$n = ${b.n}$），${square ? "沿法线射到分界面上" : "入射角为 $40^{\\circ}$"}。光怎样偏折？`,
      ),
      answer,
      {
        towards: t("Towards the normal", "靠近法线偏折"),
        away: t("Away from the normal", "偏离法线偏折"),
        none: t("It does not bend", "不偏折"),
      },
      square
        ? t(
            "Light meeting a boundary along the normal has $i = 0$, so $\\sin r = 0$ too: it goes straight on.",
            "光沿法线射到分界面上，$i = 0$，所以 $\\sin r = 0$：光沿直线传播。",
          )
        : t(
            `The light goes into a medium of ${b.n > a.n ? "larger" : "smaller"} refractive index, $${b.n} ${b.n > a.n ? ">" : "<"} ${a.n}$. By $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$, the angle is ${b.n > a.n ? "smaller" : "larger"} in ${b.name.en}.`,
            `光射入折射率${b.n > a.n ? "较大" : "较小"}的介质，$${b.n} ${b.n > a.n ? ">" : "<"} ${a.n}$。由 $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$，在${b.name["zh-CN"]}中的角${b.n > a.n ? "较小" : "较大"}。`,
          ),
      t("The angle is always smaller on the side of the larger index.", "折射率大的一侧，角总是较小。"),
    );
  },
};

/** snellsLaw teaches Snell's law: refractive index from angles, angles from the index, and the way light bends. */
export const snellsLaw: TopicDef = {
  id: "snells-law",
  title: t("Snell's Law of Refraction", "光的折射定律"),
  summary: t(
    "Use n = sin i / sin r to find refractive indices and angles of refraction, and tell which way light bends at a boundary.",
    "用 n = sin i / sin r 求折射率和折射角，判断光在分界面上怎样偏折。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["refraction"],
  encompasses: [{ topic: "refraction", weight: 0.3 }],
  intro: t(
    `A straw in a glass of water looks broken, and a pool looks shallower than it is. Light changes direction where it crosses from one material into another.

In 1621 Willebrord Snell found the exact rule: not the angles, but their sines, keep a fixed ratio. That one number, the refractive index, describes how strongly a material bends light.

In this lesson we use Snell's law to find refractive indices and angles.`,
    `插在水杯里的吸管看起来折断了，池水看起来比实际浅。光从一种介质进入另一种介质时，传播方向会发生改变。

1621 年斯涅耳找到了准确的规律：保持比值不变的不是角，而是角的正弦。这个比值就是折射率，它描述了介质使光偏折的本领。

这节课用折射定律求折射率和折射角。`,
  ),
  knowledgePoints: [indexFromAngles, angleOfRefraction, whichWayItBends],
};

// ---------------------------------------------------------------- refractive index and speed

/** Material is a medium named for problems, with its refractive index and the speed of light in it in units of 10⁸ m/s. */
const speedCases: readonly (readonly [Text, Index, string, boolean])[] = [
  [t("glass", "玻璃"), idx("1.5"), "2", true],
  [t("water", "水"), frac(4, 3), "2.25", true],
  [t("diamond", "金刚石"), idx("2.4"), "1.25", true],
  [t("a plastic", "某种塑料"), idx("1.6"), "1.875", true],
  [t("a crystal", "某种晶体"), idx("1.2"), "2.5", true],
  [t("glass", "玻璃"), idx("1.5"), "2", false],
  [t("water", "水"), frac(4, 3), "2.25", false],
  [t("diamond", "金刚石"), idx("2.4"), "1.25", false],
  [t("a plastic", "某种塑料"), idx("1.6"), "1.875", false],
  [t("a crystal", "某种晶体"), idx("1.2"), "2.5", false],
  [t("an oil", "某种油"), idx("1.25"), "2.4", true],
  [t("an oil", "某种油"), idx("1.25"), "2.4", false],
];

const speedInAMedium: KnowledgePointDef = {
  id: "speed-of-light-in-a-medium",
  title: t("The speed of light in a medium, n = c/v", "光在介质中的速度 n = c/v"),
  explanation: t(
    `Light is slower in a material than in a vacuum, and the refractive index tells how much:

$$n = \\frac{c}{v}, \\qquad v = \\frac{c}{n},$$

with $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$. In glass of $n = 1.5$, light travels at $2.0 \\times 10^8\\ \\mathrm{m/s}$. This is why light bends: the part of a wavefront that enters the slower medium first falls behind.

> **Watch out.** Since $n > 1$, the speed in a material is always less than $c$: divide by $n$, do not multiply.`,
    `光在介质中比在真空中传播得慢，折射率表示慢了多少：

$$n = \\frac{c}{v}, \\qquad v = \\frac{c}{n},$$

其中 $c = 3.0 \\times 10^8\\ \\mathrm{m/s}$。在 $n = 1.5$ 的玻璃中，光速为 $2.0 \\times 10^8\\ \\mathrm{m/s}$。光发生折射正是因为波面先进入慢速介质的部分落在了后面。

> **注意。** 因为 $n > 1$，光在介质中的速度总小于 $c$：要除以 $n$，不能乘。`,
  ),
  generate(rng) {
    const [name, n, vs, askV] = rng.cycle(speedCases);
    const v = p(vs).mul(ten(8));
    if (askV)
      return quantityProblem({
        prompt: t(
          `The refractive index of ${name.en} is $${n.tex}$. How fast does light travel in it?`,
          `${name["zh-CN"]}的折射率为 $${n.tex}$。光在其中的传播速度是多少？`,
        ),
        answer: v,
        unit: "m/s",
        mistakes: [
          { value: c.mul(n.v), why: t("Light is slower in a material: $v = \\frac{c}{n}$.", "光在介质中变慢：$v = \\frac{c}{n}$。") },
        ],
        solution: t(
          `From $n = \\frac{c}{v}$,

$$v = \\frac{c}{n} = \\frac{3.0 \\times 10^8}{${n.tex}} = ${qty(v, "m/s")}.$$

**Check.** $\\frac{c}{v} = \\frac{3.0 \\times 10^8}{${show(v)}} = ${approx(n.v, 3)}$, the index. ✓`,
          `由 $n = \\frac{c}{v}$，

$$v = \\frac{c}{n} = \\frac{3.0 \\times 10^8}{${n.tex}} = ${qty(v, "m/s")}.$$

**检验。** $\\frac{c}{v} = \\frac{3.0 \\times 10^8}{${show(v)}} = ${approx(n.v, 3)}$，等于折射率。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `Light travels through ${name.en} at $${qty(v, "m/s")}$. What is the refractive index of ${name.en}?`,
        `光在${name["zh-CN"]}中的传播速度为 $${qty(v, "m/s")}$。${name["zh-CN"]}的折射率是多少？`,
      ),
      answer: n.v,
      unit: "",
      mistakes: [{ value: v.div(c), why: t("The index is $\\frac{c}{v}$, which is more than 1.", "折射率是 $\\frac{c}{v}$，大于 1。") }],
      solution: t(
        `The refractive index compares the speed in a vacuum with the speed in the material:

$$n = \\frac{c}{v} = \\frac{3.0 \\times 10^8}{${show(v)}} \\approx ${approx(n.v, 3)}.$$

**Check.** $n > 1$, as for every material. ✓`,
        `折射率是真空中的光速与介质中光速之比：

$$n = \\frac{c}{v} = \\frac{3.0 \\times 10^8}{${show(v)}} \\approx ${approx(n.v, 3)}.$$

**检验。** $n > 1$，与所有介质一样。✓`,
      ),
    });
  },
};

const wavelengthInAMedium: KnowledgePointDef = {
  id: "wavelength-in-a-medium",
  title: t("Frequency and wavelength in a medium", "光在介质中的频率和波长"),
  explanation: t(
    `When light enters a material its **frequency does not change**: each crest arriving at the boundary makes one crest inside. Since $v = \\lambda f$ and the speed falls by the factor $n$, the **wavelength** falls by the same factor:

$$f = \\frac{c}{\\lambda_0}\\ \\text{(the same in every medium)}, \\qquad \\lambda = \\frac{\\lambda_0}{n},$$

where $\\lambda_0$ is the wavelength in a vacuum. Red light of $\\lambda_0 = 600\\ \\mathrm{nm}$ has $\\lambda = 400\\ \\mathrm{nm}$ in glass of $n = 1.5$, yet is still red: its colour is set by its frequency.

> **Watch out.** $1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$.`,
    `光射入介质时**频率不变**：每有一个波峰到达分界面，介质中就产生一个波峰。由 $v = \\lambda f$，速度变为原来的 $\\frac{1}{n}$，**波长**也变为原来的 $\\frac{1}{n}$：

$$f = \\frac{c}{\\lambda_0}\\ \\text{（在任何介质中都相同）}, \\qquad \\lambda = \\frac{\\lambda_0}{n},$$

其中 $\\lambda_0$ 是真空中的波长。真空中波长 $\\lambda_0 = 600\\ \\mathrm{nm}$ 的红光，在 $n = 1.5$ 的玻璃中波长为 $400\\ \\mathrm{nm}$，但仍是红色：光的颜色由频率决定。

> **注意。** $1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["wavelength", "frequency", "vacuum"] as const);
    const l0 = Q.of(rng.pick([600, 450, 480, 640, 560, 720]));
    const n = rng.pick([idx("1.5"), frac(4, 3), idx("1.6"), idx("1.2")]);
    const lam = l0.div(n.v);
    const f = c.div(l0.mul(nm));
    if (ask === "frequency")
      return quantityProblem({
        prompt: t(
          `Light of wavelength $${show(l0)}\\ \\mathrm{nm}$ in a vacuum enters a material of refractive index $${n.tex}$. What is its frequency in the material?`,
          `真空中波长为 $${show(l0)}\\ \\mathrm{nm}$ 的光射入折射率为 $${n.tex}$ 的介质。它在介质中的频率是多少？`,
        ),
        answer: f,
        unit: "Hz",
        mistakes: [
          {
            value: f.div(n.v),
            why: t("The frequency does not change on entering a material; the wavelength does.", "光射入介质时频率不变，变的是波长。"),
          },
          { value: f.mul(n.v), why: t("The frequency does not change on entering a material.", "光射入介质时频率不变。") },
        ],
        solution: t(
          `The frequency is set by the source and is the same in every medium, so it is the frequency in a vacuum:

$$f = \\frac{c}{\\lambda_0} = \\frac{3.0 \\times 10^8}{${show(l0)} \\times 10^{-9}} = ${qty(f, "Hz")}.$$

**Check.** In the material $v = \\frac{c}{n}$ and $\\lambda = \\frac{\\lambda_0}{n}$ both shrink, and their ratio $f$ stays the same. ✓`,
          `频率由光源决定，在任何介质中都相同，所以等于真空中的频率：

$$f = \\frac{c}{\\lambda_0} = \\frac{3.0 \\times 10^8}{${show(l0)} \\times 10^{-9}} = ${qty(f, "Hz")}.$$

**检验。** 在介质中 $v = \\frac{c}{n}$ 和 $\\lambda = \\frac{\\lambda_0}{n}$ 都变小，二者之比 $f$ 不变。✓`,
        ),
      });
    if (ask === "vacuum")
      return quantityProblem({
        prompt: t(
          `Light has a wavelength of $${show(lam)}\\ \\mathrm{nm}$ inside a material of refractive index $${n.tex}$. What is its wavelength in a vacuum?`,
          `光在折射率为 $${n.tex}$ 的介质中波长为 $${show(lam)}\\ \\mathrm{nm}$。它在真空中的波长是多少？`,
        ),
        answer: l0.mul(nm),
        unit: "m",
        mistakes: [
          {
            value: lam.div(n.v).mul(nm),
            why: t("The wavelength is longer in a vacuum: $\\lambda_0 = n\\lambda$.", "真空中的波长较长：$\\lambda_0 = n\\lambda$。"),
          },
        ],
        solution: t(
          `The wavelength in a material is $\\lambda = \\frac{\\lambda_0}{n}$, so in a vacuum

$$\\lambda_0 = n\\lambda = ${n.tex} \\times ${show(lam)}\\ \\mathrm{nm} = ${show(l0)}\\ \\mathrm{nm} = ${qty(l0.mul(nm), "m")}.$$

**Check.** Light is fastest in a vacuum, and with the same frequency its wavelength is longest there. ✓`,
          `介质中的波长 $\\lambda = \\frac{\\lambda_0}{n}$，所以真空中的波长

$$\\lambda_0 = n\\lambda = ${n.tex} \\times ${show(lam)}\\ \\mathrm{nm} = ${show(l0)}\\ \\mathrm{nm} = ${qty(l0.mul(nm), "m")}.$$

**检验。** 光在真空中最快，频率相同时波长也最长。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `Light of wavelength $${show(l0)}\\ \\mathrm{nm}$ in a vacuum enters a material of refractive index $${n.tex}$. What is its wavelength in the material?`,
        `真空中波长为 $${show(l0)}\\ \\mathrm{nm}$ 的光射入折射率为 $${n.tex}$ 的介质。它在介质中的波长是多少？`,
      ),
      answer: lam.mul(nm),
      unit: "m",
      mistakes: [
        {
          value: l0.mul(n.v).mul(nm),
          why: t(
            "Light slows down in the material, so its wavelength gets shorter: $\\lambda = \\frac{\\lambda_0}{n}$.",
            "光在介质中变慢，波长变短：$\\lambda = \\frac{\\lambda_0}{n}$。",
          ),
        },
      ],
      solution: t(
        `The frequency stays the same while the speed falls to $\\frac{c}{n}$, so the wavelength falls by the same factor:

$$\\lambda = \\frac{\\lambda_0}{n} = \\frac{${show(l0)}\\ \\mathrm{nm}}{${n.tex}} \\approx ${approx(lam, 3)}\\ \\mathrm{nm} = ${qty(lam.mul(nm), "m")}.$$

**Check.** $\\lambda f = \\frac{\\lambda_0}{n} \\cdot \\frac{c}{\\lambda_0} = \\frac{c}{n}$, the speed in the material. ✓`,
        `频率不变，速度变为 $\\frac{c}{n}$，所以波长也变为原来的 $\\frac{1}{n}$：

$$\\lambda = \\frac{\\lambda_0}{n} = \\frac{${show(l0)}\\ \\mathrm{nm}}{${n.tex}} \\approx ${approx(lam, 3)}\\ \\mathrm{nm} = ${qty(lam.mul(nm), "m")}.$$

**检验。** $\\lambda f = \\frac{\\lambda_0}{n} \\cdot \\frac{c}{\\lambda_0} = \\frac{c}{n}$，正是介质中的光速。✓`,
      ),
    });
  },
};

const changeFacts: readonly Fact[] = [
  fact(
    ["Light passes from air into glass. Which of these stays the same?", "光从空气射入玻璃。下列哪个量不变？"],
    ["Its frequency", "频率"],
    [
      ["Its speed", "速度"],
      ["Its wavelength", "波长"],
      ["Its direction, whatever the angle", "传播方向（不论入射角多大）"],
    ],
    [
      "The frequency is set by the source; the speed and wavelength both fall by the factor n.",
      "频率由光源决定；速度和波长都变为原来的 1/n。",
    ],
  ),
  fact(
    ["Light passes from water into air. What happens to its wavelength?", "光从水射入空气，波长怎样变化？"],
    ["It gets longer", "变长"],
    [
      ["It gets shorter", "变短"],
      ["It stays the same", "不变"],
      ["It becomes zero", "变为零"],
    ],
    ["Light speeds up on leaving water, and with the same frequency its wavelength grows.", "光从水中射出后速度变大，频率不变，波长变长。"],
  ),
  fact(
    ["What decides the colour we see of a beam of light?", "一束光的颜色由什么决定？"],
    ["Its frequency", "频率"],
    [
      ["Its wavelength in the medium it is in", "它在所处介质中的波长"],
      ["Its speed", "速度"],
      ["Its brightness", "亮度"],
    ],
    [
      "Colour goes with frequency, which does not change between media; red light in water is still red.",
      "颜色与频率对应，频率在不同介质中不变；红光进入水中仍是红光。",
    ],
  ),
  fact(
    ["Can the refractive index of a material be less than 1?", "介质的折射率能小于 1 吗？"],
    ["No; light in a material is slower than c, so n = c/v > 1", "不能；光在介质中比 c 慢，n = c/v > 1"],
    [
      ["Yes, for gases", "能，气体的折射率小于 1"],
      ["Yes, for very dense materials", "能，很密的物质折射率小于 1"],
      ["Only for red light", "只有红光的折射率小于 1"],
    ],
    [
      "Since n = c/v and no light in a material outruns c in a vacuum, every material has n > 1; air is very close to 1.",
      "因为 n = c/v，介质中的光速都小于真空中的光速 c，所以所有介质的 n > 1；空气的折射率非常接近 1。",
    ],
  ),
  fact(
    ["In which is light slowest?", "光在下列哪种物质中传播得最慢？"],
    ["Diamond, n = 2.42", "金刚石，n = 2.42"],
    [
      ["Glass, n = 1.5", "玻璃，n = 1.5"],
      ["Water, n = 1.33", "水，n = 1.33"],
      ["Air, n = 1.0003", "空气，n = 1.0003"],
    ],
    ["Since v = c/n, the largest refractive index means the lowest speed.", "由 v = c/n，折射率最大的物质中光速最小。"],
  ),
  fact(
    [
      "Glass has a slightly larger refractive index for violet light than for red. Which travels faster in glass?",
      "玻璃对紫光的折射率略大于对红光的折射率。在玻璃中哪种光传播得快？",
    ],
    ["Red light", "红光"],
    [
      ["Violet light", "紫光"],
      ["Both the same", "一样快"],
      ["It depends on the brightness", "取决于亮度"],
    ],
    ["With v = c/n, the smaller index for red light means a higher speed.", "由 v = c/n，红光的折射率较小，速度较大。"],
  ),
  fact(
    ["Why does a glass prism split white light into colours?", "为什么玻璃三棱镜能把白光分解成各种颜色？"],
    ["Its refractive index is different for different colours", "玻璃对不同颜色的光折射率不同"],
    [
      ["It adds colour to the light", "它给光添加了颜色"],
      ["It reflects each colour from a different face", "它在不同的面上反射不同的颜色"],
      ["It slows all colours equally", "它使各种颜色的光减慢得一样多"],
    ],
    [
      "The index is largest for violet and smallest for red, so violet bends most: this is dispersion.",
      "玻璃对紫光的折射率最大，对红光最小，紫光偏折最多：这就是色散。",
    ],
  ),
  fact(
    [
      "Medium A has a refractive index of 1.5 and medium B of 2.0. Which is optically denser?",
      "介质 A 的折射率为 1.5，介质 B 的为 2.0。哪个是光密介质？",
    ],
    ["B, the one with the larger index", "B，折射率较大的"],
    [
      ["A, the one with the smaller index", "A，折射率较小的"],
      ["Whichever has the greater mass density", "密度较大的那个"],
      ["Neither; both are denser than air", "都不是；它们都比空气密"],
    ],
    [
      "Optical density compares refractive indices: the larger index is the optically denser medium.",
      "光密光疏比较的是折射率：折射率大的是光密介质。",
    ],
  ),
  fact(
    [
      "Light goes from glass (n = 1.5) into water (n = 1.33). Is the glass or the water the optically denser medium here?",
      "光从玻璃（n = 1.5）射入水（n = 1.33）。这里光密介质是玻璃还是水？",
    ],
    ["The glass", "玻璃"],
    [
      ["The water", "水"],
      ["Neither", "都不是"],
      ["Both equally", "两者一样"],
    ],
    [
      "Optically denser is relative: glass has the larger index, so here water is the less dense medium.",
      "光密、光疏是相对的：玻璃的折射率较大，所以这里水是光疏介质。",
    ],
  ),
  fact(
    ["Light enters water at an angle. Why does it change direction?", "光斜射入水中，为什么会改变方向？"],
    ["Its speed changes, and one side of each wavefront slows before the other", "光速改变，每个波面的一侧比另一侧先减速"],
    [
      ["Water attracts light", "水吸引光"],
      ["Its frequency changes", "它的频率改变了"],
      ["It reflects off the water molecules", "它被水分子反射"],
    ],
    [
      "The edge of a wavefront that reaches the water first slows first, so the wavefront swings round, as a column of marchers turns when one side reaches mud.",
      "波面先到达水面的一侧先减速，波面就转向，就像一列行进的人一侧先走进泥地时队伍会转弯。",
    ],
  ),
  fact(
    [
      "The refractive index of medium 2 relative to medium 1, n₂₁ = sin θ₁ / sin θ₂, equals which?",
      "介质 2 相对于介质 1 的折射率 n₂₁ = sin θ₁ / sin θ₂ 等于什么？",
    ],
    ["n₂ / n₁, the ratio of their absolute indices", "n₂ / n₁，两者绝对折射率之比"],
    [
      ["n₁ / n₂", "n₁ / n₂"],
      ["n₁ × n₂", "n₁ × n₂"],
      ["n₂ − n₁", "n₂ − n₁"],
    ],
    [
      "From n₁ sin θ₁ = n₂ sin θ₂, sin θ₁ / sin θ₂ = n₂ / n₁, which also equals v₁ / v₂.",
      "由 n₁ sin θ₁ = n₂ sin θ₂，得 sin θ₁ / sin θ₂ = n₂ / n₁，也等于 v₁ / v₂。",
    ],
  ),
];

const whatChanges: KnowledgePointDef = {
  id: "what-changes-on-refraction",
  title: t("What changes when light is refracted", "折射时光的哪些量改变"),
  explanation: t(
    `On crossing into another medium, light's **speed** and **wavelength** change by the ratio of the refractive indices, while its **frequency**, and so its colour, stays the same. The medium of larger index is called **optically denser**; it has nothing to do with mass density.

A material's index differs slightly with colour, largest for violet and smallest for red. So violet light is slowest in glass and bends most, and a prism spreads white light into a spectrum: **dispersion**.

> **Watch out.** "Optically denser" is relative: water is denser than air but less dense than glass.`,
    `光进入另一种介质时，**速度**和**波长**按折射率之比改变，**频率**不变，所以颜色也不变。折射率较大的介质叫**光密介质**，这与物质的密度无关。

同一介质对不同颜色的光折射率略有不同，对紫光最大，对红光最小。所以紫光在玻璃中最慢，偏折最多，三棱镜把白光分散成光谱：这就是**色散**。

> **注意。** 光密、光疏是相对的：水相对空气是光密介质，相对玻璃却是光疏介质。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(changeFacts),
      t("Frequency is fixed by the source; speed and wavelength go as 1/n.", "频率由光源决定；速度和波长都与 1/n 成正比。"),
    );
  },
};

/** refractiveIndexAndSpeed teaches n = c/v, the wavelength in a medium and what changes on refraction. */
export const refractiveIndexAndSpeed: TopicDef = {
  id: "refractive-index-and-speed",
  title: t("Refractive Index and the Speed of Light", "折射率与光速"),
  summary: t(
    "Relate the refractive index to the speed of light, n = c/v, find wavelengths in a medium, and know what changes and what stays the same on refraction.",
    "用 n = c/v 把折射率与光速联系起来，求光在介质中的波长，了解折射时哪些量变、哪些量不变。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["snells-law", "the-wave-equation"],
  encompasses: [{ topic: "snells-law", weight: 0.2 }],
  intro: t(
    `Why should light bend at all? Because it slows down. In glass it travels at only two thirds of its speed in a vacuum, in diamond at less than half.

The refractive index is exactly this slowing: n = c/v. And since light is a wave, slowing it shortens its wavelength while its frequency, and its colour, stay the same.

In this lesson we connect the refractive index to the speed and wavelength of light.`,
    `光为什么会偏折？因为它变慢了。在玻璃中，光速只有真空中的三分之二；在金刚石中，还不到一半。

折射率正是这种变慢的程度：n = c/v。光是一种波，速度变小时波长变短，而频率和颜色不变。

这节课把折射率与光速和波长联系起来。`,
  ),
  knowledgePoints: [speedInAMedium, wavelengthInAMedium, whatChanges],
};

// ---------------------------------------------------------------- total internal reflection

/** criticalCases are an index, its critical angle (or none where only the sine is neat), and what is asked. */
const criticalCases: readonly (readonly [Index, number | undefined, "angle" | "index" | "sine"])[] = [
  [idx("2"), 30, "angle"],
  [root(2), 45, "angle"],
  [frac(5, 3), 37, "angle"],
  [idx("1.25"), 53, "angle"],
  [{ v: sci(2 / Math.sqrt(3)), tex: "\\frac{2\\sqrt{3}}{3}", fig: "2√3/3" }, 60, "angle"],
  [idx("2"), 30, "index"],
  [root(2), 45, "index"],
  [frac(5, 3), 37, "index"],
  [idx("1.25"), 53, "index"],
  [idx("1.5"), undefined, "sine"],
  [frac(4, 3), undefined, "sine"],
  [idx("2.5"), undefined, "sine"],
];

const criticalAngle: KnowledgePointDef = {
  id: "critical-angle",
  title: t("The critical angle, sin C = 1/n", "临界角 sin C = 1/n"),
  explanation: t(
    `When light goes from a material of index $n$ out into air, it bends away from the normal: $\\sin r = n \\sin i$. As $i$ grows, $r$ reaches $90^{\\circ}$, the ray skimming along the surface. That angle of incidence is the **critical angle** $C$:

$$\\sin C = \\frac{1}{n}.$$

For water ($n = \\frac{4}{3}$) $\\sin C = 0.75$, $C \\approx 49^{\\circ}$; for glass ($n = 1.5$) $C \\approx 42^{\\circ}$; for diamond ($n = 2.42$) only $24^{\\circ}$. Beyond $C$, no light gets out: all of it is reflected back, **total internal reflection**.

> **Watch out.** The critical angle is measured from the normal inside the denser material, and a larger $n$ gives a smaller $C$.`,
    `光从折射率为 $n$ 的介质射入空气时，偏离法线：$\\sin r = n \\sin i$。随着 $i$ 增大，$r$ 达到 $90^{\\circ}$，折射光沿界面掠过。这时的入射角叫**临界角** $C$：

$$\\sin C = \\frac{1}{n}.$$

水（$n = \\frac{4}{3}$）的 $\\sin C = 0.75$，$C \\approx 49^{\\circ}$；玻璃（$n = 1.5$）的 $C \\approx 42^{\\circ}$；金刚石（$n = 2.42$）只有 $24^{\\circ}$。入射角大于 $C$ 时，没有光射出，光全部被反射回去，这就是**全反射**。

> **注意。** 临界角是在光密介质内从法线量起的角；$n$ 越大，$C$ 越小。`,
  ),
  generate(rng) {
    const [n, C, ask] = rng.cycle(criticalCases);
    if (ask === "sine") {
      const s = Q.one.div(n.v);
      return quantityProblem({
        prompt: t(
          `A transparent material has a refractive index of $${n.tex}$. What is the sine of its critical angle for light going out into air?`,
          `某透明介质的折射率为 $${n.tex}$。光从它射入空气时，临界角的正弦值是多少？`,
        ),
        answer: s,
        unit: "",
        mistakes: [
          { value: n.v, why: t("A sine is never more than 1: $\\sin C = \\frac{1}{n}$.", "正弦值不会大于 1：$\\sin C = \\frac{1}{n}$。") },
        ],
        solution: t(
          `At the critical angle the refracted ray leaves at $90^{\\circ}$: $n \\sin C = \\sin 90^{\\circ} = 1$.

So $\\sin C = \\frac{1}{n} = \\frac{1}{${n.tex}} \\approx ${approx(s, 3)}$, and $C \\approx ${approx(sci((Math.asin(s.toNumber()) * 180) / Math.PI), 3)}^{\\circ}$.

**Check.** $${approx(s, 3)} < 1$, as a sine must be. ✓`,
          `临界角时折射光线沿 $90^{\\circ}$ 射出：$n \\sin C = \\sin 90^{\\circ} = 1$。

所以 $\\sin C = \\frac{1}{n} = \\frac{1}{${n.tex}} \\approx ${approx(s, 3)}$，$C \\approx ${approx(sci((Math.asin(s.toNumber()) * 180) / Math.PI), 3)}^{\\circ}$。

**检验。** $${approx(s, 3)} < 1$，符合正弦值的范围。✓`,
        ),
      });
    }
    const angle = C ?? 0;
    const note = trigNote(angle);
    if (ask === "angle")
      return quantityProblem({
        prompt: t(
          `A transparent material has a refractive index of $${n.tex}$. What is its critical angle for light going out into air?${note.en}`,
          `某透明介质的折射率为 $${n.tex}$。光从它射入空气时，临界角是多少？${note["zh-CN"]}`,
        ),
        answer: Q.of(angle),
        unit: "°",
        mistakes: [
          {
            value: Q.of(90 - angle),
            why: t(
              "The critical angle is measured from the normal: $\\sin C = \\frac{1}{n}$.",
              "临界角从法线量起：$\\sin C = \\frac{1}{n}$。",
            ),
          },
        ],
        solution: t(
          `At the critical angle the refracted ray skims the surface at $90^{\\circ}$, so $n \\sin C = 1$:

$$\\sin C = \\frac{1}{${n.tex}} = ${sinTex(angle)}, \\qquad C = ${deg(angle)}.$$

**Check.** $${n.tex} \\times \\sin ${deg(angle)} = ${n.tex} \\times ${sinTex(angle)} = 1$. ✓`,
          `临界角时折射光线沿界面以 $90^{\\circ}$ 射出，所以 $n \\sin C = 1$：

$$\\sin C = \\frac{1}{${n.tex}} = ${sinTex(angle)}, \\qquad C = ${deg(angle)}.$$

**检验。** $${n.tex} \\times \\sin ${deg(angle)} = ${n.tex} \\times ${sinTex(angle)} = 1$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `Light inside a block of transparent material is just totally reflected at its surface with air when the angle of incidence reaches $${deg(angle)}$. What is the refractive index of the material?${note.en}`,
        `透明介质块中的光射到它与空气的分界面上，入射角达到 $${deg(angle)}$ 时恰好发生全反射。这种介质的折射率是多少？${note["zh-CN"]}`,
      ),
      answer: n.v,
      unit: "",
      mistakes: [
        {
          value: sinQ(angle),
          why: t(
            "$\\sin C = \\frac{1}{n}$, so $n = \\frac{1}{\\sin C}$, more than 1.",
            "$\\sin C = \\frac{1}{n}$，所以 $n = \\frac{1}{\\sin C}$，大于 1。",
          ),
        },
      ],
      solution: t(
        `The angle at which total reflection just begins is the critical angle, $C = ${deg(angle)}$, and $\\sin C = \\frac{1}{n}$.

So $n = \\frac{1}{\\sin C} = \\frac{1}{${sinTex(angle)}} \\approx ${approx(n.v, 3)}$.

**Check.** A larger index would give a smaller critical angle; $n > 1$ as it must be. ✓`,
        `恰好开始发生全反射时的入射角就是临界角，$C = ${deg(angle)}$，且 $\\sin C = \\frac{1}{n}$。

所以 $n = \\frac{1}{\\sin C} = \\frac{1}{${sinTex(angle)}} \\approx ${approx(n.v, 3)}$。

**检验。** 折射率越大临界角越小；$n > 1$，合理。✓`,
      ),
    });
  },
};

/** tirCases are an index, an angle of incidence, and whether the light is going out into air (or in from air). */
const tirCases: readonly (readonly [Index, number, boolean])[] = [
  [idx("1.5"), 45, true],
  [idx("1.5"), 30, true],
  [frac(4, 3), 53, true],
  [frac(4, 3), 45, true],
  [idx("2.4"), 30, true],
  [root(2), 30, true],
  [idx("2"), 37, true],
  [idx("1.6"), 37, true],
  [idx("1.25"), 60, true],
  [idx("1.2"), 53, true],
  [idx("1.5"), 60, false],
  [frac(4, 3), 70, false],
];

const doesTirHappen: KnowledgePointDef = {
  id: "conditions-for-total-internal-reflection",
  title: t("When total internal reflection happens", "发生全反射的条件"),
  explanation: t(
    `Total internal reflection needs **both**:

1. light going from an optically **denser** medium into a **less dense** one, such as from glass into air;
2. an angle of incidence **equal to or greater than** the critical angle, $\\sin i \\ge \\frac{1}{n}$.

Below the critical angle, most of the light is refracted out and a little reflected. Light going into a denser medium always gets in, however steep its angle.

{{figure 0}}

> **Watch out.** Compare $\\sin i$ with $\\frac{1}{n}$, or $i$ with $C$, not $i$ with $n$.`,
    `发生全反射需要**同时**满足：

1. 光从**光密**介质射入**光疏**介质，例如从玻璃射入空气；
2. 入射角**大于或等于**临界角，即 $\\sin i \\ge \\frac{1}{n}$。

入射角小于临界角时，大部分光折射出去，小部分被反射。光从光疏介质射入光密介质时，不论入射角多大，总有光进入。

{{figure 0}}

> **注意。** 要比较 $\\sin i$ 与 $\\frac{1}{n}$，或 $i$ 与 $C$，而不是比较 $i$ 与 $n$。`,
  ),
  figures: [
    {
      svg: refraction({ incidence: 50, upper: "n = 1.5", lower: "n = 1", denser: "upper", labels: { incident: "50°", reflected: "50°" } }),
      alt: t(
        "Light in glass of index 1.5 meets the boundary with air at 50° to the normal, more than the critical angle of about 42°, and is all reflected back into the glass.",
        "折射率为 1.5 的玻璃中的光以与法线成 50° 的角射到与空气的分界面上，大于约 42° 的临界角，全部被反射回玻璃中。",
      ),
    },
  ],
  generate(rng) {
    const [n, i, out] = rng.cycle(tirCases);
    const product = n.v.mul(sinQ(i)).toNumber();
    const answer = !out ? "denser" : product >= 1 ? "yes" : "below";
    const C = (Math.asin(1 / n.v.toNumber()) * 180) / Math.PI;
    const note = trigNote(i);
    const problem = outcomeProblem(
      rng,
      out
        ? t(
            `Light inside a material of refractive index $${n.tex}$ meets its boundary with air at an angle of incidence of $${deg(i)}$, as shown. Is it totally internally reflected?${note.en}`,
            `折射率为 $${n.tex}$ 的介质中的光以 $${deg(i)}$ 的入射角射到它与空气的分界面上，如图所示。会发生全反射吗？${note["zh-CN"]}`,
          )
        : t(
            `Light in air meets the surface of a material of refractive index $${n.tex}$ at an angle of incidence of $${deg(i)}$, as shown. Is it totally reflected?`,
            `空气中的光以 $${deg(i)}$ 的入射角射到折射率为 $${n.tex}$ 的介质表面上，如图所示。会发生全反射吗？`,
          ),
      answer,
      {
        yes: t("Yes: all of the light is reflected back", "会：光全部被反射回去"),
        below: t("No: the angle of incidence is below the critical angle", "不会：入射角小于临界角"),
        denser: t("No: light going into a denser medium is never totally reflected", "不会：光射入光密介质时不会发生全反射"),
      },
      out
        ? t(
            `The light goes from the denser material into air, so total reflection is possible. The critical angle has $\\sin C = \\frac{1}{${n.tex}} \\approx ${(1 / n.v.toNumber()).toFixed(3)}$, $C \\approx ${C.toFixed(1)}^{\\circ}$, and $\\sin ${deg(i)} = ${sinTex(i)}$ is ${product >= 1 ? "greater" : "less"} than that: the angle of incidence is ${product >= 1 ? "beyond" : "below"} the critical angle.`,
            `光从光密介质射入空气，可能发生全反射。临界角满足 $\\sin C = \\frac{1}{${n.tex}} \\approx ${(1 / n.v.toNumber()).toFixed(3)}$，$C \\approx ${C.toFixed(1)}^{\\circ}$；而 $\\sin ${deg(i)} = ${sinTex(i)}$ ${product >= 1 ? "大于" : "小于"}它：入射角${product >= 1 ? "大于" : "小于"}临界角。`,
          )
        : t(
            "The light goes from air into the denser material and bends towards the normal; $\\sin r = \\frac{\\sin i}{n}$ always has an answer, so some light always gets in.",
            "光从空气射入光密介质，向法线偏折；$\\sin r = \\frac{\\sin i}{n}$ 总有解，所以总有光进入。",
          ),
      t("Total reflection needs dense-to-less-dense and $i \\ge C$ together.", "全反射需要同时满足：从光密到光疏，且 $i \\ge C$。"),
    );
    return {
      ...problem,
      figure: {
        svg: refraction({
          incidence: i,
          upper: out ? `n = ${n.fig}` : "n = 1",
          lower: out ? "n = 1" : `n = ${n.fig}`,
          denser: out ? "upper" : "lower",
          incidentOnly: true,
          labels: { incident: `${i}°` },
        }),
        alt: t(
          `A ray meets a flat boundary at ${i}° to the dashed normal; what happens next is not drawn.`,
          `一束光以与虚线法线成 ${i}° 的角射到平面分界面上；之后的光路没有画出。`,
        ),
      },
    };
  },
};

const fibreFacts: readonly Fact[] = [
  fact(
    [
      "An optical fibre has a glass core inside a cladding. How must their refractive indices compare?",
      "光导纤维由内芯和外套组成。二者的折射率应怎样？",
    ],
    ["The core's index is larger than the cladding's", "内芯的折射率大于外套的"],
    [
      ["The cladding's index is larger", "外套的折射率大于内芯的"],
      ["They must be equal", "二者必须相等"],
      ["The core must be a mirror", "内芯必须是镜子"],
    ],
    [
      "Light is kept in by total internal reflection at the core's wall, which needs the core to be the optically denser medium.",
      "光在内芯与外套的界面上发生全反射而被约束在内芯中，这要求内芯是光密介质。",
    ],
  ),
  fact(
    ["Why does light stay inside an optical fibre even when the fibre bends gently?", "光导纤维轻微弯曲时，光为什么仍留在纤维里？"],
    ["It meets the wall beyond the critical angle and is totally reflected", "光以大于临界角的入射角射到侧壁上，发生全反射"],
    [
      ["The fibre is coated inside with silver", "纤维内壁镀了银"],
      ["Light always travels in curves in glass", "光在玻璃中总沿曲线传播"],
      ["The fibre absorbs light that strays", "纤维吸收偏离的光"],
    ],
    [
      "The light strikes the wall at a large angle of incidence, beyond C, and bounces along the fibre with almost no loss.",
      "光以较大的入射角（大于临界角）射到侧壁上，几乎无损失地一次次反射前进。",
    ],
  ),
  fact(
    [
      "A doctor looks inside a patient's stomach with an endoscope. What carries the light and the picture?",
      "医生用内窥镜观察病人的胃。传送光和图像的是什么？",
    ],
    ["Bundles of optical fibres", "光导纤维束"],
    [
      ["A row of plane mirrors", "一排平面镜"],
      ["Radio waves", "无线电波"],
      ["Lenses only", "只有透镜"],
    ],
    [
      "Fibres guide light round bends by total internal reflection, one bundle lighting the inside and another bringing back the image.",
      "光导纤维利用全反射使光沿弯曲路径传播，一束用来照明，另一束传回图像。",
    ],
  ),
  fact(
    ["Why does a well-cut diamond sparkle so brightly?", "切工好的钻石为什么特别闪亮？"],
    [
      "Its large index gives a small critical angle, so light is totally reflected many times inside",
      "折射率大、临界角小，光在内部多次全反射",
    ],
    [
      ["It gives out light of its own", "它自身发光"],
      ["It absorbs all colours but white", "它吸收除白色外的所有颜色"],
      ["Its surface is coated with metal", "它表面镀有金属"],
    ],
    [
      "With n = 2.42 the critical angle is only about 24°, so most light entering the top is totally reflected inside and comes back out of the top.",
      "金刚石 n = 2.42，临界角只有约 24°，从顶面射入的光大多在内部全反射后又从顶面射出。",
    ],
  ),
  fact(
    [
      "A right-angled glass prism with two 45° angles is used in binoculars instead of a mirror. Why?",
      "双筒望远镜用等腰直角玻璃棱镜代替平面镜。为什么？",
    ],
    ["Total internal reflection inside it reflects nearly all the light", "棱镜内的全反射几乎能反射全部光"],
    [
      ["Glass is cheaper than silver", "玻璃比银便宜"],
      ["It splits the light into colours", "它能把光分解成各种颜色"],
      ["It makes the image larger", "它使像变大"],
    ],
    [
      "Light meets the long face at 45°, beyond glass's critical angle of about 42°, and is totally reflected with almost no loss, better than a silvered mirror.",
      "光以 45° 射到斜面上，大于玻璃约 42° 的临界角，几乎无损失地全反射，比镀银镜子反射得更好。",
    ],
  ),
  fact(
    ["Light goes from air into water. Can total internal reflection happen at the surface?", "光从空气射入水中。在水面上会发生全反射吗？"],
    ["No; light going into a denser medium always gets in", "不会；光射入光密介质总能进入"],
    [
      ["Yes, if the angle is large enough", "会，只要入射角足够大"],
      ["Yes, if the water is deep", "会，只要水够深"],
      ["Only at night", "只在夜间会"],
    ],
    [
      "Total reflection needs light going from the denser into the less dense medium; air to water is the other way.",
      "全反射要求光从光密介质射入光疏介质；从空气到水正好相反。",
    ],
  ),
  fact(
    [
      "A diver under calm water looks up. Beyond a certain angle from the vertical the surface looks like a mirror. Why?",
      "潜水员在平静的水下向上看，超过某个角度后水面看起来像一面镜子。为什么？",
    ],
    ["Light from below meeting the surface beyond the critical angle is totally reflected", "从下方以大于临界角射到水面的光发生全反射"],
    [
      ["The water surface is dirty", "水面很脏"],
      ["Air reflects all light", "空气反射所有光"],
      ["The diver's mask is a mirror", "潜水面罩是镜子"],
    ],
    [
      "Water's critical angle is about 49°; beyond it the surface reflects the underwater scene completely, and the sky is seen only in a circle overhead.",
      "水的临界角约为 49°；超过它，水面把水下的景物全部反射回来，天空只在头顶的一个圆内可见。",
    ],
  ),
  fact(
    [
      "Light in glass meets the surface with air below the critical angle. What happens?",
      "玻璃中的光以小于临界角的入射角射到与空气的分界面上。会怎样？",
    ],
    ["Most is refracted out, and a little is reflected", "大部分折射出去，小部分被反射"],
    [
      ["All of it is reflected", "全部被反射"],
      ["All of it is absorbed", "全部被吸收"],
      ["It stops at the surface", "停在分界面上"],
    ],
    [
      "Below C there is always a refracted ray; some light is reflected too, more as i approaches C.",
      "入射角小于 C 时总有折射光线；同时也有部分光被反射，i 越接近 C，反射越强。",
    ],
  ),
  fact(
    [
      "On a hot road, the far road surface seems to shine like water. What causes this mirage?",
      "炎热的路面上，远处的路面看起来像有一片水在发亮。这种海市蜃楼是怎么形成的？",
    ],
    [
      "Light from the sky bends and is totally reflected in the hot, less dense air near the road",
      "来自天空的光在路面附近光疏的热空气中弯折，发生全反射",
    ],
    [
      ["There is really a thin layer of water", "路面上真的有一层薄水"],
      ["The road gives out light", "路面自身发光"],
      ["Heat is visible", "热本身是可见的"],
    ],
    [
      "Air near the hot road has a smaller index; light from the sky going down bends ever more until it is totally reflected upwards, so we see the sky on the road.",
      "路面附近的热空气折射率较小；从天空斜射下来的光越来越偏离法线，最后发生全反射向上，于是在路面上看到了天空。",
    ],
  ),
  fact(
    [
      "Two materials have refractive indices 1.5 and 2.4. Which has the smaller critical angle?",
      "两种介质的折射率分别为 1.5 和 2.4。哪种的临界角较小？",
    ],
    ["The one with n = 2.4", "n = 2.4 的"],
    [
      ["The one with n = 1.5", "n = 1.5 的"],
      ["They are the same", "一样大"],
      ["It depends on the colour only", "只取决于光的颜色"],
    ],
    [
      "sin C = 1/n, so the larger index gives the smaller sine and the smaller critical angle.",
      "sin C = 1/n，折射率越大，正弦值越小，临界角越小。",
    ],
  ),
  fact(
    ["When light is totally internally reflected, how much of it is reflected?", "发生全反射时，被反射的光有多少？"],
    ["All of it", "全部"],
    [
      ["About half", "大约一半"],
      ["Most, but some always leaks out", "大部分，但总有一部分漏出去"],
      ["Only the red part", "只有红光部分"],
    ],
    [
      "Beyond the critical angle there is no refracted ray at all, so all the light is reflected; that is why it is called total.",
      "超过临界角时根本没有折射光线，光全部被反射，所以叫全反射。",
    ],
  ),
];

const fibresAndPrisms: KnowledgePointDef = {
  id: "optical-fibres-and-prisms",
  title: t("Optical fibres, prisms and diamonds", "光导纤维、棱镜和钻石"),
  explanation: t(
    `Total internal reflection reflects **all** the light, better than any silvered mirror, and is used widely:

- **optical fibres**: a core of larger index inside a cladding of smaller index; light meets the wall beyond the critical angle and is guided round bends, for the internet and medical **endoscopes**;
- **reflecting prisms**: a right-angled prism with two $45^{\\circ}$ angles turns light through $90^{\\circ}$ or $180^{\\circ}$, since $45^{\\circ}$ is beyond glass's critical angle of about $42^{\\circ}$; used in binoculars and periscopes;
- **diamonds** sparkle because their small critical angle, about $24^{\\circ}$, traps light by many reflections;
- **mirages** on hot roads come from light totally reflected in hot air near the ground.

> **Watch out.** The fibre's core, not its cladding, must have the larger refractive index.`,
    `全反射能把光**全部**反射，比任何镀银镜子都好，应用很广：

- **光导纤维**：折射率大的内芯外包折射率小的外套；光以大于临界角的入射角射到侧壁上，沿弯曲路径传播，用于互联网通信和医用**内窥镜**；
- **全反射棱镜**：两个角为 $45^{\\circ}$ 的直角棱镜能使光转过 $90^{\\circ}$ 或 $180^{\\circ}$，因为 $45^{\\circ}$ 大于玻璃约 $42^{\\circ}$ 的临界角；用于双筒望远镜和潜望镜；
- **钻石**临界角很小，约 $24^{\\circ}$，光在内部多次全反射，所以闪亮；
- 炎热路面上的**蜃景**，是光在地面附近的热空气中发生全反射形成的。

> **注意。** 光导纤维中折射率较大的是内芯，不是外套。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(fibreFacts),
      t(
        "Total reflection needs light going from the denser medium at an angle of at least C, and then reflects all of it.",
        "全反射要求光从光密介质以不小于 C 的入射角射出，此时光被全部反射。",
      ),
    );
  },
};

/** totalInternalReflection teaches the critical angle, when total reflection happens and its uses. */
export const totalInternalReflection: TopicDef = {
  id: "total-internal-reflection",
  title: t("Total Internal Reflection", "全反射"),
  summary: t(
    "Find the critical angle from sin C = 1/n, decide when total internal reflection happens, and explain optical fibres, reflecting prisms and diamonds.",
    "由 sin C = 1/n 求临界角，判断是否发生全反射，解释光导纤维、全反射棱镜和钻石。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["snells-law"],
  encompasses: [{ topic: "snells-law", weight: 0.3 }],
  intro: t(
    `Shine a laser into a stream of water and the light follows the stream as it curves, trapped inside. Look up from under water and beyond a certain angle the surface turns into a perfect mirror.

Both are total internal reflection: light trying to leave a denser material at too steep an angle cannot get out at all.

In this lesson we find the critical angle and see how fibres, prisms and diamonds use it.`,
    `把激光射入一股水流，光会随着弯曲的水流前进，被"关"在水里。在水下向上看，超过某个角度水面就变成了一面完美的镜子。

这些都是全反射：光要从光密介质以太大的角度射出时，根本出不去。

这节课求临界角，并看看光导纤维、棱镜和钻石是怎样利用全反射的。`,
  ),
  knowledgePoints: [criticalAngle, doesTirHappen, fibresAndPrisms],
};

// ---------------------------------------------------------------- rays in blocks and prisms

/** blockCases are an index, the angle at the flat face inside, the angle out in air, and whether the angle out (or the index) is asked. */
const blockCases: readonly (readonly [Index, number, number, boolean])[] = [
  [root(2), 30, 45, true],
  [root(3), 30, 60, true],
  [frac(4, 3), 37, 53, true],
  [idx("1.6"), 30, 53, true],
  [idx("1.2"), 30, 37, true],
  [root6half, 45, 60, true],
  [root(2), 30, 45, false],
  [root(3), 30, 60, false],
  [frac(4, 3), 37, 53, false],
  [idx("1.6"), 30, 53, false],
  [idx("1.2"), 30, 37, false],
];

const semicircularBlockKp: KnowledgePointDef = {
  id: "semicircular-glass-block",
  title: t("Rays in a semicircular block", "半圆形玻璃砖中的光路"),
  explanation: t(
    `A ray aimed at the centre $O$ of a semicircular glass block enters the curved face **along a radius**, which is a normal to the curve, so it goes straight on without bending. At the flat face it meets the normal at $O$ with some angle $i$, and there:

- if $i < C$, it leaves into the air at $r$ with $\\sin r = n \\sin i$;
- if $i \\ge C$, it is totally reflected and leaves again through the curved face along a radius.

So the block lets us study refraction at a single surface, which is how $n$ and $C$ are measured in the laboratory.

{{figure 0}}

> **Watch out.** No bending happens at the curved face, because the ray runs along a radius.`,
    `对准半圆形玻璃砖圆心 $O$ 射入的光线，沿**半径**射到弧面上，半径就是弧面的法线，所以光不偏折，沿直线前进。在平面上，它以入射角 $i$ 射到 $O$ 点：

- 若 $i < C$，光以 $r$ 射入空气，$\\sin r = n \\sin i$；
- 若 $i \\ge C$，光发生全反射，再沿半径从弧面射出。

所以半圆形玻璃砖使我们能单独研究一个面上的折射，实验室中就用它测量 $n$ 和 $C$。

{{figure 0}}

> **注意。** 光在弧面上不偏折，因为它沿半径方向传播。`,
  ),
  figures: [
    {
      svg: semicircularBlock(30, { refraction: 45, labels: { incident: "30°", refracted: "45°" } }),
      alt: t(
        "A ray enters the curved face of a semicircular block along a radius, meets the flat face at the centre O at 30° to the normal, and leaves into the air at 45° to it.",
        "一束光沿半径射入半圆形玻璃砖的弧面，在圆心 O 处以与法线成 30° 的角射到平面上，以与法线成 45° 的角射入空气。",
      ),
    },
  ],
  generate(rng) {
    const [n, i, r, askOut] = rng.cycle(blockCases);
    const note = trigNote(i, r);
    const problem = askOut
      ? quantityProblem({
          prompt: t(
            `A ray is aimed at the centre O of a semicircular glass block of refractive index $${n.tex}$, and meets the flat face at $${deg(i)}$ to the normal, as shown. At what angle to the normal does it leave into the air?${note.en}`,
            `一束光对准折射率为 $${n.tex}$ 的半圆形玻璃砖的圆心 O 射入，在平面上与法线成 $${deg(i)}$，如图所示。光射入空气后与法线的夹角是多少？${note["zh-CN"]}`,
          ),
          answer: Q.of(r),
          unit: "°",
          mistakes: [
            {
              value: Q.of(i),
              why: t("The ray does not bend at the curved face, but it does at the flat face.", "光在弧面上不偏折，但在平面上要偏折。"),
            },
            { value: Q.of(90 - r), why: t("Measure the angle from the normal.", "角要从法线量起。") },
          ],
          solution: t(
            `The ray enters along a radius, so it reaches O undeviated and meets the flat face at $i = ${deg(i)}$. Going out into air, $\\sin r = n \\sin i$:

$$\\sin r = ${n.tex} \\times ${sinTex(i)} = ${sinTex(r)}, \\qquad r = ${deg(r)}.$$

**Check.** $\\sin i = ${sinTex(i)}$ is below $\\frac{1}{n}$, so the light does get out, bent away from the normal: $${deg(r)} > ${deg(i)}$. ✓`,
            `光沿半径射入，不偏折地到达 O，在平面上入射角 $i = ${deg(i)}$。射入空气时 $\\sin r = n \\sin i$：

$$\\sin r = ${n.tex} \\times ${sinTex(i)} = ${sinTex(r)}, \\qquad r = ${deg(r)}.$$

**检验。** $\\sin i = ${sinTex(i)}$ 小于 $\\frac{1}{n}$，光能射出，并偏离法线：$${deg(r)} > ${deg(i)}$。✓`,
          ),
        })
      : quantityProblem({
          prompt: t(
            `A ray aimed at the centre O of a semicircular glass block meets the flat face at $${deg(i)}$ to the normal and leaves into the air at $${deg(r)}$ to it, as shown. What is the refractive index of the glass?${note.en}`,
            `一束光对准半圆形玻璃砖的圆心 O 射入，在平面上与法线成 $${deg(i)}$，射入空气后与法线成 $${deg(r)}$，如图所示。玻璃的折射率是多少？${note["zh-CN"]}`,
          ),
          answer: n.v,
          unit: "",
          mistakes: [
            {
              value: sinQ(i).div(sinQ(r)),
              why: t(
                "The angle in air goes on top: $n = \\frac{\\sin r}{\\sin i}$ here, more than 1.",
                "空气中的角在分子上：这里 $n = \\frac{\\sin r}{\\sin i}$，大于 1。",
              ),
            },
          ],
          solution: t(
            `The ray is not bent at the curved face, so the angles at the flat face are $${deg(i)}$ in the glass and $${deg(r)}$ in the air. With the angle in air on top,

$$n = \\frac{\\sin ${deg(r)}}{\\sin ${deg(i)}} = \\frac{${sinTex(r)}}{${sinTex(i)}} \\approx ${approx(n.v, 3)}.$$

**Check.** Light paths are reversible: light going in at $${deg(r)}$ would be refracted to $${deg(i)}$, and $n > 1$. ✓`,
            `光在弧面上不偏折，所以在平面上玻璃中的角为 $${deg(i)}$，空气中的角为 $${deg(r)}$。空气中的角在分子上，

$$n = \\frac{\\sin ${deg(r)}}{\\sin ${deg(i)}} = \\frac{${sinTex(r)}}{${sinTex(i)}} \\approx ${approx(n.v, 3)}.$$

**检验。** 光路可逆：光以 $${deg(r)}$ 射入时将折射为 $${deg(i)}$，且 $n > 1$。✓`,
          ),
        });
    return {
      ...problem,
      figure: {
        svg: semicircularBlock(i, { refraction: r, labels: { incident: `${i}°`, refracted: askOut ? "?" : `${r}°` } }),
        alt: t(
          `A ray enters a semicircular block along a radius, meets the flat face at its centre O at ${i}° to the dashed normal, and leaves into the air.`,
          `一束光沿半径射入半圆形玻璃砖，在平面圆心 O 处与虚线法线成 ${i}°，然后射入空气。`,
        ),
      },
    };
  },
};

/** prismCases are an index, the apex angle (the angle of incidence at the slanting face), and the angle out. */
const prismCases: readonly (readonly [Index, number, number])[] = [
  [root(3), 30, 60],
  [root(2), 30, 45],
  [frac(4, 3), 37, 53],
  [idx("1.6"), 30, 53],
  [idx("1.2"), 30, 37],
  [root6half, 45, 60],
];
/** prismAsks pairs every prism case with both questions. */
const prismAsks = (["out", "deviation"] as const).flatMap((ask) => prismCases.map((c) => [c, ask] as const));

const rightAngledPrism: KnowledgePointDef = {
  id: "refraction-through-a-prism",
  title: t("Refraction out of a right-angled prism", "光从直角棱镜射出"),
  explanation: t(
    `In the prism ABC, with the right angle at B, a ray enters face AB along its normal and goes straight on. It meets the slanting face AC, and its angle of incidence there **equals the apex angle** $A$: the normal to AC is turned from the ray by the same angle as AC is from AB.

If it gets out, it leaves at $r$ with $\\sin r = n \\sin A$, bent away from the normal, towards the base BC. Its **deviation**, the angle it has been turned through, is $r - A$.

{{figure 0}}

> **Watch out.** The angle out is measured from the normal to AC, not from the face itself or from the original direction.`,
    `直角棱镜 ABC 中，B 为直角。光沿 AB 面的法线射入，不偏折地前进，射到斜面 AC 上；在 AC 面上的入射角**等于顶角** $A$：AC 的法线与光线的夹角，正等于 AC 与 AB 的夹角。

如果光能射出，它以 $r$ 射出，$\\sin r = n \\sin A$，偏离法线，向底边 BC 偏折。光线转过的角，即**偏向角**，为 $r - A$。

{{figure 0}}

> **注意。** 出射角从 AC 面的法线量起，不是从 AC 面本身，也不是从原来的方向量起。`,
  ),
  figures: [
    {
      svg: prism(30, { refraction: 60, labels: { apex: "30°", incident: "30°", refracted: "60°" } }),
      alt: t(
        "A ray enters face AB of a right-angled prism square on, meets face AC at 30° to its normal, equal to the 30° apex angle at A, and leaves at 60° to the normal, bent towards the base.",
        "一束光垂直射入直角棱镜的 AB 面，射到 AC 面上时与法线成 30°，等于顶角 A 的 30°，以与法线成 60° 的角射出，向底边偏折。",
      ),
    },
  ],
  generate(rng) {
    const [[n, A, r], ask] = rng.cycle(prismAsks);
    const note = trigNote(A, r);
    const setup = t(
      `A ray enters face AB of a right-angled glass prism ABC of refractive index $${n.tex}$ along its normal. The angle at A is $${deg(A)}$ and the right angle is at B, as shown.`,
      `一束光沿法线射入折射率为 $${n.tex}$ 的直角玻璃棱镜 ABC 的 AB 面。A 处的角为 $${deg(A)}$，B 为直角，如图所示。`,
    );
    const step = t(
      `The ray enters AB along the normal without bending, and meets AC at an angle of incidence equal to the apex angle, $${deg(A)}$. Leaving into air, $\\sin r = n \\sin A = ${n.tex} \\times ${sinTex(A)} = ${sinTex(r)}$, so $r = ${deg(r)}$.`,
      `光沿法线射入 AB 面，不偏折，射到 AC 面上的入射角等于顶角 $${deg(A)}$。射入空气时 $\\sin r = n \\sin A = ${n.tex} \\times ${sinTex(A)} = ${sinTex(r)}$，所以 $r = ${deg(r)}$。`,
    );
    const problem =
      ask === "out"
        ? quantityProblem({
            prompt: t(
              `${setup.en} At what angle to the normal does the ray leave face AC?${note.en}`,
              `${setup["zh-CN"]}光从 AC 面射出时与法线的夹角是多少？${note["zh-CN"]}`,
            ),
            answer: Q.of(r),
            unit: "°",
            mistakes: [
              {
                value: Q.of(r - A),
                why: t("That is the deviation; the question asks for the angle with the normal.", "这是偏向角；题目问的是与法线的夹角。"),
              },
              { value: Q.of(A), why: t("The ray bends as it leaves AC.", "光从 AC 面射出时要偏折。") },
            ],
            solution: t(
              `${step.en}

**Check.** $\\sin A = ${sinTex(A)}$ is less than $\\frac{1}{n}$, so the ray does get out, and bends away from the normal: $${deg(r)} > ${deg(A)}$. ✓`,
              `${step["zh-CN"]}

**检验。** $\\sin A = ${sinTex(A)}$ 小于 $\\frac{1}{n}$，光能射出，并偏离法线：$${deg(r)} > ${deg(A)}$。✓`,
            ),
          })
        : quantityProblem({
            prompt: t(
              `${setup.en} Through what angle has the ray been turned from its original direction when it leaves face AC?${note.en}`,
              `${setup["zh-CN"]}光从 AC 面射出时，相对于原来的方向偏转了多大的角？${note["zh-CN"]}`,
            ),
            answer: Q.of(r - A),
            unit: "°",
            mistakes: [
              {
                value: Q.of(r),
                why: t(
                  "$r$ is measured from the normal to AC, which is itself turned by $A$ from the original direction.",
                  "$r$ 是从 AC 面的法线量起的，而这条法线本身与原方向成 $A$ 角。",
                ),
              },
            ],
            solution: t(
              `${step.en}

The normal to AC makes $${deg(A)}$ with the original direction, and the ray leaves at $${deg(r)}$ to that normal on the far side, so it has been turned through $r - A = ${r} - ${A} = ${deg(r - A)}$, towards the base.

**Check.** A ray that did not bend would have $r = A$ and no deviation. ✓`,
              `${step["zh-CN"]}

AC 面的法线与原方向成 $${deg(A)}$，出射光线在法线另一侧与法线成 $${deg(r)}$，所以光线偏转了 $r - A = ${r} - ${A} = ${deg(r - A)}$，偏向底边。

**检验。** 如果光不偏折，$r = A$，偏向角为零。✓`,
            ),
          });
    return {
      ...problem,
      figure: {
        svg: prism(A, { refraction: r, labels: { apex: `${A}°`, refracted: ask === "out" ? "?" : `${r}°` } }),
        alt: t(
          `A ray enters face AB of a right-angled prism square on and leaves through face AC, bent towards the base; the angle at A is ${A}°.`,
          `一束光垂直射入直角棱镜的 AB 面，从 AC 面射出并向底边偏折；A 处的角为 ${A}°。`,
        ),
      },
    };
  },
};

/** prismTirCases are a refractive index and an apex angle. */
const prismTirCases: readonly (readonly [Index, number])[] = [
  [idx("1.5"), 45],
  [idx("1.5"), 30],
  [frac(4, 3), 45],
  [idx("1.6"), 45],
  [idx("2.4"), 30],
  [idx("1.2"), 53],
  [idx("1.8"), 37],
  [idx("1.7"), 37],
  [idx("1.4"), 45],
  [frac(4, 3), 53],
  [idx("1.5"), 37],
  [idx("1.6"), 37],
];

const prismTotalReflection: KnowledgePointDef = {
  id: "total-reflection-in-a-prism",
  title: t("Is the ray totally reflected in the prism?", "光在棱镜中是否发生全反射"),
  explanation: t(
    `For the ray entering face AB of a right-angled prism along its normal, the angle of incidence at the slanting face AC is the apex angle $A$. So it is **totally reflected** if

$$A \\ge C, \\quad \\text{that is} \\quad n \\sin A \\ge 1,$$

and otherwise refracted out, bent towards the base. A prism with $A = 45^{\\circ}$ reflects totally for any $n \\ge \\sqrt{2} \\approx 1.41$, so ordinary glass turns the light through $90^{\\circ}$ and it leaves through the base square on.

{{figure 0}}

> **Watch out.** Compare $\\sin A$ with $\\frac{1}{n}$; a prism of water ($n = \\frac{4}{3}$) does not totally reflect at $45^{\\circ}$.`,
    `光沿法线射入直角棱镜 AB 面，在斜面 AC 上的入射角就是顶角 $A$。所以当

$$A \\ge C, \\quad \\text{即} \\quad n \\sin A \\ge 1$$

时光**发生全反射**，否则折射射出，向底边偏折。$A = 45^{\\circ}$ 的棱镜，只要 $n \\ge \\sqrt{2} \\approx 1.41$ 就发生全反射，所以普通玻璃棱镜能使光转过 $90^{\\circ}$，再从底面垂直射出。

{{figure 0}}

> **注意。** 要比较 $\\sin A$ 与 $\\frac{1}{n}$；水做的棱镜（$n = \\frac{4}{3}$）在 $45^{\\circ}$ 时不发生全反射。`,
  ),
  figures: [
    {
      svg: prism(45, { labels: { apex: "45°", incident: "45°", reflected: "45°" } }),
      alt: t(
        "In a glass prism with a 45° angle at A, a ray entering face AB square on meets face AC at 45°, beyond the critical angle, is totally reflected straight down and leaves through the base BC square on.",
        "在 A 角为 45° 的玻璃棱镜中，垂直射入 AB 面的光以 45° 射到 AC 面上，大于临界角，发生全反射后竖直向下，从底面 BC 垂直射出。",
      ),
    },
  ],
  generate(rng) {
    const [n, A] = rng.cycle(prismTirCases);
    const product = n.v.mul(sinQ(A)).toNumber();
    const tir = product >= 1;
    const note = trigNote(A);
    const problem = outcomeProblem(
      rng,
      t(
        `A ray enters face AB of a right-angled prism of refractive index $${n.tex}$ along its normal, as shown. The angle at A is $${deg(A)}$. What happens to the ray at face AC?${note.en}`,
        `一束光沿法线射入折射率为 $${n.tex}$ 的直角棱镜的 AB 面，如图所示。A 处的角为 $${deg(A)}$。光在 AC 面上会怎样？${note["zh-CN"]}`,
      ),
      (tir ? "reflected" : "base") as "reflected" | "base" | "apex" | "straight",
      {
        reflected: t("It is totally reflected", "发生全反射"),
        base: t("It is refracted out, bent towards the base", "折射射出，向底边偏折"),
        apex: t("It is refracted out, bent towards the apex", "折射射出，向顶角偏折"),
        straight: t("It goes out without bending", "不偏折地射出"),
      },
      t(
        `The angle of incidence at AC equals the apex angle, $${deg(A)}$. Then $n \\sin A = ${n.tex} \\times ${sinTex(A)} \\approx ${product.toFixed(3)}$, which is ${tir ? "at least 1: the angle is at or beyond the critical angle, so no ray can be refracted out" : "less than 1: the angle is below the critical angle, so the ray gets out, bending away from the normal, towards the base"}.`,
        `AC 面上的入射角等于顶角 $${deg(A)}$。$n \\sin A = ${n.tex} \\times ${sinTex(A)} \\approx ${product.toFixed(3)}$，${tir ? "不小于 1：入射角不小于临界角，不可能有折射光射出" : "小于 1：入射角小于临界角，光能射出，偏离法线，向底边偏折"}。`,
      ),
      t(
        `The critical angle is $C \\approx ${((Math.asin(1 / n.v.toNumber()) * 180) / Math.PI).toFixed(1)}^{\\circ}$, ${tir ? "not more than" : "more than"} $${deg(A)}$.`,
        `临界角 $C \\approx ${((Math.asin(1 / n.v.toNumber()) * 180) / Math.PI).toFixed(1)}^{\\circ}$，${tir ? "不大于" : "大于"} $${deg(A)}$。`,
      ),
    );
    return {
      ...problem,
      figure: {
        svg: prism(A, { incidentOnly: true, labels: { apex: `${A}°` } }),
        alt: t(
          `A ray enters face AB of a right-angled prism square on and reaches face AC; the angle at A is ${A}°, and what happens next is not drawn.`,
          `一束光垂直射入直角棱镜的 AB 面，到达 AC 面；A 处的角为 ${A}°，之后的光路没有画出。`,
        ),
      },
    };
  },
};

/** raysInBlocksAndPrisms teaches ray problems in semicircular blocks and right-angled prisms. */
export const raysInBlocksAndPrisms: TopicDef = {
  id: "rays-in-blocks-and-prisms",
  title: t("Rays in Glass Blocks and Prisms", "玻璃砖和棱镜中的光路"),
  summary: t(
    "Trace rays through semicircular blocks and right-angled prisms: find the angles out, the deviation and the refractive index, and decide when the light is totally reflected.",
    "画出光在半圆形玻璃砖和直角棱镜中的光路：求出射角、偏向角和折射率，判断光是否发生全反射。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["total-internal-reflection"],
  encompasses: [{ topic: "total-internal-reflection", weight: 0.3 }],
  intro: t(
    `Glass blocks and prisms are where optics problems are most often set: a ray goes in, bends or does not, meets another face, and either gets out or is trapped.

The trick in every case is to find the normal at each face, notice where a ray meets a face square on and so does not bend, and then use Snell's law or the critical angle.

In this lesson we trace rays through semicircular blocks and right-angled prisms.`,
    `玻璃砖和棱镜是光学题中最常见的情景：光射入，偏折或不偏折，射到另一个面上，或者射出，或者被"困"在里面。

解题的关键是找出每个面上的法线，注意光在哪个面上垂直入射而不偏折，再用折射定律或临界角。

这节课画出光在半圆形玻璃砖和直角棱镜中的光路。`,
  ),
  knowledgePoints: [semicircularBlockKp, rightAngledPrism, prismTotalReflection],
};

// ---------------------------------------------------------------- the thin lens equation

/** imageDistance is v from 1/u + 1/v = 1/f, real distances positive and virtual ones negative. */
const imageDistance = (u: number, f: number) => Q.of(u * f).div(Q.of(u - f));
/** lensCases are object distances and focal lengths, in centimetres, of a converging lens or mirror; the last four give virtual images. */
const lensCases: readonly (readonly [number, number])[] = [
  [30, 10],
  [20, 10],
  [15, 10],
  [60, 20],
  [6, 10],
  [30, 20],
  [24, 8],
  [12, 8],
  [8, 12],
  [36, 12],
  [18, 12],
  [4, 6],
  [12, 10],
  [5, 10],
];
const cmQ = (v: Q) => `${show(v)}\\ \\mathrm{cm}`;

const lensEquation: KnowledgePointDef = {
  id: "the-thin-lens-equation",
  title: t("The thin lens equation", "透镜成像公式"),
  explanation: t(
    `For a thin lens of focal length $f$, an object at distance $u$ forms an image at distance $v$ with

$$\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f},$$

written in AP Physics as $\\frac{1}{s_o} + \\frac{1}{s_i} = \\frac{1}{f}$. Distances to **real** objects and images are positive, a **virtual** image (on the object's side) has a **negative** $v$, and a converging lens has $f > 0$.

For $u = 30\\ \\mathrm{cm}$, $f = 10\\ \\mathrm{cm}$: $\\frac{1}{v} = \\frac{1}{10} - \\frac{1}{30} = \\frac{1}{15}$, a real image $15\\ \\mathrm{cm}$ behind the lens. For an object inside the focal length, $\\frac{1}{v}$ comes out negative: the virtual image of a magnifying glass.

> **Watch out.** Find $\\frac{1}{v}$ first and only then turn it over; $v$ is not $f - u$.`,
    `焦距为 $f$ 的薄透镜，物距为 $u$ 时像距 $v$ 满足

$$\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f},$$

AP 物理中写作 $\\frac{1}{s_o} + \\frac{1}{s_i} = \\frac{1}{f}$。**实**物和**实**像的距离取正，**虚**像（与物体在同侧）的 $v$ 取**负**，凸透镜的 $f > 0$。

例如 $u = 30\\ \\mathrm{cm}$，$f = 10\\ \\mathrm{cm}$：$\\frac{1}{v} = \\frac{1}{10} - \\frac{1}{30} = \\frac{1}{15}$，在透镜另一侧 $15\\ \\mathrm{cm}$ 处成实像。物体在焦距以内时，$\\frac{1}{v}$ 为负：这就是放大镜所成的虚像。

> **注意。** 先求出 $\\frac{1}{v}$，再取倒数；$v$ 不等于 $f - u$。`,
  ),
  generate(rng) {
    const [u, f] = rng.cycle(lensCases);
    const v = imageDistance(u, f);
    const virtual = v.toNumber() < 0;
    const problem = quantityProblem({
      prompt: t(
        `An object stands $${u}\\ \\mathrm{cm}$ from a converging lens of focal length $${f}\\ \\mathrm{cm}$, as shown. Find the image distance, taking it as negative if the image is virtual.`,
        `物体放在焦距为 $${f}\\ \\mathrm{cm}$ 的凸透镜前 $${u}\\ \\mathrm{cm}$ 处，如图所示。求像距（若成虚像，像距取负值）。`,
      ),
      answer: v,
      unit: "cm",
      mistakes: [
        {
          value: Q.of(u * f).div(Q.of(u + f)),
          why: t("Subtract: $\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}$.", "要相减：$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}$。"),
        },
        ...(virtual
          ? [
              {
                value: v.neg(),
                why: t("The image is on the object's side, a virtual image, so $v$ is negative.", "像与物体在同侧，是虚像，$v$ 为负。"),
              },
            ]
          : []),
        {
          value: Q.of(u - f),
          why: t(
            "Use the reciprocals: $\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}$.",
            "要用倒数关系：$\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}$。",
          ),
        },
      ],
      solution: t(
        `From $\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}$,

$$\\frac{1}{v} = \\frac{1}{${f}} - \\frac{1}{${u}} = ${show(Q.one.div(v))}\\ \\mathrm{cm^{-1}}, \\qquad v = ${cmQ(v)}.$$

${virtual ? "The negative sign means a virtual image on the same side as the object: the object is inside the focal length." : "The positive sign means a real image on the far side of the lens."}

**Check.** $\\frac{1}{${u}} + \\frac{1}{${show(v)}} = \\frac{1}{${f}}$. ✓`,
        `由 $\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}$，

$$\\frac{1}{v} = \\frac{1}{${f}} - \\frac{1}{${u}} = ${show(Q.one.div(v))}\\ \\mathrm{cm^{-1}}, \\qquad v = ${cmQ(v)}.$$

${virtual ? "负号表示像与物体在同侧，是虚像：物体在焦距以内。" : "正号表示在透镜另一侧成实像。"}

**检验。** $\\frac{1}{${u}} + \\frac{1}{${show(v)}} = \\frac{1}{${f}}$。✓`,
      ),
    });
    return {
      ...problem,
      figure: {
        svg: convexLens(u, f, { distances: { u: `${u} cm` } }),
        alt: t(
          `An upright object ${u} cm in front of a converging lens of focal length ${f} cm, with its foci F and the points 2F marked.`,
          `凸透镜前 ${u} cm 处立着一个物体，透镜焦距为 ${f} cm，标出了焦点 F 和 2F 点。`,
        ),
      },
    };
  },
};

const magnification: KnowledgePointDef = {
  id: "magnification-of-a-lens",
  title: t("Magnification", "放大率"),
  explanation: t(
    `The **magnification** compares the image's height with the object's:

$$m = \\frac{h'}{h} = \\frac{|v|}{u}.$$

The rays through the optical centre go straight on, so the image and object subtend the same angle there, and their heights are in the ratio of their distances. In AP Physics $m = -\\frac{s_i}{s_o}$, its sign telling inverted (negative) from upright (positive).

{{figure 0}}

> **Watch out.** It is the image distance over the object distance, not the other way round.`,
    `**放大率**是像高与物高之比：

$$m = \\frac{h'}{h} = \\frac{|v|}{u}.$$

通过光心的光线不偏折，像和物对光心所张的角相同，所以像高与物高之比等于像距与物距之比。AP 物理中写作 $m = -\\frac{s_i}{s_o}$，符号表示倒立（负）或正立（正）。

{{figure 0}}

> **注意。** 是像距比物距，不是物距比像距。`,
  ),
  figures: [
    {
      svg: convexLens(30, 10, { rays: true, distances: { u: "30 cm", v: "15 cm" } }),
      alt: t(
        "An object 30 cm from a lens of focal length 10 cm and its real, inverted image 15 cm behind the lens, half as tall.",
        "物体在焦距为 10 cm 的透镜前 30 cm 处，在透镜后 15 cm 处成倒立的实像，像高为物高的一半。",
      ),
    },
  ],
  generate(rng) {
    const [u, f] = rng.cycle(lensCases);
    const v = imageDistance(u, f);
    const m = v.abs().div(Q.of(u));
    const virtual = v.toNumber() < 0;
    const h = p(rng.pick(["2", "3", "4", "1.5", "6"]));
    const ask = rng.cycle(["height", "m"] as const);
    const nature = virtual ? t("upright and virtual", "正立的虚像") : t("inverted and real", "倒立的实像");
    const step = t(
      `First the image distance: $\\frac{1}{v} = \\frac{1}{${f}} - \\frac{1}{${u}}$, so $v = ${cmQ(v)}$, ${virtual ? "a virtual image" : "a real image"}. The magnification is $m = \\frac{|v|}{u} = \\frac{${show(v.abs())}}{${u}} = ${show(m)}$.`,
      `先求像距：$\\frac{1}{v} = \\frac{1}{${f}} - \\frac{1}{${u}}$，所以 $v = ${cmQ(v)}$，${virtual ? "是虚像" : "是实像"}。放大率 $m = \\frac{|v|}{u} = \\frac{${show(v.abs())}}{${u}} = ${show(m)}$。`,
    );
    if (ask === "m")
      return quantityProblem({
        prompt: t(
          `An object stands $${u}\\ \\mathrm{cm}$ from a converging lens of focal length $${f}\\ \\mathrm{cm}$. What is the magnification, the image's height divided by the object's?`,
          `物体放在焦距为 $${f}\\ \\mathrm{cm}$ 的凸透镜前 $${u}\\ \\mathrm{cm}$ 处。放大率（像高与物高之比）是多少？`,
        ),
        answer: m,
        unit: "",
        mistakes: [
          {
            value: Q.one.div(m),
            why: t("It is $\\frac{|v|}{u}$, image distance over object distance.", "放大率是 $\\frac{|v|}{u}$，像距比物距。"),
          },
        ],
        solution: t(
          `${step.en}

The image is ${nature.en}, ${m.toNumber() > 1 ? "larger than" : m.toNumber() < 1 ? "smaller than" : "the same size as"} the object.

**Check.** ${m.toNumber() > 1 ? "Objects between F and 2F, or inside F, give enlarged images." : m.toNumber() < 1 ? "Objects beyond 2F give diminished images." : "An object at 2F gives an image the same size."} ✓`,
          `${step["zh-CN"]}

所成的像是${nature["zh-CN"]}，${m.toNumber() > 1 ? "比物体大" : m.toNumber() < 1 ? "比物体小" : "与物体等大"}。

**检验。** ${m.toNumber() > 1 ? "物体在 F 与 2F 之间或在 F 以内时成放大的像。" : m.toNumber() < 1 ? "物体在 2F 以外时成缩小的像。" : "物体在 2F 处时成等大的像。"}✓`,
        ),
      });
    const hi = h.mul(m);
    return quantityProblem({
      prompt: t(
        `An object $${cmQ(h)}$ tall stands $${u}\\ \\mathrm{cm}$ from a converging lens of focal length $${f}\\ \\mathrm{cm}$. How tall is its image?`,
        `高 $${cmQ(h)}$ 的物体放在焦距为 $${f}\\ \\mathrm{cm}$ 的凸透镜前 $${u}\\ \\mathrm{cm}$ 处。像高是多少？`,
      ),
      answer: hi,
      unit: "cm",
      mistakes: [
        {
          value: h.div(m),
          why: t("The heights are in the ratio $\\frac{|v|}{u}$, image over object.", "像高与物高之比为 $\\frac{|v|}{u}$，像距比物距。"),
        },
        { value: h, why: t("Only an object at 2F gives an image of the same size.", "只有物体在 2F 处时才成等大的像。") },
      ],
      solution: t(
        `${step.en}

So the image is $h' = mh = ${show(m)} \\times ${show(h)} = ${cmQ(hi)}$ tall, ${nature.en}.

**Check.** $\\frac{h'}{h} = \\frac{${show(hi)}}{${show(h)}} = \\frac{|v|}{u}$. ✓`,
        `${step["zh-CN"]}

所以像高 $h' = mh = ${show(m)} \\times ${show(h)} = ${cmQ(hi)}$，是${nature["zh-CN"]}。

**检验。** $\\frac{h'}{h} = \\frac{${show(hi)}}{${show(h)}} = \\frac{|v|}{u}$。✓`,
      ),
    });
  },
};

const divergingCases: readonly (readonly [number, number])[] = [
  [10, 10],
  [30, 15],
  [15, 30],
  [12, 6],
  [6, 12],
  [20, 20],
  [40, 10],
  [60, 30],
  [30, 60],
  [24, 12],
  [12, 24],
  [36, 18],
];

const divergingLens: KnowledgePointDef = {
  id: "images-in-a-diverging-lens",
  title: t("Images in a diverging lens", "凹透镜成像"),
  explanation: t(
    `The same equation holds for a **diverging** lens, with a **negative** focal length, $f = -|f|$:

$$\\frac{1}{v} = -\\frac{1}{|f|} - \\frac{1}{u},$$

so $v$ is always negative: a diverging lens forms only **virtual, upright, diminished** images, on the object's side and closer to the lens than its focus. Rays parallel to the axis leave as if from the near focus, which is where the image is drawn from.

{{figure 0}}

> **Watch out.** Put the minus sign on $f$, then the image distance comes out negative by itself.`,
    `**凹透镜**也满足同一公式，只是焦距取**负**值，$f = -|f|$：

$$\\frac{1}{v} = -\\frac{1}{|f|} - \\frac{1}{u},$$

所以 $v$ 总为负：凹透镜只成**正立、缩小的虚像**，像与物体在同侧，且在焦点与透镜之间。平行于主光轴的光线经凹透镜后，反向延长线过同侧的焦点，据此作出像。

{{figure 0}}

> **注意。** 把负号加在 $f$ 上，像距自然就是负的。`,
  ),
  figures: [
    {
      svg: concaveLens(20, 10, { rays: true, distances: { u: "20 cm" } }),
      alt: t(
        "An object 20 cm from a diverging lens of focal length 10 cm; the ray parallel to the axis leaves as if from the near focus, and the virtual, upright, smaller image is where its backward line meets the ray through the centre.",
        "物体在焦距为 10 cm 的凹透镜前 20 cm 处；平行于主光轴的光线射出后反向延长线过同侧焦点，与过光心的光线交于一点，成正立、缩小的虚像。",
      ),
    },
  ],
  generate(rng) {
    const [u, f] = rng.cycle(divergingCases);
    const v = Q.of(-(u * f)).div(Q.of(u + f));
    const problem = quantityProblem({
      prompt: t(
        `An object stands $${u}\\ \\mathrm{cm}$ from a diverging lens of focal length $${f}\\ \\mathrm{cm}$, as shown. Find the image distance, taking a virtual image's distance as negative.`,
        `物体放在焦距为 $${f}\\ \\mathrm{cm}$ 的凹透镜前 $${u}\\ \\mathrm{cm}$ 处，如图所示。求像距（虚像的像距取负值）。`,
      ),
      answer: v,
      unit: "cm",
      mistakes: [
        { value: v.neg(), why: t("A diverging lens forms a virtual image, so $v$ is negative.", "凹透镜成虚像，$v$ 为负。") },
        ...(u === f
          ? []
          : [
              {
                value: imageDistance(u, f),
                why: t(
                  `A diverging lens has a negative focal length: $f = -${f}\\ \\mathrm{cm}$.`,
                  `凹透镜的焦距为负：$f = -${f}\\ \\mathrm{cm}$。`,
                ),
              },
            ]),
      ],
      solution: t(
        `For a diverging lens $f = -${f}\\ \\mathrm{cm}$, so

$$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = -\\frac{1}{${f}} - \\frac{1}{${u}} = ${show(Q.one.div(v))}\\ \\mathrm{cm^{-1}}, \\qquad v = ${cmQ(v)}.$$

The image is virtual and upright, $${show(v.neg())}\\ \\mathrm{cm}$ from the lens on the object's side.

**Check.** It lies between the lens and the focus, $${show(v.neg())} < ${f}$, as for every image in a diverging lens. ✓`,
        `凹透镜 $f = -${f}\\ \\mathrm{cm}$，所以

$$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = -\\frac{1}{${f}} - \\frac{1}{${u}} = ${show(Q.one.div(v))}\\ \\mathrm{cm^{-1}}, \\qquad v = ${cmQ(v)}.$$

像是正立的虚像，在物体同侧、距透镜 $${show(v.neg())}\\ \\mathrm{cm}$ 处。

**检验。** 像在透镜与焦点之间，$${show(v.neg())} < ${f}$，凹透镜所成的像都是这样。✓`,
      ),
    });
    return {
      ...problem,
      figure: {
        svg: concaveLens(u, f, { distances: { u: `${u} cm` } }),
        alt: t(
          `An upright object ${u} cm in front of a diverging lens of focal length ${f} cm, its foci F marked.`,
          `凹透镜前 ${u} cm 处立着一个物体，透镜焦距为 ${f} cm，标出了焦点 F。`,
        ),
      },
    };
  },
};

/** thinLensEquation teaches 1/u + 1/v = 1/f, magnification and diverging lenses. */
export const thinLensEquation: TopicDef = {
  id: "thin-lens-equation",
  title: t("The Thin Lens Equation", "透镜成像公式"),
  summary: t(
    "Use 1/u + 1/v = 1/f with real distances positive to locate images in converging and diverging lenses, and find their magnification.",
    "用 1/u + 1/v = 1/f（实距离取正）确定凸透镜和凹透镜所成像的位置，求放大率。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["images-by-a-convex-lens"],
  encompasses: [{ topic: "images-by-a-convex-lens", weight: 0.3 }],
  intro: t(
    `Drawing rays tells you roughly where a lens puts an image. One equation tells you exactly, for any lens and any object: 1/u + 1/v = 1/f.

With one sign rule, real distances positive and virtual ones negative, it covers cameras, projectors, magnifying glasses and the diverging lenses in glasses for short sight.

In this lesson we use the thin lens equation and the magnification.`,
    `画光路能大致告诉我们透镜在哪里成像。一个公式就能准确地告诉我们，对任何透镜和任何物体都适用：1/u + 1/v = 1/f。

只要规定实距离取正、虚距离取负，它就能用于照相机、投影仪、放大镜，以及近视眼镜中的凹透镜。

这节课使用透镜成像公式和放大率。`,
  ),
  knowledgePoints: [lensEquation, magnification, divergingLens],
};

// ---------------------------------------------------------------- spherical mirrors

/** mirrorRadii are radii of curvature in centimetres, whether the mirror is concave, and whether the focal length is asked. */
const mirrorRadii: readonly (readonly [number, boolean, boolean])[] = [
  [20, true, true],
  [30, false, false],
  [40, false, true],
  [16, true, false],
  [60, true, true],
  [24, false, true],
  [50, true, false],
  [36, false, false],
  [10, true, true],
  [80, false, true],
  [40, true, false],
  [20, false, false],
];

const mirrorFocal: KnowledgePointDef = {
  id: "focal-length-of-a-spherical-mirror",
  title: t("The focal length of a spherical mirror, f = R/2", "球面镜的焦距 f = R/2"),
  explanation: t(
    `A **concave** mirror reflects rays parallel to its axis through a real **focus** F; a **convex** mirror spreads them as if they came from a virtual focus behind it. For a mirror that is a small part of a sphere of radius $R$ (the distance from the mirror to its **centre of curvature** C),

$$f = \\frac{R}{2}:$$

the focus lies halfway between the mirror and C. In the real-is-positive convention a concave mirror has $f > 0$, a convex mirror $f < 0$.

> **Watch out.** The focus is half the radius from the mirror, not at the centre of curvature.`,
    `**凹面镜**把平行于主光轴的光线反射后会聚于实**焦点** F；**凸面镜**使它们发散，好像从镜后的虚焦点射出。镜面是半径为 $R$ 的球面的一小部分时（$R$ 是镜面到**球心** C 的距离），

$$f = \\frac{R}{2}:$$

焦点在镜面与球心的正中间。按实正虚负的规定，凹面镜 $f > 0$，凸面镜 $f < 0$。

> **注意。** 焦点到镜面的距离是半径的一半，焦点不在球心。`,
  ),
  generate(rng) {
    const [r, concave, askF] = rng.cycle(mirrorRadii);
    const R = Q.of(r);
    const kind = concave ? t("concave", "凹") : t("convex", "凸");
    const f = R.div(Q.of(2));
    if (askF)
      return quantityProblem({
        prompt: t(
          `A ${kind.en} mirror is part of a sphere of radius $${cmQ(R)}$. How far is its focus from the mirror?`,
          `某${kind["zh-CN"]}面镜是半径为 $${cmQ(R)}$ 的球面的一部分。它的焦点到镜面的距离是多少？`,
        ),
        answer: f,
        unit: "cm",
        mistakes: [
          {
            value: R,
            why: t(
              "The focus is halfway to the centre of curvature: $f = \\frac{R}{2}$.",
              "焦点在镜面与球心的正中间：$f = \\frac{R}{2}$。",
            ),
          },
          { value: R.mul(Q.of(2)), why: t("$f = \\frac{R}{2}$, not $2R$.", "$f = \\frac{R}{2}$，不是 $2R$。") },
        ],
        solution: t(
          `For a spherical mirror the focus lies halfway between the mirror and its centre of curvature:

$$f = \\frac{R}{2} = \\frac{${show(R)}}{2} = ${cmQ(f)}${concave ? ", in front of the mirror" : ", behind the mirror (a virtual focus)"}.$$

**Check.** $2f = ${show(R)}\\ \\mathrm{cm} = R$. ✓`,
          `球面镜的焦点在镜面与球心的正中间：

$$f = \\frac{R}{2} = \\frac{${show(R)}}{2} = ${cmQ(f)}${concave ? "\\text{，在镜前}" : "\\text{，在镜后（虚焦点）}"}.$$

**检验。** $2f = ${show(R)}\\ \\mathrm{cm} = R$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `Light parallel to the axis of a ${kind.en} mirror ${concave ? "is reflected through a point" : "is reflected as if from a point behind the mirror"} $${cmQ(f)}$ from the mirror. What is the mirror's radius of curvature?`,
        `平行于${kind["zh-CN"]}面镜主光轴的光线经反射后${concave ? "会聚于" : "反向延长线交于镜后"}距镜面 $${cmQ(f)}$ 的一点。镜面的半径是多少？`,
      ),
      answer: R,
      unit: "cm",
      mistakes: [{ value: f.div(Q.of(2)), why: t("The radius is twice the focal length: $R = 2f$.", "半径是焦距的两倍：$R = 2f$。") }],
      solution: t(
        `The point is the mirror's focus, so $f = ${cmQ(f)}$, and $f = \\frac{R}{2}$ gives

$$R = 2f = 2 \\times ${show(f)} = ${cmQ(R)}.$$

**Check.** The centre of curvature is twice as far from the mirror as the focus. ✓`,
        `这一点就是焦点，$f = ${cmQ(f)}$，由 $f = \\frac{R}{2}$ 得

$$R = 2f = 2 \\times ${show(f)} = ${cmQ(R)}.$$

**检验。** 球心到镜面的距离是焦点到镜面距离的两倍。✓`,
      ),
    });
  },
};

const mirrorEquation: KnowledgePointDef = {
  id: "the-mirror-equation",
  title: t("The mirror equation", "球面镜成像公式"),
  explanation: t(
    `Spherical mirrors obey the same equation as thin lenses:

$$\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}, \\qquad m = \\frac{|v|}{u},$$

with real distances, **in front of** the mirror, positive. A concave mirror has $f > 0$: like a converging lens, it gives a real inverted image of a distant object and a virtual upright enlarged image of an object inside F. A convex mirror has $f < 0$ and always gives a virtual, upright, smaller image behind it.

> **Watch out.** For a mirror the real image is on the **same** side as the object, in front; a virtual image is behind the mirror.`,
    `球面镜与薄透镜满足同一公式：

$$\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}, \\qquad m = \\frac{|v|}{u},$$

镜**前**的实距离取正。凹面镜 $f > 0$：与凸透镜一样，远处物体成倒立的实像，F 以内的物体成正立、放大的虚像。凸面镜 $f < 0$，总是在镜后成正立、缩小的虚像。

> **注意。** 对面镜来说，实像与物体在**同侧**，都在镜前；虚像在镜后。`,
  ),
  generate(rng) {
    const convex = rng.cycle([false, false, true]);
    const [u, fAbs] = convex ? rng.pick(divergingCases) : rng.pick(lensCases);
    const v = convex ? Q.of(-(u * fAbs)).div(Q.of(u + fAbs)) : imageDistance(u, fAbs);
    const virtual = v.toNumber() < 0;
    const kind = convex ? t("convex", "凸") : t("concave", "凹");
    return quantityProblem({
      prompt: t(
        `An object stands $${u}\\ \\mathrm{cm}$ in front of a ${kind.en} mirror of focal length $${fAbs}\\ \\mathrm{cm}$. Find the image distance, positive in front of the mirror and negative behind it.`,
        `物体放在焦距为 $${fAbs}\\ \\mathrm{cm}$ 的${kind["zh-CN"]}面镜前 $${u}\\ \\mathrm{cm}$ 处。求像距（镜前为正，镜后为负）。`,
      ),
      answer: v,
      unit: "cm",
      mistakes: [
        ...(virtual
          ? [
              {
                value: v.neg(),
                why: t("The image is behind the mirror, a virtual image, so $v$ is negative.", "像在镜后，是虚像，$v$ 为负。"),
              },
            ]
          : []),
        {
          value: Q.of(u * fAbs).div(Q.of(u + fAbs)),
          why: t(
            "$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}$, with the sign of $f$.",
            "$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}$，$f$ 要带符号。",
          ),
        },
      ],
      solution: t(
        `${convex ? `A convex mirror has $f = -${fAbs}\\ \\mathrm{cm}$` : `A concave mirror has $f = +${fAbs}\\ \\mathrm{cm}$`}, so

$$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = ${convex ? "-" : ""}\\frac{1}{${fAbs}} - \\frac{1}{${u}} = ${show(Q.one.div(v))}\\ \\mathrm{cm^{-1}}, \\qquad v = ${cmQ(v)}.$$

${virtual ? "The image is virtual and upright, behind the mirror." : "The image is real and inverted, in front of the mirror."}

**Check.** $\\frac{1}{${u}} + \\frac{1}{${show(v)}} = ${convex ? "-" : ""}\\frac{1}{${fAbs}}$. ✓`,
        `${convex ? `凸面镜 $f = -${fAbs}\\ \\mathrm{cm}$` : `凹面镜 $f = +${fAbs}\\ \\mathrm{cm}$`}，所以

$$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = ${convex ? "-" : ""}\\frac{1}{${fAbs}} - \\frac{1}{${u}} = ${show(Q.one.div(v))}\\ \\mathrm{cm^{-1}}, \\qquad v = ${cmQ(v)}.$$

${virtual ? "像是正立的虚像，在镜后。" : "像是倒立的实像，在镜前。"}

**检验。** $\\frac{1}{${u}} + \\frac{1}{${show(v)}} = ${convex ? "-" : ""}\\frac{1}{${fAbs}}$。✓`,
      ),
    });
  },
};

const mirrorFacts: readonly Fact[] = [
  fact(
    ["Why is the wing mirror on the passenger side of a car usually convex?", "汽车右侧的后视镜为什么常用凸面镜？"],
    ["It gives a wider field of view", "它能扩大视野"],
    [
      ["It makes cars look larger", "它使汽车看起来更大"],
      ["It forms a real image", "它成实像"],
      ["It focuses sunlight", "它能会聚阳光"],
    ],
    [
      "A convex mirror spreads reflected light and forms a smaller, upright, virtual image, so a wide scene fits in the mirror; cars look farther away than they are.",
      "凸面镜使反射光发散，成正立、缩小的虚像，能看到更大的范围；不过车辆看起来比实际远。",
    ],
  ),
  fact(
    [
      "A make-up mirror shows an upright, enlarged face. What kind of mirror is it, and where is the face?",
      "化妆镜中看到正立、放大的脸。它是什么镜？脸在什么位置？",
    ],
    ["Concave, with the face inside its focal length", "凹面镜，脸在焦距以内"],
    [
      ["Convex, with the face anywhere", "凸面镜，脸在任意位置"],
      ["Concave, with the face beyond C", "凹面镜，脸在球心以外"],
      ["Plane, at any distance", "平面镜，任意距离"],
    ],
    [
      "A concave mirror gives an upright, enlarged, virtual image only of an object inside F.",
      "凹面镜只有当物体在焦点以内时才成正立、放大的虚像。",
    ],
  ),
  fact(
    [
      "Where is the bulb placed in a car headlamp's concave reflector, to send out a parallel beam?",
      "汽车前灯的凹面反射镜中，灯泡放在哪里才能射出平行光？",
    ],
    ["At the focus", "焦点处"],
    [
      ["At the centre of curvature", "球心处"],
      ["Right against the mirror", "紧贴镜面"],
      ["Anywhere in front", "镜前任意位置"],
    ],
    [
      "Light from the focus is reflected parallel to the axis, the reverse of parallel light being brought to the focus.",
      "从焦点射出的光经反射后平行于主光轴，这正是平行光会聚于焦点的逆过程。",
    ],
  ),
  fact(
    ["A convex mirror forms an image of an object in front of it. What is the image always like?", "物体在凸面镜前。所成的像总是怎样的？"],
    ["Virtual, upright and smaller", "正立、缩小的虚像"],
    [
      ["Real, inverted and smaller", "倒立、缩小的实像"],
      ["Virtual, upright and larger", "正立、放大的虚像"],
      ["Real, upright and the same size", "正立、等大的实像"],
    ],
    [
      "With f < 0, 1/v = 1/f − 1/u is always negative and |v| < u, so the image is virtual, upright and diminished.",
      "f < 0 时，1/v = 1/f − 1/u 总为负，且 |v| < u，所以成正立、缩小的虚像。",
    ],
  ),
  fact(
    ["An object is placed at the centre of curvature C of a concave mirror. What is the image?", "物体放在凹面镜的球心 C 处。像是怎样的？"],
    ["Real, inverted, the same size, also at C", "倒立、等大的实像，也在 C 处"],
    [
      ["Virtual and upright", "正立的虚像"],
      ["There is no image", "不成像"],
      ["Real and twice the size", "放大两倍的实像"],
    ],
    [
      "With u = R = 2f, 1/v = 1/f − 1/2f = 1/2f, so v = 2f = u and m = 1, inverted.",
      "u = R = 2f，1/v = 1/f − 1/2f = 1/2f，v = 2f = u，m = 1，倒立。",
    ],
  ),
  fact(
    ["An object is placed exactly at the focus of a concave mirror. Where is the image?", "物体正好放在凹面镜的焦点上。像在哪里？"],
    ["There is no image: the reflected rays are parallel", "不成像：反射光是平行光"],
    [
      ["At the centre of curvature", "在球心处"],
      ["At the mirror", "在镜面上"],
      ["Behind the mirror at f", "在镜后 f 处"],
    ],
    [
      "With u = f, 1/v = 0: the reflected rays go out parallel and never meet, the image being at infinity.",
      "u = f 时 1/v = 0：反射光平行射出，永不相交，像在无穷远处。",
    ],
  ),
  fact(
    ["Why are convex mirrors put up at blind corners of roads and in shops?", "为什么在道路急弯处和商店里装凸面镜？"],
    ["They show a wide area in a small mirror", "小镜子里能看到大范围"],
    [
      ["They magnify distant things", "它们能放大远处的东西"],
      ["They form real images on a screen", "它们能在屏上成实像"],
      ["They concentrate light", "它们能会聚光"],
    ],
    ["A convex mirror's diminished images take in a wide field of view.", "凸面镜成缩小的像，视野开阔。"],
  ),
  fact(
    ["A solar cooker uses a large concave mirror. Where should the pot be?", "太阳灶用一个大凹面镜。锅应放在哪里？"],
    ["At the mirror's focus", "凹面镜的焦点处"],
    [
      ["At the centre of curvature", "球心处"],
      ["Behind the mirror", "镜后"],
      ["Close to the mirror's surface", "贴近镜面"],
    ],
    [
      "Sunlight arrives parallel and a concave mirror brings it together at the focus, where the heating is greatest.",
      "太阳光近似平行，凹面镜把它会聚到焦点，那里最热。",
    ],
  ),
  fact(
    ["A dentist uses a small concave mirror held close to a tooth. Why concave?", "牙医用一个小凹面镜靠近牙齿观察。为什么用凹面镜？"],
    ["The tooth is inside the focal length, so its image is upright and enlarged", "牙齿在焦距以内，成正立、放大的像"],
    [
      ["It gives a wide field of view", "它视野开阔"],
      ["It forms a real image on the tooth", "它在牙齿上成实像"],
      ["Convex mirrors cannot be made small", "凸面镜做不小"],
    ],
    [
      "Held within its focal length, a concave mirror magnifies like a magnifying glass.",
      "物体在焦距以内时，凹面镜像放大镜一样成放大的像。",
    ],
  ),
  fact(
    ["A concave mirror has a radius of curvature of 40 cm. What is its focal length?", "某凹面镜的半径为 40 cm。它的焦距是多少？"],
    ["20 cm", "20 cm"],
    [
      ["40 cm", "40 cm"],
      ["80 cm", "80 cm"],
      ["10 cm", "10 cm"],
    ],
    ["The focus is halfway between the mirror and its centre of curvature: f = R/2.", "焦点在镜面与球心的正中间：f = R/2。"],
  ),
  fact(
    [
      "Many large telescopes gather light with a big concave mirror instead of a lens. Which is one reason?",
      "许多大型望远镜用大凹面镜而不用透镜收集光。下列哪项是原因之一？",
    ],
    ["A mirror does not split light into colours", "面镜不会使光发生色散"],
    [
      ["A mirror forms only virtual images", "面镜只成虚像"],
      ["A mirror makes stars bigger", "面镜使星星变大"],
      ["Lenses cannot focus starlight", "透镜不能会聚星光"],
    ],
    [
      "Reflection follows the same law for every colour, so a mirror focuses all colours at one point, while a lens disperses them; a mirror can also be held up from behind.",
      "反射定律对所有颜色的光都一样，面镜把各种颜色会聚于同一点，而透镜会发生色散；面镜还可以从背后支撑。",
    ],
  ),
];

const concaveOrConvex: KnowledgePointDef = {
  id: "uses-of-curved-mirrors",
  title: t("Concave and convex mirrors in use", "凹面镜和凸面镜的应用"),
  explanation: t(
    `A **concave** mirror converges light:

- a source at the focus gives a parallel beam: headlamps, torches, searchlights;
- parallel light is gathered at the focus: solar cookers, reflecting telescopes, satellite dishes;
- an object inside the focus gives an upright, enlarged image: make-up and dentists' mirrors.

A **convex** mirror diverges light and always gives a virtual, upright, smaller image, with a wide field of view: car wing mirrors, mirrors at blind corners and in shops.

> **Watch out.** Objects in a convex mirror look smaller, so they seem farther away than they are.`,
    `**凹面镜**会聚光：

- 光源放在焦点上，射出平行光：汽车前灯、手电筒、探照灯；
- 平行光会聚于焦点：太阳灶、反射式望远镜、卫星天线；
- 物体在焦点以内，成正立、放大的像：化妆镜、牙医的口腔镜。

**凸面镜**发散光，总是成正立、缩小的虚像，视野开阔：汽车后视镜、道路急弯处和商店里的反光镜。

> **注意。** 凸面镜中的物体看起来较小，所以显得比实际远。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(mirrorFacts),
      t("A concave mirror converges light like a convex lens; a convex mirror diverges it.", "凹面镜像凸透镜一样会聚光；凸面镜使光发散。"),
    );
  },
};

/** sphericalMirrors teaches f = R/2, the mirror equation and the uses of curved mirrors. */
export const sphericalMirrors: TopicDef = {
  id: "spherical-mirrors",
  title: t("Spherical Mirrors", "球面镜"),
  summary: t(
    "Use f = R/2 and the mirror equation 1/u + 1/v = 1/f for concave and convex mirrors, and explain their uses.",
    "对凹面镜和凸面镜使用 f = R/2 和成像公式 1/u + 1/v = 1/f，解释它们的应用。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["thin-lens-equation"],
  encompasses: [],
  intro: t(
    `The back of a shiny spoon turns your face small and upright; the inside of it turns it upside down. Curved mirrors form images much as lenses do, by reflection instead of refraction.

A concave mirror gathers light like a converging lens; a convex mirror spreads it like a diverging one, and the same equation describes both.

In this lesson we find focal lengths and images of spherical mirrors and see where they are used.`,
    `锃亮的勺子背面把你的脸映得又小又正，勺子里面却把它倒过来。曲面镜像透镜一样成像，只是靠的是反射而不是折射。

凹面镜像凸透镜一样会聚光，凸面镜像凹透镜一样发散光，同一个公式就能描述它们。

这节课求球面镜的焦距和所成的像，看看它们用在哪里。`,
  ),
  knowledgePoints: [mirrorFocal, mirrorEquation, concaveOrConvex],
};

// ---------------------------------------------------------------- double-slit interference

const slitFigure = (L: Q) => ({
  svg: doubleSlit({ d: "d", L: `L = ${show(L)} m`, spacing: "Δx" }),
  alt: t(
    `Light falls on two narrow slits a distance d apart; on a screen ${show(L)} m away, bright fringes are evenly spaced a distance Δx apart.`,
    `光照射到相距 d 的两条狭缝上；在 ${show(L)} m 外的光屏上，明条纹等间距排列，间距为 Δx。`,
  ),
});

const fringeSpacing: KnowledgePointDef = {
  id: "fringe-spacing",
  title: t("Fringe spacing, Δx = Lλ/d", "条纹间距 Δx = Lλ/d"),
  explanation: t(
    `In **Young's double-slit experiment**, two narrow slits a distance $d$ apart, lit by one source, act as two **coherent** sources. On a screen at distance $L$ they make evenly spaced bright and dark **fringes**, with the spacing between neighbouring bright fringes

$$\\Delta x = \\frac{L}{d}\\lambda.$$

Since $d$ is tiny, a fraction of a millimetre, and $L$ about a metre, the fringes are millimetres apart even though $\\lambda$ is less than a micrometre. Young used this in 1801 to show that light is a wave and to measure its wavelength.

{{figure 0}}

> **Watch out.** Put every length in metres: $\\lambda$ in nm is $\\times 10^{-9}\\ \\mathrm{m}$, $d$ in mm is $\\times 10^{-3}\\ \\mathrm{m}$.`,
    `**杨氏双缝干涉实验**中，相距 $d$ 的两条狭缝被同一光源照亮，成为两个**相干**光源。在距离为 $L$ 的光屏上，形成等间距的明暗相间的**条纹**，相邻两条明条纹的间距为

$$\\Delta x = \\frac{L}{d}\\lambda.$$

$d$ 很小，不到一毫米，$L$ 约为一米，所以虽然 $\\lambda$ 不到一微米，条纹间距却有几毫米。1801 年托马斯·杨用这个实验证明了光是一种波，并测出了它的波长。

{{figure 0}}

> **注意。** 所有长度都化为米：$\\lambda$ 以 nm 为单位时乘 $10^{-9}$，$d$ 以 mm 为单位时乘 $10^{-3}$。`,
  ),
  figures: [slitFigure(Q.one)],
  generate(rng) {
    const ask = rng.cycle(["spacing", "wavelength", "separation"] as const);
    const lam = Q.of(rng.pick([500, 600, 450, 650, 550, 480, 700]));
    const d = p(rng.pick(["0.2", "0.25", "0.4", "0.5", "0.3"]));
    const L = p(rng.pick(["1", "1.2", "0.8", "1.5", "2"]));
    const dx = L.mul(lam.mul(nm)).div(d.mul(mm));
    const dxmm = dx.div(mm);
    const given = t(
      `the slits are $${show(d)}\\ \\mathrm{mm}$ apart and the screen is $${show(L)}\\ \\mathrm{m}$ away`,
      `双缝间距为 $${show(d)}\\ \\mathrm{mm}$，光屏到双缝的距离为 $${show(L)}\\ \\mathrm{m}$`,
    );
    const problem =
      ask === "spacing"
        ? quantityProblem({
            prompt: t(
              `In a double-slit experiment with light of wavelength $${show(lam)}\\ \\mathrm{nm}$, ${given.en}. What is the spacing between neighbouring bright fringes?`,
              `用波长为 $${show(lam)}\\ \\mathrm{nm}$ 的光做双缝干涉实验，${given["zh-CN"]}。相邻两条明条纹的间距是多少？`,
            ),
            answer: dx,
            unit: "m",
            mistakes: [
              {
                value: d.mul(mm).mul(lam.mul(nm)).div(L),
                why: t(
                  "$\\Delta x = \\frac{L}{d}\\lambda$: the distance to the screen goes on top.",
                  "$\\Delta x = \\frac{L}{d}\\lambda$：光屏距离在分子上。",
                ),
              },
              { value: L.mul(lam).div(d), why: t("Turn nanometres and millimetres into metres.", "纳米和毫米都要化为米。") },
            ],
            solution: t(
              `With $\\lambda = ${show(lam)} \\times 10^{-9}\\ \\mathrm{m}$ and $d = ${show(d)} \\times 10^{-3}\\ \\mathrm{m}$,

$$\\Delta x = \\frac{L}{d}\\lambda = \\frac{${show(L)}}{${show(d)} \\times 10^{-3}} \\times ${show(lam)} \\times 10^{-9} = ${qty(dx, "m")} = ${show(dxmm)}\\ \\mathrm{mm}.$$

**Check.** Fringes a few millimetres apart are what the experiment shows. ✓`,
              `$\\lambda = ${show(lam)} \\times 10^{-9}\\ \\mathrm{m}$，$d = ${show(d)} \\times 10^{-3}\\ \\mathrm{m}$，

$$\\Delta x = \\frac{L}{d}\\lambda = \\frac{${show(L)}}{${show(d)} \\times 10^{-3}} \\times ${show(lam)} \\times 10^{-9} = ${qty(dx, "m")} = ${show(dxmm)}\\ \\mathrm{mm}.$$

**检验。** 实验中条纹间距约为几毫米，符合。✓`,
            ),
          })
        : ask === "wavelength"
          ? quantityProblem({
              prompt: t(
                `In a double-slit experiment ${given.en}. Neighbouring bright fringes are $${show(dxmm)}\\ \\mathrm{mm}$ apart. What is the wavelength of the light?`,
                `双缝干涉实验中，${given["zh-CN"]}。相邻两条明条纹的间距为 $${show(dxmm)}\\ \\mathrm{mm}$。光的波长是多少？`,
              ),
              answer: lam.mul(nm),
              unit: "m",
              mistakes: [
                {
                  value: L.mul(dx).div(d.mul(mm)),
                  why: t(
                    "$\\lambda = \\frac{d}{L}\\Delta x$: the slit separation goes on top.",
                    "$\\lambda = \\frac{d}{L}\\Delta x$：双缝间距在分子上。",
                  ),
                },
              ],
              solution: t(
                `From $\\Delta x = \\frac{L}{d}\\lambda$,

$$\\lambda = \\frac{d}{L}\\Delta x = \\frac{${show(d)} \\times 10^{-3}}{${show(L)}} \\times ${show(dxmm)} \\times 10^{-3} = ${qty(lam.mul(nm), "m")} = ${show(lam)}\\ \\mathrm{nm}.$$

**Check.** Visible light lies between about 400 and 760 nm. ✓`,
                `由 $\\Delta x = \\frac{L}{d}\\lambda$，

$$\\lambda = \\frac{d}{L}\\Delta x = \\frac{${show(d)} \\times 10^{-3}}{${show(L)}} \\times ${show(dxmm)} \\times 10^{-3} = ${qty(lam.mul(nm), "m")} = ${show(lam)}\\ \\mathrm{nm}.$$

**检验。** 可见光的波长约在 400 nm 到 760 nm 之间。✓`,
              ),
            })
          : quantityProblem({
              prompt: t(
                `Light of wavelength $${show(lam)}\\ \\mathrm{nm}$ falls on a double slit, and on a screen $${show(L)}\\ \\mathrm{m}$ away the bright fringes are $${show(dxmm)}\\ \\mathrm{mm}$ apart. How far apart are the slits?`,
                `波长为 $${show(lam)}\\ \\mathrm{nm}$ 的光照射到双缝上，在 $${show(L)}\\ \\mathrm{m}$ 外的光屏上，明条纹间距为 $${show(dxmm)}\\ \\mathrm{mm}$。双缝间距是多少？`,
              ),
              answer: d.mul(mm),
              unit: "m",
              mistakes: [
                {
                  value: dx.mul(lam.mul(nm)).div(L),
                  why: t("$d = \\frac{L\\lambda}{\\Delta x}$.", "$d = \\frac{L\\lambda}{\\Delta x}$。"),
                },
              ],
              solution: t(
                `From $\\Delta x = \\frac{L}{d}\\lambda$,

$$d = \\frac{L\\lambda}{\\Delta x} = \\frac{${show(L)} \\times ${show(lam)} \\times 10^{-9}}{${show(dxmm)} \\times 10^{-3}} = ${qty(d.mul(mm), "m")} = ${show(d)}\\ \\mathrm{mm}.$$

**Check.** Slits a fraction of a millimetre apart give fringes millimetres apart on a screen a metre away. ✓`,
                `由 $\\Delta x = \\frac{L}{d}\\lambda$，

$$d = \\frac{L\\lambda}{\\Delta x} = \\frac{${show(L)} \\times ${show(lam)} \\times 10^{-9}}{${show(dxmm)} \\times 10^{-3}} = ${qty(d.mul(mm), "m")} = ${show(d)}\\ \\mathrm{mm}.$$

**检验。** 双缝间距不到一毫米，一米外的条纹间距约几毫米。✓`,
              ),
            });
    return { ...problem, figure: slitFigure(L) };
  },
};

/** pathCases are a path difference and a wavelength, both in nanometres. */
const pathCases: readonly (readonly [number, number])[] = [
  [900, 600],
  [1200, 600],
  [750, 500],
  [1000, 500],
  [450, 600],
  [1800, 600],
  [1250, 500],
  [2100, 600],
  [1650, 550],
  [825, 550],
  [625, 500],
  [1500, 600],
];

const brightOrDark: KnowledgePointDef = {
  id: "bright-or-dark-fringe",
  title: t("Bright or dark: the path difference", "明条纹还是暗条纹：路程差"),
  explanation: t(
    `At a point P on the screen, the waves from the two slits have travelled distances differing by the **path difference** $\\Delta r = r_2 - r_1$. Since the slits send out waves in step:

- $\\Delta r = k\\lambda$ ($k = 0, 1, 2, \\dots$): the waves arrive in step and reinforce, a **bright** fringe;
- $\\Delta r = (k + \\frac{1}{2})\\lambda$: they arrive in antiphase and cancel, a **dark** fringe;
- anything else: partly bright, between the two.

The centre of the screen, with $\\Delta r = 0$, is always bright.

> **Watch out.** Divide the path difference by the wavelength first; a whole number means bright, a whole number and a half means dark.`,
    `光屏上某点 P 到两条狭缝的距离之差叫**路程差** $\\Delta r = r_2 - r_1$。两条狭缝发出的波步调一致，所以：

- $\\Delta r = k\\lambda$（$k = 0, 1, 2, \\dots$）：两列波同相到达，相互加强，出现**明**条纹；
- $\\Delta r = (k + \\frac{1}{2})\\lambda$：两列波反相到达，相互削弱，出现**暗**条纹；
- 其他情况：亮度介于二者之间。

光屏中央 $\\Delta r = 0$，总是明条纹。

> **注意。** 先用路程差除以波长；得整数是明条纹，得整数加一半是暗条纹。`,
  ),
  generate(rng) {
    const [dr, lam] = rng.cycle(pathCases);
    const k = Q.of(dr, lam);
    const twice = k.mul(Q.of(2)).toNumber();
    const answer = Number.isInteger(k.toNumber()) ? "bright" : Number.isInteger(twice) ? "dark" : "between";
    return outcomeProblem(
      rng,
      t(
        `In a double-slit experiment with light of wavelength $${lam}\\ \\mathrm{nm}$, the distances from a point P on the screen to the two slits differ by $${dr}\\ \\mathrm{nm}$. What is at P?`,
        `用波长为 $${lam}\\ \\mathrm{nm}$ 的光做双缝干涉实验，光屏上某点 P 到两条狭缝的路程差为 $${dr}\\ \\mathrm{nm}$。P 点是什么？`,
      ),
      answer,
      {
        bright: t("A bright fringe", "明条纹"),
        dark: t("A dark fringe", "暗条纹"),
        between: t("Neither: it is partly bright, between a bright and a dark fringe", "都不是：亮度介于明、暗条纹之间"),
      },
      t(
        `The path difference is $\\frac{${dr}}{${lam}} = ${show(k)}$ wavelengths. ${answer === "bright" ? "A whole number of wavelengths: the waves arrive in step and reinforce." : answer === "dark" ? "A whole number and a half: the waves arrive in antiphase and cancel." : "Neither a whole number nor a whole number and a half: the waves partly reinforce."}`,
        `路程差为 $\\frac{${dr}}{${lam}} = ${show(k)}$ 个波长。${answer === "bright" ? "是波长的整数倍：两列波同相到达，相互加强。" : answer === "dark" ? "是半波长的奇数倍：两列波反相到达，相互削弱。" : "既不是整数倍，也不是半波长的奇数倍：两列波部分加强。"}`,
      ),
      t(
        "Bright needs $\\Delta r = k\\lambda$, dark $\\Delta r = (k + \\frac{1}{2})\\lambda$.",
        "明条纹需要 $\\Delta r = k\\lambda$，暗条纹需要 $\\Delta r = (k + \\frac{1}{2})\\lambda$。",
      ),
    );
  },
};

/** slitChanges are a change to a double-slit experiment and which way it moves the fringe spacing. */
const slitChanges: readonly (readonly [Text, "wider" | "closer" | "same", Text])[] = [
  [
    t("The screen is moved farther from the slits.", "把光屏移得离双缝更远。"),
    "wider",
    t("$L$ grows, and $\\Delta x = \\frac{L}{d}\\lambda$ grows with it.", "$L$ 增大，$\\Delta x = \\frac{L}{d}\\lambda$ 随之增大。"),
  ],
  [
    t("The slits are made closer together.", "使双缝间距变小。"),
    "wider",
    t("$d$ shrinks, and $\\Delta x = \\frac{L}{d}\\lambda$ grows.", "$d$ 变小，$\\Delta x = \\frac{L}{d}\\lambda$ 增大。"),
  ],
  [
    t("Red light is replaced by blue light.", "把红光换成蓝光。"),
    "closer",
    t(
      "Blue light has a shorter wavelength than red, so $\\Delta x \\propto \\lambda$ shrinks.",
      "蓝光的波长比红光短，$\\Delta x \\propto \\lambda$ 变小。",
    ),
  ],
  [
    t("Blue light is replaced by red light.", "把蓝光换成红光。"),
    "wider",
    t(
      "Red light has the longer wavelength, so $\\Delta x \\propto \\lambda$ grows.",
      "红光的波长较长，$\\Delta x \\propto \\lambda$ 增大。",
    ),
  ],
  [
    t("The whole apparatus is put under water.", "把整个装置放入水中。"),
    "closer",
    t(
      "In water the wavelength is $\\frac{\\lambda}{n}$, shorter, so the fringes close up.",
      "在水中波长变为 $\\frac{\\lambda}{n}$，变短，条纹变密。",
    ),
  ],
  [
    t("The slits are moved farther apart.", "使双缝间距变大。"),
    "closer",
    t("$d$ grows, and $\\Delta x = \\frac{L}{d}\\lambda$ shrinks.", "$d$ 增大，$\\Delta x = \\frac{L}{d}\\lambda$ 变小。"),
  ],
  [
    t("The screen is moved closer to the slits.", "把光屏移得离双缝更近。"),
    "closer",
    t("$L$ shrinks, and so does $\\Delta x = \\frac{L}{d}\\lambda$.", "$L$ 变小，$\\Delta x = \\frac{L}{d}\\lambda$ 也变小。"),
  ],
  [
    t("A brighter lamp of the same colour is used.", "换用同种颜色但更亮的光源。"),
    "same",
    t(
      "Brightness changes how bright the fringes are, not $L$, $d$ or $\\lambda$.",
      "亮度只改变条纹的明暗程度，不改变 $L$、$d$ 或 $\\lambda$。",
    ),
  ],
  [
    t("Green light is replaced by red light.", "把绿光换成红光。"),
    "wider",
    t("Red light's wavelength is longer than green's, so $\\Delta x$ grows.", "红光的波长比绿光长，$\\Delta x$ 增大。"),
  ],
  [
    t("Yellow light is replaced by violet light.", "把黄光换成紫光。"),
    "closer",
    t("Violet has the shortest wavelength of visible light, so $\\Delta x$ shrinks.", "紫光是可见光中波长最短的，$\\Delta x$ 变小。"),
  ],
  [
    t("The whole apparatus is moved sideways, keeping its distances.", "把整个装置平移，各距离不变。"),
    "same",
    t("$L$, $d$ and $\\lambda$ are all unchanged.", "$L$、$d$、$\\lambda$ 都不变。"),
  ],
  [
    t("The light source is replaced by a laser of longer wavelength.", "换用波长更长的激光作光源。"),
    "wider",
    t("$\\Delta x \\propto \\lambda$ grows with the wavelength.", "$\\Delta x \\propto \\lambda$ 随波长增大。"),
  ],
];

const changingFringes: KnowledgePointDef = {
  id: "changing-the-fringes",
  title: t("How the fringes change", "条纹间距怎样变化"),
  explanation: t(
    `From $\\Delta x = \\frac{L}{d}\\lambda$, the fringes spread **wider** apart when

- the screen is moved **farther** away ($L$ larger);
- the slits are **closer** together ($d$ smaller);
- the wavelength is **longer**: red light gives wider fringes than blue.

Putting the apparatus in water shortens the wavelength to $\\frac{\\lambda}{n}$ and closes the fringes up. A brighter source changes only how bright the fringes are. With white light, each colour makes fringes of its own spacing: the centre is white, with coloured fringes on each side.

> **Watch out.** The slit separation is in the denominator: moving the slits apart closes the fringes up.`,
    `由 $\\Delta x = \\frac{L}{d}\\lambda$，下列情况下条纹间距**变大**：

- 光屏移得**更远**（$L$ 增大）；
- 双缝间距**变小**（$d$ 减小）；
- 波长**变长**：红光的条纹比蓝光的宽。

把装置放入水中，波长变为 $\\frac{\\lambda}{n}$，条纹变密。光源变亮只改变条纹的亮度。用白光时，各种颜色的光形成各自间距的条纹：中央是白色，两侧是彩色条纹。

> **注意。** 双缝间距在分母上：双缝间距变大，条纹变密。`,
  ),
  generate(rng) {
    const [change, answer, reason] = rng.cycle(slitChanges);
    return outcomeProblem(
      rng,
      t(
        `In a double-slit experiment, everything else is kept the same. ${change.en} What happens to the spacing of the fringes?`,
        `双缝干涉实验中，其他条件不变，${change["zh-CN"]}条纹间距怎样变化？`,
      ),
      answer,
      { wider: t("It increases", "变大"), closer: t("It decreases", "变小"), same: t("It stays the same", "不变") },
      reason,
      t(
        "$\\Delta x = \\frac{L}{d}\\lambda$ depends only on $L$, $d$ and $\\lambda$.",
        "$\\Delta x = \\frac{L}{d}\\lambda$ 只由 $L$、$d$、$\\lambda$ 决定。",
      ),
    );
  },
};

/** doubleSlitInterference teaches Young's experiment: fringe spacing, path difference and how the fringes change. */
export const doubleSlitInterference: TopicDef = {
  id: "double-slit-interference",
  title: t("Double-Slit Interference of Light", "光的双缝干涉"),
  summary: t(
    "Use Δx = Lλ/d for the fringes of Young's double slit, tell bright from dark fringes by the path difference, and predict how the fringes change.",
    "用 Δx = Lλ/d 计算杨氏双缝干涉的条纹间距，由路程差判断明暗条纹，预测条纹的变化。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["superposition-and-interference", "refractive-index-and-speed"],
  encompasses: [{ topic: "superposition-and-interference", weight: 0.3 }],
  intro: t(
    `Add light to light and get darkness? In 1801 Thomas Young let sunlight through two narrow slits and saw on the screen not two bright lines but a row of bright and dark stripes.

Only waves can do that: where crests meet crests the light is bright, where crests meet troughs it cancels. Young's experiment settled a century of argument and gave the first measurement of the wavelength of light.

In this lesson we work out where the fringes are and how far apart.`,
    `光加光，会变暗吗？1801 年托马斯·杨让阳光通过两条狭缝，在屏上看到的不是两条亮线，而是一排明暗相间的条纹。

只有波才能做到这一点：波峰与波峰相遇处光变亮，波峰与波谷相遇处光相互抵消。杨氏实验结束了一个世纪的争论，第一次测出了光的波长。

这节课求条纹的位置和间距。`,
  ),
  knowledgePoints: [fringeSpacing, brightOrDark, changingFringes],
};

// ---------------------------------------------------------------- measuring the wavelength

/** readings builds a double-slit measurement: a wavelength, slit separation and distance that give neat fringes, and two readings of the measuring eyepiece. */
function readings(rng: Rng) {
  const [lam, d, L] = rng.pick([
    [600, "0.25", "1"],
    [500, "0.2", "0.8"],
    [640, "0.4", "1.25"],
    [450, "0.3", "1.2"],
    [550, "0.25", "1"],
    [480, "0.2", "1"],
    [700, "0.35", "1"],
  ] as const);
  const dx = p(L).mul(Q.of(lam)).mul(nm).div(p(d).mul(mm)).div(mm);
  const x1 = p(rng.pick(["0.640", "1.125", "2.190", "0.430", "1.870", "0.315"]));
  const n = rng.pick([4, 5, 6, 7]);
  const xn = x1.add(dx.mul(Q.of(n - 1)));
  return { lam: Q.of(lam), d: p(d), L: p(L), dx, x1, n, xn };
}
const ordinal = (n: number) => t(["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh"][n] ?? `${n}th`, `第 ${n}`);
const reading = (r: ReturnType<typeof readings>) =>
  t(
    `The crosshair of the measuring eyepiece is set on the centre of the first bright fringe, reading $${show(r.x1)}\\ \\mathrm{mm}$, and then moved to the centre of the ${ordinal(r.n).en} bright fringe, counting the first as one, reading $${show(r.xn)}\\ \\mathrm{mm}$.`,
    `转动测量头，使分划板中心刻线对准第 1 条明条纹的中心，读数为 $${show(r.x1)}\\ \\mathrm{mm}$；再转到${ordinal(r.n)["zh-CN"]}条明条纹的中心，读数为 $${show(r.xn)}\\ \\mathrm{mm}$。`,
  );

const wavelengthFromReadings: KnowledgePointDef = {
  id: "wavelength-from-fringe-readings",
  title: t("The wavelength from the readings", "由测量读数求波长"),
  explanation: t(
    `To measure the wavelength, set the measuring eyepiece's crosshair on the centre of one bright fringe and read it ($x_1$), then turn it across $n - 1$ spacings to the $n$-th bright fringe and read again ($x_n$). Then

$$\\Delta x = \\frac{x_n - x_1}{n - 1}, \\qquad \\lambda = \\frac{d}{L}\\Delta x.$$

Measuring across several fringes and dividing makes the small spacing much more accurate than measuring one gap.

> **Watch out.** From the first to the $n$-th bright fringe there are $n - 1$ spacings, not $n$.`,
    `测波长时，转动测量头，使分划板中心刻线对准某条明条纹的中心，读数 $x_1$；再转过 $n - 1$ 个间距，对准第 $n$ 条明条纹，读数 $x_n$。于是

$$\\Delta x = \\frac{x_n - x_1}{n - 1}, \\qquad \\lambda = \\frac{d}{L}\\Delta x.$$

测量多条条纹的总宽度再求平均，比只测一个间距准确得多。

> **注意。** 从第 1 条到第 $n$ 条明条纹之间有 $n - 1$ 个间距，不是 $n$ 个。`,
  ),
  generate(rng) {
    const r = readings(rng);
    const lam = r.lam.mul(nm);
    const problem = quantityProblem({
      prompt: t(
        `In a double-slit experiment the slits are $${show(r.d)}\\ \\mathrm{mm}$ apart and the screen is $${show(r.L)}\\ \\mathrm{m}$ from them. ${reading(r).en} What is the wavelength of the light?`,
        `双缝干涉实验中，双缝间距为 $${show(r.d)}\\ \\mathrm{mm}$，双缝到光屏的距离为 $${show(r.L)}\\ \\mathrm{m}$。${reading(r)["zh-CN"]}光的波长是多少？`,
      ),
      answer: lam,
      unit: "m",
      mistakes: [
        {
          value: lam.mul(Q.of(r.n - 1, r.n)),
          why: t(
            "From the first to the $n$-th bright fringe there are $n - 1$ spacings.",
            "从第 1 条到第 $n$ 条明条纹之间有 $n - 1$ 个间距。",
          ),
        },
        { value: lam.mul(Q.of(r.n - 1)), why: t("Divide the distance by the number of spacings first.", "要先除以间距的个数。") },
      ],
      solution: t(
        `There are $${r.n} - 1 = ${r.n - 1}$ spacings between the two fringes, so

$$\\Delta x = \\frac{${show(r.xn)} - ${show(r.x1)}}{${r.n - 1}}\\ \\mathrm{mm} = ${show(r.dx)}\\ \\mathrm{mm}.$$

Then $\\lambda = \\frac{d}{L}\\Delta x = \\frac{${show(r.d)} \\times 10^{-3}}{${show(r.L)}} \\times ${show(r.dx)} \\times 10^{-3} = ${qty(lam, "m")} = ${show(r.lam)}\\ \\mathrm{nm}$.

**Check.** The result lies in the visible range, 400 to 760 nm. ✓`,
        `两条明条纹之间有 $${r.n} - 1 = ${r.n - 1}$ 个间距，所以

$$\\Delta x = \\frac{${show(r.xn)} - ${show(r.x1)}}{${r.n - 1}}\\ \\mathrm{mm} = ${show(r.dx)}\\ \\mathrm{mm}.$$

于是 $\\lambda = \\frac{d}{L}\\Delta x = \\frac{${show(r.d)} \\times 10^{-3}}{${show(r.L)}} \\times ${show(r.dx)} \\times 10^{-3} = ${qty(lam, "m")} = ${show(r.lam)}\\ \\mathrm{nm}$。

**检验。** 结果在可见光范围 400～760 nm 内。✓`,
      ),
    });
    return { ...problem, figure: slitFigure(r.L) };
  },
};

const spacingFromReadings: KnowledgePointDef = {
  id: "fringe-spacing-from-readings",
  title: t("The fringe spacing from the readings", "由读数求条纹间距"),
  explanation: t(
    `The measuring eyepiece reads positions across the field of view. With readings $x_1$ on one bright fringe and $x_n$ on the $n$-th, counting the first as one, the distance between them spans $n - 1$ spacings:

$$\\Delta x = \\frac{x_n - x_1}{n - 1}.$$

For example, readings of $0.640\\ \\mathrm{mm}$ on the first and $10.240\\ \\mathrm{mm}$ on the fifth bright fringe give $\\Delta x = \\frac{9.600}{4} = 2.400\\ \\mathrm{mm}$.

> **Watch out.** Count the spacings between the fringes, not the fringes.`,
    `测量头的读数给出视场中的位置。中心刻线对准第 1 条明条纹时读数为 $x_1$，对准第 $n$ 条时为 $x_n$，二者之间有 $n - 1$ 个间距：

$$\\Delta x = \\frac{x_n - x_1}{n - 1}.$$

例如第 1 条明条纹读数为 $0.640\\ \\mathrm{mm}$，第 5 条为 $10.240\\ \\mathrm{mm}$，则 $\\Delta x = \\frac{9.600}{4} = 2.400\\ \\mathrm{mm}$。

> **注意。** 要数条纹之间的间距个数，而不是条纹的条数。`,
  ),
  generate(rng) {
    const r = readings(rng);
    return quantityProblem({
      prompt: t(
        `In a double-slit experiment, ${reading(r).en.replace("The crosshair", "the crosshair")} What is the spacing between neighbouring bright fringes?`,
        `双缝干涉实验中，${reading(r)["zh-CN"]}相邻两条明条纹的间距是多少？`,
      ),
      answer: r.dx.mul(mm),
      unit: "m",
      mistakes: [
        {
          value: r.xn.sub(r.x1).div(Q.of(r.n)).mul(mm),
          why: t("There are $n - 1$ spacings from the first to the $n$-th fringe.", "从第 1 条到第 $n$ 条之间有 $n - 1$ 个间距。"),
        },
        {
          value: r.xn.sub(r.x1).mul(mm),
          why: t("That spans several spacings; divide by their number.", "这是几个间距的总长，要除以间距个数。"),
        },
      ],
      solution: t(
        `The crosshair moved $${show(r.xn)} - ${show(r.x1)} = ${show(r.xn.sub(r.x1))}\\ \\mathrm{mm}$, across $${r.n} - 1 = ${r.n - 1}$ spacings.

So $\\Delta x = \\frac{${show(r.xn.sub(r.x1))}}{${r.n - 1}} = ${show(r.dx)}\\ \\mathrm{mm}$.

**Check.** $${show(r.x1)} + ${r.n - 1} \\times ${show(r.dx)} = ${show(r.xn)}$. ✓`,
        `分划板中心刻线移动了 $${show(r.xn)} - ${show(r.x1)} = ${show(r.xn.sub(r.x1))}\\ \\mathrm{mm}$，跨过 $${r.n} - 1 = ${r.n - 1}$ 个间距。

所以 $\\Delta x = \\frac{${show(r.xn.sub(r.x1))}}{${r.n - 1}} = ${show(r.dx)}\\ \\mathrm{mm}$。

**检验。** $${show(r.x1)} + ${r.n - 1} \\times ${show(r.dx)} = ${show(r.xn)}$。✓`,
      ),
    });
  },
};

const apparatusFacts: readonly Fact[] = [
  fact(
    [
      "Along the optical bench of the double-slit experiment, in what order come the parts after the light source?",
      "双缝干涉实验的光具座上，光源之后各元件的顺序是什么？",
    ],
    ["Filter, single slit, double slit, screen with measuring eyepiece", "滤光片、单缝、双缝、遮光筒和测量头"],
    [
      ["Double slit, single slit, filter, screen", "双缝、单缝、滤光片、光屏"],
      ["Single slit, screen, filter, double slit", "单缝、光屏、滤光片、双缝"],
      ["Screen, double slit, single slit, filter", "光屏、双缝、单缝、滤光片"],
    ],
    [
      "The filter picks one colour, the single slit makes a narrow line source, the double slit splits it into two coherent sources, and the fringes are seen on the screen through the eyepiece.",
      "滤光片选出单色光，单缝得到线光源，双缝把它分成两个相干光源，在光屏上通过测量头观察条纹。",
    ],
  ),
  fact(
    ["What is the filter for in the double-slit experiment?", "双缝干涉实验中滤光片的作用是什么？"],
    ["It lets through light of one colour, a narrow range of wavelengths", "只让某一种颜色（一定波长范围）的光通过"],
    [
      ["It makes the light brighter", "使光更亮"],
      ["It makes the light coherent", "使光成为相干光"],
      ["It polarizes the light", "使光成为偏振光"],
    ],
    [
      "With one wavelength, the fringes are sharp and their spacing can be measured; white light would give coloured fringes.",
      "只有一种波长时，条纹清晰，便于测量间距；白光会形成彩色条纹。",
    ],
  ),
  fact(
    ["Why must the single slit and the double slit be parallel?", "为什么单缝和双缝必须相互平行？"],
    ["Otherwise the fringes from different parts of the single slit blur together", "否则单缝各部分形成的条纹会相互错开，模糊不清"],
    [
      ["Otherwise no light passes", "否则没有光通过"],
      ["Otherwise the wavelength changes", "否则波长会改变"],
      ["It does not matter", "这无关紧要"],
    ],
    [
      "Each point of the single slit makes its own fringe pattern; only with parallel slits do these lie on top of one another.",
      "单缝上每一点都形成一套条纹；只有两缝平行，这些条纹才能重合。",
    ],
  ),
  fact(
    ["Why is the distance across several fringes measured rather than one spacing?", "为什么要测量多条条纹的总宽度，而不只测一个间距？"],
    ["It reduces the error of measuring a small distance", "减小测量小距离的误差"],
    [
      ["One spacing cannot be seen", "看不见单个间距"],
      ["The spacings are all different", "各个间距都不相等"],
      ["It changes the wavelength", "这会改变波长"],
    ],
    [
      "The reading error is about the same for a long distance as a short one, so it is a much smaller fraction of a long one.",
      "测长距离和短距离的读数误差差不多，相对于长距离就小得多。",
    ],
  ),
  fact(
    ["The filter is removed and white light used. What is seen on the screen?", "去掉滤光片，用白光做实验。光屏上看到什么？"],
    ["A white central fringe with coloured fringes on each side", "中央为白色条纹，两侧为彩色条纹"],
    [
      ["No fringes at all", "没有条纹"],
      ["Evenly spaced white and dark fringes", "等间距的黑白条纹"],
      ["Only a single coloured band", "只有一条彩色光带"],
    ],
    [
      "Every colour is bright at the centre, making white; away from it each colour's fringes have their own spacing, so they separate into colours.",
      "各种颜色的光在中央都是亮的，合成白色；离开中央，各色光条纹间距不同，彼此错开形成彩色。",
    ],
  ),
  fact(
    ["A red filter is replaced by a green one. What happens to the fringes?", "把红色滤光片换成绿色滤光片。条纹怎样变化？"],
    ["They become closer together", "条纹变密"],
    [
      ["They become farther apart", "条纹变疏"],
      ["They disappear", "条纹消失"],
      ["They do not change", "不变"],
    ],
    ["Green light has a shorter wavelength than red, and Δx = Lλ/d.", "绿光的波长比红光短，而 Δx = Lλ/d。"],
  ),
  fact(
    ["What two things must be measured, besides the fringe spacing, to find the wavelength?", "除条纹间距外，求波长还需要测出哪两个量？"],
    ["The slit separation d and the distance L from the slits to the screen", "双缝间距 d 和双缝到光屏的距离 L"],
    [
      ["The width of the single slit and the brightness", "单缝宽度和亮度"],
      ["The length of the lamp and the filter's thickness", "光源长度和滤光片厚度"],
      ["The frequency and the speed of light in glass", "频率和光在玻璃中的速度"],
    ],
    [
      "λ = dΔx/L needs d, usually marked on the double slit, and L, measured with a metre rule.",
      "λ = dΔx/L 需要 d（通常标在双缝上）和 L（用米尺测量）。",
    ],
  ),
  fact(
    ["When taking a reading, where should the eyepiece crosshair be set?", "读数时，分划板中心刻线应对准哪里？"],
    ["On the centre of a bright fringe", "明条纹的中心"],
    [
      ["On the edge of a bright fringe", "明条纹的边缘"],
      ["Anywhere in the field of view", "视场中任意位置"],
      ["On the brightest part of the lamp", "光源最亮处"],
    ],
    [
      "The centres of the fringes are evenly spaced and easiest to judge; mixing edges and centres would spoil the spacing.",
      "条纹中心等间距且最容易判断；对准边缘和中心混用会使间距出错。",
    ],
  ),
  fact(
    ["The fringes look fuzzy and dim. Which adjustment is most likely to help?", "条纹模糊、暗淡。下列哪项调节最可能有效？"],
    ["Line up the source, slits and tube on one axis, with the slits parallel", "使光源、单双缝和遮光筒共轴，并使单缝与双缝平行"],
    [
      ["Move the screen as far away as possible", "把光屏移得尽量远"],
      ["Replace the filter with a brighter lamp of another colour", "把滤光片换成另一种颜色的亮灯"],
      ["Widen the double slit", "增大双缝间距"],
    ],
    [
      "Clear fringes need the parts on one axis and the slits parallel; most poor patterns come from misalignment.",
      "清晰的条纹需要各元件共轴、单双缝平行；条纹不清大多是没有调好。",
    ],
  ),
  fact(
    [
      "Why is a single slit placed in front of the double slit when an ordinary lamp is used?",
      "用普通光源时，为什么要在双缝前放一条单缝？",
    ],
    [
      "To make a narrow source, so that the light reaching the two slits comes from the same place and is coherent",
      "得到线光源，使到达两缝的光来自同一处，成为相干光",
    ],
    [
      ["To make the light brighter", "使光更亮"],
      ["To pick one colour", "选出一种颜色"],
      ["To measure the wavelength", "用来测波长"],
    ],
    [
      "Light from different parts of a wide lamp is not in step; a narrow slit lets through light from one line, which the two slits split into coherent sources.",
      "宽光源各部分发出的光步调不一致；单缝只让一条线上的光通过，双缝再把它分成两个相干光源。",
    ],
  ),
];

const apparatus: KnowledgePointDef = {
  id: "the-double-slit-apparatus",
  title: t("The double-slit apparatus", "双缝干涉实验装置"),
  explanation: t(
    `In the school experiment, the parts stand on an optical bench in this order: **light source**, **filter** (one colour), **single slit** (a narrow line source), **double slit** (two coherent sources), and a **tube** with the screen and a **measuring eyepiece**. The single and double slits must be **parallel**, and all the parts on one axis.

You measure $L$ with a metre rule, read $d$ from the double slit, and find $\\Delta x$ from eyepiece readings across several fringes; then $\\lambda = \\frac{d}{L}\\Delta x$.

> **Watch out.** Removing the filter gives a white central fringe with coloured fringes beside it, not a set of evenly spaced white fringes.`,
    `学生实验中，各元件依次装在光具座上：**光源**、**滤光片**（得到单色光）、**单缝**（得到线光源）、**双缝**（得到两个相干光源），以及装有光屏和**测量头**的**遮光筒**。单缝与双缝必须**平行**，各元件要共轴。

用米尺测出 $L$，从双缝上读出 $d$，用测量头测出多条条纹的读数求得 $\\Delta x$；于是 $\\lambda = \\frac{d}{L}\\Delta x$。

> **注意。** 去掉滤光片后，中央是白色条纹，两侧是彩色条纹，而不是等间距的白色条纹。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(apparatusFacts),
      t("Each part of the apparatus has one job, ending in λ = dΔx/L.", "装置的每个元件各有作用，最后由 λ = dΔx/L 求出波长。"),
    );
  },
};

/** measuringWavelength teaches measuring the wavelength of light with a double slit. */
export const measuringWavelength: TopicDef = {
  id: "measuring-the-wavelength-of-light",
  title: t("Experiment: Measuring the Wavelength of Light", "实验：用双缝干涉测量光的波长"),
  summary: t(
    "Set up the double-slit apparatus, read the fringe positions with a measuring eyepiece, and find the fringe spacing and the wavelength.",
    "安装双缝干涉实验装置，用测量头读出条纹位置，求条纹间距和波长。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["double-slit-interference"],
  encompasses: [{ topic: "double-slit-interference", weight: 0.4 }],
  intro: t(
    `A wavelength of light is about half a micrometre, far too small to see. Yet with two slits, a metre of bench and an eyepiece you can measure it to a few per cent.

The trick is that the double slit magnifies: fringes a few millimetres apart stand for a wavelength thousands of times smaller.

In this lesson we follow the school experiment and turn its readings into a wavelength.`,
    `光的波长约为半微米，小得根本看不见。然而用两条狭缝、一米长的光具座和一个测量头，就能把它测准到百分之几。

奥妙在于双缝起了放大作用：几毫米的条纹间距，对应着比它小几千倍的波长。

这节课按照学生实验的步骤，把读数变成波长。`,
  ),
  knowledgePoints: [apparatus, spacingFromReadings, wavelengthFromReadings],
};

// ---------------------------------------------------------------- thin-film interference

const filmFacts: readonly Fact[] = [
  fact(
    [
      "A soap film shows bands of colour in white light. Where do the two interfering waves come from?",
      "肥皂膜在白光下呈现彩色条纹。发生干涉的两列光波来自哪里？",
    ],
    ["Reflections from the film's front and back surfaces", "膜的前、后两个表面的反射光"],
    [
      ["Two different lamps", "两个不同的光源"],
      ["The left and right edges of the film", "膜的左右两边"],
      ["Light passing through and light absorbed", "透射光和被吸收的光"],
    ],
    [
      "Part of the light reflects from the front surface and part from the back; the two reflected waves overlap and interfere.",
      "一部分光在前表面反射，一部分在后表面反射；两列反射光叠加发生干涉。",
    ],
  ),
  fact(
    ["Why does a soap film held upright show horizontal bands of colour?", "竖直放置的肥皂膜为什么出现水平的彩色条纹？"],
    [
      "Gravity makes it thinner at the top and thicker below, and each band is a line of equal thickness",
      "重力使膜上薄下厚，每条条纹对应厚度相同的一条线",
    ],
    [
      ["The light comes from above", "光从上方射来"],
      ["The colours sink to the bottom", "颜色沉到了下面"],
      ["The film spins", "膜在转动"],
    ],
    [
      "The path difference depends on the thickness, which is the same all along a horizontal line of the wedge-shaped film.",
      "路程差取决于膜的厚度，楔形的膜沿水平线厚度相同。",
    ],
  ),
  fact(
    ["Why do the colours of a thin film change from place to place?", "薄膜的颜色为什么各处不同？"],
    ["Different thicknesses reinforce different wavelengths", "不同厚度处加强的波长不同"],
    [
      ["The film is made of different materials", "膜由不同物质组成"],
      ["Some places absorb more", "有些地方吸收得多"],
      ["The film gives out its own light", "膜自身发光"],
    ],
    [
      "Where the thickness makes the two reflections reinforce a given colour, that colour is bright; other thicknesses favour other colours.",
      "某处的厚度使两列反射光对某种颜色加强，这种颜色就亮；其他厚度加强别的颜色。",
    ],
  ),
  fact(
    ["Just before a vertical soap film bursts, its top turns black. Why?", "竖直的肥皂膜快要破裂时，顶部变黑。为什么？"],
    ["It is so thin that the two reflections cancel for every colour", "膜太薄，两列反射光对各种颜色都相互抵消"],
    [
      ["It has burnt", "膜烧焦了"],
      ["It absorbs all the light", "它吸收了所有光"],
      ["Dust has settled there", "那里落了灰尘"],
    ],
    [
      "For a film much thinner than a wavelength, the path difference is nearly zero, and the half-wave change on reflection at its front makes the two reflections cancel.",
      "膜比波长薄得多时，路程差几乎为零，加上前表面反射时的半波损失，两列反射光相互抵消。",
    ],
  ),
  fact(
    ["A thin layer of oil on a wet road shows rainbow colours. What causes them?", "湿路面上的一层薄油膜呈现彩虹般的颜色。原因是什么？"],
    ["Interference of light reflected from the top and bottom of the oil layer", "油膜上下表面反射光的干涉"],
    [
      ["Dispersion by raindrops", "雨滴的色散"],
      ["Diffraction around the oil", "光绕过油的衍射"],
      ["Colour dissolved in the oil", "油中溶解的颜料"],
    ],
    ["It is thin-film interference, like a soap bubble.", "这是薄膜干涉，与肥皂泡相同。"],
  ),
  fact(
    [
      "A lens is coated with a thin film to cut reflection. What thickness of coating cancels a chosen wavelength best?",
      "镜头上镀一层薄膜来减少反射。膜多厚时对选定波长的减反效果最好？",
    ],
    ["A quarter of the wavelength in the coating", "膜中波长的四分之一"],
    [
      ["Half the wavelength in the coating", "膜中波长的一半"],
      ["One whole wavelength in air", "空气中的一个波长"],
      ["As thick as possible", "越厚越好"],
    ],
    [
      "Light reflected from the back of the film travels twice the thickness more, half a wavelength, so it cancels the light from the front.",
      "膜后表面的反射光多走两倍膜厚，即半个波长，与前表面的反射光相互抵消。",
    ],
  ),
  fact(
    ["Coated camera lenses often look faintly purple. Why?", "镀膜的相机镜头常常略带紫色。为什么？"],
    ["The coating cancels reflected green light best, leaving red and violet", "膜对绿光的反射减弱最多，剩下红光和紫光"],
    [
      ["The glass is dyed purple", "玻璃染成了紫色"],
      ["The coating absorbs green light", "膜吸收绿光"],
      ["Purple light is the brightest", "紫光最亮"],
    ],
    [
      "Coatings are made for the middle of the spectrum, where the eye is most sensitive; the ends, red and violet, are still partly reflected.",
      "膜按人眼最敏感的光谱中部设计；两端的红光和紫光仍有部分被反射。",
    ],
  ),
  fact(
    [
      "A flat glass plate is checked by laying it on a perfect flat with a thin wedge of air between. Straight, parallel fringes are seen. What does this show?",
      "检查平面时，把待测玻璃板放在标准平面上，中间垫成空气薄楔。看到平直、平行的条纹，说明什么？",
    ],
    ["The surface is flat", "被测表面是平的"],
    [
      ["The surface is curved", "被测表面是弯的"],
      ["The wedge angle is zero", "楔角为零"],
      ["The light is not monochromatic", "光不是单色光"],
    ],
    [
      "Each fringe follows a line of equal air thickness; for two flat surfaces these are straight and evenly spaced, while a bump would bend them.",
      "每条条纹沿着空气层等厚线；两个平面之间的等厚线是等间距的直线，表面凹凸会使条纹弯曲。",
    ],
  ),
  fact(
    [
      "A convex lens rests on a flat glass plate. In reflected light, what pattern is seen?",
      "把凸透镜放在平板玻璃上，在反射光中看到什么图样？",
    ],
    ["Concentric rings, Newton's rings, with a dark centre", "以接触点为中心的同心圆环（牛顿环），中心为暗点"],
    [
      ["Straight parallel fringes", "平直的平行条纹"],
      ["A single bright spot", "一个亮点"],
      ["A rainbow across the lens", "横跨透镜的彩虹"],
    ],
    [
      "The air gap is thinnest at the centre and grows outwards equally in every direction, so lines of equal thickness are circles.",
      "空气层在中心最薄，向四周均匀变厚，等厚线是圆。",
    ],
  ),
  fact(
    ["Is thin-film colour the same thing as the colour of a dye?", "薄膜的颜色与染料的颜色是一回事吗？"],
    ["No; it comes from interference and changes with thickness and viewing angle", "不是；它来自干涉，随厚度和观察角度改变"],
    [
      ["Yes; the film absorbs the other colours", "是；膜吸收了其他颜色"],
      ["Yes; it is reflected unchanged", "是；只是原样反射"],
      ["No; it is dispersion like a prism", "不是；它是棱镜那样的色散"],
    ],
    [
      "Interference colours, as on bubbles, beetle shells and peacock feathers, shift as you tilt them; a dye's colour does not.",
      "干涉色（如肥皂泡、甲虫壳、孔雀羽毛）随倾斜角度改变，染料的颜色不会。",
    ],
  ),
];

const thinFilmColours: KnowledgePointDef = {
  id: "thin-film-colours",
  title: t("Colours of thin films", "薄膜干涉的现象"),
  explanation: t(
    `Light falling on a thin film, a soap bubble or a layer of oil, is partly reflected from its **front** surface and partly from its **back**. The two reflected waves overlap and **interfere**: where the film's thickness makes them reinforce a colour, that colour is bright.

So the colours follow the thickness: a vertical soap film, thicker below, shows **horizontal bands**; an air wedge between glass plates shows straight fringes, each a line of equal thickness, used to test flatness; a lens on a plate gives **Newton's rings**.

> **Watch out.** Thin-film colours come from interference, not from dyes or from dispersion in a prism.`,
    `光照射到薄膜（肥皂膜或油膜）上，一部分在膜的**前**表面反射，一部分在**后**表面反射。两列反射光叠加发生**干涉**：膜的厚度使某种颜色加强，这种颜色就明亮。

所以颜色随厚度而变：竖直的肥皂膜上薄下厚，出现**水平条纹**；两块玻璃间的空气薄楔出现平直条纹，每条是一条等厚线，可用来检查平面；凸透镜放在平板上形成**牛顿环**。

> **注意。** 薄膜的颜色来自干涉，不是来自染料，也不是三棱镜那样的色散。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(filmFacts),
      t(
        "The two reflections, from the front and back of the film, interfere according to its thickness.",
        "膜前后表面的两列反射光按膜厚发生干涉。",
      ),
    );
  },
};

const antireflection: KnowledgePointDef = {
  id: "antireflection-coating",
  title: t("Antireflection coatings, d = λ/4n", "增透膜的厚度 d = λ/4n"),
  explanation: t(
    `A camera lens is coated with a thin film whose index lies between air's and the glass's, such as magnesium fluoride ($n = 1.38$). Light reflected from the film's back surface travels twice its thickness $d$ farther than light reflected from its front. To cancel, that extra path must be half a wavelength **in the film**, where the wavelength is $\\frac{\\lambda}{n}$:

$$2d = \\frac{1}{2} \\cdot \\frac{\\lambda}{n}, \\qquad d = \\frac{\\lambda}{4n}.$$

The least thickness is a quarter of the wavelength in the film. With the reflections cancelled, more light gets through: an **antireflection** (增透) coating.

> **Watch out.** Divide by the film's index: the quarter wavelength is measured inside the film, not in air.`,
    `相机镜头上镀一层折射率介于空气与玻璃之间的薄膜，例如氟化镁（$n = 1.38$）。膜后表面的反射光比前表面的反射光多走两倍膜厚 $2d$。要相互抵消，这段多走的路程必须是**膜中**的半个波长，膜中波长为 $\\frac{\\lambda}{n}$：

$$2d = \\frac{1}{2} \\cdot \\frac{\\lambda}{n}, \\qquad d = \\frac{\\lambda}{4n}.$$

最小厚度是膜中波长的四分之一。反射光相互抵消，透过的光就更多：这就是**增透膜**。

> **注意。** 要除以膜的折射率：四分之一波长是膜中的波长，不是空气中的。`,
  ),
  generate(rng) {
    const lam = Q.of(rng.pick([550, 500, 600, 552, 640, 480]));
    const n = rng.pick([idx("1.38"), idx("1.25"), idx("1.2"), idx("1.3"), idx("1.4")]);
    const ask = rng.cycle(["thickness", "film-wavelength"] as const);
    const inFilm = lam.div(n.v);
    const d = inFilm.div(Q.of(4));
    if (ask === "film-wavelength")
      return quantityProblem({
        prompt: t(
          `A lens coating of refractive index $${n.tex}$ is designed for light of wavelength $${show(lam)}\\ \\mathrm{nm}$ in air. What is the wavelength of this light inside the coating, and so the least thickness is a quarter of it? Give the wavelength in the coating.`,
          `折射率为 $${n.tex}$ 的镜头镀膜是为空气中波长 $${show(lam)}\\ \\mathrm{nm}$ 的光设计的。这种光在膜中的波长是多少（最小膜厚为它的四分之一）？给出膜中的波长。`,
        ),
        answer: inFilm.mul(nm),
        unit: "m",
        mistakes: [
          {
            value: lam.mul(n.v).mul(nm),
            why: t(
              "Light is slower in the film, so its wavelength is shorter: $\\frac{\\lambda}{n}$.",
              "光在膜中变慢，波长变短：$\\frac{\\lambda}{n}$。",
            ),
          },
        ],
        solution: t(
          `The frequency does not change, and the speed falls by the factor $n$, so

$$\\lambda_{\\text{film}} = \\frac{\\lambda}{n} = \\frac{${show(lam)}}{${n.tex}} \\approx ${approx(inFilm, 3)}\\ \\mathrm{nm}.$$

**Check.** The least thickness is then $\\frac{1}{4} \\times ${approx(inFilm, 3)} \\approx ${approx(d, 3)}\\ \\mathrm{nm}$, about a tenth of a micrometre. ✓`,
          `频率不变，速度变为原来的 $\\frac{1}{n}$，所以

$$\\lambda_{\\text{膜}} = \\frac{\\lambda}{n} = \\frac{${show(lam)}}{${n.tex}} \\approx ${approx(inFilm, 3)}\\ \\mathrm{nm}.$$

**检验。** 最小膜厚为 $\\frac{1}{4} \\times ${approx(inFilm, 3)} \\approx ${approx(d, 3)}\\ \\mathrm{nm}$，约为十分之一微米。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A camera lens is coated with a film of refractive index $${n.tex}$ to cut the reflection of light of wavelength $${show(lam)}\\ \\mathrm{nm}$ (in air). What is the least thickness of the film?`,
        `相机镜头上镀了一层折射率为 $${n.tex}$ 的薄膜，用来减少空气中波长为 $${show(lam)}\\ \\mathrm{nm}$ 的光的反射。膜的最小厚度是多少？`,
      ),
      answer: d.mul(nm),
      unit: "m",
      mistakes: [
        {
          value: lam.div(Q.of(4)).mul(nm),
          why: t("The quarter wavelength is inside the film: divide by $n$ too.", "四分之一波长指膜中的波长：还要除以 $n$。"),
        },
        {
          value: inFilm.div(Q.of(2)).mul(nm),
          why: t(
            "The extra path is $2d$, which must be half a wavelength: $d = \\frac{\\lambda}{4n}$.",
            "多走的路程是 $2d$，应为半个波长：$d = \\frac{\\lambda}{4n}$。",
          ),
        },
      ],
      solution: t(
        `The light reflected from the back of the film goes $2d$ farther, and to cancel that must be half a wavelength in the film, $\\frac{\\lambda}{2n}$. So

$$d = \\frac{\\lambda}{4n} = \\frac{${show(lam)}}{4 \\times ${n.tex}} \\approx ${approx(d, 3)}\\ \\mathrm{nm} = ${qty(d.mul(nm), "m")}.$$

**Check.** $2d \\approx ${approx(d.mul(Q.of(2)), 3)}\\ \\mathrm{nm}$ is half of $\\frac{\\lambda}{n} \\approx ${approx(inFilm, 3)}\\ \\mathrm{nm}$. ✓`,
        `膜后表面的反射光多走 $2d$，要相互抵消，它应等于膜中的半个波长 $\\frac{\\lambda}{2n}$。所以

$$d = \\frac{\\lambda}{4n} = \\frac{${show(lam)}}{4 \\times ${n.tex}} \\approx ${approx(d, 3)}\\ \\mathrm{nm} = ${qty(d.mul(nm), "m")}.$$

**检验。** $2d \\approx ${approx(d.mul(Q.of(2)), 3)}\\ \\mathrm{nm}$，是 $\\frac{\\lambda}{n} \\approx ${approx(inFilm, 3)}\\ \\mathrm{nm}$ 的一半。✓`,
      ),
    });
  },
};

const wedgeChanges: readonly (readonly [Text, "closer" | "wider" | "same", Text])[] = [
  [
    t("A thicker sheet of paper is put in to widen the wedge's angle.", "换用较厚的纸片，使空气楔的夹角变大。"),
    "closer",
    t(
      "A steeper wedge reaches each extra half wavelength of thickness in a shorter distance.",
      "楔角变大，每增加半个波长的厚度所需的距离变短。",
    ),
  ],
  [
    t("A thinner sheet of paper makes the wedge's angle smaller.", "换用较薄的纸片，使空气楔的夹角变小。"),
    "wider",
    t(
      "A gentler wedge needs a longer distance for each extra half wavelength of thickness.",
      "楔角变小，每增加半个波长的厚度所需的距离变长。",
    ),
  ],
  [
    t("Red light is replaced by blue light.", "把红光换成蓝光。"),
    "closer",
    t(
      "Each fringe marks an extra half wavelength of thickness; a shorter wavelength needs less distance.",
      "每条条纹对应厚度增加半个波长；波长越短，所需距离越短。",
    ),
  ],
  [
    t("Blue light is replaced by red light.", "把蓝光换成红光。"),
    "wider",
    t("A longer wavelength needs a longer distance for each extra half wavelength.", "波长越长，厚度增加半个波长所需的距离越长。"),
  ],
  [
    t("The air in the wedge is replaced by water.", "把空气楔中的空气换成水。"),
    "closer",
    t(
      "In water the wavelength is $\\frac{\\lambda}{n}$, shorter, so the fringes close up.",
      "在水中波长为 $\\frac{\\lambda}{n}$，变短，条纹变密。",
    ),
  ],
  [
    t("The paper is moved closer to the line where the plates touch.", "把纸片向两板接触处移近。"),
    "closer",
    t("The same thickness over a shorter length makes a steeper wedge.", "同样的厚度分布在更短的长度上，楔角变大。"),
  ],
  [
    t("The paper is moved farther from the line where the plates touch.", "把纸片移得离两板接触处更远。"),
    "wider",
    t("The same thickness over a longer length makes a gentler wedge.", "同样的厚度分布在更长的长度上，楔角变小。"),
  ],
  [
    t("A brighter lamp of the same colour is used.", "换用颜色相同但更亮的光源。"),
    "same",
    t("Brightness does not change the wedge or the wavelength.", "亮度不改变楔角，也不改变波长。"),
  ],
  [t("Green light is replaced by red light.", "把绿光换成红光。"), "wider", t("Red light has the longer wavelength.", "红光的波长较长。")],
  [
    t("Yellow light is replaced by violet light.", "把黄光换成紫光。"),
    "closer",
    t("Violet light has the shorter wavelength.", "紫光的波长较短。"),
  ],
  [
    t("The whole pair of plates is moved sideways under the lamp.", "把两块玻璃板整体在灯下平移。"),
    "same",
    t("The wedge and the wavelength are unchanged.", "楔角和波长都不变。"),
  ],
  [
    t("The two sheets of paper stacked in the wedge are replaced by one.", "把垫在楔中的两张纸换成一张。"),
    "wider",
    t("The wedge's angle halves, so each fringe needs twice the distance.", "楔角减半，每条条纹所需的距离加倍。"),
  ],
];

const airWedge: KnowledgePointDef = {
  id: "air-wedge-fringes",
  title: t("Fringes of an air wedge", "空气薄楔的干涉条纹"),
  explanation: t(
    `Two glass plates touching along one edge and held apart by a sheet of paper at the other enclose a thin **wedge of air**. In light of one colour it shows straight, evenly spaced fringes, parallel to the line of contact. From one bright fringe to the next, the air's thickness grows by **half a wavelength** (the path there and back grows by one wavelength).

So the fringes are **closer together** when the wedge is **steeper** or the **wavelength shorter**, and farther apart when the wedge is gentler or the wavelength longer.

> **Watch out.** A thicker sheet of paper makes a steeper wedge and closer fringes, not wider ones.`,
    `两块玻璃板一端接触，另一端夹一张纸片，中间形成空气**薄楔**。用单色光照射，看到平直、等间距、与接触线平行的条纹。从一条明条纹到下一条，空气层的厚度增加**半个波长**（往返路程增加一个波长）。

所以**楔角越大**或**波长越短**，条纹越**密**；楔角越小或波长越长，条纹越疏。

> **注意。** 纸片越厚，楔角越大，条纹越密，而不是越疏。`,
  ),
  generate(rng) {
    const [change, answer, reason] = rng.cycle(wedgeChanges);
    return outcomeProblem(
      rng,
      t(
        `Two flat glass plates touch along one edge and are held apart by paper at the other, and are lit by light of one colour. Everything else is kept the same. ${change.en} What happens to the spacing of the fringes?`,
        `两块平板玻璃一端接触，另一端夹有纸片，用单色光照射。其他条件不变，${change["zh-CN"]}条纹间距怎样变化？`,
      ),
      answer,
      { closer: t("It decreases", "变小"), wider: t("It increases", "变大"), same: t("It stays the same", "不变") },
      reason,
      t("Neighbouring fringes differ in air thickness by half a wavelength.", "相邻条纹处空气层厚度相差半个波长。"),
    );
  },
};

/** thinFilmInterference teaches thin-film colours, antireflection coatings and air-wedge fringes. */
export const thinFilmInterference: TopicDef = {
  id: "thin-film-interference",
  title: t("Thin-Film Interference", "薄膜干涉"),
  summary: t(
    "Explain the colours of soap films and oil layers, find the least thickness of an antireflection coating, d = λ/4n, and predict the fringes of an air wedge.",
    "解释肥皂膜和油膜的颜色，求增透膜的最小厚度 d = λ/4n，预测空气薄楔干涉条纹的变化。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["double-slit-interference"],
  encompasses: [],
  intro: t(
    `Soap bubbles, oil on a puddle, the shimmer of a beetle's back: these colours come not from any pigment but from light interfering with itself.

A film a few hundred nanometres thick reflects light from both its surfaces, and the two reflections add or cancel depending on the thickness. Engineers use the same effect to make camera lenses almost invisible.

In this lesson we study thin-film interference and its uses.`,
    `肥皂泡、水洼上的油膜、甲虫背上的光泽：这些颜色不是来自颜料，而是来自光自身的干涉。

几百纳米厚的薄膜，两个表面都反射光，两列反射光依膜厚相互加强或抵消。工程师利用同样的原理，让相机镜头几乎"隐形"。

这节课学习薄膜干涉及其应用。`,
  ),
  knowledgePoints: [thinFilmColours, antireflection, airWedge],
};

// ---------------------------------------------------------------- diffraction of light

const diffractionFacts: readonly Fact[] = [
  fact(
    ["When is the diffraction of light easy to notice?", "什么情况下光的衍射现象明显？"],
    ["When the gap or obstacle is not much larger than the wavelength", "障碍物或孔的尺寸与波长相差不多或比波长小时"],
    [
      ["When the gap is much larger than the wavelength", "孔比波长大得多时"],
      ["Only for very bright light", "只有很亮的光才明显"],
      ["Only in water", "只在水中才明显"],
    ],
    [
      "Waves spread noticeably through gaps comparable with their wavelength; light's wavelength is under a micrometre, so we need very narrow slits.",
      "孔的尺寸与波长相近时，波的衍射才明显；光的波长不到一微米，所以要用很窄的缝。",
    ],
  ),
  fact(
    ["Why can we hear round a corner but not see round it?", "为什么能听到墙角后的声音，却看不到墙角后的东西？"],
    ["Sound's wavelength is comparable with doorways; light's is far smaller", "声波波长与门窗尺寸相近，而光波波长小得多"],
    [
      ["Light travels faster than sound", "光比声音传得快"],
      ["Sound is a wave and light is not", "声音是波而光不是"],
      ["Walls absorb light but not sound", "墙吸收光但不吸收声音"],
    ],
    [
      "Both diffract, but sound's wavelengths of about a metre bend round doors, while light's half-micrometre wavelengths hardly spread.",
      "两者都会衍射，但约一米的声波能绕过门，约半微米的光波几乎不散开。",
    ],
  ),
  fact(
    [
      "Light shines on a small opaque disc. What appears at the very centre of its shadow?",
      "光照射到一个不透明的小圆盘上。在它阴影的正中央出现什么？",
    ],
    ["A bright spot, the Poisson (Arago) spot", "一个亮斑（泊松亮斑）"],
    [
      ["The darkest point of the shadow", "阴影中最暗的点"],
      ["A coloured ring only", "只有一个彩色圆环"],
      ["Nothing; the shadow is uniform", "什么也没有，阴影是均匀的"],
    ],
    [
      "Light diffracting round the disc's edge arrives at the centre in step from every side and reinforces: a striking proof that light is a wave.",
      "绕过圆盘边缘衍射的光从各方向同相到达中心，相互加强：这有力地证明了光是波。",
    ],
  ),
  fact(
    [
      "Looking at a distant street lamp through a narrow gap between two fingers, you see bright and dark lines. What causes them?",
      "透过两根手指间的窄缝看远处的路灯，看到明暗相间的条纹。原因是什么？",
    ],
    ["Diffraction of light by the narrow gap", "光通过窄缝发生的衍射"],
    [
      ["Reflection from the fingers", "手指的反射"],
      ["Refraction in the eye's lens", "眼睛晶状体的折射"],
      ["Dispersion by the air", "空气的色散"],
    ],
    [
      "A gap a fraction of a millimetre wide is narrow enough for light to spread and form a single-slit pattern.",
      "不到一毫米宽的缝足够窄，光会散开形成单缝衍射图样。",
    ],
  ),
  fact(
    ["The rainbow colours on the surface of a CD or DVD come from what?", "光盘表面的彩虹色来自什么？"],
    ["Diffraction from its closely spaced tracks", "密集的光道对光的衍射"],
    [
      ["Pigment in the plastic", "塑料中的颜料"],
      ["Refraction in a prism", "棱镜的折射"],
      ["Total internal reflection", "全反射"],
    ],
    [
      "The tracks act as a reflection grating, sending each wavelength off at its own angle.",
      "光道相当于反射光栅，把各种波长的光以不同角度反射出去。",
    ],
  ),
  fact(
    ["Why can a telescope with a wider lens or mirror see finer detail?", "为什么口径越大的望远镜能看到越精细的细节？"],
    ["Its wider opening spreads light less by diffraction", "口径越大，衍射使光散开得越少"],
    [
      ["It collects colours separately", "它分别收集各种颜色"],
      ["It makes light travel faster", "它使光传播得更快"],
      ["It has a shorter focal length", "它的焦距更短"],
    ],
    [
      "Every opening blurs a point of light into a small diffraction disc; the wider the opening, the smaller the disc, so close stars can be told apart.",
      "任何孔都会把一个光点衍射成一个小光斑；孔越大，光斑越小，挨得近的星星就能分辨开。",
    ],
  ),
  fact(
    ["Does light travel in straight lines?", "光沿直线传播吗？"],
    ["Very nearly, unless it passes edges or gaps comparable with its wavelength", "近似如此，除非经过与其波长相近的边缘或孔"],
    [
      ["Always, exactly", "总是严格沿直线"],
      ["Never, it always spreads widely", "从不，总是大幅散开"],
      ["Only in a vacuum", "只在真空中"],
    ],
    [
      "Straight-line travel is the limit when obstacles are much larger than the wavelength; near small gaps and edges, diffraction shows.",
      "障碍物比波长大得多时，光近似沿直线传播；遇到小孔和边缘时就会表现出衍射。",
    ],
  ),
  fact(
    ["Which experiment best shows that light is a wave?", "下列哪个实验最能说明光是一种波？"],
    ["Interference fringes from two slits", "双缝干涉条纹"],
    [
      ["A shadow with sharp edges", "边缘清晰的影子"],
      ["Reflection in a plane mirror", "平面镜成像"],
      ["Light bending into glass", "光射入玻璃时偏折"],
    ],
    [
      "Bright and dark fringes, light adding to give darkness, can only be explained by waves; sharp shadows and reflection fit particles too.",
      "明暗条纹（光加光变暗）只能用波来解释；清晰的影子和反射用微粒说也能解释。",
    ],
  ),
  fact(
    [
      "A beam passes through a round hole that is made smaller and smaller. What is seen on a screen?",
      "一束光通过一个圆孔，圆孔逐渐变小。光屏上看到什么？",
    ],
    ["A bright disc that shrinks, then becomes a pattern of rings that spreads out", "亮斑先变小，后变成明暗相间、逐渐扩大的圆环"],
    [
      ["A bright disc that shrinks to nothing", "亮斑一直缩小直到消失"],
      ["A disc that stays the same size", "亮斑大小不变"],
      ["Straight fringes", "平直条纹"],
    ],
    [
      "While the hole is large, light goes straight and the spot shrinks with it; once the hole is tiny, diffraction spreads the light into rings.",
      "孔较大时光沿直线传播，光斑随孔缩小；孔很小时，衍射使光散开成圆环。",
    ],
  ),
  fact(
    [
      "In a diffraction pattern from a narrow slit lit by white light, what is the centre like?",
      "用白光照射窄缝，衍射图样的中央是怎样的？",
    ],
    ["A white central band with coloured edges", "中央为白色亮纹，边缘带彩色"],
    [
      ["Black", "黑色"],
      ["Violet only", "只有紫色"],
      ["Evenly spaced white fringes", "等间距的白色条纹"],
    ],
    [
      "Every colour is brightest at the centre, giving white; the different widths of each colour's pattern colour the edges.",
      "各种颜色的光在中央都最亮，合成白色；各色光图样宽度不同，使边缘带上彩色。",
    ],
  ),
];

const whenLightDiffracts: KnowledgePointDef = {
  id: "when-light-diffracts",
  title: t("Diffraction of light", "光的衍射现象"),
  explanation: t(
    `Light, like any wave, spreads into the shadow behind edges and through gaps: **diffraction**. It is noticeable only when the gap or obstacle is comparable with the wavelength, less than a micrometre for light, which is why light seems to travel in straight lines in everyday life.

Signs of diffraction: fringes seen through a narrow slit, coloured rings round a small hole, the **Poisson spot**, a bright point at the centre of a small disc's shadow, and the colours of a CD. Diffraction also blurs every image a little, limiting the detail a telescope or microscope can show.

> **Watch out.** Straight-line travel of light is an approximation that holds when obstacles are much larger than the wavelength.`,
    `光与其他波一样，会绕过障碍物的边缘、穿过孔向阴影区传播：这就是**衍射**。只有当孔或障碍物的尺寸与波长相近时，衍射才明显；光的波长不到一微米，所以日常生活中光看起来沿直线传播。

衍射的现象有：透过窄缝看到的条纹，小孔周围的彩色圆环，**泊松亮斑**（小圆盘阴影中心的亮点），以及光盘的彩色。衍射也使每个像都略有模糊，限制了望远镜和显微镜能分辨的细节。

> **注意。** 光沿直线传播是近似的，只在障碍物比波长大得多时成立。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(diffractionFacts),
      t(
        "Diffraction is marked only when gaps or obstacles are comparable with the wavelength.",
        "只有孔或障碍物与波长相近时，衍射才明显。",
      ),
    );
  },
};

const singleSlitChanges: readonly (readonly [Text, "wider" | "narrower" | "same", Text])[] = [
  [
    t("The slit is made narrower.", "使单缝变窄。"),
    "wider",
    t("A narrower slit spreads the light more, so the central band gets wider.", "缝越窄，光散开得越多，中央亮纹越宽。"),
  ],
  [
    t("The slit is made wider.", "使单缝变宽。"),
    "narrower",
    t("A wider slit spreads the light less, so the central band narrows.", "缝越宽，光散开得越少，中央亮纹越窄。"),
  ],
  [
    t("Blue light is replaced by red light.", "把蓝光换成红光。"),
    "wider",
    t("A longer wavelength diffracts more, so the band widens.", "波长越长，衍射越明显，亮纹变宽。"),
  ],
  [
    t("Red light is replaced by violet light.", "把红光换成紫光。"),
    "narrower",
    t("A shorter wavelength diffracts less.", "波长越短，衍射越不明显。"),
  ],
  [
    t("The screen is moved farther from the slit.", "把光屏移得离单缝更远。"),
    "wider",
    t("The light spreads at the same angles, so it covers more of a farther screen.", "光散开的角度不变，光屏越远，图样越宽。"),
  ],
  [
    t("The screen is moved closer to the slit.", "把光屏移得离单缝更近。"),
    "narrower",
    t("The same angles cover less of a nearer screen.", "同样的角度，在较近的光屏上覆盖的宽度较小。"),
  ],
  [
    t("A brighter lamp of the same colour is used.", "换用颜色相同但更亮的光源。"),
    "same",
    t("Brightness does not change the slit, the wavelength or the distance.", "亮度不改变缝宽、波长和距离。"),
  ],
  [
    t("The whole apparatus is put under water.", "把整个装置放入水中。"),
    "narrower",
    t(
      "The wavelength in water is $\\frac{\\lambda}{n}$, shorter, so the light spreads less.",
      "水中波长为 $\\frac{\\lambda}{n}$，变短，散开得少。",
    ),
  ],
  [
    t("Green light is replaced by red light.", "把绿光换成红光。"),
    "wider",
    t("Red light has the longer wavelength and diffracts more.", "红光波长较长，衍射更明显。"),
  ],
  [
    t("Yellow light is replaced by blue light.", "把黄光换成蓝光。"),
    "narrower",
    t("Blue light has the shorter wavelength.", "蓝光波长较短。"),
  ],
  [
    t("The slit is moved sideways a little, keeping its width.", "把单缝稍稍平移，缝宽不变。"),
    "same",
    t(
      "The width, wavelength and distance are unchanged; the pattern only shifts with the slit.",
      "缝宽、波长和距离都不变，图样只是随缝平移。",
    ),
  ],
  [
    t("The slit's width is halved.", "使缝宽减半。"),
    "wider",
    t(
      "Halving the slit doubles the spreading, so the central band about doubles in width.",
      "缝宽减半，散开角度约加倍，中央亮纹宽度约加倍。",
    ),
  ],
];

const singleSlitPattern: KnowledgePointDef = {
  id: "single-slit-diffraction-pattern",
  title: t("The single-slit pattern", "单缝衍射图样"),
  explanation: t(
    `Light of one colour through a single narrow slit gives a **bright central band**, about **twice as wide** as the others, with fainter, narrower bands on each side, unlike the evenly spaced, equally wide fringes of two slits.

The pattern spreads **wider** when

- the slit is **narrower**;
- the wavelength is **longer**: red spreads more than blue;
- the screen is **farther** away.

{{figure 0}}

> **Watch out.** A narrower slit gives a **wider** pattern, though a dimmer one.`,
    `单色光通过一条窄缝，形成**中央亮纹**，宽度约为其他亮纹的**两倍**，两侧是较暗、较窄的亮纹；这与双缝干涉等间距、等宽的条纹不同。

下列情况下图样**变宽**：

- 缝**变窄**；
- 波长**变长**：红光比蓝光散开得多；
- 光屏**变远**。

{{figure 0}}

> **注意。** 缝越窄，图样越**宽**，只是越暗。`,
  ),
  figures: [
    {
      svg: fringes("single", 0.12),
      alt: t(
        "A single-slit pattern: a wide bright central band with narrower, much fainter bands on each side.",
        "单缝衍射图样：中央是宽的亮纹，两侧是较窄、暗得多的亮纹。",
      ),
    },
  ],
  generate(rng) {
    const [change, answer, reason] = rng.cycle(singleSlitChanges);
    return outcomeProblem(
      rng,
      t(
        `Light of one colour passes through a single narrow slit onto a screen. Everything else is kept the same. ${change.en} What happens to the width of the central bright band?`,
        `单色光通过一条窄缝照射到光屏上。其他条件不变，${change["zh-CN"]}中央亮纹的宽度怎样变化？`,
      ),
      answer,
      { wider: t("It gets wider", "变宽"), narrower: t("It gets narrower", "变窄"), same: t("It stays the same", "不变") },
      reason,
      t("The spreading grows with the wavelength over the slit's width.", "散开的程度随波长与缝宽之比增大。"),
    );
  },
};

const doublePattern = {
  svg: fringes("double", 0.1),
  alt: t("A pattern of evenly spaced, equally wide bright and dark fringes.", "等间距、等宽的明暗相间条纹。"),
};
const singlePattern = {
  svg: fringes("single", 0.12),
  alt: t("A pattern with a wide bright central band and narrower, fainter bands on each side.", "中央亮纹宽，两侧亮纹较窄、较暗的图样。"),
};

const patternFacts: readonly Fact[] = [
  fact(
    ["Which arrangement makes the pattern shown, lit by light of one colour?", "用单色光照射，哪种装置形成图示图样？"],
    ["Two narrow slits close together", "两条靠得很近的窄缝"],
    [
      ["One narrow slit", "一条窄缝"],
      ["A thin wedge of air", "空气薄楔"],
      ["A small round hole", "一个小圆孔"],
    ],
    ["Evenly spaced fringes of equal width are the mark of two-slit interference.", "等间距、等宽的条纹是双缝干涉的特征。"],
    doublePattern,
  ),
  fact(
    ["Which arrangement makes the pattern shown, lit by light of one colour?", "用单色光照射，哪种装置形成图示图样？"],
    ["One narrow slit", "一条窄缝"],
    [
      ["Two narrow slits close together", "两条靠得很近的窄缝"],
      ["A small round hole", "一个小圆孔"],
      ["A thin soap film", "一层薄肥皂膜"],
    ],
    [
      "A central band twice as wide as the fainter side bands is the mark of single-slit diffraction.",
      "中央亮纹宽度是两侧较暗亮纹的两倍，这是单缝衍射的特征。",
    ],
    singlePattern,
  ),
  fact(
    ["How do double-slit interference fringes differ from a single-slit diffraction pattern?", "双缝干涉条纹与单缝衍射图样有什么不同？"],
    [
      "Double-slit fringes are evenly spaced and equally wide; single-slit has a central band twice as wide",
      "双缝条纹等间距等宽；单缝图样中央亮纹宽度加倍",
    ],
    [
      ["They look the same", "看起来一样"],
      ["Single-slit fringes are evenly spaced; double-slit ones are not", "单缝条纹等间距，双缝的不等间距"],
      ["Double-slit patterns have no dark fringes", "双缝图样没有暗纹"],
    ],
    [
      "Two slits give interference fringes of equal spacing; one slit gives a wide bright centre with narrower, dimmer bands beside it.",
      "双缝给出等间距的干涉条纹；单缝给出中央宽、两侧窄而暗的衍射图样。",
    ],
  ),
  fact(
    ["What pattern does light of one colour make after passing through a tiny round hole?", "单色光通过一个很小的圆孔后形成什么图样？"],
    ["A bright central disc surrounded by bright and dark rings", "中央亮斑，周围是明暗相间的圆环"],
    [
      ["Straight, evenly spaced fringes", "平直等间距的条纹"],
      ["A sharp-edged bright disc only", "只有边缘清晰的亮斑"],
      ["A dark centre with no rings", "中央暗、没有圆环"],
    ],
    [
      "Round holes diffract light equally in every direction, so the single-slit bands become rings.",
      "圆孔在各方向上衍射相同，所以单缝的条纹变成了圆环。",
    ],
  ),
  fact(
    ["Behind a small opaque disc, what is at the centre of the shadow?", "不透明的小圆盘后面，阴影中央是什么？"],
    ["A bright spot", "一个亮斑"],
    [
      ["Complete darkness", "全黑"],
      ["A coloured cross", "一个彩色十字"],
      ["A dark ring only", "只有一个暗环"],
    ],
    [
      "This Poisson spot comes from light diffracting round the whole edge and arriving at the centre in step.",
      "这就是泊松亮斑：光绕过整个边缘衍射，同相到达中心。",
    ],
  ),
  fact(
    [
      "What does a diffraction grating, with many slits close together, give compared with two slits?",
      "与双缝相比，衍射光栅（许多密集的狭缝）形成什么样的条纹？",
    ],
    ["Much sharper, brighter bright lines, farther apart", "更细、更亮、间距更大的亮线"],
    [
      ["Wider, fuzzier fringes", "更宽、更模糊的条纹"],
      ["No fringes at all", "没有条纹"],
      ["A single bright band", "只有一条亮带"],
    ],
    [
      "With many slits, the waves reinforce only at precise angles, giving narrow bright lines; spectrometers use this to separate wavelengths.",
      "缝多了，光只在特定方向上加强，形成细亮线；光谱仪用它来分开不同波长。",
    ],
  ),
  fact(
    ["Two slits are lit by white light. What is seen?", "用白光照射双缝，看到什么？"],
    ["A white central fringe with coloured fringes on each side", "中央为白色条纹，两侧为彩色条纹"],
    [
      ["Evenly spaced white fringes", "等间距的白色条纹"],
      ["A black centre", "中央为黑色"],
      ["No fringes", "没有条纹"],
    ],
    [
      "Every colour is bright at the centre; elsewhere each colour's fringes have their own spacing, separating the colours.",
      "各种颜色在中央都是亮的；其他地方各色条纹间距不同，彼此分开。",
    ],
  ),
  fact(
    [
      "Single-slit diffraction patterns of red and of blue light are compared. Which has the wider central band?",
      "比较红光和蓝光的单缝衍射图样。哪种中央亮纹较宽？",
    ],
    ["Red", "红光"],
    [
      ["Blue", "蓝光"],
      ["Both the same", "一样宽"],
      ["It depends only on brightness", "只取决于亮度"],
    ],
    ["Red light has the longer wavelength and spreads more through the same slit.", "红光波长较长，通过同一条缝时散开得更多。"],
  ),
  fact(
    [
      "Why do diffraction patterns of light need slits a fraction of a millimetre wide, when water waves diffract through gaps of metres?",
      "为什么光的衍射需要不到一毫米宽的缝，而水波通过几米宽的缺口就能衍射？",
    ],
    ["Light's wavelength is far smaller than that of water waves", "光的波长比水波小得多"],
    [
      ["Light is not a wave", "光不是波"],
      ["Light is faster", "光速更大"],
      ["Water absorbs light", "水吸收光"],
    ],
    [
      "Diffraction is marked when the gap is comparable with the wavelength: about half a micrometre for light, metres for ocean waves.",
      "孔与波长相近时衍射明显：光约半微米，海浪约几米。",
    ],
  ),
  fact(
    [
      "Viewed through a narrow slit, a lamp's single-slit pattern changes as the slit narrows. Which is true?",
      "透过窄缝观察灯光的单缝衍射图样，缝逐渐变窄。下列哪项正确？",
    ],
    ["The bands spread out and the pattern grows dimmer", "条纹变宽，图样变暗"],
    [
      ["The bands crowd together and brighten", "条纹变密、变亮"],
      ["Nothing changes", "没有变化"],
      ["The bands turn into rings", "条纹变成圆环"],
    ],
    ["A narrower slit spreads the light more widely but lets less of it through.", "缝越窄，光散开得越宽，但通过的光越少。"],
  ),
];

const tellingPatternsApart: KnowledgePointDef = {
  id: "interference-or-diffraction-pattern",
  title: t("Interference or diffraction?", "区分干涉和衍射图样"),
  explanation: t(
    `Patterns of light tell their sources:

- **two slits**: evenly spaced fringes of equal width (interference);
- **one slit**: a bright centre about twice as wide as the fainter side bands (diffraction);
- **a round hole**: a bright disc with rings; **a small disc**: a bright Poisson spot at the centre of its shadow;
- **a grating** of many slits: sharp, bright, widely spaced lines.

With white light, all of them have a white centre with coloured edges.

{{figure 0}}

{{figure 1}}

> **Watch out.** Equal spacing means two slits; a wide centre means one.`,
    `从光的图样可以判断它的来源：

- **双缝**：等间距、等宽的条纹（干涉）；
- **单缝**：中央亮纹约为两侧较暗亮纹的两倍宽（衍射）；
- **圆孔**：中央亮斑和圆环；**小圆盘**：阴影中央出现泊松亮斑；
- 许多狭缝组成的**光栅**：细而亮、间距大的亮线。

用白光照射时，它们的中央都是白色，边缘带彩色。

{{figure 0}}

{{figure 1}}

> **注意。** 等间距是双缝；中央宽是单缝。`,
  ),
  figures: [doublePattern, singlePattern],
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(patternFacts),
      t("Two slits give equal fringes; one slit gives a wide centre.", "双缝给出等宽条纹；单缝给出宽的中央亮纹。"),
    );
  },
};

/** diffractionOfLight teaches when light diffracts, the single-slit pattern and telling patterns apart. */
export const diffractionOfLight: TopicDef = {
  id: "diffraction-of-light",
  title: t("Diffraction of Light", "光的衍射"),
  summary: t(
    "Know when light diffracts noticeably, predict how a single-slit pattern changes, and tell interference fringes from diffraction patterns.",
    "了解光发生明显衍射的条件，预测单缝衍射图样的变化，区分干涉条纹和衍射图样。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["reflection-refraction-and-diffraction-of-waves", "double-slit-interference"],
  encompasses: [{ topic: "reflection-refraction-and-diffraction-of-waves", weight: 0.2 }],
  intro: t(
    `In 1818 Fresnel's wave theory of light predicted something absurd: a bright spot at the very centre of a round object's shadow. His critics did the experiment, and there it was.

Light spreads round edges and through gaps like any wave, but only noticeably when they are as small as its wavelength, which is why shadows usually look sharp.

In this lesson we study the diffraction of light and tell its patterns from interference.`,
    `1818 年菲涅耳的光的波动理论预言了一件"荒谬"的事：圆形物体阴影的正中央会有一个亮斑。反对者做了实验，亮斑果然出现了。

光像其他波一样会绕过边缘、穿过孔向外散开，但只有孔小到与波长相近时才明显，所以影子通常看起来很清晰。

这节课学习光的衍射，并区分衍射图样和干涉条纹。`,
  ),
  knowledgePoints: [whenLightDiffracts, singleSlitPattern, tellingPatternsApart],
};

// ---------------------------------------------------------------- polarization and lasers

const polarizationFacts: readonly Fact[] = [
  fact(
    ["What does the polarization of light show about light waves?", "光的偏振现象说明光波是什么样的？"],
    ["They are transverse", "光是横波"],
    [
      ["They are longitudinal", "光是纵波"],
      ["They need a medium", "光需要介质"],
      ["They are particles", "光是粒子"],
    ],
    [
      "Only a wave that vibrates across its direction of travel can have its vibrations sorted by direction; sound, a longitudinal wave, cannot be polarized.",
      "只有振动方向与传播方向垂直的波，其振动才能按方向区分；声波是纵波，不能偏振。",
    ],
  ),
  fact(
    ["Light from the Sun or a lamp is unpolarized. What does that mean?", "太阳或电灯发出的是自然光（非偏振光）。这是什么意思？"],
    ["It vibrates equally in all directions across its path", "在垂直于传播方向的平面内沿各个方向振动都有"],
    [
      ["It does not vibrate", "它不振动"],
      ["It vibrates along its path", "它沿传播方向振动"],
      ["It vibrates in one fixed direction", "它只沿一个固定方向振动"],
    ],
    [
      "Natural light is a jumble of vibrations in every direction across the beam; a polarizer passes only one of them.",
      "自然光包含垂直于传播方向的各个方向的振动；偏振片只让其中一个方向的振动通过。",
    ],
  ),
  fact(
    ["Unpolarized light passes through one polarizer. How bright is it afterwards?", "自然光通过一个偏振片后，亮度怎样？"],
    ["Half as bright, and now polarized", "变为原来的一半，成为偏振光"],
    [
      ["Just as bright", "亮度不变"],
      ["Completely dark", "完全变暗"],
      ["Twice as bright", "变为两倍"],
    ],
    [
      "The polarizer passes only the vibrations along its transmission axis, on average half of natural light.",
      "偏振片只让沿透振方向的振动通过，平均起来是自然光的一半。",
    ],
  ),
  fact(
    [
      "Two polarizers are lined up with their transmission axes at right angles. How much light gets through both?",
      "两个偏振片的透振方向互相垂直。有多少光能通过两个偏振片？",
    ],
    ["None", "没有光通过"],
    [
      ["Half", "一半"],
      ["A quarter", "四分之一"],
      ["All", "全部"],
    ],
    [
      "The first passes light vibrating one way; the second passes only vibrations at right angles to that, so nothing gets through.",
      "第一个偏振片只让某一方向的振动通过；第二个只让与之垂直的振动通过，所以没有光透过。",
    ],
  ),
  fact(
    [
      "Looking at a lamp through two polarizers, you turn one of them a full turn. What do you see?",
      "透过两个偏振片看灯，把其中一个转动一周。看到什么？",
    ],
    ["It goes bright and dark twice", "两次变亮、两次变暗"],
    [
      ["It stays equally bright", "亮度不变"],
      ["It goes dark once", "变暗一次"],
      ["It changes colour", "颜色改变"],
    ],
    [
      "It is darkest when the axes are crossed, at 90° and 270°, and brightest when parallel, at 0° and 180°.",
      "两偏振片透振方向垂直时（90°、270°）最暗，平行时（0°、180°）最亮。",
    ],
  ),
  fact(
    [
      "Looking at a plain lamp through a single polarizer, you turn the polarizer. What do you see?",
      "透过一个偏振片看普通灯光，转动偏振片。看到什么？",
    ],
    ["The brightness stays the same", "亮度不变"],
    [
      ["It goes bright and dark twice per turn", "每转一周两明两暗"],
      ["It goes dark at once", "立刻变暗"],
      ["It changes colour", "颜色改变"],
    ],
    [
      "Unpolarized light vibrates equally in all directions, so the polarizer passes the same half at every angle.",
      "自然光在各方向上的振动相同，偏振片在任何角度都通过同样的一半。",
    ],
  ),
  fact(
    ["Why do polarizing sunglasses cut the glare from water and roads?", "偏振太阳镜为什么能减弱水面和路面的眩光？"],
    [
      "Reflected glare is largely polarized horizontally, and the lenses pass only vertical vibrations",
      "反射光大部分是水平方向振动的偏振光，镜片只让竖直方向的振动通过",
    ],
    [
      ["They absorb all colours equally", "它们对各种颜色吸收相同"],
      ["They make light slower", "它们使光变慢"],
      ["They reflect the glare back", "它们把眩光反射回去"],
    ],
    [
      "Light reflected from water or glass is partly polarized parallel to the surface; crossed with it, the lenses block most of it.",
      "水面或玻璃的反射光部分是平行于表面振动的偏振光；镜片的透振方向与之垂直，挡住了大部分。",
    ],
  ),
  fact(
    [
      "Photographers put a polarizing filter on a camera to photograph a fish through the surface of a pond. Why?",
      "摄影师拍摄水下的鱼时，在镜头前加偏振滤光片。为什么？",
    ],
    ["It removes the light reflected from the surface, which is polarized", "它能滤掉水面的反射光，因为反射光是偏振光"],
    [
      ["It magnifies the fish", "它能放大鱼"],
      ["It brightens the water", "它使水变亮"],
      ["It changes the fish's colour", "它改变鱼的颜色"],
    ],
    [
      "Turned to block the polarized reflection, the filter lets the light from under the water through.",
      "转动滤光片挡住偏振的反射光，水下的光就能透过来。",
    ],
  ),
  fact(
    ["How do 3D films give each eye a different picture?", "3D 电影怎样使两只眼睛看到不同的画面？"],
    [
      "The two pictures are polarized differently, and each lens of the glasses passes only one",
      "两幅画面的偏振方向不同，眼镜的两个镜片各只让其中一幅通过",
    ],
    [
      ["The glasses have different colours of glass only", "眼镜只是两片颜色不同的玻璃"],
      ["Each eye focuses differently", "两眼的焦距不同"],
      ["The screen is curved", "银幕是弯的"],
    ],
    [
      "Two projectors send pictures with different polarizations; each lens blocks the picture meant for the other eye.",
      "两台放映机投出偏振方向不同的画面；每个镜片挡住给另一只眼睛的画面。",
    ],
  ),
  fact(
    ["A liquid crystal display (LCD) screen controls the brightness of each pixel how?", "液晶显示屏（LCD）怎样控制每个像素的亮度？"],
    ["By turning the polarization of light between two polarizers", "通过改变两个偏振片之间光的偏振方向"],
    [
      ["By making each pixel burn hotter", "使每个像素更热"],
      ["By moving tiny mirrors", "移动微小的镜子"],
      ["By changing the frequency of light", "改变光的频率"],
    ],
    [
      "The liquid crystal turns the light's polarization by an amount set by the voltage, so more or less of it passes the second polarizer.",
      "液晶按所加电压改变光的偏振方向，使通过第二个偏振片的光变多或变少。",
    ],
  ),
  fact(
    ["Can sound waves be polarized?", "声波能偏振吗？"],
    ["No; they are longitudinal", "不能；声波是纵波"],
    [
      ["Yes, like light", "能，与光一样"],
      ["Only in water", "只在水中能"],
      ["Only very loud sounds", "只有很响的声音能"],
    ],
    [
      "Polarization sorts the directions of a transverse vibration; a longitudinal wave vibrates only along its path.",
      "偏振是区分横波振动方向的；纵波只沿传播方向振动。",
    ],
  ),
];

const polarization: KnowledgePointDef = {
  id: "polarization-of-light",
  title: t("Polarization of light", "光的偏振"),
  explanation: t(
    `Light from the Sun or a lamp is **unpolarized**: its vibrations, across the direction of travel, point every way. A **polarizer** passes only vibrations along its **transmission axis**, giving **polarized** light at half the brightness.

Two polarizers with **parallel** axes pass the light; **crossed** at $90^{\\circ}$ they pass none. Turning one a full turn makes the light bright and dark twice. Since only **transverse** waves can be polarized, this shows light is a transverse wave.

Uses: polarizing sunglasses and camera filters cut glare, since reflected light is partly polarized; 3D films and LCD screens.

> **Watch out.** Turning a single polarizer in front of an ordinary lamp changes nothing: unpolarized light has no special direction.`,
    `太阳或电灯发出的光是**自然光**：在垂直于传播方向的平面内，沿各个方向振动都有。**偏振片**只让沿**透振方向**的振动通过，得到亮度减半的**偏振光**。

两个偏振片透振方向**平行**时光能通过；**垂直**时光不能通过。转动其中一个一周，光两次变亮、两次变暗。只有**横波**才能偏振，所以这说明光是横波。

应用：反射光是部分偏振光，偏振太阳镜和摄影偏振镜能减弱眩光；还有 3D 电影和液晶显示屏。

> **注意。** 在普通灯前转动一个偏振片，亮度不变：自然光没有特殊的振动方向。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(polarizationFacts),
      t(
        "A polarizer passes one direction of a transverse vibration; crossed polarizers pass none.",
        "偏振片只让横波的一个振动方向通过；透振方向垂直的两偏振片不透光。",
      ),
    );
  },
};

const laserFacts: readonly Fact[] = [
  fact(
    ["Which property of laser light makes it so good for interference experiments?", "激光的哪个特点使它特别适合做干涉实验？"],
    ["It is highly coherent", "相干性好"],
    [
      ["It is very hot", "温度很高"],
      ["It travels faster than other light", "比其他光传播得快"],
      ["It is white", "它是白光"],
    ],
    [
      "Laser light is one frequency with a steady phase, so it interferes cleanly, even without a single slit in front.",
      "激光频率单一、相位稳定，干涉条纹清晰，甚至不需要前面加单缝。",
    ],
  ),
  fact(
    ["Why is a laser used to measure the distance to the Moon?", "为什么用激光测量地月距离？"],
    ["Its beam is very nearly parallel and spreads very little", "激光的平行度好，几乎不发散"],
    [
      ["It is the only light that reaches the Moon", "只有激光能到达月球"],
      ["It travels faster than ordinary light", "它比普通光传播得快"],
      ["It bends round the Earth", "它能绕地球弯曲"],
    ],
    [
      "A laser beam stays narrow over great distances, so enough of it reaches the reflector and returns to be timed.",
      "激光束在很远的距离上仍很窄，有足够的光到达反射器并返回，可以计时。",
    ],
  ),
  fact(
    [
      "Lasers are used to cut steel and in eye surgery. Which property makes this possible?",
      "激光能切割钢板，也用于眼科手术。这利用了它的哪个特点？",
    ],
    ["Its high intensity, concentrated on a tiny spot", "亮度高，能量能集中在很小的点上"],
    [
      ["Its coherence only", "只是相干性"],
      ["Its colour", "它的颜色"],
      ["Its polarization", "它的偏振"],
    ],
    [
      "A laser's energy can be focused onto a very small spot, delivering a huge power per area.",
      "激光的能量能会聚到很小的点上，单位面积的功率极大。",
    ],
  ),
  fact(
    ["How does a laser's light differ from a light bulb's?", "激光与灯泡发出的光有什么不同？"],
    ["One colour, coherent and in a narrow beam", "单色、相干，形成细光束"],
    [
      ["Many colours spreading in all directions", "多种颜色，向各方向传播"],
      ["It is not electromagnetic", "它不是电磁波"],
      ["It travels more slowly", "它传播得更慢"],
    ],
    [
      "A bulb gives incoherent light of many wavelengths in every direction; a laser gives one wavelength, in step, in a narrow beam.",
      "灯泡发出各方向、多种波长的非相干光；激光发出单一波长、步调一致的细光束。",
    ],
  ),
  fact(
    [
      "A hologram records a three-dimensional image. What property of laser light does it need?",
      "全息照相能记录三维图像。它需要激光的哪个特点？",
    ],
    ["Coherence, so the light from the object interferes with a reference beam", "相干性，使物光与参考光发生干涉"],
    [
      ["High temperature", "高温"],
      ["White colour", "白色"],
      ["Slow speed", "低速"],
    ],
    [
      "A hologram is an interference pattern between light from the object and a reference beam, which needs coherent light.",
      "全息图是物体反射的光与参考光形成的干涉图样，需要相干光。",
    ],
  ),
  fact(
    ["Optical-fibre communication uses lasers. Why?", "光纤通信使用激光。为什么？"],
    ["Laser light is one frequency and can be modulated to carry a lot of information", "激光频率单一，可以调制来传递大量信息"],
    [
      ["Lasers make fibres bend", "激光使光纤弯曲"],
      ["Lasers are cheaper than wires", "激光比电线便宜"],
      ["Ordinary light cannot enter glass", "普通光不能进入玻璃"],
    ],
    [
      "Like a radio carrier, a laser's single frequency can be switched or modulated very fast, and its narrow beam enters the fibre's core.",
      "与无线电载波一样，激光的单一频率可以很快地开关或调制，细光束也容易射入纤芯。",
    ],
  ),
  fact(
    ["How does a CD or Blu-ray player read the disc?", "CD 或蓝光播放机怎样读取光盘？"],
    ["A laser focused to a tiny spot reflects differently from pits and flat areas", "聚焦成微小光点的激光被凹坑和平面反射的情况不同"],
    [
      ["A needle touches the grooves", "唱针接触纹槽"],
      ["A magnet senses the surface", "磁头感应表面"],
      ["The disc glows", "光盘自身发光"],
    ],
    [
      "A laser's narrow, parallel beam can be focused to a spot near its wavelength, small enough to read pits a fraction of a micrometre across.",
      "激光平行度好，能聚焦成与波长相近的光点，小到足以读取不到一微米的凹坑。",
    ],
  ),
  fact(
    ["Why must you never look into a laser beam, even a weak one?", "为什么即使是弱激光，也绝不能直视激光束？"],
    ["Its parallel beam is focused by the eye onto a tiny spot of the retina", "平行的激光被眼睛会聚到视网膜上很小的一点"],
    [
      ["It travels too fast", "它传播得太快"],
      ["It is radioactive", "它有放射性"],
      ["It is always ultraviolet", "它总是紫外线"],
    ],
    [
      "The eye's lens focuses a parallel beam to a point, so even a few milliwatts become intense enough to burn the retina.",
      "眼睛的晶状体把平行光会聚到一点，几毫瓦的激光也会强到灼伤视网膜。",
    ],
  ),
  fact(
    ["Laser light is described as monochromatic. What does that mean?", '激光是"单色"的，这是什么意思？'],
    ["It has a very narrow range of frequencies", "它的频率范围非常窄"],
    [
      ["It is always red", "它总是红色"],
      ["It has no frequency", "它没有频率"],
      ["It contains all colours equally", "它等量地包含各种颜色"],
    ],
    [
      "Monochromatic means of one frequency, and so of one colour; lasers come in many colours, each very pure.",
      "单色就是频率单一，因而颜色单一；激光有各种颜色，每种都很纯。",
    ],
  ),
  fact(
    [
      "A laser range-finder sends a pulse to a wall and times the echo. Which property is most important here?",
      "激光测距仪向墙发出光脉冲并测量回波时间。这里最重要的是哪个特点？",
    ],
    ["The beam's good parallelism", "平行度好"],
    [
      ["Its coherence", "相干性好"],
      ["Its polarization", "偏振"],
      ["Its colour", "颜色"],
    ],
    [
      "A narrow, parallel beam hits one spot far away and returns strongly enough to time; d = ct/2.",
      "细而平行的光束能射中远处的一点，并有足够强的回波来计时；d = ct/2。",
    ],
  ),
];

const lasers: KnowledgePointDef = {
  id: "properties-and-uses-of-lasers",
  title: t("Lasers", "激光"),
  explanation: t(
    `A **laser** gives light quite unlike a lamp's:

- **coherent** and **monochromatic**: one frequency, in step: used for interference, holography and optical-fibre communication;
- **highly parallel**: the beam hardly spreads: used for ranging, even to the Moon, and for reading discs;
- **very intense**: its energy can be focused on a tiny spot: used for cutting, welding and surgery.

> **Watch out.** Never look into a laser beam: the eye focuses its parallel light onto one tiny spot of the retina.`,
    `**激光**与普通光源发出的光很不相同：

- **相干性好**、**单色性好**：频率单一、步调一致：用于干涉实验、全息照相和光纤通信；
- **平行度好**：光束几乎不发散：用于测距（甚至测地月距离）和读取光盘；
- **亮度高**：能量能会聚到很小的点上：用于切割、焊接和手术。

> **注意。** 绝不能直视激光：眼睛会把平行的激光会聚到视网膜上很小的一点。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(laserFacts),
      t("A laser's coherence, parallelism and intensity each suit different uses.", "激光的相干性、平行度和高亮度分别适合不同的用途。"),
    );
  },
};

const polarizerCases: readonly (readonly [Text, "half" | "none" | "full" | "varies", Text])[] = [
  [
    t("Unpolarized light falls on one polarizer. How bright is the light that gets through?", "自然光照射到一个偏振片上。透过的光有多亮？"),
    "half",
    t(
      "A polarizer passes one direction of vibration, on average half of unpolarized light.",
      "偏振片只让一个方向的振动通过，平均为自然光的一半。",
    ),
  ],
  [
    t(
      "Unpolarized light passes two polarizers whose axes are parallel. How bright is it after both?",
      "自然光通过透振方向平行的两个偏振片。通过后有多亮？",
    ),
    "half",
    t(
      "The first halves it; the second, parallel, passes all of the now polarized light.",
      "第一个使光减半；第二个与之平行，让已偏振的光全部通过。",
    ),
  ],
  [
    t(
      "Unpolarized light passes two polarizers whose axes are at right angles. How bright is it after both?",
      "自然光通过透振方向垂直的两个偏振片。通过后有多亮？",
    ),
    "none",
    t(
      "The second passes only vibrations at right angles to those the first let through: none.",
      "第二个只让与第一个透过的振动垂直的振动通过：没有光。",
    ),
  ],
  [
    t(
      "Polarized light from a first polarizer meets a second polarizer that is slowly turned through a full turn. What does the light after it do?",
      "第一个偏振片透出的偏振光照射到第二个偏振片上，把第二个缓慢转动一周。透过的光怎样？",
    ),
    "varies",
    t(
      "It is brightest with the axes parallel and dark with them crossed, twice each per turn.",
      "透振方向平行时最亮，垂直时最暗，每转一周各出现两次。",
    ),
  ],
  [
    t(
      "Light already polarized passes a polarizer whose axis is parallel to its vibration. How much gets through?",
      "偏振光通过一个透振方向与其振动方向平行的偏振片。有多少光通过？",
    ),
    "full",
    t("All the vibration lies along the axis, so all of it gets through.", "振动全部沿透振方向，所以全部通过。"),
  ],
  [
    t(
      "Light already polarized passes a polarizer whose axis is at right angles to its vibration. How much gets through?",
      "偏振光通过一个透振方向与其振动方向垂直的偏振片。有多少光通过？",
    ),
    "none",
    t("No part of the vibration lies along the axis.", "振动在透振方向上没有分量。"),
  ],
  [
    t(
      "Glare reflected from a lake is viewed through a polarizer that is slowly turned. What does the glare do?",
      "透过偏振片观察湖面反射的眩光，缓慢转动偏振片。眩光怎样？",
    ),
    "varies",
    t(
      "Reflected light is partly polarized, so its brightness changes as the polarizer turns.",
      "反射光是部分偏振光，转动偏振片时亮度会变化。",
    ),
  ],
  [
    t(
      "An LCD screen, which gives out polarized light, is viewed through a polarizer that is slowly turned. What does the screen do?",
      "透过偏振片观察发出偏振光的液晶屏，缓慢转动偏振片。屏幕的亮度怎样？",
    ),
    "varies",
    t(
      "The screen's light is polarized, so it darkens when the polarizer is crossed with it.",
      "屏幕发出的是偏振光，偏振片与之垂直时变暗。",
    ),
  ],
  [
    t(
      "Sunlight is viewed through two polarizers, one turned to be crossed with the other. How much gets through?",
      "透过两个透振方向垂直的偏振片看阳光。有多少光通过？",
    ),
    "none",
    t("Crossed polarizers pass nothing, whatever the light.", "透振方向垂直的两个偏振片不透光。"),
  ],
  [
    t("Light from a candle passes one polarizer. How bright is it compared with before?", "烛光通过一个偏振片。与原来相比亮度怎样？"),
    "half",
    t("Candlelight is unpolarized; one polarizer passes half.", "烛光是自然光；一个偏振片让一半通过。"),
  ],
  [
    t(
      "Polarized laser light meets a polarizer turned from parallel to crossed and back. What does the transmitted light do?",
      "偏振的激光照射到偏振片上，偏振片从平行转到垂直再转回来。透过的光怎样？",
    ),
    "varies",
    t("The transmitted light falls from full to zero and rises again as the axes turn.", "随透振方向转动，透过的光从最亮减到零，再变亮。"),
  ],
  [
    t(
      "Light polarized by one polarizer passes a second polarizer parallel to the first. How much of the light reaching the second gets through it?",
      "经一个偏振片得到的偏振光通过与之平行的第二个偏振片。到达第二个偏振片的光有多少通过？",
    ),
    "full",
    t("The vibration is already along the second axis.", "振动已沿第二个偏振片的透振方向。"),
  ],
];

const twoPolarizers: KnowledgePointDef = {
  id: "light-through-polarizers",
  title: t("Light through polarizers", "光通过偏振片"),
  explanation: t(
    `Follow the light one polarizer at a time:

- **unpolarized** light through one polarizer: **half** gets through, now polarized along its axis;
- **polarized** light through a polarizer **parallel** to its vibration: **all** gets through;
- polarized light through a **crossed** polarizer, at $90^{\\circ}$: **none** gets through;
- turning a polarizer in polarized light makes the light **vary**, brightest when parallel and dark when crossed.

Reflected glare and LCD screens give polarized light; the Sun, lamps and candles give unpolarized light.

> **Watch out.** "Half" is for unpolarized light meeting its first polarizer; after that, it is all or nothing at parallel or crossed.`,
    `逐个偏振片分析光：

- **自然光**通过一个偏振片：**一半**通过，成为沿透振方向振动的偏振光；
- **偏振光**通过透振方向与其振动方向**平行**的偏振片：**全部**通过；
- 偏振光通过透振方向与其**垂直**的偏振片：**没有**光通过；
- 在偏振光中转动偏振片，透过的光**明暗变化**，平行时最亮，垂直时为暗。

反射的眩光和液晶屏发出的是偏振光；太阳、电灯和烛光发出的是自然光。

> **注意。** "一半"只适用于自然光通过第一个偏振片；此后在平行或垂直时，是全部通过或完全不通过。`,
  ),
  generate(rng) {
    const [question, answer, reason] = rng.cycle(polarizerCases);
    return outcomeProblem(
      rng,
      question,
      answer,
      {
        half: t("About half as bright as before", "约为原来的一半"),
        none: t("No light gets through", "没有光通过"),
        full: t("All of it gets through", "全部通过"),
        varies: t("It grows brighter and dimmer as it turns", "随转动忽明忽暗"),
      },
      reason,
      t(
        "Unpolarized light loses half at the first polarizer; polarized light passes fully when parallel and not at all when crossed.",
        "自然光在第一个偏振片损失一半；偏振光在平行时全部通过，垂直时不通过。",
      ),
    );
  },
};

/** polarizationAndLasers teaches polarization, light through polarizers, and lasers. */
export const polarizationAndLasers: TopicDef = {
  id: "polarization-and-lasers",
  title: t("Polarization of Light and Lasers", "光的偏振和激光"),
  summary: t(
    "Explain polarization as the mark of a transverse wave, follow light through polarizers, and know the properties and uses of lasers.",
    "知道偏振说明光是横波，分析光通过偏振片的情况，了解激光的特点和应用。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["diffraction-of-light"],
  encompasses: [],
  intro: t(
    `Tilt your head while wearing polarizing sunglasses, and the glare on a road comes and goes. Two such lenses crossed at right angles turn black.

Polarization reveals that light vibrates across its direction of travel. And the laser, invented in 1960, gives light so orderly, one colour, in step, in a pencil-thin beam, that it reads discs, cuts steel and reaches the Moon.

In this lesson we study the polarization of light and the special light of lasers.`,
    `戴着偏振太阳镜歪一歪头，路面上的眩光就时有时无。把两片这样的镜片转成互相垂直，就完全变黑。

偏振揭示了光的振动方向与传播方向垂直。1960 年发明的激光，光又纯又整齐：单色、步调一致、细如铅笔，能读取光盘、切割钢板，还能射到月球上。

这节课学习光的偏振和激光的特点。`,
  ),
  knowledgePoints: [polarization, twoPolarizers, lasers],
};
