// The settings of the API server, read from its environment: in the cluster from the Secret and ConfigMap of
// deploy/k8s, locally from apps/server/.env.local (docs/architecture.md §6).

import type { VoiceConfig } from "@ga/api";

import type { AppleKeys } from "./apple.ts";
import type { EmailSettings } from "./email.ts";
import type { R2Bucket } from "./forms.ts";
import type { AppleSignInKeys, GoogleSignIn } from "./sign-in.ts";
import type { StripeKeys } from "./stripe.ts";

/** Config is everything the server reads from its environment. */
export interface Config {
  /** port is where the server listens. */
  readonly port: number;
  /**
   * siteUrl is the site's origin, such as https://greatacademy.dev, under whose /api the API is served: better-auth's
   * base, every request's origin and the links of emails.
   */
  readonly siteUrl: string;
  /**
   * otherOrigins are origins trusted besides the site's, such as a phone's http://192.168.1.20:4700 in development,
   * where an app packaged for the phone calls the site by this machine's address; a site on this machine trusts its
   * other name too (loopbackTwin).
   */
  readonly otherOrigins: readonly string[];
  /** databaseUrl is the PostgreSQL connection string. */
  readonly databaseUrl: string;
  /** authSecret signs better-auth sessions. */
  readonly authSecret: string;
  /**
   * turnstileSecret is the secret of the Cloudflare Turnstile widget that sign-in, sign-up and password reset ask for
   * (createAuth); without it, as in tests, they ask for none.
   */
  readonly turnstileSecret: string | undefined;
  /** aiKeysSecret encrypts AI vendors' API keys; without it nothing is judged by a model. */
  readonly aiKeysSecret: string | undefined;
  readonly email: EmailSettings;
  /** forms is the R2 bucket of guardians' signed forms; without it they are kept in memory, as in development. */
  readonly forms: R2Bucket | undefined;
  /** stripe is the Stripe account; without it billing is off and anyone can study (docs/billing.md §3, §6). */
  readonly stripe: StripeKeys | undefined;
  /** apple is the App Store Server API's in-app purchase key; without it the iOS app sells nothing (docs/billing.md §8). */
  readonly apple: AppleKeys | undefined;
  /** google is the OAuth client of Sign in with Google; without it the button is not shown. */
  readonly google: GoogleSignIn | undefined;
  /** appleSignIn is the Services ID and key of Sign in with Apple; without them the button is not shown. */
  readonly appleSignIn: AppleSignInKeys | undefined;
  /** voice is the voice service of English; without it no conversation is offered. */
  readonly voice: VoiceConfig | undefined;
  /** version is the commit the server's image was built from, GA_VERSION, recorded with learners' reports. */
  readonly version: string | undefined;
  /**
   * subjectUrls are the processes that serve the subjects, by id, from SUBJECT_URLS ("math=http://subject-math:8080,…").
   * Empty, the server compiles every subject itself, as in development.
   */
  readonly subjectUrls: ReadonlyMap<string, string>;
}

/** subjectUrls reads SUBJECT_URLS, comma-separated pairs of a subject's id and the URL of the process serving it. */
export function subjectUrls(list: string | undefined): ReadonlyMap<string, string> {
  const urls = new Map<string, string>();
  for (const pair of (list ?? "").split(",")) {
    if (!pair.trim()) continue;
    const at = pair.indexOf("=");
    if (at < 1) throw new Error(`SUBJECT_URLS: ${pair} is not id=url`);
    urls.set(pair.slice(0, at).trim(), new URL(pair.slice(at + 1).trim()).href);
  }
  return urls;
}

/** Env is an environment of strings, as process.env is. */
export type Env = Readonly<Record<string, string | undefined>>;

/**
 * loopbackTwin is the other name of a site on this machine: http://127.0.0.1:4700 for http://localhost:4700 and the
 * reverse, which a browser treats as another origin; none for a site elsewhere.
 */
export function loopbackTwin(site: string): string[] {
  const url = new URL(site);
  const twin = url.hostname === "localhost" ? "127.0.0.1" : url.hostname === "127.0.0.1" ? "localhost" : undefined;
  if (!twin) return [];
  url.hostname = twin;
  return [url.origin];
}

