import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { blackbodyCurves, decayCircles, decayTracks, energyLevels, hydrogenLevels, photocurrent } from "./modern-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("modern physics drawings", () => {
  it("lists the levels of hydrogen", () => {
    const levels = hydrogenLevels(4);
    expect(levels.map((l) => l.text)).toEqual(["−13.6", "−3.4", "−1.51", "−0.85", "0"]);
    expect(levels.at(-1)?.n).toBe("∞");
  });

  it("draws an energy level diagram with transitions", () => {
    const svg = energyLevels(hydrogenLevels(5), [
      { from: 3, to: 1, label: "a" },
      { from: 1, to: 4, accent: false },
    ]);
    valid(svg);
    expect(svg).toContain(">−13.6<");
    expect(svg).toContain(">a<");
    expect(svg.match(/class="accent"/g)).toHaveLength(1);
    valid(energyLevels(hydrogenLevels(3)));
  });

  it("draws blackbody curves peaking at shorter wavelengths when hotter", () => {
    const svg = blackbodyCurves([1700, 1300, 1000], ["T₁", "T₂", "T₃"]);
    valid(svg);
    expect(svg).toContain(">T₂<");
  });

  it("draws photocurrent curves with their stopping voltages", () => {
    const svg = photocurrent(
      [
        { stop: 2, saturation: 3, label: "a" },
        { stop: 1, saturation: 1.5, label: "b" },
      ],
      { stops: ["U₁", "U₂"], levels: ["I₁", ""] },
    );
    valid(svg);
    expect(svg).toContain(">U₂<");
    expect(svg).toContain(">I₁<");
  });

  it("draws the three rays bending in each field", () => {
    for (const kind of ["in", "out", "left", "right"] as const) valid(decayTracks(kind));
    expect(decayTracks("in", ["1", "2", "3"])).toContain(">3<");
    // α bends left in a field into the page, so its label sits left of the source and is anchored at its end.
    expect(decayTracks("in")).toMatch(/text-anchor="end"[^>]*>α</);
    expect(decayTracks("out")).toMatch(/text-anchor="start"[^>]*>α</);
  });

  it("draws the tracks of a decay at rest", () => {
    for (const kind of ["alpha", "beta"] as const) for (const ratio of [2, 45]) valid(decayCircles({ kind, field: "in", ratio }));
    expect(decayCircles({ kind: "beta", field: "out", ratio: 3, names: ["a", "b"] })).toContain(">b<");
  });
});
