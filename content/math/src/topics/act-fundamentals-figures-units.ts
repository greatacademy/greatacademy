import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { type Mark, type Point, plane, sketch } from "@ga/subject-math";

import { numberProblem, steps, why } from "../problems.ts";

// ACT Math Fundamentals, figures and units: lines read beyond the part of the graph shown, regular hexagons and
// equilateral triangles inscribed in one circle, parts of durations given in mixed units, and mixes scaled to an
// amount given in another unit.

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
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem): KnowledgePointDef {
  return { id, title, explanation, generate };
}

/** Mistake is a wrong value with what to say about it. */
type Mistake = ReturnType<typeof why>;

/** keep keeps the first mistake of each value among those whose value passes ok. */
const keep =
  (ok: (v: number) => boolean) =>
  (m: Mistake, i: number, all: readonly Mistake[]): boolean =>
    ok(m.value as number) && all.findIndex((n) => n.value === m.value) === i;

// ---------------------------------------------------------------------------
// Incomplete linear graphs

/** GraphedLine is a line through two lattice points of a 0–8 grid, extended past the grid by whole steps. */
interface GraphedLine {
  readonly p: Point;
  readonly q: Point;
  readonly dx: number;
  readonly dy: number;
}

/** graphedLine picks a line with positive slope through two lattice points of the grid. */
function graphedLine(rng: Rng): GraphedLine {
  for (;;) {
    const dx = rng.int(1, 4);
    const dy = rng.int(1, 5);
    if (dx === dy) continue;
    const x = rng.int(0, 8 - dx);
    const y = rng.int(0, 8 - dy);
    // Keep the two points apart so the slope is easy to read.
    if (dx + dy < 4) continue;
    return { p: [x, y], q: [x + dx, y + dy], dx, dy };
  }
}

/** lineFigure shows the grid with the line and its two marked lattice points. */
function lineFigure({ p, q }: GraphedLine): Figure {
  return {
    svg: plane({ xMin: 0, xMax: 8, yMin: 0, yMax: 8, labelEvery: 1 }, [
      { kind: "line", a: p, b: q, accent: true },
      { kind: "point", at: p },
      { kind: "point", at: q },
    ]),
    alt: t(
      `A line drawn on a grid from 0 to 8 on both axes. It passes through the marked points (${p[0]}, ${p[1]}) and (${q[0]}, ${q[1]}).`,
      `在两条坐标轴都从 0 到 8 的网格上画出一条直线，它经过标出的点 (${p[0]}, ${p[1]}) 和 (${q[0]}, ${q[1]})。`,
    ),
  };
}

/** slopeLatex writes dy/dx as a fraction or whole number. */
const slopeLatex = (dy: number, dx: number) => (dy % dx === 0 ? `${dy / dx}` : `\\frac{${dy}}{${dx}}`);

