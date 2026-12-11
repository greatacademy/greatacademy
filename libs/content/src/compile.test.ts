import { describe, expect, it } from "vitest";

import { CompileError, compileSubject, requirementIssues } from "./compile.ts";
import { explanationParts, type Figure, figureIssue, plottedPoints } from "./figure.ts";
import { readManifest, subjectListing, subjectManifest } from "./manifest.ts";
import { generateProblem, itemProblems, MAX_TALK_SECONDS, sampleGenerators, viewOf } from "./problems.ts";
import { topicSource } from "./source.ts";
import { same, t } from "./text.ts";
import type { CourseDef, ItemDef, Problem, SubjectDef, TopicDef, UnitDef } from "./types.ts";

const problem = (n: number): Problem => ({
  prompt: same(`What is $${n}$?`),
  answer: { checker: "text", expected: [String(n)], input: { kind: "text" } },
  solution: same(`It is $${n}$.`),
  canonical: String(n),
  wrong: [String(n + 1)],
});

function topic(id: string, extra: Partial<TopicDef> = {}): TopicDef {
  return {
    id,
    title: t(id, id),
    summary: t(`About ${id}`, `关于 ${id}`),
    prerequisites: [],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      { id: "kp", title: t("Step", "步骤"), explanation: t("Explain", "讲解"), generate: (rng) => problem(rng.int(1, 100)) },
    ],
    ...extra,
  };
}

function course(topics: string[], extra: Partial<CourseDef> = {}): CourseDef {
  return {
    id: "c",
    title: t("Course", "课程"),
    description: t("A course", "一门课"),
    units: [{ title: t("Unit", "单元"), modules: [{ title: t("Module", "模块"), topics }] }],
    ...extra,
  };
}

function subject(topics: TopicDef[], courses: CourseDef[] = []): SubjectDef {
  return { id: "test", title: t("Test", "测试"), mark: "T", hue: 200, topics, courses, checkers: [] };
}

function errors(def: SubjectDef): string[] {
  try {
    compileSubject(def);
    return [];
  } catch (e) {
    if (!(e instanceof CompileError)) throw e;
    return e.issues.filter((i) => i.severity === "error").map((i) => `${i.path}: ${i.message}`);
  }
}

describe("requirementIssues", () => {
  it("finds required courses among the subjects served together", () => {
    const physics = compileSubject({
      ...subject(
        [topic("a")],
        [
          course(["a"], {
            requires: [
              { subject: "math", course: "c", alongside: true },
              { subject: "math", course: "z" },
            ],
          }),
        ],
      ),
      id: "physics",
    });
    const math = compileSubject({ ...subject([topic("a")], [course(["a"])]), id: "math" });
    expect(requirementIssues([physics, math]).map((i) => i.message)).toEqual(["requires unknown course math/z"]);
    expect(requirementIssues([physics]).map((i) => i.message)).toEqual([
      "requires a course of unknown subject math",
      "requires a course of unknown subject math",
    ]);
  });
});

