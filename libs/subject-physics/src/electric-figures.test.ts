import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { energyMeter, meterDial, meterDials, meterReading, rheostat, solenoid } from "./electric-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("electric drawings", () => {
  it("draws the dials of ammeters and voltmeters with both ranges", () => {
    for (const kind of ["A", "V"] as const)
      for (const range of ["small", "large"] as const) valid(meterDial({ kind, divisions: 13, range }));
    const svg = meterDial({ kind: "A", divisions: 0, range: "small" });
    expect(svg).toContain(">0.6<");
    expect(svg).toContain(">3<");
    expect(meterDial({ kind: "V", divisions: 30, range: "large" })).toContain(">15<");
  });

  it("reads a meter from its divisions and range", () => {
    expect(meterReading("A", "small", 12)).toBe(0.24);
    expect(meterReading("A", "large", 12)).toBe(1.2);
    expect(meterReading("V", "small", 25)).toBe(2.5);
    expect(meterReading("V", "large", 25)).toBe(12.5);
  });

  it("draws electricity meters side by side", () => {
    const svg = energyMeter(
      [
        { digits: "02316", caption: "①" },
        { digits: "02418", caption: "②" },
      ],
      ["220 V 10(20) A"],
    );
    valid(svg);
    expect(svg).toContain(">①<");
    expect(svg.match(/<rect /g)?.length).toBe(12);
  });

  it("draws a solenoid with or without the current", () => {
    valid(solenoid({ ends: ["A", "B"], current: "up" }));
    valid(solenoid({ ends: ["N", "?"] }));
    expect(solenoid({ ends: ["A", "B"], current: "down", turns: 5 }).match(/<polygon/g)?.length).toBe(5);
  });
});

describe("more electric drawings", () => {
  it("draws two dials side by side", () => {
    const svg = meterDials([
      { kind: "V", divisions: 25, range: "small" },
      { kind: "A", divisions: 15, range: "small" },
    ]);
    valid(svg);
    expect(svg.match(/<g transform/g)?.length).toBe(2);
  });

  it("draws a sliding rheostat with two terminals wired", () => {
    const svg = rheostat(["A", "D"], 0.4);
    valid(svg);
    expect(svg.match(/class="accent"/g)?.length).toBe(2);
  });
});
