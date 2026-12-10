import type { KnowledgePointDef, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import {
  approx,
  boundedPath,
  chargeInField,
  choiceProblem,
  hallStrip,
  qty,
  quantityProblem,
  rails,
  show,
  spectrometer,
  turnSense,
  velocitySelector,
  wireField,
  wireInField,
} from "@ga/subject-physics";

/** ten is a power of ten as an exact Q. */
const ten = (n: number) => Q.of(10).pow(n);
/** sci reads a floating-point result of any size, such as one with π in it, as an exact Q to ten significant figures. */
function sci(x: number): Q {
  const [m = "0", ex = "0"] = x.toExponential(9).split("e");
  return Q.parse(m).mul(ten(Number(ex)));
}
const p = (s: string) => Q.parse(s);
/** e is the elementary charge in coulombs. */
const e = p("1.6").mul(ten(-19));
const cm = ten(-2);
const milli = ten(-3);
/** sines are the sines of the angles problems use, with the school convention sin 37° = 0.6. */
const sines: Readonly<Record<number, Q>> = { 30: p("0.5"), 37: p("0.6"), 53: p("0.8"), 90: Q.one };
const sinOf = (deg: number) => sines[deg] ?? Q.one;
const cosOf = (deg: number) => sines[90 - deg] ?? Q.zero;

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
const opposites: Readonly<Record<Dir, Dir>> = { up: "down", down: "up", left: "right", right: "left", in: "out", out: "in" };
/** opposite is the direction opposite to d. */
const opposite = (d: Dir): Dir => opposites[d];
/** cross is the direction of a × b for two perpendicular directions. */
function cross(a: Dir, b: Dir): Dir {
  const [x, y] = [vec[a], vec[b]];
  const c: Vec = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
  const found = (Object.keys(vec) as Dir[]).find((d) => vec[d].every((v, i) => v === c[i]));
  if (!found) throw new Error(`${a} and ${b} are not perpendicular`);
  return found;
}
/** cap writes a phrase with its first letter in capitals, to start a sentence. */
const cap = (s: string) => `${s.charAt(0).toUpperCase()}${s.slice(1)}`;
/** dirOptions are the answer and three wrong directions as choice options, each wrong one explained by `why`. */
const dirOptions = (answer: Dir, wrong: readonly Dir[], why: Text) => ({
  correct: t(cap(dirText[answer].en), dirText[answer]["zh-CN"]),
  wrong: [...new Set(wrong)]
    .filter((d) => d !== answer)
    .slice(0, 3)
    .map((d) => ({ text: t(cap(dirText[d].en), dirText[d]["zh-CN"]), why })),
});

// ---------------------------------------------------------------- magnetic fields and field lines

const lineFacts: readonly Fact[] = [
  fact(
    ["Outside a bar magnet, which way do its field lines run?", "条形磁铁外部的磁感线怎样走向？"],
    ["From the north pole to the south pole", "从 N 极到 S 极"],
    [
      ["From the south pole to the north pole", "从 S 极到 N 极"],
      ["Straight out from each pole, never returning", "从两极笔直向外，不再返回"],
      ["Round the magnet without touching the poles", "绕着磁铁走，不经过两极"],
    ],
    [
      "Field lines leave a magnet at its north pole and enter it at its south pole, then run on inside it from south back to north.",
      "磁感线从磁体的 N 极出来，进入 S 极，在磁体内部再从 S 极回到 N 极。",
    ],
  ),
  fact(
    ["Inside a bar magnet, which way do its field lines run?", "条形磁铁内部的磁感线怎样走向？"],
    ["From the south pole to the north pole", "从 S 极到 N 极"],
    [
      ["From the north pole to the south pole", "从 N 极到 S 极"],
      ["There are no field lines inside a magnet", "磁铁内部没有磁感线"],
      ["Both ways at once", "两个方向都有"],
    ],
    [
      "Magnetic field lines are closed loops: outside they run from N to S, so inside they must run from S back to N to close.",
      "磁感线是闭合曲线：外部从 N 极到 S 极，内部就必须从 S 极回到 N 极才能闭合。",
    ],
  ),
  fact(
    ["How is the direction of a magnetic field at a point defined?", "磁场中某点的磁场方向是怎样规定的？"],
    ["As the way the north pole of a small compass needle points there", "小磁针静止时 N 极所指的方向"],
    [
      ["As the way the south pole of a small compass needle points there", "小磁针静止时 S 极所指的方向"],
      ["As the direction of the force on a current there", "该处电流所受力的方向"],
      ["As the direction towards the nearest north pole", "指向最近的 N 极的方向"],
    ],
    [
      "By definition the field points the way a compass needle's north pole is pushed, which is where it comes to rest pointing; the force on a current is at right angles to the field.",
      "按规定，磁场方向就是小磁针 N 极受力的方向，即小磁针静止时 N 极所指的方向；电流所受的力与磁场垂直。",
    ],
  ),
  fact(
    ["Where the field lines of a magnet crowd closest together, the field is", "磁感线最密的地方，磁场"],
    ["strongest", "最强"],
    [
      ["weakest", "最弱"],
      ["zero", "为零"],
      ["reversed", "方向相反"],
    ],
    [
      "Field lines are drawn so that their density shows the field's strength: the closer they are, the stronger the field.",
      "磁感线的疏密表示磁场的强弱：越密，磁场越强。",
    ],
  ),
  fact(
    ["Can two magnetic field lines cross?", "两条磁感线能相交吗？"],
    ["No, because the field has one direction at each point", "不能，因为每一点的磁场只有一个方向"],
    [
      ["Yes, wherever two magnets are near each other", "能，在两块磁铁靠近的地方"],
      ["Yes, at the poles", "能，在两极处"],
      ["Only inside a magnet", "只在磁铁内部相交"],
    ],
    [
      "A field line's direction at a point is the field's direction there; at a crossing the field would have two directions at once, which is impossible.",
      "磁感线上某点的切线方向就是该点的磁场方向；若两线相交，交点处磁场就有两个方向，这是不可能的。",
    ],
  ),
  fact(
    ["What kind of magnetic pole lies near the Earth's geographic North Pole?", "地理北极附近是哪种磁极？"],
    ["A magnetic south pole", "地磁 S 极"],
    [
      ["A magnetic north pole", "地磁 N 极"],
      ["No magnetic pole at all", "没有磁极"],
      ["Both magnetic poles together", "两个磁极都在那里"],
    ],
    [
      "A compass's north pole points roughly north, and unlike poles attract, so the magnetic pole near the geographic north must be a south pole.",
      "指南针的 N 极大致指向北方，而异名磁极相互吸引，所以地理北极附近是地磁 S 极。",
    ],
  ),
  fact(
    ["Oersted found that a compass needle under a wire turns when", "奥斯特发现，导线下方的小磁针在什么情况下会偏转？"],
    ["a current flows in the wire", "导线中有电流通过时"],
    [
      ["the wire is charged but carries no current", "导线带电但没有电流时"],
      ["the wire is cooled", "导线被冷却时"],
      ["the wire is made of iron, with or without a current", "导线是铁做的，有没有电流都一样"],
    ],
    [
      "Oersted's experiment showed that an electric current produces a magnetic field around it; charge at rest does not.",
      "奥斯特实验表明电流周围存在磁场，静止的电荷则不产生磁场。",
    ],
  ),
  fact(
    ["A bar magnet is cut in two across its middle. Each piece", "把条形磁铁从中间截成两段，每一段"],
    ["has a north pole and a south pole", "都有 N 极和 S 极"],
    [
      ["has only one pole", "只有一个磁极"],
      ["is no longer a magnet", "不再是磁体"],
      ["has two north poles", "有两个 N 极"],
    ],
    [
      "Magnetic poles always come in pairs; a single pole has never been found, so each piece becomes a magnet with both poles.",
      "磁极总是成对出现，从未发现过单独的磁极，所以每段都成为有两个磁极的磁体。",
    ],
  ),
  fact(
    ["Between a north pole and a south pole facing each other close together, the field is", "相距很近的异名磁极之间，磁场"],
    ["nearly uniform, with parallel, evenly spaced lines", "近似为匀强磁场，磁感线平行且等间距"],
    [
      ["zero, because the poles cancel", "为零，因为两极抵消"],
      ["strongest at the edges and zero in the middle", "边缘最强，中间为零"],
      ["made of circles round each pole", "由绕着各磁极的圆组成"],
    ],
    [
      "The lines run straight across the narrow gap from N to S, evenly spaced, so the field there is nearly the same everywhere: a uniform field.",
      "磁感线从 N 极笔直穿过狭窄的间隙到达 S 极，且间距均匀，所以那里各处的磁场几乎相同，是匀强磁场。",
    ],
  ),
  fact(
    ["On what does a magnetic field exert forces?", "磁场对哪些物体有力的作用？"],
    ["Magnets, currents and moving charges", "磁体、电流和运动电荷"],
    [
      ["Only iron", "只对铁"],
      ["Only magnets", "只对磁体"],
      ["Every charge, moving or at rest", "所有电荷，无论运动还是静止"],
    ],
    [
      "A magnetic field acts on magnets and on charges in motion, and so on currents; a charge at rest feels no magnetic force.",
      "磁场对磁体和运动电荷有力的作用，因而对电流也有；静止的电荷不受磁场力。",
    ],
  ),
];

const magneticFieldLines: KnowledgePointDef = {
  id: "magnetic-field-lines",
  title: t("Magnetic fields and field lines", "磁场与磁感线"),
  explanation: t(
    `A magnet, or a current, fills the space round it with a **magnetic field**, which pushes on other magnets and currents. The field's **direction** at a point is the way the north pole of a small compass needle points there.

We draw the field with **magnetic field lines**. At each point a line runs along the field, and where the lines are closer the field is stronger. Outside a magnet the lines run from its **north pole to its south pole**; inside, from south back to north, so every line is a **closed loop**. Lines never cross. Between a north and a south pole close together the lines are parallel and evenly spaced: a **uniform field**.

The Earth is a magnet too, with its magnetic south pole near the geographic North Pole, which is why a compass points north. In 1820 Oersted found that a current turns a compass needle: currents make magnetic fields.

> **Watch out.** Field lines are not paths that anything travels along; they are a picture of the field's direction and strength.`,
    `磁体或电流在周围空间产生**磁场**，磁场对其他磁体和电流有力的作用。某点的**磁场方向**就是小磁针在该点静止时 N 极所指的方向。

我们用**磁感线**描绘磁场。磁感线上每一点的切线方向就是该点的磁场方向，磁感线越密，磁场越强。在磁体外部，磁感线从 **N 极到 S 极**；在内部从 S 极回到 N 极，所以每条磁感线都是**闭合曲线**。磁感线不相交。相距很近的异名磁极之间，磁感线平行且等间距，是**匀强磁场**。

地球也是一个磁体，地磁 S 极在地理北极附近，所以指南针指北。1820 年奥斯特发现电流能使小磁针偏转：电流产生磁场。

> **注意。** 磁感线不是任何东西运动的轨迹，只是描绘磁场方向和强弱的图像。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(lineFacts),
      t(
        "Field lines are closed loops running from N to S outside a magnet, crowding where the field is strong; the answer agrees.",
        "磁感线是闭合曲线，在磁体外部从 N 极到 S 极，磁场强处密集；答案与此相符。",
      ),
    );
  },
};

const wireCases: readonly (readonly ["in" | "out" | "up" | "down", "up" | "down" | "left" | "right"])[] = [
  ["out", "right"],
  ["in", "right"],
  ["up", "left"],
  ["out", "up"],
  ["in", "left"],
  ["down", "right"],
  ["out", "left"],
  ["in", "down"],
  ["up", "right"],
  ["out", "down"],
  ["in", "up"],
  ["down", "left"],
];
const pointText: Readonly<Record<"up" | "down" | "left" | "right", Text>> = {
  up: t("above the wire on the page", "在导线上方（纸面内）"),
  down: t("below the wire on the page", "在导线下方（纸面内）"),
  left: t("to the left of the wire", "在导线左侧"),
  right: t("to the right of the wire", "在导线右侧"),
};

const fieldOfAWire: KnowledgePointDef = {
  id: "field-of-a-straight-wire",
  title: t("The field of a straight current", "直线电流的磁场"),
  explanation: t(
    `The field lines of a long straight current are **circles** round the wire, in planes at right angles to it. Their sense follows the **right-hand rule** (Ampère's rule): grip the wire with your right hand, thumb along the current, and your fingers curl the way the field goes round.

Seen on the page, a current **out of the page** (drawn ·) has field lines going **anticlockwise**; a current **into the page** (drawn ×) has them going **clockwise**. So for a current out of the page, the field just to its right points up the page, and just to its left points down.

For a wire lying along the page, the circles pass through the page: on one side of the wire the field points into the page, on the other side out of it. For a current up the page, the field is out of the page on the left of the wire and into it on the right.

> **Watch out.** The field at a point is along the circle through it, at right angles to the line from the wire: never along the current and never straight away from the wire.`,
    `长直导线中电流的磁感线是以导线为圆心的一系列**同心圆**，所在平面与导线垂直。磁感线的环绕方向由**右手螺旋定则**（安培定则）判断：用右手握住导线，大拇指指向电流方向，弯曲的四指所指的方向就是磁感线的环绕方向。

在纸面上看，**垂直纸面向外**的电流（画作 ·），磁感线沿**逆时针**方向；**垂直纸面向里**的电流（画作 ×），磁感线沿**顺时针**方向。所以对于向外的电流，导线右侧紧邻处的磁场沿纸面向上，左侧向下。

对于沿纸面放置的导线，磁感线圆穿过纸面：导线一侧的磁场垂直纸面向里，另一侧向外。电流沿纸面向上时，导线左侧的磁场垂直纸面向外，右侧向里。

> **注意。** 某点的磁场沿过该点的圆周切线方向，与该点到导线的连线垂直：既不沿电流方向，也不背离导线。`,
  ),
  generate(rng) {
    const [current, point] = rng.cycle(wireCases);
    const answer = cross(current, point);
    const across = current === "in" || current === "out";
    const wrong: Dir[] = across ? [opposite(answer), point, opposite(point)] : [opposite(answer), current, point];
    const why = t(
      "Use the right-hand rule: thumb along the current, fingers curl the way the field goes round.",
      "用右手螺旋定则：大拇指指向电流方向，四指弯曲方向就是磁场环绕方向。",
    );
    const sense = current === "out" ? t("anticlockwise", "逆时针") : t("clockwise", "顺时针");
    const step = across
      ? t(
          `The current is ${dirText[current].en}, so seen on the page the field lines circle the wire **${sense.en}**. At P, ${pointText[point].en}, going ${sense.en} round the wire means heading ${dirText[answer].en}.`,
          `电流${dirText[current]["zh-CN"]}，所以在纸面上看磁感线绕导线沿**${sense["zh-CN"]}**方向。P 点${pointText[point]["zh-CN"]}，沿${sense["zh-CN"]}方向绕过导线，就是${dirText[answer]["zh-CN"]}。`,
        )
      : t(
          `Grip the wire with the right hand, thumb ${dirText[current].en}. The fingers curl over the wire so that on its ${point} side they point ${dirText[answer].en}.`,
          `用右手握住导线，大拇指${dirText[current]["zh-CN"]}。四指绕过导线，在导线${point === "left" ? "左" : "右"}侧指向${dirText[answer]["zh-CN"]}。`,
        );
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `A long straight wire carries a current ${dirText[current].en}. Point P is ${pointText[point].en}, as shown. Which way does the current's magnetic field point at P?`,
          `一根长直导线中的电流方向${dirText[current]["zh-CN"]}。P 点${pointText[point]["zh-CN"]}，如图所示。电流在 P 点产生的磁场方向如何？`,
        ),
        ...dirOptions(answer, wrong, why),
        solution: t(
          `${step.en}

So the field at P points **${dirText[answer].en}**.

**Check.** The field at P is at right angles both to the current and to the line from the wire to P, as a field line circling the wire must be. ✓`,
          `${step["zh-CN"]}

所以 P 点的磁场方向**${dirText[answer]["zh-CN"]}**。

**检验。** P 点的磁场既与电流垂直，又与导线到 P 的连线垂直，符合磁感线绕导线成圆的特点。✓`,
        ),
      }),
      figure: {
        svg: wireField({ current, point }),
        alt: t(
          `A long straight wire with its current ${dirText[current].en} and a point P ${pointText[point].en}.`,
          `一根长直导线，电流${dirText[current]["zh-CN"]}，P 点${pointText[point]["zh-CN"]}。`,
        ),
      },
    };
  },
};

const coilFacts: readonly Fact[] = [
  fact(
    [
      "Seen from its left end, the current in a solenoid flows anticlockwise. Which end is its north pole?",
      "从螺线管左端看，电流沿逆时针方向。哪一端是 N 极？",
    ],
    ["The left end", "左端"],
    [
      ["The right end", "右端"],
      ["Neither end; the field only circles the turns", "两端都不是，磁场只绕着线圈"],
      ["Both ends", "两端都是"],
    ],
    [
      "Curl the right hand's fingers the way the current goes, anticlockwise as seen from the left, and the thumb points out towards you, at the left end: the field leaves there, so it is the north pole.",
      "右手四指顺着电流方向弯曲（从左端看为逆时针），大拇指指向观察者，即指向左端：磁感线从左端出来，所以左端是 N 极。",
    ],
  ),
  fact(
    [
      "Seen from its left end, the current in a solenoid flows clockwise. Which end is its north pole?",
      "从螺线管左端看，电流沿顺时针方向。哪一端是 N 极？",
    ],
    ["The right end", "右端"],
    [
      ["The left end", "左端"],
      ["Neither end; the field only circles the turns", "两端都不是，磁场只绕着线圈"],
      ["Both ends", "两端都是"],
    ],
    [
      "With the fingers curled clockwise as seen from the left, the right thumb points away from you, towards the right end: the field leaves there, so it is the north pole.",
      "四指沿从左端看的顺时针方向弯曲时，右手大拇指背离观察者，指向右端：磁感线从右端出来，右端是 N 极。",
    ],
  ),
  fact(
    [
      "Seen from its right end, the current in a solenoid flows anticlockwise. Which end is its north pole?",
      "从螺线管右端看，电流沿逆时针方向。哪一端是 N 极？",
    ],
    ["The right end", "右端"],
    [
      ["The left end", "左端"],
      ["Neither end; the field only circles the turns", "两端都不是，磁场只绕着线圈"],
      ["Both ends", "两端都是"],
    ],
    [
      "A current going anticlockwise as you look at an end makes that end a north pole: the right thumb, with the fingers along the current, points out of it towards you.",
      "正对螺线管一端看，电流沿逆时针方向，这一端就是 N 极：四指顺着电流，右手大拇指从这一端指向观察者。",
    ],
  ),
  fact(
    [
      "Seen from its right end, the current in a solenoid flows clockwise. Which end is its north pole?",
      "从螺线管右端看，电流沿顺时针方向。哪一端是 N 极？",
    ],
    ["The left end", "左端"],
    [
      ["The right end", "右端"],
      ["Neither end; the field only circles the turns", "两端都不是，磁场只绕着线圈"],
      ["Both ends", "两端都是"],
    ],
    [
      "A current going clockwise as you look at an end makes that end a south pole, since the right thumb points away from you; the north pole is the far end.",
      "正对一端看电流沿顺时针方向，右手大拇指背离观察者，这一端是 S 极，N 极在另一端。",
    ],
  ),
  fact(
    [
      "A circular loop lies in the plane of the page with its current flowing anticlockwise. Which way does the field point at its centre?",
      "一个圆形线圈在纸面内，电流沿逆时针方向。圆心处的磁场方向如何？",
    ],
    ["Out of the page", "垂直纸面向外"],
    [
      ["Into the page", "垂直纸面向里"],
      ["Along the page, towards the top", "沿纸面向上"],
      ["It is zero there", "为零"],
    ],
    [
      "Curl the right hand's fingers anticlockwise along the loop and the thumb points out of the page: that is the field through the middle of the loop.",
      "右手四指沿线圈逆时针方向弯曲，大拇指指向纸面外，这就是线圈中心的磁场方向。",
    ],
  ),
  fact(
    [
      "A circular loop lies in the plane of the page with its current flowing clockwise. Which way does the field point at its centre?",
      "一个圆形线圈在纸面内，电流沿顺时针方向。圆心处的磁场方向如何？",
    ],
    ["Into the page", "垂直纸面向里"],
    [
      ["Out of the page", "垂直纸面向外"],
      ["Along the page, towards the top", "沿纸面向上"],
      ["It is zero there", "为零"],
    ],
    [
      "Curl the right hand's fingers clockwise along the loop and the thumb points into the page: every part of the loop makes a field into the page at the centre.",
      "右手四指沿线圈顺时针方向弯曲，大拇指指向纸面里；线圈各部分在圆心产生的磁场都垂直纸面向里。",
    ],
  ),
  fact(
    ["What is the field like inside a long solenoid, away from its ends?", "长螺线管内部（远离两端）的磁场是怎样的？"],
    ["Uniform, along the axis", "匀强磁场，沿轴线方向"],
    [
      ["Zero", "为零"],
      ["Circles round the axis", "绕轴线的圆"],
      ["Strongest next to the wire, zero on the axis", "靠近导线处最强，轴线上为零"],
    ],
    [
      "The fields of the many turns add up along the axis, giving parallel, evenly spaced lines inside: a nearly uniform field along the axis.",
      "各匝线圈的磁场沿轴线方向叠加，内部的磁感线平行且等间距，近似为沿轴线的匀强磁场。",
    ],
  ),
  fact(
    ["The current in a solenoid is reversed. What happens to its poles?", "把螺线管中的电流反向，它的磁极怎样变化？"],
    ["They swap ends", "两极互换"],
    [
      ["They stay where they were", "不变"],
      ["Both ends become north poles", "两端都变成 N 极"],
      ["The solenoid stops being magnetic", "螺线管不再有磁性"],
    ],
    [
      "By the right-hand rule the thumb follows the curl of the current, so reversing the current reverses the field and swaps the poles.",
      "由右手螺旋定则，大拇指方向随电流环绕方向而定，电流反向则磁场反向，两极互换。",
    ],
  ),
  fact(
    [
      "A compass needle sits inside a solenoid whose left end is its north pole. Which way does the needle's north pole point?",
      "螺线管左端是 N 极，把小磁针放在螺线管内部。小磁针的 N 极指向哪里？",
    ],
    ["To the left, towards the solenoid's north pole", "向左，指向螺线管的 N 极"],
    [
      ["To the right, towards the solenoid's south pole", "向右，指向螺线管的 S 极"],
      ["Up, across the axis", "向上，垂直于轴线"],
      ["Anywhere, as there is no field inside", "任意方向，因为内部没有磁场"],
    ],
    [
      "Inside, the field runs from the south pole to the north pole, so it points to the left, and a compass's north pole lines up with the field.",
      "在螺线管内部，磁感线从 S 极指向 N 极，即向左，小磁针 N 极沿磁场方向。",
    ],
  ),
  fact(
    ["Outside a current-carrying solenoid, its field looks like that of", "通电螺线管外部的磁场与什么的磁场相似？"],
    ["a bar magnet", "条形磁铁"],
    [
      ["a long straight wire", "长直导线"],
      ["two plates with opposite charges", "带异种电荷的两块平行板"],
      ["nothing: there is no field outside", "什么都不像，外部没有磁场"],
    ],
    [
      "The field lines leave one end, loop round outside and enter the other end, exactly as for a bar magnet with poles at the solenoid's ends.",
      "磁感线从一端出来，在外部绕回另一端，与两极在螺线管两端的条形磁铁完全相似。",
    ],
  ),
];

