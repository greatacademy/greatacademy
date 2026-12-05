import { Microphone, Play, Stop } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { isDenied, microphoneAllowed, VoiceSession, wavOf } from "../lib/voice.ts";
import { Button } from "./ui.tsx";

type Phase = { kind: "idle" } | { kind: "recording"; started: number } | { kind: "recorded"; wav: Uint8Array<ArrayBuffer>; url: string };

/**
 * Recorder records the learner for at most max seconds, lets them play it back, and hands the WAV to onSend.
 * Recording stops by itself at the limit; the recording stays in the page and is never stored. Changing `reset`
 * throws away what was recorded, as when the server asks for another.
 */
export function Recorder({
  max,
  busy,
  reset,
  onStart,
  onSend,
}: {
  max: number;
  busy: boolean;
  reset?: unknown;
  onStart?(): void;
  onSend(wav: Uint8Array<ArrayBuffer>): void;
}) {
  const { m } = useI18n();
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [problem, setProblem] = useState<string>();
  const [level, setLevel] = useState(0);
  const [now, setNow] = useState(0);
  const voice = useRef<VoiceSession>(undefined);
  const frames = useRef<ArrayBuffer[]>([]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: reset is what is watched
  useEffect(() => setPhase({ kind: "idle" }), [reset]);

  const stop = () => {
    const v = voice.current;
    voice.current = undefined;
    v?.close();
    const pcm = frames.current;
    frames.current = [];
    if (pcm.length === 0) return setPhase({ kind: "idle" });
    const wav = wavOf(pcm);
    setPhase({ kind: "recorded", wav, url: URL.createObjectURL(new Blob([wav], { type: "audio/wav" })) });
  };

  const start = async () => {
    setProblem(undefined);
    onStart?.();
    if (!microphoneAllowed()) return setProblem(m.micInsecure);
    frames.current = [];
    try {
      voice.current = await VoiceSession.capture({
        message() {},
        closed() {},
        frame(pcm) {
          frames.current.push(pcm);
        },
        silent(device) {
          setProblem(m.micSilent(device));
        },
      });
      setPhase({ kind: "recording", started: Date.now() });
    } catch (err) {
      setProblem(isDenied(err) ? m.micDenied : m.error);
    }
  };

  const stopping = useRef(stop);
  stopping.current = stop;

  // While recording, the level and the time show, and the limit stops it.
  useEffect(() => {
    if (phase.kind !== "recording") return;
    let frame = 0;
    const tick = () => {
      setLevel(voice.current?.inputLevel() ?? 0);
      setNow(Date.now());
      if (frames.current.length * 0.02 >= max) return stopping.current();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase, max]);

  // Leaving the page closes the microphone and frees the recording.
  useEffect(() => () => voice.current?.close(), []);
  useEffect(() => () => (phase.kind === "recorded" ? URL.revokeObjectURL(phase.url) : undefined), [phase]);

  const seconds = phase.kind === "recording" ? Math.min(max, Math.floor((now - phase.started) / 1000)) : 0;
  return (
    <RecorderView
      max={max}
      busy={busy}
      state={phase.kind}
      seconds={seconds}
      level={level}
      problem={problem}
      onRecord={() => void start()}
      onStop={stop}
      onPlay={() => phase.kind === "recorded" && void new Audio(phase.url).play()}
      onSend={() => phase.kind === "recorded" && onSend(phase.wav)}
    />
  );
}

/** RecorderState is where a recording is: not begun, under way, or made and not yet sent. */
export type RecorderState = "idle" | "recording" | "recorded";

/**
 * RecorderView draws a Recorder in one state, with what it was told: the seconds recorded, the microphone's level from
 * 0 to 1 and any problem with the microphone. It holds nothing itself, so that every state can be shown as it is.
 */
export function RecorderView({
  max,
  busy,
  state,
  seconds = 0,
  level = 0,
  problem,
  onRecord,
  onStop,
  onPlay,
  onSend,
}: {
  max: number;
  busy: boolean;
  state: RecorderState;
  seconds?: number;
  level?: number;
  problem?: string;
  onRecord(): void;
  onStop(): void;
  onPlay(): void;
  onSend(): void;
}) {
  const { m } = useI18n();
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">{m.sayLimit(max)}</p>
      <div className="flex flex-wrap items-center gap-3">
        {state === "recording" ? (
          <Button onClick={onStop} className="px-6" aria-label={m.stopRecording}>
            <Stop size={18} weight="fill" /> {m.stopRecording}
          </Button>
        ) : (
          <Button variant={state === "recorded" ? "secondary" : "primary"} onClick={onRecord} disabled={busy} className="px-6">
            <Microphone size={18} weight="fill" /> {state === "recorded" ? m.recordAgain : m.record}
          </Button>
        )}
        {state === "recorded" && (
          <>
            <Button variant="secondary" onClick={onPlay} disabled={busy}>
              <Play size={18} /> {m.playBack}
            </Button>
            <Button onClick={onSend} disabled={busy} className="px-6">
              {m.submit}
            </Button>
          </>
        )}
      </div>
      {state === "recording" && (
        <div className="flex items-center gap-3" role="status" aria-live="polite">
          <span className="h-3 w-3 animate-pulse rounded-full bg-bad" aria-hidden />
          <span className="text-sm">{m.recordingNow(seconds, max)}</span>
          <span className="h-2 w-32 overflow-hidden rounded-full bg-line" aria-hidden>
            <span className="block h-full bg-accent transition-[width]" style={{ width: `${Math.round(level * 100)}%` }} />
          </span>
        </div>
      )}
      {problem && <p className="text-sm text-bad">{problem}</p>}
    </div>
  );
}
