import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { accessPath, accessToken, configPath, DEFAULT_API, getCredential, readCredentials, resolveApi, setCredential } from "./config.ts";

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "ga-admin-config-"));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe("resolveApi", () => {
  it("takes the flag, then GA_API_URL, then the default, without trailing slashes", () => {
    expect(resolveApi("http://localhost:4701/", { GA_API_URL: "http://env" })).toBe("http://localhost:4701");
    expect(resolveApi(undefined, { GA_API_URL: "http://env/" })).toBe("http://env");
    expect(resolveApi(undefined, {})).toBe(DEFAULT_API);
  });
});

describe("configPath", () => {
  it("respects XDG_CONFIG_HOME and falls back to ~/.config", () => {
    expect(configPath({ XDG_CONFIG_HOME: "/x" }, "/home/me")).toBe("/x/greatacademy/admin.json");
    expect(configPath({}, "/home/me")).toBe("/home/me/.config/greatacademy/admin.json");
  });
});

describe("credentials", () => {
  it("are written 0600 in a 0700 directory, keyed by API URL", () => {
    const path = configPath({ XDG_CONFIG_HOME: dir }, "/nowhere");
    setCredential(path, "http://a/", { token: "t1", email: "a@x", expires_at: "2027-01-01T00:00:00.000Z" });
    setCredential(path, "http://b", { token: "t2", email: "b@x", expires_at: "2027-01-01T00:00:00.000Z" });
    expect(statSync(path).mode & 0o777).toBe(0o600);
    expect(statSync(join(dir, "greatacademy")).mode & 0o777).toBe(0o700);
    expect(Object.keys(JSON.parse(readFileSync(path, "utf8")))).toEqual(["http://a", "http://b"]);
    expect(getCredential(path, "http://a")?.token).toBe("t1");

    setCredential(path, "http://a", undefined);
    expect(readCredentials(path)).toEqual({ "http://b": { token: "t2", email: "b@x", expires_at: "2027-01-01T00:00:00.000Z" } });
    expect(statSync(path).mode & 0o777).toBe(0o600);
  });

  it("are empty when the file is missing or broken", () => {
    expect(readCredentials(join(dir, "missing.json"))).toEqual({});
  });
});

describe("accessToken", () => {
  const api = "https://greatacademy.dev";
  const stored = { client_id: "file.access", client_secret: "file-secret" };

  it("takes the environment first, then the file, and none without either", () => {
    const path = accessPath({ XDG_CONFIG_HOME: dir }, "/home");
    expect(path).toBe(join(dir, "greatacademy", "access.json"));
    expect(accessToken({}, path, api)).toBeUndefined();
    writeFileSync(join(dir, "access.json"), JSON.stringify({ [api]: stored }));
    const file = join(dir, "access.json");
    expect(accessToken({}, file, `${api}/`)).toEqual(stored);
    expect(accessToken({}, file, "http://localhost:4701")).toBeUndefined();
    const env = { GA_ACCESS_CLIENT_ID: "env.access", GA_ACCESS_CLIENT_SECRET: "env-secret" };
    expect(accessToken(env, file, api)).toEqual({ client_id: "env.access", client_secret: "env-secret" });
    expect(accessToken({ GA_ACCESS_CLIENT_ID: "env.access" }, file, api)).toEqual(stored);
  });

  it("is none when the file is broken", () => {
    const file = join(dir, "access.json");
    writeFileSync(file, "{");
    expect(accessToken({}, file, api)).toBeUndefined();
  });
});
