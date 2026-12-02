import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { parseArgs } from "node:util";

import { chinese } from "@ga/content-chinese";
import { english } from "@ga/content-english";
import { connect, providers } from "@ga/db";
import { familyOf } from "@ga/judge";
import {
  CONVERSATION_CRITERIA as chineseConversation,
  WRITING_CRITERIA as chineseWriting,
  LEVEL_WRITING_CRITERIA,
} from "@ga/subject-chinese";
import { CONVERSATION_CRITERIA, WRITING_CRITERIA as englishCriteria, TALK_CRITERIA } from "@ga/subject-english";

import { renderJudgeReport, runJudgeCalibration } from "./calibrate.ts";
import { blindAgreement, type GoldLine, goldLabels, mergeAnswers, parseAnswers, parseGoldSet, sheetOf } from "./gold.ts";
import { parseSpeechSet, renderSpeechReport, runSpeechCalibration } from "./speech.ts";
import { parseSpokenSet, renderSpokenReport, runSpokenCalibration } from "./spoken.ts";
import { writeTranscripts } from "./transcripts.ts";
import { recordTutorCalibrations, renderTutorReport, TUTOR_CHECKS } from "./tutor.ts";

// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --provider <id> --model <model> --prompt writing-1 --set content/english/calibration`
// `pnpm nx run calibrate:calibrate -- --sheet --set content/english/calibration --out sheet.jsonl`
// `pnpm nx run calibrate:calibrate -- --merge answers.jsonl --by <blind judge> --set content/english/calibration`
// `DATABASE_URL=… pnpm nx run calibrate:calibrate -- --tutors --set transcripts.jsonl`
// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --speech stt:en-US --provider <id> --model default --set clips.jsonl`
// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --spoken talk-clips.jsonl --hear <provider id>/default --provider <id> --model <model> --prompt talk-1 --set content/english/calibration`
// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --transcripts --writer <provider id>/<model> --tutor <provider id>/<model>/<prompt> --per 30 [--after 30] --out transcripts.jsonl`
const { values } = parseArgs({
  options: {
    speech: { type: "string" },
    spoken: { type: "string" },
    hear: { type: "string" },
    language: { type: "string" },
    transcripts: { type: "boolean" },
    writer: { type: "string" },
    tutor: { type: "string" },
    tutors: { type: "boolean" },
    per: { type: "string" },
    after: { type: "string" },
    conversation: { type: "string", multiple: true },
    sheet: { type: "boolean" },
    merge: { type: "string" },
    by: { type: "string" },
    provider: { type: "string" },
    model: { type: "string" },
    prompt: { type: "string" },
    set: { type: "string", multiple: true },
    concurrency: { type: "string" },
    out: { type: "string" },
  },
});
const url = process.env.DATABASE_URL;
const secret = process.env.AI_KEYS_SECRET;
const fail = (usage: string): never => {
  console.error(usage);
  process.exit(1);
};

/** CRITERIA are the criteria a gold set may be planned on, by key. */
const CRITERIA = new Map(
  [
    ...englishCriteria,
    ...TALK_CRITERIA,
    ...chineseWriting,
    ...LEVEL_WRITING_CRITERIA,
    ...CONVERSATION_CRITERIA,
    ...chineseConversation,
  ].map((c) => [`${c.id}@${c.version}`, c]),
);

/** readSets reads the gold sets named by --set, each a JSON Lines file or a folder of them, keeping each file's lines apart. */
function readSets(paths: readonly string[]): { file: string; lines: GoldLine[] }[] {
  const files = paths.flatMap((p) =>
    statSync(p).isDirectory()
      ? readdirSync(p)
          .filter((f) => f.endsWith(".jsonl"))
          .sort()
          .map((f) => join(p, f))
      : [p],
  );
  const seen = new Set<string>();
  return files.map((file) => {
    try {
      return { file, lines: parseGoldSet(readFileSync(file, "utf8"), seen) };
    } catch (e) {
      throw new Error(`${file}: ${(e as Error).message}`);
    }
  });
}

const writeLines = (file: string, lines: readonly object[]) => writeFileSync(file, `${lines.map((l) => JSON.stringify(l)).join("\n")}\n`);

