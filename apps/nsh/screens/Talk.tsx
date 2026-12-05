import type {
  Conversation,
  Session as ConversationSession,
  GetConversationResponse,
  ListConversationsResponse,
} from "@ga/proto/conversation/v1/conversation_pb";
import { cleanup, type JSX, Scroll, type ScrollRef, signal, Text, View } from "nsh";
import { NavPage } from "nsh/base";
import checkCircle from "../assets/icons/check-circle.svg";
import xCircle from "../assets/icons/x-circle.svg";
import { m, tx } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { markChanged, query } from "../lib/query.ts";
import { conversation } from "../lib/rpc.ts";
import { Action, Card, colors, ErrorNote, headerStyle, Icon, Loaded, Muted, Quiet, Skeleton } from "../lib/ui.tsx";
import { isDenied, VoiceSession, voiceAvailable } from "../lib/voice.ts";
import { Header } from "./Header.tsx";
import { Illustration } from "./Illustration.tsx";
import { ReportProblem } from "./ReportProblem.tsx";
import { Bar } from "./SubjectCards.tsx";

type Phase = "check" | "connecting" | "live" | "over";

interface Caption {
  readonly speaker: "learner" | "tutor";
  readonly text: string;
}

/** conversationsQuery reads the conversations of a course, as the Talk page offers them. */
export function conversationsQuery(courseId: () => string | undefined) {
  return query(
    courseId,
    (id) => ["conversations", id],
    (id, { signal: abort }) => conversation.listConversations({ courseId: id }, { signal: abort }),
  );
}

/** unavailableNote says why the conversations of a course cannot be had now, or nothing. */
function unavailableNote(list: ListConversationsResponse | undefined, conv: Conversation): string {
  const u = list?.unavailable;
  if (u === "voice-off") return m().conversationsOff;
  if (u === "daily-limit") return m().conversationsDailyLimit;
  if (u === "speech-daily") return m().speechDailyUsed;
  if (u === "speech-monthly") return m().speechMonthlyUsed;
  return (list?.speechMinutesLeft ?? 0) < conv.minutes ? m().speechTooShort : m().conversationNotOffered;
}

/** Outcome is how a conversation went once judged, as on the web: done or not, its XP, and what to try next time. */
function Outcome(props: { session: ConversationSession }) {
  const s = () => props.session;
  const met = () => s().criteria.filter((c) => c.met).length;
  return (
    <If when={s().judgment !== ""} else={<Muted>{m().conversationJudging}</Muted>}>
      <If when={s().judgment !== "failed"} else={<Muted>{m().conversationJudgingFailed}</Muted>}>
        <View style={{ backgroundColor: colors().page, borderRadius: 12, gap: 6, padding: 12 }}>
          <View style={{ alignItems: "flex-start", flexDirection: "row", gap: 8 }}>
            <Icon src={s().done ? checkCircle : xCircle} size={20} color={s().done ? colors().good : colors().bad} />
            <Text style={{ color: colors().ink, flex: 1, fontSize: 15, fontWeight: "500" }}>
              {s().blownOff
                ? m().conversationBlownOff
                : s().done
                  ? m().conversationDone(s().xp)
                  : m().conversationNotDone(met(), s().criteria.length, s().xp)}
            </Text>
          </View>
          <If when={!s().done && s().feedback.length > 0}>
            <View style={{ gap: 2, paddingLeft: 28 }}>
              <Text style={{ color: colors().muted, fontSize: 12, fontWeight: "600" }}>{m().nextTime}</Text>
              <Each of={s().feedback}>{(f) => <Muted>{`• ${f()}`}</Muted>}</Each>
            </View>
          </If>
        </View>
      </If>
    </If>
  );
}

/** Line is one caption: the tutor's on the left, the learner's on the right; `report` goes under a tutor's line. */
function Line(props: { caption: Caption; report?: JSX.Element | undefined }) {
  const tutor = () => props.caption.speaker === "tutor";
  return (
    <View
      style={{ alignItems: tutor() ? "flex-start" : "flex-end", gap: 2, paddingLeft: tutor() ? 0 : 32, paddingRight: tutor() ? 32 : 0 }}
    >
      <Muted>{tutor() ? m().tutor : m().you}</Muted>
      <View
        style={{
          backgroundColor: tutor() ? colors()["accent-soft"] : colors().line,
          borderRadius: 12,
          paddingHorizontal: 12,
          paddingVertical: 8,
        }}
      >
        <Text style={{ color: colors().ink, fontSize: 15 }}>{props.caption.text}</Text>
      </View>
      {props.report}
    </View>
  );
}

