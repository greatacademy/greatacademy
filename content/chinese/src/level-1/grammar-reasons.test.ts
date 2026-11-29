import { t } from "@ga/content";
import { describe, expect, it } from "vitest";
import { besideGap } from "./grammar.ts";
import { type Glossary, itIs, noteOf, reasonOf } from "./grammar-reasons.ts";

/** glossary is a few taught words: 只好, an adverb whose English gloss starts “to …”, and 白, an adverb read as a noun. */
const glossary: Glossary = {
  meanings: new Map([
    ["只好", t("to have no choice but to", "不得不")],
    ["白", t("for nothing", "没有效果地")],
    ["吃", t("to eat", "吃")],
    ["医院", t("hospital", "医院")],
    ["看病", t("to see a doctor", "看病")],
    ["学校", t("school", "学校")],
  ]),
  characters: new Map(),
  order: t("The pattern is 不V白不V.", "格式是“不V白不V”。"),
};

/** GUESSED are the phrasings of a role guessed from a gloss or a place, which no reason may use. */
const GUESSED = [/acts on/, /is the verb/, /is the subject/, /goes after the verb/, /是动词/, /的宾语/, /是主语/, /跟在动词后面/];

const said = (r: { en: string; "zh-CN": string }) => `${r.en}\n${r["zh-CN"]}`;

describe("reasonOf", () => {
  it("never takes a word for an object or a verb because of its gloss", () => {
    const reason = said(reasonOf("不吃白不吃。", "不吃不吃白。", glossary));
    for (const g of GUESSED) expect(reason).not.toMatch(g);
    const go = said(reasonOf("他只好去医院看病。", "他去只好医院看病。", glossary));
    for (const g of GUESSED) expect(go).not.toMatch(g);
  });

  it("names the negation before 是 rather than calling 不是 one word", () => {
    const reason = said(
      reasonOf("她不是这里的人。", "她是不这里的人。", { ...glossary, meanings: new Map([["不是", t("is not", "不是")]]) }),
    );
    expect(reason).not.toMatch(/one word|一个词/);
    expect(reason).toMatch(/不 is a word of negation/);
  });
});

describe("noteOf", () => {
  it("reads 呢 at the end of a statement as no question", () => {
    expect(noteOf("呢", glossary, "他在写字呢。")?.en).toMatch(/not a question/);
    expect(noteOf("呢", glossary, "你呢？")?.en).toMatch(/question/);
  });
});

describe("besideGap", () => {
  const words: Glossary = {
    ...glossary,
    meanings: new Map([
      ["垃圾", t("rubbish", "垃圾")],
      ["收", t("to collect", "收")],
    ]),
  };

  it("says a gap comes last only where the sentence ends after it, and names a comma that follows it", () => {
    expect(besideGap("大家把垃圾收＿＿，放进袋子里。", words)["zh-CN"]).toBe("空白处在“垃圾收”后面，紧挨着“，”。");
    expect(besideGap("大家把垃圾收＿＿。", words)["zh-CN"]).toBe("空白处在最后，前面是“垃圾收”。");
  });
});

describe("itIs", () => {
  it("says what a word does as a sentence, a register named with 是 or 在", () => {
    expect(itIs("书面语，说凭借的手段或方式")).toBe("它是书面语，说凭借的手段或方式");
    expect(itIs("口语里用在“被”字句的动词前面，加强语气")).toBe("它在口语里用在“被”字句的动词前面，加强语气");
    expect(itIs("引出接受东西的人")).toBe("它引出接受东西的人");
  });
});

describe("noteOf in a 把 sentence", () => {
  it("reads 给 before the verb as adding weight, not as marking who receives", () => {
    expect(noteOf("给", glossary, "他把这件事给忘了。")?.["zh-CN"]).toBe("“给”口语里用在“把”字句的动词前面，加强语气");
  });
});

describe("reasonOf with a grammar word of two characters", () => {
  it("says 省得 and 不免 stay together, and what an extra 们 does", () => {
    const road = { ...glossary, meanings: new Map([...glossary.meanings, ["路上", t("on the road", "路上")]]) };
    expect(reasonOf("早点儿出发，省得路上堵车。", "早点儿出发，得省路上堵车。", road)["zh-CN"]).toBe(
      "“省得”不能拆开，字要连在一起，放在“路上”前面。",
    );
    const mian = reasonOf("好几天没运动，身体不免有点儿不舒服。", "好几天没运动，身体免了不有点儿不舒服。", glossary)["zh-CN"];
    expect(mian).toContain("“不免”不能拆开");
    expect(mian).not.toContain("免有点儿");
    expect(reasonOf("两个碗不够，还要一个。", "两个碗不够，还要一个们。", glossary)["zh-CN"]).toBe(
      "多了“们”。“们”用在指人的名词或代词后面，表示不止一个，这个句子用不上它。",
    );
  });
});
