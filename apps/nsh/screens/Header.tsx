import { Image, type JSX, signal, Text, View } from "nsh";
import { Popover } from "nsh/base";

import back from "../assets/caret-left.svg";
import caretDown from "../assets/icons/caret-down.svg";
import check from "../assets/icons/check.svg";

import { bareHome, HEADER_HEIGHT, headerInset, sidebarShown, windowControlsRight } from "../lib/chrome.ts";
import { language, m } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { chooseLanguage, type LanguageChoice, languageChoice } from "../lib/prefs.ts";
import { colors, eased, pressed } from "../lib/ui.tsx";

/** LANGUAGE_ROOM is the room a page's header leaves at its right end for the language over it, in points. */
const LANGUAGE_ROOM = 112;

/** LANGUAGE_NAMES are the languages' names, each in itself. */
const LANGUAGE_NAMES = { en: "English", "zh-CN": "简体中文" } as const;

/**
 * LanguageMenu picks the app's language at the window's top right beside the sidebar, as the web does: the trigger
 * names the language shown, and the menu offers the system's and each language. It stands over the pages' headers,
 * as the sidebar's collapse button does, which leave room for it.
 */
export function LanguageMenu() {
  const shown = signal(false);
  const choices = (): { value: LanguageChoice; title: string }[] => [
    { value: "system", title: m().languageSystem },
    { value: "en", title: LANGUAGE_NAMES.en },
    { value: "zh-CN", title: LANGUAGE_NAMES["zh-CN"] },
  ];
  return (
    <Popover
      open={shown()}
      onOpenChange={({ open }) => shown.set(open)}
      placement="bottom"
      align="end"
      offset={6}
      margin={8}
      popupStyle={{
        backgroundColor: colors().surface,
        borderColor: colors().line,
        borderRadius: 12,
        borderWidth: 1,
        gap: 2,
        padding: 6,
        width: 180,
      }}
      trigger={
        <View
          role="button"
          accessibilityLabel={m().language}
          hoverStyle={{ backgroundColor: colors().line }}
          style={{ alignItems: "center", borderRadius: 8, flexDirection: "row", gap: 6, height: 32, paddingHorizontal: 10 }}
        >
          <Text style={{ color: colors().ink, fontSize: 13, fontWeight: "500" }}>{LANGUAGE_NAMES[language()]}</Text>
          <Image src={caretDown} style={{ height: 12, tintColor: colors().muted, width: 12 }} />
        </View>
      }
    >
      <Each of={choices()} key={(c) => c.value}>
        {(c) => (
          <View
            role="menuitemradio"
            accessibilityState={{ checked: languageChoice() === c().value }}
            onPress={() => {
              shown.set(false);
              chooseLanguage(c().value);
            }}
            {...pressed("plain")}
            hoverStyle={{ backgroundColor: colors().line }}
            style={{
              ...eased,
              alignItems: "center",
              borderRadius: 8,
              flexDirection: "row",
              gap: 8,
              paddingHorizontal: 10,
              paddingVertical: 8,
            }}
          >
            <Text style={{ color: colors().ink, flex: 1, fontSize: 14 }}>{c().title}</Text>
            <If when={languageChoice() === c().value}>
              <Image src={check} style={{ height: 14, tintColor: colors().accent, width: 14 }} />
            </If>
          </View>
        )}
      </Each>
    </Popover>
  );
}

/**
 * Header is a page's header on the desktops and the web; iOS and Android draw their own from the page's title. On
 * macOS it is the window's title bar too: it drags the window, and its content keeps clear of the traffic lights over
 * its left end. Beside the sidebar it is the top of the page rather than a bar across it, as the web has none, and it
 * leaves room at its right end for the language.
 */
export function Header(props: { title: string; right?: JSX.Element }) {
  return (
    <View
      desktop={{ windowDrag: true }}
      style={{
        // Over the tabs beside the sidebar there is none, as on the web, and the title bar's row is the page's top.
        display: bareHome() && nav.routes().length === 1 ? "none" : "flex",
        height: HEADER_HEIGHT,
        paddingLeft: 16 + headerInset(),
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingRight: 16 + windowControlsRight() + (sidebarShown() ? LANGUAGE_ROOM : 0),
        // Beside the sidebar it is the top of the page, on the page's own background, as the web's pages are; alone it is a bar.
        borderBottomWidth: sidebarShown() ? 0 : 1,
        borderColor: colors().line,
        backgroundColor: sidebarShown() ? colors().page : colors().surface,
      }}
    >
      <If when={nav.routes().length > 1}>
        <View
          role="button"
          accessibilityLabel={m().back}
          tooltip={m().back}
          onPress={() => nav.pop()}
          {...pressed("plain", { shrink: true })}
          hoverStyle={{ backgroundColor: colors()["accent-soft"] }}
          style={{ ...eased, alignItems: "center", borderRadius: 8, height: 32, justifyContent: "center", marginLeft: -6, width: 32 }}
        >
          <Image src={back} style={{ height: 18, tintColor: colors().accent, width: 18 }} />
        </View>
      </If>
      <Text style={{ flex: 1, color: colors().ink, fontSize: 17, fontWeight: "600" }}>{props.title}</Text>
      {props.right}
    </View>
  );
}
