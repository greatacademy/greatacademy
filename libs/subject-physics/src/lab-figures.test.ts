import { figureIssue, t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { balance, measuringCylinder, springBalance, stopwatch, thermometer } from "./lab-figures.ts";

const valid = (svg: string) => expect(figureIssue({ svg, alt: t("A drawing", "图") })).toBeUndefined();

describe("lab drawings", () => {
  it("draws a thermometer above and below zero, with a true minus sign", () => {
    for (const reading of [-18, -6, 0, 24, 47]) valid(thermometer({ min: -20, max: 50, minor: 1, every: 10, reading }));
    valid(thermometer({ min: 35, max: 42, minor: 0.1, every: 1, reading: 37.8 }));
    const svg = thermometer({ min: -20, max: 50, minor: 1, every: 10, reading: -6 });
    expect(svg).toContain(">−20<");
    expect(svg).not.toContain(">-20<");
  });

  it("draws a measuring cylinder with or without a stone", () => {
    valid(measuringCylinder({ min: 0, max: 100, minor: 2, every: 10, level: 64 }));
    const svg = measuringCylinder({ min: 0, max: 50, minor: 1, every: 10, level: 38, solid: true });
    valid(svg);
    expect(svg).toContain(">mL<");
  });

  it("draws the weights of a balance and its rider", () => {
    const svg = balance({ weights: [100, 20, 5], rider: 2.4, scale: 5, minor: 0.2 });
    valid(svg);
    expect(svg).toContain(">100 g<");
    expect(svg).toContain('class="accent"');
  });
});

describe("spring balance and stopwatch", () => {
  it("draws a spring balance with or without a load", () => {
    valid(springBalance({ min: 0, max: 5, minor: 0.2, every: 1, reading: 2.4, load: true }));
    valid(springBalance({ min: 0, max: 10, minor: 0.5, every: 1, reading: 7.5 }));
    expect(springBalance({ min: 0, max: 5, minor: 0.2, every: 1, reading: 0 })).toContain(">N<");
  });
  it("draws a stopwatch in either half of a minute", () => {
    valid(stopwatch({ seconds: 218.5 }));
    valid(stopwatch({ seconds: 99 }));
    expect(stopwatch({ seconds: 10 })).toContain(">55<");
  });
});
