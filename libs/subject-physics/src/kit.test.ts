import { createRng } from "@ga/content";
import { quantityChecker } from "@ga/subject-math";
import { describe, expect, it } from "vitest";

import { choiceProblem, qty, quantityProblem, show } from "./kit.ts";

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
