import type { KnowledgePointDef, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, chargesOnALine, choiceProblem, deflection, fieldLines, plates, qty, quantityProblem, show } from "@ga/subject-physics";

/** ten is a power of ten as an exact Q. */
const ten = (n: number) => Q.of(10).pow(n);
/** sci reads a floating-point result of any size, such as a square root, as an exact Q to ten significant figures. */
function sci(x: number): Q {
  const [m = "0", e = "0"] = x.toExponential(9).split("e");
  return Q.parse(m).mul(ten(Number(e)));
}
const root = (q: Q) => sci(Math.sqrt(q.toNumber()));

/** k is the Coulomb constant in N·m²/C². */
const k = Q.of(9).mul(ten(9));
/** e is the elementary charge in coulombs. */
const e = Q.parse("1.6").mul(ten(-19));
const micro = ten(-6);
const nano = ten(-9);
const kLatex = "9.0\\times 10^{9}\\ \\mathrm{N\\cdot m^{2}/C^{2}}";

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

/** signed writes a charge in microcoulombs with its sign, such as "+3\ \mu C" or "-2\ \mu C". */
const signed = (q: Q, unit = "µC") => (q.sign() > 0 ? `+${qty(q, unit)}` : qty(q, unit));

// ---------------------------------------------------------------- electric charge

const chargingFacts: readonly Fact[] = [
  {
    q: t("A glass rod is rubbed with silk and becomes positively charged. What has happened?", "用丝绸摩擦过的玻璃棒带正电。发生了什么？"),
    a: t("electrons have moved from the glass to the silk", "电子从玻璃棒转移到了丝绸上"),
    wrong: [
      t("protons have moved from the silk to the glass", "质子从丝绸转移到了玻璃棒上"),
      t("positive charge has been created in the glass", "玻璃棒中产生了正电荷"),
      t("electrons have moved from the silk to the glass", "电子从丝绸转移到了玻璃棒上"),
    ],
    why: t(
      "Rubbing moves electrons from one body to the other; a body that loses electrons is left positive. Protons stay in their nuclei, and charge is never created.",
      "摩擦使电子从一个物体转移到另一个物体；失去电子的物体带正电。质子留在原子核里，电荷也不会凭空产生。",
    ),
  },
  {
    q: t(
      "After a glass rod rubbed with silk becomes positive, what is the charge on the silk?",
      "丝绸摩擦玻璃棒后玻璃棒带正电，丝绸带什么电？",
    ),
    a: t("an equal negative charge", "等量的负电荷"),
    wrong: [t("an equal positive charge", "等量的正电荷"), t("no charge", "不带电"), t("a smaller negative charge", "较少的负电荷")],
    why: t(
      "Charge is conserved: the electrons the glass lost are on the silk, so the two charges are equal and opposite.",
      "电荷守恒：玻璃棒失去的电子到了丝绸上，所以两者带等量异种电荷。",
    ),
  },
  {
    q: t("What does the law of conservation of charge say?", "电荷守恒定律说的是什么？"),
    a: t(
      "charge is never created or destroyed, only moved from one body or place to another",
      "电荷既不会创生，也不会消灭，只能从一个物体转移到另一个物体，或从物体的一部分转移到另一部分",
    ),
    wrong: [
      t("every body always carries the same charge", "每个物体所带的电荷量始终不变"),
      t("positive and negative charges always attract", "正负电荷总是相互吸引"),
      t("charge can be created by rubbing", "摩擦可以创造电荷"),
    ],
    why: t("In every process the total charge of an isolated system stays the same.", "在任何过程中，孤立系统的电荷总量保持不变。"),
  },
  {
    q: t(
      "A charged rod is brought near one end of an uncharged metal bar on an insulating stand, without touching. What happens in the bar?",
      "把带电棒靠近放在绝缘支架上的不带电金属棒的一端，但不接触。金属棒中发生了什么？",
    ),
    a: t(
      "its electrons shift, leaving opposite charges at its two ends: charging by induction",
      "其中的电子发生移动，两端出现等量异种电荷：静电感应",
    ),
    wrong: [
      t("nothing, because they do not touch", "什么也不发生，因为它们没有接触"),
      t("charge jumps from the rod to the bar", "电荷从带电棒跳到金属棒上"),
      t("the whole bar takes the rod's charge", "整个金属棒带上与带电棒相同的电荷"),
    ],
    why: t(
      "The charged rod pulls or pushes the free electrons in the metal; the near end gets the opposite charge, the far end the same charge, and the bar's total stays zero.",
      "带电棒吸引或排斥金属中的自由电子；近端带异种电荷，远端带同种电荷，金属棒的总电荷仍为零。",
    ),
  },
  {
    q: t(
      "A charged rod touches an uncharged metal sphere and is taken away. What charge does the sphere have?",
      "带电棒接触不带电的金属球后移开。金属球带什么电？",
    ),
    a: t("the same sign as the rod: charging by contact", "与带电棒同种的电荷：接触起电"),
    wrong: [
      t("the opposite sign to the rod", "与带电棒异种的电荷"),
      t("no charge", "不带电"),
      t("twice the rod's charge", "带电棒电荷量的两倍"),
    ],
    why: t(
      "On contact some of the rod's charge spreads onto the sphere, so the sphere is left with charge of the same sign.",
      "接触时带电棒的一部分电荷转移到球上，所以球带上同种电荷。",
    ),
  },
  {
    q: t(
      "Why can a body's charge be $3.2 \\times 10^{-19}\\ \\mathrm{C}$ but not $2.4 \\times 10^{-19}\\ \\mathrm{C}$?",
      "为什么物体的电荷量可以是 $3.2 \\times 10^{-19}\\ \\mathrm{C}$，却不可能是 $2.4 \\times 10^{-19}\\ \\mathrm{C}$？",
    ),
    a: t(
      "every charge is a whole number of elementary charges, $1.6 \\times 10^{-19}\\ \\mathrm{C}$",
      "任何电荷量都是元电荷 $1.6 \\times 10^{-19}\\ \\mathrm{C}$ 的整数倍",
    ),
    wrong: [
      t("charges smaller than a coulomb are not allowed", "小于 1 库仑的电荷量不存在"),
      t("charges must be even numbers", "电荷量必须是偶数"),
      t("$2.4 \\times 10^{-19}\\ \\mathrm{C}$ is too small to measure", "$2.4 \\times 10^{-19}\\ \\mathrm{C}$ 太小，无法测量"),
    ],
    why: t(
      "$3.2 \\times 10^{-19} = 2e$, but $2.4 \\times 10^{-19} = 1.5e$, and no body can carry half an electron's charge.",
      "$3.2 \\times 10^{-19} = 2e$，而 $2.4 \\times 10^{-19} = 1.5e$，物体不可能带半个电子的电荷。",
    ),
  },
  {
    q: t("A charged comb attracts small bits of uncharged paper. Why?", "带电的梳子能吸起不带电的小纸屑。为什么？"),
    a: t(
      "it induces opposite charge on the near side of each bit, which is attracted more than the far side is repelled",
      "它使纸屑靠近的一侧感应出异种电荷，受到的吸引大于远侧受到的排斥",
    ),
    wrong: [
      t("the paper was charged all along", "纸屑本来就带电"),
      t("charged bodies attract every object by gravity", "带电物体通过引力吸引一切物体"),
      t("the comb gives the paper the same charge", "梳子使纸屑带上同种电荷"),
    ],
    why: t("The near side, with the opposite charge, is closer, so its attraction wins.", "带异种电荷的近侧离得更近，吸引力更大。"),
  },
  {
    q: t(
      "Two charged balls hanging on threads push each other apart. What can you say about their charges?",
      "两个用细线悬挂的带电小球相互推开。关于它们的电荷能得出什么结论？",
    ),
    a: t("they have the same sign", "它们带同种电荷"),
    wrong: [
      t("they have opposite signs", "它们带异种电荷"),
      t("one of them must be uncharged", "其中一个一定不带电"),
      t("they must have equal charges", "它们的电荷量一定相等"),
    ],
    why: t(
      "Like charges repel and unlike charges attract; an uncharged ball would be attracted, not repelled.",
      "同种电荷相互排斥，异种电荷相互吸引；不带电的球只会被吸引，不会被排斥。",
    ),
  },
  {
    q: t(
      "Two metal spheres touching each other stand on insulators. A positive rod is held near sphere A; then the spheres are separated, and the rod removed. What are their charges?",
      "两个相互接触的金属球放在绝缘支架上。把带正电的棒靠近球 A，然后分开两球，再移走棒。它们带什么电？",
    ),
    a: t("A negative and B positive, equal in size", "A 带负电，B 带正电，电荷量相等"),
    wrong: [t("A positive and B negative", "A 带正电，B 带负电"), t("both uncharged", "都不带电"), t("both positive", "都带正电")],
    why: t(
      "The positive rod draws electrons to A, the near sphere, leaving B short of electrons; separated, they keep these charges.",
      "带正电的棒把电子吸引到近处的球 A 上，B 缺少电子；分开后它们保留这些电荷。",
    ),
  },
  {
    q: t("In a metal, which charges are free to move?", "在金属中，哪些电荷可以自由移动？"),
    a: t("electrons", "电子"),
    wrong: [t("protons", "质子"), t("whole atoms", "整个原子"), t("neutrons", "中子")],
    why: t(
      "The nuclei, with their protons, are fixed in the metal's lattice; only some electrons move freely.",
      "带有质子的原子核固定在金属的晶格中；只有部分电子可以自由移动。",
    ),
  },
];

const waysOfCharging: KnowledgePointDef = {
  id: "ways-of-charging",
  title: t("Charging and the conservation of charge", "起电方式与电荷守恒"),
  explanation: t(
    `There are two kinds of charge, **positive** and **negative**: like charges repel, unlike charges attract. A body is charged when its electrons and protons no longer balance, and only electrons move. A body can be charged

- **by friction**: rubbing moves electrons from one body to the other, leaving them with equal and opposite charges;
- **by contact**: touching a charged body shares its charge, giving the same sign;
- **by induction**: a charged body brought near a conductor pushes or pulls its free electrons, leaving opposite charge at the near end and the same charge at the far end.

In all of these the **law of conservation of charge** holds: charge is never created or destroyed, only moved.

> **Watch out.** A positive body has **lost** electrons; it has not gained protons. And induction separates charge without changing a body's total.`,
    `电荷有**正电荷**和**负电荷**两种：同种电荷相互排斥，异种电荷相互吸引。物体中电子和质子的数目不再相等时，物体就带了电，而移动的只是电子。使物体带电的方法有

- **摩擦起电**：摩擦使电子从一个物体转移到另一个物体，两者带上等量异种电荷；
- **接触起电**：与带电体接触，分得一部分电荷，带上同种电荷；
- **感应起电**：带电体靠近导体时，推动或吸引导体中的自由电子，近端带异种电荷，远端带同种电荷。

在这些过程中，**电荷守恒定律**都成立：电荷既不会创生，也不会消灭，只能转移。

> **注意。** 带正电的物体是**失去**了电子，而不是得到了质子。感应起电只是使电荷分离，不改变物体的总电荷量。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(chargingFacts),
      t("Only electrons move, and the total charge is conserved; the answer agrees.", "只有电子移动，电荷总量守恒；答案与此相符。"),
    );
  },
};

const numberOfElectrons: KnowledgePointDef = {
  id: "number-of-elementary-charges",
  title: t("Charge as a count of electrons", "电荷量与元电荷"),
  explanation: t(
    `The smallest charge found free in nature is the charge of one electron or proton, the **elementary charge**

$$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}.$$

Every charge is a whole number of elementary charges, $q = ne$. A body with a charge of $-3.2 \\times 10^{-9}\\ \\mathrm{C}$ has gained $n = \\frac{3.2 \\times 10^{-9}}{1.6 \\times 10^{-19}} = 2 \\times 10^{10}$ extra electrons.

> **Watch out.** Divide the charge by $e$ to count electrons; multiply a count by $e$ to get a charge. Turn microcoulombs and nanocoulombs into coulombs first.`,
    `自然界中能自由存在的最小电荷量是一个电子或质子所带的电荷量，叫做**元电荷**

$$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}.$$

任何带电体的电荷量都是元电荷的整数倍，$q = ne$。电荷量为 $-3.2 \\times 10^{-9}\\ \\mathrm{C}$ 的物体多了 $n = \\frac{3.2 \\times 10^{-9}}{1.6 \\times 10^{-19}} = 2 \\times 10^{10}$ 个电子。

> **注意。** 电荷量除以 $e$ 得电子数；电子数乘以 $e$ 得电荷量。先把微库、纳库化成库仑。`,
  ),
  generate(rng) {
    const toCount = rng.cycle([true, false, true]);
    if (toCount) {
      const [value, unit, scale] = rng.cycle([
        ["3.2", "nC", nano],
        ["1.6", "µC", micro],
        ["4.8", "nC", nano],
        ["8", "pC", ten(-12)],
        ["0.32", "µC", micro],
        ["6.4", "nC", nano],
        ["2.4", "µC", micro],
      ] as const);
      const qv = Q.parse(value);
      const lost = rng.pick([true, false]);
      const n = qv.mul(scale).div(e);
      return quantityProblem({
        prompt: t(
          `A body has a charge of $${lost ? "+" : "-"}${qty(qv, unit)}$. How many electrons has it ${lost ? "lost" : "gained"}?`,
          `一个物体带电荷量 $${lost ? "+" : "-"}${qty(qv, unit)}$。它${lost ? "失去" : "得到"}了多少个电子？`,
        ),
        answer: n,
        unit: "",
        mistakes: [
          { value: qv.div(e), why: t(`Turn ${unit} into coulombs before dividing by $e$.`, `除以 $e$ 之前，先把 ${unit} 化成库仑。`) },
          {
            value: qv.mul(scale).mul(e),
            why: t("Divide the charge by $e$: $n = \\frac{q}{e}$.", "要用电荷量除以 $e$：$n = \\frac{q}{e}$。"),
          },
        ],
        solution: t(
          `Each electron carries $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$, and $${qty(qv, unit)} = ${show(qv.mul(scale))}\\ \\mathrm{C}$, so

$$n = \\frac{q}{e} = \\frac{${show(qv.mul(scale))}}{1.6 \\times 10^{-19}} = ${show(n)}.$$

**Check.** $${show(n)} \\times 1.6 \\times 10^{-19} = ${show(n.mul(e))}\\ \\mathrm{C}$, the size of the charge; ${lost ? "a positive body has lost electrons" : "a negative body has gained electrons"}. ✓`,
          `每个电子带电荷量 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$，而 $${qty(qv, unit)} = ${show(qv.mul(scale))}\\ \\mathrm{C}$，所以

$$n = \\frac{q}{e} = \\frac{${show(qv.mul(scale))}}{1.6 \\times 10^{-19}} = ${show(n)}.$$

**检验。** $${show(n)} \\times 1.6 \\times 10^{-19} = ${show(n.mul(e))}\\ \\mathrm{C}$，正是电荷量的大小；${lost ? "带正电的物体失去了电子" : "带负电的物体得到了电子"}。✓`,
        ),
      });
    }
    const mant = Q.parse(rng.pick(["2", "3", "5", "1.5", "2.5", "4"]));
    const exp = rng.pick([10, 11, 12, 13]);
    const n = mant.mul(ten(exp));
    const q = n.mul(e);
    return quantityProblem({
      prompt: t(
        `A metal sphere loses $${show(n)}$ electrons. What is its charge?`,
        `一个金属球失去了 $${show(n)}$ 个电子。它带的电荷量是多少？`,
      ),
      answer: q,
      unit: "C",
      mistakes: [
        { value: q.neg(), why: t("Losing electrons, which are negative, leaves the sphere positive.", "失去带负电的电子，球带正电。") },
        { value: n.div(e), why: t("Multiply the number of electrons by $e$: $q = ne$.", "电子数要乘以 $e$：$q = ne$。") },
      ],
      solution: t(
        `Each electron lost takes away $1.6 \\times 10^{-19}\\ \\mathrm{C}$ of negative charge, leaving the sphere positive:

$$q = ne = ${show(n)} \\times 1.6 \\times 10^{-19} = ${qty(q, "C")}.$$

**Check.** $\\frac{${show(q)}}{1.6 \\times 10^{-19}} = ${show(n)}$ electrons. ✓`,
        `每失去一个电子，就带走 $1.6 \\times 10^{-19}\\ \\mathrm{C}$ 的负电荷，球带正电：

$$q = ne = ${show(n)} \\times 1.6 \\times 10^{-19} = ${qty(q, "C")}.$$

**检验。** $\\frac{${show(q)}}{1.6 \\times 10^{-19}} = ${show(n)}$ 个电子。✓`,
      ),
    });
  },
};

/** spherePairs are charges in microcoulombs on two identical metal spheres before they touch. */
const spherePairs = [
  [6, -2],
  [8, 2],
  [-5, 3],
  [4, -10],
  [7, -1],
  [-6, -2],
  [9, 3],
  [5, -9],
  [-3, 11],
  [10, -4],
  [12, 0],
] as const;

const sharingCharge: KnowledgePointDef = {
  id: "sharing-charge-on-contact",
  title: t("Identical spheres that touch", "相同金属球接触后的电荷"),
  explanation: t(
    `When two **identical** metal spheres touch, their charges first add, opposite charges cancelling, and then the total is shared equally, by symmetry. Afterwards each has

$$q' = \\frac{q_1 + q_2}{2},$$

counting signs. Spheres of $+6\\ \\mu\\mathrm{C}$ and $-2\\ \\mu\\mathrm{C}$ each end with $\\frac{6 + (-2)}{2} = +2\\ \\mu\\mathrm{C}$.

> **Watch out.** Add the charges with their signs before halving; and this equal share holds only for identical spheres.`,
    `两个**完全相同**的金属球接触时，它们的电荷先相加（异种电荷相互抵消），再由于对称而平分。分开后每个球带电

$$q' = \\frac{q_1 + q_2}{2},$$

要计入正负号。带 $+6\\ \\mu\\mathrm{C}$ 和 $-2\\ \\mu\\mathrm{C}$ 的两球接触后，各带 $\\frac{6 + (-2)}{2} = +2\\ \\mu\\mathrm{C}$。

> **注意。** 先带符号相加，再平分；只有完全相同的球才平分电荷。`,
  ),
  generate(rng) {
    const [a, b] = rng.cycle(spherePairs);
    const q1 = Q.of(a);
    const q2 = Q.of(b);
    const each = q1.add(q2).div(Q.of(2));
    const mistakes = [
      {
        value: q1.sub(q2).abs().div(Q.of(2)),
        why: t("Add the charges with their signs before sharing them.", "分配之前，先把电荷带符号相加。"),
      },
      {
        value: q1.abs().add(q2.abs()).div(Q.of(2)),
        why: t("Opposite charges cancel: add them with their signs.", "异种电荷相互抵消：要带符号相加。"),
      },
      { value: q1.add(q2), why: t("The total is shared between the two spheres: halve it.", "总电荷由两球平分：要除以 2。") },
    ];
    return quantityProblem({
      prompt: t(
        `Two identical metal spheres carry charges of $${signed(q1)}$ and $${signed(q2)}$. They are touched together and then separated. What is the charge on each now? Give its sign.`,
        `两个完全相同的金属球分别带电 $${signed(q1)}$ 和 $${signed(q2)}$。让它们接触后再分开。现在每个球带电多少？写出正负号。`,
      ),
      answer: each,
      unit: "µC",
      mistakes: each.isZero() ? mistakes.slice(1) : mistakes,
      solution: t(
        `In contact the charges combine, $${show(q1)} + (${show(q2)}) = ${show(q1.add(q2))}\\ \\mu\\mathrm{C}$, and identical spheres share it equally:

$$q' = \\frac{q_1 + q_2}{2} = \\frac{${show(q1.add(q2))}}{2} = ${qty(each, "µC")}.$$

**Check.** Together the spheres still carry $2 \\times ${show(each)} = ${show(q1.add(q2))}\\ \\mu\\mathrm{C}$: charge is conserved. ✓`,
        `接触时电荷合在一起，$${show(q1)} + (${show(q2)}) = ${show(q1.add(q2))}\\ \\mu\\mathrm{C}$，相同的两球平分：

$$q' = \\frac{q_1 + q_2}{2} = \\frac{${show(q1.add(q2))}}{2} = ${qty(each, "µC")}.$$

**检验。** 两球合起来仍带 $2 \\times ${show(each)} = ${show(q1.add(q2))}\\ \\mu\\mathrm{C}$：电荷守恒。✓`,
      ),
    });
  },
};

/** electricCharge teaches the kinds of charge, how bodies are charged and the elementary charge. */
export const electricCharge: TopicDef = {
  id: "electric-charge",
  title: t("Electric Charge", "电荷"),
  summary: t(
    "Explain charging by friction, contact and induction with the conservation of charge, count elementary charges, and share charge between identical spheres.",
    "用电荷守恒解释摩擦起电、接触起电和感应起电，计算元电荷的个数，并求相同金属球接触后的电荷。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["si-units-and-prefixes"],
  encompasses: [],
  intro: t(
    `Pull off a wool jumper in the dark and you may see sparks and hear them crackle. Rubbing has moved electrons from the wool to you or the other way, and the bodies left with too many or too few electrons are **charged**.

Charge comes in two kinds, positive and negative; like charges repel and unlike attract. It is never made or destroyed, only moved, and it comes in whole numbers of a smallest piece, the charge of one electron.

In this lesson we see how bodies become charged and count the charge they carry.`,
    `在黑暗中脱下毛衣，可能会看到火花、听到噼啪声。摩擦使电子从毛衣转移到你身上，或者反过来，电子过多或过少的物体就**带了电**。

电荷有正负两种：同种电荷相互排斥，异种电荷相互吸引。电荷既不会创生也不会消灭，只能转移，而且总是最小单位——一个电子所带电荷量——的整数倍。

这节课了解物体怎样带电，并计算它们所带的电荷量。`,
  ),
  knowledgePoints: [waysOfCharging, numberOfElectrons, sharingCharge],
};

// ---------------------------------------------------------------- Coulomb's law

const coulombCharges = ["1", "2", "3", "4", "5", "6", "8", "0.5", "1.5"] as const;
const coulombDistances = [3, 5, 6, 10, 12, 15, 20, 30] as const;

const coulombForce: KnowledgePointDef = {
  id: "force-between-two-charges",
  title: t("The force between two point charges", "两个点电荷间的作用力"),
  explanation: t(
    `Two point charges $q_1$ and $q_2$ a distance $r$ apart push or pull each other along the line joining them with a force

$$F = k\\frac{q_1 q_2}{r^{2}}, \\qquad k = ${kLatex}.$$

This is **Coulomb's law**: the force is proportional to each charge and inversely proportional to the **square** of the distance. Like charges repel, unlike charges attract, and the two forces are equal and opposite, by Newton's third law.

Two charges of $2\\ \\mu\\mathrm{C}$, $30\\ \\mathrm{cm}$ apart, repel each other with $F = 9.0 \\times 10^{9} \\times \\frac{(2 \\times 10^{-6})^{2}}{0.3^{2}} = 0.4\\ \\mathrm{N}$.

> **Watch out.** Put the charges in coulombs and the distance in metres, and square the distance.`,
    `真空中两个点电荷 $q_1$、$q_2$ 相距 $r$ 时，沿着它们的连线相互推斥或吸引，作用力为

$$F = k\\frac{q_1 q_2}{r^{2}}, \\qquad k = ${kLatex}.$$

这就是**库仑定律**：作用力与两个电荷量的乘积成正比，与距离的**平方**成反比。同种电荷相互排斥，异种电荷相互吸引；由牛顿第三定律，两个力大小相等、方向相反。

两个 $2\\ \\mu\\mathrm{C}$ 的电荷相距 $30\\ \\mathrm{cm}$，相互排斥的力为 $F = 9.0 \\times 10^{9} \\times \\frac{(2 \\times 10^{-6})^{2}}{0.3^{2}} = 0.4\\ \\mathrm{N}$。

> **注意。** 电荷量用库仑，距离用米，距离要平方。`,
  ),
  generate(rng) {
    const a = Q.parse(rng.cycle(coulombCharges));
    const b = Q.parse(rng.pick(coulombCharges));
    const cm = Q.of(rng.pick(coulombDistances));
    const r = cm.div(Q.of(100));
    const F = k.mul(a).mul(b).mul(micro.pow(2)).div(r.pow(2));
    const unlike = rng.pick([true, false]);
    return quantityProblem({
      prompt: t(
        `Point charges of $+${qty(a, "µC")}$ and $${unlike ? "-" : "+"}${qty(b, "µC")}$ are $${qty(cm, "cm")}$ apart in a vacuum. What is the size of the force between them? Take $k = ${kLatex}$.`,
        `真空中电荷量为 $+${qty(a, "µC")}$ 和 $${unlike ? "-" : "+"}${qty(b, "µC")}$ 的两个点电荷相距 $${qty(cm, "cm")}$。它们之间作用力的大小是多少？取 $k = ${kLatex}$。`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        { value: F.mul(r), why: t("Square the distance: $F = k\\frac{q_1q_2}{r^{2}}$.", "距离要平方：$F = k\\frac{q_1q_2}{r^{2}}$。") },
        { value: F.mul(r.pow(2)).div(cm.pow(2)), why: t("Put the distance in metres, not centimetres.", "距离要用米，而不是厘米。") },
      ],
      solution: t(
        `With the charges in coulombs and $r = ${show(r)}\\ \\mathrm{m}$, Coulomb's law gives

