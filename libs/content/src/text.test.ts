import { describe, expect, it } from "vitest";

import { PICTURE, pictureHtml, SAY, sayHtml, sayIssue, t } from "./text.ts";

describe("sayHtml", () => {
  it("writes a play button that SAY finds, its label escaped", () => {
    const html = sayHtml("audio/chinese/0123456789abcdef", 'Listen: "你好"');
    expect(html).toBe(
      '<button type="button" class="say" data-audio="audio/chinese/0123456789abcdef" aria-label="Listen: &quot;你好&quot;"></button>',
    );
    expect([...`- **你好** ${html}`.matchAll(SAY)].map((m) => m[1])).toEqual(["audio/chinese/0123456789abcdef"]);
  });

  it("reports a play button whose path is not a recording's", () => {
    const good = sayHtml("audio/chinese/0123456789abcdef", "听");
    expect(sayIssue(t(good, good))).toBeUndefined();
    const bad = sayHtml("audio/chinese/xyz", "听");
    expect(sayIssue(t(good, bad))).toMatch(/xyz/u);
  });
});

describe("pictureHtml", () => {
  it("writes a picture that PICTURE finds, and reports one whose path is not an illustration's", () => {
    const html = pictureHtml("illustrations/chinese/word-9c7c", "", "word");
    expect(html).toBe('<img class="picture word" src="/illustrations/chinese/word-9c7c.webp" alt="" loading="lazy" decoding="async">');
    expect([...`- **鱼** ${html}`.matchAll(PICTURE)].map((m) => m[1])).toEqual(["/illustrations/chinese/word-9c7c.webp"]);
    expect(sayIssue(t(html, html))).toBeUndefined();
    const bad = pictureHtml("https://example.com/x", "", "word");
    expect(sayIssue(t(html, bad))).toMatch(/example/u);
  });
});
