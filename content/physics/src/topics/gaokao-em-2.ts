import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a second set of exam topics of electricity and magnetism, calculations in parts in the style of the papers.

const n = (x: number | string): Q => toQ(String(x));
const g = n(10);
const half = n("0.5");

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

// Work and potential in an electric field

const workCases = [
  [-2, -6, 9],
  [3, 6, -12],
  [-4, 8, -4],
  [5, -10, 20],
  [2, 4, 6],
  [-1, -3, 5],
  [4, -8, 12],
  [-5, 15, -5],
  [1, 2, -6],
  [-3, -9, 3],
  [2, -6, 10],
  [-2, 8, -2],
] as const;

const fieldCases = [
  [60, 3, 1],
  [100, 5, 2],
  [120, 4, 3],
  [80, 4, 1],
  [200, 10, 4],
  [90, 6, 2],
  [150, 5, 3],
  [40, 2, 1],
  [240, 8, 6],
  [300, 10, 5],
  [180, 6, 4],
  [50, 5, 2],
] as const;

const workExplanation = t(
  `When the field moves a charge $q$ from $A$ to $B$, its work fixes the potential difference:

$$W_{AB} = qU_{AB}, \\qquad U_{AB} = \\varphi_A - \\varphi_B.$$

Work by the field is the loss of potential energy, $W_{AB} = E_{pA} - E_{pB}$, and it depends only on the endpoints, so $U_{AC} = U_{AB} + U_{BC}$. In a **uniform** field, the potential falls evenly along a field line: $U = Ed$, with $d$ measured along the field.

> **Watch out.** Keep the signs: $q$, $W$ and $U$ each carry one. A negative charge on which the field does negative work moves to a **higher** potential.`,
  `电场力把电荷 $q$ 从 $A$ 移到 $B$ 所做的功决定了两点间的电势差：

$$W_{AB} = qU_{AB}, \\qquad U_{AB} = \\varphi_A - \\varphi_B.$$

电场力做的功等于电势能的减少量，$W_{AB} = E_{pA} - E_{pB}$，只与始末位置有关，所以 $U_{AC} = U_{AB} + U_{BC}$。在**匀强**电场中，沿电场线电势均匀降低：$U = Ed$，$d$ 是沿电场方向的距离。

> **注意。** $q$、$W$、$U$ 都要带符号代入。电场力对负电荷做负功时，负电荷移向电势**更高**的地方。`,
);

const microC = (x: number): string => `${x}\\times10^{-6}\\ \\mathrm{C}`;
const tenthMilliJ = (x: number): string => `${x}\\times10^{-4}\\ \\mathrm{J}`;

const workKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Potential differences from the work of the field", "由电场力做功求电势差"),
  explanation: workExplanation,
  generate(rng) {
    const [q, wab, wbc] = rng.cycle(workCases);
    const uab = n(100 * wab).div(n(q));
    const uac = n(100 * (wab + wbc)).div(n(q));
    const phiA = uab;
    return multistep(
      {
        prompt: t(
          `A point charge $q = ${microC(q)}$ is moved in an electric field from $A$ to $B$, and the field does work $W_{AB} = ${tenthMilliJ(wab)}$ on it. It is then moved from $B$ to $C$, and the field does work $W_{BC} = ${tenthMilliJ(wbc)}$.`,
          `把点电荷 $q = ${microC(q)}$ 在电场中从 $A$ 点移到 $B$ 点，电场力做功 $W_{AB} = ${tenthMilliJ(wab)}$；再从 $B$ 点移到 $C$ 点，电场力做功 $W_{BC} = ${tenthMilliJ(wbc)}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the potential difference $U_{AB}$?", "$A$、$B$ 两点间的电势差 $U_{AB}$ 是多少？"),
            answer: uab,
            unit: "V",
            mistakes: [
              {
                value: uab.neg(),
                why: t("Divide with the signs: $U_{AB} = \\frac{W_{AB}}{q}$.", "带符号相除：$U_{AB} = \\frac{W_{AB}}{q}$。"),
              },
            ],
            solution: t(
              `The work of the field gives the potential difference, signs and all:

$$U_{AB} = \\frac{W_{AB}}{q} = \\frac{${wab}\\times10^{-4}}{${q}\\times10^{-6}}\\ \\mathrm{V} ${approx(uab)} ${qty(uab, "V")}.$$

**Check.** $qU_{AB} = ${q}\\times10^{-6}\\times(${show(uab)}) = ${wab}\\times10^{-4}\\ \\mathrm{J} = W_{AB}$. ✓`,
              `由电场力做功求电势差，符号一并代入：

$$U_{AB} = \\frac{W_{AB}}{q} = \\frac{${wab}\\times10^{-4}}{${q}\\times10^{-6}}\\ \\mathrm{V} ${approx(uab)} ${qty(uab, "V")}.$$

**检验。** $qU_{AB} = ${q}\\times10^{-6}\\times(${show(uab)}) = ${wab}\\times10^{-4}\\ \\mathrm{J} = W_{AB}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("Taking the potential of $C$ as zero, what is the potential of $A$?", "取 $C$ 点电势为零，$A$ 点的电势是多少？"),
            answer: uac,
            unit: "V",
            mistakes: [
              {
                value: phiA,
                why: t(
                  "$\\varphi_A = U_{AC} = U_{AB} + U_{BC}$: add the second stage.",
                  "$\\varphi_A = U_{AC} = U_{AB} + U_{BC}$：还要加上第二段。",
                ),
              },
              {
                value: uac.neg(),
                why: t(
                  "$U_{AC} = \\varphi_A - \\varphi_C$, so with $\\varphi_C = 0$, $\\varphi_A = U_{AC}$.",
                  "$U_{AC} = \\varphi_A - \\varphi_C$，$\\varphi_C = 0$ 时 $\\varphi_A = U_{AC}$。",
                ),
              },
            ],
            solution: t(
              `The work from $A$ to $C$ is the sum, $W_{AC} = (${wab}) + (${wbc}) = ${wab + wbc}\\times10^{-4}\\ \\mathrm{J}$, so

$$\\varphi_A = \\varphi_C + U_{AC} = 0 + \\frac{W_{AC}}{q} = \\frac{${wab + wbc}\\times10^{-4}}{${q}\\times10^{-6}}\\ \\mathrm{V} ${approx(uac)} ${qty(uac, "V")}.$$

**Check.** $U_{BC} = \\frac{W_{BC}}{q} = ${show(n(100 * wbc).div(n(q)))}\\ \\mathrm{V}$, and $U_{AB} + U_{BC} = ${show(uab)} + (${show(n(100 * wbc).div(n(q)))}) = ${show(uac)}\\ \\mathrm{V}$. ✓`,
              `从 $A$ 到 $C$ 电场力做功 $W_{AC} = (${wab}) + (${wbc}) = ${wab + wbc}\\times10^{-4}\\ \\mathrm{J}$，所以

$$\\varphi_A = \\varphi_C + U_{AC} = 0 + \\frac{W_{AC}}{q} = \\frac{${wab + wbc}\\times10^{-4}}{${q}\\times10^{-6}}\\ \\mathrm{V} ${approx(uac)} ${qty(uac, "V")}.$$

**检验。** $U_{BC} = \\frac{W_{BC}}{q} = ${show(n(100 * wbc).div(n(q)))}\\ \\mathrm{V}$，$U_{AB} + U_{BC} = ${show(uab)} + (${show(n(100 * wbc).div(n(q)))}) = ${show(uac)}\\ \\mathrm{V}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const workHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Field strength and potentials in a uniform field", "匀强电场中的场强与电势"),
  explanation: workExplanation,
  generate(rng) {
    const [U, d, x] = rng.cycle(fieldCases);
    const E = n(U).div(n(d).div(n(100)));
    const phiC = n(U).mul(n(1).sub(n(x).div(n(d))));
    return multistep(
      {
        prompt: t(
          `In a uniform electric field, $A$ and $B$ lie on one field line, $${qty(d, "cm")}$ apart, the field pointing from $A$ to $B$, and $U_{AB} = ${qty(U, "V")}$. Point $C$ lies on the segment $AB$, $${qty(x, "cm")}$ from $A$.`,
          `匀强电场中，$A$、$B$ 两点在同一条电场线上，相距 $${qty(d, "cm")}$，电场方向由 $A$ 指向 $B$，$U_{AB} = ${qty(U, "V")}$。$C$ 点在线段 $AB$ 上，距 $A$ 点 $${qty(x, "cm")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the field strength?", "电场强度是多大？"),
            answer: E,
            unit: "V/m",
            mistakes: [{ value: n(U).div(n(d)), why: t("Change centimetres to metres.", "厘米要换算成米。") }],
            solution: t(
              `Along a field line of a uniform field, $U = Ed$, with $d = ${show(n(d).div(n(100)))}\\ \\mathrm{m}$:

$$E = \\frac{U_{AB}}{d} = \\frac{${U}}{${show(n(d).div(n(100)))}} ${approx(E)} ${qty(E, "V/m")}.$$

**Check.** $Ed = ${show(E)}\\times${show(n(d).div(n(100)))} = ${U}\\ \\mathrm{V}$. ✓`,
              `匀强电场中沿电场线 $U = Ed$，$d = ${show(n(d).div(n(100)))}\\ \\mathrm{m}$：

$$E = \\frac{U_{AB}}{d} = \\frac{${U}}{${show(n(d).div(n(100)))}} ${approx(E)} ${qty(E, "V/m")}.$$

**检验。** $Ed = ${show(E)}\\times${show(n(d).div(n(100)))} = ${U}\\ \\mathrm{V}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("Taking the potential of $B$ as zero, what is the potential of $C$?", "取 $B$ 点电势为零，$C$ 点的电势是多少？"),
            answer: phiC,
            unit: "V",
            mistakes: [
              {
                value: n(U).mul(n(x)).div(n(d)),
                why: t(
                  "That is $U_{AC}$; $\\varphi_C$ is measured from $B$: $U_{CB} = E\\cdot CB$.",
                  "那是 $U_{AC}$；$\\varphi_C$ 要从 $B$ 算起：$U_{CB} = E\\cdot CB$。",
                ),
              },
            ],
            solution: t(
              `$C$ is $${d} - ${x} = ${d - x}\\ \\mathrm{cm}$ from $B$, upstream along the field, so it is higher than $B$ by

$$U_{CB} = E\\cdot CB = ${show(E)}\\times${show(n(d - x).div(n(100)))} ${approx(phiC)} ${show(phiC)}\\ \\mathrm{V}, \\qquad \\varphi_C = U_{CB} + \\varphi_B = ${qty(phiC, "V")}.$$

**Check.** $\\varphi_A = ${U}\\ \\mathrm{V}$ and $\\varphi_B = 0$; $C$, between them, is in between: $0 < ${show(phiC)} < ${U}$. ✓`,
              `$C$ 距 $B$ 为 $${d} - ${x} = ${d - x}\\ \\mathrm{cm}$，沿电场线在 $B$ 的上游，比 $B$ 高

$$U_{CB} = E\\cdot CB = ${show(E)}\\times${show(n(d - x).div(n(100)))} ${approx(phiC)} ${show(phiC)}\\ \\mathrm{V}, \\qquad \\varphi_C = U_{CB} + \\varphi_B = ${qty(phiC, "V")}.$$

**检验。** $\\varphi_A = ${U}\\ \\mathrm{V}$，$\\varphi_B = 0$；$C$ 在两点之间，电势也介于两者之间：$0 < ${show(phiC)} < ${U}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoWorkAndPotential asks potential differences and potentials from the work of the field, and a uniform field's strength. */
export const gaokaoWorkAndPotential = examTopic(
  "gaokao-work-and-potential",
  t("Gaokao: Work and Potential in an Electric Field", "高考：电场力做功与电势"),
  t(
    "Exam questions on the work of an electric field: potential differences and potentials from the work done on a charge, and the strength and potentials of a uniform field.",
    "电场力做功的高考题：由电场力对电荷做的功求电势差和电势，以及匀强电场的场强和各点电势。",
  ),
  "electricity-and-magnetism",
  ["uniform-field-and-potential-difference"],
  ["electric-potential"],
  t(
    "$W_{AB} = qU_{AB}$ with every sign kept: the papers test it with negative charges and negative work.",
    "$W_{AB} = qU_{AB}$，每个符号都要保留：高考常用负电荷和负功来考查。",
  ),
  [workKp, workHarderKp],
);

// A charged ball on a string in a field

const ballCases = [
  [3, 1],
  [4, 2],
  [6, 3],
  [2, 1],
  [8, 2],
  [5, 1],
  [9, 3],
  [12, 4],
  [6, 1],
  [10, 5],
  [3, 2],
  [8, 4],
] as const;

const angles = [
  { deg: 37, sin: "0.6", cos: "0.8" },
  { deg: 53, sin: "0.8", cos: "0.6" },
] as const;

const ballExplanation = t(
  `A charged ball hangs from a light string in a **horizontal** uniform field and comes to rest with the string at an angle $\\theta$ to the vertical. Three forces balance: the weight $mg$, the electric force $qE$ and the tension $T$:

$$\\tan\\theta = \\frac{qE}{mg}, \\qquad T = \\frac{mg}{\\cos\\theta}.$$

If the string is cut, the weight and the electric force remain, and their resultant is constant, equal and opposite to the old tension. The ball moves from rest in a **straight line** along the string's old direction, with $a = \\frac{g}{\\cos\\theta}$.

> **Watch out.** After the string is cut the ball does not fall straight down: the electric force still acts on it.`,
  `带电小球用轻绳悬挂在**水平**方向的匀强电场中，静止时绳与竖直方向成 $\\theta$ 角。小球受重力 $mg$、电场力 $qE$ 和绳的拉力 $T$ 三力平衡：

$$\\tan\\theta = \\frac{qE}{mg}, \\qquad T = \\frac{mg}{\\cos\\theta}.$$

剪断绳后，重力和电场力不变，它们的合力恒定，与原来的拉力等大反向。小球由静止开始沿原来绳的方向做**匀加速直线运动**，加速度 $a = \\frac{g}{\\cos\\theta}$。

> **注意。** 剪断绳后小球并不竖直下落：电场力仍然作用在它上面。`,
);

const ballScene = (m: number, q: number, deg: number, sin: string, cos: string): Text =>
  t(
    `A small ball of mass $${qty(m, "g")}$ and charge $+${q}\\times10^{-6}\\ \\mathrm{C}$ hangs from a light insulating string in a horizontal uniform electric field. At rest, the string makes $${deg}^\\circ$ with the vertical. Take $g = ${qty(10, "m/s^2")}$, $\\sin ${deg}^\\circ = ${sin}$ and $\\cos ${deg}^\\circ = ${cos}$.`,
    `质量为 $${qty(m, "g")}$、电荷量为 $+${q}\\times10^{-6}\\ \\mathrm{C}$ 的小球用绝缘轻绳悬挂在水平方向的匀强电场中，静止时绳与竖直方向的夹角为 $${deg}^\\circ$。取 $g = ${qty(10, "m/s^2")}$，$\\sin ${deg}^\\circ = ${sin}$，$\\cos ${deg}^\\circ = ${cos}$。`,
  );

const ballKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Field strength and tension at equilibrium", "平衡时的场强与绳的拉力"),
  explanation: ballExplanation,
  generate(rng) {
    const [m, q] = rng.cycle(ballCases);
    const ang = rng.pick(angles);
    const mg = n(m).div(n(1000)).mul(g);
    const tan = n(ang.sin).div(n(ang.cos));
    const E = mg.mul(tan).div(n(q).div(n(1000000)));
    const T = mg.div(n(ang.cos));
    return multistep({ prompt: ballScene(m, q, ang.deg, ang.sin, ang.cos) }, [
      part(
        quantityProblem({
          prompt: t("What is the strength of the field?", "电场强度是多大？"),
          answer: E,
          unit: "N/C",
          mistakes: [
            {
              value: mg.div(tan).div(n(q).div(n(1000000))),
              why: t(
                "$\\tan\\theta = \\frac{qE}{mg}$: the electric force is opposite the angle.",
                "$\\tan\\theta = \\frac{qE}{mg}$：电场力是角的对边。",
              ),
            },
          ],
          solution: t(
            `The weight is $mg = ${show(mg)}\\ \\mathrm{N}$. The three forces balance, so the electric force is $qE = mg\\tan\\theta = ${show(mg)}\\times${show(tan)} = ${show(mg.mul(tan))}\\ \\mathrm{N}$, and

$$E = \\frac{mg\\tan\\theta}{q} = \\frac{${show(mg.mul(tan))}}{${q}\\times10^{-6}} ${approx(E)} ${qty(E, "N/C")}.$$

**Check.** $\\frac{qE}{mg} = \\frac{${show(mg.mul(tan))}}{${show(mg)}} = ${show(tan)} = \\tan ${ang.deg}^\\circ$. ✓`,
            `重力 $mg = ${show(mg)}\\ \\mathrm{N}$。三力平衡，电场力 $qE = mg\\tan\\theta = ${show(mg)}\\times${show(tan)} = ${show(mg.mul(tan))}\\ \\mathrm{N}$，所以

$$E = \\frac{mg\\tan\\theta}{q} = \\frac{${show(mg.mul(tan))}}{${q}\\times10^{-6}} ${approx(E)} ${qty(E, "N/C")}.$$

**检验。** $\\frac{qE}{mg} = \\frac{${show(mg.mul(tan))}}{${show(mg)}} = ${show(tan)} = \\tan ${ang.deg}^\\circ$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the tension in the string?", "绳的拉力是多大？"),
          answer: T,
          unit: "N",
          mistakes: [
            {
              value: mg.mul(n(ang.cos)),
              why: t(
                "The vertical part of the tension balances the weight: $T\\cos\\theta = mg$.",
                "拉力的竖直分力与重力平衡：$T\\cos\\theta = mg$。",
              ),
            },
          ],
          solution: t(
            `Vertically, the tension's component balances the weight, $T\\cos\\theta = mg$:

$$T = \\frac{mg}{\\cos\\theta} = \\frac{${show(mg)}}{${ang.cos}} ${approx(T)} ${qty(T, "N")}.$$

**Check.** $T^2 = (mg)^2 + (qE)^2$: $${show(T)}^2 = ${show(T.pow(2))}$ and $${show(mg)}^2 + ${show(mg.mul(tan))}^2 = ${show(mg.pow(2).add(mg.mul(tan).pow(2)))}$. ✓`,
            `竖直方向，拉力的分力与重力平衡，$T\\cos\\theta = mg$：

$$T = \\frac{mg}{\\cos\\theta} = \\frac{${show(mg)}}{${ang.cos}} ${approx(T)} ${qty(T, "N")}.$$

**检验。** $T^2 = (mg)^2 + (qE)^2$：$${show(T)}^2 = ${show(T.pow(2))}$，$${show(mg)}^2 + ${show(mg.mul(tan))}^2 = ${show(mg.pow(2).add(mg.mul(tan).pow(2)))}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const ballHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The motion after the string is cut", "剪断绳后的运动"),
  explanation: ballExplanation,
  generate(rng) {
    const [m, q] = rng.cycle(ballCases);
    const ang = rng.pick(angles);
    const time = n(rng.pick(["0.2", "0.4", "0.5", "1"] as const));
    const a = g.div(n(ang.cos));
    const s = half.mul(a).mul(time.pow(2));
    return multistep(
      {
        prompt: t(
          `${ballScene(m, q, ang.deg, ang.sin, ang.cos).en} The string is then cut.`,
          `${ballScene(m, q, ang.deg, ang.sin, ang.cos)["zh-CN"]}现将绳剪断。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the size of the ball's acceleration after the string is cut?", "剪断绳后小球加速度的大小是多少？"),
            answer: a,
            unit: "m/s^2",
            mistakes: [
              {
                value: g,
                why: t(
                  "The electric force still acts: the resultant is $\\frac{mg}{\\cos\\theta}$.",
                  "电场力仍然存在：合力为 $\\frac{mg}{\\cos\\theta}$。",
                ),
              },
            ],
            solution: t(
              `The weight and the electric force are unchanged. Their resultant equals the old tension, $\\frac{mg}{\\cos\\theta}$, so

$$a = \\frac{mg/\\cos\\theta}{m} = \\frac{g}{\\cos\\theta} = \\frac{10}{${ang.cos}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** It is more than $g$, as the electric force adds to the weight at right angles. ✓`,
              `重力和电场力不变，它们的合力等于原来的拉力 $\\frac{mg}{\\cos\\theta}$，所以

$$a = \\frac{mg/\\cos\\theta}{m} = \\frac{g}{\\cos\\theta} = \\frac{10}{${ang.cos}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 它大于 $g$，因为电场力与重力垂直地叠加在一起。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `How far does the ball move in the first $${qty(time, "s")}$ after the string is cut? (It meets nothing.)`,
              `剪断绳后的最初 $${qty(time, "s")}$ 内小球的位移大小是多少？（小球不与任何物体相碰。）`,
            ),
            answer: s,
            unit: "m",
            mistakes: [
              {
                value: half.mul(g).mul(time.pow(2)),
                why: t(
                  "It does not fall freely: use $a = \\frac{g}{\\cos\\theta}$.",
                  "小球不是自由落体：要用 $a = \\frac{g}{\\cos\\theta}$。",
                ),
              },
            ],
            solution: t(
              `Starting from rest under a constant resultant force, it moves in a straight line along the string's old direction with uniform acceleration:

$$s = \\tfrac{1}{2}at^2 = \\tfrac{1}{2}\\times${show(a)}\\times${show(time)}^2 ${approx(s)} ${qty(s, "m")}.$$

**Check.** Its vertical drop is $s\\cos\\theta = ${show(s.mul(n(ang.cos)))}\\ \\mathrm{m} = \\tfrac{1}{2}gt^2$, as gravity alone acts vertically. ✓`,
              `小球从静止开始，在恒定合力作用下沿原来绳的方向做匀加速直线运动：

$$s = \\tfrac{1}{2}at^2 = \\tfrac{1}{2}\\times${show(a)}\\times${show(time)}^2 ${approx(s)} ${qty(s, "m")}.$$

**检验。** 它在竖直方向下降 $s\\cos\\theta = ${show(s.mul(n(ang.cos)))}\\ \\mathrm{m} = \\tfrac{1}{2}gt^2$，因为竖直方向只有重力。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoBallOnAStringInAField asks a charged ball hanging in a horizontal field: the field, the tension, and its motion when the string is cut. */
export const gaokaoBallOnAStringInAField = examTopic(
  "gaokao-ball-on-a-string-in-a-field",
  t("Gaokao: A Charged Ball on a String", "高考：电场中悬挂的带电小球"),
  t(
    "Exam questions on a charged ball hanging in a horizontal field: the field strength and tension at equilibrium, and its straight-line motion when the string is cut.",
    "电场中悬挂带电小球的高考题：平衡时的场强和绳的拉力，以及剪断绳后小球的直线运动。",
  ),
  "electricity-and-magnetism",
  ["electric-field-strength", "equilibrium-of-forces"],
  [],
  t(
    "Equilibrium of three forces with one of them electric: the papers then cut the string and ask where the ball goes.",
    "其中一个力是电场力的三力平衡：高考随后剪断绳子，问小球怎样运动。",
  ),
  [ballKp, ballHarderKp],
);

// A coil entering a field

const coilCases = [
  ["0.5", "0.2", 2, "0.1"],
  ["1", "0.1", 4, "0.2"],
  ["0.4", "0.5", 5, "0.5"],
  ["0.2", "0.5", 10, "0.25"],
  ["0.5", "0.4", 4, "0.5"],
  ["1", "0.2", 5, "1"],
  ["0.8", "0.25", 2, "0.4"],
  ["0.5", "0.1", 8, "0.05"],
  ["2", "0.1", 5, "0.4"],
  ["0.6", "0.5", 3, "0.5"],
  ["0.25", "0.4", 10, "0.2"],
  ["1", "0.3", 2, "0.6"],
] as const;

const coilExplanation = t(
  `A square coil of side $L$ and resistance $R$ is pulled at a steady speed $v$ into a uniform field $B$ perpendicular to its plane. While it enters, only its leading side cuts field lines:

$$\\mathcal{E} = BLv, \\qquad I = \\frac{BLv}{R}, \\qquad F = BIL = \\frac{B^2L^2v}{R}.$$

The pulling force must equal $F$ to keep the speed steady, and its work becomes heat: $Q = I^2Rt$ with $t = \\frac{L}{v}$. The charge that flows does not depend on the speed: $q = \\frac{\\Delta\\Phi}{R} = \\frac{BL^2}{R}$.

> **Watch out.** Once the whole coil is inside a field wider than it, the flux stops changing: no current flows and no force is needed.`,
  `边长为 $L$、电阻为 $R$ 的正方形线圈以恒定速度 $v$ 进入垂直于线圈平面的匀强磁场 $B$。进入过程中只有前边切割磁感线：

$$\\mathcal{E} = BLv, \\qquad I = \\frac{BLv}{R}, \\qquad F = BIL = \\frac{B^2L^2v}{R}.$$

要保持匀速，拉力必须等于 $F$，拉力做的功全部转化为热量：$Q = I^2Rt$，$t = \\frac{L}{v}$。通过的电荷量与速度无关：$q = \\frac{\\Delta\\Phi}{R} = \\frac{BL^2}{R}$。

> **注意。** 当整个线圈都进入比它宽的磁场后，磁通量不再变化：没有电流，也不再需要拉力。`,
);

const coilScene = (B: string, L: string, v: number, R: string): Text =>
  t(
    `A square coil of one turn, side $L = ${qty(L, "m")}$ and resistance $R = ${qty(R, "Ω")}$, is pulled at a steady $${qty(v, "m/s")}$ into a uniform magnetic field of $${qty(B, "T")}$, perpendicular to the coil's plane. The field region is wider than the coil.`,
    `单匝正方形线圈边长 $L = ${qty(L, "m")}$，电阻 $R = ${qty(R, "Ω")}$，以 $${qty(v, "m/s")}$ 的速度匀速进入磁感应强度为 $${qty(B, "T")}$ 的匀强磁场，磁场方向垂直于线圈平面，磁场区域比线圈宽。`,
  );

const coilKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Current while entering and the force needed", "进入时的电流与所需拉力"),
  explanation: coilExplanation,
  generate(rng) {
    const [B, L, v, R] = rng.cycle(coilCases);
    const emf = n(B).mul(n(L)).mul(n(v));
    const I = emf.div(n(R));
    const F = n(B).mul(I).mul(n(L));
    return multistep({ prompt: coilScene(B, L, v, R) }, [
      part(
        quantityProblem({
          prompt: t("What current flows in the coil as it enters the field?", "线圈进入磁场时，线圈中的电流是多大？"),
          answer: I,
          unit: "A",
          mistakes: [
            {
              value: emf.mul(n(2)).div(n(R)),
              why: t("Only the leading side is in the field and cuts field lines.", "只有前边在磁场中切割磁感线。"),
            },
          ],
          solution: t(
            `The leading side cuts the field: $\\mathcal{E} = BLv = ${B}\\times${L}\\times${v} = ${show(emf)}\\ \\mathrm{V}$. So

$$I = \\frac{\\mathcal{E}}{R} = \\frac{${show(emf)}}{${R}} ${approx(I)} ${qty(I, "A")}.$$

**Check.** Equivalently, the flux grows at $\\frac{\\Delta\\Phi}{\\Delta t} = BLv = ${show(emf)}\\ \\mathrm{Wb/s}$, the same emf. ✓`,
            `前边切割磁感线：$\\mathcal{E} = BLv = ${B}\\times${L}\\times${v} = ${show(emf)}\\ \\mathrm{V}$。所以

$$I = \\frac{\\mathcal{E}}{R} = \\frac{${show(emf)}}{${R}} ${approx(I)} ${qty(I, "A")}.$$

**检验。** 也可以说磁通量的变化率 $\\frac{\\Delta\\Phi}{\\Delta t} = BLv = ${show(emf)}\\ \\mathrm{Wb/s}$，电动势相同。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What pulling force keeps the speed steady while it enters?", "进入过程中需要多大的拉力才能使线圈匀速运动？"),
          answer: F,
          unit: "N",
          mistakes: [
            {
              value: n(B).mul(I),
              why: t("The force on the side is $BIL$: multiply by the length too.", "边受的安培力是 $BIL$：还要乘长度。"),
            },
          ],
          solution: t(
            `The current in the leading side feels a force $BIL$ against the motion, and the pull must balance it:

$$F = BIL = ${B}\\times${show(I)}\\times${L} ${approx(F)} ${qty(F, "N")}.$$

**Check.** The pull's power $Fv = ${show(F.mul(n(v)))}\\ \\mathrm{W}$ equals the heating $I^2R = ${show(I.pow(2).mul(n(R)))}\\ \\mathrm{W}$. ✓`,
            `前边中的电流受到与运动方向相反的安培力 $BIL$，拉力与之平衡：

$$F = BIL = ${B}\\times${show(I)}\\times${L} ${approx(F)} ${qty(F, "N")}.$$

**检验。** 拉力的功率 $Fv = ${show(F.mul(n(v)))}\\ \\mathrm{W}$ 等于发热功率 $I^2R = ${show(I.pow(2).mul(n(R)))}\\ \\mathrm{W}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const coilHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Heat made and charge passed while entering", "进入过程中产生的热量与通过的电荷量"),
  explanation: coilExplanation,
  generate(rng) {
    const [B, L, v, R] = rng.cycle(coilCases);
    const I = n(B).mul(n(L)).mul(n(v)).div(n(R));
    const time = n(L).div(n(v));
    const heat = I.pow(2).mul(n(R)).mul(time);
    const charge = n(B).mul(n(L).pow(2)).div(n(R));
    return multistep({ prompt: coilScene(B, L, v, R) }, [
      part(
        quantityProblem({
          prompt: t("How much heat is made in the coil while it enters the field?", "线圈进入磁场的过程中产生的热量是多少？"),
          answer: heat,
          unit: "J",
          mistakes: [
            {
              value: heat.mul(n(2)),
              why: t("Heat is made only while the coil enters, for $\\frac{L}{v}$.", "只有进入过程产生热量，时间为 $\\frac{L}{v}$。"),
            },
          ],
          solution: t(
            `The current is $I = \\frac{BLv}{R} = ${show(I)}\\ \\mathrm{A}$, and it flows for $t = \\frac{L}{v} = ${show(time)}\\ \\mathrm{s}$:

$$Q = I^2Rt = ${show(I)}^2\\times${R}\\times${show(time)} ${approx(heat)} ${qty(heat, "J")}.$$

**Check.** The work of the pull, $F\\cdot L = \\frac{B^2L^2v}{R}\\cdot L = ${show(n(B).pow(2).mul(n(L).pow(3)).mul(n(v)).div(n(R)))}\\ \\mathrm{J}$, all becomes heat. ✓`,
            `电流 $I = \\frac{BLv}{R} = ${show(I)}\\ \\mathrm{A}$，持续时间 $t = \\frac{L}{v} = ${show(time)}\\ \\mathrm{s}$：

$$Q = I^2Rt = ${show(I)}^2\\times${R}\\times${show(time)} ${approx(heat)} ${qty(heat, "J")}.$$

**检验。** 拉力做功 $F\\cdot L = \\frac{B^2L^2v}{R}\\cdot L = ${show(n(B).pow(2).mul(n(L).pow(3)).mul(n(v)).div(n(R)))}\\ \\mathrm{J}$，全部转化为热量。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("How much charge passes round the coil while it enters?", "进入过程中通过线圈导线横截面的电荷量是多少？"),
          answer: charge,
          unit: "C",
          mistakes: [
            {
              value: n(B).mul(n(L)).div(n(R)),
              why: t("The change of flux is $BL^2$, the field times the area.", "磁通量的变化是 $BL^2$，即磁感应强度乘面积。"),
            },
          ],
          solution: t(
            `The charge is the change of flux over the resistance, $q = \\bar{I}\\Delta t = \\frac{\\Delta\\Phi}{R}$, with $\\Delta\\Phi = BL^2 = ${show(n(B).mul(n(L).pow(2)))}\\ \\mathrm{Wb}$:

$$q = \\frac{BL^2}{R} = \\frac{${show(n(B).mul(n(L).pow(2)))}}{${R}} ${approx(charge)} ${qty(charge, "C")}.$$

**Check.** $It = ${show(I)}\\times${show(time)} = ${show(I.mul(time))}\\ \\mathrm{C}$, and the speed has cancelled. ✓`,
            `电荷量等于磁通量的变化除以电阻，$q = \\bar{I}\\Delta t = \\frac{\\Delta\\Phi}{R}$，$\\Delta\\Phi = BL^2 = ${show(n(B).mul(n(L).pow(2)))}\\ \\mathrm{Wb}$：

$$q = \\frac{BL^2}{R} = \\frac{${show(n(B).mul(n(L).pow(2)))}}{${R}} ${approx(charge)} ${qty(charge, "C")}.$$

**检验。** $It = ${show(I)}\\times${show(time)} = ${show(I.mul(time))}\\ \\mathrm{C}$，速度被约去了。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoCoilEnteringAField asks a coil pulled into a field: current, force, heat and charge. */
export const gaokaoCoilEnteringAField = examTopic(
  "gaokao-coil-entering-a-field",
  t("Gaokao: A Coil Entering a Field", "高考：线框进入磁场"),
  t(
    "Exam questions on a square coil pulled at a steady speed into a magnetic field: the current, the force needed, the heat made and the charge passed.",
    "线框匀速进入磁场的高考题：电流、所需拉力、产生的热量和通过的电荷量。",
  ),
  "electricity-and-magnetism",
  ["motional-emf"],
  ["faradays-law"],
  t(
    "Motional emf, the force on a current and Joule heating in one coil: the papers ask all three and the charge, which the speed does not change.",
    "动生电动势、安培力和焦耳热集中在一个线框上：高考考查这三者，还有与速度无关的电荷量。",
  ),
  [coilKp, coilHarderKp],
);

// A rotating coil: an AC generator

const genCases = [
  [100, "0.1", "0.02", 100, 9, 1],
  [50, "0.2", "0.05", 100, 8, 2],
  [100, "0.5", "0.01", 50, 4, 1],
  [200, "0.1", "0.01", 100, 15, 5],
  [10, "1", "0.04", 50, 3, 1],
  [100, "0.2", "0.03", 50, 25, 5],
  [50, "0.4", "0.02", 100, 18, 2],
  [20, "0.5", "0.1", 40, 9, 1],
  [100, "0.1", "0.05", 80, 36, 4],
  [40, "0.5", "0.02", 100, 6, 2],
  [100, "0.25", "0.02", 60, 27, 3],
  [80, "0.5", "0.01", 50, 16, 4],
] as const;

const genExplanation = t(
  `A coil of $N$ turns and area $S$ turning at $\\omega$ in a uniform field $B$ makes a sinusoidal emf whose peak, when the coil's plane is **parallel** to the field, is

$$E_m = NBS\\omega.$$

With the coil's resistance $r$ and an external resistor $R$, the effective (rms) values are $E = \\frac{E_m}{\\sqrt2}$ and $I = \\frac{E}{R + r}$; heat and power always use effective values. The charge passed while the flux changes uses **average** values: $q = \\frac{N\\Delta\\Phi}{R + r}$.

> **Watch out.** Meters read effective values, heat needs effective values, charge needs average values: the peak is used for none of them.`,
  `$N$ 匝、面积为 $S$ 的线圈在匀强磁场 $B$ 中以角速度 $\\omega$ 转动，产生正弦式电动势，线圈平面与磁场**平行**时电动势最大：

$$E_m = NBS\\omega.$$

线圈电阻为 $r$、外电阻为 $R$ 时，有效值 $E = \\frac{E_m}{\\sqrt2}$，$I = \\frac{E}{R + r}$；求热量和功率一律用有效值。求一段时间内通过的电荷量用**平均值**：$q = \\frac{N\\Delta\\Phi}{R + r}$。

> **注意。** 电表读数用有效值，求热量用有效值，求电荷量用平均值：这些都不用峰值。`,
);

const genScene = (N: number, B: string, S: string, w: number, R: number, r: number): Text =>
  t(
    `A rectangular coil of $${N}$ turns and area $${qty(S, "m^2")}$ turns at $\\omega = ${qty(w, "rad/s")}$ about an axis perpendicular to a uniform field of $${qty(B, "T")}$. The coil's resistance is $r = ${qty(r, "Ω")}$, and it supplies an external resistor $R = ${qty(R, "Ω")}$.`,
    `$${N}$ 匝矩形线圈面积为 $${qty(S, "m^2")}$，在磁感应强度为 $${qty(B, "T")}$ 的匀强磁场中绕垂直于磁场的轴以 $\\omega = ${qty(w, "rad/s")}$ 匀速转动。线圈电阻 $r = ${qty(r, "Ω")}$，外接电阻 $R = ${qty(R, "Ω")}$。`,
  );

const genKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Peak emf and the power in the resistor", "电动势峰值与电阻的功率"),
  explanation: genExplanation,
  generate(rng) {
    const [N, B, S, w, R, r] = rng.cycle(genCases);
    const Em = n(N).mul(n(B)).mul(n(S)).mul(n(w));
    const I = sci(Em.toNumber() / Math.SQRT2 / (R + r));
    const P = Em.pow(2)
      .div(n(2))
      .div(n(R + r).pow(2))
      .mul(n(R));
    return multistep({ prompt: genScene(N, B, S, w, R, r) }, [
      part(
        quantityProblem({
          prompt: t("What is the peak emf?", "感应电动势的峰值是多少？"),
          answer: Em,
          unit: "V",
          mistakes: [{ value: n(B).mul(n(S)).mul(n(w)), why: t("Each of the $N$ turns adds its emf.", "$N$ 匝线圈的电动势要相加。") }],
          solution: t(
            `The peak comes when the coil's plane is parallel to the field and its sides cut the field lines fastest:

$$E_m = NBS\\omega = ${N}\\times${B}\\times${S}\\times${w} ${approx(Em)} ${qty(Em, "V")}.$$

**Check.** $NBS = ${show(n(N).mul(n(B)).mul(n(S)))}\\ \\mathrm{Wb}$, the greatest flux linkage, times $\\omega$: the units $\\mathrm{Wb/s} = \\mathrm{V}$. ✓`,
            `线圈平面与磁场平行时，边切割磁感线最快，电动势最大：

$$E_m = NBS\\omega = ${N}\\times${B}\\times${S}\\times${w} ${approx(Em)} ${qty(Em, "V")}.$$

**检验。** $NBS = ${show(n(N).mul(n(B)).mul(n(S)))}\\ \\mathrm{Wb}$ 是最大磁链，乘 $\\omega$：单位 $\\mathrm{Wb/s} = \\mathrm{V}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the average power in the external resistor?", "外接电阻消耗的平均功率是多少？"),
          answer: P,
          unit: "W",
          mistakes: [
            {
              value: P.mul(n(2)),
              why: t("Power uses effective values: $E = \\frac{E_m}{\\sqrt2}$.", "求功率用有效值：$E = \\frac{E_m}{\\sqrt2}$。"),
            },
            {
              value: Em.pow(2).div(n(2)).div(n(R)),
              why: t("The coil's own resistance takes part of the emf.", "线圈自身的电阻也要分去一部分电压。"),
            },
          ],
          solution: t(
            `The effective emf is $E = \\frac{E_m}{\\sqrt2}$, and the effective current $I = \\frac{E}{R + r} ${approx(I)} ${show(I)}\\ \\mathrm{A}$. The power in $R$ is

$$P = I^2R = \\frac{E_m^2}{2(R + r)^2}R = \\frac{${show(Em)}^2}{2\\times${R + r}^2}\\times${R} ${approx(P)} ${qty(P, "W")}.$$

**Check.** The whole circuit takes $\\frac{E^2}{R + r} = ${show(
              Em.pow(2)
                .div(n(2))
                .div(n(R + r)),
            )}\\ \\mathrm{W}$, of which $R$ has the share $\\frac{R}{R + r} = \\frac{${R}}{${R + r}}$. ✓`,
            `电动势有效值 $E = \\frac{E_m}{\\sqrt2}$，电流有效值 $I = \\frac{E}{R + r} ${approx(I)} ${show(I)}\\ \\mathrm{A}$。$R$ 的功率

$$P = I^2R = \\frac{E_m^2}{2(R + r)^2}R = \\frac{${show(Em)}^2}{2\\times${R + r}^2}\\times${R} ${approx(P)} ${qty(P, "W")}.$$

**检验。** 整个电路的功率 $\\frac{E^2}{R + r} = ${show(
              Em.pow(2)
                .div(n(2))
                .div(n(R + r)),
            )}\\ \\mathrm{W}$，$R$ 占其中的 $\\frac{R}{R + r} = \\frac{${R}}{${R + r}}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const genHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Charge in a quarter turn and heat in a turn", "转过四分之一周的电荷量与一周的热量"),
  explanation: genExplanation,
  generate(rng) {
    const [N, B, S, w, R, r] = rng.cycle(genCases);
    const Em = n(N).mul(n(B)).mul(n(S)).mul(n(w));
    const charge = n(N)
      .mul(n(B))
      .mul(n(S))
      .div(n(R + r));
    const heat = sci(((Em.toNumber() ** 2 / 2 / (R + r) ** 2) * R * 2 * Math.PI) / w);
    return multistep({ prompt: genScene(N, B, S, w, R, r) }, [
      part(
        quantityProblem({
          prompt: t(
            "How much charge passes through the resistor as the coil turns $90^\\circ$ from the position where its plane is perpendicular to the field?",
            "线圈从中性面（线圈平面与磁场垂直）开始转过 $90^\\circ$ 的过程中，通过电阻的电荷量是多少？",
          ),
          answer: charge,
          unit: "C",
          mistakes: [
            {
              value: sci(((Em.toNumber() / Math.SQRT2 / (R + r)) * Math.PI) / 2 / w),
              why: t(
                "Charge uses the average current, not the effective one: $q = \\frac{N\\Delta\\Phi}{R + r}$.",
                "求电荷量用电流的平均值，不用有效值：$q = \\frac{N\\Delta\\Phi}{R + r}$。",
              ),
            },
          ],
          solution: t(
            `In the quarter turn the flux through each turn falls from $BS$ to $0$, so $\\Delta\\Phi = BS = ${show(n(B).mul(n(S)))}\\ \\mathrm{Wb}$. The average emf is $\\frac{N\\Delta\\Phi}{\\Delta t}$, and

$$q = \\bar{I}\\Delta t = \\frac{N\\Delta\\Phi}{R + r} = \\frac{${N}\\times${show(n(B).mul(n(S)))}}{${R + r}} ${approx(charge)} ${qty(charge, "C")}.$$

**Check.** The speed of turning has cancelled: turning faster raises the current but shortens the time. ✓`,
            `转过四分之一周，每匝线圈的磁通量从 $BS$ 减为 $0$，$\\Delta\\Phi = BS = ${show(n(B).mul(n(S)))}\\ \\mathrm{Wb}$。平均电动势为 $\\frac{N\\Delta\\Phi}{\\Delta t}$，所以

$$q = \\bar{I}\\Delta t = \\frac{N\\Delta\\Phi}{R + r} = \\frac{${N}\\times${show(n(B).mul(n(S)))}}{${R + r}} ${approx(charge)} ${qty(charge, "C")}.$$

**检验。** 转速被约去了：转得越快电流越大，但时间越短。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("How much heat is made in the external resistor in one full turn?", "线圈转动一周，外接电阻产生的热量是多少？"),
          answer: heat,
          unit: "J",
          mistakes: [
            {
              value: heat.mul(n(2)),
              why: t(
                "Heat uses the effective current, $\\frac{I_m}{\\sqrt2}$, not the peak.",
                "求热量用电流的有效值 $\\frac{I_m}{\\sqrt2}$，不用峰值。",
              ),
            },
          ],
          solution: t(
            `One turn takes $T = \\frac{2\\pi}{\\omega}$. The power in $R$ is $P = \\frac{E_m^2R}{2(R + r)^2} = ${show(
              Em.pow(2)
                .div(n(2))
                .div(n(R + r).pow(2))
                .mul(n(R)),
            )}\\ \\mathrm{W}$, so

$$Q = PT = ${show(
              Em.pow(2)
                .div(n(2))
                .div(n(R + r).pow(2))
                .mul(n(R)),
            )}\\times\\frac{2\\pi}{${w}} ${approx(heat)} ${qty(heat, "J")}.$$

**Check.** $Q = \\frac{\\pi E_m^2R}{\\omega(R + r)^2}$; doubling $\\omega$ doubles $E_m$, so the heat in a turn doubles. ✓`,
            `转一周用时 $T = \\frac{2\\pi}{\\omega}$。$R$ 的功率 $P = \\frac{E_m^2R}{2(R + r)^2} = ${show(
              Em.pow(2)
                .div(n(2))
                .div(n(R + r).pow(2))
                .mul(n(R)),
            )}\\ \\mathrm{W}$，所以

$$Q = PT = ${show(
              Em.pow(2)
                .div(n(2))
                .div(n(R + r).pow(2))
                .mul(n(R)),
            )}\\times\\frac{2\\pi}{${w}} ${approx(heat)} ${qty(heat, "J")}.$$

**检验。** $Q = \\frac{\\pi E_m^2R}{\\omega(R + r)^2}$；$\\omega$ 加倍时 $E_m$ 加倍，一周的热量也加倍。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoAcGenerator asks a rotating coil: its peak emf, power, charge in a quarter turn and heat in a turn. */
export const gaokaoAcGenerator = examTopic(
  "gaokao-ac-generator",
  t("Gaokao: A Rotating Coil", "高考：交流发电机"),
  t(
    "Exam questions on a coil turning in a field: the peak emf, the power in a resistor, the charge passed in a quarter turn and the heat made in a turn.",
    "线圈在磁场中转动的高考题：电动势峰值、电阻的功率、转过四分之一周通过的电荷量和转一周产生的热量。",
  ),
  "electricity-and-magnetism",
  ["describing-alternating-current"],
  ["generating-alternating-current"],
  t(
    "Peak, effective and average values of one alternating current: the papers ask which one each quantity needs.",
    "同一交变电流的峰值、有效值和平均值：高考考查每个量该用哪一个。",
  ),
  [genKp, genHarderKp],
);

// An ideal transformer

const transCases = [
  [220, 10, 1, 11],
  [220, 4, 1, 55],
  [220, 20, 1, 22],
  [110, 5, 1, 11],
  [220, 2, 1, 10],
  [380, 19, 1, 10],
  [220, 11, 1, 4],
  [240, 20, 1, 6],
  [220, 5, 1, 22],
  [110, 10, 1, 2.2],
  [36, 3, 1, 6],
  [220, 10, 1, 22],
] as const;

const lampCases = [
  [220, 12, 24, 3],
  [220, 6, 3, 4],
  [220, 36, 18, 5],
  [110, 12, 6, 5],
  [220, 22, 11, 10],
  [240, 12, 6, 4],
  [220, 44, 22, 5],
  [380, 38, 19, 6],
  [220, 11, 5.5, 8],
  [110, 22, 44, 2],
  [220, 55, 11, 10],
  [240, 24, 12, 5],
] as const;

const transExplanation = t(
  `In an ideal transformer, every turn links the same changing flux, and no energy is lost:

$$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}, \\qquad P_1 = P_2, \\qquad \\frac{I_1}{I_2} = \\frac{n_2}{n_1}.$$

The order of cause matters: the **input voltage** fixes the output voltage, but the **load** fixes the output current and power, and the output power fixes the input.

> **Watch out.** The currents go in the inverse ratio of the turns: the side with fewer turns carries the larger current.`,
  `理想变压器中每匝线圈的磁通量变化相同，并且没有能量损失：

$$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}, \\qquad P_1 = P_2, \\qquad \\frac{I_1}{I_2} = \\frac{n_2}{n_1}.$$

要注意因果顺序：**输入电压**决定输出电压，而**负载**决定输出电流和输出功率，输出功率又决定输入功率。

> **注意。** 电流与匝数成反比：匝数少的线圈电流大。`,
);

const transKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Output voltage and input current with a resistive load", "接电阻负载时的输出电压与输入电流"),
  explanation: transExplanation,
  generate(rng) {
    const [U1, k, , R] = rng.cycle(transCases);
    const U2 = n(U1).div(n(k));
    const I2 = U2.div(n(R));
    const I1 = I2.div(n(k));
    return multistep(
      {
        prompt: t(
          `An ideal transformer has turns ratio $n_1 : n_2 = ${k} : 1$. Its primary is connected to an alternating supply of effective voltage $${qty(U1, "V")}$, and its secondary to a resistor of $${qty(R, "Ω")}$.`,
          `理想变压器原、副线圈匝数比 $n_1 : n_2 = ${k} : 1$，原线圈接有效值为 $${qty(U1, "V")}$ 的交流电源，副线圈接 $${qty(R, "Ω")}$ 的电阻。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the current in the secondary?", "副线圈中的电流是多大？"),
            answer: I2,
            unit: "A",
            mistakes: [
              {
                value: n(U1).div(n(R)),
                why: t(
                  "The resistor has the secondary voltage across it: $U_2 = \\frac{n_2}{n_1}U_1$.",
                  "电阻两端是副线圈电压：$U_2 = \\frac{n_2}{n_1}U_1$。",
                ),
              },
            ],
            solution: t(
              `The output voltage is $U_2 = \\frac{n_2}{n_1}U_1 = \\frac{${U1}}{${k}} = ${show(U2)}\\ \\mathrm{V}$, and it is across the resistor:

$$I_2 = \\frac{U_2}{R} = \\frac{${show(U2)}}{${R}} ${approx(I2)} ${qty(I2, "A")}.$$

**Check.** A step-down transformer: $${show(U2)}\\ \\mathrm{V} < ${U1}\\ \\mathrm{V}$. ✓`,
              `输出电压 $U_2 = \\frac{n_2}{n_1}U_1 = \\frac{${U1}}{${k}} = ${show(U2)}\\ \\mathrm{V}$，加在电阻两端：

$$I_2 = \\frac{U_2}{R} = \\frac{${show(U2)}}{${R}} ${approx(I2)} ${qty(I2, "A")}.$$

**检验。** 这是降压变压器：$${show(U2)}\\ \\mathrm{V} < ${U1}\\ \\mathrm{V}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the current in the primary?", "原线圈中的电流是多大？"),
            answer: I1,
            unit: "A",
            mistakes: [
              {
                value: I2.mul(n(k)),
                why: t(
                  "The currents go in the inverse ratio of the turns: the primary, with more turns, carries less.",
                  "电流与匝数成反比：匝数多的原线圈电流小。",
                ),
              },
            ],
            solution: t(
              `Power in equals power out, so the currents go inversely as the turns:

$$I_1 = \\frac{n_2}{n_1}I_2 = \\frac{${show(I2)}}{${k}} ${approx(I1)} ${qty(I1, "A")}.$$

**Check.** $U_1I_1 = ${U1}\\times${show(I1)} = ${show(n(U1).mul(I1))}\\ \\mathrm{W}$ and $U_2I_2 = ${show(U2.mul(I2))}\\ \\mathrm{W}$. ✓`,
              `输入功率等于输出功率，所以电流与匝数成反比：

$$I_1 = \\frac{n_2}{n_1}I_2 = \\frac{${show(I2)}}{${k}} ${approx(I1)} ${qty(I1, "A")}.$$

**检验。** $U_1I_1 = ${U1}\\times${show(I1)} = ${show(n(U1).mul(I1))}\\ \\mathrm{W}$，$U_2I_2 = ${show(U2.mul(I2))}\\ \\mathrm{W}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const transHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Lamps lit normally: the turns ratio and the input current", "灯泡正常发光：匝数比与输入电流"),
  explanation: transExplanation,
  generate(rng) {
    const [U1, UL, PL, count] = rng.cycle(lampCases);
    const ratio = n(U1).div(n(UL));
    const I1 = n(PL).mul(n(count)).div(n(U1));
    return multistep(
      {
        prompt: t(
          `The primary of an ideal transformer is connected to an alternating supply of effective voltage $${qty(U1, "V")}$. On the secondary, ${count} lamps, each marked "$${UL}\\ \\mathrm{V}$, $${PL}\\ \\mathrm{W}$", are connected in parallel, and all light normally.`,
          `理想变压器原线圈接有效值为 $${qty(U1, "V")}$ 的交流电源，副线圈上并联 ${count} 盏标有“$${UL}\\ \\mathrm{V}$，$${PL}\\ \\mathrm{W}$”的灯泡，灯泡都正常发光。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the turns ratio $\\frac{n_1}{n_2}$?", "原、副线圈的匝数比 $\\frac{n_1}{n_2}$ 是多少？"),
            answer: ratio,
            unit: "",
            mistakes: [
              {
                value: n(UL).div(n(U1)),
                why: t("That is $\\frac{n_2}{n_1}$; the primary has the higher voltage.", "那是 $\\frac{n_2}{n_1}$；原线圈电压更高。"),
              },
            ],
            solution: t(
              `Lit normally, the lamps have their rated voltage, so $U_2 = ${UL}\\ \\mathrm{V}$. The voltages go as the turns:

$$\\frac{n_1}{n_2} = \\frac{U_1}{U_2} = \\frac{${U1}}{${UL}} ${approx(ratio)} ${show(ratio)}.$$

**Check.** $\\frac{${U1}}{${show(ratio)}} = ${UL}\\ \\mathrm{V}$, the lamps' rating. ✓`,
              `灯泡正常发光，电压为额定电压，$U_2 = ${UL}\\ \\mathrm{V}$。电压与匝数成正比：

$$\\frac{n_1}{n_2} = \\frac{U_1}{U_2} = \\frac{${U1}}{${UL}} ${approx(ratio)} ${show(ratio)}.$$

**检验。** $\\frac{${U1}}{${show(ratio)}} = ${UL}\\ \\mathrm{V}$，正是灯泡的额定电压。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the current in the primary?", "原线圈中的电流是多大？"),
            answer: I1,
            unit: "A",
            mistakes: [
              {
                value: n(PL).mul(n(count)).div(n(UL)),
                why: t(
                  "That is the secondary current; the primary's is smaller by the turns ratio.",
                  "那是副线圈的电流；原线圈电流要按匝数比变小。",
                ),
              },
              {
                value: n(PL).div(n(U1)),
                why: t(`All ${count} lamps draw power.`, `${count} 盏灯都消耗功率。`),
              },
            ],
            solution: t(
              `The output power is the lamps' total, $P_2 = ${count}\\times${PL} = ${show(n(PL).mul(n(count)))}\\ \\mathrm{W}$, and the input equals it:

$$I_1 = \\frac{P_1}{U_1} = \\frac{${show(n(PL).mul(n(count)))}}{${U1}} ${approx(I1)} ${qty(I1, "A")}.$$

**Check.** The secondary carries $\\frac{P_2}{U_2} = ${show(n(PL).mul(n(count)).div(n(UL)))}\\ \\mathrm{A}$, and $\\frac{I_1}{I_2} = ${show(I1.div(n(PL).mul(n(count)).div(n(UL))))} = \\frac{n_2}{n_1}$. ✓`,
              `输出功率等于灯泡总功率 $P_2 = ${count}\\times${PL} = ${show(n(PL).mul(n(count)))}\\ \\mathrm{W}$，输入功率与之相等：

$$I_1 = \\frac{P_1}{U_1} = \\frac{${show(n(PL).mul(n(count)))}}{${U1}} ${approx(I1)} ${qty(I1, "A")}.$$

**检验。** 副线圈电流 $\\frac{P_2}{U_2} = ${show(n(PL).mul(n(count)).div(n(UL)))}\\ \\mathrm{A}$，$\\frac{I_1}{I_2} = ${show(I1.div(n(PL).mul(n(count)).div(n(UL))))} = \\frac{n_2}{n_1}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoIdealTransformer asks an ideal transformer with a resistor or with lamps lit normally. */
export const gaokaoIdealTransformer = examTopic(
  "gaokao-ideal-transformer",
  t("Gaokao: An Ideal Transformer", "高考：理想变压器"),
  t(
    "Exam questions on an ideal transformer: the output voltage and both currents with a resistor, and the turns ratio and input current with lamps lit normally.",
    "理想变压器的高考题：接电阻时的输出电压和原、副线圈电流，以及灯泡正常发光时的匝数比和输入电流。",
  ),
  "electricity-and-magnetism",
  ["transformers"],
  [],
  t(
    "Voltage follows the turns, current goes against them, and power passes through: the papers set loads and ask both sides.",
    "电压与匝数成正比，电流与匝数成反比，功率相等：高考给出负载，考查原、副线圈两边。",
  ),
  [transKp, transHarderKp],
);

// A rod falling on vertical rails

const fallCases = [
  ["0.1", "0.5", 1, 1],
  ["0.2", "1", "0.5", 2],
  ["0.05", "0.5", "0.5", 2],
  ["0.1", "1", "0.5", 1],
  ["0.2", "0.5", 2, "0.5"],
  ["0.04", "0.2", 1, 1],
  ["0.1", "0.4", "0.5", "0.4"],
  ["0.3", "1", 1, "0.3"],
  ["0.02", "0.2", "0.5", 1],
  ["0.1", "0.2", 1, "0.2"],
  ["0.5", "1", 1, "0.2"],
  ["0.08", "0.4", 1, "0.5"],
] as const;

const fallExplanation = t(
  `A rod of mass $m$ and length $L$ slides without friction down vertical rails joined by a resistor $R$, in a horizontal field $B$ perpendicular to the rails' plane. At speed $v$ the current is $\\frac{BLv}{R}$, and the upward force on the rod is

$$F = \\frac{B^2L^2v}{R}.$$

As the rod speeds up this force grows, the acceleration $g - \\frac{F}{m}$ falls, and the rod approaches a **terminal speed** where $F = mg$:

$$v_m = \\frac{mgR}{B^2L^2}.$$

On the way, gravity's work goes partly to kinetic energy and partly to heat: $mgh = \\tfrac{1}{2}mv^2 + Q$.

> **Watch out.** The rod does not fall with uniform acceleration: you cannot use $v^2 = 2gh$, nor $v^2 = 2ah$ with any one $a$. Use energy for the heat.`,
  `质量为 $m$、长为 $L$ 的导体棒沿竖直放置的光滑导轨下滑，导轨上端接电阻 $R$，水平磁场 $B$ 垂直于导轨平面。速度为 $v$ 时电流为 $\\frac{BLv}{R}$，棒受到向上的安培力

$$F = \\frac{B^2L^2v}{R}.$$

棒加速时安培力增大，加速度 $g - \\frac{F}{m}$ 减小，最终达到**收尾速度**，此时 $F = mg$：

$$v_m = \\frac{mgR}{B^2L^2}.$$

下落过程中，重力做的功一部分变成动能，一部分变成热量：$mgh = \\tfrac{1}{2}mv^2 + Q$。

> **注意。** 棒不是匀加速下落：不能用 $v^2 = 2gh$，也不能用某个固定的 $a$ 代入 $v^2 = 2ah$。求热量要用能量守恒。`,
);

const fallScene = (m: string, L: string, B: number | string, R: number | string): Text =>
  t(
    `Two smooth vertical metal rails $${qty(L, "m")}$ apart are joined at the top by a resistor $R = ${qty(R, "Ω")}$; all other resistance is negligible. A horizontal uniform field of $${qty(B, "T")}$ is perpendicular to the rails' plane. A metal rod of mass $${qty(m, "kg")}$ is released from rest across the rails and falls, staying in contact with them. Take $g = ${qty(10, "m/s^2")}$.`,
    `两根相距 $${qty(L, "m")}$ 的光滑竖直金属导轨上端接电阻 $R = ${qty(R, "Ω")}$，其余电阻不计。磁感应强度为 $${qty(B, "T")}$ 的水平匀强磁场垂直于导轨平面。质量为 $${qty(m, "kg")}$ 的金属棒横放在导轨上，由静止释放后沿导轨下落，始终与导轨接触良好。取 $g = ${qty(10, "m/s^2")}$。`,
  );

const terminal = (m: string, L: string, B: number | string, R: number | string): Q =>
  n(m)
    .mul(g)
    .mul(n(R))
    .div(n(B).pow(2).mul(n(L).pow(2)));

const fallKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The terminal speed and the acceleration on the way", "收尾速度与下落途中的加速度"),
  explanation: fallExplanation,
  generate(rng) {
    const [m, L, B, R] = rng.cycle(fallCases);
    const vm = terminal(m, L, B, R);
    const v = vm.div(n(rng.pick([2, 4, 5])));
    const a = g.sub(n(B).pow(2).mul(n(L).pow(2)).mul(v).div(n(R)).div(n(m)));
    return multistep({ prompt: fallScene(m, L, B, R) }, [
      part(
        quantityProblem({
          prompt: t("What is the rod's greatest speed?", "金属棒下落的最大速度是多少？"),
          answer: vm,
          unit: "m/s",
          mistakes: [
            {
              value: n(m)
                .mul(g)
                .mul(n(R))
                .div(n(B).mul(n(L))),
              why: t(
                "The force is $BIL$ with $I = \\frac{BLv}{R}$: $B$ and $L$ each appear twice.",
                "安培力 $BIL$ 中 $I = \\frac{BLv}{R}$：$B$ 和 $L$ 都出现两次。",
              ),
            },
          ],
          solution: t(
            `The greatest speed is reached when the magnetic force balances the weight, $\\frac{B^2L^2v_m}{R} = mg$:

$$v_m = \\frac{mgR}{B^2L^2} = \\frac{${m}\\times10\\times${R}}{${B}^2\\times${L}^2} ${approx(vm)} ${qty(vm, "m/s")}.$$

**Check.** At $v_m$ the current is $\\frac{BLv_m}{R} = ${show(n(B).mul(n(L)).mul(vm).div(n(R)))}\\ \\mathrm{A}$, and $BIL = ${show(n(B).mul(n(L)).mul(vm).div(n(R)).mul(n(B)).mul(n(L)))}\\ \\mathrm{N} = mg$. ✓`,
            `当安培力与重力平衡时速度最大，$\\frac{B^2L^2v_m}{R} = mg$：

$$v_m = \\frac{mgR}{B^2L^2} = \\frac{${m}\\times10\\times${R}}{${B}^2\\times${L}^2} ${approx(vm)} ${qty(vm, "m/s")}.$$

**检验。** 速度为 $v_m$ 时电流 $\\frac{BLv_m}{R} = ${show(n(B).mul(n(L)).mul(vm).div(n(R)))}\\ \\mathrm{A}$，$BIL = ${show(n(B).mul(n(L)).mul(vm).div(n(R)).mul(n(B)).mul(n(L)))}\\ \\mathrm{N} = mg$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            `What is the rod's acceleration when its speed is $${qty(v, "m/s")}$?`,
            `金属棒速度为 $${qty(v, "m/s")}$ 时的加速度是多大？`,
          ),
          answer: a,
          unit: "m/s^2",
          mistakes: [{ value: g, why: t("The magnetic force already acts against the weight.", "安培力已经在阻碍下落。") }],
          solution: t(
            `At this speed the magnetic force is $\\frac{B^2L^2v}{R} = ${show(n(B).pow(2).mul(n(L).pow(2)).mul(v).div(n(R)))}\\ \\mathrm{N}$, upward. By Newton's second law:

$$a = \\frac{mg - F}{m} = \\frac{${show(n(m).mul(g))} - ${show(n(B).pow(2).mul(n(L).pow(2)).mul(v).div(n(R)))}}{${m}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** The force is in proportion to the speed: at $\\frac{v}{v_m} = ${show(v.div(vm))}$ it is that fraction of $mg$, so $a = g(1 - ${show(v.div(vm))})$. ✓`,
            `此时安培力 $\\frac{B^2L^2v}{R} = ${show(n(B).pow(2).mul(n(L).pow(2)).mul(v).div(n(R)))}\\ \\mathrm{N}$，方向向上。由牛顿第二定律：

$$a = \\frac{mg - F}{m} = \\frac{${show(n(m).mul(g))} - ${show(n(B).pow(2).mul(n(L).pow(2)).mul(v).div(n(R)))}}{${m}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 安培力与速度成正比：$\\frac{v}{v_m} = ${show(v.div(vm))}$ 时它是 $mg$ 的这一比例，所以 $a = g(1 - ${show(v.div(vm))})$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const fallHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Heat made and charge passed in a fall", "下落过程中产生的热量与通过的电荷量"),
  explanation: fallExplanation,
  generate(rng) {
    const [m, L, B, R] = rng.cycle(fallCases);
    const vm = terminal(m, L, B, R);
    const h = vm
      .pow(2)
      .div(n(2).mul(g))
      .mul(n(rng.pick([2, 3, 4])));
    const heat = n(m)
      .mul(g)
      .mul(h)
      .sub(half.mul(n(m)).mul(vm.pow(2)));
    const charge = n(B).mul(n(L)).mul(h).div(n(R));
    return multistep(
      {
        prompt: t(
          `${fallScene(m, L, B, R).en} After falling $${qty(h, "m")}$, it has reached its greatest speed.`,
          `${fallScene(m, L, B, R)["zh-CN"]}下落 $${qty(h, "m")}$ 时金属棒已达到最大速度。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              `How much heat is made in the resistor in the first $${qty(h, "m")}$ of the fall?`,
              `下落 $${qty(h, "m")}$ 的过程中电阻产生的热量是多少？`,
            ),
            answer: heat,
            unit: "J",
            mistakes: [
              {
                value: n(m).mul(g).mul(h),
                why: t("Part of gravity's work remains as the rod's kinetic energy.", "重力做的功还有一部分是棒的动能。"),
              },
            ],
            solution: t(
              `The greatest speed is $v_m = \\frac{mgR}{B^2L^2} = ${show(vm)}\\ \\mathrm{m/s}$. Gravity's work goes to kinetic energy and heat, $mgh = \\tfrac{1}{2}mv_m^2 + Q$:

$$Q = mgh - \\tfrac{1}{2}mv_m^2 = ${show(n(m).mul(g).mul(h))} - ${show(half.mul(n(m)).mul(vm.pow(2)))} ${approx(heat)} ${qty(heat, "J")}.$$

**Check.** In free fall, $${qty(h, "m")}$ would give $\\tfrac{1}{2}mv^2 = mgh = ${show(n(m).mul(g).mul(h))}\\ \\mathrm{J}$; the field has taken the difference as heat. ✓`,
              `最大速度 $v_m = \\frac{mgR}{B^2L^2} = ${show(vm)}\\ \\mathrm{m/s}$。重力做的功转化为动能和热量，$mgh = \\tfrac{1}{2}mv_m^2 + Q$：

$$Q = mgh - \\tfrac{1}{2}mv_m^2 = ${show(n(m).mul(g).mul(h))} - ${show(half.mul(n(m)).mul(vm.pow(2)))} ${approx(heat)} ${qty(heat, "J")}.$$

**检验。** 若自由下落 $${qty(h, "m")}$，动能将是 $mgh = ${show(n(m).mul(g).mul(h))}\\ \\mathrm{J}$；差值被磁场变成了热量。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much charge passes through the resistor in that fall?", "这一过程中通过电阻的电荷量是多少？"),
            answer: charge,
            unit: "C",
            mistakes: [
              {
                value: n(B).mul(n(L)).mul(vm).div(n(R)),
                why: t(
                  "That is the final current; charge is the change of flux over $R$.",
                  "那是最终的电流；电荷量等于磁通量变化除以 $R$。",
                ),
              },
            ],
            solution: t(
              `The circuit's area grows by $Lh$, so $\\Delta\\Phi = BLh = ${show(n(B).mul(n(L)).mul(h))}\\ \\mathrm{Wb}$, and

$$q = \\frac{\\Delta\\Phi}{R} = \\frac{${show(n(B).mul(n(L)).mul(h))}}{${R}} ${approx(charge)} ${qty(charge, "C")}.$$

**Check.** This needs no knowledge of how the speed changed: the average current times the time is $\\frac{BL\\bar{v}}{R}\\Delta t = \\frac{BLh}{R}$. ✓`,
              `回路面积增加 $Lh$，$\\Delta\\Phi = BLh = ${show(n(B).mul(n(L)).mul(h))}\\ \\mathrm{Wb}$，所以

$$q = \\frac{\\Delta\\Phi}{R} = \\frac{${show(n(B).mul(n(L)).mul(h))}}{${R}} ${approx(charge)} ${qty(charge, "C")}.$$

**检验。** 这不需要知道速度如何变化：平均电流乘时间为 $\\frac{BL\\bar{v}}{R}\\Delta t = \\frac{BLh}{R}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoRodFallingOnRails asks a rod falling on vertical rails in a field: terminal speed, acceleration, heat and charge. */
export const gaokaoRodFallingOnRails = examTopic(
  "gaokao-rod-falling-on-rails",
  t("Gaokao: A Rod Falling on Vertical Rails", "高考：导体棒沿竖直导轨下落"),
  t(
    "Exam questions on a rod falling on vertical rails in a magnetic field: its terminal speed, its acceleration on the way, the heat made and the charge passed.",
    "导体棒沿竖直导轨在磁场中下落的高考题：收尾速度、途中的加速度、产生的热量和通过的电荷量。",
  ),
  "electricity-and-magnetism",
  ["rods-on-rails", "work-energy-theorem"],
  ["motional-emf"],
  t(
    "A force that grows with the speed until it balances the weight: the papers ask the terminal speed, then use energy for the heat.",
    "随速度增大、直到与重力平衡的安培力：高考先问收尾速度，再用能量求热量。",
  ),
  [fallKp, fallHarderKp],
);