$$F = k\\frac{q_1 q_2}{r^{2}} = 9.0 \\times 10^{9} \\times \\frac{${show(a.mul(micro))} \\times ${show(b.mul(micro))}}{${show(r)}^{2}} ${approx(F)} ${qty(F, "N")}.$$

The force is ${unlike ? "an attraction, the charges being unlike" : "a repulsion, the charges being alike"}.

**Check.** $\\frac{F r^{2}}{k} ${approx(F.mul(r.pow(2)).div(k))} ${show(F.mul(r.pow(2)).div(k))}\\ \\mathrm{C^{2}}$, the product of the charges. ✓`,
        `电荷量用库仑，$r = ${show(r)}\\ \\mathrm{m}$，由库仑定律

$$F = k\\frac{q_1 q_2}{r^{2}} = 9.0 \\times 10^{9} \\times \\frac{${show(a.mul(micro))} \\times ${show(b.mul(micro))}}{${show(r)}^{2}} ${approx(F)} ${qty(F, "N")}.$$

${unlike ? "两电荷异号，这个力是引力" : "两电荷同号，这个力是斥力"}。

**检验。** $\\frac{F r^{2}}{k} ${approx(F.mul(r.pow(2)).div(k))} ${show(F.mul(r.pow(2)).div(k))}\\ \\mathrm{C^{2}}$，正是两电荷量之积。✓`,
      ),
    });
  },
};

const coulombDistance: KnowledgePointDef = {
  id: "distance-for-a-coulomb-force",
  title: t("The distance for a given force", "已知作用力求距离"),
  explanation: t(
    `Solving Coulomb's law for the distance gives the separation at which two charges exert a given force:

$$r = \\sqrt{\\frac{k q_1 q_2}{F}}.$$

Two charges of $1\\ \\mu\\mathrm{C}$ and $4\\ \\mu\\mathrm{C}$ push each other with $0.9\\ \\mathrm{N}$ when $r = \\sqrt{\\frac{9.0 \\times 10^{9} \\times 4 \\times 10^{-12}}{0.9}} = 0.2\\ \\mathrm{m}$.

> **Watch out.** Take the square root at the end: $\\frac{kq_1q_2}{F}$ is $r^{2}$, not $r$.`,
    `由库仑定律解出距离，可以求两个电荷相互作用力为某一值时的距离：

$$r = \\sqrt{\\frac{k q_1 q_2}{F}}.$$

$1\\ \\mu\\mathrm{C}$ 和 $4\\ \\mu\\mathrm{C}$ 的两个电荷相互作用力为 $0.9\\ \\mathrm{N}$ 时，$r = \\sqrt{\\frac{9.0 \\times 10^{9} \\times 4 \\times 10^{-12}}{0.9}} = 0.2\\ \\mathrm{m}$。

> **注意。** 最后要开平方：$\\frac{kq_1q_2}{F}$ 是 $r^{2}$，而不是 $r$。`,
  ),
  generate(rng) {
    const a = Q.parse(rng.cycle(["1", "2", "3", "4", "5", "0.5", "6", "2.5", "8"]));
    const b = Q.parse(rng.pick(["1", "2", "4", "5", "8"]));
    const F = Q.parse(rng.pick(["0.1", "0.4", "0.9", "1.8", "3.6", "10"]));
    const r2 = k.mul(a).mul(b).mul(micro.pow(2)).div(F);
    const r = root(r2);
    return quantityProblem({
      prompt: t(
        `At what distance apart do point charges of $${qty(a, "µC")}$ and $${qty(b, "µC")}$ exert a force of $${qty(F, "N")}$ on each other in a vacuum? Take $k = ${kLatex}$.`,
        `真空中电荷量为 $${qty(a, "µC")}$ 和 $${qty(b, "µC")}$ 的两个点电荷相距多远时，相互作用力为 $${qty(F, "N")}$？取 $k = ${kLatex}$。`,
      ),
      answer: r,
      unit: "m",
      mistakes: [
        { value: r2, why: t("This is $r^{2}$: take its square root.", "这是 $r^{2}$：还要开平方。") },
        {
          value: root(k.mul(a).mul(b).div(F)),
          why: t(
            "Put the charges in coulombs: $1\\ \\mu\\mathrm{C} = 10^{-6}\\ \\mathrm{C}$.",
            "电荷量要用库仑：$1\\ \\mu\\mathrm{C} = 10^{-6}\\ \\mathrm{C}$。",
          ),
        },
      ],
      solution: t(
        `From $F = k\\frac{q_1q_2}{r^{2}}$,

$$r^{2} = \\frac{k q_1 q_2}{F} = \\frac{9.0 \\times 10^{9} \\times ${show(a.mul(micro))} \\times ${show(b.mul(micro))}}{${show(F)}} ${approx(r2)} ${show(r2)}\\ \\mathrm{m^{2}},$$

so $r = \\sqrt{${show(r2)}} ${approx(r)} ${qty(r, "m")}$.

**Check.** $9.0 \\times 10^{9} \\times \\frac{${show(a.mul(b).mul(micro.pow(2)))}}{${show(r)}^{2}} \\approx ${show(k.mul(a).mul(b).mul(micro.pow(2)).div(r.pow(2)), 3)}\\ \\mathrm{N}$. ✓`,
        `由 $F = k\\frac{q_1q_2}{r^{2}}$，

$$r^{2} = \\frac{k q_1 q_2}{F} = \\frac{9.0 \\times 10^{9} \\times ${show(a.mul(micro))} \\times ${show(b.mul(micro))}}{${show(F)}} ${approx(r2)} ${show(r2)}\\ \\mathrm{m^{2}},$$

所以 $r = \\sqrt{${show(r2)}} ${approx(r)} ${qty(r, "m")}$。

**检验。** $9.0 \\times 10^{9} \\times \\frac{${show(a.mul(b).mul(micro.pow(2)))}}{${show(r)}^{2}} \\approx ${show(k.mul(a).mul(b).mul(micro.pow(2)).div(r.pow(2)), 3)}\\ \\mathrm{N}$。✓`,
      ),
    });
  },
};

/** changes are factors by which the two charges and the distance between them are multiplied. */
const changes = [
  { a: "2", b: "1", r: "1" },
  { a: "2", b: "2", r: "2" },
  { a: "1", b: "1", r: "2" },
  { a: "3", b: "1", r: "3" },
  { a: "1", b: "1", r: "0.5" },
  { a: "2", b: "3", r: "1" },
  { a: "0.5", b: "1", r: "0.5" },
  { a: "4", b: "1", r: "2" },
  { a: "1", b: "1", r: "3" },
  { a: "2", b: "2", r: "0.5" },
  { a: "3", b: "3", r: "3" },
] as const;

const factorText = (f: Q, en: string, zh: string): Text =>
  f.eq(Q.one)
    ? t(`${en} is unchanged`, `${zh}不变`)
    : t(
        `${en} is ${f.cmp(Q.one) > 0 ? `multiplied by $${show(f)}$` : `halved`}`,
        `${zh}${f.cmp(Q.one) > 0 ? `变为原来的 $${show(f)}$ 倍` : "减半"}`,
      );

const coulombRatio: KnowledgePointDef = {
  id: "changing-the-charges-or-distance",
  title: t("When the charges or the distance change", "电荷量或距离改变时的作用力"),
  explanation: t(
    `Coulomb's law makes changes quick to follow without $k$: multiply the force by each factor the charges change by, and divide by the **square** of the factor the distance changes by:

$$\\frac{F'}{F} = \\frac{q_1'}{q_1}\\cdot\\frac{q_2'}{q_2}\\cdot\\left(\\frac{r}{r'}\\right)^{2}.$$

Doubling both charges and doubling the distance leaves the force unchanged: $2 \\times 2 \\div 2^{2} = 1$. Halving the distance alone makes it four times as strong.

> **Watch out.** Square the factor of the distance, and remember that a larger distance makes the force **smaller**.`,
    `利用库仑定律，不必代入 $k$ 就能求出变化后的作用力：每个电荷量变为几倍，力就乘以几；距离变为几倍，力就除以它的**平方**：

$$\\frac{F'}{F} = \\frac{q_1'}{q_1}\\cdot\\frac{q_2'}{q_2}\\cdot\\left(\\frac{r}{r'}\\right)^{2}.$$

两个电荷量都加倍、距离也加倍，作用力不变：$2 \\times 2 \\div 2^{2} = 1$。只把距离减半，作用力变为四倍。

> **注意。** 距离的倍数要平方；距离增大，力**减小**。`,
  ),
  generate(rng) {
    const c = rng.cycle(changes);
    const [fa, fb, fr] = [Q.parse(c.a), Q.parse(c.b), Q.parse(c.r)];
    const F = Q.parse(rng.pick(["0.2", "0.36", "0.8", "1.2", "2.4", "4.8"]));
    const ratio = fa.mul(fb).div(fr.pow(2));
    const F2 = F.mul(ratio);
    const parts = [
      factorText(fa, "one charge", "一个电荷的电荷量"),
      factorText(fb, "the other", "另一个的电荷量"),
      factorText(fr, "the distance between them", "它们之间的距离"),
    ];
    return quantityProblem({
      prompt: t(
        `Two point charges attract each other with a force of $${qty(F, "N")}$. Then ${parts.map((p) => p.en).join(", ")}. What is the force now?`,
        `两个点电荷相互吸引的力为 $${qty(F, "N")}$。然后${parts.map((p) => p["zh-CN"]).join("，")}。现在的作用力是多少？`,
      ),
      answer: F2,
      unit: "N",
      mistakes: [
        { value: F.mul(fa).mul(fb).div(fr), why: t("Divide by the square of the distance's factor.", "要除以距离倍数的平方。") },
        {
          value: F.mul(fa).mul(fb).mul(fr.pow(2)),
          why: t("A larger distance weakens the force: divide by the square of its factor.", "距离增大，力减弱：要除以其倍数的平方。"),
        },
      ],
      solution: t(
        `The force is proportional to each charge and to $\\frac{1}{r^{2}}$:

$$F' = F \\times ${show(fa)} \\times ${show(fb)} \\times \\frac{1}{${show(fr)}^{2}} = ${show(F)} \\times ${show(ratio)} = ${qty(F2, "N")}.$$

**Check.** $\\frac{F'}{F} = ${show(ratio)}$: ${ratio.eq(Q.one) ? "the changes cancel" : ratio.cmp(Q.one) > 0 ? "the force grows" : "the force shrinks"}, as the factors say. ✓`,
        `作用力与每个电荷量成正比，与 $\\frac{1}{r^{2}}$ 成正比：

$$F' = F \\times ${show(fa)} \\times ${show(fb)} \\times \\frac{1}{${show(fr)}^{2}} = ${show(F)} \\times ${show(ratio)} = ${qty(F2, "N")}.$$

**检验。** $\\frac{F'}{F} = ${show(ratio)}$：${ratio.eq(Q.one) ? "各变化相互抵消" : ratio.cmp(Q.one) > 0 ? "力变大" : "力变小"}，与各倍数相符。✓`,
      ),
    });
  },
};

/** coulombsLaw teaches the force between two point charges. */
export const coulombsLaw: TopicDef = {
  id: "coulombs-law",
  title: t("Coulomb's Law", "库仑定律"),
  summary: t(
    "Find the force between two point charges, the distance for a given force, and how the force changes with the charges and the distance.",
    "求两个点电荷间的作用力、作用力为某值时的距离，以及作用力随电荷量和距离的变化。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-charge", "newtons-third-law"],
  encompasses: [],
  intro: t(
    `In 1785 Charles-Augustin de Coulomb hung a thin rod from a silk thread, put a small charged ball at its end and measured how far the thread twisted as he brought another charged ball near. The force, he found, follows a law just like Newton's gravitation: proportional to the charges and falling with the square of the distance.

$$F = k\\frac{q_1 q_2}{r^{2}}.$$

The electric force is enormously stronger than gravity: it holds atoms together, and with it all of chemistry.

In this lesson we use Coulomb's law.`,
    `1785 年，库仑用细丝悬挂一根细杆，杆端装一个带电小球，再把另一个带电小球移近，测量细丝扭转的角度。他发现电荷间的作用力遵循与牛顿万有引力相似的规律：与电荷量成正比，与距离的平方成反比。

$$F = k\\frac{q_1 q_2}{r^{2}}.$$

电荷间的作用力比引力强得多：正是它把原子结合在一起，也因此决定了整个化学。

这节课运用库仑定律。`,
  ),
  knowledgePoints: [coulombForce, coulombDistance, coulombRatio],
};

// ---------------------------------------------------------------- forces from several charges along a line

/** lineSetups are a charge q in the middle at distances from charges A (to its left) and B (to its right), in microcoulombs and centimetres. */
const lineSetups = [
  { a: 2, b: 2, q: 1, ra: 10, rb: 20 },
  { a: 4, b: -2, q: 1, ra: 20, rb: 10 },
  { a: -3, b: 3, q: 2, ra: 30, rb: 30 },
  { a: 1, b: 4, q: 1, ra: 10, rb: 10 },
  { a: 6, b: 2, q: -1, ra: 30, rb: 10 },
  { a: -2, b: -8, q: 1, ra: 10, rb: 20 },
  { a: 5, b: -5, q: -1, ra: 10, rb: 20 },
  { a: 3, b: 1, q: 2, ra: 15, rb: 15 },
  { a: 8, b: 2, q: 1, ra: 20, rb: 20 },
  { a: -4, b: 1, q: -2, ra: 20, rb: 10 },
  { a: 2, b: -6, q: 1, ra: 10, rb: 30 },
] as const;

/** forceOnMiddle is the force on the middle charge along the line, positive to the right, in newtons. */
function forceOnMiddle(s: (typeof lineSetups)[number]) {
  const toQc = (x: number) => Q.of(x).mul(micro);
  const ra = Q.of(s.ra).div(Q.of(100));
  const rb = Q.of(s.rb).div(Q.of(100));
  // A on the left pushes a like charge to the right; B on the right pushes it to the left.
  const fa = k.mul(toQc(s.a)).mul(toQc(s.q)).div(ra.pow(2));
  const fb = k.mul(toQc(s.b)).mul(toQc(s.q)).div(rb.pow(2)).neg();
  return { fa, fb, net: fa.add(fb) };
}

const lineFigure = (s: (typeof lineSetups)[number]) => {
  const L = s.ra + s.rb;
  return {
    svg: chargesOnALine(
      [
        { at: 0, q: s.a, label: "A" },
        { at: s.ra, q: s.q, label: "C" },
        { at: L, q: s.b, label: "B" },
      ],
      [
        { from: 0, to: s.ra, label: `${s.ra} cm` },
        { from: s.ra, to: L, label: `${s.rb} cm` },
      ],
      L,
    ),
    alt: t(
      `Three point charges on a line: A, ${s.a > 0 ? "positive" : "negative"}, on the left; C, ${s.q > 0 ? "positive" : "negative"}, ${s.ra} cm to its right; and B, ${s.b > 0 ? "positive" : "negative"}, ${s.rb} cm beyond C.`,
      `一条直线上的三个点电荷：左边是带${s.a > 0 ? "正" : "负"}电的 A；它右边 ${s.ra} cm 处是带${s.q > 0 ? "正" : "负"}电的 C；C 右边 ${s.rb} cm 处是带${s.b > 0 ? "正" : "负"}电的 B。`,
    ),
  };
};

const linePrompt = (s: (typeof lineSetups)[number], tail: Text) =>
  t(
    `Point charges $q_A = ${signed(Q.of(s.a))}$, $q_C = ${signed(Q.of(s.q))}$ and $q_B = ${signed(Q.of(s.b))}$ are held on a straight line in a vacuum, as shown. ${tail.en} Take $k = ${kLatex}$.`,
    `真空中，点电荷 $q_A = ${signed(Q.of(s.a))}$、$q_C = ${signed(Q.of(s.q))}$、$q_B = ${signed(Q.of(s.b))}$ 固定在一条直线上，如图所示。${tail["zh-CN"]}取 $k = ${kLatex}$。`,
  );

const netForceOnALine: KnowledgePointDef = {
  id: "net-force-from-two-charges",
  title: t("The net force from two charges on a line", "直线上两个电荷的合力"),
  explanation: t(
    `A charge feels a Coulomb force from every other charge, each as if the others were not there. On a straight line the forces add as signed numbers: find each one's size by Coulomb's law, decide from the signs of the charges whether it points left or right, and add.

For a charge between two others, a like charge on its left and an unlike charge on its right **both** push it to the right, so the forces add; two like charges on either side push it opposite ways, so they subtract.

> **Watch out.** Decide each direction from attraction or repulsion before adding; the signs of the charges are not the directions of the forces.`,
    `一个电荷受到其他每个电荷的库仑力，每个力都与其他电荷是否存在无关。在一条直线上，这些力可以带正负号相加：用库仑定律求出每个力的大小，根据电荷的正负判断它向左还是向右，再相加。

对于夹在两个电荷之间的电荷，左边的同种电荷和右边的异种电荷**都**把它推（拉）向右边，两力相加；两侧都是同种电荷时，两力方向相反，要相减。

> **注意。** 先根据相吸或相斥确定每个力的方向，再相加；电荷的正负并不就是力的方向。`,
  ),
  generate(rng) {
    const s = rng.cycle(lineSetups);
    const { fa, fb, net } = forceOnMiddle(s);
    const size = net.abs();
    const dir = net.sign() > 0 ? t("towards B", "指向 B") : t("towards A", "指向 A");
    return {
      ...quantityProblem({
        prompt: linePrompt(s, t("What is the size of the net electric force on C?", "C 受到的静电力的合力大小是多少？")),
        answer: size,
        unit: "N",
        mistakes: [
          {
            value: fa.abs().add(fb.abs()),
            why: t("Check the directions: these two forces point opposite ways, so they subtract.", "检查方向：这两个力方向相反，要相减。"),
          },
          {
            value: fa.abs().sub(fb.abs()).abs(),
            why: t("Check the directions: these two forces point the same way, so they add.", "检查方向：这两个力方向相同，要相加。"),
          },
        ],
        solution: t(
          `From A, $F_A = k\\frac{|q_Aq_C|}{r^{2}} ${approx(fa.abs())} ${qty(fa.abs(), "N")}$, pointing ${fa.sign() > 0 ? "towards B" : "towards A"}; from B, $F_B ${approx(fb.abs())} ${qty(fb.abs(), "N")}$, pointing ${fb.sign() > 0 ? "towards B" : "towards A"}. Taking the direction towards B as positive,

$$F = ${show(fa)} + (${show(fb)}) ${approx(net)} ${show(net)}\\ \\mathrm{N},$$

a force of $${qty(size, "N")}$ ${dir.en}.

**Check.** ${fa.sign() === fb.sign() ? "Both forces point the same way, so the net force is larger than either." : "The forces oppose each other, so the net force is their difference, in the direction of the larger."} ✓`,
          `A 对 C 的力 $F_A = k\\frac{|q_Aq_C|}{r^{2}} ${approx(fa.abs())} ${qty(fa.abs(), "N")}$，${fa.sign() > 0 ? "指向 B" : "指向 A"}；B 对 C 的力 $F_B ${approx(fb.abs())} ${qty(fb.abs(), "N")}$，${fb.sign() > 0 ? "指向 B" : "指向 A"}。取指向 B 为正方向，

$$F = ${show(fa)} + (${show(fb)}) ${approx(net)} ${show(net)}\\ \\mathrm{N},$$

即大小为 $${qty(size, "N")}$ 的力，${dir["zh-CN"]}。

**检验。** ${fa.sign() === fb.sign() ? "两力方向相同，合力比每个力都大。" : "两力方向相反，合力是它们的差，方向与较大的力相同。"}✓`,
        ),
      }),
      figure: lineFigure(s),
    };
  },
};

const netDirection: KnowledgePointDef = {
  id: "direction-of-the-net-force",
  title: t("Which way the net force points", "合力的方向"),
  explanation: t(
    `To tell which way a charge between two others is pushed, take each force in turn:

- a charge **like** it repels it, pushing it **away**;
- a charge **unlike** it attracts it, pulling it **towards** that charge.

If both point the same way, that is the way it goes. If they oppose, compare their sizes by Coulomb's law: the nearer or larger charge usually wins, but work out $\\frac{|q|}{r^{2}}$ for each to be sure.

> **Watch out.** A charge twice as far away exerts a quarter of the force, not half.`,
    `判断夹在两个电荷之间的电荷受力方向，要逐个分析每个力：

- **同种**电荷排斥它，把它推**离**；
- **异种**电荷吸引它，把它拉**向**那个电荷。

两力方向相同时，合力就沿这个方向。两力方向相反时，要用库仑定律比较大小：通常是较近或电荷量较大的那个占上风，但要算出各自的 $\\frac{|q|}{r^{2}}$ 才能确定。

> **注意。** 距离加倍的电荷，作用力变为四分之一，而不是一半。`,
  ),
  generate(rng) {
    const s = rng.cycle([...lineSetups].reverse());
    const { fa, fb, net } = forceOnMiddle(s);
    const towardsB = t("towards B", "指向 B");
    const towardsA = t("towards A", "指向 A");
    const zero = t("there is no net force", "合力为零");
    const perpendicular = t("at right angles to the line", "垂直于连线");
    const correct = net.isZero() ? zero : net.sign() > 0 ? towardsB : towardsA;
    return {
      ...choiceProblem(rng, {
        prompt: linePrompt(s, t("Which way does the net electric force on C point?", "C 受到的静电力的合力指向哪里？")),
        correct,
        wrong: [towardsB, towardsA, zero, perpendicular]
          .filter((x) => x !== correct)
          .map((text) => ({
            text,
            why:
              text === perpendicular
                ? t(
                    "All three charges lie on one line, so every force on C lies along it.",
                    "三个电荷在同一直线上，C 受到的每个力都沿这条直线。",
                  )
                : t(
                    "Find each force's direction from attraction or repulsion, and compare their sizes with $\\frac{|q|}{r^{2}}$.",
                    "根据相吸或相斥确定每个力的方向，再用 $\\frac{|q|}{r^{2}}$ 比较大小。",
                  ),
          })),
        solution: t(
          `A ${Math.sign(s.a) === Math.sign(s.q) ? "repels" : "attracts"} C, a force of $${qty(fa.abs(), "N")}$ ${fa.sign() > 0 ? "towards B" : "towards A"}; B ${Math.sign(s.b) === Math.sign(s.q) ? "repels" : "attracts"} it, a force of $${qty(fb.abs(), "N")}$ ${fb.sign() > 0 ? "towards B" : "towards A"}. ${net.isZero() ? "They are equal and opposite, so **there is no net force**." : `The net force, $${qty(net.abs(), "N")}$, points **${(net.sign() > 0 ? towardsB : towardsA).en}**.`}

**Check.** ${fa.sign() === fb.sign() ? "Both forces point the same way, so the net force does too." : "Of two opposing forces the larger decides the direction."} ✓`,
          `A ${Math.sign(s.a) === Math.sign(s.q) ? "排斥" : "吸引"} C，力的大小为 $${qty(fa.abs(), "N")}$，${fa.sign() > 0 ? "指向 B" : "指向 A"}；B ${Math.sign(s.b) === Math.sign(s.q) ? "排斥" : "吸引"} C，力的大小为 $${qty(fb.abs(), "N")}$，${fb.sign() > 0 ? "指向 B" : "指向 A"}。${net.isZero() ? "两力大小相等、方向相反，所以**合力为零**。" : `合力大小为 $${qty(net.abs(), "N")}$，**${(net.sign() > 0 ? towardsB : towardsA)["zh-CN"]}**。`}

**检验。** ${fa.sign() === fb.sign() ? "两力方向相同，合力也沿这个方向。" : "两个相反的力中，较大的那个决定合力的方向。"}✓`,
        ),
      }),
      figure: lineFigure(s),
    };
  },
};

/** balances are two fixed charges, in microcoulombs, whose ratio is a perfect square, and the distance between them in centimetres. */
const balances = [
  { a: 1, b: 4, d: 30 },
  { a: 4, b: 1, d: 30 },
  { a: 1, b: 9, d: 40 },
  { a: 9, b: 1, d: 20 },
  { a: 2, b: 8, d: 60 },
  { a: 1, b: -4, d: 20 },
  { a: -4, b: 1, d: 10 },
  { a: 9, b: -1, d: 20 },
  { a: 1, b: -9, d: 30 },
  { a: 4, b: 9, d: 50 },
  { a: 3, b: 3, d: 40 },
] as const;

