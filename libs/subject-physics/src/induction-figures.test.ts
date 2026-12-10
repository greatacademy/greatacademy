import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { loopNearWire, magnetAndRing, transformer } from "./induction-figures.ts";
import { rails } from "./magnet-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("induction drawings", () => {
  it("draws magnets and rings, loops by wires, transformers and moving rods validly", () => {
    for (const side of ["left", "right"] as const)
      for (const mover of ["magnet", "ring"] as const) valid(magnetAndRing({ pole: "N", side, mover, motion: "towards" }));
    valid(loopNearWire({ current: "up", side: "right", motion: "away" }));
    valid(loopNearWire({ current: "down", side: "left" }));
    valid(transformer({ load: "lamp", turns: ["n₁", "n₂"], voltages: ["U₁", "U₂"] }));
    valid(transformer({ load: "resistor" }));
    valid(rails({ field: "in", source: "resistor", velocity: "right", width: "L" }));
  });

  it("points the velocity arrow the way the body moves", () => {
    const arrowTip = (svg: string) => {
      const m = svg.match(/<g class="accent" stroke-width="2"><line x1="([\d.]+)"[^>]*x2="([\d.]+)"/);
      return m ? Number(m[2]) - Number(m[1]) : 0;
    };
    expect(arrowTip(magnetAndRing({ pole: "S", side: "left", mover: "magnet", motion: "towards" }))).toBeGreaterThan(0);
    expect(arrowTip(magnetAndRing({ pole: "S", side: "left", mover: "ring", motion: "towards" }))).toBeLessThan(0);
    expect(arrowTip(magnetAndRing({ pole: "S", side: "right", mover: "magnet", motion: "away" }))).toBeGreaterThan(0);
    expect(arrowTip(loopNearWire({ current: "up", side: "left", motion: "away" }))).toBeLessThan(0);
    expect(arrowTip(rails({ field: "out", source: "resistor", velocity: "left" }))).toBeLessThan(0);
  });
});