/** Live is a conversation in progress or over: the levels, the captions and what to do next. */
function Live(props: { conv: Conversation; courseId: string; past?: string | undefined; note: string }) {
  const phase = signal<Phase>(props.past ? "over" : "check");
  const voice = signal<VoiceSession | undefined>(undefined);
  const problem = signal("");
  const captions = signal<readonly Caption[]>([]);
  const reason = signal("");
  const result = signal<GetConversationResponse | undefined>(undefined);
  const sessionId = signal(props.past ?? "");
  const level = signal(0);
  const tutorLevel = signal(0);
  let scroll: ScrollRef | undefined;
  let gone = false;

  const levels = setInterval(() => {
    const v = voice();
    if (!v || phase() === "over") return;
    level.set(v.inputLevel());
    tutorLevel.set(v.outputLevel());
  }, 50);
  cleanup(() => {
    gone = true;
    clearInterval(levels);
    voice()?.close();
  });

  const allow = async () => {
    problem.set("");
    if (!voiceAvailable()) {
      problem.set(m().micUnsupported);
      return;
    }
    try {
      const v = await VoiceSession.capture({ message() {}, closed() {}, silent: (device) => problem.set(m().micSilent(device)) });
      if (gone) v.close();
      else voice.set(v);
    } catch (err) {
      problem.set(isDenied(err) ? m().micBlocked : m().micFailed);
    }
  };

  // The voice service writes the result just after the socket closes, and a model judges it a little later, so it is
  // read again until judged. Once judged, the path and the history change: the conversation may be done.
  const summarize = async (sessionId: string) => {
    for (let i = 0; i < 40 && !gone; i++) {
      try {
        const r = await conversation.getConversation({ sessionId });
        result.set(r);
        if (r.session?.status !== "active" && r.session?.judgment !== "") {
          markChanged();
          return;
        }
      } catch {
        return;
      }
      await new Promise((done) => setTimeout(done, 1500));
    }
  };
  if (props.past) void summarize(props.past);

  const begin = async () => {
    const v = voice();
    if (!v) return;
    problem.set("");
    phase.set("connecting");
    let started: Awaited<ReturnType<typeof conversation.startConversation>>;
    try {
      started = await conversation.startConversation({ courseId: props.courseId, conversationId: props.conv.id });
    } catch {
      problem.set(m().conversationRefused(""));
      phase.set("check");
      return;
    }
    let refused = "";
    sessionId.set(started.sessionId);
    v.handle({
      message(msg) {
        if (msg.type === "ready") phase.set("live");
        else if (msg.type === "caption") {
          captions.set([...captions(), { speaker: msg.speaker, text: msg.text }]);
          setTimeout(() => scroll?.scrollTo({ y: 100_000, animated: true }), 50);
        } else if (msg.type === "ended") reason.set(msg.reason);
        else if (msg.type === "error") refused = msg.code;
      },
      closed(failed) {
        if (failed || refused) problem.set(m().conversationRefused(refused));
        phase.set("over");
        markChanged();
        void summarize(started.sessionId);
      },
      silent: (device) => problem.set(m().micSilent(device)),
    });
    v.connect(started.url, started.ticket);
  };

  const again = () => {
    voice.set(undefined);
    captions.set([]);
    reason.set("");
    result.set(undefined);
    sessionId.set("");
    problem.set("");
    phase.set("check");
  };

  const session = () => result()?.session;
  const shown = (): readonly Caption[] => {
    const lines = result()?.lines ?? [];
    return lines.length > 0 ? lines.map((l) => ({ speaker: l.speaker === "tutor" ? "tutor" : "learner", text: l.text })) : captions();
  };
  const ended = () => (session()?.status === "ended" ? (session()?.reason ?? "") : reason());
  // A conversation that ended may be reported, as on the web: line by line where its transcript was kept, else as a whole.
  const reportable = () => (phase() === "over" && session()?.status === "ended" ? sessionId() : "");
  const kept = () => (result()?.lines.length ?? 0) > 0;

  return (
    <Scroll ref={(r) => (scroll = r)} style={{ flex: 1 }}>
      <View style={{ alignSelf: "center", gap: 16, maxWidth: 720, padding: 16, paddingBottom: 32, width: "100%" }}>
        <Text style={{ color: colors().ink, fontSize: 24, fontWeight: "700" }}>{tx(props.conv.title)}</Text>
        <If when={phase() === "check"}>
          <Illustration path={props.conv.illustration} />
        </If>
        <Card>
          <Muted>{m().yourTask}</Muted>
          <Text style={{ color: colors().ink, fontSize: 15 }}>{tx(props.conv.task)}</Text>
          <Muted>{m().aboutMinutes(props.conv.minutes)}</Muted>
        </Card>
        <If when={problem()}>
          <ErrorNote message={problem()} />
        </If>

        <If when={phase() === "check"}>
          <Card>
            <Text style={{ color: colors().ink, fontSize: 18, fontWeight: "600" }}>{m().micCheck}</Text>
            <Muted>{m().micCheckBody}</Muted>
            <If when={voice()} else={<Action label={m().micAllow} onPress={() => void allow()} />}>
              <Bar share={level()} color={colors().good} />
              <Action label={m().beginConversation} disabled={!props.conv.available} onPress={() => void begin()} />
            </If>
            <If when={!props.conv.available}>
              <Muted>{props.note}</Muted>
            </If>
          </Card>
        </If>

        <If when={phase() === "connecting"}>
          <Muted>{m().connecting}</Muted>
        </If>

        <If when={phase() === "live" || phase() === "over"}>
          <Card>
            <If when={phase() === "live"}>
              <Muted>{m().yourTurn}</Muted>
              <View style={{ alignItems: "center", flexDirection: "row", gap: 12 }}>
                <View style={{ width: 48 }}>
                  <Muted>{m().tutor}</Muted>
                </View>
                <View style={{ flex: 1 }}>
                  <Bar share={tutorLevel()} color={colors().accent} />
                </View>
              </View>
              <View style={{ alignItems: "center", flexDirection: "row", gap: 12 }}>
                <View style={{ width: 48 }}>
                  <Muted>{m().you}</Muted>
                </View>
                <View style={{ flex: 1 }}>
                  <Bar share={level()} color={colors().good} />
                </View>
              </View>
            </If>
            <If when={phase() === "over"}>
              <Text style={{ color: colors().ink, fontSize: 18, fontWeight: "600" }}>{m().conversationOver}</Text>
              <If when={ended()}>
                <Muted>{m().endReasons[ended()] ?? ""}</Muted>
              </If>
              <If when={session()?.status === "ended"}>
                <Muted>{`${m().youSaid(session()?.learnerLines ?? 0)} · ${m().minutes(Math.max(1, Math.round((session()?.durationSecs ?? 0) / 60)))}`}</Muted>
              </If>
              <If when={session()?.status === "ended" && (result()?.lines.length ?? 0) === 0 && captions().length > 0}>
                <Muted>{m().transcriptNotKept}</Muted>
              </If>
              <If when={session()?.status === "ended" ? session() : undefined}>{(s) => <Outcome session={s()} />}</If>
            </If>
            <View style={{ gap: 10 }}>
              <Each of={[...shown().entries()]}>
                {(entry) => {
                  const [n, c] = entry();
                  return (
                    <Line
                      caption={c}
                      report={
                        reportable() && kept() && c.speaker === "tutor" ? (
                          <ReportProblem
                            compact
                            align="start"
                            place={{ courseId: props.courseId, step: "conversation", sessionId: reportable(), index: n }}
                          />
                        ) : undefined
                      }
                    />
                  );
                }}
              </Each>
            </View>
            <If
              when={phase() === "live"}
              else={
                <View style={{ gap: 8 }}>
                  {/* A conversation done is off the path, and is not had again. */}
                  <If when={props.conv.available && !session()?.done}>
                    <Quiet label={m().talkAgain} onPress={again} />
                  </If>
                  <Quiet label={m().backToLearn} onPress={() => nav.pop()} />
                  <If when={reportable() && !kept()}>
                    <ReportProblem place={{ courseId: props.courseId, step: "conversation", sessionId: reportable(), index: 0 }} />
                  </If>
                </View>
              }
            >
              <Quiet label={m().endConversation} onPress={() => voice()?.finish()} />
            </If>
          </Card>
        </If>
      </View>
    </Scroll>
  );
}

