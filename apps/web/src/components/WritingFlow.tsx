import type { Feedback, Question, Session } from "@ga/proto/learning/v1/learning_pb";
import { CheckCircle, Circle, PencilSimple } from "@phosphor-icons/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { errorText } from "../lib/privacy-text.ts";
import { learning } from "../lib/rpc.ts";
import { useProfile, useSubjectOfCourse } from "../lib/subject.tsx";
import { Markdown } from "./Markdown.tsx";
import { Recorder } from "./Recorder.tsx";
import { Button, Card, ErrorNote, Spinner } from "./ui.tsx";

/** countWords counts words as the server does (wordCount in @ga/content): runs without spaces holding a letter or a digit, and each Chinese character. */
export function countWords(text: string): number {
  const han = text.match(/\p{Script=Han}/gu)?.length ?? 0;
  return (
    han +
    text
      .replace(/\p{Script=Han}/gu, " ")
      .split(/\s+/u)
      .filter((w) => /[\p{L}\p{N}]/u.test(w)).length
  );
}

/** inCharacters tells whether a text is counted mostly in Chinese characters, so its count is shown as characters. */
export const inCharacters = (text: string): boolean => (text.match(/\p{Script=Han}/gu)?.length ?? 0) * 2 > countWords(text);

const draftKey = (session: Session, question: Question) => `draft:${session.id}:${question.index}`;

