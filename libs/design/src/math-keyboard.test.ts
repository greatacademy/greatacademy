import { describe, expect, it } from "vitest";

import { MATH_KEYBOARD_LAYOUTS, MATH_MODE_SPACE } from "./math-keyboard.ts";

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
