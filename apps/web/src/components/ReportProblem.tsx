import { Dialog } from "@base-ui/react/dialog";
import type { MessageInitShape } from "@bufbuild/protobuf";
import { Code } from "@connectrpc/connect";
import type { ReportContentRequestSchema } from "@ga/proto/learning/v1/learning_pb";
import { CheckCircle, Flag, X } from "@phosphor-icons/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type FormEvent, useId, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { failureCode, learning } from "../lib/rpc.ts";
import { field } from "./AuthForm.tsx";
import { Button, ErrorNote } from "./ui.tsx";

/** ReportPlace is where a step is: what ReportContent needs besides the kind and the comment. */
export type ReportPlace = Omit<MessageInitShape<typeof ReportContentRequestSchema>, "$typeName" | "kind" | "comment"> & {
  readonly courseId: string;
  readonly step: "explanation" | "example" | "question" | "passage" | "conversation";
};

/** MAX_COMMENT is the longest comment the server takes (docs/admin.md §7). */
const MAX_COMMENT = 500;

const KINDS = ["wrong-verdict", "wrong-content", "unclear", "typo", "media", "other"] as const;

/**
 * ReportProblem is a small flag button under a step that opens a form to report a mistake in it: what kind of mistake
 * and, if the learner likes, a comment. The server rebuilds what the step showed from the place alone.
 */
export function ReportProblem({
  place,
  example,
  compact = false,
  className = "",
}: {
  place: ReportPlace;
  /** example is the worked example shown with an explanation, as on a topic's page: the form then asks which is wrong. */
  example?: ReportPlace;
  /** compact shows the flag alone, as beside each line of a conversation. */
  compact?: boolean;
  className?: string;
}) {
  const { m } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label={compact ? m.report.button : undefined}
        title={compact ? m.report.button : undefined}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-muted transition hover:bg-accent-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-accent ${className}`}
      >
        <Flag size={14} /> {!compact && m.report.button}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/30" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-40 max-h-[90vh] w-[min(32rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 space-y-4 overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-lg outline-none">
          {open && <ReportForm places={example ? [place, example] : [place]} onClose={() => setOpen(false)} />}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ReportForm({ places, onClose }: { places: readonly ReportPlace[]; onClose(): void }) {
  const { m } = useI18n();
  const id = useId();
  const [at, setAt] = useState(0);
  const place = places[at] ?? places[0]!;
  const kinds = KINDS.filter((k) => k !== "wrong-verdict" || place.step === "question");
  const [kind, setKind] = useState<string>();
  const [comment, setComment] = useState("");
  const send = useMutation({ mutationFn: () => learning.reportContent({ ...place, kind: kind ?? "other", comment }) });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (kind) send.mutate();
  };
  if (send.isSuccess)
    return (
      <div className="space-y-4">
        <Dialog.Title className="text-lg font-semibold">{m.report.title}</Dialog.Title>
        <p role="status" className="text-sm">
          {m.report.thanks}
        </p>
        <div className="flex justify-end">
          <Button onClick={onClose}>{m.report.close}</Button>
        </div>
      </div>
    );
  return (
    <form className="space-y-4" onSubmit={submit}>
      <Dialog.Title className="text-lg font-semibold">{m.report.title}</Dialog.Title>
      <Dialog.Description className="text-sm text-muted">{m.report.intro}</Dialog.Description>
      {places.length > 1 && (
        <fieldset className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <legend className="mb-1 font-medium">{m.report.where}</legend>
          {places.map((p, i) => (
            <label key={p.step} className="flex cursor-pointer items-center gap-2">
              <input type="radio" name={`${id}-where`} checked={at === i} onChange={() => setAt(i)} className="accent-accent" />
              {m.report.stepName[p.step]}
            </label>
          ))}
        </fieldset>
      )}
      <fieldset className="space-y-1">
        {kinds.map((k) => (
          <label key={k} className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-sm hover:bg-page">
            <input type="radio" name={`${id}-kind`} value={k} checked={kind === k} onChange={() => setKind(k)} className="accent-accent" />
            {m.report.kinds[k]}
          </label>
        ))}
      </fieldset>
      <label className="block space-y-1 text-sm">
        <span className="font-medium">{m.report.comment}</span>
        <textarea className={`${field} min-h-24`} value={comment} maxLength={MAX_COMMENT} onChange={(e) => setComment(e.target.value)} />
        <span className="flex justify-between gap-3 text-xs text-muted">
          <span>{m.report.commentHint}</span>
          <span className="tabular-nums">{m.report.left(MAX_COMMENT - [...comment].length)}</span>
        </span>
      </label>
      {send.isError && <ErrorNote message={failureCode(send.error) === Code.ResourceExhausted ? m.report.tooMany : m.report.failed} />}
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          {m.report.cancel}
        </Button>
        <Button type="submit" disabled={!kind || send.isPending}>
          {send.isPending ? m.report.sending : m.report.send}
        </Button>
      </div>
    </form>
  );
}

/**
 * FixedReports thanks the learner for their reports that were fixed, naming where each step is, until they dismiss
 * the note.
 */
export function FixedReports() {
  const { m, tx } = useI18n();
  const qc = useQueryClient();
  const fixed = useQuery({ queryKey: ["fixed-reports"], queryFn: () => learning.listFixedReports({}), staleTime: 60_000 });
  const dismiss = useMutation({
    mutationFn: (ids: string[]) => learning.dismissFixedReports({ ids }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fixed-reports"] }),
  });
  const reports = fixed.data?.reports ?? [];
  if (reports.length === 0) return null;
  return (
    <div role="status" className="flex items-start gap-3 rounded-2xl border border-good/30 bg-good-soft px-4 py-3 text-sm">
      <CheckCircle size={22} weight="fill" className="mt-0.5 shrink-0 text-good" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="font-semibold">{m.report.fixedTitle(reports.length)}</p>
        <ul className="list-disc pl-5 text-muted">
          {reports.slice(0, 5).map((r) => (
            <li key={r.id}>{m.report.fixedIn(m.report.fixedStep[r.step] ?? r.step, tx(r.place))}</li>
          ))}
        </ul>
        <p className="text-muted">{m.report.fixedBody}</p>
      </div>
      <button
        type="button"
        aria-label={m.report.dismiss}
        title={m.report.dismiss}
        disabled={dismiss.isPending}
        onClick={() => dismiss.mutate(reports.map((r) => r.id))}
        className="shrink-0 rounded-lg p-1 text-muted hover:bg-surface hover:text-ink"
      >
        <X size={16} />
      </button>
    </div>
  );
}
