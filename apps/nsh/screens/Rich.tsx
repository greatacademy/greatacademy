import type { Figure } from "@ga/proto/common/v1/figure_pb";
import { cleanup, computed, signal, Text, View, WebView, type WebViewRef } from "nsh";

import { contentHtml, figureHtml, isPlain, pageHtml, texHtml } from "../lib/content.ts";
import { tx } from "../lib/i18n.ts";
import { SITE_URL } from "../lib/rpc.ts";
import { colors } from "../lib/ui.tsx";
import { saySound, stopSaying } from "./Sounds.tsx";

/**
 * heights are the heights pages last reported, by their text and size: a page drawn again, as a step of a task is when it moves
 * into the steps gone through or is scrolled back to, starts as tall as it was rather than a line tall, so that what is
 * below it does not move once it has loaded.
 */
const heights = new Map<string, number>();
const HEIGHTS_KEPT = 400;

function keepHeight(key: string, height: number) {
  heights.delete(key);
  heights.set(key, height);
  if (heights.size > HEIGHTS_KEPT) heights.delete(heights.keys().next().value as string);
}

/**
 * Page shows HTML in a web view as tall as its content; a press anywhere on it calls onPress, except on a play button,
 * which plays its recording.
 */
function Page(props: { label: string; body: () => string; fontSize?: number; onPress?: () => void }) {
  let view: WebViewRef | undefined;
  let mine = false;
  cleanup(() => {
    view = undefined;
    if (mine) stopSaying();
  });
  const html = computed(() =>
    pageHtml(props.body(), colors(), {
      fontSize: props.fontSize,
      // iOS's WebKit sends a tap on to a listener only from an element that looks pressable, so the page says it is.
      head: props.onPress ? "<style>html{cursor:pointer;-webkit-tap-highlight-color:transparent}</style>" : "",
      script: props.onPress ? `addEventListener("click",function(){post({press:true})});` : "",
    }),
  );
  // Not the whole page: a page that can be pressed has a script more, and is as tall.
  const measured = () => `${props.fontSize ?? 0}:${props.body()}`;
  const height = signal(heights.get(measured()) ?? (props.fontSize ? props.fontSize * 1.6 : 26));
  return (
    <View accessibilityLabel={props.label} onPress={props.onPress} style={{ alignSelf: "stretch" }}>
      <WebView
        ref={(node) => {
          view = node;
        }}
        html={html()}
        baseUrl={`${SITE_URL}/`}
        scrollable={false}
        style={{ backgroundColor: "transparent", height: height() }}
        onMessage={({ data }) => {
          const message = JSON.parse(data) as { height?: number; press?: boolean; say?: string };
          if (message.height) {
            height.set(message.height);
            keepHeight(measured(), message.height);
          }
          if (message.press) props.onPress?.();
          if (message.say !== undefined) {
            mine = message.say !== "";
            saySound(message.say, (path) => {
              mine = false;
              view?.injectJavaScript(`saidEnd(${JSON.stringify(path)})`);
            });
          }
        }}
      />
    </View>
  );
}

/**
 * Rich shows a content text: as a native text where it is plain, which is cheap,
 * and otherwise in a web view that typesets its math and draws its figures.
 */
export function Rich(props: {
  source: string;
  figures?: readonly Figure[];
  inline?: boolean;
  fontSize?: number;
  bold?: boolean;
  onPress?: () => void;
}) {
  return (
    <If
      when={isPlain(props.source) && !props.source.includes("{{figure")}
      else={
        <Page
          label={props.source}
          fontSize={props.fontSize}
          onPress={props.onPress}
          body={() => {
            const html = contentHtml(props.source, props.figures, props.inline);
            return props.bold ? `<strong>${html}</strong>` : html;
          }}
        />
      }
    >
      <Text
        onPress={props.onPress}
        style={{
          color: colors().ink,
          fontSize: props.fontSize ?? 16,
          fontWeight: props.bold ? "600" : "400",
          lineHeight: (props.fontSize ?? 16) * 1.5,
        }}
      >
        {props.source}
      </Text>
    </If>
  );
}

/** Tex shows a LaTeX string such as an answer, as a native text where it is only a number. */
export function Tex(props: { tex: string; fontSize?: number }) {
  return (
    <If when={/^[-\d.,\s]+$/.test(props.tex)} else={<Page label={props.tex} fontSize={props.fontSize} body={() => texHtml(props.tex)} />}>
      <Text style={{ color: colors().ink, fontSize: props.fontSize ?? 16 }}>{props.tex}</Text>
    </If>
  );
}

/** FigureView shows a content figure. */
export function FigureView(props: { figure: Figure; caption?: boolean; onPress?: () => void }) {
  return <Page label={tx(props.figure.alt)} onPress={props.onPress} body={() => figureHtml(props.figure, props.caption)} />;
}
