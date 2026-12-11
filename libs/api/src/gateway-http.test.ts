import { Code, ConnectError } from "@connectrpc/connect";
import { compileMath } from "@ga/content-math";
import { describe, expect, it } from "vitest";

import { gatewayHandler, remoteGateway } from "./gateway-http.ts";
import { localGateway, Registry } from "./registry.ts";

const local = localGateway(compileMath());
const remote = remoteGateway("http://subject-math:8080", gatewayHandler(local));

describe("remoteGateway", () => {
  it("serves what the local gateway serves", async () => {
    const manifest = await local.manifest();
    expect(await remote.manifest()).toEqual(manifest);
    const topic = manifest.topics[5]!;
    const ref = { topic: topic.id, kp: 0, seed: 7 };
    const [problem] = await local.problems([ref]);
    expect(await remote.problems([ref])).toEqual([problem]);
    expect(await remote.lesson(topic.id, 0)).toEqual(await local.lesson(topic.id, 0));
    const response = (problem as { canonical?: string }).canonical ?? "";
    expect(await remote.judge(ref, response)).toEqual(await local.judge(ref, response));
  });

  it("opens a registry like the local gateway", async () => {
    const [a, b] = await Promise.all([Registry.open([local]), Registry.open([remote])]);
    expect(b.listings).toEqual(a.listings);
  });

  it("throws a failure again, with the code of a ConnectError", async () => {
    await expect(remote.lesson("no-such-topic", 0)).rejects.toThrow();
    const failing = remoteGateway(
      "http://x",
      gatewayHandler({
        ...local,
        passage: async () => {
          throw new ConnectError("no passage", Code.NotFound);
        },
      }),
    );
    await expect(failing.passage("p")).rejects.toMatchObject({ code: Code.NotFound, rawMessage: "no passage" });
  });

  it("answers an unknown method with 404", async () => {
    const response = await gatewayHandler(local)(new Request("http://x/gateway/nothing", { method: "POST", body: "{}" }));
    expect(response.status).toBe(404);
  });
});
