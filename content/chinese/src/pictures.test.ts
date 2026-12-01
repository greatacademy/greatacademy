import { describe, expect, it } from "vitest";

import { sceneStories } from "./hsk/paper-data.ts";
import { illustrations, storyPicture } from "./illustrations.ts";
import { chinese } from "./index.ts";
import { levelOneTopics } from "./level-1/index.ts";
import { isRecited } from "./opening.ts";
import { coverPicture, PICTURE_BATCHES, textPicture, wantedPictures, withCovers, withTopicPictures, wordPicture } from "./pictures.ts";
import { finishedBatches, notDrawn } from "./pictures-data.ts";
import { pictureBank } from "./writing/early-judged.ts";
import { scenePicture, withScenes } from "./writing/scenes.ts";

const reading = chinese.reading ?? [];
const all = wantedPictures(chinese.topics, chinese.courses, reading, new Set());
const wanted = wantedPictures(chinese.topics, chinese.courses, reading);

describe("the pictures that help understanding", () => {
  it("wants one above every recited text, one for every reading unit and one beside each word of the lower lists", () => {
    const texts = all.filter((p) => p.kind === "text").map((p) => p.name);
    expect(new Set(texts)).toEqual(new Set(chinese.topics.filter(isRecited).map((t) => textPicture(t.id))));
    expect(all.filter((p) => p.kind === "cover").length).toBe(reading.length);
    const words = all.filter((p) => p.kind === "word");
    expect(words.length).toBeGreaterThan(5000);
    // A word's picture is wanted once, in the first batch that teaches it, with what the word means.
    expect(new Set(all.map((p) => p.name)).size).toBe(all.length);
    for (const p of words) expect(p.about.startsWith(`${p.word}: `) && p.about.length > p.word!.length + 2, p.name).toBe(true);
    expect(all.find((p) => p.word === "鱼")?.batch).toBe(0);
    expect(all.find((p) => p.word === "鱼")?.about).toMatch(/fish/u);
    const moon = all.find((p) => p.name === textPicture("recite-gu-lang-yue-xing"))?.about ?? "";
    expect(moon).toMatch(/白玉盘/u);
    expect(moon).toMatch(/把它叫作白玉做的盘子/u);
    expect(moon).not.toMatch(/写成/u);
  });

  it("wants a scene for each task of writing about a picture, in the first batch, and the task shows it once drawn", () => {
    const scenes = all.filter((p) => p.kind === "scene");
    expect(scenes.map((p) => p.name)).toEqual(pictureBank.map((_, i) => scenePicture(i)));
    for (const p of scenes) expect(p.batch, p.name).toBe(0);
    expect(scenes[0]?.about).toBe(pictureBank[0]?.task);
    const tasks = withScenes(pictureBank, [scenePicture(1)]);
    expect(tasks[0]?.picture).toBeUndefined();
    expect(tasks[1]?.picture).toBe("illustrations/chinese/scene-grade-2-02");
  });

  it("lists as not drawn only words of the lists, once each", () => {
    const words = new Set(all.flatMap((p) => (p.word ? [p.word] : [])));
    for (const w of notDrawn) expect(words, w).toContain(w);
    expect(new Set(notDrawn).size).toBe(notDrawn.length);
    expect(wanted.length).toBe(all.length - notDrawn.length);
  });

  it("names only pictures the content shows", () => {
    const names = new Set([...wanted.map((p) => p.name), ...sceneStories.map((_, i) => storyPicture(i))]);
    for (const name of illustrations) expect(names, name).toContain(name);
  });

  it("has drawn every picture of each finished batch", () => {
    expect(finishedBatches).toBeLessThanOrEqual(PICTURE_BATCHES.length);
    const drawn = new Set(illustrations);
    const missing = wanted.filter((p) => p.batch < finishedBatches && !drawn.has(p.name)).map((p) => p.name);
    expect(missing).toEqual([]);
  });

  it("shows a text's picture at the top of its whole text and a word's at the end of its line", () => {
    const poem = chinese.topics.find((t) => t.id === "recite-gu-lang-yue-xing")!;
    const words = levelOneTopics.find((t) => t.id === "level-1-words-06")!;
    const [shown, listed] = withTopicPictures([poem, words], [textPicture(poem.id), wordPicture("妈妈")]);
    expect(shown!.intro!["zh-CN"]).toMatch(
      /^<div class="whole-text poem">\n<img class="picture text" src="\/illustrations\/chinese\/text-recite-gu-lang-yue-xing\.webp"/u,
    );
    expect(listed!.intro!.en).toMatch(
      /^- \*\*妈妈\*\*.*<img class="picture word" src="\/illustrations\/chinese\/word-5988-5988\.webp"[^>]*>$/mu,
    );
    expect(listed!.intro!.en).not.toMatch(/^- \*\*爸爸\*\*.*<img/mu);
    const [unit] = withCovers([reading[0]!], [coverPicture(reading[0]!.id)]);
    expect(unit!.illustration).toBe(coverPicture(reading[0]!.id));
  });
});
