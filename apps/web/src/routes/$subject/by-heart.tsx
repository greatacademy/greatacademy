import { type ItemEntry, ItemKind, ItemStanding } from "@ga/proto/learning/v1/learning_pb";
import { Heart, X } from "@phosphor-icons/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { ItemCard } from "../../components/ItemCard.tsx";
import { LoadError } from "../../components/LoadError.tsx";
import { Button, Card, Spinner } from "../../components/ui.tsx";
import { useI18n } from "../../lib/i18n.tsx";
import { isMovedOn, learning, timeZone } from "../../lib/rpc.ts";
import { useSubjectPlace } from "../../lib/subject.tsx";

export const Route = createFileRoute("/$subject/by-heart")({ component: ByHeart });

const KINDS = [ItemKind.CHARACTER, ItemKind.WORD, ItemKind.TEXT] as const;

/** standingTone colors an item by how firmly it is held: never asked, kept, held. */
const standingTone: Record<number, string> = {
  [ItemStanding.FRESH]: "border-line bg-surface text-muted",
  [ItemStanding.KEPT]: "border-accent/30 bg-accent-soft text-accent",
  [ItemStanding.HELD]: "border-good/30 bg-good-soft text-good",
};

/**
 * ByHeart is a subject's By Heart page (docs/by-heart.md §7): how many items are due, a session to begin, the week
 * ahead, and what the learner has gathered, by kind, each item lit by how firmly it is held and opened to look at whole.
 */
function ByHeart() {
  const courseId = useSubjectPlace()?.enrollment?.courseId ?? "";
  const { m } = useI18n();
  const navigate = useNavigate();
  const [kind, setKind] = useState<ItemKind>();
  const [open, setOpen] = useState<string>();
  const page = useQuery({
    queryKey: ["by-heart", courseId],
    queryFn: () => learning.getByHeart({ courseId }),
    enabled: !!courseId,
    staleTime: 0,
  });
  const start = useMutation({
    mutationFn: () => learning.startByHeart({ courseId, timeZone: timeZone() }),
    onSuccess: (res) => navigate({ to: "/session/$sessionId", params: { sessionId: res.session!.id } }),
  });

  if (page.isPending) return <Spinner label={m.loading} />;
  if (page.isError) return <LoadError error={page.error} onRetry={() => page.refetch()} />;
  const s = page.data.summary!;
  const items = page.data.items;
  const kinds = KINDS.filter((k) => items.some((i) => i.kind === k));
  const shown = kind ?? kinds[0];
  const most = Math.max(1, ...s.week);
  const kindName = (k: ItemKind) => (k === ItemKind.CHARACTER ? m.itemCharacters : k === ItemKind.WORD ? m.itemWords : m.itemTexts);
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
          <Heart size={24} weight="fill" className="text-accent" /> {m.byHeart}
        </h1>
        <p className="max-w-2xl text-muted">{m.byHeartIntro}</p>
      </div>
      <Card className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="text-xl font-semibold tracking-tight">
            {s.session > 0 ? m.byHeartReady(s.due, s.session - s.due) : m.byHeartNothing}
          </div>
          <p className="text-sm text-muted">{s.session > 0 ? m.byHeartBody(s.session) : m.byHeartNothingBody}</p>
          {start.isError && <p className="text-sm text-bad">{isMovedOn(start.error) ? m.byHeartBusy : m.byHeartFailed}</p>}
        </div>
        <Button onClick={() => start.mutate()} disabled={s.session === 0 || start.isPending} className="px-6">
          {m.byHeartStart}
        </Button>
      </Card>
      <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
        <Card className="grid grid-cols-3 gap-6 text-center sm:min-w-72">
          {(
            [
              [s.kept, m.byHeartKept],
              [s.held, m.byHeartHeld],
              [s.fresh, m.byHeartFresh],
            ] as const
          ).map(([n, label]) => (
            <div key={label}>
              <div className="text-2xl font-semibold tabular-nums">{n}</div>
              <div className="text-xs text-muted">{label}</div>
            </div>
          ))}
        </Card>
        <Card className="space-y-2">
          <div className="text-sm font-medium">{m.byHeartWeek}</div>
          <div className="flex h-16 items-end gap-2" role="img" aria-label={m.byHeartWeekLabel(s.week.reduce((a, b) => a + b, 0))}>
            {s.week.map((n, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: days are positional
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs text-muted tabular-nums">{n > 0 ? n : ""}</span>
                <div className="w-full rounded-t bg-accent/60" style={{ height: `${Math.round((n / most) * 36) + (n > 0 ? 2 : 1)}px` }} />
              </div>
            ))}
          </div>
        </Card>
      </div>
      {items.length === 0 ? (
        <p className="text-muted">{m.byHeartEmpty}</p>
      ) : (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {kinds.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKind(k)}
                aria-pressed={k === shown}
                className={`rounded-full px-3 py-1 text-sm font-medium transition ${k === shown ? "bg-subject-soft text-on-subject-soft" : "text-muted hover:bg-line/50"}`}
              >
                {kindName(k)} <span className="tabular-nums opacity-70">{items.filter((i) => i.kind === k).length}</span>
              </button>
            ))}
            <span className="ml-auto flex items-center gap-3 text-xs text-muted">
              <Legend tone={standingTone[ItemStanding.FRESH]!} label={m.byHeartFresh} />
              <Legend tone={standingTone[ItemStanding.KEPT]!} label={m.byHeartKept} />
              <Legend tone={standingTone[ItemStanding.HELD]!} label={m.byHeartHeld} />
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {items
              .filter((i) => i.kind === shown)
              .map((i) => (
                <ItemChip key={i.id} item={i} onOpen={() => setOpen(i.id)} />
              ))}
          </div>
        </section>
      )}
      {open && <ItemDialog courseId={courseId} itemId={open} onClose={() => setOpen(undefined)} />}
    </div>
  );
}

function Legend({ tone, label }: { tone: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span className={`size-3 rounded border ${tone}`} aria-hidden /> {label}
    </span>
  );
}

/** ItemChip is an item of the collection: the item itself, lit by how firmly it is held, with a dot when it is due. */
function ItemChip({ item, onOpen }: { item: ItemEntry; onOpen(): void }) {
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

/** ItemDialog opens an item whole, over the page, with when it is next due. */
function ItemDialog({ courseId, itemId, onClose }: { courseId: string; itemId: string; onClose(): void }) {
  const { m, locale } = useI18n();
  const item = useQuery({ queryKey: ["item", courseId, itemId], queryFn: () => learning.getItem({ courseId, itemId }) });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const view = item.data?.item;
  const due =
    view && Number(view.dueAt) > 0 ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(Number(view.dueAt))) : "";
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
          <span className="text-sm text-muted">
            {view?.standing === ItemStanding.FRESH ? m.byHeartNotAsked : due ? m.byHeartNextDue(due) : ""}
          </span>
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
