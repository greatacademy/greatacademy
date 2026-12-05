import type { Session as ConversationSession } from "@ga/proto/conversation/v1/conversation_pb";
import { ArrowLeft, CheckCircle, Microphone, PhoneDisconnect, XCircle } from "@phosphor-icons/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { conversationsNote, conversationsQuery } from "../../../components/Conversations.tsx";
import { Illustration } from "../../../components/Illustration.tsx";
import { LoadError } from "../../../components/LoadError.tsx";
import { ReportProblem } from "../../../components/ReportProblem.tsx";
import { Bar, Button, buttonClass, Card, ErrorNote, Spinner } from "../../../components/ui.tsx";
import { useI18n } from "../../../lib/i18n.tsx";
import { conversation } from "../../../lib/rpc.ts";
import { useSubjectPlace } from "../../../lib/subject.tsx";
import { isDenied, microphoneAllowed, VoiceSession } from "../../../lib/voice.ts";

/** TalkSearch opens a conversation had before, by its session, on how it went. */
type TalkSearch = { session?: string };

export const Route = createFileRoute("/$subject/talk/$conversationId")({
  component: Talk,
  validateSearch: (s: Record<string, unknown>): TalkSearch => (typeof s.session === "string" ? { session: s.session } : {}),
});

type Phase = "check" | "connecting" | "live" | "over";

interface Caption {
  /** n is the caption's place in the conversation, which keys it. */
  readonly n: number;
  readonly speaker: "learner" | "tutor";
  readonly text: string;
}

/**
 * Talk is one spoken conversation with the AI tutor: a microphone check, live captions, and how it went once judged,
 * which also takes a conversation done off the path. With a session in its search, it shows a conversation had before.
 */