/** reasoningFromIncompleteLinearGraphs reads a line's rate from a graph and extends it past the part shown. */
export const reasoningFromIncompleteLinearGraphs: TopicDef = {
  ...topic(
    "reasoning-from-incomplete-linear-graphs",
    t("Reasoning From Incomplete Linear Graphs", "由不完整的直线图像推理"),
    t(
      "Read the rise and run between two marked points on a graphed line, and use that constant rate to find values the graph does not show.",
      "读出图像上直线两个标记点之间的纵向变化和横向变化，并用这个不变的变化率求出图像上没有显示的值。",
    ),
    ["properties-of-lines-in-slope-intercept-form"],
    ["8.F.B.4"],
    [
      kp(
        "an-output-past-the-grid",
        t("An output past the grid", "网格之外的函数值"),
        t(
          "A line keeps the same rise for every equal run, so it can be followed past the edge of the graph without its equation. If the line goes from $(1, 2)$ to $(3, 5)$, every run of $2$ adds a rise of $3$. To reach $x = 11$ from $x = 3$ takes $\\frac{11 - 3}{2} = 4$ more runs, so $y = 5 + 4 \\cdot 3 = 17$.\n\n> **Watch out.** Count steps of the run, not single units, unless the slope is a whole number: adding $3$ for each of the $8$ units from $x = 3$ to $x = 11$ would give $29$, but the rise of $3$ belongs to a run of $2$.",
          "直线每走过相同的横向距离，上升的高度都相同，所以不用写出方程，也可以沿着它延伸到图像边缘之外。若直线从 $(1, 2)$ 到 $(3, 5)$，每向右 $2$ 就上升 $3$。从 $x = 3$ 到 $x = 11$ 需要再走 $\\frac{11 - 3}{2} = 4$ 步，所以 $y = 5 + 4 \\cdot 3 = 17$。\n\n> **注意。** 除非斜率是整数，否则要按横向步长计数，而不是按单个单位计数：从 $x = 3$ 到 $x = 11$ 的 $8$ 个单位每个都加 $3$，会得到 $29$，但上升 $3$ 对应的是向右 $2$。",
        ),
        (rng) => {
          const line = graphedLine(rng);
          const { p, q, dx, dy } = line;
          const k = rng.int(3, 7);
          const x = q[0] + k * dx;
          const y = q[1] + k * dy;
          return {
            ...numberProblem({
              prompt: t(
                `The graph shows part of a line through the marked points. If the line continues, what is its $y$-value at $x = ${x}$?`,
                `图中显示了经过标记点的一条直线的一部分。若这条直线继续延伸，它在 $x = ${x}$ 处的 $y$ 值是多少？`,
              ),
              answer: y,
              solveFor: "y",
              mistakes: [
                why(
                  q[1] + (x - q[0]) * dy,
                  `This adds $${dy}$ for every single unit of $x$; a rise of $${dy}$ comes with a run of $${dx}$.`,
                  `这里每增加 $1$ 个单位的 $x$ 就加 $${dy}$；上升 $${dy}$ 对应的是向右 $${dx}$。`,
                ),
                why(
                  q[1] + k * dx,
                  `This adds the run $${dx}$ for each step; each step adds the rise, $${dy}$.`,
                  `这里每一步加的是横向变化 $${dx}$；每一步应加纵向变化 $${dy}$。`,
                ),
                why(
                  x + (q[1] - q[0]),
                  "This assumes the line rises $1$ for each unit of run; read the rise and run from the marked points.",
                  "这里假定直线每向右 $1$ 就上升 $1$；要从标记点读出纵向和横向变化。",
                ),
                why(
                  q[1] + (k - 1) * dy,
                  `This is one step short: $${x - q[0]} = ${k} \\cdot ${dx}$ is $${k}$ runs.`,
                  `这里少走了一步：$${x - q[0]} = ${k} \\cdot ${dx}$ 是 $${k}$ 步。`,
                ),
              ].filter(keep(() => true)),
              solution: t(
                `**Step 1: read the rise and run.** From $(${p[0]}, ${p[1]})$ to $(${q[0]}, ${q[1]})$ the line runs $${dx}$ and rises $${dy}$, a slope of $${slopeLatex(dy, dx)}$.\n\n**Step 2: count the runs.** From $x = ${q[0]}$ to $x = ${x}$ is $${x - q[0]} = ${k} \\cdot ${dx}$, that is $${k}$ more runs:${steps(`y = ${q[1]} + ${k} \\cdot ${dy} = ${y}`)}**Check.** Start from the other marked point instead: from $x = ${p[0]}$ to $x = ${x}$ is $${k + 1}$ runs, and $${p[1]} + ${k + 1} \\cdot ${dy} = ${y}$.`,
                `**第一步：读出纵向和横向变化。** 从 $(${p[0]}, ${p[1]})$ 到 $(${q[0]}, ${q[1]})$，直线向右 $${dx}$、上升 $${dy}$，斜率为 $${slopeLatex(dy, dx)}$。\n\n**第二步：数步数。** 从 $x = ${q[0]}$ 到 $x = ${x}$ 相差 $${x - q[0]} = ${k} \\cdot ${dx}$，即再走 $${k}$ 步：${steps(`y = ${q[1]} + ${k} \\cdot ${dy} = ${y}`)}**检验。** 改从另一个标记点出发：从 $x = ${p[0]}$ 到 $x = ${x}$ 是 $${k + 1}$ 步，$${p[1]} + ${k + 1} \\cdot ${dy} = ${y}$。`,
              ),
            }),
            figure: lineFigure(line),
          };
        },
      ),
      kp(
        "an-input-for-an-output-past-the-grid",
        t("An input for an output past the grid", "网格之外的函数值对应的自变量"),
        t(
          "To find where the line reaches a height above the graph, count how many rises it takes. If the line goes from $(2, 1)$ to $(5, 3)$, each run of $3$ gives a rise of $2$. To climb from $y = 3$ to $y = 15$ is $\\frac{15 - 3}{2} = 6$ rises, and each comes with a run of $3$, so $x = 5 + 6 \\cdot 3 = 23$.\n\n> **Watch out.** Each rise brings a run of $3$, not of $2$: adding the rise, $5 + 6 \\cdot 2 = 17$, mixes up the two directions.",
          "要求直线在图像上方某个高度处的位置，就数一数需要上升多少次。若直线从 $(2, 1)$ 到 $(5, 3)$，每向右 $3$ 上升 $2$。从 $y = 3$ 升到 $y = 15$ 需要 $\\frac{15 - 3}{2} = 6$ 次上升，每次对应向右 $3$，所以 $x = 5 + 6 \\cdot 3 = 23$。\n\n> **注意。** 每次上升对应向右 $3$，而不是 $2$：加上纵向变化得 $5 + 6 \\cdot 2 = 17$，是把两个方向弄混了。",
        ),
        (rng) => {
          const line = graphedLine(rng);
          const { p, q, dx, dy } = line;
          const k = rng.int(3, 7);
          const x = q[0] + k * dx;
          const y = q[1] + k * dy;
          return {
            ...numberProblem({
              prompt: t(
                `The graph shows part of a line through the marked points. If the line continues, at what $x$-value does it reach $y = ${y}$?`,
                `图中显示了经过标记点的一条直线的一部分。若这条直线继续延伸，它在 $x$ 为多少时达到 $y = ${y}$？`,
              ),
              answer: x,
              solveFor: "x",
              mistakes: [
                why(
                  q[0] + (y - q[1]) * dx,
                  `This adds a run of $${dx}$ for every single unit of rise; a run of $${dx}$ comes with a rise of $${dy}$.`,
                  `这里每上升 $1$ 个单位就加 $${dx}$；向右 $${dx}$ 对应的是上升 $${dy}$。`,
                ),
                why(
                  q[0] + k * dy,
                  `This adds the rise $${dy}$ for each step; each step moves $x$ by the run, $${dx}$.`,
                  `这里每一步加的是纵向变化 $${dy}$；每一步 $x$ 应增加横向变化 $${dx}$。`,
                ),
                why(
                  q[0] + (k - 1) * dx,
                  `This is one step short: $${y - q[1]} = ${k} \\cdot ${dy}$ is $${k}$ rises.`,
                  `这里少走了一步：$${y - q[1]} = ${k} \\cdot ${dy}$ 是 $${k}$ 次上升。`,
                ),
                why(
                  y - (q[1] - q[0]),
                  "This assumes the line rises $1$ for each unit of run; read the rise and run from the marked points.",
                  "这里假定直线每向右 $1$ 就上升 $1$；要从标记点读出纵向和横向变化。",
                ),
              ].filter(keep(() => true)),
              solution: t(
                `**Step 1: read the rise and run.** The line runs $${dx}$ for every rise of $${dy}$.\n\n**Step 2: count the rises.** From $y = ${q[1]}$ to $y = ${y}$ is $${y - q[1]} = ${k} \\cdot ${dy}$, that is $${k}$ rises, each with a run of $${dx}$:${steps(`x = ${q[0]} + ${k} \\cdot ${dx} = ${x}`)}**Check.** Go the other way from $(${p[0]}, ${p[1]})$: $${k + 1}$ steps reach $(${p[0]} + ${k + 1} \\cdot ${dx}, ${p[1]} + ${k + 1} \\cdot ${dy}) = (${x}, ${y})$.`,
                `**第一步：读出纵向和横向变化。** 直线每上升 $${dy}$ 就向右 $${dx}$。\n\n**第二步：数上升次数。** 从 $y = ${q[1]}$ 到 $y = ${y}$ 相差 $${y - q[1]} = ${k} \\cdot ${dy}$，即上升 $${k}$ 次，每次向右 $${dx}$：${steps(`x = ${q[0]} + ${k} \\cdot ${dx} = ${x}`)}**检验。** 改从 $(${p[0]}, ${p[1]})$ 出发：走 $${k + 1}$ 步到达 $(${p[0]} + ${k + 1} \\cdot ${dx}, ${p[1]} + ${k + 1} \\cdot ${dy}) = (${x}, ${y})$。`,
              ),
            }),
            figure: lineFigure(line),
          };
        },
      ),
    ],
  ),
  intro: t(
    "A line passes through $(0, 1)$ and $(2, 4)$: each run of $2$ brings a rise of $3$. To reach $x = 10$ from $x = 2$ takes $\\frac{10 - 2}{2} = 4$ more runs, so $y = 4 + 4 \\cdot 3 = 16$.\n\nCheck: from $(0, 1)$ it is $5$ runs, and $1 + 5 \\cdot 3 = 16$.\n\nIn this lesson we read the rise and run between two marked points of a graphed line and use them to find values beyond the part of the graph shown.",
    "一条直线经过 $(0, 1)$ 和 $(2, 4)$：每向右 $2$ 上升 $3$。从 $x = 2$ 到 $x = 10$ 需要再走 $\\frac{10 - 2}{2} = 4$ 步，所以 $y = 4 + 4 \\cdot 3 = 16$。\n\n检验：从 $(0, 1)$ 出发是 $5$ 步，$1 + 5 \\cdot 3 = 16$。\n\n本课我们读出图像上直线两个标记点之间的纵向和横向变化，并用它求出图像显示范围之外的值。",
  ),
};

