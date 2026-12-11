import type { KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { qty, quantityProblem, show } from "@ga/subject-physics";

// Electromagnetism: electrostatic energy, forces on conductors, spheres in a uniform field, magnetic dipoles.

/** ten is a power of ten as an exact Q. */
const ten = (n: number) => Q.of(10).pow(n);
/** sci reads a floating-point result as an exact Q to ten significant figures. */
function sci(x: number): Q {
  const [m = "0", ex = "0"] = x.toExponential(9).split("e");
  return Q.parse(m).mul(ten(Number(ex)));
}
/** s writes a floating-point value as LaTeX to three significant figures. */
const s = (x: number, d = 3) => show(sci(x), d);
/** sq writes a floating-point value with its unit as LaTeX to three significant figures. */
const sq = (x: number, unit: string, d = 3) => qty(sci(x), unit, d);

/** k is Coulomb's constant in N·m²/C² and eps0 the permittivity of free space in F/m. */
const k = 8.99e9;
const eps0 = 8.85e-12;
const kTex = "k = 8.99 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}";
const eps0Tex = "\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}";

/** Mistake is a wrong value a typical slip gives, with why. */
interface Mistake {
  readonly value: Q;
  readonly why: Text;
}
/** slip builds a Mistake from a floating-point value. */
const slip = (x: number, why: Text): Mistake => ({ value: sci(x), why });

/** ask builds a quantity problem from a floating-point answer, dropping mistakes that equal it. */
function ask(prompt: Text, answer: number, unit: string, mistakes: readonly Mistake[], solution: Text): Problem {
  const a = sci(answer);
  const kept = mistakes.filter((m) => !m.value.isZero() && !m.value.eq(a));
  return quantityProblem({ prompt, answer: a, unit, mistakes: kept, solution });
}

/** rad turns degrees into radians. */
const rad = (deg: number) => (deg * Math.PI) / 180;

// The energy of charge distributions

const pairsCases: readonly (readonly [number, number, number, number])[] = [
  [2, 3, 4, 10],
  [5, -2, 1, 5],
  [1, 1, 1, 3],
  [4, -4, 2, 8],
  [3, 3, -3, 6],
  [-2, -5, 6, 4],
  [6, 1, 2, 12],
  [2, -1, -1, 2],
  [8, 4, -2, 20],
  [1, 2, 3, 1],
  [-3, 5, 5, 15],
  [7, -3, 2, 9],
];

const pairsKP: KnowledgePointDef = {
  id: "energy-of-point-charges",
  title: t("The energy of a set of point charges", "点电荷系的能量"),
  explanation: t(
    `The work needed to assemble a set of point charges, bringing each in from infinity in turn, is the sum over **pairs**:

$$W = k\\sum_{i<j}\\frac{q_iq_j}{r_{ij}} = \\frac{1}{2}\\sum_i q_iV(\\vec r_i),$$

where $V(\\vec r_i)$ is the potential at charge $i$ due to all the others. Each pair is counted once; the $\\frac{1}{2}$ in the second form undoes the double counting of the sum over all $i$. Like charges give positive terms (work must be done to push them together), unlike charges negative ones.

> **Watch out.** Count each pair once: three charges have three pairs, not six.`,
    `把一组点电荷依次从无穷远处移来组装起来，所需的功是对**电荷对**求和：

$$W = k\\sum_{i<j}\\frac{q_iq_j}{r_{ij}} = \\frac{1}{2}\\sum_i q_iV(\\vec r_i),$$

其中 $V(\\vec r_i)$ 是其余电荷在电荷 $i$ 处的电势。每一对只计一次；第二种写法中的 $\\frac{1}{2}$ 抵消了对所有 $i$ 求和时的重复计数。同号电荷给出正项（把它们推近要做功），异号电荷给出负项。

> **注意。** 每一对只计一次：三个电荷有三对，不是六对。`,
  ),
  generate(rng) {
    const [q1, q2, q3, a] = rng.cycle(pairsCases);
    const sum = q1 * q2 + q1 * q3 + q2 * q3;
    const W = (k * sum * 1e-18) / (a / 100);
    const Wu = W * 1e6;
    return ask(
      t(
        `Point charges of $${q1}$, $${q2}$ and $${q3}\\ \\mathrm{nC}$ are brought from far apart to the corners of an equilateral triangle of side $${a}\\ \\mathrm{cm}$. How much work does this take, in µJ? (${kTex}.)`,
        `把 $${q1}$、$${q2}$ 和 $${q3}\\ \\mathrm{nC}$ 的点电荷从相距很远处移到边长为 $${a}\\ \\mathrm{cm}$ 的正三角形的三个顶点上。需要做多少功（µJ）？（${kTex}。）`,
      ),
      Wu,
      "µJ",
      [
        slip(2 * Wu, t("Each pair counts once, not twice.", "每一对只计一次，而不是两次。")),
        slip(
          (k * (Math.abs(q1 * q2) + Math.abs(q1 * q3) + Math.abs(q2 * q3)) * 1e-18 * 1e6) / (a / 100),
          t("Keep the signs: a pair of unlike charges gives negative energy.", "保留符号：异号电荷对的能量为负。"),
        ),
      ],
      t(
        `All three distances are $a = ${a / 100}\\ \\mathrm{m}$, so

$$W = \\frac{k}{a}(q_1q_2 + q_1q_3 + q_2q_3) = \\frac{8.99 \\times 10^{9}}{${a / 100}} \\times (${sum}) \\times 10^{-18} \\approx ${sq(Wu, "µJ")}.$$

**Check.** The bracket $${q1 * q2} + ${q1 * q3} + ${q2 * q3} = ${sum}$ has three terms, one per pair. ✓`,
        `三个距离都是 $a = ${a / 100}\\ \\mathrm{m}$，所以

$$W = \\frac{k}{a}(q_1q_2 + q_1q_3 + q_2q_3) = \\frac{8.99 \\times 10^{9}}{${a / 100}} \\times (${sum}) \\times 10^{-18} \\approx ${sq(Wu, "µJ")}.$$

**检验。** 括号 $${q1 * q2} + ${q1 * q3} + ${q2 * q3} = ${sum}$ 有三项，每对一项。✓`,
      ),
    );
  },
};

const sphereEnergyCases: readonly (readonly [number, number, "shell" | "ball"])[] = [
  [10, 5, "shell"],
  [20, 10, "ball"],
  [5, 2, "ball"],
  [30, 15, "shell"],
  [8, 4, "shell"],
  [50, 20, "ball"],
  [12, 3, "shell"],
  [40, 8, "ball"],
  [15, 6, "shell"],
  [25, 12, "ball"],
  [6, 1, "shell"],
  [18, 9, "ball"],
];

const sphereEnergyKP: KnowledgePointDef = {
  id: "energy-of-a-charged-sphere-or-shell",
  title: t("The energy of a charged shell and ball", "带电球壳与带电球体的能量"),
  explanation: t(
    `For a continuous distribution, $W = \\frac{1}{2}\\int \\rho V\\,\\mathrm{d}\\tau = \\frac{\\varepsilon_0}{2}\\int E^2\\,\\mathrm{d}\\tau$ over all space.

- A **shell** of charge $Q$ and radius $R$ has no field inside and $E = \\frac{kQ}{r^2}$ outside, so $W = \\frac{kQ^2}{2R}$.
- A **uniformly charged ball** also has a field inside, $E = \\frac{kQr}{R^3}$, which adds $\\frac{kQ^2}{10R}$: in all, $W = \\frac{3kQ^2}{5R}$.

> **Watch out.** The ball stores more than the shell: its charge is packed closer together, and the field inside it holds energy too.`,
    `对连续分布，$W = \\frac{1}{2}\\int \\rho V\\,\\mathrm{d}\\tau = \\frac{\\varepsilon_0}{2}\\int E^2\\,\\mathrm{d}\\tau$，积分遍及全空间。

- 电荷为 $Q$、半径为 $R$ 的**球壳**内部无场，外部 $E = \\frac{kQ}{r^2}$，所以 $W = \\frac{kQ^2}{2R}$。
- **均匀带电球体**内部也有场 $E = \\frac{kQr}{R^3}$，它再贡献 $\\frac{kQ^2}{10R}$：总共 $W = \\frac{3kQ^2}{5R}$。

> **注意。** 球体储存的能量比球壳多：它的电荷挤得更近，内部的场也储存能量。`,
  ),
  generate(rng) {
    const [Qn, Rcm, kind] = rng.cycle(sphereEnergyCases);
    const Q2 = (Qn * 1e-9) ** 2;
    const R = Rcm / 100;
    const shell = (k * Q2) / (2 * R);
    const ball = (3 * k * Q2) / (5 * R);
    const W = (kind === "shell" ? shell : ball) * 1e6;
    const body =
      kind === "shell"
        ? t("a thin spherical shell", "一个薄球壳")
        : t("a ball charged uniformly through its volume", "一个体电荷均匀分布的球体");
    return ask(
      t(
        `A charge of $${Qn}\\ \\mathrm{nC}$ is spread over ${body.en} of radius $${Rcm}\\ \\mathrm{cm}$. How much energy is stored in its field, in µJ? (${kTex}.)`,
        `$${Qn}\\ \\mathrm{nC}$ 的电荷分布在半径为 $${Rcm}\\ \\mathrm{cm}$ 的${body["zh-CN"]}上。它的场中储存了多少能量（µJ）？（${kTex}。）`,
      ),
      W,
      "µJ",
      [
        slip(
          ((k * Q2) / R) * 1e6,
          t(
            "The energy has a factor less than one: $\\frac{1}{2}$ for a shell, $\\frac{3}{5}$ for a ball.",
            "能量有一个小于 1 的系数：球壳为 $\\frac{1}{2}$，球体为 $\\frac{3}{5}$。",
          ),
        ),
        slip(
          (kind === "shell" ? ball : shell) * 1e6,
          t(
            kind === "shell"
              ? "A shell has no field inside: $W = \\frac{kQ^2}{2R}$."
              : "A ball has a field inside too: $W = \\frac{3kQ^2}{5R}$.",
            kind === "shell" ? "球壳内部无场：$W = \\frac{kQ^2}{2R}$。" : "球体内部也有场：$W = \\frac{3kQ^2}{5R}$。",
          ),
        ),
      ],
      t(
        `${kind === "shell" ? "For a shell, $W = \\frac{kQ^2}{2R}$" : "For a uniform ball, $W = \\frac{3kQ^2}{5R}$"}:

$$W = ${kind === "shell" ? "\\frac{1}{2}" : "\\frac{3}{5}"} \\times \\frac{8.99 \\times 10^{9} \\times (${Qn} \\times 10^{-9})^2}{${R}} \\approx ${sq(W, "µJ")}.$$

**Check.** The ball and the shell differ by the field inside, $\\frac{kQ^2}{10R} = ${s(((k * Q2) / (10 * R)) * 1e6)}\\ \\mathrm{\\mu J}$. ✓`,
        `${kind === "shell" ? "球壳的 $W = \\frac{kQ^2}{2R}$" : "均匀球体的 $W = \\frac{3kQ^2}{5R}$"}：

$$W = ${kind === "shell" ? "\\frac{1}{2}" : "\\frac{3}{5}"} \\times \\frac{8.99 \\times 10^{9} \\times (${Qn} \\times 10^{-9})^2}{${R}} \\approx ${sq(W, "µJ")}.$$

**检验。** 球体与球壳之差是内部场的能量 $\\frac{kQ^2}{10R} = ${s(((k * Q2) / (10 * R)) * 1e6)}\\ \\mathrm{\\mu J}$。✓`,
      ),
    );
  },
};

const bringCases: readonly (readonly [number, number, number, number, number])[] = [
  [2, 10, 5, -5, 10],
  [1, 20, 10, 10, 5],
  [-3, 4, 4, 8, 6],
  [5, -6, 3, 2, 12],
  [2, 15, 5, -10, 10],
  [-1, 8, 2, -4, 4],
  [4, 3, 6, 9, 3],
  [3, -12, 8, 6, 4],
  [1, 30, 15, -20, 20],
  [-2, -5, 5, 10, 8],
  [6, 2, 1, 4, 2],
  [2, 9, 3, -6, 6],
];

const bringKP: KnowledgePointDef = {
  id: "work-to-bring-in-a-charge",
  title: t("Work to bring in one more charge", "再移来一个电荷所做的功"),
  explanation: t(
    `Bringing a charge $q$ slowly from infinity to a point $P$ near fixed charges takes work

$$W = qV(P), \\qquad V(P) = k\\sum_i \\frac{Q_i}{r_i},$$

the potential at $P$ due to the charges already there. Potentials add as numbers, with their signs; no vectors are needed. The work is negative when the charges already there attract $q$ on balance.

> **Watch out.** Use the distances from $P$ to each fixed charge, not the distance between the fixed charges.`,
    `把电荷 $q$ 从无穷远处缓慢移到固定电荷附近的点 $P$，所需的功为

$$W = qV(P), \\qquad V(P) = k\\sum_i \\frac{Q_i}{r_i},$$

即已有电荷在 $P$ 点的电势。电势作为带符号的数相加，不需要矢量。若已有电荷总体上吸引 $q$，功为负。

> **注意。** 用 $P$ 到各固定电荷的距离，而不是固定电荷之间的距离。`,
  ),
  generate(rng) {
    const [q, Q1, r1, Q2, r2] = rng.cycle(bringCases);
    const V = k * 1e-9 * (Q1 / (r1 / 100) + Q2 / (r2 / 100));
    const W = q * 1e-9 * V * 1e6;
    return ask(
      t(
        `Fixed charges of $${Q1}\\ \\mathrm{nC}$ and $${Q2}\\ \\mathrm{nC}$ are $${r1}\\ \\mathrm{cm}$ and $${r2}\\ \\mathrm{cm}$ from a point $P$. How much work, in µJ, does it take to bring a charge of $${q}\\ \\mathrm{nC}$ slowly from far away to $P$? (${kTex}.)`,
        `固定电荷 $${Q1}\\ \\mathrm{nC}$ 和 $${Q2}\\ \\mathrm{nC}$ 到点 $P$ 的距离分别为 $${r1}\\ \\mathrm{cm}$ 和 $${r2}\\ \\mathrm{cm}$。把 $${q}\\ \\mathrm{nC}$ 的电荷从远处缓慢移到 $P$，需要做多少功（µJ）？（${kTex}。）`,
      ),
      W,
      "µJ",
      [
        slip(
          q * 1e-9 * k * 1e-9 * (Math.abs(Q1) / (r1 / 100) + Math.abs(Q2) / (r2 / 100)) * 1e6,
          t("Potentials keep their signs: a negative charge lowers the potential.", "电势带符号：负电荷使电势降低。"),
        ),
        slip(
          -W,
          t(
            "$W = qV$ is the work done on $q$ by the agent bringing it in, not by the field.",
            "$W = qV$ 是外力移来 $q$ 所做的功，而不是电场做的功。",
          ),
        ),
      ],
      t(
        `The potential at $P$ is

$$V = k\\left(\\frac{Q_1}{r_1} + \\frac{Q_2}{r_2}\\right) = 8.99 \\times 10^{9} \\times \\left(\\frac{${Q1} \\times 10^{-9}}{${r1 / 100}} + \\frac{${Q2} \\times 10^{-9}}{${r2 / 100}}\\right) \\approx ${sq(V, "V")},$$

so $W = qV = ${q} \\times 10^{-9} \\times ${s(V)} \\approx ${sq(W, "µJ")}$.

**Check.** ${W > 0 ? "Positive: on balance the fixed charges repel $q$, so it must be pushed in." : "Negative: on balance the fixed charges attract $q$, so it must be held back."} ✓`,
        `$P$ 点的电势为

$$V = k\\left(\\frac{Q_1}{r_1} + \\frac{Q_2}{r_2}\\right) = 8.99 \\times 10^{9} \\times \\left(\\frac{${Q1} \\times 10^{-9}}{${r1 / 100}} + \\frac{${Q2} \\times 10^{-9}}{${r2 / 100}}\\right) \\approx ${sq(V, "V")},$$

所以 $W = qV = ${q} \\times 10^{-9} \\times ${s(V)} \\approx ${sq(W, "µJ")}$。

**检验。** ${W > 0 ? "为正：固定电荷总体上排斥 $q$，必须把它推进来。" : "为负：固定电荷总体上吸引 $q$，必须拉住它。"}✓`,
      ),
    );
  },
};

/** electrostaticEnergy asks the work of assembling point charges, the energy of a charged shell and ball, and the work to bring in one more charge. */
export const electrostaticEnergy: TopicDef = {
  id: "electrostatic-energy-of-charges",
  title: t("The energy of charge distributions", "电荷分布的能量"),
  summary: t(
    "The work to assemble point charges as a sum over pairs, the energy of a charged shell and a uniformly charged ball, and the work qV to bring in one more charge.",
    "组装点电荷所需的功（对电荷对求和）、带电球壳与均匀带电球体的能量，以及再移来一个电荷所需的功 qV。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["potential-by-integration"],
  encompasses: [],
  intro: t(
    `Putting charges together takes work, and the work is stored: it can be had back when they fly apart. It is the energy of the configuration, and, as a field theory says, the energy of its field.

We count it pair by pair for point charges and by integration for spread charge.`,
    `把电荷放到一起需要做功，这些功被储存起来：电荷飞散时又能取回。它是这一电荷分布的能量，用场论的话说，是它的场的能量。

对点电荷逐对计算，对连续分布的电荷则用积分。`,
  ),
  knowledgePoints: [pairsKP, sphereEnergyKP, bringKP],
};

// Forces on the surface of a conductor

const surfaceCases: readonly (readonly [number, number])[] = [
  [10, 5],
  [20, 10],
  [5, 2],
  [50, 20],
  [8, 4],
  [30, 6],
  [12, 3],
  [40, 15],
  [3, 1],
  [25, 8],
  [60, 25],
  [15, 12],
];

const surfaceKP: KnowledgePointDef = {
  id: "field-just-outside-a-conductor",
  title: t("The field just outside a conductor", "导体表面外侧的场"),
  explanation: t(
    `Inside a conductor in equilibrium $E = 0$; just outside, the field is perpendicular to the surface. A small Gauss pillbox through the surface encloses charge $\\sigma A$ and has flux only through its outer face, $EA$, so

$$E = \\frac{\\sigma}{\\varepsilon_0}$$

just outside, where $\\sigma$ is the local surface charge. On an isolated sphere $\\sigma = \\frac{Q}{4\\pi R^2}$ is uniform.

> **Watch out.** It is $\\frac{\\sigma}{\\varepsilon_0}$, not the $\\frac{\\sigma}{2\\varepsilon_0}$ of a sheet on its own: inside the conductor the field is zero, so all the flux goes out on one side.`,
    `平衡时导体内部 $E = 0$；紧贴表面外侧，场垂直于表面。穿过表面的小高斯扁盒包围电荷 $\\sigma A$，只有外侧面上有通量 $EA$，所以表面外侧

$$E = \\frac{\\sigma}{\\varepsilon_0},$$

其中 $\\sigma$ 是该处的面电荷密度。孤立导体球上 $\\sigma = \\frac{Q}{4\\pi R^2}$ 处处相同。

> **注意。** 是 $\\frac{\\sigma}{\\varepsilon_0}$，而不是单独一个面电荷的 $\\frac{\\sigma}{2\\varepsilon_0}$：导体内部场为零，全部通量都从一侧穿出。`,
  ),
  generate(rng) {
    const [Qn, Rcm] = rng.cycle(surfaceCases);
    const R = Rcm / 100;
    const sigma = (Qn * 1e-9) / (4 * Math.PI * R * R);
    const E = sigma / eps0 / 1000;
    return ask(
      t(
        `An isolated conducting sphere of radius $${Rcm}\\ \\mathrm{cm}$ carries $${Qn}\\ \\mathrm{nC}$. Find its surface charge density and from it the field just outside its surface, in kV/m. (${eps0Tex}.)`,
        `半径为 $${Rcm}\\ \\mathrm{cm}$ 的孤立导体球带电 $${Qn}\\ \\mathrm{nC}$。求它的面电荷密度，并由此求表面外侧的场强（kV/m）。（${eps0Tex}。）`,
      ),
      E,
      "kV/m",
      [
        slip(
          E / 2,
          t(
            "Just outside a conductor $E = \\frac{\\sigma}{\\varepsilon_0}$: the field inside is zero, so it is not $\\frac{\\sigma}{2\\varepsilon_0}$.",
            "导体表面外侧 $E = \\frac{\\sigma}{\\varepsilon_0}$：内部场为零，所以不是 $\\frac{\\sigma}{2\\varepsilon_0}$。",
          ),
        ),
      ],
      t(
        `$$\\sigma = \\frac{Q}{4\\pi R^2} = \\frac{${Qn} \\times 10^{-9}}{4\\pi \\times ${R}^2} \\approx ${s(sigma * 1e9)}\\ \\mathrm{nC/m^2}, \\qquad E = \\frac{\\sigma}{\\varepsilon_0} \\approx ${sq(E, "kV/m")}.$$

**Check.** Coulomb's law at $r = R$ gives the same: $\\frac{kQ}{R^2} = ${s((k * Qn * 1e-9) / (R * R) / 1000)}\\ \\mathrm{kV/m}$. ✓`,
        `$$\\sigma = \\frac{Q}{4\\pi R^2} = \\frac{${Qn} \\times 10^{-9}}{4\\pi \\times ${R}^2} \\approx ${s(sigma * 1e9)}\\ \\mathrm{nC/m^2}, \\qquad E = \\frac{\\sigma}{\\varepsilon_0} \\approx ${sq(E, "kV/m")}.$$

**检验。** 在 $r = R$ 处用库仑定律得到相同结果：$\\frac{kQ}{R^2} = ${s((k * Qn * 1e-9) / (R * R) / 1000)}\\ \\mathrm{kV/m}$。✓`,
      ),
    );
  },
};

const pressureCases: readonly number[] = [3, 1, 2, 0.5, 1.5, 2.5, 0.8, 1.2, 3.2, 0.3, 2.8, 0.6];

const pressureKP: KnowledgePointDef = {
  id: "electrostatic-pressure",
  title: t("Electrostatic pressure", "静电压强"),
  explanation: t(
    `The charge on a conductor's surface is pushed **outwards** by the field of all the other charge. That field is the average of the fields just inside and just outside, $\\frac{1}{2}\\left(0 + \\frac{\\sigma}{\\varepsilon_0}\\right)$, so the force per unit area is

$$P = \\sigma \\cdot \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{\\varepsilon_0}{2}E^2,$$

where $E$ is the field just outside. It pulls the surface outwards whatever the sign of the charge. It equals the energy density of the field.

> **Watch out.** A patch of charge is not pushed by its own field: use half the field outside, which gives the factor $\\frac{1}{2}$.`,
    `导体表面上的电荷受到其余全部电荷的场的**向外**推力。这个场是内外两侧场的平均值 $\\frac{1}{2}\\left(0 + \\frac{\\sigma}{\\varepsilon_0}\\right)$，所以单位面积上的力为

$$P = \\sigma \\cdot \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{\\varepsilon_0}{2}E^2,$$

其中 $E$ 是表面外侧的场强。无论电荷正负，它都把表面向外拉。它等于场的能量密度。

> **注意。** 一小块电荷不受自身场的推动：用外侧场的一半，于是出现系数 $\\frac{1}{2}$。`,
  ),
  generate(rng) {
    const EM = rng.cycle(pressureCases);
    const E = EM * 1e6;
    const P = (eps0 * E * E) / 2;
    return ask(
      t(
        `The field just outside a charged conductor is $${EM}\\ \\mathrm{MV/m}$. What outward force per unit area, in Pa, acts on its surface charge? (${eps0Tex}.)`,
        `带电导体表面外侧的场强为 $${EM}\\ \\mathrm{MV/m}$。它的表面电荷受到的向外的单位面积作用力是多少帕？（${eps0Tex}。）`,
      ),
      P,
      "Pa",
      [
        slip(
          2 * P,
          t(
            "The charge feels the average field, half of $E$: $P = \\frac{\\varepsilon_0}{2}E^2$.",
            "电荷受到的是平均场，即 $E$ 的一半：$P = \\frac{\\varepsilon_0}{2}E^2$。",
          ),
        ),
      ],
      t(
        `$$P = \\frac{\\varepsilon_0}{2}E^2 = \\frac{8.85 \\times 10^{-12}}{2} \\times (${EM} \\times 10^{6})^2 \\approx ${sq(P, "Pa")}.$$

**Check.** Even at a few MV/m, near the breakdown of air, this is far below atmospheric pressure, $10^5\\ \\mathrm{Pa}$. ✓`,
        `$$P = \\frac{\\varepsilon_0}{2}E^2 = \\frac{8.85 \\times 10^{-12}}{2} \\times (${EM} \\times 10^{6})^2 \\approx ${sq(P, "Pa")}.$$

**检验。** 即使在接近空气击穿的几 MV/m，它也远小于大气压 $10^5\\ \\mathrm{Pa}$。✓`,
      ),
    );
  },
};

const platesCases: readonly (readonly [number, number])[] = [
  [10, 100],
  [5, 50],
  [20, 200],
  [2, 25],
  [8, 64],
  [15, 150],
  [1, 10],
  [30, 400],
  [12, 80],
  [4, 40],
  [25, 300],
  [6, 30],
];

const platesKP: KnowledgePointDef = {
  id: "force-between-capacitor-plates",
  title: t("The force between capacitor plates", "电容器极板间的作用力"),
  explanation: t(
    `Each plate of a charged parallel-plate capacitor carries $\\pm Q$ over area $A$, and the field between them is $E = \\frac{Q}{\\varepsilon_0A}$. The pressure on each plate is $\\frac{\\varepsilon_0}{2}E^2$, so the plates attract with

$$F = \\frac{\\varepsilon_0}{2}E^2A = \\frac{Q^2}{2\\varepsilon_0A}.$$

The same follows from energy: at fixed $Q$, $U = \\frac{Q^2d}{2\\varepsilon_0A}$ grows with the gap $d$, and $F = \\frac{\\mathrm{d}U}{\\mathrm{d}d}$. The force does not depend on the gap.

> **Watch out.** A plate feels only the field of the other plate, $\\frac{Q}{2\\varepsilon_0A}$, not the whole field between them.`,
    `带电平行板电容器每块极板带 $\\pm Q$，面积为 $A$，板间场强 $E = \\frac{Q}{\\varepsilon_0A}$。每块极板上的压强为 $\\frac{\\varepsilon_0}{2}E^2$，所以两板相互吸引的力为

$$F = \\frac{\\varepsilon_0}{2}E^2A = \\frac{Q^2}{2\\varepsilon_0A}.$$

用能量也能得到：$Q$ 不变时 $U = \\frac{Q^2d}{2\\varepsilon_0A}$ 随间距 $d$ 增大，$F = \\frac{\\mathrm{d}U}{\\mathrm{d}d}$。这个力与间距无关。

> **注意。** 一块极板只受另一块极板的场 $\\frac{Q}{2\\varepsilon_0A}$ 作用，而不是两板间的全部场。`,
  ),
  generate(rng) {
    const [Qn, Acm] = rng.cycle(platesCases);
    const Q2 = (Qn * 1e-9) ** 2;
    const A = Acm / 1e4;
    const F = (Q2 / (2 * eps0 * A)) * 1000;
    return ask(
      t(
        `The plates of a parallel-plate capacitor have area $${Acm}\\ \\mathrm{cm^2}$ and carry $\\pm${Qn}\\ \\mathrm{nC}$. With what force, in mN, do they attract each other? (${eps0Tex}.)`,
        `平行板电容器极板面积为 $${Acm}\\ \\mathrm{cm^2}$，分别带 $\\pm${Qn}\\ \\mathrm{nC}$。两板相互吸引的力是多少毫牛？（${eps0Tex}。）`,
      ),
      F,
      "mN",
      [
        slip(
          2 * F,
          t("A plate feels only the other plate's field, half the field between them.", "一块极板只受另一块极板的场，即板间场的一半。"),
        ),
      ],
      t(
        `$$F = \\frac{Q^2}{2\\varepsilon_0A} = \\frac{(${Qn} \\times 10^{-9})^2}{2 \\times 8.85 \\times 10^{-12} \\times ${s(A)}} \\approx ${sq(F, "mN")}.$$

**Check.** Pressure times area: $\\frac{\\varepsilon_0}{2}E^2A$ with $E = \\frac{Q}{\\varepsilon_0A} = ${s((Qn * 1e-9) / (eps0 * A) / 1000)}\\ \\mathrm{kV/m}$ gives the same. ✓`,
        `$$F = \\frac{Q^2}{2\\varepsilon_0A} = \\frac{(${Qn} \\times 10^{-9})^2}{2 \\times 8.85 \\times 10^{-12} \\times ${s(A)}} \\approx ${sq(F, "mN")}.$$

**检验。** 压强乘面积：$\\frac{\\varepsilon_0}{2}E^2A$，其中 $E = \\frac{Q}{\\varepsilon_0A} = ${s((Qn * 1e-9) / (eps0 * A) / 1000)}\\ \\mathrm{kV/m}$，结果相同。✓`,
      ),
    );
  },
};

/** conductorForces asks the field just outside a conductor, the electrostatic pressure on its surface and the force between capacitor plates. */
export const conductorForces: TopicDef = {
  id: "forces-on-conductor-surfaces",
  title: t("Forces on the surfaces of conductors", "导体表面受到的力"),
  summary: t(
    "The field σ/ε₀ just outside a conductor, the outward pressure ε₀E²/2 on its surface charge, and the attraction Q²/(2ε₀A) of capacitor plates.",
    "导体表面外侧的场 σ/ε₀、表面电荷受到的向外压强 ε₀E²/2，以及电容器极板间的吸引力 Q²/(2ε₀A)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["conductors-in-electrostatic-equilibrium"],
  encompasses: [],
  intro: t(
    `The charge on a conductor sits on its surface, and the field of the rest of the charge pushes on it. The push is always outwards, like a pressure, and it is what pulls the plates of a capacitor together.

It comes from one careful step: a patch of charge feels the average of the fields on its two sides.`,
    `导体上的电荷分布在表面，其余电荷的场推着它。这个推力总是向外的，像一种压强，正是它把电容器的两块极板拉到一起。

关键的一步是：一小块电荷受到的是它两侧场的平均值。`,
  ),
  knowledgePoints: [surfaceKP, pressureKP, platesKP],
};

// A conducting sphere in a uniform field

const sphereFieldCases: readonly (readonly [number, number, number])[] = [
  [10, 0, 5],
  [20, 30, 10],
  [5, 60, 2],
  [50, 45, 20],
  [8, 20, 4],
  [30, 37, 6],
  [12, 53, 3],
  [40, 10, 15],
  [3, 70, 1],
  [25, 25, 8],
  [60, 50, 25],
  [15, 40, 12],
];

const inducedSigmaKP: KnowledgePointDef = {
  id: "induced-charge-on-a-sphere-in-a-field",
  title: t("The charge induced on the sphere", "球面上的感应电荷"),
  explanation: t(
    `An uncharged conducting sphere of radius $R$ placed in a uniform field $E_0$ along $z$ takes the potential that solves Laplace's equation with $V = 0$ on the sphere and $V \\to -E_0r\\cos\\theta$ far away:

$$V(r, \\theta) = -E_0\\left(r - \\frac{R^3}{r^2}\\right)\\cos\\theta.$$

The second term is the field of a dipole. The surface charge is $\\sigma = -\\varepsilon_0\\frac{\\partial V}{\\partial r}\\Big|_{R}$:

$$\\sigma(\\theta) = 3\\varepsilon_0E_0\\cos\\theta,$$

positive on the side the field points to, negative on the other, and zero round the equator; the total is zero.

> **Watch out.** The factor is 3, not 1: the sphere's own charges triple the field at its poles.`,
    `把半径为 $R$ 的不带电导体球放在沿 $z$ 方向的匀强电场 $E_0$ 中，其电势是拉普拉斯方程的解，满足球面上 $V = 0$、远处 $V \\to -E_0r\\cos\\theta$：

$$V(r, \\theta) = -E_0\\left(r - \\frac{R^3}{r^2}\\right)\\cos\\theta.$$

第二项是偶极子的场。面电荷为 $\\sigma = -\\varepsilon_0\\frac{\\partial V}{\\partial r}\\Big|_{R}$：

$$\\sigma(\\theta) = 3\\varepsilon_0E_0\\cos\\theta,$$

在场所指向的一侧为正，另一侧为负，赤道上为零；总电荷为零。

> **注意。** 系数是 3 而不是 1：球自身的电荷使两极处的场变为三倍。`,
  ),
  generate(rng) {
    const [E0k, th] = rng.cycle(sphereFieldCases);
    const sigma = 3 * eps0 * E0k * 1000 * Math.cos(rad(th)) * 1e9;
    return ask(
      t(
        `An uncharged conducting sphere is placed in a uniform field of $${E0k}\\ \\mathrm{kV/m}$. What is the induced surface charge density, in nC/m², at a point where the radius makes an angle of $${th}^\\circ$ with the field? (${eps0Tex}.)`,
        `把不带电的导体球放在 $${E0k}\\ \\mathrm{kV/m}$ 的匀强电场中。在半径与电场方向成 $${th}^\\circ$ 角的点，感应面电荷密度是多少（nC/m²）？（${eps0Tex}。）`,
      ),
      sigma,
      "nC/m^2",
      [
        slip(
          sigma / 3,
          t(
            "The sphere's own charge triples the field at its surface: $\\sigma = 3\\varepsilon_0E_0\\cos\\theta$.",
            "球自身的电荷使表面的场变为三倍：$\\sigma = 3\\varepsilon_0E_0\\cos\\theta$。",
          ),
        ),
        slip(
          3 * eps0 * E0k * 1000 * Math.sin(rad(th)) * 1e9,
          t(
            "$\\theta$ is measured from the field, so the charge goes as $\\cos\\theta$.",
            "$\\theta$ 从电场方向量起，所以电荷与 $\\cos\\theta$ 成正比。",
          ),
        ),
      ],
      t(
        `$$\\sigma = 3\\varepsilon_0E_0\\cos\\theta = 3 \\times 8.85 \\times 10^{-12} \\times ${E0k} \\times 10^{3} \\times \\cos ${th}^\\circ \\approx ${sq(sigma, "nC/m^2")}.$$

**Check.** It does not depend on the radius: a bigger sphere has more area, not denser charge. ✓`,
        `$$\\sigma = 3\\varepsilon_0E_0\\cos\\theta = 3 \\times 8.85 \\times 10^{-12} \\times ${E0k} \\times 10^{3} \\times \\cos ${th}^\\circ \\approx ${sq(sigma, "nC/m^2")}.$$

**检验。** 它与球的半径无关：大球面积更大，但电荷并不更密。✓`,
      ),
    );
  },
};

const inducedDipoleKP: KnowledgePointDef = {
  id: "dipole-moment-of-a-sphere-in-a-field",
  title: t("The induced dipole moment", "感应偶极矩"),
  explanation: t(
    `Outside the sphere, the extra potential $E_0\\frac{R^3}{r^2}\\cos\\theta$ is exactly that of a dipole at the centre, $\\frac{p\\cos\\theta}{4\\pi\\varepsilon_0r^2}$. Matching them,

$$p = 4\\pi\\varepsilon_0R^3E_0.$$

The induced moment grows as the **volume** of the sphere: $\\alpha = 4\\pi\\varepsilon_0R^3$ is its polarizability. This is also a rough model of an atom.

> **Watch out.** The moment goes as $R^3$, not $R^2$: doubling the radius makes it eight times larger.`,
    `球外多出的电势 $E_0\\frac{R^3}{r^2}\\cos\\theta$ 正好是位于球心的偶极子的电势 $\\frac{p\\cos\\theta}{4\\pi\\varepsilon_0r^2}$。两者对比得

$$p = 4\\pi\\varepsilon_0R^3E_0.$$

感应偶极矩随球的**体积**增大：$\\alpha = 4\\pi\\varepsilon_0R^3$ 是它的极化率。这也是原子的一个粗略模型。

> **注意。** 偶极矩与 $R^3$ 成正比，而不是 $R^2$：半径加倍，偶极矩变为八倍。`,
  ),
  generate(rng) {
    const [E0k, , Rcm] = rng.cycle(sphereFieldCases);
    const R = Rcm / 100;
    const p = 4 * Math.PI * eps0 * R ** 3 * E0k * 1000 * 1e12;
    return ask(
      t(
        `An uncharged conducting sphere of radius $${Rcm}\\ \\mathrm{cm}$ is placed in a uniform field of $${E0k}\\ \\mathrm{kV/m}$. What dipole moment is induced in it, in units of $10^{-12}\\ \\mathrm{C \\cdot m}$? (${eps0Tex}.)`,
        `把半径为 $${Rcm}\\ \\mathrm{cm}$ 的不带电导体球放在 $${E0k}\\ \\mathrm{kV/m}$ 的匀强电场中。它的感应偶极矩是多少？（以 $10^{-12}\\ \\mathrm{C \\cdot m}$ 为单位）（${eps0Tex}。）`,
      ),
      p,
      "",
      [
        slip(
          p / R,
          t("The moment goes as $R^3$: $p = 4\\pi\\varepsilon_0R^3E_0$.", "偶极矩与 $R^3$ 成正比：$p = 4\\pi\\varepsilon_0R^3E_0$。"),
        ),
        slip(p * 3, t("The factor 3 belongs to the surface charge, not to the dipole moment.", "系数 3 属于面电荷，不属于偶极矩。")),
      ],
      t(
        `$$p = 4\\pi\\varepsilon_0R^3E_0 = 4\\pi \\times 8.85 \\times 10^{-12} \\times ${R}^3 \\times ${E0k} \\times 10^{3} \\approx ${s(p)} \\times 10^{-12}\\ \\mathrm{C \\cdot m}.$$

**Check.** Integrating $z\\,\\sigma$ over the sphere with $\\sigma = 3\\varepsilon_0E_0\\cos\\theta$ gives $3\\varepsilon_0E_0R^3 \\cdot \\frac{4\\pi}{3}$, the same. ✓`,
        `$$p = 4\\pi\\varepsilon_0R^3E_0 = 4\\pi \\times 8.85 \\times 10^{-12} \\times ${R}^3 \\times ${E0k} \\times 10^{3} \\approx ${s(p)} \\times 10^{-12}\\ \\mathrm{C \\cdot m}.$$

**检验。** 用 $\\sigma = 3\\varepsilon_0E_0\\cos\\theta$ 在球面上积分 $z\\,\\sigma$，得 $3\\varepsilon_0E_0R^3 \\cdot \\frac{4\\pi}{3}$，结果相同。✓`,
      ),
    );
  },
};

const surfaceFieldKP: KnowledgePointDef = {
  id: "field-at-the-surface-of-the-sphere",
  title: t("The field at the sphere's surface", "球面处的场"),
  explanation: t(
    `Just outside the sphere the field is radial, as at any conductor, with $E = \\frac{\\sigma}{\\varepsilon_0}$:

$$E(R, \\theta) = 3E_0\\cos\\theta.$$

At the poles it is **three times** the applied field, which is why sparks start from rounded tips; at the equator it is zero. Far away, at distance $r$ along the axis, the dipole adds $\\frac{2R^3}{r^3}E_0$ to $E_0$.

> **Watch out.** Close to the sphere the field is not $E_0$: the induced charges add their own field.`,
    `紧贴球面外侧的场沿径向，与任何导体一样，$E = \\frac{\\sigma}{\\varepsilon_0}$：

$$E(R, \\theta) = 3E_0\\cos\\theta.$$

在两极处它是外加场的**三倍**，这也是火花从圆头处开始的原因；在赤道上为零。在轴上距离 $r$ 处，偶极子在 $E_0$ 之外再加上 $\\frac{2R^3}{r^3}E_0$。

> **注意。** 球附近的场不是 $E_0$：感应电荷也有自己的场。`,
  ),
  generate(rng) {
    const [E0k, th, Rcm] = rng.cycle(sphereFieldCases);
    const onAxis = th < 15;
    const r = 2 * Rcm;
    const E = onAxis ? E0k * (1 + (2 * Rcm ** 3) / r ** 3) : 3 * E0k * Math.cos(rad(th));
    return ask(
      onAxis
        ? t(
            `An uncharged conducting sphere of radius $${Rcm}\\ \\mathrm{cm}$ sits in a uniform field of $${E0k}\\ \\mathrm{kV/m}$. What is the field, in kV/m, on the axis through its centre, $${r}\\ \\mathrm{cm}$ from the centre?`,
            `半径为 $${Rcm}\\ \\mathrm{cm}$ 的不带电导体球处在 $${E0k}\\ \\mathrm{kV/m}$ 的匀强电场中。在过球心的轴上、距球心 $${r}\\ \\mathrm{cm}$ 处的场强是多少（kV/m）？`,
          )
        : t(
            `An uncharged conducting sphere sits in a uniform field of $${E0k}\\ \\mathrm{kV/m}$. What is the field, in kV/m, just outside its surface where the radius makes $${th}^\\circ$ with the applied field?`,
            `不带电的导体球处在 $${E0k}\\ \\mathrm{kV/m}$ 的匀强电场中。在半径与外加电场成 $${th}^\\circ$ 角处，紧贴球面外侧的场强是多少（kV/m）？`,
          ),
      E,
      "kV/m",
      onAxis
        ? [slip(E0k, t("The induced dipole adds $\\frac{2R^3}{r^3}E_0$ on the axis.", "感应偶极子在轴上增加 $\\frac{2R^3}{r^3}E_0$。"))]
        : [
            slip(
              E0k * Math.cos(rad(th)),
              t("The induced charges triple the field: $E = 3E_0\\cos\\theta$.", "感应电荷使场变为三倍：$E = 3E_0\\cos\\theta$。"),
            ),
          ],
      onAxis
        ? t(
            `On the axis the dipole's field $\\frac{2p}{4\\pi\\varepsilon_0r^3} = \\frac{2R^3}{r^3}E_0$ points along $E_0$:

$$E = E_0\\left(1 + \\frac{2R^3}{r^3}\\right) = ${E0k} \\times \\left(1 + \\frac{2 \\times ${Rcm}^3}{${r}^3}\\right) \\approx ${sq(E, "kV/m")}.$$

**Check.** At $r = R$ this gives $3E_0$, the field at the pole. ✓`,
            `轴上偶极子的场 $\\frac{2p}{4\\pi\\varepsilon_0r^3} = \\frac{2R^3}{r^3}E_0$ 沿 $E_0$ 方向：

$$E = E_0\\left(1 + \\frac{2R^3}{r^3}\\right) = ${E0k} \\times \\left(1 + \\frac{2 \\times ${Rcm}^3}{${r}^3}\\right) \\approx ${sq(E, "kV/m")}.$$

**检验。** 在 $r = R$ 处得 $3E_0$，即极点处的场。✓`,
          )
        : t(
            `$$E = \\frac{\\sigma}{\\varepsilon_0} = 3E_0\\cos\\theta = 3 \\times ${E0k} \\times \\cos ${th}^\\circ \\approx ${sq(E, "kV/m")}.$$

**Check.** At the pole, $\\theta = 0$, it would be $3E_0 = ${3 * E0k}\\ \\mathrm{kV/m}$; this point is nearer the equator, so less. ✓`,
            `$$E = \\frac{\\sigma}{\\varepsilon_0} = 3E_0\\cos\\theta = 3 \\times ${E0k} \\times \\cos ${th}^\\circ \\approx ${sq(E, "kV/m")}.$$

**检验。** 在极点 $\\theta = 0$ 处为 $3E_0 = ${3 * E0k}\\ \\mathrm{kV/m}$；此点更靠近赤道，所以更小。✓`,
          ),
    );
  },
};

/** conductingSphereInField asks the induced charge, dipole moment and field of a conducting sphere in a uniform field. */
export const conductingSphereInField: TopicDef = {
  id: "conducting-sphere-in-a-uniform-field",
  title: t("A conducting sphere in a uniform field", "匀强电场中的导体球"),
  summary: t(
    "Laplace's equation in spherical coordinates for a conducting sphere in a uniform field: the induced charge 3ε₀E₀cos θ, the dipole moment 4πε₀R³E₀ and the field near the sphere.",
    "用球坐标中的拉普拉斯方程求匀强电场中的导体球：感应电荷 3ε₀E₀cos θ、偶极矩 4πε₀R³E₀ 以及球附近的场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["separation-of-variables", "multipole-expansion"],
  encompasses: [],
  intro: t(
    `The classic boundary-value problem: a metal sphere dropped into a uniform field. The field lines bend to meet it at right angles, charge gathers on its two faces, and from outside the sphere looks like a dipole.

Separation of variables in spherical coordinates solves it in two terms.`,
    `经典的边值问题：把金属球放进匀强电场。电场线弯曲，垂直地落到球面上，电荷聚集在球的两侧，从外面看，球就像一个偶极子。

用球坐标分离变量，两项就能解出。`,
  ),
  knowledgePoints: [inducedSigmaKP, inducedDipoleKP, surfaceFieldKP],
};

// A dielectric sphere in a uniform field

const dielectricCases: readonly (readonly [number, number, number])[] = [
  [10, 4, 0],
  [20, 2, 30],
  [5, 3, 60],
  [50, 5, 45],
  [8, 6, 20],
  [30, 2.5, 37],
  [12, 8, 53],
  [40, 1.5, 10],
  [3, 10, 70],
  [25, 3.5, 25],
  [60, 4.5, 50],
  [15, 7, 40],
];

const dielectricExplanation = (focus: Text) =>
  t(
    `A sphere of linear dielectric, relative permittivity $\\varepsilon_r$, in a uniform field $E_0$: the solution of Laplace's equation inside and out, joined by the boundary conditions, gives a **uniform** field inside,

$$E_{\\text{in}} = \\frac{3}{\\varepsilon_r + 2}E_0,$$

weaker than $E_0$, and a uniform polarization

$$P = \\varepsilon_0(\\varepsilon_r - 1)E_{\\text{in}} = 3\\varepsilon_0\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2}E_0,$$

whose bound surface charge is $\\sigma_b = P\\cos\\theta$. As $\\varepsilon_r \\to \\infty$ the sphere becomes a conductor: $E_{\\text{in}} \\to 0$ and $\\sigma_b \\to 3\\varepsilon_0E_0\\cos\\theta$.

${focus.en}`,
    `线性电介质球（相对介电常量 $\\varepsilon_r$）放在匀强电场 $E_0$ 中：球内外拉普拉斯方程的解由边界条件连接起来，得到球内的**匀强**场

$$E_{\\text{in}} = \\frac{3}{\\varepsilon_r + 2}E_0,$$

比 $E_0$ 弱，以及均匀的极化强度

$$P = \\varepsilon_0(\\varepsilon_r - 1)E_{\\text{in}} = 3\\varepsilon_0\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2}E_0,$$

其束缚面电荷为 $\\sigma_b = P\\cos\\theta$。当 $\\varepsilon_r \\to \\infty$，球变为导体：$E_{\\text{in}} \\to 0$，$\\sigma_b \\to 3\\varepsilon_0E_0\\cos\\theta$。

${focus["zh-CN"]}`,
  );

const dielectricFieldKP: KnowledgePointDef = {
  id: "field-inside-a-dielectric-sphere",
  title: t("The field inside a dielectric sphere", "电介质球内的场"),
  explanation: dielectricExplanation(
    t(
      "> **Watch out.** The field inside is not $\\frac{E_0}{\\varepsilon_r}$: that holds for a slab across the field, not for a sphere.",
      "> **注意。** 球内的场不是 $\\frac{E_0}{\\varepsilon_r}$：那是垂直于场放置的平板的结果，不适用于球。",
    ),
  ),
  generate(rng) {
    const [E0k, er] = rng.cycle(dielectricCases);
    const E = (3 * E0k) / (er + 2);
    return ask(
      t(
        `A sphere of dielectric with relative permittivity $${er}$ is placed in a uniform field of $${E0k}\\ \\mathrm{kV/m}$. What is the field inside it, in kV/m?`,
        `把相对介电常量为 $${er}$ 的电介质球放在 $${E0k}\\ \\mathrm{kV/m}$ 的匀强电场中。球内的场强是多少（kV/m）？`,
      ),
      E,
      "kV/m",
      [
        slip(
          E0k / er,
          t(
            "For a sphere, $E_{\\text{in}} = \\frac{3}{\\varepsilon_r + 2}E_0$, not $\\frac{E_0}{\\varepsilon_r}$.",
            "对球，$E_{\\text{in}} = \\frac{3}{\\varepsilon_r + 2}E_0$，而不是 $\\frac{E_0}{\\varepsilon_r}$。",
          ),
        ),
      ],
      t(
        `$$E_{\\text{in}} = \\frac{3}{\\varepsilon_r + 2}E_0 = \\frac{3}{${er} + 2} \\times ${E0k} \\approx ${sq(E, "kV/m")}.$$

**Check.** With $\\varepsilon_r = 1$ (no dielectric) it would be $E_0$; here it is less, between $\\frac{E_0}{\\varepsilon_r} = ${s(E0k / er)}$ and $E_0$. ✓`,
        `$$E_{\\text{in}} = \\frac{3}{\\varepsilon_r + 2}E_0 = \\frac{3}{${er} + 2} \\times ${E0k} \\approx ${sq(E, "kV/m")}.$$

**检验。** 若 $\\varepsilon_r = 1$（没有电介质）就是 $E_0$；这里更小，介于 $\\frac{E_0}{\\varepsilon_r} = ${s(E0k / er)}$ 与 $E_0$ 之间。✓`,
      ),
    );
  },
};

const dielectricPKP: KnowledgePointDef = {
  id: "polarization-of-a-dielectric-sphere",
  title: t("The polarization of the sphere", "电介质球的极化强度"),
  explanation: dielectricExplanation(
    t(
      "> **Watch out.** $P = \\varepsilon_0\\chi_eE$ uses the field **inside**, $E_{\\text{in}}$, not the applied $E_0$.",
      "> **注意。** $P = \\varepsilon_0\\chi_eE$ 中用的是**球内**的场 $E_{\\text{in}}$，而不是外加场 $E_0$。",
    ),
  ),
  generate(rng) {
    const [E0k, er] = rng.cycle(dielectricCases);
    const P = ((3 * eps0 * (er - 1)) / (er + 2)) * E0k * 1000 * 1e9;
    return ask(
      t(
        `A sphere of dielectric with relative permittivity $${er}$ is placed in a uniform field of $${E0k}\\ \\mathrm{kV/m}$. What is its polarization, in nC/m²? (${eps0Tex}.)`,
        `把相对介电常量为 $${er}$ 的电介质球放在 $${E0k}\\ \\mathrm{kV/m}$ 的匀强电场中。它的极化强度是多少（nC/m²）？（${eps0Tex}。）`,
      ),
      P,
      "nC/m^2",
      [
        slip(
          eps0 * (er - 1) * E0k * 1000 * 1e9,
          t(
            "Use the field inside the sphere, $\\frac{3}{\\varepsilon_r + 2}E_0$, not $E_0$.",
            "要用球内的场 $\\frac{3}{\\varepsilon_r + 2}E_0$，而不是 $E_0$。",
          ),
        ),
      ],
      t(
        `The field inside is $E_{\\text{in}} = \\frac{3}{${er} + 2} \\times ${E0k} = ${s((3 * E0k) / (er + 2))}\\ \\mathrm{kV/m}$, so

$$P = \\varepsilon_0(\\varepsilon_r - 1)E_{\\text{in}} = 8.85 \\times 10^{-12} \\times ${s(er - 1)} \\times ${s((3 * E0k) / (er + 2))} \\times 10^{3} \\approx ${sq(P, "nC/m^2")}.$$

**Check.** It stays below the conductor's limit $3\\varepsilon_0E_0 = ${s(3 * eps0 * E0k * 1e12)}\\ \\mathrm{nC/m^2}$. ✓`,
        `球内的场 $E_{\\text{in}} = \\frac{3}{${er} + 2} \\times ${E0k} = ${s((3 * E0k) / (er + 2))}\\ \\mathrm{kV/m}$，所以

$$P = \\varepsilon_0(\\varepsilon_r - 1)E_{\\text{in}} = 8.85 \\times 10^{-12} \\times ${s(er - 1)} \\times ${s((3 * E0k) / (er + 2))} \\times 10^{3} \\approx ${sq(P, "nC/m^2")}.$$

**检验。** 它小于导体的极限 $3\\varepsilon_0E_0 = ${s(3 * eps0 * E0k * 1e12)}\\ \\mathrm{nC/m^2}$。✓`,
      ),
    );
  },
};

const dielectricSigmaKP: KnowledgePointDef = {
  id: "bound-charge-on-a-dielectric-sphere",
  title: t("The bound charge on the sphere", "电介质球上的束缚电荷"),
  explanation: dielectricExplanation(
    t(
      "> **Watch out.** The bound charge varies over the surface as $\\cos\\theta$; only at the poles is it the whole of $P$.",
      "> **注意。** 束缚电荷在球面上按 $\\cos\\theta$ 变化；只有在两极处才等于 $P$。",
    ),
  ),
  generate(rng) {
    const [E0k, er, th] = rng.cycle(dielectricCases);
    const P = ((3 * eps0 * (er - 1)) / (er + 2)) * E0k * 1000 * 1e9;
    const sb = P * Math.cos(rad(th));
    return ask(
      t(
        `A sphere of dielectric with relative permittivity $${er}$ sits in a uniform field of $${E0k}\\ \\mathrm{kV/m}$. What is the bound surface charge density, in nC/m², where the radius makes $${th}^\\circ$ with the field? (${eps0Tex}.)`,
        `相对介电常量为 $${er}$ 的电介质球处在 $${E0k}\\ \\mathrm{kV/m}$ 的匀强电场中。在半径与电场成 $${th}^\\circ$ 角处，束缚面电荷密度是多少（nC/m²）？（${eps0Tex}。）`,
      ),
      sb,
      "nC/m^2",
      [
        slip(
          P,
          t(
            "$\\sigma_b = \\vec P \\cdot \\hat n = P\\cos\\theta$: only the normal part counts.",
            "$\\sigma_b = \\vec P \\cdot \\hat n = P\\cos\\theta$：只算法向分量。",
          ),
        ),
        slip(
          3 * eps0 * E0k * 1000 * 1e9 * Math.cos(rad(th)),
          t(
            "That is the conductor's charge; a dielectric gives less, by $\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2}$.",
            "那是导体上的电荷；电介质要乘以 $\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2}$，更小。",
          ),
        ),
      ],
      t(
        `The polarization is $P = 3\\varepsilon_0\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2}E_0 = ${s(P)}\\ \\mathrm{nC/m^2}$, so

$$\\sigma_b = P\\cos\\theta = ${s(P)} \\times \\cos ${th}^\\circ \\approx ${sq(sb, "nC/m^2")}.$$

**Check.** Over the whole sphere $\\cos\\theta$ is as often negative as positive: the bound charge adds up to zero. ✓`,
        `极化强度 $P = 3\\varepsilon_0\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2}E_0 = ${s(P)}\\ \\mathrm{nC/m^2}$，所以

$$\\sigma_b = P\\cos\\theta = ${s(P)} \\times \\cos ${th}^\\circ \\approx ${sq(sb, "nC/m^2")}.$$

**检验。** 在整个球面上 $\\cos\\theta$ 正负各半：束缚电荷总和为零。✓`,
      ),
    );
  },
};

/** dielectricSphereInField asks the field inside, the polarization and the bound charge of a dielectric sphere in a uniform field. */
export const dielectricSphereInField: TopicDef = {
  id: "dielectric-sphere-in-a-uniform-field",
  title: t("A dielectric sphere in a uniform field", "匀强电场中的电介质球"),
  summary: t(
    "A sphere of linear dielectric in a uniform field: the uniform field 3E₀/(εr + 2) inside, the polarization and the bound surface charge P cos θ.",
    "匀强电场中的线性电介质球：球内的匀强场 3E₀/(εr + 2)、极化强度以及束缚面电荷 P cos θ。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["displacement-field-and-linear-dielectrics", "conducting-sphere-in-a-uniform-field"],
  encompasses: [],
  intro: t(
    `Replace the metal sphere by glass or plastic. Its charges cannot run to the surface, but its molecules turn into dipoles, and the field inside, though not zero, is weakened and stays uniform.

The same separation of variables, now with a solution inside as well as out, gives it exactly.`,
    `把金属球换成玻璃球或塑料球。它的电荷不能跑到表面，但它的分子变成偶极子，球内的场虽然不为零，却被削弱并保持均匀。

同样分离变量，只是球内也要有一个解，就能精确求出。`,
  ),
  knowledgePoints: [dielectricFieldKP, dielectricPKP, dielectricSigmaKP],
};

// Magnetic dipoles in fields

const loopCases: readonly (readonly [number, number, number, number, number])[] = [
  [100, 2, 5, 50, 30],
  [50, 1, 10, 20, 90],
  [200, 0.5, 4, 100, 60],
  [20, 3, 8, 40, 45],
  [10, 5, 6, 80, 30],
  [150, 1, 3, 200, 90],
  [80, 2, 4, 25, 53],
  [40, 4, 5, 60, 37],
  [300, 1, 2, 150, 20],
  [60, 2, 7, 30, 70],
  [25, 6, 5, 120, 60],
  [120, 1, 6, 75, 45],
];

const momentExplanation = t(
  `A small loop of current $I$, $N$ turns and area $A$ has magnetic dipole moment $m = NIA$, normal to the loop by the right-hand rule. In a uniform field $\\vec B$:

- the net force is zero, but the **torque** is $\\vec\\tau = \\vec m \\times \\vec B$, of size $mB\\sin\\theta$, turning $\\vec m$ towards $\\vec B$;
- the **energy** is $U = -\\vec m \\cdot \\vec B = -mB\\cos\\theta$, least when $\\vec m$ is along $\\vec B$;
- in a field that changes along $z$, there is also a **force** $F_z = m_z\\frac{\\partial B_z}{\\partial z}$, pulling an aligned dipole towards stronger field.

> **Watch out.** $\\theta$ is the angle between $\\vec m$, the normal to the loop, and $\\vec B$, not between the plane of the loop and $\\vec B$.`,
  `电流为 $I$、匝数为 $N$、面积为 $A$ 的小线圈，磁偶极矩 $m = NIA$，方向按右手定则垂直于线圈平面。在匀强磁场 $\\vec B$ 中：

- 合力为零，但**力矩**为 $\\vec\\tau = \\vec m \\times \\vec B$，大小 $mB\\sin\\theta$，使 $\\vec m$ 转向 $\\vec B$；
- **能量**为 $U = -\\vec m \\cdot \\vec B = -mB\\cos\\theta$，$\\vec m$ 沿 $\\vec B$ 时最小；
- 在沿 $z$ 变化的场中，还有**力** $F_z = m_z\\frac{\\partial B_z}{\\partial z}$，把顺着场的偶极子拉向场强处。

> **注意。** $\\theta$ 是 $\\vec m$（线圈平面的法线）与 $\\vec B$ 的夹角，而不是线圈平面与 $\\vec B$ 的夹角。`,
);

const torqueKP: KnowledgePointDef = {
  id: "torque-on-a-current-loop",
  title: t("The torque on a current loop", "通电线圈受到的力矩"),
  explanation: momentExplanation,
  generate(rng) {
    const [N, I, a, B, th] = rng.cycle(loopCases);
    const Ival = I;
    const A = (a / 100) ** 2;
    const m = N * Ival * A;
    const tau = m * B * 1e-3 * Math.sin(rad(th)) * 1000;
    return ask(
      t(
        `A square coil of $${N}$ turns, side $${a}\\ \\mathrm{cm}$, carries $${Ival}\\ \\mathrm{A}$ in a uniform field of $${B}\\ \\mathrm{mT}$. Its magnetic moment makes $${th}^\\circ$ with the field. What torque acts on it, in mN·m?`,
        `边长为 $${a}\\ \\mathrm{cm}$、$${N}$ 匝的正方形线圈通有 $${Ival}\\ \\mathrm{A}$ 的电流，处在 $${B}\\ \\mathrm{mT}$ 的匀强磁场中，其磁矩与磁场成 $${th}^\\circ$ 角。它受到的力矩是多少（mN·m）？`,
      ),
      tau,
      "mN·m",
      [
        slip(
          m * B * Math.cos(rad(th)),
          t(
            "The torque goes as $\\sin\\theta$, largest when $\\vec m$ is perpendicular to $\\vec B$.",
            "力矩与 $\\sin\\theta$ 成正比，$\\vec m$ 垂直于 $\\vec B$ 时最大。",
          ),
        ),
        slip(tau / N, t("Each of the $N$ turns adds its moment: $m = NIA$.", "$N$ 匝线圈的磁矩相加：$m = NIA$。")),
      ],
      t(
        `$m = NIA = ${N} \\times ${Ival} \\times ${s(A)} = ${s(m)}\\ \\mathrm{A \\cdot m^2}$, so

$$\\tau = mB\\sin\\theta = ${s(m)} \\times ${B} \\times 10^{-3} \\times \\sin ${th}^\\circ \\approx ${sq(tau, "mN·m")}.$$

**Check.** The torque would be largest, $mB = ${s(m * B)}\\ \\mathrm{mN \\cdot m}$, at $90^\\circ$. ✓`,
        `$m = NIA = ${N} \\times ${Ival} \\times ${s(A)} = ${s(m)}\\ \\mathrm{A \\cdot m^2}$，所以

$$\\tau = mB\\sin\\theta = ${s(m)} \\times ${B} \\times 10^{-3} \\times \\sin ${th}^\\circ \\approx ${sq(tau, "mN·m")}.$$

**检验。** 在 $90^\\circ$ 时力矩最大，为 $mB = ${s(m * B)}\\ \\mathrm{mN \\cdot m}$。✓`,
      ),
    );
  },
};

const turnCases: readonly (readonly [number, number, number, number])[] = [
  [2, 50, 0, 90],
  [1, 100, 0, 180],
  [5, 20, 30, 90],
  [3, 40, 60, 180],
  [4, 25, 0, 60],
  [2, 80, 45, 135],
  [6, 10, 90, 180],
  [1, 150, 30, 150],
  [8, 30, 0, 120],
  [3, 60, 20, 90],
  [2, 120, 60, 120],
  [5, 50, 37, 143],
];

/** turnExplanation teaches the energy of a dipole and the work to turn it, without repeating the list of the first point. */
const turnExplanation = t(
  `The torque $mB\\sin\\theta$ always turns a dipole towards the field, so turning it away takes work, stored as energy of orientation:

$$U = -\\vec m \\cdot \\vec B = -mB\\cos\\theta.$$

It is least, $-mB$, when $\\vec m$ is along $\\vec B$, and greatest, $+mB$, when it points against it. Turning the dipole slowly from $\\theta_1$ to $\\theta_2$ takes the work

$$W = U_2 - U_1 = mB(\\cos\\theta_1 - \\cos\\theta_2).$$

> **Watch out.** Turning towards the field gives back energy: the work is negative when $\\theta_2 < \\theta_1$.`,
  `力矩 $mB\\sin\\theta$ 总使偶极子转向磁场方向，所以把它转离磁场需要做功，这些功储存为取向能：

$$U = -\\vec m \\cdot \\vec B = -mB\\cos\\theta.$$

$\\vec m$ 沿 $\\vec B$ 时能量最小，为 $-mB$；与 $\\vec B$ 反向时最大，为 $+mB$。把偶极子从 $\\theta_1$ 缓慢转到 $\\theta_2$，所需的功为

$$W = U_2 - U_1 = mB(\\cos\\theta_1 - \\cos\\theta_2).$$

> **注意。** 转向磁场方向时能量释放出来：$\\theta_2 < \\theta_1$ 时功为负。`,
);

const turnKP: KnowledgePointDef = {
  id: "energy-of-a-magnetic-dipole",
  title: t("Turning a dipole in a field", "在磁场中转动偶极子"),
  explanation: turnExplanation,
  generate(rng) {
    const [m, B, a1, a2] = rng.cycle(turnCases);
    const W = m * B * (Math.cos(rad(a1)) - Math.cos(rad(a2)));
    return ask(
      t(
        `A magnetic dipole of moment $${m}\\ \\mathrm{A \\cdot m^2}$ in a uniform field of $${B}\\ \\mathrm{mT}$ is turned slowly from $${a1}^\\circ$ to $${a2}^\\circ$ with the field. How much work, in mJ, does this take?`,
        `磁矩为 $${m}\\ \\mathrm{A \\cdot m^2}$ 的磁偶极子处在 $${B}\\ \\mathrm{mT}$ 的匀强磁场中，把它从与磁场成 $${a1}^\\circ$ 缓慢转到成 $${a2}^\\circ$。需要做多少功（mJ）？`,
      ),
      W,
      "mJ",
      [
        slip(
          m * B * (Math.sin(rad(a2)) - Math.sin(rad(a1))),
          t("The energy is $-mB\\cos\\theta$, not a sine.", "能量是 $-mB\\cos\\theta$，不是正弦。"),
        ),
        slip(
          -W,
          t(
            "Turning away from the field raises the energy: the work done is $U_2 - U_1$.",
            "转离磁场方向能量升高：所做的功为 $U_2 - U_1$。",
          ),
        ),
      ],
      t(
        `The work equals the gain in $U = -mB\\cos\\theta$:

$$W = mB(\\cos\\theta_1 - \\cos\\theta_2) = ${m} \\times ${B} \\times 10^{-3} \\times (\\cos ${a1}^\\circ - \\cos ${a2}^\\circ) \\approx ${sq(W, "mJ")}.$$

**Check.** Turning from along the field to against it would take the most, $2mB = ${2 * m * B}\\ \\mathrm{mJ}$. ✓`,
        `功等于 $U = -mB\\cos\\theta$ 的增加：

$$W = mB(\\cos\\theta_1 - \\cos\\theta_2) = ${m} \\times ${B} \\times 10^{-3} \\times (\\cos ${a1}^\\circ - \\cos ${a2}^\\circ) \\approx ${sq(W, "mJ")}.$$

**检验。** 从顺着磁场转到逆着磁场需要的功最多，为 $2mB = ${2 * m * B}\\ \\mathrm{mJ}$。✓`,
      ),
    );
  },
};

const gradientCases: readonly (readonly [number, number])[] = [
  [2, 5],
  [0.5, 20],
  [1, 10],
  [3, 4],
  [0.2, 50],
  [5, 2],
  [1.5, 8],
  [4, 3],
  [0.8, 15],
  [2.5, 6],
  [6, 1.5],
  [0.4, 30],
];

/** gradientExplanation teaches the force on a dipole in a non-uniform field, without repeating the list of the first point. */
const gradientExplanation = t(
  `In a uniform field the forces on opposite sides of a loop cancel, and a dipole only turns. Where the field is **stronger on one side**, they no longer cancel, and there is a net force. Since the force is the downhill slope of the energy $U = -\\vec m \\cdot \\vec B$, a dipole along $z$ in a field whose $z$-component changes along $z$ feels

$$F_z = m_z\\frac{\\partial B_z}{\\partial z}.$$

A dipole aligned with the field is pulled **towards stronger field**; one pointing against it is pushed away. This is how a magnet picks up a nail, and how the Stern–Gerlach magnet splits a beam of atoms.

> **Watch out.** $\\mathrm{A\\cdot m^2}\\times\\mathrm{T/m}$ gives newtons: turn them into millinewtons only at the end.`,
  `在匀强磁场中，线圈两侧受的力相互抵消，偶极子只会转动。若磁场**一侧较强**，这些力不再抵消，便有合力。力等于能量 $U = -\\vec m \\cdot \\vec B$ 沿位置下降的快慢，所以沿 $z$ 方向的偶极子处在 $z$ 分量沿 $z$ 变化的磁场中，受力

$$F_z = m_z\\frac{\\partial B_z}{\\partial z}.$$

顺着磁场的偶极子被拉向**磁场较强处**，逆着磁场的被推开。磁铁吸起铁钉、施特恩–格拉赫磁铁把原子束分开，都是这个道理。

> **注意。** $\\mathrm{A\\cdot m^2}\\times\\mathrm{T/m}$ 得到的单位是牛顿，最后再换算成毫牛。`,
);

const gradientKP: KnowledgePointDef = {
  id: "force-on-a-dipole-in-a-gradient",
  title: t("The force in a non-uniform field", "非匀强场中的力"),
  explanation: gradientExplanation,
  generate(rng) {
    const [m, g] = rng.cycle(gradientCases);
    const F = m * g * 1000;
    return ask(
      t(
        `A magnetic dipole of moment $${m}\\ \\mathrm{A \\cdot m^2}$ points along $z$, in a field whose $z$-component changes at $${g}\\ \\mathrm{T/m}$ along $z$. What force acts on it, in mN?`,
        `磁矩为 $${m}\\ \\mathrm{A \\cdot m^2}$ 的磁偶极子沿 $z$ 方向，所处磁场的 $z$ 分量沿 $z$ 方向的变化率为 $${g}\\ \\mathrm{T/m}$。它受到的力是多少（mN）？`,
      ),
      F,
      "mN",
      [
        slip(m * g, t("Turn newtons into millinewtons: multiply by 1000.", "牛顿换成毫牛要乘以 1000。")),
        slip(
          F / 2,
          t(
            "$F_z = m\\frac{\\partial B_z}{\\partial z}$ has no factor $\\frac{1}{2}$.",
            "$F_z = m\\frac{\\partial B_z}{\\partial z}$ 中没有系数 $\\frac{1}{2}$。",
          ),
        ),
      ],
      t(
        `$$F_z = m\\frac{\\partial B_z}{\\partial z} = ${m} \\times ${g} = ${s(m * g)}\\ \\mathrm{N} \\approx ${sq(F, "mN")}.$$

**Check.** $\\mathrm{A \\cdot m^2} \\times \\mathrm{T/m} = \\mathrm{A \\cdot m \\cdot T} = \\mathrm{N}$, the unit of $F = ILB$. ✓`,
        `$$F_z = m\\frac{\\partial B_z}{\\partial z} = ${m} \\times ${g} = ${s(m * g)}\\ \\mathrm{N} \\approx ${sq(F, "mN")}.$$

**检验。** $\\mathrm{A \\cdot m^2} \\times \\mathrm{T/m} = \\mathrm{A \\cdot m \\cdot T} = \\mathrm{N}$，与 $F = ILB$ 的单位相同。✓`,
      ),
    );
  },
};

/** magneticDipolesInFields asks the torque on a current loop, the work to turn a dipole and the force on it in a non-uniform field. */
export const magneticDipolesInFields: TopicDef = {
  id: "magnetic-dipoles-in-fields",
  title: t("Magnetic dipoles in fields", "磁场中的磁偶极子"),
  summary: t(
    "The moment m = NIA of a current loop, the torque m × B, the energy −m·B and the work to turn it, and the force m ∂B/∂z in a non-uniform field.",
    "通电线圈的磁矩 m = NIA、力矩 m × B、能量 −m·B 及转动它所做的功，以及非匀强场中的力 m ∂B/∂z。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lorentz-force-and-current-density"],
  encompasses: [],
  intro: t(
    `A compass needle, a motor's coil and a spinning electron all behave as magnetic dipoles. A uniform field only turns them; a field that changes in space also pulls them.

Torque, energy and force all come from one vector, the magnetic moment.`,
    `指南针、电动机的线圈和自旋的电子都表现为磁偶极子。匀强磁场只让它们转动；空间上变化的磁场还会拉动它们。

力矩、能量和力都来自同一个矢量：磁矩。`,
  ),
  knowledgePoints: [torqueKP, turnKP, gradientKP],
};

// The magnetic moment of spinning charges

const spinCases: readonly (readonly [number, number, number, "ring" | "disc" | "shell"])[] = [
  [2, 100, 10, "ring"],
  [5, 50, 4, "disc"],
  [1, 200, 20, "shell"],
  [3, 60, 5, "ring"],
  [10, 30, 8, "disc"],
  [4, 120, 6, "shell"],
  [6, 40, 15, "ring"],
  [8, 25, 10, "disc"],
  [2, 300, 3, "shell"],
  [7, 80, 2, "ring"],
  [1, 500, 12, "disc"],
  [5, 90, 9, "shell"],
];

const spinFactor = { ring: 2, disc: 4, shell: 3 } as const;

const spinKP: KnowledgePointDef = {
  id: "moment-of-spinning-charge",
  title: t("Spinning rings, discs and shells", "转动的圆环、圆盘和球壳"),
  explanation: t(
    `A charge $Q$ spinning at angular velocity $\\omega$ is a set of current loops. A ring of radius $R$ is one loop: its current is $I = \\frac{Q\\omega}{2\\pi}$, so

$$m = I\\pi R^2 = \\frac{Q\\omega R^2}{2}.$$

Charge nearer the axis sweeps smaller loops, so spread charge has a smaller moment for the same $Q$, $\\omega$ and $R$: integrating gives $\\frac{Q\\omega R^2}{4}$ for a uniform **disc** and $\\frac{Q\\omega R^2}{3}$ for a uniform spherical **shell**.

> **Watch out.** Only a ring has all its charge at radius $R$; a disc or shell gives less than $\\frac{Q\\omega R^2}{2}$.`,
    `以角速度 $\\omega$ 转动的电荷 $Q$ 就是一组电流环。半径为 $R$ 的圆环是一个电流环：电流 $I = \\frac{Q\\omega}{2\\pi}$，所以

$$m = I\\pi R^2 = \\frac{Q\\omega R^2}{2}.$$

离轴较近的电荷扫过的环较小，所以在 $Q$、$\\omega$、$R$ 相同时，分布开的电荷磁矩较小：积分得均匀**圆盘**为 $\\frac{Q\\omega R^2}{4}$，均匀**球壳**为 $\\frac{Q\\omega R^2}{3}$。

> **注意。** 只有圆环的电荷全部在半径 $R$ 处；圆盘或球壳的磁矩都小于 $\\frac{Q\\omega R^2}{2}$。`,
  ),
  generate(rng) {
    const [Qu, w, Rcm, kind] = rng.cycle(spinCases);
    const f = spinFactor[kind];
    const base = Qu * 1e-6 * w * (Rcm / 100) ** 2;
    const m = (base / f) * 1e6;
    const body = {
      ring: t("a thin ring", "细圆环"),
      disc: t("a flat disc, charged uniformly over its face", "面电荷均匀分布的薄圆盘"),
      shell: t("a thin spherical shell, charged uniformly", "面电荷均匀分布的薄球壳"),
    }[kind];
    return ask(
      t(
        `A charge of $${Qu}\\ \\mathrm{\\mu C}$ is spread over ${body.en} of radius $${Rcm}\\ \\mathrm{cm}$, which spins at $${w}\\ \\mathrm{rad/s}$ about its axis. What is its magnetic moment, in units of $10^{-6}\\ \\mathrm{A \\cdot m^2}$?`,
        `$${Qu}\\ \\mathrm{\\mu C}$ 的电荷分布在半径为 $${Rcm}\\ \\mathrm{cm}$ 的${body["zh-CN"]}上，它绕自身的轴以 $${w}\\ \\mathrm{rad/s}$ 转动。它的磁矩是多少？（以 $10^{-6}\\ \\mathrm{A \\cdot m^2}$ 为单位）`,
      ),
      m,
      "",
      [
        slip(
          kind === "ring" ? (base / 4) * 1e6 : (base / 2) * 1e6,
          t(
            kind === "ring"
              ? "All of a ring's charge is at radius $R$: $m = \\frac{Q\\omega R^2}{2}$."
              : "Only a ring has all its charge at radius $R$; spread charge sweeps smaller loops.",
            kind === "ring"
              ? "圆环的电荷全部在半径 $R$ 处：$m = \\frac{Q\\omega R^2}{2}$。"
              : "只有圆环的电荷全部在半径 $R$ 处；分布开的电荷扫过的环较小。",
          ),
        ),
        slip(
          base * 1e6,
          t(
            "The current of a ring is $\\frac{Q\\omega}{2\\pi}$, and $\\pi R^2$ is its area: they leave a $\\frac{1}{2}$.",
            "圆环的电流是 $\\frac{Q\\omega}{2\\pi}$，面积是 $\\pi R^2$：两者相乘留下 $\\frac{1}{2}$。",
          ),
        ),
      ],
      t(
        `For ${body.en}, $m = \\frac{Q\\omega R^2}{${f}}$:

$$m = \\frac{${Qu} \\times 10^{-6} \\times ${w} \\times ${Rcm / 100}^2}{${f}} \\approx ${s(m)} \\times 10^{-6}\\ \\mathrm{A \\cdot m^2}.$$

**Check.** Ring, shell and disc rank $\\frac{1}{2} > \\frac{1}{3} > \\frac{1}{4}$, by how far their charge lies from the axis. ✓`,
        `对${body["zh-CN"]}，$m = \\frac{Q\\omega R^2}{${f}}$：

$$m = \\frac{${Qu} \\times 10^{-6} \\times ${w} \\times ${Rcm / 100}^2}{${f}} \\approx ${s(m)} \\times 10^{-6}\\ \\mathrm{A \\cdot m^2}.$$

**检验。** 圆环、球壳、圆盘依次为 $\\frac{1}{2} > \\frac{1}{3} > \\frac{1}{4}$，按电荷离轴的远近排列。✓`,
      ),
    );
  },
};

const gyroCases: readonly (readonly [number, number])[] = [
  [2, 10],
  [5, 4],
  [1, 50],
  [8, 2],
  [3, 30],
  [10, 5],
  [6, 12],
  [4, 8],
  [12, 3],
  [7, 20],
  [9, 6],
  [15, 25],
];

const gyroKP: KnowledgePointDef = {
  id: "gyromagnetic-ratio",
  title: t("The gyromagnetic ratio", "旋磁比"),
  explanation: t(
    `A spinning body with its mass and its charge spread the same way has magnetic moment and angular momentum in a fixed ratio, the **gyromagnetic ratio**:

$$\\frac{m}{L} = \\frac{Q}{2M}.$$

For a ring, $m = \\frac{Q\\omega R^2}{2}$ and $L = MR^2\\omega$; for any such shape both pick up the same factor. The electron's spin breaks this rule: its ratio is about twice as large, $g \\approx 2$.

> **Watch out.** The ratio is $\\frac{Q}{2M}$, not $\\frac{Q}{M}$, and it holds only when charge and mass are spread alike.`,
    `质量和电荷分布方式相同的转动物体，其磁矩与角动量之比为定值，即**旋磁比**：

$$\\frac{m}{L} = \\frac{Q}{2M}.$$

对圆环，$m = \\frac{Q\\omega R^2}{2}$，$L = MR^2\\omega$；对任何这样的形状，两者都带有相同的系数。电子的自旋打破了这一规律：它的比值约大一倍，$g \\approx 2$。

> **注意。** 比值是 $\\frac{Q}{2M}$，不是 $\\frac{Q}{M}$，并且只在电荷与质量分布相同时成立。`,
  ),
  generate(rng) {
    const [Qu, Mg] = rng.cycle(gyroCases);
    const ratio = ((Qu * 1e-6) / (2 * Mg * 1e-3)) * 1000;
    return ask(
      t(
        `A ring of mass $${Mg}\\ \\mathrm{g}$ carries $${Qu}\\ \\mathrm{\\mu C}$ spread evenly round it and spins about its axis. What is the ratio $\\frac{m}{L}$ of its magnetic moment to its angular momentum, in units of $10^{-3}\\ \\mathrm{C/kg}$?`,
        `质量为 $${Mg}\\ \\mathrm{g}$ 的圆环上均匀分布着 $${Qu}\\ \\mathrm{\\mu C}$ 的电荷，绕自身的轴转动。它的磁矩与角动量之比 $\\frac{m}{L}$ 是多少？（以 $10^{-3}\\ \\mathrm{C/kg}$ 为单位）`,
      ),
      ratio,
      "",
      [
        slip(
          2 * ratio,
          t(
            "$m = \\frac{Q\\omega R^2}{2}$ but $L = MR^2\\omega$: the ratio is $\\frac{Q}{2M}$.",
            "$m = \\frac{Q\\omega R^2}{2}$，而 $L = MR^2\\omega$：比值为 $\\frac{Q}{2M}$。",
          ),
        ),
      ],
      t(
        `$$\\frac{m}{L} = \\frac{\\frac{1}{2}Q\\omega R^2}{MR^2\\omega} = \\frac{Q}{2M} = \\frac{${Qu} \\times 10^{-6}}{2 \\times ${Mg / 1000}} \\approx ${s(ratio)} \\times 10^{-3}\\ \\mathrm{C/kg}.$$

**Check.** The speed and radius cancel: the ratio depends only on the charge and the mass. ✓`,
        `$$\\frac{m}{L} = \\frac{\\frac{1}{2}Q\\omega R^2}{MR^2\\omega} = \\frac{Q}{2M} = \\frac{${Qu} \\times 10^{-6}}{2 \\times ${Mg / 1000}} \\approx ${s(ratio)} \\times 10^{-3}\\ \\mathrm{C/kg}.$$

**检验。** 角速度和半径都约去了：比值只取决于电荷和质量。✓`,
      ),
    );
  },
};

const ringCurrentCases: readonly (readonly [number, number])[] = [
  [2, 100],
  [5, 40],
  [1, 300],
  [10, 20],
  [3, 150],
  [8, 50],
  [4, 75],
  [6, 60],
  [12, 25],
  [7, 90],
  [9, 35],
  [15, 10],
];

const ringCurrentKP: KnowledgePointDef = {
  id: "current-of-a-spinning-charge",
  title: t("The current of a spinning charge", "转动电荷形成的电流"),
  explanation: t(
    `A charge $Q$ going round once in a period $T = \\frac{2\\pi}{\\omega}$ passes any point of its path once per turn, so it makes a current

$$I = \\frac{Q}{T} = \\frac{Q\\omega}{2\\pi}.$$

This is how a spinning ring, or an electron in orbit, becomes a current loop. Its moment is then $m = I\\pi R^2$.

> **Watch out.** Divide by the period, not multiply by $\\omega$ alone: $I = \\frac{Q\\omega}{2\\pi}$ has a $2\\pi$.`,
    `电荷 $Q$ 在周期 $T = \\frac{2\\pi}{\\omega}$ 内转一圈，每转一圈经过路径上任一点一次，所以形成电流

$$I = \\frac{Q}{T} = \\frac{Q\\omega}{2\\pi}.$$

转动的圆环或绕核运动的电子就是这样成为电流环的。其磁矩为 $m = I\\pi R^2$。

> **注意。** 要除以周期，而不是只乘以 $\\omega$：$I = \\frac{Q\\omega}{2\\pi}$ 中有 $2\\pi$。`,
  ),
  generate(rng) {
    const [Qu, w] = rng.cycle(ringCurrentCases);
    const I = (Qu * w) / (2 * Math.PI);
    return ask(
      t(
        `A ring carrying $${Qu}\\ \\mathrm{\\mu C}$ spins about its axis at $${w}\\ \\mathrm{rad/s}$. What current does the spinning charge make, in µA?`,
        `带电 $${Qu}\\ \\mathrm{\\mu C}$ 的圆环绕自身的轴以 $${w}\\ \\mathrm{rad/s}$ 转动。转动的电荷形成多大的电流（µA）？`,
      ),
      I,
      "µA",
      [
        slip(
          Qu * w,
          t(
            "The charge passes once per period $T = \\frac{2\\pi}{\\omega}$: divide by $2\\pi$.",
            "电荷每个周期 $T = \\frac{2\\pi}{\\omega}$ 经过一次：要除以 $2\\pi$。",
          ),
        ),
      ],
      t(
        `$$I = \\frac{Q\\omega}{2\\pi} = \\frac{${Qu} \\times ${w}}{2\\pi}\\ \\mathrm{\\mu A} \\approx ${sq(I, "µA")}.$$

**Check.** The period is $\\frac{2\\pi}{${w}} = ${s((2 * Math.PI) / w)}\\ \\mathrm{s}$, and $\\frac{${Qu}\\ \\mathrm{\\mu C}}{${s((2 * Math.PI) / w)}\\ \\mathrm{s}}$ is the same current. ✓`,
        `$$I = \\frac{Q\\omega}{2\\pi} = \\frac{${Qu} \\times ${w}}{2\\pi}\\ \\mathrm{\\mu A} \\approx ${sq(I, "µA")}.$$

**检验。** 周期为 $\\frac{2\\pi}{${w}} = ${s((2 * Math.PI) / w)}\\ \\mathrm{s}$，$\\frac{${Qu}\\ \\mathrm{\\mu C}}{${s((2 * Math.PI) / w)}\\ \\mathrm{s}}$ 是同样的电流。✓`,
      ),
    );
  },
};

/** spinningCharges asks the current and the magnetic moment of spinning charge and the gyromagnetic ratio. */
export const spinningCharges: TopicDef = {
  id: "magnetic-moment-of-spinning-charges",
  title: t("The magnetic moment of spinning charges", "转动电荷的磁矩"),
  summary: t(
    "The current Qω/2π of a spinning charge, the magnetic moments of spinning rings, discs and shells, and the gyromagnetic ratio Q/2M.",
    "转动电荷形成的电流 Qω/2π、转动的圆环、圆盘和球壳的磁矩，以及旋磁比 Q/2M。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["magnetic-dipoles-in-fields"],
  encompasses: [],
  intro: t(
    `Set a charged body spinning and it becomes a magnet: its moving charge is a current, and the current goes round in loops.

The same reckoning, applied to the orbit of an electron, links atomic magnetism to angular momentum.`,
    `让带电物体转动起来，它就成了磁体：运动的电荷就是电流，而电流在环路中流动。

把同样的计算用于电子的轨道运动，就把原子的磁性与角动量联系了起来。`,
  ),
  knowledgePoints: [ringCurrentKP, spinKP, gyroKP],
};
