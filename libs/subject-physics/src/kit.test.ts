import { createRng } from "@ga/content";
import { Q, quantityChecker } from "@ga/subject-math";
import { describe, expect, it } from "vitest";

import { approx, choiceProblem, qty, quantityProblem, show, toQ } from "./kit.ts";

const say = { en: "x", "zh-CN": "x" };

describe("show", () => {
  it("writes short decimals exactly and rounds the rest", () => {
    expect(show("12.5")).toBe("12.5");
    expect(show(-3)).toBe("-3");
    expect(show("0.0045")).toBe("0.0045");
    expect(show("0.0000048")).toBe("4.8\\times 10^{-6}");
    expect(show(3_600_000)).toBe("3.6\\times 10^{6}");
    expect(show("10/3")).toBe("3.333");
    expect(show("1234.5678")).toBe("1235");
    expect(show("2/3", 2)).toBe("0.67");
    expect(qty("12.5", "m/s")).toBe("12.5\\ \\mathrm{m/s}");
  });
});

describe("approx", () => {
  it("is = when four significant figures are exact and \\approx otherwise, at any size", () => {
    expect(approx("2.5")).toBe("=");
    expect(approx(Q.of(1, 3))).toBe("\\approx");
    expect(approx(1234.5)).toBe("\\approx");
    expect(approx(0)).toBe("=");
    expect(approx(Q.parse("1.6").mul(Q.of(10).pow(-19)))).toBe("=");
    expect(approx(Q.of(1, 3).mul(Q.of(10).pow(-7)))).toBe("\\approx");
    expect(approx(Q.parse("-4.8").mul(Q.of(10).pow(25)))).toBe("=");
    expect(approx(Q.of(10).pow(25).add(Q.one))).toBe("\\approx");
  });
  it("reads numbers in scientific notation", () => {
    expect(toQ(1.6e-19).eq(Q.parse("1.6").mul(Q.of(10).pow(-19)))).toBe(true);
    expect(toQ("3e8").eq(Q.of(300000000))).toBe(true);
  });
});

describe("quantityProblem", () => {
  it("writes a canonical response the checker accepts and drops mistakes it would accept", () => {
    const p = quantityProblem({
      prompt: say,
      answer: "10/3",
      unit: "m/s",
      mistakes: [
        { value: "3.334", why: say },
        { value: 12, unit: "km/h", why: say },
        { value: 30, why: say },
      ],
      solution: say,
    });
    expect(quantityChecker.check(p.answer.expected, p.canonical).correct).toBe(true);
    expect(p.mistakes?.map((m) => m.response)).toEqual(["30\\ \\mathrm{m/s}"]);
  });
  it("asks for the number alone when the unit is shown, and keeps significant zeros", () => {
    const p = quantityProblem({ prompt: say, answer: "9.8", unit: "m/s^2", shown: true, sigFigs: 3, solution: say });
    expect(p.canonical).toBe("9.80");
    expect(p.answer.input).toEqual({ kind: "math", suffix: "\\mathrm{m/s^{2}}" });
    expect(quantityChecker.check(p.answer.expected, p.canonical).correct).toBe(true);
  });
});

describe("choiceProblem", () => {
  it("shuffles the options and marks the wrong ones with their reasons", () => {
    const right = { en: "a", "zh-CN": "a" };
    const p = choiceProblem(createRng(3), {
      prompt: say,
      correct: right,
      wrong: [{ text: { en: "b", "zh-CN": "b" }, why: say }, { text: { en: "c", "zh-CN": "c" } }],
      solution: say,
    });
    const input = p.answer.input;
    expect(input.kind === "choice" && input.options[p.answer.expected as number]).toBe(right);
    expect(p.mistakes).toHaveLength(1);
    expect(p.wrong).toHaveLength(2);
  });
});