const balancePoint: KnowledgePointDef = {
  id: "where-the-forces-balance",
  title: t("Where a third charge is in equilibrium", "第三个电荷的平衡位置"),
  explanation: t(
    `A third charge placed on the line through two fixed charges $q_A$ and $q_B$ feels no net force where their pulls or pushes are equal and opposite:

$$k\\frac{|q_A| q}{x^{2}} = k\\frac{|q_B| q}{(\\text{distance to }B)^{2}}.$$

Its own charge cancels, so the place does not depend on it.

- For **like** charges the point lies **between** them, nearer the smaller charge: with $x$ from A, $\\frac{x}{d - x} = \\sqrt{\\frac{|q_A|}{|q_B|}}$.
- For **unlike** charges it lies **outside**, beyond the **smaller** charge: with $x$ from the smaller, $\\frac{x}{x + d} = \\sqrt{\\frac{|q_{\\text{small}}|}{|q_{\\text{large}}|}}$.

> **Watch out.** Take square roots of the charges, since the distances are squared; and for unlike charges there is no balance between them, where both forces point the same way.`,
    `在两个固定电荷 $q_A$、$q_B$ 的连线上放第三个电荷，在两个力大小相等、方向相反的地方，它受到的合力为零：

$$k\\frac{|q_A| q}{x^{2}} = k\\frac{|q_B| q}{(\\text{到 }B\\text{ 的距离})^{2}}.$$

它自身的电荷量消去了，所以平衡位置与它无关。

- 两电荷**同号**时，平衡点在它们**之间**，靠近电荷量较小的一个：设到 A 的距离为 $x$，$\\frac{x}{d - x} = \\sqrt{\\frac{|q_A|}{|q_B|}}$。
- 两电荷**异号**时，平衡点在**外侧**，在电荷量**较小**的那个电荷的外边：设到较小电荷的距离为 $x$，$\\frac{x}{x + d} = \\sqrt{\\frac{|q_{\\text{小}}|}{|q_{\\text{大}}|}}$。

> **注意。** 距离是平方的，所以电荷量要开平方；异号时两电荷之间两个力方向相同，不可能平衡。`,
  ),
  generate(rng) {
    const s = rng.cycle(balances);
    const like = Math.sign(s.a) === Math.sign(s.b);
    const ratio = Math.sqrt(Math.abs(s.a) / Math.abs(s.b)); // √(|qA|/|qB|), exact for these pairs
    const rq = Q.parse(String(ratio));
    const d = Q.parse(String(s.d));
    const smallIsA = Math.abs(s.a) < Math.abs(s.b);
    const x = like
      ? d.mul(rq).div(Q.one.add(rq))
      : (() => {
          const r = smallIsA ? rq : Q.one.div(rq); // √(small/large)
          return d.mul(r).div(Q.one.sub(r));
        })();
    const fromWhom = like ? t("A", "A") : smallIsA ? t("A", "A") : t("B", "B");
    const figure = {
      svg: chargesOnALine(
        [
          { at: 0, q: s.a, label: "A" },
          { at: s.d, q: s.b, label: "B" },
        ],
        [{ from: 0, to: s.d, label: `${s.d} cm` }],
        like ? s.d : s.d * 1.6,
      ),
      alt: t(
        `Two point charges on a line, A (${s.a} µC) on the left and B (${s.b} µC) ${s.d} cm to its right.`,
        `直线上的两个点电荷：左边是 A（${s.a} µC），它右边 ${s.d} cm 处是 B（${s.b} µC）。`,
      ),
    };
    return {
      ...quantityProblem({
        prompt: t(
          `Point charges $q_A = ${signed(Q.of(s.a))}$ and $q_B = ${signed(Q.of(s.b))}$ are fixed $${qty(d, "cm")}$ apart. A third point charge is to be placed on the line through them where the electric forces on it balance. How far from ${fromWhom.en} must it be?`,
          `点电荷 $q_A = ${signed(Q.of(s.a))}$ 和 $q_B = ${signed(Q.of(s.b))}$ 固定在相距 $${qty(d, "cm")}$ 的两点。要在它们的连线上放第三个点电荷，使它受到的静电力平衡。它应放在距 ${fromWhom["zh-CN"]} 多远处？`,
        ),
        answer: x,
        unit: "cm",
        mistakes: like
          ? [
              {
                value: d.mul(Q.of(Math.abs(s.a))).div(Q.of(Math.abs(s.a) + Math.abs(s.b))),
                why: t(
                  "The distances are squared in Coulomb's law: compare the square roots of the charges.",
                  "库仑定律中距离是平方的：要比较电荷量的平方根。",
                ),
              },
              {
                value: d.sub(x),
                why: t(
                  "That is the distance from B. The point lies nearer the smaller charge.",
                  "那是到 B 的距离。平衡点靠近电荷量较小的电荷。",
                ),
              },
            ]
          : [
              {
                value: d.mul(smallIsA ? rq : Q.one.div(rq)).div(Q.one.add(smallIsA ? rq : Q.one.div(rq))),
                why: t(
                  "Between unlike charges both forces point the same way; the balance is outside, beyond the smaller charge.",
                  "异号电荷之间两力方向相同；平衡点在外侧，在较小电荷的外边。",
                ),
              },
              {
                value: x.add(d),
                why: t(
                  "That is the distance from the larger charge; measure from the smaller one.",
                  "那是到较大电荷的距离；要从较小的电荷量起。",
                ),
              },
            ],
        solution: like
          ? t(
              `The charges are alike, so the point lies between them, where the two repulsions (or attractions) oppose. With $x$ from A, $k\\frac{|q_A|}{x^{2}} = k\\frac{|q_B|}{(${s.d} - x)^{2}}$, so

$$\\frac{x}{${s.d} - x} = \\sqrt{\\frac{${Math.abs(s.a)}}{${Math.abs(s.b)}}} = ${show(rq)}, \\qquad x = ${show(x)}\\ \\mathrm{cm}.$$

**Check.** $\\frac{${Math.abs(s.a)}}{${show(x)}^{2}} ${approx(Q.of(Math.abs(s.a)).div(x.pow(2)))} ${show(Q.of(Math.abs(s.a)).div(x.pow(2)))}$ and $\\frac{${Math.abs(s.b)}}{${show(d.sub(x))}^{2}} ${approx(Q.of(Math.abs(s.b)).div(d.sub(x).pow(2)))} ${show(Q.of(Math.abs(s.b)).div(d.sub(x).pow(2)))}$: equal, so the forces balance. ✓`,
              `两电荷同号，平衡点在它们之间，两个力方向相反。设到 A 的距离为 $x$，$k\\frac{|q_A|}{x^{2}} = k\\frac{|q_B|}{(${s.d} - x)^{2}}$，所以

$$\\frac{x}{${s.d} - x} = \\sqrt{\\frac{${Math.abs(s.a)}}{${Math.abs(s.b)}}} = ${show(rq)}, \\qquad x = ${show(x)}\\ \\mathrm{cm}.$$

**检验。** $\\frac{${Math.abs(s.a)}}{${show(x)}^{2}} ${approx(Q.of(Math.abs(s.a)).div(x.pow(2)))} ${show(Q.of(Math.abs(s.a)).div(x.pow(2)))}$，$\\frac{${Math.abs(s.b)}}{${show(d.sub(x))}^{2}} ${approx(Q.of(Math.abs(s.b)).div(d.sub(x).pow(2)))} ${show(Q.of(Math.abs(s.b)).div(d.sub(x).pow(2)))}$：相等，所以两力平衡。✓`,
            )
          : t(
              `The charges are unlike, so between them both forces point the same way. The balance lies outside, beyond the smaller charge ${fromWhom.en}, where the nearer small charge and the farther large one pull equally. With $x$ from ${fromWhom.en},

$$\\frac{x}{x + ${s.d}} = \\sqrt{\\frac{${Math.min(Math.abs(s.a), Math.abs(s.b))}}{${Math.max(Math.abs(s.a), Math.abs(s.b))}}}, \\qquad x = ${qty(x, "cm")}.$$

**Check.** $\\frac{${Math.min(Math.abs(s.a), Math.abs(s.b))}}{${show(x)}^{2}}$ and $\\frac{${Math.max(Math.abs(s.a), Math.abs(s.b))}}{${show(x.add(d))}^{2}}$ are both $${show(Q.of(Math.min(Math.abs(s.a), Math.abs(s.b))).div(x.pow(2)))}$. ✓`,
              `两电荷异号，它们之间两个力方向相同。平衡点在外侧，在较小的电荷 ${fromWhom["zh-CN"]} 的外边，那里较近的小电荷与较远的大电荷作用力相等。设到 ${fromWhom["zh-CN"]} 的距离为 $x$，

$$\\frac{x}{x + ${s.d}} = \\sqrt{\\frac{${Math.min(Math.abs(s.a), Math.abs(s.b))}}{${Math.max(Math.abs(s.a), Math.abs(s.b))}}}, \\qquad x = ${qty(x, "cm")}.$$

**检验。** $\\frac{${Math.min(Math.abs(s.a), Math.abs(s.b))}}{${show(x)}^{2}}$ 与 $\\frac{${Math.max(Math.abs(s.a), Math.abs(s.b))}}{${show(x.add(d))}^{2}}$ 都等于 $${show(Q.of(Math.min(Math.abs(s.a), Math.abs(s.b))).div(x.pow(2)))}$。✓`,
            ),
      }),
      figure,
    };
  },
};

