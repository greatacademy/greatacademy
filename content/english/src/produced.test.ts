import { describe, expect, it } from "vitest";

import { cueOf } from "./produced.ts";

describe("cueOf", () => {
  it("names the plain adjective of an irregular comparison", () => {
    expect(cueOf("base", ["worse", "worst", "bad"], "worse")).toBe("bad");
  });

  it("keeps the words a phrasal verb's options share", () => {
    expect(cueOf("verb", ["take place", "takes place", "took place"], "take place")).toBe("take place");
    expect(cueOf("verb", ["is", "are", "was being"], "are")).toBe("be");
  });

  it("names the noun whose possessive and plural are among the options", () => {
    expect(cueOf("pronoun", ["the family's", "the family", "the families"], "the family's")).toBe("the family");
  });
});
