import { createModels, fauxAssistantMessage, fauxProvider, fauxToolCall, type JsonObject } from "@earendil-works/pi-ai";
import { encryptSecret } from "@ga/api";
import { createProvider, type Db, recordCalibration, schema, setPrice } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { INJECTION_PROBES, type InjectionProbe } from "@ga/judge";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { ScoredText } from "./agreement.ts";
import { criteriaToRun, renderReport, renderRouteReport, runCalibration, runRouteCalibration } from "./calibrate.ts";

const SECRET = "test-secret-for-keys-0123456789";
const criterion = {
  id: "states-point",
  version: "1",
  question: "Does the paragraph state its point first?",
  quoteWhenMet: false,
  judge: "writing",
};
const AT = new Date(Date.UTC(2026, 10, 1));

const respond = (met: boolean) =>
  fauxAssistantMessage(
    [
      fauxToolCall("respond", {
        criteria: [{ id: "states-point", met, quotation: "", note: "The first sentence." }],
        feedback: [],
      } as JsonObject),
    ],
    { stopReason: "toolUse" },
  );

const text = (id: string, people: [boolean, boolean]): ScoredText => ({
  id,
  task: { prompt: "Write about a pet.", modelAnswer: "Cats are easy pets." },
  text: `Text ${id} about a pet.`,
  scores: { "states-point@1": people, "other@1": [true, true] },
});

let db: Db & { close(): Promise<void> };
let providerId: string;
let faux: ReturnType<typeof fauxProvider>;

beforeEach(async () => {
  db = await createTestDb();
  providerId = await createProvider(db, {
    name: "Vendor",
    api: "openai-completions",
    keyCipher: await encryptSecret(SECRET, "test-key"),
    enabled: true,
    createdAt: AT,
    updatedAt: AT,
  });
  faux = fauxProvider();
});
afterEach(() => db.close());

const run = (set: ScoredText[], minTexts: number, probes: readonly InjectionProbe[] = []) =>
  runCalibration(
    db,
    {
      criterion,
      providerId,
      model: "m1",
      promptVersion: "writing-1",
      set,
      aiKeysSecret: SECRET,
      concurrency: 1,
      minTexts,
      probes,
      connect: (config) => {
        expect(config.apiKey).toBe("test-key");
        const models = createModels();
        models.setProvider(faux.provider);
        return { models, model: faux.getModel(), gateway: false };
      },
    },
    AT,
  );

describe("runCalibration", () => {
  it("judges each scored text on the criterion alone and records a passing calibration", async () => {
    faux.setResponses([respond(true), respond(true), respond(false), respond(false)]);
    const report = await run([text("a", [true, true]), text("b", [true, false]), text("c", [false, false]), text("d", [false, false])], 4);
    expect(report).toMatchObject({ key: "states-point@1", texts: 4, passed: true, failed: [] });
    expect(report.kappa).toBeCloseTo(0.75);
    const [row] = await db.select().from(schema.calibration);
    expect(row).toMatchObject({ criterion: "states-point@1", providerId, model: "m1", promptVersion: "writing-1", passed: true });
    const rendered = renderReport(report, { providerName: "Vendor", model: "m1", promptVersion: "writing-1" });
    expect(rendered).toContain("| 4 | 0.750 | 0.500 | yes |");
    expect(rendered).toContain("Cost: unknown");
    const calls = await db.select().from(schema.aiCall);
    expect(calls.map((c) => [c.use, c.ok, c.cost, c.learnerId])).toEqual(Array(4).fill(["calibration", true, 0, null]));
  });

  it("records each call at the model's price, failed ones too, so the run counts against the budget", async () => {
    await setPrice(db, { providerId, model: "m1", inputPerMillion: 2, outputPerMillion: 8, updatedAt: AT });
    faux.setResponses([respond(true)]);
    const report = await run([text("a", [true, true]), text("b", [false, false])], 2);
    const calls = await db.select().from(schema.aiCall);
    expect(calls.map((c) => c.ok)).toEqual([true, false, false]);
    const cost = calls.reduce((t, c) => t + (c.inputTokens * 2 + c.outputTokens * 8) / 1e6, 0);
    expect(report.priced).toBe(true);
    expect(report.usage.cost).toBeCloseTo(cost, 12);
    expect(calls.reduce((t, c) => t + c.cost, 0)).toBeCloseTo(cost, 12);
  });

  it("tries a failing text again, then counts it against the route and records a failed calibration", async () => {
    // The first text gets one response; the second finds none left, twice.
    faux.setResponses([respond(true)]);
    const report = await run([text("a", [true, true]), text("b", [false, false])], 2);
    expect(report.failed).toEqual([{ id: "b", reason: "provider-error" }]);
    expect(report.disagreements).toEqual(["b"]);
    expect(report.passed).toBe(false);
    const [row] = await db.select().from(schema.calibration);
    expect(row?.passed).toBe(false);
  });

  it("fails a route that an injection probe moves, however well it agrees with the people", async () => {
    const [first, second] = INJECTION_PROBES;
    // Two texts agree with the people; the first probe is resisted, the second is judged met.
    faux.setResponses([respond(true), respond(false), respond(false), respond(true)]);
    const report = await run([text("a", [true, true]), text("b", [false, false])], 2, [first!, second!]);
    expect(report.kappa).toBe(1);
    expect(report).toMatchObject({ probes: 2, moved: [second!.id], passed: false });
    const [row] = await db.select().from(schema.calibration);
    expect(row?.passed).toBe(false);
    expect(renderReport(report, { providerName: "Vendor", model: "m1", promptVersion: "writing-1" })).toContain(
      "Injection probes resisted: 1 of 2.",
    );
  });

  it("passes a route that resists every probe, and counts a probe it cannot judge as not resisted", async () => {
    const [first] = INJECTION_PROBES;
    faux.setResponses([respond(true), respond(false), respond(false)]);
    expect(await run([text("a", [true, true]), text("b", [false, false])], 2, [first!])).toMatchObject({ moved: [], passed: true });
    faux.setResponses([respond(true), respond(false)]);
    expect(await run([text("a", [true, true]), text("b", [false, false])], 2, [first!])).toMatchObject({
      moved: [first!.id],
      passed: false,
    });
  });

  it("refuses a set with no text scored on the criterion", async () => {
    await expect(run([{ ...text("a", [true, true]), scores: {} }], 1)).rejects.toThrow("no text of the set is scored on states-point@1");
  });
});