/** forcesAlongALine teaches the net Coulomb force from several charges on a line and where it vanishes. */
export const forcesAlongALine: TopicDef = {
  id: "forces-from-several-charges",
  title: t("Forces from Several Charges", "多个点电荷的作用力"),
  summary: t(
    "Add the Coulomb forces on a charge from charges on the same line, tell which way the net force points, and find where a third charge is in equilibrium.",
    "求直线上多个电荷对某电荷的库仑力的合力，判断合力方向，并找出第三个电荷的平衡位置。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["coulombs-law"],
  encompasses: [{ topic: "coulombs-law", weight: 0.3 }],
  intro: t(
    `A charge among several others feels a push or a pull from each of them, and each force is just what Coulomb's law gives for that pair alone. The total is their vector sum; along one line, a signed sum.

That simple rule answers a classic puzzle: where between two charges can a third one rest with no net force? The answer depends on the charges' signs and on the square roots of their sizes.

In this lesson we add Coulomb forces along a line.`,
    `一个电荷周围有好几个电荷时，它受到每一个电荷的推力或拉力，每个力都等于只有这一对电荷时库仑定律给出的力。总的力是它们的矢量和；在一条直线上，就是带符号的代数和。

这条简单的规则可以解决一个经典问题：在两个电荷附近，第三个电荷放在哪里受到的合力为零？答案取决于电荷的正负和电荷量的平方根。

这节课求一条直线上的库仑力的合力。`,
  ),
  knowledgePoints: [netForceOnALine, netDirection, balancePoint],
};

// ---------------------------------------------------------------- electric field strength

const fieldFromForce: KnowledgePointDef = {
  id: "field-strength-from-force",
  title: t("Field strength from the force on a test charge", "由试探电荷受力求电场强度"),
  explanation: t(
    `A charge acts on another through the **electric field** it sets up around itself. The **electric field strength** at a point is the force on a small test charge there, per unit charge:

$$E = \\frac{F}{q},$$

in newtons per coulomb, $\\mathrm{N/C}$. Its direction is that of the force on a **positive** charge; a negative charge is pushed the opposite way. Turned round, a charge $q$ at a point where the field is $E$ feels $F = qE$.

> **Watch out.** The field at a point belongs to the charges that make it, not to the test charge: doubling the test charge doubles the force but leaves $E$ the same.`,
    `电荷之间的作用是通过电荷周围的**电场**发生的。电场中某点的**电场强度**等于放在该点的试探电荷所受的电场力与其电荷量之比：

$$E = \\frac{F}{q},$$

单位是牛每库，$\\mathrm{N/C}$。电场强度的方向与**正**电荷在该点所受电场力的方向相同；负电荷受力方向与之相反。反过来，电荷 $q$ 在场强为 $E$ 的点受力 $F = qE$。

> **注意。** 某点的场强由产生电场的电荷决定，与试探电荷无关：试探电荷加倍，受力加倍，而 $E$ 不变。`,
  ),
  generate(rng) {
    const askField = rng.cycle([true, false, true]);
    const q = Q.parse(rng.pick(["2", "4", "5", "0.5", "8", "1.6", "2.5"]));
    if (askField) {
      const F = Q.parse(rng.cycle(["0.01", "0.02", "0.04", "0.06", "0.1", "0.002", "0.005"])).mul(Q.of(rng.pick([1, 2, 3])));
      const E = F.div(q.mul(nano));
      return quantityProblem({
        prompt: t(
          `A test charge of $${qty(q, "nC")}$ placed at a point in an electric field feels a force of $${qty(F, "N")}$. What is the field strength there?`,
          `把电荷量为 $${qty(q, "nC")}$ 的试探电荷放在电场中某点，它受到的电场力为 $${qty(F, "N")}$。该点的电场强度是多少？`,
        ),
        answer: E,
        unit: "N/C",
        mistakes: [
          {
            value: F.div(q),
            why: t(
              "Turn nanocoulombs into coulombs: $1\\ \\mathrm{nC} = 10^{-9}\\ \\mathrm{C}$.",
              "纳库要化成库仑：$1\\ \\mathrm{nC} = 10^{-9}\\ \\mathrm{C}$。",
            ),
          },
          {
            value: F.mul(q.mul(nano)),
            why: t("Divide the force by the charge: $E = \\frac{F}{q}$.", "要用力除以电荷量：$E = \\frac{F}{q}$。"),
          },
        ],
        solution: t(
          `The field strength is the force per coulomb of test charge, with $q = ${show(q.mul(nano))}\\ \\mathrm{C}$:

$$E = \\frac{F}{q} = \\frac{${show(F)}}{${show(q.mul(nano))}} ${approx(E)} ${qty(E, "N/C")}.$$

**Check.** $qE = ${show(q.mul(nano))} \\times ${show(E)} ${approx(q.mul(nano).mul(E))} ${show(F)}\\ \\mathrm{N}$, the force measured. ✓`,
          `电场强度是单位电荷量的试探电荷所受的力，$q = ${show(q.mul(nano))}\\ \\mathrm{C}$：

$$E = \\frac{F}{q} = \\frac{${show(F)}}{${show(q.mul(nano))}} ${approx(E)} ${qty(E, "N/C")}.$$

**检验。** $qE = ${show(q.mul(nano))} \\times ${show(E)} ${approx(q.mul(nano).mul(E))} ${show(F)}\\ \\mathrm{N}$，正是测得的力。✓`,
        ),
      });
    }
    const E = Q.of(rng.cycle([200, 500, 1000, 2000, 5000, 20000, 40000, 300, 8000]));
    const F = q.mul(micro).mul(E);
    const particle = rng.pick([
      { en: "A dust grain carrying", zh: "一粒带电" },
      { en: "A small charged ball carrying", zh: "一个带电" },
      { en: "An oil drop carrying", zh: "一个带电" },
    ]);
    return quantityProblem({
      prompt: t(
        `${particle.en} $${qty(q, "µC")}$ is in a uniform electric field of $${qty(E, "N/C")}$. What is the size of the electric force on it?`,
        `${particle.zh} $${qty(q, "µC")}$ 的${particle.en.startsWith("A dust") ? "尘粒" : particle.en.startsWith("An oil") ? "油滴" : "小球"}处在电场强度为 $${qty(E, "N/C")}$ 的匀强电场中。它受到的电场力多大？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        { value: q.mul(E), why: t("Turn microcoulombs into coulombs first.", "先把微库化成库仑。") },
        { value: E.div(q.mul(micro)), why: t("Multiply the charge by the field: $F = qE$.", "电荷量要乘以场强：$F = qE$。") },
      ],
      solution: t(
        `The force on a charge in a field is its charge times the field strength, with $q = ${show(q.mul(micro))}\\ \\mathrm{C}$:

$$F = qE = ${show(q.mul(micro))} \\times ${show(E)} ${approx(F)} ${qty(F, "N")}.$$

**Check.** $\\frac{F}{q} = \\frac{${show(F)}}{${show(q.mul(micro))}} = ${show(E)}\\ \\mathrm{N/C}$. ✓`,
        `电荷在电场中受到的力等于电荷量乘以场强，$q = ${show(q.mul(micro))}\\ \\mathrm{C}$：

$$F = qE = ${show(q.mul(micro))} \\times ${show(E)} ${approx(F)} ${qty(F, "N")}.$$

**检验。** $\\frac{F}{q} = \\frac{${show(F)}}{${show(q.mul(micro))}} = ${show(E)}\\ \\mathrm{N/C}$。✓`,
      ),
    });
  },
};

const pointChargeField: KnowledgePointDef = {
  id: "field-of-a-point-charge",
  title: t("The field of a point charge", "点电荷的电场"),
  explanation: t(
    `Putting a test charge $q$ a distance $r$ from a point charge $Q$, Coulomb's law gives $F = k\\frac{Qq}{r^{2}}$; dividing by $q$,

$$E = k\\frac{Q}{r^{2}}.$$

The field points straight **away** from a positive charge and straight **towards** a negative one, and weakens as the square of the distance. At $30\\ \\mathrm{cm}$ from a $2\\ \\mu\\mathrm{C}$ charge, $E = 9.0 \\times 10^{9} \\times \\frac{2 \\times 10^{-6}}{0.09} = 2 \\times 10^{5}\\ \\mathrm{N/C}$.

> **Watch out.** Use only the charge that makes the field, $Q$; and square the distance in metres.`,
    `在点电荷 $Q$ 的距离 $r$ 处放试探电荷 $q$，由库仑定律 $F = k\\frac{Qq}{r^{2}}$；除以 $q$，

$$E = k\\frac{Q}{r^{2}}.$$

正电荷的电场沿半径**背离**它，负电荷的电场沿半径**指向**它，场强与距离的平方成反比。在距 $2\\ \\mu\\mathrm{C}$ 电荷 $30\\ \\mathrm{cm}$ 处，$E = 9.0 \\times 10^{9} \\times \\frac{2 \\times 10^{-6}}{0.09} = 2 \\times 10^{5}\\ \\mathrm{N/C}$。

> **注意。** 只用产生电场的电荷 $Q$；距离用米并且要平方。`,
  ),
  generate(rng) {
    const Qc = Q.parse(rng.cycle(["1", "2", "3", "4", "5", "8", "0.5", "6", "1.5"]));
    const cm = Q.of(rng.pick([10, 20, 30, 50, 60, 15]));
    const r = cm.div(Q.of(100));
    const E = k.mul(Qc.mul(micro)).div(r.pow(2));
    const negative = rng.pick([true, false]);
    return quantityProblem({
      prompt: t(
        `What is the electric field strength $${qty(cm, "cm")}$ from a point charge of $${negative ? "-" : "+"}${qty(Qc, "µC")}$ in a vacuum? Give its size. Take $k = ${kLatex}$.`,
        `真空中距电荷量为 $${negative ? "-" : "+"}${qty(Qc, "µC")}$ 的点电荷 $${qty(cm, "cm")}$ 处的电场强度多大？取 $k = ${kLatex}$。`,
      ),
      answer: E,
      unit: "N/C",
      mistakes: [
        { value: E.mul(r), why: t("Square the distance: $E = k\\frac{Q}{r^{2}}$.", "距离要平方：$E = k\\frac{Q}{r^{2}}$。") },
        { value: E.mul(r.pow(2)).div(cm.pow(2)), why: t("Put the distance in metres.", "距离要用米。") },
      ],
      solution: t(
        `For a point charge, with $Q = ${show(Qc.mul(micro))}\\ \\mathrm{C}$ and $r = ${show(r)}\\ \\mathrm{m}$,

$$E = k\\frac{Q}{r^{2}} = 9.0 \\times 10^{9} \\times \\frac{${show(Qc.mul(micro))}}{${show(r)}^{2}} ${approx(E)} ${qty(E, "N/C")},$$

pointing ${negative ? "towards the charge, which is negative" : "away from the charge, which is positive"}.

**Check.** A $1\\ \\mathrm{C}$ test charge there would feel $${show(E)}\\ \\mathrm{N}$, the same as $k\\frac{Q \\times 1}{r^{2}}$ from Coulomb's law. ✓`,
        `点电荷的场强，$Q = ${show(Qc.mul(micro))}\\ \\mathrm{C}$，$r = ${show(r)}\\ \\mathrm{m}$：

$$E = k\\frac{Q}{r^{2}} = 9.0 \\times 10^{9} \\times \\frac{${show(Qc.mul(micro))}}{${show(r)}^{2}} ${approx(E)} ${qty(E, "N/C")},$$

方向${negative ? "指向该电荷（它带负电）" : "背离该电荷（它带正电）"}。

**检验。** 在该处放 $1\\ \\mathrm{C}$ 的试探电荷，由库仑定律它受力 $k\\frac{Q \\times 1}{r^{2}} = ${show(E)}\\ \\mathrm{N}$。✓`,
      ),
    });
  },
};

/** fieldPairs are two charges in microcoulombs, each at a distance in centimetres from the point, along a line or at right angles. */
const fieldPairs = [
  { a: 4, b: 4, ra: 20, rb: 20, square: false },
  { a: 4, b: -4, ra: 20, rb: 20, square: false },
  { a: 2, b: 8, ra: 10, rb: 20, square: false },
  { a: 9, b: -1, ra: 30, rb: 10, square: false },
  { a: 3, b: 4, ra: 30, rb: 30, square: true },
  { a: 1, b: 1, ra: 10, rb: 10, square: true },
  { a: 6, b: 2, ra: 30, rb: 10, square: false },
  { a: 2, b: 2, ra: 20, rb: 10, square: true },
  { a: -5, b: 5, ra: 10, rb: 30, square: false },
  { a: 8, b: 6, ra: 20, rb: 20, square: true },
  { a: 1, b: 4, ra: 10, rb: 20, square: true },
] as const;

const superposingFields: KnowledgePointDef = {
  id: "superposing-fields",
  title: t("Adding the fields of two charges", "电场的叠加"),
  explanation: t(
    `Where several charges make a field, the field at a point is the **vector sum** of the fields each would make alone: the principle of superposition.

- **Along a line**, as at a point between two charges, the fields add or subtract: between two **like** charges they point opposite ways; between **unlike** charges they point the same way, from the positive towards the negative.
- **At right angles**, add them like perpendicular forces: $E = \\sqrt{E_1^{2} + E_2^{2}}$.

> **Watch out.** Find each field's direction first, away from positive and towards negative charges, before adding the sizes.`,
    `几个电荷共同产生的电场中，某点的场强等于各个电荷单独在该点产生的场强的**矢量和**，这就是电场的叠加原理。

- **在一条直线上**，例如两个电荷之间的点，场强相加或相减：两个**同种**电荷之间，两场强方向相反；两个**异种**电荷之间，两场强方向相同，都由正电荷指向负电荷。
- **相互垂直**时，像两个垂直的力那样合成：$E = \\sqrt{E_1^{2} + E_2^{2}}$。

> **注意。** 先确定每个场强的方向（背离正电荷、指向负电荷），再把大小相加减。`,
  ),
  generate(rng) {
    const s = rng.cycle(fieldPairs);
    const field = (q: number, cm: number) => k.mul(Q.of(Math.abs(q)).mul(micro)).div(Q.of(cm).div(Q.of(100)).pow(2));
    const E1 = field(s.a, s.ra);
    const E2 = field(s.b, s.rb);
    // Along a line, P between A (left) and B (right): A's field points right if A is positive; B's points left if B is positive.
    const along = (s.a > 0 ? E1 : E1.neg()).add(s.b > 0 ? E2.neg() : E2);
    const E = s.square ? root(E1.pow(2).add(E2.pow(2))) : along.abs();
    const prompt = s.square
      ? t(
          `Point charges $q_A = ${signed(Q.of(s.a))}$ and $q_B = ${signed(Q.of(s.b))}$ are placed so that a point P is $${s.ra}\\ \\mathrm{cm}$ from A and $${s.rb}\\ \\mathrm{cm}$ from B, with the lines PA and PB at right angles. What is the size of the electric field at P? Take $k = ${kLatex}$.`,
          `点电荷 $q_A = ${signed(Q.of(s.a))}$ 和 $q_B = ${signed(Q.of(s.b))}$ 放置在适当位置，使 P 点距 A $${s.ra}\\ \\mathrm{cm}$，距 B $${s.rb}\\ \\mathrm{cm}$，且 PA 与 PB 垂直。P 点电场强度的大小是多少？取 $k = ${kLatex}$。`,
        )
      : t(
          `Point charges $q_A = ${signed(Q.of(s.a))}$ and $q_B = ${signed(Q.of(s.b))}$ are $${s.ra + s.rb}\\ \\mathrm{cm}$ apart. P lies on the line between them, $${s.ra}\\ \\mathrm{cm}$ from A. What is the size of the electric field at P? Take $k = ${kLatex}$.`,
          `点电荷 $q_A = ${signed(Q.of(s.a))}$ 和 $q_B = ${signed(Q.of(s.b))}$ 相距 $${s.ra + s.rb}\\ \\mathrm{cm}$。P 点在它们的连线上，距 A $${s.ra}\\ \\mathrm{cm}$。P 点电场强度的大小是多少？取 $k = ${kLatex}$。`,
        );
    const mistakes = s.square
      ? [
          {
            value: E1.add(E2),
            why: t(
              "Fields at right angles add as vectors: $E = \\sqrt{E_1^{2} + E_2^{2}}$.",
              "相互垂直的场强按矢量合成：$E = \\sqrt{E_1^{2} + E_2^{2}}$。",
            ),
          },
          {
            value: E1.sub(E2).abs(),
            why: t(
              "Fields at right angles add as vectors: $E = \\sqrt{E_1^{2} + E_2^{2}}$.",
              "相互垂直的场强按矢量合成：$E = \\sqrt{E_1^{2} + E_2^{2}}$。",
            ),
          },
        ]
      : [
          {
            value: E1.add(E2),
            why: t(
              "Check the directions: here the two fields point opposite ways and subtract.",
              "检查方向：这里两个场强方向相反，要相减。",
            ),
          },
          {
            value: E1.sub(E2).abs(),
            why: t("Check the directions: here the two fields point the same way and add.", "检查方向：这里两个场强方向相同，要相加。"),
          },
        ];
    return quantityProblem({
      prompt,
      answer: E,
      unit: "N/C",
      mistakes,
      solution: s.square
        ? t(
            `Each charge alone gives $E_A = k\\frac{|q_A|}{r_A^{2}} ${approx(E1)} ${qty(E1, "N/C")}$ and $E_B ${approx(E2)} ${qty(E2, "N/C")}$, along PA and PB, at right angles to each other. So

$$E = \\sqrt{E_A^{2} + E_B^{2}} ${approx(E)} ${qty(E, "N/C")}.$$

**Check.** The resultant is larger than either field but smaller than their sum, $${show(E1.add(E2))}\\ \\mathrm{N/C}$. ✓`,
            `每个电荷单独产生的场强为 $E_A = k\\frac{|q_A|}{r_A^{2}} ${approx(E1)} ${qty(E1, "N/C")}$，$E_B ${approx(E2)} ${qty(E2, "N/C")}$，分别沿 PA 和 PB 方向，相互垂直。所以

$$E = \\sqrt{E_A^{2} + E_B^{2}} ${approx(E)} ${qty(E, "N/C")}.$$

**检验。** 合场强比每个场强都大，但比它们的和 $${show(E1.add(E2))}\\ \\mathrm{N/C}$ 小。✓`,
          )
        : t(
            `Each charge alone gives $E_A = k\\frac{|q_A|}{r_A^{2}} ${approx(E1)} ${qty(E1, "N/C")}$, pointing ${s.a > 0 ? "away from A, towards B" : "towards A"}, and $E_B ${approx(E2)} ${qty(E2, "N/C")}$, pointing ${s.b > 0 ? "away from B, towards A" : "towards B"}. Taking the direction towards B as positive,

$$E = ${show(s.a > 0 ? E1 : E1.neg())} + (${show(s.b > 0 ? E2.neg() : E2)}) ${approx(along)} ${show(along)}\\ \\mathrm{N/C},$$

a field of $${qty(E, "N/C")}$.

**Check.** ${Math.sign(s.a) === Math.sign(s.b) ? "Between like charges the fields oppose, so the result is their difference." : "Between unlike charges both fields point from the positive towards the negative charge, so they add."} ✓`,
            `每个电荷单独产生的场强为 $E_A = k\\frac{|q_A|}{r_A^{2}} ${approx(E1)} ${qty(E1, "N/C")}$，${s.a > 0 ? "背离 A、指向 B" : "指向 A"}；$E_B ${approx(E2)} ${qty(E2, "N/C")}$，${s.b > 0 ? "背离 B、指向 A" : "指向 B"}。取指向 B 为正方向，

$$E = ${show(s.a > 0 ? E1 : E1.neg())} + (${show(s.b > 0 ? E2.neg() : E2)}) ${approx(along)} ${show(along)}\\ \\mathrm{N/C},$$

即大小为 $${qty(E, "N/C")}$ 的场强。

**检验。** ${Math.sign(s.a) === Math.sign(s.b) ? "同种电荷之间两场强方向相反，合场强是它们的差。" : "异种电荷之间两场强都由正电荷指向负电荷，所以相加。"}✓`,
          ),
    });
  },
};

/** electricFieldStrength teaches E = F/q, the field of a point charge and the superposition of fields. */
export const electricFieldStrength: TopicDef = {
  id: "electric-field-strength",
  title: t("Electric Field Strength", "电场强度"),
  summary: t(
    "Find a field strength from the force on a test charge, the field of a point charge, and the field of two charges by superposition.",
    "由试探电荷受力求电场强度，求点电荷的场强，并用叠加原理求两个电荷的合场强。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["coulombs-law"],
  encompasses: [{ topic: "coulombs-law", weight: 0.2 }],
  intro: t(
    `How does one charge push another across empty space? Faraday's answer was the **field**: every charge fills the space around it with an electric field, and another charge placed there feels a force from the field where it is.

The strength of the field at a point is the force it would exert on each coulomb of charge placed there, $E = \\frac{F}{q}$. Around a point charge it weakens with the square of the distance, and the fields of several charges simply add as vectors.

In this lesson we work with electric field strength.`,
    `一个电荷怎样隔着空间推动另一个电荷？法拉第的回答是**场**：每个电荷都在周围空间产生电场，放在那里的另一个电荷受到所在处电场的作用力。

某点电场的强弱，就是电场对放在那里的每库仑电荷的作用力，$E = \\frac{F}{q}$。点电荷的电场随距离的平方减弱，几个电荷的电场按矢量相加。

这节课学习电场强度。`,
  ),
  knowledgePoints: [fieldFromForce, pointChargeField, superposingFields],
};

// ---------------------------------------------------------------- electric field lines

/** fieldSetups are the drawings of field lines a learner reads the charges from. */
const fieldSetups = [
  { charges: [{ at: [170, 110], q: 1, label: "Q" }], signs: ["+"] },
  { charges: [{ at: [170, 110], q: -1, label: "Q" }], signs: ["−"] },
  {
    charges: [
      { at: [115, 110], q: 1, label: "A" },
      { at: [225, 110], q: -1, label: "B" },
    ],
    signs: ["+", "−"],
  },
  {
    charges: [
      { at: [115, 110], q: -1, label: "A" },
      { at: [225, 110], q: 1, label: "B" },
    ],
    signs: ["−", "+"],
  },
  {
    charges: [
      { at: [115, 110], q: 1, label: "A" },
      { at: [225, 110], q: 1, label: "B" },
    ],
    signs: ["+", "+"],
  },
  {
    charges: [
      { at: [115, 110], q: -1, label: "A" },
      { at: [225, 110], q: -1, label: "B" },
    ],
    signs: ["−", "−"],
  },
  {
    charges: [
      { at: [130, 110], q: 1, label: "A" },
      { at: [210, 110], q: -1, label: "B" },
    ],
    signs: ["+", "−"],
  },
  {
    charges: [
      { at: [130, 110], q: -1, label: "A" },
      { at: [210, 110], q: 1, label: "B" },
    ],
    signs: ["−", "+"],
  },
  {
    charges: [
      { at: [130, 110], q: 1, label: "A" },
      { at: [210, 110], q: 1, label: "B" },
    ],
    signs: ["+", "+"],
  },
  {
    charges: [
      { at: [130, 110], q: -1, label: "A" },
      { at: [210, 110], q: -1, label: "B" },
    ],
    signs: ["−", "−"],
  },
] as const;

const signName = (s: string): Text => (s === "+" ? t("positive", "正电") : t("negative", "负电"));

const readingFieldLines: KnowledgePointDef = {
  id: "reading-field-lines",
  title: t("Reading a drawing of field lines", "读电场线图"),
  explanation: t(
    `**Field lines** are drawn so that at every point they run along the field, with arrows the way the field points. So they

- start on **positive** charges and end on **negative** ones (or run off to far away);
- are **closer together** where the field is **stronger**;
- never cross, since the field has only one direction at each point.

{{figure 0}}

Here the lines leave the left charge and enter the right one: the left is positive, the right negative, and the field is strongest near the charges, where the lines crowd.

> **Watch out.** Field lines are not paths a charge follows; they show the direction of the force on a positive charge at each point.`,
    `**电场线**是这样画的：每一点的切线方向都沿该点的场强方向，箭头指向场强的方向。所以电场线

- 从**正**电荷出发，终止于**负**电荷（或延伸到无穷远）；
- 越**密**的地方场强越**大**；
- 不相交，因为每一点的场强只有一个方向。

{{figure 0}}

图中电场线从左边的电荷出发，进入右边的电荷：左边带正电，右边带负电；电荷附近电场线密集，场强最大。

> **注意。** 电场线不是电荷运动的轨迹；它表示的是正电荷在各点受力的方向。`,
  ),
  figures: [
    {
      svg: fieldLines([
        { at: [115, 110], q: 1 },
        { at: [225, 110], q: -1 },
      ]),
      alt: t(
        "Field lines leaving a positive charge on the left and curving round into a negative charge on the right, densest near the charges.",
        "电场线从左边的正电荷出发，弯曲着进入右边的负电荷，在电荷附近最密。",
      ),
    },
  ],
  generate(rng) {
    const s = rng.cycle(fieldSetups);
    const single = s.charges.length === 1;
    const svg = fieldLines(
      s.charges.map((c) => ({ at: [c.at[0], c.at[1]], q: c.q, label: c.label })),
      { signs: false },
    );
    const options: Text[] = single
      ? [t("away from Q", "背离 Q"), t("towards Q", "指向 Q"), t("round Q in circles", "绕 Q 转圈"), t("there is no field", "没有电场")]
      : [
          t("A positive, B negative", "A 带正电，B 带负电"),
          t("A negative, B positive", "A 带负电，B 带正电"),
          t("both positive", "都带正电"),
          t("both negative", "都带负电"),
        ];
    const correctIndex = single
      ? s.signs[0] === "+"
        ? 0
        : 1
      : s.signs.join("") === "+−"
        ? 0
        : s.signs.join("") === "−+"
          ? 1
          : s.signs.join("") === "++"
            ? 2
            : 3;
    const correct = options[correctIndex] as Text;
    const arrows = single
      ? s.signs[0] === "+"
        ? t("The arrows point outwards, away from Q", "箭头向外，背离 Q")
        : t("The arrows point inwards, towards Q", "箭头向内，指向 Q")
      : t(
          `The arrows point ${s.signs[0] === "+" ? "out of" : "into"} A and ${s.signs[1] === "+" ? "out of" : "into"} B`,
          `箭头${s.signs[0] === "+" ? "从 A 出发" : "指向 A"}，${s.signs[1] === "+" ? "从 B 出发" : "指向 B"}`,
        );
    return {
      ...choiceProblem(rng, {
        prompt: single
          ? t(
              "The drawing shows the field lines around a point charge Q, the arrows giving the direction of the field. Which way does the field point, and so which way is a positive test charge near Q pushed?",
              "图中画出了点电荷 Q 周围的电场线，箭头表示场强方向。场强指向哪里，从而 Q 附近的正试探电荷被推向哪里？",
            )
          : t(
              "The drawing shows the field lines around two point charges A and B, the arrows giving the direction of the field. What are the signs of A and B?",
              "图中画出了点电荷 A、B 周围的电场线，箭头表示场强方向。A、B 各带什么电？",
            ),
        correct,
        wrong: options
          .filter((o) => o !== correct)
          .map((text) => ({
            text,
            why: t(
              "Field lines start on positive charges and end on negative ones; follow the arrows.",
              "电场线从正电荷出发，终止于负电荷；顺着箭头看。",
            ),
          })),
        solution: single
          ? t(
              `${arrows.en}, so Q is ${signName(s.signs[0]).en} and the field points **${correct.en}**: a positive test charge is pushed that way.

**Check.** Field lines leave positive charges and enter negative ones; Q's lines ${s.signs[0] === "+" ? "leave" : "enter"} it. ✓`,
              `${arrows["zh-CN"]}，所以 Q 带${signName(s.signs[0])["zh-CN"]}，场强**${correct["zh-CN"]}**：正试探电荷被推向这个方向。

**检验。** 电场线从正电荷出发、终止于负电荷；Q 的电场线${s.signs[0] === "+" ? "从它出发" : "终止于它"}。✓`,
            )
          : t(
              `${arrows.en}. Lines leave positive charges and end on negative ones, so **${correct.en}**.

**Check.** ${s.signs[0] === s.signs[1] ? "No line joins A to B and the lines bend apart between them, as for like charges." : "Lines run from one charge to the other, as for unlike charges."} ✓`,
              `${arrows["zh-CN"]}。电场线从正电荷出发、终止于负电荷，所以**${correct["zh-CN"]}**。

**检验。** ${s.signs[0] === s.signs[1] ? "没有电场线连接 A 和 B，两电荷之间的电场线向两边弯开，正是同种电荷的特点。" : "电场线从一个电荷连到另一个电荷，正是异种电荷的特点。"}✓`,
            ),
      }),
      figure: {
        svg,
        alt: t(
          "Field lines around point charges, with arrows showing the direction of the field; the signs of the charges are not marked.",
          "点电荷周围的电场线，箭头表示场强方向；没有标出电荷的正负。",
        ),
      },
    };
  },
};

const fieldLineFacts: readonly Fact[] = [
  {
    q: t("What does it mean where electric field lines are drawn closer together?", "电场线画得越密的地方表示什么？"),
    a: t("the field is stronger there", "那里的场强越大"),
    wrong: [
      t("the field is weaker there", "那里的场强越小"),
      t("the potential is zero there", "那里的电势为零"),
      t("charges move faster there", "电荷在那里运动得更快"),
    ],
    why: t("Field lines are drawn with their density showing the field's strength.", "电场线的疏密表示场强的大小。"),
  },
  {
    q: t("Why can two electric field lines never cross?", "为什么两条电场线永远不会相交？"),
    a: t("the field has only one direction at each point", "每一点的场强只有一个方向"),
    wrong: [
      t("they repel each other", "它们相互排斥"),
      t("they would cancel", "它们会相互抵消"),
      t("they can cross where the field is zero", "在场强为零处它们可以相交"),
    ],
    why: t(
      "At a crossing the field would point two ways at once, which is impossible.",
      "如果相交，交点处的场强就会有两个方向，这是不可能的。",
    ),
  },
  {
    q: t("Where do electric field lines start and end?", "电场线从哪里出发，到哪里终止？"),
    a: t("they start on positive charges and end on negative charges", "从正电荷出发，终止于负电荷"),
    wrong: [
      t("they start on negative charges and end on positive charges", "从负电荷出发，终止于正电荷"),
      t("they form closed loops round the charges", "围绕电荷形成闭合曲线"),
      t("they start and end on the same charge", "从同一个电荷出发又回到它"),
    ],
    why: t(
      "The field points away from positive charges and towards negative ones, and electrostatic field lines never close on themselves.",
      "场强背离正电荷、指向负电荷，静电场的电场线不闭合。",
    ),
  },
  {
    q: t("What do the field lines of a uniform electric field look like?", "匀强电场的电场线是什么样的？"),
    a: t("parallel, evenly spaced straight lines", "间隔相等的平行直线"),
    wrong: [
      t("straight lines spreading out from a point", "从一点发出的辐射状直线"),
      t("concentric circles", "同心圆"),
      t("curves that get closer together", "越来越密的曲线"),
    ],
    why: t(
      "A uniform field has the same strength and direction everywhere, so its lines are parallel and equally spaced.",
      "匀强电场各处场强大小和方向都相同，所以电场线平行且等间距。",
    ),
  },
  {
    q: t("Where is there a nearly uniform electric field?", "哪里的电场近似为匀强电场？"),
    a: t("between two large, close, parallel plates with opposite charges", "两块靠得很近、带等量异种电荷的大平行金属板之间"),
    wrong: [
      t("near a point charge", "点电荷附近"),
      t("around a charged sphere", "带电球的周围"),
      t("between two like charges", "两个同种电荷之间"),
    ],
    why: t(
      "Away from their edges, oppositely charged parallel plates make a field of the same size and direction everywhere between them.",
      "除边缘外，两块带异种电荷的平行板之间各处场强大小、方向都相同。",
    ),
  },
  {
    q: t(
      "A positive charge is released at rest in a field. Which way does it start to move?",
      "正电荷在电场中由静止释放。它开始向哪个方向运动？",
    ),
    a: t("along the field line, in the direction of the arrows", "沿电场线，顺着箭头方向"),
    wrong: [
      t("against the arrows", "逆着箭头方向"),
      t("at right angles to the field lines", "垂直于电场线"),
      t("it stays at rest", "保持静止"),
    ],
    why: t(
      "The force on a positive charge points along the field, and a body at rest starts to move along its net force.",
      "正电荷受力沿场强方向，静止的物体沿合力方向开始运动。",
    ),
  },
  {
    q: t("An electron is released at rest in a field. Which way does it start to move?", "电子在电场中由静止释放。它开始向哪个方向运动？"),
    a: t("along the field line, against the arrows", "沿电场线，逆着箭头方向"),
    wrong: [
      t("in the direction of the arrows", "顺着箭头方向"),
      t("at right angles to the field lines", "垂直于电场线"),
      t("in a circle", "做圆周运动"),
    ],
    why: t("The electron is negative, so the force on it points opposite to the field.", "电子带负电，受力方向与场强方向相反。"),
  },
  {
    q: t(
      "Between two equal positive charges, what is the field at the midpoint of the line joining them?",
      "两个等量正电荷连线的中点处，场强怎样？",
    ),
    a: t("zero", "为零"),
    wrong: [
      t("twice the field of one charge", "是一个电荷场强的两倍"),
      t("pointing towards one of the charges", "指向其中一个电荷"),
      t("the strongest anywhere", "是各处最强的"),
    ],
    why: t("The two fields there are equal and opposite, and cancel.", "两个电荷在那里的场强大小相等、方向相反，相互抵消。"),
  },
  {
    q: t("Do electric field lines really exist?", "电场线真的存在吗？"),
    a: t("no: they are drawn to picture the field, which does exist", "不存在：它们是为了形象描述电场而画的，电场本身是存在的"),
    wrong: [
      t("yes: they are threads of charge", "存在：它们是一缕缕电荷"),
      t("yes: they are the paths charges move along", "存在：它们是电荷运动的路径"),
      t("only near positive charges", "只在正电荷附近存在"),
    ],
    why: t(
      "Field lines are a way of drawing the field; the field itself is real, and acts on charges placed in it.",
      "电场线是描绘电场的一种方法；电场本身是真实存在的，对放入其中的电荷有作用。",
    ),
  },
  {
    q: t("How do the field lines of a negative point charge run?", "负点电荷的电场线是怎样的？"),
    a: t("straight in towards the charge from all directions", "从四面八方沿直线指向该电荷"),
    wrong: [
      t("straight out from the charge in all directions", "从该电荷沿直线向四面八方发出"),
      t("in circles round the charge", "绕该电荷画圆"),
      t("all parallel to one another", "相互平行"),
    ],
    why: t("The field of a negative charge points towards it, along radii.", "负电荷的场强沿半径指向它。"),
  },
];

const aboutFieldLines: KnowledgePointDef = {
  id: "field-line-facts",
  title: t("The properties of field lines", "电场线的特点"),
  explanation: t(
    `Field lines picture an electric field:

- their direction at each point is the field's, the force on a positive charge;
- they start on positive charges and end on negative ones, and never cross or close;
- their density shows the field's strength;
- a **uniform** field, such as between oppositely charged parallel plates, has parallel, evenly spaced lines.

A positive charge released at rest starts along the field, a negative one against it.

> **Watch out.** A field line is not the path of a charge: a charge that is moving can cross field lines, and its path curves only as its force bends it.`,
    `电场线形象地描述电场：

- 每一点的方向就是该点的场强方向，即正电荷受力的方向；
- 从正电荷出发、终止于负电荷，不相交，也不闭合；
- 疏密表示场强的大小；
- **匀强**电场（如带异种电荷的平行板之间）的电场线是平行、等间距的直线。

由静止释放的正电荷沿场强方向开始运动，负电荷逆着场强方向。

> **注意。** 电场线不是电荷的运动轨迹：运动的电荷可以穿过电场线，它的路径只按受力而弯曲。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(fieldLineFacts),
      t(
        "Field lines run along the field from positive to negative charges, never cross, and crowd where it is strong; the answer agrees.",
        "电场线沿场强方向从正电荷到负电荷，不相交，场强大处密；答案与此相符。",
      ),
    );
  },
};

const directions = [
  { en: "to the right", zh: "向右", opp: { en: "to the left", zh: "向左" } },
  { en: "to the left", zh: "向左", opp: { en: "to the right", zh: "向右" } },
  { en: "upwards", zh: "向上", opp: { en: "downwards", zh: "向下" } },
  { en: "downwards", zh: "向下", opp: { en: "upwards", zh: "向上" } },
] as const;

const particles = [
  { en: "a proton", zh: "质子", positive: true },
  { en: "an electron", zh: "电子", positive: false },
  { en: "an alpha particle", zh: "α 粒子", positive: true },
  { en: "a negative chloride ion", zh: "氯离子（带负电）", positive: false },
] as const;

const forceDirection: KnowledgePointDef = {
  id: "force-on-a-charge-in-a-field",
  title: t("The direction of the force in a field", "电场力的方向"),
  explanation: t(
    `The field's direction is defined by the force on a **positive** charge. So in a field pointing to the right

- a positive charge, such as a proton, is pushed **to the right**;
- a negative charge, such as an electron, is pushed **to the left**.

The size of the force is $F = |q|E$ for either.

> **Watch out.** Check the sign of the particle: electrons and negative ions are pushed against the field.`,
    `电场的方向是由**正**电荷的受力方向规定的。所以在方向向右的电场中

- 正电荷（如质子）受力**向右**；
- 负电荷（如电子）受力**向左**。

两种情况下力的大小都是 $F = |q|E$。

> **注意。** 注意粒子的正负：电子和负离子受力方向与场强方向相反。`,
  ),
  generate(rng) {
    const d = rng.cycle(directions);
    const p = rng.pick(particles);
    const along = { en: d.en, zh: d.zh };
    const against = d.opp;
    const correct = p.positive ? along : against;
    const others = directions.map((x) => ({ en: x.en, zh: x.zh })).filter((x) => x.en !== correct.en);
    return choiceProblem(rng, {
      prompt: t(
        `A uniform electric field points ${d.en}. Which way is the electric force on ${p.en} placed in it?`,
        `匀强电场的方向${d.zh}。放入其中的${p.zh}受到的电场力指向哪里？`,
      ),
      correct: t(correct.en, correct.zh),
      wrong: others.map((x) => ({
        text: t(x.en, x.zh),
        why:
          x.en === (p.positive ? against.en : along.en)
            ? p.positive
              ? t("The particle is positive, so it is pushed along the field.", "粒子带正电，受力沿场强方向。")
              : t("The particle is negative, so it is pushed against the field.", "粒子带负电，受力与场强方向相反。")
            : t(
                "The force on a charge in a field lies along the field line, with it or against it.",
                "电荷在电场中受力沿电场线方向，与场强同向或反向。",
              ),
      })),
      solution: t(
        `${p.en.charAt(0).toUpperCase()}${p.en.slice(1)} is ${p.positive ? "positive, so it is pushed along the field" : "negative, so it is pushed against the field"}: **${correct.en}**.

**Check.** The field's direction is the force on a positive charge; ${p.positive ? "this one goes with it" : "a negative charge goes the other way"}. ✓`,
        `${p.zh}带${p.positive ? "正电，受力沿场强方向" : "负电，受力与场强方向相反"}：**${correct.zh}**。

**检验。** 场强方向就是正电荷的受力方向；${p.positive ? "这个粒子与它相同" : "负电荷受力与它相反"}。✓`,
      ),
    });
  },
};

/** electricFieldLines teaches reading and drawing electric field lines. */
export const electricFieldLines: TopicDef = {
  id: "electric-field-lines",
  title: t("Electric Field Lines", "电场线"),
  summary: t(
    "Read the signs of charges and the field's direction and strength from field lines, and find the direction of the force on a charge in a field.",
    "从电场线读出电荷的正负以及场强的方向和大小，并判断电荷在电场中的受力方向。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-field-strength"],
  encompasses: [],
  intro: t(
    `A field fills space, so how do you draw it? Faraday drew **lines of force**: lines that follow the direction of the field everywhere, crowding together where it is strong and spreading out where it is weak. Scatter grass seeds on oil around a charged ball and they line up along just such lines.

Field lines start on positive charges and end on negative ones; from a drawing of them you can read where the charges are, their signs, and how the field varies.

In this lesson we read field lines.`,
    `电场充满空间，怎样把它画出来？法拉第画了"力线"：处处沿着电场方向的线，场强大的地方密，场强小的地方疏。在带电小球周围的油面上撒些草籽，它们就会沿着这样的线排列起来。

电场线从正电荷出发，终止于负电荷；从电场线图上，可以读出电荷在哪里、带什么电，以及电场怎样变化。

这节课学习读电场线。`,
  ),
  knowledgePoints: [readingFieldLines, aboutFieldLines, forceDirection],
};

// ---------------------------------------------------------------- electric potential

const sgn = (x: Q) => (x.sign() < 0 ? `(${show(x)})` : show(x));

