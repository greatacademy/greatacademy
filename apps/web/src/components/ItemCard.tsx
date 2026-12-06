import type { ItemView } from "@ga/proto/learning/v1/learning_pb";
import { SpeakerHigh } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { Markdown } from "./Markdown.tsx";

/**
 * ItemCard shows an item kept by heart whole (docs/by-heart.md §4): its picture, the item itself, how it is read, what
 * it means and the rest, with a button that plays its recordings, or says it with the device's voice where it has none.
 * An item said in several accents shows each accent's phonetic spelling with its own button. With autoPlay it is heard
 * once as it appears, as after an answer.
 */
export function ItemCard({ item, autoPlay = false }: { item: ItemView; autoPlay?: boolean }) {
  const { m, tx } = useI18n();
  const player = useRef<HTMLAudioElement | null>(null);
  // The voice is looked for once mounted, so that the page drawn on the server matches the first one drawn here; null is
  // a device without one, and until it is known nothing plays by itself.
  const [voice, setVoice] = useState<SpeechSynthesis | null>();
  useEffect(() => setVoice("speechSynthesis" in window ? window.speechSynthesis : null), []);
  const heard = item.audio.length > 0 || (item.say !== "" && !!voice);
  // An accent plays its own recordings, or has the device say the item in its language.
  const say = useCallback(
    (audio: readonly string[], text: string, lang: string) => {
      player.current?.pause();
      voice?.cancel();
      if (audio.length > 0) {
        const next = (i: number) => {
          const path = audio[i];
          if (path === undefined) return;
          const sound = new Audio(`/${path}.mp3`);
          player.current = sound;
          sound.onended = () => player.current === sound && next(i + 1);
          // A browser may refuse to play before the learner has touched the page; the button plays it then.
          sound.play().catch(() => undefined);
        };
        next(0);
      } else if (text && voice) {
        const u = new SpeechSynthesisUtterance(text);
        if (lang) u.lang = lang;
        u.rate = 0.9;
        voice.speak(u);
      }
    },
    [voice],
  );
  const play = useCallback(() => say(item.audio, item.say, item.sayLang), [item, say]);
  useEffect(() => {
    if (autoPlay && voice !== undefined) play();
    return () => {
      player.current?.pause();
      voice?.cancel();
    };
  }, [autoPlay, play, voice]);
  const gloss = tx(item.gloss);
  const details = tx(item.details);
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-line bg-page/60 p-4 sm:flex-row sm:items-start">
      {item.picture && (
        <img src={`/${item.picture}.webp`} alt="" loading="lazy" className="w-full shrink-0 rounded-xl border border-line sm:w-44" />
      )}
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-3xl font-semibold tracking-tight" lang={item.sayLang || undefined}>
            {item.text}
          </span>
          {item.accents.length === 0 && item.reading && <span className="text-lg text-muted">{item.reading}</span>}
          {item.accents.length === 0 && heard && <Listen label={m.listen} onClick={play} />}
        </div>
        {item.accents.length > 0 && (
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {item.accents.map((a) => (
              <div key={a.lang} className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-muted">{tx(a.name)}</span>
                <span className="text-lg text-muted">{a.reading}</span>
                {(a.audio.length > 0 || !!voice) && (
                  <Listen label={`${m.listen} · ${tx(a.name)}`} onClick={() => say(a.audio, item.say || item.text, a.lang)} />
                )}
              </div>
            ))}
          </div>
        )}
        {gloss && <div className="text-sm text-muted">{gloss}</div>}
        {details && (
          <div className="text-base leading-relaxed" lang={item.sayLang || undefined}>
            <Markdown source={details} />
          </div>
        )}
      </div>
    </div>
  );
}

/** Listen is the button that plays an item, or one accent of it. */
function Listen({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex size-9 items-center justify-center rounded-full text-accent transition hover:bg-accent-soft"
    >
      <SpeakerHigh size={20} weight="fill" />
    </button>
  );
}
