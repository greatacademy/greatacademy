import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

/** DEFAULT_API is the API server used when neither --api nor GA_API_URL names one. */
export const DEFAULT_API = "https://greatacademy.dev";

/** Credential is what a sign-in stores for one API server. Times are ISO strings. */
export interface Credential {
  /** token is the signed bearer token; it is never printed. */
  readonly token: string;
  readonly email: string;
  readonly expires_at: string;
}

/** CredentialFile is the file of credentials, keyed by API URL. */
export type CredentialFile = Record<string, Credential>;

/** normalizeApi trims an API URL's trailing slashes, so that one server has one key. */
export const normalizeApi = (url: string) => url.trim().replace(/\/+$/, "");

/** resolveApi picks the API URL: the flag, then GA_API_URL, then DEFAULT_API. */
export function resolveApi(flag: string | undefined, env: Readonly<Record<string, string | undefined>>): string {
  return normalizeApi(flag || env.GA_API_URL || DEFAULT_API);
}

/** configPath is the file of credentials: greatacademy/admin.json under XDG_CONFIG_HOME, or ~/.config. */
export function configPath(env: Readonly<Record<string, string | undefined>>, home: string): string {
  return join(env.XDG_CONFIG_HOME || join(home, ".config"), "greatacademy", "admin.json");
}

/** readCredentials reads the file of credentials; a missing or unreadable file holds none. */
export function readCredentials(path: string): CredentialFile {
  if (!existsSync(path)) return {};
  try {
    const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as CredentialFile) : {};
  } catch {
    return {};
  }
}

/** writeCredentials writes the file of credentials readable by its owner only (0600, in a 0700 directory). */
export function writeCredentials(path: string, file: CredentialFile): void {
  const dir = dirname(path);
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  chmodSync(dir, 0o700);
  writeFileSync(path, `${JSON.stringify(file, null, 2)}\n`, { mode: 0o600 });
  chmodSync(path, 0o600);
}

/** getCredential returns the credential stored for an API URL. */
export const getCredential = (path: string, api: string): Credential | undefined => readCredentials(path)[normalizeApi(api)];

/** setCredential stores or, given undefined, removes the credential of an API URL, keeping the others. */
export function setCredential(path: string, api: string, credential: Credential | undefined): void {
  const file = readCredentials(path);
  const key = normalizeApi(api);
  if (credential) file[key] = credential;
  else delete file[key];
  writeCredentials(path, file);
}
