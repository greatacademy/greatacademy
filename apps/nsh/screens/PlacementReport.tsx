import type { GetDashboardResponse } from "@ga/proto/learning/v1/learning_pb";
import { signal, Text, View } from "nsh";
import { dayText } from "../lib/dates.ts";
import { errorText, language, m, tx } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { markChanged, query } from "../lib/query.ts";
import { catalog, learning } from "../lib/rpc.ts";
import { Action, Card, colors, ErrorNote, Muted, Quiet } from "../lib/ui.tsx";

const DAY = 86_400_000;

/** PACES are the XP per day the report gives finish dates at, from gentle to intense. */
const PACES = [15, 30, 50, 70, 100];

/** useCourseChoice chooses or keeps a course for the learner, or for a learner the caller is a guardian of, then reads the pages again. */
function useCourseChoice(learnerId: string | undefined, after: () => void) {
  const busy = signal(false);
  const error = signal("");
  const run = async (call: () => Promise<unknown>) => {
    busy.set(true);
    error.set("");
    try {
      await call();
      markChanged();
      after();
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  return {
    busy,
    error,
    choose: (courseId: string) => run(() => learning.chooseCourse({ courseId, learnerId: learnerId ?? "" })),
    keep: (courseId: string) => run(() => learning.keepCourse({ courseId, learnerId: learnerId ?? "" })),
  };
}

/** courseTitle names a course by id from the catalog. */
function useCourseTitle() {
  const list = query(["courses"], ({ signal: abort }) => catalog.listCourses({}, { signal: abort }));
  return (id: string) => tx(list()?.courses.find((course) => course.id === id)?.title) || id;
}

/**
 * PlacementReport sums up a course's diagnostic: how much is known, the foundations
 * to fill in, when the course may be finished, and the course recommended. Whoever
 * chooses the course keeps it or takes the recommended one. A learner who does not choose their course does not see it,
 * as on the web.
 */
export function PlacementReport(props: { dash: GetDashboardResponse; learnerId?: string; onAnswered: () => void }) {
  const title = useCourseTitle();
  const choice = useCourseChoice(props.learnerId, props.onAnswered);
  const date = (xpPerDay: number) => dayText(new Date(Date.now() + Math.ceil(props.dash.remainingXp / xpPerDay) * DAY), language());
  return (
    <If when={props.dash.canDecide ? props.dash.report : undefined}>
      {(r) => (
        <Card>
          <Text style={{ color: colors().ink, fontSize: 17, fontWeight: "600" }}>{m().reportTitle}</Text>
          <Text style={{ color: colors().ink, fontSize: 15 }}>{m().reportPlaced(r().placed, r().total)}</Text>
          <If when={r().foundations > 0}>
            <Muted>{m().reportFoundations(r().foundations)}</Muted>
          </If>
          <If when={props.dash.remainingXp > 0}>
            <View style={{ gap: 2 }}>
              <Each of={PACES}>{(pace) => <Muted>{m().reportFinish(pace(), date(pace()))}</Muted>}</Each>
            </View>
          </If>
          <Text style={{ color: colors().ink, fontSize: 15, fontWeight: "600" }}>
            {r().recommended ? (r().earlier ? m().reportEarlier : m().reportLater)(title(r().recommended)) : m().reportStay}
          </Text>
          <If when={props.learnerId && props.dash.awaitingGuardian}>
            <Muted>{m().reportHolds}</Muted>
          </If>
          <If when={!props.learnerId && props.dash.canDecide}>
            <Muted>{m().reportHoldsSelf}</Muted>
          </If>
          <If when={choice.error()}>
            <ErrorNote message={choice.error()} />
          </If>
          <If when={r().recommended}>
            <Action
              label={m().reportSwitch(title(r().recommended))}
              disabled={choice.busy()}
              onPress={() => void choice.choose(r().recommended)}
            />
          </If>
          <If
            when={r().recommended}
            else={<Action label={m().reportOk} disabled={choice.busy()} onPress={() => void choice.keep(props.dash.courseId)} />}
          >
            <Quiet label={m().reportKeep} disabled={choice.busy()} onPress={() => void choice.keep(props.dash.courseId)} />
          </If>
        </Card>
      )}
    </If>
  );
}

/**
 * StartEarlier offers, while a course's diagnostic is due and the course needs more topics of earlier courses than its
 * own, to start with the course it builds on instead, as on the web.
 */
export function StartEarlier(props: { dash: GetDashboardResponse; learnerId?: string; onChosen: () => void }) {
  const title = useCourseTitle();
  const choice = useCourseChoice(props.learnerId, props.onChosen);
  return (
    <If when={props.dash.startEarlier && !props.dash.active}>
      <Card>
        <Text style={{ color: colors().ink, fontSize: 17, fontWeight: "600" }}>{m().earlierTitle}</Text>
        <Text style={{ color: colors().ink, fontSize: 15 }}>{m().earlierBody(props.dash.foundations, title(props.dash.startEarlier))}</Text>
        <If when={choice.error()}>
          <ErrorNote message={choice.error()} />
        </If>
        <If when={props.dash.canDecide} else={<Muted>{m().earlierAskGuardian}</Muted>}>
          <Quiet
            label={m().earlierSwitch(title(props.dash.startEarlier))}
            disabled={choice.busy()}
            onPress={() => void choice.choose(props.dash.startEarlier)}
          />
        </If>
      </Card>
    </If>
  );
}

/**
 * AwaitingGuardian tells a learner who does not choose their course that a diagnostic report recommending another waits
 * for their guardian, and that only reviews go on meanwhile, as on the web.
 */
export function AwaitingGuardian(props: { dash: GetDashboardResponse; learnerId?: string }) {
  return (
    <If when={props.dash.awaitingGuardian && !props.learnerId}>
      <Card tone="warn">
        <Text style={{ color: colors().warn, fontSize: 17, fontWeight: "600" }}>{m().awaitingTitle}</Text>
        <Text style={{ color: colors().ink, fontSize: 15 }}>{m().awaitingBody}</Text>
      </Card>
    </If>
  );
}

/**
 * CourseDone congratulates on a finished course that no course follows on the learner's route, and points to the
 * catalog for another, as on the web.
 */
export function CourseDone(props: { dash: GetDashboardResponse }) {
  return (
    <If when={props.dash.finished}>
      <Card>
        <Text style={{ color: colors().good, fontSize: 17, fontWeight: "600" }}>{m().courseDone}</Text>
        <Muted>{m().courseDoneBody}</Muted>
        <If when={props.dash.canDecide} else={<Muted>{m().courseDoneAsk}</Muted>}>
          <Quiet label={m().courseDoneBrowse} onPress={() => nav.push({ name: "courses" })} />
        </If>
      </Card>
    </If>
  );
}

/** Promoted tells a learner who finished a course that they moved on to the next on their route, until they start work in it. */
export function Promoted(props: { dash: GetDashboardResponse }) {
  const title = useCourseTitle();
  return (
    <If when={props.dash.promotedFrom}>
      <Card>
        <Text style={{ color: colors().good, fontSize: 17, fontWeight: "600" }}>{m().promotedTitle(title(props.dash.courseId))}</Text>
        <Text style={{ color: colors().ink, fontSize: 15 }}>{m().promotedBody(title(props.dash.promotedFrom))}</Text>
      </Card>
    </If>
  );
}
