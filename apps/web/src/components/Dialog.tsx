import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "@phosphor-icons/react";
import type { ReactNode } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { Button, ErrorNote } from "./ui.tsx";

/** PanelProps are what a dialog and a sheet share: whether it is open, its title, an optional line under it, and its body. */
interface PanelProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly title: ReactNode;
  readonly description?: ReactNode;
  readonly children: ReactNode;
}

const backdrop =
  "fixed inset-0 z-40 bg-black/30 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none";

/** phonePanel rises from the bottom of a phone, as a sheet does there whatever it is on a wider screen. */
const phonePanel =
  "fixed inset-x-0 bottom-0 z-40 max-h-[90dvh] overflow-y-auto overscroll-contain rounded-t-2xl border-t border-line bg-surface px-5 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-lg outline-none transition duration-200 data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full motion-reduce:transition-none";

/** centered is a dialog's place on a wider screen: in the middle, fading in. */
const centered =
  "sm:inset-x-auto sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:max-h-[90vh] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:border sm:p-6 sm:data-[ending-style]:-translate-y-1/2 sm:data-[starting-style]:-translate-y-1/2 sm:data-[ending-style]:opacity-0 sm:data-[starting-style]:opacity-0";

const widths = {
  sm: "sm:w-[min(26rem,calc(100vw-2rem))]",
  md: "sm:w-[min(32rem,calc(100vw-2rem))]",
};

/** side is a sheet's place on a wider screen: the full height of the right edge, sliding in from it. */
const side =
  "sm:inset-y-0 sm:right-0 sm:left-auto sm:max-h-none sm:rounded-none sm:rounded-l-2xl sm:border-t-0 sm:border-l sm:p-6 sm:data-[ending-style]:translate-x-full sm:data-[ending-style]:translate-y-0 sm:data-[starting-style]:translate-x-full sm:data-[starting-style]:translate-y-0";

const sheetWidths = {
  md: "sm:w-[min(36rem,100vw)]",
  wide: "sm:w-[min(60rem,100vw)]",
};

/** Handle is the grip a panel shows at its top on a phone. */
function Handle() {
  return <div aria-hidden className="mx-auto mb-3 h-1 w-10 rounded-full bg-line sm:hidden" />;
}

/** Heading is a panel's title, the line under it and its close button. */
function Heading({ title, description }: { title: ReactNode; description?: ReactNode }) {
  const { m } = useI18n();
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div className="min-w-0 space-y-1">
        <BaseDialog.Title className="text-lg font-semibold tracking-tight">{title}</BaseDialog.Title>
        {description && <BaseDialog.Description className="text-sm text-muted">{description}</BaseDialog.Description>}
      </div>
      <BaseDialog.Close
        aria-label={m.closeDialog}
        className="-mt-1 -mr-2 shrink-0 rounded-lg p-2 text-muted transition hover:bg-accent-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
      >
        <X size={18} />
      </BaseDialog.Close>
    </div>
  );
}

/**
 * Dialog holds a short task that the page waits on, such as a date or a code: in the middle of a wider screen, and rising
 * from the bottom of a phone. Its body mounts only while it is open, so a form in it starts afresh each time.
 */
export function Dialog({ open, onOpenChange, title, description, children, width = "md" }: PanelProps & { width?: keyof typeof widths }) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={backdrop} />
        <BaseDialog.Popup className={`${phonePanel} ${centered} ${widths[width]}`}>
          <Handle />
          <Heading title={title} description={description} />
          {open && children}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

/**
 * Sheet holds a longer form or a record beside the list it belongs to: along the right edge of a wider screen, and
 * rising from the bottom of a phone. Its body mounts only while it is open.
 */
export function Sheet({
  open,
  onOpenChange,
  title,
  description,
  children,
  width = "md",
}: PanelProps & { width?: keyof typeof sheetWidths }) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={backdrop} />
        <BaseDialog.Popup className={`${phonePanel} ${side} ${sheetWidths[width]}`}>
          <Handle />
          <Heading title={title} description={description} />
          {open && children}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

/** ConfirmProps describe a question asked before an action that is hard or impossible to undo. */
interface ConfirmProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly title: ReactNode;
  /** body says what the action does and what stays, in a sentence or two. */
  readonly body: ReactNode;
  /** confirm names the action on its button, as the button that opened the question did. */
  readonly confirm: string;
  readonly onConfirm: () => void;
  /** dismiss names the way out, where "Cancel" would be confused with the action, as with cancelling a renewal. */
  readonly dismiss?: string;
  /** danger marks an action that deletes or ends something. */
  readonly danger?: boolean;
  readonly busy?: boolean;
  /** disabled keeps the action from going, such as until a name is typed. */
  readonly disabled?: boolean;
  /** error says why the last try failed. */
  readonly error?: string;
  /** children are what the question needs besides, such as a field to type a name into. */
  readonly children?: ReactNode;
}

/**
 * ConfirmDialog asks before an action that cannot be taken back. It does not close when the backdrop is clicked, and it
 * stays open while the action runs, so a failure is said where it was asked; the caller closes it on success.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  body,
  confirm,
  onConfirm,
  dismiss,
  danger,
  busy,
  disabled,
  error,
  children,
}: ConfirmProps) {
  const { m } = useI18n();
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className={backdrop} />
        <AlertDialog.Popup className={`${phonePanel} ${centered} ${widths.sm} space-y-4`}>
          <Handle />
          <AlertDialog.Title className="text-lg font-semibold tracking-tight">{title}</AlertDialog.Title>
          <AlertDialog.Description className="text-sm text-muted">{body}</AlertDialog.Description>
          {open && children}
          {error && <ErrorNote message={error} />}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AlertDialog.Close render={<Button variant="ghost" />}>{dismiss ?? m.cancel}</AlertDialog.Close>
            <Button variant={danger ? "danger" : "primary"} onClick={onConfirm} disabled={busy || disabled}>
              {confirm}
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
