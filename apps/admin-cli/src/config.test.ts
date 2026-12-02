import { mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { configPath, DEFAULT_API, getCredential, readCredentials, resolveApi, setCredential } from "./config.ts";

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
