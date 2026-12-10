import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import {
  boundedOrbit,
  boundedPath,
  chargeInField,
  hallStrip,
  rails,
  spectrometer,
  turnSense,
  velocitySelector,
  wireField,
  wireInField,
} from "./magnet-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("magnet drawings", () => {
  it("draws wires, rails, selectors, spectrometers and Hall strips validly", () => {
    for (const current of ["in", "out", "up", "down"] as const)
      valid(wireField({ current, point: current === "up" || current === "down" ? "left" : "up" }));
    valid(wireInField({ field: "in", current: "right" }));
    valid(wireInField({ field: "up", current: "left" }));
    valid(rails({ field: "out", source: "cell", width: "L" }));
    valid(rails({ field: "in", source: "resistor" }));
    valid(velocitySelector({ upperPositive: true, field: "in", path: "up", v: "v" }));
    valid(spectrometer({ field: "in", positive: true, radii: [1, 0.8], voltage: "U" }));
    valid(hallStrip({ field: "out", current: "left" }));
    valid(velocitySelector({ upperPositive: false, field: "out", path: "none" }));
    for (const positive of [true, false]) valid(chargeInField({ field: "in", velocity: "right", positive }));
    valid(chargeInField({ field: "up", velocity: "left", positive: true }));
    const into = wireInField({ field: "in", current: "up" });
    expect(into.match(/<line/g)?.length).toBeGreaterThan(20);
  });

  it("turns positive charges anticlockwise in a field into the page", () => {
    expect(turnSense(true, "in")).toBe(1);
    expect(turnSense(false, "in")).toBe(-1);
    expect(turnSense(true, "out")).toBe(-1);
    expect(turnSense(false, "out")).toBe(1);
  });

  it("finds the angle turned in each kind of region", () => {
    // At 30° to a straight boundary: 60° one way, 300° the other.
    expect(boundedOrbit({ region: { kind: "half" }, field: "in", positive: true, radius: 1, angle: 60 }).turned).toBeCloseTo(60, 3);
    expect(boundedOrbit({ region: { kind: "half" }, field: "in", positive: false, radius: 1, angle: 60 }).turned).toBeCloseTo(300, 3);
    // Across a strip of width d with r = 2d: 30°.
    expect(boundedOrbit({ region: { kind: "strip", width: 1 }, field: "out", positive: true, radius: 2, angle: 0 }).turned).toBeCloseTo(
      30,
      3,
    );
    // Aimed at the centre of a circle: tan(φ/2) = R/r.
    expect(boundedOrbit({ region: { kind: "circle", radius: 1 }, field: "in", positive: true, radius: 1, angle: 0 }).turned).toBeCloseTo(
      90,
      3,
    );
    expect(
      boundedOrbit({ region: { kind: "circle", radius: 1 }, field: "in", positive: true, radius: Math.sqrt(3), angle: 0 }).turned,
    ).toBeCloseTo(60, 3);
    const svg = boundedPath({
      region: { kind: "strip", width: 1 },
      field: "in",
      positive: false,
      radius: 2,
      angle: 0,
      centre: true,
      labels: { v: "v", width: "d" },
    });
    valid(svg);
    valid(boundedPath({ region: { kind: "half" }, field: "out", positive: true, radius: 1, angle: 30, labels: { angle: "θ" } }));
  });

  it("bends the path the way the charge's sign says", () => {
    // A positive charge moving along +x in a field into the page is pushed towards +y.
    const up = boundedOrbit({ region: { kind: "strip", width: 1 }, field: "in", positive: true, radius: 2, angle: 0 });
    const down = boundedOrbit({ region: { kind: "strip", width: 1 }, field: "in", positive: false, radius: 2, angle: 0 });
    expect(up.arc.at(-1)?.[1]).toBeGreaterThan(0);
    expect(down.arc.at(-1)?.[1]).toBeLessThan(0);
  });
});
