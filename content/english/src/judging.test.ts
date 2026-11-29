import { CONVERSATION_CRITERIA } from "@ga/subject-english";
import { describe, expect, it } from "vitest";

import { english } from "./index.ts";

describe("judging conversations", () => {
  const conversations = english.conversations ?? [];

  it("gives every conversation goals and the shared criteria", () => {
    expect(conversations.length).toBeGreaterThan(0);
    for (const c of conversations) {
      expect(c.goals?.length, c.id).toBeGreaterThan(0);
      for (const g of c.goals!) expect(g, c.id).toMatch(/^[A-Z].*[^\s]$/u);
      const ids = c.criteria!.map((x) => x.id);
      expect(ids, c.id).toEqual(CONVERSATION_CRITERIA.map((x) => x.id).filter((id) => c.language || id !== "s6-unit-language"));
    }
  });

  it("judges the unit's language only where a conversation names it", () => {
    const desk = conversations.find((c) => c.id === "library-help-desk")!;
    expect(desk.goals).toHaveLength(3);
    expect(desk.criteria!.map((x) => x.id)).toContain("s6-unit-language");
    expect(conversations.find((c) => c.id === "great-wall-guide")!.language).toBeUndefined();
  });
});
