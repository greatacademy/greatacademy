import { spokenParagraphs } from "@ga/design";
import type { Sound } from "@ga/proto/learning/v1/learning_pb";
import { SpeakerHigh } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import { type Localized, useI18n } from "../lib/i18n.tsx";
import { Markdown } from "./Markdown.tsx";

/** deviceVoice is the browser's speech synthesis, where it has one. */
const deviceVoice = (): SpeechSynthesis | undefined =>
  typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : undefined;

/**
 * ReadAloud offers a text read aloud, as a button that reads its paragraphs in turn; pressed while reading, it stops.
 * It plays the text's recordings in the locale shown, or, where the text is to be read by the device and has none,
 * says its paragraphs with the browser's own voice in the text's language. Compact, it shows only its icon, as beside an
 * option of a choice or a problem's prompt; label names the button in place of "Read it to me". Primary, it is the
 * recording a problem asks about, drawn as the step's main button so that it stands apart from what only reads the text.
 */
export function ReadAloud({
  text,
  className = "",
  compact = false,
  primary = false,
  label,
}: {
  text?: Localized;
  className?: string;
  compact?: boolean;
  primary?: boolean;
  label?: string;
}) {
  const { ax, sx, tx, m } = useI18n();
  const player = useRef<HTMLAudioElement | null>(null);
  const reading = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  // The voice is looked for once mounted, so that the page drawn on the server matches the first one drawn here.
  const [voice, setVoice] = useState<SpeechSynthesis>();
  useEffect(() => {
    setVoice(deviceVoice());
    return () => {
      player.current?.pause();
      if (reading.current) deviceVoice()?.cancel();
    };
  }, []);
  const paths = ax(text);
  const lang = paths.length === 0 ? sx(text) : undefined;
  const synth = lang ? voice : undefined;
  if (paths.length === 0 && !synth) return null;
  const stop = () => {
    player.current?.pause();
    player.current = null;
    if (reading.current) synth?.cancel();
    reading.current = 0;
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
  /** say reads the paragraphs with the device's voice; a later press or a new reading ends this one. */
  const say = (s: SpeechSynthesis, language: string) => {
    s.cancel();
    const id = Date.now();
    reading.current = id;
    const paragraphs = spokenParagraphs(tx(text), language);
    const voice = s.getVoices().find((v) => v.lang.replace("_", "-").startsWith(language));
    paragraphs.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p);
      u.lang = language;
      if (voice) u.voice = voice;
      // A child follows better a little slower than the usual speed.
      u.rate = 0.9;
      if (i === paragraphs.length - 1)
        u.onend = () => {
          if (reading.current === id) stop();
        };
      u.onerror = (e) => {
        if (reading.current !== id || e.error === "interrupted" || e.error === "canceled") return;
        stop();
        setFailed(true);
      };
      s.speak(u);
    });
    if (paragraphs.length === 0) stop();
  };
  const toggle = () => {
    if (playing) return stop();
    player.current?.pause();
    setFailed(false);
    setPlaying(true);
    if (synth && lang) say(synth, lang);
    else play(0);
  };
  return (
    <div className={className}>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        title={compact ? (label ?? m.readToMe) : undefined}
        className={
          primary
            ? soundClass(true, playing)
            : `inline-flex items-center gap-1.5 rounded-full border ${compact ? "p-2" : "px-3 py-1"} text-sm transition-colors ${
                playing ? "border-accent bg-accent-soft text-accent" : "border-line hover:border-accent/50"
              }`
        }
      >
        <SpeakerHigh size={primary ? 22 : 16} weight={playing || primary ? "fill" : "regular"} aria-hidden />
        {compact ? <span className="sr-only">{label ?? m.readToMe}</span> : <span>{label ?? m.readToMe}</span>}
      </button>
      {failed && <p className="mt-1 text-sm text-bad">{m.listenFailed}</p>}
    </div>
  );
}

/**
 * Hear offers a text the problem asks about, such as a speech, read aloud by the device without showing it. On a
 * browser with no voice to read it, it says so and shows the text, so that the problem can still be answered.
 */
export function Hear({ text }: { text?: Localized }) {
  const { sx, tx, m } = useI18n();
  const [voiced, setVoiced] = useState(true);
  // The voice is looked for once mounted, so that the page drawn on the server matches the first one drawn here.
  useEffect(() => setVoiced(deviceVoice() !== undefined), []);
  if (!text || !sx(text)) return null;
  if (voiced) return <ReadAloud text={text} label={m.listenRecording} primary />;
  return <NoVoice text={tx(text)} />;
}

/** NoVoice is what Hear shows on a browser with no voice: a note that it cannot be heard, and the text to read instead. */
export function NoVoice({ text }: { text: string }) {
  const { m } = useI18n();
  return (
    <div className="space-y-2 rounded-lg border border-line p-3">
      <p className="text-sm text-muted">{m.noVoice}</p>
      <Markdown source={text} />
    </div>
  );
}

/**
 * soundClass styles a button that plays a sound: primary for what a problem asks the learner to hear, large and filled;
 * else a small outlined one, as a recording of a solution.
 */
function soundClass(primary: boolean, playing: boolean): string {
  if (primary)
    return `inline-flex items-center gap-2 rounded-full bg-accent-fill px-5 py-2.5 text-base font-semibold text-on-accent-fill shadow-sm transition hover:brightness-110 ${
      playing ? "ring-4 ring-accent/30" : ""
    }`;
  return `inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors ${
    playing ? "border-accent bg-accent-soft text-accent" : "border-line hover:border-accent/50"
  }`;
}

/**
 * Sounds shows recordings as buttons, each with what it says: a word, a sentence or the sounds of a word in a solution,
 * or, primary, the recordings a problem asks the learner to hear. A recording loads only when it is first played, and
 * playing one stops any other of the row.
 */
export function Sounds({
  sounds,
  className = "",
  primary = false,
}: {
  sounds: readonly Pick<Sound, "text" | "audio">[];
  className?: string;
  primary?: boolean;
}) {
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
            aria-label={primary || sound.text.startsWith(m.listen) ? sound.text : `${m.listen}: ${sound.text}`}
            aria-pressed={playing === i}
            className={soundClass(primary, playing === i)}
          >
            <SpeakerHigh size={primary ? 22 : 16} weight={playing === i || primary ? "fill" : "regular"} aria-hidden />
            <span>{sound.text}</span>
          </button>
        ))}
      </div>
      {failed && <p className="mt-1 text-sm text-bad">{m.listenFailed}</p>}
    </div>
  );
}
