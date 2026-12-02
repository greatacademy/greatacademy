import { Code, ConnectError } from "@connectrpc/connect";
import { describe, expect, it } from "vitest";

import { CliError, EXIT, toCliError } from "./errors.ts";

describe("toCliError", () => {
  it("maps Connect codes to exit codes", () => {
    expect(toCliError(new ConnectError("x", Code.Unauthenticated))).toMatchObject({ exit: EXIT.auth, hint: "run ga-admin login" });
    expect(toCliError(new ConnectError("x", Code.PermissionDenied)).exit).toBe(EXIT.auth);
    expect(toCliError(new ConnectError("no report", Code.NotFound))).toMatchObject({ exit: EXIT.notFound, code: "not_found" });
    expect(toCliError(new ConnectError("x", Code.NotFound), true)).toMatchObject({ exit: EXIT.auth, code: "not_admin" });
    expect(toCliError(new ConnectError("bad", Code.InvalidArgument)).exit).toBe(EXIT.usage);
    expect(toCliError(new ConnectError("down", Code.Unavailable))).toMatchObject({ exit: EXIT.server, code: "unavailable" });
    expect(toCliError(new ConnectError("x", Code.FailedPrecondition)).code).toBe("failed_precondition");
  });

  it("maps other failures to the server exit code and keeps CliErrors", () => {
    expect(toCliError(new TypeError("fetch failed"))).toMatchObject({ exit: EXIT.server, code: "network" });
    const e = new CliError("m", "c", EXIT.usage);
    expect(toCliError(e)).toBe(e);
  });
});
