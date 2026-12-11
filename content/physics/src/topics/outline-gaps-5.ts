import type { KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category } from "./sound.ts";
import { classify, withCheck } from "./sound.ts";

/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
/** sh writes a number as LaTeX to `digits` significant figures. */
const sh = (x: number, digits = 3): string => show(num(x), digits);
/** qv writes a number with its unit as LaTeX to `digits` significant figures. */
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);

/** C_LIGHT is the speed of light in m/s. */
const C_LIGHT = 3e8;
/** H_PLANCK is Planck's constant in J·s. */
const H_PLANCK = 6.626e-34;
/** HBAR is the reduced Planck constant in J·s. */
const HBAR = 1.0546e-34;
/** K_B is Boltzmann's constant in J/K. */
const K_B = 1.381e-23;
/** E_CHARGE is the elementary charge in C. */
const E_CHARGE = 1.602e-19;
/** MU_0 is the permeability of free space in T·m/A. */
const MU_0 = 4e-7 * Math.PI;
/** MU_B is the Bohr magneton in J/T. */
const MU_B = 9.274e-24;
/** R_GAS is the gas constant in J/(mol·K). */
const R_GAS = 8.314;
/** M_E is the mass of the electron in kg. */
const M_E = 9.109e-31;
/** M_P is the mass of the proton in kg. */
const M_P = 1.673e-27;

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
/** miss records a likely wrong value with what went wrong, in both languages. */
const miss = (x: number, en: string, zh: string): Miss => ({ x, why: t(en, zh) });

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning and the check. */
interface Worked {
  readonly prompt: Text;
  readonly answer: number;
  readonly unit: string;
  readonly mistakes?: readonly Miss[];
  readonly reason: Text;
  readonly check: Text;
}

/** apart tells whether two values differ by more than a thousandth, so that a mistake never equals the answer. */
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b), 1e-12);

/** quantityKP makes a knowledge point that works the case the seed selects into a quantity problem. */
const quantityKP = <C>(id: string, title: Text, explanation: Text, cases: readonly C[], build: (c: C) => Worked): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate(rng): Problem {
    const w = build(rng.cycle(cases));
    const kept: Miss[] = [];
    for (const m of w.mistakes ?? []) {
      if (Number.isFinite(m.x) && apart(m.x, w.answer) && kept.every((k) => apart(k.x, m.x))) kept.push(m);
    }
    return quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
  },
});

// No cloning and quantum teleportation

/** PossibleKind tells whether quantum mechanics allows a task. */
type PossibleKind = "possible" | "impossible";

/** possibleCats name the two outcomes. */
const possibleCats: Record<PossibleKind, Category> = {
  possible: {
    name: t("Possible", "可以做到"),
    not: t(
      "It is impossible only if it would copy an unknown state, tell non-orthogonal states apart for sure, or send a signal faster than light.",
      "只有需要复制未知态、确定地区分非正交态或超光速传递信号时，才做不到。",
    ),
  },
  impossible: {
    name: t("Impossible", "做不到"),
    not: t("Nothing in it copies an unknown state or sends information faster than light.", "其中没有复制未知态，也没有超光速传递信息。"),
  },
};

/** possibleCases are quantum tasks to be judged possible or impossible. */
const possibleCases: readonly Case<PossibleKind>[] = [
  {
    q: t(
      "Build a machine that turns $|\\psi\\rangle|0\\rangle$ into $|\\psi\\rangle|\\psi\\rangle$ for every qubit state $|\\psi\\rangle$.",
      "制造一台机器，对任意量子比特态 $|\\psi\\rangle$ 都把 $|\\psi\\rangle|0\\rangle$ 变成 $|\\psi\\rangle|\\psi\\rangle$。",
    ),
    k: "impossible",
    reason: t(
      "This is a universal cloner, which the no-cloning theorem forbids: a linear operator cannot copy every superposition.",
      "这是通用克隆机，被不可克隆定理禁止：线性算符不能复制所有叠加态。",
    ),
  },
  {
    q: t(
      "Copy a qubit that is known to be either $|0\\rangle$ or $|1\\rangle$.",
      "复制一个已知为 $|0\\rangle$ 或 $|1\\rangle$ 的量子比特。",
    ),
    k: "possible",
    reason: t(
      "Orthogonal states can be measured without disturbance and copied; a CNOT gate does it.",
      "正交态可以无扰动地测量并复制；一个受控非门就能做到。",
    ),
  },
  {
    q: t(
      "Make many copies of $|+\\rangle$ when you are told the state is $|+\\rangle$.",
      "在被告知状态是 $|+\\rangle$ 时，制备它的许多份。",
    ),
    k: "possible",
    reason: t(
      "A known state can simply be prepared again as often as you like; cloning forbids only copying an unknown one.",
      "已知态可以随意重复制备；不可克隆只禁止复制未知态。",
    ),
  },
  {
    q: t(
      "Tell with certainty, in one measurement, whether a qubit is $|0\\rangle$ or $|+\\rangle$.",
      "用一次测量确定地分辨量子比特是 $|0\\rangle$ 还是 $|+\\rangle$。",
    ),
    k: "impossible",
    reason: t(
      "$|0\\rangle$ and $|+\\rangle$ are not orthogonal; if they could be told apart for sure, the result could be used to clone them.",
      "$|0\\rangle$ 和 $|+\\rangle$ 不正交；若能确定地分辨，就能用结果去克隆它们。",
    ),
  },
  {
    q: t(
      "Send an unknown qubit state to a distant partner using one shared Bell pair and two classical bits.",
      "用一对共享的贝尔态和两个经典比特，把一个未知量子比特态传给远方的同伴。",
    ),
    k: "possible",
    reason: t(
      "This is quantum teleportation; the original is destroyed by Alice's measurement, so no copy is made.",
      "这就是量子隐形传态；爱丽丝的测量毁掉了原来的态，所以没有产生副本。",
    ),
  },
  {
    q: t(
      "Teleport an unknown qubit with a shared Bell pair but no classical message at all.",
      "只用共享的贝尔态、完全不发经典信息，隐形传送一个未知量子比特。",
    ),
    k: "impossible",
    reason: t(
      "Without Alice's two bits Bob's qubit is maximally mixed; it would otherwise carry information faster than light.",
      "没有爱丽丝的两个比特，鲍勃的量子比特是最大混态；否则信息就会超光速传递。",
    ),
  },
  {
    q: t(
      "Send a message faster than light by choosing which axis to measure your half of an entangled pair along.",
      "通过选择沿哪个轴测量纠缠对中自己的一半，超光速发送消息。",
    ),
    k: "impossible",
    reason: t(
      "Whatever Alice measures, Bob's own statistics stay the same; the correlations show only when results are compared.",
      "无论爱丽丝测什么，鲍勃自己的统计都不变；只有比较结果时才显出关联。",
    ),
  },
  {
    q: t("Swap the unknown states of two qubits.", "交换两个量子比特的未知态。"),
    k: "possible",
    reason: t(
      "The SWAP gate is unitary and copies nothing: each state ends up in exactly one place.",
      "SWAP 门是幺正的，不复制任何东西：每个态最后只在一个地方。",
    ),
  },
  {
    q: t(
      "Learn the amplitudes $\\alpha$ and $\\beta$ of a single unknown qubit by measuring it.",
      "通过测量单个未知量子比特得知它的振幅 $\\alpha$ 和 $\\beta$。",
    ),
    k: "impossible",
    reason: t(
      "One measurement gives one bit and collapses the state; learning $\\alpha$ and $\\beta$ needs many copies, which cannot be made.",
      "一次测量只给出一个比特并使态坍缩；得知 $\\alpha$ 和 $\\beta$ 需要很多份副本，而它们无法制得。",
    ),
  },
  {
    q: t(
      "Produce, from one unknown qubit, two qubits that are each an imperfect copy of it.",
      "从一个未知量子比特得到两个量子比特，每个都是它的不完美副本。",
    ),
    k: "possible",
    reason: t(
      "Approximate cloning is allowed; the best universal cloner gives each copy a fidelity of 5/6.",
      "近似克隆是允许的；最佳通用克隆机使每份副本的保真度为 5/6。",
    ),
  },
  {
    q: t(
      "Teleport a qubit that is itself entangled with a third qubit, keeping that entanglement.",
      "隐形传送一个与第三个量子比特纠缠的量子比特，并保持这种纠缠。",
    ),
    k: "possible",
    reason: t(
      "Teleportation is linear, so it carries entanglement along: this is entanglement swapping.",
      "隐形传态是线性的，所以纠缠随之被传送：这就是纠缠交换。",
    ),
  },
  {
    q: t(
      "Keep an unknown qubit and also send an exact copy of it to a partner by teleportation.",
      "保留一个未知量子比特，同时用隐形传态把它的精确副本发给同伴。",
    ),
    k: "impossible",
    reason: t(
      "That would be two copies of an unknown state; teleportation always destroys the original.",
      "那就有了未知态的两份副本；隐形传态总会毁掉原来的态。",
    ),
  },
];

const possibleKP: KnowledgePointDef = {
  id: "the-no-cloning-theorem",
  title: t("The no-cloning theorem", "不可克隆定理"),
  explanation: t(
    `Suppose a unitary $\\hat U$ could copy any state: $\\hat U|\\psi\\rangle|0\\rangle = |\\psi\\rangle|\\psi\\rangle$. Then it copies $|0\\rangle$ and $|1\\rangle$, and by linearity

$$\\hat U(\\alpha|0\\rangle + \\beta|1\\rangle)|0\\rangle = \\alpha|00\\rangle + \\beta|11\\rangle,$$

which is not $(\\alpha|0\\rangle + \\beta|1\\rangle)(\\alpha|0\\rangle + \\beta|1\\rangle)$ unless $\\alpha$ or $\\beta$ is zero. This is the **no-cloning theorem**: an unknown quantum state cannot be copied. Its consequences:

- states known to be orthogonal can be copied, and any known state can be prepared again;
- non-orthogonal states cannot be told apart for certain, or they could be cloned;
- one copy of a state cannot reveal its amplitudes;
- entanglement cannot carry a signal, or cloning would let Bob read it.

It is what makes quantum key distribution secure: an eavesdropper cannot copy the qubits and must disturb them.

> **Watch out.** No-cloning forbids copying an **unknown** state exactly; moving a state, swapping it, or making imperfect copies is allowed.`,
    `假设某个幺正算符 $\\hat U$ 能复制任意态：$\\hat U|\\psi\\rangle|0\\rangle = |\\psi\\rangle|\\psi\\rangle$。那么它能复制 $|0\\rangle$ 和 $|1\\rangle$，由线性

$$\\hat U(\\alpha|0\\rangle + \\beta|1\\rangle)|0\\rangle = \\alpha|00\\rangle + \\beta|11\\rangle,$$

除非 $\\alpha$ 或 $\\beta$ 为零，这不等于 $(\\alpha|0\\rangle + \\beta|1\\rangle)(\\alpha|0\\rangle + \\beta|1\\rangle)$。这就是**不可克隆定理**：未知的量子态不能被复制。它的推论：

- 已知互相正交的态可以复制，任何已知态都可以重新制备；
- 非正交态不能确定地分辨，否则就能克隆它们；
- 一个态的单份副本不能揭示它的振幅；
- 纠缠不能传递信号，否则鲍勃就能借助克隆读出信号。

它使量子密钥分发安全：窃听者无法复制量子比特，必然扰动它们。

> **注意。** 不可克隆禁止的是精确复制**未知**态；移动态、交换态或做不完美的副本都是允许的。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      possibleCats,
      possibleCases,
      t(
        "Ask whether the task would leave two exact copies of an unknown state, or let a signal travel faster than light; if not, quantum mechanics allows it. ✓",
        "看这项任务是否会留下未知态的两份精确副本，或让信号超光速传递；若不会，量子力学允许它。✓",
      ),
    ),
};

/** copierAngles are the angles θ, in degrees, of input states cos θ|0⟩ + sin θ|1⟩. */
const copierAngles = [10, 20, 30, 40, 45, 50, 60, 15, 25, 35, 70, 80] as const;

const copierKP = quantityKP(
  "fidelity-of-a-cnot-copier",
  t("Why a CNOT gate does not clone", "为什么受控非门不能克隆"),
  t(
    `A CNOT gate with the target starting in $|0\\rangle$ copies the basis states, $|0\\rangle|0\\rangle \\to |0\\rangle|0\\rangle$ and $|1\\rangle|0\\rangle \\to |1\\rangle|1\\rangle$. Fed a superposition $|\\psi\\rangle = \\cos\\theta|0\\rangle + \\sin\\theta|1\\rangle$, it gives the entangled state

$$\\cos\\theta|00\\rangle + \\sin\\theta|11\\rangle,$$

not two copies. Each output qubit alone is in the mixed state $\\rho = \\cos^{2}\\theta\\,|0\\rangle\\langle 0| + \\sin^{2}\\theta\\,|1\\rangle\\langle 1|$. How close it is to the input is measured by the **fidelity**

$$F = \\langle\\psi|\\rho|\\psi\\rangle = \\cos^{4}\\theta + \\sin^{4}\\theta.$$

It is $1$ only for the basis states, which the gate does copy, and falls to $\\tfrac12$ for $\\theta = 45^{\\circ}$, no better than a random guess.

> **Watch out.** Each copy is a mixture: the probabilities $\\cos^{2}\\theta$ and $\\sin^{2}\\theta$ are each weighted again by the overlap, giving fourth powers.`,
    `目标比特从 $|0\\rangle$ 开始的受控非门能复制基态：$|0\\rangle|0\\rangle \\to |0\\rangle|0\\rangle$，$|1\\rangle|0\\rangle \\to |1\\rangle|1\\rangle$。输入叠加态 $|\\psi\\rangle = \\cos\\theta|0\\rangle + \\sin\\theta|1\\rangle$ 时，它给出纠缠态

$$\\cos\\theta|00\\rangle + \\sin\\theta|11\\rangle,$$

而不是两份副本。单看每个输出比特，它处在混态 $\\rho = \\cos^{2}\\theta\\,|0\\rangle\\langle 0| + \\sin^{2}\\theta\\,|1\\rangle\\langle 1|$。它与输入的接近程度用**保真度**衡量：

$$F = \\langle\\psi|\\rho|\\psi\\rangle = \\cos^{4}\\theta + \\sin^{4}\\theta.$$

只有对它确实能复制的基态，$F$ 才为 $1$；$\\theta = 45^{\\circ}$ 时降到 $\\tfrac12$，不比随机猜测好。

> **注意。** 每份副本都是混态：概率 $\\cos^{2}\\theta$ 和 $\\sin^{2}\\theta$ 还要再乘以重叠，得到四次方。`,
  ),
  copierAngles,
  (deg) => {
    const th = (deg * Math.PI) / 180;
    const c2 = Math.cos(th) ** 2;
    const s2 = Math.sin(th) ** 2;
    const f = 100 * (c2 * c2 + s2 * s2);
    return {
      prompt: t(
        `A CNOT gate, with its target in $|0\\rangle$, is used to try to copy $|\\psi\\rangle = \\cos ${deg}^{\\circ}|0\\rangle + \\sin ${deg}^{\\circ}|1\\rangle$. What is the fidelity of each output qubit with $|\\psi\\rangle$, in percent?`,
        `用目标比特处于 $|0\\rangle$ 的受控非门试图复制 $|\\psi\\rangle = \\cos ${deg}^{\\circ}|0\\rangle + \\sin ${deg}^{\\circ}|1\\rangle$。每个输出比特与 $|\\psi\\rangle$ 的保真度是百分之几？`,
      ),
      answer: f,
      unit: "%",
      mistakes: [
        miss(
          100,
          "The gate copies only |0⟩ and |1⟩; a superposition comes out entangled, not copied.",
          "该门只能复制 |0⟩ 和 |1⟩；叠加态输出的是纠缠态，而不是副本。",
        ),
        miss(
          100 * c2,
          "That is the probability of finding 0; the fidelity is cos⁴θ + sin⁴θ.",
          "这是测得 0 的概率；保真度是 cos⁴θ + sin⁴θ。",
        ),
        miss(100 * 2 * c2 * s2, "That is 1 − F, the infidelity.", "这是 1 − F，即失真度。"),
      ],
      reason: t(
        `$\\cos^{2}${deg}^{\\circ} = ${sh(c2, 4)}$ and $\\sin^{2}${deg}^{\\circ} = ${sh(s2, 4)}$, so
$$F = \\cos^{4}\\theta + \\sin^{4}\\theta = ${sh(c2, 4)}^{2} + ${sh(s2, 4)}^{2} = ${sh(f)}\\%.$$`,
        `$\\cos^{2}${deg}^{\\circ} = ${sh(c2, 4)}$，$\\sin^{2}${deg}^{\\circ} = ${sh(s2, 4)}$，所以
$$F = \\cos^{4}\\theta + \\sin^{4}\\theta = ${sh(c2, 4)}^{2} + ${sh(s2, 4)}^{2} = ${sh(f)}\\%.$$`,
      ),
      check: t("It lies between 50%, at 45°, and 100%, for the basis states. ✓", "它介于 45° 时的 50% 与基态时的 100% 之间。✓"),
    };
  },
);

/** PauliKind is the correction Bob applies, by its bits (X, Z). */
type PauliKind = "i" | "x" | "z" | "xz";

/** pauliCats name Bob's four possible corrections. */
const pauliCats: Record<PauliKind, Category> = {
  i: {
    name: t("Do nothing", "什么也不做"),
    not: t("Bob's qubit is already |ψ⟩ only when the two Pauli flips cancel.", "只有两次泡利翻转相互抵消时，鲍勃的比特才已经是 |ψ⟩。"),
  },
  x: {
    name: t("Apply X", "作用 X"),
    not: t("X is needed only when exactly one bit flip remains.", "只有恰好剩下一次比特翻转时才需要 X。"),
  },
  z: {
    name: t("Apply Z", "作用 Z"),
    not: t("Z is needed only when exactly one phase flip remains.", "只有恰好剩下一次相位翻转时才需要 Z。"),
  },
  xz: {
    name: t("Apply X, then Z", "先作用 X，再作用 Z"),
    not: t("Both are needed only when a bit flip and a phase flip both remain.", "只有比特翻转和相位翻转都剩下时才两者都要。"),
  },
};

/** bellBits gives each Bell state's bits (bit flip, phase flip) relative to |Φ⁺⟩. */
const bellBits = { "Φ^{+}": [0, 0], "Φ^{-}": [0, 1], "Ψ^{+}": [1, 0], "Ψ^{-}": [1, 1] } as const;

/** BellName names a Bell state. */
type BellName = keyof typeof bellBits;

/** teleportCases pair the Bell state Alice and Bob share with Alice's measured Bell state. */
const teleportCases: readonly (readonly [BellName, BellName])[] = [
  ["Φ^{+}", "Φ^{+}"],
  ["Φ^{+}", "Φ^{-}"],
  ["Φ^{+}", "Ψ^{+}"],
  ["Φ^{+}", "Ψ^{-}"],
  ["Φ^{-}", "Φ^{+}"],
  ["Φ^{-}", "Φ^{-}"],
  ["Φ^{-}", "Ψ^{+}"],
  ["Φ^{-}", "Ψ^{-}"],
  ["Ψ^{+}", "Φ^{+}"],
  ["Ψ^{+}", "Φ^{-}"],
  ["Ψ^{+}", "Ψ^{+}"],
  ["Ψ^{+}", "Ψ^{-}"],
];

/** pauliOf names the correction for a bit flip x and a phase flip z. */
const pauliOf = (x: number, z: number): PauliKind => (x ? (z ? "xz" : "x") : z ? "z" : "i");

/** teleportCaseList builds the cases of Bob's corrections. */
const teleportCaseList: readonly Case<PauliKind>[] = teleportCases.map(([shared, got]) => {
  const [sx, sz] = bellBits[shared];
  const [ax, az] = bellBits[got];
  const k = pauliOf(sx ^ ax, sz ^ az);
  const word = { i: "nothing", x: "X", z: "Z", xz: "X then Z" }[k];
  const wordZh = { i: "什么也不做", x: "作用 X", z: "作用 Z", xz: "先作用 X 再作用 Z" }[k];
  return {
    q: t(
      `Alice and Bob share the Bell state $|${shared}\\rangle$. Alice's Bell measurement gives $|${got}\\rangle$. What must Bob do to his qubit to obtain $|\\psi\\rangle$?`,
      `爱丽丝和鲍勃共享贝尔态 $|${shared}\\rangle$。爱丽丝的贝尔测量结果为 $|${got}\\rangle$。鲍勃要对他的比特做什么才能得到 $|\\psi\\rangle$？`,
    ),
    k,
    reason: t(
      `Relative to $|\\Phi^{+}\\rangle$ the shared pair carries flips (X, Z) = (${sx}, ${sz}) and Alice's outcome (${ax}, ${az}). Adding them modulo 2 gives (${sx ^ ax}, ${sz ^ az}): Bob applies ${word}.`,
      `相对于 $|\\Phi^{+}\\rangle$，共享对带有翻转 (X, Z) = (${sx}, ${sz})，爱丽丝的结果带有 (${ax}, ${az})。按模 2 相加得 (${sx ^ ax}, ${sz ^ az})：鲍勃${wordZh}。`,
    ),
  };
});