if (values.speech) {
  const [use, language] = values.speech.split(":");
  const set = values.set?.[0];
  if (!url || !secret || (use !== "stt" && use !== "pronunciation") || !language || !values.provider || !values.model || !set)
    fail(
      "usage: DATABASE_URL=… AI_KEYS_SECRET=… calibrate --speech <stt|pronunciation>:<language> --provider <provider id> --model <model> --set <clips.jsonl> [--concurrency <n>] [--out <file>]",
    );
  const folder = dirname(resolve(set!));
  const clips = parseSpeechSet(readFileSync(set!, "utf8"));
  const { db, close } = connect(url!);
  try {
    const reports = await runSpeechCalibration(
      db,
      {
        use: use as "stt" | "pronunciation",
        language: language!,
        providerId: values.provider!,
        model: values.model!,
        clips,
        aiKeysSecret: secret!,
        read: (path) => new Uint8Array(readFileSync(resolve(folder, path))),
        ...(values.concurrency && { concurrency: Number(values.concurrency) }),
      },
      new Date(),
    );
    const name = (await providers(db)).find((p) => p.id === values.provider)?.name ?? values.provider!;
    const markdown = reports.map((r) => renderSpeechReport(r, { providerName: name, model: values.model! })).join("\n");
    if (values.out) writeFileSync(values.out, markdown);
    else process.stdout.write(markdown);
  } finally {
    await close();
  }
  process.exit(0);
}

if (values.transcripts) {
  // A model's id may hold slashes, such as deepseek/deepseek-v4.1-flash: the provider id comes first and the prompt last.
  const w = values.writer?.split("/") ?? [];
  const writer = w.length >= 2 ? [w[0]!, w.slice(1).join("/")] : w;
  const t = values.tutor?.split("/") ?? [];
  const tutor = t.length >= 3 ? [t[0]!, t.slice(1, -1).join("/"), t.at(-1)!] : t;
  const per = Number(values.per ?? "0");
  if (!url || !secret || writer.length !== 2 || tutor.length !== 3 || [...writer, ...tutor].some((x) => !x) || !(per >= 1) || !values.out)
    fail(
      "usage: DATABASE_URL=… AI_KEYS_SECRET=… calibrate --transcripts --writer <provider id>/<model> --tutor <provider id>/<model>/<prompt> --per <n> [--after <n>] --out <transcripts.jsonl> [--conversation <id>]… [--concurrency <n>]",
    );
  // A tutor's prompt plays the conversations of its own subject: conversation-zh-3 plays the Chinese ones.
  const family = familyOf(tutor[2]!);
  const subjects = [english, chinese];
  const all = subjects.flatMap((s) => s.conversations ?? []).filter((c) => c.tutor === family);
  const chosen = values.conversation?.length ? all.filter((c) => values.conversation!.includes(c.id)) : all;
  const unknown = (values.conversation ?? []).filter((id) => !all.some((c) => c.id === id));
  if (unknown.length) fail(`no conversation ${unknown.join(", ")}`);
  // A conversation's learner is described by the first course that offers it.
  const levels = Object.fromEntries(
    chosen.map((c) => {
      const course = subjects.flatMap((s) => s.courses).find((x) => x.conversations?.includes(c.id));
      return [c.id, course ? `a learner in the course "${course.title.en}"` : "a school learner"];
    }),
  );
  const { db, close } = connect(url!);
  try {
    const report = await writeTranscripts(
      db,
      {
        conversations: chosen,
        levels,
        perConversation: per,
        ...(values.after && { after: Number(values.after) }),
        writer: { providerId: writer[0]!, model: writer[1]! },
        tutor: { providerId: tutor[0]!, model: tutor[1]!, promptVersion: tutor[2]! },
        aiKeysSecret: secret!,
        ...(values.concurrency && { concurrency: Number(values.concurrency) }),
      },
      new Date(),
    );
    writeLines(values.out!, report.set);
    const cost = report.priced ? `$${(report.usage[0].cost + report.usage[1].cost).toFixed(4)}` : "unknown";
    process.stdout.write(`Wrote ${report.set.length} transcripts of ${chosen.length} conversations; cost ${cost}.\n`);
    if (report.failed.length) process.stdout.write(`Not written: ${report.failed.map((f) => `${f.id} (${f.reason})`).join(", ")}\n`);
  } finally {
    await close();
  }
  process.exit(0);
}

if (!values.set?.length)
  fail(
    "usage: calibrate --set <file or folder>… with --sheet --out <sheet.jsonl>, --merge <answers.jsonl> --by <blind judge>, --tutors, --spoken <clips.jsonl>, or --provider <id> --model <model> --prompt <prompt version>",
  );
const sets = readSets(values.set!);
const set = sets.flatMap((s) => s.lines.map((l) => l.gold));