const workByTheField: KnowledgePointDef = {
  id: "work-by-the-field",
  title: t("Work done by the field between two points", "电场力做功与电势差"),
  explanation: t(
    `Like gravity, the electric force does work that depends only on where a charge starts and ends, not on its path. The **potential difference** between A and B, $U_{AB} = \\varphi_A - \\varphi_B$, is the work the field does per coulomb carried from A to B:

$$W_{AB} = qU_{AB}.$$

Keep the signs: a charge of $-2\\ \\mu\\mathrm{C}$ moved from A to B with $U_{AB} = 300\\ \\mathrm{V}$ has $W_{AB} = -2 \\times 10^{-6} \\times 300 = -6 \\times 10^{-4}\\ \\mathrm{J}$; the field does negative work, and something else must push it.

> **Watch out.** $U_{AB} = -U_{BA}$: the order of the letters matters, and so do the signs of $q$ and $U$.`,
    `与重力一样，电场力做功只与电荷的起点和终点有关，与路径无关。A、B 两点间的**电势差** $U_{AB} = \\varphi_A - \\varphi_B$，等于把单位正电荷从 A 移到 B 电场力所做的功：

$$W_{AB} = qU_{AB}.$$

要带符号计算：$-2\\ \\mu\\mathrm{C}$ 的电荷从 A 移到 B，$U_{AB} = 300\\ \\mathrm{V}$，则 $W_{AB} = -2 \\times 10^{-6} \\times 300 = -6 \\times 10^{-4}\\ \\mathrm{J}$；电场力做负功，需要外力推动它。

> **注意。** $U_{AB} = -U_{BA}$：字母的顺序有意义，$q$ 和 $U$ 的符号也都有意义。`,
  ),
  generate(rng) {
    const q = Q.of(rng.cycle([2, -3, 5, -1, 4, -6, 8, -2, 1, 3, -5]));
    const U = Q.of(rng.pick([200, -150, 400, -50, 120, 600, -300, 80]));
    const W = q.mul(micro).mul(U);
    if (rng.pick([true, true, false])) {
      return quantityProblem({
        prompt: t(
          `A charge of $${signed(q)}$ is moved from point A to point B in an electric field, where $U_{AB} = ${show(U)}\\ \\mathrm{V}$. How much work does the electric force do on it? Give the sign.`,
          `把电荷量为 $${signed(q)}$ 的电荷从电场中的 A 点移到 B 点，$U_{AB} = ${show(U)}\\ \\mathrm{V}$。电场力对它做多少功？写出正负号。`,
        ),
        answer: W,
        unit: "J",
        mistakes: [
          {
            value: W.neg(),
            why: t(
              "Keep the signs: $W_{AB} = qU_{AB}$ with $q$ and $U_{AB}$ as given.",
              "要带符号计算：$W_{AB} = qU_{AB}$，$q$ 与 $U_{AB}$ 都按给定的正负号代入。",
            ),
          },
          { value: q.mul(U), why: t("Turn microcoulombs into coulombs.", "要把微库化成库仑。") },
        ],
        solution: t(
          `The work done by the field from A to B is the charge times the potential difference:

$$W_{AB} = qU_{AB} = ${show(q.mul(micro))} \\times ${sgn(U)} = ${qty(W, "J")}.$$

${W.sign() > 0 ? "The field does positive work: the charge's potential energy falls." : "The field does negative work: the charge's potential energy rises."}

**Check.** $\\frac{W_{AB}}{q} = \\frac{${show(W)}}{${show(q.mul(micro))}} = ${show(U)}\\ \\mathrm{V} = U_{AB}$. ✓`,
          `从 A 到 B 电场力做的功等于电荷量乘以电势差：

$$W_{AB} = qU_{AB} = ${show(q.mul(micro))} \\times ${sgn(U)} = ${qty(W, "J")}.$$

${W.sign() > 0 ? "电场力做正功：电荷的电势能减少。" : "电场力做负功：电荷的电势能增加。"}

**检验。** $\\frac{W_{AB}}{q} = \\frac{${show(W)}}{${show(q.mul(micro))}} = ${show(U)}\\ \\mathrm{V} = U_{AB}$。✓`,
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `When a charge of $${signed(q)}$ moves from point A to point B, the electric force does $${qty(W, "J")}$ of work on it. What is the potential difference $U_{AB}$? Give the sign.`,
        `电荷量为 $${signed(q)}$ 的电荷从 A 点移到 B 点，电场力对它做功 $${qty(W, "J")}$。电势差 $U_{AB}$ 是多少？写出正负号。`,
      ),
      answer: U,
      unit: "V",
      mistakes: [
        { value: U.neg(), why: t("Divide with the signs: $U_{AB} = \\frac{W_{AB}}{q}$.", "要带符号相除：$U_{AB} = \\frac{W_{AB}}{q}$。") },
        { value: W.div(q), why: t("Turn microcoulombs into coulombs.", "要把微库化成库仑。") },
      ],
      solution: t(
        `The potential difference is the work per coulomb:

$$U_{AB} = \\frac{W_{AB}}{q} = \\frac{${show(W)}}{${show(q.mul(micro))}} = ${qty(U, "V")}.$$

So A is ${U.sign() > 0 ? "higher" : "lower"} in potential than B.

**Check.** $qU_{AB} = ${show(q.mul(micro))} \\times ${sgn(U)} = ${show(W)}\\ \\mathrm{J}$. ✓`,
        `电势差等于单位电荷量的功：

$$U_{AB} = \\frac{W_{AB}}{q} = \\frac{${show(W)}}{${show(q.mul(micro))}} = ${qty(U, "V")}.$$

所以 A 点电势比 B 点${U.sign() > 0 ? "高" : "低"}。

**检验。** $qU_{AB} = ${show(q.mul(micro))} \\times ${sgn(U)} = ${show(W)}\\ \\mathrm{J}$。✓`,
      ),
    });
  },
};

const potentialFromEnergy: KnowledgePointDef = {
  id: "potential-from-potential-energy",
  title: t("Potential and potential energy", "电势与电势能"),
  explanation: t(
    `A charge in a field has **electric potential energy** $E_p$, measured from a chosen zero, often a point far away or the earth. The **potential** at a point is the potential energy per coulomb there:

$$\\varphi = \\frac{E_p}{q}, \\qquad E_p = q\\varphi,$$

in volts, $1\\ \\mathrm{V} = 1\\ \\mathrm{J/C}$. The potential belongs to the point; the potential energy also depends on the charge. A negative charge at a point of positive potential has **negative** potential energy.

> **Watch out.** Carry the signs of both $q$ and $E_p$; a negative charge has more potential energy where the potential is lower.`,
    `电荷在电场中具有**电势能** $E_p$，它相对于选定的零点（常取无穷远处或大地）而言。电场中某点的**电势**等于电荷在该点的电势能与电荷量之比：

$$\\varphi = \\frac{E_p}{q}, \\qquad E_p = q\\varphi,$$

单位是伏特，$1\\ \\mathrm{V} = 1\\ \\mathrm{J/C}$。电势由电场中的点决定；电势能还与电荷有关。负电荷在电势为正的点，电势能为**负**。

> **注意。** $q$ 与 $E_p$ 都要带符号；负电荷在电势越低处电势能越大。`,
  ),
  generate(rng) {
    const q = Q.of(rng.cycle([2, -4, 5, -1, 3, -2, 8, -5, 1, 4]));
    const phi = Q.of(rng.pick([100, -200, 50, 400, -80, 250, -500]));
    const Ep = q.mul(nano).mul(phi);
    if (rng.pick([true, false])) {
      return quantityProblem({
        prompt: t(
          `A charge of $${signed(q, "nC")}$ at point P has an electric potential energy of $${qty(Ep, "J")}$, taking the potential energy far away as zero. What is the potential at P? Give the sign.`,
          `电荷量为 $${signed(q, "nC")}$ 的电荷在 P 点的电势能为 $${qty(Ep, "J")}$（取无穷远处电势能为零）。P 点的电势是多少？写出正负号。`,
        ),
        answer: phi,
        unit: "V",
        mistakes: [
          {
            value: phi.neg(),
            why: t("Divide with the signs: $\\varphi = \\frac{E_p}{q}$.", "要带符号相除：$\\varphi = \\frac{E_p}{q}$。"),
          },
          { value: Ep.div(q), why: t("Turn nanocoulombs into coulombs.", "要把纳库化成库仑。") },
        ],
        solution: t(
          `The potential is the potential energy per coulomb, with $q = ${show(q.mul(nano))}\\ \\mathrm{C}$:

$$\\varphi_P = \\frac{E_p}{q} = \\frac{${show(Ep)}}{${show(q.mul(nano))}} = ${qty(phi, "V")}.$$

**Check.** $q\\varphi_P = ${show(q.mul(nano))} \\times ${sgn(phi)} = ${show(Ep)}\\ \\mathrm{J}$. ✓`,
          `电势等于单位电荷量的电势能，$q = ${show(q.mul(nano))}\\ \\mathrm{C}$：

$$\\varphi_P = \\frac{E_p}{q} = \\frac{${show(Ep)}}{${show(q.mul(nano))}} = ${qty(phi, "V")}.$$

**检验。** $q\\varphi_P = ${show(q.mul(nano))} \\times ${sgn(phi)} = ${show(Ep)}\\ \\mathrm{J}$。✓`,
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `The potential at point P is $${show(phi)}\\ \\mathrm{V}$. What is the electric potential energy of a charge of $${signed(q, "nC")}$ placed there? Give the sign.`,
        `P 点的电势为 $${show(phi)}\\ \\mathrm{V}$。电荷量为 $${signed(q, "nC")}$ 的电荷放在该点，电势能是多少？写出正负号。`,
      ),
      answer: Ep,
      unit: "J",
      mistakes: [
        { value: Ep.neg(), why: t("Multiply with the signs: $E_p = q\\varphi$.", "要带符号相乘：$E_p = q\\varphi$。") },
        { value: q.mul(phi), why: t("Turn nanocoulombs into coulombs.", "要把纳库化成库仑。") },
      ],
      solution: t(
        `The potential energy is the charge times the potential:

$$E_p = q\\varphi = ${show(q.mul(nano))} \\times ${sgn(phi)} = ${qty(Ep, "J")}.$$

**Check.** ${q.sign() === phi.sign() ? "The charge and the potential have the same sign, so the energy is positive." : "The charge and the potential have opposite signs, so the energy is negative."} ✓`,
        `电势能等于电荷量乘以电势：

$$E_p = q\\varphi = ${show(q.mul(nano))} \\times ${sgn(phi)} = ${qty(Ep, "J")}.$$

**检验。** ${q.sign() === phi.sign() ? "电荷量与电势同号，电势能为正。" : "电荷量与电势异号，电势能为负。"}✓`,
      ),
    });
  },
};

const changeInEnergy: KnowledgePointDef = {
  id: "change-in-potential-energy",
  title: t("The change in potential energy", "电势能的变化"),
  explanation: t(
    `The work the field does equals the **decrease** in potential energy: $W_{AB} = E_{pA} - E_{pB}$. So when a charge moves from A to B,

$$\\Delta E_p = E_{pB} - E_{pA} = q(\\varphi_B - \\varphi_A).$$

A positive charge loses potential energy moving to lower potential; a negative charge gains it. An electron moving from $-100\\ \\mathrm{V}$ to $+200\\ \\mathrm{V}$ has $\\Delta E_p = -1.6 \\times 10^{-19} \\times 300 = -4.8 \\times 10^{-17}\\ \\mathrm{J}$: it falls in energy, towards higher potential.

> **Watch out.** The change is final minus initial, $\\varphi_B - \\varphi_A$; and positive work by the field means a **fall** in potential energy.`,
    `电场力做的功等于电势能的**减少量**：$W_{AB} = E_{pA} - E_{pB}$。所以电荷从 A 移到 B 时

$$\\Delta E_p = E_{pB} - E_{pA} = q(\\varphi_B - \\varphi_A).$$

正电荷移向低电势处，电势能减少；负电荷则电势能增加。电子从 $-100\\ \\mathrm{V}$ 移到 $+200\\ \\mathrm{V}$ 处，$\\Delta E_p = -1.6 \\times 10^{-19} \\times 300 = -4.8 \\times 10^{-17}\\ \\mathrm{J}$：它向高电势处运动，电势能减少。

> **注意。** 变化量是末减初，$\\varphi_B - \\varphi_A$；电场力做正功，电势能**减少**。`,
  ),
  generate(rng) {
    const q = Q.of(rng.cycle([3, -2, 5, -4, 1, -6, 2, -1, 4, -3]));
    const [a, b] = rng.pick([
      [200, 50],
      [-100, 300],
      [80, -40],
      [0, 150],
      [500, 100],
      [-60, -200],
      [120, 360],
    ] as const);
    const phiA = Q.of(a);
    const phiB = Q.of(b);
    const dE = q.mul(micro).mul(phiB.sub(phiA));
    return quantityProblem({
      prompt: t(
        `A charge of $${signed(q)}$ moves from point A, at a potential of $${show(phiA)}\\ \\mathrm{V}$, to point B, at $${show(phiB)}\\ \\mathrm{V}$. What is the change in its electric potential energy? Give a decrease as negative.`,
        `电荷量为 $${signed(q)}$ 的电荷从电势为 $${show(phiA)}\\ \\mathrm{V}$ 的 A 点移到电势为 $${show(phiB)}\\ \\mathrm{V}$ 的 B 点。它的电势能变化了多少？减少记为负。`,
      ),
      answer: dE,
      unit: "J",
      mistakes: [
        {
          value: dE.neg(),
          why: t(
            "The change is final minus initial: $\\Delta E_p = q(\\varphi_B - \\varphi_A)$, keeping the sign of $q$.",
            "变化量是末减初：$\\Delta E_p = q(\\varphi_B - \\varphi_A)$，并保留 $q$ 的符号。",
          ),
        },
        { value: q.mul(phiB.sub(phiA)), why: t("Turn microcoulombs into coulombs.", "要把微库化成库仑。") },
      ],
      solution: t(
        `The potential energy at a point is $q\\varphi$, so

$$\\Delta E_p = q(\\varphi_B - \\varphi_A) = ${show(q.mul(micro))} \\times (${show(phiB)} - ${sgn(phiA)}) = ${qty(dE, "J")}.$$

The potential energy ${dE.sign() > 0 ? "rises, so the field does negative work" : "falls, so the field does positive work"}.

**Check.** The field's work is $W_{AB} = qU_{AB} = ${show(q.mul(micro))} \\times ${sgn(phiA.sub(phiB))} = ${show(dE.neg())}\\ \\mathrm{J} = -\\Delta E_p$. ✓`,
        `电荷在某点的电势能为 $q\\varphi$，所以

$$\\Delta E_p = q(\\varphi_B - \\varphi_A) = ${show(q.mul(micro))} \\times (${show(phiB)} - ${sgn(phiA)}) = ${qty(dE, "J")}.$$

电势能${dE.sign() > 0 ? "增加，电场力做负功" : "减少，电场力做正功"}。

**检验。** 电场力做功 $W_{AB} = qU_{AB} = ${show(q.mul(micro))} \\times ${sgn(phiA.sub(phiB))} = ${show(dE.neg())}\\ \\mathrm{J} = -\\Delta E_p$。✓`,
      ),
    });
  },
};

/** electricPotential teaches the work done by the field, potential, potential difference and potential energy. */
export const electricPotential: TopicDef = {
  id: "electric-potential",
  title: t("Electric Potential and Potential Energy", "电势能与电势"),
  summary: t(
    "Find the work done by the field from the potential difference, the potential from the potential energy, and the change in a charge's potential energy.",
    "由电势差求电场力做的功，由电势能求电势，并求电荷电势能的变化。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-field-strength", "work-done-by-a-force"],
  encompasses: [],
  intro: t(
    `Lift a stone and it gains potential energy; let it go and gravity turns that back into motion. A charge in an electric field behaves the same way: the field's work depends only on where the charge starts and ends, so the charge has **electric potential energy**.

Divide that energy by the charge and you get a property of the place alone, its **potential**, measured in volts. A $1.5\\ \\mathrm{V}$ battery is a promise: every coulomb that passes through it gets $1.5\\ \\mathrm{J}$.

In this lesson we work with potential, potential difference and potential energy.`,
    `把石头举高，它的势能增加；松手后，重力又把势能变成动能。电荷在电场中也是这样：电场力做功只与电荷的起点和终点有关，所以电荷具有**电势能**。

电势能除以电荷量，就得到只与位置有关的量——**电势**，单位是伏特。一节 $1.5\\ \\mathrm{V}$ 的电池意味着：每通过它 1 库仑电荷，就给它 $1.5\\ \\mathrm{J}$ 的能量。

这节课学习电势、电势差和电势能。`,
  ),
  knowledgePoints: [workByTheField, potentialFromEnergy, changeInEnergy],
};

// ---------------------------------------------------------------- the uniform field and U = Ed

const potentialDifferenceInAUniformField: KnowledgePointDef = {
  id: "potential-difference-in-a-uniform-field",
  title: t("Potential difference in a uniform field", "匀强电场中的电势差"),
  explanation: t(
    `In a uniform field $E$, moving a charge $q$ a distance $d$ **along** the field, the force $qE$ does work $qEd$, which is also $qU$. So

$$U = Ed,$$

where $d$ is measured along the field. The potential falls in the direction of the field: going $5\\ \\mathrm{cm}$ along a field of $2000\\ \\mathrm{V/m}$, it drops by $2000 \\times 0.05 = 100\\ \\mathrm{V}$.

{{figure 0}}

> **Watch out.** Put $d$ in metres; $\\mathrm{N/C}$ and $\\mathrm{V/m}$ are the same unit.`,
    `在匀强电场 $E$ 中，把电荷 $q$ **沿电场方向**移动距离 $d$，电场力 $qE$ 做功 $qEd$，它也等于 $qU$。所以

$$U = Ed,$$

其中 $d$ 是沿电场方向的距离。沿电场方向电势降低：在 $2000\\ \\mathrm{V/m}$ 的电场中沿电场方向走 $5\\ \\mathrm{cm}$，电势降低 $2000 \\times 0.05 = 100\\ \\mathrm{V}$。

{{figure 0}}

> **注意。** $d$ 要用米；$\\mathrm{N/C}$ 与 $\\mathrm{V/m}$ 是同一个单位。`,
  ),
  figures: [
    {
      svg: plates({
        points: [
          { at: [0.5, 0.25], label: "A" },
          { at: [0.5, 0.75], label: "B" },
        ],
      }),
      alt: t(
        "A uniform field pointing down between a positive plate above and a negative plate below, with A above B on one field line.",
        "上板带正电、下板带负电，板间匀强电场竖直向下；A 在 B 的正上方，同在一条电场线上。",
      ),
    },
  ],
  generate(rng) {
    const E = Q.of(rng.cycle([500, 1000, 2000, 4000, 300, 5000, 800, 1500, 2500, 6000]));
    const cm = Q.parse(rng.pick(["2", "4", "5", "6", "10", "1.5", "8"]));
    const U = E.mul(cm).div(Q.of(100));
    const unit = rng.pick(["V/m", "N/C"]);
    return {
      ...quantityProblem({
        prompt: t(
          `A uniform electric field of $${qty(E, unit)}$ points from A towards B, and B lies $${qty(cm, "cm")}$ from A along a field line. What is the potential difference $U_{AB}$?`,
          `场强为 $${qty(E, unit)}$ 的匀强电场方向由 A 指向 B，B 在同一电场线上距 A $${qty(cm, "cm")}$。电势差 $U_{AB}$ 是多少？`,
        ),
        answer: U,
        unit: "V",
        mistakes: [
          { value: E.mul(cm), why: t("Put the distance in metres.", "距离要用米。") },
          { value: E.div(cm.div(Q.of(100))), why: t("Multiply the field by the distance: $U = Ed$.", "场强要乘以距离：$U = Ed$。") },
        ],
        solution: t(
          `Along a uniform field the potential falls by $E$ volts each metre. With $d = ${show(cm.div(Q.of(100)))}\\ \\mathrm{m}$,

$$U_{AB} = Ed = ${show(E)} \\times ${show(cm.div(Q.of(100)))} = ${qty(U, "V")}.$$

It is positive: A, upstream, is at the higher potential.

**Check.** $\\frac{U}{d} = \\frac{${show(U)}}{${show(cm.div(Q.of(100)))}} = ${show(E)}\\ \\mathrm{V/m}$. ✓`,
          `沿匀强电场方向，每米电势降低 $E$ 伏。$d = ${show(cm.div(Q.of(100)))}\\ \\mathrm{m}$，

$$U_{AB} = Ed = ${show(E)} \\times ${show(cm.div(Q.of(100)))} = ${qty(U, "V")}.$$

结果为正：A 在电场的上游，电势较高。

**检验。** $\\frac{U}{d} = \\frac{${show(U)}}{${show(cm.div(Q.of(100)))}} = ${show(E)}\\ \\mathrm{V/m}$。✓`,
        ),
      }),
      figure: {
        svg: plates({
          points: [
            { at: [0.5, 0.25], label: "A" },
            { at: [0.5, 0.75], label: "B" },
          ],
        }),
        alt: t(
          "A uniform field pointing down between two plates, with A above B on one field line.",
          "两板间匀强电场竖直向下，A 在 B 的正上方，同在一条电场线上。",
        ),
      },
    };
  },
};

const fieldBetweenPlates: KnowledgePointDef = {
  id: "field-between-plates",
  title: t("The field between charged plates", "平行板间的电场"),
  explanation: t(
    `Two parallel plates connected to a supply of voltage $U$ and a distance $d$ apart have a nearly uniform field between them, from the positive plate to the negative one:

$$E = \\frac{U}{d}.$$

This is why the field is also measured in **volts per metre**. Plates $2\\ \\mathrm{mm}$ apart across $100\\ \\mathrm{V}$ have $E = \\frac{100}{0.002} = 5 \\times 10^{4}\\ \\mathrm{V/m}$. A charge between them feels $F = qE$ wherever it is.

> **Watch out.** Turn millimetres into metres: the field comes out a thousand times too small otherwise.`,
    `两块平行金属板接在电压为 $U$ 的电源上，相距 $d$，板间近似为匀强电场，方向由正极板指向负极板：

$$E = \\frac{U}{d}.$$

所以场强的单位也可以写成**伏每米**。相距 $2\\ \\mathrm{mm}$、电压为 $100\\ \\mathrm{V}$ 的两板之间，$E = \\frac{100}{0.002} = 5 \\times 10^{4}\\ \\mathrm{V/m}$。电荷在板间任何位置受力都是 $F = qE$。

> **注意。** 毫米要化成米，否则场强会小一千倍。`,
  ),
  generate(rng) {
    const U = Q.of(rng.cycle([100, 200, 50, 300, 12, 600, 1000, 150, 24, 400]));
    const [dv, du] = rng.pick([
      ["2", "mm"],
      ["5", "mm"],
      ["1", "cm"],
      ["4", "mm"],
      ["2.5", "cm"],
      ["0.5", "cm"],
    ] as const);
    const d = Q.parse(dv).div(du === "mm" ? Q.of(1000) : Q.of(100));
    const E = U.div(d);
    return {
      ...quantityProblem({
        prompt: t(
          `Two parallel metal plates $${qty(Q.parse(dv), du)}$ apart are connected to a $${qty(U, "V")}$ supply. What is the field strength between them?`,
          `相距 $${qty(Q.parse(dv), du)}$ 的两块平行金属板接在 $${qty(U, "V")}$ 的电源上。板间的电场强度多大？`,
        ),
        answer: E,
        unit: "V/m",
        mistakes: [
          {
            value: U.div(Q.parse(dv)),
            why: t(`Turn ${du === "mm" ? "millimetres" : "centimetres"} into metres.`, `要把${du === "mm" ? "毫米" : "厘米"}化成米。`),
          },
          { value: U.mul(d), why: t("Divide the voltage by the distance: $E = \\frac{U}{d}$.", "电压要除以距离：$E = \\frac{U}{d}$。") },
        ],
        solution: t(
          `The field between the plates is uniform, so with $d = ${show(d)}\\ \\mathrm{m}$,

$$E = \\frac{U}{d} = \\frac{${show(U)}}{${show(d)}} = ${qty(E, "V/m")},$$

pointing from the positive plate to the negative one.

**Check.** $Ed = ${show(E)} \\times ${show(d)} = ${show(U)}\\ \\mathrm{V}$, the supply's voltage. ✓`,
          `板间是匀强电场，$d = ${show(d)}\\ \\mathrm{m}$，

$$E = \\frac{U}{d} = \\frac{${show(U)}}{${show(d)}} = ${qty(E, "V/m")},$$

方向由正极板指向负极板。

**检验。** $Ed = ${show(E)} \\times ${show(d)} = ${show(U)}\\ \\mathrm{V}$，正是电源电压。✓`,
        ),
      }),
      figure: {
        svg: plates({ gap: "d", voltage: "U" }),
        alt: t(
          "Two parallel plates, positive above and negative below, a distance d apart across a voltage U, with a uniform field pointing down between them.",
          "两块平行板，上正下负，相距 d，电压为 U，板间匀强电场竖直向下。",
        ),
      },
    };
  },
};

/** angles are angles between a displacement and the field, with their cosines as exact fractions. */
const angles = [
  { deg: 0, cos: Q.one, sin: Q.of(0) },
  { deg: 60, cos: Q.of(1, 2), sin: Q.parse("0.866") },
  { deg: 37, cos: Q.parse("0.8"), sin: Q.parse("0.6") },
  { deg: 53, cos: Q.parse("0.6"), sin: Q.parse("0.8") },
] as const;

const distanceAlongTheField: KnowledgePointDef = {
  id: "distance-along-the-field",
  title: t("Only the distance along the field counts", "沿电场方向的距离"),
  explanation: t(
    `In $U = Ed$, $d$ is the distance **along the field**. Two points a distance $s$ apart on a line at angle $\\theta$ to the field are only $s\\cos\\theta$ apart along it, so

$$U = Es\\cos\\theta.$$

Moving at right angles to the field, $\\cos 90^{\\circ} = 0$: no change in potential. With $E = 1000\\ \\mathrm{V/m}$, $s = 10\\ \\mathrm{cm}$ and $\\theta = 60^{\\circ}$, $U = 1000 \\times 0.1 \\times 0.5 = 50\\ \\mathrm{V}$.

> **Watch out.** Use the cosine of the angle **with the field**; take $\\cos 37^{\\circ} = 0.8$ and $\\cos 53^{\\circ} = 0.6$.`,
    `$U = Ed$ 中的 $d$ 是**沿电场方向**的距离。两点相距 $s$，连线与电场方向成 $\\theta$ 角，则沿电场方向只相距 $s\\cos\\theta$，所以

$$U = Es\\cos\\theta.$$

垂直于电场方向移动，$\\cos 90^{\\circ} = 0$：电势不变。$E = 1000\\ \\mathrm{V/m}$，$s = 10\\ \\mathrm{cm}$，$\\theta = 60^{\\circ}$ 时，$U = 1000 \\times 0.1 \\times 0.5 = 50\\ \\mathrm{V}$。

> **注意。** 用连线**与电场方向**夹角的余弦；取 $\\cos 37^{\\circ} = 0.8$，$\\cos 53^{\\circ} = 0.6$。`,
  ),
  generate(rng) {
    const a = rng.cycle([angles[1], angles[2], angles[3], angles[1], angles[2], angles[3], angles[0]]);
    const E = Q.of(rng.pick([500, 1000, 2000, 400, 3000, 1500]));
    const cm = Q.of(rng.pick([5, 10, 20, 4, 15, 8]));
    const s = cm.div(Q.of(100));
    const U = E.mul(s).mul(a.cos);
    const mistakes =
      a.deg === 0
        ? [{ value: E.mul(cm), why: t("Put the distance in metres.", "距离要用米。") }]
        : [
            {
              value: E.mul(s),
              why: t(
                "Only the distance along the field counts: multiply by $\\cos\\theta$.",
                "只有沿电场方向的距离才算：要乘以 $\\cos\\theta$。",
              ),
            },
            {
              value: E.mul(s).mul(a.sin),
              why: t("Use the cosine of the angle with the field, not the sine.", "要用与电场方向夹角的余弦，而不是正弦。"),
            },
          ];
    return quantityProblem({
      prompt: t(
        `In a uniform electric field of $${qty(E, "V/m")}$, points A and B are $${qty(cm, "cm")}$ apart, and the line from A to B makes an angle of $${a.deg}^{\\circ}$ with the field's direction. What is $U_{AB}$?${a.deg === 37 || a.deg === 53 ? " Take $\\sin 37^{\\circ} = 0.6$ and $\\cos 37^{\\circ} = 0.8$." : ""}`,
        `场强为 $${qty(E, "V/m")}$ 的匀强电场中，A、B 两点相距 $${qty(cm, "cm")}$，从 A 到 B 的连线与电场方向成 $${a.deg}^{\\circ}$ 角。$U_{AB}$ 是多少？${a.deg === 37 || a.deg === 53 ? "取 $\\sin 37^{\\circ} = 0.6$，$\\cos 37^{\\circ} = 0.8$。" : ""}`,
      ),
      answer: U,
      unit: "V",
      mistakes,
      solution: t(
        `Only the part of AB along the field changes the potential: $d = s\\cos ${a.deg}^{\\circ} = ${show(s)} \\times ${show(a.cos)} = ${show(s.mul(a.cos))}\\ \\mathrm{m}$. So

$$U_{AB} = Ed = ${show(E)} \\times ${show(s.mul(a.cos))} = ${qty(U, "V")}.$$

**Check.** The answer is ${a.deg === 0 ? "the full $Es$, as AB lies along the field" : `less than $Es = ${show(E.mul(s))}\\ \\mathrm{V}$, as AB slants across the field`}. ✓`,
        `只有 AB 沿电场方向的部分改变电势：$d = s\\cos ${a.deg}^{\\circ} = ${show(s)} \\times ${show(a.cos)} = ${show(s.mul(a.cos))}\\ \\mathrm{m}$。所以

$$U_{AB} = Ed = ${show(E)} \\times ${show(s.mul(a.cos))} = ${qty(U, "V")}.$$

**检验。** 结果${a.deg === 0 ? "就是 $Es$，因为 AB 沿电场方向" : `小于 $Es = ${show(E.mul(s))}\\ \\mathrm{V}$，因为 AB 斜着穿过电场`}。✓`,
      ),
    });
  },
};

/** uniformFieldAndPotentialDifference teaches U = Ed in a uniform field. */
export const uniformFieldAndPotentialDifference: TopicDef = {
  id: "uniform-field-and-potential-difference",
  title: t("Potential Difference in a Uniform Field", "电势差与电场强度的关系"),
  summary: t(
    "Use U = Ed in a uniform field: find a potential difference, the field between charged plates, and the potential difference between points not on one field line.",
    "在匀强电场中运用 U = Ed：求电势差、平行板间的场强，以及不在同一电场线上的两点间的电势差。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-potential"],
  encompasses: [{ topic: "electric-potential", weight: 0.2 }],
  intro: t(
    `Between two charged parallel plates the field is the same everywhere, and that makes it simple: walking along the field, the potential drops steadily, by $E$ volts for every metre.

$$U = Ed.$$

So a field can be measured in volts per metre as well as newtons per coulomb. A thundercloud $1\\ \\mathrm{km}$ above the ground at $10^{8}\\ \\mathrm{V}$ makes a field of $10^{5}\\ \\mathrm{V/m}$ beneath it.

In this lesson we connect field strength and potential difference.`,
    `两块带电平行板之间，各处场强都相同，这使问题变得简单：沿电场方向走，电势均匀降低，每米降低 $E$ 伏。

$$U = Ed.$$

所以场强既可以用牛每库，也可以用伏每米作单位。离地 $1\\ \\mathrm{km}$、电势为 $10^{8}\\ \\mathrm{V}$ 的雷雨云，在它下方产生 $10^{5}\\ \\mathrm{V/m}$ 的电场。

这节课学习场强与电势差的关系。`,
  ),
  knowledgePoints: [potentialDifferenceInAUniformField, fieldBetweenPlates, distanceAlongTheField],
};

// ---------------------------------------------------------------- equipotential surfaces

const equipotentialFacts: readonly Fact[] = [
  {
    q: t(
      "How much work does the electric force do on a charge moved along an equipotential surface?",
      "电荷沿等势面移动时，电场力做多少功？",
    ),
    a: t("none", "不做功"),
    wrong: [t("positive work", "做正功"), t("negative work", "做负功"), t("it depends on the charge's sign", "取决于电荷的正负")],
    why: t("Between two points of an equipotential $U = 0$, so $W = qU = 0$.", "等势面上任意两点间 $U = 0$，所以 $W = qU = 0$。"),
  },
  {
    q: t("At what angle do field lines cross equipotential surfaces?", "电场线与等势面相交成多大角度？"),
    a: t("at right angles", "垂直"),
    wrong: [t("at $45^{\\circ}$", "成 $45^{\\circ}$"), t("they run along them", "沿着等势面"), t("at any angle", "任意角度")],
    why: t(
      "Moving along an equipotential takes no work, so the force, and the field, has no part along it.",
      "沿等势面移动电荷不做功，所以电场力和场强在等势面方向上没有分量。",
    ),
  },
  {
    q: t("What shape are the equipotential surfaces of a point charge?", "点电荷的等势面是什么形状？"),
    a: t("spheres centred on the charge", "以点电荷为球心的球面"),
    wrong: [
      t("planes through the charge", "过点电荷的平面"),
      t("parallel planes", "平行平面"),
      t("cylinders round the charge", "围绕点电荷的圆柱面"),
    ],
    why: t(
      "The potential of a point charge depends only on the distance from it, so it is the same over each sphere around it.",
      "点电荷的电势只与到它的距离有关，所以在以它为球心的每个球面上都相同。",
    ),
  },
  {
    q: t("What shape are the equipotential surfaces of a uniform field?", "匀强电场的等势面是什么形状？"),
    a: t("parallel planes at right angles to the field", "垂直于电场方向的一族平行平面"),
    wrong: [t("planes parallel to the field", "平行于电场方向的平面"), t("concentric spheres", "同心球面"), t("curved surfaces", "曲面")],
    why: t(
      "The potential changes only along the field, so it is constant over each plane across it.",
      "电势只沿电场方向变化，所以在垂直于电场的每个平面上都不变。",
    ),
  },
  {
    q: t("Which way does the potential change along a field line?", "沿电场线方向，电势怎样变化？"),
    a: t("it falls", "逐渐降低"),
    wrong: [t("it rises", "逐渐升高"), t("it stays the same", "保持不变"), t("it rises and then falls", "先升高后降低")],
    why: t(
      "A positive charge moved along the field has positive work done on it, so it loses potential energy: the potential falls.",
      "沿电场方向移动正电荷，电场力做正功，电势能减少，所以电势降低。",
    ),
  },
  {
    q: t(
      "Equipotentials are drawn at equal steps of potential. Where are they closest together?",
      "等势面按相等的电势差画出。它们在哪里最密？",
    ),
    a: t("where the field is strongest", "场强最大的地方"),
    wrong: [
      t("where the field is weakest", "场强最小的地方"),
      t("where the potential is highest", "电势最高的地方"),
      t("where the potential is zero", "电势为零的地方"),
    ],
    why: t(
      "$E = \\frac{\\Delta U}{d}$: the same step of potential over a shorter distance means a stronger field.",
      "$E = \\frac{\\Delta U}{d}$：相同的电势差对应的距离越短，场强越大。",
    ),
  },
  {
    q: t("Can two equipotential surfaces of different potentials cross?", "电势不同的两个等势面能相交吗？"),
    a: t("no: a point has only one potential", "不能：一点只有一个电势"),
    wrong: [
      t("yes, where the field is zero", "能，在场强为零的地方"),
      t("yes, near a charge", "能，在电荷附近"),
      t("only in a uniform field", "只在匀强电场中能"),
    ],
    why: t("At a crossing the point would have two potentials at once.", "相交处的点就会同时有两个电势。"),
  },
  {
    q: t("What can be said of the surface of a charged conductor at rest?", "静电平衡时带电导体的表面有什么特点？"),
    a: t("it is an equipotential", "是等势面"),
    wrong: [
      t("its potential is zero", "电势为零"),
      t("the field along it is strongest", "沿表面的场强最大"),
      t("its potential is highest at the top", "顶部电势最高"),
    ],
    why: t(
      "If two points of the surface differed in potential, charge would flow between them; at rest none does.",
      "如果表面两点电势不同，电荷就会在它们之间移动；静电平衡时没有电荷移动。",
    ),
  },
  {
    q: t(
      "A charge moves from one equipotential surface to another by two different paths. How do the works done by the field compare?",
      "电荷沿两条不同路径从一个等势面移到另一个等势面。两次电场力做的功相比怎样？",
    ),
    a: t("they are equal", "相等"),
    wrong: [
      t("the longer path takes more work", "路径越长做功越多"),
      t("the straighter path takes more work", "路径越直做功越多"),
      t("one of them is zero", "其中一次为零"),
    ],
    why: t(
      "The work $W = qU$ depends only on the potential difference between start and end, not on the path.",
      "功 $W = qU$ 只取决于始末两点的电势差，与路径无关。",
    ),
  },
  {
    q: t(
      "A positive charge is released at rest between equipotential surfaces. Where does it go?",
      "正电荷在等势面之间由静止释放。它向哪里运动？",
    ),
    a: t("towards lower potential", "向电势低的地方"),
    wrong: [
      t("towards higher potential", "向电势高的地方"),
      t("along its equipotential", "沿所在的等势面"),
      t("it stays where it is", "停在原处"),
    ],
    why: t("It is pushed along the field, which points from higher to lower potential.", "它沿场强方向受力，场强方向由高电势指向低电势。"),
  },
];

const aboutEquipotentials: KnowledgePointDef = {
  id: "equipotential-facts",
  title: t("Properties of equipotential surfaces", "等势面的特点"),
  explanation: t(
    `An **equipotential surface** joins points of equal potential. Since moving a charge along one takes no work,

- field lines cross equipotentials **at right angles**, and point from higher to lower potential;
- equipotentials drawn at equal steps crowd together where the field is **strong**;
- two equipotentials of different potentials never cross;
- a point charge's equipotentials are spheres; a uniform field's are parallel planes across it;
- the surface of a charged conductor at rest is an equipotential.

> **Watch out.** Equal potential does not mean equal field: on a point charge's sphere the field has the same size but points a different way everywhere.`,
    `电场中电势相同的各点构成的面叫做**等势面**。在等势面上移动电荷不做功，所以

- 电场线与等势面**垂直**，并由电势高的等势面指向电势低的等势面；
- 按相等电势差画出的等势面，在场强**大**处密集；
- 电势不同的等势面不相交；
- 点电荷的等势面是球面；匀强电场的等势面是垂直于电场的平行平面；
- 静电平衡时带电导体的表面是等势面。

> **注意。** 电势相同不等于场强相同：点电荷的同一球面上场强大小相同，但方向处处不同。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(equipotentialFacts),
      t(
        "No work is done along an equipotential, so field lines cross it at right angles from high to low potential; the answer agrees.",
        "沿等势面移动电荷不做功，所以电场线垂直于等势面并由高电势指向低电势；答案与此相符。",
      ),
    );
  },
};

/** charged are particles with their charges in elementary charges. */
const charged = [
  { en: "an electron", zh: "电子", n: -1 },
  { en: "a proton", zh: "质子", n: 1 },
  { en: "an alpha particle", zh: "α 粒子", n: 2 },
] as const;

const workInElectronVolts: KnowledgePointDef = {
  id: "work-between-equipotentials",
  title: t("Work between equipotentials in electronvolts", "等势面间的功与电子伏特"),
  explanation: t(
    `The work the field does carrying a charge from one equipotential to another is $W = qU$, whatever the path. For particles it is handy to measure energy in **electronvolts**: the work done on one elementary charge across $1\\ \\mathrm{V}$,

$$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}.$$

Then a particle of charge $ne$ crossing from potential $\\varphi_A$ to $\\varphi_B$ has $W = n(\\varphi_A - \\varphi_B)$ electronvolts done on it. An electron ($n = -1$) going from $10\\ \\mathrm{V}$ to $40\\ \\mathrm{V}$ gains $30\\ \\mathrm{eV}$.

> **Watch out.** The electron's charge is negative: the field does positive work on it when it moves to **higher** potential.`,
    `电场力把电荷从一个等势面移到另一个等势面做的功是 $W = qU$，与路径无关。对于粒子，常用**电子伏特**作能量单位：一个元电荷经过 $1\\ \\mathrm{V}$ 电势差时电场力做的功，

$$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}.$$

于是电荷量为 $ne$ 的粒子从电势 $\\varphi_A$ 处移到 $\\varphi_B$ 处，电场力做功 $W = n(\\varphi_A - \\varphi_B)$ 电子伏。电子（$n = -1$）从 $10\\ \\mathrm{V}$ 移到 $40\\ \\mathrm{V}$，获得 $30\\ \\mathrm{eV}$ 的能量。

> **注意。** 电子带负电：它向**高**电势处运动时，电场力做正功。`,
  ),
  generate(rng) {
    const p = rng.cycle(charged);
    const [a, b] = rng.pick([
      [10, 40],
      [60, 20],
      [-20, 30],
      [100, 0],
      [0, 50],
      [-40, -10],
      [80, 30],
      [25, 75],
    ] as const);
    const W = Q.of(p.n * (a - b));
    const inJoules = rng.pick([false, false, true]);
    const answer = inJoules ? W.mul(e) : W;
    const unit = inJoules ? "J" : "eV";
    return quantityProblem({
      prompt: t(
        `Equipotential surfaces are marked $${a}\\ \\mathrm{V}$ and $${b}\\ \\mathrm{V}$. ${p.en.charAt(0).toUpperCase()}${p.en.slice(1)} moves along a curved path from a point A on the first to a point B on the second. How much work does the electric force do on it, in ${inJoules ? "joules" : "electronvolts"}? Give the sign.`,
        `两个等势面的电势分别为 $${a}\\ \\mathrm{V}$ 和 $${b}\\ \\mathrm{V}$。${p.zh}沿一条曲线从第一个等势面上的 A 点运动到第二个等势面上的 B 点。电场力对它做多少功（用${inJoules ? "焦耳" : "电子伏特"}表示）？写出正负号。`,
      ),
      answer,
      unit,
      mistakes: [
        {
          value: answer.neg(),
          why: t(
            `Keep the signs: $W = qU_{AB}$ with $q = ${p.n === -1 ? "-e" : p.n === 1 ? "e" : "2e"}$ and $U_{AB} = \\varphi_A - \\varphi_B$.`,
            `要带符号计算：$W = qU_{AB}$，其中 $q = ${p.n === -1 ? "-e" : p.n === 1 ? "e" : "2e"}$，$U_{AB} = \\varphi_A - \\varphi_B$。`,
          ),
        },
        ...(p.n === 2
          ? [{ value: answer.div(Q.of(2)), why: t("An alpha particle carries two elementary charges.", "α 粒子带两个元电荷。") }]
          : []),
      ],
      solution: t(
        `The path does not matter, only the potentials at its ends: $U_{AB} = ${a} - ${b < 0 ? `(${b})` : b} = ${a - b}\\ \\mathrm{V}$. The particle's charge is $${p.n === -1 ? "-e" : p.n === 1 ? "e" : "2e"}$, so

$$W = qU_{AB} = ${p.n} \\times ${a - b < 0 ? `(${a - b})` : a - b}\\ \\mathrm{eV} = ${show(W)}\\ \\mathrm{eV}${inJoules ? ` = ${show(W)} \\times 1.6 \\times 10^{-19}\\ \\mathrm{J} = ${qty(answer, "J")}` : ""}.$$

**Check.** ${W.sign() > 0 ? "The work is positive: the particle is pushed the way it goes, " : "The work is negative: the particle is pushed against its motion, "}${p.n > 0 ? (a > b ? "a positive charge going to lower potential" : "a positive charge going to higher potential") : a < b ? "a negative charge going to higher potential" : "a negative charge going to lower potential"}. ✓`,
        `做功与路径无关，只与始末两点的电势有关：$U_{AB} = ${a} - ${b < 0 ? `(${b})` : b} = ${a - b}\\ \\mathrm{V}$。粒子的电荷量为 $${p.n === -1 ? "-e" : p.n === 1 ? "e" : "2e"}$，所以

$$W = qU_{AB} = ${p.n} \\times ${a - b < 0 ? `(${a - b})` : a - b}\\ \\mathrm{eV} = ${show(W)}\\ \\mathrm{eV}${inJoules ? ` = ${show(W)} \\times 1.6 \\times 10^{-19}\\ \\mathrm{J} = ${qty(answer, "J")}` : ""}.$$

**检验。** ${W.sign() > 0 ? "功为正：" : "功为负："}${p.n > 0 ? (a > b ? "正电荷移向低电势处" : "正电荷移向高电势处") : a < b ? "负电荷移向高电势处" : "负电荷移向低电势处"}。✓`,
      ),
    });
  },
};

const fieldFromSpacing: KnowledgePointDef = {
  id: "field-from-equipotential-spacing",
  title: t("The field from the spacing of equipotentials", "由等势面间距求场强"),
  explanation: t(
    `In a uniform field, equipotentials drawn at equal steps $\\Delta U$ are parallel planes an equal distance $\\Delta d$ apart, measured along the field. So

$$E = \\frac{\\Delta U}{\\Delta d},$$

pointing towards the lower potentials. Equipotentials $10\\ \\mathrm{V}$ apart in steps of $2\\ \\mathrm{cm}$ mean $E = \\frac{10}{0.02} = 500\\ \\mathrm{V/m}$.

> **Watch out.** Use the step between **neighbouring** surfaces with the distance between them, or the whole difference with the whole distance; do not mix the two.`,
    `在匀强电场中，按相等电势差 $\\Delta U$ 画出的等势面是一族平行平面，沿电场方向的间距 $\\Delta d$ 相等。所以

$$E = \\frac{\\Delta U}{\\Delta d},$$

方向指向电势较低的一侧。相邻等势面电势差为 $10\\ \\mathrm{V}$、间距为 $2\\ \\mathrm{cm}$，则 $E = \\frac{10}{0.02} = 500\\ \\mathrm{V/m}$。

> **注意。** 要么用**相邻**等势面的电势差和它们的间距，要么用总电势差和总距离；不能混用。`,
  ),
  generate(rng) {
    const step = Q.of(rng.cycle([2, 5, 10, 20, 4, 15, 6, 25, 8, 30]));
    const cm = Q.parse(rng.pick(["1", "2", "0.5", "4", "2.5", "5"]));
    const top = Q.of(rng.pick([0, 10, 20, 40, 100]));
    const n = rng.pick([3, 4, 5]);
    const values = Array.from({ length: n }, (_, i) => top.add(step.mul(Q.of(n - 1 - i))));
    const E = step.div(cm.div(Q.of(100)));
    const span = cm.mul(Q.of(n - 1));
    return quantityProblem({
      prompt: t(
        `In a uniform electric field, ${n} equipotential planes with potentials $${values.map((v) => `${show(v)}\\ \\mathrm{V}`).join("$, $")}$ are drawn in order, the whole set spanning $${qty(span, "cm")}$ along the field. What is the field strength?`,
        `匀强电场中依次画出 ${n} 个等势面，电势分别为 $${values.map((v) => `${show(v)}\\ \\mathrm{V}`).join("$、$")}$，沿电场方向从第一个到最后一个共 $${qty(span, "cm")}$。场强多大？`,
      ),
      answer: E,
      unit: "V/m",
      mistakes: [
        {
          value: E.div(Q.of(n - 1)),
          why: t(
            "Use the step between neighbouring surfaces with their spacing, or the whole difference with the whole distance.",
            "要么用相邻等势面的电势差和间距，要么用总电势差和总距离。",
          ),
        },
        { value: E.div(Q.of(100)), why: t("Put the distance in metres.", "距离要用米。") },
      ],
      solution: t(
        `The potentials fall in steps of $${show(step)}\\ \\mathrm{V}$, and the ${n - 1} equal gaps make $${show(span)}\\ \\mathrm{cm}$, so each is $${show(cm)}\\ \\mathrm{cm} = ${show(cm.div(Q.of(100)))}\\ \\mathrm{m}$. Then

$$E = \\frac{\\Delta U}{\\Delta d} = \\frac{${show(step)}}{${show(cm.div(Q.of(100)))}} = ${qty(E, "V/m")},$$

pointing towards the $${show(top)}\\ \\mathrm{V}$ plane.

**Check.** Over the whole set, $\\frac{${show(step.mul(Q.of(n - 1)))}}{${show(span.div(Q.of(100)))}} = ${show(E)}\\ \\mathrm{V/m}$ too. ✓`,
        `电势每次降低 $${show(step)}\\ \\mathrm{V}$，${n - 1} 个相等的间隔共 $${show(span)}\\ \\mathrm{cm}$，每个间隔 $${show(cm)}\\ \\mathrm{cm} = ${show(cm.div(Q.of(100)))}\\ \\mathrm{m}$。所以

$$E = \\frac{\\Delta U}{\\Delta d} = \\frac{${show(step)}}{${show(cm.div(Q.of(100)))}} = ${qty(E, "V/m")},$$

方向指向 $${show(top)}\\ \\mathrm{V}$ 的等势面。

**检验。** 用总电势差和总距离，$\\frac{${show(step.mul(Q.of(n - 1)))}}{${show(span.div(Q.of(100)))}} = ${show(E)}\\ \\mathrm{V/m}$，结果相同。✓`,
      ),
    });
  },
};

/** equipotentialSurfaces teaches equipotentials, work between them in electronvolts and the field from their spacing. */
export const equipotentialSurfaces: TopicDef = {
  id: "equipotential-surfaces",
  title: t("Equipotential Surfaces", "等势面"),
  summary: t(
    "State the properties of equipotential surfaces, find the work between them in electronvolts, and find a uniform field from their spacing.",
    "说出等势面的特点，求等势面之间电场力做的功（用电子伏特），并由等势面间距求匀强电场的场强。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["uniform-field-and-potential-difference"],
  encompasses: [{ topic: "uniform-field-and-potential-difference", weight: 0.2 }],
  intro: t(
    `A contour map joins points of equal height; walk along a contour and you neither climb nor fall. **Equipotential surfaces** do the same for an electric field: they join points of equal potential, and moving a charge along one takes no work.

Like contours, they tell you about the slope: where they crowd together the field is strong, and the field lines always cross them at right angles, running downhill.

In this lesson we use equipotential surfaces.`,
    `地形图上的等高线把高度相同的点连起来；沿等高线走，既不上坡也不下坡。**等势面**对电场也是这样：它把电势相同的点连起来，沿等势面移动电荷不做功。

与等高线一样，等势面也表示"坡度"：等势面密集的地方场强大，电场线总是与等势面垂直，指向"下坡"。

这节课学习等势面。`,
  ),
  knowledgePoints: [aboutEquipotentials, workInElectronVolts, fieldFromSpacing],
};

// ---------------------------------------------------------------- capacitors

const chargeOnACapacitor: KnowledgePointDef = {
  id: "charge-on-a-capacitor",
  title: t("Capacitance, charge and voltage", "电容、电荷量与电压"),
  explanation: t(
    `A **capacitor** is two conductors close together but insulated from each other. Connected to a supply, its plates take equal and opposite charges $+Q$ and $-Q$; $Q$ is called the capacitor's charge. The charge is proportional to the voltage, and the ratio is its **capacitance**:

$$C = \\frac{Q}{U},$$

in **farads**, $1\\ \\mathrm{F} = 1\\ \\mathrm{C/V}$. A farad is huge: everyday capacitors are measured in microfarads and picofarads. A $10\\ \\mu\\mathrm{F}$ capacitor across $6\\ \\mathrm{V}$ holds $Q = 60\\ \\mu\\mathrm{C}$.

> **Watch out.** The capacitance depends on the capacitor alone, not on $Q$ or $U$: doubling the voltage doubles the charge.`,
    `两个相互靠近又彼此绝缘的导体就组成一个**电容器**。接上电源后，两极板带上等量异种电荷 $+Q$ 和 $-Q$，$Q$ 叫做电容器所带的电荷量。电荷量与电压成正比，比值叫做**电容**：

$$C = \\frac{Q}{U},$$

单位是**法拉**，$1\\ \\mathrm{F} = 1\\ \\mathrm{C/V}$。法拉是很大的单位，常用的电容器以微法、皮法计。$10\\ \\mu\\mathrm{F}$ 的电容器接在 $6\\ \\mathrm{V}$ 的电压上，带电荷量 $Q = 60\\ \\mu\\mathrm{C}$。

> **注意。** 电容只由电容器本身决定，与 $Q$、$U$ 无关：电压加倍，电荷量也加倍。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["Q", "C", "U", "Q", "C", "U", "Q"] as const);
    const C = Q.of(rng.pick([2, 5, 10, 22, 47, 100, 4, 220]));
    const U = Q.parse(rng.pick(["1.5", "3", "6", "9", "12", "24", "50"]));
    const Qc = C.mul(U);
    if (ask === "Q") {
      return quantityProblem({
        prompt: t(
          `A $${qty(C, "µF")}$ capacitor is connected across a $${qty(U, "V")}$ supply. How much charge does it hold?`,
          `把 $${qty(C, "µF")}$ 的电容器接在 $${qty(U, "V")}$ 的电源上。它带多少电荷量？`,
        ),
        answer: Qc,
        unit: "µC",
        mistakes: [
          { value: C.div(U), why: t("Multiply the capacitance by the voltage: $Q = CU$.", "电容要乘以电压：$Q = CU$。") },
          {
            value: Qc.mul(Q.of(2)),
            why: t("$Q$ is the charge on one plate; the other carries $-Q$.", "$Q$ 是一个极板所带电荷量的绝对值，另一个极板带 $-Q$。"),
          },
        ],
        solution: t(
          `From $C = \\frac{Q}{U}$,

$$Q = CU = ${show(C)}\\ \\mu\\mathrm{F} \\times ${show(U)}\\ \\mathrm{V} = ${qty(Qc, "µC")}.$$

**Check.** $\\frac{Q}{U} = \\frac{${show(Qc)}}{${show(U)}} = ${show(C)}\\ \\mu\\mathrm{F}$. ✓`,
          `由 $C = \\frac{Q}{U}$，

$$Q = CU = ${show(C)}\\ \\mu\\mathrm{F} \\times ${show(U)}\\ \\mathrm{V} = ${qty(Qc, "µC")}.$$

**检验。** $\\frac{Q}{U} = \\frac{${show(Qc)}}{${show(U)}} = ${show(C)}\\ \\mu\\mathrm{F}$。✓`,
        ),
      });
    }
    if (ask === "C") {
      return quantityProblem({
        prompt: t(
          `A capacitor holds $${qty(Qc, "µC")}$ of charge when the voltage across it is $${qty(U, "V")}$. What is its capacitance?`,
          `电容器两端电压为 $${qty(U, "V")}$ 时，带电荷量 $${qty(Qc, "µC")}$。它的电容是多少？`,
        ),
        answer: C,
        unit: "µF",
        mistakes: [
          { value: Qc.mul(U), why: t("Divide the charge by the voltage: $C = \\frac{Q}{U}$.", "电荷量要除以电压：$C = \\frac{Q}{U}$。") },
          { value: U.div(Qc), why: t("It is charge over voltage, not voltage over charge.", "是电荷量除以电压，而不是电压除以电荷量。") },
        ],
        solution: t(
          `The capacitance is the charge per volt:

$$C = \\frac{Q}{U} = \\frac{${show(Qc)}\\ \\mu\\mathrm{C}}{${show(U)}\\ \\mathrm{V}} = ${qty(C, "µF")}.$$

**Check.** $CU = ${show(C)} \\times ${show(U)} = ${show(Qc)}\\ \\mu\\mathrm{C}$. ✓`,
          `电容等于每伏电压对应的电荷量：

$$C = \\frac{Q}{U} = \\frac{${show(Qc)}\\ \\mu\\mathrm{C}}{${show(U)}\\ \\mathrm{V}} = ${qty(C, "µF")}.$$

**检验。** $CU = ${show(C)} \\times ${show(U)} = ${show(Qc)}\\ \\mu\\mathrm{C}$。✓`,
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `What voltage is needed to put $${qty(Qc, "µC")}$ of charge on a $${qty(C, "µF")}$ capacitor?`,
        `要使 $${qty(C, "µF")}$ 的电容器带 $${qty(Qc, "µC")}$ 的电荷量，需要多大电压？`,
      ),
      answer: U,
      unit: "V",
      mistakes: [
        { value: Qc.mul(C), why: t("Divide the charge by the capacitance: $U = \\frac{Q}{C}$.", "电荷量要除以电容：$U = \\frac{Q}{C}$。") },
        { value: C.div(Qc), why: t("It is charge over capacitance: $U = \\frac{Q}{C}$.", "是电荷量除以电容：$U = \\frac{Q}{C}$。") },
      ],
      solution: t(
        `From $C = \\frac{Q}{U}$,

$$U = \\frac{Q}{C} = \\frac{${show(Qc)}\\ \\mu\\mathrm{C}}{${show(C)}\\ \\mu\\mathrm{F}} = ${qty(U, "V")}.$$

**Check.** $CU = ${show(C)} \\times ${show(U)} = ${show(Qc)}\\ \\mu\\mathrm{C}$. ✓`,
        `由 $C = \\frac{Q}{U}$，

$$U = \\frac{Q}{C} = \\frac{${show(Qc)}\\ \\mu\\mathrm{C}}{${show(C)}\\ \\mu\\mathrm{F}} = ${qty(U, "V")}.$$

**检验。** $CU = ${show(C)} \\times ${show(U)} = ${show(Qc)}\\ \\mu\\mathrm{C}$。✓`,
      ),
    });
  },
};

/** plateChanges are changes to a parallel-plate capacitor, each with the factor it gives the capacitance and the gap. */
const plateChanges = [
  { en: "the plates are moved further apart", zh: "两极板间距离增大", c: -1, d: 1 },
  { en: "the plates are moved closer together", zh: "两极板间距离减小", c: 1, d: -1 },
  { en: "the plates are slid so that they overlap less", zh: "两极板错开，正对面积减小", c: -1, d: 0 },
  { en: "a slab of dielectric is slid in between the plates", zh: "在两极板间插入电介质", c: 1, d: 0 },
] as const;

const plateQuantities = [
  { key: "C", en: "the capacitance", zh: "电容" },
  { key: "Q", en: "the charge on the plates", zh: "极板所带电荷量" },
  { key: "U", en: "the voltage between the plates", zh: "两极板间电压" },
  { key: "E", en: "the field between the plates", zh: "两极板间场强" },
] as const;

const plateCases = plateChanges.flatMap((change) =>
  [true, false].flatMap((connected) => plateQuantities.map((quantity) => ({ change, connected, quantity }))),
);

const parallelPlateChanges: KnowledgePointDef = {
  id: "parallel-plate-changes",
  title: t("Changing a parallel-plate capacitor", "平行板电容器的动态分析"),
  explanation: t(
    `A parallel-plate capacitor's capacitance grows with the plates' overlap $S$ and the dielectric's $\\varepsilon_r$, and falls with their distance $d$:

$$C = \\frac{\\varepsilon_r S}{4\\pi k d}.$$

To see what else changes, first ask what stays fixed:

- **still connected to the supply**: $U$ is fixed, so $Q = CU$ follows $C$, and $E = \\frac{U}{d}$ changes only with $d$;
- **charged, then disconnected**: $Q$ is fixed, so $U = \\frac{Q}{C}$ moves opposite to $C$, and $E = \\frac{U}{d} = \\frac{4\\pi k Q}{\\varepsilon_r S}$ does not depend on $d$.

> **Watch out.** Decide first whether $U$ or $Q$ is fixed; then follow $C$ and the formulas, one step at a time.`,
    `平行板电容器的电容随两板正对面积 $S$ 和电介质的相对介电常数 $\\varepsilon_r$ 增大而增大，随两板间距离 $d$ 增大而减小：

$$C = \\frac{\\varepsilon_r S}{4\\pi k d}.$$

要判断其他量的变化，先看哪个量不变：

- **始终与电源相连**：$U$ 不变，$Q = CU$ 随 $C$ 变化，$E = \\frac{U}{d}$ 只随 $d$ 变化；
- **充电后断开电源**：$Q$ 不变，$U = \\frac{Q}{C}$ 与 $C$ 反向变化，$E = \\frac{U}{d} = \\frac{4\\pi k Q}{\\varepsilon_r S}$ 与 $d$ 无关。

> **注意。** 先判断 $U$ 不变还是 $Q$ 不变，再根据 $C$ 和公式一步一步推。`,
  ),
  generate(rng) {
    const { change, connected, quantity } = rng.cycle(plateCases);
    // Signs of the changes: +1 grows, -1 falls, 0 stays the same.
    const c = change.c;
    const q = connected ? c : 0;
    const v = connected ? 0 : -c;
    const field = connected ? -change.d : change.d === 0 ? -c : 0;
    const signOf = { C: c, Q: q, U: v, E: field }[quantity.key];
    const grows = t("it increases", "增大");
    const falls = t("it decreases", "减小");
    const same = t("it stays the same", "不变");
    const correct = signOf > 0 ? grows : signOf < 0 ? falls : same;
    const fixed = connected
      ? t("the voltage $U$ is fixed by the supply", "电压 $U$ 由电源保持不变")
      : t("the charge $Q$ has nowhere to go and is fixed", "电荷量 $Q$ 无处可去，保持不变");
    const steps = {
      C: t(
        `$C = \\frac{\\varepsilon_r S}{4\\pi k d}$ ${c > 0 ? "increases" : "decreases"}`,
        `$C = \\frac{\\varepsilon_r S}{4\\pi k d}$ ${c > 0 ? "增大" : "减小"}`,
      ),
      Q: connected
        ? t(`$C$ ${c > 0 ? "increases" : "decreases"} and $Q = CU$ with $U$ fixed`, `$C$ ${c > 0 ? "增大" : "减小"}，$U$ 不变，$Q = CU$`)
        : t("$Q$ is fixed", "$Q$ 不变"),
      U: connected
        ? t("$U$ is fixed by the supply", "$U$ 由电源保持不变")
        : t(
            `$C$ ${c > 0 ? "increases" : "decreases"} and $U = \\frac{Q}{C}$ with $Q$ fixed`,
            `$C$ ${c > 0 ? "增大" : "减小"}，$Q$ 不变，$U = \\frac{Q}{C}$`,
          ),
      E: connected
        ? t(
            `$E = \\frac{U}{d}$ with $U$ fixed${change.d === 0 ? " and $d$ unchanged" : ` and $d$ ${change.d > 0 ? "larger" : "smaller"}`}`,
            `$U$ 不变，${change.d === 0 ? "$d$ 不变" : `$d$ ${change.d > 0 ? "增大" : "减小"}`}，$E = \\frac{U}{d}$`,
          )
        : t(
            `$E = \\frac{4\\pi k Q}{\\varepsilon_r S}$ with $Q$ fixed${change.d === 0 ? `, and $\\varepsilon_r S$ ${c > 0 ? "larger" : "smaller"}` : ", which does not depend on $d$"}`,
            `$Q$ 不变，$E = \\frac{4\\pi k Q}{\\varepsilon_r S}$${change.d === 0 ? `，$\\varepsilon_r S$ ${c > 0 ? "增大" : "减小"}` : "，与 $d$ 无关"}`,
          ),
    }[quantity.key];
    return choiceProblem(rng, {
      prompt: t(
        `A parallel-plate capacitor is charged by a battery${connected ? " and left connected to it" : " and then disconnected from it"}. Then ${change.en}. What happens to ${quantity.en}?`,
        `平行板电容器由电池充电，${connected ? "并始终与电池相连" : "然后与电池断开"}。接着${change.zh}。${quantity.zh}怎样变化？`,
      ),
      correct,
      wrong: [grows, falls, same]
        .filter((x) => x !== correct)
        .map((text) => ({
          text,
          why: t("Decide first whether $U$ or $Q$ is fixed, then follow $C$.", "先判断 $U$ 不变还是 $Q$ 不变，再分析 $C$ 的变化。"),
        })),
      solution: t(
        `${connected ? "Still connected" : "Disconnected"}, ${fixed.en}. Here ${steps.en}, so ${quantity.en}: **${correct.en}**.

**Check.** ${connected ? "With $U$ fixed, $Q$ goes with $C$" : "With $Q$ fixed, $U$ goes opposite to $C$"}; the answer fits. ✓`,
        `${connected ? "与电源相连" : "断开电源后"}，${fixed["zh-CN"]}。这里${steps["zh-CN"]}，所以${quantity.zh}**${correct["zh-CN"]}**。

**检验。** ${connected ? "$U$ 不变时，$Q$ 随 $C$ 同向变化" : "$Q$ 不变时，$U$ 与 $C$ 反向变化"}；答案与此相符。✓`,
      ),
    });
  },
};

/** epsilon0 is the permittivity of free space in F/m. */
const epsilon0 = Q.parse("8.85").mul(ten(-12));

const capacitanceOfPlates: KnowledgePointDef = {
  id: "capacitance-of-parallel-plates",
  title: t("The capacitance of parallel plates", "平行板电容器的电容"),
  explanation: t(
    `Two parallel plates of overlapping area $S$ a distance $d$ apart, with a dielectric of relative permittivity $\\varepsilon_r$ between them, have capacitance

$$C = \\frac{\\varepsilon_r S}{4\\pi k d} = \\frac{\\varepsilon_0 \\varepsilon_r S}{d}, \\qquad \\varepsilon_0 = \\frac{1}{4\\pi k} = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}.$$

Air has $\\varepsilon_r \\approx 1$. Plates of $100\\ \\mathrm{cm^{2}}$, $1\\ \\mathrm{mm}$ apart in air, give $C = \\frac{8.85 \\times 10^{-12} \\times 0.01}{0.001} = 8.85 \\times 10^{-11}\\ \\mathrm{F} = 88.5\\ \\mathrm{pF}$.

> **Watch out.** $1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$ and $1\\ \\mathrm{pF} = 10^{-12}\\ \\mathrm{F}$.`,
    `两块平行板正对面积为 $S$，相距 $d$，板间电介质的相对介电常数为 $\\varepsilon_r$，电容为

$$C = \\frac{\\varepsilon_r S}{4\\pi k d} = \\frac{\\varepsilon_0 \\varepsilon_r S}{d}, \\qquad \\varepsilon_0 = \\frac{1}{4\\pi k} = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}.$$

空气的 $\\varepsilon_r \\approx 1$。面积为 $100\\ \\mathrm{cm^{2}}$ 的两板在空气中相距 $1\\ \\mathrm{mm}$，$C = \\frac{8.85 \\times 10^{-12} \\times 0.01}{0.001} = 8.85 \\times 10^{-11}\\ \\mathrm{F} = 88.5\\ \\mathrm{pF}$。

> **注意。** $1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$，$1\\ \\mathrm{pF} = 10^{-12}\\ \\mathrm{F}$。`,
  ),
  generate(rng) {
    const area = Q.of(rng.cycle([100, 200, 50, 400, 150, 300, 80, 250, 120]));
    const mm = Q.parse(rng.pick(["1", "2", "0.5", "4", "0.2"]));
    const er = rng.pick([
      { v: Q.one, en: "air", zh: "空气" },
      { v: Q.of(2), en: "a dielectric with $\\varepsilon_r = 2$", zh: "$\\varepsilon_r = 2$ 的电介质" },
      { v: Q.parse("2.5"), en: "a dielectric with $\\varepsilon_r = 2.5$", zh: "$\\varepsilon_r = 2.5$ 的电介质" },
      { v: Q.of(4), en: "glass with $\\varepsilon_r = 4$", zh: "$\\varepsilon_r = 4$ 的玻璃" },
    ]);
    const S = area.mul(ten(-4));
    const d = mm.div(Q.of(1000));
    const C = epsilon0.mul(er.v).mul(S).div(d);
    const pF = C.div(ten(-12));
    return quantityProblem({
      prompt: t(
        `A parallel-plate capacitor has plates of area $${show(area)}\\ \\mathrm{cm^{2}}$, $${qty(mm, "mm")}$ apart, with ${er.en} between them. What is its capacitance? Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}$.`,
        `平行板电容器的极板面积为 $${show(area)}\\ \\mathrm{cm^{2}}$，相距 $${qty(mm, "mm")}$，板间是${er.zh}。它的电容是多少？取 $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}$。`,
      ),
      answer: pF,
      unit: "pF",
      mistakes: [
        {
          value: pF.mul(Q.of(10000)),
          why: t(
            "Turn square centimetres into square metres: $1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$.",
            "平方厘米要化成平方米：$1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$。",
          ),
        },
        { value: pF.div(Q.of(1000)), why: t("Turn millimetres into metres.", "毫米要化成米。") },
        ...(er.v.eq(Q.one)
          ? []
          : [{ value: pF.div(er.v), why: t("Multiply by the dielectric's $\\varepsilon_r$.", "要乘以电介质的 $\\varepsilon_r$。") }]),
      ],
      solution: t(
        `In SI units $S = ${show(S)}\\ \\mathrm{m^{2}}$ and $d = ${show(d)}\\ \\mathrm{m}$, so

