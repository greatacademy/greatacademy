import { compileChinese } from "@ga/content-chinese";
import { describe, expect, it } from "vitest";

import { examplesOf, hasRelation, listsOf, normalizeTitle, parseOutline, proseWords, repeatsList, sharedExamples } from "./audit.ts";

describe("audit helpers", () => {
  it("compare titles regardless of case, apostrophes and punctuation", () => {
    expect(normalizeTitle("Green’s Theorem & Its Uses")).toBe(normalizeTitle("greens theorem and its uses"));
  });

  it("read the size and numbered topic titles of an outline", () => {
    const outline = parseOutline("- **Size:** 1 unit · 2 topics\n\n1.1.1. Adding Fractions\n1.1.2. Subtracting Fractions \n");
    expect(outline).toEqual({ size: "1 unit · 2 topics", titles: ["Adding Fractions", "Subtracting Fractions"] });
  });

  it("find a relation only inside math", () => {
    expect(hasRelation("So $x = 3$.")).toBe(true);
    expect(hasRelation("Since $x \\le 3$, stop.")).toBe(true);
    expect(hasRelation("$$a \\approx b$$")).toBe(true);
    expect(hasRelation("The result is $3x$, and 2 = 2 outside.")).toBe(false);
    expect(hasRelation("Use $\\left(x\\right)$ and $\\lambda$.")).toBe(false);
  });

  it("count the words of an explanation outside its math", () => {
    expect(proseWords("Add the numerators: $\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}$.\n\n$$a + b$$")).toBe(3);
  });

  it("find the lists of three items or more in a text", () => {
    expect(listsOf("Words:\n\n- 一\n- 二\n- 三\n\nThen:\n- 四\n- 五")).toEqual(["- 一\n- 二\n- 三"]);
  });

  it("find the examples a text gives, not the passages it leads into", () => {
    expect(examplesOf("比如“春天是一个美丽的季节。”主干是春天是季节。例如这段录音：\n\n比如“好”。")).toEqual(["“春天是一个美丽的季节"]);
  });
});

describe("Chinese", () => {
  const subject = compileChinese();

  it("lists the words or characters of a topic once", () => {
    expect([...subject.topics.values()].filter(repeatsList).map((topic) => topic.id)).toEqual([]);
  });

  it("teaches no example in two courses", () => {
    expect(sharedExamples(subject)).toEqual([]);
  });
});