if (values.spoken) {
  // A speech model's id comes after the provider's: <provider id>/<model>.
  const h = values.hear?.split("/") ?? [];
  if (!url || !secret || h.length < 2 || !h[0] || !values.provider || !values.model || !values.prompt)
    fail(
      "usage: DATABASE_URL=… AI_KEYS_SECRET=… calibrate --spoken <clips.jsonl> --hear <provider id>/<model> [--language en-US] --provider <provider id> --model <model> --prompt <prompt version> --set <file or folder>… [--concurrency <n>] [--out <file>]",
    );
  const speech = { providerId: h[0]!, model: h.slice(1).join("/"), language: values.language ?? "en-US" };
  const folder = dirname(resolve(values.spoken!));
  const { db, close } = connect(url!);
  try {
    const report = await runSpokenCalibration(
      db,
      {
        speech,
        judge: { providerId: values.provider!, model: values.model!, promptVersion: values.prompt! },
        clips: parseSpokenSet(readFileSync(values.spoken!, "utf8")),
        set,
        criteria: [...CRITERIA.values()],
        aiKeysSecret: secret!,
        read: (path) => new Uint8Array(readFileSync(resolve(folder, path))),
        ...(values.concurrency && { concurrency: Number(values.concurrency) }),
      },
      new Date(),
    );
    const names = await providers(db);
    const name = (id: string) => names.find((p) => p.id === id)?.name ?? id;
    const markdown = renderSpokenReport(report, {
      speechName: name(speech.providerId),
      speechModel: speech.model,
      judgeName: name(values.provider!),
      judgeModel: values.model!,
      promptVersion: values.prompt!,
    });
    if (values.out) writeFileSync(values.out, markdown);
    else process.stdout.write(markdown);
  } finally {
    await close();
  }
  process.exit(0);
}

if (values.sheet) {
  if (!values.out) fail("usage: calibrate --sheet --set <file or folder>… --out <sheet.jsonl>");
  const sheet = sheetOf(set, (key) => CRITERIA.get(key)?.question, TUTOR_CHECKS);
  writeLines(values.out!, sheet);
  process.stdout.write(`Wrote ${sheet.length} texts to read blind, without their plans.\n`);
  process.exit(0);
}

if (values.merge) {
  if (!values.by) fail("usage: calibrate --merge <answers.jsonl> --by <blind judge> --set <file or folder>…");
  const answers = parseAnswers(readFileSync(values.merge, "utf8"));
  const known = new Set(set.map((t) => t.id));
  const stray = answers.filter((a) => !known.has(a.id)).map((a) => a.id);
  if (stray.length) fail(`answers to texts not in the set: ${stray.slice(0, 10).join(", ")}`);
  let changed = 0;
  for (const s of sets) {
    const n = mergeAnswers(s.lines, answers, values.by!, TUTOR_CHECKS);
    if (n > 0)
      writeLines(
        s.file,
        s.lines.map((l) => l.raw),
      );
    changed += n;
  }
  const merged = sets.flatMap((s) => s.lines.map((l) => l.gold));
  const agreement = blindAgreement(merged);
  const gold = goldLabels(merged, new Set(CRITERIA.keys()));
  const lines = [
    `Merged answers into ${changed} texts.`,
    "",
    "| Criterion | Read blind | Agree with the plan | Unclear |",
    "| :--- | ---: | ---: | :--- |",
    ...agreement.map(
      (a) => `| ${a.key} | ${a.read} | ${Math.round((a.agreed / a.read) * 100)}% | ${a.unclear ? "review the question" : ""} |`,
    ),
    "",
    gold.open.length ? `To settle (${gold.open.length}): ${gold.open.map((o) => `${o.id} on ${o.key}`).join(", ")}` : "Nothing to settle.",
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
  process.exit(0);
}

if (values.tutors) {
  if (!url) fail("usage: DATABASE_URL=… calibrate --tutors --set <transcripts.jsonl>…");
  const { db, close } = connect(url!);
  try {
    const results = await recordTutorCalibrations(db, set, new Date());
    if (results.length === 0) fail("no transcript of the set has its tutor checks read");
    const names = await providers(db);
    process.stdout.write(renderTutorReport(results, (id) => names.find((p) => p.id === id)?.name ?? id));
  } finally {
    await close();
  }
  process.exit(0);
}

if (!url || !secret || !values.provider || !values.model || !values.prompt)
  fail(
    "usage: DATABASE_URL=… AI_KEYS_SECRET=… calibrate --provider <provider id> --model <model> --prompt <prompt version> --set <file or folder>… [--concurrency <n>] [--out <file>]",
  );
const unknown = [...new Set(set.flatMap((t) => Object.keys(t.intended)))].filter((k) => !CRITERIA.has(k));
if (unknown.length) fail(`no criterion ${unknown.join(", ")}`);
const { db, close } = connect(url!);
try {
  const report = await runJudgeCalibration(
    db,
    {
      providerId: values.provider!,
      model: values.model!,
      promptVersion: values.prompt!,
      set,
      criteria: [...CRITERIA.values()],
      aiKeysSecret: secret!,
      ...(values.concurrency && { concurrency: Number(values.concurrency) }),
    },
    new Date(),
  );
  const name = (await providers(db)).find((p) => p.id === values.provider)?.name ?? values.provider!;
  const markdown = renderJudgeReport(report, { providerName: name, model: values.model!, promptVersion: values.prompt! });
  if (values.out) writeFileSync(values.out, markdown);
  else process.stdout.write(markdown);
} finally {
  await close();
}
