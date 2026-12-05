import type { ContentReport } from "@ga/proto/admin/v1/admin_pb";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { field } from "../../components/AuthForm.tsx";
import { Sheet } from "../../components/Dialog.tsx";
import { LoadError } from "../../components/LoadError.tsx";
import { Button, Card, ErrorNote, Spinner } from "../../components/ui.tsx";
import { useAdminText } from "../../lib/admin-text.ts";
import { useI18n } from "../../lib/i18n.tsx";
import { admin } from "../../lib/rpc.ts";

export const Route = createFileRoute("/admin/reports")({ component: Reports });

const STATUSES = ["open", "fixed", "wontfix", "duplicate", ""] as const;

/**
 * Reports lists learners' reports of the content, the most reported topics first, and resolves them one at a time
 * (docs/admin.md §7). The admin command line does the same in bulk.
 */
function Reports() {
  const { m } = useI18n();
  const t = useAdminText();
  const [status, setStatus] = useState<string>("open");
  const filter = { status };
  const counts = useQuery({
    queryKey: ["admin", "report-counts", status],
    queryFn: () => admin.countReports({ filter, by: "topic", limit: 10 }),
    staleTime: 0,
  });
  const list = useInfiniteQuery({
    queryKey: ["admin", "reports", status],
    queryFn: ({ pageParam }) => admin.listReports({ filter, limit: 50, cursor: pageParam }),
    initialPageParam: "",
    getNextPageParam: (last) => last.next || undefined,
    staleTime: 0,
  });
  const reports = list.data?.pages.flatMap((p) => p.reports) ?? [];
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">{t.reportsNote}</p>
      <div className="flex flex-wrap gap-1">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatus(s)}
            className={`shrink-0 rounded-lg px-2.5 py-1 text-sm ${status === s ? "bg-accent-soft text-accent" : "text-muted hover:text-ink"}`}
          >
            {t.reportStatuses[s]}
          </button>
        ))}
      </div>
      {counts.data && counts.data.counts.length > 0 && (
        <Card className="space-y-2 p-4">
          <h2 className="text-sm font-semibold">{t.mostReported}</h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {counts.data.counts.map((c) => (
              <span key={c.key} className="rounded-full bg-page px-2 py-0.5">
                <span className="font-mono">{c.key || "—"}</span> <span className="text-muted tabular-nums">{c.count}</span>
              </span>
            ))}
          </div>
        </Card>
      )}
      {list.isPending ? (
        <Spinner label={m.loading} />
      ) : list.isError ? (
        <LoadError error={list.error} onRetry={() => list.refetch()} />
      ) : reports.length === 0 ? (
        <p className="text-muted">{t.noReports}</p>
      ) : (
        <Card className="divide-y divide-line p-0">
          {reports.map((r) => (
            <ReportRow key={r.id} report={r} />
          ))}
        </Card>
      )}
      {list.hasNextPage && (
        <Button variant="secondary" disabled={list.isFetchingNextPage} onClick={() => void list.fetchNextPage()}>
          {t.more}
        </Button>
      )}
    </div>
  );
}

/** ReportRow is a report; opened, it shows what the learner saw beside the step as it is now, and resolves it. */
function ReportRow({ report: r }: { report: ContentReport }) {
  const { m, locale } = useI18n();
  const t = useAdminText();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState(r.status === "open" ? "fixed" : r.status);
  const [note, setNote] = useState(r.note);
  const [commit, setCommit] = useState(r.commit);
  const detail = useQuery({ queryKey: ["admin", "report", r.id], queryFn: () => admin.getReport({ id: r.id }), enabled: open });
  const resolve = useMutation({
    mutationFn: () => admin.resolveReports({ ids: [r.id], status, note, commit }),
    onSuccess: () => {
      setOpen(false);
      void qc.invalidateQueries({ queryKey: ["admin", "reports"] });
      void qc.invalidateQueries({ queryKey: ["admin", "report-counts"] });
    },
  });
  const pretty = (json: string) => {
    try {
      return JSON.stringify(JSON.parse(json), null, 2);
    } catch {
      return json;
    }
  };
  return (
    <div className="text-sm">
      <button
        type="button"
        className="block w-full space-y-0.5 px-5 py-3 text-left transition hover:bg-page focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        onClick={() => {
          resolve.reset();
          setOpen(true);
        }}
        aria-haspopup="dialog"
      >
        <div className="flex flex-wrap justify-between gap-x-4">
          <span className="font-medium">
            {t.reportKinds[r.kind] ?? r.kind} · {t.reportStatuses[r.status] ?? r.status}
          </span>
          <span className="text-muted">{new Date(Number(r.createdAt)).toLocaleString(locale)}</span>
        </div>
        <div className="font-mono text-xs break-all text-muted">{r.target}</div>
        {r.comment && <p className="whitespace-pre-wrap">{r.comment}</p>}
        <div className="text-xs text-muted">
          {[t.sameStep(r.reports), r.learner ? "" : t.learnerGone, r.version && `v ${r.version}`].filter(Boolean).join(" · ")}
        </div>
      </button>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title={`${t.reportKinds[r.kind] ?? r.kind} · ${t.reportStatuses[r.status] ?? r.status}`}
        description={new Date(Number(r.createdAt)).toLocaleString(locale)}
        width="wide"
      >
        <div className="space-y-4 text-sm">
          <div className="space-y-1">
            <div className="font-mono text-xs break-all text-muted">{r.target}</div>
            {r.comment && <p className="whitespace-pre-wrap">{r.comment}</p>}
          </div>
          {detail.isPending ? (
            <Spinner label={m.loading} />
          ) : detail.isError ? (
            <LoadError error={detail.error} onRetry={() => detail.refetch()} />
          ) : (
            <div className="grid gap-3 lg:grid-cols-2">
              {(
                [
                  [t.shownThen, detail.data.shown],
                  [t.shownNow, detail.data.now],
                ] as const
              ).map(([label, json]) => (
                <div key={label} className="min-w-0 space-y-1">
                  <div className="text-xs font-semibold text-muted">{label}</div>
                  <pre className="max-h-80 overflow-auto rounded-lg bg-page p-3 text-xs">{pretty(json)}</pre>
                </div>
              ))}
            </div>
          )}
          <div className="flex flex-wrap items-end gap-2">
            <label className="space-y-1">
              <span className="block text-xs text-muted">{t.resolution}</span>
              <select className={`${field} w-auto`} value={status} onChange={(e) => setStatus(e.target.value)}>
                {STATUSES.filter(Boolean).map((s) => (
                  <option key={s} value={s}>
                    {t.reportStatuses[s]}
                  </option>
                ))}
              </select>
            </label>
            <label className="min-w-48 flex-1 space-y-1">
              <span className="block text-xs text-muted">{t.note}</span>
              <input className={field} value={note} onChange={(e) => setNote(e.target.value)} />
            </label>
            <label className="w-36 space-y-1">
              <span className="block text-xs text-muted">{t.commit}</span>
              <input className={`${field} font-mono`} value={commit} onChange={(e) => setCommit(e.target.value)} />
            </label>
            <Button disabled={resolve.isPending} onClick={() => resolve.mutate()}>
              {t.resolve}
            </Button>
          </div>
          {resolve.isError && <ErrorNote message={m.error} />}
        </div>
      </Sheet>
    </div>
  );
}
