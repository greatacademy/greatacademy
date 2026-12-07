import { Eye, EyeSlash } from "@phosphor-icons/react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { type ComponentProps, type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";

import { authClient } from "../lib/auth.ts";
import { useI18n } from "../lib/i18n.tsx";
import { usePrivacyText } from "../lib/privacy-text.ts";
import { CodeSignIn, Or, PasskeyButton, SocialButtons, useFinishSignIn } from "./SignInOptions.tsx";
import { useTurnstile } from "./Turnstile.tsx";
import { Button, Card, ErrorNote } from "./ui.tsx";

/** field styles a form input. */
export const field =
  "w-full rounded-lg border border-line bg-surface px-3 py-2 outline-none focus:border-accent focus:ring-2 focus:ring-accent/25";

/** PasswordInput is a password input with a button at its end that shows or hides what was typed. */
export function PasswordInput({ className = field, ...props }: Omit<ComponentProps<"input">, "type">) {
  const { m } = useI18n();
  const [shown, setShown] = useState(false);
  const label = shown ? m.hidePassword : m.showPassword;
  return (
    <span className="relative block">
      <input {...props} type={shown ? "text" : "password"} className={`${className} pr-11`} />
      <button
        type="button"
        onClick={() => setShown((s) => !s)}
        aria-label={label}
        title={label}
        className="absolute inset-y-1 right-1 flex w-9 items-center justify-center rounded-md text-muted hover:bg-accent-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
      >
        {shown ? <EyeSlash size={18} /> : <Eye size={18} />}
      </button>
    </span>
  );
}

/** PasswordField is a labelled PasswordInput, with an optional note below it. */
export function PasswordField({
  label,
  note,
  ...props
}: Omit<ComponentProps<"input">, "type" | "id"> & { label: string; note?: ReactNode }) {
  const id = useId();
  return (
    <div className="space-y-1.5 text-sm font-medium">
      <label htmlFor={id} className="block">
        {label}
      </label>
      <PasswordInput id={id} {...props} />
      {note}
    </div>
  );
}

