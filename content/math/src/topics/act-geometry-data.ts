import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { type Mark, type PlaneView, type Point, plane, Q, sketch, svgDocument } from "@ga/subject-math";

import { numberProblem, radicalProblem, steps, why } from "../problems.ts";
import { type Reason, reasoned } from "../wrong-reasons.ts";
import { mathText, pickChoice } from "./grade-4-fractions.ts";

// ACT Math, geometry, statistics and probability: conic sections as slices of a cone, areas of regular polygons,
// rhombuses and kites, volumes of cube stacks from their views, spheres and cubes inscribed in each other, systems of a
// linear and a circular inequality, kinds of statistical studies, counts that give a target probability, circle graphs,
// focal distances of conics, sides and opposite angles of triangles, altitudes from the Pythagorean theorem, and packing
// boxes.

/** topic builds a TopicDef with the common fields filled in. */
function topic(
  id: string,
  title: Text,
  summary: Text,
  prerequisites: string[],
  standards: string[],
  knowledgePoints: KnowledgePointDef[],
): TopicDef {
  return {
    id,
    title,
    summary,
    prerequisites,
    encompasses: [],
    xp: 10,
    standards: standards.map((s) => `CCSS.${s}`),
    knowledgePoints,
  };
}

/** kp builds a KnowledgePointDef. */
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem, figure?: Figure): KnowledgePointDef {
  return figure ? { id, title, explanation, figure, generate } : { id, title, explanation, generate };
}

/** r rounds a coordinate to one decimal place. */
const r = (v: number) => Math.round(v * 10) / 10;

/** Mistake is a wrong value with what to say about it. */
type Mistake = ReturnType<typeof why>;

/** key writes a mistake's value in LaTeX, so equal values compare equal. */
const key = (m: Mistake) => (typeof m.value === "number" ? Q.of(m.value, 1) : m.value).toLatex();

/** firsts keeps the first mistake with each value. */
const firsts = (m: Mistake, i: number, all: readonly Mistake[]): boolean => all.findIndex((n) => key(n) === key(m)) === i;

/** because says what is wrong with a choice option. */
const because = (option: Text, en: string, zh: string): Reason => [option.en, en, zh];

// ---------------------------------------------------------------------------
// Conic sections

/** conicNames are the curves a plane cuts from a double cone away from its vertex. */
const conicNames = [
  t("A circle", "圆"),
  t("An ellipse that is not a circle", "不是圆的椭圆"),
  t("A parabola", "抛物线"),
  t("A hyperbola", "双曲线"),
] as const;

/** degenerateNames are the figures a plane cuts from a double cone through its vertex. */
const degenerateNames = [
  t("A single point", "一个点"),
  t("A single line", "一条直线"),
  t("Two intersecting lines", "两条相交直线"),
] as const;

/** conicSectionsAsSlicesOfACone names the curve a plane cuts from a double cone by comparing angles. */
export const conicSectionsAsSlicesOfACone: TopicDef = {
  ...topic(
    "conic-sections-as-slices-of-a-cone",
    t("Naming the Curve Cut by a Plane Through a Right Circular Cone", "说出平面截直圆锥所得的曲线"),
    t(
      "Name the circle, ellipse, parabola or hyperbola a plane cuts from a double cone by comparing the angle of the plane with the angle of the cone, and the point or lines it cuts through the vertex.",
      "比较平面与圆锥的角度，说出平面截双圆锥所得的圆、椭圆、抛物线或双曲线，以及平面过顶点时截得的点或直线。",
    ),
    ["cross-sections-of-three-dimensional-shapes", "introduction-to-ellipses"],
    ["G-GMD.B.4", "G-GPE.A.1"],
    [
      kp(
        "naming-the-conic-section",
        t("Naming the conic section", "说出截得的圆锥曲线"),
        t(
          "A double cone is made by spinning a line about an axis it crosses; let each side make the angle $\\alpha$ with the axis. A plane that misses the vertex and makes the angle $\\theta$ with the axis cuts a **circle** if $\\theta = 90^{\\circ}$, an **ellipse** if $\\alpha < \\theta < 90^{\\circ}$, a **parabola** if $\\theta = \\alpha$ (the plane is parallel to a side), and a **hyperbola** if $\\theta < \\alpha$, since then the plane cuts both halves of the cone.\n\n> **Watch out.** Compare $\\theta$ with $\\alpha$, not only with $90^{\\circ}$: with $\\alpha = 30^{\\circ}$, a plane at $\\theta = 20^{\\circ}$ cuts a hyperbola, not an ellipse, because it is steeper than the sides.",
          "把一条直线绕与它相交的轴旋转就得到双圆锥；设每条母线与轴的夹角为 $\\alpha$。一个不过顶点、与轴成 $\\theta$ 角的平面，当 $\\theta = 90^{\\circ}$ 时截得**圆**，当 $\\alpha < \\theta < 90^{\\circ}$ 时截得**椭圆**，当 $\\theta = \\alpha$（平面与一条母线平行）时截得**抛物线**，当 $\\theta < \\alpha$ 时截得**双曲线**，因为此时平面截到圆锥的上下两部分。\n\n> **注意。** 要把 $\\theta$ 与 $\\alpha$ 比较，而不只是与 $90^{\\circ}$ 比较：$\\alpha = 30^{\\circ}$ 时，$\\theta = 20^{\\circ}$ 的平面截得双曲线而不是椭圆，因为它比母线更陡。",
        ),
        (rng) => {
          const alpha = rng.pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65]);
          const kind = rng.int(0, 3);
          const theta = [90, rng.int(alpha / 5 + 1, 17) * 5, alpha, rng.int(0, alpha / 5 - 1) * 5][kind]!;
          const reason = [
            t("the plane is perpendicular to the axis", "平面垂直于轴"),
            t(`$${alpha}^{\\circ} < ${theta}^{\\circ} < 90^{\\circ}$`, `$${alpha}^{\\circ} < ${theta}^{\\circ} < 90^{\\circ}$`),
            t("the plane is parallel to a side of the cone", "平面平行于圆锥的一条母线"),
            t(
              `$${theta}^{\\circ} < ${alpha}^{\\circ}$, which makes the plane cut both halves of the cone`,
              `$${theta}^{\\circ} < ${alpha}^{\\circ}$，平面截到圆锥的上下两部分`,
            ),
          ][kind]!;
          const here = t(
            `here $\\theta = ${theta}^{\\circ}$ and $\\alpha = ${alpha}^{\\circ}$`,
            `这里 $\\theta = ${theta}^{\\circ}$，$\\alpha = ${alpha}^{\\circ}$`,
          );
          const needs = [
            t(
              "A circle needs the plane perpendicular to the axis, $\\theta = 90^{\\circ}$",
              "圆要求平面垂直于轴，即 $\\theta = 90^{\\circ}$",
            ),
            t(
              "An ellipse that is not a circle needs $\\alpha < \\theta < 90^{\\circ}$",
              "不是圆的椭圆要求 $\\alpha < \\theta < 90^{\\circ}$",
            ),
            t("A parabola needs the plane parallel to a side, $\\theta = \\alpha$", "抛物线要求平面平行于一条母线，即 $\\theta = \\alpha$"),
            t(
              "A hyperbola needs $\\theta < \\alpha$, so that the plane cuts both halves",
              "双曲线要求 $\\theta < \\alpha$，使平面截到上下两部分",
            ),
          ];
          return reasoned(
            pickChoice(
              rng,
              t(
                `Each side of a double cone makes a $${alpha}^{\\circ}$ angle with its axis. A plane that does not pass through the vertex makes a $${theta}^{\\circ}$ angle with the axis. What curve does the plane cut from the cone?`,
                `双圆锥的每条母线与轴成 $${alpha}^{\\circ}$ 角。一个不过顶点的平面与轴成 $${theta}^{\\circ}$ 角。这个平面截圆锥得到什么曲线？`,
              ),
              conicNames[kind]!,
              conicNames.filter((_, i) => i !== kind),
              t(
                `**Step 1: compare the angles.** The plane makes $\\theta = ${theta}^{\\circ}$ with the axis and each side makes $\\alpha = ${alpha}^{\\circ}$, so ${reason.en}.\n\n**Step 2: name the curve.** The plane misses the vertex, so the curve is ${conicNames[kind]!.en.toLowerCase()}.\n\n**Check.** Of the four conditions $\\theta = 90^{\\circ}$, $\\alpha < \\theta < 90^{\\circ}$, $\\theta = \\alpha$ and $\\theta < \\alpha$, exactly one holds for $\\theta = ${theta}^{\\circ}$ and $\\alpha = ${alpha}^{\\circ}$, the one for ${conicNames[kind]!.en.toLowerCase()}.`,
                `**第一步：比较角度。** 平面与轴成 $\\theta = ${theta}^{\\circ}$，每条母线与轴成 $\\alpha = ${alpha}^{\\circ}$，所以${reason["zh-CN"]}。\n\n**第二步：说出曲线。** 平面不过顶点，所以截得的曲线是${conicNames[kind]!["zh-CN"]}。\n\n**检验。** 四个条件 $\\theta = 90^{\\circ}$、$\\alpha < \\theta < 90^{\\circ}$、$\\theta = \\alpha$、$\\theta < \\alpha$ 中，对 $\\theta = ${theta}^{\\circ}$、$\\alpha = ${alpha}^{\\circ}$ 恰有一个成立，就是${conicNames[kind]!["zh-CN"]}的条件。`,
              ),
            ),
            conicNames.flatMap((c, i) =>
              i === kind ? [] : [because(c, `${needs[i]!.en}; ${here.en}.`, `${needs[i]!["zh-CN"]}；${here["zh-CN"]}。`)],
            ),
          );
        },
      ),
      kp(
        "slices-through-the-vertex",
        t("Slices through the vertex", "过顶点的截面"),
        t(
          "A plane through the vertex gives a **degenerate** conic. Using the same angles, if $\\theta > \\alpha$ the plane meets the cone only at the vertex, a single **point**. If $\\theta = \\alpha$ it touches the cone along one side, a single **line**. If $\\theta < \\alpha$ it cuts the cone along **two intersecting lines** through the vertex.\n\n> **Watch out.** A plane through the vertex never cuts a curve: with $\\alpha = 40^{\\circ}$, a plane through the vertex at $\\theta = 40^{\\circ}$ gives a single line, not a parabola.",
          "过顶点的平面截得的是**退化**的圆锥曲线。用同样的角度记号，若 $\\theta > \\alpha$，平面只在顶点处与圆锥相交，得到一个**点**；若 $\\theta = \\alpha$，平面沿一条母线与圆锥相切，得到一条**直线**；若 $\\theta < \\alpha$，平面沿过顶点的**两条相交直线**截圆锥。\n\n> **注意。** 过顶点的平面截不出曲线：$\\alpha = 40^{\\circ}$ 时，过顶点且 $\\theta = 40^{\\circ}$ 的平面截得一条直线，不是抛物线。",
        ),
        (rng) => {
          const alpha = rng.pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65]);
          const kind = rng.int(0, 2);
          const theta = [rng.int(alpha / 5 + 1, 18) * 5, alpha, rng.int(0, alpha / 5 - 1) * 5][kind]!;
          const options = [...degenerateNames, conicNames[2 + (kind === 2 ? 1 : 0)]!];
          const here = t(
            `here $\\theta = ${theta}^{\\circ}$ and $\\alpha = ${alpha}^{\\circ}$`,
            `这里 $\\theta = ${theta}^{\\circ}$，$\\alpha = ${alpha}^{\\circ}$`,
          );
          const needs = [
            t("A single point needs $\\theta > \\alpha$", "一个点要求 $\\theta > \\alpha$"),
            t("A single line needs $\\theta = \\alpha$", "一条直线要求 $\\theta = \\alpha$"),
            t("Two intersecting lines need $\\theta < \\alpha$", "两条相交直线要求 $\\theta < \\alpha$"),
          ];
          const relation = [
            `${theta}^{\\circ} > ${alpha}^{\\circ}`,
            `${theta}^{\\circ} = ${alpha}^{\\circ}`,
            `${theta}^{\\circ} < ${alpha}^{\\circ}`,
          ][kind]!;
          return reasoned(
            pickChoice(
              rng,
              t(
                `Each side of a double cone makes a $${alpha}^{\\circ}$ angle with its axis. A plane through the vertex makes a $${theta}^{\\circ}$ angle with the axis. What does the plane cut from the cone?`,
                `双圆锥的每条母线与轴成 $${alpha}^{\\circ}$ 角。一个过顶点的平面与轴成 $${theta}^{\\circ}$ 角。这个平面截圆锥得到什么？`,
              ),
              degenerateNames[kind]!,
              options.filter((o) => o !== degenerateNames[kind]),
              t(
                `**Step 1: the plane passes through the vertex.** So the slice is degenerate: a point, a line or two lines, never a curve.\n\n**Step 2: compare the angles.** $${relation}$, so ${["$\\theta > \\alpha$ and the plane meets the cone only at the vertex", "$\\theta = \\alpha$ and the plane touches the cone along one side", "$\\theta < \\alpha$ and the plane cuts the cone along two lines through the vertex"][kind]}: ${degenerateNames[kind]!.en.toLowerCase()}.\n\n**Check.** Sliding the plane parallel to itself, away from the vertex, would give ${[theta === 90 ? "a circle" : "an ellipse", "a parabola", "a hyperbola"][kind]}, which shrinks to ${degenerateNames[kind]!.en.toLowerCase()} as the plane moves back to the vertex.`,
                `**第一步：平面过顶点。** 所以截面是退化的：一个点、一条直线或两条直线，而不是曲线。\n\n**第二步：比较角度。** $${relation}$，所以${["$\\theta > \\alpha$，平面只在顶点处与圆锥相交", "$\\theta = \\alpha$，平面沿一条母线与圆锥相切", "$\\theta < \\alpha$，平面沿过顶点的两条直线截圆锥"][kind]}：${degenerateNames[kind]!["zh-CN"]}。\n\n**检验。** 把平面沿自身平行移开、使它不过顶点，会得到${[theta === 90 ? "圆" : "椭圆", "抛物线", "双曲线"][kind]}；平面移回顶点时它就缩成${degenerateNames[kind]!["zh-CN"]}。`,
              ),
            ),
            [
              ...degenerateNames.flatMap((c, i) =>
                i === kind ? [] : [because(c, `${needs[i]!.en}; ${here.en}.`, `${needs[i]!["zh-CN"]}；${here["zh-CN"]}。`)],
              ),
              ...[conicNames[2]!, conicNames[3]!].map((c) =>
                because(
                  c,
                  "A curve comes only from a plane that misses the vertex; this plane passes through it.",
                  "只有不过顶点的平面才截得曲线；这个平面过顶点。",
                ),
              ),
            ],
          );
        },
      ),
    ],
  ),
  intro: t(
    "Each side of a double cone makes a $30^{\\circ}$ angle with its axis, and a plane that misses the vertex makes a $60^{\\circ}$ angle with the axis. Since $30^{\\circ} < 60^{\\circ} < 90^{\\circ}$, the plane cuts an ellipse that is not a circle.\n\nCheck: $60^{\\circ}$ is not $90^{\\circ}$, so it is not a circle; it is not $30^{\\circ}$, so it is not a parabola; and it is not less than $30^{\\circ}$, so it is not a hyperbola.\n\nIn this lesson we name the circle, ellipse, parabola or hyperbola a plane cuts from a double cone by comparing the angle of the plane with the angle of the cone, and the point or lines it cuts through the vertex.",
    "双圆锥的每条母线与轴成 $30^{\\circ}$ 角，一个不过顶点的平面与轴成 $60^{\\circ}$ 角。因为 $30^{\\circ} < 60^{\\circ} < 90^{\\circ}$，平面截得不是圆的椭圆。\n\n检验：$60^{\\circ}$ 不是 $90^{\\circ}$，所以不是圆；不是 $30^{\\circ}$，所以不是抛物线；也不小于 $30^{\\circ}$，所以不是双曲线。\n\n本课我们比较平面与圆锥的角度，说出平面截双圆锥所得的圆、椭圆、抛物线或双曲线，以及平面过顶点时截得的点或直线。",
  ),
};

// ---------------------------------------------------------------------------
// Areas of plane figures

/** polygonNames are regular polygons by number of sides. */
const polygonNames = [
  { n: 5, en: "pentagon", zh: "正五边形" },
  { n: 6, en: "hexagon", zh: "正六边形" },
  { n: 8, en: "octagon", zh: "正八边形" },
  { n: 10, en: "decagon", zh: "正十边形" },
  { n: 12, en: "dodecagon", zh: "正十二边形" },
] as const;

/** regularPolygonFigure draws a regular n-gon cut by segments from its center into n congruent triangles, with the apothem a to the bottom side of side s. */
function regularPolygonFigure(n: number, alt: Text): Figure {
  const at = (k: number): Point => {
    const d = -Math.PI / 2 - Math.PI / n + (2 * Math.PI * k) / n;
    return [3 * Math.cos(d), 3 * Math.sin(d)];
  };
  const pts = Array.from({ length: n }, (_, k) => at(k));
  const m: Point = [0, pts[0]![1]];
  const marks: Mark[] = [
    { kind: "polygon", points: pts },
    ...pts.map((p): Mark => ({ kind: "segment", a: [0, 0], b: p, dashed: true })),
    { kind: "segment", a: [0, 0], b: m, accent: true },
    { kind: "right", vertex: m, from: pts[1]!, to: [0, 0] },
    { kind: "dot", at: [0, 0] },
    { kind: "label", at: [0, m[1] / 2], text: "a", dir: "e", italic: true },
    { kind: "side", a: pts[0]!, b: pts[1]!, text: "s" },
  ];
  return { svg: sketch(marks), alt };
}

