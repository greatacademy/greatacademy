import { compileSubject, t } from "@ga/content";
import { describe, expect, it } from "vitest";

import { physicsReferences } from "./references.ts";

/** mathOf lists the TeX between dollar signs in a line of a sheet. */
const mathOf = (line: string) => [...line.matchAll(/\$([^$]*)\$/g)].map((m) => m[1] ?? "");

describe("references of physics", () => {
  it("are a constants sheet and an equation sheet for each stage, which the compiler accepts", () => {
    expect(physicsReferences.map((r) => r.id)).toEqual([
      "physical-constants",
      "equations-middle-school",
      "equations-high-school",
      "equations-ap",
      "equations-university",
    ]);
    const def = {
      id: "references",
      title: t("References", "参考资料"),
      mark: "R",
      hue: 200,
      topics: [],
      courses: [],
      checkers: [],
      references: physicsReferences,
    };
    expect(compileSubject(def).warnings).toEqual([]);
  });

  it("say the same in both locales, line for line, with every formula closed and no bar inside one", () => {
    for (const r of physicsReferences) {
      const en = r.body.en.split("\n");
      const zh = r.body["zh-CN"].split("\n");
      expect(zh.length, r.id).toBe(en.length);
      en.forEach((line, i) => {
        const other = zh[i] ?? "";
        expect(other.startsWith("|"), `${r.id}: ${line}`).toBe(line.startsWith("|"));
        expect(other.startsWith("###"), `${r.id}: ${line}`).toBe(line.startsWith("###"));
        for (const text of [line, other]) {
          expect((text.match(/\$/g) ?? []).length % 2, `${r.id}: ${text}`).toBe(0);
          // A bar inside a formula would split a table's cell: absolute values are written \lvert … \rvert.
          for (const tex of mathOf(text)) expect(tex.includes("|"), `${r.id}: ${tex}`).toBe(false);
        }
        expect(mathOf(other).length, `${r.id}: ${line}`).toBe(mathOf(line).length);
      });
    }
  });
});
