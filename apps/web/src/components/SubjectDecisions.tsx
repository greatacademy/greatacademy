import { Popover } from "@base-ui/react/popover";
import type { GetDashboardResponse } from "@ga/proto/learning/v1/learning_pb";
import { ArrowCounterClockwise, CalendarCheck, CaretDown, Flag, Info } from "@phosphor-icons/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { learning } from "../lib/rpc.ts";
import { ConfirmDialog, Dialog } from "./Dialog.tsx";
import { Forecast } from "./Forecast.tsx";
import { GoalsEditor } from "./GoalsEditor.tsx";
import { Button, Card, ErrorNote } from "./ui.tsx";
import { XpOverview } from "./XpOverview.tsx";

const DAY = 86_400_000;

/** DecidedBy says that a learner's supervisor makes a decision, in place of its control (docs/experience.md §5). */
export function DecidedBy() {
  const { m } = useI18n();
  return <p className="text-sm text-muted">{m.guardianDecides}</p>;
}

/** GoalsCard shows a subject's XP against its weekly goals, and lets the supervisor change the goals. */
export function GoalsCard({ d, learnerId }: { d: GetDashboardResponse; learnerId?: string }) {
  const { m } = useI18n();
  const qc = useQueryClient();
  const [editing, setEditing] = useState(false);
  return (
    <Card className="space-y-4 p-5">
      <div className="flex items-center justify-between gap-2 text-sm text-muted">
        <span className="flex items-center gap-2">
          <Flag size={18} /> {m.goals}
        </span>
        {d.canDecide && (
          <button type="button" className="text-accent" onClick={() => setEditing(true)}>
            {m.setGoals}
          </button>
        )}
      </div>
      {d.xp && <XpOverview xp={d.xp} />}
      {!d.canDecide && <DecidedBy />}
      <Dialog open={editing} onOpenChange={setEditing} title={m.setGoals} description={m.goalsBody}>
        <GoalsEditor
          initial={{ weekdays: d.goals?.weekdays ?? [], paused: d.goals?.paused ?? false }}
          onSave={async (goals) => {
            await learning.setGoals({
              subjectId: d.subjectId,
              learnerId: learnerId ?? "",
              goals: { weekdays: [...goals.weekdays], paused: goals.paused },
            });
            await qc.invalidateQueries();
            setEditing(false);
          }}
        />
      </Dialog>
    </Card>
  );
}

/** daysUntil counts the days from today to a "YYYY-MM-DD" date in the browser's time zone, at least 1. */
function daysUntil(date: string, now: number): number {
  const [y, mo, day] = date.split("-").map(Number);
  const end = new Date(y ?? 1970, (mo ?? 1) - 1, day ?? 1).getTime();
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return Math.max(1, Math.round((end - today.getTime()) / DAY));
}

