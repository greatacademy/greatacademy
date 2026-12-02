import { encryptSecret } from "@ga/api";
import { referencePhrases } from "@ga/content";
import { calibrationPassed, createProvider, type Db, schema, setPrice } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { fakeSpeech, writeWav } from "@ga/judge";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { parseSpeechSet, renderSpeechReport, runSpeechCalibration, type SpeechClip, wordErrors } from "./speech.ts";

const SECRET = "test-secret-for-keys-0123456789";
const AT = new Date(Date.UTC(2026, 10, 1));
const second = writeWav(new Uint8Array(32_000));

let db: Db & { close(): Promise<void> };
let providerId: string;

beforeEach(async () => {
  db = await createTestDb();
  providerId = await createProvider(db, {
    name: "Speech",
    api: "",
    baseUrl: "https://eastus.api.cognitive.microsoft.com",
    keyCipher: await encryptSecret(SECRET, "key"),
    enabled: true,
    createdAt: AT,
    updatedAt: AT,
  });
  await setPrice(db, { providerId, model: "default", inputPerMillion: 277.78, outputPerMillion: 0, updatedAt: AT });
});
afterEach(() => db.close());

const clip = (i: number, extra: Partial<SpeechClip> = {}): SpeechClip => ({
  id: `c${i}`,
  audio: `${i}.wav`,
  said: "She go to school every day.",
  reference: "She goes to school every day.",
  source: "synthetic",
  ...extra,
});

describe("speech sets", () => {
  it("read clips and refuse bad lines", () => {
    const line = JSON.stringify({ id: "a", audio: "a.wav", said: "I has a cat.", source: "person", ratings: [true, false] });
    expect(parseSpeechSet(`${line}\n`)).toEqual([
      { id: "a", audio: "a.wav", said: "I has a cat.", source: "person", ratings: [true, false] },
    ]);
    expect(() => parseSpeechSet(`${line}\n${line}`)).toThrow(/line 2: id a repeats/);
    expect(() => parseSpeechSet(JSON.stringify({ id: "b", audio: "b.wav", said: "Hi." }))).toThrow(/source/);
  });

  it("count word errors as edits", () => {
    expect(wordErrors(["she", "go", "home"], ["she", "goes", "home"])).toBe(1);
    expect(wordErrors(["a", "b"], ["a", "b", "c"])).toBe(1);
    expect(wordErrors(["a", "b"], [])).toBe(2);
  });
});

