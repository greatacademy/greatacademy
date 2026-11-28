import { describe, expect, it } from "vitest";

import { hanOf, longestWords, plainOf, withGlosses, withPinyin } from "./annotate.ts";

const known = (c: string) => "我你是".includes(c);
const readings: Record<string, string> = { 找: "zhǎo", 朋: "péng", 友: "you", 好: "hǎo" };
const read = (run: string) => [...run].map((c) => (run === "好" ? "hào" : readings[c]));

describe("withPinyin", () => {
  it("writes pinyin over untaught characters only, side by side in one ruby", () => {
    expect(withPinyin("我找朋友。", known, read)).toBe("我<ruby>找<rt>zhǎo</rt>朋<rt>péng</rt>友<rt>you</rt></ruby>。");
  });

  it("takes the reading of the run the character stands in", () => {
    expect(withPinyin("好", known, read)).toBe("<ruby>好<rt>hào</rt></ruby>");
  });

  it("leaves math, code, tags, link targets and figure lines alone", () => {
    const text = "$找$ `找` <b>找</b> [我](找) {{figure 0}}";
    expect(withPinyin(text, known, read)).toBe("$找$ `找` <b><ruby>找<rt>zhǎo</rt></ruby></b> [我](找) {{figure 0}}");
  });

  it("collects characters it has no reading for", () => {
    const unread = new Set<string>();
    expect(withPinyin("我戈", known, read, unread)).toBe("我戈");
    expect([...unread]).toEqual(["戈"]);
  });
});

describe("withGlosses", () => {
  it("marks the words it glosses, escaping the gloss", () => {
    const split = (run: string) =>
      longestWords(run, (w) => w === "朋友", 2).map((w) => (w === "朋友" ? { text: w, gloss: 'péngyou · "friend"' } : { text: w }));
    expect(withGlosses("我找朋友", split)).toBe(
      '我找<span class="gloss" tabindex="0" data-gloss="péngyou · &quot;friend&quot;">朋友</span>',
    );
  });
});

describe("plainOf", () => {
  it("undoes pinyin and glosses", () => {
    const split = (run: string) => [{ text: run, gloss: "x" }];
    const marked = withPinyin(withGlosses("**找朋友**", split), known, read);
    expect(plainOf(marked)).toBe("**找朋友**");
    expect(hanOf(marked)).toEqual(["找", "朋", "友"]);
  });
});
