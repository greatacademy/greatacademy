import { type ItemEntry, ItemKind, ItemStanding } from "@ga/proto/learning/v1/learning_pb";
import { Heart, MagnifyingGlass } from "@phosphor-icons/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useDeferredValue, useMemo, useState } from "react";

import { dayName, ItemChip, ItemDialog, standingTone } from "../../components/ByHeartItems.tsx";
import { LoadError } from "../../components/LoadError.tsx";
import { Button, Card, Spinner } from "../../components/ui.tsx";
import { type ItemKindName, useI18n } from "../../lib/i18n.tsx";
import { isMovedOn, learning, timeZone } from "../../lib/rpc.ts";
import { useSubjectPlace } from "../../lib/subject.tsx";

export const Route = createFileRoute("/$subject/by-heart")({ component: ByHeart });

const KINDS = [ItemKind.CHARACTER, ItemKind.WORD, ItemKind.TEXT] as const;

/** kindKey names a kind of item for the messages. */
const kindKey = (k: ItemKind): ItemKindName => (k === ItemKind.CHARACTER ? "character" : k === ItemKind.WORD ? "word" : "text");

const DAY = 86_400_000;

/** PAGE is how many items the collection shows at first, and how many more each press of its button adds. */
const PAGE = 240;

/** Filter narrows the collection: every item, the due ones, or those of one standing. */
type Filter = "all" | "due" | ItemStanding;

