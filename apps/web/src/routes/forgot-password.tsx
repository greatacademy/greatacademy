import { createFileRoute, Link } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";

import { field } from "../components/AuthForm.tsx";
import { useTurnstile } from "../components/Turnstile.tsx";
import { Button, Card, ErrorNote } from "../components/ui.tsx";
import { authClient } from "../lib/auth.ts";
import { useSignedOutOnly } from "../lib/hooks.ts";
import { useI18n } from "../lib/i18n.tsx";
import { sessionHint } from "../lib/session-cookie.ts";

export const Route = createFileRoute("/forgot-password")({
  loader: sessionHint,
  staleTime: Number.POSITIVE_INFINITY,
  component: ForgotPassword,
});

function ForgotPassword() {
  const { m } = useI18n();
  const [state, setState] = useState<"idle" | "busy" | "sent" | "failed" | "limited">("idle");
  const show = useSignedOutOnly(Route.useLoaderData());
  const check = useTurnstile();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("busy");
    const email = String(new FormData(e.currentTarget).get("email"));
    const res = await authClient.requestPasswordReset({
      email,
      redirectTo: `${window.location.origin}/reset-password`,
      fetchOptions: { headers: check.headers },
    });
    if (res.error) check.reset();
    setState(!res.error ? "sent" : res.error.status === 429 ? "limited" : "failed");
  }

  if (!show) return null;
  return (
    <Card className="mx-auto mt-6 max-w-sm space-y-4">
      <h1 className="text-2xl font-semibold">{m.forgotTitle}</h1>
      {state === "sent" ? (
        <p role="status">{m.linkSent}</p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <p className="text-sm text-muted">{m.forgotBody}</p>
          <label className="block space-y-1.5 text-sm font-medium">
            <span>{m.email}</span>
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          {check.box}
          {(state === "failed" || state === "limited") && <ErrorNote message={state === "limited" ? m.tooManyTries : m.error} />}
          <Button type="submit" disabled={state === "busy" || !check.ready} className="w-full py-2.5">
            {m.sendLink}
          </Button>
        </form>
      )}
      <Link to="/sign-in" className="block text-center text-sm font-medium text-accent">
        {m.backToSignIn}
      </Link>
    </Card>
  );
}