/** areasOfRegularPolygons finds areas of regular polygons from the apothem and the perimeter. */
export const areasOfRegularPolygons: TopicDef = {
  ...topic(
    "areas-of-regular-polygons",
    t("Finding the Area of a Regular Polygon From the Center-to-Side Distance", "由中心到边的距离求正多边形的面积"),
    t(
      "Find the area of a regular polygon as half the apothem times the perimeter, and the area of a regular hexagon from its side or apothem.",
      "用边心距与周长之积的一半求正多边形的面积，并由边长或边心距求正六边形的面积。",
    ),
    ["regular-polygons", "areas-of-triangles", "thirty-sixty-ninety-triangles"],
    ["G-MG.A.1", "7.G.B.6"],
    [
      kp(
        "area-from-the-apothem",
        t("Area from the apothem and the perimeter", "由边心距和周长求面积"),
        t(
          "The **apothem** of a regular polygon is the distance from its center to a side; it meets the side at a right angle. Segments from the center to the vertices cut an $n$-gon with side $s$ into $n$ congruent triangles, each with base $s$ and height the apothem $a$. So the area is $n \\cdot \\frac{1}{2} s a = \\frac{1}{2} a P$, where $P = ns$ is the perimeter. A regular octagon with side $10$ and apothem $12.1$ has area $\\frac{1}{2}(12.1)(80) = 484$.\n\n> **Watch out.** Multiply the apothem by the perimeter, not by one side: a pentagon with side $10$ and apothem $6.9$ has area $\\frac{1}{2}(6.9)(50) = 172.5$, not $\\frac{1}{2}(6.9)(10) = 34.5$.",
          "正多边形的**边心距**是中心到一边的距离，它与该边垂直。从中心到各顶点的线段把边长为 $s$ 的正 $n$ 边形分成 $n$ 个全等三角形，每个三角形的底为 $s$，高为边心距 $a$。所以面积为 $n \\cdot \\frac{1}{2} s a = \\frac{1}{2} a P$，其中 $P = ns$ 是周长。边长为 $10$、边心距为 $12.1$ 的正八边形，面积为 $\\frac{1}{2}(12.1)(80) = 484$。\n\n> **注意。** 边心距要乘周长，不是乘一条边：边长为 $10$、边心距为 $6.9$ 的正五边形，面积为 $\\frac{1}{2}(6.9)(50) = 172.5$，不是 $\\frac{1}{2}(6.9)(10) = 34.5$。",
        ),
        (rng) => {
          const p = rng.pick(polygonNames);
          const s = rng.int(2, 20);
          const a = Q.of(Math.round((s / (2 * Math.tan(Math.PI / p.n))) * 10), 10);
          const per = p.n * s;
          const answer = a.mul(Q.of(per)).div(Q.of(2));
          const askPer = rng.bool(0.3);
          return numberProblem({
            prompt: askPer
              ? t(
                  `A regular ${p.en} has perimeter $${per}$ and apothem $${a.toLatex()}$. What is its area?`,
                  `一个${p.zh}的周长为 $${per}$，边心距为 $${a.toLatex()}$。它的面积是多少？`,
                )
              : t(
                  `A regular ${p.en} has side length $${s}$ and apothem $${a.toLatex()}$. What is its area?`,
                  `一个${p.zh}的边长为 $${s}$，边心距为 $${a.toLatex()}$。它的面积是多少？`,
                ),
            answer,
            form: "decimal",
            mistakes: [
              why(
                a.mul(Q.of(per)),
                `This is the apothem times the perimeter without the $\\frac{1}{2}$; each triangle is half of $s \\cdot a$.`,
                `这是边心距乘周长，漏了 $\\frac{1}{2}$；每个三角形是 $s \\cdot a$ 的一半。`,
              ),
              why(
                a.mul(Q.of(s)).div(Q.of(2)),
                `This is the area of one of the $${p.n}$ triangles; multiply by $${p.n}$.`,
                `这是 $${p.n}$ 个三角形中一个的面积；还要乘 $${p.n}$。`,
              ),
              why(
                a.mul(Q.of(s)),
                `This multiplies the apothem by one side; use the perimeter $${per}$ and halve.`,
                `这里边心距只乘了一条边；应乘周长 $${per}$ 再除以 $2$。`,
              ),
              why(
                Q.of(s * s * p.n, 2),
                `This uses the side $${s}$ in place of the apothem $${a.toLatex()}$.`,
                `这里用边长 $${s}$ 代替了边心距 $${a.toLatex()}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the perimeter.** ${askPer ? `The perimeter is given, $P = ${per}$.` : `$P = ${p.n} \\cdot ${s} = ${per}$.`}\n\n**Step 2: the area.** $\\frac{1}{2} a P = \\frac{1}{2}(${a.toLatex()})(${per}) = ${answer.toLatex()}$.\n\n**Check.** The $${p.n}$ triangles each have area $\\frac{1}{2}(${s})(${a.toLatex()}) = ${a.mul(Q.of(s)).div(Q.of(2)).toLatex()}$, and $${p.n} \\cdot ${a.mul(Q.of(s)).div(Q.of(2)).toLatex()} = ${answer.toLatex()}$.`,
              `**第一步：周长。** ${askPer ? `周长已知，$P = ${per}$。` : `$P = ${p.n} \\cdot ${s} = ${per}$。`}\n\n**第二步：面积。** $\\frac{1}{2} a P = \\frac{1}{2}(${a.toLatex()})(${per}) = ${answer.toLatex()}$。\n\n**检验。** $${p.n}$ 个三角形每个面积为 $\\frac{1}{2}(${s})(${a.toLatex()}) = ${a.mul(Q.of(s)).div(Q.of(2)).toLatex()}$，$${p.n} \\cdot ${a.mul(Q.of(s)).div(Q.of(2)).toLatex()} = ${answer.toLatex()}$。`,
            ),
          });
        },
        regularPolygonFigure(
          8,
          t(
            "A regular octagon with side s, cut by dashed segments from its center into 8 congruent triangles. The apothem a runs from the center to the middle of the bottom side, meeting it at a right angle, and is the height of each triangle.",
            "一个边长为 s 的正八边形，被从中心出发的虚线分成 8 个全等三角形。边心距 a 从中心垂直连到底边中点，是每个三角形的高。",
          ),
        ),
      ),
      kp(
        "area-of-a-regular-hexagon",
        t("The area of a regular hexagon", "正六边形的面积"),
        t(
          "Segments from the center cut a regular hexagon with side $s$ into $6$ equilateral triangles with side $s$. Each has area $\\frac{\\sqrt{3}}{4} s^{2}$, so the hexagon has area $\\frac{3\\sqrt{3}}{2} s^{2}$. The apothem is the height of one of these triangles, $\\frac{\\sqrt{3}}{2} s$, so an apothem of $a\\sqrt{3}$ means a side of $2a$. A hexagon with side $4$ has area $\\frac{3\\sqrt{3}}{2} \\cdot 16 = 24\\sqrt{3}$.\n\n> **Watch out.** Square the side before multiplying: a hexagon with side $2$ has area $\\frac{3\\sqrt{3}}{2} \\cdot 4 = 6\\sqrt{3}$, not $\\frac{3\\sqrt{3}}{2} \\cdot 2 = 3\\sqrt{3}$.",
          "从中心出发的线段把边长为 $s$ 的正六边形分成 $6$ 个边长为 $s$ 的等边三角形。每个面积为 $\\frac{\\sqrt{3}}{4} s^{2}$，所以正六边形的面积为 $\\frac{3\\sqrt{3}}{2} s^{2}$。边心距是其中一个三角形的高 $\\frac{\\sqrt{3}}{2} s$，所以边心距为 $a\\sqrt{3}$ 意味着边长为 $2a$。边长为 $4$ 的正六边形面积为 $\\frac{3\\sqrt{3}}{2} \\cdot 16 = 24\\sqrt{3}$。\n\n> **注意。** 边长要先平方再相乘：边长为 $2$ 的正六边形面积为 $\\frac{3\\sqrt{3}}{2} \\cdot 4 = 6\\sqrt{3}$，不是 $\\frac{3\\sqrt{3}}{2} \\cdot 2 = 3\\sqrt{3}$。",
        ),
        (rng) => {
          const fromApothem = rng.bool(0.4);
          const a = rng.int(1, 12);
          const s = fromApothem ? 2 * a : rng.int(2, 24);
          const k = Q.of(3 * s * s, 2);
          return numberProblem({
            prompt: fromApothem
              ? t(
                  `A regular hexagon has apothem $${a === 1 ? "" : a}\\sqrt{3}$. Its area is $k\\sqrt{3}$. What is the value of $k$?`,
                  `一个正六边形的边心距为 $${a === 1 ? "" : a}\\sqrt{3}$，面积为 $k\\sqrt{3}$。求 $k$ 的值。`,
                )
              : t(
                  `A regular hexagon has side length $${s}$. Its area is $k\\sqrt{3}$. What is the value of $k$?`,
                  `一个正六边形的边长为 $${s}$，面积为 $k\\sqrt{3}$。求 $k$ 的值。`,
                ),
            answer: k,
            form: "fraction",
            mistakes: [
              why(
                Q.of(s * s, 4),
                `This is one of the six equilateral triangles, $\\frac{\\sqrt{3}}{4} \\cdot ${s}^{2}$; multiply by $6$.`,
                `这是六个等边三角形中的一个，$\\frac{\\sqrt{3}}{4} \\cdot ${s}^{2}$；还要乘 $6$。`,
              ),
              why(
                Q.of(6 * s * s),
                `This is $6 \\cdot ${s}^{2}$, six triangles without the factor $\\frac{1}{4}$ of $\\frac{\\sqrt{3}}{4} s^{2}$.`,
                `这是 $6 \\cdot ${s}^{2}$，六个三角形漏了 $\\frac{\\sqrt{3}}{4} s^{2}$ 中的 $\\frac{1}{4}$。`,
              ),
              why(
                Q.of(3 * s * s),
                `This is $3 \\cdot ${s}^{2}$, missing the $\\frac{1}{2}$ of $\\frac{3\\sqrt{3}}{2} s^{2}$.`,
                `这是 $3 \\cdot ${s}^{2}$，漏了 $\\frac{3\\sqrt{3}}{2} s^{2}$ 中的 $\\frac{1}{2}$。`,
              ),
              fromApothem
                ? why(
                    Q.of(3 * a * a, 2),
                    `This uses $${a}$ as the side; the apothem $\\frac{\\sqrt{3}}{2} s$ gives the side $s = 2 \\cdot ${a} = ${s}$.`,
                    `这里把 $${a}$ 当成了边长；由边心距 $\\frac{\\sqrt{3}}{2} s$ 得边长 $s = 2 \\cdot ${a} = ${s}$。`,
                  )
                : why(
                    Q.of(3 * a * a, 2),
                    `This is $\\frac{3}{2} \\cdot ${a}^{2}$, the value for a side of $${a}$, not $${s}$.`,
                    `这是 $\\frac{3}{2} \\cdot ${a}^{2}$，是边长为 $${a}$ 时的值，不是 $${s}$。`,
                  ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the side.** ${fromApothem ? `The apothem is the height of an equilateral triangle, $\\frac{\\sqrt{3}}{2} s = ${a === 1 ? "" : a}\\sqrt{3}$, so $s = ${s}$.` : `The side is $s = ${s}$.`} The hexagon is $6$ equilateral triangles with side $${s}$.\n\n**Step 2: the area.** $6 \\cdot \\frac{\\sqrt{3}}{4} \\cdot ${s}^{2} = \\frac{3\\sqrt{3}}{2} \\cdot ${s * s} = ${k.toLatex()}\\sqrt{3}$, so $k = ${k.toLatex()}$.\n\n**Check.** One triangle has area $\\frac{${s * s}}{4}\\sqrt{3}$, and $6 \\cdot \\frac{${s * s}}{4} = ${k.toLatex()}$.`,
              `**第一步：边长。** ${fromApothem ? `边心距是等边三角形的高，$\\frac{\\sqrt{3}}{2} s = ${a === 1 ? "" : a}\\sqrt{3}$，所以 $s = ${s}$。` : `边长 $s = ${s}$。`}正六边形由 $6$ 个边长为 $${s}$ 的等边三角形组成。\n\n**第二步：面积。** $6 \\cdot \\frac{\\sqrt{3}}{4} \\cdot ${s}^{2} = \\frac{3\\sqrt{3}}{2} \\cdot ${s * s} = ${k.toLatex()}\\sqrt{3}$，所以 $k = ${k.toLatex()}$。\n\n**检验。** 一个三角形面积为 $\\frac{${s * s}}{4}\\sqrt{3}$，$6 \\cdot \\frac{${s * s}}{4} = ${k.toLatex()}$。`,
            ),
          });
        },
        regularPolygonFigure(
          6,
          t(
            "A regular hexagon with side s, cut by dashed segments from its center into 6 equilateral triangles with side s. The apothem a is the height of one of them, from the center to the middle of the bottom side.",
            "一个边长为 s 的正六边形，被从中心出发的虚线分成 6 个边长为 s 的等边三角形。边心距 a 是其中一个三角形的高，从中心连到底边中点。",
          ),
        ),
      ),
    ],
  ),
  intro: t(
    "A regular hexagon has side $6$ and apothem $5.2$. Its perimeter is $6 \\cdot 6 = 36$, so its area is $\\frac{1}{2} a P = \\frac{1}{2}(5.2)(36) = 93.6$.\n\nCheck: the six triangles from the center each have area $\\frac{1}{2}(6)(5.2) = 15.6$, and $6 \\cdot 15.6 = 93.6$.\n\nIn this lesson we find the area of a regular polygon as half the apothem times the perimeter, and the area of a regular hexagon from its side or apothem.",
    "一个正六边形的边长为 $6$，边心距为 $5.2$。周长为 $6 \\cdot 6 = 36$，所以面积为 $\\frac{1}{2} a P = \\frac{1}{2}(5.2)(36) = 93.6$。\n\n检验：从中心分出的六个三角形每个面积为 $\\frac{1}{2}(6)(5.2) = 15.6$，$6 \\cdot 15.6 = 93.6$。\n\n本课我们用边心距与周长之积的一半求正多边形的面积，并由边长或边心距求正六边形的面积。",
  ),
};

/** halfDiagonals are pairs of half-diagonals of a rhombus whose sides are whole numbers. */
const halfDiagonals = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
  [12, 16, 20],
  [7, 24, 25],
  [15, 20, 25],
] as const;

/** areasOfRhombusesAndKites finds areas of rhombuses and kites from their perpendicular diagonals. */
export const areasOfRhombusesAndKites: TopicDef = {
  ...topic(
    "areas-of-rhombuses-and-kites",
    t("Finding the Area of a Rhombus or Kite From Its Perpendicular Diagonals", "由互相垂直的对角线求菱形或筝形的面积"),
    t(
      "Find the area of a rhombus or kite as half the product of its perpendicular diagonals, work back to a diagonal, and find the side of a rhombus from its diagonals.",
      "用互相垂直的两条对角线之积的一半求菱形或筝形的面积，由面积反求对角线，并由对角线求菱形的边长。",
    ),
    ["rectangles-rhombuses-and-squares", "areas-of-triangles", "the-pythagorean-theorem"],
    ["G-MG.A.1", "7.G.B.6"],
    [
      kp(
        "area-from-the-diagonals",
        t("Area from the diagonals", "由对角线求面积"),
        t(
          "The diagonals of a rhombus or a kite are perpendicular. One diagonal splits the figure into two triangles whose base is that diagonal and whose heights add up to the other diagonal, so the area is $\\frac{1}{2} d_{1} d_{2}$. A kite with diagonals $10$ and $16$ has area $\\frac{1}{2} \\cdot 10 \\cdot 16 = 80$. Working backward, a rhombus with area $54$ and one diagonal $9$ has other diagonal $\\frac{2 \\cdot 54}{9} = 12$.\n\n> **Watch out.** Halve the product: diagonals $6$ and $8$ give area $\\frac{1}{2} \\cdot 6 \\cdot 8 = 24$, not $48$.",
          "菱形和筝形的对角线互相垂直。一条对角线把图形分成两个三角形，它们的底都是这条对角线，高之和等于另一条对角线，所以面积为 $\\frac{1}{2} d_{1} d_{2}$。对角线为 $10$ 和 $16$ 的筝形面积为 $\\frac{1}{2} \\cdot 10 \\cdot 16 = 80$。反过来，面积为 $54$、一条对角线为 $9$ 的菱形，另一条对角线为 $\\frac{2 \\cdot 54}{9} = 12$。\n\n> **注意。** 乘积要减半：对角线为 $6$ 和 $8$ 时面积是 $\\frac{1}{2} \\cdot 6 \\cdot 8 = 24$，不是 $48$。",
        ),
        (rng) => {
          const kite = rng.bool();
          const shape = kite ? { en: "kite", zh: "筝形" } : { en: "rhombus", zh: "菱形" };
          const d1 = rng.int(2, 30);
          const d2 = rng.int(2, 30);
          const area = Q.of(d1 * d2, 2);
          if (rng.bool(0.4)) {
            return numberProblem({
              prompt: t(
                `A ${shape.en} has area $${area.toLatex()}$, and one of its diagonals has length $${d1}$. What is the length of the other diagonal?`,
                `一个${shape.zh}的面积为 $${area.toLatex()}$，一条对角线长为 $${d1}$。另一条对角线长多少？`,
              ),
              answer: d2,
              form: "decimal",
              mistakes: [
                why(
                  area.div(Q.of(d1)),
                  `This divides the area by $${d1}$ and forgets the $\\frac{1}{2}$; $d_{2} = \\frac{2 \\cdot ${area.toLatex()}}{${d1}}$.`,
                  `这里用面积除以 $${d1}$，漏了 $\\frac{1}{2}$；$d_{2} = \\frac{2 \\cdot ${area.toLatex()}}{${d1}}$。`,
                ),
                why(
                  area.mul(Q.of(2)).sub(Q.of(d1)),
                  `This subtracts $${d1}$; the diagonals multiply, so divide $2 \\cdot ${area.toLatex()}$ by $${d1}$.`,
                  `这里减去了 $${d1}$；两条对角线相乘，应用 $2 \\cdot ${area.toLatex()}$ 除以 $${d1}$。`,
                ),
                why(
                  Q.of(d2 * 2),
                  `$\\frac{1}{2} \\cdot ${d1} \\cdot ${2 * d2} = ${d1 * d2}$, twice the area.`,
                  `$\\frac{1}{2} \\cdot ${d1} \\cdot ${2 * d2} = ${d1 * d2}$，是面积的两倍。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the formula.** $\\frac{1}{2} d_{1} d_{2} = ${area.toLatex()}$ with $d_{1} = ${d1}$.\n\n**Step 2: solve.** $d_{2} = \\frac{2 \\cdot ${area.toLatex()}}{${d1}} = \\frac{${d1 * d2}}{${d1}} = ${d2}$.\n\n**Check.** $\\frac{1}{2} \\cdot ${d1} \\cdot ${d2} = ${area.toLatex()}$, the given area.`,
                `**第一步：公式。** $\\frac{1}{2} d_{1} d_{2} = ${area.toLatex()}$，其中 $d_{1} = ${d1}$。\n\n**第二步：求解。** $d_{2} = \\frac{2 \\cdot ${area.toLatex()}}{${d1}} = \\frac{${d1 * d2}}{${d1}} = ${d2}$。\n\n**检验。** $\\frac{1}{2} \\cdot ${d1} \\cdot ${d2} = ${area.toLatex()}$，正是已知的面积。`,
              ),
            });
          }
          return numberProblem({
            prompt: t(
              `The diagonals of a ${shape.en} have lengths $${d1}$ and $${d2}$. What is its area?`,
              `一个${shape.zh}的两条对角线长分别为 $${d1}$ 和 $${d2}$。它的面积是多少？`,
            ),
            answer: area,
            form: "decimal",
            mistakes: [
              why(
                Q.of(d1 * d2),
                `This is the product of the diagonals without the $\\frac{1}{2}$; it is the area of the rectangle around the ${shape.en}.`,
                `这是对角线之积，漏了 $\\frac{1}{2}$；它是${shape.zh}外接长方形的面积。`,
              ),
              why(
                Q.of(d1 * d2, 4),
                `This halves the product twice; the area is $\\frac{1}{2} d_{1} d_{2}$.`,
                `这里把乘积减半了两次；面积是 $\\frac{1}{2} d_{1} d_{2}$。`,
              ),
              why(
                Q.of(2 * (d1 + d2)),
                `This adds the diagonals and doubles; the area multiplies them and halves.`,
                `这里把对角线相加再乘 $2$；面积是两者之积的一半。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the diagonals.** They are perpendicular, with lengths $d_{1} = ${d1}$ and $d_{2} = ${d2}$.\n\n**Step 2: the area.** $\\frac{1}{2} d_{1} d_{2} = \\frac{1}{2} \\cdot ${d1} \\cdot ${d2} = ${area.toLatex()}$.\n\n**Check.** The ${shape.en} fills half of the $${d1}$ by $${d2}$ rectangle around it, whose area is $${d1 * d2}$.`,
              `**第一步：对角线。** 两条对角线互相垂直，长分别为 $d_{1} = ${d1}$、$d_{2} = ${d2}$。\n\n**第二步：面积。** $\\frac{1}{2} d_{1} d_{2} = \\frac{1}{2} \\cdot ${d1} \\cdot ${d2} = ${area.toLatex()}$。\n\n**检验。** ${shape.zh}占它外接的 $${d1}$ 乘 $${d2}$ 长方形的一半，长方形面积为 $${d1 * d2}$。`,
            ),
          });
        },
      ),
      kp(
        "side-of-a-rhombus-from-its-diagonals",
        t("The side of a rhombus from its diagonals", "由对角线求菱形的边长"),
        t(
          "The diagonals of a rhombus bisect each other at right angles, so they cut the rhombus into four congruent right triangles whose legs are **half** the diagonals and whose hypotenuse is a side. A rhombus with diagonals $12$ and $16$ has legs $6$ and $8$, so each side is $\\sqrt{6^{2} + 8^{2}} = 10$ and the perimeter is $40$.\n\n> **Watch out.** Use the half diagonals as legs: diagonals $6$ and $8$ give legs $3$ and $4$ and a side of $5$, not $\\sqrt{6^{2} + 8^{2}} = 10$.",
          "菱形的对角线互相垂直平分，所以把菱形分成四个全等的直角三角形，直角边是两条对角线的**一半**，斜边是菱形的一边。对角线为 $12$ 和 $16$ 的菱形，直角边为 $6$ 和 $8$，所以每边长 $\\sqrt{6^{2} + 8^{2}} = 10$，周长为 $40$。\n\n> **注意。** 要用对角线的一半作直角边：对角线为 $6$ 和 $8$ 时，直角边是 $3$ 和 $4$，边长是 $5$，不是 $\\sqrt{6^{2} + 8^{2}} = 10$。",
        ),
        (rng) => {
          const [p, q, h] = rng.pick(halfDiagonals);
          const [a, b] = rng.bool() ? [p, q] : [q, p];
          const askPer = rng.bool();
          const answer = askPer ? 4 * h : h;
          const full = Math.round(Math.sqrt(4 * a * a + 4 * b * b));
          return numberProblem({
            prompt: t(
              `The diagonals of a rhombus have lengths $${2 * a}$ and $${2 * b}$. What is the ${askPer ? "perimeter" : "length of one side"} of the rhombus?`,
              `一个菱形的两条对角线长分别为 $${2 * a}$ 和 $${2 * b}$。这个菱形的${askPer ? "周长" : "边长"}是多少？`,
            ),
            answer,
            form: "integer",
            mistakes: (askPer
              ? [
                  why(
                    4 * full,
                    `This uses the whole diagonals as legs; the legs are the halves, $${a}$ and $${b}$.`,
                    `这里把整条对角线当作直角边；直角边是它们的一半 $${a}$ 和 $${b}$。`,
                  ),
                  why(
                    4 * (a + b),
                    `This adds the legs; a side is the hypotenuse $\\sqrt{${a}^{2} + ${b}^{2}}$.`,
                    `这里把两条直角边相加了；边长是斜边 $\\sqrt{${a}^{2} + ${b}^{2}}$。`,
                  ),
                  why(h, `This is one side; the perimeter is four sides.`, `这是一条边；周长是四条边。`),
                  why(
                    2 * (2 * a + 2 * b),
                    `This doubles the sum of the diagonals; the perimeter is $4$ times a side.`,
                    `这里把两条对角线之和乘了 $2$；周长是边长的 $4$ 倍。`,
                  ),
                ]
              : [
                  why(
                    full,
                    `This uses the whole diagonals as legs; the legs are the halves, $${a}$ and $${b}$.`,
                    `这里把整条对角线当作直角边；直角边是它们的一半 $${a}$ 和 $${b}$。`,
                  ),
                  why(
                    a + b,
                    `This adds the legs; a side is the hypotenuse $\\sqrt{${a}^{2} + ${b}^{2}}$.`,
                    `这里把两条直角边相加了；边长是斜边 $\\sqrt{${a}^{2} + ${b}^{2}}$。`,
                  ),
                  why(2 * h, `This is twice a side.`, `这是边长的两倍。`),
                ]
            ).filter(firsts),
            solution: t(
              `**Step 1: the legs.** The diagonals bisect each other at right angles, so the legs are half of each: $${2 * a} \\div 2 = ${a}$ and $${2 * b} \\div 2 = ${b}$.\n\n**Step 2: the side${askPer ? " and the perimeter" : ""}.** A side is the hypotenuse: $\\sqrt{${a}^{2} + ${b}^{2}} = \\sqrt{${h * h}} = ${h}$.${askPer ? ` The perimeter is $4 \\cdot ${h} = ${4 * h}$.` : ""}\n\n**Check.** $${a}^{2} + ${b}^{2} = ${a * a} + ${b * b} = ${h * h} = ${h}^{2}$.`,
              `**第一步：直角边。** 对角线互相垂直平分，所以直角边是各自的一半：$${2 * a} \\div 2 = ${a}$，$${2 * b} \\div 2 = ${b}$。\n\n**第二步：边长${askPer ? "和周长" : ""}。** 边长是斜边：$\\sqrt{${a}^{2} + ${b}^{2}} = \\sqrt{${h * h}} = ${h}$。${askPer ? `周长为 $4 \\cdot ${h} = ${4 * h}$。` : ""}\n\n**检验。** $${a}^{2} + ${b}^{2} = ${a * a} + ${b * b} = ${h * h} = ${h}^{2}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A rhombus has diagonals $10$ and $24$. Its area is $\\frac{1}{2} \\cdot 10 \\cdot 24 = 120$. The diagonals bisect each other at right angles, so a side is the hypotenuse of a right triangle with legs $5$ and $12$: $\\sqrt{25 + 144} = 13$.\n\nCheck: the four right triangles each have area $\\frac{1}{2} \\cdot 5 \\cdot 12 = 30$, and $4 \\cdot 30 = 120$.\n\nIn this lesson we find the area of a rhombus or kite as half the product of its perpendicular diagonals, work back to a diagonal, and find the side of a rhombus from its diagonals.",
    "一个菱形的对角线为 $10$ 和 $24$。面积为 $\\frac{1}{2} \\cdot 10 \\cdot 24 = 120$。对角线互相垂直平分，所以边长是直角边为 $5$ 和 $12$ 的直角三角形的斜边：$\\sqrt{25 + 144} = 13$。\n\n检验：四个直角三角形每个面积为 $\\frac{1}{2} \\cdot 5 \\cdot 12 = 30$，$4 \\cdot 30 = 120$。\n\n本课我们用互相垂直的两条对角线之积的一半求菱形或筝形的面积，由面积反求对角线，并由对角线求菱形的边长。",
  ),
};

// ---------------------------------------------------------------------------
// Solids

/** heightMapSvg draws the top view of a stack of cubes, each cell labeled with the number of cubes in it. */
function heightMapSvg(h: readonly (readonly number[])[]): string {
  const cell = 34;
  const x0 = 160 - (h[0]!.length * cell) / 2;
  const y0 = 10;
  let out = "";
  for (const [i, row] of h.entries())
    for (const [j, v] of row.entries()) {
      out += `<rect x="${x0 + j * cell}" y="${y0 + i * cell}" width="${cell}" height="${cell}" fill="currentColor" fill-opacity="${0.08 + 0.07 * v}"/>`;
      out += `<text x="${x0 + (j + 0.5) * cell}" y="${y0 + (i + 0.5) * cell + 5}">${v}</text>`;
    }
  return svgDocument(y0 + h.length * cell + 10, out);
}

/** viewSvg draws a front view and a side view of a stack of cubes as columns of squares. */
function viewSvg(front: readonly number[], side: readonly number[]): string {
  const cell = 22;
  const base = 12 + 4 * cell;
  const column = (x0: number, hs: readonly number[]) => {
    let out = "";
    for (const [j, v] of hs.entries())
      for (let k = 0; k < v; k++)
        out += `<rect x="${x0 + j * cell}" y="${base - (k + 1) * cell}" width="${cell}" height="${cell}" fill="currentColor" fill-opacity="0.15"/>`;
    return out;
  };
  const fx = 90 - (front.length * cell) / 2;
  const sx = 230 - (side.length * cell) / 2;
  const out =
    column(fx, front) +
    column(sx, side) +
    `<line x1="40" y1="${base}" x2="140" y2="${base}"/><line x1="180" y1="${base}" x2="280" y2="${base}"/>`;
  return svgDocument(base + 10, out);
}

/** volumesFromOrthographicViews counts the cubes in a stack from its views and finds its volume. */
export const volumesFromOrthographicViews: TopicDef = {
  ...topic(
    "volumes-from-orthographic-views",
    t("Finding the Volume of a Cube Stack From Its Top, Front, and Side Views", "由俯视图、主视图和侧视图求立方体堆的体积"),
    t(
      "Find the volume of a stack of cubes from a top view labeled with heights, and the greatest number of cubes a stack can have given its front and side views.",
      "由标有高度的俯视图求一堆立方体的体积，并由主视图和侧视图求这堆立方体最多有多少个。",
    ),
    ["volumes-of-cubes", "understanding-volume-using-unit-cubes"],
    ["G-GMD.B.4", "6.G.A.4"],
    [
      kp(
        "volume-from-a-labeled-top-view",
        t("Volume from a labeled top view", "由标有高度的俯视图求体积"),
        t(
          "A **top view** shows a stack of cubes from directly above. If each square of the top view is labeled with the number of cubes stacked there, the total number of cubes is the sum of the labels. If each cube has edge length $e$, the volume is that number times $e^{3}$. A top view with labels $3, 1, 2, 2$ shows $8$ cubes; with edge $2$ cm, the volume is $8 \\cdot 8 = 64 \\text{ cm}^{3}$.\n\n> **Watch out.** Each cube has volume $e^{3}$: $8$ cubes of edge $2$ cm make $8 \\cdot 2^{3} = 64 \\text{ cm}^{3}$, not $8 \\cdot 2 = 16 \\text{ cm}^{3}$.",
          "**俯视图**是从正上方看一堆立方体所得的图。如果俯视图的每个方格都标出该处叠放的立方体个数，立方体总数就是这些数的和。若每个立方体的棱长为 $e$，体积就是这个总数乘以 $e^{3}$。标有 $3, 1, 2, 2$ 的俯视图表示 $8$ 个立方体；棱长为 $2$ cm 时，体积为 $8 \\cdot 8 = 64 \\text{ cm}^{3}$。\n\n> **注意。** 每个立方体的体积是 $e^{3}$：$8$ 个棱长为 $2$ cm 的立方体体积为 $8 \\cdot 2^{3} = 64 \\text{ cm}^{3}$，不是 $8 \\cdot 2 = 16 \\text{ cm}^{3}$。",
        ),
        (rng) => {
          const rows = rng.int(2, 3);
          const cols = rng.int(2, 4);
          const h = Array.from({ length: rows }, () => Array.from({ length: cols }, () => rng.int(1, 4)));
          const count = h.flat().reduce((s, v) => s + v, 0);
          const e = rng.int(1, 4);
          const answer = count * e ** 3;
          const figure: Figure = {
            svg: heightMapSvg(h),
            alt: t(
              `Top view of a stack of cubes, ${rows} rows by ${cols} columns. The rows, from top to bottom, have heights ${h.map((row) => row.join(", ")).join("; ")}.`,
              `一堆立方体的俯视图，${rows} 行 ${cols} 列。从上到下各行的高度为 ${h.map((row) => row.join("，")).join("；")}。`,
            ),
          };
          return {
            ...numberProblem({
              prompt: t(
                `The figure is the top view of a stack of cubes, each with edge length $${e}$ cm. Each square shows how many cubes are stacked there. What is the volume of the stack, in cubic centimeters?`,
                `图为一堆立方体的俯视图，每个立方体的棱长为 $${e}$ cm。每个方格中的数表示该处叠放的立方体个数。这堆立方体的体积是多少立方厘米？`,
              ),
              answer,
              form: "integer",
              mistakes: [
                why(
                  count,
                  `This is the number of cubes; multiply by the volume of one cube, $${e}^{3} = ${e ** 3}$.`,
                  `这是立方体的个数；还要乘一个立方体的体积 $${e}^{3} = ${e ** 3}$。`,
                ),
                why(
                  count * e,
                  `This multiplies the count by the edge $${e}$; each cube has volume $${e}^{3}$.`,
                  `这里用个数乘了棱长 $${e}$；每个立方体的体积是 $${e}^{3}$。`,
                ),
                why(
                  count * e * e,
                  `This multiplies the count by $${e}^{2}$, the area of a face; each cube has volume $${e}^{3}$.`,
                  `这里用个数乘了 $${e}^{2}$，即一个面的面积；每个立方体的体积是 $${e}^{3}$。`,
                ),
                why(
                  rows * cols * e ** 3,
                  `This counts one cube per square, a single layer; add the labels to count every cube.`,
                  `这里每个方格只算了一个立方体，只是一层；应把各格的数相加。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: count the cubes.** Add the labels: $${h.flat().join(" + ")} = ${count}$.\n\n**Step 2: the volume.** Each cube has volume $${e}^{3} = ${e ** 3} \\text{ cm}^{3}$, so the stack has volume $${count} \\cdot ${e ** 3} = ${answer} \\text{ cm}^{3}$.\n\n**Check.** $${answer} \\div ${e ** 3} = ${count}$, the number of cubes the labels show.`,
                `**第一步：数立方体。** 把各格的数相加：$${h.flat().join(" + ")} = ${count}$。\n\n**第二步：体积。** 每个立方体的体积为 $${e}^{3} = ${e ** 3} \\text{ cm}^{3}$，所以这堆的体积为 $${count} \\cdot ${e ** 3} = ${answer} \\text{ cm}^{3}$。\n\n**检验。** $${answer} \\div ${e ** 3} = ${count}$，正是各格所标的立方体总数。`,
              ),
            }),
            figure,
          };
        },
      ),
      kp(
        "most-cubes-from-front-and-side-views",
        t("The most cubes from front and side views", "由主视图和侧视图求最多的立方体个数"),
        t(
          "Put a stack of cubes on a rectangular grid. The **front view** shows the tallest stack in each column, and the **side view** shows the tallest stack in each row. A stack can be no taller than either of these, so the greatest number of cubes is found by placing in each square the smaller of its column's front height and its row's side height and adding. With front view $2, 1$ and side view $2, 2$, the squares hold at most $2, 1, 2, 1$, so at most $6$ cubes.\n\n> **Watch out.** A square holds at most the smaller of its two heights: where the front view shows $3$ and the side view shows $1$, there is room for $1$ cube, not $3$.",
          "把一堆立方体放在长方形网格上。**主视图**给出每一列中最高的一叠，**侧视图**给出每一行中最高的一叠。每个方格中的一叠都不能高过这两者，所以在每个方格放上所在列的主视高度与所在行的侧视高度中较小的那个，再相加，就得到最多的立方体个数。主视图为 $2, 1$、侧视图为 $2, 2$ 时，各方格最多放 $2, 1, 2, 1$ 个，所以最多 $6$ 个立方体。\n\n> **注意。** 每个方格最多放两个高度中较小的那个：主视图为 $3$、侧视图为 $1$ 的方格只能放 $1$ 个立方体，不是 $3$ 个。",
        ),
        (rng) => {
          const cols = rng.int(2, 4);
          const rows = rng.int(2, 3);
          const top = rng.int(2, 4);
          const front = Array.from({ length: cols }, () => rng.int(1, top));
          const side = Array.from({ length: rows }, () => rng.int(1, top));
          front[rng.int(0, cols - 1)] = top;
          side[rng.int(0, rows - 1)] = top;
          const cells = side.map((s) => front.map((f) => Math.min(f, s)));
          const most = cells.flat().reduce((sum, v) => sum + v, 0);
          const fs = front.reduce((a, b) => a + b, 0);
          const ss = side.reduce((a, b) => a + b, 0);
          const figure: Figure = {
            svg: viewSvg(front, side),
            alt: t(
              `Front view with column heights ${front.join(", ")}, and side view with row heights ${side.join(", ")}.`,
              `主视图各列高度为 ${front.join("，")}，侧视图各行高度为 ${side.join("，")}。`,
            ),
          };
          return {
            ...numberProblem({
              prompt: t(
                `A stack of identical cubes sits on a grid of ${rows} rows and ${cols} columns. Its front view is on the left and its side view is on the right. What is the greatest number of cubes the stack could contain?`,
                `一堆相同的立方体放在 ${rows} 行 ${cols} 列的网格上，左图是主视图，右图是侧视图。这堆立方体最多可能有多少个？`,
              ),
              answer: most,
              form: "integer",
              mistakes: [
                why(
                  fs + ss,
                  `This adds the two views; each square holds at most the smaller of its column's and its row's height.`,
                  `这里把两个视图相加了；每个方格最多放所在列与所在行高度中较小的那个。`,
                ),
                why(
                  fs * rows,
                  `This puts each column's front height in every row, but no square can be taller than its row's side height.`,
                  `这里在每一行都放了该列的主视高度，但每个方格都不能高过所在行的侧视高度。`,
                ),
                why(
                  rows * cols * top,
                  `This fills every square to the tallest height, $${top}$, which some views do not allow.`,
                  `这里每个方格都放到最高的 $${top}$，有的视图不允许这样。`,
                ),
                why(
                  Math.max(fs, ss),
                  `This is the total of one view, about the fewest cubes the views need; the most fills each square to the smaller of its two heights.`,
                  `这是一个视图的高度之和，接近视图所需的最少个数；最多时每个方格放到两个高度中较小的那个。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the limit for each square.** A square can be no taller than its column's front height or its row's side height, so put the smaller of the two in each square.\n\n**Step 2: add.** Row by row, the squares hold ${cells.map((row) => row.join(", ")).join("; ")}, for a total of $${most}$ cubes.\n\n**Check.** The tallest stack in each column is ${front.join(", ")} and in each row is ${side.join(", ")}, so the stack shows exactly the given front and side views.`,
                `**第一步：每个方格的上限。** 每个方格都不能高过所在列的主视高度或所在行的侧视高度，所以每格放两者中较小的那个。\n\n**第二步：相加。** 逐行来看，各方格分别放 ${cells.map((row) => row.join("，")).join("；")} 个，共 $${most}$ 个立方体。\n\n**检验。** 每一列中最高的一叠是 ${front.join("，")}，每一行中最高的一叠是 ${side.join("，")}，所以这堆立方体的主视图和侧视图正如所给。`,
              ),
            }),
            figure,
          };
        },
      ),
    ],
  ),
  intro: t(
    "A top view of a stack of cubes has the labels $3, 1, 2, 2$, and each cube has edge $2$ cm. The stack has $3 + 1 + 2 + 2 = 8$ cubes, each of volume $2^{3} = 8 \\text{ cm}^{3}$, so its volume is $8 \\cdot 8 = 64 \\text{ cm}^{3}$.\n\nCheck: $64 \\div 8 = 8$ cubes, the sum of the labels.\n\nIn this lesson we find the volume of a stack of cubes from a top view labeled with heights, and the greatest number of cubes a stack can have given its front and side views.",
    "一堆立方体的俯视图标有 $3, 1, 2, 2$，每个立方体的棱长为 $2$ cm。这堆共有 $3 + 1 + 2 + 2 = 8$ 个立方体，每个体积为 $2^{3} = 8 \\text{ cm}^{3}$，所以体积为 $8 \\cdot 8 = 64 \\text{ cm}^{3}$。\n\n检验：$64 \\div 8 = 8$ 个立方体，正是各格数之和。\n\n本课我们由标有高度的俯视图求一堆立方体的体积，并由主视图和侧视图求这堆立方体最多有多少个。",
  ),
};

/** spheresAndCubesInscribedInEachOther relates the dimensions of a sphere and a cube inscribed in one another. */
export const spheresAndCubesInscribedInEachOther: TopicDef = {
  ...topic(
    "spheres-and-cubes-inscribed-in-each-other",
    t("Relating Inscribed Spheres and Cubes", "内切与外接的球和立方体"),
    t(
      "Use the edge of a cube as the diameter of its inscribed sphere, and the space diagonal of a cube as the diameter of its circumscribed sphere.",
      "利用立方体的棱长等于其内切球的直径、立方体的体对角线等于其外接球的直径解题。",
    ),
    ["volumes-of-spheres", "diagonals-of-cubes"],
    ["G-GMD.A.3", "G-MG.A.1"],
    [
      kp(
        "a-sphere-inside-a-cube",
        t("A sphere inside a cube", "立方体内的球"),
        t(
          "A sphere inscribed in a cube touches the center of every face, so its diameter equals the edge $e$ of the cube and its radius is $\\frac{e}{2}$. Its volume is $\\frac{4}{3}\\pi \\left(\\frac{e}{2}\\right)^{3} = \\frac{\\pi e^{3}}{6}$ and its surface area is $4\\pi\\left(\\frac{e}{2}\\right)^{2} = \\pi e^{2}$. In a cube of edge $6$, the inscribed sphere has volume $36\\pi$.\n\n> **Watch out.** The radius is half the edge: in a cube of edge $6$ the sphere has radius $3$ and volume $\\frac{4}{3}\\pi \\cdot 27 = 36\\pi$, not $\\frac{4}{3}\\pi \\cdot 216 = 288\\pi$.",
          "立方体的内切球与每个面的中心相切，所以它的直径等于立方体的棱长 $e$，半径为 $\\frac{e}{2}$。它的体积为 $\\frac{4}{3}\\pi \\left(\\frac{e}{2}\\right)^{3} = \\frac{\\pi e^{3}}{6}$，表面积为 $4\\pi\\left(\\frac{e}{2}\\right)^{2} = \\pi e^{2}$。棱长为 $6$ 的立方体，其内切球的体积为 $36\\pi$。\n\n> **注意。** 半径是棱长的一半：棱长为 $6$ 的立方体中，球的半径是 $3$，体积是 $\\frac{4}{3}\\pi \\cdot 27 = 36\\pi$，不是 $\\frac{4}{3}\\pi \\cdot 216 = 288\\pi$。",
        ),
        (rng) => {
          const e = rng.int(2, 14);
          const mode = rng.int(0, 2);
          if (mode === 2) {
            const rad = rng.int(1, 9);
            const answer = 8 * rad ** 3;
            return numberProblem({
              prompt: t(
                `A sphere of radius $${rad}$ fits exactly inside a cube, touching every face. What is the volume of the cube?`,
                `一个半径为 $${rad}$ 的球恰好放在一个立方体内，与每个面都相切。这个立方体的体积是多少？`,
              ),
              answer,
              form: "integer",
              mistakes: [
                why(
                  rad ** 3,
                  `This uses the radius as the edge; the edge is the diameter, $${2 * rad}$.`,
                  `这里把半径当成了棱长；棱长是直径 $${2 * rad}$。`,
                ),
                why(
                  6 * rad * rad,
                  `This is $6 \\cdot ${rad}^{2}$, the surface area of a cube of edge $${rad}$; the volume cubes the edge $${2 * rad}$.`,
                  `这是 $6 \\cdot ${rad}^{2}$，是棱长为 $${rad}$ 的立方体的表面积；体积是棱长 $${2 * rad}$ 的立方。`,
                ),
                why(
                  4 * rad ** 3,
                  `This is $4 \\cdot ${rad}^{3}$; the edge $${2 * rad}$ cubed is $8 \\cdot ${rad}^{3}$.`,
                  `这是 $4 \\cdot ${rad}^{3}$；棱长 $${2 * rad}$ 的立方是 $8 \\cdot ${rad}^{3}$。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the edge.** The sphere touches every face, so the edge of the cube equals the diameter, $2 \\cdot ${rad} = ${2 * rad}$.\n\n**Step 2: the volume.** $${2 * rad}^{3} = ${answer}$.\n\n**Check.** Half the edge, $${2 * rad} \\div 2 = ${rad}$, is the radius, the distance from the center to each face.`,
                `**第一步：棱长。** 球与每个面都相切，所以立方体的棱长等于直径 $2 \\cdot ${rad} = ${2 * rad}$。\n\n**第二步：体积。** $${2 * rad}^{3} = ${answer}$。\n\n**检验。** 棱长的一半 $${2 * rad} \\div 2 = ${rad}$ 正是半径，即中心到各面的距离。`,
              ),
            });
          }
          const volume = mode === 0;
          const k = volume ? Q.of(e ** 3, 6) : Q.of(e * e);
          return numberProblem({
            prompt: t(
              `A sphere is inscribed in a cube with edge length $${e}$. The ${volume ? "volume" : "surface area"} of the sphere is $k\\pi$. What is the value of $k$?`,
              `一个球内切于棱长为 $${e}$ 的立方体。球的${volume ? "体积" : "表面积"}为 $k\\pi$。求 $k$ 的值。`,
            ),
            answer: k,
            form: "fraction",
            mistakes: (volume
              ? [
                  why(
                    Q.of(4 * e ** 3, 3),
                    `This uses the edge $${e}$ as the radius; the radius is half the edge.`,
                    `这里把棱长 $${e}$ 当成了半径；半径是棱长的一半。`,
                  ),
                  why(
                    Q.of(e ** 3, 2),
                    `This is $\\frac{${e}^{3}}{2}$; the radius cubed is $\\frac{${e}^{3}}{8}$, and $\\frac{4}{3} \\cdot \\frac{${e}^{3}}{8} = \\frac{${e}^{3}}{6}$.`,
                    `这是 $\\frac{${e}^{3}}{2}$；半径的立方是 $\\frac{${e}^{3}}{8}$，$\\frac{4}{3} \\cdot \\frac{${e}^{3}}{8} = \\frac{${e}^{3}}{6}$。`,
                  ),
                  why(
                    Q.of(e * e),
                    `This is the $k$ of the surface area, $4\\pi r^{2}$; the volume is $\\frac{4}{3}\\pi r^{3}$.`,
                    `这是表面积 $4\\pi r^{2}$ 的 $k$；体积是 $\\frac{4}{3}\\pi r^{3}$。`,
                  ),
                ]
              : [
                  why(
                    Q.of(4 * e * e),
                    `This uses the edge $${e}$ as the radius; the radius is half the edge.`,
                    `这里把棱长 $${e}$ 当成了半径；半径是棱长的一半。`,
                  ),
                  why(
                    Q.of(2 * e * e),
                    `This is $2 \\cdot ${e}^{2}$; $4 \\left(\\frac{${e}}{2}\\right)^{2} = ${e}^{2}$.`,
                    `这是 $2 \\cdot ${e}^{2}$；$4 \\left(\\frac{${e}}{2}\\right)^{2} = ${e}^{2}$。`,
                  ),
                  why(
                    Q.of(e * e, 4),
                    `This is $\\left(\\frac{${e}}{2}\\right)^{2}$ without the $4$ of $4\\pi r^{2}$.`,
                    `这是 $\\left(\\frac{${e}}{2}\\right)^{2}$，漏了 $4\\pi r^{2}$ 中的 $4$。`,
                  ),
                ]
            ).filter(firsts),
            solution: t(
              `**Step 1: the radius.** The sphere touches the center of every face, so its diameter is the edge $${e}$ and its radius is $\\frac{${e}}{2}$.\n\n**Step 2: the ${volume ? "volume" : "surface area"}.** ${volume ? `$\\frac{4}{3}\\pi \\left(\\frac{${e}}{2}\\right)^{3} = \\frac{4}{3} \\cdot \\frac{${e ** 3}}{8}\\pi = ${k.toLatex()}\\pi$` : `$4\\pi \\left(\\frac{${e}}{2}\\right)^{2} = 4 \\cdot \\frac{${e * e}}{4}\\pi = ${k.toLatex()}\\pi$`}, so $k = ${k.toLatex()}$.\n\n**Check.** ${volume ? `The sphere fills $\\frac{${k.toLatex()}\\pi}{${e ** 3}} = \\frac{\\pi}{6} \\approx 0.52$ of the cube, a bit over half, as a ball in a box should.` : `The sphere's surface, $${k.toLatex()}\\pi \\approx ${(e * e * Math.PI).toFixed(1)}$, is less than the cube's, $6 \\cdot ${e}^{2} = ${6 * e * e}$, as it must be for a ball inside the box.`}`,
              `**第一步：半径。** 球与每个面的中心相切，所以直径等于棱长 $${e}$，半径为 $\\frac{${e}}{2}$。\n\n**第二步：${volume ? "体积" : "表面积"}。** ${volume ? `$\\frac{4}{3}\\pi \\left(\\frac{${e}}{2}\\right)^{3} = \\frac{4}{3} \\cdot \\frac{${e ** 3}}{8}\\pi = ${k.toLatex()}\\pi$` : `$4\\pi \\left(\\frac{${e}}{2}\\right)^{2} = 4 \\cdot \\frac{${e * e}}{4}\\pi = ${k.toLatex()}\\pi$`}，所以 $k = ${k.toLatex()}$。\n\n**检验。** ${volume ? `球占立方体的 $\\frac{${k.toLatex()}\\pi}{${e ** 3}} = \\frac{\\pi}{6} \\approx 0.52$，略多于一半，符合盒中之球的情形。` : `球的表面积 $${k.toLatex()}\\pi \\approx ${(e * e * Math.PI).toFixed(1)}$ 小于立方体的表面积 $6 \\cdot ${e}^{2} = ${6 * e * e}$，盒中之球理应如此。`}`,
            ),
          });
        },
      ),
      kp(
        "a-cube-inside-a-sphere",
        t("A cube inside a sphere", "球内的立方体"),
        t(
          "A cube inscribed in a sphere has all eight vertices on the sphere, so its space diagonal, $e\\sqrt{3}$, is a diameter of the sphere. A cube with edge $4$ fits in a sphere of radius $2\\sqrt{3}$. Going the other way, a sphere of diameter $d\\sqrt{3}$ holds an inscribed cube with edge $d$ and volume $d^{3}$.\n\n> **Watch out.** The diameter is the space diagonal, not the edge or a face diagonal: a cube of edge $4$ fits in a sphere of radius $2\\sqrt{3}$, not $2$ or $2\\sqrt{2}$.",
          "内接于球的立方体的八个顶点都在球面上，所以它的体对角线 $e\\sqrt{3}$ 是球的直径。棱长为 $4$ 的立方体内接于半径为 $2\\sqrt{3}$ 的球。反过来，直径为 $d\\sqrt{3}$ 的球，其内接立方体的棱长为 $d$，体积为 $d^{3}$。\n\n> **注意。** 直径是体对角线，不是棱或面对角线：棱长为 $4$ 的立方体内接于半径为 $2\\sqrt{3}$ 的球，不是 $2$，也不是 $2\\sqrt{2}$。",
        ),
        (rng) => {
          const e = rng.int(2, 16);
          if (rng.bool()) {
            const k = Q.of(e, 2);
            return numberProblem({
              prompt: t(
                `A cube with edge length $${e}$ is inscribed in a sphere. The radius of the sphere is $k\\sqrt{3}$. What is the value of $k$?`,
                `棱长为 $${e}$ 的立方体内接于一个球。球的半径为 $k\\sqrt{3}$。求 $k$ 的值。`,
              ),
              answer: k,
              form: "fraction",
              mistakes: [
                why(Q.of(e), `$${e}\\sqrt{3}$ is the diameter; the radius is half of it.`, `$${e}\\sqrt{3}$ 是直径；半径是它的一半。`),
                why(
                  Q.of(e, 3),
                  `This divides by $3$; the diameter is $${e}\\sqrt{3}$, so the radius is $\\frac{${e}}{2}\\sqrt{3}$.`,
                  `这里除以了 $3$；直径是 $${e}\\sqrt{3}$，所以半径是 $\\frac{${e}}{2}\\sqrt{3}$。`,
                ),
                why(
                  Q.of(e, 4),
                  `This halves the diameter twice; the radius is $\\frac{${e}\\sqrt{3}}{2}$.`,
                  `这里把直径减半了两次；半径是 $\\frac{${e}\\sqrt{3}}{2}$。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the diameter.** All eight vertices lie on the sphere, so the space diagonal $\\sqrt{${e}^{2} + ${e}^{2} + ${e}^{2}} = ${e}\\sqrt{3}$ is a diameter.\n\n**Step 2: the radius.** $\\frac{${e}\\sqrt{3}}{2} = ${k.toLatex()}\\sqrt{3}$, so $k = ${k.toLatex()}$.\n\n**Check.** $2 \\cdot ${k.toLatex()}\\sqrt{3} = ${e}\\sqrt{3}$, the space diagonal.`,
                `**第一步：直径。** 八个顶点都在球面上，所以体对角线 $\\sqrt{${e}^{2} + ${e}^{2} + ${e}^{2}} = ${e}\\sqrt{3}$ 是直径。\n\n**第二步：半径。** $\\frac{${e}\\sqrt{3}}{2} = ${k.toLatex()}\\sqrt{3}$，所以 $k = ${k.toLatex()}$。\n\n**检验。** $2 \\cdot ${k.toLatex()}\\sqrt{3} = ${e}\\sqrt{3}$，正是体对角线。`,
              ),
            });
          }
          const answer = e ** 3;
          return numberProblem({
            prompt: t(
              `A cube is inscribed in a sphere with diameter $${e}\\sqrt{3}$. What is the volume of the cube?`,
              `一个立方体内接于直径为 $${e}\\sqrt{3}$ 的球。这个立方体的体积是多少？`,
            ),
            answer,
            form: "integer",
            mistakes: [
              why(
                3 * e ** 3,
                `This keeps a factor $3$; the edge is $${e}$, so the volume is $${e}^{3}$.`,
                `这里多了因数 $3$；棱长是 $${e}$，所以体积是 $${e}^{3}$。`,
              ),
              why(
                e * e * 3,
                `This is $3 \\cdot ${e}^{2} = (${e}\\sqrt{3})^{2}$, the square of the diameter; the volume cubes the edge.`,
                `这是 $3 \\cdot ${e}^{2} = (${e}\\sqrt{3})^{2}$，即直径的平方；体积是棱长的立方。`,
              ),
              why(Q.of(e * e * e, 8), `This uses half the edge; the edge itself is $${e}$.`, `这里用了棱长的一半；棱长本身是 $${e}$。`),
              why(e * e, `This squares the edge; the volume cubes it.`, `这里把棱长平方了；体积是棱长的立方。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: the edge.** The diameter is the space diagonal $e\\sqrt{3}$, so $e\\sqrt{3} = ${e}\\sqrt{3}$ and $e = ${e}$.\n\n**Step 2: the volume.** $${e}^{3} = ${answer}$.\n\n**Check.** A cube of edge $${e}$ has space diagonal $\\sqrt{3 \\cdot ${e}^{2}} = ${e}\\sqrt{3}$, the given diameter.`,
              `**第一步：棱长。** 直径等于体对角线 $e\\sqrt{3}$，所以 $e\\sqrt{3} = ${e}\\sqrt{3}$，$e = ${e}$。\n\n**第二步：体积。** $${e}^{3} = ${answer}$。\n\n**检验。** 棱长为 $${e}$ 的立方体，体对角线为 $\\sqrt{3 \\cdot ${e}^{2}} = ${e}\\sqrt{3}$，正是已知的直径。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A cube has edge $6$. Its inscribed sphere has diameter $6$, radius $3$ and volume $\\frac{4}{3}\\pi \\cdot 3^{3} = 36\\pi$. Its circumscribed sphere has the space diagonal $6\\sqrt{3}$ as diameter, so its radius is $3\\sqrt{3}$.\n\nCheck: the space diagonal is $\\sqrt{6^{2} + 6^{2} + 6^{2}} = \\sqrt{108} = 6\\sqrt{3}$.\n\nIn this lesson we use the edge of a cube as the diameter of its inscribed sphere, and the space diagonal of a cube as the diameter of its circumscribed sphere.",
    "一个立方体的棱长为 $6$。它的内切球直径为 $6$，半径为 $3$，体积为 $\\frac{4}{3}\\pi \\cdot 3^{3} = 36\\pi$。它的外接球以体对角线 $6\\sqrt{3}$ 为直径，所以半径为 $3\\sqrt{3}$。\n\n检验：体对角线为 $\\sqrt{6^{2} + 6^{2} + 6^{2}} = \\sqrt{108} = 6\\sqrt{3}$。\n\n本课我们利用立方体的棱长等于其内切球的直径、立方体的体对角线等于其外接球的直径解题。",
  ),
};

// ---------------------------------------------------------------------------
// Circles in the coordinate plane

/** circleTerm writes (x − h)² + (y − k)² for a center (h, k). */
function circleTerm(h: number, k: number): string {
  const part = (v: string, c: number) => (c === 0 ? `${v}^{2}` : `(${v} ${c > 0 ? "-" : "+"} ${Math.abs(c)})^{2}`);
  return `${part("x", h)} + ${part("y", k)}`;
}

/** lineTerm writes mx + c. */
function lineTerm(m: number, c: number): string {
  const head = m === 0 ? "" : m === 1 ? "x" : m === -1 ? "-x" : `${m}x`;
  if (head === "") return String(c);
  return c === 0 ? head : `${head} ${c < 0 ? "-" : "+"} ${Math.abs(c)}`;
}

/** graphingSystemsOfLinearAndCircularInequalities tests points against, and describes, a system of a circular and a linear inequality. */
export const graphingSystemsOfLinearAndCircularInequalities: TopicDef = {
  ...topic(
    "graphing-systems-of-linear-and-circular-inequalities",
    t("Graphing Systems of Linear and Circular Inequalities", "线性不等式与圆形不等式组的图象"),
    t(
      "Decide whether points satisfy a system of a circular and a linear inequality, and match the system to the region inside or outside a circle and above or below a line.",
      "判断点是否满足由一个圆形不等式和一个线性不等式组成的不等式组，并把不等式组与圆内或圆外、直线上方或下方的区域对应起来。",
    ),
    ["equations-of-circles", "systems-of-linear-inequalities"],
    ["A-REI.D.12", "G-GPE.A.1"],
    [
      kp(
        "testing-points-in-the-system",
        t("Testing points in the system", "检验点是否满足不等式组"),
        t(
          "The inequality $(x - h)^{2} + (y - k)^{2} < r^{2}$ holds for the points inside the circle with center $(h, k)$ and radius $r$; with $>$ it holds outside, and $\\le$ or $\\ge$ also includes the circle. A point is a solution of the system only if it satisfies both inequalities. To test $(1, 2)$ in $x^{2} + y^{2} \\le 9$ and $y > x$: $1 + 4 = 5 \\le 9$ and $2 > 1$, so it is a solution.\n\n> **Watch out.** A point must pass both: $(0, 0)$ satisfies $x^{2} + y^{2} \\le 9$, since $0 \\le 9$, but fails $y > 1$, since $0 > 1$ is false, so it is not a solution of the system.",
          "不等式 $(x - h)^{2} + (y - k)^{2} < r^{2}$ 对以 $(h, k)$ 为圆心、$r$ 为半径的圆内部的点成立；若为 $>$，则对圆外部的点成立；$\\le$ 或 $\\ge$ 还包括圆本身。一个点只有同时满足两个不等式才是不等式组的解。检验 $(1, 2)$ 是否满足 $x^{2} + y^{2} \\le 9$ 与 $y > x$：$1 + 4 = 5 \\le 9$，$2 > 1$，所以它是解。\n\n> **注意。** 点必须两个都满足：$(0, 0)$ 满足 $x^{2} + y^{2} \\le 9$，因为 $0 \\le 9$；但不满足 $y > 1$，因为 $0 > 1$ 不成立，所以它不是不等式组的解。",
        ),
        (rng) => {
          const h = rng.int(-3, 3);
          const k = rng.int(-3, 3);
          const rad = rng.int(2, 6);
          const inside = rng.bool(0.7);
          const m = rng.pick([-2, -1, 0, 1, 2]);
          const c = rng.int(-4, 4);
          const above = rng.bool();
          const inCircle = (x: number, y: number) => {
            const d = (x - h) ** 2 + (y - k) ** 2;
            return inside ? d <= rad * rad : d >= rad * rad;
          };
          const inLine = (x: number, y: number) => (above ? y > m * x + c : y < m * x + c);
          const pts = Array.from({ length: 4 }, () => [rng.int(h - rad - 1, h + rad + 1), rng.int(k - rad - 1, k + rad + 1)] as const);
          const ok = pts.map(([x, y]) => inCircle(x, y) && inLine(x, y));
          const count = ok.filter(Boolean).length;
          const sys = `${circleTerm(h, k)} ${inside ? "\\le" : "\\ge"} ${rad * rad}`;
          const lin = `y ${above ? ">" : "<"} ${lineTerm(m, c)}`;
          const dOf = (x: number, y: number) => (x - h) ** 2 + (y - k) ** 2;
          const circleLines = pts.map(
            ([x, y]) =>
              `$(${x}, ${y})$ gives $${dOf(x, y)} ${inCircle(x, y) ? (inside ? "\\le" : "\\ge") : inside ? ">" : "<"} ${rad * rad}$`,
          );
          const lineLines = pts.map(
            ([x, y]) => `$(${x}, ${y})$ gives $${y} ${inLine(x, y) ? (above ? ">" : "<") : above ? "\\le" : "\\ge"} ${m * x + c}$`,
          );
          const passing = pts.filter((_, i) => ok[i]).map(([x, y]) => `$(${x}, ${y})$`);
          return numberProblem({
            prompt: t(
              `How many of the points ${pts.map(([x, y]) => `$(${x}, ${y})$`).join(", ")} satisfy both $${sys}$ and $${lin}$?`,
              `点 ${pts.map(([x, y]) => `$(${x}, ${y})$`).join("、")} 中，有几个同时满足 $${sys}$ 和 $${lin}$？`,
            ),
            answer: count,
            form: "integer",
            mistakes: [
              why(
                pts.filter(([x, y]) => inCircle(x, y)).length,
                `This counts the points that satisfy the circle inequality without testing the line inequality.`,
                `这里只数了满足圆的不等式的点，没有检验直线不等式。`,
              ),
              why(
                pts.filter(([x, y]) => inLine(x, y)).length,
                `This counts the points that satisfy the line inequality without testing the circle inequality.`,
                `这里只数了满足直线不等式的点，没有检验圆的不等式。`,
              ),
              why(4 - count, `This counts the points that fail the system.`, `这里数的是不满足不等式组的点。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: the circle inequality.** ${circleLines.join("; ")}.\n\n**Step 2: the line inequality.** ${lineLines.join("; ")}.\n\n**Check.** ${passing.length === 0 ? "No point passes both tests" : `Only ${passing.join(", ")} ${passing.length === 1 ? "passes" : "pass"} both tests`}, so $${count}$ of the points ${count === 1 ? "satisfies" : "satisfy"} the system.`,
              `**第一步：圆的不等式。** ${circleLines.join("；")}。\n\n**第二步：直线不等式。** ${lineLines.join("；")}。\n\n**检验。** ${passing.length === 0 ? "没有点同时通过两项检验" : `只有 ${passing.join("、")} 同时通过两项检验`}，所以有 $${count}$ 个点满足不等式组。`,
            ),
          });
        },
      ),
      kp(
        "reading-a-system-from-its-graph",
        t("Reading a system from its graph", "由图象读出不等式组"),
        t(
          "A shaded graph of a system answers two questions, one for each boundary. If the shading is inside the circle, the circle inequality uses $\\le$; if it is outside, $\\ge$. If the shading is above the line, the line inequality is $y \\ge mx + c$; if below, $y \\le mx + c$. Check the choice with any point of the shaded region, which must satisfy both inequalities.\n\n> **Watch out.** Read each boundary on its own: shading inside the circle and below the line is $\\le$ for the circle and $y \\le mx + c$ for the line; reversing either sign describes a different region.",
          "不等式组的阴影图象对每条边界各回答一个问题。阴影在圆内，圆的不等式用 $\\le$；在圆外，用 $\\ge$。阴影在直线上方，直线的不等式是 $y \\ge mx + c$；在下方，是 $y \\le mx + c$。再用阴影区域中的任意一点检验：它必须同时满足两个不等式。\n\n> **注意。** 每条边界分别判断：阴影在圆内且在直线下方，就是圆的 $\\le$ 与直线的 $y \\le mx + c$；把任何一个符号弄反，描述的就是另一个区域。",
        ),
        (rng) => {
          for (;;) {
            const h = rng.int(-2, 2);
            const k = rng.int(-2, 2);
            const rad = rng.int(3, 4);
            const m = rng.pick([-2, -1, 0, 1, 2]);
            const c = rng.int(-4, 4);
            // The line must cut well through the circle, and must not lie on the x-axis.
            if (Math.abs(m * h - k + c) / Math.hypot(m, 1) > rad - 1 || (m === 0 && c === 0)) continue;
            const inside = rng.bool();
            const above = rng.bool();
            const inRegion = (x: number, y: number) =>
              (inside ? (x - h) ** 2 + (y - k) ** 2 < rad * rad : (x - h) ** 2 + (y - k) ** 2 > rad * rad) &&
              (above ? y > m * x + c : y < m * x + c);
            const lattice: [number, number][] = [];
            for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) if (inRegion(x, y)) lattice.push([x, y]);
            if (lattice.length === 0) continue;
            const [px, py] = lattice[Math.floor(lattice.length / 2)]!;
            const sys = (i: boolean, a: boolean) =>
              t(
                `$${circleTerm(h, k)} ${i ? "\\le" : "\\ge"} ${rad * rad}$ and $y ${a ? "\\ge" : "\\le"} ${lineTerm(m, c)}$`,
                `$${circleTerm(h, k)} ${i ? "\\le" : "\\ge"} ${rad * rad}$ 且 $y ${a ? "\\ge" : "\\le"} ${lineTerm(m, c)}$`,
              );
            const view: PlaneView = { xMin: -7, xMax: 7, yMin: -7, yMax: 7 };
            const lineAt = (x: number) => m * x + c;
            const figure: Figure = {
              svg: plane(view, [
                { kind: "region", halfPlanes: [above ? [-m, 1, -c] : [m, -1, c]], disk: { center: [h, k], r: rad, outside: !inside } },
                { kind: "circle", center: [h, k], r: rad, accent: true },
                { kind: "line", a: [0, c], b: [1, lineAt(1)], accent: true },
              ]),
              alt: t(
                `The circle with center (${h}, ${k}) and radius ${rad} and the line y = ${lineTerm(m, c).replace(/-/g, "−")}, with the region ${inside ? "inside" : "outside"} the circle and ${above ? "above" : "below"} the line shaded.`,
                `以 (${h}, ${k}) 为圆心、${rad} 为半径的圆与直线 y = ${lineTerm(m, c).replace(/-/g, "−")}，圆${inside ? "内" : "外"}且直线${above ? "上方" : "下方"}的区域涂有阴影。`,
              ),
            };
            const d = (px - h) ** 2 + (py - k) ** 2;
            const part = (v: number, c: number) =>
              c === 0 ? `${v < 0 ? `(${v})` : v}^{2}` : `(${v} ${c > 0 ? "-" : "+"} ${Math.abs(c)})^{2}`;
            const plugged = `${part(px, h)} + ${part(py, k)}`;
            const circleWhy = t(
              `The shading is ${inside ? "inside" : "outside"} the circle, so the circle inequality uses $${inside ? "\\le" : "\\ge"}$: the shaded point $(${px}, ${py})$ gives $${d}$, ${inside ? "less" : "more"} than $${rad * rad}$.`,
              `阴影在圆${inside ? "内" : "外"}，所以圆的不等式用 $${inside ? "\\le" : "\\ge"}$：阴影中的点 $(${px}, ${py})$ 得 $${d}$，${inside ? "小于" : "大于"} $${rad * rad}$。`,
            );
            const lineWhy = t(
              `The shading is ${above ? "above" : "below"} the line, so the line inequality is $y ${above ? "\\ge" : "\\le"} ${lineTerm(m, c)}$: the shaded point $(${px}, ${py})$ has $${py} ${above ? ">" : "<"} ${lineAt(px)}$.`,
              `阴影在直线${above ? "上方" : "下方"}，所以直线不等式是 $y ${above ? "\\ge" : "\\le"} ${lineTerm(m, c)}$：阴影中的点 $(${px}, ${py})$ 有 $${py} ${above ? ">" : "<"} ${lineAt(px)}$。`,
            );
            return reasoned(
              pickChoice(
                rng,
                t(
                  `The graph shows the circle $${circleTerm(h, k)} = ${rad * rad}$ and the line $y = ${lineTerm(m, c)}$. The shaded region, with its boundary, is the graph of which system?`,
                  `图中是圆 $${circleTerm(h, k)} = ${rad * rad}$ 与直线 $y = ${lineTerm(m, c)}$。阴影区域（含边界）是哪个不等式组的图象？`,
                ),
                sys(inside, above),
                [sys(!inside, above), sys(inside, !above), sys(!inside, !above)],
                t(
                  `**Step 1: the circle.** The shading is ${inside ? "inside" : "outside"} the circle, so the circle inequality uses $${inside ? "\\le" : "\\ge"}$.\n\n**Step 2: the line.** The shading is ${above ? "above" : "below"} the line, so $y ${above ? "\\ge" : "\\le"} ${lineTerm(m, c)}$.\n\n**Check.** With the shaded point $(${px}, ${py})$: $${plugged} = ${d} ${inside ? "\\le" : "\\ge"} ${rad * rad}$ and $${py} ${above ? "\\ge" : "\\le"} ${lineAt(px)}$.`,
                  `**第一步：圆。** 阴影在圆${inside ? "内" : "外"}，所以圆的不等式用 $${inside ? "\\le" : "\\ge"}$。\n\n**第二步：直线。** 阴影在直线${above ? "上方" : "下方"}，所以 $y ${above ? "\\ge" : "\\le"} ${lineTerm(m, c)}$。\n\n**检验。** 用阴影中的点 $(${px}, ${py})$：$${plugged} = ${d} ${inside ? "\\le" : "\\ge"} ${rad * rad}$，且 $${py} ${above ? "\\ge" : "\\le"} ${lineAt(px)}$。`,
                ),
                figure,
              ),
              [
                because(sys(!inside, above), circleWhy.en, circleWhy["zh-CN"]),
                because(sys(inside, !above), lineWhy.en, lineWhy["zh-CN"]),
                because(
                  sys(!inside, !above),
                  `Both signs are reversed. ${circleWhy.en} ${lineWhy.en}`,
                  `两个符号都反了。${circleWhy["zh-CN"]}${lineWhy["zh-CN"]}`,
                ),
              ],
            );
          }
        },
      ),
      kp(
        "matching-a-system-to-its-region",
        t("Matching a system to its region", "把不等式组与区域对应"),
        t(
          "Read each inequality as a region. $(x - h)^{2} + (y - k)^{2} \\le r^{2}$ is the disk inside the circle, including the circle, and $\\ge$ is the outside. $y \\ge mx + c$ is on or above the line and $y \\le mx + c$ is on or below it. The graph of the system is where the two regions overlap, so a description such as inside the circle and below the line pairs $\\le$ for the circle with $\\le$ for the line.\n\n> **Watch out.** The signs inside the squares are opposite to the center's coordinates: the center $(2, -1)$ gives $(x - 2)^{2} + (y + 1)^{2}$, not $(x + 2)^{2} + (y - 1)^{2}$.",
          "把每个不等式看作一个区域。$(x - h)^{2} + (y - k)^{2} \\le r^{2}$ 是圆内部（包括圆本身），$\\ge$ 是圆外部。$y \\ge mx + c$ 是直线上及其上方，$y \\le mx + c$ 是直线上及其下方。不等式组的图象是两个区域的重叠部分，所以像“圆内且直线下方”这样的描述对应圆的 $\\le$ 和直线的 $\\le$。\n\n> **注意。** 平方里的符号与圆心坐标相反：圆心 $(2, -1)$ 对应 $(x - 2)^{2} + (y + 1)^{2}$，不是 $(x + 2)^{2} + (y - 1)^{2}$。",
        ),
        (rng) => {
          const h = rng.int(-4, 4);
          const k = rng.int(-4, 4);
          const rad = rng.int(1, 7);
          const m = rng.pick([-3, -2, -1, 1, 2, 3]);
          const c = rng.int(-5, 5);
          const inside = rng.bool();
          const above = rng.bool();
          const sys = (i: boolean, a: boolean) =>
            t(
              `$${circleTerm(h, k)} ${i ? "\\le" : "\\ge"} ${rad * rad}$ and $y ${a ? "\\ge" : "\\le"} ${lineTerm(m, c)}$`,
              `$${circleTerm(h, k)} ${i ? "\\le" : "\\ge"} ${rad * rad}$ 且 $y ${a ? "\\ge" : "\\le"} ${lineTerm(m, c)}$`,
            );
          const wrongCenter = t(
            `$${circleTerm(-h, -k)} ${inside ? "\\le" : "\\ge"} ${rad * rad}$ and $y ${above ? "\\ge" : "\\le"} ${lineTerm(m, c)}$`,
            `$${circleTerm(-h, -k)} ${inside ? "\\le" : "\\ge"} ${rad * rad}$ 且 $y ${above ? "\\ge" : "\\le"} ${lineTerm(m, c)}$`,
          );
          const center = `(${h}, ${k})`;
          const circleWhy = t(
            `${inside ? "On or inside" : "On or outside"} the circle is $${inside ? "\\le" : "\\ge"}$; this option uses $${inside ? "\\ge" : "\\le"}$, the ${inside ? "outside" : "inside"}.`,
            `圆${inside ? "上或圆内" : "上或圆外"}是 $${inside ? "\\le" : "\\ge"}$；这个选项用了 $${inside ? "\\ge" : "\\le"}$，是圆${inside ? "外" : "内"}。`,
          );
          const lineWhy = t(
            `On or ${above ? "above" : "below"} the line is $y ${above ? "\\ge" : "\\le"} ${lineTerm(m, c)}$; this option uses $${above ? "\\le" : "\\ge"}$, the ${above ? "lower" : "upper"} side.`,
            `直线上或其${above ? "上方" : "下方"}是 $y ${above ? "\\ge" : "\\le"} ${lineTerm(m, c)}$；这个选项用了 $${above ? "\\le" : "\\ge"}$，是直线${above ? "下方" : "上方"}。`,
          );
          return reasoned(
            pickChoice(
              rng,
              t(
                `The graph of a system is the set of points ${inside ? "on or inside" : "on or outside"} the circle with center $${center}$ and radius $${rad}$ that are also on or ${above ? "above" : "below"} the line $y = ${lineTerm(m, c)}$. Which system has this graph?`,
                `某不等式组的图象是：在以 $${center}$ 为圆心、$${rad}$ 为半径的圆${inside ? "上或圆内" : "上或圆外"}，并且在直线 $y = ${lineTerm(m, c)}$ 上或其${above ? "上方" : "下方"}的点的集合。哪个不等式组的图象是它？`,
              ),
              sys(inside, above),
              [sys(!inside, above), sys(inside, !above), h === 0 && k === 0 ? sys(!inside, !above) : wrongCenter],
              t(
                `**Step 1: the circle.** The circle with center $${center}$ and radius $${rad}$ is $${circleTerm(h, k)} = ${rad * rad}$, and ${inside ? "on or inside" : "on or outside"} it is $${circleTerm(h, k)} ${inside ? "\\le" : "\\ge"} ${rad * rad}$.\n\n**Step 2: the line.** On or ${above ? "above" : "below"} the line is $y ${above ? "\\ge" : "\\le"} ${lineTerm(m, c)}$.\n\n**Check.** At the center $${center}$ the left side of the circle inequality is $0$, which is ${inside ? "" : "not "}$${inside ? "\\le" : "\\ge"} ${rad * rad}$, so the center is ${inside ? "in" : "outside"} the region, as ${inside ? "inside" : "outside"} the circle should be; and the point $(0, ${c + (above ? 1 : -1)})$, just ${above ? "above" : "below"} the line, has $${c + (above ? 1 : -1)} ${above ? "\\ge" : "\\le"} ${c}$.`,
                `**第一步：圆。** 以 $${center}$ 为圆心、$${rad}$ 为半径的圆是 $${circleTerm(h, k)} = ${rad * rad}$，圆${inside ? "上或圆内" : "上或圆外"}是 $${circleTerm(h, k)} ${inside ? "\\le" : "\\ge"} ${rad * rad}$。\n\n**第二步：直线。** 直线上或其${above ? "上方" : "下方"}是 $y ${above ? "\\ge" : "\\le"} ${lineTerm(m, c)}$。\n\n**检验。** 在圆心 $${center}$ 处，圆的不等式左边为 $0$，${inside ? "满足" : "不满足"} $${inside ? "\\le" : "\\ge"} ${rad * rad}$，所以圆心${inside ? "在" : "不在"}区域内，与圆${inside ? "内" : "外"}相符；直线${above ? "上方" : "下方"}紧挨着的点 $(0, ${c + (above ? 1 : -1)})$ 满足 $${c + (above ? 1 : -1)} ${above ? "\\ge" : "\\le"} ${c}$。`,
              ),
            ),
            [
              because(sys(!inside, above), circleWhy.en, circleWhy["zh-CN"]),
              because(sys(inside, !above), lineWhy.en, lineWhy["zh-CN"]),
              because(
                sys(!inside, !above),
                `Both signs are reversed. ${circleWhy.en} ${lineWhy.en}`,
                `两个符号都反了。${circleWhy["zh-CN"]}${lineWhy["zh-CN"]}`,
              ),
              because(
                wrongCenter,
                `This circle has center $(${-h}, ${-k})$; the center $${center}$ appears in the squares with the opposite signs, as $${circleTerm(h, k)}$.`,
                `这个圆的圆心是 $(${-h}, ${-k})$；圆心 $${center}$ 在平方里的符号相反，写作 $${circleTerm(h, k)}$。`,
              ),
            ],
          );
        },
      ),
    ],
  ),
  intro: t(
    "Is $(1, 2)$ in the graph of $x^{2} + y^{2} \\le 9$ and $y \\ge x$? The circle part gives $1 + 4 = 5 \\le 9$, so the point is inside the circle of radius $3$, and the line part gives $2 \\ge 1$, so it is above the line $y = x$. It satisfies both, so it is in the graph.\n\nCheck: $(-1, -2)$ also gives $5 \\le 9$, but $-2 \\ge -1$ is false, so that point, below the line, is not in the graph.\n\nIn this lesson we decide whether points satisfy a system of a circular and a linear inequality, and match the system to the region inside or outside a circle and above or below a line.",
    "$(1, 2)$ 在 $x^{2} + y^{2} \\le 9$ 且 $y \\ge x$ 的图象中吗？圆的部分得 $1 + 4 = 5 \\le 9$，所以点在半径为 $3$ 的圆内；直线部分得 $2 \\ge 1$，所以点在直线 $y = x$ 上方。两个都满足，所以它在图象中。\n\n检验：$(-1, -2)$ 也得 $5 \\le 9$，但 $-2 \\ge -1$ 不成立，所以这个在直线下方的点不在图象中。\n\n本课我们判断点是否满足由一个圆形不等式和一个线性不等式组成的不等式组，并把不等式组与圆内或圆外、直线上方或下方的区域对应起来。",
  ),
};

// ---------------------------------------------------------------------------
// Statistics and probability

/** studyGroups are populations a study can be about. */
const studyGroups = [
  { en: "students at a high school", zh: "一所高中的学生", n: [1200, 1500, 1800, 2400] },
  { en: "employees of a company", zh: "一家公司的员工", n: [300, 450, 600, 800] },
  { en: "residents of a town", zh: "一个镇的居民", n: [5000, 8000, 12000] },
  { en: "members of a gym", zh: "一家健身房的会员", n: [400, 650, 900] },
  { en: "patients at a clinic", zh: "一家诊所的病人", n: [700, 1100, 1600] },
] as const;

/** studyTopics are what a study measures, with a treatment that could be assigned. */
const studyTopics = [
  {
    en: "hours of sleep",
    zh: "睡眠时长",
    treat: "a new sleep app",
    treatZh: "一款新的睡眠应用",
    habit: "drink coffee after noon",
    habitZh: "午后喝咖啡",
  },
  {
    en: "test scores",
    zh: "考试成绩",
    treat: "a new study program",
    treatZh: "一个新的学习计划",
    habit: "study with music on",
    habitZh: "边听音乐边学习",
  },
  {
    en: "blood pressure",
    zh: "血压",
    treat: "a daily walking plan",
    treatZh: "每日散步计划",
    habit: "eat breakfast every day",
    habitZh: "每天吃早餐",
  },
  {
    en: "weekly exercise time",
    zh: "每周锻炼时间",
    treat: "a fitness tracker",
    treatZh: "一个健身手环",
    habit: "commute by bike",
    habitZh: "骑车通勤",
  },
] as const;

/** studyKinds are the kinds of statistical study. */
const studyKinds = [
  t("A census", "普查"),
  t("A sample survey", "抽样调查"),
  t("An experiment", "实验"),
  t("An observational study", "观察研究"),
] as const;

/** scopeConclusions are the conclusions a study's design allows. */
const scopeConclusions = [
  t("A cause-and-effect conclusion that applies to the whole population", "适用于整个总体的因果结论"),
  t("A cause-and-effect conclusion that applies only to the people in the study", "只适用于研究对象的因果结论"),
  t("An association, but not cause and effect, that applies to the whole population", "适用于整个总体的相关关系（而非因果关系）"),
  t("An association, but not cause and effect, that applies only to the people in the study", "只适用于研究对象的相关关系（而非因果关系）"),
] as const;

/** classifyingStatisticalStudies tells censuses, sample surveys, experiments and observational studies apart and the conclusions each allows. */
export const classifyingStatisticalStudies: TopicDef = {
  ...topic(
    "classifying-statistical-studies",
    t("Classifying Studies as Censuses, Sample Surveys, or Experiments", "把研究分为普查、抽样调查或实验"),
    t(
      "Classify a study as a census, a sample survey, an experiment or an observational study, and tell which conclusions random sampling and random assignment allow.",
      "把研究分为普查、抽样调查、实验或观察研究，并说出随机抽样和随机分组各自允许得出的结论。",
    ),
    ["biased-and-unbiased-samples", "correlation-and-causation"],
    ["S-IC.B.3", "S-IC.A.1"],
    [
      kp(
        "naming-the-kind-of-study",
        t("Naming the kind of study", "说出研究的类型"),
        t(
          "A **census** collects data from every member of the population. A **sample survey** collects data from a subset, ideally chosen at random, without changing anything. An **experiment** imposes a treatment, ideally assigning it at random, and compares the results with a control group. An **observational study** records what subjects already do, such as their habits, and compares groups without assigning anything.\n\n> **Watch out.** Comparing groups does not make an experiment: comparing people who already drink coffee after noon with those who do not is an observational study, because nobody assigned the coffee.",
          "**普查**收集总体中每一个成员的数据。**抽样调查**从总体的一部分（最好随机选取）收集数据，不改变任何条件。**实验**施加某种处理（最好随机分配），并把结果与对照组比较。**观察研究**记录研究对象本来的行为（如生活习惯），比较各组而不分配任何处理。\n\n> **注意。** 比较各组并不等于做实验：比较本来就午后喝咖啡的人和不喝的人，是观察研究，因为咖啡不是研究者分配的。",
        ),
        (rng) => {
          const g = rng.pick(studyGroups);
          const s = rng.pick(studyTopics);
          const total = rng.pick(g.n);
          const n = rng.pick([40, 60, 80, 100, 120, 150, 200]);
          const kind = rng.int(0, 3);
          const prompt = [
            t(
              `A researcher records the ${s.en} of every one of the ${total} ${g.en}.`,
              `一位研究者记录了全部 ${total} 名${g.zh}的${s.zh}。`,
            ),
            t(
              `A researcher randomly selects ${n} of the ${total} ${g.en} and asks them about their ${s.en}.`,
              `一位研究者从 ${total} 名${g.zh}中随机选取 ${n} 人，询问他们的${s.zh}。`,
            ),
            t(
              `A researcher randomly assigns ${n} ${g.en} to use ${s.treat} or not, and then compares the ${s.en} of the two groups.`,
              `一位研究者把 ${n} 名${g.zh}随机分为两组，一组使用${s.treatZh}，一组不使用，然后比较两组的${s.zh}。`,
            ),
            t(
              `A researcher asks ${n} ${g.en} whether they ${s.habit}, and compares the ${s.en} of those who do with those who do not.`,
              `一位研究者询问 ${n} 名${g.zh}是否${s.habitZh}，并比较这样做的人与不这样做的人的${s.zh}。`,
            ),
          ][kind]!;
          const why = [
            t("data come from every member of the population", "数据来自总体中的每一个成员"),
            t("data come from part of the population and nothing is imposed", "数据来自总体的一部分，且没有施加任何处理"),
            t("the researcher assigns a treatment and compares groups", "研究者分配了处理并比较各组"),
            t(
              "the researcher compares groups that chose their own habit, assigning nothing",
              "研究者比较的是自己选择习惯的各组，没有分配任何处理",
            ),
          ][kind]!;
          const needs = [
            t("A census needs data from every member of the population", "普查需要总体中每一个成员的数据"),
            t(
              "A sample survey only describes part of the population; it neither assigns a treatment nor compares groups",
              "抽样调查只描述总体的一部分，既不分配处理，也不比较各组",
            ),
            t("An experiment needs the researcher to assign a treatment", "实验需要研究者分配处理"),
            t("An observational study compares groups that chose for themselves", "观察研究比较的是自行选择的各组"),
          ];
          const check = [
            t("Had only some of them been asked, it would be a sample survey instead.", "如果只询问了其中一部分人，就是抽样调查了。"),
            t(
              "Nothing is assigned and no groups are compared, so it is neither an experiment nor an observational study.",
              "没有分配处理，也没有比较各组，所以既不是实验也不是观察研究。",
            ),
            t(
              "The researcher, not the subjects, decides who gets the treatment, which is what an experiment needs.",
              "由研究者而不是研究对象决定谁接受处理，这正是实验所需要的。",
            ),
            t(
              "The subjects chose their own habit, so nothing was assigned and it is not an experiment.",
              "习惯是研究对象自己选择的，没有分配任何处理，所以不是实验。",
            ),
          ][kind]!;
          return reasoned(
            pickChoice(
              rng,
              t(`${prompt.en} Which kind of study is this?`, `${prompt["zh-CN"]}这是哪种研究？`),
              studyKinds[kind]!,
              studyKinds.filter((_, i) => i !== kind),
              t(
                `**Step 1: what the researcher does.** Here ${why.en}.\n\n**Step 2: name the study.** So it is ${studyKinds[kind]!.en.toLowerCase()}.\n\n**Check.** ${check.en}`,
                `**第一步：研究者做了什么。** 这里${why["zh-CN"]}。\n\n**第二步：说出研究类型。** 所以这是${studyKinds[kind]!["zh-CN"]}。\n\n**检验。** ${check["zh-CN"]}`,
              ),
            ),
            studyKinds.flatMap((s, i) =>
              i === kind ? [] : [because(s, `${needs[i]!.en}; here ${why.en}.`, `${needs[i]!["zh-CN"]}；这里${why["zh-CN"]}。`)],
            ),
          );
        },
      ),
      kp(
        "what-the-design-allows",
        t("What the design allows", "研究设计允许的结论"),
        t(
          "**Random assignment** of treatments is what allows a cause-and-effect conclusion; without it, a difference between groups shows only an association, since the groups may differ in other ways. **Random sampling** from a population is what allows the results to be generalized to that population; volunteers or a convenient group speak only for themselves. The two questions are separate, so a study can have either, both or neither.\n\n> **Watch out.** Random assignment settles cause, not scope: volunteers randomly assigned to use a sleep app show the app's effect only for those volunteers, not for everyone.",
          "处理的**随机分配**才能得出因果结论；没有随机分配，组间差异只说明相关，因为各组可能在其他方面也不同。从总体中**随机抽样**才能把结果推广到总体；志愿者或方便选取的人群只能代表他们自己。这两个问题彼此独立，一项研究可以具备其中一种、两种都具备或都不具备。\n\n> **注意。** 随机分配解决的是因果，不是推广范围：被随机分组使用睡眠应用的志愿者，只能说明该应用对这些志愿者的作用，不能推广到所有人。",
        ),
        (rng) => {
          const g = rng.pick(studyGroups);
          const s = rng.pick(studyTopics);
          const n = rng.pick([40, 60, 80, 100, 120, 150, 200]);
          const sampled = rng.bool();
          const assigned = rng.bool();
          const who = sampled
            ? t(`randomly selects ${n} of the ${g.en}`, `从${g.zh}中随机选取 ${n} 人`)
            : t(`recruits ${n} volunteers from the ${g.en}`, `从${g.zh}中招募 ${n} 名志愿者`);
          const what = assigned
            ? t(
                `randomly assigns half of them to use ${s.treat}, and finds that this group has better ${s.en}`,
                `把他们随机分成两半，其中一半使用${s.treatZh}，发现这一组的${s.zh}更好`,
              )
            : t(
                `asks whether they ${s.habit}, and finds that those who do have better ${s.en}`,
                `询问他们是否${s.habitZh}，发现这样做的人${s.zh}更好`,
              );
          const k = (assigned ? 0 : 2) + (sampled ? 0 : 1);
          const causeWrong = (i: number) =>
            i < 2 && !assigned
              ? t(
                  "Cause and effect needs random assignment, and nothing was assigned here.",
                  "因果结论需要随机分配，而这里没有分配任何处理。",
                )
              : i >= 2 && assigned
                ? t(
                    "The treatment was randomly assigned, so the design supports cause and effect, not just an association.",
                    "处理是随机分配的，所以设计支持因果结论，而不只是相关关系。",
                  )
                : null;
          const scopeWrong = (i: number) =>
            i % 2 === 0 && !sampled
              ? t(
                  `The subjects were volunteers, so the result does not extend to all the ${g.en}.`,
                  `研究对象是志愿者，所以结果不能推广到所有${g.zh}。`,
                )
              : i % 2 === 1 && sampled
                ? t(
                    "The subjects were a random sample, so the result does extend to the population.",
                    "研究对象是随机样本，所以结果可以推广到总体。",
                  )
                : null;
          return reasoned(
            pickChoice(
              rng,
              t(
                `A researcher ${who.en}, ${what.en}. Which conclusion does the design support?`,
                `一位研究者${who["zh-CN"]}，${what["zh-CN"]}。这项研究的设计支持哪种结论？`,
              ),
              scopeConclusions[k]!,
              scopeConclusions.filter((_, i) => i !== k),
              t(
                `**Step 1: was the treatment assigned at random?** ${assigned ? "Yes, so cause and effect is supported." : "No, nothing was assigned, so only an association is supported."}\n\n**Step 2: were the subjects sampled at random?** ${sampled ? "Yes, they were a random sample, so the result applies to the population." : "No, they were volunteers, so the result applies only to them."}\n\n**Check.** The two answers are separate, and together they give: ${scopeConclusions[k]!.en.toLowerCase()}.`,
                `**第一步：处理是随机分配的吗？** ${assigned ? "是，所以支持因果结论。" : "不是，没有分配任何处理，所以只支持相关关系。"}\n\n**第二步：研究对象是随机抽取的吗？** ${sampled ? "是，他们是随机样本，所以结果适用于总体。" : "不是，他们是志愿者，所以结果只适用于他们。"}\n\n**检验。** 两个问题彼此独立，合起来得到：${scopeConclusions[k]!["zh-CN"]}。`,
              ),
            ),
            scopeConclusions.flatMap((s, i) => {
              const parts = [causeWrong(i), scopeWrong(i)].filter((x): x is Text => x !== null);
              return i === k ? [] : [because(s, parts.map((x) => x.en).join(" "), parts.map((x) => x["zh-CN"]).join(""))];
            }),
          );
        },
      ),
    ],
  ),
  intro: t(
    "A researcher randomly assigns $60$ students to use a new study program or not, and compares the test scores of the two groups. The researcher assigns the treatment, so this is an experiment, and because the assignment is random, a difference between the groups supports cause and effect.\n\nCheck: had the researcher only asked which students already study with music on, nothing would be assigned, and the study would be observational.\n\nIn this lesson we classify a study as a census, a sample survey, an experiment or an observational study, and tell which conclusions random sampling and random assignment allow.",
    "一位研究者把 $60$ 名学生随机分组，一组使用新的学习计划，一组不使用，然后比较两组的考试成绩。处理由研究者分配，所以这是实验；又因为分配是随机的，组间差异支持因果结论。\n\n检验：如果研究者只是询问哪些学生本来就边听音乐边学习，就没有分配任何处理，这项研究就是观察研究。\n\n本课我们把研究分为普查、抽样调查、实验或观察研究，并说出随机抽样和随机分组各自允许得出的结论。",
  ),
};

/** marbleColors are pairs of colors for a bag of marbles. */
const marbleColors = [
  { a: "red", aZh: "红", b: "blue", bZh: "蓝" },
  { a: "green", aZh: "绿", b: "yellow", bZh: "黄" },
  { a: "white", aZh: "白", b: "black", bZh: "黑" },
] as const;

/** targetFractions are probabilities to aim for, in lowest terms. */
const targetFractions = [
  [1, 2],
  [1, 3],
  [2, 3],
  [1, 4],
  [3, 4],
  [2, 5],
  [3, 5],
  [4, 5],
  [5, 6],
  [3, 8],
  [5, 8],
] as const;

/** adjustingOutcomesToATargetProbability finds how many outcomes to add, or how many there are, given a probability. */
export const adjustingOutcomesToATargetProbability: TopicDef = {
  ...topic(
    "adjusting-outcomes-to-a-target-probability",
    t("Adjusting Setups to Hit a Target Probability", "调整设置以达到目标概率"),
    t(
      "Solve for the number of outcomes of a kind that gives a stated probability, and for how many to add to reach a target probability.",
      "求出使概率等于给定值的某类结果的个数，以及为达到目标概率需要添加的个数。",
    ),
    ["single-events-in-probability", "equations-with-variables-on-both-sides", "proportions"],
    ["S-CP.A.1", "A-CED.A.1"],
    [
      kp(
        "solving-for-a-count",
        t("Solving for a count given a probability", "由概率求个数"),
        t(
          "If a bag holds $a$ marbles of one color and $n$ of another, the probability of drawing the first color is $\\frac{a}{a + n}$. When the probability is known, set the fraction equal to it and solve for the unknown count. With $6$ red marbles and $P(\\text{red}) = \\frac{2}{5}$, the total is $6 \\div \\frac{2}{5} = 15$, so there are $15 - 6 = 9$ marbles of the other color.\n\n> **Watch out.** Divide the count by the probability to get the total: $6 \\div \\frac{2}{5} = 15$, not $6 \\cdot \\frac{2}{5}$; and the other color is $15 - 6 = 9$, not the total $15$.",
          "若袋中有某种颜色的弹珠 $a$ 个，另一种颜色的 $n$ 个，则摸到第一种颜色的概率为 $\\frac{a}{a + n}$。已知概率时，令这个分数等于它，解出未知的个数。若有 $6$ 个红弹珠，且 $P(\\text{红}) = \\frac{2}{5}$，则总数为 $6 \\div \\frac{2}{5} = 15$，所以另一种颜色有 $15 - 6 = 9$ 个。\n\n> **注意。** 用个数除以概率得总数：$6 \\div \\frac{2}{5} = 15$，不是 $6 \\cdot \\frac{2}{5}$；另一种颜色是 $15 - 6 = 9$ 个，不是总数 $15$。",
        ),
        (rng) => {
          const c = rng.pick(marbleColors);
          const [p, q] = rng.pick(targetFractions);
          const m = rng.int(1, 8);
          const a = p * m;
          const total = q * m;
          const n = total - a;
          return numberProblem({
            prompt: t(
              `A bag contains only ${c.a} and ${c.b} marbles. There are $${a}$ ${c.a} marbles, and the probability of drawing a ${c.a} marble at random is $\\frac{${p}}{${q}}$. How many ${c.b} marbles are in the bag?`,
              `一个袋中只有${c.aZh}色和${c.bZh}色弹珠。${c.aZh}色弹珠有 $${a}$ 个，随机摸到${c.aZh}色弹珠的概率为 $\\frac{${p}}{${q}}$。袋中有多少个${c.bZh}色弹珠？`,
            ),
            answer: n,
            form: "integer",
            mistakes: [
              why(
                total,
                `This is the total number of marbles; subtract the $${a}$ ${c.a} ones.`,
                `这是弹珠的总数；还要减去 $${a}$ 个${c.aZh}色的。`,
              ),
              why(
                q - p,
                `This is $${q} - ${p}$ from the fraction, which is in lowest terms; the actual counts are $${m}$ times as large.`,
                `这是分数中的 $${q} - ${p}$；分数已约分，实际个数是它的 $${m}$ 倍。`,
              ),
              why(
                a * q - p,
                `This is $${a} \\cdot ${q} - ${p}$; the total is $${a} \\div \\frac{${p}}{${q}} = \\frac{${a} \\cdot ${q}}{${p}}$.`,
                `这是 $${a} \\cdot ${q} - ${p}$；总数是 $${a} \\div \\frac{${p}}{${q}} = \\frac{${a} \\cdot ${q}}{${p}}$。`,
              ),
              why(
                Math.round((a * (q - p)) / q),
                `This takes $\\frac{${q - p}}{${q}}$ of the $${a}$ ${c.a} marbles; take it of the total, $${total}$.`,
                `这里取的是 $${a}$ 个${c.aZh}色弹珠的 $\\frac{${q - p}}{${q}}$；应取总数 $${total}$ 的。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the total.** $\\frac{${a}}{\\text{total}} = \\frac{${p}}{${q}}$, so the total is $${a} \\div \\frac{${p}}{${q}} = ${total}$.\n\n**Step 2: the ${c.b} marbles.** $${total} - ${a} = ${n}$.\n\n**Check.** $\\frac{${a}}{${a} + ${n}} = \\frac{${a}}{${total}} = \\frac{${p}}{${q}}$.`,
              `**第一步：总数。** $\\frac{${a}}{\\text{总数}} = \\frac{${p}}{${q}}$，所以总数为 $${a} \\div \\frac{${p}}{${q}} = ${total}$。\n\n**第二步：${c.bZh}色弹珠。** $${total} - ${a} = ${n}$。\n\n**检验。** $\\frac{${a}}{${a} + ${n}} = \\frac{${a}}{${total}} = \\frac{${p}}{${q}}$。`,
            ),
          });
        },
      ),
      kp(
        "adding-to-reach-a-target",
        t("Adding outcomes to reach a target", "添加结果以达到目标概率"),
        t(
          "Adding $x$ marbles of one color increases both that color's count and the total. If there are $a$ of that color among $T$ marbles, the new probability is $\\frac{a + x}{T + x}$. Set it equal to the target and solve. With $3$ red among $10$ and a target of $\\frac{1}{2}$: $\\frac{3 + x}{10 + x} = \\frac{1}{2}$, so $6 + 2x = 10 + x$ and $x = 4$.\n\n> **Watch out.** The added marbles join the total too: solving $\\frac{3 + x}{10} = \\frac{1}{2}$ gives $x = 2$, but then the bag holds $12$ marbles, $5$ of them red, and $\\frac{5}{12} \\ne \\frac{1}{2}$.",
          "加入 $x$ 个某种颜色的弹珠，会同时增加该颜色的个数和总数。若 $T$ 个弹珠中有该颜色 $a$ 个，新的概率为 $\\frac{a + x}{T + x}$。令它等于目标概率并求解。若 $10$ 个中有 $3$ 个红色，目标为 $\\frac{1}{2}$：$\\frac{3 + x}{10 + x} = \\frac{1}{2}$，所以 $6 + 2x = 10 + x$，$x = 4$。\n\n> **注意。** 加入的弹珠也计入总数：解 $\\frac{3 + x}{10} = \\frac{1}{2}$ 得 $x = 2$，但这时袋中有 $12$ 个弹珠，其中 $5$ 个红色，$\\frac{5}{12} \\ne \\frac{1}{2}$。",
        ),
        (rng) => {
          const c = rng.pick(marbleColors);
          const [p, q] = rng.pick(targetFractions);
          const m = rng.int(2, 8);
          const finalA = p * m;
          const finalT = q * m;
          const x = rng.int(1, finalA - 1 > 0 ? finalA - 1 : 1);
          const a = finalA - x;
          const b = finalT - finalA;
          if (a < 1 || b < 1) return adjustingOutcomesToATargetProbability.knowledgePoints[1]!.generate(rng);
          const T = a + b;
          const naive = Q.of(p * T - q * a, q);
          return numberProblem({
            prompt: t(
              `A bag contains $${a}$ ${c.a} marbles and $${b}$ ${c.b} marbles. How many ${c.a} marbles must be added so that the probability of drawing a ${c.a} marble at random is $\\frac{${p}}{${q}}$?`,
              `一个袋中有 $${a}$ 个${c.aZh}色弹珠和 $${b}$ 个${c.bZh}色弹珠。需要再加入多少个${c.aZh}色弹珠，才能使随机摸到${c.aZh}色弹珠的概率为 $\\frac{${p}}{${q}}$？`,
            ),
            answer: x,
            form: "integer",
            mistakes: [
              why(
                naive,
                `This adds $x$ to the ${c.a} count but not to the total, solving $\\frac{${a} + x}{${T}} = \\frac{${p}}{${q}}$.`,
                `这里只把 $x$ 加到${c.aZh}色个数上，没有加到总数上，解的是 $\\frac{${a} + x}{${T}} = \\frac{${p}}{${q}}$。`,
              ),
              why(
                finalA,
                `This is the number of ${c.a} marbles after adding, $${a} + ${x}$; subtract the $${a}$ already there.`,
                `这是加入后${c.aZh}色弹珠的个数 $${a} + ${x}$；还要减去原有的 $${a}$ 个。`,
              ),
              why(finalT - T, `This is the number of marbles added.`, `这是加入的弹珠个数。`),
              p * T - a > 0
                ? why(
                    p * T - a,
                    `This is $${p} \\cdot ${T} - ${a}$, which drops the denominator $${q}$ of the target.`,
                    `这是 $${p} \\cdot ${T} - ${a}$，丢掉了目标概率的分母 $${q}$。`,
                  )
                : why(
                    x + 1,
                    `With $${x + 1}$ added the probability is $\\frac{${a + x + 1}}{${T + x + 1}}$, not $\\frac{${p}}{${q}}$.`,
                    `加入 $${x + 1}$ 个时概率是 $\\frac{${a + x + 1}}{${T + x + 1}}$，不是 $\\frac{${p}}{${q}}$。`,
                  ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the equation.** Adding $x$ ${c.a} marbles makes $${a} + x$ ${c.a} marbles among $${T} + x$.\n\n**Step 2: solve** $\\frac{${a} + x}{${T} + x} = \\frac{${p}}{${q}}$:${steps(`${q}(${a} + x) = ${p === 1 ? `${T} + x` : `${p}(${T} + x)`}`, `${q * a} + ${q}x = ${p * T} + ${p === 1 ? "" : p}x`, `${q - p === 1 ? "" : q - p}x = ${p * T - q * a}`)}${q - p === 1 ? "" : `So $x = ${x}$.\n\n`}**Check.** $\\frac{${a} + ${x}}{${T} + ${x}} = \\frac{${finalA}}{${finalT}} = \\frac{${p}}{${q}}$.`,
              `**第一步：列方程。** 加入 $x$ 个${c.aZh}色弹珠后，$${T} + x$ 个弹珠中有 $${a} + x$ 个${c.aZh}色。\n\n**第二步：解** $\\frac{${a} + x}{${T} + x} = \\frac{${p}}{${q}}$：${steps(`${q}(${a} + x) = ${p === 1 ? `${T} + x` : `${p}(${T} + x)`}`, `${q * a} + ${q}x = ${p * T} + ${p === 1 ? "" : p}x`, `${q - p === 1 ? "" : q - p}x = ${p * T - q * a}`)}${q - p === 1 ? "" : `所以 $x = ${x}$。\n\n`}**检验。** $\\frac{${a} + ${x}}{${T} + ${x}} = \\frac{${finalA}}{${finalT}} = \\frac{${p}}{${q}}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A bag holds $6$ red marbles and some blue ones, and the probability of drawing red is $\\frac{2}{5}$. The total is $6 \\div \\frac{2}{5} = 15$, so there are $15 - 6 = 9$ blue marbles.\n\nCheck: $\\frac{6}{6 + 9} = \\frac{6}{15} = \\frac{2}{5}$.\n\nIn this lesson we solve for the number of outcomes of a kind that gives a stated probability, and for how many to add to reach a target probability.",
    "袋中有 $6$ 个红弹珠和一些蓝弹珠，摸到红弹珠的概率为 $\\frac{2}{5}$。总数为 $6 \\div \\frac{2}{5} = 15$，所以蓝弹珠有 $15 - 6 = 9$ 个。\n\n检验：$\\frac{6}{6 + 9} = \\frac{6}{15} = \\frac{2}{5}$。\n\n本课我们求出使概率等于给定值的某类结果的个数，以及为达到目标概率需要添加的个数。",
  ),
};

/** PieSet is the data of a circle graph. */
interface PieSet {
  readonly names: readonly string[];
  readonly percents: readonly number[];
}

/** pieSvg draws a circle graph with each sector labeled by its name and percent. */
function pieSvg(d: PieSet): string {
  const [cx, cy, rad] = [160, 96, 86];
  let angle = -Math.PI / 2;
  let out = "";
  for (const [i, pct] of d.percents.entries()) {
    const sweep = (pct / 100) * 2 * Math.PI;
    const [x1, y1] = [cx + rad * Math.cos(angle), cy + rad * Math.sin(angle)];
    const [x2, y2] = [cx + rad * Math.cos(angle + sweep), cy + rad * Math.sin(angle + sweep)];
    out += `<path d="M ${cx} ${cy} L ${r(x1)} ${r(y1)} A ${rad} ${rad} 0 ${pct > 50 ? 1 : 0} 1 ${r(x2)} ${r(y2)} Z" fill="currentColor" fill-opacity="${0.06 + 0.07 * i}"/>`;
    const mid = angle + sweep / 2;
    out += `<text x="${r(cx + rad * 0.62 * Math.cos(mid))}" y="${r(cy + rad * 0.62 * Math.sin(mid))}">${d.names[i]}</text>`;
    out += `<text x="${r(cx + rad * 0.62 * Math.cos(mid))}" y="${r(cy + rad * 0.62 * Math.sin(mid) + 14)}">${pct}%</text>`;
    angle += sweep;
  }
  return svgDocument(cy + rad + 10, out);
}

/** pieContexts are what a circle graph divides. */
const pieContexts = [
  {
    en: "the favorite sports, A to E, of the students surveyed",
    zh: "受调查学生最喜欢的运动（A 到 E）",
    unit: "students",
    unitZh: "名学生",
  },
  { en: "a family's monthly budget in categories A to E", zh: "一个家庭按 A 到 E 类分配的月预算", unit: "dollars", unitZh: "美元" },
  { en: "the cars sold by a dealer in colors A to E", zh: "一家车行售出的 A 到 E 各色汽车", unit: "cars", unitZh: "辆车" },
] as const;

/** pieSet splits 100 percent into four or five multiples of 5. */
function pieSet(rng: Rng): { set: PieSet; ctx: (typeof pieContexts)[number] } {
  const ctx = rng.pick(pieContexts);
  const k = rng.int(4, 5);
  const parts = Array.from({ length: k }, () => 1);
  for (let left = 20 - k; left > 0; left--) parts[rng.int(0, k - 1)]! += 1;
  return { set: { names: ["A", "B", "C", "D", "E"].slice(0, k), percents: parts.map((p) => p * 5) }, ctx };
}

/** pieFigure draws a circle graph, with alt text giving each sector. */
function pieFigure(d: PieSet, en: string, zh: string): Figure {
  return {
    svg: pieSvg(d),
    alt: t(
      `Circle graph of ${en}: ${d.names.map((n, i) => `${n} ${d.percents[i]}%`).join(", ")}.`,
      `${zh}的扇形统计图：${d.names.map((n, i) => `${n} ${d.percents[i]}%`).join("，")}。`,
    ),
  };
}

/** circleGraphs reads amounts and central angles from circle graphs. */
export const circleGraphs: TopicDef = {
  ...topic(
    "circle-graphs",
    t("Circle Graphs", "扇形统计图"),
    t(
      "Find the amount a sector of a circle graph represents from the total, and the central angle of a sector from its percent.",
      "由总量求扇形统计图中某个扇形代表的数量，并由百分比求扇形的圆心角。",
    ),
    ["finding-part-of-a-number-given-a-whole-and-a-percentage", "central-angles-and-arcs"],
    ["6.RP.A.3.c", "7.SP.B.4"],
    [
      kp(
        "amounts-from-a-circle-graph",
        t("Amounts from a circle graph", "从扇形统计图读出数量"),
        t(
          "A **circle graph** splits a whole into sectors whose sizes show each category's percent of the total; the percents add up to $100\\%$. To find the amount a sector stands for, multiply the total by its percent. If $40\\%$ of $250$ people chose soccer, then $0.4 \\cdot 250 = 100$ people chose it. To compare two sectors, subtract their percents first and then take that percent of the total.\n\n> **Watch out.** Take the percent of the total, not the percent itself: $40\\%$ of $250$ people is $100$ people, not $40$.",
          "**扇形统计图**把整体分成若干扇形，扇形的大小表示各类别占总量的百分比，所有百分比之和为 $100\\%$。要求某个扇形代表的数量，用总量乘以它的百分比。若 $250$ 人中有 $40\\%$ 选择足球，则有 $0.4 \\cdot 250 = 100$ 人选择足球。比较两个扇形时，可以先把它们的百分比相减，再求总量的这个百分比。\n\n> **注意。** 要求总量的百分之几，而不是百分数本身：$250$ 人的 $40\\%$ 是 $100$ 人，不是 $40$ 人。",
        ),
        (rng) => {
          const { set, ctx } = pieSet(rng);
          const total = rng.pick([200, 240, 300, 400, 500, 600, 800, 1200]);
          const [i, j] = rng.sample(
            set.names.map((_, idx) => idx),
            2,
          ) as [number, number];
          const diff = rng.bool(0.4) && set.percents[i] !== set.percents[j];
          const [hi, lo] = set.percents[i]! >= set.percents[j]! ? [i, j] : [j, i];
          const pct = diff ? set.percents[hi]! - set.percents[lo]! : set.percents[i]!;
          const answer = (pct * total) / 100;
          return {
            ...numberProblem({
              prompt: diff
                ? t(
                    `The circle graph shows ${ctx.en}, a total of ${total} ${ctx.unit}. How many more ${ctx.unit} are in category ${set.names[hi]} than in category ${set.names[lo]}?`,
                    `扇形统计图表示${ctx.zh}，共 ${total} ${ctx.unitZh}。${set.names[hi]} 比 ${set.names[lo]} 多多少${ctx.unitZh}？`,
                  )
                : t(
                    `The circle graph shows ${ctx.en}, a total of ${total} ${ctx.unit}. How many ${ctx.unit} are in category ${set.names[i]}?`,
                    `扇形统计图表示${ctx.zh}，共 ${total} ${ctx.unitZh}。${set.names[i]} 有多少${ctx.unitZh}？`,
                  ),
              answer,
              form: "decimal",
              mistakes: [
                why(pct, `This is the percent itself; take $${pct}\\%$ of $${total}$.`, `这是百分数本身；应求 $${total}$ 的 $${pct}\\%$。`),
                why(
                  Q.of(set.percents[i]! * total, 100),
                  `This is the amount in category ${set.names[i]} alone; the question asks for the difference.`,
                  `这只是 ${set.names[i]} 一类的数量；题目问的是两者之差。`,
                ),
                why(
                  total - answer,
                  `This is $${total} - ${answer}$, ${diff ? "the total minus the difference" : `everything outside category ${set.names[i]}`}.`,
                  `这是 $${total} - ${answer}$，${diff ? "是总量减去差" : `是 ${set.names[i]} 以外的部分`}。`,
                ),
                why(
                  Math.round((pct * 360) / 100),
                  `This is the central angle of a $${pct}\\%$ sector in degrees, not an amount.`,
                  `这是 $${pct}\\%$ 扇形的圆心角度数，不是数量。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the percent.** ${diff ? `The difference is $${set.percents[hi]}\\% - ${set.percents[lo]}\\% = ${pct}\\%$ of the total.` : `Category ${set.names[i]} is $${pct}\\%$ of the total.`}\n\n**Step 2: the amount.** $${pct}\\%$ of $${total}$ is $${pct / 100} \\cdot ${total} = ${answer}$.\n\n**Check.** $\\frac{${answer}}{${total}} = ${pct / 100}$, which is $${pct}\\%$.`,
                `**第一步：百分比。** ${diff ? `两者相差 $${set.percents[hi]}\\% - ${set.percents[lo]}\\% = ${pct}\\%$。` : `${set.names[i]} 占总量的 $${pct}\\%$。`}\n\n**第二步：数量。** $${total}$ 的 $${pct}\\%$ 是 $${pct / 100} \\cdot ${total} = ${answer}$。\n\n**检验。** $\\frac{${answer}}{${total}} = ${pct / 100}$，即 $${pct}\\%$。`,
              ),
            }),
            figure: pieFigure(set, ctx.en, ctx.zh),
          };
        },
      ),
      kp(
        "central-angles-of-sectors",
        t("Central angles of sectors", "扇形的圆心角"),
        t(
          "A whole circle has $360^{\\circ}$, so a sector that is $p\\%$ of the graph has a central angle of $\\frac{p}{100} \\cdot 360^{\\circ}$. A sector of $25\\%$ has central angle $90^{\\circ}$, and one of $15\\%$ has $0.15 \\cdot 360^{\\circ} = 54^{\\circ}$. Going the other way, a central angle of $72^{\\circ}$ is $\\frac{72}{360} = 20\\%$ of the whole.\n\n> **Watch out.** A whole circle is $360^{\\circ}$, not $100$: a $15\\%$ sector has central angle $0.15 \\cdot 360^{\\circ} = 54^{\\circ}$, not $15^{\\circ}$.",
          "整个圆是 $360^{\\circ}$，所以占统计图 $p\\%$ 的扇形，其圆心角为 $\\frac{p}{100} \\cdot 360^{\\circ}$。占 $25\\%$ 的扇形圆心角为 $90^{\\circ}$，占 $15\\%$ 的为 $0.15 \\cdot 360^{\\circ} = 54^{\\circ}$。反过来，$72^{\\circ}$ 的圆心角占整体的 $\\frac{72}{360} = 20\\%$。\n\n> **注意。** 整个圆是 $360^{\\circ}$，不是 $100$：占 $15\\%$ 的扇形圆心角为 $0.15 \\cdot 360^{\\circ} = 54^{\\circ}$，不是 $15^{\\circ}$。",
        ),
        (rng) => {
          const { set, ctx } = pieSet(rng);
          const i = rng.int(0, set.names.length - 1);
          const pct = set.percents[i]!;
          const angle = (pct * 360) / 100;
          if (rng.bool(0.35)) {
            const total = rng.pick([200, 300, 400, 600, 900, 1200]);
            const count = (pct * total) / 100;
            return numberProblem({
              prompt: t(
                `In a circle graph of ${ctx.en}, the sector for ${set.names[i]} has a central angle of $${angle}^{\\circ}$. If the total is ${total} ${ctx.unit}, how many ${ctx.unit} are in category ${set.names[i]}?`,
                `在表示${ctx.zh}的扇形统计图中，${set.names[i]} 所对扇形的圆心角为 $${angle}^{\\circ}$。若总量为 ${total} ${ctx.unitZh}，${set.names[i]} 有多少${ctx.unitZh}？`,
              ),
              answer: count,
              form: "decimal",
              mistakes: [
                why(
                  angle,
                  `This is the angle in degrees; first turn it into a share of $360^{\\circ}$.`,
                  `这是角的度数；应先化成占 $360^{\\circ}$ 的份额。`,
                ),
                why(pct, `This is the percent; take $${pct}\\%$ of $${total}$.`, `这是百分数；应求 $${total}$ 的 $${pct}\\%$。`),
                why(
                  Q.of(angle * total, 100),
                  `This treats the angle as a percent; divide it by $360$, not $100$.`,
                  `这里把角当成了百分数；应除以 $360$，不是 $100$。`,
                ),
                why(total - count, `This is everything outside category ${set.names[i]}.`, `这是 ${set.names[i]} 以外的部分。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: the share.** The sector is $\\frac{${angle}}{360} = ${pct}\\%$ of the circle.\n\n**Step 2: the amount.** $${pct}\\%$ of $${total}$ is $${pct / 100} \\cdot ${total} = ${count}$.\n\n**Check.** $\\frac{${count}}{${total}} \\cdot 360^{\\circ} = ${angle}^{\\circ}$, the given angle.`,
                `**第一步：份额。** 该扇形占整个圆的 $\\frac{${angle}}{360} = ${pct}\\%$。\n\n**第二步：数量。** $${total}$ 的 $${pct}\\%$ 是 $${pct / 100} \\cdot ${total} = ${count}$。\n\n**检验。** $\\frac{${count}}{${total}} \\cdot 360^{\\circ} = ${angle}^{\\circ}$，正是已知的角。`,
              ),
            });
          }
          return {
            ...numberProblem({
              prompt: t(
                `The circle graph shows ${ctx.en}. What is the central angle, in degrees, of the sector for ${set.names[i]}?`,
                `扇形统计图表示${ctx.zh}。${set.names[i]} 所对扇形的圆心角是多少度？`,
              ),
              answer: angle,
              form: "decimal",
              mistakes: [
                why(
                  pct,
                  `This is the percent, not degrees; multiply $${pct / 100}$ by $360^{\\circ}$.`,
                  `这是百分数，不是度数；应用 $${pct / 100}$ 乘 $360^{\\circ}$。`,
                ),
                why(
                  Q.of(pct * 180, 100),
                  `This uses $180^{\\circ}$ for the whole circle; a full circle is $360^{\\circ}$.`,
                  `这里把整个圆当作 $180^{\\circ}$；整个圆是 $360^{\\circ}$。`,
                ),
                why(
                  Q.of(pct * 100, 360),
                  `This divides by $360$; multiply $${pct / 100}$ by $360$ instead.`,
                  `这里除以了 $360$；应用 $${pct / 100}$ 乘 $360$。`,
                ),
                why(
                  360 - angle,
                  `This is the angle of the rest of the graph, outside category ${set.names[i]}.`,
                  `这是 ${set.names[i]} 以外其余部分的角。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the percent.** Category ${set.names[i]} is $${pct}\\%$ of the graph.\n\n**Step 2: the angle.** $${pct / 100} \\cdot 360^{\\circ} = ${angle}^{\\circ}$.\n\n**Check.** $\\frac{${angle}}{360} = ${pct / 100}$, which is $${pct}\\%$.`,
                `**第一步：百分比。** ${set.names[i]} 占统计图的 $${pct}\\%$。\n\n**第二步：角。** $${pct / 100} \\cdot 360^{\\circ} = ${angle}^{\\circ}$。\n\n**检验。** $\\frac{${angle}}{360} = ${pct / 100}$，即 $${pct}\\%$。`,
              ),
            }),
            figure: pieFigure(set, ctx.en, ctx.zh),
          };
        },
      ),
    ],
  ),
  intro: t(
    "A circle graph of $300$ students shows that $35\\%$ chose soccer. So $0.35 \\cdot 300 = 105$ students chose soccer, and the soccer sector has a central angle of $0.35 \\cdot 360^{\\circ} = 126^{\\circ}$.\n\nCheck: $\\frac{105}{300} = 0.35$ and $\\frac{126}{360} = 0.35$, both $35\\%$.\n\nIn this lesson we find the amount a sector of a circle graph represents from the total, and the central angle of a sector from its percent.",
    "一幅关于 $300$ 名学生的扇形统计图显示 $35\\%$ 选择足球。所以有 $0.35 \\cdot 300 = 105$ 名学生选择足球，足球扇形的圆心角为 $0.35 \\cdot 360^{\\circ} = 126^{\\circ}$。\n\n检验：$\\frac{105}{300} = 0.35$，$\\frac{126}{360} = 0.35$，都是 $35\\%$。\n\n本课我们由总量求扇形统计图中某个扇形代表的数量，并由百分比求扇形的圆心角。",
  ),
};

// ---------------------------------------------------------------------------
// Focal distances of conics, sides and opposite angles, altitudes from the Pythagorean theorem, and packing boxes

/** triples are Pythagorean triples [p, q, r] with p² + q² = r². */
const triples = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
  [12, 16, 20],
  [7, 24, 25],
  [20, 21, 29],
] as const;

/** focalDistancePropertiesOfEllipsesAndHyperbolas uses the constant sum and difference of the distances to the foci. */
export const focalDistancePropertiesOfEllipsesAndHyperbolas: TopicDef = {
  ...topic(
    "focal-distance-properties-of-ellipses-and-hyperbolas",
    t("Using the Focus-Sum and Focus-Difference Properties of Conics", "运用圆锥曲线的焦距和与焦距差性质"),
    t(
      "Use the fact that the distances from a point of an ellipse to its foci add to $2a$, and that the distances from a point of a hyperbola to its foci differ by $2a$.",
      "利用椭圆上一点到两焦点的距离之和为 $2a$、双曲线上一点到两焦点的距离之差为 $2a$ 的性质。",
    ),
    ["foci-of-ellipses", "foci-of-hyperbolas"],
    ["G-GPE.A.3"],
    [
      kp(
        "the-focal-sum-of-an-ellipse",
        t("The focal sum of an ellipse", "椭圆的焦半径之和"),
        t(
          "An ellipse is the set of points whose distances to the two foci add to the same number, and that number is the length of the major axis, $2a$. Checking at an end of the major axis shows why: from $(a, 0)$ the foci $(\\pm c, 0)$ are $a - c$ and $a + c$ away, which add to $2a$. So if a point of the ellipse is $d$ from one focus, it is $2a - d$ from the other.\n\n> **Watch out.** $a^{2}$ is the larger denominator, wherever it sits: in $\\frac{x^{2}}{9} + \\frac{y^{2}}{25} = 1$, $a = 5$, so the distances add to $10$, not $6$.",
          "椭圆是到两个焦点的距离之和为同一个数的点的集合，这个数就是长轴的长 $2a$。在长轴的端点处检验就能看出原因：从 $(a, 0)$ 到焦点 $(\\pm c, 0)$ 的距离分别是 $a - c$ 和 $a + c$，和为 $2a$。所以若椭圆上一点到一个焦点的距离为 $d$，则它到另一个焦点的距离为 $2a - d$。\n\n> **注意。** $a^{2}$ 是较大的分母，无论它在哪一项下：在 $\\frac{x^{2}}{9} + \\frac{y^{2}}{25} = 1$ 中 $a = 5$，所以距离之和为 $10$，不是 $6$。",
        ),
        (rng) => {
          const [p, q, a] = rng.pick(triples);
          const [b, c] = rng.bool() ? [p, q] : [q, p];
          const vertical = rng.bool();
          const d = rng.int(a - c + 1, a + c - 1);
          const answer = 2 * a - d;
          const eq = vertical
            ? `\\frac{x^{2}}{${b * b}} + \\frac{y^{2}}{${a * a}} = 1`
            : `\\frac{x^{2}}{${a * a}} + \\frac{y^{2}}{${b * b}} = 1`;
          return numberProblem({
            prompt: t(
              `A point $P$ on the ellipse $${eq}$ is $${d}$ units from one focus. How far is $P$ from the other focus?`,
              `椭圆 $${eq}$ 上一点 $P$ 到一个焦点的距离为 $${d}$。$P$ 到另一个焦点的距离是多少？`,
            ),
            answer,
            form: "integer",
            mistakes: [
              why(
                d,
                `This is the given distance; the two distances are equal only when each is $a = ${a}$.`,
                `这是已知的距离；只有两者都等于 $a = ${a}$ 时才相等。`,
              ),
              why(
                Math.abs(2 * c - d),
                `This uses $2c = ${2 * c}$, the distance between the foci; the distances add to $2a = ${2 * a}$.`,
                `这里用了两焦点间的距离 $2c = ${2 * c}$；距离之和是 $2a = ${2 * a}$。`,
              ),
              why(
                Math.abs(2 * b - d),
                `This uses $2b = ${2 * b}$, the minor axis; the distances add to the major axis, $2a = ${2 * a}$.`,
                `这里用了短轴 $2b = ${2 * b}$；距离之和是长轴 $2a = ${2 * a}$。`,
              ),
              why(
                a + c - d,
                `This uses $a + c = ${a + c}$, the distance from a vertex to the far focus; the distances add to $2a = ${2 * a}$.`,
                `这里用了顶点到较远焦点的距离 $a + c = ${a + c}$；距离之和是 $2a = ${2 * a}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: find $a$.** The larger denominator is $a^{2} = ${a * a}$, so $a = ${a}$ and the distances to the foci add to $2a = ${2 * a}$.\n\n**Step 2: the other distance.** $${2 * a} - ${d} = ${answer}$.\n\n**Check.** $${d} + ${answer} = ${2 * a}$, the length of the major axis.`,
              `**第一步：求 $a$。** 较大的分母是 $a^{2} = ${a * a}$，所以 $a = ${a}$，到两焦点的距离之和为 $2a = ${2 * a}$。\n\n**第二步：另一个距离。** $${2 * a} - ${d} = ${answer}$。\n\n**检验。** $${d} + ${answer} = ${2 * a}$，正是长轴的长。`,
            ),
          });
        },
      ),
      kp(
        "the-focal-difference-of-a-hyperbola",
        t("The focal difference of a hyperbola", "双曲线的焦半径之差"),
        t(
          "A hyperbola is the set of points whose distances to the two foci differ by the same number, the distance $2a$ between its vertices. From the vertex $(a, 0)$ the foci $(\\pm c, 0)$ are $c - a$ and $c + a$ away, a difference of $2a$. So a point of the hyperbola that is $d$ from the nearer focus is $d + 2a$ from the farther one, and a point $D$ from the farther focus is $D - 2a$ from the nearer one.\n\n> **Watch out.** For a hyperbola $a^{2}$ is the denominator of the positive term, even when it is the smaller one: in $\\frac{x^{2}}{9} - \\frac{y^{2}}{16} = 1$, $a = 3$, so the distances differ by $6$, not $8$.",
          "双曲线是到两个焦点的距离之差为同一个数的点的集合，这个数就是两顶点之间的距离 $2a$。从顶点 $(a, 0)$ 到焦点 $(\\pm c, 0)$ 的距离分别是 $c - a$ 和 $c + a$，差为 $2a$。所以双曲线上一点若到较近焦点的距离为 $d$，则到较远焦点的距离为 $d + 2a$；若到较远焦点的距离为 $D$，则到较近焦点的距离为 $D - 2a$。\n\n> **注意。** 双曲线的 $a^{2}$ 是正项的分母，即使它较小：在 $\\frac{x^{2}}{9} - \\frac{y^{2}}{16} = 1$ 中 $a = 3$，所以距离之差为 $6$，不是 $8$。",
        ),
        (rng) => {
          const [p, q, c] = rng.pick(triples);
          const [a, b] = rng.bool() ? [p, q] : [q, p];
          const near = rng.int(c - a, c - a + 12);
          const far = near + 2 * a;
          const askFar = rng.bool();
          const answer = askFar ? far : near;
          const eq = `\\frac{x^{2}}{${a * a}} - \\frac{y^{2}}{${b * b}} = 1`;
          const which = askFar ? t("nearer", "较近") : t("farther", "较远");
          const other = askFar ? t("farther", "较远") : t("nearer", "较近");
          const shown = askFar ? near : far;
          return numberProblem({
            prompt: t(
              `A point $P$ on the hyperbola $${eq}$ is $${shown}$ units from the ${which.en} focus. How far is $P$ from the ${other.en} focus?`,
              `双曲线 $${eq}$ 上一点 $P$ 到${which["zh-CN"]}焦点的距离为 $${shown}$。$P$ 到${other["zh-CN"]}焦点的距离是多少？`,
            ),
            answer,
            form: "integer",
            mistakes: [
              why(
                askFar ? shown + a : shown - a,
                `This ${askFar ? "adds" : "subtracts"} $a = ${a}$; the distances differ by $2a = ${2 * a}$.`,
                `这里${askFar ? "加" : "减"}的是 $a = ${a}$；距离之差是 $2a = ${2 * a}$。`,
              ),
              why(
                askFar ? shown + 2 * c : Math.abs(shown - 2 * c),
                `This uses $2c = ${2 * c}$, the distance between the foci; the distances differ by $2a = ${2 * a}$.`,
                `这里用了两焦点间的距离 $2c = ${2 * c}$；距离之差是 $2a = ${2 * a}$。`,
              ),
              why(
                Math.abs(2 * a - shown),
                `This is $|${2 * a} - ${shown}|$; the ${other.en} distance is the ${which.en} one ${askFar ? "plus" : "minus"} $2a$.`,
                `这是 $|${2 * a} - ${shown}|$；到${other["zh-CN"]}焦点的距离是到${which["zh-CN"]}焦点的距离${askFar ? "加" : "减"} $2a$。`,
              ),
              why(
                askFar ? shown + 2 * b : Math.abs(shown - 2 * b),
                `This uses $2b = ${2 * b}$; the distances differ by $2a = ${2 * a}$, the distance between the vertices.`,
                `这里用了 $2b = ${2 * b}$；距离之差是两顶点间的距离 $2a = ${2 * a}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: find $a$.** The positive term has denominator $a^{2} = ${a * a}$, so $a = ${a}$ and the distances to the foci differ by $2a = ${2 * a}$.\n\n**Step 2: the other distance.** The ${other.en} focus is ${askFar ? `$${shown} + ${2 * a} = ${answer}$` : `$${shown} - ${2 * a} = ${answer}$`} away.\n\n**Check.** $${far} - ${near} = ${2 * a}$, and the nearer distance $${near}$ is at least $c - a = ${c - a}$, the distance from a vertex to its focus.`,
              `**第一步：求 $a$。** 正项的分母是 $a^{2} = ${a * a}$，所以 $a = ${a}$，到两焦点的距离之差为 $2a = ${2 * a}$。\n\n**第二步：另一个距离。** 到${other["zh-CN"]}焦点的距离为 ${askFar ? `$${shown} + ${2 * a} = ${answer}$` : `$${shown} - ${2 * a} = ${answer}$`}。\n\n**检验。** $${far} - ${near} = ${2 * a}$，且较近的距离 $${near}$ 不小于顶点到焦点的距离 $c - a = ${c - a}$。`,
            ),
          });
        },
      ),
      kp(
        "the-perimeter-of-a-focal-triangle",
        t("The perimeter of a focal triangle", "焦点三角形的周长"),
        t(
          "For a point $P$ of an ellipse with foci $F_{1}$ and $F_{2}$, the triangle $PF_{1}F_{2}$ has two sides whose sum is always $PF_{1} + PF_{2} = 2a$, and a third side $F_{1}F_{2} = 2c$, the distance between the foci. So its perimeter is $2a + 2c$ wherever $P$ is on the ellipse, even though the triangle itself changes shape as $P$ moves.\n\n> **Watch out.** For an ellipse $c^{2} = a^{2} - b^{2}$: in $\\frac{x^{2}}{25} + \\frac{y^{2}}{9} = 1$, $c = 4$, so the perimeter is $10 + 8 = 18$, not $10 + 6$ from the minor axis.",
          "对于以 $F_{1}$、$F_{2}$ 为焦点的椭圆上的一点 $P$，三角形 $PF_{1}F_{2}$ 有两条边之和恒为 $PF_{1} + PF_{2} = 2a$，第三条边 $F_{1}F_{2} = 2c$ 是两焦点间的距离。所以无论 $P$ 在椭圆上何处，周长都是 $2a + 2c$，尽管三角形本身的形状随 $P$ 的移动而改变。\n\n> **注意。** 椭圆中 $c^{2} = a^{2} - b^{2}$：在 $\\frac{x^{2}}{25} + \\frac{y^{2}}{9} = 1$ 中 $c = 4$，所以周长是 $10 + 8 = 18$，不是用短轴算的 $10 + 6$。",
        ),
        (rng) => {
          const [p, q, a] = rng.pick(triples);
          const [b, c] = rng.bool() ? [p, q] : [q, p];
          const answer = 2 * a + 2 * c;
          const vertical = rng.bool();
          const eq = vertical
            ? `\\frac{x^{2}}{${b * b}} + \\frac{y^{2}}{${a * a}} = 1`
            : `\\frac{x^{2}}{${a * a}} + \\frac{y^{2}}{${b * b}} = 1`;
          const axis = vertical ? "y" : "x";
          return numberProblem({
            prompt: t(
              `$F_{1}$ and $F_{2}$ are the foci of the ellipse $${eq}$, and $P$ is a point on the ellipse that is not on the $${axis}$-axis. What is the perimeter of triangle $PF_{1}F_{2}$?`,
              `$F_{1}$、$F_{2}$ 是椭圆 $${eq}$ 的焦点，$P$ 是椭圆上不在 $${axis}$ 轴上的一点。三角形 $PF_{1}F_{2}$ 的周长是多少？`,
            ),
            answer,
            form: "integer",
            mistakes: [
              why(
                2 * a,
                `This is $PF_{1} + PF_{2}$ alone; add the third side, $F_{1}F_{2} = 2c = ${2 * c}$.`,
                `这只是 $PF_{1} + PF_{2}$；还要加第三条边 $F_{1}F_{2} = 2c = ${2 * c}$。`,
              ),
              why(
                2 * a + c,
                `This adds $c$; the distance between the foci is $2c = ${2 * c}$.`,
                `这里加的是 $c$；两焦点间的距离是 $2c = ${2 * c}$。`,
              ),
              why(
                4 * a,
                `This takes $F_{1}F_{2}$ as $2a$; the distance between the foci is $2c = ${2 * c}$.`,
                `这里把 $F_{1}F_{2}$ 当成了 $2a$；两焦点间的距离是 $2c = ${2 * c}$。`,
              ),
              why(
                2 * a + 2 * b,
                `This uses the minor axis $2b = ${2 * b}$ for the distance between the foci, which is $2c = ${2 * c}$.`,
                `这里用短轴 $2b = ${2 * b}$ 代替了两焦点间的距离 $2c = ${2 * c}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: find $a$, $b$ and $c$.** Here $a = ${a}$ and $b = ${b}$, with the major axis along the $${axis}$-axis, so $c = \\sqrt{${a * a} - ${b * b}} = ${c}$.\n\n**Step 2: the perimeter.** $PF_{1} + PF_{2} = 2a = ${2 * a}$ and $F_{1}F_{2} = 2c = ${2 * c}$, so the perimeter is $${2 * a} + ${2 * c} = ${answer}$.\n\n**Check.** At an end of the minor axis, each focus is $\\sqrt{${b}^{2} + ${c}^{2}} = ${a}$ away, and $${a} + ${a} + ${2 * c} = ${answer}$.`,
              `**第一步：求 $a$、$b$、$c$。** 这里 $a = ${a}$，$b = ${b}$，长轴在 $${axis}$ 轴上，所以 $c = \\sqrt{${a * a} - ${b * b}} = ${c}$。\n\n**第二步：周长。** $PF_{1} + PF_{2} = 2a = ${2 * a}$，$F_{1}F_{2} = 2c = ${2 * c}$，所以周长为 $${2 * a} + ${2 * c} = ${answer}$。\n\n**检验。** 在短轴端点处，到每个焦点的距离都是 $\\sqrt{${b}^{2} + ${c}^{2}} = ${a}$，$${a} + ${a} + ${2 * c} = ${answer}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "On the ellipse $\\frac{x^{2}}{25} + \\frac{y^{2}}{9} = 1$, $a = 5$, so the distances from any of its points to the two foci add to $2a = 10$. A point $3$ units from one focus is $10 - 3 = 7$ units from the other.\n\nCheck: $c = \\sqrt{25 - 9} = 4$, and at the vertex $(5, 0)$ the distances to the foci $(\\pm 4, 0)$ are $1$ and $9$, which also add to $10$.\n\nIn this lesson we use the fact that the distances from a point of an ellipse to its foci add to $2a$, and that the distances from a point of a hyperbola to its foci differ by $2a$.",
    "在椭圆 $\\frac{x^{2}}{25} + \\frac{y^{2}}{9} = 1$ 上，$a = 5$，所以其上任一点到两焦点的距离之和为 $2a = 10$。到一个焦点距离为 $3$ 的点，到另一个焦点的距离为 $10 - 3 = 7$。\n\n检验：$c = \\sqrt{25 - 9} = 4$，在顶点 $(5, 0)$ 处到焦点 $(\\pm 4, 0)$ 的距离为 $1$ 和 $9$，和也是 $10$。\n\n本课我们利用椭圆上一点到两焦点的距离之和为 $2a$、双曲线上一点到两焦点的距离之差为 $2a$ 的性质。",
  ),
};

/** opposite names the side of triangle ABC opposite each vertex. */
const opposite = { A: "BC", B: "AC", C: "AB" } as const;

/** longestSideFigure shows triangle ABC with AB = 7, BC = 9 and AC = 5, the longest side BC and the largest angle A opposite it highlighted. */
const longestSideFigure: Figure = (() => {
  const [b, c]: Point[] = [
    [0, 0],
    [9, 0],
  ];
  const ax = 105 / 18;
  const a: Point = [ax, Math.sqrt(49 - ax * ax)];
  return {
    svg: sketch([
      { kind: "polygon", points: [a, b!, c!] },
      { kind: "segment", a: b!, b: c!, accent: true },
      { kind: "arc", vertex: a, from: c!, to: b!, accent: true },
      { kind: "side", a: b!, b: c!, text: "9" },
      { kind: "side", a: c!, b: a, text: "5" },
      { kind: "side", a, b: b!, text: "7" },
      { kind: "label", at: a, text: "A", dir: "n" },
      { kind: "label", at: b!, text: "B", dir: "sw" },
      { kind: "label", at: c!, text: "C", dir: "se" },
    ]),
    alt: t(
      "Triangle ABC with AB = 7, BC = 9 and AC = 5. The longest side, BC, is highlighted, and so is the angle at A, the vertex it does not touch, which is the largest angle.",
      "△ABC 中 AB = 7，BC = 9，AC = 5。最长边 BC 被高亮，它不经过的顶点 A 处的角也被高亮，这是最大的角。",
    ),
  };
})();

/** sideAngleRelationshipsInTriangles orders the sides of a triangle by the angles opposite them, and the reverse. */
export const sideAngleRelationshipsInTriangles: TopicDef = {
  ...topic(
    "side-angle-relationships-in-triangles",
    t("Side-Angle Relationships in Triangles", "三角形的边角关系"),
    t(
      "In a triangle the longest side is opposite the largest angle and the shortest side is opposite the smallest angle; use this to order sides from angles and angles from sides.",
      "在三角形中，最长边所对的角最大，最短边所对的角最小；利用这一点由角的大小比较边，由边的大小比较角。",
    ),
    ["angles-of-a-triangle", "the-triangle-inequality"],
    ["G-CO.C.10"],
    [
      kp(
        "ordering-sides-from-angles",
        t("Ordering sides from angles", "由角比较边"),
        t(
          "In any triangle, a larger angle lies opposite a longer side, so the sides are in the same order as the angles opposite them. Each side is named by the two vertices it joins and lies opposite the third: side $BC$ is opposite $\\angle A$. If two angles are given, find the third from the angle sum of $180^\\circ$ first, then pick the side across from the largest or the smallest angle.\n\n> **Watch out.** Find the third angle before choosing: with $m\\angle A = 50^\\circ$ and $m\\angle B = 60^\\circ$, the third angle $m\\angle C = 70^\\circ$ is the largest, so the longest side is $\\overline{AB}$, not $\\overline{AC}$.",
          "在任何三角形中，较大的角所对的边较长，所以各边的大小顺序与它们所对的角的大小顺序相同。每条边用它连接的两个顶点命名，并且与第三个顶点相对：边 $BC$ 与 $\\angle A$ 相对。若已知两个角，先用内角和 $180^\\circ$ 求出第三个角，再找出最大角或最小角对面的边。\n\n> **注意。** 先求出第三个角再判断：若 $m\\angle A = 50^\\circ$，$m\\angle B = 60^\\circ$，则第三个角 $m\\angle C = 70^\\circ$ 最大，所以最长边是 $\\overline{AB}$，不是 $\\overline{AC}$。",
        ),
        (rng) => {
          let A = 0;
          let B = 0;
          let C = 0;
          do {
            A = rng.int(4, 20) * 5;
            B = rng.int(4, 20) * 5;
            C = 180 - A - B;
          } while (C < 15 || A === B || B === C || A === C);
          const angles = { A, B, C };
          const longest = rng.bool();
          const pick = (Object.keys(angles) as ("A" | "B" | "C")[]).reduce((m, k) =>
            (longest ? angles[k] > angles[m] : angles[k] < angles[m]) ? k : m,
          );
          const side = (k: "A" | "B" | "C") => mathText(`\\overline{${opposite[k]}}`);
          const word = longest ? t("largest", "最大") : t("smallest", "最小");
          return reasoned(
            pickChoice(
              rng,
              t(
                `In triangle $ABC$, $m\\angle A = ${A}^\\circ$ and $m\\angle B = ${B}^\\circ$. Which side of the triangle is the ${longest ? "longest" : "shortest"}?`,
                `在三角形 $ABC$ 中，$m\\angle A = ${A}^\\circ$，$m\\angle B = ${B}^\\circ$。三角形的哪条边最${longest ? "长" : "短"}？`,
              ),
              side(pick),
              (["A", "B", "C"] as const).filter((k) => k !== pick).map(side),
              t(
                `**Step 1: the third angle.** $m\\angle C = 180^\\circ - ${A}^\\circ - ${B}^\\circ = ${C}^\\circ$.\n\n**Step 2: the side.** The ${longest ? "largest" : "smallest"} angle is $\\angle ${pick}$, so the ${longest ? "longest" : "shortest"} side is the one opposite it, $\\overline{${opposite[pick]}}$.\n\n**Check.** $${A}^\\circ + ${B}^\\circ + ${C}^\\circ = 180^\\circ$, and $\\overline{${opposite[pick]}}$ is the side that does not touch vertex $${pick}$.`,
                `**第一步：第三个角。** $m\\angle C = 180^\\circ - ${A}^\\circ - ${B}^\\circ = ${C}^\\circ$。\n\n**第二步：边。** 最${longest ? "大" : "小"}的角是 $\\angle ${pick}$，所以最${longest ? "长" : "短"}的边是它对面的边 $\\overline{${opposite[pick]}}$。\n\n**检验。** $${A}^\\circ + ${B}^\\circ + ${C}^\\circ = 180^\\circ$，且 $\\overline{${opposite[pick]}}$ 正是不经过顶点 $${pick}$ 的边。`,
              ),
            ),
            (["A", "B", "C"] as const)
              .filter((k) => k !== pick)
              .map((k) =>
                because(
                  side(k),
                  `$\\overline{${opposite[k]}}$ is opposite $\\angle ${k}$, which measures $${angles[k]}^\\circ$ and is not the ${word.en} angle.`,
                  `$\\overline{${opposite[k]}}$ 所对的是 $\\angle ${k}$，它等于 $${angles[k]}^\\circ$，不是${word["zh-CN"]}的角。`,
                ),
              ),
          );
        },
      ),
      kp(
        "ordering-angles-from-sides",
        t("Ordering angles from sides", "由边比较角"),
        t(
          "The relationship also works in reverse: the longest side of a triangle lies opposite its largest angle, and the shortest side opposite its smallest angle. So to find the largest angle when the three side lengths are known, locate the longest side and take the angle at the vertex that side does not touch. For sides $AB = 7$, $BC = 9$ and $AC = 5$, the longest side $BC$ is opposite $\\angle A$.\n\n> **Watch out.** The largest angle is across from the longest side, not at one of its ends: with $BC$ longest, the largest angle is $\\angle A$, not $\\angle B$ or $\\angle C$.",
          "这一关系反过来也成立：三角形的最长边所对的角最大，最短边所对的角最小。所以已知三边长度时，要找最大的角，就找出最长边，取它不经过的那个顶点处的角。若 $AB = 7$，$BC = 9$，$AC = 5$，最长边 $BC$ 所对的是 $\\angle A$。\n\n> **注意。** 最大的角在最长边的对面，而不在它的端点处：$BC$ 最长时，最大的角是 $\\angle A$，不是 $\\angle B$ 或 $\\angle C$。",
        ),
        (rng) => {
          let a = 0;
          let b = 0;
          let c = 0;
          do {
            a = rng.int(3, 15);
            b = rng.int(3, 15);
            c = rng.int(3, 15);
          } while (a === b || b === c || a === c || a + b <= c || b + c <= a || a + c <= b);
          const sides = { A: a, B: b, C: c };
          const largest = rng.bool();
          const pick = (Object.keys(sides) as ("A" | "B" | "C")[]).reduce((m, k) =>
            (largest ? sides[k] > sides[m] : sides[k] < sides[m]) ? k : m,
          );
          const angle = (k: "A" | "B" | "C") => mathText(`\\angle ${k}`);
          const rest = (["A", "B", "C"] as const).filter((k) => k !== pick);
          const word = largest ? t("longest", "最长") : t("shortest", "最短");
          return reasoned(
            pickChoice(
              rng,
              t(
                `In triangle $ABC$, $AB = ${c}$, $BC = ${a}$ and $AC = ${b}$. Which angle of the triangle is the ${largest ? "largest" : "smallest"}?`,
                `在三角形 $ABC$ 中，$AB = ${c}$，$BC = ${a}$，$AC = ${b}$。三角形的哪个角最${largest ? "大" : "小"}？`,
              ),
              angle(pick),
              rest.map(angle),
              t(
                `**Step 1: the side.** The ${largest ? "longest" : "shortest"} side is $${opposite[pick]} = ${sides[pick]}$.\n\n**Step 2: the angle.** That side is opposite $\\angle ${pick}$, the angle at the vertex it does not touch, so $\\angle ${pick}$ is the ${largest ? "largest" : "smallest"} angle.\n\n**Check.** The other sides, $${opposite[rest[0]!]} = ${sides[rest[0]!]}$ and $${opposite[rest[1]!]} = ${sides[rest[1]!]}$, are both ${largest ? "shorter" : "longer"} than $${sides[pick]}$.`,
                `**第一步：边。** 最${largest ? "长" : "短"}的边是 $${opposite[pick]} = ${sides[pick]}$。\n\n**第二步：角。** 这条边不经过顶点 $${pick}$，所以它所对的角 $\\angle ${pick}$ 最${largest ? "大" : "小"}。\n\n**检验。** 另外两条边 $${opposite[rest[0]!]} = ${sides[rest[0]!]}$ 和 $${opposite[rest[1]!]} = ${sides[rest[1]!]}$ 都比 $${sides[pick]}$ ${largest ? "短" : "长"}。`,
              ),
            ),
            rest.map((k) =>
              because(
                angle(k),
                `$\\angle ${k}$ is opposite $${opposite[k]} = ${sides[k]}$, which is not the ${word.en} side.`,
                `$\\angle ${k}$ 所对的边是 $${opposite[k]} = ${sides[k]}$，不是${word["zh-CN"]}的边。`,
              ),
            ),
          );
        },
        longestSideFigure,
      ),
    ],
  ),
  intro: t(
    "In triangle $PQR$, $m\\angle P = 40^\\circ$ and $m\\angle Q = 75^\\circ$, so $m\\angle R = 180^\\circ - 40^\\circ - 75^\\circ = 65^\\circ$. The largest angle is $\\angle Q$, so the longest side is $\\overline{PR}$, the side opposite it.\n\nCheck: $40^\\circ + 75^\\circ + 65^\\circ = 180^\\circ$, and $\\overline{PR}$ is the side that does not touch vertex $Q$.\n\nIn this lesson we order the sides of a triangle by the angles opposite them, and the angles by the sides opposite them.",
    "在三角形 $PQR$ 中，$m\\angle P = 40^\\circ$，$m\\angle Q = 75^\\circ$，所以 $m\\angle R = 180^\\circ - 40^\\circ - 75^\\circ = 65^\\circ$。最大的角是 $\\angle Q$，所以最长边是它对面的边 $\\overline{PR}$。\n\n检验：$40^\\circ + 75^\\circ + 65^\\circ = 180^\\circ$，且 $\\overline{PR}$ 正是不经过顶点 $Q$ 的边。\n\n本课我们由三角形各角的大小比较它们所对的边，由各边的长短比较它们所对的角。",
  ),
};

/** findingAltitudesUsingThePythagoreanTheorem finds altitudes and areas of isosceles and equilateral triangles from their sides. */
export const findingAltitudesUsingThePythagoreanTheorem: TopicDef = {
  ...topic(
    "finding-altitudes-using-the-pythagorean-theorem",
    t("Finding Altitudes Using the Pythagorean Theorem", "用勾股定理求高"),
    t(
      "Split an isosceles or equilateral triangle along the altitude to its base into two congruent right triangles, and find the altitude and the area with the Pythagorean theorem.",
      "沿底边上的高把等腰三角形或等边三角形分成两个全等的直角三角形，再用勾股定理求高和面积。",
    ),
    ["the-pythagorean-theorem", "isosceles-triangles", "areas-of-triangles"],
    ["8.G.B.7", "G-SRT.C.8"],
    [
      kp(
        "the-altitude-of-an-isosceles-triangle",
        t("The altitude of an isosceles triangle", "等腰三角形的高"),
        t(
          "The altitude from the vertex angle of an isosceles triangle meets the base at its midpoint, cutting the triangle into two congruent right triangles. In each, a leg of the isosceles triangle is the hypotenuse, half the base is one leg, and the altitude is the other leg. So with legs $s$ and base $b$, the altitude is $h = \\sqrt{s^{2} - \\left(\\frac{b}{2}\\right)^{2}}$; with $s = 13$ and $b = 10$, $h = \\sqrt{169 - 25} = 12$.\n\n> **Watch out.** Use half the base, not the whole base: with legs $13$ and base $10$ the right triangle has legs $5$ and $h$, so $h = \\sqrt{13^{2} - 5^{2}} = 12$; $13^{2} - 10^{2} = 69$ does not give the altitude.",
          "等腰三角形从顶角出发的高与底边交于底边的中点，把三角形分成两个全等的直角三角形。在每个直角三角形中，等腰三角形的腰是斜边，底边的一半是一条直角边，高是另一条直角边。所以腰长为 $s$、底边为 $b$ 时，高为 $h = \\sqrt{s^{2} - \\left(\\frac{b}{2}\\right)^{2}}$；当 $s = 13$，$b = 10$ 时，$h = \\sqrt{169 - 25} = 12$。\n\n> **注意。** 要用底边的一半，而不是整条底边：腰长 $13$、底边 $10$ 时，直角三角形的两条直角边是 $5$ 和 $h$，所以 $h = \\sqrt{13^{2} - 5^{2}} = 12$；$13^{2} - 10^{2} = 69$ 得不到高。",
        ),
        (rng) => {
          const [p0, q0, r0] = rng.pick(triples);
          const k = r0 > 15 ? 1 : rng.int(1, 3);
          const [p, q] = (rng.bool() ? [p0, q0] : [q0, p0]).map((v) => v * k) as [number, number];
          const r = r0 * k;
          const area = rng.bool();
          const answer = area ? p * q : q;
          return numberProblem({
            prompt: t(
              `An isosceles triangle has two sides of length $${r}$ and a base of length $${2 * p}$. What is ${area ? "the area of the triangle" : "the length of the altitude to the base"}?`,
              `一个等腰三角形的两腰长为 $${r}$，底边长为 $${2 * p}$。${area ? "这个三角形的面积" : "底边上的高"}是多少？`,
            ),
            answer,
            form: "integer",
            mistakes: (area
              ? [
                  why(
                    2 * p * q,
                    `This is base times height without the $\\frac{1}{2}$; the area is $\\frac{1}{2} \\cdot ${2 * p} \\cdot ${q}$.`,
                    `这是底乘高，漏了 $\\frac{1}{2}$；面积是 $\\frac{1}{2} \\cdot ${2 * p} \\cdot ${q}$。`,
                  ),
                  why(
                    p * r,
                    `This uses the leg $${r}$ as the height; the height is the altitude $${q}$.`,
                    `这里把腰 $${r}$ 当成了高；高是 $${q}$。`,
                  ),
                  why(
                    Q.of(p * q, 2),
                    `This takes $\\frac{1}{2}$ of half the base; use the whole base $${2 * p}$.`,
                    `这里对底边的一半又乘了 $\\frac{1}{2}$；应用整条底边 $${2 * p}$。`,
                  ),
                  why(
                    r * r,
                    `This is the leg squared, $${r}^{2}$, not an area of the triangle.`,
                    `这是腰长的平方 $${r}^{2}$，不是三角形的面积。`,
                  ),
                ]
              : [
                  why(
                    r - p,
                    `This subtracts the lengths; subtract their squares, $${r}^{2} - ${p}^{2}$, and take the square root.`,
                    `这里直接把长度相减；应把平方相减，$${r}^{2} - ${p}^{2}$，再开平方。`,
                  ),
                  why(
                    Math.round(Math.sqrt(r * r + p * p)),
                    `This adds the squares; the leg $${r}$ is the hypotenuse, so subtract: $${r}^{2} - ${p}^{2}$.`,
                    `这里把平方相加；腰 $${r}$ 是斜边，应相减：$${r}^{2} - ${p}^{2}$。`,
                  ),
                  why(
                    2 * q,
                    `This doubles the altitude; halving the base does not halve the height.`,
                    `这里把高加倍了；底边取一半并不会使高减半。`,
                  ),
                  why(
                    r,
                    `This is the leg; the altitude is shorter than the leg, which is the hypotenuse.`,
                    `这是腰长；高比作为斜边的腰短。`,
                  ),
                ]
            ).filter(firsts),
            solution: t(
              `**Step 1: half the base.** The altitude bisects the base, so each half is $\\frac{${2 * p}}{2} = ${p}$.\n\n**Step 2: the altitude.** $h = \\sqrt{${r}^{2} - ${p}^{2}} = \\sqrt{${r * r - p * p}} = ${q}$.${area ? `\n\n**Step 3: the area.** $\\frac{1}{2} \\cdot ${2 * p} \\cdot ${q} = ${p * q}$.` : ""}\n\n**Check.** $${p}^{2} + ${q}^{2} = ${p * p} + ${q * q} = ${r * r} = ${r}^{2}$.`,
              `**第一步：底边的一半。** 高平分底边，所以每一半长 $\\frac{${2 * p}}{2} = ${p}$。\n\n**第二步：高。** $h = \\sqrt{${r}^{2} - ${p}^{2}} = \\sqrt{${r * r - p * p}} = ${q}$。${area ? `\n\n**第三步：面积。** $\\frac{1}{2} \\cdot ${2 * p} \\cdot ${q} = ${p * q}$。` : ""}\n\n**检验。** $${p}^{2} + ${q}^{2} = ${p * p} + ${q * q} = ${r * r} = ${r}^{2}$。`,
            ),
          });
        },
      ),
      kp(
        "the-altitude-of-an-equilateral-triangle",
        t("The altitude of an equilateral triangle", "等边三角形的高"),
        t(
          "An equilateral triangle with side $s$ is isosceles from every vertex, so an altitude splits it into two right triangles with hypotenuse $s$ and one leg $\\frac{s}{2}$. The altitude is $h = \\sqrt{s^{2} - \\frac{s^{2}}{4}} = \\sqrt{\\frac{3s^{2}}{4}} = \\frac{s\\sqrt{3}}{2}$, and the area is $\\frac{1}{2} \\cdot s \\cdot \\frac{s\\sqrt{3}}{2} = \\frac{s^{2}\\sqrt{3}}{4}$. These are the side ratios of a $30$-$60$-$90$ triangle.\n\n> **Watch out.** The altitude is $\\frac{s\\sqrt{3}}{2}$, not $s\\sqrt{3}$: for $s = 6$ it is $3\\sqrt{3} \\approx 5.2$, shorter than the side, as a leg of a right triangle must be.",
          "边长为 $s$ 的等边三角形从每个顶点看都是等腰三角形，所以一条高把它分成两个直角三角形，斜边为 $s$，一条直角边为 $\\frac{s}{2}$。高为 $h = \\sqrt{s^{2} - \\frac{s^{2}}{4}} = \\sqrt{\\frac{3s^{2}}{4}} = \\frac{s\\sqrt{3}}{2}$，面积为 $\\frac{1}{2} \\cdot s \\cdot \\frac{s\\sqrt{3}}{2} = \\frac{s^{2}\\sqrt{3}}{4}$。这正是 $30$-$60$-$90$ 三角形的边长比。\n\n> **注意。** 高是 $\\frac{s\\sqrt{3}}{2}$，不是 $s\\sqrt{3}$：$s = 6$ 时高为 $3\\sqrt{3} \\approx 5.2$，比边长短，因为它是直角三角形的直角边。",
        ),
        (rng) => {
          const s = rng.int(2, 14);
          const area = rng.bool();
          const coef = area ? Q.of(s * s, 4) : Q.of(s, 2);
          const shown = (c: Q) => (c.isInteger() ? `${c.toLatex()}\\sqrt{3}` : `\\frac{${c.n}\\sqrt{3}}{${c.d}}`);
          const say = (response: string, en: string, zh: string) => ({ response, feedback: t(en, zh) });
          const problem = radicalProblem({
            prompt: t(
              `What is the ${area ? "area" : "length of an altitude"} of an equilateral triangle with side length $${s}$? Give the exact value.`,
              `边长为 $${s}$ 的等边三角形的${area ? "面积" : "高"}是多少？请给出精确值。`,
            ),
            answer: [coef, 3],
            wrong: area
              ? [shown(Q.of(s * s, 2)), `${(s * s) / 2}`, ...(s === 2 ? [] : [shown(Q.of(s, 2))])]
              : [`${s}\\sqrt{3}`, `${s / 2}`, `\\frac{${s}\\sqrt{2}}{2}`],
            solution: t(
              `**Step 1: the altitude.** Half the base is $\\frac{${s}}{2}$, so $h = \\sqrt{${s}^{2} - \\left(\\frac{${s}}{2}\\right)^{2}} = \\sqrt{\\frac{${3 * s * s}}{4}} = ${shown(Q.of(s, 2))}$.${area ? `\n\n**Step 2: the area.** $\\frac{1}{2} \\cdot ${s} \\cdot \\frac{${s}\\sqrt{3}}{2} = ${shown(coef)}$.` : ""}\n\n**Check.** ${area ? `The formula $\\frac{s^{2}\\sqrt{3}}{4}$ with $s = ${s}$ gives $\\frac{${s * s}\\sqrt{3}}{4} = ${shown(coef)}$.` : `$\\left(\\frac{${s}}{2}\\right)^{2} + \\left(${shown(coef)}\\right)^{2} = \\frac{${s * s}}{4} + \\frac{${3 * s * s}}{4} = ${s * s} = ${s}^{2}$.`}`,
              `**第一步：高。** 底边的一半为 $\\frac{${s}}{2}$，所以 $h = \\sqrt{${s}^{2} - \\left(\\frac{${s}}{2}\\right)^{2}} = \\sqrt{\\frac{${3 * s * s}}{4}} = ${shown(Q.of(s, 2))}$。${area ? `\n\n**第二步：面积。** $\\frac{1}{2} \\cdot ${s} \\cdot \\frac{${s}\\sqrt{3}}{2} = ${shown(coef)}$。` : ""}\n\n**检验。** ${area ? `用公式 $\\frac{s^{2}\\sqrt{3}}{4}$，$s = ${s}$ 时得 $\\frac{${s * s}\\sqrt{3}}{4} = ${shown(coef)}$。` : `$\\left(\\frac{${s}}{2}\\right)^{2} + \\left(${shown(coef)}\\right)^{2} = \\frac{${s * s}}{4} + \\frac{${3 * s * s}}{4} = ${s * s} = ${s}^{2}$。`}`,
            ),
          });
          const mistakes = (
            area
              ? [
                  say(
                    shown(Q.of(s * s, 2)),
                    `This uses $${s}\\sqrt{3}$ as the height; the altitude is $\\frac{${s}\\sqrt{3}}{2}$.`,
                    `这里把 $${s}\\sqrt{3}$ 当成了高；高是 $\\frac{${s}\\sqrt{3}}{2}$。`,
                  ),
                  say(
                    `${(s * s) / 2}`,
                    `This uses the side $${s}$ as the height; the altitude is shorter, $\\frac{${s}\\sqrt{3}}{2}$.`,
                    `这里把边长 $${s}$ 当成了高；高更短，是 $\\frac{${s}\\sqrt{3}}{2}$。`,
                  ),
                  say(
                    shown(Q.of(s, 2)),
                    `This is the altitude; the area is $\\frac{1}{2} \\cdot ${s}$ times it.`,
                    `这是高；面积还要用 $\\frac{1}{2} \\cdot ${s}$ 乘它。`,
                  ),
                ]
              : [
                  say(
                    `${s}\\sqrt{3}`,
                    `This drops the $\\frac{1}{2}$: $h = \\frac{s\\sqrt{3}}{2}$, which is shorter than the side.`,
                    `这里漏了 $\\frac{1}{2}$：$h = \\frac{s\\sqrt{3}}{2}$，比边长短。`,
                  ),
                  say(
                    `${s / 2}`,
                    `This is half the base, the other leg of the right triangle, not the altitude.`,
                    `这是底边的一半，是直角三角形的另一条直角边，不是高。`,
                  ),
                  say(
                    `\\frac{${s}\\sqrt{2}}{2}`,
                    `This uses $\\sqrt{2}$ from a $45$-$45$-$90$ triangle; an altitude splits an equilateral triangle into $30$-$60$-$90$ triangles.`,
                    `这里用了 $45$-$45$-$90$ 三角形的 $\\sqrt{2}$；高把等边三角形分成的是 $30$-$60$-$90$ 三角形。`,
                  ),
                ]
          ).filter((m) => problem.wrong?.includes(m.response));
          return { ...problem, mistakes };
        },
      ),
    ],
  ),
  intro: t(
    "An isosceles triangle has legs $10$ and base $12$. The altitude to the base cuts it into two right triangles with hypotenuse $10$ and one leg $6$, so $h = \\sqrt{10^{2} - 6^{2}} = \\sqrt{64} = 8$ and the area is $\\frac{1}{2} \\cdot 12 \\cdot 8 = 48$.\n\nCheck: $6^{2} + 8^{2} = 36 + 64 = 100 = 10^{2}$.\n\nIn this lesson we find the altitudes and areas of isosceles and equilateral triangles with the Pythagorean theorem.",
    "一个等腰三角形的腰长为 $10$，底边为 $12$。底边上的高把它分成两个直角三角形，斜边为 $10$，一条直角边为 $6$，所以 $h = \\sqrt{10^{2} - 6^{2}} = \\sqrt{64} = 8$，面积为 $\\frac{1}{2} \\cdot 12 \\cdot 8 = 48$。\n\n检验：$6^{2} + 8^{2} = 36 + 64 = 100 = 10^{2}$。\n\n本课我们用勾股定理求等腰三角形和等边三角形的高与面积。",
  ),
};

/** packingRectangularBoxes counts how many congruent boxes fit in a larger box. */
export const packingRectangularBoxes: TopicDef = {
  ...topic(
    "packing-rectangular-boxes",
    t("Packing Rectangular Boxes", "装箱问题"),
    t(
      "Count how many congruent boxes or cubes fit in a larger box by fitting whole numbers of them along each edge and multiplying, rather than dividing the volumes.",
      "计算一个大箱子中能装下多少个全等的小箱子或小正方体：沿每条棱放下整数个，再把三个数相乘，而不是用体积相除。",
    ),
    ["volumes-of-right-rectangular-prisms"],
    ["5.MD.C.5", "6.G.A.2"],
    [
      kp(
        "boxes-that-fill-the-space",
        t("Boxes that fill the space exactly", "恰好装满的箱子"),
        t(
          "When each edge of the small box divides the matching edge of the large one, the small boxes stack into layers with no gaps. Along each edge, the number of boxes is the large length divided by the small length, and the total is the product of the three counts. A $12 \\times 10 \\times 6$ box holds $\\frac{12}{4} \\cdot \\frac{10}{5} \\cdot \\frac{6}{3} = 3 \\cdot 2 \\cdot 2 = 12$ boxes measuring $4 \\times 5 \\times 3$.\n\n> **Watch out.** Multiply the three counts, do not add them: $3 + 2 + 2 = 7$ is not the number of boxes; the boxes form $2$ layers of $3 \\cdot 2 = 6$.",
          "当小箱子的每条棱都能整除大箱子对应的棱时，小箱子可以一层层地无缝堆放。沿每条棱放下的箱子数是大箱子的长度除以小箱子的长度，总数就是三个数的乘积。一个 $12 \\times 10 \\times 6$ 的箱子能装下 $\\frac{12}{4} \\cdot \\frac{10}{5} \\cdot \\frac{6}{3} = 3 \\cdot 2 \\cdot 2 = 12$ 个 $4 \\times 5 \\times 3$ 的箱子。\n\n> **注意。** 三个数要相乘，不是相加：$3 + 2 + 2 = 7$ 不是箱子数；箱子排成 $2$ 层，每层 $3 \\cdot 2 = 6$ 个。",
        ),
        (rng) => {
          const small = [rng.int(2, 6), rng.int(2, 6), rng.int(1, 4)];
          const counts = [rng.int(2, 5), rng.int(2, 5), rng.int(1, 4)];
          const big = small.map((v, i) => v * counts[i]!);
          const answer = counts[0]! * counts[1]! * counts[2]!;
          const dims = (d: number[]) => d.join(" \\times ");
          const quotients = big.map((v, i) => (small[i] === 1 ? `${v}` : `\\frac{${v}}{${small[i]}}`)).join(", ");
          return numberProblem({
            prompt: t(
              `How many boxes measuring $${dims(small)}$ inches fit inside a crate measuring $${dims(big)}$ inches, if every box is placed with its edges parallel to the matching edges of the crate?`,
              `若每个箱子的棱都与货箱对应的棱平行放置，一个 $${dims(big)}$ 英寸的货箱中能装下多少个 $${dims(small)}$ 英寸的箱子？`,
            ),
            answer,
            form: "integer",
            mistakes: [
              why(
                counts[0]! + counts[1]! + counts[2]!,
                `This adds the three counts; the boxes form a grid, so multiply them.`,
                `这是把三个数相加；箱子排成立体的格子，应相乘。`,
              ),
              why(
                counts[0]! * counts[1]!,
                `This counts one layer only; there are $${counts[2]}$ layers.`,
                `这只算了一层；共有 $${counts[2]}$ 层。`,
              ),
              why(answer * 2, `This is twice the count; each box is counted once.`, `这是总数的两倍；每个箱子只算一次。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: count along each edge.** The crate holds $${quotients}$, that is, $${counts.join(", ")}$ boxes along its edges.\n\n**Step 2: multiply.** $${counts.join(" \\cdot ")} = ${answer}$ boxes.\n\n**Check.** $${answer}$ boxes of volume $${small[0]! * small[1]! * small[2]!}$ fill $${answer * small[0]! * small[1]! * small[2]!}$ cubic inches, the whole crate: $${dims(big)} = ${big[0]! * big[1]! * big[2]!}$.`,
              `**第一步：沿每条棱计数。** 沿三条棱分别能放 $${quotients}$，即 $${counts.join(", ")}$ 个箱子。\n\n**第二步：相乘。** $${counts.join(" \\cdot ")} = ${answer}$ 个。\n\n**检验。** $${answer}$ 个体积为 $${small[0]! * small[1]! * small[2]!}$ 的箱子共 $${answer * small[0]! * small[1]! * small[2]!}$ 立方英寸，正好填满货箱：$${dims(big)} = ${big[0]! * big[1]! * big[2]!}$。`,
            ),
          });
        },
      ),
      kp(
        "cubes-that-leave-gaps",
        t("Cubes that leave gaps", "留有空隙的正方体"),
        t(
          "When an edge of the large box is not a multiple of the cube's edge, only whole cubes fit along it and the leftover space is wasted, so take the whole-number part of each quotient. Cubes with $3$-inch edges in a $10 \\times 8 \\times 7$ box fit $3$, $2$ and $2$ along the edges, $12$ in all. Dividing the volumes, $\\frac{560}{27} \\approx 20$, overcounts, because the gaps cannot be filled with whole cubes.\n\n> **Watch out.** Round each quotient down, not up: $\\frac{10}{3} = 3\\frac{1}{3}$ means $3$ cubes fit along that edge; a fourth would stick out.",
          "当大箱子的某条棱不是正方体棱长的倍数时，沿这条棱只能放下整数个正方体，剩余的空间被浪费，所以每个商只取整数部分。棱长 $3$ 英寸的正方体放进 $10 \\times 8 \\times 7$ 的箱子，沿三条棱分别能放 $3$、$2$、$2$ 个，共 $12$ 个。用体积相除得 $\\frac{560}{27} \\approx 20$，算多了，因为空隙无法用完整的正方体填满。\n\n> **注意。** 每个商要向下取整，不能向上：$\\frac{10}{3} = 3\\frac{1}{3}$ 表示沿这条棱能放 $3$ 个，第 $4$ 个会伸出箱外。",
        ),
        (rng) => {
          let e = 0;
          let big: number[] = [];
          let counts: number[] = [];
          let answer = 0;
          let byVolume = 0;
          do {
            e = rng.int(2, 5);
            big = [rng.int(e + 1, 6 * e), rng.int(e + 1, 6 * e), rng.int(e, 4 * e)];
            counts = big.map((v) => Math.floor(v / e));
            answer = counts[0]! * counts[1]! * counts[2]!;
            byVolume = Math.floor((big[0]! * big[1]! * big[2]!) / e ** 3);
          } while (byVolume === answer);
          return numberProblem({
            prompt: t(
              `What is the greatest number of cubes with $${e}$-inch edges that fit inside a box measuring $${big.join(" \\times ")}$ inches?`,
              `一个 $${big.join(" \\times ")}$ 英寸的箱子中最多能装下多少个棱长 $${e}$ 英寸的正方体？`,
            ),
            answer,
            form: "integer",
            mistakes: [
              why(
                byVolume,
                `This divides the volumes, $\\frac{${big[0]! * big[1]! * big[2]!}}{${e ** 3}}$, which counts the gaps as if they could be filled.`,
                `这是用体积相除 $\\frac{${big[0]! * big[1]! * big[2]!}}{${e ** 3}}$，把空隙也当成能填满了。`,
              ),
              why(
                big.map((v) => Math.ceil(v / e)).reduce((x, y) => x * y, 1),
                `This rounds each quotient up; a part of a cube does not fit, so round down.`,
                `这里每个商都向上取整了；不完整的正方体放不下，应向下取整。`,
              ),
              why(
                counts[0]! * counts[1]!,
                `This counts one layer only; there are $${counts[2]}$ layers.`,
                `这只算了一层；共有 $${counts[2]}$ 层。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: whole cubes along each edge.** $${big.map((v) => `\\left\\lfloor \\frac{${v}}{${e}} \\right\\rfloor`).join(", ")}$ give $${counts.join(", ")}$.\n\n**Step 2: multiply.** At most $${counts.join(" \\cdot ")} = ${answer}$ cubes fit.\n\n**Check.** One more cube along any edge would not fit: $${big.map((v, i) => `${(counts[i]! + 1) * e} > ${v}`).join(", ")}$.`,
              `**第一步：沿每条棱的整数个。** $${big.map((v) => `\\left\\lfloor \\frac{${v}}{${e}} \\right\\rfloor`).join(", ")}$ 分别为 $${counts.join(", ")}$。\n\n**第二步：相乘。** 最多能装 $${counts.join(" \\cdot ")} = ${answer}$ 个。\n\n**检验。** 沿任何一条棱再多放一个都放不下：$${big.map((v, i) => `${(counts[i]! + 1) * e} > ${v}`).join(", ")}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A $9 \\times 8 \\times 6$ crate holds boxes measuring $3 \\times 4 \\times 2$: $\\frac{9}{3} = 3$, $\\frac{8}{4} = 2$ and $\\frac{6}{2} = 3$ fit along its edges, so $3 \\cdot 2 \\cdot 3 = 18$ boxes fit.\n\nCheck: $18$ boxes of volume $3 \\cdot 4 \\cdot 2 = 24$ fill $18 \\cdot 24 = 432 = 9 \\cdot 8 \\cdot 6$ cubic units, the whole crate.\n\nIn this lesson we count how many boxes or cubes fit in a larger box, edge by edge, including when gaps are left over.",
    "一个 $9 \\times 8 \\times 6$ 的货箱装 $3 \\times 4 \\times 2$ 的箱子：沿三条棱分别能放 $\\frac{9}{3} = 3$、$\\frac{8}{4} = 2$、$\\frac{6}{2} = 3$ 个，所以能装 $3 \\cdot 2 \\cdot 3 = 18$ 个。\n\n检验：$18$ 个体积为 $3 \\cdot 4 \\cdot 2 = 24$ 的箱子共 $18 \\cdot 24 = 432 = 9 \\cdot 8 \\cdot 6$ 立方单位，正好填满货箱。\n\n本课我们沿每条棱计数，求一个大箱子中能装下多少个小箱子或小正方体，包括留有空隙的情形。",
  ),
};

/** actGeometryDataTopics lists the ACT Math geometry, statistics and probability topics in prerequisite order. */
export const actGeometryDataTopics: readonly TopicDef[] = [
  conicSectionsAsSlicesOfACone,
  areasOfRegularPolygons,
  areasOfRhombusesAndKites,
  volumesFromOrthographicViews,
  spheresAndCubesInscribedInEachOther,
  graphingSystemsOfLinearAndCircularInequalities,
  classifyingStatisticalStudies,
  adjustingOutcomesToATargetProbability,
  circleGraphs,
  focalDistancePropertiesOfEllipsesAndHyperbolas,
  sideAngleRelationshipsInTriangles,
  findingAltitudesUsingThePythagoreanTheorem,
  packingRectangularBoxes,
];
