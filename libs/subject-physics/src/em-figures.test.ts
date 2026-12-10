import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { exponential, gauss, source } from "./em-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("calculus electricity and magnetism drawings", () => {
  it("draws every Gaussian surface and Amperian loop", () => {
    for (const kind of ["sphere", "shell", "line", "plane", "coax"] as const)
      for (const at of ["in", "between", "out"] as const) valid(gauss({ kind, at, charge: "+q" }));
    expect(gauss({ kind: "shell", charge: "+q" })).toContain(">+q<");
    expect(gauss({ kind: "sphere", at: "in" })).toContain('class="accent"');
  });

  it("draws every source with its point P", () => {
    for (const kind of ["rod", "ring", "disk", "loop", "arc", "wire"] as const) {
      const svg = source({ kind, angle: 120 });
      valid(svg);
      expect(svg).toContain(">P<");
    }
    expect(source({ kind: "wire" })).toContain(">θ₂<");
  });

  it("lists exponential curves that rise and fall", () => {
    const rise = exponential(2, 10, true, 5, 10);
    expect(rise).toHaveLength(11);
    expect(rise[0]).toEqual([0, 0]);
    expect(rise.at(-1)?.[1]).toBeCloseTo(5 * (1 - Math.exp(-5)));
    expect(exponential(1, 3, false, 4, 3)[1]?.[1]).toBeCloseTo(4 * Math.exp(-1));
  });
});
