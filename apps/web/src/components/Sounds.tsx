import type { Sound } from "@ga/proto/learning/v1/learning_pb";
import { SpeakerHigh } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import { type Localized, useI18n } from "../lib/i18n.tsx";

/**
 * ReadAloud offers the recordings of a text read aloud, when it has them in the locale shown, as a button that plays
 * its paragraphs in turn; pressed while playing, it stops.
 */
export function ReadAloud({ text, className = "" }: { text?: Localized; className?: string }) {
  const { ax, m } = useI18n();
  const player = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => () => player.current?.pause(), []);
  const paths = ax(text);
  if (paths.length === 0) return null;
  const stop = () => {
    player.current?.pause();
    player.current = null;
    setPlaying(false);
  };
  const play = (i: number) => {
    const path = paths[i];
    if (path === undefined) return stop();
    const audio = new Audio(`/${path}.mp3`);
    player.current = audio;
    audio.onended = () => {
      if (player.current === audio) play(i + 1);
    };
    audio.play().catch(() => {
      if (player.current !== audio) return;
      stop();
      setFailed(true);
    });
  };
  const toggle = () => {
    if (playing) return stop();
    player.current?.pause();
    setFailed(false);
    setPlaying(true);
    play(0);
  };
  return (
    <div className={className}>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors ${
          playing ? "border-accent bg-accent-soft text-accent" : "border-line hover:border-accent/50"
        }`}
      >
        <SpeakerHigh size={16} weight={playing ? "fill" : "regular"} aria-hidden />
        <span>{m.readToMe}</span>
      </button>
      {failed && <p className="mt-1 text-sm text-bad">{m.listenFailed}</p>}
    </div>
  );
}

/**
 * Sounds shows the recordings of a solution as buttons, each with what it says: a word, a sentence or the sounds of a
 * word. A recording loads only when it is first played, and playing one stops any other of the row.
 */
export function Sounds({ sounds, className = "" }: { sounds: readonly Pick<Sound, "text" | "audio">[]; className?: string }) {
  const { m } = useI18n();
  const player = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<number | undefined>();
  const [failed, setFailed] = useState(false);
  useEffect(() => () => player.current?.pause(), []);
  if (sounds.length === 0) return null;
  // A problem may play one recording twice, so each key counts the times its recording came before.
  const rows = sounds.map((sound, i) => ({
    sound,
    key: `${sound.audio}-${sounds.slice(0, i).filter((s) => s.audio === sound.audio).length}`,
  }));
  const play = (i: number, sound: Pick<Sound, "text" | "audio">) => {
    player.current?.pause();
    const audio = new Audio(`/${sound.audio}.mp3`);
    player.current = audio;
    setFailed(false);
    setPlaying(i);
    audio.onended = () => setPlaying(undefined);
    audio.play().catch(() => {
      setPlaying(undefined);
      setFailed(true);
    });
  };
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-2">
        {rows.map(({ sound, key }, i) => (
          <button
            key={key}
            type="button"
            onClick={() => play(i, sound)}
            aria-label={sound.text.startsWith(m.listen) ? sound.text : `${m.listen}: ${sound.text}`}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors ${
              playing === i ? "border-accent bg-accent-soft text-accent" : "border-line hover:border-accent/50"
            }`}
          >
            <SpeakerHigh size={16} weight={playing === i ? "fill" : "regular"} aria-hidden />
            <span>{sound.text}</span>
          </button>
        ))}
      </div>
      {failed && <p className="mt-1 text-sm text-bad">{m.listenFailed}</p>}
    </div>
  );
}
