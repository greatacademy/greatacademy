import { type ItemEntry, ItemKind, ItemStanding, type RecallOutcome } from "@ga/proto/learning/v1/learning_pb";
import { Image, signal, Text, View } from "nsh";
import { Input, NavPage } from "nsh/base";
import search from "../assets/icons/magnifying-glass.svg";
import { dayName, dueText } from "../lib/dates.ts";
import { errorText, language, m } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { query } from "../lib/query.ts";
import { isMovedOn, learning, timeZone } from "../lib/rpc.ts";
import { Action, Card, colors, fieldStyle, headerStyle, Loaded, Muted, PullScroll, Quiet, Skeleton } from "../lib/ui.tsx";
import { Header } from "./Header.tsx";
import { ItemCard } from "./ItemCard.tsx";

const KINDS = [ItemKind.CHARACTER, ItemKind.WORD, ItemKind.TEXT] as const;

const DAY = 86_400_000;

/** PAGE is how many items the collection shows at first, and how many more each press of its button adds. */
const PAGE = 120;

/** Filter narrows the collection: every item, the due ones, or those of one standing. */
type Filter = "all" | "due" | ItemStanding;

/** folded is a text compared without case or tone marks, so that "hao" finds "hǎo". */
function folded(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** matches tells whether an item fits the filter and the search. */
function matches(item: ItemEntry, filter: Filter, needle: string): boolean {
  if (filter === "due" ? !item.due : filter !== "all" && item.standing !== filter) return false;
  return !needle || folded(item.text).includes(needle) || folded(item.reading).includes(needle);
}

/** kindName names a kind of item, as on the web. */
function kindName(kind: ItemKind): string {
  return kind === ItemKind.CHARACTER ? m().itemCharacters : kind === ItemKind.WORD ? m().itemWords : m().itemTexts;
}

/** standingTone colors an item by how firmly it is held: never asked, kept, held. */
export function standingTone(standing: ItemStanding): { fg: string; bg: string; border: string } {
  const c = colors();
  if (standing === ItemStanding.HELD) return { fg: c.good, bg: c["good-soft"], border: c.good };
  if (standing === ItemStanding.KEPT) return { fg: c.accent, bg: c["accent-soft"], border: c.accent };
  return { fg: c.muted, bg: c.surface, border: c.line };
}

/** Opened shows an item opened from a list, whole, with when it is next due; loaded when it is opened. */
export function Opened(props: { courseId: string; itemId: string; learnerId?: string; onClose: () => void }) {
  const rpc = query(["item", props.courseId, props.itemId, props.learnerId ?? ""], ({ signal }) =>
    learning.getItem({ courseId: props.courseId, itemId: props.itemId, learnerId: props.learnerId ?? "" }, { signal }),
  );
  const status = (standing: ItemStanding, dueAt: bigint) => {
    const at = Number(dueAt);
    const now = Date.now();
    if (standing === ItemStanding.FRESH) return m().byHeartNotAsked;
    if (at === 0) return "";
    return at <= now ? m().byHeartDueAlready : m().byHeartNextDue(dueText(new Date(now), new Date(at), language()));
  };
  return (
    <Card>
      <Loaded rpc={rpc} skeleton={<Skeleton rows={2} />}>
        {(data) => (
          <If when={data().item}>
            {(item) => (
              <View style={{ gap: 10 }}>
                <Muted>{status(item().standing, item().dueAt)}</Muted>
                <ItemCard item={item()} />
              </View>
            )}
          </If>
        )}
      </Loaded>
      <Quiet label={m().close} onPress={props.onClose} />
    </Card>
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
  const filter = signal<Filter>("all");
  const needle = signal("");
  const limit = signal(PAGE);
  const now = Date.now();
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
            const listed = () => {
              const n = folded(needle().trim());
              return data().items.filter((i) => i.kind === shown() && matches(i, filter(), n));
            };
            const week = () => s()?.week ?? [];
            const most = () => Math.max(1, ...week());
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
                  <Card>
                    <Muted>{m().byHeartWeek}</Muted>
                    <View style={{ alignItems: "flex-end", flexDirection: "row", gap: 6 }}>
                      <Each of={week().map((n, i) => ({ n, i }))} key={(d) => String(d.i)}>
                        {(d) => (
                          <View style={{ alignItems: "center", flex: 1, gap: 3 }}>
                            <Text style={{ color: colors().muted, fontSize: 12 }}>{d().n > 0 ? String(d().n) : ""}</Text>
                            <View
                              style={{
                                alignSelf: "stretch",
                                backgroundColor: colors().accent,
                                borderTopLeftRadius: 4,
                                borderTopRightRadius: 4,
                                height: Math.round((d().n / most()) * 36) + (d().n > 0 ? 2 : 1),
                                opacity: 0.6,
                              }}
                            />
                            <Text style={{ color: colors().muted, fontSize: 11, numberOfLines: 1 }}>
                              {dayName(new Date(now), new Date(now + d().i * DAY), language(), true)}
                            </Text>
                          </View>
                        )}
                      </Each>
                    </View>
                  </Card>
                  <If when={open()}>{(id) => <Opened courseId={props.courseId} itemId={id()} onClose={() => open.set(undefined)} />}</If>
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
                              onPress={() => {
                                kind.set(k());
                                limit.set(PAGE);
                              }}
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
                      <View>
                        <Input
                          accessibilityLabel={m().byHeartSearch}
                          placeholder={m().byHeartSearch}
                          value={needle()}
                          onChange={({ value }) => {
                            needle.set(value);
                            limit.set(PAGE);
                          }}
                          returnKeyType="search"
                          autoCapitalize="none"
                          autoCorrect={false}
                          style={{ ...fieldStyle(), paddingLeft: 38 }}
                        />
                        <Image
                          src={search}
                          style={{ height: 18, left: 12, position: "absolute", tintColor: colors().muted, top: 12, width: 18 }}
                        />
                      </View>
                      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                        <Each
                          of={
                            [
                              { f: "all", label: m().byHeartAll },
                              { f: "due", label: m().byHeartDueFilter },
                              { f: ItemStanding.FRESH, label: m().byHeartFresh },
                              { f: ItemStanding.KEPT, label: m().byHeartKept },
                              { f: ItemStanding.HELD, label: m().byHeartHeld },
                            ] as { f: Filter; label: string }[]
                          }
                          key={(x) => x.label}
                        >
                          {(x) => (
                            <FilterChip
                              label={x().label}
                              filter={x().f}
                              active={filter() === x().f}
                              onPress={() => {
                                filter.set(x().f);
                                limit.set(PAGE);
                              }}
                            />
                          )}
                        </Each>
                      </View>
                      <Text style={{ color: colors().muted, fontSize: 12 }}>{m().byHeartLegendNote}</Text>
                      <If when={listed().length > 0} else={<Muted>{m().byHeartNoMatch}</Muted>}>
                        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                          <Each of={listed().slice(0, limit())} key={(i) => i.id}>
                            {(i) => <ItemChip item={i()} onOpen={() => open.set(i().id)} />}
                          </Each>
                        </View>
                      </If>
                      <If when={listed().length > limit()}>
                        <Quiet
                          label={m().byHeartShowMore(Math.min(PAGE, listed().length - limit()))}
                          onPress={() => limit.set(limit() + PAGE)}
                        />
                      </If>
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
export function ItemChip(props: { item: ItemEntry; onOpen: () => void }) {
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

/** FilterChip is one of the filters over the collection, marked with the tone of its standing. */
function FilterChip(props: { label: string; filter: Filter; active: boolean; onPress: () => void }) {
  const mark = () =>
    props.filter === "all"
      ? undefined
      : props.filter === "due"
        ? { bg: colors()["warn-soft"], border: colors().warn }
        : { bg: standingTone(props.filter).bg, border: standingTone(props.filter).border };
  return (
    <View
      role="button"
      accessibilityLabel={props.label}
      accessibilityState={{ selected: props.active }}
      onPress={props.onPress}
      style={{
        alignItems: "center",
        backgroundColor: props.active ? colors()["accent-soft"] : colors().surface,
        borderColor: props.active ? colors().accent : colors().line,
        borderRadius: 999,
        borderWidth: 1,
        flexDirection: "row",
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 5,
      }}
    >
      <If when={mark()}>
        {(t) => (
          <View style={{ backgroundColor: t().bg, borderColor: t().border, borderRadius: 3, borderWidth: 1, height: 12, width: 12 }} />
        )}
      </If>
      <Text style={{ color: props.active ? colors().accent : colors().muted, fontSize: 13 }}>{props.label}</Text>
    </View>
  );
}

/**
 * RecallNext is what follows a By Heart session, as on the web: another round while items are left, or when the next
 * fall due. A guardian sees only the latter.
 */
export function RecallNext(props: { courseId: string; outcome: RecallOutcome; guardian: boolean }) {
  const busy = signal(false);
  const error = signal("");
  const now = Date.now();
  const next = Number(props.outcome.nextDueAt);
  const again = async () => {
    if (busy()) return;
    busy.set(true);
    error.set("");
    try {
      const res = await learning.startByHeart({ courseId: props.courseId, timeZone: timeZone() });
      if (res.session) nav.replace({ name: "session", sessionId: res.session.id });
    } catch (e) {
      error.set(isMovedOn(e) ? m().byHeartBusy : errorText(e));
    } finally {
      busy.set(false);
    }
  };
  return (
    <If
      when={props.outcome.session > 0 && !props.guardian}
      else={
        <If when={next > now}>
          <Muted>{m().byHeartNextAt(dueText(new Date(now), new Date(next), language()))}</Muted>
        </If>
      }
    >
      <View style={{ gap: 8 }}>
        <Muted>{m().byHeartLeft(props.outcome.session)}</Muted>
        <Quiet label={m().byHeartAnother} disabled={busy()} onPress={() => void again()} />
        <If when={error()}>
          <Text style={{ color: colors().bad, fontSize: 14 }}>{error()}</Text>
        </If>
      </View>
    </If>
  );
}

/** RecallMissed lists the items a By Heart session missed, each to open whole. */
export function RecallMissed(props: { courseId: string; items: readonly ItemEntry[]; learnerId?: string }) {
  const open = signal<string | undefined>(undefined);
  return (
    <If when={props.items.length > 0}>
      <Card>
        <Text style={{ color: colors().ink, fontSize: 17, fontWeight: "700" }}>{m().byHeartMissed}</Text>
        <Muted>{m().byHeartMissedBody}</Muted>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          <Each of={[...props.items]} key={(i) => i.id}>
            {(i) => <ItemChip item={i()} onOpen={() => open.set(i().id)} />}
          </Each>
        </View>
      </Card>
      <If when={open()}>
        {(id) => (
          <Opened
            courseId={props.courseId}
            itemId={id()}
            {...(props.learnerId && { learnerId: props.learnerId })}
            onClose={() => open.set(undefined)}
          />
        )}
      </If>
    </If>
  );
}
