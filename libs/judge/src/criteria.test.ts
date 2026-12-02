import { describe, expect, it } from "vitest";

import { CONVERSATION_PROMPTS } from "./converse.ts";
import { familyOf, versionsOf } from "./criteria.ts";
import { PROMPTS } from "./prompt.ts";

describe("prompt families", () => {
  it("names a family by a version without its number", () => {
    expect(familyOf("writing-zh-l2-1")).toBe("writing-zh-l2");
    expect(familyOf("transcript-12")).toBe("transcript");
    expect(familyOf("plain")).toBe("plain");
  });

  it("groups the judges and the tutors", () => {
    expect([...versionsOf(PROMPTS).keys()]).toEqual(["writing", "writing-zh", "writing-zh-l2", "transcript", "transcript-zh", "talk"]);
    expect(versionsOf(CONVERSATION_PROMPTS).get("conversation-zh")).toEqual([
      "conversation-zh-1",
      "conversation-zh-2",
      "conversation-zh-3",
    ]);
  });
});
