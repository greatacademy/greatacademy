import { create } from "@bufbuild/protobuf";
import { spokenParagraphs } from "@ga/design";
import { type Text as Localized, TextSchema } from "@ga/proto/common/v1/text_pb";
import type { Sound } from "@ga/proto/learning/v1/learning_pb";
import { Speaker } from "ga/speech";
import { AudioPlayer, cleanup, signal, Text, View } from "nsh";
import { Button } from "nsh/base";
import speaker from "../assets/icons/speaker-high.svg";
import speakerFill from "../assets/icons/speaker-high-fill.svg";
import { ax, m, sx, tx } from "../lib/i18n.ts";
import { SITE_URL } from "../lib/rpc.ts";
import { colors, eased, Icon, pressed } from "../lib/ui.tsx";

/** spokenPassage is a passage's body for the device to read aloud, alike in every locale, since it is in the language taught. */
export function spokenPassage(body: string, speak: string): Localized {
  const both = <T,>(v: T) => ({ en: v, "zh-CN": v });
  return create(TextSchema, { values: both(body), speak: both(speak) });
}

/** RATE is how fast the device's own voice reads to a child, against its usual rate. */
const RATE = 0.9;

/** START_MS is how long the device's voice may take to start reading before the reading counts as failed. */
const START_MS = 4000;

/**
 * ReadAloud offers a text read aloud as a button that reads its paragraphs in turn: its recordings when it has them in
 * the language shown, else the device's own voice when the text asks for it (docs/content.md §2) and the device has one.
 * Pressed while reading, it stops, and it stops when the view goes. Compact, it shows only its sign, as beside an option
 * or a problem's prompt; label names the button in place of "Read it to me". Primary, it is the recording a problem asks
 * about, drawn as the step's main button so that it stands apart from what only reads the text.
 */
export function ReadAloud(props: { text: Localized | undefined; compact?: boolean; primary?: boolean; label?: string }) {
  let player: AudioPlayer | undefined;
  let poll: ReturnType<typeof setInterval> | undefined;
  /** reading counts the readings started, so that a reading stopped does not end the one after it. */
  let reading = 0;
  const playing = signal(false);
  const failed = signal(false);
  const voiced = () => ax(props.text).length === 0 && sx(props.text) !== undefined && Speaker.available();
  const stop = () => {
    reading += 1;
    player?.pause();
    player = undefined;
    if (poll !== undefined) {
      clearInterval(poll);
      poll = undefined;
      Speaker.stop();
    }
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
  const say = async (lang: string) => {
    const now = reading;
    const fail = () => {
      if (reading !== now) return;
      stop();
      failed.set(true);
    };
    Speaker.stop();
    let started = false;
    const since = Date.now();
    poll = setInterval(() => {
      if (reading !== now) return;
      if (Speaker.speaking()) started = true;
      else if (started) stop();
      else if (Date.now() - since > START_MS) fail();
    }, 250);
    try {
      for (const paragraph of spokenParagraphs(tx(props.text), lang)) {
        if (reading !== now) return;
        await Speaker.say(paragraph, lang, RATE);
      }
    } catch {
      fail();
    }
  };
  const toggle = () => {
    if (playing()) return stop();
    stop();
    failed.set(false);
    playing.set(true);
    const lang = sx(props.text);
    if (ax(props.text).length === 0 && lang !== undefined) void say(lang);
    else play(ax(props.text), 0);
  };
  return (
    <If when={ax(props.text).length > 0 || voiced()}>
      <View style={{ gap: 4 }}>
        <View style={{ flexDirection: "row" }}>
          <SoundButton
            label={props.label ?? m().readToMe}
            compact={props.compact}
            primary={props.primary}
            playing={playing()}
            onPress={toggle}
          />
        </View>
        <If when={failed()}>
          <Text style={{ color: colors().bad, fontSize: 14 }}>{m().listenFailed}</Text>
        </If>
      </View>
    </If>
  );
}

/**
 * SoundButton plays or stops a sound, as on the web: a speaker beside the label in a pill. Primary is what a problem asks
 * the learner to hear, filled with the accent; else an outlined one, tinted while it plays. Compact shows only the
 * speaker, with label for screen readers. Playing changes only its colors, never its size.
 */
function SoundButton(props: { label: string; playing: boolean; compact?: boolean; primary?: boolean; onPress: () => void }) {
  const ink = () => (props.primary ? colors()["on-accent"] : props.playing ? colors().accent : colors().ink);
  return (
    <Button
      accessibilityLabel={props.label}
      selected={props.playing}
      onPress={props.onPress}
      {...(props.primary ? pressed("solid") : pressed("plain", { shrink: true, tint: props.playing ? colors().accent : undefined }))}
      style={{
        ...eased,
        alignItems: "center",
        backgroundColor: props.primary ? colors().accent : props.playing ? colors()["accent-soft"] : undefined,
        borderColor: props.primary ? colors().accent : props.playing ? colors().accent : colors().line,
        borderRadius: 999,
        borderWidth: 1,
        flexDirection: "row",
        gap: props.primary ? 8 : 6,
        opacity: props.primary && props.playing ? 0.85 : 1,
        paddingHorizontal: props.primary ? 20 : props.compact ? 8 : 12,
        paddingVertical: props.primary ? 10 : props.compact ? 8 : 4,
      }}
    >
      <Icon src={props.primary || props.playing ? speakerFill : speaker} size={props.primary ? 22 : 16} color={ink()} />
      <If when={!props.compact}>
        <Text style={{ color: ink(), fontSize: props.primary ? 16 : 14, fontWeight: props.primary ? "600" : "400" }}>{props.label}</Text>
      </If>
    </Button>
  );
}

/**
 * Sounds shows recordings as buttons, each with what it says: a word, a sentence or the sounds of a word in a solution,
 * or, primary, the recordings a problem asks the learner to hear. A recording loads only when it is first played;
 * playing one stops the one before, and all stop when the view goes.
 */
export function Sounds(props: { sounds: readonly Pick<Sound, "text" | "audio">[]; primary?: boolean }) {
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
            {(i) => (
              <SoundButton
                label={props.sounds[i()]?.text ?? ""}
                primary={props.primary}
                playing={playing() === i()}
                onPress={() => toggle(i())}
              />
            )}
          </Each>
        </View>
        <If when={failed()}>
          <Text style={{ color: colors().bad, fontSize: 14 }}>{m().listenFailed}</Text>
        </If>
      </View>
    </If>
  );
}

/** saying is the recording a play button of a text is playing, and what to do when it stops, so that one plays at a time. */
let saying: { readonly player: AudioPlayer; readonly path: string; readonly ended: (path: string) => void } | undefined;

/** stopSaying stops the recording a play button of a text is playing, if any, and tells its page it stopped. */
export function stopSaying(): void {
  const was = saying;
  saying = undefined;
  was?.player.pause();
  was?.ended(was.path);
}

/**
 * saySound plays the recording of a play button pressed in a text (sayHtml of @ga/content), stopping the one before;
 * an empty path only stops it. `ended` is told the path when it stops, by itself, by an error or for another.
 */
export function saySound(path: string, ended: (path: string) => void): void {
  stopSaying();
  if (path === "") return;
  const player = new AudioPlayer(`${SITE_URL}/${path}.mp3`);
  const now = { player, path, ended };
  saying = now;
  const done = () => {
    if (saying === now) stopSaying();
  };
  player.on("end", done);
  player.on("error", done);
  player.play().catch(done);
}
