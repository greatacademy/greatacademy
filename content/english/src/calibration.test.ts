import { readdirSync, readFileSync } from "node:fs";

import { wordCount } from "@ga/content";
import { describe, expect, it } from "vitest";

import { english } from "./index.ts";

// The calibration sets are texts written to a plan, which two reference models score before a route is calibrated (English §8.3).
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
          scores: Record<string, unknown>;
        };
        expect(ids.has(r.id), `${r.id} repeats`).toBe(false);
        ids.add(r.id);
        expect(r.id.startsWith(`${topic.id}-`), r.id).toBe(true);
        expect(r.task.prompt && r.task.modelAnswer, r.id).toBeTruthy();
        expect(["good", "middling", "poor"], r.id).toContain(r.quality);
        expect(Object.keys(r.intended).length, r.id).toBeGreaterThan(0);
        for (const k of Object.keys(r.intended)) expect(keys.has(k), `${r.id}: ${k}`).toBe(true);
        expect(wordCount(r.text), r.id).toBeGreaterThanOrEqual(6);
        expect(r.scores, r.id).toBeTypeOf("object");
      }
    }
  });
});