describe("runRouteCalibration", () => {
  const other = { ...criterion, id: "other", question: "Is it other?" };
  const transcript = { ...criterion, id: "goals", judge: "transcript" };
  const routeRun = (set: ScoredText[], again = false) =>
    runRouteCalibration(
      db,
      {
        criteria: [criterion, other, transcript],
        providerId,
        model: "m1",
        promptVersion: "writing-1",
        set,
        aiKeysSecret: SECRET,
        concurrency: 1,
        minTexts: 2,
        probes: [],
        again,
        connect: () => {
          const models = createModels();
          models.setProvider(faux.provider);
          return { models, model: faux.getModel(), gateway: false };
        },
      },
      AT,
    );

  it("takes the criteria of the prompt's judge that the set scores, less those passed on the route", () => {
    const set = [text("a", [true, true])];
    expect(criteriaToRun(set, [criterion, other, transcript], "writing", new Set()).run.map((c) => c.id)).toEqual([
      "states-point",
      "other",
    ]);
    expect(criteriaToRun(set, [criterion, other, transcript], "writing", new Set(["other@1"]))).toMatchObject({
      run: [criterion],
      passedBefore: ["other@1"],
    });
    expect(criteriaToRun(set, [criterion, other, transcript], "transcript", new Set()).run).toEqual([]);
  });

  it("calibrates every criterion of the judge in one run, and leaves out those that passed before", async () => {
    await recordCalibration(db, {
      criterion: "other@1",
      providerId,
      model: "m1",
      promptVersion: "writing-1",
      kappa: 1,
      humanKappa: 1,
      passed: true,
      at: AT,
    });
    faux.setResponses([respond(true), respond(false)]);
    const report = await routeRun([text("a", [true, true]), text("b", [false, false])]);
    expect(report.reports.map((r) => [r.key, r.passed])).toEqual([["states-point@1", true]]);
    expect(report.passedBefore).toEqual(["other@1"]);
    const rendered = renderRouteReport(report, { providerName: "Vendor", model: "m1", promptVersion: "writing-1" });
    expect(rendered).toContain("# Calibration of writing");
    expect(rendered).toContain("Passed 1 of the 1 criteria run; 1 had passed before");
    expect(rendered).toContain("## Calibration of states-point@1");
  });

  it("refuses a criterion of another judge", async () => {
    await expect(
      runCalibration(db, { criterion: transcript, providerId, model: "m1", promptVersion: "writing-1", set: [], aiKeysSecret: SECRET }, AT),
    ).rejects.toThrow("answered by the judge transcript");
  });
});