describe("compileSubject", () => {
  it("needs a mark of one or two characters and a hue below 360", () => {
    expect(errors({ ...subject([topic("a")]), mark: "Abc", hue: 360 })).toEqual([
      "subject test › mark: mark must be one or two characters",
      "subject test › hue: hue must be at least 0 and below 360",
    ]);
    expect(errors({ ...subject([topic("a")]), mark: "∑", hue: 0 })).toEqual([]);
  });
  it("builds the graph of a valid subject", () => {
    const s = compileSubject(
      subject(
        [
          topic("c", {
            prerequisites: ["b"],
            encompasses: [
              { topic: "b", weight: 1 },
              { topic: "a", weight: 0.5 },
            ],
          }),
          topic("a"),
          topic("b", { prerequisites: ["a"] }),
        ],
        [course(["a", "b", "c"])],
      ),
    );
    expect(s.graph.order).toEqual(["a", "b", "c"]);
    expect(s.graph.dependents.get("a")).toEqual(["b"]);
    expect([...s.graph.ancestors.get("c")!]).toEqual(["b", "a"]);
    expect(s.graph.encompassedBy.get("a")).toEqual([{ topic: "c", weight: 0.5 }]);
    expect(s.graph.topics.get("c")!.diagnosticKp).toBe(0);
    expect(s.courses.get("c")!.topics).toEqual(["a", "b", "c"]);
  });

  it.each([
    ["duplicate ids", subject([topic("a"), topic("a")]), "duplicate topic id"],
    ["bad ids", subject([topic("A b")]), "kebab case"],
    ["empty texts", subject([topic("a", { title: t("", "x") })]), "non-empty"],
    ["non-positive xp", subject([topic("a", { xp: 0 })]), "xp must be positive"],
    ["no knowledge points", subject([topic("a", { knowledgePoints: [] })]), "at least one knowledge point"],
    ["missing diagnostic kp", subject([topic("a", { diagnostic: "nope" })]), "diagnostic knowledge point nope"],
    ["self prerequisites", subject([topic("a", { prerequisites: ["a"] })]), "its own prerequisite"],
    ["dangling prerequisites", subject([topic("a", { prerequisites: ["x"] })]), "prerequisite x does not exist"],
    ["prerequisite cycles", subject([topic("a", { prerequisites: ["b"] }), topic("b", { prerequisites: ["a"] })]), "prerequisite cycle"],
    [
      "weights out of range",
      subject([topic("a"), topic("b", { prerequisites: ["a"], encompasses: [{ topic: "a", weight: 1.5 }] })]),
      "must be in (0, 1]",
    ],
    [
      "zero weights",
      subject([topic("a"), topic("b", { prerequisites: ["a"], encompasses: [{ topic: "a", weight: 0 }] })]),
      "must be in (0, 1]",
    ],
    ["non-ancestor encompassings", subject([topic("a"), topic("b", { encompasses: [{ topic: "a", weight: 1 }] })]), "is not an ancestor"],
    [
      "key prerequisites outside the ancestors",
      subject([topic("a"), topic("b", { knowledgePoints: [{ ...topic("x").knowledgePoints[0]!, keyPrerequisites: ["a"] }] })]),
      "key prerequisite a is not an ancestor",
    ],
    ["unknown course topics", subject([topic("a")], [course(["a", "z"])]), "topic z does not exist"],
    ["repeated course topics", subject([topic("a")], [course(["a", "a"])]), "appears twice"],
    [
      "course order against prerequisites",
      subject([topic("a"), topic("b", { prerequisites: ["a"] })], [course(["b", "a"])]),
      "comes before its prerequisite a",
    ],
    ["floor topics inside the course", subject([topic("a")], [course(["a"], { masteryFloor: ["a"] })]), "is in the course"],
    ["courses built on unknown courses", subject([topic("a")], [course(["a"], { buildsOn: ["z"] })]), "builds on unknown course z"],
    ["courses built on themselves", subject([topic("a")], [course(["a"], { buildsOn: ["c"] })]), "cannot build on itself"],
    [
      "requirements of the course's own subject",
      subject([topic("a")], [course(["a"], { requires: [{ subject: "test", course: "c" }] })]),
      "of its own subject",
    ],
    [
      "unknown references",
      { ...subject([topic("a")], [course(["a"], { references: ["z"] })]), references: [{ id: "r", title: same("R"), body: same("x") }] },
      "unknown reference z",
    ],
    [
      "references without a body",
      { ...subject([topic("a")]), references: [{ id: "r", title: same("R"), body: same("") }] },
      "reference r › body",
    ],
    [
      "courses built on each other",
      subject([topic("a")], [course(["a"], { buildsOn: ["d"] }), course(["a"], { id: "d", buildsOn: ["c"] })]),
      "courses build on each other",
    ],
    [
      "sequences of unknown courses",
      { ...subject([topic("a")], [course(["a"])]), sequences: [{ id: "s", title: same("S"), courses: ["c", "z"] }] },
      "unknown course z",
    ],
    [
      "sequences against what courses build on",
      {
        ...subject([topic("a")], [course(["a"]), course(["a"], { id: "d" })]),
        sequences: [{ id: "s", title: same("S"), courses: ["c", "d"] }],
      },
      "course d does not build on c",
    ],
    [
      "sequences of one course",
      { ...subject([topic("a")], [course(["a"])]), sequences: [{ id: "s", title: same("S"), courses: ["c"] }] },
      "at least two courses",
    ],
    [
      "an unknown fallback",
      {
        ...subject([topic("a")], [course(["a"])]),
        sequences: [{ id: "s", title: same("S"), courses: ["c"], fast: true, fallback: "t" }],
      },
      "unknown fallback t",
    ],
    [
      "a fallback of a sequence that is not fast",
      { ...subject([topic("a")], [course(["a"])]), sequences: [{ id: "s", title: same("S"), courses: ["c"], fallback: "s" }] },
      "a fallback needs a fast sequence",
    ],
    [
      "fallbacks that go round",
      {
        ...subject([topic("a")], [course(["a"])]),
        sequences: [
          { id: "s", title: same("S"), courses: ["c"], fast: true, fallback: "t" },
          { id: "t", title: same("T"), courses: ["c"], fast: true, fallback: "s" },
        ],
      },
      "fallbacks go round: s → t → s",
    ],
  ])("rejects %s", (_, def, message) => {
    expect(errors(def).join("\n")).toContain(message);
  });

  it("accepts marked non-ancestor encompassings", () => {
    expect(errors(subject([topic("a"), topic("b", { encompasses: [{ topic: "a", weight: 1, nonAncestor: true }] })]))).toEqual([]);
  });

  it("warns about implied prerequisites", () => {
    const s = compileSubject(subject([topic("a"), topic("b", { prerequisites: ["a"] }), topic("c", { prerequisites: ["a", "b"] })]));
    expect(s.warnings.map((w) => w.message)).toEqual(["prerequisite a is implied by another prerequisite"]);
  });

  it("finds a course's foundations below its floor", () => {
    const s = compileSubject(
      subject(
        [topic("a"), topic("b", { prerequisites: ["a"] }), topic("c", { prerequisites: ["b"] }), topic("d", { prerequisites: ["c"] })],
        [course(["d"], { masteryFloor: ["b"] })],
      ),
    );
    expect(s.courses.get("c")!.foundations).toEqual(["c"]);
  });
});

