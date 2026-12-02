import { authError, CliError, EXIT } from "./errors.ts";

/** CLIENT_ID is the client the server accepts device sign-ins from. */
export const CLIENT_ID = "ga-admin-cli";

/** SESSION_LIFE is how long a command-line session lasts from its sign-in, in milliseconds: thirty days. */
export const SESSION_LIFE = 30 * 24 * 60 * 60 * 1000;

const GRANT_TYPE = "urn:ietf:params:oauth:grant-type:device_code";

/** DeviceCode is the server's answer to the start of a device sign-in (RFC 8628). */
export interface DeviceCode {
  readonly device_code: string;
  readonly user_code: string;
  readonly verification_uri: string;
  readonly verification_uri_complete: string;
  /** expires_in is in seconds. */
  readonly expires_in: number;
  /** interval is the seconds to wait between polls. */
  readonly interval: number;
}

/** LoginIo is what a sign-in needs from the outside world, injectable for tests. */
export interface LoginIo {
  readonly fetch: typeof globalThis.fetch;
  readonly now: () => number;
  readonly sleep: (ms: number) => Promise<void>;
}

const post = (io: LoginIo, url: string, body: unknown, headers: Record<string, string> = {}) =>
  io.fetch(url, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) });

const network = (error: unknown) =>
  error instanceof CliError ? error : new CliError((error as Error).message, "network", EXIT.server, "check --api and the network");

/** requestDeviceCode starts a device sign-in. */
export async function requestDeviceCode(io: LoginIo, api: string): Promise<DeviceCode> {
  let res: Response;
  try {
    res = await post(io, `${api}/api/auth/device/code`, { client_id: CLIENT_ID });
  } catch (error) {
    throw network(error);
  }
  if (!res.ok) throw new CliError(`device code refused: HTTP ${res.status}`, "server", EXIT.server);
  const code = (await res.json()) as DeviceCode;
  return { ...code, interval: code.interval || 5, expires_in: code.expires_in || 600 };
}

/**
 * pollForToken polls until the sign-in is approved and returns the signed token of the set-auth-token header (the
 * body's access_token is unsigned and refused). It waits interval seconds before each poll, five more after slow_down,
 * and fails when the code expires or the sign-in is denied.
 */
export async function pollForToken(io: LoginIo, api: string, code: DeviceCode): Promise<string> {
  const deadline = io.now() + code.expires_in * 1000;
  let interval = code.interval;
  while (io.now() < deadline) {
    await io.sleep(interval * 1000);
    let res: Response;
    try {
      res = await post(io, `${api}/api/auth/device/token`, { grant_type: GRANT_TYPE, device_code: code.device_code, client_id: CLIENT_ID });
    } catch (error) {
      throw network(error);
    }
    if (res.ok) {
      const token = res.headers.get("set-auth-token");
      if (!token) throw new CliError("the server sent no set-auth-token header", "server", EXIT.server);
      return token;
    }
    const body = (await res.json().catch(() => ({}))) as { error?: string; error_description?: string };
    switch (body.error) {
      case "authorization_pending":
        continue;
      case "slow_down":
        interval += 5;
        continue;
      case "expired_token":
        throw authError("the code expired before it was approved", "expired_token");
      case "access_denied":
        throw authError("the sign-in was denied", "access_denied");
      default:
        throw new CliError(body.error_description || body.error || `HTTP ${res.status}`, body.error || "server", EXIT.server);
    }
  }
  throw authError("the code expired before it was approved", "expired_token");
}

/** signOut ends the session of a token on the server. */
export async function signOut(io: LoginIo, api: string, token: string): Promise<void> {
  let res: Response;
  try {
    res = await post(io, `${api}/api/auth/sign-out`, {}, { authorization: `Bearer ${token}`, origin: api });
  } catch (error) {
    throw network(error);
  }
  if (!res.ok && res.status !== 401) throw new CliError(`sign-out failed: HTTP ${res.status}`, "server", EXIT.server);
}
