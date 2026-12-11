import { describe, expect, it } from "vitest";

import { angleBetween, parseArrows, writeArrows } from "./arrows.ts";

describe("arrows", () => {
  it("reads and writes a response", () => {
    const drawn = parseArrows("0,0,270,60; 1,0,90,58");
    expect(drawn).toEqual([
      { label: 0, origin: 0, angle: 270, length: 60 },
      { label: 1, origin: 0, angle: 90, length: 58 },
    ]);
    expect(writeArrows(drawn ?? [])).toBe("0,0,270,60;1,0,90,58");
    expect(writeArrows([{ label: 2, origin: 1, angle: -30.4, length: 41.6 }])).toBe("2,1,330,42");
    expect(writeArrows([{ label: 2, origin: 1, angle: 359.6, length: 0.2 }])).toBe("2,1,0,1");
  });

  it("rejects what is not a drawing", () => {
    for (const bad of ["", "0,0,270", "0,0,360,60", "0,0,90,0", "0,0,90,60;0,0,270,60", "a,0,90,60", "0,0,-90,60"])
      expect(parseArrows(bad)).toBeUndefined();
    expect(parseArrows(Array.from({ length: 13 }, (_, i) => `${i},0,90,60`).join(";"))).toBeUndefined();
  });

  it("measures the angle between two directions", () => {
    expect(angleBetween(350, 10)).toBe(20);
    expect(angleBetween(90, 270)).toBe(180);
    expect(angleBetween(-30, 330)).toBe(0);
  });
});
