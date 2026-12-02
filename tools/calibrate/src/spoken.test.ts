import { createModels, fauxAssistantMessage, fauxProvider, fauxToolCall, type JsonObject } from "@earendil-works/pi-ai";
import { encryptSecret } from "@ga/api";
import { calibrationPassed, createProvider, type Db, schema, setPrice } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { fakeSpeech, type HearRequest, writeWav } from "@ga/judge";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { GoldText } from "./gold.ts";
import { addNoise, parseSpokenSet, renderSpokenReport, runSpokenCalibration, type SpokenClip, sampleTalks } from "./spoken.ts";

const SECRET = "test-secret-for-keys-0123456789";
const AT = new Date(Date.UTC(2026, 11, 1));
const A = { id: "a", version: "1", question: "Does the talk praise the park?", quoteWhenMet: false, judge: "talk" };
const W = { id: "w", version: "1", question: "Is it written well?", quoteWhenMet: false, judge: "writing" };

/** talk is a gold talk planned on A: met when it says lovely, which the faux judge looks for. */
const talk = (topic: string, i: number, met: boolean, extra: Partial<GoldText> = {}): GoldText => ({
  id: `${topic}-${String(i).padStart(2, "0")}`,
  task: { prompt: "Talk about a park.", modelAnswer: "The park has a pond." },
  text: met ? "The park is lovely and green." : "The park has a pond and trees.",
  intended: { "a@1": met },
  blind: { "a@1": met },
  blindBy: "blind",
  ...extra,
});

describe("spoken sets", () => {
  it("read clips and refuse bad lines", () => {
    const line = JSON.stringify({ id: "t-01--v0", text: "t-01", audio: "t-01--v0.wav", voice: "en-US-AvaNeural" });
    expect(parseSpokenSet(`${line}\n`)).toEqual([{ id: "t-01--v0", text: "t-01", audio: "t-01--v0.wav", voice: "en-US-AvaNeural" }]);
    expect(() => parseSpokenSet(`${line}\n${line}`)).toThrow(/line 2: id t-01--v0 repeats/);
    expect(() => parseSpokenSet(JSON.stringify({ id: "b", text: "t", audio: "b.wav" }))).toThrow(/no voice/);
  });

  it("sample every topic in turn", () => {
    const set = [...[1, 2, 3].map((i) => talk("one", i, true)), ...[1, 2].map((i) => talk("two", i, true)), talk("three", 1, true)];
    expect(sampleTalks(set, 4).map((t) => t.id)).toEqual(["one-01", "two-01", "three-01", "one-02"]);
    expect(sampleTalks(set, 10)).toHaveLength(6);
  });

  it("mix noise at the ratio asked, the same for the same seed", () => {
    const tone = Int16Array.from({ length: 16_000 }, (_, i) => Math.round(8000 * Math.sin(i / 5)));
    const noisy = addNoise(tone, 20, 7);
    expect(addNoise(tone, 20, 7)).toEqual(noisy);
    expect(addNoise(tone, 20, 8)).not.toEqual(noisy);
    let signal = 0;
    let noise = 0;
    for (const [i, x] of tone.entries()) {
      signal += x * x;
      noise += (noisy[i]! - x) ** 2;
    }
    expect(10 * Math.log10(signal / noise)).toBeCloseTo(20, 0);
  });
});