function Talk() {
  const { subject, conversationId } = Route.useParams();
  const past = Route.useSearch().session;
  const courseId = useSubjectPlace()?.enrollment?.courseId ?? "";
  const { m, tx } = useI18n();
  const qc = useQueryClient();
  const list = useQuery({ ...conversationsQuery(courseId), enabled: !!courseId });
  const [phase, setPhase] = useState<Phase>(past ? "over" : "check");
  const [voice, setVoice] = useState<VoiceSession>();
  const [problem, setProblem] = useState("");
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [reason, setReason] = useState("");
  const [sessionId, setSessionId] = useState(past ?? "");
  const [level, setLevel] = useState(0);
  const [tutorLevel, setTutorLevel] = useState(0);
  const end = useRef<HTMLDivElement>(null);

  // The microphone and the socket close when the page is left.
  useEffect(() => () => voice?.close(), [voice]);

  useEffect(() => {
    if (!voice || phase === "over") return;
    let frame = 0;
    const tick = () => {
      setLevel(voice.inputLevel());
      setTutorLevel(voice.outputLevel());
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [voice, phase]);

  const count = captions.length;
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new caption scrolls the list.
  useEffect(() => {
    // Only a caption moves the page: on arrival the page stays at its top. Recent browsers' scrollIntoView returns a
    // promise, which an effect must not.
    if (count > 0) void end.current?.scrollIntoView({ block: "nearest" });
  }, [count]);

  const result = useQuery({
    queryKey: ["conversation", sessionId],
    queryFn: () => conversation.getConversation({ sessionId }),
    enabled: phase === "over" && !!sessionId,
    // The voice service writes the result just after the socket closes, and a model judges it a little later.
    refetchInterval: (q) => {
      const s = q.state.data?.session;
      return (!s || s.status === "active" || s.judgment === "") && q.state.dataUpdateCount < 40 ? 1500 : false;
    },
  });
  const judgment = result.data?.session?.judgment ?? "";
  // Once judged, the path and the history change: the conversation may be done, and it has earned its XP.
  useEffect(() => {
    if (judgment !== "judged") return;
    void qc.invalidateQueries({ queryKey: ["dashboard"] });
    void qc.invalidateQueries({ queryKey: ["history"] });
    void list.refetch();
  }, [judgment, qc, list.refetch]);

  if (list.isPending || (past && result.isPending)) return <Spinner label={m.loading} />;
  if (list.isError) return <LoadError error={list.error} onRetry={() => list.refetch()} />;
  if (result.isError) return <LoadError error={result.error} onRetry={() => result.refetch()} />;
  const conv = list.data.conversations.find((c) => c.id === conversationId) ?? result.data?.conversation;
  const back = (
    <Link to="/$subject" params={{ subject }} className={buttonClass("ghost", "-ml-4")}>
      <ArrowLeft size={16} /> {m.backToLearn}
    </Link>
  );
  if (!conv)
    return (
      <div className="space-y-4">
        {back}
        <p className="text-muted">{m.conversationNotOffered}</p>
      </div>
    );

  async function allow() {
    setProblem("");
    if (!microphoneAllowed()) {
      setProblem(m.micUnsupported);
      return;
    }
    try {
      const v = await VoiceSession.capture({
        message() {},
        closed() {},
        silent: (device) => setProblem(m.micSilent(device)),
      });
      setVoice(v);
    } catch (err) {
      setProblem(isDenied(err) ? m.micBlocked : m.conversationRefused(""));
    }
  }

  async function begin() {
    if (!voice) return;
    setProblem("");
    setPhase("connecting");
    let started: Awaited<ReturnType<typeof conversation.startConversation>>;
    try {
      started = await conversation.startConversation({ courseId, conversationId });
    } catch {
      setProblem(m.conversationRefused(""));
      setPhase("check");
      void list.refetch();
      return;
    }
    setSessionId(started.sessionId);
    let refused = "";
    voice.handle({
      message(msg) {
        if (msg.type === "ready") setPhase("live");
        else if (msg.type === "caption") setCaptions((c) => [...c, { n: c.length, speaker: msg.speaker, text: msg.text }]);
        else if (msg.type === "ended") setReason(msg.reason);
        else if (msg.type === "error") refused = msg.code;
      },
      closed(failed) {
        if (failed || refused) setProblem(m.conversationRefused(refused));
        setPhase("over");
        void list.refetch();
      },
      silent: (device) => setProblem(m.micSilent(device)),
    });
    voice.connect(started.url, started.ticket);
  }

  const session = result.data?.session;
  const lines = result.data?.lines ?? [];
  const shown: readonly Caption[] =
    lines.length > 0 ? lines.map((l, n) => ({ n, speaker: l.speaker === "tutor" ? "tutor" : "learner", text: l.text })) : captions;
  const ended = session?.status === "ended" ? session.reason : reason;
  // A conversation that ended may be reported, line by line where its transcript was kept.
  const reportable = phase === "over" && session?.status === "ended" ? sessionId : "";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2">
        {back}
        <h1 className="text-2xl font-semibold tracking-tight">{tx(conv.title)}</h1>
      </div>
      {phase === "check" && <Illustration path={conv.illustration} className="w-full" />}
      <Card className="space-y-1 p-4">
        <div className="text-sm font-medium text-muted">{m.yourTask}</div>
        <p>{tx(conv.task)}</p>
        <p className="text-sm text-muted">{m.aboutMinutes(conv.minutes)}</p>
      </Card>
      {problem && <ErrorNote message={problem} />}

      {phase === "check" && (
        <Card className="space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Microphone size={20} /> {m.micCheck}
          </h2>
          <p className="text-sm text-muted">{m.micCheckBody}</p>
          {voice ? (
            <>
              <Bar value={level} className="bg-good" />
              <Button onClick={() => void begin()} disabled={!conv.available}>
                {m.beginConversation}
              </Button>
              {!conv.available && (
                <p className="text-sm text-muted">
                  {conversationsNote(m, list.data.unavailable) ||
                    (list.data.speechMinutesLeft < conv.minutes ? m.speechTooShort : m.conversationNotOffered)}
                </p>
              )}
            </>
          ) : (
            <Button onClick={() => void allow()}>{m.micAllow}</Button>
          )}
        </Card>
      )}

      {phase === "connecting" && <Spinner label={m.connecting} />}

      {(phase === "live" || phase === "over") && (
        <Card className="space-y-4">
          {phase === "live" && (
            <div className="space-y-3">
              <p className="text-sm text-muted">{m.yourTurn}</p>
              <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 text-sm">
                <span className="text-muted">{m.tutor}</span>
                <Bar value={tutorLevel} />
                <span className="text-muted">{m.you}</span>
                <Bar value={level} className="bg-good" />
              </div>
            </div>
          )}
          {phase === "over" && (
            <div className="space-y-1">
              <h2 className="text-lg font-semibold">{m.conversationOver}</h2>
              {ended && <p className="text-sm text-muted">{m.endReasons[ended] ?? ""}</p>}
              {session && session.status === "ended" && (
                <p className="text-sm text-muted">
                  {m.youSaid(session.learnerLines)} · {m.minutes(Math.max(1, Math.round(session.durationSecs / 60)))}
                </p>
              )}
              {session?.status === "ended" && lines.length === 0 && captions.length > 0 && (
                <p className="text-sm text-muted">{m.transcriptNotKept}</p>
              )}
            </div>
          )}
          {phase === "over" && session?.status === "ended" && <Outcome session={session} />}
          <div className="max-h-[50vh] space-y-2 overflow-y-auto" aria-live="polite">
            {shown.map((c) => (
              <div key={c.n} className={c.speaker === "tutor" ? "pr-8" : "pl-8 text-right"}>
                <div className="text-xs text-muted">{c.speaker === "tutor" ? m.tutor : m.you}</div>
                <div className={`inline-block rounded-xl px-3 py-2 ${c.speaker === "tutor" ? "bg-accent-soft" : "bg-line/50"}`}>
                  {c.text}
                </div>
                {reportable && c.speaker === "tutor" && lines.length > 0 && (
                  <ReportProblem compact place={{ courseId, step: "conversation", sessionId: reportable, index: c.n }} className="ml-1" />
                )}
              </div>
            ))}
            <div ref={end} />
          </div>
          {phase === "live" ? (
            <Button variant="secondary" onClick={() => voice?.finish()}>
              <PhoneDisconnect size={16} /> {m.endConversation}
            </Button>
          ) : (
            <div className="flex flex-wrap gap-2">
              {conv.available && !session?.done && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setVoice(undefined);
                    setCaptions([]);
                    setReason("");
                    setSessionId("");
                    setProblem("");
                    setPhase("check");
                    void list.refetch();
                  }}
                >
                  {m.talkAgain}
                </Button>
              )}
              <Link to="/$subject" params={{ subject }} className={buttonClass("ghost")}>
                {m.backToLearn}
              </Link>
              {reportable && lines.length === 0 && (
                <ReportProblem place={{ courseId, step: "conversation", sessionId: reportable, index: 0 }} className="ml-auto" />
              )}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

/** Outcome says how a conversation went once judged: done, or how much of it, with what it earned and what to work on. */
function Outcome({ session }: { session: ConversationSession }) {
  const { m } = useI18n();
  if (session.judgment === "") return <Spinner label={m.conversationJudging} />;
  if (session.judgment === "failed") return <p className="text-sm text-muted">{m.conversationJudgingFailed}</p>;
  const met = session.criteria.filter((c) => c.met).length;
  return (
    <div className="space-y-2 rounded-xl bg-page p-4 text-sm">
      <p className="flex items-start gap-2 font-medium">
        {session.done ? (
          <CheckCircle size={20} weight="fill" className="shrink-0 text-good" />
        ) : (
          <XCircle size={20} weight="fill" className="shrink-0 text-bad" />
        )}
        <span>
          {session.blownOff
            ? m.conversationBlownOff
            : session.done
              ? m.conversationDone(session.xp)
              : m.conversationNotDone(met, session.criteria.length, session.xp)}
        </span>
      </p>
      {!session.done && session.feedback.length > 0 && (
        <div className="space-y-1 pl-7">
          <div className="text-xs font-semibold tracking-wide text-muted uppercase">{m.nextTime}</div>
          <ul className="list-disc space-y-0.5 pl-4 text-muted">
            {session.feedback.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
