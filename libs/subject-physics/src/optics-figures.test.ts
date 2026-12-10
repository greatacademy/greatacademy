import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import {
  concaveLens,
  convexLens,
  doubleSlit,
  fringes,
  planeMirror,
  prism,
  reflection,
  refraction,
  semicircularBlock,
} from "./optics-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("optics drawings", () => {
  it("draws a reflection with its angles", () => {
    for (const angle of [0, 30, 60]) valid(reflection(angle, { incident: "i", reflected: "r", glancing: "30°" }));
    expect(reflection(40, { hideReflected: true }).match(/<polygon/g)).toHaveLength(1);
  });

  it("draws a plane mirror and an image", () => {
    const svg = planeMirror({ object: "2 m", image: "?" });
    valid(svg);
    expect(svg).toContain(">?<");
  });

  it("draws a convex lens with or without rays", () => {
    for (const u of [3, 2, 1.5, 0.5]) {
      valid(convexLens(u, 1));
      valid(convexLens(u, 1, { rays: true }));
    }
    expect(convexLens(3, 1, { rays: true })).toContain('class="result"');
    expect(convexLens(0.5, 1, { rays: true })).not.toContain('class="result"');
  });

  it("marks the distances on a lens", () => {
    valid(convexLens(30, 10, { distances: { u: "30 cm", v: "15 cm" } }));
    valid(convexLens(6, 10, { rays: true, distances: { u: "6 cm" } }));
    expect(convexLens(30, 10, { distances: { u: "30 cm" } })).toContain(">30 cm<");
  });

  it("draws a diverging lens and its virtual image", () => {
    for (const u of [5, 10, 20, 40]) {
      valid(concaveLens(u, 10));
      valid(concaveLens(u, 10, { rays: true, distances: { u: `${u} cm` } }));
    }
  });

  it("draws refraction, and total reflection when there is no refracted ray", () => {
    valid(refraction({ incidence: 60, refraction: 30, upper: "1", lower: "√3", denser: "lower", reflected: true }));
    valid(refraction({ incidence: 30, refraction: 60, upper: "√3", lower: "1", denser: "upper" }));
    const tir = refraction({ incidence: 60, upper: "1.5", lower: "1", denser: "upper" });
    valid(tir);
    expect(tir).toContain('class="accent"');
    valid(refraction({ incidence: 45, upper: "1.5", lower: "1", denser: "upper", incidentOnly: true }));
  });

  it("draws rays in a semicircular block and a prism", () => {
    valid(semicircularBlock(30, { refraction: 60 }));
    valid(semicircularBlock(50));
    valid(semicircularBlock(40, { incidentOnly: true }));
    for (const apex of [30, 37, 45, 60]) {
      valid(prism(apex, { refraction: Math.min(apex + 20, 80) }));
      valid(prism(apex));
      valid(prism(apex, { incidentOnly: true }));
    }
  });

  it("draws a double slit and fringe patterns", () => {
    valid(doubleSlit({ d: "d", L: "L = 1 m", spacing: "Δx" }));
    valid(doubleSlit());
    valid(fringes("double"));
    valid(fringes("single", 0.12));
    expect(fringes("double")).not.toEqual(fringes("single"));
  });
});
