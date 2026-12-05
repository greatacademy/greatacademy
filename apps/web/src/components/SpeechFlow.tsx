import type { Feedback, Question, Session, SpeechInput } from "@ga/proto/learning/v1/learning_pb";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { errorText } from "../lib/privacy-text.ts";
import { learning, timeZone } from "../lib/rpc.ts";
import { Recorder } from "./Recorder.tsx";
import { Button, ErrorNote } from "./ui.tsx";

/** heardText is what a speech service heard, from a spoken answer's response; any other response is shown as it is. */
export function heardText(response: string): string {
  try {
    const v = JSON.parse(response) as { text?: unknown };
    return typeof v.text === "string" ? v.text : response;
  } catch {
    return response;
  }
}

/**
 * SpeechFlow answers a spoken question: the learner records (Recorder), may
 * play the recording back, and sends it; the server has it heard and checks
 * what was heard. "Can't speak now" turns speaking off for the day and leaves
 * the lesson.
 */
export function SpeechFlow({
  session,
  question,
  input,
  onAnswered,
}: {
  session: Session;
  question: Question;
  input: SpeechInput;
  onAnswered(feedback: Feedback | undefined, next: Session, response: string): void;
}) {
  const { m, tx, locale } = useI18n();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [again, setAgain] = useState<string>();
  const [tries, setTries] = useState(0);
  const send = useMutation({
    mutationFn: (wav: Uint8Array<ArrayBuffer>) => learning.submitAnswer({ sessionId: session.id, index: question.index, audio: wav }),
    onSuccess: (res) => {
      if (res.recordAgain) {
        setAgain(tx(res.recordAgain));
        setTries((n) => n + 1);
        return;
      }
      const next = res.session!;
      if (next.step.case === "result") {
        void qc.invalidateQueries({ queryKey: ["dashboard", session.courseId] });
        void qc.invalidateQueries({ queryKey: ["progress", session.courseId] });
      }
      onAnswered(res.feedback, next, res.feedback?.heard ?? "");
    },
  });

  const cantSpeak = useMutation({
    mutationFn: () => learning.setSpeaking({ on: false, todayOnly: true, timeZone: timeZone() }),
    onSuccess: () => {
      void qc.invalidateQueries();
      void navigate({ to: "/" });
    },
  });

  return (
    <div className="space-y-4">
      <SpokenText input={input} />
      <Recorder
        max={input.maxSeconds}
        busy={send.isPending}
        reset={tries}
        onStart={() => setAgain(undefined)}
        onSend={(wav) => send.mutate(wav)}
      />
      {session.speechMinutesLeft !== undefined && <p className="text-xs text-muted">{m.speechMinutesLeft(session.speechMinutesLeft)}</p>}
      {again && <p className="text-sm text-bad">{again}</p>}
      {send.isError && <ErrorNote message={errorText(send.error, locale, m.error)} />}
      <CantSpeak onClick={() => cantSpeak.mutate()} disabled={cantSpeak.isPending} />
    </div>
  );
}

/** SpokenText shows what a spoken question asks to read aloud or repeat; a question that asks for an answer of one's own shows none. */
export function SpokenText({ input }: { input: Pick<SpeechInput, "mode" | "text"> }) {
  const { m } = useI18n();
  if (!input.text) return null;
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-3">
      <div className="text-xs font-medium tracking-wide text-muted uppercase">{input.mode === "read" ? m.readAloudThis : m.repeatThis}</div>
      <p className="mt-1 text-xl leading-relaxed">{input.text}</p>
    </div>
  );
}

/** CantSpeak is the button under a spoken question that turns speaking off for the day, with a note saying so. */
export function CantSpeak({ onClick, disabled = false }: { onClick(): void; disabled?: boolean }) {
  const { m } = useI18n();
  return (
    <div className="border-t border-line pt-3">
      <Button variant="secondary" onClick={onClick} disabled={disabled}>
        {m.cantSpeak}
      </Button>
      <p className="mt-1 text-xs text-muted">{m.cantSpeakNote}</p>
    </div>
  );
}
