import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { parseArgs } from "node:util";

import { english } from "@ga/content-english";
import { connect, providers } from "@ga/db";
import { criterionById as chineseCriterion, WRITING_CRITERIA as chineseWriting, LEVEL_WRITING_CRITERIA } from "@ga/subject-chinese";
import { CONVERSATION_CRITERIA, WRITING_CRITERIA as englishCriteria, criterionById as englishCriterion } from "@ga/subject-english";

import { parseScoredSet } from "./agreement.ts";
import { renderReport, renderRouteReport, runCalibration, runRouteCalibration } from "./calibrate.ts";
import { renderReferenceReport, scoreByReferences } from "./references.ts";
import { parseSpeechSet, renderSpeechReport, runSpeechCalibration } from "./speech.ts";
import { writeTranscripts } from "./transcripts.ts";

// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --provider <id> --model <model> --prompt writing-1 --set scored.jsonl [--criterion w4-topic-sentence@1]`
// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --score --reference <provider id>/<model>/<prompt> --reference … --set planned.jsonl --out scored.jsonl`
// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --speech stt:en-US --provider <id> --model default --set clips.jsonl`
// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --transcripts --writer <provider id>/<model> --tutor <provider id>/<model>/<prompt> --per 30 --out planned.jsonl`
const { values } = parseArgs({
  options: {
    speech: { type: "string" },
    transcripts: { type: "boolean" },
    writer: { type: "string" },
    tutor: { type: "string" },
    per: { type: "string" },
    conversation: { type: "string", multiple: true },
    score: { type: "boolean" },
    reference: { type: "string", multiple: true },
    criterion: { type: "string" },
    again: { type: "boolean" },
    provider: { type: "string" },
    model: { type: "string" },
    prompt: { type: "string" },
    set: { type: "string" },
    concurrency: { type: "string" },
    out: { type: "string" },
  },
});
const url = process.env.DATABASE_URL;
const secret = process.env.AI_KEYS_SECRET;
if (values.speech) {
  const [use, language] = values.speech.split(":");
  if (!url || !secret || (use !== "stt" && use !== "pronunciation") || !language || !values.provider || !values.model || !values.set) {
    console.error(
      "usage: DATABASE_URL=… AI_KEYS_SECRET=… calibrate --speech <stt|pronunciation>:<language> --provider <provider id> --model <model> --set <clips.jsonl> [--concurrency <n>] [--out <file>]",
    );
    process.exit(1);
  }
  const folder = dirname(resolve(values.set));
  const clips = parseSpeechSet(readFileSync(values.set, "utf8"));
  const { db, close } = connect(url);
  try {
    const reports = await runSpeechCalibration(
      db,
      {
        use,
        language,
        providerId: values.provider,
        model: values.model,
        clips,
        aiKeysSecret: secret,
        read: (path) => new Uint8Array(readFileSync(resolve(folder, path))),
        ...(values.concurrency && { concurrency: Number(values.concurrency) }),
      },
      new Date(),
    );
    const name = (await providers(db)).find((p) => p.id === values.provider)?.name ?? values.provider;
    const model = values.model;
    const markdown = reports.map((r) => renderSpeechReport(r, { providerName: name, model })).join("\n");
    if (values.out) writeFileSync(values.out, markdown);
    else process.stdout.write(markdown);
  } finally {
    await close();
  }
  process.exit(0);
}
if (values.transcripts) {
  const writer = values.writer?.split("/") ?? [];
  const tutor = values.tutor?.split("/") ?? [];
  const per = Number(values.per ?? "0");
  if (!url || !secret || writer.length !== 2 || tutor.length !== 3 || [...writer, ...tutor].some((x) => !x) || !(per >= 1) || !values.out) {
    console.error(
      "usage: DATABASE_URL=… AI_KEYS_SECRET=… calibrate --transcripts --writer <provider id>/<model> --tutor <provider id>/<model>/<prompt> --per <n> --out <planned.jsonl> [--conversation <id>]… [--concurrency <n>]",
    );
    process.exit(1);
  }
  const all = english.conversations ?? [];
  const chosen = values.conversation?.length ? all.filter((c) => values.conversation!.includes(c.id)) : all;
  const unknown = (values.conversation ?? []).filter((id) => !all.some((c) => c.id === id));
  if (unknown.length) {
    console.error(`no conversation ${unknown.join(", ")}`);
    process.exit(1);
  }
  // A conversation's learner is described by the first course that offers it.
  const levels = Object.fromEntries(
    chosen.map((c) => {
      const course = english.courses.find((x) => x.conversations?.includes(c.id));
      return [c.id, course ? `a learner in the course "${course.title.en}"` : "a learner of English"];
    }),
  );
  const { db, close } = connect(url);
  try {
    const report = await writeTranscripts(
      db,
      {
        conversations: chosen,
        levels,
        perConversation: per,
        writer: { providerId: writer[0]!, model: writer[1]! },
        tutor: { providerId: tutor[0]!, model: tutor[1]!, promptVersion: tutor[2]! },
        aiKeysSecret: secret,
        ...(values.concurrency && { concurrency: Number(values.concurrency) }),
      },
      new Date(),
    );
    writeFileSync(values.out, `${report.set.map((t) => JSON.stringify(t)).join("\n")}\n`);
    const cost = report.priced ? `$${(report.usage[0].cost + report.usage[1].cost).toFixed(4)}` : "unknown";
    process.stdout.write(`Wrote ${report.set.length} transcripts of ${chosen.length} conversations; cost ${cost}.\n`);
    if (report.failed.length) process.stdout.write(`Not written: ${report.failed.map((f) => `${f.id} (${f.reason})`).join(", ")}\n`);
  } finally {
    await close();
  }
  process.exit(0);
}
const criterionOf = (key: string) => {
  const [id, version] = key.split("@");
  const c = id ? (englishCriterion(id) ?? chineseCriterion(id)) : undefined;
  return c && c.version === version ? c : undefined;
};
if (values.score) {
  const refs = (values.reference ?? []).map((r) => r.split("/"));
  if (!url || !secret || refs.length !== 2 || refs.some((r) => r.length !== 3 || r.some((x) => !x)) || !values.set || !values.out) {
    console.error(
      "usage: DATABASE_URL=… AI_KEYS_SECRET=… calibrate --score --reference <provider id>/<model>/<prompt> --reference <provider id>/<model>/<prompt> --set <planned.jsonl> --out <scored.jsonl> [--concurrency <n>]",
    );
    process.exit(1);
  }
  const set = parseScoredSet(readFileSync(values.set, "utf8"));
  const keys = [...new Set(set.flatMap((t) => Object.keys(t.intended ?? {})))];
  const unknown = keys.filter((k) => !criterionOf(k));
  if (unknown.length) {
    console.error(`no criterion ${unknown.join(", ")}`);
    process.exit(1);
  }
  const [a, b] = refs.map(([providerId, model, promptVersion]) => ({
    providerId: providerId!,
    model: model!,
    promptVersion: promptVersion!,
  }));
  const { db, close } = connect(url);
  try {
    const report = await scoreByReferences(
      db,
      {
        set,
        criteria: keys.map((k) => criterionOf(k)!),
        references: [a!, b!],
        aiKeysSecret: secret,
        ...(values.concurrency && { concurrency: Number(values.concurrency) }),
      },
      new Date(),
    );
    writeFileSync(values.out, `${report.set.map((t) => JSON.stringify(t)).join("\n")}\n`);
    const names = await providers(db);
    const name = (r: { providerId: string; model: string }) =>
      `${names.find((p) => p.id === r.providerId)?.name ?? r.providerId} ${r.model}`;
    process.stdout.write(renderReferenceReport(report, [name(a!), name(b!)]));
  } finally {
    await close();
  }
  process.exit(0);
}
// Without --criterion, every criterion of the prompt's judge that the set scores is run, less those that passed on the
// route already (--again runs them too), so that one run covers the route.
if (!url || !secret || !values.provider || !values.model || !values.prompt || !values.set) {
  console.error(
    "usage: DATABASE_URL=… AI_KEYS_SECRET=… calibrate --provider <provider id> --model <model> --prompt <prompt version> --set <file.jsonl> [--criterion <id@version>] [--again] [--concurrency <n>] [--out <file>]",
  );
  process.exit(1);
}
const criterion = values.criterion ? criterionOf(values.criterion) : undefined;
if (values.criterion && !criterion) {
  console.error(`no criterion ${values.criterion}`);
  process.exit(1);
}

const set = parseScoredSet(readFileSync(values.set, "utf8"));
const { db, close } = connect(url);
try {
  const route = {
    providerId: values.provider,
    model: values.model,
    promptVersion: values.prompt,
    set,
    aiKeysSecret: secret,
    ...(values.concurrency && { concurrency: Number(values.concurrency) }),
  };
  const name = (await providers(db)).find((p) => p.id === values.provider)?.name ?? values.provider;
  const named = { providerName: name, model: values.model, promptVersion: values.prompt };
  const markdown = criterion
    ? renderReport(await runCalibration(db, { ...route, criterion }, new Date()), named)
    : renderRouteReport(
        await runRouteCalibration(
          db,
          {
            ...route,
            criteria: [...englishCriteria, ...chineseWriting, ...LEVEL_WRITING_CRITERIA, ...CONVERSATION_CRITERIA],
            again: values.again ?? false,
          },
          new Date(),
        ),
        named,
      );
  if (values.out) writeFileSync(values.out, markdown);
  else process.stdout.write(markdown);
} finally {
  await close();
}
