import { describe, expect, it } from "vitest";

import { commandOf, parseCommandLine, parseInteger, parseSince } from "./args.ts";
import { CliError, EXIT } from "./errors.ts";

const usage = (f: () => unknown) => {
  try {
    f();
  } catch (error) {
    expect(error).toBeInstanceOf(CliError);
    expect((error as CliError).exit).toBe(EXIT.usage);
    return error as CliError;
  }
  throw new Error("expected a usage error");
};

describe("commandOf", () => {
  it("finds a command and a subcommand, wherever the flags are", () => {
    expect(commandOf(["reports", "list", "--limit", "5"])).toEqual({ name: "reports list", rest: ["--limit", "5"] });
    expect(commandOf(["--api", "http://x", "reports", "show", "abc"])).toEqual({
      name: "reports show",
      rest: ["--api", "http://x", "abc"],
    });
    expect(commandOf(["--format=table", "whoami"])).toEqual({ name: "whoami", rest: ["--format=table"] });
    expect(commandOf([])).toEqual({ name: "help", rest: [] });
    expect(commandOf(["nope"])).toBeUndefined();
    expect(commandOf(["reports", "nope"])).toBeUndefined();
  });
});

describe("parseCommandLine", () => {
  it("parses flags, positionals and the global flags", () => {
    const p = parseCommandLine(["reports", "list", "--status", "fixed", "--kind", "typo", "--format", "table", "--api", "http://a/"]);
    expect(p.command).toBe("reports list");
    expect(p.flags.status).toBe("fixed");
    expect(p.flags.kind).toBe("typo");
    expect(p.format).toBe("table");
    expect(p.api).toBe("http://a/");
    expect(parseCommandLine(["reports", "resolve", "a", "b", "--status", "fixed"]).positionals).toEqual(["a", "b"]);
  });

  it("refuses unknown flags with a hint at the command's help", () => {
    const e = usage(() => parseCommandLine(["reports", "list", "--bogus"]));
    expect(e.hint).toBe("see ga-admin reports list --help");
    expect(e.message).toContain("--bogus");
  });

  it("refuses values outside a flag's choices, and missing or extra arguments", () => {
    expect(usage(() => parseCommandLine(["reports", "list", "--kind", "bad"])).message).toContain("wrong-verdict");
    expect(usage(() => parseCommandLine(["reports", "stats", "--by", "learner"])).message).toContain("--by");
    expect(usage(() => parseCommandLine(["reports", "show"])).message).toContain("<id>");
    expect(usage(() => parseCommandLine(["whoami", "extra"])).message).toContain("extra");
    expect(usage(() => parseCommandLine(["content", "problem", "c", "t", "0"])).message).toContain("<seed>");
    expect(usage(() => parseCommandLine(["frobnicate"])).message).toContain("frobnicate");
  });

  it("lets --help through without the arguments, and shows a group's commands", () => {
    expect(parseCommandLine(["reports", "show", "--help"]).help).toBe(true);
    const group = parseCommandLine(["reports"]);
    expect(group.command).toBe("help");
    expect(group.positionals).toEqual(["reports"]);
  });
});

describe("parseSince", () => {
  const now = Date.parse("2026-12-02T12:00:00Z");
  it("reads spans back from now", () => {
    expect(parseSince("30m", now)).toBe(now - 30 * 60_000);
    expect(parseSince("24h", now)).toBe(now - 86_400_000);
    expect(parseSince("7d", now)).toBe(now - 7 * 86_400_000);
    expect(parseSince("2w", now)).toBe(now - 14 * 86_400_000);
  });
  it("reads ISO times", () => {
    expect(parseSince("2026-11-01", now)).toBe(Date.parse("2026-11-01"));
    expect(parseSince("2026-11-01T08:30:00Z", now)).toBe(Date.parse("2026-11-01T08:30:00Z"));
  });
  it("refuses anything else", () => {
    usage(() => parseSince("yesterday", now));
    usage(() => parseSince("7", now));
    usage(() => parseSince("2026-13-45", now));
  });
});

describe("parseInteger", () => {
  it("reads whole numbers within bounds", () => {
    expect(parseInteger("--limit", "20", 1, 200)).toBe(20);
    usage(() => parseInteger("--limit", "0", 1, 200));
    usage(() => parseInteger("--limit", "2.5", 1, 200));
    usage(() => parseInteger("--limit", "x", 1, 200));
  });
});