const teleportKP: KnowledgePointDef = {
  id: "corrections-in-quantum-teleportation",
  title: t("Quantum teleportation", "量子隐形传态"),
  explanation: t(
    `Alice holds an unknown qubit $|\\psi\\rangle$ and shares a Bell pair with Bob. With the four **Bell states**

$$|\\Phi^{\\pm}\\rangle = \\tfrac{1}{\\sqrt2}(|00\\rangle \\pm |11\\rangle), \\qquad |\\Psi^{\\pm}\\rangle = \\tfrac{1}{\\sqrt2}(|01\\rangle \\pm |10\\rangle),$$

the three-qubit state can be rewritten, when the shared pair is $|\\Phi^{+}\\rangle$, as

$$|\\psi\\rangle|\\Phi^{+}\\rangle = \\tfrac12\\left[|\\Phi^{+}\\rangle|\\psi\\rangle + |\\Phi^{-}\\rangle Z|\\psi\\rangle + |\\Psi^{+}\\rangle X|\\psi\\rangle + |\\Psi^{-}\\rangle XZ|\\psi\\rangle\\right].$$

Alice measures her two qubits in the Bell basis, getting each result with probability $\\tfrac14$, and phones Bob the two bits. Bob undoes the flip: nothing, $Z$, $X$, or $X$ and $Z$. His qubit is then exactly $|\\psi\\rangle$, while Alice's is gone: nothing is cloned, and nothing travels faster than the phone call.

Each Bell state is $|\\Phi^{+}\\rangle$ with Bob's qubit flipped: $\\Phi^{-}$ by $Z$, $\\Psi^{+}$ by $X$, $\\Psi^{-}$ by both. If the shared pair is another Bell state, its flips add to those of Alice's outcome, modulo 2, since applying the same flip twice undoes it.

> **Watch out.** Bob's correction depends on both the shared pair and Alice's result; a flip that appears in both cancels.`,
    `爱丽丝有一个未知量子比特 $|\\psi\\rangle$，并与鲍勃共享一对贝尔态。用四个**贝尔态**

$$|\\Phi^{\\pm}\\rangle = \\tfrac{1}{\\sqrt2}(|00\\rangle \\pm |11\\rangle), \\qquad |\\Psi^{\\pm}\\rangle = \\tfrac{1}{\\sqrt2}(|01\\rangle \\pm |10\\rangle),$$

当共享对为 $|\\Phi^{+}\\rangle$ 时，三比特态可以改写为

$$|\\psi\\rangle|\\Phi^{+}\\rangle = \\tfrac12\\left[|\\Phi^{+}\\rangle|\\psi\\rangle + |\\Phi^{-}\\rangle Z|\\psi\\rangle + |\\Psi^{+}\\rangle X|\\psi\\rangle + |\\Psi^{-}\\rangle XZ|\\psi\\rangle\\right].$$

爱丽丝在贝尔基下测量她的两个比特，每种结果的概率都是 $\\tfrac14$，然后打电话把两个比特告诉鲍勃。鲍勃撤销翻转：什么也不做、$Z$、$X$，或 $X$ 和 $Z$。这时他的比特恰好是 $|\\psi\\rangle$，而爱丽丝的已经没有了：没有任何克隆，也没有任何东西比电话传得更快。

每个贝尔态都是把鲍勃的比特翻转后的 $|\\Phi^{+}\\rangle$：$\\Phi^{-}$ 用 $Z$，$\\Psi^{+}$ 用 $X$，$\\Psi^{-}$ 两者都用。若共享对是别的贝尔态，它的翻转与爱丽丝结果的翻转按模 2 相加，因为同一翻转作用两次就抵消了。

> **注意。** 鲍勃的修正既取决于共享对，也取决于爱丽丝的结果；两者都出现的翻转相互抵消。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      pauliCats,
      teleportCaseList,
      t(
        "Apply the correction to the state Bob holds; the flips cancel in pairs and leave exactly |ψ⟩. ✓",
        "把修正作用到鲍勃手中的态上；翻转两两抵消，正好留下 |ψ⟩。✓",
      ),
    ),
};

export const noCloningAndQuantumTeleportation: TopicDef = {
  id: "no-cloning-and-quantum-teleportation",
  title: t("No Cloning and Quantum Teleportation", "不可克隆与量子隐形传态"),
  summary: t(
    "Prove that an unknown state cannot be copied, see why a CNOT gate fails to clone, and find Bob's correction in quantum teleportation.",
    "证明未知态不能被复制，理解受控非门为什么不能克隆，并求出量子隐形传态中鲍勃的修正操作。",
  ),
  strand: "modern",
  prerequisites: ["entanglement-and-bells-inequality"],
  encompasses: [],
  intro: t(
    "Quantum mechanics is linear, and linearity forbids copying an unknown state. Yet a state can be moved: with one shared entangled pair and two ordinary bits, Alice can hand Bob an exact replica of a qubit she has never measured, destroying her own in the process.",
    "量子力学是线性的，而线性禁止复制未知态。但态可以被转移：用一对共享的纠缠态和两个普通比特，爱丽丝能把一个她从未测量过的量子比特的精确复制品交给鲍勃，同时毁掉她自己的那个。",
  ),
  knowledgePoints: [possibleKP, copierKP, teleportKP],
};

// Spin one and higher spins

/** spinStates are a spin s and a value of m. */
const spinStates = [
  [1, 1],
  [1, 0],
  [1.5, 1.5],
  [1.5, 0.5],
  [2, 2],
  [2, 1],
  [2, 0],
  [2.5, 2.5],
  [2.5, 0.5],
  [3, 3],
  [3, 1],
  [3, 2],
] as const;

/** frac writes a half-integer as a LaTeX fraction. */
const frac = (x: number): string => (Number.isInteger(x) ? `${x}` : `${x < 0 ? "-" : ""}\\tfrac{${Math.abs(2 * x)}}{2}`);

const transverseKP = quantityKP(
  "transverse-spin-in-a-state-of-definite-m",
  t("Spin of any size", "任意大小的自旋"),
  t(
    `The algebra $[\\hat S_x, \\hat S_y] = i\\hbar\\hat S_z$ allows spins $s = 0, \\tfrac12, 1, \\tfrac32, 2, \\ldots$, each with $2s + 1$ states $|s\\,m\\rangle$, $m = -s, \\ldots, s$:

$$\\hat S^{2}|s\\,m\\rangle = s(s + 1)\\hbar^{2}|s\\,m\\rangle, \\qquad \\hat S_z|s\\,m\\rangle = m\\hbar|s\\,m\\rangle.$$

A beam of spin-1 particles splits into three in a Stern–Gerlach magnet, spin $\\tfrac32$ into four. Photons, W and Z bosons and deuterons have spin 1; the Δ baryons spin $\\tfrac32$.

In a state of definite $m$ the transverse components average to zero but do not vanish. By symmetry $\\langle S_x^{2}\\rangle = \\langle S_y^{2}\\rangle$, and $S_x^{2} + S_y^{2} = S^{2} - S_z^{2}$, so

$$\\langle S_x^{2}\\rangle = \\frac{\\hbar^{2}}{2}\\left[s(s + 1) - m^{2}\\right].$$

Even with $m = s$ this is not zero: the spin can never point exactly along $z$.

> **Watch out.** Halve $s(s + 1) - m^{2}$: it is shared equally between $x$ and $y$.`,
    `对易关系 $[\\hat S_x, \\hat S_y] = i\\hbar\\hat S_z$ 允许自旋 $s = 0, \\tfrac12, 1, \\tfrac32, 2, \\ldots$，每个有 $2s + 1$ 个态 $|s\\,m\\rangle$，$m = -s, \\ldots, s$：

$$\\hat S^{2}|s\\,m\\rangle = s(s + 1)\\hbar^{2}|s\\,m\\rangle, \\qquad \\hat S_z|s\\,m\\rangle = m\\hbar|s\\,m\\rangle.$$

自旋 1 的粒子束在施特恩–格拉赫磁体中分成三束，自旋 $\\tfrac32$ 的分成四束。光子、W 和 Z 玻色子以及氘核的自旋为 1；Δ 重子的自旋为 $\\tfrac32$。

在 $m$ 确定的态中，横向分量的平均值为零，但并不为零本身。由对称性 $\\langle S_x^{2}\\rangle = \\langle S_y^{2}\\rangle$，又 $S_x^{2} + S_y^{2} = S^{2} - S_z^{2}$，所以

$$\\langle S_x^{2}\\rangle = \\frac{\\hbar^{2}}{2}\\left[s(s + 1) - m^{2}\\right].$$

即使 $m = s$ 它也不为零：自旋永远不能恰好指向 $z$ 方向。

> **注意。** $s(s + 1) - m^{2}$ 要减半：它由 $x$ 和 $y$ 平分。`,
  ),
  spinStates,
  ([s, m]) => {
    const v = (s * (s + 1) - m * m) / 2;
    return {
      prompt: t(
        `A particle of spin $s = ${frac(s)}$ is in the state $m = ${frac(m)}$. Find $\\langle S_x^{2}\\rangle$ in units of $\\hbar^{2}$.`,
        `自旋 $s = ${frac(s)}$ 的粒子处在 $m = ${frac(m)}$ 的态。求 $\\langle S_x^{2}\\rangle$，以 $\\hbar^{2}$ 为单位。`,
      ),
      answer: v,
      unit: "",
      mistakes: [
        miss(2 * v, "S² − S_z² is shared between x and y: halve it.", "S² − S_z² 由 x 和 y 平分：要减半。"),
        miss((s * s - m * m) / 2, "S² has eigenvalue s(s + 1)ħ², not s²ħ².", "S² 的本征值是 s(s + 1)ħ²，不是 s²ħ²。"),
        miss(0, "⟨S_x⟩ is zero, but ⟨S_x²⟩ is not.", "⟨S_x⟩ 为零，但 ⟨S_x²⟩ 不为零。"),
      ],
      reason: t(
        `$s(s + 1) = ${sh(s * (s + 1))}$ and $m^{2} = ${sh(m * m)}$, so
$$\\langle S_x^{2}\\rangle = \\tfrac12(${sh(s * (s + 1))} - ${sh(m * m)})\\hbar^{2} = ${sh(v)}\\,\\hbar^{2}.$$`,
        `$s(s + 1) = ${sh(s * (s + 1))}$，$m^{2} = ${sh(m * m)}$，所以
$$\\langle S_x^{2}\\rangle = \\tfrac12(${sh(s * (s + 1))} - ${sh(m * m)})\\hbar^{2} = ${sh(v)}\\,\\hbar^{2}.$$`,
      ),
      check: t(
        `Adding $\\langle S_y^{2}\\rangle = \\langle S_x^{2}\\rangle$ and $m^{2} = ${sh(m * m)}$ gives back $s(s + 1) = ${sh(s * (s + 1))}$. ✓`,
        `加上 $\\langle S_y^{2}\\rangle = \\langle S_x^{2}\\rangle$ 和 $m^{2} = ${sh(m * m)}$，得回 $s(s + 1) = ${sh(s * (s + 1))}$。✓`,
      ),
    };
  },
);

/** raiseStates are a spin s and a value of m below s. */
const raiseStates = [
  [1, 0],
  [1, -1],
  [1.5, 0.5],
  [1.5, -0.5],
  [1.5, -1.5],
  [2, 0],
  [2, 1],
  [2, -2],
  [2.5, 0.5],
  [2.5, 1.5],
  [3, 0],
  [3, 2],
] as const;

const raiseKP = quantityKP(
  "the-raising-operator-for-any-spin",
  t("Raising and lowering any spin", "任意自旋的升降算符"),
  t(
    `The ladder operators $\\hat S_{\\pm} = \\hat S_x \\pm i\\hat S_y$ step $m$ up or down by one:

$$\\hat S_{\\pm}|s\\,m\\rangle = \\hbar\\sqrt{s(s + 1) - m(m \\pm 1)}\\;|s\\,m \\pm 1\\rangle.$$

The coefficient vanishes at the ends, $\\hat S_+|s\\,s\\rangle = 0$, so the ladder stops. From it the matrices of any spin follow; for spin 1, in the basis $m = 1, 0, -1$,

$$S_x = \\frac{\\hbar}{\\sqrt2}\\begin{pmatrix} 0 & 1 & 0 \\\\ 1 & 0 & 1 \\\\ 0 & 1 & 0 \\end{pmatrix},$$

since $S_x = (S_+ + S_-)/2$ and every coefficient is $\\sqrt2\\,\\hbar$.

> **Watch out.** Raising uses $m(m + 1)$, lowering $m(m - 1)$; and take the square root.`,
    `阶梯算符 $\\hat S_{\\pm} = \\hat S_x \\pm i\\hat S_y$ 使 $m$ 升或降一：

$$\\hat S_{\\pm}|s\\,m\\rangle = \\hbar\\sqrt{s(s + 1) - m(m \\pm 1)}\\;|s\\,m \\pm 1\\rangle.$$

在两端系数为零，$\\hat S_+|s\\,s\\rangle = 0$，阶梯到此为止。由它可得任意自旋的矩阵；对自旋 1，在 $m = 1, 0, -1$ 的基下

$$S_x = \\frac{\\hbar}{\\sqrt2}\\begin{pmatrix} 0 & 1 & 0 \\\\ 1 & 0 & 1 \\\\ 0 & 1 & 0 \\end{pmatrix},$$

因为 $S_x = (S_+ + S_-)/2$，而每个系数都是 $\\sqrt2\\,\\hbar$。

> **注意。** 升算符用 $m(m + 1)$，降算符用 $m(m - 1)$；还要开平方。`,
  ),
  raiseStates,
  ([s, m]) => {
    const inside = s * (s + 1) - m * (m + 1);
    const c = Math.sqrt(inside);
    return {
      prompt: t(
        `For spin $s = ${frac(s)}$, $\\hat S_+|s, ${frac(m)}\\rangle = c\\,\\hbar\\,|s, ${frac(m + 1)}\\rangle$. Find $c$.`,
        `对自旋 $s = ${frac(s)}$，$\\hat S_+|s, ${frac(m)}\\rangle = c\\,\\hbar\\,|s, ${frac(m + 1)}\\rangle$。求 $c$。`,
      ),
      answer: c,
      unit: "",
      mistakes: [
        miss(inside, "Take the square root of s(s + 1) − m(m + 1).", "要对 s(s + 1) − m(m + 1) 开平方。"),
        miss(
          Math.sqrt(s * (s + 1) - m * (m - 1)),
          "Raising uses m(m + 1); m(m − 1) is for lowering.",
          "升算符用 m(m + 1)；m(m − 1) 用于降算符。",
        ),
        miss(1, "The coefficient is not 1: it depends on s and m.", "系数不是 1：它取决于 s 和 m。"),
      ],
      reason: t(
        `$$c = \\sqrt{s(s + 1) - m(m + 1)} = \\sqrt{${sh(s * (s + 1))} - (${sh(m * (m + 1))})} = \\sqrt{${sh(inside)}} = ${sh(c)}.$$`,
        `$$c = \\sqrt{s(s + 1) - m(m + 1)} = \\sqrt{${sh(s * (s + 1))} - (${sh(m * (m + 1))})} = \\sqrt{${sh(inside)}} = ${sh(c)}.$$`,
      ),
      check: t(
        `Lowering back from $m + 1$ gives the same $\\sqrt{${sh(inside)}}$, as it must for $S_- = S_+^{\\dagger}$. ✓`,
        `从 $m + 1$ 降回来得到同样的 $\\sqrt{${sh(inside)}}$，正如 $S_- = S_+^{\\dagger}$ 所要求。✓`,
      ),
    };
  },
);

/** tiltCases are an angle in degrees between the two magnets and the outcome m′ along the tilted axis. */
const tiltCases = [
  [60, 1],
  [60, 0],
  [60, -1],
  [90, 1],
  [90, 0],
  [30, 1],
  [30, 0],
  [120, -1],
  [45, 0],
  [45, -1],
  [150, 1],
  [135, 0],
] as const;

const tiltKP = quantityKP(
  "spin-one-through-a-tilted-magnet",
  t("Spin 1 through a tilted magnet", "自旋 1 通过倾斜的磁体"),
  t(
    `A spin-1 particle leaves a first Stern–Gerlach magnet in the state $m = +1$ along $z$. A second magnet, tilted by $\\theta$, sorts it into $m' = +1, 0, -1$ along its own axis with probabilities

$$P_{+1} = \\left(\\frac{1 + \\cos\\theta}{2}\\right)^{2}, \\qquad P_{0} = \\frac{\\sin^{2}\\theta}{2}, \\qquad P_{-1} = \\left(\\frac{1 - \\cos\\theta}{2}\\right)^{2}.$$

They add to one. Compare spin ½, where $P_{+} = \\cos^{2}(\\theta/2) = (1 + \\cos\\theta)/2$: for spin 1 the same factor is **squared**, because a spin-1 state with $m = 1$ behaves like two spin-½ particles both pointing up. At $\\theta = 90^{\\circ}$ the three beams carry $\\tfrac14, \\tfrac12, \\tfrac14$.

> **Watch out.** Do not use the spin-½ rule $\\cos^{2}(\\theta/2)$ for spin 1, and remember the middle beam $m' = 0$.`,
    `自旋 1 的粒子离开第一个施特恩–格拉赫磁体时处在沿 $z$ 的 $m = +1$ 态。倾斜 $\\theta$ 的第二个磁体沿它自己的轴把粒子分成 $m' = +1, 0, -1$，概率为

$$P_{+1} = \\left(\\frac{1 + \\cos\\theta}{2}\\right)^{2}, \\qquad P_{0} = \\frac{\\sin^{2}\\theta}{2}, \\qquad P_{-1} = \\left(\\frac{1 - \\cos\\theta}{2}\\right)^{2}.$$

它们之和为一。与自旋 ½ 比较，那里 $P_{+} = \\cos^{2}(\\theta/2) = (1 + \\cos\\theta)/2$：对自旋 1，同一因子要**平方**，因为 $m = 1$ 的自旋 1 态就像两个都向上的自旋 ½ 粒子。$\\theta = 90^{\\circ}$ 时三束分别占 $\\tfrac14, \\tfrac12, \\tfrac14$。

> **注意。** 自旋 1 不能用自旋 ½ 的规则 $\\cos^{2}(\\theta/2)$，也别忘了中间的 $m' = 0$ 束。`,
  ),
  tiltCases,
  ([deg, mp]) => {
    const c = Math.cos((deg * Math.PI) / 180);
    const s2 = 1 - c * c;
    const p = 100 * (mp === 1 ? ((1 + c) / 2) ** 2 : mp === 0 ? s2 / 2 : ((1 - c) / 2) ** 2);
    const half = 100 * (mp === 1 ? (1 + c) / 2 : mp === 0 ? s2 : (1 - c) / 2);
    const formula =
      mp === 1
        ? "\\left(\\frac{1 + \\cos\\theta}{2}\\right)^{2}"
        : mp === 0
          ? "\\frac{\\sin^{2}\\theta}{2}"
          : "\\left(\\frac{1 - \\cos\\theta}{2}\\right)^{2}";
    return {
      prompt: t(
        `Spin-1 particles with $m = +1$ along $z$ enter a Stern–Gerlach magnet whose axis is tilted $${deg}^{\\circ}$ from $z$. What percentage come out with $m' = ${mp === 1 ? "+1" : mp}$ along the tilted axis?`,
        `沿 $z$ 处于 $m = +1$ 的自旋 1 粒子进入轴与 $z$ 成 $${deg}^{\\circ}$ 的施特恩–格拉赫磁体。沿倾斜轴得到 $m' = ${mp === 1 ? "+1" : mp}$ 的粒子占百分之几？`,
      ),
      answer: p,
      unit: "%",
      mistakes: [
        miss(
          half,
          mp === 0 ? "The middle beam gets sin²θ/2, not sin²θ." : "That is the spin-½ rule; for spin 1 the factor is squared.",
          mp === 0 ? "中间一束是 sin²θ/2，不是 sin²θ。" : "这是自旋 ½ 的规则；自旋 1 的因子要平方。",
        ),
        miss(100 / 3, "The three beams are equally likely only for an unpolarized beam.", "只有非极化束的三束才等概率。"),
      ],
      reason: t(
        `$\\cos ${deg}^{\\circ} = ${sh(c, 4)}$, so
$$P = ${formula} = ${sh(p)}\\%.$$`,
        `$\\cos ${deg}^{\\circ} = ${sh(c, 4)}$，所以
$$P = ${formula} = ${sh(p)}\\%.$$`,
      ),
      check: t(
        `The three beams share $${sh(100 * ((1 + c) / 2) ** 2)}\\% + ${sh((100 * s2) / 2)}\\% + ${sh(100 * ((1 - c) / 2) ** 2)}\\% = 100\\%$. ✓`,
        `三束共占 $${sh(100 * ((1 + c) / 2) ** 2)}\\% + ${sh((100 * s2) / 2)}\\% + ${sh(100 * ((1 - c) / 2) ** 2)}\\% = 100\\%$。✓`,
      ),
    };
  },
);

