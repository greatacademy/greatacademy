import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { mercuryTube, pistonCylinder } from "./thermal-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("thermal drawings", () => {
  it("draws a cylinder with a piston upright or hanging", () => {
    const up = pistonCylinder({ open: "up", gas: "A", piston: "m", area: "S", load: "M", air: "p₀", column: "h" });
    valid(up);
    expect(up).toContain(">M<");
    expect(up).toContain(">h<");
    const down = pistonCylinder({ open: "down", gas: "A", height: 0.4 });
    valid(down);
    expect(down).not.toContain(">M<");
  });

  it("draws a tube of air and mercury pointing any way", () => {
    for (const open of ["up", "down", "side"] as const) {
      const svg = mercuryTube({ open, air: 20, mercury: 10, airLabel: "20 cm", mercuryLabel: "10 cm" });
      valid(svg);
      expect(svg).toContain(">20 cm<");
      expect(svg).toContain(">10 cm<");
    }
  });
});