// ---------------------------------------------------------------------------
// Inscribed special polygons

/** hexagonVertices are the vertices of a regular hexagon inscribed in a circle of radius 3 at the origin. */
const hexagonVertices: Point[] = Array.from(
  { length: 6 },
  (_, i): Point => [3 * Math.cos((Math.PI * i) / 3 + Math.PI / 2), 3 * Math.sin((Math.PI * i) / 3 + Math.PI / 2)],
);

/** hexagonFigure draws the circle, the inscribed hexagon and, when triangle is set, the triangle on alternate vertices. */
function hexagonFigure(triangle: boolean): Figure {
  const center: Point = [0, 0];
  const marks: Mark[] = [
    // sketch has no circle mark, so the circle is a fine polygon.
    {
      kind: "polygon",
      points: Array.from({ length: 96 }, (_, i): Point => [3 * Math.cos((Math.PI * i) / 48), 3 * Math.sin((Math.PI * i) / 48)]),
    },
    { kind: "polygon", points: hexagonVertices },
    ...(triangle
      ? [{ kind: "polygon" as const, points: [0, 2, 4].map((i) => hexagonVertices[i]!), accent: true }]
      : [
          { kind: "segment" as const, a: center, b: hexagonVertices[0]!, dashed: true },
          { kind: "segment" as const, a: center, b: hexagonVertices[1]!, dashed: true },
        ]),
    { kind: "dot", at: center },
  ];
  return {
    svg: sketch(marks),
    alt: triangle
      ? t(
          "A regular hexagon inscribed in a circle, with an equilateral triangle joining every other vertex of the hexagon.",
          "一个圆内接正六边形，以及连接正六边形相间顶点所成的正三角形。",
        )
      : t(
          "A regular hexagon inscribed in a circle, with radii drawn from the center to two neighboring vertices.",
          "一个圆内接正六边形，从圆心向相邻两个顶点画出半径。",
        ),
  };
}

