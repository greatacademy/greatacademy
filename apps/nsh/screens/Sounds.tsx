import type { Text as Localized } from "@ga/proto/common/v1/text_pb";
import type { Sound } from "@ga/proto/learning/v1/learning_pb";
import { AudioPlayer, cleanup, signal, Text, View } from "nsh";

import { ax, m } from "../lib/i18n.ts";
import { SITE_URL } from "../lib/rpc.ts";
import { colors, Quiet } from "../lib/ui.tsx";

/**
 * ReadAloud offers the recordings of a text read aloud, when it has them in the language shown, as a button that plays
 * its paragraphs in turn; pressed while playing, it stops, and it stops when the view goes.
 */
export function ReadAloud(props: { text: Localized | undefined }) {
  let player: AudioPlayer | undefined;
  const playing = signal(false);
  const failed = signal(false);
  const stop = () => {
    player?.pause();
    player = undefined;
    playing.set(false);
  };
  cleanup(stop);
  const play = (paths: readonly string[], i: number) => {
    const path = paths[i];
    if (path === undefined) return stop();
    const p = new AudioPlayer(`${SITE_URL}/${path}.mp3`);
    player = p;
    const fail = () => {
      if (player !== p) return;
      stop();
      failed.set(true);
    };
    p.on("end", () => {
      if (player === p) play(paths, i + 1);
    });
    p.on("error", fail);
    p.play().catch(fail);
  };
  const toggle = () => {
    if (playing()) return stop();
    player?.pause();
    failed.set(false);
    playing.set(true);
    play(ax(props.text), 0);
  };
  return (
    <If when={ax(props.text).length > 0}>
      <View style={{ gap: 4 }}>
        <View style={{ flexDirection: "row" }}>
          <Quiet label={`${playing() ? "■" : "▶"} ${m().readToMe}`} onPress={toggle} />
        </View>
        <If when={failed()}>
          <Text style={{ color: colors().bad, fontSize: 14 }}>{m().listenFailed}</Text>
        </If>
      </View>
    </If>
  );
}

/**
 * Sounds shows the recordings of a solution as buttons, each with what it says: a word, a sentence or the sounds of a
 * word. A recording loads only when it is first played; playing one stops the one before, and all stop when the view goes.
 */
export function Sounds(props: { sounds: readonly Pick<Sound, "text" | "audio">[] }) {
  let player: AudioPlayer | undefined;
  const playing = signal<number | undefined>(undefined);
  const failed = signal(false);
  const stop = () => {
    player?.pause();
    player = undefined;
  };
  cleanup(stop);
  const play = (i: number, sound: Pick<Sound, "text" | "audio">) => {
    stop();
    const p = new AudioPlayer(`${SITE_URL}/${sound.audio}.mp3`);
    player = p;
    failed.set(false);
    playing.set(i);
    p.on("end", () => {
      if (player === p) playing.set(undefined);
    });
    p.on("error", () => {
      if (player !== p) return;
      playing.set(undefined);
      failed.set(true);
    });
    p.play().catch(() => {
      if (player !== p) return;
      playing.set(undefined);
      failed.set(true);
    });
  };
  const toggle = (i: number) => {
    const sound = props.sounds[i];
    if (playing() === i || !sound) {
      stop();
      playing.set(undefined);
    } else play(i, sound);
  };
  return (
    <If when={props.sounds.length > 0}>
      <View style={{ gap: 4 }}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <Each of={props.sounds.map((_, i) => i)}>
            {(i) => <Quiet label={`${playing() === i() ? "■" : "▶"} ${props.sounds[i()]?.text ?? ""}`} onPress={() => toggle(i())} />}
          </Each>
        </View>
        <If when={failed()}>
          <Text style={{ color: colors().bad, fontSize: 14 }}>{m().listenFailed}</Text>
        </If>
      </View>
    </If>
  );
}