/**
 * Talk is one spoken conversation with the AI tutor (S6): a microphone check, live captions, and how it went once
 * judged, which also takes a conversation done off the path. With `sessionId`, it shows a conversation had before.
 */
export function Talk(props: { courseId: string; conversationId: string; sessionId?: string | undefined }) {
  const rpc = conversationsQuery(() => props.courseId);
  // A conversation had before is read with its session, which names it even once it is no longer offered.
  const past = query(
    () => props.sessionId,
    (id) => ["conversation", id],
    (id, { signal: abort }) => conversation.getConversation({ sessionId: id }, { signal: abort }),
  );
  return (
    <NavPage headerStyle={headerStyle()} title={m().conversation} header={<Header title={m().conversation} />}>
      <View style={{ backgroundColor: colors().page, flex: 1 }}>
        <Loaded rpc={rpc} skeleton={<Skeleton rows={3} />}>
          {(data) => (
            <If
              when={data().conversations.find((c) => c.id === props.conversationId) ?? past()?.conversation}
              else={
                <View style={{ padding: 16 }}>
                  <If when={!props.sessionId || past()} else={<Skeleton rows={3} />}>
                    <Muted>{m().conversationNotOffered}</Muted>
                  </If>
                </View>
              }
            >
              {(conv) => <Live conv={conv()} courseId={props.courseId} past={props.sessionId} note={unavailableNote(data(), conv())} />}
            </If>
          )}
        </Loaded>
      </View>
    </NavPage>
  );
}
