import { AppleLogo, Fingerprint } from "@phosphor-icons/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { authClient, errorCode, PASSKEY_CANCELLED, type SocialProvider, useAuthAccounts, useSocialProviders } from "../lib/auth.ts";
import { useI18n } from "../lib/i18n.tsx";
import { ConfirmDialog } from "./Dialog.tsx";
import { GoogleMark, PROVIDER_NAMES } from "./SignInOptions.tsx";
import { Button, ErrorNote } from "./ui.tsx";

/**
 * SignInWays lists the account's passkeys, adds and removes them, and links or unlinks Google and Apple where the server
 * has them. A guardian's child links no outside account.
 */
export function SignInWays({ managed }: { managed: boolean }) {
  const { m, locale } = useI18n();
  const qc = useQueryClient();
  const providers = useSocialProviders();
  const accounts = useAuthAccounts(true);
  const passkeys = useQuery({
    queryKey: ["passkeys"],
    queryFn: async () => {
      const res = await authClient.passkey.listUserPasskeys();
      if (res.error) throw new Error(res.error.message ?? "passkeys");
      return res.data;
    },
  });
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ text: string; bad?: boolean }>();
  const [removing, setRemoving] = useState<string>();

  async function add() {
    setBusy(true);
    setNote(undefined);
    const res = await authClient.passkey.addPasskey();
    setBusy(false);
    if (res?.error) {
      const code = errorCode(res.error);
      if (code === "EMAIL_NOT_VERIFIED") return setNote({ text: m.passkeyVerifyFirst, bad: true });
      return setNote(PASSKEY_CANCELLED.has(code) ? { text: m.passkeyCancelled } : { text: m.error, bad: true });
    }
    setNote({ text: m.passkeyAdded });
    await qc.invalidateQueries({ queryKey: ["passkeys"] });
  }

  async function remove(id: string) {
    setBusy(true);
    const res = await authClient.passkey.deletePasskey({ id });
    setBusy(false);
    setRemoving(undefined);
    if (res.error) return setNote({ text: m.error, bad: true });
    await qc.invalidateQueries({ queryKey: ["passkeys"] });
  }

  async function link(provider: SocialProvider) {
    setBusy(true);
    const back = `${window.location.origin}/settings#sign-in`;
    const res = await authClient.linkSocial({ provider, callbackURL: back, errorCallbackURL: back });
    if (res.error) {
      setBusy(false);
      setNote({ text: m.error, bad: true });
    }
  }

  async function unlink(id: string) {
    setBusy(true);
    setNote(undefined);
    const res = await authClient.unlinkAccount({ accountId: id });
    setBusy(false);
    if (res.error) return setNote({ text: res.error.code === "FAILED_TO_UNLINK_LAST_ACCOUNT" ? m.unlinkLast : m.error, bad: true });
    await qc.invalidateQueries({ queryKey: ["auth-accounts"] });
  }

  const date = (d: Date) => new Date(d).toLocaleDateString(locale, { year: "numeric", month: "short", day: "numeric" });
  const linkable = managed ? [] : providers;

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div>
          <h3 className="font-medium">{m.passkeys}</h3>
          <p className="text-sm text-muted">{m.passkeysDetail}</p>
        </div>
        {(passkeys.data ?? []).length > 0 && (
          <ul className="divide-y divide-line rounded-lg border border-line">
            {(passkeys.data ?? []).map((p) => (
              <li key={p.id} className="flex items-center gap-3 px-3 py-2.5">
                <Fingerprint size={20} className="shrink-0 text-muted" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{p.name || m.passkeys}</span>
                  <span className="block text-sm text-muted">{m.passkeyAddedOn.replace("{date}", date(p.createdAt))}</span>
                </span>
                <button type="button" className="text-sm text-bad" disabled={busy} onClick={() => setRemoving(p.id)}>
                  {m.passkeyRemove}
                </button>
              </li>
            ))}
          </ul>
        )}
        <Button type="button" variant="secondary" disabled={busy} onClick={() => void add()}>
          {m.passkeyAdd}
        </Button>
      </div>
      {linkable.length > 0 && (
        <ul className="divide-y divide-line rounded-lg border border-line">
          {linkable.map((provider) => {
            const linked = accounts.data?.find((a) => a.provider === provider);
            return (
              <li key={provider} className="flex items-center gap-3 px-3 py-2.5">
                {provider === "google" ? <GoogleMark size={20} /> : <AppleLogo size={20} weight="fill" />}
                <span className="min-w-0 flex-1">
                  <span className="block">{PROVIDER_NAMES[provider]}</span>
                  <span className="block text-sm text-muted">{linked ? m.linkedAccount : m.notLinkedAccount}</span>
                </span>
                <button
                  type="button"
                  className={`text-sm ${linked ? "text-bad" : "text-accent"}`}
                  disabled={busy || !accounts.data}
                  onClick={() => void (linked ? unlink(linked.id) : link(provider))}
                >
                  {linked ? m.unlinkAccount : m.linkAccount}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {note &&
        (note.bad ? (
          <ErrorNote message={note.text} />
        ) : (
          <p role="status" className="text-sm text-muted">
            {note.text}
          </p>
        ))}
      <ConfirmDialog
        open={removing !== undefined}
        onOpenChange={(open) => !open && setRemoving(undefined)}
        title={m.passkeyRemoveTitle}
        body={m.passkeyRemoveBody}
        confirm={m.passkeyRemove}
        danger
        busy={busy}
        onConfirm={() => removing && void remove(removing)}
      />
    </div>
  );
}
