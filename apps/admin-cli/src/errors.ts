import { Code, ConnectError } from "@connectrpc/connect";

/** EXIT is the process exit code of each outcome. */
export const EXIT = { ok: 0, usage: 2, auth: 3, notFound: 4, server: 5 } as const;

/** ExitCode is one of the exit codes in EXIT. */
export type ExitCode = (typeof EXIT)[keyof typeof EXIT];

/** CliError is a failure the command line reports as one JSON line on stderr and an exit code. */
export class CliError extends Error {
  /** code is a short machine-readable name of the failure, such as "usage" or "not_signed_in". */
  readonly code: string;
  /** exit is the process exit code. */
  readonly exit: ExitCode;
  /** hint says what to do next, when there is something to do. */
  readonly hint: string | undefined;

  constructor(message: string, code: string, exit: ExitCode, hint?: string) {
    super(message);
    this.code = code;
    this.exit = exit;
    this.hint = hint;
  }
}

/** LOGIN_HINT is the hint of every authentication failure. */
export const LOGIN_HINT = "run ga-admin login";

/** usageError is a failure of the command line's arguments; hint names the help to read. */
export const usageError = (message: string, command?: string) =>
  new CliError(message, "usage", EXIT.usage, `see ga-admin ${command ? `${command} ` : ""}--help`);

/** authError is a failure to be signed in as an administrator. */
export const authError = (message: string, code = "unauthenticated") => new CliError(message, code, EXIT.auth, LOGIN_HINT);

/**
 * toCliError maps any thrown value to a CliError. A Connect error maps by its code: unauthenticated and permission
 * denied to the auth exit code, not found to the not-found exit code (or, when notFoundIsAuth, to auth: the admin
 * service answers not found to anyone who is not an administrator), invalid argument to usage, anything else to server.
 */
export function toCliError(error: unknown, notFoundIsAuth = false): CliError {
  if (error instanceof CliError) return error;
  if (error instanceof ConnectError) {
    const message = error.rawMessage || error.message;
    switch (error.code) {
      case Code.Unauthenticated:
        return authError(message || "not signed in or the session has ended");
      case Code.PermissionDenied:
        return authError(message || "not allowed", "permission_denied");
      case Code.NotFound:
        return notFoundIsAuth
          ? authError("not an administrator, or the session has ended", "not_admin")
          : new CliError(message || "not found", "not_found", EXIT.notFound);
      case Code.InvalidArgument:
        return new CliError(message, "invalid_argument", EXIT.usage);
      default:
        return new CliError(message || "server error", Code[error.code].replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase(), EXIT.server);
    }
  }
  const message = error instanceof Error ? error.message : String(error);
  return new CliError(message, "network", EXIT.server, "check --api and the network");
}
