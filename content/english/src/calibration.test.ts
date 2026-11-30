import { readdirSync, readFileSync } from "node:fs";

import { wordCount } from "@ga/content";
import { describe, expect, it } from "vitest";

import { english } from "./index.ts";

// The calibration sets are texts written to a plan, read blind by a second model into the gold set of the judge (English §8.3).
describe("calibration sets", () => {
  const dir = new URL("../calibration/", import.meta.url);
  const files = readdirSync(dir).filter((f) => f.endsWith(".jsonl"));
  const topics = new Map(english.topics.map((t) => [t.id, t]));

  it("exist for judged topics only", () => {
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) expect(topics.get(f.replace(/\.jsonl$/u, ""))?.criteria, f).toBeDefined();
  });

  it("plan every text for criteria of its topic, with unique ids", () => {
    const ids = new Set<string>();
    for (const f of files) {
      const topic = topics.get(f.replace(/\.jsonl$/u, ""))!;
      const keys = new Set(topic.criteria!.map((c) => `${c.id}@${c.version}`));
      const lines = readFileSync(new URL(f, dir), "utf8").split("\n").filter(Boolean);
      for (const line of lines) {
        const r = JSON.parse(line) as {
          id: string;
          task: { prompt: string; modelAnswer: string };
          text: string;
          intended: Record<string, boolean>;
          quality: string;
          blind?: Record<string, boolean>;
          settled?: Record<string, boolean | null>;
        };
        expect(ids.has(r.id), `${r.id} repeats`).toBe(false);
        ids.add(r.id);
        expect(r.id.startsWith(`${topic.id}-`), r.id).toBe(true);
        expect(r.task.prompt && r.task.modelAnswer, r.id).toBeTruthy();
        expect(["good", "middling", "poor"], r.id).toContain(r.quality);
        expect(Object.keys(r.intended).length, r.id).toBeGreaterThan(0);
        for (const k of Object.keys(r.intended)) expect(keys.has(k), `${r.id}: ${k}`).toBe(true);
        expect(wordCount(r.text), r.id).toBeGreaterThanOrEqual(6);
        for (const k of Object.keys({ ...r.blind, ...r.settled })) expect(k in r.intended, `${r.id}: ${k}`).toBe(true);
      }
    }
  });

  it("plan every transcript for criteria of its conversation, naming the tutor's route", () => {
    const conversations = new Map((english.conversations ?? []).map((c) => [c.id, c]));
    const lines = readFileSync(new URL("conversations/transcripts.jsonl", dir), "utf8").split("\n").filter(Boolean);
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
