import { createModels, fauxAssistantMessage, fauxProvider, fauxToolCall } from "@earendil-works/pi-ai";
import { encryptSecret } from "@ga/api";
import { type ConversationDef, t } from "@ga/content";
import { createProvider, type Db, schema } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { CONVERSATION_CRITERIA } from "@ga/subject-english";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { parseGoldSet } from "./gold.ts";
import { learnerPrompt, learnersOf, MAX_LEARNER_TURNS, planFor, writeTranscripts } from "./transcripts.ts";

const SECRET = "test-secret-for-keys-0123456789";
const AT = new Date(Date.UTC(2026, 10, 1));
const KEYS = CONVERSATION_CRITERIA.map((c) => `${c.id}@${c.version}`);

const desk: ConversationDef = {
  id: "at-the-desk",
  title: t("At the desk", "在服务台"),
  task: t("Ask for a book and when it is due.", "借一本书，问清楚什么时候还。"),
  scenario: "You are a librarian.",
  opening: "Hello! How can I help?",
  tutor: "conversation",
  minutes: 3,
  goals: ["Ask for a book.", "Find out when it is due."],
  language: ["due"],
  criteria: CONVERSATION_CRITERIA,
};

const say = (text: string) => fauxAssistantMessage([fauxToolCall("say", { text })], { stopReason: "toolUse" });
const reply = (text: string, end = false) => fauxAssistantMessage([fauxToolCall("reply", { text, end })], { stopReason: "toolUse" });

let db: Db & { close(): Promise<void> };
let vendor: string;
let faux: ReturnType<typeof fauxProvider>;

beforeEach(async () => {
  db = await createTestDb();
  vendor = await createProvider(db, {
    name: "Vendor",
    api: "openai-completions",
    keyCipher: await encryptSecret(SECRET, "test-key"),
    enabled: true,
    createdAt: AT,
    updatedAt: AT,
  });
  faux = fauxProvider();
});
afterEach(() => db.close());

const connect = () => {
  const models = createModels();
  models.setProvider(faux.provider);
  return { models, model: faux.getModel(), gateway: false };
};

describe("planFor", () => {
  it("misses none, then each criterion, then each pair, so that every criterion fails in more than a third", () => {
    expect(Object.values(planFor(KEYS, 0)).every(Boolean)).toBe(true);
    expect(planFor(KEYS, 1)).toEqual({ "s6-goals@1": false, "s6-responds@1": true, "s6-sentences@1": true, "s6-unit-language@1": true });
    const plans = Array.from({ length: 110 }, (_, i) => planFor(KEYS, i));
    for (const k of KEYS) expect(plans.filter((p) => !p[k]).length / plans.length).toBeGreaterThan(1 / 3);
  });
});

describe("learnerPrompt", () => {
  it("tells the writer how to miss each planned miss, and the conversation so far", () => {
    const built = learnerPrompt(desk, "a learner in grade 3", "a shy learner", planFor(KEYS, 3), [
      { speaker: "tutor", text: "Hello! How can I help?" },
    ]);
    expect(built.system).toContain("a learner in grade 3");
    expect(built.user).toContain("one or two words");
    expect(built.user).toContain("Reach every goal");
    expect(built.user).toContain("The unit's words and patterns: due");
    expect(built.user).toContain("Tutor: Hello! How can I help?");
    expect(built.system).not.toContain("Speak only");
  });

  it("plans a Chinese conversation's criteria by their role, and has the learner speak Mandarin", () => {
    const zh = { ...desk, spoken: "zh-CN" };
    const plan = { "zh-talk-goals@1": true, "zh-talk-responds@1": true, "zh-talk-sentences@1": false };
    const built = learnerPrompt(zh, "a learner in HSK 4", learnersOf(zh).styles[2]!, plan, [], learnersOf(zh).speech);
    expect(built.user).toContain("Reach every goal");
    expect(built.user).toContain("one or two words");
    expect(built.user).not.toContain("zh-talk");
    expect(built.system).toContain("Speak only Mandarin, written in simplified Chinese characters");
    expect(built.system).toContain("嗯");
  });
});

describe("writeTranscripts", () => {
  it("plays the planned learner against the tutor until the tutor ends, and writes a set to score", async () => {
    faux.setResponses([
      say("I need a book about volcanoes."),
      reply("Try Fire Mountains."),
      say("When is it due?"),
      reply("In two weeks. Goodbye!", true),
    ]);
    const report = await writeTranscripts(
      db,
      {
        conversations: [desk],
        levels: { "at-the-desk": "a learner in grade 3" },
        perConversation: 1,
        writer: { providerId: vendor, model: "w" },
        tutor: { providerId: vendor, model: "t", promptVersion: "conversation-1" },
        aiKeysSecret: SECRET,
        connect,
      },
      AT,
    );
    expect(report.failed).toEqual([]);
    const [written] = parseGoldSet(report.set.map((x) => JSON.stringify(x)).join("\n"));
    expect(written!.gold).toMatchObject({
      id: "at-the-desk-conversation-1-001",
      intended: planFor(KEYS, 0),
      conversation: "at-the-desk",
      scenario: "You are a librarian.",
      tutor: { model: report.set[0]!.tutor!.model },
    });
    expect(written!.gold.task.prompt).toBe("- Ask for a book.\n- Find out when it is due.");
    expect(written!.gold.text.split("\n")).toEqual([
      "Tutor: Hello! How can I help?",
      "Learner: I need a book about volcanoes.",
      "Tutor: Try Fire Mountains.",
      "Learner: When is it due?",
      "Tutor: In two weeks. Goodbye!",
    ]);
    const calls = await db.select().from(schema.aiCall);
    expect(calls.map((c) => [c.use, c.model, c.ok])).toEqual([
      ["calibration", "w", true],
      ["calibration", "w", true],
      ["calibration", "t", true],
      ["calibration", "t", true],
    ]);
  });

  it("asks the tutor to close after the last turn, numbers after those a set has, and keeps a transcript that could not be written out of the set", async () => {
    const turns = Array.from({ length: MAX_LEARNER_TURNS }, (_, i) => [say(`Line ${i}.`), reply(`Answer ${i}.`)]).flat();
    faux.setResponses([...turns, fauxAssistantMessage([{ type: "text", text: "No tool." }], { stopReason: "stop" })]);
    const report = await writeTranscripts(
      db,
      {
        conversations: [desk],
        levels: { "at-the-desk": "a learner in grade 3" },
        perConversation: 2,
        after: 4,
        writer: { providerId: vendor, model: "w" },
        tutor: { providerId: vendor, model: "t", promptVersion: "conversation-1" },
        aiKeysSecret: SECRET,
        concurrency: 1,
        connect,
      },
      AT,
    );
    expect(report.set.map((x) => x.id)).toEqual(["at-the-desk-conversation-1-005"]);
    expect(report.set[0]!.text.split("\n")).toHaveLength(1 + 2 * MAX_LEARNER_TURNS);
    expect(report.set[0]!.timeUp).toBe(true);
    expect(report.failed).toEqual([{ id: "at-the-desk-conversation-1-006", reason: "the writer did not say a line" }]);
  });
});