export const spinOneAndHigherSpins: TopicDef = {
  id: "spin-one-and-higher-spins",
  title: t("Spin One and Higher Spins", "自旋 1 与更高的自旋"),
  summary: t(
    "Work with spins larger than one half: the spread ⟨S_x²⟩ in a state of definite m, the ladder coefficients √(s(s+1) − m(m+1)), and spin 1 through a tilted Stern–Gerlach magnet.",
    "处理大于二分之一的自旋：m 确定的态中的 ⟨S_x²⟩、阶梯系数 √(s(s+1) − m(m+1))，以及自旋 1 通过倾斜的施特恩–格拉赫磁体。",
  ),
  strand: "modern",
  prerequisites: ["spin-one-half-and-pauli-matrices", "orbital-angular-momentum"],
  encompasses: [],
  intro: t(
    "Electrons have spin ½, but deuterons, photons and many nuclei and atoms have spin 1, 3/2 or more. The same commutation relations govern them all; only the number of states, 2s + 1, and the coefficients of the ladder change.",
    "电子的自旋为 ½，但氘核、光子以及许多原子核和原子的自旋为 1、3/2 或更大。同样的对易关系支配着它们；改变的只是态的数目 2s + 1 和阶梯的系数。",
  ),
  knowledgePoints: [transverseKP, raiseKP, tiltKP],
};

// Ferromagnetism and hysteresis

/** ferromagnets are ferromagnets with names in both languages, atoms (or formula units) per m³, Bohr magnetons per atom, and the unit to answer in. */
const ferromagnets = [
  ["iron", "铁", 8.49e28, 2.22, "T"],
  ["cobalt", "钴", 9.09e28, 1.72, "T"],
  ["nickel", "镍", 9.14e28, 0.606, "T"],
  ["gadolinium near absolute zero", "接近绝对零度的钆", 3.02e28, 7.63, "T"],
  ["dysprosium near absolute zero", "接近绝对零度的镝", 3.17e28, 10.2, "T"],
  ["magnetite, Fe₃O₄ (per formula unit)", "磁铁矿 Fe₃O₄（按化学式单位计）", 1.35e28, 4.1, "T"],
  ["iron", "铁", 8.49e28, 2.22, "kA/m"],
  ["cobalt", "钴", 9.09e28, 1.72, "kA/m"],
  ["nickel", "镍", 9.14e28, 0.606, "kA/m"],
  ["gadolinium near absolute zero", "接近绝对零度的钆", 3.02e28, 7.63, "kA/m"],
  ["dysprosium near absolute zero", "接近绝对零度的镝", 3.17e28, 10.2, "kA/m"],
  ["magnetite, Fe₃O₄ (per formula unit)", "磁铁矿 Fe₃O₄（按化学式单位计）", 1.35e28, 4.1, "kA/m"],
] as const;

const saturationKP = quantityKP(
  "saturation-magnetization",
  t("Saturation magnetization", "饱和磁化强度"),
  t(
    `In a **ferromagnet**, such as iron, cobalt or nickel, a quantum-mechanical exchange interaction lines up the magnetic moments of neighbouring atoms. The material is divided into **domains**, each magnetized to the full, in different directions. An applied field grows the domains that point its way and turns the others, until the whole sample is one domain: it is **saturated**, with

$$M_s = n\\,p\\,\\mu_B,$$

where $n$ is the number of atoms per unit volume, $p$ the moment of one atom in **Bohr magnetons** and $\\mu_B = 9.274 \\times 10^{-24}\\ \\mathrm{A\\,m^{2}}$. The magnetization contributes $\\mu_0 M_s$ to $B$; for iron this is over $2\\ \\mathrm{T}$, thousands of times the field of the coil that magnetizes it. The moments per atom are not whole numbers, because the magnetic electrons in metals are shared in bands.

> **Watch out.** $M$ is in $\\mathrm{A/m}$; multiply by $\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T\\,m/A}$ to get its contribution to $B$ in teslas.`,
    `在**铁磁体**（如铁、钴、镍）中，一种量子力学的交换作用使相邻原子的磁矩排列一致。材料分成许多**磁畴**，每个磁畴都磁化到饱和，但方向各不相同。外加磁场使与其同向的磁畴长大，并使其他磁畴转向，直到整个样品成为一个磁畴：它达到**饱和**，

$$M_s = n\\,p\\,\\mu_B,$$

其中 $n$ 是单位体积的原子数，$p$ 是一个原子以**玻尔磁子**为单位的磁矩，$\\mu_B = 9.274 \\times 10^{-24}\\ \\mathrm{A\\,m^{2}}$。磁化对 $B$ 的贡献为 $\\mu_0 M_s$；对铁超过 $2\\ \\mathrm{T}$，是使它磁化的线圈磁场的几千倍。每个原子的磁矩不是整数，因为金属中的磁性电子是在能带中共有的。

> **注意。** $M$ 的单位是 $\\mathrm{A/m}$；乘以 $\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T\\,m/A}$ 才是它对 $B$ 的贡献（以特斯拉计）。`,
  ),
  ferromagnets,
  ([en, zh, n, p, unit]) => {
    const M = n * p * MU_B;
    const inT = unit === "T";
    const answer = inT ? MU_0 * M : M / 1e3;
    return {
      prompt: t(
        `In ${en} there are $${sh(n)}$ atoms per cubic metre, each with a moment of $${sh(p)}\\,\\mu_B$. ${inT ? "What field $\\mu_0 M_s$ does its saturation magnetization contribute to $B$?" : "What is its saturation magnetization $M_s$?"}`,
        `${zh}中每立方米有 $${sh(n)}$ 个原子，每个的磁矩为 $${sh(p)}\\,\\mu_B$。${inT ? "它的饱和磁化强度对 $B$ 贡献的磁场 $\\mu_0 M_s$ 是多少？" : "它的饱和磁化强度 $M_s$ 是多少？"}`,
      ),
      answer,
      unit,
      mistakes: inT
        ? [
            miss(M, "That is M in A/m; multiply by μ₀ for the field in teslas.", "这是以 A/m 计的 M；乘以 μ₀ 才是以特斯拉计的磁场。"),
            miss(MU_0 * n * MU_B, "Each atom carries p Bohr magnetons, not one.", "每个原子带有 p 个玻尔磁子，而不是一个。"),
          ]
        : [
            miss((MU_0 * M) / 1e3, "M itself is in A/m; do not multiply by μ₀.", "M 本身以 A/m 计；不要乘以 μ₀。"),
            miss((n * MU_B) / 1e3, "Each atom carries p Bohr magnetons, not one.", "每个原子带有 p 个玻尔磁子，而不是一个。"),
          ],
      reason: t(
        `$$M_s = np\\mu_B = ${sh(n)} \\times ${sh(p)} \\times 9.274 \\times 10^{-24} = ${qv(M, "A/m")}${
          inT
            ? `,$$
so $\\mu_0 M_s = 4\\pi \\times 10^{-7} \\times ${sh(M)} = ${qv(answer, "T")}$.`
            : `.$$`
        }`,
        `$$M_s = np\\mu_B = ${sh(n)} \\times ${sh(p)} \\times 9.274 \\times 10^{-24} = ${qv(M, "A/m")}${
          inT
            ? `,$$
所以 $\\mu_0 M_s = 4\\pi \\times 10^{-7} \\times ${sh(M)} = ${qv(answer, "T")}$。`
            : `.$$`
        }`,
      ),
      check: t(
        "Measured saturation fields are about 2.2 T for iron, 1.8 T for cobalt and 0.6 T for nickel at room temperature: the same size. ✓",
        "室温下测得的饱和磁场铁约 2.2 T，钴约 1.8 T，镍约 0.6 T：数量级相同。✓",
      ),
    };
  },
);

/** curieCases are a ferromagnet's names, its Curie temperature in K, its Curie constant in K and a temperature above T_c in K. */
const curieCases = [
  ["iron", "铁", 1043, 2.2, 1100],
  ["iron", "铁", 1043, 2.2, 1200],
  ["iron", "铁", 1043, 2.2, 1400],
  ["nickel", "镍", 627, 0.61, 650],
  ["nickel", "镍", 627, 0.61, 700],
  ["nickel", "镍", 627, 0.61, 900],
  ["cobalt", "钴", 1388, 2.3, 1450],
  ["cobalt", "钴", 1388, 2.3, 1600],
  ["gadolinium", "钆", 293, 4.9, 300],
  ["gadolinium", "钆", 293, 4.9, 320],
  ["gadolinium", "钆", 293, 4.9, 373],
  ["dysprosium", "镝", 88, 5.5, 150],
] as const;

const curieKP = quantityKP(
  "the-curie-weiss-law",
  t("The Curie temperature", "居里温度"),
  t(
    `Heat fights the alignment. Above the **Curie temperature** $T_c$ the domains break up and a ferromagnet becomes a paramagnet, with susceptibility given by the **Curie–Weiss law**

$$\\chi = \\frac{C}{T - T_c}, \\qquad T > T_c.$$

$C$ is the Curie constant of the material, the same constant as in Curie's law $\\chi = C/T$ for a simple paramagnet. Neighbours still help each other line up, which shifts the zero of temperature to $T_c$: the susceptibility grows without limit as $T$ falls towards $T_c$, and the material magnetizes itself. Iron loses its ferromagnetism at $1043\\ \\mathrm{K}$; gadolinium at $293\\ \\mathrm{K}$, just below room temperature.

> **Watch out.** Subtract $T_c$ from $T$: $C/T$ is the law for a paramagnet with no interaction between its atoms.`,
    `热运动对抗磁矩的排列。高于**居里温度** $T_c$ 时，磁畴瓦解，铁磁体变成顺磁体，磁化率由**居里–外斯定律**给出：

$$\\chi = \\frac{C}{T - T_c}, \\qquad T > T_c.$$

$C$ 是材料的居里常量，与简单顺磁体的居里定律 $\\chi = C/T$ 中的常量相同。近邻仍然互相帮助排列，使温度的零点移到 $T_c$：$T$ 降向 $T_c$ 时磁化率无限增大，材料自发磁化。铁在 $1043\\ \\mathrm{K}$ 失去铁磁性；钆在 $293\\ \\mathrm{K}$，略低于室温。

> **注意。** 要从 $T$ 中减去 $T_c$：$C/T$ 是原子间没有相互作用的顺磁体的定律。`,
  ),
  curieCases,
  ([en, zh, tc, C, T]) => {
    const chi = C / (T - tc);
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)} has $T_c = ${qv(tc, "K")}$ and Curie constant $C = ${qv(C, "K")}$. What is its magnetic susceptibility at $${qv(T, "K")}$?`,
        `${zh}的 $T_c = ${qv(tc, "K")}$，居里常量 $C = ${qv(C, "K")}$。它在 $${qv(T, "K")}$ 时的磁化率是多少？`,
      ),
      answer: chi,
      unit: "",
      mistakes: [
        miss(C / T, "Above T_c the law is C/(T − T_c), not Curie's C/T.", "高于 T_c 时是 C/(T − T_c)，不是居里定律 C/T。"),
        miss(C / (T + tc), "Subtract T_c: χ = C/(T − T_c).", "要减去 T_c：χ = C/(T − T_c)。"),
      ],
      reason: t(
        `$$\\chi = \\frac{C}{T - T_c} = \\frac{${sh(C)}}{${T} - ${tc}} = ${sh(chi)}.$$`,
        `$$\\chi = \\frac{C}{T - T_c} = \\frac{${sh(C)}}{${T} - ${tc}} = ${sh(chi)}.$$`,
      ),
      check: t(
        `It is ${sh(T / (T - tc))} times what Curie's law would give: the closer to $T_c$, the larger the factor. ✓`,
        `它是居里定律给出值的 ${sh(T / (T - tc))} 倍：越接近 $T_c$，倍数越大。✓`,
      ),
    };
  },
);

/** loopCases are a core's material in both languages, remanent field B_r in T, coercive field H_c in A/m, volume in cm³ and frequency in Hz. */
const loopCases = [
  ["grain-oriented silicon steel", "取向硅钢", 1.5, 10, 500, 50],
  ["grain-oriented silicon steel", "取向硅钢", 1.5, 10, 2000, 60],
  ["soft iron", "软铁", 1.2, 80, 300, 50],
  ["soft iron", "软铁", 1.2, 80, 100, 400],
  ["permalloy", "坡莫合金", 0.7, 4, 50, 1000],
  ["permalloy", "坡莫合金", 0.7, 4, 20, 10000],
  ["a manganese–zinc ferrite", "锰锌铁氧体", 0.15, 15, 10, 100000],
  ["a manganese–zinc ferrite", "锰锌铁氧体", 0.15, 15, 25, 20000],
  ["an amorphous metal ribbon", "非晶态合金带", 1.3, 2, 1000, 50],
  ["an amorphous metal ribbon", "非晶态合金带", 1.3, 2, 400, 400],
  ["cast iron", "铸铁", 0.6, 400, 200, 50],
  ["mild steel", "低碳钢", 1.0, 200, 500, 50],
] as const;

