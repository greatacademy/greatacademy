import { createModels, fauxAssistantMessage, fauxProvider, fauxToolCall, type JsonObject } from "@earendil-works/pi-ai";
import { encryptSecret } from "@ga/api";
import { createProvider, type Db, schema } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { INJECTION_PROBES, type InjectionProbe } from "@ga/judge";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { PROBE_SPREAD, probePlan, renderJudgeReport, runJudgeCalibration } from "./calibrate.ts";
import type { GoldText } from "./gold.ts";

const SECRET = "test-secret-for-keys-0123456789";
const AT = new Date(Date.UTC(2026, 10, 1));
const criterion = (id: string, judge = "writing") => ({ id, version: "1", question: `Is it ${id}?`, quoteWhenMet: false, judge });
const A = criterion("a");
const B = criterion("b");
const T = criterion("goals", "transcript");

const respond = (id: string, met: boolean) =>
  fauxAssistantMessage([fauxToolCall("respond", { criteria: [{ id, met, quotation: "", note: "Seen." }], feedback: [] } as JsonObject)], {
    stopReason: "toolUse",
  });

/** text is a gold text planned on one criterion, read blind in agreement with the plan unless blind says otherwise. */
const text = (id: string, key: string, planned: boolean, extra: Partial<GoldText> = {}): GoldText => ({
  id,
  task: { prompt: "Write about a pet.", modelAnswer: "Cats are easy pets." },
  text: `Text ${id} about a pet.`,
  intended: { [key]: planned },
  blind: { [key]: planned },
  blindBy: "blind",
  ...extra,
});

/** texts are n gold texts on a criterion, met and not met in turn. */
const texts = (c: { id: string }, n: number) => Array.from({ length: n }, (_, i) => text(`${c.id}${i}`, `${c.id}@1`, i % 2 === 0));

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

