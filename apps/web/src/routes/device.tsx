import { Terminal } from "@phosphor-icons/react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { type FormEvent, useEffect, useState } from "react";

import { field } from "../components/AuthForm.tsx";
import { Button, Card, ErrorNote, Spinner } from "../components/ui.tsx";
import { useSession } from "../lib/auth.ts";
import { useI18n } from "../lib/i18n.tsx";

export const Route = createFileRoute("/device")({
  validateSearch: (s: Record<string, unknown>): { user_code?: string } =>
    typeof s.user_code === "string" ? { user_code: s.user_code } : {},
  component: Device,
});

type Outcome = "approved" | "denied" | "expired" | "invalid" | "notAdmin" | "failed";

/** codeForm is a code as typed: letters and digits only, in capitals, as better-auth stores it. */
const codeForm = (code: string) => code.replace(/[^0-9a-z]/gi, "").toUpperCase();

/** deviceCall calls better-auth's device endpoints and names how it went when it failed. */
async function deviceCall(path: string, init?: RequestInit): Promise<Outcome | undefined> {
  const res = await fetch(`/api/auth${path}`, { credentials: "same-origin", ...init });
  if (res.ok) return undefined;
  if (res.status === 403) return "notAdmin";
  const body = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
  if (body.error === "expired_token" || body.code === "EXPIRED_USER_CODE") return "expired";
  if (body.error === "invalid_request") return "invalid";
  return "failed";
}

/**
 * Device is where a platform admin approves the sign-in of the admin command line (docs/admin.md §8): it shows the
 * code the command line printed, and Approve or Deny. Only an admin may approve; the server checks.
 */
function Device() {
  const { m } = useI18n();
  const t = m.device;
  const search = Route.useSearch();
  const navigate = useNavigate();
  const { data: session, isPending } = useSession();
  const [code, setCode] = useState(codeForm(search.user_code ?? ""));
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>();

  // A visitor signs in first and comes back here with the code.
  useEffect(() => {
    if (!isPending && !session) void navigate({ to: "/sign-in", search: { next: `/device${location.search}` } });
  }, [isPending, session, navigate]);

  const run = async (step: () => Promise<Outcome | undefined>, done?: Outcome) => {
    setBusy(true);
    setOutcome(undefined);
    try {
      const failed = await step();
      if (failed) setOutcome(failed);
      else if (done) setOutcome(done);
      else setChecked(true);
    } catch {
      setOutcome("failed");
    } finally {
      setBusy(false);
    }
  };
  const check = (e?: FormEvent) => {
    e?.preventDefault();
    if (code) void run(() => deviceCall(`/device?user_code=${encodeURIComponent(code)}`));
  };
  const decide = (verb: "approve" | "deny") =>
    run(
      () =>
        deviceCall(`/device/${verb}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ userCode: code }),
        }),
      verb === "approve" ? "approved" : "denied",
    );

  // A code in the link is looked up at once, which also claims it for this admin.
  // biome-ignore lint/correctness/useExhaustiveDependencies: once, when signed in
  useEffect(() => {
    if (session && code && !checked) check();
  }, [session]);

  if (!session) return <Spinner label={m.loading} />;
  const finished = outcome === "approved" || outcome === "denied";
  return (
    <Card className="mx-auto mt-6 max-w-md space-y-5">
      <h1 className="flex items-center gap-2 text-2xl font-semibold">
        <Terminal size={26} /> {t.title}
      </h1>
      <p className="text-sm text-muted">{t.body}</p>
      {finished ? (
        <p role="status" className="font-medium">
          {t[outcome]}
        </p>
      ) : checked ? (
        <>
          <div className="space-y-1 text-center">
            <div className="text-xs text-muted">{t.code}</div>
            <div className="font-mono text-3xl font-semibold tracking-[0.3em]">{code}</div>
          </div>
          {outcome && <ErrorNote message={t[outcome]} />}
          <div className="flex justify-end gap-2">
            <Button variant="secondary" disabled={busy} onClick={() => void decide("deny")}>
              {t.deny}
            </Button>
            <Button disabled={busy} onClick={() => void decide("approve")}>
              {t.approve}
            </Button>
          </div>
        </>
      ) : (
        <form className="space-y-3" onSubmit={check}>
          <label className="block space-y-1 text-sm">
            <span className="font-medium">{t.enterCode}</span>
            <input
              className={`${field} font-mono text-lg tracking-widest uppercase`}
              value={code}
              onChange={(e) => setCode(codeForm(e.target.value))}
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          {outcome && <ErrorNote message={t[outcome]} />}
          <div className="flex justify-end">
            <Button type="submit" disabled={busy || !code}>
              {t.check}
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}