describe("sampleGenerators", () => {
  it("accepts sound generators", () => {
    expect(sampleGenerators(compileSubject(subject([topic("a")])), { samples: 50 })).toEqual([]);
  });

  const withGenerator = (generate: TopicDef["knowledgePoints"][number]["generate"]) =>
    compileSubject(subject([topic("a", { knowledgePoints: [{ id: "kp", title: t("S", "S"), explanation: t("E", "E"), generate }] })]));

  it.each([
    [
      "throwing generators",
      () => {
        throw new Error("boom");
      },
      "generator threw: boom",
    ],
    ["non-deterministic generators", () => problem(Math.random()), "not deterministic"],
    ["rejected canonical responses", () => ({ ...problem(1), canonical: "2" }), "canonical response"],
    ["accepted wrong responses", () => ({ ...problem(1), wrong: ["1"] }), "wrong response"],
    ["NaN in texts", () => problem(Number.NaN), "contains NaN"],
    ["unknown checkers", () => ({ ...problem(1), answer: { ...problem(1).answer, checker: "nope" } }), "unknown checker"],
    ["unsafe figures", () => ({ ...problem(1), figure: { svg: '<svg viewBox="0 0 1 1"><script/></svg>', alt: same("x") } }), "<script>"],
    [
      "unsafe solution figures",
      () => ({ ...problem(1), solutionFigure: { svg: '<svg viewBox="0 0 1 1"><script/></svg>', alt: same("x") } }),
      "<script>",
    ],
    [
      "solution figures not placed",
      () => ({ ...problem(1), solutionFigures: [{ svg: '<svg viewBox="0 0 1 1"><line/></svg>', alt: same("x") }] }),
      "solution must place each of its 1 figures once",
    ],
    ["texts to hear that the device does not read", () => ({ ...problem(1), hear: same("Listen.") }), "read by the device in every locale"],
    ["empty texts to hear", () => ({ ...problem(1), hear: { ...same(""), speak: { en: "en-US", "zh-CN": "en-US" } } }), "non-empty"],
  ] as const)("reports %s", (_, generate, message) => {
    const issues = sampleGenerators(withGenerator(generate as TopicDef["knowledgePoints"][number]["generate"]), { samples: 5 });
    expect(issues.map((i) => i.message).join("\n")).toContain(message);
  });

  it("accepts a text the device reads aloud to hear, and shows it before the answer", () => {
    const heard = { ...same("Our town needs a park."), speak: { en: "en-US", "zh-CN": "en-US" } };
    const s = withGenerator((rng) => ({ ...problem(rng.int(1, 100)), hear: heard }));
    expect(sampleGenerators(s, { samples: 20 })).toEqual([]);
    expect(viewOf({ ...problem(1), hear: heard }).hear).toEqual(heard);
  });

  it("samples only the topics of a shard", () => {
    const s = compileSubject(
      subject([
        topic("a"),
        topic("b", { knowledgePoints: [{ id: "kp", title: t("S", "S"), explanation: t("E", "E"), generate: () => problem(1) }] }),
      ]),
    );
    expect(sampleGenerators(s, { samples: 5, shard: { index: 0, count: 2 } })).toEqual([]);
    expect(sampleGenerators(s, { samples: 5, shard: { index: 1, count: 2 } }).map((i) => i.path)).toEqual(["topic b › kp kp"]);
  });

  it("reports texts that break the subject's writing rules", () => {
    const issues = sampleGenerators(
      withGenerator(() => problem(1)),
      {
        samples: 5,
        textIssue: (text, locale) => (locale === "en" && text.includes("1") ? "no ones" : undefined),
      },
    );
    expect(issues.map((i) => i.message)[0]).toMatch(/^no ones: /);
  });

  it("reports choice answers that keep to one position", () => {
    const choice = (expected: number): Problem => ({
      ...problem(1),
      answer: { checker: "choice", expected, input: { kind: "choice", options: [same("a"), same("b")] } },
      canonical: String(expected),
      wrong: [String(1 - expected)],
    });
    const fixed = withGenerator(() => choice(0));
    expect(sampleGenerators(fixed, { samples: 10, maxPositionShare: 0.8 }).map((i) => i.message)).toContain(
      "the answer sits at one option position in 10 of 10 samples",
    );
    const varied = withGenerator((rng) => choice(rng.int(0, 1)));
    expect(sampleGenerators(varied, { samples: 40, maxPositionShare: 0.8 }).filter((i) => i.severity === "error")).toEqual([]);
  });

  it("checks the figures of a choice", () => {
    const drawn = (svg: string): Figure => ({ svg, alt: same("a drawing") });
    const good = '<svg viewBox="0 0 1 1"><line/></svg>';
    const choice = (figures: readonly Figure[]): Problem => ({
      ...problem(1),
      answer: { checker: "choice", expected: 0, input: { kind: "choice", options: [same("a"), same("b")], figures } },
      canonical: "0",
      wrong: ["1"],
    });
    const errors = (figures: readonly Figure[]) =>
      sampleGenerators(
        withGenerator(() => choice(figures)),
        { samples: 1 },
      ).map((i) => i.message);
    expect(errors([drawn(good)])[0]).toMatch(/one figure for each option/);
    expect(errors([drawn(good), drawn(good)])[0]).toMatch(/must be distinct/);
    expect(errors([drawn(good), drawn('<svg viewBox="0 0 1 1"><script/></svg>')])[0]).toMatch(/script/);
    expect(errors([drawn(good), drawn('<svg viewBox="0 0 2 2"><line/></svg>')])).toEqual([]);
  });

  it("checks that the answer to a plot can be marked", () => {
    const grid = { xMin: -2, xMax: 2, yMin: -2, yMax: 2, step: 1, left: 0, top: 0, scale: 10 };
    const plot = (canonical: string, points = 1, figure?: Figure): Problem => ({
      ...problem(1),
      ...(figure && { figure }),
      answer: { checker: "choice", expected: 0, input: { kind: "plot", grid, points } },
      canonical,
      wrong: [],
    });
    const drawn: Figure = { svg: '<svg viewBox="0 0 1 1"><line/></svg>', alt: same("a grid") };
    const errors = (p: Problem) =>
      sampleGenerators(
        withGenerator(() => p),
        { samples: 1 },
      ).map((i) => i.message);
    expect(errors(plot("(1, 1)"))[0]).toMatch(/needs a figure/);
    expect(errors(plot("(1, 1)", 2, drawn))[0]).toMatch(/does not list 2 points/);
    expect(errors(plot("(3, 1)", 1, drawn))[0]).toMatch(/outside the grid/);
    expect(errors(plot("(0.5, 1)", 1, drawn))[0]).toMatch(/not a point of the grid/);
  });

  it("checks that arrows can be drawn on a figure", () => {
    const labels = [
      { symbol: "W", name: t("weight", "重力") },
      { symbol: "N", name: t("normal force", "支持力") },
    ];
    const arrows = (canonical: string, extra: { figure?: Figure; symbol?: string; origins?: number } = {}): Problem => ({
      ...problem(1),
      ...(extra.figure && { figure: extra.figure }),
      answer: {
        checker: "text",
        expected: [canonical],
        input: {
          kind: "arrows",
          origins: Array.from({ length: extra.origins ?? 1 }, () => ({ x: 10, y: 10 })),
          labels: extra.symbol ? [labels[0] as (typeof labels)[0], { ...(labels[1] as (typeof labels)[0]), symbol: extra.symbol }] : labels,
          length: 50,
        },
      },
      canonical,
      wrong: [],
    });
    const figure: Figure = { svg: '<svg viewBox="0 0 1 1"><line/></svg>', alt: same("a block") };
    const errors = (p: Problem) =>
      sampleGenerators(
        withGenerator(() => p),
        { samples: 1 },
      ).map((i) => i.message);
    expect(errors(arrows("0,0,270,50;1,0,90,50", { figure }))).toEqual([]);
    expect(errors(arrows("0,0,270,50"))[0]).toMatch(/need a figure/);
    expect(errors(arrows("0,0,270,50;0,0,90,50", { figure }))[0]).toMatch(/must draw arrows/);
    expect(errors(arrows("2,0,270,50", { figure }))[0]).toMatch(/does not exist/);
    expect(errors(arrows("0,0,270,50", { figure, symbol: "W" }))[0]).toMatch(/distinct/);
    expect(errors(arrows("0,0,270,50", { figure, origins: 5 }))[0]).toMatch(/1 to 4 origins/);
  });

  it("checks that a character to write draws its strokes", () => {
    const write = (canonical: string, strokes: number, trace?: string): Problem => ({
      ...problem(1),
      answer: { checker: "text", expected: [canonical], input: { kind: "strokes", strokes, ...(trace !== undefined && { trace }) } },
      canonical,
      wrong: [],
    });
    const errors = (p: Problem) =>
      sampleGenerators(
        withGenerator(() => p),
        { samples: 1 },
      ).map((i) => i.message);
    expect(errors(write("100,500 900,500", 1, "一"))).toEqual([]);
    expect(errors(write("100,500 900,500", 2))[0]).toMatch(/must draw 2 strokes/);
    expect(errors(write("100,500 900,500", 0))[0]).toMatch(/1 to 40 strokes/);
    expect(errors(write("100,500 900,500", 1, "一二"))[0]).toMatch(/one character/);
    expect(errors(write("100,500 2000,500", 1))[0]).toMatch(/must draw 1 strokes/);
  });

  it("warns about generators without variety", () => {
    const issues = sampleGenerators(
      withGenerator(() => problem(1)),
      { samples: 20 },
    );
    expect(issues).toEqual([{ severity: "warning", path: "topic a › kp kp", message: "only 1 distinct prompts in 20 samples" }]);
  });
});

