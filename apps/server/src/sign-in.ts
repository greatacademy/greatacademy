// The ways to sign in besides a password: Sign in with Google and Sign in with Apple, each on only when configured, and
// the username a new account made through them starts with (docs/architecture.md §5).

import { APPLE_BUNDLE } from "@ga/api";
import { type Db, schema } from "@ga/db";
import { eq } from "drizzle-orm";
import type { Config } from "./config.ts";

/** GoogleSignIn is the OAuth client of Sign in with Google, a web application's, made in Google Cloud. */
export interface GoogleSignIn {
  readonly clientId: string;
  readonly clientSecret: string;
}

/** AppleSignInKeys are what Sign in with Apple needs: the Services ID, the team and a key allowed to sign in with Apple. */
export interface AppleSignInKeys {
  readonly serviceId: string;
  readonly teamId: string;
  readonly keyId: string;
  /** privateKey is the key's .p8 file, PEM. */
  readonly privateKey: string;
}

/** SignInProviders are the outside accounts better-auth signs in with, each with its client's id and secret. */
export interface SignInProviders {
  readonly google?: GoogleSignIn;
  readonly apple?: { readonly clientId: string; readonly clientSecret: string; readonly appBundleIdentifier: string };
}

/** APPLE_SECRET_LIFE is how long a client secret of Sign in with Apple lasts, in seconds: Apple allows at most six months. */
export const APPLE_SECRET_LIFE = 180 * 24 * 60 * 60;

const base64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
const encoded = (value: unknown) => base64url(new TextEncoder().encode(JSON.stringify(value)));

/**
 * appleClientSecret is the client secret Sign in with Apple asks for: a token signed with the key (ES256), issued by the
 * team for the Services ID at now, in milliseconds, and lasting APPLE_SECRET_LIFE. A process lives far less than that.
 */
export async function appleClientSecret(keys: AppleSignInKeys, now: number): Promise<string> {
  const pem = keys.privateKey.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const iat = Math.floor(now / 1000);
  const signed = `${encoded({ alg: "ES256", kid: keys.keyId })}.${encoded({
    iss: keys.teamId,
    iat,
    exp: iat + APPLE_SECRET_LIFE,
    aud: "https://appleid.apple.com",
    sub: keys.serviceId,
  })}`;
  const signature = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(signed));
  return `${signed}.${base64url(new Uint8Array(signature))}`;
}

/** signInProviders are the providers config turns on; Apple's secret is signed now, once for the process. */
export async function signInProviders(config: Config, now: number): Promise<SignInProviders> {
  return {
    ...(config.google && { google: config.google }),
    ...(config.appleSignIn && {
      apple: {
        clientId: config.appleSignIn.serviceId,
        clientSecret: await appleClientSecret(config.appleSignIn, now),
        // The iOS app signs in with Apple natively, its token issued to the app's bundle rather than the Services ID.
        appBundleIdentifier: APPLE_BUNDLE,
      },
    }),
  };
}

/**
 * newUsername is a free username for an account made through Google or Apple, which asked for none: "learner" and six
 * random digits. It says nothing of the person, since leagues show it to others, and they can change it in settings.
 */
export async function newUsername(db: Db): Promise<string> {
  for (;;) {
    const name = `learner${100000 + (crypto.getRandomValues(new Uint32Array(1))[0]! % 900000)}`;
    const taken = await db.select({ id: schema.user.id }).from(schema.user).where(eq(schema.user.username, name)).limit(1);
    if (taken.length === 0) return name;
  }
}
