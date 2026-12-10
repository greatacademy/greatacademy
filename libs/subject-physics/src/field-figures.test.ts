import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { chargesOnALine, deflection, fieldLines, plates } from "./field-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("field drawings", () => {
  it("draws the field lines of one and two charges", () => {
    const one = fieldLines([{ at: [170, 110], q: 1 }]);
    valid(one);
    expect(one.match(/<polyline/g)).toHaveLength(12);
    valid(fieldLines([{ at: [170, 110], q: -1 }]));
    valid(
      fieldLines([
        { at: [110, 110], q: 1, label: "A" },
        { at: [230, 110], q: -1, label: "B" },
      ]),
    );
    valid(
      fieldLines([
        { at: [110, 110], q: 1 },
        { at: [230, 110], q: 1 },
      ]),
    );
    valid(
      fieldLines([
        { at: [110, 110], q: -1 },
        { at: [230, 110], q: -1 },
      ]),
    );
  });

  it("draws parallel plates and a particle deflected between them", () => {
    valid(plates({ points: [{ at: [0.3, 0.2], label: "A" }], gap: "d", voltage: "U" }));
    for (const down of [true, false]) valid(deflection({ down, upperPositive: down, speed: "v₀", length: "L", gap: "d", offset: "y" }));
  });

  it("draws charges on a line with the distances between them", () => {
    const svg = chargesOnALine(
      [
        { at: 0, q: 1, label: "A" },
        { at: 3, q: -2, label: "B" },
      ],
      [{ from: 0, to: 3, label: "0.3 m" }],
      4,
    );
    valid(svg);
    expect(svg).toContain(">0.3 m<");
  });
});