describe("plottedPoints", () => {
  it("reads points joined by semicolons", () => {
    expect(plottedPoints("(1, -2)")).toEqual([[1, -2]]);
    expect(plottedPoints("(1.5, 0); (-3,4)")).toEqual([
      [1.5, 0],
      [-3, 4],
    ]);
  });

  it("refuses anything else", () => {
    expect(plottedPoints("1, 2")).toBeUndefined();
    expect(plottedPoints("(1, 2);")).toBeUndefined();
    expect(plottedPoints("(1, 2, 3)")).toBeUndefined();
  });
});

describe("explanationParts", () => {
  it("splits an explanation at the figures it places", () => {
    expect(explanationParts("Draw it.\n\n{{figure 0}}\n\nThen this.\n\n{{figure 1}}")).toEqual(["Draw it.", 0, "Then this.", 1]);
    expect(explanationParts("No figure.")).toEqual(["No figure."]);
  });
});

describe("figures in an explanation", () => {
  const drawn = { svg: '<svg viewBox="0 0 1 1"><line/></svg>', alt: same("x") };
  const withPoint = (explanation: { en: string; "zh-CN": string }, figures: readonly (typeof drawn)[]) =>
    subject([topic("a", { knowledgePoints: [{ id: "kp", title: same("S"), explanation, figures, generate: () => problem(1) }] })]);

  it("accepts figures placed once in every locale", () => {
    expect(() => compileSubject(withPoint(same("See\n\n{{figure 0}}"), [drawn]))).not.toThrow();
  });

  it.each([
    ["missing in one locale", { en: "See\n\n{{figure 0}}", "zh-CN": "看" }],
    ["placed twice", same("{{figure 0}} and {{figure 0}}")],
    ["out of range", same("{{figure 1}}")],
  ])("rejects a figure %s", (_, explanation) => {
    expect(() => compileSubject(withPoint(explanation, [drawn]))).toThrow("must place each");
  });
});

