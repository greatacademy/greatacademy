import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { convexLens, planeMirror, reflection } from "./optics-figures.ts";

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
});
