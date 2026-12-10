import { APPEARANCE_STORAGE_KEY, type Appearance, DEFAULT_APPEARANCE, parseAppearance, serializeAppearance } from "@ga/design";
import { Storage, setColorScheme, signal } from "nsh";

const LANGUAGE_KEY = "ga.language";
const SIDEBAR_WIDTH_KEY = "ga.sidebar-width";
const HAPTICS_KEY = "ga.haptics";

/** SIDEBAR_WIDTHS are the narrowest and the widest a desktop's sidebar is in full, in points; it starts at the narrowest. */
export const SIDEBAR_WIDTHS = { min: 160, max: 320 };

/** LanguageChoice is the app's language: the device's, or one the learner chose. */
export type LanguageChoice = "system" | "en" | "zh-CN";

/** languageChoice is the language the learner chose in the app. */
export const languageChoice = signal<LanguageChoice>("system");

/** appearance is how this device shows the app: the theme, the palettes and the contrast, kept on the device only. */
export const appearance = signal<Appearance>(DEFAULT_APPEARANCE);

/** sidebarSpan is a desktop's sidebar's width in full, as the learner dragged it on this device. */
export const sidebarSpan = signal(SIDEBAR_WIDTHS.min);

/**
 * subjectChoice is the subject opened since signing in, which the tabs show; empty until one is opened, when they show
 * the subject last studied, on any device.
 */
export const subjectChoice = signal("");

/** haptics is whether a phone vibrates at choices and verdicts and sounds at tabs, on unless the learner turned it off on this device. */
export const haptics = signal(true);

/** restorePrefs reads the choices kept on the device, when the app starts. */
export async function restorePrefs(): Promise<void> {
  const [language, stored, span, vibrate] = await Promise.all([
    Storage.getItem(LANGUAGE_KEY),
    Storage.getItem(APPEARANCE_STORAGE_KEY),
    Storage.getItem(SIDEBAR_WIDTH_KEY),
    Storage.getItem(HAPTICS_KEY),
  ]);
  haptics.set(vibrate !== "off");
  if (language === "en" || language === "zh-CN") languageChoice.set(language);
  const width = Number(span);
  if (span && width >= SIDEBAR_WIDTHS.min && width <= SIDEBAR_WIDTHS.max) sidebarSpan.set(width);
  const restored = parseAppearance(stored);
  appearance.set(restored);
  setColorScheme(restored.theme);
}

/** chooseLanguage switches the app's language and keeps the choice. */
export function chooseLanguage(choice: LanguageChoice): void {
  languageChoice.set(choice);
  void (choice === "system" ? Storage.removeItem(LANGUAGE_KEY) : Storage.setItem(LANGUAGE_KEY, choice));
}

/** chooseAppearance shows the app in a new appearance and keeps it. */
export function chooseAppearance(next: Appearance): void {
  appearance.set(next);
  setColorScheme(next.theme);
  void Storage.setItem(APPEARANCE_STORAGE_KEY, serializeAppearance(next));
}

/** resizeSidebar sets a desktop's sidebar's width in full within SIDEBAR_WIDTHS and keeps it, or with none returns it to the narrowest. */
export function resizeSidebar(width?: number): void {
  const next = width === undefined ? SIDEBAR_WIDTHS.min : Math.round(Math.min(SIDEBAR_WIDTHS.max, Math.max(SIDEBAR_WIDTHS.min, width)));
  if (next === sidebarSpan()) return;
  sidebarSpan.set(next);
  void (next === SIDEBAR_WIDTHS.min ? Storage.removeItem(SIDEBAR_WIDTH_KEY) : Storage.setItem(SIDEBAR_WIDTH_KEY, String(next)));
}

/** chooseHaptics turns a phone's vibrations and sounds on or off and keeps the choice. */
export function chooseHaptics(on: boolean): void {
  haptics.set(on);
  void (on ? Storage.removeItem(HAPTICS_KEY) : Storage.setItem(HAPTICS_KEY, "off"));
}

/** chooseSubject shows a subject in the tabs until the app closes or the session changes. */
export function chooseSubject(id: string): void {
  subjectChoice.set(id);
}
