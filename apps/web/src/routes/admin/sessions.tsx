import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { LoadError } from "../../components/LoadError.tsx";
import { Button, Card, ErrorNote, Spinner } from "../../components/ui.tsx";
import { useAdminText } from "../../lib/admin-text.ts";
import { useI18n } from "../../lib/i18n.tsx";
import { admin } from "../../lib/rpc.ts";

export const Route = createFileRoute("/admin/sessions")({ component: Sessions });

/** Sessions lists the signed-in sessions of the admin command line, each of which may be signed out (docs/admin.md §8). */
function Sessions() {
  const { m, locale } = useI18n();
  const t = useAdminText();
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["admin", "cli-sessions"], queryFn: () => admin.listCliSessions({}), staleTime: 0 });
  const revoke = useMutation({
    mutationFn: (id: string) => admin.revokeCliSession({ id }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "cli-sessions"] }),
  });
  const time = (ms: bigint) => new Date(Number(ms)).toLocaleString(locale);
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">{t.sessionsNote}</p>
      {revoke.isError && <ErrorNote message={m.error} />}
      {q.isPending ? (
        <Spinner label={m.loading} />
      ) : q.isError ? (
        <LoadError error={q.error} onRetry={() => q.refetch()} />
      ) : q.data.sessions.length === 0 ? (
        <p className="text-muted">{t.noSessions}</p>
      ) : (
        <Card className="divide-y divide-line p-0">
          {q.data.sessions.map((s) => (
            <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm">
              <div className="space-y-0.5">
                <div className="font-medium">
                  {s.email} <span className="font-mono text-xs text-muted">{s.client}</span>
                </div>
                <div className="text-xs text-muted">
                  {t.signedInAt} {time(s.createdAt)} · {t.lastUsed} {time(s.lastUsedAt)} · {t.expires} {time(s.expiresAt)}
                </div>
              </div>
              <Button variant="secondary" disabled={revoke.isPending} onClick={() => revoke.mutate(s.id)}>
                {t.revoke}
              </Button>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