describe("runSpeechCalibration", () => {
  // text is what the fake hears in a clip, alone or, guided, with the sentence meant as phrases, as reading hears it.
  const stt = (clips: SpeechClip[], text: (said: string, guided: boolean) => string) =>
    runSpeechCalibration(
      db,
      {
        use: "stt",
        language: "en-US",
        providerId,
        model: "default",
        clips,
        aiKeysSecret: SECRET,
        read: (path) => {
          expect(path).toMatch(/\.wav$/);
          return second;
        },
        minClips: 10,
        concurrency: 1,
        hear: (config) => {
          expect(config.apiKey).toBe("key");
          // Each clip is heard alone, then with phrases.
          let i = 0;
          let last = clips[0]!;
          return fakeSpeech((request) => {
            if (request.phrases === undefined) last = clips[i++]!;
            else expect(request.phrases).toEqual(referencePhrases(last.reference ?? last.said));
            return { text: text(last.said, request.phrases !== undefined), confidence: 0.9, seconds: 1 };
          });
        },
      },
      AT,
    );
  const right = (i: number): SpeechClip => ({
    id: `r${i}`,
    audio: `r${i}.wav`,
    said: "She goes to school every day.",
    source: "synthetic",
  });
  const correct = (said: string) => said.replace(" go ", " goes ");
  const passed = (criterion: string) => calibrationPassed(db, { criterion, providerId, model: "default", promptVersion: "" });

  it("passes speech-to-text that keeps errors on both criteria, and records the calibrations and their calls", async () => {
    const clips = [...Array.from({ length: 10 }, (_, i) => clip(i)), ...Array.from({ length: 10 }, (_, i) => right(i))];
    const reports = await stt(clips, (said) => said);
    expect(reports.map((r) => r.criterion)).toEqual(["stt:en-US", "stt-verbatim:en-US"]);
    expect(reports[0]).toMatchObject({ clips: 20, wordErrorRate: 0, kept: 1, passed: true });
    expect(reports[1]).toMatchObject({ clips: 20, verbatim: 1, kept: 1, accepted: 1, passed: true, corrected: [] });
    expect(await passed("stt:en-US")).toBe(true);
    expect(await passed("stt-verbatim:en-US")).toBe(true);
    const calls = await db.select().from(schema.aiCall);
    expect(calls).toHaveLength(40);
    expect(calls[0]).toMatchObject({ use: "calibration", inputTokens: 1, ok: true });
    expect(renderSpeechReport(reports[1]!, { providerName: "Speech", model: "default" })).toContain("20 clips are synthetic");
  });

  it("passes for repeating and reading, not for answering, speech-to-text that corrects errors heard alone", async () => {
    const clips = [...Array.from({ length: 10 }, (_, i) => clip(i)), ...Array.from({ length: 10 }, (_, i) => right(i))];
    const [plain, verbatim] = await stt(clips, (said, guided) => (guided ? said : correct(said)));
    expect(plain).toMatchObject({ passed: true, wordErrorRate: 0 });
    expect(verbatim!.passed).toBe(false);
    expect(verbatim!.corrected).toHaveLength(10);
    expect(verbatim).toMatchObject({ kept: 0, accepted: 1 });
    expect(verbatim!.wordErrorRate).toBeCloseTo(1 / 12);
    expect(await passed("stt:en-US")).toBe(true);
    expect(await passed("stt-verbatim:en-US")).toBe(false);
  });

  it("fails for repeating and reading speech-to-text whose phrases hide a word read wrong", async () => {
    const clips = [...Array.from({ length: 10 }, (_, i) => clip(i)), ...Array.from({ length: 10 }, (_, i) => right(i))];
    const [plain, verbatim] = await stt(clips, (said, guided) => (guided ? correct(said) : said));
    expect(plain).toMatchObject({ criterion: "stt:en-US", wordErrorRate: 0, kept: 0, passed: false });
    expect(plain!.corrected).toHaveLength(10);
    expect(verbatim!.passed).toBe(true);
    expect(await passed("stt:en-US")).toBe(false);
    expect(renderSpeechReport(plain!, { providerName: "Speech", model: "default" })).toContain(
      "Errors read against the sentence meant and still marked wrong: 0.0%.",
    );
  });

  it("counts an error heard as another error as kept: the answer is still marked wrong", async () => {
    const clips = [...Array.from({ length: 10 }, (_, i) => clip(i)), ...Array.from({ length: 10 }, (_, i) => right(i))];
    const [, verbatim] = await stt(clips, (said) => said.replace(" go ", " went "));
    expect(verbatim).toMatchObject({ verbatim: 0.5, kept: 1, accepted: 1, passed: true, corrected: [] });
    expect(await passed("stt-verbatim:en-US")).toBe(true);
  });

  it("fails speech-to-text that mishears correct sentences", async () => {
    const [plain] = await stt(
      Array.from({ length: 10 }, (_, i) => right(i)),
      () => "She goes to cool every day.",
    );
    expect(plain).toMatchObject({ criterion: "stt:en-US", passed: false });
    expect(plain!.wordErrorRate).toBeCloseTo(1 / 6);
  });

  it("passes pronunciation that passes clips read right and fails those with one sound changed, labeled by how they were made", async () => {
    const clips = Array.from({ length: 20 }, (_, i) =>
      clip(i, { said: "ship", reference: "ship", label: i % 2 === 0, source: "synthetic" }),
    );
    const run = (accuracy: (i: number) => number) => {
      let at = 0;
      return runSpeechCalibration(
        db,
        {
          use: "pronunciation",
          language: "en-US",
          providerId,
          model: "default",
          clips,
          aiKeysSecret: SECRET,
          read: () => second,
          minClips: 20,
          concurrency: 1,
          hear: () => fakeSpeech(() => ({ text: "ship", confidence: 0.9, seconds: 1, accuracy: accuracy(at++) })),
        },
        AT,
      );
    };
    const [good] = await run((i) => (i % 2 === 0 ? 85 : 40));
    expect(good).toMatchObject({ criterion: "pronunciation:en-US", accepted: 1, caught: 1, passed: true });
    expect(renderSpeechReport(good!, { providerName: "Speech", model: "default" })).toContain("One sound changed and failed: 100.0%.");
    // A route that rejects accented speech that was right fails, however many changed sounds it catches.
    const [strict] = await run((i) => (i % 4 === 0 ? 50 : i % 2 === 0 ? 85 : 40));
    expect(strict).toMatchObject({ accepted: 0.5, caught: 1, passed: false });
  });

  it("holds Chinese pronunciation to lenient bars, each group of speakers and lengths apart", async () => {
    // 40 words and 40 sentences, half read right; a person reads right sentences 0, 4, 8, ...
    const clips = Array.from({ length: 80 }, (_, i) => {
      const word = i < 40;
      const text = word ? "买书" : "下午我们去买书";
      return clip(i, { said: text, reference: text, label: i % 2 === 0, source: !word && i % 4 === 0 ? "person" : "synthetic" });
    });
    const run = (accuracy: (i: number) => number) => {
      let at = 0;
      return runSpeechCalibration(
        db,
        {
          use: "pronunciation",
          language: "zh-CN",
          providerId,
          model: "default",
          clips,
          aiKeysSecret: SECRET,
          read: () => second,
          minClips: 80,
          concurrency: 1,
          hear: () =>
            fakeSpeech(() => {
              const i = at++;
              return { text: clips[i]!.said, confidence: 0.9, seconds: 1, accuracy: accuracy(i) };
            }),
        },
        AT,
      );
    };
    // Right readings all pass; a quarter of the changed ones in each length fail.
    const [lenient] = await run((i) => (i % 2 === 0 ? 90 : i % 8 === 1 ? 50 : 85));
    expect(lenient).toMatchObject({ criterion: "pronunciation:zh-CN", accepted: 1, caught: 0.25, passed: true });
    expect(lenient!.groups?.map((g) => g.name)).toEqual([
      "read right, synthetic, word",
      "read right, person, text",
      "read right, synthetic, text",
      "changed, word",
      "changed, text",
    ]);
    expect(renderSpeechReport(lenient!, { providerName: "Speech", model: "default" })).toContain("| changed, text | 20 | 25.0% |");
    // One person's sentence read right and failed is a tenth of that group: the route fails, though the rest pass.
    const [strict] = await run((i) => (i === 40 ? 50 : i % 2 === 0 ? 90 : 50));
    expect(strict).toMatchObject({ accepted: 0.9, caught: 1, passed: false });
  });

  it("compares pronunciation verdicts with people's ratings", async () => {
    const clips = Array.from({ length: 10 }, (_, i) =>
      clip(i, { said: "sheep", reference: "sheep", ratings: i < 5 ? [true, true] : [false, false], source: "person" }),
    );
    const accuracy = new Map(clips.map((c, i) => [c.id, i < 5 ? 90 : 30]));
    let at = 0;
    const r = await runSpeechCalibration(
      db,
      {
        use: "pronunciation",
        language: "en-US",
        providerId,
        model: "default",
        clips,
        aiKeysSecret: SECRET,
        read: () => second,
        minClips: 10,
        concurrency: 1,
        hear: () =>
          fakeSpeech((req) => {
            expect(req.reference).toBe("sheep");
            return { text: "sheep", confidence: 0.9, seconds: 1, accuracy: accuracy.get(`c${at++}`)! };
          }),
      },
      AT,
    );
    expect(r).toHaveLength(1);
    expect(r[0]!.agreement?.kappa).toBe(1);
    expect(r[0]!.passed).toBe(true);
  });
});
