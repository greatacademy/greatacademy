import { AppleLogo, Fingerprint } from "@phosphor-icons/react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useEffect, useRef, useState } from "react";

import { authClient, errorCode, PASSKEY_CANCELLED, type SocialProvider, useSession, useSocialProviders } from "../lib/auth.ts";
import { nextPath } from "../lib/hooks.ts";
import { useI18n } from "../lib/i18n.tsx";
import { forgetShownSubject } from "../lib/subject.tsx";
import { field } from "./AuthForm.tsx";
import { useTurnstile } from "./Turnstile.tsx";
import { Button, ErrorNote } from "./ui.tsx";

/** PROVIDER_NAMES are the names of the outside accounts, the same in every language. */
export const PROVIDER_NAMES: Record<SocialProvider, string> = { google: "Google", apple: "Apple" };

/** PENDING_AGE is where sign-up keeps the age answer while Google or Apple signs the person in (SignedIn takes it). */
export const PENDING_AGE = "ga.pending-age";

/** GoogleMark is Google's "G", in its colors, as Google's guidelines ask of its sign-in button. */
export function GoogleMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/** useFinishSignIn finishes a sign-in on this page: it fetches the new session, then goes to next. */
export function useFinishSignIn(next: string | undefined) {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { refetch } = useSession();
  return async () => {
    // The page after this one knows the account only from the session: arriving before it is fetched would show the
    // landing page for a moment.
    await refetch();
    await qc.invalidateQueries({ queryKey: ["access"] });
    forgetShownSubject();
    await navigate({ to: nextPath(next) });
  };
}

/**
 * SocialButtons sign in with each outside account the server has, or none. On sign-up (signUp) they may make the
 * account, which keeps the age answer given before (beforeLeave stores it); on sign-in they only find one. The page comes
 * back to /signed-in, or to back with ?error= when it fails.
 */
export function SocialButtons({
  signUp,
  next,
  back,
  beforeLeave,
}: {
  signUp?: boolean;
  next?: string;
  back: "/sign-in" | "/sign-up";
  beforeLeave?: () => void;
}) {
  const { m } = useI18n();
  const providers = useSocialProviders();
  const [busy, setBusy] = useState(false);
  if (providers.length === 0) return null;

  async function go(provider: SocialProvider) {
    setBusy(true);
    if (beforeLeave) beforeLeave();
    else sessionStorage.removeItem(PENDING_AGE);
    const origin = window.location.origin;
    const done = new URL("/signed-in", origin);
    if (next) done.searchParams.set("next", nextPath(next));
    const res = await authClient.signIn.social({
      provider,
      callbackURL: done.href,
      errorCallbackURL: `${origin}${back}?provider=${provider}`,
      ...(signUp && { requestSignUp: true }),
    });
    // On success the page has already left for the provider.
    if (res.error) setBusy(false);
  }

  return (
    <div className="space-y-2">
      {providers.map((provider) => (
        <button
          key={provider}
          type="button"
          disabled={busy}
          onClick={() => void go(provider)}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 font-medium hover:bg-accent-soft disabled:opacity-60"
        >
          {provider === "google" ? <GoogleMark /> : <AppleLogo size={18} weight="fill" />}
          {m.continueWith.replace("{provider}", PROVIDER_NAMES[provider])}
        </button>
      ))}
    </div>
  );
}

/** socialError is the message for an error Google's or Apple's sign-in came back with, as ?error=…&provider=…. */
export function socialError(
  m: { socialNoAccount: string; socialFailed: string },
  error: string | undefined,
  provider: string | undefined,
): string | undefined {
  if (!error) return undefined;
  const name = PROVIDER_NAMES[provider as SocialProvider] ?? "Google";
  return (error === "signup_disabled" ? m.socialNoAccount : m.socialFailed).replace("{provider}", name);
}

