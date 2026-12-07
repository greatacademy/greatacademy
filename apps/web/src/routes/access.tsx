import { AccessStatus } from "@ga/proto/privacy/v1/privacy_pb";
import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Button, buttonClass, Card, Spinner } from "../components/ui.tsx";
import { useAccess } from "../lib/access.ts";
import { authClient, useSession } from "../lib/auth.ts";
import { useRequireSession } from "../lib/hooks.ts";
import { useI18n } from "../lib/i18n.tsx";
import { usePrivacyText } from "../lib/privacy-text.ts";

export const Route = createFileRoute("/access")({ component: Access });

/** Access explains why study is not available to this account, without losing anything. */
function Access() {
  const { m } = useI18n();
  const t = usePrivacyText();
  const session = useRequireSession();
  const access = useAccess();
  const navigate = useNavigate();
  const status = access?.status;
  // Once nothing stands in the way, as when the address is verified in another tab, study starts.
  useEffect(() => {
    if (status === AccessStatus.OK) void navigate({ to: "/", replace: true });
  }, [status, navigate]);
  if (!session || !access) return <Spinner label={m.loading} />;
  if (access.status === AccessStatus.NEEDS_VERIFICATION) return <Verify email={session.user.email} />;
  const closed = access.status === AccessStatus.MARKET_CLOSED;
  return (
    <Card className="mx-auto mt-6 max-w-md space-y-4">
      <h1 className="text-2xl font-semibold">{closed ? t.closedTitle : t.guardianTitle}</h1>
      <p className="text-muted">{closed ? t.closedBody : t.guardianBody}</p>
      <Link to="/settings" hash={closed ? "privacy" : "guardian"} className={buttonClass("secondary")}>
        {t.toSettings}
      </Link>
    </Card>
  );
}

/** Verify asks a new account to open the link sent to its address, and sends it again on request. */
function Verify({ email }: { email: string }) {
  const { m } = useI18n();
  const t = usePrivacyText();
  const qc = useQueryClient();
  const { refetch } = useSession();
  const [note, setNote] = useState<string>();
  const [busy, setBusy] = useState(false);

  async function resend() {
    setBusy(true);
    const res = await authClient.sendVerificationEmail({ email, callbackURL: `${window.location.origin}/` });
    setBusy(false);
    setNote(res.error ? (res.error.status === 429 ? m.tooManyTries : m.error) : t.inboxSent);
  }

  async function check() {
    setBusy(true);
    const fresh = await authClient.getSession();
    await refetch();
    await qc.invalidateQueries({ queryKey: ["access"] });
    setBusy(false);
    if (!fresh.data?.user.emailVerified) setNote(t.inboxNotYet);
  }

  return (
    <Card className="mx-auto mt-6 max-w-md space-y-4">
      <h1 className="text-2xl font-semibold">{t.inboxTitle}</h1>
      <p className="text-muted">{t.inboxBody.replace("{email}", email)}</p>
      {note && <p className="text-sm">{note}</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="button" disabled={busy} onClick={check}>
          {t.inboxCheck}
        </Button>
        <Button type="button" variant="secondary" disabled={busy} onClick={resend}>
          {t.inboxResend}
        </Button>
      </div>
    </Card>
  );
}
