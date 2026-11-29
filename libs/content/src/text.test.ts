import { describe, expect, it } from "vitest";

import { SAY, sayHtml, sayIssue, t } from "./text.ts";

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
