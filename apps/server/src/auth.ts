import { passkey } from "@better-auth/passkey";
import { Code, ConnectError } from "@connectrpc/connect";
import { type ChildAccounts, usernamePattern } from "@ga/api";
import { type Db, isManagedUser, isPlatformAdmin, logChange, markCliSession, schema, soleManagedChildren } from "@ga/db";
import { type BetterAuthPlugin, betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError, createAuthEndpoint, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { setSessionCookie } from "better-auth/cookies";
import { bearer, captcha, deviceAuthorization, emailOTP, username } from "better-auth/plugins";
import { eq } from "drizzle-orm";

import { gmailTwin, isDisposable } from "./addresses.ts";
import type { SendEmail } from "./email.ts";
import { newUsername, type SignInProviders } from "./sign-in.ts";
import { type Locale, requestLocale, resetPasswordEmail, signInCodeEmail, verifyEmail } from "./templates.ts";

/** usernameForm is the form a username is stored and looked up in: Unicode NFC, lowercase. */
const usernameForm = (name: string) => name.trim().normalize("NFC").toLowerCase();

/** CLI_CLIENT is the client id of the admin command line, the one program that may sign in with a device code. */
export const CLI_CLIENT = "ga-admin-cli";

/** CLI_SESSION_LIFE is how long a session of the admin command line lasts from its sign-in, however much it is used. */
export const CLI_SESSION_LIFE = 30 * 24 * 60 * 60 * 1000;

/** DEVICE_REVIEW are the paths where a person signed in on the site reviews a device code: only platform admins may. */
const DEVICE_REVIEW = new Set(["/device", "/device/approve", "/device/deny"]);

/** SEND_CODE is the path that emails a code to sign in with (better-auth's email OTP), which only signs in here. */
const SEND_CODE = "/email-otp/send-verification-otp";

/** SIGN_IN_BY_EMAIL are the paths that find an account by its address, where another spelling of a Gmail mailbox finds it too. */
const SIGN_IN_BY_EMAIL = new Set(["/sign-in/email", "/request-password-reset", SEND_CODE, "/sign-in/email-otp"]);

/**
 * UNUSED_CODES are the paths of better-auth's email OTP besides sending a code and signing in with it: verifying the
 * address and resetting the password keep their links, and the address does not change. They are not found.
 */
const UNUSED_CODES = /^\/(email-otp\/(?!send-verification-otp$)|forget-password\/email-otp$)/;

/** PASSKEY_REGISTRATION are the paths that add a passkey, which an account may do once its address is verified. */
const PASSKEY_REGISTRATION = new Set(["/passkey/generate-register-options", "/passkey/verify-registration"]);

/** CODE_LIFE is how long a code to sign in lasts, in seconds. */
const CODE_LIFE = 10 * 60;

/**
 * TURNSTILE_ENDPOINTS are the paths that ask for a Cloudflare Turnstile token in x-captcha-response: the ones a script
 * would hammer to guess passwords, make accounts or send email. The web and the apps alike show the widget there.
 */
export const TURNSTILE_ENDPOINTS = [
  "/sign-in/email",
  "/sign-in/username",
  "/sign-up/email",
  "/request-password-reset",
  "/email-otp/send-verification-otp",
];

/**
 * AUTH_RATE_LIMIT is better-auth's rate limit, on in production: each address and path has its limits (sign-in and
 * sign-up 3 in 10 seconds, emails 3 a minute, the rest 100 in 10 seconds), counted in the database's rate_limit table so
 * that every pod counts the same requests. Reading the session, which pages do all the time, is not counted.
 */
export const AUTH_RATE_LIMIT = { storage: "database", customRules: { "/get-session": false } } as const;

/**
 * signInMethods answers GET /sign-in-methods with the outside accounts that sign in here, so that the pages show only
 * their buttons: { social: ["google", "apple"] }, each when configured.
 */
const signInMethods = (providers: SignInProviders) =>
  ({
    id: "sign-in-methods",
    endpoints: {
      signInMethods: createAuthEndpoint("/sign-in-methods", { method: "GET" }, async (ctx) =>
        ctx.json({ social: (["google", "apple"] as const).filter((p) => providers[p]) }),
      ),
    },
  }) satisfies BetterAuthPlugin;

/** emailLocale is the language of an email a person asked for: that of their request, else the one they last used, else English. */
const emailLocale = (request: Request | undefined, stored: unknown): Locale =>
  requestLocale(request?.headers) ?? (stored === "zh-CN" || stored === "en" ? stored : "en");

/**
 * createAuth configures better-auth on a request's database. Every account has
 * a name, seen only by the person and their guardians, and a username, which
 * signs in as the email address does and is the learner's name in leagues. A
 * child's account, which a guardian makes, has no real address and signs in
 * with its username only; sessions are cookies on the web and signed bearer tokens in the native apps. Sign-up
 * refuses a throwaway mailbox and a Gmail mailbox an account already has under another spelling, which signs in to
 * that account. A new account is signed in at once but studies only once its address is verified (accessOf in
 * libs/api). A child cannot delete their whole account, and a guardian's
 * deletion takes the accounts of the children only they guard. endPlans stops
 * what the person pays for from renewing before their plans' rows go.
 *
 * The API is served under the site's own /api, so its cookies are the site's. The learner's address is the one
 * Cloudflare's edge saw.
 *
 * In production every path but the session's has better-auth's rate limit by address, counted in the database.
 *
 * Given turnstileSecret, the paths of TURNSTILE_ENDPOINTS ask for a Turnstile token, checked with Cloudflare along with
 * the learner's address; a missing token is a 400 and a failed one a 403.
 *
 * Besides a password, a person signs in with a passkey, added in settings once the address is verified; with a code
 * emailed to the address, which also verifies it; or with Google or Apple, given their providers. None of them makes an
 * account but Google or Apple on the sign-up page (requestSignUp), after the age question; such an account gets a
 * username of newUsername, and its address is verified by the provider. A Google or Apple account can also be linked
 * from settings, whatever its address.
 *
 * The admin command line signs in with a device code (RFC 8628, docs/admin.md §8): it shows a code, a platform admin
 * approves it on the site's /device page, and the command line gets a signed bearer token in set-auth-token. Its
 * session is marked with the client and lasts CLI_SESSION_LIFE from the sign-in.
 */
export function createAuth(
  db: Db,
  secret: string,
  site: string,
  sendEmail: SendEmail,
  endPlans: (userId: string) => Promise<void> = async () => {},
  otherOrigins: readonly string[] = [],
  turnstileSecret?: string,
  providers: SignInProviders = {},
) {
  return betterAuth({
    baseURL: site,
    basePath: "/api/auth",
    // Apple answers a sign-in with a form it posts from its own origin.
    trustedOrigins: [site, ...otherOrigins, ...(providers.apple ? ["https://appleid.apple.com"] : [])],
    advanced: {
      ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] },
      // Emails go out after the answer, so that how long a sign-up or a password reset takes does not tell whether the
      // address has an account. The server is a long-lived process, which finishes them; a failure is only logged.
      backgroundTasks: { handler: (task) => void task.catch((error) => console.error("auth email failed", error)) },
    },
    // The tokens of password resets are kept hashed, so that a copy of the database opens no account.
    verification: { storeIdentifier: "hashed" },
    rateLimit: AUTH_RATE_LIMIT,
    secret,
    database: drizzleAdapter(db, { provider: "pg", schema }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      resetPasswordTokenExpiresIn: 60 * 60,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: ({ user, url }, request) =>
        sendEmail(resetPasswordEmail(user.email, url, emailLocale(request, (user as { locale?: unknown }).locale))),
    },
    emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: true,
      sendVerificationEmail: ({ user, url }, request) =>
        sendEmail(verifyEmail(user.email, url, emailLocale(request, (user as { locale?: unknown }).locale))),
    },
    socialProviders: {
      // Neither makes an account unless the sign-up page asks (requestSignUp), after the age question.
      ...(providers.google && { google: { ...providers.google, prompt: "select_account", disableImplicitSignUp: true } }),
      ...(providers.apple && { apple: { ...providers.apple, disableImplicitSignUp: true } }),
    },
    account: {
      // Signing in with Google or Apple finds the account of the same verified address. Linking one from settings,
      // where the person is signed in already, may bring another address.
      accountLinking: { enabled: true, allowDifferentEmails: true },
    },
    plugins: [
      username({
        minUsernameLength: 3,
        maxUsernameLength: 20,
        usernameValidator: (name) => usernamePattern.test(name),
        usernameNormalization: usernameForm,
        validationOrder: { username: "post-normalization" },
      }),
      bearer({ requireSignature: true }),
      ...(turnstileSecret
        ? [captcha({ provider: "cloudflare-turnstile", secretKey: turnstileSecret, endpoints: TURNSTILE_ENDPOINTS })]
        : []),
      passkey({ rpID: new URL(site).hostname, rpName: "Great Academy", origin: site }),
      emailOTP({
        disableSignUp: true,
        storeOTP: "hashed",
        expiresIn: CODE_LIFE,
        allowedAttempts: 3,
        sendVerificationOTP: async ({ email, otp, type }, ctx) => {
          // A child's account has no mailbox, and a code only signs in.
          if (type !== "sign-in" || email.endsWith("@child.invalid")) return;
          await sendEmail(signInCodeEmail(email, otp, emailLocale(ctx?.request, undefined)));
        },
      }),
      signInMethods(providers),
      deviceAuthorization({
        verificationUri: `${site}/device`,
        validateClient: (id) => id === CLI_CLIENT,
        expiresIn: "10m",
        interval: "5s",
      }),
    ],
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        const email = typeof ctx.body?.email === "string" ? ctx.body.email.trim() : "";
        if (ctx.path === "/sign-up/email" && email) {
          if (isDisposable(email)) throw new APIError("BAD_REQUEST", { code: "DISPOSABLE_EMAIL", message: "use an address you will keep" });
          if (await gmailTwin(db, email))
            throw new APIError("UNPROCESSABLE_ENTITY", {
              code: "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL",
              message: "an account already uses this mailbox",
            });
          return;
        }
        if (UNUSED_CODES.test(ctx.path)) throw new APIError("NOT_FOUND");
        if (ctx.path === SEND_CODE && ctx.body?.type !== "sign-in") throw new APIError("BAD_REQUEST", { message: "a code only signs in" });
        if (PASSKEY_REGISTRATION.has(ctx.path)) {
          // An account whose address no one has proved may be someone else's attempt on that address; a passkey would
          // outlast the owner's taking it back with a code.
          const signedIn = await getSessionFromCtx(ctx);
          if (signedIn && !signedIn.user.emailVerified)
            throw new APIError("FORBIDDEN", { code: "EMAIL_NOT_VERIFIED", message: "verify your address first" });
          return;
        }
        if (SIGN_IN_BY_EMAIL.has(ctx.path) && email) {
          const twin = await gmailTwin(db, email);
          if (twin && twin !== email.toLowerCase()) return { context: { body: { ...ctx.body, email: twin } } };
          return;
        }
        if (!DEVICE_REVIEW.has(ctx.path)) return;
        const signedIn = await getSessionFromCtx(ctx);
        if (signedIn && !(await isPlatformAdmin(db, signedIn.user.id)))
          throw new APIError("FORBIDDEN", { error: "access_denied", error_description: "only an admin may approve a sign-in" });
      }),
      after: createAuthMiddleware(async (ctx) => {
        if (ctx.path === "/device/approve" && ctx.context.returned && !(ctx.context.returned instanceof Error)) {
          const signedIn = await getSessionFromCtx(ctx);
          if (signedIn) await logChange(db, { actor: signedIn.user.id, action: "cli.approve", target: CLI_CLIENT, at: new Date() });
          return;
        }
        if (ctx.path !== "/device/token") return;
        const created = ctx.context.newSession;
        if (!created) return;
        const expiresAt = new Date(new Date(created.session.createdAt).getTime() + CLI_SESSION_LIFE);
        await markCliSession(db, created.session.token, CLI_CLIENT, expiresAt);
        await logChange(db, { actor: created.user.id, action: "cli.login", target: created.session.id, at: new Date() });
        // The bearer plugin, which runs after this, hands the signed cookie on as set-auth-token: the token the command
        // line sends, since an unsigned one is refused.
        await setSessionCookie(ctx, { session: { ...created.session, client: CLI_CLIENT, expiresAt }, user: created.user });
      }),
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user, ctx) => {
            const typed = ctx?.path === "/sign-up/email";
            let name = typeof user.name === "string" ? user.name.trim() : "";
            const chosen = typeof user.username === "string" ? user.username : "";
            if (typed && !name) throw new APIError("BAD_REQUEST", { message: "enter your name" });
            if (typed && !chosen) throw new APIError("BAD_REQUEST", { message: "choose a username" });
            // An account from Google or Apple: a Gmail mailbox with an account under another spelling signs in to it
            // with its password first, and links the provider in settings.
            if (!typed && ctx && (await gmailTwin(db, String(user.email))))
              throw new APIError("UNPROCESSABLE_ENTITY", { code: "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL" });
            const made = chosen ? "" : await newUsername(db);
            const given = made ? { username: made, displayUsername: made } : {};
            // Apple gives a name only the first time, and the person may withhold it.
            name ||= chosen || made;
            const locale = requestLocale(ctx?.headers ?? ctx?.request?.headers);
            return { data: { ...user, ...given, name, ...(locale && { locale }) } };
          },
        },
        update: {
          before: async (user) => {
            if (user.name === undefined) return;
            const name = typeof user.name === "string" ? user.name.trim() : "";
            if (!name) throw new APIError("BAD_REQUEST", { message: "enter your name" });
            return { data: { ...user, name } };
          },
        },
      },
    },
    user: {
      additionalFields: { locale: { type: "string", required: false, input: false } },
      deleteUser: {
        enabled: true,
        beforeDelete: async ({ id }) => {
          if (await isManagedUser(db, id)) throw new APIError("FORBIDDEN", { message: "a guardian deletes a child's account" });
          await endPlans(id);
          for (const child of await soleManagedChildren(db, id)) await db.delete(schema.user).where(eq(schema.user.id, child));
        },
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
      additionalFields: { client: { type: "string", required: false, input: false } },
    },
  });
}

/** childAccounts gives libs/api the account operations that only better-auth can do. */
export function childAccounts(auth: ReturnType<typeof createAuth>, db: Db): ChildAccounts {
  return {
    async create(name, display, password) {
      const username = usernameForm(display);
      const taken = await db.select({ id: schema.user.id }).from(schema.user).where(eq(schema.user.username, username));
      if (taken.length > 0) throw new ConnectError("that username is taken", Code.AlreadyExists);
      const ctx = await auth.$context;
      const user = await ctx.internalAdapter.createUser(
        {
          name,
          email: `${crypto.randomUUID()}@child.invalid`,
          emailVerified: true,
          username,
          displayUsername: display,
        },
        { method: "guardian" },
      );
      await ctx.internalAdapter.linkAccount({
        userId: user.id,
        providerId: "credential",
        accountId: user.id,
        password: await ctx.password.hash(password),
      });
      return user.id;
    },
    async setPassword(userId, password) {
      const ctx = await auth.$context;
      await ctx.internalAdapter.updatePassword(userId, await ctx.password.hash(password));
      await ctx.internalAdapter.deleteUserSessions(userId);
    },
  };
}