const fieldOfACoil: KnowledgePointDef = {
  id: "field-of-a-loop-and-a-solenoid",
  title: t("The fields of loops and solenoids", "环形电流与通电螺线管的磁场"),
  explanation: t(
    `Bend a wire into a loop and the fields of all its parts point the same way through the middle. A **solenoid**, a long coil of many turns, adds these up: inside it the field is nearly **uniform along the axis**, and outside it looks like the field of a **bar magnet**, with poles at the ends.

The right-hand rule for loops: curl the fingers of your right hand the way the current goes round, and your thumb points along the field inside, towards the **north pole**. A handy check: look at one end; if the current there goes **anticlockwise**, that end is a **north** pole, and if clockwise, a south pole.

So for a loop in the page with an anticlockwise current, the field through its centre points out of the page.

> **Watch out.** Inside a solenoid the field runs from its south pole to its north pole, the same way as inside a bar magnet, so a compass inside points towards the north end.`,
    `把导线弯成环形，各部分在环中央产生的磁场方向相同。**螺线管**是许多匝的长线圈，把这些磁场叠加起来：内部近似是**沿轴线的匀强磁场**，外部与**条形磁铁**的磁场相似，两端相当于两个磁极。

环形电流和螺线管的右手螺旋定则：让右手弯曲的四指与环形电流方向一致，伸直的大拇指所指的方向就是环内（螺线管内部）的磁场方向，指向 **N 极**。简便的判断方法：正对一端看，若电流沿**逆时针**方向，这一端就是 **N 极**；沿顺时针方向则是 S 极。

所以纸面内的线圈电流沿逆时针方向时，圆心处的磁场垂直纸面向外。

> **注意。** 螺线管内部的磁场从 S 极指向 N 极，与条形磁铁内部一样，所以内部的小磁针 N 极指向螺线管的 N 极。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(coilFacts),
      t(
        "With the right hand's fingers along the current, the thumb points along the field inside the coil, towards its north pole; the answer agrees.",
        "右手四指顺着电流方向，大拇指指向线圈内部的磁场方向，即指向 N 极；答案与此相符。",
      ),
    );
  },
};

/** magneticFields teaches magnetic fields, field lines and the fields of currents. */
export const magneticFields: TopicDef = {
  id: "magnetic-fields-and-field-lines",
  title: t("Magnetic Fields and Field Lines", "磁场与磁感线"),
  summary: t(
    "Describe magnetic fields with field lines, and find the fields of straight currents, loops and solenoids by the right-hand rule.",
    "用磁感线描述磁场，用右手螺旋定则判断直线电流、环形电流和通电螺线管的磁场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-current"],
  encompasses: [],
  intro: t(
    `For centuries magnetism and electricity seemed to have nothing to do with each other: one moved compass needles, the other made sparks. Then in 1820 Oersted saw a compass needle swing when he switched on a current beside it.

Currents make **magnetic fields**, and magnets push on currents. That link runs every electric motor, loudspeaker and hard disk.

In this lesson we picture magnetic fields with field lines and learn to find the field round a wire, a loop and a coil.`,
    `几个世纪以来，磁和电似乎毫不相干：一个让小磁针转动，一个产生火花。直到 1820 年，奥斯特接通导线旁的电流时，看见小磁针转了过来。

电流产生**磁场**，磁体又对电流有力的作用。正是这种联系驱动着每一台电动机、扬声器和硬盘。

这节课学习用磁感线描绘磁场，判断直导线、环形电流和线圈周围的磁场。`,
  ),
  knowledgePoints: [magneticFieldLines, fieldOfAWire, fieldOfACoil],
};

// ---------------------------------------------------------------- magnetic flux density and flux

const fluxDensityFromForce: KnowledgePointDef = {
  id: "flux-density-from-force",
  title: t("Magnetic flux density B = F/(IL)", "磁感应强度 B = F/(IL)"),
  explanation: t(
    `How strong is a magnetic field? Put a short straight wire carrying a current $I$ **at right angles** to the field: the force $F$ on it is proportional to both $I$ and the wire's length $L$. The ratio is the same wherever we try it at one point, so it measures the field there, the **magnetic flux density**:

$$B = \\frac{F}{IL}.$$

Its unit is the **tesla**, $1\\ \\mathrm{T} = 1\\ \\mathrm{N/(A \\cdot m)}$. $B$ is a vector, pointing along the field. The Earth's field is about $5 \\times 10^{-5}\\ \\mathrm{T}$; a strong laboratory magnet gives about $1\\ \\mathrm{T}$. A wire $20\\ \\mathrm{cm}$ long carrying $2\\ \\mathrm{A}$ that feels $0.08\\ \\mathrm{N}$ sits in $B = \\frac{0.08}{2 \\times 0.2} = 0.2\\ \\mathrm{T}$.

> **Watch out.** $B = \\frac{F}{IL}$ holds only with the wire perpendicular to the field, and with $L$ in metres. $B$ belongs to the field: doubling the current doubles the force, not $B$.`,
    `磁场有多强？把一小段通电直导线**垂直**于磁场放置，导线所受的力 $F$ 与电流 $I$ 和导线长度 $L$ 都成正比。在同一点，这个比值是确定的，所以用它表示该点磁场的强弱，叫作**磁感应强度**：

$$B = \\frac{F}{IL}.$$

单位是**特斯拉**，$1\\ \\mathrm{T} = 1\\ \\mathrm{N/(A \\cdot m)}$。$B$ 是矢量，方向就是磁场方向。地磁场约为 $5 \\times 10^{-5}\\ \\mathrm{T}$；实验室的强磁铁约为 $1\\ \\mathrm{T}$。长 $20\\ \\mathrm{cm}$、通有 $2\\ \\mathrm{A}$ 电流的导线受力 $0.08\\ \\mathrm{N}$，则 $B = \\frac{0.08}{2 \\times 0.2} = 0.2\\ \\mathrm{T}$。

> **注意。** $B = \\frac{F}{IL}$ 只在导线与磁场垂直时成立，且 $L$ 要用米。$B$ 由磁场本身决定：电流加倍，力加倍，$B$ 不变。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["B", "F", "I", "B", "F"] as const);
    const Lcm = p(rng.pick(["10", "20", "5", "50", "25", "40"]));
    const I = p(rng.pick(["2", "5", "0.5", "4", "1.5", "3"]));
    const B = p(rng.pick(["0.1", "0.2", "0.5", "0.04", "0.8", "0.3"]));
    const L = Lcm.mul(cm);
    const F = B.mul(I).mul(L);
    const setup = t(
      `A straight wire $${show(Lcm)}\\ \\mathrm{cm}$ long lies at right angles to a uniform magnetic field`,
      `长 $${show(Lcm)}\\ \\mathrm{cm}$ 的直导线垂直于匀强磁场放置`,
    );
    if (ask === "B")
      return quantityProblem({
        prompt: t(
          `${setup.en}. With a current of $${qty(I, "A")}$ in it, the field pushes on it with $${qty(F, "N")}$. What is the magnetic flux density?`,
          `${setup["zh-CN"]}，通以 $${qty(I, "A")}$ 的电流时受到 $${qty(F, "N")}$ 的磁场力。磁感应强度是多少？`,
        ),
        answer: B,
        unit: "T",
        mistakes: [
          { value: F.div(I.mul(Lcm)), why: t("Put the length in metres.", "长度要用米。") },
          { value: F.mul(I).mul(L), why: t("Divide the force by $IL$: $B = \\frac{F}{IL}$.", "力要除以 $IL$：$B = \\frac{F}{IL}$。") },
          { value: F.div(I), why: t("Divide by the length as well as the current.", "还要除以导线长度。") },
        ],
        solution: t(
          `The length is $L = ${show(L)}\\ \\mathrm{m}$ and the wire is perpendicular to the field, so

$$B = \\frac{F}{IL} = \\frac{${show(F)}}{${show(I)} \\times ${show(L)}} = ${qty(B, "T")}.$$

**Check.** $BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(F)}\\ \\mathrm{N}$. ✓`,
          `长度 $L = ${show(L)}\\ \\mathrm{m}$，导线与磁场垂直，所以

$$B = \\frac{F}{IL} = \\frac{${show(F)}}{${show(I)} \\times ${show(L)}} = ${qty(B, "T")}.$$

**检验。** $BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(F)}\\ \\mathrm{N}$。✓`,
        ),
      });
    if (ask === "F")
      return quantityProblem({
        prompt: t(
          `${setup.en} of $${qty(B, "T")}$ and carries a current of $${qty(I, "A")}$. How large is the force on it?`,
          `${setup["zh-CN"]}，磁感应强度为 $${qty(B, "T")}$，导线中电流为 $${qty(I, "A")}$。导线受到的磁场力多大？`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          { value: B.mul(I).mul(Lcm), why: t("Put the length in metres.", "长度要用米。") },
          { value: B.mul(L).div(I), why: t("Multiply by the current: $F = BIL$.", "要乘以电流：$F = BIL$。") },
        ],
        solution: t(
          `With the wire perpendicular to the field and $L = ${show(L)}\\ \\mathrm{m}$,

$$F = BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}.$$

**Check.** $\\frac{F}{IL} = \\frac{${show(F)}}{${show(I)} \\times ${show(L)}} = ${show(B)}\\ \\mathrm{T}$. ✓`,
          `导线与磁场垂直，$L = ${show(L)}\\ \\mathrm{m}$，

$$F = BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}.$$

**检验。** $\\frac{F}{IL} = \\frac{${show(F)}}{${show(I)} \\times ${show(L)}} = ${show(B)}\\ \\mathrm{T}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `${setup.en} of $${qty(B, "T")}$. What current makes the force on it $${qty(F, "N")}$?`,
        `${setup["zh-CN"]}，磁感应强度为 $${qty(B, "T")}$。导线中通多大的电流时受力为 $${qty(F, "N")}$？`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        { value: F.div(B.mul(Lcm)), why: t("Put the length in metres.", "长度要用米。") },
        { value: B.mul(L).div(F), why: t("From $F = BIL$, $I = \\frac{F}{BL}$.", "由 $F = BIL$ 得 $I = \\frac{F}{BL}$。") },
      ],
      solution: t(
        `From $F = BIL$ with $L = ${show(L)}\\ \\mathrm{m}$,

$$I = \\frac{F}{BL} = \\frac{${show(F)}}{${show(B)} \\times ${show(L)}} = ${qty(I, "A")}.$$

**Check.** $BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(F)}\\ \\mathrm{N}$. ✓`,
        `由 $F = BIL$，$L = ${show(L)}\\ \\mathrm{m}$，

$$I = \\frac{F}{BL} = \\frac{${show(F)}}{${show(B)} \\times ${show(L)}} = ${qty(I, "A")}.$$

**检验。** $BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(F)}\\ \\mathrm{N}$。✓`,
      ),
    });
  },
};

const trigNote = (deg: number) =>
  deg === 37 || deg === 53
    ? t(" (Take $\\sin 37° = 0.6$ and $\\cos 37° = 0.8$.)", "（取 $\\sin 37° = 0.6$，$\\cos 37° = 0.8$。）")
    : t("", "");

const magneticFlux: KnowledgePointDef = {
  id: "magnetic-flux",
  title: t("Magnetic flux Φ = BS", "磁通量 Φ = BS"),
  explanation: t(
    `The **magnetic flux** through a flat area $S$ in a uniform field $B$ measures how much field passes through it. With the area **perpendicular** to the field,

$$\\Phi = BS,$$

in **webers**, $1\\ \\mathrm{Wb} = 1\\ \\mathrm{T \\cdot m^2}$. If the area is tilted, only the field's part across it counts, or equally the area's projection at right angles to the field: with the plane at $\\theta$ to the field, $\\Phi = BS\\sin\\theta$; with its **normal** at $\\theta$ to the field, $\\Phi = BS\\cos\\theta$. A plane parallel to the field has no flux through it. Picture $\\Phi$ as the number of field lines passing through the area.

> **Watch out.** Flux does not depend on the number of turns of a coil: a coil of $N$ turns still has $\\Phi = BS$ through it. Check whether an angle is measured from the plane or from its normal.`,
    `匀强磁场 $B$ 中，**磁通量**表示穿过平面 $S$ 的磁场的多少。平面与磁场**垂直**时，

$$\\Phi = BS,$$

单位是**韦伯**，$1\\ \\mathrm{Wb} = 1\\ \\mathrm{T \\cdot m^2}$。平面倾斜时，只算磁场垂直于平面的分量，或者说只算平面在垂直于磁场方向上的投影面积：平面与磁场成 $\\theta$ 角时，$\\Phi = BS\\sin\\theta$；平面的**法线**与磁场成 $\\theta$ 角时，$\\Phi = BS\\cos\\theta$。平面与磁场平行时磁通量为零。可以把 $\\Phi$ 想象成穿过这个面的磁感线条数。

> **注意。** 磁通量与线圈匝数无关：$N$ 匝线圈的磁通量仍是 $\\Phi = BS$。要看清角度是平面与磁场的夹角，还是法线与磁场的夹角。`,
  ),
  generate(rng) {
    const kind = rng.cycle(["perpendicular", "plane", "normal", "turns", "plane", "normal"] as const);
    const B = p(rng.pick(["0.2", "0.5", "0.4", "0.8", "0.05", "0.6"]));
    const S = p(rng.pick(["0.02", "0.05", "0.1", "0.04", "0.25", "0.3"]));
    const full = B.mul(S);
    if (kind === "perpendicular" || kind === "turns") {
      const N = rng.pick([10, 50, 100, 200, 20]);
      const prompt =
        kind === "perpendicular"
          ? t(
              `A flat loop of area $${qty(S, "m^2")}$ lies at right angles to a uniform field of $${qty(B, "T")}$. What is the flux through it?`,
              `面积为 $${qty(S, "m^2")}$ 的平面线框与 $${qty(B, "T")}$ 的匀强磁场垂直。穿过它的磁通量是多少？`,
            )
          : t(
              `A coil of ${N} turns, each of area $${qty(S, "m^2")}$, lies at right angles to a uniform field of $${qty(B, "T")}$. What is the flux through the coil?`,
              `${N} 匝的线圈，每匝面积 $${qty(S, "m^2")}$，与 $${qty(B, "T")}$ 的匀强磁场垂直。穿过线圈的磁通量是多少？`,
            );
      return quantityProblem({
        prompt,
        answer: full,
        unit: "Wb",
        mistakes: [
          ...(kind === "turns"
            ? [{ value: full.mul(Q.of(N)), why: t("Flux does not depend on the number of turns.", "磁通量与匝数无关。") }]
            : []),
          { value: B.div(S), why: t("Multiply the field by the area: $\\Phi = BS$.", "磁感应强度乘以面积：$\\Phi = BS$。") },
        ],
        solution: t(
          `The area is perpendicular to the field, so all of it counts${kind === "turns" ? ", and the number of turns does not enter" : ""}:

$$\\Phi = BS = ${show(B)} \\times ${show(S)} = ${qty(full, "Wb")}.$$

**Check.** $\\frac{\\Phi}{S} = \\frac{${show(full)}}{${show(S)}} = ${show(B)}\\ \\mathrm{T}$, the field. ✓`,
          `面积与磁场垂直，整个面积都算${kind === "turns" ? "，匝数不影响磁通量" : ""}：

$$\\Phi = BS = ${show(B)} \\times ${show(S)} = ${qty(full, "Wb")}.$$

**检验。** $\\frac{\\Phi}{S} = \\frac{${show(full)}}{${show(S)}} = ${show(B)}\\ \\mathrm{T}$，正是磁感应强度。✓`,
        ),
      });
    }
    const deg = kind === "plane" ? rng.pick([30, 37, 53]) : rng.pick([37, 53]);
    const factor = kind === "plane" ? sinOf(deg) : cosOf(deg);
    const phi = full.mul(factor);
    const other = kind === "plane" ? cosOf(deg) : sinOf(deg);
    const what = kind === "plane" ? t("its plane", "线框平面") : t("its normal", "线框平面的法线");
    return quantityProblem({
      prompt: t(
        `A flat loop of area $${qty(S, "m^2")}$ sits in a uniform field of $${qty(B, "T")}$, with ${what.en} at $${deg}°$ to the field.${trigNote(deg).en} What is the flux through it?`,
        `面积为 $${qty(S, "m^2")}$ 的平面线框放在 $${qty(B, "T")}$ 的匀强磁场中，${what["zh-CN"]}与磁场成 $${deg}°$ 角。${trigNote(deg)["zh-CN"]}穿过它的磁通量是多少？`,
      ),
      answer: phi,
      unit: "Wb",
      mistakes: [
        { value: full, why: t("Only the part of the area across the field counts.", "只有垂直于磁场的那部分面积才算。") },
        {
          value: full.mul(other),
          why: t("Check whether the angle is from the plane or from its normal.", "看清角度是平面与磁场的夹角还是法线与磁场的夹角。"),
        },
      ],
      solution: t(
        `${kind === "plane" ? `With the plane at $${deg}°$ to the field, the area's projection at right angles to the field is $S\\sin ${deg}°$` : `With the normal at $${deg}°$ to the field, the area's projection at right angles to the field is $S\\cos ${deg}°$`}, so

$$\\Phi = BS${kind === "plane" ? `\\sin ${deg}°` : `\\cos ${deg}°`} = ${show(B)} \\times ${show(S)} \\times ${show(factor)} = ${qty(phi, "Wb")}.$$

**Check.** The flux is less than $BS = ${show(full)}\\ \\mathrm{Wb}$, as it must be for a tilted loop. ✓`,
        `${kind === "plane" ? `平面与磁场成 $${deg}°$ 角，面积在垂直于磁场方向的投影为 $S\\sin ${deg}°$` : `法线与磁场成 $${deg}°$ 角，面积在垂直于磁场方向的投影为 $S\\cos ${deg}°$`}，所以

$$\\Phi = BS${kind === "plane" ? `\\sin ${deg}°` : `\\cos ${deg}°`} = ${show(B)} \\times ${show(S)} \\times ${show(factor)} = ${qty(phi, "Wb")}.$$

**检验。** 磁通量小于 $BS = ${show(full)}\\ \\mathrm{Wb}$，倾斜的线框理应如此。✓`,
      ),
    });
  },
};

const changeOfFlux: KnowledgePointDef = {
  id: "change-in-flux",
  title: t("Changes in flux", "磁通量的变化"),
  explanation: t(
    `Flux changes when the field changes, when the area changes, or when the loop turns. The change is $\\Delta\\Phi = \\Phi_2 - \\Phi_1$; we usually want its size.

Flux has a sign that says which side of the loop the field goes in at. Turn a loop through $180°$ and the field passes through it the other way: the flux goes from $BS$ to $-BS$, a change of $2BS$, not zero. Turn it from perpendicular to parallel and the flux falls from $BS$ to $0$. Changes in flux are what will make currents in the chapter on induction.

> **Watch out.** When a loop flips over, the flux reverses: the change is $2BS$.`,
    `磁场变化、面积变化或线框转动，都会使磁通量变化。变化量 $\\Delta\\Phi = \\Phi_2 - \\Phi_1$，通常求它的大小。

磁通量有正负，表示磁感线从线框哪一面穿入。线框转过 $180°$，磁感线从另一面穿过：磁通量由 $BS$ 变为 $-BS$，变化量是 $2BS$，而不是零。线框从与磁场垂直转到与磁场平行，磁通量由 $BS$ 减为 $0$。磁通量的变化正是电磁感应一章中产生电流的原因。

> **注意。** 线框翻转后磁通量反向，变化量是 $2BS$。`,
  ),
  generate(rng) {
    const kind = rng.cycle(["parallel", "flip", "field", "area", "turn60"] as const);
    const B = p(rng.pick(["0.2", "0.5", "0.4", "0.8", "0.1"]));
    const S = p(rng.pick(["0.02", "0.05", "0.1", "0.04", "0.03"]));
    const BS = B.mul(S);
    const start = t(
      `A loop of area $${qty(S, "m^2")}$ lies at right angles to a uniform field of $${qty(B, "T")}$.`,
      `面积为 $${qty(S, "m^2")}$ 的线框与 $${qty(B, "T")}$ 的匀强磁场垂直。`,
    );
    let prompt: Text;
    let answer: Q;
    let steps: Text;
    const wrongs: { value: Q; why: Text }[] = [];
    if (kind === "parallel") {
      prompt = t(
        `${start.en} It is turned until its plane is parallel to the field. By how much does the flux change?`,
        `${start["zh-CN"]}将它转到线框平面与磁场平行。磁通量变化了多少？`,
      );
      answer = BS;
      steps = t(
        `At first $\\Phi_1 = BS = ${show(BS)}\\ \\mathrm{Wb}$; parallel to the field, $\\Phi_2 = 0$.`,
        `开始时 $\\Phi_1 = BS = ${show(BS)}\\ \\mathrm{Wb}$；与磁场平行时 $\\Phi_2 = 0$。`,
      );
      wrongs.push({
        value: BS.mul(Q.of(2)),
        why: t("Turning to parallel only removes the flux; it does not reverse it.", "转到平行只是磁通量减为零，并没有反向。"),
      });
    } else if (kind === "flip") {
      prompt = t(
        `${start.en} It is turned through $180°$. By how much does the flux change?`,
        `${start["zh-CN"]}将它转过 $180°$。磁通量变化了多少？`,
      );
      answer = BS.mul(Q.of(2));
      steps = t(
        `At first $\\Phi_1 = BS = ${show(BS)}\\ \\mathrm{Wb}$. After the half turn the field passes through the other face, so $\\Phi_2 = -${show(BS)}\\ \\mathrm{Wb}$.`,
        `开始时 $\\Phi_1 = BS = ${show(BS)}\\ \\mathrm{Wb}$。转过半圈后，磁感线从另一面穿过，$\\Phi_2 = -${show(BS)}\\ \\mathrm{Wb}$。`,
      );
      wrongs.push({ value: Q.zero, why: t("After a half turn the flux is reversed, not the same.", "转过半圈后磁通量反向，并不相同。") });
      wrongs.push({ value: BS, why: t("The flux goes from $+BS$ to $-BS$.", "磁通量由 $+BS$ 变为 $-BS$。") });
    } else if (kind === "field") {
      const B2 = B.mul(p(rng.pick(["2.5", "3", "1.5", "0.5", "0.25"])));
      prompt = t(
        `${start.en} The field changes to $${qty(B2, "T")}$ in the same direction. By how much does the flux change?`,
        `${start["zh-CN"]}磁场方向不变，大小变为 $${qty(B2, "T")}$。磁通量变化了多少？`,
      );
      answer = B2.sub(B).abs().mul(S);
      steps = t(
        `$\\Phi_1 = ${show(B)} \\times ${show(S)} = ${show(BS)}\\ \\mathrm{Wb}$ and $\\Phi_2 = ${show(B2)} \\times ${show(S)} = ${show(B2.mul(S))}\\ \\mathrm{Wb}$.`,
        `$\\Phi_1 = ${show(B)} \\times ${show(S)} = ${show(BS)}\\ \\mathrm{Wb}$，$\\Phi_2 = ${show(B2)} \\times ${show(S)} = ${show(B2.mul(S))}\\ \\mathrm{Wb}$。`,
      );
      wrongs.push({ value: B2.mul(S), why: t("Subtract the starting flux.", "要减去开始时的磁通量。") });
      wrongs.push({
        value: B2.add(B).mul(S),
        why: t("The field kept its direction, so subtract the fluxes.", "磁场方向没变，磁通量应相减。"),
      });
    } else if (kind === "area") {
      const S2 = S.mul(p(rng.pick(["0.5", "0.25", "0.75", "0.4"])));
      prompt = t(
        `${start.en} It is squeezed, still at right angles to the field, until its area is $${qty(S2, "m^2")}$. By how much does the flux change?`,
        `${start["zh-CN"]}保持与磁场垂直，把它压扁使面积变为 $${qty(S2, "m^2")}$。磁通量变化了多少？`,
      );
      answer = B.mul(S.sub(S2));
      steps = t(
        `$\\Phi_1 = ${show(B)} \\times ${show(S)} = ${show(BS)}\\ \\mathrm{Wb}$ and $\\Phi_2 = ${show(B)} \\times ${show(S2)} = ${show(B.mul(S2))}\\ \\mathrm{Wb}$.`,
        `$\\Phi_1 = ${show(B)} \\times ${show(S)} = ${show(BS)}\\ \\mathrm{Wb}$，$\\Phi_2 = ${show(B)} \\times ${show(S2)} = ${show(B.mul(S2))}\\ \\mathrm{Wb}$。`,
      );
      wrongs.push({ value: B.mul(S2), why: t("Subtract the new flux from the old.", "要用原来的磁通量减去新的。") });
    } else {
      prompt = t(
        `${start.en} It is turned through $60°$. By how much does the flux change?`,
        `${start["zh-CN"]}将它转过 $60°$。磁通量变化了多少？`,
      );
      answer = BS.div(Q.of(2));
      steps = t(
        `At first $\\Phi_1 = BS = ${show(BS)}\\ \\mathrm{Wb}$. After turning, the normal is at $60°$ to the field, so $\\Phi_2 = BS\\cos 60° = ${show(answer)}\\ \\mathrm{Wb}$.`,
        `开始时 $\\Phi_1 = BS = ${show(BS)}\\ \\mathrm{Wb}$。转动后法线与磁场成 $60°$ 角，$\\Phi_2 = BS\\cos 60° = ${show(answer)}\\ \\mathrm{Wb}$。`,
      );
      wrongs.push({ value: BS, why: t("After $60°$ some flux is left: $BS\\cos 60°$.", "转过 $60°$ 后还剩 $BS\\cos 60°$ 的磁通量。") });
    }
    return quantityProblem({
      prompt,
      answer,
      unit: "Wb",
      mistakes: wrongs,
      solution: t(
        `${steps.en}

The change is $|\\Delta\\Phi| = |\\Phi_2 - \\Phi_1| = ${qty(answer, "Wb")}$.

**Check.** The change is no more than $2BS = ${show(BS.mul(Q.of(2)))}\\ \\mathrm{Wb}$${kind === "field" ? " for the larger field" : ""}, the most a reversal could give. ✓`,
        `${steps["zh-CN"]}

变化量 $|\\Delta\\Phi| = |\\Phi_2 - \\Phi_1| = ${qty(answer, "Wb")}$。

**检验。** 变化量不超过翻转所能给出的最大值${kind === "field" ? "（按较大的磁场计）" : ` $2BS = ${show(BS.mul(Q.of(2)))}\\ \\mathrm{Wb}$`}。✓`,
      ),
    });
  },
};

/** fluxDensityAndFlux teaches magnetic flux density and magnetic flux. */
export const fluxDensityAndFlux: TopicDef = {
  id: "magnetic-flux-density-and-flux",
  title: t("Magnetic Flux Density and Flux", "磁感应强度与磁通量"),
  summary: t(
    "Measure a field by B = F/(IL), and find the flux Φ = BS through a loop, tilted or not, and its changes.",
    "用 B = F/(IL) 量度磁场，计算线框在垂直或倾斜时的磁通量 Φ = BS 及其变化。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["magnetic-fields-and-field-lines"],
  encompasses: [{ topic: "magnetic-fields-and-field-lines", weight: 0.3 }],
  intro: t(
    `Field lines show where a magnetic field points, but how strong is it? We measure it by the force it puts on a current, which gives the **magnetic flux density** $B$, in teslas.

From $B$ comes **magnetic flux**, how much field passes through a loop. Flux will be the key to the next chapter: change it, and a current flows.

In this lesson we measure fields and count flux through loops at any angle.`,
    `磁感线能显示磁场的方向，可是磁场有多强？我们用它对电流的作用力来量度，得到**磁感应强度** $B$，单位是特斯拉。

由 $B$ 又得到**磁通量**，即穿过一个线框的磁场的多少。磁通量是下一章的关键：让它变化，就会产生电流。

这节课学习量度磁场，计算任意角度下穿过线框的磁通量。`,
  ),
  knowledgePoints: [fluxDensityFromForce, magneticFlux, changeOfFlux],
};

// ---------------------------------------------------------------- the force on a current

const forceAtAnAngle: KnowledgePointDef = {
  id: "force-on-a-wire-at-an-angle",
  title: t("The Ampère force F = BIL sin θ", "安培力 F = BIL sin θ"),
  explanation: t(
    `The force a magnetic field puts on a current is the **Ampère force**. For a straight wire of length $L$ carrying a current $I$ at an angle $\\theta$ to a uniform field $B$,

$$F = BIL\\sin\\theta.$$

Only the field's part at right angles to the wire, $B\\sin\\theta$, pushes on it. At right angles, $F = BIL$, the largest; along the field, $F = 0$. A wire $0.5\\ \\mathrm{m}$ long carrying $4\\ \\mathrm{A}$ at $30°$ to a field of $0.2\\ \\mathrm{T}$ feels $0.2 \\times 4 \\times 0.5 \\times 0.5 = 0.2\\ \\mathrm{N}$.

> **Watch out.** $\\theta$ is the angle between the **wire** and the **field**; if a problem gives the angle to something else, find this one first.`,
    `磁场对电流的作用力叫作**安培力**。长为 $L$、通有电流 $I$ 的直导线与匀强磁场 $B$ 成 $\\theta$ 角时，

$$F = BIL\\sin\\theta.$$

只有垂直于导线的磁场分量 $B\\sin\\theta$ 对它有作用。导线与磁场垂直时 $F = BIL$ 最大；与磁场平行时 $F = 0$。长 $0.5\\ \\mathrm{m}$、通有 $4\\ \\mathrm{A}$ 电流的导线与 $0.2\\ \\mathrm{T}$ 的磁场成 $30°$ 角，受力 $0.2 \\times 4 \\times 0.5 \\times 0.5 = 0.2\\ \\mathrm{N}$。

> **注意。** $\\theta$ 是**导线**与**磁场**的夹角；题目给的若是与其他方向的夹角，要先换算。`,
  ),
  generate(rng) {
    const deg = rng.cycle([90, 30, 37, 53, 30, 90] as const);
    const B = p(rng.pick(["0.2", "0.5", "0.4", "0.8", "1.2"]));
    const I = p(rng.pick(["2", "5", "4", "1.5", "3"]));
    const L = p(rng.pick(["0.5", "0.2", "0.4", "0.25", "1"]));
    const s = sinOf(deg);
    const F = B.mul(I).mul(L).mul(s);
    const angle = deg === 90 ? t("at right angles to", "垂直于") : t(`at $${deg}°$ to`, `与磁场成 $${deg}°$ 角，置于`);
    return quantityProblem({
      prompt: t(
        `A straight wire $${qty(L, "m")}$ long carrying $${qty(I, "A")}$ lies ${angle.en} a uniform field of $${qty(B, "T")}$.${trigNote(deg).en} How large is the force on it?`,
        `长 $${qty(L, "m")}$、通有 $${qty(I, "A")}$ 电流的直导线${angle["zh-CN"]} $${qty(B, "T")}$ 的匀强磁场中。${trigNote(deg)["zh-CN"]}导线受到的安培力多大？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        ...(deg !== 90
          ? [
              {
                value: B.mul(I).mul(L),
                why: t(
                  "Only the field's part across the wire counts: multiply by $\\sin\\theta$.",
                  "只有垂直于导线的磁场分量起作用：要乘以 $\\sin\\theta$。",
                ),
              },
            ]
          : []),
        ...(deg !== 90
          ? [
              {
                value: B.mul(I).mul(L).mul(cosOf(deg)),
                why: t("Use the sine of the angle between wire and field.", "用导线与磁场夹角的正弦。"),
              },
            ]
          : []),
        { value: B.mul(L).mul(s).div(I), why: t("Multiply by the current: $F = BIL\\sin\\theta$.", "要乘以电流：$F = BIL\\sin\\theta$。") },
      ],
      solution: t(
        `The angle between the wire and the field is $${deg}°$, so $\\sin\\theta = ${show(s)}$ and

$$F = BIL\\sin\\theta = ${show(B)} \\times ${show(I)} \\times ${show(L)} \\times ${show(s)} = ${qty(F, "N")}.$$

**Check.** ${deg === 90 ? "At right angles the force is the largest possible, $BIL$." : `The force is less than $BIL = ${show(B.mul(I).mul(L))}\\ \\mathrm{N}$, the most it could be at right angles.`} ✓`,
        `导线与磁场的夹角为 $${deg}°$，$\\sin\\theta = ${show(s)}$，所以

$$F = BIL\\sin\\theta = ${show(B)} \\times ${show(I)} \\times ${show(L)} \\times ${show(s)} = ${qty(F, "N")}.$$

**检验。** ${deg === 90 ? "垂直时安培力最大，为 $BIL$。" : `安培力小于垂直时的最大值 $BIL = ${show(B.mul(I).mul(L))}\\ \\mathrm{N}$。`}✓`,
      ),
    });
  },
};

const leftHandCases: readonly (readonly [Dir, "up" | "down" | "left" | "right"])[] = [
  ["in", "right"],
  ["out", "up"],
  ["up", "right"],
  ["in", "up"],
  ["out", "left"],
  ["right", "down"],
  ["in", "left"],
  ["down", "left"],
  ["out", "right"],
  ["left", "up"],
  ["in", "down"],
  ["up", "left"],
  ["out", "down"],
  ["right", "up"],
  ["down", "right"],
  ["left", "down"],
];

const leftHandRule: KnowledgePointDef = {
  id: "the-left-hand-rule",
  title: t("The direction of the Ampère force", "安培力的方向"),
  explanation: t(
    `The Ampère force is at right angles **both** to the current and to the field. Its sense comes from the **left-hand rule**: hold your left hand flat with the thumb at right angles to the fingers; let the field lines go **into the palm**, point the **four fingers along the current**, and the **thumb** points along the force.

For example, with the field into the page and a current to the right, the palm faces you, fingers point right, and the thumb points **up the page**. Reversing either the current or the field reverses the force; reversing both leaves it as it was.

> **Watch out.** Use the **left** hand for forces on currents; the right hand is for finding the field a current makes.`,
    `安培力**既**垂直于电流，**又**垂直于磁场。它的方向由**左手定则**判断：伸开左手，使大拇指与其余四指垂直，并与手掌在同一平面内；让磁感线**垂直穿入手心**，**四指指向电流方向**，**大拇指**所指的方向就是安培力的方向。

例如磁场垂直纸面向里、电流向右：手心朝向自己，四指向右，大拇指指向**纸面上方**。只改变电流方向或磁场方向，安培力反向；两者都改变，安培力方向不变。

> **注意。** 判断电流受力用**左手**；判断电流产生的磁场才用右手。`,
  ),
  generate(rng) {
    const [field, current] = rng.cycle(leftHandCases);
    const force = cross(current, field);
    const why = t(
      "Use the left hand: field into the palm, fingers along the current, thumb along the force.",
      "用左手定则：磁感线穿入手心，四指指向电流方向，大拇指指向安培力方向。",
    );
    const fieldWords =
      field === "in" || field === "out"
        ? t(`the field points ${dirText[field].en}`, `磁场方向${dirText[field]["zh-CN"]}`)
        : t(`the field points ${dirText[field].en}`, `磁场方向${dirText[field]["zh-CN"]}`);
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `A straight wire carries a current ${dirText[current].en} through a uniform magnetic field pointing ${dirText[field].en}, as shown. Which way is the force on the wire?`,
          `直导线中的电流方向${dirText[current]["zh-CN"]}，处在磁场方向${dirText[field]["zh-CN"]}的匀强磁场中，如图所示。导线所受安培力的方向如何？`,
        ),
        ...dirOptions(force, [opposite(force), field, current], why),
        solution: t(
          `Here ${fieldWords.en} and the current flows ${dirText[current].en}. Hold the left hand so the field lines enter the palm and the four fingers point ${dirText[current].en}: the thumb points ${dirText[force].en}.

So the force on the wire is **${dirText[force].en}**.

**Check.** The force is at right angles both to the current and to the field, as an Ampère force must be. ✓`,
          `这里${fieldWords["zh-CN"]}，电流方向${dirText[current]["zh-CN"]}。伸开左手，让磁感线穿入手心，四指${dirText[current]["zh-CN"]}，大拇指就${dirText[force]["zh-CN"]}。

所以导线所受安培力**${dirText[force]["zh-CN"]}**。

**检验。** 安培力既垂直于电流又垂直于磁场，符合安培力的特点。✓`,
        ),
      }),
      figure: {
        svg: wireInField({ field, current }),
        alt: t(
          `A wire with its current ${dirText[current].en} in a uniform field pointing ${dirText[field].en}.`,
          `电流${dirText[current]["zh-CN"]}的导线，处在方向${dirText[field]["zh-CN"]}的匀强磁场中。`,
        ),
      },
    };
  },
};

const rodOnRails: KnowledgePointDef = {
  id: "a-rod-on-rails",
  title: t("A rod on rails", "导轨上的导体棒"),
  explanation: t(
    `A classic set-up: two parallel metal rails a distance $L$ apart, joined at one end through a cell, with a metal rod lying across them, all in a field at right angles to the rails' plane. The current runs along one rail, across the rod and back along the other. Only the rod is free, and the field pushes it along the rails with

$$F = BIL,$$

where $L$ is the length of rod **between** the rails. On smooth rails a rod of mass $m$ accelerates at $a = \\frac{BIL}{m}$; the current is $I = \\frac{E}{R}$ for an emf $E$ driving a total resistance $R$. The direction comes from the left-hand rule, with the current in the rod running from the rail joined to the positive terminal to the other one.

> **Watch out.** Follow the current from the cell's positive terminal along its rail before applying the left-hand rule to the rod.`,
    `一种典型的装置：两根相距 $L$ 的平行金属导轨，一端经电源相连，一根金属棒横放在导轨上，磁场垂直于导轨平面。电流沿一根导轨流过来，横穿导体棒，再沿另一根导轨流回。只有导体棒能动，磁场沿导轨方向推它，力的大小为

$$F = BIL,$$

其中 $L$ 是导体棒在两导轨**之间**的长度。在光滑导轨上，质量为 $m$ 的导体棒的加速度 $a = \\frac{BIL}{m}$；电动势 $E$ 作用在总电阻 $R$ 上时，电流 $I = \\frac{E}{R}$。方向由左手定则判断，导体棒中的电流从连接电源正极的导轨流向另一根导轨。

> **注意。** 先从电源正极出发沿导轨找出导体棒中的电流方向，再对导体棒用左手定则。`,
  ),
  generate(rng) {
    const kind = rng.cycle(["direction", "acceleration", "force", "current"] as const);
    const field = rng.pick(["in", "out"] as const);
    const upperPositive = rng.pick([true, false]);
    const L = p(rng.pick(["0.2", "0.5", "0.4", "0.25"]));
    const B = p(rng.pick(["0.5", "0.2", "0.4", "1"]));
    const figure = {
      svg: rails({ field, source: "cell", upperPositive, width: "L" }),
      alt: t(
        `Two parallel rails a distance L apart joined at the left by a cell, a rod ab across them, in a field ${dirText[field].en}.`,
        `两根相距 L 的平行导轨，左端接电源，导体棒 ab 横放其上，磁场${dirText[field]["zh-CN"]}。`,
      ),
    };
    const fieldText = t(`a uniform field ${dirText[field].en}`, `${dirText[field]["zh-CN"]}的匀强磁场`);
    if (kind === "direction") {
      const inRod: Dir = upperPositive ? "down" : "up";
      const force = cross(inRod, field) as "left" | "right";
      const other = force === "left" ? "right" : "left";
      return {
        ...choiceProblem(rng, {
          prompt: t(
            `Two smooth horizontal rails lie in ${fieldText.en}, joined at the left by a cell whose positive terminal is on the ${upperPositive ? "upper" : "lower"} rail, as shown. A rod ab rests across them. Which way does the rod start to move?`,
            `两根光滑水平导轨处在${fieldText["zh-CN"]}中，左端接电源，电源正极接在${upperPositive ? "上" : "下"}面的导轨上，如图所示。导体棒 ab 横放在导轨上。导体棒开始向哪边运动？`,
          ),
          correct: t(cap(dirText[force].en), dirText[force]["zh-CN"]),
          wrong: [
            {
              text: t(cap(dirText[other].en), dirText[other]["zh-CN"]),
              why: t("Find the current in the rod, then use the left hand.", "先找出棒中电流方向，再用左手定则。"),
            },
            { text: t("It stays at rest", "保持静止"), why: t("A current across a field feels a force.", "垂直于磁场的电流受安培力。") },
            {
              text: t(cap(dirText[inRod].en), dirText[inRod]["zh-CN"]),
              why: t("The force is at right angles to the current in the rod.", "安培力与棒中电流垂直。"),
            },
          ],
          solution: t(
            `The current leaves the positive terminal along the ${upperPositive ? "upper" : "lower"} rail, so in the rod it flows from ${upperPositive ? "a to b" : "b to a"}, ${dirText[inRod].en}. With the field ${dirText[field].en} entering the left palm and the fingers ${dirText[inRod].en}, the thumb points ${dirText[force].en}.

So the rod starts to move **${dirText[force].en}**.

**Check.** The force is along the rails, at right angles to both the rod's current and the field. ✓`,
            `电流从电源正极沿${upperPositive ? "上" : "下"}导轨流出，所以棒中电流从 ${upperPositive ? "a 流向 b" : "b 流向 a"}，即${dirText[inRod]["zh-CN"]}。磁场${dirText[field]["zh-CN"]}穿入左手手心，四指${dirText[inRod]["zh-CN"]}，大拇指${dirText[force]["zh-CN"]}。

所以导体棒开始**${dirText[force]["zh-CN"]}**运动。

**检验。** 安培力沿导轨方向，既垂直于棒中电流，又垂直于磁场。✓`,
          ),
        }),
        figure,
      };
    }
    if (kind === "acceleration") {
      const I = p(rng.pick(["2", "5", "3", "4"]));
      const mg = p(rng.pick(["50", "100", "20", "200"]));
      const m = mg.mul(milli);
      const F = B.mul(I).mul(L);
      const a = F.div(m);
      return {
        ...quantityProblem({
          prompt: t(
            `Two smooth horizontal rails $L = ${qty(L, "m")}$ apart lie in ${fieldText.en} of $${qty(B, "T")}$, as shown. A rod of mass $${qty(mg, "g")}$ lies across them carrying a current of $${qty(I, "A")}$. What is its acceleration?`,
            `两根光滑水平导轨相距 $L = ${qty(L, "m")}$，处在 $${qty(B, "T")}$、${fieldText["zh-CN"]}中，如图所示。质量 $${qty(mg, "g")}$ 的导体棒横放其上，棒中电流为 $${qty(I, "A")}$。导体棒的加速度多大？`,
          ),
          answer: a,
          unit: "m/s^2",
          mistakes: [
            { value: F.div(mg), why: t("Put the mass in kilograms.", "质量要用千克。") },
            { value: F, why: t("Divide the force by the mass: $a = \\frac{F}{m}$.", "力要除以质量：$a = \\frac{F}{m}$。") },
          ],
          solution: t(
            `The rod is at right angles to the field, so the force along the rails is

$$F = BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}.$$

The rails are smooth, so this is the net force, and $a = \\frac{F}{m} = \\frac{${show(F)}}{${show(m)}} = ${qty(a, "m/s^2")}$.

**Check.** $ma = ${show(m)} \\times ${show(a)} = ${show(F)}\\ \\mathrm{N} = BIL$. ✓`,
            `导体棒与磁场垂直，沿导轨方向的安培力

$$F = BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}.$$

导轨光滑，这就是合力，$a = \\frac{F}{m} = \\frac{${show(F)}}{${show(m)}} = ${qty(a, "m/s^2")}$。

**检验。** $ma = ${show(m)} \\times ${show(a)} = ${show(F)}\\ \\mathrm{N} = BIL$。✓`,
          ),
        }),
        figure,
      };
    }
    if (kind === "force") {
      const E = p(rng.pick(["6", "3", "12", "9"]));
      const R = p(rng.pick(["2", "3", "1.5", "4"]));
      const I = E.div(R);
      const F = B.mul(I).mul(L);
      return {
        ...quantityProblem({
          prompt: t(
            `Rails $L = ${qty(L, "m")}$ apart lie in ${fieldText.en} of $${qty(B, "T")}$, as shown. The cell has emf $${qty(E, "V")}$ and the whole circuit has a resistance of $${qty(R, "Ω")}$. How large is the force on the rod?`,
            `导轨相距 $L = ${qty(L, "m")}$，处在 $${qty(B, "T")}$、${fieldText["zh-CN"]}中，如图所示。电源电动势为 $${qty(E, "V")}$，整个电路的电阻为 $${qty(R, "Ω")}$。导体棒受到的安培力多大？`,
          ),
          answer: F,
          unit: "N",
          mistakes: [
            { value: B.mul(E).mul(L), why: t("Find the current first: $I = \\frac{E}{R}$.", "先求电流：$I = \\frac{E}{R}$。") },
            { value: B.mul(I).div(L), why: t("Multiply by the length between the rails.", "要乘以导轨间的长度。") },
          ],
          solution: t(
            `The current is $I = \\frac{E}{R} = \\frac{${show(E)}}{${show(R)}} = ${qty(I, "A")}$, and it crosses the field at right angles in the rod, so

$$F = BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}.$$

**Check.** $\\frac{F}{IL} = \\frac{${show(F)}}{${show(I)} \\times ${show(L)}} = ${show(B)}\\ \\mathrm{T}$. ✓`,
            `电流 $I = \\frac{E}{R} = \\frac{${show(E)}}{${show(R)}} = ${qty(I, "A")}$，导体棒中的电流与磁场垂直，所以

$$F = BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}.$$

**检验。** $\\frac{F}{IL} = \\frac{${show(F)}}{${show(I)} \\times ${show(L)}} = ${show(B)}\\ \\mathrm{T}$。✓`,
          ),
        }),
        figure,
      };
    }
    const f = p(rng.pick(["0.1", "0.2", "0.05", "0.4"]));
    const I = f.div(B.mul(L));
    return {
      ...quantityProblem({
        prompt: t(
          `Rough rails $L = ${qty(L, "m")}$ apart lie in ${fieldText.en} of $${qty(B, "T")}$, as shown. Friction can hold the rod with at most $${qty(f, "N")}$. What is the smallest current that makes the rod slide?`,
          `粗糙导轨相距 $L = ${qty(L, "m")}$，处在 $${qty(B, "T")}$、${fieldText["zh-CN"]}中，如图所示。导体棒所受最大静摩擦力为 $${qty(f, "N")}$。棒中电流至少多大，导体棒才会滑动？`,
        ),
        answer: I,
        unit: "A",
        mistakes: [
          { value: f.mul(B).mul(L), why: t("Divide the force by $BL$: $I = \\frac{F}{BL}$.", "力要除以 $BL$：$I = \\frac{F}{BL}$。") },
          { value: f.div(B), why: t("Divide by the length between the rails too.", "还要除以导轨间距。") },
        ],
        solution: t(
          `The rod slides once the Ampère force reaches the largest friction, $BIL = ${show(f)}\\ \\mathrm{N}$, so

$$I = \\frac{f}{BL} = \\frac{${show(f)}}{${show(B)} \\times ${show(L)}} = ${qty(I, "A")}.$$

**Check.** $BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(f)}\\ \\mathrm{N}$, just the largest friction. ✓`,
          `安培力达到最大静摩擦力时导体棒开始滑动：$BIL = ${show(f)}\\ \\mathrm{N}$，所以

$$I = \\frac{f}{BL} = \\frac{${show(f)}}{${show(B)} \\times ${show(L)}} = ${qty(I, "A")}.$$

**检验。** $BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(f)}\\ \\mathrm{N}$，恰好等于最大静摩擦力。✓`,
        ),
      }),
      figure,
    };
  },
};

