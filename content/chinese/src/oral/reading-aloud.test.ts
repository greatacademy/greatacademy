import { createRng } from "@ga/content";
import { describe, expect, it } from "vitest";

import { parts } from "../hsk/oral.ts";
import { chinese } from "../index.ts";
import { phrasesOf } from "../level-1/listening.ts";

describe("reading aloud", () => {
  it("keeps a closing quotation mark with the sentence it ends", () => {
    expect(parts("人们编了歌：“春雨惊春清谷天。”每一句代表一个季节。")).toEqual(["人们编了歌：“春雨惊春清谷天。”每一句代表一个季节。"]);
    expect(parts(`${"甲".repeat(40)}：“乙。”${"丙".repeat(40)}。`)).toEqual([`${"甲".repeat(40)}：“乙。”`, `${"丙".repeat(40)}。`]);
  });

  it("pauses at commas and full stops, not at quotation marks", () => {
    expect(phrasesOf("其次，许多重要的发现，在最初都被认为“没有用”。")).toEqual(["其次", "许多重要的发现", "在最初都被认为没有用"]);
  });

  it("gives each grade parts that open and close their own quotations", () => {
    const found: string[] = [];
    for (const topic of chinese.topics.filter((t) => t.id.startsWith("reading-aloud-"))) {
      for (const kp of topic.knowledgePoints) {
        for (let seed = 1; seed <= 60; seed++) {
          const said = kp.generate(createRng(seed), "medium").canonical;
          const text = (JSON.parse(said || "{}") as { text?: string }).text ?? "";
          let open = 0;
          for (const c of text) {
            if (c === "“") open++;
            else if (c === "”") open--;
            if (open < 0) break;
          }
          if (open !== 0) found.push(`${kp.id}: ${text}`);
        }
      }
    }
    expect(found).toEqual([]);
  });
});
