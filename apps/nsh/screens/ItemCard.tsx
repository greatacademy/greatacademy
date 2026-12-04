import type { ItemView } from "@ga/proto/learning/v1/learning_pb";
import { Text, View } from "nsh";

import { tx } from "../lib/i18n.ts";
import { colors } from "../lib/ui.tsx";
import { Illustration } from "./Illustration.tsx";
import { Listen } from "./Listen.tsx";
import { Rich } from "./Rich.tsx";

/**
 * ItemCard shows an item kept by heart whole (docs/by-heart.md §4), as on the web: its picture, the item itself, how it
 * is read, what it means and the rest, with its recording to play where it has one.
 */
export function ItemCard(props: { item: ItemView }) {
  const item = () => props.item;
  return (
    <View style={{ backgroundColor: colors().page, borderColor: colors().line, borderRadius: 14, borderWidth: 1, gap: 10, padding: 14 }}>
      <If when={item().picture}>{(path) => <Illustration path={path()} />}</If>
      <View style={{ alignItems: "baseline", flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        <Text style={{ color: colors().ink, fontSize: 28, fontWeight: "600" }}>{item().text}</Text>
        <If when={item().reading}>
          <Text style={{ color: colors().muted, fontSize: 17 }}>{item().reading}</Text>
        </If>
      </View>
      <If when={tx(item().gloss)}>
        <Text style={{ color: colors().muted, fontSize: 14 }}>{tx(item().gloss)}</Text>
      </If>
      <If when={tx(item().details)}>{(details) => <Rich source={details()} />}</If>
      <If when={item().audio[0]}>{(path) => <Listen path={path()} />}</If>
    </View>
  );
}