/** forceOnAWire teaches the Ampère force on a current-carrying wire. */
export const forceOnAWire: TopicDef = {
  id: "force-on-a-current-carrying-wire",
  title: t("The Force on a Current-Carrying Wire", "通电导线在磁场中受到的力"),
  summary: t(
    "Find the Ampère force F = BIL sin θ, its direction by the left-hand rule, and the motion of a rod on rails.",
    "计算安培力 F = BIL sin θ，用左手定则判断其方向，分析导轨上导体棒的运动。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["magnetic-flux-density-and-flux"],
  encompasses: [{ topic: "magnetic-flux-density-and-flux", weight: 0.3 }],
  intro: t(
    `Lay a wire across the gap of a horseshoe magnet and switch on a current: the wire jumps. A magnetic field pushes on a current, sideways, at right angles to both.

This **Ampère force** is what turns motors, moves loudspeaker cones and swings the needles of meters.

In this lesson we find how large it is at any angle, which way it points, and what it does to a rod lying on rails.`,
    `把导线放在蹄形磁铁两极之间，一通电，导线就跳了起来。磁场对电流有力的作用，这个力是侧向的，与电流和磁场都垂直。

这个**安培力**让电动机转动，推动扬声器的纸盆，使电表的指针偏转。

这节课学习计算任意角度下安培力的大小，判断它的方向，并分析导轨上导体棒的运动。`,
  ),
  knowledgePoints: [forceAtAnAngle, leftHandRule, rodOnRails],
};

// ---------------------------------------------------------------- forces between parallel currents

const parallelFacts: readonly Fact[] = [
  fact(
    ["Two long parallel wires carry currents in the same direction. They", "两根平行长直导线中通有同向电流，它们"],
    ["attract each other", "相互吸引"],
    [
      ["repel each other", "相互排斥"],
      ["exert no force on each other", "相互之间没有作用力"],
      ["twist round each other", "相互缠绕扭转"],
    ],
    [
      "Each wire sits in the other's field, and the left-hand rule gives a force on each towards the other when the currents run the same way.",
      "每根导线都处在另一根导线的磁场中，电流同向时，由左手定则可知每根导线所受的力都指向对方。",
    ],
  ),
  fact(
    ["Two long parallel wires carry currents in opposite directions. They", "两根平行长直导线中通有反向电流，它们"],
    ["repel each other", "相互排斥"],
    [
      ["attract each other", "相互吸引"],
      ["exert no force on each other", "相互之间没有作用力"],
      ["attract if the currents are equal, otherwise repel", "电流相等时吸引，否则排斥"],
    ],
    [
      "Reversing one current reverses the force on it, so opposite currents push apart.",
      "一根导线中电流反向，它受的力也反向，所以反向电流相互排斥。",
    ],
  ),
  fact(
    [
      "Wire A carries 2 A and wire B, parallel to it, carries 6 A. Compared with the force on A, the force on B is",
      "导线 A 中电流为 2 A，与它平行的导线 B 中电流为 6 A。B 受的力与 A 受的力相比",
    ],
    ["equal in size and opposite in direction", "大小相等，方向相反"],
    [
      ["three times as large", "是 A 的 3 倍"],
      ["a third as large", "是 A 的三分之一"],
      ["equal and in the same direction", "大小相等，方向相同"],
    ],
    [
      "The two forces are an action–reaction pair, so by Newton's third law they are equal and opposite whatever the currents.",
      "这两个力是一对作用力与反作用力，由牛顿第三定律，无论电流大小如何，它们都大小相等、方向相反。",
    ],
  ),
  fact(
    ["A loose spring coil hangs down with a current through it. What happens?", "一根松软的弹簧竖直悬挂，通以电流后会怎样？"],
    ["It contracts, as its turns attract one another", "收缩，因为各匝线圈相互吸引"],
    [
      ["It stretches, as its turns repel one another", "伸长，因为各匝线圈相互排斥"],
      ["Nothing, as its turns carry no net current", "不变，因为线圈中没有净电流"],
      ["It spins round its axis", "绕轴线转动"],
    ],
    [
      "Neighbouring turns of the spring carry current the same way, like parallel currents in the same direction, so they attract and the coil shortens.",
      "弹簧相邻各匝中的电流同向，相当于同向的平行电流，相互吸引，弹簧缩短。",
    ],
  ),
  fact(
    ["Why does one current-carrying wire push on another?", "一根通电导线为什么会对另一根通电导线有力的作用？"],
    ["Each sits in the magnetic field the other makes", "每根导线都处在另一根导线产生的磁场中"],
    [
      ["The wires are charged and repel electrically", "导线带电，相互之间有静电力"],
      ["The electrons jump between the wires", "电子在两根导线之间跳跃"],
      ["Gravity between the wires is increased by the current", "电流增大了导线间的引力"],
    ],
    [
      "A current makes a magnetic field round it, and the other current, sitting in that field, feels an Ampère force; the wires themselves are uncharged.",
      "电流在周围产生磁场，另一根导线中的电流处在这个磁场中，受到安培力；导线本身并不带电。",
    ],
  ),
  fact(
    [
      "The current in one of two parallel wires is doubled, the other unchanged. The force between them",
      "两根平行导线中，一根的电流加倍，另一根不变。它们之间的作用力",
    ],
    ["doubles", "变为原来的 2 倍"],
    [
      ["stays the same", "不变"],
      ["becomes four times as large", "变为原来的 4 倍"],
      ["halves", "变为原来的一半"],
    ],
    [
      "Doubling one current doubles its field at the other wire, and so doubles the force F = BIL on the other wire, and with it the equal force back.",
      "一根导线的电流加倍，它在另一根导线处的磁场加倍，另一根导线所受的力 F = BIL 加倍，反作用力也随之加倍。",
    ],
  ),
  fact(
    ["Both currents in two parallel wires are reversed. The force between them", "两根平行导线中的电流都反向，它们之间的作用力"],
    ["is unchanged", "不变"],
    [
      ["reverses", "反向"],
      ["becomes zero", "变为零"],
      ["doubles", "加倍"],
    ],
    [
      "Reversing one current reverses the field it makes; reversing the other reverses the current in that field. Two reversals cancel, so the force is as before.",
      "一根导线电流反向，它的磁场反向；另一根导线电流也反向。两次反向相互抵消，作用力不变。",
    ],
  ),
  fact(
    [
      "Two parallel wires carrying currents are moved further apart. The force between them",
      "把两根通电平行导线移得更远，它们之间的作用力",
    ],
    ["becomes smaller", "变小"],
    [
      ["becomes larger", "变大"],
      ["stays the same", "不变"],
      ["reverses", "反向"],
    ],
    [
      "The field of a straight current weakens with distance from the wire, so the other wire feels a smaller force.",
      "直线电流的磁场随离导线的距离增大而减弱，所以另一根导线受到的力变小。",
    ],
  ),
  fact(
    ["Two coils hang face to face with their currents going round the same way. They", "两个线圈面对面悬挂，电流的环绕方向相同。它们"],
    ["attract each other", "相互吸引"],
    [
      ["repel each other", "相互排斥"],
      ["exert no force on each other", "没有相互作用"],
      ["turn to face away from each other", "转成背对背"],
    ],
    [
      "The nearby sides of the two coils carry currents in the same direction, which attract; equally, the coils face each other with opposite poles.",
      "两线圈靠近的部分电流同向，相互吸引；也可以看成两线圈以异名磁极相对。",
    ],
  ),
  fact(
    [
      "In a high-current busbar two parallel conductors carry a large current out and back. During a short circuit they tend to",
      "大电流母线中两根平行导体分别通有去、回的大电流。短路时它们会",
    ],
    ["fly apart, so they must be clamped", "相互排斥而分开，所以要固定"],
    [
      ["pull together, so they must be held apart", "相互吸引而靠拢，所以要撑开"],
      ["stay still, as the forces cancel", "保持不动，因为力相互抵消"],
      ["twist about their length", "沿长度方向扭转"],
    ],
    [
      "Current going out and coming back runs in opposite directions, and opposite parallel currents repel, strongly when the current is large.",
      "去、回的电流方向相反，反向平行电流相互排斥，电流大时斥力很大。",
    ],
  ),
];

const parallelAttract: KnowledgePointDef = {
  id: "parallel-currents-attract",
  title: t("Parallel currents attract or repel", "平行电流间的相互作用"),
  explanation: t(
    `Two long parallel wires carrying currents push on each other. Each current makes a magnetic field, and the other current, sitting in it, feels an Ampère force.

**Currents in the same direction attract; currents in opposite directions repel.** The forces on the two wires are an action–reaction pair, equal and opposite even if the currents differ. The force grows with either current and weakens as the wires move apart. The same idea explains why the neighbouring turns of a coil pull together.

> **Watch out.** This is the reverse of electric charges, where like charges repel: here like currents attract.`,
    `两根通电平行长直导线之间有相互作用力。每个电流都产生磁场，另一个电流处在这个磁场中，受到安培力。

**同向电流相互吸引，反向电流相互排斥。**两根导线所受的力是一对作用力与反作用力，即使电流不等，也大小相等、方向相反。任一电流增大，作用力就增大；导线距离增大，作用力减小。同样的道理也说明了线圈相邻各匝为什么相互吸引。

> **注意。** 这与电荷正好相反：同种电荷相互排斥，而同向电流相互吸引。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(parallelFacts),
      t(
        "Like currents attract and unlike currents repel, with equal and opposite forces on the two wires; the answer agrees.",
        "同向电流相互吸引、反向电流相互排斥，两导线受力大小相等、方向相反；答案与此相符。",
      ),
    );
  },
};

const pairCases: readonly (readonly ["up" | "down", "up" | "down", "left" | "right", "field" | "force"])[] = [
  ["up", "up", "right", "field"],
  ["up", "down", "right", "force"],
  ["down", "down", "left", "field"],
  ["up", "up", "left", "force"],
  ["down", "up", "right", "field"],
  ["down", "down", "right", "force"],
  ["up", "down", "left", "field"],
  ["down", "up", "left", "force"],
  ["up", "down", "right", "field"],
  ["up", "up", "right", "force"],
  ["down", "down", "right", "field"],
  ["down", "up", "right", "force"],
];

const fieldOfOneOnTheOther: KnowledgePointDef = {
  id: "field-of-one-wire-at-the-other",
  title: t("Working out the force between two currents", "分析两电流间的作用力"),
  explanation: t(
    `To see why parallel currents attract, follow two steps. Take wires A and B lying side by side on the page.

1. **Field of A at B**, by the right-hand rule. For A carrying current up the page, its field is into the page on its right and out of the page on its left.
2. **Force on B**, by the left-hand rule, with B's current in that field.

With A's current up and B to its right, A's field at B is into the page. If B's current is also up, the left hand (field into the palm, fingers up) gives a force to the left, towards A: they attract.

> **Watch out.** Use the right hand for the field one wire makes, then the left hand for the force on the other wire; mixing them up reverses the answer.`,
    `分两步就能看出平行电流为什么相互吸引。设导线 A、B 并排放在纸面内。

1. **A 在 B 处的磁场**：用右手螺旋定则。A 中电流沿纸面向上时，它的磁场在其右侧垂直纸面向里，在其左侧垂直纸面向外。
2. **B 受的力**：用左手定则，B 中电流处在这个磁场中。

A 中电流向上、B 在 A 右侧时，A 在 B 处的磁场垂直纸面向里。若 B 中电流也向上，用左手（磁感线穿入手心，四指向上）得到向左的力，指向 A：相互吸引。

> **注意。** 先用右手判断一根导线产生的磁场，再用左手判断另一根导线受的力；用反了手，答案就反了。`,
  ),
  generate(rng) {
    const [a, b, side, ask] = rng.cycle(pairCases);
    const field = cross(a, side);
    const force = cross(b, field) as "left" | "right";
    const towards = force !== side;
    const where = side === "right" ? t("to the right of", "右侧") : t("to the left of", "左侧");
    const setup = t(
      `Two long straight wires lie side by side on the page, B ${where.en} A. A carries a current ${dirText[a].en} and B a current ${dirText[b].en}.`,
      `两根长直导线并排放在纸面内，B 在 A 的${where["zh-CN"]}。A 中电流${dirText[a]["zh-CN"]}，B 中电流${dirText[b]["zh-CN"]}。`,
    );
    const fieldStep = t(
      `By the right-hand rule, with A's current ${dirText[a].en}, its field ${where.en} it, where B is, points ${dirText[field].en}.`,
      `由右手螺旋定则，A 中电流${dirText[a]["zh-CN"]}，它在${where["zh-CN"]}（B 所在处）的磁场${dirText[field]["zh-CN"]}。`,
    );
    if (ask === "field")
      return choiceProblem(rng, {
        prompt: t(`${setup.en} Which way does A's magnetic field point at B?`, `${setup["zh-CN"]}A 在 B 处产生的磁场方向如何？`),
        ...dirOptions(
          field,
          [opposite(field), a, side],
          t("Use the right-hand rule for the field round A.", "用右手螺旋定则判断 A 周围的磁场。"),
        ),
        solution: t(
          `${fieldStep.en}

So the field at B is **${dirText[field].en}**.

**Check.** The field round A circles it, so at B it is at right angles to the page, as found. ✓`,
          `${fieldStep["zh-CN"]}

所以 B 处的磁场**${dirText[field]["zh-CN"]}**。

**检验。** A 的磁感线绕 A 成圆，在 B 处与纸面垂直，与所得结果一致。✓`,
        ),
      });
    const verdict = towards ? t("Towards A: they attract", "指向 A：相互吸引") : t("Away from A: they repel", "背离 A：相互排斥");
    const other = towards ? t("Away from A: they repel", "背离 A：相互排斥") : t("Towards A: they attract", "指向 A：相互吸引");
    return choiceProblem(rng, {
      prompt: t(`${setup.en} Which way is the force on B?`, `${setup["zh-CN"]}B 受到的力的方向如何？`),
      correct: verdict,
      wrong: [
        { text: other, why: t("Same-direction currents attract; opposite ones repel.", "同向电流相互吸引，反向电流相互排斥。") },
        { text: t("Along B's current", "沿 B 中电流方向"), why: t("The force is at right angles to the current.", "安培力与电流垂直。") },
        {
          text: t("There is no force on B", "B 不受力"),
          why: t("B carries a current across A's field.", "B 中电流处在 A 的磁场中，且与磁场垂直。"),
        },
      ],
      solution: t(
        `${fieldStep.en} With that field entering the left palm and the fingers along B's current, ${dirText[b].en}, the thumb points ${dirText[force].en}.

That is ${towards ? "towards" : "away from"} A, so the force on B is **${verdict.en.toLowerCase()}**.

**Check.** The currents run ${a === b ? "the same way, and like currents attract" : "opposite ways, and unlike currents repel"}. ✓`,
        `${fieldStep["zh-CN"]}让这个磁场穿入左手手心，四指沿 B 中电流方向（${dirText[b]["zh-CN"]}），大拇指${dirText[force]["zh-CN"]}。

这是${towards ? "指向" : "背离"} A 的方向，所以 B 受的力**${verdict["zh-CN"]}**。

**检验。** 两电流${a === b ? "同向，同向电流相互吸引" : "反向，反向电流相互排斥"}。✓`,
      ),
    });
  },
};

const forcesAreEqual: KnowledgePointDef = {
  id: "forces-between-currents-are-equal",
  title: t("Equal forces, and how they scale", "作用力相等及其变化"),
  explanation: t(
    `The forces two parallel currents exert on each other obey **Newton's third law**: they are equal in size and opposite in direction, even when one current is much larger.

For two wires a fixed distance apart, the field of one at the other is proportional to its current, and the force on the other is proportional to that current in turn. So each force is proportional to the **product** $I_1 I_2$: doubling one current doubles the force on **both** wires; doubling both makes it four times as large.

> **Watch out.** The larger current does not feel a larger force: the forces on the two wires are always equal.`,
    `两根平行导线中电流间的相互作用力遵从**牛顿第三定律**：即使一根导线中的电流大得多，两力也大小相等、方向相反。

两导线间距一定时，一根导线在另一根处的磁场与它的电流成正比，另一根导线受的力又与它自己的电流成正比。所以作用力与电流的**乘积** $I_1 I_2$ 成正比：一根导线的电流加倍，**两根**导线受的力都加倍；两个电流都加倍，力变为原来的 4 倍。

> **注意。** 电流大的导线受的力并不更大：两根导线受的力总是相等。`,
  ),
  generate(rng) {
    const kind = rng.cycle(["equal", "one", "both", "mixed"] as const);
    const F = p(rng.pick(["2", "3", "0.5", "4", "1.2", "6"]));
    const I1 = rng.pick([1, 2, 3, 4, 5]);
    const I2 = rng.pick([2, 6, 8, 10, 12]);
    const setup = t(
      `Two long parallel wires a fixed distance apart carry $${I1}\\ \\mathrm{A}$ (wire A) and $${I2}\\ \\mathrm{A}$ (wire B). The force on each metre of A is $${qty(F, "mN")}$.`,
      `两根间距一定的平行长直导线，A 中电流为 $${I1}\\ \\mathrm{A}$，B 中电流为 $${I2}\\ \\mathrm{A}$。A 每米长度受力 $${qty(F, "mN")}$。`,
    );
    let prompt: Text;
    let answer: Q;
    let step: Text;
    const mistakes: { value: Q; why: Text }[] = [];
    if (kind === "equal") {
      prompt = t(`${setup.en} What is the force on each metre of B?`, `${setup["zh-CN"]}B 每米长度受力多大？`);
      answer = F;
      step = t(
        "The forces on A and B are an action–reaction pair, so they are equal in size whatever the currents.",
        "A、B 所受的力是一对作用力与反作用力，无论电流多大都大小相等。",
      );
      if (I1 !== I2)
        mistakes.push({
          value: F.mul(Q.of(I2, I1)),
          why: t("Newton's third law: the two forces are equal.", "由牛顿第三定律，两力相等。"),
        });
    } else if (kind === "one") {
      const k = rng.pick([2, 3, 4]);
      prompt = t(
        `${setup.en} The current in A is made ${k} times as large. What is the force on each metre of B now?`,
        `${setup["zh-CN"]}把 A 中电流增大为原来的 ${k} 倍。现在 B 每米长度受力多大？`,
      );
      answer = F.mul(Q.of(k));
      step = t(
        `The force is proportional to $I_1 I_2$, so making $I_1$ ${k} times as large makes the force ${k} times as large on both wires; it was $${show(F)}\\ \\mathrm{mN}$ on B too.`,
        `作用力与 $I_1 I_2$ 成正比，$I_1$ 增大为 ${k} 倍，两根导线受的力都增大为 ${k} 倍；B 原来受力也是 $${show(F)}\\ \\mathrm{mN}$。`,
      );
      mistakes.push({ value: F, why: t("A larger current in A makes a stronger field at B.", "A 中电流增大，它在 B 处的磁场增强。") });
      mistakes.push({ value: F.mul(Q.of(k * k)), why: t("Only one current changed.", "只有一个电流变了。") });
    } else if (kind === "both") {
      const k = rng.pick([2, 3]);
      prompt = t(
        `${setup.en} Both currents are made ${k} times as large. What is the force on each metre of A now?`,
        `${setup["zh-CN"]}两个电流都增大为原来的 ${k} 倍。现在 A 每米长度受力多大？`,
      );
      answer = F.mul(Q.of(k * k));
      step = t(
        `The force is proportional to $I_1 I_2$, and both factors grow ${k} times, so the force grows $${k} \\times ${k} = ${k * k}$ times.`,
        `作用力与 $I_1 I_2$ 成正比，两个因子都增大为 ${k} 倍，所以力增大为 $${k} \\times ${k} = ${k * k}$ 倍。`,
      );
      mistakes.push({ value: F.mul(Q.of(k)), why: t("Both currents change, so multiply twice.", "两个电流都变了，要乘两次。") });
    } else {
      prompt = t(
        `${setup.en} The current in A is doubled and the current in B is halved. What is the force on each metre of A now?`,
        `${setup["zh-CN"]}A 中电流加倍，B 中电流减半。现在 A 每米长度受力多大？`,
      );
      answer = F;
      step = t(
        "The force is proportional to $I_1 I_2$, and $2 \\times \\frac{1}{2} = 1$, so the product, and the force, is unchanged.",
        "作用力与 $I_1 I_2$ 成正比，$2 \\times \\frac{1}{2} = 1$，乘积不变，力也不变。",
      );
      mistakes.push({ value: F.mul(Q.of(2)), why: t("B's current changed too.", "B 中电流也变了。") });
      mistakes.push({ value: F.div(Q.of(2)), why: t("A's current changed too.", "A 中电流也变了。") });
    }
    return quantityProblem({
      prompt,
      answer,
      unit: "mN",
      mistakes,
      solution: t(
        `${step.en}

So the force is $${qty(answer, "mN")}$ per metre.

**Check.** The forces on A and B stay equal and opposite, as Newton's third law requires. ✓`,
        `${step["zh-CN"]}

所以每米受力 $${qty(answer, "mN")}$。

**检验。** A、B 受的力仍大小相等、方向相反，符合牛顿第三定律。✓`,
      ),
    });
  },
};

/** parallelCurrents teaches the forces between parallel currents. */
export const parallelCurrents: TopicDef = {
  id: "forces-between-parallel-currents",
  title: t("Forces Between Parallel Currents", "平行电流间的相互作用"),
  summary: t(
    "Explain why parallel currents attract or repel, work out the force step by step, and use equal forces that grow with each current.",
    "解释平行电流为何相互吸引或排斥，分步分析作用力，运用两力相等且随电流增大的规律。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["force-on-a-current-carrying-wire"],
  encompasses: [{ topic: "force-on-a-current-carrying-wire", weight: 0.2 }],
  intro: t(
    `Every current makes a magnetic field, and every current in a field feels a force. Put two currents side by side and each pushes on the other.

Ampère found the surprising rule in 1820, within weeks of hearing of Oersted's discovery: currents flowing the same way **attract**.

In this lesson we see why, using both hand rules, and how the forces depend on the currents.`,
    `每个电流都产生磁场，磁场中的每个电流都受力。把两个电流并排放置，它们就会相互作用。

1820 年，安培在听说奥斯特的发现后几周之内，就找到了这条出人意料的规律：同向电流**相互吸引**。

这节课用两条定则分析其中的原因，并研究作用力怎样随电流变化。`,
  ),
  knowledgePoints: [parallelAttract, fieldOfOneOnTheOther, forcesAreEqual],
};

// ---------------------------------------------------------------- the motor effect

const forceOnACoilSide: KnowledgePointDef = {
  id: "force-on-a-side-of-a-coil",
  title: t("The force on one side of a coil", "线圈一边受到的力"),
  explanation: t(
    `An electric motor is a coil turning in a magnetic field. Take a rectangular coil of $N$ turns with its plane **parallel** to a uniform field $B$. Its two sides across the field, each of length $L$, carry the current $I$ in opposite directions, so they are pushed in opposite directions, each with

$$F = NBIL,$$

since each of the $N$ wires in a side feels $BIL$. These two forces make a **couple** that turns the coil. The other two sides run along the field and feel no force.

> **Watch out.** Multiply by the number of turns: a side of a coil holds $N$ wires side by side, each carrying $I$.`,
    `电动机就是在磁场中转动的线圈。设 $N$ 匝的矩形线圈平面与匀强磁场 $B$ **平行**。线圈中垂直于磁场的两条边，每条长 $L$，电流方向相反，所受的力方向也相反，每边受力

$$F = NBIL,$$

因为每条边上有 $N$ 根导线，每根受力 $BIL$。这两个力组成**力偶**，使线圈转动。另外两条边与磁场平行，不受力。

> **注意。** 要乘以匝数：线圈的一条边上并排着 $N$ 根导线，每根都通有电流 $I$。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["F", "I", "F", "N"] as const);
    const N = rng.pick([10, 20, 50, 100, 200]);
    const B = p(rng.pick(["0.2", "0.5", "0.4", "0.1", "0.8"]));
    const Lcm = p(rng.pick(["5", "10", "4", "8", "20"]));
    const I = p(rng.pick(["0.5", "2", "1.5", "0.2", "3"]));
    const L = Lcm.mul(cm);
    const F = Q.of(N).mul(B).mul(I).mul(L);
    const coil = t(
      `A rectangular coil of ${ask === "N" ? "$N$" : N} turns lies with its plane parallel to a uniform field of $${qty(B, "T")}$. Each side across the field is $${show(Lcm)}\\ \\mathrm{cm}$ long`,
      `${ask === "N" ? "$N$" : N} 匝的矩形线圈，线圈平面与 $${qty(B, "T")}$ 的匀强磁场平行，垂直于磁场的每条边长 $${show(Lcm)}\\ \\mathrm{cm}$`,
    );
    if (ask === "F")
      return quantityProblem({
        prompt: t(
          `${coil.en}, and the current is $${qty(I, "A")}$. What force acts on one of these sides?`,
          `${coil["zh-CN"]}，电流为 $${qty(I, "A")}$。其中一条边受到的力多大？`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          { value: B.mul(I).mul(L), why: t("Multiply by the number of turns.", "要乘以匝数。") },
          { value: Q.of(N).mul(B).mul(I).mul(Lcm), why: t("Put the length in metres.", "长度要用米。") },
        ],
        solution: t(
          `The side is across the field and holds ${N} wires each carrying $${show(I)}\\ \\mathrm{A}$, with $L = ${show(L)}\\ \\mathrm{m}$, so

$$F = NBIL = ${N} \\times ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}.$$

**Check.** Each wire feels $BIL = ${show(B.mul(I).mul(L))}\\ \\mathrm{N}$, and ${N} of them give $${show(F)}\\ \\mathrm{N}$. ✓`,
          `这条边与磁场垂直，有 ${N} 根导线，每根电流 $${show(I)}\\ \\mathrm{A}$，$L = ${show(L)}\\ \\mathrm{m}$，所以

$$F = NBIL = ${N} \\times ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${qty(F, "N")}.$$

**检验。** 每根导线受力 $BIL = ${show(B.mul(I).mul(L))}\\ \\mathrm{N}$，${N} 根共 $${show(F)}\\ \\mathrm{N}$。✓`,
        ),
      });
    if (ask === "I")
      return quantityProblem({
        prompt: t(
          `${coil.en}. What current gives a force of $${qty(F, "N")}$ on one of these sides?`,
          `${coil["zh-CN"]}。电流多大时，其中一条边受力为 $${qty(F, "N")}$？`,
        ),
        answer: I,
        unit: "A",
        mistakes: [
          { value: F.div(B.mul(L)), why: t("Divide by the number of turns too.", "还要除以匝数。") },
          { value: F.div(Q.of(N).mul(B).mul(Lcm)), why: t("Put the length in metres.", "长度要用米。") },
        ],
        solution: t(
          `From $F = NBIL$ with $L = ${show(L)}\\ \\mathrm{m}$,

$$I = \\frac{F}{NBL} = \\frac{${show(F)}}{${N} \\times ${show(B)} \\times ${show(L)}} = ${qty(I, "A")}.$$

**Check.** $NBIL = ${N} \\times ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(F)}\\ \\mathrm{N}$. ✓`,
          `由 $F = NBIL$，$L = ${show(L)}\\ \\mathrm{m}$，

$$I = \\frac{F}{NBL} = \\frac{${show(F)}}{${N} \\times ${show(B)} \\times ${show(L)}} = ${qty(I, "A")}.$$

**检验。** $NBIL = ${N} \\times ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(F)}\\ \\mathrm{N}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `${coil.en}, and the current is $${qty(I, "A")}$. The force on one of these sides is $${qty(F, "N")}$. How many turns does the coil have?`,
        `${coil["zh-CN"]}，电流为 $${qty(I, "A")}$，其中一条边受力 $${qty(F, "N")}$。线圈有多少匝？`,
      ),
      answer: Q.of(N),
      unit: "",
      mistakes: [{ value: F.div(B.mul(I).mul(Lcm)), why: t("Put the length in metres.", "长度要用米。") }],
      solution: t(
        `One wire would feel $BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(B.mul(I).mul(L))}\\ \\mathrm{N}$, so

$$N = \\frac{F}{BIL} = \\frac{${show(F)}}{${show(B.mul(I).mul(L))}} = ${N}.$$

**Check.** $NBIL = ${N} \\times ${show(B.mul(I).mul(L))} = ${show(F)}\\ \\mathrm{N}$. ✓`,
        `一根导线受力 $BIL = ${show(B)} \\times ${show(I)} \\times ${show(L)} = ${show(B.mul(I).mul(L))}\\ \\mathrm{N}$，所以

$$N = \\frac{F}{BIL} = \\frac{${show(F)}}{${show(B.mul(I).mul(L))}} = ${N}.$$

**检验。** $NBIL = ${N} \\times ${show(B.mul(I).mul(L))} = ${show(F)}\\ \\mathrm{N}$。✓`,
      ),
    });
  },
};

const motorFacts: readonly Fact[] = [
  fact(
    ["In which position does the field turn a coil most strongly?", "线圈在什么位置时，磁场使它转动的作用最强？"],
    ["With its plane parallel to the field", "线圈平面与磁场平行时"],
    [
      ["With its plane at right angles to the field", "线圈平面与磁场垂直时"],
      ["With its plane at 45° to the field", "线圈平面与磁场成 45° 角时"],
      ["It is the same in every position", "在任何位置都一样"],
    ],
    [
      "With the plane parallel to the field, the forces on the two sides are at right angles to the plane of the coil and have the largest lever arm, so the turning effect is largest.",
      "线圈平面与磁场平行时，两边所受的力垂直于线圈平面，力臂最大，转动作用最强。",
    ],
  ),
  fact(
    [
      "A coil's plane is at right angles to the field. What turning effect does the field have on it?",
      "线圈平面与磁场垂直时，磁场对它的转动作用怎样？",
    ],
    ["None: the forces on its sides pull it in its own plane", "没有：各边受力都在线圈平面内"],
    [
      ["The largest possible", "最大"],
      ["Half the largest", "是最大值的一半"],
      ["It turns it backwards", "使它反转"],
    ],
    [
      "In this position, the balance position, the forces on opposite sides lie in the coil's plane and along one line, so they stretch the coil but cannot turn it.",
      "在这个位置（平衡位置），对边受的力都在线圈平面内且在同一直线上，只能拉伸线圈，不能使它转动。",
    ],
  ),
  fact(
    ["What does the commutator of a DC motor do?", "直流电动机的换向器有什么作用？"],
    ["Reverses the current in the coil every half turn", "每转半圈使线圈中的电流反向一次"],
    [
      ["Makes the field stronger", "增强磁场"],
      ["Changes AC into DC for the coil", "把交流电变为直流电"],
      ["Stops the coil at the balance position", "使线圈停在平衡位置"],
    ],
    [
      "Past the balance position the forces would turn the coil back; reversing the current each half turn keeps the turning effect in the same sense.",
      "线圈越过平衡位置后，力会使它转回去；每半圈改变一次电流方向，才能使线圈始终朝同一方向转动。",
    ],
  ),
  fact(
    ["How can a DC motor be made to turn the other way?", "怎样使直流电动机反转？"],
    ["Reverse either the current or the field", "改变电流方向或磁场方向之一"],
    [
      ["Reverse both the current and the field", "同时改变电流方向和磁场方向"],
      ["Increase the current", "增大电流"],
      ["Add more turns to the coil", "增加线圈匝数"],
    ],
    [
      "Reversing one of them reverses the forces on the coil's sides; reversing both reverses the forces twice, leaving them as they were.",
      "改变其中一个，线圈各边受力反向；两者都改变，力反向两次，方向不变。",
    ],
  ),
  fact(
    ["Which change does not make a motor's coil turn more strongly?", "下列哪种做法不能增强电动机线圈的转动作用？"],
    ["Reversing the current", "改变电流方向"],
    [
      ["Increasing the current", "增大电流"],
      ["Using a stronger magnet", "换用更强的磁体"],
      ["Winding more turns on the coil", "增加线圈匝数"],
    ],
    [
      "The force on each side is NBIL, which grows with the turns, the field and the current; reversing the current only changes the direction.",
      "每边受力 NBIL，随匝数、磁场和电流增大而增大；改变电流方向只改变转动方向。",
    ],
  ),
  fact(
    ["An electric motor changes", "电动机把"],
    ["electrical energy into mechanical energy", "电能转化为机械能"],
    [
      ["mechanical energy into electrical energy", "机械能转化为电能"],
      ["magnetic energy into electrical energy", "磁能转化为电能"],
      ["heat into mechanical energy", "内能转化为机械能"],
    ],
    [
      "The current is driven by the supply, and the Ampère forces do work turning the coil: electrical energy becomes mechanical energy (with some heating).",
      "电源驱动电流，安培力做功使线圈转动：电能转化为机械能（还有一部分发热）。",
    ],
  ),
  fact(
    [
      "The sides of a coil that run along the field direction, when its plane is parallel to the field, feel",
      "线圈平面与磁场平行时，与磁场平行的两条边受到",
    ],
    ["no force", "的力为零"],
    [
      ["the largest force", "最大的力"],
      ["a force along the field", "沿磁场方向的力"],
      ["a force that turns the coil", "使线圈转动的力"],
    ],
    ["A current parallel to the field feels no Ampère force: F = BIL sin 0° = 0.", "与磁场平行的电流不受安培力：F = BIL sin 0° = 0。"],
  ),
  fact(
    ["Why are the poles of a moving-coil meter curved round a soft-iron core?", "磁电式电表的磁极为什么做成弧形，中间还有软铁芯？"],
    [
      "To make a radial field, so the turning effect is proportional to the current at every angle",
      "形成辐向磁场，使线圈在任何位置受到的转动作用都与电流成正比",
    ],
    [
      ["To make the field zero where the coil sits", "使线圈所在处磁场为零"],
      ["To store charge", "用来储存电荷"],
      ["To slow the pointer down", "使指针转得慢些"],
    ],
    [
      "In a radial field the coil's plane is always along the field, so the turning effect depends only on the current; the spring then makes the deflection proportional to the current, giving an even scale.",
      "在辐向磁场中，线圈平面总与磁场平行，转动作用只与电流有关；游丝使偏角与电流成正比，刻度均匀。",
    ],
  ),
  fact(
    ["Without a commutator, a coil in a steady field with a steady current would", "没有换向器时，恒定磁场中通恒定电流的线圈会"],
    ["swing about and settle at the balance position", "来回摆动，最后停在平衡位置"],
    [
      ["spin faster and faster", "越转越快"],
      ["spin steadily", "匀速转动"],
      ["not move at all from any position", "从任何位置都不动"],
    ],
    [
      "The forces always turn the coil towards the position with its plane across the field; it overshoots, swings back and comes to rest there.",
      "力总是使线圈转向线圈平面与磁场垂直的位置；线圈越过后又被拉回，来回摆动，最后停在那里。",
    ],
  ),
  fact(
    [
      "Real motors use several coils at different angles, rather than one, so that",
      "实际电动机用多个不同角度的线圈，而不是一个线圈，是为了",
    ],
    ["the turning effect is large and steady at every position", "在任何位置都有较大且稳定的转动作用"],
    [
      ["the current flows the other way", "让电流反向"],
      ["no commutator is needed", "不需要换向器"],
      ["the field becomes uniform", "使磁场变得均匀"],
    ],
    [
      "One coil's turning effect falls to zero at the balance position; with several coils, some are always near the position of largest effect.",
      "一个线圈在平衡位置时转动作用为零；有多个线圈时，总有一些处在转动作用接近最大的位置。",
    ],
  ),
];

const coilTurning: KnowledgePointDef = {
  id: "turning-of-a-coil",
  title: t("How a coil turns in a field", "线圈在磁场中的转动"),
  explanation: t(
    `The forces on the two sides of a coil across the field are equal and opposite, but not along one line, so they turn the coil.

- With the coil's plane **parallel** to the field, the turning effect is **largest**.
- With its plane **at right angles** to the field, the forces lie in the coil's plane: **no** turning effect. This is the **balance position**.

On its own the coil would swing to the balance position and stop. A DC motor's **commutator** reverses the current every half turn, just as the coil passes the balance position, so it keeps turning the same way. More turns, a stronger field or a larger current make it turn more strongly; reversing the current or the field makes it turn the other way. A motor turns electrical energy into mechanical energy.

> **Watch out.** At the balance position the forces are not zero; they only stop turning the coil, because they act along one line.`,
    `线圈中垂直于磁场的两边受力大小相等、方向相反，但不在同一直线上，所以使线圈转动。

- 线圈平面与磁场**平行**时，转动作用**最大**。
- 线圈平面与磁场**垂直**时，两边受力都在线圈平面内，**没有**转动作用。这个位置叫**平衡位置**。

单靠磁场，线圈会转到平衡位置停下。直流电动机的**换向器**在线圈刚转过平衡位置时改变电流方向，每半圈一次，使线圈持续朝同一方向转动。增加匝数、增强磁场或增大电流，转动作用更强；改变电流方向或磁场方向，转动方向相反。电动机把电能转化为机械能。

> **注意。** 在平衡位置，两边受的力并不为零，只是它们在同一直线上，不再使线圈转动。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(motorFacts),
      t(
        "The forces on the sides across the field turn the coil most when its plane is along the field and not at all when across it; the answer agrees.",
        "垂直于磁场的两边受力，在线圈平面与磁场平行时转动作用最大、垂直时为零；答案与此相符。",
      ),
    );
  },
};

const movingCoilMeter: KnowledgePointDef = {
  id: "moving-coil-meter",
  title: t("The moving-coil meter", "磁电式电表"),
  explanation: t(
    `A **moving-coil meter** is a small motor that cannot run away. Its coil sits in a **radial** field between curved poles and a soft-iron core, so the field always lies along the coil's plane and the turning effect is proportional to the current. Spiral springs resist with a turning effect proportional to the angle turned. The coil comes to rest where the two balance, so

$$\\text{deflection} \\propto NBIS,$$

for $N$ turns of area $S$. The scale is **even**: twice the current, twice the deflection. More turns or a stronger magnet make a more **sensitive** meter, one that deflects further for the same current.

> **Watch out.** The deflection is proportional to the current, so work with ratios: $\\frac{\\theta_2}{\\theta_1} = \\frac{I_2}{I_1}$.`,
    `**磁电式电表**相当于一个转不起来的小电动机。线圈处在弧形磁极与软铁芯之间的**辐向**磁场中，磁场总沿线圈平面，转动作用与电流成正比。螺旋弹簧（游丝）产生的阻碍作用与转过的角度成正比。两者平衡时线圈静止，所以

$$\\text{偏角} \\propto NBIS,$$

$N$ 为匝数，$S$ 为线圈面积。刻度是**均匀**的：电流加倍，偏角加倍。匝数越多、磁体越强，电表越**灵敏**，同样的电流偏转得越多。

> **注意。** 偏角与电流成正比，可以用比例计算：$\\frac{\\theta_2}{\\theta_1} = \\frac{I_2}{I_1}$。`,
  ),
  generate(rng) {
    const kind = rng.cycle(["angle", "current", "turns", "full"] as const);
    const I1 = p(rng.pick(["2", "5", "4", "10", "1.5"]));
    const th1 = rng.pick([10, 15, 20, 30, 12]);
    const deg = Q.of(th1);
    if (kind === "angle") {
      const I2 = I1.mul(p(rng.pick(["2", "3", "1.5", "2.5", "0.5"])));
      const th2 = deg.mul(I2).div(I1);
      return quantityProblem({
        prompt: t(
          `A moving-coil meter's pointer turns through $${th1}°$ for a current of $${qty(I1, "mA")}$. Through what angle does it turn for $${qty(I2, "mA")}$?`,
          `磁电式电表通以 $${qty(I1, "mA")}$ 的电流时，指针偏转 $${th1}°$。通以 $${qty(I2, "mA")}$ 时偏转多少度？`,
        ),
        answer: th2,
        unit: "°",
        mistakes: [{ value: deg.mul(I1).div(I2), why: t("A larger current turns the pointer further.", "电流越大，偏角越大。") }],
        solution: t(
          `In the radial field the deflection is proportional to the current, so

$$\\theta_2 = \\theta_1 \\times \\frac{I_2}{I_1} = ${th1}° \\times \\frac{${show(I2)}}{${show(I1)}} = ${show(th2)}°.$$

**Check.** $\\frac{${show(th2)}}{${show(I2)}} = \\frac{${th1}}{${show(I1)}}$: the same degrees per milliampere. ✓`,
          `在辐向磁场中偏角与电流成正比，所以

$$\\theta_2 = \\theta_1 \\times \\frac{I_2}{I_1} = ${th1}° \\times \\frac{${show(I2)}}{${show(I1)}} = ${show(th2)}°.$$

**检验。** $\\frac{${show(th2)}}{${show(I2)}} = \\frac{${th1}}{${show(I1)}}$，每毫安的偏角相同。✓`,
        ),
      });
    }
    if (kind === "current") {
      const th2 = deg.mul(p(rng.pick(["3", "2", "4", "1.5"])));
      const I2 = I1.mul(th2).div(deg);
      return quantityProblem({
        prompt: t(
          `A moving-coil meter's pointer turns through $${th1}°$ for a current of $${qty(I1, "mA")}$. What current turns it through $${show(th2)}°$?`,
          `磁电式电表通以 $${qty(I1, "mA")}$ 的电流时，指针偏转 $${th1}°$。多大的电流使它偏转 $${show(th2)}°$？`,
        ),
        answer: I2,
        unit: "mA",
        mistakes: [{ value: I1.mul(deg).div(th2), why: t("A larger angle needs a larger current.", "偏角越大，电流越大。") }],
        solution: t(
          `The deflection is proportional to the current, so

$$I_2 = I_1 \\times \\frac{\\theta_2}{\\theta_1} = ${show(I1)} \\times \\frac{${show(th2)}}{${th1}} = ${qty(I2, "mA")}.$$

**Check.** $\\frac{${show(th2)}}{${show(I2)}} = \\frac{${th1}}{${show(I1)}}$ degrees per milliampere. ✓`,
          `偏角与电流成正比，所以

$$I_2 = I_1 \\times \\frac{\\theta_2}{\\theta_1} = ${show(I1)} \\times \\frac{${show(th2)}}{${th1}} = ${qty(I2, "mA")}.$$

**检验。** 每毫安偏角 $\\frac{${show(th2)}}{${show(I2)}} = \\frac{${th1}}{${show(I1)}}$。✓`,
        ),
      });
    }
    if (kind === "turns") {
      const k = rng.pick([2, 3, 4]);
      const th2 = deg.mul(Q.of(k));
      return quantityProblem({
        prompt: t(
          `A moving-coil meter's pointer turns through $${th1}°$ for $${qty(I1, "mA")}$. Its coil is rewound with ${k} times as many turns, all else the same. Through what angle does $${qty(I1, "mA")}$ now turn it?`,
          `磁电式电表通以 $${qty(I1, "mA")}$ 时指针偏转 $${th1}°$。把线圈匝数改为原来的 ${k} 倍，其余不变。现在 $${qty(I1, "mA")}$ 使它偏转多少度？`,
        ),
        answer: th2,
        unit: "°",
        mistakes: [
          { value: deg, why: t("More turns give a larger turning effect for the same current.", "匝数越多，同样电流的转动作用越大。") },
          { value: deg.div(Q.of(k)), why: t("The deflection is proportional to the number of turns.", "偏角与匝数成正比。") },
        ],
        solution: t(
          `The deflection is proportional to $NBIS$; only $N$ changes, ${k} times, so

$$\\theta_2 = ${k} \\times ${th1}° = ${show(th2)}°.$$

**Check.** The meter is now ${k} times as sensitive, as more turns should make it. ✓`,
          `偏角与 $NBIS$ 成正比；只有 $N$ 变为 ${k} 倍，所以

$$\\theta_2 = ${k} \\times ${th1}° = ${show(th2)}°.$$

**检验。** 电表灵敏度变为原来的 ${k} 倍，与增加匝数的效果相符。✓`,
        ),
      });
    }
    const full = rng.pick([90, 60, 120, 80]);
    const Ifull = I1.mul(Q.of(full)).div(deg);
    return quantityProblem({
      prompt: t(
        `A moving-coil meter's pointer turns through $${th1}°$ for $${qty(I1, "mA")}$, and its scale ends at $${full}°$. What current gives a full-scale deflection?`,
        `磁电式电表通以 $${qty(I1, "mA")}$ 时指针偏转 $${th1}°$，满偏角为 $${full}°$。满偏电流是多少？`,
      ),
      answer: Ifull,
      unit: "mA",
      mistakes: [
        { value: I1.mul(deg).div(Q.of(full)), why: t("Full scale is a larger angle, so a larger current.", "满偏角更大，电流也更大。") },
      ],
      solution: t(
        `The scale is even, $\\frac{${show(I1)}}{${th1}}\\ \\mathrm{mA}$ per degree, so

$$I_{\\text{full}} = ${show(I1)} \\times \\frac{${full}}{${th1}} = ${qty(Ifull, "mA")}.$$

**Check.** $\\frac{${full}}{${show(Ifull)}} = \\frac{${th1}}{${show(I1)}}$ degrees per milliampere. ✓`,
        `刻度均匀，每度对应 $\\frac{${show(I1)}}{${th1}}\\ \\mathrm{mA}$，所以

$$I_{\\text{满}} = ${show(I1)} \\times \\frac{${full}}{${th1}} = ${qty(Ifull, "mA")}.$$

**检验。** 每毫安偏角 $\\frac{${full}}{${show(Ifull)}} = \\frac{${th1}}{${show(I1)}}$。✓`,
      ),
    });
  },
};