function loadDraft(key: string): string {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function saveDraft(key: string, text: string): void {
  try {
    if (text) localStorage.setItem(key, text);
    else localStorage.removeItem(key);
  } catch {
    // A draft is a convenience; without storage the text lives only in the page.
  }
}

/** Marked shows a learner's text with the words a judge quoted highlighted. */
export function Marked({ text, quotations }: { text: string; quotations: readonly string[] }) {
  const lower = text.toLowerCase();
  const spans: [number, number][] = [];
  for (const q of quotations) {
    const at = q.trim() ? lower.indexOf(q.trim().toLowerCase()) : -1;
    if (at >= 0) spans.push([at, at + q.trim().length]);
  }
  spans.sort((a, b) => a[0] - b[0]);
  const parts: ReactNode[] = [];
  let from = 0;
  for (const [start, end] of spans) {
    if (start < from) continue;
    parts.push(text.slice(from, start));
    parts.push(
      <mark key={start} className="rounded bg-accent-soft px-0.5 text-inherit">
        {text.slice(start, end)}
      </mark>,
    );
    from = end;
  }
  parts.push(text.slice(from));
  return <p className="whitespace-pre-wrap leading-relaxed">{parts}</p>;
}

/** JudgedFeedback lists a judge's verdict: the criteria met and missed, with quotations, and at most two points to work on. */
export function JudgedFeedback({ feedback, text }: { feedback: Feedback; text: string }) {
  const { m } = useI18n();
  const met = feedback.criteria.filter((c) => c.met);
  const missed = feedback.criteria.filter((c) => !c.met);
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-line bg-surface px-4 py-3">
        <Marked text={text} quotations={[...feedback.criteria.map((c) => c.quotation), ...feedback.points.map((p) => p.quotation)]} />
      </div>
      {met.length > 0 && (
        <section className="space-y-1">
          <h3 className="text-sm font-semibold text-good">{m.criteriaMet}</h3>
          {met.map((c) => (
            <p key={c.id} className="flex gap-2 text-sm">
              <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-good" />
              <span>
                {c.note}
                {c.quotation && <span className="text-muted"> — “{c.quotation}”</span>}
              </span>
            </p>
          ))}
        </section>
      )}
      {missed.length > 0 && (
        <section className="space-y-1">
          <h3 className="text-sm font-semibold text-bad">{m.criteriaMissed}</h3>
          {missed.map((c) => (
            <p key={c.id} className="flex gap-2 text-sm">
              <Circle size={18} className="mt-0.5 shrink-0 text-bad" />
              <span>{c.note}</span>
            </p>
          ))}
        </section>
      )}
      {feedback.points.length > 0 && (
        <section className="space-y-1">
          <h3 className="text-sm font-semibold">{m.nextSteps}</h3>
          <ol className="list-decimal space-y-1 pl-5 text-sm">
            {feedback.points.map((p) => (
              <li key={p.point}>
                {p.point}
                {p.quotation && <span className="text-muted"> — “{p.quotation}”</span>}
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}

/** DRAFT_SAVE_MS is how long the text of an essay rests unchanged before its draft is kept on the server. */
const DRAFT_SAVE_MS = 3_000;

/**
 * WritingFlow is the player of a question judged by a model: a long text field
 * whose draft is kept in the browser, a wait while the text is judged, and a
 * rewrite when the feedback sends it back. An essay's draft is also kept on the
 * server, so that it may be set aside and written on over several sessions,
 * here or on another device. A verdict that counts goes to
 * onAnswered, like any other answer. A text a learner may say (spoken) is
 * recorded, when they speak, and what the speech service heard is judged; one
 * who does not speak has it typed for them. A talk is only ever recorded.
 */
export function WritingFlow({
  session,
  question,
  onAnswered,
}: {
  session: Session;
  question: Question;
  onAnswered(feedback: Feedback | undefined, next: Session, response: string): void;
}) {
  const { m, tx, locale } = useI18n();
  const input = question.problem?.input?.kind;
  const limits = input?.case === "writing" ? input.value : { minWords: 1, maxChars: 2000, spoken: "", maxSeconds: 0, talk: false };
  const profile = useProfile();
  // A talk is always said: it is offered only to a learner who speaks, and is never typed in its place.
  const speaking = !!limits.spoken && (limits.talk || !!profile.data?.speaking);
  const [again, setAgain] = useState<string>();
  const [tries, setTries] = useState(0);
  const key = draftKey(session, question);
  const [text, setText] = useState(() => question.judging?.response || loadDraft(key) || (question.essay ? question.saved : ""));
  const [waiting, setWaiting] = useState(!!question.judging);
  const [judging, setJudging] = useState(question.judging);
  const [revise, setRevise] = useState<Feedback>();
  const [sent, setSent] = useState("");
  useEffect(() => saveDraft(key, text), [key, text]);
  const navigate = useNavigate();
  const subject = useSubjectOfCourse(session.courseId);
  const kept = useRef(question.essay ? question.saved : "");
  const keep = useMutation({
    mutationFn: ({ draft, setAside }: { draft: string; setAside: boolean }) =>
      learning.saveDraft({ sessionId: session.id, text: draft, setAside }),
    onSuccess: (_, { draft, setAside }) => {
      kept.current = draft;
      if (setAside) {
        saveDraft(key, "");
        void navigate(subject ? { to: "/$subject", params: { subject: subject.id } } : { to: "/" });
      }
    },
  });
  // An essay's draft is kept on the server once the text rests for a moment.
  // biome-ignore lint/correctness/useExhaustiveDependencies: keep changes on every render; the text decides
  useEffect(() => {
    if (!question.essay || waiting || text === kept.current || text.length > limits.maxChars) return;
    const timer = setTimeout(() => keep.mutate({ draft: text, setAside: false }), DRAFT_SAVE_MS);
    return () => clearTimeout(timer);
  }, [question.essay, waiting, text, limits.maxChars]);

  const finish = (feedback: Feedback | undefined, next: Session, response: string) => {
    saveDraft(key, "");
    onAnswered(feedback, next, response);
  };
  const submit = useMutation({
    mutationFn: (skip: boolean) =>
      learning.submitAnswer({ sessionId: session.id, index: question.index, response: skip ? "" : text, skip }),
    onSuccess: (res, skip) => {
      const next = res.session!;
      // A whole essay ends its session when handed in; its verdict comes later.
      if (next.step.case === "submitted") finish(undefined, next, text);
      else if (res.pending) {
        setSent(text);
        setRevise(undefined);
        setJudging(next.step.case === "question" ? next.step.value.judging : undefined);
        setWaiting(true);
      } else if (skip || next.step.case !== "question" || next.step.value.index !== question.index) finish(res.feedback, next, text);
      else setRevise(res.feedback);
    },
  });
  const say = useMutation({
    mutationFn: (audio: Uint8Array<ArrayBuffer>) => learning.submitAnswer({ sessionId: session.id, index: question.index, audio }),
    onSuccess: (res) => {
      if (res.recordAgain) {
        setAgain(tx(res.recordAgain));
        setTries((n) => n + 1);
        return;
      }
      const next = res.session!;
      const step = next.step.case === "question" && next.step.value.index === question.index ? next.step.value : undefined;
      if (res.pending) {
        const heard = step?.judging?.response ?? "";
        setText(heard);
        setSent(heard);
        setRevise(undefined);
        setJudging(step?.judging);
        setWaiting(true);
      } else if (!step) finish(res.feedback, next, text);
      else {
        setTries((n) => n + 1);
        setRevise(res.feedback);
      }
    },
  });
  const poll = useQuery({
    queryKey: ["judgment", session.id, question.index, sent],
    queryFn: () => learning.getJudgment({ sessionId: session.id, index: question.index }),
    enabled: waiting,
    refetchInterval: (q) => (q.state.data && !q.state.data.pending ? false : 2_000),
    gcTime: 0,
  });
  // finish and the texts change on every render; the verdict is acted on once, when it arrives.
  // biome-ignore lint/correctness/useExhaustiveDependencies: see above
  useEffect(() => {
    const res = poll.data;
    if (!res) return;
    const next = res.session!;
    if (res.pending) {
      setJudging(next.step.case === "question" ? next.step.value.judging : undefined);
      return;
    }
    setWaiting(false);
    if (res.feedback?.revise) setRevise(res.feedback);
    else finish(res.feedback, next, sent || text);
  }, [poll.data]);

  const words = countWords(text);
  const canSend = words >= limits.minWords && text.length <= limits.maxChars && !submit.isPending;

  if (waiting) {
    return (
      <Card className="space-y-4">
        <div className="rounded-xl border border-line bg-surface px-4 py-3">
          <p className="whitespace-pre-wrap leading-relaxed">{sent || text}</p>
        </div>
        {judging?.failed ? (
          <div className="space-y-3">
            <p className="text-sm text-muted">{m.judgingFailed}</p>
            <Button variant="secondary" onClick={() => submit.mutate(true)} disabled={submit.isPending}>
              {m.skipQuestion}
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <Spinner label={m.judging} />
            {judging?.delayed && (
              <>
                <p className="text-sm text-muted">{m.judgingDelayed}</p>
                <Button variant="secondary" onClick={() => setWaiting(false)}>
                  <PencilSimple size={16} /> {m.rewrite}
                </Button>
              </>
            )}
          </div>
        )}
        {(poll.isError || submit.isError) && <ErrorNote message={errorText(poll.error ?? submit.error, locale, m.error)} />}
      </Card>
    );
  }
  return (
    <div className="space-y-4">
      {question.essay && <p className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-muted">{m.essayNote}</p>}
      {revise && (
        <Card className="space-y-3 border-warn/40 bg-warn-soft/50">
          <div className="text-lg font-semibold">{m.reviseTitle}</div>
          {revise.message && <Markdown source={tx(revise.message)} className="text-sm" />}
          {revise.criteria.length > 0 && <JudgedFeedback feedback={revise} text={sent} />}
        </Card>
      )}
      {speaking ? (
        <Card className="space-y-3">
          <Recorder
            max={limits.maxSeconds}
            busy={say.isPending}
            reset={tries}
            onStart={() => setAgain(undefined)}
            onSend={(wav) => say.mutate(wav)}
          />
          {again && <p className="text-sm text-bad">{again}</p>}
          {say.isError && <ErrorNote message={errorText(say.error, locale, m.error)} />}
        </Card>
      ) : (
        <Card className="space-y-3">
          {limits.spoken && <p className="text-sm text-muted">{m.typeWhatIsSaid}</p>}
          <textarea
            aria-label={m.yourAnswer}
            value={text}
            maxLength={limits.maxChars}
            rows={question.essay ? 18 : 8}
            onChange={(e) => setText(e.target.value)}
            className="w-full resize-y rounded-lg border border-line bg-surface px-3 py-2 text-lg leading-relaxed outline-none focus:border-accent focus:ring-2 focus:ring-accent/25"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className={`text-sm ${words >= limits.minWords ? "text-muted" : "text-warn"}`}>
              {m.writingWords(words, limits.minWords, inCharacters(text))}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {question.essay && (
                <>
                  {text === kept.current && text !== "" && <span className="text-sm text-muted">{m.draftKept}</span>}
                  <Button
                    variant="secondary"
                    onClick={() => keep.mutate({ draft: text, setAside: true })}
                    disabled={keep.isPending || submit.isPending}
                  >
                    {m.setEssayAside}
                  </Button>
                </>
              )}
              <Button onClick={() => canSend && submit.mutate(false)} disabled={!canSend} className="px-6">
                {revise ? m.rewrite : question.essay ? m.submitEssay : m.sendWriting}
              </Button>
            </div>
          </div>
          {submit.isError && <ErrorNote message={errorText(submit.error, locale, m.error)} />}
          {keep.isError && <ErrorNote message={errorText(keep.error, locale, m.error)} />}
        </Card>
      )}
    </div>
  );
}
