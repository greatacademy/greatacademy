import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { graph } from "./graph.ts";

const view = { xMax: 10, xStep: 1, yMin: -10, yMax: 30, yStep: 5, xName: "t/s", yName: "v/(m·s⁻¹)", xLabelEvery: 2 };

describe("graph", () => {
  it("draws a valid figure with each kind of mark", () => {
    const svg = graph(view, [
      {
        kind: "area",
        points: [
          [0, 0],
          [0, 10],
          [4, 30],
          [4, 0],
        ],
      },
      {
        kind: "line",
        points: [
          [0, 10],
          [4, 30],
          [10, -10],
        ],
        accent: true,
      },
      { kind: "guide", at: [4, 30] },
      { kind: "point", at: [4, 30], label: "A", tone: "result" },
      { kind: "label", at: [7, 10], text: "B", dir: "e" },
    ]);
    expect(figureIssue({ svg, alt: t("A graph", "图像") })).toBeUndefined();
    expect(svg).toContain(">t/s<");
    expect(svg).toContain(">−10<");
    expect(svg.match(/<polygon/g)).toHaveLength(3);
  });

  it("scales each axis on its own", () => {
    const svg = graph(view, [
      {
        kind: "line",
        points: [
          [0, -10],
          [10, 30],
        ],
      },
    ]);
    expect(svg).toContain('points="34,194 284,24"');
  });
});