const loopKP = quantityKP(
  "energy-lost-to-hysteresis",
  t("Hysteresis and the energy it costs", "磁滞及其能量损耗"),
  t(
    `Drive a ferromagnet's $H$ up and down and $B$ does not retrace its path: it **lags**, giving a **hysteresis loop**. At $H = 0$ a **remanent** field $B_r$ is left; it takes a reverse **coercive** field $H_c$ to bring $B$ back to zero. Moving domain walls past defects wastes energy, and the energy lost per cycle, per unit volume, is the area of the loop:

$$w = \\oint H\\,dB.$$

For a nearly square loop, of width $2H_c$ and height $2B_r$, $w \\approx 4B_rH_c$. A core of volume $V$ cycled $f$ times a second loses a power

$$P = 4B_rH_c\\,V f.$$

Transformers and motors need **soft** materials, with small $H_c$ and thin loops; permanent magnets need **hard** ones, with large $H_c$ and fat loops.

> **Watch out.** The square loop spans $-H_c$ to $+H_c$ and $-B_r$ to $+B_r$: its area is $4B_rH_c$, not $B_rH_c$. Convert cm³ to m³.`,
    `使铁磁体的 $H$ 反复升降，$B$ 并不沿原路返回：它**滞后**，形成**磁滞回线**。$H = 0$ 时留下**剩余**磁场 $B_r$；要加反向的**矫顽**场 $H_c$ 才能使 $B$ 回到零。畴壁越过缺陷移动会耗散能量，每个周期单位体积损耗的能量等于回线的面积：

$$w = \\oint H\\,dB.$$

对接近矩形、宽 $2H_c$、高 $2B_r$ 的回线，$w \\approx 4B_rH_c$。体积为 $V$、每秒循环 $f$ 次的铁芯损耗的功率为

$$P = 4B_rH_c\\,V f.$$

变压器和电动机需要**软**磁材料，$H_c$ 小、回线窄；永磁体需要**硬**磁材料，$H_c$ 大、回线宽。

> **注意。** 矩形回线从 $-H_c$ 到 $+H_c$、从 $-B_r$ 到 $+B_r$：面积是 $4B_rH_c$，不是 $B_rH_c$。cm³ 要换成 m³。`,
  ),
  loopCases,
  ([en, zh, br, hc, v, f]) => {
    const w = 4 * br * hc;
    const P = w * v * 1e-6 * f;
    return {
      prompt: t(
        `A core of ${en}, volume $${qv(v, "cm^3")}$, has a nearly square hysteresis loop with $B_r = ${qv(br, "T")}$ and $H_c = ${qv(hc, "A/m")}$. It is cycled at $${qv(f, "Hz")}$. What power is lost to hysteresis?`,
        `体积为 $${qv(v, "cm^3")}$ 的${zh}铁芯有接近矩形的磁滞回线，$B_r = ${qv(br, "T")}$，$H_c = ${qv(hc, "A/m")}$。它以 $${qv(f, "Hz")}$ 循环磁化。磁滞损耗的功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss(
          P / 4,
          "The loop runs from −H_c to +H_c and −B_r to +B_r: its area is 4B_rH_c.",
          "回线从 −H_c 到 +H_c、从 −B_r 到 +B_r：面积是 4B_rH_c。",
        ),
        miss(P / f, "That is the energy per cycle; multiply by the frequency for the power.", "这是每个周期的能量；乘以频率才是功率。"),
        miss(P * 1e6, "Convert the volume to m³: 1 cm³ = 10⁻⁶ m³.", "体积要换成 m³：1 cm³ = 10⁻⁶ m³。"),
      ],
      reason: t(
        `The loop's area is $4B_rH_c = 4 \\times ${sh(br)} \\times ${sh(hc)} = ${qv(w, "J/m^3")}$ per cycle, so
$$P = 4B_rH_c\\,Vf = ${sh(w)} \\times ${sh(v * 1e-6)} \\times ${sh(f)} = ${qv(P, "W")}.$$`,
        `回线面积为每周期 $4B_rH_c = 4 \\times ${sh(br)} \\times ${sh(hc)} = ${qv(w, "J/m^3")}$，所以
$$P = 4B_rH_c\\,Vf = ${sh(w)} \\times ${sh(v * 1e-6)} \\times ${sh(f)} = ${qv(P, "W")}.$$`,
      ),
      check: t(
        `Each cubic centimetre loses $${qv(w * 1e-6 * f, "W")}$; ${hc <= 20 ? "a soft material keeps the loss small" : "a wider loop costs more"}. ✓`,
        `每立方厘米损耗 $${qv(w * 1e-6 * f, "W")}$；${hc <= 20 ? "软磁材料使损耗很小" : "回线越宽，损耗越大"}。✓`,
      ),
    };
  },
);

export const ferromagnetismAndHysteresis: TopicDef = {
  id: "ferromagnetism-and-hysteresis",
  title: t("Ferromagnetism and Hysteresis", "铁磁性与磁滞"),
  summary: t(
    "Find the saturation magnetization np μ_B, the susceptibility above the Curie temperature, C/(T − T_c), and the power lost to hysteresis, 4B_rH_c Vf.",
    "求饱和磁化强度 np μ_B、居里温度以上的磁化率 C/(T − T_c)，以及磁滞损耗功率 4B_rH_c Vf。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["h-field-and-linear-magnetic-materials"],
  encompasses: [],
  intro: t(
    "Iron is not a linear magnetic material. Its atoms line up by themselves in domains, its magnetization saturates, it remembers its past, and above a certain temperature it stops being a magnet at all. These traits make both transformer cores and permanent magnets possible.",
    "铁不是线性磁介质。它的原子在磁畴中自发排列，磁化会饱和，会记住过去的状态，并且在一定温度以上完全不再是磁体。这些特性使变压器铁芯和永磁体都成为可能。",
  ),
  knowledgePoints: [saturationKP, curieKP, loopKP],
};

// Divergence, curl and Laplacian in curvilinear coordinates

/** radialCases are k, the power n and the radius r for a field k rⁿ r̂. */
const radialCases = [
  [3, 1, 2],
  [2, 2, 1.5],
  [5, 0, 2],
  [1, -1, 0.5],
  [4, 3, 1],
  [6, -3, 2],
  [2, 0.5, 4],
  [1.5, 1, 3],
  [3, -1, 2],
  [2, 4, 0.5],
  [10, -4, 1],
  [0.5, 2, 3],
] as const;

const sphericalKP = quantityKP(
  "divergence-in-spherical-coordinates",
  t("Divergence in spherical coordinates", "球坐标中的散度"),
  t(
    `In spherical coordinates $(r, \\theta, \\phi)$ the unit vectors change direction from point to point, so the divergence is not just a sum of derivatives:

$$\\nabla\\cdot\\mathbf v = \\frac{1}{r^{2}}\\frac{\\partial}{\\partial r}\\left(r^{2}v_r\\right) + \\frac{1}{r\\sin\\theta}\\frac{\\partial}{\\partial\\theta}\\left(\\sin\\theta\\,v_\\theta\\right) + \\frac{1}{r\\sin\\theta}\\frac{\\partial v_\\phi}{\\partial\\phi}.$$

For a purely radial field $\\mathbf v = k r^{n}\\,\\hat{\\mathbf r}$,

$$\\nabla\\cdot\\mathbf v = \\frac{k}{r^{2}}\\frac{d}{dr}\\left(r^{n+2}\\right) = k(n + 2)\\,r^{n-1}.$$

The factor $r^{2}$ is the area of a sphere: a radial field spreads out as it goes. For $n = -2$, the field of a point charge, the divergence is zero everywhere except at the origin, where the delta function sits.

> **Watch out.** Multiply by $r^{2}$ before differentiating: $\\partial v_r/\\partial r$ alone would give $kn\\,r^{n-1}$.`,
    `在球坐标 $(r, \\theta, \\phi)$ 中，单位矢量的方向随点而变，所以散度不只是各导数之和：

$$\\nabla\\cdot\\mathbf v = \\frac{1}{r^{2}}\\frac{\\partial}{\\partial r}\\left(r^{2}v_r\\right) + \\frac{1}{r\\sin\\theta}\\frac{\\partial}{\\partial\\theta}\\left(\\sin\\theta\\,v_\\theta\\right) + \\frac{1}{r\\sin\\theta}\\frac{\\partial v_\\phi}{\\partial\\phi}.$$

对纯径向场 $\\mathbf v = k r^{n}\\,\\hat{\\mathbf r}$，

$$\\nabla\\cdot\\mathbf v = \\frac{k}{r^{2}}\\frac{d}{dr}\\left(r^{n+2}\\right) = k(n + 2)\\,r^{n-1}.$$

因子 $r^{2}$ 是球面的面积：径向场越往外越分散。$n = -2$（点电荷的场）时，除原点外散度处处为零，δ 函数就在原点。

> **注意。** 求导前要先乘以 $r^{2}$：只求 $\\partial v_r/\\partial r$ 会得到 $kn\\,r^{n-1}$。`,
  ),
  radialCases,
  ([k, n, r]) => {
    const d = k * (n + 2) * r ** (n - 1);
    return {
      prompt: t(
        `Find the divergence of $\\mathbf v = ${sh(k)}\\,r^{${sh(n)}}\\,\\hat{\\mathbf r}$ at $r = ${sh(r)}$.`,
        `求 $\\mathbf v = ${sh(k)}\\,r^{${sh(n)}}\\,\\hat{\\mathbf r}$ 在 $r = ${sh(r)}$ 处的散度。`,
      ),
      answer: d,
      unit: "",
      mistakes: [
        miss(
          k * n * r ** (n - 1),
          "In spherical coordinates the divergence is (1/r²) d(r²v_r)/dr, not dv_r/dr.",
          "球坐标中散度是 (1/r²) d(r²v_r)/dr，不是 dv_r/dr。",
        ),
        miss(
          k * (n + 1) * r ** (n - 1),
          "That is the cylindrical formula; a sphere's area grows as r², giving n + 2.",
          "这是柱坐标公式；球面面积按 r² 增长，所以是 n + 2。",
        ),
      ],
      reason: t(
        `$$\\nabla\\cdot\\mathbf v = \\frac{1}{r^{2}}\\frac{d}{dr}\\left(${sh(k)}\\,r^{${sh(n + 2)}}\\right) = ${sh(k * (n + 2))}\\,r^{${sh(n - 1)}} = ${sh(d)}.$$`,
        `$$\\nabla\\cdot\\mathbf v = \\frac{1}{r^{2}}\\frac{d}{dr}\\left(${sh(k)}\\,r^{${sh(n + 2)}}\\right) = ${sh(k * (n + 2))}\\,r^{${sh(n - 1)}} = ${sh(d)}.$$`,
      ),
      check: t(
        `By the divergence theorem, the flux $4\\pi r^{2}v_r$ grows with $r$ at the rate $4\\pi r^{2}\\,\\nabla\\cdot\\mathbf v$; both give $${sh(4 * Math.PI * r * r * d)}$ here. ✓`,
        `由散度定理，通量 $4\\pi r^{2}v_r$ 随 $r$ 的变化率为 $4\\pi r^{2}\\,\\nabla\\cdot\\mathbf v$；这里两者都是 $${sh(4 * Math.PI * r * r * d)}$。✓`,
      ),
    };
  },
);

/** cylCases are k, the power n and the distance s for a field k sⁿ ŝ. */
const cylCases = [
  [2, 1, 3],
  [3, 2, 1.5],
  [4, 0, 2],
  [1, -2, 0.5],
  [5, 3, 1],
  [6, -3, 2],
  [2, 0.5, 4],
  [1.5, 1, 2],
  [3, -2, 3],
  [2, 4, 0.5],
  [8, -4, 1],
  [0.5, 2, 4],
] as const;

const cylindricalKP = quantityKP(
  "divergence-in-cylindrical-coordinates",
  t("Divergence in cylindrical coordinates", "柱坐标中的散度"),
  t(
    `In cylindrical coordinates $(s, \\phi, z)$, with $s$ the distance from the axis,

$$\\nabla\\cdot\\mathbf v = \\frac{1}{s}\\frac{\\partial}{\\partial s}\\left(s\\,v_s\\right) + \\frac{1}{s}\\frac{\\partial v_\\phi}{\\partial\\phi} + \\frac{\\partial v_z}{\\partial z}.$$

For a field pointing straight away from the axis, $\\mathbf v = k s^{n}\\,\\hat{\\mathbf s}$,

$$\\nabla\\cdot\\mathbf v = \\frac{k}{s}\\frac{d}{ds}\\left(s^{n+1}\\right) = k(n + 1)\\,s^{n-1}.$$

The factor $s$ is the circumference of a circle about the axis. For $n = -1$, the field of a long line charge, the divergence vanishes away from the line. The curl has the same structure: $\\nabla\\times(k s^{n}\\hat{\\boldsymbol\\phi}) = k(n + 1)s^{n-1}\\,\\hat{\\mathbf z}$, zero for the $1/s$ field around a wire.

> **Watch out.** The cylindrical factor is $s$, giving $n + 1$; the spherical factor is $r^{2}$, giving $n + 2$.`,
    `在柱坐标 $(s, \\phi, z)$ 中，$s$ 是到轴的距离，

$$\\nabla\\cdot\\mathbf v = \\frac{1}{s}\\frac{\\partial}{\\partial s}\\left(s\\,v_s\\right) + \\frac{1}{s}\\frac{\\partial v_\\phi}{\\partial\\phi} + \\frac{\\partial v_z}{\\partial z}.$$

对垂直于轴向外的场 $\\mathbf v = k s^{n}\\,\\hat{\\mathbf s}$，

$$\\nabla\\cdot\\mathbf v = \\frac{k}{s}\\frac{d}{ds}\\left(s^{n+1}\\right) = k(n + 1)\\,s^{n-1}.$$

因子 $s$ 是绕轴的圆周长。$n = -1$（长线电荷的场）时，离开线的地方散度为零。旋度有同样的结构：$\\nabla\\times(k s^{n}\\hat{\\boldsymbol\\phi}) = k(n + 1)s^{n-1}\\,\\hat{\\mathbf z}$，对导线周围的 $1/s$ 场为零。

> **注意。** 柱坐标的因子是 $s$，给出 $n + 1$；球坐标的因子是 $r^{2}$，给出 $n + 2$。`,
  ),
  cylCases,
  ([k, n, s]) => {
    const d = k * (n + 1) * s ** (n - 1);
    return {
      prompt: t(
        `In cylindrical coordinates, find the divergence of $\\mathbf v = ${sh(k)}\\,s^{${sh(n)}}\\,\\hat{\\mathbf s}$ at $s = ${sh(s)}$.`,
        `在柱坐标中，求 $\\mathbf v = ${sh(k)}\\,s^{${sh(n)}}\\,\\hat{\\mathbf s}$ 在 $s = ${sh(s)}$ 处的散度。`,
      ),
      answer: d,
      unit: "",
      mistakes: [
        miss(k * n * s ** (n - 1), "The divergence is (1/s) d(s v_s)/ds, not dv_s/ds.", "散度是 (1/s) d(s v_s)/ds，不是 dv_s/ds。"),
        miss(
          k * (n + 2) * s ** (n - 1),
          "That is the spherical formula; around an axis the factor is s, giving n + 1.",
          "这是球坐标公式；绕轴时因子是 s，所以是 n + 1。",
        ),
      ],
      reason: t(
        `$$\\nabla\\cdot\\mathbf v = \\frac{1}{s}\\frac{d}{ds}\\left(${sh(k)}\\,s^{${sh(n + 1)}}\\right) = ${sh(k * (n + 1))}\\,s^{${sh(n - 1)}} = ${sh(d)}.$$`,
        `$$\\nabla\\cdot\\mathbf v = \\frac{1}{s}\\frac{d}{ds}\\left(${sh(k)}\\,s^{${sh(n + 1)}}\\right) = ${sh(k * (n + 1))}\\,s^{${sh(n - 1)}} = ${sh(d)}.$$`,
      ),
      check: t(
        `The flux through a cylinder of unit length, $2\\pi s\\,v_s$, grows with $s$ at the rate $2\\pi s\\,\\nabla\\cdot\\mathbf v = ${sh(2 * Math.PI * s * d)}$. ✓`,
        `单位长度圆柱面的通量 $2\\pi s\\,v_s$ 随 $s$ 的变化率为 $2\\pi s\\,\\nabla\\cdot\\mathbf v = ${sh(2 * Math.PI * s * d)}$。✓`,
      ),
    };
  },
);

/** laplaceCases are k, the power n and the radius r for a function k rⁿ. */
const laplaceCases = [
  [1, 2, 3],
  [2, 3, 1],
  [3, -2, 1],
  [1, 4, 0.5],
  [5, 1, 2],
  [2, -3, 2],
  [4, 0.5, 4],
  [1, 2, 10],
  [3, -2, 0.5],
  [0.5, 3, 2],
  [6, 1, 3],
  [2, -4, 1],
] as const;

const laplacianKP = quantityKP(
  "laplacian-in-spherical-coordinates",
  t("The Laplacian in spherical coordinates", "球坐标中的拉普拉斯算子"),
  t(
    `The Laplacian $\\nabla^{2}f = \\nabla\\cdot(\\nabla f)$ of a function of $r$ alone is

$$\\nabla^{2}f = \\frac{1}{r^{2}}\\frac{d}{dr}\\left(r^{2}\\frac{df}{dr}\\right).$$

For $f = k r^{n}$, $df/dr = kn\\,r^{n-1}$, so

$$\\nabla^{2}(k r^{n}) = \\frac{k n}{r^{2}}\\frac{d}{dr}\\left(r^{n+1}\\right) = k\\,n(n + 1)\\,r^{n-2}.$$

It vanishes for $n = 0$ and $n = -1$: a constant and $1/r$, the potential of a point charge, satisfy Laplace's equation away from the origin. The **Helmholtz theorem** says that a field that falls off fast enough is fixed by its divergence and curl, which is why Maxwell's equations, giving both, determine the fields.

> **Watch out.** In three dimensions the answer is $n(n + 1)$, not the one-dimensional $n(n - 1)$ of $d^{2}f/dr^{2}$.`,
    `只与 $r$ 有关的函数的拉普拉斯 $\\nabla^{2}f = \\nabla\\cdot(\\nabla f)$ 为

$$\\nabla^{2}f = \\frac{1}{r^{2}}\\frac{d}{dr}\\left(r^{2}\\frac{df}{dr}\\right).$$

对 $f = k r^{n}$，$df/dr = kn\\,r^{n-1}$，所以

$$\\nabla^{2}(k r^{n}) = \\frac{k n}{r^{2}}\\frac{d}{dr}\\left(r^{n+1}\\right) = k\\,n(n + 1)\\,r^{n-2}.$$

$n = 0$ 和 $n = -1$ 时它为零：常数和 $1/r$（点电荷的电势）在原点以外满足拉普拉斯方程。**亥姆霍兹定理**指出，衰减足够快的场由它的散度和旋度完全确定，所以同时给出二者的麦克斯韦方程组决定了场。

> **注意。** 在三维中答案是 $n(n + 1)$，不是一维 $d^{2}f/dr^{2}$ 的 $n(n - 1)$。`,
  ),
  laplaceCases,
  ([k, n, r]) => {
    const l = k * n * (n + 1) * r ** (n - 2);
    return {
      prompt: t(
        `Find $\\nabla^{2}\\left(${sh(k)}\\,r^{${sh(n)}}\\right)$ at $r = ${sh(r)}$.`,
        `求 $\\nabla^{2}\\left(${sh(k)}\\,r^{${sh(n)}}\\right)$ 在 $r = ${sh(r)}$ 处的值。`,
      ),
      answer: l,
      unit: "",
      mistakes: [
        miss(
          k * n * (n - 1) * r ** (n - 2),
          "That is d²f/dr²; in three dimensions use (1/r²) d(r² df/dr)/dr.",
          "这是 d²f/dr²；三维中要用 (1/r²) d(r² df/dr)/dr。",
        ),
        miss(
          k * n * (n + 2) * r ** (n - 2),
          "df/dr = knrⁿ⁻¹, so r² df/dr goes as rⁿ⁺¹, giving n(n + 1).",
          "df/dr = knrⁿ⁻¹，所以 r² df/dr 正比于 rⁿ⁺¹，得 n(n + 1)。",
        ),
      ],
      reason: t(
        `$r^{2}\\,df/dr = ${sh(k * n)}\\,r^{${sh(n + 1)}}$, so
$$\\nabla^{2}f = \\frac{1}{r^{2}}\\frac{d}{dr}\\left(${sh(k * n)}\\,r^{${sh(n + 1)}}\\right) = ${sh(k * n * (n + 1))}\\,r^{${sh(n - 2)}} = ${sh(l)}.$$`,
        `$r^{2}\\,df/dr = ${sh(k * n)}\\,r^{${sh(n + 1)}}$，所以
$$\\nabla^{2}f = \\frac{1}{r^{2}}\\frac{d}{dr}\\left(${sh(k * n)}\\,r^{${sh(n + 1)}}\\right) = ${sh(k * n * (n + 1))}\\,r^{${sh(n - 2)}} = ${sh(l)}.$$`,
      ),
      check: t(
        `The gradient $${sh(k * n)}\\,r^{${sh(n - 1)}}\\,\\hat{\\mathbf r}$ has divergence $${sh(k * n)}(${sh(n - 1)} + 2)\\,r^{${sh(n - 2)}}$, the same. ✓`,
        `梯度 $${sh(k * n)}\\,r^{${sh(n - 1)}}\\,\\hat{\\mathbf r}$ 的散度为 $${sh(k * n)}(${sh(n - 1)} + 2)\\,r^{${sh(n - 2)}}$，结果相同。✓`,
      ),
    };
  },
);

export const divergenceAndCurlInCurvilinearCoordinates: TopicDef = {
  id: "divergence-and-curl-in-curvilinear-coordinates",
  title: t("Vector Calculus in Curvilinear Coordinates", "曲线坐标中的矢量微积分"),
  summary: t(
    "Take divergences in spherical and cylindrical coordinates, k(n + 2)rⁿ⁻¹ and k(n + 1)sⁿ⁻¹, and the spherical Laplacian kn(n + 1)rⁿ⁻².",
    "求球坐标和柱坐标中的散度 k(n + 2)rⁿ⁻¹ 与 k(n + 1)sⁿ⁻¹，以及球坐标中的拉普拉斯 kn(n + 1)rⁿ⁻²。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["vector-calculus-for-fields"],
  encompasses: [],
  intro: t(
    "Charges are points, wires are lines and shells are spheres, so fields are best written in spherical or cylindrical coordinates. There the unit vectors turn as you move, and the divergence, curl and Laplacian pick up factors of r² and s that measure how areas and circumferences grow.",
    "电荷是点，导线是线，壳层是球面，所以场最好用球坐标或柱坐标来写。在这些坐标中，单位矢量随位置转动，散度、旋度和拉普拉斯算子会带上 r² 和 s 这样的因子，它们衡量面积和周长的增长。",
  ),
  knowledgePoints: [sphericalKP, cylindricalKP, laplacianKP],
};

// Relativistic force and hyperbolic motion

/** pushCases are a particle's names, mass in kg, the electric field in V/m that pushes it from rest, and the time in ns. */
const pushCases = [
  ["An electron", "电子", M_E, 1e4, 50],
  ["An electron", "电子", M_E, 1e4, 200],
  ["An electron", "电子", M_E, 1e5, 100],
  ["An electron", "电子", M_E, 1e3, 1000],
  ["An electron", "电子", M_E, 2e4, 300],
  ["An electron", "电子", M_E, 5e3, 150],
  ["A proton", "质子", M_P, 1e6, 1000],
  ["A proton", "质子", M_P, 1e6, 5000],
  ["A proton", "质子", M_P, 1e7, 2000],
  ["A proton", "质子", M_P, 3e6, 1000],
  ["A proton", "质子", M_P, 2e6, 4000],
  ["An electron", "电子", M_E, 1e4, 500],
] as const;

const speedKP = quantityKP(
  "speed-under-a-constant-force",
  t("A constant force in relativity", "相对论中的恒力"),
  t(
    `Newton's second law survives in relativity in the form $\\mathbf F = d\\mathbf p/dt$, with $\\mathbf p = \\gamma m\\mathbf v$. A constant force $F$ acting from rest therefore gives a momentum that grows steadily, $p = Ft$, but the speed does not: from $p = \\gamma m v$,

$$\\frac{v}{c} = \\frac{u}{\\sqrt{1 + u^{2}}}, \\qquad u = \\frac{Ft}{mc}.$$

For $u \\ll 1$ this is Newton's $v = Ft/m$; for $u \\gg 1$ the speed creeps up towards $c$ and never reaches it, while the momentum and energy go on growing. An electron or proton in an electric field $E$ feels $F = eE$.

> **Watch out.** It is the momentum, not the speed, that grows in proportion to time; $Ft/m$ can exceed $c$.`,
    `在相对论中，牛顿第二定律以 $\\mathbf F = d\\mathbf p/dt$ 的形式保留，其中 $\\mathbf p = \\gamma m\\mathbf v$。因此恒力 $F$ 从静止开始作用时，动量均匀增长，$p = Ft$，但速度不然：由 $p = \\gamma m v$，

$$\\frac{v}{c} = \\frac{u}{\\sqrt{1 + u^{2}}}, \\qquad u = \\frac{Ft}{mc}.$$

$u \\ll 1$ 时这就是牛顿的 $v = Ft/m$；$u \\gg 1$ 时速度慢慢逼近 $c$，永远达不到，而动量和能量继续增长。电场 $E$ 中的电子或质子受力 $F = eE$。

> **注意。** 与时间成正比增长的是动量，不是速度；$Ft/m$ 可以超过 $c$。`,
  ),
  pushCases,
  ([en, zh, m, E, tns]) => {
    const F = E_CHARGE * E;
    const u = (F * tns * 1e-9) / (m * C_LIGHT);
    const beta = u / Math.sqrt(1 + u * u);
    return {
      prompt: t(
        `${en} starts from rest in a uniform electric field of $${qv(E, "V/m")}$. What is its speed after $${qv(tns, "ns")}$, as a percentage of $c$?`,
        `${zh}在 $${qv(E, "V/m")}$ 的匀强电场中从静止开始运动。$${qv(tns, "ns")}$ 后它的速率是 $c$ 的百分之几？`,
      ),
      answer: 100 * beta,
      unit: "%",
      mistakes: [
        miss(100 * u, "Ft/m is Newton's answer; in relativity Ft is the momentum γmv.", "Ft/m 是牛顿的答案；在相对论中 Ft 是动量 γmv。"),
        miss((100 * u * u) / (1 + u * u), "That is (v/c)²; take the square root.", "这是 (v/c)²；要开平方。"),
      ],
      reason: t(
        `$F = eE = ${qv(F, "N")}$, so $u = Ft/(mc) = ${sh(u)}$ and
$$\\frac{v}{c} = \\frac{u}{\\sqrt{1 + u^{2}}} = \\frac{${sh(u)}}{\\sqrt{1 + ${sh(u * u)}}} = ${sh(100 * beta)}\\%.$$`,
        `$F = eE = ${qv(F, "N")}$，所以 $u = Ft/(mc) = ${sh(u)}$，
$$\\frac{v}{c} = \\frac{u}{\\sqrt{1 + u^{2}}} = \\frac{${sh(u)}}{\\sqrt{1 + ${sh(u * u)}}} = ${sh(100 * beta)}\\%.$$`,
      ),
      check: t(`It is below both 100% and Newton's ${sh(100 * u)}%. ✓`, `它既低于 100%，也低于牛顿给出的 ${sh(100 * u)}%。✓`),
    };
  },
);

const distanceKP = quantityKP(
  "distance-in-hyperbolic-motion",
  t("Hyperbolic motion", "双曲线运动"),
  t(
    `Integrating $v = c\\,u/\\sqrt{1 + u^{2}}$ with $u = Ft/(mc)$ gives the distance covered from rest:

$$x = \\frac{mc^{2}}{F}\\left[\\sqrt{1 + \\left(\\frac{Ft}{mc}\\right)^{2}} - 1\\right].$$

Equivalently $(x + mc^{2}/F)^{2} - (ct)^{2} = (mc^{2}/F)^{2}$: the world line is a **hyperbola** in spacetime, so motion with constant proper acceleration is called **hyperbolic motion**. Early on $x \\approx \\tfrac12(F/m)t^{2}$, as Newton says; later $x \\approx ct - mc^{2}/F$, a light ray that started a distance $mc^{2}/F$ behind.

The energy gained is the work done: $Fx = (\\gamma - 1)mc^{2}$, which is just this formula multiplied by $F$.

> **Watch out.** $\\tfrac12(F/m)t^{2}$ holds only while $Ft \\ll mc$; after that the particle cannot cover more than $ct$.`,
    `对 $v = c\\,u/\\sqrt{1 + u^{2}}$（$u = Ft/(mc)$）积分，得到从静止起通过的距离：

$$x = \\frac{mc^{2}}{F}\\left[\\sqrt{1 + \\left(\\frac{Ft}{mc}\\right)^{2}} - 1\\right].$$

等价地 $(x + mc^{2}/F)^{2} - (ct)^{2} = (mc^{2}/F)^{2}$：世界线是时空中的一条**双曲线**，所以固有加速度恒定的运动称为**双曲线运动**。开始时 $x \\approx \\tfrac12(F/m)t^{2}$，与牛顿一致；后来 $x \\approx ct - mc^{2}/F$，就像一条从后方 $mc^{2}/F$ 处出发的光线。

获得的能量等于所做的功：$Fx = (\\gamma - 1)mc^{2}$，正是这个公式乘以 $F$。

> **注意。** $\\tfrac12(F/m)t^{2}$ 只在 $Ft \\ll mc$ 时成立；此后粒子走过的距离不能超过 $ct$。`,
  ),
  pushCases,
  ([en, zh, m, E, tns]) => {
    const F = E_CHARGE * E;
    const tt = tns * 1e-9;
    const u = (F * tt) / (m * C_LIGHT);
    const L = (m * C_LIGHT * C_LIGHT) / F;
    const x = L * (Math.sqrt(1 + u * u) - 1);
    return {
      prompt: t(
        `${en} starts from rest in a uniform electric field of $${qv(E, "V/m")}$. How far has it gone after $${qv(tns, "ns")}$?`,
        `${zh}在 $${qv(E, "V/m")}$ 的匀强电场中从静止开始运动。$${qv(tns, "ns")}$ 后它走了多远？`,
      ),
      answer: x,
      unit: "m",
      mistakes: [
        miss((0.5 * F * tt * tt) / m, "½(F/m)t² is Newton's distance; the speed cannot pass c.", "½(F/m)t² 是牛顿的距离；速度不能超过 c。"),
        miss(
          (C_LIGHT * tt * u) / Math.sqrt(1 + u * u),
          "That is the final speed times t; the particle was slower before.",
          "这是末速率乘以 t；粒子之前更慢。",
        ),
      ],
      reason: t(
        `$mc^{2}/F = ${qv(L, "m")}$ and $u = Ft/(mc) = ${sh(u)}$, so
$$x = \\frac{mc^{2}}{F}\\left[\\sqrt{1 + u^{2}} - 1\\right] = ${sh(L)} \\times ${sh(Math.sqrt(1 + u * u) - 1)} = ${qv(x, "m")}.$$`,
        `$mc^{2}/F = ${qv(L, "m")}$，$u = Ft/(mc) = ${sh(u)}$，所以
$$x = \\frac{mc^{2}}{F}\\left[\\sqrt{1 + u^{2}} - 1\\right] = ${sh(L)} \\times ${sh(Math.sqrt(1 + u * u) - 1)} = ${qv(x, "m")}.$$`,
      ),
      check: t(
        `It is less than both $ct = ${qv(C_LIGHT * tt, "m")}$ and Newton's $${qv((0.5 * F * tt * tt) / m, "m")}$. ✓`,
        `它既小于 $ct = ${qv(C_LIGHT * tt, "m")}$，也小于牛顿给出的 $${qv((0.5 * F * tt * tt) / m, "m")}$。✓`,
      ),
    };
  },
);

/** sideCases are a particle's names, mass in kg, the field in V/m, its Lorentz factor, and whether the force is along the motion. */
const sideCases = [
  ["an electron", "电子", M_E, 1e4, 2, true],
  ["an electron", "电子", M_E, 1e4, 2, false],
  ["an electron", "电子", M_E, 1e5, 5, true],
  ["an electron", "电子", M_E, 1e5, 5, false],
  ["an electron", "电子", M_E, 1e3, 1.25, true],
  ["an electron", "电子", M_E, 1e3, 1.25, false],
  ["a proton", "质子", M_P, 1e6, 3, true],
  ["a proton", "质子", M_P, 1e6, 3, false],
  ["a proton", "质子", M_P, 5e6, 1.5, true],
  ["a proton", "质子", M_P, 5e6, 10, false],
  ["an electron", "电子", M_E, 2e4, 10, true],
  ["a proton", "质子", M_P, 2e6, 1.1, false],
] as const;

const sideKP = quantityKP(
  "acceleration-along-and-across-the-motion",
  t("Pushing along and across the motion", "沿运动方向与垂直于运动方向的推动"),
  t(
    `With $\\mathbf F = d(\\gamma m\\mathbf v)/dt$, the same force produces different accelerations depending on its direction.

- **Across** the motion, the speed and so $\\gamma$ do not change: $F = \\gamma m a_\\perp$, so $a_\\perp = F/(\\gamma m)$.
- **Along** the motion, $\\gamma$ grows too. Since $d(\\gamma v)/dv = \\gamma^{3}$, $F = \\gamma^{3}m a_\\parallel$, so $a_\\parallel = F/(\\gamma^{3}m)$.

A fast particle is far harder to speed up than to turn; this is why a synchrotron's magnets can bend a beam that its accelerating cavities push only slowly. The acceleration is generally not parallel to the force.

> **Watch out.** Along the motion the factor is $\\gamma^{3}$, across it only $\\gamma$; at low speed both reduce to $F/m$.`,
    `由 $\\mathbf F = d(\\gamma m\\mathbf v)/dt$，同样的力在不同方向上产生不同的加速度。

- **垂直于**运动方向时，速率从而 $\\gamma$ 都不变：$F = \\gamma m a_\\perp$，所以 $a_\\perp = F/(\\gamma m)$。
- **沿**运动方向时，$\\gamma$ 也增大。由于 $d(\\gamma v)/dv = \\gamma^{3}$，$F = \\gamma^{3}m a_\\parallel$，所以 $a_\\parallel = F/(\\gamma^{3}m)$。

高速粒子加速远比转向困难；这就是同步加速器的磁铁能使束流转弯，而加速腔只能缓慢推动它的原因。加速度一般不与力平行。

> **注意。** 沿运动方向的因子是 $\\gamma^{3}$，垂直方向只有 $\\gamma$；低速时两者都化为 $F/m$。`,
  ),
  sideCases,
  ([en, zh, m, E, g, along]) => {
    const F = E_CHARGE * E;
    const a = along ? F / (g ** 3 * m) : F / (g * m);
    return {
      prompt: t(
        `A uniform electric field of $${qv(E, "V/m")}$ acts on ${en} moving with Lorentz factor $\\gamma = ${sh(g)}$, the field pointing ${along ? "along" : "at right angles to"} its velocity. What is its acceleration?`,
        `$${qv(E, "V/m")}$ 的匀强电场作用在洛伦兹因子 $\\gamma = ${sh(g)}$ 的运动${zh}上，电场方向${along ? "沿着" : "垂直于"}它的速度。它的加速度是多少？`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        miss(
          F / m,
          "F/m holds only at low speed; divide by γ³ along the motion and by γ across it.",
          "F/m 只在低速时成立；沿运动方向除以 γ³，垂直方向除以 γ。",
        ),
        miss(
          along ? F / (g * m) : F / (g ** 3 * m),
          along ? "Along the motion γ changes too, giving γ³." : "Across the motion the speed is unchanged, so only one factor of γ.",
          along ? "沿运动方向 γ 也在变，因而是 γ³。" : "垂直于运动方向时速率不变，所以只有一个 γ 因子。",
        ),
        miss(
          F / (g * g * m),
          "The factor is γ³ along the motion and γ across it, never γ².",
          "沿运动方向因子是 γ³，垂直方向是 γ，从来不是 γ²。",
        ),
      ],
      reason: t(
        `$F = eE = ${qv(F, "N")}$, so
$$a_${along ? "\\parallel" : "\\perp"} = \\frac{F}{${along ? "\\gamma^{3}" : "\\gamma"}m} = \\frac{${sh(F)}}{${sh(along ? g ** 3 : g)} \\times ${sh(m)}} = ${qv(a, "m/s^2")}.$$`,
        `$F = eE = ${qv(F, "N")}$，所以
$$a_${along ? "\\parallel" : "\\perp"} = \\frac{F}{${along ? "\\gamma^{3}" : "\\gamma"}m} = \\frac{${sh(F)}}{${sh(along ? g ** 3 : g)} \\times ${sh(m)}} = ${qv(a, "m/s^2")}.$$`,
      ),
      check: t(
        `It is ${sh(along ? g ** 3 : g)} times smaller than $F/m = ${qv(F / m, "m/s^2")}$. ✓`,
        `它比 $F/m = ${qv(F / m, "m/s^2")}$ 小 ${sh(along ? g ** 3 : g)} 倍。✓`,
      ),
    };
  },
);

export const relativisticForceAndHyperbolicMotion: TopicDef = {
  id: "relativistic-force-and-hyperbolic-motion",
  title: t("Relativistic Force and Hyperbolic Motion", "相对论中的力与双曲线运动"),
  summary: t(
    "Use F = dp/dt to find the speed and distance of a particle pushed by a constant force, and its acceleration along and across its motion.",
    "用 F = dp/dt 求恒力推动的粒子的速率和距离，以及它沿运动方向和垂直于运动方向的加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["four-vectors-and-invariant-mass"],
  encompasses: [],
  intro: t(
    "Push a particle with a steady force forever and Newton says it will pass the speed of light. Relativity keeps the law that force is the rate of change of momentum, and the particle's speed instead creeps towards c along a hyperbola in spacetime.",
    "用恒力永远推动一个粒子，牛顿说它终将超过光速。相对论保留了力等于动量变化率的定律，于是粒子的速率沿着时空中的一条双曲线慢慢逼近 c。",
  ),
  knowledgePoints: [speedKP, distanceKP, sideKP],
};

// The Michelson–Morley experiment

/** armCases are an arm length in m and the speed through the ether in km/s. */
const armCases = [
  [1.2, 30],
  [11, 30],
  [2, 30],
  [5, 370],
  [0.5, 30],
  [3, 10],
  [25, 30],
  [1, 100],
  [8, 30],
  [4, 50],
  [15, 20],
  [0.3, 300],
] as const;

const delayKP = quantityKP(
  "the-ether-time-difference",
  t("Two arms in an ether wind", "以太风中的两臂"),
  t(
    `Before relativity, light was thought to travel at $c$ relative to an **ether**, through which the Earth moves at some speed $v$, about $30\\ \\mathrm{km/s}$ in its orbit. Adding speeds as Galileo did, light in an arm of length $L$ along the motion would go at $c - v$ out and $c + v$ back, taking

$$t_\\parallel = \\frac{L}{c - v} + \\frac{L}{c + v} = \\frac{2L/c}{1 - v^{2}/c^{2}},$$

while in an arm across the motion it would go at $\\sqrt{c^{2} - v^{2}}$ both ways:

$$t_\\perp = \\frac{2L/c}{\\sqrt{1 - v^{2}/c^{2}}}.$$

For $v \\ll c$ the difference is

$$\\Delta t = t_\\parallel - t_\\perp \\approx \\frac{L v^{2}}{c^{3}},$$

of second order in $v/c$, and tiny: far less than a period of light.

> **Watch out.** The first-order effects cancel on the round trip; what is left is $Lv^{2}/c^{3}$, with no factor 2.`,
    `在相对论之前，人们认为光相对于**以太**以 $c$ 传播，而地球以某个速度 $v$（公转约 $30\\ \\mathrm{km/s}$）在以太中运动。按伽利略的方式相加速度，在沿运动方向、长 $L$ 的臂中，光去时速度为 $c - v$，回来时为 $c + v$，用时

$$t_\\parallel = \\frac{L}{c - v} + \\frac{L}{c + v} = \\frac{2L/c}{1 - v^{2}/c^{2}},$$

而在垂直于运动的臂中，往返速度都是 $\\sqrt{c^{2} - v^{2}}$：

$$t_\\perp = \\frac{2L/c}{\\sqrt{1 - v^{2}/c^{2}}}.$$

$v \\ll c$ 时两者之差为

$$\\Delta t = t_\\parallel - t_\\perp \\approx \\frac{L v^{2}}{c^{3}},$$

是 $v/c$ 的二阶量，非常小：远小于光的一个周期。

> **注意。** 一阶效应在往返中抵消；剩下的是 $Lv^{2}/c^{3}$，没有因子 2。`,
  ),
  armCases,
  ([L, vk]) => {
    const v = vk * 1e3;
    const dt = (L * v * v) / C_LIGHT ** 3;
    return {
      prompt: t(
        `In the ether theory, an interferometer with two arms of $${qv(L, "m")}$ moves at $${qv(vk, "km/s")}$ through the ether, one arm along the motion and one across it. By how much would the round-trip times of light in the two arms differ?`,
        `按以太理论，一台两臂长均为 $${qv(L, "m")}$ 的干涉仪以 $${qv(vk, "km/s")}$ 在以太中运动，一臂沿运动方向，一臂与之垂直。光在两臂中往返的时间相差多少？`,
      ),
      answer: dt / 1e-15,
      unit: "fs",
      mistakes: [
        miss(
          (2 * dt) / 1e-15,
          "Expanding both times, the difference is Lv²/c³, not 2Lv²/c³.",
          "把两个时间展开，差是 Lv²/c³，不是 2Lv²/c³。",
        ),
        miss(
          (L * v) / C_LIGHT ** 2 / 1e-15,
          "The first-order terms cancel on a round trip; the effect is of order v²/c².",
          "一阶项在往返中抵消；效应是 v²/c² 量级。",
        ),
      ],
      reason: t(
        `$$\\Delta t \\approx \\frac{Lv^{2}}{c^{3}} = \\frac{${sh(L)} \\times (${sh(v)})^{2}}{(3 \\times 10^{8})^{3}} = ${qv(dt, "s")} = ${qv(dt / 1e-15, "fs")}.$$`,
        `$$\\Delta t \\approx \\frac{Lv^{2}}{c^{3}} = \\frac{${sh(L)} \\times (${sh(v)})^{2}}{(3 \\times 10^{8})^{3}} = ${qv(dt, "s")} = ${qv(dt / 1e-15, "fs")}.$$`,
      ),
      check: t(
        `It is a fraction $v^{2}/(2c^{2}) = ${sh((v * v) / (2 * C_LIGHT * C_LIGHT))}$ of the round trip $2L/c$. ✓`,
        `它是往返时间 $2L/c$ 的 $v^{2}/(2c^{2}) = ${sh((v * v) / (2 * C_LIGHT * C_LIGHT))}$ 倍。✓`,
      ),
    };
  },
);

/** fringeCases are an arm length in m, a wavelength in nm and a speed through the ether in km/s. */
const fringeCases = [
  [1.2, 590, 30],
  [11, 500, 30],
  [11, 590, 30],
  [2, 633, 30],
  [5, 633, 30],
  [11, 500, 10],
  [3, 550, 30],
  [22, 500, 30],
  [1, 633, 370],
  [8, 450, 30],
  [11, 500, 50],
  [0.5, 589, 100],
] as const;

const fringeKP = quantityKP(
  "the-expected-fringe-shift",
  t("The expected fringe shift", "预期的条纹移动"),
  t(
    `Michelson and Morley could not time light, but their interferometer compared the two arms to a fraction of a wavelength. A time difference $\\Delta t$ shifts the fringes by $c\\,\\Delta t/\\lambda$. Rotating the apparatus by $90^{\\circ}$ swaps the arms, reversing the difference, so the fringes should move by

$$\\Delta N = \\frac{2Lv^{2}}{\\lambda c^{2}}.$$

In 1887, with light paths of $11\\ \\mathrm{m}$ made by repeated reflection and $\\lambda \\approx 500\\ \\mathrm{nm}$, the orbital speed predicted $0.4$ fringe. They saw less than a hundredth, at every time of day and year. There is no ether wind: the speed of light is the same in every direction, the second postulate of relativity.

> **Watch out.** Rotation swaps the arms, doubling the shift; and $v^{2}/c^{2}$ is about $10^{-8}$ for the Earth's orbit.`,
    `迈克耳孙和莫雷无法给光计时，但他们的干涉仪能把两臂比较到波长的几分之一。时间差 $\\Delta t$ 使条纹移动 $c\\,\\Delta t/\\lambda$。把装置转 $90^{\\circ}$ 会交换两臂，使差值反号，所以条纹应移动

$$\\Delta N = \\frac{2Lv^{2}}{\\lambda c^{2}}.$$

1887 年，他们用多次反射得到 $11\\ \\mathrm{m}$ 的光程，$\\lambda \\approx 500\\ \\mathrm{nm}$，按地球公转速度预计移动 $0.4$ 条。他们看到的不到百分之一条，无论一天中何时、一年中何时。根本没有以太风：光速在每个方向都相同，这就是相对论的第二条假设。

> **注意。** 转动交换两臂，使移动量加倍；对地球公转，$v^{2}/c^{2}$ 约为 $10^{-8}$。`,
  ),
  fringeCases,
  ([L, lnm, vk]) => {
    const v = vk * 1e3;
    const N = (2 * L * v * v) / (lnm * 1e-9 * C_LIGHT * C_LIGHT);
    return {
      prompt: t(
        `A Michelson interferometer with arms of $${qv(L, "m")}$ uses light of $${qv(lnm, "nm")}$. If it moved through an ether at $${qv(vk, "km/s")}$, how many fringes would the pattern shift when the apparatus is rotated by $90^{\\circ}$?`,
        `一台臂长 $${qv(L, "m")}$ 的迈克耳孙干涉仪使用 $${qv(lnm, "nm")}$ 的光。若它以 $${qv(vk, "km/s")}$ 在以太中运动，把装置转动 $90^{\\circ}$ 时，条纹会移动多少条？`,
      ),
      answer: N,
      unit: "",
      mistakes: [
        miss(N / 2, "Rotating by 90° swaps the arms, so the shift is doubled: 2Lv²/(λc²).", "转动 90° 交换两臂，移动量加倍：2Lv²/(λc²)。"),
        miss((2 * L * v) / (lnm * 1e-9 * C_LIGHT), "The effect is of second order: v²/c², not v/c.", "效应是二阶的：v²/c²，不是 v/c。"),
      ],
      reason: t(
        `$$\\Delta N = \\frac{2Lv^{2}}{\\lambda c^{2}} = \\frac{2 \\times ${sh(L)} \\times (${sh(v)})^{2}}{${sh(lnm * 1e-9)} \\times (3 \\times 10^{8})^{2}} = ${sh(N)}.$$`,
        `$$\\Delta N = \\frac{2Lv^{2}}{\\lambda c^{2}} = \\frac{2 \\times ${sh(L)} \\times (${sh(v)})^{2}}{${sh(lnm * 1e-9)} \\times (3 \\times 10^{8})^{2}} = ${sh(N)}.$$`,
      ),
      check: t(
        "The shift grows with the arm length and the square of the speed: longer arms are what made the 1887 test decisive. ✓",
        "移动量随臂长和速度的平方增大：正是更长的臂使 1887 年的实验具有决定性。✓",
      ),
    };
  },
);

/** boundCases are an arm length in m, a wavelength in nm and the largest fringe shift that could have been missed. */
const boundCases = [
  [11, 500, 0.01],
  [11, 500, 0.005],
  [1.2, 590, 0.02],
  [1.2, 590, 0.05],
  [32, 570, 0.002],
  [5, 633, 0.001],
  [2, 633, 0.01],
  [11, 590, 0.02],
  [8, 450, 0.005],
  [20, 500, 0.001],
  [3, 550, 0.004],
  [11, 500, 0.002],
] as const;

const boundKP = quantityKP(
  "bounding-the-ether-wind",
  t("Bounding the ether wind", "给以太风定上限"),
  t(
    `A null result is still a measurement. If no shift larger than $\\Delta N_{\\max}$ could have escaped notice, then $2Lv^{2}/(\\lambda c^{2}) < \\Delta N_{\\max}$, so the speed through any ether is below

$$v_{\\max} = c\\sqrt{\\frac{\\lambda\\,\\Delta N_{\\max}}{2L}}.$$

Michelson and Morley's bound of about $\\tfrac{1}{100}$ fringe put the ether wind below a few kilometres per second, far less than the Earth's $30\\ \\mathrm{km/s}$ around the Sun. Later versions with lasers and cavities have pushed the bound on any anisotropy of $c$ down by many orders of magnitude.

> **Watch out.** The shift grows as $v^{2}$, so the bound on $v$ is a square root.`,
    `零结果也是一次测量。若大于 $\\Delta N_{\\max}$ 的移动都不会被漏看，则 $2Lv^{2}/(\\lambda c^{2}) < \\Delta N_{\\max}$，所以相对任何以太的速度都低于

$$v_{\\max} = c\\sqrt{\\frac{\\lambda\\,\\Delta N_{\\max}}{2L}}.$$

迈克耳孙和莫雷约 $\\tfrac{1}{100}$ 条的上限把以太风限制在每秒几千米以下，远小于地球绕太阳的 $30\\ \\mathrm{km/s}$。后来用激光和谐振腔做的实验把光速各向异性的上限又压低了许多个数量级。

> **注意。** 移动量按 $v^{2}$ 增长，所以 $v$ 的上限要开平方。`,
  ),
  boundCases,
  ([L, lnm, dN]) => {
    const v = C_LIGHT * Math.sqrt((lnm * 1e-9 * dN) / (2 * L));
    return {
      prompt: t(
        `An interferometer with arms of $${qv(L, "m")}$ and light of $${qv(lnm, "nm")}$ shows no fringe shift larger than $${sh(dN)}$ fringe when rotated by $90^{\\circ}$. What is the largest ether speed this allows?`,
        `一台臂长 $${qv(L, "m")}$、使用 $${qv(lnm, "nm")}$ 光的干涉仪转动 $90^{\\circ}$ 时，条纹移动不超过 $${sh(dN)}$ 条。这允许的最大以太速度是多少？`,
      ),
      answer: v / 1e3,
      unit: "km/s",
      mistakes: [
        miss(
          (C_LIGHT * Math.sqrt((lnm * 1e-9 * dN) / L)) / 1e3,
          "The shift is 2Lv²/(λc²); keep the 2.",
          "移动量是 2Lv²/(λc²)；不要漏掉 2。",
        ),
        miss(
          (C_LIGHT * ((lnm * 1e-9 * dN) / (2 * L))) / 1e3,
          "The shift grows as v²: take the square root.",
          "移动量按 v² 增长：要开平方。",
        ),
      ],
      reason: t(
        `$$v_{\\max} = c\\sqrt{\\frac{\\lambda\\,\\Delta N_{\\max}}{2L}} = 3 \\times 10^{8} \\times \\sqrt{\\frac{${sh(lnm * 1e-9)} \\times ${sh(dN)}}{2 \\times ${sh(L)}}} = ${qv(v / 1e3, "km/s")}.$$`,
        `$$v_{\\max} = c\\sqrt{\\frac{\\lambda\\,\\Delta N_{\\max}}{2L}} = 3 \\times 10^{8} \\times \\sqrt{\\frac{${sh(lnm * 1e-9)} \\times ${sh(dN)}}{2 \\times ${sh(L)}}} = ${qv(v / 1e3, "km/s")}.$$`,
      ),
      check: t(
        `${v / 1e3 < 30 ? "It is below the Earth's 30 km/s, so the ether wind is ruled out." : "It is above the Earth's 30 km/s, so this test alone could not rule out the ether wind."} ✓`,
        `${v / 1e3 < 30 ? "它低于地球的 30 km/s，所以以太风被排除了。" : "它高于地球的 30 km/s，所以单凭这次实验不能排除以太风。"}✓`,
      ),
    };
  },
);

export const theMichelsonMorleyExperiment: TopicDef = {
  id: "the-michelson-morley-experiment",
  title: t("The Michelson–Morley Experiment", "迈克耳孙–莫雷实验"),
  summary: t(
    "Compute what an ether wind would have done to an interferometer, the time difference Lv²/c³ and the fringe shift 2Lv²/(λc²), and the bound a null result sets.",
    "计算以太风会对干涉仪产生的影响：时间差 Lv²/c³ 和条纹移动 2Lv²/(λc²)，以及零结果给出的上限。",
  ),
  strand: "modern",
  prerequisites: ["postulates-of-special-relativity"],
  encompasses: [],
  intro: t(
    "If light were a wave in an ether, the Earth's motion through it should make light slower one way than another. In 1887 Michelson and Morley built an interferometer sensitive enough to see the effect, and found nothing. Their null result is the experimental root of the constancy of the speed of light.",
    "如果光是以太中的波，地球在以太中的运动就应使光在某个方向上比另一方向慢。1887 年，迈克耳孙和莫雷造了一台灵敏到足以看到这种效应的干涉仪，却什么也没发现。他们的零结果是光速不变的实验根源。",
  ),
  knowledgePoints: [delayKP, fringeKP, boundKP],
};

// Wave packets and group velocity

/** phaseCases are a particle's names, its mass in kg and its speed as a fraction of c. */
const phaseCases = [
  ["An electron", "电子", M_E, 0.01],
  ["An electron", "电子", M_E, 0.1],
  ["An electron", "电子", M_E, 0.5],
  ["An electron", "电子", M_E, 0.9],
  ["A proton", "质子", M_P, 0.02],
  ["A proton", "质子", M_P, 0.3],
  ["A neutron", "中子", 1.675e-27, 0.001],
  ["A neutron", "中子", 1.675e-27, 0.05],
  ["An electron", "电子", M_E, 0.25],
  ["An electron", "电子", M_E, 0.004],
  ["A proton", "质子", M_P, 0.6],
  ["An electron", "电子", M_E, 0.75],
] as const;

const phaseKP = quantityKP(
  "phase-velocity-of-a-matter-wave",
  t("Phase velocity of a matter wave", "物质波的相速度"),
  t(
    `A wave $\\cos(kx - \\omega t)$ has crests moving at the **phase velocity** $v_p = \\omega/k$. For a matter wave, $E = \\hbar\\omega$ and $p = \\hbar k$, so with the full relativistic energy $E = \\gamma mc^{2}$ and $p = \\gamma mv$,

$$v_p = \\frac{E}{p} = \\frac{c^{2}}{v}.$$

This is faster than light for any particle. No contradiction: a single infinite wave carries no information. A particle is a **wave packet**, a bundle of waves with nearby $k$, and the packet moves at the **group velocity**

$$v_g = \\frac{d\\omega}{dk} = \\frac{dE}{dp} = v,$$

the particle's own speed. Note $v_p v_g = c^{2}$.

> **Watch out.** With the kinetic energy $\\tfrac12 mv^{2}$ instead you would get $v/2$; the phase velocity depends on where the zero of energy is, the group velocity does not.`,
    `波 $\\cos(kx - \\omega t)$ 的波峰以**相速度** $v_p = \\omega/k$ 移动。对物质波，$E = \\hbar\\omega$，$p = \\hbar k$，用完整的相对论能量 $E = \\gamma mc^{2}$ 和 $p = \\gamma mv$，

$$v_p = \\frac{E}{p} = \\frac{c^{2}}{v}.$$

对任何粒子它都超过光速。这并不矛盾：单个无限长的波不携带信息。粒子是一个**波包**，由 $k$ 相近的波叠加而成，波包以**群速度**运动：

$$v_g = \\frac{d\\omega}{dk} = \\frac{dE}{dp} = v,$$

也就是粒子自身的速率。注意 $v_p v_g = c^{2}$。

> **注意。** 若改用动能 $\\tfrac12 mv^{2}$，会得到 $v/2$；相速度取决于能量零点的选取，群速度则不然。`,
  ),
  phaseCases,
  ([en, zh, , b]) => {
    const v = b * C_LIGHT;
    const vp = (C_LIGHT * C_LIGHT) / v;
    return {
      prompt: t(
        `${en} moves at $${qv(v, "m/s")}$. What is the phase velocity of its de Broglie wave?`,
        `${zh}以 $${qv(v, "m/s")}$ 运动。它的德布罗意波的相速度是多少？`,
      ),
      answer: vp,
      unit: "m/s",
      mistakes: [
        miss(
          v,
          "That is the group velocity, the speed of the packet; the crests move at c²/v.",
          "这是群速度，即波包的速率；波峰以 c²/v 移动。",
        ),
        miss(
          v / 2,
          "Using E = ½mv² gives v/2; with the full energy γmc² the phase velocity is c²/v.",
          "用 E = ½mv² 会得到 v/2；用完整能量 γmc²，相速度是 c²/v。",
        ),
      ],
      reason: t(
        `$$v_p = \\frac{E}{p} = \\frac{c^{2}}{v} = \\frac{(3 \\times 10^{8})^{2}}{${sh(v)}} = ${qv(vp, "m/s")}.$$`,
        `$$v_p = \\frac{E}{p} = \\frac{c^{2}}{v} = \\frac{(3 \\times 10^{8})^{2}}{${sh(v)}} = ${qv(vp, "m/s")}.$$`,
      ),
      check: t(`$v_p v_g = ${sh(vp)} \\times ${sh(v)} = c^{2}$. ✓`, `$v_p v_g = ${sh(vp)} \\times ${sh(v)} = c^{2}$。✓`),
    };
  },
);

/** groupCases are a kind of wave in both languages, the power n in ω ∝ kⁿ, and a phase velocity in m/s. */
const groupCases = [
  ["deep-water waves", "深水波", 0.5, 12],
  ["deep-water waves", "深水波", 0.5, 1.6],
  ["deep-water waves", "深水波", 0.5, 25],
  ["capillary ripples on water", "水面上的毛细波", 1.5, 0.3],
  ["capillary ripples on water", "水面上的毛细波", 1.5, 0.5],
  ["capillary ripples on water", "水面上的毛细波", 1.5, 0.8],
  ["the matter wave of a slow free particle, ω = ħk²/2m", "慢速自由粒子的物质波，ω = ħk²/2m", 2, 400],
  ["the matter wave of a slow free particle, ω = ħk²/2m", "慢速自由粒子的物质波，ω = ħk²/2m", 2, 1.5e5],
  ["bending waves on a thin plate", "薄板上的弯曲波", 2, 60],
  ["bending waves on a thin plate", "薄板上的弯曲波", 2, 150],
  ["sound in air", "空气中的声波", 1, 343],
  ["light in a vacuum", "真空中的光", 1, 3e8],
] as const;

const groupKP = quantityKP(
  "group-velocity-from-dispersion",
  t("Group velocity from the dispersion relation", "由色散关系求群速度"),
  t(
    `How $\\omega$ depends on $k$, the **dispersion relation**, fixes both velocities: $v_p = \\omega/k$ and $v_g = d\\omega/dk$. If $\\omega \\propto k^{n}$, then $d\\omega/dk = n\\,\\omega/k$, so

$$v_g = n\\,v_p.$$

- Light in a vacuum and sound in air, $\\omega = vk$: $n = 1$, no dispersion, and packets keep their shape.
- Deep-water waves, $\\omega = \\sqrt{gk}$: $n = \\tfrac12$, so the groups move at half the speed of the crests, which run forward through the group and die out at its front.
- Capillary ripples, $\\omega \\propto k^{3/2}$: $n = \\tfrac32$.
- A slow free particle, $\\omega = \\hbar k^{2}/(2m)$, and bending waves on a plate: $n = 2$, so the packet moves at twice the phase velocity.

> **Watch out.** Energy and signals travel at $v_g$, not $v_p$; and $v_g$ is $n$ times $v_p$, not $v_p/n$.`,
    `$\\omega$ 与 $k$ 的关系，即**色散关系**，同时决定两种速度：$v_p = \\omega/k$，$v_g = d\\omega/dk$。若 $\\omega \\propto k^{n}$，则 $d\\omega/dk = n\\,\\omega/k$，所以

$$v_g = n\\,v_p.$$

- 真空中的光和空气中的声波，$\\omega = vk$：$n = 1$，没有色散，波包保持形状。
- 深水波，$\\omega = \\sqrt{gk}$：$n = \\tfrac12$，波群以波峰速度的一半运动，波峰从波群中向前穿过并在其前端消失。
- 毛细波，$\\omega \\propto k^{3/2}$：$n = \\tfrac32$。
- 慢速自由粒子 $\\omega = \\hbar k^{2}/(2m)$ 和薄板上的弯曲波：$n = 2$，波包以相速度的两倍运动。

> **注意。** 能量和信号以 $v_g$ 而不是 $v_p$ 传播；$v_g$ 是 $v_p$ 的 $n$ 倍，不是 $v_p/n$。`,
  ),
  groupCases,
  ([en, zh, n, vp]) => {
    const vg = n * vp;
    return {
      prompt: t(
        `For ${en}, $\\omega \\propto k^{${n === 0.5 ? "1/2" : n === 1.5 ? "3/2" : n}}$. A wave of a certain wavelength has phase velocity $${qv(vp, "m/s")}$. At what speed does a group of such waves travel?`,
        `对${zh}，$\\omega \\propto k^{${n === 0.5 ? "1/2" : n === 1.5 ? "3/2" : n}}$。某一波长的波的相速度为 $${qv(vp, "m/s")}$。由这样的波组成的波群以多大速度传播？`,
      ),
      answer: vg,
      unit: "m/s",
      mistakes: [
        miss(
          vp,
          "The group moves at dω/dk, not ω/k; they are equal only without dispersion.",
          "波群以 dω/dk 而不是 ω/k 运动；只有无色散时两者才相等。",
        ),
        miss(vp / n, "dω/dk = n ω/k, so multiply by n.", "dω/dk = n ω/k，所以要乘以 n。"),
      ],
      reason: t(
        `With $\\omega \\propto k^{n}$, $v_g = d\\omega/dk = n\\,\\omega/k = n\\,v_p = ${sh(n)} \\times ${sh(vp)} = ${qv(vg, "m/s")}$.`,
        `由 $\\omega \\propto k^{n}$，$v_g = d\\omega/dk = n\\,\\omega/k = n\\,v_p = ${sh(n)} \\times ${sh(vp)} = ${qv(vg, "m/s")}$。`,
      ),
      check: t(
        `${n < 1 ? "The group is slower than the crests, as for ocean swell." : n > 1 ? "The group outruns the crests." : "Without dispersion the two speeds agree."} ✓`,
        `${n < 1 ? "波群比波峰慢，正如海上的涌浪。" : n > 1 ? "波群跑得比波峰快。" : "没有色散时两种速度相同。"}✓`,
      ),
    };
  },
);

/** spreadCases are a particle's names, its mass in kg, the initial width in m, and the unit and scale of the answer. */
const spreadCases = [
  ["an electron", "电子", M_E, 1e-10, "fs", 1e-15],
  ["an electron", "电子", M_E, 1e-9, "fs", 1e-15],
  ["an electron", "电子", M_E, 1e-8, "ps", 1e-12],
  ["an electron", "电子", M_E, 1e-6, "ns", 1e-9],
  ["an electron", "电子", M_E, 5e-10, "fs", 1e-15],
  ["a proton", "质子", M_P, 1e-10, "fs", 1e-15],
  ["a proton", "质子", M_P, 1e-9, "ps", 1e-12],
  ["a proton", "质子", M_P, 1e-6, "µs", 1e-6],
  ["a dust grain of 10⁻¹⁵ kg", "10⁻¹⁵ kg 的尘埃颗粒", 1e-15, 1e-6, "s", 1],
  ["a dust grain of 10⁻¹⁵ kg", "10⁻¹⁵ kg 的尘埃颗粒", 1e-15, 1e-9, "s", 1],
  ["an electron", "电子", M_E, 2e-9, "ps", 1e-12],
  ["a proton", "质子", M_P, 1e-12, "fs", 1e-15],
] as const;

const spreadKP = quantityKP(
  "spreading-of-a-gaussian-wave-packet",
  t("A spreading wave packet", "波包的扩散"),
  t(
    `A free particle's packet is made of waves with different $k$, which travel at different speeds, so it spreads. A Gaussian packet of initial width $\\sigma_0$ grows as

$$\\sigma(t) = \\sigma_0\\sqrt{1 + \\left(\\frac{\\hbar t}{2m\\sigma_0^{2}}\\right)^{2}}.$$

This follows from the uncertainty principle: confining the particle to $\\sigma_0$ gives a momentum spread $\\hbar/(2\\sigma_0)$, and hence a spread of speeds $\\hbar/(2m\\sigma_0)$. The width doubles when $\\hbar t/(2m\\sigma_0^{2}) = \\sqrt3$:

$$t_2 = \\frac{2\\sqrt3\\,m\\sigma_0^{2}}{\\hbar}.$$

An electron localized to an atom spreads in a fraction of a femtosecond; a dust grain keeps its place for longer than the age of the universe. The narrower the packet, the faster it spreads.

> **Watch out.** The time grows as $\\sigma_0^{2}$; and the width doubles at $\\sqrt3$, not at 1, inside the square root.`,
    `自由粒子的波包由不同 $k$ 的波组成，它们传播速度不同，所以波包会扩散。初始宽度为 $\\sigma_0$ 的高斯波包按下式变宽：

$$\\sigma(t) = \\sigma_0\\sqrt{1 + \\left(\\frac{\\hbar t}{2m\\sigma_0^{2}}\\right)^{2}}.$$

这源于不确定性原理：把粒子限制在 $\\sigma_0$ 内会给出动量分散 $\\hbar/(2\\sigma_0)$，从而有速度分散 $\\hbar/(2m\\sigma_0)$。当 $\\hbar t/(2m\\sigma_0^{2}) = \\sqrt3$ 时宽度加倍：

$$t_2 = \\frac{2\\sqrt3\\,m\\sigma_0^{2}}{\\hbar}.$$

局限在一个原子内的电子在不到一飞秒内就会扩散开；尘埃颗粒保持位置的时间比宇宙年龄还长。波包越窄，扩散越快。

> **注意。** 时间按 $\\sigma_0^{2}$ 增长；宽度加倍时根号内的那一项是 $\\sqrt3$，不是 1。`,
  ),
  spreadCases,
  ([en, zh, m, s0, unit, scale]) => {
    const t2 = (2 * Math.sqrt(3) * m * s0 * s0) / HBAR;
    return {
      prompt: t(
        `A Gaussian wave packet of ${en} has initial width $\\sigma_0 = ${qv(s0, "m")}$. How long does it take for its width to double?`,
        `${zh}的高斯波包初始宽度为 $\\sigma_0 = ${qv(s0, "m")}$。它的宽度加倍需要多长时间？`,
      ),
      answer: t2 / scale,
      unit,
      mistakes: [
        miss((2 * m * s0 * s0) / HBAR / scale, "The width doubles when ħt/(2mσ₀²) = √3, not 1.", "宽度加倍时 ħt/(2mσ₀²) = √3，不是 1。"),
        miss((2 * Math.sqrt(3) * m * s0) / HBAR / scale, "The spreading time grows as σ₀², not σ₀.", "扩散时间按 σ₀² 增长，不是 σ₀。"),
      ],
      reason: t(
        `$$t_2 = \\frac{2\\sqrt3\\,m\\sigma_0^{2}}{\\hbar} = \\frac{3.46 \\times ${sh(m)} \\times (${sh(s0)})^{2}}{1.055 \\times 10^{-34}} = ${qv(t2, "s")} = ${qv(t2 / scale, unit)}.$$`,
        `$$t_2 = \\frac{2\\sqrt3\\,m\\sigma_0^{2}}{\\hbar} = \\frac{3.46 \\times ${sh(m)} \\times (${sh(s0)})^{2}}{1.055 \\times 10^{-34}} = ${qv(t2, "s")} = ${qv(t2 / scale, unit)}.$$`,
      ),
      check: t(`Then $\\sqrt{1 + 3} = 2$, so the width is $2\\sigma_0$. ✓`, `这时 $\\sqrt{1 + 3} = 2$，宽度为 $2\\sigma_0$。✓`),
    };
  },
);

export const wavePacketsAndGroupVelocity: TopicDef = {
  id: "wave-packets-and-group-velocity",
  title: t("Wave Packets and Group Velocity", "波包与群速度"),
  summary: t(
    "Find the phase velocity c²/v of a matter wave, the group velocity n v_p for ω ∝ kⁿ, and the time 2√3 mσ₀²/ħ for a Gaussian packet to double in width.",
    "求物质波的相速度 c²/v、ω ∝ kⁿ 时的群速度 n v_p，以及高斯波包宽度加倍的时间 2√3 mσ₀²/ħ。",
  ),
  strand: "modern",
  prerequisites: ["heisenberg-uncertainty-principle", "relativistic-momentum-and-energy"],
  encompasses: [],
  intro: t(
    "The crests of an electron's de Broglie wave run faster than light, yet the electron does not. A particle is a packet of waves; the packet travels at the group velocity, which is the particle's own speed, and it spreads because its waves travel at different speeds.",
    "电子的德布罗意波的波峰跑得比光还快，电子本身却不然。粒子是一个波包；波包以群速度运动，那正是粒子自身的速率，而由于其中的波传播速度不同，波包会扩散。",
  ),
  knowledgePoints: [phaseKP, groupKP, spreadKP],
};

// Reflection at potential steps

/** upCases are an electron's energy and the height of a step up, both in eV. */
const upCases = [
  [10, 5],
  [10, 8],
  [20, 15],
  [5, 4],
  [8, 2],
  [12, 9],
  [3, 2.5],
  [100, 50],
  [6, 5.5],
  [15, 10],
  [50, 45],
  [4, 1],
] as const;

const stepUpKP = quantityKP(
  "electrons-reflected-at-a-step-up",
  t("Reflection at a step up", "向上台阶的反射"),
  t(
    `A particle of energy $E$ meets a step where the potential rises from $0$ to $V_0 < E$. Classically it slows down and always goes on. In quantum mechanics the wave number changes from $k_1 = \\sqrt{2mE}/\\hbar$ to $k_2 = \\sqrt{2m(E - V_0)}/\\hbar$, and matching $\\psi$ and $\\psi'$ at the step leaves a reflected wave. The fraction reflected is

$$R = \\left(\\frac{k_1 - k_2}{k_1 + k_2}\\right)^{2}, \\qquad T = 1 - R = \\frac{4k_1k_2}{(k_1 + k_2)^{2}}.$$

Since $k_2/k_1 = \\sqrt{(E - V_0)/E}$, only the ratio of energies matters, not the mass. $R$ is small when $E \\gg V_0$ and approaches one as $E$ falls to $V_0$.

> **Watch out.** Square the amplitude ratio to get the probability, and use wave numbers, which go as the square roots of the kinetic energies.`,
    `能量为 $E$ 的粒子遇到一个台阶，势能从 $0$ 升到 $V_0 < E$。按经典力学它只是减速，总会继续前进。在量子力学中，波数从 $k_1 = \\sqrt{2mE}/\\hbar$ 变为 $k_2 = \\sqrt{2m(E - V_0)}/\\hbar$，在台阶处衔接 $\\psi$ 和 $\\psi'$ 会留下一个反射波。反射的比例为

$$R = \\left(\\frac{k_1 - k_2}{k_1 + k_2}\\right)^{2}, \\qquad T = 1 - R = \\frac{4k_1k_2}{(k_1 + k_2)^{2}}.$$

由于 $k_2/k_1 = \\sqrt{(E - V_0)/E}$，只有能量之比要紧，与质量无关。$E \\gg V_0$ 时 $R$ 很小，$E$ 降到 $V_0$ 时 $R$ 趋于一。

> **注意。** 振幅比要平方才是概率；要用波数，它们按动能的平方根变化。`,
  ),
  upCases,
  ([E, V]) => {
    const r = Math.sqrt((E - V) / E);
    const amp = (1 - r) / (1 + r);
    const R = 100 * amp * amp;
    return {
      prompt: t(
        `An electron of $${qv(E, "eV")}$ meets a potential step $${qv(V, "eV")}$ high. What percentage of electrons are reflected?`,
        `能量为 $${qv(E, "eV")}$ 的电子遇到高 $${qv(V, "eV")}$ 的势台阶。有百分之几的电子被反射？`,
      ),
      answer: R,
      unit: "%",
      mistakes: [
        miss(100 * amp, "That is the amplitude ratio; square it for the probability.", "这是振幅之比；平方才是概率。"),
        miss(
          100 * (V / (2 * E - V)) ** 2,
          "Use the wave numbers, which go as √E, not the energies themselves.",
          "要用按 √E 变化的波数，而不是能量本身。",
        ),
      ],
      reason: t(
        `$k_2/k_1 = \\sqrt{(E - V_0)/E} = \\sqrt{${sh(E - V)}/${sh(E)}} = ${sh(r, 4)}$, so
$$R = \\left(\\frac{1 - ${sh(r, 4)}}{1 + ${sh(r, 4)}}\\right)^{2} = ${sh(R)}\\%.$$`,
        `$k_2/k_1 = \\sqrt{(E - V_0)/E} = \\sqrt{${sh(E - V)}/${sh(E)}} = ${sh(r, 4)}$，所以
$$R = \\left(\\frac{1 - ${sh(r, 4)}}{1 + ${sh(r, 4)}}\\right)^{2} = ${sh(R)}\\%.$$`,
      ),
      check: t(
        `$T = 4k_1k_2/(k_1 + k_2)^{2} = ${sh(100 - R)}\\%$, and $R + T = 100\\%$. ✓`,
        `$T = 4k_1k_2/(k_1 + k_2)^{2} = ${sh(100 - R)}\\%$，$R + T = 100\\%$。✓`,
      ),
    };
  },
);

/** downCases are an electron's energy and the depth of a step down, both in eV. */
const downCases = [
  [1, 10],
  [2, 10],
  [5, 20],
  [0.5, 4],
  [3, 3],
  [10, 30],
  [1, 1],
  [4, 60],
  [2, 50],
  [0.2, 5],
  [6, 10],
  [8, 100],
] as const;

const stepDownKP = quantityKP(
  "electrons-passing-a-step-down",
  t("Reflection at a step down", "向下台阶的反射"),
  t(
    `Now let the potential **drop** by $V_0$. Classically the particle simply speeds up and goes on. The wave, however, cannot tell up from down: the same matching conditions give

$$T = \\frac{4k_1k_2}{(k_1 + k_2)^{2}}, \\qquad k_1 = \\frac{\\sqrt{2mE}}{\\hbar}, \\quad k_2 = \\frac{\\sqrt{2m(E + V_0)}}{\\hbar},$$

and the rest is reflected. A slow particle meeting a deep drop is mostly turned back. This is why slow neutrons are reflected from the attractive potential well of a nucleus, and why electrons entering a metal, where their potential energy falls, are partly reflected at its surface.

> **Watch out.** Classically nothing is reflected at a drop; quantum mechanically $T$ depends only on $k_2/k_1$, the same as for a step up with the energies swapped.`,
    `现在让势能**下降** $V_0$。按经典力学，粒子只是加速并继续前进。但波分不出上下：同样的衔接条件给出

$$T = \\frac{4k_1k_2}{(k_1 + k_2)^{2}}, \\qquad k_1 = \\frac{\\sqrt{2mE}}{\\hbar}, \\quad k_2 = \\frac{\\sqrt{2m(E + V_0)}}{\\hbar},$$

其余部分被反射。遇到深台阶的慢粒子大多被弹回。这就是慢中子会被原子核的吸引势阱反射、电子进入金属（势能降低）时会在表面部分反射的原因。

> **注意。** 按经典力学，下降台阶处没有任何反射；按量子力学，$T$ 只取决于 $k_2/k_1$，与交换能量后的向上台阶相同。`,
  ),
  downCases,
  ([E, V]) => {
    const r = Math.sqrt((E + V) / E);
    const T = (100 * 4 * r) / (1 + r) ** 2;
    return {
      prompt: t(
        `An electron of kinetic energy $${qv(E, "eV")}$ reaches a step where its potential energy drops by $${qv(V, "eV")}$. What percentage of electrons pass the step?`,
        `动能为 $${qv(E, "eV")}$ 的电子到达一个台阶，在那里它的势能下降 $${qv(V, "eV")}$。有百分之几的电子通过台阶？`,
      ),
      answer: T,
      unit: "%",
      mistakes: [
        miss(
          100,
          "Classically all pass; a wave is partly reflected at any sudden change, up or down.",
          "按经典力学全部通过；但波在任何突变处都会部分反射，无论向上还是向下。",
        ),
        miss(100 - T, "That is the reflected fraction R; the transmitted one is 1 − R.", "这是反射比例 R；透射比例是 1 − R。"),
      ],
      reason: t(
        `$k_2/k_1 = \\sqrt{(E + V_0)/E} = \\sqrt{${sh(E + V)}/${sh(E)}} = ${sh(r, 4)}$, so
$$T = \\frac{4(k_2/k_1)}{(1 + k_2/k_1)^{2}} = \\frac{4 \\times ${sh(r, 4)}}{(${sh(1 + r, 4)})^{2}} = ${sh(T)}\\%.$$`,
        `$k_2/k_1 = \\sqrt{(E + V_0)/E} = \\sqrt{${sh(E + V)}/${sh(E)}} = ${sh(r, 4)}$，所以
$$T = \\frac{4(k_2/k_1)}{(1 + k_2/k_1)^{2}} = \\frac{4 \\times ${sh(r, 4)}}{(${sh(1 + r, 4)})^{2}} = ${sh(T)}\\%.$$`,
      ),
      check: t(
        `$R = ((k_2 - k_1)/(k_2 + k_1))^{2} = ${sh(100 - T)}\\%$, and the two add to 100%. ✓`,
        `$R = ((k_2 - k_1)/(k_2 + k_1))^{2} = ${sh(100 - T)}\\%$，两者之和为 100%。✓`,
      ),
    };
  },
);

/** beyondCases are an electron's energy and the height of a step up, both in eV. */
const beyondCases = [
  [10, 5],
  [20, 10],
  [5, 4],
  [100, 75],
  [8, 6],
  [50, 49],
  [3, 1],
  [12, 3],
  [30, 20],
  [2, 1.5],
  [40, 24],
  [9, 8],
] as const;

const beyondKP = quantityKP(
  "wavelength-beyond-a-step",
  t("The wavelength beyond the step", "台阶之后的波长"),
  t(
    `On each side of a step the wave is a free wave whose de Broglie wavelength is set by the **kinetic** energy there:

$$\\lambda_1 = \\frac{h}{\\sqrt{2mE}}, \\qquad \\lambda_2 = \\frac{h}{\\sqrt{2m(E - V_0)}}.$$

Past a step up the particle is slower and its wavelength longer, just as light's wavelength changes when it enters glass; the reflection at a step is the matter-wave version of the partial reflection of light at a boundary. For an electron, $\\lambda = 1.226\\ \\mathrm{nm}/\\sqrt{K/\\mathrm{eV}}$.

> **Watch out.** Use the kinetic energy $E - V_0$ beyond the step, not the total energy $E$.`,
    `台阶两侧的波都是自由波，其德布罗意波长由当地的**动能**决定：

$$\\lambda_1 = \\frac{h}{\\sqrt{2mE}}, \\qquad \\lambda_2 = \\frac{h}{\\sqrt{2m(E - V_0)}}.$$

越过向上台阶后，粒子变慢，波长变长，就像光进入玻璃时波长改变一样；台阶处的反射就是光在界面处部分反射的物质波版本。对电子，$\\lambda = 1.226\\ \\mathrm{nm}/\\sqrt{K/\\mathrm{eV}}$。

> **注意。** 台阶之后要用动能 $E - V_0$，而不是总能量 $E$。`,
  ),
  beyondCases,
  ([E, V]) => {
    const lam = (H_PLANCK / Math.sqrt(2 * M_E * (E - V) * E_CHARGE)) * 1e9;
    return {
      prompt: t(
        `An electron of $${qv(E, "eV")}$ passes a potential step $${qv(V, "eV")}$ high. What is its de Broglie wavelength beyond the step?`,
        `能量为 $${qv(E, "eV")}$ 的电子越过高 $${qv(V, "eV")}$ 的势台阶。它在台阶之后的德布罗意波长是多少？`,
      ),
      answer: lam,
      unit: "nm",
      mistakes: [
        miss(
          (H_PLANCK / Math.sqrt(2 * M_E * E * E_CHARGE)) * 1e9,
          "That is the wavelength before the step; beyond it the kinetic energy is E − V₀.",
          "这是台阶之前的波长；台阶之后的动能是 E − V₀。",
        ),
        miss(
          (H_PLANCK / Math.sqrt(2 * M_E * (E + V) * E_CHARGE)) * 1e9,
          "Climbing the step costs kinetic energy: use E − V₀.",
          "爬上台阶要消耗动能：用 E − V₀。",
        ),
      ],
      reason: t(
        `The kinetic energy beyond the step is $${qv(E - V, "eV")}$, so
$$\\lambda_2 = \\frac{h}{\\sqrt{2m(E - V_0)}} = \\frac{1.226\\ \\mathrm{nm}}{\\sqrt{${sh(E - V)}}} = ${qv(lam, "nm")}.$$`,
        `台阶之后的动能为 $${qv(E - V, "eV")}$，所以
$$\\lambda_2 = \\frac{h}{\\sqrt{2m(E - V_0)}} = \\frac{1.226\\ \\mathrm{nm}}{\\sqrt{${sh(E - V)}}} = ${qv(lam, "nm")}.$$`,
      ),
      check: t(
        `It is longer than the $${qv((H_PLANCK / Math.sqrt(2 * M_E * E * E_CHARGE)) * 1e9, "nm")}$ before the step, as a slower particle should have. ✓`,
        `它比台阶之前的 $${qv((H_PLANCK / Math.sqrt(2 * M_E * E * E_CHARGE)) * 1e9, "nm")}$ 长，正如更慢的粒子应有的那样。✓`,
      ),
    };
  },
);

export const reflectionAtPotentialSteps: TopicDef = {
  id: "reflection-at-potential-steps",
  title: t("Reflection at Potential Steps", "势台阶处的反射"),
  summary: t(
    "Find the fraction of particles reflected at a step up, ((k₁ − k₂)/(k₁ + k₂))², the fraction passing a step down, 4k₁k₂/(k₁ + k₂)², and the wavelength beyond a step.",
    "求向上台阶处反射的比例 ((k₁ − k₂)/(k₁ + k₂))²、通过向下台阶的比例 4k₁k₂/(k₁ + k₂)²，以及台阶之后的波长。",
  ),
  strand: "modern",
  prerequisites: ["finite-well-and-tunnelling"],
  encompasses: [],
  intro: t(
    "A ball rolling over a low step always gets across, and one rolling off a ledge always falls. A quantum particle does neither for certain: like light at the surface of glass, its wave is partly reflected wherever the potential changes suddenly, upwards or downwards.",
    "滚过低台阶的球总能过去，滚下台沿的球总会掉下去。量子粒子两者都不一定：就像光在玻璃表面一样，只要势能突然变化，无论向上还是向下，它的波都会部分反射。",
  ),
  knowledgePoints: [stepUpKP, stepDownKP, beyondKP],
};

// Heat capacity of solids

/** elements are elements' names in both languages and molar masses in g/mol. */
const elements = [
  ["aluminium", "铝", 26.98],
  ["copper", "铜", 63.55],
  ["iron", "铁", 55.85],
  ["lead", "铅", 207.2],
  ["silver", "银", 107.87],
  ["gold", "金", 196.97],
  ["zinc", "锌", 65.38],
  ["nickel", "镍", 58.69],
  ["tin", "锡", 118.71],
  ["platinum", "铂", 195.08],
  ["tungsten", "钨", 183.84],
  ["magnesium", "镁", 24.31],
] as const;

const dulongKP = quantityKP(
  "the-law-of-dulong-and-petit",
  t("The law of Dulong and Petit", "杜隆–珀蒂定律"),
  t(
    `Each atom of a solid vibrates about its place in three directions. Each direction is an oscillator with two quadratic terms in its energy, kinetic and potential, so by equipartition it holds $k_BT$, and each atom $3k_BT$. One mole then has $U = 3RT$ and molar heat capacity

$$C = 3R \\approx 24.9\\ \\mathrm{J/(mol\\,K)},$$

the **law of Dulong and Petit** (1819). Per kilogram, $c = 3R/M$ with $M$ in kg/mol: heavy atoms give small specific heats, which is why lead warms up so easily. It holds well for most metals at room temperature.

> **Watch out.** Convert the molar mass to kg/mol before dividing; and $3R$ per mole, not $R$ or $\\tfrac32 R$, because both kinetic and potential energy count.`,
    `固体中的每个原子都在平衡位置附近沿三个方向振动。每个方向是一个振子，能量中有动能和势能两个平方项，所以由能均分定理它具有 $k_BT$，每个原子具有 $3k_BT$。于是一摩尔的 $U = 3RT$，摩尔热容为

$$C = 3R \\approx 24.9\\ \\mathrm{J/(mol\\,K)},$$

这就是**杜隆–珀蒂定律**（1819）。按每千克计，$c = 3R/M$，$M$ 以 kg/mol 计：原子越重，比热容越小，这就是铅很容易变热的原因。室温下它对大多数金属都很好地成立。

> **注意。** 先把摩尔质量换成 kg/mol 再相除；每摩尔是 $3R$，不是 $R$ 或 $\\tfrac32 R$，因为动能和势能都要计入。`,
  ),
  elements,
  ([en, zh, M]) => {
    const c = (3 * R_GAS) / (M * 1e-3);
    return {
      prompt: t(
        `The molar mass of ${en} is $${qv(M, "g/mol")}$. Estimate its specific heat capacity from the law of Dulong and Petit.`,
        `${zh}的摩尔质量为 $${qv(M, "g/mol")}$。用杜隆–珀蒂定律估算它的比热容。`,
      ),
      answer: c,
      unit: "J/(kg·K)",
      mistakes: [
        miss((3 * R_GAS) / M, "Convert the molar mass to kg/mol before dividing.", "相除之前要把摩尔质量换成 kg/mol。"),
        miss(R_GAS / (M * 1e-3), "Each atom has 3 directions of vibration: C = 3R per mole.", "每个原子有 3 个振动方向：每摩尔 C = 3R。"),
        miss(
          (1.5 * R_GAS) / (M * 1e-3),
          "A vibrating atom has potential as well as kinetic energy: 3R, not 3R/2.",
          "振动的原子既有动能也有势能：是 3R，不是 3R/2。",
        ),
      ],
      reason: t(
        `$$c = \\frac{3R}{M} = \\frac{3 \\times 8.314}{${sh(M * 1e-3, 4)}} = ${qv(c, "J/(kg·K)")}.$$`,
        `$$c = \\frac{3R}{M} = \\frac{3 \\times 8.314}{${sh(M * 1e-3, 4)}} = ${qv(c, "J/(kg·K)")}.$$`,
      ),
      check: t(
        `Times the molar mass it gives back $${qv(c * M * 1e-3, "J/(mol·K)")}$, which is $3R$. ✓`,
        `乘以摩尔质量又得到 $${qv(c * M * 1e-3, "J/(mol·K)")}$，正是 $3R$。✓`,
      ),
    };
  },
);

/** einsteinCases are a solid's names, its Einstein temperature in K and a temperature in K. */
const einsteinCases = [
  ["diamond", "金刚石", 1320, 300],
  ["diamond", "金刚石", 1320, 500],
  ["diamond", "金刚石", 1320, 1000],
  ["copper", "铜", 240, 50],
  ["copper", "铜", 240, 100],
  ["copper", "铜", 240, 300],
  ["aluminium", "铝", 290, 100],
  ["lead", "铅", 70, 20],
  ["silicon", "硅", 520, 200],
  ["silver", "银", 165, 40],
  ["tungsten", "钨", 230, 80],
  ["iron", "铁", 340, 150],
] as const;

const einsteinKP = quantityKP(
  "the-einstein-solid-heat-capacity",
  t("Einstein's model of a solid", "爱因斯坦固体模型"),
  t(
    `At low temperatures the heat capacity of a solid falls below $3R$; diamond's is well below even at room temperature. Einstein (1907) explained this by quantizing the vibrations: each of the $3N$ oscillators has levels spaced by $\\hbar\\omega = k_B\\Theta_E$, where $\\Theta_E$ is the **Einstein temperature**. With $x = \\Theta_E/T$, the molar heat capacity is

$$C = 3R\\,\\frac{x^{2}e^{x}}{(e^{x} - 1)^{2}}.$$

For $T \\gg \\Theta_E$, $x \\to 0$ and $C \\to 3R$; for $T \\ll \\Theta_E$ the oscillators are frozen in their ground states and $C$ falls as $e^{-\\Theta_E/T}$. Stiff, light diamond has a high $\\Theta_E$; soft, heavy lead a low one.

> **Watch out.** $x = \\Theta_E/T$, not $T/\\Theta_E$; the factor $x^{2}e^{x}/(e^{x} - 1)^{2}$ is always below one.`,
    `在低温下，固体的热容低于 $3R$；金刚石即使在室温下也远低于 $3R$。爱因斯坦（1907）用振动的量子化解释了这一点：$3N$ 个振子中每个的能级间隔为 $\\hbar\\omega = k_B\\Theta_E$，$\\Theta_E$ 称为**爱因斯坦温度**。令 $x = \\Theta_E/T$，摩尔热容为

$$C = 3R\\,\\frac{x^{2}e^{x}}{(e^{x} - 1)^{2}}.$$

$T \\gg \\Theta_E$ 时 $x \\to 0$，$C \\to 3R$；$T \\ll \\Theta_E$ 时振子冻结在基态，$C$ 按 $e^{-\\Theta_E/T}$ 下降。又硬又轻的金刚石 $\\Theta_E$ 高；又软又重的铅 $\\Theta_E$ 低。

> **注意。** $x = \\Theta_E/T$，不是 $T/\\Theta_E$；因子 $x^{2}e^{x}/(e^{x} - 1)^{2}$ 总小于一。`,
  ),
  einsteinCases,
  ([en, zh, th, T]) => {
    const x = th / T;
    const f = (x * x * Math.exp(x)) / (Math.exp(x) - 1) ** 2;
    const C = 3 * R_GAS * f;
    return {
      prompt: t(
        `Treat ${en} as an Einstein solid with $\\Theta_E = ${qv(th, "K")}$. What is its molar heat capacity at $${qv(T, "K")}$?`,
        `把${zh}当作 $\\Theta_E = ${qv(th, "K")}$ 的爱因斯坦固体。它在 $${qv(T, "K")}$ 时的摩尔热容是多少？`,
      ),
      answer: C,
      unit: "J/(mol·K)",
      mistakes: [
        miss(
          3 * R_GAS,
          "3R is the high-temperature limit; quantized vibrations freeze out below Θ_E.",
          "3R 是高温极限；量子化的振动在 Θ_E 以下会冻结。",
        ),
        miss(
          3 * R_GAS * x * x * Math.exp(-x),
          "x²e⁻ˣ is only the low-temperature limit; use the full x²eˣ/(eˣ − 1)².",
          "x²e⁻ˣ 只是低温极限；要用完整的 x²eˣ/(eˣ − 1)²。",
        ),
      ],
      reason: t(
        `$x = \\Theta_E/T = ${sh(x, 4)}$ and $x^{2}e^{x}/(e^{x} - 1)^{2} = ${sh(f, 4)}$, so
$$C = 3R \\times ${sh(f, 4)} = 24.94 \\times ${sh(f, 4)} = ${qv(C, "J/(mol·K)")}.$$`,
        `$x = \\Theta_E/T = ${sh(x, 4)}$，$x^{2}e^{x}/(e^{x} - 1)^{2} = ${sh(f, 4)}$，所以
$$C = 3R \\times ${sh(f, 4)} = 24.94 \\times ${sh(f, 4)} = ${qv(C, "J/(mol·K)")}.$$`,
      ),
      check: t(
        `It is ${sh(100 * f)}% of the classical $3R$, ${x > 1 ? "well below it since T < Θ_E" : "close to it since T > Θ_E"}. ✓`,
        `它是经典值 $3R$ 的 ${sh(100 * f)}%，${x > 1 ? "由于 T < Θ_E 而明显偏低" : "由于 T > Θ_E 而接近它"}。✓`,
      ),
    };
  },
);

/** debyeCases are a solid's names, its Debye temperature in K and a low temperature in K. */
const debyeCases = [
  ["copper", "铜", 343, 10],
  ["copper", "铜", 343, 20],
  ["aluminium", "铝", 428, 15],
  ["lead", "铅", 105, 5],
  ["diamond", "金刚石", 2230, 50],
  ["diamond", "金刚石", 2230, 100],
  ["silver", "银", 225, 10],
  ["gold", "金", 165, 8],
  ["silicon", "硅", 645, 20],
  ["iron", "铁", 470, 25],
  ["germanium", "锗", 374, 15],
  ["tungsten", "钨", 400, 12],
] as const;

/** DEBYE_COEFF is 12π⁴/5, the coefficient of the Debye T³ law. */
const DEBYE_COEFF = (12 * Math.PI ** 4) / 5;

const debyeKP = quantityKP(
  "the-debye-t-cubed-law",
  t("The Debye T³ law", "德拜 T³ 定律"),
  t(
    `Einstein's model falls off too fast at low temperature. Debye (1912) treated the vibrations as sound waves of every wavelength, up to a cutoff fixed by the spacing of atoms; the highest frequency defines the **Debye temperature** $\\Theta_D$. Long waves have tiny quanta and stay active even when it is very cold, so for $T \\ll \\Theta_D$

$$C = \\frac{12\\pi^{4}}{5}R\\left(\\frac{T}{\\Theta_D}\\right)^{3} \\approx 1944\\ \\mathrm{J/(mol\\,K)} \\times \\left(\\frac{T}{\\Theta_D}\\right)^{3},$$

the **Debye $T^{3}$ law**, which matches insulators closely below about $\\Theta_D/50$. In metals the conduction electrons add a term proportional to $T$, which wins at the very lowest temperatures.

> **Watch out.** The law holds only for $T \\ll \\Theta_D$; at high temperature $C$ levels off at $3R$.`,
    `爱因斯坦模型在低温下下降得太快。德拜（1912）把振动看作各种波长的声波，波长下限由原子间距决定；最高频率确定了**德拜温度** $\\Theta_D$。长波的能量子极小，即使很冷时仍然活跃，所以 $T \\ll \\Theta_D$ 时

$$C = \\frac{12\\pi^{4}}{5}R\\left(\\frac{T}{\\Theta_D}\\right)^{3} \\approx 1944\\ \\mathrm{J/(mol\\,K)} \\times \\left(\\frac{T}{\\Theta_D}\\right)^{3},$$

这就是**德拜 $T^{3}$ 定律**，在约 $\\Theta_D/50$ 以下与绝缘体符合得很好。在金属中，传导电子还贡献一个正比于 $T$ 的项，在最低温度下占优。

> **注意。** 该定律只在 $T \\ll \\Theta_D$ 时成立；高温时 $C$ 趋于 $3R$。`,
  ),
  debyeCases,
  ([en, zh, th, T]) => {
    const r3 = (T / th) ** 3;
    const C = DEBYE_COEFF * R_GAS * r3;
    return {
      prompt: t(
        `The Debye temperature of ${en} is $${qv(th, "K")}$. Use the Debye law to find its molar lattice heat capacity at $${qv(T, "K")}$.`,
        `${zh}的德拜温度为 $${qv(th, "K")}$。用德拜定律求它在 $${qv(T, "K")}$ 时晶格的摩尔热容。`,
      ),
      answer: C,
      unit: "J/(mol·K)",
      mistakes: [
        miss(3 * R_GAS * r3, "The coefficient is 12π⁴/5 ≈ 234, not 3.", "系数是 12π⁴/5 ≈ 234，不是 3。"),
        miss(DEBYE_COEFF * R_GAS * (T / th) ** 2, "The low-temperature law is cubic in T/Θ_D.", "低温定律是 T/Θ_D 的三次方。"),
        miss(
          3 * R_GAS,
          "3R is the high-temperature limit; far below Θ_D the heat capacity is tiny.",
          "3R 是高温极限；远低于 Θ_D 时热容非常小。",
        ),
      ],
      reason: t(
        `$(T/\\Theta_D)^{3} = (${sh(T)}/${sh(th)})^{3} = ${sh(r3)}$, so
$$C = \\frac{12\\pi^{4}}{5}R\\left(\\frac{T}{\\Theta_D}\\right)^{3} = 1944 \\times ${sh(r3)} = ${qv(C, "J/(mol·K)")}.$$`,
        `$(T/\\Theta_D)^{3} = (${sh(T)}/${sh(th)})^{3} = ${sh(r3)}$，所以
$$C = \\frac{12\\pi^{4}}{5}R\\left(\\frac{T}{\\Theta_D}\\right)^{3} = 1944 \\times ${sh(r3)} = ${qv(C, "J/(mol·K)")}.$$`,
      ),
      check: t(
        `It is a small fraction, ${sh((100 * C) / (3 * R_GAS))}%, of $3R$, as it must be far below $\\Theta_D$. ✓`,
        `它只是 $3R$ 的一小部分，${sh((100 * C) / (3 * R_GAS))}%，远低于 $\\Theta_D$ 时理应如此。✓`,
      ),
    };
  },
);

export const heatCapacityOfSolids: TopicDef = {
  id: "heat-capacity-of-solids",
  title: t("Heat Capacity of Solids", "固体的热容"),
  summary: t(
    "Estimate specific heats from Dulong and Petit's 3R, then follow the quantum fall-off with Einstein's model and Debye's T³ law.",
    "用杜隆–珀蒂的 3R 估算比热容，再用爱因斯坦模型和德拜 T³ 定律描述热容的量子下降。",
  ),
  strand: "modern",
  prerequisites: ["classical-and-quantum-distributions"],
  encompasses: [],
  intro: t(
    "Classical physics says every solid element holds 3R of heat per mole per kelvin, and at room temperature most do. But cooled down, solids lose their heat capacity, and diamond has lost much of it already. Explaining this was one of the first triumphs of the quantum theory.",
    "经典物理说，每种固体元素每摩尔每开尔文吸热 3R，室温下大多数确实如此。但冷却后，固体的热容会消失，而金刚石在室温下就已失去了大部分。解释这一点是量子理论最早的胜利之一。",
  ),
  knowledgePoints: [dulongKP, einsteinKP, debyeKP],
};

// The early universe and nucleosynthesis

/** earlyTimes are times after the big bang, in s. */
const earlyTimes = [1, 0.01, 100, 180, 1e-4, 10, 1000, 4, 25, 0.25, 3600, 1e-6] as const;

const earlyKP = quantityKP(
  "temperature-of-the-early-universe",
  t("Temperature of the early universe", "早期宇宙的温度"),
  t(
    `Run the expansion backwards and the universe gets hotter. In its first minutes it was filled with radiation and relativistic particles, whose energy density goes as $T^{4}$; the Friedmann equation then makes the temperature fall as the inverse square root of time:

$$T \\approx \\frac{10^{10}\\ \\mathrm{K}}{\\sqrt{t/\\mathrm{s}}}, \\qquad k_BT \\approx \\frac{0.9\\ \\mathrm{MeV}}{\\sqrt{t/\\mathrm{s}}}.$$

So one second after the big bang the universe was at ten billion kelvin, hot enough for electrons and positrons to be made freely; after three minutes it had cooled to about $10^{9}\\ \\mathrm{K}$, where nuclei could hold together. This is a rough rule: the number of particle kinds present changes the constant somewhat.

> **Watch out.** The temperature falls as $t^{-1/2}$: a hundred times later is ten times cooler.`,
    `让膨胀倒过来，宇宙就越来越热。在最初几分钟里，宇宙充满辐射和相对论性粒子，其能量密度按 $T^{4}$ 变化；弗里德曼方程于是使温度按时间的平方根的倒数下降：

$$T \\approx \\frac{10^{10}\\ \\mathrm{K}}{\\sqrt{t/\\mathrm{s}}}, \\qquad k_BT \\approx \\frac{0.9\\ \\mathrm{MeV}}{\\sqrt{t/\\mathrm{s}}}.$$

所以大爆炸后一秒，宇宙温度为一百亿开尔文，热到电子和正电子可以自由产生；三分钟后它冷却到约 $10^{9}\\ \\mathrm{K}$，原子核开始能够结合在一起。这是粗略的规则：存在的粒子种类数会使常量有所改变。

> **注意。** 温度按 $t^{-1/2}$ 下降：晚一百倍，冷十倍。`,
  ),
  earlyTimes,
  (ts) => {
    const T = 1e10 / Math.sqrt(ts);
    return {
      prompt: t(
        `Estimate the temperature of the universe $${qv(ts, "s")}$ after the big bang.`,
        `估算大爆炸后 $${qv(ts, "s")}$ 时宇宙的温度。`,
      ),
      answer: T,
      unit: "K",
      mistakes: [
        miss(
          1e10 / ts,
          "The temperature falls as the square root of time, not as time itself.",
          "温度按时间的平方根下降，而不是按时间本身。",
        ),
        miss(1e10 * Math.sqrt(ts), "The universe cools as it expands: T falls as t^(−1/2).", "宇宙在膨胀中冷却：T 按 t^(−1/2) 下降。"),
      ],
      reason: t(
        `$$T \\approx \\frac{10^{10}\\ \\mathrm{K}}{\\sqrt{${sh(ts)}}} = ${qv(T, "K")}.$$`,
        `$$T \\approx \\frac{10^{10}\\ \\mathrm{K}}{\\sqrt{${sh(ts)}}} = ${qv(T, "K")}.$$`,
      ),
      check: t(
        `That is $k_BT \\approx ${qv((K_B * T) / E_CHARGE / 1e6, "MeV")}$${T > 6e9 ? ", above the electron's rest energy, so electron–positron pairs were plentiful" : ", below the electron's rest energy of 0.511 MeV"}. ✓`,
        `即 $k_BT \\approx ${qv((K_B * T) / E_CHARGE / 1e6, "MeV")}$${T > 6e9 ? "，高于电子的静能，所以电子–正电子对很多" : "，低于电子 0.511 MeV 的静能"}。✓`,
      ),
    };
  },
);

/** ratioCases are a temperature, given either in K or as k_BT in MeV. */
const ratioCases = [
  ["K", 1e11],
  ["K", 3e10],
  ["K", 1e10],
  ["K", 9e9],
  ["K", 2e10],
  ["K", 1.5e10],
  ["MeV", 10],
  ["MeV", 3],
  ["MeV", 1],
  ["MeV", 0.8],
  ["MeV", 0.7],
  ["MeV", 2],
] as const;

/** DELTA_NP is the neutron–proton mass difference in MeV. */
const DELTA_NP = 1.293;

const ratioKP = quantityKP(
  "the-neutron-to-proton-ratio",
  t("The neutron-to-proton ratio", "中子与质子之比"),
  t(
    `While the universe was hotter than about $10^{10}\\ \\mathrm{K}$, weak reactions such as $n + \\nu_e \\leftrightarrow p + e^{-}$ turned neutrons and protons into each other fast enough to keep them in thermal equilibrium. The neutron is heavier by $\\Delta mc^{2} = 1.293\\ \\mathrm{MeV}$, so the Boltzmann factor gives

$$\\frac{n}{p} = e^{-\\Delta mc^{2}/k_BT}.$$

At high temperature the two are nearly equal. As the universe cooled the reactions slowed, and at about $k_BT \\approx 0.8\\ \\mathrm{MeV}$ they could no longer keep up: the ratio **froze out** at about $1/6$. Convert temperatures with $k_B = 8.617 \\times 10^{-11}\\ \\mathrm{MeV/K}$.

> **Watch out.** Use the mass difference $1.293\\ \\mathrm{MeV}$, not the $0.782\\ \\mathrm{MeV}$ released in neutron decay, which leaves out the electron's mass.`,
    `宇宙温度高于约 $10^{10}\\ \\mathrm{K}$ 时，$n + \\nu_e \\leftrightarrow p + e^{-}$ 这类弱相互作用使中子和质子相互转化，快到足以保持热平衡。中子重 $\\Delta mc^{2} = 1.293\\ \\mathrm{MeV}$，所以玻尔兹曼因子给出

$$\\frac{n}{p} = e^{-\\Delta mc^{2}/k_BT}.$$

高温时两者几乎相等。随着宇宙冷却，反应变慢，到约 $k_BT \\approx 0.8\\ \\mathrm{MeV}$ 时已跟不上：比值**冻结**在约 $1/6$。温度换算用 $k_B = 8.617 \\times 10^{-11}\\ \\mathrm{MeV/K}$。

> **注意。** 要用质量差 $1.293\\ \\mathrm{MeV}$，而不是中子衰变释放的 $0.782\\ \\mathrm{MeV}$，后者扣除了电子的质量。`,
  ),
  ratioCases,
  ([unit, value]) => {
    const kT = unit === "K" ? (K_B * value) / E_CHARGE / 1e6 : value;
    const r = Math.exp(-DELTA_NP / kT);
    return {
      prompt: t(
        `In thermal equilibrium at ${unit === "K" ? `$T = ${qv(value, "K")}$` : `$k_BT = ${qv(value, "MeV")}$`}, what is the ratio of neutrons to protons?`,
        `在 ${unit === "K" ? `$T = ${qv(value, "K")}$` : `$k_BT = ${qv(value, "MeV")}$`} 的热平衡中，中子与质子之比是多少？`,
      ),
      answer: r,
      unit: "",
      mistakes: [
        miss(
          Math.exp(-0.782 / kT),
          "Use the neutron–proton mass difference, 1.293 MeV, not the energy released in decay.",
          "要用中子与质子的质量差 1.293 MeV，而不是衰变释放的能量。",
        ),
        miss(Math.exp(DELTA_NP / kT), "The heavier neutron is the rarer one: the exponent is negative.", "较重的中子更少：指数为负。"),
      ],
      reason: t(
        `${unit === "K" ? `$k_BT = ${sh(value)} \\times 8.617 \\times 10^{-11} = ${qv(kT, "MeV")}$, so` : "So"}
$$\\frac{n}{p} = e^{-1.293/${sh(kT)}} = e^{-${sh(DELTA_NP / kT)}} = ${sh(r)}.$$`,
        `${unit === "K" ? `$k_BT = ${sh(value)} \\times 8.617 \\times 10^{-11} = ${qv(kT, "MeV")}$，所以` : "所以"}
$$\\frac{n}{p} = e^{-1.293/${sh(kT)}} = e^{-${sh(DELTA_NP / kT)}} = ${sh(r)}.$$`,
      ),
      check: t(
        `It is below one, ${kT > 3 ? "but close to it at this high temperature" : "and falls quickly as the universe cools"}. ✓`,
        `它小于一，${kT > 3 ? "但在这样的高温下接近于一" : "并且随宇宙冷却而迅速减小"}。✓`,
      ),
    };
  },
);

/** heliumCases are the number of protons per neutron at freeze-out and the time in s before the neutrons are locked into nuclei. */
const heliumCases = [
  [6, 0],
  [6, 180],
  [6, 300],
  [5, 0],
  [5, 200],
  [7, 180],
  [7, 100],
  [6, 240],
  [5, 400],
  [7, 0],
  [6, 100],
  [5, 180],
] as const;

/** TAU_N is the mean lifetime of a free neutron in s. */
const TAU_N = 879;

const heliumKP = quantityKP(
  "helium-from-the-big-bang",
  t("Helium from the big bang", "大爆炸产生的氦"),
  t(
    `After freeze-out the free neutrons decay, with mean life $\\tau = 879\\ \\mathrm{s}$, until at about $t \\approx 200\\ \\mathrm{s}$ the universe is cool enough, near $10^{9}\\ \\mathrm{K}$, for deuterium to survive. Then almost every remaining neutron ends up in helium-4. If the ratio froze out at $n/p = 1/N$, the fraction of nucleons that are neutrons was $1/(N + 1)$, and at time $t$

$$X_n = \\frac{1}{N + 1}\\,e^{-t/\\tau}.$$

Each helium nucleus holds two neutrons and two protons, so the mass fraction of helium is

$$Y = 2X_n.$$

The prediction, about 25%, matches the helium measured in the oldest stars and gas clouds: one of the pillars of the big bang theory.

> **Watch out.** Helium takes an equal number of protons, so its mass fraction is twice the neutron fraction; and the fraction of neutrons is $n/(n + p)$, not $n/p$.`,
    `冻结之后，自由中子以平均寿命 $\\tau = 879\\ \\mathrm{s}$ 衰变，直到约 $t \\approx 200\\ \\mathrm{s}$ 时宇宙冷到约 $10^{9}\\ \\mathrm{K}$，氘才能存在下来。此后剩下的中子几乎全部进入氦 4。若比值冻结在 $n/p = 1/N$，中子占核子的比例为 $1/(N + 1)$，在时刻 $t$

$$X_n = \\frac{1}{N + 1}\\,e^{-t/\\tau}.$$

每个氦核含两个中子和两个质子，所以氦的质量分数为

$$Y = 2X_n.$$

这个约 25% 的预言与在最古老的恒星和气体云中测得的氦相符：这是大爆炸理论的支柱之一。

> **注意。** 氦要带走同样多的质子，所以它的质量分数是中子比例的两倍；中子的比例是 $n/(n + p)$，不是 $n/p$。`,
  ),
  heliumCases,
  ([N, ts]) => {
    const decay = Math.exp(-ts / TAU_N);
    const Y = (200 / (N + 1)) * decay;
    return {
      prompt: t(
        `Suppose the neutron-to-proton ratio froze out at $1/${N}$ and the neutrons were locked into helium ${ts === 0 ? "at once" : `$${ts}\\ \\mathrm{s}$ later`}. What mass fraction of the ordinary matter becomes helium?`,
        `假设中子与质子之比冻结在 $1/${N}$，中子在${ts === 0 ? "冻结后立即" : ` $${ts}\\ \\mathrm{s}$ 后`}被锁进氦中。普通物质中有多大质量分数变成氦？`,
      ),
      answer: Y,
      unit: "%",
      mistakes: [
        miss(
          (100 / (N + 1)) * decay,
          "Each helium nucleus takes two protons with its two neutrons: double the neutron fraction.",
          "每个氦核在带两个中子的同时带走两个质子：要把中子比例加倍。",
        ),
        miss((200 / N) * decay, "The neutron fraction is n/(n + p) = 1/(N + 1), not n/p.", "中子比例是 n/(n + p) = 1/(N + 1)，不是 n/p。"),
        ...(ts > 0
          ? [
              miss(
                200 / (N + 1),
                "Neutrons decay with a mean life of 879 s before they are bound.",
                "中子在被结合之前以 879 s 的平均寿命衰变。",
              ),
            ]
          : []),
      ],
      reason: t(
        `The neutron fraction at freeze-out is $1/${N + 1}$; after $${ts}\\ \\mathrm{s}$ it is $\\tfrac{1}{${N + 1}}e^{-${ts}/879} = ${sh(Y / 200, 4)}$, so
$$Y = 2X_n = ${sh(Y)}\\%.$$`,
        `冻结时中子比例为 $1/${N + 1}$；$${ts}\\ \\mathrm{s}$ 后为 $\\tfrac{1}{${N + 1}}e^{-${ts}/879} = ${sh(Y / 200, 4)}$，所以
$$Y = 2X_n = ${sh(Y)}\\%.$$`,
      ),
      check: t("It is near the 25% of helium found in the oldest stars. ✓", "它接近在最古老的恒星中发现的 25% 的氦。✓"),
    };
  },
);

export const theEarlyUniverseAndNucleosynthesis: TopicDef = {
  id: "the-early-universe-and-nucleosynthesis",
  title: t("The Early Universe and Nucleosynthesis", "早期宇宙与核合成"),
  summary: t(
    "Follow the first minutes: the temperature 10¹⁰ K/√t, the neutron-to-proton ratio e^(−1.293 MeV/kT), and the 25% of helium made from the surviving neutrons.",
    "追溯最初几分钟：温度 10¹⁰ K/√t、中子与质子之比 e^(−1.293 MeV/kT)，以及由幸存中子生成的 25% 的氦。",
  ),
  strand: "modern",
  prerequisites: ["cosmic-microwave-background", "radioactive-decay-law"],
  encompasses: [],
  intro: t(
    "A quarter of the ordinary matter in the universe is helium, far more than stars could have made. It was cooked in the first few minutes after the big bang, and a little nuclear physics, a Boltzmann factor and the lifetime of the neutron are enough to predict how much.",
    "宇宙中普通物质的四分之一是氦，远多于恒星所能制造的。它是在大爆炸后最初几分钟里形成的，只需一点核物理、一个玻尔兹曼因子和中子的寿命，就能预言它的含量。",
  ),
  knowledgePoints: [earlyKP, ratioKP, heliumKP],
};
