import { createRng, SAY, type TopicDef } from "@ga/content";
import { plainOf } from "@ga/subject-chinese";
import { describe, expect, it } from "vitest";

import { isRecorded } from "./audio.ts";
import { chinese } from "./index.ts";
import { readingAloudId } from "./oral/reading-aloud.ts";
import { HEARD_HEADING, LISTEN } from "./reading/topic-kit.ts";
import { heardListsOf, heardTopicIds, NATIVE_LISTENING, syllablesOf } from "./sounds.ts";

const heardIds = heardTopicIds(chinese.courses);
const topic = (id: string): TopicDef => chinese.topics.find((t) => t.id === id)!;
const texts = (t: TopicDef) => [t.intro, ...t.knowledgePoints.map((kp) => kp.explanation)].filter((x) => x !== undefined);
const buttons = (text: string) => [...text.matchAll(SAY)].map((m) => m[1]!);

describe("hearing every word", () => {
  it("lets every word and character of a list of the levels, the HSK courses and the heritage bridges be heard", () => {
    let items = 0;
    for (const id of heardIds) {
      const t = topic(id);
      if (t.strand !== "characters" && t.strand !== "words") continue;
      for (const text of texts(t))
        for (const line of text["zh-CN"].split("\n")) {
          const item = /^- \*\*([^*]+)\*\*/u.exec(line);
          if (!item || !/^\p{Script=Han}+$/u.test(plainOf(item[1]!))) continue;
          items++;
          expect(buttons(line).length, `${id}: ${line}`).toBeGreaterThan(0);
        }
      for (const said of heardListsOf().get(id)?.values() ?? [])
        for (const s of said) expect(isRecorded(s.audio), `${id} ${s.text}`).toBe(true);
      for (const text of texts(t)) for (const path of buttons(text["zh-CN"])) expect(isRecorded(path), `${id} ${path}`).toBe(true);
    }
    expect(items).toBeGreaterThan(15000);
  });

  it("lets every toned syllable of the pinyin lessons be heard", () => {
    const pinyin = chinese.courses.find((c) => c.id === "chinese-pinyin")!;
    for (const id of pinyin.units.flatMap((u) => u.modules.flatMap((m) => m.topics))) {
      for (const text of texts(topic(id))) {
        const zh = text["zh-CN"];
        // Every word of pinyin with a tone mark has its button right after it, but a final alone, which is no syllable,
        // and the pinyin over a character do not.
        const bare = zh
          .replace(SAY, "\u0000")
          .replace(/<rt>[^<]*<\/rt>/gu, "")
          .replace(/<[^>]*>/gu, "");
        for (const m of bare.matchAll(
          /(?<![A-Za-zÀ-ɏ'])[a-zü'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]*[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ][a-zü'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]*(?![A-Za-zÀ-ɏ'])/gu,
        ))
          expect(bare[m.index + m[0].length] === "\u0000", `${id}: ${m[0]}`).toBe(syllablesOf(m[0]) !== undefined);
        for (const path of buttons(zh)) expect(isRecorded(path), `${id} ${path}`).toBe(true);
      }
    }
  });

  it("plays the words a solution names once the question is answered", { timeout: 120_000 }, () => {
    let sounded = 0;
    for (const id of heardIds) {
      const t = topic(id);
      if (t.strand !== "characters" && t.strand !== "words") continue;
      for (const kp of t.knowledgePoints) {
        const p = kp.generate(createRng(1));
        for (const s of p.solutionSounds ?? []) {
          expect(isRecorded(s.audio), `${kp.id} ${s.text}`).toBe(true);
          sounded++;
        }
      }
    }
    expect(sounded).toBeGreaterThan(5000);
  });

  it("gives every text read aloud a model reading, played after it is read", () => {
    for (let grade = 1; grade <= 11; grade++) {
      const t = chinese.topics.find((x) => x.id === readingAloudId(grade));
      if (!t) continue;
      for (let seed = 0; seed < 60; seed++) {
        const p = t.knowledgePoints[0]!.generate(createRng(seed));
        expect(p.listen, t.id).toBeUndefined();
        expect(p.solutionSounds?.length, t.id).toBe(1);
        expect(isRecorded(p.solutionSounds![0]!.audio), `${t.id} ${p.solutionSounds![0]!.text}`).toBe(true);
      }
    }
  });

  it("plays what is said in the native listening topics and shows it only with the solution", { timeout: 120_000 }, () => {
    for (const id of NATIVE_LISTENING) {
      const t = topic(id);
      for (const kp of t.knowledgePoints)
        for (let seed = 0; seed < 120; seed++) {
          const p = kp.generate(createRng(seed));
          const zh = p.solution["zh-CN"];
          if (!p.listen) {
            // A scene with no words said, such as one told in a story's title, stays as it is.
            expect(zh.includes(HEARD_HEADING["zh-CN"]), kp.id).toBe(false);
            continue;
          }
          expect(isRecorded(p.listen[0]!), `${kp.id} ${p.listen[0]}`).toBe(true);
          expect(plainOf(p.prompt["zh-CN"]), kp.id).toContain(LISTEN);
          const said = new RegExp(`^${HEARD_HEADING["zh-CN"].replaceAll("*", "\\*")}“([\\s\\S]+?)”\\n\\n`, "u").exec(plainOf(zh))?.[1];
          expect(said, kp.id).toBeDefined();
          const prompt = plainOf(p.prompt["zh-CN"]);
          // No sentence of what is said is shown before the answer.
          for (const sentence of said!.split(/[。！？]/u).filter((s) => [...s].length >= 6))
            expect(prompt, `${kp.id}: ${sentence}`).not.toContain(sentence);
        }
      const heardShare = t.knowledgePoints.map((kp) => kp.generate(createRng(0)).listen !== undefined).filter(Boolean).length;
      expect(heardShare, id).toBeGreaterThan(0);
    }
  });
});

describe("syllablesOf", () => {
  it("splits a word of pinyin into its syllables, the neutral tone where it has no mark", () => {
    expect(syllablesOf("māma")?.map((s) => [s.plain, s.tone])).toEqual([
      ["ma", 1],
      ["ma", 5],
    ]);
    expect(syllablesOf("péngyou")?.map((s) => s.written)).toEqual(["péng", "you"]);
    expect(syllablesOf("xī'ān")?.map((s) => s.plain)).toEqual(["xi", "an"]);
    expect(syllablesOf("ōng")).toBeUndefined();
  });
});