/** NewPassword asks for a new password twice; the form will not submit while the two differ. */
export function NewPassword({ label, name = "password", hint = true }: { label: string; name?: string; hint?: boolean }) {
  const { m } = useI18n();
  const first = useRef<HTMLInputElement>(null);
  const again = useRef<HTMLInputElement>(null);
  const [differ, setDiffer] = useState(false);

  const check = () => {
    const a = first.current?.value ?? "";
    const b = again.current?.value ?? "";
    const wrong = b !== "" && a !== b;
    again.current?.setCustomValidity(wrong ? m.passwordsDiffer : "");
    setDiffer(wrong);
  };

  useEffect(() => {
    const form = first.current?.form;
    const reset = () => {
      again.current?.setCustomValidity("");
      setDiffer(false);
    };
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, []);

  return (
    <>
      <PasswordField
        label={label}
        ref={first}
        name={name}
        required
        minLength={8}
        autoComplete="new-password"
        onInput={check}
        note={hint && <span className="block text-xs font-normal text-muted">{m.passwordHint}</span>}
      />
      <PasswordField
        label={m.confirmPassword}
        ref={again}
        required
        autoComplete="new-password"
        onInput={check}
        aria-invalid={differ}
        note={differ && <span className="block text-xs font-normal text-bad">{m.passwordsDiffer}</span>}
      />
    </>
  );
}

/** signUpErrors are the error codes of a sign-up and what they mean to the person signing up. */
const signUpErrors: Record<string, "usernameTaken" | "usernameInvalid" | "emailTaken" | "emailDisposable"> = {
  USERNAME_IS_ALREADY_TAKEN: "usernameTaken",
  INVALID_USERNAME: "usernameInvalid",
  USERNAME_TOO_SHORT: "usernameInvalid",
  USERNAME_TOO_LONG: "usernameInvalid",
  USER_ALREADY_EXISTS: "emailTaken",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "emailTaken",
  DISPOSABLE_EMAIL: "emailDisposable",
};

/**
 * AuthForm signs in, with an email address or a username and the password, a passkey, a code emailed to the address,
 * or Google or Apple where the server has them; or signs up with a name, a username, an email address and a password,
 * or with Google or Apple. Then it goes to next.
 */
export function AuthForm({
  mode,
  next,
  afterSignUp,
  beforeSocialSignUp,
  notice,
}: {
  mode: "sign-in" | "sign-up";
  next?: string;
  /** afterSignUp stores the age answer; if it fails, the account answers again at /age. */
  afterSignUp?: () => Promise<void>;
  /** beforeSocialSignUp keeps the age answer while Google or Apple signs up, which /signed-in stores. */
  beforeSocialSignUp?: () => void;
  /** notice is a message the page came back with, as from Google or Apple. */
  notice?: string;
}) {
  const { m } = useI18n();
  const t = usePrivacyText();
  const qc = useQueryClient();
  const finish = useFinishSignIn(next);
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [method, setMethod] = useState<"password" | "code">("password");
  const [login, setLogin] = useState("");
  const check = useTurnstile();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    setBusy(true);
    setError(undefined);
    const username = String(form.get("username") ?? "").trim();
    const fetchOptions = { headers: check.headers };
    const res =
      mode === "sign-up"
        ? await authClient.signUp.email({
            email,
            password,
            name: String(form.get("name")).trim(),
            username,
            displayUsername: username,
            callbackURL: `${window.location.origin}/`,
            fetchOptions,
          })
        : email.includes("@")
          ? await authClient.signIn.email({ email, password, fetchOptions })
          : await authClient.signIn.username({ username: email.trim(), password, fetchOptions });
    if (res.error) {
      setBusy(false);
      check.reset();
      const known = signUpErrors[res.error.code ?? ""];
      setError(res.error.status === 429 ? m.tooManyTries : known ? m[known] : (res.error.message ?? m.error));
      return;
    }
    if (mode === "sign-up") {
      await afterSignUp?.().catch(() => undefined);
      // The new session already fetched the account's access, possibly before the age answer was stored; a study page
      // would read that and send the account to /age.
      await qc.invalidateQueries({ queryKey: ["access"] });
    }
    await finish();
    setBusy(false);
  }

  const title = mode === "sign-up" ? m.signUp : m.signIn;
  const signIn = mode === "sign-in";
  return (
    <Card className="mx-auto mt-6 max-w-sm">
      <h1 className="mb-6 text-2xl font-semibold">{title}</h1>
      <div className="mb-4 space-y-2">
        {notice && <ErrorNote message={notice} />}
        <SocialButtons
          signUp={!signIn}
          next={next}
          back={signIn ? "/sign-in" : "/sign-up"}
          {...(beforeSocialSignUp && { beforeLeave: beforeSocialSignUp })}
        />
        {signIn && <PasskeyButton onSignedIn={finish} />}
      </div>
      <div className="mb-4">
        <Or />
      </div>
      {signIn && method === "code" ? (
        <CodeSignIn email={login} onSignedIn={finish} />
      ) : (
        <form onSubmit={submit} className="space-y-4">
          {mode === "sign-up" && (
            <>
              <label className="block space-y-1.5 text-sm font-medium">
                <span>{m.name}</span>
                <input name="name" required maxLength={100} autoComplete="name" className={field} />
                <span className="block text-xs font-normal text-muted">{m.nameHint}</span>
              </label>
              <label className="block space-y-1.5 text-sm font-medium">
                <span>{m.username}</span>
                <input name="username" required minLength={3} maxLength={20} autoComplete="username" className={field} />
                <span className="block text-xs font-normal text-muted">{m.usernameHint}</span>
              </label>
            </>
          )}
          <label className="block space-y-1.5 text-sm font-medium">
            <span>{mode === "sign-in" ? t.emailOrUsername : m.email}</span>
            <input
              name="email"
              type={mode === "sign-in" ? "text" : "email"}
              required
              // On sign-in the browser offers passkeys among its suggestions (PasskeyButton listens for one).
              autoComplete={mode === "sign-in" ? "username webauthn" : "email"}
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              className={field}
            />
          </label>
          {mode === "sign-up" ? (
            <NewPassword label={m.password} />
          ) : (
            <PasswordField label={m.password} name="password" required autoComplete="current-password" />
          )}
          {mode === "sign-in" && (
            <Link to="/forgot-password" className="block text-sm text-accent">
              {m.forgotPassword}
            </Link>
          )}
          {check.box}
          {error && <ErrorNote message={error} />}
          <Button type="submit" disabled={busy || !check.ready} className="w-full py-2.5">
            {title}
          </Button>
        </form>
      )}
      {signIn && (
        <button
          type="button"
          className="mt-4 block w-full text-center text-sm text-accent"
          onClick={() => setMethod(method === "code" ? "password" : "code")}
        >
          {method === "code" ? m.signInWithPassword : m.signInWithCode}
        </button>
      )}
      <p className="mt-6 text-center text-sm text-muted">
        {mode === "sign-up" ? m.haveAccount : m.noAccount}{" "}
        <Link to={mode === "sign-up" ? "/sign-in" : "/sign-up"} search={{ next }} className="font-medium text-accent">
          {mode === "sign-up" ? m.signIn : m.signUp}
        </Link>
      </p>
    </Card>
  );
}
