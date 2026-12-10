import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { circuit } from "./circuit-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A circuit", "电路图") })).toBeUndefined();

describe("circuit diagrams", () => {
  it("draws every kind of element on a grid", () => {
    const svg = circuit({
      parts: [
        { kind: "cell", from: [3, 3], to: [1, 3], label: "E, r", below: true },
        { kind: "wire", from: [0, 3], to: [1, 3] },
        { kind: "switch", from: [3, 3], to: [4, 3], label: "S", below: true },
        { kind: "ammeter", from: [0, 1], to: [0, 3] },
        { kind: "resistor", from: [0, 1], to: [2, 1], label: "R₁" },
        { kind: "rheostat", from: [2, 1], to: [4, 1], label: "R" },
        { kind: "lamp", from: [4, 1], to: [4, 3], label: "L", below: true },
        { kind: "wire", from: [0, 1], to: [0, 0] },
        { kind: "voltmeter", from: [0, 0], to: [2, 0] },
        { kind: "wire", from: [2, 0], to: [2, 1] },
        { kind: "galvanometer", from: [1, 2], to: [2, 2] },
        { kind: "motor", from: [2, 2], to: [3, 2] },
      ],
      dots: [
        [0, 1],
        [2, 1],
      ],
      marks: [{ at: [2, 1], label: "a", below: true }],
    });
    valid(svg);
    expect(svg).toContain('viewBox="0 0 312 252"');
    expect(svg.match(/<polygon/g)).toHaveLength(3);
    for (const letter of ["A", "V", "G", "M", "E, r", "R₁", "a"]) expect(svg).toContain(`>${letter}<`);
  });

  it("draws a switch open or closed", () => {
    const open = circuit({ parts: [{ kind: "switch", from: [0, 0], to: [1, 0] }] });
    const closed = circuit({ parts: [{ kind: "switch", from: [0, 0], to: [1, 0], closed: true }] });
    valid(open);
    expect(open).not.toBe(closed);
  });
});