/** reasoningFromInscribedSpecialPolygons relates a circle to the regular hexagon and equilateral triangle inscribed in it. */
export const reasoningFromInscribedSpecialPolygons: TopicDef = {
  ...topic(
    "reasoning-from-inscribed-special-polygons",
    t("Reasoning From Inscribed Special Polygons", "由圆内接特殊多边形推理"),
    t(
      "Use the fact that a regular hexagon inscribed in a circle has sides equal to the radius, and compare it with the equilateral triangle on its alternate vertices.",
      "利用圆内接正六边形的边长等于半径这一事实，并把它与连接其相间顶点所成的正三角形进行比较。",
    ),
    ["areas-of-regular-polygons", "equilateral-triangles-inscribed-in-circles"],
    ["HSG.C.A.3"],
    [
      kp(
        "a-hexagon-and-its-circle",
        t("A hexagon and its circle", "正六边形与它的外接圆"),
        t(
          "Radii to two neighboring vertices of an inscribed regular hexagon make a $60^\\circ$ angle, and the triangle they form is isosceles with a $60^\\circ$ apex, so it is equilateral: each side of the hexagon equals the radius $r$. The perimeter is $6r$. A circle with circumference $10\\pi$ has $r = 5$, so the inscribed hexagon has perimeter $30$. Going back, a hexagon with perimeter $42$ has $r = 7$ and circumference $14\\pi$.\n\n> **Watch out.** A side equals the radius, not the diameter: with $r = 5$ each side is $5$, so the perimeter is $30$, not $60$.",
          "从圆心到内接正六边形相邻两个顶点的半径夹角为 $60^\\circ$，它们构成的三角形是顶角为 $60^\\circ$ 的等腰三角形，因而是正三角形：正六边形的每条边都等于半径 $r$。周长为 $6r$。周长为 $10\\pi$ 的圆的 $r = 5$，所以内接正六边形的周长为 $30$。反过来，周长为 $42$ 的正六边形 $r = 7$，外接圆周长为 $14\\pi$。\n\n> **注意。** 边长等于半径，而不是直径：$r = 5$ 时每条边是 $5$，周长是 $30$，不是 $60$。",
        ),
        (rng) => {
          const r = rng.int(2, 15);
          const given = rng.pick(["circumference", "area", "perimeter"] as const);
          const figure = hexagonFigure(false);
          if (given === "perimeter")
            return {
              ...numberProblem({
                prompt: t(
                  `A regular hexagon with perimeter $${6 * r}$ is inscribed in a circle. The circumference of the circle is $k\\pi$. What is $k$?`,
                  `一个周长为 $${6 * r}$ 的正六边形内接于一个圆。这个圆的周长为 $k\\pi$。$k$ 是多少？`,
                ),
                answer: 2 * r,
                solveFor: "k",
                mistakes: [
                  why(
                    r,
                    `This is the radius; the circumference is $2\\pi r$, so $k = 2r$.`,
                    `这是半径；圆的周长是 $2\\pi r$，所以 $k = 2r$。`,
                  ),
                  why(
                    6 * r,
                    "This is the hexagon's perimeter; the circumference is $2\\pi r$ with $r$ equal to one side.",
                    "这是正六边形的周长；圆的周长是 $2\\pi r$，其中 $r$ 等于一条边长。",
                  ),
                  why(
                    12 * r,
                    `This uses the perimeter $${6 * r}$ as the radius; the radius is one side, $${r}$.`,
                    `这里把周长 $${6 * r}$ 当作了半径；半径是一条边长 $${r}$。`,
                  ),
                  why(
                    3 * r,
                    `This takes half the perimeter as the diameter; the diameter is two sides, $${2 * r}$.`,
                    `这里把周长的一半当作了直径；直径是两条边长，即 $${2 * r}$。`,
                  ),
                ],
                solution: t(
                  `**Step 1: find the radius.** Each side of an inscribed regular hexagon equals the radius, so $r = \\frac{${6 * r}}{6} = ${r}$.\n\n**Step 2: find the circumference.** $2\\pi \\cdot ${r} = ${2 * r}\\pi$, so $k = ${2 * r}$.\n\n**Check.** The circle runs just outside the hexagon, so its length should be a little more than the perimeter: $${2 * r}\\pi \\approx ${(2 * r * Math.PI).toFixed(1)}$ and $${6 * r} < ${(2 * r * Math.PI).toFixed(1)}$.`,
                  `**第一步：求半径。** 内接正六边形的每条边都等于半径，所以 $r = \\frac{${6 * r}}{6} = ${r}$。\n\n**第二步：求周长。** $2\\pi \\cdot ${r} = ${2 * r}\\pi$，所以 $k = ${2 * r}$。\n\n**检验。** 圆紧贴在正六边形外侧，它的周长应比正六边形的周长略大：$${2 * r}\\pi \\approx ${(2 * r * Math.PI).toFixed(1)}$，而 $${6 * r} < ${(2 * r * Math.PI).toFixed(1)}$。`,
                ),
              }),
              figure,
            };
          const fact =
            given === "circumference"
              ? t(`circumference $${2 * r}\\pi$`, `周长为 $${2 * r}\\pi$`)
              : t(`area $${r * r}\\pi$`, `面积为 $${r * r}\\pi$`);
          const find = given === "circumference" ? `2\\pi r = ${2 * r}\\pi` : `\\pi r^{2} = ${r * r}\\pi`;
          return {
            ...numberProblem({
              prompt: t(
                `A regular hexagon is inscribed in a circle with ${fact.en}. What is the perimeter of the hexagon?`,
                `一个正六边形内接于一个${fact["zh-CN"]}的圆。这个正六边形的周长是多少？`,
              ),
              answer: 6 * r,
              mistakes: [
                why(
                  12 * r,
                  `This uses the diameter $${2 * r}$ as a side; each side equals the radius, $${r}$.`,
                  `这里把直径 $${2 * r}$ 当作了边长；每条边等于半径 $${r}$。`,
                ),
                why(r, `This is one side, the radius; the hexagon has $6$ sides.`, `这是一条边，即半径；正六边形有 $6$ 条边。`),
                why(
                  3 * r,
                  `This uses half the radius as a side; each side equals the whole radius, $${r}$.`,
                  `这里把半径的一半当作了边长；每条边等于整个半径 $${r}$。`,
                ),
                ...(given === "area"
                  ? [
                      why(
                        6 * r * r,
                        `This uses $r^{2} = ${r * r}$ as the side; solve $\\pi r^{2} = ${r * r}\\pi$ for $r$ first.`,
                        `这里把 $r^{2} = ${r * r}$ 当作了边长；要先由 $\\pi r^{2} = ${r * r}\\pi$ 求出 $r$。`,
                      ),
                    ]
                  : []),
              ].filter(keep(() => true)),
              solution: t(
                `**Step 1: find the radius.** From $${find}$, $r = ${r}$.\n\n**Step 2: find the perimeter.** Each side of the inscribed hexagon equals the radius, so the perimeter is $6 \\cdot ${r} = ${6 * r}$.\n\n**Check.** The hexagon lies just inside the circle, so its perimeter should be a little less than the circumference $2\\pi \\cdot ${r} \\approx ${(2 * r * Math.PI).toFixed(1)}$, and it is.`,
                `**第一步：求半径。** 由 $${find}$ 得 $r = ${r}$。\n\n**第二步：求周长。** 内接正六边形的每条边都等于半径，所以周长为 $6 \\cdot ${r} = ${6 * r}$。\n\n**检验。** 正六边形紧贴在圆内，它的周长应比圆周长 $2\\pi \\cdot ${r} \\approx ${(2 * r * Math.PI).toFixed(1)}$ 略小，确实如此。`,
              ),
            }),
            figure,
          };
        },
      ),
      kp(
        "the-hexagon-and-the-triangle-on-alternate-vertices",
        t("The hexagon and the triangle on alternate vertices", "正六边形与相间顶点构成的三角形"),
        t(
          "Joining every other vertex of an inscribed regular hexagon gives an equilateral triangle inscribed in the same circle. With radius $r$, the triangle has area $\\frac{3\\sqrt{3}}{4}r^{2}$ and the hexagon $\\frac{3\\sqrt{3}}{2}r^{2}$, so the hexagon's area is exactly twice the triangle's. A triangle of area $9\\sqrt{3}$ goes with a hexagon of area $18\\sqrt{3}$.\n\n> **Watch out.** The hexagon is made of $6$ small equilateral triangles of side $r$, but the inscribed triangle is not one of them: its side is $r\\sqrt{3}$, and its area equals $3$ of the small ones. So the ratio is $2$, not $6$.",
          "连接内接正六边形的相间顶点，得到内接于同一个圆的正三角形。三角形面积为 $\\frac{3\\sqrt{3}}{4}r^{2}$，正六边形面积为 $\\frac{3\\sqrt{3}}{2}r^{2}$，所以正六边形的面积恰好是三角形面积的两倍。面积为 $9\\sqrt{3}$ 的三角形对应面积为 $18\\sqrt{3}$ 的正六边形。\n\n> **注意。** 正六边形由 $6$ 个边长为 $r$ 的小正三角形组成，但内接正三角形不是其中之一：它的边长是 $r\\sqrt{3}$，面积等于 $3$ 个小三角形。所以比是 $2$，不是 $6$。",
        ),
        (rng) => {
          const a = rng.int(2, 40);
          const fromTriangle = rng.bool();
          const [given, asked] = fromTriangle ? [a, 2 * a] : [2 * a, a];
          return {
            ...numberProblem({
              prompt: fromTriangle
                ? t(
                    `A regular hexagon is inscribed in a circle, and an equilateral triangle is drawn on every other vertex of the hexagon. The triangle has area $${given}\\sqrt{3}$. The hexagon has area $k\\sqrt{3}$. What is $k$?`,
                    `一个正六边形内接于一个圆，连接正六边形的相间顶点画出一个正三角形。三角形的面积为 $${given}\\sqrt{3}$，正六边形的面积为 $k\\sqrt{3}$。$k$ 是多少？`,
                  )
                : t(
                    `A regular hexagon with area $${given}\\sqrt{3}$ is inscribed in a circle, and an equilateral triangle is drawn on every other vertex of the hexagon. The triangle has area $k\\sqrt{3}$. What is $k$?`,
                    `一个面积为 $${given}\\sqrt{3}$ 的正六边形内接于一个圆，连接正六边形的相间顶点画出一个正三角形。三角形的面积为 $k\\sqrt{3}$。$k$ 是多少？`,
                  ),
              answer: asked,
              solveFor: "k",
              mistakes: (fromTriangle
                ? [
                    why(
                      3 * a,
                      "This multiplies by $3$; the hexagon's area is $2$ times the triangle's.",
                      "这里乘了 $3$；正六边形的面积是三角形的 $2$ 倍。",
                    ),
                    why(
                      6 * a,
                      "This treats the triangle as one of the hexagon's $6$ small triangles; it is larger, with side $r\\sqrt{3}$, so the ratio is $2$.",
                      "这里把这个三角形当作了正六边形中的 $6$ 个小三角形之一；它更大，边长是 $r\\sqrt{3}$，所以比是 $2$。",
                    ),
                    why(
                      a + a / 2,
                      "This multiplies by $1.5$; the hexagon's area is $2$ times the triangle's.",
                      "这里乘了 $1.5$；正六边形的面积是三角形的 $2$ 倍。",
                    ),
                  ]
                : [
                    why(
                      4 * a,
                      "This multiplies by $2$; the triangle is the smaller figure, so divide the hexagon's area by $2$.",
                      "这里乘了 $2$；三角形是较小的图形，应把正六边形的面积除以 $2$。",
                    ),
                    why(
                      a / 2,
                      "This divides by $4$; the triangle's area is half the hexagon's.",
                      "这里除以了 $4$；三角形的面积是正六边形的一半。",
                    ),
                    why(
                      (2 * a) / 3,
                      "This divides by $3$; the triangle's area is half the hexagon's.",
                      "这里除以了 $3$；三角形的面积是正六边形的一半。",
                    ),
                    why(
                      (2 * a) / 6,
                      "This is one of the hexagon's $6$ small triangles; the inscribed triangle is larger, with half the hexagon's area.",
                      "这是正六边形中 $6$ 个小三角形之一的面积；内接正三角形更大，面积是正六边形的一半。",
                    ),
                  ]
              ).filter(keep(Number.isInteger)),
              solution: t(
                `**Step 1: compare the two areas.** With radius $r$, the triangle has area $\\frac{3\\sqrt{3}}{4}r^{2}$ and the hexagon $\\frac{3\\sqrt{3}}{2}r^{2}$, so the hexagon is twice the triangle.\n\n**Step 2: use the ratio.** ${fromTriangle ? `The hexagon's area is $2 \\cdot ${given}\\sqrt{3} = ${asked}\\sqrt{3}$.` : `The triangle's area is $\\frac{${given}\\sqrt{3}}{2} = ${asked}\\sqrt{3}$.`}\n\n**Check.** The hexagon is $6$ equilateral triangles of side $r$, and the inscribed triangle has the area of $3$ of them, so the areas $${2 * a}\\sqrt{3}$ and $${a}\\sqrt{3}$ are in the ratio $6 : 3 = 2$.`,
                `**第一步：比较两个面积。** 设半径为 $r$，三角形面积为 $\\frac{3\\sqrt{3}}{4}r^{2}$，正六边形面积为 $\\frac{3\\sqrt{3}}{2}r^{2}$，所以正六边形是三角形的两倍。\n\n**第二步：利用这个比。** ${fromTriangle ? `正六边形面积为 $2 \\cdot ${given}\\sqrt{3} = ${asked}\\sqrt{3}$。` : `三角形面积为 $\\frac{${given}\\sqrt{3}}{2} = ${asked}\\sqrt{3}$。`}\n\n**检验。** 正六边形由 $6$ 个边长为 $r$ 的正三角形组成，内接正三角形的面积等于其中 $3$ 个，所以面积 $${2 * a}\\sqrt{3}$ 与 $${a}\\sqrt{3}$ 之比为 $6 : 3 = 2$。`,
              ),
            }),
            figure: hexagonFigure(true),
          };
        },
      ),
    ],
  ),
  intro: t(
    "A regular hexagon is inscribed in a circle of radius $4$. The radii to two neighboring vertices form an equilateral triangle, so each side of the hexagon is $4$ and the perimeter is $6 \\cdot 4 = 24$.\n\nCheck: the circumference is $8\\pi \\approx 25.1$, a little more than $24$, as it should be for a circle just outside the hexagon.\n\nIn this lesson we use the fact that an inscribed regular hexagon has sides equal to the radius, and compare it with the equilateral triangle on its alternate vertices.",
    "一个正六边形内接于半径为 $4$ 的圆。到相邻两个顶点的半径构成正三角形，所以正六边形的每条边都是 $4$，周长为 $6 \\cdot 4 = 24$。\n\n检验：圆周长为 $8\\pi \\approx 25.1$，比 $24$ 略大，圆紧贴在正六边形外侧，理应如此。\n\n本课我们利用圆内接正六边形的边长等于半径这一事实，并把它与连接其相间顶点所成的正三角形比较。",
  ),
};

