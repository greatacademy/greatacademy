import { decryptSecret } from "@ga/api";
import { type Db, type NewCall, prices, providers, recordCalls } from "@ga/db";
import {
  type Configured,
  type CriterionDef,
  callCost,
  configure,
  gatewayHeaders,
  JudgeRejected,
  judge,
  type ProviderConfig,
} from "@ga/judge";

import type { ScoredText } from "./agreement.ts";

/** TRIES is how many times a text is sent to a route before it counts as not judged. */
export const TRIES = 2;

/** RouteRef names a judgment route: a provider in the console, a model and a prompt version. */
export interface RouteRef {
  readonly providerId: string;
  readonly model: string;
  readonly promptVersion: string;
}

/** Usage is what a run took; cost is at the model's price in the console, and zero without one. */
export interface Usage {
  input: number;
  output: number;
  cost: number;
}

/** OpenRoute judges texts through one route and keeps its calls until they are recorded. */
export interface OpenRoute {
  readonly name: string;
  readonly priced: boolean;
  readonly usage: Usage;
  /** label is whether the route finds the criterion met in the text, tried TRIES times, with the reason when it never judged it. */
  label(
    task: ScoredText["task"],
    criterion: CriterionDef,
    text: string,
    meta?: Record<string, string>,
  ): Promise<{ met: boolean } | { reason: string }>;
  /** record writes the calls made so far as calibration calls, so that the run counts against the vendor's budget. */
  record(): Promise<void>;
}

const reasonOf = (e: unknown) => (e instanceof Error && "reason" in e ? String(e.reason) : "error");

/** openRoute opens a judgment route with the provider's key, as the API server does. */
export async function openRoute(
  db: Db,
  ref: RouteRef,
  aiKeysSecret: string,
  at: Date,
  connect: (config: ProviderConfig, model: string) => Configured = configure,
): Promise<OpenRoute> {
  const p = (await providers(db)).find((x) => x.id === ref.providerId);
  if (!p) throw new Error(`no provider ${ref.providerId}`);
  if (!p.keyCipher) throw new Error(`provider ${p.name} has no key`);
  const config: ProviderConfig = {
    id: p.id,
    name: p.name,
    api: p.api,
    baseUrl: p.baseUrl,
    apiKey: await decryptSecret(aiKeysSecret, p.keyCipher),
  };
  const { models, model, gateway } = connect(config, ref.model);
  const price = (await prices(db)).find((x) => x.providerId === p.id && x.model === ref.model);
  const calls: NewCall[] = [];
  const usage: Usage = { input: 0, output: 0, cost: 0 };
  const call = (tokens: { input: number; output: number } | undefined, ok: boolean) => {
    const cost = tokens && price ? callCost(tokens, price) : 0;
    calls.push({
      providerId: p.id,
      model: ref.model,
      use: "calibration",
      learnerId: null,
      inputTokens: tokens?.input ?? 0,
      outputTokens: tokens?.output ?? 0,
      cost,
      ok,
      at,
    });
    if (tokens) {
      usage.input += tokens.input;
      usage.output += tokens.output;
      usage.cost += cost;
    }
  };
  return {
    name: p.name,
    priced: price !== undefined,
    usage,
    async label(task, criterion, text, meta = {}) {
      let reason = "";
      for (let k = 0; k < TRIES; k++) {
        try {
          const v = await judge(
            models,
            model,
            { task, criteria: [criterion], text, promptVersion: ref.promptVersion },
            gateway
              ? {
                  headers: gatewayHeaders({
                    use: "calibration",
                    criteria: `${criterion.id}@${criterion.version}`,
                    prompt: ref.promptVersion,
                    ...meta,
                  }),
                }
              : {},
          );
          call(v.usage, true);
          return { met: v.criteria[0]!.met };
        } catch (e) {
          call(e instanceof JudgeRejected ? e.usage : undefined, false);
          reason = reasonOf(e);
        }
      }
      return { reason };
    },
    async record() {
      await recordCalls(db, calls.splice(0));
    },
  };
}

/** pool runs work on each index below n, at most concurrency at a time, in order of index. */
export async function pool(n: number, concurrency: number, work: (i: number) => Promise<void>): Promise<void> {
  let next = 0;
  const worker = async () => {
    while (next < n) await work(next++);
  };
  await Promise.all(Array.from({ length: Math.max(1, concurrency) }, worker));
}
