import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { parseArgs } from "node:util";

import { connect, providers } from "@ga/db";
import { criterionById as chineseCriterion } from "@ga/subject-chinese";
import { criterionById as englishCriterion } from "@ga/subject-english";

import { parseScoredSet } from "./agreement.ts";
import { renderReport, runCalibration } from "./calibrate.ts";
import { renderReferenceReport, scoreByReferences } from "./references.ts";
import { parseSpeechSet, renderSpeechReport, runSpeechCalibration } from "./speech.ts";

// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --criterion w4-topic-sentence@1 --provider <id> --model <model> --prompt writing-1 --set scored.jsonl`
// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --score --reference <provider id>/<model>/<prompt> --reference … --set planned.jsonl --out scored.jsonl`
// `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --speech stt:en-US --provider <id> --model default --set clips.jsonl`
const { values } = parseArgs({
  options: {
    speech: { type: "string" },
    score: { type: "boolean" },
    reference: { type: "string", multiple: true },
    criterion: { type: "string" },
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
const [id, version] = (values.criterion ?? "").split("@");
if (!url || !secret || !id || !version || !values.provider || !values.model || !values.prompt || !values.set) {
  console.error(
    "usage: DATABASE_URL=… AI_KEYS_SECRET=… calibrate --criterion <id@version> --provider <provider id> --model <model> --prompt <prompt version> --set <file.jsonl> [--concurrency <n>] [--out <file>]",
  );
  process.exit(1);
}
const criterion = criterionOf(`${id}@${version}`);
if (!criterion) {
  console.error(`no criterion ${values.criterion}`);
  process.exit(1);
}

const set = parseScoredSet(readFileSync(values.set, "utf8"));
const { db, close } = connect(url);
try {
  const report = await runCalibration(
    db,
    {
      criterion,
      providerId: values.provider,
      model: values.model,
      promptVersion: values.prompt,
      set,
      aiKeysSecret: secret,
      ...(values.concurrency && { concurrency: Number(values.concurrency) }),
    },
    new Date(),
  );
  const name = (await providers(db)).find((p) => p.id === values.provider)?.name ?? values.provider;
  const markdown = renderReport(report, { providerName: name, model: values.model, promptVersion: values.prompt });
  if (values.out) writeFileSync(values.out, markdown);
  else process.stdout.write(markdown);
} finally {
  await close();
}
