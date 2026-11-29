// The test of milestone C7.8 (docs/chinese-development-plan.md): in grades 1 and 2, every explanation, question and
// feedback is read aloud, uses only the characters taught before it or written with pinyin over them, and names no
// grammar term; no question asks for typed input.

import { createRng, DIFFICULTIES, type Problem, type Text } from "@ga/content";
import { describe, expect, it } from "vitest";

import { aloudSsml, paragraphsOf } from "./aloud.ts";
import { asked, childTopicIds } from "./child.ts";
import { chinese } from "./index.ts";
import { taughtBy } from "./reach.ts";

/** GRAMMAR_TERMS are the terms of grammar and of phonetics a child of grades 1 and 2 is not taught. */
const GRAMMAR_TERMS = [
  "主语",
  "谓语",
  "宾语",
  "定语",
  "状语",
  "补语",
  "名词",
  "动词",
  "形容词",
  "副词",
  "代词",
  "介词",
  "连词",
  "助词",
  "数词",
  "量词",
  "修饰",
  "成分",
  "短语",
  "词性",
  "分句",
  "陈述句",
  "疑问句",
  "感叹句",
  "祈使句",
  "送气",
  "双唇音",
  "唇齿音",
  "舌尖中音",
  "舌根音",
  "舌面音",
  "擦音",
  "浊音",
  "边音",
  "鼻音",
  "零声母",
];

/** SEEDS is how many seeds each knowledge point is sampled with; tools/audio samples far more. */
const SEEDS = 6;

const ids = childTopicIds(chinese.courses);
const topics = chinese.topics.filter((t) => ids.has(t.id));
const taught = taughtBy(chinese.topics);

/**
 * shownHan are the Chinese characters of a text a child reads without help: those with no pinyin over them, outside
 * the tags, whose labels are for a screen reader, not for the eye.
 */
const shownHan = (zh: string): readonly string[] =>
  zh
    .replace(/<ruby>[\s\S]*?<\/ruby>/gu, "")
    .replace(/<[^>]*>/gu, "")
    .match(/\p{Script=Han}/gu) ?? [];

/** problems samples each knowledge point of a topic. */
function* problems(kp: (typeof topics)[number]["knowledgePoints"][number]): Generator<Problem> {
  for (let seed = 1; seed <= SEEDS; seed++) yield kp.generate(createRng(seed));
  if (kp.tiered) for (const d of DIFFICULTIES) yield kp.generate(createRng(1), d);
}

/** spoken are the texts of a problem read aloud: its prompt, its parts' prompts and every feedback. */
const spoken = (p: Problem): readonly Text[] => [
  p.prompt,
  ...(p.mistakes ?? []).map((m) => m.feedback),
  ...(p.parts ?? []).flatMap((part) => [part.prompt, ...(part.mistakes ?? []).map((m) => m.feedback)]),
];

describe("grades 1 and 2", () => {
  it("has topics", () => {
    expect(topics.length).toBeGreaterThan(100);
  });

  it("reads every introduction, explanation, question and feedback aloud, paragraph by paragraph", () => {
    const silent = new Set<string>();
    const unrecorded = new Set<string>();
    const check = (where: string, text: Text) => {
      for (const p of paragraphsOf(text["zh-CN"])) {
        // A paragraph is said: its SSML speaks Chinese or a syllable of pinyin.
        if (!/[\p{Script=Han}]|<phoneme /u.test(aloudSsml(p).replace(/<[^>]*>/gu, (m) => (m.startsWith("<phoneme ") ? m : ""))))
          silent.add(`${where}: ${p.slice(0, 40)}`);
      }
      if (paragraphsOf(text["zh-CN"]).length > 0 && !text.audio?.["zh-CN"]?.length) unrecorded.add(where);
    };
    for (const topic of topics) {
      if (topic.intro) check(`${topic.id} intro`, topic.intro);
      for (const kp of topic.knowledgePoints) {
        check(`${kp.id} explanation`, kp.explanation);
        for (const p of problems(kp)) for (const text of spoken(p)) check(`${kp.id} problem`, text);
      }
    }
    expect([...silent].slice(0, 20)).toEqual([]);
    // tools/audio makes the recordings over time; a text is shown without sound until all of its paragraphs are made.
    if (unrecorded.size > 0) console.info(`grades 1 and 2: ${unrecorded.size} texts wait for their recordings`);
  });

  it("writes only characters taught before, or with pinyin over them, except those a question asks about", () => {
    const strays: string[] = [];
    const check = (where: string, zh: string, known: (c: string) => boolean) => {
      const out = [...new Set(shownHan(zh).filter((c) => !known(c)))];
      if (out.length > 0) strays.push(`${where}: ${out.join("")}`);
    };
    for (const topic of topics) {
      const own = taught(topic.id);
      if (topic.intro) check(`${topic.id} intro`, topic.intro["zh-CN"], (c) => own.has(c));
      for (const kp of topic.knowledgePoints) {
        check(`${kp.id} explanation`, kp.explanation["zh-CN"], (c) => own.has(c));
        for (const p of problems(kp)) {
          const keep = asked(p);
          for (const text of [...spoken(p), p.solution]) check(`${kp.id} problem`, text["zh-CN"], (c) => own.has(c) || keep.has(c));
        }
      }
    }
    expect(strays.slice(0, 20)).toEqual([]);
  });

  it("names no term of grammar or phonetics", () => {
    const named: string[] = [];
    const check = (where: string, zh: string) => {
      const plain = zh.replace(/<rt>[^<]*<\/rt>/gu, "");
      for (const term of GRAMMAR_TERMS) if (plain.includes(term)) named.push(`${where}: ${term}`);
    };
    for (const topic of topics) {
      if (topic.intro) check(`${topic.id} intro`, topic.intro["zh-CN"]);
      for (const kp of topic.knowledgePoints) {
        check(`${kp.id} explanation`, kp.explanation["zh-CN"]);
        for (const p of problems(kp)) for (const text of spoken(p)) check(`${kp.id} problem`, text["zh-CN"]);
      }
    }
    expect([...new Set(named)].slice(0, 20)).toEqual([]);
  });

  it("asks for no typed input: choices, tiles, strokes and speech, and writing said aloud", () => {
    const typed: string[] = [];
    for (const topic of topics)
      for (const kp of topic.knowledgePoints)
        for (const p of problems(kp))
          for (const { answer } of [p, ...(p.parts ?? [])]) {
            const input = answer.input;
            if (input.kind === "text" || input.kind === "math" || (input.kind === "writing" && !input.spoken))
              typed.push(`${kp.id}: ${input.kind}`);
          }
    expect([...new Set(typed)]).toEqual([]);
  });
});