// ---------------------------------------------------------------------------
// Converted durations

/** takingAPartOfAConvertedDuration takes a fraction or percent of a duration given in mixed units. */
export const takingAPartOfAConvertedDuration: TopicDef = {
  ...topic(
    "taking-a-part-of-a-converted-duration",
    t("Taking a Part of a Converted Duration", "取换算后时长的一部分"),
    t(
      "Convert a duration given in two units, such as hours and minutes, to the smaller unit, then take a fraction or percent of it.",
      "把用两种单位（如小时和分钟）给出的时长换算成较小的单位，再取它的几分之几或百分之几。",
    ),
    ["converting-units-of-time-to-smaller-units", "multiplying-fractions-word-problems"],
    ["5.MD.A.1"],
    [
      kp(
        "a-fraction-of-hours-and-minutes",
        t("A fraction of hours and minutes", "几小时几分钟的几分之几"),
        t(
          "Convert the whole duration to minutes before taking the fraction: $2$ hours $40$ minutes is $2 \\cdot 60 + 40 = 160$ minutes, and $\\frac{3}{4}$ of it is $120$ minutes.\n\n> **Watch out.** An hour has $60$ minutes, not $100$: treating $2$ hours $40$ minutes as $240$ minutes gives $180$, and taking $\\frac{3}{4}$ of the hours alone and then adding the $40$ minutes gives $130$. Both are wrong.",
          "先把整个时长换算成分钟再取几分之几：$2$ 小时 $40$ 分钟是 $2 \\cdot 60 + 40 = 160$ 分钟，它的 $\\frac{3}{4}$ 是 $120$ 分钟。\n\n> **注意。** 一小时是 $60$ 分钟，不是 $100$ 分钟：把 $2$ 小时 $40$ 分钟当作 $240$ 分钟会得到 $180$；只对小时取 $\\frac{3}{4}$ 再加上 $40$ 分钟会得到 $130$。两者都不对。",
        ),
        (rng) => {
          for (;;) {
            const h = rng.int(1, 5);
            const m = rng.pick([10, 15, 20, 24, 30, 36, 40, 45, 48, 50]);
            const total = 60 * h + m;
            const den = rng.pick([2, 3, 4, 5, 6, 8]);
            const num = rng.int(1, den - 1);
            if (total % den !== 0 || gcd(num, den) !== 1) continue;
            const answer = (num * total) / den;
            return numberProblem({
              prompt: t(
                `A trip takes $${h}$ hour${h === 1 ? "" : "s"} $${m}$ minutes. How many minutes is $\\frac{${num}}{${den}}$ of the trip?`,
                `一段行程用时 $${h}$ 小时 $${m}$ 分钟。这段行程的 $\\frac{${num}}{${den}}$ 是多少分钟？`,
              ),
              answer,
              unit: "min",
              mistakes: [
                why(
                  (num * (100 * h + m)) / den,
                  `This counts an hour as $100$ minutes; an hour has $60$, so the trip is $${total}$ minutes.`,
                  `这里把一小时当作 $100$ 分钟；一小时是 $60$ 分钟，所以行程是 $${total}$ 分钟。`,
                ),
                why(
                  (num * 60 * h) / den,
                  `This leaves out the $${m}$ minutes; convert the whole trip: $${total}$ minutes.`,
                  `这里漏掉了 $${m}$ 分钟；要换算整个行程：$${total}$ 分钟。`,
                ),
                why(
                  total / den,
                  `This is $\\frac{1}{${den}}$ of the trip; $\\frac{${num}}{${den}}$ is $${num}$ times that.`,
                  `这是行程的 $\\frac{1}{${den}}$；$\\frac{${num}}{${den}}$ 是它的 $${num}$ 倍。`,
                ),
                why(
                  (num * 60 * h) / den + m,
                  `This takes the fraction of the hours only and adds all $${m}$ minutes; take the fraction of the whole $${total}$ minutes.`,
                  `这里只对小时取了几分之几，又加上了全部 $${m}$ 分钟；要对全部 $${total}$ 分钟取几分之几。`,
                ),
                why(
                  total - answer,
                  `This is the rest of the trip, $\\frac{${den - num}}{${den}}$ of it, not $\\frac{${num}}{${den}}$.`,
                  `这是行程剩下的 $\\frac{${den - num}}{${den}}$，不是 $\\frac{${num}}{${den}}$。`,
                ),
              ].filter(keep((w) => w !== answer && Number.isInteger(w))),
              solution: t(
                `**Step 1: convert to minutes.**${steps(`${h} \\cdot 60 + ${m} = ${total}`)}**Step 2: take the fraction.**${steps(`\\frac{${num}}{${den}} \\cdot ${total} = ${answer}`)}**Check.** The rest of the trip is $${total} - ${answer} = ${total - answer}$ minutes, which is $\\frac{${den - num}}{${den}} \\cdot ${total} = ${total - answer}$.`,
                `**第一步：换算成分钟。**${steps(`${h} \\cdot 60 + ${m} = ${total}`)}**第二步：取几分之几。**${steps(`\\frac{${num}}{${den}} \\cdot ${total} = ${answer}`)}**检验。** 剩下的行程是 $${total} - ${answer} = ${total - answer}$ 分钟，正是 $\\frac{${den - num}}{${den}} \\cdot ${total} = ${total - answer}$。`,
              ),
            });
          }
        },
      ),
      kp(
        "a-percent-of-days-and-hours",
        t("A percent of days and hours", "几天几小时的百分之几"),
        t(
          "A day has $24$ hours, so $3$ days $6$ hours is $3 \\cdot 24 + 6 = 78$ hours. $50\\%$ of it is $39$ hours. Convert first and take the percent of the single total; taking the percent of the days and the hours separately works too, but only if both parts end up in hours.\n\n> **Watch out.** Take the percent of the hours too: $50\\%$ of the $72$ hours in $3$ days plus all $6$ hours gives $42$, not $39$.",
          "一天有 $24$ 小时，所以 $3$ 天 $6$ 小时是 $3 \\cdot 24 + 6 = 78$ 小时。它的 $50\\%$ 是 $39$ 小时。先换算，再对这一个总数取百分比；把天和小时分别取百分比也可以，但两部分最后都要化成小时。\n\n> **注意。** 小时部分也要取百分比：$3$ 天的 $72$ 小时取 $50\\%$，再加上全部 $6$ 小时，得到 $42$，而不是 $39$。",
        ),
        (rng) => {
          for (;;) {
            const d = rng.int(1, 6);
            const h = rng.int(1, 23);
            const total = 24 * d + h;
            const pct = rng.pick([10, 20, 25, 40, 50, 60, 75, 80]);
            if ((pct * total) % 100 !== 0) continue;
            const answer = (pct * total) / 100;
            return numberProblem({
              prompt: t(
                `A machine runs for $${d}$ day${d === 1 ? "" : "s"} $${h}$ hour${h === 1 ? "" : "s"}. For $${pct}\\%$ of that time it runs at full speed. For how many hours does it run at full speed?`,
                `一台机器运行了 $${d}$ 天 $${h}$ 小时，其中 $${pct}\\%$ 的时间以全速运行。它以全速运行了多少小时？`,
              ),
              answer,
              unit: "h",
              mistakes: [
                why(
                  (pct * (12 * d + h)) / 100,
                  `This counts a day as $12$ hours; a day has $24$, so the run is $${total}$ hours.`,
                  `这里把一天当作 $12$ 小时；一天是 $24$ 小时，所以共运行 $${total}$ 小时。`,
                ),
                why(
                  (pct * 24 * d) / 100,
                  `This leaves out the $${h}$ hour${h === 1 ? "" : "s"}; convert the whole time: $${total}$ hours.`,
                  `这里漏掉了 $${h}$ 小时；要换算全部时间：$${total}$ 小时。`,
                ),
                why(
                  (pct * (10 * d + h)) / 100,
                  `This counts a day as $10$ hours; a day has $24$, so the run is $${total}$ hours.`,
                  `这里把一天当作 $10$ 小时；一天是 $24$ 小时，所以共运行 $${total}$ 小时。`,
                ),
                why(
                  (pct * 24 * d) / 100 + h,
                  `This takes the percent of the days only and adds all $${h}$ hour${h === 1 ? "" : "s"}; take the percent of the whole $${total}$ hours.`,
                  `这里只对天数取了百分比，又加上了全部 $${h}$ 小时；要对全部 $${total}$ 小时取百分比。`,
                ),
                why(
                  total - answer,
                  `This is the time not at full speed, $${100 - pct}\\%$ of the run.`,
                  `这是没有全速运行的时间，占 $${100 - pct}\\%$。`,
                ),
              ].filter(keep((w) => w > 0 && w !== answer && Number.isInteger(w))),
              solution: t(
                `**Step 1: convert to hours.**${steps(`${d} \\cdot 24 + ${h} = ${total}`)}**Step 2: take the percent.**${steps(`${pct / 100} \\cdot ${total} = ${answer}`)}**Check.** The rest of the time is $${total} - ${answer} = ${total - answer}$ hours, which is $${100 - pct}\\%$ of $${total}$: $${(100 - pct) / 100} \\cdot ${total} = ${total - answer}$.`,
                `**第一步：换算成小时。**${steps(`${d} \\cdot 24 + ${h} = ${total}`)}**第二步：取百分比。**${steps(`${pct / 100} \\cdot ${total} = ${answer}`)}**检验。** 其余时间是 $${total} - ${answer} = ${total - answer}$ 小时，正是 $${total}$ 的 $${100 - pct}\\%$：$${(100 - pct) / 100} \\cdot ${total} = ${total - answer}$。`,
              ),
            });
          }
        },
      ),
    ],
  ),
  intro: t(
    "How many minutes is $\\frac{2}{3}$ of $1$ hour $30$ minutes? First convert: $1 \\cdot 60 + 30 = 90$ minutes. Then $\\frac{2}{3} \\cdot 90 = 60$ minutes.\n\nCheck: the other $\\frac{1}{3}$ is $30$ minutes, and $60 + 30 = 90$.\n\nIn this lesson we convert a duration given in two units to the smaller unit and then take a fraction or a percent of it.",
    "$1$ 小时 $30$ 分钟的 $\\frac{2}{3}$ 是多少分钟？先换算：$1 \\cdot 60 + 30 = 90$ 分钟。再算 $\\frac{2}{3} \\cdot 90 = 60$ 分钟。\n\n检验：另外的 $\\frac{1}{3}$ 是 $30$ 分钟，$60 + 30 = 90$。\n\n本课我们把用两种单位给出的时长换算成较小的单位，再取它的几分之几或百分之几。",
  ),
};