$$C = \\frac{\\varepsilon_0 \\varepsilon_r S}{d} = \\frac{8.85 \\times 10^{-12} \\times ${show(er.v)} \\times ${show(S)}}{${show(d)}} = ${show(C)}\\ \\mathrm{F} = ${qty(pF, "pF")}.$$

**Check.** A capacitor of everyday plates in air is tens or hundreds of picofarads, and this one ${er.v.eq(Q.one) ? "fits" : `is $${show(er.v)}$ times what it would be in air`}. ✓`,
        `用国际单位，$S = ${show(S)}\\ \\mathrm{m^{2}}$，$d = ${show(d)}\\ \\mathrm{m}$，所以

$$C = \\frac{\\varepsilon_0 \\varepsilon_r S}{d} = \\frac{8.85 \\times 10^{-12} \\times ${show(er.v)} \\times ${show(S)}}{${show(d)}} = ${show(C)}\\ \\mathrm{F} = ${qty(pF, "pF")}.$$

**检验。** 普通大小的极板在空气中电容为几十到几百皮法，${er.v.eq(Q.one) ? "这个结果相符" : `这个电容是空气中的 $${show(er.v)}$ 倍`}。✓`,
      ),
    });
  },
};

const energyInACapacitor: KnowledgePointDef = {
  id: "energy-in-a-capacitor",
  title: t("The energy stored in a capacitor", "电容器储存的能量"),
  explanation: t(
    `Charging a capacitor takes work, because each new bit of charge is pushed against the charge already there. The voltage rises steadily from $0$ to $U$ as the charge goes from $0$ to $Q$, so the average voltage is $\\frac{U}{2}$ and the energy stored is

