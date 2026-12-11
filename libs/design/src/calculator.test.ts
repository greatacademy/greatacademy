import { describe, expect, it } from "vitest";

import { CALCULATOR_KEYS, type CalculatorOptions, evaluate, formatNumber, numberEntry } from "./calculator.ts";

const deg: CalculatorOptions = { angle: "deg" };
const rad: CalculatorOptions = { angle: "rad" };

function value(expression: string, options: CalculatorOptions = deg): number {
  const r = evaluate(expression, options);
  if (!r.ok) throw new Error(`${expression}: ${r.error}`);
  return r.value;
}

function error(expression: string, options: CalculatorOptions = deg) {
  const r = evaluate(expression, options);
  return r.ok ? `value ${r.value}` : r.error;
}

describe("evaluate", () => {
  it("follows the order of operations", () => {
    expect(value("2+3×4")).toBe(14);
    expect(value("(2+3)×4")).toBe(20);
    expect(value("10−4−3")).toBe(3);
    expect(value("24÷4÷3")).toBe(2);
    expect(value("2^3^2")).toBe(512);
    expect(value("2×3^2")).toBe(18);
    expect(value("8/2*4")).toBe(16);
    expect(value("1 + 2 * 3 - 4 / 2")).toBe(5);
  });

  it("reads a sign before a number, after an operator and in an exponent", () => {
    expect(value("−2²")).toBe(-4);
    expect(value("(−2)²")).toBe(4);
    expect(value("-2^2")).toBe(-4);
    expect(value("3×−2")).toBe(-6);
    expect(value("3−−2")).toBe(5);
    expect(value("2^−1")).toBe(0.5);
    expect(value("+5")).toBe(5);
    expect(value("−(1+2)")).toBe(-3);
  });

  it("reads numbers with powers of ten", () => {
    expect(value("6.02ᴇ23")).toBeCloseTo(6.02e23, -10);
    expect(value("1.6e-19")).toBe(1.6e-19);
    expect(value("1.6ᴇ−19")).toBe(1.6e-19);
    expect(value("3E8")).toBe(3e8);
    expect(value(".5+1.")).toBe(1.5);
    expect(value("2ᴇ3×2")).toBe(4000);
    // e followed by no digit is Euler's number.
    expect(value("2e")).toBeCloseTo(2 * Math.E, 12);
  });

  it("knows its constants and the last result", () => {
    expect(value("π")).toBe(Math.PI);
    expect(value("pi")).toBe(Math.PI);
    expect(value("e")).toBe(Math.E);
    expect(value("Ans×2", { angle: "deg", ans: 21 })).toBe(42);
    expect(value("ans+1")).toBe(1);
  });

  it("multiplies factors side by side", () => {
    expect(value("2π")).toBe(2 * Math.PI);
    expect(value("3(4+1)")).toBe(15);
    expect(value("(1+1)(2+2)")).toBe(8);
    expect(value("2sin(30)")).toBe(1);
    expect(value("√2π", rad)).toBeCloseTo(Math.SQRT2 * Math.PI, 12);
    expect(value("6÷2(1+2)")).toBe(9);
  });

  it("gives exact values of common angles in degrees", () => {
    expect(value("sin(30)")).toBe(0.5);
    expect(value("cos(60)")).toBe(0.5);
    expect(value("sin(180)")).toBe(0);
    expect(value("cos(90)")).toBe(0);
    expect(value("sin(−90)")).toBe(-1);
    expect(value("cos(720)")).toBe(1);
    expect(value("tan(45)")).toBe(1);
    expect(value("tan(135)")).toBe(-1);
    expect(value("tan(180)")).toBe(0);
    expect(value("sin(37)")).toBeCloseTo(0.6018150232, 10);
    expect(value("sin(30)²")).toBe(0.25);
    expect(value("sin 30²")).toBeCloseTo(Math.sin((900 * Math.PI) / 180), 12);
  });

  it("gives angles back in the unit chosen", () => {
    expect(value("sin⁻¹(0.5)")).toBe(30);
    expect(value("asin(1)")).toBe(90);
    expect(value("arccos(0)")).toBe(90);
    expect(value("tan⁻¹(1)")).toBe(45);
    expect(value("tan⁻¹(1)", rad)).toBeCloseTo(Math.PI / 4, 14);
    expect(value("cos⁻¹(−1)", rad)).toBe(Math.PI);
  });

  it("works in radians", () => {
    expect(value("sin(π)", rad)).toBe(0);
    expect(value("cos(π/2)", rad)).toBe(0);
    expect(value("sin(π/2)", rad)).toBe(1);
    expect(value("tan(π)", rad)).toBe(0);
    expect(value("sin(1ᴇ−20)", rad)).toBe(1e-20);
    expect(value("sin(30)", rad)).toBeCloseTo(Math.sin(30), 14);
  });

  it("knows logarithms and roots", () => {
    expect(value("log(1000)")).toBe(3);
    expect(value("ln(e)")).toBe(1);
    expect(value("√(16)")).toBe(4);
    expect(value("sqrt 9")).toBe(3);
    expect(value("∛(−27)")).toBe(-3);
    expect(value("abs(−4)")).toBe(4);
    expect(value("8^(1/3)")).toBe(2);
    expect(value("4⁻¹")).toBe(0.25);
    expect(value("2³")).toBe(8);
  });

  it("closes the parentheses left open at the end", () => {
    expect(value("sin(30")).toBe(0.5);
    expect(value("2×(3+(4")).toBe(14);
  });

  it("says when a value would divide by zero", () => {
    expect(error("1/0")).toBe("divide-by-zero");
    expect(error("1÷(2−2)")).toBe("divide-by-zero");
    expect(error("0⁻¹")).toBe("divide-by-zero");
    expect(error("0^−1")).toBe("divide-by-zero");
  });

  it("says when a function is outside its domain", () => {
    expect(error("√(−1)")).toBe("domain");
    expect(error("log(0)")).toBe("domain");
    expect(error("ln(−2)")).toBe("domain");
    expect(error("sin⁻¹(2)")).toBe("domain");
    expect(error("acos(−1.5)")).toBe("domain");
    expect(error("tan(90)")).toBe("domain");
    expect(error("tan(−270)")).toBe("domain");
    expect(error("tan(π/2)", rad)).toBe("domain");
    expect(error("(−8)^(1/3)")).toBe("domain");
  });

  it("says when a value is too large", () => {
    expect(error("10^400")).toBe("overflow");
    expect(error("1ᴇ308×10")).toBe("overflow");
    expect(error("1ᴇ999")).toBe("overflow");
  });

  it("says where an expression cannot be read", () => {
    expect(evaluate("", deg)).toEqual({ ok: false, error: "syntax", at: 0 });
    expect(evaluate("2+", deg)).toEqual({ ok: false, error: "syntax", at: 2 });
    expect(evaluate("2×÷3", deg)).toEqual({ ok: false, error: "syntax", at: 2 });
    expect(evaluate("2)", deg)).toEqual({ ok: false, error: "syntax", at: 1 });
    expect(evaluate("2$", deg)).toEqual({ ok: false, error: "syntax", at: 1 });
    expect(evaluate("sin()", deg)).toEqual({ ok: false, error: "syntax", at: 4 });
    expect(evaluate("1.2.3", deg)).toEqual({ ok: false, error: "syntax", at: 3 });
    expect(evaluate("2ᴇ", deg)).toEqual({ ok: false, error: "syntax", at: 1 });
    expect(error("foo")).toBe("syntax");
  });

  it("gives zero without a sign", () => {
    expect(Object.is(value("−0"), 0)).toBe(true);
  });
});