/** ForecastCard shows when the course may be finished, and against the end date the supervisor set, what it takes. */
export function ForecastCard({ d, learnerId }: { d: GetDashboardResponse; learnerId?: string }) {
  const { m, locale } = useI18n();
  const qc = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(d.endDate);
  const [failed, setFailed] = useState(false);
  const needed = d.endDate ? Math.ceil(d.remainingXp / daysUntil(d.endDate, Date.now())) : 0;
  const ends = d.endDate ? new Date(`${d.endDate}T00:00`).toLocaleDateString(locale, { dateStyle: "medium" }) : "";
  const save = async (endDate: string) => {
    setFailed(false);
    try {
      await learning.setEndDate({ subjectId: d.subjectId, endDate, learnerId: learnerId ?? "" });
      await qc.invalidateQueries();
      setEditing(false);
    } catch {
      setFailed(true);
    }
  };
  return (
    <Card className="space-y-3 p-5">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm text-muted">
        <span className="flex items-center gap-2">
          <CalendarCheck size={18} className="shrink-0" />
          <span className="whitespace-nowrap">
            {m.forecast}
            <Popover.Root>
              <Popover.Trigger aria-label={m.forecastHowLabel} className="ml-1 inline-flex align-[-3px] text-muted hover:text-ink">
                <Info size={16} />
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Positioner side="bottom" align="start" sideOffset={4} className="z-50">
                  <Popover.Popup className="max-w-72 rounded-xl border border-line bg-surface p-3 text-sm text-ink shadow-lg outline-none">
                    {m.forecastHow}
                  </Popover.Popup>
                </Popover.Positioner>
              </Popover.Portal>
            </Popover.Root>
          </span>
        </span>
        {d.canDecide && !d.finished && (
          <button
            type="button"
            className="shrink-0 text-accent"
            onClick={() => {
              setValue(d.endDate);
              setFailed(false);
              setEditing(true);
            }}
          >
            {d.endDate ? m.endDateChange : m.endDateSet}
          </button>
        )}
      </div>
      {d.finished ? (
        <p className="text-sm text-good">{m.forecastDone}</p>
      ) : (
        <>
          {d.endDate && (
            <div className="space-y-1 rounded-xl bg-subject-soft p-3 text-sm text-on-subject-soft">
              <div className="font-medium">{m.endDateIs(ends)}</div>
              <div>{d.pace >= needed ? m.endDateOnPace(needed) : m.endDateBehind(needed)}</div>
            </div>
          )}
          <Forecast remaining={d.remainingXp} pace={d.pace} goalPace={(d.xp?.goalWeek ?? 0) / 7} guardian={!!learnerId} />
        </>
      )}
      <Dialog open={editing} onOpenChange={setEditing} title={d.endDate ? m.endDateChange : m.endDateSet} width="sm">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            void save(value);
          }}
        >
          <label className="block space-y-1.5 text-sm">
            <span className="text-muted">{m.endDateBody}</span>
            <input
              type="date"
              value={value}
              min={new Date().toLocaleDateString("en-CA")}
              onChange={(e) => setValue(e.target.value)}
              className="block w-full rounded-lg border border-line bg-surface px-3 py-2"
            />
          </label>
          {failed && <ErrorNote message={m.error} />}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            {d.endDate && (
              <Button type="button" variant="ghost" className="sm:mr-auto" onClick={() => void save("")}>
                {m.endDateClear}
              </Button>
            )}
            <Button type="button" variant="ghost" onClick={() => setEditing(false)}>
              {m.cancel}
            </Button>
            <Button type="submit" disabled={!value}>
              {m.save}
            </Button>
          </div>
        </form>
      </Dialog>
      {!d.canDecide && !d.finished && <DecidedBy />}
    </Card>
  );
}

/**
 * StartOverCard lets the supervisor start a subject over (docs/experience.md §3): retake the course's diagnostic,
 * which asks again what it placed, or reset the subject's knowledge profile, which forgets every topic. It stays folded
 * until opened, since both are rarely right; each asks first, and XP and history stay either way.
 */
export function StartOverCard({ d, learnerId }: { d: GetDashboardResponse; learnerId?: string }) {
  const { m } = useI18n();
  const qc = useQueryClient();
  const [asked, setAsked] = useState<"retake" | "reset">();
  const run = useMutation({
    mutationFn: async (what: "retake" | "reset") => {
      if (what === "retake") await learning.retakeDiagnostic({ courseId: d.courseId, learnerId: learnerId ?? "" });
      else await learning.resetKnowledge({ subjectId: d.subjectId, learnerId: learnerId ?? "" });
    },
    onSuccess: async () => {
      setAsked(undefined);
      await qc.invalidateQueries();
    },
  });
  if (!d.canDecide) return null;
  return (
    <details className="group rounded-2xl border border-dashed border-line bg-surface/60 p-5 open:border-solid open:bg-surface open:shadow-card">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm text-muted select-none [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <ArrowCounterClockwise size={18} /> {m.startOver}
        </span>
        <CaretDown size={14} weight="bold" className="transition group-open:rotate-180" />
      </summary>
      <div className="mt-4 space-y-4">
        {d.diagnosed && (
          <div className="space-y-2">
            <p className="text-sm text-muted">{m.retakeBody}</p>
            <Button variant="secondary" onClick={() => setAsked("retake")}>
              {m.retakeDiagnostic}
            </Button>
          </div>
        )}
        <div className="space-y-2">
          <p className="text-sm text-muted">{m.resetBody}</p>
          <Button variant="danger" onClick={() => setAsked("reset")}>
            {m.resetKnowledge}
          </Button>
        </div>
      </div>
      <ConfirmDialog
        open={asked !== undefined}
        onOpenChange={(open) => {
          if (!open) {
            setAsked(undefined);
            run.reset();
          }
        }}
        title={asked === "reset" ? m.resetConfirmTitle : m.retakeConfirmTitle}
        body={asked === "reset" ? m.resetConfirmBody : m.retakeConfirmBody}
        confirm={asked === "reset" ? m.resetKnowledge : m.retakeDiagnostic}
        danger={asked === "reset"}
        busy={run.isPending}
        error={run.isError ? m.error : undefined}
        onConfirm={() => asked && run.mutate(asked)}
      />
    </details>
  );
}