/** gcd is the greatest common divisor of two positive integers. */
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

// ---------------------------------------------------------------------------
// Mixes in converted units

/** concentrates are the ingredients of the customary mix problems. */
const concentrates: readonly { en: string; zh: string }[] = [
  { en: "lemonade concentrate", zh: "柠檬汁浓缩液" },
  { en: "liquid fertilizer", zh: "液体肥料" },
  { en: "cleaning solution", zh: "清洁剂" },
  { en: "plant food", zh: "植物营养液" },
];

/** scalingAMixAfterConvertingUnits scales a mix ratio to an amount given in a different unit. */
export const scalingAMixAfterConvertingUnits: TopicDef = {
  ...topic(
    "scaling-a-mix-after-converting-units",
    t("Scaling a Mix After Converting Units", "换算单位后按比例调配混合物"),
    t(
      "Scale a mixing ratio to a new amount by first converting that amount to the unit the ratio uses.",
      "先把新的量换算成配比所用的单位，再按配比放大或缩小。",
    ),
    ["reasoning-with-equivalent-ratios"],
    ["6.RP.A.3.D"],
    [
      kp(
        "a-customary-mix",
        t("A customary mix", "英制单位的混合物"),
        t(
          "A mix of $3$ ounces of concentrate for every $2$ quarts of water, made with $3$ gallons of water: a gallon is $4$ quarts, so that is $12$ quarts, which is $6$ batches of $2$ quarts. It needs $6 \\cdot 3 = 18$ ounces.\n\n> **Watch out.** Convert before scaling: using the number of gallons as if it were quarts gives $\\frac{3}{2} \\cdot 3 = 4.5$ ounces, far too little.",
          "一种混合物每 $2$ 夸脱水配 $3$ 盎司浓缩液，现在用 $3$ 加仑水调配：$1$ 加仑是 $4$ 夸脱，所以共 $12$ 夸脱，相当于 $6$ 份 $2$ 夸脱。需要 $6 \\cdot 3 = 18$ 盎司。\n\n> **注意。** 要先换算再放大：把加仑数当作夸脱数，得到 $\\frac{3}{2} \\cdot 3 = 4.5$ 盎司，少得多。",
        ),
        (rng) => {
          for (;;) {
            const per = rng.int(2, 9);
            const quarts = rng.int(1, 5);
            const gallons = rng.int(2, 9);
            if ((4 * gallons) % quarts !== 0 || per === quarts) continue;
            const answer = (per * 4 * gallons) / quarts;
            const item = rng.pick(concentrates);
            return numberProblem({
              prompt: t(
                `A mix uses $${per}$ ounces of ${item.en} for every $${quarts}$ quart${quarts === 1 ? "" : "s"} of water. How many ounces of ${item.en} are needed for $${gallons}$ gallons of water? ($1$ gallon $= 4$ quarts.)`,
                `一种混合物每 $${quarts}$ 夸脱水配 $${per}$ 盎司${item.zh}。$${gallons}$ 加仑水需要多少盎司${item.zh}？（$1$ 加仑 $= 4$ 夸脱。）`,
              ),
              answer,
              unit: "oz",
              mistakes: [
                why(
                  (per * gallons) / quarts,
                  `This uses $${gallons}$ gallons as if they were quarts; first convert: $${gallons}$ gallons $= ${4 * gallons}$ quarts.`,
                  `这里把 $${gallons}$ 加仑当作了夸脱；要先换算：$${gallons}$ 加仑 $= ${4 * gallons}$ 夸脱。`,
                ),
                why(
                  per * 4 * gallons,
                  `This uses $${per}$ ounces per quart; the mix has $${per}$ ounces per $${quarts}$ quarts, so divide by $${quarts}$.`,
                  `这里按每夸脱 $${per}$ 盎司计算；配比是每 $${quarts}$ 夸脱 $${per}$ 盎司，所以要除以 $${quarts}$。`,
                ),
                why(
                  (per * gallons * quarts) / 4,
                  "This converts the wrong way: a gallon is $4$ quarts, so multiply the gallons by $4$.",
                  "这里换算方向反了：$1$ 加仑是 $4$ 夸脱，所以加仑数要乘以 $4$。",
                ),
                why(
                  (quarts * 4 * gallons) / per,
                  "This turns the ratio upside down: the batches of water are multiplied by the ounces in each batch.",
                  "这里把比例颠倒了：应当用水的份数乘以每份的盎司数。",
                ),
                why(
                  per * gallons,
                  `This uses one batch per gallon; a gallon is $4$ quarts, which is $\\frac{4}{${quarts}}$ batches.`,
                  `这里按每加仑一份计算；$1$ 加仑是 $4$ 夸脱，即 $\\frac{4}{${quarts}}$ 份。`,
                ),
              ].filter(keep((w) => w !== answer && Number.isInteger(w))),
              solution: t(
                `**Step 1: convert the water to quarts.**${steps(`${gallons} \\cdot 4 = ${4 * gallons} \\text{ quarts}`)}**Step 2: count the batches and scale.**${steps(`${quarts === 1 ? "" : `\\frac{${4 * gallons}}{${quarts}} = `}${(4 * gallons) / quarts} \\text{ batches}`, `${(4 * gallons) / quarts} \\cdot ${per} = ${answer} \\text{ ounces}`)}**Check.** The ratio is kept: $${answer}$ ounces to $${4 * gallons}$ quarts is the same as $${per}$ to $${quarts}$, since $${answer} \\cdot ${quarts} = ${per} \\cdot ${4 * gallons} = ${answer * quarts}$.`,
                `**第一步：把水换算成夸脱。**${steps(`${gallons} \\cdot 4 = ${4 * gallons} \\text{ 夸脱}`)}**第二步：算出份数并放大。**${steps(`${quarts === 1 ? "" : `\\frac{${4 * gallons}}{${quarts}} = `}${(4 * gallons) / quarts} \\text{ 份}`, `${(4 * gallons) / quarts} \\cdot ${per} = ${answer} \\text{ 盎司}`)}**检验。** 比例保持不变：$${answer}$ 盎司比 $${4 * gallons}$ 夸脱与 $${per}$ 比 $${quarts}$ 相同，因为 $${answer} \\cdot ${quarts} = ${per} \\cdot ${4 * gallons} = ${answer * quarts}$。`,
              ),
            });
          }
        },
      ),
      kp(
        "a-metric-mix",
        t("A metric mix", "公制单位的混合物"),
        t(
          "A solution uses $40$ grams of salt per $2$ liters of water, so $20$ grams per liter. For $750$ milliliters, convert to liters: $750 \\text{ mL} = 0.75 \\text{ L}$, and $0.75 \\cdot 20 = 15$ grams.\n\n> **Watch out.** A liter is $1000$ milliliters: using $750$ as if it were liters gives $15000$ grams, and dividing by $100$ instead of $1000$ gives $150$. Both are off by a power of ten.",
          "一种溶液每 $2$ 升水配 $40$ 克盐，即每升 $20$ 克。对于 $750$ 毫升，先换算成升：$750 \\text{ mL} = 0.75 \\text{ L}$，$0.75 \\cdot 20 = 15$ 克。\n\n> **注意。** $1$ 升是 $1000$ 毫升：把 $750$ 当作升会得到 $15000$ 克，除以 $100$ 而不是 $1000$ 会得到 $150$ 克。两者都差了十的若干次幂。",
        ),
        (rng) => {
          for (;;) {
            const liters = rng.pick([1, 2, 4, 5]);
            const grams = rng.int(2, 30) * liters;
            const ml = rng.pick([100, 200, 250, 300, 400, 500, 600, 750, 800, 1500, 2500]);
            const answer = (grams * ml) / (1000 * liters);
            if (!Number.isInteger(answer) || ml === 1000 * liters) continue;
            const solute = rng.pick([
              { en: "salt", zh: "盐" },
              { en: "sugar", zh: "糖" },
              { en: "powdered nutrient", zh: "营养粉" },
            ]);
            return numberProblem({
              prompt: t(
                `A solution is made with $${grams}$ grams of ${solute.en} for every $${liters}$ liter${liters === 1 ? "" : "s"} of water. How many grams of ${solute.en} are needed for $${ml}$ milliliters of water?`,
                `一种溶液每 $${liters}$ 升水配 $${grams}$ 克${solute.zh}。$${ml}$ 毫升水需要多少克${solute.zh}？`,
              ),
              answer,
              unit: "g",
              mistakes: [
                why(
                  answer * 10,
                  "This divides the milliliters by $100$; a liter is $1000$ milliliters.",
                  "这里把毫升数除以了 $100$；$1$ 升是 $1000$ 毫升。",
                ),
                why(
                  answer * 1000,
                  `This uses $${ml}$ as if it were liters; convert: $${ml}$ mL $= ${ml / 1000}$ L.`,
                  `这里把 $${ml}$ 当作了升；要换算：$${ml}$ mL $= ${ml / 1000}$ L。`,
                ),
                why(
                  (grams * ml) / 1000,
                  `This uses $${grams}$ grams per liter; the recipe has $${grams}$ grams per $${liters}$ liters, which is $${grams / liters}$ per liter.`,
                  `这里按每升 $${grams}$ 克计算；配方是每 $${liters}$ 升 $${grams}$ 克，即每升 $${grams / liters}$ 克。`,
                ),
                why(
                  (grams * ml) / (100 * liters),
                  "This divides the milliliters by $100$; a liter is $1000$ milliliters.",
                  "这里把毫升数除以了 $100$；$1$ 升是 $1000$ 毫升。",
                ),
              ].filter(keep((w) => w !== answer && Number.isInteger(w))),
              solution: t(
                `**Step 1: find the amount per liter.**${steps(`${liters === 1 ? "" : `\\frac{${grams}}{${liters}} = `}${grams / liters} \\text{ g per L}`)}**Step 2: convert the water to liters and scale.**${steps(`${ml} \\text{ mL} = ${ml / 1000} \\text{ L}`, `${ml / 1000} \\cdot ${grams / liters} = ${answer} \\text{ g}`)}**Check.** $${answer}$ grams in $${ml / 1000}$ liters is $${answer} \\div ${ml / 1000} = ${grams / liters}$ grams per liter, the same as the recipe.`,
                `**第一步：求每升的量。**${steps(`${liters === 1 ? "" : `\\frac{${grams}}{${liters}} = `}${grams / liters} \\text{ 克每升}`)}**第二步：把水换算成升，再按比例计算。**${steps(`${ml} \\text{ mL} = ${ml / 1000} \\text{ L}`, `${ml / 1000} \\cdot ${grams / liters} = ${answer} \\text{ 克}`)}**检验。** $${ml / 1000}$ 升中有 $${answer}$ 克，即每升 $${answer} \\div ${ml / 1000} = ${grams / liters}$ 克，与配方相同。`,
              ),
            });
          }
        },
      ),
    ],
  ),
  intro: t(
    "A recipe uses $2$ cups of juice for every $3$ cups of water. For $3$ quarts of water, convert first: a quart is $4$ cups, so $3$ quarts is $12$ cups, which is $4$ batches of $3$ cups and needs $4 \\cdot 2 = 8$ cups of juice.\n\nCheck: $8$ cups of juice to $12$ cups of water is $2$ to $3$, since $8 \\cdot 3 = 24 = 2 \\cdot 12$.\n\nIn this lesson we scale a mixing ratio to a new amount by first converting that amount to the unit the ratio uses.",
    "一种配方每 $3$ 杯水配 $2$ 杯果汁。对于 $3$ 夸脱水，先换算：$1$ 夸脱是 $4$ 杯，所以 $3$ 夸脱是 $12$ 杯，即 $4$ 份 $3$ 杯，需要 $4 \\cdot 2 = 8$ 杯果汁。\n\n检验：$8$ 杯果汁比 $12$ 杯水等于 $2$ 比 $3$，因为 $8 \\cdot 3 = 24 = 2 \\cdot 12$。\n\n本课我们先把新的量换算成配比所用的单位，再按配比放大或缩小。",
  ),
};

/** actFundamentalsFigureUnitTopics are the ACT Math Fundamentals topics on graphs, inscribed polygons and units. */
export const actFundamentalsFigureUnitTopics: TopicDef[] = [
  reasoningFromIncompleteLinearGraphs,
  reasoningFromInscribedSpecialPolygons,
  takingAPartOfAConvertedDuration,
  scalingAMixAfterConvertingUnits,
];
