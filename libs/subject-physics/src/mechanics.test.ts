import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { forceDiagram, pulley, slope, spring } from "./mechanics.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("mechanics drawings", () => {
  it("draws forces on a box as labelled arrows", () => {
    const svg = forceDiagram([
      { angle: 0, length: 70, label: "20 N" },
      { angle: 180, length: 40, label: "8 N", tone: "action" },
    ]);
    valid(svg);
    expect(svg.match(/<polygon/g)).toHaveLength(2);
    expect(svg).toContain(">20 N<");
  });

  it("draws a block on a slope with its angle and forces", () => {
    for (const angle of [10, 30, 60]) {
      const svg = slope(
        angle,
        `${angle}°`,
        [
          { along: "weight", label: "W" },
          { along: "normal", label: "N" },
          { along: "up", label: "f" },
        ],
        "m",
      );
      valid(svg);
      expect(svg).toContain(`>${angle}°<`);
    }
  });

  it("draws a pulley and a spring", () => {
    valid(pulley("2.0 kg", "0.50 kg"));
    valid(spring("m"));
    const stretched = spring("m", "x");
    valid(stretched);
    expect(stretched).toContain('class="result"');
  });
});
