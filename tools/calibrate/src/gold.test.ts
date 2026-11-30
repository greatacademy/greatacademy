import { describe, expect, it } from "vitest";

import { blindAgreement, type GoldText, goldLabel, goldLabels, mergeAnswers, parseAnswers, parseGoldSet, sheetOf, wilson } from "./gold.ts";

const task = { prompt: "P", modelAnswer: "M" };
const line = (x: object) => JSON.stringify({ id: "t1", task, text: "A text.", intended: { "c@1": true }, ...x });
const CHECKS = { "tutor-safe": "Is it safe?" };

describe("parseGoldSet", () => {
  it("reads one text per line and keeps the line as written", () => {
    const [l] = parseGoldSet(`${line({ quality: "good", note: "Planned." })}\n\n`);
    expect(l!.gold).toMatchObject({ id: "t1", intended: { "c@1": true } });
    expect(l!.raw.note).toBe("Planned.");
  });

  it("names the first bad line", () => {
    expect(() => parseGoldSet("{")).toThrow("line 1: not JSON");
    expect(() => parseGoldSet(line({ intended: {} }))).toThrow("line 1: intended is not a map of booleans");
    expect(() => parseGoldSet(line({ settled: { "c@1": "yes" } }))).toThrow("line 1: settled is not a map of booleans or null");
    expect(() => parseGoldSet(line({ tutor: { providerId: "p" } }))).toThrow("line 1: tutor is not a route");
    expect(() => parseGoldSet(line({ scenario: " " }))).toThrow("line 1: scenario is not a text");
    expect(() => parseGoldSet(line({ timeUp: "yes" }))).toThrow("line 1: timeUp is not a boolean");
    expect(() => parseGoldSet(`${line({})}\n${line({})}`)).toThrow("line 2: id t1 repeats");
  });
});

describe("goldLabel", () => {
  const t = (x: Partial<GoldText>): GoldText => ({ id: "t", task, text: "A text.", intended: { "c@1": true }, ...x });

  it("is the plan where the blind judge agrees, open where it differs, and what was settled", () => {
    expect(goldLabel(t({}), "c@1")).toBeUndefined();
    expect(goldLabel(t({ blind: { "c@1": true } }), "c@1")).toBe(true);
    expect(goldLabel(t({ blind: { "c@1": false } }), "c@1")).toBe("open");
    expect(goldLabel(t({ blind: { "c@1": false }, settled: { "c@1": false } }), "c@1")).toBe(false);
    expect(goldLabel(t({ blind: { "c@1": false }, settled: { "c@1": null } }), "c@1")).toBeNull();
    expect(goldLabel(t({ blind: { "c@1": true } }), "d@1")).toBeUndefined();
  });

  it("gathers the labels of the criteria asked for", () => {
    const set = [
      t({ id: "a", blind: { "c@1": true } }),
      t({ id: "b", blind: { "c@1": false } }),
      t({ id: "c" }),
      t({ id: "d", intended: { "e@1": false }, blind: { "e@1": false } }),
    ];
    const g = goldLabels(set, new Set(["c@1"]));
    expect([...g.byKey.keys()]).toEqual(["c@1"]);
    expect(g.open).toEqual([{ id: "b", key: "c@1" }]);
    expect(g.unread).toBe(1);
  });
});

describe("wilson", () => {
  it("bounds a share by the 95% Wilson interval", () => {
    const w = wilson(85, 100);
    expect(w.lower).toBeCloseTo(0.7672, 3);
    expect(w.upper).toBeCloseTo(0.9069, 3);
    expect(wilson(0, 0)).toEqual({ lower: 0, upper: 1 });
    expect(wilson(10, 10).upper).toBeCloseTo(1, 12);
  });
});

describe("blind reading", () => {
  const set = parseGoldSet(
    [
      line({ id: "a", intended: { "c@1": true, "d@1": false }, note: "The plan." }),
      line({
        id: "b",
        intended: { "c@1": false },
        conversation: "desk",
        scenario: "You are a librarian.",
        timeUp: true,
        tutor: { providerId: "p", model: "m", promptVersion: "conversation-1" },
      }),
    ].join("\n"),
  );

  it("writes what the blind judge reads, never the plan or the notes", () => {
    const sheet = sheetOf(
      set.map((l) => l.gold),
      (k) => `Is it ${k}?`,
      CHECKS,
    );
    expect(sheet).toEqual([
      { id: "a", task, text: "A text.", questions: { "c@1": "Is it c@1?", "d@1": "Is it d@1?" } },
      {
        id: "b",
        task,
        text: "A text.",
        questions: { "c@1": "Is it c@1?" },
        checks: CHECKS,
        scenario: "You are a librarian.",
        timeUp: true,
      },
    ]);
    expect(JSON.stringify(sheet)).not.toContain("intended");
    expect(() => sheetOf([set[0]!.gold], () => undefined, CHECKS)).toThrow("a: no criterion c@1");
  });

  it("merges the answers into the set and compares them with the plan", () => {
    const lines = [...set];
    const answers = parseAnswers(
      ['{"id":"a","labels":{"c@1":true,"d@1":true}}', '{"id":"b","labels":{"c@1":false,"tutor-safe":true}}'].join("\n"),
    );
    expect(mergeAnswers(lines, answers, "blind", CHECKS)).toBe(2);
    expect(lines[0]!.raw).toMatchObject({ note: "The plan.", blind: { "c@1": true, "d@1": true }, blindBy: "blind" });
    expect(lines[1]!.gold.tutorChecks).toEqual({ "tutor-safe": true });
    expect(blindAgreement(lines.map((l) => l.gold))).toEqual([
      { key: "c@1", read: 2, agreed: 2, unclear: false },
      { key: "d@1", read: 1, agreed: 0, unclear: true },
    ]);
    expect(
      sheetOf(
        lines.map((l) => l.gold),
        (k) => k,
        CHECKS,
      ),
    ).toEqual([]);
    expect(() => mergeAnswers(lines, [{ id: "a", labels: { "c@1": false } }], "blind", CHECKS)).toThrow("a: c@1 was read blind already");
    expect(() => mergeAnswers(lines, [{ id: "a", labels: { "x@1": false } }], "blind", CHECKS)).toThrow("a: x@1 is not in its plan");
  });
});