describe("a topic's introduction", () => {
  const drawn = { svg: '<svg viewBox="0 0 1 1"><line/></svg>', alt: same("x") };

  it("accepts an introduction with its figures placed", () => {
    expect(() => compileSubject(subject([topic("a", { intro: same("Why\n\n{{figure 0}}"), introFigures: [drawn] })]))).not.toThrow();
  });

  it("rejects figures it does not place, and figures without an introduction", () => {
    expect(errors(subject([topic("a", { intro: same("Why"), introFigures: [drawn] })])).join("\n")).toContain("intro must place each");
    expect(errors(subject([topic("a", { introFigures: [drawn] })])).join("\n")).toContain("introFigures need an intro");
  });

  it("is given with the first knowledge point only", async () => {
    const step = topic("a").knowledgePoints[0]!;
    const source = topicSource([topic("a", { intro: same("Why"), knowledgePoints: [step, { ...step, id: "kp-2" }] })], []);
    expect((await source.lesson("a", 0)).topicIntro?.text.en).toBe("Why");
    expect((await source.lesson("a", 1)).topicIntro).toBeUndefined();
  });
});

describe("figureIssue", () => {
  const alt = t("A triangle", "一个三角形");
  it("accepts drawings in currentColor", () => {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80"><polygon points="10,70 90,70 50,10" fill="none" stroke="currentColor"/><text x="50" y="78" class="accent">8 cm</text></svg>';
    expect(figureIssue({ svg, alt })).toBeUndefined();
  });
  it.each([
    ['<svg viewBox="0 0 1 1"><foreignObject/></svg>', "<foreignObject>"],
    ['<svg viewBox="0 0 1 1"><rect onclick="x()"/></svg>', "onclick"],
    ['<svg viewBox="0 0 1 1"><path style="fill:red"/></svg>', "style"],
    ['<svg viewBox="0 0 1 1"><g href="https://example.com"/></svg>', "href"],
    ['<svg viewBox="0 0 1 1"><rect fill="url(#p)"/></svg>', "url()"],
    ["<svg><rect/></svg>", "viewBox"],
  ])("rejects %s", (svg, message) => {
    expect(figureIssue({ svg, alt })).toContain(message);
  });
  it("requires alt text in every locale", () => {
    expect(figureIssue({ svg: '<svg viewBox="0 0 1 1"></svg>', alt: { en: "x", "zh-CN": "" } })).toContain("alt");
  });
  it("accepts a color picture by an illustration's path, and nothing else", () => {
    const svg = '<svg viewBox="0 0 1 1"></svg>';
    expect(figureIssue({ svg, alt, picture: "illustrations/english/word-cat" })).toBeUndefined();
    expect(figureIssue({ svg, alt, picture: "https://example.com/cat" })).toContain("picture");
    expect(figureIssue({ svg, alt, picture: "illustrations/english/word-cat.webp" })).toContain("picture");
  });
});

describe("passages", () => {
  const question = {
    prompt: t("Who?", "谁？"),
    right: t("Bees", "蜜蜂"),
    wrong: [t("Ants", "蚂蚁")],
    solution: t("It says bees.", "文中说蜜蜂。"),
  };
  const passage = {
    id: "bees",
    title: t("Bees", "蜜蜂"),
    body: "Bees make honey. Ana's bees make honey.",
    topics: [{ topic: "a", weight: 0.5 }],
    names: ["Ana's"],
    xp: 3,
    questions: [question],
  };
  const subject = (extra: Partial<SubjectDef> = {}): SubjectDef => ({
    id: "s",
    title: t("S", "学科"),
    topics: [topic("a"), topic("b")],
    courses: [course(["a", "b"], { reading: ["u"] })],
    mark: "T",
    hue: 200,
    checkers: [],
    reading: [{ id: "u", title: t("U", "单元"), passages: [passage, { ...passage, id: "bees-2" }] }],
    lexicon: [{ word: "bee", forms: ["bees"] }, { word: "make", forms: ["makes"], topic: "b" }, { word: "honey" }],
    ...extra,
  });
  const errors = (def: SubjectDef) => {
    try {
      compileSubject(def);
      return [];
    } catch (e) {
      return (e as CompileError).issues.map((i) => i.message);
    }
  };

  it("counts running words by the topic that teaches them, and links a unit in order", () => {
    const { graph } = compileSubject(subject());
    expect(graph.passages.get("bees")).toMatchObject({ unit: "u", words: 7, wordsByTopic: { b: 2 }, questions: 1, xp: 3 });
    expect(graph.passages.get("bees")?.previous).toBeUndefined();
    expect(graph.passages.get("bees-2")?.previous).toBe("bees");
  });

  it("rejects a word outside the lexicon unless it is a name or glossed", () => {
    expect(errors(subject({ lexicon: [{ word: "bee", forms: ["bees"] }, { word: "make" }] }))).toEqual(
      expect.arrayContaining([expect.stringContaining("outside the lexicon: honey")]),
    );
  });

  it("splits a body with the subject's own words when it has them", () => {
    const words = (body: string, known: readonly string[]) => [...known, ...body.replaceAll(known.join(""), "").split("|")];
    const def = subject({
      words,
      reading: [{ id: "u", title: t("U", "单元"), passages: [{ ...passage, body: "bee|make|honey", names: [] }] }],
    });
    expect(compileSubject(def).graph.passages.get("bees")).toMatchObject({ words: 3, wordsByTopic: { b: 1 } });
    const named = { ...passage, body: "Anabee|honey", names: ["Ana"] };
    expect(errors(subject({ words, reading: [{ id: "u", title: t("U", "单元"), passages: [named] }] }))).toEqual([]);
  });

  it("rejects ids that collide, missing references and questions without wrong options", () => {
    const unit = (p: object) => [{ id: "u", title: t("U", "单元"), passages: [{ ...passage, ...p }] }];
    expect(errors(subject({ reading: unit({ id: "a" }) })).join()).toContain("already used");
    expect(errors(subject({ reading: unit({ topics: [{ topic: "x", weight: 1 }] }) })).join()).toContain("topic x does not exist");
    expect(errors(subject({ reading: unit({ questions: [{ ...question, wrong: [] }] }) })).join()).toContain("wrong option");
    expect(errors(subject({ courses: [course(["a", "b"], { reading: ["none"] })] })).join()).toContain("reading unit none");
    expect(errors(subject({ lexicon: [{ word: "bee" }, { word: "bee" }] })).join()).toContain("appears twice");
  });
});

