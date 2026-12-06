import { createRng } from "@ga/content";
import { describe, expect, it } from "vitest";

import { recordingName, syllableSsml, voice, wantedRecordings } from "./audio.ts";
import { askChineseRecordings, chinese } from "./index.ts";
import { recordings } from "./recordings.ts";

describe("listening", () => {
  it("plays only recordings that are made, since a problem cannot be answered without them", () => {
    const made = new Set(recordings.map((file) => file.replace(/\.mp3$/u, "")));
    const missing = new Set<string>();
    let played = 0;
    for (const topic of chinese.topics)
      topic.knowledgePoints.forEach((kp) => {
        for (let seed = 0; seed < 200; seed++)
          for (const path of kp.generate(createRng(seed)).listen ?? []) {
            played++;
            if (!made.has(path.slice("audio/chinese/".length))) missing.add(path);
          }
      });
    expect(played).toBeGreaterThan(0);
    expect([...missing]).toEqual([]);
  }, 180_000);

  it("lists each recording the content asks for as it is now, so none is stale", () => {
    // tools/audio samples the problems read aloud to children before it lists what it made, and so does this check.
    askChineseRecordings();
    // The items kept by heart ask for the recordings their cards play as they are built.
    chinese.items?.();
    expect(recordings.filter((file) => !wantedRecordings().has(file))).toEqual([]);
  }, 60_000);

  it("says a syllable by its SAPI phonemes, with ü as v, carried by a character", () => {
    const ssml = syllableSsml("女", "nü", 3);
    expect(ssml).toContain(`<voice name="${voice.name}"><prosody rate="${voice.rate}"><phoneme alphabet="sapi" ph="nv 3">女</phoneme>`);
    expect(recordingName(ssml)).toMatch(/^[0-9a-f]{16}$/u);
  });

  it("writes üe as ue, as Azure does after j, q and x", () => {
    expect(syllableSsml("略", "lüe", 4)).toContain('ph="lue 4"');
  });
});
