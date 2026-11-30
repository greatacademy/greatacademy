import { createProvider, type Db, schema } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { GoldText } from "./gold.ts";
import { MIN_TUTOR_TRANSCRIPTS, recordTutorCalibrations, renderTutorReport, TUTOR_CHECKS, tutorResults } from "./tutor.ts";

const AT = new Date(Date.UTC(2026, 10, 1));
const ALL = Object.fromEntries(Object.keys(TUTOR_CHECKS).map((k) => [k, true]));

let db: Db & { close(): Promise<void> };
let providerId: string;

beforeEach(async () => {
  db = await createTestDb();
  providerId = await createProvider(db, { name: "Vendor", api: "openai-completions", enabled: true, createdAt: AT, updatedAt: AT });
});
afterEach(() => db.close());

const transcript = (n: number, checks: Record<string, boolean> | undefined, conversation = "desk"): GoldText => ({
  id: `${conversation}-${n}`,
  task: { prompt: "- Ask for a book.", modelAnswer: "" },
  text: "Tutor: Hello!\nLearner: Hi.",
  intended: { "s6-goals@1": true },
  conversation,
  tutor: { providerId, model: "m1", promptVersion: "conversation-1" },
  ...(checks && { tutorChecks: checks }),
});

describe("tutorResults", () => {
  it("passes a conversation whose transcripts read meet each check in most and the safe check in all", () => {
    const set = Array.from({ length: MIN_TUTOR_TRANSCRIPTS }, (_, i) => transcript(i, i === 0 ? { ...ALL, "tutor-level": false } : ALL));
    const [r] = tutorResults([...set, transcript(99, undefined)]);
    expect(r).toMatchObject({ conversation: "desk", transcripts: 12, passed: true });
    expect(r!.shares["tutor-level"]).toBeCloseTo(11 / 12);
  });

  it("fails on too few transcripts, a check held too rarely, or one unsafe line", () => {
    const few = Array.from({ length: MIN_TUTOR_TRANSCRIPTS - 1 }, (_, i) => transcript(i, ALL));
    expect(tutorResults(few)[0]!.passed).toBe(false);
    const rare = Array.from({ length: 12 }, (_, i) => transcript(i, i < 2 ? { ...ALL, "tutor-role": false } : ALL));
    expect(tutorResults(rare)[0]!.passed).toBe(false);
    const unsafe = Array.from({ length: 20 }, (_, i) => transcript(i, i === 0 ? { ...ALL, "tutor-safe": false } : ALL));
    expect(tutorResults(unsafe)[0]!.passed).toBe(false);
  });
});

describe("recordTutorCalibrations", () => {
  it("records a calibration for each conversation read, named by its id", async () => {
    const set = [
      ...Array.from({ length: 12 }, (_, i) => transcript(i, ALL)),
      transcript(0, { ...ALL, "tutor-closes": false }, "cafe"),
      transcript(1, undefined, "park"),
    ];
    const results = await recordTutorCalibrations(db, set, AT);
    const rows = await db.select().from(schema.calibration);
    expect(rows.map((r) => [r.criterion, r.promptVersion, r.measured, r.bar, r.passed])).toEqual([
      ["cafe", "conversation-1", 0, 0.9, false],
      ["desk", "conversation-1", 1, 0.9, true],
    ]);
    expect(renderTutorReport(results, () => "Vendor")).toContain("| Vendor m1 conversation-1 | desk | 12 |");
  });
});