describe("runSpokenCalibration", () => {
  let db: Db & { close(): Promise<void> };
  let speechId: string;
  let judgeId: string;
  let faux: ReturnType<typeof fauxProvider>;

  beforeEach(async () => {
    db = await createTestDb();
    const provider = async (name: string, api: string) =>
      createProvider(db, { name, api, keyCipher: await encryptSecret(SECRET, "key"), enabled: true, createdAt: AT, updatedAt: AT });
    speechId = await provider("Speech", "");
    judgeId = await provider("Vendor", "openai-completions");
    await setPrice(db, { providerId: speechId, model: "default", inputPerMillion: 277.78, outputPerMillion: 0, updatedAt: AT });
    faux = fauxProvider();
    // The faux judge finds A met in a text that says lovely.
    faux.setResponses(
      Array.from({ length: 200 }, () => (context: unknown) => {
        const met = /lovely/.test(JSON.stringify(context));
        return fauxAssistantMessage(
          [fauxToolCall("respond", { criteria: [{ id: "a", met, quotation: "", note: "Heard." }], feedback: [] } as JsonObject)],
          { stopReason: "toolUse" },
        );
      }),
    );
  });
  afterEach(() => db.close());

  const set = Array.from({ length: 20 }, (_, i) => talk("park", i + 1, i % 2 === 0));
  const clips: SpokenClip[] = set.map((t, i) => ({ id: `${t.id}--v0`, text: t.id, audio: `${i}.wav`, voice: "en-US-AvaNeural" }));
  const run = (hear: (request: HearRequest, said: string) => string, extra: { minLabels?: number; set?: GoldText[] } = {}) => {
    const texts = new Map((extra.set ?? set).map((t) => [t.id, t.text]));
    const asked: HearRequest[] = [];
    const saying = new Map(clips.map((c) => [c.audio, texts.get(c.text)!]));
    let current = "";
    return {
      asked,
      report: runSpokenCalibration(
        db,
        {
          speech: { providerId: speechId, model: "default", language: "en-US" },
          judge: { providerId: judgeId, model: "m1", promptVersion: "talk-1" },
          clips,
          set: extra.set ?? set,
          criteria: [A, W],
          aiKeysSecret: SECRET,
          read: (path) => {
            current = saying.get(path)!;
            return writeWav(new Uint8Array(32_000 * 3));
          },
          concurrency: 1,
          minLabels: extra.minLabels ?? 20,
          hear: () =>
            fakeSpeech((request) => {
              asked.push(request);
              return { text: hear(request, current), confidence: 0.9, seconds: request.seconds };
            }),
          connect: () => {
            const models = createModels();
            models.setProvider(faux.provider);
            return { models, model: faux.getModel(), gateway: false };
          },
          wait: async () => {},
        },
        AT,
      ),
    };
  };

  it("passes a route whose verdicts on what was heard match those on what was written, and records it", async () => {
    const { asked, report } = run((_, said) => said.toLowerCase().replace(/[.,]/g, ""));
    const r = await report;
    expect(r).toMatchObject({ judge: "talk", clips: 20, labels: 20, same: 20, passed: true, changed: [], failed: [] });
    expect(r.wordErrorRate).toBe(0);
    expect(asked[0]).toMatchObject({ language: "en-US", seconds: 3, whole: true });
    expect(await calibrationPassed(db, { criterion: "spoken:talk", providerId: judgeId, model: "m1", promptVersion: "talk-1" })).toBe(true);
    const calls = await db.select().from(schema.aiCall);
    expect(calls.filter((c) => c.providerId === speechId)).toHaveLength(20);
    expect(calls.filter((c) => c.providerId === judgeId)).toHaveLength(40);
    expect(calls.every((c) => c.use === "calibration" && c.learnerId === null)).toBe(true);
    expect(
      renderSpokenReport(r, {
        speechName: "Speech",
        speechModel: "default",
        judgeName: "Vendor",
        judgeModel: "m1",
        promptVersion: "talk-1",
      }),
    ).toMatch(/Same verdict as written on 20 of 20 labels in 20 clips: 100.0% against 95.0%. Passed./);
  });

  it("fails a route when the recognizer moves verdicts", async () => {
    // A word misheard in two talks takes away what made them meet the criterion.
    let misheard = 0;
    const { report } = run((_, said) => (said.includes("lovely") && misheard++ < 2 ? said.replace("lovely", "lonely") : said));
    const r = await report;
    expect(r.same).toBe(18);
    expect(r.passed).toBe(false);
    expect(r.changed.map((c) => c.keys)).toEqual([["a@1"], ["a@1"]]);
    expect(r.wordErrorRate).toBeGreaterThan(0);
    expect(await calibrationPassed(db, { criterion: "spoken:talk", providerId: judgeId, model: "m1", promptVersion: "talk-1" })).toBe(
      false,
    );
  });

  it("leaves out a criterion settled as ambiguous, and fails short of the labels it needs", async () => {
    const ambiguous = set.map((t, i) => (i < 5 ? { ...t, blind: { "a@1": !t.intended["a@1"] }, settled: { "a@1": null } } : t));
    const r = await run((_, said) => said, { set: ambiguous, minLabels: 16 }).report;
    expect(r).toMatchObject({ labels: 15, same: 15, passed: false });
  });
});