/** folded is a text compared without case or tone marks, so that "hao" finds "hǎo". */
function folded(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

/** matches tells whether an item fits the filter and the search. */
function matches(item: ItemEntry, filter: Filter, query: string): boolean {
  if (filter === "due" ? !item.due : filter !== "all" && item.standing !== filter) return false;
  return !query || folded(item.text).includes(query) || folded(item.reading).includes(query);
}

/**
 * ByHeart is a subject's By Heart page (docs/by-heart.md §7): how many items are due, a session to begin, the week
 * ahead, and what the learner has gathered, by kind, each item lit by how firmly it is held and opened to look at whole.
 */
function ByHeart() {
  const courseId = useSubjectPlace()?.enrollment?.courseId ?? "";
  const { m, tx, locale } = useI18n();
  const navigate = useNavigate();
  const [kind, setKind] = useState<ItemKind>();
  const [open, setOpen] = useState<string>();
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const query = folded(useDeferredValue(search).trim());
  const [limit, setLimit] = useState(PAGE);
  const page = useQuery({
    queryKey: ["by-heart", courseId],
    queryFn: () => learning.getByHeart({ courseId }),
    enabled: !!courseId,
    staleTime: 0,
  });
  const history = useQuery({
    queryKey: ["by-heart-history", courseId],
    queryFn: () => learning.listByHeartSessions({ courseId }),
    enabled: !!courseId,
    staleTime: 0,
  });
  const go = (sessionId: string) => navigate({ to: "/session/$sessionId", params: { sessionId } });
  const start = useMutation({
    mutationFn: () => learning.startByHeart({ courseId, timeZone: timeZone() }),
    onSuccess: (res) => go(res.session!.id),
  });
  // A chosen set is what the collection shows (docs/by-heart.md §4).
  const practice = useMutation({
    mutationFn: (itemIds: string[]) => learning.startByHeart({ courseId, timeZone: timeZone(), itemIds }),
    onSuccess: (res) => go(res.session!.id),
  });

  const items = page.data?.items ?? [];
  const kinds = KINDS.filter((k) => items.some((i) => i.kind === k));
  const shown = kind ?? kinds[0];
  const listed = useMemo(() => items.filter((i) => i.kind === shown && matches(i, filter, query)), [items, shown, filter, query]);
  const [now] = useState(() => Date.now());
  const when = useMemo(() => new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }), [locale]);

  if (page.isPending) return <Spinner label={m.loading} />;
  if (page.isError) return <LoadError error={page.error} onRetry={() => page.refetch()} />;
  const s = page.data.summary!;
  const pick = (f: Filter) => {
    setFilter(f);
    setLimit(PAGE);
  };
  const most = Math.max(1, ...s.week);
  const kindName = (k: ItemKind) => (k === ItemKind.CHARACTER ? m.itemCharacters : k === ItemKind.WORD ? m.itemWords : m.itemTexts);
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
          <Heart size={24} weight="fill" className="text-accent" /> {m.byHeart}
        </h1>
        <p className="max-w-2xl text-muted">{m.byHeartIntro(kinds.map(kindKey))}</p>
      </div>
      <Card className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="text-xl font-semibold tracking-tight">
            {s.activeSessionId ? m.byHeartContinue : s.session > 0 ? m.byHeartReady(s.due, s.session - s.due) : m.byHeartNothing}
          </div>
          <p className="text-sm text-muted">
            {s.activeSessionId ? m.byHeartInProgress : s.session > 0 ? m.byHeartBody(s.session) : m.byHeartNothingBody}
          </p>
          {start.isError && <p className="text-sm text-bad">{m.byHeartFailed}</p>}
        </div>
        {s.activeSessionId ? (
          <Button onClick={() => go(s.activeSessionId)} className="px-6">
            {m.byHeartContinue}
          </Button>
        ) : (
          <Button onClick={() => start.mutate()} disabled={s.session === 0 || start.isPending} className="px-6">
            {m.byHeartStart}
          </Button>
        )}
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
          <div className="flex items-end gap-2" role="img" aria-label={m.byHeartWeekLabel(s.week.reduce((a, b) => a + b, 0))}>
            {s.week.map((n, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: days are positional
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs text-muted tabular-nums">{n > 0 ? n : ""}</span>
                <div className="w-full rounded-t bg-accent/60" style={{ height: `${Math.round((n / most) * 36) + (n > 0 ? 2 : 1)}px` }} />
                <span className="text-[11px] whitespace-nowrap text-muted">{dayName(m, locale, now + i * DAY, now)}</span>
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
                onClick={() => {
                  setKind(k);
                  setLimit(PAGE);
                }}
                aria-pressed={k === shown}
                className={`rounded-full px-3 py-1 text-sm font-medium transition ${k === shown ? "bg-subject-soft text-on-subject-soft" : "text-muted hover:bg-line/50"}`}
              >
                {kindName(k)} <span className="tabular-nums opacity-70">{items.filter((i) => i.kind === k).length}</span>
              </button>
            ))}
            <label className="ml-auto flex min-w-48 items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm focus-within:border-accent">
              <MagnifyingGlass size={16} className="text-muted" aria-hidden />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setLimit(PAGE);
                }}
                placeholder={m.byHeartSearch}
                aria-label={m.byHeartSearch}
                className="w-full bg-transparent outline-none"
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {(
              [
                ["all", m.byHeartAll, undefined],
                ["due", m.byHeartDueFilter, undefined],
                [ItemStanding.FRESH, m.byHeartFresh, standingTone[ItemStanding.FRESH]],
                [ItemStanding.KEPT, m.byHeartKept, standingTone[ItemStanding.KEPT]],
                [ItemStanding.HELD, m.byHeartHeld, standingTone[ItemStanding.HELD]],
              ] as const
            ).map(([f, label, tone]) => (
              <button
                key={label}
                type="button"
                onClick={() => pick(f)}
                aria-pressed={filter === f}
                className={`flex items-center gap-1 rounded-full border px-2.5 py-1 font-medium transition ${
                  filter === f ? "border-ink/40 bg-line/50 text-ink" : "border-line text-muted hover:bg-line/40"
                }`}
              >
                {tone ? (
                  <span className={`size-3 rounded border ${tone}`} aria-hidden />
                ) : f === "due" ? (
                  <span className="size-2.5 rounded-full bg-warn" aria-hidden />
                ) : null}
                {label}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted">{m.byHeartLegendNote}</p>
          {listed.length > 0 && !s.activeSessionId && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Button variant="secondary" onClick={() => practice.mutate(listed.map((i) => i.id))} disabled={practice.isPending}>
                {m.byHeartPractice(listed.length)}
              </Button>
              <span className="text-xs text-muted">{m.byHeartPracticeNote}</span>
              {practice.isError && (
                <p className="w-full text-sm text-bad">{isMovedOn(practice.error) ? m.byHeartChosenNothing : m.byHeartFailed}</p>
              )}
            </div>
          )}
          {listed.length === 0 ? (
            <p className="text-sm text-muted">{m.byHeartNoMatch}</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {listed.slice(0, limit).map((i) => (
                <ItemChip key={i.id} item={i} onOpen={() => setOpen(i.id)} />
              ))}
            </div>
          )}
          {listed.length > limit && (
            <Button variant="secondary" onClick={() => setLimit(limit + PAGE)}>
              {m.byHeartShowMore(Math.min(PAGE, listed.length - limit))}
            </Button>
          )}
        </section>
      )}
      <Card className="space-y-3">
        <h2 className="text-sm font-medium">{m.byHeartHistory}</h2>
        {(history.data?.sessions.length ?? 0) === 0 ? (
          <p className="text-sm text-muted">{m.byHeartHistoryEmpty}</p>
        ) : (
          <ul className="divide-y divide-line text-sm">
            {history.data!.sessions.map((h) => (
              <li key={h.id}>
                <Link
                  to="/session/$sessionId"
                  params={{ sessionId: h.id }}
                  className="flex flex-wrap items-center gap-x-3 gap-y-0.5 py-2 hover:text-accent"
                >
                  <span className="w-32 shrink-0 text-muted">{when.format(new Date(Number(h.completedAt)))}</span>
                  <span className="shrink-0 tabular-nums">{m.byHeartScore(h.right, h.graded)}</span>
                  {h.reviews.length > 0 && (
                    <span className="min-w-0 flex-1 truncate text-good">
                      {m.byHeartReviewed(h.reviews.map((r) => tx(r.title)).join(locale.startsWith("zh") ? "、" : ", "))} · +
                      {h.reviews.reduce((n, r) => n + r.xp, 0)} XP
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
      {open && <ItemDialog courseId={courseId} itemId={open} onClose={() => setOpen(undefined)} />}
    </div>
  );
}
