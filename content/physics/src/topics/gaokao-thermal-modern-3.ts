import type { KnowledgePointDef } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a third set of exam topics of heat, oscillations and modern physics.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

// Half-life

const halfCases = [
  [16, "3.8", 3],
  [32, 5, 4],
  [64, 8, 5],
  [40, 12, 3],
  [80, "2.5", 4],
  [96, 6, 5],
  [24, 15, 3],
  [48, 10, 4],
  [128, 2, 5],
  [72, 20, 3],
  [56, 14, 4],
  [160, 4, 5],
] as const;

const halfExplanation = t(
  `In each **half-life** $T$, half of the radioactive nuclei still present decay. After a time $t$, the mass left is

$$m = m_0\\left(\\frac{1}{2}\\right)^{t/T}.$$

The half-life belongs to the nucleus: heat, pressure and chemical bonding do not change it. It describes a large number of nuclei; for one nucleus it gives only a probability.

Carbon dating uses carbon-14, with $T = 5730$ years: a sample whose carbon-14 has fallen to $\\left(\\frac{1}{2}\\right)^k$ of that in living matter is $k$ half-lives old.

> **Watch out.** After $k$ half-lives the remainder is $\\frac{1}{2^k}$, not $\\frac{1}{2k}$: each half-life halves what is left.`,
  `每经过一个**半衰期** $T$，尚未衰变的放射性原子核就有一半发生衰变。经过时间 $t$，剩余质量为

$$m = m_0\\left(\\frac{1}{2}\\right)^{t/T}.$$

半衰期由原子核本身决定，与温度、压强和化学状态无关。它是对大量原子核的统计规律，对单个原子核只表示概率。

碳 14 测年利用 $T = 5730$ 年的碳 14：样品中碳 14 的含量降为活体中的 $\\left(\\frac{1}{2}\\right)^k$，就经过了 $k$ 个半衰期。

> **注意。** 经过 $k$ 个半衰期，剩余 $\\frac{1}{2^k}$，而不是 $\\frac{1}{2k}$：每个半衰期都使剩下的减半。`,
);

const halfKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The mass left and the mass decayed", "剩余质量与衰变的质量"),
  explanation: halfExplanation,
  generate(rng) {
    const [m0, T, k] = rng.cycle(halfCases);
    const time = n(T).mul(n(k));
    const left = n(m0).div(n(2 ** k));
    const gone = n(m0).sub(left);
    return multistep(
      {
        prompt: t(
          `A sample holds $${qty(m0, "g")}$ of a radioactive element whose half-life is $${T}$ days.`,
          `某样品含 $${qty(m0, "g")}$ 放射性元素，该元素的半衰期为 $${T}$ 天。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(`How much of it is left after $${show(time)}$ days?`, `经过 $${show(time)}$ 天后还剩多少？`),
            answer: left,
            unit: "g",
            mistakes: [
              {
                value: n(m0).div(n(2 * k)),
                why: t(
                  "Each half-life halves what is left: divide by $2^k$, not $2k$.",
                  "每个半衰期都使剩余的减半：除以 $2^k$，不是 $2k$。",
                ),
              },
            ],
            solution: t(
              `The time is $\\frac{${show(time)}}{${T}} = ${k}$ half-lives, so

$$m = m_0\\left(\\frac{1}{2}\\right)^{${k}} = \\frac{${m0}}{${2 ** k}} ${approx(left)} ${qty(left, "g")}.$$

**Check.** Halving ${k} times: $${m0}$${Array.from({ length: k }, (_, i) => ` \\to ${show(n(m0).div(n(2 ** (i + 1))))}`).join("")}$. ✓`,
              `经过的时间为 $\\frac{${show(time)}}{${T}} = ${k}$ 个半衰期，所以

$$m = m_0\\left(\\frac{1}{2}\\right)^{${k}} = \\frac{${m0}}{${2 ** k}} ${approx(left)} ${qty(left, "g")}.$$

**检验。** 连续减半 ${k} 次：$${m0}$${Array.from({ length: k }, (_, i) => ` \\to ${show(n(m0).div(n(2 ** (i + 1))))}`).join("")}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much of it has decayed by then?", "这段时间内衰变了多少？"),
            answer: gone,
            unit: "g",
            mistakes: [
              { value: left, why: t("That is what is left; subtract it from the start.", "那是剩余的质量；要用原有质量减去它。") },
            ],
            solution: t(
              `What has decayed is what is no longer there:

$$\\Delta m = m_0 - m = ${m0} - ${show(left)} ${approx(gone)} ${qty(gone, "g")}.$$

**Check.** The two parts add up to the $${m0}\\ \\mathrm{g}$ at the start. ✓`,
              `衰变的质量就是不再存在的部分：

$$\\Delta m = m_0 - m = ${m0} - ${show(left)} ${approx(gone)} ${qty(gone, "g")}.$$

**检验。** 两部分之和等于原有的 $${m0}\\ \\mathrm{g}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const datingCases = [
  [3, 1],
  [4, 1],
  [5, 2],
  [3, 2],
  [4, 2],
  [5, 1],
  [3, 3],
  [4, 3],
  [5, 3],
  [2, 3],
  [2, 4],
  [3, 4],
] as const;

const halfHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Carbon dating", "碳 14 测年"),
  explanation: halfExplanation,
  generate(rng) {
    const [k, m] = rng.cycle(datingCases);
    const age = n(5730 * k);
    const pct = n(100).div(n(2 ** (k + m)));
    return multistep(
      {
        prompt: t(
          `The carbon-14 in a piece of ancient wood is $\\frac{1}{${2 ** k}}$ of that in living wood. The half-life of carbon-14 is $5730$ years. The wood is to be kept in a museum for another $${5730 * m}$ years.`,
          `一块古木中碳 14 的含量是活树中的 $\\frac{1}{${2 ** k}}$。碳 14 的半衰期为 $5730$ 年。这块古木将在博物馆中再保存 $${5730 * m}$ 年。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How many years ago did the tree die?", "这棵树大约死于多少年前？"),
            answer: age,
            unit: "",
            mistakes: [
              {
                value: n(5730 * 2 ** k),
                why: t(
                  `$\\frac{1}{${2 ** k}} = \\left(\\frac{1}{2}\\right)^{${k}}$: that is ${k} half-lives.`,
                  `$\\frac{1}{${2 ** k}} = \\left(\\frac{1}{2}\\right)^{${k}}$：这是 ${k} 个半衰期。`,
                ),
              },
            ],
            solution: t(
              `Since $\\frac{1}{${2 ** k}} = \\left(\\frac{1}{2}\\right)^{${k}}$, the carbon-14 has been halving for ${k} half-lives since the tree stopped taking in carbon:

$$t = ${k}T = ${k}\\times5730 ${approx(age)} ${show(age)}\\ \\text{years}.$$

**Check.** $\\left(\\frac{1}{2}\\right)^{${show(age)}/5730} = \\frac{1}{${2 ** k}}$. ✓`,
              `由于 $\\frac{1}{${2 ** k}} = \\left(\\frac{1}{2}\\right)^{${k}}$，树停止吸收碳以后，碳 14 已经经过了 ${k} 个半衰期：

$$t = ${k}T = ${k}\\times5730 ${approx(age)} ${show(age)}\\ \\text{年}.$$

**检验。** $\\left(\\frac{1}{2}\\right)^{${show(age)}/5730} = \\frac{1}{${2 ** k}}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "What percentage of the living amount will be left at the end of that time?",
              "保存期满时，碳 14 的含量是活树中的百分之几？",
            ),
            answer: pct,
            unit: "%",
            mistakes: [
              {
                value: n(100)
                  .div(n(2 ** k))
                  .div(n(2 * m)),
                why: t(
                  `Another ${m} half-life${m > 1 ? "s" : ""}: halve ${m} more time${m > 1 ? "s" : ""}, dividing by $2^{${m}}$.`,
                  `再经过 ${m} 个半衰期：再减半 ${m} 次，除以 $2^{${m}}$。`,
                ),
              },
            ],
            solution: t(
              `$${5730 * m}$ years is ${m} more half-li${m > 1 ? "ves" : "fe"}, so the fraction is halved ${m} more time${m > 1 ? "s" : ""}:

$$\\frac{1}{${2 ** k}}\\times\\left(\\frac{1}{2}\\right)^{${m}} = \\frac{1}{${2 ** (k + m)}} ${approx(pct)} ${qty(pct, "%")}.$$

**Check.** In all, $${k + m}$ half-lives since the tree died. ✓`,
              `$${5730 * m}$ 年是再经过 ${m} 个半衰期，含量再减半 ${m} 次：

$$\\frac{1}{${2 ** k}}\\times\\left(\\frac{1}{2}\\right)^{${m}} = \\frac{1}{${2 ** (k + m)}} ${approx(pct)} ${qty(pct, "%")}.$$

**检验。** 从树死亡算起共经过 $${k + m}$ 个半衰期。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoHalfLife asks the mass left and decayed after whole half-lives, and carbon dating. */
export const gaokaoHalfLife = examTopic(
  "gaokao-half-life",
  t("Gaokao: Half-Life", "高考：半衰期"),
  t(
    "Exam questions on half-life: the mass left and the mass decayed after whole half-lives, and the age of ancient wood from its carbon-14.",
    "半衰期的高考题：经过整数个半衰期后剩余和衰变的质量，以及由碳 14 含量推算古木的年代。",
  ),
  "modern",
  ["half-life"],
  [],
  t(
    "Halving again and again: the papers ask what is left, what has gone, and how long it took.",
    "一次又一次地减半：高考考查剩下多少、衰变了多少以及经过了多长时间。",
  ),
  [halfKp, halfHarderKp],
);

// Matter waves

const H = 6.63e-34;
const ME = 9.1e-31;
const MP = 1.67e-27;
const E = 1.6e-19;

const electronCases = [50, 100, 150, 200, 300, 400, 500, 600, 800, 1000, 1500, 2000] as const;

const waveExplanation = t(
  `Every moving particle has a **de Broglie wavelength** $\\lambda = \\frac{h}{p}$, with $h = 6.63\\times10^{-34}\\ \\mathrm{J\\cdot s}$. A particle of charge $q$ and mass $m$ accelerated from rest through a voltage $U$ has $qU = \\frac{p^2}{2m}$, so

$$p = \\sqrt{2mqU}, \\qquad \\lambda = \\frac{h}{\\sqrt{2mqU}}.$$

Electrons accelerated through about $100\\ \\mathrm{V}$ have wavelengths near $0.1\\ \\mathrm{nm}$, the spacing of atoms in a crystal, which is why crystals diffract them.

> **Watch out.** The kinetic energy is $qU$ in joules: multiply the voltage by the charge in coulombs before using $p = \\sqrt{2mE_k}$.`,
  `运动的粒子都有**德布罗意波长** $\\lambda = \\frac{h}{p}$，$h = 6.63\\times10^{-34}\\ \\mathrm{J\\cdot s}$。电荷量为 $q$、质量为 $m$ 的粒子从静止经电压 $U$ 加速，$qU = \\frac{p^2}{2m}$，所以

$$p = \\sqrt{2mqU}, \\qquad \\lambda = \\frac{h}{\\sqrt{2mqU}}.$$

经约 $100\\ \\mathrm{V}$ 加速的电子，波长约为 $0.1\\ \\mathrm{nm}$，与晶体中原子的间距相当，所以晶体能使电子发生衍射。

> **注意。** 动能 $qU$ 以焦为单位：先用电压乘以电荷量（库），再用 $p = \\sqrt{2mE_k}$。`,
);

const waveKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("An electron's speed and wavelength", "电子的速度与波长"),
  explanation: waveExplanation,
  generate(rng) {
    const U = rng.cycle(electronCases);
    const v = sci(Math.sqrt((2 * E * U) / ME));
    const lam = sci((H / Math.sqrt(2 * ME * E * U)) * 1e9);
    return multistep(
      {
        prompt: t(
          `An electron is accelerated from rest through $${qty(U, "V")}$. Take $m_e = 9.1\\times10^{-31}\\ \\mathrm{kg}$, $e = 1.6\\times10^{-19}\\ \\mathrm{C}$, $h = 6.63\\times10^{-34}\\ \\mathrm{J\\cdot s}$, and ignore relativity.`,
          `电子从静止经 $${qty(U, "V")}$ 的电压加速。取 $m_e = 9.1\\times10^{-31}\\ \\mathrm{kg}$，$e = 1.6\\times10^{-19}\\ \\mathrm{C}$，$h = 6.63\\times10^{-34}\\ \\mathrm{J\\cdot s}$，不考虑相对论效应。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How fast is it moving?", "电子获得的速度是多大？"),
            answer: v,
            unit: "m/s",
            mistakes: [
              {
                value: sci(Math.sqrt((E * U) / ME)),
                why: t("$eU = \\tfrac{1}{2}mv^2$: keep the factor 2.", "$eU = \\tfrac{1}{2}mv^2$：别丢掉因子 2。"),
              },
            ],
            solution: t(
              `The field's work becomes kinetic energy, $eU = \\tfrac{1}{2}m_ev^2$:

$$v = \\sqrt{\\frac{2eU}{m_e}} = \\sqrt{\\frac{2\\times1.6\\times10^{-19}\\times${U}}{9.1\\times10^{-31}}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** It is well below the speed of light, so ignoring relativity is fair. ✓`,
              `电场力做的功转化为动能，$eU = \\tfrac{1}{2}m_ev^2$：

$$v = \\sqrt{\\frac{2eU}{m_e}} = \\sqrt{\\frac{2\\times1.6\\times10^{-19}\\times${U}}{9.1\\times10^{-31}}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 它远小于光速，不考虑相对论效应是合理的。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is its de Broglie wavelength?", "电子的德布罗意波长是多少？"),
            answer: lam,
            unit: "nm",
            mistakes: [
              {
                value: sci(lam.toNumber() * Math.SQRT2),
                why: t("$p = \\sqrt{2m_eeU}$: the 2 belongs inside the root.", "$p = \\sqrt{2m_eeU}$：根号里有因子 2。"),
              },
            ],
            solution: t(
              `The momentum is $p = m_ev = \\sqrt{2m_eeU}$, so

$$\\lambda = \\frac{h}{\\sqrt{2m_eeU}} = \\frac{6.63\\times10^{-34}}{\\sqrt{2\\times9.1\\times10^{-31}\\times1.6\\times10^{-19}\\times${U}}}\\ \\mathrm{m} ${approx(lam)} ${qty(lam, "nm")}.$$

**Check.** $\\lambda \\propto \\frac{1}{\\sqrt U}$: four times the voltage halves the wavelength. ✓`,
              `电子的动量 $p = m_ev = \\sqrt{2m_eeU}$，所以

$$\\lambda = \\frac{h}{\\sqrt{2m_eeU}} = \\frac{6.63\\times10^{-34}}{\\sqrt{2\\times9.1\\times10^{-31}\\times1.6\\times10^{-19}\\times${U}}}\\ \\mathrm{m} ${approx(lam)} ${qty(lam, "nm")}.$$

**检验。** $\\lambda \\propto \\frac{1}{\\sqrt U}$：电压变为 4 倍，波长减半。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const particles = {
  proton: { en: "a proton", zh: "质子", m: 1, q: 1 },
  deuteron: { en: "a deuteron", zh: "氘核", m: 2, q: 1 },
  alpha: { en: "an alpha particle", zh: "α 粒子", m: 4, q: 2 },
} as const;

type Particle = keyof typeof particles;

const pairCases: readonly (readonly [Particle, Particle, number])[] = [
  ["proton", "alpha", 100],
  ["proton", "deuteron", 200],
  ["deuteron", "alpha", 400],
  ["proton", "alpha", 500],
  ["proton", "deuteron", 1000],
  ["deuteron", "alpha", 50],
  ["proton", "alpha", 2000],
  ["proton", "deuteron", 300],
  ["deuteron", "alpha", 800],
  ["proton", "alpha", 250],
  ["proton", "deuteron", 600],
  ["deuteron", "alpha", 1500],
];

const waveHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Two particles through the same voltage", "经同一电压加速的两种粒子"),
  explanation: waveExplanation,
  generate(rng) {
    const [a, b, U] = rng.cycle(pairCases);
    const A = particles[a];
    const B = particles[b];
    const lam = sci((H / Math.sqrt(2 * A.m * MP * A.q * E * U)) * 1e12);
    const ratio = sci(Math.sqrt((B.m * B.q) / (A.m * A.q)));
    return multistep(
      {
        prompt: t(
          `${A.en[0]?.toUpperCase()}${A.en.slice(1)} and ${B.en} are each accelerated from rest through $${qty(U, "V")}$. Take the proton's mass as $1.67\\times10^{-27}\\ \\mathrm{kg}$, a deuteron's as twice and an alpha particle's as four times that, $e = 1.6\\times10^{-19}\\ \\mathrm{C}$ and $h = 6.63\\times10^{-34}\\ \\mathrm{J\\cdot s}$.`,
          `${A.zh}和${B.zh}分别从静止经 $${qty(U, "V")}$ 的电压加速。质子质量取 $1.67\\times10^{-27}\\ \\mathrm{kg}$，氘核质量是它的 2 倍，α 粒子质量是它的 4 倍，$e = 1.6\\times10^{-19}\\ \\mathrm{C}$，$h = 6.63\\times10^{-34}\\ \\mathrm{J\\cdot s}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(`What is the de Broglie wavelength of ${A.en}?`, `${A.zh}的德布罗意波长是多少？`),
            answer: lam,
            unit: "pm",
            mistakes: [
              {
                value: sci(lam.toNumber() * Math.sqrt(1836)),
                why: t(
                  "That is the wavelength with an electron's mass: use the particle's own mass.",
                  "这是按电子质量算的波长：要用该粒子自身的质量。",
                ),
              },
            ],
            solution: t(
              `It has charge $${A.q}e$ and mass $${A.m}m_p$, so $p = \\sqrt{2mqU}$ and

$$\\lambda = \\frac{h}{\\sqrt{2\\times${A.m}\\times1.67\\times10^{-27}\\times${A.q}\\times1.6\\times10^{-19}\\times${U}}}\\ \\mathrm{m} ${approx(lam)} ${qty(lam, "pm")}.$$

**Check.** It is about forty times shorter than an electron's through the same voltage, as $\\sqrt{\\frac{m_p}{m_e}} \\approx 43$. ✓`,
              `它的电荷量为 $${A.q}e$、质量为 $${A.m}m_p$，$p = \\sqrt{2mqU}$，

$$\\lambda = \\frac{h}{\\sqrt{2\\times${A.m}\\times1.67\\times10^{-27}\\times${A.q}\\times1.6\\times10^{-19}\\times${U}}}\\ \\mathrm{m} ${approx(lam)} ${qty(lam, "pm")}.$$

**检验。** 它比经同一电压加速的电子的波长短约四十倍，因为 $\\sqrt{\\frac{m_p}{m_e}} \\approx 43$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(`What is the ratio of the wavelength of ${A.en} to that of ${B.en}?`, `${A.zh}与${B.zh}的德布罗意波长之比是多少？`),
            answer: ratio,
            unit: "",
            mistakes: [
              {
                value: sci((B.m * B.q) / (A.m * A.q)),
                why: t(
                  "$\\lambda \\propto \\frac{1}{\\sqrt{mq}}$: take the square root.",
                  "$\\lambda \\propto \\frac{1}{\\sqrt{mq}}$：要开平方。",
                ),
              },
            ],
            solution: t(
              `Through the same voltage, $\\lambda = \\frac{h}{\\sqrt{2mqU}} \\propto \\frac{1}{\\sqrt{mq}}$, so

$$\\frac{\\lambda_1}{\\lambda_2} = \\sqrt{\\frac{m_2q_2}{m_1q_1}} = \\sqrt{\\frac{${B.m}\\times${B.q}}{${A.m}\\times${A.q}}} ${approx(ratio)} ${show(ratio)}.$$

**Check.** The heavier, more highly charged particle gains more momentum and has the shorter wavelength. ✓`,
              `经同一电压加速，$\\lambda = \\frac{h}{\\sqrt{2mqU}} \\propto \\frac{1}{\\sqrt{mq}}$，所以

$$\\frac{\\lambda_1}{\\lambda_2} = \\sqrt{\\frac{m_2q_2}{m_1q_1}} = \\sqrt{\\frac{${B.m}\\times${B.q}}{${A.m}\\times${A.q}}} ${approx(ratio)} ${show(ratio)}.$$

**检验。** 质量大、电荷量大的粒子获得的动量大，波长短。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoMatterWaves asks de Broglie wavelengths of particles accelerated through a voltage. */
export const gaokaoMatterWaves = examTopic(
  "gaokao-matter-waves",
  t("Gaokao: Matter Waves", "高考：物质波"),
  t(
    "Exam questions on de Broglie wavelengths: an electron's speed and wavelength after acceleration, and the wavelengths of two particles through the same voltage.",
    "德布罗意波长的高考题：加速后电子的速度与波长，以及经同一电压加速的两种粒子的波长之比。",
  ),
  "modern",
  ["matter-waves"],
  [],
  t(
    "$\\lambda = \\frac{h}{p}$ with $p = \\sqrt{2mqU}$: the papers ask the number and the ratio.",
    "$\\lambda = \\frac{h}{p}$，$p = \\sqrt{2mqU}$：高考考查具体数值和比值。",
  ),
  [waveKp, waveHarderKp],
);

// Energy from nuclear reactions

const defectCases = [
  "0.0189",
  "0.0035",
  "0.0044",
  "0.0187",
  "0.0196",
  "0.0045",
  "0.0198",
  "0.0062",
  "0.0091",
  "0.0123",
  "0.0154",
  "0.0228",
] as const;

const nuclearExplanation = t(
  `When a nuclear reaction lowers the total mass by $\\Delta m$, it releases energy $\\Delta E = \\Delta mc^2$. With masses in atomic mass units, $1\\ \\mathrm{u}$ corresponds to $931.5\\ \\mathrm{MeV}$, and $1\\ \\mathrm{MeV} = 1.6\\times10^{-13}\\ \\mathrm{J}$.

When a nucleus at rest decays, the two products fly apart with **equal and opposite momenta**. Since $E_k = \\frac{p^2}{2m}$, the lighter one takes the larger share: an alpha particle from a nucleus of mass number $A$ takes $\\frac{A - 4}{A}$ of the energy released, and the new nucleus $\\frac{4}{A}$.

> **Watch out.** The alpha particle does not take all the energy: the recoiling nucleus takes a little, in the ratio of the masses the other way round.`,
  `核反应中总质量减少 $\\Delta m$，释放的能量为 $\\Delta E = \\Delta mc^2$。质量以原子质量单位表示时，$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$，$1\\ \\mathrm{MeV} = 1.6\\times10^{-13}\\ \\mathrm{J}$。

静止的原子核衰变时，两个产物的动量**等大反向**。由 $E_k = \\frac{p^2}{2m}$，质量小的分得的动能多：质量数为 $A$ 的原子核放出 α 粒子时，α 粒子得到释放能量的 $\\frac{A - 4}{A}$，新核得到 $\\frac{4}{A}$。

> **注意。** α 粒子并不得到全部能量：反冲的新核也分得一小部分，动能之比与质量之比相反。`,
);

const nuclearKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The energy from a mass defect", "由质量亏损求核能"),
  explanation: nuclearExplanation,
  generate(rng) {
    const dm = rng.cycle(defectCases);
    const MeV = n(dm).mul(n("931.5"));
    const pJ = MeV.mul(n("0.16"));
    return multistep(
      {
        prompt: t(
          `In a nuclear reaction the total mass of the products is $${dm}\\ \\mathrm{u}$ less than that of the nuclei that react. Take $1\\ \\mathrm{u}$ as $931.5\\ \\mathrm{MeV}$.`,
          `某核反应中，生成物的总质量比反应前原子核的总质量少 $${dm}\\ \\mathrm{u}$。$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How much energy does one reaction release, in MeV?", "一次反应释放多少能量？（以 MeV 为单位）"),
            answer: MeV,
            unit: "MeV",
            mistakes: [
              {
                value: n(dm).mul(n(931500)),
                why: t(
                  "$931\\,500$ is the figure in keV: the answer is asked in MeV, with $1\\ \\mathrm{u}$ giving $931.5\\ \\mathrm{MeV}$.",
                  "$931\\,500$ 是以 keV 为单位的数值：题目要求以 MeV 为单位，$1\\ \\mathrm{u}$ 对应 $931.5\\ \\mathrm{MeV}$。",
                ),
              },
            ],
            solution: t(
              `The lost mass becomes energy, $\\Delta E = \\Delta mc^2$:

$$\\Delta E = ${dm}\\times931.5\\ \\mathrm{MeV} ${approx(MeV)} ${qty(MeV, "MeV")}.$$

**Check.** A few MeV per reaction, millions of times the few eV of a chemical bond. ✓`,
              `亏损的质量转化为能量，$\\Delta E = \\Delta mc^2$：

$$\\Delta E = ${dm}\\times931.5\\ \\mathrm{MeV} ${approx(MeV)} ${qty(MeV, "MeV")}.$$

**检验。** 每次反应释放几 MeV，是化学键几 eV 的上百万倍。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "How much is that in joules, in units of $10^{-12}\\ \\mathrm{J}$ (picojoules)?",
              "这相当于多少焦？（以 $10^{-12}\\ \\mathrm{J}$，即 pJ 为单位）",
            ),
            answer: pJ,
            unit: "pJ",
            mistakes: [
              {
                value: MeV.mul(n("0.16")).div(n(1000000)),
                why: t(
                  "$1\\ \\mathrm{MeV} = 10^6\\ \\mathrm{eV} = 1.6\\times10^{-13}\\ \\mathrm{J}$: don't drop the $10^6$.",
                  "$1\\ \\mathrm{MeV} = 10^6\\ \\mathrm{eV} = 1.6\\times10^{-13}\\ \\mathrm{J}$：别漏掉 $10^6$。",
                ),
              },
            ],
            solution: t(
              `With $1\\ \\mathrm{MeV} = 1.6\\times10^{-13}\\ \\mathrm{J} = 0.16\\ \\mathrm{pJ}$,

$$\\Delta E = ${show(MeV)}\\times0.16\\ \\mathrm{pJ} ${approx(pJ)} ${qty(pJ, "pJ")}.$$

**Check.** The same from $\\Delta mc^2$ with $1\\ \\mathrm{u} = 1.66\\times10^{-27}\\ \\mathrm{kg}$ and $c = 3\\times10^8\\ \\mathrm{m/s}$, to within rounding. ✓`,
              `由 $1\\ \\mathrm{MeV} = 1.6\\times10^{-13}\\ \\mathrm{J} = 0.16\\ \\mathrm{pJ}$，

$$\\Delta E = ${show(MeV)}\\times0.16\\ \\mathrm{pJ} ${approx(pJ)} ${qty(pJ, "pJ")}.$$

**检验。** 用 $1\\ \\mathrm{u} = 1.66\\times10^{-27}\\ \\mathrm{kg}$、$c = 3\\times10^8\\ \\mathrm{m/s}$ 直接算 $\\Delta mc^2$，在舍入误差内结果相同。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const alphaCases = [
  [226, "4.87"],
  [238, "4.27"],
  [210, "5.41"],
  [222, "5.59"],
  [232, "4.08"],
  [234, "4.86"],
  [239, "5.24"],
  [241, "5.64"],
  [212, "8.95"],
  [218, "6.11"],
  [214, "7.83"],
  [220, "6.40"],
] as const;

const nuclearHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Sharing the energy of an alpha decay", "α 衰变中能量的分配"),
  explanation: nuclearExplanation,
  generate(rng) {
    const [A, Qv] = rng.cycle(alphaCases);
    const Ea = n(Qv)
      .mul(n(A - 4))
      .div(n(A));
    const Ey = n(Qv).mul(n(4)).div(n(A));
    return multistep(
      {
        prompt: t(
          `A nucleus of mass number ${A}, at rest, emits an alpha particle, releasing $${qty(Qv, "MeV")}$, all as kinetic energy of the two products. Take the masses in proportion to the mass numbers.`,
          `一个静止的质量数为 ${A} 的原子核放出一个 α 粒子，释放 $${qty(Qv, "MeV")}$ 的能量，全部转化为两个产物的动能。各粒子的质量与质量数成正比。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the alpha particle's kinetic energy?", "α 粒子的动能是多少？"),
            answer: Ea,
            unit: "MeV",
            mistakes: [{ value: n(Qv), why: t("The new nucleus recoils and takes a share.", "新核反冲，也分得一部分能量。") }],
            solution: t(
              `The momenta are equal and opposite, so with $E_k = \\frac{p^2}{2m}$ the energies are in the inverse ratio of the masses, $\\frac{E_\\alpha}{E_Y} = \\frac{${A - 4}}{4}$. The alpha particle takes

$$E_\\alpha = \\frac{${A - 4}}{${A}}\\times${Qv} ${approx(Ea)} ${qty(Ea, "MeV")}.$$

**Check.** Almost all of it: the heavy nucleus hardly moves. ✓`,
              `两者动量等大反向，由 $E_k = \\frac{p^2}{2m}$，动能与质量成反比，$\\frac{E_\\alpha}{E_Y} = \\frac{${A - 4}}{4}$。α 粒子得到

$$E_\\alpha = \\frac{${A - 4}}{${A}}\\times${Qv} ${approx(Ea)} ${qty(Ea, "MeV")}.$$

**检验。** 几乎是全部能量：重核几乎不动。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the recoiling nucleus's kinetic energy?", "反冲核的动能是多少？"),
            answer: Ey,
            unit: "MeV",
            mistakes: [
              {
                value: n(Qv)
                  .mul(n(4))
                  .div(n(A - 4)),
                why: t(
                  "Its share is $\\frac{4}{A}$ of the whole, not $\\frac{4}{A - 4}$.",
                  "它分得总能量的 $\\frac{4}{A}$，不是 $\\frac{4}{A - 4}$。",
                ),
              },
            ],
            solution: t(
              `The rest goes to the new nucleus, of mass number ${A - 4}:

$$E_Y = \\frac{4}{${A}}\\times${Qv} ${approx(Ey)} ${qty(Ey, "MeV")}.$$

**Check.** $${show(Ea)} + ${show(Ey)} = ${Qv}\\ \\mathrm{MeV}$. ✓`,
              `其余的能量归质量数为 ${A - 4} 的新核：

$$E_Y = \\frac{4}{${A}}\\times${Qv} ${approx(Ey)} ${qty(Ey, "MeV")}.$$

**检验。** $${show(Ea)} + ${show(Ey)} = ${Qv}\\ \\mathrm{MeV}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoNuclearEnergy asks the energy from a mass defect and how an alpha decay shares it. */
export const gaokaoNuclearEnergy = examTopic(
  "gaokao-nuclear-energy",
  t("Gaokao: Nuclear Energy", "高考：核能的计算"),
  t(
    "Exam questions on nuclear energy: the energy from a mass defect in MeV and joules, and how an alpha decay shares its energy between the alpha particle and the recoiling nucleus.",
    "核能计算的高考题：由质量亏损求释放的能量（MeV 与焦），以及 α 衰变中能量在 α 粒子与反冲核之间的分配。",
  ),
  "modern",
  ["mass-energy-in-reactions-and-decays"],
  [],
  t(
    "$\\Delta E = \\Delta mc^2$ and equal momenta: the papers ask the energy and who takes it.",
    "$\\Delta E = \\Delta mc^2$ 与等大的动量：高考考查释放多少能量以及能量归谁。",
  ),
  [nuclearKp, nuclearHarderKp],
);

// A gas heated at constant pressure or volume

const isobarCases = [
  [3, 27, 127, 1],
  [6, 27, 77, 2],
  [5, -23, 27, 1],
  [4, 7, 147, "1.5"],
  [10, 27, 87, 1],
  [8, 57, 177, 2],
  [2, 27, 327, 1],
  [9, 87, 177, "1.2"],
  [12, 7, 77, 1],
  [6, -23, 77, 2],
  [3, 117, 247, 1],
  [7, 77, 227, "1.5"],
] as const;

const gasExplanation = t(
  `For a fixed mass of gas, with temperatures in **kelvin**, $T = t + 273\\ \\mathrm{K}$:

- **At constant pressure** (Gay-Lussac's law), $\\frac{V}{T}$ is constant. As it expands by $\\Delta V$ it does work $W = p\\Delta V$.
- **At constant volume** (Charles's law), $\\frac{p}{T}$ is constant.

> **Watch out.** Use kelvin, not degrees Celsius: going from $27^\\circ\\mathrm{C}$ to $54^\\circ\\mathrm{C}$ does not double the volume.`,
  `一定质量的气体，温度用**热力学温度**，$T = t + 273\\ \\mathrm{K}$：

- **等压变化**（盖–吕萨克定律）：$\\frac{V}{T}$ 不变。体积膨胀 $\\Delta V$ 时，气体对外做功 $W = p\\Delta V$。
- **等容变化**（查理定律）：$\\frac{p}{T}$ 不变。

> **注意。** 要用热力学温度，不能用摄氏温度：从 $27^\\circ\\mathrm{C}$ 升到 $54^\\circ\\mathrm{C}$，体积并不加倍。`,
);

const gasKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Heating at constant pressure", "等压加热"),
  explanation: gasExplanation,
  generate(rng) {
    const [V1, t1, t2, p] = rng.cycle(isobarCases);
    const T1 = t1 + 273;
    const T2 = t2 + 273;
    const V2 = n(V1).mul(n(T2)).div(n(T1));
    const W = n(p)
      .mul(n(100))
      .mul(V2.sub(n(V1)));
    return multistep(
      {
        prompt: t(
          `A cylinder with a freely sliding piston holds $${qty(V1, "L")}$ of gas at $${t1}^\\circ\\mathrm{C}$ and a constant $${p}\\times10^5\\ \\mathrm{Pa}$. It is heated to $${t2}^\\circ\\mathrm{C}$.`,
          `带有可自由滑动活塞的汽缸内有 $${qty(V1, "L")}$ 气体，温度为 $${t1}^\\circ\\mathrm{C}$，压强保持 $${p}\\times10^5\\ \\mathrm{Pa}$ 不变。把它加热到 $${t2}^\\circ\\mathrm{C}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is its new volume?", "加热后气体的体积是多少？"),
            answer: V2,
            unit: "L",
            mistakes: [
              {
                value: n(V1 * Math.abs(t2)).div(n(Math.abs(t1))),
                why: t(
                  "Use kelvin: $\\frac{V_2}{V_1} = \\frac{T_2}{T_1}$ with $T = t + 273$.",
                  "要用热力学温度：$\\frac{V_2}{V_1} = \\frac{T_2}{T_1}$，$T = t + 273$。",
                ),
              },
            ],
            solution: t(
              `In kelvin, $T_1 = ${T1}\\ \\mathrm{K}$ and $T_2 = ${T2}\\ \\mathrm{K}$. At constant pressure $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$:

$$V_2 = V_1\\frac{T_2}{T_1} = ${V1}\\times\\frac{${T2}}{${T1}} ${approx(V2)} ${qty(V2, "L")}.$$

**Check.** Heated, it expands: $V_2 > V_1$. ✓`,
              `热力学温度 $T_1 = ${T1}\\ \\mathrm{K}$，$T_2 = ${T2}\\ \\mathrm{K}$。等压变化 $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$：

$$V_2 = V_1\\frac{T_2}{T_1} = ${V1}\\times\\frac{${T2}}{${T1}} ${approx(V2)} ${qty(V2, "L")}.$$

**检验。** 加热后膨胀：$V_2 > V_1$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much work does the gas do on the piston?", "气体对活塞做了多少功？"),
            answer: W,
            unit: "J",
            mistakes: [
              {
                value: n(p).mul(n(100)).mul(V2),
                why: t("Work is done only by the change of volume: $W = p\\Delta V$.", "只有体积的变化才对外做功：$W = p\\Delta V$。"),
              },
            ],
            solution: t(
              `The volume grows by $\\Delta V = ${show(V2)} - ${V1} = ${show(V2.sub(n(V1)))}\\ \\mathrm{L} = ${show(V2.sub(n(V1)).div(n(1000)))}\\ \\mathrm{m^3}$, at constant pressure:

$$W = p\\Delta V = ${p}\\times10^5\\times${show(V2.sub(n(V1)).div(n(1000)))} ${approx(W)} ${qty(W, "J")}.$$

**Check.** It is the area under the horizontal line on the $p$–$V$ graph. ✓`,
              `体积增加 $\\Delta V = ${show(V2)} - ${V1} = ${show(V2.sub(n(V1)))}\\ \\mathrm{L} = ${show(V2.sub(n(V1)).div(n(1000)))}\\ \\mathrm{m^3}$，压强不变：

$$W = p\\Delta V = ${p}\\times10^5\\times${show(V2.sub(n(V1)).div(n(1000)))} ${approx(W)} ${qty(W, "J")}.$$

**检验。** 它是 $p$–$V$ 图中水平线下的面积。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const isochorCases = [
  ["2.5", 27, 57, 3],
  ["2.0", 7, 77, 3],
  ["2.4", 27, 87, 3],
  ["1.5", -3, 87, 2],
  ["3.0", 27, 77, 4],
  ["2.2", 17, 67, 3],
  ["1.2", 27, 127, 2],
  ["2.8", 7, 47, 4],
  ["1.8", -23, 27, 3],
  ["2.6", 37, 87, 4],
  ["1.6", 27, 102, 2],
  ["2.0", -13, 47, "2.6"],
] as const;

const gasHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Heating at constant volume", "等容加热"),
  explanation: gasExplanation,
  generate(rng) {
    const [p1, t1, t2, pmax] = rng.cycle(isochorCases);
    const T1 = t1 + 273;
    const T2 = t2 + 273;
    const p2 = n(p1).mul(n(T2)).div(n(T1));
    const Tmax = n(T1).mul(n(pmax)).div(n(p1));
    const tmax = Tmax.sub(n(273));
    return multistep(
      {
        prompt: t(
          `A sealed rigid tank holds gas at $${p1}\\times10^5\\ \\mathrm{Pa}$ and $${t1}^\\circ\\mathrm{C}$.`,
          `密闭的刚性容器内气体的压强为 $${p1}\\times10^5\\ \\mathrm{Pa}$，温度为 $${t1}^\\circ\\mathrm{C}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              `What is its pressure at $${t2}^\\circ\\mathrm{C}$, in units of $10^5\\ \\mathrm{Pa}$?`,
              `温度升到 $${t2}^\\circ\\mathrm{C}$ 时压强是多少？（以 $10^5\\ \\mathrm{Pa}$ 为单位）`,
            ),
            answer: p2,
            unit: "",
            mistakes: [
              {
                value: n(p1)
                  .mul(n(Math.abs(t2)))
                  .div(n(Math.abs(t1))),
                why: t("Use kelvin: $\\frac{p_2}{p_1} = \\frac{T_2}{T_1}$.", "要用热力学温度：$\\frac{p_2}{p_1} = \\frac{T_2}{T_1}$。"),
              },
            ],
            solution: t(
              `At constant volume $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$, with $T_1 = ${T1}\\ \\mathrm{K}$ and $T_2 = ${T2}\\ \\mathrm{K}$:

$$p_2 = p_1\\frac{T_2}{T_1} = ${p1}\\times\\frac{${T2}}{${T1}} ${approx(p2)} ${show(p2)}\\times10^5\\ \\mathrm{Pa}.$$

**Check.** Faster molecules strike the walls harder and more often: the pressure rises. ✓`,
              `等容变化 $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$，$T_1 = ${T1}\\ \\mathrm{K}$，$T_2 = ${T2}\\ \\mathrm{K}$：

$$p_2 = p_1\\frac{T_2}{T_1} = ${p1}\\times\\frac{${T2}}{${T1}} ${approx(p2)} ${show(p2)}\\times10^5\\ \\mathrm{Pa}.$$

**检验。** 分子运动加快，撞击器壁更猛更频繁：压强增大。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `The tank is safe up to $${pmax}\\times10^5\\ \\mathrm{Pa}$. Up to what temperature, in degrees Celsius, may it be heated?`,
              `容器能承受的最大压强为 $${pmax}\\times10^5\\ \\mathrm{Pa}$。气体最高可加热到多少摄氏度？`,
            ),
            answer: tmax,
            unit: "°C",
            mistakes: [{ value: Tmax, why: t("That is in kelvin: subtract 273.", "那是热力学温度：要减去 273。") }],
            solution: t(
              `At the limit $\\frac{p_{\\max}}{T_{\\max}} = \\frac{p_1}{T_1}$:

$$T_{\\max} = T_1\\frac{p_{\\max}}{p_1} = ${T1}\\times\\frac{${pmax}}{${p1}} = ${show(Tmax)}\\ \\mathrm{K},$$

so $t_{\\max} = ${show(Tmax)} - 273 ${approx(tmax)} ${qty(tmax, "°C")}$.

**Check.** It is above $${t1}^\\circ\\mathrm{C}$, since the limit is above the starting pressure. ✓`,
              `达到极限时 $\\frac{p_{\\max}}{T_{\\max}} = \\frac{p_1}{T_1}$：

$$T_{\\max} = T_1\\frac{p_{\\max}}{p_1} = ${T1}\\times\\frac{${pmax}}{${p1}} = ${show(Tmax)}\\ \\mathrm{K},$$

所以 $t_{\\max} = ${show(Tmax)} - 273 ${approx(tmax)} ${qty(tmax, "°C")}$。

**检验。** 它高于 $${t1}^\\circ\\mathrm{C}$，因为最大压强高于初始压强。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoGasAtConstantPressureOrVolume asks a gas heated at constant pressure or volume, with temperatures in kelvin. */
export const gaokaoGasAtConstantPressureOrVolume = examTopic(
  "gaokao-gas-at-constant-pressure-or-volume",
  t("Gaokao: A Gas Heated at Constant Pressure or Volume", "高考：气体的等压变化与等容变化"),
  t(
    "Exam questions on a gas heated at constant pressure, with its new volume and the work it does, and at constant volume, with its new pressure and the safe temperature.",
    "气体等压与等容变化的高考题：等压加热后的体积和对外做的功，等容加热后的压强和允许的最高温度。",
  ),
  "thermal",
  ["charles-and-gay-lussacs-laws"],
  [],
  t(
    "Kelvin, always kelvin: the papers set temperatures in Celsius to test it.",
    "一定要用热力学温度：高考特意用摄氏温度给出数据来考查这一点。",
  ),
  [gasKp, gasHarderKp],
);

// Estimates of molecules

const substances = [
  { en: "water", zh: "水", M: 18, rho: "1.0", m: 9 },
  { en: "ethanol", zh: "酒精", M: 46, rho: "0.79", m: 23 },
  { en: "mercury", zh: "水银", M: 200, rho: "13.6", m: 50 },
  { en: "copper", zh: "铜", M: 64, rho: "8.9", m: 32 },
  { en: "aluminium", zh: "铝", M: 27, rho: "2.7", m: 54 },
  { en: "gold", zh: "金", M: 197, rho: "19.3", m: 394 },
  { en: "iron", zh: "铁", M: 56, rho: "7.9", m: 28 },
  { en: "silver", zh: "银", M: 108, rho: "10.5", m: 54 },
  { en: "lead", zh: "铅", M: 207, rho: "11.3", m: 414 },
  { en: "glycerol", zh: "甘油", M: 92, rho: "1.26", m: 46 },
  { en: "benzene", zh: "苯", M: 78, rho: "0.88", m: 39 },
  { en: "sodium", zh: "钠", M: 23, rho: "0.97", m: 46 },
] as const;

const NA = 6.0e23;

const moleculeExplanation = t(
  `Avogadro's number $N_A = 6.0\\times10^{23}\\ \\mathrm{mol^{-1}}$ links the large to the small. A mass $m$ of a substance of molar mass $M$ holds

$$N = \\frac{m}{M}N_A$$

molecules (or atoms). In a solid or liquid the molecules are packed close, so each takes up $V_0 = \\frac{M}{\\rho N_A}$; taking each as a small cube, its size is about $d = \\sqrt[3]{V_0}$, a few tenths of a nanometre.

In a gas the molecules are far apart: at $0^\\circ\\mathrm{C}$ and $1\\ \\mathrm{atm}$ a mole takes up $22.4\\ \\mathrm{L}$, a thousand times its volume as a liquid.

> **Watch out.** Keep the units together: with $M$ in $\\mathrm{g/mol}$ the mass must be in grams, and the density must be in $\\mathrm{kg/m^3}$ with $M$ in $\\mathrm{kg/mol}$.`,
  `阿伏加德罗常数 $N_A = 6.0\\times10^{23}\\ \\mathrm{mol^{-1}}$ 是联系宏观与微观的桥梁。摩尔质量为 $M$ 的物质，质量为 $m$ 时含有

$$N = \\frac{m}{M}N_A$$

个分子（或原子）。固体和液体中分子紧密排列，每个分子占据的体积 $V_0 = \\frac{M}{\\rho N_A}$；把分子看作小立方体，它的直径约为 $d = \\sqrt[3]{V_0}$，为十分之几纳米。

气体分子间距很大：$0^\\circ\\mathrm{C}$、$1\\ \\mathrm{atm}$ 下 1 摩尔气体的体积为 $22.4\\ \\mathrm{L}$，是液态时的上千倍。

> **注意。** 单位要配套：$M$ 用 $\\mathrm{g/mol}$ 时质量用克；密度用 $\\mathrm{kg/m^3}$ 时 $M$ 要用 $\\mathrm{kg/mol}$。`,
);

const moleculeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The number and size of molecules", "分子的数目与大小"),
  explanation: moleculeExplanation,
  generate(rng) {
    const s = rng.cycle(substances);
    const N = sci((s.m / s.M) * NA);
    const V0 = s.M / 1000 / (Number(s.rho) * 1000 * NA);
    const d = sci(Math.cbrt(V0) * 1e9);
    return multistep(
      {
        prompt: t(
          `The molar mass of ${s.en} is $${s.M}\\ \\mathrm{g/mol}$ and its density $${s.rho}\\times10^3\\ \\mathrm{kg/m^3}$. Take $N_A = 6.0\\times10^{23}\\ \\mathrm{mol^{-1}}$.`,
          `${s.zh}的摩尔质量为 $${s.M}\\ \\mathrm{g/mol}$，密度为 $${s.rho}\\times10^3\\ \\mathrm{kg/m^3}$。取 $N_A = 6.0\\times10^{23}\\ \\mathrm{mol^{-1}}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              `How many molecules (or atoms) are in $${s.m}\\ \\mathrm{g}$ of it?`,
              `$${s.m}\\ \\mathrm{g}$ ${s.zh}中含有多少个分子（或原子）？`,
            ),
            answer: N,
            unit: "",
            mistakes: [
              {
                value: sci((s.m / s.M / 1000) * NA),
                why: t(
                  "$M$ is in grams per mole, and so is the mass in grams: no factor of 1000.",
                  "$M$ 以克每摩尔为单位，质量也用克：不需要除以 1000。",
                ),
              },
            ],
            solution: t(
              `The amount of substance is $\\frac{m}{M} = \\frac{${s.m}}{${s.M}}\\ \\mathrm{mol}$, so

$$N = \\frac{m}{M}N_A = \\frac{${s.m}}{${s.M}}\\times6.0\\times10^{23} ${approx(N)} ${show(N)}.$$

**Check.** A fraction of a mole holds that fraction of $6.0\\times10^{23}$. ✓`,
              `物质的量 $\\frac{m}{M} = \\frac{${s.m}}{${s.M}}\\ \\mathrm{mol}$，所以

$$N = \\frac{m}{M}N_A = \\frac{${s.m}}{${s.M}}\\times6.0\\times10^{23} ${approx(N)} ${show(N)}.$$

**检验。** 几分之几摩尔就含有 $6.0\\times10^{23}$ 的几分之几个粒子。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "Taking each molecule (or atom) as a small cube, about how large is it?",
              "把分子（或原子）看作小立方体，它的边长约为多少？",
            ),
            answer: d,
            unit: "nm",
            mistakes: [
              {
                value: sci(Math.sqrt(V0) * 1e9),
                why: t("A volume's side is its cube root, not its square root.", "由体积求边长要开立方，不是开平方。"),
              },
            ],
            solution: t(
              `Each takes up $V_0 = \\frac{M}{\\rho N_A} = \\frac{${s.M}\\times10^{-3}}{${s.rho}\\times10^3\\times6.0\\times10^{23}}\\ \\mathrm{m^3} = ${show(sci(V0))}\\ \\mathrm{m^3}$, so

$$d = \\sqrt[3]{V_0} ${approx(d)} ${qty(d, "nm")}.$$

**Check.** A few tenths of a nanometre: the size of atoms. ✓`,
              `每个分子占据的体积 $V_0 = \\frac{M}{\\rho N_A} = \\frac{${s.M}\\times10^{-3}}{${s.rho}\\times10^3\\times6.0\\times10^{23}}\\ \\mathrm{m^3} = ${show(sci(V0))}\\ \\mathrm{m^3}$，所以

$$d = \\sqrt[3]{V_0} ${approx(d)} ${qty(d, "nm")}.$$

**检验。** 十分之几纳米，正是原子的尺度。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const roomCases = [30, 45, 60, 75, 90, 120, 150, 180, 36, 54, 84, 240] as const;

const moleculeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The molecules of air in a room", "房间里空气的分子"),
  explanation: moleculeExplanation,
  generate(rng) {
    const V = rng.cycle(roomCases);
    const mol = n(V * 1000).div(n("22.4"));
    const N = sci(mol.toNumber() * NA);
    const mass = mol.mul(n(29)).div(n(1000));
    return multistep(
      {
        prompt: t(
          `A room holds $${qty(V, "m^3")}$ of air at $0^\\circ\\mathrm{C}$ and $1\\ \\mathrm{atm}$, where a mole of gas takes up $22.4\\ \\mathrm{L}$. The molar mass of air is $29\\ \\mathrm{g/mol}$; take $N_A = 6.0\\times10^{23}\\ \\mathrm{mol^{-1}}$.`,
          `房间里有 $${qty(V, "m^3")}$ 空气，处于 $0^\\circ\\mathrm{C}$、$1\\ \\mathrm{atm}$，此时 1 摩尔气体的体积为 $22.4\\ \\mathrm{L}$。空气的摩尔质量为 $29\\ \\mathrm{g/mol}$，取 $N_A = 6.0\\times10^{23}\\ \\mathrm{mol^{-1}}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("About how many molecules of air are in the room?", "房间里约有多少个空气分子？"),
            answer: N,
            unit: "",
            mistakes: [
              {
                value: sci((V / 22.4) * NA),
                why: t(
                  "$1\\ \\mathrm{m^3} = 1000\\ \\mathrm{L}$: convert before dividing by $22.4\\ \\mathrm{L}$.",
                  "$1\\ \\mathrm{m^3} = 1000\\ \\mathrm{L}$：先换算再除以 $22.4\\ \\mathrm{L}$。",
                ),
              },
            ],
            solution: t(
              `The room holds $\\frac{${V}\\times10^3\\ \\mathrm{L}}{22.4\\ \\mathrm{L/mol}} = ${show(mol)}\\ \\mathrm{mol}$, so

$$N = ${show(mol)}\\times6.0\\times10^{23} ${approx(N)} ${show(N)}.$$

**Check.** About $3\\times10^{25}$ per cubic metre, times $${V}$. ✓`,
              `房间里空气的物质的量为 $\\frac{${V}\\times10^3\\ \\mathrm{L}}{22.4\\ \\mathrm{L/mol}} = ${show(mol)}\\ \\mathrm{mol}$，所以

$$N = ${show(mol)}\\times6.0\\times10^{23} ${approx(N)} ${show(N)}.$$

**检验。** 每立方米约 $3\\times10^{25}$ 个，再乘以 $${V}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the mass of the air in the room?", "房间里空气的质量是多少？"),
            answer: mass,
            unit: "kg",
            mistakes: [
              {
                value: mol.mul(n(29)),
                why: t(
                  "$29\\ \\mathrm{g/mol}$ gives grams: divide by 1000 for kilograms.",
                  "$29\\ \\mathrm{g/mol}$ 算出的是克：换算成千克要除以 1000。",
                ),
              },
            ],
            solution: t(
              `Each mole has a mass of $29\\ \\mathrm{g}$:

$$m = ${show(mol)}\\times29\\ \\mathrm{g} ${approx(mass)} ${qty(mass, "kg")}.$$

**Check.** About $1.3\\ \\mathrm{kg}$ per cubic metre, the density of air. ✓`,
              `每摩尔空气的质量为 $29\\ \\mathrm{g}$：

$$m = ${show(mol)}\\times29\\ \\mathrm{g} ${approx(mass)} ${qty(mass, "kg")}.$$

**检验。** 每立方米约 $1.3\\ \\mathrm{kg}$，正是空气的密度。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoEstimatesOfMolecules asks estimates from Avogadro's number: molecules in a sample, their size, and the air in a room. */
export const gaokaoEstimatesOfMolecules = examTopic(
  "gaokao-estimates-of-molecules",
  t("Gaokao: Estimates of Molecules", "高考：微观量的估算"),
  t(
    "Exam questions estimating with Avogadro's number: the molecules in a sample and their size, and the number and mass of the molecules of air in a room.",
    "用阿伏加德罗常数估算的高考题：样品中的分子数和分子大小，房间里空气分子的数目和空气的质量。",
  ),
  "thermal",
  ["molecular-kinetic-theory"],
  [],
  t(
    "Avogadro's number joins the grams to the molecules: the papers ask how many and how big.",
    "阿伏加德罗常数把宏观的克与微观的分子联系起来：高考考查有多少个、有多大。",
  ),
  [moleculeKp, moleculeHarderKp],
);

// A simple pendulum

const lengthCases = ["0.25", "0.36", "0.49", "0.64", "0.81", 1, "1.21", "1.44", "1.69", "1.96", "2.25", "2.56"] as const;

const pendulumExplanation = t(
  `For small swings, a simple pendulum of length $L$ has the period

$$T = 2\\pi\\sqrt{\\frac{L}{g}},$$

whatever its mass and, for small swings, whatever its amplitude. With $g = \\pi^2\\ \\mathrm{m/s^2} \\approx 9.87\\ \\mathrm{m/s^2}$, this is $T = 2\\sqrt{L}$ seconds with $L$ in metres: a pendulum $1\\ \\mathrm{m}$ long beats seconds.

Where $g$ is smaller, as on the Moon, the pendulum swings more slowly, and a pendulum clock runs slow.

> **Watch out.** The period goes as $\\sqrt L$: halving the period needs a quarter of the length.`,
  `摆角很小时，摆长为 $L$ 的单摆的周期为

$$T = 2\\pi\\sqrt{\\frac{L}{g}},$$

与摆球质量无关，摆角很小时也与振幅无关。取 $g = \\pi^2\\ \\mathrm{m/s^2} \\approx 9.87\\ \\mathrm{m/s^2}$，则 $L$ 以米为单位时 $T = 2\\sqrt{L}$ 秒：摆长 $1\\ \\mathrm{m}$ 的单摆周期恰为 $2\\ \\mathrm{s}$（秒摆）。

在 $g$ 较小的地方（如月球上），单摆摆得慢，摆钟会走慢。

> **注意。** 周期与 $\\sqrt L$ 成正比：周期减半，摆长要变为原来的四分之一。`,
);

const pendulumKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The period and the length", "周期与摆长"),
  explanation: pendulumExplanation,
  generate(rng) {
    const L = rng.cycle(lengthCases);
    const T = sci(2 * Math.sqrt(Number(L)));
    const quarter = n(L).div(n(4));
    return multistep(
      {
        prompt: t(
          `A simple pendulum is $${qty(L, "m")}$ long. Take $g = \\pi^2\\ \\mathrm{m/s^2}$.`,
          `单摆的摆长为 $${qty(L, "m")}$。取 $g = \\pi^2\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is its period for small swings?", "摆角很小时它的周期是多少？"),
            answer: T,
            unit: "s",
            mistakes: [
              {
                value: sci(2 * Number(L)),
                why: t("$T \\propto \\sqrt L$: take the square root of the length.", "$T \\propto \\sqrt L$：要对摆长开平方。"),
              },
            ],
            solution: t(
              `With $g = \\pi^2$,

$$T = 2\\pi\\sqrt{\\frac{L}{\\pi^2}} = 2\\sqrt{L} = 2\\sqrt{${L}} ${approx(T)} ${qty(T, "s")}.$$

**Check.** A $1\\ \\mathrm{m}$ pendulum gives $2\\ \\mathrm{s}$; this one is ${Number(L) > 1 ? "longer and slower" : Number(L) < 1 ? "shorter and quicker" : "exactly that"}. ✓`,
              `取 $g = \\pi^2$，

$$T = 2\\pi\\sqrt{\\frac{L}{\\pi^2}} = 2\\sqrt{L} = 2\\sqrt{${L}} ${approx(T)} ${qty(T, "s")}.$$

**检验。** $1\\ \\mathrm{m}$ 的单摆周期为 $2\\ \\mathrm{s}$；这个单摆${Number(L) > 1 ? "更长，摆得更慢" : Number(L) < 1 ? "更短，摆得更快" : "正是秒摆"}。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("To what length must it be changed to halve its period?", "要使周期减半，摆长应改为多少？"),
            answer: quarter,
            unit: "m",
            mistakes: [
              {
                value: n(L).div(n(2)),
                why: t(
                  "$T \\propto \\sqrt L$: halving $T$ needs a quarter of $L$.",
                  "$T \\propto \\sqrt L$：周期减半，摆长要变为四分之一。",
                ),
              },
            ],
            solution: t(
              `Since $T \\propto \\sqrt L$, $\\frac{L'}{L} = \\left(\\frac{T'}{T}\\right)^2 = \\frac{1}{4}$:

$$L' = \\frac{${L}}{4} ${approx(quarter)} ${qty(quarter, "m")}.$$

**Check.** $2\\sqrt{${show(quarter)}} = ${show(sci(2 * Math.sqrt(quarter.toNumber())))}\\ \\mathrm{s}$, half of $${show(T)}\\ \\mathrm{s}$. ✓`,
              `由 $T \\propto \\sqrt L$，$\\frac{L'}{L} = \\left(\\frac{T'}{T}\\right)^2 = \\frac{1}{4}$：

$$L' = \\frac{${L}}{4} ${approx(quarter)} ${qty(quarter, "m")}.$$

**检验。** $2\\sqrt{${show(quarter)}} = ${show(sci(2 * Math.sqrt(quarter.toNumber())))}\\ \\mathrm{s}$，是 $${show(T)}\\ \\mathrm{s}$ 的一半。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const planetCases = [
  [1, 4],
  [1, 9],
  ["0.25", 4],
  ["0.64", 16],
  [1, "2.25"],
  ["0.81", 9],
  ["1.44", 4],
  ["0.36", "6.25"],
  [1, 16],
  ["0.49", 4],
  ["2.25", 9],
  ["0.64", "2.25"],
] as const;

const pendulumHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A pendulum where gravity is weaker", "重力加速度较小处的单摆"),
  explanation: pendulumExplanation,
  generate(rng) {
    const [L, f] = rng.cycle(planetCases);
    const root = Math.sqrt(Number(f));
    const T = sci(2 * Math.sqrt(Number(L)) * root);
    const shown = sci(3600 / root);
    return multistep(
      {
        prompt: t(
          `A pendulum clock with a pendulum $${qty(L, "m")}$ long keeps true time on the Earth, where $g = \\pi^2\\ \\mathrm{m/s^2}$. It is taken to a body where $g$ is $\\frac{1}{${f}}$ of the Earth's.`,
          `摆长为 $${qty(L, "m")}$ 的摆钟在地球上（$g = \\pi^2\\ \\mathrm{m/s^2}$）走时准确。把它带到重力加速度为地球的 $\\frac{1}{${f}}$ 的天体上。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the pendulum's period there?", "摆在那里的周期是多少？"),
            answer: T,
            unit: "s",
            mistakes: [
              {
                value: sci((2 * Math.sqrt(Number(L))) / root),
                why: t(
                  "Weaker gravity, slower swing: $T \\propto \\frac{1}{\\sqrt g}$ grows.",
                  "重力加速度小，摆得慢：$T \\propto \\frac{1}{\\sqrt g}$ 变大。",
                ),
              },
            ],
            solution: t(
              `On the Earth $T_0 = 2\\sqrt{${L}} = ${show(sci(2 * Math.sqrt(Number(L))))}\\ \\mathrm{s}$. Since $T \\propto \\frac{1}{\\sqrt g}$,

$$T = T_0\\sqrt{${f}} ${approx(T)} ${qty(T, "s")}.$$

**Check.** The length and mass are unchanged; only $g$ changes the period. ✓`,
              `在地球上 $T_0 = 2\\sqrt{${L}} = ${show(sci(2 * Math.sqrt(Number(L))))}\\ \\mathrm{s}$。由 $T \\propto \\frac{1}{\\sqrt g}$，

$$T = T_0\\sqrt{${f}} ${approx(T)} ${qty(T, "s")}.$$

**检验。** 摆长和质量不变，只有 $g$ 改变了周期。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How many seconds does the clock show there in one real hour?", "在那里经过真实的 1 小时，摆钟显示经过了多少秒？"),
            answer: shown,
            unit: "s",
            mistakes: [
              {
                value: sci(3600 * root),
                why: t("The pendulum swings more slowly, so the clock counts fewer seconds.", "摆得更慢，摆钟计的秒数更少。"),
              },
            ],
            solution: t(
              `The clock counts swings. Each swing now takes $\\sqrt{${f}}$ times as long, so in $3600\\ \\mathrm{s}$ it counts

$$\\frac{3600}{\\sqrt{${f}}} ${approx(shown)} ${qty(shown, "s")}.$$

**Check.** It runs slow, showing less than an hour. ✓`,
              `摆钟靠计摆动次数计时。现在每次摆动用时是原来的 $\\sqrt{${f}}$ 倍，所以在 $3600\\ \\mathrm{s}$ 内它显示

$$\\frac{3600}{\\sqrt{${f}}} ${approx(shown)} ${qty(shown, "s")}.$$

**检验。** 摆钟走慢了，显示不到 1 小时。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoSimplePendulum asks a simple pendulum's period, changing its length, and a pendulum clock where gravity is weaker. */
export const gaokaoSimplePendulum = examTopic(
  "gaokao-simple-pendulum",
  t("Gaokao: The Simple Pendulum", "高考：单摆"),
  t(
    "Exam questions on the simple pendulum: its period, the length that halves it, and a pendulum clock taken where gravity is weaker.",
    "单摆的高考题：周期、使周期减半的摆长，以及把摆钟带到重力加速度较小的地方。",
  ),
  "mechanics",
  ["simple-pendulum"],
  [],
  t(
    "$T = 2\\pi\\sqrt{L/g}$, and nothing else: the papers ask what changes the period and what does not.",
    "$T = 2\\pi\\sqrt{L/g}$，别无其他：高考考查哪些因素改变周期、哪些不改变。",
  ),
  [pendulumKp, pendulumHarderKp],
);
