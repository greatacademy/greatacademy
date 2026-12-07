import { Code, ConnectError } from "@connectrpc/connect";
import { resource, signal } from "nsh";

import { language } from "./i18n.ts";
import { netFetch } from "./net.ts";
import { privacy, SITE_URL } from "./rpc.ts";
import { setToken, token } from "./session.ts";

/** AgeAnswer is what the age question collects; it is sent to the server, which keeps only the band. */
export interface AgeAnswer {
  readonly country: string;
  readonly birthYear: number;
  readonly birthMonth: number;
}

/** AuthError is a refusal from the account service, with its code for wording it. */
export class AuthError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

/** post calls the account service; captcha is the Turnstile token that sign-in, sign-up and password reset ask for. */
async function post(path: string, body: unknown, captcha?: string): Promise<Response> {
  // better-auth checks Origin once a request carries a cookie, which the platform's network stack may add.
  // Accept-Language picks the language of the email better-auth sends, such as the link to reset a password.
  const headers: Record<string, string> = { "Content-Type": "application/json", Origin: SITE_URL, "Accept-Language": language() };
  const current = token();
  if (current) headers.Authorization = `Bearer ${current}`;
  if (captcha) headers["x-captcha-response"] = captcha;
  return netFetch(`${SITE_URL}/api/auth${path}`, { method: "POST", headers, body: JSON.stringify(body) });
}

/** refusal is the AuthError of a response the account service refused; its rate limit answers 429 without a code. */
async function refusal(response: Response): Promise<AuthError> {
  const data = (await response.json().catch(() => ({}))) as { code?: string; message?: string };
  return new AuthError(data.code ?? (response.status === 429 ? "TOO_MANY_REQUESTS" : ""), data.message ?? "");
}

async function startSession(path: string, body: unknown, captcha?: string): Promise<void> {
  const response = await post(path, body, captcha);
  if (!response.ok) throw await refusal(response);
  const issued = response.headers.get("set-auth-token");
  if (!issued) throw new AuthError("", "no session token");
  setToken(issued);
}

/** signIn starts a session with an email address or a username, given a Turnstile token (screens/Turnstile.tsx). */
export function signIn(login: string, password: string, captcha: string): Promise<void> {
  const name = login.trim();
  return name.includes("@")
    ? startSession("/sign-in/email", { email: name, password }, captcha)
    : startSession("/sign-in/username", { username: name, password }, captcha);
}

/** sendSignInCode emails a code that signs in to the address's account, if it has one; it takes a Turnstile token. */
export async function sendSignInCode(email: string, captcha: string): Promise<void> {
  const response = await post("/email-otp/send-verification-otp", { email: email.trim(), type: "sign-in" }, captcha);
  if (!response.ok) throw await refusal(response);
}

/** signInWithCode starts a session with a code sendSignInCode emailed, which also verifies the address. */
export function signInWithCode(email: string, code: string): Promise<void> {
  return startSession("/sign-in/email-otp", { email: email.trim(), otp: code.replace(/\s+/g, "") });
}

// While sign-up stores the age answer, the new account's access waits, since it would still say to answer.
const settingUp = signal(false);

/**
 * signUp creates an account with a name and a username, starts its session and stores the age answer; if that fails,
 * the account answers again on the age page. It takes a Turnstile token, as signIn does.
 */
export async function signUp(
  name: string,
  username: string,
  email: string,
  password: string,
  age: AgeAnswer,
  captcha: string,
): Promise<void> {
  settingUp.set(true);
  try {
    await startSession("/sign-up/email", { name, username, displayUsername: username, email: email.trim(), password }, captcha);
    await privacy.setAge(age).catch(() => undefined);
  } finally {
    settingUp.set(false);
  }
}

/** requestPasswordReset asks for an email with a link to choose a new password, which opens on the web; it takes a Turnstile token. */
export async function requestPasswordReset(email: string, captcha: string): Promise<void> {
  const response = await post("/request-password-reset", { email: email.trim(), redirectTo: `${SITE_URL}/reset-password` }, captcha);
  if (!response.ok) throw await refusal(response);
}

/**
 * deleteAccount deletes the signed-in account for good, once its password is confirmed, and signs out on the device. An
 * account without a password, as one made with Google or Apple on the web, passes none and must have signed in lately.
 */
export async function deleteAccount(password: string): Promise<void> {
  const response = await post("/delete-user", password ? { password } : {});
  if (!response.ok) throw await refusal(response);
  setToken(null);
}

/** signOut ends the session on the server when it can, and always on the device. */
export async function signOut(): Promise<void> {
  await post("/sign-out", {}).catch(() => undefined);
  setToken(null);
}

/** access is what the signed-in person may do now; a session the server no longer accepts signs out. */
export const access = resource(
  () => !settingUp() && token(),
  async (_, { signal }) => {
    try {
      return await privacy.getAccess({}, { signal });
    } catch (error) {
      if (ConnectError.from(error).code === Code.Unauthenticated) setToken(null);
      throw error;
    }
  },
);

/** SessionUser is what the account service says about the signed-in person. */
export interface SessionUser {
  readonly name: string;
  readonly email: string;
  readonly emailVerified: boolean;
}

/** sessionUser is the signed-in person's name and email address, as the account service has them. */
export const sessionUser = resource(
  () => token(),
  async (current, { signal }): Promise<SessionUser | null> => {
    const response = await netFetch(`${SITE_URL}/api/auth/get-session`, {
      headers: { Authorization: `Bearer ${current}`, Origin: SITE_URL },
      signal,
    });
    if (!response.ok) throw new AuthError("", `get-session ${response.status}`);
    const data = (await response.json().catch(() => null)) as { user?: SessionUser } | null;
    return data?.user ?? null;
  },
);

/** hasPassword is whether the signed-in account has a password, which accounts made with Google or Apple may lack. */
export const hasPassword = resource(
  () => token(),
  async (current, { signal }): Promise<boolean> => {
    const response = await netFetch(`${SITE_URL}/api/auth/list-accounts`, {
      headers: { Authorization: `Bearer ${current}`, Origin: SITE_URL },
      signal,
    });
    if (!response.ok) return true;
    const accounts = (await response.json().catch(() => [])) as { providerId?: string }[];
    return accounts.some((a) => a.providerId === "credential");
  },
);

async function call(path: string, body: unknown): Promise<Response> {
  const response = await post(path, body);
  if (!response.ok) throw await refusal(response);
  return response;
}

/** changeName changes the signed-in person's name. */
export async function changeName(name: string): Promise<void> {
  await call("/update-user", { name: name.trim() });
  sessionUser.refetch();
}

/** changePassword changes the password once the current one is confirmed, and signs out the account's other devices. */
export async function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  const response = await call("/change-password", { currentPassword, newPassword, revokeOtherSessions: true });
  // Revoking the other sessions starts a new one for this device.
  const issued = response.headers.get("set-auth-token");
  if (issued) setToken(issued);
}

/** sendVerification sends the email that verifies the signed-in person's address again; its link opens path on the site. */
export async function sendVerification(email: string, path = "/settings"): Promise<void> {
  await call("/send-verification-email", { email, callbackURL: `${SITE_URL}${path}` });
}
