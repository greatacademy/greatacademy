import { describe, expect, it } from "vitest";

import { type DeviceCode, pollForToken, requestDeviceCode } from "./auth.ts";
import { CliError, EXIT } from "./errors.ts";
import { fakeIo, json } from "./testing.ts";

const API = "http://api.test";
const code: DeviceCode = {
  device_code: "dev",
  user_code: "ABCD-EFGH",
  verification_uri: `${API}/device`,
  verification_uri_complete: `${API}/device?user_code=ABCD-EFGH`,
  expires_in: 600,
  interval: 5,
};

describe("requestDeviceCode", () => {
  it("asks for a code as the admin command line", async () => {
    const f = fakeIo({ "/api/auth/device/code": () => json(code) });
    expect(await requestDeviceCode(f.io, API)).toEqual(code);
    expect(f.calls[0]!.body).toEqual({ client_id: "ga-admin-cli" });
  });
});

describe("pollForToken", () => {
  it("waits while pending, slows down when told, and returns the signed header token, not access_token", async () => {
    const f = fakeIo({
      "/api/auth/device/token": [
        () => json({ error: "authorization_pending" }, 400),
        () => json({ error: "slow_down" }, 400),
        () => json({ error: "authorization_pending" }, 400),
        () => json({ access_token: "raw", token_type: "Bearer" }, 200, { "set-auth-token": "raw.signed" }),
      ],
    });
    expect(await pollForToken(f.io, API, code)).toBe("raw.signed");
    expect(f.sleeps).toEqual([5000, 5000, 10000, 10000]);
    expect(f.calls[0]!.body).toEqual({
      grant_type: "urn:ietf:params:oauth:grant-type:device_code",
      device_code: "dev",
      client_id: "ga-admin-cli",
    });
  });

  it("fails with the auth exit code when denied or expired", async () => {
    for (const error of ["access_denied", "expired_token"]) {
      const f = fakeIo({ "/api/auth/device/token": () => json({ error }, 400) });
      await expect(pollForToken(f.io, API, code)).rejects.toMatchObject({ exit: EXIT.auth, code: error });
    }
  });

  it("gives up when the code's life runs out", async () => {
    const f = fakeIo({ "/api/auth/device/token": () => json({ error: "authorization_pending" }, 400) });
    await expect(pollForToken(f.io, API, { ...code, expires_in: 12 })).rejects.toMatchObject({ code: "expired_token" });
    expect(f.sleeps).toEqual([5000, 5000, 5000]);
  });

  it("fails when the header is missing", async () => {
    const f = fakeIo({ "/api/auth/device/token": () => json({ access_token: "raw" }) });
    const e = await pollForToken(f.io, API, code).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(CliError);
    expect((e as CliError).exit).toBe(EXIT.server);
  });
});
