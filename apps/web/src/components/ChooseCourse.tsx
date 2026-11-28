import { TopicStatus } from "@ga/proto/learning/v1/learning_pb";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { dashboardKey, progressKey } from "../lib/guardian.ts";
import { useI18n } from "../lib/i18n.tsx";
import { learning, timeZone } from "../lib/rpc.ts";
import { useCatalog } from "../lib/subject.tsx";
import { CourseCatalog } from "./CourseCatalog.tsx";
import { Forecast } from "./Forecast.tsx";
import { Button, Card, ErrorNote } from "./ui.tsx";

/**
 * ChooseCourse makes a course the current one of its subject, for the caller or
 * for a learner they are a guardian of. Progress stays with the subject, so
 * changing course loses nothing; replacing a current course asks first.
 */
export function ChooseCourse({
  learnerId,
  subject,
  current,
  onChosen,
}: {
  learnerId?: string;
  subject?: string;
  current?: string;
  onChosen?: (courseId: string) => void;
}) {
  const { m, tx } = useI18n();
  const qc = useQueryClient();
  const list = useCatalog();
  const [asked, setAsked] = useState<string>();
  const confirm = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (asked) confirm.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [asked]);
  const choose = useMutation({
    mutationFn: (courseId: string) => learning.chooseCourse({ courseId, learnerId: learnerId ?? "" }),
    onSuccess: async (_, courseId) => {
      setAsked(undefined);
      await qc.invalidateQueries();
      onChosen?.(courseId);
    },
  });
  const title = (id: string | undefined) => tx(list.data?.courses.find((c) => c.id === id)?.title);
  return (
    <div className="space-y-4">
      {choose.isError && <ErrorNote message={m.error} />}
      {asked && (
        <div ref={confirm}>
          <Card className="space-y-3 border-subject">
            <h3 className="font-semibold">{m.switchConfirmTitle(title(asked))}</h3>
            <p className="text-sm text-muted">{m.switchConfirmBody(title(current))}</p>
            <SwitchPreview courseId={asked} current={current} learnerId={learnerId} />
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => choose.mutate(asked)} disabled={choose.isPending}>
                {m.switchConfirm}
              </Button>
              <Button variant="ghost" onClick={() => setAsked(undefined)}>
                {m.cancel}
              </Button>
            </div>
          </Card>
        </div>
      )}
      <CourseCatalog
        subject={subject}
        onChoose={(id) => (current ? setAsked(id) : choose.mutate(id))}
        current={current}
        busy={choose.isPending}
      />
    </div>
  );
}

/** KNOWN are the statuses of a topic the learner knows: learned, due for review, or assumed below the course's floor. */
const KNOWN: ReadonlySet<TopicStatus> = new Set([TopicStatus.LEARNED, TopicStatus.DUE, TopicStatus.ASSUMED]);

/**
 * SwitchPreview shows, before a course is changed (docs/experience.md §5), which of the new course's topics are
 * already known and when it may be finished at the pace of the subject's recent days.
 */
function SwitchPreview({ courseId, current, learnerId = "" }: { courseId: string; current?: string; learnerId?: string }) {
  const { m } = useI18n();
  const progress = useQuery({
    queryKey: progressKey(courseId, learnerId),
    queryFn: () => learning.getCourseProgress({ courseId, learnerId }),
  });
  // The pace and the goals are the subject's, read from the course it is on now.
  const dash = useQuery({
    queryKey: dashboardKey(current ?? "", learnerId),
    queryFn: () => learning.getDashboard({ courseId: current ?? "", timeZone: timeZone(), learnerId }),
    enabled: !!current,
  });
  if (!progress.data) return null;
  const own = progress.data.topics.filter((t) => !t.foundation);
  const known = own.filter((t) => KNOWN.has(t.status)).length;
  return (
    <div className="space-y-2 border-t border-line pt-3">
      <p className="text-sm">{(learnerId ? m.switchTheirKnown : m.switchKnown)(known, own.length)}</p>
      <Forecast
        remaining={progress.data.remainingXp}
        pace={dash.data?.pace ?? 0}
        goalPace={(dash.data?.xp?.goalWeek ?? 0) / 7}
        guardian={!!learnerId}
      />
    </div>
  );
}
