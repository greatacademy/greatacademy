import type { Figure } from "@ga/proto/common/v1/figure_pb";
import { cleanup, computed, Image, type JSX, signal, Text, untracked, View, WebView, type WebViewRef } from "nsh";
import { Popover, TextView, type TextViewCustomNode, type TextViewDocument, type TextViewInline, type TextViewStyles } from "nsh/base";

import { contentHtml, isPlain, pageHtml } from "../lib/content.ts";
import { contentDocument, texDocument, type WholeTextRow } from "../lib/document.ts";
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

/** webPages counts the pages shown in web views now. */
export const webPages = signal(0);

/**
 * Page shows HTML in a web view as tall as its content; a press anywhere on it calls onPress, except on a play button,
 * which plays its recording.
 */
function Page(props: { label: string; body: () => string; fontSize?: number; onPress?: () => void }) {
  let view: WebViewRef | undefined;
  let mine = false;
  webPages.set(untracked(webPages) + 1);
  cleanup(() => {
    webPages.set(untracked(webPages) - 1);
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

/** saying is the recording of the play button playing in a native text, by its path. */
const saying = signal<string | undefined>(undefined);

/** SayButton is a play button in a text (sayHtml of @ga/content): it plays its recording, and a second press stops it. */
function SayButton(props: { audio: string; label: string; fontSize: number }) {
  const playing = () => saying() === props.audio;
  const size = Math.round(props.fontSize * 1.28);
  // Inside a text the room beside it is padding of a box around it, and it sits as the web's button, .3em under the
  // baseline: a little above the middle of the line.
  return (
    <View
      accessibilityLabel={props.label}
      role="button"
      onPress={() => {
        if (playing()) {
          saying.set(undefined);
          stopSaying();
          return;
        }
        saying.set(props.audio);
        saySound(props.audio, (path) => {
          if (saying() === path) saying.set(undefined);
        });
      }}
      style={{ paddingHorizontal: props.fontSize * 0.25, transform: [{ translateY: -props.fontSize * 0.1 }], verticalAlign: "middle" }}
    >
      <View
        style={{
          alignItems: "center",
          borderColor: playing() ? colors().accent : colors().muted,
          borderRadius: size,
          borderWidth: 1,
          height: size,
          justifyContent: "center",
          width: size,
        }}
      >
        <Text style={{ color: playing() ? colors().accent : colors().ink, fontSize: size * 0.45 }}>{playing() ? "■" : "▶"}</Text>
      </View>
    </View>
  );
}

/** Picture is a picture in a text (pictureHtml of @ga/content): a word's beside it, a text's above it. */
function Picture(props: { src: string; alt: string; kind: string; fontSize: number }) {
  const src = () => `${SITE_URL}${props.src.startsWith("/") ? "" : "/"}${props.src}`;
  return (
    <If
      when={props.kind !== "text"}
      else={
        <Image
          fadeDuration={0}
          accessibilityLabel={props.alt}
          src={src()}
          style={{
            alignSelf: "center",
            aspectRatio: 3 / 2,
            backgroundColor: colors().surface,
            borderRadius: 12,
            marginBottom: props.fontSize * 0.75,
            maxWidth: "100%",
            width: 512,
          }}
        />
      }
    >
      {/* Inside a text the room before it is padding of a box around it. */}
      <View style={{ paddingLeft: props.fontSize * 0.5, verticalAlign: "middle" }}>
        <Image
          fadeDuration={0}
          accessibilityLabel={props.alt}
          src={src()}
          style={{ backgroundColor: colors().surface, borderRadius: 8, height: props.fontSize * 3.5, width: props.fontSize * 3.5 }}
        />
      </View>
    </If>
  );
}

/** Document shows a content text read for a native text view, styled as the web's pages. */
/** styles are a native text view's styles for content in type of size `size`. */
function styles(size: number, bold?: boolean): TextViewStyles {
  const rule = `${colors().muted.slice(0, 7)}73`;
  return {
    root: { color: colors().ink, fontSize: size, fontWeight: bold ? "600" : "400", gap: size * 0.75, lineHeight: size * 1.6 },
    paragraph: { margin: 0 },
    strong: { fontWeight: "600" },
    blockquote: { borderLeftColor: colors().muted, borderLeftWidth: 3, gap: size * 0.75, margin: 0, paddingLeft: size * 0.75 },
    list: { gap: 0, margin: 0 },
    listItemContent: { gap: size * 0.75 },
    math: { color: colors().ink },
    mathBlock: { color: colors().ink, margin: 0 },
    tableGrid: { borderColor: rule },
    tableCell: { borderColor: rule, paddingHorizontal: size * 0.9, paddingVertical: size * 0.3 },
    tableHeaderCell: { fontWeight: "600" },
    // Pinyin as the web's `rt`: .6em, never bold, with a little room either side, so that the syllables of neighbouring
    // characters, wider than them, do not run together.
    rubyText: { color: colors().ink, fontSize: size * 0.6, fontWeight: "400", lineHeight: size * 0.72, paddingHorizontal: size * 0.1 },
  };
}

/** plainText is the text of inline content. */
function plainText(content: readonly TextViewInline[] | undefined): string {
  return (content ?? [])
    .map((c) => ("text" in c && typeof c.text === "string" ? c.text : "content" in c ? plainText(c.content) : ""))
    .join("");
}

/** Gloss is a word a learner may open to see its pinyin and meaning, dotted under as on the web. */
function Gloss(props: { word: string; gloss: string; fontSize: number }) {
  const open = signal(false);
  return (
    <Popover
      open={open()}
      onOpenChange={({ open: next }) => open.set(next)}
      placement="bottom"
      align="start"
      offset={4}
      margin={8}
      popupStyle={{
        backgroundColor: colors().surface,
        borderColor: colors().line,
        borderRadius: 6,
        borderWidth: 1,
        maxWidth: 256,
        paddingHorizontal: 8,
        paddingVertical: 4,
      }}
      trigger={
        <View role="button" accessibilityLabel={`${props.word}: ${props.gloss}`} style={{ verticalAlign: "baseline" }}>
          <Text
            style={{
              backgroundColor: open() ? colors()["accent-soft"] : undefined,
              color: colors().ink,
              fontSize: props.fontSize,
              textDecorationLine: "underline",
              textDecorationStyle: "dotted",
            }}
          >
            {props.word}
          </Text>
        </View>
      }
    >
      <Text style={{ color: colors().ink, fontSize: 14, lineHeight: 14 * 1.4 }}>{props.gloss}</Text>
    </Popover>
  );
}

/**
 * WholeText is the whole text of a recited poem or passage as a textbook sets it out: larger, with wider lines, its title
 * and byline centred, a poem's lines centred and a passage's paragraphs indented (the web's `.whole-text`).
 */
function WholeText(props: {
  kind: string;
  picture?: { src: string; alt: string };
  rows: readonly WholeTextRow[];
  fontSize: number;
  custom: (node: TextViewCustomNode) => JSX.Element;
}) {
  const size = props.fontSize * 1.25;
  return (
    <View style={{ gap: size * 0.25, marginBottom: size * 1.25 - size * 0.75, marginTop: size * 0.5 - size * 0.75 }}>
      <If when={props.picture}>{(picture) => <Picture src={picture().src} alt={picture().alt} kind="text" fontSize={props.fontSize} />}</If>
      {props.rows.map((row) => {
        const rowSize = row.role === "by" ? size * 0.8 : size;
        const base = styles(rowSize, row.role === "title");
        return (
          <TextView
            document={{
              blocks: [
                { type: "paragraph", content: row.content, align: row.role !== "line" || props.kind === "poem" ? "center" : "left" },
              ],
            }}
            renderCustom={props.custom}
            styles={{
              ...base,
              root: {
                ...base.root,
                color: row.role === "by" ? colors().muted : colors().ink,
                letterSpacing: rowSize * 0.05,
                lineHeight: size * 2.1,
                marginBottom: row.role === "by" ? size * 0.5 : 0,
              },
              paragraph: { margin: 0, textIndent: row.role === "line" && props.kind === "prose" ? "2em" : 0 },
            }}
          />
        );
      })}
    </View>
  );
}

function Document(props: {
  label: string;
  document: TextViewDocument;
  figures?: readonly Figure[];
  fontSize?: number;
  bold?: boolean;
  onPress?: () => void;
}) {
  const size = props.fontSize ?? 16;
  const custom = (node: TextViewCustomNode): JSX.Element => {
    const at = node.attributes ?? {};
    if (node.name === "figure") {
      const figure = props.figures?.[Number(at.index)];
      return figure ? <FigureView figure={figure} caption /> : <View />;
    }
    if (node.name === "say") return <SayButton audio={at.audio ?? ""} label={at.label ?? ""} fontSize={size} />;
    if (node.name === "gloss") return <Gloss word={plainText(node.content)} gloss={at.gloss ?? ""} fontSize={size} />;
    if (node.name === "wholeText")
      return (
        <WholeText
          kind={at.kind ?? "poem"}
          picture={at.src ? { src: at.src, alt: at.alt ?? "" } : undefined}
          rows={(node.data ?? []) as WholeTextRow[]}
          fontSize={size}
          custom={custom}
        />
      );
    return <Picture src={at.src ?? ""} alt={at.alt ?? ""} kind={at.kind ?? "word"} fontSize={size} />;
  };
  return (
    <View accessibilityLabel={props.label} onPress={props.onPress} style={{ alignSelf: "stretch" }}>
      <TextView document={props.document} renderCustom={custom} styles={styles(size, props.bold)} />
    </View>
  );
}

/**
 * Rich shows a content text: as a native text where it is plain, which is cheap, as a native document where a native
 * text view can show it, typesetting its math and drawing its figures, and otherwise in a web view.
 */
export function Rich(props: {
  source: string;
  figures?: readonly Figure[];
  inline?: boolean;
  fontSize?: number;
  bold?: boolean;
  onPress?: () => void;
}) {
  const plain = () => isPlain(props.source) && !props.source.includes("{{figure");
  const document = computed(() => (plain() ? undefined : contentDocument(props.source, props.inline)));
  return (
    <If
      when={plain()}
      else={
        <If
          when={document()}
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
          {(doc) => (
            <Document
              label={props.source}
              document={doc()}
              figures={props.figures}
              fontSize={props.fontSize}
              bold={props.bold}
              onPress={props.onPress}
            />
          )}
        </If>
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
    <If
      when={/^[-\d.,\s]+$/.test(props.tex)}
      else={<Document label={props.tex} fontSize={props.fontSize} document={texDocument(props.tex)} />}
    >
      <Text style={{ color: colors().ink, fontSize: props.fontSize ?? 16 }}>{props.tex}</Text>
    </If>
  );
}

/** FIGURE_STYLE is what the web's pages give a figure's drawing: its colors by class, and text in the page's font. */
const figureStyle = (palette: ReturnType<typeof colors>) =>
  `<style>.accent{color:${palette.accent}}.action{color:${palette.warn}}.result{color:${palette.good}}text{fill:currentColor;stroke:none;font-family:sans-serif}</style>`;

/** figureImage is a figure's drawing as an image: its source, in the colors of the palette, and its width over its height. */
function figureImage(svg: string, palette: ReturnType<typeof colors>): { src: string; aspect: number } {
  const box = /viewBox="([-\d.]+)[ ,]+([-\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)"/u.exec(svg);
  const aspect = box ? Number(box[3]) / Number(box[4]) : 2;
  const styled = svg.replace(/<svg\b([^>]*)>/u, `<svg$1 color="${palette.ink.slice(0, 7)}">${figureStyle(palette)}`);
  return { src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(styled)}`, aspect };
}

/** FigureView shows a content figure: its color picture where it has one and it loads, else its drawing. */
export function FigureView(props: { figure: Figure; caption?: boolean; onPress?: () => void }) {
  const failed = signal(false);
  const drawing = computed(() => figureImage(props.figure.svg, colors()));
  return (
    <View
      accessibilityLabel={tx(props.figure.alt)}
      role="image"
      onPress={props.onPress}
      style={{ alignItems: "center", alignSelf: "stretch" }}
    >
      <If
        when={props.figure.picture && !failed()}
        else={
          <Image
            fadeDuration={0}
            src={drawing().src}
            style={{ aspectRatio: drawing().aspect, maxWidth: "100%", width: Math.min(448, 288 * drawing().aspect) }}
          />
        }
      >
        <Image
          fadeDuration={0}
          src={`${SITE_URL}/${props.figure.picture}.webp`}
          onError={() => failed.set(true)}
          style={{ aspectRatio: 1, borderRadius: 12, maxWidth: "100%", width: 192 }}
        />
      </If>
      <If when={props.caption}>
        <Text style={{ alignSelf: "stretch", color: colors().muted, fontSize: 14, marginTop: 8 }}>{tx(props.figure.alt)}</Text>
      </If>
    </View>
  );
}