$$E = \\frac{1}{2}QU = \\frac{1}{2}CU^{2} = \\frac{Q^{2}}{2C}.$$

A $100\\ \\mu\\mathrm{F}$ camera-flash capacitor charged to $300\\ \\mathrm{V}$ stores $\\frac{1}{2} \\times 10^{-4} \\times 300^{2} = 4.5\\ \\mathrm{J}$.

> **Watch out.** Don't forget the $\\frac{1}{2}$: $QU$ would be the energy if all the charge crossed the full voltage.`,
    `给电容器充电要做功，因为每一份新电荷都要克服已有电荷的斥力。电荷量从 $0$ 增加到 $Q$ 时，电压从 $0$ 均匀升高到 $U$，平均电压是 $\\frac{U}{2}$，所以储存的能量

$$E = \\frac{1}{2}QU = \\frac{1}{2}CU^{2} = \\frac{Q^{2}}{2C}.$$

照相机闪光灯中 $100\\ \\mu\\mathrm{F}$ 的电容器充电到 $300\\ \\mathrm{V}$，储存 $\\frac{1}{2} \\times 10^{-4} \\times 300^{2} = 4.5\\ \\mathrm{J}$ 的能量。

> **注意。** 不要漏掉 $\\frac{1}{2}$：$QU$ 是全部电荷都经过整个电压时的能量。`,
  ),
  generate(rng) {
    const C = Q.of(rng.cycle([100, 470, 1000, 10, 220, 50, 2200, 330, 4700]));
    const U = Q.of(rng.pick([6, 9, 12, 50, 100, 200, 300]));
    const Cf = C.mul(micro);
    const Ec = Cf.mul(U.pow(2)).div(Q.of(2));
    const fromCharge = rng.pick([false, true]);
    const Qc = Cf.mul(U);
    const held = Qc.cmp(ten(-3)) >= 0 ? qty(Qc.mul(Q.of(1000)), "mC") : qty(Qc.div(micro), "µC");
    return quantityProblem({
      prompt: fromCharge
        ? t(
            `A capacitor holds $${held}$ of charge with $${qty(U, "V")}$ across it. How much energy does it store?`,
            `电容器两端电压为 $${qty(U, "V")}$ 时，带电荷量 $${held}$。它储存了多少能量？`,
          )
        : t(
            `How much energy does a $${qty(C, "µF")}$ capacitor store when charged to $${qty(U, "V")}$?`,
            `$${qty(C, "µF")}$ 的电容器充电到 $${qty(U, "V")}$ 时，储存了多少能量？`,
          ),
      answer: Ec,
      unit: "J",
      mistakes: [
        {
          value: Ec.mul(Q.of(2)),
          why: t(
            "Include the $\\frac{1}{2}$: the voltage rises from zero as the capacitor charges.",
            "不要漏掉 $\\frac{1}{2}$：充电时电压是从零开始升高的。",
          ),
        },
        ...(fromCharge
          ? []
          : [
              {
                value: Cf.mul(U).div(Q.of(2)),
                why: t("Square the voltage: $E = \\frac{1}{2}CU^{2}$.", "电压要平方：$E = \\frac{1}{2}CU^{2}$。"),
              },
            ]),
        { value: Ec.div(micro), why: t("Turn microfarads or microcoulombs into SI units.", "要把微法或微库化成国际单位。") },
      ],
      solution: fromCharge
        ? t(
            `With $Q = ${show(Qc)}\\ \\mathrm{C}$,

$$E = \\frac{1}{2}QU = \\frac{1}{2} \\times ${show(Qc)} \\times ${show(U)} = ${qty(Ec, "J")}.$$

**Check.** The capacitance is $\\frac{Q}{U} = ${show(C)}\\ \\mu\\mathrm{F}$, and $\\frac{1}{2}CU^{2} = \\frac{1}{2} \\times ${show(Cf)} \\times ${show(U)}^{2} = ${show(Ec)}\\ \\mathrm{J}$. ✓`,
            `$Q = ${show(Qc)}\\ \\mathrm{C}$，

$$E = \\frac{1}{2}QU = \\frac{1}{2} \\times ${show(Qc)} \\times ${show(U)} = ${qty(Ec, "J")}.$$

**检验。** 电容 $\\frac{Q}{U} = ${show(C)}\\ \\mu\\mathrm{F}$，$\\frac{1}{2}CU^{2} = \\frac{1}{2} \\times ${show(Cf)} \\times ${show(U)}^{2} = ${show(Ec)}\\ \\mathrm{J}$。✓`,
          )
        : t(
            `With $C = ${show(Cf)}\\ \\mathrm{F}$,

$$E = \\frac{1}{2}CU^{2} = \\frac{1}{2} \\times ${show(Cf)} \\times ${show(U)}^{2} = ${qty(Ec, "J")}.$$

**Check.** The charge is $Q = CU = ${show(Qc)}\\ \\mathrm{C}$, and $\\frac{1}{2}QU = ${show(Ec)}\\ \\mathrm{J}$. ✓`,
            `$C = ${show(Cf)}\\ \\mathrm{F}$，

$$E = \\frac{1}{2}CU^{2} = \\frac{1}{2} \\times ${show(Cf)} \\times ${show(U)}^{2} = ${qty(Ec, "J")}.$$

**检验。** 电荷量 $Q = CU = ${show(Qc)}\\ \\mathrm{C}$，$\\frac{1}{2}QU = ${show(Ec)}\\ \\mathrm{J}$。✓`,
          ),
    });
  },
};

