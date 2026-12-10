import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { engineStroke, leverArm, pulleyBlock, ramp } from "./machine-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("machine drawings", () => {
  it("draws a lever with a slanted force and its moment arm", () => {
    for (const angle of [60, 120, 250, 290]) valid(leverArm({ tilt: 10, at: 120, angle, label: "F", arm: "b", along: "a" }));
    const svg = leverArm({ tilt: -15, at: -110, angle: 100, label: "F₁", arm: "L₁" });
    valid(svg);
    expect(svg).toContain(">L₁<");
    expect(svg).toContain('class="result"');
  });

  it("draws a block and tackle with two to five strands", () => {
    for (const strands of [2, 3, 4, 5]) {
      const svg = pulleyBlock({ strands, load: "G", force: "F" });
      valid(svg);
      expect(svg.match(/<circle[^>]*r="13"/g)?.length).toBe(strands);
    }
  });

  it("draws a slope with its length and height", () => {
    const svg = ramp({ length: "s = 5 m", height: "h = 1 m", force: "F" });
    valid(svg);
    expect(svg).toContain(">h = 1 m<");
  });

  it("draws the four strokes of an engine", () => {
    for (const s of ["intake", "compression", "power", "exhaust"] as const) valid(engineStroke(s));
    expect(engineStroke("power")).toContain('class="accent"');
  });
});
