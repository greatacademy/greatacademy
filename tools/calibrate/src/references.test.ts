import { createModels, fauxAssistantMessage, fauxProvider, fauxToolCall, type JsonObject } from "@earendil-works/pi-ai";
import { encryptSecret } from "@ga/api";
import { createProvider, type Db, schema } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { parseScoredSet, type ScoredText } from "./agreement.ts";
import { runCalibration } from "./calibrate.ts";
import { renderReferenceReport, scoreByReferences } from "./references.ts";

const SECRET = "test-secret-for-keys-0123456789";
const AT = new Date(Date.UTC(2026, 10, 1));
const criterion = {
  id: "states-point",
  version: "1",
  question: "Does the paragraph state its point first?",
  quoteWhenMet: false,
  judge: "writing",
};

const respond = (met: boolean) =>
  fauxAssistantMessage(
    [fauxToolCall("respond", { criteria: [{ id: "states-point", met, quotation: "", note: "" }], feedback: [] } as JsonObject)],
    { stopReason: "toolUse" },
  );

const planned = (id: string, meets: boolean): ScoredText => ({
  id,
  task: { prompt: "Write about a pet.", modelAnswer: "Cats are easy pets." },
  text: `Text ${id} about a pet.`,
  intended: { "states-point@1": meets },
  scores: {},
});

let db: Db & { close(): Promise<void> };
let first: string;
let second: string;
let faux: ReturnType<typeof fauxProvider>;

beforeEach(async () => {
  db = await createTestDb();
  const vendor = async (name: string) =>
    createProvider(db, {
      name,
      api: "openai-completions",
      keyCipher: await encryptSecret(SECRET, "test-key"),
      enabled: true,
      createdAt: AT,
      updatedAt: AT,
    });
  first = await vendor("First");
  second = await vendor("Second");
  faux = fauxProvider();
});
afterEach(() => db.close());

const connect = () => {
  const models = createModels();
  models.setProvider(faux.provider);
  return { models, model: faux.getModel(), gateway: false };
};
const score = (set: ScoredText[], b = second) =>
  scoreByReferences(
    db,
    {
      set,
      criteria: [criterion],
      references: [
        { providerId: first, model: "m1", promptVersion: "writing-1" },
        { providerId: b, model: "m2", promptVersion: "writing-1" },
      ],
      aiKeysSecret: SECRET,
      concurrency: 1,
      connect,
    },
    AT,
  );

describe("scoreByReferences", () => {
  it("has two reference models score texts written to a plan, and measures their agreement and the plan's", async () => {
    // Each text is judged by the first rater, then the second.
    faux.setResponses([respond(true), respond(true), respond(false), respond(true), respond(false), respond(false)]);
    const report = await score([planned("a", true), planned("b", false), planned("c", false)]);
    expect(report.set.map((t) => t.scores["states-point@1"])).toEqual([
      [true, true],
      [false, true],
      [false, false],
    ]);
    expect(report.set[0]!.raters).toEqual([first, second]);
    expect(report.criteria).toEqual([
      { key: "states-point@1", texts: 3, kappa: expect.closeTo(0.4), planned: expect.closeTo(2 / 3), unclear: true, offPlan: ["b"] },
    ]);
    expect(await db.select().from(schema.aiCall)).toHaveLength(6);
    const rendered = renderReferenceReport(report, ["First m1", "Second m2"]);
    expect(rendered).toContain("| `states-point@1` | 3 | 0.400 | 66.7% | no, rewrite it |");
    expect(rendered).toContain("Off plan on `states-point@1`: b");

    // The scored set reads back, and a route of a rater's provider is refused.
    const back = parseScoredSet(report.set.map((t) => JSON.stringify(t)).join("\n"));
    expect(back[1]).toMatchObject({ intended: { "states-point@1": false }, raters: [first, second] });
    await expect(
      runCalibration(
        db,
        { criterion, providerId: second, model: "m3", promptVersion: "writing-1", set: back, aiKeysSecret: SECRET, connect },
        AT,
      ),
    ).rejects.toThrow("never calibrated against itself");
  });

  it("keeps no score where a rater could not judge, and refuses two raters of one provider", async () => {
    faux.setResponses([respond(true)]);
    const report = await score([planned("a", true)]);
    expect(report.set[0]!.scores).toEqual({});
    expect(report.failed).toEqual([{ id: "a", key: "states-point@1", reason: "ok, provider-error" }]);
    await expect(score([planned("a", true)], first)).rejects.toThrow("different providers");
  });
});