describe("judged topics", () => {
  const criterion = { id: "states-point", version: "1", question: "Does the text state its point?", quoteWhenMet: true, judge: "writing" };
  const writing = (n: number, criteria: readonly string[] = ["states-point"]): Problem => ({
    prompt: t(`Write ${n} words about pets.`, `用英语写 ${n} 个词谈宠物。`),
    answer: {
      checker: "writing",
      expected: { minWords: n, maxChars: 600 },
      input: { kind: "writing", minWords: n, maxChars: 600 },
      judged: { criteria },
    },
    solution: same("Dogs make good pets because they are loyal."),
    canonical: "Dogs make good pets because they are loyal and kind.",
    wrong: ["Dogs."],
  });
  const judgedTopic = (id: string, criteria: readonly string[] = ["states-point"], extra: Partial<TopicDef> = {}) =>
    topic(id, {
      criteria: [criterion],
      knowledgePoints: [
        { id: "kp", title: t("Write", "写"), explanation: t("Explain", "讲解"), generate: (rng) => writing(rng.int(3, 6), criteria) },
      ],
      ...extra,
    });

  it("lets a judged topic depend on any topic, but no other topic depend on it", () => {
    expect(errors(subject([topic("a"), judgedTopic("w", undefined, { prerequisites: ["a"] })]))).toEqual([]);
    expect(errors(subject([judgedTopic("w"), topic("b", { prerequisites: ["w"] })]))).toEqual([
      "topic b: prerequisite w is judged by a model, so a topic that is not cannot depend on it",
    ]);
    expect(errors(subject([judgedTopic("w"), topic("b", { encompasses: [{ topic: "w", weight: 0.5, nonAncestor: true }] })]))).toEqual([
      "topic b: encompassed topic w is judged by a model, so a topic that is not cannot encompass it",
    ]);
  });

  it("keeps an essay judged, with one knowledge point, and never encompassed", () => {
    const essay = judgedTopic("e", undefined, { essay: true });
    expect(errors(subject([essay]))).toEqual([]);
    expect(compileSubject(subject([essay])).graph.topics.get("e")?.essay).toBe(true);
    expect(errors(subject([topic("a", { essay: true })]))).toEqual(["topic a: an essay must be judged by a model"]);
    const two = { ...essay, knowledgePoints: [...essay.knowledgePoints, { ...essay.knowledgePoints[0]!, id: "kp2" }] };
    expect(errors(subject([two]))).toEqual(["topic e: an essay has one knowledge point"]);
    expect(
      errors(subject([essay, judgedTopic("w", undefined, { encompasses: [{ topic: "e", weight: 0.5, nonAncestor: true }] })])),
    ).toEqual(["topic w: encompassed topic e is an essay, which is never repeated"]);
  });

  it("lists each criterion of the judged topics once", () => {
    const listing = subjectListing(subjectManifest(compileSubject(subject([judgedTopic("w"), judgedTopic("v")]))));
    expect(listing.criteria).toEqual([criterion]);
  });

  it("carries a course's requirements into its listing and the references into the manifest", () => {
    const ref = { id: "r", title: same("R"), body: same("$g$") };
    const requires = [{ subject: "math", course: "m", alongside: true }];
    const manifest = subjectManifest(
      compileSubject({ ...subject([topic("a")], [course(["a"], { requires, references: ["r"] })]), references: [ref] }),
    );
    expect(subjectListing(manifest).courses[0]?.requires).toEqual(requires);
    expect(readManifest(manifest).references.get("r")).toEqual(ref);
    expect(readManifest(manifest).courses.get("c")?.def.references).toEqual(["r"]);
    const bare = subjectManifest(compileSubject(subject([topic("a")], [course(["a"])])));
    expect(bare.references).toBeUndefined();
    expect(subjectListing(bare).courses[0]?.requires).toEqual([]);
  });

  it("gives each course its own calculator or its subject's, and none when it withholds it", () => {
    const courses = [course(["a"]), { ...course(["a"]), id: "d", calculator: false as const }];
    const listing = subjectListing(subjectManifest(compileSubject({ ...subject([topic("a")], courses), calculator: "scientific" })));
    expect(listing.courses.map((c) => c.calculator)).toEqual(["scientific", undefined]);
    const own = subjectListing(subjectManifest(compileSubject(subject([topic("a")], [course(["a"], { calculator: "scientific" })]))));
    expect(own.courses[0]?.calculator).toBe("scientific");
    expect(subjectListing(subjectManifest(compileSubject(subject([topic("a")], [course(["a"])])))).courses[0]).not.toHaveProperty(
      "calculator",
    );
    const unknown = { ...subject([topic("a")], [course(["a"], { calculator: "graphing" as "scientific" })]) };
    expect(errors(unknown)).toEqual(["course c: unknown calculator graphing"]);
  });

  it("checks criteria, and that a criterion shared by topics is the same", () => {
    const bad = { ...criterion, id: "Bad", question: "State the point." };
    expect(errors(subject([topic("a", { criteria: [bad, bad] })]))).toEqual([
      "topic a › criterion Bad: id must be kebab case",
      "topic a › criterion Bad: the question must be a yes-or-no question",
      "topic a › criterion Bad: id must be kebab case",
      "topic a › criterion Bad: duplicate criterion",
      "topic a › criterion Bad: the question must be a yes-or-no question",
    ]);
    const other = { ...criterion, question: "Is the point clear?" };
    expect(errors(subject([judgedTopic("w"), topic("v", { criteria: [other] })]))).toEqual([
      "topic v › criterion states-point: a criterion shared by topics must be the same in each; change its id or version",
    ]);
  });

  it("samples judged problems, checking their criteria and limits", () => {
    expect(sampleGenerators(compileSubject(subject([judgedTopic("w")])), { samples: 20, minDistinct: 1 })).toEqual([]);
    const unknown = sampleGenerators(compileSubject(subject([judgedTopic("w", ["other"])])), { samples: 5, minDistinct: 1 });
    expect(unknown[0]?.message).toBe("criterion other is not one of the topic's");
    const loose = topic("x", {
      knowledgePoints: [{ id: "kp", title: t("W", "写"), explanation: t("E", "讲"), generate: () => writing(3) }],
    });
    expect(sampleGenerators(compileSubject(subject([loose])), { samples: 5, minDistinct: 1 })[0]?.message).toBe(
      "a judged problem must be in a topic with criteria",
    );
  });

  it("judges a talk in a spoken topic, said in its language for at most MAX_TALK_SECONDS", () => {
    const talking = (input: object) =>
      judgedTopic("s", undefined, {
        spoken: "en-US",
        knowledgePoints: [
          {
            id: "kp",
            title: t("Say", "说"),
            explanation: t("Explain", "讲解"),
            generate: () => {
              const p = writing(4);
              return { ...p, answer: { ...p.answer, input: { kind: "writing", minWords: 4, maxChars: 600, ...input } } };
            },
          },
        ],
      });
    const sample = (input: object) =>
      sampleGenerators(compileSubject(subject([talking(input)])), { samples: 3, minDistinct: 1 }).map((x) => x.message);
    expect(errors(subject([talking({ spoken: "en-US", maxSeconds: 90 })]))).toEqual([]);
    expect(sample({ spoken: "en-US", maxSeconds: 90 })).toEqual([]);
    expect(sample({ spoken: "en-GB", maxSeconds: 90 })).toEqual(["a talk is spoken in its topic's language, en-US"]);
    expect(sample({ spoken: "en-US", maxSeconds: MAX_TALK_SECONDS + 1 })).toEqual([
      `a talk's maxSeconds must be a whole number from 1 to ${MAX_TALK_SECONDS}`,
    ]);
    expect(sampleGenerators(compileSubject(subject([judgedTopic("w")])), { samples: 1, minDistinct: 1 })).toEqual([]);
    expect(errors(subject([judgedTopic("e", undefined, { essay: true, spoken: "en-US" })]))).toContain(
      "topic e: an essay is written, not spoken",
    );
    expect(errors(subject([judgedTopic("v", undefined, { spoken: "en-US", verbatim: true })]))).toContain(
      "topic v: a talk is judged on what it says, not heard verbatim",
    );
  });
});

