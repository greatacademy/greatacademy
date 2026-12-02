import { heardResponse, MAX_HEARD_CHARS } from "@ga/content";
import { describe, expect, it } from "vitest";

import {
  azureSpeech,
  heardFromAzure,
  heardFromTranscription,
  readWav,
  SpeechFailed,
  speechProtocol,
  TRANSCRIPTION_VERSION,
  WavRejected,
  writeWav,
} from "./speech.ts";

const second = new Uint8Array(32_000);

describe("readWav", () => {
  it("takes 16 kHz mono 16-bit PCM and measures it", () => {
    expect(readWav(writeWav(second), 5).seconds).toBe(1);
  });

  it("rejects what is too long, too short or not a WAV", () => {
    expect(() => readWav(writeWav(new Uint8Array(32_000 * 7)), 5)).toThrow(WavRejected);
    expect(() => readWav(writeWav(new Uint8Array(100)), 5)).toThrow(/too-short/);
    expect(() => readWav(new Uint8Array(100), 5)).toThrow(/not-wav/);
    const stereo = writeWav(second);
    new DataView(stereo.buffer).setUint16(22, 2, true);
    expect(() => readWav(stereo, 5)).toThrow(/bad-format/);
  });
});

describe("Azure", () => {
  it("is told by its host", () => {
    expect(speechProtocol("https://eastus.api.cognitive.microsoft.com")).toBe("azure");
    expect(speechProtocol("https://westeurope.stt.speech.microsoft.com")).toBe("azure");
    expect(speechProtocol("https://api.openai.com/v1")).toBeUndefined();
  });

  it("reads the detailed answer with its pronunciation scores", () => {
    const heard = heardFromAzure(
      {
        RecognitionStatus: "Success",
        Duration: 9_000_000,
        NBest: [
          {
            Confidence: 0.93,
            Display: "Sheep.",
            PronunciationAssessment: { AccuracyScore: 72, FluencyScore: 90, CompletenessScore: 100 },
            Words: [{ Word: "sheep", PronunciationAssessment: { AccuracyScore: 72, ErrorType: "None" } }],
          },
        ],
      },
      1,
    );
    expect(heard).toEqual({
      text: "Sheep.",
      confidence: 0.93,
      seconds: 0.9,
      accuracy: 72,
      fluency: 90,
      completeness: 100,
      words: [{ word: "sheep", accuracy: 72 }],
    });
    expect(heardFromAzure({ RecognitionStatus: "NoMatch" }, 2)).toEqual({ text: "", confidence: 0, seconds: 2 });
  });

  it("keeps the sounds of a word heard less than certainly, with the sound heard most likely", () => {
    const sound = (Phoneme: string, best: [string, number][]) => ({
      Phoneme,
      PronunciationAssessment: { NBestPhonemes: best.map(([p, Score]) => ({ Phoneme: p, Score })) },
    });
    const heard = heardFromAzure(
      {
        RecognitionStatus: "Success",
        NBest: [
          {
            Confidence: 0.9,
            Display: "Ship.",
            Words: [
              {
                Word: "ship",
                AccuracyScore: 62,
                Phonemes: [
                  sound("ʃ", [
                    ["ʃ", 100],
                    ["tʃ", 84],
                  ]),
                  sound("ɪ", [
                    ["i", 100],
                    ["eɪ", 2],
                    ["ɪ", 1],
                  ]),
                  sound("p", [
                    ["p", 100],
                    ["i", 65],
                  ]),
                  sound("x", [["p", 100]]),
                ],
              },
            ],
          },
        ],
      },
      1,
    );
    expect(heard.words).toEqual([
      {
        word: "ship",
        accuracy: 62,
        sounds: [
          { sound: "x", score: 0, heard: "p" },
          { sound: "ɪ", score: 1, heard: "i" },
        ],
      },
    ]);
  });

  it("keeps what was heard in a long text read with every sound unsure within what a spoken answer takes", () => {
    const unsure = (p: string) => ({
      Phoneme: p,
      NBestPhonemes: [
        { Phoneme: "ə", Score: 100 },
        { Phoneme: p, Score: 40 },
      ],
    });
    const word = {
      Word: "understanding",
      AccuracyScore: 40,
      Phonemes: ["ʌ", "n", "d", "ɚ", "s", "t", "æ", "n", "d", "ɪ", "ŋ"].map(unsure),
    };
    const display = Array.from({ length: 45 }, () => "understanding").join(" ");
    const heard = heardFromAzure(
      {
        RecognitionStatus: "Success",
        NBest: [{ Confidence: 0.9, Display: display, Lexical: display, AccuracyScore: 40, Words: Array(45).fill(word) }],
      },
      30,
    );
    expect(heard.words?.every((w) => w.sounds?.length === 2)).toBe(true);
    expect(heardResponse(heard).length).toBeLessThan(MAX_HEARD_CHARS);
  });

  it("sends the reference for assessment, and keeps only a reason when it fails", async () => {
    let sent: Request | undefined;
    const ok = azureSpeech({ baseUrl: "https://eastus.api.cognitive.microsoft.com", apiKey: "k" }, async (url, init) => {
      sent = new Request(url, init);
      return Response.json({ RecognitionStatus: "Success", NBest: [{ Confidence: 0.8, Display: "Hi." }] });
    });
    const heard = await ok.hear({ wav: writeWav(second), language: "en-US", seconds: 1, reference: "Hi." });
    expect(heard.text).toBe("Hi.");
    expect(sent?.url).toContain("eastus.stt.speech.microsoft.com");
    expect(sent?.url).toContain("language=en-US");
    // atob gives bytes as Latin-1; IPA in the header would need decoding, but the request carries none.
    expect(JSON.parse(atob(sent!.headers.get("Pronunciation-Assessment")!))).toMatchObject({
      ReferenceText: "Hi.",
      Granularity: "Phoneme",
      PhonemeAlphabet: "IPA",
      NBestPhonemeCount: 5,
    });
    await ok.hear({ wav: writeWav(second), language: "en-GB", seconds: 1, reference: "Hi." });
    expect(JSON.parse(atob(sent!.headers.get("Pronunciation-Assessment")!))).toMatchObject({ Granularity: "Word" });
    expect(JSON.parse(atob(sent!.headers.get("Pronunciation-Assessment")!)).NBestPhonemeCount).toBeUndefined();
    const down = azureSpeech(
      { baseUrl: "https://eastus.api.cognitive.microsoft.com", apiKey: "k" },
      async () => new Response("secret", { status: 401 }),
    );
    await expect(down.hear({ wav: writeWav(second), language: "en-US", seconds: 1 })).rejects.toEqual(new SpeechFailed("status-401"));
  });

  it("hears with a phrase list through fast transcription, weighing each phrase's confidence by its length", async () => {
    let sent: Request | undefined;
    const azure = azureSpeech({ baseUrl: "https://eastus.api.cognitive.microsoft.com", apiKey: "k" }, async (url, init) => {
      sent = new Request(url, init);
      return Response.json({
        durationMilliseconds: 2000,
        combinedPhrases: [{ text: "Tomas opened it. He smiled." }],
        phrases: [
          { text: "Tomas opened it.", durationMilliseconds: 1500, confidence: 0.9 },
          { text: "He smiled.", durationMilliseconds: 500, confidence: 0.5 },
        ],
      });
    });
    const heard = await azure.hear({ wav: writeWav(second), language: "en-US", seconds: 3, phrases: ["Tomas"] });
    expect(heard).toEqual({ text: "Tomas opened it. He smiled.", confidence: 0.8, seconds: 2 });
    expect(sent?.url).toBe(
      `https://eastus.api.cognitive.microsoft.com/speechtotext/transcriptions:transcribe?api-version=${TRANSCRIPTION_VERSION}`,
    );
    const form = await sent!.formData();
    expect(JSON.parse(form.get("definition") as string)).toEqual({ locales: ["en-US"], phraseList: { phrases: ["Tomas"] } });
    expect(form.get("audio")).toBeInstanceOf(Blob);
    expect(heardFromTranscription({ phrases: [] }, 1)).toEqual({ text: "", confidence: 0, seconds: 1 });
  });

  it("hears a whole talk through fast transcription, every sentence of it, without a phrase list", async () => {
    let sent: Request | undefined;
    const azure = azureSpeech({ baseUrl: "https://eastus.api.cognitive.microsoft.com", apiKey: "k" }, async (url, init) => {
      sent = new Request(url, init);
      return Response.json({
        combinedPhrases: [{ text: "My report is about owls. They hunt at night." }],
        phrases: [
          { text: "My report is about owls.", durationMilliseconds: 2000, confidence: 0.9 },
          { text: "They hunt at night.", durationMilliseconds: 2000, confidence: 0.9 },
        ],
      });
    });
    const heard = await azure.hear({ wav: writeWav(second), language: "en-US", seconds: 70, whole: true });
    expect(heard.text).toBe("My report is about owls. They hunt at night.");
    expect(sent?.url).toContain("transcriptions:transcribe");
    expect(JSON.parse((await sent!.formData()).get("definition") as string)).toEqual({ locales: ["en-US"] });
  });
});
