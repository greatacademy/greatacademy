import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useEffect, useState } from "react";

import { authClient } from "../lib/auth.ts";
import { useI18n } from "../lib/i18n.tsx";
import { NewPassword, PasswordField } from "./AuthForm.tsx";
import { ConfirmDialog, Dialog } from "./Dialog.tsx";
import { Button, ErrorNote } from "./ui.tsx";

/** ChangePasswordDialog changes the password, which signs the other devices out, and says so once it is done. */
export function ChangePasswordDialog({
  open,
  onOpenChange,
  onChanged,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}) {
  const { m } = useI18n();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  // Each opening starts afresh.
  useEffect(() => {
    if (open) setFailed(false);
  }, [open]);

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setFailed(false);
    const res = await authClient.changePassword({
      currentPassword: String(data.get("current")),
      newPassword: String(data.get("next")),
      revokeOtherSessions: true,
    });
    setBusy(false);
    if (res.error) {
      setFailed(true);
      return;
    }
    onOpenChange(false);
    onChanged();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={m.changePassword} description={m.changePasswordDetail}>
      <form onSubmit={save} className="space-y-4">
        <PasswordField label={m.currentPassword} name="current" required autoComplete="current-password" />
        <NewPassword label={m.newPassword} name="next" />
        {failed && <ErrorNote message={m.error} />}
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {m.cancel}
          </Button>
          <Button type="submit" disabled={busy}>
            {m.changePassword}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}

/** DeleteAccountDialog deletes the account once the password confirms it, then leaves for the landing page. */
export function DeleteAccountDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { m } = useI18n();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  // Each opening starts afresh, the password typed before forgotten.
  useEffect(() => {
    if (!open) return;
    setPassword("");
    setBusy(false);
    setFailed(false);
  }, [open]);

  async function remove() {
    if (!password) return;
    setBusy(true);
    setFailed(false);
    const res = await authClient.deleteUser({ password });
    if (res.error) {
      setBusy(false);
      setFailed(true);
      return;
    }
    qc.clear();
    await navigate({ to: "/" });
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title={m.deleteAccountTitle}
      body={m.deleteBody}
      confirm={m.deleteAccount}
      danger
      busy={busy}
      disabled={!password}
      error={failed ? m.error : undefined}
      onConfirm={() => void remove()}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void remove();
        }}
      >
        <PasswordField
          label={m.password}
          name="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </form>
    </ConfirmDialog>
  );
}