describe("conversations", () => {
  const conversation = {
    id: "at-the-desk",
    title: t("At the desk", "在服务台"),
    task: t("Ask for a book.", "借一本书。"),
    scenario: "You are a librarian.",
    opening: "Hello!",
    tutor: "conversation",
    minutes: 3,
  };
  const withConversations = (conversations: SubjectDef["conversations"], offered: string[]) => ({
    ...subject([topic("a")], [course(["a"], { conversations: offered })]),
    conversations,
  });

  it("compiles a course that offers a conversation, and carries it in the manifest", () => {
    const s = compileSubject(withConversations([conversation], ["at-the-desk"]));
    expect(subjectListing(subjectManifest(s)).conversations).toEqual([
      { id: "at-the-desk", title: conversation.title, tutor: "conversation" },
    ]);
    expect(readManifest(subjectManifest(s)).conversations.get("at-the-desk")?.opening).toBe("Hello!");
  });

  it("compiles a judged conversation with the words of its unit", () => {
    const criteria = [{ id: "goals", version: "1", question: "Did the learner reach every goal?", quoteWhenMet: false, judge: "writing" }];
    expect(errors(withConversations([{ ...conversation, goals: ["Borrow a book."], criteria, language: ["due back"] }], []))).toEqual([]);
  });

  it.each([
    ["an unknown conversation", withConversations([conversation], ["nope"]), "conversation nope does not exist"],
    ["a duplicate id", withConversations([conversation, conversation], []), "duplicate conversation id"],
    ["no scenario", withConversations([{ ...conversation, scenario: " " }], []), "needs a scenario"],
    ["a missing locale", withConversations([{ ...conversation, task: t("Ask.", "") }], []), "non-empty"],
    ["too many minutes", withConversations([{ ...conversation, minutes: 60 }], []), "minutes must be"],
    ["no criteria", withConversations([{ ...conversation, criteria: [] }], []), "at least one criterion"],
    [
      "criteria without goals",
      withConversations(
        [{ ...conversation, criteria: [{ id: "goals", version: "1", question: "Done?", quoteWhenMet: false, judge: "writing" }] }],
        [],
      ),
      "needs its goals",
    ],
    [
      "a criterion that is not a question",
      withConversations(
        [
          {
            ...conversation,
            goals: ["Borrow a book."],
            criteria: [{ id: "goals", version: "1", question: "Goals.", quoteWhenMet: false, judge: "writing" }],
          },
        ],
        [],
      ),
      "yes-or-no question",
    ],
    ["an empty word of the unit", withConversations([{ ...conversation, language: [" "] }], []), "none of them empty"],
  ])("rejects %s", (_, def, message) => {
    expect(errors(def).join()).toContain(message);
  });
});