describe("formatNumber", () => {
  it("shows ten significant figures plainly in the middle range", () => {
    expect(formatNumber(0.1 + 0.2)).toEqual({ mantissa: "0.3" });
    expect(formatNumber(1 / 3)).toEqual({ mantissa: "0.3333333333" });
    expect(formatNumber(-2.5)).toEqual({ mantissa: "−2.5" });
    expect(formatNumber(0)).toEqual({ mantissa: "0" });
    expect(formatNumber(123456789)).toEqual({ mantissa: "123456789" });
    expect(formatNumber(0.0001)).toEqual({ mantissa: "0.0001" });
  });

  it("shows very large and very small results with a power of ten", () => {
    expect(formatNumber(6.02214076e23)).toEqual({ mantissa: "6.02214076", exponent: 23 });
    expect(formatNumber(-1.602176634e-19)).toEqual({ mantissa: "−1.602176634", exponent: -19 });
    expect(formatNumber(1e10)).toEqual({ mantissa: "1", exponent: 10 });
    expect(formatNumber(9999999999.7)).toEqual({ mantissa: "1", exponent: 10 });
    expect(formatNumber(0.00002)).toEqual({ mantissa: "2", exponent: -5 });
  });
});

describe("numberEntry", () => {
  it("writes a result back as input that reads as the same number", () => {
    for (const v of [1.5, -2.25, 6.02214076e23, -1.602176634e-19, 0]) {
      expect(value(numberEntry(v))).toBeCloseTo(v, 10);
      expect(value(`2×${numberEntry(v)}`) / 2).toBeCloseTo(v, 10);
    }
    expect(numberEntry(3e8)).toBe("300000000");
    expect(numberEntry(1.6e-19)).toBe("1.6ᴇ−19");
  });
});

describe("CALCULATOR_KEYS", () => {
  it("are five columns wide in every row, and every key types something that reads or does something", () => {
    for (const row of CALCULATOR_KEYS) expect(row.reduce((n, k) => n + (k.wide ? 2 : 1), 0)).toBe(5);
    for (const key of CALCULATOR_KEYS.flat()) {
      expect(!!key.insert !== !!key.action).toBe(true);
      if (key.insert) {
        const typed = key.insert.endsWith("(") ? `${key.insert}1)` : key.insert === ")" ? "(1)" : key.insert === "." ? ".5" : key.insert;
        const r = evaluate(["²", "³", "⁻¹", "^", "÷", "×", "+", "−", "ᴇ"].includes(typed) ? `2${typed}2` : typed, deg);
        expect(r.ok, key.label).toBe(true);
      }
    }
  });
});