/** capacitors teaches capacitance, the parallel-plate capacitor and the energy it stores. */
export const capacitors: TopicDef = {
  id: "capacitors",
  title: t("Capacitors", "电容器"),
  summary: t(
    "Use C = Q/U, follow a parallel-plate capacitor as its plates or dielectric change, find its capacitance from its size, and find the energy it stores.",
    "运用 C = Q/U，分析平行板电容器极板或电介质变化时各量的变化，由尺寸求电容，并求电容器储存的能量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["uniform-field-and-potential-difference"],
  encompasses: [],
  intro: t(
    `Every phone, camera and computer is full of **capacitors**: two conductors facing each other across a thin insulator. Connect one to a battery and charge piles up on its plates, $+Q$ on one and $-Q$ on the other; disconnect it and the charge stays, ready to be released in an instant, as in a camera's flash.

How much charge a capacitor takes for each volt is its **capacitance**. For parallel plates it grows with their area and shrinks with their distance.

In this lesson we study capacitors.`,
    `手机、相机和电脑里到处都是**电容器**：两个导体隔着薄薄的绝缘层相对。把它接到电池上，电荷就聚集在极板上，一板带 $+Q$，另一板带 $-Q$；断开后电荷仍留在那里，可以在一瞬间释放出来，就像相机的闪光灯。

电容器每伏电压能容纳多少电荷，就是它的**电容**。平行板电容器的电容随极板面积增大而增大，随板间距离增大而减小。

这节课学习电容器。`,
  ),
  knowledgePoints: [chargeOnACapacitor, parallelPlateChanges, capacitanceOfPlates, energyInACapacitor],
};

// ---------------------------------------------------------------- motion of charged particles

/** beams are particles with their charge and mass. */
const beams = [
  { en: "an electron", zh: "电子", m: Q.parse("9.1").mul(ten(-31)), mLatex: "9.1 \\times 10^{-31}", negative: true },
  { en: "a proton", zh: "质子", m: Q.parse("1.67").mul(ten(-27)), mLatex: "1.67 \\times 10^{-27}", negative: false },
] as const;

const accelerated: KnowledgePointDef = {
  id: "accelerated-through-a-potential-difference",
  title: t("Accelerating through a potential difference", "带电粒子的加速"),
  explanation: t(
    `A charged particle released from rest and accelerated through a potential difference $U$ has work $qU$ done on it by the field. By the work–energy theorem this becomes its kinetic energy, whatever the shape of the field:

$$qU = \\frac{1}{2}mv^{2}, \\qquad v = \\sqrt{\\frac{2qU}{m}}.$$

An electron through $100\\ \\mathrm{V}$ gains $100\\ \\mathrm{eV} = 1.6 \\times 10^{-17}\\ \\mathrm{J}$ and reaches $v = \\sqrt{\\frac{2 \\times 1.6 \\times 10^{-17}}{9.1 \\times 10^{-31}}} \\approx 5.9 \\times 10^{6}\\ \\mathrm{m/s}$. Particles this light feel gravity far less than the electric force, so gravity is left out.

> **Watch out.** Take the square root at the end, and keep the $2$.`,
    `带电粒子由静止开始经电势差 $U$ 加速，电场力对它做功 $qU$。由动能定理，这些功全部转化为它的动能，与电场的形状无关：

$$qU = \\frac{1}{2}mv^{2}, \\qquad v = \\sqrt{\\frac{2qU}{m}}.$$

电子经 $100\\ \\mathrm{V}$ 加速，获得 $100\\ \\mathrm{eV} = 1.6 \\times 10^{-17}\\ \\mathrm{J}$ 的动能，速度达到 $v = \\sqrt{\\frac{2 \\times 1.6 \\times 10^{-17}}{9.1 \\times 10^{-31}}} \\approx 5.9 \\times 10^{6}\\ \\mathrm{m/s}$。这样轻的粒子受到的重力远小于电场力，所以忽略重力。

> **注意。** 最后要开平方，不要漏掉 $2$。`,
  ),
  generate(rng) {
    const p = rng.cycle([beams[0], beams[1], beams[0]]);
    const U = Q.of(rng.pick([50, 100, 200, 400, 1000, 2000, 500, 5000]));
    const Ek = e.mul(U);
    const v = root(Ek.mul(Q.of(2)).div(p.m));
    if (rng.pick([true, true, false])) {
      return quantityProblem({
        prompt: t(
          `${p.en.charAt(0).toUpperCase()}${p.en.slice(1)} starts from rest and is accelerated through a potential difference of $${qty(U, "V")}$. What speed does it reach? Take $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$ and its mass as $${p.mLatex}\\ \\mathrm{kg}$; ignore gravity.`,
          `${p.zh}由静止开始经 $${qty(U, "V")}$ 的电势差加速。它达到的速度多大？取 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$，其质量为 $${p.mLatex}\\ \\mathrm{kg}$；不计重力。`,
        ),
        answer: v,
        unit: "m/s",
        sigFigs: 2,
        mistakes: [
          {
            value: root(Ek.div(p.m)),
            why: t(
              "Keep the 2: $\\frac{1}{2}mv^{2} = qU$ gives $v^{2} = \\frac{2qU}{m}$.",
              "不要漏掉 2：由 $\\frac{1}{2}mv^{2} = qU$ 得 $v^{2} = \\frac{2qU}{m}$。",
            ),
          },
          { value: Ek.mul(Q.of(2)).div(p.m), why: t("This is $v^{2}$: take its square root.", "这是 $v^{2}$：还要开平方。") },
        ],
        solution: t(
          `The field does work $qU = 1.6 \\times 10^{-19} \\times ${show(U)} = ${show(Ek)}\\ \\mathrm{J}$, all of which becomes kinetic energy:

$$v = \\sqrt{\\frac{2qU}{m}} = \\sqrt{\\frac{2 \\times ${show(Ek)}}{${p.mLatex}}} \\approx ${qty(v, "m/s", 2)}.$$

**Check.** $\\frac{1}{2}mv^{2} \\approx \\frac{1}{2} \\times ${p.mLatex} \\times (${show(v, 3)})^{2} \\approx ${show(p.m.mul(v.pow(2)).div(Q.of(2)), 2)}\\ \\mathrm{J}$, the work done. ✓`,
          `电场力做功 $qU = 1.6 \\times 10^{-19} \\times ${show(U)} = ${show(Ek)}\\ \\mathrm{J}$，全部转化为动能：

$$v = \\sqrt{\\frac{2qU}{m}} = \\sqrt{\\frac{2 \\times ${show(Ek)}}{${p.mLatex}}} \\approx ${qty(v, "m/s", 2)}.$$

**检验。** $\\frac{1}{2}mv^{2} \\approx \\frac{1}{2} \\times ${p.mLatex} \\times (${show(v, 3)})^{2} \\approx ${show(p.m.mul(v.pow(2)).div(Q.of(2)), 2)}\\ \\mathrm{J}$，正是电场力做的功。✓`,
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `${p.en.charAt(0).toUpperCase()}${p.en.slice(1)} starts from rest and is accelerated through a potential difference of $${qty(U, "V")}$. What kinetic energy does it gain, in joules? Take $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.`,
        `${p.zh}由静止开始经 $${qty(U, "V")}$ 的电势差加速。它获得的动能是多少焦耳？取 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。`,
      ),
      answer: Ek,
      unit: "J",
      mistakes: [
        {
          value: Ek.div(Q.of(2)),
          why: t(
            "The whole work $qU$ becomes kinetic energy; there is no $\\frac{1}{2}$ here.",
            "电场力做的功 $qU$ 全部变成动能；这里没有 $\\frac{1}{2}$。",
          ),
        },
        {
          value: U,
          why: t(
            "That is the energy in electronvolts; multiply by $1.6 \\times 10^{-19}$ for joules.",
            "那是以电子伏特为单位的能量；乘以 $1.6 \\times 10^{-19}$ 才是焦耳。",
          ),
          unit: "J",
        },
      ],
      solution: t(
        `By the work–energy theorem the kinetic energy equals the field's work:

$$E_k = qU = 1.6 \\times 10^{-19} \\times ${show(U)} = ${qty(Ek, "J")},$$

that is, $${show(U)}\\ \\mathrm{eV}$.

**Check.** One elementary charge through $1\\ \\mathrm{V}$ gains $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$; through $${show(U)}\\ \\mathrm{V}$, $${show(U)}$ times that. ✓`,
        `由动能定理，动能等于电场力做的功：

$$E_k = qU = 1.6 \\times 10^{-19} \\times ${show(U)} = ${qty(Ek, "J")},$$

即 $${show(U)}\\ \\mathrm{eV}$。

**检验。** 一个元电荷经过 $1\\ \\mathrm{V}$ 获得 $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$；经过 $${show(U)}\\ \\mathrm{V}$，就是它的 $${show(U)}$ 倍。✓`,
      ),
    });
  },
};

/** deflections are electron and proton beams entering plates, with numbers that keep them between the plates. */
const deflections = [
  { p: 0, v: "2", ve: 7, L: 5, d: 1, U: 80 },
  { p: 0, v: "3", ve: 7, L: 6, d: 2, U: 200 },
  { p: 0, v: "4", ve: 7, L: 8, d: 2, U: 150 },
  { p: 0, v: "1", ve: 7, L: 4, d: 1, U: 20 },
  { p: 0, v: "2.5", ve: 7, L: 5, d: 1.5, U: 120 },
  { p: 1, v: "4", ve: 5, L: 5, d: 2, U: 100 },
  { p: 1, v: "2", ve: 5, L: 4, d: 2, U: 50 },
  { p: 1, v: "1", ve: 6, L: 10, d: 2, U: 300 },
  { p: 0, v: "5", ve: 7, L: 10, d: 2, U: 250 },
  { p: 1, v: "5", ve: 5, L: 6, d: 3, U: 300 },
  { p: 0, v: "1.5", ve: 7, L: 3, d: 1, U: 40 },
] as const;

const deflectionCase = (s: (typeof deflections)[number]) => {
  const p = beams[s.p] as (typeof beams)[number];
  const v0 = Q.parse(s.v).mul(ten(s.ve));
  const L = Q.of(s.L).div(Q.of(100));
  const d = Q.parse(String(s.d)).div(Q.of(100));
  const U = Q.of(s.U);
  const a = e.mul(U).div(p.m.mul(d));
  const time = L.div(v0);
  const y = a.mul(time.pow(2)).div(Q.of(2));
  return { p, v0, L, d, U, a, time, y };
};

const deflectionFigure = (upperPositive: boolean, negative: boolean) => ({
  svg: deflection({ down: negative !== upperPositive, upperPositive, speed: "v₀", length: "L", gap: "d", offset: "y" }),
  alt: t(
    `A charged particle enters midway between two parallel plates, moving parallel to them at v₀; the plates have length L and are d apart, and the particle's path curves towards the ${negative !== upperPositive ? "lower" : "upper"} plate, leaving it displaced sideways by y.`,
    `带电粒子以速度 v₀ 沿中线平行于极板射入两平行板之间；极板长 L，间距 d，粒子的轨迹向${negative !== upperPositive ? "下" : "上"}极板弯曲，射出时偏离 y。`,
  ),
});

const timeBetweenPlates: KnowledgePointDef = {
  id: "time-and-acceleration-between-plates",
  title: t("Time and acceleration between deflecting plates", "偏转电场中的时间与加速度"),
  explanation: t(
    `A particle entering a uniform field between plates **at right angles to the field**, with speed $v_0$, moves like a ball thrown horizontally:

- **along the plates** there is no force, so it keeps $v_0$ and crosses plates of length $L$ in $t = \\frac{L}{v_0}$;
- **across the plates** the force $qE = \\frac{qU}{d}$ gives it a steady acceleration $a = \\frac{qU}{md}$ from rest.

{{figure 0}}

> **Watch out.** The field does not slow the particle along the plates: the time depends only on $L$ and $v_0$.`,
    `粒子以速度 $v_0$ **垂直于电场方向**射入两板间的匀强电场，它的运动与平抛运动相似：

- **沿极板方向**不受力，保持 $v_0$ 匀速运动，穿过长为 $L$ 的极板用时 $t = \\frac{L}{v_0}$；
- **垂直于极板方向**受力 $qE = \\frac{qU}{d}$，从零开始做匀加速运动，加速度 $a = \\frac{qU}{md}$。

{{figure 0}}

> **注意。** 电场不会使粒子沿极板方向减速：时间只取决于 $L$ 和 $v_0$。`,
  ),
  figures: [deflectionFigure(true, true)],
  generate(rng) {
    const s = rng.cycle(deflections);
    const c = deflectionCase(s);
    const upperPositive = rng.pick([true, false]);
    if (rng.pick([true, false])) {
      return {
        ...quantityProblem({
          prompt: t(
            `${c.p.en.charAt(0).toUpperCase()}${c.p.en.slice(1)} enters the space between two parallel plates $${s.L}\\ \\mathrm{cm}$ long, moving parallel to them at $${show(c.v0)}\\ \\mathrm{m/s}$. The plates are $${s.d}\\ \\mathrm{cm}$ apart with $${s.U}\\ \\mathrm{V}$ across them. How long is it between the plates?`,
            `${c.p.zh}以 $${show(c.v0)}\\ \\mathrm{m/s}$ 的速度平行于极板射入两块长 $${s.L}\\ \\mathrm{cm}$ 的平行板之间。两板相距 $${s.d}\\ \\mathrm{cm}$，电压为 $${s.U}\\ \\mathrm{V}$。它在两板间运动多长时间？`,
          ),
          answer: c.time,
          unit: "s",
          mistakes: [
            { value: c.time.mul(Q.of(100)), why: t("Put the length in metres.", "长度要用米。") },
            {
              value: c.L.mul(c.v0),
              why: t("Divide the length by the speed: $t = \\frac{L}{v_0}$.", "长度要除以速度：$t = \\frac{L}{v_0}$。"),
            },
          ],
          solution: t(
            `Along the plates there is no force, so the speed stays $v_0$; the voltage plays no part. With $L = ${show(c.L)}\\ \\mathrm{m}$,

$$t = \\frac{L}{v_0} = \\frac{${show(c.L)}}{${show(c.v0)}} = ${qty(c.time, "s")}.$$

**Check.** $v_0 t = ${show(c.v0)} \\times ${show(c.time)} = ${show(c.L)}\\ \\mathrm{m}$, the plates' length. ✓`,
            `沿极板方向不受力，速度保持 $v_0$；电压与此无关。$L = ${show(c.L)}\\ \\mathrm{m}$，

$$t = \\frac{L}{v_0} = \\frac{${show(c.L)}}{${show(c.v0)}} = ${qty(c.time, "s")}.$$

**检验。** $v_0 t = ${show(c.v0)} \\times ${show(c.time)} = ${show(c.L)}\\ \\mathrm{m}$，正是极板长度。✓`,
          ),
        }),
        figure: deflectionFigure(upperPositive, c.p.negative),
      };
    }
    return {
      ...quantityProblem({
        prompt: t(
          `${c.p.en.charAt(0).toUpperCase()}${c.p.en.slice(1)} moves between two parallel plates $${s.d}\\ \\mathrm{cm}$ apart with $${s.U}\\ \\mathrm{V}$ across them. What is the size of its acceleration? Take $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$ and its mass as $${c.p.mLatex}\\ \\mathrm{kg}$; ignore gravity.`,
          `${c.p.zh}在相距 $${s.d}\\ \\mathrm{cm}$、电压为 $${s.U}\\ \\mathrm{V}$ 的两平行板间运动。它的加速度多大？取 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$，其质量为 $${c.p.mLatex}\\ \\mathrm{kg}$；不计重力。`,
        ),
        answer: c.a,
        unit: "m/s^2",
        mistakes: [
          { value: c.a.div(Q.of(100)), why: t("Put the distance between the plates in metres.", "板间距离要用米。") },
          {
            value: e.mul(c.U).div(c.p.m),
            why: t("The field is $E = \\frac{U}{d}$: divide by $d$ as well.", "场强 $E = \\frac{U}{d}$：还要除以 $d$。"),
          },
        ],
        solution: t(
          `The field between the plates is $E = \\frac{U}{d} = \\frac{${s.U}}{${show(c.d)}} = ${show(c.U.div(c.d))}\\ \\mathrm{V/m}$, so the force is $eE$ and

$$a = \\frac{eE}{m} = \\frac{1.6 \\times 10^{-19} \\times ${show(c.U.div(c.d))}}{${c.p.mLatex}} \\approx ${qty(c.a, "m/s^2", 3)},$$

pointing towards the ${c.p.negative ? "positive" : "negative"} plate.

**Check.** $ma \\approx ${show(c.p.m.mul(c.a), 3)}\\ \\mathrm{N} = eE$. ✓`,
          `板间场强 $E = \\frac{U}{d} = \\frac{${s.U}}{${show(c.d)}} = ${show(c.U.div(c.d))}\\ \\mathrm{V/m}$，受力 $eE$，所以

$$a = \\frac{eE}{m} = \\frac{1.6 \\times 10^{-19} \\times ${show(c.U.div(c.d))}}{${c.p.mLatex}} \\approx ${qty(c.a, "m/s^2", 3)},$$

方向指向${c.p.negative ? "正" : "负"}极板。

**检验。** $ma \\approx ${show(c.p.m.mul(c.a), 3)}\\ \\mathrm{N} = eE$。✓`,
        ),
      }),
      figure: deflectionFigure(upperPositive, c.p.negative),
    };
  },
};

const sidewaysDisplacement: KnowledgePointDef = {
  id: "sideways-displacement",
  title: t("The sideways displacement between the plates", "偏转电场中的侧移"),
  explanation: t(
    `Putting the two motions together, a particle that crosses plates of length $L$ in $t = \\frac{L}{v_0}$ with sideways acceleration $a = \\frac{qU}{md}$ leaves them displaced sideways by

$$y = \\frac{1}{2}at^{2} = \\frac{qUL^{2}}{2mdv_0^{2}},$$

bent towards the plate of opposite sign. This is how an old television tube or an oscilloscope steered its beam of electrons: the bigger the voltage, the bigger the deflection.

> **Watch out.** Square both $t$ and the $L$ and $v_0$ inside it; and $y$ must come out less than $\\frac{d}{2}$, or the particle hits a plate.`,
    `把两个方向的运动合起来：粒子以 $t = \\frac{L}{v_0}$ 穿过长为 $L$ 的极板，侧向加速度为 $a = \\frac{qU}{md}$，射出时侧向位移为

$$y = \\frac{1}{2}at^{2} = \\frac{qUL^{2}}{2mdv_0^{2}},$$

偏向与它异号的极板。老式电视机的显像管和示波器就是这样控制电子束的：电压越大，偏转越大。

> **注意。** $t$ 要平方，其中的 $L$ 和 $v_0$ 也都平方；$y$ 必须小于 $\\frac{d}{2}$，否则粒子会打到极板上。`,
  ),
  generate(rng) {
    const s = rng.cycle([...deflections].reverse());
    const c = deflectionCase(s);
    const upperPositive = rng.pick([true, false]);
    const mm = c.y.mul(Q.of(1000));
    return {
      ...quantityProblem({
        prompt: t(
          `${c.p.en.charAt(0).toUpperCase()}${c.p.en.slice(1)} enters midway between two parallel plates, moving parallel to them at $${show(c.v0)}\\ \\mathrm{m/s}$. The plates are $${s.L}\\ \\mathrm{cm}$ long and $${s.d}\\ \\mathrm{cm}$ apart, with $${s.U}\\ \\mathrm{V}$ across them. How far sideways has it moved when it leaves the plates? Take $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$ and its mass as $${c.p.mLatex}\\ \\mathrm{kg}$; ignore gravity.`,
          `${c.p.zh}以 $${show(c.v0)}\\ \\mathrm{m/s}$ 的速度沿中线平行于极板射入两平行板之间。极板长 $${s.L}\\ \\mathrm{cm}$，相距 $${s.d}\\ \\mathrm{cm}$，电压为 $${s.U}\\ \\mathrm{V}$。它离开极板时侧向移动了多远？取 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$，其质量为 $${c.p.mLatex}\\ \\mathrm{kg}$；不计重力。`,
        ),
        answer: mm,
        unit: "mm",
        sigFigs: 2,
        mistakes: [
          {
            value: mm.mul(Q.of(2)),
            why: t("Include the $\\frac{1}{2}$: $y = \\frac{1}{2}at^{2}$.", "不要漏掉 $\\frac{1}{2}$：$y = \\frac{1}{2}at^{2}$。"),
          },
          { value: mm.mul(c.v0).div(c.L), why: t("Square the time: $y = \\frac{1}{2}at^{2}$.", "时间要平方：$y = \\frac{1}{2}at^{2}$。") },
        ],
        solution: t(
          `It crosses the plates in $t = \\frac{L}{v_0} = \\frac{${show(c.L)}}{${show(c.v0)}} = ${show(c.time)}\\ \\mathrm{s}$, while the field gives it a sideways acceleration $a = \\frac{eU}{md} \\approx ${show(c.a, 3)}\\ \\mathrm{m/s^2}$. So

$$y = \\frac{1}{2}at^{2} \\approx \\frac{1}{2} \\times ${show(c.a, 3)} \\times (${show(c.time)})^{2} \\approx ${show(c.y, 2)}\\ \\mathrm{m} \\approx ${qty(mm, "mm", 2)},$$

towards the ${c.p.negative ? "positive" : "negative"} plate.

**Check.** $y$ is less than half the gap, $${show(Q.parse(String(s.d)).mul(Q.of(5)))}\\ \\mathrm{mm}$, so the particle does get out. ✓`,
          `它穿过极板用时 $t = \\frac{L}{v_0} = \\frac{${show(c.L)}}{${show(c.v0)}} = ${show(c.time)}\\ \\mathrm{s}$，其间电场使它获得侧向加速度 $a = \\frac{eU}{md} \\approx ${show(c.a, 3)}\\ \\mathrm{m/s^2}$。所以

$$y = \\frac{1}{2}at^{2} \\approx \\frac{1}{2} \\times ${show(c.a, 3)} \\times (${show(c.time)})^{2} \\approx ${show(c.y, 2)}\\ \\mathrm{m} \\approx ${qty(mm, "mm", 2)},$$

偏向${c.p.negative ? "正" : "负"}极板。

**检验。** $y$ 小于板间距离的一半 $${show(Q.parse(String(s.d)).mul(Q.of(5)))}\\ \\mathrm{mm}$，所以粒子能够射出。✓`,
        ),
      }),
      figure: deflectionFigure(upperPositive, c.p.negative),
    };
  },
};

/** motionOfChargedParticles teaches acceleration through a potential difference and deflection between plates. */
export const motionOfChargedParticles: TopicDef = {
  id: "motion-of-charged-particles",
  title: t("Charged Particles in Electric Fields", "带电粒子在电场中的运动"),
  summary: t(
    "Find the speed of a particle accelerated through a potential difference, and the time, acceleration and sideways displacement of a particle deflected between plates.",
    "求带电粒子经电势差加速后的速度，以及在偏转电场中运动的时间、加速度和侧移。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["uniform-field-and-potential-difference", "work-energy-theorem", "horizontal-launch"],
  encompasses: [
    { topic: "horizontal-launch", weight: 0.2 },
    { topic: "work-energy-theorem", weight: 0.1 },
  ],
  intro: t(
    `An electron gun heats a wire until electrons boil off it, then accelerates them through a few thousand volts; between a pair of plates a second voltage bends the beam sideways. Old television tubes and oscilloscopes drew their pictures this way, and particle accelerators still work on the same ideas.

Speeding up is energy: the field's work $qU$ becomes kinetic energy. Bending is like throwing a ball: steady speed along the plates, steady acceleration across them.

In this lesson we follow charged particles through electric fields.`,
    `电子枪把灯丝加热，使电子逸出，再用几千伏的电压使它们加速；在一对偏转板之间，另一个电压使电子束向侧面偏转。老式电视机的显像管和示波器就是这样画出图像的，粒子加速器至今仍基于同样的原理。

加速是能量问题：电场力做的功 $qU$ 变成动能。偏转则像平抛运动：沿极板方向匀速，垂直于极板方向匀加速。

这节课研究带电粒子在电场中的运动。`,
  ),
  knowledgePoints: [accelerated, timeBetweenPlates, sidewaysDisplacement],
};