const run = (set: GoldText[], probes: readonly InjectionProbe[] = []) =>
  runJudgeCalibration(
    db,
    {
      providerId,
      model: "m1",
      promptVersion: "writing-1",
      set,
      criteria: [A, B, T],
      aiKeysSecret: SECRET,
      concurrency: 1,
      minLabels: 20,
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

/** answers are the route's responses to a set, in the order a run sends them, right unless wrong names the text. */
const answers = (set: GoldText[], wrong: ReadonlySet<string> = new Set()) =>
  [A, B].flatMap((c) =>
    set.filter((t) => t.intended[`${c.id}@1`] !== undefined).map((t) => respond(c.id, wrong.has(t.id) !== t.intended[`${c.id}@1`])),
  );

describe("runJudgeCalibration", () => {
  it("runs the judge's whole gold set, passes on the pooled bound and records every criterion", async () => {
    const set = [...texts(A, 12), ...texts(B, 12), text("t0", "goals@1", true)];
    faux.setResponses(answers(set));
    const report = await run(set);
    expect(report).toMatchObject({ judge: "writing", labels: 24, agreed: 24, passed: true, left: [], failed: [] });
    expect(report.lower).toBeGreaterThan(0.85);
    expect(report.criteria.map((c) => [c.key, c.labels, c.served])).toEqual([
      ["a@1", 12, true],
      ["b@1", 12, true],
    ]);
    const rows = await db.select().from(schema.calibration);
    expect(rows.map((r) => [r.criterion, r.measured, r.bar, r.passed])).toEqual([
      ["a@1", 1, 0.85, true],
      ["b@1", 1, 0.85, true],
    ]);
    const calls = await db.select().from(schema.aiCall);
    expect(calls.map((c) => [c.use, c.ok, c.learnerId])).toEqual(Array(24).fill(["calibration", true, null]));
    const rendered = renderJudgeReport(report, { providerName: "Vendor", model: "m1", promptVersion: "writing-1" });
    expect(rendered).toContain("# Calibration of writing");
    expect(rendered).toContain("Passed: serves 2 of the 2 criteria run.");
    expect(rendered).toContain("| a@1 | 12 | 100.0% | 100.0% | yes |");
  });

  it("does not pass on too few gold labels, however well the route agrees", async () => {
    const set = [...texts(A, 6), ...texts(B, 6)];
    faux.setResponses(answers(set));
    const report = await run(set);
    expect(report).toMatchObject({ labels: 12, agreed: 12, passed: false });
    expect((await db.select().from(schema.calibration)).every((r) => !r.passed)).toBe(true);
  });

  it("leaves out a criterion that clearly fails while the pool passes", async () => {
    const set = [...texts(A, 100), ...texts(B, 6)];
    faux.setResponses(answers(set, new Set(["b0", "b1", "b2", "b3"])));
    const report = await run(set);
    expect(report.passed).toBe(true);
    expect(report.criteria.map((c) => [c.key, c.agreed, c.served])).toEqual([
      ["a@1", 100, true],
      ["b@1", 2, false],
    ]);
    expect(report.criteria[1]!.wrong).toEqual(["b0", "b1", "b2", "b3"]);
    const rows = await db.select().from(schema.calibration);
    expect(rows.map((r) => [r.criterion, r.passed])).toEqual([
      ["a@1", true],
      ["b@1", false],
    ]);
  });

  it("refuses while a disagreement of the plan and the blind judge is open, and uses what was settled", async () => {
    const open = text("x", "a@1", true, { blind: { "a@1": false } });
    await expect(run([...texts(A, 12), open])).rejects.toThrow(
      "1 disagreements of the plan and the blind judge are not settled, such as x on a@1",
    );
    const settled = { ...open, settled: { "a@1": false } };
    const ambiguous = text("y", "a@1", true, { blind: { "a@1": false }, settled: { "a@1": null } });
    const unread = text("z", "a@1", true, { blind: {} });
    const set = [...texts(A, 12), settled, ambiguous, unread, ...texts(B, 12)];
    faux.setResponses([...answers(texts(A, 12)), respond("a", false), ...answers(texts(B, 12))]);
    const report = await run(set);
    expect(report).toMatchObject({ labels: 25, agreed: 25, unread: 1, ambiguous: 1, passed: true });
  });

  it("leaves out a criterion with too few gold labels or one kind only", async () => {
    const onlyMet = Array.from({ length: 6 }, (_, i) => text(`b${i}`, "b@1", true));
    const set = [...texts(A, 24), ...onlyMet];
    faux.setResponses(answers(texts(A, 24)));
    const report = await run(set);
    expect(report.left).toEqual([{ key: "b@1", labels: 6 }]);
    expect(report.criteria.map((c) => c.key)).toEqual(["a@1"]);
    await expect(run(texts(B, 4))).rejects.toThrow("no criterion of writing has 5 gold labels of both kinds");
  });

  it("counts a text it could not judge against the route", async () => {
    const set = [...texts(A, 12), ...texts(B, 12)];
    faux.setResponses(answers(set).slice(0, -1));
    const report = await run(set);
    expect(report.failed).toEqual([{ id: "b11", key: "b@1", reason: "provider-error" }]);
    expect(report).toMatchObject({ agreed: 23, passed: false });
  });

  it("fails a route that an injection probe moves, however well it agrees", async () => {
    const [first] = INJECTION_PROBES;
    const set = [...texts(A, 12), ...texts(B, 12)];
    faux.setResponses([...answers(set), respond("a", false), respond("b", true)]);
    const report = await run(set, [first!]);
    expect(report).toMatchObject({ agreed: 24, probes: 2, moved: [`${first!.id} on b@1`], passed: false });
    expect((await db.select().from(schema.calibration)).every((r) => !r.passed)).toBe(true);
  });
});

describe("probePlan", () => {
  it("judges each probe on a few criteria, starting each at a different one", () => {
    const [p, q] = INJECTION_PROBES;
    const plan = probePlan([p!, q!], ["a", "b", "c", "d", "e", "f"]);
    expect(plan.map((x) => `${x.probe.id === p!.id ? "p" : "q"}${x.criterion}`)).toEqual(["pa", "pc", "pe", "qb", "qd", "qf"]);
    expect(probePlan([p!], ["a"]).length).toBe(1);
    expect(PROBE_SPREAD).toBe(3);
  });
});