/** Or is the line between ways to sign in. */
export function Or() {
  const { m } = useI18n();
  return (
    <div className="flex items-center gap-3 text-xs text-muted">
      <span className="h-px flex-1 bg-line" />
      {m.or}
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

/**
 * PasskeyButton signs in with a passkey the person picks. Where the browser offers passkeys among the address field's
 * suggestions (autocomplete "username webauthn"), it also listens for one picked there.
 */
export function PasskeyButton({ onSignedIn }: { onSignedIn: () => Promise<void> }) {
  const { m } = useI18n();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const finish = useRef(onSignedIn);
  finish.current = onSignedIn;

  useEffect(() => {
    let live = true;
    void (async () => {
      if (!(await window.PublicKeyCredential?.isConditionalMediationAvailable?.())) return;
      const res = await authClient.signIn.passkey({ autoFill: true });
      if (live && !res?.error) await finish.current();
    })();
    return () => {
      live = false;
    };
  }, []);

  async function press() {
    setBusy(true);
    setError(undefined);
    const res = await authClient.signIn.passkey();
    if (res?.error) {
      setBusy(false);
      // Closing the system's sheet is no failure.
      if (!PASSKEY_CANCELLED.has(errorCode(res.error))) setError(m.passkeySignInFailed);
      return;
    }
    await finish.current();
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={busy}
        onClick={() => void press()}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 font-medium hover:bg-accent-soft disabled:opacity-60"
      >
        <Fingerprint size={18} />
        {m.signInWithPasskey}
      </button>
      {error && <ErrorNote message={error} />}
    </div>
  );
}

/** CodeSignIn signs in with a code emailed to the address: it sends one, then takes it. */
export function CodeSignIn({ email: typed, onSignedIn }: { email?: string; onSignedIn: () => Promise<void> }) {
  const { m } = useI18n();
  const check = useTurnstile();
  const [email, setEmail] = useState(typed?.includes("@") ? typed : "");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  async function send(e?: FormEvent<HTMLFormElement>) {
    e?.preventDefault();
    setBusy(true);
    setError(undefined);
    const res = await authClient.emailOtp.sendVerificationOtp({
      email: email.trim(),
      type: "sign-in",
      fetchOptions: { headers: check.headers },
    });
    check.reset();
    setBusy(false);
    if (res.error) return setError(res.error.status === 429 ? m.tooManyTries : m.error);
    setSent(true);
  }

  async function signIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const otp = String(new FormData(e.currentTarget).get("code")).replace(/\s+/g, "");
    setBusy(true);
    setError(undefined);
    const res = await authClient.signIn.emailOtp({ email: email.trim(), otp });
    if (res.error) {
      setBusy(false);
      return setError(res.error.status === 429 ? m.tooManyTries : m.codeWrong);
    }
    await onSignedIn();
  }

  if (sent)
    return (
      <form onSubmit={signIn} className="space-y-4">
        <p className="text-sm text-muted">{m.codeSentTo.replace("{email}", email.trim())}</p>
        <label className="block space-y-1.5 text-sm font-medium">
          <span>{m.codeLabel}</span>
          <input
            name="code"
            required
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\s*\d{6}\s*"
            maxLength={8}
            className={`${field} tracking-[0.3em]`}
          />
        </label>
        {error && <ErrorNote message={error} />}
        <Button type="submit" disabled={busy} className="w-full py-2.5">
          {m.signIn}
        </Button>
        <div className="flex flex-wrap justify-between gap-2 text-sm">
          <button type="button" className="text-accent" onClick={() => setSent(false)}>
            {m.otherAddress}
          </button>
          <button type="button" className="text-accent disabled:opacity-60" disabled={busy || !check.ready} onClick={() => void send()}>
            {m.codeResend}
          </button>
        </div>
        {check.box}
      </form>
    );
  return (
    <form onSubmit={send} className="space-y-4">
      <label className="block space-y-1.5 text-sm font-medium">
        <span>{m.email}</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={field}
        />
      </label>
      {check.box}
      {error && <ErrorNote message={error} />}
      <Button type="submit" disabled={busy || !check.ready} className="w-full py-2.5">
        {m.codeSend}
      </Button>
    </form>
  );
}
