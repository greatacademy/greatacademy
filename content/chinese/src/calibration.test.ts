import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { chinese } from "./index.ts";

// The calibration set of conversations: transcripts played to a plan against a tutor route, read blind into the gold
// set of the judge transcript-zh and the reading of the tutor (docs/english-curriculum.md §9.3).
describe("the calibration set of conversations", () => {
  it("plans every transcript for criteria of its conversation, naming the tutor's route", () => {
    const conversations = new Map((chinese.conversations ?? []).map((c) => [c.id, c]));
    const lines = readFileSync(new URL("../calibration/conversations/transcripts.jsonl", import.meta.url), "utf8")
      .split("\n")
      .filter(Boolean);
    expect(lines.length).toBeGreaterThan(0);
    const ids = new Set<string>();
    for (const line of lines) {
      const r = JSON.parse(line) as {
        id: string;
        conversation: string;
        tutor: { providerId: string; model: string; promptVersion: string };
        intended: Record<string, boolean>;
        blind?: Record<string, boolean>;
        settled?: Record<string, boolean | null>;
      };
      expect(ids.has(r.id), `${r.id} repeats`).toBe(false);
      ids.add(r.id);
      const def = conversations.get(r.conversation);
      expect(def, r.id).toBeDefined();
      expect(r.id.startsWith(`${r.conversation}-`), r.id).toBe(true);
      expect(r.tutor.providerId && r.tutor.model && r.tutor.promptVersion, r.id).toBeTruthy();
      const keys = new Set(def!.criteria!.map((c) => `${c.id}@${c.version}`));
      for (const k of Object.keys(r.intended)) expect(keys.has(k), `${r.id}: ${k}`).toBe(true);
      for (const k of Object.keys({ ...r.blind, ...r.settled })) expect(k in r.intended, `${r.id}: ${k}`).toBe(true);
    }
  });
});
