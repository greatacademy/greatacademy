import type { KnowledgePointDef, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import {
  approx,
  choiceProblem,
  graph,
  loopNearWire,
  magnetAndRing,
  qty,
  quantityProblem,
  rails,
  show,
  transformer,
} from "@ga/subject-physics";

/** ten is a power of ten as an exact Q. */
const ten = (n: number) => Q.of(10).pow(n);
/** sci reads a floating-point result of any size, such as one with π in it, as an exact Q to ten significant figures. */
function sci(x: number): Q {
  const [m = "0", ex = "0"] = x.toExponential(9).split("e");
  return Q.parse(m).mul(ten(Number(ex)));
}
const p = (s: string) => Q.parse(s);
const cm = ten(-2);
const milli = ten(-3);
/** g is the acceleration of free fall the problems use, in m/s². */
const g = Q.of(10);
/** sines are the sines of the angles problems use, with the school convention sin 37° = 0.6. */
const sines: Readonly<Record<number, Q>> = { 30: p("0.5"), 37: p("0.6"), 53: p("0.8"), 90: Q.one };
const sinOf = (deg: number) => sines[deg] ?? Q.one;
/** cosines are the cosines of the angles problems use, with cos 37° = 0.8. */
const cosines: Readonly<Record<number, Q>> = { 37: p("0.8"), 53: p("0.6"), 60: p("0.5"), 90: Q.of(0) };
/** trigNote states the school values of sin 37° and cos 37° when a problem uses them. */
const trigNote = (deg: number) =>
  deg === 37 || deg === 53
    ? t(" (Take $\\sin 37° = 0.6$ and $\\cos 37° = 0.8$.)", "（取 $\\sin 37° = 0.6$，$\\cos 37° = 0.8$。）")
    : t("", "");

/** Fact is a question with one right answer, its wrong options and why the answer holds. */
interface Fact {
  readonly q: Text;
  readonly a: Text;
  readonly wrong: readonly Text[];
  readonly why: Text;
}

/** fact builds a Fact from English and Chinese pairs. */
const fact = (q: [string, string], a: [string, string], wrong: readonly [string, string][], why: [string, string]): Fact => ({
  q: t(...q),
  a: t(...a),
  wrong: wrong.map((w) => t(...w)),
  why: t(...why),
});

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

/** Dir is a direction in a drawing: along the page, or into or out of it. */
type Dir = "up" | "down" | "left" | "right" | "in" | "out";
type Vec = readonly [number, number, number];
/** vec is a direction as a unit vector, x to the right, y up the page and z out of it. */
const vec: Readonly<Record<Dir, Vec>> = {
  up: [0, 1, 0],
  down: [0, -1, 0],
  left: [-1, 0, 0],
  right: [1, 0, 0],
  out: [0, 0, 1],
  in: [0, 0, -1],
};
const dirText: Readonly<Record<Dir, Text>> = {
  up: t("up the page", "沿纸面向上"),
  down: t("down the page", "沿纸面向下"),
  left: t("to the left", "向左"),
  right: t("to the right", "向右"),
  in: t("into the page", "垂直纸面向里"),
  out: t("out of the page", "垂直纸面向外"),
};
/** cross is the direction of a × b for two perpendicular directions. */
function cross(a: Dir, b: Dir): Dir {
  const [x, y] = [vec[a], vec[b]];
  const c: Vec = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
  const found = (Object.keys(vec) as Dir[]).find((d) => vec[d].every((v, i) => v === c[i]));
  if (!found) throw new Error(`${a} and ${b} are not perpendicular`);
  return found;
}

/** Sense is the way a current goes round a loop as drawn, or no current at all. */
type Sense = "clockwise" | "anticlockwise" | "none";
const senseText: Readonly<Record<Sense, Text>> = {
  clockwise: t("Clockwise", "顺时针"),
  anticlockwise: t("Anticlockwise", "逆时针"),
  none: t("There is no induced current", "没有感应电流"),
};
/** senseOptions are the three ways round as choice options, the wrong ones explained by `why`. */
const senseOptions = (answer: Sense, why: Text) => ({
  correct: senseText[answer],
  wrong: (["clockwise", "anticlockwise", "none"] as const).filter((s) => s !== answer).map((s) => ({ text: senseText[s], why })),
});

// ---------------------------------------------------------------- Faraday's law

const inducedFacts: readonly Fact[] = [
  fact(
    [
      "A closed loop moves at a steady speed through a uniform magnetic field, staying wholly inside it. Is a current induced in it?",
      "闭合线圈在匀强磁场中匀速运动，始终完全处在磁场内。线圈中有感应电流吗？",
    ],
    ["No: the flux through it does not change", "没有：穿过它的磁通量不变"],
    [
      ["Yes: it is moving in a field", "有：它在磁场中运动"],
      ["Yes: its sides cut field lines", "有：它的边在切割磁感线"],
      ["Only if it moves fast enough", "只有运动足够快时才有"],
    ],
    [
      "A current is induced only when the flux through a closed circuit changes. Inside a uniform field the flux through the loop stays BS.",
      "只有穿过闭合回路的磁通量变化时才产生感应电流。在匀强磁场内部，穿过线圈的磁通量始终为 BS。",
    ],
  ),
  fact(
    [
      "A closed coil turns steadily in a uniform field about an axis at right angles to the field. Is a current induced?",
      "闭合线圈在匀强磁场中绕垂直于磁场的轴匀速转动。有感应电流吗？",
    ],
    ["Yes: the flux through it keeps changing", "有：穿过它的磁通量不断变化"],
    [
      ["No: the field is uniform", "没有：磁场是匀强的"],
      ["No: the coil stays in the same place", "没有：线圈位置不变"],
      ["Only when its plane is parallel to the field", "只在线圈平面与磁场平行时才有"],
    ],
    [
      "As the coil turns, the area it presents across the field changes, so the flux BS cos θ changes all the time.",
      "线圈转动时，它在垂直磁场方向的有效面积不断变化，磁通量 BS cos θ 随时间变化。",
    ],
  ),
  fact(
    ["A bar magnet rests inside a closed coil. Is a current induced in the coil?", "条形磁铁静止在闭合线圈中。线圈中有感应电流吗？"],
    ["No: the flux through the coil is not changing", "没有：穿过线圈的磁通量不变"],
    [
      ["Yes: there is a strong field inside the coil", "有：线圈中磁场很强"],
      ["Yes, a steady current", "有，是恒定电流"],
      ["Yes, but only at the magnet's poles", "有，但只在磁极附近"],
    ],
    [
      "A large flux is not enough; it must change. With nothing moving or changing, the flux is constant.",
      "磁通量大不够，必须变化。什么都不动、不变时，磁通量恒定。",
    ],
  ),
  fact(
    [
      "A closed loop is pulled out of a region of uniform field. Is a current induced while it leaves?",
      "把闭合线圈从匀强磁场区域中拉出。离开过程中有感应电流吗？",
    ],
    ["Yes: the flux through it falls", "有：穿过它的磁通量减小"],
    [
      ["No: the field is uniform", "没有：磁场是匀强的"],
      ["Only once it is wholly outside", "只有完全出来后才有"],
      ["No: the loop moves at right angles to the field", "没有：线圈运动方向与磁场垂直"],
    ],
    [
      "As the loop leaves, less of its area is in the field, so the flux through it decreases.",
      "线圈离开时，处在磁场中的面积变小，磁通量减小。",
    ],
  ),
  fact(
    [
      "A rectangular loop lies beside a long straight wire carrying a steady current, and slides parallel to the wire. Is a current induced?",
      "矩形线圈放在通有恒定电流的长直导线旁边，沿平行于导线的方向滑动。有感应电流吗？",
    ],
    ["No: the field is the same all along the wire", "没有：沿导线方向各处磁场相同"],
    [
      ["Yes: it moves in the wire's field", "有：它在导线的磁场中运动"],
      ["Yes: the nearer side cuts field lines", "有：近侧的边在切割磁感线"],
      ["Only if the current is large", "只有电流大时才有"],
    ],
    [
      "The field of a long wire depends only on the distance from it, so sliding along the wire leaves the flux through the loop unchanged.",
      "长直导线的磁场只与到导线的距离有关，沿导线滑动时穿过线圈的磁通量不变。",
    ],
  ),
  fact(
    [
      "The same loop beside the wire moves straight away from it. Is a current induced?",
      "同一个线圈沿垂直于导线的方向远离导线。有感应电流吗？",
    ],
    ["Yes: the field, and so the flux, weakens", "有：磁场减弱，磁通量随之减小"],
    [
      ["No: the current is steady", "没有：电流恒定"],
      ["No: the loop moves parallel to its own plane", "没有：线圈在自身平面内运动"],
      ["Only if the loop turns as well", "只有线圈同时转动才有"],
    ],
    [
      "The wire's field weakens with distance, so the flux through the loop falls as it moves away.",
      "导线的磁场随距离增大而减弱，线圈远离时磁通量减小。",
    ],
  ),
  fact(
    [
      "Two coils sit side by side. The switch in the first coil's circuit is closed. Is a current induced in the second, closed coil?",
      "两个线圈并排放置。闭合第一个线圈电路中的开关。第二个闭合线圈中有感应电流吗？",
    ],
    ["Yes, briefly, while the first current grows", "有，在第一个线圈的电流增大的短暂时间内"],
    [
      ["No: the coils are not connected", "没有：两个线圈没有连在一起"],
      ["Yes, for as long as the switch stays closed", "有，开关闭合期间一直有"],
      ["Only when the switch is opened", "只在断开开关时才有"],
    ],
    [
      "While the first current rises, its field and the flux through the second coil grow; once it is steady, the flux stops changing.",
      "第一个线圈中电流增大时，它的磁场和穿过第二个线圈的磁通量增大；电流稳定后磁通量不再变化。",
    ],
  ),
  fact(
    [
      "A bar magnet is pushed into a coil whose ends are not connected to anything. What is produced?",
      "把条形磁铁插入两端没有连接任何东西的线圈。会产生什么？",
    ],
    ["An induced emf, but no current", "感应电动势，但没有感应电流"],
    [
      ["Neither an emf nor a current", "既没有电动势，也没有电流"],
      ["An induced current, but no emf", "有感应电流，但没有电动势"],
      ["Both an emf and a steady current", "既有电动势，也有恒定电流"],
    ],
    [
      "The changing flux always induces an emf; a current flows only if the circuit is closed.",
      "磁通量变化总会产生感应电动势；只有电路闭合时才有电流。",
    ],
  ),
  fact(
    [
      "A closed loop, its plane parallel to the field lines, slides along the field. Is a current induced?",
      "闭合线圈的平面与磁感线平行，沿磁场方向滑动。有感应电流吗？",
    ],
    ["No: no field lines pass through it at any time", "没有：任何时候都没有磁感线穿过它"],
    [
      ["Yes: it moves through the field", "有：它在磁场中运动"],
      ["Yes, as long as the field is strong", "有，只要磁场足够强"],
      ["Only at the ends of the field", "只在磁场两端才有"],
    ],
    [
      "With its plane along the field, the flux through the loop is zero throughout, so it never changes.",
      "线圈平面与磁场平行，穿过它的磁通量始终为零，不会变化。",
    ],
  ),
  fact(
    [
      "A closed wire loop at right angles to a uniform field is squeezed into a smaller area. Is a current induced while it changes shape?",
      "垂直于匀强磁场的闭合线圈被挤压，面积变小。形状变化时有感应电流吗？",
    ],
    ["Yes: the flux through it falls", "有：穿过它的磁通量减小"],
    [
      ["No: the field does not change", "没有：磁场没有变化"],
      ["No: the loop does not move", "没有：线圈没有移动"],
      ["Only if the field is changing too", "只有磁场同时变化才有"],
    ],
    [
      "The flux is BS; a smaller area means less flux, and a changing flux induces a current.",
      "磁通量为 BS，面积变小则磁通量减小，磁通量变化就产生感应电流。",
    ],
  ),
  fact(
    [
      "Faraday found that a steady current in one coil induced nothing in another. What did induce a current?",
      "法拉第发现，一个线圈中的恒定电流不会在另一个线圈中产生电流。什么才会产生电流？",
    ],
    ["Switching the first current on or off", "接通或断开第一个线圈中的电流"],
    [
      ["Using a larger steady current", "使用更大的恒定电流"],
      ["Winding the coils with more turns", "增加线圈匝数"],
      ["Putting the coils closer together", "把两个线圈放得更近"],
    ],
    [
      "Induction needs a change of flux, which happens only while the first current is changing.",
      "电磁感应需要磁通量变化，只有第一个线圈中电流变化时才会发生。",
    ],
  ),
];

const whenInduced: KnowledgePointDef = {
  id: "when-a-current-is-induced",
  title: t("When a current is induced", "产生感应电流的条件"),
  explanation: t(
    `A current is induced in a closed circuit **whenever the magnetic flux through it changes**. The flux $\\Phi = BS\\cos\\theta$ can change in three ways: the field $B$ changes, the area $S$ in the field changes, or the angle $\\theta$ between the field and the normal changes.

What matters is the **change**, not the size: a strong but steady flux induces nothing. If the circuit is open, the changing flux still induces an **emf**, but no current flows.

> **Watch out.** Moving in a field is not enough: a loop moving wholly inside a uniform field, or sliding along a long straight wire, keeps the same flux and has no current.`,
    `**只要穿过闭合电路的磁通量发生变化**，电路中就产生感应电流。磁通量 $\\Phi = BS\\cos\\theta$ 可以通过三种方式变化：磁感应强度 $B$ 变化、处在磁场中的面积 $S$ 变化，或者磁场与线圈法线的夹角 $\\theta$ 变化。

关键是**变化**，而不是大小：磁通量很大但不变，也不会产生感应电流。如果电路不闭合，变化的磁通量仍会产生**感应电动势**，但没有电流。

> **注意。** 在磁场中运动不一定产生电流：线圈完全在匀强磁场内运动，或沿长直导线平行滑动，磁通量不变，没有电流。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(inducedFacts),
      t(
        "A current flows only in a closed circuit whose flux is changing; the answer agrees.",
        "只有磁通量变化的闭合电路中才有电流；答案与此相符。",
      ),
    );
  },
};

const faradayEmf: KnowledgePointDef = {
  id: "emf-from-a-change-of-flux",
  title: t("Faraday's law, E = nΔΦ/Δt", "法拉第电磁感应定律 E = nΔΦ/Δt"),
  explanation: t(
    `**Faraday's law**: the induced emf is proportional to the **rate of change** of flux. For a coil of $n$ turns,

$$E = n\\frac{\\Delta\\Phi}{\\Delta t}.$$

Each turn has the same emf, and the turns add in series. If the flux falls from $0.08\\ \\mathrm{Wb}$ to $0.02\\ \\mathrm{Wb}$ in $0.2\\ \\mathrm{s}$ through a coil of 100 turns, $E = 100 \\times \\frac{0.06}{0.2} = 30\\ \\mathrm{V}$. On a graph of $\\Phi$ against $t$, the rate of change is the **gradient**.

With the coil's resistance $R$ in a closed circuit, the current is $I = \\frac{E}{R}$.

> **Watch out.** Use the change $\\Delta\\Phi$, not the flux itself, and multiply by the number of turns.`,
    `**法拉第电磁感应定律**：感应电动势与磁通量的**变化率**成正比。对于 $n$ 匝线圈，

$$E = n\\frac{\\Delta\\Phi}{\\Delta t}.$$

每匝线圈的电动势相同，各匝串联相加。若 100 匝线圈中的磁通量在 $0.2\\ \\mathrm{s}$ 内从 $0.08\\ \\mathrm{Wb}$ 减小到 $0.02\\ \\mathrm{Wb}$，则 $E = 100 \\times \\frac{0.06}{0.2} = 30\\ \\mathrm{V}$。在 $\\Phi$–$t$ 图像上，变化率就是图线的**斜率**。

线圈电阻为 $R$ 的闭合电路中，电流 $I = \\frac{E}{R}$。

> **注意。** 要用磁通量的变化量 $\\Delta\\Phi$，而不是磁通量本身，还要乘以匝数。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["emf", "current", "time", "graph"] as const);
    const n = rng.pick([100, 200, 50, 500, 1000]);
    const [f1, f2] = rng.pick([
      ["0.02", "0.08"],
      ["0.08", "0.02"],
      ["0.01", "0.05"],
      ["0.06", "0.03"],
      ["0.004", "0.012"],
    ] as const);
    const [phi1, phi2] = [p(f1), p(f2)];
    const dPhi = phi2.sub(phi1).abs();
    const dt = p(rng.pick(["0.2", "0.5", "0.4", "0.1", "0.8"]));
    const E = Q.of(n).mul(dPhi).div(dt);
    const change = t(
      `The flux through a coil of ${n} turns ${phi2.toNumber() > phi1.toNumber() ? "rises" : "falls"} steadily from $${qty(phi1, "Wb")}$ to $${qty(phi2, "Wb")}$ in $${qty(dt, "s")}$.`,
      `穿过 ${n} 匝线圈的磁通量在 $${qty(dt, "s")}$ 内从 $${qty(phi1, "Wb")}$ 均匀${phi2.toNumber() > phi1.toNumber() ? "增大" : "减小"}到 $${qty(phi2, "Wb")}$。`,
    );
    const step = t(
      `The change of flux is $\\Delta\\Phi = |${show(phi2)} - ${show(phi1)}| = ${show(dPhi)}\\ \\mathrm{Wb}$, so $E = n\\frac{\\Delta\\Phi}{\\Delta t} = ${n} \\times \\frac{${show(dPhi)}}{${show(dt)}} = ${qty(E, "V")}$.`,
      `磁通量的变化量 $\\Delta\\Phi = |${show(phi2)} - ${show(phi1)}| = ${show(dPhi)}\\ \\mathrm{Wb}$，所以 $E = n\\frac{\\Delta\\Phi}{\\Delta t} = ${n} \\times \\frac{${show(dPhi)}}{${show(dt)}} = ${qty(E, "V")}$。`,
    );
    const forgetN = {
      value: dPhi.div(dt),
      why: t("Each turn adds its own emf: multiply by the number of turns.", "每匝都有电动势，要乘以匝数。"),
    };
    const usePhi = {
      value: Q.of(n).mul(phi2).div(dt),
      why: t("Use the change of flux, not its final value.", "要用磁通量的变化量，而不是末值。"),
    };
    if (ask === "emf")
      return quantityProblem({
        prompt: t(`${change.en} What emf is induced in the coil?`, `${change["zh-CN"]}线圈中的感应电动势是多少？`),
        answer: E,
        unit: "V",
        mistakes: [forgetN, usePhi],
        solution: t(
          `${step.en}

The emf is steady because the flux changes at a steady rate.

**Check.** One turn gives $\\frac{${show(dPhi)}}{${show(dt)}} = ${show(dPhi.div(dt))}\\ \\mathrm{V}$, and ${n} turns ${n} times as much. ✓`,
          `${step["zh-CN"]}

磁通量均匀变化，所以电动势恒定。

**检验。** 一匝的电动势为 $\\frac{${show(dPhi)}}{${show(dt)}} = ${show(dPhi.div(dt))}\\ \\mathrm{V}$，${n} 匝是它的 ${n} 倍。✓`,
        ),
      });
    if (ask === "current") {
      const R = Q.of(rng.pick([10, 20, 5, 50, 4]));
      const I = E.div(R);
      return quantityProblem({
        prompt: t(
          `${change.en} The coil and the circuit joined to it have a total resistance of $${qty(R, "Ω")}$. What current flows?`,
          `${change["zh-CN"]}线圈与所接电路的总电阻为 $${qty(R, "Ω")}$。电路中的电流多大？`,
        ),
        answer: I,
        unit: "A",
        mistakes: [
          { value: forgetN.value.div(R), why: forgetN.why },
          { value: usePhi.value.div(R), why: usePhi.why },
        ],
        solution: t(
          `${step.en}

With the circuit closed, $I = \\frac{E}{R} = \\frac{${show(E)}}{${show(R)}} = ${qty(I, "A")}$.

**Check.** $IR = ${show(I)} \\times ${show(R)} = ${show(E)}\\ \\mathrm{V} = E$. ✓`,
          `${step["zh-CN"]}

电路闭合，$I = \\frac{E}{R} = \\frac{${show(E)}}{${show(R)}} = ${qty(I, "A")}$。

**检验。** $IR = ${show(I)} \\times ${show(R)} = ${show(E)}\\ \\mathrm{V} = E$。✓`,
        ),
      });
    }
    if (ask === "time")
      return quantityProblem({
        prompt: t(
          `The flux through a coil of ${n} turns changes steadily from $${qty(phi1, "Wb")}$ to $${qty(phi2, "Wb")}$, inducing an emf of $${qty(E, "V")}$. How long does the change take?`,
          `穿过 ${n} 匝线圈的磁通量从 $${qty(phi1, "Wb")}$ 均匀变化到 $${qty(phi2, "Wb")}$，产生 $${qty(E, "V")}$ 的感应电动势。这一变化用了多长时间？`,
        ),
        answer: dt,
        unit: "s",
        mistakes: [
          {
            value: dPhi.div(E),
            why: t(
              "Each turn adds its own emf: $\\Delta t = \\frac{n\\Delta\\Phi}{E}$.",
              "每匝都有电动势：$\\Delta t = \\frac{n\\Delta\\Phi}{E}$。",
            ),
          },
        ],
        solution: t(
          `The change of flux is $\\Delta\\Phi = ${show(dPhi)}\\ \\mathrm{Wb}$. From $E = n\\frac{\\Delta\\Phi}{\\Delta t}$,

$$\\Delta t = \\frac{n\\Delta\\Phi}{E} = \\frac{${n} \\times ${show(dPhi)}}{${show(E)}} = ${qty(dt, "s")}.$$

**Check.** ${n} × ${show(dPhi)} ÷ ${show(dt)} = ${show(E)} V. ✓`,
          `磁通量的变化量 $\\Delta\\Phi = ${show(dPhi)}\\ \\mathrm{Wb}$。由 $E = n\\frac{\\Delta\\Phi}{\\Delta t}$，

$$\\Delta t = \\frac{n\\Delta\\Phi}{E} = \\frac{${n} \\times ${show(dPhi)}}{${show(E)}} = ${qty(dt, "s")}.$$

**检验。** ${n} × ${show(dPhi)} ÷ ${show(dt)} = ${show(E)} V。✓`,
        ),
      });
    // Read the gradient of a Φ–t graph in units of 10⁻² Wb.
    const [a, b] = rng.pick([
      [2, 8],
      [8, 2],
      [1, 5],
      [6, 3],
      [0, 4],
    ] as const);
    const T = Q.of(rng.pick([2, 4, 5]), 10);
    const dPhiG = Q.of(Math.abs(b - a), 100);
    const Eg = Q.of(n).mul(dPhiG).div(T);
    const tMax = T.toNumber();
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows how the flux through a coil of ${n} turns changes with time. What emf is induced in the coil?`,
          `图像表示穿过 ${n} 匝线圈的磁通量随时间的变化。线圈中的感应电动势是多少？`,
        ),
        answer: Eg,
        unit: "V",
        mistakes: [
          { value: dPhiG.div(T), why: t("Multiply the gradient by the number of turns.", "要用斜率乘以匝数。") },
          {
            value: Q.of(n)
              .mul(Q.of(Math.max(a, b), 100))
              .div(T),
            why: t("Use the change of flux, read from both ends of the line.", "要用磁通量的变化量，读出图线两端的值相减。"),
          },
        ],
        solution: t(
          `The line falls or rises by $\\Delta\\Phi = |${b} - ${a}| \\times 10^{-2} = ${show(dPhiG)}\\ \\mathrm{Wb}$ in $${show(T)}\\ \\mathrm{s}$; its gradient is the rate of change of flux.

So $E = n\\frac{\\Delta\\Phi}{\\Delta t} = ${n} \\times \\frac{${show(dPhiG)}}{${show(T)}} = ${qty(Eg, "V")}$.

**Check.** A straight line means a steady rate of change, so the emf is the same throughout. ✓`,
          `图线在 $${show(T)}\\ \\mathrm{s}$ 内变化了 $\\Delta\\Phi = |${b} - ${a}| \\times 10^{-2} = ${show(dPhiG)}\\ \\mathrm{Wb}$，斜率就是磁通量的变化率。

所以 $E = n\\frac{\\Delta\\Phi}{\\Delta t} = ${n} \\times \\frac{${show(dPhiG)}}{${show(T)}} = ${qty(Eg, "V")}$。

**检验。** 图线是直线，变化率恒定，电动势始终相同。✓`,
        ),
      }),
      figure: {
        svg: graph({ xMax: tMax * 1.25, xStep: tMax / 2, yMin: 0, yMax: 10, yStep: 2, xName: "t/s", yName: "Φ/(10⁻² Wb)" }, [
          {
            kind: "line",
            points: [
              [0, a],
              [tMax, b],
            ],
            accent: true,
          },
          { kind: "guide", at: [tMax, b] },
        ]),
        alt: t(
          `A graph of flux Φ, in units of 10⁻² Wb, against time t in seconds: a straight line from ${a} at t = 0 to ${b} at t = ${tMax} s.`,
          `磁通量 Φ（单位 10⁻² Wb）随时间 t（秒）变化的图像：一条直线，t = 0 时为 ${a}，t = ${tMax} s 时为 ${b}。`,
        ),
      },
    };
  },
};

const changingFieldEmf: KnowledgePointDef = {
  id: "emf-from-a-changing-field",
  title: t("A changing field, and the charge that flows", "磁场变化产生的电动势与通过的电荷量"),
  explanation: t(
    `When the field through a fixed coil of area $S$ changes, $\\Delta\\Phi = S\\,\\Delta B$, so

$$E = nS\\frac{\\Delta B}{\\Delta t}.$$

The **charge** that flows round a circuit of total resistance $R$ while the flux changes is

$$q = I\\,\\Delta t = \\frac{E}{R}\\,\\Delta t = \\frac{n\\,\\Delta\\Phi}{R},$$

which depends only on the **total change** of flux, not on how fast it happens.

> **Watch out.** Areas in $\\mathrm{cm^2}$ must be turned into $\\mathrm{m^2}$: $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$.`,
    `穿过面积为 $S$ 的固定线圈的磁场变化时，$\\Delta\\Phi = S\\,\\Delta B$，所以

$$E = nS\\frac{\\Delta B}{\\Delta t}.$$

磁通量变化过程中，流过总电阻为 $R$ 的电路的**电荷量**为

$$q = I\\,\\Delta t = \\frac{E}{R}\\,\\Delta t = \\frac{n\\,\\Delta\\Phi}{R},$$

它只取决于磁通量的**总变化量**，与变化的快慢无关。

> **注意。** 以 $\\mathrm{cm^2}$ 为单位的面积要化为 $\\mathrm{m^2}$：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["emf", "current", "charge"] as const);
    const n = rng.pick([100, 200, 50, 500]);
    const Scm = Q.of(rng.pick([20, 50, 100, 40, 200]));
    const S = Scm.mul(ten(-4));
    const rate = p(rng.pick(["0.2", "0.5", "1", "2", "0.4"]));
    const E = Q.of(n).mul(S).mul(rate);
    const R = Q.of(rng.pick([2, 4, 5, 10, 8]));
    const coil = t(
      `A coil of ${n} turns, each of area $${show(Scm)}\\ \\mathrm{cm^2}$, lies at right angles to a uniform field`,
      `${n} 匝线圈，每匝面积为 $${show(Scm)}\\ \\mathrm{cm^2}$，垂直于匀强磁场放置`,
    );
    const step = t(
      `The area is $S = ${show(Scm)} \\times 10^{-4} = ${show(S)}\\ \\mathrm{m^2}$, so $E = nS\\frac{\\Delta B}{\\Delta t} = ${n} \\times ${show(S)} \\times ${show(rate)} = ${qty(E, "V")}$.`,
      `面积 $S = ${show(Scm)} \\times 10^{-4} = ${show(S)}\\ \\mathrm{m^2}$，所以 $E = nS\\frac{\\Delta B}{\\Delta t} = ${n} \\times ${show(S)} \\times ${show(rate)} = ${qty(E, "V")}$。`,
    );
    if (ask === "emf")
      return quantityProblem({
        prompt: t(
          `${coil.en}. The field grows steadily at $${show(rate)}\\ \\mathrm{T/s}$. What emf is induced?`,
          `${coil["zh-CN"]}。磁感应强度以 $${show(rate)}\\ \\mathrm{T/s}$ 均匀增大。线圈中的感应电动势是多少？`,
        ),
        answer: E,
        unit: "V",
        mistakes: [
          { value: E.mul(ten(4)), why: t("Turn the area into square metres.", "面积要化为平方米。") },
          { value: E.div(Q.of(n)), why: t("Multiply by the number of turns.", "要乘以匝数。") },
        ],
        solution: t(
          `${step.en}

Only the field changes here; the area and the angle stay the same.

**Check.** One turn gives $${show(S.mul(rate))}\\ \\mathrm{V}$; ${n} turns in series give ${n} times that. ✓`,
          `${step["zh-CN"]}

这里只有磁场在变，面积和角度不变。

**检验。** 一匝产生 $${show(S.mul(rate))}\\ \\mathrm{V}$，${n} 匝串联是它的 ${n} 倍。✓`,
        ),
      });
    if (ask === "current") {
      const I = E.div(R);
      return quantityProblem({
        prompt: t(
          `${coil.en}, and is joined into a circuit of total resistance $${qty(R, "Ω")}$. The field falls steadily at $${show(rate)}\\ \\mathrm{T/s}$. What current flows?`,
          `${coil["zh-CN"]}，接在总电阻为 $${qty(R, "Ω")}$ 的电路中。磁感应强度以 $${show(rate)}\\ \\mathrm{T/s}$ 均匀减小。电路中的电流多大？`,
        ),
        answer: I,
        unit: "A",
        mistakes: [
          { value: I.mul(ten(4)), why: t("Turn the area into square metres.", "面积要化为平方米。") },
          { value: I.div(Q.of(n)), why: t("Multiply by the number of turns.", "要乘以匝数。") },
        ],
        solution: t(
          `${step.en} A falling field induces an emf of the same size as a rising one.

So $I = \\frac{E}{R} = \\frac{${show(E)}}{${show(R)}} = ${qty(I, "A")}$.

**Check.** $IR = ${show(E)}\\ \\mathrm{V}$, the emf. ✓`,
          `${step["zh-CN"]}磁场减小与增大时产生的电动势大小相同。

所以 $I = \\frac{E}{R} = \\frac{${show(E)}}{${show(R)}} = ${qty(I, "A")}$。

**检验。** $IR = ${show(E)}\\ \\mathrm{V}$，等于电动势。✓`,
        ),
      });
    }
    const B = p(rng.pick(["0.2", "0.5", "0.4", "0.8"]));
    const q = Q.of(n).mul(S).mul(B).div(R);
    return quantityProblem({
      prompt: t(
        `${coil.en} of $${qty(B, "T")}$, in a circuit of total resistance $${qty(R, "Ω")}$. The field is switched off. How much charge flows round the circuit?`,
        `${coil["zh-CN"]}，磁感应强度为 $${qty(B, "T")}$，电路总电阻为 $${qty(R, "Ω")}$。撤去磁场，流过电路的电荷量是多少？`,
      ),
      answer: q,
      unit: "C",
      mistakes: [
        { value: q.mul(ten(4)), why: t("Turn the area into square metres.", "面积要化为平方米。") },
        {
          value: q.div(Q.of(n)),
          why: t("$q = \\frac{n\\Delta\\Phi}{R}$: multiply by the number of turns.", "$q = \\frac{n\\Delta\\Phi}{R}$：要乘以匝数。"),
        },
      ],
      solution: t(
        `The flux through each turn falls from $BS$ to zero: $\\Delta\\Phi = ${show(B)} \\times ${show(S)} = ${show(B.mul(S))}\\ \\mathrm{Wb}$. However fast this happens, $q = \\frac{n\\Delta\\Phi}{R}$.

So $q = \\frac{${n} \\times ${show(B.mul(S))}}{${show(R)}} = ${qty(q, "C")}$.

**Check.** The time cancels from $q = \\frac{E}{R}\\Delta t$, which is why none was given. ✓`,
        `每匝的磁通量从 $BS$ 减为零：$\\Delta\\Phi = ${show(B)} \\times ${show(S)} = ${show(B.mul(S))}\\ \\mathrm{Wb}$。无论变化快慢，$q = \\frac{n\\Delta\\Phi}{R}$。

所以 $q = \\frac{${n} \\times ${show(B.mul(S))}}{${show(R)}} = ${qty(q, "C")}$。

**检验。** $q = \\frac{E}{R}\\Delta t$ 中时间约去了，所以题目没有给时间。✓`,
      ),
    });
  },
};

/** faradaysLaw teaches when a current is induced and Faraday's law of induction. */
export const faradaysLaw: TopicDef = {
  id: "faradays-law",
  title: t("Electromagnetic Induction and Faraday's Law", "电磁感应与法拉第电磁感应定律"),
  summary: t(
    "Decide when a changing flux induces a current, and find the induced emf E = nΔΦ/Δt, the current, and the charge that flows.",
    "判断磁通量变化何时产生感应电流，求感应电动势 E = nΔΦ/Δt、电流和通过的电荷量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["magnetic-flux-density-and-flux", "emf-and-internal-resistance"],
  encompasses: [{ topic: "magnetic-flux-density-and-flux", weight: 0.3 }],
  intro: t(
    `Oersted showed in 1820 that a current makes a magnetic field. For eleven years people looked for the reverse, and found nothing, because they used steady magnets.

Faraday saw the trick in 1831: a current appears only while the magnetism **changes**. That discovery runs every power station and every wireless charger.

In this lesson we find when a current is induced and how large the induced emf is.`,
    `1820 年奥斯特发现电流能产生磁场。此后十一年，人们一直在寻找反过来的现象，却一无所获，因为他们用的都是静止的磁铁。

1831 年法拉第找到了关键：只有在磁场**变化**时才会产生电流。这一发现推动着每一座发电站和每一个无线充电器。

这节课学习何时产生感应电流，以及感应电动势有多大。`,
  ),
  knowledgePoints: [whenInduced, faradayEmf, changingFieldEmf],
};

// ---------------------------------------------------------------- Lenz's law

/** RingCase is a magnet and a ring: the pole facing the ring, the magnet's side, which body moves and whether they approach. */
const ringCases: readonly (readonly ["N" | "S", "left" | "right", "magnet" | "ring", "towards" | "away"])[] = [
  ["N", "left", "magnet", "towards"],
  ["S", "right", "magnet", "away"],
  ["S", "left", "ring", "towards"],
  ["N", "right", "ring", "away"],
  ["N", "left", "magnet", "away"],
  ["S", "left", "magnet", "towards"],
  ["N", "right", "magnet", "towards"],
  ["S", "right", "ring", "towards"],
  ["N", "left", "ring", "away"],
  ["S", "left", "magnet", "away"],
  ["N", "right", "ring", "towards"],
  ["S", "right", "magnet", "towards"],
  ["N", "left", "ring", "towards"],
  ["S", "left", "ring", "away"],
  ["N", "right", "magnet", "away"],
  ["S", "right", "ring", "away"],
];

/** ringMotion describes the motion in a magnet-and-ring case. */
function ringMotion(pole: "N" | "S", mover: "magnet" | "ring", motion: "towards" | "away"): Text {
  const facing = t(`its ${pole} pole facing the ring`, `${pole} 极对着圆环`);
  if (mover === "magnet")
    return t(
      `A bar magnet, ${facing.en}, is moved ${motion === "towards" ? "towards" : "away from"} a closed metal ring along the ring's axis`,
      `条形磁铁${facing["zh-CN"]}，沿圆环的轴线${motion === "towards" ? "靠近" : "远离"}闭合金属圆环`,
    );
  return t(
    `A closed metal ring is moved along its axis ${motion === "towards" ? "towards" : "away from"} a fixed bar magnet, which has its ${pole} pole facing the ring`,
    `闭合金属圆环沿轴线${motion === "towards" ? "靠近" : "远离"}固定的条形磁铁，磁铁的 ${pole} 极对着圆环`,
  );
}

const ringFigure = (pole: "N" | "S", side: "left" | "right", mover: "magnet" | "ring", motion: "towards" | "away") => ({
  svg: magnetAndRing({ pole, side, mover, motion }),
  alt: t(
    `A bar magnet on the ${side}, its ${pole} pole facing a metal ring on their common axis; the ${mover} moves ${motion === "towards" ? "towards" : "away from"} the other.`,
    `条形磁铁在${side === "left" ? "左" : "右"}侧，${pole} 极对着同一轴线上的金属圆环；${mover === "magnet" ? "磁铁" : "圆环"}${motion === "towards" ? "靠近" : "远离"}另一个。`,
  ),
});

const lenzDirection: KnowledgePointDef = {
  id: "direction-from-lenzs-law",
  title: t("The direction of an induced current", "感应电流的方向"),
  explanation: t(
    `**Lenz's law**: the induced current flows so that its own magnetic field **opposes the change of flux** that causes it.

1. Find the direction of the original field through the loop, and whether its flux is growing or shrinking.
2. The induced field points **against** the original field if the flux grows, and **along** it if it shrinks.
3. Use the right-hand rule for a loop to turn the induced field into a current.

A magnet approaching a ring makes the near face of the ring the **same** pole as the approaching one, so they repel; a magnet moving away leaves the **opposite** pole, so they attract. Seen from a face, an anticlockwise current makes that face a north pole, a clockwise one a south pole.

> **Watch out.** The induced field opposes the **change**, not the field itself: when the flux shrinks, it points the same way as the original field.`,
    `**楞次定律**：感应电流的磁场总要**阻碍引起感应电流的磁通量的变化**。

1. 确定原磁场穿过线圈的方向，以及磁通量是增大还是减小。
2. 磁通量增大时，感应电流的磁场与原磁场**反向**；减小时，与原磁场**同向**。
3. 用安培定则（右手螺旋定则）由感应电流的磁场确定电流方向。

磁铁靠近圆环时，圆环近端出现与靠近的磁极**相同**的磁极，两者相斥；磁铁远离时，近端出现**相反**的磁极，两者相吸。对着某一面看，逆时针的电流使这一面成为 N 极，顺时针的电流使它成为 S 极。

> **注意。** 感应磁场阻碍的是磁通量的**变化**，而不是原磁场本身：磁通量减小时，感应磁场与原磁场同向。`,
  ),
  generate(rng) {
    const [pole, side, mover, motion] = rng.cycle(ringCases);
    const approach = motion === "towards";
    // The ring's near face takes the facing pole when they approach and the other pole when they part; seen from that face, a north face has an anticlockwise current.
    const nearFace = approach ? pole : pole === "N" ? "S" : "N";
    const answer: Sense = nearFace === "N" ? "anticlockwise" : "clockwise";
    const flux = t(
      `The magnet's field through the ring points ${pole === "N" ? "away from" : "towards"} the magnet, and its flux ${approach ? "grows" : "shrinks"} as they ${approach ? "close" : "part"}.`,
      `磁铁穿过圆环的磁场方向${pole === "N" ? "背离" : "指向"}磁铁，两者${approach ? "靠近" : "远离"}时磁通量${approach ? "增大" : "减小"}。`,
    );
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `${ringMotion(pole, mover, motion).en}, as shown. Seen from the magnet's side, which way does the induced current flow round the ring?`,
          `${ringMotion(pole, mover, motion)["zh-CN"]}，如图所示。从磁铁一侧看，圆环中的感应电流沿什么方向？`,
        ),
        ...senseOptions(
          answer,
          t(
            "Find whether the flux grows or shrinks, then make the induced field oppose that change.",
            "先判断磁通量增大还是减小，再让感应磁场阻碍这一变化。",
          ),
        ),
        solution: t(
          `${flux.en} The induced field must ${approach ? "oppose the growth" : "make up the loss"}, pointing ${nearFace === "N" ? "towards" : "away from"} the magnet, so the ring's face towards the magnet becomes a${nearFace === "N" ? " north" : " south"} pole.

Seen from that face, a ${nearFace === "N" ? "north" : "south"} pole has a${nearFace === "N" ? "n anticlockwise" : " clockwise"} current. So the current is **${senseText[answer].en.toLowerCase()}**.

**Check.** ${approach ? "Like poles face each other, so the ring repels the approaching magnet" : "Unlike poles face each other, so the ring holds back the departing magnet"}, opposing the motion as Lenz's law requires. ✓`,
          `${flux["zh-CN"]}感应磁场要${approach ? "阻碍它增大" : "阻碍它减小"}，方向${nearFace === "N" ? "指向" : "背离"}磁铁，所以圆环朝向磁铁的一面成为 ${nearFace} 极。

从这一面看，${nearFace} 极对应${nearFace === "N" ? "逆时针" : "顺时针"}的电流。所以电流沿**${senseText[answer]["zh-CN"]}**方向。

**检验。** ${approach ? "同名磁极相对，圆环排斥靠近的磁铁" : "异名磁极相对，圆环吸引远离的磁铁"}，阻碍相对运动，符合楞次定律。✓`,
        ),
      }),
      figure: ringFigure(pole, side, mover, motion),
    };
  },
};

const lenzForces: KnowledgePointDef = {
  id: "induced-currents-oppose-motion",
  title: t("Induced currents oppose the motion", "感应电流阻碍相对运动"),
  explanation: t(
    `Lenz's law has a mechanical form: the forces of an induced current **oppose the relative motion** that causes it. In short, "**come, and be pushed back; go, and be held**":

- a magnet and a ring that **approach** each other **repel**;
- a magnet and a ring that **move apart** **attract**.

This is the conservation of energy at work. The electrical energy of the induced current comes from the work done against these forces; if the forces helped the motion, energy would appear from nothing.

> **Watch out.** Only the **relative** motion counts: moving the ring towards a fixed magnet gives the same repulsion as moving the magnet towards the ring.`,
    `楞次定律也可以从力的角度表述：感应电流受到的作用力总是**阻碍引起感应电流的相对运动**，简单地说就是"**来拒去留**"：

- 磁铁与圆环**相互靠近**时，两者**相斥**；
- 磁铁与圆环**相互远离**时，两者**相吸**。

这是能量守恒的体现。感应电流的电能来自克服这些力所做的功；如果这些力帮助运动，能量就会凭空产生。

> **注意。** 只看**相对**运动：圆环靠近固定的磁铁，与磁铁靠近圆环一样，两者相斥。`,
  ),
  generate(rng) {
    const [pole, side, mover, motion] = rng.cycle(ringCases.slice(4).concat(ringCases.slice(0, 4)));
    const approach = motion === "towards";
    const on = rng.pick(["ring", "magnet"] as const);
    const label = {
      repel: t("They repel each other", "相互排斥"),
      attract: t("They attract each other", "相互吸引"),
      none: t("There is no force between them", "两者之间没有作用力"),
    } as const;
    const answer = approach ? "repel" : "attract";
    const others = (["repel", "attract", "none"] as const).filter((x) => x !== answer);
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `${ringMotion(pole, mover, motion).en}, as shown. What force acts between the ring and the magnet${on === "ring" ? " while the ring carries its induced current" : ""}?`,
          `${ringMotion(pole, mover, motion)["zh-CN"]}，如图所示。${on === "ring" ? "圆环中有感应电流时，" : ""}圆环与磁铁之间的作用力是怎样的？`,
        ),
        correct: label[answer],
        wrong: others.map((x) => ({
          text: label[x],
          why: t(
            "The induced current's forces oppose the relative motion: come, and be pushed back; go, and be held.",
            "感应电流受的力阻碍相对运动：来拒去留。",
          ),
        })),
        solution: t(
          `The ring and the magnet are ${approach ? "approaching" : "moving apart"}, whichever of them moves. The induced current makes the ring a magnet whose force opposes this relative motion, so it ${approach ? "pushes them apart" : "pulls them together"}.

So **${label[answer].en.toLowerCase()}**. The pole facing the ring, ${pole}, does not change the answer.

**Check.** Work must be done against this force to keep them ${approach ? "approaching" : "parting"}, and that work becomes the energy of the induced current. ✓`,
          `无论哪个在动，圆环与磁铁都在相互${approach ? "靠近" : "远离"}。感应电流使圆环成为磁体，它受的力阻碍这一相对运动，所以${approach ? "把两者推开" : "把两者拉近"}。

所以两者**${label[answer]["zh-CN"]}**。对着圆环的是 ${pole} 极还是另一极，不影响结果。

**检验。** 要保持${approach ? "靠近" : "远离"}，必须克服这个力做功，这些功转化为感应电流的能量。✓`,
        ),
      }),
      figure: ringFigure(pole, side, mover, motion),
    };
  },
};

/** WireLoopCase is a loop beside a long wire: the wire's current, the loop's side, and what changes. */
const wireLoopCases: readonly (readonly ["up" | "down", "left" | "right", "rising" | "falling" | "away" | "towards" | "along"])[] = [
  ["up", "right", "rising"],
  ["down", "left", "away"],
  ["up", "left", "falling"],
  ["down", "right", "towards"],
  ["up", "right", "along"],
  ["down", "right", "rising"],
  ["up", "left", "towards"],
  ["down", "left", "falling"],
  ["up", "right", "away"],
  ["down", "right", "falling"],
  ["up", "left", "rising"],
  ["down", "left", "along"],
  ["up", "left", "away"],
  ["down", "left", "towards"],
];

const loopByWire: KnowledgePointDef = {
  id: "loop-beside-a-straight-wire",
  title: t("A loop beside a straight wire", "直导线旁的线圈"),
  explanation: t(
    `A long straight wire's field circles it: by the right-hand rule, with the current up the page, the field points **into** the page on its right and **out of** it on its left. The field weakens with distance from the wire.

The flux through a loop beside the wire **grows** if the current rises or the loop moves closer, and **shrinks** if the current falls or the loop moves away. Sliding parallel to the wire changes nothing.

Then apply Lenz's law: a growing flux makes an induced field against the wire's field, a shrinking flux one along it. An induced field into the page means a **clockwise** current as drawn; out of the page, **anticlockwise**.

> **Watch out.** Find the wire's field **at the loop**, on the side where the loop is.`,
    `长直导线的磁场环绕导线：由安培定则，电流沿纸面向上时，导线右侧的磁场垂直纸面**向里**，左侧**向外**。离导线越远，磁场越弱。

电流增大或线圈靠近导线时，穿过线圈的磁通量**增大**；电流减小或线圈远离导线时，磁通量**减小**。线圈平行于导线滑动时磁通量不变。

再用楞次定律：磁通量增大时，感应磁场与导线的磁场反向；减小时同向。感应磁场垂直纸面向里，对应图中**顺时针**电流；向外则为**逆时针**。

> **注意。** 要确定**线圈所在处**的磁场方向，即线圈所在一侧的磁场方向。`,
  ),
  generate(rng) {
    const [current, side, change] = rng.cycle(wireLoopCases);
    const field: Dir = cross(current, side);
    const grows = change === "rising" || change === "towards";
    const answer: Sense = change === "along" ? "none" : (grows ? field === "in" : field === "out") ? "anticlockwise" : "clockwise";
    const what = {
      rising: t("The current in the wire increases.", "导线中的电流增大。"),
      falling: t("The current in the wire decreases.", "导线中的电流减小。"),
      away: t("The current is steady, and the loop moves away from the wire.", "电流恒定，线圈远离导线运动。"),
      towards: t("The current is steady, and the loop moves towards the wire.", "电流恒定，线圈向导线靠近。"),
      along: t("The current is steady, and the loop slides parallel to the wire.", "电流恒定，线圈平行于导线滑动。"),
    }[change];
    const motion = change === "away" || change === "towards" ? change : undefined;
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `A long straight wire carries a current ${dirText[current].en}, with a rectangular loop to its ${side} in the plane of the page, as shown. ${what.en} Which way, as drawn, does the induced current flow round the loop?`,
          `长直导线中的电流${dirText[current]["zh-CN"]}，矩形线圈在导线${side === "left" ? "左" : "右"}侧，与导线在同一平面内，如图所示。${what["zh-CN"]}线圈中的感应电流沿什么方向（按图示）？`,
        ),
        ...senseOptions(
          answer,
          t(
            "Find the wire's field at the loop, whether its flux grows or shrinks, then oppose the change.",
            "先确定导线在线圈处的磁场方向和磁通量的增减，再阻碍这一变化。",
          ),
        ),
        solution: t(
          `With the current ${dirText[current].en}, the wire's field on its ${side} points ${dirText[field].en}. ${change === "along" ? "Sliding parallel to the wire keeps the loop at the same distance, so the flux does not change." : `The flux through the loop ${grows ? "grows" : "shrinks"}, so the induced field points ${grows ? "against" : "along"} it, ${dirText[grows ? (field === "in" ? "out" : "in") : field].en}.`}

So ${change === "along" ? "**there is no induced current**" : `the current is **${senseText[answer].en.toLowerCase()}**`}.

**Check.** ${change === "along" ? "No change of flux, no current." : `By the right-hand rule, a${answer === "clockwise" ? " clockwise" : "n anticlockwise"} current makes a field ${answer === "clockwise" ? "into" : "out of"} the page inside the loop, as required.`} ✓`,
          `电流${dirText[current]["zh-CN"]}，导线${side === "left" ? "左" : "右"}侧的磁场${dirText[field]["zh-CN"]}。${change === "along" ? "平行于导线滑动时线圈到导线的距离不变，磁通量不变。" : `穿过线圈的磁通量${grows ? "增大" : "减小"}，感应磁场与它${grows ? "反向" : "同向"}，即${dirText[grows ? (field === "in" ? "out" : "in") : field]["zh-CN"]}。`}

所以${change === "along" ? "**没有感应电流**" : `电流沿**${senseText[answer]["zh-CN"]}**方向`}。

**检验。** ${change === "along" ? "磁通量不变，没有电流。" : `由安培定则，${senseText[answer]["zh-CN"]}的电流在线圈内产生垂直纸面${answer === "clockwise" ? "向里" : "向外"}的磁场，符合要求。`}✓`,
        ),
      }),
      figure: {
        svg: loopNearWire({ current, side, ...(motion && { motion }) }),
        alt: t(
          `A long straight wire with a current ${dirText[current].en} and a rectangular loop to its ${side}${motion ? `, moving ${motion === "away" ? "away from" : "towards"} the wire` : ""}.`,
          `长直导线中电流${dirText[current]["zh-CN"]}，矩形线圈在其${side === "left" ? "左" : "右"}侧${motion ? `，正在${motion === "away" ? "远离" : "靠近"}导线` : ""}。`,
        ),
      },
    };
  },
};

/** lenzsLaw teaches the direction of induced currents by Lenz's law. */
export const lenzsLaw: TopicDef = {
  id: "lenzs-law",
  title: t("Lenz's Law", "楞次定律"),
  summary: t(
    "Find the direction of an induced current from the change it opposes, and the forces by which it opposes relative motion.",
    "由感应电流阻碍的变化确定它的方向，以及它阻碍相对运动的作用力。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["faradays-law"],
  encompasses: [{ topic: "faradays-law", weight: 0.2 }],
  intro: t(
    `Drop a strong magnet down a copper pipe and it falls slowly, as if through honey. Copper is not magnetic, yet something holds the magnet back.

In 1834 Heinrich Lenz gave the rule: an induced current always pushes back against the change that makes it. Nature does not hand out energy for free.

In this lesson we use that rule to find which way induced currents flow and which way their forces act.`,
    `把一块强磁铁扔进铜管，它会慢慢下落，就像在蜂蜜里一样。铜不是磁性材料，却有什么东西在阻碍磁铁。

1834 年楞次总结出规律：感应电流总要阻碍产生它的变化。大自然不会白白送出能量。

这节课用这条规律判断感应电流的方向和它所受作用力的方向。`,
  ),
  knowledgePoints: [lenzDirection, lenzForces, loopByWire],
};

// ---------------------------------------------------------------- motional emf

const rodEmf: KnowledgePointDef = {
  id: "emf-of-a-moving-rod",
  title: t("The emf of a moving rod, E = BLv", "导体棒切割磁感线的电动势 E = BLv"),
  explanation: t(
    `A rod of length $L$ moving at speed $v$ at right angles to itself and to a field $B$ sweeps out area $Lv$ each second, so the flux through any circuit it completes changes at the rate $BLv$:

$$E = BLv.$$

The same comes from the Lorentz force: the free charges in the rod move with it, are pushed along it by $qvB$, and pile up at its ends.

If the velocity makes an angle $\\theta$ with the rod (still at right angles to $B$), only the part of the velocity across the rod, $v\\sin\\theta$, cuts field lines: $E = BLv\\sin\\theta$.

> **Watch out.** $L$ is the length of rod that actually cuts the field, in metres.`,
    `长为 $L$ 的导体棒以速度 $v$ 沿垂直于自身和磁场 $B$ 的方向运动，每秒扫过的面积为 $Lv$，所以它所在回路的磁通量变化率为 $BLv$：

$$E = BLv.$$

也可以用洛伦兹力理解：棒中的自由电荷随棒运动，受到沿棒方向的力 $qvB$，在棒两端积累。

若速度与棒成 $\\theta$ 角（仍与 $B$ 垂直），只有垂直于棒的速度分量 $v\\sin\\theta$ 切割磁感线：$E = BLv\\sin\\theta$。

> **注意。** $L$ 是实际切割磁感线的有效长度，单位为米。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["emf", "speed", "angle", "centimetres"] as const);
    const B = p(rng.pick(["0.5", "0.2", "1", "0.4", "0.8"]));
    const L = p(rng.pick(["0.5", "0.2", "0.4", "1", "0.25"]));
    const v = Q.of(rng.pick([2, 4, 5, 10, 6]));
    const E = B.mul(L).mul(v);
    if (ask === "emf" || ask === "centimetres") {
      const inCm = ask === "centimetres";
      const lengthText = inCm ? `${show(L.div(cm))}\\ \\mathrm{cm}` : qty(L, "m");
      return quantityProblem({
        prompt: t(
          `A straight rod $${lengthText}$ long moves at $${qty(v, "m/s")}$ through a uniform field of $${qty(B, "T")}$, the rod, its velocity and the field all at right angles to one another. What emf is induced between its ends?`,
          `长 $${lengthText}$ 的直导体棒在 $${qty(B, "T")}$ 的匀强磁场中以 $${qty(v, "m/s")}$ 运动，棒、速度和磁场两两垂直。棒两端的感应电动势是多少？`,
        ),
        answer: E,
        unit: "V",
        mistakes: [
          ...(inCm ? [{ value: E.div(cm), why: t("Put the length in metres.", "长度要用米。") }] : []),
          { value: B.mul(v), why: t("Multiply by the length too: $E = BLv$.", "还要乘以长度：$E = BLv$。") },
        ],
        solution: t(
          `Each second the rod sweeps an area $Lv$ across the field, so $E = BLv$${inCm ? `, with $L = ${show(L)}\\ \\mathrm{m}$` : ""}:

$$E = ${show(B)} \\times ${show(L)} \\times ${show(v)} = ${qty(E, "V")}.$$

**Check.** The units agree: $\\mathrm{T \\cdot m \\cdot m/s} = \\mathrm{Wb/s} = \\mathrm{V}$. ✓`,
          `棒每秒在磁场中扫过的面积为 $Lv$，所以 $E = BLv$${inCm ? `，其中 $L = ${show(L)}\\ \\mathrm{m}$` : ""}：

$$E = ${show(B)} \\times ${show(L)} \\times ${show(v)} = ${qty(E, "V")}.$$

**检验。** 单位一致：$\\mathrm{T \\cdot m \\cdot m/s} = \\mathrm{Wb/s} = \\mathrm{V}$。✓`,
        ),
      });
    }
    if (ask === "speed")
      return quantityProblem({
        prompt: t(
          `A rod $${qty(L, "m")}$ long moves at right angles to itself and to a uniform field of $${qty(B, "T")}$. An emf of $${qty(E, "V")}$ is induced between its ends. How fast is it moving?`,
          `长 $${qty(L, "m")}$ 的导体棒沿垂直于自身和磁场的方向在 $${qty(B, "T")}$ 的匀强磁场中运动，两端的感应电动势为 $${qty(E, "V")}$。棒的速度多大？`,
        ),
        answer: v,
        unit: "m/s",
        mistakes: [
          { value: E.mul(B).mul(L), why: t("From $E = BLv$, divide: $v = \\frac{E}{BL}$.", "由 $E = BLv$，应相除：$v = \\frac{E}{BL}$。") },
        ],
        solution: t(
          `From $E = BLv$,

$$v = \\frac{E}{BL} = \\frac{${show(E)}}{${show(B)} \\times ${show(L)}} = ${qty(v, "m/s")}.$$

**Check.** $BLv = ${show(B)} \\times ${show(L)} \\times ${show(v)} = ${show(E)}\\ \\mathrm{V}$. ✓`,
          `由 $E = BLv$，

$$v = \\frac{E}{BL} = \\frac{${show(E)}}{${show(B)} \\times ${show(L)}} = ${qty(v, "m/s")}.$$

**检验。** $BLv = ${show(B)} \\times ${show(L)} \\times ${show(v)} = ${show(E)}\\ \\mathrm{V}$。✓`,
        ),
      });
    const deg = rng.pick([30, 37, 53]);
    const Ea = E.mul(sinOf(deg));
    return quantityProblem({
      prompt: t(
        `A rod $${qty(L, "m")}$ long lies at right angles to a uniform field of $${qty(B, "T")}$ and moves at $${qty(v, "m/s")}$, its velocity at right angles to the field but at $${deg}°$ to the rod.${trigNote(deg).en} What emf is induced between its ends?`,
        `长 $${qty(L, "m")}$ 的导体棒与 $${qty(B, "T")}$ 的匀强磁场垂直，以 $${qty(v, "m/s")}$ 的速度运动，速度与磁场垂直、与棒成 $${deg}°$ 角。${trigNote(deg)["zh-CN"]}棒两端的感应电动势是多少？`,
      ),
      answer: Ea,
      unit: "V",
      mistakes: [
        { value: E, why: t("Only the part of the velocity across the rod cuts field lines.", "只有垂直于棒的速度分量切割磁感线。") },
        {
          value: deg === 30 ? sci(E.toNumber() * Math.cos(Math.PI / 6)) : E.mul(cosines[deg] ?? Q.one),
          why: t(
            "The part across the rod is $v\\sin\\theta$, with $\\theta$ the angle to the rod.",
            "垂直于棒的分量是 $v\\sin\\theta$，$\\theta$ 是速度与棒的夹角。",
          ),
        },
      ],
      solution: t(
        `The part of the velocity along the rod moves it along itself and sweeps no area; only $v\\sin ${deg}° = ${show(v.mul(sinOf(deg)))}\\ \\mathrm{m/s}$ across it counts.

So $E = BLv\\sin\\theta = ${show(B)} \\times ${show(L)} \\times ${show(v)} \\times ${show(sinOf(deg))} = ${qty(Ea, "V")}$.

**Check.** The emf is less than $BLv = ${show(E)}\\ \\mathrm{V}$, as the rod moves partly along itself. ✓`,
        `沿棒方向的速度分量只让棒沿自身滑动，不扫过面积；只有垂直于棒的分量 $v\\sin ${deg}° = ${show(v.mul(sinOf(deg)))}\\ \\mathrm{m/s}$ 有效。

所以 $E = BLv\\sin\\theta = ${show(B)} \\times ${show(L)} \\times ${show(v)} \\times ${show(sinOf(deg))} = ${qty(Ea, "V")}$。

**检验。** 电动势小于 $BLv = ${show(E)}\\ \\mathrm{V}$，因为棒有一部分沿自身方向运动。✓`,
      ),
    });
  },
};

/** RodCase is a rod on rails: the field, the rod's velocity and what is asked. */
const rodCases: readonly (readonly ["in" | "out", "left" | "right", "rod" | "potential" | "resistor"])[] = [
  ["in", "right", "rod"],
  ["out", "right", "potential"],
  ["in", "left", "resistor"],
  ["out", "left", "rod"],
  ["in", "right", "potential"],
  ["out", "right", "resistor"],
  ["in", "left", "rod"],
  ["out", "left", "potential"],
  ["in", "right", "resistor"],
  ["out", "right", "rod"],
  ["in", "left", "potential"],
  ["out", "left", "resistor"],
];

const rodDirection: KnowledgePointDef = {
  id: "right-hand-rule-for-a-moving-rod",
  title: t("The right-hand rule for a moving rod", "右手定则"),
  explanation: t(
    `For a rod cutting field lines, the **right-hand rule** gives the induced current: hold the right hand flat with the field lines entering the palm and the thumb along the rod's velocity; the **fingers** point along the induced current in the rod.

The rod is the **source** of the circuit. Inside a source, current flows from the negative end to the positive end, so the end the current flows **towards** is at the **higher potential**. Outside the rod, through the resistor, the current flows from that end back round to the other.

> **Watch out.** Use the right hand for the current a motion induces (generators); the left hand is for the force on a current (motors).`,
    `导体棒切割磁感线时，用**右手定则**判断感应电流的方向：伸开右手，让磁感线垂直穿入手心，大拇指指向导体运动的方向，**四指**所指就是棒中感应电流的方向。

导体棒相当于电路中的**电源**。在电源内部，电流从负极流向正极，所以电流**流向**的那一端**电势高**。在棒外，电流从这一端经过电阻流回另一端。

> **注意。** 由运动判断感应电流（发电机）用右手；判断电流受力（电动机）用左手。`,
  ),
  generate(rng) {
    const [field, velocity, ask] = rng.cycle(rodCases);
    const inRod = cross(velocity, field) as "up" | "down";
    const fromBToA = inRod === "up";
    const higher = fromBToA ? "a" : "b";
    const throughR = fromBToA ? "down" : "up";
    const setup = t(
      `Two rails joined at the left by a resistor R lie in a uniform field ${dirText[field].en}. A rod ab across them, a on the upper rail, moves ${dirText[velocity].en}, as shown.`,
      `两根导轨左端接电阻 R，处在${dirText[field]["zh-CN"]}的匀强磁场中。导体棒 ab 横跨导轨，a 在上方导轨上，棒${dirText[velocity]["zh-CN"]}运动，如图所示。`,
    );
    const why = t(
      "Use the right hand: field into the palm, thumb along the velocity, fingers along the current in the rod.",
      "用右手定则：磁感线穿入手心，大拇指指向运动方向，四指指向棒中电流方向。",
    );
    const rule = t(
      `By the right-hand rule, with the field ${dirText[field].en} entering the palm and the thumb ${dirText[velocity].en}, the fingers point ${dirText[inRod].en}: the current in the rod flows from ${fromBToA ? "b to a" : "a to b"}.`,
      `由右手定则，磁感线${dirText[field]["zh-CN"]}穿入手心，大拇指${dirText[velocity]["zh-CN"]}，四指${dirText[inRod]["zh-CN"]}：棒中电流从 ${fromBToA ? "b 流向 a" : "a 流向 b"}。`,
    );
    const options =
      ask === "rod"
        ? {
            prompt: t("Which way does the induced current flow in the rod?", "棒中感应电流沿什么方向？"),
            all: {
              yes: t(`From ${fromBToA ? "b to a" : "a to b"}`, `从 ${fromBToA ? "b 到 a" : "a 到 b"}`),
              no: t(`From ${fromBToA ? "a to b" : "b to a"}`, `从 ${fromBToA ? "a 到 b" : "b 到 a"}`),
              none: t("No current flows", "没有电流"),
            },
          }
        : ask === "potential"
          ? {
              prompt: t("Which end of the rod is at the higher potential?", "棒的哪一端电势高？"),
              all: {
                yes: t(`End ${higher}`, `${higher} 端`),
                no: t(`End ${higher === "a" ? "b" : "a"}`, `${higher === "a" ? "b" : "a"} 端`),
                none: t("Both ends are at the same potential", "两端电势相等"),
              },
            }
          : {
              prompt: t("Which way does the current flow through the resistor R?", "通过电阻 R 的电流沿什么方向？"),
              all: {
                yes: t(`${throughR === "down" ? "Down" : "Up"} the page`, `沿纸面向${throughR === "down" ? "下" : "上"}`),
                no: t(`${throughR === "down" ? "Up" : "Down"} the page`, `沿纸面向${throughR === "down" ? "上" : "下"}`),
                none: t("No current flows through R", "R 中没有电流"),
              },
            };
    const finish =
      ask === "rod"
        ? t("", "")
        : ask === "potential"
          ? t(
              ` The rod is the source, and inside a source current flows towards the positive end, so end ${higher} is at the higher potential.`,
              `棒相当于电源，电源内部电流流向正极，所以 ${higher} 端电势高。`,
            )
          : t(
              ` The current leaves the rod at ${higher}, runs along the ${higher === "a" ? "upper" : "lower"} rail to R and passes through it ${dirText[throughR].en}.`,
              `电流从 ${higher} 端流出，沿${higher === "a" ? "上" : "下"}方导轨流到 R，${dirText[throughR]["zh-CN"]}通过 R。`,
            );
    return {
      ...choiceProblem(rng, {
        prompt: t(`${setup.en} ${options.prompt.en}`, `${setup["zh-CN"]}${options.prompt["zh-CN"]}`),
        correct: options.all.yes,
        wrong: [
          { text: options.all.no, why },
          {
            text: options.all.none,
            why: t("The rod cuts field lines in a closed circuit, so a current flows.", "棒在闭合回路中切割磁感线，有电流。"),
          },
        ],
        solution: t(
          `${rule.en}${finish.en}

So the answer is **${options.all.yes.en}**.

**Check.** By the left-hand rule the field pushes on this current ${dirText[velocity === "left" ? "right" : "left"].en}, against the motion, as Lenz's law requires. ✓`,
          `${rule["zh-CN"]}${finish["zh-CN"]}

所以答案是**${options.all.yes["zh-CN"]}**。

**检验。** 由左手定则，磁场对这一电流的作用力${dirText[velocity === "left" ? "right" : "left"]["zh-CN"]}，阻碍运动，符合楞次定律。✓`,
        ),
      }),
      figure: {
        svg: rails({ field, source: "resistor", velocity }),
        alt: t(
          `Two horizontal rails joined at the left by a resistor R, in a field ${dirText[field].en}; a rod ab across them moves ${dirText[velocity].en}.`,
          `两根水平导轨左端接电阻 R，处在${dirText[field]["zh-CN"]}的磁场中；导体棒 ab 横跨导轨，${dirText[velocity]["zh-CN"]}运动。`,
        ),
      },
    };
  },
};

const rodCircuit: KnowledgePointDef = {
  id: "current-and-force-on-a-moving-rod",
  title: t("Current, force and power for a moving rod", "运动导体棒的电流、安培力和功率"),
  explanation: t(
    `A rod of resistance $r$ moving on rails joined by a resistor $R$ is a source of emf $E = BLv$ and internal resistance $r$:

$$I = \\frac{BLv}{R + r}, \\qquad U_R = IR.$$

The current in the rod feels a force $F = BIL = \\frac{B^2L^2v}{R+r}$ **against** its motion. To keep it moving steadily, an outside force must balance this, doing work at the rate $Fv$, which equals the electrical power $EI = I^2(R+r)$ produced.

> **Watch out.** The voltage across $R$ is less than the emf: some of the emf is used inside the rod.`,
    `电阻为 $r$ 的导体棒在接有电阻 $R$ 的导轨上运动，相当于电动势 $E = BLv$、内阻为 $r$ 的电源：

$$I = \\frac{BLv}{R + r}, \\qquad U_R = IR.$$

棒中电流受到安培力 $F = BIL = \\frac{B^2L^2v}{R+r}$，方向**阻碍**棒的运动。要使棒匀速运动，外力必须与它平衡，外力做功的功率 $Fv$ 等于产生的电功率 $EI = I^2(R+r)$。

> **注意。** 电阻 $R$ 两端的电压小于电动势，因为有一部分电动势降在棒的内阻上。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["current", "force", "power", "voltage"] as const);
    const B = p(rng.pick(["0.5", "1", "0.4", "0.2"]));
    const L = p(rng.pick(["0.5", "0.4", "1", "0.2"]));
    const v = Q.of(rng.pick([2, 4, 5, 10]));
    const [R, r] = rng
      .pick([
        [3, 1],
        [4, 1],
        [8, 2],
        [9, 1],
        [1.5, 0.5],
      ] as const)
      .map((x) => sci(x)) as [Q, Q];
    const E = B.mul(L).mul(v);
    const I = E.div(R.add(r));
    const F = B.mul(I).mul(L);
    const P = F.mul(v);
    const U = I.mul(R);
    const setup = t(
      `Smooth rails $${qty(L, "m")}$ apart, joined by a resistor of $${qty(R, "Ω")}$, lie at right angles to a uniform field of $${qty(B, "T")}$. A rod of resistance $${qty(r, "Ω")}$ slides along them at a steady $${qty(v, "m/s")}$.`,
      `间距 $${qty(L, "m")}$ 的光滑导轨接有 $${qty(R, "Ω")}$ 的电阻，垂直于 $${qty(B, "T")}$ 的匀强磁场放置。电阻为 $${qty(r, "Ω")}$ 的导体棒沿导轨以 $${qty(v, "m/s")}$ 匀速滑动。`,
    );
    const step = t(
      `The emf is $E = BLv = ${show(B)} \\times ${show(L)} \\times ${show(v)} = ${qty(E, "V")}$, and the current is $I = \\frac{E}{R + r} = \\frac{${show(E)}}{${show(R.add(r))}} = ${qty(I, "A")}$.`,
      `电动势 $E = BLv = ${show(B)} \\times ${show(L)} \\times ${show(v)} = ${qty(E, "V")}$，电流 $I = \\frac{E}{R + r} = \\frac{${show(E)}}{${show(R.add(r))}} = ${qty(I, "A")}$。`,
    );
    const noR = t("The rod's own resistance is in the circuit too: divide by $R + r$.", "棒的电阻也在电路中：要除以 $R + r$。");
    if (ask === "current")
      return quantityProblem({
        prompt: t(`${setup.en} What current flows?`, `${setup["zh-CN"]}电路中的电流多大？`),
        answer: I,
        unit: "A",
        mistakes: [{ value: E.div(R), why: noR }],
        solution: t(
          `${step.en}

The rod acts as a cell of emf $BLv$ with internal resistance $r$.

**Check.** $I(R + r) = ${show(I)} \\times ${show(R.add(r))} = ${show(E)}\\ \\mathrm{V} = E$. ✓`,
          `${step["zh-CN"]}

导体棒相当于电动势为 $BLv$、内阻为 $r$ 的电源。

**检验。** $I(R + r) = ${show(I)} \\times ${show(R.add(r))} = ${show(E)}\\ \\mathrm{V} = E$。✓`,
        ),
      });
    if (ask === "force")
      return quantityProblem({
        prompt: t(`${setup.en} What outside force keeps the rod moving steadily?`, `${setup["zh-CN"]}使棒匀速运动的外力多大？`),
        answer: F,
        unit: "N",
        mistakes: [{ value: B.mul(E.div(R)).mul(L), why: noR }],
        solution: t(
          `${step.en}

The field pushes on the current with $F = BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}$ against the motion; at steady speed the outside force balances it.

**Check.** $\\frac{B^2L^2v}{R + r} = \\frac{${show(B.mul(B).mul(L).mul(L))} \\times ${show(v)}}{${show(R.add(r))}} = ${show(F)}\\ \\mathrm{N}$. ✓`,
          `${step["zh-CN"]}

磁场对电流的安培力 $F = BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}$，阻碍运动；匀速时外力与它平衡。

**检验。** $\\frac{B^2L^2v}{R + r} = \\frac{${show(B.mul(B).mul(L).mul(L))} \\times ${show(v)}}{${show(R.add(r))}} = ${show(F)}\\ \\mathrm{N}$。✓`,
        ),
      });
    if (ask === "power")
      return quantityProblem({
        prompt: t(`${setup.en} At what rate does the outside force do work on the rod?`, `${setup["zh-CN"]}外力对棒做功的功率是多少？`),
        answer: P,
        unit: "W",
        mistakes: [
          {
            value: I.mul(I).mul(R),
            why: t("That is the power in R alone; the rod's resistance heats too.", "那只是 R 中的功率；棒的电阻也发热。"),
          },
          { value: F, why: t("Power is force times speed.", "功率等于力乘以速度。") },
        ],
        solution: t(
          `${step.en} The force on the rod is $F = BIL = ${qty(F, "N")}$, balanced by the outside force.

So its power is $P = Fv = ${show(F)} \\times ${show(v)} = ${qty(P, "W")}$.

**Check.** The electrical power is $EI = ${show(E)} \\times ${show(I)} = ${show(E.mul(I))}\\ \\mathrm{W}$, the same: the work becomes heat in $R$ and in the rod. ✓`,
          `${step["zh-CN"]}棒受的安培力 $F = BIL = ${qty(F, "N")}$，与外力平衡。

所以外力的功率 $P = Fv = ${show(F)} \\times ${show(v)} = ${qty(P, "W")}$。

**检验。** 电功率 $EI = ${show(E)} \\times ${show(I)} = ${show(E.mul(I))}\\ \\mathrm{W}$，两者相等：外力做的功转化为 $R$ 和棒中的焦耳热。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(`${setup.en} What is the voltage across the resistor?`, `${setup["zh-CN"]}电阻两端的电压是多少？`),
      answer: U,
      unit: "V",
      mistakes: [
        {
          value: E,
          why: t("Part of the emf is used inside the rod: $U = IR$, not $E$.", "一部分电动势降在棒的内阻上：$U = IR$，而不是 $E$。"),
        },
      ],
      solution: t(
        `${step.en}

So the voltage across the resistor is $U = IR = ${show(I)} \\times ${show(R)} = ${qty(U, "V")}$.

**Check.** The rest, $Ir = ${show(I.mul(r))}\\ \\mathrm{V}$, is used inside the rod: $${show(U)} + ${show(I.mul(r))} = ${show(E)}\\ \\mathrm{V}$. ✓`,
        `${step["zh-CN"]}

所以电阻两端的电压 $U = IR = ${show(I)} \\times ${show(R)} = ${qty(U, "V")}$。

**检验。** 其余的 $Ir = ${show(I.mul(r))}\\ \\mathrm{V}$ 降在棒上：$${show(U)} + ${show(I.mul(r))} = ${show(E)}\\ \\mathrm{V}$。✓`,
      ),
    });
  },
};

/** motionalEmf teaches the emf of a rod cutting field lines, its direction and the circuit it drives. */
export const motionalEmf: TopicDef = {
  id: "motional-emf",
  title: t("Motional emf", "导体切割磁感线产生的电动势"),
  summary: t(
    "Find the emf E = BLv of a moving rod, its direction by the right-hand rule, and the current, force and power in the circuit it drives.",
    "求运动导体棒的电动势 E = BLv，用右手定则判断方向，并求它所驱动电路中的电流、安培力和功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lenzs-law", "force-on-a-current-carrying-wire"],
  encompasses: [{ topic: "faradays-law", weight: 0.3 }],
  intro: t(
    `Slide a metal rod across two rails in a magnetic field, and it becomes a battery. Push harder, it gives more voltage; stop, and the voltage is gone.

This is the simplest generator there is, and every large generator works the same way: conductors sweeping through a field.

In this lesson we find the emf of a moving rod, which way its current flows, and the force that resists it.`,
    `让金属棒在磁场中沿两根导轨滑动，它就变成了电池。推得越快，电压越大；停下来，电压就消失了。

这是最简单的发电机。所有大型发电机都是同样的原理：导体在磁场中切割磁感线。

这节课求运动导体棒的电动势、电流方向，以及阻碍它运动的力。`,
  ),
  knowledgePoints: [rodEmf, rodDirection, rodCircuit],
};

// ---------------------------------------------------------------- rods sliding on rails

const terminalSpeed: KnowledgePointDef = {
  id: "terminal-speed-of-a-rod",
  title: t("The terminal speed of a rod", "导体棒的收尾速度"),
  explanation: t(
    `A rod driven along rails by a steady force speeds up, but as it does, the magnetic force $\\frac{B^2L^2v}{R}$ against it grows (with $R$ the total resistance). Its acceleration

$$a = \\frac{F - \\frac{B^2L^2v}{R}}{m}$$

falls towards zero, and the rod approaches a **terminal speed** at which the forces balance:

$$F = \\frac{B^2L^2v_{\\mathrm{t}}}{R} \\;\\Rightarrow\\; v_{\\mathrm{t}} = \\frac{FR}{B^2L^2}.$$

The driving force may be a pull, the weight $mg$ of a rod falling between vertical rails, or $mg\\sin\\theta$ for a rod sliding down smooth sloping rails with the field at right angles to the slope.

> **Watch out.** $B$ and $L$ are both squared: one $BL$ comes from the emf, the other from the force $BIL$.`,
    `导体棒在恒力作用下沿导轨加速，但速度越大，阻碍它的安培力 $\\frac{B^2L^2v}{R}$ 越大（$R$ 为回路总电阻）。它的加速度

$$a = \\frac{F - \\frac{B^2L^2v}{R}}{m}$$

逐渐减小到零，棒趋近于一个**收尾速度**，此时合力为零：

$$F = \\frac{B^2L^2v_{\\mathrm{t}}}{R} \\;\\Rightarrow\\; v_{\\mathrm{t}} = \\frac{FR}{B^2L^2}.$$

动力可以是拉力、在竖直导轨间下落的棒的重力 $mg$，或者在光滑倾斜导轨上下滑、磁场垂直于斜面时的 $mg\\sin\\theta$。

> **注意。** $B$ 和 $L$ 都要平方：一个 $BL$ 来自电动势，另一个来自安培力 $BIL$。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["pulled", "falls", "slope", "acceleration"] as const);
    const B = p(rng.pick(["0.5", "1", "0.4", "0.2"]));
    const L = p(rng.pick(["0.5", "0.4", "1", "0.2"]));
    const R = Q.of(rng.pick([1, 2, 4, 5]));
    const m = p(rng.pick(["0.1", "0.2", "0.05", "0.02"]));
    const k = B.mul(B).mul(L).mul(L).div(R);
    const rails2 = t(
      `rails $${qty(L, "m")}$ apart in a uniform field of $${qty(B, "T")}$ at right angles to them, with a total resistance of $${qty(R, "Ω")}$ in the circuit`,
      `间距 $${qty(L, "m")}$ 的导轨处在与之垂直的 $${qty(B, "T")}$ 匀强磁场中，回路总电阻为 $${qty(R, "Ω")}$`,
    );
    const squared = t("Square both $B$ and $L$: $F = \\frac{B^2L^2v}{R}$.", "$B$ 和 $L$ 都要平方：$F = \\frac{B^2L^2v}{R}$。");
    if (ask === "acceleration") {
      const F = p(rng.pick(["0.2", "0.4", "0.5", "1"]));
      const vt = F.div(k);
      const v = vt.div(Q.of(rng.pick([2, 4, 5])));
      const a = F.sub(k.mul(v)).div(m);
      return {
        ...quantityProblem({
          prompt: t(
            `A rod of mass $${qty(m, "kg")}$ lies across smooth horizontal ${rails2.en}. A steady force of $${qty(F, "N")}$ pulls it along. What is its acceleration when its speed is $${qty(v, "m/s")}$?`,
            `质量 $${qty(m, "kg")}$ 的导体棒放在光滑水平导轨上，${rails2["zh-CN"]}。用 $${qty(F, "N")}$ 的恒力拉棒。棒的速度为 $${qty(v, "m/s")}$ 时，加速度多大？`,
          ),
          answer: a,
          unit: "m/s^2",
          mistakes: [
            {
              value: F.div(m),
              why: t("The magnetic force against the rod grows with its speed; subtract it.", "阻碍棒的安培力随速度增大，要减去它。"),
            },
            { value: F.sub(B.mul(L).mul(v).div(R)).div(m), why: squared },
          ],
          solution: t(
            `At $${show(v)}\\ \\mathrm{m/s}$ the magnetic force is $\\frac{B^2L^2v}{R} = ${show(k)} \\times ${show(v)} = ${qty(k.mul(v), "N")}$, against the motion.

So $a = \\frac{F - F_B}{m} = \\frac{${show(F)} - ${show(k.mul(v))}}{${show(m)}} = ${qty(a, "m/s^2")}$.

**Check.** The rod is still below its terminal speed $\\frac{FR}{B^2L^2} = ${show(vt)}\\ \\mathrm{m/s}$, so it is still speeding up. ✓`,
            `速度为 $${show(v)}\\ \\mathrm{m/s}$ 时，安培力 $\\frac{B^2L^2v}{R} = ${show(k)} \\times ${show(v)} = ${qty(k.mul(v), "N")}$，阻碍运动。

所以 $a = \\frac{F - F_B}{m} = \\frac{${show(F)} - ${show(k.mul(v))}}{${show(m)}} = ${qty(a, "m/s^2")}$。

**检验。** 棒的速度仍小于收尾速度 $\\frac{FR}{B^2L^2} = ${show(vt)}\\ \\mathrm{m/s}$，所以仍在加速。✓`,
          ),
        }),
        figure: {
          svg: rails({ field: "in", source: "resistor", velocity: "right", width: "L" }),
          alt: t(
            "Two horizontal rails joined by a resistor R in a field into the page; a rod across them moves to the right.",
            "两根水平导轨接有电阻 R，处在垂直纸面向里的磁场中；导体棒向右运动。",
          ),
        },
      };
    }
    const deg = rng.pick([30, 37, 53]);
    const driving = ask === "pulled" ? p(rng.pick(["0.2", "0.4", "0.5", "1"])) : ask === "falls" ? m.mul(g) : m.mul(g).mul(sinOf(deg));
    const vt = driving.div(k);
    const prompt =
      ask === "pulled"
        ? t(
            `A rod lies across smooth horizontal ${rails2.en}. A steady force of $${qty(driving, "N")}$ pulls it along from rest. What speed does it approach?`,
            `导体棒放在光滑水平导轨上，${rails2["zh-CN"]}。用 $${qty(driving, "N")}$ 的恒力从静止开始拉棒。棒最终趋近的速度多大？`,
          )
        : ask === "falls"
          ? t(
              `A rod of mass $${qty(m, "kg")}$ falls from rest, sliding without friction between vertical ${rails2.en}. What speed does it approach? Take $g = 10\\ \\mathrm{m/s^2}$.`,
              `质量 $${qty(m, "kg")}$ 的导体棒从静止开始沿竖直导轨无摩擦下滑，${rails2["zh-CN"]}。棒最终趋近的速度多大？取 $g = 10\\ \\mathrm{m/s^2}$。`,
            )
          : t(
              `A rod of mass $${qty(m, "kg")}$ slides from rest down smooth rails sloping at $${deg}°$; the ${rails2.en.replace("at right angles to them", "at right angles to the slope")}.${trigNote(deg).en} What speed does it approach? Take $g = 10\\ \\mathrm{m/s^2}$.`,
              `质量 $${qty(m, "kg")}$ 的导体棒从静止开始沿倾角 $${deg}°$ 的光滑导轨下滑，${rails2["zh-CN"].replace("与之垂直", "垂直于斜面")}。${trigNote(deg)["zh-CN"]}棒最终趋近的速度多大？取 $g = 10\\ \\mathrm{m/s^2}$。`,
            );
    const drive = {
      pulled: t(`the pull, $${qty(driving, "N")}$`, `拉力 $${qty(driving, "N")}$`),
      falls: t(`the weight, $mg = ${qty(driving, "N")}$`, `重力 $mg = ${qty(driving, "N")}$`),
      slope: t(
        `the part of the weight down the slope, $mg\\sin ${deg}° = ${qty(driving, "N")}$`,
        `重力沿斜面的分力 $mg\\sin ${deg}° = ${qty(driving, "N")}$`,
      ),
    }[ask];
    return {
      ...quantityProblem({
        prompt,
        answer: vt,
        unit: "m/s",
        mistakes: [
          { value: driving.mul(R).div(B.mul(L)), why: squared },
          ...(ask === "slope"
            ? [
                {
                  value: m.mul(g).div(k),
                  why: t("Only the part of the weight along the slope drives the rod.", "只有重力沿斜面的分力推动棒。"),
                },
              ]
            : []),
        ],
        solution: t(
          `As the rod speeds up, the magnetic force $\\frac{B^2L^2v}{R}$ against it grows until it balances ${drive.en}. Then

$$v_{\\mathrm{t}} = \\frac{FR}{B^2L^2} = \\frac{${show(driving)} \\times ${show(R)}}{${show(B)}^2 \\times ${show(L)}^2} = ${qty(vt, "m/s")}.$$

**Check.** At this speed $\\frac{B^2L^2v}{R} = ${show(k)} \\times ${show(vt)} = ${show(driving)}\\ \\mathrm{N}$, so the net force is zero. ✓`,
          `棒加速时，阻碍它的安培力 $\\frac{B^2L^2v}{R}$ 不断增大，直到与${drive["zh-CN"]}平衡。此时

$$v_{\\mathrm{t}} = \\frac{FR}{B^2L^2} = \\frac{${show(driving)} \\times ${show(R)}}{${show(B)}^2 \\times ${show(L)}^2} = ${qty(vt, "m/s")}.$$

**检验。** 在这个速度下 $\\frac{B^2L^2v}{R} = ${show(k)} \\times ${show(vt)} = ${show(driving)}\\ \\mathrm{N}$，合力为零。✓`,
        ),
      }),
      ...(ask === "pulled" && {
        figure: {
          svg: rails({ field: "out", source: "resistor", velocity: "right", width: "L" }),
          alt: t(
            "Two horizontal rails joined by a resistor R in a field out of the page; a rod across them moves to the right.",
            "两根水平导轨接有电阻 R，处在垂直纸面向外的磁场中；导体棒向右运动。",
          ),
        },
      }),
    };
  },
};

const rodHeat: KnowledgePointDef = {
  id: "heat-from-a-moving-rod",
  title: t("Energy and heat for a moving rod", "运动导体棒的能量与焦耳热"),
  explanation: t(
    `The magnetic force on a moving rod always opposes its motion, and the work done against it becomes **electrical energy**, then **heat** in the circuit. By the conservation of energy,

$$Q = W_{\\text{driving}} - \\Delta E_k,$$

for example $Q = mgh - \\frac{1}{2}mv^2$ for a rod that falls a height $h$ and reaches speed $v$, or $Q = \\frac{1}{2}mv_0^2$ for a rod that coasts to rest on smooth rails.

The heat is shared in proportion to resistance, as the same current flows through $R$ and the rod's $r$: $Q_R = \\frac{R}{R + r}\\,Q$.

> **Watch out.** Energy methods give the heat without knowing how the current varied; $I^2Rt$ works only for a steady current.`,
    `运动导体棒受到的安培力总是阻碍运动，克服安培力做的功转化为**电能**，再转化为电路中的**焦耳热**。由能量守恒，

$$Q = W_{\\text{动力}} - \\Delta E_k,$$

例如棒下落高度 $h$ 后速度达到 $v$，$Q = mgh - \\frac{1}{2}mv^2$；棒在光滑导轨上滑行直到停止，$Q = \\frac{1}{2}mv_0^2$。

$R$ 与棒的电阻 $r$ 中电流相同，热量按电阻成正比分配：$Q_R = \\frac{R}{R + r}\\,Q$。

> **注意。** 用能量方法不需要知道电流怎样变化；$I^2Rt$ 只适用于恒定电流。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["falls", "pulled", "coasts", "share"] as const);
    const m = p(rng.pick(["0.1", "0.2", "0.5", "0.05"]));
    if (ask === "falls") {
      const h = Q.of(rng.pick([2, 3, 5, 4]));
      const v = Q.of(rng.pick([2, 4, 5, 3]));
      const Qh = m
        .mul(g)
        .mul(h)
        .sub(m.mul(v).mul(v).div(Q.of(2)));
      return quantityProblem({
        prompt: t(
          `A rod of mass $${qty(m, "kg")}$ falls from rest between smooth vertical rails in a magnetic field, joined into a circuit. After falling $${qty(h, "m")}$ it moves at $${qty(v, "m/s")}$. How much heat has been produced in the circuit? Take $g = 10\\ \\mathrm{m/s^2}$.`,
          `质量 $${qty(m, "kg")}$ 的导体棒在磁场中沿光滑竖直导轨从静止开始下滑，与导轨组成闭合回路。下落 $${qty(h, "m")}$ 后速度为 $${qty(v, "m/s")}$。回路中产生的焦耳热是多少？取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
        answer: Qh,
        unit: "J",
        mistakes: [
          {
            value: m.mul(g).mul(h),
            why: t("Part of the lost potential energy became the rod's kinetic energy.", "减少的重力势能有一部分转化成了棒的动能。"),
          },
          {
            value: m.mul(v).mul(v).div(Q.of(2)),
            why: t("The heat is the energy lost, not the kinetic energy gained.", "热量是损失的机械能，而不是获得的动能。"),
          },
        ],
        solution: t(
          `Gravity does work $mgh = ${show(m)} \\times 10 \\times ${show(h)} = ${show(m.mul(g).mul(h))}\\ \\mathrm{J}$, and the rod gains $\\frac{1}{2}mv^2 = ${show(m.mul(v).mul(v).div(Q.of(2)))}\\ \\mathrm{J}$ of kinetic energy.

The rest was done against the magnetic force and became heat: $Q = ${show(m.mul(g).mul(h))} - ${show(m.mul(v).mul(v).div(Q.of(2)))} = ${qty(Qh, "J")}$.

**Check.** The heat is positive and less than $mgh$. ✓`,
          `重力做功 $mgh = ${show(m)} \\times 10 \\times ${show(h)} = ${show(m.mul(g).mul(h))}\\ \\mathrm{J}$，棒获得动能 $\\frac{1}{2}mv^2 = ${show(m.mul(v).mul(v).div(Q.of(2)))}\\ \\mathrm{J}$。

其余部分用于克服安培力做功，转化为焦耳热：$Q = ${show(m.mul(g).mul(h))} - ${show(m.mul(v).mul(v).div(Q.of(2)))} = ${qty(Qh, "J")}$。

**检验。** 热量为正，且小于 $mgh$。✓`,
        ),
      });
    }
    if (ask === "pulled") {
      const F = p(rng.pick(["0.5", "1", "2", "0.8"]));
      const x = Q.of(rng.pick([2, 4, 5, 10]));
      const v = Q.of(rng.pick([2, 3, 4]));
      const Qh = F.mul(x).sub(m.mul(v).mul(v).div(Q.of(2)));
      return quantityProblem({
        prompt: t(
          `A rod of mass $${qty(m, "kg")}$ on smooth horizontal rails in a magnetic field is pulled from rest by a steady force of $${qty(F, "N")}$. After $${qty(x, "m")}$ its speed is $${qty(v, "m/s")}$. How much heat has been produced in the circuit?`,
          `质量 $${qty(m, "kg")}$ 的导体棒放在磁场中的光滑水平导轨上，在 $${qty(F, "N")}$ 的恒力作用下从静止开始运动。运动 $${qty(x, "m")}$ 后速度为 $${qty(v, "m/s")}$。回路中产生的焦耳热是多少？`,
        ),
        answer: Qh,
        unit: "J",
        mistakes: [
          { value: F.mul(x), why: t("Part of the work became the rod's kinetic energy.", "拉力做的功有一部分转化为棒的动能。") },
          {
            value: m.mul(v).mul(v).div(Q.of(2)),
            why: t("The heat is the work not turned into kinetic energy.", "热量是没有转化为动能的那部分功。"),
          },
        ],
        solution: t(
          `The pull does work $Fx = ${show(F)} \\times ${show(x)} = ${show(F.mul(x))}\\ \\mathrm{J}$; the rod gains $\\frac{1}{2}mv^2 = ${show(m.mul(v).mul(v).div(Q.of(2)))}\\ \\mathrm{J}$.

The difference was done against the magnetic force: $Q = ${show(F.mul(x))} - ${show(m.mul(v).mul(v).div(Q.of(2)))} = ${qty(Qh, "J")}$.

**Check.** On smooth rails there is no friction, so the magnetic force is the only other force doing work. ✓`,
          `拉力做功 $Fx = ${show(F)} \\times ${show(x)} = ${show(F.mul(x))}\\ \\mathrm{J}$，棒获得动能 $\\frac{1}{2}mv^2 = ${show(m.mul(v).mul(v).div(Q.of(2)))}\\ \\mathrm{J}$。

差值用于克服安培力做功：$Q = ${show(F.mul(x))} - ${show(m.mul(v).mul(v).div(Q.of(2)))} = ${qty(Qh, "J")}$。

**检验。** 导轨光滑没有摩擦，安培力是唯一做功的其他力。✓`,
        ),
      });
    }
    const v0 = Q.of(rng.pick([2, 4, 5, 6]));
    const total = m.mul(v0).mul(v0).div(Q.of(2));
    if (ask === "coasts")
      return quantityProblem({
        prompt: t(
          `A rod of mass $${qty(m, "kg")}$ is set moving at $${qty(v0, "m/s")}$ along smooth horizontal rails in a magnetic field, joined by a resistor. It slows to rest. How much heat is produced in the circuit?`,
          `质量 $${qty(m, "kg")}$ 的导体棒以 $${qty(v0, "m/s")}$ 的初速度沿磁场中光滑水平导轨运动，导轨接有电阻。棒最终停下。回路中产生的焦耳热是多少？`,
        ),
        answer: total,
        unit: "J",
        mistakes: [{ value: m.mul(v0).mul(v0), why: t("Kinetic energy is $\\frac{1}{2}mv^2$.", "动能是 $\\frac{1}{2}mv^2$。") }],
        solution: t(
          `The only force slowing the rod is the magnetic force on its current, so all its kinetic energy becomes heat.

So $Q = \\frac{1}{2}mv_0^2 = \\frac{1}{2} \\times ${show(m)} \\times ${show(v0)}^2 = ${qty(total, "J")}$.

**Check.** The answer does not depend on $B$ or $R$; they decide only how far and how long the rod slides. ✓`,
          `使棒减速的只有安培力，所以棒的全部动能都转化为焦耳热。

所以 $Q = \\frac{1}{2}mv_0^2 = \\frac{1}{2} \\times ${show(m)} \\times ${show(v0)}^2 = ${qty(total, "J")}$。

**检验。** 结果与 $B$、$R$ 无关；它们只决定棒滑多远、多久。✓`,
        ),
      });
    const [R, r] = rng
      .pick([
        [3, 1],
        [4, 1],
        [2, 2],
        [9, 1],
      ] as const)
      .map((x) => Q.of(x)) as [Q, Q];
    const QR = total.mul(R).div(R.add(r));
    return quantityProblem({
      prompt: t(
        `A rod of mass $${qty(m, "kg")}$ and resistance $${qty(r, "Ω")}$ is set moving at $${qty(v0, "m/s")}$ along smooth horizontal rails in a magnetic field, joined by a resistor of $${qty(R, "Ω")}$. It slows to rest. How much heat is produced in the resistor?`,
        `质量 $${qty(m, "kg")}$、电阻 $${qty(r, "Ω")}$ 的导体棒以 $${qty(v0, "m/s")}$ 的初速度沿磁场中光滑水平导轨运动，导轨接有 $${qty(R, "Ω")}$ 的电阻。棒最终停下。电阻中产生的焦耳热是多少？`,
      ),
      answer: QR,
      unit: "J",
      mistakes: [
        { value: total, why: t("That is the heat in the whole circuit; the rod takes its share.", "那是整个回路的热量；棒也分去一部分。") },
        {
          value: total.mul(r).div(R.add(r)),
          why: t("That is the rod's share; the resistor's is $\\frac{R}{R + r}Q$.", "那是棒的份额；电阻的份额是 $\\frac{R}{R + r}Q$。"),
        },
      ],
      solution: t(
        `All the kinetic energy becomes heat: $Q = \\frac{1}{2}mv_0^2 = ${show(total)}\\ \\mathrm{J}$. The same current flows through $R$ and the rod at every moment, so the heat divides in proportion to resistance.

So $Q_R = \\frac{R}{R + r}\\,Q = \\frac{${show(R)}}{${show(R.add(r))}} \\times ${show(total)} = ${qty(QR, "J")}$.

**Check.** The rod gets $${show(total.sub(QR))}\\ \\mathrm{J}$, and the two add up to $${show(total)}\\ \\mathrm{J}$. ✓`,
        `全部动能转化为焦耳热：$Q = \\frac{1}{2}mv_0^2 = ${show(total)}\\ \\mathrm{J}$。任一时刻 $R$ 和棒中电流相同，热量按电阻成正比分配。

所以 $Q_R = \\frac{R}{R + r}\\,Q = \\frac{${show(R)}}{${show(R.add(r))}} \\times ${show(total)} = ${qty(QR, "J")}$。

**检验。** 棒分得 $${show(total.sub(QR))}\\ \\mathrm{J}$，两者之和为 $${show(total)}\\ \\mathrm{J}$。✓`,
      ),
    });
  },
};

const rodCharge: KnowledgePointDef = {
  id: "charge-through-a-rod-circuit",
  title: t("The charge that flows, and how far a rod coasts", "通过的电荷量与导体棒滑行的距离"),
  explanation: t(
    `As a rod moves a distance $x$ along rails $L$ apart, the flux through the circuit changes by $BLx$, so the charge that flows is

$$q = \\frac{\\Delta\\Phi}{R} = \\frac{BLx}{R},$$

with $R$ the total resistance, however the speed varied.

For a rod coasting to rest from speed $v_0$ with no other horizontal force, the impulse of the magnetic force $BIL$ over the whole motion is $BLq$, which must equal its loss of momentum: $BLq = mv_0$. Putting the two together gives the distance it slides, $x = \\frac{mv_0R}{B^2L^2}$.

> **Watch out.** The magnetic force changes as the rod slows, so use impulse and charge, not $F = ma$ with a constant force.`,
    `导体棒沿间距为 $L$ 的导轨运动距离 $x$ 时，回路的磁通量变化 $BLx$，所以通过的电荷量

$$q = \\frac{\\Delta\\Phi}{R} = \\frac{BLx}{R},$$

$R$ 为回路总电阻，与速度怎样变化无关。

导体棒以初速度 $v_0$ 滑行直到停止、不受其他水平力时，整个过程中安培力 $BIL$ 的冲量为 $BLq$，等于棒动量的减少量：$BLq = mv_0$。两式结合，得棒滑行的距离 $x = \\frac{mv_0R}{B^2L^2}$。

> **注意。** 棒减速时安培力不断变化，要用冲量和电荷量求解，不能把它当成恒力用 $F = ma$。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["charge", "distance", "coastCharge", "coastDistance"] as const);
    const B = p(rng.pick(["0.5", "1", "0.4", "0.2"]));
    const L = p(rng.pick(["0.5", "0.4", "1", "0.2"]));
    const R = Q.of(rng.pick([1, 2, 4, 5]));
    const rails2 = t(
      `smooth horizontal rails $${qty(L, "m")}$ apart, at right angles to a uniform field of $${qty(B, "T")}$, with a total resistance of $${qty(R, "Ω")}$ in the circuit`,
      `间距 $${qty(L, "m")}$ 的光滑水平导轨，垂直于 $${qty(B, "T")}$ 的匀强磁场，回路总电阻为 $${qty(R, "Ω")}$`,
    );
    if (ask === "charge" || ask === "distance") {
      const x = Q.of(rng.pick([2, 4, 5, 1]));
      const q = B.mul(L).mul(x).div(R);
      const toCharge = ask === "charge";
      return quantityProblem({
        prompt: toCharge
          ? t(
              `A rod moves $${qty(x, "m")}$ along ${rails2.en}. How much charge flows round the circuit?`,
              `导体棒沿${rails2["zh-CN"]}运动了 $${qty(x, "m")}$。通过回路的电荷量是多少？`,
            )
          : t(
              `A rod moves along ${rails2.en}, while $${qty(q, "C")}$ of charge flows round the circuit. How far does it move?`,
              `导体棒沿${rails2["zh-CN"]}运动，通过回路的电荷量为 $${qty(q, "C")}$。棒运动了多远？`,
            ),
        answer: toCharge ? q : x,
        unit: toCharge ? "C" : "m",
        mistakes: toCharge
          ? [
              {
                value: B.mul(x).div(R),
                why: t("The area swept is $Lx$: $\\Delta\\Phi = BLx$.", "扫过的面积为 $Lx$：$\\Delta\\Phi = BLx$。"),
              },
            ]
          : [
              {
                value: q.mul(B).mul(L).div(R),
                why: t("From $q = \\frac{BLx}{R}$, $x = \\frac{qR}{BL}$.", "由 $q = \\frac{BLx}{R}$ 得 $x = \\frac{qR}{BL}$。"),
              },
            ],
        solution: t(
          `The rod sweeps an area $Lx$, so the flux changes by $\\Delta\\Phi = BLx$, and $q = \\frac{\\Delta\\Phi}{R} = \\frac{BLx}{R}$, whatever the speed.

${toCharge ? `So $q = \\frac{${show(B)} \\times ${show(L)} \\times ${show(x)}}{${show(R)}} = ${qty(q, "C")}$.` : `So $x = \\frac{qR}{BL} = \\frac{${show(q)} \\times ${show(R)}}{${show(B)} \\times ${show(L)}} = ${qty(x, "m")}$.`}

**Check.** $\\frac{BLx}{R} = \\frac{${show(B.mul(L).mul(x))}}{${show(R)}} = ${show(q)}\\ \\mathrm{C}$. ✓`,
          `棒扫过的面积为 $Lx$，磁通量变化 $\\Delta\\Phi = BLx$，所以无论速度如何，$q = \\frac{\\Delta\\Phi}{R} = \\frac{BLx}{R}$。

${toCharge ? `所以 $q = \\frac{${show(B)} \\times ${show(L)} \\times ${show(x)}}{${show(R)}} = ${qty(q, "C")}$。` : `所以 $x = \\frac{qR}{BL} = \\frac{${show(q)} \\times ${show(R)}}{${show(B)} \\times ${show(L)}} = ${qty(x, "m")}$。`}

**检验。** $\\frac{BLx}{R} = \\frac{${show(B.mul(L).mul(x))}}{${show(R)}} = ${show(q)}\\ \\mathrm{C}$。✓`,
        ),
      });
    }
    const m = p(rng.pick(["0.1", "0.2", "0.05", "0.02"]));
    const v0 = Q.of(rng.pick([2, 4, 5, 6]));
    const q = m.mul(v0).div(B.mul(L));
    const x = q.mul(R).div(B.mul(L));
    const setup = t(
      `A rod of mass $${qty(m, "kg")}$ is set moving at $${qty(v0, "m/s")}$ along ${rails2.en}, and slides to rest.`,
      `质量 $${qty(m, "kg")}$ 的导体棒以 $${qty(v0, "m/s")}$ 的初速度沿${rails2["zh-CN"]}滑行，直到停止。`,
    );
    const impulse = t(
      `The only horizontal force is the magnetic force $BIL$; over the whole motion its impulse is $BL\\sum I\\Delta t = BLq$, equal to the loss of momentum $mv_0$. So $q = \\frac{mv_0}{BL} = \\frac{${show(m)} \\times ${show(v0)}}{${show(B)} \\times ${show(L)}} = ${qty(q, "C")}$.`,
      `水平方向只受安培力 $BIL$；整个过程中它的冲量为 $BL\\sum I\\Delta t = BLq$，等于动量的减少量 $mv_0$。所以 $q = \\frac{mv_0}{BL} = \\frac{${show(m)} \\times ${show(v0)}}{${show(B)} \\times ${show(L)}} = ${qty(q, "C")}$。`,
    );
    if (ask === "coastCharge")
      return quantityProblem({
        prompt: t(`${setup.en} How much charge flows round the circuit?`, `${setup["zh-CN"]}通过回路的电荷量是多少？`),
        answer: q,
        unit: "C",
        mistakes: [
          {
            value: m.mul(v0).mul(v0).div(Q.of(2)).div(B.mul(L)),
            why: t("Use momentum, not energy: the impulse $BLq$ equals $mv_0$.", "要用动量而不是能量：冲量 $BLq$ 等于 $mv_0$。"),
          },
        ],
        solution: t(
          `${impulse.en}

The force varies as the rod slows, but its impulse depends only on the total charge.

**Check.** The units agree: $\\frac{\\mathrm{kg \\cdot m/s}}{\\mathrm{T \\cdot m}} = \\mathrm{C}$, since $1\\ \\mathrm{T} = 1\\ \\mathrm{N/(A \\cdot m)}$. ✓`,
          `${impulse["zh-CN"]}

棒减速时安培力不断变化，但它的冲量只取决于总电荷量。

**检验。** 单位一致：$\\frac{\\mathrm{kg \\cdot m/s}}{\\mathrm{T \\cdot m}} = \\mathrm{C}$，因为 $1\\ \\mathrm{T} = 1\\ \\mathrm{N/(A \\cdot m)}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(`${setup.en} How far does it slide?`, `${setup["zh-CN"]}棒滑行了多远？`),
      answer: x,
      unit: "m",
      mistakes: [
        {
          value: q,
          why: t("That is the charge; the distance follows from $q = \\frac{BLx}{R}$.", "那是电荷量；距离由 $q = \\frac{BLx}{R}$ 求出。"),
        },
      ],
      solution: t(
        `${impulse.en}

The charge also equals $\\frac{BLx}{R}$, so $x = \\frac{qR}{BL} = \\frac{${show(q)} \\times ${show(R)}}{${show(B)} \\times ${show(L)}} = ${qty(x, "m")}$.

**Check.** In one step, $x = \\frac{mv_0R}{B^2L^2} = ${show(x)}\\ \\mathrm{m}$. ✓`,
        `${impulse["zh-CN"]}

电荷量又等于 $\\frac{BLx}{R}$，所以 $x = \\frac{qR}{BL} = \\frac{${show(q)} \\times ${show(R)}}{${show(B)} \\times ${show(L)}} = ${qty(x, "m")}$。

**检验。** 直接用 $x = \\frac{mv_0R}{B^2L^2}$ 计算，也得 $${show(x)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

/** rodsOnRails teaches the motion and energy of rods sliding on rails in a field. */
export const rodsOnRails: TopicDef = {
  id: "rods-on-rails",
  title: t("Rods Sliding on Rails", "导轨上的导体棒"),
  summary: t(
    "Find the terminal speed of a rod driven along rails, the heat produced from energy, and the charge and distance from impulse.",
    "求沿导轨运动的导体棒的收尾速度，用能量求焦耳热，用冲量求电荷量和滑行距离。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["motional-emf", "impulse"],
  encompasses: [{ topic: "motional-emf", weight: 0.3 }],
  intro: t(
    `Drop a magnet-braked lift, or let a rod slide down rails in a field, and it does not keep speeding up: it settles at a steady speed, as if falling through air.

The faster it goes, the larger the induced current and the harder the field pushes back. Energy that would have become speed becomes heat instead.

In this lesson we put together force, energy and momentum for a rod sliding on rails.`,
    `让电磁制动的电梯下落，或者让导体棒在磁场中沿导轨下滑，它不会一直加速，而会趋于一个稳定的速度，就像在空气中下落一样。

速度越大，感应电流越大，磁场的阻碍也越强。本来会变成速度的能量变成了热。

这节课把力、能量和动量结合起来，分析导轨上的导体棒。`,
  ),
  knowledgePoints: [terminalSpeed, rodHeat, rodCharge],
};

// ---------------------------------------------------------------- generating alternating current

const twoPi = 2 * Math.PI;
const root2 = Math.SQRT2;

const peakEmf: KnowledgePointDef = {
  id: "peak-emf-of-a-rotating-coil",
  title: t("The peak emf of a rotating coil, Em = NBSω", "转动线圈的电动势峰值 Em = NBSω"),
  explanation: t(
    `A coil of $N$ turns and area $S$ turning at angular velocity $\\omega$ about an axis at right angles to a uniform field $B$ is a **generator**. The two sides that cut field lines move at speed $v = \\omega\\frac{a}{2}$, and when the coil's plane is **parallel** to the field they cut straight across them. Adding their emfs over all the turns gives the **peak emf**

$$E_{\\mathrm{m}} = NBS\\omega.$$

The peak does not depend on the shape of the coil or where the axis lies in its plane, only on its area. A speed of $n$ revolutions per minute is $\\omega = \\frac{2\\pi n}{60}\\ \\mathrm{rad/s}$.

> **Watch out.** $\\omega$ is in radians per second; turn revolutions per minute or per second into it first.`,
    `匝数为 $N$、面积为 $S$ 的线圈在匀强磁场 $B$ 中绕垂直于磁场的轴以角速度 $\\omega$ 转动，就是一台**发电机**。切割磁感线的两条边速度为 $v = \\omega\\frac{a}{2}$；线圈平面与磁场**平行**时，它们垂直切割磁感线。把所有匝两条边的电动势相加，得**电动势峰值**

$$E_{\\mathrm{m}} = NBS\\omega.$$

峰值只与线圈面积有关，与线圈形状和转轴在线圈平面内的位置无关。转速为每分钟 $n$ 转时，$\\omega = \\frac{2\\pi n}{60}\\ \\mathrm{rad/s}$。

> **注意。** $\\omega$ 的单位是弧度每秒；转每分或转每秒要先换算。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["peak", "rpm", "omega", "turns"] as const);
    const N = rng.pick([100, 50, 200, 10, 20]);
    const B = p(rng.pick(["0.5", "0.2", "0.1", "0.4"]));
    const Scm = Q.of(rng.pick([100, 200, 400, 50]));
    const S = Scm.mul(ten(-4));
    const coil = t(
      `A coil of ${N} turns, each of area $${show(Scm)}\\ \\mathrm{cm^2}$, turns about an axis at right angles to a uniform field of $${qty(B, "T")}$`,
      `${N} 匝线圈，每匝面积 $${show(Scm)}\\ \\mathrm{cm^2}$，在 $${qty(B, "T")}$ 的匀强磁场中绕垂直于磁场的轴转动`,
    );
    if (ask === "rpm") {
      const rpm = rng.pick([600, 1500, 3000, 1200, 300]);
      const w = sci((twoPi * rpm) / 60);
      const Em = sci(N * B.mul(S).toNumber() * ((twoPi * rpm) / 60));
      return quantityProblem({
        prompt: t(
          `${coil.en} at ${rpm} revolutions per minute. What is the peak emf?`,
          `${coil["zh-CN"]}，转速为 ${rpm} r/min。电动势的峰值是多少？`,
        ),
        answer: Em,
        unit: "V",
        mistakes: [
          {
            value: Q.of(N).mul(B).mul(S).mul(Q.of(rpm)),
            why: t(
              "Turn the speed into radians per second: $\\omega = \\frac{2\\pi n}{60}$.",
              "转速要换算成角速度：$\\omega = \\frac{2\\pi n}{60}$。",
            ),
          },
          { value: Em.mul(ten(4)), why: t("Turn the area into square metres.", "面积要化为平方米。") },
        ],
        solution: t(
          `The angular velocity is $\\omega = \\frac{2\\pi \\times ${rpm}}{60} = ${approx(w, 4)}\\ \\mathrm{rad/s}$, and the area $S = ${show(S)}\\ \\mathrm{m^2}$.

So $E_{\\mathrm{m}} = NBS\\omega = ${N} \\times ${show(B)} \\times ${show(S)} \\times ${approx(w, 4)} \\approx ${approx(Em, 3)}\\ \\mathrm{V}$.

**Check.** ${rpm} r/min is ${rpm / 60} turns a second, and each turn is $2\\pi$ radians. ✓`,
          `角速度 $\\omega = \\frac{2\\pi \\times ${rpm}}{60} = ${approx(w, 4)}\\ \\mathrm{rad/s}$，面积 $S = ${show(S)}\\ \\mathrm{m^2}$。

所以 $E_{\\mathrm{m}} = NBS\\omega = ${N} \\times ${show(B)} \\times ${show(S)} \\times ${approx(w, 4)} \\approx ${approx(Em, 3)}\\ \\mathrm{V}$。

**检验。** ${rpm} r/min 即每秒 ${rpm / 60} 转，每转 $2\\pi$ 弧度。✓`,
        ),
      });
    }
    const w = Q.of(rng.pick([100, 50, 20, 10, 40]));
    const Em = Q.of(N).mul(B).mul(S).mul(w);
    if (ask === "peak")
      return quantityProblem({
        prompt: t(
          `${coil.en} at $${qty(w, "rad/s")}$. What is the peak emf?`,
          `${coil["zh-CN"]}，角速度为 $${qty(w, "rad/s")}$。电动势的峰值是多少？`,
        ),
        answer: Em,
        unit: "V",
        mistakes: [
          { value: Em.mul(ten(4)), why: t("Turn the area into square metres.", "面积要化为平方米。") },
          { value: Em.div(Q.of(N)), why: t("Multiply by the number of turns.", "要乘以匝数。") },
        ],
        solution: t(
          `The area is $S = ${show(Scm)} \\times 10^{-4} = ${show(S)}\\ \\mathrm{m^2}$. The emf is greatest when the coil's plane is parallel to the field:

$$E_{\\mathrm{m}} = NBS\\omega = ${N} \\times ${show(B)} \\times ${show(S)} \\times ${show(w)} = ${qty(Em, "V")}.$$

**Check.** The units agree: $\\mathrm{T \\cdot m^2 / s} = \\mathrm{Wb/s} = \\mathrm{V}$. ✓`,
          `面积 $S = ${show(Scm)} \\times 10^{-4} = ${show(S)}\\ \\mathrm{m^2}$。线圈平面与磁场平行时电动势最大：

$$E_{\\mathrm{m}} = NBS\\omega = ${N} \\times ${show(B)} \\times ${show(S)} \\times ${show(w)} = ${qty(Em, "V")}.$$

**检验。** 单位一致：$\\mathrm{T \\cdot m^2 / s} = \\mathrm{Wb/s} = \\mathrm{V}$。✓`,
        ),
      });
    if (ask === "omega")
      return quantityProblem({
        prompt: t(
          `${coil.en}, giving a peak emf of $${qty(Em, "V")}$. What is its angular velocity?`,
          `${coil["zh-CN"]}，电动势峰值为 $${qty(Em, "V")}$。线圈的角速度多大？`,
        ),
        answer: w,
        unit: "rad/s",
        mistakes: [
          {
            value: w.mul(Q.of(N)),
            why: t(
              "Divide by the number of turns too: $\\omega = \\frac{E_{\\mathrm{m}}}{NBS}$.",
              "还要除以匝数：$\\omega = \\frac{E_{\\mathrm{m}}}{NBS}$。",
            ),
          },
        ],
        solution: t(
          `From $E_{\\mathrm{m}} = NBS\\omega$, with $S = ${show(S)}\\ \\mathrm{m^2}$,

$$\\omega = \\frac{E_{\\mathrm{m}}}{NBS} = \\frac{${show(Em)}}{${N} \\times ${show(B)} \\times ${show(S)}} = ${qty(w, "rad/s")}.$$

**Check.** $NBS\\omega = ${show(Q.of(N).mul(B).mul(S))} \\times ${show(w)} = ${show(Em)}\\ \\mathrm{V}$. ✓`,
          `由 $E_{\\mathrm{m}} = NBS\\omega$，其中 $S = ${show(S)}\\ \\mathrm{m^2}$，

$$\\omega = \\frac{E_{\\mathrm{m}}}{NBS} = \\frac{${show(Em)}}{${N} \\times ${show(B)} \\times ${show(S)}} = ${qty(w, "rad/s")}.$$

**检验。** $NBS\\omega = ${show(Q.of(N).mul(B).mul(S))} \\times ${show(w)} = ${show(Em)}\\ \\mathrm{V}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A coil, each turn of area $${show(Scm)}\\ \\mathrm{cm^2}$, turns at $${qty(w, "rad/s")}$ about an axis at right angles to a uniform field of $${qty(B, "T")}$, giving a peak emf of $${qty(Em, "V")}$. How many turns has it?`,
        `线圈每匝面积 $${show(Scm)}\\ \\mathrm{cm^2}$，在 $${qty(B, "T")}$ 的匀强磁场中绕垂直于磁场的轴以 $${qty(w, "rad/s")}$ 转动，电动势峰值为 $${qty(Em, "V")}$。线圈有多少匝？`,
      ),
      answer: Q.of(N),
      unit: "",
      mistakes: [{ value: Q.of(N).mul(ten(4)), why: t("Turn the area into square metres.", "面积要化为平方米。") }],
      solution: t(
        `From $E_{\\mathrm{m}} = NBS\\omega$, with $S = ${show(S)}\\ \\mathrm{m^2}$, one turn gives $BS\\omega = ${show(B.mul(S).mul(w))}\\ \\mathrm{V}$ at its peak.

So $N = \\frac{E_{\\mathrm{m}}}{BS\\omega} = \\frac{${show(Em)}}{${show(B.mul(S).mul(w))}} = ${N}$.

**Check.** A whole number of turns, as a coil must have. ✓`,
        `由 $E_{\\mathrm{m}} = NBS\\omega$，其中 $S = ${show(S)}\\ \\mathrm{m^2}$，一匝的电动势峰值为 $BS\\omega = ${show(B.mul(S).mul(w))}\\ \\mathrm{V}$。

所以 $N = \\frac{E_{\\mathrm{m}}}{BS\\omega} = \\frac{${show(Em)}}{${show(B.mul(S).mul(w))}} = ${N}$。

**检验。** 匝数是整数，符合实际。✓`,
      ),
    });
  },
};

const neutralFacts: readonly Fact[] = [
  fact(
    [
      "A coil turns in a uniform field. At the moment its plane is at right angles to the field, what is the flux through it?",
      "线圈在匀强磁场中转动。线圈平面与磁场垂直的时刻，穿过它的磁通量怎样？",
    ],
    ["Greatest", "最大"],
    [
      ["Zero", "为零"],
      ["Half the greatest", "最大值的一半"],
      ["Changing fastest", "变化最快"],
    ],
    [
      "At right angles to the field the coil presents its whole area, so the flux is BS, its greatest; this is the neutral plane.",
      "线圈平面与磁场垂直时，有效面积最大，磁通量为 BS，最大；这个位置叫中性面。",
    ],
  ),
  fact(
    ["At the moment a turning coil passes through the neutral plane, what is its emf?", "转动线圈经过中性面的时刻，它的电动势怎样？"],
    ["Zero", "为零"],
    [
      ["Greatest", "最大"],
      ["Half the peak", "峰值的一半"],
      ["Equal to the rms value", "等于有效值"],
    ],
    [
      "In the neutral plane the flux is greatest but momentarily not changing, and the sides move along the field lines without cutting them.",
      "在中性面上磁通量最大，但此刻不变化，两边沿磁感线方向运动，不切割磁感线。",
    ],
  ),
  fact(
    ["At the moment a turning coil's plane is parallel to the field, what is its emf?", "转动线圈平面与磁场平行的时刻，它的电动势怎样？"],
    ["Greatest", "最大"],
    [
      ["Zero", "为零"],
      ["Half the peak", "峰值的一半"],
      ["It changes direction", "方向改变"],
    ],
    [
      "Parallel to the field the flux is zero but changing fastest, and the sides cut straight across the field lines.",
      "线圈平面与磁场平行时，磁通量为零但变化最快，两边垂直切割磁感线。",
    ],
  ),
  fact(
    ["At which position of a turning coil does the induced current change direction?", "转动线圈在什么位置时感应电流改变方向？"],
    ["Each time it passes through the neutral plane", "每次经过中性面时"],
    [
      ["Each time its plane is parallel to the field", "每次线圈平面与磁场平行时"],
      ["Only once each turn", "每转只改变一次"],
      ["Never; it is a direct current", "不改变，是直流电"],
    ],
    [
      "The emf passes through zero and reverses in the neutral plane, where the sides stop cutting the field one way and start the other.",
      "在中性面上电动势经过零并反向，两边从沿一个方向切割变为沿另一个方向切割。",
    ],
  ),
  fact(
    [
      "How many times does the current from a simple generator change direction in one turn of the coil?",
      "简单发电机的线圈每转一周，电流方向改变几次？",
    ],
    ["Twice", "两次"],
    [
      ["Once", "一次"],
      ["Four times", "四次"],
      ["Never", "不改变"],
    ],
    [
      "The coil passes through the neutral plane twice each turn, and the current reverses each time.",
      "线圈每转一周两次经过中性面，每次电流都改变方向。",
    ],
  ),
  fact(
    [
      "A generator's current has a frequency of 50 Hz. How many times a second does it change direction?",
      "发电机电流的频率为 50 Hz。电流每秒改变方向多少次？",
    ],
    ["100", "100 次"],
    [
      ["50", "50 次"],
      ["25", "25 次"],
      ["314", "314 次"],
    ],
    ["The current reverses twice in each cycle, and there are 50 cycles a second.", "每个周期电流方向改变两次，每秒有 50 个周期。"],
  ),
  fact(
    ["Where is the flux through a turning coil changing fastest?", "转动线圈中的磁通量在什么位置变化最快？"],
    ["When its plane is parallel to the field", "线圈平面与磁场平行时"],
    [
      ["In the neutral plane", "在中性面上"],
      ["Halfway between the two", "在两者中间"],
      ["It changes at a steady rate", "它匀速变化"],
    ],
    [
      "The flux varies as BS cos ωt; its rate of change is greatest where the flux itself passes through zero.",
      "磁通量按 BS cos ωt 变化；在磁通量经过零时，它的变化率最大。",
    ],
  ),
  fact(
    ["A coil starts turning from the neutral plane. Which expression gives its emf?", "线圈从中性面开始转动。它的电动势表达式是哪一个？"],
    ["e = Em sin ωt", "e = Em sin ωt"],
    [
      ["e = Em cos ωt", "e = Em cos ωt"],
      ["e = Em", "e = Em"],
      ["e = Em ωt", "e = Em ωt"],
    ],
    [
      "In the neutral plane the emf is zero, and it grows as the sine of the angle turned.",
      "在中性面上电动势为零，之后按转过角度的正弦增大。",
    ],
  ),
  fact(
    [
      "A coil starts turning from the position where its plane is parallel to the field. Which expression gives its emf?",
      "线圈从平面与磁场平行的位置开始转动。它的电动势表达式是哪一个？",
    ],
    ["e = Em cos ωt", "e = Em cos ωt"],
    [
      ["e = Em sin ωt", "e = Em sin ωt"],
      ["e = 0", "e = 0"],
      ["e = Em ωt", "e = Em ωt"],
    ],
    [
      "Parallel to the field the emf is at its peak, so it starts from Em and falls as the cosine of the angle turned.",
      "线圈平面与磁场平行时电动势最大，所以从 Em 开始，按转过角度的余弦减小。",
    ],
  ),
  fact(
    [
      "A generator's coil is turned twice as fast. What happens to its peak emf and its frequency?",
      "发电机线圈的转速加倍。电动势峰值和频率怎样变化？",
    ],
    ["Both double", "两者都加倍"],
    [
      ["The peak doubles; the frequency stays the same", "峰值加倍，频率不变"],
      ["The frequency doubles; the peak stays the same", "频率加倍，峰值不变"],
      ["Both stay the same", "两者都不变"],
    ],
    ["Em = NBSω grows with ω, and the frequency is ω/2π.", "Em = NBSω 随 ω 增大，频率为 ω/2π。"],
  ),
  fact(
    ["A coil turns about an axis parallel to the field lines. What emf is induced?", "线圈绕平行于磁感线的轴转动。产生什么样的电动势？"],
    ["None", "没有电动势"],
    [
      ["An alternating emf", "交变电动势"],
      ["A steady emf", "恒定电动势"],
      ["An emf only at the start", "只在开始时有电动势"],
    ],
    [
      "Turning about an axis along the field leaves the angle between the field and the coil unchanged, so the flux never changes.",
      "绕平行于磁场的轴转动时，磁场与线圈的夹角不变，磁通量不变。",
    ],
  ),
];

const neutralPlane: KnowledgePointDef = {
  id: "the-neutral-plane",
  title: t("The neutral plane", "中性面"),
  explanation: t(
    `The position where a turning coil's plane is at **right angles** to the field is the **neutral plane**. There the flux is greatest, $\\Phi = BS$, but for an instant it is not changing, so the emf and the current are **zero**, and the current **changes direction**. That happens twice each turn.

A quarter of a turn later the coil's plane is **parallel** to the field: the flux is zero but changing fastest, and the emf is at its **peak** $E_{\\mathrm{m}}$.

Starting from the neutral plane, $e = E_{\\mathrm{m}}\\sin\\omega t$; starting from the parallel position, $e = E_{\\mathrm{m}}\\cos\\omega t$.

> **Watch out.** Greatest flux means **zero** emf, and zero flux means the **greatest** emf: the emf follows the rate of change, not the flux.`,
    `线圈平面与磁场**垂直**的位置叫**中性面**。在中性面上磁通量最大，$\\Phi = BS$，但此刻不变化，所以电动势和电流为**零**，电流在这里**改变方向**。线圈每转一周两次经过中性面。

再转四分之一周，线圈平面与磁场**平行**：磁通量为零，但变化最快，电动势达到**峰值** $E_{\\mathrm{m}}$。

从中性面开始计时，$e = E_{\\mathrm{m}}\\sin\\omega t$；从线圈平面与磁场平行时开始计时，$e = E_{\\mathrm{m}}\\cos\\omega t$。

> **注意。** 磁通量最大时电动势为**零**，磁通量为零时电动势**最大**：电动势取决于磁通量的变化率，而不是磁通量。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(neutralFacts),
      t(
        "The emf follows the rate of change of flux, which is zero in the neutral plane; the answer agrees.",
        "电动势取决于磁通量的变化率，在中性面上变化率为零；答案与此相符。",
      ),
    );
  },
};

const instantEmf: KnowledgePointDef = {
  id: "instantaneous-emf",
  title: t("The instantaneous emf", "电动势的瞬时值"),
  explanation: t(
    `A coil that has turned an angle $\\theta = \\omega t$ from the **neutral plane** has the instantaneous emf

$$e = E_{\\mathrm{m}}\\sin\\theta,$$

and one that has turned $\\theta$ from the position **parallel** to the field has $e = E_{\\mathrm{m}}\\cos\\theta$. With the circuit's total resistance $R$, the current at that instant is $i = \\frac{e}{R}$.

For example, $30°$ past the neutral plane, $e = E_{\\mathrm{m}}\\sin 30° = \\frac{1}{2}E_{\\mathrm{m}}$.

> **Watch out.** Check where the angle is measured from: the neutral plane gives sine, the parallel position cosine.`,
    `线圈从**中性面**转过角度 $\\theta = \\omega t$ 时，电动势的瞬时值为

$$e = E_{\\mathrm{m}}\\sin\\theta,$$

从线圈平面与磁场**平行**的位置转过 $\\theta$ 时，$e = E_{\\mathrm{m}}\\cos\\theta$。电路总电阻为 $R$ 时，此刻的电流 $i = \\frac{e}{R}$。

例如从中性面转过 $30°$ 时，$e = E_{\\mathrm{m}}\\sin 30° = \\frac{1}{2}E_{\\mathrm{m}}$。

> **注意。** 看清角度从哪里算起：从中性面算用正弦，从平行位置算用余弦。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["neutral", "parallel", "current", "expression"] as const);
    const Em = Q.of(rng.pick([20, 50, 100, 40, 10]));
    if (ask === "expression") {
      const w = rng.pick([100, 50]);
      const frac = rng.pick([
        [1, 6, 30],
        [1, 2, 90],
        [1, 3, 60],
        [5, 6, 150],
      ] as const);
      const [num, den, deg] = frac;
      const sinv = deg === 90 ? Q.one : deg === 30 || deg === 150 ? p("0.5") : null;
      const e = sinv ? Em.mul(sinv) : sci(Em.toNumber() * Math.sin((deg * Math.PI) / 180));
      return quantityProblem({
        prompt: t(
          `A generator's emf is $e = ${show(Em)}\\sin(${w}\\pi t)\\ \\mathrm{V}$. What is the emf at $t = \\frac{${num}}{${den * w}}\\ \\mathrm{s}$?`,
          `发电机的电动势 $e = ${show(Em)}\\sin(${w}\\pi t)\\ \\mathrm{V}$。$t = \\frac{${num}}{${den * w}}\\ \\mathrm{s}$ 时电动势是多少？`,
        ),
        answer: e,
        unit: "V",
        mistakes: [
          { value: Em, why: t("That is the peak; work out the phase $${w}\\pi t$ first.", "那是峰值；先算出相位 $${w}\\pi t$。") },
        ],
        solution: t(
          `At this time the phase is $${w}\\pi \\times \\frac{${num}}{${den * w}} = \\frac{${num}\\pi}{${den}}$, which is $${deg}°$.

So $e = ${show(Em)}\\sin ${deg}° ${sinv ? "=" : "\\approx"} ${sinv ? qty(e, "V") : `${approx(e, 3)}\\ \\mathrm{V}`}$.

**Check.** The value lies between $-${show(Em)}$ and $${show(Em)}\\ \\mathrm{V}$. ✓`,
          `此时相位为 $${w}\\pi \\times \\frac{${num}}{${den * w}} = \\frac{${num}\\pi}{${den}}$，即 $${deg}°$。

所以 $e = ${show(Em)}\\sin ${deg}° ${sinv ? "=" : "\\approx"} ${sinv ? qty(e, "V") : `${approx(e, 3)}\\ \\mathrm{V}`}$。

**检验。** 结果在 $-${show(Em)}$ 与 $${show(Em)}\\ \\mathrm{V}$ 之间。✓`,
        ),
      });
    }
    const fromNeutral = ask !== "parallel";
    const deg = fromNeutral ? rng.pick([30, 37, 53, 90]) : rng.pick([37, 53, 60, 90]);
    const f = (fromNeutral ? sines[deg] : cosines[deg]) ?? Q.one;
    const e = Em.mul(f);
    const where = fromNeutral
      ? t(`has turned $${deg}°$ from the neutral plane`, `从中性面转过了 $${deg}°$`)
      : t(`has turned $${deg}°$ from the position where its plane is parallel to the field`, `从线圈平面与磁场平行的位置转过了 $${deg}°$`);
    const swapped = fromNeutral ? cosines[deg] : sines[deg];
    const swapWhy = t(
      fromNeutral
        ? "From the neutral plane the emf starts at zero: use $\\sin\\theta$."
        : "From the parallel position the emf starts at its peak: use $\\cos\\theta$.",
      fromNeutral ? "从中性面开始，电动势从零开始：用 $\\sin\\theta$。" : "从平行位置开始，电动势从峰值开始：用 $\\cos\\theta$。",
    );
    const swapMistake = (scale: Q) => (swapped ? [{ value: Em.mul(swapped).div(scale), why: swapWhy }] : []);
    const fn = fromNeutral ? "\\sin" : "\\cos";
    if (ask === "current") {
      const R = Q.of(rng.pick([10, 20, 5, 4]));
      const i = e.div(R);
      return quantityProblem({
        prompt: t(
          `A generator with a peak emf of $${qty(Em, "V")}$ drives a circuit of total resistance $${qty(R, "Ω")}$. What current flows at the moment its coil ${where.en}?${trigNote(deg).en}`,
          `电动势峰值为 $${qty(Em, "V")}$ 的发电机接在总电阻为 $${qty(R, "Ω")}$ 的电路中。线圈${where["zh-CN"]}时，电路中的电流多大？${trigNote(deg)["zh-CN"]}`,
        ),
        answer: i,
        unit: "A",
        mistakes: [
          { value: Em.div(R), why: t("That is the peak current; take the value at this angle.", "那是电流峰值；要取这个角度时的瞬时值。") },
          ...swapMistake(R),
        ],
        solution: t(
          `Measured from the neutral plane, $e = E_{\\mathrm{m}}\\sin\\theta = ${show(Em)} \\times ${show(f)} = ${qty(e, "V")}$.

So $i = \\frac{e}{R} = \\frac{${show(e)}}{${show(R)}} = ${qty(i, "A")}$.

**Check.** The current is no more than the peak, $\\frac{${show(Em)}}{${show(R)}} = ${show(Em.div(R))}\\ \\mathrm{A}$. ✓`,
          `从中性面算起，$e = E_{\\mathrm{m}}\\sin\\theta = ${show(Em)} \\times ${show(f)} = ${qty(e, "V")}$。

所以 $i = \\frac{e}{R} = \\frac{${show(e)}}{${show(R)}} = ${qty(i, "A")}$。

**检验。** 电流不超过峰值 $\\frac{${show(Em)}}{${show(R)}} = ${show(Em.div(R))}\\ \\mathrm{A}$。✓`,
        ),
      });
    }
    return {
      ...quantityProblem({
        prompt: t(
          `A generator's coil has a peak emf of $${qty(Em, "V")}$. What is its emf at the moment the coil ${where.en}?${trigNote(deg).en}`,
          `发电机线圈的电动势峰值为 $${qty(Em, "V")}$。线圈${where["zh-CN"]}时，电动势是多少？${trigNote(deg)["zh-CN"]}`,
        ),
        answer: e,
        unit: "V",
        mistakes: [
          ...swapMistake(Q.one),
          ...(f.isZero()
            ? []
            : [{ value: Em, why: t("That is the peak; take the value at this angle.", "那是峰值；要取这个角度的瞬时值。") }]),
        ],
        solution: t(
          `${fromNeutral ? "Measured from the neutral plane, where the emf is zero" : "Measured from the parallel position, where the emf is at its peak"}, $e = E_{\\mathrm{m}}${fn}\\theta$.

So $e = ${show(Em)}${fn} ${deg}° = ${show(Em)} \\times ${show(f)} = ${qty(e, "V")}$.

**Check.** ${deg === 90 ? (fromNeutral ? "A quarter turn from the neutral plane the coil is parallel to the field, where the emf is greatest." : "A quarter turn from the parallel position the coil is in the neutral plane, where the emf is zero.") : "The value lies between zero and the peak."} ✓`,
          `${fromNeutral ? "从电动势为零的中性面算起" : "从电动势最大的平行位置算起"}，$e = E_{\\mathrm{m}}${fn}\\theta$。

所以 $e = ${show(Em)}${fn} ${deg}° = ${show(Em)} \\times ${show(f)} = ${qty(e, "V")}$。

**检验。** ${deg === 90 ? (fromNeutral ? "从中性面转过四分之一周，线圈平面与磁场平行，电动势最大。" : "从平行位置转过四分之一周，线圈到达中性面，电动势为零。") : "结果在零与峰值之间。"}✓`,
        ),
      }),
    };
  },
};

/** generatingAc teaches how a coil turning in a field generates an alternating emf. */
export const generatingAc: TopicDef = {
  id: "generating-alternating-current",
  title: t("Generating Alternating Current", "交变电流的产生"),
  summary: t(
    "Find the peak emf NBSω of a coil turning in a field, the neutral plane where the current reverses, and the instantaneous emf.",
    "求在磁场中转动的线圈的电动势峰值 NBSω，认识电流改变方向的中性面，求电动势的瞬时值。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["motional-emf", "angular-velocity"],
  encompasses: [{ topic: "motional-emf", weight: 0.2 }],
  intro: t(
    `The socket in the wall does not give a steady push: its voltage swings forward and back fifty or sixty times a second.

That is what a turning coil naturally makes. Each side of the coil cuts the field one way, then the other, so the emf rises, falls and reverses with every half turn.

In this lesson we find how large that emf is at its peak and at any moment.`,
    `墙上插座的电压不是恒定的：它每秒正反变化五十或六十次。

这正是转动的线圈自然产生的。线圈的每条边先沿一个方向切割磁感线，再沿相反方向切割，所以电动势每半周就增大、减小并反向一次。

这节课求这个电动势的峰值和任一时刻的值。`,
  ),
  knowledgePoints: [peakEmf, neutralPlane, instantEmf],
};

// ---------------------------------------------------------------- describing alternating current

/** acGraph draws e = Em sin(2πt/T) over two periods, with t in units of 10⁻² s. */
function acGraph(Em: number, T: number, yName: string) {
  const points = Array.from({ length: 81 }, (_, i): [number, number] => {
    const x = (2 * T * i) / 80;
    return [x, Em * Math.sin((twoPi * x) / T)];
  });
  const yStep = Em >= 100 ? Em / 2 : Em / 2;
  return graph({ xMax: 2.25 * T, xStep: T / 4, yMin: -Em - yStep, yMax: Em + yStep, yStep, xName: "t/(10⁻² s)", yName, xLabelEvery: 2 }, [
    { kind: "line", points, accent: true },
  ]);
}

const readAc: KnowledgePointDef = {
  id: "reading-an-ac-graph",
  title: t("Reading a graph of alternating current", "读交变电流的图像"),
  explanation: t(
    `A graph of $e$ or $i$ against $t$ for alternating current is a sine curve. From it read

- the **peak** $E_{\\mathrm{m}}$, the greatest height of the curve;
- the **period** $T$, the time for one whole cycle, such as from one crest to the next.

Then the **frequency** is $f = \\frac{1}{T}$, the **angular frequency** is $\\omega = \\frac{2\\pi}{T} = 2\\pi f$, and the **rms value** of a sine wave is $E = \\frac{E_{\\mathrm{m}}}{\\sqrt{2}}$. The curve gives $e = E_{\\mathrm{m}}\\sin\\omega t$.

> **Watch out.** Read the time scale: if the axis is in units of $10^{-2}\\ \\mathrm{s}$, a reading of 2 is $0.02\\ \\mathrm{s}$.`,
    `交变电流的 $e$–$t$ 或 $i$–$t$ 图像是正弦曲线。从图像上可以读出

- **峰值** $E_{\\mathrm{m}}$，即曲线的最大高度；
- **周期** $T$，即完成一次完整变化的时间，例如相邻两个波峰之间的时间。

于是**频率** $f = \\frac{1}{T}$，**角频率** $\\omega = \\frac{2\\pi}{T} = 2\\pi f$，正弦式交变电流的**有效值** $E = \\frac{E_{\\mathrm{m}}}{\\sqrt{2}}$。图线的表达式为 $e = E_{\\mathrm{m}}\\sin\\omega t$。

> **注意。** 看清时间轴的单位：若单位是 $10^{-2}\\ \\mathrm{s}$，读数 2 表示 $0.02\\ \\mathrm{s}$。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["frequency", "rms", "omega", "peak"] as const);
    const Em = rng.pick([10, 20, 40, 100, 200]);
    const Tn = rng.pick([2, 4, 1, 8]);
    const T = Q.of(Tn, 100);
    const f = Q.one.div(T);
    const figure = {
      svg: acGraph(Em, Tn, "e/V"),
      alt: t(
        `A graph of emf e in volts against time t in units of 10⁻² s: a sine curve starting at zero, with peak ${Em} V and period ${Tn} × 10⁻² s.`,
        `电动势 e（伏）随时间 t（单位 10⁻² s）变化的图像：从零开始的正弦曲线，峰值 ${Em} V，周期 ${Tn} × 10⁻² s。`,
      ),
    };
    const prompt = (en: string, zh: string) =>
      t(`The graph shows the emf of a generator against time. ${en}`, `图像表示发电机的电动势随时间的变化。${zh}`);
    const readT = t(
      `One whole cycle takes $T = ${Tn} \\times 10^{-2} = ${show(T)}\\ \\mathrm{s}$.`,
      `完成一次完整变化用时 $T = ${Tn} \\times 10^{-2} = ${show(T)}\\ \\mathrm{s}$。`,
    );
    if (ask === "frequency")
      return {
        ...quantityProblem({
          prompt: prompt("What is its frequency?", "它的频率是多少？"),
          answer: f,
          unit: "Hz",
          mistakes: [
            {
              value: Q.of(100, Tn),
              why: t("Read the time scale: the axis is in units of $10^{-2}\\ \\mathrm{s}$.", "看清时间轴单位：$10^{-2}\\ \\mathrm{s}$。"),
            },
            { value: f.mul(Q.of(2)), why: t("A period is a whole cycle, not half of one.", "周期是一次完整的变化，而不是半个。") },
          ],
          solution: t(
            `${readT.en}

So $f = \\frac{1}{T} = \\frac{1}{${show(T)}} = ${qty(f, "Hz")}$.

**Check.** In one second there are $\\frac{1}{${show(T)}} = ${show(f)}$ whole cycles. ✓`,
            `${readT["zh-CN"]}

所以 $f = \\frac{1}{T} = \\frac{1}{${show(T)}} = ${qty(f, "Hz")}$。

**检验。** 一秒内有 $\\frac{1}{${show(T)}} = ${show(f)}$ 个完整周期。✓`,
          ),
        }),
        figure,
      };
    if (ask === "rms") {
      const rms = sci(Em / root2);
      return {
        ...quantityProblem({
          prompt: prompt("What is the rms value of the emf?", "电动势的有效值是多少？"),
          answer: rms,
          unit: "V",
          mistakes: [
            {
              value: Q.of(Em),
              why: t(
                "That is the peak; the rms value of a sine wave is $\\frac{E_{\\mathrm{m}}}{\\sqrt{2}}$.",
                "那是峰值；正弦交变电流的有效值是 $\\frac{E_{\\mathrm{m}}}{\\sqrt{2}}$。",
              ),
            },
            { value: Q.of(Em, 2), why: t("Divide the peak by $\\sqrt{2}$, not by 2.", "峰值要除以 $\\sqrt{2}$，而不是 2。") },
          ],
          solution: t(
            `The curve rises to a peak of $E_{\\mathrm{m}} = ${Em}\\ \\mathrm{V}$. For a sine wave the rms value is the peak divided by $\\sqrt{2}$.

So $E = \\frac{${Em}}{\\sqrt{2}} \\approx ${approx(rms, 3)}\\ \\mathrm{V}$.

**Check.** The rms value lies between half the peak and the peak. ✓`,
            `曲线的峰值 $E_{\\mathrm{m}} = ${Em}\\ \\mathrm{V}$。正弦式交变电流的有效值等于峰值除以 $\\sqrt{2}$。

所以 $E = \\frac{${Em}}{\\sqrt{2}} \\approx ${approx(rms, 3)}\\ \\mathrm{V}$。

**检验。** 有效值在峰值的一半与峰值之间。✓`,
          ),
        }),
        figure,
      };
    }
    if (ask === "omega") {
      const w = sci(twoPi / T.toNumber());
      return {
        ...quantityProblem({
          prompt: prompt("What is its angular frequency ω?", "它的角频率 ω 是多少？"),
          answer: w,
          unit: "rad/s",
          mistakes: [{ value: f, why: t("That is the frequency; $\\omega = 2\\pi f$.", "那是频率；$\\omega = 2\\pi f$。") }],
          solution: t(
            `${readT.en}

So $\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{${show(T)}} = ${show(f.mul(Q.of(2)))}\\pi \\approx ${approx(w, 3)}\\ \\mathrm{rad/s}$.

**Check.** $\\omega = 2\\pi f$ with $f = ${show(f)}\\ \\mathrm{Hz}$. ✓`,
            `${readT["zh-CN"]}

所以 $\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{${show(T)}} = ${show(f.mul(Q.of(2)))}\\pi \\approx ${approx(w, 3)}\\ \\mathrm{rad/s}$。

**检验。** $\\omega = 2\\pi f$，其中 $f = ${show(f)}\\ \\mathrm{Hz}$。✓`,
          ),
        }),
        figure,
      };
    }
    // The peak current through a resistor joined to the generator.
    const R = Q.of(rng.pick([10, 20, 5, 4]));
    const Im = Q.of(Em).div(R);
    return {
      ...quantityProblem({
        prompt: prompt(
          `The generator drives a circuit of total resistance $${qty(R, "Ω")}$. What is the peak current?`,
          `发电机接在总电阻为 $${qty(R, "Ω")}$ 的电路中。电流的峰值是多少？`,
        ),
        answer: Im,
        unit: "A",
        mistakes: [
          {
            value: sci(Im.toNumber() / root2),
            why: t(
              "That is the rms current; the peak current is $\\frac{E_{\\mathrm{m}}}{R}$.",
              "那是电流的有效值；峰值为 $\\frac{E_{\\mathrm{m}}}{R}$。",
            ),
          },
        ],
        solution: t(
          `The curve rises to a peak emf of $E_{\\mathrm{m}} = ${Em}\\ \\mathrm{V}$, and the current is greatest at the same moment.

So $I_{\\mathrm{m}} = \\frac{E_{\\mathrm{m}}}{R} = \\frac{${Em}}{${show(R)}} = ${qty(Im, "A")}$.

**Check.** $I_{\\mathrm{m}}R = ${show(Im)} \\times ${show(R)} = ${Em}\\ \\mathrm{V}$. ✓`,
          `曲线的电动势峰值 $E_{\\mathrm{m}} = ${Em}\\ \\mathrm{V}$，电流在同一时刻最大。

所以 $I_{\\mathrm{m}} = \\frac{E_{\\mathrm{m}}}{R} = \\frac{${Em}}{${show(R)}} = ${qty(Im, "A")}$。

**检验。** $I_{\\mathrm{m}}R = ${show(Im)} \\times ${show(R)} = ${Em}\\ \\mathrm{V}$。✓`,
        ),
      }),
      figure,
    };
  },
};

const rmsValues: KnowledgePointDef = {
  id: "rms-values",
  title: t("Rms values", "有效值"),
  explanation: t(
    `The **rms value** (effective value) of an alternating current is the steady current that would heat the same resistor at the same rate. For a sine wave,

$$I = \\frac{I_{\\mathrm{m}}}{\\sqrt{2}} \\approx 0.707\\,I_{\\mathrm{m}}, \\qquad U = \\frac{U_{\\mathrm{m}}}{\\sqrt{2}}.$$

The voltages and currents marked on appliances, and read by ordinary AC meters, are rms values. Mains of $220\\ \\mathrm{V}$ has a peak of $220\\sqrt{2} \\approx 311\\ \\mathrm{V}$.

> **Watch out.** The rule $\\frac{1}{\\sqrt{2}}$ holds only for sine waves; for other shapes find the rms value from the heating.`,
    `交变电流的**有效值**是指让它和恒定电流分别通过同一电阻，在相同时间内产生相同热量时，这个恒定电流的值。对于正弦式交变电流，

$$I = \\frac{I_{\\mathrm{m}}}{\\sqrt{2}} \\approx 0.707\\,I_{\\mathrm{m}}, \\qquad U = \\frac{U_{\\mathrm{m}}}{\\sqrt{2}}.$$

用电器上标的电压、电流和一般交流电表的读数都是有效值。$220\\ \\mathrm{V}$ 市电的峰值为 $220\\sqrt{2} \\approx 311\\ \\mathrm{V}$。

> **注意。** $\\frac{1}{\\sqrt{2}}$ 的关系只适用于正弦式交变电流；其他波形要由热效应求有效值。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["rms", "peak", "square", "meter"] as const);
    if (ask === "square") {
      // A square wave: +I1 for half the period and −I2 for the other half; its rms value from the heating.
      const [i1, i2] = rng.pick([
        [4, 2],
        [3, 1],
        [6, 2],
        [2, 4],
        [5, 1],
      ] as const);
      const rms = sci(Math.sqrt((i1 * i1 + i2 * i2) / 2));
      return quantityProblem({
        prompt: t(
          `A current is $${i1}\\ \\mathrm{A}$ one way for the first half of each period and $${i2}\\ \\mathrm{A}$ the other way for the second half. What is its rms value?`,
          `一个电流在每个周期的前半周期为 $${i1}\\ \\mathrm{A}$，后半周期反向，大小为 $${i2}\\ \\mathrm{A}$。它的有效值是多少？`,
        ),
        answer: rms,
        unit: "A",
        mistakes: [
          {
            value: Q.of(i1 + i2, 2),
            why: t("Average the heating, $I^2R$, not the current.", "要对热效应 $I^2R$ 取平均，而不是对电流取平均。"),
          },
          {
            value: sci(Math.max(i1, i2) / root2),
            why: t(
              "$\\frac{I_{\\mathrm{m}}}{\\sqrt{2}}$ holds only for sine waves.",
              "$\\frac{I_{\\mathrm{m}}}{\\sqrt{2}}$ 只适用于正弦式电流。",
            ),
          },
        ],
        solution: t(
          `In one period $T$ the current heats a resistor $R$ by $${i1}^2R\\frac{T}{2} + ${i2}^2R\\frac{T}{2}$; the direction does not matter. A steady current $I$ gives $I^2RT$ in the same time.

Setting them equal, $I^2 = \\frac{${i1 * i1} + ${i2 * i2}}{2} = ${(i1 * i1 + i2 * i2) / 2}$, so $I = \\sqrt{${(i1 * i1 + i2 * i2) / 2}} \\approx ${approx(rms, 3)}\\ \\mathrm{A}$.

**Check.** The rms value lies between ${Math.min(i1, i2)} A and ${Math.max(i1, i2)} A. ✓`,
          `一个周期 $T$ 内电流在电阻 $R$ 上产生的热量为 $${i1}^2R\\frac{T}{2} + ${i2}^2R\\frac{T}{2}$，与方向无关。恒定电流 $I$ 在同样时间内产生 $I^2RT$。

令两者相等，$I^2 = \\frac{${i1 * i1} + ${i2 * i2}}{2} = ${(i1 * i1 + i2 * i2) / 2}$，所以 $I = \\sqrt{${(i1 * i1 + i2 * i2) / 2}} \\approx ${approx(rms, 3)}\\ \\mathrm{A}$。

**检验。** 有效值在 ${Math.min(i1, i2)} A 与 ${Math.max(i1, i2)} A 之间。✓`,
        ),
      });
    }
    const quantity = rng.pick(["voltage", "current"] as const);
    const unit = quantity === "voltage" ? "V" : "A";
    const word = quantity === "voltage" ? t("voltage", "电压") : t("current", "电流");
    if (ask === "rms" || ask === "meter") {
      const peak = quantity === "voltage" ? rng.pick([311, 100, 50, 20, 141]) : rng.pick([2, 10, 5, 4, 1]);
      const rms = sci(peak / root2);
      const meter = ask === "meter";
      return quantityProblem({
        prompt: meter
          ? t(
              `A sinusoidal alternating ${word.en} has a peak of $${peak}\\ \\mathrm{${unit}}$. What does an AC meter read?`,
              `正弦式交变${word["zh-CN"]}的峰值为 $${peak}\\ \\mathrm{${unit}}$。交流电表的读数是多少？`,
            )
          : t(
              `A sinusoidal alternating ${word.en} has a peak of $${peak}\\ \\mathrm{${unit}}$. What is its rms value?`,
              `正弦式交变${word["zh-CN"]}的峰值为 $${peak}\\ \\mathrm{${unit}}$。它的有效值是多少？`,
            ),
        answer: rms,
        unit,
        mistakes: [
          {
            value: Q.of(peak),
            why: t(
              "AC meters and ratings give rms values, the peak divided by $\\sqrt{2}$.",
              "交流电表和铭牌给出的是有效值，即峰值除以 $\\sqrt{2}$。",
            ),
          },
          { value: Q.of(peak, 2), why: t("Divide by $\\sqrt{2}$, not by 2.", "要除以 $\\sqrt{2}$，而不是 2。") },
        ],
        solution: t(
          `${meter ? "An AC meter reads the rms value. " : ""}For a sine wave the rms value is the peak divided by $\\sqrt{2}$.

So the rms ${word.en} is $\\frac{${peak}}{\\sqrt{2}} \\approx ${approx(rms, 3)}\\ \\mathrm{${unit}}$.

**Check.** $${approx(rms, 3)} \\times \\sqrt{2} \\approx ${peak}$. ✓`,
          `${meter ? "交流电表的读数是有效值。" : ""}正弦式交变电流的有效值等于峰值除以 $\\sqrt{2}$。

所以${word["zh-CN"]}的有效值为 $\\frac{${peak}}{\\sqrt{2}} \\approx ${approx(rms, 3)}\\ \\mathrm{${unit}}$。

**检验。** $${approx(rms, 3)} \\times \\sqrt{2} \\approx ${peak}$。✓`,
        ),
      });
    }
    const rmsv = quantity === "voltage" ? rng.pick([220, 110, 36, 12, 240]) : rng.pick([2, 5, 10, 3, 1]);
    const peak = sci(rmsv * root2);
    return quantityProblem({
      prompt: t(
        `A sinusoidal alternating ${word.en} has an rms value of $${rmsv}\\ \\mathrm{${unit}}$. What is its peak?`,
        `正弦式交变${word["zh-CN"]}的有效值为 $${rmsv}\\ \\mathrm{${unit}}$。它的峰值是多少？`,
      ),
      answer: peak,
      unit,
      mistakes: [
        { value: sci(rmsv / root2), why: t("The peak is larger: multiply by $\\sqrt{2}$.", "峰值更大：要乘以 $\\sqrt{2}$。") },
        { value: Q.of(rmsv * 2), why: t("Multiply by $\\sqrt{2}$, not by 2.", "要乘以 $\\sqrt{2}$，而不是 2。") },
      ],
      solution: t(
        `For a sine wave the rms value is the peak divided by $\\sqrt{2}$, so the peak is the rms value times $\\sqrt{2}$.

So the peak is $${rmsv}\\sqrt{2} \\approx ${approx(peak, 3)}\\ \\mathrm{${unit}}$.

**Check.** The peak is larger than the rms value, as it must be. ✓`,
        `正弦式交变电流的有效值等于峰值除以 $\\sqrt{2}$，所以峰值等于有效值乘以 $\\sqrt{2}$。

所以峰值为 $${rmsv}\\sqrt{2} \\approx ${approx(peak, 3)}\\ \\mathrm{${unit}}$。

**检验。** 峰值大于有效值，符合要求。✓`,
      ),
    });
  },
};

const acPower: KnowledgePointDef = {
  id: "power-with-alternating-current",
  title: t("Power and ratings with alternating current", "交变电流的功率与耐压"),
  explanation: t(
    `Heating and power use **rms** values: a resistor $R$ on an alternating voltage of rms value $U$ takes power $P = \\frac{U^2}{R}$, and produces heat $Q = I^2Rt$ with $I$ the rms current. Fuses are also rated by rms current.

A capacitor, though, must survive the **peak** voltage: its rated (withstand) voltage must be at least $U_{\\mathrm{m}} = \\sqrt{2}\\,U$, or it breaks down at the crest of each cycle.

> **Watch out.** Heat and power use rms values; the voltage a capacitor must withstand uses the peak.`,
    `计算热量和功率要用**有效值**：电阻 $R$ 接在有效值为 $U$ 的交变电压上，功率 $P = \\frac{U^2}{R}$，产生的热量 $Q = I^2Rt$，$I$ 为电流有效值。保险丝的熔断电流也指有效值。

但电容器必须承受**峰值**电压：它的耐压值至少为 $U_{\\mathrm{m}} = \\sqrt{2}\\,U$，否则会在每个周期的波峰处被击穿。

> **注意。** 热量和功率用有效值；电容器的耐压要看峰值。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["power", "heat", "capacitor", "fromPeak"] as const);
    const R = Q.of(rng.pick([10, 20, 50, 100, 40]));
    if (ask === "capacitor") {
      const U = rng.pick([220, 110, 36, 24, 12]);
      const Um = sci(U * root2);
      return quantityProblem({
        prompt: t(
          `A capacitor is to be joined across a sinusoidal supply of $${U}\\ \\mathrm{V}$ (rms). What is the least voltage it must be able to withstand?`,
          `电容器要接在有效值为 $${U}\\ \\mathrm{V}$ 的正弦交流电源两端。它的耐压值至少是多少？`,
        ),
        answer: Um,
        unit: "V",
        mistakes: [
          {
            value: Q.of(U),
            why: t(
              "The capacitor meets the peak voltage at each crest, $\\sqrt{2}$ times the rms value.",
              "电容器在每个波峰都要承受峰值电压，即有效值的 $\\sqrt{2}$ 倍。",
            ),
          },
        ],
        solution: t(
          `The voltage across the capacitor reaches the peak $U_{\\mathrm{m}}$ twice each cycle, and it must not break down then.

So it must withstand $U_{\\mathrm{m}} = \\sqrt{2} \\times ${U} \\approx ${approx(Um, 3)}\\ \\mathrm{V}$.

**Check.** A capacitor rated only at ${U} V would be overloaded at every crest. ✓`,
          `电容器两端电压每个周期两次达到峰值 $U_{\\mathrm{m}}$，此时不能被击穿。

所以耐压值至少为 $U_{\\mathrm{m}} = \\sqrt{2} \\times ${U} \\approx ${approx(Um, 3)}\\ \\mathrm{V}$。

**检验。** 耐压只有 ${U} V 的电容器在每个波峰都会过载。✓`,
        ),
      });
    }
    if (ask === "fromPeak") {
      const Um = rng.pick([20, 100, 40, 200, 60]);
      const P = Q.of(Um * Um, 2).div(R);
      return quantityProblem({
        prompt: t(
          `A sinusoidal voltage of peak $${Um}\\ \\mathrm{V}$ is applied to a resistor of $${qty(R, "Ω")}$. What is its average power?`,
          `峰值为 $${Um}\\ \\mathrm{V}$ 的正弦交变电压加在 $${qty(R, "Ω")}$ 的电阻上。电阻的平均功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [
          {
            value: Q.of(Um * Um).div(R),
            why: t(
              "Use the rms voltage, $\\frac{U_{\\mathrm{m}}}{\\sqrt{2}}$: the power is half of $\\frac{U_{\\mathrm{m}}^2}{R}$.",
              "要用有效值 $\\frac{U_{\\mathrm{m}}}{\\sqrt{2}}$：功率是 $\\frac{U_{\\mathrm{m}}^2}{R}$ 的一半。",
            ),
          },
        ],
        solution: t(
          `The rms voltage is $U = \\frac{${Um}}{\\sqrt{2}}\\ \\mathrm{V}$, so $U^2 = \\frac{${Um * Um}}{2} = ${(Um * Um) / 2}\\ \\mathrm{V^2}$.

So $P = \\frac{U^2}{R} = \\frac{${(Um * Um) / 2}}{${show(R)}} = ${qty(P, "W")}$.

**Check.** The power swings between zero and $\\frac{U_{\\mathrm{m}}^2}{R} = ${show(Q.of(Um * Um).div(R))}\\ \\mathrm{W}$, and averages half of that. ✓`,
          `电压有效值 $U = \\frac{${Um}}{\\sqrt{2}}\\ \\mathrm{V}$，所以 $U^2 = \\frac{${Um * Um}}{2} = ${(Um * Um) / 2}\\ \\mathrm{V^2}$。

所以 $P = \\frac{U^2}{R} = \\frac{${(Um * Um) / 2}}{${show(R)}} = ${qty(P, "W")}$。

**检验。** 功率在零与 $\\frac{U_{\\mathrm{m}}^2}{R} = ${show(Q.of(Um * Um).div(R))}\\ \\mathrm{W}$ 之间变化，平均值为它的一半。✓`,
        ),
      });
    }
    const U = Q.of(rng.pick([220, 110, 100, 50, 20]));
    const P = U.mul(U).div(R);
    if (ask === "power")
      return quantityProblem({
        prompt: t(
          `A resistor of $${qty(R, "Ω")}$ is joined to a sinusoidal supply of $${qty(U, "V")}$ (rms). What power does it take?`,
          `$${qty(R, "Ω")}$ 的电阻接在有效值为 $${qty(U, "V")}$ 的正弦交流电源上。电阻的功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [
          {
            value: P.mul(Q.of(2)),
            why: t("Use the rms voltage as given; do not turn it into the peak.", "直接用给出的有效值，不要换成峰值。"),
          },
        ],
        solution: t(
          `Power uses the rms voltage, which heats the resistor as a steady ${show(U)} V would.

So $P = \\frac{U^2}{R} = \\frac{${show(U)}^2}{${show(R)}} = ${qty(P, "W")}$.

**Check.** The rms current is $\\frac{${show(U)}}{${show(R)}} = ${show(U.div(R))}\\ \\mathrm{A}$, and $UI = ${show(P)}\\ \\mathrm{W}$. ✓`,
          `功率用电压的有效值，它使电阻发热的效果与 ${show(U)} V 的恒定电压相同。

所以 $P = \\frac{U^2}{R} = \\frac{${show(U)}^2}{${show(R)}} = ${qty(P, "W")}$。

**检验。** 电流有效值为 $\\frac{${show(U)}}{${show(R)}} = ${show(U.div(R))}\\ \\mathrm{A}$，$UI = ${show(P)}\\ \\mathrm{W}$。✓`,
        ),
      });
    const tm = Q.of(rng.pick([1, 2, 5, 10]));
    const heat = P.mul(tm).mul(Q.of(60));
    return quantityProblem({
      prompt: t(
        `A resistor of $${qty(R, "Ω")}$ is joined to a sinusoidal supply of $${qty(U, "V")}$ (rms) for ${show(tm)} min. How much heat does it produce?`,
        `$${qty(R, "Ω")}$ 的电阻接在有效值为 $${qty(U, "V")}$ 的正弦交流电源上 ${show(tm)} min。产生的热量是多少？`,
      ),
      answer: heat,
      unit: "J",
      mistakes: [
        { value: P.mul(tm), why: t("Turn minutes into seconds.", "分钟要化为秒。") },
        {
          value: heat.mul(Q.of(2)),
          why: t("Use the rms voltage as given; do not turn it into the peak.", "直接用给出的有效值，不要换成峰值。"),
        },
      ],
      solution: t(
        `The power is $P = \\frac{U^2}{R} = \\frac{${show(U)}^2}{${show(R)}} = ${show(P)}\\ \\mathrm{W}$, with $U$ the rms voltage.

In $${show(tm.mul(Q.of(60)))}\\ \\mathrm{s}$ the heat is $Q = Pt = ${show(P)} \\times ${show(tm.mul(Q.of(60)))} = ${qty(heat, "J")}$.

**Check.** The rms value is defined by heating, so it gives the heat directly. ✓`,
        `功率 $P = \\frac{U^2}{R} = \\frac{${show(U)}^2}{${show(R)}} = ${show(P)}\\ \\mathrm{W}$，$U$ 为有效值。

$${show(tm.mul(Q.of(60)))}\\ \\mathrm{s}$ 内产生的热量 $Q = Pt = ${show(P)} \\times ${show(tm.mul(Q.of(60)))} = ${qty(heat, "J")}$。

**检验。** 有效值是按热效应定义的，所以可以直接求热量。✓`,
      ),
    });
  },
};

/** describingAc teaches the peak, period, frequency and rms value of alternating current. */
export const describingAc: TopicDef = {
  id: "describing-alternating-current",
  title: t("Describing Alternating Current", "描述交变电流的物理量"),
  summary: t(
    "Read the peak, period and frequency of alternating current from a graph, use rms values for power and heat, and peaks for withstand voltages.",
    "从图像读出交变电流的峰值、周期和频率，用有效值求功率和热量，用峰值判断耐压。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["generating-alternating-current", "electrical-power"],
  encompasses: [{ topic: "generating-alternating-current", weight: 0.2 }],
  intro: t(
    `A sign on a kettle says 220 V, yet the voltage at the socket swings up to 311 V and down to −311 V, and passes through zero a hundred times a second.

Which number is "the" voltage? For heating, it is the steady voltage that would do the same job: the rms value.

In this lesson we read alternating currents from their graphs and find their rms values and powers.`,
    `电水壶上标着 220 V，可插座上的电压最高到 311 V，最低到 −311 V，每秒经过零一百次。

哪个数才是"它的"电压？对发热来说，是产生相同效果的恒定电压，也就是有效值。

这节课从图像读出交变电流的特征，求它的有效值和功率。`,
  ),
  knowledgePoints: [readAc, rmsValues, acPower],
};

// ---------------------------------------------------------------- self-induction and mutual induction

const selfFacts: readonly Fact[] = [
  fact(
    [
      "Lamp A is in series with a coil of many turns on an iron core; lamp B, identical, is in series with a resistor of the same resistance. The two branches are joined in parallel and the switch is closed. What is seen?",
      "灯 A 与带铁芯的多匝线圈串联，相同的灯 B 与阻值相同的电阻串联，两条支路并联。闭合开关，看到什么现象？",
    ],
    ["B lights at once; A lights gradually", "B 立即亮，A 逐渐亮起来"],
    [
      ["A lights at once; B lights gradually", "A 立即亮，B 逐渐亮起来"],
      ["Both light at once", "两灯同时立即亮"],
      ["A flashes brightly, then goes out", "A 闪亮一下后熄灭"],
    ],
    [
      "As the current in the coil grows, its self-induced emf opposes the growth, so the current through A rises only gradually.",
      "线圈中电流增大时，自感电动势阻碍电流增大，所以通过 A 的电流逐渐增大。",
    ],
  ),
  fact(
    [
      "Why does the current through a coil take time to reach its steady value when a switch is closed?",
      "闭合开关时，为什么线圈中的电流要经过一段时间才达到稳定值？",
    ],
    ["The coil's self-induced emf opposes the growing current", "线圈的自感电动势阻碍电流增大"],
    [
      ["The coil's resistance is very large", "线圈的电阻很大"],
      ["The charges need time to travel round the circuit", "电荷需要时间绕电路一周"],
      ["The iron core must warm up first", "铁芯要先热起来"],
    ],
    [
      "A changing current in a coil changes its own flux, which induces an emf opposing the change: self-induction.",
      "线圈中电流变化使穿过它自身的磁通量变化，产生阻碍电流变化的电动势，这就是自感。",
    ],
  ),
  fact(
    [
      "A lamp is joined in parallel with a coil of very small resistance on an iron core, and the pair is fed through a switch. When the switch is opened, what does the lamp do?",
      "灯泡与电阻很小的带铁芯线圈并联，通过开关接到电源上。断开开关时，灯泡怎样？",
    ],
    ["It flashes brighter for a moment, then goes out", "闪亮一下后再熄灭"],
    [
      ["It goes out at once", "立即熄灭"],
      ["It dims gradually without flashing", "逐渐变暗，不闪亮"],
      ["It stays lit", "一直亮着"],
    ],
    [
      "The coil keeps its large current flowing for a moment through the lamp; as the coil's current was larger than the lamp's, the lamp flashes.",
      "线圈中原来的较大电流在短时间内通过灯泡继续流动；因为线圈中的电流比灯泡中的大，灯泡闪亮一下。",
    ],
  ),
  fact(
    [
      "In that circuit, which way does the current flow through the lamp just after the switch is opened?",
      "在上述电路中，断开开关后瞬间，灯泡中的电流方向怎样？",
    ],
    ["Opposite to its direction before", "与原来方向相反"],
    [
      ["The same as before", "与原来方向相同"],
      ["No current flows", "没有电流"],
      ["It alternates rapidly", "迅速来回变化"],
    ],
    [
      "The coil's current keeps its direction and now returns through the lamp, which it enters from the other end.",
      "线圈中的电流保持原方向，经灯泡形成回路，从灯泡的另一端流入。",
    ],
  ),
  fact(
    [
      "For the lamp across the coil to flash when the switch opens, how must the coil's resistance compare with the lamp's?",
      "要使断开开关时与线圈并联的灯泡闪亮，线圈电阻与灯泡电阻应满足什么关系？",
    ],
    ["The coil's must be smaller", "线圈的电阻较小"],
    [
      ["The coil's must be larger", "线圈的电阻较大"],
      ["They must be equal", "两者相等"],
      ["It makes no difference", "没有关系"],
    ],
    [
      "The lamp flashes only if the coil's steady current, which then flows through the lamp, was larger than the lamp's own; a smaller resistance gives a larger current.",
      "只有线圈中的稳定电流比灯泡中的大，断开时通过灯泡的电流才更大，灯泡才闪亮；线圈电阻小，电流才大。",
    ],
  ),
  fact(
    ["What does the self-inductance L of a coil depend on?", "线圈的自感系数 L 与什么有关？"],
    ["Its size, shape, number of turns and whether it has an iron core", "线圈的大小、形状、匝数以及有无铁芯"],
    [
      ["The current in it", "线圈中的电流"],
      ["How fast its current changes", "电流变化的快慢"],
      ["The voltage across it", "线圈两端的电压"],
    ],
    [
      "L is a property of the coil itself; more turns, a larger area and an iron core all make it larger.",
      "L 由线圈本身决定；匝数越多、横截面积越大、有铁芯，L 越大。",
    ],
  ),
  fact(
    ["What is the SI unit of self-inductance?", "自感系数的国际单位是什么？"],
    ["The henry, H", "亨利（H）"],
    [
      ["The weber, Wb", "韦伯（Wb）"],
      ["The tesla, T", "特斯拉（T）"],
      ["The farad, F", "法拉（F）"],
    ],
    [
      "From E = LΔI/Δt, a coil has 1 H if a current changing at 1 A/s induces 1 V in it.",
      "由 E = LΔI/Δt，电流每秒变化 1 A 时产生 1 V 自感电动势的线圈，自感系数为 1 H。",
    ],
  ),
  fact(
    [
      "Why can opening a switch in a circuit with a large coil make a spark across the switch?",
      "为什么断开含有大线圈的电路时，开关处会产生电火花？",
    ],
    ["The sudden fall in current induces a large emf in the coil", "电流突然减小，在线圈中产生很大的自感电动势"],
    [
      ["The switch's metal melts", "开关的金属熔化了"],
      ["The supply's voltage rises when the circuit opens", "断开电路时电源电压升高"],
      ["Charge stored in the switch escapes", "开关中储存的电荷释放出来"],
    ],
    [
      "Opening the switch makes the current fall very quickly, and E = LΔI/Δt becomes large enough to break down the air gap.",
      "断开开关使电流迅速减小，E = LΔI/Δt 很大，足以击穿空气间隙。",
    ],
  ),
  fact(
    [
      "Where does the energy for the lamp's flash come from when a switch beside a coil is opened?",
      "断开与线圈并联的灯泡电路时，灯泡闪亮的能量从哪里来？",
    ],
    ["The magnetic field of the coil", "线圈的磁场"],
    [
      ["The battery, through the open switch", "电源通过断开的开关提供"],
      ["The lamp's own filament", "灯丝本身"],
      ["The resistance of the wires", "导线的电阻"],
    ],
    [
      "A current in a coil stores energy in its magnetic field; as the current dies away, the field's energy is given up.",
      "线圈中的电流在其磁场中储存能量；电流减小时，磁场能被释放出来。",
    ],
  ),
  fact(
    [
      "A coil of wire is wound back on itself, two strands side by side carrying current in opposite directions. What is its self-inductance?",
      "把导线对折后并在一起绕成线圈，两股导线中电流方向相反。它的自感系数怎样？",
    ],
    ["Almost zero", "几乎为零"],
    [
      ["Twice that of a single strand", "是单股的两倍"],
      ["The same as a single strand", "与单股相同"],
      ["Very large", "很大"],
    ],
    [
      "The two opposite currents cancel each other's fields, so a change of current changes almost no flux; such windings make non-inductive resistors.",
      "两股相反的电流磁场相互抵消，电流变化时磁通量几乎不变；这样绕制的就是无感电阻。",
    ],
  ),
  fact(
    [
      "Lamp A in series with a coil and lamp B in series with a resistor glow equally in parallel branches. When the supply's switch opens, how do they go out?",
      "灯 A 与线圈串联、灯 B 与电阻串联，两支路并联，两灯亮度相同。断开电源开关时，两灯怎样熄灭？",
    ],
    ["Both fade out together, without a flash", "两灯一起逐渐熄灭，不闪亮"],
    [
      ["A goes out at once; B fades", "A 立即熄灭，B 逐渐熄灭"],
      ["B flashes, then both go out", "B 闪亮一下后两灯熄灭"],
      ["Both go out at once", "两灯立即熄灭"],
    ],
    [
      "The coil keeps its current flowing round the loop through both lamps; that current was the same as each lamp's, so neither flashes.",
      "线圈中的电流通过两灯组成的回路继续流动；这个电流与每盏灯原来的电流相同，所以都不闪亮。",
    ],
  ),
];

const selfInCircuits: KnowledgePointDef = {
  id: "self-induction-in-circuits",
  title: t("Self-induction in circuits", "电路中的自感现象"),
  explanation: t(
    `When the current in a coil changes, the flux through the coil itself changes, and an emf is induced in it that **opposes the change of current**. This is **self-induction**.

- **Switching on**: a lamp in series with a coil lights **gradually**, as the coil holds back the growing current.
- **Switching off**: the coil keeps its current flowing for a moment. A lamp in parallel with the coil carries this current, in the **opposite** direction to before; if the coil's current was larger than the lamp's (the coil's resistance is smaller), the lamp **flashes** before going out.

How strongly a coil does this is its **self-inductance** $L$, in henries (H), which grows with the number of turns, the area and an iron core.

> **Watch out.** Self-induction delays a change of current but cannot stop it.`,
    `线圈中的电流变化时，穿过线圈自身的磁通量变化，线圈中产生**阻碍电流变化**的感应电动势，这就是**自感**。

- **通电时**：与线圈串联的灯泡**逐渐**亮起来，因为线圈阻碍电流增大。
- **断电时**：线圈使电流继续流动一小段时间。与线圈并联的灯泡中通过这一电流，方向与原来**相反**；如果线圈中原来的电流比灯泡中的大（线圈电阻较小），灯泡会**闪亮**一下再熄灭。

线圈自感作用的强弱用**自感系数** $L$ 表示，单位是亨利（H），匝数越多、面积越大、有铁芯，$L$ 越大。

> **注意。** 自感只能延缓电流的变化，不能阻止它。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(selfFacts),
      t("A coil opposes every change of its own current; the answer agrees.", "线圈总是阻碍自身电流的变化；答案与此相符。"),
    );
  },
};

const selfEmf: KnowledgePointDef = {
  id: "self-induced-emf",
  title: t("The self-induced emf, E = LΔI/Δt", "自感电动势 E = LΔI/Δt"),
  explanation: t(
    `The self-induced emf of a coil is proportional to how fast its current changes:

$$E = L\\frac{\\Delta I}{\\Delta t}.$$

A coil of $0.5\\ \\mathrm{H}$ whose current falls from $2\\ \\mathrm{A}$ to zero in $0.01\\ \\mathrm{s}$ has $E = 0.5 \\times \\frac{2}{0.01} = 100\\ \\mathrm{V}$, far more than the supply that drove it. A coil carrying current $I$ stores energy $\\frac{1}{2}LI^2$ in its field.

> **Watch out.** Times in milliseconds must be turned into seconds, and the inductance in millihenries into henries.`,
    `线圈的自感电动势与电流变化的快慢成正比：

$$E = L\\frac{\\Delta I}{\\Delta t}.$$

$0.5\\ \\mathrm{H}$ 的线圈中电流在 $0.01\\ \\mathrm{s}$ 内从 $2\\ \\mathrm{A}$ 减为零，$E = 0.5 \\times \\frac{2}{0.01} = 100\\ \\mathrm{V}$，远大于原来的电源电压。通有电流 $I$ 的线圈在磁场中储存的能量为 $\\frac{1}{2}LI^2$。

> **注意。** 以毫秒为单位的时间要化为秒，以毫亨为单位的自感系数要化为亨。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["emf", "inductance", "time", "energy"] as const);
    const L = p(rng.pick(["0.5", "0.2", "2", "0.05", "1"]));
    const I = Q.of(rng.pick([2, 4, 1, 5, 3]));
    const ms = Q.of(rng.pick([10, 20, 50, 5, 100]));
    const dt = ms.mul(milli);
    const E = L.mul(I).div(dt);
    const change = t(
      `the current in it falls steadily from $${qty(I, "A")}$ to zero in $${show(ms)}\\ \\mathrm{ms}$`,
      `其中的电流在 $${show(ms)}\\ \\mathrm{ms}$ 内从 $${qty(I, "A")}$ 均匀减小到零`,
    );
    if (ask === "energy") {
      const W = L.mul(I).mul(I).div(Q.of(2));
      return quantityProblem({
        prompt: t(
          `A coil of self-inductance $${qty(L, "H")}$ carries a steady current of $${qty(I, "A")}$. How much energy is stored in its magnetic field?`,
          `自感系数为 $${qty(L, "H")}$ 的线圈中通有 $${qty(I, "A")}$ 的恒定电流。它的磁场中储存的能量是多少？`,
        ),
        answer: W,
        unit: "J",
        mistakes: [
          { value: L.mul(I).mul(I), why: t("The energy is $\\frac{1}{2}LI^2$.", "能量是 $\\frac{1}{2}LI^2$。") },
          { value: L.mul(I).div(Q.of(2)), why: t("Square the current.", "电流要平方。") },
        ],
        solution: t(
          `Building up the current takes work against the self-induced emf, and that work is stored in the field as $\\frac{1}{2}LI^2$.

So $W = \\frac{1}{2} \\times ${show(L)} \\times ${show(I)}^2 = ${qty(W, "J")}$.

**Check.** The formula matches $\\frac{1}{2}CU^2$ for a capacitor and $\\frac{1}{2}mv^2$ for a moving body: $L$ plays the part of mass. ✓`,
          `建立电流时要克服自感电动势做功，这些功以 $\\frac{1}{2}LI^2$ 的形式储存在磁场中。

所以 $W = \\frac{1}{2} \\times ${show(L)} \\times ${show(I)}^2 = ${qty(W, "J")}$。

**检验。** 这个公式与电容器的 $\\frac{1}{2}CU^2$、运动物体的 $\\frac{1}{2}mv^2$ 形式相同：$L$ 相当于质量。✓`,
        ),
      });
    }
    if (ask === "emf")
      return quantityProblem({
        prompt: t(
          `A coil has a self-inductance of $${qty(L, "H")}$, and ${change.en}. What emf is induced in the coil?`,
          `线圈的自感系数为 $${qty(L, "H")}$，${change["zh-CN"]}。线圈中的自感电动势是多少？`,
        ),
        answer: E,
        unit: "V",
        mistakes: [{ value: L.mul(I).div(ms), why: t("Turn milliseconds into seconds.", "毫秒要化为秒。") }],
        solution: t(
          `The current changes by $\\Delta I = ${show(I)}\\ \\mathrm{A}$ in $\\Delta t = ${show(dt)}\\ \\mathrm{s}$.

So $E = L\\frac{\\Delta I}{\\Delta t} = ${show(L)} \\times \\frac{${show(I)}}{${show(dt)}} = ${qty(E, "V")}$.

**Check.** The current falls at $${show(I.div(dt))}\\ \\mathrm{A/s}$, and each $\\mathrm{A/s}$ gives $${show(L)}\\ \\mathrm{V}$. ✓`,
          `电流在 $\\Delta t = ${show(dt)}\\ \\mathrm{s}$ 内变化 $\\Delta I = ${show(I)}\\ \\mathrm{A}$。

所以 $E = L\\frac{\\Delta I}{\\Delta t} = ${show(L)} \\times \\frac{${show(I)}}{${show(dt)}} = ${qty(E, "V")}$。

**检验。** 电流变化率为 $${show(I.div(dt))}\\ \\mathrm{A/s}$，每 $\\mathrm{A/s}$ 产生 $${show(L)}\\ \\mathrm{V}$。✓`,
        ),
      });
    if (ask === "inductance")
      return quantityProblem({
        prompt: t(
          `In a coil ${change.en}, inducing an emf of $${qty(E, "V")}$. What is its self-inductance?`,
          `线圈中${change["zh-CN"]}，产生 $${qty(E, "V")}$ 的自感电动势。它的自感系数是多少？`,
        ),
        answer: L,
        unit: "H",
        mistakes: [{ value: E.mul(ms).div(I), why: t("Turn milliseconds into seconds.", "毫秒要化为秒。") }],
        solution: t(
          `From $E = L\\frac{\\Delta I}{\\Delta t}$, with $\\Delta t = ${show(dt)}\\ \\mathrm{s}$,

$$L = \\frac{E\\,\\Delta t}{\\Delta I} = \\frac{${show(E)} \\times ${show(dt)}}{${show(I)}} = ${qty(L, "H")}.$$

**Check.** $${show(L)} \\times \\frac{${show(I)}}{${show(dt)}} = ${show(E)}\\ \\mathrm{V}$. ✓`,
          `由 $E = L\\frac{\\Delta I}{\\Delta t}$，其中 $\\Delta t = ${show(dt)}\\ \\mathrm{s}$，

$$L = \\frac{E\\,\\Delta t}{\\Delta I} = \\frac{${show(E)} \\times ${show(dt)}}{${show(I)}} = ${qty(L, "H")}.$$

**检验。** $${show(L)} \\times \\frac{${show(I)}}{${show(dt)}} = ${show(E)}\\ \\mathrm{V}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `The current in a coil of self-inductance $${qty(L, "H")}$ falls steadily from $${qty(I, "A")}$ to zero, inducing an emf of $${qty(E, "V")}$. How long does it take?`,
        `自感系数为 $${qty(L, "H")}$ 的线圈中，电流从 $${qty(I, "A")}$ 均匀减小到零，产生 $${qty(E, "V")}$ 的自感电动势。电流减小用了多长时间？`,
      ),
      answer: dt,
      unit: "s",
      mistakes: [
        {
          value: E.div(L.mul(I)),
          why: t("Rearrange: $\\Delta t = \\frac{L\\,\\Delta I}{E}$.", "变形为 $\\Delta t = \\frac{L\\,\\Delta I}{E}$。"),
        },
      ],
      solution: t(
        `From $E = L\\frac{\\Delta I}{\\Delta t}$,

$$\\Delta t = \\frac{L\\,\\Delta I}{E} = \\frac{${show(L)} \\times ${show(I)}}{${show(E)}} = ${qty(dt, "s")}.$$

**Check.** That is ${show(ms)} ms, and $${show(L)} \\times \\frac{${show(I)}}{${show(dt)}} = ${show(E)}\\ \\mathrm{V}$. ✓`,
        `由 $E = L\\frac{\\Delta I}{\\Delta t}$，

$$\\Delta t = \\frac{L\\,\\Delta I}{E} = \\frac{${show(L)} \\times ${show(I)}}{${show(E)}} = ${qty(dt, "s")}.$$

**检验。** 即 ${show(ms)} ms，$${show(L)} \\times \\frac{${show(I)}}{${show(dt)}} = ${show(E)}\\ \\mathrm{V}$。✓`,
      ),
    });
  },
};

const mutualFacts: readonly Fact[] = [
  fact(
    [
      "Two coils are wound on the same iron ring, not connected to each other. What is it called when a changing current in one induces an emf in the other?",
      "两个线圈绕在同一个铁环上，彼此不相连。一个线圈中电流变化在另一个线圈中产生感应电动势，这种现象叫什么？",
    ],
    ["Mutual induction", "互感"],
    [
      ["Self-induction", "自感"],
      ["Electrostatic induction", "静电感应"],
      ["Eddy currents", "涡流"],
    ],
    [
      "The changing current in one coil changes the flux through the other: induction between two circuits is mutual induction.",
      "一个线圈中电流变化，使穿过另一个线圈的磁通量变化：两个电路之间的电磁感应叫互感。",
    ],
  ),
  fact(
    [
      "A steady direct current flows in the first of two coils on a shared iron core. What is induced in the second?",
      "两个线圈绕在同一铁芯上，第一个线圈中通有恒定直流。第二个线圈中产生什么？",
    ],
    ["Nothing", "什么都不产生"],
    [
      ["A steady current", "恒定电流"],
      ["An alternating current", "交变电流"],
      ["A steady emf", "恒定电动势"],
    ],
    [
      "A steady current gives a steady flux, and a steady flux induces nothing.",
      "恒定电流产生恒定的磁通量，恒定的磁通量不产生感应电动势。",
    ],
  ),
  fact(
    ["What device works by mutual induction to change the size of an alternating voltage?", "什么装置利用互感改变交变电压的大小？"],
    ["A transformer", "变压器"],
    [
      ["A rectifier", "整流器"],
      ["A capacitor", "电容器"],
      ["A rheostat", "滑动变阻器"],
    ],
    [
      "A transformer's alternating primary current makes a changing flux in the core, which induces an emf in the secondary.",
      "变压器原线圈中的交变电流在铁芯中产生变化的磁通量，在副线圈中产生感应电动势。",
    ],
  ),
  fact(
    ["Why do two coils linked by mutual induction usually share an iron core?", "为什么发生互感的两个线圈通常绕在同一个铁芯上？"],
    ["The core guides nearly all the flux of one coil through the other", "铁芯使一个线圈的磁通量几乎全部穿过另一个线圈"],
    [
      ["The core conducts current between them", "铁芯在它们之间传导电流"],
      ["The core stores charge", "铁芯储存电荷"],
      ["The core keeps the coils cool", "铁芯给线圈散热"],
    ],
    [
      "Iron concentrates the field lines, so the flux made by one coil threads the other with little lost.",
      "铁芯使磁感线集中，一个线圈产生的磁通量几乎没有损失地穿过另一个线圈。",
    ],
  ),
  fact(
    [
      "Two coils lie close together. The switch in the first coil's circuit is opened. What happens in the second, closed coil?",
      "两个线圈靠近放置。断开第一个线圈电路的开关。第二个闭合线圈中会怎样？",
    ],
    ["A brief current flows", "产生短暂的电流"],
    [
      ["Nothing happens", "什么都不发生"],
      ["A steady current starts", "开始有恒定电流"],
      ["Its own current is switched off too", "它自己的电流也被切断"],
    ],
    [
      "The first current falls to zero, so the flux through the second coil falls, inducing a brief current.",
      "第一个线圈中电流减为零，穿过第二个线圈的磁通量减小，产生短暂的电流。",
    ],
  ),
  fact(
    ["A phone lies on a wireless charging pad. How does energy reach its battery?", "手机放在无线充电板上。能量怎样到达电池？"],
    ["An alternating current in the pad's coil induces a current in the phone's coil", "充电板线圈中的交变电流在手机线圈中感应出电流"],
    [
      ["Charge flows through the air", "电荷穿过空气流动"],
      ["The pad warms the battery", "充电板加热电池"],
      ["A steady magnetic field charges it", "恒定磁场给它充电"],
    ],
    [
      "The pad's coil makes a changing field; the phone's coil, in that field, has an emf induced by mutual induction.",
      "充电板线圈产生变化的磁场，手机中的线圈处在这个磁场中，由互感产生感应电动势。",
    ],
  ),
  fact(
    ["Mutual induction between nearby circuits can be a nuisance. Which is an example?", "邻近电路之间的互感有时有害。下列哪一个是例子？"],
    ["Hum picked up by an audio cable laid beside a power cable", "音频线放在电源线旁边时出现嗡嗡声"],
    [
      ["A fuse blowing in an overload", "过载时保险丝熔断"],
      ["A battery running flat", "电池电量耗尽"],
      ["A lamp dimming as it ages", "灯泡老化变暗"],
    ],
    [
      "The alternating current in the power cable induces small emfs in the nearby audio circuit, heard as hum.",
      "电源线中的交变电流在附近的音频电路中感应出小电动势，听起来就是嗡嗡声。",
    ],
  ),
  fact(
    [
      "The current in the first of two linked coils increases steadily. What is induced in the second?",
      "两个耦合线圈中，第一个线圈的电流均匀增大。第二个线圈中产生什么？",
    ],
    ["A steady emf", "恒定的电动势"],
    [
      ["An emf that grows steadily", "均匀增大的电动势"],
      ["No emf", "没有电动势"],
      ["An alternating emf", "交变电动势"],
    ],
    [
      "A steadily rising current changes the flux at a constant rate, so the induced emf is constant.",
      "电流均匀增大，磁通量的变化率恒定，所以感应电动势恒定。",
    ],
  ),
  fact(
    ["In mutual induction, what carries energy from the first coil to the second?", "互感现象中，能量靠什么从第一个线圈传到第二个线圈？"],
    ["The magnetic field", "磁场"],
    [
      ["The wires joining them", "连接它们的导线"],
      ["The iron core's current", "铁芯中的电流"],
      ["The air between them", "它们之间的空气"],
    ],
    [
      "The coils are not connected; the changing field of one passes energy to the other.",
      "两个线圈不相连；一个线圈的变化磁场把能量传给另一个线圈。",
    ],
  ),
  fact(
    [
      "Turning the second of two linked coils so that its plane is parallel to the first coil's field lines does what to the mutual induction?",
      "把两个耦合线圈中的第二个转到与第一个线圈的磁感线平行的方向，互感会怎样？",
    ],
    ["It almost vanishes", "几乎消失"],
    [
      ["It doubles", "加倍"],
      ["It is unchanged", "不变"],
      ["It becomes self-induction", "变成自感"],
    ],
    [
      "With its plane along the field lines, almost no flux of the first coil passes through the second.",
      "第二个线圈平面与磁感线平行，几乎没有第一个线圈的磁通量穿过它。",
    ],
  ),
];

const mutualInduction: KnowledgePointDef = {
  id: "mutual-induction",
  title: t("Mutual induction", "互感现象"),
  explanation: t(
    `Two coils placed near each other, or wound on the same iron core, are linked: a **changing** current in one changes the flux through the other and induces an emf in it. This is **mutual induction**. Energy passes from one circuit to the other through the magnetic field, with no wire between them.

Transformers, wireless chargers and induction cookers use it. It can also be a nuisance, as when a power cable induces hum in a nearby audio cable.

> **Watch out.** Only a changing current induces anything: a steady direct current in the first coil induces nothing in the second.`,
    `两个相互靠近或绕在同一铁芯上的线圈相互耦合：一个线圈中电流**变化**时，穿过另一个线圈的磁通量变化，在其中产生感应电动势，这就是**互感**。能量通过磁场从一个电路传到另一个电路，两者之间不需要导线。

变压器、无线充电器和电磁炉都利用互感。互感有时也有害，例如电源线在附近的音频线中感应出嗡嗡声。

> **注意。** 只有变化的电流才能产生互感：第一个线圈中的恒定直流不会在第二个线圈中产生任何东西。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(mutualFacts),
      t(
        "Mutual induction needs a changing flux shared by two circuits; the answer agrees.",
        "互感需要两个电路共享变化的磁通量；答案与此相符。",
      ),
    );
  },
};

/** selfAndMutualInduction teaches self-induction and mutual induction. */
export const selfAndMutualInduction: TopicDef = {
  id: "self-and-mutual-induction",
  title: t("Self-induction and Mutual Induction", "自感与互感"),
  summary: t(
    "Explain how coils delay changes of current, lamps that light late or flash, the self-induced emf LΔI/Δt, and induction between two coils.",
    "解释线圈怎样延缓电流的变化、灯泡延迟发光或闪亮，求自感电动势 LΔI/Δt，认识两个线圈之间的互感。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lenzs-law"],
  encompasses: [{ topic: "lenzs-law", weight: 0.2 }],
  intro: t(
    `Pull the plug of a running vacuum cleaner and you may see a spark. The motor's coils do not let their current stop at once, and for an instant they push hard enough to jump the gap.

A coil opposes changes in its own current, just as a heavy body opposes changes in its motion. Two coils side by side can also induce currents in each other.

In this lesson we meet self-induction and mutual induction.`,
    `拔下正在工作的吸尘器插头时，有时会看到电火花。电机线圈不让电流立刻停止，在那一瞬间产生的电压足以跳过间隙。

线圈阻碍自身电流的变化，就像质量大的物体阻碍运动状态的变化一样。两个靠近的线圈还会在彼此中感应出电流。

这节课学习自感和互感。`,
  ),
  knowledgePoints: [selfInCircuits, selfEmf, mutualInduction],
};

// ---------------------------------------------------------------- eddy currents and electromagnetic damping

const eddyFacts: readonly Fact[] = [
  fact(
    [
      "Currents that swirl round inside a block of metal in a changing magnetic field are called what?",
      "处在变化磁场中的金属块内部产生的旋涡状电流叫什么？",
    ],
    ["Eddy currents", "涡流"],
    [
      ["Displacement currents", "位移电流"],
      ["Hall currents", "霍尔电流"],
      ["Short-circuit currents", "短路电流"],
    ],
    [
      "A changing flux induces emfs round closed paths inside the metal itself, driving swirling currents: eddy currents.",
      "变化的磁通量在金属内部的闭合路径中产生感应电动势，形成旋涡状的电流，即涡流。",
    ],
  ),
  fact(
    ["How does an induction cooker heat a pan?", "电磁炉怎样加热锅？"],
    ["A changing field induces eddy currents in the pan's base, which heat it", "变化的磁场在锅底产生涡流，涡流使锅底发热"],
    [
      ["A hot plate under the glass heats the pan", "玻璃下面的电热板加热锅"],
      ["Microwaves heat the food directly", "微波直接加热食物"],
      ["Current flows from the cooker into the pan", "电流从炉子流进锅里"],
    ],
    [
      "A rapidly alternating current under the glass makes a changing field; the pan's metal base carries eddy currents and heats up.",
      "玻璃下线圈中迅速变化的电流产生变化磁场，金属锅底中产生涡流而发热。",
    ],
  ),
  fact(
    ["Why will an induction cooker not heat a glass or ceramic pot?", "为什么电磁炉不能加热玻璃锅或陶瓷锅？"],
    ["Glass and ceramic do not conduct, so no eddy currents flow", "玻璃和陶瓷不导电，不能产生涡流"],
    [
      ["They are too thick", "它们太厚"],
      ["They reflect the field", "它们反射磁场"],
      ["They are too heavy", "它们太重"],
    ],
    [
      "Eddy currents need a conductor; in an insulator the induced emf drives no current, so there is no heating.",
      "涡流要在导体中产生；在绝缘体中感应电动势不能形成电流，不能发热。",
    ],
  ),
  fact(
    ["Why are transformer cores made of thin sheets of iron insulated from one another?", "为什么变压器的铁芯用彼此绝缘的薄硅钢片叠成？"],
    ["To cut down eddy currents and the heat they waste", "减小涡流，减少涡流造成的发热损耗"],
    [
      ["To make the core lighter", "使铁芯更轻"],
      ["To increase the eddy currents", "增大涡流"],
      ["To let air cool the coils", "让空气冷却线圈"],
    ],
    [
      "Thin insulated sheets break the large loops in which eddy currents would flow, so much less energy becomes heat.",
      "绝缘的薄片切断了涡流流动的大回路，转化为热的能量大大减少。",
    ],
  ),
  fact(
    ["How does a metal detector at an airport find metal?", "机场的金属探测器怎样发现金属？"],
    [
      "Its changing field induces eddy currents in the metal, whose own field it detects",
      "它的变化磁场在金属中产生涡流，探测器检测涡流的磁场",
    ],
    [
      ["It weighs the passenger", "称量乘客的质量"],
      ["It detects the metal's charge", "检测金属所带的电荷"],
      ["It measures the metal's temperature", "测量金属的温度"],
    ],
    [
      "Eddy currents in a metal object make their own changing field, which changes the current in the detector's coil.",
      "金属物体中的涡流产生它自己的变化磁场，使探测器线圈中的电流变化。",
    ],
  ),
  fact(
    ["An induction furnace melts metal without any flame. What heats the metal?", "感应炉不用火焰就能熔化金属。是什么使金属发热？"],
    ["Eddy currents induced in the metal by a rapidly changing field", "迅速变化的磁场在金属中产生的涡流"],
    [
      ["Hot coils touching the metal", "接触金属的热线圈"],
      ["Light from the coils", "线圈发出的光"],
      ["Friction between the coil and the metal", "线圈与金属之间的摩擦"],
    ],
    [
      "A high-frequency current in the coil makes a rapidly changing field, inducing large eddy currents that heat the metal from inside.",
      "线圈中的高频电流产生迅速变化的磁场，在金属中产生很大的涡流，从内部加热金属。",
    ],
  ),
  fact(
    [
      "How does the eddy-current heating of a metal change if the field alternates at a higher frequency?",
      "磁场交变的频率提高时，金属中涡流产生的热会怎样变化？",
    ],
    ["It increases", "增大"],
    [
      ["It decreases", "减小"],
      ["It stays the same", "不变"],
      ["It stops", "消失"],
    ],
    [
      "A faster change of flux induces larger emfs and larger eddy currents, so more heat.",
      "磁通量变化越快，感应电动势和涡流越大，发热越多。",
    ],
  ),
  fact(
    [
      "A solid iron core and a laminated one are used in the same transformer. Which gets hotter?",
      "同一个变压器分别用整块铁芯和叠片铁芯。哪个更热？",
    ],
    ["The solid core", "整块铁芯"],
    [
      ["The laminated core", "叠片铁芯"],
      ["They heat equally", "发热相同"],
      ["Neither heats", "都不发热"],
    ],
    [
      "In a solid core eddy currents flow in large loops of low resistance, wasting much more energy as heat.",
      "在整块铁芯中，涡流在电阻小的大回路中流动，转化为热的能量多得多。",
    ],
  ),
  fact(
    ["Which of these devices puts eddy currents to use?", "下列哪个装置利用了涡流？"],
    ["An induction cooker", "电磁炉"],
    [
      ["A transformer core", "变压器铁芯"],
      ["A motor's armature core", "电动机的电枢铁芯"],
      ["A generator's laminated core", "发电机的叠片铁芯"],
    ],
    [
      "The cooker uses eddy currents to heat; the cores of transformers, motors and generators are laminated to keep them small.",
      "电磁炉利用涡流发热；变压器、电动机和发电机的铁芯都用叠片来减小涡流。",
    ],
  ),
  fact(
    ["Eddy currents in a metal plate in a changing field are a form of what?", "金属板在变化磁场中产生的涡流属于哪一类现象？"],
    ["Electromagnetic induction", "电磁感应"],
    [
      ["Electrostatic induction", "静电感应"],
      ["Thermal conduction", "热传导"],
      ["The photoelectric effect", "光电效应"],
    ],
    [
      "They are induced currents like any other, driven by a changing flux, only flowing inside a solid conductor instead of a wire.",
      "它们和其他感应电流一样由磁通量变化产生，只是在整块导体内部而不是在导线中流动。",
    ],
  ),
];

const eddyCurrents: KnowledgePointDef = {
  id: "eddy-currents",
  title: t("Eddy currents", "涡流"),
  explanation: t(
    `A changing magnetic field induces emfs round closed paths inside a solid piece of metal, and currents swirl round in it like eddies in water: **eddy currents**. Since the metal's resistance is small, they can be large, and they heat the metal.

Eddy currents are **useful** in induction cookers, induction furnaces and metal detectors. They are **wasteful** in the iron cores of transformers, motors and generators, which are therefore built from thin **insulated sheets** that break up the large loops.

> **Watch out.** Eddy currents flow only in conductors; an insulator in the same field is not heated.`,
    `变化的磁场在整块金属内部的闭合路径中产生感应电动势，金属中出现像水中旋涡一样的电流，叫**涡流**。金属的电阻很小，涡流可以很大，使金属发热。

涡流在电磁炉、感应炉和金属探测器中是**有用的**；在变压器、电动机和发电机的铁芯中是**有害的**，所以铁芯用彼此**绝缘的薄硅钢片**叠成，切断涡流的大回路。

> **注意。** 涡流只在导体中产生；处在同样磁场中的绝缘体不会被加热。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(eddyFacts),
      t(
        "Eddy currents are induced currents inside solid conductors in a changing field; the answer agrees.",
        "涡流是变化磁场在整块导体内产生的感应电流；答案与此相符。",
      ),
    );
  },
};

const dampingFacts: readonly Fact[] = [
  fact(
    [
      "A strong magnet is dropped down a vertical copper pipe. How does it fall compared with dropping it in air?",
      "把强磁铁从竖直的铜管中放下。与在空气中下落相比，它怎样下落？",
    ],
    ["Much more slowly", "慢得多"],
    [
      ["Faster", "更快"],
      ["Just the same", "完全相同"],
      ["It sticks to the pipe", "被吸在管壁上"],
    ],
    [
      "The falling magnet induces currents in the pipe, and by Lenz's law their forces oppose its motion.",
      "下落的磁铁在铜管中产生感应电流，由楞次定律，这些电流的作用力阻碍磁铁运动。",
    ],
  ),
  fact(
    [
      "The same magnet is dropped down a copper pipe with a slit cut along its whole length. How does it fall compared with the uncut pipe?",
      "同一块磁铁在沿全长开了一条缝的铜管中下落。与不开缝的铜管相比，它怎样下落？",
    ],
    ["Faster, as the slit breaks the current loops round the pipe", "更快，因为缝切断了绕管的电流回路"],
    [
      ["Slower", "更慢"],
      ["Just the same", "完全相同"],
      ["It stops in the pipe", "停在管中"],
    ],
    [
      "The induced currents flow round the pipe; a slit stops them, so the braking force is much weaker.",
      "感应电流绕管流动；缝切断了这些电流，所以阻碍作用弱得多。",
    ],
  ),
  fact(
    ["A copper plate swings as a pendulum between the poles of a magnet. What happens?", "铜板作为摆在磁铁两极之间摆动。会怎样？"],
    ["It stops swinging quickly", "很快停止摆动"],
    [
      ["It swings for longer than in air", "比在空气中摆得更久"],
      ["It is pulled to one pole and stays there", "被吸到一极后停在那里"],
      ["Nothing changes", "没有变化"],
    ],
    [
      "Eddy currents induced in the moving plate feel forces that oppose its motion: electromagnetic damping.",
      "运动的铜板中产生涡流，涡流受到阻碍运动的力：这就是电磁阻尼。",
    ],
  ),
  fact(
    [
      "The same pendulum plate has many slots cut in it, like a comb. How does it swing between the poles now?",
      "把同一摆板开出许多缝，像梳子一样。它在两极之间怎样摆动？",
    ],
    ["It swings for much longer", "摆动的时间长得多"],
    [
      ["It stops even faster", "停得更快"],
      ["It stops in the same time", "停下的时间相同"],
      ["It cannot swing at all", "完全不能摆动"],
    ],
    [
      "The slots break up the eddy-current loops, so the currents and the damping forces are much smaller.",
      "缝切断了涡流回路，涡流和阻尼力都小得多。",
    ],
  ),
  fact(
    ["Why is the coil of a moving-coil meter wound on an aluminium frame?", "为什么磁电式电表的线圈绕在铝框上？"],
    ["Eddy currents in the frame damp the needle, so it settles quickly", "铝框中的涡流起阻尼作用，使指针很快停下"],
    [
      ["Aluminium makes the field stronger", "铝使磁场更强"],
      ["Aluminium carries the measured current", "铝框通过被测电流"],
      ["The frame protects the coil from heat", "铝框保护线圈不受热"],
    ],
    [
      "As the coil turns, currents induced in the closed aluminium frame oppose the motion, so the needle does not swing to and fro.",
      "线圈转动时，闭合铝框中的感应电流阻碍转动，指针不会来回摆动。",
    ],
  ),
  fact(
    [
      "When a moving-coil meter is carried about, its terminals are joined by a wire. Why?",
      "运输磁电式电表时，要用导线把它的两个接线柱连起来。为什么？",
    ],
    ["The closed coil damps the needle's swings by induction", "闭合的线圈通过电磁感应阻尼指针的摆动"],
    [
      ["To discharge it", "为了放电"],
      ["To stop current leaking in", "防止电流漏入"],
      ["To keep the magnet from weakening", "防止磁铁退磁"],
    ],
    [
      "With the coil closed, any jolt that swings it induces a current whose force opposes the swing, protecting the needle.",
      "线圈闭合后，振动使它转动时产生感应电流，其作用力阻碍转动，保护指针。",
    ],
  ),
  fact(
    [
      "Some trains and roller coasters brake with magnets beside metal fins. What slows them?",
      "有些列车和过山车用磁铁和金属片制动。是什么使它们减速？",
    ],
    ["Eddy currents induced in the moving metal", "运动金属中产生的涡流"],
    [
      ["Friction between the magnets and the fins", "磁铁与金属片之间的摩擦"],
      ["The magnets' attraction for iron wheels", "磁铁对铁轮的吸引"],
      ["Air trapped between them", "它们之间的空气"],
    ],
    [
      "The fins moving past the magnets carry eddy currents, and the field's force on them opposes the motion, with no contact.",
      "金属片经过磁铁时产生涡流，磁场对涡流的力阻碍运动，不需要接触。",
    ],
  ),
  fact(
    ["How does the braking force of an eddy-current brake change as the vehicle slows down?", "车辆减速时，涡流制动的制动力怎样变化？"],
    ["It gets weaker", "变小"],
    [
      ["It gets stronger", "变大"],
      ["It stays the same", "不变"],
      ["It reverses", "反向"],
    ],
    [
      "The induced emf, and so the eddy currents and the force, are proportional to the speed.",
      "感应电动势，以及涡流和制动力，都与速度成正比。",
    ],
  ),
  fact(
    ["Electromagnetic damping turns the kinetic energy of a moving conductor into what?", "电磁阻尼把运动导体的动能转化为什么？"],
    ["Heat in the conductor", "导体中的内能（热）"],
    [
      ["Magnetic energy stored for good", "永久储存的磁场能"],
      ["Potential energy", "势能"],
      ["Light", "光能"],
    ],
    [
      "The work done against the damping force drives the induced currents, which heat the conductor's resistance.",
      "克服阻尼力做的功驱动感应电流，电流通过导体电阻发热。",
    ],
  ),
  fact(
    [
      "A magnet is dropped down a plastic pipe. How does it fall compared with dropping it in air?",
      "把磁铁从塑料管中放下。与在空气中下落相比，它怎样下落？",
    ],
    ["Just the same", "完全相同"],
    [
      ["Much more slowly", "慢得多"],
      ["Faster", "更快"],
      ["It stops in the pipe", "停在管中"],
    ],
    ["Plastic does not conduct, so no currents are induced in it and there is no damping.", "塑料不导电，不产生感应电流，没有阻尼作用。"],
  ),
];

const damping: KnowledgePointDef = {
  id: "electromagnetic-damping",
  title: t("Electromagnetic damping", "电磁阻尼"),
  explanation: t(
    `When a conductor moves relative to a magnetic field, the currents induced in it feel forces that **oppose the motion** (Lenz's law). This braking is **electromagnetic damping**: the kinetic energy becomes heat in the conductor.

Examples: a magnet falls slowly down a copper pipe; a metal plate swinging between magnet poles soon stops; the needle of a moving-coil meter, its coil on an aluminium frame, settles at once; trains and roller coasters brake with eddy currents, without touching.

The damping is strong when the currents have large closed loops: cutting **slits** in a pipe or **slots** in a plate weakens it. The force grows with the speed.

> **Watch out.** An insulating pipe or plate gives no damping: there must be a conductor for currents to flow in.`,
    `导体相对磁场运动时，导体中的感应电流受到**阻碍运动**的力（楞次定律），这种阻碍作用叫**电磁阻尼**：动能转化为导体中的内能。

例如：磁铁在铜管中缓慢下落；在磁极间摆动的金属板很快停下；磁电式电表的线圈绕在铝框上，指针很快停稳；列车和过山车用涡流制动，不需要接触。

感应电流的闭合回路大，阻尼就强：在管上开**缝**或在板上开**槽**会减弱阻尼。阻尼力随速度增大而增大。

> **注意。** 绝缘的管或板没有阻尼作用：必须有导体才能形成电流。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(dampingFacts),
      t(
        "Induced currents oppose relative motion, and need a closed conducting path; the answer agrees.",
        "感应电流阻碍相对运动，且需要闭合的导电路径；答案与此相符。",
      ),
    );
  },
};

const driveFacts: readonly Fact[] = [
  fact(
    [
      "A horseshoe magnet is turned above an aluminium disc that is free to spin. What does the disc do?",
      "在可以自由转动的铝盘上方转动蹄形磁铁。铝盘怎样？",
    ],
    ["It turns the same way as the magnet, but more slowly", "与磁铁同方向转动，但转得比磁铁慢"],
    [
      ["It turns the opposite way", "反方向转动"],
      ["It turns at the same speed as the magnet", "与磁铁同速转动"],
      ["It stays still", "静止不动"],
    ],
    [
      "The currents induced in the disc oppose the relative motion, so the disc is dragged after the magnet; if it caught up, there would be no relative motion and no force.",
      "铝盘中的感应电流阻碍相对运动，铝盘被磁铁带着转；如果追上磁铁，就没有相对运动，也就没有力。",
    ],
  ),
  fact(
    ["Why can the disc dragged by a turning magnet never turn as fast as the magnet?", "为什么被转动磁铁带动的铝盘总比磁铁转得慢？"],
    [
      "At the same speed there would be no relative motion, no current and no driving force",
      "转速相同时没有相对运动，没有感应电流，也就没有驱动力",
    ],
    [
      ["Friction always wins", "摩擦力总是更大"],
      ["The disc is heavier than the magnet", "铝盘比磁铁重"],
      ["Aluminium is not magnetic", "铝不是磁性材料"],
    ],
    [
      "The driving force comes from induced currents, which need the field to keep moving relative to the disc.",
      "驱动力来自感应电流，而感应电流需要磁场相对铝盘运动。",
    ],
  ),
  fact(
    [
      "What is it called when a moving field drags a conductor along by the currents it induces?",
      "运动的磁场通过感应电流带动导体运动，这叫什么？",
    ],
    ["Electromagnetic drive", "电磁驱动"],
    [
      ["Electromagnetic damping", "电磁阻尼"],
      ["Self-induction", "自感"],
      ["Electrostatic attraction", "静电吸引"],
    ],
    [
      "Here the field moves and the induced currents' forces pull the conductor after it: electromagnetic drive.",
      "磁场运动，感应电流受到的力带动导体跟着运动：这就是电磁驱动。",
    ],
  ),
  fact(
    [
      "Which machine runs by electromagnetic drive, a rotating field dragging a closed rotor round?",
      "哪种电机利用电磁驱动，由旋转磁场带动闭合的转子转动？",
    ],
    ["An induction (asynchronous) motor", "感应（异步）电动机"],
    [
      ["A DC motor with brushes", "有电刷的直流电动机"],
      ["A generator", "发电机"],
      ["A transformer", "变压器"],
    ],
    [
      "In an induction motor the field turns, and currents induced in the rotor make it follow, a little more slowly: it is asynchronous.",
      "感应电动机中磁场旋转，转子中的感应电流使它跟着转，但转得稍慢，所以叫异步电动机。",
    ],
  ),
  fact(
    ["How does a car's mechanical speedometer use electromagnetic drive?", "汽车的机械式速度表怎样利用电磁驱动？"],
    ["A spinning magnet drags an aluminium cup round against a spring", "转动的磁铁带动铝盘克服弹簧转动"],
    [
      ["The wheels send current to the needle", "车轮把电流送到指针"],
      ["A magnet attracts the needle directly", "磁铁直接吸引指针"],
      ["Air from the wheels pushes the needle", "车轮带动的气流推动指针"],
    ],
    [
      "The faster the magnet spins, the larger the induced currents and the drag on the cup, so the needle turns further against the spring.",
      "磁铁转得越快，感应电流和铝盘受的力越大，指针克服弹簧转过的角度越大。",
    ],
  ),
  fact(
    ["In electromagnetic drive, which way does the conductor move compared with the field?", "电磁驱动中，导体与磁场的运动方向怎样？"],
    ["The same way, lagging behind", "方向相同，但落后于磁场"],
    [
      ["The opposite way", "方向相反"],
      ["At right angles", "互相垂直"],
      ["Faster, in the same direction", "方向相同，而且更快"],
    ],
    [
      "The induced currents oppose relative motion, so they pull the conductor along after the field, reducing but never removing the difference.",
      "感应电流阻碍相对运动，所以导体被磁场带着同向运动，速度差减小但不会消失。",
    ],
  ),
  fact(
    ["The magnet above a free aluminium disc is turned faster. How does the disc respond?", "加快铝盘上方磁铁的转速。铝盘怎样？"],
    ["It speeds up", "转得更快"],
    [
      ["It slows down", "转得更慢"],
      ["It reverses", "反向转动"],
      ["It stops", "停下"],
    ],
    [
      "A faster field means faster relative motion, larger induced currents and a larger driving force.",
      "磁场转得越快，相对运动越快，感应电流和驱动力越大。",
    ],
  ),
  fact(
    ["How do electromagnetic damping and electromagnetic drive differ?", "电磁阻尼与电磁驱动有什么区别？"],
    [
      "In damping the conductor moves and is slowed; in drive the field moves and pulls the conductor along",
      "阻尼中导体运动而被减速；驱动中磁场运动而带动导体",
    ],
    [
      ["Damping uses eddy currents; drive does not", "阻尼利用涡流，驱动不利用"],
      ["Drive breaks Lenz's law", "驱动违背楞次定律"],
      ["Damping needs alternating current", "阻尼需要交变电流"],
    ],
    [
      "Both come from induced currents opposing relative motion; what differs is which one, the field or the conductor, is being moved.",
      "两者都源于感应电流阻碍相对运动；区别在于运动的是磁场还是导体。",
    ],
  ),
  fact(
    [
      "A magnet turns above a copper disc, and the disc is held still. What happens in the disc?",
      "磁铁在铜盘上方转动，铜盘被固定不动。铜盘中会怎样？",
    ],
    ["Eddy currents flow and heat it", "产生涡流并发热"],
    [
      ["Nothing", "什么都不发生"],
      ["It becomes a permanent magnet", "变成永磁体"],
      ["It becomes charged", "带上电荷"],
    ],
    [
      "The field still moves relative to the disc, so currents are induced; held still, the disc turns their energy into heat.",
      "磁场仍相对铜盘运动，产生感应电流；铜盘不动，感应电流的能量转化为热。",
    ],
  ),
  fact(
    [
      "A rotating field acts on a ring that is cut through at one point. What does the ring do?",
      "旋转磁场作用在一个有一处断开的金属环上。金属环怎样？",
    ],
    ["It is hardly driven at all", "几乎不被驱动"],
    [
      ["It turns as fast as the field", "与磁场同速转动"],
      ["It turns the other way", "反向转动"],
      ["It is driven harder than a closed ring", "比闭合环受到的驱动更强"],
    ],
    ["A cut ring cannot carry a current round, so there is almost no force to drag it.", "断开的环不能形成环形电流，几乎没有驱动力。"],
  ),
];

const electromagneticDrive: KnowledgePointDef = {
  id: "electromagnetic-drive",
  title: t("Electromagnetic drive", "电磁驱动"),
  explanation: t(
    `If the **field** moves instead of the conductor, the induced currents still oppose the relative motion, and so the conductor is **dragged along after the field**. This is **electromagnetic drive**.

A horseshoe magnet turned above a free aluminium disc makes the disc turn **the same way, but more slowly**: if it ever caught up, there would be no relative motion, no current and no force. Induction motors work this way, with a rotating field dragging a closed rotor; so does the car speedometer, where a spinning magnet pulls an aluminium cup against a spring.

> **Watch out.** The conductor always lags behind the field; that is why induction motors are called asynchronous.`,
    `如果运动的是**磁场**而不是导体，感应电流仍阻碍相对运动，于是导体被**磁场带动**跟着运动，这就是**电磁驱动**。

在可以自由转动的铝盘上方转动蹄形磁铁，铝盘**同方向转动，但比磁铁慢**：一旦追上，就没有相对运动，没有电流，也没有力。感应电动机就是这样，旋转磁场带动闭合的转子转动；汽车速度表也是如此，转动的磁铁带动铝盘克服弹簧转动。

> **注意。** 导体总是落后于磁场；所以感应电动机又叫异步电动机。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(driveFacts),
      t(
        "Induced currents oppose relative motion, so a moving field drags a conductor after it; the answer agrees.",
        "感应电流阻碍相对运动，所以运动的磁场带动导体跟着运动；答案与此相符。",
      ),
    );
  },
};

/** eddyCurrentsAndDamping teaches eddy currents, electromagnetic damping and electromagnetic drive. */
export const eddyCurrentsAndDamping: TopicDef = {
  id: "eddy-currents-and-damping",
  title: t("Eddy Currents, Damping and Drive", "涡流、电磁阻尼和电磁驱动"),
  summary: t(
    "Explain eddy currents in solid metal, where they are used and where they are reduced, and how induced currents brake a moving conductor or drag one after a moving field.",
    "解释整块金属中的涡流、它们的利用和防止，以及感应电流怎样阻碍导体运动或使导体跟随运动的磁场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lenzs-law"],
  encompasses: [{ topic: "lenzs-law", weight: 0.2 }],
  intro: t(
    `An induction cooker stays cool to the touch, yet boils water in a steel pan in minutes. No flame, no hot plate: the heat is made inside the pan itself.

Wherever a field changes inside a lump of metal, currents swirl round in it. They can heat a pan, brake a train or spin a motor, and in a transformer they waste energy unless the iron is cut into thin sheets.

In this lesson we look at eddy currents and the forces they bring.`,
    `电磁炉的面板摸上去不烫，却能在几分钟内把钢锅里的水烧开。没有火焰，也没有电热板：热量是在锅内部产生的。

只要金属块中的磁场变化，金属中就会有旋涡状的电流。它们可以加热锅、使列车制动、带动电动机转动；在变压器中，除非把铁芯做成薄片，它们就会浪费能量。

这节课学习涡流和它们带来的力。`,
  ),
  knowledgePoints: [eddyCurrents, damping, electromagneticDrive],
};

// ---------------------------------------------------------------- transformers

/** transformerFigure is an ideal transformer with its coils, supply and load labelled. */
const transformerFigure = (load: "lamp" | "resistor") => ({
  svg: transformer({ load, turns: ["n₁", "n₂"], voltages: ["U₁", "U₂"] }),
  alt: t(
    `An ideal transformer: a primary coil of n₁ turns joined to an AC supply U₁, and a secondary coil of n₂ turns joined to a ${load === "lamp" ? "lamp" : "resistor R"} with voltage U₂.`,
    `理想变压器：匝数为 n₁ 的原线圈接交流电源 U₁，匝数为 n₂ 的副线圈接${load === "lamp" ? "灯泡" : "电阻 R"}，电压为 U₂。`,
  ),
});

const voltageTurns: KnowledgePointDef = {
  id: "voltage-and-turns",
  title: t("Voltage and turns, U₁/U₂ = n₁/n₂", "电压与匝数的关系 U₁/U₂ = n₁/n₂"),
  explanation: t(
    `A **transformer** has a **primary** coil of $n_1$ turns and a **secondary** coil of $n_2$ turns on one iron core. An alternating current in the primary makes a changing flux in the core, the same through every turn of both coils, so each turn has the same emf and

$$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}.$$

With $n_2 > n_1$ it is a **step-up** transformer; with $n_2 < n_1$, **step-down**. A transformer does not work on steady direct current, which makes no changing flux.

> **Watch out.** The voltages are in the same ratio as the turns, not the inverse ratio.`,
    `**变压器**由绕在同一铁芯上的**原线圈**（$n_1$ 匝）和**副线圈**（$n_2$ 匝）组成。原线圈中的交变电流在铁芯中产生变化的磁通量，穿过两个线圈每一匝的磁通量相同，每匝的电动势相同，所以

$$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}.$$

$n_2 > n_1$ 时是**升压**变压器；$n_2 < n_1$ 时是**降压**变压器。变压器不能改变恒定直流的电压，因为直流不产生变化的磁通量。

> **注意。** 电压之比等于匝数之比，而不是匝数的反比。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["secondary", "turns", "primaryTurns", "dc"] as const);
    const [n1, n2, U1] = rng.pick([
      [1100, 60, 220],
      [2200, 120, 220],
      [1000, 50, 220],
      [400, 2000, 220],
      [550, 30, 220],
      [800, 4000, 110],
      [500, 25, 240],
    ] as const);
    const U2 = Q.of(U1 * n2, n1);
    const inverse = {
      value: Q.of(U1 * n1, n2),
      why: t(
        "The voltages are in the ratio of the turns: $U_2 = \\frac{n_2}{n_1}U_1$.",
        "电压之比等于匝数之比：$U_2 = \\frac{n_2}{n_1}U_1$。",
      ),
    };
    if (ask === "dc")
      return {
        ...quantityProblem({
          prompt: t(
            `An ideal transformer has ${n1} turns on its primary and ${n2} on its secondary. Its primary is joined to a steady ${U1} V direct-current supply. What is the steady voltage across the secondary?`,
            `理想变压器原线圈 ${n1} 匝，副线圈 ${n2} 匝。原线圈接 ${U1} V 的恒定直流电源。稳定后副线圈两端的电压是多少？`,
          ),
          answer: Q.of(0),
          unit: "V",
          mistakes: [
            {
              value: U2,
              why: t(
                "A steady current makes a steady flux, which induces nothing in the secondary.",
                "恒定电流产生恒定的磁通量，副线圈中不产生感应电动势。",
              ),
            },
          ],
          solution: t(
            `A transformer works by a **changing** flux in its core. A steady direct current makes a steady flux, so once it has settled, no emf is induced in the secondary.

So the secondary voltage is $0\\ \\mathrm{V}$.

**Check.** Only at the moment of switching on does the flux change, giving a brief pulse. ✓`,
            `变压器靠铁芯中**变化**的磁通量工作。恒定直流产生恒定的磁通量，稳定后副线圈中不产生感应电动势。

所以副线圈两端电压为 $0\\ \\mathrm{V}$。

**检验。** 只有在接通的瞬间磁通量变化，产生短暂的脉冲。✓`,
          ),
        }),
        figure: transformerFigure("resistor"),
      };
    if (ask === "secondary")
      return {
        ...quantityProblem({
          prompt: t(
            `An ideal transformer has ${n1} turns on its primary and ${n2} on its secondary. The primary is joined to a ${U1} V alternating supply. What is the voltage across the secondary?`,
            `理想变压器原线圈 ${n1} 匝，副线圈 ${n2} 匝，原线圈接 ${U1} V 的交流电源。副线圈两端的电压是多少？`,
          ),
          answer: U2,
          unit: "V",
          mistakes: [inverse],
          solution: t(
            `The same changing flux passes through every turn, so the voltages are in the ratio of the turns:

$$U_2 = \\frac{n_2}{n_1}U_1 = \\frac{${n2}}{${n1}} \\times ${U1} = ${qty(U2, "V")}.$$

**Check.** The secondary has ${n2 < n1 ? "fewer" : "more"} turns, so this is a step-${n2 < n1 ? "down" : "up"} transformer and $U_2$ is ${n2 < n1 ? "less" : "more"} than ${U1} V. ✓`,
            `每一匝中变化的磁通量相同，所以电压之比等于匝数之比：

$$U_2 = \\frac{n_2}{n_1}U_1 = \\frac{${n2}}{${n1}} \\times ${U1} = ${qty(U2, "V")}.$$

**检验。** 副线圈匝数${n2 < n1 ? "较少" : "较多"}，是${n2 < n1 ? "降压" : "升压"}变压器，$U_2$ ${n2 < n1 ? "小于" : "大于"} ${U1} V。✓`,
          ),
        }),
        figure: transformerFigure("resistor"),
      };
    if (ask === "turns")
      return quantityProblem({
        prompt: t(
          `The primary of an ideal transformer has ${n1} turns and is joined to a ${U1} V alternating supply. How many turns must the secondary have to give $${qty(U2, "V")}$?`,
          `理想变压器原线圈 ${n1} 匝，接 ${U1} V 的交流电源。要使副线圈输出 $${qty(U2, "V")}$，副线圈应有多少匝？`,
        ),
        answer: Q.of(n2),
        unit: "",
        mistakes: [
          {
            value: Q.of(U1).mul(Q.of(n1)).div(U2),
            why: t(
              "The turns are in the ratio of the voltages: $n_2 = \\frac{U_2}{U_1}n_1$.",
              "匝数之比等于电压之比：$n_2 = \\frac{U_2}{U_1}n_1$。",
            ),
          },
        ],
        solution: t(
          `From $\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$,

$$n_2 = \\frac{U_2}{U_1}n_1 = \\frac{${show(U2)}}{${U1}} \\times ${n1} = ${n2}.$$

**Check.** Each turn carries $\\frac{${U1}}{${n1}} = ${show(Q.of(U1, n1))}\\ \\mathrm{V}$, and ${n2} turns give $${show(U2)}\\ \\mathrm{V}$. ✓`,
          `由 $\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$，

$$n_2 = \\frac{U_2}{U_1}n_1 = \\frac{${show(U2)}}{${U1}} \\times ${n1} = ${n2}.$$

**检验。** 每匝电压为 $\\frac{${U1}}{${n1}} = ${show(Q.of(U1, n1))}\\ \\mathrm{V}$，${n2} 匝为 $${show(U2)}\\ \\mathrm{V}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `An ideal transformer steps a ${U1} V alternating supply to $${qty(U2, "V")}$. Its secondary has ${n2} turns. How many turns has its primary?`,
        `理想变压器把 ${U1} V 的交流电压变为 $${qty(U2, "V")}$，副线圈 ${n2} 匝。原线圈有多少匝？`,
      ),
      answer: Q.of(n1),
      unit: "",
      mistakes: [
        {
          value: U2.mul(Q.of(n2)).div(Q.of(U1)),
          why: t(
            "The turns are in the ratio of the voltages: $n_1 = \\frac{U_1}{U_2}n_2$.",
            "匝数之比等于电压之比：$n_1 = \\frac{U_1}{U_2}n_2$。",
          ),
        },
      ],
      solution: t(
        `From $\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$,

$$n_1 = \\frac{U_1}{U_2}n_2 = \\frac{${U1}}{${show(U2)}} \\times ${n2} = ${n1}.$$

**Check.** $\\frac{${n2}}{${n1}} \\times ${U1} = ${show(U2)}\\ \\mathrm{V}$. ✓`,
        `由 $\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$，

$$n_1 = \\frac{U_1}{U_2}n_2 = \\frac{${U1}}{${show(U2)}} \\times ${n2} = ${n1}.$$

**检验。** $\\frac{${n2}}{${n1}} \\times ${U1} = ${show(U2)}\\ \\mathrm{V}$。✓`,
      ),
    });
  },
};

const transformerCurrents: KnowledgePointDef = {
  id: "currents-in-a-transformer",
  title: t("Currents and power in a transformer", "变压器中的电流与功率"),
  explanation: t(
    `An **ideal** transformer wastes no energy, so the power taken from the supply equals the power given to the load:

$$U_1I_1 = U_2I_2 \\;\\Rightarrow\\; \\frac{I_1}{I_2} = \\frac{n_2}{n_1}.$$

The currents are in the **inverse** ratio of the turns: a step-down transformer gives a larger current than it takes. The secondary current is set by the load, $I_2 = \\frac{U_2}{R}$, and the primary current follows from it.

> **Watch out.** The load decides the power: the primary draws only as much power as the secondary delivers.`,
    `**理想**变压器没有能量损失，输入功率等于输出功率：

$$U_1I_1 = U_2I_2 \\;\\Rightarrow\\; \\frac{I_1}{I_2} = \\frac{n_2}{n_1}.$$

电流之比等于匝数的**反比**：降压变压器输出的电流比输入的大。副线圈电流由负载决定，$I_2 = \\frac{U_2}{R}$，原线圈电流再由它确定。

> **注意。** 输出决定输入：原线圈输入的功率等于副线圈输出的功率。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["primaryFromLoad", "primaryFromLamp", "secondary", "inputPower"] as const);
    const [n1, n2, U1] = rng.pick([
      [1100, 60, 220],
      [1000, 50, 220],
      [2200, 120, 220],
      [550, 30, 220],
      [500, 25, 240],
    ] as const);
    const U2 = Q.of(U1 * n2, n1);
    const supply = t(
      `An ideal transformer has ${n1} turns on its primary and ${n2} on its secondary, and its primary is joined to a ${U1} V alternating supply.`,
      `理想变压器原线圈 ${n1} 匝，副线圈 ${n2} 匝，原线圈接 ${U1} V 的交流电源。`,
    );
    const step = t(
      `The secondary voltage is $U_2 = \\frac{${n2}}{${n1}} \\times ${U1} = ${show(U2)}\\ \\mathrm{V}$.`,
      `副线圈电压 $U_2 = \\frac{${n2}}{${n1}} \\times ${U1} = ${show(U2)}\\ \\mathrm{V}$。`,
    );
    if (ask === "primaryFromLamp") {
      const P = Q.of(rng.pick([24, 36, 60, 12, 48]));
      const I1 = P.div(Q.of(U1));
      return {
        ...quantityProblem({
          prompt: t(
            `${supply.en} A lamp rated $${show(U2)}\\ \\mathrm{V}$, $${qty(P, "W")}$ on the secondary lights normally. What current flows in the primary?`,
            `${supply["zh-CN"]}副线圈接"$${show(U2)}\\ \\mathrm{V}$，$${qty(P, "W")}$"的灯泡，灯泡正常发光。原线圈中的电流多大？`,
          ),
          answer: I1,
          unit: "A",
          mistakes: [
            {
              value: P.div(U2),
              why: t(
                "That is the secondary current; the primary carries $\\frac{P}{U_1}$.",
                "那是副线圈中的电流；原线圈中的电流是 $\\frac{P}{U_1}$。",
              ),
            },
          ],
          solution: t(
            `The lamp takes its rated power, $${qty(P, "W")}$, and an ideal transformer draws the same power from the supply.

So $I_1 = \\frac{P}{U_1} = \\frac{${show(P)}}{${U1}} = ${qty(I1, "A")}$.

**Check.** The lamp's current is $\\frac{${show(P)}}{${show(U2)}} = ${show(P.div(U2))}\\ \\mathrm{A}$, and $\\frac{I_1}{I_2} = \\frac{${n2}}{${n1}}$ as it should be. ✓`,
            `灯泡正常发光，功率为 $${qty(P, "W")}$，理想变压器从电源取用同样的功率。

所以 $I_1 = \\frac{P}{U_1} = \\frac{${show(P)}}{${U1}} = ${qty(I1, "A")}$。

**检验。** 灯泡中的电流为 $\\frac{${show(P)}}{${show(U2)}} = ${show(P.div(U2))}\\ \\mathrm{A}$，$\\frac{I_1}{I_2} = \\frac{${n2}}{${n1}}$，符合要求。✓`,
          ),
        }),
        figure: transformerFigure("lamp"),
      };
    }
    const R = Q.of(rng.pick([6, 12, 3, 4, 2]));
    const I2 = U2.div(R);
    const I1 = I2.mul(Q.of(n2, n1));
    const P = U2.mul(I2);
    const load = t(`A resistor of $${qty(R, "Ω")}$ is joined across the secondary.`, `副线圈两端接 $${qty(R, "Ω")}$ 的电阻。`);
    if (ask === "secondary")
      return {
        ...quantityProblem({
          prompt: t(
            `${supply.en} ${load.en} What current flows in the secondary?`,
            `${supply["zh-CN"]}${load["zh-CN"]}副线圈中的电流多大？`,
          ),
          answer: I2,
          unit: "A",
          mistakes: [
            {
              value: Q.of(U1).div(R),
              why: t("The resistor has the secondary voltage across it, not the supply's.", "电阻两端是副线圈电压，而不是电源电压。"),
            },
          ],
          solution: t(
            `${step.en}

So $I_2 = \\frac{U_2}{R} = \\frac{${show(U2)}}{${show(R)}} = ${qty(I2, "A")}$.

**Check.** The primary then carries $\\frac{${n2}}{${n1}} \\times ${show(I2)} = ${show(I1)}\\ \\mathrm{A}$, and $U_1I_1 = ${show(Q.of(U1).mul(I1))}\\ \\mathrm{W} = U_2I_2$. ✓`,
            `${step["zh-CN"]}

所以 $I_2 = \\frac{U_2}{R} = \\frac{${show(U2)}}{${show(R)}} = ${qty(I2, "A")}$。

**检验。** 原线圈电流为 $\\frac{${n2}}{${n1}} \\times ${show(I2)} = ${show(I1)}\\ \\mathrm{A}$，$U_1I_1 = ${show(Q.of(U1).mul(I1))}\\ \\mathrm{W} = U_2I_2$。✓`,
          ),
        }),
        figure: transformerFigure("resistor"),
      };
    if (ask === "inputPower")
      return quantityProblem({
        prompt: t(
          `${supply.en} ${load.en} What power does the transformer take from the supply?`,
          `${supply["zh-CN"]}${load["zh-CN"]}变压器的输入功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [
          {
            value: Q.of(U1 * U1).div(R),
            why: t(
              "The resistor has the secondary voltage across it; the input equals the output $\\frac{U_2^2}{R}$.",
              "电阻两端是副线圈电压；输入功率等于输出功率 $\\frac{U_2^2}{R}$。",
            ),
          },
        ],
        solution: t(
          `${step.en} The load takes $P_2 = \\frac{U_2^2}{R} = \\frac{${show(U2)}^2}{${show(R)}} = ${show(P)}\\ \\mathrm{W}$.

An ideal transformer wastes nothing, so the input power is the same, $${qty(P, "W")}$.

**Check.** The output decides the input: with no load the transformer would take no power at all. ✓`,
          `${step["zh-CN"]}负载功率 $P_2 = \\frac{U_2^2}{R} = \\frac{${show(U2)}^2}{${show(R)}} = ${show(P)}\\ \\mathrm{W}$。

理想变压器没有损失，所以输入功率也是 $${qty(P, "W")}$。

**检验。** 输出决定输入：副线圈空载时变压器不消耗功率。✓`,
        ),
      });
    return {
      ...quantityProblem({
        prompt: t(`${supply.en} ${load.en} What current flows in the primary?`, `${supply["zh-CN"]}${load["zh-CN"]}原线圈中的电流多大？`),
        answer: I1,
        unit: "A",
        mistakes: [
          {
            value: I2,
            why: t(
              "That is the secondary current; $\\frac{I_1}{I_2} = \\frac{n_2}{n_1}$.",
              "那是副线圈电流；$\\frac{I_1}{I_2} = \\frac{n_2}{n_1}$。",
            ),
          },
          { value: I2.mul(Q.of(n1, n2)), why: t("The currents are in the inverse ratio of the turns.", "电流之比等于匝数的反比。") },
        ],
        solution: t(
          `${step.en} The secondary current is $I_2 = \\frac{U_2}{R} = ${show(I2)}\\ \\mathrm{A}$.

The currents are in the inverse ratio of the turns: $I_1 = \\frac{n_2}{n_1}I_2 = \\frac{${n2}}{${n1}} \\times ${show(I2)} = ${qty(I1, "A")}$.

**Check.** $U_1I_1 = ${U1} \\times ${show(I1)} = ${show(Q.of(U1).mul(I1))}\\ \\mathrm{W}$, equal to $U_2I_2$. ✓`,
          `${step["zh-CN"]}副线圈电流 $I_2 = \\frac{U_2}{R} = ${show(I2)}\\ \\mathrm{A}$。

电流之比等于匝数的反比：$I_1 = \\frac{n_2}{n_1}I_2 = \\frac{${n2}}{${n1}} \\times ${show(I2)} = ${qty(I1, "A")}$。

**检验。** $U_1I_1 = ${U1} \\times ${show(I1)} = ${show(Q.of(U1).mul(I1))}\\ \\mathrm{W}$，等于 $U_2I_2$。✓`,
        ),
      }),
      figure: transformerFigure("resistor"),
    };
  },
};

const loadFacts: readonly Fact[] = [
  fact(
    [
      "More lamps are joined in parallel across the secondary of an ideal transformer. What happens to the secondary voltage?",
      "在理想变压器副线圈两端再并联几盏灯。副线圈两端电压怎样变化？",
    ],
    ["It stays the same", "不变"],
    [
      ["It rises", "升高"],
      ["It falls", "降低"],
      ["It falls to zero", "降为零"],
    ],
    [
      "The secondary voltage is set by the supply and the turns, U₂ = (n₂/n₁)U₁, whatever the load.",
      "副线圈电压由电源电压和匝数比决定，U₂ = (n₂/n₁)U₁，与负载无关。",
    ],
  ),
  fact(
    [
      "More lamps are joined in parallel across the secondary of an ideal transformer. What happens to the primary current?",
      "在理想变压器副线圈两端再并联几盏灯。原线圈中的电流怎样变化？",
    ],
    ["It increases", "增大"],
    [
      ["It decreases", "减小"],
      ["It stays the same", "不变"],
      ["It falls to zero", "减为零"],
    ],
    [
      "More lamps take more power at the same voltage; the input power equals the output, so the primary current rises.",
      "电压不变时灯越多，输出功率越大；输入功率等于输出功率，所以原线圈电流增大。",
    ],
  ),
  fact(
    [
      "The load on an ideal transformer's secondary is disconnected. What power does the primary take?",
      "断开理想变压器副线圈的负载。原线圈的输入功率是多少？",
    ],
    ["Zero", "零"],
    [
      ["The same as before", "与原来相同"],
      ["Its greatest value", "最大"],
      ["Twice the old output", "原输出的两倍"],
    ],
    [
      "The output decides the input; with no load there is no output, so an ideal transformer takes no power.",
      "输出决定输入；空载时没有输出，理想变压器没有输入功率。",
    ],
  ),
  fact(
    [
      "The slider on an ideal transformer's secondary is moved to use more turns, the load unchanged. What happens to the power taken from the supply?",
      "移动理想变压器副线圈的滑动触头，使副线圈接入的匝数增多，负载不变。输入功率怎样变化？",
    ],
    ["It increases", "增大"],
    [
      ["It decreases", "减小"],
      ["It stays the same", "不变"],
      ["It falls to zero", "减为零"],
    ],
    [
      "More secondary turns give a larger U₂, so the load takes more power U₂²/R, and the input follows.",
      "副线圈匝数增多，U₂ 增大，负载功率 U₂²/R 增大，输入功率随之增大。",
    ],
  ),
  fact(
    [
      "The resistance of the load on an ideal transformer is increased. What happens to the secondary current?",
      "增大理想变压器负载的电阻。副线圈电流怎样变化？",
    ],
    ["It decreases", "减小"],
    [
      ["It increases", "增大"],
      ["It stays the same", "不变"],
      ["It reverses", "反向"],
    ],
    ["U₂ is fixed by the turns, so I₂ = U₂/R falls as R rises.", "U₂ 由匝数比决定，不变，所以 I₂ = U₂/R 随 R 增大而减小。"],
  ),
  fact(
    [
      "The supply voltage on an ideal transformer's primary is raised, the load unchanged. What happens to the secondary voltage?",
      "升高理想变压器原线圈的电源电压，负载不变。副线圈电压怎样变化？",
    ],
    ["It rises in the same proportion", "按相同比例升高"],
    [
      ["It falls", "降低"],
      ["It stays the same", "不变"],
      ["It rises in the inverse proportion", "按反比变化"],
    ],
    ["U₂ = (n₂/n₁)U₁, so a larger U₁ gives a proportionally larger U₂.", "U₂ = (n₂/n₁)U₁，U₁ 增大，U₂ 成比例增大。"],
  ),
  fact(
    ["In a step-down transformer, which coil is wound with thicker wire?", "降压变压器中，哪个线圈用较粗的导线绕制？"],
    ["The secondary, which carries the larger current", "副线圈，因为它的电流较大"],
    [
      ["The primary, which has the higher voltage", "原线圈，因为它的电压较高"],
      ["Both use the same wire", "两者用同样的导线"],
      ["The one with more turns", "匝数多的那个"],
    ],
    [
      "The currents are in the inverse ratio of the turns, so the low-voltage secondary carries more current and needs thicker wire.",
      "电流与匝数成反比，低压的副线圈电流大，需要用粗导线。",
    ],
  ),
  fact(
    ["Which quantity is the same in the primary and the secondary of an ideal transformer?", "理想变压器的原、副线圈中，哪个量相同？"],
    ["The frequency", "频率"],
    [
      ["The voltage", "电压"],
      ["The current", "电流"],
      ["The number of turns", "匝数"],
    ],
    [
      "Both coils share the same changing flux, so their emfs alternate at the same frequency; a transformer cannot change frequency.",
      "两个线圈共享同一个变化的磁通量，电动势的频率相同；变压器不能改变频率。",
    ],
  ),
  fact(
    ["Which quantity is the same per turn in both coils of an ideal transformer?", "理想变压器两个线圈中，每匝的什么量相同？"],
    ["The emf per turn", "每匝的电动势"],
    [
      ["The current per turn", "每匝的电流"],
      ["The resistance per turn", "每匝的电阻"],
      ["The power per turn", "每匝的功率"],
    ],
    [
      "Every turn of both coils has the same flux changing at the same rate, so the emf per turn is the same.",
      "两个线圈的每一匝中磁通量相同，变化率相同，所以每匝的电动势相同。",
    ],
  ),
  fact(
    [
      "A real transformer gets warm. Which losses make it fall short of an ideal one?",
      "实际变压器会发热。是哪些损耗使它达不到理想变压器？",
    ],
    ["Heating in the coils' resistance and eddy currents in the core", "线圈电阻发热和铁芯中的涡流"],
    [
      ["Charge leaking out of the core", "电荷从铁芯中漏出"],
      ["Friction between the coils", "线圈之间的摩擦"],
      ["Light given off by the core", "铁芯发光"],
    ],
    [
      "Current heats the copper of the coils, and the changing flux drives eddy currents in the iron; laminating the core reduces the second.",
      "电流使铜线圈发热，变化的磁通量在铁芯中产生涡流；叠片铁芯可以减小后者。",
    ],
  ),
];

const changingLoad: KnowledgePointDef = {
  id: "changing-the-load",
  title: t("Changing the load on a transformer", "变压器的动态分析"),
  explanation: t(
    `In an ideal transformer, follow the chain of cause and effect:

1. $U_1$ and the turns decide $U_2 = \\frac{n_2}{n_1}U_1$; the load does not change it.
2. $U_2$ and the load decide $I_2 = \\frac{U_2}{R}$ and the output power $P_2$.
3. The output decides the input: $P_1 = P_2$, and $I_1 = \\frac{n_2}{n_1}I_2$.

So adding loads in parallel lowers $R$, raising $I_2$, $P_2$, $P_1$ and $I_1$, while $U_2$ stays the same. The frequency is the same in both coils.

> **Watch out.** Voltage passes forward from primary to secondary; current and power are decided backward, by the load.`,
    `分析理想变压器时，按因果顺序推理：

1. $U_1$ 和匝数比决定 $U_2 = \\frac{n_2}{n_1}U_1$，与负载无关。
2. $U_2$ 和负载决定 $I_2 = \\frac{U_2}{R}$ 和输出功率 $P_2$。
3. 输出决定输入：$P_1 = P_2$，$I_1 = \\frac{n_2}{n_1}I_2$。

所以并联更多负载使 $R$ 减小，$I_2$、$P_2$、$P_1$、$I_1$ 都增大，而 $U_2$ 不变。两个线圈中电流的频率相同。

> **注意。** 电压由原线圈决定副线圈；电流和功率则由负载决定，反过来影响原线圈。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(loadFacts),
      t(
        "The turns set the voltage, and the load sets the current and power; the answer agrees.",
        "匝数比决定电压，负载决定电流和功率；答案与此相符。",
      ),
    );
  },
};

/** transformers teaches the ideal transformer: voltage and turns, currents and power, and changing loads. */
export const transformers: TopicDef = {
  id: "transformers",
  title: t("Transformers", "变压器"),
  summary: t(
    "Use U₁/U₂ = n₁/n₂ and I₁/I₂ = n₂/n₁ for an ideal transformer, with input power equal to output, and follow how a change of load passes back to the supply.",
    "对理想变压器用 U₁/U₂ = n₁/n₂ 和 I₁/I₂ = n₂/n₁，输入功率等于输出功率，分析负载变化怎样影响原线圈。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["describing-alternating-current", "self-and-mutual-induction"],
  encompasses: [{ topic: "self-and-mutual-induction", weight: 0.2 }],
  intro: t(
    `A phone charger turns the 220 V of the mains into 5 V; a power station's transformers lift its 20 000 V to half a million. No moving parts, almost no loss.

All this is done by two coils on one iron core. The changing flux of the first passes through every turn of the second, so the voltages follow the numbers of turns.

In this lesson we find the voltages, currents and powers of an ideal transformer.`,
    `手机充电器把 220 V 的市电变成 5 V；发电站的变压器把 20 000 V 升到几十万伏。没有运动部件，几乎没有损耗。

这一切都由绕在同一铁芯上的两个线圈完成。第一个线圈中变化的磁通量穿过第二个线圈的每一匝，所以电压与匝数成正比。

这节课求理想变压器的电压、电流和功率。`,
  ),
  knowledgePoints: [voltageTurns, transformerCurrents, changingLoad],
};

// ---------------------------------------------------------------- power transmission

const lineLoss: KnowledgePointDef = {
  id: "power-lost-in-transmission-lines",
  title: t("Power lost in transmission lines", "输电线上的功率损失"),
  explanation: t(
    `A power station sends power $P$ at voltage $U$ along lines of total resistance $R$. The current in the lines is

$$I = \\frac{P}{U},$$

and the lines waste power heating up and drop voltage along their length:

$$P_{\\text{loss}} = I^2R, \\qquad \\Delta U = IR.$$

> **Watch out.** Use the **current** in the lines, $\\frac{P}{U}$; the transmission voltage $U$ is not the voltage across the lines, so $\\frac{U^2}{R}$ is not the loss.`,
    `发电站以电压 $U$ 输送功率 $P$，输电线总电阻为 $R$。输电线中的电流

$$I = \\frac{P}{U},$$

输电线发热损失的功率和线上的电压损失分别为

$$P_{\\text{损}} = I^2R, \\qquad \\Delta U = IR.$$

> **注意。** 要用输电线中的**电流** $\\frac{P}{U}$；输电电压 $U$ 不是输电线两端的电压，所以 $\\frac{U^2}{R}$ 不是损失功率。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["current", "loss", "drop", "fraction"] as const);
    const [Pk, Uk] = rng.pick([
      [100, 10],
      [200, 10],
      [500, 50],
      [440, 11],
      [1000, 100],
      [50, 5],
    ] as const);
    const P = Q.of(Pk).mul(ten(3));
    const U = Q.of(Uk).mul(ten(3));
    const R = Q.of(rng.pick([10, 5, 20, 8, 4]));
    const I = P.div(U);
    const loss = I.mul(I).mul(R);
    const setup = t(
      `A power station sends $${Pk}\\ \\mathrm{kW}$ at $${Uk}\\ \\mathrm{kV}$ along lines of total resistance $${qty(R, "Ω")}$.`,
      `发电站以 $${Uk}\\ \\mathrm{kV}$ 的电压输送 $${Pk}\\ \\mathrm{kW}$ 的功率，输电线总电阻为 $${qty(R, "Ω")}$。`,
    );
    const stepI = t(
      `The current in the lines is $I = \\frac{P}{U} = \\frac{${show(P)}}{${show(U)}} = ${qty(I, "A")}$.`,
      `输电线中的电流 $I = \\frac{P}{U} = \\frac{${show(P)}}{${show(U)}} = ${qty(I, "A")}$。`,
    );
    const wrongLoss = {
      value: U.mul(U).div(R),
      why: t(
        "The transmission voltage is not across the lines; use $I^2R$ with $I = \\frac{P}{U}$.",
        "输电电压不是加在输电线两端的电压；要用 $I^2R$，$I = \\frac{P}{U}$。",
      ),
    };
    if (ask === "current")
      return quantityProblem({
        prompt: t(`${setup.en} What current flows in the lines?`, `${setup["zh-CN"]}输电线中的电流多大？`),
        answer: I,
        unit: "A",
        mistakes: [
          {
            value: U.div(R),
            why: t(
              "The transmission voltage is not across the lines; $I = \\frac{P}{U}$.",
              "输电电压不是加在输电线两端的电压；$I = \\frac{P}{U}$。",
            ),
          },
        ],
        solution: t(
          `The station delivers power $P = UI$ into the lines.

${stepI.en}

**Check.** $UI = ${show(U)} \\times ${show(I)} = ${show(P)}\\ \\mathrm{W}$. ✓`,
          `发电站向输电线输出的功率 $P = UI$。

${stepI["zh-CN"]}

**检验。** $UI = ${show(U)} \\times ${show(I)} = ${show(P)}\\ \\mathrm{W}$。✓`,
        ),
      });
    if (ask === "loss")
      return quantityProblem({
        prompt: t(`${setup.en} How much power is lost in the lines?`, `${setup["zh-CN"]}输电线上损失的功率是多少？`),
        answer: loss,
        unit: "W",
        mistakes: [
          wrongLoss,
          { value: I.mul(R), why: t("$IR$ is the voltage lost; the power lost is $I^2R$.", "$IR$ 是电压损失；功率损失是 $I^2R$。") },
        ],
        solution: t(
          `${stepI.en}

The lines heat up at the rate $P_{\\text{loss}} = I^2R = ${show(I)}^2 \\times ${show(R)} = ${qty(loss, "W")}$.

**Check.** That is $${show(loss.div(P).mul(Q.of(100)))}\\%$ of the power sent. ✓`,
          `${stepI["zh-CN"]}

输电线发热损失的功率 $P_{\\text{损}} = I^2R = ${show(I)}^2 \\times ${show(R)} = ${qty(loss, "W")}$。

**检验。** 占输送功率的 $${show(loss.div(P).mul(Q.of(100)))}\\%$。✓`,
        ),
      });
    if (ask === "drop") {
      const drop = I.mul(R);
      return quantityProblem({
        prompt: t(`${setup.en} By how much does the voltage fall along the lines?`, `${setup["zh-CN"]}输电线上的电压损失是多少？`),
        answer: drop,
        unit: "V",
        mistakes: [{ value: loss, why: t("$I^2R$ is the power lost; the voltage lost is $IR$.", "$I^2R$ 是功率损失；电压损失是 $IR$。") }],
        solution: t(
          `${stepI.en}

The voltage lost along the lines is $\\Delta U = IR = ${show(I)} \\times ${show(R)} = ${qty(drop, "V")}$.

**Check.** $\\Delta U \\cdot I = ${show(drop.mul(I))}\\ \\mathrm{W}$, the power lost, $I^2R$. ✓`,
          `${stepI["zh-CN"]}

输电线上的电压损失 $\\Delta U = IR = ${show(I)} \\times ${show(R)} = ${qty(drop, "V")}$。

**检验。** $\\Delta U \\cdot I = ${show(drop.mul(I))}\\ \\mathrm{W}$，等于损失功率 $I^2R$。✓`,
        ),
      });
    }
    const pct = loss.div(P).mul(Q.of(100));
    return quantityProblem({
      prompt: t(
        `${setup.en} What percentage of the power sent is lost in the lines?`,
        `${setup["zh-CN"]}输电线上损失的功率占输送功率的百分之几？`,
      ),
      answer: pct,
      unit: "",
      mistakes: [{ value: wrongLoss.value.div(P).mul(Q.of(100)), why: wrongLoss.why }],
      solution: t(
        `${stepI.en} The power lost is $I^2R = ${show(loss)}\\ \\mathrm{W}$.

As a share of the power sent, $\\frac{${show(loss)}}{${show(P)}} \\times 100\\% = ${show(pct)}\\%$.

**Check.** The share is also $\\frac{PR}{U^2} \\times 100\\%$, the same. ✓`,
        `${stepI["zh-CN"]}损失功率 $I^2R = ${show(loss)}\\ \\mathrm{W}$。

占输送功率的 $\\frac{${show(loss)}}{${show(P)}} \\times 100\\% = ${show(pct)}\\%$。

**检验。** 这个比例也等于 $\\frac{PR}{U^2} \\times 100\\%$，结果相同。✓`,
      ),
    });
  },
};

const raiseVoltage: KnowledgePointDef = {
  id: "raising-the-transmission-voltage",
  title: t("Why the voltage is raised", "为什么要高压输电"),
  explanation: t(
    `For a given power $P$ sent along lines of resistance $R$, the loss is

$$P_{\\text{loss}} = \\left(\\frac{P}{U}\\right)^2 R.$$

Raising the voltage $k$ times cuts the current $k$ times and the loss $k^2$ times. Thinner or shorter lines help only in proportion to $R$, and thicker lines cost much more metal, so power is sent at hundreds of kilovolts.

> **Watch out.** The loss falls as the **square** of the voltage: ten times the voltage leaves a hundredth of the loss.`,
    `输送一定的功率 $P$，输电线电阻为 $R$ 时，损失功率

$$P_{\\text{损}} = \\left(\\frac{P}{U}\\right)^2 R.$$

电压提高到 $k$ 倍，电流变为 $\\frac{1}{k}$，损失变为 $\\frac{1}{k^2}$。减小电阻只能按比例减小损失，加粗导线又要用多得多的金属，所以电能以几十万伏的高压输送。

> **注意。** 损失与电压的**平方**成反比：电压提高到 10 倍，损失变为原来的百分之一。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["newLoss", "factor", "voltageNeeded", "current"] as const);
    const k = rng.pick([2, 5, 10, 4, 20]);
    const loss = Q.of(rng.pick([4000, 10000, 2000, 8000, 50000]));
    if (ask === "newLoss") {
      const after = loss.div(Q.of(k * k));
      return quantityProblem({
        prompt: t(
          `Power is sent along a line with a loss of $${qty(loss, "W")}$. The transmission voltage is raised ${k} times, the power sent and the line unchanged. What is the new loss?`,
          `输电线上损失的功率为 $${qty(loss, "W")}$。输送功率和线路不变，把输电电压提高到原来的 ${k} 倍。损失功率变为多少？`,
        ),
        answer: after,
        unit: "W",
        mistakes: [
          {
            value: loss.div(Q.of(k)),
            why: t("The loss goes as the square of the current: divide by $k^2$.", "损失与电流的平方成正比：要除以 $k^2$。"),
          },
        ],
        solution: t(
          `With the same power, $I = \\frac{P}{U}$ falls ${k} times, and the loss $I^2R$ falls $${k}^2 = ${k * k}$ times.

So the new loss is $\\frac{${show(loss)}}{${k * k}} = ${qty(after, "W")}$.

**Check.** Squaring the factor is what makes high voltage so effective. ✓`,
          `输送功率不变，$I = \\frac{P}{U}$ 变为原来的 $\\frac{1}{${k}}$，损失 $I^2R$ 变为原来的 $\\frac{1}{${k}^2} = \\frac{1}{${k * k}}$。

所以损失功率变为 $\\frac{${show(loss)}}{${k * k}} = ${qty(after, "W")}$。

**检验。** 正因为是平方关系，高压输电才如此有效。✓`,
        ),
      });
    }
    if (ask === "factor") {
      return quantityProblem({
        prompt: t(
          `By what factor must the transmission voltage be raised to cut the loss in a line to $\\frac{1}{${k * k}}$ of its value, the power sent and the line unchanged?`,
          `输送功率和线路不变，要使输电线上的损失功率减为原来的 $\\frac{1}{${k * k}}$，输电电压应提高到原来的几倍？`,
        ),
        answer: Q.of(k),
        unit: "",
        mistakes: [
          {
            value: Q.of(k * k),
            why: t("The loss goes as $\\frac{1}{U^2}$: take the square root.", "损失与 $\\frac{1}{U^2}$ 成正比：要开平方。"),
          },
        ],
        solution: t(
          `The loss is $\\left(\\frac{P}{U}\\right)^2R$, so it is proportional to $\\frac{1}{U^2}$.

To divide it by ${k * k}, the voltage must be multiplied by $\\sqrt{${k * k}} = ${k}$.

**Check.** $${k}^2 = ${k * k}$. ✓`,
          `损失功率 $\\left(\\frac{P}{U}\\right)^2R$ 与 $\\frac{1}{U^2}$ 成正比。

要使它减为 $\\frac{1}{${k * k}}$，电压应提高到 $\\sqrt{${k * k}} = ${k}$ 倍。

**检验。** $${k}^2 = ${k * k}$。✓`,
        ),
      });
    }
    const Pk = rng.pick([100, 200, 500, 1000]);
    const P = Q.of(Pk).mul(ten(3));
    const R = Q.of(rng.pick([10, 5, 20, 4]));
    if (ask === "current") {
      const Uk = rng.pick([10, 20, 50, 100]);
      const U = Q.of(Uk).mul(ten(3));
      const I = P.div(U);
      const I2 = I.div(Q.of(k));
      return quantityProblem({
        prompt: t(
          `$${Pk}\\ \\mathrm{kW}$ is sent at $${Uk}\\ \\mathrm{kV}$. If the voltage is raised to $${Uk * k}\\ \\mathrm{kV}$, the power unchanged, what current flows in the lines?`,
          `以 $${Uk}\\ \\mathrm{kV}$ 的电压输送 $${Pk}\\ \\mathrm{kW}$ 的功率。如果输送功率不变，电压升高到 $${Uk * k}\\ \\mathrm{kV}$，输电线中的电流多大？`,
        ),
        answer: I2,
        unit: "A",
        mistakes: [{ value: I, why: t("That is the current at the old voltage.", "那是原来电压下的电流。") }],
        solution: t(
          `At the new voltage, $I = \\frac{P}{U} = \\frac{${show(P)}}{${show(U.mul(Q.of(k)))}} = ${qty(I2, "A")}$.

That is ${k} times less than the $${show(I)}\\ \\mathrm{A}$ at $${Uk}\\ \\mathrm{kV}$, so the loss in the lines is $${k * k}$ times less.

**Check.** $UI = ${show(U.mul(Q.of(k)))} \\times ${show(I2)} = ${show(P)}\\ \\mathrm{W}$. ✓`,
          `新电压下 $I = \\frac{P}{U} = \\frac{${show(P)}}{${show(U.mul(Q.of(k)))}} = ${qty(I2, "A")}$。

这是 $${Uk}\\ \\mathrm{kV}$ 时 $${show(I)}\\ \\mathrm{A}$ 的 $\\frac{1}{${k}}$，所以线路损失变为 $\\frac{1}{${k * k}}$。

**检验。** $UI = ${show(U.mul(Q.of(k)))} \\times ${show(I2)} = ${show(P)}\\ \\mathrm{W}$。✓`,
        ),
      });
    }
    // The voltage needed to keep the loss to a set share of the power.
    const pct = rng.pick([1, 4, 2, 5]);
    const target = P.mul(Q.of(pct, 100));
    const Isq = target.div(R);
    const I = sci(Math.sqrt(Isq.toNumber()));
    const U = sci(P.toNumber() / I.toNumber());
    return quantityProblem({
      prompt: t(
        `$${Pk}\\ \\mathrm{kW}$ is to be sent along lines of total resistance $${qty(R, "Ω")}$, losing only ${pct}% of it. At what voltage must it be sent?`,
        `要通过总电阻为 $${qty(R, "Ω")}$ 的输电线输送 $${Pk}\\ \\mathrm{kW}$ 的功率，损失只能占 ${pct}%。输电电压至少应为多少？`,
      ),
      answer: U,
      unit: "V",
      mistakes: [
        {
          value: sci(Math.sqrt(target.toNumber() * R.toNumber())),
          why: t(
            "The lines are not across the full voltage; find the current from the loss, then $U = \\frac{P}{I}$.",
            "输电电压不是加在输电线两端的；先由损失求电流，再用 $U = \\frac{P}{I}$。",
          ),
        },
      ],
      solution: t(
        `The loss may be $${pct}\\% \\times ${show(P)} = ${show(target)}\\ \\mathrm{W}$. From $I^2R = ${show(target)}$, $I = \\sqrt{\\frac{${show(target)}}{${show(R)}}} ${Number.isInteger(I.toNumber()) ? "=" : "\\approx"} ${approx(I, 3)}\\ \\mathrm{A}$.

Then $U = \\frac{P}{I} = \\frac{${show(P)}}{${approx(I, 3)}} \\approx ${approx(U, 3)}\\ \\mathrm{V}$.

**Check.** At this voltage, $\\left(\\frac{P}{U}\\right)^2R \\approx ${show(target)}\\ \\mathrm{W}$. ✓`,
        `允许的损失为 $${pct}\\% \\times ${show(P)} = ${show(target)}\\ \\mathrm{W}$。由 $I^2R = ${show(target)}$，$I = \\sqrt{\\frac{${show(target)}}{${show(R)}}} ${Number.isInteger(I.toNumber()) ? "=" : "\\approx"} ${approx(I, 3)}\\ \\mathrm{A}$。

于是 $U = \\frac{P}{I} = \\frac{${show(P)}}{${approx(I, 3)}} \\approx ${approx(U, 3)}\\ \\mathrm{V}$。

**检验。** 在这个电压下 $\\left(\\frac{P}{U}\\right)^2R \\approx ${show(target)}\\ \\mathrm{W}$。✓`,
      ),
    });
  },
};

const transmissionChain: KnowledgePointDef = {
  id: "step-up-and-step-down",
  title: t("From power station to user", "远距离输电的电路"),
  explanation: t(
    `A transmission system has four stages: the generator gives $U_1$; a **step-up** transformer raises it to $U_2 = \\frac{n_2}{n_1}U_1$; the lines carry $I_2 = \\frac{P}{U_2}$ and lose $\\Delta U = I_2R$, so the **step-down** transformer receives $U_3 = U_2 - I_2R$; it gives the user $U_4 = \\frac{n_4}{n_3}U_3$.

The powers satisfy $P_1 = P_2$, $P_2 = P_{\\text{loss}} + P_3$ and $P_3 = P_4$ for ideal transformers.

> **Watch out.** The step-down transformer receives less than the step-up one sends: subtract the voltage lost in the lines first.`,
    `远距离输电分四个环节：发电机输出电压 $U_1$；**升压**变压器把它升高到 $U_2 = \\frac{n_2}{n_1}U_1$；输电线中电流 $I_2 = \\frac{P}{U_2}$，电压损失 $\\Delta U = I_2R$，所以**降压**变压器得到的电压 $U_3 = U_2 - I_2R$；降压后用户得到 $U_4 = \\frac{n_4}{n_3}U_3$。

对理想变压器，功率关系为 $P_1 = P_2$，$P_2 = P_{\\text{损}} + P_3$，$P_3 = P_4$。

> **注意。** 降压变压器得到的电压比升压变压器输出的小：要先减去输电线上的电压损失。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["lineCurrent", "arriving", "user", "delivered"] as const);
    const [Pk, U1, k, R] = rng.pick([
      [100, 500, 20, 10],
      [200, 400, 25, 10],
      [50, 250, 20, 20],
      [400, 500, 40, 5],
      [80, 400, 10, 4],
      [120, 600, 20, 15],
    ] as const);
    const P = Q.of(Pk).mul(ten(3));
    const U2 = Q.of(U1 * k);
    const I2 = P.div(U2);
    const drop = I2.mul(Q.of(R));
    const U3 = U2.sub(drop);
    const n34 = U3.div(Q.of(220));
    const setup = t(
      `A generator gives $${qty(P, "W")}$ at $${U1}\\ \\mathrm{V}$. A step-up transformer of turns ratio $1 : ${k}$ feeds lines of total resistance $${R}\\ \\Omega$.`,
      `发电机以 $${U1}\\ \\mathrm{V}$ 的电压输出 $${qty(P, "W")}$ 的功率。升压变压器原、副线圈匝数比为 $1 : ${k}$，输电线总电阻为 $${R}\\ \\Omega$。`,
    );
    const stepUp = t(
      `The step-up transformer gives $U_2 = ${k} \\times ${U1} = ${show(U2)}\\ \\mathrm{V}$, and the line current is $I_2 = \\frac{P}{U_2} = \\frac{${show(P)}}{${show(U2)}} = ${show(I2)}\\ \\mathrm{A}$.`,
      `升压变压器输出 $U_2 = ${k} \\times ${U1} = ${show(U2)}\\ \\mathrm{V}$，输电线中的电流 $I_2 = \\frac{P}{U_2} = \\frac{${show(P)}}{${show(U2)}} = ${show(I2)}\\ \\mathrm{A}$。`,
    );
    if (ask === "lineCurrent")
      return quantityProblem({
        prompt: t(`${setup.en} What current flows in the lines?`, `${setup["zh-CN"]}输电线中的电流多大？`),
        answer: I2,
        unit: "A",
        mistakes: [
          {
            value: P.div(Q.of(U1)),
            why: t(
              "That is the generator's current; the lines carry the stepped-up voltage.",
              "那是发电机输出的电流；输电线上是升压后的电压。",
            ),
          },
        ],
        solution: t(
          `${stepUp.en}

The step-up transformer passes on all the power at ${k} times the voltage, so the current in the lines is ${k} times less than the generator's.

**Check.** The generator's current is $\\frac{${show(P)}}{${U1}} = ${show(P.div(Q.of(U1)))}\\ \\mathrm{A}$, and $\\frac{${show(P.div(Q.of(U1)))}}{${k}} = ${show(I2)}\\ \\mathrm{A}$. ✓`,
          `${stepUp["zh-CN"]}

升压变压器以 ${k} 倍的电压传递全部功率，所以输电线中的电流是发电机电流的 $\\frac{1}{${k}}$。

**检验。** 发电机电流为 $\\frac{${show(P)}}{${U1}} = ${show(P.div(Q.of(U1)))}\\ \\mathrm{A}$，$\\frac{${show(P.div(Q.of(U1)))}}{${k}} = ${show(I2)}\\ \\mathrm{A}$。✓`,
        ),
      });
    if (ask === "arriving")
      return quantityProblem({
        prompt: t(
          `${setup.en} What voltage reaches the primary of the step-down transformer at the far end?`,
          `${setup["zh-CN"]}远端降压变压器原线圈得到的电压是多少？`,
        ),
        answer: U3,
        unit: "V",
        mistakes: [{ value: U2, why: t("Subtract the voltage lost in the lines, $I_2R$.", "要减去输电线上的电压损失 $I_2R$。") }],
        solution: t(
          `${stepUp.en}

The lines lose $\\Delta U = I_2R = ${show(I2)} \\times ${R} = ${show(drop)}\\ \\mathrm{V}$, so $U_3 = ${show(U2)} - ${show(drop)} = ${qty(U3, "V")}$.

**Check.** The power arriving, $U_3I_2 = ${show(U3.mul(I2))}\\ \\mathrm{W}$, plus the loss $I_2^2R = ${show(I2.mul(I2).mul(Q.of(R)))}\\ \\mathrm{W}$, makes $${show(P)}\\ \\mathrm{W}$. ✓`,
          `${stepUp["zh-CN"]}

输电线上的电压损失 $\\Delta U = I_2R = ${show(I2)} \\times ${R} = ${show(drop)}\\ \\mathrm{V}$，所以 $U_3 = ${show(U2)} - ${show(drop)} = ${qty(U3, "V")}$。

**检验。** 到达的功率 $U_3I_2 = ${show(U3.mul(I2))}\\ \\mathrm{W}$ 加上损失 $I_2^2R = ${show(I2.mul(I2).mul(Q.of(R)))}\\ \\mathrm{W}$，等于 $${show(P)}\\ \\mathrm{W}$。✓`,
        ),
      });
    if (ask === "delivered") {
      const delivered = P.sub(I2.mul(I2).mul(Q.of(R)));
      return quantityProblem({
        prompt: t(
          `${setup.en} With ideal transformers, how much power reaches the users?`,
          `${setup["zh-CN"]}变压器都是理想的，用户得到的功率是多少？`,
        ),
        answer: delivered,
        unit: "W",
        mistakes: [
          { value: P, why: t("The lines lose $I_2^2R$ on the way.", "输电线上损失了 $I_2^2R$。") },
          {
            value: P.sub(
              P.div(Q.of(U1))
                .mul(P.div(Q.of(U1)))
                .mul(Q.of(R)),
            ),
            why: t(
              "The lines carry the stepped-up current $I_2$, not the generator's.",
              "输电线中是升压后的电流 $I_2$，而不是发电机的电流。",
            ),
          },
        ],
        solution: t(
          `${stepUp.en} The lines lose $I_2^2R = ${show(I2)}^2 \\times ${R} = ${show(I2.mul(I2).mul(Q.of(R)))}\\ \\mathrm{W}$.

The ideal step-down transformer passes on all it receives, so the users get $${show(P)} - ${show(I2.mul(I2).mul(Q.of(R)))} = ${qty(delivered, "W")}$.

**Check.** The efficiency is $${show(delivered.div(P).mul(Q.of(100)))}\\%$. ✓`,
          `${stepUp["zh-CN"]}输电线损失 $I_2^2R = ${show(I2)}^2 \\times ${R} = ${show(I2.mul(I2).mul(Q.of(R)))}\\ \\mathrm{W}$。

理想降压变压器把得到的功率全部传给用户，所以用户得到 $${show(P)} - ${show(I2.mul(I2).mul(Q.of(R)))} = ${qty(delivered, "W")}$。

**检验。** 输电效率为 $${show(delivered.div(P).mul(Q.of(100)))}\\%$。✓`,
        ),
      });
    }
    const ratio = U3.div(Q.of(220));
    return quantityProblem({
      prompt: t(
        `${setup.en} At the far end a step-down transformer supplies the users at $220\\ \\mathrm{V}$. What must its turns ratio $\\frac{n_3}{n_4}$ be?`,
        `${setup["zh-CN"]}远端降压变压器向用户提供 $220\\ \\mathrm{V}$ 的电压。它的匝数比 $\\frac{n_3}{n_4}$ 应为多少？`,
      ),
      answer: ratio,
      unit: "",
      mistakes: [
        {
          value: U2.div(Q.of(220)),
          why: t("Subtract the voltage lost in the lines before finding the ratio.", "求匝数比之前要减去输电线上的电压损失。"),
        },
      ],
      solution: t(
        `${stepUp.en} The lines lose $I_2R = ${show(drop)}\\ \\mathrm{V}$, so the step-down transformer receives $U_3 = ${show(U2)} - ${show(drop)} = ${show(U3)}\\ \\mathrm{V}$.

So $\\frac{n_3}{n_4} = \\frac{U_3}{U_4} = \\frac{${show(U3)}}{220} = ${show(n34)}$.

**Check.** $\\frac{${show(U3)}}{${show(n34)}} = 220\\ \\mathrm{V}$. ✓`,
        `${stepUp["zh-CN"]}输电线上电压损失 $I_2R = ${show(drop)}\\ \\mathrm{V}$，降压变压器得到 $U_3 = ${show(U2)} - ${show(drop)} = ${show(U3)}\\ \\mathrm{V}$。

所以 $\\frac{n_3}{n_4} = \\frac{U_3}{U_4} = \\frac{${show(U3)}}{220} = ${show(n34)}$。

**检验。** $\\frac{${show(U3)}}{${show(n34)}} = 220\\ \\mathrm{V}$。✓`,
      ),
    });
  },
};

/** powerTransmission teaches the loss in transmission lines, why the voltage is raised, and the whole chain. */
export const powerTransmission: TopicDef = {
  id: "power-transmission",
  title: t("Long-distance Power Transmission", "远距离输电"),
  summary: t(
    "Find the current, voltage drop and power lost in transmission lines, why raising the voltage k times cuts the loss k² times, and the voltages from generator to user.",
    "求输电线中的电流、电压损失和功率损失，理解电压提高 k 倍、损失减为 1/k² 的原因，求从发电机到用户的各级电压。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["transformers"],
  encompasses: [{ topic: "transformers", weight: 0.3 }],
  intro: t(
    `Power stations sit far from cities, sometimes thousands of kilometres away. Sending power that far along copper or aluminium wires would waste most of it as heat, unless the voltage is very high.

The trick is to send the same power with a small current. Transformers lift the voltage at the station and lower it again near the user.

In this lesson we work out the losses and voltages along a transmission line.`,
    `发电站往往远离城市，有时相距几千千米。用铜线或铝线把电能送这么远，大部分会变成热浪费掉，除非电压很高。

关键是用较小的电流输送同样的功率。变压器在发电站升高电压，在用户附近再降低电压。

这节课计算输电线上的损失和各级电压。`,
  ),
  knowledgePoints: [lineLoss, raiseVoltage, transmissionChain],
};

// ---------------------------------------------------------------- LC oscillation and electromagnetic waves

const waveFacts: readonly Fact[] = [
  fact(
    [
      "A charged capacitor is joined to a coil. At the moment the capacitor's charge is zero, what is the current in the circuit?",
      "把充了电的电容器与线圈相连。电容器所带电荷量为零的时刻，电路中的电流怎样？",
    ],
    ["Greatest", "最大"],
    [
      ["Zero", "为零"],
      ["Half the greatest", "最大值的一半"],
      ["Changing direction", "正在改变方向"],
    ],
    [
      "As the capacitor discharges, the coil's self-induction keeps the current growing until all the energy is in the coil's field, when the charge is zero.",
      "电容器放电时，线圈的自感使电流不断增大，到电荷量为零时，能量全部转化为线圈的磁场能，电流最大。",
    ],
  ),
  fact(
    ["In an LC circuit, at the moment the current is zero, where is all the energy?", "LC 振荡电路中，电流为零的时刻，能量全部在哪里？"],
    ["In the electric field of the capacitor", "电容器的电场中"],
    [
      ["In the magnetic field of the coil", "线圈的磁场中"],
      ["Shared equally between them", "两者各占一半"],
      ["It has all become heat", "全部变成了热"],
    ],
    [
      "When the current stops, the capacitor is fully charged, holding all the energy as electric field energy.",
      "电流为零时，电容器充电完毕，全部能量以电场能的形式储存在电容器中。",
    ],
  ),
  fact(
    ["In an ideal LC circuit, what is exchanged back and forth?", "理想 LC 振荡电路中，什么在来回转化？"],
    ["Electric field energy and magnetic field energy", "电场能和磁场能"],
    [
      ["Kinetic energy and potential energy", "动能和势能"],
      ["Charge and mass", "电荷和质量"],
      ["Heat and light", "热和光"],
    ],
    [
      "The capacitor's electric energy becomes the coil's magnetic energy and back again, like the energy of a swinging pendulum.",
      "电容器的电场能转化为线圈的磁场能，再转化回来，就像单摆的能量转化一样。",
    ],
  ),
  fact(
    [
      "Who first predicted electromagnetic waves, and who first made them in the laboratory?",
      "谁首先预言了电磁波？谁首先在实验室中产生了电磁波？",
    ],
    ["Maxwell predicted them; Hertz made them", "麦克斯韦预言，赫兹证实"],
    [
      ["Faraday predicted them; Maxwell made them", "法拉第预言，麦克斯韦证实"],
      ["Hertz predicted them; Marconi made them", "赫兹预言，马可尼证实"],
      ["Oersted predicted them; Faraday made them", "奥斯特预言，法拉第证实"],
    ],
    [
      "Maxwell's equations of 1865 predicted waves travelling at the speed of light; Hertz produced and detected them in 1887.",
      "1865 年麦克斯韦由他的方程组预言了以光速传播的波；1887 年赫兹产生并检测到了电磁波。",
    ],
  ),
  fact(
    ["By Maxwell's theory, what does a changing magnetic field produce?", "按照麦克斯韦理论，变化的磁场产生什么？"],
    ["An electric field", "电场"],
    [
      ["A steady magnetic field", "恒定的磁场"],
      ["Nothing", "什么都不产生"],
      ["A current only in wires", "只在导线中产生电流"],
    ],
    [
      "A changing magnetic field produces an electric field even in empty space; a wire there merely shows it by carrying an induced current.",
      "变化的磁场在周围空间产生电场，即使那里没有导体；导线只是通过感应电流把它显示出来。",
    ],
  ),
  fact(
    ["By Maxwell's theory, what does a changing electric field produce?", "按照麦克斯韦理论，变化的电场产生什么？"],
    ["A magnetic field", "磁场"],
    [
      ["A steady electric field", "恒定的电场"],
      ["Charge", "电荷"],
      ["Nothing in empty space", "在真空中什么都不产生"],
    ],
    [
      "Maxwell's key addition: a changing electric field produces a magnetic field just as a current does.",
      "麦克斯韦的关键补充：变化的电场像电流一样产生磁场。",
    ],
  ),
  fact(
    ["Can electromagnetic waves travel through a vacuum?", "电磁波能在真空中传播吗？"],
    ["Yes, at the speed of light", "能，以光速传播"],
    [
      ["No, they need a medium like sound", "不能，像声波一样需要介质"],
      ["Only at low frequencies", "只有低频的能"],
      ["Only near charges", "只能在电荷附近传播"],
    ],
    [
      "Each changing field produces the other, so the wave carries itself through empty space at 3 × 10⁸ m/s.",
      "变化的电场和磁场相互产生，电磁波可以在真空中以 3 × 10⁸ m/s 传播。",
    ],
  ),
  fact(
    ["Are electromagnetic waves transverse or longitudinal?", "电磁波是横波还是纵波？"],
    ["Transverse: the fields are at right angles to the direction of travel", "横波：电场和磁场都与传播方向垂直"],
    [
      ["Longitudinal", "纵波"],
      ["Both at once", "既是横波又是纵波"],
      ["Neither", "都不是"],
    ],
    [
      "The electric and magnetic fields are at right angles to each other and to the direction the wave travels.",
      "电场、磁场互相垂直，且都与传播方向垂直。",
    ],
  ),
  fact(
    ["Which is in the right order of increasing frequency?", "下列按频率由低到高排列，正确的是哪个？"],
    ["Radio waves, infrared, visible light, ultraviolet", "无线电波、红外线、可见光、紫外线"],
    [
      ["Visible light, radio waves, infrared, X-rays", "可见光、无线电波、红外线、X 射线"],
      ["Ultraviolet, visible light, infrared, radio waves", "紫外线、可见光、红外线、无线电波"],
      ["X-rays, ultraviolet, radio waves, visible light", "X 射线、紫外线、无线电波、可见光"],
    ],
    [
      "The electromagnetic spectrum runs radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays, from low to high frequency.",
      "电磁波谱按频率由低到高为：无线电波、微波、红外线、可见光、紫外线、X 射线、γ 射线。",
    ],
  ),
  fact(
    ["What is it called to put a sound signal onto a radio wave for sending?", "把声音信号加到无线电波上发送出去，这个过程叫什么？"],
    ["Modulation", "调制"],
    [
      ["Demodulation", "解调"],
      ["Tuning", "调谐"],
      ["Rectification", "整流"],
    ],
    [
      "The carrier wave is modulated by the signal, in amplitude (AM) or frequency (FM); the receiver tunes to it and demodulates it.",
      "用信号去调制载波，可以调幅（AM）或调频（FM）；接收机调谐到它后再解调。",
    ],
  ),
  fact(
    [
      "A radio receiver picks out one station by making its LC circuit's natural frequency equal to the station's. What is this called?",
      "收音机使其 LC 电路的固有频率与某电台的频率相同，从而选出该电台。这叫什么？",
    ],
    ["Tuning, using electrical resonance", "调谐，利用电谐振"],
    [
      ["Modulation", "调制"],
      ["Rectification", "整流"],
      ["Transformation", "变压"],
    ],
    [
      "When the circuit's natural frequency matches the incoming wave's, it resonates and responds strongly to that station alone.",
      "电路的固有频率与来波频率相同时发生电谐振，只对该电台产生强烈响应。",
    ],
  ),
];

const lcAndWaves: KnowledgePointDef = {
  id: "lc-oscillation-and-em-waves",
  title: t("LC oscillation and electromagnetic waves", "电磁振荡与电磁波"),
  explanation: t(
    `A charged capacitor joined to a coil makes an **LC circuit**. The capacitor discharges through the coil; the coil's self-induction keeps the current going after the charge is gone, charging the capacitor the other way, and so on. Energy passes back and forth between the capacitor's **electric field** and the coil's **magnetic field**: when the charge is greatest the current is zero, and when the charge is zero the current is greatest.

**Maxwell** saw that a changing magnetic field produces an electric field, and a changing electric field produces a magnetic field. The two can carry each other through empty space as an **electromagnetic wave**, transverse and travelling at $c = 3 \\times 10^8\\ \\mathrm{m/s}$. **Hertz** made and detected them in 1887. Radio sends a signal by **modulating** a carrier wave; a receiver picks a station by **tuning** its LC circuit to resonance.

> **Watch out.** Unlike sound, electromagnetic waves need no medium.`,
    `充了电的电容器与线圈相连组成 **LC 振荡电路**。电容器通过线圈放电；电荷放完后，线圈的自感使电流继续流动，给电容器反向充电，如此往复。能量在电容器的**电场**和线圈的**磁场**之间来回转化：电荷量最大时电流为零，电荷量为零时电流最大。

**麦克斯韦**认为，变化的磁场产生电场，变化的电场产生磁场。两者可以相互激发，在真空中以**电磁波**的形式传播，电磁波是横波，速度为 $c = 3 \\times 10^8\\ \\mathrm{m/s}$。1887 年**赫兹**产生并检测到了电磁波。无线电通过**调制**载波来传递信号；接收机通过使 LC 电路发生电谐振来**调谐**，选出电台。

> **注意。** 与声波不同，电磁波的传播不需要介质。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(waveFacts),
      t(
        "Changing electric and magnetic fields produce each other, and in an LC circuit exchange their energy; the answer agrees.",
        "变化的电场和磁场相互激发，在 LC 电路中相互转化能量；答案与此相符。",
      ),
    );
  },
};

const lcPeriod: KnowledgePointDef = {
  id: "period-of-an-lc-circuit",
  title: t("The period of an LC circuit, T = 2π√(LC)", "LC 电路的周期 T = 2π√(LC)"),
  explanation: t(
    `An LC circuit oscillates with period and frequency

$$T = 2\\pi\\sqrt{LC}, \\qquad f = \\frac{1}{2\\pi\\sqrt{LC}},$$

set by the circuit alone, not by how much it was charged. A larger inductance or capacitance gives a slower oscillation: making $C$ four times larger doubles the period. A radio is tuned by changing $C$ with a variable capacitor.

> **Watch out.** Use henries and farads: $1\\ \\mathrm{\\mu F} = 10^{-6}\\ \\mathrm{F}$, $1\\ \\mathrm{pF} = 10^{-12}\\ \\mathrm{F}$, $1\\ \\mathrm{mH} = 10^{-3}\\ \\mathrm{H}$.`,
    `LC 电路振荡的周期和频率为

$$T = 2\\pi\\sqrt{LC}, \\qquad f = \\frac{1}{2\\pi\\sqrt{LC}},$$

只由电路本身决定，与充电多少无关。电感或电容越大，振荡越慢：$C$ 变为 4 倍，周期变为 2 倍。收音机用可变电容器改变 $C$ 来调谐。

> **注意。** 要用亨和法：$1\\ \\mathrm{\\mu F} = 10^{-6}\\ \\mathrm{F}$，$1\\ \\mathrm{pF} = 10^{-12}\\ \\mathrm{F}$，$1\\ \\mathrm{mH} = 10^{-3}\\ \\mathrm{H}$。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["period", "frequency", "scale", "capacitance"] as const);
    if (ask === "scale") {
      const [k, root] = rng.pick([
        [4, 2],
        [9, 3],
        [16, 4],
        [25, 5],
      ] as const);
      const which = rng.pick(["capacitance", "inductance"] as const);
      const up = rng.pick([true, false]);
      const answer = up ? Q.of(root) : Q.of(1, root);
      const what = which === "capacitance" ? t("capacitance", "电容") : t("inductance", "电感");
      return quantityProblem({
        prompt: t(
          `The ${what.en} of an LC circuit is made ${up ? `${k} times larger` : `${k} times smaller`}. By what factor does its period change? (Give the new period divided by the old.)`,
          `把 LC 电路的${what["zh-CN"]}变为原来的 ${up ? `${k} 倍` : `$\\frac{1}{${k}}$`}。周期变为原来的几倍？（给出新周期与原周期之比。）`,
        ),
        answer,
        unit: "",
        mistakes: [
          {
            value: up ? Q.of(k) : Q.of(1, k),
            why: t("The period goes as the square root: $T = 2\\pi\\sqrt{LC}$.", "周期与平方根成正比：$T = 2\\pi\\sqrt{LC}$。"),
          },
        ],
        solution: t(
          `The period is $T = 2\\pi\\sqrt{LC}$, proportional to $\\sqrt{${which === "capacitance" ? "C" : "L"}}$.

So it changes by $\\sqrt{${up ? k : `\\frac{1}{${k}}`}} = ${show(answer)}$.

**Check.** The frequency changes the other way, by $\\frac{1}{${show(answer)}}$. ✓`,
          `周期 $T = 2\\pi\\sqrt{LC}$，与 $\\sqrt{${which === "capacitance" ? "C" : "L"}}$ 成正比。

所以周期变为原来的 $\\sqrt{${up ? k : `\\frac{1}{${k}}`}} = ${show(answer)}$ 倍。

**检验。** 频率反向变化，变为原来的 $\\frac{1}{${show(answer)}}$。✓`,
        ),
      });
    }
    const Lm = Q.of(rng.pick([1, 4, 10, 2, 5]));
    const L = Lm.mul(milli);
    const Cu = Q.of(rng.pick([1, 4, 10, 2, 25]));
    const C = Cu.mul(ten(-6));
    const T = sci(twoPi * Math.sqrt(L.toNumber() * C.toNumber()));
    const f = sci(1 / T.toNumber());
    const circuit = t(
      `An LC circuit has a coil of $${show(Lm)}\\ \\mathrm{mH}$ and a capacitor of $${show(Cu)}\\ \\mathrm{\\mu F}$.`,
      `LC 电路中线圈的电感为 $${show(Lm)}\\ \\mathrm{mH}$，电容器的电容为 $${show(Cu)}\\ \\mathrm{\\mu F}$。`,
    );
    const step = t(
      `In SI units $L = ${show(L)}\\ \\mathrm{H}$ and $C = ${show(C)}\\ \\mathrm{F}$, so $LC = ${show(L.mul(C))}\\ \\mathrm{s^2}$ and $T = 2\\pi\\sqrt{LC} \\approx ${approx(T, 3)}\\ \\mathrm{s}$.`,
      `用国际单位，$L = ${show(L)}\\ \\mathrm{H}$，$C = ${show(C)}\\ \\mathrm{F}$，所以 $LC = ${show(L.mul(C))}\\ \\mathrm{s^2}$，$T = 2\\pi\\sqrt{LC} \\approx ${approx(T, 3)}\\ \\mathrm{s}$。`,
    );
    if (ask === "period")
      return quantityProblem({
        prompt: t(`${circuit.en} What is the period of its oscillation?`, `${circuit["zh-CN"]}它的振荡周期是多少？`),
        answer: T,
        unit: "s",
        mistakes: [
          {
            value: sci(Math.sqrt(L.toNumber() * C.toNumber())),
            why: t("Multiply by $2\\pi$: $T = 2\\pi\\sqrt{LC}$.", "要乘以 $2\\pi$：$T = 2\\pi\\sqrt{LC}$。"),
          },
        ],
        solution: t(
          `${step.en}

The period depends only on $L$ and $C$, not on how much charge the capacitor began with.

**Check.** The frequency is $\\frac{1}{T} \\approx ${approx(f, 3)}\\ \\mathrm{Hz}$. ✓`,
          `${step["zh-CN"]}

周期只由 $L$ 和 $C$ 决定，与电容器最初的电荷量无关。

**检验。** 频率为 $\\frac{1}{T} \\approx ${approx(f, 3)}\\ \\mathrm{Hz}$。✓`,
        ),
      });
    if (ask === "frequency")
      return quantityProblem({
        prompt: t(`${circuit.en} What is the frequency of its oscillation?`, `${circuit["zh-CN"]}它的振荡频率是多少？`),
        answer: f,
        unit: "Hz",
        mistakes: [
          {
            value: sci(1 / Math.sqrt(L.toNumber() * C.toNumber())),
            why: t("Divide by $2\\pi$ too: $f = \\frac{1}{2\\pi\\sqrt{LC}}$.", "还要除以 $2\\pi$：$f = \\frac{1}{2\\pi\\sqrt{LC}}$。"),
          },
        ],
        solution: t(
          `${step.en}

So $f = \\frac{1}{T} \\approx ${approx(f, 3)}\\ \\mathrm{Hz}$.

**Check.** $f \\cdot T = 1$. ✓`,
          `${step["zh-CN"]}

所以 $f = \\frac{1}{T} \\approx ${approx(f, 3)}\\ \\mathrm{Hz}$。

**检验。** $f \\cdot T = 1$。✓`,
        ),
      });
    // The capacitance that tunes a coil to a given period.
    const [Lh, root] = rng.pick([
      ["0.1", "0.001"],
      ["0.4", "0.002"],
      ["0.9", "0.003"],
      ["0.1", "0.002"],
      ["0.4", "0.004"],
      ["0.25", "0.001"],
    ] as const);
    const [Lc, s] = [p(Lh), p(root)];
    const need = s.mul(s).div(Lc);
    return quantityProblem({
      prompt: t(
        `A coil of $${qty(Lc, "H")}$ is to oscillate with a period of $2\\pi \\times ${show(s)}\\ \\mathrm{s}$. What capacitance must be joined to it?`,
        `自感系数为 $${qty(Lc, "H")}$ 的线圈要以 $2\\pi \\times ${show(s)}\\ \\mathrm{s}$ 的周期振荡。应与它相连的电容器的电容为多大？`,
      ),
      answer: need,
      unit: "F",
      mistakes: [
        {
          value: s.div(Lc),
          why: t(
            `Square the time: $\\sqrt{LC} = ${show(s)}\\ \\mathrm{s}$ gives $C = \\frac{(${show(s)})^2}{L}$.`,
            `时间要平方：$\\sqrt{LC} = ${show(s)}\\ \\mathrm{s}$，所以 $C = \\frac{(${show(s)})^2}{L}$。`,
          ),
        },
      ],
      solution: t(
        `From $T = 2\\pi\\sqrt{LC}$, the period $2\\pi \\times ${show(s)}\\ \\mathrm{s}$ means $\\sqrt{LC} = ${show(s)}\\ \\mathrm{s}$, so $LC = ${show(s.mul(s))}\\ \\mathrm{s^2}$.

So $C = \\frac{${show(s.mul(s))}}{${show(Lc)}} = ${qty(need, "F")}$.

**Check.** $\\sqrt{${show(Lc)} \\times ${show(need)}} = ${show(s)}\\ \\mathrm{s}$. ✓`,
        `由 $T = 2\\pi\\sqrt{LC}$，周期为 $2\\pi \\times ${show(s)}\\ \\mathrm{s}$，即 $\\sqrt{LC} = ${show(s)}\\ \\mathrm{s}$，所以 $LC = ${show(s.mul(s))}\\ \\mathrm{s^2}$。

所以 $C = \\frac{${show(s.mul(s))}}{${show(Lc)}} = ${qty(need, "F")}$。

**检验。** $\\sqrt{${show(Lc)} \\times ${show(need)}} = ${show(s)}\\ \\mathrm{s}$。✓`,
      ),
    });
  },
};

const emWavelength: KnowledgePointDef = {
  id: "wavelength-of-electromagnetic-waves",
  title: t("Wavelength and frequency, c = λf", "电磁波的波长与频率 c = λf"),
  explanation: t(
    `All electromagnetic waves travel through a vacuum, and very nearly through air, at

$$c = \\lambda f = 3.0 \\times 10^8\\ \\mathrm{m/s}.$$

So a higher frequency means a shorter wavelength. An FM station at $100\\ \\mathrm{MHz}$ sends waves $\\lambda = \\frac{3 \\times 10^8}{1 \\times 10^8} = 3\\ \\mathrm{m}$ long; a $2.4\\ \\mathrm{GHz}$ Wi-Fi signal has $\\lambda = 0.125\\ \\mathrm{m}$.

> **Watch out.** Turn kHz, MHz and GHz into hertz: $1\\ \\mathrm{MHz} = 10^6\\ \\mathrm{Hz}$, $1\\ \\mathrm{GHz} = 10^9\\ \\mathrm{Hz}$.`,
    `所有电磁波在真空中（在空气中也近似）的传播速度都是

$$c = \\lambda f = 3.0 \\times 10^8\\ \\mathrm{m/s}.$$

所以频率越高，波长越短。$100\\ \\mathrm{MHz}$ 的调频电台发出的电磁波波长 $\\lambda = \\frac{3 \\times 10^8}{1 \\times 10^8} = 3\\ \\mathrm{m}$；$2.4\\ \\mathrm{GHz}$ 的 Wi-Fi 信号波长 $\\lambda = 0.125\\ \\mathrm{m}$。

> **注意。** kHz、MHz、GHz 要化为赫兹：$1\\ \\mathrm{MHz} = 10^6\\ \\mathrm{Hz}$，$1\\ \\mathrm{GHz} = 10^9\\ \\mathrm{Hz}$。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["wavelength", "frequency", "gigahertz", "distance"] as const);
    const c = Q.of(3).mul(ten(8));
    if (ask === "distance") {
      const km = Q.of(rng.pick([300, 600, 1500, 3000, 900]));
      const s = km.mul(ten(3)).div(c);
      return quantityProblem({
        prompt: t(
          `How long does a radio signal take to travel $${show(km)}\\ \\mathrm{km}$?`,
          `无线电信号传播 $${show(km)}\\ \\mathrm{km}$ 需要多长时间？`,
        ),
        answer: s,
        unit: "s",
        mistakes: [{ value: km.div(c), why: t("Turn kilometres into metres.", "千米要化为米。") }],
        solution: t(
          `Radio waves travel at $c = 3 \\times 10^8\\ \\mathrm{m/s}$. The distance is $${show(km.mul(ten(3)))}\\ \\mathrm{m}$.

So $t = \\frac{s}{c} = \\frac{${show(km.mul(ten(3)))}}{3 \\times 10^8} = ${qty(s, "s")}$.

**Check.** Light covers $300\\ \\mathrm{km}$ in a thousandth of a second. ✓`,
          `无线电波的速度 $c = 3 \\times 10^8\\ \\mathrm{m/s}$，距离为 $${show(km.mul(ten(3)))}\\ \\mathrm{m}$。

所以 $t = \\frac{s}{c} = \\frac{${show(km.mul(ten(3)))}}{3 \\times 10^8} = ${qty(s, "s")}$。

**检验。** 光千分之一秒走 $300\\ \\mathrm{km}$。✓`,
        ),
      });
    }
    if (ask === "gigahertz") {
      const ghz = p(rng.pick(["2.4", "5", "1.5", "3", "6"]));
      const lam = c.div(ghz.mul(ten(9)));
      return quantityProblem({
        prompt: t(
          `A wireless signal has a frequency of $${show(ghz)}\\ \\mathrm{GHz}$. What is its wavelength?`,
          `无线信号的频率为 $${show(ghz)}\\ \\mathrm{GHz}$。它的波长是多少？`,
        ),
        answer: lam,
        unit: "m",
        mistakes: [
          {
            value: c.div(ghz.mul(ten(6))),
            why: t("$1\\ \\mathrm{GHz} = 10^9\\ \\mathrm{Hz}$.", "$1\\ \\mathrm{GHz} = 10^9\\ \\mathrm{Hz}$。"),
          },
        ],
        solution: t(
          `The frequency is $f = ${show(ghz)} \\times 10^9\\ \\mathrm{Hz}$.

So $\\lambda = \\frac{c}{f} = \\frac{3 \\times 10^8}{${show(ghz)} \\times 10^9} = ${qty(lam, "m")}$.

**Check.** $\\lambda f = ${show(lam)} \\times ${show(ghz.mul(ten(9)))} = 3 \\times 10^8\\ \\mathrm{m/s}$. ✓`,
          `频率 $f = ${show(ghz)} \\times 10^9\\ \\mathrm{Hz}$。

所以 $\\lambda = \\frac{c}{f} = \\frac{3 \\times 10^8}{${show(ghz)} \\times 10^9} = ${qty(lam, "m")}$。

**检验。** $\\lambda f = ${show(lam)} \\times ${show(ghz.mul(ten(9)))} = 3 \\times 10^8\\ \\mathrm{m/s}$。✓`,
        ),
      });
    }
    if (ask === "wavelength") {
      const mhz = Q.of(rng.pick([100, 90, 75, 60, 150, 120]));
      const lam = c.div(mhz.mul(ten(6)));
      return quantityProblem({
        prompt: t(
          `A radio station broadcasts at $${show(mhz)}\\ \\mathrm{MHz}$. What is the wavelength of its waves?`,
          `某电台的发射频率为 $${show(mhz)}\\ \\mathrm{MHz}$。它发出的电磁波波长是多少？`,
        ),
        answer: lam,
        unit: "m",
        mistakes: [
          { value: c.div(mhz), why: t("$1\\ \\mathrm{MHz} = 10^6\\ \\mathrm{Hz}$.", "$1\\ \\mathrm{MHz} = 10^6\\ \\mathrm{Hz}$。") },
          {
            value: mhz.mul(ten(6)).div(c),
            why: t("$\\lambda = \\frac{c}{f}$, not $\\frac{f}{c}$.", "$\\lambda = \\frac{c}{f}$，而不是 $\\frac{f}{c}$。"),
          },
        ],
        solution: t(
          `The frequency is $f = ${show(mhz)} \\times 10^6\\ \\mathrm{Hz}$, and radio waves travel at $c = 3 \\times 10^8\\ \\mathrm{m/s}$.

So $\\lambda = \\frac{c}{f} = \\frac{3 \\times 10^8}{${show(mhz)} \\times 10^6} = ${qty(lam, "m")}$.

**Check.** FM radio waves are a few metres long. ✓`,
          `频率 $f = ${show(mhz)} \\times 10^6\\ \\mathrm{Hz}$，无线电波速度 $c = 3 \\times 10^8\\ \\mathrm{m/s}$。

所以 $\\lambda = \\frac{c}{f} = \\frac{3 \\times 10^8}{${show(mhz)} \\times 10^6} = ${qty(lam, "m")}$。

**检验。** 调频广播的波长为几米。✓`,
        ),
      });
    }
    const lam = Q.of(rng.pick([300, 500, 1000, 200, 600]));
    const f = c.div(lam);
    return quantityProblem({
      prompt: t(
        `A medium-wave radio station sends waves $${qty(lam, "m")}$ long. What is their frequency?`,
        `某中波电台发出的电磁波波长为 $${qty(lam, "m")}$。它的频率是多少？`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: [{ value: lam.div(c), why: t("$f = \\frac{c}{\\lambda}$.", "$f = \\frac{c}{\\lambda}$。") }],
      solution: t(
        `From $c = \\lambda f$,

$$f = \\frac{c}{\\lambda} = \\frac{3 \\times 10^8}{${show(lam)}} = ${qty(f, "Hz")}.$$

**Check.** That is $${show(f.div(ten(3)))}\\ \\mathrm{kHz}$, in the medium-wave band. ✓`,
        `由 $c = \\lambda f$，

$$f = \\frac{c}{\\lambda} = \\frac{3 \\times 10^8}{${show(lam)}} = ${qty(f, "Hz")}.$$

**检验。** 即 $${show(f.div(ten(3)))}\\ \\mathrm{kHz}$，在中波波段内。✓`,
      ),
    });
  },
};

/** lcAndElectromagneticWaves teaches LC oscillation, Maxwell's waves and c = λf. */
export const lcAndElectromagneticWaves: TopicDef = {
  id: "lc-oscillation-and-electromagnetic-waves",
  title: t("Electromagnetic Oscillation and Waves", "电磁振荡与电磁波"),
  summary: t(
    "Follow the energy in an LC circuit, find its period 2π√(LC), and use Maxwell's waves and c = λf for radio.",
    "分析 LC 电路中的能量转化，求周期 2π√(LC)，认识麦克斯韦预言的电磁波，用 c = λf 计算无线电波。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["self-and-mutual-induction", "capacitors", "the-wave-equation"],
  encompasses: [{ topic: "self-and-mutual-induction", weight: 0.2 }],
  intro: t(
    `Join a charged capacitor to a coil, and the charge does not simply drain away: it sloshes back and forth, thousands or millions of times a second, like a swinging pendulum.

Maxwell saw that such changing fields should spread out into space at the speed of light. Twenty years later Hertz caught them, and today they carry radio, television, phone calls and Wi-Fi.

In this lesson we study LC circuits and the electromagnetic waves they send out.`,
    `把充了电的电容器与线圈相连，电荷不会简单地放完，而是每秒来回振荡几千次甚至几百万次，就像摆动的单摆。

麦克斯韦认为，这样变化的场会以光速向空间传播。二十年后赫兹捕捉到了它们；今天，它们承载着广播、电视、电话和 Wi-Fi。

这节课学习 LC 振荡电路和它发出的电磁波。`,
  ),
  knowledgePoints: [lcAndWaves, lcPeriod, emWavelength],
};

// ---------------------------------------------------------------- sensors

const sensorFacts: readonly Fact[] = [
  fact(
    ["What does a sensor do?", "传感器的作用是什么？"],
    ["Turns a physical quantity, such as temperature or light, into an electrical one", "把温度、光照等物理量转换为电学量"],
    [
      ["Stores electrical energy", "储存电能"],
      ["Turns alternating current into direct current", "把交流电变成直流电"],
      ["Raises a voltage", "升高电压"],
    ],
    [
      "A sensor senses a non-electrical quantity and turns it into a voltage, current or resistance that a circuit can measure and act on.",
      "传感器感受非电学量，把它转换为电压、电流、电阻等电路可以测量和处理的电学量。",
    ],
  ),
  fact(
    [
      "How does the resistance of a common (NTC) thermistor change as it warms up?",
      "常见的（负温度系数）热敏电阻温度升高时，阻值怎样变化？",
    ],
    ["It falls", "减小"],
    [
      ["It rises", "增大"],
      ["It stays the same", "不变"],
      ["It falls to zero", "减为零"],
    ],
    [
      "In the semiconductor of an NTC thermistor, more charge carriers are freed as it warms, so its resistance falls.",
      "负温度系数热敏电阻的半导体材料温度升高时，载流子增多，电阻减小。",
    ],
  ),
  fact(
    ["How does the resistance of a metal wire change as it warms up?", "金属导线温度升高时，电阻怎样变化？"],
    ["It rises", "增大"],
    [
      ["It falls", "减小"],
      ["It stays the same", "不变"],
      ["It falls to zero", "减为零"],
    ],
    [
      "In a metal, the vibrating ions scatter the electrons more as it warms; a platinum resistance thermometer uses this.",
      "金属温度升高时，离子振动加剧，对电子的阻碍增大；铂电阻温度计就利用了这一点。",
    ],
  ),
  fact(
    [
      "How does the resistance of a light-dependent resistor (photoresistor) change in brighter light?",
      "光敏电阻在光照增强时，阻值怎样变化？",
    ],
    ["It falls", "减小"],
    [
      ["It rises", "增大"],
      ["It stays the same", "不变"],
      ["It rises, then falls", "先增大后减小"],
    ],
    [
      "Light frees charge carriers in the photoresistor's semiconductor, so the brighter the light, the smaller its resistance.",
      "光照使光敏电阻的半导体中产生更多载流子，光越强，电阻越小。",
    ],
  ),
  fact(
    ["Which sensing element lets a street lamp switch itself on at dusk?", "使路灯在黄昏时自动点亮的敏感元件是哪种？"],
    ["A photoresistor", "光敏电阻"],
    [
      ["A thermistor", "热敏电阻"],
      ["A Hall element", "霍尔元件"],
      ["A strain gauge", "应变片"],
    ],
    [
      "As the light fades, the photoresistor's resistance rises, and the circuit uses the change to switch on the lamp.",
      "光线变暗时，光敏电阻的阻值增大，电路利用这一变化点亮路灯。",
    ],
  ),
  fact(
    ["Which sensing element does an electronic thermometer most often use?", "电子体温计最常用哪种敏感元件？"],
    ["A thermistor", "热敏电阻"],
    [
      ["A photoresistor", "光敏电阻"],
      ["A Hall element", "霍尔元件"],
      ["A microphone", "话筒"],
    ],
    [
      "A thermistor's resistance changes strongly with temperature, which the circuit converts into a reading.",
      "热敏电阻的阻值随温度变化显著，电路把这一变化转换为读数。",
    ],
  ),
  fact(
    ["A Hall element turns which quantity into a voltage?", "霍尔元件把哪个量转换为电压？"],
    ["Magnetic flux density", "磁感应强度"],
    [
      ["Temperature", "温度"],
      ["Light intensity", "光照强度"],
      ["Pressure", "压力"],
    ],
    [
      "A current through a Hall element in a field gives a Hall voltage proportional to B.",
      "电流通过处在磁场中的霍尔元件，产生与 B 成正比的霍尔电压。",
    ],
  ),
  fact(
    [
      "An electronic scale weighs by a strain gauge bonded to a metal beam. What happens to the gauge as the load grows?",
      "电子秤用贴在金属梁上的应变片称重。载荷增大时，应变片怎样变化？",
    ],
    ["It is stretched or squeezed, and its resistance changes", "被拉伸或压缩，电阻随之变化"],
    [
      ["It heats up and glows", "发热发光"],
      ["It becomes magnetised", "被磁化"],
      ["It makes a current by itself", "自己产生电流"],
    ],
    [
      "The beam bends under the load, deforming the gauge's thin wire or film; its length and cross-section change, and so its resistance.",
      "梁在载荷下弯曲，使应变片的细丝或薄膜变形，长度和横截面积改变，电阻随之改变。",
    ],
  ),
  fact(
    ["A capacitive touch screen senses a finger. What does the finger change?", "电容式触摸屏怎样感知手指？手指改变了什么？"],
    ["The capacitance at the point touched", "触摸点处的电容"],
    [
      ["The screen's temperature", "屏幕的温度"],
      ["The light falling on the screen", "照到屏幕上的光"],
      ["The magnetic field of the screen", "屏幕的磁场"],
    ],
    [
      "The conducting finger forms a capacitor with the electrodes under the glass, and the circuit detects where the capacitance changed.",
      "导电的手指与玻璃下的电极形成电容器，电路检测出电容变化的位置。",
    ],
  ),
  fact(
    ["A dynamic microphone turns sound into an electrical signal. How?", "动圈式话筒怎样把声音转换为电信号？"],
    ["A coil on its diaphragm moves in a magnet's field, inducing an emf", "膜片上的线圈在磁铁的磁场中运动，产生感应电动势"],
    [
      ["Sound heats a thermistor", "声音加热热敏电阻"],
      ["Sound charges a capacitor directly", "声音直接给电容器充电"],
      ["Sound changes the light on a photoresistor", "声音改变照到光敏电阻上的光"],
    ],
    [
      "Sound makes the diaphragm vibrate, the coil moves in the field, and electromagnetic induction gives a matching emf.",
      "声音使膜片振动，线圈在磁场中运动，通过电磁感应产生相应的电动势。",
    ],
  ),
  fact(
    [
      "A smoke alarm of one common type sees smoke scatter light onto a sensor. Which element detects it?",
      "一种常见的烟雾报警器利用烟雾散射的光照射到元件上来报警。检测的是哪种元件？",
    ],
    ["A photosensitive element", "光敏元件"],
    [
      ["A thermistor", "热敏电阻"],
      ["A Hall element", "霍尔元件"],
      ["A strain gauge", "应变片"],
    ],
    [
      "Smoke scatters light from a source onto a photodiode or photoresistor, whose electrical response sets off the alarm.",
      "烟雾把光源发出的光散射到光电二极管或光敏电阻上，它的电学响应触发报警。",
    ],
  ),
];

const sensingElements: KnowledgePointDef = {
  id: "sensing-elements",
  title: t("Sensing elements", "敏感元件"),
  explanation: t(
    `A **sensor** turns a physical quantity into an electrical one that a circuit can measure or act on. Common sensing elements:

- **thermistor** (NTC): resistance **falls** as temperature rises; used in thermometers and fire alarms;
- **metal resistance thermometer**: resistance **rises** with temperature;
- **photoresistor** (LDR): resistance **falls** in brighter light; used in automatic lights;
- **Hall element**: gives a voltage proportional to the magnetic field;
- **strain gauge**: resistance changes as it is stretched; used in electronic scales;
- **capacitive** sensors: touch screens; **dynamic microphones**: induction.

> **Watch out.** Semiconductor elements (thermistors, photoresistors) lose resistance as they warm or are lit; metals gain it as they warm.`,
    `**传感器**把物理量转换为电路可以测量或处理的电学量。常见的敏感元件有：

- **热敏电阻**（负温度系数）：温度升高时电阻**减小**；用于体温计、火灾报警器；
- **金属热电阻**：电阻随温度升高而**增大**；
- **光敏电阻**：光照增强时电阻**减小**；用于自动路灯；
- **霍尔元件**：输出与磁感应强度成正比的电压；
- **应变片**：受拉伸时电阻改变；用于电子秤；
- **电容式**传感器：触摸屏；**动圈式话筒**：利用电磁感应。

> **注意。** 半导体元件（热敏电阻、光敏电阻）受热或受光时电阻减小；金属受热时电阻增大。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(sensorFacts),
      t(
        "A sensor turns a non-electrical quantity into an electrical one through a property of its element; the answer agrees.",
        "传感器利用元件的特性把非电学量转换为电学量；答案与此相符。",
      ),
    );
  },
};

/** SensorCase is a sensor in series with a fixed resistor: which sensor, which way its stimulus changes, and what is asked. */
const sensorCases: readonly (readonly ["thermistor" | "photoresistor", boolean, "current" | "fixed" | "sensor"])[] = [
  ["thermistor", true, "current"],
  ["photoresistor", false, "fixed"],
  ["thermistor", false, "sensor"],
  ["photoresistor", true, "current"],
  ["thermistor", true, "fixed"],
  ["photoresistor", false, "sensor"],
  ["thermistor", false, "current"],
  ["photoresistor", true, "fixed"],
  ["thermistor", true, "sensor"],
  ["photoresistor", false, "current"],
  ["thermistor", false, "fixed"],
  ["photoresistor", true, "sensor"],
];

const sensorsInCircuits: KnowledgePointDef = {
  id: "sensors-in-circuits",
  title: t("Sensors in circuits", "传感器电路的动态分析"),
  explanation: t(
    `A sensing element in series with a fixed resistor $R_0$ across a supply of negligible internal resistance makes a **potential divider**. When the sensor's resistance $R_s$ changes:

1. the total resistance changes the same way, so the current $I = \\frac{E}{R_0 + R_s}$ changes the **opposite** way;
2. the voltage across the fixed resistor, $IR_0$, follows the current;
3. the voltage across the sensor takes the rest, $E - IR_0$, and so changes the **same** way as $R_s$.

For example, as an NTC thermistor warms, $R_s$ falls: the current and the voltage across $R_0$ rise, and the voltage across the thermistor falls.

> **Watch out.** First decide which way the sensor's resistance changes; everything else follows from it.`,
    `敏感元件与定值电阻 $R_0$ 串联，接在内阻可忽略的电源上，组成**分压电路**。敏感元件的电阻 $R_s$ 变化时：

1. 总电阻同向变化，电流 $I = \\frac{E}{R_0 + R_s}$ **反向**变化；
2. 定值电阻两端的电压 $IR_0$ 随电流变化；
3. 敏感元件两端的电压为其余部分 $E - IR_0$，与 $R_s$ **同向**变化。

例如负温度系数热敏电阻温度升高时，$R_s$ 减小：电流和 $R_0$ 两端的电压增大，热敏电阻两端的电压减小。

> **注意。** 先判断敏感元件的电阻怎样变化，其余都由它推出。`,
  ),
  generate(rng) {
    const [sensor, up, asked] = rng.cycle(sensorCases);
    const name = sensor === "thermistor" ? t("an NTC thermistor", "负温度系数热敏电阻") : t("a photoresistor", "光敏电阻");
    const change =
      sensor === "thermistor"
        ? up
          ? t("The temperature rises.", "温度升高。")
          : t("The temperature falls.", "温度降低。")
        : up
          ? t("The light falling on it gets brighter.", "照射到它上面的光增强。")
          : t("The light falling on it gets dimmer.", "照射到它上面的光减弱。");
    // Both elements lose resistance as their stimulus grows.
    const rFalls = up;
    const result = asked === "sensor" ? (rFalls ? "decreases" : "increases") : rFalls ? "increases" : "decreases";
    const label = {
      increases: t("It increases", "增大"),
      decreases: t("It decreases", "减小"),
      same: t("It stays the same", "不变"),
    } as const;
    const what = {
      current: t("the current in the circuit", "电路中的电流"),
      fixed: t("the voltage across the fixed resistor", "定值电阻两端的电压"),
      sensor: t(`the voltage across the ${sensor}`, `${sensor === "thermistor" ? "热敏电阻" : "光敏电阻"}两端的电压`),
    }[asked];
    const why = t(
      "Find how the sensor's resistance changes, then the current, then each voltage.",
      "先判断敏感元件电阻的变化，再判断电流，最后判断各部分电压。",
    );
    return choiceProblem(rng, {
      prompt: t(
        `${name.en[0]?.toUpperCase()}${name.en.slice(1)} is joined in series with a fixed resistor across a battery of negligible internal resistance. ${change.en} What happens to ${what.en}?`,
        `${name["zh-CN"]}与定值电阻串联，接在内阻可忽略的电池两端。${change["zh-CN"]}${what["zh-CN"]}怎样变化？`,
      ),
      correct: label[result],
      wrong: (["increases", "decreases", "same"] as const).filter((x) => x !== result).map((x) => ({ text: label[x], why })),
      solution: t(
        `The ${sensor}'s resistance ${rFalls ? "falls" : "rises"}, so the total resistance ${rFalls ? "falls" : "rises"} and the current $\\frac{E}{R_0 + R_s}$ ${rFalls ? "rises" : "falls"}. ${asked === "current" ? "" : asked === "fixed" ? `The voltage across the fixed resistor, $IR_0$, ${rFalls ? "rises" : "falls"} with it.` : `The fixed resistor takes ${rFalls ? "more" : "less"} voltage, $IR_0$, so the ${sensor} is left with ${rFalls ? "less" : "more"} of the battery's $E$.`}

So ${what.en} **${label[result].en.toLowerCase().replace("it ", "")}**.

**Check.** The two voltages always add up to $E$, so as one rises the other falls. ✓`,
        `${sensor === "thermistor" ? "热敏电阻" : "光敏电阻"}的阻值${rFalls ? "减小" : "增大"}，总电阻${rFalls ? "减小" : "增大"}，电流 $\\frac{E}{R_0 + R_s}$ ${rFalls ? "增大" : "减小"}。${asked === "current" ? "" : asked === "fixed" ? `定值电阻两端电压 $IR_0$ 随之${rFalls ? "增大" : "减小"}。` : `定值电阻分得的电压 $IR_0$ ${rFalls ? "增大" : "减小"}，敏感元件分得电源电压 $E$ 中${rFalls ? "更少" : "更多"}的部分。`}

所以${what["zh-CN"]}**${label[result]["zh-CN"]}**。

**检验。** 两部分电压之和总等于 $E$，一个增大，另一个就减小。✓`,
      ),
    });
  },
};

const sensorDivider: KnowledgePointDef = {
  id: "a-sensor-in-a-potential-divider",
  title: t("Voltages in a sensor circuit", "传感器电路的计算"),
  explanation: t(
    `With a sensor of resistance $R_s$ in series with a fixed resistor $R_0$ across a supply $E$ of negligible internal resistance,

$$I = \\frac{E}{R_0 + R_s}, \\qquad U_0 = \\frac{R_0}{R_0 + R_s}E, \\qquad U_s = \\frac{R_s}{R_0 + R_s}E.$$

An alarm or switch joined across one of them acts when that voltage passes a set value; choosing $R_0$ sets the temperature or brightness at which it acts.

> **Watch out.** Read the sensor's resistance for the stated condition from the problem; it is not a fixed value.`,
    `敏感元件电阻 $R_s$ 与定值电阻 $R_0$ 串联，接在内阻可忽略、电动势为 $E$ 的电源上，

$$I = \\frac{E}{R_0 + R_s}, \\qquad U_0 = \\frac{R_0}{R_0 + R_s}E, \\qquad U_s = \\frac{R_s}{R_0 + R_s}E.$$

把报警器或开关接在其中一个两端，当这个电压超过设定值时它就动作；选择 $R_0$ 就可以设定动作时的温度或亮度。

> **注意。** 敏感元件的电阻要按题中给出的条件读取，它不是一个固定值。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["fixedVoltage", "sensorVoltage", "current", "chooseR"] as const);
    const E = Q.of(rng.pick([6, 12, 9, 10]));
    const [Rs, R0] = rng
      .pick([
        [2000, 1000],
        [500, 1000],
        [4000, 2000],
        [1000, 4000],
        [300, 200],
        [10000, 5000],
      ] as const)
      .map((x) => Q.of(x)) as [Q, Q];
    const sensor = rng.pick(["thermistor", "photoresistor"] as const);
    const cond =
      sensor === "thermistor"
        ? t(
            `a thermistor whose resistance at the present temperature is $${qty(Rs, "Ω")}$`,
            `热敏电阻，在当前温度下阻值为 $${qty(Rs, "Ω")}$`,
          )
        : t(`a photoresistor whose resistance in the present light is $${qty(Rs, "Ω")}$`, `光敏电阻，在当前光照下阻值为 $${qty(Rs, "Ω")}$`);
    const setup = t(
      `A fixed resistor of $${qty(R0, "Ω")}$ is joined in series with ${cond.en}, across a $${qty(E, "V")}$ supply of negligible internal resistance.`,
      `$${qty(R0, "Ω")}$ 的定值电阻与${cond["zh-CN"]}串联，接在电动势为 $${qty(E, "V")}$、内阻可忽略的电源上。`,
    );
    const I = E.div(R0.add(Rs));
    const U0 = I.mul(R0);
    const Us = I.mul(Rs);
    const stepI = t(
      `The current is $I = \\frac{E}{R_0 + R_s} = \\frac{${show(E)}}{${show(R0.add(Rs))}} = ${show(I)}\\ \\mathrm{A}$.`,
      `电流 $I = \\frac{E}{R_0 + R_s} = \\frac{${show(E)}}{${show(R0.add(Rs))}} = ${show(I)}\\ \\mathrm{A}$。`,
    );
    if (ask === "chooseR") {
      const Ut = rng.pick([3, 4, 2]);
      const Et = E.toNumber() > Ut ? E : Q.of(12);
      // The alarm across the fixed resistor sounds when U0 reaches Ut: R0 = Ut·Rs/(E − Ut).
      const need = Q.of(Ut)
        .mul(Rs)
        .div(Et.sub(Q.of(Ut)));
      return quantityProblem({
        prompt: t(
          `An alarm joined across a fixed resistor sounds when the voltage across it reaches $${Ut}\\ \\mathrm{V}$. The resistor is in series with ${cond.en.replace("at the present temperature", "at the alarm temperature").replace("in the present light", "at the alarm brightness")}, across a $${qty(Et, "V")}$ supply of negligible internal resistance. What must the fixed resistance be?`,
          `接在定值电阻两端的报警器在电压达到 $${Ut}\\ \\mathrm{V}$ 时报警。定值电阻与${cond["zh-CN"].replace("在当前温度下", "在报警温度下").replace("在当前光照下", "在报警光照下")}串联，接在电动势为 $${qty(Et, "V")}$、内阻可忽略的电源上。定值电阻应为多大？`,
        ),
        answer: need,
        unit: "Ω",
        mistakes: [
          {
            value: Q.of(Ut).mul(Rs).div(Et),
            why: t(
              "The sensor takes $E - U_0$, not $E$: $\\frac{R_0}{R_s} = \\frac{U_0}{E - U_0}$.",
              "敏感元件分得 $E - U_0$，而不是 $E$：$\\frac{R_0}{R_s} = \\frac{U_0}{E - U_0}$。",
            ),
          },
        ],
        solution: t(
          `At the moment of alarm the fixed resistor has $${Ut}\\ \\mathrm{V}$ and the sensor the rest, $${show(Et)} - ${Ut} = ${show(Et.sub(Q.of(Ut)))}\\ \\mathrm{V}$. In series, voltages are in the ratio of the resistances.

So $R_0 = R_s \\times \\frac{${Ut}}{${show(Et.sub(Q.of(Ut)))}} = ${show(Rs)} \\times \\frac{${Ut}}{${show(Et.sub(Q.of(Ut)))}} = ${qty(need, "Ω")}$.

**Check.** $\\frac{R_0}{R_0 + R_s}E = \\frac{${show(need)}}{${show(need.add(Rs))}} \\times ${show(Et)} = ${show(need.div(need.add(Rs)).mul(Et))}\\ \\mathrm{V}$. ✓`,
          `报警时定值电阻两端为 $${Ut}\\ \\mathrm{V}$，敏感元件分得其余的 $${show(Et)} - ${Ut} = ${show(Et.sub(Q.of(Ut)))}\\ \\mathrm{V}$。串联电路中电压与电阻成正比。

所以 $R_0 = R_s \\times \\frac{${Ut}}{${show(Et.sub(Q.of(Ut)))}} = ${show(Rs)} \\times \\frac{${Ut}}{${show(Et.sub(Q.of(Ut)))}} = ${qty(need, "Ω")}$。

**检验。** $\\frac{R_0}{R_0 + R_s}E = \\frac{${show(need)}}{${show(need.add(Rs))}} \\times ${show(Et)} = ${show(need.div(need.add(Rs)).mul(Et))}\\ \\mathrm{V}$。✓`,
        ),
      });
    }
    if (ask === "current")
      return quantityProblem({
        prompt: t(`${setup.en} What current flows?`, `${setup["zh-CN"]}电路中的电流多大？`),
        answer: I,
        unit: "A",
        mistakes: [
          {
            value: E.div(R0),
            why: t("The sensor is in series too: divide by $R_0 + R_s$.", "敏感元件也串联在电路中：要除以 $R_0 + R_s$。"),
          },
        ],
        solution: t(
          `The two resistances are in series, a total of $${show(R0.add(Rs))}\\ \\Omega$.

${stepI.en}

**Check.** $I(R_0 + R_s) = ${show(E)}\\ \\mathrm{V}$. ✓`,
          `两个电阻串联，总电阻为 $${show(R0.add(Rs))}\\ \\Omega$。

${stepI["zh-CN"]}

**检验。** $I(R_0 + R_s) = ${show(E)}\\ \\mathrm{V}$。✓`,
        ),
      });
    const fixed = ask === "fixedVoltage";
    return quantityProblem({
      prompt: t(
        `${setup.en} What is the voltage across the ${fixed ? "fixed resistor" : sensor}?`,
        `${setup["zh-CN"]}${fixed ? "定值电阻" : sensor === "thermistor" ? "热敏电阻" : "光敏电阻"}两端的电压是多少？`,
      ),
      answer: fixed ? U0 : Us,
      unit: "V",
      mistakes: [
        {
          value: fixed ? Us : U0,
          why: t("Each resistor takes a share of $E$ in proportion to its own resistance.", "每个电阻按自身阻值的比例分得 $E$。"),
        },
      ],
      solution: t(
        `${stepI.en}

So the ${fixed ? "fixed resistor" : sensor} has $${fixed ? `IR_0 = ${show(I)} \\times ${show(R0)}` : `IR_s = ${show(I)} \\times ${show(Rs)}`} = ${qty(fixed ? U0 : Us, "V")}$.

**Check.** The two voltages, $${show(U0)}$ and $${show(Us)}\\ \\mathrm{V}$, add up to $${show(E)}\\ \\mathrm{V}$. ✓`,
        `${stepI["zh-CN"]}

所以${fixed ? "定值电阻" : sensor === "thermistor" ? "热敏电阻" : "光敏电阻"}两端的电压为 $${fixed ? `IR_0 = ${show(I)} \\times ${show(R0)}` : `IR_s = ${show(I)} \\times ${show(Rs)}`} = ${qty(fixed ? U0 : Us, "V")}$。

**检验。** 两部分电压 $${show(U0)}$ 和 $${show(Us)}\\ \\mathrm{V}$ 之和为 $${show(E)}\\ \\mathrm{V}$。✓`,
      ),
    });
  },
};

/** sensors teaches sensing elements and the potential dividers that use them. */
export const sensors: TopicDef = {
  id: "sensors",
  title: t("Sensors", "传感器"),
  summary: t(
    "Know how thermistors, photoresistors, Hall elements and other sensing elements respond, and find how the current and voltages change in a sensor's potential divider.",
    "了解热敏电阻、光敏电阻、霍尔元件等敏感元件的特性，分析和计算传感器分压电路中的电流和电压。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["dynamic-circuit-analysis", "hall-effect"],
  encompasses: [{ topic: "dynamic-circuit-analysis", weight: 0.2 }],
  intro: t(
    `A phone dims its screen in the dark, a thermostat switches the heating off, a door opens as you walk up. Each starts with a sensor turning something in the world into an electrical signal.

Most sensors are simple: a resistor whose resistance changes with heat, light or strain, joined in a circuit that turns that change into a voltage.

In this lesson we meet the common sensing elements and work out the circuits they sit in.`,
    `手机在暗处自动调暗屏幕，恒温器自动关掉暖气，人走近时门自动打开。这一切都从传感器把外界的某个量转换为电信号开始。

大多数传感器都很简单：一个阻值随温度、光照或形变而变化的电阻，接在电路中，把这种变化转换为电压。

这节课认识常见的敏感元件，分析它们所在的电路。`,
  ),
  knowledgePoints: [sensingElements, sensorsInCircuits, sensorDivider],
};