/** readConfig reads the configuration from env; it throws on a missing required setting. */
export function readConfig(env: Env): Config {
  const value = (name: string) => {
    const v = env[name]?.trim();
    return v === "" ? undefined : v;
  };
  const required = (name: string) => {
    const v = value(name);
    if (v === undefined) throw new Error(`${name} is not set`);
    return v;
  };
  const accountId = value("CLOUDFLARE_ACCOUNT_ID");
  const emailToken = value("CLOUDFLARE_EMAIL_TOKEN");
  const r2Key = value("R2_ACCESS_KEY_ID");
  const r2Secret = value("R2_SECRET_ACCESS_KEY");
  const stripeSecret = value("STRIPE_SECRET_KEY");
  const stripeWebhook = value("STRIPE_WEBHOOK_SECRET");
  const appleKeyId = value("APPLE_IAP_KEY_ID");
  const appleIssuer = value("APPLE_IAP_ISSUER_ID");
  const appleKey = value("APPLE_IAP_KEY");
  const googleId = value("GOOGLE_CLIENT_ID");
  const googleSecret = value("GOOGLE_CLIENT_SECRET");
  const appleServiceId = value("APPLE_SIGN_IN_SERVICE_ID");
  const appleTeam = value("APPLE_SIGN_IN_TEAM_ID");
  const appleSignInKeyId = value("APPLE_SIGN_IN_KEY_ID");
  const appleSignInKey = value("APPLE_SIGN_IN_KEY");
  const voiceUrl = value("VOICE_URL");
  const voiceKey = value("VOICE_TICKET_PRIVATE_KEY");
  const voiceCredential = value("VOICE_SERVICE_CREDENTIAL");
  return {
    port: Number(value("PORT") ?? "8080"),
    subjectUrls: subjectUrls(value("SUBJECT_URLS")),
    siteUrl: new URL(required("SITE_URL")).origin,
    otherOrigins: [
      ...loopbackTwin(required("SITE_URL")),
      ...(value("OTHER_ORIGINS") ?? "")
        .split(",")
        .map((o) => o.trim())
        .filter((o) => o !== "")
        .map((o) => new URL(o).origin),
    ],
    databaseUrl: required("DATABASE_URL"),
    authSecret: required("BETTER_AUTH_SECRET"),
    turnstileSecret: value("TURNSTILE_SECRET_KEY"),
    aiKeysSecret: value("AI_KEYS_SECRET"),
    email: {
      provider: value("EMAIL_PROVIDER"),
      resendApiKey: value("RESEND_API_KEY"),
      cloudflare: accountId && emailToken ? { accountId, token: emailToken } : undefined,
      from: value("EMAIL_FROM") ?? "Great Academy <noreply@mail.greatacademy.dev>",
    },
    forms:
      accountId && r2Key && r2Secret
        ? { accountId, bucket: value("GUARDIAN_FORMS_BUCKET") ?? "ga-guardian-forms", accessKeyId: r2Key, secretAccessKey: r2Secret }
        : undefined,
    stripe:
      stripeSecret && stripeWebhook
        ? {
            secret: stripeSecret,
            webhook: stripeWebhook,
            wallet: value("STRIPE_WALLET") === "on",
            tax: value("STRIPE_TAX") === "on",
            terms: value("STRIPE_TERMS") === "on",
          }
        : undefined,
    apple: appleKeyId && appleIssuer && appleKey ? { keyId: appleKeyId, issuerId: appleIssuer, privateKey: appleKey } : undefined,
    google: googleId && googleSecret ? { clientId: googleId, clientSecret: googleSecret } : undefined,
    appleSignIn:
      appleServiceId && appleTeam && appleSignInKeyId && appleSignInKey
        ? { serviceId: appleServiceId, teamId: appleTeam, keyId: appleSignInKeyId, privateKey: appleSignInKey }
        : undefined,
    voice: voiceUrl && voiceKey && voiceCredential ? { url: voiceUrl, privateKey: voiceKey, credential: voiceCredential } : undefined,
    version: value("GA_VERSION"),
  };
}
