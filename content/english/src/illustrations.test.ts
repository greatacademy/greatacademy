/// <reference types="node" />

import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { illustrations } from "./illustrations.ts";
import { english } from "./index.ts";
import { englishItems } from "./items.ts";
import { CARD_WORD_BATCHES, PICTURE_BATCHES, pictureBatches, wantedPictures, withListPictures } from "./pictures.ts";
import { finishedBatches } from "./pictures-data.ts";

const wanted = wantedPictures(english.topics, english.courses, english.reading ?? [], english.conversations ?? [], englishItems());

const folder = new URL("../illustrations/", import.meta.url);

describe("illustrations", () => {
  it("lists every illustration whose two web files exist, and no other", () => {
    const files = readdirSync(folder).filter((f) => f.endsWith(".webp"));
    const full = files.filter((f) => !f.endsWith(".thumb.webp")).map((f) => f.replace(/\.webp$/u, ""));
    const thumbs = files.filter((f) => f.endsWith(".thumb.webp")).map((f) => f.replace(/\.thumb\.webp$/u, ""));
    const pictures = full.filter((n) => n !== "characters");
    expect([...pictures].sort()).toEqual([...illustrations].sort());
    // A cover or a scene is also shown small in lists, from its thumbnail; a word's picture is small already.
    expect([...thumbs].sort()).toEqual(full.filter((n) => !n.startsWith("word-")).sort());
  });

  it("matches each cover and scene to a reading unit or a conversation, and each picture to what the content shows", () => {
    const used = [
      ...(english.reading ?? []).flatMap((u) => (u.illustration ? [u.illustration] : [])),
      ...(english.conversations ?? []).flatMap((c) => (c.illustration ? [c.illustration] : [])),
    ];
    expect(new Set(used)).toEqual(new Set(illustrations.filter((n) => !n.startsWith("word-"))));
    const names = new Set(wanted.map((p) => p.name));
    expect(illustrations.filter((n) => !names.has(n))).toEqual([]);
  });

  it("wants each picture once, in batches", () => {
    expect(new Set(wanted.map((p) => p.name)).size).toBe(wanted.length);
    expect(wanted.every((p) => p.batch >= 0 && p.batch < pictureBatches)).toBe(true);
  });

  it("puts every course in a batch, and every course that teaches words in a batch of its words", () => {
    const ids = english.courses.map((c) => c.id);
    expect(ids.filter((id) => !PICTURE_BATCHES.flat().includes(id))).toEqual([]);
    const lists = [
      "english-phonics",
      "english-kindergarten",
      "english-grade-1",
      "english-grade-2",
      "english-grade-3",
      "english-pre-a1",
      "english-a1",
    ];
    expect(ids.filter((id) => !lists.includes(id) && !CARD_WORD_BATCHES.flat().includes(id))).toEqual([]);
  });

  it("has every picture of a finished batch", () => {
    const drawn = new Set(illustrations);
    expect(wanted.filter((p) => p.batch < finishedBatches && !drawn.has(p.name)).map((p) => p.name)).toEqual([]);
  });

  it("shows a word's picture at the end of its line in a list once it exists", () => {
    const shown = withListPictures(english.topics, english.courses, ["word-apple"]);
    const lines = shown.flatMap((t) => [t.intro?.en ?? "", ...t.knowledgePoints.map((kp) => kp.explanation.en)]);
    const apple = lines
      .join("\n")
      .split("\n")
      .filter((l) => l.startsWith("- **apple**"));
    expect(apple.length).toBeGreaterThan(0);
    expect(
      apple.every((l) =>
        l.endsWith('<img class="picture word" src="/illustrations/english/word-apple.webp" alt="" loading="lazy" decoding="async">'),
      ),
    ).toBe(true);
  });
});
