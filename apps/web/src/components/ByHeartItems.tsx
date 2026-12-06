import { type ByHeartReview, type ItemEntry, ItemKind, ItemStanding, type RecallOutcome } from "@ga/proto/learning/v1/learning_pb";
import { X } from "@phosphor-icons/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { type Messages, useI18n } from "../lib/i18n.tsx";
import { learning, timeZone } from "../lib/rpc.ts";
import { ItemCard } from "./ItemCard.tsx";
import { LoadError } from "./LoadError.tsx";
import { Button, Card, Spinner } from "./ui.tsx";

const DAY = 86_400_000;

/** standingTone colors an item by how firmly it is held: never asked, kept, held. */
export const standingTone: Record<number, string> = {
  [ItemStanding.FRESH]: "border-line bg-surface text-muted",
  [ItemStanding.KEPT]: "border-accent/30 bg-accent-soft text-accent",
  [ItemStanding.HELD]: "border-good/30 bg-good-soft text-good",
};

/** dayStart is the local midnight that begins the day of a time. */
function dayStart(ms: number): number {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** dayName names the day a time falls on, from now: today, tomorrow, or the weekday. */
export function dayName(m: Messages, locale: string, at: number, now: number): string {
  const days = Math.round((dayStart(at) - dayStart(now)) / DAY);
  if (days <= 0) return m.byHeartToday;
  if (days === 1) return m.byHeartTomorrow;
  return new Intl.DateTimeFormat(locale, { weekday: "short" }).format(new Date(at));
}

/** dueWhen says when an item falls due: now, a time today or tomorrow, or a date further off. */
export function dueWhen(m: Messages, locale: string, at: number, now: number): string {
  if (at <= now) return m.byHeartDueNow;
  const days = Math.round((dayStart(at) - dayStart(now)) / DAY);
  if (days <= 1) return `${dayName(m, locale, at, now)} ${new Intl.DateTimeFormat(locale, { timeStyle: "short" }).format(new Date(at))}`;
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(at));
}

/** ItemChip is an item of the collection: the item itself, lit by how firmly it is held, with a dot when it is due. */
export function ItemChip({ item, onOpen }: { item: ItemEntry; onOpen(): void }) {
  const { m } = useI18n();
  const wide = item.kind !== ItemKind.CHARACTER;
  return (
    <button
      type="button"
      onClick={onOpen}
      title={item.reading || undefined}
      className={`relative rounded-lg border font-medium transition hover:-translate-y-px hover:shadow-lift ${
        wide ? "px-3 py-1.5 text-sm" : "size-10 text-lg"
      } ${standingTone[item.standing] ?? standingTone[ItemStanding.FRESH]}`}
    >
      {item.text}
      {item.due && <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-warn" role="img" aria-label={m.byHeartDueMark} />}
    </button>
  );
}

/** ItemDialog opens an item whole, over the page, with when it is next due; a guardian names the learner. */
export function ItemDialog({
  courseId,
  itemId,
  learnerId,
  onClose,
}: {
  courseId: string;
  itemId: string;
  learnerId?: string;
  onClose(): void;
}) {
  const { m, locale } = useI18n();
  const item = useQuery({
    queryKey: ["item", courseId, itemId, learnerId],
    queryFn: () => learning.getItem({ courseId, itemId, ...(learnerId && { learnerId }) }),
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const view = item.data?.item;
  const at = view ? Number(view.dueAt) : 0;
  const now = Date.now();
  const status =
    view?.standing === ItemStanding.FRESH
      ? m.byHeartNotAsked
      : at === 0
        ? ""
        : at <= now
          ? m.byHeartDueAlready
          : m.byHeartNextDue(dueWhen(m, locale, at, now));
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center p-4 sm:items-center">
      {/* The backdrop closes the dialog, as its button and Escape do. */}
      <button type="button" aria-label={m.close} tabIndex={-1} onClick={onClose} className="absolute inset-0 cursor-default bg-ink/40" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={view?.text ?? m.byHeart}
        className="relative max-h-[85vh] w-full max-w-2xl space-y-3 overflow-y-auto rounded-2xl border border-line bg-surface p-5 shadow-lg"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-muted">{status}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label={m.close}
            className="flex size-8 items-center justify-center rounded-full text-muted hover:bg-line/60"
          >
            <X size={18} />
          </button>
        </div>
        {item.isPending && <Spinner label={m.loading} />}
        {item.isError && <LoadError error={item.error} onRetry={() => item.refetch()} />}
        {view && <ItemCard item={view} />}
      </div>
    </div>
  );
}

/**
 * RecallNext is what follows a By Heart session: another round while items are left, or when the next fall due. A
 * guardian looking at the session sees only the latter.
 */
export function RecallNext({ courseId, outcome, guardian }: { courseId: string; outcome: RecallOutcome; guardian: boolean }) {
  const { m, locale } = useI18n();
  const navigate = useNavigate();
  const [now] = useState(() => Date.now());
  const start = useMutation({
    mutationFn: () => learning.startByHeart({ courseId, timeZone: timeZone() }),
    onSuccess: (res) => navigate({ to: "/session/$sessionId", params: { sessionId: res.session!.id } }),
  });
  const next = Number(outcome.nextDueAt);
  if (outcome.session > 0 && !guardian)
    return (
      <div className="space-y-2">
        <p className="text-sm text-muted">{m.byHeartLeft(outcome.session)}</p>
        <Button variant="secondary" onClick={() => start.mutate()} disabled={start.isPending}>
          {m.byHeartAnother}
        </Button>
        {start.isError && <p className="text-sm text-bad">{m.byHeartFailed}</p>}
      </div>
    );
  return next > now ? <p className="text-sm text-muted">{m.byHeartNextAt(dueWhen(m, locale, next, now))}</p> : null;
}

/** RecallMissed lists the items a By Heart session missed, each to open whole. */
export function RecallMissed({ courseId, items, learnerId }: { courseId: string; items: readonly ItemEntry[]; learnerId?: string }) {
  const { m } = useI18n();
  const [open, setOpen] = useState<string>();
  if (items.length === 0) return null;
  return (
    <Card className="space-y-3">
      <div>
        <h3 className="font-semibold">{m.byHeartMissed}</h3>
        <p className="text-sm text-muted">{m.byHeartMissedBody}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((i) => (
          <ItemChip key={i.id} item={i} onOpen={() => setOpen(i.id)} />
        ))}
      </div>
      {open && <ItemDialog courseId={courseId} itemId={open} {...(learnerId && { learnerId })} onClose={() => setOpen(undefined)} />}
    </Card>
  );
}

/** RecallReviews lists the reviews of topics a By Heart session made, each with its answers and its XP. */
export function RecallReviews({ reviews }: { reviews: readonly ByHeartReview[] }) {
  const { m, tx } = useI18n();
  if (reviews.length === 0) return null;
  return (
    <Card className="space-y-3">
      <div>
        <h3 className="font-semibold">{m.byHeartReviews}</h3>
        <p className="text-sm text-muted">{m.byHeartReviewsBody}</p>
      </div>
      <ul className="space-y-1.5 text-sm">
        {reviews.map((r) => (
          <li key={r.topicId} className="flex items-center gap-3">
            <span className="min-w-0 flex-1 truncate font-medium">{tx(r.title)}</span>
            <span className="shrink-0 text-muted">{m.byHeartReviewLine(r.correct, r.total)}</span>
            <span className="shrink-0 tabular-nums text-good">+{r.xp} XP</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
