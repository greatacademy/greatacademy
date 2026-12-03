import {
  APPEARANCE_STORAGE_KEY,
  type Appearance,
  appearanceAttributes,
  appearanceScript,
  CUSTOM_PALETTE_CSS_KEY,
  CUSTOM_PALETTE_STYLE_ID,
  customPaletteCss,
  DEFAULT_APPEARANCE,
  parseAppearance,
  serializeAppearance,
} from "@ga/design";
import { useSyncExternalStore } from "react";

let current: Appearance | undefined;
// The public pages (the landing pages, the blog, the documentation, the legal pages) wear the site's own colors: of the
// settings of Appearance only light or dark reaches them; the rest apply to a learner's own pages (docs/experience.md).
let onPublicPage = false;
const listeners = new Set<() => void>();

function stored(): string | null {
  try {
    return localStorage.getItem(APPEARANCE_STORAGE_KEY);
  } catch {
    return null; // Storage can be blocked; the choice then lasts as long as the page.
  }
}

function getAppearance(): Appearance {
  current ??= parseAppearance(stored());
  return current;
}

function showCustomPalettes(css: string) {
  let style = document.getElementById(CUSTOM_PALETTE_STYLE_ID);
  if (!style && css) {
    style = document.createElement("style");
    style.id = CUSTOM_PALETTE_STYLE_ID;
    document.head.appendChild(style);
  }
  if (style) style.textContent = css;
}

function show(appearance: Appearance) {
  current = appearance;
  const shown = onPublicPage ? { ...DEFAULT_APPEARANCE, theme: appearance.theme } : appearance;
  for (const [name, value] of Object.entries(appearanceAttributes(shown))) {
    if (value === null) document.documentElement.removeAttribute(name);
    else document.documentElement.setAttribute(name, value);
  }
  showCustomPalettes(onPublicPage ? "" : customPaletteCss(appearance));
  for (const listener of listeners) listener();
}

/**
 * showPublicPage tells whether the page shown is a public one, which takes only light or dark from this browser's
 * appearance, and applies every setting again when a learner's own page is shown.
 */
export function showPublicPage(on: boolean) {
  if (on === onPublicPage && current) return;
  onPublicPage = on;
  if (on) document.documentElement.setAttribute("data-public", "");
  else document.documentElement.removeAttribute("data-public");
  show(getAppearance());
}

/**
 * publicAppearanceScript is appearanceScript, except on a page the server marked public (routes/__root.tsx), where it
 * sets only light or dark.
 */
export const publicAppearanceScript = () =>
  `if(document.documentElement.hasAttribute("data-public")){try{var m=/(?:^|&)theme=(light|dark)(?:&|$)/.exec(localStorage.getItem(${JSON.stringify(APPEARANCE_STORAGE_KEY)})||"");if(m)document.documentElement.setAttribute("data-theme",m[1])}catch(e){}}else ${appearanceScript()}`;

function store(key: string, value: string) {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch {
    // See stored().
  }
}

/** setAppearance changes settings of this browser, and shows and stores the result at once. */
export function setAppearance(change: Partial<Appearance>) {
  const next = { ...getAppearance(), ...change };
  show(next);
  store(APPEARANCE_STORAGE_KEY, serializeAppearance(next));
  store(CUSTOM_PALETTE_CSS_KEY, customPaletteCss(next));
}

/**
 * keepAppearanceCurrent shows a change made in another tab of this browser, and
 * rebuilds the stored stylesheet, which an older version of the app may have
 * written. It returns how to stop.
 */
export function keepAppearanceCurrent() {
  const appearance = getAppearance();
  showCustomPalettes(onPublicPage ? "" : customPaletteCss(appearance));
  store(CUSTOM_PALETTE_CSS_KEY, customPaletteCss(appearance));
  const onStorage = (e: StorageEvent) => {
    if (e.key === APPEARANCE_STORAGE_KEY || e.key === null) show(parseAppearance(e.newValue));
  };
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** useAppearance reads the settings of this browser; the server, which never knows them, renders the defaults. */
export function useAppearance(): Appearance {
  return useSyncExternalStore(subscribe, getAppearance, () => DEFAULT_APPEARANCE);
}