/** motorEffect teaches how a field turns a coil: motors and moving-coil meters. */
export const motorEffect: TopicDef = {
  id: "the-motor-effect",
  title: t("Motors and Moving-Coil Meters", "电动机与磁电式电表"),
  summary: t(
    "Find the force NBIL on a side of a coil, explain how a coil turns and why a motor needs a commutator, and use the even scale of a moving-coil meter.",
    "计算线圈一边受的力 NBIL，解释线圈的转动和换向器的作用，运用磁电式电表刻度均匀的特点。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["force-on-a-current-carrying-wire"],
  encompasses: [{ topic: "force-on-a-current-carrying-wire", weight: 0.2 }],
  intro: t(
    `Bend a current-carrying wire into a loop and put it in a magnetic field: its two sides are pushed opposite ways, and the loop turns. Keep it turning, and you have an **electric motor**.

Hold it back with a spring, and it turns just far enough to measure the current: a **moving-coil meter**, the heart of the ammeters and voltmeters you have used.

In this lesson we find the forces on a coil, see how it turns, and read meters by proportion.`,
    `把通电导线弯成线圈放进磁场，它的两边被推向相反方向，线圈就转动起来。让它持续转动，就是**电动机**。

用弹簧拉住它，它只转过与电流相应的角度，就能测量电流：这就是**磁电式电表**，你用过的电流表和电压表的核心。

这节课计算线圈受的力，分析它怎样转动，并用比例读出电表的示数。`,
  ),
  knowledgePoints: [forceOnACoilSide, coilTurning, movingCoilMeter],
};

// ---------------------------------------------------------------- the Lorentz force

/** Particle is a charged particle problems name: its words, charge in units of e and mass in kilograms. */
interface Particle {
  readonly name: Text;
  readonly charge: number;
  readonly mass: Q;
}
const proton: Particle = { name: t("a proton", "质子"), charge: 1, mass: p("1.6").mul(ten(-27)) };
const electron: Particle = { name: t("an electron", "电子"), charge: -1, mass: p("9.1").mul(ten(-31)) };
const alpha: Particle = { name: t("an alpha particle", "α 粒子"), charge: 2, mass: p("6.4").mul(ten(-27)) };
const deuteron: Particle = { name: t("a deuteron", "氘核"), charge: 1, mass: p("3.2").mul(ten(-27)) };
const chargeOf = (x: Particle) => e.mul(Q.of(Math.abs(x.charge)));
/** massNote gives a particle's mass and charge as a problem states them. */
const massNote = (x: Particle) =>
  t(
    ` (mass $${qty(x.mass, "kg")}$, charge $${x.charge < 0 ? "-" : ""}${qty(chargeOf(x), "C")}$)`,
    `（质量 $${qty(x.mass, "kg")}$，电荷量 $${x.charge < 0 ? "-" : ""}${qty(chargeOf(x), "C")}$）`,
  );

const lorentzSize: KnowledgePointDef = {
  id: "size-of-the-lorentz-force",
  title: t("The Lorentz force F = qvB", "洛伦兹力 F = qvB"),
  explanation: t(
    `A current is moving charge, so the Ampère force on a wire is the sum of forces on the moving charges inside it. The force a magnetic field exerts on one moving charge is the **Lorentz force**. For a charge $q$ moving at speed $v$ at right angles to a field $B$,

$$F = qvB;$$

at an angle $\\theta$ to the field, $F = qvB\\sin\\theta$. A charge moving along the field, or at rest, feels **no** magnetic force. A proton ($q = 1.6 \\times 10^{-19}\\ \\mathrm{C}$) at $2 \\times 10^{6}\\ \\mathrm{m/s}$ across a $0.5\\ \\mathrm{T}$ field feels $1.6 \\times 10^{-13}\\ \\mathrm{N}$.

> **Watch out.** Use the size of the charge; an alpha particle carries $2e = 3.2 \\times 10^{-19}\\ \\mathrm{C}$.`,
    `电流是运动的电荷，导线受的安培力就是其中运动电荷受力的总和。磁场对运动电荷的作用力叫作**洛伦兹力**。电荷量为 $q$ 的电荷以速度 $v$ 垂直于磁场 $B$ 运动时，

$$F = qvB;$$

速度与磁场成 $\\theta$ 角时，$F = qvB\\sin\\theta$。沿磁场方向运动或静止的电荷**不受**洛伦兹力。质子（$q = 1.6 \\times 10^{-19}\\ \\mathrm{C}$）以 $2 \\times 10^{6}\\ \\mathrm{m/s}$ 垂直穿过 $0.5\\ \\mathrm{T}$ 的磁场，受力 $1.6 \\times 10^{-13}\\ \\mathrm{N}$。

> **注意。** 电荷量取绝对值；α 粒子带 $2e = 3.2 \\times 10^{-19}\\ \\mathrm{C}$。`,
  ),
  generate(rng) {
    const kind = rng.cycle(["F", "angle", "v", "B"] as const);
    const x = rng.pick([proton, electron, alpha]);
    const q = chargeOf(x);
    const v = p(rng.pick(["2", "3", "4", "5", "1.5"])).mul(ten(rng.pick([5, 6, 7])));
    const B = p(rng.pick(["0.5", "0.2", "0.1", "0.8", "1.5"]));
    const deg = kind === "angle" ? rng.pick([30, 37, 53]) : 90;
    const s = sinOf(deg);
    const F = q.mul(v).mul(B).mul(s);
    const who = t(`${cap(x.name.en)}${massNote(x).en}`, `${x.name["zh-CN"]}${massNote(x)["zh-CN"]}`);
    const twice =
      x === alpha ? [{ value: F.div(Q.of(2)), why: t("An alpha particle carries a charge of $2e$.", "α 粒子的电荷量是 $2e$。") }] : [];
    if (kind === "F" || kind === "angle")
      return quantityProblem({
        prompt: t(
          `${who.en} moves at $${qty(v, "m/s")}$ ${deg === 90 ? "at right angles to" : `at $${deg}°$ to`} a uniform field of $${qty(B, "T")}$.${trigNote(deg).en} How large is the magnetic force on it?`,
          `${who["zh-CN"]}以 $${qty(v, "m/s")}$ 的速度${deg === 90 ? "垂直于" : `与磁场成 $${deg}°$ 角射入`} $${qty(B, "T")}$ 的匀强磁场${deg === 90 ? "运动" : ""}。${trigNote(deg)["zh-CN"]}它受到的洛伦兹力多大？`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          ...twice,
          ...(deg !== 90
            ? [
                {
                  value: q.mul(v).mul(B),
                  why: t(
                    "Only the part of the velocity across the field counts: multiply by $\\sin\\theta$.",
                    "只有垂直于磁场的速度分量起作用：要乘以 $\\sin\\theta$。",
                  ),
                },
              ]
            : []),
          ...(deg !== 90
            ? [
                {
                  value: q.mul(v).mul(B).mul(cosOf(deg)),
                  why: t("Use the sine of the angle between velocity and field.", "用速度与磁场夹角的正弦。"),
                },
              ]
            : []),
        ],
        solution: t(
          `The charge's size is $q = ${show(q)}\\ \\mathrm{C}$${deg === 90 ? " and it moves across the field" : ` and $\\sin ${deg}° = ${show(s)}$`}, so

$$F = qvB${deg === 90 ? "" : "\\sin\\theta"} = ${show(q)} \\times ${show(v)} \\times ${show(B)}${deg === 90 ? "" : ` \\times ${show(s)}`} = ${qty(F, "N")}.$$

**Check.** $\\frac{F}{qB${deg === 90 ? "" : "\\sin\\theta"}}$ gives back $${show(v)}\\ \\mathrm{m/s}$. ✓`,
          `电荷量 $q = ${show(q)}\\ \\mathrm{C}$${deg === 90 ? "，速度与磁场垂直" : `，$\\sin ${deg}° = ${show(s)}$`}，所以

$$F = qvB${deg === 90 ? "" : "\\sin\\theta"} = ${show(q)} \\times ${show(v)} \\times ${show(B)}${deg === 90 ? "" : ` \\times ${show(s)}`} = ${qty(F, "N")}.$$

**检验。** $\\frac{F}{qB${deg === 90 ? "" : "\\sin\\theta"}}$ 还原出 $${show(v)}\\ \\mathrm{m/s}$。✓`,
        ),
      });
    if (kind === "v")
      return quantityProblem({
        prompt: t(
          `${who.en} moving at right angles to a uniform field of $${qty(B, "T")}$ feels a magnetic force of $${qty(F, "N")}$. How fast is it moving?`,
          `${who["zh-CN"]}垂直于 $${qty(B, "T")}$ 的匀强磁场运动，受到 $${qty(F, "N")}$ 的洛伦兹力。它的速度多大？`,
        ),
        answer: v,
        unit: "m/s",
        mistakes: [
          ...(x === alpha
            ? [{ value: v.mul(Q.of(2)), why: t("An alpha particle carries a charge of $2e$.", "α 粒子的电荷量是 $2e$。") }]
            : []),
        ],
        solution: t(
          `From $F = qvB$ with $q = ${show(q)}\\ \\mathrm{C}$,

$$v = \\frac{F}{qB} = \\frac{${show(F)}}{${show(q)} \\times ${show(B)}} = ${qty(v, "m/s")}.$$

**Check.** $qvB = ${show(q)} \\times ${show(v)} \\times ${show(B)} = ${show(F)}\\ \\mathrm{N}$. ✓`,
          `由 $F = qvB$，$q = ${show(q)}\\ \\mathrm{C}$，

$$v = \\frac{F}{qB} = \\frac{${show(F)}}{${show(q)} \\times ${show(B)}} = ${qty(v, "m/s")}.$$

**检验。** $qvB = ${show(q)} \\times ${show(v)} \\times ${show(B)} = ${show(F)}\\ \\mathrm{N}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `${who.en} moving at $${qty(v, "m/s")}$ at right angles to a uniform field feels a magnetic force of $${qty(F, "N")}$. What is the flux density?`,
        `${who["zh-CN"]}以 $${qty(v, "m/s")}$ 的速度垂直于匀强磁场运动，受到 $${qty(F, "N")}$ 的洛伦兹力。磁感应强度是多少？`,
      ),
      answer: B,
      unit: "T",
      mistakes: [
        ...(x === alpha
          ? [{ value: B.mul(Q.of(2)), why: t("An alpha particle carries a charge of $2e$.", "α 粒子的电荷量是 $2e$。") }]
          : []),
      ],
      solution: t(
        `From $F = qvB$ with $q = ${show(q)}\\ \\mathrm{C}$,

$$B = \\frac{F}{qv} = \\frac{${show(F)}}{${show(q)} \\times ${show(v)}} = ${qty(B, "T")}.$$

**Check.** $qvB = ${show(q)} \\times ${show(v)} \\times ${show(B)} = ${show(F)}\\ \\mathrm{N}$. ✓`,
        `由 $F = qvB$，$q = ${show(q)}\\ \\mathrm{C}$，

$$B = \\frac{F}{qv} = \\frac{${show(F)}}{${show(q)} \\times ${show(v)}} = ${qty(B, "T")}.$$

**检验。** $qvB = ${show(q)} \\times ${show(v)} \\times ${show(B)} = ${show(F)}\\ \\mathrm{N}$。✓`,
      ),
    });
  },
};

const lorentzCases: readonly (readonly [Dir, "up" | "down" | "left" | "right", boolean])[] = [
  ["in", "right", true],
  ["out", "right", false],
  ["in", "up", false],
  ["out", "left", true],
  ["in", "down", true],
  ["up", "right", true],
  ["out", "up", true],
  ["in", "left", false],
  ["down", "left", false],
  ["out", "down", false],
  ["in", "right", false],
  ["right", "up", true],
  ["out", "right", true],
  ["in", "up", true],
  ["left", "down", false],
  ["out", "left", false],
];

const lorentzDirection: KnowledgePointDef = {
  id: "direction-of-the-lorentz-force",
  title: t("The direction of the Lorentz force", "洛伦兹力的方向"),
  explanation: t(
    `The Lorentz force is at right angles both to the velocity and to the field. Its sense comes from the **left-hand rule**, as for a current: field into the palm, four fingers along the motion of a **positive** charge, and the thumb gives the force.

For a **negative** charge, such as an electron, point the four fingers **opposite** to its motion (the way the equivalent current flows), or find the force for a positive charge and reverse it.

So with the field into the page, a proton moving right is pushed up the page, and an electron moving right is pushed down.

> **Watch out.** Moving electrons make a current the opposite way; forgetting this reverses the answer.`,
    `洛伦兹力既垂直于速度，又垂直于磁场。它的方向与安培力一样，用**左手定则**判断：磁感线穿入手心，四指指向**正**电荷的运动方向，大拇指所指就是洛伦兹力的方向。

对于电子等**负**电荷，四指要指向其运动的**反方向**（即等效电流的方向），或者先按正电荷判断，再把方向反过来。

所以磁场垂直纸面向里时，向右运动的质子受力沿纸面向上，向右运动的电子受力沿纸面向下。

> **注意。** 运动的电子形成的电流与其运动方向相反；忘了这一点，答案就反了。`,
  ),
  generate(rng) {
    const [field, velocity, positive] = rng.cycle(lorentzCases);
    const current: Dir = positive ? velocity : opposite(velocity);
    const force = cross(current, field);
    const what = positive ? t("A positive charge", "一个正电荷") : t("A negative charge", "一个负电荷");
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `${what.en} moves ${dirText[velocity].en} through a uniform magnetic field pointing ${dirText[field].en}, as shown. Which way is the magnetic force on it?`,
          `${what["zh-CN"]}在方向${dirText[field]["zh-CN"]}的匀强磁场中${dirText[velocity]["zh-CN"]}运动，如图所示。它受到的洛伦兹力方向如何？`,
        ),
        ...dirOptions(
          force,
          [opposite(force), velocity, field],
          t(
            "Left hand: field into the palm, fingers along the current the charge makes, thumb along the force.",
            "左手定则：磁感线穿入手心，四指指向电荷形成的电流方向，大拇指指向受力方向。",
          ),
        ),
        solution: t(
          `${positive ? `For a positive charge the current points the way it moves, ${dirText[velocity].en}.` : `For a negative charge the current points opposite to its motion, so ${dirText[current].en}.`} With the field ${dirText[field].en} entering the left palm and the fingers ${dirText[current].en}, the thumb points ${dirText[force].en}.

So the force is **${dirText[force].en}**.

**Check.** The force is at right angles both to the velocity and to the field, as a Lorentz force must be. ✓`,
          `${positive ? `正电荷的等效电流方向就是它的运动方向：${dirText[velocity]["zh-CN"]}。` : `负电荷的等效电流方向与其运动方向相反，即${dirText[current]["zh-CN"]}。`}让方向${dirText[field]["zh-CN"]}的磁感线穿入左手手心，四指${dirText[current]["zh-CN"]}，大拇指${dirText[force]["zh-CN"]}。

所以洛伦兹力**${dirText[force]["zh-CN"]}**。

**检验。** 洛伦兹力既垂直于速度又垂直于磁场，符合洛伦兹力的特点。✓`,
        ),
      }),
      figure: {
        svg: chargeInField({ field, velocity, positive }),
        alt: t(
          `${what.en} moving ${dirText[velocity].en} in a field ${dirText[field].en}.`,
          `${what["zh-CN"]}在磁场（${dirText[field]["zh-CN"]}）中${dirText[velocity]["zh-CN"]}运动。`,
        ),
      },
    };
  },
};

const noWorkFacts: readonly Fact[] = [
  fact(
    ["How much work does the Lorentz force do on a moving charge?", "洛伦兹力对运动电荷做多少功？"],
    ["None", "不做功"],
    [
      ["qvB times the distance moved", "qvB 乘以移动的距离"],
      ["Enough to double its kinetic energy", "使其动能加倍"],
      ["It depends on the sign of the charge", "取决于电荷的正负"],
    ],
    [
      "The Lorentz force is always at right angles to the velocity, so it has no part along the motion and does no work.",
      "洛伦兹力总与速度垂直，在运动方向上没有分量，所以不做功。",
    ],
  ),
  fact(
    ["A charged particle moves through a magnetic field only. Its speed", "带电粒子只在磁场中运动，它的速率"],
    ["stays the same", "不变"],
    [
      ["increases steadily", "均匀增大"],
      ["decreases steadily", "均匀减小"],
      ["rises and falls each turn", "每转一圈先增后减"],
    ],
    [
      "The Lorentz force does no work, so the kinetic energy and the speed cannot change; only the direction of motion changes.",
      "洛伦兹力不做功，动能和速率都不变，只改变运动方向。",
    ],
  ),
  fact(
    ["What force does a magnetic field exert on a charge at rest?", "磁场对静止电荷有什么作用力？"],
    ["None", "没有作用力"],
    [
      ["qB", "qB"],
      ["A force along the field", "沿磁场方向的力"],
      ["A force towards the north pole", "指向 N 极的力"],
    ],
    [
      "The Lorentz force F = qvB is zero when v = 0: magnetic fields act only on moving charges.",
      "v = 0 时洛伦兹力 F = qvB 为零：磁场只对运动电荷有作用。",
    ],
  ),
  fact(
    ["A charge moves exactly along the field lines. The magnetic force on it is", "电荷沿磁感线方向运动，它受的洛伦兹力"],
    ["zero, and it carries on in a straight line", "为零，它做匀速直线运动"],
    [
      ["qvB, along its motion", "为 qvB，沿运动方向"],
      ["qvB, at right angles to its motion", "为 qvB，与运动方向垂直"],
      ["largest, as it follows the field", "最大，因为它顺着磁场"],
    ],
    [
      "With v along B, θ = 0 and F = qvB sin 0° = 0, so nothing deflects the charge.",
      "v 与 B 平行时 θ = 0，F = qvB sin 0° = 0，电荷不偏转。",
    ],
  ),
  fact(
    ["How is the Ampère force on a wire related to Lorentz forces?", "导线受的安培力与洛伦兹力有什么关系？"],
    ["It is the sum of the Lorentz forces on the moving charges in the wire", "它是导线中运动电荷所受洛伦兹力的宏观表现（合力）"],
    [
      ["It is unrelated", "两者无关"],
      ["It is the Lorentz force on the wire's fixed ions", "它是导线中固定离子受的洛伦兹力"],
      ["It is always larger than their sum", "总是大于洛伦兹力之和"],
    ],
    [
      "A current is charges drifting through the wire; each feels a Lorentz force, and together these forces, passed on to the wire, are the Ampère force.",
      "电流是电荷在导线中的定向移动；每个电荷都受洛伦兹力，这些力传给导线，合起来就是安培力。",
    ],
  ),
  fact(
    ["Doubling a charged particle's speed across a field makes the magnetic force on it", "带电粒子垂直磁场运动的速度加倍，它受的洛伦兹力"],
    ["twice as large", "变为原来的 2 倍"],
    [
      ["four times as large", "变为原来的 4 倍"],
      ["the same", "不变"],
      ["half as large", "变为原来的一半"],
    ],
    ["F = qvB is proportional to v, so twice the speed gives twice the force.", "F = qvB 与 v 成正比，速度加倍，力也加倍。"],
  ),
  fact(
    [
      "A proton and an electron move side by side at the same velocity across a field. The forces on them are",
      "质子和电子以相同的速度并排垂直穿过磁场，它们受的洛伦兹力",
    ],
    ["equal in size and opposite in direction", "大小相等，方向相反"],
    [
      ["equal and in the same direction", "大小相等，方向相同"],
      ["larger on the proton, which is heavier", "质子受力更大，因为它更重"],
      ["larger on the electron, which is lighter", "电子受力更大，因为它更轻"],
    ],
    [
      "Their charges are equal in size and opposite in sign, and F = qvB does not involve the mass, so the forces are equal and opposite.",
      "两者电荷量大小相等、符号相反，而 F = qvB 与质量无关，所以力大小相等、方向相反。",
    ],
  ),
  fact(
    [
      "Why does a magnet held near the screen of an old cathode-ray television distort the picture?",
      "把磁铁靠近老式显像管电视的屏幕，画面为什么会变形？",
    ],
    ["It deflects the moving electrons of the beam", "磁场使电子束中运动的电子偏转"],
    [
      ["It charges the glass", "它使玻璃带电"],
      ["It stops the electrons completely", "它使电子完全停下"],
      ["It speeds the electrons up", "它使电子加速"],
    ],
    [
      "The picture is drawn by a beam of fast electrons, and the magnet's field puts a Lorentz force on them, bending the beam to the wrong spots.",
      "画面由高速电子束扫描形成，磁铁的磁场对电子施加洛伦兹力，使电子束打到错误的位置。",
    ],
  ),
  fact(
    ["A charged particle moves in a uniform field at right angles to it. Its path is", "带电粒子垂直于匀强磁场运动，它的轨迹是"],
    ["a circle at constant speed", "匀速圆周"],
    [
      ["a parabola", "抛物线"],
      ["a straight line", "直线"],
      ["a spiral inwards", "向内的螺旋线"],
    ],
    [
      "The force has a constant size qvB and always points at right angles to the velocity, just what is needed for uniform circular motion.",
      "力的大小 qvB 不变，方向总与速度垂直，正是匀速圆周运动所需的向心力。",
    ],
  ),
  fact(
    [
      "Charged particles from the Sun are steered towards the Earth's poles, where they make auroras, because",
      "来自太阳的带电粒子被引向地球两极形成极光，这是因为",
    ],
    [
      "the Earth's magnetic field deflects them, and near the poles they can move along the field lines",
      "地磁场使它们偏转，在两极附近它们可以沿磁感线运动",
    ],
    [
      ["the poles are colder", "两极更冷"],
      ["the poles are charged", "两极带电"],
      ["gravity is stronger at the poles", "两极引力更大"],
    ],
    [
      "Across the field lines a charge is turned aside; along the lines it feels no magnetic force, and near the poles the lines dip into the atmosphere.",
      "带电粒子横穿磁感线时会被偏转，沿磁感线运动时不受洛伦兹力；而两极附近的磁感线伸入大气层。",
    ],
  ),
];

const noWork: KnowledgePointDef = {
  id: "the-lorentz-force-does-no-work",
  title: t("The Lorentz force does no work", "洛伦兹力不做功"),
  explanation: t(
    `Because the Lorentz force is always **at right angles to the velocity**, it never pushes a charge along its path or against it. It does **no work**, so a magnetic field alone cannot change a charge's **speed** or kinetic energy; it only changes the **direction** of motion.

A charge at rest, or moving along the field lines, feels no magnetic force at all. A charge moving across a uniform field feels a force of constant size always at right angles to its motion, and so goes round in a circle at constant speed.

> **Watch out.** To speed up a charged particle you need an electric field; a magnetic field can only steer it.`,
    `洛伦兹力总是**与速度垂直**，既不沿运动方向推电荷，也不阻碍它。所以洛伦兹力**不做功**，单靠磁场不能改变电荷的**速率**和动能，只能改变运动**方向**。

静止的电荷或沿磁感线运动的电荷不受洛伦兹力。垂直于匀强磁场运动的电荷，受到大小不变、方向总与速度垂直的力，于是做匀速圆周运动。

> **注意。** 要使带电粒子加速，需要电场；磁场只能使它转向。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(noWorkFacts),
      t(
        "The Lorentz force qvB sin θ is at right angles to the velocity, so it steers a moving charge without changing its speed; the answer agrees.",
        "洛伦兹力 qvB sin θ 与速度垂直，只改变运动电荷的方向而不改变速率；答案与此相符。",
      ),
    );
  },
};

/** lorentzForce teaches the Lorentz force on a moving charge. */
export const lorentzForce: TopicDef = {
  id: "lorentz-force",
  title: t("The Lorentz Force", "洛伦兹力"),
  summary: t(
    "Find the Lorentz force F = qvB sin θ on a moving charge, its direction for either sign, and why it does no work.",
    "计算运动电荷受的洛伦兹力 F = qvB sin θ，判断正负电荷的受力方向，理解洛伦兹力不做功。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["force-on-a-current-carrying-wire"],
  encompasses: [{ topic: "force-on-a-current-carrying-wire", weight: 0.3 }],
  intro: t(
    `A current is a stream of moving charges, so if a field pushes on a current, it must push on each moving charge. That force on a single charge is the **Lorentz force**.

It steers electron beams, traps particles in the Earth's field to make auroras, and bends the tracks of particles in physics experiments.

In this lesson we find its size and direction, and see why it can turn a charge but never speed it up.`,
    `电流是运动电荷形成的，既然磁场对电流有作用力，它对每个运动电荷也必定有作用力。这个作用在单个电荷上的力就是**洛伦兹力**。

它使电子束偏转，在地磁场中束缚带电粒子形成极光，还使粒子在物理实验中的径迹弯曲。

这节课学习洛伦兹力的大小和方向，理解它为什么只能使电荷转向，却不能使它加速。`,
  ),
  knowledgePoints: [lorentzSize, lorentzDirection, noWork],
};

// ---------------------------------------------------------------- circular motion in a magnetic field

/** ions are particles of the circular-motion problems: charge in units of e and mass in kilograms, chosen for exact answers. */
const ions: readonly Particle[] = [
  proton,
  alpha,
  deuteron,
  { name: t("an ion", "一个离子"), charge: 1, mass: p("3.2").mul(ten(-26)) },
  { name: t("an ion", "一个离子"), charge: 2, mass: p("4.8").mul(ten(-26)) },
];

const radiusInAField: KnowledgePointDef = {
  id: "radius-of-the-circle",
  title: t("The radius r = mv/(qB)", "轨道半径 r = mv/(qB)"),
  explanation: t(
    `A charged particle moving at right angles to a uniform field goes round a circle, the Lorentz force supplying the centripetal force:

$$qvB = \\frac{mv^2}{r} \\quad\\Rightarrow\\quad r = \\frac{mv}{qB}.$$

Faster or heavier particles move on larger circles; a stronger field or a larger charge makes the circle tighter. A proton ($m = 1.6 \\times 10^{-27}\\ \\mathrm{kg}$) at $2 \\times 10^{6}\\ \\mathrm{m/s}$ in a $0.2\\ \\mathrm{T}$ field circles with $r = \\frac{1.6 \\times 10^{-27} \\times 2 \\times 10^{6}}{1.6 \\times 10^{-19} \\times 0.2} = 0.1\\ \\mathrm{m}$.

> **Watch out.** The Lorentz force is the **only** force here and it is the centripetal force; do not add it to $\\frac{mv^2}{r}$.`,
    `带电粒子垂直于匀强磁场运动时做匀速圆周运动，洛伦兹力提供向心力：

$$qvB = \\frac{mv^2}{r} \\quad\\Rightarrow\\quad r = \\frac{mv}{qB}.$$

速度越大、质量越大，圆越大；磁场越强、电荷量越大，圆越小。质子（$m = 1.6 \\times 10^{-27}\\ \\mathrm{kg}$）以 $2 \\times 10^{6}\\ \\mathrm{m/s}$ 的速度在 $0.2\\ \\mathrm{T}$ 的磁场中运动，半径 $r = \\frac{1.6 \\times 10^{-27} \\times 2 \\times 10^{6}}{1.6 \\times 10^{-19} \\times 0.2} = 0.1\\ \\mathrm{m}$。

> **注意。** 这里洛伦兹力是**唯一**的力，它就是向心力，不要再与 $\\frac{mv^2}{r}$ 相加。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["r", "v", "B", "r"] as const);
    const x = rng.pick(ions);
    const q = chargeOf(x);
    const v = p(rng.pick(["2", "4", "1", "5", "3"])).mul(ten(rng.pick([5, 6])));
    const B = p(rng.pick(["0.2", "0.5", "0.4", "0.1", "0.8"]));
    const r = x.mass.mul(v).div(q.mul(B));
    const who = t(`${cap(x.name.en)}${massNote(x).en}`, `${x.name["zh-CN"]}${massNote(x)["zh-CN"]}`);
    const halfQ = x.charge === 2 ? [{ value: r.mul(Q.of(2)), why: t("Its charge is $2e$.", "它的电荷量是 $2e$。") }] : [];
    if (ask === "r")
      return quantityProblem({
        prompt: t(
          `${who.en} moves at $${qty(v, "m/s")}$ at right angles to a uniform field of $${qty(B, "T")}$. What is the radius of its circle?`,
          `${who["zh-CN"]}以 $${qty(v, "m/s")}$ 的速度垂直射入 $${qty(B, "T")}$ 的匀强磁场。它做圆周运动的半径是多少？`,
        ),
        answer: r,
        unit: "m",
        mistakes: [
          ...halfQ,
          {
            value: q.mul(B).div(x.mass.mul(v)),
            why: t("From $qvB = \\frac{mv^2}{r}$, $r = \\frac{mv}{qB}$.", "由 $qvB = \\frac{mv^2}{r}$ 得 $r = \\frac{mv}{qB}$。"),
          },
        ],
        solution: t(
          `The Lorentz force is the centripetal force, $qvB = \\frac{mv^2}{r}$, so

$$r = \\frac{mv}{qB} = \\frac{${show(x.mass)} \\times ${show(v)}}{${show(q)} \\times ${show(B)}} = ${qty(r, "m")}.$$

**Check.** $\\frac{mv^2}{r}$ and $qvB$ are both $${show(q.mul(v).mul(B))}\\ \\mathrm{N}$. ✓`,
          `洛伦兹力提供向心力，$qvB = \\frac{mv^2}{r}$，所以

$$r = \\frac{mv}{qB} = \\frac{${show(x.mass)} \\times ${show(v)}}{${show(q)} \\times ${show(B)}} = ${qty(r, "m")}.$$

**检验。** $\\frac{mv^2}{r}$ 与 $qvB$ 都等于 $${show(q.mul(v).mul(B))}\\ \\mathrm{N}$。✓`,
        ),
      });
    if (ask === "v")
      return quantityProblem({
        prompt: t(
          `${who.en} moves round a circle of radius $${qty(r, "m")}$ in a uniform field of $${qty(B, "T")}$. How fast is it moving?`,
          `${who["zh-CN"]}在 $${qty(B, "T")}$ 的匀强磁场中做半径为 $${qty(r, "m")}$ 的圆周运动。它的速度多大？`,
        ),
        answer: v,
        unit: "m/s",
        mistakes: [...(x.charge === 2 ? [{ value: v.div(Q.of(2)), why: t("Its charge is $2e$.", "它的电荷量是 $2e$。") }] : [])],
        solution: t(
          `From $r = \\frac{mv}{qB}$,

$$v = \\frac{qBr}{m} = \\frac{${show(q)} \\times ${show(B)} \\times ${show(r)}}{${show(x.mass)}} = ${qty(v, "m/s")}.$$

**Check.** $\\frac{mv}{qB} = \\frac{${show(x.mass)} \\times ${show(v)}}{${show(q)} \\times ${show(B)}} = ${show(r)}\\ \\mathrm{m}$. ✓`,
          `由 $r = \\frac{mv}{qB}$，

$$v = \\frac{qBr}{m} = \\frac{${show(q)} \\times ${show(B)} \\times ${show(r)}}{${show(x.mass)}} = ${qty(v, "m/s")}.$$

**检验。** $\\frac{mv}{qB} = \\frac{${show(x.mass)} \\times ${show(v)}}{${show(q)} \\times ${show(B)}} = ${show(r)}\\ \\mathrm{m}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `${who.en} moving at $${qty(v, "m/s")}$ goes round a circle of radius $${qty(r, "m")}$ in a uniform field. What is the flux density?`,
        `${who["zh-CN"]}以 $${qty(v, "m/s")}$ 的速度在匀强磁场中做半径为 $${qty(r, "m")}$ 的圆周运动。磁感应强度是多少？`,
      ),
      answer: B,
      unit: "T",
      mistakes: [...(x.charge === 2 ? [{ value: B.mul(Q.of(2)), why: t("Its charge is $2e$.", "它的电荷量是 $2e$。") }] : [])],
      solution: t(
        `From $r = \\frac{mv}{qB}$,

$$B = \\frac{mv}{qr} = \\frac{${show(x.mass)} \\times ${show(v)}}{${show(q)} \\times ${show(r)}} = ${qty(B, "T")}.$$

**Check.** $\\frac{mv}{qB} = \\frac{${show(x.mass)} \\times ${show(v)}}{${show(q)} \\times ${show(B)}} = ${show(r)}\\ \\mathrm{m}$. ✓`,
        `由 $r = \\frac{mv}{qB}$，

$$B = \\frac{mv}{qr} = \\frac{${show(x.mass)} \\times ${show(v)}}{${show(q)} \\times ${show(r)}} = ${qty(B, "T")}.$$

**检验。** $\\frac{mv}{qB} = \\frac{${show(x.mass)} \\times ${show(v)}}{${show(q)} \\times ${show(B)}} = ${show(r)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

const periodInAField: KnowledgePointDef = {
  id: "period-of-the-circle",
  title: t("The period T = 2πm/(qB)", "周期 T = 2πm/(qB)"),
  explanation: t(
    `The time for one turn is the circumference over the speed:

$$T = \\frac{2\\pi r}{v} = \\frac{2\\pi m}{qB}.$$

The speed has cancelled: a faster particle moves on a larger circle but takes **the same time** to go round. The period depends only on the particle's $\\frac{q}{m}$ and on the field. The frequency is $f = \\frac{1}{T} = \\frac{qB}{2\\pi m}$, and the time to turn through an angle $\\varphi$ is $t = \\frac{\\varphi}{360°}\\,T$.

> **Watch out.** The period does not depend on the speed or the radius; only $m$, $q$ and $B$ matter.`,
    `转一圈的时间等于周长除以速率：

$$T = \\frac{2\\pi r}{v} = \\frac{2\\pi m}{qB}.$$

速率消掉了：速度大的粒子沿更大的圆运动，但转一圈的时间**相同**。周期只与粒子的 $\\frac{q}{m}$ 和磁场有关。频率 $f = \\frac{1}{T} = \\frac{qB}{2\\pi m}$，转过角度 $\\varphi$ 所用时间 $t = \\frac{\\varphi}{360°}\\,T$。

> **注意。** 周期与速率、半径无关，只取决于 $m$、$q$ 和 $B$。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["T", "f", "part"] as const);
    const x = rng.pick(ions);
    const q = chargeOf(x);
    const B = p(rng.pick(["0.2", "0.5", "0.4", "0.1", "0.8", "1.2"]));
    const Tn = (2 * Math.PI * x.mass.toNumber()) / (q.toNumber() * B.toNumber());
    const T = sci(Tn);
    const who = t(`${cap(x.name.en)}${massNote(x).en}`, `${x.name["zh-CN"]}${massNote(x)["zh-CN"]}`);
    const noPi = sci(x.mass.toNumber() / (q.toNumber() * B.toNumber()));
    if (ask === "T")
      return quantityProblem({
        prompt: t(
          `${who.en} moves round a circle in a uniform field of $${qty(B, "T")}$. What is the period of its motion?`,
          `${who["zh-CN"]}在 $${qty(B, "T")}$ 的匀强磁场中做匀速圆周运动。它运动的周期是多少？`,
        ),
        answer: T,
        unit: "s",
        sigFigs: 3,
        mistakes: [
          { value: noPi, why: t("$T = \\frac{2\\pi m}{qB}$: keep the $2\\pi$.", "$T = \\frac{2\\pi m}{qB}$：不要漏掉 $2\\pi$。") },
        ],
        solution: t(
          `The period does not depend on the speed:

$$T = \\frac{2\\pi m}{qB} = \\frac{2\\pi \\times ${show(x.mass)}}{${show(q)} \\times ${show(B)}} ${approx(T, 3)} ${qty(T, "s", 3)}.$$

**Check.** $\\frac{1}{T}$ is $${show(sci(1 / Tn), 3)}\\ \\mathrm{Hz}$, matching $\\frac{qB}{2\\pi m}$. ✓`,
          `周期与速率无关：

$$T = \\frac{2\\pi m}{qB} = \\frac{2\\pi \\times ${show(x.mass)}}{${show(q)} \\times ${show(B)}} ${approx(T, 3)} ${qty(T, "s", 3)}.$$

**检验。** $\\frac{1}{T}$ 为 $${show(sci(1 / Tn), 3)}\\ \\mathrm{Hz}$，与 $\\frac{qB}{2\\pi m}$ 一致。✓`,
        ),
      });
    if (ask === "f") {
      const f = sci(1 / Tn);
      return quantityProblem({
        prompt: t(
          `${who.en} circles in a uniform field of $${qty(B, "T")}$. How many turns does it make each second?`,
          `${who["zh-CN"]}在 $${qty(B, "T")}$ 的匀强磁场中做圆周运动。它每秒转多少圈（频率）？`,
        ),
        answer: f,
        unit: "Hz",
        sigFigs: 3,
        mistakes: [
          {
            value: sci(1 / noPi.toNumber()),
            why: t("$f = \\frac{qB}{2\\pi m}$: keep the $2\\pi$.", "$f = \\frac{qB}{2\\pi m}$：不要漏掉 $2\\pi$。"),
          },
        ],
        solution: t(
          `The frequency is the reciprocal of the period $T = \\frac{2\\pi m}{qB}$:

$$f = \\frac{qB}{2\\pi m} = \\frac{${show(q)} \\times ${show(B)}}{2\\pi \\times ${show(x.mass)}} ${approx(f, 3)} ${qty(f, "Hz", 3)}.$$

**Check.** One turn then takes $\\frac{1}{f} ${approx(T, 3)} ${show(T, 3)}\\ \\mathrm{s}$, which is $\\frac{2\\pi m}{qB}$. ✓`,
          `频率是周期 $T = \\frac{2\\pi m}{qB}$ 的倒数：

$$f = \\frac{qB}{2\\pi m} = \\frac{${show(q)} \\times ${show(B)}}{2\\pi \\times ${show(x.mass)}} ${approx(f, 3)} ${qty(f, "Hz", 3)}.$$

**检验。** 转一圈用时 $\\frac{1}{f} ${approx(T, 3)} ${show(T, 3)}\\ \\mathrm{s}$，等于 $\\frac{2\\pi m}{qB}$。✓`,
        ),
      });
    }
    const [deg, frac] = rng.pick([
      [180, Q.of(1, 2)],
      [90, Q.of(1, 4)],
      [60, Q.of(1, 6)],
      [120, Q.of(1, 3)],
    ] as const);
    const time = sci(Tn * frac.toNumber());
    return quantityProblem({
      prompt: t(
        `${who.en} moves on a circle in a uniform field of $${qty(B, "T")}$. How long does it take to turn through $${deg}°$?`,
        `${who["zh-CN"]}在 $${qty(B, "T")}$ 的匀强磁场中做圆周运动。它转过 $${deg}°$ 需要多长时间？`,
      ),
      answer: time,
      unit: "s",
      sigFigs: 3,
      mistakes: [
        {
          value: T,
          why: t(
            "It turns through only part of a circle: $t = \\frac{\\varphi}{360°}T$.",
            "只转过一部分圆周：$t = \\frac{\\varphi}{360°}T$。",
          ),
        },
      ],
      solution: t(
        `The period is $T = \\frac{2\\pi m}{qB} ${approx(T, 3)} ${qty(T, "s", 3)}$. Turning through $${deg}°$ is $\\frac{${deg}}{360} = ${show(frac)}$ of a turn, so

$$t = ${show(frac)}\\,T ${approx(time, 3)} ${qty(time, "s", 3)}.$$

**Check.** The time is less than one period, as part of a turn must be. ✓`,
        `周期 $T = \\frac{2\\pi m}{qB} ${approx(T, 3)} ${qty(T, "s", 3)}$。转过 $${deg}°$ 是 $\\frac{${deg}}{360} = ${show(frac)}$ 圈，所以

$$t = ${show(frac)}\\,T ${approx(time, 3)} ${qty(time, "s", 3)}.$$

**检验。** 所用时间小于一个周期，转过部分圆周理应如此。✓`,
      ),
    });
  },
};

/** ScaleCase is a change to a particle's circular motion and the factor by which the radius or the period changes. */
interface ScaleCase {
  readonly q: Text;
  readonly answer: Q;
  readonly why: Text;
  readonly wrong: Q;
  readonly wrongWhy: Text;
}
const scale = (q: [string, string], answer: Q, why: [string, string], wrong: Q, wrongWhy: [string, string]): ScaleCase => ({
  q: t(...q),
  answer,
  why: t(...why),
  wrong,
  wrongWhy: t(...wrongWhy),
});
const scaleCases: readonly ScaleCase[] = [
  scale(
    [
      "A charged particle circling in a uniform field is made to move twice as fast. By what factor does the radius of its circle change?",
      "在匀强磁场中做圆周运动的带电粒子速度变为原来的 2 倍。轨道半径变为原来的几倍？",
    ],
    Q.of(2),
    ["$r = \\frac{mv}{qB}$ is proportional to $v$, so the radius doubles.", "$r = \\frac{mv}{qB}$ 与 $v$ 成正比，半径加倍。"],
    Q.of(4),
    ["The radius is proportional to $v$, not $v^2$.", "半径与 $v$ 成正比，而不是与 $v^2$ 成正比。"],
  ),
  scale(
    [
      "A charged particle circling in a uniform field is made to move twice as fast. By what factor does its period change?",
      "在匀强磁场中做圆周运动的带电粒子速度变为原来的 2 倍。周期变为原来的几倍？",
    ],
    Q.one,
    ["$T = \\frac{2\\pi m}{qB}$ does not involve $v$: the period is unchanged.", "$T = \\frac{2\\pi m}{qB}$ 与 $v$ 无关：周期不变。"],
    Q.of(1, 2),
    ["The circle is larger too, so the time per turn is the same.", "圆也变大了，所以转一圈的时间不变。"],
  ),
  scale(
    [
      "The field a charged particle circles in is made three times as strong, its speed unchanged. By what factor does the radius change?",
      "带电粒子速率不变，所在磁场变为原来的 3 倍。轨道半径变为原来的几倍？",
    ],
    Q.of(1, 3),
    [
      "$r = \\frac{mv}{qB}$ is inversely proportional to $B$, so the radius becomes a third.",
      "$r = \\frac{mv}{qB}$ 与 $B$ 成反比，半径变为三分之一。",
    ],
    Q.of(3),
    ["A stronger field bends the path more tightly.", "磁场越强，轨迹弯得越厉害。"],
  ),
  scale(
    [
      "The field a charged particle circles in is halved. By what factor does its period change?",
      "带电粒子所在的磁场减为原来的一半。周期变为原来的几倍？",
    ],
    Q.of(2),
    [
      "$T = \\frac{2\\pi m}{qB}$ is inversely proportional to $B$, so the period doubles.",
      "$T = \\frac{2\\pi m}{qB}$ 与 $B$ 成反比，周期加倍。",
    ],
    Q.of(1, 2),
    ["A weaker field turns the particle more slowly.", "磁场越弱，粒子转得越慢。"],
  ),
  scale(
    [
      "An alpha particle (mass $4m$, charge $2e$) and a proton (mass $m$, charge $e$) enter the same field at the same speed. What is the ratio of their radii, $r_\\alpha : r_p$?",
      "α 粒子（质量 $4m$，电荷量 $2e$）和质子（质量 $m$，电荷量 $e$）以相同速度射入同一磁场。它们的轨道半径之比 $r_\\alpha : r_p$ 是多少？",
    ],
    Q.of(2),
    [
      "$r = \\frac{mv}{qB}$ is proportional to $\\frac{m}{q}$: $\\frac{4m/2e}{m/e} = 2$.",
      "$r = \\frac{mv}{qB}$ 与 $\\frac{m}{q}$ 成正比：$\\frac{4m/2e}{m/e} = 2$。",
    ],
    Q.of(4),
    ["The alpha particle's charge is twice the proton's as well.", "α 粒子的电荷量也是质子的 2 倍。"],
  ),
  scale(
    [
      "An alpha particle (mass $4m$, charge $2e$) and a proton (mass $m$, charge $e$) circle in the same field. What is the ratio of their periods, $T_\\alpha : T_p$?",
      "α 粒子（质量 $4m$，电荷量 $2e$）和质子（质量 $m$，电荷量 $e$）在同一磁场中做圆周运动。它们的周期之比 $T_\\alpha : T_p$ 是多少？",
    ],
    Q.of(2),
    [
      "$T = \\frac{2\\pi m}{qB}$ is proportional to $\\frac{m}{q}$: $\\frac{4m/2e}{m/e} = 2$.",
      "$T = \\frac{2\\pi m}{qB}$ 与 $\\frac{m}{q}$ 成正比：$\\frac{4m/2e}{m/e} = 2$。",
    ],
    Q.of(4),
    ["The alpha particle's charge is twice the proton's as well.", "α 粒子的电荷量也是质子的 2 倍。"],
  ),
  scale(
    [
      "A deuteron (mass $2m$, charge $e$) and a proton (mass $m$, charge $e$) enter the same field at the same speed. What is the ratio of their radii, $r_d : r_p$?",
      "氘核（质量 $2m$，电荷量 $e$）和质子（质量 $m$，电荷量 $e$）以相同速度射入同一磁场。轨道半径之比 $r_d : r_p$ 是多少？",
    ],
    Q.of(2),
    [
      "With equal charges and speeds, $r = \\frac{mv}{qB}$ is proportional to the mass.",
      "电荷量和速度相同时，$r = \\frac{mv}{qB}$ 与质量成正比。",
    ],
    Q.of(1, 2),
    ["The heavier particle moves on the larger circle.", "质量大的粒子轨道半径大。"],
  ),
  scale(
    [
      "An alpha particle (mass $4m$, charge $2e$) and a proton (mass $m$, charge $e$) enter the same field with the same kinetic energy. What is the ratio of their radii, $r_\\alpha : r_p$?",
      "α 粒子（质量 $4m$，电荷量 $2e$）和质子（质量 $m$，电荷量 $e$）以相同动能射入同一磁场。轨道半径之比 $r_\\alpha : r_p$ 是多少？",
    ],
    Q.one,
    [
      "With momentum $mv = \\sqrt{2mE_k}$, $r = \\frac{\\sqrt{2mE_k}}{qB}$ is proportional to $\\frac{\\sqrt{m}}{q}$: $\\frac{\\sqrt{4}/2}{1} = 1$.",
      "动量 $mv = \\sqrt{2mE_k}$，$r = \\frac{\\sqrt{2mE_k}}{qB}$ 与 $\\frac{\\sqrt{m}}{q}$ 成正比：$\\frac{\\sqrt{4}/2}{1} = 1$。",
    ],
    Q.of(2),
    ["With equal kinetic energies the speeds differ: use $mv = \\sqrt{2mE_k}$.", "动能相同时速度不同：用 $mv = \\sqrt{2mE_k}$。"],
  ),
  scale(
    [
      "An alpha particle (charge $2e$) and a proton (charge $e$) enter the same field with the same momentum. What is the ratio of their radii, $r_\\alpha : r_p$?",
      "α 粒子（电荷量 $2e$）和质子（电荷量 $e$）以相同动量射入同一磁场。轨道半径之比 $r_\\alpha : r_p$ 是多少？",
    ],
    Q.of(1, 2),
    [
      "$r = \\frac{mv}{qB}$, and $mv$ is the same, so $r$ is inversely proportional to $q$.",
      "$r = \\frac{mv}{qB}$，$mv$ 相同，所以 $r$ 与 $q$ 成反比。",
    ],
    Q.of(2),
    ["Equal momenta leave only the charge to compare, and the larger charge bends more.", "动量相同，只需比较电荷量，电荷量大的弯得厉害。"],
  ),
  scale(
    [
      "A charged particle's kinetic energy is made four times as large in the same field. By what factor does the radius change?",
      "带电粒子在同一磁场中的动能变为原来的 4 倍。轨道半径变为原来的几倍？",
    ],
    Q.of(2),
    [
      "Four times the kinetic energy is twice the speed, and $r$ is proportional to $v$.",
      "动能变为 4 倍，速度变为 2 倍，而 $r$ 与 $v$ 成正比。",
    ],
    Q.of(4),
    ["The kinetic energy goes as $v^2$, so the speed only doubles.", "动能与 $v^2$ 成正比，速度只变为 2 倍。"],
  ),
];

const scalingInAField: KnowledgePointDef = {
  id: "how-radius-and-period-change",
  title: t("Comparing radii and periods", "比较半径和周期"),
  explanation: t(
    `Comparisons need only proportions:

- $r = \\frac{mv}{qB}$: proportional to the speed and to $\\frac{m}{q}$, inversely proportional to $B$.
- $T = \\frac{2\\pi m}{qB}$: proportional to $\\frac{m}{q}$, inversely proportional to $B$, **independent of the speed**.

Particles are often compared at the same speed, the same momentum $p = mv$, or the same kinetic energy, using $mv = \\sqrt{2mE_k}$, so that $r = \\frac{\\sqrt{2mE_k}}{qB}$. A proton has mass $m$ and charge $e$; a deuteron $2m$ and $e$; an alpha particle $4m$ and $2e$.

> **Watch out.** Read what is kept equal; at the same kinetic energy a heavier particle is slower.`,
    `比较时只需用比例：

- $r = \\frac{mv}{qB}$：与速率和 $\\frac{m}{q}$ 成正比，与 $B$ 成反比。
- $T = \\frac{2\\pi m}{qB}$：与 $\\frac{m}{q}$ 成正比，与 $B$ 成反比，**与速率无关**。

常比较速度相同、动量 $p = mv$ 相同或动能相同的粒子；动能相同时用 $mv = \\sqrt{2mE_k}$，即 $r = \\frac{\\sqrt{2mE_k}}{qB}$。质子质量 $m$、电荷量 $e$；氘核 $2m$、$e$；α 粒子 $4m$、$2e$。

> **注意。** 看清哪个量相同；动能相同时，质量大的粒子速度小。`,
  ),
  generate(rng) {
    const c = rng.cycle(scaleCases);
    return quantityProblem({
      prompt: c.q,
      answer: c.answer,
      unit: "",
      mistakes: [{ value: c.wrong, why: c.wrongWhy }],
      solution: t(
        `${c.why.en}

So the factor is $${show(c.answer)}$.

**Check.** A larger $\\frac{m}{q}$ or speed gives a larger circle, a stronger field a smaller one, and the period ignores the speed; the answer agrees. ✓`,
        `${c.why["zh-CN"]}

所以倍数（比值）为 $${show(c.answer)}$。

**检验。** $\\frac{m}{q}$ 或速率越大，圆越大；磁场越强，圆越小；周期与速率无关。答案与此相符。✓`,
      ),
    });
  },
};

/** circularMotionInAField teaches the circular motion of charged particles in a uniform magnetic field. */
export const circularMotionInAField: TopicDef = {
  id: "circular-motion-in-a-magnetic-field",
  title: t("Circular Motion in a Magnetic Field", "带电粒子在匀强磁场中的圆周运动"),
  summary: t(
    "Find the radius r = mv/(qB) and the period T = 2πm/(qB) of a charged particle in a uniform field, and compare them for different particles.",
    "计算带电粒子在匀强磁场中的轨道半径 r = mv/(qB) 和周期 T = 2πm/(qB)，比较不同粒子的运动。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lorentz-force", "centripetal-force"],
  encompasses: [
    { topic: "lorentz-force", weight: 0.3 },
    { topic: "centripetal-force", weight: 0.2 },
  ],
  intro: t(
    `Fire a charged particle across a uniform magnetic field and the Lorentz force, always at right angles to its motion, bends it round into a **circle**.

The size of the circle tells us the particle's momentum, and the time round it tells us its charge-to-mass ratio. Physicists have read particles' identities from these circles for a century.

In this lesson we find the radius and period, and see what changes them.`,
    `让带电粒子垂直射入匀强磁场，总与运动方向垂直的洛伦兹力使它弯成一个**圆**。

圆的大小反映粒子的动量，转一圈的时间反映它的比荷。一百年来，物理学家一直根据这些圆辨认粒子。

这节课学习计算轨道半径和周期，并分析哪些因素会改变它们。`,
  ),
  knowledgePoints: [radiusInAField, periodInAField, scalingInAField],
};

// ---------------------------------------------------------------- particles in a bounded field

const signText = (positive: boolean) => (positive ? t("positively charged", "带正电的") : t("negatively charged", "带负电的"));

const boundaryCases: readonly (readonly [30 | 45 | 60 | 90, "angle" | "time" | "chord"])[] = [
  [30, "angle"],
  [60, "time"],
  [45, "chord"],
  [90, "angle"],
  [45, "time"],
  [30, "chord"],
  [60, "angle"],
  [90, "time"],
  [60, "chord"],
  [45, "angle"],
  [30, "time"],
  [90, "chord"],
];

const straightBoundary: KnowledgePointDef = {
  id: "leaving-a-straight-boundary",
  title: t("Entering across a straight boundary", "从直线边界射入"),
  explanation: t(
    `A field often fills only a region. Inside it the particle moves on an arc of its circle; outside it goes straight. To solve such problems, **find the centre**: it lies on the line through the entry point at right angles to the velocity, a distance $r$ away, on the side the force points to.

For a straight boundary the path is symmetric: a particle entering at an angle $\\alpha$ to the boundary **leaves at the same angle**. If it turns towards the boundary it turns through $2\\alpha$; if away, through $360° - 2\\alpha$. Entering at right angles, it makes a half circle either way. The distance between the entry and exit points is the chord $2r\\sin\\alpha$, and the time in the field is

$$t = \\frac{\\varphi}{360°}\\,T,$$

with $\\varphi$ the angle turned, which equals the angle the velocity has turned.

> **Watch out.** The sign of the charge decides which way it turns, and so whether the arc is short ($2\\alpha$) or long ($360° - 2\\alpha$).`,
    `磁场常常只分布在一定区域内。粒子在磁场内沿圆弧运动，离开后做匀速直线运动。解这类问题的关键是**找圆心**：圆心在过入射点、与速度垂直的直线上，距入射点 $r$，位于受力方向一侧。

对于直线边界，轨迹是对称的：粒子以与边界成 $\\alpha$ 角射入，**出射时与边界的夹角也是 $\\alpha$**。若粒子向边界一侧偏转，转过的圆心角为 $2\\alpha$；若背离边界偏转，则为 $360° - 2\\alpha$。垂直边界射入时，无论向哪边偏，都转过半个圆。入射点与出射点之间的距离是弦长 $2r\\sin\\alpha$，在磁场中运动的时间

$$t = \\frac{\\varphi}{360°}\\,T,$$

其中 $\\varphi$ 是转过的圆心角，等于速度方向转过的角度。

> **注意。** 电荷的正负决定偏转方向，从而决定走的是短弧（$2\\alpha$）还是长弧（$360° - 2\\alpha$）。`,
  ),
  generate(rng) {
    const [alpha, ask] = rng.cycle(boundaryCases);
    const positive = rng.pick([true, false]);
    const field = rng.pick(["in", "out"] as const);
    const sense = turnSense(positive, field);
    const turned = alpha === 90 ? 180 : sense > 0 ? 2 * alpha : 360 - 2 * alpha;
    const towards = alpha !== 90 && sense > 0;
    const figure = {
      svg: boundedPath({
        region: { kind: "half" },
        field,
        positive,
        radius: 1,
        angle: 90 - alpha,
        labels: { v: "v", angle: `${alpha}°` },
      }),
      alt: t(
        `A ${signText(positive).en} particle crossing a straight boundary at ${alpha}° into a field ${dirText[field].en}, its arc and its exit.`,
        `${signText(positive)["zh-CN"]}粒子以与边界成 ${alpha}° 角射入${dirText[field]["zh-CN"]}的磁场，及其轨迹和出射方向。`,
      ),
    };
    const setup = t(
      `A ${signText(positive).en} particle crosses a straight boundary into a uniform field ${dirText[field].en} that fills the region to its right, its velocity at $${alpha}°$ to the boundary, as shown.`,
      `${signText(positive)["zh-CN"]}粒子越过直线边界，射入边界右侧${dirText[field]["zh-CN"]}的匀强磁场，速度与边界成 $${alpha}°$ 角，如图所示。`,
    );
    const turnStep = t(
      alpha === 90
        ? "It enters at right angles to the boundary, so its centre lies on the boundary and it makes a half circle: it turns through $180°$."
        : `The force turns it ${towards ? "back towards" : "away from"} the boundary, so it leaves at $${alpha}°$ to the boundary having turned through ${towards ? `$2 \\times ${alpha}° = ${turned}°$` : `$360° - 2 \\times ${alpha}° = ${turned}°$`}.`,
      alpha === 90
        ? "垂直边界射入，圆心在边界上，粒子走半个圆，转过 $180°$。"
        : `受力使它${towards ? "向边界一侧" : "背离边界"}偏转，出射时与边界仍成 $${alpha}°$ 角，转过的圆心角为${towards ? `$2 \\times ${alpha}° = ${turned}°$` : `$360° - 2 \\times ${alpha}° = ${turned}°$`}。`,
    );
    const wrongAngle = alpha === 90 ? 90 : 360 - turned;
    if (ask === "angle")
      return {
        ...quantityProblem({
          prompt: t(
            `${setup.en} Through what angle does it turn before leaving the field?`,
            `${setup["zh-CN"]}粒子离开磁场前转过的圆心角是多少？`,
          ),
          answer: Q.of(turned),
          unit: "°",
          mistakes: [
            {
              value: Q.of(wrongAngle),
              why: t(
                "Check which way the charge turns: towards the boundary or away from it.",
                "看清电荷向哪边偏转：向着边界还是背离边界。",
              ),
            },
            {
              value: Q.of(alpha),
              why: t(
                "The velocity turns through twice the angle with the boundary, or its complement to 360°.",
                "速度转过的角度是与边界夹角的 2 倍，或 360° 减去它。",
              ),
            },
          ],
          solution: t(
            `${turnStep.en}

So it turns through $${turned}°$.

**Check.** Entering and leaving at the same angle to the boundary, the turns ${alpha === 90 ? "$180°$ each way agree" : `$${turned}°$ and $${360 - turned}°$ add up to a full circle, one for each sign of charge`}. ✓`,
            `${turnStep["zh-CN"]}

所以转过 $${turned}°$。

**检验。** 出射角与入射角相等，${alpha === 90 ? "向两边偏转都是 $180°$" : `正、负电荷分别转过 $${turned}°$ 和 $${360 - turned}°$，合起来正好一个圆周`}。✓`,
          ),
        }),
        figure,
      };
    if (ask === "time") {
      const T = p(rng.pick(["3.6", "7.2", "1.8", "2.4"])).mul(ten(rng.pick([-6, -7])));
      const time = T.mul(Q.of(turned, 360));
      return {
        ...quantityProblem({
          prompt: t(
            `${setup.en} The period of its circular motion is $${qty(T, "s")}$. How long does it spend in the field?`,
            `${setup["zh-CN"]}它做圆周运动的周期为 $${qty(T, "s")}$。它在磁场中运动多长时间？`,
          ),
          answer: time,
          unit: "s",
          mistakes: [
            ...(alpha !== 90
              ? [
                  {
                    value: T.mul(Q.of(360 - turned, 360)),
                    why: t("Check which way the charge turns, and so which arc it follows.", "看清电荷的偏转方向，从而确定走的是哪段弧。"),
                  },
                ]
              : []),
            { value: T, why: t("It covers only an arc, not a whole circle.", "它只走过一段圆弧，而不是整个圆周。") },
          ],
          solution: t(
            `${turnStep.en}

The time in the field is $t = \\frac{${turned}°}{360°}\\,T = \\frac{${turned}}{360} \\times ${show(T)} = ${qty(time, "s")}$.

**Check.** The time is ${turned > 180 ? "more" : turned < 180 ? "less" : "exactly"} ${turned === 180 ? "" : "than "}half the period, as an arc of $${turned}°$ needs. ✓`,
            `${turnStep["zh-CN"]}

在磁场中的时间 $t = \\frac{${turned}°}{360°}\\,T = \\frac{${turned}}{360} \\times ${show(T)} = ${qty(time, "s")}$。

**检验。** 时间${turned > 180 ? "大于" : turned < 180 ? "小于" : "恰好等于"}半个周期，与 $${turned}°$ 的圆弧相符。✓`,
          ),
        }),
        figure,
      };
    }
    const rcm = p(rng.pick(["10", "5", "12", "8", "20"]));
    const sinA = alpha === 30 ? 0.5 : alpha === 90 ? 1 : Math.sin((alpha * Math.PI) / 180);
    const chord = alpha === 30 ? rcm : alpha === 90 ? rcm.mul(Q.of(2)) : sci(2 * rcm.toNumber() * sinA);
    const exact = alpha === 30 || alpha === 90;
    return {
      ...quantityProblem({
        prompt: t(
          `${setup.en} The radius of its circle is $${show(rcm)}\\ \\mathrm{cm}$. How far from the entry point does it leave the field?`,
          `${setup["zh-CN"]}它做圆周运动的半径为 $${show(rcm)}\\ \\mathrm{cm}$。出射点离入射点多远？`,
        ),
        answer: chord,
        unit: "cm",
        ...(!exact && { sigFigs: 3 }),
        mistakes: [
          ...(alpha !== 30
            ? [
                {
                  value: rcm,
                  why: t("The distance is the chord $2r\\sin\\alpha$, not the radius.", "距离是弦长 $2r\\sin\\alpha$，不是半径。"),
                },
              ]
            : []),
          ...(alpha !== 90
            ? [{ value: rcm.mul(Q.of(2)), why: t("Only a half circle gives a chord of $2r$.", "只有半个圆的弦长才是 $2r$。") }]
            : []),
        ],
        solution: t(
          `The entry and exit points both lie on the boundary and on the circle, and the chord joining them makes the angle $${alpha}°$ with the velocity at each end. Its length is $2r\\sin\\alpha$, whichever way the charge turns:

$$d = 2r\\sin ${alpha}° = 2 \\times ${show(rcm)} \\times ${alpha === 30 ? "0.5" : alpha === 90 ? "1" : `\\sin ${alpha}°`} ${exact ? "=" : approx(chord, 3)} ${show(chord, 3)}\\ \\mathrm{cm}.$$

**Check.** The chord is no longer than the diameter, $${show(rcm.mul(Q.of(2)))}\\ \\mathrm{cm}$. ✓`,
          `入射点和出射点都在边界上，也都在圆上，连接它们的弦在两端都与速度成 $${alpha}°$ 角。无论电荷向哪边偏转，弦长都是 $2r\\sin\\alpha$：

$$d = 2r\\sin ${alpha}° = 2 \\times ${show(rcm)} \\times ${alpha === 30 ? "0.5" : alpha === 90 ? "1" : `\\sin ${alpha}°`} ${exact ? "=" : approx(chord, 3)} ${show(chord, 3)}\\ \\mathrm{cm}.$$

**检验。** 弦长不超过直径 $${show(rcm.mul(Q.of(2)))}\\ \\mathrm{cm}$。✓`,
        ),
      }),
      figure,
    };
  },
};

const stripCases: readonly (readonly [number, number, number, "angle" | "time" | "speed"])[] = [
  [20, 10, 30, "angle"],
  [10, 6, 37, "time"],
  [25, 20, 53, "speed"],
  [5, 8, 180, "angle"],
  [30, 15, 30, "time"],
  [15, 12, 53, "angle"],
  [50, 30, 37, "speed"],
  [6, 10, 180, "time"],
  [40, 24, 37, "angle"],
  [20, 16, 53, "time"],
  [12, 6, 30, "speed"],
];

const crossingAStrip: KnowledgePointDef = {
  id: "crossing-a-strip",
  title: t("Crossing a strip of field", "穿过条形磁场区域"),
  explanation: t(
    `A field may fill a strip of width $d$ between two parallel boundaries. Let a particle enter at right angles to the first boundary, so the centre of its circle lies **on** that boundary.

- If $r > d$, it crosses the strip, turning through $\\varphi$ with $\\sin\\varphi = \\frac{d}{r}$: the radius to the exit point makes the angle $\\varphi$ with the first boundary.
- If $r < d$, it cannot reach the far side: it makes a half circle and comes back out through the first boundary, having turned $180°$.

The **smallest speed that gets across** gives $r = d$, so $v_{\\min} = \\frac{qBd}{m}$. We use $\\sin 37° = 0.6$ and $\\sin 53° = 0.8$.

> **Watch out.** Check $r$ against $d$ first: a slow particle never reaches the far boundary.`,
    `磁场可能分布在宽为 $d$ 的两条平行边界之间。设粒子垂直于第一条边界射入，则轨迹圆心**在**这条边界上。

- 若 $r > d$，粒子穿过磁场，转过的角度 $\\varphi$ 满足 $\\sin\\varphi = \\frac{d}{r}$：出射点的半径与第一条边界成 $\\varphi$ 角。
- 若 $r < d$，粒子到不了另一侧，走半个圆后从第一条边界返回，转过 $180°$。

**恰好能穿过**的最小速度对应 $r = d$，即 $v_{\\min} = \\frac{qBd}{m}$。取 $\\sin 37° = 0.6$，$\\sin 53° = 0.8$。

> **注意。** 先比较 $r$ 与 $d$：速度小的粒子到不了另一侧边界。`,
  ),
  generate(rng) {
    const [rcm, dcm, phi, ask] = rng.cycle(stripCases);
    const positive = rng.pick([true, false]);
    const field = rng.pick(["in", "out"] as const);
    const figure = {
      svg: boundedPath({
        region: { kind: "strip", width: dcm },
        field,
        positive,
        radius: ask === "speed" ? dcm * 1.6 : rcm,
        angle: 0,
        centre: ask !== "speed",
        labels: { v: "v", width: "d" },
      }),
      alt: t(
        `A ${signText(positive).en} particle entering a strip of field ${dirText[field].en} of width d at right angles to its boundary.`,
        `${signText(positive)["zh-CN"]}粒子垂直边界射入宽为 d、${dirText[field]["zh-CN"]}的条形磁场区域。`,
      ),
    };
    const setup = t(
      `A ${signText(positive).en} particle enters a strip of uniform field ${dirText[field].en}, at right angles to its boundary, as shown.`,
      `${signText(positive)["zh-CN"]}粒子垂直边界射入${dirText[field]["zh-CN"]}的条形匀强磁场区域，如图所示。`,
    );
    const sizes = t(
      ` The strip is $d = ${dcm}\\ \\mathrm{cm}$ wide and the particle's circle has radius $r = ${rcm}\\ \\mathrm{cm}$.`,
      `磁场宽 $d = ${dcm}\\ \\mathrm{cm}$，粒子轨道半径 $r = ${rcm}\\ \\mathrm{cm}$。`,
    );
    const turnStep =
      phi === 180
        ? t(
            `Here $r = ${rcm}\\ \\mathrm{cm} < d = ${dcm}\\ \\mathrm{cm}$, so the particle cannot reach the far boundary: it makes a half circle and leaves through the boundary it entered by, turning through $180°$.`,
            `这里 $r = ${rcm}\\ \\mathrm{cm} < d = ${dcm}\\ \\mathrm{cm}$，粒子到不了另一侧边界，走半个圆后从入射边界离开，转过 $180°$。`,
          )
        : t(
            `Here $r > d$, so it crosses. The centre lies on the first boundary, and $\\sin\\varphi = \\frac{d}{r} = \\frac{${dcm}}{${rcm}} = ${show(Q.of(dcm, rcm))}$, so $\\varphi = ${phi}°$.`,
            `这里 $r > d$，粒子能穿过。圆心在第一条边界上，$\\sin\\varphi = \\frac{d}{r} = \\frac{${dcm}}{${rcm}} = ${show(Q.of(dcm, rcm))}$，所以 $\\varphi = ${phi}°$。`,
          );
    if (ask === "angle")
      return {
        ...quantityProblem({
          prompt: t(
            `${setup.en}${sizes.en} Through what angle does it turn in the field?`,
            `${setup["zh-CN"]}${sizes["zh-CN"]}粒子在磁场中转过的角度是多少？`,
          ),
          answer: Q.of(phi),
          unit: "°",
          mistakes: [
            ...(phi !== 180
              ? [
                  {
                    value: Q.of(90 - phi),
                    why: t(
                      "$\\sin\\varphi = \\frac{d}{r}$, with $\\varphi$ the angle turned.",
                      "$\\sin\\varphi = \\frac{d}{r}$，$\\varphi$ 是转过的角度。",
                    ),
                  },
                ]
              : []),
            ...(phi === 180
              ? [{ value: Q.of(90), why: t("With $r < d$ it never reaches the far side.", "$r < d$ 时粒子到不了另一侧。") }]
              : []),
          ],
          solution: t(
            `${turnStep.en}

So it turns through $${phi}°$.

**Check.** ${phi === 180 ? "A circle of diameter $2r$ starting on the boundary comes straight back to it." : `With $\\varphi = ${phi}°$, $r\\sin\\varphi = ${rcm} \\times ${show(Q.of(dcm, rcm))} = ${dcm}\\ \\mathrm{cm} = d$.`} ✓`,
            `${turnStep["zh-CN"]}

所以转过 $${phi}°$。

**检验。** ${phi === 180 ? "从边界出发的圆又回到这条边界上。" : `$\\varphi = ${phi}°$ 时，$r\\sin\\varphi = ${rcm} \\times ${show(Q.of(dcm, rcm))} = ${dcm}\\ \\mathrm{cm} = d$。`}✓`,
          ),
        }),
        figure,
      };
    if (ask === "time") {
      const T = p(rng.pick(["3.6", "7.2", "1.8", "2.4"])).mul(ten(-6));
      const time = T.mul(Q.of(phi, 360));
      return {
        ...quantityProblem({
          prompt: t(
            `${setup.en}${sizes.en} The period of its circular motion is $${qty(T, "s")}$. How long does it spend in the field?`,
            `${setup["zh-CN"]}${sizes["zh-CN"]}它做圆周运动的周期为 $${qty(T, "s")}$。它在磁场中运动多长时间？`,
          ),
          answer: time,
          unit: "s",
          sigFigs: 3,
          mistakes: [
            {
              value: T,
              why: t("It covers only an arc: $t = \\frac{\\varphi}{360°}T$.", "它只走过一段圆弧：$t = \\frac{\\varphi}{360°}T$。"),
            },
          ],
          solution: t(
            `${turnStep.en}

So $t = \\frac{${phi}°}{360°}\\,T = \\frac{${phi}}{360} \\times ${show(T)} ${approx(time, 3)} ${qty(time, "s", 3)}$.

**Check.** The time is a fraction $\\frac{${phi}}{360}$ of a period, less than a whole one. ✓`,
            `${turnStep["zh-CN"]}

所以 $t = \\frac{${phi}°}{360°}\\,T = \\frac{${phi}}{360} \\times ${show(T)} ${approx(time, 3)} ${qty(time, "s", 3)}$。

**检验。** 时间是周期的 $\\frac{${phi}}{360}$，不到一个周期。✓`,
          ),
        }),
        figure,
      };
    }
    const x = rng.pick(ions);
    const q = chargeOf(x);
    const B = p(rng.pick(["0.2", "0.5", "0.1", "0.4"]));
    const d = Q.of(dcm).mul(cm);
    const v = q.mul(B).mul(d).div(x.mass);
    return {
      ...quantityProblem({
        prompt: t(
          `${setup.en} The particle is ${x.name.en}${massNote(x).en}, the field is $${qty(B, "T")}$ and the strip is $${dcm}\\ \\mathrm{cm}$ wide. What is the smallest speed with which it gets across the strip?`,
          `${setup["zh-CN"]}粒子是${x.name["zh-CN"]}${massNote(x)["zh-CN"]}，磁感应强度为 $${qty(B, "T")}$，磁场宽 $${dcm}\\ \\mathrm{cm}$。粒子至少以多大速度射入才能穿过磁场？`,
        ),
        answer: v,
        unit: "m/s",
        mistakes: [
          { value: v.div(Q.of(2)), why: t("Just getting across needs $r = d$, not $2r = d$.", "恰好穿过对应 $r = d$，而不是 $2r = d$。") },
          { value: q.mul(B).mul(Q.of(dcm)).div(x.mass), why: t("Put the width in metres.", "宽度要用米。") },
        ],
        solution: t(
          `With the centre on the first boundary, the particle just reaches the far one when its radius equals the width: $r = d = ${show(d)}\\ \\mathrm{m}$. From $r = \\frac{mv}{qB}$,

$$v_{\\min} = \\frac{qBd}{m} = \\frac{${show(q)} \\times ${show(B)} \\times ${show(d)}}{${show(x.mass)}} = ${qty(v, "m/s")}.$$

**Check.** $\\frac{mv}{qB} = ${show(d)}\\ \\mathrm{m}$, just the width; any slower and it turns back. ✓`,
          `圆心在第一条边界上，半径等于磁场宽度时粒子恰好到达另一侧边界：$r = d = ${show(d)}\\ \\mathrm{m}$。由 $r = \\frac{mv}{qB}$，

$$v_{\\min} = \\frac{qBd}{m} = \\frac{${show(q)} \\times ${show(B)} \\times ${show(d)}}{${show(x.mass)}} = ${qty(v, "m/s")}.$$

**检验。** $\\frac{mv}{qB} = ${show(d)}\\ \\mathrm{m}$，恰好等于宽度；速度再小就会返回。✓`,
        ),
      }),
      figure,
    };
  },
};

/** CircleCase is a particle aimed at the centre of a circular field: the angle turned and its radius over the field's. */
const circleCases: readonly (readonly [90 | 60 | 120, "angle" | "radius" | "time"])[] = [
  [90, "angle"],
  [60, "radius"],
  [120, "time"],
  [60, "angle"],
  [90, "radius"],
  [60, "time"],
  [120, "angle"],
  [120, "radius"],
  [90, "time"],
];
/** circleRatio is r/R for a particle aimed at the centre that turns through φ: tan(φ/2) = R/r. */
const circleRatio = {
  90: { k: 1, en: "r = R", zh: "r = R" },
  60: { k: Math.sqrt(3), en: "r = \\sqrt{3}\\,R", zh: "r = \\sqrt{3}\\,R" },
  120: { k: 1 / Math.sqrt(3), en: "r = \\frac{R}{\\sqrt{3}}", zh: "r = \\frac{R}{\\sqrt{3}}" },
} as const;

const circularRegion: KnowledgePointDef = {
  id: "aimed-at-a-circular-field",
  title: t("Aimed at the centre of a circular field", "对准圆形磁场的圆心射入"),
  explanation: t(
    `Let a field fill a circle of radius $R$, and a particle enter **aimed at its centre**. By symmetry it **leaves along a radius**, as if coming straight from the centre. Join the centre of the field, the centre of the particle's circle and the entry point: a right angle at the entry point gives

$$\\tan\\frac{\\varphi}{2} = \\frac{R}{r},$$

where $\\varphi$ is the angle turned and $r$ the particle's radius. So $r = R$ gives $\\varphi = 90°$; $r = \\sqrt{3}\\,R$ gives $60°$; $r = \\frac{R}{\\sqrt{3}}$ gives $120°$. A faster particle, with a larger $r$, is turned **less** and spends less time in the field.

> **Watch out.** In $\\tan\\frac{\\varphi}{2} = \\frac{R}{r}$ the field's radius is on top: the larger the particle's circle, the smaller the turn.`,
    `设磁场分布在半径为 $R$ 的圆形区域内，粒子**对准圆心**射入。由对称性，粒子**沿半径方向射出**，好像从圆心直接射出来一样。连接磁场圆心、轨迹圆心和入射点，入射点处是直角，得

$$\\tan\\frac{\\varphi}{2} = \\frac{R}{r},$$

$\\varphi$ 是偏转角，$r$ 是轨道半径。所以 $r = R$ 时 $\\varphi = 90°$；$r = \\sqrt{3}\\,R$ 时 $60°$；$r = \\frac{R}{\\sqrt{3}}$ 时 $120°$。速度大的粒子 $r$ 大，偏转角**小**，在磁场中的时间也短。

> **注意。** $\\tan\\frac{\\varphi}{2} = \\frac{R}{r}$ 中磁场半径在分子上：轨道圆越大，偏转越小。`,
  ),
  generate(rng) {
    const [phi, ask] = rng.cycle(circleCases);
    const ratio = circleRatio[phi];
    const positive = rng.pick([true, false]);
    const field = rng.pick(["in", "out"] as const);
    const figure = {
      svg: boundedPath({
        region: { kind: "circle", radius: 1 },
        field,
        positive,
        radius: ratio.k,
        angle: 0,
        centre: true,
        labels: { v: "v" },
      }),
      alt: t(
        `A ${signText(positive).en} particle aimed at the centre of a circular field ${dirText[field].en}, its arc, and the radii to its entry and exit.`,
        `${signText(positive)["zh-CN"]}粒子对准${dirText[field]["zh-CN"]}的圆形磁场圆心射入，及其轨迹和到入射点、出射点的半径。`,
      ),
    };
    const setup = t(
      `A ${signText(positive).en} particle is aimed at the centre of a circular region of uniform field ${dirText[field].en}, as shown.`,
      `${signText(positive)["zh-CN"]}粒子对准${dirText[field]["zh-CN"]}的圆形匀强磁场区域的圆心射入，如图所示。`,
    );
    const tanText = phi === 90 ? "1" : phi === 60 ? "\\frac{1}{\\sqrt{3}}" : "\\sqrt{3}";
    if (ask === "angle")
      return {
        ...quantityProblem({
          prompt: t(
            `${setup.en} The radius of its circle is $${ratio.en}$, where $R$ is the radius of the field. Through what angle is it turned?`,
            `${setup["zh-CN"]}粒子轨道半径 $${ratio.zh}$，$R$ 为磁场区域半径。粒子的偏转角是多少？`,
          ),
          answer: Q.of(phi),
          unit: "°",
          mistakes: [
            ...(phi !== 90
              ? [
                  {
                    value: Q.of(180 - phi),
                    why: t(
                      "$\\tan\\frac{\\varphi}{2} = \\frac{R}{r}$, with $R$ on top.",
                      "$\\tan\\frac{\\varphi}{2} = \\frac{R}{r}$，$R$ 在分子上。",
                    ),
                  },
                ]
              : []),
            { value: Q.of(phi / 2), why: t("The formula gives half the angle turned.", "公式给出的是偏转角的一半。") },
          ],
          solution: t(
            `Aimed at the centre, it leaves along a radius, and $\\tan\\frac{\\varphi}{2} = \\frac{R}{r} = ${tanText}$, so $\\frac{\\varphi}{2} = ${phi / 2}°$.

So it turns through $\\varphi = ${phi}°$.

**Check.** ${phi === 90 ? "With $r = R$ the two radii and the two circles' centres form a square, a quarter turn." : phi === 60 ? "A circle larger than the field turns the particle less than $90°$." : "A circle smaller than the field turns the particle more than $90°$."} ✓`,
            `对准圆心射入则沿半径射出，$\\tan\\frac{\\varphi}{2} = \\frac{R}{r} = ${tanText}$，所以 $\\frac{\\varphi}{2} = ${phi / 2}°$。

所以偏转角 $\\varphi = ${phi}°$。

**检验。** ${phi === 90 ? "$r = R$ 时两个半径与两圆心构成正方形，正好转过四分之一圈。" : phi === 60 ? "轨道圆比磁场圆大，偏转角小于 $90°$。" : "轨道圆比磁场圆小，偏转角大于 $90°$。"}✓`,
          ),
        }),
        figure,
      };
    if (ask === "radius") {
      const Rcm = rng.pick([10, 6, 12, 15, 9]);
      const r = sci(Rcm * ratio.k);
      return {
        ...quantityProblem({
          prompt: t(
            `${setup.en} The field's radius is $R = ${Rcm}\\ \\mathrm{cm}$, and the particle leaves having turned through $${phi}°$. What is the radius of its circle?`,
            `${setup["zh-CN"]}磁场区域半径 $R = ${Rcm}\\ \\mathrm{cm}$，粒子射出时偏转了 $${phi}°$。粒子的轨道半径是多少？`,
          ),
          answer: r,
          unit: "cm",
          ...(phi !== 90 && { sigFigs: 3 }),
          mistakes: [
            ...(phi !== 90
              ? [
                  {
                    value: sci(Rcm / ratio.k),
                    why: t(
                      "$\\tan\\frac{\\varphi}{2} = \\frac{R}{r}$, so $r = \\frac{R}{\\tan(\\varphi/2)}$.",
                      "$\\tan\\frac{\\varphi}{2} = \\frac{R}{r}$，所以 $r = \\frac{R}{\\tan(\\varphi/2)}$。",
                    ),
                  },
                ]
              : []),
            ...(phi === 90
              ? [
                  {
                    value: Q.of(Rcm * 2),
                    why: t("For a quarter turn the particle's radius equals the field's.", "转过四分之一圈时，轨道半径等于磁场半径。"),
                  },
                ]
              : []),
          ],
          solution: t(
            `Aimed at the centre, it leaves along a radius, with $\\tan\\frac{\\varphi}{2} = \\frac{R}{r}$ and $\\frac{\\varphi}{2} = ${phi / 2}°$, so

$$r = \\frac{R}{\\tan ${phi / 2}°} = \\frac{${Rcm}}{${tanText}} ${phi === 90 ? "=" : approx(r, 3)} ${show(r, 3)}\\ \\mathrm{cm}.$$

**Check.** ${phi === 90 ? "A quarter turn needs $r = R$." : phi === 60 ? "Turned less than $90°$, the particle's circle is larger than the field." : "Turned more than $90°$, the particle's circle is smaller than the field."} ✓`,
            `对准圆心射入则沿半径射出，$\\tan\\frac{\\varphi}{2} = \\frac{R}{r}$，$\\frac{\\varphi}{2} = ${phi / 2}°$，所以

$$r = \\frac{R}{\\tan ${phi / 2}°} = \\frac{${Rcm}}{${tanText}} ${phi === 90 ? "=" : approx(r, 3)} ${show(r, 3)}\\ \\mathrm{cm}.$$

**检验。** ${phi === 90 ? "转过四分之一圈需要 $r = R$。" : phi === 60 ? "偏转小于 $90°$，轨道圆比磁场圆大。" : "偏转大于 $90°$，轨道圆比磁场圆小。"}✓`,
          ),
        }),
        figure,
      };
    }
    const T = p(rng.pick(["3.6", "7.2", "1.8", "2.4", "1.2"])).mul(ten(-6));
    const time = T.mul(Q.of(phi, 360));
    return {
      ...quantityProblem({
        prompt: t(
          `${setup.en} The radius of its circle is $${ratio.en}$, where $R$ is the field's radius, and its period is $${qty(T, "s")}$. How long does it spend in the field?`,
          `${setup["zh-CN"]}粒子轨道半径 $${ratio.zh}$（$R$ 为磁场区域半径），周期为 $${qty(T, "s")}$。它在磁场中运动多长时间？`,
        ),
        answer: time,
        unit: "s",
        mistakes: [
          {
            value: T,
            why: t("It covers only an arc: $t = \\frac{\\varphi}{360°}T$.", "它只走过一段圆弧：$t = \\frac{\\varphi}{360°}T$。"),
          },
          ...(phi !== 90
            ? [
                {
                  value: T.mul(Q.of(180 - phi, 360)),
                  why: t(
                    "$\\tan\\frac{\\varphi}{2} = \\frac{R}{r}$, with $R$ on top.",
                    "$\\tan\\frac{\\varphi}{2} = \\frac{R}{r}$，$R$ 在分子上。",
                  ),
                },
              ]
            : []),
        ],
        solution: t(
          `From $\\tan\\frac{\\varphi}{2} = \\frac{R}{r} = ${tanText}$, the angle turned is $\\varphi = ${phi}°$.

So $t = \\frac{${phi}}{360} \\times ${show(T)} = ${qty(time, "s")}$.

**Check.** The time is $\\frac{${phi}}{360}$ of a period, as the arc is that fraction of the circle. ✓`,
          `由 $\\tan\\frac{\\varphi}{2} = \\frac{R}{r} = ${tanText}$，偏转角 $\\varphi = ${phi}°$。

所以 $t = \\frac{${phi}}{360} \\times ${show(T)} = ${qty(time, "s")}$。

**检验。** 时间是周期的 $\\frac{${phi}}{360}$，与圆弧占整个圆周的比例相同。✓`,
        ),
      }),
      figure,
    };
  },
};

/** boundedFields teaches charged particles moving through bounded regions of field. */
export const boundedFields: TopicDef = {
  id: "particles-in-a-bounded-field",
  title: t("Particles in Bounded Fields", "带电粒子在有界磁场中的运动"),
  summary: t(
    "Find the centre of a particle's arc, the angle it turns and the time it spends in a field bounded by a straight line, a strip or a circle.",
    "确定粒子轨迹的圆心，求它在直线边界、条形区域和圆形区域磁场中转过的角度和运动时间。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["circular-motion-in-a-magnetic-field"],
  encompasses: [{ topic: "circular-motion-in-a-magnetic-field", weight: 0.4 }],
  intro: t(
    `Real magnetic fields end somewhere. A particle flies in, swings round part of a circle, and flies out in a new direction.

Where it comes out, and how long it stays, depends on its circle and the shape of the field. The skill is geometry: find the centre of the arc, and the rest follows.

In this lesson we work through straight boundaries, strips and circular fields.`,
    `真实的磁场总有边界。粒子飞进来，走过一段圆弧，再沿新的方向飞出去。

它从哪里出来、在里面待多久，取决于它的轨道圆和磁场的形状。关键在几何：找到圆弧的圆心，其余就迎刃而解。

这节课分析直线边界、条形区域和圆形区域的磁场。`,
  ),
  knowledgePoints: [straightBoundary, crossingAStrip, circularRegion],
};

// ---------------------------------------------------------------- the velocity selector

const selectorSpeed: KnowledgePointDef = {
  id: "speed-a-selector-passes",
  title: t("The speed a selector passes, v = E/B", "速度选择器选出的速度 v = E/B"),
  explanation: t(
    `A **velocity selector** has an electric field $E$ between two plates and a magnetic field $B$ at right angles to it, both at right angles to the particles' path, arranged so that the electric and magnetic forces on a particle point opposite ways. A particle goes straight through only if they balance:

$$qE = qvB \\quad\\Rightarrow\\quad v = \\frac{E}{B}.$$

With a voltage $U$ across plates $d$ apart, $E = \\frac{U}{d}$, so $v = \\frac{U}{Bd}$. Plates $1\\ \\mathrm{cm}$ apart at $200\\ \\mathrm{V}$ give $E = 2 \\times 10^{4}\\ \\mathrm{V/m}$; with $B = 0.1\\ \\mathrm{T}$ the selector passes $2 \\times 10^{5}\\ \\mathrm{m/s}$.

> **Watch out.** The charge cancels: a selector picks a speed, whatever the particle's charge or mass. Put $d$ in metres.`,
    `**速度选择器**的两块平行板间有电场 $E$，还有与之垂直的磁场 $B$，两者都与粒子的运动方向垂直，且使粒子所受的电场力与洛伦兹力方向相反。只有两力平衡时粒子才沿直线通过：

$$qE = qvB \\quad\\Rightarrow\\quad v = \\frac{E}{B}.$$

板间电压为 $U$、间距为 $d$ 时，$E = \\frac{U}{d}$，所以 $v = \\frac{U}{Bd}$。板间距 $1\\ \\mathrm{cm}$、电压 $200\\ \\mathrm{V}$ 时 $E = 2 \\times 10^{4}\\ \\mathrm{V/m}$；$B = 0.1\\ \\mathrm{T}$ 时选出的速度为 $2 \\times 10^{5}\\ \\mathrm{m/s}$。

> **注意。** 电荷量消掉了：速度选择器只选速度，与粒子的电荷量和质量无关。$d$ 要用米。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["vE", "vU", "B", "U"] as const);
    const B = p(rng.pick(["0.1", "0.2", "0.5", "0.4", "0.25"]));
    const [dText, dm] = rng.pick([
      ["1 cm", p("0.01")],
      ["2 cm", p("0.02")],
      ["5 mm", p("0.005")],
      ["4 cm", p("0.04")],
    ] as const);
    const U = p(rng.pick(["100", "200", "500", "1000", "400"]));
    const E = U.div(dm);
    const v = E.div(B);
    const dLatex = `${dText.replace(" ", "\\ \\mathrm{")}}`;
    if (ask === "vE")
      return quantityProblem({
        prompt: t(
          `In a velocity selector the electric field is $${qty(E, "V/m")}$ and the magnetic field $${qty(B, "T")}$. At what speed do particles pass straight through?`,
          `速度选择器中电场强度为 $${qty(E, "V/m")}$，磁感应强度为 $${qty(B, "T")}$。以多大速度运动的粒子能沿直线通过？`,
        ),
        answer: v,
        unit: "m/s",
        mistakes: [
          { value: B.div(E), why: t("From $qE = qvB$, $v = \\frac{E}{B}$.", "由 $qE = qvB$ 得 $v = \\frac{E}{B}$。") },
          { value: E.mul(B), why: t("Divide $E$ by $B$.", "要用 $E$ 除以 $B$。") },
        ],
        solution: t(
          `A particle goes straight when the electric and magnetic forces balance, $qE = qvB$, so

$$v = \\frac{E}{B} = \\frac{${show(E)}}{${show(B)}} = ${qty(v, "m/s")}.$$

**Check.** $vB = ${show(v)} \\times ${show(B)} = ${show(E)}\\ \\mathrm{V/m} = E$. ✓`,
          `电场力与洛伦兹力平衡时粒子沿直线运动，$qE = qvB$，所以

$$v = \\frac{E}{B} = \\frac{${show(E)}}{${show(B)}} = ${qty(v, "m/s")}.$$

**检验。** $vB = ${show(v)} \\times ${show(B)} = ${show(E)}\\ \\mathrm{V/m} = E$。✓`,
        ),
      });
    const plates = t(`plates $${dLatex}$ apart`, `间距 $${dLatex}$ 的平行板`);
    if (ask === "vU")
      return quantityProblem({
        prompt: t(
          `A velocity selector has ${plates.en} with $${qty(U, "V")}$ across them and a magnetic field of $${qty(B, "T")}$. What speed does it select?`,
          `速度选择器${plates["zh-CN"]}间电压为 $${qty(U, "V")}$，磁感应强度为 $${qty(B, "T")}$。它选出的速度是多少？`,
        ),
        answer: v,
        unit: "m/s",
        mistakes: [
          { value: U.div(B), why: t("Turn the voltage into a field first: $E = \\frac{U}{d}$.", "先把电压化为场强：$E = \\frac{U}{d}$。") },
          { value: U.div(dm.mul(Q.of(100)).mul(B)), why: t("Put the plate separation in metres.", "板间距要用米。") },
        ],
        solution: t(
          `The electric field is $E = \\frac{U}{d} = \\frac{${show(U)}}{${show(dm)}} = ${qty(E, "V/m")}$.

Balancing the forces, $v = \\frac{E}{B} = \\frac{${show(E)}}{${show(B)}} = ${qty(v, "m/s")}$.

**Check.** $Bvd = ${show(B)} \\times ${show(v)} \\times ${show(dm)} = ${show(U)}\\ \\mathrm{V} = U$. ✓`,
          `电场强度 $E = \\frac{U}{d} = \\frac{${show(U)}}{${show(dm)}} = ${qty(E, "V/m")}$。

两力平衡，$v = \\frac{E}{B} = \\frac{${show(E)}}{${show(B)}} = ${qty(v, "m/s")}$。

**检验。** $Bvd = ${show(B)} \\times ${show(v)} \\times ${show(dm)} = ${show(U)}\\ \\mathrm{V} = U$。✓`,
        ),
      });
    if (ask === "B")
      return quantityProblem({
        prompt: t(
          `A velocity selector has ${plates.en} with $${qty(U, "V")}$ across them. What magnetic field makes it pass particles at $${qty(v, "m/s")}$?`,
          `速度选择器${plates["zh-CN"]}间电压为 $${qty(U, "V")}$。磁感应强度多大时，它选出的速度为 $${qty(v, "m/s")}$？`,
        ),
        answer: B,
        unit: "T",
        mistakes: [
          { value: U.div(v), why: t("Use the field $E = \\frac{U}{d}$, not the voltage.", "要用场强 $E = \\frac{U}{d}$，而不是电压。") },
        ],
        solution: t(
          `The electric field is $E = \\frac{U}{d} = \\frac{${show(U)}}{${show(dm)}} = ${qty(E, "V/m")}$.

From $v = \\frac{E}{B}$, $B = \\frac{E}{v} = \\frac{${show(E)}}{${show(v)}} = ${qty(B, "T")}$.

**Check.** $\\frac{E}{B} = \\frac{${show(E)}}{${show(B)}} = ${show(v)}\\ \\mathrm{m/s}$. ✓`,
          `电场强度 $E = \\frac{U}{d} = \\frac{${show(U)}}{${show(dm)}} = ${qty(E, "V/m")}$。

由 $v = \\frac{E}{B}$ 得 $B = \\frac{E}{v} = \\frac{${show(E)}}{${show(v)}} = ${qty(B, "T")}$。

**检验。** $\\frac{E}{B} = \\frac{${show(E)}}{${show(B)}} = ${show(v)}\\ \\mathrm{m/s}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A velocity selector has ${plates.en} and a magnetic field of $${qty(B, "T")}$. What voltage across the plates makes it pass particles at $${qty(v, "m/s")}$?`,
        `速度选择器为${plates["zh-CN"]}，磁感应强度为 $${qty(B, "T")}$。板间加多大电压，它选出的速度为 $${qty(v, "m/s")}$？`,
      ),
      answer: U,
      unit: "V",
      mistakes: [
        { value: v.mul(B), why: t("$vB$ is the field $E$; multiply by $d$ for the voltage.", "$vB$ 是场强 $E$，再乘以 $d$ 才是电压。") },
      ],
      solution: t(
        `The forces balance when $E = vB = ${show(v)} \\times ${show(B)} = ${qty(E, "V/m")}$.

The voltage is $U = Ed = ${show(E)} \\times ${show(dm)} = ${qty(U, "V")}$.

**Check.** $\\frac{U}{Bd} = \\frac{${show(U)}}{${show(B)} \\times ${show(dm)}} = ${show(v)}\\ \\mathrm{m/s}$. ✓`,
        `两力平衡时 $E = vB = ${show(v)} \\times ${show(B)} = ${qty(E, "V/m")}$。

电压 $U = Ed = ${show(E)} \\times ${show(dm)} = ${qty(U, "V")}$。

**检验。** $\\frac{U}{Bd} = \\frac{${show(U)}}{${show(B)} \\times ${show(dm)}} = ${show(v)}\\ \\mathrm{m/s}$。✓`,
      ),
    });
  },
};

/** SelectorCase is a particle entering a selector: whose upper plate is positive (its field then into the page) or negative (field out). */
const selectorCases: readonly (readonly [boolean, "+" | "-" | "0", "faster" | "slower" | "equal", "left" | "right"])[] = [
  [true, "+", "faster", "left"],
  [true, "-", "faster", "left"],
  [true, "+", "slower", "left"],
  [false, "+", "faster", "left"],
  [true, "0", "faster", "left"],
  [false, "-", "slower", "left"],
  [true, "+", "equal", "right"],
  [false, "-", "faster", "left"],
  [true, "-", "equal", "left"],
  [false, "+", "slower", "left"],
  [true, "-", "equal", "right"],
  [false, "+", "equal", "right"],
];

const selectorBending: KnowledgePointDef = {
  id: "which-way-a-particle-bends",
  title: t("Which way a particle bends", "粒子向哪边偏转"),
  explanation: t(
    `In a selector set for $v_0 = \\frac{E}{B}$, the electric force $qE$ does not depend on speed, but the magnetic force $qvB$ does.

- A particle **faster** than $v_0$: the magnetic force wins, and it bends the way the magnetic force pushes.
- A particle **slower** than $v_0$: the electric force wins.
- At exactly $v_0$ it goes straight, positive or negative: for a negative charge both forces reverse and still balance. An uncharged particle feels neither force and always goes straight.

A selector works in **one direction only**. A particle entering from the other end at $v_0$ finds the magnetic force reversed, now pointing the same way as the electric force, so it bends.

> **Watch out.** Find each force's direction for the particle's own sign before deciding which wins.`,
    `速度选择器选出的速度为 $v_0 = \\frac{E}{B}$。电场力 $qE$ 与速度无关，洛伦兹力 $qvB$ 却随速度变化。

- 速度**大于** $v_0$ 的粒子：洛伦兹力大于电场力，粒子向洛伦兹力方向偏转。
- 速度**小于** $v_0$ 的粒子：电场力占优。
- 速度恰为 $v_0$ 时，无论正负电荷都沿直线通过：负电荷的两个力同时反向，仍然平衡。不带电的粒子两个力都不受，总沿直线运动。

速度选择器只对**一个方向**有效。以 $v_0$ 从另一端射入的粒子，所受洛伦兹力反向，与电场力同向，粒子会偏转。

> **注意。** 先按粒子自身的电性判断两个力的方向，再比较哪个更大。`,
  ),
  generate(rng) {
    const [upperPositive, sign, speed, from] = rng.cycle(selectorCases);
    const field = upperPositive ? "in" : "out";
    const moving: Dir = from === "left" ? "right" : "left";
    // Forces on a positive charge: the electric force is down when the upper plate is positive.
    const electric: Dir = upperPositive ? "down" : "up";
    const magnetic: Dir = cross(moving, field);
    const flip = (d: Dir): Dir => (sign === "-" ? opposite(d) : d);
    const result: "up" | "down" | "straight" =
      sign === "0"
        ? "straight"
        : from === "right"
          ? (flip(electric) as "up" | "down")
          : speed === "equal"
            ? "straight"
            : ((speed === "faster" ? flip(magnetic) : flip(electric)) as "up" | "down");
    const label = {
      up: t("It bends up the page", "向上偏转"),
      down: t("It bends down the page", "向下偏转"),
      straight: t("It goes straight through", "沿直线通过"),
    } as const;
    const who =
      sign === "+"
        ? t("A positive ion", "一个正离子")
        : sign === "-"
          ? t("A negative ion", "一个负离子")
          : t("A neutron, which is uncharged,", "一个不带电的中子");
    const speedText =
      speed === "faster"
        ? t("faster than $\\frac{E}{B}$", "速度大于 $\\frac{E}{B}$")
        : speed === "slower"
          ? t("slower than $\\frac{E}{B}$", "速度小于 $\\frac{E}{B}$")
          : t("at exactly $\\frac{E}{B}$", "速度恰为 $\\frac{E}{B}$");
    const fromText = from === "left" ? t("from the left", "从左侧") : t("from the right, moving left", "从右侧（向左运动）");
    const forces = t(
      `On a positive charge here the electric force points ${dirText[electric].en} and the magnetic force ${dirText[magnetic].en}${sign === "-" ? "; on this negative ion both are reversed" : ""}.`,
      `这里正电荷受的电场力${dirText[electric]["zh-CN"]}，洛伦兹力${dirText[magnetic]["zh-CN"]}${sign === "-" ? "；这个负离子受的两个力都反向" : ""}。`,
    );
    const reason =
      sign === "0"
        ? t("It carries no charge, so neither field pushes on it.", "它不带电，两种场都对它没有作用。")
        : from === "right"
          ? t(
              `Moving left, the magnetic force is reversed from that on a particle moving right, so it points the same way as the electric force, ${dirText[flip(electric)].en}, and the two add.`,
              `向左运动时，洛伦兹力与向右运动时相反，于是与电场力同向（${dirText[flip(electric)]["zh-CN"]}），两力相加。`,
            )
          : speed === "equal"
            ? t("At $\\frac{E}{B}$ the two forces are equal and opposite.", "速度为 $\\frac{E}{B}$ 时两力大小相等、方向相反。")
            : speed === "faster"
              ? t(
                  `Faster than $\\frac{E}{B}$, the magnetic force $qvB$ is the larger, pushing it ${dirText[flip(magnetic)].en}.`,
                  `速度大于 $\\frac{E}{B}$，洛伦兹力 $qvB$ 更大，合力${dirText[flip(magnetic)]["zh-CN"]}。`,
                )
              : t(
                  `Slower than $\\frac{E}{B}$, the electric force $qE$ is the larger, pushing it ${dirText[flip(electric)].en}.`,
                  `速度小于 $\\frac{E}{B}$，电场力 $qE$ 更大，合力${dirText[flip(electric)]["zh-CN"]}。`,
                );
    const others = (["up", "down", "straight"] as const).filter((x) => x !== result);
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `A velocity selector has its ${upperPositive ? "upper" : "lower"} plate positive and its magnetic field ${dirText[field].en}, set so that positive ions moving right at $\\frac{E}{B}$ go straight, as shown. ${who.en} enters ${fromText.en}, ${speedText.en}. What happens to it?`,
          `速度选择器的${upperPositive ? "上" : "下"}板带正电，磁场${dirText[field]["zh-CN"]}，使以 $\\frac{E}{B}$ 向右运动的正离子沿直线通过，如图所示。${who["zh-CN"]}${fromText["zh-CN"]}射入，${speedText["zh-CN"]}。它怎样运动？`,
        ),
        correct: label[result],
        wrong: others.map((x) => ({
          text: label[x],
          why: t(
            "Compare the electric force qE with the magnetic force qvB, each for this particle's sign.",
            "按这个粒子的电性，比较电场力 qE 与洛伦兹力 qvB。",
          ),
        })),
        solution: t(
          `${sign === "0" ? "" : `${forces.en} `}${reason.en}

So **${label[result].en.toLowerCase()}**.

**Check.** ${result === "straight" ? "The net force across its path is zero." : "The net force across its path is not zero, so the path bends that way."} ✓`,
          `${sign === "0" ? "" : forces["zh-CN"]}${reason["zh-CN"]}

所以它**${label[result]["zh-CN"]}**。

**检验。** ${result === "straight" ? "垂直于运动方向的合力为零。" : "垂直于运动方向的合力不为零，轨迹向合力方向弯曲。"}✓`,
        ),
      }),
      figure: {
        svg: velocitySelector({ upperPositive, field, path: "none" }),
        alt: t(
          `A velocity selector: the ${upperPositive ? "upper" : "lower"} plate positive and a magnetic field ${dirText[field].en} between the plates.`,
          `速度选择器：${upperPositive ? "上" : "下"}板带正电，板间磁场${dirText[field]["zh-CN"]}。`,
        ),
      },
    };
  },
};

const selectorFacts: readonly Fact[] = [
  fact(
    [
      "A velocity selector passes protons at 2 × 10⁵ m/s. Which electrons go straight through it?",
      "速度选择器让 2 × 10⁵ m/s 的质子沿直线通过。哪些电子能沿直线通过？",
    ],
    ["Those at 2 × 10⁵ m/s, entering the same way", "同方向射入、速度为 2 × 10⁵ m/s 的电子"],
    [
      ["None, as their charge is negative", "没有，因为它们带负电"],
      ["Those at a much higher speed, as they are lighter", "速度大得多的电子，因为它们更轻"],
      ["Those entering from the other end", "从另一端射入的电子"],
    ],
    [
      "The balance qE = qvB gives v = E/B for any charge: for an electron both forces reverse together, and mass does not enter.",
      "qE = qvB 对任何电荷都给出 v = E/B：电子所受的两个力同时反向，质量也不出现在式中。",
    ],
  ),
  fact(
    ["Both E and B in a velocity selector are doubled. The selected speed", "速度选择器的 E 和 B 都加倍，选出的速度"],
    ["is unchanged", "不变"],
    [
      ["doubles", "加倍"],
      ["is halved", "减半"],
      ["is four times as large", "变为原来的 4 倍"],
    ],
    ["v = E/B, and doubling both leaves the ratio the same.", "v = E/B，两者都加倍，比值不变。"],
  ),
  fact(
    ["The magnetic field of a velocity selector is made stronger. The selected speed", "增强速度选择器的磁场，选出的速度"],
    ["decreases", "减小"],
    [
      ["increases", "增大"],
      ["is unchanged", "不变"],
      ["depends on the charge", "取决于电荷量"],
    ],
    [
      "v = E/B is inversely proportional to B, so a stronger magnetic field selects slower particles.",
      "v = E/B 与 B 成反比，磁场增强，选出的速度变小。",
    ],
  ),
  fact(
    ["Why does the selected speed not depend on the charge?", "选出的速度为什么与电荷量无关？"],
    ["Both forces are proportional to q, so q cancels from qE = qvB", "两个力都与 q 成正比，q 在 qE = qvB 中消去"],
    [
      ["Because the magnetic force does no work", "因为洛伦兹力不做功"],
      ["Because the particles are all protons", "因为粒子都是质子"],
      ["Because the electric field is uniform", "因为电场是匀强的"],
    ],
    [
      "The electric force qE and the magnetic force qvB both carry q, which divides out, leaving v = E/B.",
      "电场力 qE 和洛伦兹力 qvB 都含有 q，约去后得 v = E/B。",
    ],
  ),
  fact(
    ["In a velocity selector, how must the electric and magnetic fields be arranged?", "速度选择器中的电场和磁场应怎样配置？"],
    [
      "At right angles to each other and to the path, with opposite forces on the particle",
      "互相垂直且都与运动方向垂直，对粒子的作用力方向相反",
    ],
    [
      ["Parallel to each other and to the path", "互相平行且与运动方向平行"],
      ["Both along the path", "都沿运动方向"],
      ["Pointing the same way, so their forces add", "方向相同，使两个力相加"],
    ],
    [
      "Only crossed fields give forces that can cancel: the electric force along E and the magnetic force at right angles to both v and B.",
      "只有互相垂直的电场和磁场才能产生可以相互抵消的力：电场力沿 E，洛伦兹力与 v、B 都垂直。",
    ],
  ),
  fact(
    [
      "The electric field in a selector is switched off. A particle that went straight before now",
      "关掉速度选择器中的电场，原来沿直线通过的粒子现在",
    ],
    ["moves on a circular arc", "做圆周运动（沿圆弧偏转）"],
    [
      ["still goes straight", "仍沿直线运动"],
      ["moves on a parabola", "做类平抛运动"],
      ["stops", "停下"],
    ],
    [
      "With only the magnetic field left, the Lorentz force alone acts at right angles to the velocity, so the path is an arc of a circle.",
      "只剩磁场时，只有洛伦兹力，与速度垂直，轨迹是圆弧。",
    ],
  ),
  fact(
    [
      "The magnetic field in a selector is switched off. A particle that went straight before now",
      "关掉速度选择器中的磁场，原来沿直线通过的粒子现在",
    ],
    ["follows a parabola, like a projectile", "做类平抛运动，轨迹是抛物线"],
    [
      ["moves on a circle", "做圆周运动"],
      ["still goes straight", "仍沿直线运动"],
      ["is slowed to a stop", "减速至停止"],
    ],
    [
      "With only the electric field, a constant force acts across the motion, giving a parabola as for a ball thrown sideways.",
      "只剩电场时，粒子受垂直于初速度的恒力，像平抛的小球一样沿抛物线运动。",
    ],
  ),
  fact(
    ["What does a selector do to particles that go straight through it?", "速度选择器对沿直线通过的粒子有什么作用？"],
    ["Nothing to their speed: the net force on them is zero", "不改变它们的速度：它们受的合力为零"],
    [
      ["It speeds them up", "使它们加速"],
      ["It slows them down", "使它们减速"],
      ["It sorts them by mass", "按质量把它们分开"],
    ],
    [
      "The forces balance, so the particles move in a straight line at constant speed; the selector only filters out other speeds.",
      "两力平衡，粒子做匀速直线运动；速度选择器只是把其他速度的粒子筛掉。",
    ],
  ),
  fact(
    ["Where is a velocity selector used in a mass spectrometer?", "质谱仪中速度选择器的作用是什么？"],
    ["Before the deflecting field, so all ions enter it at the same speed", "放在偏转磁场前，使所有离子以相同速度进入"],
    [
      ["After the detector, to count the ions", "放在探测器后，统计离子数"],
      ["Instead of the deflecting field", "代替偏转磁场"],
      ["To give the ions their charge", "使离子带电"],
    ],
    [
      "With all speeds equal, the radius r = mv/(qB) in the deflecting field depends only on m/q, which is what the instrument measures.",
      "速度相同时，偏转磁场中的半径 r = mv/(qB) 只与 m/q 有关，这正是质谱仪要测的量。",
    ],
  ),
  fact(
    ["A particle enters a selector at E/B from the wrong end. It", "粒子以 E/B 的速度从速度选择器的另一端射入，它"],
    ["is deflected, as the two forces now point the same way", "会偏转，因为两个力此时同向"],
    [
      ["goes straight, as its speed is right", "沿直线通过，因为速度合适"],
      ["goes straight if it is negative", "若带负电则沿直线通过"],
      ["slows to a stop", "减速至停下"],
    ],
    [
      "Reversing the velocity reverses the magnetic force but not the electric force, so they no longer cancel.",
      "速度反向，洛伦兹力反向而电场力不变，两力不再抵消。",
    ],
  ),
];

const selectorIdeas: KnowledgePointDef = {
  id: "what-a-selector-selects",
  title: t("What a selector selects", "速度选择器选择什么"),
  explanation: t(
    `A selector picks **speed only**. Since both forces are proportional to $q$, the condition $v = \\frac{E}{B}$ holds for any charge, positive or negative, and any mass. It depends on the **direction** of entry, since reversing the velocity reverses only the magnetic force.

Particles that pass are not sped up or slowed down; the net force on them is zero. Changing $E$ or $B$ changes the selected speed; changing both in proportion does not. Switch off $B$ and particles follow parabolas in the electric field; switch off $E$ and they follow circles in the magnetic field.

> **Watch out.** A selector does not sort particles by mass or charge; that is the job of the deflecting field that may follow it.`,
    `速度选择器**只选择速度**。两个力都与 $q$ 成正比，所以条件 $v = \\frac{E}{B}$ 对任何电荷（无论正负）和任何质量都成立。但它与粒子射入的**方向**有关，因为速度反向时只有洛伦兹力反向。

通过的粒子既不加速也不减速，所受合力为零。改变 $E$ 或 $B$ 会改变选出的速度；两者按比例改变则不变。关掉 $B$，粒子在电场中沿抛物线运动；关掉 $E$，粒子在磁场中沿圆弧运动。

> **注意。** 速度选择器不按质量或电荷量分选粒子，那是后面偏转磁场的作用。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(selectorFacts),
      t(
        "From qE = qvB a selector passes v = E/B for any charge and mass, entering from one direction; the answer agrees.",
        "由 qE = qvB，速度选择器对任何电荷和质量都选出 v = E/B，且只对一个入射方向有效；答案与此相符。",
      ),
    );
  },
};

/** velocitySelectors teaches the velocity selector of crossed fields. */
export const velocitySelectors: TopicDef = {
  id: "velocity-selector",
  title: t("The Velocity Selector", "速度选择器"),
  summary: t(
    "Find the speed v = E/B a pair of crossed fields passes, and predict which way faster, slower or reversed particles bend.",
    "求互相垂直的电场和磁场选出的速度 v = E/B，判断速度偏大、偏小或反向射入的粒子向哪边偏转。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lorentz-force", "uniform-field-and-potential-difference"],
  encompasses: [{ topic: "lorentz-force", weight: 0.2 }],
  intro: t(
    `An electric field pushes on a charge with the same force whatever its speed; a magnetic field pushes harder the faster it goes. Cross the two so that they push opposite ways, and only one speed gets through undeflected.

This **velocity selector** is the first stage of mass spectrometers, and it gave J. J. Thomson the speed of the electrons he discovered.

In this lesson we find the speed it selects and see what happens to all the others.`,
    `电场对电荷的作用力与速度无关，磁场的作用力却随速度增大而增大。让两种场互相垂直，并使两个力方向相反，只有一种速度的粒子能不偏转地通过。

这就是**速度选择器**。它是质谱仪的第一部分，汤姆孙也用它测出了他发现的电子的速度。

这节课学习它选出的速度，并分析其他粒子的运动。`,
  ),
  knowledgePoints: [selectorSpeed, selectorBending, selectorIdeas],
};

// ---------------------------------------------------------------- the mass spectrometer

/** spectroIons are ions of the spectrometer problems, chosen so that their speeds are round. */
const spectroIons: readonly Particle[] = [
  { name: t("an ion", "一个离子"), charge: 1, mass: p("3.2").mul(ten(-26)) },
  { name: t("an ion", "一个离子"), charge: 1, mass: p("6.4").mul(ten(-26)) },
  { name: t("an ion", "一个离子"), charge: 2, mass: p("4").mul(ten(-26)) },
  { name: t("an ion", "一个离子"), charge: 1, mass: p("2").mul(ten(-26)) },
  proton,
];

const spectrometerRadius: KnowledgePointDef = {
  id: "radius-in-a-mass-spectrometer",
  title: t("Where an ion lands", "离子打在哪里"),
  explanation: t(
    `In a **mass spectrometer**, ions starting almost at rest are accelerated through a voltage $U$, then enter a uniform field $B$ at right angles through a slit, turn through a half circle and land on a plate. Energy gives the speed, and the field the radius:

$$qU = \\frac{1}{2}mv^2 \\;\\Rightarrow\\; v = \\sqrt{\\frac{2qU}{m}}, \\qquad r = \\frac{mv}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}.$$

The ion lands a distance $x = 2r$ from the slit, the diameter of its half circle.

> **Watch out.** The landing point is a **diameter** from the slit, $2r$, not a radius.`,
    `在**质谱仪**中，几乎静止的离子先经电压 $U$ 加速，再从狭缝垂直射入匀强磁场 $B$，转过半个圆周后打在照相底片上。由能量求速度，由磁场求半径：

$$qU = \\frac{1}{2}mv^2 \\;\\Rightarrow\\; v = \\sqrt{\\frac{2qU}{m}}, \\qquad r = \\frac{mv}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}.$$

离子打在离狭缝 $x = 2r$ 处，即半圆的直径。

> **注意。** 落点到狭缝的距离是**直径** $2r$，而不是半径。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["v", "r", "x"] as const);
    const x = rng.pick(spectroIons);
    const q = chargeOf(x);
    const U = p(rng.pick(["1000", "2000", "500", "5000", "4000"]));
    const B = p(rng.pick(["0.1", "0.2", "0.5", "0.25", "0.4"]));
    const vn = Math.sqrt((2 * q.toNumber() * U.toNumber()) / x.mass.toNumber());
    const v = sci(vn);
    const rn = (x.mass.toNumber() * vn) / (q.toNumber() * B.toNumber());
    const r = sci(rn);
    const field = rng.pick(["in", "out"] as const);
    const ion = t(`${x.name.en}${massNote(x).en}`, `${x.name["zh-CN"]}${massNote(x)["zh-CN"]}`);
    const figure = {
      svg: spectrometer({ field, positive: true, radii: [1], voltage: "U" }),
      alt: t(
        "A mass spectrometer: ions accelerated from S₁ through S₂, entering the field through S₃ and landing at P after a half circle.",
        "质谱仪：离子从 S₁ 经 S₂ 加速，从 S₃ 射入磁场，转过半圆后打在 P 点。",
      ),
    };
    const setup = t(
      `In a mass spectrometer ${ion.en} starts from rest, is accelerated through $${qty(U, "V")}$ and enters a field of $${qty(B, "T")}$ at right angles, as shown.`,
      `质谱仪中，${ion["zh-CN"]}从静止开始经 $${qty(U, "V")}$ 的电压加速后，垂直射入 $${qty(B, "T")}$ 的匀强磁场，如图所示。`,
    );
    const speedStep = t(
      `From $qU = \\frac{1}{2}mv^2$, $v = \\sqrt{\\frac{2qU}{m}} = \\sqrt{\\frac{2 \\times ${show(q)} \\times ${show(U)}}{${show(x.mass)}}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$.`,
      `由 $qU = \\frac{1}{2}mv^2$，$v = \\sqrt{\\frac{2qU}{m}} = \\sqrt{\\frac{2 \\times ${show(q)} \\times ${show(U)}}{${show(x.mass)}}} ${approx(v, 3)} ${qty(v, "m/s", 3)}$。`,
    );
    if (ask === "v")
      return {
        ...quantityProblem({
          prompt: t(`${setup.en} How fast does it enter the field?`, `${setup["zh-CN"]}它进入磁场时的速度多大？`),
          answer: v,
          unit: "m/s",
          sigFigs: 3,
          mistakes: [
            {
              value: sci(Math.sqrt((q.toNumber() * U.toNumber()) / x.mass.toNumber())),
              why: t("$qU = \\frac{1}{2}mv^2$: keep the factor 2.", "$qU = \\frac{1}{2}mv^2$：不要漏掉因子 2。"),
            },
          ],
          solution: t(
            `The field does work $qU$ on the ion, all of which becomes kinetic energy.

${speedStep.en}

**Check.** $\\frac{1}{2}mv^2 ${approx(sci((x.mass.toNumber() * vn * vn) / 2), 3)} ${show(q.mul(U), 3)}\\ \\mathrm{J} = qU$. ✓`,
            `电场对离子做功 $qU$，全部转化为动能。

${speedStep["zh-CN"]}

**检验。** $\\frac{1}{2}mv^2 ${approx(sci((x.mass.toNumber() * vn * vn) / 2), 3)} ${show(q.mul(U), 3)}\\ \\mathrm{J} = qU$。✓`,
          ),
        }),
        figure,
      };
    const twice = ask === "x";
    const answer = twice ? sci(2 * rn) : r;
    return {
      ...quantityProblem({
        prompt: t(
          `${setup.en} ${twice ? "How far from the slit S₃ does it land?" : "What is the radius of its path in the field?"}`,
          `${setup["zh-CN"]}${twice ? "它打在离狭缝 S₃ 多远处？" : "它在磁场中运动的轨道半径是多少？"}`,
        ),
        answer,
        unit: "m",
        sigFigs: 3,
        mistakes: [
          ...(twice
            ? [{ value: r, why: t("It lands a diameter, $2r$, from the slit.", "落点离狭缝一个直径 $2r$。") }]
            : [{ value: sci(2 * rn), why: t("That is the diameter; the radius is half.", "那是直径，半径是它的一半。") }]),
        ],
        solution: t(
          `${speedStep.en}

In the field, $r = \\frac{mv}{qB} = \\frac{${show(x.mass)} \\times ${show(v, 3)}}{${show(q)} \\times ${show(B)}} ${approx(r, 3)} ${qty(r, "m", 3)}$${twice ? `, and it lands a diameter away: $x = 2r ${approx(answer, 3)} ${qty(answer, "m", 3)}$` : ""}.

**Check.** The same from $r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$, which gives $${show(r, 3)}\\ \\mathrm{m}$. ✓`,
          `${speedStep["zh-CN"]}

在磁场中，$r = \\frac{mv}{qB} = \\frac{${show(x.mass)} \\times ${show(v, 3)}}{${show(q)} \\times ${show(B)}} ${approx(r, 3)} ${qty(r, "m", 3)}$${twice ? `，落点离狭缝一个直径：$x = 2r ${approx(answer, 3)} ${qty(answer, "m", 3)}$` : ""}。

**检验。** 用 $r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ 计算，同样得 $${show(r, 3)}\\ \\mathrm{m}$。✓`,
        ),
      }),
      figure,
    };
  },
};

const massFromLanding: KnowledgePointDef = {
  id: "mass-from-a-landing-point",
  title: t("Finding the mass from the landing point", "由落点求质量"),
  explanation: t(
    `Run the spectrometer backwards. An ion landing a distance $x$ from the slit moved on a circle of radius $r = \\frac{x}{2}$. Squaring $r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ gives

$$m = \\frac{qB^2r^2}{2U} = \\frac{qB^2x^2}{8U}, \\qquad \\frac{q}{m} = \\frac{2U}{B^2r^2} = \\frac{8U}{B^2x^2}.$$

The ratio $\\frac{q}{m}$ is the **specific charge**, in $\\mathrm{C/kg}$. Knowing the charge, the instrument weighs single ions.

> **Watch out.** Halve $x$ to get $r$, and put it in metres before squaring.`,
    `把质谱仪的计算倒过来。离子打在离狭缝 $x$ 处，说明它的轨道半径 $r = \\frac{x}{2}$。把 $r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ 平方，得

$$m = \\frac{qB^2r^2}{2U} = \\frac{qB^2x^2}{8U}, \\qquad \\frac{q}{m} = \\frac{2U}{B^2r^2} = \\frac{8U}{B^2x^2}.$$

$\\frac{q}{m}$ 叫作**比荷**，单位 $\\mathrm{C/kg}$。知道电荷量，质谱仪就能"称"出单个离子的质量。

> **注意。** 先把 $x$ 减半得到 $r$，化成米后再平方。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["m", "specific", "m", "specific"] as const);
    const charge = rng.pick([1, 2]);
    const q = e.mul(Q.of(charge));
    const xcm = p(rng.pick(["20", "30", "16", "40", "25"]));
    const U = p(rng.pick(["1000", "2000", "4000", "500"]));
    const B = p(rng.pick(["0.2", "0.5", "0.1", "0.4"]));
    const xm = xcm.mul(cm);
    const r = xm.div(Q.of(2));
    const m = q
      .mul(B)
      .mul(B)
      .mul(r)
      .mul(r)
      .div(U.mul(Q.of(2)));
    const specific = q.div(m);
    const setup = t(
      `Ions with charge $${qty(q, "C")}$, accelerated from rest through $${qty(U, "V")}$, enter a mass spectrometer's field of $${qty(B, "T")}$ and land $${show(xcm)}\\ \\mathrm{cm}$ from the entry slit.`,
      `电荷量为 $${qty(q, "C")}$ 的离子从静止经 $${qty(U, "V")}$ 的电压加速，射入质谱仪中 $${qty(B, "T")}$ 的磁场，打在离入口狭缝 $${show(xcm)}\\ \\mathrm{cm}$ 处。`,
    );
    const radius = t(
      `The radius is half the distance: $r = ${show(r)}\\ \\mathrm{m}$.`,
      `半径是距离的一半：$r = ${show(r)}\\ \\mathrm{m}$。`,
    );
    if (ask === "m")
      return quantityProblem({
        prompt: t(`${setup.en} What is the mass of one ion?`, `${setup["zh-CN"]}一个离子的质量是多少？`),
        answer: m,
        unit: "kg",
        mistakes: [
          { value: m.mul(Q.of(4)), why: t("Use the radius, half the distance from the slit.", "要用半径，即到狭缝距离的一半。") },
          { value: m.mul(ten(4)), why: t("Put the distance in metres.", "距离要用米。") },
        ],
        solution: t(
          `${radius.en} From $qU = \\frac{1}{2}mv^2$ and $r = \\frac{mv}{qB}$,

$$m = \\frac{qB^2r^2}{2U} = \\frac{${show(q)} \\times ${show(B)}^2 \\times ${show(r)}^2}{2 \\times ${show(U)}} = ${qty(m, "kg")}.$$

**Check.** $\\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ gives back $r = ${show(r)}\\ \\mathrm{m}$. ✓`,
          `${radius["zh-CN"]}由 $qU = \\frac{1}{2}mv^2$ 和 $r = \\frac{mv}{qB}$，

$$m = \\frac{qB^2r^2}{2U} = \\frac{${show(q)} \\times ${show(B)}^2 \\times ${show(r)}^2}{2 \\times ${show(U)}} = ${qty(m, "kg")}.$$

**检验。** $\\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ 还原出 $r = ${show(r)}\\ \\mathrm{m}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(`${setup.en} What is their specific charge $\\frac{q}{m}$?`, `${setup["zh-CN"]}离子的比荷 $\\frac{q}{m}$ 是多少？`),
      answer: specific,
      unit: "C/kg",
      mistakes: [
        { value: specific.div(Q.of(4)), why: t("Use the radius, half the distance from the slit.", "要用半径，即到狭缝距离的一半。") },
        { value: specific.div(ten(4)), why: t("Put the distance in metres.", "距离要用米。") },
      ],
      solution: t(
        `${radius.en} Combining $qU = \\frac{1}{2}mv^2$ with $r = \\frac{mv}{qB}$,

$$\\frac{q}{m} = \\frac{2U}{B^2r^2} = \\frac{2 \\times ${show(U)}}{${show(B)}^2 \\times ${show(r)}^2} = ${qty(specific, "C/kg")}.$$

**Check.** With this ratio, $\\frac{1}{B}\\sqrt{\\frac{2U}{q/m}}$ gives back $r = ${show(r)}\\ \\mathrm{m}$. ✓`,
        `${radius["zh-CN"]}由 $qU = \\frac{1}{2}mv^2$ 和 $r = \\frac{mv}{qB}$，

$$\\frac{q}{m} = \\frac{2U}{B^2r^2} = \\frac{2 \\times ${show(U)}}{${show(B)}^2 \\times ${show(r)}^2} = ${qty(specific, "C/kg")}.$$

**检验。** 用这个比荷，$\\frac{1}{B}\\sqrt{\\frac{2U}{q/m}}$ 还原出 $r = ${show(r)}\\ \\mathrm{m}$。✓`,
      ),
    });
  },
};

const isotopeCases: readonly ScaleCase[] = [
  scale(
    [
      "Two isotopes with the same charge, of masses $m$ and $4m$, pass through the same mass spectrometer. What is the ratio of their landing distances from the slit, heavier to lighter?",
      "质量为 $m$ 和 $4m$、电荷量相同的两种同位素离子通过同一台质谱仪。它们的落点到狭缝的距离之比（重的比轻的）是多少？",
    ],
    Q.of(2),
    [
      "$r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ is proportional to $\\sqrt{m}$, and $\\sqrt{4} = 2$.",
      "$r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ 与 $\\sqrt{m}$ 成正比，$\\sqrt{4} = 2$。",
    ],
    Q.of(4),
    ["The distance goes as $\\sqrt{m}$, not $m$.", "距离与 $\\sqrt{m}$ 成正比，而不是与 $m$ 成正比。"],
  ),
  scale(
    [
      "Two isotopes with the same charge have masses in the ratio $121 : 100$. What is the ratio of their landing distances in the same spectrometer?",
      "电荷量相同的两种同位素质量之比为 $121 : 100$。它们在同一台质谱仪中的落点距离之比是多少？",
    ],
    p("1.1"),
    ["The distance is proportional to $\\sqrt{m}$: $\\sqrt{1.21} = 1.1$.", "距离与 $\\sqrt{m}$ 成正比：$\\sqrt{1.21} = 1.1$。"],
    p("1.21"),
    ["Take the square root of the mass ratio.", "要对质量比开平方。"],
  ),
  scale(
    [
      "In a spectrometer one isotope lands $20\\ \\mathrm{cm}$ from the slit and another, with the same charge, $22\\ \\mathrm{cm}$. What is the ratio of their masses, heavier to lighter?",
      "质谱仪中一种同位素离子打在离狭缝 $20\\ \\mathrm{cm}$ 处，另一种电荷量相同的打在 $22\\ \\mathrm{cm}$ 处。它们的质量之比（重的比轻的）是多少？",
    ],
    p("1.21"),
    [
      "$m$ is proportional to $x^2$: $\\left(\\frac{22}{20}\\right)^2 = 1.21$.",
      "$m$ 与 $x^2$ 成正比：$\\left(\\frac{22}{20}\\right)^2 = 1.21$。",
    ],
    p("1.1"),
    ["The mass goes as the square of the distance.", "质量与距离的平方成正比。"],
  ),
  scale(
    [
      "Two ions with the same charge land $30\\ \\mathrm{cm}$ and $36\\ \\mathrm{cm}$ from the slit of the same spectrometer. What is the ratio of their masses, heavier to lighter?",
      "电荷量相同的两种离子打在同一台质谱仪离狭缝 $30\\ \\mathrm{cm}$ 和 $36\\ \\mathrm{cm}$ 处。它们的质量之比（重的比轻的）是多少？",
    ],
    p("1.44"),
    [
      "$m$ is proportional to $x^2$: $\\left(\\frac{36}{30}\\right)^2 = 1.2^2 = 1.44$.",
      "$m$ 与 $x^2$ 成正比：$\\left(\\frac{36}{30}\\right)^2 = 1.2^2 = 1.44$。",
    ],
    p("1.2"),
    ["The mass goes as the square of the distance.", "质量与距离的平方成正比。"],
  ),
  scale(
    [
      "The accelerating voltage of a spectrometer is made four times as large. By what factor does an ion's landing distance change?",
      "把质谱仪的加速电压增大为原来的 4 倍。离子落点到狭缝的距离变为原来的几倍？",
    ],
    Q.of(2),
    [
      "$r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ is proportional to $\\sqrt{U}$, and $\\sqrt{4} = 2$.",
      "$r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ 与 $\\sqrt{U}$ 成正比，$\\sqrt{4} = 2$。",
    ],
    Q.of(4),
    ["The distance goes as $\\sqrt{U}$.", "距离与 $\\sqrt{U}$ 成正比。"],
  ),
  scale(
    [
      "The field of a spectrometer is doubled. By what factor does an ion's landing distance change?",
      "把质谱仪的磁场加倍。离子落点到狭缝的距离变为原来的几倍？",
    ],
    Q.of(1, 2),
    [
      "$r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ is inversely proportional to $B$.",
      "$r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ 与 $B$ 成反比。",
    ],
    Q.of(1, 4),
    ["The distance goes as $\\frac{1}{B}$, not $\\frac{1}{B^2}$.", "距离与 $\\frac{1}{B}$ 成正比，不是与 $\\frac{1}{B^2}$ 成正比。"],
  ),
  scale(
    [
      "An ion of mass $m$ lands $25\\ \\mathrm{cm}$ from the slit. Where does an ion of the same charge and mass $1.44m$ land? Give the distance in centimetres.",
      "质量为 $m$ 的离子打在离狭缝 $25\\ \\mathrm{cm}$ 处。电荷量相同、质量为 $1.44m$ 的离子打在多远处？以厘米为单位作答。",
    ],
    Q.of(30),
    [
      "The distance is proportional to $\\sqrt{m}$: $25 \\times \\sqrt{1.44} = 25 \\times 1.2 = 30$.",
      "距离与 $\\sqrt{m}$ 成正比：$25 \\times \\sqrt{1.44} = 25 \\times 1.2 = 30$。",
    ],
    Q.of(36),
    ["Take the square root of the mass ratio.", "要对质量比开平方。"],
  ),
  scale(
    [
      "Neon ions of masses 20 u and 22 u, with the same charge, pass through one spectrometer. What is the ratio of their landing distances, heavier to lighter?",
      "质量为 20 u 和 22 u、电荷量相同的氖离子通过同一台质谱仪。它们的落点距离之比（重的比轻的）是多少？",
    ],
    sci(Math.sqrt(1.1)),
    [
      "The distance is proportional to $\\sqrt{m}$: $\\sqrt{\\frac{22}{20}} = \\sqrt{1.1} \\approx 1.05$.",
      "距离与 $\\sqrt{m}$ 成正比：$\\sqrt{\\frac{22}{20}} = \\sqrt{1.1} \\approx 1.05$。",
    ],
    p("1.1"),
    ["Take the square root of the mass ratio.", "要对质量比开平方。"],
  ),
  scale(
    [
      "Two ions of the same mass, one singly and one doubly charged, pass through one spectrometer. What is the ratio of their landing distances, doubly to singly charged?",
      "质量相同的两种离子，一种带 1 个元电荷，一种带 2 个，通过同一台质谱仪。它们的落点距离之比（带 2 个的比带 1 个的）是多少？",
    ],
    sci(Math.SQRT1_2),
    [
      "$r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ is proportional to $\\frac{1}{\\sqrt{q}}$: $\\frac{1}{\\sqrt{2}} \\approx 0.707$.",
      "$r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}}$ 与 $\\frac{1}{\\sqrt{q}}$ 成正比：$\\frac{1}{\\sqrt{2}} \\approx 0.707$。",
    ],
    Q.of(1, 2),
    [
      "The larger charge also gains more speed; the distance goes as $\\frac{1}{\\sqrt{q}}$.",
      "电荷量大的离子获得的速度也大；距离与 $\\frac{1}{\\sqrt{q}}$ 成正比。",
    ],
  ),
];

const isotopes: KnowledgePointDef = {
  id: "isotopes-side-by-side",
  title: t("Separating isotopes", "分离同位素"),
  explanation: t(
    `Isotopes of one element have the same charge but different masses. In the same spectrometer, with the same $U$ and $B$,

$$x = 2r = \\frac{2}{B}\\sqrt{\\frac{2mU}{q}} \\propto \\sqrt{m},$$

so heavier ions land **farther** from the slit, and

$$\\frac{x_2}{x_1} = \\sqrt{\\frac{m_2}{m_1}}, \\qquad \\frac{m_2}{m_1} = \\left(\\frac{x_2}{x_1}\\right)^2.$$

This is how Aston found that neon comes as two isotopes, of masses 20 u and 22 u. The distance also grows as $\\sqrt{U}$ and falls as $\\frac{1}{B}$ and as $\\frac{1}{\\sqrt{q}}$.

> **Watch out.** Distances go as the **square root** of masses; masses go as the **square** of distances.`,
    `同一元素的同位素电荷量相同、质量不同。在同一台质谱仪中，$U$ 和 $B$ 相同，

$$x = 2r = \\frac{2}{B}\\sqrt{\\frac{2mU}{q}} \\propto \\sqrt{m},$$

所以质量大的离子打得**更远**，且

$$\\frac{x_2}{x_1} = \\sqrt{\\frac{m_2}{m_1}}, \\qquad \\frac{m_2}{m_1} = \\left(\\frac{x_2}{x_1}\\right)^2.$$

阿斯顿正是这样发现氖有质量为 20 u 和 22 u 的两种同位素。距离还与 $\\sqrt{U}$ 成正比，与 $B$ 和 $\\sqrt{q}$ 成反比。

> **注意。** 距离与质量的**平方根**成正比；质量与距离的**平方**成正比。`,
  ),
  generate(rng) {
    const c = rng.cycle(isotopeCases);
    const hundred = c.answer.toNumber() * 100;
    const exact = Math.abs(hundred - Math.round(hundred)) < 1e-9;
    const field = rng.pick(["in", "out"] as const);
    return {
      ...quantityProblem({
        prompt: c.q,
        answer: c.answer,
        unit: "",
        ...(!exact && { sigFigs: 3 }),
        mistakes: [{ value: c.wrong, why: c.wrongWhy }],
        solution: t(
          `${c.why.en}

So the answer is $${exact ? show(c.answer) : show(c.answer, 3)}$.

**Check.** Heavier ions, or a higher voltage, carry ions farther; a stronger field or a larger charge brings them in closer. The answer agrees. ✓`,
          `${c.why["zh-CN"]}

所以答案是 $${exact ? show(c.answer) : show(c.answer, 3)}$。

**检验。** 离子越重、电压越高，打得越远；磁场越强、电荷量越大，打得越近。答案与此相符。✓`,
        ),
      }),
      figure: {
        svg: spectrometer({ field, positive: true, radii: [1, 0.8], voltage: "U" }),
        alt: t(
          "A mass spectrometer with two isotopes landing at different distances from the slit.",
          "质谱仪中两种同位素离子打在离狭缝不同距离处。",
        ),
      },
    };
  },
};

/** massSpectrometers teaches the mass spectrometer. */
export const massSpectrometers: TopicDef = {
  id: "mass-spectrometer",
  title: t("The Mass Spectrometer", "质谱仪"),
  summary: t(
    "Follow ions through acceleration and a half circle to the plate, find a mass or specific charge from where they land, and compare isotopes.",
    "分析离子经加速和半圆运动打到底片的过程，由落点求质量或比荷，比较同位素。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["circular-motion-in-a-magnetic-field", "motion-of-charged-particles"],
  encompasses: [
    { topic: "circular-motion-in-a-magnetic-field", weight: 0.3 },
    { topic: "motion-of-charged-particles", weight: 0.2 },
  ],
  intro: t(
    `How do you weigh a single atom? Give it a charge, speed it up through a known voltage, and let a magnetic field bend it round: heavier ions swing wider.

The **mass spectrometer** sorts atoms by mass. It revealed isotopes, and today it identifies drugs, dates rocks and analyses the air on other planets.

In this lesson we follow an ion through the instrument and read masses from where ions land.`,
    `怎样称出单个原子的质量？让它带上电，经已知电压加速，再让磁场把它弯过来：越重的离子绕得越远。

**质谱仪**按质量把原子分开。它揭示了同位素的存在，今天还用来鉴定药物、测定岩石年代、分析其他行星的大气。

这节课跟随离子穿过质谱仪，并由落点求出质量。`,
  ),
  knowledgePoints: [spectrometerRadius, massFromLanding, isotopes],
};

// ---------------------------------------------------------------- the cyclotron

/** MeV is a mega-electronvolt in joules, with e = 1.6 × 10⁻¹⁹ C. */
const MeV = p("1.6").mul(ten(-13));
/** cyclotronIons are the particles cyclotron problems accelerate. */
const cyclotronIons: readonly Particle[] = [proton, deuteron, alpha];

const cyclotronEnergy: KnowledgePointDef = {
  id: "maximum-energy-from-a-cyclotron",
  title: t("The largest energy a cyclotron gives", "回旋加速器的最大动能"),
  explanation: t(
    `A **cyclotron** has two hollow D-shaped electrodes in a uniform field $B$, with an alternating voltage across the gap between them. A particle is accelerated each time it crosses the gap, and inside the Ds it circles on a larger and larger radius. It leaves when its radius reaches the radius $R$ of the Ds:

$$R = \\frac{mv_{\\max}}{qB} \\;\\Rightarrow\\; v_{\\max} = \\frac{qBR}{m}, \\qquad E_{k\\max} = \\frac{1}{2}mv_{\\max}^2 = \\frac{q^2B^2R^2}{2m}.$$

The largest energy depends on $B$ and $R$, **not on the accelerating voltage**: a higher voltage only gets the particle there in fewer turns. One $\\mathrm{MeV}$ is $1.6 \\times 10^{-13}\\ \\mathrm{J}$.

> **Watch out.** $R$ is the radius of the Ds, not their diameter, and it is squared.`,
    `**回旋加速器**由处在匀强磁场 $B$ 中的两个 D 形金属盒组成，两盒间的狭缝上加交变电压。粒子每次经过狭缝都被加速，在 D 形盒内沿半径越来越大的圆周运动。当轨道半径达到 D 形盒半径 $R$ 时粒子被引出：

$$R = \\frac{mv_{\\max}}{qB} \\;\\Rightarrow\\; v_{\\max} = \\frac{qBR}{m}, \\qquad E_{k\\max} = \\frac{1}{2}mv_{\\max}^2 = \\frac{q^2B^2R^2}{2m}.$$

最大动能由 $B$ 和 $R$ 决定，**与加速电压无关**：电压高只是让粒子转更少的圈数就达到这个能量。$1\\ \\mathrm{MeV} = 1.6 \\times 10^{-13}\\ \\mathrm{J}$。

> **注意。** $R$ 是 D 形盒的半径而不是直径，并且要平方。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["J", "MeV", "v", "MeV"] as const);
    const x = rng.pick(cyclotronIons);
    const q = chargeOf(x);
    const B = p(rng.pick(["0.5", "1", "1.5", "2", "0.8"]));
    const R = p(rng.pick(["0.5", "0.6", "1", "0.4", "0.75"]));
    const v = q.mul(B).mul(R).div(x.mass);
    const Ek = q
      .mul(q)
      .mul(B)
      .mul(B)
      .mul(R)
      .mul(R)
      .div(x.mass.mul(Q.of(2)));
    const setup = t(
      `A cyclotron with Ds of radius $${qty(R, "m")}$ in a field of $${qty(B, "T")}$ accelerates ${x.name.en}${massNote(x).en}.`,
      `回旋加速器的 D 形盒半径为 $${qty(R, "m")}$，磁感应强度为 $${qty(B, "T")}$，用来加速${x.name["zh-CN"]}${massNote(x)["zh-CN"]}。`,
    );
    const speed = t(
      `The particle leaves when its radius reaches $R$, so $v_{\\max} = \\frac{qBR}{m} = \\frac{${show(q)} \\times ${show(B)} \\times ${show(R)}}{${show(x.mass)}} = ${qty(v, "m/s")}$.`,
      `粒子轨道半径达到 $R$ 时被引出，$v_{\\max} = \\frac{qBR}{m} = \\frac{${show(q)} \\times ${show(B)} \\times ${show(R)}}{${show(x.mass)}} = ${qty(v, "m/s")}$。`,
    );
    if (ask === "v")
      return quantityProblem({
        prompt: t(`${setup.en} What is the largest speed it reaches?`, `${setup["zh-CN"]}粒子能达到的最大速度是多少？`),
        answer: v,
        unit: "m/s",
        mistakes: [{ value: v.mul(Q.of(2)), why: t("Use the radius of the Ds, not their diameter.", "要用 D 形盒的半径，而不是直径。") }],
        solution: t(
          `${speed.en}

Each crossing of the gap adds energy, but the radius can grow only to that of the Ds.

**Check.** $\\frac{mv}{qB} = ${show(R)}\\ \\mathrm{m} = R$. ✓`,
          `${speed["zh-CN"]}

每次经过狭缝都增加能量，但半径最大只能等于 D 形盒半径。

**检验。** $\\frac{mv}{qB} = ${show(R)}\\ \\mathrm{m} = R$。✓`,
        ),
      });
    const inMeV = ask === "MeV";
    const answer = inMeV ? Ek.div(MeV) : Ek;
    return quantityProblem({
      prompt: t(
        `${setup.en} What is the largest kinetic energy it can be given${inMeV ? ", in MeV" : ""}?`,
        `${setup["zh-CN"]}粒子能获得的最大动能是多少${inMeV ? "（以 MeV 为单位）" : ""}？`,
      ),
      answer,
      unit: inMeV ? "MeV" : "J",
      mistakes: [
        { value: answer.mul(Q.of(4)), why: t("Use the radius of the Ds, not their diameter.", "要用 D 形盒的半径，而不是直径。") },
        {
          value: answer.mul(Q.of(2)),
          why: t("$E_k = \\frac{1}{2}mv^2$: keep the half.", "$E_k = \\frac{1}{2}mv^2$：不要漏掉 $\\frac{1}{2}$。"),
        },
      ],
      solution: t(
        `${speed.en}

So $E_{k\\max} = \\frac{q^2B^2R^2}{2m} = ${qty(Ek, "J")}$${inMeV ? `, which is $\\frac{${show(Ek)}}{1.6 \\times 10^{-13}} = ${show(answer)}\\ \\mathrm{MeV}$` : ""}.

**Check.** The accelerating voltage never entered: it sets how many turns are needed, not the final energy. ✓`,
        `${speed["zh-CN"]}

所以 $E_{k\\max} = \\frac{q^2B^2R^2}{2m} = ${qty(Ek, "J")}$${inMeV ? `，即 $\\frac{${show(Ek)}}{1.6 \\times 10^{-13}} = ${show(answer)}\\ \\mathrm{MeV}$` : ""}。

**检验。** 计算中没有用到加速电压：它只决定需要转多少圈，不影响最终能量。✓`,
      ),
    });
  },
};

const cyclotronFrequency: KnowledgePointDef = {
  id: "frequency-of-a-cyclotron",
  title: t("The frequency of a cyclotron", "回旋加速器的频率"),
  explanation: t(
    `The voltage across the gap must reverse each time the particle comes round to it, so its period must equal the period of the particle's circular motion:

$$T = \\frac{2\\pi m}{qB}, \\qquad f = \\frac{qB}{2\\pi m}.$$

This works because the period **does not depend on the speed**: as the particle speeds up, it moves on a larger circle but takes the same time per turn. The same cyclotron, at the same $B$, needs a different frequency for a particle of different $\\frac{q}{m}$.

> **Watch out.** The voltage's frequency matches the particle's frequency of turning, $f = \\frac{qB}{2\\pi m}$, not twice it, although it crosses the gap twice per turn.`,
    `粒子每转到狭缝处，电压都要恰好反向，所以交变电压的周期必须等于粒子做圆周运动的周期：

$$T = \\frac{2\\pi m}{qB}, \\qquad f = \\frac{qB}{2\\pi m}.$$

这之所以可行，是因为周期**与速度无关**：粒子速度增大后，轨道半径变大，但转一圈的时间不变。同一台回旋加速器在相同的 $B$ 下，加速比荷 $\\frac{q}{m}$ 不同的粒子时需要不同的频率。

> **注意。** 交变电压的频率等于粒子的回旋频率 $f = \\frac{qB}{2\\pi m}$，而不是它的 2 倍，尽管粒子每圈经过狭缝两次。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["f", "B", "T"] as const);
    const x = rng.pick(cyclotronIons);
    const q = chargeOf(x);
    const B = p(rng.pick(["0.5", "1", "1.5", "2", "0.8", "1.2"]));
    const fn = (q.toNumber() * B.toNumber()) / (2 * Math.PI * x.mass.toNumber());
    const f = sci(fn);
    const T = sci(1 / fn);
    const who = t(`${x.name.en}${massNote(x).en}`, `${x.name["zh-CN"]}${massNote(x)["zh-CN"]}`);
    if (ask === "f")
      return quantityProblem({
        prompt: t(
          `A cyclotron in a field of $${qty(B, "T")}$ accelerates ${who.en}. What frequency must the voltage across the gap have?`,
          `回旋加速器的磁感应强度为 $${qty(B, "T")}$，用来加速${who["zh-CN"]}。狭缝间交变电压的频率应为多少？`,
        ),
        answer: f,
        unit: "Hz",
        sigFigs: 3,
        mistakes: [
          {
            value: sci(2 * fn),
            why: t(
              "The voltage reverses twice per turn, so its frequency equals the frequency of turning.",
              "电压每圈反向两次，所以其频率就等于回旋频率。",
            ),
          },
          {
            value: sci(fn * 2 * Math.PI),
            why: t("$f = \\frac{qB}{2\\pi m}$: keep the $2\\pi$.", "$f = \\frac{qB}{2\\pi m}$：不要漏掉 $2\\pi$。"),
          },
        ],
        solution: t(
          `The voltage must keep in step with the particle, whose frequency of turning does not depend on its speed:

$$f = \\frac{qB}{2\\pi m} = \\frac{${show(q)} \\times ${show(B)}}{2\\pi \\times ${show(x.mass)}} ${approx(f, 3)} ${qty(f, "Hz", 3)}.$$

**Check.** The period $\\frac{1}{f} ${approx(T, 3)} ${qty(T, "s", 3)}$ agrees with $T = \\frac{2\\pi m}{qB}$. ✓`,
          `电压必须与粒子同步，而粒子的回旋频率与速度无关：

$$f = \\frac{qB}{2\\pi m} = \\frac{${show(q)} \\times ${show(B)}}{2\\pi \\times ${show(x.mass)}} ${approx(f, 3)} ${qty(f, "Hz", 3)}.$$

**检验。** 周期 $\\frac{1}{f} ${approx(T, 3)} ${qty(T, "s", 3)}$，与 $T = \\frac{2\\pi m}{qB}$ 一致。✓`,
        ),
      });
    if (ask === "T")
      return quantityProblem({
        prompt: t(
          `A cyclotron in a field of $${qty(B, "T")}$ accelerates ${who.en}. What is the period of the voltage across the gap?`,
          `回旋加速器的磁感应强度为 $${qty(B, "T")}$，用来加速${who["zh-CN"]}。狭缝间交变电压的周期是多少？`,
        ),
        answer: T,
        unit: "s",
        sigFigs: 3,
        mistakes: [
          {
            value: sci(1 / fn / 2),
            why: t("The voltage's period equals the whole period of turning.", "交变电压的周期等于粒子回旋的整个周期。"),
          },
        ],
        solution: t(
          `The voltage must reverse each time the particle reaches the gap, every half turn, so its period equals the particle's:

$$T = \\frac{2\\pi m}{qB} = \\frac{2\\pi \\times ${show(x.mass)}}{${show(q)} \\times ${show(B)}} ${approx(T, 3)} ${qty(T, "s", 3)}.$$

**Check.** It does not involve the speed, so it stays in step as the particle speeds up. ✓`,
          `粒子每半圈到达狭缝一次，电压每次都要反向，所以电压的周期等于粒子的回旋周期：

$$T = \\frac{2\\pi m}{qB} = \\frac{2\\pi \\times ${show(x.mass)}}{${show(q)} \\times ${show(B)}} ${approx(T, 3)} ${qty(T, "s", 3)}.$$

**检验。** 周期与速度无关，粒子加速后仍保持同步。✓`,
        ),
      });
    const fGiven = sci(Number(fn.toPrecision(2)));
    const Bneed = sci((2 * Math.PI * x.mass.toNumber() * fGiven.toNumber()) / q.toNumber());
    return quantityProblem({
      prompt: t(
        `A cyclotron's voltage has a frequency of $${qty(fGiven, "Hz")}$. What field makes it accelerate ${who.en}?`,
        `回旋加速器交变电压的频率为 $${qty(fGiven, "Hz")}$。磁感应强度多大时，它能加速${who["zh-CN"]}？`,
      ),
      answer: Bneed,
      unit: "T",
      sigFigs: 3,
      mistakes: [
        {
          value: sci((x.mass.toNumber() * fGiven.toNumber()) / q.toNumber()),
          why: t("$B = \\frac{2\\pi mf}{q}$: keep the $2\\pi$.", "$B = \\frac{2\\pi mf}{q}$：不要漏掉 $2\\pi$。"),
        },
      ],
      solution: t(
        `The particle must turn at the voltage's frequency, $f = \\frac{qB}{2\\pi m}$, so

$$B = \\frac{2\\pi mf}{q} = \\frac{2\\pi \\times ${show(x.mass)} \\times ${show(fGiven)}}{${show(q)}} ${approx(Bneed, 3)} ${qty(Bneed, "T", 3)}.$$

**Check.** $\\frac{qB}{2\\pi m}$ with this field gives back $${show(fGiven)}\\ \\mathrm{Hz}$. ✓`,
        `粒子的回旋频率必须等于电压的频率，$f = \\frac{qB}{2\\pi m}$，所以

$$B = \\frac{2\\pi mf}{q} = \\frac{2\\pi \\times ${show(x.mass)} \\times ${show(fGiven)}}{${show(q)}} ${approx(Bneed, 3)} ${qty(Bneed, "T", 3)}.$$

**检验。** 用这个磁场算 $\\frac{qB}{2\\pi m}$，还原出 $${show(fGiven)}\\ \\mathrm{Hz}$。✓`,
      ),
    });
  },
};

const cyclotronTurns: KnowledgePointDef = {
  id: "turns-in-a-cyclotron",
  title: t("How many turns, and how long", "转多少圈，用多长时间"),
  explanation: t(
    `Each time the particle crosses the gap it gains $qU$, and it crosses **twice per turn**, so each turn adds $2qU$. To reach $E_{k\\max}$ it needs

$$n = \\frac{E_{k\\max}}{2qU}$$

turns, and, ignoring the short time spent in the gap, the time in the Ds is $t = nT$. A higher voltage means fewer turns and less time, but the same final energy.

For a proton, $qU$ in electronvolts is just $U$ in volts: at $20\\ \\mathrm{kV}$ each crossing adds $20\\ \\mathrm{keV}$, each turn $40\\ \\mathrm{keV}$.

> **Watch out.** Two crossings per turn: count $2qU$ for each turn.`,
    `粒子每次经过狭缝获得能量 $qU$，**每转一圈经过狭缝两次**，所以每圈增加 $2qU$。达到 $E_{k\\max}$ 需要转

$$n = \\frac{E_{k\\max}}{2qU}$$

圈，忽略在狭缝中运动的短暂时间，在 D 形盒中运动的总时间 $t = nT$。电压越高，圈数越少，时间越短，但最终能量不变。

对于质子，以电子伏为单位的 $qU$ 就等于以伏为单位的 $U$：电压 $20\\ \\mathrm{kV}$ 时每次加速增加 $20\\ \\mathrm{keV}$，每圈增加 $40\\ \\mathrm{keV}$。

> **注意。** 每圈加速两次：每圈的能量增量是 $2qU$。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["n", "crossings", "time", "n"] as const);
    const charge = rng.pick([1, 2]);
    const name = charge === 1 ? t("protons", "质子") : t("alpha particles", "α 粒子");
    const EkMeV = Q.of(rng.pick([10, 12, 8, 16, 20]));
    const UkV = Q.of(rng.pick([10, 20, 25, 40, 50]));
    const perTurnkeV = UkV.mul(Q.of(2 * charge));
    const n = EkMeV.mul(Q.of(1000)).div(perTurnkeV);
    const setup = t(
      `A cyclotron gives ${name.en} (charge $${charge === 1 ? "e" : "2e"}$) a final energy of $${show(EkMeV)}\\ \\mathrm{MeV}$, with $${show(UkV)}\\ \\mathrm{kV}$ across the gap.`,
      `回旋加速器使${name["zh-CN"]}（电荷量 $${charge === 1 ? "e" : "2e"}$）获得 $${show(EkMeV)}\\ \\mathrm{MeV}$ 的最终能量，狭缝间电压为 $${show(UkV)}\\ \\mathrm{kV}$。`,
    );
    const step = t(
      `Each crossing adds $qU = ${charge === 1 ? "" : "2 \\times "}${show(UkV)}\\ \\mathrm{keV}$, and there are two crossings per turn, so each turn adds $${show(perTurnkeV)}\\ \\mathrm{keV}$. The number of turns is $n = \\frac{${show(EkMeV.mul(Q.of(1000)))}\\ \\mathrm{keV}}{${show(perTurnkeV)}\\ \\mathrm{keV}} = ${show(n)}$.`,
      `每次加速增加 $qU = ${charge === 1 ? "" : "2 \\times "}${show(UkV)}\\ \\mathrm{keV}$，每圈加速两次，所以每圈增加 $${show(perTurnkeV)}\\ \\mathrm{keV}$。圈数 $n = \\frac{${show(EkMeV.mul(Q.of(1000)))}\\ \\mathrm{keV}}{${show(perTurnkeV)}\\ \\mathrm{keV}} = ${show(n)}$。`,
    );
    if (ask === "time") {
      const T = p(rng.pick(["6.5", "1.3", "2.6", "5.2"])).mul(ten(-8));
      const time = n.mul(T);
      return quantityProblem({
        prompt: t(
          `${setup.en} The period of the particles' circular motion is $${qty(T, "s")}$. Ignoring the time in the gap, how long does each particle spend in the cyclotron?`,
          `${setup["zh-CN"]}粒子做圆周运动的周期为 $${qty(T, "s")}$。忽略粒子在狭缝中的运动时间，每个粒子在回旋加速器中运动多长时间？`,
        ),
        answer: time,
        unit: "s",
        mistakes: [
          { value: time.mul(Q.of(2)), why: t("Each turn has two crossings, so it adds $2qU$.", "每圈加速两次，增加 $2qU$。") },
          { value: time.div(Q.of(2)), why: t("Each turn takes a whole period $T$.", "每圈用时一个完整周期 $T$。") },
        ],
        solution: t(
          `${step.en}

Each turn takes one period, so $t = nT = ${show(n)} \\times ${show(T)} = ${qty(time, "s")}$.

**Check.** The period is the same on every turn, as it does not depend on the speed, so the turns simply add. ✓`,
          `${step["zh-CN"]}

每圈用时一个周期，所以 $t = nT = ${show(n)} \\times ${show(T)} = ${qty(time, "s")}$。

**检验。** 周期与速度无关，每圈用时相同，各圈时间直接相加。✓`,
        ),
      });
    }
    const crossings = ask === "crossings";
    const answer = crossings ? n.mul(Q.of(2)) : n;
    return quantityProblem({
      prompt: t(
        `${setup.en} ${crossings ? "How many times is each particle accelerated across the gap?" : "How many turns does each particle make?"}`,
        `${setup["zh-CN"]}${crossings ? "每个粒子被加速多少次？" : "每个粒子要转多少圈？"}`,
      ),
      answer,
      unit: "",
      mistakes: [
        ...(crossings
          ? [{ value: n, why: t("Each turn has two crossings.", "每圈经过狭缝两次。") }]
          : [{ value: n.mul(Q.of(2)), why: t("Each turn has two crossings, so it adds $2qU$.", "每圈加速两次，增加 $2qU$。") }]),
        ...(charge === 2
          ? [
              {
                value: answer.mul(Q.of(2)),
                why: t("An alpha particle carries $2e$, so it gains $2eU$ per crossing.", "α 粒子带电 $2e$，每次加速获得 $2eU$。"),
              },
            ]
          : []),
      ],
      solution: t(
        `${step.en}${crossings ? ` With two crossings per turn, it is accelerated $2n = ${show(answer)}$ times.` : ""}

So the answer is $${show(answer)}$.

**Check.** ${crossings ? `$${show(answer)}$ crossings of $${charge === 1 ? "" : "2 \\times "}${show(UkV)}\\ \\mathrm{keV}$ each` : `$${show(answer)}$ turns of $${show(perTurnkeV)}\\ \\mathrm{keV}$ each`} give $${show(EkMeV)}\\ \\mathrm{MeV}$. ✓`,
        `${step["zh-CN"]}${crossings ? `每圈加速两次，共加速 $2n = ${show(answer)}$ 次。` : ""}

所以答案是 $${show(answer)}$。

**检验。** ${crossings ? `$${show(answer)}$ 次加速，每次 $${charge === 1 ? "" : "2 \\times "}${show(UkV)}\\ \\mathrm{keV}$` : `$${show(answer)}$ 圈，每圈 $${show(perTurnkeV)}\\ \\mathrm{keV}$`}，合计 $${show(EkMeV)}\\ \\mathrm{MeV}$。✓`,
      ),
    });
  },
};

