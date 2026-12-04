import { type ItemEntry, ItemKind, ItemStanding } from "@ga/proto/learning/v1/learning_pb";
import { signal, Text, View } from "nsh";
import { NavPage } from "nsh/base";

import { errorText, m } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { query } from "../lib/query.ts";
import { isMovedOn, learning, timeZone } from "../lib/rpc.ts";
import { Action, Card, colors, headerStyle, Loaded, Muted, PullScroll, Skeleton } from "../lib/ui.tsx";
import { Header } from "./Header.tsx";
import { ItemCard } from "./ItemCard.tsx";

const KINDS = [ItemKind.CHARACTER, ItemKind.WORD, ItemKind.TEXT] as const;

/** kindName names a kind of item, as on the web. */
function kindName(kind: ItemKind): string {
  return kind === ItemKind.CHARACTER ? m().itemCharacters : kind === ItemKind.WORD ? m().itemWords : m().itemTexts;
}

/** standingTone colors an item by how firmly it is held: never asked, kept, held. */
function standingTone(standing: ItemStanding): { fg: string; bg: string; border: string } {
  const c = colors();
  if (standing === ItemStanding.HELD) return { fg: c.good, bg: c["good-soft"], border: c.good };
  if (standing === ItemStanding.KEPT) return { fg: c.accent, bg: c["accent-soft"], border: c.accent };
  return { fg: c.muted, bg: c.surface, border: c.line };
}

/** Opened shows the item opened from the collection, whole, loaded when it is opened. */
function Opened(props: { courseId: string; itemId: string }) {
  const rpc = query(["item", props.courseId, props.itemId], ({ signal }) =>
    learning.getItem({ courseId: props.courseId, itemId: props.itemId }, { signal }),
  );
  return (
    <Loaded rpc={rpc} skeleton={<Skeleton rows={2} />}>
      {(data) => <If when={data().item}>{(item) => <ItemCard item={item()} />}</If>}
    </Loaded>
  );
}

/**
 * ByHeart is a subject's By Heart page (docs/by-heart.md §7), as on the web: what is due and new with a session to
 * begin, how much is kept and held, and what has been gathered by kind, each item lit by how firmly it is held and
 * opened to look at whole.
 */
export function ByHeart(props: { courseId: string }) {
  const rpc = query(["by-heart", props.courseId], ({ signal }) => learning.getByHeart({ courseId: props.courseId }, { signal }));
  const kind = signal<ItemKind | undefined>(undefined);
  const open = signal<string | undefined>(undefined);
  const busy = signal(false);
  const error = signal("");
  const start = async () => {
    if (busy()) return;
    busy.set(true);
    error.set("");
    try {
      const res = await learning.startByHeart({ courseId: props.courseId, timeZone: timeZone() });
      if (res.session) nav.push({ name: "session", sessionId: res.session.id });
    } catch (e) {
      error.set(isMovedOn(e) ? m().byHeartBusy : errorText(e));
    } finally {
      busy.set(false);
    }
  };
  return (
    <NavPage headerStyle={headerStyle()} title={m().byHeart} header={<Header title={m().byHeart} />}>
      <View style={{ backgroundColor: colors().page, flex: 1 }}>
        <Loaded rpc={rpc} skeleton={<Skeleton rows={5} />}>
          {(data) => {
            const s = () => data().summary;
            const kinds = () => KINDS.filter((k) => data().items.some((i) => i.kind === k));
            const shown = () => kind() ?? kinds()[0];
            const session = () => s()?.session ?? 0;
            const due = () => s()?.due ?? 0;
            return (
              <PullScroll onRefresh={rpc.refetch} refreshing={rpc.state() === "refreshing"}>
                <View style={{ gap: 12 }}>
                  <Muted>{m().byHeartIntro}</Muted>
                  <Card>
                    <View style={{ gap: 10 }}>
                      <Text style={{ color: colors().ink, fontSize: 18, fontWeight: "600" }}>
                        {session() > 0 ? m().byHeartReady(due(), session() - due()) : m().byHeartNothing}
                      </Text>
                      <Muted>{session() > 0 ? m().byHeartBody(session()) : m().byHeartNothingBody}</Muted>
                      <If when={error()}>
                        <Text style={{ color: colors().bad, fontSize: 14 }}>{error()}</Text>
                      </If>
                      <Action label={m().byHeartStart} disabled={session() === 0 || busy()} onPress={() => void start()} />
                    </View>
                  </Card>
                  <Card>
                    <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
                      <Each
                        of={[
                          { n: s()?.kept ?? 0, label: m().byHeartKept },
                          { n: s()?.held ?? 0, label: m().byHeartHeld },
                          { n: s()?.fresh ?? 0, label: m().byHeartFresh },
                        ]}
                        key={(x) => x.label}
                      >
                        {(x) => (
                          <View style={{ alignItems: "center", gap: 2 }}>
                            <Text style={{ color: colors().ink, fontSize: 22, fontWeight: "600" }}>{String(x().n)}</Text>
                            <Muted>{x().label}</Muted>
                          </View>
                        )}
                      </Each>
                    </View>
                  </Card>
                  <If when={open()}>{(id) => <Opened courseId={props.courseId} itemId={id()} />}</If>
                  <If
                    when={data().items.length > 0}
                    else={
                      <Card>
                        <Muted>{m().byHeartEmpty}</Muted>
                      </Card>
                    }
                  >
                    <View style={{ gap: 10 }}>
                      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                        <Each of={kinds()} key={(k) => String(k)}>
                          {(k) => (
                            <View
                              role="button"
                              accessibilityLabel={kindName(k())}
                              accessibilityState={{ selected: k() === shown() }}
                              onPress={() => kind.set(k())}
                              style={{
                                backgroundColor: k() === shown() ? colors()["accent-soft"] : colors().surface,
                                borderRadius: 14,
                                paddingHorizontal: 12,
                                paddingVertical: 6,
                              }}
                            >
                              <Text style={{ color: k() === shown() ? colors().accent : colors().muted, fontSize: 14, fontWeight: "600" }}>
                                {`${kindName(k())} ${data().items.filter((i) => i.kind === k()).length}`}
                              </Text>
                            </View>
                          )}
                        </Each>
                      </View>
                      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                        <Each of={data().items.filter((i) => i.kind === shown())} key={(i) => i.id}>
                          {(i) => <ItemChip item={i()} onOpen={() => open.set(i().id)} />}
                        </Each>
                      </View>
                    </View>
                  </If>
                </View>
              </PullScroll>
            );
          }}
        </Loaded>
      </View>
    </NavPage>
  );
}

/** ItemChip is an item of the collection: the item itself, lit by how firmly it is held, with a dot when it is due. */
function ItemChip(props: { item: ItemEntry; onOpen: () => void }) {
  const tone = () => standingTone(props.item.standing);
  const wide = () => props.item.kind !== ItemKind.CHARACTER;
  return (
    <View
      role="button"
      accessibilityLabel={props.item.due ? `${props.item.text} · ${m().byHeartDueMark}` : props.item.text}
      onPress={props.onOpen}
      style={{
        alignItems: "center",
        backgroundColor: tone().bg,
        borderColor: props.item.due ? colors().warn : tone().border,
        borderRadius: 8,
        borderWidth: props.item.due ? 2 : 1,
        justifyContent: "center",
        minHeight: 40,
        minWidth: 40,
        paddingHorizontal: wide() ? 12 : 0,
      }}
    >
      <Text style={{ color: tone().fg, fontSize: wide() ? 14 : 18, fontWeight: "500" }}>{props.item.text}</Text>
    </View>
  );
}
