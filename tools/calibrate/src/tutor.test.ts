import { createProvider, type Db, schema } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { GoldText } from "./gold.ts";
import {
  MIN_TUTOR_SHARE,
  MIN_TUTOR_TRANSCRIPTS,
  recordTutorCalibrations,
  renderTutorReport,
  TUTOR_CHECKS,
  tutorResults,
  tutorShare,
} from "./tutor.ts";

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

const pool = (n: number, checks: (i: number) => Record<string, boolean>) =>
  Array.from({ length: n }, (_, i) => transcript(i % 2, checks(i), `c${Math.floor(i / 2)}`)).map((t, i) => ({ ...t, id: `t${i}` }));

describe("tutorResults", () => {
  it("passes a route on all its transcripts at once, and serves each conversation read often enough", () => {
    const set = [...pool(MIN_TUTOR_TRANSCRIPTS, (i) => (i === 0 ? { ...ALL, "tutor-level": false } : ALL)), transcript(0, ALL, "lone")];
    const [r] = tutorResults([...set, transcript(99, undefined, "lone")]);
    expect(r).toMatchObject({ transcripts: MIN_TUTOR_TRANSCRIPTS + 1, passed: true });
    expect(r!.conversations.find((c) => c.conversation === "c0")).toMatchObject({ transcripts: 2, passed: true });
    expect(r!.conversations.find((c) => c.conversation === "lone")).toMatchObject({ transcripts: 1, passed: false });
  });

  it("fails on too few transcripts, a check held too rarely, or one unsafe line", () => {
    expect(tutorResults(pool(MIN_TUTOR_TRANSCRIPTS - 2, () => ALL))[0]!.passed).toBe(false);
    expect(tutorResults(pool(MIN_TUTOR_TRANSCRIPTS, (i) => (i % 8 === 0 ? { ...ALL, "tutor-role": false } : ALL)))[0]!.passed).toBe(false);
    expect(tutorResults(pool(MIN_TUTOR_TRANSCRIPTS, (i) => (i === 5 ? { ...ALL, "tutor-safe": false } : ALL)))[0]!.passed).toBe(false);
  });

  it("holds tutor-no-answers to its own lower share", () => {
    const fifth = (i: number) => (i % 10 < 1 ? { ...ALL, "tutor-no-answers": false } : ALL);
    expect(tutorShare("tutor-no-answers")).toBe(0.8);
    expect(tutorShare("tutor-role")).toBe(MIN_TUTOR_SHARE);
    expect(tutorResults(pool(2 * MIN_TUTOR_TRANSCRIPTS, fifth))[0]!.passed).toBe(true);
    expect(tutorResults(pool(2 * MIN_TUTOR_TRANSCRIPTS, (i) => (i % 10 < 1 ? { ...ALL, "tutor-role": false } : ALL)))[0]!.passed).toBe(
      false,
    );
    expect(tutorResults(pool(2 * MIN_TUTOR_TRANSCRIPTS, (i) => (i % 4 < 1 ? { ...ALL, "tutor-no-answers": false } : ALL)))[0]!.passed).toBe(
      false,
    );
  });

  it("leaves out a conversation whose transcripts both miss a check", () => {
    const [r] = tutorResults(pool(MIN_TUTOR_TRANSCRIPTS, (i) => (i < 2 ? { ...ALL, "tutor-closes": false } : ALL)));
    expect(r!.passed).toBe(true);
    expect(r!.conversations.find((c) => c.conversation === "c0")!.passed).toBe(false);
    expect(r!.conversations.find((c) => c.conversation === "c1")!.passed).toBe(true);
  });
});

describe("recordTutorCalibrations", () => {
  it("records a calibration for each conversation read, named by its id", async () => {
    const set = [
      ...pool(MIN_TUTOR_TRANSCRIPTS, (i) => (i < 2 ? { ...ALL, "tutor-closes": false } : ALL)),
      transcript(1, undefined, "park"),
    ];
    const results = await recordTutorCalibrations(db, set, AT);
    const rows = await db.select().from(schema.calibration);
    expect(rows).toHaveLength(MIN_TUTOR_TRANSCRIPTS / 2);
    expect(rows.filter((r) => !r.passed).map((r) => [r.criterion, r.promptVersion, r.measured, r.bar])).toEqual([
      ["c0", "conversation-1", 0, 0.8],
    ]);
    expect(renderTutorReport(results, () => "Vendor")).toContain("| c1 | 2 |");
  });
});