/** cyclotrons teaches the cyclotron. */
export const cyclotrons: TopicDef = {
  id: "cyclotron",
  title: t("The Cyclotron", "回旋加速器"),
  summary: t(
    "Find a cyclotron's largest energy from the radius of its Ds, the frequency its voltage needs, and the number of turns and the time a particle takes.",
    "由 D 形盒半径求回旋加速器的最大动能，求交变电压所需的频率，以及粒子转过的圈数和运动时间。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["circular-motion-in-a-magnetic-field", "motion-of-charged-particles"],
  encompasses: [{ topic: "circular-motion-in-a-magnetic-field", weight: 0.3 }],
  intro: t(
    `A single high voltage is hard to build and dangerous. Lawrence's idea in 1930 was to use a modest voltage again and again: a magnetic field brings the particle round in circles, and it is kicked a little each time it crosses a gap.

The trick works because a particle's period in a field does not depend on its speed. Cyclotrons now make the isotopes for hospital scans and the beams for cancer treatment.

In this lesson we find the energy a cyclotron gives, the frequency it needs, and how many turns a particle makes.`,
    `一个很高的电压既难以产生又危险。劳伦斯在 1930 年想到了一个办法：反复使用一个不太高的电压，用磁场使粒子绕圈，每次经过狭缝时推它一下。

这个办法之所以可行，是因为粒子在磁场中的周期与速度无关。今天，回旋加速器为医院生产显像用的同位素，并提供治疗癌症的粒子束。

这节课求回旋加速器给粒子的能量、所需的频率，以及粒子转过的圈数。`,
  ),
  knowledgePoints: [cyclotronEnergy, cyclotronFrequency, cyclotronTurns],
};

// ---------------------------------------------------------------- the Hall effect

const hallVoltage: KnowledgePointDef = {
  id: "hall-voltage",
  title: t("The Hall voltage, U = Bvd", "霍尔电压 U = Bvd"),
  explanation: t(
    `Let a current flow along a conducting strip in a field $B$ at right angles to it. The moving charges feel a Lorentz force across the strip and pile up on one face, leaving the other face with the opposite charge. The charges build an electric field across the strip until it balances the magnetic force on the carriers that follow:

$$qE = qvB, \\qquad E = \\frac{U_H}{d} \\;\\Rightarrow\\; U_H = Bvd,$$

where $v$ is the carriers' drift speed and $d$ the width between the two faces. This voltage across the strip is the **Hall voltage**.

> **Watch out.** $d$ is the distance between the faces where the voltage is measured, in metres.`,
    `电流沿导体薄片流动，磁场 $B$ 与之垂直。运动电荷受到横向的洛伦兹力，在一个侧面积累，另一侧面带上等量异种电荷。这些电荷在薄片中形成横向电场，直到它对后来的载流子的作用力与洛伦兹力平衡：

$$qE = qvB, \\qquad E = \\frac{U_H}{d} \\;\\Rightarrow\\; U_H = Bvd,$$

$v$ 是载流子定向移动的速度，$d$ 是两个侧面间的距离。两侧面间的这个电压叫作**霍尔电压**。

> **注意。** $d$ 是测电压的两个侧面之间的距离，要用米。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["U", "B", "v"] as const);
    const B = p(rng.pick(["0.2", "0.5", "1", "0.4", "0.8"]));
    const v = p(rng.pick(["2", "5", "0.4", "1.5", "2.5"]));
    const dcm = p(rng.pick(["1", "2", "0.5", "1.5"]));
    const d = dcm.mul(cm);
    const U = B.mul(v).mul(d);
    const UmV = U.div(milli);
    const strip = t(
      `A conducting strip $${show(dcm)}\\ \\mathrm{cm}$ wide carries a current along it in a field at right angles to its face`,
      `宽 $${show(dcm)}\\ \\mathrm{cm}$ 的导体薄片中沿长度方向通有电流，磁场垂直于薄片表面`,
    );
    if (ask === "U")
      return quantityProblem({
        prompt: t(
          `${strip.en}, of $${qty(B, "T")}$. The carriers drift at $${qty(v, "m/s")}$. What is the Hall voltage across the strip, in millivolts?`,
          `${strip["zh-CN"]}，磁感应强度 $${qty(B, "T")}$。载流子定向移动速度为 $${qty(v, "m/s")}$。薄片两侧的霍尔电压是多少毫伏？`,
        ),
        answer: UmV,
        unit: "mV",
        mistakes: [
          { value: UmV.mul(Q.of(100)), why: t("Put the width in metres.", "宽度要用米。") },
          { value: B.mul(v).div(milli), why: t("Multiply by the width: $U_H = Bvd$.", "要乘以宽度：$U_H = Bvd$。") },
        ],
        solution: t(
          `The carriers pile up until the field across the strip balances the magnetic force, $qE = qvB$, so $U_H = Ed = Bvd$.

$$U_H = ${show(B)} \\times ${show(v)} \\times ${show(d)} = ${qty(U, "V")} = ${show(UmV)}\\ \\mathrm{mV}.$$

**Check.** The field across the strip is $\\frac{U_H}{d} = ${show(B.mul(v))}\\ \\mathrm{V/m} = vB$. ✓`,
          `载流子不断积累，直到横向电场力与洛伦兹力平衡，$qE = qvB$，所以 $U_H = Ed = Bvd$。

$$U_H = ${show(B)} \\times ${show(v)} \\times ${show(d)} = ${qty(U, "V")} = ${show(UmV)}\\ \\mathrm{mV}.$$

**检验。** 横向场强 $\\frac{U_H}{d} = ${show(B.mul(v))}\\ \\mathrm{V/m} = vB$。✓`,
        ),
      });
    if (ask === "B")
      return quantityProblem({
        prompt: t(
          `${strip.en}. The carriers drift at $${qty(v, "m/s")}$ and the Hall voltage is $${show(UmV)}\\ \\mathrm{mV}$. How strong is the field?`,
          `${strip["zh-CN"]}。载流子定向移动速度为 $${qty(v, "m/s")}$，霍尔电压为 $${show(UmV)}\\ \\mathrm{mV}$。磁感应强度多大？`,
        ),
        answer: B,
        unit: "T",
        mistakes: [
          { value: B.div(Q.of(100)), why: t("Put the width in metres.", "宽度要用米。") },
          { value: B.mul(ten(3)), why: t("Put the voltage in volts.", "电压要用伏。") },
        ],
        solution: t(
          `From $U_H = Bvd$,

$$B = \\frac{U_H}{vd} = \\frac{${show(U)}}{${show(v)} \\times ${show(d)}} = ${qty(B, "T")}.$$

**Check.** $Bvd = ${show(B)} \\times ${show(v)} \\times ${show(d)} = ${show(U)}\\ \\mathrm{V} = ${show(UmV)}\\ \\mathrm{mV}$. ✓`,
          `由 $U_H = Bvd$，

$$B = \\frac{U_H}{vd} = \\frac{${show(U)}}{${show(v)} \\times ${show(d)}} = ${qty(B, "T")}.$$

**检验。** $Bvd = ${show(B)} \\times ${show(v)} \\times ${show(d)} = ${show(U)}\\ \\mathrm{V} = ${show(UmV)}\\ \\mathrm{mV}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `${strip.en}, of $${qty(B, "T")}$. The Hall voltage is $${show(UmV)}\\ \\mathrm{mV}$. How fast do the carriers drift?`,
        `${strip["zh-CN"]}，磁感应强度 $${qty(B, "T")}$。霍尔电压为 $${show(UmV)}\\ \\mathrm{mV}$。载流子定向移动的速度多大？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: v.div(Q.of(100)), why: t("Put the width in metres.", "宽度要用米。") },
        { value: v.mul(ten(3)), why: t("Put the voltage in volts.", "电压要用伏。") },
      ],
      solution: t(
        `From $U_H = Bvd$,

$$v = \\frac{U_H}{Bd} = \\frac{${show(U)}}{${show(B)} \\times ${show(d)}} = ${qty(v, "m/s")}.$$

**Check.** At this speed $qvB$ balances $qE$ with $E = \\frac{U_H}{d} = ${show(B.mul(v))}\\ \\mathrm{V/m}$. ✓`,
        `由 $U_H = Bvd$，

$$v = \\frac{U_H}{Bd} = \\frac{${show(U)}}{${show(B)} \\times ${show(d)}} = ${qty(v, "m/s")}.$$

**检验。** 在这个速度下，$qvB$ 与 $qE$ 平衡，$E = \\frac{U_H}{d} = ${show(B.mul(v))}\\ \\mathrm{V/m}$。✓`,
      ),
    });
  },
};

/** HallCase is a strip's field, current, carriers and what is asked: the face at higher potential or the face the carriers gather on. */
const hallCases: readonly (readonly ["in" | "out", "left" | "right", "+" | "-", "higher" | "gather"])[] = [
  ["in", "right", "-", "higher"],
  ["out", "right", "+", "higher"],
  ["in", "left", "-", "gather"],
  ["out", "left", "-", "higher"],
  ["in", "right", "+", "gather"],
  ["in", "left", "+", "higher"],
  ["out", "right", "-", "gather"],
  ["in", "right", "+", "higher"],
  ["out", "left", "+", "gather"],
  ["in", "left", "-", "higher"],
  ["out", "right", "-", "higher"],
  ["in", "right", "-", "gather"],
  ["out", "left", "+", "higher"],
  ["in", "left", "+", "gather"],
  ["out", "right", "+", "gather"],
  ["out", "left", "-", "gather"],
];

const hallFace: KnowledgePointDef = {
  id: "which-face-is-at-higher-potential",
  title: t("Which face is at higher potential", "哪个侧面电势高"),
  explanation: t(
    `To find which face of a Hall strip charges up, find the force on the **carriers**. Use the left-hand rule with the fingers along the current: for positive carriers that is the way they move; for electrons, which move against the current, the force comes out the **same way** (both the velocity and the sign are reversed). So the carriers gather on the same face either way.

The difference is the sign of what gathers there:

- **positive** carriers make that face **higher** in potential;
- **electrons** make it **lower**, leaving the opposite face higher.

Metals conduct by electrons; some semiconductors by positive "holes". The sign of the Hall voltage tells which.

> **Watch out.** For electrons the face they gather on is the **lower** one.`,
    `判断霍尔片哪个侧面带电，要先求**载流子**受的力。用左手定则，四指指向电流方向：正载流子就沿这个方向运动；电子逆着电流运动，但它带负电，两次反向后受力方向**相同**。所以无论哪种载流子，都聚集在同一个侧面上。

区别在于聚集的电荷的正负：

- **正**载流子使该侧面电势**高**；
- **电子**使该侧面电势**低**，另一侧面电势高。

金属靠电子导电，有些半导体靠带正电的"空穴"导电。霍尔电压的正负可以区分这两种情况。

> **注意。** 对电子来说，它们聚集的侧面电势**较低**。`,
  ),
  generate(rng) {
    const [field, current, carrier, ask] = rng.cycle(hallCases);
    const force: Dir = cross(current, field);
    const gather = force === "up" ? "M" : "N";
    const other = gather === "M" ? "N" : "M";
    const higher = carrier === "+" ? gather : other;
    const answer = ask === "higher" ? higher : gather;
    const wrongFace = answer === "M" ? "N" : "M";
    const faceText = (f: "M" | "N") => (f === "M" ? t("Face M, the upper face", "上侧面 M") : t("Face N, the lower face", "下侧面 N"));
    const carriers = carrier === "+" ? t("positive carriers (holes)", "正载流子（空穴）") : t("free electrons", "自由电子");
    const neither =
      ask === "higher"
        ? t("Neither: M and N stay at the same potential", "两侧面电势相等")
        : t("Neither: the carriers stay spread evenly", "哪边都不聚集，载流子均匀分布");
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `A strip conducting by ${carriers.en} carries a current ${dirText[current].en} in a field ${dirText[field].en}, as shown. ${ask === "higher" ? "Which face is at the higher potential?" : "On which face do the carriers gather?"}`,
          `靠${carriers["zh-CN"]}导电的薄片中电流${dirText[current]["zh-CN"]}，磁场${dirText[field]["zh-CN"]}，如图所示。${ask === "higher" ? "哪个侧面电势高？" : "载流子聚集在哪个侧面？"}`,
        ),
        correct: faceText(answer),
        wrong: [
          {
            text: faceText(wrongFace),
            why: t(
              "Find the force on the carriers by the left-hand rule, then think about the sign of what gathers.",
              "用左手定则求载流子受力，再考虑聚集的电荷的正负。",
            ),
          },
          {
            text: neither,
            why: t(
              "The Lorentz force pushes the moving carriers across the strip until a Hall voltage balances it.",
              "洛伦兹力把运动的载流子推向一侧，直到霍尔电压与之平衡。",
            ),
          },
        ],
        solution: t(
          `With the field ${dirText[field].en} and the fingers along the current, ${dirText[current].en}, the left-hand rule gives a force ${dirText[force].en} on positive carriers. ${carrier === "-" ? "Electrons move against the current but are negative, so the force on them is the same way. " : ""}The carriers gather on face ${gather}${ask === "higher" ? `, making it ${carrier === "+" ? "positive and higher" : `negative and lower, so face ${other} is higher`}` : ""}.

So the answer is **${faceText(answer).en.toLowerCase()}**.

**Check.** ${carrier === "+" ? "Positive charge gathered on a face raises its potential." : "Negative charge gathered on a face lowers its potential."} ✓`,
          `磁场${dirText[field]["zh-CN"]}，四指指向电流方向（${dirText[current]["zh-CN"]}），由左手定则，正载流子受力${dirText[force]["zh-CN"]}。${carrier === "-" ? "电子逆着电流运动，但带负电，所以受力方向相同。" : ""}载流子聚集在侧面 ${gather}${ask === "higher" ? `，${carrier === "+" ? "使它带正电，电势高" : `使它带负电，电势低，所以侧面 ${other} 电势高`}` : ""}。

所以答案是**${faceText(answer)["zh-CN"]}**。

**检验。** ${carrier === "+" ? "正电荷聚集在某侧面，使其电势升高。" : "负电荷聚集在某侧面，使其电势降低。"}✓`,
        ),
      }),
      figure: {
        svg: hallStrip({ field, current }),
        alt: t(
          `A conducting strip with a current ${dirText[current].en} in a field ${dirText[field].en}; its upper face is M and its lower face N.`,
          `导体薄片中电流${dirText[current]["zh-CN"]}，磁场${dirText[field]["zh-CN"]}；上侧面为 M，下侧面为 N。`,
        ),
      },
    };
  },
};

const hallUses: KnowledgePointDef = {
  id: "flowmeters-and-hall-sensors",
  title: t("Flowmeters and Hall sensors", "电磁流量计与霍尔元件"),
  explanation: t(
    `The same balance $qE = qvB$ has two uses.

- **Electromagnetic flowmeter.** Ions in a liquid flowing at $v$ through a pipe of diameter $D$ in a field $B$ are pushed to opposite sides of the pipe until the voltage between electrodes on the two sides is $U = BvD$. So $v = \\frac{U}{BD}$, and the volume flowing per second is $Q = \\frac{\\pi D^2}{4}\\,v$.
- **Hall sensor.** A small strip with a fixed current gives $U_H \\propto B$, so it measures magnetic fields: doubling the voltage it reads means doubling the field.

> **Watch out.** The flow rate uses the pipe's cross-section $\\frac{\\pi D^2}{4}$, with the diameter, not the radius, squared and divided by 4.`,
    `同样的平衡关系 $qE = qvB$ 有两种应用。

- **电磁流量计。** 液体中的离子以速度 $v$ 流过直径为 $D$、处在磁场 $B$ 中的管道，被推向管道两侧，直到两侧电极间的电压 $U = BvD$。所以 $v = \\frac{U}{BD}$，每秒流过的体积 $Q = \\frac{\\pi D^2}{4}\\,v$。
- **霍尔元件。** 通有恒定电流的小薄片，其 $U_H \\propto B$，可以用来测磁场：读出的电压加倍，磁场就加倍。

> **注意。** 流量要用管道横截面积 $\\frac{\\pi D^2}{4}$，是直径的平方除以 4，而不是半径。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["speed", "flow", "sensor"] as const);
    if (ask === "sensor") {
      const B1 = p(rng.pick(["0.2", "0.05", "0.1", "0.4"]));
      const U1 = Q.of(rng.pick([4, 5, 8, 10, 2]));
      const U2 = U1.mul(p(rng.pick(["1.5", "3", "0.5", "2.5", "0.2"])));
      const B2 = B1.mul(U2).div(U1);
      return quantityProblem({
        prompt: t(
          `A Hall sensor with a fixed current reads $${show(U1)}\\ \\mathrm{mV}$ in a field of $${qty(B1, "T")}$. In another field it reads $${show(U2)}\\ \\mathrm{mV}$. How strong is that field?`,
          `通有恒定电流的霍尔元件在 $${qty(B1, "T")}$ 的磁场中读数为 $${show(U1)}\\ \\mathrm{mV}$，在另一磁场中读数为 $${show(U2)}\\ \\mathrm{mV}$。这个磁场多强？`,
        ),
        answer: B2,
        unit: "T",
        mistakes: [
          { value: B1.mul(U1).div(U2), why: t("$U_H$ is proportional to $B$, not inversely.", "$U_H$ 与 $B$ 成正比，而不是成反比。") },
        ],
        solution: t(
          `With the same current and strip, $U_H = Bvd$ is proportional to $B$, so

$$B_2 = B_1 \\times \\frac{U_2}{U_1} = ${show(B1)} \\times \\frac{${show(U2)}}{${show(U1)}} = ${qty(B2, "T")}.$$

**Check.** ${U2.toNumber() > U1.toNumber() ? "A larger reading means a stronger field." : "A smaller reading means a weaker field."} ✓`,
          `电流和薄片相同时，$U_H = Bvd$ 与 $B$ 成正比，所以

$$B_2 = B_1 \\times \\frac{U_2}{U_1} = ${show(B1)} \\times \\frac{${show(U2)}}{${show(U1)}} = ${qty(B2, "T")}.$$

**检验。** ${U2.toNumber() > U1.toNumber() ? "读数变大，磁场变强。" : "读数变小，磁场变弱。"}✓`,
        ),
      });
    }
    const B = p(rng.pick(["0.1", "0.2", "0.05", "0.5"]));
    const Dcm = p(rng.pick(["10", "20", "5", "8", "4"]));
    const D = Dcm.mul(cm);
    const v = p(rng.pick(["2", "1.5", "0.5", "3", "4"]));
    const U = B.mul(v).mul(D);
    const UmV = U.div(milli);
    const pipe = t(
      `An electromagnetic flowmeter on a pipe $${show(Dcm)}\\ \\mathrm{cm}$ across, in a field of $${qty(B, "T")}$, reads $${show(UmV)}\\ \\mathrm{mV}$ between its electrodes.`,
      `电磁流量计装在直径 $${show(Dcm)}\\ \\mathrm{cm}$ 的管道上，磁感应强度为 $${qty(B, "T")}$，两电极间读数为 $${show(UmV)}\\ \\mathrm{mV}$。`,
    );
    const speedStep = t(
      `The ions are pushed apart until $U = BvD$, so $v = \\frac{U}{BD} = \\frac{${show(U)}}{${show(B)} \\times ${show(D)}} = ${qty(v, "m/s")}$.`,
      `离子被推向两侧，直到 $U = BvD$，所以 $v = \\frac{U}{BD} = \\frac{${show(U)}}{${show(B)} \\times ${show(D)}} = ${qty(v, "m/s")}$。`,
    );
    if (ask === "speed")
      return quantityProblem({
        prompt: t(`${pipe.en} How fast does the liquid flow?`, `${pipe["zh-CN"]}液体的流速多大？`),
        answer: v,
        unit: "m/s",
        mistakes: [
          { value: v.div(Q.of(100)), why: t("Put the diameter in metres.", "直径要用米。") },
          {
            value: v.mul(Q.of(2)),
            why: t("The voltage is across the whole diameter, not the radius.", "电压加在整个直径两端，而不是半径。"),
          },
        ],
        solution: t(
          `${speedStep.en}

Here the liquid plays the part of the Hall strip, with the pipe's diameter as its width.

**Check.** $BvD = ${show(B)} \\times ${show(v)} \\times ${show(D)} = ${show(U)}\\ \\mathrm{V}$, the reading. ✓`,
          `${speedStep["zh-CN"]}

这里液体相当于霍尔片，管道直径相当于薄片宽度。

**检验。** $BvD = ${show(B)} \\times ${show(v)} \\times ${show(D)} = ${show(U)}\\ \\mathrm{V}$，与读数相符。✓`,
        ),
      });
    const flow = sci((Math.PI * D.toNumber() * D.toNumber() * v.toNumber()) / 4);
    return quantityProblem({
      prompt: t(`${pipe.en} What volume of liquid flows through per second?`, `${pipe["zh-CN"]}每秒流过的液体体积是多少？`),
      answer: flow,
      unit: "m^3/s",
      sigFigs: 3,
      mistakes: [
        {
          value: sci(Math.PI * D.toNumber() * D.toNumber() * v.toNumber()),
          why: t("The cross-section is $\\frac{\\pi D^2}{4}$, with the diameter.", "横截面积是 $\\frac{\\pi D^2}{4}$，用的是直径。"),
        },
      ],
      solution: t(
        `${speedStep.en}

The flow rate is the cross-section times the speed: $Q = \\frac{\\pi D^2}{4}\\,v = \\frac{\\pi \\times ${show(D)}^2}{4} \\times ${show(v)} ${approx(flow, 3)} ${qty(flow, "m^3/s", 3)}$.

**Check.** Combining the two steps, $Q = \\frac{\\pi D U}{4B}$ gives the same. ✓`,
        `${speedStep["zh-CN"]}

流量等于横截面积乘以流速：$Q = \\frac{\\pi D^2}{4}\\,v = \\frac{\\pi \\times ${show(D)}^2}{4} \\times ${show(v)} ${approx(flow, 3)} ${qty(flow, "m^3/s", 3)}$。

**检验。** 合并两步，$Q = \\frac{\\pi D U}{4B}$，结果相同。✓`,
      ),
    });
  },
};

/** hallEffect teaches the Hall effect and its uses. */
export const hallEffect: TopicDef = {
  id: "hall-effect",
  title: t("The Hall Effect", "霍尔效应"),
  summary: t(
    "Find the Hall voltage U = Bvd, decide which face of a strip is at higher potential for each kind of carrier, and use the same balance in flowmeters and Hall sensors.",
    "求霍尔电压 U = Bvd，按载流子种类判断薄片哪个侧面电势高，并把同样的平衡关系用于电磁流量计和霍尔元件。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lorentz-force", "uniform-field-and-potential-difference"],
  encompasses: [{ topic: "lorentz-force", weight: 0.2 }],
  intro: t(
    `In 1879 Edwin Hall put a thin strip of gold carrying a current between the poles of a magnet and found a small voltage across it, at right angles to the current.

The magnetic force pushes the moving charges to one side. That voltage now measures fields in phones' compasses and cars' sensors, and tells physicists whether a material conducts by electrons or by holes.

In this lesson we find the Hall voltage, decide which side is higher, and meet the flowmeter and the Hall sensor.`,
    `1879 年，霍尔把一片通电的薄金箔放在磁铁两极之间，发现在与电流垂直的方向上出现了一个小电压。

磁场力把运动电荷推向一侧。今天，这个电压被手机里的电子罗盘和汽车上的传感器用来测磁场，还能告诉物理学家一种材料靠电子还是靠空穴导电。

这节课求霍尔电压，判断哪一侧电势高，并认识电磁流量计和霍尔元件。`,
  ),
  knowledgePoints: [hallVoltage, hallFace, hallUses],
};
