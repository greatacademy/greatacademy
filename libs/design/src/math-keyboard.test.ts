import { describe, expect, it } from "vitest";

import { MATH_KEYBOARD_LAYERS, MATH_KEYBOARD_LAYOUTS, MATH_MODE_SPACE, UNIT_KEYBOARD_LAYER } from "./math-keyboard.ts";

describe("MATH_KEYBOARD_LAYOUTS", () => {
  const [numeric] = MATH_KEYBOARD_LAYOUTS;
  const keys = numeric.rows.flat().filter((k) => typeof k === "object");

  it("has a fraction key that leaves the number before it alone, for mixed numbers", () => {
    const fraction = keys.find((k) => "insert" in k && k.insert.startsWith("\\frac"));
    expect(fraction && "insert" in fraction && fraction.insert).not.toContain("#@");
  });

  it("has a space key that types what the space bar does", () => {
    expect(keys.some((k) => "insert" in k && k.insert === MATH_MODE_SPACE)).toBe(true);
  });

  it("keeps MathLive's other layers", () => {
    expect(MATH_KEYBOARD_LAYOUTS.slice(1)).toEqual(["symbols", "alphabetic", "greek"]);
  });
});

describe("UNIT_KEYBOARD_LAYER", () => {
  const keys = UNIT_KEYBOARD_LAYER.rows.flat().filter((k) => typeof k === "object");
  const inserts = keys.flatMap((k) =>
    ["insert" in k ? [k.insert] : [], "variants" in k ? (k.variants ?? []).map((v) => v.insert) : []].flat(),
  );

  it("has rows of the same width", () => {
    const width = (row: readonly unknown[]) => row.filter((k) => k !== "[separator-5]").length;
    for (const row of UNIT_KEYBOARD_LAYER.rows) expect(width(row)).toBe(11);
  });

  it("writes each unit and prefix upright, and no key twice but m and T, which are prefixes too", () => {
    expect(inserts.filter((i, n) => inserts.indexOf(i) !== n)).toEqual(["\\mathrm{m}", "\\mathrm{T}"]);
    const units = inserts.filter((i) => i.startsWith("\\mathrm"));
    expect(units).toEqual(expect.arrayContaining(["\\mathrm{kg}", "\\mathrm{°C}", "\\mathrm{Ω}", "\\mathrm{µ}"]));
    expect(units.every((u) => /^\\mathrm\{[^{}\\]+\}$/.test(u))).toBe(true);
    expect(inserts).toContain("\\%");
  });

  it("has every digit, the decimal point and the keys that join units", () => {
    const named = UNIT_KEYBOARD_LAYER.rows.flat().filter((k) => typeof k === "string");
    for (const d of "0123456789.") expect(named).toContain(`[${d}]`);
    expect(inserts).toEqual(expect.arrayContaining(["(", ")", "/", "\\cdot", "^{2}", "^{-1}", "^{#?}", "\\times10^{#?}", "-"]));
  });
});

describe("MATH_KEYBOARD_LAYERS", () => {
  it("opens a units keyboard on the unit layer, with the math layers after it", () => {
    expect(MATH_KEYBOARD_LAYERS.units).toEqual([UNIT_KEYBOARD_LAYER, ...MATH_KEYBOARD_LAYOUTS]);
    expect(MATH_KEYBOARD_LAYERS.math).toBe(MATH_KEYBOARD_LAYOUTS);
  });
});