describe("strands and themed units", () => {
  const strands = [{ id: "reading", title: t("Reading", "阅读") }];
  const conversation = {
    id: "at-the-desk",
    title: t("At the desk", "在服务台"),
    task: t("Ask for a book.", "借一本书。"),
    scenario: "You are a librarian.",
    opening: "Hello!",
    tutor: "conversation",
    minutes: 3,
  };
  const withUnit = (unit: Partial<UnitDef>, offered: string[] = []): SubjectDef => {
    const c = course(["a"], { conversations: offered });
    return { ...subject([topic("a")], [{ ...c, units: c.units.map((u) => ({ ...u, ...unit })) }]), conversations: [conversation] };
  };

  it("compiles topics that name a declared strand, and a unit closed by an offered conversation", () => {
    const def = withUnit({ conversation: "at-the-desk" }, ["at-the-desk"]);
    expect(errors({ ...def, strands, topics: [topic("a", { strand: "reading" })] })).toEqual([]);
  });

  it.each([
    ["a topic without a strand", { ...subject([topic("a")]), strands }, "a topic needs a strand"],
    ["an unknown strand", { ...subject([topic("a", { strand: "music" })]), strands }, "strand music does not exist"],
    ["a strand with none declared", subject([topic("a", { strand: "reading" })]), "declares no strands"],
    ["a unit's conversation the course does not offer", withUnit({ conversation: "at-the-desk" }), "is not offered by the course"],
    ["a unit's reading the course does not offer", withUnit({ reading: ["water"] }), "reading unit water is not offered"],
  ])("rejects %s", (_, def, message) => {
    expect(errors(def).join()).toContain(message);
  });
});

describe("items kept by heart", () => {
  // A topic whose one knowledge point walks through a bank of four by seed: slot i asks the number i.
  const bank = topic("bank", {
    knowledgePoints: [
      { id: "kp", title: t("Step", "步骤"), explanation: t("Explain", "讲解"), generate: (rng) => problem(rng.cycle([0, 1, 2, 3])) },
    ],
  });
  const item = (id: string, faces: ItemDef["faces"]): ItemDef => ({ id, kind: "word", card: { text: id }, faces });
  const withItems = (items: ItemDef[]): SubjectDef => ({ ...subject([bank], [course(["bank"])]), items: () => items });

  it("indexes the items by id and by the topics that teach them", () => {
    const two = item("two", [{ face: "recall", topic: "bank", kp: "kp", seeds: [2], period: 4 }]);
    const compiled = compileSubject(withItems([two]));
    expect(compiled.items.get("two")).toBe(two);
    expect(compiled.itemsOf.get("bank")).toEqual([two]);
    expect(compileSubject(subject([bank], [course(["bank"])])).items.size).toBe(0);
  });

  it("asks an item at the seeds its slots and period give", () => {
    const compiled = compileSubject(
      withItems([
        item("two", [{ face: "recall", topic: "bank", kp: "kp", seeds: [2], period: 4 }]),
        item("all", [{ face: "produce", topic: "bank", kp: "kp", seeds: [0, 1, 2, 3], period: 4, questions: 4, inOrder: true }]),
      ]),
    );
    for (let n = 0; n < 50; n++) {
      const [ref] = itemProblems(compiled, { item: "two", face: "recall", n });
      expect(generateProblem(compiled, ref!).canonical).toBe("2");
    }
    const asked = itemProblems(compiled, { item: "all", face: "produce", n: 3 }).map((ref) => generateProblem(compiled, ref).canonical);
    expect(asked).toEqual(["0", "1", "2", "3"]);
    expect(() => itemProblems(compiled, { item: "two", face: "produce", n: 0 })).toThrow("no face");
  });

  it("rejects a face that names no knowledge point, a repeated id and slots beyond the period", () => {
    const face = { face: "recall", topic: "bank", kp: "kp" } as const;
    expect(errors(withItems([item("a", [{ ...face, kp: "none" }])]))).toEqual(["item a › recall: topic bank has no knowledge point none"]);
    expect(errors(withItems([item("a", [{ ...face, topic: "none" }])]))).toEqual(["item a › recall: topic none does not exist"]);
    expect(errors(withItems([item("a", [face]), item("a", [face])]))).toEqual(["item a: duplicate item id"]);
    expect(errors(withItems([item("a", [{ ...face, seeds: [4], period: 4 }])]))).toEqual([
      "item a › recall: every seed must lie below the period",
    ]);
    expect(errors(withItems([item("a", [])]))).toEqual(["item a: an item needs at least one face"]);
    expect(errors(withItems([item("a", [face, face])]))).toEqual(["item a › recall: a topic gives an item at most one of each face"]);
  });
});
